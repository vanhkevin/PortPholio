import type { CodeReading } from './types'

export const BINARY_SEARCH: Record<string, CodeReading> = {
  'binary-search': {
    problem: 'You get a sorted list of distinct integers `nums` and a `target`. Return the index of `target`, or `-1` if it is not there. It must run in O(log n).',
    example: { input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9', output: '4' },
    idea: 'Look at the middle of the range that can still hold the target. If the middle value is too small, the target can only be to the right; if too big, only to the left. Each step halves the range, so it takes about log₂(n) steps.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    code: {
      python: `def search(nums: list[int], target: int) -> int:
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      javascript: `function search(nums, target) {
    let lo = 0;
    let hi = nums.length - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (nums[mid] === target) {
            return mid;
        }
        if (nums[mid] < target) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return -1;
}`,
      php: `function search(array $nums, int $target): int
{
    $lo = 0;
    $hi = count($nums) - 1;
    while ($lo <= $hi) {
        $mid = intdiv($lo + $hi, 2);
        if ($nums[$mid] === $target) {
            return $mid;
        }
        if ($nums[$mid] < $target) {
            $lo = $mid + 1;
        } else {
            $hi = $mid - 1;
        }
    }
    return -1;
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        int lo = 0;
        int hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) {
                return mid;
            }
            if (nums[mid] < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return -1;
    }
}`,
    },
    notes: [
      'The middle index: `(lo + hi) // 2` (Python), `Math.floor((lo + hi) / 2)` (JS), `intdiv($lo + $hi, 2)` (PHP). JS and PHP `/` gives a decimal, so the result must be rounded down.',
      'Java writes `lo + (hi - lo) / 2`. It is the same number, but `lo + hi` can go past the biggest `int` (about 2.1 billion) and turn negative. Python integers never overflow; JS and PHP switch to floats long before that matters here.',
      'This is the template to remember: `while lo <= hi`, then `lo = mid + 1` or `hi = mid - 1`. The `+ 1` / `- 1` is what stops an endless loop.',
    ],
  },

  'search-a-2d-matrix': {
    problem: 'You get an `m × n` matrix where each row is sorted and the first number of each row is bigger than the last number of the row above. Return `true` if `target` is in the matrix. It must run in O(log(m · n)).',
    example: { input: 'matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3', output: 'true' },
    idea: 'Read row by row, the matrix is one long sorted list of `m · n` numbers. Binary search over positions `0 … m·n - 1` and turn a position into a cell: row `= mid / n` (integer division), column `= mid % n`.',
    complexity: { time: 'O(log(m · n))', space: 'O(1)' },
    code: {
      python: `def search_matrix(matrix: list[list[int]], target: int) -> bool:
    rows, cols = len(matrix), len(matrix[0])
    lo, hi = 0, rows * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
      javascript: `function searchMatrix(matrix, target) {
    const rows = matrix.length;
    const cols = matrix[0].length;
    let lo = 0;
    let hi = rows * cols - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const value = matrix[Math.floor(mid / cols)][mid % cols];
        if (value === target) {
            return true;
        }
        if (value < target) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return false;
}`,
      php: `function searchMatrix(array $matrix, int $target): bool
{
    $rows = count($matrix);
    $cols = count($matrix[0]);
    $lo = 0;
    $hi = $rows * $cols - 1;
    while ($lo <= $hi) {
        $mid = intdiv($lo + $hi, 2);
        $value = $matrix[intdiv($mid, $cols)][$mid % $cols];
        if ($value === $target) {
            return true;
        }
        if ($value < $target) {
            $lo = $mid + 1;
        } else {
            $hi = $mid - 1;
        }
    }
    return false;
}`,
      java: `class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int rows = matrix.length;
        int cols = matrix[0].length;
        int lo = 0;
        int hi = rows * cols - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int value = matrix[mid / cols][mid % cols];
            if (value == target) {
                return true;
            }
            if (value < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return false;
    }
}`,
    },
    notes: [
      'A 2-D array is a list of lists in all four: `matrix[row][col]`. Java declares it as `int[][]`.',
      'Number of rows and columns: `len(matrix)` / `len(matrix[0])`, `matrix.length` / `matrix[0].length`, `count($matrix)` / `count($matrix[0])`.',
      '`%` (remainder) is the same symbol in all four. With negative numbers Python differs (`-1 % 4` is `3`, in the others `-1`), but positions are never negative here.',
    ],
  },

  'koko-eating-bananas': {
    problem: 'There are piles of bananas `piles` and `h` hours. Koko picks an eating speed `k` (bananas per hour). Each hour she eats `k` bananas from one pile; if the pile has fewer, she finishes it and waits for the next hour. Return the smallest `k` that lets her finish all piles within `h` hours.',
    example: { input: 'piles = [3, 6, 7, 11], h = 8', output: '4', why: 'At speed 4 she needs `1 + 2 + 2 + 3 = 8` hours. At speed 3 she would need 10.' },
    idea: 'The answer is between 1 and the biggest pile. Faster speeds always need fewer hours, so binary search on the speed: if speed `mid` is fast enough, try slower (`hi = mid`), otherwise go faster (`lo = mid + 1`). Hours for one pile are `ceil(pile / k)`, written with integers as `(pile + k - 1) / k`.',
    complexity: { time: 'O(n · log(max pile))', space: 'O(1)' },
    code: {
      python: `def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        hours = 0
        for pile in piles:
            hours += (pile + k - 1) // k
        if hours <= h:
            hi = k
        else:
            lo = k + 1
    return lo`,
      javascript: `function minEatingSpeed(piles, h) {
    let lo = 1;
    let hi = Math.max(...piles);
    while (lo < hi) {
        const k = Math.floor((lo + hi) / 2);
        let hours = 0;
        for (const pile of piles) {
            hours += Math.ceil(pile / k);
        }
        if (hours <= h) {
            hi = k;
        } else {
            lo = k + 1;
        }
    }
    return lo;
}`,
      php: `function minEatingSpeed(array $piles, int $h): int
{
    $lo = 1;
    $hi = max($piles);
    while ($lo < $hi) {
        $k = intdiv($lo + $hi, 2);
        $hours = 0;
        foreach ($piles as $pile) {
            $hours += intdiv($pile + $k - 1, $k);
        }
        if ($hours <= $h) {
            $hi = $k;
        } else {
            $lo = $k + 1;
        }
    }
    return $lo;
}`,
      java: `class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        int lo = 1;
        int hi = 0;
        for (int pile : piles) {
            hi = Math.max(hi, pile);
        }
        while (lo < hi) {
            int k = lo + (hi - lo) / 2;
            long hours = 0;
            for (int pile : piles) {
                hours += (pile + k - 1) / k;
            }
            if (hours <= h) {
                hi = k;
            } else {
                lo = k + 1;
            }
        }
        return lo;
    }
}`,
    },
    notes: [
      'Rounding up a division: JS can use `Math.ceil(pile / k)` because `/` gives a decimal. Python, PHP and Java stay with whole numbers: `(pile + k - 1) // k` is the same as rounding up.',
      'Java keeps `hours` in a `long`: with up to 10,000 piles of up to a billion bananas, the total can pass the `int` limit (about 2.1 billion).',
      'Biggest value of a list: `max(piles)` (Python, PHP), `Math.max(...piles)` (JS). Java has no one-liner for `int[]` without streams, so it loops.',
      'This version uses `while lo < hi` and `hi = k` (not `k - 1`), because `k` itself might be the answer. Compare it with the plain Binary Search template.',
    ],
  },

  'find-minimum-in-rotated-sorted-array': {
    problem: 'A sorted list of distinct numbers was rotated: some numbers from the front were moved to the back, like `[3, 4, 5, 1, 2]`. Return the smallest number in O(log n).',
    example: { input: 'nums = [4, 5, 6, 7, 0, 1, 2]', output: '0' },
    idea: 'Compare the middle with the last number. If `nums[mid] > nums[hi]`, the drop (and the minimum) is to the right of `mid`. Otherwise the right part from `mid` is sorted, so the minimum is at `mid` or to its left. Shrink until `lo == hi`.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    code: {
      python: `def find_min(nums: list[int]) -> int:
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
      javascript: `function findMin(nums) {
    let lo = 0;
    let hi = nums.length - 1;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (nums[mid] > nums[hi]) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    return nums[lo];
}`,
      php: `function findMin(array $nums): int
{
    $lo = 0;
    $hi = count($nums) - 1;
    while ($lo < $hi) {
        $mid = intdiv($lo + $hi, 2);
        if ($nums[$mid] > $nums[$hi]) {
            $lo = $mid + 1;
        } else {
            $hi = $mid;
        }
    }
    return $nums[$lo];
}`,
      java: `class Solution {
    public int findMin(int[] nums) {
        int lo = 0;
        int hi = nums.length - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] > nums[hi]) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return nums[lo];
    }
}`,
    },
    notes: [
      'A short one where the four versions differ only in syntax: `$` on PHP variables, `let` / `const` in JS, `int` in Java, and how each one rounds `mid` down.',
      'Function names: Python `find_min` (snake_case), the others `findMin` (camelCase). Each language has its own style guide; follow it when you write code in that language.',
    ],
  },

  'search-in-rotated-sorted-array': {
    problem: 'A sorted list of distinct numbers was rotated at an unknown point, like `[4, 5, 6, 7, 0, 1, 2]`. Return the index of `target`, or `-1`. It must run in O(log n).',
    example: { input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', output: '4' },
    idea: 'At any `mid`, at least one half is sorted normally. Check which one: if `nums[lo] <= nums[mid]`, the left half is sorted. If the target lies inside the sorted half\'s range, search there; otherwise search the other half.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    code: {
      python: `def search(nums: list[int], target: int) -> int:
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
      javascript: `function search(nums, target) {
    let lo = 0;
    let hi = nums.length - 1;
    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (nums[mid] === target) {
            return mid;
        }
        if (nums[lo] <= nums[mid]) {
            if (nums[lo] <= target && target < nums[mid]) {
                hi = mid - 1;
            } else {
                lo = mid + 1;
            }
        } else {
            if (nums[mid] < target && target <= nums[hi]) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
    }
    return -1;
}`,
      php: `function search(array $nums, int $target): int
{
    $lo = 0;
    $hi = count($nums) - 1;
    while ($lo <= $hi) {
        $mid = intdiv($lo + $hi, 2);
        if ($nums[$mid] === $target) {
            return $mid;
        }
        if ($nums[$lo] <= $nums[$mid]) {
            if ($nums[$lo] <= $target && $target < $nums[$mid]) {
                $hi = $mid - 1;
            } else {
                $lo = $mid + 1;
            }
        } else {
            if ($nums[$mid] < $target && $target <= $nums[$hi]) {
                $lo = $mid + 1;
            } else {
                $hi = $mid - 1;
            }
        }
    }
    return -1;
}`,
      java: `class Solution {
    public int search(int[] nums, int target) {
        int lo = 0;
        int hi = nums.length - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] == target) {
                return mid;
            }
            if (nums[lo] <= nums[mid]) {
                if (nums[lo] <= target && target < nums[mid]) {
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            } else {
                if (nums[mid] < target && target <= nums[hi]) {
                    lo = mid + 1;
                } else {
                    hi = mid - 1;
                }
            }
        }
        return -1;
    }
}`,
    },
    notes: [
      'Python can chain comparisons: `nums[lo] <= target < nums[mid]` means "between". JS, PHP and Java must write two comparisons joined with `&&`. Writing `a <= b < c` in JS compiles but compares `true`/`false` with `c`, a silent bug.',
      'The rest is the binary search template from before, plus one question per step: "which half is sorted?"',
    ],
  },

  'time-based-key-value-store': {
    problem: 'Design a class `TimeMap`. `set(key, value, timestamp)` stores a value for a key at a time. `get(key, timestamp)` returns the value stored with the largest timestamp `<= timestamp`, or `""` if there is none. Timestamps for `set` always increase.',
    example: { input: 'set("foo", "bar", 1), get("foo", 1), get("foo", 3), set("foo", "bar2", 4), get("foo", 4), get("foo", 5)', output: '"bar", "bar", "bar2", "bar2"' },
    idea: 'For each key keep two lists in the order they were set: the timestamps (already sorted, since they only grow) and the values. `get` binary searches the timestamps for the last one that is `<= timestamp`.',
    complexity: { time: 'set O(1), get O(log n)', space: 'O(n)' },
    code: {
      python: `class TimeMap:
    def __init__(self):
        self.times = {}
        self.values = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        if key not in self.times:
            self.times[key] = []
            self.values[key] = []
        self.times[key].append(timestamp)
        self.values[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        times = self.times.get(key, [])
        lo, hi = 0, len(times) - 1
        found = -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if times[mid] <= timestamp:
                found = mid
                lo = mid + 1
            else:
                hi = mid - 1
        return "" if found == -1 else self.values[key][found]`,
      javascript: `class TimeMap {
    constructor() {
        this.times = new Map();
        this.values = new Map();
    }

    set(key, value, timestamp) {
        if (!this.times.has(key)) {
            this.times.set(key, []);
            this.values.set(key, []);
        }
        this.times.get(key).push(timestamp);
        this.values.get(key).push(value);
    }

    get(key, timestamp) {
        const times = this.times.get(key) ?? [];
        let lo = 0;
        let hi = times.length - 1;
        let found = -1;
        while (lo <= hi) {
            const mid = Math.floor((lo + hi) / 2);
            if (times[mid] <= timestamp) {
                found = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return found === -1 ? '' : this.values.get(key)[found];
    }
}`,
      php: `class TimeMap
{
    private array $times = [];
    private array $values = [];

    public function set(string $key, string $value, int $timestamp): void
    {
        $this->times[$key][] = $timestamp;
        $this->values[$key][] = $value;
    }

    public function get(string $key, int $timestamp): string
    {
        $times = $this->times[$key] ?? [];
        $lo = 0;
        $hi = count($times) - 1;
        $found = -1;
        while ($lo <= $hi) {
            $mid = intdiv($lo + $hi, 2);
            if ($times[$mid] <= $timestamp) {
                $found = $mid;
                $lo = $mid + 1;
            } else {
                $hi = $mid - 1;
            }
        }
        return $found === -1 ? '' : $this->values[$key][$found];
    }
}`,
      java: `import java.util.*;

class TimeMap {
    private Map<String, List<Integer>> times = new HashMap<>();
    private Map<String, List<String>> values = new HashMap<>();

    public void set(String key, String value, int timestamp) {
        times.computeIfAbsent(key, k -> new ArrayList<>()).add(timestamp);
        values.computeIfAbsent(key, k -> new ArrayList<>()).add(value);
    }

    public String get(String key, int timestamp) {
        List<Integer> list = times.getOrDefault(key, new ArrayList<>());
        int lo = 0;
        int hi = list.size() - 1;
        int found = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (list.get(mid) <= timestamp) {
                found = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return found == -1 ? "" : values.get(key).get(found);
    }
}`,
    },
    notes: [
      '"Create the list the first time, then append": Python and JS check with `not in` / `has`. PHP `$this->times[$key][] = ...` creates it on its own. Java uses `computeIfAbsent(key, k -> new ArrayList<>())`, which returns the existing list or creates one.',
      'Reading a list item: `times[mid]` in Python, JS and PHP, but `list.get(mid)` for a Java `List` (square brackets only work on Java arrays).',
      'This binary search remembers the last good position in `found` and keeps searching right, a common pattern for "last value that is <= x".',
      'Python `self.times.get(key, [])` returns a default when the key is missing. JS uses `?? []`, PHP `?? []`, Java `getOrDefault(key, ...)`.',
    ],
  },

  'median-of-two-sorted-arrays': {
    problem: 'You get two sorted lists `nums1` and `nums2`. Return the median of all their numbers together: the middle value, or the average of the two middle values when the total count is even.',
    example: { input: 'nums1 = [1, 3], nums2 = [2, 4]', output: '2.5', why: 'Together they are `[1, 2, 3, 4]`; the median is `(2 + 3) / 2`.' },
    idea: 'The easiest version to read: merge the two lists like in merge sort (two pointers, always take the smaller front value) until you reach the middle, then read the median. It is O(m + n). Interviews ask for O(log(m + n)): binary search on how many numbers to take from the shorter list so that the left halves of both lists together hold exactly half of all numbers.',
    complexity: { time: 'O(m + n) for this version', space: 'O(m + n)' },
    code: {
      python: `def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:
    merged = []
    i, j = 0, 0
    while i < len(nums1) or j < len(nums2):
        if j == len(nums2) or (i < len(nums1) and nums1[i] <= nums2[j]):
            merged.append(nums1[i])
            i += 1
        else:
            merged.append(nums2[j])
            j += 1
    n = len(merged)
    if n % 2 == 1:
        return float(merged[n // 2])
    return (merged[n // 2 - 1] + merged[n // 2]) / 2`,
      javascript: `function findMedianSortedArrays(nums1, nums2) {
    const merged = [];
    let i = 0;
    let j = 0;
    while (i < nums1.length || j < nums2.length) {
        if (j === nums2.length || (i < nums1.length && nums1[i] <= nums2[j])) {
            merged.push(nums1[i]);
            i++;
        } else {
            merged.push(nums2[j]);
            j++;
        }
    }
    const n = merged.length;
    if (n % 2 === 1) {
        return merged[Math.floor(n / 2)];
    }
    return (merged[n / 2 - 1] + merged[n / 2]) / 2;
}`,
      php: `function findMedianSortedArrays(array $nums1, array $nums2): float
{
    $merged = [];
    $i = 0;
    $j = 0;
    while ($i < count($nums1) || $j < count($nums2)) {
        if ($j === count($nums2) || ($i < count($nums1) && $nums1[$i] <= $nums2[$j])) {
            $merged[] = $nums1[$i];
            $i++;
        } else {
            $merged[] = $nums2[$j];
            $j++;
        }
    }
    $n = count($merged);
    if ($n % 2 === 1) {
        return $merged[intdiv($n, 2)];
    }
    return ($merged[$n / 2 - 1] + $merged[$n / 2]) / 2;
}`,
      java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        int[] merged = new int[nums1.length + nums2.length];
        int i = 0;
        int j = 0;
        int k = 0;
        while (i < nums1.length || j < nums2.length) {
            if (j == nums2.length || (i < nums1.length && nums1[i] <= nums2[j])) {
                merged[k++] = nums1[i++];
            } else {
                merged[k++] = nums2[j++];
            }
        }
        int n = merged.length;
        if (n % 2 == 1) {
            return merged[n / 2];
        }
        return (merged[n / 2 - 1] + merged[n / 2]) / 2.0;
    }
}`,
    },
    notes: [
      'Getting a decimal average: Python `/` and JS `/` always can give decimals. PHP `/` gives a float when it does not divide evenly. Java `int / 2` would drop the `.5`, so it divides by `2.0` to force a `double`.',
      'Java `merged[k++] = nums1[i++]` uses the value of `k` and `i` first and then adds 1 to each. Python has no `++`, so it writes the two steps on separate lines.',
      'The `if` guards the empty case: `j == len(nums2)` is checked first, so `nums2[j]` is never read past the end. All four languages stop evaluating `or` / `||` as soon as the left side is true.',
    ],
  },
}
