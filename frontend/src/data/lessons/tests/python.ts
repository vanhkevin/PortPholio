import type { LessonTest } from '../types'
import { PRINT, choice } from './helpers'

export const PYTHON_TESTS: Record<string, LessonTest> = {
  'py-variables': {
    choice: [
      choice('floor-neg', PRINT, ['-4 1', '-3 -1', '-3 1', '-4 -1'],
        '`//` is [[floor division]]: it always rounds **down**, so −3.5 becomes −4. Python then picks `%` so that `(a // b) * b + a % b == a`: `-4 * 2 + 1 == -7`. In C or Java the answer would be `-3 -1`, so be careful when you translate code.',
        'print(-7 // 2, -7 % 2)'),
      choice('rebind', PRINT, ['[1, 2]', '[1, 2, 3]', '[3]', 'TypeError'],
        '`a + [3]` builds a **new** list, and then the name `a` points to that new list. `b` still points to the old one. Assignment never changes the object a name pointed to before.',
        'a = [1, 2]\nb = a\na = a + [3]\nprint(b)'),
      choice('inplace', PRINT, ['[1, 2, 3]', '[1, 2]', '[3]', 'TypeError'],
        'For a list, `+=` changes the list **in place** (like `extend`). `a` and `b` are two names for the same list, so `b` sees the change. Compare it with the question about `a = a + [3]`: the result is different.',
        'a = [1, 2]\nb = a\na += [3]\nprint(b)'),
      choice('int-immutable', PRINT, ['10', '11', 'None', 'NameError'],
        'An `int` is [[immutable]]. `x += 1` cannot change the object `10`, so Python makes a new object `11` and moves the name `x` to it. `y` still points to `10`.',
        'x = 10\ny = x\nx += 1\nprint(y)'),
      choice('float-compare', 'Which is the safest way to check that two floats `a` and `b` are equal?',
        ['`abs(a - b) < 1e-9` (or `math.isclose(a, b)`)', '`a == b`', '`round(a) == round(b)`', '`int(a) == int(b)`'],
        'Compare with a small [[tolerance]]. `round` and `int` throw away too much: `round(0.4) == round(0.1)` is True, but the numbers are very different.'),
      choice('bool-int', PRINT, ['2', 'True', 'TrueTrue', 'TypeError'],
        '`bool` is a kind of `int`: `True` is 1 and `False` is 0. This is useful: `sum(x > 0 for x in nums)` counts the positive numbers.',
        'print(True + True)'),
    ],
    code: [
      {
        id: 'reverse-int',
        title: 'Reverse an integer',
        prompt: 'Return the digits of `n` in reverse order, and keep the sign: `123 → 321`, `-120 → -21`. Do not use strings — use `%` and `//`. Be careful: `%` and `//` act differently with negative numbers.',
        starter: `def reverse_int(n):
    # your code here
    pass`,
        tests: `assert reverse_int(123) == 321
assert reverse_int(-123) == -321
assert reverse_int(-120) == -21
assert reverse_int(0) == 0
assert reverse_int(5) == 5`,
        hint: 'Save the sign, work with `abs(n)`, and build the result with `r = r * 10 + n % 10`.',
        solution: `def reverse_int(n):
    sign = -1 if n < 0 else 1
    n = abs(n)
    r = 0
    while n > 0:
        r = r * 10 + n % 10
        n //= 10
    return sign * r`,
      },
    ],
    explain: [
      {
        id: 'aliasing',
        question: 'An interviewer asks: “You wrote `b = a` and then changed `b`. Sometimes `a` changes too, sometimes it does not. Why?” Explain it with examples.',
        points: [
          'A variable is a name that points to an object; `b = a` copies the pointer, not the object',
          'Mutable objects (list, dict, set) can change in place, so both names see the change',
          'Immutable objects (int, str, tuple) cannot change; “changing” them makes a new object',
          'In-place operations (`append`, `+=` on a list) change the object; `b = b + [x]` makes a new one',
          'To copy: `a[:]` / `list(a)` (shallow) or `copy.deepcopy(a)` for nested lists',
        ],
        answer: 'In Python a variable is only a name that points to an object. `b = a` does not copy anything — now two names point to the same object. If the object is mutable, like a list, `b.append(4)` changes that one object, so `a` shows the change too. If the object is immutable, like an int or a string, it can never change: `b += 1` makes a new object and moves only `b` to it, so `a` stays the same. The same thing is true for lists when I rebind: `b = b + [4]` builds a new list. When I really need an independent copy, I use `a[:]` or `list(a)`, and `copy.deepcopy` if the list contains other lists.',
      },
    ],
  },

  'py-strings': {
    choice: [
      choice('slice-basic', PRINT, ['ter iew', 'nte iew', 'ter view', 'terv ew'],
        '`s[2:5]` takes indexes 2, 3 and 4 — the stop index 5 is **not** included. `s[-3:]` starts 3 characters from the end and goes to the end.',
        's = "interview"\nprint(s[2:5], s[-3:])'),
      choice('slice-step', PRINT, ['cba ace', 'cba bdf', 'abc ace', 'cba ac'],
        'A step of `-1` walks backwards, so `[::-1]` reverses. A step of `2` takes every second character, starting at index 0: a, c, e.',
        'print("abc"[::-1], "abcdef"[::2])'),
      choice('split-none', PRINT, ["['a', 'b']", "['', 'a', '', 'b', '']", "[' a', ' b ']", "['a', '', 'b']"],
        '`split()` with **no** argument is special: it splits on any run of whitespace and drops empty pieces. That is why it is the best way to get the words of a sentence.',
        'print(" a  b ".split())'),
      choice('immutable-method', PRINT, ['hello', 'HELLO', 'None', 'Hello'],
        'String methods never change the string — strings are [[immutable]]. `s.upper()` returns a new string, and here nobody keeps it. You need `s = s.upper()`.',
        's = "hello"\ns.upper()\nprint(s)'),
      choice('concat-loop', 'Why can `s += ch` inside a loop of n steps cost O(n²)?',
        ['Each `+=` may copy the whole string into a new one, and the copies get longer and longer', 'Strings are stored as linked lists, so Python walks to the end of the string for every new letter', 'Python checks the whole string for errors and sorts its characters again on every single `+=`', 'It is O(n); `+=` is always cheap'],
        'Because strings are immutable, adding to a string can mean copying everything so far: 1 + 2 + … + n = O(n²) characters. CPython sometimes optimises this case, but you should not depend on it. Collect pieces in a list and call `"".join(parts)` once: O(n).'),
      choice('ord-diff', PRINT, ['3', '4', '100', "'d'"],
        '`ord` gives the character code: `a` is 97 and `d` is 100, so the difference is 3. `ord(ch) - ord("a")` turns `a…z` into `0…25` — the index for a 26-letter count list.',
        'print(ord("d") - ord("a"))'),
    ],
    code: [
      {
        id: 'common-prefix',
        title: 'Longest common prefix',
        prompt: 'Return the longest [[prefix]] that all words share, or `""` if there is none (LeetCode 14).',
        starter: `def longest_common_prefix(words):
    # your code here
    pass`,
        tests: `assert longest_common_prefix(["flower", "flow", "flight"]) == "fl"
assert longest_common_prefix(["dog", "racecar", "car"]) == ""
assert longest_common_prefix(["alone"]) == "alone"
assert longest_common_prefix(["ab", "a"]) == "a"`,
        hint: 'Take the first word as the prefix. For each other word, make the prefix shorter until the word starts with it.',
        solution: `def longest_common_prefix(words):
    prefix = words[0]
    for w in words[1:]:
        while not w.startswith(prefix):
            prefix = prefix[:-1]
    return prefix`,
      },
    ],
    explain: [
      {
        id: 'why-immutable',
        question: 'Why are strings immutable in Python? Give two benefits and one cost, and say how you deal with the cost.',
        points: [
          'Safe to share: two names can point to one string and nobody can change it',
          'Hashable: strings can be dict keys and set items (the hash never changes)',
          'Cost: every change makes a new string (copying)',
          'Fix: collect pieces in a list and `"".join` once; or use a list of characters and join at the end',
        ],
        answer: 'Because a string can never change, it is safe to share: many names can point to the same string, and nobody can break it by accident. It also means the hash of a string never changes, so strings can be dict keys and set items, and Python can store the hash and reuse it. The cost is that every “change” — `replace`, `upper`, `+=` — creates a new string and copies characters. In a loop that can become O(n²). So I collect the pieces in a list and call `"".join(parts)` once, or I turn the string into a list of characters, edit the list, and join it at the end.',
      },
    ],
  },

  'py-lists': {
    choice: [
      choice('grid-trap', PRINT, ['[[1, 0], [1, 0]]', '[[1, 0], [0, 0]]', '[[1, 1], [0, 0]]', 'TypeError'],
        '`[[0] * 2] * 2` puts the **same** inner list in two places ([[aliasing]]). Changing `grid[0]` also changes `grid[1]`. Build grids with a comprehension: `[[0] * 2 for _ in range(2)]`.',
        'grid = [[0] * 2] * 2\ngrid[0][0] = 1\nprint(grid)'),
      choice('sort-none', PRINT, ['None', '[1, 2, 3]', '[3, 1, 2]', 'True'],
        '`list.sort()` sorts the list itself and returns `None`. This shows that it changes data in place. Use `sorted(a)` when you want a new list back.',
        'a = [3, 1, 2]\nb = a.sort()\nprint(b)'),
      choice('insert-front', 'What is the cost of `a.insert(0, x)` on a list with n items?',
        ['O(n): all items move one place to the right', 'O(1): Python keeps free space at the front', 'O(log n)', 'O(1) amortized, like append'],
        'A list only keeps free space at the **end**. Inserting at the front moves every item. For a queue, use `collections.deque`, which is O(1) at both ends.'),
      choice('amortized', 'Why is `append` O(1) “amortized” and not simply O(1)?',
        ['A full list must copy everything to a bigger array, but this is rare', 'Python sorts the list again after some appends, and sorting takes more than O(1) time', 'The first append must create the array and costs O(n), and every later append costs O(1)', 'Because of the garbage collector'],
        'When there is no free slot, Python allocates a bigger array (about 1.125× bigger plus a bit) and copies all items: O(n) for that one append. Because the size grows by a factor, n appends cause only O(n) copying in total, so the [[amortized]] cost is O(1).'),
      choice('shallow-copy', PRINT, ['[[1, 9], [2]]', '[[1], [2]]', '[[9], [2]]', '[[1, 9], [2, 9]]'],
        '`a[:]` is a **shallow** copy: a new outer list, but the inner lists are the same objects. Changing an inner list is visible through both. Use `copy.deepcopy(a)` to copy everything.',
        'a = [[1], [2]]\nb = a[:]\nb[0].append(9)\nprint(a)'),
      choice('membership', 'You must check 1,000,000 times whether a number is in a list of 100,000 numbers. What should you do?',
        ['Turn the list into a set once, then use `x in s` (O(1) on average each time)', 'Sort the list once, then use `x in s`, because `in` is O(log n) on a sorted list', 'Use `x in list`; it is fast enough', 'Use `list.index(x)` inside try/except'],
        '`x in list` is O(n), so this would be about 10¹¹ steps. Building a set costs O(n) one time, and then each check is O(1) on average.'),
    ],
    code: [
      {
        id: 'merge-sorted',
        title: 'Merge two sorted lists',
        prompt: 'Both lists are sorted. Return one sorted list with all items in **O(n + m)** — do not call `sort`. This is the merge step of merge sort.',
        starter: `def merge_sorted(a, b):
    # your code here
    pass`,
        tests: `assert merge_sorted([1, 4, 7], [2, 3, 9]) == [1, 2, 3, 4, 7, 9]
assert merge_sorted([], [1, 2]) == [1, 2]
assert merge_sorted([1, 1], [1]) == [1, 1, 1]
assert merge_sorted([5], []) == [5]`,
        hint: 'Two indexes `i` and `j`. Each step, append the smaller of `a[i]` and `b[j]`. At the end, add what is left with slices.',
        solution: `def merge_sorted(a, b):
    i = j = 0
    out = []
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i])
            i += 1
        else:
            out.append(b[j])
            j += 1
    return out + a[i:] + b[j:]`,
      },
    ],
    explain: [
      {
        id: 'list-growth',
        question: 'Explain how a Python list stores its items and what happens when you call `append`. Why is `append` O(1) amortized, while `insert(0, x)` and `x in list` are O(n)?',
        points: [
          'A list is a dynamic array: references stored next to each other in memory',
          'Index access is O(1) because the address can be computed',
          'There is spare space at the end; append writes into it',
          'When full, a bigger array is allocated and items are copied; growth by a factor makes the average O(1)',
          'Insert at the front shifts every item; `in` checks items one by one',
        ],
        answer: 'A list is a dynamic array: it stores references to its items next to each other in one block of memory. Because of that, `a[i]` is O(1) — Python can compute where item i is. The block has some free space at the end, so `append` usually just writes into the next free slot. When the block is full, Python allocates a bigger block and copies all references, which is O(n) for that one append. But the size grows by a factor, so this happens rarely, and the total cost of n appends is O(n) — O(1) amortized per append. `insert(0, x)` must move every item one place to the right, so it is O(n). And `x in list` has no index to use, so it compares items one by one: O(n).',
      },
    ],
  },

  'py-dicts-sets': {
    choice: [
      choice('get-default', PRINT, ['None 0', 'KeyError', '0 0', 'None None'],
        '`get` never raises an error. Without a default it returns `None`; with a default it returns the default. `d["b"]` would raise `KeyError`.',
        'd = {"a": 1}\nprint(d.get("b"), d.get("b", 0))'),
      choice('list-key', 'What happens with `d = {[1, 2]: "x"}`?',
        ["`TypeError: unhashable type: 'list'`", 'It works, the key is the list', 'Python turns the list into a tuple', 'The key becomes `"[1, 2]"`'],
        'Dict keys must be [[hashable]]. A list can change, so its hash could change, and Python would look in the wrong slot. Use a tuple: `{(1, 2): "x"}`.'),
      choice('worst-case', '`x in my_set` is O(1) on average. When can it become O(n)?',
        ['When many keys have the same hash slot (collisions)', 'When the set has more than 1,000 items', 'When the values are strings', 'Never; it is always O(1)'],
        'If many keys land in the same slot ([[collision|collisions]]), Python must compare them one by one. With a good hash function this is very rare, so we say O(1) **average**, O(n) worst case. In an interview, saying this shows you really understand hash tables.'),
      choice('set-ops', PRINT, ['{2, 3} {1, 2, 5}', '{1, 2, 3, 4} {2}', '{2, 3} {1, 5}', '{1, 4} {1, 2, 5}'],
        '`&` is the intersection (items in both), `|` is the union (items in either).',
        'print({1, 2, 3} & {2, 3, 4}, {1, 2} | {2, 5})'),
      choice('count-pattern', PRINT, ["{'a': 2, 'b': 1}", "{'a': 1, 'b': 1}", 'KeyError', "{'b': 1, 'a': 2}"],
        '`counts.get(w, 0) + 1` is the classic counting pattern. A dict keeps keys in the order they were **first** added, so `a` comes first.',
        'counts = {}\nfor w in ["a", "b", "a"]:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)'),
      choice('two-sum-order', 'In Two Sum, why do we check `target - x in seen` **before** we add `x` to `seen`?',
        ['So that a number cannot pair with itself (for example `[3]` with target 6)', 'Because adding to a dict is slower than searching in it, so it should come last', 'So that the dict keeps the numbers in the same order as they have in the list', 'There is no reason; both orders always work'],
        'If you store `x` first, then `x = 3, target = 6` finds `3` — itself — and returns the same index twice. Checking first means `seen` only holds numbers **before** the current one. And `[3, 3]` still works, because the second 3 finds the first.'),
    ],
    code: [
      {
        id: 'isomorphic',
        title: 'Isomorphic strings',
        prompt: 'Two strings are [[isomorphic]] if you can replace each character of `s` to get `t`, using one fixed mapping: every `a` becomes the same character, and two different characters never become the same one. `"egg"`/`"add"` → True, `"foo"`/`"bar"` → False, `"badc"`/`"baba"` → False.',
        starter: `def is_isomorphic(s, t):
    # your code here
    pass`,
        tests: `assert is_isomorphic("egg", "add") is True
assert is_isomorphic("foo", "bar") is False
assert is_isomorphic("paper", "title") is True
assert is_isomorphic("badc", "baba") is False
assert is_isomorphic("ab", "aa") is False`,
        hint: 'Keep **two** dicts: `s → t` and `t → s`. If a character already has a mapping and it is different, return False.',
        solution: `def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    s_to_t, t_to_s = {}, {}
    for a, b in zip(s, t):
        if s_to_t.get(a, b) != b or t_to_s.get(b, a) != a:
            return False
        s_to_t[a] = b
        t_to_s[b] = a
    return True`,
      },
    ],
    explain: [
      {
        id: 'hash-table',
        question: 'Explain step by step what happens inside Python when you run `d["apple"] = 5` and later `d["apple"]`. What is a collision, and how does it affect speed?',
        points: [
          '`hash("apple")` gives a number; the number (mod the table size) picks a slot',
          'The slot stores the key, its hash and the value',
          'Lookup hashes again, goes to the slot and checks the key with `==`',
          'Collision: two keys want the same slot; Python tries other slots (open addressing)',
          'The table grows when it gets about 2/3 full, so collisions stay rare: O(1) average, O(n) worst case',
        ],
        answer: 'First Python calls `hash("apple")`, which gives a big integer. It uses part of that number to choose a slot in an internal table, and stores the key, the hash and the value there. On lookup it does the same: hash the key, go to that slot, and confirm with `==` that the key there is really "apple", then return 5. A collision happens when two different keys want the same slot. CPython then tries other slots in a fixed order (open addressing) until it finds the key or an empty slot. If many keys collide, a lookup has to check many slots, so the worst case is O(n). To keep collisions rare, the table is resized when it gets about two-thirds full, so the average cost stays O(1).',
      },
    ],
  },

  'py-loops-functions': {
    choice: [
      choice('mutable-default', PRINT, ['1 2 3', '1 1 1', '3 3 3', 'TypeError'],
        'The default list is created **once**, when Python runs the `def` line. Every call without `acc` uses the same list, so it keeps growing. Fix: `acc=None`, then `if acc is None: acc = []` inside.',
        'def f(x, acc=[]):\n    acc.append(x)\n    return len(acc)\n\nprint(f(1), f(2), f(3))'),
      choice('break-continue', PRINT, ['0,2,', '0,1,2,', '0,2,3,4,', '0,'],
        '`continue` skips the rest of this round (so 1 is not printed). `break` leaves the loop completely (so nothing after 3 is printed).',
        'for x in range(5):\n    if x == 3:\n        break\n    if x == 1:\n        continue\n    print(x, end=",")'),
      choice('comp-filter', PRINT, ['[2, 6]', '[0, 4, 8]', '[2, 4, 6, 8]', '[1, 3]'],
        '`if x % 2` keeps odd numbers (1 and 3, because 1 is truthy). Then each one is doubled.',
        'print([x * 2 for x in range(5) if x % 2])'),
      choice('unbound-local', 'What happens when this code runs?',
        ['`UnboundLocalError`: `count` is local in `inc`, but it is read before it has a value', 'It works: `count` inside `inc` is the global variable, so it becomes 1 and nothing is printed', '`NameError: count is not defined`, because a function can never read a global variable at all', '`count` becomes 1 and then 2'],
        'Because `inc` assigns to `count`, Python treats `count` as local in the whole function. `count += 1` first reads it — but the local one has no value yet. Use `global count` (or `nonlocal` inside a nested function), or better, return the new value.',
        'count = 0\n\ndef inc():\n    count += 1\n\ninc()'),
      choice('for-else', PRINT, ['not found', 'nothing is printed', 'SyntaxError', '3'],
        'The `else` of a loop runs when the loop finished **without** `break`. It is a clean way to write “search, and do something if not found”.',
        'for x in [1, 2, 3]:\n    if x == 5:\n        break\nelse:\n    print("not found")'),
      choice('recursion-space', 'What is the extra memory of a recursive `factorial(n)`?',
        ['O(n): n calls wait on the call stack at the same time', 'O(1): each call uses one number and gives its memory back at once', 'O(log n)', 'O(n²)'],
        'Many people forget this: recursion is not free. Each waiting call keeps its own frame. The loop version uses O(1) memory.'),
    ],
    code: [
      {
        id: 'flatten',
        title: 'Flatten a nested list',
        prompt: 'Return all numbers from a list that can contain lists inside lists, at any depth: `[1, [2, [3, 4]], 5]` → `[1, 2, 3, 4, 5]`. Use [[recursion]]. Think first: what is the [[base case]]? (`isinstance(item, list)` tells you if an item is a list.)',
        starter: `def flatten(items):
    # your code here
    pass`,
        tests: `assert flatten([1, [2, [3, 4]], 5]) == [1, 2, 3, 4, 5]
assert flatten([]) == []
assert flatten([[[]]]) == []
assert flatten([[1], [[2]], 3]) == [1, 2, 3]`,
        hint: 'For each item: if `isinstance(item, list)`, add everything from `flatten(item)` (with `out += flatten(item)`); otherwise `out.append(item)`.',
        solution: `def flatten(items):
    out = []
    for item in items:
        if isinstance(item, list):
            out.extend(flatten(item))
        else:
            out.append(item)
    return out`,
      },
    ],
    explain: [
      {
        id: 'default-bug',
        question: 'Explain the mutable default argument bug: what you see, why it happens, and the standard fix. Where could this bug appear in real code?',
        points: [
          'Symptom: data from earlier calls appears in later calls',
          'Default values are created once, when the `def` line runs, not on every call',
          'A mutable default (list, dict, set) is shared by all calls that do not pass the argument',
          'Fix: `param=None`, then create the object inside the function',
          'Real code: caches, config dicts, request handlers that keep data between requests',
        ],
        answer: 'The symptom is that a function “remembers” data from earlier calls: `add(1)` returns `[1]`, and then `add(2)` returns `[1, 2]`. This happens because Python creates default values only once, when it runs the `def` line. So a default list is one object that every call shares, and `append` changes it in place. The fix is to use `None` as the default and create a new list inside: `if items is None: items = []`. In real code this bug is dangerous in things like web request handlers or helper functions with a default dict of options — data from one user or one request can leak into the next.',
      },
    ],
  },

  'py-toolkit': {
    choice: [
      choice('counter-missing', PRINT, ['2', '3', 'KeyError', '0'],
        'Reading a missing key from a `Counter` returns 0 but **does not add** the key. So the length stays 2.',
        'from collections import Counter\nc = Counter("aab")\nc["z"]\nprint(len(c))'),
      choice('defaultdict-missing', PRINT, ['1', '0', 'KeyError', 'None'],
        'With a `defaultdict`, **just reading** a missing key creates it (here with `int()` = 0). Be careful: checking `d[k]` in a loop can fill the dict with empty keys. Use `k in d` to check.',
        'from collections import defaultdict\nd = defaultdict(int)\nd["z"]\nprint(len(d))'),
      choice('heap-not-sorted', PRINT, ['[1, 5, 4]', '[1, 4, 5]', '[5, 4, 1]', '[4, 1, 5]'],
        'A [[heap]] is **not** a sorted list. It only promises that `h[0]` is the smallest, and every parent is ≤ its children. Never read `h[-1]` and think it is the largest.',
        'import heapq\nh = [5, 1, 4]\nheapq.heapify(h)\nprint(h)'),
      choice('k-largest-cost', 'You keep the k largest of n numbers with a min-heap of size k. What is the time?',
        ['O(n log k)', 'O(n log n)', 'O(k log n)', 'O(n + k)'],
        'Each of the n items does at most one push and one pop on a heap of size k, and each costs O(log k). When k is much smaller than n, this is better than sorting.'),
      choice('multi-key-sort', PRINT, ["['ccc', 'bb', 'dd', 'a']", "['a', 'bb', 'dd', 'ccc']", "['ccc', 'dd', 'bb', 'a']", "['a', 'bb', 'ccc', 'dd']"],
        'The key is a tuple: first `-len(w)` (longest first), and for equal lengths `w` (A to Z). Negating a number is the easy way to sort one field in reverse.',
        'print(sorted(["bb", "a", "ccc", "dd"], key=lambda w: (-len(w), w)))'),
      choice('deque-why', 'Why is `deque.popleft()` better than `list.pop(0)` in BFS?',
        ['`popleft` is O(1); `pop(0)` is O(n) because all items move', '`deque` keeps its items sorted, so the smallest one is always first', '`list.pop(0)` removes the last item, so the order would be wrong', 'There is no difference'],
        'A [[deque]] is built for fast work at both ends. With `list.pop(0)`, BFS on a big graph becomes O(n²).'),
    ],
    code: [
      {
        id: 'k-closest',
        title: 'K closest points to the origin',
        prompt: 'Return the `k` points closest to `(0, 0)`, in any order (NeetCode: *K Closest Points to Origin*). Use a heap. You do not need the square root: compare `x*x + y*y`.',
        starter: `import heapq

def k_closest(points, k):
    # your code here
    pass`,
        tests: `assert sorted(k_closest([[1, 3], [-2, 2]], 1)) == [[-2, 2]]
assert sorted(k_closest([[3, 3], [5, -1], [-2, 4]], 2)) == [[-2, 4], [3, 3]]
assert sorted(k_closest([[0, 1], [1, 0]], 2)) == [[0, 1], [1, 0]]`,
        hint: '`heapq.nsmallest(k, points, key=lambda p: p[0] ** 2 + p[1] ** 2)` — or push `(-dist, x, y)` into a heap of size k.',
        solution: `import heapq

def k_closest(points, k):
    return heapq.nsmallest(k, points, key=lambda p: p[0] ** 2 + p[1] ** 2)`,
      },
    ],
    explain: [
      {
        id: 'top-k-compare',
        question: 'Explain when you would use `Counter`, `defaultdict`, `deque` and `heapq`. Give one real interview problem (or real work task) for each, and the key cost that makes it the right tool.',
        points: [
          '`Counter`: counting things — anagrams, top-k frequent, word counts; counting is O(n)',
          '`defaultdict(list)`: grouping without checking for missing keys — group anagrams, adjacency lists for graphs',
          '`deque`: a queue — BFS, the last N items (`maxlen`); `append`/`popleft` are O(1), unlike `list.pop(0)`',
          '`heapq`: always get the smallest item fast — k-th largest, top k, merge sorted lists, scheduling; push/pop O(log n)',
          'Say the cost out loud: that is the reason for choosing the tool',
        ],
        answer: 'I use `Counter` whenever the question is about how often things appear: checking anagrams, finding the top k frequent values, or counting words in logs — it counts in one O(n) pass. I use `defaultdict(list)` to group things without first checking if a key exists, for example grouping anagrams by their sorted letters or building the adjacency list of a graph. I use `deque` for queues: BFS, or keeping the last N events with `maxlen`, because `append` and `popleft` are O(1) while `list.pop(0)` is O(n). And I use `heapq` when I repeatedly need the smallest (or, with negative numbers, the largest) item: the k-th largest value, the top k items, merging sorted lists or scheduling jobs — push and pop are O(log n), and a heap of size k keeps the work at O(n log k).',
      },
    ],
  },
}
