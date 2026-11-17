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
    task: {
      prompt: "Write a print function that shows any text on screen. Anything is fine — your name, a favourite word, a greeting to the world, a joke, a single letter. As long as your code runs and shows something, you pass.",
      minLines: 1,
      sourceMustInclude: ["print("],
      hint: "Type print( followed by text in quotes, then ). Example: print(\"Hi there\"). Any text works.",
      solution: 'print("Hello World")'
    },
    celebrate: "You just wrote your first program. You can officially call yourself a programmer."
  },
  {
    id: "02",
    label: "LESSON 02",
    title: "Comments & Variables",
    titleIsCode: false,
    sub: "Leave notes for humans. Give information a place to live.",
    uses: "USES: print( ), quotation marks.",
    blocks: [
      { type: "section", num: "01", title: "Two new tools", body: "Programs need to remember things, and humans need notes. Comments are notes for people reading your code. Variables are how your code remembers information. Two small tools, and you will use both in every program you ever write." },
      { type: "blueprint", intro: "Blueprint 1 of 2: the comment. Tap each piece.", code: [
        { t: "#", kind: "comment", note: "The comment symbol. Everything after it on this line is for humans only." },
        { t: " Say hello", kind: "comment", note: "The note itself. Python skips it completely when running." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Your old friend from Lesson 1: shows text on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis. What follows is given to print." },
        { t: '"Hello World!"', kind: "string", note: "A string: text in quotes. This part DOES run." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "02", title: "Comments: notes for humans", body: "A comment is a note written inside your code for people, not for Python. Think of a note in the margin of a textbook: it helps you understand the page, but it is not part of the book. When Python meets a #, it ignores the rest of that line. Future you will be grateful for good comments. Future you may also wonder what past you was thinking. Both are normal.", code: '# This is a comment\nprint("Hello World!")', out: "Hello World!", tip: "A # only silences the rest of ITS OWN line. The next line is normal code again, so a comment on a new line needs its own #.", oldnew: { oldLabel: "CRASHES", newLabel: "SAFE", old: '# a comment\nprint("runs!")\nThis line crashes', new: '# a comment\nprint("runs!")\n# this line is safe' } },
      { type: "blueprint", intro: "Blueprint 2 of 2: the variable. Tap each piece.", code: [
        { t: "name", kind: "var", note: "A variable: a labelled box. The label is the name you choose." },
        { t: " = ", kind: "assign", note: "Assignment. NOT equals in the maths sense. It means: put the right side into the box on the left." },
        { t: '"Alex"', kind: "string", note: "The value going into the box. Here: text." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Show something on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: "name", kind: "var", note: "We pass the LABEL, not the text. Python opens the box and shows what is inside." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "03", title: "Variables: labelled boxes", body: "A variable is a labelled box. The label stays; the contents can change. That is literally why they are called variables: their value can vary. Assign a second time and the old contents are replaced, not added. Press the button below to watch the box change.", code: 'name = "Alex"\nprint(name)\nname = "Sam"\nprint(name)', out: "Alex\nSam" },
      { type: "varbox", label: "name", steps: [ { code: 'name = "Alex"', value: '"Alex"' }, { code: 'name = "Sam"', value: '"Sam"' } ] },
      { type: "section", num: "04", title: "Boxes can hold more than text", body: "So far our box holds text. Boxes can also hold whole numbers and decimal numbers. You do not need the technical names yet; those come in Lesson 3. For now, just see it: same label-and-value idea, different kinds of contents.", code: 'name = "Alex"\nage = 20\nheight = 1.75\nprint(name)\nprint(age)\nprint(height)', out: "Alex\n20\n1.75" },
      { type: "section", num: "05", title: "Naming your boxes", body: "Rules: a name cannot start with a number; no spaces or hyphens (use underscores); upper and lower case are different boxes (name and Name are two boxes); and you cannot use Python's own special words like if or for as names. Advice: name boxes after what they hold. x, y, z tell nobody anything, while age, height and name tell the story at a glance.", code: 'favorite_color = "Blue"   # good\n2name = "bad"             # starts with a number\nmy-name = "bad"           # hyphen is not allowed', displayOnly: true },
      { type: "quiz", num: "06", title: "Quick quiz: which name is valid?", question: "Only one of these is a legal variable name. Decide first, then check.", options: [
        { code: "2name", correct: false },
        { code: "my-name", correct: false },
        { code: "my_name", correct: true }
      ], right: "Correct! Letters and underscores are fine, and it does not start with a number.", wrong: "Not quite. Remember: no starting with a number, and no hyphens. Python reads a hyphen as a minus sign." },
      { type: "section", num: "07", title: "Putting them together", body: "Comments explain, variables store, print shows. Each part has one job. This exact trio is how real programs are written, just with more boxes and more notes.", code: "# Store the student's name\nname = \"Alex\"\n\n# Store the student's age\nage = 20\n\nprint(name)\nprint(age)", out: "Alex\n20" }
    ],
    tryIt: { intro: "Four experiments. 1) Change \"Alex\" to your own name and Run. 2) Rename the variable to student everywhere and Run. 3) Delete the comment line and Run. Does anything break? 4) On the line right after name = \"Alex\" (before print), add name = \"Sam\" and Run. Which name shows, and why?", starter: '# Store a name\nname = "Alex"\nprint(name)' },
    task: {
      prompt: "Store three pieces of information in three variables:\n1. your name (text, in quotes)\n2. your age (a number, no quotes)\n3. your favourite subject (text, in quotes)\nThen print each variable on its own line, and include at least one comment in your code explaining what you are storing.",
      minLines: 3,
      sourceMustInclude: ["#", "="],
      hint: "Three boxes: name = \"...\", age = 12 (numbers need no quotes), subject = \"...\". Then print(name), print(age), print(subject). Plus one line starting with #.",
      solution: '# My information\nname = "Alex"\nage = 20\nsubject = "Python"\nprint(name)\nprint(age)\nprint(subject)'
    },
    celebrate: "Two lessons down. Your code can now leave notes for humans and store data in named boxes. Next up: maths, where Python does the arithmetic and you get the credit."
  },
  {
    id: "03",
    label: "LESSON 03",
    title: "Numbers & Mathematics",
    titleIsCode: false,
    sub: "Now we do maths. Don't worry, Python does the hard part.",
    uses: "USES: print( ), variables, comments.",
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
  },
  {
    id: "04",
    label: "LESSON 04",
    title: "Strings",
    titleIsCode: false,
    sub: "Text is more than words in quotes. Learn to join it, measure it, and reshape it.",
    uses: "USES: print( ), variables, quotation marks, the * operator from Lesson 3.",
    blocks: [
      { type: "section", num: "01", title: "Strings are text", body: "Anything inside quotation marks is a string. A string is Python's word for text: names, sentences, even a single letter. You have used strings in every lesson so far. Now you learn what you can do with them. Look at the second line below: \"123\" has quotes, so it is text that happens to look like a number, not a number you can do maths with.", code: 'print("Python")\nprint("123")\nprint("hello there!")', out: "Python\n123\nhello there!", metaphor: "A string is like one row of cells in a spreadsheet. Each cell holds exactly one character: a letter, a space, a digit or a symbol. The cells are in a fixed order, and each one has a position. Where it stops working: in a spreadsheet you can retype a single cell. In Python you can't edit a string in place. You make a new string instead. You will see this in Step 08." },
      { type: "section", num: "02", title: "Single or double quotes", body: "Python accepts both \"double\" and 'single' quotes, and they do the same job. Pick one style and stay consistent. The only rule: the quote that opens the string must be the same kind that closes it. Having both lets you put one kind of quote inside the other.", code: 'print("It\'s a nice day")\nprint(\'She said "hi"\')', out: 'It\'s a nice day\nShe said "hi"', tip: "If your text contains an apostrophe (like It's), wrap it in double quotes. If it contains double quotes, wrap it in single quotes." },
      { type: "blueprint", intro: "Blueprint 1 of 2: joining. Tap each piece.", code: [
        { t: "full", kind: "var", note: "A variable: the box that will hold the joined text." },
        { t: " = ", kind: "assign", note: "Put the right side into the box on the left." },
        { t: "first", kind: "var", note: "A variable holding the first name. Python opens the box and uses what is inside." },
        { t: " + ", kind: "operator", note: "Between two strings, + means 'glue together', not 'add'." },
        { t: '" "', kind: "string", note: "A string containing one space. Python does NOT add spaces for you, so the space is its own piece." },
        { t: " + ", kind: "operator", note: "Another glue." },
        { t: "last", kind: "var", note: "A variable holding the last name." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Show something on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: "full", kind: "var", note: "Python opens the box and shows the joined text." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "03", title: "Joining strings with +", body: "You already know + adds numbers. Put it between two strings and it joins them into one new string. You don't need to remember the technical word for this. Just remember the idea: glue.", code: 'first = "Ada"\nlast = "Lovelace"\nprint(first + " " + last)', out: "Ada Lovelace", tip: "Remove the \" \" and you get AdaLovelace. No space appears unless you put one there." },
      { type: "section", num: "04", title: "The comma in print( )", body: "There is a second way to put text side by side, and you may have seen it: a comma between things inside print( ). It looks like + but it does a different job. + makes one new string and adds no space. The comma does not join anything. It hands print( ) several separate things, and print( ) puts a space between them when it shows them. That is why the comma can show a number next to text, which + cannot do.", code: 'print("Hello", "World")\nprint("Age:", 20)', out: "Hello World\nAge: 20", tip: "For now, use the comma only inside print( ). Why a comma behaves differently in other places is a story for a later lesson." },
      { type: "section", num: "05", title: "Repeating with *", body: "In Lesson 3, * multiplied numbers. Between a string and a whole number, it repeats the string. The same symbol does a different job depending on what is next to it. That is common in Python, and you will meet it again.", code: 'print("ha" * 3)\nprint("-" * 20)', out: "hahaha\n--------------------" },
      { type: "blueprint", intro: "Blueprint 2 of 2: measuring. Tap each piece.", code: [
        { t: "name", kind: "var", note: "A variable: the box holding the text we will measure." },
        { t: " = ", kind: "assign", note: "Put the right side into the box on the left." },
        { t: '"Python"', kind: "string", note: "The text going into the box. Six characters." },
        { t: "", kind: "break" },
        { t: "print", kind: "func", note: "Show something on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis for print." },
        { t: "len", kind: "func", note: "A function that measures. Short for length." },
        { t: "(", kind: "paren", note: "Open parenthesis for len. What goes inside is what gets measured." },
        { t: "name", kind: "var", note: "Python opens the box and measures the text inside." },
        { t: ")", kind: "paren", note: "Close len. Python replaces len(name) with the number it found: 6." },
        { t: ")", kind: "paren", note: "Close print. Print shows that number." }
      ] },
      { type: "section", num: "06", title: "How long is it? len( )", body: "len( ) is a function, like print( ). You put a string between its brackets and it gives you back the length: how many characters (cells) it has.", code: 'name = "Python"\nprint(len(name))\nprint(len("Hi there"))', out: "6\n8", tip: "Spaces count as characters. \"Hi there\" has 8: two for Hi, one space, five for there.", metaphor: "len( ) is counting the filled cells in the row." },
      { type: "section", num: "07", title: "Positions start at 0", body: "Every character has a position, and Python starts counting at 0, not 1. The first character is at position 0. To grab one character, write the string, then the position in square brackets. A negative number counts from the end, so name[-1] is always the last character, without needing to know the length.", code: 'name = "Python"\nprint(name[0])\nprint(name[5])\nprint(name[-1])', out: "P\nn\nn", tip: "name[6] is an error, because there is no position 6: a 6-letter word has positions 0 to 5. Beginners hit this constantly, and it is a good first error to see on purpose.", metaphor: "Go back to the row of spreadsheet cells. Where it stops working: a spreadsheet labels its first cell 1 (or A). Python labels it 0, because the position means 'how many steps from the start'. The first character is 0 steps away." },
      { type: "letterrow", word: "Python" },
      { type: "section", num: "08", title: "Counting from the end", body: "Positive positions count from the left, starting at 0. Negative positions count from the right, and the last character is -1 (not -0, because -0 is just 0, and that spot is already taken). So name[-1] is always the last character, name[-2] the one before it, and in a 6-letter word name[-6] is the first. The grey numbers in the letter row above are exactly this idea, drawn.", code: 'name = "Python"\nprint(name[-1])\nprint(name[-2])\nprint(name[-6])', out: "n\no\nP", tip: "You never need the length to get the last character. name[-1] works on every string, forever.", metaphor: "A queue of people: you can number them from the front (0, 1, 2) or from the back (-1 is the last person in the queue)." },
      { type: "section", num: "09", title: "Methods: upper( ), lower( ), title( )", body: "A method is a function that belongs to a string. You write the string, then a dot, then the method name. .upper( ) always makes every letter uppercase. .lower( ) always makes every letter lowercase. .title( ) makes the first letter of each word uppercase and the rest lowercase. Look at the last line of the output: name is still the original.", code: 'name = "ada lovelace"\nprint(name.upper( ))\nprint(name.title( ))\nprint(name)', out: "ADA LOVELACE\nAda Lovelace\nada lovelace", tip: "Methods don't change the original string. They give back a new one. To keep the new one, put it back in a box with name = name.upper( ). This is the spreadsheet row from Step 01: you can't edit a string in place, you make a new one." },
      { type: "varbox", label: "name", steps: [ { code: 'name = "ada"', value: '"ada"' }, { code: 'name = name.upper( )', value: '"ADA"' } ] },
      { type: "section", num: "10", title: "Text and numbers don't mix with +", body: "Here is the thing every beginner meets sooner or later. Try to glue text and a number together with +, and Python stops with an error: it cannot glue text to a number. Some older tutorials work around this with extra functions or %s. You won't need them. Right now you have a working fix from Step 04, the comma. The nicer fix arrives in the next lesson.", oldnew: { oldLabel: "CRASHES", newLabel: "WORKS", old: 'print("Age: " + 20)   # TypeError', new: 'print("Age:", 20)   # Age: 20' } },
      { type: "quiz", num: "11", title: "Quick quiz: what does this print?", question: "What does print(\"5\" + \"3\") show? Decide first, then check.", options: [
        { code: "8", correct: false },
        { code: "53", correct: true },
        { code: "an error", correct: false }
      ], right: "Correct! The quotes make both of them text, so + glues them instead of adding. Without the quotes it would be 8.", wrong: "Not quite. Look at the quotes: 5 and 3 are text here, so + glues them side by side. Numbers would add. Text joins." },
      { type: "quiz", num: "12", title: "Quick quiz: comma or plus?", question: "What does print(\"5\", \"3\") show? Decide first, then check.", options: [
        { code: "53", correct: false },
        { code: "8", correct: false },
        { code: "5 3", correct: true }
      ], right: "Correct! The comma hands two separate things to print( ), and print( ) puts a space between them.", wrong: "Not quite. A comma does not join anything. It gives print( ) two separate things, and print( ) puts a space between them." }
    ],
    tryIt: { intro: "Five experiments. Guess the output BEFORE you press Run each time. 1) Change .upper( ) to .lower( ), then .title( ). 2) Change the name to your own and see what len(name) says. 3) Try name[1], then name[-1]. Which letter is it? 4) Add print(name * 2). What happens to the spaces? 5) Try name[50] on purpose and read the error. It is not scary: it tells you what went wrong.", starter: 'name = "ada lovelace"\nprint(name.upper( ))\nprint(len(name))\nprint(name[0])' },
    task: {
      prompt: "Make a name tag.\n1. Store a first name and a last name in two variables.\n2. Print the full name with a space between the two.\n3. Print the full name in uppercase.\n4. Print how many characters the full name has (the space counts).",
      minLines: 3,
      sourceMustInclude: [".upper(", "len("],
      hint: "Store the full name in a variable first: full = first + \" \" + last. Then use full for the other two lines: print(full.upper( )) and print(len(full)).",
      solution: 'first = "Ada"\nlast = "Lovelace"\nfull = first + " " + last\nprint(full)\nprint(full.upper( ))\nprint(len(full))'
    },
    celebrate: "Four lessons down. You can now join, count and reshape text. Next up: f-strings, a cleaner way to mix text and numbers."
  },
  {
    id: "05",
    label: "LESSON 05",
    title: "Modern String Formatting",
    titleIsCode: false,
    sub: "Stop gluing text together by hand. Write the sentence once and let Python fill in the blanks.",
    uses: "USES: print( ), variables, strings, + and the comma, maths, len( ) and methods.",
    blocks: [
      { type: "section", num: "01", title: "The problem", body: "Last lesson you met two ways to mix text and numbers, and both have a weakness. Gluing with + crashes as soon as a number is involved. The comma works, but it is hard to read, you can't control the spaces, and it can't be stored as one string. Gluing sentences from pieces is slow and easy to get wrong. Python has a cleaner way.", code: 'name = "Ada"\nage = 20\nprint("Hi", name + ",", "you are", age)', out: "Hi Ada, you are 20", oldnew: { oldLabel: "CRASHES", newLabel: "WORKS", old: 'print("Hi " + name + ", you are " + age)   # TypeError', new: 'print(f"Hi {name}, you are {age}")   # Hi Ada, you are 20' } },
      { type: "section", num: "02", title: "The f-string", body: "Put the letter f right before the opening quote. Then write your variables inside curly braces { }. The f tells Python this string has blanks to fill, and Python swaps each { } for what is in the box. The number needed no conversion, and the spaces are exactly where you typed them.", code: 'name = "Ada"\nage = 20\nprint(f"Hi {name}, you are {age}")', out: "Hi Ada, you are 20", metaphor: "An f-string is a form letter: \"Dear {name}, your order of {item} has shipped.\" You write it once, and the blanks fill in with each person's details. Where it stops working: in a real form letter, someone else fills in the blanks. Here Python reads the current value from the variable.", oldnew: { oldLabel: "OLD HABIT", newLabel: "MODERN", old: '"Hi %s" % name   # old tutorials', new: 'f"Hi {name}"   # modern' }, tip: "Old tutorials also teach \"Hi {}\".format(name). They still work, but the blank and its value sit far apart, which makes them harder to read. In an f-string the blank and its value are in the same place." },
      { type: "blueprint", intro: "Blueprint 1 of 1: the f-string. Tap each piece.", code: [
        { t: "print", kind: "func", note: "Show something on screen." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: "f", kind: "operator", note: "The magic letter. It goes right before the opening quote and tells Python: this string has blanks. Without it, the braces are just text." },
        { t: '"Hi ', kind: "string", note: "The string starts. 'Hi ' is normal text, shown exactly as typed." },
        { t: "{name}", kind: "var", note: "A blank. Python opens the box called name and puts what is inside right here." },
        { t: '"', kind: "string", note: "The string ends." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "03", title: "Forgetting the f", body: "This is the most common mistake. Without the f, the braces are ordinary characters and Python shows them as they are. Compare the two lines below.", code: 'name = "Ada"\nprint("Hi {name}")\nprint(f"Hi {name}")', out: "Hi {name}\nHi Ada", tip: "If you ever see curly braces in your output, you forgot the f." },
      { type: "section", num: "04", title: "Maths inside the braces", body: "The braces can hold more than a variable name. They can hold a calculation, and Python works it out first. You can also use the tools from Lesson 4, like methods and len( ). The braces act as a small workspace: Python works out whatever is inside, then drops the answer into the sentence.", code: 'name = "ada"\nage = 20\nprint(f"Next year you will be {age + 1}")\nprint(f"{age} times 2 is {age * 2}")\nprint(f"{name.upper()} has {len(name)} letters")', out: "Next year you will be 21\n20 times 2 is 40\nADA has 3 letters", tip: "Keep the braces short. If the calculation is long, work it out first, store it in a variable, and put the variable in the braces. That is easier to read." },
      { type: "section", num: "05", title: "Controlling decimals", body: "Python shows 4.5 as 4.5, but nobody writes a price that way. To set the number of decimals, add :.2f inside the braces, after the name. Reading it: the : means 'format this', .2 means '2 digits after the decimal point', and f means 'as a decimal number'. The number is rounded only when shown. The variable itself does not change.", code: 'price = 4.5\nprint(f"Price: {price}")\nprint(f"Price: {price:.2f}")\nprint(f"One third: {10 / 3:.2f}")', out: "Price: 4.5\nPrice: 4.50\nOne third: 3.33", tip: "You don't need to memorize the other options. :.2f covers money, averages and most everyday cases." },
      { type: "section", num: "06", title: "Errors in f-strings", body: "Misspell a variable name inside the braces and Python stops with a NameError. This is normal, and it is useful: the message tells you exactly what Python could not find. Here it says there is no box called nme, so the fix is to check the spelling.", code: 'name = "Ada"\nprint(f"Hi {nme}")', out: "NameError: name 'nme' is not defined", displayOnly: true },
      { type: "section", num: "07", title: "Bonus: new lines", body: "A \\n inside a string starts a new line. A backslash followed by n counts as one special character, not two. A \\t adds a wide gap, called a tab, in the same way. Both work inside f-strings too.", code: 'name = "Ada"\nage = 20\nprint(f"Name: {name}\\nAge: {age}")\nprint(f"Name:\\t{name}")', out: "Name: Ada\nAge: 20\nName:\tAda", tip: "This step is a bonus. You can skip it without missing anything in the lessons that follow." },
      { type: "quiz", num: "08", title: "Quick quiz: what does this print?", question: "What does print(f\"{2 + 3}\") show? Decide first, then check.", options: [
        { code: "2 + 3", correct: false },
        { code: "5", correct: true },
        { code: "an error", correct: false }
      ], right: "Correct! Python works out the maths inside the braces, then puts the answer in.", wrong: "Not quite. The braces are a workspace: Python calculates what is inside first, and the answer goes into the sentence." },
      { type: "quiz", num: "09", title: "Quick quiz: what is missing?", question: "This code prints Hello {name} instead of Hello Ada. What fixes it?", options: [
        { code: "put f before the opening quote", correct: true },
        { code: "put + between Hello and name", correct: false },
        { code: "remove the quotes", correct: false }
      ], right: "Correct! Without the f, the braces are plain text.", wrong: "Not quite. Python only fills in the blanks when the string starts with f. Look at the first character before the opening quote." }
    ],
    tryIt: { intro: "Six experiments. Guess the output BEFORE you press Run each time. 1) Change the name and age to your own. 2) Change :.2f to :.1f, then :.0f. What happens to the decimals? 3) Add print(f\"In 10 years: {age + 10}\"). 4) Add print(f\"{name.upper()}\"). 5) Delete the f from the first print. What changes? 6) Misspell name inside the braces on purpose and read the error.", starter: 'name = "Ada"\nage = 20\nprice = 4.5\nprint(f"{name} is {age}")\nprint(f"Price: {price:.2f}")' },
    task: {
      prompt: "Make a receipt. Store these values:\nitem = \"Notebook\"\nprice = 3.5\nquantity = 4\n\nWork out the total, then print exactly four lines using f-strings:\nItem: Notebook\nPrice: 3.50\nQuantity: 4\nTotal: 14.00",
      minLines: 4,
      expectedOutput: "Item: Notebook\nPrice: 3.50\nQuantity: 4\nTotal: 14.00",
      sourceMustInclude: [":.2f"],
      sourceMustIncludeAny: ["f\"", "f'"],
      hint: "Work out total = price * quantity first. Then print each line with an f-string, and add :.2f to the money values.",
      solution: 'item = "Notebook"\nprice = 3.5\nquantity = 4\ntotal = price * quantity\nprint(f"Item: {item}")\nprint(f"Price: {price:.2f}")\nprint(f"Quantity: {quantity}")\nprint(f"Total: {total:.2f}")'
    },
    celebrate: "Five lessons down. Your sentences now fill themselves in. Next up: input, where the blanks get filled by the person at the keyboard."
  },
  {
    id: "06",
    label: "LESSON 06",
    title: "Getting User Input",
    titleIsCode: false,
    sub: "Until now your programs talked. Now they listen.",
    uses: "USES: print( ), variables, strings, f-strings, len( ).",
    blocks: [
      { type: "section", num: "01", title: "Programs that ask", body: "Every program so far does the same thing every time you run it. The name is written inside the code, so to change it you have to edit the code. Real programs ask the person using them. Python's tool for that is a function called input( ). When Python reaches input( ), it pauses, waits for the person to type something, and continues when they press Enter." },
      { type: "blueprint", intro: "Blueprint 1 of 1: the input. Tap each piece.", code: [
        { t: "name", kind: "var", note: "A variable: the box that will hold the answer." },
        { t: " = ", kind: "assign", note: "Put the right side into the box on the left." },
        { t: "input", kind: "func", note: "A function that pauses the program and waits for typing." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: '"What is your name? "', kind: "string", note: "The prompt: the question shown to the person." },
        { t: ")", kind: "paren", note: "Close parenthesis. When Enter is pressed, the typed text replaces input(...) and goes into the box." }
      ] },
      { type: "section", num: "02", title: "The prompt is just a string", body: "The text inside the brackets is the question the person sees. It's an ordinary string. Tip: put a space at the end of the prompt, inside the quotes. Without it, the person's typing starts right against the question mark. In this printed example the answer is written in directly so you can see the result; the Run box below asks for real.", code: 'food = "Biryani"   # the answer, written in directly\nprint(f"{food} is a great choice.")', out: "Biryani is a great choice." },
      { type: "section", num: "03", title: "The catch: everything is text", body: "Here is the surprise. Try asking for a number. If the person types 25, and you try to add 10, Python crashes. Why? Because input( ) ALWAYS gives you text (a string). It doesn't know you wanted a number. It treats '25' as the letters '2' and '5', not the number twenty-five.", code: 'age = "25"   # input() would give this text\nprint(f"In 10 years you will be {age + 10}")', out: "TypeError: can only concatenate str (not \"int\") to str", tip: "Don't worry about the fix yet. It's one small function, and it's the whole point of the next lesson. For now, remember: input( ) always gives text." },
      { type: "section", num: "04", title: "The silent bug", body: "Sometimes it doesn't crash, it just does the wrong thing. If you ask for two numbers and add them, Python glues the text together instead of doing maths. '5' + '3' becomes '53', not 8. This is the same trap from Lesson 4.", code: 'x = "5"   # what input() gives\ny = "3"\nprint(x + y)', out: "53" },
      { type: "quiz", num: "05", title: "Quick quiz: what does this show?", question: "The person types 4. What does this print?\nx = input(\"Number: \")\nprint(x * 3)", options: [
        { code: "12", correct: false },
        { code: "444", correct: true },
        { code: "an error", correct: false }
      ], right: "Correct! input( ) returns text, so x is '4', and text times 3 repeats it.", wrong: "Not quite. Remember the rule: whatever the person types, input( ) gives you text." }
    ],
    tryIt: { intro: "Run this code. When the input box appears at the bottom of the screen, type your name and press Enter (or click the button).", starter: 'name = input("What is your name? ")\nprint(f"Nice to meet you, {name}!")' },
    task: {
      prompt: "Write a program that asks for a name and a city.\n1. Ask: 'Your name: ' and store it.\n2. Ask: 'Your city: ' and store it.\n3. Print: 'Hello, [name] from [city]!'\n4. Print: 'Your name has [length] letters.'\n\nRun it and type any name and any city you like. If it greets you and counts the letters of your name, you win.",
      isSelfVerified: true,
      solution: 'name = input("Your name: ")\ncity = input("Your city: ")\nprint(f"Hello, {name} from {city}!")\nprint(f"Your name has {len(name)} letters.")'
    },
    celebrate: "Six lessons down. Your programs can now ask questions and listen. Next up: why Python thinks your age is text, and how to convince it otherwise."
  },
  {
    id: "07",
    label: "LESSON 07",
    title: "Type Conversion",
    titleIsCode: false,
    sub: "Python thinks your age is text. Time to set it straight.",
    uses: "USES: print( ), variables, strings, numbers, f-strings, input( ).",
    blocks: [
      { type: "section", num: "01", title: "Three kinds of data", body: "You have met three kinds of values: \"hello\" is a string (str), text. 25 is an integer (int), a whole number. 4.5 is a float, a number with decimals. type( ) tells you which one you have. \"25\" and 25 look almost the same, but to Python they are different things. That is why input( ) caused trouble last lesson: it hands you \"25\", the text, when you wanted 25, the number.", code: 'print(type("25"))\nprint(type(25))\nprint(type(4.5))', out: "<class 'str'>\n<class 'int'>\n<class 'float'>", tip: "type( ) is a detective tool. When something behaves strangely, print its type." },
      { type: "blueprint", intro: "Blueprint 1 of 1: the conversion. Tap each piece.", code: [
        { t: "age", kind: "var", note: "The box that will hold the answer." },
        { t: " = ", kind: "assign", note: "Put the right side into the box on the left." },
        { t: "int", kind: "func", note: "Converts whatever is inside its brackets into a whole number." },
        { t: "(", kind: "paren", note: "Open int's brackets." },
        { t: 'input("How old are you? ")', kind: "func", note: "Asks the question and gives back the typed text. Python does this part FIRST, because it is inside." },
        { t: ")", kind: "paren", note: "Close int. The text becomes a number, and then it goes into the box." }
      ] },
      { type: "section", num: "02", title: "int( ): text to whole number", body: "int( ) converts text that looks like a whole number into a real number. This is last lesson's crash, fixed: the answer arrives as text, int( ) turns it into a number, and only then does the maths happen. The same wrap fixes the 53: two converted answers add instead of gluing.", code: 'age = int("25")   # int() on the text a person typed\nprint(f"In 10 years you will be {age + 10}")', out: "In 10 years you will be 35", metaphor: "int( ) is a currency exchange booth: you hand in one form of something and get the same amount back in another form. Where it stops working: an exchange booth takes any money, but int( ) refuses things that are not whole numbers.", oldnew: { oldLabel: "GLUES", newLabel: "ADDS", old: 'x + y   # "5" + "3" gives "53"', new: 'int(x) + int(y)   # 8' } },
      { type: "section", num: "03", title: "When int( ) refuses", body: "int( ) cannot turn \"hello\" into a number, and it says so with a ValueError. That is reasonable: there is no number hiding in that text. For now just type valid numbers. There is a proper way to handle bad input, and it comes in a later lesson.", code: 'int("hello")', out: "ValueError: invalid literal for int() with base 10: 'hello'", displayOnly: true },
      { type: "section", num: "04", title: "float( ): text to decimal", body: "For numbers that might have decimals, use float( ). Watch out: int( ) cannot handle text with a decimal point, even though 4.5 is a number. Rule of thumb: if the value might have decimals (a price, a height), use float( ). If it is always whole (an age, a quantity), use int( ).", code: 'price = float("4.5")   # float() on the typed text\nprint(f"With tax: {price * 1.1:.2f}")', out: "With tax: 4.95", oldnew: { oldLabel: "CRASHES", newLabel: "WORKS", old: 'int("4.5")   # ValueError', new: 'float("4.5")   # 4.5' }, tip: "int( ) on a real decimal number cuts the decimals off instead of rounding: int(4.9) gives 4." },
      { type: "section", num: "05", title: "str( ): number to text", body: "The reverse also exists. str( ) turns a number into text. len( ) only works on text, and str(12345) is the text \"12345\", which has 5 characters. Older tutorials use str( ) to glue numbers into sentences. It works, but you already have f-strings, which are cleaner and need no conversion at all.", code: 'print(len(str(12345)))', out: "5", oldnew: { oldLabel: "OLD HABIT", newLabel: "MODERN", old: '"Age: " + str(20)', new: 'f"Age: {20}"' } },
      { type: "quiz", num: "06", title: "Quick quiz: which line works?", question: "The person types 4.5 into x. Which line turns it into a number without crashing?", options: [
        { code: "int(x)", correct: false },
        { code: "float(x)", correct: true },
        { code: "str(x)", correct: false }
      ], right: "Correct! float( ) handles decimals. int( ) cannot take text with a decimal point, and str( ) keeps it as text.", wrong: "Think about what 4.5 is. It has a decimal point, so which of the three can handle that?" }
    ],
    tryIt: { intro: "Guess before you run. 1) Add print(age * 2) and compare it with last lesson's 2525. 2) Add print(type(age)), then remove the int( ) wrap and check again. 3) Change int to float and enter 25: what does age + 1 show now? 4) Enter hello and read the error. It is normal: the message says exactly what went wrong.", starter: 'age = int(input("How old are you? "))\nprint(f"Next year you will be {age + 1}")' },
    task: {
      prompt: "Price check. Ask for a price (it might have decimals) and a quantity (always a whole number), then print the total with two decimals.\nRun it twice to prove it works:\nFirst run: type 3.5 and 4. You must see Total: 14.00\nSecond run: type 2.5 and 3. You must see Total: 7.50\nIf both runs match, you win.",
      isSelfVerified: true,
      hint: "Use float( ) for the price and int( ) for the quantity, multiply them, and finish with an f-string and :.2f.",
      solution: 'price = float(input("Price: "))\nquantity = int(input("Quantity: "))\ntotal = price * quantity\nprint(f"Total: {total:.2f}")'
    },
    celebrate: "Seven lessons down. Python speaks text and numbers, and you are the translator. Next up: booleans, where your programs learn to answer yes or no."
  },
  {
    id: "08",
    label: "LESSON 08",
    title: "Booleans & Comparisons",
    titleIsCode: false,
    sub: "Python learns to answer yes or no.",
    uses: "USES: print( ), variables, strings and .lower( ), numbers, input( ), int( ), type( ).",
    blocks: [
      { type: "section", num: "01", title: "Yes or no", body: "So far every value has been text or a number. There is a third kind with only two possible values: True and False. It is called a boolean, bool for short. Two rules: capital first letter, because true does not work; and no quotes, because \"True\" is just text that spells the word.", code: 'print(True)\nprint(False)\nprint(type(True))', out: "True\nFalse\n<class 'bool'>", oldnew: { oldLabel: "CRASHES", newLabel: "WORKS", old: "print(true)   # NameError: name 'true' is not defined", new: "print(True)   # True" }, tip: "print(type(\"True\")) says str, not bool. Quotes make text, even when the text spells a boolean." },
      { type: "section", num: "02", title: "Asking questions with comparisons", body: "You rarely type True or False yourself. They arrive as answers to questions. A comparison is a question Python answers with a boolean: == asks 'equal?', != asks 'not equal?', > and < compare size, and >= and <= include the equal case. Python works out any maths first, then compares.", code: 'print(5 > 3)\nprint(5 < 3)\nprint(5 == 5)\nprint(5 != 5)\nprint(5 >= 5)\nprint(5 <= 4)', out: "True\nFalse\nTrue\nFalse\nTrue\nFalse", metaphor: "A comparison is a bouncer at a door: it checks one thing ('are you 18 or older?') and gives one of two answers, yes or no. Where it stops working: a bouncer also decides what happens next, who goes in and who doesn't. A comparison only gives the answer. Deciding what to do with it is the next lesson.", tip: "Python lets you chain comparisons like in maths: 1 < age < 20 asks 'is age between 1 and 20?' in one line." },
      { type: "section", num: "03", title: "= and == are different", body: "The most common mistake in this lesson. One = puts a value into a box; it is an instruction and shows nothing. Two == asks whether two things are equal; it is a question and the answer is a boolean. They look alike and do completely different jobs.", code: 'age = 18\nprint(age == 18)\nprint(age == 20)', out: "True\nFalse", oldnew: { oldLabel: "STORES", newLabel: "ASKS", old: "age = 18   # puts 18 into the box", new: "age == 18   # asks: is it 18?" }, tip: "Read = out loud as 'put into'. Read == out loud as 'is it the same as?'. When something behaves strangely, check whether you wrote one = where you needed two." },
      { type: "blueprint", intro: "Blueprint 1 of 1: storing an answer. Tap each piece.", code: [
        { t: "is_adult", kind: "var", note: "The box that will hold the answer. A name that sounds like a question tells the reader it holds True or False." },
        { t: " = ", kind: "assign", note: "Put the answer of the question into the box." },
        { t: "age", kind: "var", note: "Python opens this box first and uses the number inside." },
        { t: " >= ", kind: "operator", note: "The question: greater than or equal to?" },
        { t: "18", kind: "number", note: "The number being compared." }
      ] },
      { type: "section", num: "04", title: "Keeping an answer in a box", body: "An answer is a value like any other, so it can go into a box. Python works out age >= 18 first, then puts the answer in. Watch the box below: it keeps the answer from the moment you asked. It does not update when age changes later.", code: 'age = 20\nis_adult = age >= 18\nprint(is_adult)', out: "True", tip: "The box holds a value, not a rule. To get a new answer, ask the question again. That is the labelled-box idea from Lesson 2." },
      { type: "varbox", label: "is_adult", steps: [ { code: 'age = 20\nis_adult = age >= 18', value: "True" }, { code: 'age = 15   # the box does NOT update by itself', value: "True" }, { code: 'is_adult = age >= 18   # ask again', value: "False" } ] },
      { type: "section", num: "05", title: "Comparing text", body: "== works on text too, character by character, and Python is not polite about case: \"Apple\" and \"apple\" are different to it. To compare without caring about capitals, put both sides in the same case first with .lower(), the method from Lesson 4.", code: 'name = "ADA"\nprint(name == "ada")\nprint(name.lower() == "ada")', out: "False\nTrue", tip: "name.lower() makes a new lowercase string for the comparison. name itself is not changed, exactly as in Lesson 4." },
      { type: "section", num: "06", title: "Different kinds of data", body: "A number and text are never equal: 5 == \"5\" is False. But a whole number and a decimal with the same value are equal: 5 == 5.0 is True. This is the trap from Lessons 6 and 7: input( ) always gives text, so a typed 18 is \"18\" until you convert it.", code: 'age = "18"\nprint(age == 18)\nage = int(age)\nprint(age == 18)', out: "False\nTrue", oldnew: { oldLabel: "CRASHES", newLabel: "WORKS", old: "print(5 > \"3\")   # TypeError", new: "print(5 > int(\"3\"))   # True" }, tip: "< and > cannot order a number against text at all; they crash with TypeError. == does not crash, it just says False. Convert first and both behave." },
      { type: "quiz", num: "07", title: "Quick quiz: what does this print?", question: "What does print(2 + 2 == 5 - 1) show?", options: [
        { code: "True", correct: true },
        { code: "False", correct: false },
        { code: "an error", correct: false }
      ], right: "Correct! Python works out the maths on each side first: 4 and 4. Then == asks if they are equal.", wrong: "The maths is calculated before the comparison. What are the two sides worth?" },
      { type: "quiz", num: "08", title: "Quick quiz: what does this print?", question: "The person types 18. What does this print?\nage = input(\"Age: \")\nprint(age == 18)", options: [
        { code: "True", correct: false },
        { code: "False", correct: true },
        { code: "an error", correct: false }
      ], right: "Correct! input( ) gives the text \"18\", and text is never equal to the number 18. It would need int(input(\"Age: \")).", wrong: "Remember what input( ) always returns, whatever the person types." }
    ],
    tryIt: { intro: "Guess before each Run. 1) Change age to 18: which lines change? 2) Change >= to > with age 18. 3) Add print(\"cat\" == \"Cat\"), then compare with .lower() on both sides. 4) Add print(5 == \"5\") and print(5 == 5.0). 5) Add print(1 < age < 20). 6) Write print(true) with a small t and read the error. 7) Store is_adult = age >= 18, print it, change age, print is_adult again without asking again.", starter: 'age = 17\nprint(age >= 18)\nprint(age == 17)\nprint(age != 17)' },
    task: {
      prompt: "The entrance check. Ask for a name, then an age (a whole number), in that order. Print two lines:\n1. whether the age is 18 or older (True or False)\n2. whether the name is ada, ignoring capital letters (True or False)\nRun it with Ada and 20: you must see True then True. Run it with Sam and 18: True then False.",
      minLines: 2,
      sourceMustInclude: [">=", ".lower(", "int("],
      hint: "Convert the age with int( ) before comparing. For the name, compare name.lower() with \"ada\".",
      solution: 'name = input("Name: ")\nage = int(input("Age: "))\nprint(age >= 18)\nprint(name.lower() == "ada")'
    },
    celebrate: "Eight lessons down. Python can now answer yes or no. Next up: if, elif and else, where your programs start doing something with the answer."
  },
  {
    id: "09",
    label: "LESSON 09",
    title: "Making Decisions",
    titleIsCode: false,
    sub: "Until now, your program ran every line, every time. Now it chooses.",
    uses: "USES: variables, comparisons and True/False (Lesson 8), input( ) and int( ) (Lessons 6 and 7), .lower( ) (Lesson 4).",
    blocks: [
      { type: "section", num: "01", title: "The bouncer gets a job", body: "In Lesson 8 your bouncer learned to ask 'are you 18 or older?' and answer True or False. But the bouncer never did anything with the answer. This lesson fixes that. Read it like English: if age is at least 18, then print \"Welcome in\".", code: 'age = 20\nif age >= 18:\n    print("Welcome in")', out: "Welcome in", metaphor: "The if is the bouncer with a clipboard: he checks one rule, and if the answer is yes, the indented lines run. Where it stops working: a real bouncer can use judgment. Python can only follow the rule exactly as written.", tip: "Indentation is how Python knows which lines belong together. Many languages use brackets for this. Python uses spaces, which is why its code tends to look tidy." },
      { type: "blueprint", intro: "Blueprint 1 of 1: the anatomy of an if. Tap each piece, including the empty gap at the start of the second line.", code: [
        { t: "if", kind: "keyword", note: "A keyword, one of Python's own special words. It means: run the lines below, but only if the answer is True." },
        { t: " age ", kind: "var", note: "Python opens the box called age and uses the number inside." },
        { t: ">=", kind: "operator", note: "The condition: a comparison from Lesson 8, so it works out to True or False." },
        { t: "18", kind: "number", note: "The number being compared." },
        { t: ":", kind: "colon", note: "The colon ends the question. Think of it as 'then:'. Forgetting it is the most common mistake in this lesson." },
        { t: "", kind: "break" },
        { t: "    ", kind: "indent", note: "Four spaces. Indentation tells Python this line belongs to the if. The spaces are part of the code." },
        { t: "print", kind: "func", note: "Runs only when the condition is True." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: '"Welcome in"', kind: "string", note: "The text shown when the person is allowed in." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "02", title: "When the answer is False", body: "What if the person is too young? The condition is False, so the indented line is skipped. But print(\"Done\") has no indentation, so it does not belong to the if. It runs every time.", code: 'age = 15\nif age >= 18:\n    print("Welcome in")\nprint("Done")', out: "Done", tip: "This is the key idea of the lesson: indented lines run only when the condition is True. Lines without indentation run no matter what." },
      { type: "section", num: "03", title: "else, the other path", body: "Often you want one thing when the answer is True and something else when it is False. That is else. Exactly one of the two paths runs, never both and never neither.", code: 'age = 15\nif age >= 18:\n    print("Welcome in")\nelse:\n    print("Sorry, not yet")', out: "Sorry, not yet", metaphor: "A fork in the road: you take one way, and the roads join up again below.", tip: "else has no condition, because it catches everything that is left. It goes back to the same indentation as its if, and it also ends in a colon." },
      { type: "section", num: "04", title: "elif, more than two paths", body: "Sometimes two paths are not enough. elif is short for 'else if'. Python checks the conditions from the top, one at a time. The first one that is True runs, and then Python skips the rest.", code: 'score = 72\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelif score >= 70:\n    print("C")\nelse:\n    print("F")', out: "C", metaphor: "A price table at the post office: under 1 kg costs 5, under 5 kg costs 10, anything else 20. You read from the top and stop at the first line that fits. Where it stops working: a person can read every line before choosing. Python stops at the first match and never looks at the rest.", tip: "As many elif branches as you like, and the final else is optional." },
      { type: "section", num: "05", title: "Order matters, because the first match wins", body: "What if the easy condition comes first? A score of 95 should be an A, but 95 >= 70 is True, so Python stops at the first branch and prints C. Put the strictest condition first.", code: 'score = 95\nif score >= 70:\n    print("C")\nelif score >= 90:\n    print("A")', out: "C" },
      { type: "section", num: "06", title: "Decisions with input", body: "Now combine it with everything from earlier lessons. Notice the int( ): this is the trap from Lessons 7 and 8. input( ) gives text, and text is never equal to or greater than a number. Convert first, then compare.", code: 'age = int("20")   # the typed answer, converted\nif age >= 18:\n    print("Welcome in")\nelse:\n    print("Sorry, not yet")', out: "Welcome in", tip: "Run it again in your head with 12: you get 'Sorry, not yet'. Same code, different path. That is the whole point." },
      { type: "section", num: "07", title: "Decisions with text", body: "Text works too, and it is where .lower( ) earns its place. Without it, \"YES\" == \"yes\" is False, because Python is case-sensitive (Lesson 8). Lowercasing the answer first means every spelling of yes works.", code: 'answer = "YES"   # what the person typed\nanswer = answer.lower()\nif answer == "yes":\n    print("Great!")\nelse:\n    print("Give it time.")', out: "Great!" },
      { type: "section", num: "08", title: "Reading error messages", body: "Three mistakes show up constantly, so here they are on purpose. Missing indentation gives an IndentationError: expected an indented block. A missing colon gives SyntaxError: expected ':'. One = instead of two gives a SyntaxError in which Python even guesses you meant ==. None of these mean you are doing badly. Python is pointing at the exact spot: read the message, look at the line it names, fix it.", code: 'age = 20\nif age >= 18:\nprint("Welcome in")', out: "IndentationError: expected an indented block after 'if' statement on line 2", displayOnly: true, tip: "Keep indentation consistent: always four spaces, never a mix of tabs and spaces. In the Run box, Tab now inserts four spaces for you, and Enter after a colon indents the next line automatically." },
      { type: "quiz", num: "09", title: "Quick quiz: which branch runs?", question: "temp = 30\nif temp > 25:\n    print(\"Hot\")\nelif temp > 15:\n    print(\"Nice\")\nelse:\n    print(\"Cold\")\nWhat prints?", options: [
        { code: "Hot", correct: true },
        { code: "Nice", correct: false },
        { code: "Hot and Nice", correct: false },
        { code: "Cold", correct: false }
      ], right: "Correct! 30 > 25 is True, so Python prints Hot and skips the rest, even though 30 > 15 is also True.", wrong: "Remember: the first True branch wins, and the others are never checked." },
      { type: "quiz", num: "10", title: "Quick quiz: one if or two?", question: "x = 5\nif x > 3:\n    print(\"A\")\nif x > 4:\n    print(\"B\")\nelse:\n    print(\"C\")\nWhat prints?", options: [
        { code: "A", correct: false },
        { code: "A and B on two lines", correct: true },
        { code: "A and C on two lines", correct: false },
        { code: "A, B and C", correct: false }
      ], right: "Correct! The second if is not connected to the first, because it is not an elif. The first if prints A, then a brand-new decision starts: 5 > 4 is True, so B prints and the else is skipped.", wrong: "Look at the word before the second condition. It is if, not elif, so it starts a brand-new decision." },
      { type: "quiz", num: "11", title: "Quick quiz: which line always runs?", question: "n = 3\nif n > 5:\n    print(\"big\")\nprint(\"end\")\nWhich line always runs?", options: [
        { code: "big", correct: false },
        { code: "end", correct: true },
        { code: "big and end", correct: false },
        { code: "nothing", correct: false }
      ], right: "Correct! n > 5 is False, so big is skipped. print(\"end\") has no indentation, so it is not part of the if and runs every time.", wrong: "Check the indentation. Only indented lines belong to the if." }
    ],
    tryIt: { intro: "Guess the output before each Run. 1) Change temp to 30, then 19, then 20. Notice exactly 20 and 30. 2) Change >= to > on the first condition and try 30 again. 3) Swap the Hot and Warm branches: what does 35 print now? 4) Add an elif for freezing weather, like temp <= 0, and put it in the right place. 5) Delete a colon, run, read the error, put it back. 6) Remove the four spaces before one print and read the error. 7) Replace temp = 22 with temp = int(input(\"Temperature: \")) and test several answers. Try the Tab key and Enter after a colon while typing.", starter: 'temp = 22\nif temp >= 30:\n    print("Hot")\nelif temp >= 20:\n    print("Warm")\nelse:\n    print("Cool")' },
    task: {
      prompt: "Guess the number, a tiny game. The secret number is 7 (fixed, because random numbers have not been taught yet).\n1. Store 7 in a variable called secret.\n2. Ask the player for a guess and convert it to a whole number.\n3. Print Correct! if the guess equals the secret.\n4. Print Too low if the guess is smaller.\n5. Print Too high if the guess is bigger.\nRun three times to prove it: guess 7 prints Correct!, guess 3 prints Too low, guess 12 prints Too high.",
      minLines: 1,
      sourceMustInclude: ["if ", "elif ", "else", "int("],
      hint: "Three outcomes, so you need if, elif and else. Compare with == for equality, < for too low, and let else catch too high.",
      solution: 'secret = 7\nguess = int(input("Guess: "))\nif guess == secret:\n    print("Correct!")\nelif guess < secret:\n    print("Too low")\nelse:\n    print("Too high")'
    },
    celebrate: "Nine lessons down. Your programs now make decisions. Next up: and, or, not, which lets you ask several questions at once."
  },
  {
    id: "10",
    label: "LESSON 10",
    title: "Logical Operators",
    titleIsCode: false,
    sub: "One question isn't always enough. Learn to ask several at once.",
    uses: "USES: True/False and comparisons (Lesson 8), if / elif / else (Lesson 9), input( ) and int( ) (Lessons 6 and 7), .lower( ) (Lesson 4).",
    blocks: [
      { type: "section", num: "01", title: "and: both must be true", body: "So far each if asked one question. Real decisions often need two. To get into a concert you need to be 18 or older AND have a ticket. and is only True when both sides are True. Here is the whole rule, printed:", code: 'print(True and True)\nprint(True and False)\nprint(False and True)\nprint(False and False)', out: "True\nFalse\nFalse\nFalse", metaphor: "A door with two locks: you need both keys to open it. Where it stops working: with real locks you would try both keys. Python checks the left side first, and if it is False it never bothers with the right side, because the answer is already known.", tip: "has_ticket already holds True or False, so it can be a condition by itself. Do not write has_ticket == True. It works, but it is the long way round." },
      { type: "blueprint", intro: "Blueprint 1 of 2: the and condition. Tap each piece.", code: [
        { t: "if", kind: "keyword", note: "Run the lines below only if the whole condition is True." },
        { t: " age ", kind: "var", note: "Python opens the box called age." },
        { t: ">=", kind: "operator", note: "First check: at least 18?" },
        { t: "18", kind: "number", note: "The number being compared." },
        { t: " and ", kind: "keyword", note: "Both sides must be True. If the left is False, Python never checks the right." },
        { t: "has_ticket", kind: "var", note: "A box holding True or False, used directly as a condition." },
        { t: ":", kind: "colon", note: "The colon ends the condition." },
        { t: "", kind: "break" },
        { t: "    ", kind: "indent", note: "Four spaces: this line belongs to the if." },
        { t: "print", kind: "func", note: "Runs only when both checks pass." },
        { t: "(", kind: "paren", note: "Open parenthesis." },
        { t: '"Welcome in"', kind: "string", note: "Shown when both keys turn." },
        { t: ")", kind: "paren", note: "Close parenthesis." }
      ] },
      { type: "section", num: "02", title: "or: one is enough", body: "Sometimes either condition is enough. Weekends are Saturday or Sunday. or is False only when both sides are False.", code: 'print(True or True)\nprint(True or False)\nprint(False or True)\nprint(False or False)', out: "True\nTrue\nTrue\nFalse", metaphor: "An alarm that rings if the front door or the back door opens. Either one is enough." },
      { type: "section", num: "03", title: "The or trap", body: "This next line looks right in English and is wrong in Python. On a Monday it prints Weekend! The reason: or joins two complete conditions, and \"Sunday\" on its own is not a question. Python treats any text that is not empty as meaning True, so the right side is always True and the whole or always passes. The fix is the full comparison on both sides.", code: 'day = "Monday"\nif day == "Saturday" or "Sunday":\n    print("Weekend!")\nelse:\n    print("Work day")', out: "Weekend!", oldnew: { oldLabel: "ALWAYS TRUE", newLabel: "CORRECT", old: 'day == "Saturday" or "Sunday"', new: 'day == "Saturday" or day == "Sunday"' }, tip: "If a condition always passes no matter what you type, look for an or with a plain value on one side. That value is being read as True." },
      { type: "section", num: "04", title: "not: flip the answer", body: "not turns True into False and False into True. It reads naturally with a True/False variable: if not raining is already English.", code: 'print(not True)\nprint(not False)\nraining = False\nif not raining:\n    print("Go for a walk")', out: "False\nTrue\nGo for a walk", metaphor: "An opposite switch: whatever the answer was, you get the other one.", tip: "Names like is_raining or has_ticket make not read like English: if not has_ticket. Often a plain comparison says the same thing, like age < 18 instead of not age >= 18. Pick whichever reads more clearly." },
      { type: "section", num: "05", title: "Mixing them, and the order", body: "You can combine all three in one condition. When you do, Python works out not first, then and, then or. Brackets change the order, exactly like in maths from Lesson 3.", code: 'print(True or False and False)\nprint((True or False) and False)', out: "True\nFalse", tip: "When you mix and and or, add brackets even if you do not strictly need them. They make your intention obvious to anyone reading, including you next month." },
      { type: "section", num: "06", title: "Checking a range", body: "In Lesson 8 you saw the chained comparison 13 <= age <= 19. and gives you another way to write the same thing. Use the chained form for a simple range, and and when the two checks are different kinds of things.", code: 'age = 15\nif age >= 13 and age <= 19:\n    print("Teen")\nprint(13 <= age <= 19)', out: "Teen\nTrue" },
      { type: "section", num: "07", title: "Putting it all together", body: "Now combine everything, with two answers from the user. Look at the line has_id = answer.lower() == \"yes\": it is Lesson 8's idea of keeping an answer in a box. The question is asked once, and True or False goes into has_id. Typing YES, yes or Yes all work.", code: 'age = int("20")\nanswer = "YES"\nhas_id = answer.lower() == "yes"\nif age >= 18 and has_id:\n    print("Welcome in")\nelse:\n    print("Sorry, not yet")', out: "Welcome in" },
      { type: "blueprint", intro: "Blueprint 2 of 2: turning an answer into a boolean. Tap each piece.", code: [
        { t: "has_id", kind: "var", note: "The box that will hold the answer, True or False." },
        { t: " = ", kind: "assign", note: "Put the answer of the question into the box." },
        { t: "answer", kind: "var", note: "The text the person typed." },
        { t: ".lower()", kind: "func", note: "Makes a lowercase copy, so YES and yes match. The original is unchanged." },
        { t: " == ", kind: "operator", note: "The question itself. Its answer is what goes into the box." },
        { t: '"yes"', kind: "string", note: "The text being compared." }
      ] },
      { type: "quiz", num: "08", title: "Quick quiz: what does this print?", question: "What does print(True and False or True) show?", options: [
        { code: "True", correct: true },
        { code: "False", correct: false },
        { code: "an error", correct: false }
      ], right: "Correct! and comes before or. True and False is False, and then False or True is True.", wrong: "Work out the and first, then the or." },
      { type: "quiz", num: "09", title: "Quick quiz: two lines", question: "x = 15\nprint(x > 10 and x < 12)\nprint(x > 10 or x < 12)\nWhat prints?", options: [
        { code: "False then True", correct: true },
        { code: "True then True", correct: false },
        { code: "True then False", correct: false },
        { code: "False then False", correct: false }
      ], right: "Correct! x > 10 is True but x < 12 is False. and needs both and gives False; or needs only one and gives True.", wrong: "Check each comparison first: which are True, which are False? Then apply and and or." },
      { type: "quiz", num: "10", title: "Quick quiz: which condition is correct?", question: "You want to check whether day is Saturday or Sunday. Which condition is correct?", options: [
        { code: 'day == "Saturday" or "Sunday"', correct: false },
        { code: 'day == "Saturday" or day == "Sunday"', correct: true },
        { code: 'day == "Saturday" and day == "Sunday"', correct: false },
        { code: 'day = "Saturday" or day = "Sunday"', correct: false }
      ], right: "Correct! Each side of or must be a complete question.", wrong: "The first is always True (the trap from Step 03). The third needs the day to be two days at once, so it is never True. The fourth uses = instead of ==." }
    ],
    tryIt: { intro: "Guess the output before each Run. 1) Set has_ticket to False. What changes? 2) Set age to 17 with has_ticket True. 3) Change and to or and try all four combinations of age 20 or 17 with ticket True or False: which combination changes? 4) Add if not has_ticket: with a message of your own. 5) Write age >= 13 and age <= 19 as a condition and test 12, 13, 19 and 20. 6) Write day == \"Saturday\" or \"Sunday\" on purpose, test it with \"Monday\", then fix it.", starter: 'age = 20\nhas_ticket = True\nif age >= 18 and has_ticket:\n    print("Welcome in")\nelse:\n    print("Sorry")' },
    task: {
      prompt: "The roller coaster. A ride has these rules:\n- riders at least 140 cm tall are allowed\n- riders at least 120 cm tall are also allowed, if an adult is with them\n- everyone else is not allowed\nAsk for the height in cm (a whole number), then ask whether an adult is with them (yes or no, any capitalization). Print Allowed or Not allowed.\nProve it: 150/no gives Allowed, 130/YES gives Allowed, 130/no gives Not allowed, 100/yes gives Not allowed.",
      minLines: 1,
      sourceMustInclude: [" and ", " or ", "int("],
      hint: "Turn the yes/no answer into a True/False box first, like Step 07. Then one or joins the two ways in, and the second way uses and with brackets: height >= 140 or (height >= 120 and adult).",
      solution: 'height = int(input("Height in cm: "))\nanswer = input("Adult with you? (yes/no) ")\nadult = answer.lower() == "yes"\nif height >= 140 or (height >= 120 and adult):\n    print("Allowed")\nelse:\n    print("Not allowed")'
    },
    celebrate: "Ten lessons down. Your programs can now weigh several facts at once and decide what to do. That's the whole first course. Take a bow."
  }
];
