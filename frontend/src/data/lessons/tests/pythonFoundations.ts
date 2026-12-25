import type { ChoiceQuestion, LessonTest } from '../types'
import { PRINT, choice } from './helpers'

// Day tests for the two "what Python really is" lessons. Same shape as tests/python.ts; the
// second question of every concept is in PYTHON_FOUNDATION_VARIANTS below.

function alt(concept: string, question: string, options: string[], explain: string, code?: string): ChoiceQuestion {
  return { id: `${concept}-b`, concept, question, options, answer: 0, explain, code }
}

export const PYTHON_FOUNDATION_TESTS: Record<string, LessonTest> = {
  'py-how-python-runs': {
    choice: [
      choice('two-stages', 'What does CPython do when you run `python app.py`?',
        ['Compiles the file to bytecode, then its virtual machine runs the bytecode step by step', 'Compiles the file to machine code once, saves it as a program, and the CPU runs that program directly', 'Reads the file as plain text and runs each line directly, with no compile step at all before it', 'Sends the code to a JIT compiler that makes an .exe'],
        'Two stages: the source becomes [[bytecode]] (stage 1), and a loop written in C — the Python [[virtual machine]] — runs one bytecode instruction at a time (stage 2). There is no machine-code step in the standard CPython.'),
      choice('is-vs-eq', PRINT, ['True False True', 'True True True', 'False False True', 'True False False'],
        '`==` compares values; `is` asks “the same object?”. `a` and `b` are two lists with equal values (`==` True, `is` False). `c = a` is a second name for the same list (`is` True).',
        'a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b, a is b, a is c)'),
      choice('type-hints', PRINT, ['abab', 'TypeError', '0', 'None'],
        '[[type hint|Type hints]] are not checked when the program runs. `"ab" * 2` is valid, so the function happily returns `"abab"`. Tools like mypy would warn before running.',
        'def d(x: int) -> int:\n    return x * 2\n\nprint(d("ab"))'),
      choice('refcount', PRINT, ['2', '0', '1', '3'],
        'Each new name for the list adds one reference. `y = x` and `z = x` are two new references, so the count went up by 2. This is [[reference counting]].',
        'import sys\nx = []\nn = sys.getrefcount(x)\ny = x\nz = x\nprint(sys.getrefcount(x) - n)'),
      choice('why-slow', 'What is the main reason a pure-Python `for` loop that adds numbers is much slower than the same loop in C?',
        ['Every bytecode step costs extra work, and every number is a full object', 'The GIL makes every loop stop and wait for other threads, even with a single thread', 'Python compiles the loop body again on every pass, so the compiler takes most of the time', 'Python stores numbers as strings'],
        'Per-step overhead: find the types, choose the operation, check errors, create new int objects. The [[gil|GIL]] matters for threads, not for a single loop. Built-ins like `sum` run that loop in C instead.'),
      choice('gil', 'A program has 4 threads doing heavy math in pure Python on a 4-core CPU (standard CPython). What happens?',
        ['Only one thread runs Python bytecode at a time, so it is not about 4x faster', 'All 4 threads run Python code in parallel, one per core, so it is about 4x faster', 'The program crashes: Python allows only one thread', 'Python moves the math to the GPU'],
        'The [[gil|GIL]] lets one [[thread]] run Python bytecode at a time. Threads still help when the program waits (network, files). For CPU-heavy work, use several [[process|processes]].'),
    ],
    code: [
      {
        id: 'checked-double',
        title: 'Check the type yourself',
        prompt: 'Type hints are not enforced, so write the check by hand. Return `x * 2` when `x` is an `int` or a `float`. For anything else — including `True` / `False` — `raise TypeError("need a number")`.',
        starter: `def checked_double(x: float) -> float:
    # your code here
    pass`,
        tests: `assert checked_double(4) == 8
assert checked_double(1.5) == 3.0
for bad in ["ab", None, True, [1]]:
    try:
        checked_double(bad)
    except TypeError:
        pass
    else:
        raise AssertionError(f"no TypeError for {bad!r}")`,
        hint: 'Reject bools first (`isinstance(x, bool)`), then accept `isinstance(x, (int, float))`.',
        solution: `def checked_double(x: float) -> float:
    if isinstance(x, bool) or not isinstance(x, (int, float)):
        raise TypeError("need a number")
    return x * 2`,
      },
    ],
    explain: [
      {
        id: 'compiled-or-interpreted',
        question: 'Is Python compiled or interpreted? Explain what happens when you run `python app.py`, and how this differs from C and Java.',
        points: [
          'Both: CPython compiles source to bytecode, then the virtual machine interprets it',
          'SyntaxError stops the file before it runs; TypeError appears only when the line runs',
          'Imported modules cache bytecode in `.pyc` files',
          'C compiles ahead of time to machine code; Java compiles to bytecode and its JVM JIT-compiles hot code',
          'No JIT in standard CPython → pure-Python loops are slower; PyPy has a JIT',
        ],
        answer: 'Both. When I run `python app.py`, CPython first compiles the whole file to bytecode — that is why a SyntaxError anywhere stops the program before line 1 runs. Then the Python virtual machine, a loop written in C, executes the bytecode one instruction at a time, so a TypeError only appears when that line actually runs. Imported modules keep their bytecode in `.pyc` files to start faster. C is compiled ahead of time to machine code, so it runs directly on the CPU. Java also compiles to bytecode, but the JVM has a JIT that turns hot code into machine code while running. Standard CPython has no JIT, which is a big reason pure-Python loops are slower; PyPy is a Python with a JIT.',
      },
    ],
  },

  'py-real-world': {
    choice: [
      choice('big-ints', PRINT, ['18446744073709551616', '0', '-1', '1.8446744073709552e+19'],
        'Python ints have [[arbitrary precision]]: `2 ** 64` is computed exactly. In Java or C a 64-bit integer would [[overflow]].',
        'print(2 ** 64)'),
      choice('java-overflow', 'In Java, `int x = 2147483647;` (the largest int) and then `x + 1`. What is the result?',
        ['-2147483648: it wraps around with no error', '2147483648', 'An OverflowError is thrown', 'It turns into a long automatically'],
        'Java ints are 32-bit. Going past the largest value wraps around to the most negative one, silently. Python ints just grow.'),
      choice('floor-div', PRINT, ['-4 -4 1', '-3 -3 -1', '-4 -3 1', '-3 -4 1'],
        'Python’s `//` rounds **down** (towards minus infinity): `-7 // 2` and `7 // -2` are both -4, and `%` follows the sign of the divisor. Java, C and Go round towards zero (-3).',
        'print(-7 // 2, 7 // -2, -7 % 2)'),
      choice('static-catch', 'Which language finds the mistake in `"a" + 1`-style code BEFORE the program runs?',
        ['TypeScript / Java / Go — static typing checks types at compile time', 'Python, because it compiles the whole file and checks every type before it runs', 'JavaScript, because the browser checks all the types when it loads the file', 'All languages find it only at runtime'],
        'With [[static typing]] the compiler knows every type, so mismatches are errors before running. Python compiles the file too, but only checks syntax; types are checked at [[runtime]] (and JavaScript turns `"a" + 1` into `"a1"`).'),
      choice('ai-glue', 'If Python is slow, why is it the main language for AI and data science?',
        ['The heavy math runs in C, C++ or CUDA libraries that Python calls', 'Python has a special fast mode for AI', 'AI code does not need speed', 'Python compiles your loops to GPU code by itself when a graphics card is present'],
        'Python is the “glue”: short, readable code that calls libraries written in fast languages. The time is spent inside those libraries, not in the Python lines.'),
      choice('interview-costs', 'You use Python in a coding interview. What do interviewers expect you to know?',
        ['The time cost of the built-ins you call, e.g. `x in list` O(n) vs `x in set` O(1)', 'How CPython is written in C, so you can explain what every single bytecode instruction does', 'The full list of standard library modules, so you can name one for every kind of task', 'That Python code must be converted to Java at the end'],
        'Short code is the advantage; hiding a costly operation is the trap. Say the cost of `sorted` (O(n log n)), `list.pop(0)` (O(n)) or `in` on a list (O(n)) out loud.'),
    ],
    code: [
      {
        id: 'java-div',
        title: 'Divide like Java',
        prompt: 'Java and C round integer division **towards zero** (`-7 / 2` is `-3`), but Python’s `//` rounds down (`-7 // 2` is `-4`). Return `a` divided by `b` rounded towards zero, using only integer operations (no floats). `b` is never 0.',
        starter: `def java_div(a, b):
    # your code here
    pass`,
        tests: `assert java_div(7, 2) == 3
assert java_div(-7, 2) == -3
assert java_div(7, -2) == -3
assert java_div(-7, -2) == 3
assert java_div(6, 3) == 2
assert java_div(-6, 3) == -2
assert java_div(10 ** 20 + 1, -1) == -(10 ** 20 + 1)`,
        hint: 'Divide the absolute values with `//`, then make the result negative when exactly one of `a` and `b` is negative.',
        solution: `def java_div(a, b):
    q = abs(a) // abs(b)
    if (a < 0) != (b < 0):
        return -q
    return q`,
      },
    ],
    explain: [
      {
        id: 'strengths-weaknesses',
        question: 'What are Python’s main strengths and weaknesses compared with Java or Go?',
        points: [
          'Strength: short, readable code; fast to write and change',
          'Strength: huge standard library and the best AI / data ecosystem',
          'Strength: ints never overflow; great for interviews and scripts',
          'Weakness: slower CPU work (interpreter, objects), GIL limits threads',
          'Weakness: dynamic typing → more runtime errors, needs tests / mypy; more memory per value',
        ],
        answer: 'Python’s strengths are short, readable code that is quick to write and change, a very large standard library, and the strongest ecosystem for AI and data. Its ints never overflow, and the built-ins make interview and script code compact. Its weaknesses are speed and parallelism: pure-Python CPU work is much slower than Java or Go because of the interpreter and boxed objects, and the GIL stops threads from running Python code in parallel. Dynamic typing means many mistakes show up only at runtime, so a large Python codebase needs good tests and type checking with mypy, and it uses more memory per value. Java and Go give you static types and real parallel threads or goroutines, at the cost of more code.',
      },
    ],
  },
}

