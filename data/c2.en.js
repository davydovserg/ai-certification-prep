COURSE_DATA["c2.en"]={lessons:[
{t:`A CLAUDE.md that gets followed`,
min:12,
key:`Every line of CLAUDE.md competes for attention. A short file with concrete rules beats a long one full of wishes.`,
body:[
[`p`,`In the first course you learned what CLAUDE.md is. Now — how to write it so the agent actually follows it. The key idea: the model reads the whole file every time, and the longer it is, the less weight each line carries.`],
[`h`,`Four levels`],
[`p`,`Memory files are loaded <b>all together</b>, from general to specific:`],
[`ul`,[`<b>Organization policy</b> — set by an admin, cannot be turned off.`,`<b>User</b> — your personal preferences for every project.`,`<b>Project</b> — at the repo root and in git, shared by the team.`,`<b>Local</b> — yours for this repo only, ignored by git.`]],
[`h`,`How to write rules`],
[`ul`,[`<b>Concrete and checkable:</b> "routes live in src/api/handlers, one per file", not "keep the structure".`,`<b>A ban comes with a replacement:</b> "named exports, not default".`,`<b>IMPORTANT and YOU MUST</b> are a budget for two or three rules. If everything is highlighted, nothing is.`]],
[`h`,`Imports don't save space`],
[`p`,`The line <code>@docs/style.md</code> pulls in a file, but at startup it is still expanded in full. Imports help you organise, not shrink the context.`],
[`h`,`Hard rules don't belong here`],
[`p`,`"Never push to main" in CLAUDE.md is a request. For rules that must never be broken there is the PreToolUse hook. CLAUDE.md keeps the soft conventions.`],
[`tip`,`<b>Mindset:</b> a Claude mistake is a bug in CLAUDE.md. See a repeated mistake — say "add this to CLAUDE.md" and check the line is short and concrete.`]
],
task:`Here are three lines from a CLAUDE.md: "IMPORTANT: write clean code", "Don't use default exports", "YOU MUST never push to main". Rewrite them properly and say which one should move into a hook.`,
ans:`1. "IMPORTANT: write clean code" — vague. Replace with something concrete: "Functions up to 40 lines; shared code goes in src/lib".
2. "Don't use default exports" — add the replacement: "Named exports, not default".
3. "Never push to main" is a hard rule. Remove it from CLAUDE.md and make a PreToolUse hook that blocks git push to main with exit code 2.
Keep IMPORTANT for only one or two truly important rules.`,
q:[
[`How are the CLAUDE.md levels loaded?`,`All together, from organization policy to local`,`Only the one closest to the current folder`,`Only the project one; the rest are ignored`,`The local one overrides and cancels the others`,`All levels add up into one context.`],
[`What does an @file import do?`,`Organises rules but doesn't shrink the context`,`Loads the file only on demand`,`Compresses the text`,`Disables a rule`,`At startup the imported file is expanded in full.`],
[`Where should "never push to main" go?`,`Into a PreToolUse hook`,`Into CLAUDE.md marked IMPORTANT`,`Into a pre-push checking skill`,`Into a reviewer subagent's description`,`A hook always blocks; text can be skipped.`]
]},
{t:`Verification skills`,
min:12,
key:`The first skill worth building is verification: tests, the diff, a report with evidence.`,
body:[
[`p`,`Agents often say "done" before everything really works. A verification skill makes every task end with the same procedure — without you having to remind it.`],
[`h`,`What a verification skill does`],
[`ul`,[`Triggers on its own — from its description, when the work is wrapping up.`,`Runs the tests and reads the result.`,`Looks at the diff and checks that tests were not weakened.`,`Produces a "pass / fail" report with evidence: the commands and their output.`]],
[`h`,`How the folder is laid out`],
[`ul`,[`<code>SKILL.md</code> — short: when to trigger and the steps.`,`<code>reference.md</code> — details, read only when needed.`,`<b>Scripts</b> (e.g. <code>check.sh</code>) — executed; their text doesn't enter the context.`]],
[`p`,`Until it is invoked, only the skill's description sits in context. Skills in the repo's <code>.claude/skills</code> are shared with the whole team.`],
[`h`,`What lives where`],
[`ul`,[`<b>CLAUDE.md</b> — conventions that always apply.`,`<b>Skill</b> — a procedure for a type of task.`,`<b>Hook</b> — what must never be skipped.`]],
[`ex`,`Signal`,`For the second time you type "run the tests, look at the diff, check nothing was deleted and tell me how it went". Time to make a skill.`],
[`tip`,`<b>Tip:</b> move long instructions into reference.md and repeated checks into a script. Then SKILL.md stays short.`]
],
task:`Sketch a SKILL.md for a "verify" skill in a web project: a description and 5 steps. What would you move into a script?`,
ans:`Description: "Verification before finishing a task. Triggers when code work is done or when asked whether it's ready".
Steps:
1. Run scripts/check.sh (tests + linter).
2. Look at git diff: any edits outside the task?
3. Check tests were not removed or weakened.
4. Search the changes for localhost, keys, tokens.
5. Report: pass/fail, commands and their output.
Into the script — running tests and linter: it's the same every time and shouldn't take up context.`,
q:[
[`What does a verification skill produce at the end?`,`A "pass / fail" report with evidence`,`A short "done" if no errors were found`,`Fixed code with a new commit`,`A list of tips without a final verdict`,`Evidence means commands and their output.`],
[`What happens to a script inside a skill?`,`It runs, and its text doesn't enter the context`,`It is read into context in full before running`,`It runs only after you confirm`,`It is copied into CLAUDE.md on install`,`This saves context.`],
[`Where do rarely needed details go?`,`Into reference.md next to SKILL.md`,`At the top of SKILL.md`,`Into CLAUDE.md`,`Into the skill's name`,`They are read only when needed.`]
]},
{t:`Six permission modes`,
min:13,
key:`Pick the mode by who is around: you're watching — default or accept edits; not watching — auto; nobody there — dontAsk.`,
body:[
[`p`,`The first course covered the main modes. The full picture is six modes, from full control to full freedom.`],
[`ul`,[`<b>Default.</b> Only reads run without asking. Everything else needs your OK.`,`<b>Accept edits.</b> Reads, edits and file commands without asking.`,`<b>Plan.</b> No edits; explores and proposes a plan.`,`<b>Auto.</b> A classifier checks most actions and lets the safe ones through.`,`<b>Don't ask (dontAsk).</b> Only reads in working folders and pre-approved tools; everything else is denied automatically.`,`<b>Bypass permissions</b> (the --dangerously-skip-permissions flag). Only in an isolated container or VM.`]],
[`p`,`Shift+Tab cycles: default → accept edits → plan → auto. The mode shows in the status line.`],
[`h`,`What auto blocks`],
[`p`,`The classifier stops deploys and migrations to production, force pushes, running downloaded code straight in the shell, sending secrets out, irreversible deletion of files that existed before the session. It allows local edits, installing dependencies from a lock file, reading, pushing to your own branch.`],
[`tip`,`<b>Important:</b> the classifier checks <b>intent</b>, not <b>correctness</b>. Auto won't notice broken code. That's why auto is paired with a Stop hook that runs the tests.`],
[`h`,`When to use dontAsk`],
[`p`,`In CI, on a schedule, in night jobs nobody will answer a question. dontAsk doesn't hang: anything not allowed in advance is simply denied.`]
],
task:`Pick a mode for three situations: (1) you're there and want to see every command; (2) the agent fixes tests while you're in a meeting; (3) a nightly repo report in CI.`,
ans:`1. Default — every action except reading needs your OK.
2. Auto + a Stop hook with tests: the classifier blocks the dangerous, the hook won't let it finish while tests are red.
3. dontAsk with pre-approved read-only tools: nobody to answer, anything not allowed is denied, the pipeline doesn't hang.
Bypass permissions — in none of these, except inside an isolated container.`,
q:[
[`What does the auto-mode classifier check?`,`The intent of an action, not code correctness`,`Whether the code is correct before each edit`,`Code style and compliance with CLAUDE.md`,`How many tokens the action will use`,`That's why tests via a Stop hook are needed.`],
[`Where is bypassing permissions acceptable?`,`Only in an isolated container or VM`,`On your work laptop, if you have a backup`,`On a server, if it holds no secrets`,`In any git project — everything can be rolled back`,`Without isolation the risk is too high.`],
[`What does auto mode usually allow without asking?`,`Pushing to your own branch`,`Force push`,`Deploying to production`,`Sending secrets out`,`Your own branch is fine; rewriting shared history is not.`]
]},
{t:`Hooks in depth`,
min:14,
key:`A hook is deterministic control: it can allow, deny, rewrite a call, or tell the agent "not done yet".`,
body:[
[`p`,`There are about thirty events, but the key ones are few:`],
[`ul`,[`<b>PreToolUse</b> — before a tool; can block.`,`<b>PostToolUse</b> — after; format, lint, type-check.`,`<b>Stop</b> and <b>SubagentStop</b> — can say "not done yet".`,`<b>PreCompact / PostCompact</b> — around context compaction.`,`<b>InstructionsLoaded</b> — what was loaded from instructions.`,`<b>SessionStart</b> — session start; matcher startup — fresh launch only, compact — after compaction.`]],
[`h`,`PreToolUse response`],
[`p`,`A hook can reply with JSON, exit 0 and a <code>permissionDecision</code> field: <b>allow</b>, <b>deny</b> or <b>ask</b>. The <code>updatedInput</code> field rewrites the call — for example, swapping a found secret key for a placeholder. But it replaces the input entirely: unchanged fields must be returned too.`],
[`h`,`Exit codes`],
[`ul`,[`<b>0</b> — success. Plain text enters the context only for SessionStart and UserPromptSubmit.`,`<b>2</b> — block; stderr goes to the agent. Works for Stop too: the agent keeps working.`,`<b>Any other</b>, including 1, is an error that blocks nothing.`]],
[`p`,`In PostToolUse it's too late to block — the action already ran, but the text does reach the agent. Notification and SessionStart ignore a block.`],
[`h`,`Restoring context after compaction`],
[`p`,`Important reminders after compaction come back via a <b>SessionStart hook with matcher compact</b>, not PostCompact.`],
[`tip`,`<b>Narrow filter:</b> matcher picks the tool, and the optional if condition narrows it to a specific command.`]
],
task:`You want the project rules re-stated to the agent after every compaction, and the agent unable to finish while the linter complains. Which hooks and codes?`,
ans:`1. Reminder: a SessionStart hook with matcher compact; the script prints the short rules, exit 0 — the text enters the context.
2. Linter: a Stop hook; the script runs the linter, writes errors to stderr and exits with code 2 — the agent won't finish; it sees the errors and fixes them.
PostCompact doesn't fit the reminder, and code 1 blocks nothing.`,
q:[
[`How do you give important context back to the agent after compaction?`,`SessionStart with matcher compact`,`PostCompact`,`Notification`,`PreToolUse`,`By design: SessionStart also fires after compaction.`],
[`What's important to remember about updatedInput?`,`It replaces the input entirely — return unchanged fields too`,`It changes only the fields you specify; the rest are kept`,`It works only for shell commands`,`It is available only in the PostToolUse hook`,`Otherwise the other call parameters are lost.`],
[`A Stop hook exits with code 2. What happens?`,`The agent doesn't finish and keeps working`,`The session ends with an error`,`The hook is ignored`,`The latest edits are rolled back`,`Code 2 on Stop means "not done yet".`]
]},
{t:`Working without a human: schedules and headless`,
min:13,
key:`A scheduled cloud task is the default; claude -p is for your own pipelines; --bare for identical CI; the SDK for inside your product.`,
body:[
[`h`,`Scheduled cloud tasks`],
[`p`,`A prompt + repository + connectors + trigger, run on Anthropic's infrastructure. Set up in Claude Code on the web or with the <code>/schedule</code> command. Triggers: a schedule (cron), an HTTP request to the API, a GitHub event — such as a new pull request.`],
[`ul`,[`Runs at most once an hour.`,`Each run starts from a fresh copy of the default branch; pushes go to branches prefixed claude/ unless the prompt says otherwise.`,`A PR trigger starts from that PR's latest commit.`,`Branch protection is set with GitHub rules.`]],
[`h`,`Headless: claude -p`],
[`p`,`The <code>-p</code> (--print) flag is a one-off run without a dialog: input via stdin, answer to stdout. It loads the same context as a normal session: hooks, skills, plugins, MCP, CLAUDE.md.`],
[`ul`,[`<code>--output-format json</code> + <code>--json-schema</code> → the result is in the structured_output field, easy to parse with jq.`,`Multi-step: take the session_id from the JSON and continue with <code>claude --resume</code>.`,`<code>--bare</code> — no hooks, skills, plugins, MCP or CLAUDE.md: identical on any CI machine and faster. Requires ANTHROPIC_API_KEY.`]],
[`h`,`Agent SDK`],
[`p`,`Libraries for TypeScript and Python: a query function, a list of allowed tools, a system prompt, a permission mode. For when the agent lives inside your product.`]
],
task:`Every morning you need a report: which PRs have been open for more than three days. What's the simplest way? And what if the report must land in your own system as JSON?`,
ans:`Simplest — a scheduled cloud task: prompt "find PRs older than 3 days and list them", the repo, a daily schedule trigger.
If you need JSON in your own system — your own pipeline with claude -p --output-format json --json-schema (schema: a list of PRs with number, author, age); take the result from structured_output with jq. For identical CI behaviour add --bare and ANTHROPIC_API_KEY.`,
q:[
[`How often can a scheduled cloud task run?`,`At most once an hour`,`At most once a minute`,`At most once a day`,`Only manually, no schedule`,`That's the cloud task limit.`],
[`What does the --bare flag do?`,`Runs without hooks, skills, MCP and CLAUDE.md — the same everywhere`,`Runs without the coloured UI — for CI logs`,`Runs on the cheapest model to save money`,`Runs without history and deletes the session afterwards`,`Handy for repeatable CI.`],
[`Where is the structured result with --json-schema?`,`In the structured_output field`,`In the result field`,`In stderr`,`In a separate output.json file`,`Easy to parse with jq.`]
]},
{t:`GitHub: Code Review and Actions`,
min:12,
key:`Need pull requests reviewed — Code Review. Need Claude to do something in CI — a GitHub Action.`,
body:[
[`h`,`Code Review`],
[`p`,`A managed Anthropic service via the Claude GitHub App. The organization owner turns it on in the Claude admin settings. It runs when a PR is opened, on every push, or on a <code>@claude review</code> comment.`],
[`ul`,[`Several agents look over the code, leave inline comments by severity and a summary table, duplicates removed.`,`Never approves or blocks a PR and never pushes fixes.`,`Available on Team and Enterprise plans.`,`To check your own change locally — <code>/code-review</code>; with --fix it applies the findings.`]],
[`h`,`GitHub Action`],
[`p`,`<code>anthropics/claude-code-action@v1</code> — for your own scenarios: implement a task from a comment, produce scheduled reports. Quick setup — <code>/install-github-app</code>, needs a repo admin. The workflow file lives in .github/workflows, permissions include id-token: write.`],
[`ul`,[`Inputs: an API key (or OAuth token, or identity federation), optional github_token, trigger_phrase (default @claude), prompt — runs without a mention, claude_args — CLI arguments.`,`On a schedule the result stays in the run log — no comment appears by itself. workflow_dispatch is a manual run.`,`Limit it in claude_args: <code>--max-turns</code>, a no-questions mode, only the tools needed (read-only for a report).`]],
[`tip`,`<b>Choosing:</b> review code — Code Review; do work in CI — an Action.`]
],
task:`The team wants (1) an automatic review of every PR and (2) Claude writing a test itself when someone comments "@claude add a test" on an issue. What do you connect for each, and what limits do you set?`,
ans:`1. Review of every PR — Code Review via the Claude GitHub App (turned on by the org owner, Team/Enterprise plans). It comments but doesn't approve or push.
2. "@claude add a test" — the claude-code-action@v1 GitHub Action with trigger_phrase @claude. In claude_args: --max-turns, only the needed tools, a no-questions mode. Set up with /install-github-app; needs a repo admin.`,
q:[
[`Can Code Review approve or block a PR?`,`No — it only comments`,`Yes — it sets Approve or Request changes`,`Yes, if strict mode is enabled`,`It can only block, not approve`,`The decision stays with people.`],
[`An Action ran on a schedule. Where's the result?`,`In the run log; no comment appears by itself`,`In a comment on the latest PR`,`In a new issue in the repository`,`In an email to the repository owner`,`If you want a comment, the workflow must post it explicitly.`],
[`How do you limit an Action that writes a report?`,`--max-turns and read-only tools`,`By bypassing permissions so it doesn't stall`,`With a large budget per run`,`With auto mode and no tool restrictions`,`Fewer rights, less risk.`]
]},
{t:`Checking unattended work`,
min:13,
key:`How deeply you check is proportional to how long you weren't watching. Start with the diff, not the summary.`,
body:[
[`p`,`An agent can work on long tasks for hours by itself: you set a "done" condition and work continues until it is met. The longer you weren't watching, the more carefully you check the result.`],
[`h`,`Before the run`],
[`ul`,[`<b>Auto</b> mode, not bypass: dangerous actions get stopped.`,`But the classifier doesn't judge correctness — so you need <b>tests in hooks</b>: Stop runs the tests and won't let it finish; PostToolUse lints and type-checks after every edit. Code 2 — the agent sees the failure and fixes it itself.`,`A clear "done" condition: which tests are green, what must work.`]],
[`h`,`After the run`],
[`ul`,[`<b>Start with the diff</b>, not the summary: /code-review first, then git diff yourself.`,`<b>Look for files outside the plan</b> — what the agent touched without being asked.`,`<b>A second opinion</b> — a new session or a subagent with no memory of how it was built.`,`<b>Headless</b> runs are checked by the JSON result and the exit code.`]],
[`ex`,`Example`,`The agent spent the night moving the project to a new library version. Morning: /code-review → git diff → found an edit in the payments file that wasn't in the plan → asked why → reverted it.`],
[`tip`,`<b>Formula:</b> unattended = auto + test hooks + diff review + a second opinion.`]
],
task:`You leave the agent overnight to migrate the project to a new framework version. Write a "before" and "after" checklist.`,
ans:`Before:
• Auto mode (not bypass permissions).
• Stop hook: runs tests, on failure — code 2.
• PostToolUse hook: linter and type-check after edits.
• "Done" condition: all tests green, the project builds.
After:
• /code-review, then git diff.
• Find files that weren't in the plan, ask why.
• A separate subagent or new session — a second opinion.
• Run the tests yourself and read the output.`,
q:[
[`Where do you start checking overnight work?`,`With the changes (diff), not the summary`,`With the agent's summary — it's the most complete`,`With the green tests in CI`,`With the log of every command the agent ran`,`A summary is a claim; the diff is a fact.`],
[`Why isn't auto mode enough for unattended work?`,`The classifier doesn't judge code correctness`,`It stops to ask questions too often`,`It doesn't work without an open terminal`,`It blocks all file edits`,`Correctness is checked by tests via hooks.`],
[`How do you check a headless run?`,`By the JSON result and the exit code`,`By the last message in the terminal`,`By how long the agent ran`,`By the number of files changed`,`These are machine-readable signs of success.`]
]},
{t:`Plugins`,
min:12,
key:`A plugin is one package of skills, subagents, hooks and MCP. It runs with your permissions — read what you install.`,
body:[
[`p`,`Once you've built up useful skills, subagents and hooks, it's handy to hand them to the team as one package. That's a <b>plugin</b>. It can contain skills, subagents, hooks, MCP servers, plus LSP servers, background monitors, themes and some settings.`],
[`h`,`Installing`],
[`ul`,[`<code>/plugin install github@claude-plugins-official</code> — shows details and lets you pick the install scope.`,`<code>/reload-plugins</code> — pick changes up without restarting.`,`<code>/plugin marketplace add your-org/claude-plugins</code> — a shared catalogue for the team; the "Discover" tab.`]],
[`h`,`Security`],
[`p`,`A plugin runs code with your permissions, and its hooks always fire. So <b>read the details before installing</b>. Plugins enter the community catalogue on the author's request; the official catalogue is curated separately. "In the catalogue" ≠ "trusted".`],
[`h`,`How a plugin coexists with your setup`],
[`ul`,[`Hooks add up: both yours and the plugin's fire.`,`Skills, agents and commands live in the plugin's namespace: /plugin-name:skill.`,`From a plugin's settings.json only agent and subagentStatusLine are honoured; agent makes the plugin's subagent the main thread.`]],
[`h`,`Your own plugin`],
[`p`,`Same structure as .claude: a folder per skill, agents/*.md, hooks/hooks.json, .mcp.json at the root. The .claude-plugin/plugin.json manifest is optional; its only required field is name. Version it.`],
[`tip`,`<b>Course takeaway:</b> rules go into a short CLAUDE.md, procedures into skills, hard bans into hooks, unattended work = auto + tests + review, and everything useful into a plugin for the team.`]
],
task:`You've built a verify skill, a reviewer subagent and a formatting hook. How do you share them with a team of five? What do you check before installing someone else's plugin?`,
ans:`Build your own plugin: skills/verify folder, agents/reviewer.md, hooks/hooks.json, optionally .claude-plugin/plugin.json with name and version. Put it in an org repo and add it as a marketplace: /plugin marketplace add org/claude-plugins, then /plugin install.
Before installing someone else's: read the details — which hooks and commands it runs, which MCP servers it connects, who the author is and where it comes from. Remember it runs with my permissions and its hooks always fire.`,
q:[
[`What can a plugin contain?`,`Skills, subagents, hooks, MCP and more`,`Only skills and commands`,`Only MCP servers`,`Only hooks and settings`,`It's a package of many parts.`],
[`A plugin is in the catalogue. Does that make it safe?`,`No — read the details before installing`,`Yes — the catalogue vets every plugin`,`Yes, if it has many installs`,`Yes, if the author is a well-known company`,`"In the catalogue" doesn't mean "trusted".`],
[`You have your own hook and a plugin hook on the same event. What happens?`,`Both fire`,`Only yours`,`Only the plugin's`,`Neither`,`Hooks add up.`]
]}
]};
