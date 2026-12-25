export type ToolId = 'claude' | 'chatgpt' | 'gemini';

export type ModuleId = 'basics' | 'asking' | 'safety' | 'everyday' | 'work' | 'tasks' | 'spreadsheets' | 'skills' | 'agents' | 'coding' | 'connect' | 'further' | 'features';

/** Koala poses drawn in components/Koala.tsx */
export type Pose = 'wave' | 'chat' | 'shield' | 'mug' | 'laptop' | 'briefcase' | 'sheet' | 'recipe' | 'clipboard' | 'code' | 'plug' | 'telescope' | 'map' | 'cheer';

/** Pictures drawn in components/Art.tsx. A picture shrinks when the words need the room, but it always shows. */
export type ArtName =
  | 'spamFilter'
  | 'creations'
  | 'nextWord'
  | 'wordByWord'
  | 'newHelper'
  | 'casualText'
  | 'promptBox'
  | 'matchThis'
  | 'draft'
  | 'asksBack'
  | 'freshPage'
  | 'voice'
  | 'ghostBook'
  | 'postcard'
  | 'trainingOff'
  | 'temporaryChat'
  | 'clonedVoice'
  | 'callBack'
  | 'prepare'
  | 'fridge'
  | 'weekMenu'
  | 'mapCheck'
  | 'plainEnglish'
  | 'quoteLine'
  | 'blankMessage'
  | 'tutor'
  | 'nextStep'
  | 'workRules'
  | 'workBadge'
  | 'signature'
  | 'beforeSend'
  | 'formula'
  | 'sheetCopy'
  | 'askToRecord'
  | 'notStated'
  | 'mainMessage'
  | 'everyFriday'
  | 'recipeCard'
  | 'pickCard'
  | 'cafeReview'
  | 'textFile'
  | 'editCard'
  | 'checkCard'
  | 'projectFolder'
  | 'research'
  | 'connectedApps'
  | 'hiddenOrder'
  | 'receipts'
  | 'labelPicture'
  | 'agentLoop'
  | 'approvePlan'
  | 'nightShift'
  | 'manyHelpers'
  | 'splitUp'
  | 'passAlong'
  | 'makeCheck'
  | 'compareTries'
  | 'onePlug'
  | 'allowOnce'
  | 'fridgeLight'
  | 'checkHook'
  | 'memoryNotes'
  | 'smallApp'
  | 'toolbox'
  | 'searchUsed'
  | 'taskSort'
  | 'jobBrief'
  | 'customerReply'
  | 'longDocument'
  | 'weighUp'
  | 'projectPlan'
  | 'howToGuide'
  | 'sortComments'
  | 'redPen'
  | 'practiceTalk'
  | 'whoDidWhat'
  | 'resume'
  | 'codeAgent'
  | 'projectFiles'
  | 'renameFiles'
  | 'instructionFile'
  | 'savePoints'
  | 'weeklyHabit'
  | 'threeDoors'
  | 'reportSteps'
  | 'sameJobs'
  | 'whichFits'
  | 'sameForm'
  | 'connectorList'
  | 'hookParts'
  | 'allFour'
  | 'plantPhoto'
  | 'filePoints'
  | 'koalaCard'
  | 'chatCoworkCode'
  | 'plusMenu'
  | 'notebookSources';

/**
 * Paragraphs, intros, notes, list text, steps and explanations (`why`) may use **double stars** for bold.
 * Titles, chat turns, comparisons, quiz questions and options, prompts and recaps are shown as typed.
 * To point to another lesson, write “Lesson title” shows you how. For a module, write the **Module title** module. Tests check both names.
 * Headings (`title` or `question`) must be unique within a lesson: they mark the reader's place.
 */
export type Step =
  | { kind: 'read'; title: string; body: string[]; art?: ArtName }
  | { kind: 'list'; title: string; intro?: string; items: { head: string; text: string }[]; art?: ArtName }
  | { kind: 'chat'; title: string; intro?: string; turns: { who: 'you' | 'ai'; text: string }[]; note?: string }
  | { kind: 'compare'; title: string; weak: string; better: string; why: string }
  /** Instructions that differ between assistants. */
  | { kind: 'how'; title: string; intro?: string; tools: Record<ToolId, string[]>; note?: string }
  | { kind: 'quiz'; question: string; options: string[]; answer: number; why: string }
  | { kind: 'try'; title: string; intro: string; prompt: string; art?: ArtName };

export type Lesson = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  steps: Step[];
  /** Shown on the finish screen. */
  recap: string[];
};

/** A group of lessons on one topic. */
export type Module = {
  id: ModuleId;
  title: string;
  summary: string;
  pose: Pose;
  /** Backdrop behind the koala. Used in light and dark themes, so keep it pale enough for dark text. */
  color: string;
  lessons: Lesson[];
};

export const TOOLS: Record<ToolId, { name: string; company: string; url: string }> = {
  claude: { name: 'Claude', company: 'Anthropic', url: 'https://claude.ai' },
  chatgpt: { name: 'ChatGPT', company: 'OpenAI', url: 'https://chatgpt.com' },
  gemini: { name: 'Gemini', company: 'Google', url: 'https://gemini.google.com' },
};

export const TOOL_IDS: ToolId[] = ['claude', 'chatgpt', 'gemini'];

/** When the product steps and plan details were last checked against each company's help pages. */
export const FACTS_CHECKED = 'December 2026';
