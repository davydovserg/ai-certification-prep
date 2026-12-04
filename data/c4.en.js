COURSE_DATA["c4.en"]={lessons:[
{t:`Foundations of AI ethics`,
min:14,
key:`Ask five questions of any AI system: who benefits, who is harmed, who decides, who can challenge it, at what scale.`,
body:[
[`p`,`The backbone of this course is the <b>UNESCO Recommendation on the Ethics of AI</b> (2021), adopted by all 193 member states. Ethics here is not a list of bans but a way of thinking systematically: what matters, what is right and how to justify a choice.`],
[`h`,`Five questions`],
[`ul`,[`<b>Who benefits?</b> and <b>Who is harmed?</b> — how benefits and costs are distributed.`,`<b>Who decides?</b> and <b>Who can challenge it?</b> — is power accountable.`,`<b>At what scale?</b> — what sets AI apart: one decision for millions at once.`]],
[`h`,`Four types of consequences`],
[`ul`,[`Intended and achieved — AI finds tumours on scans.`,`Intended but not achieved — an <b>effectiveness failure</b>.`,`Unintended but foreseeable — a <b>diligence failure</b>: hiring repeats old biases.`,`Unintended, emerging over time — an <b>imagination failure</b>: filter bubbles, echo chambers.`]],
[`p`,`Most harm sits in types three and four. At scale AI turns from a product into <b>infrastructure</b>: it sets defaults for millions, and the platform knows more about a person than the person knows about it.`],
[`h`,`Different traditions — different answers`],
[`ul`,[`<b>Utilitarianism</b> — look at outcomes. Question: who was left out of the calculation?`,`<b>Deontology</b> — duty and rights. Question: what does the system do to the person it got wrong?`,`<b>Virtue ethics</b> — would we be proud of how this was built?`,`<b>Ubuntu</b>, Confucianism, Buddhism, dharma — what the system does to community and relationships.`]],
[`h`,`Design and use`],
[`p`,`<b>Ethics by design</b> — before launch: is AI needed at all, who is missing from the data, governance gates. <b>Ethics in use</b> — after: monitoring, complaints, the right to challenge. Design only is naive, use only is negligent, both is responsible.`],
[`tip`,`<b>Four misconceptions:</b> legal compliance ≠ ethics; explainability ≠ accountability; scale ≠ quality; harm doesn't require intent.`]
],
task:`Apply the five questions to a social media video recommendation feed.`,
ans:`Who benefits: the platform (watch time, ads), partly the user (entertainment).
Who is harmed: teenagers — compulsive use, filter bubbles; creators outside trends.
Who decides: the company, through the "engagement" objective function.
Who can challenge: almost no one — there's no clear way to influence the feed.
Scale: hundreds of millions of people, so even a small skew becomes a social problem.
Takeaway: change the objective function, give users control, external audits.`,
q:[
[`Which of the five questions sets AI apart from ordinary decisions?`,`At what scale?`,`Who benefits?`,`How much does it cost?`,`Who wrote the code?`,`One AI decision affects millions.`],
[`Hiring repeats old biases. What type of failure is this?`,`A diligence failure (foreseeable but unintended)`,`An effectiveness failure`,`An imagination failure`,`A failure of intent (harm was planned)`,`This could have been foreseen.`],
[`Which of these is a misconception?`,`If it's legal, it's ethical`,`Harm can happen without intent`,`Scale is not quality`,`You need both design and monitoring`,`The law is a minimum, not all of ethics.`]
]},
{t:`Humans and AI`,
min:13,
key:`Humanisation matters more than automation. Technology doesn't humanise by itself — design does.`,
body:[
[`p`,`AI doesn't just process information — it <b>structures relationships</b> between people, organisations and the state.`],
[`h`,`Four eras`],
[`ul`,[`Before 2005 — AI is invisible: search, spam filters.`,`2006–2019 — natural interaction: voice assistants.`,`2020–2023 — generative co-creation.`,`2024+ — <b>agentic systems</b>: AI plans and acts by itself. The human goes from user to director.`]],
[`h`,`Amina's story`],
[`p`,`A 45-year-old woman with diabetes. When her sugar dropped, an agentic app booked her a doctor's appointment on its own. The problem wasn't the help, it was the design: the system acted <b>for</b> Amina, not <b>with</b> her — no consent, no "confirm or decline" button, no link to her community health worker.`],
[`h`,`What should have been done`],
[`ul`,[`Real user control.`,`Transparency in the moment: what the AI is doing and what it doesn't know.`,`A "graceful refusal" and a path to a real person.`,`A way to correct and appeal.`]],
[`h`,`A quick values test`],
[`ul`,[`Autonomy — can people opt out?`,`Dignity — are we depersonalising?`,`Privacy — is the data truly needed?`,`Fairness — who do we harm more?`,`Accountability — who will fix the harm?`]],
[`tip`,`<b>Participatory design</b> — "with people, not for them". The best systems are built together with those they affect.`]
],
task:`Redesign Amina's app so it helps but acts "with her", not "for her".`,
ans:`1. On low sugar the app says: "Your level is low. I suggest booking a doctor tomorrow at 10:00 — confirm, choose another time or decline?"
2. It explains what the advice is based on and what it doesn't know.
3. It offers to contact her health worker or a relative (per her settings).
4. In an emergency — a clear procedure Amina agreed to in advance.
5. Every action can be undone and every decision appealed.`,
q:[
[`What was the main problem with Amina's app?`,`It acted for her, without consent or choice`,`It was too slow`,`It was hard to use`,`It didn't work offline`,`Help without consent undermines autonomy.`],
[`What humanises technology?`,`Design`,`Regulation`,`Training data`,`Model power`,`Technology is neutral; designers make the choices.`],
[`What is participatory design?`,`Building with people, not for them`,`Testing a finished product on users`,`Collecting feedback after launch`,`Hiring people from different groups`,`Those affected take part in building it.`]
]},
{t:`Safety and security`,
min:14,
key:`Safety is unintended harm ("what goes wrong by accident?"). Security is deliberate ("what will someone do on purpose?"). The biggest danger is silent failure.`,
body:[
[`p`,`A self-driving car fails to recognise a stop sign. There can be two causes: the model was never trained on that kind of sign (<b>safety</b>) or someone deliberately stuck marks on it (<b>security</b>, an attack).`],
[`h`,`Security threats`],
[`ul`,[`<b>Data poisoning</b> — research suggests around 250 "bad" documents can corrupt even a very large model.`,`<b>Adversarial inputs</b> — invisible changes that break recognition.`,`<b>Model theft</b> and malicious use.`,`<b>Prompt injection</b> — text that makes a model ignore its safeguards.`]],
[`h`,`Silent failure`],
[`p`,`The most dangerous case is when AI works confidently, produces distorted output, and there's no error. Accuracy "on average" isn't reliability. Context sets the risk: a playlist vs a loan, a game vs a sentence — different stakes.`],
[`h`,`Case: a self-driving car, 2018`],
[`p`,`The first pedestrian killed by a self-driving car. The investigation found: the car <b>detected</b> the person but didn't classify her or predict her path; the system was tuned to ignore some detections to reduce false alarms (comfort > safety); the safety operator was distracted — <b>automation bias</b>. Takeaway: "the system worked as designed, but it was designed badly".`],
[`h`,`Tools`],
[`ul`,[`<b>Red teaming</b> — deliberately trying to break the system before launch.`,`<b>Monitoring</b> after launch — catching drift and spikes.`,`<b>Datasheet</b> — a dataset's "birth certificate"; <b>model card</b> — a model's passport: purpose, limitations, metrics.`,`Incident databases — learning from others' mistakes.`]],
[`tip`,`<b>Risk-tiered regulation:</b> the higher the stakes, the stricter the check — from self-assessment to independent audit.`]
],
task:`A bank's support chatbot. Name two safety risks and two security risks, with one measure for each.`,
ans:`Safety: 1) the bot confidently gives wrong information about fees (hallucination) → answers only from the knowledge base, hand over to a human when unsure; 2) it understands accented or elderly users poorly → test with diverse groups.
Security: 1) prompt injection — a customer makes the bot reveal someone else's data → the bot has no access to others' data, filters, red teaming; 2) personal data leaking from logs → minimal retention, encryption, monitoring.`,
q:[
[`Someone deliberately put marks on a sign and the AI didn't recognise it. This is…`,`Security (a deliberate attack)`,`Safety (an accidental failure)`,`Data drift`,`User error`,`Intent = security.`],
[`What is silent failure?`,`AI confidently produces distorted output with no visible error`,`The system crashes with no error message`,`An error that was hidden from the regulator`,`A failure in a rare, untested scenario`,`The most dangerous failures are invisible.`],
[`What is red teaming?`,`Deliberate attempts to break a system before launch`,`Monitoring attacks after launch`,`Auditing data for bias`,`Checking code against standards`,`Find weak spots before attackers do.`]
]},
{t:`Fairness and non-discrimination`,
min:14,
key:`Fairness means people aren't systematically worse off. Equal treatment isn't yet fairness. Check results by group.`,
body:[
[`h`,`Three concepts`],
[`ul`,[`<b>Fairness</b> — who gets more errors, delays, checks.`,`<b>Non-discrimination</b> — not treating someone worse because of who they are, including via <b>proxies</b>: neighbourhood, surname, school.`,`<b>Inclusion</b> — the process is genuinely accessible: a clear letter, real help, an easy appeal.`]],
[`h`,`Where bias comes from`],
[`ul`,[`<b>Data</b> — groups are under-represented.`,`<b>Measurement and model</b> — hiring based on past "successful" employees.`,`<b>Use</b> — over-trust; a bot understands accents worse.`]],
[`h`,`Averages deceive`],
[`p`,`An overall 8% miss rate for urgent cases looks fine. But <b>disaggregation</b> — breaking it down by group — shows almost all misses fall on one group.`],
[`h`,`The feedback loop`],
[`p`,`The model flags group B more often → more checks → new records "prove" B needs checking → the next model learns from that. So monitoring is continuous and fixes are often structural.`],
[`h`,`Four basic safeguards`],
[`ul`,[`Check outcomes by group.`,`Real human help.`,`Clear appeals and correction with deadlines.`,`Built-in accommodations: language, disability, an offline channel.`]],
[`tip`,`<b>Important:</b> equal errors, equal selection rates and equal outcomes can't all hold at once. Choosing a fairness criterion is a value decision; write it down and justify it.`]
],
task:`A social services office introduces AI that prioritises cases. Name three measures to keep the system fair.`,
ans:`1. Borderline cases and every "decline" are reviewed by a person; the score is a hint, not the answer, with the right to override.
2. Regularly compare errors by group (area, language, age) with a trigger: a gap above X means review.
3. A clear notice: what was decided, why, next steps, deadlines, how to appeal; several channels, an interpreter.
Plus: remove proxies like exact postcode, name an owner for the system.`,
q:[
[`What is a proxy in the context of bias?`,`A feature that indirectly points to a group (area, surname)`,`A group the model is tested on instead of the real one`,`An intermediary who checks the model's decisions`,`A feature the model doesn't use`,`Discrimination slips through proxies unnoticed.`],
[`Why disaggregate?`,`To see harm hidden in averages`,`To remove protected attributes from the data`,`To balance the number of examples per group`,`To compare the model with competitors`,`Averages hide inequality.`],
[`Is treating everyone the same always fair?`,`No — reasonable accommodations are needed`,`Yes — any difference in treatment is discrimination`,`Yes, if the rules are set in advance`,`No — the majority's view must be followed`,`"One size fits all" excludes those who struggle most.`]
]},
{t:`Privacy and data`,
min:13,
key:`The question isn't "who collects my data" but "what can be inferred about me". Collect only what is truly needed.`,
body:[
[`h`,`Three AI mechanisms`],
[`ul`,[`<b>Inferences and predictions</b> — writing style may suggest depression, a wearable may suggest pregnancy.`,`<b>Opacity</b> — it's hard to see, correct and delete your data.`,`<b>Repurposing</b> — photos shared with friends get used to train face recognition.`]],
[`h`,`Three layers of protection`],
[`p`,`<b>Ethics</b> (UNESCO Recommendation: dignity, privacy) → <b>data-handling principles</b> (purpose limitation, minimisation, accuracy) → <b>law</b> (e.g. GDPR: the right to know, correct, delete and contest automated decisions).`],
[`h`,`Case: Italy and a chatbot, 2023`],
[`p`,`Italy's regulator temporarily restricted a popular chatbot. The concerns: a legal basis for mass collection, transparency (did people know their data went into training), accuracy (how to correct false statements about real people), children (no age checks). Access returned after changes: clear notices, a way to opt out of training on your data, age verification.`],
[`h`,`Data minimisation`],
[`p`,`Not "no data", but <b>only what's necessary</b>: purpose, data categories and retention period line up. The question isn't "how much can we collect" but "how much do we really need".`],
[`h`,`Privacy technologies`],
[`ul`,[`<b>Differential privacy</b> — calibrated noise in data.`,`<b>Federated learning</b> — data stays on the device.`,`<b>Synthetic data</b>.`]],
[`tip`,`<b>Bottom line:</b> privacy isn't a "no" to innovation — it's building systems people can say "yes" to.`]
],
task:`A school wants an AI essay assistant. Write 4 rules for handling students' data.`,
ans:`1. Purpose: help with writing only; don't use essays to profile students or train models without consent.
2. Minimisation: no full names in the text, keep work no longer than the school year.
3. Transparency: students and parents know what the AI does, who sees the data, how to delete it.
4. Rights: opt out, request deletion, appeal; for children — parental consent and vendor checks.`,
q:[
[`What's the main new privacy risk AI brings?`,`What can be inferred about a person from data`,`That data is kept for too long`,`That data is sent abroad`,`That passwords are easy to guess`,`AI draws conclusions you never shared.`],
[`What is data minimisation?`,`Collecting only what the purpose needs`,`Storing data in compressed form`,`Deleting data right after training`,`Hiding names in the collected data`,`Purpose, data and retention must match.`],
[`What is federated learning?`,`Training where data stays on the device`,`Training on data from several government agencies`,`Training on synthetic data`,`Training with names removed from the data`,`The model goes to the data, not the other way round.`]
]},
{t:`Transparency, explainability, accountability`,
min:14,
key:`TEA is a chain: transparency (is AI involved), explainability (why this outcome), accountability (who is responsible and will fix it). One weak link weakens it all.`,
body:[
[`h`,`Fatima's story`],
[`p`,`A working mother had her child benefits suspended and was told to repay money. A risk-scoring system had flagged her. She wasn't told why, that AI was involved, or how to challenge it. Four failures: unclear whether AI influenced it; reasons she couldn't act on; unclear who's responsible; weak appeal.`],
[`h`,`Three links`],
[`ul`,[`<b>Transparency</b> — the right information for the right person at the right time: that AI is involved, its purpose, limits, who is responsible.`,`<b>Explainability</b> — why this outcome, in understandable and <b>actionable</b> terms. For the person — the reason and what to do; for the operator — confidence and when to escalate; for the auditor — logs and traceability.`,`<b>Accountability</b> — a named person or team, authority, deadlines, the power to override, independence.`]],
[`h`,`A good explanation`],
[`p`,`A meaningful explanation makes four things explicit: <b>what happened, why, what role AI played, what can be done</b>. A technically precise explanation can be useless to a person.`],
[`ex`,`Example`,`Bad: "Your profile doesn't meet the criteria." Good: "Your application was screened by AI. Reason: your certificate wasn't recognised. Please upload it again. Borderline cases are reviewed by a specialist within 7 days."`],
[`h`,`Tools`],
[`ul`,[`<b>Algorithmic impact assessment</b> before launch (e.g. in Canada — a questionnaire and impact levels 1–4).`,`Public AI registers (Helsinki, Amsterdam).`,`Data and model versioning, decision logs.`,`Labelling synthetic content.`]],
[`tip`,`<b>Proportionality:</b> the more a decision affects a person's rights and life, the stricter the TEA requirements — regardless of cost.`]
],
task:`Rewrite the loan rejection "based on an automated check, your profile doesn't meet the criteria" so it covers all four elements of a good explanation.`,
ans:`"Your application was decided with the help of an automated scoring system (AI's role). The main reason for refusal is unstable verified income over the last 6 months (why). If you have additional income documents, upload them in your account (what to do). You can request a review by a specialist — reply within 10 working days; contact: the application review team (how to challenge)."`,
q:[
[`What makes accountability real?`,`A named owner, authority, deadlines, power to override`,`A public report on how the system works`,`Open-source model code`,`The user's signature on an agreement`,`Without any one of these it's nominal.`],
[`Which four things does a good explanation make explicit?`,`What happened, why, AI's role, what can be done`,`Model, version, accuracy, training date`,`Inputs, weights, threshold, output`,`Who built it, who bought it, what it cost`,`An explanation should help people act.`],
[`Is open-source code the same as transparency?`,`No, it's just one aspect`,`Yes — anyone can inspect the code`,`Yes, if the data is open too`,`No — open code reduces security`,`People need clear information about the decision.`]
]},
{t:`AI and the environment`,
min:12,
key:`Sustainable AI isn't slow, it's deliberate. Visibility, proportionality, efficiency, responsibility for the whole life cycle.`,
body:[
[`h`,`The invisible footprint`],
[`p`,`Every request has a life cycle: compute (processors, power, cooling), networks, hardware (manufacturing, replacement, disposal). In 2024 data centres used about 1.5% of the world's electricity. The footprint isn't only carbon but also <b>water</b> for cooling, materials, e-waste.`],
[`h`,`Why it's an ethics issue`],
[`ul`,[`Costs are <b>externalities</b>: the user doesn't see them.`,`Benefits are spread widely while costs land <b>locally</b>: a particular area's water and air.`,`A duty to future generations.`]],
[`h`,`Case: a data centre`],
[`p`,`Site A has cheap power but a dirty grid and water shortages. Site B is cleaner but costlier. The key question: where to intervene <b>before the footprint is locked in</b>? The main levers are site choice, cooling and expansion planning. With significant impact, disclosing the footprint is mandatory.`],
[`h`,`Materiality and hotspots`],
[`p`,`Materiality tells you what matters; hotspots tell you where to act. A smart thermostat predicting every second in every room, even empty ones, uses more than one working from occupancy sensors. The footprint depends on design.`],
[`h`,`Practices`],
[`ul`,[`<b>Right-sizing:</b> small models by default, large ones when needed.`,`Scheduling compute for hours and regions with clean energy.`,`Measuring energy, water and emissions per request.`,`A pre-mortem: in six months the system is criticised for its footprint — what happened?`]],
[`tip`,`<b>The key question:</b> which change genuinely reduces impact without breaking the product's purpose?`]
],
task:`Your service answers customers with the largest model on every request. Suggest three ways to reduce its environmental footprint.`,
ans:`1. Tiered approach: simple questions (hours, prices) — a small model or ready answers; the large one only for complex cases.
2. Cache frequent answers instead of regenerating them.
3. Don't keep unnecessary things "always on": run background jobs (reports, analysis) at hours with cleaner energy.
Plus measure energy per request and name an owner for the metric.`,
q:[
[`Besides carbon, what's in AI's environmental footprint?`,`Water, materials, e-waste`,`Only data-centre electricity`,`Server-room noise and heat`,`Traffic and data storage`,`Sustainability isn't only CO₂.`],
[`Why is AI's environmental impact an ethical issue?`,`The costs are invisible to users and fall on specific places and future generations`,`Because large models use more than small ones`,`Because data centres must report their emissions`,`Because users choose green services themselves`,`They're externalities.`],
[`What does "right-sizing" a model mean?`,`Using a small model when it does the job`,`Taking the biggest model so you never have to redo it`,`Compressing the model after each request`,`Training a separate model for every task`,`Proportionality reduces the footprint.`]
]},
{t:`Proportionality and "do no harm"`,
min:14,
key:`Four tests: a legitimate aim, necessity (no less intrusive alternative), suitability, a balance of benefit and harm.`,
body:[
[`p`,`Imagine a camera in your home. Do you need it? Is there a less intrusive option? Is it pointing into your neighbour's window? That's proportionality thinking. AI raises the same questions, with higher stakes.`],
[`h`,`Four tests`],
[`ul`,[`<b>Legitimacy</b> — is the aim justified and lawful?`,`<b>Necessity</b> — is there a less intrusive alternative?`,`<b>Suitability</b> — does the means actually achieve the aim?`,`<b>Balancing</b> — do benefits outweigh harms and risks?`]],
[`h`,`"Do no harm"`],
[`p`,`This is a positive duty: not only to avoid causing harm but to <b>prevent foreseeable harm in advance</b>, before launch. Deploying AI isn't progress in itself: "progress for whom, and at what cost?"`],
[`h`,`Case: face recognition in school canteens`],
[`p`,`The systems were sold as fast and hygienic. Legitimacy — yes, suitability — yes, <b>necessity — no</b>: cards, PINs and QR codes exist. Balance — no: seconds saved versus children's biometrics. The regulator stepped in. Another school later skipped an impact assessment, chose opt-out instead of explicit consent and received an official reprimand.`],
[`h`,`Function creep`],
[`p`,`The same cameras could later track attention in class or emotions. Assess what the system <b>makes possible</b>, not only what is planned.`],
[`h`,`Risk analysis before launch`],
[`p`,`Risk is determined <b>by context, not by the system</b>: application (who is affected), design (data quality), deployment (oversight, monitoring). The analysis ends in a decision: proceed, proceed with conditions, pilot, or stop.`],
[`tip`,`<b>Safeguards by risk:</b> high — external validation, a human in the loop, pause criteria; medium — impact assessment and periodic review; low — basic tests.`]
],
task:`A city chatbot for booking appointments. What data is proportionate to collect and what isn't? Run the four tests.`,
ans:`Proportionate: name, a contact for confirmation, the chosen service, date and time.
Disproportionate: past requests "just in case", geolocation, social media, browser data.
Tests: legitimacy — yes (booking); necessity — the bot is fine, but without extra data; suitability — yes, it speeds up booking; balance — positive if data is minimal, kept briefly, and phone booking remains for those who can't use the bot.`,
q:[
[`Which test did the school face recognition systems fail?`,`Necessity — less intrusive alternatives existed`,`Legitimacy`,`Suitability`,`Transparency`,`Cards and PINs did the same job.`],
[`What does "do no harm" mean in AI ethics?`,`Actively preventing foreseeable harm before launch`,`Not touching AI at all`,`Fixing harm after complaints`,`Just following the law`,`It's an anticipatory duty.`],
[`What is function creep?`,`Using a system for new purposes not stated at the start`,`A gradual rise in the number of users`,`Model accuracy declining over time`,`Rising costs of maintaining the system`,`Assess what the system makes possible.`]
]},
{t:`Human autonomy and meaningful work`,
min:14,
key:`The key question isn't only "does our AI work" but "does it preserve and expand the autonomy of the people it affects".`,
body:[
[`h`,`Three threats to autonomy`],
[`ul`,[`<b>Loss of informed choice</b> — AI shapes what we see; research shows chatbot conversations can shift views.`,`<b>Loss of control</b> — AI gets authority without real oversight. A human being present ≠ oversight that works.`,`<b>Loss of meaningful work</b> — AI takes the easy tasks and leaves people only the hard, stressful ones.`]],
[`h`,`Case: automated fraud accusations`],
[`p`,`A US state's unemployment insurance system fully automated fraud detection and cut about a third of its staff. An audit found real fraud in only 8% of appealed cases — 92% of accusations were false. Tens of thousands of people were wrongly accused. The result: a law banned solely automated fraud decisions.`],
[`h`,`Oversight options`],
[`ul`,[`<b>Human-in-the-loop</b> — no decision without a person: AI recommends, a human decides. Risk — "rubber-stamping" under workload.`,`<b>Human-on-the-loop</b> — a person watches the system and can stop it. Catches systemic failures, but harm may happen before detection.`,`<b>A combination</b> — the strongest protection but more complex; decide who has the final say.`]],
[`h`,`Meaningful work`],
[`p`,`What makes work meaningful: skill variety, task identity (seeing the result end to end), significance for others, autonomy (no intrusive surveillance) and belonging (connection with colleagues).`],
[`tip`,`<b>Data annotators</b> are the invisible part of AI. Fair pay, task rotation, psychological support and recognition make both the work and the AI better.`]
],
task:`A company deploys AI that answers all simple complaints itself and leaves only complex ones to people. What are the risks for workers and how do you reduce them?`,
ans:`Risks: no learning on simple cases; work becomes narrower, harder and more stressful; burnout; loss of meaning.
Measures: 1) rotation — some simple cases stay with people; 2) AI as an assistant (draft, hint), the decision stays with a human; 3) feedback on who was helped; 4) support and breaks for hard cases; 5) ask staff before and after deployment who the AI enriched and who it diminished.`,
q:[
[`How does human-in-the-loop differ from human-on-the-loop?`,`In — a person is part of each decision; on — watches and can intervene`,`In — a person watches; on — approves each decision`,`In — a person trains the model; on — uses it`,`No difference, they are synonyms`,`Different places for the human in the process.`],
[`What does the automated fraud case teach?`,`AI doesn't replace ultimate human responsibility`,`Automation should launch only after a pilot`,`AI errors are usually visible at once`,`Spot-checking AI decisions is enough`,`92% of accusations were false.`],
[`What makes work meaningful?`,`Skill variety, task identity, significance, autonomy, belonging`,`High pay and career growth`,`Clear instructions and close supervision`,`Less routine thanks to automation`,`That's the meaningful work model.`]
]}
]};
