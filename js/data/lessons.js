export const LESSONS = [
  {
    id: "01",
    label: "LESSON 01",
    title: 'print("Hello World")',
    titleIsCode: true,
    sub: "Your first program. By the end you will know what every single character in this line does.",
    uses: "USES: nothing. Start here.",
    blueprint: {
      code: [
        { t: "print", kind: "func", note: "A built-in function. Its one job: show text on the screen." },
        { t: "(", kind: "paren", note: "Opening parenthesis. Says: here comes what I give the function." },
        { t: '"', kind: "quote", note: "Opening quotation mark. Says: text starts here." },
        { t: "Hello World", kind: "text", note: "The actual text (a string). The screen will show exactly this." },
        { t: '"', kind: "quote", note: "Closing quotation mark. Says: text ends here. Must match the opener." },
        { t: ")", kind: "paren", note: "Closing parenthesis. Every ( needs one. Missing it = SyntaxError." }
      ]
    },
    sections: [
      { num: "01", title: "What is print( )?", body: "print( ) is a function — a small machine with one job. You put something between its parentheses and it shows that on the screen. Think of it as a tiny printer inside your code.", code: 'print("I am a programmer now")' },
      { num: "02", title: "The parentheses ( )", body: "Parentheses hold what you give the function. Everything you want shown goes inside them. Every opening ( needs a matching closing ), like a pair of hands holding your text.", code: "print( )   # legal, prints nothing" },
      { num: "03", title: 'The quotation marks " "', body: "Quotation marks wrap text so Python knows it is text, not a command. Text wrapped in quotes is called a string. An opened quote must be closed with the same kind of quote. Python accepts both double quotes and single quotes — they do exactly the same thing. Pick one style and stay consistent.", code: `print("double")   print('single')   # both work` },
      { num: "04", title: "Put it together", body: "Function name, open parenthesis, string, close parenthesis. That is the whole spell. Old Python (version 2) wrote it without parentheses — that habit is dead. Modern Python always uses print().", oldnew: { old: 'print "Hello   # Python 2, dead', new: 'print("Hello")  # Python 3, modern' } }
    ],
    tryIt: { intro: "You cannot break anything permanently. Change the text between the quotes and press Run. Watch what changes.", starter: 'print("Hello World")' },
    task: { prompt: "Type this exactly, from memory if you can, and run it:", target: 'print("Hello World")', expected: "Hello World", hint: "Structure: print, open (, a quote, the text Hello World, a quote, close ).", solution: 'print("Hello World")' },
    celebrate: "You just wrote your first program. You can officially call yourself a programmer."
  },
  {
    id: "02",
    label: "LESSON 02",
    title: "Comments & Variables",
    titleIsCode: false,
    sub: "Leave notes for humans. Give information a place to live.",
    uses: "USES: print(), quotation marks.",
    blocks: [
      { type: "section", num: "01", title: "A little more than Hello, World!", body: "Last lesson you made Python display text. Now imagine a program that must remember a name. Typing it into every line means hunting every copy when it changes. Python has a better way: comments to explain code, variables to remember things." },
      { type: "blueprint", intro: "Blueprint 1 of 2 — the comment. Tap each piece.", code: [
        { t: "#", kind: "comment", note: "The comment symbol. Everything after it on this line is for humans only." },
        { t: " Store a name", kind: "comment", note: "The note itself. Python skips it completely when running." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Your old friend from Lesson 1: shows text on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis — what follows is given to print." },
        { t: '"Hello World!"', kind: "string", note: "A string: text in quotes. This part DOES run." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "02", title: "Comments: notes for humans", body: "A comment is a margin note in a textbook: it helps the reader, it is not part of the text. When Python meets a #, it ignores the rest of that line. The note never appears in the output and never changes what the program does.", code: '# This is a comment\nprint("Hello World!")' },
      { type: "section", num: "03", title: "The one-line rule", body: "The # silences only the rest of ITS OWN line. The next line is normal code again. Want a comment on a new line? Start that line with its own #. Comments for your future self are allowed, and encouraged.", code: '# a comment\nprint("runs!")\n# this line is safe now' },
      { type: "blueprint", intro: "Blueprint 2 of 2 — the variable. Tap each piece.", code: [
        { t: "name", kind: "var", note: "A variable: a labelled box. The label is the name you choose." },
        { t: " = ", kind: "assign", note: "Assignment. NOT equals in the math sense. It means: put the right side into the box on the left." },
        { t: '"Alex"', kind: "string", note: "The value going into the box. Here: text." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Show something on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: "name", kind: "var", note: "We pass the LABEL, not the text. Python opens the box and shows what is inside." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "04", title: "Variables: labelled boxes", body: "The label stays, the contents can change — that is why they are called variables. Assign a second time and the old contents are replaced, not added.", code: 'name = "Alex"\nprint(name)\nname = "Sam"\nprint(name)' },
      { type: "section", num: "05", title: "Boxes hold more than text", body: "Boxes also hold whole numbers and decimals. The technical names come in Lesson 3. For now: same label-and-value idea, different contents.", code: 'name = "Alex"\nage = 20\nheight = 1.75\nprint(name)\nprint(age)\nprint(height)' },
      { type: "section", num: "06", title: "Naming your boxes", body: "A name cannot start with a number, cannot contain spaces or hyphens (use underscores), and upper/lower case are different boxes. Name boxes after what they hold: age, height, name beat x, y, z every time.", code: 'favorite_color = "Blue"\nstudent_name = "Sam"\n# 2name and my-name would crash: bad names' },
      { type: "section", num: "07", title: "Putting them together", body: "Comments explain, variables store, print shows. One job each. This trio is how real programs are written — just with more boxes and more notes.", code: "# Store the student's name\nname = \"Alex\"\n\n# Store the student's age\nage = 20\n\nprint(name)\nprint(age)" }
    ],
    tryIt: { intro: "Four experiments. 1) Change \"Alex\" to your own name and Run. 2) Rename the variable to student everywhere and Run. 3) Delete the comment line and Run — does anything break? 4) Add name = \"Sam\" after the first line and Run. Which name shows, and why?", starter: '# Store a name\nname = "Alex"\nprint(name)' },
    task: {
      prompt: "Store three pieces of information in three variables:\n1. your name (text, in quotes)\n2. your age (a number, no quotes)\n3. your favourite subject (text, in quotes)\nThen print each variable on its own line, and include at least one comment in your code explaining what you are storing.",
      minLines: 3,
      sourceMustInclude: ["#", "="],
      hint: "Three boxes: name = \"...\", age = 12 (numbers need no quotes), subject = \"...\". Then print(name), print(age), print(subject). Plus one line starting with #.",
      solution: '# My information\nname = "Alex"\nage = 20\nsubject = "Python"\nprint(name)\nprint(age)\nprint(subject)'
    },
    celebrate: "Two lessons down. You can now leave notes for humans and give information a home. Next: Numbers & Mathematics — calculator enthusiasm, considerably less need for a battery."
  },
  {
    id: "03",
    label: "LESSON 03",
    title: "Numbers & Mathematics",
    titleIsCode: false,
    sub: "Now we do maths. Don't worry, Python does the hard part.",
    uses: "USES: print(), variables, comments.",
    blocks: [
      { type: "section", num: "01", title: "Python is a calculator", body: "You might think you already know maths. Fine. We will go through it from scratch anyway, because Python has its own symbols for it. First rule: numbers do NOT need quotation marks. Quotes are only for text. Write 7 + 3 and Python simply calculates it." },
      { type: "blueprint", intro: "Blueprint 1 of 2: a calculation. Tap each piece.", code: [
        { t: "print", kind: "func", note: "Shows something on screen, as always." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: "7", kind: "number", note: "A number. No quotes, so Python treats it as a number, not text." },
        { t: " + ", kind: "operator", note: "An operator: a symbol that tells Python what to do with the numbers. This one adds." },
        { t: "3", kind: "number", note: "Another number." },
        { t: ")", kind: "paren", note: "Close parenthesis. Python works out 7 + 3 first, then prints 10." }
      ] },
      { type: "section", num: "02", title: "Two kinds of numbers", body: "Python has two main kinds of numbers. Integers (int) are whole numbers like 5 or 7. Floats are numbers with a decimal point, like 5.5 or 6.73. Quotes change everything: 5 is a number, but \"5\" is text that only looks like one. You will learn how to switch between them later.", code: 'print(5)\nprint(6.73)\nprint("5")', out: '5\n6.73\n5' },
      { type: "section", num: "03", title: "Add, subtract, multiply", body: "+ adds, - subtracts, and * multiplies. Multiply is a star, not an x, because x is a letter and could be a variable name.", code: 'print(8 + 2)\nprint(8 - 2)\nprint(8 * 2)', out: '10\n6\n16' },
      { type: "section", num: "04", title: "Division", body: "/ divides. In modern Python it always gives a float, even when the answer is whole. So 10 / 2 is 5.0, not 5. That is normal, not a bug. One more thing: dividing by zero is impossible, even for Python. It stops with an error. That is fine, errors are not scary.", code: 'print(10 / 2)\nprint(7 / 2)', out: '5.0\n3.5' },
      { type: "section", num: "05", title: "Sharing cookies: // and %", body: "There are 7 cookies and 2 people. Each person gets 3 cookies, and 1 is left over. // gives the 3 (how many whole cookies each). % gives the 1 (what is left over). The % symbol is called modulo, and it has nothing to do with percentages here.", code: 'print(7 // 2)\nprint(7 % 2)', out: '3\n1' },
      { type: "blueprint", intro: "Blueprint 2 of 2: the leftover. Tap each piece.", code: [
        { t: "leftover", kind: "var", note: "A variable to hold the answer." },
        { t: " = ", kind: "assign", note: "Put the right side into the box on the left." },
        { t: "7", kind: "number", note: "The cookies." },
        { t: " % ", kind: "operator", note: "Modulo: gives what is left over after dividing. NOT percent." },
        { t: "2", kind: "number", note: "The people." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Show something on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: "leftover", kind: "var", note: "Python opens the box and shows what is inside: 1." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "06", title: "Powers", body: "Two stars mean 'to the power of'. 2 ** 3 is 2 * 2 * 2, which is 8.", code: 'print(2 ** 3)\nprint(5 ** 2)', out: '8\n25' },
      { type: "section", num: "07", title: "Order of operations", body: "Python follows the same order as school maths: powers first, then multiply and divide, then add and subtract. Brackets let you choose your own order, and Python always does what is inside them first.", code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)', out: '14\n20' },
      { type: "quiz", num: "08", title: "Quick quiz: which is bigger?", question: "Which one gives the bigger answer? Decide first, then check.", options: [
        { code: "2 + 3 * 4", correct: false },
        { code: "(2 + 3) * 4", correct: true }
      ], right: "Correct! The brackets force 2 + 3 to happen first, so it is 5 * 4 = 20. The other one is 2 + 12 = 14.", wrong: "Hmm, check again. Python went to school too, and multiplication goes before addition. Work out 3 * 4 first and see what happens." },
      { type: "section", num: "09", title: "Maths with variables", body: "Variables can hold numbers, and you can calculate with them. The line age = age + 1 looks strange at first, because nothing can equal itself plus one. Remember: = does not mean equals, it means 'put into the box'. Python works out the right side first (old age plus 1), then puts the result back in the box.", code: '# Birthday!\nage = 20\nage = age + 1\nprint(age)', out: '21' }
    ],
    tryIt: { intro: "Four experiments. 1) Change 17 and 5 to other numbers and Run. 2) Change // to / and see what changes. 3) Change % to ** and Run. 4) Add print(apples + people * 2) at the bottom. Guess the answer BEFORE you press Run.", starter: 'apples = 17\npeople = 5\nprint(apples // people)\nprint(apples % people)' },
    task: {
      prompt: "A video is 135 minutes long.\n1. Store 135 in a variable called total_minutes\n2. Use // to work out how many full hours it is\n3. Use % to work out how many minutes are left over\nPrint both answers, one per line.",
      expectedOutput: "2\n15",
      sourceMustInclude: ["//", "%"],
      hint: "There are 60 minutes in an hour. total_minutes // 60 gives the hours, and total_minutes % 60 gives the leftover minutes.",
      solution: 'total_minutes = 135\nhours = total_minutes // 60\nminutes = total_minutes % 60\nprint(hours)\nprint(minutes)'
    },
    celebrate: "Lesson 3 complete. Python can now do your maths homework, but you still have to understand it. That's the deal. Next: Strings, the art of handling text."
  }
];
