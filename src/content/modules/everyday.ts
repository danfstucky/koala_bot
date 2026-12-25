import type { Module } from '../types';

export const everyday: Module = {
  id: 'everyday',
  title: 'Everyday life',
  summary: 'Meals, trips, paperwork, hobbies and tricky messages.',
  pose: 'mug',
  color: '#F8DC8E',
  lessons: [
    {
      id: 'meals',
      title: 'Meals and shopping',
      summary: 'Plan the week’s dinners and get a shopping list.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'Start with your real kitchen',
          art: 'fridge',
          body: ['You can find meal plans anywhere. AI can make one for your budget, your fussy eater and the chicken already in your freezer.'],
        },
        {
          kind: 'list',
          title: 'Tell it these four things',
          items: [
            { head: 'Who is eating', text: '“Two adults and a picky 6-year-old.”' },
            { head: 'What to avoid', text: 'Allergies, dislikes, diets.' },
            { head: 'How long you have', text: '“30 minutes on weeknights.”' },
            { head: 'What you already have', text: 'Or take a photo of the fridge.' },
          ],
        },
        {
          kind: 'try',
          title: 'Plan your week',
          intro: 'Change the details to match your home.',
          prompt:
            'Plan five weeknight dinners for two adults and a picky 6-year-old. No nuts. 30 minutes each. I already have chicken thighs, rice and carrots. Then give me one shopping list grouped by store section.',
        },
        {
          kind: 'read',
          title: 'Then adjust it',
          art: 'weekMenu',
          body: [
            '“Swap Tuesday for something without cheese.” “Make it cheaper.” “Double Thursday so there are leftovers.”',
            'For allergies, always read the real label yourself. AI can miss an ingredient.',
          ],
        },
        {
          kind: 'quiz',
          question: 'You’re using AI to plan a meal for someone with a serious allergy. What should you do?',
          options: ['Trust the AI’s ingredient list', 'Tell the AI, and still read every label', 'Avoid using AI for cooking'],
          answer: 1,
          why: 'Tell it so the ideas fit, then check the packages. Recipes and products vary.',
        },
      ],
      recap: ['Describe your real kitchen.', 'Ask for one list grouped by section.', 'Read labels yourself for allergies.'],
    },
    {
      id: 'travel',
      title: 'Plan a trip',
      summary: 'Get an itinerary that suits you.',
      minutes: 3,
      steps: [
        {
          kind: 'compare',
          title: 'Describe the trip you want',
          weak: 'Plan 4 days in Rome.',
          better: 'Plan 4 days in Rome in May for a couple in their 60s. One of us tires after 5,000 steps. We love food and gardens, not museums. One main thing a day, with a place to sit down nearby.',
          why: 'Once it knows your pace, interests and limits, it can suggest things you’d enjoy.',
        },
        {
          kind: 'list',
          title: 'What it does well',
          items: [
            { head: 'Narrowing down', text: '“Compare these three towns for a quiet week.”' },
            { head: 'Packing lists', text: 'Based on weather, length and plans.' },
            { head: 'Handy phrases', text: 'With how to say them out loud.' },
          ],
        },
        {
          kind: 'read',
          title: 'What to check yourself',
          art: 'mapCheck',
          body: [
            'Opening hours, prices, train times and visa rules change. Ask the AI to search the web, then confirm on the official site before you book.',
            'It can also invent a charming restaurant. Look it up on a map before you walk there.',
          ],
        },
        {
          kind: 'try',
          title: 'Plan something small',
          intro: 'A day out is a perfect practice run.',
          prompt:
            'Plan a relaxed day out within an hour of [your town] this weekend for [who is coming]. We enjoy [interests]. Budget [amount]. Search the web for what is open and include links. Give me a rainy-day backup.',
        },
        {
          kind: 'quiz',
          question: 'The AI recommends a small hotel. Before booking, you should…',
          options: ['Check it exists and read recent reviews', 'Book fast in case it fills up', 'Ask the AI if it’s real'],
          answer: 0,
          why: 'Look it up on a map or booking site. The AI may be out of date or mistaken.',
        },
      ],
      recap: ['Share your pace, interests and limits.', 'Ask for a rainy-day backup.', 'Confirm times, prices and places before booking.'],
    },
    {
      id: 'paperwork',
      title: 'Make sense of paperwork',
      summary: 'Bills, leases and letters in plain English.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'Your plain-English translator',
          art: 'plainEnglish',
          body: ['Insurance letters, leases and benefit forms are hard on purpose, or it feels that way. AI can turn them into words you’d use yourself.', 'First, cover your name, address and any account numbers.'],
        },
        {
          kind: 'chat',
          title: 'What it looks like',
          turns: [
            { who: 'you', text: 'Explain this simply: “The tenant shall be liable for remediation of damage exceeding normal wear and tear.”' },
            { who: 'ai', text: 'You pay to fix damage you cause. You don’t pay for ordinary aging, such as faded paint or worn carpet.' },
            { who: 'you', text: 'Is a nail hole normal wear?' },
            { who: 'ai', text: 'It depends on your lease and local rules. Small holes are often accepted, but not always. Look for a section on “alterations”, or ask your landlord in writing.' },
          ],
          note: 'It said “it depends” because the answer really does vary. It’s a good sign when an AI tells you that.',
        },
        {
          kind: 'try',
          title: 'Ask these four questions',
          intro: 'This works on almost any confusing letter.',
          prompt:
            'I will paste a letter. In plain English, tell me:\n1. What is this about?\n2. What do I have to do, and by when?\n3. What happens if I do nothing?\n4. What is unclear, and who should I ask?\nQuote the exact sentence for any deadline or amount.',
        },
        {
          kind: 'read',
          title: 'Why “quote the exact sentence”?',
          art: 'quoteLine',
          body: ['It lets you find that line in the letter and see for yourself. If the quote isn’t there, the AI got it wrong.', 'Do this whenever you ask about a document.'],
        },
        {
          kind: 'quiz',
          question: 'Why ask the AI to quote the document?',
          options: ['It makes the answer longer', 'It’s more polite', 'You can check it against the original'],
          answer: 2,
          why: 'You can look for the quote in the letter. You can’t do that with a summary.',
        },
      ],
      recap: ['Cover private details first.', 'Ask what to do, and by when.', 'Ask for exact quotes and check them.'],
    },
    {
      id: 'tricky-messages',
      title: 'Write tricky messages',
      summary: 'Get help with messages that are hard to write.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'Stuck on what to say?',
          art: 'blankMessage',
          body: ['AI can help you get started when you need to turn down an invitation, apologize or ask for your money back.', 'The feelings should still be yours. Tell it what you honestly mean, then edit the result.'],
        },
        {
          kind: 'chat',
          title: 'Saying no nicely',
          turns: [
            { who: 'you', text: 'My friend invited me to a weekend away. I can’t afford it but don’t want to say that. Two sentences, warm, no fake excuse.' },
            { who: 'ai', text: '“Thank you so much for thinking of me. I can’t make this one work, but I’d love to have you over for dinner when you’re back and hear all about it.”' },
          ],
        },
        {
          kind: 'list',
          title: 'Try it for…',
          items: [
            { head: 'A complaint', text: '“Firm, factual, and clear about the refund I want.”' },
            { head: 'Condolences', text: '“Help me start. I’ll add a memory of my own.”' },
            { head: 'Cooling down', text: '“Here’s my angry draft. Keep the point, lose the heat.”' },
            { head: 'Practice', text: '“Pretend to be my boss. I want to practice asking for a raise.”' },
          ],
        },
        {
          kind: 'try',
          title: 'Cool down a draft',
          intro: 'Write the angry version first. It feels good, and nobody sees it but you and the AI.',
          prompt: 'Here’s my angry draft: [paste]. Rewrite it so it’s calm and clear. Keep my main point and what I’m asking for. Under 100 words. Then tell me what you removed.',
        },
        {
          kind: 'quiz',
          question: 'What makes an AI-written sympathy note feel real?',
          options: ['Longer sentences', 'Adding a memory of your own', 'Fancier words'],
          answer: 1,
          why: 'Only you have that memory. Let AI help with the start and end, and you write the middle.',
        },
      ],
      recap: ['Say what you honestly mean first.', 'Ask it to calm an angry draft.', 'Add something only you could write.'],
    },
    {
      id: 'learn-anything',
      title: 'Learn anything',
      summary: 'Use AI as a tutor.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'Ask as often as you need to',
          art: 'tutor',
          body: ['You can ask the same thing five times and it won’t mind.', 'Guitar chords, fractions, Spanish, how pensions work: ask for it at your level, in your words.'],
        },
        {
          kind: 'list',
          title: 'Four ways to learn',
          items: [
            { head: 'Explain it with something I know', text: '“Explain interest rates using baking.”' },
            { head: 'Quiz me', text: '“Ask one question at a time and tell me how I did.”' },
            { head: 'Make a plan', text: '“15 minutes a day for four weeks.”' },
            { head: 'Check my understanding', text: '“Here’s how I’d explain it. What did I get wrong?”' },
          ],
        },
        {
          kind: 'read',
          title: 'For students',
          art: 'nextStep',
          body: ['You won’t learn much if AI writes your homework. Ask it for **hints** instead of answers: “Don’t solve it. Give me the next step only.”', 'Check your school’s rules, and say when you used AI if they ask you to.'],
        },
        {
          kind: 'try',
          title: 'Start learning',
          intro: 'Pick something you have always been curious about.',
          prompt: 'Teach me the basics of [topic] as a complete beginner. Explain one small idea at a time using everyday examples. After each one, ask me a question and wait for my answer before moving on.',
        },
        {
          kind: 'quiz',
          question: 'You’re stuck on some schoolwork. Which request to AI will help you learn the most?',
          options: ['“Give me the next hint, not the answer”', '“Write my essay”', '“Just tell me the answer”'],
          answer: 0,
          why: 'Learning happens when you do the thinking. Hints keep you moving without doing it for you.',
        },
      ],
      recap: ['Ask for examples from things you know.', 'Get it to quiz you.', 'Ask for hints instead of answers.'],
    },
  ],
};
