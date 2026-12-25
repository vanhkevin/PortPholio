import type { Lesson } from './types'

const md = (...lines: string[]) => lines.join('\n')
const TIH = 'https://www.techinterviewhandbook.org/algorithms'
const yt = (label: string, id: string) => ({ label, url: `https://www.youtube.com/watch?v=${id}` })

export const DSA_LESSONS: Lesson[] = [
  {
    id: 'dsa-arrays-hashing',
    title: 'Arrays & Hashing',
    summary:
      'The first way to speed up almost every array problem: remember what you have seen in a hash map, so you can answer for each item in O(1). Plus two array tricks you need this week: prefix/suffix products and length-prefixed encoding.',
    minutes: 60,
    videos: [
      yt('NeetCode: Group Anagrams', 'vzdNOK2oB2E'),
      yt('NeetCode: Top K Frequent Elements (bucket sort)', 'YPTqKIgVk-k'),
      yt('NeetCode: Encode and Decode Strings', 'B1k_sxOSgv8'),
      yt('NeetCode: Product of Array Except Self', 'bNvIQI2wAjk'),
      yt('NeetCode: Valid Sudoku', 'TjFXEUCMqI8'),
      yt('NeetCode: Longest Consecutive Sequence', 'P6RZZMu_maU'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## The core move: trade memory for time',
          '[[brute force]] compares every pair: **O(n²)**. Ask instead *“have I already seen what I need?”*: a [[hash map]] (dict) or set answers in **O(1)**, so one pass is enough: **O(n) time, O(n) memory**. That is the [[trade-off]].',
          '',
          'The skill is choosing **the key**:',
          '',
          '| Question | Key | Example |',
          '| --- | --- | --- |',
          '| Seen this value before? | the value (a set) | Contains Duplicate |',
          '| Seen the number I need? | the [[complement]] `target - x` | Two Sum |',
          '| Which items belong together? | a [[canonical form]] | Group Anagrams |',
          '| How often does it appear? | value → count | Top K Frequent |',
        ),
      },
      {
        type: 'visual',
        visual: 'two-sum',
        caption: 'The complement key in action: one pass, one dict.',
      },
      {
        type: 'text',
        md: md(
          '## Canonical keys: grouping things that “look the same”',
          '[[anagram|Anagrams]] share one key: the sorted letters (`"eat" → "aet"`, O(k log k)) or a tuple of 26 letter counts (O(k)). Group with a `defaultdict(list)`.',
        ),
      },
      {
        type: 'code',
        id: 'canonical-key',
        code: `from collections import defaultdict

def count_key(word):
    counts = [0] * 26
    for ch in word:
        counts[ord(ch) - ord("a")] += 1
    return tuple(counts)               # lists can't be keys, tuples can

groups = defaultdict(list)
for w in ["eat", "tea", "tan", "ate", "nat", "bat"]:
    groups[count_key(w)].append(w)
print(list(groups.values()))           # [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`,
      },
      {
        type: 'text',
        md: md(
          '## Bucket sort: top-k in O(n)',
          'A count can never be bigger than n, so make **one bucket per count**: `buckets[c]` holds every value seen `c` times. Walk the buckets from high to low: the most frequent come first, O(n) in total. This is [[bucket sort]].',
        ),
      },
      {
        type: 'code',
        id: 'bucket-sort',
        code: `from collections import Counter

nums = [1, 1, 1, 2, 2, 3]
buckets = [[] for _ in range(len(nums) + 1)]
for value, count in Counter(nums).items():
    buckets[count].append(value)
print(buckets)                         # [[], [3], [2], [1], [], [], []]`,
      },
      {
        type: 'text',
        md: md(
          '## Prefix and suffix passes',
          '“Product of everything except index i”, no division: *(product left of i) × (product right of i)*. A left-to-right pass collects the [[prefix]] products, a right-to-left pass multiplies in the [[suffix]] products. O(n) time, O(1) extra memory besides the output.',
        ),
      },
      {
        type: 'visual',
        visual: 'prefix-suffix',
        caption: 'Left pass fills the left products, right pass multiplies in the right ones.',
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'Java: `HashSet` / `HashMap`, C++: `unordered_set` / `unordered_map`, JavaScript: `Set` / `Map`. Same Big O everywhere; Java just needs the types and boxing (`int` → `Integer`).',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Say the trade-off before coding: *“Brute force is O(n²). With a hash map it is O(n) time and O(n) memory.”* Expect “Can you use less memory?”: usually, sort first.',
      },
      {
        type: 'exercise',
        id: 'group-anagrams',
        title: 'Group Anagrams',
        prompt: 'Group the words that are anagrams of each other. Return a list of groups (any order).',
        starter: `def group_anagrams(strs):
    # your code here
    pass`,
        tests: `def norm(groups):
    return sorted(sorted(g) for g in groups)

assert norm(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])) == [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]]
assert norm(group_anagrams([""])) == [[""]]
assert norm(group_anagrams(["a"])) == [["a"]]`,
        hint: 'Key each word by `"".join(sorted(word))` in a `defaultdict(list)`.',
        solution: `from collections import defaultdict

def group_anagrams(strs):
    groups = defaultdict(list)
    for w in strs:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())`,
      },
      {
        type: 'exercise',
        id: 'product-except-self',
        title: 'Product of Array Except Self',
        prompt: 'Return `answer[i]` = product of every number except `nums[i]`, in O(n) and **without division**.',
        starter: `def product_except_self(nums):
    # your code here
    pass`,
        tests: `assert product_except_self([1, 2, 3, 4]) == [24, 12, 8, 6]
assert product_except_self([-1, 1, 0, -3, 3]) == [0, 0, 9, 0, 0]
assert product_except_self([2, 3]) == [3, 2]`,
        hint: 'First pass: `out[i]` = product of everything left of i. Second pass from the right: multiply by a running right product.',
        solution: `def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out`,
      },
      {
        type: 'exercise',
        id: 'longest-consecutive',
        title: 'Longest Consecutive Sequence',
        prompt: 'Return the length of the longest run of consecutive integers (in any order in the input) in **O(n)**.',
        starter: `def longest_consecutive(nums):
    # your code here
    pass`,
        tests: `assert longest_consecutive([100, 4, 200, 1, 3, 2]) == 4
assert longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]) == 9
assert longest_consecutive([]) == 0`,
        hint: 'Put everything in a set. Only start counting at `x` when `x - 1` is not in the set. Then you walk each run only once.',
        solution: `def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 not in values:
            length = 1
            while x + length in values:
                length += 1
            best = max(best, length)
    return best`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why is Longest Consecutive Sequence O(n) even with a `while` inside the `for`?', answer: 'The `while` only runs from the start of a run (`x - 1` not in the set), so every number is counted once in total.' },
          { question: 'Group Anagrams: sorted-word key or count key?', answer: 'Sorted letters cost O(k log k) per word, 26 counts cost O(k). Both work; counts are faster for long words.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Hash table', url: `${TIH}/hash-table/` },
      { label: 'Tech Interview Handbook: Array', url: `${TIH}/array/` },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-two-pointers',
    title: 'Two Pointers',
    summary:
      'Replace two nested loops with two indexes that walk towards each other. It works when you can prove that one side can never be part of the answer — usually because the data is sorted.',
    minutes: 60,
    videos: [
      yt('NeetCode: Valid Palindrome', 'jJXJ16kPFWg'),
      yt('NeetCode: Two Sum II', 'cQ1Oz4ckceM'),
      yt('NeetCode: 3Sum', 'jzZsG8n2R9A'),
      yt('NeetCode: Container With Most Water', 'UuiTKBwPgAo'),
      yt('NeetCode: Trapping Rain Water', 'ZI2z5pq0TqA'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Two indexes instead of two loops',
          'Checking every pair costs O(n²). With [[two pointers]] you keep two indexes and move **one** of them each step. Every step drops one element for good: **O(n) time, O(1) extra memory**.',
          '',
          '| Shape | How the pointers move | Problems |',
          '| --- | --- | --- |',
          '| Opposite ends | `l = 0`, `r = n - 1`, walk towards each other | Two Sum II, 3Sum, Container With Most Water, Trapping Rain Water |',
          '| Same direction | a read pointer visits everything, a write pointer marks where the next kept item goes | Remove Duplicates, Move Zeroes |',
          '',
          '**Use it when** the input is sorted (or may be sorted), you compare both ends, or you must work in place.',
        ),
      },
      {
        type: 'visual',
        visual: 'two-pointers',
        caption: 'Change the target: each step removes one number that can never be in the answer.',
      },
      {
        type: 'text',
        md: md(
          '## Why it is correct',
          'The array is sorted. If `nums[l] + nums[r]` is **too small**, `nums[l]` plus any number left of `r` is even smaller, so `nums[l]` is in no answer: `l += 1`. If it is **too big**, the same argument drops `nums[r]`.',
          '',
          'The rule “if an answer exists, it is still between `l` and `r`” is the loop’s [[invariant]]. Saying it out loud is what makes the solution convincing in an interview.',
        ),
      },
      {
        type: 'code',
        id: 'two-sum-sorted',
        caption: 'Watch the pointers move. Try another target.',
        code: `def two_sum_sorted(nums, target):
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        print(f"l={l} r={r} sum={s}")
        if s == target:
            return [l, r]
        if s < target:
            l += 1          # nums[l] is too small for every partner
        else:
            r -= 1          # nums[r] is too big for every partner
    return None

print(two_sum_sorted([1, 3, 4, 6, 8, 11], 10))
# l=0 r=5 sum=12
# l=0 r=4 sum=9
# l=1 r=4 sum=11
# l=1 r=3 sum=9
# l=2 r=3 sum=10
# [2, 3]`,
      },
      {
        type: 'text',
        md: md(
          '## 3Sum: sort, fix one, two pointers for the rest',
          'Sort. For each `i`, two pointers on the numbers after it look for `-nums[i]`: O(n) per `i`, so **O(n²)** in total instead of O(n³).',
          '',
          'Duplicates: skip `i` when `nums[i] == nums[i - 1]`, and after a hit move `l` past equal values. Sorting puts equal values next to each other.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Container With Most Water: move the shorter side',
          'Area = `min(h[l], h[r]) * (r - l)`. Moving the **taller** line can only lose: the width shrinks and the shorter line still limits the height. So always move the **shorter** one.',
          '',
          '## Trapping Rain Water: the lower wall decides',
          'Water above bar `i` = `min(max_left, max_right) - h[i]`. Keep `left_max` and `right_max`. The side with the **smaller** max can be finished now (the other side surely has a higher wall): add its water and move that pointer. One pass, O(1) memory.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In **C and C++** the two pointers can be real memory addresses (`int *l = arr;`), which is where the name comes from. In Python, Java and JavaScript they are two integer indexes. Same algorithm, same O(n).',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Give the O(n²) brute force first, then: “It is sorted, so if the sum is too small, `nums[l]` can never be in the answer. I move `l`.” That sentence is the whole proof.',
      },
      {
        type: 'exercise',
        id: 'pairs-below',
        title: 'Count pairs below a target',
        prompt: '`nums` is sorted. Return **how many** pairs `i < j` have `nums[i] + nums[j] < target`. O(n) time, O(1) extra memory, so do not test every pair.',
        starter: `def count_pairs(nums, target):
    # your code here
    pass`,
        tests: `assert count_pairs([1, 2, 3, 4], 6) == 4
assert count_pairs([1, 1, 1], 3) == 3
assert count_pairs([-3, 0, 2, 5], 2) == 2
assert count_pairs([5, 6], 11) == 0
assert count_pairs([], 10) == 0
assert count_pairs(list(range(20000)), 40000) == 199990000`,
        hint: 'Pointers at both ends. If `nums[l] + nums[r] < target`, then `l` also works with **every** index between `l` and `r`. How many pairs is that? Count them all at once, then move `l`.',
        solution: `def count_pairs(nums, target):
    l, r = 0, len(nums) - 1
    count = 0
    while l < r:
        if nums[l] + nums[r] < target:
            count += r - l
            l += 1
        else:
            r -= 1
    return count`,
      },
      {
        type: 'exercise',
        id: 'three-sum',
        title: '3Sum',
        prompt: 'Return all **different** triples `[a, b, c]` from `nums` with `a + b + c == 0`. Each triple sorted, any order of triples. Aim for O(n²).',
        starter: `def three_sum(nums):
    # your code here
    pass`,
        tests: `def norm(triples):
    return sorted(sorted(t) for t in triples)

assert norm(three_sum([-1, 0, 1, 2, -1, -4])) == [[-1, -1, 2], [-1, 0, 1]]
assert norm(three_sum([0, 1, 1])) == []
assert norm(three_sum([0, 0, 0, 0])) == [[0, 0, 0]]
assert norm(three_sum([-2, 0, 1, 1, 2])) == [[-2, 0, 2], [-2, 1, 1]]`,
        hint: 'Sort. For each `i` (skip it if it equals the previous value), run two pointers on `i+1 .. end` looking for `-nums[i]`. After a hit, move `l` while `nums[l] == nums[l - 1]`.',
        solution: `def three_sum(nums):
    nums = sorted(nums)
    out = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                out.append([nums[i], nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
    return out`,
      },
      {
        type: 'exercise',
        id: 'max-area',
        title: 'Container With Most Water',
        prompt: 'Each `height[i]` is a vertical line. Return the most water two lines can hold: `min(height[l], height[r]) * (r - l)`. O(n).',
        starter: `def max_area(height):
    # your code here
    pass`,
        tests: `assert max_area([1, 8, 6, 2, 5, 4, 8, 3, 7]) == 49
assert max_area([1, 1]) == 1
assert max_area([4, 3, 2, 1, 4]) == 16
assert max_area([1, 2, 1]) == 2`,
        hint: 'Start at both ends, keep the best area, and always move the pointer at the **shorter** line.',
        solution: `def max_area(height):
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        best = max(best, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why can Two Sum II move `l` when the sum is too small?', answer: 'The array is sorted, so `nums[l]` plus any number left of `r` is even smaller. `nums[l]` can never be in the answer.' },
          { question: 'In Container With Most Water, why move the shorter line?', answer: 'Moving the taller one makes the width smaller while the height is still limited by the shorter line, so the area can only go down.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Array (two pointers)', url: `${TIH}/array/` },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-sliding-window',
    title: 'Sliding Window',
    summary:
      'For questions about a continuous part of an array or string, keep a window [l, r]: grow it on the right, shrink it on the left. Every element goes in once and out once, so it is O(n).',
    minutes: 70,
    videos: [
      yt('NeetCode: Best Time to Buy and Sell Stock', '1pkOgXD63yU'),
      yt('NeetCode: Longest Substring Without Repeating Characters', 'wiGpQwVHdE0'),
      yt('NeetCode: Longest Repeating Character Replacement', 'gqXU1UyA8pk'),
      yt('NeetCode: Permutation in String', 'UbyhOgBN834'),
      yt('NeetCode: Minimum Window Substring', 'jSto0O4AJbM'),
      yt('NeetCode: Sliding Window Maximum', 'DfljaUwZsOk'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## A window that moves',
          'For the best [[subarray]] or substring (longest, shortest, biggest sum), checking every start and end is O(n²). A [[sliding window]] keeps one window `[l, r]` and reuses the work:',
          '',
          '1. Move `r` right and **add** `s[r]`.',
          '2. While the window breaks the rule, **remove** `s[l]` and move `l` right.',
          '3. The window is valid again: update the answer.',
          '',
          '`r` moves n times and `l` at most n times: **O(n)**, even with a `while` inside the `for`.',
          '',
          '| Window | Rule | Problems |',
          '| --- | --- | --- |',
          '| Variable, longest | grow; shrink only when invalid | Longest Substring Without Repeating, Character Replacement |',
          '| Variable, shortest | grow until valid, then shrink while still valid | Minimum Window Substring |',
          '| Fixed size k | add one on the right, remove one on the left | Permutation in String, Sliding Window Maximum |',
        ),
      },
      {
        type: 'visual',
        visual: 'sliding-window',
        caption: 'Try "pwwkew" and "bbbbb". The window only ever moves forward.',
      },
      {
        type: 'code',
        id: 'window-template',
        caption: 'The variable-size template: longest window with no repeated character.',
        code: `def longest_unique(s):
    seen = set()
    l = best = 0
    for r, ch in enumerate(s):
        while ch in seen:          # the window breaks the rule
            seen.remove(s[l])
            l += 1
        seen.add(ch)
        best = max(best, r - l + 1)
    return best

for s in ["abcabcbb", "bbbbb", "pwwkew", ""]:
    print(repr(s), longest_unique(s))
# 'abcabcbb' 3
# 'bbbbb' 1
# 'pwwkew' 3
# '' 0`,
      },
      {
        type: 'text',
        md: md(
          '## Best Time to Buy and Sell Stock',
          'Keep the **cheapest price so far**. Selling today earns `price - cheapest`. One pass, O(1) memory.',
          '',
          '## Longest Repeating Character Replacement',
          'You may change at most `k` letters. A window is valid when `length - count of its most common letter <= k`. Keep 26 counts and the highest count seen.',
          '',
          '## Permutation in String: a fixed-size window',
          'Slide a window of length `len(s1)` over `s2` and compare its 26 letter counts with those of `s1`. Each step adds one letter and removes one.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Minimum Window Substring: grow, then shrink',
          'Count what you **need** from `t`. Move `r` until the window has everything, then move `l` as far as it can while it still has everything, saving the shortest. Repeat.',
          '',
          '## Sliding Window Maximum: a monotonic queue',
          'Keep a [[deque]] of **indexes** whose values are **decreasing**. A new value pops every smaller value from the back (they can never win again). The front is the maximum; drop it when it leaves the window. Each index goes in and out once: O(n). This is a [[monotonic queue]].',
        ),
      },
      {
        type: 'code',
        id: 'window-max',
        caption: 'The monotonic queue keeps only values that can still become a maximum.',
        code: `from collections import deque

def window_max(nums, k):
    q, out = deque(), []          # q holds indexes, values decreasing
    for i, x in enumerate(nums):
        while q and nums[q[-1]] < x:
            q.pop()               # smaller values can never win again
        q.append(i)
        if q[0] <= i - k:
            q.popleft()           # the front left the window
        if i >= k - 1:
            out.append(nums[q[0]])
    return out

print(window_max([1, 3, -1, -3, 5, 3, 6, 7], 3))   # [3, 3, 5, 5, 6, 7]`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'Java uses `ArrayDeque` (`pollFirst` / `pollLast`) and C++ `std::deque` for the monotonic queue. JavaScript has no deque: use an array plus a moving `head` index, because `shift()` is O(n).',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Signals: “**contiguous** subarray / substring”, “longest / shortest / at most k”. State the rule that makes a window valid, then why it is O(n): each index enters once and leaves once. With **negative** numbers and an exact sum, a window fails: use prefix sums + a hash map.',
      },
      {
        type: 'exercise',
        id: 'longest-substring',
        title: 'Longest Substring Without Repeating Characters',
        prompt: 'Return the length of the longest substring with no repeated character. This time store the **last index** of each character in a dict, so `l` can jump straight past the repeat.',
        starter: `def length_of_longest_substring(s):
    # your code here
    pass`,
        tests: `assert length_of_longest_substring("abcabcbb") == 3
assert length_of_longest_substring("bbbbb") == 1
assert length_of_longest_substring("pwwkew") == 3
assert length_of_longest_substring("") == 0
assert length_of_longest_substring("abba") == 2`,
        hint: 'If `ch` was seen at index `j` and `j >= l`, set `l = j + 1`. Careful with "abba": never move `l` backwards.',
        solution: `def length_of_longest_substring(s):
    last = {}
    l = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        best = max(best, r - l + 1)
    return best`,
      },
      {
        type: 'exercise',
        id: 'character-replacement',
        title: 'Longest Repeating Character Replacement',
        prompt: 'You may change at most `k` characters of `s` (uppercase letters). Return the length of the longest substring that can become one repeated letter.',
        starter: `def character_replacement(s, k):
    # your code here
    pass`,
        tests: `assert character_replacement("ABAB", 2) == 4
assert character_replacement("AABABBA", 1) == 4
assert character_replacement("AAAA", 0) == 4
assert character_replacement("ABCDE", 1) == 2`,
        hint: 'Keep counts and `top` = the highest count seen. While `(r - l + 1) - top > k`, remove `s[l]` and move `l`.',
        solution: `def character_replacement(s, k):
    counts = {}
    l = top = best = 0
    for r, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        top = max(top, counts[ch])
        while (r - l + 1) - top > k:
            counts[s[l]] -= 1
            l += 1
        best = max(best, r - l + 1)
    return best`,
      },
      {
        type: 'exercise',
        id: 'min-window',
        title: 'Minimum Window Substring',
        prompt: 'Return the shortest substring of `s` that contains every character of `t` (with counts), or `""` if there is none.',
        starter: `def min_window(s, t):
    # your code here
    pass`,
        tests: `assert min_window("ADOBECODEBANC", "ABC") == "BANC"
assert min_window("a", "a") == "a"
assert min_window("a", "aa") == ""
assert min_window("aa", "aa") == "aa"`,
        hint: 'Count `need` from `t` and keep `missing = len(t)`. Grow `r`; when `missing == 0`, shrink from `l` while the window still covers `t`, saving the shortest.',
        solution: `def min_window(s, t):
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing = len(t)
    l = 0
    best = (0, float("inf"))
    for r, ch in enumerate(s):
        if need.get(ch, 0) > 0:
            missing -= 1
        need[ch] = need.get(ch, 0) - 1
        while missing == 0:
            if r - l < best[1] - best[0]:
                best = (l, r)
            need[s[l]] += 1
            if need[s[l]] > 0:
                missing += 1
            l += 1
    return "" if best[1] == float("inf") else s[best[0] : best[1] + 1]`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why is a sliding window O(n) with a `while` inside a `for`?', answer: 'Each index enters the window once (r) and leaves at most once (l), so all steps together are at most 2n.' },
          { question: 'Why keep indexes, not values, in the monotonic deque?', answer: 'You must know when the front has left the window (`index <= i - k`).' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Sliding window (in Array)', url: `${TIH}/array/` },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-stack',
    title: 'Stack',
    summary:
      'Last in, first out. A stack remembers what is still “open” — a bracket, a number waiting for its operator, a day waiting for a warmer day — and closes the most recent one first.',
    minutes: 70,
    videos: [
      yt('NeetCode: Valid Parentheses', 'WTzjTskDFMg'),
      yt('NeetCode: Min Stack', 'qkLl7nAwDPo'),
      yt('NeetCode: Evaluate Reverse Polish Notation', 'iu0082c4HDE'),
      yt('NeetCode: Generate Parentheses', 's9fokUqJ76A'),
      yt('NeetCode: Daily Temperatures', 'cTBiBSnjO3c'),
      yt('NeetCode: Car Fleet', 'Pr6T-3yB9RM'),
      yt('NeetCode: Largest Rectangle in Histogram', 'zx5Sw9130L0'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Last in, first out',
          'A [[stack]] is a pile of plates: you add on **top** and take from the **top** ([[lifo|LIFO]]). A Python `list` is a perfect stack because both operations work at the end:',
          '',
          '| Stack word | Python | Cost |',
          '| --- | --- | --- |',
          '| push | `stack.append(x)` | O(1) [[amortized]] |',
          '| pop | `stack.pop()` | O(1) |',
          '| peek | `stack[-1]` | O(1) |',
          '| is empty? | `not stack` | O(1) |',
          '',
          'Never `pop(0)`: it shifts every other item, O(n). For both ends use a `deque`.',
        ),
      },
      {
        type: 'code',
        id: 'stack-basics',
        caption: 'The browser Back button is a stack of pages.',
        code: `stack = []
for page in ["home", "search", "product"]:
    stack.append(page)          # visit a page
print(stack)                    # ['home', 'search', 'product']
print(stack.pop())              # product   (press Back)
print(stack[-1])                # search    (peek: look, do not remove)
print(len(stack), bool(stack))  # 2 True`,
      },
      {
        type: 'text',
        md: md(
          '## When to think “stack”',
          'Something is **opened** now and **closed** later, and the most recent one closes first: brackets, the [[call stack]] of functions, undo (Ctrl+Z), browser Back. Also “for each item, the **next greater / smaller** one”: items wait on the stack until a bigger one arrives.',
          '',
          'Any [[recursion]] can become a loop with your own stack, which avoids `RecursionError` on very deep input.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Valid Parentheses: match the most recent opener',
          'Push every opening bracket. For a closing bracket, the **top** of the stack must be its partner; pop it. At the end the stack must be **empty** — otherwise some bracket was never closed (`"(("`).',
        ),
      },
      {
        type: 'code',
        id: 'valid-parens-trace',
        caption: 'Each closing bracket removes the most recent opener.',
        code: `def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
        print(f"{ch} -> {stack}")
    return not stack

print(is_valid("([]{})"))
# ( -> ['(']
# [ -> ['(', '[']
# ] -> ['(']
# { -> ['(', '{']
# } -> ['(']
# ) -> []
# True`,
      },
      {
        type: 'text',
        md: md(
          '## Min Stack: remember the minimum at every level',
          '`push`, `pop`, `top` and `get_min`, all **O(1)**. Store each value together with the smallest value **at that moment**; after a pop the old minimum is back by itself. (In the class below, `__init__` runs when the object is made and `self.items` is its own list.)',
        ),
      },
      {
        type: 'code',
        id: 'min-stack',
        caption: 'Each item is (value, smallest so far).',
        code: `class MinStack:
    def __init__(self):
        self.items = []

    def push(self, x):
        smallest = min(x, self.items[-1][1]) if self.items else x
        self.items.append((x, smallest))

    def pop(self):
        self.items.pop()

    def top(self):
        return self.items[-1][0]

    def get_min(self):
        return self.items[-1][1]

s = MinStack()
for x in [5, 3, 7, 2]:
    s.push(x)
print(s.get_min())   # 2
s.pop()
print(s.get_min())   # 3
print(s.top())       # 7`,
      },
      {
        type: 'text',
        md: md(
          '## Reverse Polish Notation: numbers wait for their operator',
          '`3 4 +` means 3 + 4. Push numbers; for an operator pop two, compute, push the result. The **first** pop is the **right** operand: for `a b -` compute `a - b`.',
          '',
          'Division must round **towards zero**. Python’s `//` rounds down (`-7 // 2` is `-4`), so use `int(a / b)` (`-3`).',
        ),
      },
      {
        type: 'code',
        id: 'rpn',
        caption: '["4", "13", "5", "/", "+"] means 4 + 13 / 5.',
        code: `def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in {"+", "-", "*", "/"}:
            b = stack.pop()          # the right operand comes out first
            a = stack.pop()
            if t == "+":
                stack.append(a + b)
            elif t == "-":
                stack.append(a - b)
            elif t == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))   # round towards zero, like C and Java
        else:
            stack.append(int(t))
    return stack[0]

print(eval_rpn(["4", "13", "5", "/", "+"]))  # 6
print(-7 // 2, int(-7 / 2))                  # -4 -3`,
      },
      {
        type: 'text',
        md: md(
          '## Monotonic stack: wait for something bigger',
          'Daily Temperatures: how many days until a warmer one? Keep a stack of **indexes** still waiting; their temperatures go **down** from bottom to top (a [[monotonic stack]]). A warmer day `i` pops every colder waiting day `j` and writes `i - j`, then waits itself.',
          '',
          'Each index is pushed once and popped at most once: O(n) in total, even with a `while` inside the `for`.',
        ),
      },
      {
        type: 'code',
        id: 'daily-temps-trace',
        caption: 'The printed list is the temperatures still waiting (always decreasing).',
        code: `def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []                       # indexes of days still waiting
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
        print(i, t, [temps[k] for k in stack])
    return answer

print(daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73]))
# 0 73 [73]
# 1 74 [74]
# 2 75 [75]
# 3 71 [75, 71]
# 4 69 [75, 71, 69]
# 5 72 [75, 72]
# 6 76 [76]
# 7 73 [76, 73]
# [1, 1, 4, 2, 1, 1, 0, 0]`,
      },
      {
        type: 'text',
        md: md(
          '## Car Fleet: sort first, then stack the arrival times',
          'Sort cars **closest to the target first** and compute each arrival time `(target - p) / speed`. A car that arrives **later** than the fleet ahead can never catch it: push a new fleet. Otherwise it joins that fleet.',
        ),
      },
      {
        type: 'code',
        id: 'car-fleet',
        code: `def car_fleet(target, position, speed):
    cars = sorted(zip(position, speed), reverse=True)   # closest to target first
    stack = []                                          # arrival time of each fleet
    for p, s in cars:
        time = (target - p) / s
        if not stack or time > stack[-1]:
            stack.append(time)     # slower than the fleet ahead: a new fleet
    return len(stack)

print(car_fleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]))   # 3`,
      },
      {
        type: 'text',
        md: md(
          '## Largest Rectangle in Histogram (hard)',
          'Keep `(start, height)` on an increasing stack. A lower bar pops every taller one and measures `height * (i - start)`; the new bar takes the start of the last popped bar. A `0` at the end pops the rest. O(n).',
        ),
      },
      {
        type: 'code',
        id: 'largest-rectangle',
        code: `def largest_rectangle(heights):
    stack = []                 # (start index, height), heights increasing
    best = 0
    for i, h in enumerate(heights + [0]):
        start = i
        while stack and stack[-1][1] > h:
            j, height = stack.pop()
            best = max(best, height * (i - j))
            start = j
        stack.append((start, h))
    return best

print(largest_rectangle([2, 1, 5, 6, 2, 3]))   # 10`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**: use `ArrayDeque` (`push`, `pop`, `peek`), not the old `Stack` class. **C++**: `std::stack`. **JavaScript**: array `push` / `pop`, and `shift()` is O(n) like `pop(0)`. **Go**: append to a slice and cut with `s = s[:len(s)-1]`.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Signals: brackets or nesting, “evaluate an expression”, undo, “next greater / smaller”. Say: “Each index is pushed once and popped once, so the inner `while` is O(n) in total.” Check for an empty stack before `pop()` or `stack[-1]`.',
      },
      {
        type: 'exercise',
        id: 'brackets-to-add',
        title: 'Fewest brackets to add',
        prompt: '`s` has only `(` and `)`. Return the **smallest number** of brackets you must add, anywhere, so that every bracket has a partner. Example: `"())("` needs 2.',
        starter: `def brackets_to_add(s):
    # your code here
    pass`,
        tests: `assert brackets_to_add("())") == 1
assert brackets_to_add("(((") == 3
assert brackets_to_add("())(") == 2
assert brackets_to_add(")(") == 2
assert brackets_to_add("(()())") == 0
assert brackets_to_add("") == 0`,
        hint: 'Push each `(`. A `)` takes one `(` off the stack; if the stack is empty, that `)` needs a new partner. What does it mean when brackets are still on the stack at the end?',
        solution: `def brackets_to_add(s):
    stack = []
    missing = 0
    for ch in s:
        if ch == "(":
            stack.append(ch)
        elif stack:
            stack.pop()
        else:
            missing += 1
    return missing + len(stack)`,
      },
      {
        type: 'exercise',
        id: 'remove-pairs',
        title: 'Remove equal neighbours',
        prompt: 'Two **equal** letters next to each other disappear. This repeats until no equal neighbours are left. Return the final string. O(n). Example: `"abbaca"` → `"aaca"` → `"ca"`.',
        starter: `def remove_pairs(s):
    # your code here
    pass`,
        tests: `assert remove_pairs("abbaca") == "ca"
assert remove_pairs("azxxzy") == "ay"
assert remove_pairs("aaa") == "a"
assert remove_pairs("abba") == ""
assert remove_pairs("") == ""`,
        hint: 'Keep the letters that survive on a stack. The new letter only has to be compared with the top. At the end: `"".join(stack)`.',
        solution: `def remove_pairs(s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`,
      },
      {
        type: 'exercise',
        id: 'higher-before',
        title: 'Last higher price before',
        prompt: 'For each day `i`, return the **index** of the nearest **earlier** day with a strictly higher price, or `-1` if there is none. O(n) with a monotonic stack.',
        starter: `def higher_before(prices):
    # your code here
    pass`,
        tests: `assert higher_before([100, 80, 60, 70, 60, 75, 85]) == [-1, 0, 1, 1, 3, 1, 0]
assert higher_before([10, 20, 30]) == [-1, -1, -1]
assert higher_before([30, 20, 10]) == [-1, 0, 1]
assert higher_before([50, 50, 40]) == [-1, -1, 1]
assert higher_before([]) == []`,
        hint: 'Stack of indexes. Today hides every earlier day whose price is not higher, so pop those first. What is on top after that is the answer for today. Then push today.',
        solution: `def higher_before(prices):
    answer = []
    stack = []
    for i, price in enumerate(prices):
        while stack and prices[stack[-1]] <= price:
            stack.pop()
        answer.append(stack[-1] if stack else -1)
        stack.append(i)
    return answer`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why must the stack be empty at the end of Valid Parentheses?', answer: 'An opener left on the stack was never closed, like in `"(("`.' },
          { question: 'Why is Daily Temperatures O(n) with a `while` inside the `for`?', answer: 'Each index is pushed once and popped at most once, so all pops together are at most n.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Stack', url: `${TIH}/stack/` },
      { label: 'Python tutorial: Using lists as stacks', url: 'https://docs.python.org/3/tutorial/datastructures.html#using-lists-as-stacks' },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-binary-search',
    title: 'Binary Search',
    summary:
      'Throw away half of the possible answers at every step. It works on sorted data — and on any question where the answer is “no, no, no… yes, yes, yes”, like the smallest speed that is fast enough.',
    minutes: 70,
    videos: [
      yt('NeetCode: Binary Search', 's4DPM8ct1pI'),
      yt('NeetCode: Search a 2D Matrix', 'Ber2pi2C0j0'),
      yt('NeetCode: Koko Eating Bananas', 'U2SozAs9RzA'),
      yt('NeetCode: Find Minimum in Rotated Sorted Array', 'nIVW4P8b1VA'),
      yt('NeetCode: Search in Rotated Sorted Array', 'U8XENwh8Oy8'),
      yt('NeetCode: Time Based Key-Value Store', 'fu2cD_6E8Hw'),
      yt('NeetCode: Median of Two Sorted Arrays', 'q6IEA26hvXc'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Halve it, again and again',
          '[[binary search]]: look at the **middle**, decide which half cannot hold the answer, throw it away. Each step halves the range, so n items need about log₂ n steps: [[logarithm|O(log n)]].',
        ),
      },
      {
        type: 'code',
        id: 'log-steps',
        caption: 'Worst-case number of steps for n sorted items.',
        code: `import math
for n in [8, 1_000, 1_000_000, 1_000_000_000]:
    print(n, math.ceil(math.log2(n + 1)))
# 8 4
# 1000 10
# 1000000 20
# 1000000000 30`,
      },
      {
        type: 'text',
        md: md(
          '## The basic template',
          'Keep the range `[lo, hi]` where the target could still be. Look at `mid`. If `nums[mid]` is too small, the target is to the right: `lo = mid + 1`. If it is too big: `hi = mid - 1`. Stop when the range is empty (`lo > hi`).',
          '',
          'The `+ 1` and `- 1` matter: `mid` was already checked, so it leaves the range. Forget them and the loop can run forever.',
        ),
      },
      {
        type: 'code',
        id: 'bs-trace',
        caption: 'Searching 11 in 7 numbers: 2 steps.',
        code: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        print(f"lo={lo} hi={hi} mid={mid} nums[mid]={nums[mid]}")
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

print(binary_search([1, 3, 5, 7, 9, 11, 13], 11))
# lo=0 hi=6 mid=3 nums[mid]=7
# lo=4 hi=6 mid=5 nums[mid]=11
# 5`,
      },
      {
        type: 'text',
        md: md(
          '## Lower bound: the first position that fits',
          '“Where is the **first** item ≥ target?” (where you would insert it). Use `[lo, hi)` with `hi = len(nums)`, because “after the last item” is a valid answer. When `nums[mid]` fits it **might be** the answer, so keep it: `hi = mid`. Stop when `lo == hi`.',
        ),
      },
      {
        type: 'code',
        id: 'lower-bound',
        caption: 'Your own lower bound, and the same thing from the standard library.',
        code: `def first_at_least(nums, target):
    lo, hi = 0, len(nums)      # "not found" = len(nums) is a valid answer
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid           # mid might be the answer: keep it
        else:
            lo = mid + 1
    return lo

nums = [1, 3, 3, 3, 8]
print(first_at_least(nums, 3), first_at_least(nums, 4), first_at_least(nums, 9))  # 1 4 5

from bisect import bisect_left, bisect_right
print(bisect_left(nums, 3), bisect_right(nums, 3))   # 1 4`,
      },
      {
        type: 'text',
        md: md(
          '## Binary search on the answer',
          'Koko eats at speed `k`. If speed `k` works, **every bigger speed works too**: the answers look like `no, no, yes, yes`. Binary search for the first “yes”, with no sorted array in the input.',
          '',
          'Recipe: (1) smallest and largest possible answer, (2) `works(x)`, (3) lower-bound search for the first `x` that works. Cost: O(log(range) × cost of `works`).',
        ),
      },
      {
        type: 'code',
        id: 'koko',
        caption: '`(p + k - 1) // k` is the ceiling of p / k without floats.',
        code: `def hours_needed(piles, k):
    return sum((p + k - 1) // k for p in piles)

def min_speed(piles, h):
    lo, hi = 1, max(piles)        # speed max(piles) always works
    while lo < hi:
        mid = (lo + hi) // 2
        if hours_needed(piles, mid) <= h:
            hi = mid              # fast enough: maybe slower also works
        else:
            lo = mid + 1          # too slow
    return lo

print(hours_needed([3, 6, 7, 11], 4), hours_needed([3, 6, 7, 11], 3))  # 8 10
print(min_speed([3, 6, 7, 11], 8))                                       # 4`,
      },
      {
        type: 'text',
        md: md(
          '## Rotated sorted arrays',
          '`[4, 5, 6, 7, 0, 1, 2]`. If `nums[mid] > nums[hi]`, the drop (and the minimum) is right of `mid`; otherwise `mid..hi` is sorted. To search a target, find the sorted half first, then check if the target lies inside it.',
        ),
      },
      {
        type: 'code',
        id: 'rotated-min',
        code: `def find_min(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1     # the drop is to the right of mid
        else:
            hi = mid         # mid..hi is sorted: the minimum is mid or to the left
    return nums[lo]

print(find_min([4, 5, 6, 7, 0, 1, 2]), find_min([1, 2, 3]))   # 0 1`,
      },
      {
        type: 'text',
        md: md(
          '## A 2-D matrix is a 1-D array in disguise',
          'When each row starts after the previous one ends, search indexes `0 … rows*cols - 1` and turn index `i` into a cell with `divmod(i, cols)`.',
          '',
          '## Time Based Key-Value Store',
          'Timestamps only grow, so each key’s list of `(timestamp, value)` is already sorted. The last value with timestamp ≤ t is at `bisect_right(times, t) - 1`.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In **Java, C and C++** `(lo + hi) / 2` can [[overflow]], so they write `lo + (hi - lo) / 2`; Python ints never overflow. Libraries: Python `bisect`, Java `Arrays.binarySearch`, C++ `std::lower_bound`, Go `sort.Search`.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Signals: **sorted** input, “first / last …”, or “the **minimum** value that is big enough” (speed, capacity, days). Say the [[invariant]]: “the answer is always inside `[lo, hi]`”. Classic bug: `while lo < hi` with `lo = mid` loops forever; if one side keeps `mid`, the other must move past it.',
      },
      {
        type: 'exercise',
        id: 'count-value',
        title: 'Count a value',
        prompt: 'Return how many times `target` appears in the sorted list of integers `nums`. O(log n): do not use `bisect` or `count`, and do not walk over the copies one by one.',
        starter: `def count_value(nums, target):
    # your code here
    pass`,
        tests: `assert count_value([1, 2, 2, 2, 5], 2) == 3
assert count_value([1, 2, 2, 2, 5], 3) == 0
assert count_value([7, 7, 7], 7) == 3
assert count_value([1, 3, 5], 9) == 0
assert count_value([], 1) == 0`,
        hint: 'A lower bound gives the first position with a value `>= x`. Where does the block of copies start, and which lower bound tells you where it ends?',
        solution: `def count_value(nums, target):
    def lower_bound(x):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] >= x:
                hi = mid
            else:
                lo = mid + 1
        return lo

    return lower_bound(target + 1) - lower_bound(target)`,
      },
      {
        type: 'exercise',
        id: 'ship-days',
        title: 'Ship packages in time',
        prompt: 'A ship carries at most `capacity` kilos per day. The packages in `weights` go **in the given order** and a package cannot be split. Return the **smallest** capacity that ships everything within `days` days.',
        starter: `def min_capacity(weights, days):
    # your code here
    pass`,
        tests: `assert min_capacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5) == 15
assert min_capacity([3, 2, 2, 4, 1, 4], 3) == 6
assert min_capacity([1, 2, 3, 1, 1], 4) == 3
assert min_capacity([5, 5, 5], 1) == 15
assert min_capacity([7], 3) == 7`,
        hint: 'Binary search on the answer. The smallest possible capacity is `max(weights)` and the biggest you need is `sum(weights)`. First write a helper that counts the days for one capacity.',
        solution: `def min_capacity(weights, days):
    def days_needed(capacity):
        used, load = 1, 0
        for w in weights:
            if load + w > capacity:
                used += 1
                load = 0
            load += w
        return used

    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        if days_needed(mid) <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      },
      {
        type: 'exercise',
        id: 'rotated-search',
        title: 'Search in Rotated Sorted Array',
        prompt: '`nums` was sorted (all values different) and then rotated. Return the index of `target`, or -1, in O(log n).',
        starter: `def search_rotated(nums, target):
    # your code here
    pass`,
        tests: `assert search_rotated([4, 5, 6, 7, 0, 1, 2], 0) == 4
assert search_rotated([4, 5, 6, 7, 0, 1, 2], 3) == -1
assert search_rotated([1], 0) == -1
assert search_rotated([3, 1], 1) == 1
assert search_rotated([5, 1, 3], 5) == 0`,
        hint: 'At each step one half is sorted. If `nums[lo] <= nums[mid]`, the left half is sorted: is the target between `nums[lo]` and `nums[mid]`? Otherwise the right half is sorted.',
        solution: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'When can you binary search without a sorted array?', answer: 'When the answers are monotonic: once `x` works, every bigger `x` works (no, no, yes, yes).' },
          { question: 'Why `hi = mid` in a lower bound, but `hi = mid - 1` in the basic search?', answer: 'In a lower bound `mid` might be the answer, so it stays; in the basic search `mid` was already checked and can leave.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Python docs: bisect', url: 'https://docs.python.org/3/library/bisect.html' },
      { label: 'Google Research: Nearly all binary searches are broken (overflow)', url: 'https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/' },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-linked-list',
    title: 'Linked List',
    summary:
      'Items that point to the next item instead of sitting side by side. Interview problems are about moving arrows safely: reverse them, merge with a dummy node, and find the middle or a cycle with a fast and a slow pointer.',
    minutes: 70,
    videos: [
      yt('NeetCode: Reverse Linked List', 'G0_I-ZF0S38'),
      yt('NeetCode: Merge Two Sorted Lists', 'XIdigk956u0'),
      yt('NeetCode: Linked List Cycle', 'gBTe7lFR3vc'),
      yt('NeetCode: Reorder List', 'S5bfdUTrKLM'),
      yt('NeetCode: Remove Nth Node From End of List', 'XVuQxVej6y8'),
      yt('NeetCode: Copy List With Random Pointer', '5Y2EiZST97Y'),
      yt('NeetCode: LRU Cache', '7ABFKPK2hD4'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Nodes and arrows',
          'A [[linked list]] is a chain of [[node|nodes]]: each holds a value and a [[reference]] to the next; the last points to `None`. You keep only the first node, the **head**.',
          '',
          '| Operation | Python `list` (array) | Linked list |',
          '| --- | --- | --- |',
          '| read item `i` | O(1) | O(n), walk from the head |',
          '| add / remove at the front | O(n) | O(1) |',
          '| add / remove next to a node you hold | O(n) | O(1) |',
          '',
          '`ListNode(v, head)` makes a new node pointing to the old head: add at the front in O(1).',
        ),
      },
      {
        type: 'code',
        id: 'list-node',
        caption: '`build` and `to_list` turn Python lists into linked lists and back, so you can print them.',
        code: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

head = build([1, 2, 3])
print(head.val, head.next.val, head.next.next.next)   # 1 2 None
print(to_list(head))                                  # [1, 2, 3]
head = ListNode(0, head)        # add at the front: O(1)
print(to_list(head))                                  # [0, 1, 2, 3]`,
      },
      {
        type: 'text',
        md: md(
          '## Reverse: turn every arrow around',
          'Walk with two pointers, `prev` (starts at `None`) and `cur`. At each node: **remember** `cur.next`, point `cur.next` back to `prev`, then move both forward. Forget to save `next` first and you lose the rest of the list.',
        ),
      },
      {
        type: 'code',
        id: 'reverse-trace',
        caption: 'Printed after each step: the reversed part, then the part still to do.',
        code: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def reverse(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next      # 1. remember the rest
        cur.next = prev     # 2. turn the arrow around
        prev, cur = cur, nxt
        print(to_list(prev), to_list(cur))
    return prev

print(to_list(reverse(build([1, 2, 3]))))
# [1] [2, 3]
# [2, 1] [3]
# [3, 2, 1] []
# [3, 2, 1]`,
      },
      {
        type: 'text',
        md: md(
          '## The dummy node',
          'When the head itself might change (merging, removing the first node), start with a fake [[dummy node]] in front. You always attach to `tail.next`, never special-case an empty result, and return `dummy.next` at the end.',
        ),
      },
      {
        type: 'code',
        id: 'merge-dummy',
        code: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

def merge(a, b):
    dummy = tail = ListNode(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b          # one list is empty: attach the rest of the other
    return dummy.next

print(to_list(merge(build([1, 4, 5]), build([2, 3, 6, 7]))))   # [1, 2, 3, 4, 5, 6, 7]`,
      },
      {
        type: 'text',
        md: md(
          '## Fast and slow pointers',
          'Move `slow` one step and `fast` two. When `fast` reaches the end, `slow` is in the **middle**. With a **cycle**, `fast` never reaches the end and catches `slow` from behind: [[floyd cycle detection|Floyd’s tortoise and hare]], O(n) time, O(1) memory.',
          '',
          'A **gap** works the same way: to remove the n-th node from the end, move one pointer n steps ahead, then move both until the first hits the end.',
          '',
          'Compare nodes with `is`, not `==`, and check `fast and fast.next` before `fast.next.next`.',
        ),
      },
      {
        type: 'code',
        id: 'fast-slow',
        code: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow.val

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False

print(middle(build([1, 2, 3, 4, 5])), middle(build([1, 2, 3, 4])))   # 3 3
loop = build([1, 2, 3, 4])
loop.next.next.next.next = loop.next      # 4 points back to 2
print(has_cycle(loop), has_cycle(build([1, 2, 3])))                 # True False`,
      },
      {
        type: 'text',
        md: md(
          '## LRU Cache: a dict plus a doubly linked list',
          'An [[lru cache|LRU cache]] throws out the item used **longest ago** when it is full; `get` and `put` must be O(1). A **dict** finds the node for a key; a [[doubly linked list]] keeps the order of use, so a node moves to the front and the last node is removed in O(1). Python’s `OrderedDict` is exactly this pair.',
        ),
      },
      {
        type: 'code',
        id: 'ordered-dict',
        code: `from collections import OrderedDict

cache = OrderedDict()
for key in ["a", "b", "c"]:
    cache[key] = key.upper()
cache.move_to_end("a")          # "a" was just used: it becomes the newest
cache.popitem(last=False)       # the cache is full: remove the oldest ("b")
print(list(cache))              # ['c', 'a']`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'In **C** a node is a `struct` with a pointer, and you must `free` every node yourself. **Java** has `LinkedList`, but `ArrayList` is faster for almost everything: its values sit together in memory, which the CPU cache loves. Python has no linked list class; `collections.deque` is built from linked blocks.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Draw boxes and arrows first and say which arrow changes first. Check out loud: an empty list, one node, two nodes, removing the **head**. Most answers are O(n) time and O(1) extra memory.',
      },
      {
        type: 'exercise',
        id: 'reverse-first-k',
        title: 'Reverse the first k nodes',
        prompt: 'Reverse only the **first `k`** nodes in place, keep the rest in order and return the new head. If the list has fewer than `k` nodes, reverse all of it. O(1) extra memory.',
        starter: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def reverse_first_k(head, k):
    # your code here
    pass`,
        tests: `def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

assert to_list(reverse_first_k(build([1, 2, 3, 4, 5]), 3)) == [3, 2, 1, 4, 5]
assert to_list(reverse_first_k(build([1, 2, 3]), 1)) == [1, 2, 3]
assert to_list(reverse_first_k(build([1, 2]), 5)) == [2, 1]
assert reverse_first_k(None, 2) is None`,
        hint: 'Run the reversal loop at most `k` times. After it, `prev` is the new head and `cur` is the first node of the rest. Which node must now point to `cur`?',
        solution: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def reverse_first_k(head, k):
    prev, cur = None, head
    while cur and k > 0:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
        k -= 1
    if head:
        head.next = cur
    return prev`,
      },
      {
        type: 'exercise',
        id: 'remove-value',
        title: 'Remove every node with a value',
        prompt: 'Remove **every** node whose value is `x` and return the head. The nodes to remove can be at the start, next to each other, or the whole list.',
        starter: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def remove_value(head, x):
    # your code here
    pass`,
        tests: `def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

def to_list(head):
    out = []
    while head:
        out.append(head.val)
        head = head.next
    return out

assert to_list(remove_value(build([1, 2, 6, 3, 6]), 6)) == [1, 2, 3]
assert to_list(remove_value(build([6, 6, 1]), 6)) == [1]
assert to_list(remove_value(build([1, 2]), 9)) == [1, 2]
assert remove_value(build([7, 7, 7]), 7) is None
assert remove_value(None, 1) is None`,
        hint: 'Start with a dummy node before the head and look at `cur.next`. If you remove it, stay where you are: the new `cur.next` may have to go too.',
        solution: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def remove_value(head, x):
    dummy = ListNode(0, head)
    cur = dummy
    while cur.next:
        if cur.next.val == x:
            cur.next = cur.next.next
        else:
            cur = cur.next
    return dummy.next`,
      },
      {
        type: 'exercise',
        id: 'cycle-length',
        title: 'Cycle length',
        prompt: 'Return the **number of nodes in the cycle**, or `0` if the list has no cycle. Use O(1) extra memory (no set).',
        starter: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def cycle_length(head):
    # your code here
    pass`,
        tests: `a, b, c, d = ListNode(3), ListNode(2), ListNode(0), ListNode(-4)
a.next, b.next, c.next, d.next = b, c, d, b
assert cycle_length(a) == 3
one = ListNode(1)
one.next = one
assert cycle_length(one) == 1
assert cycle_length(ListNode(1, ListNode(2))) == 0
assert cycle_length(None) == 0`,
        hint: 'First let `slow` and `fast` meet. The meeting node is always inside the cycle, so walk around once from there and count the steps until you are back.',
        solution: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def cycle_length(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            steps = 1
            cur = slow.next
            while cur is not slow:
                cur = cur.next
                steps += 1
            return steps
    return 0`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'What do you do first in each step of reversing a list, and why?', answer: 'Save `cur.next`: once `cur.next` points back to `prev`, the rest of the list would be lost.' },
          { question: 'Why does an LRU cache need a doubly linked list, not a singly linked one?', answer: 'To remove a node from the middle in O(1) you need its `prev` node, which only a doubly linked list keeps.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Linked list', url: `${TIH}/linked-list/` },
      { label: 'Python docs: OrderedDict.move_to_end', url: 'https://docs.python.org/3/library/collections.html#collections.OrderedDict.move_to_end' },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-trees',
    title: 'Trees: DFS and BFS',
    summary:
      'A tree is a node with smaller trees under it, so most tree answers are short recursive functions. Learn the two ways to walk a tree — depth first with recursion, breadth first with a queue — and the one rule that makes a binary search tree fast.',
    minutes: 75,
    videos: [
      yt('NeetCode: Invert Binary Tree', 'OnSn2XEQ4MY'),
      yt('NeetCode: Maximum Depth of Binary Tree', 'hTM3phVI6YQ'),
      yt('NeetCode: Diameter of Binary Tree', 'K81C31ytOZE'),
      yt('NeetCode: Lowest Common Ancestor of a BST', 'gs2LMfuOR9k'),
      yt('NeetCode: Binary Tree Level Order Traversal', '6ZnyEApgFYg'),
      yt('NeetCode: Validate Binary Search Tree', 's6ATEkipzow'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Words first',
          'A [[binary tree]] node has a value and at most two children, `left` and `right`. The top node is the **root**; a node with no children is a [[leaf]]; the [[tree height|height]] is the number of nodes on the longest path from the root down.',
          '',
          'Key idea: **every child is the root of a smaller tree**. So most answers are “left subtree + right subtree + this node”: [[recursion]] with the base case `node is None`.',
        ),
      },
      {
        type: 'code',
        id: 'max-depth',
        caption: 'The tree used in this lesson, and its depth with three lines of recursion.',
        code: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

#        4
#      /   \\
#     2     6
#    / \\     \\
#   1   3     7
root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6, None, TreeNode(7)))

def max_depth(node):
    if node is None:            # base case: an empty tree has depth 0
        return 0
    return 1 + max(max_depth(node.left), max_depth(node.right))

print(max_depth(root))   # 3`,
      },
      {
        type: 'text',
        md: md(
          '## Depth-first search (DFS): three orders',
          '[[dfs|DFS]] goes as deep as it can before it comes back. The only difference between the three orders is **when** you look at the node itself:',
          '',
          '| Order | Steps | Typical use |',
          '| --- | --- | --- |',
          '| pre-order | node, left, right | copy or print a tree, serialize it |',
          '| in-order | left, node, right | a BST gives its values **sorted** |',
          '| post-order | left, right, node | the answer needs the children first: height, diameter, delete a folder |',
        ),
      },
      {
        type: 'code',
        id: 'dfs-orders',
        code: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6, None, TreeNode(7)))

def preorder(n, out):
    if n:
        out.append(n.val)
        preorder(n.left, out)
        preorder(n.right, out)
    return out

def inorder(n, out):
    if n:
        inorder(n.left, out)
        out.append(n.val)
        inorder(n.right, out)
    return out

def postorder(n, out):
    if n:
        postorder(n.left, out)
        postorder(n.right, out)
        out.append(n.val)
    return out

print(preorder(root, []))    # [4, 2, 1, 3, 6, 7]
print(inorder(root, []))     # [1, 2, 3, 4, 6, 7]
print(postorder(root, []))   # [1, 3, 2, 7, 6, 4]`,
      },
      {
        type: 'text',
        md: md(
          '## Breadth-first search (BFS): level by level',
          '[[bfs|BFS]] visits the root, then each level in turn, with a **queue** (`collections.deque`, O(1) `popleft`). To group by level, read `len(queue)` at the start of each round. Use it for “level”, “closest”, “minimum depth”, “right side view”.',
        ),
      },
      {
        type: 'code',
        id: 'bfs-levels',
        code: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6, None, TreeNode(7)))

def level_order(root):
    levels, queue = [], deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):        # the nodes of this level only
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        levels.append(level)
    return levels

print(level_order(root))   # [[4], [2, 6], [1, 3, 7]]`,
      },
      {
        type: 'text',
        md: md(
          '## DFS or BFS?',
          '| | DFS (recursion or a stack) | BFS (a queue) |',
          '| --- | --- | --- |',
          '| memory | O(height) | O(width), up to n / 2 |',
          '| good for | paths, subtree answers, BST order | levels, the nearest node |',
          '| risk | Python’s recursion limit (~1,000) | none from depth |',
          '',
          'Both are **O(n) time**. For a very deep tree, write DFS with your own stack: push `right`, then `left`.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Binary search trees',
          'A [[binary search tree|BST]]: **everything** on the left is smaller, **everything** on the right is bigger. Search goes left or right at each node: O(height), so O(log n) when balanced but O(n) when values were inserted in order (the tree becomes a line).',
          '',
          'To **validate** a BST, comparing a node with its children is not enough: pass the allowed range `(low, high)` down.',
        ),
      },
      {
        type: 'code',
        id: 'validate-bst',
        caption: 'In `bad`, 4 is smaller than 7 (its parent) but also smaller than 5 (the root) — it is on the wrong side.',
        code: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6, None, TreeNode(7)))
bad = TreeNode(5, TreeNode(3), TreeNode(7, TreeNode(4), TreeNode(8)))

def is_bst(node, low=float("-inf"), high=float("inf")):
    if node is None:
        return True
    if not (low < node.val < high):
        return False
    return is_bst(node.left, low, node.val) and is_bst(node.right, node.val, high)

print(is_bst(root), is_bst(bad))   # True False`,
      },
      {
        type: 'text',
        md: md(
          '## Return one thing, remember another',
          'Diameter of a Binary Tree: the longest path through a node is `height(left) + height(right)`. The function **returns** the height (what the parent needs) and **records** the best diameter on the side (`nonlocal`). The same shape solves Binary Tree Maximum Path Sum.',
        ),
      },
      {
        type: 'code',
        id: 'diameter',
        code: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

root = TreeNode(4, TreeNode(2, TreeNode(1), TreeNode(3)), TreeNode(6, None, TreeNode(7)))

def diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if node is None:
            return 0
        left, right = height(node.left), height(node.right)
        best = max(best, left + right)      # the path that bends at this node
        return 1 + max(left, right)         # what the parent needs
    height(root)
    return best

print(diameter(root))   # 4  (1 → 2 → 4 → 6 → 7)`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java** `TreeMap` / `TreeSet` and **C++** `std::map` / `std::set` are balanced BSTs with sorted keys and O(log n) operations. **Python has none**: `dict` is a hash table. Use `sorted()`, `bisect`, or the third-party `sortedcontainers`.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Say: “I solve it for the left and right subtrees, then combine at this node; base case: an empty tree.” Cost: **O(n) time**, **O(h) memory** (h = log n if balanced, n in the worst case). Try the empty tree and a single node.',
      },
      {
        type: 'exercise',
        id: 'invert-tree',
        title: 'Invert Binary Tree',
        prompt: 'Swap the left and right child of **every** node (a mirror image) and return the root.',
        starter: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def invert(root):
    # your code here
    pass`,
        tests: `def build(values):
    if not values:
        return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    kids = nodes[::-1]
    root = kids.pop()
    for node in nodes:
        if node:
            if kids:
                node.left = kids.pop()
            if kids:
                node.right = kids.pop()
    return root

def preorder(n):
    return [n.val] + preorder(n.left) + preorder(n.right) if n else [None]

assert preorder(invert(build([4, 2, 7, 1, 3, 6, 9]))) == preorder(build([4, 7, 2, 9, 6, 3, 1]))
assert preorder(invert(build([2, 1, 3]))) == preorder(build([2, 3, 1]))
assert invert(None) is None`,
        hint: 'If the node is None, return None. Otherwise swap: `root.left, root.right = invert(root.right), invert(root.left)`.',
        solution: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def invert(root):
    if root is None:
        return None
    root.left, root.right = invert(root.right), invert(root.left)
    return root`,
      },
      {
        type: 'exercise',
        id: 'right-view',
        title: 'Right side view',
        prompt: 'You look at the tree from its **right** side. Return the values you can see, from top to bottom: one value for each level.',
        starter: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def right_view(root):
    # your code here
    pass`,
        tests: `def build(values):
    if not values:
        return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    kids = nodes[::-1]
    root = kids.pop()
    for node in nodes:
        if node:
            if kids:
                node.left = kids.pop()
            if kids:
                node.right = kids.pop()
    return root

assert right_view(build([1, 2, 3, None, 5, None, 4])) == [1, 3, 4]
assert right_view(build([1, 2, 3, 4])) == [1, 3, 4]
assert right_view(build([1, 2])) == [1, 2]
assert right_view(build([])) == []`,
        hint: 'Go level by level with a `deque`. Which node of a level do you see from the right? Be careful: it can be a **left** child when the right side is shorter.',
        solution: `from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def right_view(root):
    seen, queue = [], deque([root] if root else [])
    while queue:
        seen.append(queue[-1].val)
        for _ in range(len(queue)):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return seen`,
      },
      {
        type: 'exercise',
        id: 'range-sum-bst',
        title: 'Range sum of a BST',
        prompt: 'Return the sum of all values between `low` and `high` (both included) in a **BST**. Do not visit subtrees that cannot contain such a value: the last test has a trap there.',
        starter: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def range_sum(root, low, high):
    # your code here
    pass`,
        tests: `def build(values):
    if not values:
        return None
    nodes = [None if v is None else TreeNode(v) for v in values]
    kids = nodes[::-1]
    root = kids.pop()
    for node in nodes:
        if node:
            if kids:
                node.left = kids.pop()
            if kids:
                node.right = kids.pop()
    return root

assert range_sum(build([10, 5, 15, 3, 7, None, 18]), 7, 15) == 32
assert range_sum(build([10, 5, 15]), 1, 4) == 0
assert range_sum(build([2, 1, 3]), 1, 3) == 6
assert range_sum(None, 1, 5) == 0

class Trap:
    @property
    def val(self):
        raise AssertionError("you visited a subtree that cannot help")

root = TreeNode(10, TreeNode(5, Trap(), TreeNode(7)), TreeNode(20, None, Trap()))
assert range_sum(root, 6, 12) == 17`,
        hint: 'If `root.val < low`, everything on the left is too small, so only the right side can help. What is the same rule for `high`? If the value is in the range, both sides can help.',
        solution: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def range_sum(root, low, high):
    if root is None:
        return 0
    if root.val < low:
        return range_sum(root.right, low, high)
    if root.val > high:
        return range_sum(root.left, low, high)
    return root.val + range_sum(root.left, low, high) + range_sum(root.right, low, high)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Which traversal gives the values of a BST in sorted order?', answer: 'In-order: left, node, right.' },
          { question: 'Why can a BST become slow?', answer: 'Inserting values in sorted order makes it a line, so a search walks O(n) nodes. Balanced trees fix that.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Tree', url: `${TIH}/tree/` },
      { label: 'Python docs: collections.deque', url: 'https://docs.python.org/3/library/collections.html#collections.deque' },
      { label: 'NeetCode 150 (videos for each problem)', url: 'https://neetcode.io/practice' },
    ],
  },
  {
    id: 'dsa-tries',
    title: 'Tries',
    summary:
      'A trie stores words letter by letter, so words with the same beginning share one path. It answers “which words start with…?” without looking at the other words. Learn when it beats a set, and when a set is enough.',
    minutes: 50,
    videos: [
      yt('NeetCode: Implement Trie (Prefix Tree)', 'oobqoCJlHA0'),
      yt('NeetCode: Design Add and Search Words', 'BTf05gs_8iU'),
      yt('NeetCode: Word Search II', 'asbcE9mZz_U'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## One path for every shared beginning',
          'A [[trie]] (say “try”) is a tree of letters. Each edge is one letter, and a path from the root spells a [[prefix]]. `car`, `card` and `care` share the path c → a → r.',
          '',
          'A node needs only two things: its **children** (a dict from letter to node) and a **flag** that says “a word ends here”.',
        ),
      },
      {
        type: 'code',
        id: 'trie-build',
        caption: 'Four words with 14 letters need only 6 nodes below the root. A star marks the end of a word.',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}      # letter -> TrieNode
        self.is_word = False    # does a word end here?

def insert(root, word):
    node = root
    for ch in word:
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.is_word = True

#  root ─ c ─ a ─┬─ r* ─┬─ d*
#                │      └─ e*
#                └─ t*
root = TrieNode()
for w in ["car", "card", "care", "cat"]:
    insert(root, w)

def count_nodes(node):
    return 1 + sum(count_nodes(child) for child in node.children.values())

print(count_nodes(root) - 1)   # 6`,
      },
      {
        type: 'text',
        md: md(
          '## Word or only a prefix?',
          'Searching walks the same path. If a letter is missing, stop: no stored word starts like that. If you reach the last letter, there are two different questions:',
          '',
          '- `starts_with("ca")`: the path exists, so **yes**.',
          '- `search("ca")`: the path exists, but no word **ends** there, so **no**. Check the flag.',
        ),
      },
      {
        type: 'code',
        id: 'trie-search',
        caption: 'One helper walks the path; the two methods differ only in the flag.',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

def insert(root, word):
    node = root
    for ch in word:
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.is_word = True

root = TrieNode()
for w in ["car", "card", "care", "cat"]:
    insert(root, w)

def find(root, text):
    node = root
    for ch in text:
        if ch not in node.children:
            return None
        node = node.children[ch]
    return node

def search(root, word):
    node = find(root, word)
    return node is not None and node.is_word

def starts_with(root, prefix):
    return find(root, prefix) is not None

print(starts_with(root, "ca"), search(root, "ca"))    # True False
print(starts_with(root, "car"), search(root, "car"))  # True True
print(starts_with(root, "dog"))                       # False`,
      },
      {
        type: 'text',
        md: md(
          '## What it costs, and when a set is enough',
          'L is the length of the word or prefix, n the number of stored words.',
          '',
          '| | set | sorted list + `bisect` | trie |',
          '| --- | --- | --- | --- |',
          '| is this exact word there? | O(L) | O(L log n) | O(L) |',
          '| does any word start with…? | O(n · L): look at all words | O(L log n) | **O(L)** |',
          '| add a word | O(L) | O(n): items must move | O(L) |',
          '| memory | the words | the words | one node per different prefix |',
          '',
          'The trie’s cost does **not depend on n**: a 3-letter prefix takes 3 steps with ten words or ten million. The price is memory: in Python every node is an object with its own dict. If you only ask for exact words, use a set.',
        ),
      },
      {
        type: 'text',
        md: md(
          '## Autocomplete: walk down, then collect',
          'To list the words that start with a prefix: walk to the node of the prefix (L steps), then run a [[dfs|DFS]] **below that node** only. The rest of the trie is never touched.',
        ),
      },
      {
        type: 'code',
        id: 'trie-autocomplete',
        caption: 'Carry the letters down as a string. Do not stop at the first word: longer words can sit below it.',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

def insert(root, word):
    node = root
    for ch in word:
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.is_word = True

root = TrieNode()
for w in ["car", "card", "care", "cat"]:
    insert(root, w)

def suggest(root, prefix):
    node = root
    for ch in prefix:
        if ch not in node.children:
            return []
        node = node.children[ch]

    words = []
    def collect(node, text):
        if node.is_word:
            words.append(text)
        for ch in sorted(node.children):      # a → z
            collect(node.children[ch], text + ch)
    collect(node, prefix)
    return words

print(suggest(root, "car"))   # ['car', 'card', 'care']
print(suggest(root, "x"))     # []`,
      },
      {
        type: 'text',
        md: md(
          '## A wildcard: try every child',
          'In Design Add and Search Words, `.` matches any one letter. A normal letter follows one child. A `.` tries **all** children, and one success is enough, so the walk becomes recursive: `match(node, i)` answers “can `pattern[i:]` be found below this node?”.',
        ),
      },
      {
        type: 'code',
        id: 'trie-wildcard',
        caption: 'Without dots it is still O(L). With many dots it can visit a large part of the trie.',
        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_word = False

def insert(root, word):
    node = root
    for ch in word:
        if ch not in node.children:
            node.children[ch] = TrieNode()
        node = node.children[ch]
    node.is_word = True

root = TrieNode()
for w in ["car", "card", "care", "cat"]:
    insert(root, w)

def match(node, pattern, i=0):
    if i == len(pattern):
        return node.is_word
    ch = pattern[i]
    if ch == ".":
        return any(match(child, pattern, i + 1) for child in node.children.values())
    return ch in node.children and match(node.children[ch], pattern, i + 1)

print(match(root, "c.t"))    # True
print(match(root, "ca.."))   # True
print(match(root, "c."))     # False`,
      },
      {
        type: 'text',
        md: md(
          '## Word Search II: many words, one walk',
          'Find which of 30,000 words can be spelled on a letter grid. Searching the grid once **per word** is too slow. Put all the words in a trie and walk the grid and the trie **together**: each step on the grid must also be a step in the trie.',
          '',
          'If the path spells `xq` and no word starts with `xq`, stop at once. This is called **pruning**, and it is the real power of a trie: one failed step removes thousands of words. The walk itself is backtracking, which gets its own lesson.',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java**, **JavaScript** and **Python** have no trie in the standard library, so you write it. In Java and C++ the children are often an array of 26 (`children[ch - \'a\']`): fast, but it wastes space and works only for a–z. A dict or `Map` accepts any character. Java’s sorted `TreeMap` can also find a prefix range with `subMap`.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Say: “The questions are about **prefixes**, so words should share their beginnings.” Draw three words that share letters and mark the word ends. Give the cost as **O(L)**, not O(n). Then say when you would not use it: for exact lookups a set is simpler.',
      },
      {
        type: 'exercise',
        id: 'count-prefix',
        title: 'How many words start with…',
        prompt: 'Write `PrefixCounter` with `insert(word)` and `count(prefix)`: how many inserted words start with `prefix`? The same word can be inserted twice and then counts twice. `count` must be O(length of the prefix), so do **not** collect the words.',
        starter: `class PrefixCounter:
    def __init__(self):
        pass

    def insert(self, word):
        pass

    def count(self, prefix):
        pass`,
        tests: `c = PrefixCounter()
for w in ["car", "card", "care", "cat", "dog"]:
    c.insert(w)
assert c.count("car") == 3
assert c.count("ca") == 4
assert c.count("card") == 1
assert c.count("cards") == 0
assert c.count("x") == 0
assert c.count("") == 5
c.insert("car")
assert c.count("car") == 4
assert c.count("ca") == 5`,
        hint: 'Which nodes does a word pass on its way down? Let every node remember how many words passed through it. Do not forget the root.',
        solution: `class Node:
    def __init__(self):
        self.children = {}
        self.passed = 0

class PrefixCounter:
    def __init__(self):
        self.root = Node()

    def insert(self, word):
        node = self.root
        node.passed += 1
        for ch in word:
            node = node.children.setdefault(ch, Node())
            node.passed += 1

    def count(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return 0
            node = node.children[ch]
        return node.passed`,
      },
      {
        type: 'exercise',
        id: 'replace-roots',
        title: 'Replace words by their root',
        prompt: 'If a word in `sentence` starts with one of the `roots`, replace the word by that root. If several roots fit, use the **shortest**. Words are separated by one space. Build a trie of the roots.',
        starter: `def replace_roots(roots, sentence):
    # your code here
    pass`,
        tests: `assert replace_roots(["cat", "bat", "rat"], "the cattle was rattled by the battery") == "the cat was rat by the bat"
assert replace_roots(["a", "aa", "aaa"], "aadsfasf absbs bbab") == "a a bbab"
assert replace_roots(["catt", "cat"], "cattle") == "cat"
assert replace_roots(["cattle"], "cat") == "cat"
assert replace_roots([], "hello world") == "hello world"`,
        hint: 'Walk the trie with the letters of the word. What do you know at the first node where a root ends? And what if a letter is missing before that?',
        solution: `class Node:
    def __init__(self):
        self.children = {}
        self.is_word = False

def replace_roots(roots, sentence):
    root = Node()
    for r in roots:
        node = root
        for ch in r:
            node = node.children.setdefault(ch, Node())
        node.is_word = True

    def shorten(word):
        node = root
        for i, ch in enumerate(word):
            if ch not in node.children:
                return word
            node = node.children[ch]
            if node.is_word:
                return word[:i + 1]
        return word

    return " ".join(shorten(w) for w in sentence.split(" "))`,
      },
      {
        type: 'exercise',
        id: 'one-typo',
        title: 'Exactly one wrong letter',
        prompt: 'Return `True` if you can change **exactly one** letter of `word` into a different letter and get a word in the trie. The length stays the same. `build` is given.',
        starter: `class Node:
    def __init__(self):
        self.children = {}
        self.is_word = False

def build(words):
    root = Node()
    for w in words:
        node = root
        for ch in w:
            node = node.children.setdefault(ch, Node())
        node.is_word = True
    return root

def one_typo(root, word):
    # your code here
    pass`,
        tests: `root = build(["hello", "leetcode", "cat", "car"])
assert one_typo(root, "hhllo") is True
assert one_typo(root, "hello") is False
assert one_typo(root, "cat") is True
assert one_typo(root, "cab") is True
assert one_typo(root, "cbb") is False
assert one_typo(root, "ca") is False
assert one_typo(root, "cats") is False`,
        hint: 'Like the wildcard, but you may leave the right path only once. Give the recursion one more argument: has a letter been changed already? What must be true at the end?',
        solution: `class Node:
    def __init__(self):
        self.children = {}
        self.is_word = False

def build(words):
    root = Node()
    for w in words:
        node = root
        for ch in w:
            node = node.children.setdefault(ch, Node())
        node.is_word = True
    return root

def one_typo(root, word):
    def walk(node, i, changed):
        if i == len(word):
            return changed and node.is_word
        for ch, child in node.children.items():
            if ch == word[i]:
                if walk(child, i + 1, changed):
                    return True
            elif not changed and walk(child, i + 1, True):
                return True
        return False
    return walk(root, 0, False)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Name the two things a trie node stores.', answer: 'Its children (letter → node) and a flag that says a word ends here.' },
          { question: 'You only check whether exact words exist. Trie or set?', answer: 'A set: the same O(L), less code and less memory. A trie pays off with prefixes, wildcards or pruning.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Trie', url: `${TIH}/trie/` },
      { label: 'Wikipedia: Trie', url: 'https://en.wikipedia.org/wiki/Trie' },
      { label: 'Python docs: bisect (the sorted list alternative)', url: 'https://docs.python.org/3/library/bisect.html' },
    ],
  },
  {
    id: 'dsa-heap',
    title: 'Heap / priority queue',
    summary:
      'A heap gives you the smallest item again and again, even while new items arrive. Learn how it works inside a list, then the three patterns behind most heap problems: top k, two heaps for the median, and “always take the best one that is ready”.',
    minutes: 60,
    videos: [
      yt('NeetCode: Kth Largest Element in a Stream', 'hOjcdrqMoQ8'),
      yt('NeetCode: Last Stone Weight', 'B-QCq79-Vfw'),
      yt('NeetCode: K Closest Points to Origin', 'rI2EBUEMfTk'),
      yt('NeetCode: Kth Largest Element in an Array', 'XEmy13g1Qxc'),
      yt('NeetCode: Task Scheduler', 's8p8ukTyA2I'),
      yt('NeetCode: Design Twitter', 'pNichitDD2E'),
      yt('NeetCode: Find Median from Data Stream', 'itmhHWaHupI'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## The best item, while new items keep coming',
          'If all data is there from the start, sort it once. But often items arrive and leave all the time: jobs, patients, prices. A [[heap]] is made for that. It does not keep everything sorted, only the **top** item in its place, and that is why it is cheap.',
          '',
          '| | unsorted list | sorted list | heap |',
          '| --- | --- | --- | --- |',
          '| add an item | O(1) | O(n) | **O(log n)** |',
          '| look at the smallest | O(n) | O(1) | **O(1)** |',
          '| remove the smallest | O(n) | O(1) at the end | **O(log n)** |',
          '| find any other item | O(n) | O(log n) | O(n) |',
          '',
          '“Priority queue” is the job (the best item leaves first); a heap is the usual way to build it.',
        ),
      },
      {
        type: 'visual',
        visual: 'heap',
        caption: 'Push some numbers, then pop. Count the swaps: never more than the height of the tree.',
      },
      {
        type: 'text',
        md: md(
          '## A tree inside a list',
          'A heap is a [[binary tree]] with one rule: **every parent is ≤ its children**. Left and right have no order. The tree has no gaps, so it fits in a list without pointers: the children of index `i` are at `2i + 1` and `2i + 2`, the parent is at `(i - 1) // 2`.',
          '',
          '- **Push**: append at the end, then swap with the parent while it is bigger.',
          '- **Pop**: take the top, move the last item to the top, then swap it down with its smaller child.',
          '',
          'Both follow one path in a tree of height log n: O(log n).',
        ),
      },
      {
        type: 'code',
        id: 'heap-push',
        caption: 'What `heappush` does. The new 1 climbs from index 5 to the top in two swaps.',
        code: `def push(h, x):
    h.append(x)
    i = len(h) - 1
    while i > 0:
        parent = (i - 1) // 2
        if h[parent] <= h[i]:
            break
        h[parent], h[i] = h[i], h[parent]
        i = parent

h = [2, 4, 3, 9, 7]
#       2
#     /   \\
#    4     3
#   / \\
#  9   7
push(h, 1)
print(h)   # [1, 4, 2, 9, 7, 3]`,
      },
      {
        type: 'text',
        md: md(
          '## heapq in practice',
          '`heapq.heapify(items)` turns a list into a heap in **O(n)**; n pushes would cost O(n log n). Two things to remember:',
          '',
          '- **Priority + data**: push tuples like `(priority, name)`. Python compares the first value, and only for a tie the next one. If the data cannot be compared (two dicts), a tie crashes, so put a counter in between.',
          '- **Biggest first**: `heapq` is a min-heap, so push `-x`. Python 3.14 adds `heappush_max` and friends, but interviews and older versions still use the minus sign.',
        ),
      },
      {
        type: 'code',
        id: 'heap-ties',
        caption: 'The counter also gives a fair order: with equal priority, first come, first served.',
        code: `import heapq
from itertools import count

order = count()          # 0, 1, 2, ...
h = []
for priority, job in [(2, {"do": "email"}), (1, {"do": "payment"}), (2, {"do": "report"})]:
    heapq.heappush(h, (priority, next(order), job))

while h:
    priority, _, job = heapq.heappop(h)
    print(priority, job["do"])
# 1 payment
# 2 email
# 2 report`,
      },
      {
        type: 'text',
        md: md(
          '## Top k: keep only k items',
          'To find the k **largest** of n numbers, keep a **min**-heap with the best k so far. Its top is the weakest of them, the only one that a new number has to beat. O(n log k) time and O(k) memory, so it works for a stream that never ends.',
          '',
          'For the k smallest or closest, turn it around: a max-heap of size k. Do you need it only once, with all data in memory? `heapq.nlargest(k, nums)` or sorting is fine.',
        ),
      },
      {
        type: 'code',
        id: 'top-k-stream',
        caption: 'After every number, the top is the 3rd largest so far.',
        code: `import heapq

def add(h, x, k):
    heapq.heappush(h, x)
    if len(h) > k:
        heapq.heappop(h)      # the weakest one leaves

h = []
for x in [50, 20, 90, 60, 10, 80]:
    add(h, x, 3)
    if len(h) == 3:
        print(x, "->", h[0])
# 90 -> 20
# 60 -> 50
# 10 -> 50
# 80 -> 60`,
      },
      {
        type: 'text',
        md: md(
          '## Two heaps: the running median',
          'The median is the middle of the sorted numbers, so you only need the numbers **around the middle**. Cut the numbers in two halves: a max-heap for the lower half, a min-heap for the upper half. The middle is at the two tops.',
          '',
          'Two rules: every lower number is ≤ every upper number, and the sizes differ by at most one. Each add is O(log n), reading the median is O(1).',
        ),
      },
      {
        type: 'code',
        id: 'running-median',
        caption: 'Each number goes through the lower half first, so the halves never mix. The lower half may have one extra.',
        code: `import heapq

low, high = [], []       # low: max-heap (negative numbers), high: min-heap

def add(x):
    heapq.heappush(low, -x)
    heapq.heappush(high, -heapq.heappop(low))     # the biggest low one moves up
    if len(high) > len(low):
        heapq.heappush(low, -heapq.heappop(high)) # and one comes back if needed

def median():
    if len(low) > len(high):
        return -low[0]
    return (-low[0] + high[0]) / 2

for x in [5, 15, 1, 3]:
    add(x)
    print(median(), end="  ")   # 5  10.0  5  4.0`,
      },
      {
        type: 'text',
        md: md(
          '## Always take the best one that is ready',
          'Schedulers have two questions: **what is ready now?** and **which ready one is the best?** Sort everything by the moment it becomes ready, move the ready ones into a heap, and pop the best. Each item is pushed and popped once: O(n log n).',
          '',
          'Task Scheduler is the same idea: the heap holds the tasks that may run now (most copies left first), and a queue holds the ones that still have to wait.',
        ),
      },
      {
        type: 'code',
        id: 'shortest-job',
        caption: 'One worker takes the shortest job that has arrived. While “report” runs, two more jobs arrive.',
        code: `import heapq

def run_order(jobs):                      # (arrives, minutes, name)
    jobs = sorted(jobs)
    ready, order = [], []
    time = i = 0
    while i < len(jobs) or ready:
        if not ready:
            time = max(time, jobs[i][0])  # nothing to do: wait for the next job
        while i < len(jobs) and jobs[i][0] <= time:
            heapq.heappush(ready, (jobs[i][1], jobs[i][2]))
            i += 1
        minutes, name = heapq.heappop(ready)
        time += minutes
        order.append(name)
    return order

print(run_order([(0, 5, "report"), (1, 3, "email"), (2, 1, "ping"), (20, 2, "backup")]))
# ['report', 'ping', 'email', 'backup']`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Java** `PriorityQueue` is a min-heap and takes a comparator, so “biggest first” needs no minus sign. **C++** `priority_queue` is a **max**-heap by default, a classic surprise. **Go** gives you `container/heap`, where you write five small methods yourself. **JavaScript** has no heap in the language.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Words that suggest a heap: “k largest / closest”, “median of a stream”, “merge k sorted…”, “always the next…”. Say what the heap **holds**, what its **top** means and how **big** it gets, then the cost: “a min-heap of size k, the top is the k-th largest, O(n log k)”.',
      },
      {
        type: 'exercise',
        id: 'join-ropes',
        title: 'Join the ropes',
        prompt: 'Joining two ropes costs the **sum of their lengths** and gives one rope of that length. Return the smallest total cost to join all `ropes` into one. With 0 or 1 rope the cost is 0.',
        starter: `import heapq

def join_ropes(ropes):
    # your code here
    pass`,
        tests: `assert join_ropes([4, 3, 2, 6]) == 29
assert join_ropes([1, 2, 3, 4, 5]) == 33
assert join_ropes([5]) == 0
assert join_ropes([]) == 0
data = [3, 1, 2]
assert join_ropes(data) == 9
assert data == [3, 1, 2], "do not change the input list"`,
        hint: 'A rope that is joined early is paid for again in every later join. So which two should you join first? The new rope goes back to the others.',
        solution: `import heapq

def join_ropes(ropes):
    h = list(ropes)
    heapq.heapify(h)
    total = 0
    while len(h) > 1:
        joined = heapq.heappop(h) + heapq.heappop(h)
        total += joined
        heapq.heappush(h, joined)
    return total`,
      },
      {
        type: 'exercise',
        id: 'merge-k',
        title: 'Merge k sorted lists',
        prompt: '`lists` holds k sorted lists with N numbers in total. Return one sorted list in **O(N log k)**. Do not put everything into one list and sort it, and do not use `heapq.merge`.',
        starter: `import heapq

def merge_k(lists):
    # your code here
    pass`,
        tests: `assert merge_k([[1, 4, 5], [1, 3, 4], [2, 6]]) == [1, 1, 2, 3, 4, 4, 5, 6]
assert merge_k([[], [1], []]) == [1]
assert merge_k([]) == []
assert merge_k([[10, 20], [5], [15, 25, 35]]) == [5, 10, 15, 20, 25, 35]
assert merge_k([[2, 2], [2]]) == [2, 2, 2]`,
        hint: 'The next number is always the first unused number of one of the lists, so the heap needs only k items. When you pop a number, how do you know which number to push next?',
        solution: `import heapq

def merge_k(lists):
    h = [(items[0], which, 0) for which, items in enumerate(lists) if items]
    heapq.heapify(h)
    out = []
    while h:
        value, which, i = heapq.heappop(h)
        out.append(value)
        if i + 1 < len(lists[which]):
            heapq.heappush(h, (lists[which][i + 1], which, i + 1))
    return out`,
      },
      {
        type: 'exercise',
        id: 'pick-projects',
        title: 'Pick the best projects',
        prompt: 'You have `money` and can do at most `k` projects, one after the other. A project `(need, profit)` can start only if you have at least `need`; the money is not spent, and afterwards you have `profit` more. Return the most money you can end with.',
        starter: `import heapq

def pick_projects(money, k, projects):
    # your code here
    pass`,
        tests: `assert pick_projects(0, 2, [(0, 1), (1, 2), (1, 3)]) == 4
assert pick_projects(0, 3, [(0, 1), (1, 2), (2, 3)]) == 6
assert pick_projects(1, 2, [(5, 10)]) == 1
assert pick_projects(2, 1, [(0, 1), (2, 5), (3, 100)]) == 7
assert pick_projects(5, 0, [(0, 1)]) == 5`,
        hint: 'Which projects are ready with the money you have now, and which of them is the best? After each project you have more money, so more of them can become ready.',
        solution: `import heapq

def pick_projects(money, k, projects):
    projects = sorted(projects)
    ready = []
    i = 0
    for _ in range(k):
        while i < len(projects) and projects[i][0] <= money:
            heapq.heappush(ready, -projects[i][1])
            i += 1
        if not ready:
            break
        money += -heapq.heappop(ready)
    return money`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'What does a min-heap promise about its list?', answer: 'Every parent is ≤ its children, so `h[0]` is the smallest. The rest is **not** sorted.' },
          { question: 'Top k of a stream: which heap, how big, what cost?', answer: 'A min-heap of size k for the k largest: O(log k) for each number and O(k) memory.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Python docs: heapq (with notes on priority queues)', url: 'https://docs.python.org/3/library/heapq.html' },
      { label: 'Tech Interview Handbook: Heap', url: `${TIH}/heap/` },
      { label: 'Wikipedia: Binary heap', url: 'https://en.wikipedia.org/wiki/Binary_heap' },
    ],
  },
  {
    id: 'dsa-backtracking',
    title: 'Backtracking',
    summary:
      'Backtracking builds an answer one choice at a time and takes a choice back when it leads nowhere. Learn the one template behind subsets, permutations, word search and N-Queens, and how to cut bad branches early.',
    minutes: 60,
    videos: [
      yt('NeetCode: Subsets', 'REOH22Xwdkk'),
      yt('NeetCode: Combination Sum', 'GBKI9VSKdGg'),
      yt('NeetCode: Combination Sum II', 'rSA3t6BDDwg'),
      yt('NeetCode: Permutations', 's7AvT7cGdSo'),
      yt('NeetCode: Subsets II', 'Vn2v6ajA7U0'),
      yt('NeetCode: Word Search', 'pfiQ_PS1g8E'),
      yt('NeetCode: Palindrome Partitioning', '3jvWodd7ht0'),
      yt('NeetCode: Letter Combinations of a Phone Number', '0snEunUacZY'),
      yt('NeetCode: N-Queens', 'Ph95IHmRp5M'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Choose, explore, undo',
          'Some problems ask for **all** answers: every subset, every order, every way to place the queens. Think of a maze. At each corner you choose a way and walk on. At a dead end you go back to the last corner and take the next way. That is [[backtracking]].',
          '',
          'All the choices together form a tree. You walk it with [[dfs|DFS]], and one shared list, the `path`, holds the choices made so far.',
        ),
      },
      {
        type: 'diagram',
        caption: 'Every subset of 1, 2, 3 is one box. Going down adds a number, going up removes it.',
        mermaid: `flowchart TD
  E["empty"] --> A["1"]
  E --> B["2"]
  E --> C["3"]
  A --> AB["1, 2"]
  A --> AC["1, 3"]
  AB --> ABC["1, 2, 3"]
  B --> BC["2, 3"]`,
      },
      {
        type: 'code',
        id: 'bt-subsets',
        caption: 'The three steps are the last three lines. `path[:]` saves a copy, because the path keeps changing.',
        code: `def subsets(nums):
    res, path = [], []

    def explore(start):
        res.append(path[:])            # every box in the tree is an answer
        for i in range(start, len(nums)):
            path.append(nums[i])       # choose
            explore(i + 1)             # explore: only numbers to the right
            path.pop()                 # undo

    explore(0)
    return res

print(subsets([1, 2, 3]))
# [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]`,
      },
      {
        type: 'text',
        md: md(
          '## Where may the next choice start?',
          'Most problems use the same template. What changes is which items the next step may use:',
          '',
          '| problem | next step may use | number of answers |',
          '| --- | --- | --- |',
          '| subsets: order does not matter | items after this one: `explore(i + 1)` | 2ⁿ |',
          '| the same item again is allowed | this one and later: `explore(i)` | depends on the target |',
          '| permutations: order matters | every item that is not used yet | n! |',
          '',
          'Starting at `i` or `i + 1` never looks back to the left, so `[1, 2]` appears but `[2, 1]` does not.',
          '',
          'The last column also tells you what is possible: 2²⁰ is about 1 million, but 12! is already 479 million. Small limits such as n ≤ 20 in a problem are a hint for backtracking.',
        ),
      },
      {
        type: 'code',
        id: 'bt-permutations',
        caption: 'Two things are changed before the call, so two things must be undone after it.',
        code: `def permutations(items):
    res, path, used = [], [], set()

    def explore():
        if len(path) == len(items):
            res.append("".join(path))
            return
        for i, item in enumerate(items):
            if i in used:
                continue
            used.add(i)
            path.append(item)
            explore()
            path.pop()
            used.remove(i)

    explore()
    return res

print(permutations("abc"))   # ['abc', 'acb', 'bac', 'bca', 'cab', 'cba']`,
      },
      {
        type: 'text',
        md: md(
          '## Stop early: pruning',
          'If the path is already wrong, everything below it is wrong too. Do not walk there. This is [[pruning]], and it often decides between milliseconds and minutes.',
          '',
          'Sorting helps: when one item is too big, all later ones are too big as well, so `break` ends the whole loop. Check that the rule is really true, though. “The sum is too big, stop” fails when negative numbers can bring the sum down again.',
        ),
      },
      {
        type: 'code',
        id: 'bt-pruning',
        caption: 'Spend a gift card completely; every price can be used again. One line saves three quarters of the calls.',
        code: `def spend(prices, money, prune):
    prices = sorted(prices)
    res, path = [], []
    calls = 0

    def explore(start, rest):
        nonlocal calls
        calls += 1
        if rest == 0:
            res.append(path[:])
        if rest <= 0:
            return
        for i in range(start, len(prices)):
            if prune and prices[i] > rest:
                break                        # all later prices are bigger too
            path.append(prices[i])
            explore(i, rest - prices[i])     # i: the same price again is allowed
            path.pop()

    explore(0, money)
    return len(res), calls

print(spend([3, 5, 8, 13, 20, 30], 16, prune=False))   # (4, 91)
print(spend([3, 5, 8, 13, 20, 30], 16, prune=True))    # (4, 22)`,
      },
      {
        type: 'text',
        md: md(
          '## The same answer twice',
          'With equal values in the input, `[1, 2, 2]`, the first and the second 2 give the same subsets. Sort the input, so equal values stand together. Then use one rule: **in the same loop, try each value only once**.',
          '',
          '`i > start` is the important part. It allows the second 2 one level deeper, where the first 2 is already in the path, so `[2, 2]` is still found.',
        ),
      },
      {
        type: 'code',
        id: 'bt-duplicates',
        caption: 'Six different subsets instead of eight with repeats.',
        code: `def unique_subsets(nums):
    nums = sorted(nums)
    res, path = [], []

    def explore(start):
        res.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue               # this loop has tried the value already
            path.append(nums[i])
            explore(i + 1)
            path.pop()

    explore(0)
    return res

print(unique_subsets([2, 1, 2]))
# [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]`,
      },
      {
        type: 'text',
        md: md(
          '## Cut a string into pieces',
          'Here the choice is **where the next piece ends**. Take a piece from the front, check it, and solve the rest in the same way. When nothing is left, the pieces are an answer. Palindrome Partitioning is this pattern with another check.',
        ),
      },
      {
        type: 'code',
        id: 'bt-cut',
        caption: 'Text without spaces can sometimes be read in two ways.',
        code: `def read_words(text, words):
    res, path = [], []

    def explore(start):
        if start == len(text):
            res.append(" ".join(path))
            return
        for end in range(start + 1, len(text) + 1):
            piece = text[start:end]
            if piece in words:         # prune: a wrong piece is never followed
                path.append(piece)
                explore(end)
                path.pop()

    explore(0)
    return res

print(read_words("nowhere", {"no", "now", "here", "where"}))
# ['no where', 'now here']`,
      },
      {
        type: 'text',
        md: md(
          '## Walk on a grid, and clean up behind you',
          'In Word Search a path may not use a cell twice. **Mark** the cell, try its four neighbours, then **unmark** it. Another path may need the same cell later.',
          '',
          'Compare it with counting the cells of an island: there each cell counts once in total, so the mark stays and nothing is undone. Undo is only for problems with **many separate paths**.',
          '',
          'The cost for a word with L letters is about O(rows · columns · 3ᴸ): from each cell there are at most 3 new directions, because you never step back.',
        ),
      },
      {
        type: 'code',
        id: 'bt-grid',
        caption: 'All failing cases stand at the top, so the four calls below stay simple.',
        code: `def has_word(grid, word):
    rows, cols = len(grid), len(grid[0])

    def explore(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != word[i]:
            return False
        grid[r][c] = "#"               # mark: this path uses the cell
        found = (explore(r + 1, c, i + 1) or explore(r - 1, c, i + 1)
                 or explore(r, c + 1, i + 1) or explore(r, c - 1, i + 1))
        grid[r][c] = word[i]           # unmark
        return found

    return any(explore(r, c, 0) for r in range(rows) for c in range(cols))

grid = [list("cat"),
        list("xre"),
        list("sod")]
print(has_word(grid, "card"), has_word(grid, "tact"))   # False False
print(has_word(grid, "caret"), has_word(grid, "cared"))  # True True`,
      },
      {
        type: 'text',
        md: md(
          '## N-Queens: check before you place',
          'Place n queens on an n × n board so that none attacks another. Each row has exactly one queen, so go **row by row** and choose only the column. To see quickly if a place is safe, remember three things in sets:',
          '',
          '- the column `c`',
          '- the diagonal that goes down to the right: `r - c` is the same on all its cells',
          '- the diagonal that goes down to the left: `r + c` is the same on all its cells',
          '',
          'The check is O(1) instead of a look at the whole board. Sudoku works in the same way, with one set for each row, column and box.',
        ),
      },
      {
        type: 'code',
        id: 'bt-queens',
        caption: 'For n = 8 there are more than 4 billion ways to choose 8 of 64 cells. With pruning it takes a moment.',
        code: `def count_queens(n):
    cols, down, up = set(), set(), set()

    def explore(r):
        if r == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or r - c in down or r + c in up:
                continue
            cols.add(c); down.add(r - c); up.add(r + c)
            total += explore(r + 1)
            cols.remove(c); down.remove(r - c); up.remove(r + c)
        return total

    return explore(0)

print([count_queens(n) for n in range(1, 9)])   # [1, 0, 0, 2, 10, 4, 40, 92]`,
      },
      {
        type: 'callout',
        tone: 'compare',
        md: 'The copy is needed in every language: `path[:]` in **Python**, `[...path]` in **JavaScript**, `new ArrayList<>(path)` in **Java**. In **Go**, `append(res, path)` stores a slice that shares its memory with `path`, so copy it first with `slices.Clone(path)`. **Python** also has `itertools.combinations` and `permutations`; use them at work, but interviewers want to see the template.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Words that suggest backtracking: “all possible…”, “every way to…”, “place … so that…”, together with a small n. Before you code, say four things: what one **choice** is, when the path is an **answer**, when you can **stop early**, and how **big** the tree is. If the problem asks only for the **number** of ways or the **best** value, mention that dynamic programming may be much faster.',
      },
      {
        type: 'exercise',
        id: 'letter-case',
        title: 'Upper or lower case',
        prompt: 'A system does not tell you if a code uses upper or lower case letters. Return every version of `code`: each letter can be lower or upper case, digits stay the same. Any order is fine.',
        starter: `def case_versions(code):
    # your code here
    pass`,
        tests: `assert sorted(case_versions("a1b")) == ["A1B", "A1b", "a1B", "a1b"]
assert sorted(case_versions("3z4")) == ["3Z4", "3z4"]
assert case_versions("123") == ["123"]
assert case_versions("") == [""]
assert len(set(case_versions("abcde"))) == 32
assert sorted(case_versions("Q")) == ["Q", "q"]`,
        hint: 'One step decides one character. How many choices does a letter have, and how many does a digit have? The path is an answer when it is as long as the code.',
        solution: `def case_versions(code):
    res, path = [], []

    def explore(i):
        if i == len(code):
            res.append("".join(path))
            return
        ch = code[i]
        choices = [ch.lower(), ch.upper()] if ch.isalpha() else [ch]
        for choice in choices:
            path.append(choice)
            explore(i + 1)
            path.pop()

    explore(0)
    return res`,
      },
      {
        type: 'exercise',
        id: 'gold-path',
        title: 'The richest path',
        prompt: 'Each cell of `grid` holds some gold; 0 means a wall. Start in any cell with gold and move up, down, left or right. You may not visit a cell twice or enter a wall. Return the most gold one path can collect. The grid must be unchanged at the end.',
        starter: `def most_gold(grid):
    # your code here
    pass`,
        tests: `assert most_gold([[0, 6, 0], [5, 8, 7], [0, 9, 0]]) == 24
assert most_gold([[1, 0, 7], [2, 0, 6], [3, 4, 5], [0, 3, 0], [9, 0, 20]]) == 28
assert most_gold([[0, 0], [0, 0]]) == 0
assert most_gold([[5]]) == 5
g = [[1, 2], [4, 3]]
assert most_gold(g) == 10
assert g == [[1, 2], [4, 3]], "undo every change"`,
        hint: 'Let `explore(r, c)` return the most gold of a path that starts in this cell: its own gold plus the best of the four neighbours. What must be true about the cell while you look at the neighbours, and what after that?',
        solution: `def most_gold(grid):
    rows, cols = len(grid), len(grid[0])

    def explore(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] == 0:
            return 0
        gold = grid[r][c]
        grid[r][c] = 0
        best = max(explore(r + 1, c), explore(r - 1, c),
                   explore(r, c + 1), explore(r, c - 1))
        grid[r][c] = gold
        return gold + best

    return max(explore(r, c) for r in range(rows) for c in range(cols))`,
      },
      {
        type: 'exercise',
        id: 'fair-teams',
        title: 'Fair teams',
        prompt: 'Every player has a skill, a number greater than 0. Can you split **all** players into `k` teams so that every team has the same total skill? Return `True` or `False`. The last test is slow without pruning.',
        starter: `def can_split(skills, k):
    # your code here
    pass`,
        tests: `assert can_split([4, 3, 2, 3, 5, 2, 1], 4) is True
assert can_split([1, 2, 3, 4], 3) is False
assert can_split([2, 2, 2, 2], 2) is True
assert can_split([6, 6, 2, 2, 2], 3) is True
assert can_split([5, 5, 5, 1], 2) is False
assert can_split([5, 9, 6, 4, 6, 8, 8, 6, 10, 10, 8, 10, 6, 9], 5) is False`,
        hint: 'One step puts one player into one team. First check whether the total can be divided by k at all. Then start with the strongest players, never go over the target, and do not try two teams that have the same total at this moment.',
        solution: `def can_split(skills, k):
    total = sum(skills)
    if total % k:
        return False
    target = total // k
    skills = sorted(skills, reverse=True)
    teams = [0] * k

    def explore(i):
        if i == len(skills):
            return True
        tried = set()
        for t in range(k):
            if teams[t] in tried or teams[t] + skills[i] > target:
                continue
            tried.add(teams[t])
            teams[t] += skills[i]
            if explore(i + 1):
                return True
            teams[t] -= skills[i]
        return False

    return explore(0)`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'What are the three steps inside the loop?', answer: 'Choose (change the path), explore (the recursive call), undo (change it back exactly).' },
          { question: 'What decides between `explore(i)`, `explore(i + 1)` and a `used` set?', answer: 'May an item be used again? Then `i`. Only once and order does not matter? `i + 1`. Does order matter? A `used` set.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Recursion', url: `${TIH}/recursion/` },
      { label: 'Wikipedia: Backtracking', url: 'https://en.wikipedia.org/wiki/Backtracking' },
      { label: 'Wikipedia: Eight queens puzzle', url: 'https://en.wikipedia.org/wiki/Eight_queens_puzzle' },
      { label: 'Python docs: itertools (combinations, permutations)', url: 'https://docs.python.org/3/library/itertools.html' },
    ],
  },
  {
    id: 'dsa-graphs',
    title: 'Graphs',
    summary:
      'A graph is a set of things and the connections between them: friends, roads, courses, cells of a map. Learn to see the graph in a problem, then the four tools that solve most of them: DFS, BFS, topological order and union-find.',
    minutes: 70,
    videos: [
      yt('NeetCode: Number of Islands', 'pV2kpPD66nE'),
      yt('NeetCode: Max Area of Island', 'iJGr1OtmH0c'),
      yt('NeetCode: Clone Graph', 'mQeF6bN8hMk'),
      yt('NeetCode: Walls and Gates', 'e69C6xhiSQE'),
      yt('NeetCode: Rotting Oranges', 'y704fEOx0s0'),
      yt('NeetCode: Pacific Atlantic Water Flow', 's-VkcjHqkGI'),
      yt('NeetCode: Surrounded Regions', '9z2BunfoZ5Y'),
      yt('NeetCode: Course Schedule', 'EgI5nU9etnU'),
      yt('NeetCode: Course Schedule II', 'Akt3glAwyfY'),
      yt('NeetCode: Graph Valid Tree', 'bXsUuownnoQ'),
      yt('NeetCode: Number of Connected Components', '8f1XPm4WOUc'),
      yt('NeetCode: Redundant Connection', 'FXWRE67PLL0'),
      yt('NeetCode: Word Ladder', 'h9iTnkgv05E'),
    ],
    blocks: [
      {
        type: 'text',
        md: md(
          '## Dots and lines: find the graph first',
          'A [[graph]] has **nodes** (the things) and **edges** (the connections). A tree is a small, tidy graph: one root and no circles. A general graph can have circles, separate parts and one-way edges.',
          '',
          '| problem | node | edge |',
          '| --- | --- | --- |',
          '| friends | a person | they know each other (both ways) |',
          '| courses | a course | must come before (one way) |',
          '| map of land and water | a cell | the cell next to it |',
          '| Word Ladder | a word | differs in one letter |',
          '',
          'Problems often give you a list of pairs. First turn it into an [[adjacency list]]: for every node, the list of its neighbours. If edges go both ways, add **both** directions.',
        ),
      },
      {
        type: 'code',
        id: 'graph-build',
        caption: 'Memory O(V + E): V nodes and E edges. The loop is almost the same in every graph problem.',
        code: `from collections import defaultdict

roads = [("A", "B"), ("A", "C"), ("B", "C"), ("D", "E")]

graph = defaultdict(list)
for a, b in roads:
    graph[a].append(b)
    graph[b].append(a)      # leave this out for one-way edges

print(graph["C"])   # ['A', 'B']
print(graph["D"])   # ['E']`,
      },
      {
        type: 'text',
        md: md(
          '## Visit everything once',
          'Walk as in a tree, with one addition: a `seen` set. Without it, A → B → C → A goes on forever.',
          '',
          'One walk reaches only the nodes that are connected to the start: one **component**. To find all of them, try every node as a start and skip the ones you have seen. Each node and each edge is handled a fixed number of times, so the total is **O(V + E)**, even with two loops inside each other.',
        ),
      },
      {
        type: 'code',
        id: 'graph-components',
        caption: 'DFS with a list as stack. Change `pop()` to `popleft()` on a deque and it is BFS.',
        code: `graph = {"A": ["B", "C"], "B": ["A", "C"], "C": ["A", "B"], "D": ["E"], "E": ["D"], "F": []}

def components(graph):
    seen = set()
    groups = []
    for start in graph:
        if start in seen:
            continue
        seen.add(start)
        stack, group = [start], []
        while stack:
            node = stack.pop()
            group.append(node)
            for nxt in graph[node]:
                if nxt not in seen:
                    seen.add(nxt)        # mark now, so it is added only once
                    stack.append(nxt)
        groups.append(sorted(group))
    return groups

print(components(graph))   # [['A', 'B', 'C'], ['D', 'E'], ['F']]`,
      },
      {
        type: 'text',
        md: md(
          '## A grid is a graph too',
          'You do not have to build anything: the neighbours of `(r, c)` are the four cells around it, if they are inside the grid. An island is a component of land cells.',
          '',
          'Two tips for grids:',
          '',
          '- Python stops at about 1,000 nested calls, and an island can have many more cells. A stack or a queue is safer than recursion.',
          '- Sometimes it is easier to **start from the border**. “Which regions are closed in?” is hard to check for each region. Walk in from the border instead, mark what you reach, and the rest is closed in. Surrounded Regions and Pacific Atlantic Water Flow use this idea.',
        ),
      },
      {
        type: 'code',
        id: 'graph-border',
        caption: 'Lakes are water cells (~) that the border water cannot reach.',
        code: `def lake_cells(rows):
    height, width = len(rows), len(rows[0])
    stack = [(r, c) for r in range(height) for c in range(width)
             if rows[r][c] == "~" and (r in (0, height - 1) or c in (0, width - 1))]
    open_water = set(stack)
    while stack:
        r, c = stack.pop()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if (0 <= nr < height and 0 <= nc < width
                    and rows[nr][nc] == "~" and (nr, nc) not in open_water):
                open_water.add((nr, nc))
                stack.append((nr, nc))
    return sum(row.count("~") for row in rows) - len(open_water)

print(lake_cells(["#####",
                  "#~~##",
                  "####~",
                  "#~#~~"]))   # 2`,
      },
      {
        type: 'text',
        md: md(
          '## Fewest steps: BFS goes in rings',
          '[[bfs|BFS]] first visits everything 1 step away, then everything 2 steps away, and so on. So the **first** time it reaches a node, it has used the fewest steps. DFS may arrive by a long detour.',
          '',
          'This is true only if every step costs the same. With different costs you need Dijkstra, which belongs to the advanced graphs.',
          '',
          '**Many starts at once**: for “how far is the nearest shop from each house?”, do not search from every house. Put **all shops** into the queue at the beginning, with distance 0. The rings grow from all of them together, and every house is reached by its nearest shop first. Rotting Oranges and Walls and Gates work like this.',
        ),
      },
      {
        type: 'code',
        id: 'graph-bfs',
        caption: 'One search, two starts. `dist` is also the `seen` set.',
        code: `from collections import deque

streets = {"shop1": ["a"], "a": ["shop1", "b"], "b": ["a", "c"],
           "c": ["b", "d"], "d": ["c", "shop2"], "shop2": ["d"]}

def nearest(graph, starts):
    dist = {s: 0 for s in starts}
    queue = deque(starts)
    while queue:
        node = queue.popleft()
        for nxt in graph[node]:
            if nxt not in dist:
                dist[nxt] = dist[node] + 1
                queue.append(nxt)
    return dist

d = nearest(streets, ["shop1", "shop2"])
print([d[house] for house in "abcd"])   # [1, 2, 2, 1]`,
      },
      {
        type: 'text',
        md: md(
          '## What must come first: topological order',
          'With one-way edges “X before Y”, you often need an order in which every arrow points forward. That is a [[topological sort]]. Do it as you would in real life:',
          '',
          '1. Count for each node how many things it still waits for (its **in-degree**).',
          '2. Everything with 0 can start now: put it in a queue.',
          '3. Take one out, and lower the count of all that waited for it. A count that becomes 0 goes into the queue.',
          '',
          'If the queue is empty but some nodes are left, they wait for each other in a circle. So the same code also answers “is there a cycle?”, which is Course Schedule.',
        ),
      },
      {
        type: 'code',
        id: 'graph-topo',
        caption: 'The second call has a circle: a needs c, c needs b, b needs a.',
        code: `from collections import defaultdict, deque

def order(tasks, before):              # (x, y): x must come before y
    after = defaultdict(list)
    waits_for = {t: 0 for t in tasks}
    for x, y in before:
        after[x].append(y)
        waits_for[y] += 1

    queue = deque(t for t in tasks if waits_for[t] == 0)
    done = []
    while queue:
        task = queue.popleft()
        done.append(task)
        for nxt in after[task]:
            waits_for[nxt] -= 1
            if waits_for[nxt] == 0:
                queue.append(nxt)
    return done if len(done) == len(tasks) else None

print(order(["bake", "mix", "shop", "eat"],
            [("shop", "mix"), ("mix", "bake"), ("bake", "eat")]))
# ['shop', 'mix', 'bake', 'eat']
print(order(["a", "b", "c"], [("a", "b"), ("b", "c"), ("c", "a")]))
# None`,
      },
      {
        type: 'text',
        md: md(
          '## Union-find: are these two connected?',
          'Sometimes edges arrive one by one, and after each you ask “are these two connected now?”. A new DFS each time is slow. [[union-find]] keeps one **leader** for each group:',
          '',
          '- `find(x)`: follow the parents up to the leader. Same leader means same group.',
          '- `union(a, b)`: let one leader point to the other.',
          '',
          'If both ends already have the same leader, the new edge closes a **circle**. That is the answer to Redundant Connection. Each successful union makes the number of groups one smaller, so n nodes with n − 1 successful unions form one **tree**: connected and without a circle.',
        ),
      },
      {
        type: 'code',
        id: 'graph-union',
        caption: 'The line in the loop makes the paths shorter while walking, so both functions are almost O(1).',
        code: `parent = list(range(5))      # at first everyone leads their own group

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # skip one step: shorter next time
        x = parent[x]
    return x

def union(a, b):
    a, b = find(a), find(b)
    if a == b:
        return False                    # already connected: this edge closes a circle
    parent[a] = b
    return True

for a, b in [(0, 1), (2, 3), (1, 2), (0, 3)]:
    print(a, b, union(a, b))
# 0 1 True
# 2 3 True
# 1 2 True
# 0 3 False
print(find(0) == find(3), find(0) == find(4))   # True False`,
      },
      {
        type: 'text',
        md: md(
          '## Which tool?',
          '| the question | tool | cost |',
          '| --- | --- | --- |',
          '| What can I reach? How many groups? | DFS or BFS | O(V + E) |',
          '| Fewest steps, every step costs the same | BFS | O(V + E) |',
          '| Distance to the nearest of many starts | BFS from all starts | O(V + E) |',
          '| An order with “X before Y”; is there a circle? | topological sort | O(V + E) |',
          '| Edges arrive one by one: connected? circle? | union-find | almost O(1) per edge |',
          '| Cheapest way, steps have different costs | Dijkstra (advanced graphs) | O(E log V) |',
          '',
          'In a grid V is rows · columns, and E is about twice that, so O(V + E) is simply O(rows · columns).',
        ),
      },
      {
        type: 'callout',
        tone: 'compare',
        md: '**Python** has a topological sort in the standard library: `graphlib.TopologicalSorter`. It raises `CycleError` when there is a circle. **Java**, **JavaScript** and **Go** have nothing like it, and no language here has union-find built in, so practise writing both. In **JavaScript** do not use `array.shift()` for a big BFS queue: it can move all items each time. Keep an index instead.',
      },
      {
        type: 'callout',
        tone: 'interview',
        md: 'Begin with the model: “The nodes are …, there is an edge when …, the edges go one way / both ways.” Then name the tool and why: “I need the fewest steps and each step costs the same, so BFS.” Give the cost with V and E, then say what V and E are in this problem. Ask about circles, separate parts and an empty input.',
      },
      {
        type: 'exercise',
        id: 'all-connected',
        title: 'When is everybody connected?',
        prompt: 'There are `n` computers, numbered from 0, and no cables. `links` is a list of cables `(a, b)` in the order they are plugged in. After how many cables can every computer reach every other one? Return -1 if that never happens. One computer alone is connected after 0 cables.',
        starter: `def all_connected(n, links):
    # your code here
    pass`,
        tests: `assert all_connected(4, [(0, 1), (2, 3), (0, 1), (1, 2), (0, 3)]) == 4
assert all_connected(3, [(0, 1), (1, 0), (1, 2)]) == 3
assert all_connected(3, [(0, 1)]) == -1
assert all_connected(1, []) == 0
assert all_connected(2, []) == -1
n = 20000
assert all_connected(n, [(i, i + 1) for i in range(n - 1)]) == n - 1`,
        hint: 'You start with n groups. Which cables make the number of groups smaller, and which ones change nothing?',
        solution: `def all_connected(n, links):
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups = n
    if groups == 1:
        return 0
    for used, (a, b) in enumerate(links, start=1):
        a, b = find(a), find(b)
        if a != b:
            parent[a] = b
            groups -= 1
            if groups == 1:
                return used
    return -1`,
      },
      {
        type: 'exercise',
        id: 'bike-lock',
        title: 'The bike lock',
        prompt: 'A lock has 4 wheels with the digits 0–9 and shows `"0000"`. One turn moves **one wheel by one**, up or down; after 9 comes 0 again. If the lock ever shows a code from `blocked`, it is stuck. Return the fewest turns to reach `target`, or -1 if it is impossible.',
        starter: `from collections import deque

def fewest_turns(target, blocked):
    # your code here
    pass`,
        tests: `assert fewest_turns("0202", ["0201", "0101", "0102", "1212", "2002"]) == 6
assert fewest_turns("0009", ["8888"]) == 1
assert fewest_turns("8888", ["8887", "8889", "8878", "8898", "8788", "8988", "7888", "9888"]) == -1
assert fewest_turns("1234", ["0000"]) == -1
assert fewest_turns("0000", []) == 0
assert fewest_turns("5555", []) == 20`,
        hint: 'No graph is given, but there is one: each code is a node. Which codes are its neighbours, and how many are there? “Fewest” tells you which search to use.',
        solution: `from collections import deque

def fewest_turns(target, blocked):
    start = "0000"
    seen = set(blocked)
    if start in seen:
        return -1
    seen.add(start)
    queue = deque([(start, 0)])
    while queue:
        code, turns = queue.popleft()
        if code == target:
            return turns
        for i in range(4):
            for step in (1, -1):
                digit = str((int(code[i]) + step) % 10)
                nxt = code[:i] + digit + code[i + 1:]
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append((nxt, turns + 1))
    return -1`,
      },
      {
        type: 'exercise',
        id: 'semesters',
        title: 'How many semesters?',
        prompt: 'There are `n` courses, numbered from 0. A pair `(a, b)` in `before` means: finish course a in an **earlier** semester than course b. You can take any number of courses in one semester. Return the smallest number of semesters for all courses, or -1 if it is impossible.',
        starter: `from collections import defaultdict

def semesters(n, before):
    # your code here
    pass`,
        tests: `assert semesters(3, [(0, 2), (1, 2)]) == 2
assert semesters(3, [(0, 1), (1, 2), (2, 0)]) == -1
assert semesters(4, []) == 1
assert semesters(5, [(0, 1), (1, 2), (0, 2), (3, 4)]) == 3
assert semesters(4, [(0, 1), (1, 2), (2, 1), (2, 3)]) == -1
assert semesters(1, []) == 1`,
        hint: 'All courses that wait for nothing go into the first semester. When they are done, which ones wait for nothing now? Work with a whole group at a time, as in a level-by-level BFS.',
        solution: `from collections import defaultdict

def semesters(n, before):
    after = defaultdict(list)
    waits_for = [0] * n
    for a, b in before:
        after[a].append(b)
        waits_for[b] += 1

    now = [c for c in range(n) if waits_for[c] == 0]
    count = done = 0
    while now:
        count += 1
        done += len(now)
        later = []
        for course in now:
            for nxt in after[course]:
                waits_for[nxt] -= 1
                if waits_for[nxt] == 0:
                    later.append(nxt)
        now = later
    return count if done == n else -1`,
      },
      {
        type: 'quiz',
        items: [
          { question: 'Why does a graph search need a `seen` set when a tree search does not?', answer: 'A graph can have circles and several ways to one node. In a tree there is only one way down to each node.' },
          { question: 'What does it mean if a topological sort does not output all nodes?', answer: 'The missing nodes are in a circle, or wait for something in a circle. No valid order exists.' },
        ],
      },
    ],
    furtherReading: [
      { label: 'Tech Interview Handbook: Graph', url: `${TIH}/graph/` },
      { label: 'Wikipedia: Topological sorting', url: 'https://en.wikipedia.org/wiki/Topological_sorting' },
      { label: 'Wikipedia: Disjoint-set data structure (union-find)', url: 'https://en.wikipedia.org/wiki/Disjoint-set_data_structure' },
      { label: 'Python docs: graphlib', url: 'https://docs.python.org/3/library/graphlib.html' },
    ],
  },
]
