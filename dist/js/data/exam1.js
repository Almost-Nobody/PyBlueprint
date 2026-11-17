export const EXAM_1 = {
  id: "exam1",
  label: "EXAM 01",
  title: "Exam 1",
  sub: "Lessons 1 to 7. Total: 30 marks.",
  uses: "COVERS: Lessons 1 to 7.",
  totalMarks: 30,
  intro: {
    heading: "You are going to become a student again.",
    body: "It does not matter whether you are a student or not. Here is your test. Make sure to read the questions properly, and have fun."
  },
  instructions: [
    "Answer all questions.",
    "Parts A to D carry 1 mark each (20 marks). Part E carries 10 marks.",
    "Part B: write exactly what the program prints. If the program crashes, write error on a new line at the point where it crashes. Lines printed before the crash still count.",
    "Part C: edit the code so that it works, then press Run to test it. When a program asks for input, the exam types the answers for you. You do not type them yourself. Your program only has to ask for them with input().",
    "Part D: fill in each blank. Every blank in a question must be correct to earn the mark.",
    "Part E: you have three attempts. The marks drop with every attempt.",
    "You may change your answers until you press Submit.",
    "Your result appears after you submit. Begin."
  ],
  parts: [
    {
      id: "A",
      kind: "mcq",
      title: "Part A: Multiple choice",
      note: "Choose one answer for each question. 1 mark each.",
      questions: [
        {
          id: "A1", lesson: 4,
          prompt: "Which of the following is a string?",
          options: ['42', '4.2', '"42"', '4 + 2'],
          answer: 2,
          explain: 'Quotes make a value a string. 42 is an int, 4.2 is a float, and 4 + 2 is a calculation that gives the int 6.'
        },
        {
          id: "A2", lesson: 2,
          prompt: "Which of the following is a valid variable name?",
          options: ['my-name', '2nd_place', 'for', 'total_score'],
          answer: 3,
          explain: 'A hyphen is read as a minus sign, a name cannot start with a number, and for is one of Python\'s own special words. total_score follows every rule.'
        },
        {
          id: "A3", lesson: 4,
          prompt: "What does this program print?",
          code: 'name = "ada"\nname.upper()\nprint(name)',
          options: ['ADA', 'ada', 'Ada', 'Nothing is printed'],
          answer: 1,
          explain: 'A method does not change the original string. name.upper() creates a new string that is thrown away, so name is still ada. To keep it, write name = name.upper().'
        },
        {
          id: "A4", lesson: 3,
          prompt: "What does this program print?",
          code: 'print(2 + 3 * 4 ** 2)',
          options: ['50', '400', '196', '20'],
          answer: 0,
          explain: 'Powers come first: 4 ** 2 is 16. Then multiplication: 3 * 16 is 48. Then addition: 2 + 48 is 50.'
        },
        {
          id: "A5", lesson: 7,
          prompt: "What does this program print?",
          code: 'n = "4"\nm = int(n) * 2\nn = n * 2\nprint(m + int(n))',
          options: ['12', '16', '52', 'The program crashes'],
          answer: 2,
          explain: 'm is 8. The variable n is still text, so n * 2 repeats it and gives "44". int("44") is 44, and 8 + 44 is 52.'
        }
      ]
    },
    {
      id: "B",
      kind: "predict",
      title: "Part B: Predict the output",
      note: "Write exactly what each program prints. If it crashes, write error on a new line where it crashes. 1 mark each.",
      questions: [
        {
          id: "B1", lesson: 4,
          prompt: "What does this program print?",
          code: 'print("Hi" * 3)',
          answer: "HiHiHi",
          explain: 'Between a string and a whole number, * repeats the string.'
        },
        {
          id: "B2", lesson: 4,
          prompt: "What does this program print?",
          code: 'name = "Python"\nprint(name[0], name[-1])',
          answer: "P n",
          explain: 'name[0] is the first character and name[-1] is the last one. The comma makes print() put a space between them.'
        },
        {
          id: "B3", lesson: 3,
          prompt: "What does this program print?",
          code: 'a = 17\nb = 5\nprint(f"{a // b} r {a % b}")',
          answer: "3 r 2",
          explain: '17 // 5 is 3 whole groups, and 17 % 5 is the remainder 2. The r between the braces is ordinary text.'
        },
        {
          id: "B4", lesson: 4,
          prompt: "What does this program print?",
          code: 'word = "ab"\nprint(word * 3 + "c")\nprint(len(word * 3))',
          answer: "abababc\n6",
          explain: '* is worked out before +, so "ababab" is joined with "c". In the second line, word * 3 is "ababab", which has 6 characters.'
        },
        {
          id: "B5", lesson: 7,
          prompt: "What does this program print? The program crashes on one line. Write error on a new line at that point.",
          code: 'a = 7\nprint(a / 2)\nprint(a // 2)\nprint("Result: " + a)\nprint("done")',
          answer: "3.5\n3\nerror",
          errorWords: ["error", "typeerror"],
          explain: '7 / 2 is 3.5 and 7 // 2 is 3. Then "Result: " + a tries to glue text to a number, which crashes, so "done" is never printed.'
        }
      ]
    },
    {
      id: "C",
      kind: "fix",
      title: "Part C: Fix the bug",
      note: "Each program has at least one mistake. Edit the code until it prints the expected result, then press Run to test it. When a program asks for input, the exam types the answers for you. 1 mark each.",
      questions: [
        {
          id: "C1", lesson: 5,
          prompt: "This program should print: Hello, Ada!",
          starter: 'name = "Ada"\nprint("Hello, {name}!")',
          tests: [{ inputs: [], expected: "Hello, Ada!" }],
          mustInclude: ["{name}"],
          mustMatch: ["f[\"']"],
          mustNotInclude: [],
          solution: 'name = "Ada"\nprint(f"Hello, {name}!")',
          explain: 'Without the f before the opening quote, the braces are plain text.'
        },
        {
          id: "C2", lesson: 2,
          prompt: "This program should print: Ada",
          starter: 'my-name = "Ada"\nprint(my-name)',
          tests: [{ inputs: [], expected: "Ada" }],
          mustInclude: [],
          mustMatch: [],
          mustNotInclude: ["my-name", "print(\"Ada\")", "print('Ada')"],
          solution: 'my_name = "Ada"\nprint(my_name)',
          explain: 'A hyphen is not allowed in a variable name, because Python reads it as a minus sign. Use an underscore.'
        },
        {
          id: "C3", lesson: 7,
          prompt: "This program asks for an age and should print the age next year. For the answer 20 it should print: Next year you will be 21",
          starter: 'age = input("Age: ")\nprint(f"Next year you will be {age + 1}")',
          tests: [
            { inputs: ["20"], expected: "Next year you will be 21" },
            { inputs: ["7"], expected: "Next year you will be 8" }
          ],
          mustInclude: ["int("],
          mustMatch: [],
          mustNotInclude: [],
          solution: 'age = int(input("Age: "))\nprint(f"Next year you will be {age + 1}")',
          explain: 'input() always gives text, so age + 1 tries to add a number to text. int() converts the answer first.'
        },
        {
          id: "C4", lesson: 3,
          prompt: "This program converts minutes to hours and minutes. For the answer 135 it should print: 2 h 15 min",
          starter: 'total = int(input("Minutes: "))\nhours = total % 60\nminutes = total // 60\nprint(f"{hours} h {minutes} min")',
          tests: [
            { inputs: ["135"], expected: "2 h 15 min" },
            { inputs: ["200"], expected: "3 h 20 min" }
          ],
          mustInclude: ["//", "%"],
          mustMatch: [],
          mustNotInclude: [],
          solution: 'total = int(input("Minutes: "))\nhours = total // 60\nminutes = total % 60\nprint(f"{hours} h {minutes} min")',
          explain: '// gives the number of whole hours and % gives the minutes left over. The two operators were swapped.'
        },
        {
          id: "C5", lesson: 7,
          prompt: "This program should print a total price. For the answers 3.5 and 4 it should print: Total: 14.00",
          starter: 'price = input("Price: ")\nqty = input("Quantity: ")\ntotal = price * qty\nprint("Total: {total:.2f}")',
          tests: [
            { inputs: ["3.5", "4"], expected: "Total: 14.00" },
            { inputs: ["2.5", "3"], expected: "Total: 7.50" }
          ],
          mustInclude: ["float("],
          mustMatch: ["f[\"']"],
          mustNotInclude: [],
          solution: 'price = float(input("Price: "))\nqty = int(input("Quantity: "))\ntotal = price * qty\nprint(f"Total: {total:.2f}")',
          explain: 'There are three mistakes. The price must be converted with float() because it has decimals. The quantity must be converted too. And the last line needs the f before the quote.'
        }
      ]
    },
    {
      id: "D",
      kind: "gaps",
      title: "Part D: Fill in the gaps",
      note: "Type the missing piece into each blank (____). Every blank in a question must be correct to earn the mark. 1 mark each.",
      questions: [
        {
          id: "D1", lesson: 1,
          prompt: "Fill in the blank so that the program prints: Hello World",
          code: '____("Hello World")',
          blanks: [{ accept: ["print"] }],
          expectedOutput: "Hello World",
          explain: 'print is the function that shows text on the screen.'
        },
        {
          id: "D2", lesson: 2,
          prompt: "Fill in the blank so that the first line is a comment.",
          code: '____ Store the score\nscore = 10',
          blanks: [{ accept: ["#"] }],
          expectedOutput: "",
          explain: 'Everything after a # on the same line is ignored by Python.'
        },
        {
          id: "D3", lesson: 5,
          prompt: "Fill in the blank so that the program prints: Price: 4.50",
          code: 'price = 4.5\nprint(f"Price: {price____}")',
          blanks: [{ accept: [":.2f"] }],
          expectedOutput: "Price: 4.50",
          explain: ':.2f after the name shows the number with two digits after the decimal point.'
        },
        {
          id: "D4", lesson: 7,
          prompt: "The person types 20. Fill in the blanks so that the program prints: In 5 years: 25",
          code: 'age = ____(input("Age: "))\nprint(f"In 5 years: {age ____ 5}")',
          blanks: [{ accept: ["int"] }, { accept: ["+"] }],
          inputs: ["20"],
          expectedOutput: "In 5 years: 25",
          explain: 'int() converts the typed text to a whole number, and + adds 5 to it.'
        },
        {
          id: "D5", lesson: 3,
          prompt: "Fill in the four blanks so that the program prints: 1:2:5",
          code: 'total_seconds = 3725\nhours = total_seconds ____ 3600\nrest = total_seconds ____ 3600\nminutes = rest ____ 60\nseconds = rest ____ 60\nprint(f"{hours}:{minutes}:{seconds}")',
          blanks: [{ accept: ["//"] }, { accept: ["%"] }, { accept: ["//"] }, { accept: ["%"] }],
          expectedOutput: "1:2:5",
          explain: '// gives whole hours (1). % gives what is left after the hours (125 seconds). The same two steps on 125 give 2 minutes and 5 seconds.'
        }
      ]
    }
  ],
  project: {
    id: "E",
    title: "Part E: Project (10 marks)",
    name: "Bill splitter",
    prompt: "Write a program that splits a restaurant bill.\n\nThe program asks three questions, in this order:\n1. the bill (it may have decimals)\n2. the tip percent (a whole number)\n3. the number of people (a whole number)\n\nIt then prints exactly three lines: the tip, the total (bill plus tip), and the amount each person pays. Each line starts with its label (Tip, Total, Each), then a colon and a space, exactly as in the example. Every amount is shown with two decimals.\n\nFor the answers 100, 10 and 4 the program prints:",
    exampleInputs: ["100", "10", "4"],
    exampleOutput: "Tip: 10.00\nTotal: 110.00\nEach: 27.50",
    starter: "",
    hearts: 3,
    marksByAttempt: [10, 5, 3],
    visibleTest: { inputs: ["100", "10", "4"], expected: "Tip: 10.00\nTotal: 110.00\nEach: 27.50" },
    hiddenTests: [
      { inputs: ["60", "20", "3"], expected: "Tip: 12.00\nTotal: 72.00\nEach: 24.00" },
      { inputs: ["75.5", "20", "2"], expected: "Tip: 15.10\nTotal: 90.60\nEach: 45.30" }
    ],
    mustInclude: ["float(", ":.2f"],
    mustMatch: [],
    mustNotInclude: [],
    feedback: {
      runtimeError: "Your program stopped with an error. The message is shown below.",
      visibleMismatch: "Test failed. For the answers {inputs}, the expected output was:\n{expected}\n\nYour program printed:\n{actual}",
      hiddenMismatch: "Your program passed the first test but failed another one. Check that it works for any numbers.",
      sourceMissing: "Your program must convert the bill with float() and show amounts with :.2f.",
      noHearts: "No attempts left. Part E scores 0 marks."
    },
    solution: 'bill = float(input("Bill: "))\npercent = int(input("Tip percent: "))\npeople = int(input("People: "))\ntip = bill * percent / 100\ntotal = bill + tip\neach = total / people\nprint(f"Tip: {tip:.2f}")\nprint(f"Total: {total:.2f}")\nprint(f"Each: {each:.2f}")'
  },
  scoring: {
    pass: 10,
    stamps: [
      { min: 0,  max: 9,  label: "FAILED",                  tone: "fail" },
      { min: 10, max: 14, label: "BARELY PASSED",           tone: "pass" },
      { min: 15, max: 24, label: "PASSED",                  tone: "pass" },
      { min: 25, max: 30, label: "PASSED WITH DISTINCTION", tone: "pass" }
    ]
  },
  resultMessages: []
};
