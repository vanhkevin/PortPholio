import type { LessonTest } from '../types'
import { choice } from './helpers'

export const DSA_TESTS: Record<string, LessonTest> = {
  'dsa-arrays-hashing': {
    choice: [
      choice('tuple-key', 'In Group Anagrams with a count key, why do we write `tuple(counts)` and not use the list `counts` as the key?',
        ['A list is not hashable, so it cannot be a dict key', 'A tuple is faster to build', 'A list would sort itself', 'Tuples use less memory, but lists also work'],
        'Dict keys must be [[hashable]]. A tuple of ints is hashable; a list is not. This is the reason almost every “group by a shape” solution turns its key into a tuple or a string.'),
      choice('one-zero', '`nums` has exactly one `0`. In Product of Array Except Self, which answers are not zero?',
        ['Only the answer at the index of the 0', 'All answers except the one at the 0', 'All answers are zero', 'All answers are non-zero'],
        'Every product that **includes** the 0 is 0. Only the position of the 0 skips it. This is one reason the simple “total product ÷ nums[i]” idea breaks (you cannot divide by 0).'),
      choice('consecutive-start', 'In Longest Consecutive Sequence, why do we only start counting at `x` when `x - 1` is not in the set?',
        ['So each run is counted once from its first number, which keeps the total work O(n)', 'To skip negative numbers', 'Because a set keeps its numbers in sorted order, so `x - 1` is always the item just before `x`', 'To find the shortest run first'],
        'If we started counting from every number, a run of length L would be walked L times: O(n²). Starting only at the first number of each run means each number is visited by the inner `while` at most once.'),
      choice('bucket-size', 'In the bucket sort for Top K Frequent, why do we make `len(nums) + 1` buckets?',
        ['A count can be anything from 0 to n, so we need indexes 0…n', 'To leave room for negative numbers', 'Because Python lists start at 1', 'One extra bucket for values with no count'],
        'The largest possible count is n (all values equal). Index n must exist, so the list needs n + 1 places.'),
      choice('two-sum-sort', 'Why is “sort, then two pointers” not the standard answer for Two Sum (return indexes)?',
        ['Sorting loses the original indexes and costs O(n log n)', 'Two pointers only work when all the numbers are positive', 'Sorting uses O(n²) time, which is slower than trying all the pairs', 'The hash map uses less memory'],
        'Two pointers need sorted data. Sorting changes the positions, so you must keep `(value, index)` pairs, and it is O(n log n). The hash map is O(n) but uses O(n) memory. When the input is **already sorted** (Two Sum II), two pointers win: O(n) time and O(1) memory.'),
      choice('hash-worst', 'When can a hash map lookup become O(n)?',
        ['When many keys collide into the same slot', 'When the keys are strings', 'When the map has more than 1,000 keys and must be sorted again', 'When you use `get` instead of `[]`'],
        'With [[collision|collisions]], a lookup must check many entries. Real systems protect against attackers with random hash seeds — Python randomizes string hashes for this reason.'),
    ],
    code: [
      {
        id: 'subarray-sum-k',
        title: 'Subarray Sum Equals K',
        prompt: 'Count the [[subarray|subarrays]] (continuous parts) whose sum is exactly `k` (LeetCode 560). Numbers can be negative, so a sliding window does not work. Combine a [[prefix sum]] with a hash map: O(n).',
        starter: `def subarray_sum(nums, k):
    # your code here
    pass`,
        tests: `assert subarray_sum([1, 1, 1], 2) == 2
assert subarray_sum([1, 2, 3], 3) == 2
assert subarray_sum([1, -1, 0], 0) == 3
assert subarray_sum([3], 2) == 0`,
        hint: 'A subarray `(i, j]` sums to k when `prefix[j] - prefix[i] == k`. Walk once, keep `counts[prefix]`, and at each step add `counts[running - k]`. Start with `counts = {0: 1}`.',
        solution: `def subarray_sum(nums, k):
    counts = {0: 1}
    running = total = 0
    for x in nums:
        running += x
        total += counts.get(running - k, 0)
        counts[running] = counts.get(running, 0) + 1
    return total`,
      },
    ],
    explain: [
      {
        id: 'two-sum-ladder',
        question: '“Find two numbers that add up to target.” Walk through three solutions — brute force, hash map, sort + two pointers — with time and memory, and say when each one is the best choice.',
        points: [
          'Brute force: check every pair, O(n²) time, O(1) memory; fine for tiny inputs and as a first idea',
          'Hash map: for each x look for target − x in a dict of seen values, O(n) time, O(n) memory',
          'Sort + two pointers: O(n log n) time, O(1) extra memory; loses original indexes unless you keep them',
          'If the input is already sorted, two pointers are O(n) time and O(1) memory — the best',
          'Say the trade-off out loud before coding',
        ],
        answer: 'First the brute force: two loops check every pair, O(n²) time and O(1) memory. It is a good start and fine for tiny inputs. To be faster, I ask “have I already seen target − x?” and keep a dict of value → index; one pass is enough, so O(n) time but O(n) memory. If memory matters, I can sort and use two pointers, one at each end: if the sum is too small, move the left pointer right; if too big, move the right pointer left. That is O(n log n) because of the sort and O(1) extra memory, but sorting loses the original indexes, so I would need to keep (value, index) pairs. When the input is already sorted, two pointers are the best: O(n) and O(1). In the interview I would say these trade-offs before I start coding the hash map version.',
      },
    ],
  },
  'dsa-two-pointers': {
    choice: [
      choice('tp-why-left', 'Sorted `[1, 3, 5, 8]`, target 12, `l` at 1, `r` at 8: the sum is 9. Why is it safe to move `l`?',
        ['1 plus any number up to 8 is at most 9 < 12, so 1 can never be in the answer', '9 is closer to 12 than any other sum so far, so the left side has nothing better to give', 'The sum is too small, so any move that changes it is fine; moving `r` left also works', 'It is not safe; we should check every pair'],
        'This is the [[invariant]]: every pair that is skipped is proven too small (or too big). Saying this out loud is what makes the solution convincing.'),
      choice('tp-sorted', 'What goes wrong if you use opposite-end two pointers for Two Sum on an **unsorted** array?',
        ['Moving a pointer may skip the answer', 'Nothing — it works the same', 'It still works, but it becomes O(n²) because the pointers must start again', 'Python raises an error'],
        'The proof needs order. Without sorting, use the hash map from Week 1 — or sort first (and keep the original indexes if you need them).'),
      choice('three-dupes', 'In 3Sum, why do we skip `i` when `nums[i] == nums[i - 1]` (after sorting)?',
        ['The same first number would find the same triples again → duplicates in the answer', 'The loop would run past the end of the list if it visits the same number a second time', 'Because two equal numbers next to each other can never be part of a triple that sums to 0', 'To avoid an IndexError'],
        'Sorting puts equal values next to each other, so skipping repeats is easy. The same idea is used for `l` after a triple is found.'),
      choice('container-move', 'Container With Most Water: the left line has height 2, the right line height 7. Which pointer moves?',
        ['The left one (the shorter line)', 'The right one (the taller line)', 'Both at the same time', 'Whichever is closer to the middle'],
        'The area is limited by the shorter line. Moving the taller one only makes the width smaller, so it can never give a bigger area.'),
      choice('trap-side', 'Trapping Rain Water: `left_max = 3`, `right_max = 5`. Which side can you finish now?',
        ['The left side: the water at l depends only on left_max', 'The right side: 5 is the bigger wall, so it decides how much water fits', 'Neither side: you must know every bar between them first', 'Both sides at once'],
        'The smaller maximum is the limit. Its side can be computed safely and that pointer moves. That is why one pass with O(1) memory is enough.'),
      choice('tp-signals', 'Which signal points most clearly to two pointers?',
        ['The input is sorted and you look for a pair, or you must work in place with O(1) memory', 'You must count how often each word appears in a long text and return the most common ones', 'The input is a tree', 'You need the k largest items of an unsorted list, and new items keep arriving all the time'],
        'Counting is a hash map, k largest is a heap. Sorted input, both ends, or in-place work are the classic two-pointer hints.'),
    ],
    code: [
      {
        id: 'sorted-squares',
        title: 'Squares of a Sorted Array',
        prompt: '`nums` is sorted and may contain negative numbers. Return the squares, sorted, in **O(n)** — do not call `sort`. The biggest square is always at one of the two ends.',
        starter: `def sorted_squares(nums):
    # your code here
    pass`,
        tests: `assert sorted_squares([-4, -1, 0, 3, 10]) == [0, 1, 9, 16, 100]
assert sorted_squares([-7, -3, 2, 3, 11]) == [4, 9, 9, 49, 121]
assert sorted_squares([1, 2]) == [1, 4]
assert sorted_squares([-3]) == [9]`,
        hint: 'Pointers at both ends; fill the answer from the back with the bigger of the two squares, then move that pointer.',
        solution: `def sorted_squares(nums):
    out = [0] * len(nums)
    l, r = 0, len(nums) - 1
    for i in range(len(nums) - 1, -1, -1):
        if abs(nums[l]) > abs(nums[r]):
            out[i] = nums[l] * nums[l]
            l += 1
        else:
            out[i] = nums[r] * nums[r]
            r -= 1
    return out`,
      },
    ],
    explain: [
      {
        id: 'two-pointer-proof',
        question: 'The interviewer asks: “Why is your two-pointer solution for Two Sum II correct? Could it skip the answer?” Prove it.',
        points: [
          'The array is sorted',
          'If the sum is too small, nums[l] plus any number at or left of r is too small, so nums[l] is in no answer → l += 1',
          'If the sum is too big, nums[r] is too big with any partner at or right of l → r -= 1',
          'Invariant: if an answer exists, it stays between l and r',
          'Each step removes one number: O(n) time, O(1) memory',
        ],
        answer: 'Because the array is sorted, every move removes a number that cannot be part of any answer. If `nums[l] + nums[r]` is smaller than the target, then `nums[l]` plus any number at or left of `r` is even smaller, so `nums[l]` cannot be in a solution and I can move `l`. If the sum is too big, `nums[r]` plus any number at or right of `l` is even bigger, so I drop `nums[r]`. So the invariant holds: if a pair exists, it is always between `l` and `r`, and I can never skip it. Every step removes one number, so it takes at most n steps — O(n) time and O(1) extra memory.',
      },
    ],
  },

  'dsa-sliding-window': {
    choice: [
      choice('sw-cost', 'Why is the sliding window O(n), even with a `while` loop inside the `for` loop?',
        ['Each index enters the window once and leaves at most once', 'The while loop runs only once for each call, on the last character', 'It is O(n²), but the inner loop is so short that we ignore it', 'Because a set makes the inner loop free'],
        'Count the moves of each pointer over the whole run, not per step. This “amortized” argument is what interviewers want to hear.'),
      choice('sw-not', 'Count the subarrays with sum exactly k, when numbers can be **negative**. Does a sliding window work?',
        ['No: the sum can go up or down, so use prefix sums + a hash map', 'Yes: shrink from the left when the sum is bigger than k, the same as always', 'Yes, but only when every window has the same fixed size as the first one', 'No, you need a heap'],
        'A sliding window needs a rule that only gets worse as the window grows. Negative numbers break that. Prefix sums + a dict (Week 1) solve it in O(n).'),
      choice('replace-valid', 'Character Replacement with k = 1. Is the window "AABA" valid?',
        ['Yes: length 4 − most common count 3 = 1 change, and 1 ≤ k', 'No: it has two different letters, and a window may hold only one', 'No: 4 > k', 'Yes, every window is valid'],
        'The rule: window length − count of its most common letter ≤ k. Those are exactly the letters you would change.'),
      choice('minwin-shrink', 'Minimum Window Substring: when do you move `l`?',
        ['When the window contains everything in t, for as long as it still does', 'After every new character, so the window always keeps the same length as t', 'Only at the end of the string', 'When the new character is already in the window, so no letter is there twice'],
        'Grow until valid, then shrink while valid. Each shrink step tries a shorter answer.'),
      choice('deque-pop', 'The deque holds values `[9, 5, 3]` (front to back) and 7 arrives. What does the deque look like after adding it?',
        ['[9, 7]', '[9, 5, 3, 7]', '[7]', '[9, 7, 5, 3]'],
        '5 and 3 are smaller and older than 7, so they can never be the maximum again — pop them from the back. 9 stays because it is bigger.'),
      choice('sw-rule', 'Before you write a variable-size window, what should you decide first?',
        ['The rule that makes a window valid (and what to update when a character comes in or goes out)', 'The exact size of the window, because it may not change after the first step of the loop is done', 'Whether to sort the string', 'Which hash function to use'],
        'With a clear validity rule, the template writes itself: grow, shrink while invalid, update the answer.'),
    ],
    code: [
      {
        id: 'two-distinct',
        title: 'Longest part with at most two kinds',
        prompt: 'Return the length of the longest substring of `s` that has **at most 2 different characters**. Use a variable window and a dict of counts.',
        starter: `def longest_two_distinct(s):
    # your code here
    pass`,
        tests: `assert longest_two_distinct("eceba") == 3
assert longest_two_distinct("ccaabbb") == 5
assert longest_two_distinct("a") == 1
assert longest_two_distinct("") == 0
assert longest_two_distinct("abaccc") == 4`,
        hint: 'Add `s[r]` to the counts. While the dict has more than 2 keys, lower the count of `s[l]` (delete it at 0) and move `l`.',
        solution: `def longest_two_distinct(s):
    counts = {}
    l = best = 0
    for r, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while len(counts) > 2:
            counts[s[l]] -= 1
            if counts[s[l]] == 0:
                del counts[s[l]]
            l += 1
        best = max(best, r - l + 1)
    return best`,
      },
    ],
    explain: [
      {
        id: 'window-template',
        question: 'Explain the sliding window template to an interviewer using Longest Substring Without Repeating Characters: the steps, the rule, and why it is O(n).',
        points: [
          'Window [l, r] over a contiguous part of the string',
          'Move r one step and add s[r]',
          'While the window is invalid (s[r] already inside), remove s[l] and move l',
          'Update the best length when the window is valid',
          'Each index enters once and leaves at most once → O(n); a set/dict of the window → O(k) memory',
        ],
        answer: 'I keep a window `[l, r]` and a set of the characters inside it. For each new index `r` I want to add `s[r]`. If it is already in the set, the window would have a repeat, so I remove `s[l]` and move `l` forward until the repeat is gone. Then I add `s[r]` and update the best length with `r - l + 1`. The pointers only move forward: `r` visits each index once and `l` visits each index at most once, so the total work is O(n) even though there is a while loop inside the for loop. The set holds at most the number of different characters. An improvement is to store the last index of each character in a dict and jump `l` straight past the repeat — but only if that index is inside the window.',
      },
    ],
  },
  'dsa-stack': {
    choice: [
      choice('paren-end', 'In Valid Parentheses, why do we finish with `return not stack` instead of `return True`?',
        ['An opening bracket left on the stack was never closed, like `"(("`', 'To give the memory of the stack back to Python before the function ends', 'Because `pop()` on an empty stack may have failed earlier without telling us', 'To handle strings with spaces'],
        'Every closer is checked during the loop, but nobody checks the openers that are still waiting. If any remain, the string is not valid.'),
      choice('minstack-idea', 'How does Min Stack return the minimum in O(1)?',
        ['Each item is stored with the smallest value of itself and everything below it', 'It keeps the stack sorted after every push, so the smallest item is always on the top', 'It keeps one variable `min`, and every pop restores the older minimum from that same variable', 'It scans the stack but stops early'],
        'One variable is not enough: after you pop the minimum, you would not know the next one. Storing “minimum so far” with each item means the top always knows the answer, even after pops.'),
      choice('rpn-order', 'In RPN, the tokens are `["10", "4", "-"]`. When you see `-`, what do the two pops give you?',
        ['First pop: 4 (the right operand), second pop: 10 — compute 10 - 4 = 6', 'First pop: 10 (the first number in the list), second pop: 4 — compute 10 - 4 = 6', 'First pop: 4 (the left operand), second pop: 10 (the right one) — compute 4 - 10 = -6', 'Both numbers at once, in any order'],
        'The last number pushed is on top, so it comes out first, and it is the **right** side of the operator. For `+` and `*` the order does not matter; for `-` and `/` it does.'),
      choice('mono-cost', 'Daily Temperatures with a monotonic stack has a `while` inside a `for`. What is the time?',
        ['O(n): each index is pushed once and popped at most once', 'O(n²): the while loop can run n times for each day', 'O(n log n)', 'O(1)'],
        'Count the work per index instead of per loop: one push and at most one pop. That is at most 2n stack operations for the whole input.'),
      choice('fleet', 'In Car Fleet, why do we look at the cars **closest to the target first**?',
        ['A car can only be slowed down by cars ahead of it, so the cars in front must be decided first', 'The cars closest to the target are always the fastest ones, so they set the speed of all the others', 'To make the sort stable', 'Because the input is already sorted that way'],
        'Whether a car joins a fleet depends only on the fleet directly ahead. Going from the front backwards, you always know the arrival time of the fleet in front.'),
      choice('stack-signal', 'Which task is a stack the natural tool for?',
        ['Check that every HTML tag like `<div>` is closed in the right order', 'Find the shortest path out of a maze', 'Count how often each word appears', 'Find two numbers in a sorted array that add up to a target'],
        'Nested “open now, close later” structure is the stack signal. The maze is BFS with a queue, counting is a hash map, the sorted pair is two pointers.'),
    ],
    code: [
      {
        id: 'next-greater',
        title: 'Next Greater Element I',
        prompt: 'Every value of `nums1` also appears in `nums2` (all values are different). For each value of `nums1`, return the first **greater** value to its right **in `nums2`**, or -1. Walk `nums2` once with a monotonic stack and save the answers in a dict.',
        starter: `def next_greater(nums1, nums2):
    # your code here
    pass`,
        tests: `assert next_greater([4, 1, 2], [1, 3, 4, 2]) == [-1, 3, -1]
assert next_greater([2, 4], [1, 2, 3, 4]) == [3, -1]
assert next_greater([5], [5]) == [-1]
assert next_greater([3, 1], [3, 1, 2, 5]) == [5, 2]`,
        hint: 'Stack of values waiting for a greater one. When `x` is greater than the top, pop it and set `answer[top] = x`. At the end, look up each `nums1` value with `answer.get(v, -1)`.',
        solution: `def next_greater(nums1, nums2):
    answer = {}
    stack = []
    for x in nums2:
        while stack and stack[-1] < x:
            answer[stack.pop()] = x
        stack.append(x)
    return [answer.get(v, -1) for v in nums1]`,
      },
    ],
    explain: [
      {
        id: 'mono-explain',
        question: 'Explain how you solve Daily Temperatures in O(n): what the stack holds, when you pop, and why it is O(n) even with a loop inside a loop.',
        points: [
          'Brute force checks every later day: O(n²)',
          'The stack holds indexes of days still waiting for a warmer day; their temperatures never go up from bottom to top',
          'For a new day i: while it is warmer than the top day j, pop j and set answer[j] = i - j; then push i',
          'Each index is pushed once and popped at most once → O(n) time, O(n) memory in the worst case',
          'Days left on the stack at the end keep the answer 0',
        ],
        answer: 'The simple solution looks at every later day for each day, which is O(n²). Instead I walk the days once and keep a stack of indexes of days that have not found a warmer day yet. Because a warmer day removes every colder day before it is pushed, the temperatures on the stack never go up from bottom to top. For each new day `i`, while its temperature is higher than the day on top, that top day `j` has found its answer: I pop it and write `i - j`. Then I push `i`, because it is waiting too. Days still on the stack at the end never get a warmer day, so their answer stays 0. Every index is pushed once and popped at most once, so all the work together is O(n), and the stack is O(n) memory when the temperatures only go down.',
      },
    ],
  },
  'dsa-binary-search': {
    choice: [
      choice('bs-plusone', 'In the basic template, why `lo = mid + 1` and not `lo = mid`?',
        ['`mid` was already checked, and the range must get smaller', 'To skip duplicates, because equal values next to `mid` are never the answer', 'Because Python indexes start at 0, so every index needs a + 1', 'It is only a style choice'],
        'When `lo` and `hi` are next to each other, `mid == lo`. `lo = mid` would change nothing, forever.'),
      choice('lower-hi', 'In the lower-bound template, why does `hi` start at `len(nums)` and not `len(nums) - 1`?',
        ['The answer can be `len(nums)`, after the last item', 'To avoid an IndexError when the loop reads `nums[hi]` at the start', 'Because the loop uses `<=`', 'To make the loop faster'],
        'A lower bound answers “where would it go?”, and “after the last item” is a real answer. The loop never reads `nums[len(nums)]` because `mid < hi` always.'),
      choice('answer-monotonic', 'When can you binary search **on the answer** (like Koko’s speed)?',
        ['When “x works” means every bigger x works too (or every smaller one)', 'Only when the input array is sorted and all of its values are different', 'When the answer is a float, because floats have no exact order to walk over', 'When n is small'],
        'The answers look like `no, no, yes, yes, yes`. Binary search finds the first “yes” in O(log(range)) checks.'),
      choice('koko-cost', 'Koko Eating Bananas: n piles, the biggest pile is m. What is the time of the binary-search solution?',
        ['O(n log m)', 'O(n · m)', 'O(log n)', 'O(m log n)'],
        'There are log m guesses of the speed, and each guess sums over all n piles.'),
      choice('rotated-min', 'Find Minimum in Rotated Sorted Array: what does `nums[mid] > nums[hi]` tell you?',
        ['The drop — and so the minimum — is to the right of `mid`', 'The minimum is exactly at `mid`, so the search can stop there', 'The array is not rotated', 'The minimum is to the left of `mid`, because that side is unsorted'],
        'In a sorted (not rotated) part, the left value is never bigger than the right. If `nums[mid] > nums[hi]`, the rotation point is between them.'),
      choice('bs-signal', 'Which problem is a binary search problem?',
        ['Find the smallest ship capacity that ships all packages within D days', 'Count how often each word appears in a long text and return the top 10', 'Check if brackets are balanced', 'Find two numbers with a given sum in an unsorted array, and return their indexes'],
        'If capacity c works, every bigger capacity works too — binary search on the answer. The others are a hash map, a stack and a hash map.'),
    ],
    code: [
      {
        id: 'first-bad-version',
        title: 'First Bad Version',
        prompt: 'Versions `1 … n`; once a version is bad, every later version is bad too. `is_bad(v)` tells you if version `v` is bad. Return the first bad version, calling `is_bad` as few times as possible (O(log n)).',
        starter: `def first_bad(n, is_bad):
    # your code here
    pass`,
        tests: `calls = []
def make(bad):
    def is_bad(v):
        calls.append(v)
        return v >= bad
    return is_bad

assert first_bad(5, make(4)) == 4
assert first_bad(1, make(1)) == 1
assert first_bad(10, make(1)) == 1
calls.clear()
assert first_bad(2 ** 31 - 1, make(1702766719)) == 1702766719
assert len(calls) <= 32`,
        hint: 'Lower bound on `[1, n]`: if `is_bad(mid)`, then `hi = mid`, else `lo = mid + 1`.',
        solution: `def first_bad(n, is_bad):
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if is_bad(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      },
    ],
    explain: [
      {
        id: 'bs-answer-explain',
        question: 'Explain “binary search on the answer” using Koko Eating Bananas: why it works, the search range, the check, and the complexity.',
        points: [
          'If speed k lets Koko finish in h hours, every faster speed does too: the answers are monotonic',
          'Range: 1 to max(piles) — at max(piles) each pile takes one hour, and h ≥ number of piles',
          'Check: hours = sum of ceil(pile / k); it works if hours ≤ h',
          'Lower bound: if it works, hi = mid (maybe slower works), else lo = mid + 1',
          'O(n log m) time, O(1) memory (n piles, m = biggest pile)',
        ],
        answer: 'There is no sorted array here, but the answers are sorted: if Koko can finish at speed k, she can also finish at any faster speed. So the speeds look like “too slow, too slow, … fast enough, fast enough”, and I want the first “fast enough”. The smallest possible speed is 1 and the largest I ever need is the biggest pile, because then each pile takes exactly one hour and h is at least the number of piles. For a guess `mid`, I add up `ceil(pile / mid)` for every pile; if the total is at most h, `mid` works and a slower speed might work too, so `hi = mid`; otherwise `lo = mid + 1`. When `lo == hi`, that is the answer. Each check is O(n) and there are about log m checks, so the total is O(n log m) with O(1) extra memory.',
      },
    ],
  },
  'dsa-linked-list': {
    choice: [
      choice('ll-cost', 'What does it cost to read the item at index `i` of a linked list?',
        ['O(i) — you walk from the head, one node at a time', 'O(1): Python computes the address of the node from `i`', 'O(log n) — the nodes are in order, so you can jump by halves', 'O(n²)'],
        'Nodes are not next to each other in memory, so there is no way to jump to node i. This is the price for O(1) inserts at a node you already hold.'),
      choice('ll-reverse-order', 'Reversing a list: inside the loop, which line must come **first**?',
        ['`nxt = cur.next`', '`cur.next = prev`', '`prev = cur`', '`cur = nxt`'],
        'Once `cur.next` points back to `prev`, the only way to reach the rest of the list is gone. Save it first.'),
      choice('dummy', 'Why do many linked-list solutions start with `dummy = ListNode(0)`?',
        ['It removes the special case when the head changes', 'It makes the list one node longer, so the loop ends later', 'Python needs one node to reserve memory for the rest of the list', 'To store the length'],
        'With a [[dummy node]] you always attach to `tail.next` and return `dummy.next`, even if the real head was removed.'),
      choice('cycle-meet', 'In Floyd’s cycle detection, why must `fast` meet `slow` if there is a cycle?',
        ['The gap between them shrinks by one on every step', 'Because fast is twice as fast, it meets slow after exactly n steps', 'Because the list is sorted', 'It does not always meet; you also need a set'],
        'Once both are in the loop, think of fast chasing slow: each step closes the gap by exactly one, so it cannot jump over slow.'),
      choice('nth-end', 'Remove the n-th node from the end in one pass. What is the trick?',
        ['Move a pointer n steps ahead, then move both until the first one reaches the end', 'Reverse the list, remove the n-th node from the front, then reverse it back again', 'Put all the nodes in a dict with their position as the key, then delete number n from the dict', 'Walk the list n times'],
        'The gap between the two pointers stays n, so when the front one is at the end, the back one is just before the node to remove.'),
      choice('lru-structures', 'An LRU cache needs `get` and `put` in O(1). Which pair of structures does it use?',
        ['A dict (key → node) and a doubly linked list (order of use)', 'A sorted list of keys and a binary search on the last time of use', 'A heap (ordered by the time of use) and a set (keys in the cache)', 'Two stacks'],
        'The dict finds the node; the list moves it to the front and drops the oldest from the back, all in O(1).'),
    ],
    code: [
      {
        id: 'palindrome-list',
        title: 'Palindrome Linked List',
        prompt: 'Return `True` if the values read the same forwards and backwards. Aim for O(n) time and O(1) extra memory: find the middle, reverse the second half, compare.',
        starter: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def is_palindrome(head):
    # your code here
    pass`,
        tests: `def build(values):
    head = None
    for v in reversed(values):
        head = ListNode(v, head)
    return head

assert is_palindrome(build([1, 2, 2, 1])) is True
assert is_palindrome(build([1, 2, 3, 2, 1])) is True
assert is_palindrome(build([1, 2])) is False
assert is_palindrome(build([1])) is True
assert is_palindrome(None) is True`,
        hint: 'Fast/slow to the middle. Reverse from `slow`. Walk the first half and the reversed half together and compare values.',
        solution: `class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def is_palindrome(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    prev = None
    while slow:
        slow.next, prev, slow = prev, slow, slow.next
    left, right = head, prev
    while right:
        if left.val != right.val:
            return False
        left, right = left.next, right.next
    return True`,
      },
    ],
    explain: [
      {
        id: 'lru-explain',
        question: 'Design an LRU cache with `get(key)` and `put(key, value)`, both O(1), and a fixed capacity.',
        points: [
          'A dict from key to node gives O(1) lookup',
          'A doubly linked list keeps the order of use: most recent at one end, least recent at the other',
          'get: find the node, move it to the recent end, return the value (or -1)',
          'put: update or insert at the recent end; if over capacity, remove the least recent node and its key',
          'Dummy head and tail nodes avoid special cases; Python’s OrderedDict does the same thing',
        ],
        answer: 'I combine two structures. A dict maps each key to a node, so I can find any entry in O(1). The nodes form a doubly linked list ordered by use: the most recently used node sits next to the tail, the least recently used next to the head. I put dummy head and tail nodes at both ends, so inserting and removing never need special cases. For `get`, I look up the node; if it is missing I return -1, otherwise I unlink it — O(1) because it knows its `prev` and `next` — and insert it before the tail, then return its value. For `put`, if the key exists I update the value and move the node; if not, I create a node, add it before the tail and to the dict, and if the size is now over capacity I remove the node after the dummy head and delete its key from the dict. In Python, `OrderedDict` with `move_to_end` and `popitem(last=False)` is exactly this design.',
      },
    ],
  },
  'dsa-trees': {
    choice: [
      choice('inorder-bst', 'Which traversal gives the values of a binary search tree in sorted order?',
        ['In-order (left, node, right)', 'Pre-order (node, left, right)', 'Post-order (left, right, node)', 'Level order (BFS)'],
        'Everything left of a node is smaller and everything right is bigger, so “left, node, right” visits values from small to big.'),
      choice('bfs-queue', 'BFS on a tree uses `collections.deque` with `popleft()`. Why not a list with `pop(0)`?',
        ['`pop(0)` shifts every item, O(n) each time; `popleft()` is O(1)', '`pop(0)` returns the last item, so the nodes would come out in the wrong order', 'Lists cannot hold nodes', 'There is no difference'],
        'A queue takes from the front. On a list that costs O(n) per pop, making BFS O(n²) on a big tree.'),
      choice('dfs-vs-bfs', 'Minimum Depth of Binary Tree (the shortest path to a leaf): why is BFS a good fit?',
        ['The first leaf BFS meets is the shallowest one', 'BFS uses less memory than DFS in every tree', 'DFS cannot find the leaves of a tree that is not balanced', 'BFS sorts the nodes'],
        'DFS must explore the whole tree to be sure; BFS can return as soon as it finds a leaf.'),
      choice('bst-rule', 'Which tree is **not** a valid BST?',
        ['Root 5, left child 3, right child 7, and 7 has a left child 4', 'Root 5, left child 3, right child 7, and 7 has a right child 9 of its own', 'Root 5, left child 3, right child 7, and 3 has a right child 4 of its own', 'A single node 5'],
        '4 is smaller than 7 (fine for its parent) but it is in the **right** subtree of 5, where every value must be bigger than 5. Checking only parent and child misses this.'),
      choice('recursion-cost', 'A recursive DFS on a tree with n nodes and height h. Time and extra memory?',
        ['O(n) time, O(h) memory for the call stack', 'O(h) time, O(n) memory', 'O(n log n) time, O(1) memory', 'O(n) time, O(1) memory'],
        'Every node is visited once. At any moment the call stack holds one frame per level of the current path: h frames (log n balanced, n for a line).'),
      choice('diameter', 'In Diameter of Binary Tree, what does the recursive function **return**, and what does it **record**?',
        ['It returns the height and records the best diameter', 'It returns the best diameter and records the height of every node', 'It returns the number of nodes and records the deepest leaf', 'It returns a list of paths'],
        'The parent needs the height to continue; the longest path may bend at any node, so you record it on the side.'),
    ],
    code: [
      {
        id: 'symmetric-tree',
        title: 'Symmetric Tree',
        prompt: 'Return `True` if the tree is a mirror of itself around its centre.',
        starter: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def is_symmetric(root):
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

assert is_symmetric(build([1, 2, 2, 3, 4, 4, 3])) is True
assert is_symmetric(build([1, 2, 2, None, 3, None, 3])) is False
assert is_symmetric(build([1])) is True
assert is_symmetric(build([1, 2, 3])) is False
assert is_symmetric(None) is True`,
        hint: 'Write `mirror(a, b)`: both None → True; one None → False; else equal values and `mirror(a.left, b.right)` and `mirror(a.right, b.left)`.',
        solution: `class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def is_symmetric(root):
    def mirror(a, b):
        if a is None and b is None:
            return True
        if a is None or b is None:
            return False
        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)
    return root is None or mirror(root.left, root.right)`,
      },
    ],
    explain: [
      {
        id: 'dfs-bfs-explain',
        question: '“DFS or BFS?” Explain how each one walks a tree, what it uses, its memory, and one problem where each is the better choice.',
        points: [
          'DFS goes deep first: recursion (the call stack) or an explicit stack; pre/in/post order',
          'BFS goes level by level with a queue (deque)',
          'Both O(n) time; DFS memory O(height), BFS memory O(widest level)',
          'BFS: levels, right side view, minimum depth — it can stop at the first leaf',
          'DFS: path sums, subtree answers (height, diameter), BST in-order; deep trees → iterative DFS',
        ],
        answer: 'Depth-first search follows one branch all the way down before it comes back, either with recursion — the call stack remembers where to return — or with my own stack. Depending on when I handle the node, it is pre-order, in-order or post-order. Breadth-first search visits the tree level by level using a queue, a `deque`, and reading `len(queue)` at the start of each round gives me exactly one level. Both visit every node once, so both are O(n) time. DFS keeps one path in memory, O(height); BFS keeps a whole level, which can be about n / 2 nodes in a full tree. I choose BFS for level questions — level order, right side view — and for “the nearest” or minimum depth, because it reaches shallow nodes first and can stop early. I choose DFS when the answer is built from subtrees, like height, diameter or path sums, and for in-order walks of a BST. For a very deep tree in Python I write DFS with an explicit stack to avoid the recursion limit.',
      },
    ],
  },
  'dsa-tries': {
    choice: [
      choice('end-flag', 'A trie holds only the word "apple". What do `starts_with("app")` and `search("app")` return?',
        ['`True` and `False`: the path exists, but no word ends there', '`True` and `True`: every node on the path is also a stored word', '`False` and `False`: "app" was never inserted, so there is no path', '`False` and `True`: a prefix must be shorter than the word'],
        'Inserting "apple" creates the nodes a, p, p, l, e. Only the last one has the flag, so "app" is a prefix but not a word.'),
      choice('trie-cost', 'A trie holds 10 million words. How much work is `starts_with("pre")`?',
        ['3 steps, one for each letter of the prefix', 'About 23 steps, because each step removes half of the words', '10 million steps in the worst case, one for each word', 'As many steps as there are words that start with "pre"'],
        'You walk p → r → e and check that the path exists. The number of stored words does not matter: O(L).'),
      choice('trie-or-set', 'Which feature really needs a trie and not just a set?',
        ['Show words that start with what the user has typed', 'Check whether a username is already taken', 'Count how many different words a text contains', 'Remove the duplicate lines from a very large file'],
        'The other three ask about **whole** values, so a set answers them. A set cannot find words by their beginning without looking at all of them.'),
      choice('autocomplete', 'Autocomplete for "car": you have walked to the node of "car". What next?',
        ['DFS below that node and record every node with the flag', 'DFS from the root and keep the words that contain "car"', 'Return the children of that node: each one is a word', 'Go down until the first node with the flag, then stop'],
        'All words with this prefix are below this node, at any depth. "car", "card" and "careful" can all be there, so you must go on after the first word.'),
      choice('wildcard', 'In a trie search, the pattern has a `.` that matches any letter. What does the search do at the `.`?',
        ['It tries every child of the node; one success is enough', 'It skips this letter and stays on the same node of the trie', 'It follows only the child that has the most words below it', 'It returns `True`, because a dot matches everything after it'],
        'The dot stands for exactly one letter, so you go one level down, but you do not know which child is right. Try each with recursion.'),
      choice('prune', 'Word Search II looks for many words on a letter grid. Why does a trie help so much?',
        ['A grid path that is no prefix of any word is dropped at once', 'It sorts the words, so binary search can find each one', 'It stores the grid in less memory than a list of lists', 'It lets each cell be used more than once in the same word'],
        'All words are checked in one walk, and the walk stops at the first letter that leads nowhere in the trie.'),
    ],
    code: [
      {
        id: 'short-ids',
        title: 'Shortest unique ids',
        prompt: 'Git shows a short id like `a1b2` when no other commit starts the same way. For each id in `ids` (all different, none is a prefix of another), return the **shortest prefix** that no other id has, in the same order. Aim for O(total letters).',
        starter: `def short_ids(ids):
    # your code here
    pass`,
        tests: `assert short_ids(["a1b2", "a1c3", "b7d0"]) == ["a1b", "a1c", "b"]
assert short_ids(["zebra", "dog", "duck", "dove"]) == ["z", "dog", "du", "dov"]
assert short_ids(["abc"]) == ["a"]
assert short_ids([]) == []`,
        hint: 'Count in every node how many ids pass through it. Then walk each id again: what is the count at the first node that belongs to this id only?',
        solution: `class Node:
    def __init__(self):
        self.children = {}
        self.passed = 0

def short_ids(ids):
    root = Node()
    for text in ids:
        node = root
        for ch in text:
            node = node.children.setdefault(ch, Node())
            node.passed += 1
    answer = []
    for text in ids:
        node = root
        for i, ch in enumerate(text):
            node = node.children[ch]
            if node.passed == 1:
                answer.append(text[:i + 1])
                break
    return answer`,
      },
    ],
    explain: [
      {
        id: 'trie-explain',
        question: 'You build the search box of an online shop: it suggests product names while the user types. Compare a set, a sorted list and a trie, choose one, and say what it costs.',
        points: [
          'Set: O(L) for an exact name, but a prefix means looking at every name',
          'Sorted list + `bisect`: finds the start of the prefix range in O(L log n); simple and compact, but inserting is O(n)',
          'Trie: walk the prefix in O(L), then DFS below that node; the cost does not depend on n',
          'The price of the trie: many nodes, so more memory',
          'A short prefix matches too many names: limit the results or store the best few in each node',
        ],
        answer: 'The question is always “which names start with this text?”. A set is great for exact names, but for a prefix I would have to look at every name, which is O(n) for each key the user presses. A sorted list is better: all names with the same prefix are next to each other, so `bisect` finds the start of the range in O(L log n) and I read from there. It uses little memory, but adding a product means moving items, O(n). In a trie I walk one node per typed letter, O(L), however many products there are, and then collect the words below that node with a DFS. Adding a name is also O(L). The price is memory, because there is one node with its own dict for every different prefix. If the product list changes rarely, I would start with the sorted list because it is so simple. If names are added all the time, I would choose the trie. In both cases one letter can match thousands of names, so I would return only the first ten, or keep the most popular few ready in each node.',
      },
    ],
  },
  'dsa-heap': {
    choice: [
      choice('heap-order', 'A min-heap holds many different numbers in a list `h`. Where can the **second** smallest number be?',
        ['At index 1 or 2: it is a child of the top', 'Always at index 1, because the list is kept in order', 'Anywhere except at index 0, because only the top has a fixed place', 'At the last index of the list'],
        'Every number except the smallest has a parent that is smaller. Only the smallest is smaller than the second smallest, so its parent must be the top.'),
      choice('heap-cost', 'A list of 1,000,000 numbers is in memory and you need only the 3 smallest. Which plan is the cheapest?',
        ['`heapify` the list in O(n), then pop 3 times', '`sorted` in O(n log n), then read 3', 'Push the numbers one by one in O(n log n), then pop 3 times', 'Insert each number into a sorted list, O(n) every time'],
        '`heapify` is O(n) and each pop is O(log n). Building the heap with n pushes loses exactly this advantage.'),
      choice('heap-ties', 'You push `(2, {"id": 1})` and then `(2, {"id": 2})` with `heapq`. What happens?',
        ['`TypeError`: the priorities are equal, so Python compares the dicts', 'Both are stored, and the one that was pushed first comes out first', 'The second one replaces the first one, because the priority is the same', 'Both are stored, and the one with the smaller `id` comes out first'],
        'Tuples are compared from left to right. 2 == 2, so Python tries `dict < dict`, which is not allowed. A counter in the middle prevents it.'),
      choice('top-k', 'You keep the 3 largest numbers of a stream in the min-heap `[5, 9, 7]`. The next number is 6. What do you do?',
        ['Add 6 and remove 5', 'Ignore 6', 'Add 6 and remove 9', 'Add 6 and remove 7, so that the heap stays in order'],
        'The top, 5, is the weakest of the best three. 6 beats it, so the best three are now 6, 7 and 9.'),
      choice('two-heaps', 'You keep a running median with two heaps. Which two numbers are on the tops?',
        ['The largest of the lower half and the smallest of the upper half', 'The smallest and the largest of all the numbers you have added so far', 'The average of the lower half and the average of the upper half', 'The last two numbers that were added'],
        'Those two are the neighbours in the middle of the sorted order, so the median is one of them or their average.'),
      choice('heap-or-not', 'Which of these jobs is a **bad** fit for a heap?',
        ['Find a user by id as fast as possible', 'Always send the message with the highest priority next', 'Show the 10 best scores while new scores arrive', 'Merge 50 sorted log files into one sorted file'],
        'A heap only knows its top. To find any other item it must look at all of them, O(n). For a lookup by id use a dict.'),
    ],
    code: [
      {
        id: 'spread-letters',
        title: 'No equal neighbours',
        prompt: 'Reorder the letters of `s` so that no two equal letters are next to each other. Return any such string, or `""` if it is impossible.',
        starter: `import heapq
from collections import Counter

def spread(s):
    # your code here
    pass`,
        tests: `def ok(s):
    out = spread(s)
    return sorted(out) == sorted(s) and all(a != b for a, b in zip(out, out[1:]))

assert ok("aab")
assert ok("vvvlo")
assert ok("aabbcc")
assert ok("a")
assert ok("aaabbbccd")
assert spread("aaab") == ""
assert spread("zz") == ""`,
        hint: 'Always use the letter with the most copies left, but not the one you used a moment ago: keep that one outside the heap for one step, then push it back.',
        solution: `import heapq
from collections import Counter

def spread(s):
    h = [(-n, ch) for ch, n in Counter(s).items()]
    heapq.heapify(h)
    out = []
    waiting = None
    while h:
        n, ch = heapq.heappop(h)
        out.append(ch)
        if waiting:
            heapq.heappush(h, waiting)
        waiting = (n + 1, ch) if n + 1 < 0 else None
    return "" if waiting else "".join(out)`,
      },
    ],
    explain: [
      {
        id: 'heap-explain',
        question: 'A game receives millions of scores a day. At any moment you must show the 10 best scores **and** the median score. Which data structures do you use, how do they work, and what do they cost?',
        points: [
          'Top 10: a min-heap of size 10; the top is the weakest of the best',
          'A new score only has to beat the top: O(log 10), memory for 10 scores',
          'Median: a max-heap for the lower half and a min-heap for the upper half, sizes differ by at most one',
          'O(log n) for each score, O(1) to read the median, O(n) memory',
          'Why not sort: O(n log n) again after every change',
          'With small whole numbers as scores, counting each value needs far less memory',
        ],
        answer: 'I treat them as two separate problems. For the 10 best scores I keep a min-heap with 10 items. Its top is the weakest of the best ten, so a new score only has to be compared with the top: if it is bigger, I push it and pop the old top. That is O(log 10), which is constant, and the memory does not grow. For the median I need the middle of all scores, so I use two heaps: a max-heap with the lower half and a min-heap with the upper half. I keep every lower score below every upper score and the sizes equal or one apart. Then the median is the top of the bigger heap, or the average of both tops. Adding a score is O(log n), reading the median is O(1), but the heaps store every score, so the memory is O(n). Sorting after each score would be O(n log n) every time. If the scores are whole numbers in a small range, for example 0 to 1,000, I would count how many times each score appears instead. Then the memory is fixed and I find the median by walking over the counts.',
      },
    ],
  },
  'dsa-backtracking': {
    choice: [
      choice('bt-copy', 'A solution saves its results with `res.append(path)` and undoes each step with `path.pop()`. What is in `res` at the end?',
        ['The same empty list, many times', 'All correct results, but in the reverse order', 'Only the last result, because it replaces the older ones', 'All correct results, because `append` stores a copy'],
        'Every entry is the same list object as `path`. After the last undo it is empty, so all entries are empty. Save `path[:]`.'),
      choice('bt-start', 'Each coin can be used **many times**, and `[2, 3]` is the same answer as `[3, 2]`. The loop is `for i in range(start, n)`. What do you pass to the next call?',
        ['`i`: this coin again, or a later one', '`i + 1`: only the later coins', '`0`: all coins, at every step', '`start`: the same coins as in this step'],
        '`i` allows the same coin again but never an earlier one, so each group is found once. With `0` or `start` you get `[2, 3]` and `[3, 2]`.'),
      choice('bt-size', 'A pizza shop has 10 toppings. You may take any number of them, or none. How many different pizzas are there?',
        ['1,024', '100', '55', '3,628,800'],
        'For each topping there are two choices, yes or no: 2¹⁰ = 1,024. 10! = 3,628,800 would be the number of **orders** of the toppings.'),
      choice('bt-prune', 'The prices are **sorted** and you want to spend exactly the money that is left. The current price is higher than that. What is the best next step?',
        ['`break`: every later price is too high as well', '`continue`: one of the later prices may still fit', 'Take it, and check the total when the path is complete', '`path.pop()`, then try the same price again'],
        'In a sorted list all later prices are at least as high. `continue` gives the right result too, but looks at each of them for nothing.'),
      choice('bt-duplicates', '`nums = [1, 2, 2]`. What does the line `if i > start and nums[i] == nums[i - 1]: continue` do?',
        ['One loop tries the value 2 only once, but `[2, 2]` is still found', 'It removes the second 2, so no result contains two 2s', 'It compares each result with the saved ones and skips repeats', 'It ends the loop at the first value that appears twice'],
        'For the first item of a loop `i == start`, so the rule does not apply. One level deeper the second 2 is the first item, and it is allowed.'),
      choice('bt-undo', 'In Word Search you mark a cell, try its neighbours and forget to unmark it. What goes wrong?',
        ['A later path cannot use the cell, so a word can be missed', 'One path uses the same cell twice, so a wrong word is found', 'The search walks in a circle and never comes to an end', 'Nothing goes wrong, it only needs more memory'],
        'The mark belongs to one path. If it stays, the next paths see a blocked cell, and words that need it are not found.'),
    ],
    code: [
      {
        id: 'ip-addresses',
        title: 'Lost dots',
        prompt: '`s` was an IP address, but the dots are gone. Return every valid address you can get by putting **three dots** back, in any order. An address has four numbers from 0 to 255, and a number has no leading zero (`"0"` is fine, `"01"` is not).',
        starter: `def ip_addresses(s):
    # your code here
    pass`,
        tests: `assert sorted(ip_addresses("25525511135")) == ["255.255.11.135", "255.255.111.35"]
assert ip_addresses("0000") == ["0.0.0.0"]
assert sorted(ip_addresses("101023")) == ["1.0.10.23", "1.0.102.3", "10.1.0.23", "10.10.2.3", "101.0.2.3"]
assert ip_addresses("256") == []
assert ip_addresses("999999999999") == []
assert ip_addresses("1111") == ["1.1.1.1"]
assert ip_addresses("1" * 30) == []`,
        hint: 'One step takes the next number: 1, 2 or 3 digits. Check it before you go on. When do you have an answer? Four numbers **and** no digits left.',
        solution: `def ip_addresses(s):
    res, path = [], []

    def explore(start):
        if len(path) == 4:
            if start == len(s):
                res.append(".".join(path))
            return
        for end in range(start + 1, min(start + 3, len(s)) + 1):
            piece = s[start:end]
            if int(piece) > 255 or (len(piece) > 1 and piece[0] == "0"):
                break
            path.append(piece)
            explore(end)
            path.pop()

    explore(0)
    return res`,
      },
    ],
    explain: [
      {
        id: 'bt-explain',
        question: '“Write a program that solves a Sudoku.” Explain your approach: what one step does, how you check it, how you make it fast, and what it costs.',
        points: [
          'One step: take an empty cell and try the digits 1–9 that are allowed there',
          'Choose, explore, undo: write the digit, solve the rest, erase it if the rest cannot be solved',
          'Return `True` as soon as one solution is found, and do not erase it then',
          'A set of used digits for each row, column and 3×3 box (`r // 3`, `c // 3`) makes the check O(1)',
          'Faster: take the empty cell with the fewest possible digits first',
          'Worst case 9 to the power of the empty cells; the checks cut almost all of it',
        ],
        answer: 'I use backtracking. One step looks for an empty cell and tries the digits 1 to 9 in it. For every digit that is allowed, I write it down and call the same function for the rest of the board. If that call returns True, the board is solved, and I return True at once without erasing anything. If it returns False, I erase the digit and try the next one. When no digit works, I return False, which tells the step before me that its choice was wrong. To check a digit quickly, I keep three groups of sets: the used digits of each row, each column and each 3 by 3 box, where the box is `r // 3` and `c // 3`. The check is then O(1), but I must also undo the three sets. To make it faster, I choose the empty cell with the fewest possible digits, not simply the next one: a cell with one option needs no guess, and a cell with none shows a mistake early. In the worst case the tree has 9 to the power of the number of empty cells, which sounds impossible, but the checks cut nearly all branches. The recursion is at most 81 levels deep, so memory is no problem.',
      },
    ],
  },
  'dsa-graphs': {
    choice: [
      choice('gr-model', 'An app has 1 million users with about 200 friends each. Why not store a table with one cell for every **pair** of users?',
        ['It has 10¹² cells, and almost all of them are empty', 'It cannot show that a friendship goes both ways', 'Checking whether two users are friends would take O(n)', 'It must be rebuilt completely after each new friendship'],
        'An adjacency list needs about 200 million entries, 5,000 times fewer. The table is fast for checking one pair, O(1), but it is far too big here.'),
      choice('gr-visited', 'Your BFS marks a node as seen when it comes **out** of the queue, and skips it if it is marked already. What is the effect?',
        ['The result is right, but nodes are queued many times', 'Some nodes that can be reached are never visited', 'The search never ends when the graph has a circle', 'Every distance is one step too long'],
        'Until a node comes out, every neighbour adds it again. In a dense graph the queue can grow to E entries. Mark it when you put it in.'),
      choice('gr-bfs', 'You want the **fewest clicks** from one web page to another. Which search do you choose, and why?',
        ['BFS: it finds every page by the shortest way first', 'DFS: it goes deep, so it arrives at the page sooner', 'DFS: it finds the same path and needs less memory', 'Either: both visit every page exactly once'],
        'BFS visits all pages 1 click away, then 2 clicks away, and so on. DFS visits every page too, but the way it finds can be a long detour.'),
      choice('gr-topo', 'A topological sort of 5 tasks ends with an empty queue and only 3 tasks in the result. What do you know?',
        ['There is a circle, so the other 2 can never start', 'The other 2 are not connected to the first 3', 'The other 2 can be done first, in any order', 'The queue began with the wrong task'],
        'A task enters the queue when it waits for nothing. Tasks without any connection wait for nothing from the beginning, so only a circle keeps tasks out.'),
      choice('gr-union', 'Edges are added one by one. For a new edge, `find` returns the **same leader** for both ends. What does this edge do?',
        ['It closes a circle', 'It joins two groups into one', 'It adds a new node to the group', 'It gives the group a new leader'],
        'The same leader means there is a way between the two ends already. One more edge between them makes a second way: a circle.'),
      choice('gr-tool', 'You search the cheapest trip between two cities, and every flight has a different price. Why is a plain BFS wrong?',
        ['It finds the fewest flights, not the lowest price', 'It cannot be used on a graph that contains circles', 'It works only if all flights go in both directions', 'It is correct, but it needs too much memory'],
        'Two cheap flights can cost less than one direct flight. BFS counts edges. For different costs use Dijkstra.'),
    ],
    code: [
      {
        id: 'two-tables',
        title: 'Two tables',
        prompt: 'You have `n` guests, numbered from 0, and two tables. For each pair `(a, b)` in `dislikes`, a and b must not sit at the same table. Is there a way to seat everybody? Return `True` or `False`.',
        starter: `def two_tables(n, dislikes):
    # your code here
    pass`,
        tests: `assert two_tables(4, [(0, 1), (1, 2), (2, 3), (3, 0)]) is True
assert two_tables(3, [(0, 1), (1, 2), (2, 0)]) is False
assert two_tables(5, []) is True
assert two_tables(6, [(0, 1), (3, 4), (4, 5), (5, 3)]) is False
assert two_tables(4, [(2, 3), (1, 2), (0, 1)]) is True
n = 5000
assert two_tables(n, [(i, i + 1) for i in range(n - 1)]) is True`,
        hint: 'Seat one guest at table 0. Then there is no choice for the people they dislike, and none for the next ones. When is it impossible? And have you looked at guests who are not connected to the first one?',
        solution: `def two_tables(n, dislikes):
    graph = [[] for _ in range(n)]
    for a, b in dislikes:
        graph[a].append(b)
        graph[b].append(a)

    table = {}
    for start in range(n):
        if start in table:
            continue
        table[start] = 0
        stack = [start]
        while stack:
            guest = stack.pop()
            for other in graph[guest]:
                if other not in table:
                    table[other] = 1 - table[guest]
                    stack.append(other)
                elif table[other] == table[guest]:
                    return False
    return True`,
      },
    ],
    explain: [
      {
        id: 'gr-explain',
        question: 'A professional network shows “1st”, “2nd” or “3rd” next to each profile: how many steps are between you and that person. How do you model this, how do you compute it, and how do you make it fast for hundreds of millions of users?',
        points: [
          'Model: people are nodes, connections are edges in both directions, stored as an adjacency list',
          'BFS, because every step counts the same and the first arrival is the shortest; keep a `seen` set',
          'Stop after 3 levels: everything further away gets no label',
          'With about 200 connections each: 200 → 40,000 → 8 million people on level 3, too slow for each profile view',
          'Search from both sides: my 2 levels (about 40,000) and the 1st level of the other person (200) must share someone',
          'Cache my first two levels for some minutes, and refresh them when connections change',
        ],
        answer: 'People are the nodes and a connection is an edge that goes both ways. I store it as an adjacency list: for each user the ids of their connections. Every step counts the same and I need the smallest number of steps, so I use BFS from my own profile, with a set of the people I have seen, and I stop after three levels, because further people get no label. The cost is the problem. With about 200 connections each, the first level has 200 people, the second up to 40,000 and the third up to 8 million, and I cannot do that for each profile view. So I search from both sides. If the other person is in my list, it is 1st. If one of their connections is in my list, it is 2nd. If one of their connections is in my second level, it is 3rd. Now I need only about 40,000 ids on my side and 200 on theirs. On one page I see many profiles, and my side is always the same, so I cache my first two levels for a few minutes. The label can be a little old after someone adds a connection, which is fine here. The connections themselves are split over many database servers by user id, so one lookup goes to one server.',
      },
    ],
  },
}
