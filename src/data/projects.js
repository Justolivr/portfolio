// Edit this file to add, remove, or update projects.
// status: "shipped" | "in-progress"

const projects = [
  {
    title: 'Simple Programming Language',
    status: 'in-progress',
    period: '2026 — Present',
    description:
      "A lexer, interpreter, and compiler written from scratch in Haskell. Currently working through tokenising source text, building an AST, and generating output that runs it — the classic path from source code to something executable.",
    stack: ['Haskell'],
    repo: 'https://github.com/Justolivr/Simple-Programming-Language',
    demo: '',
  },
  {
    title: 'Binairo Solver',
    status: 'shipped',
    period: '2025-2026',
    description:
      'A solver and playable version of Binairo (a binary logic puzzle in the same family as Sudoku), built with a constraint-based solving approach and a Tkinter interface.',
    stack: ['Python', 'Tkinter'],
    repo: 'https://github.com/Justolivr/Binairo-Game',
    demo: '',
  },
  {
    title: 'NeetCode Submissions',
    status: 'in-progress',
    period: 'Ongoing',
    description:
      'A running log of solved data structures and algorithms problems from NeetCode, used to build and demonstrate problem-solving practice ahead of technical interviews.',
    stack: ['Python', 'Java'],
    repo: 'https://github.com/Justolivr/neetcode-submissions',
    demo: '',
  },
]

export default projects
