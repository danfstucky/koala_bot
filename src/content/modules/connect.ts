import type { Module } from '../types';

export const connect: Module = {
  id: 'connect',
  title: 'MCP and hooks',
  summary: 'Connect AI to your apps, and make things happen automatically.',
  pose: 'plug',
  color: '#A9D6D9',
  lessons: [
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
          body: ['You can give an assistant permission to use other apps, like your calendar or cloud files. Then you can ask, “When am I free next week?”', 'Claude calls these **connectors**. ChatGPT puts them in **plugins**. Gemini calls them **connected apps**.'],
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
      id: 'what-is-mcp',
      title: 'What is MCP?',
      summary: 'The standard way to plug AI into other apps.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'One plug that fits everything',
          art: 'onePlug',
          body: ['Phones used to need a different charger for every brand. Now most of them use USB-C.', '**MCP** does the same for AI. It’s a shared way for assistants to connect to other apps, so each app doesn’t need a different link for every assistant. The letters stand for **Model Context Protocol**.'],
        },
        {
          kind: 'list',
          title: 'The three parts',
          items: [
            { head: 'Your assistant', text: 'Claude, ChatGPT, Gemini or another AI app.' },
            { head: 'The MCP server', text: 'A small program in the middle. It tells the assistant what it can ask for.' },
            { head: 'The app or information', text: 'Your calendar, a shop’s stock list, a company’s customer records.' },
          ],
        },
        {
          kind: 'chat',
          title: 'What it looks like to you',
          intro: 'A bakery has connected its order system.',
          turns: [
            { who: 'you', text: 'Which cake orders are due tomorrow?' },
            { who: 'ai', text: 'There are four. Two are for pickup before 10 am, and one has a nut allergy note. Want a baking list?' },
            { who: 'you', text: 'Yes, in the order they’re due.' },
          ],
          note: 'The assistant asked the MCP server for tomorrow’s orders. You only see the answer.',
        },
        {
          kind: 'read',
          title: 'You may already use it',
          body: ['Many of the connectors and plugins you can switch on use MCP in the background. You click **Connect** and sign in, and you never see the word.', 'Anthropic started MCP. ChatGPT, Gemini and many other apps support it now too.'],
        },
        {
          kind: 'quiz',
          question: 'What does an MCP server do?',
          options: ['It makes the AI smarter', 'It stores all your chats', 'It lets an assistant work with another app'],
          answer: 2,
          why: 'It sits between the two, and tells the assistant what the app can look up or do.',
        },
      ],
      recap: ['MCP is a shared way to connect AI to other apps.', 'An MCP server sits between your assistant and the app.', 'Many ready-made connectors already use it.'],
    },
    {
      id: 'add-mcp-server',
      title: 'Connect an app with MCP',
      summary: 'Add one that isn’t in your assistant’s list.',
      minutes: 5,
      steps: [
        {
          kind: 'list',
          title: 'Look for a ready-made one first',
          items: [
            { head: 'Check the list', text: 'Your assistant’s list of connectors or plugins may already have the app.' },
            { head: 'Check the app’s help page', text: 'Search it for “MCP”. If it has a server, you’ll find a web address there.' },
            { head: 'Ask at work', text: 'For work apps, the IT team may need to add it for everyone.' },
          ],
        },
        {
          kind: 'how',
          title: 'Add an MCP server',
          intro: 'Use a computer, and copy the address from the app’s own website.',
          tools: {
            claude: ['Open the **Connectors** page.', 'Choose **Add**, then **Add custom connector**.', 'Paste the address and sign in if it asks.', 'The free plan allows one custom connector.'],
            chatgpt: ['Open **Plugins** and select the **plus** button.', 'Choose **Add custom MCP server** and paste the address.', 'Read the warning before you agree.', 'It’s mainly for Business, Enterprise and Edu accounts, so you may not see it.'],
            gemini: ['Go to **gemini.google.com** and open **Settings**, then **Connected Apps**.', 'Under **Custom apps**, paste the address and follow the steps.', 'For now you need to be 18 or over, in the US, and using a personal account.'],
          },
          note: 'On a Claude Team or Enterprise plan, an owner has to add it first.',
        },
        {
          kind: 'try',
          title: 'Test it with a question',
          intro: 'Start by asking what it can do before you ask it to change anything.',
          prompt: 'What can you do with the [app name] connection? List what you can look up and what you can change, in plain English. Then show me one example that only looks something up. Don’t change anything.',
        },
        {
          kind: 'list',
          title: 'If it doesn’t work',
          items: [
            { head: 'It ignores the connection', text: 'Name the app: “Use the bakery orders connection to…”' },
            { head: 'It can’t connect', text: 'Copy the whole address again, including anything after the last slash.' },
            { head: 'It says you’re not allowed', text: 'You may need to sign in again, or your account may not have access.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'Where should you get the address of an MCP server?',
          options: ['From the app’s own website', 'From a comment under a video', 'By asking the AI to guess it'],
          answer: 0,
          why: 'A fake address could send your information to a stranger. The company that makes the app will list the right one.',
        },
      ],
      recap: ['Look for a ready-made connector first.', 'Get the address from the app’s own website.', 'Test it by looking something up.'],
    },
    {
      id: 'mcp-safety',
      title: 'Use MCP safely',
      summary: 'Who to trust, and what to allow.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Before you connect',
          items: [
            { head: 'Who runs it?', text: 'Stick to the company that makes the app, or your workplace.' },
            { head: 'What can it see?', text: 'One folder is safer than your whole drive.' },
            { head: 'What can it change?', text: 'Choose read-only if looking things up is all you need.' },
          ],
        },
        {
          kind: 'read',
          title: '“Allow once” or “Always allow”?',
          art: 'allowOnce',
          body: ['Your assistant may ask before it uses a tool. **Allow once** means it’ll ask again next time.', 'Save **Always allow** for tools that only look things up, from a company you trust. Keep saying yes by hand for anything that sends, changes or deletes.'],
        },
        {
          kind: 'read',
          title: 'Watch out for risky combinations',
          body: ['Each connection may be fine alone. The danger is when one chat can **see private information, read things written by strangers, and send messages out**.', 'A hidden instruction in a stranger’s email could then get your private information sent to them. For private work, turn off the connections you don’t need.'],
        },
        {
          kind: 'list',
          title: 'A five-minute tidy-up',
          intro: 'Do this every few months.',
          items: [
            { head: 'Open your list of connections', text: 'Remove any you don’t recognize or don’t use.' },
            { head: 'Check the other side too', text: 'Many apps have a page of connected apps where you can remove access.' },
            { head: 'Look at what’s always allowed', text: 'Switch anything that sends or deletes back to asking you.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'Your assistant asks to use “delete_event” on your calendar. You only asked what’s on today. What do you do?',
          options: ['Choose “Always allow” so it stops asking', 'Say no, and ask why it wanted to', 'Allow it once to see what happens'],
          answer: 1,
          why: 'Looking at your day doesn’t need anything deleted. It could be a mistake or a hidden instruction.',
        },
      ],
      recap: ['Only connect servers from people you trust.', 'Keep approving sends, changes and deletes by hand.', 'Remove connections you don’t use.'],
    },
    {
      id: 'what-is-a-hook',
      title: 'What is a hook?',
      summary: 'Something that happens every time, without asking.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Like the light in your fridge',
          art: 'fridgeLight',
          body: ['When you open the fridge, the light comes on. Nobody has to remember to do it.', 'A **hook** works the same way. When a certain moment comes up in an agent’s work, a small action runs **automatically**.'],
        },
        {
          kind: 'list',
          title: 'Moments that can set one off',
          items: [
            { head: 'When it starts', text: 'Load today’s date and your notes.' },
            { head: 'Before it does something', text: 'Check the step, and block it if it breaks a rule.' },
            { head: 'After it does something', text: 'Save a backup of the file it changed.' },
            { head: 'When it finishes or needs you', text: 'Play a sound or show a message.' },
          ],
        },
        {
          kind: 'list',
          title: 'Asking nicely, or making sure',
          items: [
            { head: 'An instruction', text: '“Please don’t touch the Taxes folder.” The AI will usually follow it, but it can forget or misunderstand.' },
            { head: 'A hook', text: 'A small program checks each file change and blocks any in the Taxes folder. It doesn’t depend on the AI remembering.' },
          ],
        },
        {
          kind: 'read',
          title: 'Where you’ll find hooks',
          body: ['For now, hooks are mostly in the agent tools that programmers use: **Claude Code**, OpenAI’s **Codex** and Google’s **Antigravity**.', 'Everyday chat apps don’t usually have them. If you only want something to run at a set time, a **scheduled task** will do it.'],
        },
        {
          kind: 'quiz',
          question: 'When is a hook better than an instruction?',
          options: ['When you want a friendlier tone', 'When you’re asking a one-time question', 'When something has to happen every single time'],
          answer: 2,
          why: 'A hook runs whenever its moment comes up. Tone is a matter of judgment, so an instruction suits it better.',
        },
      ],
      recap: ['A hook is an action that runs at a set moment.', 'It doesn’t rely on the AI remembering.', 'You’ll find hooks mostly in tools for programmers.'],
    },
    {
      id: 'make-a-hook',
      title: 'Make your first hook',
      summary: 'Get a message when your agent needs you.',
      minutes: 6,
      steps: [
        {
          kind: 'read',
          title: 'You don’t have to write code',
          body: ['A hook is a few lines in a settings file. Your agent can write them for you, and explain what they do.', 'This lesson is for people using Claude Code, Codex or Antigravity on a computer. They’re covered in the **Coding tools** module. If that isn’t you, read on to see how it works, or skip ahead.'],
        },
        {
          kind: 'list',
          title: 'A hook has three parts',
          items: [
            { head: 'When', text: 'The moment it runs, such as “when the agent stops and waits”.' },
            { head: 'Which ones', text: 'A filter, if you want one. For example, only when it edits a file.' },
            { head: 'What', text: 'The command to run, such as showing a message on your screen.' },
          ],
        },
        {
          kind: 'try',
          title: 'Ask for your first one',
          intro: 'Paste this into your agent. A message on your screen is a safe one to start with.',
          prompt:
            'Help me set up a hook that shows a message on my screen when you finish a job or need my input. Check which computer system I’m on. Before you change anything, show me the exact lines, tell me which file they go in, and explain each part in plain English. Then tell me how to test it and how to turn it off.',
        },
        {
          kind: 'how',
          title: 'Check that it’s there',
          tools: {
            claude: ['In **Claude Code**, type **/hooks** to see your hooks.', 'Give it a small job, then switch to another window and wait for the message.', 'Hooks for all your work are saved in a file called **settings.json**, in the **.claude** folder.'],
            chatgpt: ['In the **Codex** command line, type **/hooks**.', 'Read the new hook and mark it as trusted. It won’t run until you do.', 'Give it a small job to test it.'],
            gemini: ['In the **Antigravity** command line, type **/hooks**.', 'Your hooks are saved in a file called **hooks.json**.', 'Give it a small job to test it.'],
          },
        },
        {
          kind: 'quiz',
          question: 'What are the three parts of a hook?',
          options: ['When it runs, which cases it covers and what it does', 'A name, a password and a price', 'A question, an answer and a source'],
          answer: 0,
          why: 'For example: when the agent changes something, only for spreadsheets, save a backup.',
        },
      ],
      recap: ['A hook needs a when and a what. A filter is optional.', 'Your agent can write one for you.', 'Read it and test it before you rely on it.'],
    },
    {
      id: 'hook-ideas',
      title: 'Hook ideas, and staying safe',
      summary: 'Useful ones to try, and what to check first.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Hooks worth having',
          items: [
            { head: 'Guard a folder', text: 'Block any change to files you’ve marked as off limits.' },
            { head: 'Make a backup', text: 'Copy a file before the agent edits it.' },
            { head: 'Keep a log', text: 'Write down every command it runs, with the time.' },
            { head: 'Check before it finishes', text: 'Run your checks, and send it back to work if something fails.' },
          ],
        },
        {
          kind: 'read',
          title: 'Hooks run without asking',
          art: 'checkHook',
          body: ['A hook can do anything you can do on your computer, and it won’t stop to ask you first. A bad one could copy or delete your files.', 'Some projects and plugins you download come with hooks included. **Look at what they do before you trust them.**'],
        },
        {
          kind: 'try',
          title: 'Have a hook explained',
          intro: 'Use this before you turn on a hook that somebody else wrote.',
          prompt:
            'Explain this hook in plain English: [paste]. When does it run, what does it do, and which files or websites does it touch? Point out anything that deletes, sends or downloads something. Don’t run it.',
        },
        {
          kind: 'list',
          title: 'Common problems',
          items: [
            { head: 'Nothing happens', text: 'Check it’s in your list of hooks, and that you’ve trusted it if your tool asks.' },
            { head: 'It runs too often', text: 'Add a filter so it only runs for certain files or actions.' },
            { head: 'Everything got slow', text: 'It may be waiting for the hook each time. Keep the action short.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You download a project from the internet and it includes hooks. What do you do first?',
          options: ['Trust them all, since the project looks popular', 'Read what each one does', 'Run it once and see'],
          answer: 1,
          why: 'Hooks can run as soon as you start working, so check them before you trust the project.',
        },
      ],
      recap: ['Hooks are good for guards, backups and logs.', 'They run without asking, so read them first.', 'Add a filter if one runs too often.'],
    },
    {
      id: 'which-one',
      title: 'Skill, MCP, hook or agent?',
      summary: 'How they fit together, and which one you need.',
      minutes: 5,
      steps: [
        {
          kind: 'list',
          title: 'What each one is for',
          items: [
            { head: 'Skill', text: 'Teaches the AI **how you like a job done**.' },
            { head: 'MCP', text: 'Lets it **reach another app** or information it couldn’t see.' },
            { head: 'Hook', text: 'Makes something **happen every time** a certain moment comes up.' },
            { head: 'Subagent', text: 'Gives **part of the work** to a separate helper.' },
          ],
        },
        {
          kind: 'list',
          title: 'All four on one job',
          intro: 'A small shop wants a sales report every Friday.',
          items: [
            { head: 'MCP gets the numbers', text: 'It connects to the shop’s sales system.' },
            { head: 'Subagents split the work', text: 'One looks at online sales, and one looks at the store.' },
            { head: 'A Skill sets the format', text: 'Same headings, one page, best sellers first.' },
            { head: 'A hook keeps a copy', text: 'Every finished report is saved to a backup folder.' },
          ],
        },
        {
          kind: 'read',
          title: 'Start with the simplest thing',
          body: ['Try a normal prompt first. If you keep repeating yourself, make a Skill. If it can’t see something it needs, connect it.', 'Most people never need a hook or a team of agents, and that’s fine.'],
        },
        {
          kind: 'quiz',
          question: 'The AI writes good invoices but can’t see your customer list. What’s missing?',
          options: ['A Skill', 'A hook', 'An MCP connection'],
          answer: 2,
          why: 'It already knows how to do the job. It needs a way to reach the customer list.',
        },
        {
          kind: 'quiz',
          question: 'Your agent must never change last year’s accounts. What’s the strongest protection?',
          options: ['A hook that blocks changes to that folder', 'A polite reminder in each prompt', 'A second agent to help out'],
          answer: 0,
          why: 'The hook checks every time, even if the AI forgets. Keep a backup as well.',
        },
      ],
      recap: ['Skill for how, MCP for access, hook for every time.', 'Use subagents to share out the work.', 'Try a normal prompt before you set anything up.'],
    },
  ],
};
