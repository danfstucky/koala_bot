import type { Module } from '../types';

/**
 * What each product offers. These go out of date faster than other lessons, so check them first when updating FACTS_CHECKED.
 * Plans and limits are repeated in agents.ts, coding.ts, further.ts, skills.ts, spreadsheets.ts and work.ts, so update those too.
 */
export const features: Module = {
  id: 'features',
  title: 'What’s in each assistant',
  summary: 'What all the features in Claude, ChatGPT and Gemini are for.',
  pose: 'map',
  color: '#EDBFAE',
  lessons: [
    {
      id: 'inside-claude',
      title: 'What’s in Claude',
      summary: 'Projects, Skills, plugins, Cowork, Claude Code, Duet and more.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'A quick tour of Claude',
          art: 'chatCoworkCode',
          body: [
            'Claude started as a place to chat. It now has a lot of other features, and their names don’t always tell you what they do.',
            'This lesson explains what each one is for. You won’t need them all, and the main ones have their own lessons. If you use ChatGPT or Gemini, you can start with that lesson instead.',
          ],
        },
        {
          kind: 'list',
          title: 'For everyday chats',
          items: [
            { head: 'Projects', text: 'Keep the chats and files on one subject together. You can have five on the free plan.' },
            { head: 'Memory', text: 'Carries facts about you from one chat to the next. Free.' },
            { head: 'Voice', text: 'Talk out loud instead of typing. Free.' },
            { head: 'Research', text: 'Reads lots of web pages and writes a report with links. It needs a paid plan.' },
          ],
        },
        {
          kind: 'list',
          title: 'For making things',
          items: [
            { head: 'Artifacts', text: 'Documents, charts and small apps that open beside your chat. Free.' },
            { head: 'Claude Design', text: 'Makes one-page handouts, screen designs and other visuals. You change them by chatting. Free.' },
            { head: 'Claude in Microsoft 365', text: 'Puts Claude inside Excel, Word, PowerPoint and Outlook. It needs a paid plan.' },
          ],
        },
        {
          kind: 'list',
          title: 'For teaching it and connecting it',
          intro: 'All three are under **Customize** in the side menu, and you can use them on the free plan.',
          items: [
            { head: 'Skills', text: 'Saved instructions for a job you do often.' },
            { head: 'Connectors', text: 'Let Claude use your other apps, like Gmail or Google Drive.' },
            { head: 'Plugins', text: 'Skills and connectors in one bundle, so you can add them together.' },
          ],
        },
        {
          kind: 'list',
          title: 'For handing over a job',
          intro: 'These all need a paid plan.',
          items: [
            { head: 'Cowork', text: 'Works through a job with several steps, like turning a folder of notes into a report. It can run on a schedule too.' },
            { head: 'Claude Code', text: 'Builds and changes apps, websites and other files on your computer.' },
            { head: 'Claude in Chrome', text: 'Uses websites for you in the Chrome browser.' },
            { head: 'Claude Duet', text: 'Keeps an eye on your tasks and messages you when something needs you. It isn’t available in the UK or most of Europe yet.' },
          ],
        },
        {
          kind: 'list',
          title: 'Chat, Cowork or Claude Code?',
          intro: 'These three are easy to mix up. Think about what you want at the end.',
          items: [
            { head: 'An answer or a draft', text: 'Use a normal chat.' },
            { head: 'A finished piece of work', text: 'Use Cowork. For example, slides made from your own files.' },
            { head: 'A website, an app or lots of changed files', text: 'Use Claude Code.' },
          ],
        },
        {
          kind: 'read',
          title: 'If you can’t find Cowork',
          body: [
            'On many paid accounts, Cowork is now **part of normal chat**. Describe the job in the message box and Claude gets on with it.',
            'If you see separate **Chat** and **Cowork** choices by the message box, your account hasn’t changed over yet. Choose **Cowork** for bigger jobs.',
          ],
        },
        {
          kind: 'list',
          title: 'Where to learn more',
          intro: 'Pick one that would help you this week.',
          items: [
            { head: 'Projects', text: '“Keep things together with projects” shows you how.' },
            { head: 'Connectors', text: '“Connect your apps” shows you how.' },
            { head: 'Skills', text: '“Build it, step by step” shows you how.' },
            { head: 'Cowork', text: '“AI that takes action” shows you how.' },
            { head: 'Claude Code', text: '“Try your first coding task” shows you how.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You want Claude to write your weekly update the same way every time. Which feature fits best?',
          options: ['A Skill', 'Claude in Chrome', 'Research'],
          answer: 0,
          why: 'A Skill saves your instructions for a job you repeat, so you don’t have to explain it each week.',
        },
      ],
      recap: ['Projects, Skills and connectors all work on the free plan.', 'Cowork is for finished work, and Claude Code is for apps and websites.', 'Learn one feature at a time, when you have a use for it.'],
    },
    {
      id: 'inside-chatgpt',
      title: 'What’s in ChatGPT',
      summary: 'Projects, plugins, scheduled tasks, Codex, Dots and more.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'A quick tour of ChatGPT',
          art: 'plusMenu',
          body: [
            'ChatGPT can do research, make pictures and take on bigger jobs. Look in two places: the **+** button in the message box, and the side menu.',
            'Free accounts get a small amount of many features. Paid plans let you use them more and add a few extras.',
          ],
        },
        {
          kind: 'list',
          title: 'For everyday chats',
          items: [
            { head: 'Projects', text: 'Keep the chats, files and instructions on one subject together. Free, with up to five files in each.' },
            { head: 'Memory', text: 'Carries facts about you from one chat to the next. It holds less on the free plan.' },
            { head: 'Voice', text: 'Have a conversation out loud. To show it live video, you need Plus or Pro and the phone app.' },
            { head: 'Deep research', text: 'Reads lots of web pages and writes a report with links. The free plan has a low limit.' },
          ],
        },
        {
          kind: 'list',
          title: 'For making things',
          items: [
            { head: 'Pictures', text: 'Makes a picture from your description, or changes a photo you add. The free plan has a limit.' },
            { head: 'Sites', text: 'Makes a small website or app and puts it online. It needs a paid plan such as Plus.' },
            { head: 'Codex', text: 'Builds and changes apps, websites and other files on your computer. Every plan includes some use.' },
          ],
        },
        {
          kind: 'list',
          title: 'For teaching it and connecting it',
          intro: 'Both are under **Plugins** in the side menu.',
          items: [
            { head: 'Plugins', text: 'Connect ChatGPT to other apps, like Google Drive or Slack. Which ones you can use depends on your plan.' },
            { head: 'Skills', text: 'Saved instructions for a job you do often. They’re mainly for work and school accounts so far.' },
          ],
        },
        {
          kind: 'list',
          title: 'For handing over a job',
          items: [
            { head: 'Bigger jobs in a chat', text: 'ChatGPT can make slides, create files and use a web browser for you. It needs a paid plan.' },
            { head: 'Scheduled tasks', text: 'Jobs that run by themselves, such as every morning. The free plan allows three, once a day at most. You pick a part of the day, and some paid plans let you set an exact time.' },
            { head: 'Dots', text: 'An assistant that keeps working between your chats and gets in touch with you. It needs a paid plan such as Plus, and you have to be 18 or over.' },
          ],
        },
        {
          kind: 'list',
          title: 'Old names you may still see',
          intro: 'Older articles and videos mention features that have changed.',
          items: [
            { head: 'Custom GPTs', text: 'Helpers that people set up for one job. OpenAI began retiring them in December 2026, and suggests plugins or projects instead.' },
            { head: 'Agent mode', text: 'This has gone. Ask for the job in a normal chat.' },
            { head: 'The Work tab', text: 'This is moving into the main chat. Some accounts still have it.' },
          ],
        },
        {
          kind: 'list',
          title: 'Where to learn more',
          intro: 'Pick one that would help you this week.',
          items: [
            { head: 'Projects', text: '“Keep things together with projects” shows you how.' },
            { head: 'Pictures', text: '“Make pictures” shows you how.' },
            { head: 'Plugins', text: '“Connect your apps” shows you how.' },
            { head: 'Scheduled tasks', text: '“Agents that run on a schedule” shows you how.' },
            { head: 'Codex', text: '“Try your first coding task” shows you how.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You want a list of local events waiting for you every Friday morning. Which feature do you need?',
          options: ['Deep research', 'A project', 'A scheduled task'],
          answer: 2,
          why: 'A scheduled task runs by itself on the days you choose. The other two wait for you to ask.',
        },
      ],
      recap: ['Look in the + button and the side menu.', 'The free plan includes a little of many features.', 'Custom GPTs and agent mode are old names.'],
    },
    {
      id: 'inside-gemini',
      title: 'What’s in Gemini',
      summary: 'Gemini Notebook, Live, Canvas, Skills, tasks and more.',
      minutes: 5,
      steps: [
        {
          kind: 'read',
          title: 'A quick tour of Gemini',
          art: 'notebookSources',
          body: [
            'Gemini has its own app, and it’s also built into Google products like Gmail and Docs.',
            'Many features are free with a personal Google account. Some are only for people 18 and over, or only in certain countries, so yours may look different.',
          ],
        },
        {
          kind: 'list',
          title: 'For everyday chats',
          items: [
            { head: 'Gemini Notebook', text: 'Answers questions from documents and links you give it. You may know it as NotebookLM. Free, with limits.' },
            { head: 'Memory', text: 'Carries facts about you from one chat to the next. Free.' },
            { head: 'Deep Research', text: 'Reads lots of web pages and writes a report with links. Free, with limits.' },
            { head: 'Gemini Live', text: 'Talk out loud, or show it something with your camera. It’s free in the phone app. The newest version can also do tasks for you, but it isn’t in the UK or most of Europe yet.' },
          ],
        },
        {
          kind: 'list',
          title: 'For making things',
          items: [
            { head: 'Canvas', text: 'A panel beside the chat for documents, slides and small apps. Free.' },
            { head: 'Pictures', text: 'Makes a picture from your description, or changes a photo you add. Free, with limits.' },
            { head: 'Videos', text: 'Makes clips a few seconds long. It needs a paid plan.' },
            { head: 'Antigravity', text: 'Builds and changes apps, websites and other files on your computer. There’s a free plan with a limit.' },
          ],
        },
        {
          kind: 'list',
          title: 'For teaching it and connecting it',
          items: [
            { head: 'Skills', text: 'Saved instructions for a job you do often. They replaced **Gems** on personal accounts. Free.' },
            { head: 'Connected apps', text: 'Let Gemini use your other apps, like Google Calendar or Drive. Free.' },
            { head: 'Gemini in Gmail, Docs and Sheets', text: 'Helps you write and summarize without leaving the page. Most of it needs a paid plan.' },
          ],
        },
        {
          kind: 'list',
          title: 'For handing over a job',
          intro: 'Neither is available in the UK or most of Europe yet.',
          items: [
            { head: 'Tasks', text: 'Gemini works on a job in the background and tells you when it’s done. Free, with limits.' },
            { head: 'Scheduled tasks', text: 'The same thing, at a time you choose. Without a paid plan, they run once a day at most.' },
          ],
        },
        {
          kind: 'list',
          title: 'Where to learn more',
          intro: 'Pick one that would help you this week.',
          items: [
            { head: 'Gemini Notebook', text: '“Keep things together with projects” shows you how.' },
            { head: 'Pictures', text: '“Make pictures” shows you how.' },
            { head: 'Connected apps', text: '“Connect your apps” shows you how.' },
            { head: 'Canvas', text: '“Make a small app without coding” shows you how.' },
            { head: 'Tasks', text: '“AI that takes action” shows you how.' },
          ],
        },
        {
          kind: 'quiz',
          question: 'You have ten documents about buying a house and want answers based on them. Where do you put them?',
          options: ['Gemini Live', 'Gemini Notebook', 'Antigravity'],
          answer: 1,
          why: 'Gemini Notebook keeps your documents together and answers from them.',
        },
      ],
      recap: ['Gemini Notebook answers from your own documents.', 'Skills replaced Gems on personal accounts.', 'Some features depend on your age and country.'],
    },
  ],
};
