import React from "react";

interface TestResult {
  attempt: number;
  passed: boolean;
  output: string;
  summary: string;
}

interface TestResultsPanelProps {
  results: TestResult[];
}

export function TestResultsPanel({ results }: TestResultsPanelProps) {
  const latest = results[results.length - 1];

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <h3 className="text-white font-bold mb-2 text-xs uppercase tracking-wider">
        Test Results
      </h3>
      {!latest ? (
        <div className="text-gray-500 text-sm text-center py-6">
          No test runs yet
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                latest.passed
                  ? "bg-green-700 text-green-100"
                  : "bg-red-700 text-red-100"
              }`}
            >
              {latest.passed ? "PASS" : "FAIL"}
            </span>
            <span className="text-gray-400 text-xs">Attempt {latest.attempt}</span>
            <span className="text-gray-300 text-xs">{latest.summary}</span>
          </div>
          <div className="font-mono text-xs text-gray-400 bg-gray-950 rounded p-2 max-h-32 overflow-y-auto whitespace-pre-wrap">
            {latest.output?.slice(-800) || "No output"}
          </div>
          {results.length > 1 && (
            <div className="mt-2 flex gap-1">
              {results.map((r, i) => (
                <span
                  // eslint-disable-next-line react/no-array-index-key
                  key={i}
                  className={`w-5 h-5 rounded text-xs flex items-center justify-center ${
                    r.passed ? "bg-green-700" : "bg-red-700"
                  }`}
                  title={`Attempt ${r.attempt}: ${r.passed ? "PASS" : "FAIL"}`}
                >
                  {r.passed ? "✓" : "✗"}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
