import React from "react";

interface SecurityFinding {
  file: string;
  pattern: string;
  severity: string;
  message: string;
}

interface SecurityEvent {
  timestamp: string;
  findings: SecurityFinding[];
  filesScanned: number;
  status: string;
}

interface SecurityEventsLogProps {
  events: SecurityEvent[];
}

export function SecurityEventsLog({ events }: SecurityEventsLogProps) {
  const latest = events[events.length - 1];

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <h3 className="text-white font-bold mb-2 text-xs uppercase tracking-wider">
        🛡️ Security Guardrails
      </h3>
      {!latest ? (
        <div className="text-gray-500 text-sm text-center py-4">
          No scan results yet
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                latest.status === "OK"
                  ? "bg-green-700 text-green-100"
                  : "bg-yellow-700 text-yellow-100"
              }`}
            >
              {latest.status}
            </span>
            <span className="text-gray-400 text-xs">
              {latest.filesScanned} files scanned
            </span>
          </div>
          {latest.findings.length === 0 ? (
            <div className="text-green-400 text-xs">✓ No security issues found</div>
          ) : (
            <div className="space-y-1">
              {latest.findings.map((f, i) => (
                // eslint-disable-next-line react/no-array-index-key
                <div key={i} className="text-xs bg-gray-950 rounded p-2">
                  <span
                    className={`font-bold ${
                      f.severity === "HIGH" ? "text-red-400" : "text-yellow-400"
                    }`}
                  >
                    [{f.severity}]
                  </span>{" "}
                  <span className="text-gray-300">{f.file}</span>:{" "}
                  <span className="text-gray-400">{f.message}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
