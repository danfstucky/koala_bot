import type { Module } from '../types';

export const work: Module = {
  id: 'work',
  title: 'AI at work',
  summary: 'Copilot, email, meetings, reports and presentations.',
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
      id: 'workplace-ai',
      title: 'The AI your workplace gave you',
      summary: 'Microsoft Copilot, and what to check in any work assistant.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'You may not get to choose',
          art: 'workBadge',
          body: ['Lots of workplaces run on Microsoft 365, the family of Word, Excel, Outlook and Teams. If yours does, the AI you’re given may be **Microsoft Copilot**.', 'What you’ve learned so far works there too. Give it background, treat the first answer as a draft, and check the facts.'],
        },
        {
          kind: 'list',
          title: 'Which Copilot do you have?',
          intro: 'The names are confusing, and they changed in 2026. Your IT team can tell you which one is yours.',
          items: [
            { head: 'Copilot Chat', text: 'Comes with many work accounts. It knows the web, plus files you add and what you have open in Outlook or Teams.' },
            { head: 'Copilot with a paid license', text: 'Your employer pays extra. It can also search the work emails, meetings, chats and files you have access to.' },
            { head: 'Copilot on a personal account', text: 'For life at home. Keep work files out of it.' },
          ],
        },
        {
          kind: 'list',
          title: 'Find it, and check where you are',
          items: [
            { head: 'Open it', text: 'Use the Copilot app, go to **copilot.cloud.microsoft**, or look for its icon in Outlook or Teams.' },
            { head: 'Use your work account', text: 'Look for the word **Work** under your name.' },
            { head: 'Look for the green shield', text: 'It means your employer’s data protection is on.' },
            { head: 'Can’t find it?', text: 'Your workplace may have turned it off. Ask before you use something else.' },
          ],
        },
        {
          kind: 'read',
          title: 'What the shield does and doesn’t do',
          body: ['With the shield on, Microsoft says your chats aren’t used to train its AI models.', 'They **are** logged, and your employer may be able to look at them. Use your own account on your own device for anything personal, like health questions or a job search.'],
        },
        {
          kind: 'compare',
          title: 'Point it at your work',
          weak: 'Catch me up on the Henderson order.',
          better: 'Look through my emails and Teams chats from the last two weeks about the Henderson order. List what was agreed, what’s still open and who is waiting on me. Link to the message each one came from.',
          why: 'This one needs the paid license, because it searches your messages. With Copilot Chat, open the email or add the file first, then ask about that.',
        },
        {
          kind: 'list',
          title: 'Two checks before you use the answer',
          items: [
            { head: 'Did it use the right file?', text: 'It may pick last year’s version. Open the link and look at the date.' },
            { head: 'Can everyone see this?', text: 'It can use any work file you’re able to open, including private ones. Check who’ll read your answer before you share it.' },
          ],
        },
        {
          kind: 'list',
          title: 'If your workplace uses something else',
          intro: 'It might be Gemini in Gmail and Google Docs, a business version of ChatGPT or Claude, or a chatbot with your company’s name on it. Find out:',
          items: [
            { head: 'What can it see?', text: 'Only what you paste, or your files and email too?' },
            { head: 'What can I put in it?', text: 'Some tools are approved for customer data, and some aren’t.' },
            { head: 'Who can see my chats?', text: 'Assume your employer can until somebody tells you otherwise.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You want Copilot to summarize a work contract, but it’s signed in to your personal account. What do you do?',
          options: ['Carry on, since it’s the same Copilot', 'Switch to your work account first', 'Paste in half of the contract'],
          answer: 1,
          why: 'Your personal account doesn’t have your employer’s protections. Look for “Work” under your name and the green shield.',
        },
      ],
      recap: ['Sign in with your work account and look for the green shield.', 'Your employer may be able to see your chats.', 'Check which file it used, and who’ll see the answer.'],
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
          intro: 'Fill in the blanks, then paste the email where it says [paste]. Take out names you don’t need.',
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
          art: 'reportSteps',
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
