import type { Module } from '../types';

export const asking: Module = {
  id: 'asking',
  title: 'Writing good prompts',
  summary: 'How to word a request so you get a useful answer.',
  pose: 'chat',
  color: '#F6C9CF',
  lessons: [
    {
      id: 'four-parts',
      title: 'The four-part ask',
      summary: 'Four things to include when you ask for something.',
      minutes: 4,
      steps: [
        {
          kind: 'read',
          title: 'What is a prompt?',
          art: 'promptBox',
          body: [
            'A **prompt** is just what you type to the AI. A question, a request, a pasted email: all prompts.',
            'Vague prompts get bland answers. You can fix that with four small additions.',
          ],
        },
        {
          kind: 'list',
          title: 'Task, background, format, tone',
          items: [
            { head: 'Task', text: 'What do you want done? “Write a message…”' },
            { head: 'Background', text: 'Who is it for, and what is going on? “…to my landlord. The heater has been broken for a week.”' },
            { head: 'Format', text: 'What should it look like? “Under 80 words.”' },
            { head: 'Tone', text: 'How should it sound? “Polite but firm.”' },
          ],
        },
        {
          kind: 'compare',
          title: 'See the difference',
          weak: 'Write a message to my landlord.',
          better: 'Write a text to my landlord. The heater has been broken for a week and I have already called twice. Ask for a repair date by Friday. Under 80 words, polite but firm.',
          why: 'The second one can be sent almost as it is. The first one has to guess everything.',
        },
        {
          kind: 'read',
          title: 'You don’t need all four every time',
          body: [
            '“What is the capital of Peru?” is already perfect.',
            'Use the recipe when you want something **written, planned or decided**. If you only add one part, add background. It helps the most.',
          ],
        },
        {
          kind: 'try',
          title: 'Fill in the blanks',
          intro: 'Type your own details, then copy the finished prompt.',
          prompt:
            'Write a [message / email / plan] for [who it’s for].\nBackground: [what is going on].\nKeep it to [length] and make it sound [friendly / formal / calm].',
        },
        {
          kind: 'quiz',
          question: 'You ask AI to “plan a dinner”. Which addition will improve its answer most?',
          options: ['“Please be quick”', '“Use good grammar”', '“For six people, one vegetarian, $60 budget”'],
          answer: 2,
          why: 'Background gives the AI something to work with. Without it, the AI has to guess who is coming and what they can eat.',
        },
      ],
      recap: ['Task, background, format, tone.', 'Background helps the most.', 'Simple questions can stay simple.'],
    },
    {
      id: 'show-examples',
      title: 'Give it an example',
      summary: 'Get writing that sounds like you.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'An example is clearer than a description',
          art: 'matchThis',
          body: [
            '“Make it warm but professional” means something different to everyone.',
            'Paste in something you already like and say “match this”. The AI will copy the length and tone.',
          ],
        },
        {
          kind: 'compare',
          title: 'Sounding like yourself',
          weak: 'Write a thank-you note in my style.',
          better: 'Here are two notes I wrote:\n“Hi Jo, you star. Dinner was perfect.”\n“Sam, thank you! The kids are still talking about it.”\n\nWrite one like these to Priya, who lent us her tent.',
          why: 'It can’t know your style until it sees it. Two or three short samples are enough.',
        },
        {
          kind: 'list',
          title: 'Good things to show',
          items: [
            { head: 'An email you were happy with', text: '“Match this tone.”' },
            { head: 'A table with two rows filled in', text: '“Finish the rest the same way.”' },
            { head: 'Something you don’t want', text: '“Not like this. Too salesy.”' },
          ],
        },
        {
          kind: 'try',
          title: 'Teach it your voice',
          intro: 'Take out any private details before you paste your own writing.',
          prompt:
            'Here are three short messages I wrote:\n1. [paste]\n2. [paste]\n3. [paste]\n\nDescribe my writing style in five bullet points I can reuse. Then write a message in that style telling my neighbors about [event].',
        },
        {
          kind: 'quiz',
          question: 'The AI’s emails sound stiff. What is the best fix?',
          options: ['Type in capital letters', 'Paste two of your own emails and say “match these”', 'Ask for a longer email'],
          answer: 1,
          why: 'Examples show it exactly what you mean by “sounds like me”.',
        },
      ],
      recap: ['Paste an example of what you like.', 'Two or three samples are enough.', 'Remove private details first.'],
    },
    {
      id: 'keep-going',
      title: 'Improve the first answer',
      summary: 'How to ask for changes.',
      minutes: 3,
      steps: [
        {
          kind: 'read',
          title: 'The first answer is a draft',
          art: 'draft',
          body: ['People who get the most from AI rarely stop at the first reply. They steer it, the way you’d with a hairdresser: “a bit shorter at the back”.'],
        },
        {
          kind: 'list',
          title: 'Useful things to say back',
          items: [
            { head: '“Shorter. Three sentences.”', text: 'When it rambles.' },
            { head: '“Explain that like I’m 12.”', text: 'When it loses you.' },
            { head: '“Give me three different versions.”', text: 'When you’ll know it when you see it.' },
            { head: '“What did you assume?”', text: 'When something feels off.' },
            { head: '“What am I missing?”', text: 'When you’re making a plan.' },
          ],
        },
        {
          kind: 'read',
          title: 'Let it ask you questions',
          art: 'asksBack',
          body: [
            'Not sure what details matter? Turn it around.',
            'End your request with: **“Before you start, ask me any questions you need.”** It’ll interview you, and the result is usually much better.',
          ],
        },
        {
          kind: 'read',
          title: 'When to start fresh',
          art: 'freshPage',
          body: [
            'Start a new chat when you change subject. Old topics can leak into new answers.',
            'Also start fresh if it keeps repeating the same mistake. A clean page with a clearer request is faster than arguing.',
          ],
        },
        {
          kind: 'try',
          title: 'Try being interviewed',
          intro: 'Pick something real that you have been putting off.',
          prompt: 'I want to [plan a family reunion]. Before you suggest anything, ask me five questions, one at a time, so your plan fits my situation.',
        },
        {
          kind: 'quiz',
          question: 'You’ve been planning a vacation in an AI chat, and now you want help with a work email. What should you do?',
          options: ['Start a new chat', 'Carry on in the same chat', 'Delete your account'],
          answer: 0,
          why: 'Start a new chat for a new subject. It keeps answers focused and makes old chats easier to find.',
        },
      ],
      recap: ['Treat the first answer as a draft.', 'Ask it to ask you questions.', 'Start a new chat for a new subject.'],
    },
    {
      id: 'photos-files-voice',
      title: 'Photos, files and voice',
      summary: 'Show it a picture, share a document or talk out loud.',
      minutes: 4,
      steps: [
        {
          kind: 'list',
          title: 'Show it a photo',
          art: 'plantPhoto',
          intro: 'All three assistants can look at pictures.',
          items: [
            { head: 'A plant with spots', text: '“What might be wrong with this?”' },
            { head: 'A menu in another language', text: '“Translate this and tell me what has nuts.” Then confirm allergies with the staff.' },
            { head: 'A handwritten recipe', text: '“Type this up as a clean list.”' },
            { head: 'An error on a screen', text: '“What does this mean and what should I try?”' },
          ],
        },
        {
          kind: 'list',
          title: 'Give it a file',
          art: 'filePoints',
          intro: 'Add a PDF, document or spreadsheet, then ask about it.',
          items: [
            { head: 'A long report', text: '“Summarize this in five points.”' },
            { head: 'A lease', text: '“Which sections cover repairs? Quote them.”' },
            { head: 'An instruction manual', text: '“How do I reset the timer?”' },
          ],
        },
        {
          kind: 'how',
          title: 'Where to find it',
          tools: {
            claude: ['Tap the **+** by the message box.', 'Choose a photo, the camera, or a file.', 'Type your question and send.', 'To talk instead, look for the **microphone or sound wave** button.'],
            chatgpt: ['Tap the **+** by the message box.', 'Choose a photo, the camera, or a file.', 'Type your question and send.', 'To talk instead, look for the **microphone or voice** button.'],
            gemini: ['Tap the **+** by the message box.', 'Choose a photo, the camera, or a file.', 'Type your question and send.', 'To talk instead, tap the **microphone** or the **Live** button.'],
          },
        },
        {
          kind: 'read',
          title: 'Talking is often easier',
          art: 'voice',
          body: [
            'If typing is slow or uncomfortable, speak. Ramble if you like. The AI is good at finding the point.',
            'Try it on a walk: “I’m going to talk through a problem. When I’m done, give me a short summary and one next step.”',
          ],
        },
        {
          kind: 'quiz',
          question: 'Before sharing a photo of a letter, what should you do?',
          options: ['Make it black and white', 'Cover account numbers and private details', 'Nothing, photos are always private'],
          answer: 1,
          why: 'A photo carries everything in it. Cover or crop what the AI doesn’t need to see.',
        },
      ],
      recap: ['Use + to add photos and files.', 'Speak if typing is a chore.', 'Crop out private details.'],
    },
  ],
};
