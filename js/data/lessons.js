/* js/data/lessons.js — lesson definitions.
   Each lesson is self-contained. Adding a new lesson = append an object here.
   Core code never needs to change.
*/

const LESSONS = [
  {
    id: 'print',
    title: 'print()',
    subtitle: 'Your first program',
    steps: [
      {
        type: 'explain',
        title: 'What is print()?',
        body: 'print() is a function. A function is a small machine that does one job for you. This one job is to show text on the screen.',
        extra: 'You do not need to understand everything at once. You just need to know that print() shows things.',
      },
      {
        type: 'build',
        pieces: ['print'],
        explain: 'print is the name of the function. It is always written in lowercase.',
        extra: 'Think of it as the label on a box: this box shows things on the screen.',
      },
      {
        type: 'build',
        pieces: ['print', '('],
        explain: '( opens the list of things you give to the function. Everything you want to show goes in here.',
        extra: 'Every opening ( needs a matching closing ) later. They work like a pair of hands.',
      },
      {
        type: 'build',
        pieces: ['print', '(', '"Hello World"'],
        explain: '"Hello World" is a string. The quotation marks tell Python "this is text, not a number or a variable." Everything between the quotes is printed exactly as written.',
        extra: 'The quotes are part of the code, not the output. You will not see them on the screen.',
      },
      {
        type: 'build',
        pieces: ['print', '(', '"Hello World"', ')'],
        explain: ') closes the list. With the line complete, Python will show Hello World on the screen.',
        extra: 'No commas, no semicolons, no extra spaces needed. Just these four pieces.',
      },
    ],
    finalTask: {
      prompt: 'Your turn. Type the line yourself and press Run.',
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