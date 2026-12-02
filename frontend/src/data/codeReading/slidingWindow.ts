import type { CodeReading } from './types'

export const SLIDING_WINDOW: Record<string, CodeReading> = {
  'best-time-to-buy-and-sell-stock': {
    problem: 'You get a list `prices` where `prices[i]` is the price of a stock on day `i`. Buy on one day and sell on a later day. Return the biggest profit you can make, or `0` if no trade makes money.',
    example: { input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5', why: 'Buy at `1` (day 1) and sell at `6` (day 4).' },
    idea: 'Walk through the days once. Keep the lowest price seen so far; that is the best day to have bought. On each day, selling today would earn `price - lowest`. Keep the best of those.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def max_profit(prices: list[int]) -> int:
    lowest = prices[0]
    best = 0
    for price in prices:
        lowest = min(lowest, price)
        best = max(best, price - lowest)
    return best`,
      javascript: `function maxProfit(prices) {
    let lowest = prices[0];
    let best = 0;
    for (const price of prices) {
        lowest = Math.min(lowest, price);
        best = Math.max(best, price - lowest);
    }
    return best;
}`,
      php: `function maxProfit(array $prices): int
{
    $lowest = $prices[0];
    $best = 0;
    foreach ($prices as $price) {
        $lowest = min($lowest, $price);
        $best = max($best, $price - $lowest);
    }
    return $best;
}`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        int lowest = prices[0];
        int best = 0;
        for (int price : prices) {
            lowest = Math.min(lowest, price);
            best = Math.max(best, price - lowest);
        }
        return best;
    }
}`,
    },
    notes: [
      'The four versions are line-for-line the same. A good one to read first and see only the syntax change.',
      'JS `for (const price of prices)` gives the values. Do not mix it up with `for (const i in prices)`, which gives the indexes as strings.',
      'PHP `foreach ($prices as $price)` puts the collection first; Python, JS and Java put the item name first.',
    ],
  },

  'longest-substring-without-repeating-characters': {
    problem: 'You get a string `s`. Return the length of the longest substring (a run of neighbouring characters) where no character appears twice.',
    example: { input: 's = "abcabcbb"', output: '3', why: '`abc` is the longest run with no repeated letter.' },
    idea: 'Keep a window `s[left..right]` with no repeats and a set of the characters inside it. Move `right` forward one step at a time. If the new character is already in the set, shrink from the left until it is gone. After each step the window is valid, so compare its length with the best.',
    complexity: { time: 'O(n)', space: 'O(size of the alphabet)' },
    code: {
      python: `def length_of_longest_substring(s: str) -> int:
    in_window = set()
    left = 0
    best = 0
    for right in range(len(s)):
        while s[right] in in_window:
            in_window.remove(s[left])
            left += 1
        in_window.add(s[right])
        best = max(best, right - left + 1)
    return best`,
      javascript: `function lengthOfLongestSubstring(s) {
    const inWindow = new Set();
    let left = 0;
    let best = 0;
    for (let right = 0; right < s.length; right++) {
        while (inWindow.has(s[right])) {
            inWindow.delete(s[left]);
            left++;
        }
        inWindow.add(s[right]);
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      php: `function lengthOfLongestSubstring(string $s): int
{
    $inWindow = [];
    $left = 0;
    $best = 0;
    for ($right = 0; $right < strlen($s); $right++) {
        while (isset($inWindow[$s[$right]])) {
            unset($inWindow[$s[$left]]);
            $left++;
        }
        $inWindow[$s[$right]] = true;
        $best = max($best, $right - $left + 1);
    }
    return $best;
}`,
      java: `import java.util.*;

class Solution {
    public int lengthOfLongestSubstring(String s) {
        Set<Character> inWindow = new HashSet<>();
        int left = 0;
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            while (inWindow.contains(s.charAt(right))) {
                inWindow.remove(s.charAt(left));
                left++;
            }
            inWindow.add(s.charAt(right));
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`,
    },
    notes: [
      'Removing from a set: `remove` (Python, Java), `delete` (JS), `unset($inWindow[$key])` (PHP, a language statement, not a method).',
      'One character of a string: `s[i]` works in Python, JS and PHP. Java strings are not arrays, so it is `s.charAt(i)`.',
      'Window length is `right - left + 1` in every language: both ends are included.',
    ],
  },

  'longest-repeating-character-replacement': {
    problem: 'You get a string `s` of capital letters and a number `k`. You may change at most `k` characters into any other letter. Return the length of the longest substring that can be made of one repeated letter.',
    example: { input: 's = "AABABBA", k = 1', output: '4', why: 'Change the `B` in `AABA` to get `AAAA`, length 4.' },
    idea: 'A window can become one letter if `window length - count of its most common letter <= k`: those other letters are the ones you change. Grow the window to the right; while it needs more than `k` changes, shrink it from the left. Track counts in a hash map.',
    complexity: { time: 'O(26 · n)', space: 'O(26)' },
    code: {
      python: `def character_replacement(s: str, k: int) -> int:
    count = {}
    left = 0
    best = 0
    for right in range(len(s)):
        count[s[right]] = count.get(s[right], 0) + 1
        while (right - left + 1) - max(count.values()) > k:
            count[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
      javascript: `function characterReplacement(s, k) {
    const count = new Map();
    let left = 0;
    let best = 0;
    for (let right = 0; right < s.length; right++) {
        count.set(s[right], (count.get(s[right]) ?? 0) + 1);
        while (right - left + 1 - Math.max(...count.values()) > k) {
            count.set(s[left], count.get(s[left]) - 1);
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      php: `function characterReplacement(string $s, int $k): int
{
    $count = [];
    $left = 0;
    $best = 0;
    for ($right = 0; $right < strlen($s); $right++) {
        $count[$s[$right]] = ($count[$s[$right]] ?? 0) + 1;
        while ($right - $left + 1 - max($count) > $k) {
            $count[$s[$left]]--;
            $left++;
        }
        $best = max($best, $right - $left + 1);
    }
    return $best;
}`,
      java: `import java.util.*;

class Solution {
    public int characterReplacement(String s, int k) {
        Map<Character, Integer> count = new HashMap<>();
        int left = 0;
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            count.put(ch, count.getOrDefault(ch, 0) + 1);
            while (right - left + 1 - Collections.max(count.values()) > k) {
                char out = s.charAt(left);
                count.put(out, count.get(out) - 1);
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }
}`,
    },
    notes: [
      'Biggest value in a map: `max(count.values())` (Python), `Math.max(...count.values())` (JS, `...` spreads the values into arguments), `max($count)` (PHP, works on a whole array) and `Collections.max(count.values())` (Java).',
      'PHP `$count[$key]--` changes the value inside the array directly. JS and Java maps have no such shortcut, so they `set` / `put` the new value.',
      'Java stores the current character in a local `char ch` to avoid repeating `s.charAt(right)` three times. Python, JS and PHP index the string directly with `s[right]`.',
    ],
  },

  'permutation-in-string': {
    problem: 'You get two lowercase strings `s1` and `s2`. Return `true` if some substring of `s2` is a rearrangement of `s1` (same letters, same counts, any order).',
    example: { input: 's1 = "ab", s2 = "eidbaooo"', output: 'true', why: '`s2` contains `ba`, a rearrangement of `ab`.' },
    idea: 'Any match has exactly `len(s1)` characters, so slide a window of that fixed size over `s2`. Keep letter counts for `s1` (`need`) and for the window (`have`) in arrays of 26. Each step adds the new right letter and removes the letter that fell off the left. If the two arrays are equal, you found one.',
    complexity: { time: 'O(26 · n)', space: 'O(26)' },
    code: {
      python: `def check_inclusion(s1: str, s2: str) -> bool:
    if len(s1) > len(s2):
        return False
    need = [0] * 26
    have = [0] * 26
    for ch in s1:
        need[ord(ch) - ord("a")] += 1
    for right in range(len(s2)):
        have[ord(s2[right]) - ord("a")] += 1
        if right >= len(s1):
            have[ord(s2[right - len(s1)]) - ord("a")] -= 1
        if have == need:
            return True
    return False`,
      javascript: `function checkInclusion(s1, s2) {
    if (s1.length > s2.length) {
        return false;
    }
    const code = (ch) => ch.charCodeAt(0) - 'a'.charCodeAt(0);
    const need = new Array(26).fill(0);
    const have = new Array(26).fill(0);
    for (const ch of s1) {
        need[code(ch)]++;
    }
    for (let right = 0; right < s2.length; right++) {
        have[code(s2[right])]++;
        if (right >= s1.length) {
            have[code(s2[right - s1.length])]--;
        }
        if (have.every((value, i) => value === need[i])) {
            return true;
        }
    }
    return false;
}`,
      php: `function checkInclusion(string $s1, string $s2): bool
{
    if (strlen($s1) > strlen($s2)) {
        return false;
    }
    $need = array_fill(0, 26, 0);
    $have = array_fill(0, 26, 0);
    foreach (str_split($s1) as $ch) {
        $need[ord($ch) - ord('a')]++;
    }
    for ($right = 0; $right < strlen($s2); $right++) {
        $have[ord($s2[$right]) - ord('a')]++;
        if ($right >= strlen($s1)) {
            $have[ord($s2[$right - strlen($s1)]) - ord('a')]--;
        }
        if ($have === $need) {
            return true;
        }
    }
    return false;
}`,
      java: `import java.util.*;

class Solution {
    public boolean checkInclusion(String s1, String s2) {
        if (s1.length() > s2.length()) {
            return false;
        }
        int[] need = new int[26];
        int[] have = new int[26];
        for (char ch : s1.toCharArray()) {
            need[ch - 'a']++;
        }
        for (int right = 0; right < s2.length(); right++) {
            have[s2.charAt(right) - 'a']++;
            if (right >= s1.length()) {
                have[s2.charAt(right - s1.length()) - 'a']--;
            }
            if (Arrays.equals(have, need)) {
                return true;
            }
        }
        return false;
    }
}`,
    },
    notes: [
      'Letter to index 0–25: Python and PHP use `ord(ch) - ord("a")`, JS uses `ch.charCodeAt(0) - \'a\'.charCodeAt(0)`. Java does it directly with `ch - \'a\'`, because a `char` is a number underneath.',
      'Comparing two arrays by content: Python `have == need` and PHP `$have === $need` compare item by item. In JS and Java, `==` only asks "is it the same object?", so JS uses `every(...)` and Java uses `Arrays.equals(have, need)`.',
      'Java `need[ch - \'a\']++` works because `ch - \'a\'` is an `int`. In JS, `\'c\' - \'a\'` would be `NaN`.',
    ],
  },

  'minimum-window-substring': {
    problem: 'You get two strings `s` and `t`. Return the shortest substring of `s` that contains every character of `t`, including repeats. If there is none, return `""`.',
    example: { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"', why: '`BANC` has an `A`, a `B` and a `C`, and no shorter window does.' },
    idea: 'Count what `t` needs. Grow the window to the right and count what it has. `formed` is how many different characters already have enough copies. When `formed` equals the number of different characters in `t`, the window is valid: record it, then shrink from the left to find a shorter one, until it stops being valid.',
    complexity: { time: 'O(len(s) + len(t))', space: 'O(size of the alphabet)' },
    code: {
      python: `def min_window(s: str, t: str) -> str:
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    have = {}
    formed = 0
    best_len = len(s) + 1
    best_start = 0
    left = 0
    for right in range(len(s)):
        ch = s[right]
        have[ch] = have.get(ch, 0) + 1
        if ch in need and have[ch] == need[ch]:
            formed += 1
        while formed == len(need):
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_start = left
            out = s[left]
            have[out] -= 1
            if out in need and have[out] < need[out]:
                formed -= 1
            left += 1
    if best_len > len(s):
        return ""
    return s[best_start : best_start + best_len]`,
      javascript: `function minWindow(s, t) {
    const need = new Map();
    for (const ch of t) {
        need.set(ch, (need.get(ch) ?? 0) + 1);
    }
    const have = new Map();
    let formed = 0;
    let bestLen = s.length + 1;
    let bestStart = 0;
    let left = 0;
    for (let right = 0; right < s.length; right++) {
        const ch = s[right];
        have.set(ch, (have.get(ch) ?? 0) + 1);
        if (need.has(ch) && have.get(ch) === need.get(ch)) {
            formed++;
        }
        while (formed === need.size) {
            if (right - left + 1 < bestLen) {
                bestLen = right - left + 1;
                bestStart = left;
            }
            const out = s[left];
            have.set(out, have.get(out) - 1);
            if (need.has(out) && have.get(out) < need.get(out)) {
                formed--;
            }
            left++;
        }
    }
    if (bestLen > s.length) {
        return '';
    }
    return s.slice(bestStart, bestStart + bestLen);
}`,
      php: `function minWindow(string $s, string $t): string
{
    $need = [];
    foreach (str_split($t) as $ch) {
        $need[$ch] = ($need[$ch] ?? 0) + 1;
    }
    $have = [];
    $formed = 0;
    $bestLen = strlen($s) + 1;
    $bestStart = 0;
    $left = 0;
    for ($right = 0; $right < strlen($s); $right++) {
        $ch = $s[$right];
        $have[$ch] = ($have[$ch] ?? 0) + 1;
        if (isset($need[$ch]) && $have[$ch] === $need[$ch]) {
            $formed++;
        }
        while ($formed === count($need)) {
            if ($right - $left + 1 < $bestLen) {
                $bestLen = $right - $left + 1;
                $bestStart = $left;
            }
            $out = $s[$left];
            $have[$out]--;
            if (isset($need[$out]) && $have[$out] < $need[$out]) {
                $formed--;
            }
            $left++;
        }
    }
    if ($bestLen > strlen($s)) {
        return '';
    }
    return substr($s, $bestStart, $bestLen);
}`,
      java: `import java.util.*;

class Solution {
    public String minWindow(String s, String t) {
        Map<Character, Integer> need = new HashMap<>();
        for (char ch : t.toCharArray()) {
            need.put(ch, need.getOrDefault(ch, 0) + 1);
        }
        Map<Character, Integer> have = new HashMap<>();
        int formed = 0;
        int bestLen = s.length() + 1;
        int bestStart = 0;
        int left = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            have.put(ch, have.getOrDefault(ch, 0) + 1);
            if (need.containsKey(ch) && have.get(ch).equals(need.get(ch))) {
                formed++;
            }
            while (formed == need.size()) {
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char out = s.charAt(left);
                have.put(out, have.get(out) - 1);
                if (need.containsKey(out) && have.get(out) < need.get(out)) {
                    formed--;
                }
                left++;
            }
        }
        if (bestLen > s.length()) {
            return "";
        }
        return s.substring(bestStart, bestStart + bestLen);
    }
}`,
    },
    notes: [
      'Java trap: `have.get(ch) == need.get(ch)` compares two `Integer` objects, which is only reliable for small numbers (-128 to 127). Use `.equals(...)`. `<` is safe, because it turns both into plain `int` first.',
      'Number of keys in a map: `len(need)`, `need.size` (a property in JS), `count($need)` and `need.size()` (a method in Java).',
      'The same slice in four spellings: `s[start : start + length]`, `s.slice(start, start + length)`, `substr($s, $start, $length)` and `s.substring(start, start + length)`. Only PHP takes a length as the last argument.',
      'Using `len(s) + 1` as "no answer yet" avoids special values like Python `float("inf")` or JS `Infinity`, and works the same in all four languages.',
    ],
  },

  'sliding-window-maximum': {
    problem: 'You get a list `nums` and a window size `k`. Slide a window of `k` numbers from the left end to the right end, one step at a time. Return the biggest number in the window at each position.',
    example: { input: 'nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3', output: '[3, 3, 5, 5, 6, 7]', why: 'The first window `[1, 3, -1]` has max `3`, the next `[3, -1, -3]` has max `3`, and so on.' },
    idea: 'Keep a double-ended queue of indexes whose values go from big to small. Before adding index `i`, remove from the back every index with a smaller value: they can never be a maximum again. Remove the front if it has left the window. The front is then always the index of the current maximum.',
    complexity: { time: 'O(n)', space: 'O(k)' },
    code: {
      python: `from collections import deque


def max_sliding_window(nums: list[int], k: int) -> list[int]:
    queue = deque()  # indexes; their values go from big to small
    result = []
    for i in range(len(nums)):
        while queue and nums[queue[-1]] < nums[i]:
            queue.pop()
        queue.append(i)
        if queue[0] <= i - k:
            queue.popleft()
        if i >= k - 1:
            result.append(nums[queue[0]])
    return result`,
      javascript: `function maxSlidingWindow(nums, k) {
    const queue = []; // indexes; their values go from big to small
    const result = [];
    for (let i = 0; i < nums.length; i++) {
        while (queue.length > 0 && nums[queue[queue.length - 1]] < nums[i]) {
            queue.pop();
        }
        queue.push(i);
        if (queue[0] <= i - k) {
            queue.shift();
        }
        if (i >= k - 1) {
            result.push(nums[queue[0]]);
        }
    }
    return result;
}`,
      php: `function maxSlidingWindow(array $nums, int $k): array
{
    $queue = new SplDoublyLinkedList(); // indexes; their values go from big to small
    $result = [];
    for ($i = 0; $i < count($nums); $i++) {
        while (!$queue->isEmpty() && $nums[$queue->top()] < $nums[$i]) {
            $queue->pop();
        }
        $queue->push($i);
        if ($queue->bottom() <= $i - $k) {
            $queue->shift();
        }
        if ($i >= $k - 1) {
            $result[] = $nums[$queue->bottom()];
        }
    }
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        Deque<Integer> queue = new ArrayDeque<>(); // indexes; their values go from big to small
        int[] result = new int[nums.length - k + 1];
        for (int i = 0; i < nums.length; i++) {
            while (!queue.isEmpty() && nums[queue.peekLast()] < nums[i]) {
                queue.pollLast();
            }
            queue.offerLast(i);
            if (queue.peekFirst() <= i - k) {
                queue.pollFirst();
            }
            if (i >= k - 1) {
                result[i - k + 1] = nums[queue.peekFirst()];
            }
        }
        return result;
    }
}`,
    },
    notes: [
      'Double-ended queue: Python `collections.deque`, PHP `SplDoublyLinkedList`, Java `ArrayDeque`. JS has none built in, so it uses a plain array; `shift()` moves every item, which is fine to read but slow for huge inputs.',
      'The names differ a lot. Back: `queue[-1]` / `pop()` (Python), `queue[queue.length - 1]` / `pop()` (JS), `top()` / `pop()` (PHP), `peekLast()` / `pollLast()` (Java). Front: `queue[0]` / `popleft()`, `queue[0]` / `shift()`, `bottom()` / `shift()`, `peekFirst()` / `pollFirst()`.',
      '"Is it empty?": Python treats an empty deque as false (`while queue`). JS checks `queue.length > 0`, PHP and Java call `isEmpty()`.',
      'Python `queue[-1]` means "last item". In JS, `queue[-1]` is just `undefined`; newer JS has `queue.at(-1)` for the same idea.',
    ],
  },
}
