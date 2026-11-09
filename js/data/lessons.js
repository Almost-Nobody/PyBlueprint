export const LESSONS = [
  {
    id: "01",
    label: "EPISODE 01",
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
  }
];
