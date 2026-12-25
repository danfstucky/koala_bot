import type { Track } from '../types';

export const work: Track = {
  id: 'work',
  title: 'AI at work',
  summary: 'Email, Excel, meetings, documents and slides.',
  pose: 'laptop',
  color: '#D3CDEE',
  lessons: [
    {
      id: 'work-rules',
      title: 'Before you use AI at work',
      summary: 'Three questions that keep you out of trouble.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'Check your workplace’s rules',
          art: 'workRules',
          body: ['Many workplaces have rules about AI. Some provide an approved version, often with stronger privacy protections than a personal account.', 'Using a personal account for company files can break the rules even if you mean well.'],
        },
        {
          kind: 'list',
          title: 'Three questions for your manager or IT team',
          items: [
            { head: 'Which AI tools are approved?', text: 'And do I sign in with my work account?' },
            { head: 'What must never go in?', text: 'Customer data, contracts, unreleased plans.' },
            { head: 'Do I need to say when I used it?', text: 'Some teams and clients expect it.' },
          ],
        },
        {
          kind: 'read',
          title: 'You’re responsible for what you send',
          art: 'signature',
          body: ['If AI drafts a report and you send it, it’s your report. Read every line as if a new coworker wrote it.', 'A good rule: **never send something you couldn’t explain.**'],
        },
        {
          kind: 'list',
          title: 'Pick a first task',
          intro: 'Look for tasks that are:',
          items: [
            { head: 'Frequent', text: 'You do it every week.' },
            { head: 'Wordy or fiddly', text: 'Writing, sorting, reformatting.' },
            { head: 'Easy for you to check', text: 'You’ll know at a glance if it’s wrong.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'Your company has no AI policy that you know of. You want help with a customer list. What do you do?',
          options: ['Use your personal account just once', 'Ask before putting customer data into any AI', 'Upload it, then delete the chat'],
          answer: 1,
          why: 'Customer data belongs to the customers and the company. It only takes a minute to ask.',
        },
      ],
      recap: ['Use the tools your workplace approves.', 'Read everything before you send it.', 'Start with frequent, fiddly, easy-to-check tasks.'],
    },
    {
      id: 'email',
      title: 'Faster email',
      summary: 'Draft, reply, summarize and polish.',
      minutes: 5,
      steps: [
        {
          kind: 'compare',
          title: 'Include the facts',
          weak: 'Write an email about the delay.',
          better: 'Write an email to a client, Dana. Their order will arrive Thursday, not Monday, because of a supplier problem. Apologize once, offer free shipping on the next order. Under 100 words, warm and direct.',
          why: 'The AI can’t know about the delay or what you decided to offer, so you have to tell it.',
        },
        {
          kind: 'list',
          title: 'Four everyday email jobs',
          items: [
            { head: 'Catch up', text: '“Summarize this thread. What was decided, and what is waiting on me?”' },
            { head: 'Reply', text: '“Draft a reply. Yes to the meeting, no to the budget.”' },
            { head: 'Polish', text: '“Fix mistakes only. Keep my wording.”' },
            { head: 'Check tone', text: '“Could this come across as rude?”' },
          ],
        },
        {
          kind: 'how',
          title: 'Use AI inside your email',
          intro: 'Copying and pasting always works. These can save you that step.',
          tools: {
            claude: ['Paid plans can add **Claude for Outlook**.', 'At work, your IT team may need to switch it on.', 'Open an email, open Claude, and ask for a summary or a draft.', 'Read the draft, then send it yourself.'],
            chatgpt: ['Copy the email into a ChatGPT chat, without private details.', 'Ask for a summary or reply.', 'If your plan allows it, you can **connect your email** in settings so ChatGPT can find messages for you.'],
            gemini: ['In **Gmail**, look for the **Gemini** star button or **Help me write**.', 'You need a paid Google AI plan, or a work account that includes it.', 'Describe the email you want, then edit the draft before sending.'],
          },
          note: 'What you see depends on your plan, country and employer.',
        },
        {
          kind: 'try',
          title: 'Draft a reply',
          intro: 'Replace the brackets. Take out names you don’t need.',
          prompt:
            'Here’s an email I received: [paste]\n\nDraft a reply that:\n- says [your decision]\n- asks for [what you need]\n- stays under 100 words\nTone: friendly and professional. Don’t add promises, dates or prices I didn’t mention.',
        },
        {
          kind: 'read',
          title: 'Before you press send',
          art: 'beforeSend',
          body: ['Check four things: **names, numbers, dates and promises.** Mistakes there cause the most trouble.', 'Then read it aloud once. If you’d never say it, change it.'],
        },
        {
          kind: 'quiz',
          question: 'You only want your spelling fixed. What should you ask?',
          options: ['“Improve this email”', '“Rewrite this professionally”', '“Fix mistakes only. Keep my wording.”'],
          answer: 2,
          why: '“Improve” invites a full rewrite. Say exactly how much you want changed.',
        },
      ],
      recap: ['Tell the AI the facts and what you decided.', '“Fix mistakes only” protects your voice.', 'Check names, numbers, dates and promises.'],
    },
    {
      id: 'excel-formulas',
      title: 'Excel 1: Formulas in plain English',
      summary: 'Describe the result and let AI write the formula.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'You no longer need to memorize formulas',
          art: 'formula',
          body: ['A **formula** is an instruction in a cell, like =SUM(B2:B10), which adds up those cells.', 'Now you can describe the result you want and AI writes the instruction. This works for Excel and Google Sheets.'],
        },
        {
          kind: 'compare',
          title: 'Describe your columns',
          weak: 'Formula to add up sales.',
          better: 'In Excel, column A has the region, column B has the sale amount, rows 2 to 200. Write a formula that adds up sales for “West” only. Explain it in one sentence.',
          why: 'AI can’t see your sheet unless you share it. Column letters, row numbers and the app name let you paste the answer straight in.',
        },
        {
          kind: 'chat',
          title: 'What comes back',
          turns: [
            { who: 'you', text: 'Column A is region, column B is sale amount, rows 2 to 200. Add up sales for “West” only.' },
            { who: 'ai', text: '=SUMIF(A2:A200, "West", B2:B200)\n\nIt looks for “West” in column A and adds the matching amounts from column B.' },
            { who: 'you', text: 'It says #VALUE!' },
            { who: 'ai', text: 'That often means the ranges don’t match or a cell already holds an error. Check that both ranges end at row 200, and look for error messages in column B.' },
          ],
          note: 'When something breaks, paste the error back in. It’s the fastest fix.',
        },
        {
          kind: 'list',
          title: 'More things to ask for',
          items: [
            { head: 'Explain one you inherited', text: '“What does this formula do, step by step?”' },
            { head: 'Highlight things', text: '“How do I turn overdue dates red?”' },
            { head: 'Look things up', text: '“Find the price for this product code on my second sheet.”' },
          ],
        },
        {
          kind: 'try',
          title: 'Get a formula',
          intro: 'Fill in your own columns.',
          prompt: 'I use [Excel / Google Sheets]. Column A has [what], column B has [what], rows 2 to [number]. I want a formula that [result you want]. Explain it simply and tell me which cell to put it in.',
        },
        {
          kind: 'quiz',
          question: 'How do you know the formula is right?',
          options: ['Test it on a few rows you can add up yourself', 'It didn’t show an error', 'The AI said it was correct'],
          answer: 0,
          why: 'A formula can run perfectly and still answer the wrong question. Check a small piece by hand.',
        },
      ],
      recap: ['Say the app, columns, rows and result.', 'Paste errors back in.', 'Test on a few rows by hand.'],
    },
    {
      id: 'excel-analysis',
      title: 'Excel 2: Clean up and find answers',
      summary: 'Turn a messy sheet into something useful.',
      minutes: 6,
      steps: [
        {
          kind: 'read',
          title: 'Hand over the whole sheet',
          art: 'sheetCopy',
          body: ['All three assistants can read a spreadsheet you upload. You can also work with AI **inside** the spreadsheet using an add-in, a small extra you install.', '**Always make a copy of your file first.**'],
        },
        {
          kind: 'how',
          title: 'Use AI inside your spreadsheet',
          tools: {
            claude: ['Add **Claude for Excel** from Microsoft’s add-in store. It needs a paid Claude plan.', 'Open it from the Excel ribbon and sign in.', 'Ask about your sheet in plain English.', 'Review each change it makes.'],
            chatgpt: ['Add **ChatGPT for Excel** from Microsoft’s store, or the **Google Sheets** version from the Google Workspace Marketplace.', 'It’s offered on free and paid plans, with limits.', 'Open the side panel and describe what you want.'],
            gemini: ['In **Google Sheets**, click the **Gemini** button.', 'You need a paid Google AI plan, or a work account that includes it.', 'Ask for a formula, table, chart or summary.'],
          },
          note: 'On a work computer, your IT team may need to approve add-ins.',
        },
        {
          kind: 'list',
          title: 'Clean it',
          intro: 'Messy data gives messy answers, so start here.',
          items: [
            { head: 'Spot problems first', text: '“List duplicates, blanks and odd values. Don’t change anything yet.”' },
            { head: 'Make things match', text: '“Write every date the same way. Treat NY and New York as one.”' },
            { head: 'Split things up', text: '“Separate full names into first and last.”' },
          ],
        },
        {
          kind: 'list',
          title: 'Then question it',
          items: [
            { head: 'Find what changed', text: '“What are the three biggest changes since last month?”' },
            { head: 'Show it', text: '“Which chart shows this best? Make it.”' },
            { head: 'Show the working', text: '“Which rows and formula did you use?”' },
          ],
        },
        {
          kind: 'try',
          title: 'Practice safely',
          intro: 'No spreadsheet handy? Let the AI make a pretend one.',
          prompt:
            'Create a practice spreadsheet of 30 made-up café sales with date, item, quantity and price. Include a few realistic mistakes. Then teach me to clean it and find the best-selling item, one step at a time.',
        },
        {
          kind: 'quiz',
          question: 'AI says sales rose 40%. Your gut says that’s too high. What next?',
          options: ['Put it in the report', 'Ask it to redo the sum until it looks right', 'Ask which rows it used, and check the totals'],
          answer: 2,
          why: 'Your instinct is valuable. Often the cause is simple, like a duplicated month or a total counted twice.',
        },
      ],
      recap: ['Work on a copy.', 'Find problems before fixing them.', 'Ask to see the rows and formula.'],
    },
    {
      id: 'meetings',
      title: 'Meetings and notes',
      summary: 'Prepare beforehand and tidy up your notes after.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Before',
          items: [
            { head: 'Make an agenda', text: '“30 minutes, four people, one decision: which supplier.”' },
            { head: 'Get up to speed', text: '“Summarize this report and give me three smart questions.”' },
          ],
        },
        {
          kind: 'read',
          title: 'During',
          art: 'askToRecord',
          body: ['Some video meeting apps can write a transcript, which is a word-for-word record.', '**Ask everyone before you record.** In many places the law requires it, and it’s good manners everywhere.'],
        },
        {
          kind: 'try',
          title: 'After',
          intro: 'Rough notes are fine, even with typos.',
          prompt:
            'Here are my rough meeting notes: [paste]\n\nTurn them into:\n1. Decisions made\n2. Actions, with who and by when\n3. Open questions\nIf an owner or date is missing, write “not stated”. Don’t guess.',
        },
        {
          kind: 'read',
          title: 'Why “don’t guess” matters',
          art: 'notStated',
          body: ['Without it, AI may helpfully give a task to someone who never agreed to it.', '“Not stated” shows you exactly what to follow up on.'],
        },
        {
          kind: 'quiz',
          question: 'What must you do before recording a meeting?',
          options: ['Tell everyone and get their OK', 'Speak louder', 'Turn your camera off'],
          answer: 0,
          why: 'Recording without permission can be illegal, and it damages trust.',
        },
      ],
      recap: ['Ask for decisions, actions and open questions.', 'Say “don’t guess”.', 'Get permission before recording.'],
    },
    {
      id: 'documents',
      title: 'Reports and documents',
      summary: 'Plan and write a report one part at a time.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Write it in four steps',
          intro: 'Asking for a full report in one go gives you filler. Go step by step.',
          items: [
            { head: '1. Dump', text: 'Paste your rough thoughts and facts.' },
            { head: '2. Outline', text: '“Suggest headings. Don’t write it yet.”' },
            { head: '3. Draft', text: 'One section at a time.' },
            { head: '4. Challenge', text: '“Read this as a skeptical boss. What would you question?”' },
          ],
        },
        {
          kind: 'compare',
          title: 'Summaries with a purpose',
          weak: 'Summarize this report.',
          better: 'Summarize this report for a busy store manager. What changes for them, by when, and what will it cost? Five bullets, with page numbers.',
          why: 'A summary is only useful if it knows who is reading. Page numbers let you check it.',
        },
        {
          kind: 'read',
          title: 'Sounding human',
          body: ['AI drafts can be smooth and empty. Cut any sentence that would be true of every company on earth.', 'Then add what only you know: a real example, a real number, what happened last time.'],
        },
        {
          kind: 'try',
          title: 'Outline something real',
          intro: 'Works for proposals, reports, handbooks and job descriptions.',
          prompt: 'I need to write a [document] for [reader], so they will [what you want them to do]. Here are my rough notes: [paste]. Suggest an outline with one line per section. List any facts I still need to find. Don’t write the draft yet.',
        },
        {
          kind: 'quiz',
          question: 'What is the best way to get a strong report?',
          options: ['Ask for 20 pages at once', 'Agree on an outline, then draft section by section', 'Ask for more impressive words'],
          answer: 1,
          why: 'An outline is much quicker to fix than twenty finished pages.',
        },
      ],
      recap: ['Dump, outline, draft, challenge.', 'Say who the reader is.', 'Add what only you know.'],
    },
    {
      id: 'slides',
      title: 'Presentations',
      summary: 'Make slides and practice your talk.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Decide your main message first',
          art: 'mainMessage',
          body: ['Finish this sentence before you open anything: “After this talk, I want people to ___.”', 'Give the AI that sentence. Every slide should help it come true.'],
        },
        {
          kind: 'how',
          title: 'Making the slides',
          tools: {
            claude: ['Ask Claude to **create a PowerPoint file** from your outline.', 'Or use **Claude for PowerPoint** on a paid plan to work inside your own template.', 'Open the result and check every slide.'],
            chatgpt: ['Ask ChatGPT to **create a presentation** from your outline.', 'Or look for **ChatGPT for PowerPoint** in Microsoft’s add-in store.', 'Open the result and check every slide.'],
            gemini: ['In **Google Slides**, click the **Gemini** button.', 'Ask for a slide, an image or a summary.', 'You need a paid Google AI plan or a work account that includes it.'],
          },
        },
        {
          kind: 'list',
          title: 'Make them better',
          items: [
            { head: 'One idea per slide', text: '“Split any slide that has two ideas.”' },
            { head: 'Headlines that say something', text: '“Sales rose after the redesign”, not “Sales update”.' },
            { head: 'Speaker notes', text: '“Move the details into notes I can say aloud.”' },
          ],
        },
        {
          kind: 'try',
          title: 'Rehearse the hard questions',
          intro: 'Try this one by voice. It feels like the real thing.',
          prompt:
            'I’m presenting [topic] to [audience]. Here’s my outline: [paste]. Act as a tough but fair audience member. Ask me one hard question at a time, wait for my answer, then tell me how to make it stronger.',
        },
        {
          kind: 'quiz',
          question: 'Which slide headline is most useful?',
          options: ['“Overview”', '“Q3 Data”', '“Wait times fell by half after we added staff”'],
          answer: 2,
          why: 'It tells people the point even if they read nothing else.',
        },
      ],
      recap: ['Decide what people should do afterwards.', 'One idea per slide, with a headline that says it.', 'Rehearse with tough questions.'],
    },
  ],
};
