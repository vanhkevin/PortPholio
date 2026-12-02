import type { CodeReading } from './types'

export const DP_1D: Record<string, CodeReading> = {
  'climbing-stairs': {
    problem: 'A staircase has `n` steps. Each move you climb either 1 or 2 steps. In how many different ways can you reach the top?',
    example: { input: 'n = 3', output: '3', why: '1+1+1, 1+2 and 2+1.' },
    idea: 'The last move onto step `i` came from step `i - 1` or step `i - 2`, so `ways(i) = ways(i - 1) + ways(i - 2)`: the Fibonacci numbers. Only the last two values are needed, so keep two variables and slide them forward.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def climb_stairs(n: int) -> int:
    prev, curr = 1, 1
    for _ in range(n - 1):
        prev, curr = curr, prev + curr
    return curr`,
      javascript: `function climbStairs(n) {
    let prev = 1;
    let curr = 1;
    for (let i = 0; i < n - 1; i++) {
        [prev, curr] = [curr, prev + curr];
    }
    return curr;
}`,
      php: `function climbStairs(int $n): int
{
    $prev = 1;
    $curr = 1;
    for ($i = 0; $i < $n - 1; $i++) {
        [$prev, $curr] = [$curr, $prev + $curr];
    }
    return $curr;
}`,
      java: `class Solution {
    public int climbStairs(int n) {
        int prev = 1;
        int curr = 1;
        for (int i = 0; i < n - 1; i++) {
            int next = prev + curr;
            prev = curr;
            curr = next;
        }
        return curr;
    }
}`,
    },
    notes: [
      'Updating two variables at once: Python `prev, curr = curr, prev + curr`, JS `[prev, curr] = [curr, prev + curr]`, PHP `[$prev, $curr] = [$curr, $prev + $curr]`. The right side is fully computed first. Java has no such syntax, so it uses a temporary `next`.',
      'This is the whole DP pattern in small: a rule that builds each answer from smaller answers, then keeping only what the rule needs.',
      'Plain recursion `ways(n - 1) + ways(n - 2)` without saving results repeats the same work and takes O(2ⁿ) time.',
    ],
  },

  'min-cost-climbing-stairs': {
    problem: 'You get `cost`, where `cost[i]` is the price of stepping on step `i`. After paying, you climb 1 or 2 steps. You may start on step `0` or step `1`. Return the cheapest price to reach the top, which is just past the last step.',
    example: { input: 'cost = [10,15,20]', output: '15', why: 'Start on step 1, pay 15, climb 2 steps to the top.' },
    idea: 'Let `best(i)` be the cheapest price to stand on position `i`. Standing on `0` or `1` is free. To stand on `i` you came from `i - 1` (paying its cost) or from `i - 2` (paying its cost): take the cheaper. The top is position `n`. Two variables are enough.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def min_cost_climbing_stairs(cost: list[int]) -> int:
    prev, curr = 0, 0
    for i in range(2, len(cost) + 1):
        prev, curr = curr, min(curr + cost[i - 1], prev + cost[i - 2])
    return curr`,
      javascript: `function minCostClimbingStairs(cost) {
    let prev = 0;
    let curr = 0;
    for (let i = 2; i <= cost.length; i++) {
        [prev, curr] = [curr, Math.min(curr + cost[i - 1], prev + cost[i - 2])];
    }
    return curr;
}`,
      php: `function minCostClimbingStairs(array $cost): int
{
    $prev = 0;
    $curr = 0;
    for ($i = 2; $i <= count($cost); $i++) {
        [$prev, $curr] = [$curr, min($curr + $cost[$i - 1], $prev + $cost[$i - 2])];
    }
    return $curr;
}`,
      java: `class Solution {
    public int minCostClimbingStairs(int[] cost) {
        int prev = 0;
        int curr = 0;
        for (int i = 2; i <= cost.length; i++) {
            int next = Math.min(curr + cost[i - 1], prev + cost[i - 2]);
            prev = curr;
            curr = next;
        }
        return curr;
    }
}`,
    },
    notes: [
      'Python `range(2, len(cost) + 1)` stops before the end value, so `+ 1` is needed to include `len(cost)`. The other loops say `<=` directly.',
      'The smaller of two numbers: Python and PHP `min`, JS and Java `Math.min`.',
      'PHP `count($cost)` in the loop condition runs every round; that is fine for arrays (PHP stores the size), but some people save it in a variable first.',
    ],
  },

  'house-robber': {
    problem: 'Houses stand in a row and `nums[i]` is the money in house `i`. You cannot rob two neighbouring houses. Return the most money you can rob.',
    example: { input: 'nums = [2,7,9,3,1]', output: '12', why: 'Rob houses 0, 2 and 4: 2 + 9 + 1.' },
    idea: 'At each house you choose: skip it (keep the best so far), or rob it (its money plus the best up to two houses back). `best(i) = max(best(i - 1), best(i - 2) + nums[i])`. Again two variables are enough.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def rob(nums: list[int]) -> int:
    prev, curr = 0, 0
    for money in nums:
        prev, curr = curr, max(curr, prev + money)
    return curr`,
      javascript: `function rob(nums) {
    let prev = 0;
    let curr = 0;
    for (const money of nums) {
        [prev, curr] = [curr, Math.max(curr, prev + money)];
    }
    return curr;
}`,
      php: `function rob(array $nums): int
{
    $prev = 0;
    $curr = 0;
    foreach ($nums as $money) {
        [$prev, $curr] = [$curr, max($curr, $prev + $money)];
    }
    return $curr;
}`,
      java: `class Solution {
    public int rob(int[] nums) {
        int prev = 0;
        int curr = 0;
        for (int money : nums) {
            int next = Math.max(curr, prev + money);
            prev = curr;
            curr = next;
        }
        return curr;
    }
}`,
    },
    notes: [
      '`prev` = best up to two houses back, `curr` = best up to the previous house. Naming the two slots clearly is most of the work in these problems.',
      'Looping over values without an index: Python `for money in nums`, JS `for (const money of nums)`, PHP `foreach ($nums as $money)`, Java `for (int money : nums)`.',
      'JS has two loops that look alike: `for...of` gives the values, `for...in` gives the indexes as strings. Use `of` for arrays.',
    ],
  },

  'house-robber-ii': {
    problem: 'Same as House Robber, but the houses stand in a circle: the first and the last house are neighbours. Return the most money you can rob without robbing two neighbours.',
    example: { input: 'nums = [2,3,2]', output: '3', why: 'Houses 0 and 2 are neighbours, so the best is house 1 alone.' },
    idea: 'The first and last house can never both be robbed. So solve the straight-line House Robber twice: once without the last house, once without the first house, and take the bigger result. One house alone is a special case.',
    complexity: { time: 'O(n)', space: 'O(n) for the slices (O(1) with index ranges)' },
    code: {
      python: `def rob_line(nums: list[int]) -> int:
    prev, curr = 0, 0
    for money in nums:
        prev, curr = curr, max(curr, prev + money)
    return curr


def rob(nums: list[int]) -> int:
    if len(nums) == 1:
        return nums[0]
    return max(rob_line(nums[1:]), rob_line(nums[:-1]))`,
      javascript: `function robLine(nums) {
    let prev = 0;
    let curr = 0;
    for (const money of nums) {
        [prev, curr] = [curr, Math.max(curr, prev + money)];
    }
    return curr;
}

function rob(nums) {
    if (nums.length === 1) {
        return nums[0];
    }
    return Math.max(robLine(nums.slice(1)), robLine(nums.slice(0, -1)));
}`,
      php: `function robLine(array $nums): int
{
    $prev = 0;
    $curr = 0;
    foreach ($nums as $money) {
        [$prev, $curr] = [$curr, max($curr, $prev + $money)];
    }
    return $curr;
}

function rob(array $nums): int
{
    if (count($nums) === 1) {
        return $nums[0];
    }
    return max(robLine(array_slice($nums, 1)), robLine(array_slice($nums, 0, -1)));
}`,
      java: `import java.util.*;

class Solution {
    public int rob(int[] nums) {
        if (nums.length == 1) {
            return nums[0];
        }
        int n = nums.length;
        return Math.max(robLine(Arrays.copyOfRange(nums, 1, n)), robLine(Arrays.copyOfRange(nums, 0, n - 1)));
    }

    private int robLine(int[] nums) {
        int prev = 0;
        int curr = 0;
        for (int money : nums) {
            int next = Math.max(curr, prev + money);
            prev = curr;
            curr = next;
        }
        return curr;
    }
}`,
    },
    notes: [
      '"All but the first" and "all but the last": Python `nums[1:]` and `nums[:-1]`, JS `slice(1)` and `slice(0, -1)`, PHP `array_slice($nums, 1)` and `array_slice($nums, 0, -1)`. A negative end counts from the back in all three. Java has no negative indexes: `Arrays.copyOfRange(nums, from, to)` with `to` excluded.',
      'Each slice is a new copy (O(n) extra memory). Passing start and end indexes instead avoids the copies, at the cost of slightly busier code.',
      'Reusing the House Robber function as a helper is the whole trick: turn the new problem into the old one.',
    ],
  },

  'longest-palindromic-substring': {
    problem: 'Return the longest substring of `s` that reads the same forwards and backwards. If there are several of the same length, any one is fine.',
    example: { input: 's = "babad"', output: '"bab"', why: '"aba" is also correct.' },
    idea: 'Every palindrome has a centre: one letter (odd length) or the gap between two letters (even length). For each of these `2n - 1` centres, grow outwards while the two ends match, and remember the longest one found.',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    code: {
      python: `def longest_palindrome(s: str) -> str:
    start, length = 0, 0
    for center in range(len(s)):
        for left, right in ((center, center), (center, center + 1)):
            while left >= 0 and right < len(s) and s[left] == s[right]:
                left -= 1
                right += 1
            if right - left - 1 > length:
                start, length = left + 1, right - left - 1
    return s[start:start + length]`,
      javascript: `function longestPalindrome(s) {
    let start = 0;
    let length = 0;
    for (let center = 0; center < s.length; center++) {
        for (let [left, right] of [[center, center], [center, center + 1]]) {
            while (left >= 0 && right < s.length && s[left] === s[right]) {
                left--;
                right++;
            }
            if (right - left - 1 > length) {
                start = left + 1;
                length = right - left - 1;
            }
        }
    }
    return s.slice(start, start + length);
}`,
      php: `function longestPalindrome(string $s): string
{
    $start = 0;
    $length = 0;
    for ($center = 0; $center < strlen($s); $center++) {
        foreach ([[$center, $center], [$center, $center + 1]] as [$left, $right]) {
            while ($left >= 0 && $right < strlen($s) && $s[$left] === $s[$right]) {
                $left--;
                $right++;
            }
            if ($right - $left - 1 > $length) {
                $start = $left + 1;
                $length = $right - $left - 1;
            }
        }
    }
    return substr($s, $start, $length);
}`,
      java: `class Solution {
    public String longestPalindrome(String s) {
        int start = 0;
        int length = 0;
        for (int center = 0; center < s.length(); center++) {
            for (int[] pair : new int[][] {{center, center}, {center, center + 1}}) {
                int left = pair[0];
                int right = pair[1];
                while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
                    left--;
                    right++;
                }
                if (right - left - 1 > length) {
                    start = left + 1;
                    length = right - left - 1;
                }
            }
        }
        return s.substring(start, start + length);
    }
}`,
    },
    notes: [
      'Taking a piece of a string: Python `s[start:start + length]`, JS `slice(start, end)`, Java `substring(start, end)` all take an end index. PHP `substr($s, $start, $length)` takes a length instead.',
      'When the `while` stops, `left` and `right` are one step past the palindrome, so its length is `right - left - 1` and it starts at `left + 1`.',
      'JS `for (let [left, right] of ...)` uses `let`, not `const`, because the loop body changes `left` and `right`.',
      'Java reads one character with `s.charAt(i)`; `s[i]` does not work on a Java `String`. Python, JS and PHP all allow `s[i]`.',
    ],
  },

  'palindromic-substrings': {
    problem: 'Count how many substrings of `s` are palindromes. Substrings at different positions count separately, even if they contain the same letters.',
    example: { input: 's = "aaa"', output: '6', why: '"a", "a", "a", "aa", "aa", "aaa".' },
    idea: 'Same centre expansion as Longest Palindromic Substring. Every step that the two ends still match is one more palindrome, so count those steps for all `2n - 1` centres.',
    complexity: { time: 'O(n²)', space: 'O(1)' },
    code: {
      python: `def count_substrings(s: str) -> int:
    count = 0
    for center in range(len(s)):
        for left, right in ((center, center), (center, center + 1)):
            while left >= 0 and right < len(s) and s[left] == s[right]:
                count += 1
                left -= 1
                right += 1
    return count`,
      javascript: `function countSubstrings(s) {
    let count = 0;
    for (let center = 0; center < s.length; center++) {
        for (let [left, right] of [[center, center], [center, center + 1]]) {
            while (left >= 0 && right < s.length && s[left] === s[right]) {
                count++;
                left--;
                right++;
            }
        }
    }
    return count;
}`,
      php: `function countSubstrings(string $s): int
{
    $count = 0;
    for ($center = 0; $center < strlen($s); $center++) {
        foreach ([[$center, $center], [$center, $center + 1]] as [$left, $right]) {
            while ($left >= 0 && $right < strlen($s) && $s[$left] === $s[$right]) {
                $count++;
                $left--;
                $right++;
            }
        }
    }
    return $count;
}`,
      java: `class Solution {
    public int countSubstrings(String s) {
        int count = 0;
        for (int center = 0; center < s.length(); center++) {
            for (int[] pair : new int[][] {{center, center}, {center, center + 1}}) {
                int left = pair[0];
                int right = pair[1];
                while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
                    count++;
                    left--;
                    right++;
                }
            }
        }
        return count;
    }
}`,
    },
    notes: [
      'String length: Python `len(s)`, JS `s.length` (a property), PHP `strlen($s)` (bytes, so plain ASCII text), Java `s.length()` (a method, with brackets). Java arrays use `.length` without brackets: an easy mix-up.',
      'Comparing single characters: PHP `$s[$i]` is a one-letter string, Java `charAt` gives a `char`, both compared with `===` / `==` safely.',
      'The even centre `(center, center + 1)` at the last letter starts with `right` out of range, so the `while` simply does not run.',
    ],
  },

  'decode-ways': {
    problem: 'Letters are encoded as numbers: `A` = 1, `B` = 2, ..., `Z` = 26. You get a string of digits. Return how many ways it can be decoded back into letters. A `"0"` cannot stand alone, and `"06"` is not a valid code.',
    example: { input: 's = "226"', output: '3', why: '"2 2 6" = BBF, "22 6" = VF, "2 26" = BZ.' },
    idea: '`ways[i]` = ways to decode the first `i` digits. The last piece is either one digit (allowed if it is not `0`, adds `ways[i - 1]`) or two digits (allowed if they form 10 to 26, adds `ways[i - 2]`). Start with `ways[0] = 1`: the empty prefix has one decoding.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def num_decodings(s: str) -> int:
    n = len(s)
    ways = [0] * (n + 1)
    ways[0] = 1
    for i in range(1, n + 1):
        if s[i - 1] != "0":
            ways[i] += ways[i - 1]
        if i >= 2 and 10 <= int(s[i - 2:i]) <= 26:
            ways[i] += ways[i - 2]
    return ways[n]`,
      javascript: `function numDecodings(s) {
    const n = s.length;
    const ways = new Array(n + 1).fill(0);
    ways[0] = 1;
    for (let i = 1; i <= n; i++) {
        if (s[i - 1] !== '0') {
            ways[i] += ways[i - 1];
        }
        if (i >= 2) {
            const two = Number(s.slice(i - 2, i));
            if (two >= 10 && two <= 26) {
                ways[i] += ways[i - 2];
            }
        }
    }
    return ways[n];
}`,
      php: `function numDecodings(string $s): int
{
    $n = strlen($s);
    $ways = array_fill(0, $n + 1, 0);
    $ways[0] = 1;
    for ($i = 1; $i <= $n; $i++) {
        if ($s[$i - 1] !== '0') {
            $ways[$i] += $ways[$i - 1];
        }
        if ($i >= 2) {
            $two = (int) substr($s, $i - 2, 2);
            if ($two >= 10 && $two <= 26) {
                $ways[$i] += $ways[$i - 2];
            }
        }
    }
    return $ways[$n];
}`,
      java: `class Solution {
    public int numDecodings(String s) {
        int n = s.length();
        int[] ways = new int[n + 1];
        ways[0] = 1;
        for (int i = 1; i <= n; i++) {
            if (s.charAt(i - 1) != '0') {
                ways[i] += ways[i - 1];
            }
            if (i >= 2) {
                int two = Integer.parseInt(s.substring(i - 2, i));
                if (two >= 10 && two <= 26) {
                    ways[i] += ways[i - 2];
                }
            }
        }
        return ways[n];
    }
}`,
    },
    notes: [
      'Text to number: Python `int("26")`, JS `Number("26")`, PHP `(int) "26"`, Java `Integer.parseInt("26")`. `"06"` becomes `6`, which fails the `>= 10` check: that is exactly the "no leading zero" rule.',
      'Python allows `10 <= x <= 26` as one chained comparison. In JS, `10 <= x <= 26` runs, but means `(10 <= x) <= 26`: a `true`/`false` compared with 26, which is always `true`.',
      '`ways` has `n + 1` slots so that `ways[0]` can stand for "nothing decoded yet". This extra slot removes special cases for the first one or two digits.',
    ],
  },

  'coin-change': {
    problem: 'You get coin values `coins` (unlimited coins of each) and a target `amount`. Return the fewest coins that add up to `amount`, or `-1` if it cannot be made.',
    example: { input: 'coins = [1,2,5], amount = 11', output: '3', why: '5 + 5 + 1.' },
    idea: '`fewest[a]` = fewest coins for amount `a`. For each amount from 1 up, try every coin `c` as the last coin: `fewest[a - c] + 1`. Keep the smallest. Amounts that cannot be made keep a value bigger than any real answer (`amount + 1`).',
    complexity: { time: 'O(amount × coins)', space: 'O(amount)' },
    code: {
      python: `def coin_change(coins: list[int], amount: int) -> int:
    fewest = [amount + 1] * (amount + 1)
    fewest[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                fewest[a] = min(fewest[a], fewest[a - c] + 1)
    return fewest[amount] if fewest[amount] <= amount else -1`,
      javascript: `function coinChange(coins, amount) {
    const fewest = new Array(amount + 1).fill(amount + 1);
    fewest[0] = 0;
    for (let a = 1; a <= amount; a++) {
        for (const c of coins) {
            if (c <= a) {
                fewest[a] = Math.min(fewest[a], fewest[a - c] + 1);
            }
        }
    }
    return fewest[amount] <= amount ? fewest[amount] : -1;
}`,
      php: `function coinChange(array $coins, int $amount): int
{
    $fewest = array_fill(0, $amount + 1, $amount + 1);
    $fewest[0] = 0;
    for ($a = 1; $a <= $amount; $a++) {
        foreach ($coins as $c) {
            if ($c <= $a) {
                $fewest[$a] = min($fewest[$a], $fewest[$a - $c] + 1);
            }
        }
    }
    return $fewest[$amount] <= $amount ? $fewest[$amount] : -1;
}`,
      java: `import java.util.*;

class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] fewest = new int[amount + 1];
        Arrays.fill(fewest, amount + 1);
        fewest[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a) {
                    fewest[a] = Math.min(fewest[a], fewest[a - c] + 1);
                }
            }
        }
        return fewest[amount] <= amount ? fewest[amount] : -1;
    }
}`,
    },
    notes: [
      'Why `amount + 1` and not infinity? No answer can use more than `amount` coins (all coins are at least 1), so `amount + 1` already means "impossible", and `+ 1` on it can never overflow in Java.',
      'Greedy (always take the biggest coin) fails: with coins `[1, 3, 4]` and amount `6`, greedy takes 4+1+1 (3 coins) but 3+3 uses 2. DP tries every last coin.',
      'Python `[x] * (n + 1)` is fine for numbers. It is only a trap for lists inside lists, which would all be the same list.',
    ],
  },

  'maximum-product-subarray': {
    problem: 'Return the largest product of a non-empty run of neighbouring numbers in `nums`. The numbers can be negative or zero.',
    example: { input: 'nums = [2,3,-2,4]', output: '6', why: '[2, 3]. Including -2 makes the product negative.' },
    idea: 'A negative number turns the biggest product into the smallest and the smallest into the biggest. So track both: `hi` = biggest product ending here, `lo` = smallest product ending here. For each new number `x`, the new values are the max and min of `x`, `hi × x` and `lo × x`. The answer is the biggest `hi` seen.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def max_product(nums: list[int]) -> int:
    best = hi = lo = nums[0]
    for x in nums[1:]:
        hi, lo = max(x, hi * x, lo * x), min(x, hi * x, lo * x)
        best = max(best, hi)
    return best`,
      javascript: `function maxProduct(nums) {
    let best = nums[0];
    let hi = nums[0];
    let lo = nums[0];
    for (let i = 1; i < nums.length; i++) {
        const x = nums[i];
        [hi, lo] = [Math.max(x, hi * x, lo * x), Math.min(x, hi * x, lo * x)];
        best = Math.max(best, hi);
    }
    return best;
}`,
      php: `function maxProduct(array $nums): int
{
    $best = $hi = $lo = $nums[0];
    for ($i = 1; $i < count($nums); $i++) {
        $x = $nums[$i];
        [$hi, $lo] = [max($x, $hi * $x, $lo * $x), min($x, $hi * $x, $lo * $x)];
        $best = max($best, $hi);
    }
    return $best;
}`,
      java: `class Solution {
    public int maxProduct(int[] nums) {
        int best = nums[0];
        int hi = nums[0];
        int lo = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            int newHi = Math.max(x, Math.max(hi * x, lo * x));
            int newLo = Math.min(x, Math.min(hi * x, lo * x));
            hi = newHi;
            lo = newLo;
            best = Math.max(best, hi);
        }
        return best;
    }
}`,
    },
    notes: [
      '`hi` and `lo` must both be computed from the old values. Python, JS and PHP do that with one tuple / array assignment; Java needs `newHi` and `newLo` first. Updating `hi` first and then using it for `lo` is a classic bug.',
      'Max of three: Python, PHP and JS `max` / `Math.max` take any number of arguments. Java `Math.max` takes exactly two, so it nests the calls.',
      'Chained assignment `best = hi = lo = nums[0]` declares all three names in Python and PHP. In JS, `let best = hi = lo = x` would declare only `best`; `hi` and `lo` become accidental globals (an error in strict mode), so JS declares them one by one.',
    ],
  },

  'word-break': {
    problem: 'You get a string `s` and a list of words `wordDict`. Return `true` if `s` can be cut into pieces that are all dictionary words (a word may be used many times).',
    example: { input: 's = "applepenapple", wordDict = ["apple","pen"]', output: 'true', why: '"apple" + "pen" + "apple".' },
    idea: '`can[i]` = the first `i` letters can be cut into words. `can[0]` is `true`. For each `i`, try every word as the last piece: if it matches the letters right before `i` and `can[i - len(word)]` is `true`, then `can[i]` is `true`.',
    complexity: { time: 'O(n × words × word length)', space: 'O(n)' },
    code: {
      python: `def word_break(s: str, word_dict: list[str]) -> bool:
    n = len(s)
    can = [False] * (n + 1)
    can[0] = True
    for i in range(1, n + 1):
        for word in word_dict:
            start = i - len(word)
            if start >= 0 and can[start] and s[start:i] == word:
                can[i] = True
                break
    return can[n]`,
      javascript: `function wordBreak(s, wordDict) {
    const n = s.length;
    const can = new Array(n + 1).fill(false);
    can[0] = true;
    for (let i = 1; i <= n; i++) {
        for (const word of wordDict) {
            const start = i - word.length;
            if (start >= 0 && can[start] && s.slice(start, i) === word) {
                can[i] = true;
                break;
            }
        }
    }
    return can[n];
}`,
      php: `function wordBreak(string $s, array $wordDict): bool
{
    $n = strlen($s);
    $can = array_fill(0, $n + 1, false);
    $can[0] = true;
    for ($i = 1; $i <= $n; $i++) {
        foreach ($wordDict as $word) {
            $start = $i - strlen($word);
            if ($start >= 0 && $can[$start] && substr($s, $start, strlen($word)) === $word) {
                $can[$i] = true;
                break;
            }
        }
    }
    return $can[$n];
}`,
      java: `import java.util.*;

