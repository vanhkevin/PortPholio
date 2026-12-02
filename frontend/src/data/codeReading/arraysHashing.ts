import type { CodeReading } from './types'

export const ARRAYS_HASHING: Record<string, CodeReading> = {
  'contains-duplicate': {
    problem: 'You get a list of integers `nums`. Return `true` if any value appears at least twice, and `false` if every value is different.',
    example: { input: 'nums = [1, 2, 3, 1]', output: 'true', why: '`1` appears twice.' },
    idea: 'Walk through the list once and remember every value you have seen in a set. If the current value is already in the set, you found a duplicate. A set answers "is it there?" in O(1), so there is no need to compare every pair.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def contains_duplicate(nums: list[int]) -> bool:
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False`,
      javascript: `function containsDuplicate(nums) {
    const seen = new Set();
    for (const n of nums) {
        if (seen.has(n)) {
            return true;
        }
        seen.add(n);
    }
    return false;
}`,
      php: `function containsDuplicate(array $nums): bool
{
    $seen = [];
    foreach ($nums as $n) {
        if (isset($seen[$n])) {
            return true;
        }
        $seen[$n] = true;
    }
    return false;
}`,
      java: `import java.util.*;

class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int n : nums) {
            if (seen.contains(n)) {
                return true;
            }
            seen.add(n);
        }
        return false;
    }
}`,
    },
    notes: [
      'Python `set()`, JS `new Set()` and Java `HashSet` are real sets. PHP has no set type, so it uses an array whose keys are the values: `$seen[$n] = true`, then checks with `isset($seen[$n])`.',
      '"For each item" is written four ways: `for n in nums`, `for (const n of nums)`, `foreach ($nums as $n)` and `for (int n : nums)`.',
      'Java writes the type everywhere: `Set<Integer>` holds `Integer` (the object version of `int`), because generics cannot hold primitive types.',
      'Booleans: Python writes `True` / `False` with a capital letter; the other three write `true` / `false`.',
    ],
  },

  'valid-anagram': {
    problem: 'You get two strings `s` and `t`. Return `true` if `t` uses exactly the same letters as `s`, the same number of times each (an anagram), otherwise `false`.',
    example: { input: 's = "anagram", t = "nagaram"', output: 'true', why: 'Both have three `a`, one `n`, one `g`, one `r` and one `m`.' },
    idea: 'Different lengths can never match. Otherwise, count every letter of `s` in a hash map, then walk through `t` and take one away for each letter. If a letter is missing (count 0), the strings are not anagrams.',
    complexity: { time: 'O(n)', space: 'O(1), at most 26 keys for lowercase letters' },
    code: {
      python: `def is_anagram(s: str, t: str) -> bool:
    if len(s) != len(t):
        return False
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for ch in t:
        if count.get(ch, 0) == 0:
            return False
        count[ch] -= 1
    return True`,
      javascript: `function isAnagram(s, t) {
    if (s.length !== t.length) {
        return false;
    }
    const count = new Map();
    for (const ch of s) {
        count.set(ch, (count.get(ch) ?? 0) + 1);
    }
    for (const ch of t) {
        if ((count.get(ch) ?? 0) === 0) {
            return false;
        }
        count.set(ch, count.get(ch) - 1);
    }
    return true;
}`,
      php: `function isAnagram(string $s, string $t): bool
{
    if (strlen($s) !== strlen($t)) {
        return false;
    }
    $count = [];
    foreach (str_split($s) as $ch) {
        $count[$ch] = ($count[$ch] ?? 0) + 1;
    }
    foreach (str_split($t) as $ch) {
        if (($count[$ch] ?? 0) === 0) {
            return false;
        }
        $count[$ch]--;
    }
    return true;
}`,
      java: `import java.util.*;

