import React from "react";

interface CodeDiffViewerProps {
  diff: string;
  attempt: number;
}

export function CodeDiffViewer({ diff, attempt }: CodeDiffViewerProps) {
  if (!diff) {
    return (
      <div className="bg-gray-900 rounded-lg p-4 h-48 flex items-center justify-center">
        <span className="text-gray-500 text-sm">No diff yet — start a repair</span>
      </div>
    );
  }

  const renderLine = (line: string, idx: number) => {
    if (line.startsWith("+") && !line.startsWith("+++")) {
      return (
        <div key={idx} className="bg-green-900/40 text-green-400 px-2">
          {line}
        </div>
      );
    }
    if (line.startsWith("-") && !line.startsWith("---")) {
      return (
        <div key={idx} className="bg-red-900/40 text-red-400 px-2">
          {line}
        </div>
      );
    }
    if (line.startsWith("@@")) {
      return (
        <div key={idx} className="text-cyan-400 px-2 font-semibold">
          {line}
        </div>
      );
    }
    return (
      <div key={idx} className="text-gray-300 px-2">
        {line}
      </div>
    );
  };

  return (
    <div className="bg-gray-900 rounded-lg p-4">
      <h3 className="text-white font-bold mb-2 text-xs uppercase tracking-wider">
        Code Diff — Attempt {attempt}
      </h3>
      <div className="font-mono text-xs overflow-x-auto overflow-y-auto max-h-48 bg-gray-950 rounded p-2">
        {diff.split("\n").map(renderLine)}
      </div>
    </div>
  );
}
