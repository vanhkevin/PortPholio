import type { CodeReading } from './types'

export const BACKTRACKING: Record<string, CodeReading> = {
  subsets: {
    problem: 'You get a list of distinct integers `nums`. Return every possible subset (the power set), including the empty one. The order does not matter.',
    example: { input: 'nums = [1, 2, 3]', output: '[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]' },
    idea: 'Backtracking: keep a `path` (the subset being built). Every path is itself a subset, so record a copy of it. Then try adding each later number in turn, recurse, and remove it again ("undo") before trying the next. Starting from `i + 1` means each subset is built only once.',
    complexity: { time: 'O(n · 2ⁿ)', space: 'O(n) besides the output' },
    code: {
      python: `def subsets(nums: list[int]) -> list[list[int]]:
    result = []
    path = []

    def backtrack(start: int) -> None:
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result`,
      javascript: `function subsets(nums) {
    const result = [];
    const path = [];

    function backtrack(start) {
        result.push([...path]);
        for (let i = start; i < nums.length; i++) {
            path.push(nums[i]);
            backtrack(i + 1);
            path.pop();
        }
    }

    backtrack(0);
    return result;
}`,
      php: `function subsets(array $nums): array
{
    $result = [];
    $path = [];

    $backtrack = function (int $start) use (&$backtrack, &$result, &$path, $nums): void {
        $result[] = $path;
        for ($i = $start; $i < count($nums); $i++) {
            $path[] = $nums[$i];
            $backtrack($i + 1);
            array_pop($path);
        }
    };

    $backtrack(0);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> subsets(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        result.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    },
    notes: [
      'Saving a copy of `path` is the key line. Python `path[:]`, JS `[...path]`, Java `new ArrayList<>(path)`. Without the copy, every saved subset would be the same list, emptied at the end. PHP `$result[] = $path` already copies, because PHP arrays are values.',
      'Undo: `path.pop()`, `array_pop($path)`, Java `path.remove(path.size() - 1)` (remove by index; the last one).',
      'This "choose, explore, un-choose" shape is the template for every problem in this group.',
    ],
  },

  'combination-sum': {
    problem: 'You get distinct positive integers `candidates` and a `target`. Return every unique combination of candidates that sums to `target`. A number may be used any number of times. Order inside a combination does not matter.',
    example: { input: 'candidates = [2, 3, 6, 7], target = 7', output: '[[2, 2, 3], [7]]' },
    idea: 'Backtracking with the amount still `remaining`. At each step, try every candidate from `start` onward; recurse with the same index `i` (the number may be used again) and the smaller remaining amount. When `remaining` hits 0, record the path.',
    complexity: { time: 'O(n^(target / smallest))', space: 'O(target / smallest)' },
    code: {
      python: `def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    result = []
    path = []

    def backtrack(start: int, remaining: int) -> None:
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] <= remaining:
                path.append(candidates[i])
                backtrack(i, remaining - candidates[i])
                path.pop()

    backtrack(0, target)
    return result`,
      javascript: `function combinationSum(candidates, target) {
    const result = [];
    const path = [];

    function backtrack(start, remaining) {
        if (remaining === 0) {
            result.push([...path]);
            return;
        }
        for (let i = start; i < candidates.length; i++) {
            if (candidates[i] <= remaining) {
                path.push(candidates[i]);
                backtrack(i, remaining - candidates[i]);
                path.pop();
            }
        }
    }

    backtrack(0, target);
    return result;
}`,
      php: `function combinationSum(array $candidates, int $target): array
{
    $result = [];
    $path = [];

    $backtrack = function (int $start, int $remaining) use (&$backtrack, &$result, &$path, $candidates): void {
        if ($remaining === 0) {
            $result[] = $path;
            return;
        }
        for ($i = $start; $i < count($candidates); $i++) {
            if ($candidates[$i] <= $remaining) {
                $path[] = $candidates[$i];
                $backtrack($i, $remaining - $candidates[$i]);
                array_pop($path);
            }
        }
    };

    $backtrack(0, $target);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum(int[] candidates, int target) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, 0, target, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int start, int remaining, List<Integer> path, List<List<Integer>> result) {
        if (remaining == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] <= remaining) {
                path.add(candidates[i]);
                backtrack(candidates, i, remaining - candidates[i], path, result);
                path.remove(path.size() - 1);
            }
        }
    }
}`,
    },
    notes: [
      'Compare with Subsets: the recursive call passes `i` instead of `i + 1`, which is the whole difference between "use once" and "reuse allowed".',
      'Java passes every shared thing (`candidates`, `path`, `result`) as parameters, because a method cannot see the local variables of another method.',
    ],
  },

  'combination-sum-ii': {
    problem: 'You get `candidates` (may contain repeats) and a `target`. Return every unique combination that sums to `target`, using each list item at most once. The answer must not contain the same combination twice.',
    example: { input: 'candidates = [10, 1, 2, 7, 6, 1, 5], target = 8', output: '[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]' },
    idea: 'Sort first so equal numbers sit together. Recurse with `i + 1` (each item once). To avoid duplicate combinations, at one level of the recursion skip a number equal to the previous one (`i > start and c[i] == c[i - 1]`). Because the list is sorted, you can stop the loop as soon as a number is bigger than what remains.',
    complexity: { time: 'O(2ⁿ)', space: 'O(n)' },
    code: {
      python: `def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:
    candidates.sort()
    result = []
    path = []

    def backtrack(start: int, remaining: int) -> None:
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            if candidates[i] > remaining:
                break
            path.append(candidates[i])
            backtrack(i + 1, remaining - candidates[i])
            path.pop()

    backtrack(0, target)
    return result`,
      javascript: `function combinationSum2(candidates, target) {
    candidates.sort((a, b) => a - b);
    const result = [];
    const path = [];

    function backtrack(start, remaining) {
        if (remaining === 0) {
            result.push([...path]);
            return;
        }
        for (let i = start; i < candidates.length; i++) {
            if (i > start && candidates[i] === candidates[i - 1]) {
                continue;
            }
            if (candidates[i] > remaining) {
                break;
            }
            path.push(candidates[i]);
            backtrack(i + 1, remaining - candidates[i]);
            path.pop();
        }
    }

    backtrack(0, target);
    return result;
}`,
      php: `function combinationSum2(array $candidates, int $target): array
{
    sort($candidates);
    $result = [];
    $path = [];

    $backtrack = function (int $start, int $remaining) use (&$backtrack, &$result, &$path, $candidates): void {
        if ($remaining === 0) {
            $result[] = $path;
            return;
        }
        for ($i = $start; $i < count($candidates); $i++) {
            if ($i > $start && $candidates[$i] === $candidates[$i - 1]) {
                continue;
            }
            if ($candidates[$i] > $remaining) {
                break;
            }
            $path[] = $candidates[$i];
            $backtrack($i + 1, $remaining - $candidates[$i]);
            array_pop($path);
        }
    };

    $backtrack(0, $target);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(candidates, 0, target, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int start, int remaining, List<Integer> path, List<List<Integer>> result) {
        if (remaining == 0) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = start; i < candidates.length; i++) {
            if (i > start && candidates[i] == candidates[i - 1]) {
                continue;
            }
            if (candidates[i] > remaining) {
                break;
            }
            path.add(candidates[i]);
            backtrack(candidates, i + 1, remaining - candidates[i], path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    },
    notes: [
      '`continue` skips to the next `i`; `break` ends the whole loop. Both work the same in all four languages.',
      'The duplicate rule says `i > start`, not `i > 0`: the first copy at this level is allowed, only later equal copies at the same level are skipped.',
      'Function names with digits: Python `combination_sum2`, the others `combinationSum2`.',
    ],
  },

  permutations: {
    problem: 'You get a list of distinct integers `nums`. Return every possible ordering (permutation) of them, in any order.',
    example: { input: 'nums = [1, 2, 3]', output: '[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]' },
    idea: 'Build the ordering one position at a time. Keep a `used` flag per number; at each step try every unused number, mark it, recurse, then unmark it. When the path has all `n` numbers, record a copy.',
    complexity: { time: 'O(n · n!)', space: 'O(n)' },
    code: {
      python: `def permute(nums: list[int]) -> list[list[int]]:
    result = []
    path = []
    used = [False] * len(nums)

    def backtrack() -> None:
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result`,
      javascript: `function permute(nums) {
    const result = [];
    const path = [];
    const used = new Array(nums.length).fill(false);

    function backtrack() {
        if (path.length === nums.length) {
            result.push([...path]);
            return;
        }
        for (let i = 0; i < nums.length; i++) {
            if (used[i]) {
                continue;
            }
            used[i] = true;
            path.push(nums[i]);
            backtrack();
            path.pop();
            used[i] = false;
        }
    }

    backtrack();
    return result;
}`,
      php: `function permute(array $nums): array
{
    $result = [];
    $path = [];
    $used = array_fill(0, count($nums), false);

    $backtrack = function () use (&$backtrack, &$result, &$path, &$used, $nums): void {
        if (count($path) === count($nums)) {
            $result[] = $path;
            return;
        }
        for ($i = 0; $i < count($nums); $i++) {
            if ($used[$i]) {
                continue;
            }
            $used[$i] = true;
            $path[] = $nums[$i];
            $backtrack();
            array_pop($path);
            $used[$i] = false;
        }
    };

    $backtrack();
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, new boolean[nums.length], new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> result) {
        if (path.size() == nums.length) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) {
                continue;
            }
            used[i] = true;
            path.add(nums[i]);
            backtrack(nums, used, path, result);
            path.remove(path.size() - 1);
            used[i] = false;
        }
    }
}`,
    },
    notes: [
      'An array of `false`: `[False] * n`, `new Array(n).fill(false)`, `array_fill(0, $n, false)`, and Java `new boolean[n]` (filled with `false` by default).',
      'PHP must pass `$used` by reference too (`&$used`), or the closure would change a private copy.',
      'Unlike Subsets, every loop starts from 0: order matters, so `[2, 1]` and `[1, 2]` are both answers.',
    ],
  },

  'subsets-ii': {
    problem: 'You get a list `nums` that may contain duplicates. Return every possible subset, without duplicate subsets.',
    example: { input: 'nums = [1, 2, 2]', output: '[[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]' },
    idea: 'Subsets plus the duplicate rule from Combination Sum II: sort, and at one recursion level skip a number equal to the one before it (`i > start`).',
    complexity: { time: 'O(n · 2ⁿ)', space: 'O(n)' },
    code: {
      python: `def subsets_with_dup(nums: list[int]) -> list[list[int]]:
    nums.sort()
    result = []
    path = []

    def backtrack(start: int) -> None:
        result.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return result`,
      javascript: `function subsetsWithDup(nums) {
    nums.sort((a, b) => a - b);
    const result = [];
    const path = [];

    function backtrack(start) {
        result.push([...path]);
        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) {
                continue;
            }
            path.push(nums[i]);
            backtrack(i + 1);
            path.pop();
        }
    }

    backtrack(0);
    return result;
}`,
      php: `function subsetsWithDup(array $nums): array
{
    sort($nums);
    $result = [];
    $path = [];

    $backtrack = function (int $start) use (&$backtrack, &$result, &$path, $nums): void {
        $result[] = $path;
        for ($i = $start; $i < count($nums); $i++) {
            if ($i > $start && $nums[$i] === $nums[$i - 1]) {
                continue;
            }
            $path[] = $nums[$i];
            $backtrack($i + 1);
            array_pop($path);
        }
    };

    $backtrack(0);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> subsetsWithDup(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> result) {
        result.add(new ArrayList<>(path));
        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) {
                continue;
            }
            path.add(nums[i]);
            backtrack(nums, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }
}`,
    },
    notes: [
      'Put Subsets and Subsets II side by side: two added lines (sort, skip duplicates). Most "II" problems on LeetCode are "the first one, but with duplicates".',
      'PHP `sort($nums)` sorts the function\'s own copy; the caller\'s array is untouched. In Python, JS and Java the caller\'s list is sorted too.',
    ],
  },

  'word-search': {
    problem: 'You get an `m × n` grid of letters `board` and a `word`. Return `true` if the word can be traced through neighbouring cells (up, down, left, right), using each cell at most once.',
    example: { input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: 'true' },
    idea: 'Try every cell as the start. A recursive `dfs(r, c, i)` checks that the cell is inside the board and holds `word[i]`, then temporarily marks it as used and tries the four neighbours for `i + 1`. Restore the cell before returning so other paths can use it.',
    complexity: { time: 'O(m · n · 4^L), L = word length', space: 'O(L)' },
    code: {
      python: `def exist(board: list[list[str]], word: str) -> bool:
    rows, cols = len(board), len(board[0])

    def dfs(r: int, c: int, i: int) -> bool:
        if i == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[i]:
            return False
        board[r][c] = "#"
        found = dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1) or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1)
        board[r][c] = word[i]
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False`,
      javascript: `function exist(board, word) {
    const rows = board.length;
    const cols = board[0].length;

    function dfs(r, c, i) {
        if (i === word.length) {
            return true;
        }
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== word[i]) {
            return false;
        }
        board[r][c] = '#';
        const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
        board[r][c] = word[i];
        return found;
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (dfs(r, c, 0)) {
                return true;
            }
        }
    }
    return false;
}`,
      php: `function exist(array $board, string $word): bool
{
    $rows = count($board);
    $cols = count($board[0]);

    $dfs = function (int $r, int $c, int $i) use (&$dfs, &$board, $word, $rows, $cols): bool {
        if ($i === strlen($word)) {
            return true;
        }
        if ($r < 0 || $r >= $rows || $c < 0 || $c >= $cols || $board[$r][$c] !== $word[$i]) {
            return false;
        }
        $board[$r][$c] = '#';
        $found = $dfs($r + 1, $c, $i + 1) || $dfs($r - 1, $c, $i + 1) || $dfs($r, $c + 1, $i + 1) || $dfs($r, $c - 1, $i + 1);
        $board[$r][$c] = $word[$i];
        return $found;
    };

    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            if ($dfs($r, $c, 0)) {
                return true;
            }
        }
    }
    return false;
}`,
      java: `class Solution {
    public boolean exist(char[][] board, String word) {
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                if (dfs(board, word, r, c, 0)) {
                    return true;
                }
            }
        }
        return false;
    }

    private boolean dfs(char[][] board, String word, int r, int c, int i) {
        if (i == word.length()) {
            return true;
        }
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length || board[r][c] != word.charAt(i)) {
            return false;
        }
        board[r][c] = '#';
        boolean found = dfs(board, word, r + 1, c, i + 1) || dfs(board, word, r - 1, c, i + 1)
                || dfs(board, word, r, c + 1, i + 1) || dfs(board, word, r, c - 1, i + 1);
        board[r][c] = word.charAt(i);
        return found;
    }
}`,
    },
    notes: [
      'The bounds check comes first in the `or` chain, so `board[r][c]` is never read outside the grid. In PHP and JS an out-of-range read would not crash (it gives `null` / `undefined`), but Python and Java would throw an error.',
      'Marking with `#` and restoring afterwards is cheaper than a separate `visited` set. It works because `#` never matches a letter of the word.',
      'Java splits a long expression over two lines starting the second with `||`; the others keep it on one line here. Long lines may be broken this way in any of the four languages.',
    ],
  },

  'palindrome-partitioning': {
    problem: 'You get a string `s`. Split it into pieces so that every piece is a palindrome (reads the same backwards). Return every possible way to split it.',
    example: { input: 's = "aab"', output: '[["a", "a", "b"], ["aa", "b"]]' },
    idea: 'Backtracking over where the next piece ends. From position `start`, try every end `j`; if `s[start..j]` is a palindrome, add it to the path and recurse from `j + 1`. When `start` reaches the end of the string, the path is one full answer.',
    complexity: { time: 'O(n · 2ⁿ)', space: 'O(n)' },
    code: {
      python: `def partition(s: str) -> list[list[str]]:
    result = []
    path = []

    def is_palindrome(left: int, right: int) -> bool:
        while left < right:
            if s[left] != s[right]:
                return False
            left += 1
            right -= 1
        return True

    def backtrack(start: int) -> None:
        if start == len(s):
            result.append(path[:])
            return
        for end in range(start, len(s)):
            if is_palindrome(start, end):
                path.append(s[start : end + 1])
                backtrack(end + 1)
                path.pop()

    backtrack(0)
    return result`,
      javascript: `function partition(s) {
    const result = [];
    const path = [];

    function isPalindrome(left, right) {
        while (left < right) {
            if (s[left] !== s[right]) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }

    function backtrack(start) {
        if (start === s.length) {
            result.push([...path]);
            return;
        }
        for (let end = start; end < s.length; end++) {
            if (isPalindrome(start, end)) {
                path.push(s.slice(start, end + 1));
                backtrack(end + 1);
                path.pop();
            }
        }
    }

    backtrack(0);
    return result;
}`,
      php: `function partition(string $s): array
{
    $result = [];
    $path = [];

    $isPalindrome = function (int $left, int $right) use ($s): bool {
        while ($left < $right) {
            if ($s[$left] !== $s[$right]) {
                return false;
            }
            $left++;
            $right--;
        }
        return true;
    };

    $backtrack = function (int $start) use (&$backtrack, &$result, &$path, $s, $isPalindrome): void {
        if ($start === strlen($s)) {
            $result[] = $path;
            return;
        }
        for ($end = $start; $end < strlen($s); $end++) {
            if ($isPalindrome($start, $end)) {
                $path[] = substr($s, $start, $end - $start + 1);
                $backtrack($end + 1);
                array_pop($path);
            }
        }
    };

    $backtrack(0);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<String>> partition(String s) {
        List<List<String>> result = new ArrayList<>();
        backtrack(s, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(String s, int start, List<String> path, List<List<String>> result) {
        if (start == s.length()) {
            result.add(new ArrayList<>(path));
            return;
        }
        for (int end = start; end < s.length(); end++) {
            if (isPalindrome(s, start, end)) {
                path.add(s.substring(start, end + 1));
                backtrack(s, end + 1, path, result);
                path.remove(path.size() - 1);
            }
        }
    }

    private boolean isPalindrome(String s, int left, int right) {
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
    },
    notes: [
      'The piece from `start` to `end` (both included): Python `s[start : end + 1]`, JS `s.slice(start, end + 1)`, Java `s.substring(start, end + 1)`, PHP `substr($s, $start, $end - $start + 1)` (PHP wants a length).',
      'PHP: `$isPalindrome` needs only `$s` and never changes it, so `use ($s)` without `&` is enough. `$backtrack` changes `$result` and `$path`, so those need `&`.',
      'Java `path.remove(path.size() - 1)` on a `List<String>` removes by index. On a `List<Integer>`, `remove(int)` is still "by index", which surprises people.',
    ],
  },

  'letter-combinations-of-a-phone-number': {
    problem: 'You get a string of digits from `2` to `9`. Each digit maps to letters like on an old phone keypad (`2` = "abc", `3` = "def", …). Return every letter combination the digits could represent. An empty input gives an empty list.',
    example: { input: 'digits = "23"', output: '["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]' },
    idea: 'One recursion level per digit. At level `i`, try each letter of `digits[i]`, add it to the current string and go one level deeper. When the string is as long as `digits`, it is complete.',
    complexity: { time: 'O(4ⁿ · n)', space: 'O(n)' },
    code: {
      python: `def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    letters = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    result = []

    def backtrack(i: int, current: str) -> None:
        if i == len(digits):
            result.append(current)
            return
        for letter in letters[digits[i]]:
            backtrack(i + 1, current + letter)

    backtrack(0, "")
    return result`,
      javascript: `function letterCombinations(digits) {
    if (digits.length === 0) {
        return [];
    }
    const letters = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
    const result = [];

    function backtrack(i, current) {
        if (i === digits.length) {
            result.push(current);
            return;
        }
        for (const letter of letters[digits[i]]) {
            backtrack(i + 1, current + letter);
        }
    }

    backtrack(0, '');
    return result;
}`,
      php: `function letterCombinations(string $digits): array
{
    if ($digits === '') {
        return [];
    }
    $letters = ['2' => 'abc', '3' => 'def', '4' => 'ghi', '5' => 'jkl', '6' => 'mno', '7' => 'pqrs', '8' => 'tuv', '9' => 'wxyz'];
    $result = [];

    $backtrack = function (int $i, string $current) use (&$backtrack, &$result, $digits, $letters): void {
        if ($i === strlen($digits)) {
            $result[] = $current;
            return;
        }
        foreach (str_split($letters[$digits[$i]]) as $letter) {
            $backtrack($i + 1, $current . $letter);
        }
    };

    $backtrack(0, '');
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    private static final String[] LETTERS = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

    public List<String> letterCombinations(String digits) {
        List<String> result = new ArrayList<>();
        if (digits.isEmpty()) {
            return result;
        }
        backtrack(digits, 0, "", result);
        return result;
    }

    private void backtrack(String digits, int i, String current, List<String> result) {
        if (i == digits.length()) {
            result.add(current);
            return;
        }
        for (char letter : LETTERS[digits.charAt(i) - '0'].toCharArray()) {
            backtrack(digits, i + 1, current + letter, result);
        }
    }
}`,
    },
    notes: [
      'The keypad table: a dict, an object literal, a PHP array with string keys, and in Java a plain array indexed by the digit (`digits.charAt(i) - \'0\'` turns the character `\'7\'` into the number 7).',
      'JS object keys are always strings, so `{ 2: \'abc\' }` and `letters[\'2\']` match. PHP turns the key `\'2\'` into the integer `2`, and `$letters[\'2\']` still finds it.',
      'Here `current` is a string passed by value, so there is nothing to undo after the call. Compare with the list `path` in the other problems.',
    ],
  },

  'n-queens': {
    problem: 'Place `n` queens on an `n × n` chessboard so that no two attack each other (no shared row, column or diagonal). Return every distinct board, each as a list of strings where `Q` is a queen and `.` is empty.',
    example: { input: 'n = 4', output: '[[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]' },
    idea: 'Place one queen per row, row by row. Keep sets of used columns and used diagonals: on one diagonal `r - c` is the same, on the other `r + c` is the same. In each row try every free column, place, recurse to the next row, then remove the queen. Reaching row `n` means a full board.',
    complexity: { time: 'O(n!)', space: 'O(n²) for the board' },
    code: {
      python: `def solve_n_queens(n: int) -> list[list[str]]:
    result = []
    board = [["."] * n for _ in range(n)]
    cols, diag1, diag2 = set(), set(), set()

    def backtrack(r: int) -> None:
        if r == n:
            result.append(["".join(row) for row in board])
            return
        for c in range(n):
            if c in cols or (r - c) in diag1 or (r + c) in diag2:
                continue
            cols.add(c)
            diag1.add(r - c)
            diag2.add(r + c)
            board[r][c] = "Q"
            backtrack(r + 1)
            board[r][c] = "."
            cols.remove(c)
            diag1.remove(r - c)
            diag2.remove(r + c)

    backtrack(0)
    return result`,
      javascript: `function solveNQueens(n) {
    const result = [];
    const board = Array.from({ length: n }, () => new Array(n).fill('.'));
    const cols = new Set();
    const diag1 = new Set();
    const diag2 = new Set();

    function backtrack(r) {
        if (r === n) {
            result.push(board.map((row) => row.join('')));
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) {
                continue;
            }
            cols.add(c);
            diag1.add(r - c);
            diag2.add(r + c);
            board[r][c] = 'Q';
            backtrack(r + 1);
            board[r][c] = '.';
            cols.delete(c);
            diag1.delete(r - c);
            diag2.delete(r + c);
        }
    }

    backtrack(0);
    return result;
}`,
      php: `function solveNQueens(int $n): array
{
    $result = [];
    $board = array_fill(0, $n, str_repeat('.', $n));
    $cols = [];
    $diag1 = [];
    $diag2 = [];

    $backtrack = function (int $r) use (&$backtrack, &$result, &$board, &$cols, &$diag1, &$diag2, $n): void {
        if ($r === $n) {
            $result[] = $board;
            return;
        }
        for ($c = 0; $c < $n; $c++) {
            if (isset($cols[$c]) || isset($diag1[$r - $c]) || isset($diag2[$r + $c])) {
                continue;
            }
            $cols[$c] = $diag1[$r - $c] = $diag2[$r + $c] = true;
            $board[$r][$c] = 'Q';
            $backtrack($r + 1);
            $board[$r][$c] = '.';
            unset($cols[$c], $diag1[$r - $c], $diag2[$r + $c]);
        }
    };

    $backtrack(0);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        char[][] board = new char[n][n];
        for (char[] row : board) {
            Arrays.fill(row, '.');
        }
        backtrack(0, n, board, new HashSet<>(), new HashSet<>(), new HashSet<>(), result);
        return result;
    }

    private void backtrack(int r, int n, char[][] board, Set<Integer> cols, Set<Integer> diag1, Set<Integer> diag2,
                           List<List<String>> result) {
        if (r == n) {
            List<String> rows = new ArrayList<>();
            for (char[] row : board) {
                rows.add(new String(row));
            }
            result.add(rows);
            return;
        }
        for (int c = 0; c < n; c++) {
            if (cols.contains(c) || diag1.contains(r - c) || diag2.contains(r + c)) {
                continue;
            }
            cols.add(c);
            diag1.add(r - c);
            diag2.add(r + c);
            board[r][c] = 'Q';
            backtrack(r + 1, n, board, cols, diag1, diag2, result);
            board[r][c] = '.';
            cols.remove(c);
            diag1.remove(r - c);
            diag2.remove(r + c);
        }
    }
}`,
    },
    notes: [
      'A grid of dots: Python `[["."] * n for _ in range(n)]` (not `[["."] * n] * n`, which would repeat the same row object n times). JS `Array.from({ length: n }, () => ...)` for the same reason. PHP strings can be changed by index (`$board[$r][$c] = \'Q\'`), so PHP keeps each row as a string. Java fills a `char[][]` with `Arrays.fill`.',
      'Rows back to strings: Python `"".join(row)`, JS `row.join(\'\')`, Java `new String(row)`. PHP rows are already strings.',
      'PHP chained assignment `$a = $b = $c = true` sets all three; `unset` takes several items at once.',
      'Diagonals: every cell on a "\\" diagonal has the same `r - c`, every cell on a "/" diagonal the same `r + c`. That turns "attacked?" into three set lookups.',
    ],
  },
}
