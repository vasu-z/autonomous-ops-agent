import React, { useCallback, useEffect, useRef, useState } from "react";
import { AgentActivityFeed } from "#/components/features/ops-dashboard/AgentActivityFeed";
import { CodeDiffViewer } from "#/components/features/ops-dashboard/CodeDiffViewer";
import { TestResultsPanel } from "#/components/features/ops-dashboard/TestResultsPanel";
import { SecurityEventsLog } from "#/components/features/ops-dashboard/SecurityEventsLog";
import { RepairStatusTracker } from "#/components/features/ops-dashboard/RepairStatusTracker";
import { CustomCodeFixer } from "#/components/features/ops-dashboard/CustomCodeFixer";
import type { OpsEvent } from "#/components/features/ops-dashboard/types";
import {
  mobileOpsEngine,
  type CustomRepairResponse,
} from "#/services/mobile-ops-engine";

interface RepairSession {
  id: string;
  status: string;
  attempt: number;
  maxRetries: number;
  startedAt: string;
}

interface TestResult {
  attempt: number;
  passed: boolean;
  output: string;
  summary: string;
}

interface SecurityEventEntry {
  timestamp: string;
  findings: Array<{
    file: string;
    pattern: string;
    severity: string;
    message: string;
  }>;
  filesScanned: number;
  status: string;
}

type EngineMode = "detecting" | "server" | "mobile-wasm";
type MobileTab = "autofix" | "repo" | "guardrails" | "activity";

