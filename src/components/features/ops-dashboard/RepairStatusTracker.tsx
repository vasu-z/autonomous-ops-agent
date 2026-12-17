import React from "react";

type RepairStatus =
  | "idle"
  | "started"
  | "attempt_1"
  | "attempt_2"
  | "attempt_3"
  | "fixed"
  | "exhausted";

interface RepairSession {
  id: string;
  status: RepairStatus | string;
  attempt: number;
  maxRetries: number;
  startedAt: string;
}

interface RepairStatusTrackerProps {
  session: RepairSession | null;
  onStartRepair: () => void;
  isConnected: boolean;
}

export function RepairStatusTracker({
  session,
  onStartRepair,
  isConnected,
}: RepairStatusTrackerProps) {
  const getStatusBadge = (status: string) => {
    const map: Record<string, { label: string; color: string }> = {
      idle: { label: "IDLE", color: "bg-gray-700 text-gray-300" },
      started: { label: "STARTING", color: "bg-blue-700 text-blue-100" },
      fixed: { label: "FIXED ✓", color: "bg-green-700 text-green-100" },
      exhausted: { label: "FAILED", color: "bg-red-700 text-red-100" },
    };
    if (status?.startsWith("attempt_")) {
      const n = status.split("_")[1];
      return { label: `ATTEMPT ${n}`, color: "bg-yellow-700 text-yellow-100" };
    }
    return map[status] || { label: status.toUpperCase(), color: "bg-gray-700 text-gray-300" };
  };

  const badge = session ? getStatusBadge(session.status) : getStatusBadge("idle");

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-bold text-xs uppercase tracking-wider">
          Repair Status
        </h3>
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-400" : "bg-yellow-400"} animate-pulse`}
          />
          <span className="text-xs text-gray-400">
            {isConnected ? "READY" : "WARMING UP"}
          </span>
        </div>
      </div>

      {session && (
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-0.5 rounded text-xs font-bold ${badge.color}`}>
              {badge.label}
            </span>
            <span className="text-gray-400 text-xs">
              Attempt {session.attempt}/{session.maxRetries}
            </span>
          </div>
          <div className="flex gap-1 mt-2">
            {Array.from({ length: session.maxRetries }).map((_, i) => {
              const attemptNum = i + 1;
              const isCurrent = session.attempt === attemptNum;
              const isDone = session.attempt > attemptNum;
              const isFixed = session.status === "fixed" && session.attempt === attemptNum;
              return (
                <div
                  // eslint-disable-next-line react/no-array-index-key
                  key={i}
                  className={`flex-1 h-2 rounded ${
                    isFixed || (isDone && session.status !== "exhausted")
                      ? "bg-green-500"
                      : isCurrent
                        ? "bg-yellow-500 animate-pulse"
                        : isDone
                          ? "bg-red-500"
                          : "bg-gray-700"
                  }`}
                  title={`Attempt ${attemptNum}`}
                />
              );
            })}
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Session: {session.id}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onStartRepair}
        disabled={
          session?.status !== "idle" &&
          session?.status !== "fixed" &&
          session?.status !== "exhausted" &&
          session !== null
        }
        className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold rounded transition-colors"
      >
        {!session || session.status === "idle" || session.status === "fixed" || session.status === "exhausted"
          ? "🚀 Start Autonomous Repair"
          : "⏳ Repair Running..."}
      </button>
    </div>
  );
}
