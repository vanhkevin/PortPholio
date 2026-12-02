import type { CodeReading } from './types'

export const DP_2D: Record<string, CodeReading> = {
  'unique-paths': {
    problem: 'A robot stands in the top-left cell of an `m × n` grid and must reach the bottom-right cell. It can only move right or down. Count the different paths.',
    example: { input: 'm = 3, n = 7', output: '28' },
    idea: 'The number of paths to a cell = paths to the cell above + paths to the cell on the left. The top row and left column have exactly 1 path each. Fill the grid row by row; only one row needs to be kept, because "above" is the old value in the same slot.',
    complexity: { time: 'O(m × n)', space: 'O(n)' },
    code: {
      python: `def unique_paths(m: int, n: int) -> int:
    row = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            row[c] += row[c - 1]
    return row[n - 1]`,
      javascript: `function uniquePaths(m, n) {
    const row = new Array(n).fill(1);
    for (let r = 1; r < m; r++) {
        for (let c = 1; c < n; c++) {
            row[c] += row[c - 1];
        }
    }
    return row[n - 1];
}`,
      php: `function uniquePaths(int $m, int $n): int
{
    $row = array_fill(0, $n, 1);
    for ($r = 1; $r < $m; $r++) {
        for ($c = 1; $c < $n; $c++) {
            $row[$c] += $row[$c - 1];
        }
    }
    return $row[$n - 1];
}`,
      java: `import java.util.*;

class Solution {
    public int uniquePaths(int m, int n) {
        int[] row = new int[n];
        Arrays.fill(row, 1);
        for (int r = 1; r < m; r++) {
            for (int c = 1; c < n; c++) {
                row[c] += row[c - 1];
            }
        }
        return row[n - 1];
    }
}`,
    },
    notes: [
      '`row[c] += row[c - 1]`: before the update, `row[c]` still holds the value from the row above; `row[c - 1]` was already updated, so it is the cell on the left. One line does "above + left".',
      'Python `for _ in range(1, m)` runs `m - 1` times without naming the counter; the other languages name it `r` even though it is unused.',
      'There is also a maths formula: choose which `m - 1` of the `m + n - 2` moves go down, `C(m + n - 2, m - 1)`. Python has it built in as `math.comb`.',
    ],
  },

  'longest-common-subsequence': {
    problem: 'Return the length of the longest subsequence that two strings `text1` and `text2` have in common. A subsequence keeps the letter order but may skip letters.',
    example: { input: 'text1 = "abcde", text2 = "ace"', output: '3', why: '"ace".' },
    idea: 'A table `lcs[i][j]` = answer for the first `i` letters of `text1` and the first `j` letters of `text2`. If the last letters match, `lcs[i][j] = lcs[i - 1][j - 1] + 1`. If not, drop the last letter of one string or the other and keep the better: `max(lcs[i - 1][j], lcs[i][j - 1])`. Row 0 and column 0 (an empty string) are all `0`.',
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    code: {
      python: `def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    lcs = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                lcs[i][j] = lcs[i - 1][j - 1] + 1
            else:
                lcs[i][j] = max(lcs[i - 1][j], lcs[i][j - 1])
    return lcs[m][n]`,
      javascript: `function longestCommonSubsequence(text1, text2) {
    const m = text1.length;
    const n = text2.length;
    const lcs = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                lcs[i][j] = lcs[i - 1][j - 1] + 1;
            } else {
                lcs[i][j] = Math.max(lcs[i - 1][j], lcs[i][j - 1]);
            }
        }
    }
    return lcs[m][n];
}`,
      php: `function longestCommonSubsequence(string $text1, string $text2): int
{
    $m = strlen($text1);
    $n = strlen($text2);
    $lcs = array_fill(0, $m + 1, array_fill(0, $n + 1, 0));
    for ($i = 1; $i <= $m; $i++) {
        for ($j = 1; $j <= $n; $j++) {
            if ($text1[$i - 1] === $text2[$j - 1]) {
                $lcs[$i][$j] = $lcs[$i - 1][$j - 1] + 1;
            } else {
                $lcs[$i][$j] = max($lcs[$i - 1][$j], $lcs[$i][$j - 1]);
            }
        }
    }
    return $lcs[$m][$n];
}`,
      java: `class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length();
        int n = text2.length();
        int[][] lcs = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    lcs[i][j] = lcs[i - 1][j - 1] + 1;
                } else {
                    lcs[i][j] = Math.max(lcs[i - 1][j], lcs[i][j - 1]);
                }
            }
        }
        return lcs[m][n];
    }
}`,
    },
    notes: [
      'A 2-D table of zeros: Java `new int[m + 1][n + 1]` (zeros by default), PHP `array_fill` inside `array_fill` (rows are copied, so safe), Python a comprehension, JS `Array.from` with a function. Python `[[0] * (n + 1)] * (m + 1)` and JS `new Array(m + 1).fill(row)` would share one row object.',
      'The table is one bigger than each string so that index `0` means "empty prefix". That is why letters are read at `i - 1` and `j - 1`.',
      'This "two strings, table of prefixes" shape is reused by Edit Distance, Distinct Subsequences, Interleaving String and Regular Expression Matching.',
    ],
  },

  'best-time-to-buy-and-sell-stock-with-cooldown': {
    problem: '`prices[i]` is a stock\'s price on day `i`. You may buy and sell many times, but you hold at most one share, and after a sale you must rest one day before buying again. Return the maximum profit.',
    example: { input: 'prices = [1,2,3,0,2]', output: '3', why: 'Buy at 1, sell at 3, rest, buy at 0, sell at 2.' },
    idea: 'Each day you are in one of three states. `hold`: you own a share. `sold`: you sold today (so tomorrow you must rest). `rest`: you own nothing and are free to buy. From yesterday\'s states: `hold = max(hold, rest - price)`, `sold = hold + price`, `rest = max(rest, sold)`. At the end you should not own a share: the answer is `max(sold, rest)`.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def max_profit(prices: list[int]) -> int:
    hold, sold, rest = -prices[0], 0, 0
    for price in prices:
        hold, sold, rest = max(hold, rest - price), hold + price, max(rest, sold)
    return max(sold, rest)`,
      javascript: `function maxProfit(prices) {
    let hold = -prices[0];
    let sold = 0;
    let rest = 0;
    for (const price of prices) {
        [hold, sold, rest] = [Math.max(hold, rest - price), hold + price, Math.max(rest, sold)];
    }
    return Math.max(sold, rest);
}`,
      php: `function maxProfit(array $prices): int
{
    $hold = -$prices[0];
    $sold = 0;
    $rest = 0;
    foreach ($prices as $price) {
        [$hold, $sold, $rest] = [max($hold, $rest - $price), $hold + $price, max($rest, $sold)];
    }
    return max($sold, $rest);
}`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        int hold = -prices[0];
        int sold = 0;
        int rest = 0;
        for (int price : prices) {
            int newHold = Math.max(hold, rest - price);
            int newSold = hold + price;
            int newRest = Math.max(rest, sold);
            hold = newHold;
            sold = newSold;
            rest = newRest;
        }
        return Math.max(sold, rest);
    }
}`,
    },
    notes: [
      'All three new values come from yesterday\'s values. Python, JS and PHP compute the whole right side first, then assign. Java needs three temporary variables.',
      'The cooldown is in `hold = max(hold, rest - price)`: you can only buy from `rest`, never straight from `sold`.',
      'A small "state machine" like this is how most stock problems are solved: name the states, then write one line per state.',
    ],
  },

  'coin-change-ii': {
    problem: 'You get coin values `coins` (unlimited coins of each) and an `amount`. Return how many different combinations of coins make that amount. Order does not matter: 1+2 and 2+1 are the same combination.',
    example: { input: 'amount = 5, coins = [1,2,5]', output: '4', why: '5, 2+2+1, 2+1+1+1, 1+1+1+1+1.' },
    idea: '`ways[a]` = combinations that make amount `a`, with `ways[0] = 1`. Add the coins one type at a time: for each coin `c`, every amount `a >= c` gains `ways[a - c]` new combinations that end with `c`. Looping over coins on the outside is what stops 1+2 and 2+1 being counted twice.',
    complexity: { time: 'O(amount × coins)', space: 'O(amount)' },
    code: {
      python: `def change(amount: int, coins: list[int]) -> int:
    ways = [0] * (amount + 1)
    ways[0] = 1
    for c in coins:
        for a in range(c, amount + 1):
            ways[a] += ways[a - c]
    return ways[amount]`,
      javascript: `function change(amount, coins) {
    const ways = new Array(amount + 1).fill(0);
    ways[0] = 1;
    for (const c of coins) {
        for (let a = c; a <= amount; a++) {
            ways[a] += ways[a - c];
        }
    }
    return ways[amount];
}`,
      php: `function change(int $amount, array $coins): int
{
    $ways = array_fill(0, $amount + 1, 0);
    $ways[0] = 1;
    foreach ($coins as $c) {
        for ($a = $c; $a <= $amount; $a++) {
            $ways[$a] += $ways[$a - $c];
        }
    }
    return $ways[$amount];
}`,
      java: `class Solution {
    public int change(int amount, int[] coins) {
        int[] ways = new int[amount + 1];
        ways[0] = 1;
        for (int c : coins) {
            for (int a = c; a <= amount; a++) {
                ways[a] += ways[a - c];
            }
        }
        return ways[amount];
    }
}`,
    },
    notes: [
      'Swap the two loops (amounts outside, coins inside) and you count orders instead: 1+2 and 2+1 become two ways. That is a different problem (Combination Sum IV).',
      'Here the inner loop goes upwards, so the same coin can be used again; Partition Equal Subset Sum goes downwards to use each number once.',
      'Python `range(c, amount + 1)` starts at `c` directly, which removes the `if c <= a` check that Coin Change needed.',
    ],
  },

  'target-sum': {
    problem: 'You get numbers `nums` and a `target`. Put a `+` or `-` in front of every number. Count how many sign choices make the expression equal `target`.',
    example: { input: 'nums = [1,1,1,1,1], target = 3', output: '5', why: 'Exactly one number gets a minus, and there are 5 choices for which one.' },
    idea: 'Keep a map "sum so far → number of ways to reach it", starting with `{0: 1}`. For each number `x`, every sum `s` with `count` ways moves to `s + x` and to `s - x`, both gaining `count` ways. After the last number, look up `target`.',
    complexity: { time: 'O(n × number of different sums)', space: 'O(number of different sums)' },
    code: {
      python: `from collections import defaultdict


def find_target_sum_ways(nums: list[int], target: int) -> int:
    counts = {0: 1}
    for x in nums:
        next_counts = defaultdict(int)
        for s, count in counts.items():
            next_counts[s + x] += count
            next_counts[s - x] += count
        counts = next_counts
    return counts.get(target, 0)`,
      javascript: `function findTargetSumWays(nums, target) {
    let counts = new Map([[0, 1]]);
    for (const x of nums) {
        const nextCounts = new Map();
        for (const [s, count] of counts) {
            nextCounts.set(s + x, (nextCounts.get(s + x) ?? 0) + count);
            nextCounts.set(s - x, (nextCounts.get(s - x) ?? 0) + count);
        }
        counts = nextCounts;
    }
    return counts.get(target) ?? 0;
}`,
      php: `function findTargetSumWays(array $nums, int $target): int
{
    $counts = [0 => 1];
    foreach ($nums as $x) {
        $nextCounts = [];
        foreach ($counts as $s => $count) {
            $nextCounts[$s + $x] = ($nextCounts[$s + $x] ?? 0) + $count;
            $nextCounts[$s - $x] = ($nextCounts[$s - $x] ?? 0) + $count;
        }
        $counts = $nextCounts;
    }
    return $counts[$target] ?? 0;
}`,
      java: `import java.util.*;

class Solution {
    public int findTargetSumWays(int[] nums, int target) {
        Map<Integer, Integer> counts = new HashMap<>();
        counts.put(0, 1);
        for (int x : nums) {
            Map<Integer, Integer> nextCounts = new HashMap<>();
            for (Map.Entry<Integer, Integer> e : counts.entrySet()) {
                int s = e.getKey();
                int count = e.getValue();
                nextCounts.merge(s + x, count, Integer::sum);
                nextCounts.merge(s - x, count, Integer::sum);
            }
            counts = nextCounts;
        }
        return counts.getOrDefault(target, 0);
    }
}`,
    },
    notes: [
      '"Add to a counter, starting from 0": Python `defaultdict(int)` then `+=`, JS `(map.get(k) ?? 0) + count`, PHP `($arr[$k] ?? 0) + $count`, Java `merge(k, count, Integer::sum)`.',
      'Looping over key and value together: Python `.items()`, JS `for (const [s, count] of map)`, PHP `foreach ($counts as $s => $count)`, Java `entrySet()` with `getKey()` / `getValue()`.',
      'PHP arrays accept negative int keys like `-3` without trouble, so a plain array works as the map.',
      'A map instead of an array because sums can be negative. With an array you would shift every index by the total sum.',
    ],
  },

  'interleaving-string': {
    problem: 'Return `true` if `s3` can be formed by interleaving `s1` and `s2`: taking all letters of both strings, keeping each string\'s own letter order, and mixing them.',
    example: { input: 's1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"', output: 'true' },
    idea: '`can[i][j]` = the first `i` letters of `s1` and the first `j` letters of `s2` can form the first `i + j` letters of `s3`. You get there either by taking letter `i` of `s1` last (needs `can[i - 1][j]` and a matching letter) or letter `j` of `s2` last (needs `can[i][j - 1]`). If the lengths do not add up, the answer is `false` at once.',
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    code: {
      python: `def is_interleave(s1: str, s2: str, s3: str) -> bool:
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    can = [[False] * (n + 1) for _ in range(m + 1)]
    can[0][0] = True
    for i in range(m + 1):
        for j in range(n + 1):
            if i > 0 and can[i - 1][j] and s1[i - 1] == s3[i + j - 1]:
                can[i][j] = True
            if j > 0 and can[i][j - 1] and s2[j - 1] == s3[i + j - 1]:
                can[i][j] = True
    return can[m][n]`,
      javascript: `function isInterleave(s1, s2, s3) {
    const m = s1.length;
    const n = s2.length;
    if (m + n !== s3.length) {
        return false;
    }
    const can = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
    can[0][0] = true;
    for (let i = 0; i <= m; i++) {
        for (let j = 0; j <= n; j++) {
            if (i > 0 && can[i - 1][j] && s1[i - 1] === s3[i + j - 1]) {
                can[i][j] = true;
            }
            if (j > 0 && can[i][j - 1] && s2[j - 1] === s3[i + j - 1]) {
                can[i][j] = true;
            }
        }
    }
    return can[m][n];
}`,
      php: `function isInterleave(string $s1, string $s2, string $s3): bool
{
    $m = strlen($s1);
    $n = strlen($s2);
    if ($m + $n !== strlen($s3)) {
        return false;
    }
    $can = array_fill(0, $m + 1, array_fill(0, $n + 1, false));
    $can[0][0] = true;
    for ($i = 0; $i <= $m; $i++) {
        for ($j = 0; $j <= $n; $j++) {
            if ($i > 0 && $can[$i - 1][$j] && $s1[$i - 1] === $s3[$i + $j - 1]) {
                $can[$i][$j] = true;
            }
            if ($j > 0 && $can[$i][$j - 1] && $s2[$j - 1] === $s3[$i + $j - 1]) {
                $can[$i][$j] = true;
            }
        }
    }
    return $can[$m][$n];
}`,
      java: `class Solution {
    public boolean isInterleave(String s1, String s2, String s3) {
        int m = s1.length();
        int n = s2.length();
        if (m + n != s3.length()) {
            return false;
        }
        boolean[][] can = new boolean[m + 1][n + 1];
        can[0][0] = true;
        for (int i = 0; i <= m; i++) {
            for (int j = 0; j <= n; j++) {
                if (i > 0 && can[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1)) {
                    can[i][j] = true;
                }
                if (j > 0 && can[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1)) {
                    can[i][j] = true;
                }
            }
        }
        return can[m][n];
    }
}`,
    },
    notes: [
      'The loops start at `0`, not `1`: row 0 and column 0 (using only one of the strings) must be filled too. The `i > 0` / `j > 0` checks protect the index `- 1`.',
      'Without the length check, a too-long `s3` could still end with `can[m][n] = true`, and `s3[i + j - 1]` could read past the end of a too-short `s3`.',
      'Two separate `if` blocks, not `if / else`: either way of arriving is enough, and both are checked.',
    ],
  },

  'longest-increasing-path-in-a-matrix': {
    problem: 'You get a grid of integers. From a cell you can move up, down, left or right to a cell with a strictly bigger value. Return the length of the longest such path (counted in cells).',
    example: { input: 'matrix = [[9,9,4],[6,6,8],[2,1,1]]', output: '4', why: '1 → 2 → 6 → 9.' },
    idea: 'DFS with memory. `longest(r, c)` = 1 + the best `longest` of any bigger neighbour. Because values strictly increase along a path, there are no cycles, so each cell\'s answer never changes: save it in `memo` and reuse it. Try every cell as a start.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols)' },
    code: {
      python: `def longest_increasing_path(matrix: list[list[int]]) -> int:
    rows, cols = len(matrix), len(matrix[0])
    memo = [[0] * cols for _ in range(rows)]

    def longest(r: int, c: int) -> int:
        if memo[r][c] > 0:
            return memo[r][c]
        best = 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:
                best = max(best, 1 + longest(nr, nc))
        memo[r][c] = best
        return best

    return max(longest(r, c) for r in range(rows) for c in range(cols))`,
      javascript: `function longestIncreasingPath(matrix) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    const memo = Array.from({ length: rows }, () => new Array(cols).fill(0));

    function longest(r, c) {
        if (memo[r][c] > 0) {
            return memo[r][c];
        }
        let best = 1;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && matrix[nr][nc] > matrix[r][c]) {
                best = Math.max(best, 1 + longest(nr, nc));
            }
        }
        memo[r][c] = best;
        return best;
    }

    let answer = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            answer = Math.max(answer, longest(r, c));
        }
    }
    return answer;
}`,
      php: `function longestIncreasingPath(array $matrix): int
{
    $rows = count($matrix);
    $cols = count($matrix[0]);
    $memo = array_fill(0, $rows, array_fill(0, $cols, 0));

    $longest = function (int $r, int $c) use (&$longest, &$memo, $matrix, $rows, $cols): int {
        if ($memo[$r][$c] > 0) {
            return $memo[$r][$c];
        }
        $best = 1;
        foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$dr, $dc]) {
            $nr = $r + $dr;
            $nc = $c + $dc;
            if ($nr >= 0 && $nr < $rows && $nc >= 0 && $nc < $cols && $matrix[$nr][$nc] > $matrix[$r][$c]) {
                $best = max($best, 1 + $longest($nr, $nc));
            }
        }
        $memo[$r][$c] = $best;
        return $best;
    };

    $answer = 0;
    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            $answer = max($answer, $longest($r, $c));
        }
    }
    return $answer;
}`,
      java: `class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    private int[][] matrix;
    private int[][] memo;

    public int longestIncreasingPath(int[][] matrix) {
        this.matrix = matrix;
        memo = new int[matrix.length][matrix[0].length];
        int answer = 0;
        for (int r = 0; r < matrix.length; r++) {
            for (int c = 0; c < matrix[0].length; c++) {
                answer = Math.max(answer, longest(r, c));
            }
        }
        return answer;
    }

    private int longest(int r, int c) {
        if (memo[r][c] > 0) {
            return memo[r][c];
        }
        int best = 1;
        for (int[] d : DIRS) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr >= 0 && nr < matrix.length && nc >= 0 && nc < matrix[0].length && matrix[nr][nc] > matrix[r][c]) {
                best = Math.max(best, 1 + longest(nr, nc));
            }
        }
        memo[r][c] = best;
        return best;
    }
}`,
    },
    notes: [
      '`0` in `memo` means "not computed yet", which is safe because every real answer is at least 1.',
      'No `visited` set is needed: a path can never come back to a cell, because the values must keep growing.',
      'Python could replace `memo` with `@functools.cache` on `longest`; the explicit grid keeps all four languages the same.',
      'Python `max(longest(r, c) for r in ... for c in ...)` loops over every cell in one expression; the other languages write the two loops.',
    ],
  },

  'distinct-subsequences': {
    problem: 'Count how many different ways the string `t` appears as a subsequence of the string `s` (keep the order, skip any letters). Ways count as different when they use different positions of `s`.',
    example: { input: 's = "rabbbit", t = "rabbit"', output: '3', why: 'Any two of the three b\'s can be used.' },
    idea: '`ways[i][j]` = ways to form the first `j` letters of `t` from the first `i` letters of `s`. Forming an empty `t` has 1 way. For letter `i` of `s` you can always skip it (`ways[i - 1][j]`), and if it equals letter `j` of `t` you can also use it (`ways[i - 1][j - 1]`).',
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    code: {
      python: `def num_distinct(s: str, t: str) -> int:
    m, n = len(s), len(t)
    ways = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        ways[i][0] = 1
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            ways[i][j] = ways[i - 1][j]
            if s[i - 1] == t[j - 1]:
                ways[i][j] += ways[i - 1][j - 1]
    return ways[m][n]`,
      javascript: `function numDistinct(s, t) {
    const m = s.length;
    const n = t.length;
    const ways = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) {
        ways[i][0] = 1;
    }
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            ways[i][j] = ways[i - 1][j];
            if (s[i - 1] === t[j - 1]) {
                ways[i][j] += ways[i - 1][j - 1];
            }
        }
    }
    return ways[m][n];
}`,
      php: `function numDistinct(string $s, string $t): int
{
    $m = strlen($s);
    $n = strlen($t);
    $ways = array_fill(0, $m + 1, array_fill(0, $n + 1, 0));
    for ($i = 0; $i <= $m; $i++) {
        $ways[$i][0] = 1;
    }
    for ($i = 1; $i <= $m; $i++) {
        for ($j = 1; $j <= $n; $j++) {
            $ways[$i][$j] = $ways[$i - 1][$j];
            if ($s[$i - 1] === $t[$j - 1]) {
                $ways[$i][$j] += $ways[$i - 1][$j - 1];
            }
        }
    }
    return $ways[$m][$n];
}`,
      java: `class Solution {
    public int numDistinct(String s, String t) {
        int m = s.length();
        int n = t.length();
        int[][] ways = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            ways[i][0] = 1;
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                ways[i][j] = ways[i - 1][j];
                if (s.charAt(i - 1) == t.charAt(j - 1)) {
                    ways[i][j] += ways[i - 1][j - 1];
                }
            }
        }
        return ways[m][n];
    }
}`,
    },
    notes: [
      'Counts grow fast. Python ints never overflow and PHP ints are 64-bit. A Java `int` can wrap around in the middle cells, but the final answer is still right when it fits in an `int`: with only additions, wrapping is the same as working modulo 2³², and the true answer is below 2³¹.',
      'Column 0 is all `1` (one way to form the empty string: skip everything), while row 0 from column 1 on is `0` (an empty `s` cannot form a non-empty `t`).',
      'Compare with Longest Common Subsequence: same table, but here we add counts instead of taking a max.',
    ],
  },

  'edit-distance': {
    problem: 'Return the fewest operations to turn `word1` into `word2`. One operation inserts a letter, deletes a letter, or replaces a letter.',
    example: { input: 'word1 = "horse", word2 = "ros"', output: '3', why: 'horse → rorse (replace h) → rose (delete r) → ros (delete e).' },
    idea: '`dist[i][j]` = edits to turn the first `i` letters of `word1` into the first `j` letters of `word2`. Turning a prefix into an empty string costs its length (row 0 and column 0). If the last letters match, no edit is needed: `dist[i - 1][j - 1]`. Otherwise take 1 + the cheapest of delete (`dist[i - 1][j]`), insert (`dist[i][j - 1]`) and replace (`dist[i - 1][j - 1]`).',
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    code: {
      python: `def min_distance(word1: str, word2: str) -> int:
    m, n = len(word1), len(word2)
    dist = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dist[i][0] = i
    for j in range(n + 1):
        dist[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dist[i][j] = dist[i - 1][j - 1]
            else:
                dist[i][j] = 1 + min(dist[i - 1][j], dist[i][j - 1], dist[i - 1][j - 1])
    return dist[m][n]`,
      javascript: `function minDistance(word1, word2) {
    const m = word1.length;
    const n = word2.length;
    const dist = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) {
        dist[i][0] = i;
    }
    for (let j = 0; j <= n; j++) {
        dist[0][j] = j;
    }
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dist[i][j] = dist[i - 1][j - 1];
            } else {
                dist[i][j] = 1 + Math.min(dist[i - 1][j], dist[i][j - 1], dist[i - 1][j - 1]);
            }
        }
    }
    return dist[m][n];
}`,
      php: `function minDistance(string $word1, string $word2): int
{
    $m = strlen($word1);
    $n = strlen($word2);
    $dist = array_fill(0, $m + 1, array_fill(0, $n + 1, 0));
    for ($i = 0; $i <= $m; $i++) {
        $dist[$i][0] = $i;
    }
    for ($j = 0; $j <= $n; $j++) {
        $dist[0][$j] = $j;
    }
    for ($i = 1; $i <= $m; $i++) {
        for ($j = 1; $j <= $n; $j++) {
            if ($word1[$i - 1] === $word2[$j - 1]) {
                $dist[$i][$j] = $dist[$i - 1][$j - 1];
            } else {
                $dist[$i][$j] = 1 + min($dist[$i - 1][$j], $dist[$i][$j - 1], $dist[$i - 1][$j - 1]);
            }
        }
    }
    return $dist[$m][$n];
}`,
      java: `class Solution {
    public int minDistance(String word1, String word2) {
        int m = word1.length();
        int n = word2.length();
        int[][] dist = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) {
            dist[i][0] = i;
        }
        for (int j = 0; j <= n; j++) {
            dist[0][j] = j;
        }
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                    dist[i][j] = dist[i - 1][j - 1];
                } else {
                    dist[i][j] = 1 + Math.min(dist[i - 1][j], Math.min(dist[i][j - 1], dist[i - 1][j - 1]));
                }
            }
        }
        return dist[m][n];
    }
}`,
    },
    notes: [
      'Smallest of three: Python and PHP `min(a, b, c)`, JS `Math.min(a, b, c)`. Java `Math.min` takes two values, so it is nested.',
      'This is the Levenshtein distance, used in spell checkers ("did you mean ...?") and in diff tools.',
      'Each cell only needs the row above and the current row, so the memory can be cut to O(n) with two rows, a common follow-up question.',
    ],
  },

  'burst-balloons': {
    problem: 'Balloons in a row have numbers `nums`. Bursting balloon `i` earns `left × nums[i] × right`, where `left` and `right` are its current neighbours (a missing neighbour counts as `1`). After a burst, its neighbours become next to each other. Return the most coins you can collect by bursting all balloons.',
    example: { input: 'nums = [3,1,5,8]', output: '167', why: 'Burst 1, 5, 3, 8: 3×1×5 + 3×5×8 + 1×3×8 + 1×8×1 = 167.' },
    idea: 'Think about the last balloon to burst instead of the first. Add a `1` at both ends. `best[left][right]` = most coins from bursting every balloon strictly between `left` and `right`. If `k` is the last one burst there, its neighbours at that moment are exactly `left` and `right`, so it earns `vals[left] × vals[k] × vals[right]`, plus `best[left][k]` and `best[k][right]`, which are independent. Fill the table from short gaps to long ones.',
    complexity: { time: 'O(n³)', space: 'O(n²)' },
    code: {
      python: `def max_coins(nums: list[int]) -> int:
    vals = [1] + nums + [1]
    size = len(vals)
    best = [[0] * size for _ in range(size)]
    for gap in range(2, size):
        for left in range(size - gap):
            right = left + gap
            for k in range(left + 1, right):
                coins = vals[left] * vals[k] * vals[right] + best[left][k] + best[k][right]
                best[left][right] = max(best[left][right], coins)
    return best[0][size - 1]`,
      javascript: `function maxCoins(nums) {
    const vals = [1, ...nums, 1];
    const size = vals.length;
    const best = Array.from({ length: size }, () => new Array(size).fill(0));
    for (let gap = 2; gap < size; gap++) {
        for (let left = 0; left < size - gap; left++) {
            const right = left + gap;
            for (let k = left + 1; k < right; k++) {
                const coins = vals[left] * vals[k] * vals[right] + best[left][k] + best[k][right];
                best[left][right] = Math.max(best[left][right], coins);
            }
        }
    }
    return best[0][size - 1];
}`,
      php: `function maxCoins(array $nums): int
{
    $vals = [1, ...$nums, 1];
    $size = count($vals);
    $best = array_fill(0, $size, array_fill(0, $size, 0));
    for ($gap = 2; $gap < $size; $gap++) {
        for ($left = 0; $left < $size - $gap; $left++) {
            $right = $left + $gap;
            for ($k = $left + 1; $k < $right; $k++) {
                $coins = $vals[$left] * $vals[$k] * $vals[$right] + $best[$left][$k] + $best[$k][$right];
                $best[$left][$right] = max($best[$left][$right], $coins);
            }
        }
    }
    return $best[0][$size - 1];
}`,
      java: `class Solution {
    public int maxCoins(int[] nums) {
        int size = nums.length + 2;
        int[] vals = new int[size];
        vals[0] = 1;
        vals[size - 1] = 1;
        for (int i = 0; i < nums.length; i++) {
            vals[i + 1] = nums[i];
        }
        int[][] best = new int[size][size];
        for (int gap = 2; gap < size; gap++) {
            for (int left = 0; left < size - gap; left++) {
                int right = left + gap;
                for (int k = left + 1; k < right; k++) {
                    int coins = vals[left] * vals[k] * vals[right] + best[left][k] + best[k][right];
                    best[left][right] = Math.max(best[left][right], coins);
                }
            }
        }
        return best[0][size - 1];
    }
}`,
    },
    notes: [
      'Adding items at both ends: Python `[1] + nums + [1]`, JS `[1, ...nums, 1]`, PHP `[1, ...$nums, 1]` (spread works in PHP 7.4+). Java arrays have a fixed size, so it copies into a new, bigger array.',
      'Filling by `gap` (distance between `left` and `right`) makes sure `best[left][k]` and `best[k][right]`, which have smaller gaps, are ready before they are used.',
      '"Choose the last action, not the first" is the trick: choosing the first burst would change the neighbours of everything else.',
    ],
  },

  'regular-expression-matching': {
    problem: 'Return `true` if the pattern `p` matches the whole string `s`. In the pattern, `.` matches any single letter and `*` means "zero or more of the item just before it".',
    example: { input: 's = "aab", p = "c*a*b"', output: 'true', why: '`c*` matches nothing, `a*` matches "aa", `b` matches "b".' },
    idea: '`match[i][j]` = `s` from index `i` matches `p` from index `j`. Fill from the end backwards. `first` = there is a letter left and `p[j]` equals it or is `.`. If the next pattern item is `*`, either skip `x*` entirely (`match[i][j + 2]`), or use it for one letter and stay on the same pattern item (`first and match[i + 1][j]`). Otherwise both move on one step: `first and match[i + 1][j + 1]`.',
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    code: {
      python: `def is_match(s: str, p: str) -> bool:
    m, n = len(s), len(p)
    match = [[False] * (n + 1) for _ in range(m + 1)]
    match[m][n] = True
    for i in range(m, -1, -1):
        for j in range(n - 1, -1, -1):
            first = i < m and p[j] in (s[i], ".")
            if j + 1 < n and p[j + 1] == "*":
                match[i][j] = match[i][j + 2] or (first and match[i + 1][j])
            else:
                match[i][j] = first and match[i + 1][j + 1]
    return match[0][0]`,
      javascript: `function isMatch(s, p) {
    const m = s.length;
    const n = p.length;
    const match = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
    match[m][n] = true;
    for (let i = m; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            const first = i < m && (p[j] === s[i] || p[j] === '.');
            if (j + 1 < n && p[j + 1] === '*') {
                match[i][j] = match[i][j + 2] || (first && match[i + 1][j]);
            } else {
                match[i][j] = first && match[i + 1][j + 1];
            }
        }
    }
    return match[0][0];
}`,
      php: `function isMatch(string $s, string $p): bool
{
    $m = strlen($s);
    $n = strlen($p);
    $match = array_fill(0, $m + 1, array_fill(0, $n + 1, false));
    $match[$m][$n] = true;
    for ($i = $m; $i >= 0; $i--) {
        for ($j = $n - 1; $j >= 0; $j--) {
            $first = $i < $m && ($p[$j] === $s[$i] || $p[$j] === '.');
            if ($j + 1 < $n && $p[$j + 1] === '*') {
                $match[$i][$j] = $match[$i][$j + 2] || ($first && $match[$i + 1][$j]);
            } else {
                $match[$i][$j] = $first && $match[$i + 1][$j + 1];
            }
        }
    }
    return $match[0][0];
}`,
      java: `class Solution {
    public boolean isMatch(String s, String p) {
        int m = s.length();
        int n = p.length();
        boolean[][] match = new boolean[m + 1][n + 1];
        match[m][n] = true;
        for (int i = m; i >= 0; i--) {
            for (int j = n - 1; j >= 0; j--) {
                boolean first = i < m && (p.charAt(j) == s.charAt(i) || p.charAt(j) == '.');
                if (j + 1 < n && p.charAt(j + 1) == '*') {
                    match[i][j] = match[i][j + 2] || (first && match[i + 1][j]);
                } else {
                    match[i][j] = first && match[i + 1][j + 1];
                }
            }
        }
        return match[0][0];
    }
}`,
    },
    notes: [
      '`i < m` comes first in `first`, so `s[i]` is never read past the end. Short-circuit `and` / `&&` makes that safe in all four languages.',
      'Python `p[j] in (s[i], ".")` asks "is it one of these?"; the others write two comparisons with `||`.',
      '`i` starts at `m` (an empty rest of `s`) because a pattern like `a*` can still match nothing.',
      'In Python and JS, `a and b` / `a && b` returns one of the values, not always a boolean. Here every value is already `True` / `False`, so the table stays boolean; PHP and Java `&&` always give a boolean.',
    ],
  },
}
