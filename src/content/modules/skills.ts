import type { Module } from '../types';

export const skills: Module = {
  id: 'skills',
  title: 'Build your own Skills',
  summary: 'Save your instructions, and make AI part of your week.',
  pose: 'recipe',
  color: '#F9C9A4',
  lessons: [
    {
      id: 'what-is-a-skill',
      title: 'What is a Skill?',
      summary: 'What they are and how they work.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Tired of repeating yourself?',
          art: 'everyFriday',
          body: ['Say you write a weekly update. Every Friday you explain it again: keep it short, lead with wins, no jargon, end with next steps.', 'A **Skill** saves those instructions so the AI already knows them.'],
        },
        {
          kind: 'read',
          title: 'Think of a recipe card',
          art: 'recipeCard',
          body: ['A good cook can make many things. Hand them Grandma’s recipe card and they make **her** lasagna, the same way every time.', 'The AI is the cook. The Skill is the card.'],
        },
        {
          kind: 'list',
          title: 'What is on the card',
          items: [
            { head: 'A name', text: '“weekly-update”' },
            { head: 'When to use it', text: '“Use when I ask for my Friday team update.”' },
            { head: 'The steps', text: 'What to do, in order, and what good looks like.' },
            { head: 'Extras, if you want', text: 'A template, an example or a style guide.' },
          ],
        },
        {
          kind: 'read',
          title: 'You don’t have to write it',
          body: ['Tell the AI about the job in plain words, and **it can write the card for you**.', 'Your part is knowing what good looks like, and checking its work.'],
        },
        {
          kind: 'read',
          title: 'It knows when to use it',
          art: 'pickCard',
          body: ['The AI reads the “when to use it” line and can **pick the right Skill by itself**. Ask for your Friday update and it reaches for that card.', 'Claude, ChatGPT and Gemini all have Skills, although who can use them differs. More on that soon.'],
        },
        {
          kind: 'quiz',
          question: 'What is a Skill?',
          options: ['Saved instructions the AI can reuse for a job', 'A paid course', 'A smarter version of the AI'],
          answer: 0,
          why: 'The AI itself doesn’t change. It gets a clear set of instructions to follow for one type of job.',
        },
      ],
      recap: ['A Skill is a recipe card for your AI.', 'It has a name, when to use it, and steps.', 'The AI can choose the right one by itself.'],
    },
    {
      id: 'when-to-use-skills',
      title: 'When should you make one?',
      summary: 'How to tell if a Skill is worth making.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Prompt, project or Skill?',
          art: 'whichFits',
          items: [
            { head: 'Prompt', text: 'A one-time request. Like asking a coworker a quick question.' },
            { head: 'Project', text: 'A folder for one ongoing thing, with its files and chats. Like a binder for your kitchen remodel.' },
            { head: 'Skill', text: 'A way of doing a job that you use in many places. Like a recipe card.' },
          ],
        },
        {
          kind: 'list',
          title: 'Make a Skill when…',
          items: [
            { head: 'You have done it three times', text: 'And you expect to do it again.' },
            { head: 'You keep typing the same instructions', text: 'Or pasting them from a note.' },
            { head: 'There’s a right way to do it', text: 'A format, a checklist, a house style.' },
          ],
        },
        {
          kind: 'list',
          title: 'Don’t bother when…',
          items: [
            { head: 'It’s a one-off', text: 'Just ask.' },
            { head: 'It’s different every time', text: 'There’s no recipe to write down.' },
            { head: 'The AI already does it well', text: 'You don’t need a card for boiling water.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You’re planning one wedding, with lots of files and chats. What fits best?',
          options: ['A Skill', 'A project', 'A single prompt'],
          answer: 1,
          why: 'It’s one ongoing thing with its own files, so a project keeps it together.',
        },
        {
          kind: 'quiz',
          question: 'You reply to customer reviews every day in the same style. What fits best?',
          options: ['A new prompt every day', 'A project for each review', 'A Skill'],
          answer: 2,
          why: 'You do the same job in the same style every day, so a Skill will save you time.',
        },
      ],
      recap: ['Prompt: once. Project: one ongoing thing. Skill: a repeatable job.', 'Done it three times? Consider a Skill.', 'One-offs don’t need one.'],
    },
    {
      id: 'plan-a-skill',
      title: 'Plan your first Skill',
      summary: 'Answer five questions before you build it.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Start small',
          art: 'cafeReview',
          body: ['The best first Skill does **one** job you know well. You’ll be able to tell right away if it did it properly.', 'We will build one that replies to customer reviews for a small café.'],
        },
        {
          kind: 'list',
          title: 'Five questions',
          intro: 'Just think these through. The AI will do the writing.',
          items: [
            { head: 'What is the job?', text: 'Reply to online reviews.' },
            { head: 'When should it be used?', text: 'When I paste a review and ask for a reply.' },
            { head: 'What are the steps?', text: 'Thank them, mention a detail, fix or invite, sign off.' },
            { head: 'What does good look like?', text: 'Under 60 words. Warm. One real example.' },
            { head: 'What must it never do?', text: 'Offer refunds, or argue.' },
          ],
        },
        {
          kind: 'read',
          title: 'What the AI will write for you',
          body: [
            '**Name:** review-replies',
            '**Use when:** I paste a customer review and want a public reply.',
            '**Steps:** 1. Thank them by first name. 2. Mention one detail from their review. 3. If they’re unhappy, say sorry once and invite them to email us. 4. Sign off “The Corner Café team”.',
            '**Rules:** Under 60 words. Never offer refunds. Never argue.',
          ],
        },
        {
          kind: 'compare',
          title: 'Get the “use when” line right',
          weak: 'Helps with customers.',
          better: 'Writes public replies to customer reviews. Use when I paste a review from Google or Yelp, or ask how to respond to one.',
          why: 'The AI uses this line to decide whether to open the card. Vague lines get skipped, or used at the wrong time.',
        },
        {
          kind: 'try',
          title: 'Let AI interview you',
          intro: 'Answer its questions and it writes the Skill for you.',
          prompt:
            'I want to make a Skill for a job I repeat: [describe it]. Interview me one question at a time to learn when to use it, the steps, what good looks like, and what to never do. Then write it up with a name, a clear “use when” description, steps and rules.',
        },
        {
          kind: 'quiz',
          question: 'Which is the best first Skill?',
          options: ['“Run my whole business”', '“Be creative”', '“Turn my notes into our standard weekly update”'],
          answer: 2,
          why: 'It’s one job, and you’ll know when it’s done right. The others are too broad to write steps for.',
        },
      ],
      recap: ['Keep each Skill to one job.', 'Be specific about when to use it and what it must never do.', 'Let the AI interview you and write it up.'],
    },
    {
      id: 'build-a-skill',
      title: 'Build it, step by step',
      summary: 'In Claude, ChatGPT or Gemini.',
      minutes: 6,
      steps: [
        {
          kind: 'list',
          title: 'Check you can use Skills',
          intro: 'This changes often, so look in your own app too.',
          items: [
            { head: 'Claude', text: 'Free and paid plans. It needs the code execution setting switched on.' },
            { head: 'ChatGPT', text: 'Officially for Business, Enterprise, Healthcare and Edu accounts. On personal plans you may see Skills only in some places.' },
            { head: 'Gemini', text: 'Skills replaced Gems on personal accounts in late 2026. Work and school accounts are moving in 2027.' },
          ],
        },
        {
          kind: 'how',
          title: 'The easy way: ask for it',
          intro: 'You describe the job and the AI writes the Skill. It’s easiest on a computer.',
          tools: {
            claude: ['Open **Settings** and make sure **code execution** is on.', 'Start a chat: “Help me create a Skill for replying to customer reviews.”', 'Answer its questions and share an example.', 'Save the finished Skill, then find it under **Customize**, then **Skills**.'],
            chatgpt: ['Open the **Skills** page and choose **Create with chat**, or just ask in a chat.', 'Describe the job and share an example.', 'Review what it wrote and save it.', '**No Skills on your plan?** Make a **Project** and paste your steps into its instructions. It does a similar job.'],
            gemini: ['Go to **gemini.google.com** on a computer.', 'Ask: “Create a skill for replying to customer reviews.”', 'Or open **Skills** from the side menu and create one by hand.', 'Names use small letters and hyphens, like **review-replies**.'],
          },
        },
        {
          kind: 'how',
          title: 'Now use it',
          tools: {
            claude: ['Start a new chat and ask normally: “Reply to this review: …”', 'Claude opens the Skill when it fits.', 'If it doesn’t, name it: “Use my review-replies Skill.”'],
            chatgpt: ['Start a new chat and ask normally.', 'Or type **@** and pick your Skill from the list.'],
            gemini: ['Start a new chat.', 'Type **/** or **@**, then the name of your skill.', 'Add your request and send.'],
          },
        },
        {
          kind: 'read',
          title: 'What is a SKILL.md file?',
          art: 'textFile',
          body: ['You may see this name. It’s simply the recipe card saved as a plain text file. It has the name and description at the top, and the steps below.', 'You never have to touch it. It’s useful to know that Claude, ChatGPT and Gemini all use this kind of file, so a simple Skill can often move between them.'],
        },
        {
          kind: 'quiz',
          question: 'Your Skill never seems to get used. What should you fix first?',
          options: ['The name’s font', 'The “use when” description', 'Your internet connection'],
          answer: 1,
          why: 'The description is how the AI knows when to open it. Make it specific and mention words you’d really type.',
        },
      ],
      recap: ['Ask the AI to build the Skill with you.', 'Call it by name if it’s not used.', 'No Skills on your plan? A Project can do a similar job.'],
    },
    {
      id: 'improve-a-skill',
      title: 'Test it and make it better',
      summary: 'Try it out and fix what isn’t working.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Try three tests',
          items: [
            { head: 'A normal one', text: 'A happy, everyday review.' },
            { head: 'A hard one', text: 'An angry review, or one that says only “meh”.' },
            { head: 'One it should ignore', text: 'Ask for a dinner recipe. The Skill should stay out of it.' },
          ],
        },
        {
          kind: 'read',
          title: 'Change the Skill itself',
          art: 'editCard',
          body: ['If the reply is too formal, you could fix that one reply. Then you’ll fix it again tomorrow.', 'Instead say: **“Update the Skill so replies are more casual. Here’s an example I like.”** Now it’s fixed for good.'],
        },
        {
          kind: 'list',
          title: 'Common problems',
          items: [
            { head: 'It ignores a rule', text: 'Move the rule near the top and make it shorter.' },
            { head: 'Results vary too much', text: 'Add one great example.' },
            { head: 'It tries to do too much', text: 'Split it into two Skills.' },
          ],
        },
        {
          kind: 'try',
          title: 'Ask for a review',
          intro: 'Use this after a week with your Skill.',
          prompt: 'Look at my [name] Skill. Here are two results I liked and one I didn’t: [paste]. What should change in the Skill’s instructions so I get more like the first two? Show me the new version and explain each change in plain English.',
        },
        {
          kind: 'quiz',
          question: 'Your Skill’s replies are always a bit too long. What is the lasting fix?',
          options: ['Add “under 60 words” to the Skill', 'Shorten each reply yourself', 'Make a new Skill each time'],
          answer: 0,
          why: 'Every reply after that will follow the new limit.',
        },
      ],
      recap: ['Test a normal case, a hard case and one to ignore.', 'When something is off, change the Skill itself.', 'Add a good example if results vary.'],
    },
    {
      id: 'skill-ideas',
      title: 'Skill ideas, and staying safe',
      summary: 'Ideas to copy, and how to check other people’s Skills.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'For work',
          items: [
            { head: 'Meeting notes', text: 'Always into decisions, actions and questions.' },
            { head: 'House style', text: 'Checks writing against your company’s rules.' },
            { head: 'Monthly report', text: 'Same headings, same order, same charts.' },
            { head: 'Job posts', text: 'Your format and your benefits, no buzzwords.' },
          ],
        },
        {
          kind: 'list',
          title: 'For home',
          items: [
            { head: 'Meal planner', text: 'Knows allergies, budget and the picky eater.' },
            { head: 'Letter explainer', text: 'What is it, what do I do, by when?' },
            { head: 'Study coach', text: 'Quizzes you your way, one question at a time.' },
            { head: 'Club newsletter', text: 'Same friendly layout every month.' },
          ],
        },
        {
          kind: 'read',
          title: 'Be careful with other people’s Skills',
          art: 'checkCard',
          body: [
            'You can add Skills made by others. Some include small programs, and a bad one could try to misuse your files or information.',
            'Use Skills from the AI company itself, your workplace, or someone you trust. If you’re unsure, don’t turn it on.',
          ],
        },
        {
          kind: 'read',
          title: 'What to leave out of a Skill',
          body: ['Never put passwords, card numbers or private customer details in a Skill.', 'If you share it with your team, everyone can read what is inside.'],
        },
        {
          kind: 'quiz',
          question: 'A stranger online offers a “miracle money” Skill to download. What do you do?',
          options: ['Install it and see', 'Install it, but only on your phone', 'Skip it, and ask your AI to help you make your own'],
          answer: 2,
          why: 'Skills can contain instructions and code you can’t easily see. Making your own is safer and usually fits you better.',
        },
      ],
      recap: ['Good Skills are small and repeatable.', 'Only add Skills from people you trust.', 'Keep passwords and private data out.'],
    },
    {
      id: 'your-routine',
      title: 'Build your own AI routine',
      summary: 'A four-week plan to make it a habit.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Pick a few regular jobs',
          art: 'weeklyHabit',
          body: ['You don’t need to use AI for everything. Pick **two or three** jobs where it helps, and do them every week.'],
        },
        {
          kind: 'list',
          title: 'A gentle four-week plan',
          items: [
            { head: 'Week 1: Ask', text: 'One everyday question a day.' },
            { head: 'Week 2: Write', text: 'Use it for one email or message a day.' },
            { head: 'Week 3: Work', text: 'Give it one real document or spreadsheet.' },
            { head: 'Week 4: Save', text: 'Turn your best repeat job into a Skill.' },
          ],
        },
        {
          kind: 'read',
          title: 'Keep doing some things yourself',
          body: ['If something matters to you, like your writing, your judgment or a skill you’re learning, do the first attempt yourself. Then ask AI to improve it.', 'You’ll keep the skill, and you’ll be better at judging what the AI gives you.'],
        },
        {
          kind: 'try',
          title: 'Find your best uses',
          intro: 'A good one to repeat every few months.',
          prompt:
            'Help me find where AI would help me most. Ask me about a normal week, one question at a time, up to six questions. Then suggest three tasks to try, how much effort each takes to set up, and what I should keep doing myself.',
        },
        {
          kind: 'quiz',
          question: 'What is the best sign that you’re using AI well?',
          options: ['You use it for everything', 'It saves you time on things you can still check', 'You know every new feature'],
          answer: 1,
          why: 'If you can check the work, you’ll catch the mistakes.',
        },
      ],
      recap: ['Pick two or three regular jobs.', 'Do the things you care about yourself first.', 'You stay in charge.'],
    },
  ],
};
