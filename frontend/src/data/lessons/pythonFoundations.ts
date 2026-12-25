import type { Lesson } from './types'

// Week 0: what Python really is. Monday (after if / else): how CPython runs a file — bytecode,
// objects, dynamic typing, memory, speed and the GIL. Wednesday (after while): what Python is
// used for at work and how it compares with JavaScript, Java, C++, Go and Rust.

const PY = 'https://docs.python.org/3'
const md = (...lines: string[]) => lines.join('\n')
const yt = (label: string, id: string) => ({ label, url: `https://www.youtube.com/watch?v=${id}` })

export const PYTHON_FOUNDATION_LESSONS: Lesson[] = [
  {
    id: 'py-how-python-runs',
    title: 'How Python runs your code',
    summary:
      'What really happens after `python app.py`: your code becomes bytecode, a virtual machine runs it, every value is an object, types are checked while the program runs, and memory is freed by counting references. Why this makes Python slower than C — and why that is usually fine.',
    minutes: 35,
    videos: [yt('Neural Download: Why Python is 100x slower than C', 'JXrPfI08euE'), yt('PyCon PL: Python internals — how does CPython work?', '4QJOEeldFUc')],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Two ways to run code',
          'A CPU only runs [[machine code]]. A [[compiler]] translates the whole program **before** it runs (C, Go, Rust); an [[interpreter]] does each step **while** it runs. [[cpython|CPython]] does both: it compiles your file to [[bytecode]], then a loop written in C, the [[virtual machine]], runs it one instruction at a time. Java adds a [[jit|JIT]] that turns hot bytecode into machine code; standard CPython does not.',
          '',
          'That is why a `SyntaxError` anywhere stops the file before line 1 (compile stage), while a `TypeError` happens only when Python **reaches** that line.',
        ),
      },
      {
        type: 'diagram',
        caption: 'CPython: compile to bytecode once, then the virtual machine runs it step by step.',
        mermaid: `flowchart LR
  A["app.py<br/>(your text)"] --> B["Compiler<br/>(part of CPython)"]
  B --> C["Bytecode<br/>(.pyc cache)"]
  C --> D["Python virtual machine<br/>(a loop written in C)"]
  D --> E["Result"]`,
      },
      {
        type: 'code',
        id: 'dis',
        caption: 'The dis module shows the bytecode of a function. The exact names change a little between Python versions — the idea does not.',
        code: `import dis

def add_tax(price):
    return price * 1.1

# Each line below is one small instruction for the Python virtual machine:
# load price, load the constant 1.1, multiply, return the result.
dis.dis(add_tax)`,
      },
      {
        type: 'text',
        md: md(
          '## Everything is an object, and names are labels',
          'Every value is an [[object]] with a type, a value and an identity (`id(x)`). A variable is a **name tag** on an object: `y = x` puts a second tag on the **same** object. `a == b` asks “equal values?”, `a is b` asks “the same object?”. Use `is` only for `None`.',
        ),
      },
      {
        type: 'code',
        id: 'objects',
        caption: 'Functions are objects too: they have a type and you can give them a second name.',
        code: `x = 42
print(type(x), isinstance(x, object))   # <class 'int'> True

def greet():
    return "hi"

say = greet                  # a second name for the same function object
print(say(), say is greet)   # hi True
print(type(greet))           # <class 'function'>

a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b)   # True False  -> equal values, two objects
print(a is c)           # True        -> one object, two names`,
      },
      {
        type: 'text',
        md: md(
          '## Dynamic typing: types are checked while the program runs',
          'Python is [[dynamically typed]]: a name has no fixed type, and the **object’s** type is checked at [[runtime]], when the operation happens. [[type hint|Type hints]] (`x: int`) help editors and `mypy`, but **Python ignores them when it runs**.',
        ),
      },
      {
        type: 'code',
        id: 'dynamic',
        caption: 'The same function works for any type that supports *. The type hint does not stop "ab".',
        code: `def double(x: int) -> int:
    return x * 2

print(double(4))      # 8
print(double("ab"))   # abab  -> the hint says int, Python does not check it
print(double([0]))    # [0, 0]

try:
    double(None)
except TypeError as e:
    print("TypeError:", e)   # only now, while running, Python finds the problem`,
      },
      {
        type: 'text',
        md: md(
          '## Memory: who cleans up?',
          'CPython uses [[reference counting]]: when no name or container points to an object any more, it is freed **at once**. Objects that point to each other never reach 0, so a [[garbage collector]] finds such cycles from time to time. Every value is a full object (a small `int` is ~28 bytes).',
        ),
      },
      {
        type: 'code',
        id: 'refcount',
        caption: 'sys.getrefcount shows the count (it is one higher than you expect, because the call itself holds a reference).',
        code: `import sys

data = [1, 2, 3]
before = sys.getrefcount(data)
alias = data                       # a second name -> one more reference
print(sys.getrefcount(data) - before)   # 1
del alias                          # the name is gone -> the count goes back down
print(sys.getrefcount(data) - before)   # 0
print(sys.getsizeof(1), "bytes for the int 1")   # about 28 on a 64-bit computer`,
      },
      {
        type: 'text',
        md: md(
          '## Why Python is slower — and how people make it fast',
          'Pure-Python loops are often **10–100× slower** than C: the virtual machine does extra work on every step, and every number is an object. Real systems stay fast because the heavy work runs in C: built-ins like `sum`, `sorted` and `dict`, and libraries like NumPy and PyTorch.',
        ),
      },
      {
        type: 'code',
        id: 'speed',
        caption: 'Timings change from computer to computer; the built-in is almost always several times faster.',
        code: `import time

nums = list(range(1_000_000))

start = time.perf_counter()
total = 0
for n in nums:            # one bytecode loop step per number
    total += n
loop_time = time.perf_counter() - start

start = time.perf_counter()
total2 = sum(nums)        # the loop runs inside C
sum_time = time.perf_counter() - start

print(total == total2)                     # True
print("sum() was faster:", sum_time < loop_time)
print(f"about {loop_time / sum_time:.0f}x faster")`,
      },
      {
        type: 'text',
        md: md(
          '## The GIL: one thread at a time',
          'The [[gil|GIL]] lets only **one [[thread]] run Python bytecode at a time** in a [[process]]. Threads still help when the program **waits** (network, disk); for CPU-heavy work on many cores, use several processes. Since Python 3.14 a separate build without the GIL is officially supported, but the standard build still has it.',
        ),
      },
      {
        type: 'callout',
        tone: 'interview',
        md: '“Is Python compiled or interpreted?” A strong answer: “Both. CPython compiles the source to bytecode, then its virtual machine interprets the bytecode. There is no JIT in the standard build, which is a big reason pure-Python loops are slower than Java or C. In practice we push heavy work into built-ins or C libraries like NumPy.”',
      },
      {
        type: 'exercise',
        id: 'describe',
        title: 'What kind of value is it?',
        prompt: 'Return `"bool"` for `True` / `False`, `"number"` for an `int` or `float`, `"text"` for a `str`, `"nothing"` for `None`, and `"other"` for anything else. Use `isinstance` and `is`. Careful: `bool` is a kind of `int` in Python, so the order of the checks matters.',
        starter: `def describe(x):
    # your code here
    pass`,
        tests: `assert describe(True) == "bool"
assert describe(False) == "bool"
assert describe(3) == "number"
assert describe(2.5) == "number"
assert describe("hi") == "text"
assert describe(None) == "nothing"
assert describe([1]) == "other"`,
        hint: 'Check `isinstance(x, bool)` **before** `isinstance(x, (int, float))`, and use `x is None` for None.',
        solution: `def describe(x):
    if isinstance(x, bool):
        return "bool"
    elif isinstance(x, (int, float)):
        return "number"
    elif isinstance(x, str):
        return "text"
    elif x is None:
        return "nothing"
    else:
        return "other"`,
      },
      {
        type: 'exercise',
        id: 'same-or-equal',
        title: 'Same object or just equal?',
        prompt: 'Return `"same object"` when `a` and `b` are one object, `"equal"` when they are two objects with equal values, and `"different"` otherwise.',
        starter: `def same_or_equal(a, b):
    # your code here
    pass`,
        tests: `x = [1, 2]
assert same_or_equal(x, x) == "same object"
assert same_or_equal(x, [1, 2]) == "equal"
assert same_or_equal(x, [2, 1]) == "different"
assert same_or_equal("a", "b") == "different"`,
        hint: '`is` first (same object), then `==` (equal values).',
        solution: `def same_or_equal(a, b):
    if a is b:
        return "same object"
    elif a == b:
        return "equal"
    else:
        return "different"`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'What are the two stages when CPython runs a file?', answer: 'It compiles the source to bytecode, then the Python virtual machine interprets the bytecode one instruction at a time.' },
          { question: 'Why is `sum(nums)` faster than a `for` loop that adds numbers?', answer: 'The loop inside `sum` runs in C; the Python loop pays the virtual machine’s cost for every step.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Python glossary: bytecode', url: `${PY}/glossary.html#term-bytecode` },
      { label: 'Python docs: dis — bytecode disassembler', url: `${PY}/library/dis.html` },
      { label: 'Python reference: Objects, values and types', url: `${PY}/reference/datamodel.html#objects-values-and-types` },
      { label: 'Python FAQ: How does Python manage memory?', url: `${PY}/faq/design.html#how-does-python-manage-memory` },
      { label: 'Python glossary: global interpreter lock', url: `${PY}/glossary.html#term-global-interpreter-lock` },
      { label: 'PEP 703: making the GIL optional', url: 'https://peps.python.org/pep-0703/' },
    ],
  },
  {
    id: 'py-real-world',
    title: 'Python in the real world, and vs other languages',
    summary:
      'Where Python is used at work, how it compares with JavaScript, Java, C++, Go and Rust (types, speed, memory, parallel work), what it is great and bad at, and why it is the best language for coding interviews.',
    minutes: 30,
    videos: [yt('Fireship: Python in 100 Seconds', 'x7X9w_GIm1s'), yt('Neural Download: Why Python is 100x slower than C', 'JXrPfI08euE')],
    blocks: [
      {
        type: 'text',
        md: md(
          '## What Python is used for at work',
          'Python is a top choice for **backend APIs** (Django, FastAPI), **data and AI** (pandas, PyTorch, with the heavy math in C++ / CUDA), **automation and scripts**, and **coding interviews**. It is usually **not** the choice for phone apps, code inside the browser, game engines or microsecond-level systems.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Python next to other languages',
          '| | Python | Java | Go | C++ / Rust |',
          '|---|---|---|---|---|',
          '| Types | dynamic | static | static | static |',
          '| CPU speed | slow | fast (JIT) | fast | fastest |',
          '| Parallel work | GIL: 1 thread runs Python | real threads | goroutines | real threads |',
          '',
          'No language wins every row: Python trades speed for **short, readable code and a huge set of libraries** (a [[trade-off]]).',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Numbers: Python ints never overflow',
          'In Java, C and Go an `int` has a fixed size, so a too-big result [[overflow|overflows]] to a wrong number with **no error**. Python ints have [[arbitrary precision]]. Division differs too: Python’s `//` rounds **down** (`-7 // 2` is `-4`), Java rounds towards zero (`-3`).',
        ),
      },
      {
        type: 'code',
        id: 'big-ints',
        caption: 'to_int32 copies what a 32-bit int in Java or C would store.',
        code: `print(2 ** 64)          # 18446744073709551616 — exact, no overflow
print(-7 // 2)          # -4 (rounds down; Java and C give -3)

def to_int32(n):
    n = n % 2 ** 32           # keep the lowest 32 bits
    if n >= 2 ** 31:          # the top bit means "negative"
        n -= 2 ** 32
    return n

print(to_int32(2 ** 31 - 1))   # 2147483647  (the largest Java int)
print(to_int32(2 ** 31))       # -2147483648 (one more: it wrapped around)`,
      },
      {
        type: 'text',
        md: md(
          '## The same task in four languages',
          'Count the even numbers: Python writes one line, Java writes every step and type: longer, but very clear and fast.',
          '',
          '```python',
          'count = sum(1 for n in nums if n % 2 == 0)',
          '```',
          '',
          '```java',
          'int count = 0;',
          'for (int n : nums) if (n % 2 == 0) count++;',
          '```',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Strengths and weaknesses',
          '**Strengths**: short readable code, a big standard library plus the largest data and AI ecosystem, runs everywhere. **Weaknesses**: slow pure CPU work and the [[gil|GIL]], more memory per value, type mistakes found only at run time (so tests matter more), not native in browsers or on phones.',
        ),
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Most Big Tech interviews let you choose the language, and Python is the most popular choice because the code is short. But interviewers expect you to **know the cost of the built-ins** you use: `x in list` is O(n), `x in set` is O(1), `sorted` is O(n log n), `list.pop(0)` is O(n). If they ask “how would this work in Java?”, mention fixed-size ints, `HashMap`, `ArrayList` and `PriorityQueue`.',
      },
      {
        type: 'exercise',
        id: 'to-signed',
        title: 'Any number of bits',
        prompt: 'Return what a signed integer with `bits` bits would hold after storing `n`. With 8 bits the range is −128 to 127, so storing 128 gives −128. It must work for every `bits`, not only 32.',
        starter: `def to_signed(n, bits):
    # your code here
    pass`,
        tests: `assert to_signed(5, 8) == 5
assert to_signed(128, 8) == -128
assert to_signed(-129, 8) == 127
assert to_signed(300, 8) == 44
assert to_signed(2 ** 31, 32) == -2 ** 31
assert to_signed(2 ** 63, 64) == -2 ** 63`,
        hint: 'Keep `n` modulo `2 ** bits`. The upper half of those values stands for the negative numbers: where does that half start?',
        solution: `def to_signed(n, bits):
    n = n % 2 ** bits
    if n >= 2 ** (bits - 1):
        n -= 2 ** bits
    return n`,
      },
      {
        type: 'exercise',
        id: 'big-factorial',
        title: 'A factorial too big for Java',
        prompt: 'Return `n!` (1 × 2 × … × n) using a loop. Java’s 64-bit `long` overflows after 20!, but Python ints just grow.',
        starter: `def factorial(n):
    # your code here
    pass`,
        tests: `assert factorial(0) == 1
assert factorial(5) == 120
assert factorial(20) == 2432902008176640000
assert factorial(25) == 15511210043330985984000000`,
        hint: 'Start with `result = 1` and multiply by every number from 2 to n.',
        solution: `def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Name two jobs where Python is a top choice, and two where it is not.', answer: 'Top: AI / data, backend APIs, scripts. Not: phone apps, browser front-end, game engines, ultra-low-latency systems.' },
          { question: 'What does `-7 // 2` give in Python, and `-7 / 2` (ints) in Java?', answer: 'Python: -4 (rounds down). Java: -3 (rounds towards zero).' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Python FAQ: What is Python good for?', url: `${PY}/faq/general.html#what-is-python-good-for` },
      { label: 'Java spec §4.2.2: integer operations (overflow)', url: 'https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html#jls-4.2.2' },
      { label: 'The Rust Book: What is ownership?', url: 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html' },
      { label: 'A Tour of Go: goroutines', url: 'https://go.dev/tour/concurrency/1' },
      { label: 'MDN: JavaScript execution model', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model' },
      { label: 'NumPy: What is NumPy?', url: 'https://numpy.org/doc/stable/user/whatisnumpy.html' },
    ],
  },
]
