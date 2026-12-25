import type { Module } from '../types';

export const spreadsheets: Module = {
  id: 'spreadsheets',
  title: 'Excel and Sheets',
  summary: 'Write formulas, clean up messy spreadsheets and find answers.',
  pose: 'sheet',
  color: '#D6E5A6',
  lessons: [
    {
      id: 'excel-formulas',
      title: 'Formulas in plain English',
      summary: 'Describe the result and let AI write the spreadsheet formula.',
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
          prompt: 'I use [Excel / Google Sheets]. Column A has [what’s in column A], column B has [what’s in column B], rows 2 to [number]. I want a formula that [result you want]. Explain it simply and tell me which cell to put it in.',
        },
        {
          kind: 'quiz',
          question: 'AI wrote you an Excel formula. How can you tell if it gives the right answer?',
          options: ['Test it on a few rows you can add up yourself', 'It didn’t show an error', 'The AI said it was correct'],
          answer: 0,
          why: 'A formula can run perfectly and still answer the wrong question. Check a small piece by hand.',
        },
      ],
      recap: ['Say the app, columns, rows and result.', 'Paste errors back in.', 'Test on a few rows by hand.'],
    },
    {
      id: 'excel-analysis',
      title: 'Clean up and find answers',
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
          question: 'AI looked at your spreadsheet and says sales rose 40%. Your gut says that’s too high. What should you do next?',
          options: ['Put it in the report', 'Ask it to redo the sum until it looks right', 'Ask which rows it used, and check the totals'],
          answer: 2,
          why: 'Your instinct is valuable. Often the cause is simple, like a duplicated month or a total counted twice.',
        },
      ],
      recap: ['Work on a copy.', 'Find problems before fixing them.', 'Ask to see the rows and formula.'],
    },
  ],
};
