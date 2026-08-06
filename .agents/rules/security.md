# SHKOPA Security & DevSecOps Master Rules

> **Purpose**: This file defines mandatory security, architecture, and coding guardrails for the **SHKOPA** platform based on the *Secure Vibe Coding Risk Management Framework*.
> **Editable**: You can freely modify existing rules, update thresholds, or append new security rules at any time.

---

## 1. Data Security & Persistence

* **PARAMETERIZATION**: All database interactions handling user-facing inputs must use parameterized queries or prepared statements (`?` or `$1`). Never use string concatenation or template literal interpolation for raw SQL/NoSQL queries.
* **ROW LEVEL SECURITY (RLS)**: Every database table or collection storing user-specific or sensitive data (shopping carts, orders, shopper profiles, vendor payouts) must explicitly enforce Row Level Security. Enforce row isolation based on authenticated system identifiers (e.g., `user_id = auth.uid()`).

---

## 2. Zero Hardcoded Secrets & Credential Protection

* **NO SECRETS IN CODE**: Never hardcode real or placeholder API keys, tokens, database passwords, or private credentials in source code.
* **ENVIRONMENT VARIABLES**: Abstract all credentials, endpoints, and integration keys behind system environment variables loaded via `.env` files locally.
* **GIT SHIELD**: Ensure `.env` is listed in `.gitignore`. Maintain a clean `.env.example` file in the project root with dummy placeholders for team onboarding.
* **SECRET SCANNING**: Verify that local pre-commit tools (`gitleaks`, `trufflehog`) or GitHub Secret Scanning are active to block accidental pushes.

---

## 3. Input Sanitization & OWASP Compliance

* **XSS PREVENTION**: All user inputs rendered in the UI (e.g., delivery notes, shop names, user profiles) must be explicitly sanitized or escaped. Never output raw HTML strings using unsafe methods like `dangerouslySetInnerHTML` or unescaped innerText overrides.
* **OWASP TOP 10**: Adhere strictly to OWASP Top 10 guidelines across all frontend and backend endpoints. Perform strict input validation at system boundaries using native functions or established schema validators (e.g., Zod/Joi).

---

## 4. Ecosystem & Dependency Hygiene (Anti-Slopsquatting)

* **VERIFY PACKAGES**: Never install an external library suggested by AI without verifying its existence, age, download count, and provenance on official package registries (`npmjs.com`, `pypi.org`).
* **PREFER NATIVE APIS**: Prioritize standard language utilities (e.g., standard `fetch()` API) over unnecessary third-party micro-packages.
* **NO HALLUCINATED PACKAGES**: If an external library's existence cannot be confirmed, write the required logic natively from scratch.

---

## 5. SRR (Small, Reversible, & Reviewable) Development

* **DYNAMIC MODULAR SLICES**: Break feature implementation into focused, atomic tasks. While **30–50 lines of code** serves as the target baseline for simple tasks, the slice size may dynamically expand based on the minimum/maximum lines required to accomplish a complete, cohesive single atomic task.
* **HARD CEILING & MANDATORY SPLIT**: Set an absolute **Hard Limit Ceiling of 150 lines of code** per prompt/task block. If a task's implementation logic or code volume exceeds 150 lines, it **MUST** demand an automatic split into micro-sectioned sub-tasks before proceeding.
* **MICRO-COMMITS**: Commit code frequently (`git commit -m "feat: description"`) whenever a feature increment passes manual inspection.
* **ESCAPE HATCH**: If AI changes corrupt the application state, use `git reset --hard HEAD` to instantly revert to the last safe checkpoint instead of entering an endless repair loop.
* **CODE DIFF INSPECTION**: Always inspect `git diff` before accepting code changes to verify no unasked-for modifications were introduced.

---

## 6. Runtime Lockdown & Containerization

* **CONTAINER ISOLATION**: Run application services inside isolated containers (e.g., Docker Desktop) to restrict the blast radius of any potential exploits.
* **NON-ROOT EXECUTION**: Container configurations (`Dockerfile`) must utilize low-privilege application users (`USER node` or equivalent) rather than running as system `root`.

---

## 📝 How to Modify or Append Rules

To add new custom rules or update existing guidelines:
1. Open this file: [security.md](file:///C:/Users/princ/Downloads/SHKOPA/.agents/rules/security.md)
2. Add your new rule under an existing section or create a new `## Section`.
3. Save the file. The AI agent will automatically respect the updated rules in subsequent coding sessions!
