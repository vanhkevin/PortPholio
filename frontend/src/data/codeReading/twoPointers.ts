import type { CodeReading } from './types'

export const TWO_POINTERS: Record<string, CodeReading> = {
  'valid-palindrome': {
    problem: 'You get a string `s`. Ignore every character that is not a letter or a digit, and ignore upper and lower case. Return `true` if what is left reads the same forwards and backwards.',
    example: { input: 's = "A man, a plan, a canal: Panama"', output: 'true', why: 'Cleaned up it is `amanaplanacanalpanama`, the same both ways.' },
    idea: 'Put one pointer at the start and one at the end. Skip anything that is not a letter or digit. Compare the two characters in lower case; if they differ, it is not a palindrome. Otherwise move both pointers inward until they meet.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True`,
      javascript: `function isPalindrome(s) {
    const isAlnum = (ch) => /[a-z0-9]/i.test(ch);
    let left = 0;
    let right = s.length - 1;
    while (left < right) {
        if (!isAlnum(s[left])) {
            left++;
        } else if (!isAlnum(s[right])) {
            right--;
        } else if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        } else {
            left++;
            right--;
        }
    }
    return true;
}`,
      php: `function isPalindrome(string $s): bool
{
    $left = 0;
    $right = strlen($s) - 1;
    while ($left < $right) {
        if (!ctype_alnum($s[$left])) {
            $left++;
        } elseif (!ctype_alnum($s[$right])) {
            $right--;
        } elseif (strtolower($s[$left]) !== strtolower($s[$right])) {
            return false;
        } else {
            $left++;
            $right--;
        }
    }
    return true;
}`,
      java: `class Solution {
    public boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;
        while (left < right) {
            if (!Character.isLetterOrDigit(s.charAt(left))) {
                left++;
            } else if (!Character.isLetterOrDigit(s.charAt(right))) {
                right--;
            } else if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
                return false;
            } else {
                left++;
                right--;
            }
        }
        return true;
    }
}`,
    },
    notes: [
      '"Is it a letter or digit?" comes built in: `ch.isalnum()` (Python), `ctype_alnum($ch)` (PHP), `Character.isLetterOrDigit(ch)` (Java). JS has no such method, so it tests a regular expression: `/[a-z0-9]/i.test(ch)` (`i` = ignore case).',
      '"Else if" is spelled three ways: `elif` (Python), `elseif` (PHP, one word), `else if` (JS and Java).',
      'Two variables in one line: Python `left, right = 0, len(s) - 1`. The other three declare them on separate lines.',
      'Lower case: `.lower()`, `.toLowerCase()`, `strtolower()` and `Character.toLowerCase()`. Python and JS call a method on the string; PHP calls a plain function.',
    ],
  },

  'two-sum-ii-input-array-is-sorted': {
    problem: 'You get a list `numbers` that is already sorted from small to large, and a `target`. Find the two numbers that add up to `target` and return their positions counted from 1, not 0. There is exactly one answer, and you should use only O(1) extra memory.',
    example: { input: 'numbers = [2, 7, 11, 15], target = 9', output: '[1, 2]', why: '`2 + 7 = 9`, at positions 1 and 2 when counting from 1.' },
    idea: 'Start with the smallest number (left) and the largest (right). If their sum is too small, the only way to grow it is to move left one step right. If it is too big, move right one step left. Because the list is sorted, you never skip the answer, and no hash map is needed.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def two_sum(numbers: list[int], target: int) -> list[int]:
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]
        if total < target:
            left += 1
        else:
            right -= 1
    return []`,
      javascript: `function twoSum(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;
    while (left < right) {
        const total = numbers[left] + numbers[right];
        if (total === target) {
            return [left + 1, right + 1];
        }
        if (total < target) {
            left++;
        } else {
            right--;
        }
    }
    return [];
}`,
      php: `function twoSum(array $numbers, int $target): array
{
    $left = 0;
    $right = count($numbers) - 1;
    while ($left < $right) {
        $total = $numbers[$left] + $numbers[$right];
        if ($total === $target) {
            return [$left + 1, $right + 1];
        }
        if ($total < $target) {
            $left++;
        } else {
            $right--;
        }
    }
    return [];
}`,
      java: `class Solution {
    public int[] twoSum(int[] numbers, int target) {
        int left = 0;
        int right = numbers.length - 1;
        while (left < right) {
            int total = numbers[left] + numbers[right];
            if (total == target) {
                return new int[] {left + 1, right + 1};
            }
            if (total < target) {
                left++;
            } else {
                right--;
            }
        }
        return new int[0];
    }
}`,
    },
    notes: [
      'The `while (left < right)` loop is the same shape in all four languages. Only Python drops the brackets and braces and ends the line with `:`.',
      'JS uses `let` for values that change (`left`, `right`) and `const` for values set once per loop (`total`). Java writes the type instead: `int total`.',
      'PHP `===` checks value and type, so `9 === 9.0` is false (int vs float). Here both sides are integers, so it behaves like `==` in the other languages.',
      'The "no answer" return value has to match the declared type in Java: `new int[0]` is an empty `int[]`.',
    ],
  },

  '3sum': {
    problem: 'You get a list of integers `nums`. Return every group of three different positions whose values add up to 0. Each group of values must appear only once in the answer, even if the list has repeated numbers.',
    example: { input: 'nums = [-1, 0, 1, 2, -1, -4]', output: '[[-1, -1, 2], [-1, 0, 1]]', why: 'Both groups sum to 0. `[-1, 0, 1]` appears only once even though there are two `-1`.' },
    idea: 'Sort the list. Fix the first number `nums[i]`, then solve "two sum to `-nums[i]`" on the rest with two pointers, like Two Sum II. To avoid repeated groups, skip a value of `i` that equals the one before it, and after a match move `left` past equal values.',
    complexity: { time: 'O(n²)', space: 'O(1) extra, not counting the result and the sort' },
    code: {
      python: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
    return result`,
      javascript: `function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const result = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }
        let left = i + 1;
        let right = nums.length - 1;
        while (left < right) {
            const total = nums[i] + nums[left] + nums[right];
            if (total < 0) {
                left++;
            } else if (total > 0) {
                right--;
            } else {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }
            }
        }
    }
    return result;
}`,
      php: `function threeSum(array $nums): array
{
    sort($nums);
    $result = [];
    for ($i = 0; $i < count($nums) - 2; $i++) {
        if ($i > 0 && $nums[$i] === $nums[$i - 1]) {
            continue;
        }
        $left = $i + 1;
        $right = count($nums) - 1;
        while ($left < $right) {
            $total = $nums[$i] + $nums[$left] + $nums[$right];
            if ($total < 0) {
                $left++;
            } elseif ($total > 0) {
                $right--;
            } else {
                $result[] = [$nums[$i], $nums[$left], $nums[$right]];
                $left++;
                $right--;
                while ($left < $right && $nums[$left] === $nums[$left - 1]) {
                    $left++;
                }
            }
        }
    }
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> result = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            int left = i + 1;
            int right = nums.length - 1;
            while (left < right) {
                int total = nums[i] + nums[left] + nums[right];
                if (total < 0) {
                    left++;
                } else if (total > 0) {
                    right--;
                } else {
                    result.add(Arrays.asList(nums[i], nums[left], nums[right]));
                    left++;
                    right--;
                    while (left < right && nums[left] == nums[left - 1]) {
                        left++;
                    }
                }
            }
        }
        return result;
    }
}`,
    },
    notes: [
      'Trap in JS: `nums.sort()` with no comparator sorts as text, so `[10, 9, 1]` becomes `[1, 10, 9]`. Numbers need `sort((a, b) => a - b)`. Python `sort()`, PHP `sort()` and Java `Arrays.sort()` already sort numbers by value.',
      'All four sort the list in place: the original order is gone after this line.',
      'Adding a row to the result: `append([...])`, `push([...])`, `$result[] = [...]` and `add(Arrays.asList(...))`. Java needs `Arrays.asList` to turn three `int` values into a `List<Integer>`.',
      '`continue` means "skip to the next loop round" in all four languages.',
    ],
  },

  'container-with-most-water': {
    problem: 'You get a list `height` where each value is the height of a vertical line, one unit apart. Pick two lines that, together with the x-axis, hold the most water. Return that amount: the shorter line times the distance between the two lines.',
    example: { input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49', why: 'Lines at positions 1 and 8: `min(8, 7) × (8 - 1) = 7 × 7 = 49`.' },
    idea: 'Start with the widest pair, the first and last line. The water level is set by the shorter line, so moving the taller one inward can never help. Always move the shorter side inward and keep the best area seen.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def max_area(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        area = min(height[left], height[right]) * (right - left)
        best = max(best, area)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best`,
      javascript: `function maxArea(height) {
    let left = 0;
    let right = height.length - 1;
    let best = 0;
    while (left < right) {
        const area = Math.min(height[left], height[right]) * (right - left);
        best = Math.max(best, area);
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    return best;
}`,
      php: `function maxArea(array $height): int
{
    $left = 0;
    $right = count($height) - 1;
    $best = 0;
    while ($left < $right) {
        $area = min($height[$left], $height[$right]) * ($right - $left);
        $best = max($best, $area);
        if ($height[$left] < $height[$right]) {
            $left++;
        } else {
            $right--;
        }
    }
    return $best;
}`,
      java: `class Solution {
    public int maxArea(int[] height) {
        int left = 0;
        int right = height.length - 1;
        int best = 0;
        while (left < right) {
            int area = Math.min(height[left], height[right]) * (right - left);
            best = Math.max(best, area);
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return best;
    }
}`,
    },
    notes: [
      '`min` / `max` are plain functions in Python and PHP, but live on the `Math` object in JS and the `Math` class in Java: `Math.min(a, b)`.',
      'This solution is almost the same text in JS, PHP and Java. Only the variable style changes: `let` (JS), `$` (PHP), `int` (Java).',
      'PHP return types: `function maxArea(array $height): int` reads like Java `public int maxArea(int[] height)`, but in PHP the type comes after the name with `:`.',
    ],
  },

  'trapping-rain-water': {
    problem: 'You get a list `height` describing bars of width 1 (at least one bar). After rain, water stays in the dips between bars. Return how many units of water are trapped in total.',
    example: { input: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]', output: '6' },
    idea: 'Water above bar `i` rises to the lower of two walls: the tallest bar on its left and the tallest bar on its right. So the water at `i` is `min(maxLeft[i], maxRight[i]) - height[i]`. Build `maxLeft` in one pass from the left, `maxRight` in one pass from the right, then add up. The two-pointer version gets the same answer with O(1) memory by keeping only the two running maximums.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def trap(height: list[int]) -> int:
    n = len(height)
    max_left = [0] * n
    max_right = [0] * n
    max_left[0] = height[0]
    for i in range(1, n):
        max_left[i] = max(max_left[i - 1], height[i])
    max_right[n - 1] = height[n - 1]
    for i in range(n - 2, -1, -1):
        max_right[i] = max(max_right[i + 1], height[i])
    water = 0
    for i in range(n):
        water += min(max_left[i], max_right[i]) - height[i]
    return water`,
      javascript: `function trap(height) {
    const n = height.length;
    const maxLeft = new Array(n).fill(0);
    const maxRight = new Array(n).fill(0);
    maxLeft[0] = height[0];
    for (let i = 1; i < n; i++) {
        maxLeft[i] = Math.max(maxLeft[i - 1], height[i]);
    }
    maxRight[n - 1] = height[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        maxRight[i] = Math.max(maxRight[i + 1], height[i]);
    }
    let water = 0;
    for (let i = 0; i < n; i++) {
        water += Math.min(maxLeft[i], maxRight[i]) - height[i];
    }
    return water;
}`,
      php: `function trap(array $height): int
{
    $n = count($height);
    $maxLeft = array_fill(0, $n, 0);
    $maxRight = array_fill(0, $n, 0);
    $maxLeft[0] = $height[0];
    for ($i = 1; $i < $n; $i++) {
        $maxLeft[$i] = max($maxLeft[$i - 1], $height[$i]);
    }
    $maxRight[$n - 1] = $height[$n - 1];
    for ($i = $n - 2; $i >= 0; $i--) {
        $maxRight[$i] = max($maxRight[$i + 1], $height[$i]);
    }
    $water = 0;
    for ($i = 0; $i < $n; $i++) {
        $water += min($maxLeft[$i], $maxRight[$i]) - $height[$i];
    }
    return $water;
}`,
      java: `class Solution {
    public int trap(int[] height) {
        int n = height.length;
        int[] maxLeft = new int[n];
        int[] maxRight = new int[n];
        maxLeft[0] = height[0];
        for (int i = 1; i < n; i++) {
            maxLeft[i] = Math.max(maxLeft[i - 1], height[i]);
        }
        maxRight[n - 1] = height[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            maxRight[i] = Math.max(maxRight[i + 1], height[i]);
        }
        int water = 0;
        for (int i = 0; i < n; i++) {
            water += Math.min(maxLeft[i], maxRight[i]) - height[i];
        }
        return water;
    }
}`,
    },
    notes: [
      'A `const` array in JS can still be changed: `maxLeft[i] = ...` is fine. `const` only stops you from pointing the name at a different array.',
      'Python `range(1, n)` counts 1 up to n - 1; the C-style loops write the same thing as `i = 1; i < n; i++`.',
      'Arrays of zeros: `[0] * n`, `new Array(n).fill(0)`, `array_fill(0, $n, 0)` and `new int[n]` (Java fills `int` arrays with 0 for you).',
      'Naming style: Python uses `max_left` (snake_case); JS, PHP and Java use `maxLeft` (camelCase).',
    ],
  },
}
