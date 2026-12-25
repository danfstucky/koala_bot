import type { Module } from '../types';

export const further: Module = {
  id: 'further',
  title: 'More AI features',
  summary: 'Projects, memory, research, pictures and small apps.',
  pose: 'telescope',
  color: '#B4C4DE',
  lessons: [
    {
      id: 'projects',
      title: 'Keep things together with projects',
      summary: 'Save files and instructions on one subject.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'What a project does',
          art: 'projectFolder',
          body: ['A **project** holds your files, chats and instructions on one subject. Every new chat inside it starts already knowing the background.', 'Think of a job hunt, a house move, a course, or one client.'],
        },
        {
          kind: 'how',
          title: 'Set one up',
          tools: {
            claude: ['Open **Projects** from the menu and create one.', 'Give it a name and add **instructions**.', 'Upload the files it should know about.', 'The free plan includes a small number of projects.'],
            chatgpt: ['Choose **New project** from the side menu.', 'Give it a name and add **instructions**.', 'Add files, then start chats inside it.'],
            gemini: ['Try **Gemini Notebook** (you may know it as NotebookLM).', 'Create a notebook and add your documents or links.', 'Ask questions. Answers are based on your sources.'],
          },
        },
        {
          kind: 'list',
          title: 'Good instructions for a project',
          items: [
            { head: 'The goal', text: '“I’m looking for a part-time bookkeeping job.”' },
            { head: 'About me', text: '“20 years’ experience, returning after a break.”' },
            { head: 'How to help', text: '“Be direct. Keep answers short. Point out weak spots.”' },
          ],
        },
        {
          kind: 'quiz',
          question: 'Why use a project instead of separate chats?',
          options: ['It’s always more private', 'It gives shorter answers', 'You don’t have to explain the background each time'],
          answer: 2,
          why: 'The files and instructions are there every time you start a new chat in it.',
        },
      ],
      recap: ['One project for one ongoing subject.', 'Add a goal, some background and how to help.', 'Every chat inside starts informed.'],
    },
    {
      id: 'memory',
      title: 'What it remembers about you',
      summary: 'See it, change it or turn it off.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Memory between chats',
          art: 'memoryNotes',
          body: ['Many assistants can remember things from one chat to the next, like your job, your kids’ allergies or how long you like your answers.', 'This is called **memory**. It saves you repeating yourself, but it’s worth knowing what’s in there.'],
        },
        {
          kind: 'how',
          title: 'See or change what’s saved',
          intro: 'Names and places can differ a little between accounts.',
          tools: {
            claude: ['Open **Settings**, then **Your Claude**. In the older layout, choose **Memory**.', 'Read what’s saved, and edit or delete anything you like.', 'Turn memory off there if you don’t want it.'],
            chatgpt: ['Open **Settings**, then **Personalization**, then **Memory**.', 'Read what’s saved, and correct or delete anything you like.', 'Turn memory off there if you don’t want it.'],
            gemini: ['Open **Settings**, then **Personal Intelligence**.', 'Turn **Memory** on or off.', 'To remove something, delete the chat it came from too.'],
          },
        },
        {
          kind: 'list',
          title: 'Tell it what’s useful',
          intro: 'You can say “remember this” in a chat.',
          items: [
            { head: 'How you like answers', text: '“Remember that I like short answers with an example.”' },
            { head: 'Facts that don’t change much', text: '“Remember that I use Excel on a Mac.”' },
            { head: 'Updates', text: '“I’ve changed jobs. Forget the old one.”' },
          ],
        },
        {
          kind: 'read',
          title: 'When to leave memory out of it',
          body: ['If you share an account, other people may see answers shaped by your chats. Use a **temporary chat** for gifts, health questions and anything private. Claude calls it **incognito**.', 'Memory can also be out of date. If an answer makes a strange guess about you, check what’s saved.'],
        },
        {
          kind: 'quiz',
          question: 'It keeps suggesting recipes for a diet you gave up last year. What’s the lasting fix?',
          options: ['Update or delete that memory', 'Correct it in every new chat', 'Stop asking about food'],
          answer: 0,
          why: 'The old diet is probably saved. Once you change it, new chats will stop using it.',
        },
      ],
      recap: ['Memory carries facts from one chat to the next.', 'You can read, change and delete what’s saved.', 'Use a temporary chat for private things.'],
    },
    {
      id: 'deep-research',
      title: 'Let it do the research',
      summary: 'Get a longer report with links to its sources.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Search or research?',
          art: 'research',
          body: ['A **web search** checks a few pages for a quick fact.', '**Research** mode reads many pages, compares them and writes a report with links. It takes minutes instead of seconds.'],
        },
        {
          kind: 'how',
          title: 'Where to find it',
          tools: {
            claude: ['Start a new chat.', 'Open the **+** menu and choose **Research**. It needs a paid plan.', 'Web search is available on the free plan too.'],
            chatgpt: ['Start a new chat.', 'Open the **+** menu and choose **Deep research**.', 'How many you can run depends on your plan.'],
            gemini: ['Start a new chat.', 'Click **Add files** and choose **Deep Research**.', 'Look over its plan, then start.'],
          },
        },
        {
          kind: 'compare',
          title: 'Say what you need to decide',
          weak: 'Research electric cars.',
          better: 'Compare three electric cars under $40,000 for a driver with a bad back who does 20 miles a day. Cover comfort, range, running costs and reliability. Use recent sources. End with a recommendation and what would change your mind.',
          why: 'A clear question and clear limits give you something you can act on.',
        },
        {
          kind: 'list',
          title: 'Read it like an editor',
          items: [
            { head: 'Open the important links', text: 'Do they say what the report says?' },
            { head: 'Look at who wrote them', text: 'An official body, a news site or someone selling something?' },
            { head: 'Check the dates', text: 'Old prices and rules are easy to miss.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'A research report has 40 links. Is it reliable?',
          options: ['Not until you check the ones that matter', 'Yes, 40 is plenty', 'No, AI research is always wrong'],
          answer: 0,
          why: 'You still have to open the links to see if they back up the report.',
        },
      ],
      recap: ['Use web search for quick facts and research for bigger questions.', 'Give limits and ask for a recommendation.', 'Open the links that matter.'],
    },
    {
      id: 'images',
      title: 'Make pictures',
      summary: 'Describe a picture and have AI make it.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'What to describe',
          items: [
            { head: 'Subject', text: '“A golden retriever in a raincoat”' },
            { head: 'Setting', text: '“on a rainy city street at dusk”' },
            { head: 'Style', text: '“as a soft watercolor”' },
            { head: 'Use', text: '“for a birthday card, with space at the top for text”' },
          ],
        },
        {
          kind: 'how',
          title: 'Where to make them',
          tools: {
            claude: ['Claude is best at **diagrams, charts and simple graphics**.', 'Ask: “Draw a simple diagram of the water cycle.”', 'For photo-like pictures, use ChatGPT or Gemini.'],
            chatgpt: ['In a chat, ask: “Create an image of…”', 'Reply with changes: “Make the coat yellow.”', 'You can also add a photo and ask for edits.'],
            gemini: ['In a chat, ask: “Create an image of…”', 'Reply with changes: “Move the dog to the left.”', 'You can also add a photo and ask for edits.'],
          },
        },
        {
          kind: 'read',
          title: 'Be fair with pictures',
          art: 'labelPicture',
          body: ['Don’t make fake pictures of real people that could embarrass or mislead. In some cases it’s illegal.', 'Say when a picture is AI-made if someone could mistake it for real. For business use, check the assistant’s terms first.'],
        },
        {
          kind: 'try',
          title: 'Make a card',
          intro: 'Use this in ChatGPT or Gemini.',
          prompt: 'Create an image for a birthday card: a sleepy koala holding a single balloon, sitting in a gum tree at sunrise. Soft watercolor style, gentle greens and pinks, with empty space at the top for a message. No text.',
        },
        {
          kind: 'quiz',
          question: 'The picture is nearly right, but the sky is too dark. What do you do?',
          options: ['Reply “Same picture, brighter sky”', 'Start again with a new account', 'Accept it'],
          answer: 0,
          why: 'Pictures work like conversations too. Say what to keep and what to change.',
        },
      ],
      recap: ['Subject, setting, style, use.', 'Reply to adjust.', 'Never use pictures to mislead people.'],
    },
    {
      id: 'small-apps',
      title: 'Make a small app without coding',
      summary: 'Describe a simple tool and have AI build it.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Describe it and try it',
          art: 'smallApp',
          body: ['You can ask for a tip calculator, a chore chart or a quiz for your class, and get one you can click on. The AI writes the code for you.', 'You may hear this called **vibe coding**.'],
        },
        {
          kind: 'how',
          title: 'Where to make one',
          tools: {
            claude: ['In a chat, ask: “Make an interactive chore chart.”', 'It opens beside the chat as an **artifact**, on free and paid plans.', 'Ask for changes, then share it if you want to.'],
            chatgpt: ['Ask: “Build a site with a chore chart.”', 'This uses **ChatGPT Sites**, which needs a paid plan such as Plus.', 'Look at the preview and ask for changes. New sites are private until you share them.'],
            gemini: ['Start a new chat, click **Add files** and choose **Canvas**.', 'Ask: “Make an interactive chore chart.”', 'Try it in the panel and ask for changes.'],
          },
        },
        {
          kind: 'compare',
          title: 'Say who it’s for and what it does',
          weak: 'Make a chore app.',
          better: 'Make a chore chart for two kids, aged 7 and 10. Each has three chores a day with a big checkbox. Show a star when all three are done. Large text and bright colors, and it has to work on a tablet.',
          why: 'It knows who will use it, what they’ll tap and what happens next, so there’s less to fix.',
        },
        {
          kind: 'list',
          title: 'Fix it one thing at a time',
          items: [
            { head: 'Try it properly', text: 'Click every button, and type something silly in the boxes.' },
            { head: 'Say what you saw', text: '“I checked all three boxes and no star appeared.”' },
            { head: 'Change one thing', text: 'It’s easier to spot what broke.' },
          ],
        },
        {
          kind: 'read',
          title: 'Know when to get help',
          body: ['Small tools for home, school or a club are a great place to start. Keep private details out of anything you share with a link.', 'If it will take payments, store customer details or give medical advice, have a professional build it or check it. For bigger projects, see the **Coding tools** module.'],
        },
        {
          kind: 'quiz',
          question: 'Which is a good first app to make this way?',
          options: ['A shop that takes card payments', 'A calculator for splitting the dinner bill', 'A place to store patients’ records'],
          answer: 1,
          why: 'It’s small, easy to check and holds nothing private.',
        },
      ],
      recap: ['Say who it’s for and what it should do.', 'Test every button and fix one thing at a time.', 'Get a professional for payments or private data.'],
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
