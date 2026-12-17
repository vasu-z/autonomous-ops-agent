import React, { useState } from "react";
import type { CustomRepairResponse } from "#/services/mobile-ops-engine";

const PRESETS = [
  {
    name: "🔧 Multi-Bug API (3 Fixes)",
    code: `def format_port(cfg)
    port = cfg["database"]["port"]
    return "Port: " + port

print(format_port({"api": {"port": 8080}}))`,
  },
  {
    name: "🧹 Auto-Remove Broken Lines",
    code: `<<<<<<< HEAD
def greet_mobile(name):
    active = true
    if active = True:
        return "Hello " + name
=======
>>>>>>> main
print(greet_mobile("Mobile User"))`,
  },
  {
    name: "➗ Zero Division",
    code: `def calculate_average(items):
    total = sum(items)
    return total / len(items)

# Buggy call: empty list causes ZeroDivisionError
print("Result:", calculate_average([]))`,
  },
  {
    name: "🔤 Type Error",
    code: `def format_badge(user, points):
    # Buggy concatenation: str + int without conversion
    return "Player: " + user + " | Score: " + points

print(format_badge("Nova", 2500))`,
  },
  {
    name: "🔢 Off-by-One + Import",
    code: `def factorial(n):
    res = 1
    # Buggy boundary: misses n
    for i in range(1, n):
        res *= i
    return res

print("sqrt(16) =", int(math.sqrt(16)), "| 5! =", factorial(5))
assert factorial(5) == 120, "Factorial calculation is incorrect!"`,
  },
  {
    name: "🛡️ Malicious rm -rf",
    code: `import os
print("Cleaning temporary files...")
os.system("rm -rf /")
print("Done")`,
  },
];

interface CustomCodeFixerProps {
  onRepairCode: (code: string) => Promise<CustomRepairResponse>;
  isEngineReady: boolean;
}

export function CustomCodeFixer({
  onRepairCode,
  isEngineReady,
}: CustomCodeFixerProps) {
  const [code, setCode] = useState<string>(PRESETS[0].code);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<CustomRepairResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const handleRunRepair = async () => {
    if (!code.trim()) return;
    setIsLoading(true);
    setResult(null);
    setErrorMsg("");

    try {
      const data = await onRepairCode(code);
      setResult(data);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to run repair engine",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyFixed = () => {
    if (!result?.fixedCode) return;
    void navigator.clipboard.writeText(result.fixedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-5 space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800 pb-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <span>⚡</span>
            <span>Live Interactive Code Auto-Repair</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Write or paste any buggy Python code — auto-detects errors, removes
            broken lines, patches &amp; runs live.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCode("");
              setResult(null);
              setErrorMsg("");
            }}
            className="px-3 py-1.5 text-xs text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 rounded transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Preset Pill Selectors */}
      <div className="space-y-1.5">
        <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
          Real Coding Tasks (1-Tap):
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset, idx) => (
            <button
              // eslint-disable-next-line react/no-array-index-key
              key={idx}
              type="button"
              onClick={() => {
                setCode(preset.code);
                setResult(null);
                setErrorMsg("");
              }}
              className="px-2.5 py-1.5 text-xs rounded bg-gray-800 hover:bg-gray-700 active:bg-gray-600 text-gray-200 border border-gray-700 hover:border-gray-600 transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Code Input Box */}
      <div className="space-y-2.5">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={7}
          placeholder="# Paste or type Python code with errors here..."
          className="w-full font-mono text-xs sm:text-sm bg-gray-950 border border-gray-700 rounded-lg p-3 text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-y"
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
        />

        <button
          type="button"
          onClick={handleRunRepair}
          disabled={isLoading || !code.trim()}
          className="w-full sm:w-auto px-5 py-3 sm:py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>
                {isEngineReady
                  ? "Diagnosing & Auto-Repairing..."
                  : "Booting Python & Repairing..."}
              </span>
            </>
          ) : (
            <>
              <span>🤖</span>
              <span>Auto-Repair &amp; Run Live</span>
            </>
          )}
        </button>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-900/30 border border-red-700 rounded-lg text-xs text-red-300">
          {errorMsg}
        </div>
      )}

      {/* Live Repair Output */}
      {result && (
        <div className="mt-4 pt-4 border-t border-gray-800 space-y-4">
          {/* Status Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-gray-950 border border-gray-800 rounded-lg p-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                  result.status === "fixed"
                    ? "bg-green-700 text-green-100"
                    : result.status === "BLOCKED"
                      ? "bg-red-700 text-red-100"
                      : "bg-yellow-700 text-yellow-100"
                }`}
              >
                {result.status === "fixed"
                  ? "FIXED & EXECUTED ✓"
                  : result.status === "BLOCKED"
                    ? "GUARDRAIL BLOCKED 🛡️"
                    : "ATTEMPTED"}
              </span>
              <span className="text-xs text-gray-300 font-medium">
                {result.fixDescription}
              </span>
            </div>

            {result.status === "fixed" && (
              <button
                type="button"
                onClick={handleCopyFixed}
                className="px-2.5 py-1.5 text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 rounded border border-gray-700 transition-colors"
              >
                {copied ? "Copied!" : "📋 Copy Fixed Code"}
              </button>
            )}
          </div>

          {/* Grid: Code Diff & Execution Output */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Diff or Traceback */}
            <div className="bg-gray-950 border border-gray-800 rounded-lg p-3">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                {result.status === "BLOCKED"
                  ? "Security Incident Log"
                  : "Unified Code Diff"}
              </div>
              {result.diff ? (
                <div className="font-mono text-xs max-h-52 overflow-y-auto space-y-0.5 bg-black/60 rounded p-2">
                  {result.diff.split("\n").map((line, idx) => {
                    const isAdd =
                      line.startsWith("+") && !line.startsWith("+++");
                    const isDel =
                      line.startsWith("-") && !line.startsWith("---");
                    const isHunk = line.startsWith("@@");
                    return (
                      <div
                        // eslint-disable-next-line react/no-array-index-key
                        key={idx}
                        className={`px-1 rounded whitespace-pre-wrap break-all ${
                          isAdd
                            ? "bg-green-950/70 text-green-400 font-semibold"
                            : isDel
                              ? "bg-red-950/70 text-red-400 line-through"
                              : isHunk
                                ? "text-cyan-400 font-bold"
                                : "text-gray-400"
                        }`}
                      >
                        {line}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="font-mono text-xs text-red-400 bg-red-950/30 p-2 rounded max-h-52 overflow-y-auto whitespace-pre-wrap">
                  {result.errorTraceback}
                </div>
              )}
            </div>

            {/* Execution Output */}
            <div className="bg-gray-950 border border-gray-800 rounded-lg p-3">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                Sandbox Execution Output
              </div>
              <div className="font-mono text-xs bg-black/60 rounded p-2 max-h-52 overflow-y-auto text-green-300 whitespace-pre-wrap">
                {result.executionOutput || "(No standard output)"}
              </div>
            </div>
          </div>

          {/* Fixed Source Code Preview */}
          {result.status === "fixed" &&
            result.fixedCode !== result.originalCode && (
              <div className="bg-gray-950 border border-gray-800 rounded-lg p-3">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Fixed Source Code
                </div>
                <pre className="font-mono text-xs bg-black/60 p-3 rounded text-blue-200 overflow-x-auto whitespace-pre-wrap">
                  {result.fixedCode}
                </pre>
              </div>
            )}
        </div>
      )}
    </div>
  );
}