async function probeBridge(url: string): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const res = await fetch(`${url}/health`, { signal: controller.signal });
    if (!res.ok) return false;
    const data = (await res.json()) as { status?: string };
    return data?.status === "ok";
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export default function OpsDashboard() {
  const [engineMode, setEngineMode] = useState<EngineMode>("detecting");
  const [bridgeUrl, setBridgeUrl] = useState<string>("");
  const [isMobileWasmReady, setIsMobileWasmReady] = useState(false);
  const [mobileInitError, setMobileInitError] = useState<string>("");
  const [mobileTab, setMobileTab] = useState<MobileTab>("autofix");

  const [events, setEvents] = useState<OpsEvent[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [currentDiff, setCurrentDiff] = useState("");
  const [currentAttempt, setCurrentAttempt] = useState(0);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [securityEvents, setSecurityEvents] = useState<SecurityEventEntry[]>(
    [],
  );
  const [session, setSession] = useState<RepairSession | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>("");

  const eventSourceRef = useRef<EventSource | null>(null);

  const handleOpsEvent = useCallback((event: OpsEvent) => {
    if (event.type === "heartbeat") return;

    setEvents((prev) => [...prev.slice(-199), event]);

    if (event.type === "attempt_started") {
      const attempt = (event.data.attempt as number) || 0;
      setCurrentAttempt(attempt);
      setSession((prev) =>
        prev ? { ...prev, status: `attempt_${attempt}`, attempt } : null,
      );
    }

    if (event.type === "tests_complete") {
      setTestResults((prev) => [
        ...prev,
        {
          attempt: (event.data.attempt as number) || 1,
          passed: Boolean(event.data.passed),
          output: (event.data.output as string) || "",
          summary: (event.data.summary as string) || "",
        },
      ]);
    }

    if (event.type === "patch_applied" || event.type === "patch_committed") {
      if (event.data.diff) {
        setCurrentDiff(event.data.diff as string);
      }
    }

    if (
      event.type === "guardrails_complete" ||
      event.type === "guardrails_violation_blocked"
    ) {
      const findings =
        (event.data.findings as SecurityEventEntry["findings"]) || [];
      setSecurityEvents((prev) => [
        ...prev,
        {
          timestamp: event.timestamp,
          findings,
          filesScanned: (event.data.filesScanned as number) || 1,
          status:
            (event.data.status as string) ||
            (event.data.action as string) ||
            "BLOCKED",
        },
      ]);
    }

    if (event.type === "repair_complete") {
      setSession((prev) => (prev ? { ...prev, status: "fixed" } : null));
      setStatusMessage(
        (event.data.message as string) ||
          "✅ Code repair completed! All tests passing.",
      );
    }

    if (event.type === "repair_failed") {
      setSession((prev) => (prev ? { ...prev, status: "exhausted" } : null));
      setStatusMessage("⚠️ Max retries reached.");
    }
  }, []);

  const connectServerSSE = useCallback(
    (url: string) => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
      const es = new EventSource(`${url}/events`);
      eventSourceRef.current = es;

      es.onopen = () => setIsConnected(true);
      es.onerror = () => {
        setIsConnected(false);
      };
      es.onmessage = (e) => {
        try {
          const event = JSON.parse(e.data) as OpsEvent;
          handleOpsEvent(event);
        } catch {
          // ignore parse error
        }
      };
    },
    [handleOpsEvent],
  );

  const activateMobileWasmEngine = useCallback(async () => {
    setEngineMode("mobile-wasm");
    setMobileInitError("");
    setStatusMessage(
      "📱 Starting On-Device Mobile Python 3.12 WebAssembly Engine (no laptop needed)...",
    );
    try {
      await mobileOpsEngine.ensureReady();
      setIsMobileWasmReady(true);
      setIsConnected(true);
      setStatusMessage(
        "✅ On-Device Mobile Python Engine ready! Real code execution, auto-repair & AST guardrails run directly on your device.",
      );
    } catch (err) {
      setMobileInitError(
        err instanceof Error
          ? err.message
          : "Could not initialize WebAssembly Python runtime.",
      );
      setIsConnected(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const init = async () => {
      const params = new URLSearchParams(window.location.search);
      const queryBridge = params.get("bridge")?.trim();
      const savedBridge = window.localStorage.getItem("ops_bridge_url")?.trim();
      const isLocalhost =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1";

      const candidates: string[] = [];
      if (queryBridge) candidates.push(queryBridge);
      if (savedBridge) candidates.push(savedBridge);
      if (import.meta.env.VITE_MOBILE_STANDALONE !== "true") {
        // Same-origin bridge when served from unified FastAPI container / Render / Termux
        candidates.push(window.location.origin);
        // Only probe localhost:8765 when actually running on localhost
        if (isLocalhost && window.location.port !== "8765") {
          candidates.push("http://localhost:8765");
        }
      }

      for (const candidate of candidates) {
        const ok = await probeBridge(candidate);
        if (cancelled) return;
        if (ok) {
          setBridgeUrl(candidate);
          setEngineMode("server");
          setIsConnected(true);
          connectServerSSE(candidate);
          return;
        }
      }

      if (!cancelled) {
        await activateMobileWasmEngine();
      }
    };

    void init();

    return () => {
      cancelled = true;
      eventSourceRef.current?.close();
    };
  }, [activateMobileWasmEngine, connectServerSSE]);

  const isEngineReady =
    engineMode === "server" ? isConnected : isMobileWasmReady;

  const startRepair = async () => {
    setTestResults([]);
    setSecurityEvents([]);
    setCurrentDiff("");
    setCurrentAttempt(0);
    setStatusMessage("Starting autonomous code repair cycle...");

    if (engineMode === "server") {
      try {
        const res = await fetch(`${bridgeUrl}/repair/start`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ target: "buggy-demo", maxRetries: 3 }),
        });
        const data = (await res.json()) as { sessionId: string };
        setSession({
          id: data.sessionId,
          status: "started",
          attempt: 0,
          maxRetries: 3,
          startedAt: new Date().toISOString(),
        });
      } catch {
        setStatusMessage("Failed to connect to server bridge.");
      }
      return;
    }

    const sessionId = `mobile-repair-${Date.now()}`;
    setSession({
      id: sessionId,
      status: "started",
      attempt: 0,
      maxRetries: 3,
      startedAt: new Date().toISOString(),
    });
    await mobileOpsEngine.startRepoRepair(handleOpsEvent, 3);
  };

  const resetDemo = async () => {
    setSession(null);
    setCurrentDiff("");
    setCurrentAttempt(0);
    setTestResults([]);

    if (engineMode === "server") {
      try {
        await fetch(`${bridgeUrl}/repair/reset`, { method: "POST" });
        setStatusMessage("Demo repository reset to initial 3-bug state.");
      } catch {
        setStatusMessage("Reset request failed.");
      }
      return;
    }

    await mobileOpsEngine.resetDemo(handleOpsEvent);
    setStatusMessage("On-device demo repository reset to initial 3-bug state.");
  };

  const testGuardrailViolation = async (violationType: string) => {
    setStatusMessage(`Testing security guardrail against: ${violationType}...`);

    if (engineMode === "server") {
      try {
        await fetch(`${bridgeUrl}/guardrails/test-violation`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ violationType }),
        });
        setStatusMessage(`🛡️ Guardrail actively BLOCKED ${violationType}!`);
      } catch {
        setStatusMessage("Guardrail test failed.");
      }
      return;
    }

    await mobileOpsEngine.testGuardrailViolation(violationType, handleOpsEvent);
    setStatusMessage(
      `🛡️ On-Device Guardrail actively BLOCKED ${violationType}!`,
    );
  };

  const repairCustomCode = async (
    code: string,
  ): Promise<CustomRepairResponse> => {
    if (engineMode === "server") {
      const res = await fetch(`${bridgeUrl}/repair/custom-code`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, maxRetries: 3 }),
      });
      return (await res.json()) as CustomRepairResponse;
    }
    return mobileOpsEngine.repairCustomCode(code, handleOpsEvent, 3);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-3 sm:p-6 pb-20 sm:pb-6">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-800 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>🤖</span>
                <span>OpenHands Autonomous Ops</span>
              </h1>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                  engineMode === "server"
                    ? "bg-emerald-950/80 border-emerald-700 text-emerald-300"
                    : isMobileWasmReady
                      ? "bg-cyan-950/80 border-cyan-700 text-cyan-300"
                      : "bg-amber-950/80 border-amber-700 text-amber-300"
                }`}
              >
                {engineMode === "server"
                  ? "🖥️ Server Bridge"
                  : engineMode === "detecting"
                    ? "⏳ Detecting Runtime..."
                    : isMobileWasmReady
                      ? "📱 On-Device Python 3.12 (WASM)"
                      : "📱 Booting Mobile Python..."}
              </span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">
              Real autonomous code repair, error removal &amp; AST guardrails —
              runs directly on mobile or cloud
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void resetDemo()}
              className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-medium rounded transition-colors border border-gray-700"
            >
              🔄 Reset Demo
            </button>
            <button
              type="button"
              onClick={() => void testGuardrailViolation("dangerous_rm")}
              className="px-3 py-1.5 bg-amber-900/60 hover:bg-amber-800/80 text-amber-200 text-xs font-medium rounded transition-colors border border-amber-700"
            >
              🛡️ Block rm -rf
            </button>
            <button
              type="button"
              onClick={() => void testGuardrailViolation("hardcoded_secret")}
              className="px-3 py-1.5 bg-red-900/60 hover:bg-red-800/80 text-red-200 text-xs font-medium rounded transition-colors border border-red-700"
            >
              🔒 Block Secrets
            </button>
          </div>
        </div>

        {/* Mobile Quick Tabs (< lg) */}
        <div className="grid grid-cols-4 gap-1.5 bg-gray-900 p-1 rounded-lg border border-gray-800 lg:hidden">
          {(
            [
              { id: "autofix", label: "⚡ Fixer" },
              { id: "repo", label: "📦 Repo" },
              { id: "guardrails", label: "🛡️ Guard" },
              { id: "activity", label: "📡 Feed" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`py-2 px-1 rounded text-xs font-semibold transition-colors ${
                mobileTab === tab.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Integrated Repositories Bar */}
        <div className="bg-gray-900/80 border border-gray-800 rounded-lg p-3 hidden sm:block">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Integrated Core Stack
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 text-xs">
            {[
              { name: "OpenHands", role: "Agent Canvas UI" },
              { name: "software-agent-sdk", role: "Server Protocol" },
              { name: "mini-swe-agent", role: "Code Repair Engine" },
              { name: "SWE-ReX", role: "Sandbox Runtime" },
              { name: "semgrep", role: "AST Guardrails" },
            ].map((repo) => (
              <div
                key={repo.name}
                className="bg-gray-950 border border-green-800/60 rounded p-2 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-green-300 truncate">
                    {repo.name}
                  </div>
                  <div className="text-gray-400 text-[10px] truncate">
                    {repo.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status notification */}
        {statusMessage && (
          <div className="p-3 bg-blue-900/30 border border-blue-700/60 rounded-lg text-xs sm:text-sm text-blue-200">
            {statusMessage}
          </div>
        )}

        {/* Mobile Runtime Error Retry Banner (only if CDN failed) */}
        {mobileInitError && (
          <div className="p-3 bg-red-900/30 border border-red-700 rounded-lg text-xs sm:text-sm text-red-200 flex flex-wrap items-center justify-between gap-2">
            <span>
              Could not load On-Device Python runtime: {mobileInitError}
            </span>
            <button
              type="button"
              onClick={() => void activateMobileWasmEngine()}
              className="px-3 py-1 bg-red-700 hover:bg-red-600 text-white rounded text-xs font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {/* Live Interactive Custom Code Auto-Repair */}
        <div className={mobileTab === "autofix" ? "block" : "hidden lg:block"}>
          <CustomCodeFixer
            onRepairCode={repairCustomCode}
            isEngineReady={isEngineReady}
          />
        </div>

        {/* Repo Repair: Status Tracker + Diff + Tests */}
        <div
          className={
            mobileTab === "repo" ? "space-y-4" : "hidden lg:block space-y-4"
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <RepairStatusTracker
                session={session}
                onStartRepair={() => void startRepair()}
                isConnected={isEngineReady}
              />
            </div>
            <div className="lg:col-span-2 hidden lg:block">
              <AgentActivityFeed events={events} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CodeDiffViewer diff={currentDiff} attempt={currentAttempt} />
            <TestResultsPanel results={testResults} />
          </div>
        </div>

        {/* Activity Feed on mobile tab */}
        {mobileTab === "activity" && (
          <div className="lg:hidden">
            <AgentActivityFeed events={events} />
          </div>
        )}

        {/* Security Guardrails Log */}
        <div
          className={mobileTab === "guardrails" ? "block" : "hidden lg:block"}
        >
          <SecurityEventsLog events={securityEvents} />
        </div>
      </div>
    </div>
  );
}
