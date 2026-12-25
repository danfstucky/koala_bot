export type PromptGroup = 'Work' | 'Home' | 'Learning' | 'Writing';
export const PROMPT_GROUPS: PromptGroup[] = ['Work', 'Home', 'Learning', 'Writing'];

/** Ready-to-copy prompts. Parts in [brackets] are for the reader to replace. */
export const prompts: { id: string; group: PromptGroup; title: string; text: string }[] = [
  { id: 'thread', group: 'Work', title: 'Catch up on an email thread', text: 'Summarize this email thread: [paste]. Tell me what was decided, what is still open, and what is waiting on me. Five bullets at most.' },
  { id: 'notes', group: 'Work', title: 'Tidy up meeting notes', text: 'Turn these rough notes into decisions, actions (who and by when) and open questions: [paste]. If something is missing, write “not stated”. Don’t guess.' },
  { id: 'formula', group: 'Work', title: 'Get a spreadsheet formula', text: 'I use [Excel / Google Sheets]. Column A has [what], column B has [what], rows 2 to [number]. Write a formula that [result]. Explain it simply.' },
  { id: 'check-sheet', group: 'Work', title: 'Check a messy spreadsheet', text: 'Look over this spreadsheet. List duplicates, blanks, odd values and dates written in different ways. Don’t change anything yet. Suggest fixes in order of importance.' },
  { id: 'priorities', group: 'Work', title: 'Sort out a busy week', text: 'Here’s everything on my plate: [list]. Ask me up to three questions, then sort it into do today, do this week, and drop or delegate. Explain your top three.' },
  { id: 'raise', group: 'Work', title: 'Practice a hard conversation', text: 'Act as my manager. I want to practice asking for [a raise]. Stay realistic and respond to what I say, one message at a time. When I say “stop”, tell me what went well and what to improve.' },
  { id: 'agent-job', group: 'Work', title: 'Give an agent a job', text: 'Here’s the job: [describe it]. It’s finished when [result]. Only use [folder, files or apps]. Don’t delete, send or buy anything without asking me. Show me your plan first and wait for my OK. At the end, list what you did, what you skipped and what you weren’t sure about.' },
  { id: 'agent-team', group: 'Work', title: 'Compare options with several agents', text: 'Compare [options] for [purpose]. Use one subagent per option, and give each the same facts: [budget, dates, must-haves]. Each should report price, pros, cons and links. Have another subagent check the links. Finish with one table and a recommendation. Show me your plan before you start.' },
  { id: 'dinners', group: 'Home', title: 'Plan the week’s dinners', text: 'Plan five weeknight dinners for [who]. Avoid [foods]. [30] minutes each, budget [amount]. I already have [ingredients]. Add one shopping list grouped by store section.' },
  { id: 'letter', group: 'Home', title: 'Understand a confusing letter', text: 'Explain this letter in plain English: [paste, without private details]. What is it about, what must I do and by when, and what happens if I do nothing? Quote the exact line for any date or amount.' },
  { id: 'trip', group: 'Home', title: 'Plan a day out', text: 'Plan a relaxed day out within an hour of [town] for [who]. We like [interests]. Budget [amount]. Search the web for what is open, include links, and add a rainy-day backup.' },
  { id: 'fix', group: 'Home', title: 'Fix something at home', text: 'My [item] is [problem]. Ask me questions to narrow it down. Then give me the safest, simplest things to try first, and tell me when to call a professional.' },
  { id: 'compare', group: 'Home', title: 'Compare before you buy', text: 'Help me choose a [product] for [use] under [budget]. Ask what matters to me first. Then compare three current options in a table with links, and recommend one.' },
  { id: 'tutor', group: 'Learning', title: 'Get a patient tutor', text: 'Teach me [topic] as a complete beginner. One small idea at a time, with everyday examples. After each one, ask me a question and wait for my answer.' },
  { id: 'simple', group: 'Learning', title: 'Explain it simply', text: 'Explain [topic] in five short sentences, as if I have never heard of it. Compare it to something from daily life.' },
  { id: 'quiz', group: 'Learning', title: 'Quiz me', text: 'Quiz me on [topic]. One question at a time, starting easy. Tell me if I’m right, explain briefly, and make the next one a little harder.' },
  { id: 'language', group: 'Learning', title: 'Practice a language', text: 'Let’s practice [language]. I’m a [beginner]. Pretend we are [ordering in a café]. Use short sentences, and gently correct me after each reply.' },
  { id: 'voice', group: 'Writing', title: 'Write in my voice', text: 'Here are three things I wrote: [paste]. Match that style and write a [message] to [person] about [topic]. Under [100] words.' },
  { id: 'proof', group: 'Writing', title: 'Fix mistakes only', text: 'Fix spelling, grammar and punctuation only. Keep my wording and tone. List what you changed: [paste]' },
  { id: 'calm', group: 'Writing', title: 'Calm an angry draft', text: 'Rewrite this so it’s calm and clear. Keep my main point and what I’m asking for. Under 100 words: [paste]' },
  { id: 'decline', group: 'Writing', title: 'Say no kindly', text: 'Help me say no to [request] from [person]. Two or three warm sentences. No made-up excuses, and don’t leave it open.' },
  { id: 'complaint', group: 'Writing', title: 'Write a complaint', text: 'Write a firm, polite complaint to [company] about [problem]. The facts: [list]. I want [refund / repair / apology] by [date]. Under 150 words. Don’t add facts I didn’t give you.' },
];
