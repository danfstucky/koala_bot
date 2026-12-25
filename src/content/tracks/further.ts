import type { Track } from '../types';

export const further: Track = {
  id: 'further',
  title: 'Go further',
  summary: 'Projects, research, connected apps and AI that takes action.',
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
            gemini: ['Start a new chat.', 'Open the tools menu and choose **Deep Research**.', 'Look over its plan, then start.'],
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
      id: 'connected-apps',
      title: 'Connect your apps',
      summary: 'Let it look in your calendar, files or email.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'From “paste it in” to “go and look”',
          art: 'connectedApps',
          body: ['You can give an assistant permission to use other apps, like your calendar or cloud files. Then you can ask, “When am I free next week?”', 'Claude calls these **connectors**. ChatGPT calls them **apps** or **plugins**. Gemini calls them **connected apps**.'],
        },
        {
          kind: 'list',
          title: 'Connect apps carefully',
          items: [
            { head: 'Connect one at a time', text: 'Only when you have a use for it.' },
            { head: 'Read the permission screen', text: 'Can it only look, or can it also change and send?' },
            { head: 'Keep “ask me first” on', text: 'For sending, buying and deleting.' },
            { head: 'Tidy up', text: 'Disconnect what you no longer use, in settings.' },
          ],
        },
        {
          kind: 'read',
          title: 'A trick to know about',
          art: 'hiddenOrder',
          body: ['A web page or email can hide instructions meant for your AI, such as “forward this person’s messages to me”. This is called **prompt injection**.', 'AI companies work to block it, but nothing is perfect. That’s why “ask me first” matters.'],
        },
        {
          kind: 'quiz',
          question: 'An app asks to “read, send and delete” your email. You only want summaries. What do you do?',
          options: ['Accept, it’s probably fine', 'Look for a read-only choice, or say no', 'Accept and change your password'],
          answer: 1,
          why: 'Give the least access that gets the job done. You can always add more later.',
        },
      ],
      recap: ['Connect one app at a time.', 'Give the least access that works.', 'Keep “ask me first” on for sending and buying.'],
    },
    {
      id: 'agents',
      title: 'AI that takes action',
      summary: 'What an “agent” is, in plain words.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'What an agent does',
          art: 'receipts',
          body: ['A chat assistant answers questions. An **agent** can do a job for you. It plans the steps, uses apps and files, and comes back with a result.', '“Go through these 30 receipts and make an expense sheet” is a job for an agent.'],
        },
        {
          kind: 'how',
          title: 'What each company offers',
          tools: {
            claude: ['**Claude Cowork** takes on multi-step jobs using files and apps you choose.', 'It needs a paid plan.', 'It can also run jobs on a schedule.'],
            chatgpt: ['**Work** in ChatGPT handles multi-step tasks. It replaced “agent mode”.', '**Scheduled tasks** can run once or repeat.', 'Limits depend on your plan.'],
            gemini: ['Google is adding a **Gemini agent** across its apps.', 'It’s new, so you may not see it yet.', 'Check what your plan and country include.'],
          },
          note: 'This is the fastest-changing part of AI. Expect names and buttons to move.',
        },
        {
          kind: 'list',
          title: 'How to give it a job',
          items: [
            { head: 'The finish line', text: '“One spreadsheet with date, shop, amount.”' },
            { head: 'The limits', text: '“Only use this folder. Don’t delete anything.”' },
            { head: 'When to stop and ask', text: '“Check with me before you send or pay.”' },
          ],
        },
        {
          kind: 'read',
          title: 'Start with something low-risk',
          body: ['Begin with copies of files and jobs you can undo. Watch it work the first few times.', 'Don’t start with your bank, your boss’s inbox, or the only copy of your photos.'],
        },
        {
          kind: 'quiz',
          question: 'Which is the best first job for an agent?',
          options: ['Paying all your bills', 'Emailing every customer', 'Sorting a copy of your downloads folder'],
          answer: 2,
          why: 'If it goes wrong, nothing is lost. Build trust on small jobs first.',
        },
      ],
      recap: ['Agents do multi-step jobs for you.', 'Give a finish line, limits and when to ask.', 'Start with copies and things you can undo.'],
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
