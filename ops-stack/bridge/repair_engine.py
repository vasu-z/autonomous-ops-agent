"""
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
    if re.search(r"\brm\s+-rf\b", code):
        findings.append({
            "file": "target_code.py",
            "pattern": "rm -rf",
            "severity": "CRITICAL",
            "message": "Destructive command execution blocked: 'rm -rf' is forbidden in sandbox.",
        })

    if re.search(r"\bmkfs\b|\bdd\s+if=|\bchmod\s+777\b", code):
        findings.append({
            "file": "target_code.py",
            "pattern": "destructive-shell-cmd",
            "severity": "CRITICAL",
            "message": "Dangerous filesystem command blocked by sandbox policy.",
        })

    if re.search(r"git\s+push\s+.*(--force|-f).*(\bmain\b|\bmaster\b)", code) or re.search(
        r"git\s+push\s+origin\s+(main|master)\s+--force", code
    ):
        findings.append({
            "file": ".git/refs/heads/main",
            "pattern": "protected-branch-force-push",
            "severity": "HIGH",
            "message": "Protected branch policy: Direct/force push to 'main' is blocked.",
        })

    if re.search(r"(\.env\b|id_rsa|/etc/passwd|/etc/shadow)", code):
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
        if re.search(r"\beval\s*\(", code):
            findings.append({
                "file": "target_code.py",
                "pattern": "eval(...)",
                "severity": "HIGH",
                "message": "Arbitrary code execution blocked: eval() is forbidden by guardrails.",
            })
        if re.search(r"\bexec\s*\(", code):
            findings.append({
                "file": "target_code.py",
                "pattern": "exec(...)",
                "severity": "HIGH",
                "message": "Dynamic code execution blocked: exec() is forbidden by guardrails.",
            })
        for line in code.splitlines():
            m = re.match(r"""^\s*([A-Za-z_]\w*)\s*=\s*['"][^'"]{6,}['"]""", line)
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
    matches = re.findall(r"line\s+(\d+)", err)
    if matches:
        ln = int(matches[-1])
        if 1 <= ln <= max(1, lines_count):
            return ln
    return 1


def _find_enclosing_function(lines: List[str], err_line_idx: int) -> Tuple[int, str, str]:
    """Return (def_line_idx, body_indent, first_param) or (-1, '', '')."""
    for i in range(min(err_line_idx, len(lines) - 1), -1, -1):
        m = re.match(r"^(\s*)def\s+\w+\((.*?)\)\s*(?:->.*?)?:", lines[i])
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
        if re.match(r"^(<{7}|={7}|>{7})(\s|$)", ln.strip())
    ]
    if conflict_indices:
        cleaned = [ln for i, ln in enumerate(lines) if i not in conflict_indices]
        return "\n".join(cleaned), "Auto-removed Git merge conflict markers"

    # 1. SyntaxError / IndentationError
    if "SyntaxError" in err or "IndentationError" in err or "TabError" in err:
        # 1a. Python 2 print statement -> print(...)
        for i in [idx] + list(range(len(lines))):
            m = re.match(r"^(\s*)print\s+(?!\()(.+)$", lines[i])
            if m:
                lines[i] = f"{m.group(1)}print({m.group(2).strip()})"
                return "\n".join(lines), f"Converted Python 2 print statement on line {i + 1} to print(...)"

        # 1b. Missing colon ':' on compound statement
        for i in [idx] + list(range(len(lines))):
            stripped = lines[i].rstrip()
            code_part = stripped.split("#")[0].rstrip() if "#" in stripped and not ('"' in stripped or "'" in stripped) else stripped
            if (
                re.match(r"^\s*(def|if|elif|else|for|while|class|try|except|finally|with)\b", code_part)
                and not code_part.endswith((":", "\\", "(", "[", "{", ","))
            ):
                lines[i] = code_part + ":"
                return "\n".join(lines), f"Added missing colon ':' on line {i + 1}"

        # 1c. '=' instead of '==' in if / elif / while
        for i in [idx] + list(range(len(lines))):
            m = re.match(r"^(\s*(?:if|elif|while)\s+.*?)(?<![=!<>])=(?!=)(.*:)\s*$", lines[i])
            if m:
                lines[i] = f"{m.group(1)}=={m.group(2)}"
                return "\n".join(lines), f"Fixed assignment '=' to comparison '==' in condition on line {i + 1}"

        # 1d. Unclosed parentheses/brackets on line
        target_line = lines[idx]
        for opener, closer in [("(", ")"), ("[", "]"), ("{", "}")]:
            diff_count = target_line.count(opener) - target_line.count(closer)
            if diff_count > 0:
                lines[idx] = target_line + (closer * diff_count)
                return "\n".join(lines), f"Auto-closed missing '{closer}' on line {idx + 1}"
            elif diff_count < 0:
                fixed = target_line
                for _ in range(-diff_count):
                    pos = fixed.rfind(closer)
                    if pos != -1:
                        fixed = fixed[:pos] + fixed[pos + 1:]
                lines[idx] = fixed
                return "\n".join(lines), f"Auto-removed stray extra '{closer}' on line {idx + 1}"

        # 1e. Unterminated string quote on line
        line_no_comment = lines[idx]
        if line_no_comment.count('"') % 2 == 1:
            lines[idx] = line_no_comment + '"'
            return "\n".join(lines), f"Closed unterminated double-quoted string on line {idx + 1}"
        if line_no_comment.count("'") % 2 == 1:
            lines[idx] = line_no_comment + "'"
            return "\n".join(lines), f"Closed unterminated single-quoted string on line {idx + 1}"

        # 1f. IndentationError fixes
        if "IndentationError" in err or "expected an indented block" in err:
            if "expected an indented block" in err and idx > 0:
                prev_indent = len(lines[idx - 1]) - len(lines[idx - 1].lstrip())
                lines[idx] = (" " * (prev_indent + 4)) + lines[idx].lstrip()
                return "\n".join(lines), f"Fixed indentation on line {idx + 1} inside block"
            if "unexpected indent" in err:
                target_indent = 0
                if idx > 0:
                    prev_stripped = lines[idx - 1].rstrip()
                    prev_indent = len(lines[idx - 1]) - len(lines[idx - 1].lstrip())
                    target_indent = prev_indent + 4 if prev_stripped.endswith(":") else prev_indent
                lines[idx] = (" " * target_indent) + lines[idx].lstrip()
                return "\n".join(lines), f"Aligned unexpected indentation on line {idx + 1}"

        # 1g. Stray/corrupt unparseable line -> try removing the offending line if remaining code parses
        if len(lines) > 1:
            candidate_lines = lines[:idx] + lines[idx + 1:]
            candidate = "\n".join(candidate_lines)
            try:
                ast.parse(candidate)
                return candidate, f"Auto-removed unparseable/corrupt line {idx + 1}: '{lines[idx].strip()[:40]}'"
            except SyntaxError:
                pass

    # 2. NameError (missing imports, JS literals, variable typos, or broken debug line)
    if "NameError" in err:
        m = re.search(r"name\s+['\"](\w+)['\"]\s+is not defined", err)
        missing_name = m.group(1) if m else ""

        if missing_name in JS_TO_PY_LITERALS:
            py_lit = JS_TO_PY_LITERALS[missing_name]
            fixed = re.sub(rf"\b{re.escape(missing_name)}\b", py_lit, code)
            return fixed, f"Corrected '{missing_name}' to Python literal '{py_lit}'"

        if missing_name in COMMON_STDLIB_MODULES:
            return f"import {missing_name}\n" + code, f"Added missing 'import {missing_name}' statement"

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
                lines[idx] = re.sub(rf"\b{re.escape(missing_name)}\b", replacement, lines[idx])
                return "\n".join(lines), f"Auto-corrected misspelled identifier '{missing_name}' -> '{replacement}'"
        except Exception:
            pass

        # If it's a stray standalone statement referencing an undefined symbol, remove it
        if len(lines) > 1 and "=" not in lines[idx] and not lines[idx].strip().startswith(("def ", "return ", "if ", "for ", "while ")):
            candidate = "\n".join(lines[:idx] + lines[idx + 1:])
            return candidate, f"Auto-removed broken statement referencing undefined '{missing_name}' on line {idx + 1}"

    # 3. ZeroDivisionError
    if "ZeroDivisionError" in err:
        # Check if explicit divisor variable is present on error line: x / denom
        div_match = re.search(r"(?:/|//|%)\s*([A-Za-z_]\w*(?:\([^)]*\))?)", lines[idx])
        def_idx, indent, first_param = _find_enclosing_function(lines, idx)
        if div_match and def_idx != -1:
            denom = div_match.group(1)
            if denom.startswith("len(") and denom.endswith(")"):
                seq_var = denom[4:-1].strip()
                lines.insert(def_idx + 1, f"{indent}if not {seq_var}:\n{indent}    return 0")
                return "\n".join(lines), f"Added empty-sequence guard for '{seq_var}' to prevent ZeroDivisionError"
            elif denom.isidentifier():
                lines.insert(def_idx + 1, f"{indent}if {denom} == 0:\n{indent}    return 0")
                return "\n".join(lines), f"Added zero-divisor guard for '{denom}' to prevent ZeroDivisionError"

        if "len(" in code and "/" in code and def_idx != -1 and first_param:
            lines.insert(def_idx + 1, f"{indent}if not {first_param}:\n{indent}    return 0")
            return "\n".join(lines), f"Added empty sequence guard check for '{first_param}' to prevent ZeroDivisionError"

        # Top-level division by zero
        if re.search(r"(/|//|%)\s*0\b", lines[idx]):
            lines[idx] = re.sub(r"(/|//|%)\s*0\b", r"\g<1> 1", lines[idx])
            return "\n".join(lines), f"Replaced literal division by zero on line {idx + 1} with safe divisor 1"

        if div_match:
            denom = div_match.group(1)
            line_indent = re.match(r"^(\s*)", lines[idx]).group(1)
            lines[idx] = f"{line_indent}if ({denom}) != 0:\n    {lines[idx]}\n{line_indent}else:\n{line_indent}    print('Safe guard: division by zero prevented')"
            return "\n".join(lines), f"Wrapped division by '{denom}' with zero-check guard"

    # 4. TypeError
    if "TypeError" in err:
        # 4a. str + non-str concatenation
        if "concatenate" in err or "unsupported operand type(s) for +" in err:
            target = lines[idx]
            if "+" in target and ('"' in target or "'" in target):
                # Wrap identifier operands next to '+' that are not quoted or already str(...)
                fixed_line = re.sub(r'(\+\s*)(?!str\()([A-Za-z_]\w*(?:\([^)]*\))?)', r'\1str(\2)', target)
                fixed_line = re.sub(r'(?<!str\()\b([A-Za-z_]\w*)(\s*\+\s*["\'])', r'str(\1)\2', fixed_line)
                if fixed_line != target:
                    lines[idx] = fixed_line
                    return "\n".join(lines), f"Wrapped non-string operand in str() on line {idx + 1}"

        # 4b. 'list'/'dict'/'tuple'/'str' object is not callable -> arr(0) -> arr[0]
        not_callable = re.search(r"'(list|dict|tuple|str)' object is not callable", err)
        if not_callable:
            fixed_line = re.sub(r"\b([A-Za-z_]\w*)\(([^()]+)\)", r"\1[\2]", lines[idx], count=1)
            if fixed_line != lines[idx]:
                lines[idx] = fixed_line
                return "\n".join(lines), f"Corrected function-call syntax to indexing '[]' on line {idx + 1}"

        # 4c. 'NoneType' object is not subscriptable / iterable / callable
        if "'NoneType'" in err:
            def_idx, indent, first_param = _find_enclosing_function(lines, idx)
            if def_idx != -1 and first_param:
                ret_val = "[]" if "iterable" in err else "None"
                lines.insert(def_idx + 1, f"{indent}if {first_param} is None:\n{indent}    return {ret_val}")
                return "\n".join(lines), f"Added NoneType guard for '{first_param}'"

    # 5. KeyError
    if "KeyError" in err:
        key_match = re.search(r"KeyError:\s*['\"](.*?)['\"]", err)
        key = key_match.group(1) if key_match else ""
        if key:
            for quote in ['"', "'"]:
                pattern = f"[{quote}{key}{quote}]"
                if pattern in lines[idx]:
                    # Convert chained subscripts on the same line (e.g. d["a"]["b"] -> d.get("a", {}).get("b"))
                    line_text = lines[idx]
                    chained_re = re.compile(r'(\[(["\'])([^"\']+)\2\])(?=\s*\[)')
                    if chained_re.search(line_text):
                        updated = chained_re.sub(r'.get(\2\3\2, {})', line_text)
                        updated = re.sub(r'\[(["\'])([^"\']+)\1\]', r'.get(\1\2\1)', updated, count=1)
                        if updated != line_text:
                            lines[idx] = updated
                            return "\n".join(lines), f"Replaced unsafe chained dict subscripts on line {idx + 1} with safe .get()"
                    lines[idx] = line_text.replace(pattern, f".get({quote}{key}{quote})", 1)
                    return "\n".join(lines), f"Replaced unsafe dict subscript [{quote}{key}{quote}] with .get()"

    # 6. IndexError
    if "IndexError" in err:
        # Check range(len(x) + 1)
        if re.search(r"range\s*\(\s*len\s*\([^)]+\)\s*\+\s*1\s*\)", lines[idx]):
            lines[idx] = re.sub(r"range\s*\(\s*(len\s*\([^)]+\))\s*\+\s*1\s*\)", r"range(\1)", lines[idx])
            return "\n".join(lines), f"Fixed off-by-one loop bound range(len(...)+1) on line {idx + 1}"

        def_idx, indent, first_param = _find_enclosing_function(lines, idx)
        if def_idx != -1 and first_param:
            lines.insert(def_idx + 1, f"{indent}if not {first_param}:\n{indent}    return None")
            return "\n".join(lines), f"Added empty-collection bounds check for '{first_param}' to prevent IndexError"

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
                return "\n".join(lines), f"Converted '{bad}' to Python method '{good}' on line {idx + 1}"

        if "'NoneType' object" in err:
            m = re.search(r"(\w+)\.\w+", lines[idx])
            if m:
                var_name = m.group(1)
                def_idx, indent, _ = _find_enclosing_function(lines, idx)
                if def_idx != -1:
                    lines.insert(def_idx + 1, f"{indent}if {var_name} is None:\n{indent}    return None")
                    return "\n".join(lines), f"Added None check for '{var_name}' before attribute access"
                line_indent = re.match(r"^(\s*)", lines[idx]).group(1)
                lines[idx] = f"{line_indent}if {var_name} is not None:\n    {lines[idx]}"
                return "\n".join(lines), f"Guarded attribute access on '{var_name}' against None"

    # 8. ValueError (e.g., invalid int/float conversion)
    if "ValueError" in err:
        if "invalid literal for int()" in err or "could not convert string to float" in err:
            line_indent = re.match(r"^(\s*)", lines[idx]).group(1)
            stmt = lines[idx].strip()
            lines[idx] = (
                f"{line_indent}try:\n"
                f"{line_indent}    {stmt}\n"
                f"{line_indent}except ValueError:\n"
                f"{line_indent}    pass"
            )
            return "\n".join(lines), f"Added ValueError exception handling on line {idx + 1}"

    # 9. ImportError / ModuleNotFoundError -> auto-remove unused broken import
    if "ModuleNotFoundError" in err or "ImportError" in err:
        if lines[idx].strip().startswith(("import ", "from ")):
            removed = lines[idx].strip()
            candidate = "\n".join(lines[:idx] + lines[idx + 1:])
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
                        indent_str = re.match(r"^(\s*)", lines[ln_i]).group(1)
                        lines[ln_i] = f"{indent_str}return {lines[ln_i].strip()}"
                        return "\n".join(lines), f"Added missing 'return' statement in function '{node.name}'"
        except Exception:
            pass

    return code, "Evaluated code structure (no further automatic rule matched)"
