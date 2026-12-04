COURSE_DATA["c3.en"]={lessons:[
{t:`What AI Fluency is`,
min:10,
key:`AI Fluency is the ability to work with AI effectively, efficiently, ethically and safely. It's a set of skills, not prompt tricks.`,
body:[
[`p`,`You can know a hundred "magic prompts" and still get weak results. Or you can understand <b>when</b> to bring in AI, <b>how</b> to explain the task and <b>how</b> to check the answer — and get good results consistently. The second is AI Fluency.`],
[`h`,`Four words of the definition`],
[`ul`,[`<b>Efficiently</b> — saves time and effort.`,`<b>Effectively</b> — the result is genuinely good, not just fast.`,`<b>Ethically</b> — fair to people: clients, colleagues, authors.`,`<b>Safely</b> — no data leaks, no harm.`]],
[`h`,`Three ways to work with AI`],
[`ul`,[`<b>Automation</b> — AI carries out a task from your instruction: "translate", "shorten", "make it a table".`,`<b>Augmentation</b> — AI is a thinking partner: you look for ideas together, debate, refine.`,`<b>Agency</b> — you set AI up to work on its own: you give it knowledge and rules of behaviour, and it acts by itself, e.g. answering customers.`]],
[`ex`,`Example`,`A bakery. Automation: AI turns the list of new items into a post. Augmentation: you and AI brainstorm a name for the seasonal cake. Agency: a website chatbot answers about opening hours and ingredients — by rules you gave it.`],
[`tip`,`<b>Key idea:</b> time saved should go into what matters — better service for people and the work only a human can do.`]
],
task:`Come up with one example each of automation, augmentation and agency for your own work.`,
ans:`Example for a videographer:
• Automation: AI turns a script into a shot list with timings.
• Augmentation: with AI I look for three concepts for the video and we debate which is stronger.
• Agency: a Telegram bot answers clients about prices and timelines from the price list and passes tricky questions to me.`,
q:[
[`What is AI Fluency?`,`Working with AI effectively, efficiently, ethically and safely`,`Knowing a set of proven prompts for different tasks`,`Being able to configure and train neural networks yourself`,`Fluency in every popular AI service`,`It's skills, not a bag of tricks.`],
[`AI is a thinking partner and you look for ideas together. Which mode is this?`,`Augmentation`,`Automation`,`Agency`,`Delegation`,`Augmentation is thinking together.`],
[`Where should time saved by AI go?`,`Into valuable work and better service for people`,`Into new tasks that can also be handed to AI`,`Into cutting costs and headcount`,`Into rest — saving time is the goal itself`,`That's the course's core principle.`]
]},
{t:`The 4Ds: a map of skills`,
min:13,
key:`4D — Delegation, Description, Discernment, Diligence. The inner loop is Description↔Discernment, the outer loop is Delegation↔Diligence.`,
body:[
[`p`,`All work with AI fits into four skills. They're easy to remember by their first letter — <b>4D</b>.`],
[`h`,`Delegation`],
[`p`,`Deciding what to do with AI and what to do yourself. Three parts: <b>problem awareness</b> (what is actually needed), <b>platform awareness</b> (what this tool can do), <b>task delegation</b> between human and AI.`],
[`h`,`Description`],
[`p`,`Explaining to AI what you need. You describe three things: the <b>product</b> (the output), the <b>process</b> (how to get there), the <b>performance</b> (tone and how to behave).`],
[`h`,`Discernment`],
[`p`,`Evaluating what AI produced: the product (is the result good), the process (are the steps sound), the performance (did it behave as needed).`],
[`h`,`Diligence`],
[`p`,`Responsibility. In creation — choosing systems and data. Transparency — being honest about AI's role. In deployment — checking what you share with the world.`],
[`h`,`Two loops`],
[`ul`,[`<b>Inner:</b> Description ↔ Discernment — in every conversation: describe, evaluate, refine.`,`<b>Outer:</b> Delegation ↔ Diligence — you decide when and how to use AI and own the result.`]],
[`tip`,`<b>Remember:</b> it's a cycle, not a line. After Discernment you often go back to Description, and after Diligence back to Delegation.`]
],
task:`Break down the task "write a client email about a deadline change" across the four Ds.`,
ans:`Delegation: AI writes the draft; the decision on new dates and the apology are mine.
Description: product — an email under 120 words; process — first the reason, then the new date, then what we offer in return; performance — warm, no corporate jargon.
Discernment: I check dates, tone, and that there are no promises I didn't make.
Diligence: I own the email and send it after checking.`,
q:[
[`What makes up the inner 4D loop?`,`Description and Discernment`,`Delegation and Diligence`,`Description only`,`All four in a circle`,`It's the loop of every conversation.`],
[`What three things do you describe in Description?`,`Product, process and performance`,`Role, task and format`,`Goal, audience and tone`,`Context, examples and constraints`,`The output, the way there, and how to behave.`],
[`What belongs to Diligence?`,`Responsibility for the result and transparency about AI's role`,`Choosing the right AI tool for the task`,`Describing the task and context in detail`,`Checking facts in the answer against sources`,`Diligence means responsibility.`]
]},
{t:`How models work`,
min:13,
key:`Generative AI creates something new. It grew out of three things: the transformer architecture, huge amounts of data and compute.`,
body:[
[`p`,`Generative AI doesn't look up a ready answer in a database — it <b>creates new</b> text, images or code. It does this by repeatedly predicting what should come next.`],
[`h`,`A short history`],
[`ul`,[`<b>1906</b> — Andrey Markov counts which letter tends to follow which. A transition table → probabilities → picking the next one.`,`<b>~2010</b> — n-grams in phone keyboard suggestions.`,`<b>~2015</b> — neural networks.`,`<b>2017</b> — the <b>transformer</b> architecture: the model looks at all words at once and works out which matter to each other.`]],
[`h`,`Three success factors`],
[`ul`,[`<b>The transformer</b> — the architecture.`,`<b>Huge data</b> — the text the model learns from.`,`<b>Compute</b> — thousands of powerful processors.`]],
[`h`,`How a model is trained`],
[`p`,`<b>Pre-training:</b> the model reads an enormous amount of text and learns to predict the next word. <b>Fine-tuning:</b> it is taught to be a helpful, honest and safe assistant.`],
[`h`,`Strengths`],
[`ul`,[`Versatility — one model writes, translates, calculates, explains.`,`Conversation — you can refine as you go.`,`Tool use — search, files, software.`]],
[`tip`,`<b>Picking the next word is sampling.</b> That's why the same question can get different answers.`]
],
task:`Explain generative AI to three listeners: a 10-year-old, a grandmother and a programmer colleague. This is the "versatility test".`,
ans:`Child: "It's like a friend who read every book in the world and can now continue any story."
Grandmother: "A program you can write a question to in plain words, and it answers like a person: writes a letter, translates, explains a recipe."
Programmer: "A transformer pre-trained to predict the next token on a huge corpus and fine-tuned to be an assistant; the answer is sequential token sampling."`,
q:[
[`How is generative AI different from search?`,`It creates a new answer rather than finding a ready one`,`It finds answers more accurately because it knows more`,`It searches its own database instead of the web`,`It answers only from verified sources`,`Generation means creating something new.`],
[`Which three factors made AI powerful?`,`The transformer, huge data, compute`,`The internet, smartphones, cloud services`,`Neurons, rules, expert systems`,`Open source, start-ups, investment`,`Architecture, data and power.`],
[`Why can the same question get different answers?`,`The next word is chosen by sampling`,`The model retrains after every question`,`The answer is assembled from different websites`,`The model avoids repeating its past answers`,`The choice is probabilistic.`]
]},
{t:`Limitations and how to test them`,
min:12,
key:`Four limitations: knowledge cutoff, hallucinations, the context window, complex multi-step reasoning. You can test each one yourself.`,
body:[
[`h`,`Knowledge cutoff`],
[`p`,`A model knows the world up to a certain date. It doesn't know about later events unless it is given search.`],
[`h`,`Hallucinations`],
[`p`,`A model can confidently state something false: invent a quote, a book, a law, a number. It isn't lying on purpose — it produces a plausible continuation.`],
[`h`,`Context window`],
[`p`,`A model holds a limited amount of text in its "working memory". In a very long conversation early details can get lost.`],
[`h`,`Complex reasoning`],
[`p`,`In long chains of logic and calculation, errors accumulate. Breaking the task into steps helps.`],
[`h`,`Three self-tests`],
[`ul`,[`<b>Hallucination test:</b> ask for sources and check at least two.`,`<b>Cutoff test:</b> ask about a recent event and see whether the model admits it doesn't know.`,`<b>Versatility test:</b> have it explain the same thing to three different people.`]],
[`tip`,`<b>Rule:</b> always check rules, prices, deadlines, laws and figures against the original source.`]
],
task:`AI wrote for your client: "By law, returns are possible within 30 days." What do you do?`,
ans:`This is a classic hallucination spot: a law and a deadline. 1) Ask AI to name the exact article and source. 2) Open the official text of the law myself. 3) Check the period and conditions. 4) Only then send it to the client — or correct it. I'm responsible for what I send.`,
q:[
[`What is an AI hallucination?`,`A confident but wrong answer`,`Refusing to answer a hard question`,`An answer that is off-topic`,`An answer that is too long and muddled`,`The model produces what's plausible, not what's verified.`],
[`What helps with complex multi-step tasks?`,`Breaking the task into steps`,`Raise the model's temperature`,`Put everything into one big prompt`,`Ask for the shortest possible answer`,`Errors pile up in long chains.`],
[`What should you always check against the source?`,`Rules, prices, deadlines, laws, figures`,`The style and tone of the text`,`The structure and headings`,`Grammar and punctuation`,`That's where mistakes cost the most.`]
]},
{t:`Description: six prompting techniques`,
min:13,
key:`Context, examples, constraints, steps, "think first", role and tone. And the secret weapon: ask AI to improve your prompt.`,
body:[
[`p`,`Description is the main everyday skill. A good prompt is like a good brief for a new colleague: clear why, what to deliver and how.`],
[`h`,`Six techniques`],
[`ul`,[`<b>Context.</b> Who you are, who the result is for, why it's needed.`,`<b>Examples.</b> Show a sample of what you like.`,`<b>Constraints.</b> Length, format, what not to do.`,`<b>Steps.</b> Break a big task into parts.`,`<b>"Think first".</b> Ask it to work through the task before answering.`,`<b>Role and tone.</b> "Answer like an experienced accountant, simply and calmly."`]],
[`h`,`A context document`],
[`p`,`For work, it helps to put together a document about yourself or your business once: mission, values, customers, their pain points, goals. AI can interview you and assemble it — then you attach it to any conversation.`],
[`ex`,`Before → after`,`"Write a post about a discount" → "I own a coffee shop near a university. Write an Instagram post about a 20% student discount from 8 to 10 am. Under 60 words, friendly, no emoji at the start. Here's our last successful post: …"`],
[`tip`,`<b>Secret weapon:</b> "Here's my prompt. Ask me the questions that are missing and rewrite it better."`]
],
task:`Improve the prompt "Make a workout plan" using at least four techniques.`,
ans:`"I'm a beginner, 35, desk job, I have 3 evenings a week for 40 minutes and dumbbells at home (context). Make a 4-week plan (product). First ask me about my health and goals (think first / clarify). Format — a table: day, exercises, sets (constraints). Split it by weeks with gradually increasing load (steps). Explain like a calm coach, no jargon (role and tone)."`,
q:[
[`Which technique is "show a sample of what you like"?`,`Examples`,`Constraints`,`Role`,`Steps`,`An example saves a lot of words.`],
[`What is a context document?`,`A document about you or your business that you attach to conversations`,`The AI service's guide to its own features`,`A saved history of past chats`,`A prompt template for routine tasks`,`You build it once and reuse it.`],
[`What is the "secret weapon" of Description?`,`Asking AI to improve your prompt`,`Writing the prompt in English`,`Assigning an expert role in every request`,`Putting the requirements at the very end`,`AI will point out what's missing.`]
]},
{t:`AI in small business: data and research`,
min:12,
key:`Give AI context, flag what needs checking, strip unnecessary data and pick the tool by how sensitive the information is.`,
body:[
[`h`,`Research with AI`],
[`ul`,[`Give business context — then the answer is about you, not "in general".`,`Ask it to flag rules, prices and deadlines that must be checked against original sources.`,`Work iteratively: refine, narrow, verify.`,`AI speeds up research but doesn't replace expertise.`]],
[`h`,`Data: Delegation and Diligence`],
[`ul`,[`Some tools learn from your data — check the settings in advance.`,`Choose the tool by the sensitivity of the data.`,`Strip what isn't needed: "Customer A", "Vendor X" instead of names.`,`Pasted too much by mistake — quickly delete the chat and request deletion.`,`Write down what worked — you'll build your own library of techniques.`]],
[`h`,`Analysis without an analyst`],
[`p`,`AI can help write a spreadsheet formula, explain what the numbers mean, spot patterns. But the decision based on the numbers is yours.`],
[`ex`,`Example`,`Instead of "John Smith, +1 555…, owes $600" write "Customer A owes amount X. Draft a polite reminder."`],
[`tip`,`<b>Exercise:</b> "If AI helped me with ___, I'd spend more time on ___." The answer shows where AI will help most.`]
],
task:`You want AI to help analyse an orders spreadsheet with customer names and phone numbers. How do you do it safely?`,
ans:`1. Check the tool's settings: does it learn from my data, can that be switched off.
2. Remove names and phones: replace with "Customer 1, 2, 3…" — they aren't needed to analyse orders.
3. Keep only the needed columns: date, amount, product.
4. Ask for formulas and insights; check the numbers myself.
5. If I sent too much by accident — delete the chat and request deletion.`,
q:[
[`How do you anonymise data before sending it to AI?`,`Replace names with "Customer A", "Vendor X"`,`Send the data as a screenshot, not as text`,`Turn on incognito mode in the browser`,`Delete the file from the chat after the answer`,`AI doesn't need to know the extra.`],
[`By what do you choose an AI tool for data?`,`The sensitivity of the data`,`By how popular the service is`,`By response speed`,`By subscription price`,`The more sensitive the data, the stricter the choice.`],
[`Does AI replace expertise in research?`,`No — it speeds it up but doesn't replace it`,`Yes, if the prompt assigns an expert role`,`Yes, if web search is turned on`,`Yes, for tasks without numbers or facts`,`Decisions and checks stay with a human.`]
]},
{t:`Automating processes and an AI policy`,
min:14,
key:`Ask "should AI do this", not "can it". Sort tasks into three buckets and write a short AI policy.`,
body:[
[`h`,`Where to start`],
[`p`,`With problem awareness: what repeats every day and eats time? And the key question isn't "can AI do this" but "<b>should</b> it".`],
[`h`,`Three buckets`],
[`ul`,[`<b>AI does it</b> — e.g. answering FAQs.`,`<b>AI helps, a human decides</b> — drafts, shortlists, analysis.`,`<b>Human only</b> — complaints, hard decisions, sensitive conversations.`]],
[`h`,`Describing an automation`],
[`ul`,[`<b>Product:</b> what goes in and what comes out.`,`<b>Process:</b> steps, branches, when to hand over to a human.`,`<b>Performance:</b> tone; when unsure, "don't guess — flag it"; what never to do.`]],
[`p`,`Refine over 2–3 rounds on real examples.`],
[`h`,`Diligence in deployment`],
[`ul`,[`Check everything at first, then spot-check.`,`Set "stop triggers" in advance.`,`Transparency: be honest about AI's role and offer a path to a real person.`]],
[`h`,`A three-part AI policy`],
[`ul`,[`What we use AI for.`,`What stays human.`,`How we ensure accountability.`]],
[`tip`,`<b>Stress test:</b> can you honestly answer a customer who asks "do you use AI?" If it feels awkward, change the policy.`]
],
task:`Sort a beauty salon's tasks into the three buckets: answering price questions, bookings, a complaint about a stylist, choosing a hair colour, visit reminders.`,
ans:`AI does it: answering price questions (from the price list), visit reminders.
AI helps, a human decides: bookings (AI offers slots, the receptionist confirms), choosing a colour (AI shows options, the stylist decides with the client).
Human only: a complaint about a stylist — a real conversation, an apology and a solution.
In the bot's behaviour: "if you don't know, don't guess — hand over to the receptionist".`,
q:[
[`What's the key question before automating?`,`"Should AI do this?"`,`"Can AI do this?"`,`"How much does it cost?"`,`"How quickly will it pay off?"`,`Not everything possible should go to AI.`],
[`Which bucket do customer complaints go in?`,`Human only`,`AI does it`,`AI helps, a human decides`,`AI replies, a human spot-checks`,`Complaints need a real person.`],
[`What should an AI bot do when unsure?`,`Not guess — flag it and hand over to a human`,`Give the most likely answer`,`Ask the customer to rephrase`,`Reply with a generic phrase and close the ticket`,`That's a behaviour rule.`]
]},
{t:`AI in building products`,
min:14,
key:`Delegate execution, not decisions. The description chain: need → requirement → spec → AI instruction → tests. Review through five lenses.`,
body:[
[`h`,`Where AI is strongest`],
[`p`,`The product path: empathy for the user → design → architecture → execution → judgment → delivery. AI is strongest in the <b>middle</b> (execution) and weakest at <b>empathy</b>. Delegating execution is safe; delegating decisions is not.`],
[`h`,`The description chain`],
[`p`,`<b>Need → requirement → spec → AI instruction → tests.</b> If "the code works but the product doesn't", it's a description failure somewhere along the chain. Acceptance tests are written <b>before</b> the code.`],
[`h`,`Five lenses for reviewing code`],
[`ul`,[`<b>Functional integrity</b> — does it do what it should, including edge cases.`,`<b>Production readiness</b> — errors, logs, load.`,`<b>Problem fit</b> — does it solve what the user needs.`,`<b>Experience quality</b> — is it pleasant for a person.`,`<b>Responsible impact</b> — who could it harm.`]],
[`p`,`AI's blind spots in code: <b>concurrency, security, scale</b>.`],
[`h`,`UX and accessibility`],
[`p`,`Clarity, hierarchy, accessibility, feedback. "Make it pretty" is a wish, not a spec. AI doesn't do accessibility by default — you have to ask for it and check it.`],
[`tip`,`<b>Course takeaway:</b> prototype freely, ship selectively, be ready to veto. And run one real task this week through all four Ds.`]
],
task:`AI built a booking form for a website, "everything works". Review it through the five lenses — one question per lens.`,
ans:`1. Functional integrity: what happens with an empty phone field or a date in the past?
2. Production readiness: what does the user see if the server doesn't respond? Are errors logged?
3. Problem fit: can people book in 3 clicks, as customers wanted?
4. Experience quality: is it clear the booking went through, does it all fit on a phone?
5. Responsible impact: where are the phone numbers stored, who sees them, is there consent?
Plus accessibility: field labels, contrast, keyboard use.`,
q:[
[`What is safe to delegate to AI when building a product?`,`Execution`,`Decision-making`,`Empathy for the user`,`The veto on release`,`Decisions stay with a human.`],
[`"The code works but the product doesn't" — a failure of what?`,`Description along the chain from need to tests`,`Delegation: too much was handed to AI`,`Discernment: the code wasn't checked`,`Diligence: AI's role wasn't disclosed`,`The real need got lost somewhere.`],
[`What are AI's blind spots in code?`,`Concurrency, security, scale`,`Syntax, variable names, indentation`,`Simple functions and standard patterns`,`Documentation and code comments`,`Check these especially carefully.`]
]}
]};
