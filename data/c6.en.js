COURSE_DATA["c6.en"]={lessons:[
{t:`Rules versus learning`,
min:10,
key:`An ordinary program follows rules written by a person. Machine learning finds the rules itself — from examples.`,
body:[
[`p`,`Imagine you need to tell spam from normal email. You could write rules: "if it contains the word 'prize', it's spam". But spammers will write "p r i z e" and the rule breaks. You'd need endless rules.`],
[`p`,`Machine learning works differently: we show the system thousands of examples with answers ("spam", "not spam"), and it <b>tunes its own internal settings</b> to make fewer and fewer mistakes. These settings are called <b>parameters</b>, or weights.`],
[`h`,`What it looks like`],
[`p`,`Below is the simplest model in the world: it draws a line to separate blue dots from orange ones. At first the line is random. After every mistake the model nudges the line a little. Press "Train" and watch.`],
[`demo`,`learn`],
[`h`,`From a line to a neural network`],
[`ul`,[`This model has <b>3 parameters</b>. Large language models have <b>hundreds of billions</b>.`,`The principle is the same: make a mistake → adjust the parameters slightly → repeat.`,`That's why AI depends so much on <b>data</b>: it can do what the examples taught it.`]],
[`tip`,`<b>Key point:</b> nobody writes a rule into AI on "how to answer a question". It is grown from examples. That's why it can do amazing things — and fail in unexpected ways.`]
],
task:`Add a few "awkward" points to the demo field (an orange one among the blue). What happens to accuracy, and why?`,
ans:`Accuracy stops reaching 100%: a straight line can no longer separate the points perfectly, so the model keeps twitching. That's like reality: data is noisy and contradictory, and a simple model can't capture a complex boundary. Then you need more complex models (more parameters) — or cleaner data.`,
q:[
[`How is machine learning different from an ordinary program?`,`The rules are found automatically from examples`,`A human writes the rules and the machine speeds them up`,`The program looks up answers in a ready-made database`,`The model memorises every example word for word`,`The model tunes parameters from examples.`],
[`What are a model's parameters?`,`Internal settings that change during training`,`Settings chosen by the user`,`The examples the model learns from`,`Rules written by the developers`,`They're also called weights.`],
[`What does a model do after a mistake during training?`,`Adjusts its parameters slightly`,`Stores that example separately`,`Deletes the wrong example`,`Adds a new rule`,`Step by step, that's how it learns.`]
]},
{t:`Tokens: how AI reads text`,
min:9,
key:`A model sees text not as letters or words but as tokens — common pieces of words. Everything is counted in tokens: length, price, memory.`,
body:[
[`p`,`Computers work with numbers. So before a model "reads" a sentence, the text is cut into pieces — <b>tokens</b> — and each piece gets a number from a vocabulary.`],
[`h`,`Why not letters or words`],
[`ul`,[`<b>Letters</b> — too small: text becomes very long.`,`<b>Words</b> — too big: there are endless new words, typos and forms.`,`<b>Pieces</b> — the sweet spot: common words whole, rare ones in parts.`]],
[`demo`,`tokens`],
[`h`,`What follows from this`],
[`ul`,[`Model prices and limits are counted <b>in tokens</b>.`,`For the same content, Russian and Armenian text often uses <b>more tokens</b> than English.`,`A model finds it hard to count letters in a word: it sees pieces, not letters.`]],
[`tip`,`<b>Remember:</b> a token ≈ a piece of a word. In English it's roughly ¾ of a word per token; in other languages, less.`]
],
task:`Why might a model get it wrong if you ask how many "r"s are in "strawberry"?`,
ans:`Because the model doesn't see individual letters: to it the word is a few token pieces like "str", "aw", "berry". To count letters it has to "recall" which letters each piece contains. Hence the mistakes. It helps to ask it to spell the word out letter by letter first, then count.`,
q:[
[`What is a token?`,`A piece of text the model works with`,`A single letter`,`A whole word`,`A whole sentence`,`Common words whole, rare ones in parts.`],
[`Why is it hard for a model to count letters?`,`It sees word pieces, not letters`,`It wasn't trained on texts with counting`,`Letters are removed before processing`,`It sees only the first letter of each word`,`Letters are "hidden" inside tokens.`],
[`What unit measures text length and the cost of using a model?`,`Tokens`,`Pages`,`Minutes`,`Megabytes`,`A token is the unit of measure.`]
]},
{t:`Predicting the next word`,
min:11,
key:`A language model does one thing: it looks at the text and estimates the probability of every possible next token. Everything else follows from that.`,
body:[
[`p`,`It sounds too simple to be true. But all the magic of chatbots rests on one operation: <b>guess what comes next</b>. Then add the guess to the text — and guess again.`],
[`h`,`The Markov chain — AI's grandfather`],
[`p`,`In 1906 the mathematician Andrey Markov counted which letter tends to follow which. Below is the same kind of model, but with words: it only knows which words followed each other in a small text. Click words or let it write by itself.`],
[`demo`,`next`],
[`h`,`How large models differ`],
[`ul`,[`A Markov chain looks at <b>one</b> previous word. A large model looks at the <b>whole text</b> at once.`,`It's trained not on a dozen sentences but on <b>trillions</b> of words.`,`To predict well, it had to "learn" grammar, facts and even logic.`]],
[`tip`,`<b>Thought:</b> to continue "The capital of Armenia is" well, you need to know geography. Predicting the next word turned out to be a way of learning the world.`]
],
task:`Let the demo finish a phrase several times from the same start. Why do the phrases differ?`,
ans:`Because the next word isn't "always the most likely" — it's chosen randomly according to the probabilities (sampling). If "drink" was followed by "tea" 60% of the time and "coffee" 40%, the model will sometimes pick coffee. That's why a chatbot can answer the same question differently.`,
q:[
[`What does a language model essentially do?`,`Estimates the probabilities of the next token`,`Looks up a ready answer in its database`,`Copies a matching passage from the web`,`Picks an answer from prepared templates`,`Everything rests on predicting the continuation.`],
[`How does a large model differ from a Markov chain?`,`It sees the whole text at once and is trained on huge data`,`It uses only the last word, but faster`,`It follows rules written by linguists`,`It doesn't use probabilities — it knows the answer`,`Context and scale.`],
[`Who counted in 1906 which letter follows which?`,`Andrey Markov`,`Alan Turing`,`Isaac Newton`,`Ada Lovelace`,`That's how Markov chains were born.`]
]},
{t:`Temperature: precision or imagination`,
min:9,
key:`Temperature controls how random the choice is. Low — predictable and precise; high — varied and risky.`,
body:[
[`p`,`The model has produced probabilities for the next word. How do you pick one? You could always take the most likely — but then texts are dull and repetitive. You could pick at random — but then nonsense appears. The knob that controls this is called <b>temperature</b>.`],
[`demo`,`temp`],
[`h`,`Which to use when`],
[`ul`,[`<b>Low</b> — facts, code, data extraction, tables.`,`<b>Medium</b> — everyday answers and emails.`,`<b>High</b> — ideas, names, poems, brainstorming.`]],
[`p`,`In chatbots the temperature is usually chosen for you. But it's useful to understand: for a strict answer ask "precisely, no alternatives"; for ideas ask "give me 10 very different options".`],
[`tip`,`<b>Important:</b> even at low temperature a model can be wrong. Temperature changes variety, not knowledge.`]
],
task:`In the demo set temperature to 2.0 and generate a few times. What appeared, and why is it dangerous in real tasks?`,
ans:`Rare and absurd options show up, like "the sky today is delicious". At high temperature unlikely words get more chances. In creative work that can help, but for facts, documents and code it's a direct path to errors and fabrications.`,
q:[
[`What does temperature control?`,`How random the next-word choice is`,`Answer length`,`Generation speed`,`How much the model knows`,`It's a variety knob.`],
[`Which temperature for extracting data from a document?`,`Low`,`High`,`Maximum`,`Medium — for balance`,`You need predictability.`],
[`Does low temperature make a model all-knowing?`,`No — it changes variety, not knowledge`,`Yes — the model picks only true facts`,`Yes, if the model is large`,`No — low temperature makes the model dumber`,`Mistakes are always possible.`]
]},
{t:`Embeddings: a map of meaning`,
min:11,
key:`A model turns each word into a set of numbers — a point in a space of meaning. Words with similar meanings end up close together.`,
body:[
[`p`,`How do you explain to a computer that "cat" is closer to "dog" than to "bus"? The model turns each token into a long list of numbers — an <b>embedding</b>. It's like coordinates on a map, only with hundreds or thousands of dimensions instead of two.`],
[`p`,`Nobody places the words by hand: the map <b>forms by itself</b> during training, because words that appear in similar contexts get similar coordinates.`],
[`demo`,`embed`],
[`h`,`Meaning can be added up`],
[`p`,`The most famous example: take the point "king", subtract "man" and add "woman", and you land near "queen". The "male → female" direction on the map is the same.`],
[`h`,`Where it's used`],
[`ul`,[`<b>Semantic search</b> — finds "how to return an item" for the query "send my purchase back".`,`<b>Recommendations</b> — similar films and products.`,`<b>RAG</b> — the model finds pieces of your documents close in meaning and answers from them.`]],
[`tip`,`<b>Careful:</b> the map reflects the data the model learned from — stereotypes included. If texts more often put "doctor" next to "he", the model will remember that.`]
],
task:`Why does semantic search find the document "Product return policy" for the query "how do I send my purchase back", even though they share almost no words?`,
ans:`Because the search compares embeddings — points on the map of meaning — not words. "Send my purchase back" and "product return" appeared in similar contexts, so their points lie close together. Ordinary keyword search would miss that document.`,
q:[
[`What is an embedding?`,`A set of numbers — a word's coordinates in a space of meaning`,`A dictionary definition of the word`,`The word's number in the model's vocabulary`,`The word's English translation`,`Similar meanings — nearby points.`],
[`Who places words on the map of meaning?`,`The map forms by itself during training`,`Linguists, by hand`,`Users`,`Nobody — words are random`,`From similar contexts.`],
[`King − man + woman ≈ ?`,`Queen`,`Prince`,`Man`,`Crown`,`Directions on the map carry meaning.`]
]},
{t:`Attention: the heart of the transformer`,
min:12,
key:`Attention lets every word "look" at all the others and take the meaning it needs from them. The transformer (2017) is built on it.`,
body:[
[`p`,`In "The cat didn't jump on the table because it was tired", "it" is the cat. In "…because it was too high", it's the table. A person gets this instantly. How does a machine?`],
[`p`,`In 2017 researchers proposed the <b>transformer</b> architecture. Its key idea is <b>attention</b>: for each word the model calculates how important every other word is to it and blends their meanings in the right proportions.`],
[`demo`,`attn`],
[`h`,`Why it was a breakthrough`],
[`ul`,[`Each word <b>reaches the words it needs directly</b> instead of passing meaning along a long chain. In GPT a word looks only at earlier words; in BERT it looks both ways.`,`Computation runs in <b>parallel</b> — which is why models could be made huge.`,`There are many attention layers: early ones capture grammar, later ones meaning and logic.`]],
[`tip`,`<b>The T</b> in GPT and BERT stands for Transformer.`]
],
task:`Switch the end of the sentence in the demo. Why does the very last word matter for understanding "it"?`,
ans:`Because the ending ("tired" or "too high") decides what "it" refers to: a cat can be tired, a table can be high. When the model reaches the last word, attention lets it "look back" at "it", "cat" and "table" and link them correctly. The demo shows links in both directions, as in reader models like BERT; GPT does the same but only backwards. Older models passed meaning along a chain from word to word and lost the beginning by the end of the sentence.`,
q:[
[`What does attention do?`,`Determines which words matter for understanding each word`,`Highlights keywords for a short answer`,`Tracks where the user is looking`,`Removes unnecessary words from the text`,`Every word looks at all the others.`],
[`When did the transformer architecture appear?`,`In 2017`,`In 2012`,`In 2020`,`In 1997`,`It started the era of large models.`],
[`Why could transformers be made huge?`,`Computation runs in parallel`,`They read text strictly one word at a time`,`They don't need much data`,`They keep all texts in memory`,`Parallelism made scaling possible.`]
]},
{t:`The context window: a model's memory`,
min:10,
key:`A model remembers only what fits in its context window. Whatever is outside the window doesn't exist for it.`,
body:[
[`p`,`A model has no memory in the human sense. Each time it receives the whole conversation and continues it. How much text it can take at once is set by the <b>context window</b>, measured in tokens.`],
[`demo`,`context`],
[`h`,`What follows from this`],
[`ul`,[`In a very long conversation early details can "drop out".`,`Even inside the window a model notices details in the middle of a long text less well.`,`Important conditions are best <b>repeated</b> or kept at the start, e.g. in project instructions.`,`A new conversation is a clean slate: the model doesn't remember the last one unless the product deliberately stores memory.`]],
[`h`,`How "memory" and documents work`],
[`p`,`When a chatbot "remembers" your preferences or answers from your files, the system simply <b>slips</b> the relevant text into the window before your question. The model isn't retrained.`],
[`tip`,`<b>In practice:</b> a complex task deserves a short, focused conversation. A long "about everything" thread lowers quality.`]
],
task:`You spent an hour discussing a business plan with a chatbot, and it started forgetting conditions from the start. What do you do?`,
ans:`1. Ask the model to summarise all key conditions and decisions briefly.
2. Check the summary and correct it.
3. Start a new conversation and paste the summary at the beginning — so what matters is inside the window.
4. Keep the conversation focused from then on, and store standing conditions in project instructions.`,
q:[
[`What is the context window?`,`How much text the model sees at once`,`Everything the model memorised in training`,`The time the model takes to answer`,`The number of messages in the chat`,`Measured in tokens.`],
[`Is the model retrained when it "remembers" your files?`,`No — the text is just slipped into the window`,`Yes — the model retrains on your files`,`Yes, but only for the session`,`Partly — it memorises key facts`,`The model doesn't change.`],
[`Where in a long text does a model notice details less well?`,`In the middle`,`At the start`,`At the end`,`Equally well everywhere`,`Put what matters first, or repeat it.`]
]},
{t:`How large models are trained`,
min:12,
key:`Three stages: pre-training (predict text), fine-tuning (be an assistant), learning from human ratings (be helpful, honest and safe).`,
body:[
[`h`,`1. Pre-training`],
[`p`,`The model reads an enormous amount of text and learns to predict the next token. This is the most expensive stage: thousands of specialised processors run for weeks. The result is a "base model": it knows a lot but simply continues any text rather than answering questions.`],
[`h`,`2. Fine-tuning`],
[`p`,`The model is shown example dialogues "question → good answer". It learns the assistant format: answer to the point, follow instructions.`],
[`h`,`3. Learning from ratings`],
[`p`,`People (and special rater models) compare answers: which is more helpful, more honest, safer. The model adjusts to produce answers that would be rated higher. Some companies also give the model <b>principles</b> it uses to check its own answers.`],
[`ex`,`Analogy`,`Pre-training is reading the whole library. Fine-tuning is an internship with an experienced consultant. Learning from ratings is getting client feedback and improving.`],
[`h`,`What a model doesn't do`],
[`ul`,[`It doesn't learn in real time from your conversation.`,`It doesn't know events after its data <b>cutoff date</b> unless given search.`,`It doesn't "understand" the world as a person does — but it isn't mere "autocomplete" either: useful internal representations have formed inside it.`]],
[`tip`,`<b>Bottom line:</b> a model's character and behaviour come from choices of data and human ratings. These are companies' decisions, and they are responsible for them.`]
],
task:`Why might a base model, asked "How do I make coffee?", output five similar questions instead of an answer?`,
ans:`Because a base model just continues text. Online, questions often come in lists (e.g. in FAQs), so the most likely continuation looks like another question. Answering is taught during fine-tuning with "question → answer" examples.`,
q:[
[`What does a model learn during pre-training?`,`To predict the next token across a huge amount of text`,`Answering questions in a dialogue format`,`Following the user's instructions`,`Telling truth from fiction`,`It's the most expensive stage.`],
[`What does fine-tuning give?`,`The assistant format: answer to the point and follow instructions`,`Fresh knowledge of recent events`,`Faster answers to the same questions`,`A longer context window`,`From examples of good dialogues.`],
[`Does a model learn in real time from your conversation?`,`No`,`Yes, always`,`Yes, after a long chat`,`Yes, if you like the answer`,`Its weights don't change during a chat.`]
]},
{t:`Hallucinations: confidence ≠ knowledge`,
min:11,
key:`A model always produces smooth text — whether it knows the answer or is guessing. The tone doesn't show confidence. Check what matters.`,
body:[
[`p`,`A model is trained to produce a plausible continuation. If it doesn't know the answer, probabilities spread almost evenly across options — yet the text still comes out coherent and confident. That's how a <b>hallucination</b> is born: an invented quote, book, law or figure.`],
[`demo`,`halluc`],
[`h`,`Where hallucinations are more common`],
[`ul`,[`Rare facts: little-known people, places, local laws.`,`Exact figures, dates, links and quotes.`,`Questions with a false premise: "Why did Einstein win the Nobel Prize for relativity?" (it was actually for the photoelectric effect).`]],
[`h`,`How to protect yourself`],
[`ul`,[`Ask for sources — and open them.`,`Let the model say "I don't know": "if you're not sure, say so".`,`Give it documents so it answers from them, not "from memory".`,`Check what matters against the original source.`]],
[`tip`,`<b>Modern models</b> increasingly admit uncertainty and use search. But responsibility for checking stays with the human.`]
],
task:`A model named a book and author that "support" your point. Describe a 3-step check.`,
ans:`1. Find the book in a library or bookshop catalogue: does it exist, is it by that author?
2. Find the exact place (page, chapter) with that idea — the text itself, not the model's paraphrase.
3. If the book exists but the idea isn't in it, don't cite it; ask the model for other sources and check them the same way.`,
q:[
[`Why does a hallucination sound confident?`,`The model always writes smoothly, even when guessing`,`The model checked, but its source was wrong`,`The model deliberately hides its doubts`,`The model is confident only about known facts`,`Tone isn't knowledge.`],
[`Where are hallucinations usually more common?`,`Rare facts, exact figures and quotes`,`Greetings`,`Multiplication tables`,`Summarising your own text`,`The rarer the fact, the higher the risk.`],
[`What best reduces the risk of hallucinations?`,`Providing documents and checking sources`,`Lower the temperature to zero`,`Ask the model not to make things up`,`Ask twice and compare`,`Answers from documents + verification.`]
]},
{t:`Agents and the human at the centre`,
min:12,
key:`An agent is a model that plans, calls tools and checks results by itself. The more autonomy, the more important the human who owns the outcome.`,
body:[
[`p`,`A chatbot answers with text. An <b>agent</b> acts: searches the web, opens files, writes and runs code, fills in spreadsheets. It works in a loop: goal → plan → action → observation → check → again, until the task is done.`],
[`demo`,`agent`],
[`h`,`What makes an agent reliable`],
[`ul`,[`A <b>clear goal</b> and a "done" criterion.`,`<b>Limited permissions</b>: only the tools needed, dangerous actions only with human approval.`,`<b>Verification</b>: tests, a second source, a report with evidence.`,`A <b>human</b> who looks at the result and makes the decision.`]],
[`h`,`The whole course on one map`],
[`ul`,[`Text is cut into <b>tokens</b> → turned into <b>embeddings</b> → <b>attention</b> layers blend meanings → the model outputs probabilities for the <b>next token</b> → <b>temperature</b> controls the choice.`,`The model sees only its <b>context window</b>, is grown from data and human ratings, and can <b>hallucinate</b>.`,`An agent adds actions to this — and responsibility.`]],
[`tip`,`<b>Final thought:</b> understanding AI means neither fearing it nor worshipping it. It's a powerful tool that predicts continuations. Decisions, values and responsibility belong to people.`]
],
task:`You want an agent to gather your industry's news every morning and send you a digest. Describe the goal, permissions, checks and the human's role.`,
ans:`Goal: the 5–7 most important industry news items of the past day, 2 sentences each, with a source link.
Permissions: search and reading websites only; sending only to me; no posting or emailing anyone else.
Checks: every item has a link, is no older than a day, no duplicates; if there's only one doubtful source — flag it.
Human: I read the digest, open links for what matters, and decide myself what to do and what to share.`,
q:[
[`How does an agent differ from a chatbot?`,`It plans and acts by itself using tools`,`It answers faster and in more detail`,`It runs on a larger model`,`It remembers all past conversations`,`The loop: plan → act → check.`],
[`What makes an agent more reliable?`,`A clear goal, limited permissions, verification and a human`,`Full access, so nothing gets in the way`,`High temperature for flexibility`,`The largest model with no limits`,`Fewer permissions — less risk.`],
[`Who is responsible for an agent's outcome?`,`A human`,`The agent`,`The model's developer`,`The company that released the model`,`Decisions and responsibility belong to people.`]
]}
]};
