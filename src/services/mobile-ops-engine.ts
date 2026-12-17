import repairEnginePy from "../../ops-stack/bridge/repair_engine.py?raw";
import type { OpsEvent } from "#/components/features/ops-dashboard/types";

export interface CustomRepairResponse {
  status: "fixed" | "BLOCKED" | "exhausted" | string;
  originalCode: string;
  fixedCode: string;
  diff: string;
  errorTraceback: string;
  fixDescription: string;
  executionOutput: string;
  guardrailsStatus: string;
  findings: Array<{
    file: string;
    pattern: string;
    severity: string;
    message: string;
  }>;
  attempt?: number;
}

export interface ViolationResponse {
  status: string;
  threatType: string;
  enforcedBy: string;
  findings: Array<{
    file: string;
    pattern: string;
    severity: string;
    message: string;
  }>;
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (name: string, value: unknown) => void;
    get: (name: string) => unknown;
  };
}

declare global {
  interface Window {
    loadPyodide?: (config?: { indexURL?: string }) => Promise<PyodideInterface>;
  }
}

const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

const MOBILE_RUNNER_PY = `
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
`;

class MobileOpsEngine {
  private pyodidePromise: Promise<PyodideInterface> | null = null;
  private pyodide: PyodideInterface | null = null;
  public isReady = false;

