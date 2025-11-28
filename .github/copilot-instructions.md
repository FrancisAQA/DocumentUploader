# Copilot / AI Agent Instructions for this Repository

**Purpose:** Provide concise, actionable guidance so an AI coding agent is immediately productive in this workspace.

**Repository snapshot:** This workspace currently contains a single authoritative file at the repo root: `instructions.txt`. That file contains detailed, domain-specific AI guidance for Banking Automation QA (Cypress, Playwright, Appium, security, CI examples). Use it as the primary knowledge source.

**Big Picture / Architecture (discoverable):**
- **Single-file doc:** `instructions.txt` is the primary source of domain context (banking QA workflows, test patterns, CI snippets). There are no `src/`, `package.json`, or manifest files present to infer build or runtime details.

**What the agent should do first:**
- **Read `instructions.txt`** completely before any code changes — it contains project-specific best practices and examples (Cypress/Playwright snippets, Appium capabilities, and a `.gitlab-ci.yml` example).
- **Ask the repo owner** for missing facts that cannot be inferred: primary language, package manager, test command, CI provider details, and where source code lives (if not in this repo).

**Developer workflows & commands (discoverable examples):**
- The only explicit CI example is a `GitLab CI` snippet inside `instructions.txt` (see variables like `CYPRESS_CACHE_FOLDER`, `npm run test:e2e:chrome`). Do not assume GitHub Actions or other pipelines exist unless a pipeline file is present.
- If asked to run tests locally, prompt the user for the package manager and test scripts; do not invent `npm`/`python` commands unless confirmed.

**Project-specific patterns to follow (from `instructions.txt`):**
- **Web automation:** prefer stable selectors like `data-testid`; implement custom commands for banking workflows (login, MFA, transaction flows).
- **Playwright guidance:** use `getByRole` / `getByTestId`, auto-waiting, and TypeScript examples.
- **Cypress guidance:** avoid arbitrary `cy.wait(ms)`; use fixtures and POM/App Actions patterns; capture screenshots/videos on failure.
- **Mobile automation:** Appium capabilities examples are present; follow the explicit selector and capabilities patterns in `instructions.txt`.

**Security & sensitive data rules (explicit):**
- Never hardcode credentials or secrets. Use environment variables and CI secret stores. `instructions.txt` repeatedly emphasizes this for banking contexts.

**Merging guidance (if this file already exists):**
- Preserve any existing `.github/copilot-instructions.md` content. Merge by appending new, non-conflicting sections and keeping original examples intact. If the existing file contains project-specific commands or manifests, prefer those over the general guidance here.

**When to escalate / ask the user:**
- Missing build/test commands, language/runtime, dependency manifests, or where the application/tests are stored.
- Any request that would require access to production systems, credentials, or privileged information.

**Examples the agent may quote when suggesting test/code snippets:**
- Use `data-testid` selectors and custom commands for login flows (see `instructions.txt` Cypress examples).
- Refer to the `GitLab CI` example in `instructions.txt` for job/stage naming and artifact handling when recommending CI changes.

**If you modify repo files:**
- Keep changes minimal and explain why each change is needed. For proposed automation code, include a runnable example and a short “how to run locally” snippet — but only after the user confirms the project language and test runner.

**Contact / feedback loop:**
- After applying a draft change, ask the user to provide:
  - The primary language/runtime and package manager
  - Local test/run commands (example: `npm test`, `pytest -q`, `mvn -DskipTests=false test`)
  - Any additional repo files to include (source directories, manifests, CI files)

**Quick checklist for the AI agent before submitting code changes:**
- Read `instructions.txt` fully.
- Confirm runtime and test commands with the user if absent.
- Avoid adding secrets or making CI changes that require credentials.
- Provide clear run instructions and a minimal verification step the user can run locally.

---
If this draft misses anything you expect the AI to know (build steps, language, or source layout), tell me now and I will update the guidance.
