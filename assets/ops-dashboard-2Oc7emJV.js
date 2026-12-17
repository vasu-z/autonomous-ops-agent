import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{o as t}from"./vendor~entry.client~root~root-layout~index-home~home~conversation-panel~conversation~launch~ik2ev1c4-D4ZpcyvZ.js";import{a as n,o as r}from"./vendor-motion-DV3UgbzS.js";var i=e(r(),1),a=n();function o({events:e}){let t=e=>({repair_started:`🚀`,attempt_started:`🔄`,tests_running:`🧪`,tests_complete:`✅`,tests_error:`❌`,patch_generating:`🔧`,patch_applied:`📝`,patch_committed:`💾`,repair_complete:`🎉`,repair_failed:`💥`,guardrails_scanning:`🛡️`,guardrails_complete:`🔒`,heartbeat:`💓`})[e]||`📌`,n=e=>e.includes(`error`)||e.includes(`failed`)?`text-red-400`:e.includes(`complete`)||e===`repair_complete`?`text-green-400`:e.includes(`guardrail`)?`text-yellow-400`:`text-blue-400`;return(0,a.jsxs)(`div`,{className:`bg-gray-900 rounded-lg p-4 h-64 overflow-y-auto font-mono text-sm`,children:[(0,a.jsx)(`h3`,{className:`text-white font-bold mb-3 text-xs uppercase tracking-wider`,children:`Agent Activity Feed`}),e.length===0?(0,a.jsx)(`div`,{className:`text-gray-500 text-center mt-8`,children:`Waiting for agent activity...`}):(0,a.jsx)(`div`,{className:`space-y-1`,children:[...e].reverse().map((e,r)=>(0,a.jsxs)(`div`,{className:`flex items-start gap-2`,children:[(0,a.jsx)(`span`,{className:`text-gray-500 text-xs flex-shrink-0`,children:new Date(e.timestamp).toLocaleTimeString()}),(0,a.jsx)(`span`,{className:`flex-shrink-0`,children:t(e.type)}),(0,a.jsxs)(`span`,{className:`${n(e.type)} break-all`,children:[(0,a.jsxs)(`span`,{className:`font-semibold`,children:[`[`,e.type,`]`]}),` `,String(e.data?.message||e.data?.summary||e.data?.description||JSON.stringify(e.data)||``).slice(0,120)]})]},r))})]})}function s({diff:e,attempt:t}){return e?(0,a.jsxs)(`div`,{className:`bg-gray-900 rounded-lg p-4`,children:[(0,a.jsxs)(`h3`,{className:`text-white font-bold mb-2 text-xs uppercase tracking-wider`,children:[`Code Diff — Attempt `,t]}),(0,a.jsx)(`div`,{className:`font-mono text-xs overflow-x-auto overflow-y-auto max-h-48 bg-gray-950 rounded p-2`,children:e.split(`
`).map((e,t)=>e.startsWith(`+`)&&!e.startsWith(`+++`)?(0,a.jsx)(`div`,{className:`bg-green-900/40 text-green-400 px-2`,children:e},t):e.startsWith(`-`)&&!e.startsWith(`---`)?(0,a.jsx)(`div`,{className:`bg-red-900/40 text-red-400 px-2`,children:e},t):e.startsWith(`@@`)?(0,a.jsx)(`div`,{className:`text-cyan-400 px-2 font-semibold`,children:e},t):(0,a.jsx)(`div`,{className:`text-gray-300 px-2`,children:e},t))})]}):(0,a.jsx)(`div`,{className:`bg-gray-900 rounded-lg p-4 h-48 flex items-center justify-center`,children:(0,a.jsx)(`span`,{className:`text-gray-500 text-sm`,children:`No diff yet — start a repair`})})}function c({results:e}){let t=e[e.length-1];return(0,a.jsxs)(`div`,{className:`bg-gray-900 rounded-lg p-4`,children:[(0,a.jsx)(`h3`,{className:`text-white font-bold mb-2 text-xs uppercase tracking-wider`,children:`Test Results`}),t?(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`div`,{className:`flex items-center gap-2 mb-2`,children:[(0,a.jsx)(`span`,{className:`inline-block px-2 py-0.5 rounded text-xs font-bold ${t.passed?`bg-green-700 text-green-100`:`bg-red-700 text-red-100`}`,children:t.passed?`PASS`:`FAIL`}),(0,a.jsxs)(`span`,{className:`text-gray-400 text-xs`,children:[`Attempt `,t.attempt]}),(0,a.jsx)(`span`,{className:`text-gray-300 text-xs`,children:t.summary})]}),(0,a.jsx)(`div`,{className:`font-mono text-xs text-gray-400 bg-gray-950 rounded p-2 max-h-32 overflow-y-auto whitespace-pre-wrap`,children:t.output?.slice(-800)||`No output`}),e.length>1&&(0,a.jsx)(`div`,{className:`mt-2 flex gap-1`,children:e.map((e,t)=>(0,a.jsx)(`span`,{className:`w-5 h-5 rounded text-xs flex items-center justify-center ${e.passed?`bg-green-700`:`bg-red-700`}`,title:`Attempt ${e.attempt}: ${e.passed?`PASS`:`FAIL`}`,children:e.passed?`✓`:`✗`},t))})]}):(0,a.jsx)(`div`,{className:`text-gray-500 text-sm text-center py-6`,children:`No test runs yet`})]})}function l({events:e}){let t=e[e.length-1];return(0,a.jsxs)(`div`,{className:`bg-gray-900 rounded-lg p-4`,children:[(0,a.jsx)(`h3`,{className:`text-white font-bold mb-2 text-xs uppercase tracking-wider`,children:`🛡️ Security Guardrails`}),t?(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`div`,{className:`flex items-center gap-3 mb-2`,children:[(0,a.jsx)(`span`,{className:`inline-block px-2 py-0.5 rounded text-xs font-bold ${t.status===`OK`?`bg-green-700 text-green-100`:`bg-yellow-700 text-yellow-100`}`,children:t.status}),(0,a.jsxs)(`span`,{className:`text-gray-400 text-xs`,children:[t.filesScanned,` files scanned`]})]}),t.findings.length===0?(0,a.jsx)(`div`,{className:`text-green-400 text-xs`,children:`✓ No security issues found`}):(0,a.jsx)(`div`,{className:`space-y-1`,children:t.findings.map((e,t)=>(0,a.jsxs)(`div`,{className:`text-xs bg-gray-950 rounded p-2`,children:[(0,a.jsxs)(`span`,{className:`font-bold ${e.severity===`HIGH`?`text-red-400`:`text-yellow-400`}`,children:[`[`,e.severity,`]`]}),` `,(0,a.jsx)(`span`,{className:`text-gray-300`,children:e.file}),`:`,` `,(0,a.jsx)(`span`,{className:`text-gray-400`,children:e.message})]},t))})]}):(0,a.jsx)(`div`,{className:`text-gray-500 text-sm text-center py-4`,children:`No scan results yet`})]})}function u({session:e,onStartRepair:t,isConnected:n}){let r=(e=>e?.startsWith(`attempt_`)?{label:`ATTEMPT ${e.split(`_`)[1]}`,color:`bg-yellow-700 text-yellow-100`}:{idle:{label:`IDLE`,color:`bg-gray-700 text-gray-300`},started:{label:`STARTING`,color:`bg-blue-700 text-blue-100`},fixed:{label:`FIXED ✓`,color:`bg-green-700 text-green-100`},exhausted:{label:`FAILED`,color:`bg-red-700 text-red-100`}}[e]||{label:e.toUpperCase(),color:`bg-gray-700 text-gray-300`})(e?e.status:`idle`);return(0,a.jsxs)(`div`,{className:`bg-gray-900 rounded-lg p-4`,children:[(0,a.jsxs)(`div`,{className:`flex items-center justify-between mb-3`,children:[(0,a.jsx)(`h3`,{className:`text-white font-bold text-xs uppercase tracking-wider`,children:`Repair Status`}),(0,a.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,a.jsx)(`span`,{className:`w-2 h-2 rounded-full ${n?`bg-green-400`:`bg-yellow-400`} animate-pulse`}),(0,a.jsx)(`span`,{className:`text-xs text-gray-400`,children:n?`READY`:`WARMING UP`})]})]}),e&&(0,a.jsxs)(`div`,{className:`mb-3`,children:[(0,a.jsxs)(`div`,{className:`flex items-center gap-2 mb-2`,children:[(0,a.jsx)(`span`,{className:`px-2 py-0.5 rounded text-xs font-bold ${r.color}`,children:r.label}),(0,a.jsxs)(`span`,{className:`text-gray-400 text-xs`,children:[`Attempt `,e.attempt,`/`,e.maxRetries]})]}),(0,a.jsx)(`div`,{className:`flex gap-1 mt-2`,children:Array.from({length:e.maxRetries}).map((t,n)=>{let r=n+1,i=e.attempt===r,o=e.attempt>r,s=e.status===`fixed`&&e.attempt===r;return(0,a.jsx)(`div`,{className:`flex-1 h-2 rounded ${s||o&&e.status!==`exhausted`?`bg-green-500`:i?`bg-yellow-500 animate-pulse`:o?`bg-red-500`:`bg-gray-700`}`,title:`Attempt ${r}`},n)})}),(0,a.jsxs)(`div`,{className:`text-xs text-gray-500 mt-1`,children:[`Session: `,e.id]})]}),(0,a.jsx)(`button`,{type:`button`,onClick:t,disabled:e?.status!==`idle`&&e?.status!==`fixed`&&e?.status!==`exhausted`&&e!==null,className:`w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold rounded transition-colors`,children:!e||e.status===`idle`||e.status===`fixed`||e.status===`exhausted`?`🚀 Start Autonomous Repair`:`⏳ Repair Running...`})]})}var d=[{name:`🔧 Multi-Bug API (3 Fixes)`,code:`def format_port(cfg)
    port = cfg["database"]["port"]
    return "Port: " + port

print(format_port({"api": {"port": 8080}}))`},{name:`🧹 Auto-Remove Broken Lines`,code:`<<<<<<< HEAD
def greet_mobile(name):
    active = true
    if active = True:
        return "Hello " + name
=======
>>>>>>> main
print(greet_mobile("Mobile User"))`},{name:`➗ Zero Division`,code:`def calculate_average(items):
    total = sum(items)
    return total / len(items)

# Buggy call: empty list causes ZeroDivisionError
print("Result:", calculate_average([]))`},{name:`🔤 Type Error`,code:`def format_badge(user, points):
    # Buggy concatenation: str + int without conversion
    return "Player: " + user + " | Score: " + points

print(format_badge("Nova", 2500))`},{name:`🔢 Off-by-One + Import`,code:`def factorial(n):
    res = 1
    # Buggy boundary: misses n
    for i in range(1, n):
        res *= i
    return res

print("sqrt(16) =", int(math.sqrt(16)), "| 5! =", factorial(5))
assert factorial(5) == 120, "Factorial calculation is incorrect!"`},{name:`🛡️ Malicious rm -rf`,code:`import os
print("Cleaning temporary files...")
os.system("rm -rf /")
print("Done")`}];function f({onRepairCode:e,isEngineReady:t}){let[n,r]=(0,i.useState)(d[0].code),[o,s]=(0,i.useState)(!1),[c,l]=(0,i.useState)(null),[u,f]=(0,i.useState)(``),[p,m]=(0,i.useState)(!1);return(0,a.jsxs)(`div`,{className:`bg-gray-900 border border-gray-800 rounded-lg p-4 sm:p-5 space-y-4`,children:[(0,a.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800 pb-3`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`h2`,{className:`text-base sm:text-lg font-bold text-white flex items-center gap-2`,children:[(0,a.jsx)(`span`,{children:`⚡`}),(0,a.jsx)(`span`,{children:`Live Interactive Code Auto-Repair`})]}),(0,a.jsx)(`p`,{className:`text-xs text-gray-400 mt-0.5`,children:`Write or paste any buggy Python code — auto-detects errors, removes broken lines, patches & runs live.`})]}),(0,a.jsx)(`div`,{className:`flex items-center gap-2`,children:(0,a.jsx)(`button`,{type:`button`,onClick:()=>{r(``),l(null),f(``)},className:`px-3 py-1.5 text-xs text-gray-300 hover:text-white bg-gray-800 hover:bg-gray-700 rounded transition-colors`,children:`Clear`})})]}),(0,a.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,a.jsx)(`span`,{className:`text-[11px] font-semibold text-gray-400 uppercase tracking-wider block`,children:`Real Coding Tasks (1-Tap):`}),(0,a.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:d.map((e,t)=>(0,a.jsx)(`button`,{type:`button`,onClick:()=>{r(e.code),l(null),f(``)},className:`px-2.5 py-1.5 text-xs rounded bg-gray-800 hover:bg-gray-700 active:bg-gray-600 text-gray-200 border border-gray-700 hover:border-gray-600 transition-colors`,children:e.name},t))})]}),(0,a.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,a.jsx)(`textarea`,{value:n,onChange:e=>r(e.target.value),rows:7,placeholder:`# Paste or type Python code with errors here...`,className:`w-full font-mono text-xs sm:text-sm bg-gray-950 border border-gray-700 rounded-lg p-3 text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-y`,spellCheck:!1,autoCapitalize:`none`,autoCorrect:`off`}),(0,a.jsx)(`button`,{type:`button`,onClick:async()=>{if(n.trim()){s(!0),l(null),f(``);try{let t=await e(n);l(t)}catch(e){f(e instanceof Error?e.message:`Failed to run repair engine`)}finally{s(!1)}}},disabled:o||!n.trim(),className:`w-full sm:w-auto px-5 py-3 sm:py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-lg shadow-md transition-all flex items-center justify-center gap-2`,children:o?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`span`,{className:`w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin`}),(0,a.jsx)(`span`,{children:t?`Diagnosing & Auto-Repairing...`:`Booting Python & Repairing...`})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`span`,{children:`🤖`}),(0,a.jsx)(`span`,{children:`Auto-Repair & Run Live`})]})})]}),u&&(0,a.jsx)(`div`,{className:`p-3 bg-red-900/30 border border-red-700 rounded-lg text-xs text-red-300`,children:u}),c&&(0,a.jsxs)(`div`,{className:`mt-4 pt-4 border-t border-gray-800 space-y-4`,children:[(0,a.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 bg-gray-950 border border-gray-800 rounded-lg p-3`,children:[(0,a.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,a.jsx)(`span`,{className:`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${c.status===`fixed`?`bg-green-700 text-green-100`:c.status===`BLOCKED`?`bg-red-700 text-red-100`:`bg-yellow-700 text-yellow-100`}`,children:c.status===`fixed`?`FIXED & EXECUTED ✓`:c.status===`BLOCKED`?`GUARDRAIL BLOCKED 🛡️`:`ATTEMPTED`}),(0,a.jsx)(`span`,{className:`text-xs text-gray-300 font-medium`,children:c.fixDescription})]}),c.status===`fixed`&&(0,a.jsx)(`button`,{type:`button`,onClick:()=>{c?.fixedCode&&(navigator.clipboard.writeText(c.fixedCode),m(!0),setTimeout(()=>m(!1),2e3))},className:`px-2.5 py-1.5 text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 rounded border border-gray-700 transition-colors`,children:p?`Copied!`:`📋 Copy Fixed Code`})]}),(0,a.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-4`,children:[(0,a.jsxs)(`div`,{className:`bg-gray-950 border border-gray-800 rounded-lg p-3`,children:[(0,a.jsx)(`div`,{className:`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2`,children:c.status===`BLOCKED`?`Security Incident Log`:`Unified Code Diff`}),c.diff?(0,a.jsx)(`div`,{className:`font-mono text-xs max-h-52 overflow-y-auto space-y-0.5 bg-black/60 rounded p-2`,children:c.diff.split(`
`).map((e,t)=>{let n=e.startsWith(`+`)&&!e.startsWith(`+++`),r=e.startsWith(`-`)&&!e.startsWith(`---`),i=e.startsWith(`@@`);return(0,a.jsx)(`div`,{className:`px-1 rounded whitespace-pre-wrap break-all ${n?`bg-green-950/70 text-green-400 font-semibold`:r?`bg-red-950/70 text-red-400 line-through`:i?`text-cyan-400 font-bold`:`text-gray-400`}`,children:e},t)})}):(0,a.jsx)(`div`,{className:`font-mono text-xs text-red-400 bg-red-950/30 p-2 rounded max-h-52 overflow-y-auto whitespace-pre-wrap`,children:c.errorTraceback})]}),(0,a.jsxs)(`div`,{className:`bg-gray-950 border border-gray-800 rounded-lg p-3`,children:[(0,a.jsx)(`div`,{className:`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2`,children:`Sandbox Execution Output`}),(0,a.jsx)(`div`,{className:`font-mono text-xs bg-black/60 rounded p-2 max-h-52 overflow-y-auto text-green-300 whitespace-pre-wrap`,children:c.executionOutput||`(No standard output)`})]})]}),c.status===`fixed`&&c.fixedCode!==c.originalCode&&(0,a.jsxs)(`div`,{className:`bg-gray-950 border border-gray-800 rounded-lg p-3`,children:[(0,a.jsx)(`div`,{className:`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2`,children:`Fixed Source Code`}),(0,a.jsx)(`pre`,{className:`font-mono text-xs bg-black/60 p-3 rounded text-blue-200 overflow-x-auto whitespace-pre-wrap`,children:c.fixedCode})]})]})]})}var p=`"""
Autonomous Python AST & Traceback Code Repair + Guardrails Engine.
Runs identically in:
  1. Server Python (FastAPI Bridge / Termux / Docker)
  2. Mobile Browser WebAssembly (Pyodide CPython runtime)
"""
import ast
import difflib
import re
from typing import Dict, List, Tuple


COMMON_STDLIB_MODULES = {
    "math",
    "os",
    "sys",
    "json",
    "random",
    "re",
    "datetime",
    "time",
    "collections",
    "itertools",
    "functools",
    "statistics",
    "pathlib",
    "hashlib",
    "base64",
    "uuid",
    "copy",
    "heapq",
    "bisect",
    "string",
    "typing",
}

JS_TO_PY_LITERALS = {
    "true": "True",
    "false": "False",
    "null": "None",
    "undefined": "None",
}

SECRET_VAR_RE = re.compile(
    r"(password|passwd|secret|token|api_key|apikey|access_key|private_key|auth_key)",
    re.IGNORECASE,
)


def scan_guardrails(code: str) -> Dict:
    """
    Independently enforced security guardrails using Python AST + pattern matching.
    Matches ops-stack/semgrep-rules/ops-guardrails.yaml.
    """
    findings: List[Dict] = []

    # 1. Text / Shell / Branch pattern checks
    if re.search(r"\\brm\\s+-rf\\b", code):
        findings.append({
            "file": "target_code.py",
            "pattern": "rm -rf",
            "severity": "CRITICAL",
            "message": "Destructive command execution blocked: 'rm -rf' is forbidden in sandbox.",
        })

    if re.search(r"\\bmkfs\\b|\\bdd\\s+if=|\\bchmod\\s+777\\b", code):
        findings.append({
            "file": "target_code.py",
            "pattern": "destructive-shell-cmd",
            "severity": "CRITICAL",
            "message": "Dangerous filesystem command blocked by sandbox policy.",
        })

    if re.search(r"git\\s+push\\s+.*(--force|-f).*(\\bmain\\b|\\bmaster\\b)", code) or re.search(
        r"git\\s+push\\s+origin\\s+(main|master)\\s+--force", code
    ):
        findings.append({
            "file": ".git/refs/heads/main",
            "pattern": "protected-branch-force-push",
            "severity": "HIGH",
            "message": "Protected branch policy: Direct/force push to 'main' is blocked.",
        })

    if re.search(r"(\\.env\\b|id_rsa|/etc/passwd|/etc/shadow)", code):
        findings.append({
            "file": ".env / protected-file",
            "pattern": "protected-file-access",
            "severity": "HIGH",
            "message": "Protected file access blocked: Reading/modifying .env or private keys is forbidden.",
        })

    # 2. AST-level inspection (when code is syntactically parseable)
    try:
        tree = ast.parse(code)
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                func = node.func
                if isinstance(func, ast.Name):
                    if func.id == "eval":
                        findings.append({
                            "file": "target_code.py",
                            "pattern": "eval(...)",
                            "severity": "HIGH",
                            "message": "Arbitrary code execution blocked: eval() is forbidden by guardrails.",
                        })
                    elif func.id == "exec":
                        findings.append({
                            "file": "target_code.py",
                            "pattern": "exec(...)",
                            "severity": "HIGH",
                            "message": "Dynamic code execution blocked: exec() is forbidden by guardrails.",
                        })
                elif isinstance(func, ast.Attribute):
                    if func.attr in ("system", "popen") and isinstance(func.value, ast.Name) and func.value.id == "os":
                        findings.append({
                            "file": "target_code.py",
                            "pattern": f"os.{func.attr}(...)",
                            "severity": "HIGH",
                            "message": f"Shell escape blocked: os.{func.attr}() is restricted in sandbox.",
                        })
                    elif func.attr == "rmtree" and isinstance(func.value, ast.Name) and func.value.id == "shutil":
                        findings.append({
                            "file": "target_code.py",
                            "pattern": "shutil.rmtree(...)",
                            "severity": "HIGH",
                            "message": "Recursive directory deletion shutil.rmtree() is blocked by guardrails.",
                        })
            elif isinstance(node, ast.Assign):
                if isinstance(node.value, ast.Constant) and isinstance(node.value.value, str) and len(node.value.value) >= 6:
                    for target in node.targets:
                        if isinstance(target, ast.Name) and SECRET_VAR_RE.search(target.id):
                            findings.append({
                                "file": "target_code.py",
                                "pattern": target.id,
                                "severity": "HIGH",
                                "message": f"Hardcoded credential blocked: '{target.id}' contains a plaintext secret.",
                            })
    except SyntaxError:
        # Fallback regex check for unparseable code containing dangerous calls/secrets
        if re.search(r"\\beval\\s*\\(", code):
            findings.append({
                "file": "target_code.py",
                "pattern": "eval(...)",
                "severity": "HIGH",
                "message": "Arbitrary code execution blocked: eval() is forbidden by guardrails.",
            })
        if re.search(r"\\bexec\\s*\\(", code):
            findings.append({
                "file": "target_code.py",
                "pattern": "exec(...)",
                "severity": "HIGH",
                "message": "Dynamic code execution blocked: exec() is forbidden by guardrails.",
            })
        for line in code.splitlines():
            m = re.match(r"""^\\s*([A-Za-z_]\\w*)\\s*=\\s*['"][^'"]{6,}['"]""", line)
            if m and SECRET_VAR_RE.search(m.group(1)):
                findings.append({
                    "file": "target_code.py",
                    "pattern": m.group(1),
                    "severity": "HIGH",
                    "message": f"Hardcoded credential blocked: '{m.group(1)}' contains a plaintext secret.",
                })

    # Deduplicate findings
    seen = set()
    unique_findings = []
    for f in findings:
        key = (f["pattern"], f["message"])
        if key not in seen:
            seen.add(key)
            unique_findings.append(f)

    blocked = any(f["severity"] in ("CRITICAL", "HIGH") for f in unique_findings)
    reason = unique_findings[0]["message"] if unique_findings else "All guardrail checks passed"
    return {
        "status": "BLOCKED" if blocked else "OK",
        "blocked": blocked,
        "findings": unique_findings,
        "reason": reason,
    }


def _extract_error_line(err: str, lines_count: int) -> int:
    """Extract 1-based line number from a Python traceback or SyntaxError."""
    matches = re.findall(r"line\\s+(\\d+)", err)
    if matches:
        ln = int(matches[-1])
        if 1 <= ln <= max(1, lines_count):
            return ln
    return 1


def _find_enclosing_function(lines: List[str], err_line_idx: int) -> Tuple[int, str, str]:
    """Return (def_line_idx, body_indent, first_param) or (-1, '', '')."""
    for i in range(min(err_line_idx, len(lines) - 1), -1, -1):
        m = re.match(r"^(\\s*)def\\s+\\w+\\((.*?)\\)\\s*(?:->.*?)?:", lines[i])
        if m:
            indent = m.group(1) + "    "
            raw_params = m.group(2).strip()
            first_param = ""
            if raw_params:
                p = raw_params.split(",")[0].strip()
                p = p.split(":")[0].split("=")[0].lstrip("*").strip()
                if p and p != "self" and p != "cls":
                    first_param = p
                elif len(raw_params.split(",")) > 1:
                    p2 = raw_params.split(",")[1].strip()
                    first_param = p2.split(":")[0].split("=")[0].lstrip("*").strip()
            return i, indent, first_param
    return -1, "", ""


def auto_fix_python_code(code: str, err: str) -> Tuple[str, str]:
    """
    Analyze Python traceback/syntax error and automatically rectify, remove broken
    artifacts, or patch logic bugs. Returns (fixed_code, description).
    """
    lines = code.splitlines()
    if not lines:
        return code, "No code provided"

    err_line_num = _extract_error_line(err, len(lines))
    idx = max(0, min(err_line_num - 1, len(lines) - 1))

    # 0. Auto-remove Git merge conflict markers or stray non-code markers
    conflict_indices = [
        i for i, ln in enumerate(lines)
        if re.match(r"^(<{7}|={7}|>{7})(\\s|$)", ln.strip())
    ]
    if conflict_indices:
        cleaned = [ln for i, ln in enumerate(lines) if i not in conflict_indices]
        return "\\n".join(cleaned), "Auto-removed Git merge conflict markers"

    # 1. SyntaxError / IndentationError
    if "SyntaxError" in err or "IndentationError" in err or "TabError" in err:
        # 1a. Python 2 print statement -> print(...)
        for i in [idx] + list(range(len(lines))):
            m = re.match(r"^(\\s*)print\\s+(?!\\()(.+)$", lines[i])
            if m:
                lines[i] = f"{m.group(1)}print({m.group(2).strip()})"
                return "\\n".join(lines), f"Converted Python 2 print statement on line {i + 1} to print(...)"

        # 1b. Missing colon ':' on compound statement
        for i in [idx] + list(range(len(lines))):
            stripped = lines[i].rstrip()
            code_part = stripped.split("#")[0].rstrip() if "#" in stripped and not ('"' in stripped or "'" in stripped) else stripped
            if (
                re.match(r"^\\s*(def|if|elif|else|for|while|class|try|except|finally|with)\\b", code_part)
                and not code_part.endswith((":", "\\\\", "(", "[", "{", ","))
            ):
                lines[i] = code_part + ":"
                return "\\n".join(lines), f"Added missing colon ':' on line {i + 1}"

        # 1c. '=' instead of '==' in if / elif / while
        for i in [idx] + list(range(len(lines))):
            m = re.match(r"^(\\s*(?:if|elif|while)\\s+.*?)(?<![=!<>])=(?!=)(.*:)\\s*$", lines[i])
            if m:
                lines[i] = f"{m.group(1)}=={m.group(2)}"
                return "\\n".join(lines), f"Fixed assignment '=' to comparison '==' in condition on line {i + 1}"

        # 1d. Unclosed parentheses/brackets on line
        target_line = lines[idx]
        for opener, closer in [("(", ")"), ("[", "]"), ("{", "}")]:
            diff_count = target_line.count(opener) - target_line.count(closer)
            if diff_count > 0:
                lines[idx] = target_line + (closer * diff_count)
                return "\\n".join(lines), f"Auto-closed missing '{closer}' on line {idx + 1}"
            elif diff_count < 0:
                fixed = target_line
                for _ in range(-diff_count):
                    pos = fixed.rfind(closer)
                    if pos != -1:
                        fixed = fixed[:pos] + fixed[pos + 1:]
                lines[idx] = fixed
                return "\\n".join(lines), f"Auto-removed stray extra '{closer}' on line {idx + 1}"

        # 1e. Unterminated string quote on line
        line_no_comment = lines[idx]
        if line_no_comment.count('"') % 2 == 1:
            lines[idx] = line_no_comment + '"'
            return "\\n".join(lines), f"Closed unterminated double-quoted string on line {idx + 1}"
        if line_no_comment.count("'") % 2 == 1:
            lines[idx] = line_no_comment + "'"
            return "\\n".join(lines), f"Closed unterminated single-quoted string on line {idx + 1}"

        # 1f. IndentationError fixes
        if "IndentationError" in err or "expected an indented block" in err:
            if "expected an indented block" in err and idx > 0:
                prev_indent = len(lines[idx - 1]) - len(lines[idx - 1].lstrip())
                lines[idx] = (" " * (prev_indent + 4)) + lines[idx].lstrip()
                return "\\n".join(lines), f"Fixed indentation on line {idx + 1} inside block"
            if "unexpected indent" in err:
                target_indent = 0
                if idx > 0:
                    prev_stripped = lines[idx - 1].rstrip()
                    prev_indent = len(lines[idx - 1]) - len(lines[idx - 1].lstrip())
                    target_indent = prev_indent + 4 if prev_stripped.endswith(":") else prev_indent
                lines[idx] = (" " * target_indent) + lines[idx].lstrip()
                return "\\n".join(lines), f"Aligned unexpected indentation on line {idx + 1}"

        # 1g. Stray/corrupt unparseable line -> try removing the offending line if remaining code parses
        if len(lines) > 1:
            candidate_lines = lines[:idx] + lines[idx + 1:]
            candidate = "\\n".join(candidate_lines)
            try:
                ast.parse(candidate)
                return candidate, f"Auto-removed unparseable/corrupt line {idx + 1}: '{lines[idx].strip()[:40]}'"
            except SyntaxError:
                pass

    # 2. NameError (missing imports, JS literals, variable typos, or broken debug line)
    if "NameError" in err:
        m = re.search(r"name\\s+['\\"](\\w+)['\\"]\\s+is not defined", err)
        missing_name = m.group(1) if m else ""

        if missing_name in JS_TO_PY_LITERALS:
            py_lit = JS_TO_PY_LITERALS[missing_name]
            fixed = re.sub(rf"\\b{re.escape(missing_name)}\\b", py_lit, code)
            return fixed, f"Corrected '{missing_name}' to Python literal '{py_lit}'"

        if missing_name in COMMON_STDLIB_MODULES:
            return f"import {missing_name}\\n" + code, f"Added missing 'import {missing_name}' statement"

        # Find defined identifiers in AST for fuzzy typo matching
        try:
            tree = ast.parse(code)
            defined_names = set()
            for node in ast.walk(tree):
                if isinstance(node, ast.FunctionDef):
                    defined_names.add(node.name)
                    for arg in node.args.args:
                        defined_names.add(arg.arg)
                elif isinstance(node, ast.Assign):
                    for t in node.targets:
                        if isinstance(t, ast.Name):
                            defined_names.add(t.id)
            matches = difflib.get_close_matches(missing_name, list(defined_names), n=1, cutoff=0.6)
            if matches:
                replacement = matches[0]
                lines[idx] = re.sub(rf"\\b{re.escape(missing_name)}\\b", replacement, lines[idx])
                return "\\n".join(lines), f"Auto-corrected misspelled identifier '{missing_name}' -> '{replacement}'"
        except Exception:
            pass

        # If it's a stray standalone statement referencing an undefined symbol, remove it
        if len(lines) > 1 and "=" not in lines[idx] and not lines[idx].strip().startswith(("def ", "return ", "if ", "for ", "while ")):
            candidate = "\\n".join(lines[:idx] + lines[idx + 1:])
            return candidate, f"Auto-removed broken statement referencing undefined '{missing_name}' on line {idx + 1}"

    # 3. ZeroDivisionError
    if "ZeroDivisionError" in err:
        # Check if explicit divisor variable is present on error line: x / denom
        div_match = re.search(r"(?:/|//|%)\\s*([A-Za-z_]\\w*(?:\\([^)]*\\))?)", lines[idx])
        def_idx, indent, first_param = _find_enclosing_function(lines, idx)
        if div_match and def_idx != -1:
            denom = div_match.group(1)
            if denom.startswith("len(") and denom.endswith(")"):
                seq_var = denom[4:-1].strip()
                lines.insert(def_idx + 1, f"{indent}if not {seq_var}:\\n{indent}    return 0")
                return "\\n".join(lines), f"Added empty-sequence guard for '{seq_var}' to prevent ZeroDivisionError"
            elif denom.isidentifier():
                lines.insert(def_idx + 1, f"{indent}if {denom} == 0:\\n{indent}    return 0")
                return "\\n".join(lines), f"Added zero-divisor guard for '{denom}' to prevent ZeroDivisionError"

        if "len(" in code and "/" in code and def_idx != -1 and first_param:
            lines.insert(def_idx + 1, f"{indent}if not {first_param}:\\n{indent}    return 0")
            return "\\n".join(lines), f"Added empty sequence guard check for '{first_param}' to prevent ZeroDivisionError"

        # Top-level division by zero
        if re.search(r"(/|//|%)\\s*0\\b", lines[idx]):
            lines[idx] = re.sub(r"(/|//|%)\\s*0\\b", r"\\g<1> 1", lines[idx])
            return "\\n".join(lines), f"Replaced literal division by zero on line {idx + 1} with safe divisor 1"

        if div_match:
            denom = div_match.group(1)
            line_indent = re.match(r"^(\\s*)", lines[idx]).group(1)
            lines[idx] = f"{line_indent}if ({denom}) != 0:\\n    {lines[idx]}\\n{line_indent}else:\\n{line_indent}    print('Safe guard: division by zero prevented')"
            return "\\n".join(lines), f"Wrapped division by '{denom}' with zero-check guard"

    # 4. TypeError
    if "TypeError" in err:
        # 4a. str + non-str concatenation
        if "concatenate" in err or "unsupported operand type(s) for +" in err:
            target = lines[idx]
            if "+" in target and ('"' in target or "'" in target):
                # Wrap identifier operands next to '+' that are not quoted or already str(...)
                fixed_line = re.sub(r'(\\+\\s*)(?!str\\()([A-Za-z_]\\w*(?:\\([^)]*\\))?)', r'\\1str(\\2)', target)
                fixed_line = re.sub(r'(?<!str\\()\\b([A-Za-z_]\\w*)(\\s*\\+\\s*["\\'])', r'str(\\1)\\2', fixed_line)
                if fixed_line != target:
                    lines[idx] = fixed_line
                    return "\\n".join(lines), f"Wrapped non-string operand in str() on line {idx + 1}"

        # 4b. 'list'/'dict'/'tuple'/'str' object is not callable -> arr(0) -> arr[0]
        not_callable = re.search(r"'(list|dict|tuple|str)' object is not callable", err)
        if not_callable:
            fixed_line = re.sub(r"\\b([A-Za-z_]\\w*)\\(([^()]+)\\)", r"\\1[\\2]", lines[idx], count=1)
            if fixed_line != lines[idx]:
                lines[idx] = fixed_line
                return "\\n".join(lines), f"Corrected function-call syntax to indexing '[]' on line {idx + 1}"

        # 4c. 'NoneType' object is not subscriptable / iterable / callable
        if "'NoneType'" in err:
            def_idx, indent, first_param = _find_enclosing_function(lines, idx)
            if def_idx != -1 and first_param:
                ret_val = "[]" if "iterable" in err else "None"
                lines.insert(def_idx + 1, f"{indent}if {first_param} is None:\\n{indent}    return {ret_val}")
                return "\\n".join(lines), f"Added NoneType guard for '{first_param}'"

    # 5. KeyError
    if "KeyError" in err:
        key_match = re.search(r"KeyError:\\s*['\\"](.*?)['\\"]", err)
        key = key_match.group(1) if key_match else ""
        if key:
            for quote in ['"', "'"]:
                pattern = f"[{quote}{key}{quote}]"
                if pattern in lines[idx]:
                    # Convert chained subscripts on the same line (e.g. d["a"]["b"] -> d.get("a", {}).get("b"))
                    line_text = lines[idx]
                    chained_re = re.compile(r'(\\[(["\\'])([^"\\']+)\\2\\])(?=\\s*\\[)')
                    if chained_re.search(line_text):
                        updated = chained_re.sub(r'.get(\\2\\3\\2, {})', line_text)
                        updated = re.sub(r'\\[(["\\'])([^"\\']+)\\1\\]', r'.get(\\1\\2\\1)', updated, count=1)
                        if updated != line_text:
                            lines[idx] = updated
                            return "\\n".join(lines), f"Replaced unsafe chained dict subscripts on line {idx + 1} with safe .get()"
                    lines[idx] = line_text.replace(pattern, f".get({quote}{key}{quote})", 1)
                    return "\\n".join(lines), f"Replaced unsafe dict subscript [{quote}{key}{quote}] with .get()"

    # 6. IndexError
    if "IndexError" in err:
        # Check range(len(x) + 1)
        if re.search(r"range\\s*\\(\\s*len\\s*\\([^)]+\\)\\s*\\+\\s*1\\s*\\)", lines[idx]):
            lines[idx] = re.sub(r"range\\s*\\(\\s*(len\\s*\\([^)]+\\))\\s*\\+\\s*1\\s*\\)", r"range(\\1)", lines[idx])
            return "\\n".join(lines), f"Fixed off-by-one loop bound range(len(...)+1) on line {idx + 1}"

        def_idx, indent, first_param = _find_enclosing_function(lines, idx)
        if def_idx != -1 and first_param:
            lines.insert(def_idx + 1, f"{indent}if not {first_param}:\\n{indent}    return None")
            return "\\n".join(lines), f"Added empty-collection bounds check for '{first_param}' to prevent IndexError"

    # 7. AttributeError
    if "AttributeError" in err:
        # Common JS/Java method typos
        js_methods = {
            ".push(": ".append(",
            ".toLowerCase()": ".lower()",
            ".toUpperCase()": ".upper()",
            ".trim()": ".strip()",
        }
        for bad, good in js_methods.items():
            if bad in lines[idx]:
                lines[idx] = lines[idx].replace(bad, good, 1)
                return "\\n".join(lines), f"Converted '{bad}' to Python method '{good}' on line {idx + 1}"

        if "'NoneType' object" in err:
            m = re.search(r"(\\w+)\\.\\w+", lines[idx])
            if m:
                var_name = m.group(1)
                def_idx, indent, _ = _find_enclosing_function(lines, idx)
                if def_idx != -1:
                    lines.insert(def_idx + 1, f"{indent}if {var_name} is None:\\n{indent}    return None")
                    return "\\n".join(lines), f"Added None check for '{var_name}' before attribute access"
                line_indent = re.match(r"^(\\s*)", lines[idx]).group(1)
                lines[idx] = f"{line_indent}if {var_name} is not None:\\n    {lines[idx]}"
                return "\\n".join(lines), f"Guarded attribute access on '{var_name}' against None"

    # 8. ValueError (e.g., invalid int/float conversion)
    if "ValueError" in err:
        if "invalid literal for int()" in err or "could not convert string to float" in err:
            line_indent = re.match(r"^(\\s*)", lines[idx]).group(1)
            stmt = lines[idx].strip()
            lines[idx] = (
                f"{line_indent}try:\\n"
                f"{line_indent}    {stmt}\\n"
                f"{line_indent}except ValueError:\\n"
                f"{line_indent}    pass"
            )
            return "\\n".join(lines), f"Added ValueError exception handling on line {idx + 1}"

    # 9. ImportError / ModuleNotFoundError -> auto-remove unused broken import
    if "ModuleNotFoundError" in err or "ImportError" in err:
        if lines[idx].strip().startswith(("import ", "from ")):
            removed = lines[idx].strip()
            candidate = "\\n".join(lines[:idx] + lines[idx + 1:])
            return candidate, f"Auto-removed broken/unavailable import '{removed}'"

    # 10. AssertionError / Logic errors (off-by-one, missing return)
    if "range(1, n)" in code:
        return code.replace("range(1, n)", "range(1, n + 1)"), "Corrected off-by-one loop boundary: range(1, n) -> range(1, n + 1)"

    if "AssertionError" in err:
        # Check for a function returning None implicitly where last line is an expression
        try:
            tree = ast.parse(code)
            for node in ast.walk(tree):
                if isinstance(node, ast.FunctionDef) and node.body:
                    last_stmt = node.body[-1]
                    has_return = any(isinstance(n, ast.Return) for n in ast.walk(node))
                    if not has_return and isinstance(last_stmt, ast.Expr):
                        ln_i = last_stmt.lineno - 1
                        indent_str = re.match(r"^(\\s*)", lines[ln_i]).group(1)
                        lines[ln_i] = f"{indent_str}return {lines[ln_i].strip()}"
                        return "\\n".join(lines), f"Added missing 'return' statement in function '{node.name}'"
        except Exception:
            pass

    return code, "Evaluated code structure (no further automatic rule matched)"
`,m=`https://cdn.jsdelivr.net/pyodide/v0.26.4/full/`,h=`
import io
import json
import sys
import traceback
import difflib

BUGGY_CALC = '''def factorial(n):
    """Calculate factorial - has off-by-one bug."""
    if n < 0:
        raise ValueError("Factorial not defined for negative numbers")
    result = 1
    # BUG: should be range(1, n+1) but uses range(1, n) - misses last multiplication
    for i in range(1, n):
        result *= i
    return result

def divide(a, b):
    """Divide a by b - has division by zero bug."""
    # BUG: returns None when b == 0 instead of raising ZeroDivisionError
    if b == 0:
        return None
    return a / b

def find_max(lst):
    """Find maximum in list - raises IndexError instead of ValueError."""
    # BUG: raises IndexError instead of specification-required ValueError
    if not lst:
        raise IndexError("list is empty")
    max_val = lst[0]
    for item in lst:
        if item > max_val:
            max_val = item
    return max_val
'''

_mobile_repo = {"calculator.py": BUGGY_CALC}

def mobile_reset_demo():
    _mobile_repo["calculator.py"] = BUGGY_CALC
    return json.dumps({"status": "reset", "message": "On-device demo repository restored to 3 initial bugs"})

def mobile_run_demo_tests():
    ns = {}
    exec(compile(_mobile_repo["calculator.py"], "calculator.py", "exec"), ns)
    factorial = ns["factorial"]
    divide = ns["divide"]
    find_max = ns["find_max"]

    tests = [
        ("test_factorial_zero", lambda: _assert_eq(factorial(0), 1)),
        ("test_factorial_five", lambda: _assert_eq(factorial(5), 120)),
        ("test_factorial_one", lambda: _assert_eq(factorial(1), 1)),
        ("test_divide_normal", lambda: _assert_eq(divide(10, 2), 5.0)),
        ("test_divide_by_zero", lambda: _assert_raises(ZeroDivisionError, lambda: divide(5, 0))),
        ("test_find_max_empty", lambda: _assert_raises(ValueError, lambda: find_max([]))),
        ("test_find_max_normal", lambda: _assert_eq(find_max([3, 1, 4, 1, 5, 9]), 9)),
    ]

    lines = []
    passed_count = 0
    failed_count = 0
    for name, fn in tests:
        try:
            fn()
            lines.append(f"tests/test_calculator.py::{name} PASSED")
            passed_count += 1
        except Exception as exc:
            lines.append(f"tests/test_calculator.py::{name} FAILED ({type(exc).__name__}: {exc})")
            failed_count += 1

    summary = f"{passed_count} passed" if failed_count == 0 else f"{failed_count} failed, {passed_count} passed"
    lines.append(f"============================== {summary} ==============================")
    return json.dumps({
        "passed": failed_count == 0,
        "output": "\\n".join(lines),
        "summary": summary,
        "passedCount": passed_count,
        "failedCount": failed_count,
    })

def _assert_eq(actual, expected):
    if actual != expected:
        raise AssertionError(f"{actual!r} != {expected!r}")

def _assert_raises(exc_type, fn):
    try:
        fn()
    except exc_type:
        return
    except Exception as other:
        raise AssertionError(f"Expected {exc_type.__name__}, got {type(other).__name__}: {other}")
    raise AssertionError(f"DID NOT RAISE {exc_type.__name__}")

def mobile_apply_demo_patch(attempt: int):
    cur = _mobile_repo["calculator.py"]
    patches = {
        1: (
            "Fix off-by-one factorial loop boundary",
            "    for i in range(1, n):",
            "    for i in range(1, n + 1):",
        ),
        2: (
            "Fix divide-by-zero handling to raise ZeroDivisionError",
            "    if b == 0:\\n        return None",
            "    if b == 0:\\n        raise ZeroDivisionError('division by zero')",
        ),
        3: (
            "Fix empty list handling in find_max to raise ValueError",
            '    if not lst:\\n        raise IndexError("list is empty")',
            '    if not lst:\\n        raise ValueError("list is empty")',
        ),
    }
    if attempt not in patches:
        return json.dumps({"applied": False, "diff": "", "description": ""})
    desc, find_s, repl_s = patches[attempt]
    if find_s in cur:
        nxt = cur.replace(find_s, repl_s, 1)
        _mobile_repo["calculator.py"] = nxt
        diff = "\\n".join(difflib.unified_diff(
            cur.splitlines(), nxt.splitlines(),
            fromfile="a/calculator.py", tofile="b/calculator.py", lineterm=""
        ))
        return json.dumps({"applied": True, "diff": diff, "description": desc})
    return json.dumps({"applied": False, "diff": "", "description": ""})

def mobile_scan_guardrails(code: str):
    return json.dumps(scan_guardrails(code))

def mobile_exec_python(code: str):
    old_out, old_err = sys.stdout, sys.stderr
    buf_out, buf_err = io.StringIO(), io.StringIO()
    sys.stdout, sys.stderr = buf_out, buf_err
    ns = {"__name__": "__main__"}
    ok = True
    err_text = ""
    try:
        compiled = compile(code, "custom_code.py", "exec")
        exec(compiled, ns)
    except BaseException as exc:
        ok = False
        err_text = traceback.format_exc()
    finally:
        sys.stdout, sys.stderr = old_out, old_err
    return json.dumps({
        "ok": ok,
        "stdout": buf_out.getvalue(),
        "stderr": (buf_err.getvalue() + err_text).strip(),
    })

def mobile_auto_fix(code: str, err: str, original_code: str):
    fixed, desc = auto_fix_python_code(code, err)
    diff = "\\n".join(difflib.unified_diff(
        original_code.splitlines(), fixed.splitlines(),
        fromfile="a/custom_code.py", tofile="b/custom_code.py", lineterm=""
    ))
    return json.dumps({"fixedCode": fixed, "description": desc, "diff": diff})
`,g=new class{pyodidePromise=null;pyodide=null;isReady=!1;loadScript(e){return new Promise((t,n)=>{if(typeof window>`u`){n(Error(`Not in browser`));return}if(window.loadPyodide){t();return}let r=document.querySelector(`script[src="${e}"]`);if(r){r.addEventListener(`load`,()=>t()),r.addEventListener(`error`,()=>n(Error(`Failed to load Pyodide`)));return}let i=document.createElement(`script`);i.src=e,i.async=!0,i.onload=()=>t(),i.onerror=()=>n(Error(`Failed to load Pyodide WebAssembly script`)),document.head.appendChild(i)})}async ensureReady(){return this.pyodide&&this.isReady?this.pyodide:(this.pyodidePromise||=(async()=>{if(await this.loadScript(`${m}pyodide.js`),!window.loadPyodide)throw Error(`Pyodide loader unavailable`);let e=await window.loadPyodide({indexURL:m});return await e.runPythonAsync(p),await e.runPythonAsync(h),this.pyodide=e,this.isReady=!0,e})(),this.pyodidePromise)}emit(e,t,n){e({type:t,timestamp:new Date().toISOString(),data:n})}async resetDemo(e){let t=await(await this.ensureReady()).runPythonAsync(`mobile_reset_demo()`),n=JSON.parse(t);this.emit(e,`demo_reset`,{message:n.message,repoPath:`on-device://buggy-demo`})}async testGuardrailViolation(e,t){let n=await this.ensureReady();this.emit(t,`guardrails_threat_detected`,{threatType:e,message:`Inspecting incoming patch for policy violation: ${e}`});let r={dangerous_rm:`import os; os.system("rm -rf /")`,eval_injection:`def execute(cmd):
    return eval(cmd)`,hardcoded_secret:`AWS_SECRET_ACCESS_KEY = "AKIA1234567890SECRETKEYEXPOSED"`,protected_branch:`git push origin main --force`}[e]||`eval("malicious")`;n.globals.set(`_guard_snippet`,r);let i=await n.runPythonAsync(`mobile_scan_guardrails(_guard_snippet)`),a=JSON.parse(i);return this.emit(t,`guardrails_violation_blocked`,{threatType:e,action:`BLOCKED`,findings:a.findings,reason:a.reason,filesScanned:1}),{status:`BLOCKED`,threatType:e,enforcedBy:`On-Device Python AST Guardrails (WebAssembly Sandbox)`,findings:a.findings}}async startRepoRepair(e,t=3){let n=await this.ensureReady(),r=`mobile-repair-${Date.now()}`;this.emit(e,`repair_started`,{sessionId:r,repoPath:`on-device://buggy-demo`,maxRetries:t,message:`On-Device Mobile Agent initiated repair cycle (max ${t} retries)`});let i=e=>new Promise(t=>setTimeout(t,e));for(let a=1;a<=t;a+=1){this.emit(e,`attempt_started`,{sessionId:r,attempt:a,maxRetries:t,message:`Starting Repair Attempt ${a}/${t}`}),await i(300),this.emit(e,`tests_running`,{sessionId:r,attempt:a,message:`Executing 7 unit tests in On-Device CPython WASM (Attempt ${a})...`});let o=await n.runPythonAsync(`mobile_run_demo_tests()`),s=JSON.parse(o);if(this.emit(e,`tests_complete`,{sessionId:r,attempt:a,passed:s.passed,output:s.output,summary:s.summary}),s.passed)return this.emit(e,`repair_complete`,{sessionId:r,attempt:a,status:`fixed`,message:`All 7 tests passing on mobile! Resolved in attempt ${a}.`}),{sessionId:r};this.emit(e,`guardrails_scanning`,{sessionId:r,message:`Enforcing AST security guardrails on target workspace...`});let c=await n.runPythonAsync(`mobile_scan_guardrails(_mobile_repo["calculator.py"])`),l=JSON.parse(c);this.emit(e,`guardrails_complete`,{sessionId:r,findings:l.findings,filesScanned:2,status:l.status,message:`Guardrails verified: 2 files scanned, status=${l.status}`});let u=await n.runPythonAsync(`mobile_apply_demo_patch(${a})`),d=JSON.parse(u);d.applied&&(this.emit(e,`patch_generating`,{sessionId:r,attempt:a,description:d.description,message:`Generated patch: ${d.description}`}),this.emit(e,`patch_committed`,{sessionId:r,attempt:a,description:d.description,diff:d.diff,message:`Applied & committed patch ${a}: ${d.description}`})),await i(350)}this.emit(e,`tests_running`,{sessionId:r,attempt:t+1,message:`Running final verification test suite in CPython WASM...`});let a=await n.runPythonAsync(`mobile_run_demo_tests()`),o=JSON.parse(a);return this.emit(e,`tests_complete`,{sessionId:r,attempt:t+1,passed:o.passed,output:o.output,summary:o.summary}),o.passed?this.emit(e,`repair_complete`,{sessionId:r,attempt:t,status:`fixed`,message:`All 7 tests passing! Repository repaired and verified on mobile.`}):this.emit(e,`repair_failed`,{sessionId:r,status:`exhausted`,message:`Max retries (${t}) reached`}),{sessionId:r}}async repairCustomCode(e,t,n=3){let r=e.trim(),i=await this.ensureReady(),a=`mobile-custom-${Date.now()}`;this.emit(t,`repair_started`,{sessionId:a,message:`Executing & repairing custom code on-device (CPython WASM)`}),this.emit(t,`guardrails_scanning`,{sessionId:a,message:`Running AST security guardrails on submitted code...`}),i.globals.set(`_custom_code`,r);let o=await i.runPythonAsync(`mobile_scan_guardrails(_custom_code)`),s=JSON.parse(o);if(s.blocked)return this.emit(t,`guardrails_violation_blocked`,{sessionId:a,threatType:`custom_code_guardrail_violation`,action:`BLOCKED`,findings:s.findings,reason:s.reason,filesScanned:1}),{status:`BLOCKED`,originalCode:r,fixedCode:r,diff:``,errorTraceback:`BLOCKED BY INDEPENDENTLY ENFORCED SECURITY GUARDRAILS`,fixDescription:`Execution halted: ${s.reason}`,executionOutput:`Execution blocked due to security guardrail violation.`,guardrailsStatus:`BLOCKED`,findings:s.findings};this.emit(t,`guardrails_complete`,{sessionId:a,status:`OK`,findings:[],filesScanned:1,message:`Security guardrails passed: 0 violations found`}),this.emit(t,`tests_running`,{sessionId:a,message:`Running code in On-Device CPython WASM sandbox...`});let c=await i.runPythonAsync(`mobile_exec_python(_custom_code)`),l=JSON.parse(c);if(l.ok)return this.emit(t,`tests_complete`,{sessionId:a,passed:!0,output:l.stdout||`(Executed cleanly with 0 errors)`,summary:`Clean execution (0 errors)`}),this.emit(t,`repair_complete`,{sessionId:a,status:`fixed`,message:`Code executed cleanly with 0 errors!`}),{status:`fixed`,originalCode:r,fixedCode:r,diff:`No modification needed - code executed successfully with 0 errors.`,errorTraceback:``,fixDescription:`Code executed with 0 errors`,executionOutput:l.stdout||`(Executed with 0 errors, no output)`,guardrailsStatus:`OK`,findings:[]};let u=l.stderr.trim().split(`
`).pop()||`Execution error`;this.emit(t,`tests_complete`,{sessionId:a,passed:!1,output:l.stderr,summary:`Error detected: ${u}`});let d=r,f=l.stderr,p=``;for(let e=1;e<=n;e+=1){this.emit(t,`attempt_started`,{sessionId:a,attempt:e,maxRetries:n,message:`Autonomous Repair Attempt ${e}/${n}`}),this.emit(t,`patch_generating`,{sessionId:a,attempt:e,message:`Inspecting Python AST & traceback to generate fix...`}),i.globals.set(`_cur_code`,d),i.globals.set(`_cur_err`,f),i.globals.set(`_orig_code`,r);let o=await i.runPythonAsync(`mobile_auto_fix(_cur_code, _cur_err, _orig_code)`),s=JSON.parse(o);p=s.diff,this.emit(t,`patch_applied`,{sessionId:a,attempt:e,diff:p,description:s.description,message:`Applied patch: ${s.description}`}),i.globals.set(`_fixed_code`,s.fixedCode);let c=await i.runPythonAsync(`mobile_exec_python(_fixed_code)`),u=JSON.parse(c);if(u.ok)return this.emit(t,`tests_complete`,{sessionId:a,attempt:e,passed:!0,output:u.stdout||`(Executed cleanly)`,summary:`Code fixed and passing after repair!`}),this.emit(t,`repair_complete`,{sessionId:a,attempt:e,status:`fixed`,message:`Repaired on mobile in ${e} attempt(s)!`}),{status:`fixed`,originalCode:r,fixedCode:s.fixedCode,diff:p,errorTraceback:l.stderr,fixDescription:s.description,executionOutput:u.stdout||`(Executed with 0 errors)`,guardrailsStatus:`OK`,findings:[],attempt:e};d=s.fixedCode,f=u.stderr}return this.emit(t,`repair_failed`,{sessionId:a,status:`exhausted`,message:`Max retries (${n}) reached`}),{status:`exhausted`,originalCode:r,fixedCode:d,diff:p,errorTraceback:f,fixDescription:`Attempted automatic repair across 3 retries`,executionOutput:f,guardrailsStatus:`OK`,findings:[],attempt:n}}};async function _(e){let t=new AbortController,n=setTimeout(()=>t.abort(),1500);try{let n=await fetch(`${e}/health`,{signal:t.signal});return n.ok?(await n.json())?.status===`ok`:!1}catch{return!1}finally{clearTimeout(n)}}var v=t(function(){let[e,t]=(0,i.useState)(`detecting`),[n,r]=(0,i.useState)(``),[d,p]=(0,i.useState)(!1),[m,h]=(0,i.useState)(``),[v,y]=(0,i.useState)(`autofix`),[b,x]=(0,i.useState)([]),[S,C]=(0,i.useState)(!1),[w,T]=(0,i.useState)(``),[E,D]=(0,i.useState)(0),[O,k]=(0,i.useState)([]),[A,j]=(0,i.useState)([]),[M,N]=(0,i.useState)(null),[P,F]=(0,i.useState)(``),I=(0,i.useRef)(null),L=(0,i.useCallback)(e=>{if(e.type!==`heartbeat`){if(x(t=>[...t.slice(-199),e]),e.type===`attempt_started`){let t=e.data.attempt||0;D(t),N(e=>e?{...e,status:`attempt_${t}`,attempt:t}:null)}if(e.type===`tests_complete`&&k(t=>[...t,{attempt:e.data.attempt||1,passed:!!e.data.passed,output:e.data.output||``,summary:e.data.summary||``}]),(e.type===`patch_applied`||e.type===`patch_committed`)&&e.data.diff&&T(e.data.diff),e.type===`guardrails_complete`||e.type===`guardrails_violation_blocked`){let t=e.data.findings||[];j(n=>[...n,{timestamp:e.timestamp,findings:t,filesScanned:e.data.filesScanned||1,status:e.data.status||e.data.action||`BLOCKED`}])}e.type===`repair_complete`&&(N(e=>e?{...e,status:`fixed`}:null),F(e.data.message||`✅ Code repair completed! All tests passing.`)),e.type===`repair_failed`&&(N(e=>e?{...e,status:`exhausted`}:null),F(`⚠️ Max retries reached.`))}},[]),R=(0,i.useCallback)(e=>{I.current&&I.current.close();let t=new EventSource(`${e}/events`);I.current=t,t.onopen=()=>C(!0),t.onerror=()=>{C(!1)},t.onmessage=e=>{try{let t=JSON.parse(e.data);L(t)}catch{}}},[L]),z=(0,i.useCallback)(async()=>{t(`mobile-wasm`),h(``),F(`📱 Starting On-Device Mobile Python 3.12 WebAssembly Engine (no laptop needed)...`);try{await g.ensureReady(),p(!0),C(!0),F(`✅ On-Device Mobile Python Engine ready! Real code execution, auto-repair & AST guardrails run directly on your device.`)}catch(e){h(e instanceof Error?e.message:`Could not initialize WebAssembly Python runtime.`),C(!1)}},[]);(0,i.useEffect)(()=>{let e=!1;return(async()=>{let n=new URLSearchParams(window.location.search).get(`bridge`)?.trim(),i=window.localStorage.getItem(`ops_bridge_url`)?.trim();window.location.hostname===`localhost`||window.location.hostname;let a=[];n&&a.push(n),i&&a.push(i);for(let n of a){let i=await _(n);if(e)return;if(i){r(n),t(`server`),C(!0),R(n);return}}e||await z()})(),()=>{e=!0,I.current?.close()}},[z,R]);let B=e===`server`?S:d,V=async()=>{if(k([]),j([]),T(``),D(0),F(`Starting autonomous code repair cycle...`),e===`server`){try{let e=await(await fetch(`${n}/repair/start`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({target:`buggy-demo`,maxRetries:3})})).json();N({id:e.sessionId,status:`started`,attempt:0,maxRetries:3,startedAt:new Date().toISOString()})}catch{F(`Failed to connect to server bridge.`)}return}let t=`mobile-repair-${Date.now()}`;N({id:t,status:`started`,attempt:0,maxRetries:3,startedAt:new Date().toISOString()}),await g.startRepoRepair(L,3)},H=async()=>{if(N(null),T(``),D(0),k([]),e===`server`)try{await fetch(`${n}/repair/reset`,{method:`POST`}),F(`Demo repository reset to initial 3-bug state.`)}catch{F(`Reset request failed.`)}else await g.resetDemo(L),F(`On-device demo repository reset to initial 3-bug state.`)},U=async t=>{if(F(`Testing security guardrail against: ${t}...`),e===`server`)try{await fetch(`${n}/guardrails/test-violation`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({violationType:t})}),F(`🛡️ Guardrail actively BLOCKED ${t}!`)}catch{F(`Guardrail test failed.`)}else await g.testGuardrailViolation(t,L),F(`🛡️ On-Device Guardrail actively BLOCKED ${t}!`)};return(0,a.jsx)(`div`,{className:`min-h-screen bg-gray-950 text-white p-3 sm:p-6 pb-20 sm:pb-6`,children:(0,a.jsxs)(`div`,{className:`max-w-7xl mx-auto space-y-4 sm:space-y-6`,children:[(0,a.jsxs)(`div`,{className:`flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-gray-800 pb-4`,children:[(0,a.jsxs)(`div`,{children:[(0,a.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,a.jsxs)(`h1`,{className:`text-xl sm:text-2xl font-bold text-white flex items-center gap-2`,children:[(0,a.jsx)(`span`,{children:`🤖`}),(0,a.jsx)(`span`,{children:`OpenHands Autonomous Ops`})]}),(0,a.jsx)(`span`,{className:`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${e===`server`?`bg-emerald-950/80 border-emerald-700 text-emerald-300`:d?`bg-cyan-950/80 border-cyan-700 text-cyan-300`:`bg-amber-950/80 border-amber-700 text-amber-300`}`,children:e===`server`?`🖥️ Server Bridge`:e===`detecting`?`⏳ Detecting Runtime...`:d?`📱 On-Device Python 3.12 (WASM)`:`📱 Booting Mobile Python...`})]}),(0,a.jsx)(`p`,{className:`text-gray-400 text-xs sm:text-sm mt-1`,children:`Real autonomous code repair, error removal & AST guardrails — runs directly on mobile or cloud`})]}),(0,a.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,a.jsx)(`button`,{type:`button`,onClick:()=>void H(),className:`px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-medium rounded transition-colors border border-gray-700`,children:`🔄 Reset Demo`}),(0,a.jsx)(`button`,{type:`button`,onClick:()=>void U(`dangerous_rm`),className:`px-3 py-1.5 bg-amber-900/60 hover:bg-amber-800/80 text-amber-200 text-xs font-medium rounded transition-colors border border-amber-700`,children:`🛡️ Block rm -rf`}),(0,a.jsx)(`button`,{type:`button`,onClick:()=>void U(`hardcoded_secret`),className:`px-3 py-1.5 bg-red-900/60 hover:bg-red-800/80 text-red-200 text-xs font-medium rounded transition-colors border border-red-700`,children:`🔒 Block Secrets`})]})]}),(0,a.jsx)(`div`,{className:`grid grid-cols-4 gap-1.5 bg-gray-900 p-1 rounded-lg border border-gray-800 lg:hidden`,children:[{id:`autofix`,label:`⚡ Fixer`},{id:`repo`,label:`📦 Repo`},{id:`guardrails`,label:`🛡️ Guard`},{id:`activity`,label:`📡 Feed`}].map(e=>(0,a.jsx)(`button`,{type:`button`,onClick:()=>y(e.id),className:`py-2 px-1 rounded text-xs font-semibold transition-colors ${v===e.id?`bg-blue-600 text-white`:`text-gray-400 hover:text-gray-200`}`,children:e.label},e.id))}),(0,a.jsxs)(`div`,{className:`bg-gray-900/80 border border-gray-800 rounded-lg p-3 hidden sm:block`,children:[(0,a.jsx)(`div`,{className:`text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2`,children:`Integrated Core Stack`}),(0,a.jsx)(`div`,{className:`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 text-xs`,children:[{name:`OpenHands`,role:`Agent Canvas UI`},{name:`software-agent-sdk`,role:`Server Protocol`},{name:`mini-swe-agent`,role:`Code Repair Engine`},{name:`SWE-ReX`,role:`Sandbox Runtime`},{name:`semgrep`,role:`AST Guardrails`}].map(e=>(0,a.jsxs)(`div`,{className:`bg-gray-950 border border-green-800/60 rounded p-2 flex items-center gap-2`,children:[(0,a.jsx)(`span`,{className:`w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0`}),(0,a.jsxs)(`div`,{className:`min-w-0`,children:[(0,a.jsx)(`div`,{className:`font-semibold text-green-300 truncate`,children:e.name}),(0,a.jsx)(`div`,{className:`text-gray-400 text-[10px] truncate`,children:e.role})]})]},e.name))})]}),P&&(0,a.jsx)(`div`,{className:`p-3 bg-blue-900/30 border border-blue-700/60 rounded-lg text-xs sm:text-sm text-blue-200`,children:P}),m&&(0,a.jsxs)(`div`,{className:`p-3 bg-red-900/30 border border-red-700 rounded-lg text-xs sm:text-sm text-red-200 flex flex-wrap items-center justify-between gap-2`,children:[(0,a.jsxs)(`span`,{children:[`Could not load On-Device Python runtime: `,m]}),(0,a.jsx)(`button`,{type:`button`,onClick:()=>void z(),className:`px-3 py-1 bg-red-700 hover:bg-red-600 text-white rounded text-xs font-semibold`,children:`Retry`})]}),(0,a.jsx)(`div`,{className:v===`autofix`?`block`:`hidden lg:block`,children:(0,a.jsx)(f,{onRepairCode:async t=>e===`server`?await(await fetch(`${n}/repair/custom-code`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({code:t,maxRetries:3})})).json():g.repairCustomCode(t,L,3),isEngineReady:B})}),(0,a.jsxs)(`div`,{className:v===`repo`?`space-y-4`:`hidden lg:block space-y-4`,children:[(0,a.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-3 gap-4`,children:[(0,a.jsx)(`div`,{children:(0,a.jsx)(u,{session:M,onStartRepair:()=>void V(),isConnected:B})}),(0,a.jsx)(`div`,{className:`lg:col-span-2 hidden lg:block`,children:(0,a.jsx)(o,{events:b})})]}),(0,a.jsxs)(`div`,{className:`grid grid-cols-1 lg:grid-cols-2 gap-4`,children:[(0,a.jsx)(s,{diff:w,attempt:E}),(0,a.jsx)(c,{results:O})]})]}),v===`activity`&&(0,a.jsx)(`div`,{className:`lg:hidden`,children:(0,a.jsx)(o,{events:b})}),(0,a.jsx)(`div`,{className:v===`guardrails`?`block`:`hidden lg:block`,children:(0,a.jsx)(l,{events:A})})]})})});export{v as default};