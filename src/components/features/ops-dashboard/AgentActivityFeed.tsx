import React from "react";
import { OpsEvent } from "./types";

interface AgentActivityFeedProps {
  events: OpsEvent[];
}

export function AgentActivityFeed({ events }: AgentActivityFeedProps) {
  const getEventIcon = (type: string) => {
    const icons: Record<string, string> = {
      repair_started: "🚀",
      attempt_started: "🔄",
      tests_running: "🧪",
      tests_complete: "✅",
      tests_error: "❌",
      patch_generating: "🔧",
      patch_applied: "📝",
      patch_committed: "💾",
      repair_complete: "🎉",
      repair_failed: "💥",
      guardrails_scanning: "🛡️",
      guardrails_complete: "🔒",
      heartbeat: "💓",
    };
    return icons[type] || "📌";
  };

  const getEventColor = (type: string) => {
    if (type.includes("error") || type.includes("failed")) return "text-red-400";
    if (type.includes("complete") || type === "repair_complete") return "text-green-400";
    if (type.includes("guardrail")) return "text-yellow-400";
    return "text-blue-400";
  };

  return (
    <div className="bg-gray-900 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm">
      <h3 className="text-white font-bold mb-3 text-xs uppercase tracking-wider">
        Agent Activity Feed
      </h3>
      {events.length === 0 ? (
        <div className="text-gray-500 text-center mt-8">
          Waiting for agent activity...
        </div>
      ) : (
        <div className="space-y-1">
          {[...events].reverse().map((event, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <div key={idx} className="flex items-start gap-2">
              <span className="text-gray-500 text-xs flex-shrink-0">
                {new Date(event.timestamp).toLocaleTimeString()}
              </span>
              <span className="flex-shrink-0">{getEventIcon(event.type)}</span>
              <span className={`${getEventColor(event.type)} break-all`}>
                <span className="font-semibold">[{event.type}]</span>{" "}
                {String(
                  (event.data?.message as string | undefined) ||
                    (event.data?.summary as string | undefined) ||
                    (event.data?.description as string | undefined) ||
                    JSON.stringify(event.data) ||
                    ""
                ).slice(0, 120)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
