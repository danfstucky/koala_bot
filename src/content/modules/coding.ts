import type { Module } from '../types';

export const coding: Module = {
  id: 'coding',
  title: 'Coding tools',
  summary: 'Small apps, Claude Code, Codex and Antigravity, even if you don’t code.',
  pose: 'code',
  color: '#C5D9B7',
  lessons: [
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
          body: ['Small tools for home, school or a club are a great place to start. Keep private details out of anything you share with a link.', 'If it will take payments, store customer details or give medical advice, have a professional build it or check it. The next lesson covers tools for bigger projects.'],
        },
        {
          kind: 'quiz',
          question: 'Which is a good first app to make with AI?',
          options: ['A shop that takes card payments', 'A calculator for splitting the dinner bill', 'A place to store patients’ records'],
          answer: 1,
          why: 'It’s small, easy to check and holds nothing private.',
        },
      ],
      recap: ['Say who it’s for and what it should do.', 'Test every button and fix one thing at a time.', 'Get a professional for payments or private data.'],
    },
    {
      id: 'what-are-coding-tools',
      title: 'What are Claude Code and Codex?',
      summary: 'AI that works on the files on your computer.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'From chatting to doing',
          art: 'codeAgent',
          body: ['In a normal chat, AI can write some code for you, but you have to copy it, save it and run it. A **coding tool** does all that itself.', 'You choose a folder on your computer and say what you want. It reads the files, changes them, runs the result and fixes what breaks.'],
        },
        {
          kind: 'how',
          title: 'The three main ones',
          tools: {
            claude: ['It’s called **Claude Code**, from Anthropic.', 'It’s in the **Code** tab of the Claude app on a computer.', 'You need a paid plan.'],
            chatgpt: ['It’s called **Codex**, from OpenAI.', 'Choose **Codex** in the ChatGPT app on a computer.', 'It’s included with every plan, even Free. Paid plans let you use it more.'],
            gemini: ['It’s called **Antigravity**, from Google.', 'It’s a separate app for your computer.', 'There’s a free plan with a weekly limit. Paid Google AI plans let you use it more.'],
          },
          note: 'All three also work in a terminal, the window where you type commands. You don’t need it to get started.',
        },
        {
          kind: 'list',
          title: 'Who uses them',
          items: [
            { head: 'Programmers', text: 'To build features, find bugs and understand code somebody else wrote.' },
            { head: 'People who don’t code', text: 'To make a small website, rename hundreds of files or automate a dull job.' },
            { head: 'Teams', text: 'To try out an idea quickly before they pay to have it built properly.' },
          ],
        },
        {
          kind: 'list',
          title: 'Do you need one?',
          items: [
            { head: 'A question or a draft', text: 'A normal chat is easier.' },
            { head: 'A small app or chart', text: 'Try it in a chat first. “Make a small app without coding” shows you how.' },
            { head: 'Lots of files, or an app that keeps growing', text: 'This is where a coding tool helps.' },
            { head: 'Office files and research', text: 'An agent like Claude Cowork, or ChatGPT on your computer, may suit you better.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'What can a coding tool do that a normal chat usually can’t?',
          options: ['Answer questions about history', 'Change the files in a folder on your computer and run them', 'Write a poem'],
          answer: 1,
          why: 'It works directly in your folder. That makes it more useful, and it’s also why you need to be more careful with it.',
        },
      ],
      recap: ['Coding tools work on real files in a folder you choose.', 'Claude Code, Codex and Antigravity are the main ones here.', 'For a quick question, use a normal chat.'],
    },
    {
      id: 'first-coding-task',
      title: 'Try your first coding task',
      summary: 'Install one, open a folder and make a web page.',
      minutes: 7,
      steps: [
        {
          kind: 'read',
          title: 'Make an empty folder first',
          art: 'projectFiles',
          body: ['You’ll need a computer for this. Make a new folder called “first project” with nothing in it.', 'That gives the tool a safe place to work. **Don’t choose your Documents folder or your whole computer.**'],
        },
        {
          kind: 'how',
          title: 'Open it in your tool',
          tools: {
            claude: ['Install the **Claude** app on your computer and sign in.', 'Click the **Code** tab.', 'Under the message box, choose **Local**, then open your folder.', 'Set the permission mode to **Manual**, so it asks before each change.'],
            chatgpt: ['Install the **ChatGPT** app on your computer and sign in.', 'Open your folder as a project.', 'Choose **Codex** from the menu that switches between ChatGPT and Codex.', 'Keep it on **Ask for approval**.'],
            gemini: ['Install **Google Antigravity** and sign in with your Google account.', 'Click **New Project**, then **Add Folder**, and choose your folder.', 'If it asks for a mode, choose **Local mode**.', 'Keep permissions on **Request Review**.'],
          },
          note: 'These apps change often. If a button has moved, ask the tool itself where to find it.',
        },
        {
          kind: 'try',
          title: 'Ask for a simple page',
          intro: 'A web page is a good first project because you can see the result right away.',
          prompt:
            'I’m not a programmer. In this folder, make a one-page website for [a neighborhood book club]. Include a title, the next meeting date, a list of three books and a big, readable font. Keep it to one file. Tell me your plan in plain English first. When it’s ready, tell me how to open it.',
        },
        {
          kind: 'list',
          title: 'What you’ll see',
          items: [
            { head: 'A plan', text: 'Read it and say “go ahead”, or ask for changes.' },
            { head: 'Requests for permission', text: 'It asks before it changes a file or runs a command. If one isn’t clear, ask “What does this do?”' },
            { head: 'The changes', text: 'New lines are usually green and removed lines are red. This view is called a **diff**.' },
          ],
        },
        {
          kind: 'read',
          title: 'Open it, then change something',
          body: ['Open the page in your browser. Then ask for one change, such as “Make the title green and add a photo at the top.”', 'Bigger projects work the same way. You ask for something, look at the result, and then ask for the next change.'],
        },
        {
          kind: 'quiz',
          question: 'Which folder should you use for your first project with a coding tool?',
          options: ['Your whole Documents folder', 'A new, empty folder', 'Your work’s shared drive'],
          answer: 1,
          why: 'There’s nothing in it to damage, and the tool won’t read files it doesn’t need.',
        },
      ],
      recap: ['Start in a new, empty folder.', 'Keep it asking before each change.', 'Ask, look at the result, then adjust.'],
    },
    {
      id: 'coding-tool-ideas',
      title: 'Useful jobs that aren’t really coding',
      summary: 'Rename files, combine lists and skip dull work.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'A helper for piles of files',
          art: 'renameFiles',
          body: ['You have 300 photos named IMG_4021 and so on. A coding tool can write a tiny program, called a **script**, that renames them all in seconds.', 'You don’t have to read the script. You do have to check what it did, so always work on a copy.'],
        },
        {
          kind: 'list',
          title: 'Jobs to try',
          items: [
            { head: 'Rename or sort', text: '“Name these invoices by date and supplier.”' },
            { head: 'Combine', text: '“Merge these 12 monthly spreadsheets into one and add a month column.”' },
            { head: 'Convert', text: '“Turn these Word files into PDFs.”' },
            { head: 'Pull out details', text: '“Make a list of every email address in these files.”' },
            { head: 'Compare', text: '“Which customers are in list A but missing from list B?”' },
          ],
        },
        {
          kind: 'compare',
          title: 'Tell it how to handle the odd ones',
          weak: 'Rename my invoices.',
          better: 'In the folder “invoices copy”, rename each PDF like this: 2026-03-14 Supplier Name. Use the invoice date inside the file. If you can’t find a date or supplier, leave the name alone and list it at the end. Show me the first five new names before you do the rest.',
          why: 'You’ll see five examples before it does 300, and nothing unclear gets a guessed name.',
        },
        {
          kind: 'read',
          title: 'Keep the ones you’ll use again',
          body: ['If you do the same job every month, ask it to **save the script and write short instructions** for running it. Next time you won’t need to explain the job again.', 'A saved script does the same steps every time. That makes it a good fit for work with numbers.'],
        },
        {
          kind: 'try',
          title: 'Tidy a pile of files',
          intro: 'Copy the folder first, then open the copy in your coding tool.',
          prompt:
            'This folder is a copy, so it’s safe to work on. I want to [rename / combine / convert / sort] these files like this: [describe the result]. I’m not a programmer, so explain your plan in plain English. Test it on five files and show me the result before you do the rest. Don’t delete anything. At the end, tell me how many files you changed and which ones you skipped.',
        },
        {
          kind: 'quiz',
          question: 'Your coding tool has combined 12 spreadsheets into one. What’s a quick way to check that nothing is missing?',
          options: ['See if the file opens', 'Compare the number of rows and a total with the originals', 'Ask if it’s happy with the result'],
          answer: 1,
          why: 'If the rows and totals match, nothing was lost or counted twice.',
        },
      ],
      recap: ['Coding tools are good at repetitive file jobs.', 'Work on a copy and test five files first.', 'Save the script if you’ll need it again.'],
    },
    {
      id: 'better-coding-requests',
      title: 'Get better results from a coding tool',
      summary: 'Small steps, clear problems and a file of instructions.',
      minutes: 6,
      steps: [
        {
          kind: 'list',
          title: 'Four habits that help',
          items: [
            { head: 'Ask for a plan', text: '“Don’t change anything yet. How would you do this?”' },
            { head: 'One thing at a time', text: 'Get the list working, then add the search box.' },
            { head: 'Say how to test it', text: '“It works if I can add a book, close the page and still see it.”' },
            { head: 'Start a new session', text: 'When you move on to a different job, so old details don’t get in the way.' },
          ],
        },
        {
          kind: 'compare',
          title: 'Report a problem clearly',
          weak: 'It’s broken. Fix it.',
          better: 'When I add a book and click Save, the page goes blank. I expected to see the book in the list. It worked yesterday, before we added the search box. Here’s a screenshot. Find the cause and explain it before you change anything.',
          why: 'It knows what you did, what happened and what changed. If you see an error message, paste the whole thing.',
        },
        {
          kind: 'read',
          title: 'Leave it a note',
          art: 'instructionFile',
          body: ['Each new session starts without knowing how you like things done. You can keep a plain text file of instructions in the folder, and the tool reads it every time.', 'The file is called **CLAUDE.md** for Claude Code. Codex and Antigravity use **AGENTS.md**.'],
        },
        {
          kind: 'try',
          title: 'Have it write the note',
          intro: 'Keep it under a page. Long instructions are easier to miss.',
          prompt:
            'Look through this project and write a short instructions file for yourself, using the file name your tool expects. Include what the project is, how to run it, how to check that it works, and these rules: explain things in plain English, ask before adding anything new, never delete files without asking. Show it to me before you save it.',
        },
        {
          kind: 'read',
          title: 'When it goes in circles',
          body: ['If the same fix fails twice, stop it. Say, **“List three possible causes and how we could test each one.”**', 'If that doesn’t work, go back to the last version that worked and try a smaller step.'],
        },
        {
          kind: 'quiz',
          question: 'Something in your project breaks. What’s the most useful thing to tell your coding tool?',
          options: ['What you did, what you expected and what happened', 'How urgent it is', 'The word “please” in capitals'],
          answer: 0,
          why: 'Those three things help it find the cause. Without them it has to guess.',
        },
      ],
      recap: ['Ask for a plan and work in small steps.', 'Say what you did, expected and saw.', 'Keep your rules in CLAUDE.md or AGENTS.md.'],
    },
    {
      id: 'coding-tool-safety',
      title: 'Use coding tools safely',
      summary: 'Permissions, save points and what to keep private.',
      minutes: 6,
      steps: [
        {
          kind: 'list',
          title: 'How much can it do alone?',
          intro: 'Each tool has a setting for this. The names differ, but the choices are similar.',
          items: [
            { head: 'Plan only', text: 'It looks around and suggests what to do. Good for a first look.' },
            { head: 'Ask me', text: 'It checks with you before it does anything risky. Start here.' },
            { head: 'Work alone', text: 'It asks you much less. Only use it when you have a backup.' },
            { head: 'No checks at all', text: 'Leave this one off. It’s meant for separate test computers.' },
          ],
        },
        {
          kind: 'read',
          title: 'Make save points',
          art: 'savePoints',
          body: ['Programmers use **Git**, which keeps a history of a project like save points in a game. If a change goes wrong, you can go back.', 'You can ask your tool to do it: “Set up Git here and save a version each time something works.” Keep a separate backup of anything important.'],
        },
        {
          kind: 'list',
          title: 'Keep these away from it',
          items: [
            { head: 'Passwords and keys', text: 'An **API key** is like a password for an app. Never put one in the chat or on a public page.' },
            { head: 'Your only copy', text: 'Of photos, accounts or anything else you’d miss.' },
            { head: 'Work code and data', text: 'Unless your employer has approved the tool.' },
            { head: 'Projects from strangers', text: 'Their files can contain hidden instructions for your tool. Open only ones you trust.' },
          ],
        },
        {
          kind: 'read',
          title: 'Before you put it online',
          body: ['Something that works on your computer may not be safe for the public. AI can leave a page open that should need a password, and you might not notice.', 'If it has logins, payments or other people’s details, **have an experienced developer check it first.** A page about a book club is fine.'],
        },
        {
          kind: 'try',
          title: 'Ask for a safety check',
          intro: 'This catches common mistakes. It doesn’t replace a developer.',
          prompt:
            'Review this project before I share it. Don’t change anything. Look for passwords or keys in the files, private information, pages anyone could open that they shouldn’t, and anything that could delete data. List what you find in plain English, most serious first, and tell me what a developer should check.',
        },
        {
          kind: 'quiz',
          question: 'Your coding tool asks to run a command you don’t understand. What should you do?',
          options: ['Approve it, since it probably knows best', 'Ask what it does and what could go wrong', 'Switch off the permission questions'],
          answer: 1,
          why: 'It can explain any command in plain English. If you’re still unsure, say no and ask for another way.',
        },
      ],
      recap: ['Keep it asking until you know the tool well.', 'Use save points and a separate backup.', 'Get a developer to check logins, payments and private data.'],
    },
  ],
};