class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        int n = s.length();
        boolean[] can = new boolean[n + 1];
        can[0] = true;
        for (int i = 1; i <= n; i++) {
            for (String word : wordDict) {
                int start = i - word.length();
                if (start >= 0 && can[start] && s.substring(start, i).equals(word)) {
                    can[i] = true;
                    break;
                }
            }
        }
        return can[n];
    }
}`,
    },
    notes: [
      'The `start >= 0` check comes first. `&&` / `and` stop at the first false part, so `can[start]` is never read with a negative index. (In Python `can[-1]` would quietly read the last item instead of failing.)',
      'Java compares strings with `.equals`, the others with `==` / `===`. Java `==` on two strings only checks if they are the same object.',
      '`break` leaves only the inner loop (the words). PHP can also write `break 2` to leave two loops; the others need a flag or a `return` for that.',
    ],
  },

  'longest-increasing-subsequence': {
    problem: 'Return the length of the longest strictly increasing subsequence of `nums`. A subsequence keeps the original order but may skip items.',
    example: { input: 'nums = [10,9,2,5,3,7,101,18]', output: '4', why: 'For example [2, 3, 7, 101].' },
    idea: '`longest[i]` = the longest increasing subsequence that ends at `nums[i]`. It is at least 1 (the number alone). For every earlier `j` with a smaller number, the run ending at `j` can be extended: `longest[j] + 1`. The answer is the largest value in `longest`.',
    complexity: { time: 'O(n²)', space: 'O(n)' },
    code: {
      python: `def length_of_lis(nums: list[int]) -> int:
    longest = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                longest[i] = max(longest[i], longest[j] + 1)
    return max(longest)`,
      javascript: `function lengthOfLIS(nums) {
    const longest = new Array(nums.length).fill(1);
    for (let i = 0; i < nums.length; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                longest[i] = Math.max(longest[i], longest[j] + 1);
            }
        }
    }
    return Math.max(...longest);
}`,
      php: `function lengthOfLIS(array $nums): int
{
    $longest = array_fill(0, count($nums), 1);
    for ($i = 0; $i < count($nums); $i++) {
        for ($j = 0; $j < $i; $j++) {
            if ($nums[$j] < $nums[$i]) {
                $longest[$i] = max($longest[$i], $longest[$j] + 1);
            }
        }
    }
    return max($longest);
}`,
      java: `class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] longest = new int[nums.length];
        int best = 0;
        for (int i = 0; i < nums.length; i++) {
            longest[i] = 1;
            for (int j = 0; j < i; j++) {
                if (nums[j] < nums[i]) {
                    longest[i] = Math.max(longest[i], longest[j] + 1);
                }
            }
            best = Math.max(best, longest[i]);
        }
        return best;
    }
}`,
    },
    notes: [
      'Largest item of a list: Python `max(longest)`, PHP `max($longest)`, JS `Math.max(...longest)` (spread). Java has no one-liner for `int[]` without streams, so it keeps a running `best`.',
      'JS `Math.max(...arr)` passes every item as a separate argument; for arrays with hundreds of thousands of items it can hit the engine\'s argument limit. A loop is always safe.',
      'There is a faster O(n log n) version with binary search ("patience sorting"), often asked as a follow-up in interviews.',
    ],
  },

  'partition-equal-subset-sum': {
    problem: 'Can the numbers in `nums` (all positive) be split into two groups with the same sum? Return `true` or `false`.',
    example: { input: 'nums = [1,5,11,5]', output: 'true', why: '[1, 5, 5] and [11] both sum to 11.' },
    idea: 'If the total is odd, it is impossible. Otherwise the question is: can some numbers add up to exactly `total / 2`? Keep `can[s]` = "sum `s` is reachable". For each number `x`, go through sums from high to low and set `can[s]` if `can[s - x]` was already reachable. Going downwards makes sure each number is used at most once.',
    complexity: { time: 'O(n × total)', space: 'O(total)' },
    code: {
      python: `def can_partition(nums: list[int]) -> bool:
    total = sum(nums)
    if total % 2 == 1:
        return False
    target = total // 2
    can = [False] * (target + 1)
    can[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            if can[s - x]:
                can[s] = True
    return can[target]`,
      javascript: `function canPartition(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    if (total % 2 === 1) {
        return false;
    }
    const target = total / 2;
    const can = new Array(target + 1).fill(false);
    can[0] = true;
    for (const x of nums) {
        for (let s = target; s >= x; s--) {
            if (can[s - x]) {
                can[s] = true;
            }
        }
    }
    return can[target];
}`,
      php: `function canPartition(array $nums): bool
{
    $total = array_sum($nums);
    if ($total % 2 === 1) {
        return false;
    }
    $target = intdiv($total, 2);
    $can = array_fill(0, $target + 1, false);
    $can[0] = true;
    foreach ($nums as $x) {
        for ($s = $target; $s >= $x; $s--) {
            if ($can[$s - $x]) {
                $can[$s] = true;
            }
        }
    }
    return $can[$target];
}`,
      java: `class Solution {
    public boolean canPartition(int[] nums) {
        int total = 0;
        for (int x : nums) {
            total += x;
        }
        if (total % 2 == 1) {
            return false;
        }
        int target = total / 2;
        boolean[] can = new boolean[target + 1];
        can[0] = true;
        for (int x : nums) {
            for (int s = target; s >= x; s--) {
                if (can[s - x]) {
                    can[s] = true;
                }
            }
        }
        return can[target];
    }
}`,
    },
    notes: [
      'Summing a list: Python `sum(nums)`, PHP `array_sum($nums)`, JS `reduce((a, b) => a + b, 0)`, Java a loop (or `Arrays.stream(nums).sum()`).',
      'Integer division: Python `//`, PHP `intdiv`, Java `/` on two ints. JS has only one number type, so `total / 2` is exact here only because `total` is even.',
      'A Python `range` that counts down: `range(target, x - 1, -1)`; the stop value is excluded, hence `x - 1`.',
      'Why downwards? Going up, `can[s - x]` might have been set by this same `x` a moment ago, which would use `x` twice. This is the standard "0/1 knapsack" trick.',
    ],
  },
}
