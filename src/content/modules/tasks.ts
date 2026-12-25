import type { Module } from '../types';

export const tasks: Module = {
  id: 'tasks',
  title: 'Common job tasks',
  summary: 'Customers, decisions, projects, how-to guides and more.',
  pose: 'briefcase',
  color: '#EBC7DC',
  lessons: [
    {
      id: 'where-ai-fits',
      title: 'Find where AI fits in your job',
      summary: 'Look at your week and pick the right tasks.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Start with your week',
          art: 'taskSort',
          body: ['It’s hard to answer “How could AI help with my job?” It’s easier to look at last week and list what you did.', 'Write down ten things, including the small ones. The best places to use AI are often dull jobs you’ve stopped noticing.'],
        },
        {
          kind: 'list',
          title: 'Sort the list into three',
          items: [
            { head: 'AI can draft it', text: 'Emails, summaries, plans, instructions, and lists that need sorting. You check the result.' },
            { head: 'AI can help you think', text: 'Decisions, problems and hard conversations. You do the deciding.' },
            { head: 'Keep it yourself', text: 'Anything that needs your hands, your relationships or your signature.' },
          ],
        },
        {
          kind: 'list',
          title: 'What this looks like',
          intro: 'Part of a week for someone who runs a small clinic’s front desk.',
          items: [
            { head: 'Reminder messages', text: 'AI drafts one good version to reuse.' },
            { head: 'Next month’s schedule', text: 'AI points out gaps and clashes. Names can be swapped for letters.' },
            { head: 'An upset patient', text: 'AI helps them practice what to say. They make the call.' },
            { head: 'Checking people in', text: 'They keep doing this themselves.' },
          ],
        },
        {
          kind: 'try',
          title: 'Let AI interview you',
          intro: 'Describe your job in general terms. You don’t need to name your employer or your customers.',
          prompt:
            'I work as a [job]. Help me find where AI could save me time. Ask me about a normal week, one question at a time, up to six questions. Then list my tasks in three groups: AI can draft it, AI can help me think, and I should keep doing it myself. Suggest the best one to try first and tell me how I’d check the result.',
        },
        {
          kind: 'read',
          title: 'Try one task for two weeks',
          body: ['Pick **one** task and use AI for it every time it comes up. Notice how long it takes, including the time you spend checking.', 'If it’s still slower after two weeks, drop it and try the next one on your list.'],
        },
        {
          kind: 'quiz',
          question: 'You’re choosing the first work task to try with AI. Which one is best to start with?',
          options: ['A yearly report you’ve never done before', 'A weekly update you know by heart', 'A decision about someone’s pay'],
          answer: 1,
          why: 'You’ll get to practice every week, and you’ll spot mistakes quickly because you know what it should say.',
        },
      ],
      recap: ['List what you really did last week.', 'Sort it into draft, think and keep.', 'Try one task for two weeks before adding more.'],
    },
    {
      id: 'ideas-by-job',
      title: 'Ideas for your kind of work',
      summary: 'Examples for shops, trades, offices, schools and more.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Look for the pattern',
          art: 'sameJobs',
          body: ['Find the kind of work closest to yours, and borrow from the others too. Most of these are the same few jobs with different details: **writing, sorting, planning, explaining and checking.**', 'Keep to your workplace’s rules on what you can share.'],
        },
        {
          kind: 'list',
          title: 'Working with the public',
          items: [
            { head: 'Shops and restaurants', text: 'Reply to reviews, write menu or product descriptions, plan staff schedules.' },
            { head: 'Customer service', text: 'Draft replies to common questions and turn long complaints into a short summary.' },
            { head: 'Sales', text: 'Prepare for a call, write a follow-up, practice answering objections.' },
            { head: 'Hotels and events', text: 'Write guest information, plan the running order, translate a welcome note.' },
          ],
        },
        {
          kind: 'list',
          title: 'Hands-on and care work',
          items: [
            { head: 'Trades and repairs', text: 'Turn a voice note into a quote or job report, and explain the work to a customer.' },
            { head: 'Health and care', text: 'Write general handouts in plain language. Keep patient details out unless your employer’s approved tool allows them.' },
            { head: 'Teaching', text: 'Make practice questions, or rewrite a text for a younger reading level.' },
            { head: 'Warehouse and driving', text: 'Write shift handovers, checklists and incident notes.' },
          ],
        },
        {
          kind: 'list',
          title: 'Office and management',
          items: [
            { head: 'Admin', text: 'Tidy lists, draft notices, turn a messy process into a checklist.' },
            { head: 'Managers', text: 'Prepare for one-on-ones, write job ads, summarize team updates.' },
            { head: 'Finance', text: 'Explain a change in the numbers and draft payment reminders.' },
            { head: 'Your own business', text: 'Write quotes, website text and social posts, and compare suppliers.' },
          ],
        },
        {
          kind: 'try',
          title: 'Get ideas for your job',
          intro: 'The last line keeps the list realistic.',
          prompt:
            'I’m a [job] at a [type of workplace]. Give me ten ways I could use an AI assistant this month. For each one, say what I’d give it, what I’d get back and how I’d check it. Leave out anything that needs special software, and mark any that involve private information.',
        },
        {
          kind: 'quiz',
          question: 'An electrician wants to save time on paperwork. Which is a good use of AI?',
          options: ['Turning a spoken note into a tidy job report to check', 'Deciding if the wiring is safe from a description', 'Signing the safety certificate'],
          answer: 0,
          why: 'The electrician knows what was done, so checking the report is quick. Safety decisions and signatures stay with them.',
        },
      ],
      recap: ['Most jobs share writing, sorting, planning, explaining and checking.', 'Borrow ideas from other kinds of work.', 'Safety decisions and signatures stay with you.'],
    },
    {
      id: 'job-background',
      title: 'Tell it about your job once',
      summary: 'Write a short page you can use again and again.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Why work answers sound generic',
          art: 'jobBrief',
          body: ['AI doesn’t know what your company does, who you deal with or how you like things done. Without that, you get an answer that could be for anybody.', 'A half-page **job brief** fixes this. You write it once and add it whenever you ask for help.'],
        },
        {
          kind: 'list',
          title: 'What to put in it',
          items: [
            { head: 'What you do', text: '“I manage bookings for a 12-room guesthouse.”' },
            { head: 'Who you write to', text: '“Mostly families and retired couples.”' },
            { head: 'How you sound', text: '“Friendly, short sentences, no jargon.”' },
            { head: 'Words you use', text: '“We say guests. The Annex is the building at the back.”' },
            { head: 'Your limits', text: '“Never promise a refund or an early check-in.”' },
          ],
        },
        {
          kind: 'compare',
          title: 'The difference it makes',
          weak: 'Write a reply to someone asking about parking.',
          better: '[Job brief] Write a reply to a guest asking about parking. We have six free spaces, first come, first served. The street outside is free after 6 pm.',
          why: 'The brief takes care of the tone and the limits, so you only have to add the facts for this message.',
        },
        {
          kind: 'try',
          title: 'Write your job brief',
          intro: 'Answer in rough notes. It’ll do the tidying up.',
          prompt:
            'Help me write a half-page brief about my job that I can give to an AI assistant. Ask me one question at a time about what I do, who I write to, how I like to sound, words we use and things I must never promise. Then write it in plain sentences, and leave out anything private.',
        },
        {
          kind: 'read',
          title: 'Where to keep it',
          body: ['Save it in a note and paste it in, or add it to a **project** so every chat there can see it. “Keep things together with projects” shows you how.', 'Read it again every few months. Old prices and old rules lead to wrong answers.'],
        },
        {
          kind: 'quiz',
          question: 'What should you leave out of a job brief?',
          options: ['The tone you like', 'Customer names and passwords', 'Special words your team uses'],
          answer: 1,
          why: 'You’ll use the brief a lot, so keep it to things you’d be comfortable sharing every time.',
        },
      ],
      recap: ['A half-page brief gives you less generic answers.', 'Include your limits as well as your tone.', 'Keep it in a project and update it.'],
    },
    {
      id: 'customer-replies',
      title: 'Reply to customers',
      summary: 'Common questions, complaints and reviews.',
      minutes: 6,
      steps: [
        {
          kind: 'read',
          title: 'Decide what you can offer first',
          art: 'customerReply',
          body: ['Do this before you ask for a reply. Could it be a refund? A new date? Just an apology?', 'If you don’t tell the AI, it may offer something generous on your behalf, and the customer will expect you to stick to it.'],
        },
        {
          kind: 'compare',
          title: 'Answer a complaint',
          weak: 'Reply to this angry customer.',
          better: 'Reply to this customer. Their table arrived scratched. We can swap it on Tuesday or refund $40, whichever they prefer. Apologize once, answer their question about the warranty (it’s two years), and don’t blame the driver. Under 120 words.',
          why: 'It has the problem, the offer, the answer to their question and one thing to avoid.',
        },
        {
          kind: 'list',
          title: 'What a good reply does',
          items: [
            { head: 'Shows you read it', text: 'Mention their actual problem in the first line.' },
            { head: 'Answers every question', text: '“Did I miss anything they asked?” is a good check.' },
            { head: 'Says what happens next', text: 'Who will do what, and by when.' },
          ],
        },
        {
          kind: 'try',
          title: 'Make a set of ready answers',
          intro: 'Good for questions you get every week. Take out names and order numbers first.',
          prompt:
            'Here are questions customers often ask us, with rough answers: [paste]. Write a short, friendly reply for each one. Put anything I need to fill in inside [brackets]. If my notes don’t answer a question, write “need to check” and don’t guess.',
        },
        {
          kind: 'read',
          title: 'Replying to public reviews',
          body: ['Thank them, deal with one point, and move the details to a private message. Don’t mention anything about the customer that they didn’t say themselves.', 'Vary your replies. Ten reviews in a row with the same polite answer look automatic. And never use AI to write fake reviews. It misleads people, and in many places it’s illegal.'],
        },
        {
          kind: 'quiz',
          question: 'AI’s draft reply offers the customer 20% off. You never mentioned a discount. What do you do?',
          options: ['Send it, since it sounds kind', 'Take it out, or check that you’re allowed to offer it', 'Change it to 10%'],
          answer: 1,
          why: 'A written offer can be hard to take back. Check every promise in a draft before you send it.',
        },
      ],
      recap: ['Decide what you can offer before you ask.', 'Check the draft for promises you didn’t make.', 'Save good answers to common questions.'],
    },
    {
      id: 'long-documents',
      title: 'Get answers from long documents',
      summary: 'Policies, contracts, manuals and reports.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Ask it about your question',
          art: 'longDocument',
          body: ['A summary of a 60-page document tells you what it’s about. Usually you need something narrower, like “How much notice do we have to give?”', 'Add the file, ask your question, and ask for the **page number and exact wording** so you can look it up.'],
        },
        {
          kind: 'list',
          title: 'Questions that work well',
          items: [
            { head: 'Find what affects you', text: '“What does this mean for a part-time driver?”' },
            { head: 'Pull out the dates', text: '“List every deadline and who it applies to, with page numbers.”' },
            { head: 'Compare two versions', text: '“What changed between these two? Quote the old and new wording.”' },
            { head: 'Look for gaps', text: '“What would a new employee still need to ask?”' },
          ],
        },
        {
          kind: 'try',
          title: 'Question a document',
          intro: 'Check that you’re allowed to share the file first.',
          prompt:
            'I’ve attached a document. I need to know: [your questions]. Answer using only this document. For each answer, give the page number and quote the sentence it came from. If the document doesn’t say, write “not in the document”.',
        },
        {
          kind: 'read',
          title: 'Look up the lines that matter',
          body: ['AI can skip a page, mix up two sections or miss an exception in a footnote. That’s more likely with very long files, scans and tables.', 'Open the page for any answer you plan to act on. If a file is huge, ask about one chapter at a time.'],
        },
        {
          kind: 'list',
          title: 'When to go to a person',
          items: [
            { head: 'Before you sign', text: 'Have a lawyer or your legal team read a contract.' },
            { head: 'When it’s about safety', text: 'Follow the official manual or ask the person responsible.' },
            { head: 'When the wording is unclear', text: 'Ask whoever wrote it what they meant.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'AI says a contract can be canceled with 30 days’ notice. What do you do before canceling?',
          options: ['Ask the AI if it’s sure', 'Cancel right away', 'Read that section yourself, and what comes around it'],
          answer: 2,
          why: 'There may be a condition nearby, such as a minimum term. Asking “are you sure?” doesn’t check the document.',
        },
      ],
      recap: ['Ask for the answer you need, with page numbers.', 'Let it say “not in the document”.', 'Read the original line before you act on it.'],
    },
    {
      id: 'compare-options',
      title: 'Compare options and decide',
      summary: 'Suppliers, quotes, software or two ways to do a job.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Say what matters first',
          art: 'weighUp',
          body: ['If you ask “Which is best?”, AI has to guess what best means. Tell it what you care about, and what matters **most**.', 'Do this before you look at the options. It’s easy to change your reasons once you have a favorite.'],
        },
        {
          kind: 'compare',
          title: 'Set up a fair comparison',
          weak: 'Which of these three cleaning companies is best?',
          better: 'Compare these three quotes for cleaning our office twice a week. Most important: they can start by March 1. Then total yearly cost, then what’s included. Make a table. Where a quote doesn’t say, write “ask them”. Then list the questions I should send to each one.',
          why: 'You get the same facts for each company, and you can see what’s missing.',
        },
        {
          kind: 'list',
          title: 'Check the comparison',
          items: [
            { head: 'Is it like for like?', text: 'One price may include tax or delivery and another may not.' },
            { head: 'Are the numbers right?', text: 'Compare each figure in the table with the original quote.' },
            { head: 'Is anything left out?', text: '“What else do people regret not asking about?”' },
          ],
        },
        {
          kind: 'try',
          title: 'Test your favorite',
          intro: 'Assistants tend to agree with you, so ask for the other side.',
          prompt:
            'I’m deciding between [options] and leaning toward [favorite], because [reasons]. Argue against my choice as strongly as you fairly can. What could go wrong, what am I assuming, and what would I need to find out to be sure? Don’t soften it to be polite.',
        },
        {
          kind: 'read',
          title: 'Write down why',
          body: ['Ask for a short note with the options, the reasons and what you decided. It’s useful when somebody asks about it six months later.', 'Don’t use “the AI suggested it” as the reason. You should be able to explain the choice yourself.'],
        },
        {
          kind: 'quiz',
          question: 'One quote looks much cheaper in the AI’s table. What do you check first?',
          options: ['If it covers the same things as the others', 'If the company has a nice website', 'If the AI can make the table shorter'],
          answer: 0,
          why: 'A low price often means something isn’t included. Check that you’re comparing the same job.',
        },
      ],
      recap: ['Decide what matters before you compare.', 'Mark missing facts as “ask them”.', 'Ask for the case against your favorite.'],
    },
    {
      id: 'plan-a-project',
      title: 'Plan a project',
      summary: 'Break a big job into steps, dates and owners.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Work back from the end',
          art: 'projectPlan',
          body: ['An office move, a new menu, a training day. Big jobs are easier when you start from the finish and work backwards.', 'Give AI the **end date** and what “done” looks like, and ask for the steps in between. It’s good at remembering the dull ones people forget.'],
        },
        {
          kind: 'list',
          title: 'What it needs to know',
          items: [
            { head: 'The finish', text: '“Open in the new shop on May 1.”' },
            { head: 'Who can help', text: '“Three of us, one only on weekends.”' },
            { head: 'What’s fixed', text: '“The budget is $4,000. We can’t close on Saturdays.”' },
            { head: 'What’s done already', text: '“The lease is signed.”' },
          ],
        },
        {
          kind: 'try',
          title: 'Make a first plan',
          intro: 'You can paste the table straight into a spreadsheet.',
          prompt:
            'Help me plan this project: [what and why]. It has to be finished by [date]. People: [who and how much time]. Budget: [amount]. Already done: [what’s done so far]. Ask me up to five questions first. Then make a table with step, owner, start, finish and what it depends on. Mark any dates you guessed, and list the three biggest risks.',
        },
        {
          kind: 'read',
          title: 'Fix the times with people who know',
          body: ['AI doesn’t know that your printer takes three weeks or that Sam is away in June. Its times are guesses, and they tend to be hopeful.', 'Show the plan to the people doing the work and ask, **“What’s missing, and what will take longer?”**'],
        },
        {
          kind: 'list',
          title: 'Use it while the project runs',
          items: [
            { head: 'Something slips', text: '“The paint is a week late. What else has to move?”' },
            { head: 'A weekly update', text: '“Turn these notes into done, next and stuck. Five lines.”' },
            { head: 'Looking back', text: '“Here’s what happened. What should we do differently next time?”' },
          ],
        },
        {
          kind: 'quiz',
          question: 'AI’s plan gives two days for a permit. What do you do?',
          options: ['Trust it, since the plan looks complete', 'Take the permit out of the plan', 'Ask the permit office how long it takes'],
          answer: 2,
          why: 'It guessed. For anything that depends on other people, get the real time from them.',
        },
      ],
      recap: ['Give it the finish, the people and the limits.', 'Its times are guesses, so check them.', 'Come back to the plan when things change.'],
    },
    {
      id: 'how-to-guides',
      title: 'Write how-to guides and checklists',
      summary: 'Get what you know out of your head and onto a page.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Talk it through',
          art: 'howToGuide',
          body: ['Many workplaces have a job that only one person knows how to do. If that’s you, writing it down makes your next vacation easier.', 'You don’t have to write it. **Say it out loud** while you do the job, then give AI the messy notes and ask for clear steps.'],
        },
        {
          kind: 'try',
          title: 'Turn notes into a guide',
          intro: 'Use voice typing for the notes if you can.',
          prompt:
            'Here’s how I do a job at work, in rough notes: [paste or dictate]. Turn it into a step-by-step guide for someone doing it for the first time. One action per step. Start with what they need before they begin. Add a “common problems” section using only what I said. If a step is unclear or missing, ask me about it before you write.',
        },
        {
          kind: 'list',
          title: 'Ask for the format you need',
          items: [
            { head: 'A checklist', text: 'For people who know the job and don’t want to miss a step.' },
            { head: 'A full guide', text: 'For someone new.' },
            { head: 'One page for the wall', text: '“Eight steps at most, large text, no long sentences.”' },
            { head: 'Another language', text: 'Have a fluent speaker check it, especially for safety.' },
          ],
        },
        {
          kind: 'read',
          title: 'Watch someone follow it',
          body: ['Give the guide to a person who’s never done the job, and stay quiet while they try. Every time they stop or ask something, there’s a gap to fix.', 'AI can add steps that sound normal but aren’t how your workplace does it, so read each one before you share it.'],
        },
        {
          kind: 'quiz',
          question: 'What’s the best test of a how-to guide?',
          options: ['It’s long and detailed', 'Someone new can follow it without help', 'The AI says it’s clear'],
          answer: 1,
          why: 'A new person will find the steps you forgot to mention because you do them without thinking.',
        },
      ],
      recap: ['Talk through the job and let AI tidy it up.', 'Choose a checklist or a full guide.', 'Test it on someone who’s never done it.'],
    },
    {
      id: 'sort-feedback',
      title: 'Make sense of lots of comments',
      summary: 'Surveys, reviews, support messages and suggestions.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Find what keeps coming up',
          art: 'sortComments',
          body: ['Reading 200 survey answers takes an afternoon, and the angriest ones stick in your mind. AI can group them by subject in a minute or two.', 'Remove names, emails and phone numbers before you paste anything.'],
        },
        {
          kind: 'try',
          title: 'Group the comments',
          intro: 'Real quotes let you check that a group makes sense.',
          prompt:
            'Here are comments from [customers / staff / a survey]: [paste]. Group them into no more than seven themes. For each theme, give a rough count, what people want, and two exact quotes. Put anything that doesn’t fit under “other”. List serious one-off problems separately, even if only one person mentioned them.',
        },
        {
          kind: 'list',
          title: 'Then ask more',
          items: [
            { head: 'What’s easy to fix?', text: '“Which of these could we sort out this month?”' },
            { head: 'Who said it?', text: '“Do new customers complain about different things?” The data has to include that.' },
            { head: 'What do they like?', text: '“What should we be careful not to change?”' },
          ],
        },
        {
          kind: 'read',
          title: 'Be careful with the counts',
          body: ['Chat assistants can miscount long lists. Say “about a third” unless you’ve checked, or have it **put a theme next to each comment in a spreadsheet** and count those with a formula.', 'Remember who’s missing too. People who are quietly happy often don’t leave a comment.'],
        },
        {
          kind: 'quiz',
          question: 'AI says “most customers” want longer hours. How do you check?',
          options: ['Ask for the comments behind it and count them', 'Ask for a more confident answer', 'Extend the hours and see'],
          answer: 0,
          why: 'It may turn out to be 12 people out of 200. Look at the comments before you spend money on it.',
        },
      ],
      recap: ['Ask for themes with exact quotes.', 'Have serious one-off problems listed separately.', 'Check the counts before you share them.'],
    },
    {
      id: 'second-pair-of-eyes',
      title: 'Check your work before it goes out',
      summary: 'Use AI to find what you’ve missed.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'A second pair of eyes',
          art: 'redPen',
          body: ['After an hour on a document, you stop seeing the mistakes. AI is often more useful for **checking your work** than for writing it.', 'Ask for a list of problems and make the fixes yourself. That way your wording stays yours.'],
        },
        {
          kind: 'list',
          title: 'Ask for one kind of check at a time',
          items: [
            { head: 'Does it add up?', text: '“Do any names, dates or totals disagree with each other?”' },
            { head: 'Is it complete?', text: '“Here’s what they asked for. Have I covered every point?”' },
            { head: 'Is it clear?', text: '“What would someone outside our team not understand?”' },
            { head: 'How will it land?', text: '“How might someone who disagrees with this read it?”' },
          ],
        },
        {
          kind: 'try',
          title: 'Check it against the request',
          intro: 'Useful for job applications, quotes, forms and reports.',
          prompt:
            'Here’s what was asked for: [paste]. Here’s my draft: [paste]. Go through each requirement and tell me: covered, partly covered or missing, with the line from my draft. Then list anything that contradicts itself. Don’t rewrite it.',
        },
        {
          kind: 'read',
          title: 'What it can’t check',
          body: ['If you wrote that the meeting is on the 14th and it’s really on the 15th, AI has no way of knowing. It can only compare what you give it.', 'It may also raise things that don’t matter. You can ignore those.'],
        },
        {
          kind: 'quiz',
          question: 'You typed the wrong price in a quote. When could AI catch it?',
          options: ['Always, it knows your prices', 'When you give it your price list to compare', 'When you ask it to try harder'],
          answer: 1,
          why: 'Give it something to check against, and ask it to point out every difference.',
        },
      ],
      recap: ['Ask for a list of problems and fix them yourself.', 'Do one kind of check at a time.', 'Give it something to compare your work with.'],
    },
    {
      id: 'hard-conversations',
      title: 'Prepare for a hard conversation',
      summary: 'Feedback, pay, complaints and saying no.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Practice where it’s safe',
          art: 'practiceTalk',
          body: ['Asking for a raise or telling someone their work isn’t good enough is easier the second time. AI can play the other person so you can have a first try.', 'Voice mode works well for this, because you’ll be saying the words out loud.'],
        },
        {
          kind: 'list',
          title: 'Prepare three things',
          items: [
            { head: 'What you want', text: 'One sentence. “I’d like us to agree on deadlines.”' },
            { head: 'What happened', text: 'Facts without labels. “The last three reports came in late.”' },
            { head: 'Their side', text: '“What might be going on for them?”' },
          ],
        },
        {
          kind: 'chat',
          title: 'What practice looks like',
          turns: [
            { who: 'you', text: 'Play a colleague who often misses deadlines. You get defensive. I’ll start. “Can we talk about the last few reports?”' },
            { who: 'ai', text: '“Sure, but I’ve had a lot on. Nobody told me they were urgent.”' },
            { who: 'you', text: '“That’s fair. When could you realistically get them to me?”' },
            { who: 'ai', text: '“Friday mornings, if I get the numbers by Wednesday.”' },
          ],
          note: 'You practiced listening and asking a question, and that often works better than a script.',
        },
        {
          kind: 'try',
          title: 'Practice yours',
          intro: 'Change names and details so the other person can’t be recognized.',
          prompt:
            'I need to talk to [their role] about [issue]. I want to end up with [result]. Play them realistically, including some pushback. Send one message at a time and wait for my reply. When I say “stop”, tell me what worked, what might upset them and one better way to say something.',
        },
        {
          kind: 'read',
          title: 'The real person may surprise you',
          body: ['AI doesn’t know them, so treat this as practice and expect a different conversation on the day. Listen more than you talk.', 'For anything serious, such as a firing, harassment or a legal dispute, speak to HR or someone you trust first.'],
        },
        {
          kind: 'quiz',
          question: 'Which opening is most likely to go well?',
          options: ['“You’re always late with everything.”', '“Everyone has noticed your attitude.”', '“The last three reports came in after the deadline. What happened?”'],
          answer: 2,
          why: 'It gives a fact and asks a question, so there’s less to argue about.',
        },
      ],
      recap: ['Know the one thing you want.', 'Practice out loud with some pushback.', 'Expect the real conversation to be different.'],
    },
    {
      id: 'start-to-finish',
      title: 'One job from start to finish',
      summary: 'Follow a real task through every step.',
      minutes: 6,
      steps: [
        {
          kind: 'read',
          title: 'The job',
          body: ['Priya manages a small gym. Members keep complaining that evening classes are full, and the owner wants a suggestion by Friday.', 'This lesson follows how she uses AI, and what she does herself. You can use the same steps for plenty of jobs.'],
        },
        {
          kind: 'list',
          title: '1. Get the facts together',
          items: [
            { head: 'What she gives it', text: 'Three months of class numbers and 80 comments, with names removed.' },
            { head: 'What she asks', text: '“Which classes are full, and what do people ask for most? Include quotes.”' },
            { head: 'What she checks', text: 'She counts two of the classes herself. One number is wrong because a canceled class was included.' },
          ],
        },
        {
          kind: 'list',
          title: '2. Work out the options',
          items: [
            { head: 'What she gives it', text: 'The corrected numbers, the budget, and when the room is free.' },
            { head: 'What she asks', text: '“Compare three options: a second evening class, a bigger room, or a waiting list.”' },
            { head: 'What she adds', text: 'AI prefers the bigger room. She knows it has no air conditioning, so she rules it out.' },
          ],
        },
        {
          kind: 'list',
          title: '3. Write it up',
          items: [
            { head: 'What she asks', text: '“Draft one page for the owner: the problem, my suggestion, the cost and what I need from them.”' },
            { head: 'What she changes', text: 'She cuts two empty sentences and adds what an instructor told her.' },
            { head: 'One last check', text: '“What will the owner ask that this doesn’t answer?” It says the instructor’s pay is missing, so she adds it.' },
          ],
        },
        {
          kind: 'read',
          title: 'Who did what',
          art: 'whoDidWhat',
          body: ['AI did the sorting, the table and the first draft. Priya brought the facts, caught the mistakes and made the decision.', 'She also did it in **small steps** and checked each one, so the wrong class number never reached the owner.'],
        },
        {
          kind: 'try',
          title: 'Break down a job of your own',
          intro: 'Choose something you need to finish this week.',
          prompt:
            'I have to [task] for [person] by [date]. Break it into three to five steps. For each step, tell me what I should give you, what you’ll give back and what I need to check before we go on. Then help me with step one only.',
        },
        {
          kind: 'quiz',
          question: 'Why did checking the class numbers at step one matter?',
          options: ['It made the report longer', 'Everything after it was built on those numbers', 'The owner likes numbers'],
          answer: 1,
          why: 'A mistake at the start ends up in the comparison and the report. It’s easiest to fix early.',
        },
      ],
      recap: ['Work in small steps and check each one.', 'Add the things only you know.', 'Ask what the reader will still want to know.'],
    },
    {
      id: 'job-hunting',
      title: 'Resumes and interviews',
      summary: 'Apply for a job and still sound like yourself.',
      minutes: 6,
      steps: [
        {
          kind: 'read',
          title: 'Start with what you’ve really done',
          art: 'resume',
          body: ['Before you write anything, have AI **interview you** about your past jobs. Most people leave out their best work because it felt ordinary at the time.', 'Everything on your resume has to be true. AI may add a skill or a number to make you sound better, so check every line.'],
        },
        {
          kind: 'compare',
          title: 'Make a line stronger',
          weak: 'Rewrite this to sound impressive: “Did the stockroom.”',
          better: 'Ask me questions about this line on my resume, then help me rewrite it: “Did the stockroom.” Only use facts I give you. Say what I did and what got better, in under 20 words.',
          why: 'The first one invites made-up claims. The second might give you: “Reorganized the stockroom so two people could unload a delivery instead of four.”',
        },
        {
          kind: 'try',
          title: 'Match your resume to a job',
          intro: 'Leave out your address, phone number and date of birth.',
          prompt:
            'Here’s a job ad: [paste]. Here’s my resume: [paste]. List what they’re asking for and show where my resume covers it. For anything missing, ask me if I have experience that fits. Then suggest changes. Don’t add anything I haven’t told you.',
        },
        {
          kind: 'list',
          title: 'Get ready for the interview',
          items: [
            { head: 'Guess the questions', text: '“What are ten questions they’re likely to ask for this job?”' },
            { head: 'Find your stories', text: '“Help me choose three examples from my work that would answer most of them.”' },
            { head: 'Practice out loud', text: '“Interview me. One question at a time, then tell me how to improve.”' },
            { head: 'Prepare your own', text: '“What should I ask them about the team and the hours?”' },
          ],
        },
        {
          kind: 'read',
          title: 'Keep it honest',
          body: ['Employers read a lot of letters that sound the same. A real detail about why you want this job will help you more than polished wording.', 'Some employers have rules about AI in applications or tests, so read the instructions. Don’t have AI feed you answers during an interview.'],
        },
        {
          kind: 'quiz',
          question: 'AI adds “increased sales by 30%” to your resume. You don’t know the real figure. What do you do?',
          options: ['Take it out, or replace it with something you can prove', 'Leave it, since everyone does it', 'Change it to 20% to be safe'],
          answer: 0,
          why: 'It made the number up. You could be asked about any line in the interview.',
        },
      ],
      recap: ['Let AI interview you before it writes.', 'Check that every line is true.', 'Practice your answers out loud.'],
    },
  ],
};