class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) {
            return false;
        }
        Map<Character, Integer> count = new HashMap<>();
        for (char ch : s.toCharArray()) {
            count.put(ch, count.getOrDefault(ch, 0) + 1);
        }
        for (char ch : t.toCharArray()) {
            if (count.getOrDefault(ch, 0) == 0) {
                return false;
            }
            count.put(ch, count.get(ch) - 1);
        }
        return true;
    }
}`,
    },
    notes: [
      'The counting line is the same idea in all four, "a missing key counts as 0": `count.get(ch, 0)`, `count.get(ch) ?? 0`, `$count[$ch] ?? 0` and `count.getOrDefault(ch, 0)`.',
      'Python and JS can loop over a string directly. PHP first splits it into an array with `str_split`, and Java turns it into a `char[]` with `toCharArray()`.',
      'Length is `len(s)` (a function), `s.length` (a property in JS), `strlen($s)` (a function) and `s.length()` (a method in Java).',
      'JS and PHP use `!==` / `===` for strict comparison (no type conversion). Python and Java use `!=` / `==` here.',
    ],
  },

  'two-sum': {
    problem: 'You get a list of integers `nums` and a number `target`. Find the two positions whose values add up to `target` and return those two indexes. There is always exactly one answer, and you cannot use the same position twice.',
    example: { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', why: '`nums[0] + nums[1]` is `2 + 7 = 9`.' },
    idea: 'For each number, the partner you need is `target - n`. Keep a hash map from value to index of the numbers already passed. If the partner is in the map, you have the pair; if not, store the current number and move on. One pass instead of checking every pair.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def two_sum(nums: list[int], target: int) -> list[int]:
    index_of = {}
    for i, n in enumerate(nums):
        need = target - n
        if need in index_of:
            return [index_of[need], i]
        index_of[n] = i
    return []`,
      javascript: `function twoSum(nums, target) {
    const indexOf = new Map();
    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];
        if (indexOf.has(need)) {
            return [indexOf.get(need), i];
        }
        indexOf.set(nums[i], i);
    }
    return [];
}`,
      php: `function twoSum(array $nums, int $target): array
{
    $indexOf = [];
    foreach ($nums as $i => $n) {
        $need = $target - $n;
        if (isset($indexOf[$need])) {
            return [$indexOf[$need], $i];
        }
        $indexOf[$n] = $i;
    }
    return [];
}`,
      java: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> indexOf = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i];
            if (indexOf.containsKey(need)) {
                return new int[] {indexOf.get(need), i};
            }
            indexOf.put(nums[i], i);
        }
        return new int[0];
    }
}`,
    },
    notes: [
      'Index and value together: Python `enumerate(nums)` and PHP `foreach ($nums as $i => $n)` give both. JS and Java use the classic `for (let i = 0; i < n; i++)` loop and read `nums[i]`.',
      '"Is this key in the map?" is `need in index_of`, `indexOf.has(need)`, `isset($indexOf[$need])` and `indexOf.containsKey(need)`.',
      'Returning a pair is a plain list in Python, JS and PHP. Java must build a typed array: `new int[] {a, b}`.',
      'Java arrays use `nums.length` without brackets, but strings use `s.length()` with brackets. A common mix-up.',
    ],
  },

  'group-anagrams': {
    problem: 'You get a list of words `strs`. Put words that are anagrams of each other in the same group and return the list of groups. The order of the groups does not matter.',
    example: { input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]', output: '[["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]', why: '"eat", "tea" and "ate" all sort to "aet".' },
    idea: 'Two words are anagrams exactly when their sorted letters are equal. Use the sorted word as the key of a hash map, and the value is the list of words with that key. At the end, the map values are the groups.',
    complexity: { time: 'O(n · k log k), k = longest word', space: 'O(n · k)' },
    code: {
      python: `def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups = {}
    for word in strs:
        key = "".join(sorted(word))
        if key not in groups:
            groups[key] = []
        groups[key].append(word)
    return list(groups.values())`,
      javascript: `function groupAnagrams(strs) {
    const groups = new Map();
    for (const word of strs) {
        const key = word.split('').sort().join('');
        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key).push(word);
    }
    return [...groups.values()];
}`,
      php: `function groupAnagrams(array $strs): array
{
    $groups = [];
    foreach ($strs as $word) {
        $letters = str_split($word);
        sort($letters);
        $key = implode('', $letters);
        $groups[$key][] = $word;
    }
    return array_values($groups);
}`,
      java: `import java.util.*;

