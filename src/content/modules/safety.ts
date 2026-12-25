import type { Module } from '../types';

export const safety: Module = {
  id: 'safety',
  title: 'Safety and privacy',
  summary: 'How to catch mistakes, protect your privacy and spot scams.',
  pose: 'shield',
  color: '#BCD6EC',
  lessons: [
    {
      id: 'made-up-answers',
      title: 'When AI makes things up',
      summary: 'Why it happens and how to catch it.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Confident and wrong',
          art: 'ghostBook',
          body: [
            'Sometimes an AI invents a fact, a quote or even a whole book, and says it with total confidence. This is called a **hallucination**.',
            'It doesn’t know it’s wrong. It puts together an answer that sounds likely, and sometimes the likely answer isn’t the true one.',
          ],
        },
        {
          kind: 'list',
          title: 'Where it slips most',
          items: [
            { head: 'Exact numbers and dates', text: 'Prices, statistics, deadlines.' },
            { head: 'Quotes and sources', text: 'Books, court cases and links that don’t exist.' },
            { head: 'Little-known people and places', text: 'Your local bakery, your cousin’s company.' },
            { head: 'Very recent events', text: 'Unless it searched the web.' },
          ],
        },
        {
          kind: 'list',
          title: 'The two-minute check',
          items: [
            { head: 'Ask where it came from', text: '“Search the web and give me links for this.”' },
            { head: 'Open the link', text: 'Does the page exist? Does it really say that?' },
            { head: 'Find a second source', text: 'Look for an official site for anything important.' },
          ],
        },
        {
          kind: 'compare',
          title: 'Give it permission to not know',
          weak: 'What are the visa rules for Portugal?',
          better: 'Search the web for the current visa rules for a US citizen visiting Portugal for 3 weeks. Link the official source. If you aren’t sure about something, say so.',
          why: 'Asking for sources, and allowing “I’m not sure”, cuts down on guessing. You still need to open the link.',
        },
        {
          kind: 'quiz',
          question: 'The AI gives you a perfect quote for a speech. What should you do before you use it?',
          options: ['Use it, because it sounded certain', 'Ask the AI “are you sure?” and trust the reply', 'Look the quote up somewhere reliable'],
          answer: 2,
          why: 'Sounding certain tells you nothing. Asking “are you sure?” can help, but it may be wrong twice. Check outside the chat.',
        },
      ],
      recap: ['A hallucination is a confident, made-up answer.', 'Check numbers, quotes, sources and recent news.', 'Open the links and read them.'],
    },
    {
      id: 'what-not-to-share',
      title: 'What not to share',
      summary: 'An easy rule for private information.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'The postcard rule',
          art: 'postcard',
          body: [
            'Before you paste something, imagine writing it on a postcard. If you wouldn’t want a stranger to read it, leave it out.',
            'What you type goes to a company’s computers. It may be stored, and in some cases people may review it.',
          ],
        },
        {
          kind: 'list',
          title: 'Keep these out',
          items: [
            { head: 'Passwords and PINs', text: 'Never share these with an AI.' },
            { head: 'Card, bank and ID numbers', text: 'Including Social Security and passport numbers.' },
            { head: 'Other people’s private details', text: 'Their health, address or messages, without their OK.' },
            { head: 'Confidential work files', text: 'Unless your employer has approved that tool.' },
          ],
        },
        {
          kind: 'compare',
          title: 'Replace private details',
          weak: 'My patient Maria Lopez, born 4/12/1961, missed her insulin appointment. Write to her.',
          better: 'Write a kind reminder to a patient who missed an appointment. Use [NAME] and [DATE] so I can fill them in.',
          why: 'The letter will be just as good, and you haven’t shared anyone’s private information.',
        },
        {
          kind: 'quiz',
          question: 'You want AI to help you understand a bank letter. What’s the safest way to share it?',
          options: ['Cover the account number and name, then share it', 'Share the whole letter', 'Type in your banking password so it can check'],
          answer: 0,
          why: 'The AI only needs the wording of the letter. Never give your password to anyone, including an AI.',
        },
      ],
      recap: ['Use the postcard rule.', 'Never share passwords or ID numbers.', 'Swap real details for [NAME] and [DATE].'],
    },
    {
      id: 'privacy-settings',
      title: 'Set your privacy in five minutes',
      summary: 'The two settings worth knowing.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'Setting one: training',
          art: 'trainingOff',
          body: [
            'Companies may use personal chats to improve future AI. This is often called **training**.',
            'You can turn it off. The assistant works just as well for you. Work and school accounts usually have different, stricter rules, so ask your administrator.',
          ],
        },
        {
          kind: 'how',
          title: 'Turn off training',
          tools: {
            claude: ['Open **Settings**.', 'Choose **Privacy**.', 'Turn off the setting about helping **improve** Claude or its AI models.'],
            chatgpt: ['Open **Settings**.', 'Choose **Data Controls**.', 'Turn off **Improve the model for everyone**.'],
            gemini: ['Open the menu and find **Activity** or **Gemini History** in settings.', 'Turn off **Keep Activity** (the name may differ).', 'Your past chats may not be saved while it’s off.'],
          },
          note: 'This affects new chats. It doesn’t undo training that has already happened.',
        },
        {
          kind: 'read',
          title: 'Setting two: off-the-record chats',
          art: 'temporaryChat',
          body: [
            'For a one-off private topic, use a chat that stays out of your history. Claude calls it **Incognito**. ChatGPT and Gemini call it **Temporary chat**.',
            'These aren’t used for training. They’re still kept for a short while for safety reasons, so the postcard rule still applies.',
          ],
        },
        {
          kind: 'how',
          title: 'Start one',
          tools: {
            claude: ['Start a **new chat**.', 'Look for the **ghost icon** near the top.', 'Tap it. The screen shows you’re incognito.'],
            chatgpt: ['Start a **new chat**.', 'Look for **Temporary** near the top.', 'Tap it, then chat as usual.'],
            gemini: ['Open the **menu**.', 'Look for the **Temporary chat** icon beside New chat.', 'Tap it, then chat as usual.'],
          },
        },
        {
          kind: 'quiz',
          question: 'A temporary chat means…',
          options: ['It’s safe to paste your bank PIN', 'It stays out of your history and out of training', 'Nothing is ever sent to the company'],
          answer: 1,
          why: 'Your words still go to the company and are kept for a short time.',
        },
      ],
      recap: ['Turn off training in settings if you prefer.', 'Use Incognito or Temporary chat for one-off topics.', 'Neither one makes a PIN safe to share.'],
    },
    {
      id: 'ai-scams',
      title: 'Spot AI-powered scams',
      summary: 'How scammers use AI, and what to do about it.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'Scams are harder to spot now',
          art: 'clonedVoice',
          body: [
            'We used to spot scams by their bad spelling. AI writes perfectly.',
            'It can also copy a voice from a short clip, or put someone’s face in a video. These fakes are called **deepfakes**.',
          ],
        },
        {
          kind: 'list',
          title: 'What still gives them away',
          intro: 'Pay attention to what they’re asking you for.',
          items: [
            { head: 'Hurry', text: '“You must act in the next hour.”' },
            { head: 'Secrecy', text: '“Don’t tell anyone about this.”' },
            { head: 'Odd payment', text: 'Gift cards, crypto, wire transfers.' },
            { head: 'Fear or thrill', text: 'An arrest, an accident, a big win.' },
          ],
        },
        {
          kind: 'read',
          title: 'Hang up and call back',
          art: 'callBack',
          body: [
            'If a loved one calls in trouble asking for money, hang up. Call them on the number you already have.',
            'Agree on a **family code word** today. A copied voice won’t know it.',
          ],
        },
        {
          kind: 'list',
          title: 'Watch for fake AI apps too',
          items: [
            { head: 'Copycat apps', text: 'Check that the maker is Anthropic, OpenAI or Google.' },
            { head: '“Support” calls', text: 'AI companies won’t phone you to fix your computer.' },
            { head: 'Get-rich AI trading', text: 'Promises of guaranteed profit are a scam.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'Your “grandson” calls crying. He needs $2,000 now and says not to tell Mom. What do you do first?',
          options: ['Send half to be safe', 'Ask him to prove it by sounding calmer', 'Hang up and call his real number'],
          answer: 2,
          why: 'Being rushed, told to keep a secret and asked for money are all signs of a scam. If it’s real, you’ll reach him or his family in a minute.',
        },
      ],
      recap: ['Good spelling proves nothing.', 'If someone rushes you, asks for secrecy and wants money, stop.', 'Hang up and call back. Set a code word.'],
    },
    {
      id: 'health-money-law',
      title: 'Health, money and legal questions',
      summary: 'Use AI to get ready, and a professional to decide.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'A great way to prepare',
          art: 'prepare',
          body: [
            'AI is excellent at helping you **understand** and **get ready**. It shouldn’t be the one who **decides**.',
            'It can’t examine you, doesn’t know your full story, and isn’t responsible if it’s wrong.',
          ],
        },
        {
          kind: 'list',
          title: 'Good uses',
          items: [
            { head: 'Health', text: '“What does this word on my test result mean? What should I ask my doctor?”' },
            { head: 'Money', text: '“Explain the difference between these two kinds of account.”' },
            { head: 'Legal', text: '“Put this paragraph into plain English and list what to ask a lawyer.”' },
          ],
        },
        {
          kind: 'read',
          title: 'When to get help right away',
          body: [
            'For chest pain, trouble breathing, or thoughts of harming yourself, contact your local emergency number or a crisis line right away.',
            'Don’t start, stop or change medicine because of something an AI said.',
          ],
        },
        {
          kind: 'try',
          title: 'Prepare for an appointment',
          intro: 'Leave out your name and any ID numbers.',
          prompt:
            'I have a doctor’s appointment about [knee pain that’s worse on stairs]. Help me prepare. Ask me three questions first, then give me a short summary I can read aloud and five questions to ask the doctor. Don’t diagnose me.',
        },
        {
          kind: 'quiz',
          question: 'Which is a safe way to use AI for your health?',
          options: ['Listing questions to ask your doctor', 'Choosing your own dose', 'Deciding to skip a check-up'],
          answer: 0,
          why: 'Walking in prepared makes a short appointment much more useful.',
        },
      ],
      recap: ['Use AI to understand and prepare.', 'Let a qualified person help you decide.', 'In an emergency, call for help first.'],
    },
  ],
};