export const PYTHON_FOUNDATION_VARIANTS: Record<string, ChoiceQuestion[]> = {
  'py-how-python-runs': [
    alt('two-stages', 'Line 1 of a file is `print("hi")` and line 10 has a missing colon (`if x > 0`). Why is "hi" never printed?',
      ['Stage 1 — compiling the whole file to bytecode — fails, so the virtual machine never starts', 'Python runs line 1 first, but the error on line 10 deletes the output before you can see it', 'print is disabled when a file has errors', 'Python runs the file from the bottom up'],
      'CPython compiles the **whole** file to [[bytecode]] before running anything. A syntax error stops that stage, so not even line 1 runs.'),
    alt('is-vs-eq', PRINT, ['[0, 1] True', '[0] False', '[0, 1] False', '[0] True'],
      '`b = a` does not copy: both names point to one list. Appending through `b` changes the object that `a` also points to, and `a is b` is True.',
      'a = [0]\nb = a\nb.append(1)\nprint(a, a is b)'),
    alt('type-hints', PRINT, ['3.5', 'TypeError', '3', '1.52'],
      'The hints say `int`, but Python does not check them at runtime. `1.5 + 2` is `3.5`.',
      'def add(a: int, b: int) -> int:\n    return a + b\n\nprint(add(1.5, 2))'),
    alt('refcount', '`a = [1, 2, 3]`, then `a = None`. When is the list freed in CPython (no other names point to it)?',
      ['At once: its reference count drops to 0', 'Only when the program ends', 'At the next run of the garbage collector for cycles', 'Never: lists are not freed'],
      'With [[reference counting]], the moment the last reference disappears the object is freed. The cycle collector is only needed for groups that point to each other.'),
    alt('why-slow', 'Why is `sum(nums)` usually much faster than adding the numbers with your own `for` loop?',
      ['Its loop runs in C, without the per-step cost of the virtual machine', 'It splits the list into parts and adds them on all CPU cores at the same time', 'sum() skips some numbers', 'Python remembers the result of sum() and gives it back the next time you call it'],
      'Built-ins are written in C. Your `for` loop pays the [[interpreter]]’s overhead on every step; the loop inside `sum` does not.'),
    alt('gil', 'A program downloads 50 web pages with 10 threads in standard CPython. Do the threads help?',
      ['Yes: while one thread waits for the network, the GIL is released and other threads run', 'No: the GIL makes every thread wait until the first thread has finished all its downloads', 'No: threads only help CPU work', 'Yes: the GIL runs each of the 10 threads on its own CPU core, so all of them work in parallel'],
      'The [[gil|GIL]] only stops threads from running Python bytecode at the same moment. Waiting for I/O releases it, so threads are a good fit for downloads.'),
  ],
  'py-real-world': [
    alt('big-ints', PRINT, ['100000000000000000001', '1e+20', '100000000000000000000', 'OverflowError'],
      'Python ints are exact at any size ([[arbitrary precision]]), so the + 1 is kept. A float (`1e20`) would lose it.',
      'print(10 ** 20 + 1)'),
    alt('java-overflow', PRINT, ['-2147483647', '2147483649', '1', '-1'],
      '`to_int32` copies Java’s 32-bit int: 2³¹ + 1 is too big, so it wraps around to -2³¹ + 1 = -2147483647.',
      'def to_int32(n):\n    n = n % 2 ** 32\n    if n >= 2 ** 31:\n        n -= 2 ** 32\n    return n\n\nprint(to_int32(2 ** 31 + 1))'),
    alt('floor-div', PRINT, ['-3 -4', '-4 -4', '-3 -3', '-4 -3'],
      '`int(-7 / 2)` cuts the float -3.5 towards zero → -3 (what Java gives). `-7 // 2` rounds down → -4.',
      'print(int(-7 / 2), -7 // 2)'),
    alt('static-catch', 'In Python, when is a type mistake like `len(5)` found?',
      ['When that line runs (or earlier only if you use a type checker like mypy)', 'When the file is compiled to bytecode, before the first line of the program runs', 'Never: Python fixes it automatically', 'When the computer starts'],
      'Python checks types at [[runtime]]. Compiling to bytecode only checks syntax. A static checker such as mypy can find it before running, which is what Java or Go compilers do by default.'),
    alt('ai-glue', 'In a PyTorch training loop written in Python, where does most of the time go?',
      ['Inside PyTorch’s C++ / CUDA code doing the math on the GPU', 'In the Python `for` loop, which adds up the numbers one after the other', 'In Python’s garbage collector, which cleans up after every step', 'In printing the progress after each batch'],
      'Each Python line launches big chunks of work in fast code. Python is the glue, so its slowness hardly matters here.'),
    alt('interview-costs', 'In a Python interview solution, which line hides an O(n) cost inside a loop and can make the whole solution O(n²)?',
      ['`if x in seen_list:` where seen_list is a list', '`if x in seen_set:` where seen_set is a set', '`n = len(nums)`', '`seen_set.add(x)`'],
      '`in` on a list scans every item — O(n). In a loop that is O(n²). A set makes it O(1) on average. Saying this out loud shows you know what the short Python line really costs.'),
  ],
}
