COURSE_DATA["c1.en"]={lessons:[
{t:`What Claude Code is`,
min:10,
key:`Claude Code is not a chat that gives advice — it is an agent that does the work: it reads, edits, runs and checks.`,
body:[
[`p`,`A regular chatbot answers with text: you ask, it explains, and copying and testing the code is up to you. Claude Code works differently. It is an <b>agent</b> — a program that takes a task and carries out the steps itself: it opens project files, finds the right places, makes edits, runs commands and looks at the result.`],
[`h`,`How the agent works`],
[`p`,`At its core is a simple loop of three actions, repeated until the task is done:`],
[`ul`,[`<b>Gather context.</b> Read files, search the project and, if needed, the web.`,`<b>Take action.</b> Change code, create a file, run a command.`,`<b>Verify.</b> Run the tests, read the output, compare with the task. If something is off — back to step one.`]],
[`p`,`The model decides what to do next, and tools give it “hands”: reading and editing files, the shell, search, the web. That is why Claude Code can not only write code but also find its way around someone else's project, fix bugs, write tests and make commits.`],
[`h`,`Where it runs`],
[`p`,`The same agent is available in several places: the terminal, code editors (VS Code, JetBrains), the Claude desktop app and the browser. Everywhere it works with your project files and asks permission for actions you have not allowed in advance.`],
[`ex`,`Example`,`You write: “On the order page the Pay button does nothing on mobile.” The agent finds the button component, sees that on a narrow screen another block covers it, fixes the styles, runs the project and checks the result.`],
[`tip`,`<b>The key difference:</b> a chat gives you an answer, an agent gives you a result. Your job shifts from “writing code” to “describing exactly what is needed and checking what came out”.`]
],
task:`In your own words, explain how a chatbot's answer to “why doesn't the button work?” differs from what Claude Code does with the same task. Name the three steps of the agent loop using this example.`,
ans:`A chatbot will guess possible causes and give me code that I have to paste in and test myself.

Claude Code goes through the loop on its own:
1. Gather context — finds the button file and the page styles and reads them.
2. Take action — fixes what gets in the way (for example, an overlapping block).
3. Verify — runs the project or the tests and makes sure the button works. If not — back to step one.`,
q:[
[`What sets an agent apart from a regular chatbot?`,`It carries out the steps itself: reads, edits, runs and checks`,`It gives more detailed answers and searches the web itself`,`It was trained on code, so it writes programs better`,`It remembers all your past conversations`,`An agent acts through tools rather than only replying with text.`],
[`Which step of the agent loop comes after taking action?`,`Verifying the result`,`Gathering new context`,`Committing the changes`,`Reporting to the user`,`First context, then action, then verification — and round again if needed.`],
[`What do tools give the model?`,`The ability to act: read and edit files, run commands, search`,`More knowledge: the model learns from project files while it works`,`Long memory: the model recalls every past session on the project`,`Speed: the model answers faster thanks to local computation`,`Tools are the model's “hands”.`]
]},
{t:`Installation and first run`,
min:10,
key:`Install, sign in, open your project folder and type claude — from then on you simply talk to the agent.`,
body:[
[`p`,`Claude Code takes a couple of minutes to set up. You need a Claude account with a subscription or an account for API access.`],
[`h`,`Installation`],
[`ul`,[`<b>macOS and Linux:</b> run <code>curl -fsSL https://claude.ai/install.sh | bash</code> in the terminal.`,`<b>Windows:</b> run <code>irm https://claude.ai/install.ps1 | iex</code> in PowerShell.`,`<b>Via npm</b> (if Node.js is installed): <code>npm install -g @anthropic-ai/claude-code</code>.`,`<b>Without a terminal:</b> the Claude desktop app or the extension for VS Code and JetBrains.`]],
[`h`,`First run`],
[`p`,`Open a terminal in your project folder and type <code>claude</code>. On first launch you will be asked to sign in. After that you see an input line — this is where you describe the task in plain language.`],
[`p`,`Starting from the project folder matters: the agent works with the files of the folder where it was opened and does not touch anything else without permission.`],
[`h`,`Useful first commands`],
[`ul`,[`<code>/help</code> — list of commands.`,`<code>/init</code> — create a draft CLAUDE.md project memory file.`,`<code>/clear</code> — start the conversation from a clean slate.`,`<b>Esc</b> — stop the agent if it goes the wrong way.`]],
[`ex`,`A good first request`,`“Explain how this project is organised: which folders do what and how to run it.” The agent changes nothing, but you immediately see how it reads code.`],
[`tip`,`<b>Tip:</b> make your first request a read, not an edit. You will see how the agent thinks without risking breaking anything.`]
],
task:`Write down step by step what you need to do to start working with Claude Code on a Windows computer on a project in the Documents/site folder. What will your first request be?`,
ans:`1. Open PowerShell and run: irm https://claude.ai/install.ps1 | iex
2. Go to the project folder: cd Documents/site
3. Type claude and sign in.
4. First request — a read: “Explain how this project is organised and how to run it.”

Alternatively, open the folder in the Claude desktop app or in VS Code with the extension.`,
q:[
[`Which folder should you start claude from?`,`The folder of the project you will work on`,`From your home folder — all projects are visible there`,`From the folder where Claude Code is installed`,`From anywhere — the agent will find the project itself`,`The agent works with the files of the folder where it was opened.`],
[`The agent has started doing the wrong thing. How do you stop it?`,`Press Esc`,`Type /clear`,`Press Shift+Tab`,`Type /compact`,`Esc interrupts the current action so you can give a new instruction.`],
[`What is the best first request in a new project?`,`A read: ask it to explain how the project is organised`,`An edit: fix the most visible bug right away`,`A setup task: update all dependencies to the latest versions`,`A clean-up: delete unused files and code`,`It shows how the agent understands the project, with no risk.`]
]},
{t:`The first task and permission modes`,
min:12,
key:`The permission mode decides how much freedom the agent has. For complex tasks, switch to plan mode first.`,
body:[
[`p`,`The agent can read, edit and run commands. How much of that it does without your consent is set by the <b>permission mode</b>. Modes are switched with <b>Shift+Tab</b>, and the current one is shown in the status line.`],
[`h`,`The main modes`],
[`ul`,[`<b>Manual (default).</b> The agent asks permission for every edit and every command. Slow, but everything is under control.`,`<b>Accept edits.</b> File edits and simple file commands go through on their own; everything else asks first.`,`<b>Plan.</b> The agent only reads and investigates and changes nothing. It asks clarifying questions and produces a plan; work starts after your “yes”.`,`<b>Auto.</b> Almost everything without questions, while a background safety check stops risky actions.`]],
[`h`,`How to set the first task`],
[`p`,`The more detailed the description, the better the result. Instead of “make a dark theme”, write where the toggle goes, what to do on the first visit, where to store the choice and what not to touch.`],
[`ex`,`A good description`,`“Add a dark theme toggle to the site header. On the first visit use the system theme and remember the choice. Use CSS variables, no libraries. Show me a plan first.”`],
[`h`,`Why the plan matters`],
[`p`,`Fixing the approach in a plan takes one sentence. Fixing it in finished code means rewriting files. So for any task with more than two or three steps, turn on plan mode: the agent studies the project, proposes steps, you adjust them in words, and only then does the code begin.`],
[`tip`,`<b>Rule:</b> a small edit — go ahead. A multi-step change — plan first.`]
],
task:`Rewrite the weak request “add a contact form” as a strong task description. Which mode will you use and why?`,
ans:`“Add a contact form to the Contacts page with Name, Phone and Message fields. Phone is required — validate the format. After sending, show ‘Thanks, we'll call you back’ without reloading the page. Style it like the other buttons on the site. Don't add new libraries. Show me a plan first.”

Mode — plan: the task has several steps (markup, validation, sending, styles), and it is cheaper to adjust the approach before any code is written.`,
q:[
[`Which keys switch permission modes?`,`Shift+Tab`,`Ctrl+Tab`,`Alt+M`,`Esc twice`,`Shift+Tab cycles through the modes.`],
[`What does the agent do in plan mode?`,`Reads and investigates without changing anything, then proposes a plan`,`Writes code in a draft branch, then offers to merge it`,`Makes a plan and immediately carries it out step by step`,`Asks for permission before every file edit`,`Edits begin only after you agree.`],
[`Where is it cheapest to fix a mistake in the approach?`,`In the plan, before code is written`,`In review, once the code is written`,`In the tests, when they fail`,`After the commit, by rolling back`,`A plan changes with words; code takes hours.`]
]},
{t:`Explore, plan, code, commit`,
min:14,
key:`Four steps: study, agree on a plan, write code with a clear definition of done, then check and save.`,
body:[
[`p`,`This is the core working loop. It protects you from the most common mistake — the agent rushing into code without understanding the problem and solving the wrong task.`],
[`h`,`1. Explore`],
[`p`,`In plan mode, ask the agent to study the relevant part of the project: which files are involved, how similar parts work, which tests exist. For a broad read-only overview there is the built-in <b>Explore</b> subagent: it reads many files in its own window and returns only the conclusions.`],
[`h`,`2. Plan`],
[`p`,`The agent proposes steps. This is the cheapest moment for changes: remove what is unnecessary, add what was forgotten, clarify constraints. Accept the plan only when you agree with it.`],
[`h`,`3. Code`],
[`p`,`So that the agent knows when to stop, give it:`],
[`ul`,[`<b>Success criteria</b> — what must work in the end.`,`<b>Ways to verify</b> — tests, running the project, a browser, so it can see the result itself.`,`<b>Reliable tests</b> — if they are green, the task really is solved.`]],
[`p`,`If the agent keeps repeating the same mistake, ask it to write the correct solution into the CLAUDE.md memory file — next time it will take it into account.`],
[`h`,`4. Commit`],
[`p`,`Before saving, check the result yourself and ask a separate subagent for a review: it has fresh eyes, does not know “what was intended” and sees what is actually there. Let it write the commit message in your style.`],
[`tip`,`<b>Remember:</b> without exploring, the agent guesses; without a plan, it improvises; without criteria, it doesn't know when to finish.`]
],
task:`Task: “the booking form on the site doesn't submit”. Describe what you will tell the agent at each of the four steps.`,
ans:`1. Explore (plan mode): “Find out how the booking form works: markup files, the submit script, where the data goes. Don't change anything.”
2. Plan: “Propose a plan for the fix.” I check the steps and add: “don't change the form's design.”
3. Code: “Done means the form submits, a confirmation appears and there is a test for submitting. Run the project and check it yourself.”
4. Commit: I look at the changes, ask a subagent for a review, then “make a commit with a clear message.”`,
q:[
[`Why is the explore step needed?`,`So the agent understands the project and doesn't solve the wrong task`,`So the agent loads the whole project into context`,`So the agent finds and fixes every bug at once`,`To save tokens during the coding step`,`Without exploring, the agent acts at random.`],
[`What helps the agent know the task is done?`,`Success criteria and reliable tests`,`A detailed multi-page prompt`,`Auto mode with no extra questions`,`A cap on the number of agent steps`,`It compares the result with the criteria and sees the tests.`],
[`Why do the review with a separate subagent?`,`It has fresh eyes, free of the main session's bias`,`It runs on a more powerful model`,`It sees the full history of the main session`,`It can fix what it finds straight away`,`A separate context doesn't know what was intended and sees the real result.`]
]},
{t:`Managing context`,
min:12,
key:`Context is the agent's working memory. Keep in it only what the current task needs.`,
body:[
[`p`,`Everything that happens in a conversation goes into the <b>context</b>: your messages, the files read, the commands and their output. This is the agent's working memory, and it has a limit — the <b>context window</b>.`],
[`h`,`What happens near the limit`],
[`p`,`When the window is almost full, <b>auto-compaction</b> kicks in: the important parts are kept as a summary and unnecessary tool results are dropped. Work continues, but some details may be lost.`],
[`h`,`Three commands`],
[`ul`,[`<code>/compact</code> — compact the conversation manually and continue the same task.`,`<code>/clear</code> — start from a clean slate for a new task so the old discussion doesn't interfere.`,`<code>/context</code> — see how much space is used and by what.`]],
[`p`,`Anything that must survive between conversations goes into CLAUDE.md — it is loaded fresh in every session.`],
[`h`,`How to save context`],
[`ul`,[`<b>Be specific.</b> A vague request makes the agent read more files.`,`<b>Turn off MCP servers you don't need.</b> Each one keeps its tool names and descriptions in context even when unused.`,`<b>Hand searches to subagents.</b> They have their own window and return only a summary.`]],
[`ex`,`Example`,`Instead of “see what's going on with payments” — “in checkout.js the pay() function returns error 400, find the cause”. The agent doesn't have to sift through the whole project.`],
[`tip`,`<b>Rule:</b> new task — /clear. Same task, but the conversation has grown — /compact.`]
],
task:`You spent an hour fixing the payment form and it is done. Now you need to write the text for the About page. What will you do with the context and why? How will you phrase the request?`,
ans:`I will type /clear: the new task has nothing to do with payments, and an hour of code discussion would only get in the way and take up space.

Request: “Write the text for the About page: 3 paragraphs, friendly tone, no jargon. Take the facts from about-notes.md and don't make anything up.”`,
q:[
[`What is the agent's context?`,`Its working memory: messages, files read, command output`,`All project files, loaded at startup`,`The data the model was trained on`,`The settings from settings.json`,`Everything the agent sees in the current conversation.`],
[`You start a task unrelated to the previous one. Which command?`,`/clear`,`/compact`,`/context`,`/help`,`A clean slate so the old doesn't affect the new.`],
[`Why turn off MCP servers you don't need?`,`Their descriptions take up context even when unused`,`They get access to every file in the project`,`Each server call is billed separately`,`They conflict with the built-in tools`,`Less clutter in context means more room for the task.`]
]},
{t:`Reviewing code`,
min:14,
key:`Don't take the summary at its word — look at the changes themselves. A review in a clean context catches what the author missed.`,
body:[
[`p`,`At the end of the work the agent writes a short report: “done, everything works”. The report is useful, but it is not proof. The proof is the changes themselves and the results of the checks.`],
[`h`,`Look at the diff`],
[`p`,`The <code>/diff</code> command shows all uncommitted changes, including per agent turn. Every time, look for four things:`],
[`ul`,[`<b>Edits nobody asked for.</b> The agent “improved” a neighbouring file along the way.`,`<b>Weakened or deleted tests.</b> The test turned green because its check was removed.`,`<b>New packages.</b> A whole library for one function.`,`<b>Hard-coded addresses and keys.</b> localhost, passwords, tokens right in the code.`]],
[`h`,`How to roll back`],
[`p`,`<code>/rewind</code> (or Esc twice on an empty line) takes the code and the conversation back to a chosen point. But what shell commands did — such as installing a package — is not undone this way; you have to remove it by hand.`],
[`h`,`A second opinion`],
[`p`,`<code>/code-review</code> runs a review in a separate, clean context. The reviewer changes nothing itself; it only finds problems. The <code>low</code> level gives fewer false alarms, <code>high</code> covers more ground. /diff and /code-review require git.`],
[`p`,`Sort each finding into one of three buckets: <b>fix now</b>, <b>ask why</b> (the reviewer may be wrong), <b>leave it</b>. Accept a fix only with proof: “run the tests and show me the output”.`],
[`tip`,`<b>When to check especially carefully:</b> the change is bigger than you can hold in your head; something sensitive is touched (money, data, deletion); the code goes to a colleague.`]
],
task:`In the diff you see: (1) the e-mail check in the sign-up form test is commented out; (2) a package was added to format a single date; (3) config.js contains http://localhost:3000; (4) a button became 2 pixels wider. Sort the findings into buckets.`,
ans:`1. Weakened test — fix now: restore the check and fix the code so the test passes honestly.
2. A package for one function — ask why; most likely replace it with a couple of lines of our own code.
3. Hard-coded localhost — fix now: move the address into an environment variable, otherwise the live site breaks.
4. Button 2 pixels wider — leave it, unless it contradicts the design.

After the fixes: “run the tests and show me the output”.`,
q:[
[`Which finding in a diff is a serious warning sign?`,`A check was removed from a test and it turned green`,`An indent was fixed`,`A variable was renamed at your request`,`A comment was added`,`A weakened test hides broken code.`],
[`What will /rewind not undo?`,`A package installed by a shell command`,`A file edit made by the agent`,`The latest messages of the conversation`,`Changed text in a file`,`The effects of shell commands must be rolled back by hand.`],
[`What does /code-review do?`,`Finds problems in a clean context and changes nothing itself`,`Finds problems and fixes them in the code right away`,`Checks only style and formatting`,`Runs the tests and repairs the failing ones`,`It is a second opinion; the decision stays with you.`]
]},
{t:`CLAUDE.md — the project's memory`,
min:12,
key:`A mistake the agent keeps repeating is a gap in CLAUDE.md. Add the rule and it will stop.`,
body:[
[`p`,`The agent starts every new conversation from scratch. So you don't have to explain the project again, there is <b>CLAUDE.md</b> — a file in the project root. The agent reads it automatically at the start of every session.`],
[`h`,`What to put in it`],
[`ul`,[`<b>The stack:</b> what the project is built with.`,`<b>Commands:</b> how to run, test and lint.`,`<b>Style:</b> conventions for code and text.`,`<b>Prohibitions with a replacement:</b> not just “don't do X” but “do Y instead of X”.`]],
[`h`,`Levels of memory`],
[`p`,`There can be several files, and they load together. The <b>project</b> CLAUDE.md sits in the root and is kept in git — the whole team sees it. The <b>user</b> file lives in your settings folder and applies to all your projects — personal preferences go there.`],
[`h`,`How to write rules that stick`],
[`ul`,[`<b>Keep it short.</b> Every line competes for attention; a long file is followed less reliably.`,`<b>Specific and checkable.</b> “Named exports, not default” works better than “write carefully”.`,`<b>Link documents</b> with @path, for example @README.md.`]],
[`p`,`The <code>/init</code> command creates a draft based on your project. A good strategy is to start minimal and add a rule each time you have to correct the agent with the same remark. You can simply say: “add this to CLAUDE.md”.`],
[`ex`,`Example line`,`“Colours only through CSS variables in :root. Don't write hex codes into components.”`],
[`tip`,`<b>Remember:</b> CLAUDE.md is a request, not a lock. Whatever must always happen without exception is done with a hook (lesson 11).`]
],
task:`Write a 6–8 line CLAUDE.md for a small HTML, CSS and JavaScript site published on GitHub Pages.`,
ans:`# Studio website
Stack: HTML, CSS, plain JavaScript, no bundler.
Run: python -m http.server 8000, then open localhost:8000.
Publish: git push to main, the site is on GitHub Pages.
Check: view the page at 390 px (phone) and 1440 px wide.
Colours only through CSS variables in :root; no hex values in markup.
Don't add jQuery — plain JavaScript only.
Images — webp, no larger than 300 KB.`,
q:[
[`When does the agent read CLAUDE.md?`,`Automatically at the start of every session`,`Only when you mention it in a request`,`Before every commit`,`Only after the /init command`,`That is why it holds what must always be remembered.`],
[`Which rule does the agent follow more reliably?`,`“Named exports, not default”`,`"Write clean, readable code"`,`"Follow the project's best practices"`,`"Pay attention to detail"`,`A specific, checkable rule with a replacement is clearer than a general wish.`],
[`The agent makes the same mistake for the third time. What should you do?`,`Ask it to write the correct solution into CLAUDE.md`,`Repeat the fix in every new request`,`Switch to a more powerful model`,`Clear the context with /clear`,`A repeated mistake signals a gap in the project's memory.`]
]},
{t:`Subagents`,
min:11,
key:`A subagent works in its own window and returns only the conclusion — the main conversation stays clean.`,
body:[
[`p`,`Sometimes an answer requires reading dozens of files or searching the web for a long time. Doing that in the main conversation fills the context with things you won't need later. The solution is a <b>subagent</b>.`],
[`h`,`How it works`],
[`p`,`The main agent hands a task to a subagent. The subagent has <b>its own isolated context window</b>: it can read as many files as it likes and returns only the result. Several subagents can work in parallel.`],
[`ul`,[`<b>Exploring code:</b> “find every place where the discount is calculated”.`,`<b>Web search:</b> “find out how the call changed in the new version of the library”.`,`<b>Review:</b> fresh eyes on the changes, without the author's bias.`]],
[`h`,`Your own subagent`],
[`p`,`A subagent is a Markdown file with a short header (name, description, allowed tools) and instructions. The easiest way is to ask Claude to create one. Files live in <code>.claude/agents/</code> — for this project, or <code>~/.claude/agents/</code> — for all your projects. If the folder didn't exist at startup, restart Claude Code.`],
[`p`,`The main agent decides when to call a subagent from its <b>description</b>, so the description must state clearly which tasks it is for.`],
[`ex`,`Example`,`A read-only “reviewer” subagent: looks at the latest changes and searches for weakened tests, new packages and hard-coded keys. It edits nothing and returns a list of problems.`],
[`tip`,`<b>When to use a subagent:</b> when the answer needs a lot of reading but the main conversation needs only the conclusion.`]
],
task:`Describe your first subagent: name, description (when to call it), which tools to allow and what it should return. Where will the file live?`,
ans:`Name: reviewer.
Description: “Checks the latest changes before a commit. Call after any code edit.”
Tools: read-only — Read, Grep, Glob. It cannot edit anything.
Job: look at the changes and search for weakened tests, new packages, hard-coded addresses and keys, edits outside the task.
Returns: a list of “file — line — problem — what to do”.
File: .claude/agents/reviewer.md — in this project, so the whole team can use it.`,
q:[
[`The main advantage of a subagent?`,`Its own context window: only the result comes back`,`It runs on a more powerful model`,`It sees the main agent's full history`,`It acts without asking for permission`,`The main conversation isn't cluttered with search details.`],
[`Where do you store a subagent for all your projects?`,`~/.claude/agents/`,`.claude/agents/ in one project`,`On the desktop`,`In CLAUDE.md`,`The folder in your home directory applies everywhere.`],
[`How does the agent decide when to call a subagent?`,`From its description`,`By the subagent's file name`,`By its order in the agents folder`,`By its list of tools`,`That is why the description must say exactly what it is for.`]
]},
{t:`Skills`,
min:11,
key:`A skill is a ready-made instruction that loads only when needed. Typed the same thing twice? Make it a skill.`,
body:[
[`p`,`Some procedures you explain to the agent again and again: how to cut a release, how to check the site before publishing, how to format a report. Instead of repeating them, you package them as a <b>skill</b>.`],
[`h`,`How a skill is built`],
[`p`,`A skill is a folder with a <code>SKILL.md</code> file. At the top of the file are a name and a description, below them the instructions. Reference files and scripts can sit alongside.`],
[`ul`,[`<b>Before it is used</b>, only the name and description are in context — that costs almost nothing.`,`<b>When a task fits</b>, the agent loads the full text of the skill itself. You can also call it by name.`,`<b>Scripts</b> in a skill are run, not read — their text doesn't take up context.`]],
[`p`,`Project skills live in <code>.claude/skills/</code> and go into git — the whole team shares the same procedures. Personal ones live in the user settings folder.`],
[`h`,`What goes where`],
[`ul`,[`<b>CLAUDE.md</b> — conventions that always apply.`,`<b>A skill</b> — a procedure for a certain type of task.`,`<b>A hook</b> — whatever must never be skipped.`]],
[`ex`,`A good first skill`,`“Pre-commit check”: run the tests, look at the changes, make sure the tests weren't weakened, produce a pass/fail report with evidence.`],
[`tip`,`<b>The signal:</b> you've typed the same multi-step instruction a second time — time to make a skill.`]
],
task:`Come up with a skill for your work: a name, a description (when it should trigger) and 4–6 instruction steps.`,
ans:`Name: publish-check.
Description: “Checks the site before publishing. Triggers when asked to publish or deploy.”
Steps:
1. Run the site locally.
2. Open the home page at 390 px and 1440 px and look for overlapping blocks.
3. Check that all links and images open.
4. Make sure there is no localhost or keys in the code.
5. Report what was checked, what was found and whether it's OK to publish.`,
q:[
[`What part of a skill sits in context before it is used?`,`Only the name and description`,`The whole SKILL.md`,`All the scripts`,`Nothing at all`,`The full text loads when the skill is actually needed.`],
[`When is it worth making a skill?`,`When you give the same multi-step instruction a second time`,`When a rule must apply every single time`,`When you need to connect an external service`,`When a task needs its own separate context`,`Repetition is the sign a procedure should be packaged.`],
[`A rule must always apply, without exception. Where does it go?`,`Into a hook`,`Into a skill`,`Into CLAUDE.md`,`Into a subagent`,`A skill triggers by situation; a hook always runs.`]
]},
{t:`MCP — connecting tools`,
min:12,
key:`MCP is a common standard through which the agent connects to external services and data — and can act in them.`,
body:[
[`p`,`On its own, the agent works with files and commands on your computer. For it to create a ticket in a tracker, read a database or fetch fresh documentation, you need a way to connect external tools. That way is <b>MCP</b> (Model Context Protocol), an open standard.`],
[`h`,`How to connect`],
[`p`,`Servers are added with <code>claude mcp add</code>. There are two types:`],
[`ul`,[`<b>HTTP</b> — a remote service maintained by the provider (for example, a task tracker).`,`<b>stdio</b> — a local process on your computer.`]],
[`p`,`The <code>/mcp</code> command shows connected servers and their status, and lets you turn off the ones you don't need.`],
[`h`,`Scopes`],
[`ul`,[`<b>local</b> — this project and only you.`,`<b>user</b> — all your projects.`,`<b>project</b> — a <code>.mcp.json</code> file in git: the whole team has the same servers.`]],
[`h`,`The cost of connecting`],
[`p`,`A server's tool names and descriptions take up context even if you don't use them. So connect only what you need. If a service has a command-line tool (such as gh for GitHub), it is usually cheaper. Tool search is on by default: full descriptions are loaded only when a tool is needed.`],
[`ex`,`Example`,`You connected a task tracker. Now you can say: “Take the ticket about the payment form, fix it and mark it done” — the agent reads the ticket and updates its status itself.`],
[`tip`,`<b>A good pairing:</b> an MCP server plus a skill explaining how to use it — only the skill's short description sits in context.`]
],
task:`Your team of three wants everyone to have the same documentation server connected. Which scope will you choose and what will happen? What will you do with a server only you need?`,
ans:`For the shared server — the project scope: the setting goes into the .mcp.json file in the repository, and everyone who clones the project gets the same server.

A personal server — user scope (if I need it in all my projects) or local (only this one). Servers the project doesn't need I turn off via /mcp so they don't take up context.`,
q:[
[`What is MCP?`,`An open standard for connecting the agent to external tools and data`,`A Claude Code mode for working on several projects at once`,`A project-rules file format similar to CLAUDE.md`,`An Anthropic service that stores session history`,`Through MCP the agent can act in external services.`],
[`Which scope makes servers shared by the whole team?`,`project — a .mcp.json file in git`,`local — just for you in this project`,`user — for you across all projects`,`Any — servers are shared by default`,`Everyone who clones the repository gets the file.`],
[`Why is it better to turn off MCP servers you don't need?`,`Their descriptions take up context`,`They slow down the terminal start-up`,`Every call costs extra money`,`They open up access to your files`,`Less clutter means more room for the task.`]
]},
{t:`Hooks — what always runs`,
min:13,
key:`Whatever must happen every time without exception, make it a hook — not a request in text.`,
body:[
[`p`,`The agent can skip a rule in CLAUDE.md — it is a request. A <b>hook</b> is a command that runs automatically on a given event. It always fires, regardless of what the model “decided”.`],
[`h`,`Why hooks`],
[`ul`,[`Automatically format code after every edit.`,`Keep a log of every command.`,`Block dangerous operations.`,`Send a notification when the agent is done.`]],
[`h`,`How they are set up`],
[`p`,`Hooks are defined in <code>settings.json</code>: an <b>event</b> + a <b>matcher</b> (which tools) + a <b>command</b>. The main events:`],
[`ul`,[`<b>PreToolUse</b> — before a tool runs; can block it.`,`<b>PostToolUse</b> — after it runs; handy for formatting.`,`<b>UserPromptSubmit</b> — when you send a request.`,`<b>Stop</b> — when the agent finishes its answer.`,`<b>Notification</b> — when the agent sends a notification.`]],
[`h`,`Exit codes`],
[`p`,`A PreToolUse hook receives the tool name and its input. If the hook's command exits with code <b>0</b>, everything continues. Code <b>2</b> blocks the action, and the error text goes to the agent as an explanation. Any other code is an error that is visible but stops nothing.`],
[`ex`,`Example`,`PostToolUse with the matcher “Edit|Write” runs a formatter by file extension. The agent will never leave unformatted code — it isn't its choice.`],
[`p`,`Project hooks live in <code>.claude/settings.json</code> and go into git: the whole team has the same rules. To see configured hooks, use <code>/hooks</code>.`],
[`tip`,`<b>Course summary:</b> CLAUDE.md for conventions, skills for procedures, subagents for separate work, MCP for external tools, hooks for what must happen.`]
],
task:`You want to make sure the agent can never run a command that deletes the data/ folder. How do you do this reliably? Which event, what does the hook check, and which exit code does it use?`,
ans:`A hook on the PreToolUse event with the Bash matcher (shell commands).
The hook script reads the command from its input and checks whether it deletes the data/ folder (for example, rm with the data path).
If it does — it writes “Deleting data/ is forbidden, we don't touch the data” to stderr and exits with code 2: the command is blocked and the agent sees the explanation.
If not — code 0, everything continues.
I put the hook in the project's .claude/settings.json so the rule applies to the whole team. A request in CLAUDE.md isn't enough here — it can be skipped.`,
q:[
[`How does a hook differ from a rule in CLAUDE.md?`,`A hook always fires; the agent can skip a rule`,`A hook works only in auto mode, a rule works everywhere`,`A rule always fires, a hook fires when the agent decides`,`A hook applies to the whole team, a rule only to you`,`A hook is an automatic command, not a request.`],
[`A PreToolUse script exits with code 2. What happens?`,`The action is blocked and the agent gets an explanation`,`The action runs, but with a warning`,`The session ends with an error`,`The agent asks you for permission`,`Code 2 means block; other non-zero codes stop nothing.`],
[`Which event suits formatting code after an edit?`,`PostToolUse`,`PreToolUse`,`UserPromptSubmit`,`Notification`,`After a file edit the hook runs the formatter.`]
]}
]};