class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : strs) {
            char[] letters = word.toCharArray();
            Arrays.sort(letters);
            String key = new String(letters);
            if (!groups.containsKey(key)) {
                groups.put(key, new ArrayList<>());
            }
            groups.get(key).add(word);
        }
        return new ArrayList<>(groups.values());
    }
}`,
    },
    notes: [
      'Sorting a word: Python `sorted(word)` returns a new list of letters, joined back with `"".join(...)`. JS goes string → array → string with `split(\'\')`, `sort()`, `join(\'\')`.',
      'PHP `sort($letters)` and Java `Arrays.sort(letters)` sort the array in place and return nothing useful, so the sorted result is read from the same variable on the next line.',
      'PHP `$groups[$key][] = $word` creates the inner array the first time; `[]` means "append". The other three check for the key first.',
      'Map values to a plain list: `list(groups.values())`, `[...groups.values()]` (spread), `array_values($groups)` and `new ArrayList<>(groups.values())`.',
    ],
  },

  'top-k-frequent-elements': {
    problem: 'You get a list of integers `nums` and a number `k`. Return the `k` values that appear most often. The answer is unique and can be in any order.',
    example: { input: 'nums = [1, 1, 1, 2, 2, 3], k = 2', output: '[1, 2]', why: '`1` appears 3 times and `2` appears 2 times.' },
    idea: 'Count every value in a hash map, sort the distinct values by their count from high to low, and take the first `k`. This is the simplest version. The faster O(n) version puts values into "buckets" by count instead of sorting.',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    code: {
      python: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    count = {}
    for n in nums:
        count[n] = count.get(n, 0) + 1
    by_count = sorted(count, key=lambda n: count[n], reverse=True)
    return by_count[:k]`,
      javascript: `function topKFrequent(nums, k) {
    const count = new Map();
    for (const n of nums) {
        count.set(n, (count.get(n) ?? 0) + 1);
    }
    const byCount = [...count.keys()].sort((a, b) => count.get(b) - count.get(a));
    return byCount.slice(0, k);
}`,
      php: `function topKFrequent(array $nums, int $k): array
{
    $count = [];
    foreach ($nums as $n) {
        $count[$n] = ($count[$n] ?? 0) + 1;
    }
    arsort($count);
    return array_slice(array_keys($count), 0, $k);
}`,
      java: `import java.util.*;

class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int n : nums) {
            count.put(n, count.getOrDefault(n, 0) + 1);
        }
        List<Integer> byCount = new ArrayList<>(count.keySet());
        byCount.sort((a, b) -> count.get(b) - count.get(a));
        int[] result = new int[k];
        for (int i = 0; i < k; i++) {
            result[i] = byCount.get(i);
        }
        return result;
    }
}`,
    },
    notes: [
      'Custom sort: Python gives a `key` (what to sort by) plus `reverse=True`. JS and Java give a comparator that returns a number; `b - a` (count of b minus count of a) means "bigger first".',
      'PHP `arsort($count)` sorts by value, high to low, and keeps each key with its value, so `array_keys` then gives the values in order of count.',
      'Small functions: `lambda n: count[n]` (Python), `(a, b) => ...` (JS arrow), `(a, b) -> ...` (Java lambda).',
      'Take the first k: `[:k]`, `.slice(0, k)` and `array_slice(..., 0, $k)`. Java returns an `int[]`, so it copies the first k items in a loop.',
    ],
  },

  'encode-and-decode-strings': {
    problem: 'Write two functions. `encode` turns a list of strings into one single string. `decode` turns that string back into the exact same list. The strings may contain any character, including `#` and commas.',
    example: { input: '["neet", "co#de"]', output: 'encode gives "4#neet5#co#de", decode gives ["neet", "co#de"] back' },
    idea: 'Write each string as its length, a `#`, then the string itself. To decode, read digits up to the first `#` to get the length, then take exactly that many characters. Because the length says how far to read, a `#` inside a string can never confuse the decoder.',
    complexity: { time: 'O(total length)', space: 'O(total length)' },
    code: {
      python: `def encode(strs: list[str]) -> str:
    result = ""
    for s in strs:
        result += str(len(s)) + "#" + s
    return result


def decode(encoded: str) -> list[str]:
    result = []
    i = 0
    while i < len(encoded):
        j = i
        while encoded[j] != "#":
            j += 1
        length = int(encoded[i:j])
        result.append(encoded[j + 1 : j + 1 + length])
        i = j + 1 + length
    return result`,
      javascript: `function encode(strs) {
    let result = '';
    for (const s of strs) {
        result += s.length + '#' + s;
    }
    return result;
}

function decode(encoded) {
    const result = [];
    let i = 0;
    while (i < encoded.length) {
        let j = i;
        while (encoded[j] !== '#') {
            j++;
        }
        const length = Number(encoded.slice(i, j));
        result.push(encoded.slice(j + 1, j + 1 + length));
        i = j + 1 + length;
    }
    return result;
}`,
      php: `function encode(array $strs): string
{
    $result = '';
    foreach ($strs as $s) {
        $result .= strlen($s) . '#' . $s;
    }
    return $result;
}

function decode(string $encoded): array
{
    $result = [];
    $i = 0;
    while ($i < strlen($encoded)) {
        $j = $i;
        while ($encoded[$j] !== '#') {
            $j++;
        }
        $length = (int) substr($encoded, $i, $j - $i);
        $result[] = substr($encoded, $j + 1, $length);
        $i = $j + 1 + $length;
    }
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public String encode(List<String> strs) {
        StringBuilder result = new StringBuilder();
        for (String s : strs) {
            result.append(s.length()).append('#').append(s);
        }
        return result.toString();
    }

    public List<String> decode(String encoded) {
        List<String> result = new ArrayList<>();
        int i = 0;
        while (i < encoded.length()) {
            int j = i;
            while (encoded.charAt(j) != '#') {
                j++;
            }
            int length = Integer.parseInt(encoded.substring(i, j));
            result.add(encoded.substring(j + 1, j + 1 + length));
            i = j + 1 + length;
        }
        return result;
    }
}`,
    },
    notes: [
      'Joining strings: `+` in Python, JS and Java, but `.` in PHP (`.=` to append). Python needs `str(len(s))` because it never mixes numbers and strings on its own; JS and PHP convert the number for you.',
      'Substring arguments differ: Python `encoded[a:b]`, JS `slice(a, b)` and Java `substring(a, b)` take start and end. PHP `substr($s, $start, $length)` takes start and length.',
      'Text to number: `int(...)`, `Number(...)`, `(int) ...` (a cast) and `Integer.parseInt(...)`.',
      'Java uses `StringBuilder` because `+=` on a `String` builds a whole new string every time. One character is read with `charAt(j)`, not `[j]`.',
    ],
  },

  'product-of-array-except-self': {
    problem: 'You get a list of integers `nums`. Return a list where position `i` holds the product of every number except `nums[i]`. Do it in O(n) and without using division.',
    example: { input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]', why: 'Position 0 is `2 · 3 · 4 = 24`, position 1 is `1 · 3 · 4 = 12`, and so on.' },
    idea: 'The answer at `i` is (product of everything to the left) × (product of everything to the right). The first loop goes left to right and stores the left product. The second loop goes right to left, keeps a running right product and multiplies it in.',
    complexity: { time: 'O(n)', space: 'O(1) extra, not counting the result' },
    code: {
      python: `def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    result = [1] * n
    prefix = 1
    for i in range(n):
        result[i] = prefix
        prefix *= nums[i]
    suffix = 1
    for i in range(n - 1, -1, -1):
        result[i] *= suffix
        suffix *= nums[i]
    return result`,
      javascript: `function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n).fill(1);
    let prefix = 1;
    for (let i = 0; i < n; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }
    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }
    return result;
}`,
      php: `function productExceptSelf(array $nums): array
{
    $n = count($nums);
    $result = array_fill(0, $n, 1);
    $prefix = 1;
    for ($i = 0; $i < $n; $i++) {
        $result[$i] = $prefix;
        $prefix *= $nums[$i];
    }
    $suffix = 1;
    for ($i = $n - 1; $i >= 0; $i--) {
        $result[$i] *= $suffix;
        $suffix *= $nums[$i];
    }
    return $result;
}`,
      java: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        int prefix = 1;
        for (int i = 0; i < n; i++) {
            result[i] = prefix;
            prefix *= nums[i];
        }
        int suffix = 1;
        for (int i = n - 1; i >= 0; i--) {
            result[i] *= suffix;
            suffix *= nums[i];
        }
        return result;
    }
}`,
    },
    notes: [
      'A list of n ones: `[1] * n`, `new Array(n).fill(1)` and `array_fill(0, $n, 1)`. Java `new int[n]` starts with zeros, which is fine here because the first loop sets every slot.',
      'Counting down: Python `range(n - 1, -1, -1)` means "from n-1, stop before -1, step -1". The other three write it as `i >= 0; i--`.',
      'Size of a list: `len(nums)`, `nums.length`, `count($nums)` and `nums.length` (Java arrays).',
      'JS and PHP declare variables differently: JS needs `let` / `const`, PHP just writes `$prefix = 1`. Java needs the type: `int prefix = 1`.',
    ],
  },

  'valid-sudoku': {
    problem: 'You get a 9×9 Sudoku board where empty cells are `"."`. Return `true` if the filled cells break no rule: no digit repeats in a row, in a column, or in any of the nine 3×3 boxes. The board does not need to be solvable.',
    example: {
      input: 'a board whose first row is ["5", "3", ".", ".", "7", ".", ".", ".", "."] and where the top-left box also has another "5"',
      output: 'false',
      why: 'The top-left 3×3 box contains `5` twice.',
    },
    idea: 'Keep one set per row, one per column and one per box. Visit every filled cell once; if its digit is already in its row, column or box set, the board is invalid. The box number is `(r / 3) * 3 + c / 3` with integer division, which maps each cell to a box from 0 to 8.',
    complexity: { time: 'O(81) = O(1)', space: 'O(81) = O(1)' },
    code: {
      python: `def is_valid_sudoku(board: list[list[str]]) -> bool:
    rows = [set() for _ in range(9)]
    cols = [set() for _ in range(9)]
    boxes = [set() for _ in range(9)]
    for r in range(9):
        for c in range(9):
            value = board[r][c]
            if value == ".":
                continue
            box = (r // 3) * 3 + c // 3
            if value in rows[r] or value in cols[c] or value in boxes[box]:
                return False
            rows[r].add(value)
            cols[c].add(value)
            boxes[box].add(value)
    return True`,
      javascript: `function isValidSudoku(board) {
    const rows = Array.from({ length: 9 }, () => new Set());
    const cols = Array.from({ length: 9 }, () => new Set());
    const boxes = Array.from({ length: 9 }, () => new Set());
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const value = board[r][c];
            if (value === '.') {
                continue;
            }
            const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            if (rows[r].has(value) || cols[c].has(value) || boxes[box].has(value)) {
                return false;
            }
            rows[r].add(value);
            cols[c].add(value);
            boxes[box].add(value);
        }
    }
    return true;
}`,
      php: `function isValidSudoku(array $board): bool
{
    $rows = array_fill(0, 9, []);
    $cols = array_fill(0, 9, []);
    $boxes = array_fill(0, 9, []);
    for ($r = 0; $r < 9; $r++) {
        for ($c = 0; $c < 9; $c++) {
            $value = $board[$r][$c];
            if ($value === '.') {
                continue;
            }
            $box = intdiv($r, 3) * 3 + intdiv($c, 3);
            if (isset($rows[$r][$value]) || isset($cols[$c][$value]) || isset($boxes[$box][$value])) {
                return false;
            }
            $rows[$r][$value] = true;
            $cols[$c][$value] = true;
            $boxes[$box][$value] = true;
        }
    }
    return true;
}`,
      java: `import java.util.*;