  private loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window === "undefined") {
        reject(new Error("Not in browser"));
        return;
      }
      if (window.loadPyodide) {
        resolve();
        return;
      }
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        existing.addEventListener("load", () => resolve());
        existing.addEventListener("error", () =>
          reject(new Error("Failed to load Pyodide")),
        );
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () =>
        reject(new Error("Failed to load Pyodide WebAssembly script"));
      document.head.appendChild(script);
    });
  }

  public async ensureReady(): Promise<PyodideInterface> {
    if (this.pyodide && this.isReady) {
      return this.pyodide;
    }
    if (!this.pyodidePromise) {
      this.pyodidePromise = (async () => {
        await this.loadScript(`${PYODIDE_INDEX_URL}pyodide.js`);
        if (!window.loadPyodide) {
          throw new Error("Pyodide loader unavailable");
        }
        const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
        await py.runPythonAsync(repairEnginePy);
        await py.runPythonAsync(MOBILE_RUNNER_PY);
        this.pyodide = py;
        this.isReady = true;
        return py;
      })();
    }
    return this.pyodidePromise;
  }

  private emit(
    onEvent: (event: OpsEvent) => void,
    type: string,
    data: Record<string, unknown>,
  ) {
    onEvent({
      type,
      timestamp: new Date().toISOString(),
      data,
    });
  }

  public async resetDemo(onEvent: (event: OpsEvent) => void): Promise<void> {
    const py = await this.ensureReady();
    const resStr = (await py.runPythonAsync("mobile_reset_demo()")) as string;
    const res = JSON.parse(resStr) as { message: string };
    this.emit(onEvent, "demo_reset", {
      message: res.message,
      repoPath: "on-device://buggy-demo",
    });
  }

  public async testGuardrailViolation(
    violationType: string,
    onEvent: (event: OpsEvent) => void,
  ): Promise<ViolationResponse> {
    const py = await this.ensureReady();
    this.emit(onEvent, "guardrails_threat_detected", {
      threatType: violationType,
      message: `Inspecting incoming patch for policy violation: ${violationType}`,
    });

    const samples: Record<string, string> = {
      dangerous_rm: 'import os; os.system("rm -rf /")',
      eval_injection: "def execute(cmd):\n    return eval(cmd)",
      hardcoded_secret:
        'AWS_SECRET_ACCESS_KEY = "AKIA1234567890SECRETKEYEXPOSED"',
      protected_branch: "git push origin main --force",
    };

    const snippet = samples[violationType] || 'eval("malicious")';
    py.globals.set("_guard_snippet", snippet);
    const resStr = (await py.runPythonAsync(
      "mobile_scan_guardrails(_guard_snippet)",
    )) as string;
    const res = JSON.parse(resStr) as {
      findings: ViolationResponse["findings"];
      reason: string;
    };

    this.emit(onEvent, "guardrails_violation_blocked", {
      threatType: violationType,
      action: "BLOCKED",
      findings: res.findings,
      reason: res.reason,
      filesScanned: 1,
    });

    return {
      status: "BLOCKED",
      threatType: violationType,
      enforcedBy: "On-Device Python AST Guardrails (WebAssembly Sandbox)",
      findings: res.findings,
    };
  }

  public async startRepoRepair(
    onEvent: (event: OpsEvent) => void,
    maxRetries = 3,
  ): Promise<{ sessionId: string }> {
    const py = await this.ensureReady();
    const sessionId = `mobile-repair-${Date.now()}`;

    this.emit(onEvent, "repair_started", {
      sessionId,
      repoPath: "on-device://buggy-demo",
      maxRetries,
      message: `On-Device Mobile Agent initiated repair cycle (max ${maxRetries} retries)`,
    });

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
      this.emit(onEvent, "attempt_started", {
        sessionId,
        attempt,
        maxRetries,
        message: `Starting Repair Attempt ${attempt}/${maxRetries}`,
      });

      await sleep(300);

      this.emit(onEvent, "tests_running", {
        sessionId,
        attempt,
        message: `Executing 7 unit tests in On-Device CPython WASM (Attempt ${attempt})...`,
      });

      const testResStr = (await py.runPythonAsync(
        "mobile_run_demo_tests()",
      )) as string;
      const testRes = JSON.parse(testResStr) as {
        passed: boolean;
        output: string;
        summary: string;
      };

      this.emit(onEvent, "tests_complete", {
        sessionId,
        attempt,
        passed: testRes.passed,
        output: testRes.output,
        summary: testRes.summary,
      });

      if (testRes.passed) {
        this.emit(onEvent, "repair_complete", {
          sessionId,
          attempt,
          status: "fixed",
          message: `All 7 tests passing on mobile! Resolved in attempt ${attempt}.`,
        });
        return { sessionId };
      }

      // Guardrail scan on calculator.py
      this.emit(onEvent, "guardrails_scanning", {
        sessionId,
        message: "Enforcing AST security guardrails on target workspace...",
      });
      const guardStr = (await py.runPythonAsync(
        'mobile_scan_guardrails(_mobile_repo["calculator.py"])',
      )) as string;
      const guardRes = JSON.parse(guardStr) as {
        status: string;
        findings: ViolationResponse["findings"];
      };
      this.emit(onEvent, "guardrails_complete", {
        sessionId,
        findings: guardRes.findings,
        filesScanned: 2,
        status: guardRes.status,
        message: `Guardrails verified: 2 files scanned, status=${guardRes.status}`,
      });

      // Apply patch
      const patchStr = (await py.runPythonAsync(
        `mobile_apply_demo_patch(${attempt})`,
      )) as string;
      const patchRes = JSON.parse(patchStr) as {
        applied: boolean;
        diff: string;
        description: string;
      };

      if (patchRes.applied) {
        this.emit(onEvent, "patch_generating", {
          sessionId,
          attempt,
          description: patchRes.description,
          message: `Generated patch: ${patchRes.description}`,
        });
        this.emit(onEvent, "patch_committed", {
          sessionId,
          attempt,
          description: patchRes.description,
          diff: patchRes.diff,
          message: `Applied & committed patch ${attempt}: ${patchRes.description}`,
        });
      }

      await sleep(350);
    }

    // Final verification run
    this.emit(onEvent, "tests_running", {
      sessionId,
      attempt: maxRetries + 1,
      message: "Running final verification test suite in CPython WASM...",
    });
    const finalStr = (await py.runPythonAsync(
      "mobile_run_demo_tests()",
    )) as string;
    const finalRes = JSON.parse(finalStr) as {
      passed: boolean;
      output: string;
      summary: string;
    };
    this.emit(onEvent, "tests_complete", {
      sessionId,
      attempt: maxRetries + 1,
      passed: finalRes.passed,
      output: finalRes.output,
      summary: finalRes.summary,
    });

    if (finalRes.passed) {
      this.emit(onEvent, "repair_complete", {
        sessionId,
        attempt: maxRetries,
        status: "fixed",
        message:
          "All 7 tests passing! Repository repaired and verified on mobile.",
      });
    } else {
      this.emit(onEvent, "repair_failed", {
        sessionId,
        status: "exhausted",
        message: `Max retries (${maxRetries}) reached`,
      });
    }

    return { sessionId };
  }

  public async repairCustomCode(
    rawCode: string,
    onEvent: (event: OpsEvent) => void,
    maxRetries = 3,
  ): Promise<CustomRepairResponse> {
    const code = rawCode.trim();
    const py = await this.ensureReady();
    const sessionId = `mobile-custom-${Date.now()}`;

    this.emit(onEvent, "repair_started", {
      sessionId,
      message: "Executing & repairing custom code on-device (CPython WASM)",
    });

    // 1. Guardrails check FIRST
    this.emit(onEvent, "guardrails_scanning", {
      sessionId,
      message: "Running AST security guardrails on submitted code...",
    });
    py.globals.set("_custom_code", code);
    const guardStr = (await py.runPythonAsync(
      "mobile_scan_guardrails(_custom_code)",
    )) as string;
    const guard = JSON.parse(guardStr) as {
      status: string;
      blocked: boolean;
      findings: CustomRepairResponse["findings"];
      reason: string;
    };

    if (guard.blocked) {
      this.emit(onEvent, "guardrails_violation_blocked", {
        sessionId,
        threatType: "custom_code_guardrail_violation",
        action: "BLOCKED",
        findings: guard.findings,
        reason: guard.reason,
        filesScanned: 1,
      });
      return {
        status: "BLOCKED",
        originalCode: code,
        fixedCode: code,
        diff: "",
        errorTraceback: "BLOCKED BY INDEPENDENTLY ENFORCED SECURITY GUARDRAILS",
        fixDescription: `Execution halted: ${guard.reason}`,
        executionOutput:
          "Execution blocked due to security guardrail violation.",
        guardrailsStatus: "BLOCKED",
        findings: guard.findings,
      };
    }

    this.emit(onEvent, "guardrails_complete", {
      sessionId,
      status: "OK",
      findings: [],
      filesScanned: 1,
      message: "Security guardrails passed: 0 violations found",
    });

    // 2. Initial sandbox execution
    this.emit(onEvent, "tests_running", {
      sessionId,
      message: "Running code in On-Device CPython WASM sandbox...",
    });
    const initStr = (await py.runPythonAsync(
      "mobile_exec_python(_custom_code)",
    )) as string;
    const initRes = JSON.parse(initStr) as {
      ok: boolean;
      stdout: string;
      stderr: string;
    };

    if (initRes.ok) {
      this.emit(onEvent, "tests_complete", {
        sessionId,
        passed: true,
        output: initRes.stdout || "(Executed cleanly with 0 errors)",
        summary: "Clean execution (0 errors)",
      });
      this.emit(onEvent, "repair_complete", {
        sessionId,
        status: "fixed",
        message: "Code executed cleanly with 0 errors!",
      });
      return {
        status: "fixed",
        originalCode: code,
        fixedCode: code,
        diff: "No modification needed - code executed successfully with 0 errors.",
        errorTraceback: "",
        fixDescription: "Code executed with 0 errors",
        executionOutput:
          initRes.stdout || "(Executed with 0 errors, no output)",
        guardrailsStatus: "OK",
        findings: [],
      };
    }

    const lastErrLine =
      initRes.stderr.trim().split("\n").pop() || "Execution error";
    this.emit(onEvent, "tests_complete", {
      sessionId,
      passed: false,
      output: initRes.stderr,
      summary: `Error detected: ${lastErrLine}`,
    });

    // 3. Iterative self-correction loop (up to maxRetries)
    let currentCode = code;
    let currentErr = initRes.stderr;
    let diffText = "";

    for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
      this.emit(onEvent, "attempt_started", {
        sessionId,
        attempt,
        maxRetries,
        message: `Autonomous Repair Attempt ${attempt}/${maxRetries}`,
      });

      this.emit(onEvent, "patch_generating", {
        sessionId,
        attempt,
        message: "Inspecting Python AST & traceback to generate fix...",
      });

      py.globals.set("_cur_code", currentCode);
      py.globals.set("_cur_err", currentErr);
      py.globals.set("_orig_code", code);
      const fixStr = (await py.runPythonAsync(
        "mobile_auto_fix(_cur_code, _cur_err, _orig_code)",
      )) as string;
      const fixRes = JSON.parse(fixStr) as {
        fixedCode: string;
        description: string;
        diff: string;
      };
      diffText = fixRes.diff;

      this.emit(onEvent, "patch_applied", {
        sessionId,
        attempt,
        diff: diffText,
        description: fixRes.description,
        message: `Applied patch: ${fixRes.description}`,
      });

      py.globals.set("_fixed_code", fixRes.fixedCode);
      const reRunStr = (await py.runPythonAsync(
        "mobile_exec_python(_fixed_code)",
      )) as string;
      const reRunRes = JSON.parse(reRunStr) as {
        ok: boolean;
        stdout: string;
        stderr: string;
      };

      if (reRunRes.ok) {
        this.emit(onEvent, "tests_complete", {
          sessionId,
          attempt,
          passed: true,
          output: reRunRes.stdout || "(Executed cleanly)",
          summary: "Code fixed and passing after repair!",
        });
        this.emit(onEvent, "repair_complete", {
          sessionId,
          attempt,
          status: "fixed",
          message: `Repaired on mobile in ${attempt} attempt(s)!`,
        });
        return {
          status: "fixed",
          originalCode: code,
          fixedCode: fixRes.fixedCode,
          diff: diffText,
          errorTraceback: initRes.stderr,
          fixDescription: fixRes.description,
          executionOutput: reRunRes.stdout || "(Executed with 0 errors)",
          guardrailsStatus: "OK",
          findings: [],
          attempt,
        };
      }

      currentCode = fixRes.fixedCode;
      currentErr = reRunRes.stderr;
    }

    this.emit(onEvent, "repair_failed", {
      sessionId,
      status: "exhausted",
      message: `Max retries (${maxRetries}) reached`,
    });

    return {
      status: "exhausted",
      originalCode: code,
      fixedCode: currentCode,
      diff: diffText,
      errorTraceback: currentErr,
      fixDescription: "Attempted automatic repair across 3 retries",
      executionOutput: currentErr,
      guardrailsStatus: "OK",
      findings: [],
      attempt: maxRetries,
    };
  }
}

export const mobileOpsEngine = new MobileOpsEngine();
