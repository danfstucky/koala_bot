import type { Module } from '../types';

export const agents: Module = {
  id: 'agents',
  title: 'Tools and agents',
  summary: 'Let AI search, use your apps and take on whole jobs.',
  pose: 'clipboard',
  color: '#E6D5BC',
  lessons: [
    {
      id: 'what-are-tools',
      title: 'What are tools?',
      summary: 'How AI searches, calculates and makes files.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'More than words',
          art: 'toolbox',
          body: ['By itself, a chat assistant can only write text. It can’t look at today’s news or open your calendar.', 'A **tool** is something it can use to do more, like web search or a calculator. The AI decides when it needs one, uses it, and reads what comes back.'],
        },
        {
          kind: 'list',
          title: 'Tools you may have used already',
          items: [
            { head: 'Web search', text: 'Finds current information and links to it.' },
            { head: 'Running code', text: 'Writes a small program to do sums or go through a spreadsheet.' },
            { head: 'Making files', text: 'Creates a document, a spreadsheet or slides.' },
            { head: 'Making pictures', text: 'Hands your description to a picture maker.' },
            { head: 'Your apps', text: 'Looks in your calendar, email or files, if you connect them.' },
          ],
        },
        {
          kind: 'list',
          title: 'What happens when it uses one',
          intro: 'You ask: “Do I need an umbrella in Chicago today?”',
          items: [
            { head: 'It notices a gap', text: 'It can’t know today’s weather from its training.' },
            { head: 'It asks for a tool', text: 'It sends a search for “Chicago weather today”.' },
            { head: 'The tool answers', text: 'The search sends back a forecast.' },
            { head: 'It answers you', text: '“Yes, rain is likely after 3 pm”, with a link.' },
          ],
        },
        {
          kind: 'read',
          title: 'Why it matters',
          body: ['The same question can get a guess or a checked answer, depending on whether a tool was used. For news, prices, opening hours and sums, you want the tool.', 'Tools are also what turn a chat assistant into an **agent**. The next few lessons build on this.'],
        },
        {
          kind: 'quiz',
          question: 'You ask for today’s exchange rate, and the AI answers without searching. What should you think?',
          options: ['It may be out of date, so ask it to search', 'It must be right, since it answered quickly', 'It has a secret source'],
          answer: 0,
          why: 'Without a search, it’s relying on what it learned in training, and that could be many months old.',
        },
      ],
      recap: ['A tool lets AI do more than write text.', 'The AI picks a tool, uses it and reads the result.', 'For current facts and sums, you want it to use one.'],
    },
    {
      id: 'using-tools',
      title: 'Get it to use the right tool',
      summary: 'Ask for a tool by name, and check that it was used.',
      minutes: 5,
      steps: [
        {
          kind: 'list',
          title: 'Just ask for it',
          intro: 'Assistants often choose a tool by themselves. Adding a few words makes sure of it.',
          items: [
            { head: 'Current facts', text: '“Search the web and include links.”' },
            { head: 'Sums and data', text: '“Use code to work this out, and show me the steps.”' },
            { head: 'Something to download', text: '“Give me this as an Excel file.”' },
            { head: 'Your own information', text: '“Look in my calendar for next week.”' },
          ],
        },
        {
          kind: 'how',
          title: 'Where to find the tools',
          tools: {
            claude: ['Click **+** by the message box to see what you can add, such as **Web search** or **Research**.', 'If there’s no web search switch, Claude searches when it helps. You can still ask it to.', 'To let it make files, look in **Settings**, then **Capabilities**.'],
            chatgpt: ['Click **+** in the message box and choose a tool, such as **Web search**.', 'You can also type **/** to see a list.', 'For a picture, just describe it.'],
            gemini: ['Click the **Add files** button below the message box.', 'Choose a tool, such as **Canvas** or **Deep Research**.', 'What you see depends on your plan and your device.'],
          },
          note: 'On a work account, your employer may have turned some tools off.',
        },
        {
          kind: 'read',
          title: 'Check that it used one',
          art: 'searchUsed',
          body: ['Look for a short line like **“Searched the web”**, or for links in the answer. You can often click it to see what the AI looked at.', 'If it isn’t there, ask, “Did you search for that, or is it from memory?” Then ask it to search.'],
        },
        {
          kind: 'list',
          title: 'When a tool goes wrong',
          items: [
            { head: 'It found a poor source', text: '“Use official websites only.”' },
            { head: 'It misread the page', text: 'Open the link and check the part you need.' },
            { head: 'It says it can’t', text: 'The tool may be off, or your plan may not include it.' },
            { head: 'It says it did something', text: 'Open the file or the calendar and see for yourself.' },
          ],
        },
        {
          kind: 'read',
          title: 'Looking and changing are different',
          body: ['A web search can’t do much harm. A tool that **sends, buys, changes or deletes** can, so read what it’s about to do before you say yes.', 'If you won’t need a tool again, turn it off.'],
        },
        {
          kind: 'try',
          title: 'See the difference',
          intro: 'Pick something that changes often, like a ticket price or a local event.',
          prompt:
            'Answer this twice: [question about something current]. First answer from memory, without using any tools. Then search the web and answer again with links. Tell me what was different.',
        },
        {
          kind: 'quiz',
          question: 'You need the total of 400 expenses. What should you ask?',
          options: ['“Roughly what does this come to?”', '“Use code to add these up, and tell me how many rows you counted.”', '“Think hard about the total.”'],
          answer: 1,
          why: 'Code does sums reliably. The row count tells you if anything was missed.',
        },
      ],
      recap: ['Name the tool when it matters.', 'Look for links or a note that it searched.', 'Take care with tools that send, buy or delete.'],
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
            claude: ['**Claude Cowork** takes on multi-step jobs using files and apps you choose. It needs a paid plan.', 'On many accounts it’s part of normal chat now, so just describe the job.', 'If you see separate **Chat** and **Cowork** choices by the message box, choose **Cowork**.'],
            chatgpt: ['ChatGPT can take on multi-step jobs in a normal chat. On some accounts this is a separate **Work** tab.', 'It replaced “agent mode”.', 'What it can do depends on your plan.'],
            gemini: ['Click **Task** below the text box and describe the job.', 'You need a personal Google account, and to be 18 or over.', 'It isn’t available in the UK or most of Europe yet.'],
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
      id: 'how-agents-work',
      title: 'How an agent works through a job',
      summary: 'Plan, act, check, and go round again.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'What “agentic AI” means',
          art: 'agentLoop',
          body: ['An agent works in a loop. It plans a step, does it, looks at what happened, and decides what to do next. It keeps going until the job is done or it needs you.', 'AI that works this way is called **agentic AI**.'],
        },
        {
          kind: 'list',
          title: 'The loop in real life',
          intro: 'You ask: “Find three plumbers near me who can come on Saturday.”',
          items: [
            { head: 'Plan', text: 'It decides to search for local plumbers first.' },
            { head: 'Act', text: 'It searches, then opens a few websites.' },
            { head: 'Check', text: 'Two of them are closed on Saturdays, so it only has one so far.' },
            { head: 'Go again', text: 'It searches a wider area until it has three.' },
          ],
        },
        {
          kind: 'list',
          title: 'What an agent needs from you',
          items: [
            { head: 'A goal', text: 'What you want to have at the end.' },
            { head: 'Tools', text: 'The things it can use, like web search, your files or your calendar.' },
            { head: 'Permission', text: 'What it can do alone, and what it has to ask about.' },
          ],
        },
        {
          kind: 'read',
          title: 'Early mistakes can spread',
          body: ['If an agent misreads something in step two, everything after that is built on the mistake. The final result can still look neat and finished.', 'That’s why it helps to check in part-way through a long job.'],
        },
        {
          kind: 'list',
          title: 'Do you need an agent?',
          items: [
            { head: 'Use a normal chat', text: 'When you want one answer or one piece of writing.' },
            { head: 'Use an agent', text: 'When the job has several steps, or uses several files or websites.' },
            { head: 'Do it yourself', text: 'When a mistake would be serious and you couldn’t undo it.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'What does an agent do after it finishes a step?',
          options: ['It always stops and waits for you', 'It looks at the result and decides what to do next', 'It starts the whole job again'],
          answer: 1,
          why: 'Checking the result and choosing the next step is what makes it an agent.',
        },
      ],
      recap: ['Agents plan, act, check and repeat.', 'They need a goal, tools and permission.', 'Check in part-way through long jobs.'],
    },
    {
      id: 'supervise-agents',
      title: 'Keep an eye on an agent',
      summary: 'Approve the plan, set limits and check the result.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Ask to see the plan first',
          art: 'approvePlan',
          body: ['Before a bigger job, say: **“Show me your plan and wait for my OK.”**', 'It takes a minute to read, and it’s much easier to fix a plan than to undo an hour of work.'],
        },
        {
          kind: 'compare',
          title: 'Describe a job it can finish',
          weak: 'Sort out my photos.',
          better: 'In the folder “Photos copy”, put the pictures into one folder per year. Don’t delete or rename anything. If a photo has no date, put it in “Not sure”. When you’re done, tell me how many went in each folder.',
          why: 'It knows where to work, what to leave alone, what to do when it’s stuck and what to report back.',
        },
        {
          kind: 'list',
          title: 'What can it do alone?',
          items: [
            { head: 'Usually fine', text: 'Looking things up, reading files you chose, and writing drafts.' },
            { head: 'Fine on a copy', text: 'Moving, renaming and editing files.' },
            { head: 'Ask me every time', text: 'Sending, paying, booking, sharing and deleting.' },
          ],
        },
        {
          kind: 'list',
          title: 'When to press stop',
          intro: 'You can stop an agent at any time and tell it what to change.',
          items: [
            { head: 'It’s stuck', text: 'It keeps trying the same thing over and over.' },
            { head: 'It’s wandering', text: 'It’s opening files or sites that have nothing to do with the job.' },
            { head: 'It asks for a password', text: 'Never type one into the chat. If you trust the site, sign in on the page yourself.' },
          ],
        },
        {
          kind: 'read',
          title: 'Check the work before you use it',
          body: ['“All done!” doesn’t always mean it is. Ask **what it did, what it skipped and what it wasn’t sure about**.', 'Then check a few parts yourself. For a list of 30 receipts, compare five with the originals and check the total.'],
        },
        {
          kind: 'try',
          title: 'Give an agent a first job',
          intro: 'Use this with an agent that can see one folder. Make a copy of the folder first.',
          prompt:
            'Look through the folder I’ve shared and suggest a tidier way to organize it. Show me the plan first and wait for my OK. Don’t delete anything. When you’re done, list what you moved, what you left alone and anything you weren’t sure about.',
        },
        {
          kind: 'quiz',
          question: 'An agent says it has finished a 40-row expense sheet. What do you do next?',
          options: ['Check the total and a few rows against the receipts', 'Send it to your boss right away', 'Redo all 40 rows yourself'],
          answer: 0,
          why: 'A quick check of a few rows and the total catches most problems, and you still save time.',
        },
      ],
      recap: ['Ask for the plan before a big job.', 'Have it ask before it sends, pays or deletes.', 'Ask what it skipped, then check a few parts.'],
    },
    {
      id: 'scheduled-agents',
      title: 'Agents that run on a schedule',
      summary: 'Have a job done every morning or every Friday.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Set it once',
          art: 'nightShift',
          body: ['A **scheduled task** runs by itself at a time you choose. You might get a summary of your day at 7 every morning, or a price check every Friday.', 'Some assistants can also start when something happens, such as an email arriving. That’s called a **trigger**.'],
        },
        {
          kind: 'how',
          title: 'Set up a scheduled task',
          intro: 'Run the job once by hand first, so you know it works.',
          tools: {
            claude: ['In a chat, describe the job and say how often it should run. It needs a paid plan.', 'If Claude asks you to confirm, choose **Schedule**.', 'Open **Scheduled** in the sidebar to see or change your tasks. You can also add one there with **New task**.'],
            chatgpt: ['Ask in a chat: “Every weekday at 7, send me…”', 'Open **Scheduled** to see, pause or change your tasks.', 'On the free plan, you pick a part of the day, like morning, instead of an exact time.'],
            gemini: ['Click **Task** below the text box.', 'Describe the job and say when it should run.', 'Open **Scheduled** to manage it. Without a paid plan, tasks run once a day at most.'],
          },
          note: 'Gemini tasks need a personal Google account and aren’t available in some countries, including the UK and most of Europe.',
        },
        {
          kind: 'list',
          title: 'Good jobs for a schedule',
          items: [
            { head: 'Morning summary', text: 'Today’s calendar, the weather and anything due.' },
            { head: 'Watch for changes', text: 'Tell me if this flight drops below $300.' },
            { head: 'Weekly draft', text: 'Write a first draft of my Friday update from this week’s notes.' },
          ],
        },
        {
          kind: 'read',
          title: 'You won’t be watching',
          body: ['A scheduled job can run while you’re asleep, so keep it to **reading and drafting**. Have it leave messages as drafts for you to send.', 'Look at your list of scheduled tasks once a month and turn off the ones you’ve stopped reading.'],
        },
        {
          kind: 'quiz',
          question: 'Which job is safest to run while you sleep?',
          options: ['Reply to every new email', 'Pay any bill that arrives', 'Write a summary of new emails for you to read'],
          answer: 2,
          why: 'A summary doesn’t change or send anything, so a mistake is easy to spot and does no harm.',
        },
      ],
      recap: ['Run a job by hand before you schedule it.', 'Keep scheduled jobs to reading and drafting.', 'Turn off the ones you don’t use.'],
    },
    {
      id: 'several-agents',
      title: 'Several agents on one job',
      summary: 'What multi-agent means, and when it helps.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'A lead agent and its helpers',
          art: 'manyHelpers',
          body: ['On a bigger job, one agent can take the lead. It splits up the work, gives each part to a helper, and puts the results together for you.', 'The helpers are called **subagents**. The whole setup is called **multi-agent**.'],
        },
        {
          kind: 'list',
          title: 'Why use more than one?',
          items: [
            { head: 'It can be faster', text: 'Three helpers can look into three hotels at the same time.' },
            { head: 'Each one stays focused', text: 'A helper only sees its own part, so it doesn’t get lost in a very long chat.' },
            { head: 'You get a second look', text: 'One agent can check another’s work without having written it.' },
          ],
        },
        {
          kind: 'list',
          title: 'When one agent is better',
          items: [
            { head: 'The job is small', text: 'Splitting it up takes longer than doing it.' },
            { head: 'Each step needs the last one', text: 'Helpers would only be waiting for each other.' },
            { head: 'They’d all edit the same file', text: 'They can undo or overwrite each other’s changes.' },
          ],
        },
        {
          kind: 'read',
          title: 'More agents use more of your plan',
          body: ['Every helper does its own reading and writing, and it all counts toward your usage limit. Five helpers can use up your limit much faster than one.', 'Start with two or three, and add more only if it made a real difference.'],
        },
        {
          kind: 'read',
          title: 'Helpers don’t know what you know',
          body: ['A helper often starts without seeing your whole chat. If something matters, like your budget or a date, ask the lead agent to **pass it on to every helper**.'],
        },
        {
          kind: 'quiz',
          question: 'Which job is the best fit for several agents?',
          options: ['Fixing a typo in a letter', 'Comparing five phone plans from five companies', 'Following a recipe from start to finish'],
          answer: 1,
          why: 'Each phone plan can be looked up separately, then compared at the end.',
        },
      ],
      recap: ['A lead agent can hand out work to subagents.', 'It works best when the parts are separate.', 'More agents use up your limit faster.'],
    },
    {
      id: 'agent-workflows',
      title: 'Four multi-agent workflows',
      summary: 'Simple ways to organize a team of agents.',
      minutes: 6,
      steps: [
        {
          kind: 'read',
          title: 'What is a workflow?',
          body: ['A **workflow** is the plan for who does what, and in what order. You already use them with people: one person cooks while another sets the table.', 'These four cover most jobs, and you can combine them.'],
        },
        {
          kind: 'read',
          title: '1. Split it up',
          art: 'splitUp',
          body: ['Each agent takes a separate part, and they all work at the same time. The lead agent joins the results.', '**Example:** one agent looks up flights, one looks up hotels and one looks up things to do.'],
        },
        {
          kind: 'read',
          title: '2. Pass it along',
          art: 'passAlong',
          body: ['Each agent does one stage and hands its work to the next, like an assembly line.', '**Example:** the first pulls the main points from a long report, the second writes a newsletter from them, and the third shortens it for email.'],
        },
        {
          kind: 'read',
          title: '3. Make and check',
          art: 'makeCheck',
          body: ['One agent does the work. Another looks for mistakes and sends it back to be fixed.', '**Example:** one writes a job post, and the other checks it against your list of must-haves. Set a limit, such as two rounds, so it doesn’t go on forever.'],
        },
        {
          kind: 'read',
          title: '4. Compare a few tries',
          art: 'compareTries',
          body: ['Several agents do the same job separately. Then you, or another agent, pick the best one or combine them.', '**Example:** three agents each suggest a name and slogan for your bake sale, and you choose.'],
        },
        {
          kind: 'quiz',
          question: 'You want a safety notice written, then checked against the official rules. Which workflow fits?',
          options: ['Make and check', 'Split it up', 'Compare a few tries'],
          answer: 0,
          why: 'One agent writes the notice, and a second one checks it against the rules.',
        },
        {
          kind: 'quiz',
          question: 'You have 12 customer interviews to summarize. How would you start?',
          options: ['Pass one interview through 12 agents', 'Have 12 agents write the same summary', 'Split them up, then have one agent look for common themes'],
          answer: 2,
          why: 'Each interview can be read separately. The themes only show up once the summaries are together.',
        },
      ],
      recap: ['Split up parts that don’t depend on each other.', 'Pass work along when it has stages.', 'Use a checker when mistakes matter.', 'Compare a few tries when you want ideas.'],
    },
    {
      id: 'run-a-workflow',
      title: 'Run your own multi-agent workflow',
      summary: 'Plan it, start it and check what comes back.',
      minutes: 6,
      steps: [
        {
          kind: 'how',
          title: 'Where you can use several agents',
          tools: {
            claude: ['Use **Claude Cowork**, which needs a paid plan. On many accounts it’s part of normal chat now.', 'It splits up bigger jobs by itself. You can also ask: “Use a separate subagent for each part.”', '**Claude Code**, made for programming, has subagents too.'],
            chatgpt: ['Ask for it: “Use subagents to look into each option.” It usually won’t split a job unless you ask.', 'You’ll see what each one is doing in the chat.', 'It isn’t on every account.'],
            gemini: ['Google’s **Antigravity** app can run several agents. It’s made for people who build software.', 'In the Gemini app, you can run each part as its own **Task**, then ask for a comparison.'],
          },
          note: 'If you don’t have this feature, open a new chat for each part and paste the results into one last chat.',
        },
        {
          kind: 'list',
          title: 'Plan it in four lines',
          intro: 'Say you’re choosing a place for a 60-person family reunion.',
          items: [
            { head: 'The parts', text: 'One agent for each of three parks.' },
            { head: 'What each one needs to know', text: '60 people, July 12, under $500, wheelchair access.' },
            { head: 'What each one hands back', text: 'Price, parking, shade, rain plan and a link for each fact.' },
            { head: 'Who checks', text: 'One more agent opens the links and marks anything it can’t confirm.' },
          ],
        },
        {
          kind: 'read',
          title: 'Ask everyone for the same format',
          art: 'sameForm',
          body: ['If one helper sends a paragraph and another sends a table, they’re hard to compare. Give every helper **the same short list of questions** to answer.', 'Tell them to write “couldn’t find” when they don’t know, so gaps are easy to see.'],
        },
        {
          kind: 'try',
          title: 'Start your first one',
          intro: 'Fill in the blanks and use it with any assistant that has subagents.',
          prompt:
            'I need to choose between [option 1], [option 2] and [option 3] for [purpose]. Use one subagent per option, working at the same time. Give each of them these facts: [budget, dates, must-haves]. Each should report price, pros, cons and a link for every fact, and write “couldn’t find” if something is missing. Then use another subagent to check the links. Finish with one table and your recommendation. Show me your plan before you start.',
        },
        {
          kind: 'list',
          title: 'If it goes wrong',
          items: [
            { head: 'The results overlap', text: 'Give each agent a clearer part, and say what it should leave out.' },
            { head: 'The results disagree', text: 'Ask which sources each one used, then open them yourself.' },
            { head: 'It takes too long', text: 'Use fewer agents and set a limit, such as five sources each.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'Two of your agents report different prices for the same park. What do you do?',
          options: ['Use the lower price', 'Open the sources and see which one is current', 'Add more agents and take a vote'],
          answer: 1,
          why: 'More agents could repeat the same old web page. The source itself will settle it.',
        },
      ],
      recap: ['Give every agent the facts it needs.', 'Ask for the same format from each one.', 'Have one agent check, then look at the sources yourself.'],
    },
  ],
};