class Solution {
    public boolean isValidSudoku(char[][] board) {
        List<Set<Character>> rows = new ArrayList<>();
        List<Set<Character>> cols = new ArrayList<>();
        List<Set<Character>> boxes = new ArrayList<>();
        for (int i = 0; i < 9; i++) {
            rows.add(new HashSet<>());
            cols.add(new HashSet<>());
            boxes.add(new HashSet<>());
        }
        for (int r = 0; r < 9; r++) {
            for (int c = 0; c < 9; c++) {
                char value = board[r][c];
                if (value == '.') {
                    continue;
                }
                int box = (r / 3) * 3 + c / 3;
                if (rows.get(r).contains(value) || cols.get(c).contains(value) || boxes.get(box).contains(value)) {
                    return false;
                }
                rows.get(r).add(value);
                cols.get(c).add(value);
                boxes.get(box).add(value);
            }
        }
        return true;
    }
}`,
    },
    notes: [
      'Integer division: `r // 3` (Python), `Math.floor(r / 3)` (JS), `intdiv($r, 3)` (PHP). In Java `r / 3` is already whole-number division because both sides are `int`.',
      'Nine empty sets: a list comprehension, `Array.from({ length: 9 }, () => new Set())`, `array_fill(0, 9, [])` and a loop in Java. In Python, `[set()] * 9` would be a bug: nine names for the same single set.',
      'Logical operators: Python writes `or` / `and`; JS, PHP and Java write `||` / `&&`.',
      'Java reads the board as `char[][]`, so the empty cell is the character `\'.\'` in single quotes. The others compare strings.',
    ],
  },

  'longest-consecutive-sequence': {
    problem: 'You get an unsorted list of integers `nums`. Return the length of the longest run of consecutive numbers (like 1, 2, 3, 4) that you can build from its values. It must run in O(n), so sorting is not allowed.',
    example: { input: 'nums = [100, 4, 200, 1, 3, 2]', output: '4', why: 'The run is `1, 2, 3, 4`.' },
    idea: 'Put all numbers in a set. A number starts a run only if `n - 1` is not in the set. From each start, count upward while `n + length` is in the set. Every number is visited at most twice, so the whole thing is O(n).',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def longest_consecutive(nums: list[int]) -> int:
    num_set = set(nums)
    longest = 0
    for n in num_set:
        if n - 1 in num_set:
            continue
        length = 1
        while n + length in num_set:
            length += 1
        longest = max(longest, length)
    return longest`,
      javascript: `function longestConsecutive(nums) {
    const numSet = new Set(nums);
    let longest = 0;
    for (const n of numSet) {
        if (numSet.has(n - 1)) {
            continue;
        }
        let length = 1;
        while (numSet.has(n + length)) {
            length++;
        }
        longest = Math.max(longest, length);
    }
    return longest;
}`,
      php: `function longestConsecutive(array $nums): int
{
    $numSet = array_flip($nums);
    $longest = 0;
    foreach ($numSet as $n => $_) {
        if (isset($numSet[$n - 1])) {
            continue;
        }
        $length = 1;
        while (isset($numSet[$n + $length])) {
            $length++;
        }
        $longest = max($longest, $length);
    }
    return $longest;
}`,
      java: `import java.util.*;

class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> numSet = new HashSet<>();
        for (int n : nums) {
            numSet.add(n);
        }
        int longest = 0;
        for (int n : numSet) {
            if (numSet.contains(n - 1)) {
                continue;
            }
            int length = 1;
            while (numSet.contains(n + length)) {
                length++;
            }
            longest = Math.max(longest, length);
        }
        return longest;
    }
}`,
    },
    notes: [
      'A set from a list: `set(nums)`, `new Set(nums)` and a loop in Java. PHP uses `array_flip($nums)`, which swaps keys and values so every number becomes a key that `isset` can check fast.',
      'PHP `foreach ($numSet as $n => $_)` loops over the keys; `$_` is just a name for the value we do not need.',
      'Bigger of two numbers: `max(a, b)` in Python and PHP, `Math.max(a, b)` in JS and Java.',
      'Python has no `++`. It writes `length += 1`; the other three can write `length++`.',
    ],
  },
}
