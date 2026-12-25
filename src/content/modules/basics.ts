import type { Module } from '../types';

export const basics: Module = {
  id: 'basics',
  title: 'AI basics',
  summary: 'What it is, your first conversation, and what it’s good at.',
  pose: 'wave',
  color: '#BFE0D4',
  lessons: [
    {
      id: 'what-is-ai',
      title: 'What AI actually is',
      summary: 'What the word means, with everyday examples.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'You already use AI',
          art: 'spamFilter',
          body: [
            'When your email hides spam, or your phone groups photos of the same person, that’s AI at work.',
            '**AI (artificial intelligence)** is software that learns patterns from examples, instead of following rules someone typed in one by one.',
          ],
        },
        {
          kind: 'read',
          title: 'What changed recently',
          art: 'creations',
          body: [
            'Older AI mostly sorted things: spam or not spam. Newer AI can **make** things: a letter, a recipe, a summary, a picture.',
            'This is called **generative AI**. You ask in everyday words and it answers in everyday words. That’s why so many people can use it now.',
          ],
        },
        {
          kind: 'list',
          title: 'What people mean by “an AI”',
          intro: 'Most of the time they mean an AI assistant: an app you chat with. This course uses three.',
          items: [
            { head: 'Claude', text: 'Made by Anthropic.' },
            { head: 'ChatGPT', text: 'Made by OpenAI.' },
            { head: 'Gemini', text: 'Made by Google.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'What makes AI different from ordinary software?',
          options: ['It’s always connected to a robot', 'It learns patterns from examples', 'It never makes mistakes'],
          answer: 1,
          why: 'Ordinary software follows rules people wrote. AI learns patterns from lots of examples. It can still be wrong, and you’ll learn how to spot that.',
        },
      ],
      recap: [
        'AI learns patterns from examples.',
        'Generative AI can write, summarize and create.',
        'Claude, ChatGPT and Gemini are AI assistants you chat with.',
      ],
    },
    {
      id: 'three-assistants',
      title: 'Claude, ChatGPT or Gemini?',
      summary: 'What each one is good for, and which to start with.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Any of them is fine to start with',
          art: 'threeDoors',
          body: [
            'All three can write, explain, summarize, plan and read files. What you learn on one works on the others.',
            'Start with one. You can always switch later.',
          ],
        },
        {
          kind: 'list',
          title: 'A simple way to choose',
          items: [
            { head: 'Gemini', text: 'Handy if you live in Gmail, Google Docs and Google Sheets, because it’s built into them on many plans.' },
            { head: 'ChatGPT', text: 'A popular all-rounder, with picture making and an add-in for Excel and Google Sheets.' },
            { head: 'Claude', text: 'A strong choice for writing, long documents and making your own Skills. Paid plans work inside Excel, Word, PowerPoint and Outlook.' },
          ],
        },
        {
          kind: 'list',
          title: 'Free or paid?',
          intro: 'All three have a free version. Start there.',
          items: [
            { head: 'Free', text: 'Plenty for learning and everyday questions. You may have to wait after heavy use.' },
            { head: 'Paid', text: 'More use each day, stronger models, and extra tools. Worth it once you keep hitting limits.' },
            { head: 'Through work', text: 'Your employer may already have one. Ask before you pay.' },
          ],
        },
        {
          kind: 'read',
          title: 'Two things before you sign up',
          body: [
            '**Check the age rules.** Claude is for people aged 18 and over. ChatGPT and Gemini allow teenagers, with extra rules that can depend on your country and account.',
            '**Get the real app.** Search results and app stores contain copycats. Check the maker’s name: Anthropic, OpenAI or Google. Or type the address yourself: claude.ai, chatgpt.com or gemini.google.com.',
          ],
        },
        {
          kind: 'quiz',
          question: 'You’re brand new to AI assistants. What’s a sensible first step?',
          options: ['Pay for all three', 'Use one free version for a week', 'Wait until you have read every review'],
          answer: 1,
          why: 'One free app is enough to build the habit. You’ll soon know if you need more.',
        },
      ],
      recap: [
        'The skills you learn work on all three.',
        'Start with one free version.',
        'Check the maker’s name before you install.',
      ],
    },
    {
      id: 'first-chat',
      title: 'Your first conversation',
      summary: 'Open an assistant and ask it something.',
      minutes: 4,
      steps: [
        {
          kind: 'how',
          title: 'Open a new chat',
          tools: {
            claude: ['Open the Claude app, or go to **claude.ai**.', 'Sign in or create an account.', 'Tap the message box at the bottom.'],
            chatgpt: ['Open the ChatGPT app, or go to **chatgpt.com**.', 'Sign in or create an account.', 'Tap the message box.'],
            gemini: ['Open the Gemini app, or go to **gemini.google.com**.', 'Sign in with your Google account.', 'Tap the message box.'],
          },
        },
        {
          kind: 'read',
          title: 'Write like you talk',
          art: 'casualText',
          body: [
            'You can type the way you’d text a friend. Spelling mistakes are fine.',
            'You can’t break it. If you don’t like an answer, ask again.',
          ],
        },
        {
          kind: 'chat',
          title: 'It’s a conversation',
          intro: 'You can reply to the answer, just like texting.',
          turns: [
            { who: 'you', text: 'What can I cook with eggs, spinach and leftover rice?' },
            { who: 'ai', text: 'Try egg fried rice with spinach. Fry the rice until hot, push it aside, scramble two eggs, then stir in the spinach until it wilts. About 10 minutes.' },
            { who: 'you', text: 'Nice. No soy sauce in the house though.' },
            { who: 'ai', text: 'No problem. Use salt, a squeeze of lemon and a little garlic instead.' },
          ],
          note: 'You didn’t have to repeat the ingredients. It remembers what was said in this chat.',
        },
        {
          kind: 'try',
          title: 'Your turn',
          intro: 'Copy this, paste it into your assistant, and swap in your own interests.',
          prompt:
            'I’m new to using AI. I enjoy gardening, cooking and old films. Suggest five simple things you could help me with this week. Keep each one to a single sentence.',
        },
        {
          kind: 'quiz',
          question: 'The answer is too long. What should you do?',
          options: ['Reply “Make that shorter”', 'Start again from the beginning', 'Give up on that question'],
          answer: 0,
          why: 'Just say so. “Shorter”, “simpler” and “more friendly” all work.',
        },
      ],
      recap: [
        'Write the way you talk.',
        'Reply to improve the answer.',
        'It remembers what was said in the same chat.',
      ],
    },
    {
      id: 'how-it-answers',
      title: 'How it comes up with answers',
      summary: 'Where its answers come from, and why they can be wrong.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Finish this sentence',
          art: 'nextWord',
          body: [
            '“Peanut butter and ___.”',
            'You probably thought “jelly”. You didn’t look it up. You have heard it so often that the next word felt obvious.',
          ],
        },
        {
          kind: 'read',
          title: 'AI does this at a huge scale',
          art: 'wordByWord',
          body: [
            'An AI assistant has learned from an enormous amount of text. When you ask something, it builds an answer a small piece at a time, choosing what is likely to come next.',
            'The engine that does this is called a **large language model**, or **LLM**.',
          ],
        },
        {
          kind: 'read',
          title: 'Why this matters to you',
          body: [
            'It is **not** looking your answer up in a book of facts, unless it searches the web or reads a file you gave it.',
            'That’s why it writes so well, and also why it can state a wrong fact as if it were true.',
          ],
        },
        {
          kind: 'list',
          title: 'Three things that follow',
          items: [
            { head: 'Ask twice, get two answers', text: 'The wording changes each time. That’s normal.' },
            { head: 'Details help', text: 'The more you tell it, the better it can work out what should come next.' },
            { head: 'Its knowledge has a date', text: 'It learned up to a certain point. For recent news, ask it to search the web.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You ask the same question twice and get slightly different answers. What does that mean?',
          options: ['It’s normal, because each answer is built fresh', 'The app is broken', 'Someone else is replying'],
          answer: 0,
          why: 'Each answer is written from scratch, so the wording varies. If the facts change between answers, that’s your cue to check them.',
        },
      ],
      recap: [
        'AI builds answers piece by piece from patterns.',
        'It’s great with language and can be wrong about facts.',
        'For anything recent, ask it to search the web.',
      ],
    },
    {
      id: 'good-and-bad',
      title: 'What it is good and bad at',
      summary: 'What to use it for, and when to be careful.',
      minutes: 3,
      steps: [
        {
          kind: 'list',
          title: 'Good jobs for AI',
          items: [
            { head: 'Start a blank page', text: 'First drafts of emails, letters, plans and posts.' },
            { head: 'Shrink something long', text: 'Get the main points of a ten-page document.' },
            { head: 'Explain something', text: 'As simply as you like, as many times as you like.' },
            { head: 'Think out loud', text: 'Ideas, options, pros and cons.' },
          ],
        },
        {
          kind: 'list',
          title: 'Be careful when…',
          items: [
            { head: 'Exact facts matter', text: 'Names, dates, prices, quotes and laws need checking.' },
            { head: 'It’s about right now', text: 'Opening hours or today’s news need a web search.' },
            { head: 'The stakes are high', text: 'Health, money and legal choices need a qualified person too.' },
            { head: 'It’s personal', text: 'It doesn’t know your family, your boss or your history unless you explain.' },
          ],
        },
        {
          kind: 'read',
          title: 'A helpful picture',
          art: 'newHelper',
          body: [
            'Think of a bright, fast, very willing helper on their first day.',
            'They have read a lot. They know nothing about **you**. They’ll do their best even with a vague request, and they may guess instead of saying “I’m not sure”.',
            'You’d give that person clear instructions and look over their work. Do the same with AI.',
          ],
        },
        {
          kind: 'quiz',
          question: 'Which job suits AI best with the least checking?',
          options: ['Deciding how much medicine to take', 'Quoting an exact law', 'Suggesting ten themes for a birthday party'],
          answer: 2,
          why: 'With ideas, there’s no wrong answer to catch you out. Medicine and law need a trusted source and a professional.',
        },
      ],
      recap: [
        'Great for drafts, summaries, explanations and ideas.',
        'Check facts, dates, prices and quotes.',
        'Treat it like a new helper: give clear instructions and check the work.',
      ],
    },
  ],
};
