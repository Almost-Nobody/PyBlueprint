/* js/data/lessons.js — lesson definitions.
   Each lesson is self-contained. Adding a new lesson = append an object here.
   Core code never needs to change.
*/

const LESSONS = [
  {
    id: 'print',
    title: 'print Hello World',
    subtitle: 'Your first program.',
    sections: [
      {
        label: '01',
        heading: 'What is print()?',
        body: 'print() is a function — a small machine that does one job for you. Its job is to show text on the screen. Think of it like a tiny printer inside your code.',
      },
      {
        label: '02',
        heading: 'The parentheses ( )',
        body: 'The parentheses hold what you give to the function. Everything you want to show goes in here. Every opening ( needs a matching closing ). They work like a pair of hands holding your text.',
      },
      {
        label: '03',
        heading: 'The quotation marks',
        body: 'The quotes tell Python "this is text, not a number or a variable." Everything between the quotes is printed exactly as written. The quotes themselves are not printed.',
      },
      {
        label: '04',
        heading: 'Put it together',
        body: 'When you put the pieces together, you get a complete instruction. The function name, the parentheses, and the quoted text all work together to show Hello World on the screen.',
        codePreview: true,
      },
      {
        label: '05',
        heading: 'Your turn',
        body: 'Type the line yourself and press Run. The code box below uses real Python — you\'ll see the actual output.',
      },
    ],
    finalTask: {
      prompt: 'Type the line yourself and press Run.',
      starter: 'print("Hello World")',
      expected: 'Hello World',
    },
    celebration: {
      emoji: '🎉',
      title: 'You just wrote your first program.',
      message: 'You can officially call yourself a programmer.',
      continueLabel: 'Continue to Lesson 2',
    },
  },
  {
    id: 'lists',
    title: 'Lists',
    subtitle: 'Storing more than one thing at once',
    explanation:
      'A list lets you keep many items together in one place, like a shopping list. ' +
      'Complete Lesson 1 to unlock this one.',
    syntax: [],
    exampleCode: '',
    quiz: null,
    task: null,
  },
];

/** Get a lesson by index. */
export function getLesson(idx) { return LESSONS[idx]; }

/** Get all lessons. */
export function getAll() { return LESSONS; }

/** Get total lesson count. */
export function count() { return LESSONS.length; }