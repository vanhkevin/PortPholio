import type { CodeReading } from './types'

// JavaScript has no built-in heap, so JS solutions that need one end with this small class.
const JS_HEAP = `// JS has no built-in heap: a small binary heap.
// compare(a, b) < 0 means a comes out before b.
class Heap {
    constructor(compare) {
        this.items = [];
        this.compare = compare;
    }

    size() {
        return this.items.length;
    }

    peek() {
        return this.items[0];
    }

    push(value) {
        const items = this.items;
        items.push(value);
        let i = items.length - 1;
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.compare(items[i], items[parent]) >= 0) {
                break;
            }
            [items[i], items[parent]] = [items[parent], items[i]];
            i = parent;
        }
    }

    pop() {
        const items = this.items;
        const top = items[0];
        const last = items.pop();
        if (items.length > 0) {
            items[0] = last;
            let i = 0;
            while (true) {
                const left = 2 * i + 1;
                const right = left + 1;
                let first = i;
                if (left < items.length && this.compare(items[left], items[first]) < 0) {
                    first = left;
                }
                if (right < items.length && this.compare(items[right], items[first]) < 0) {
                    first = right;
                }
                if (first === i) {
                    break;
                }
                [items[i], items[first]] = [items[first], items[i]];
                i = first;
            }
        }
        return top;
    }
}`

export const HEAP: Record<string, CodeReading> = {
  'kth-largest-element-in-a-stream': {
    problem: 'Design a class `KthLargest(k, nums)` that receives a stream of numbers. Each call `add(val)` adds a number and returns the `k`-th largest number seen so far.',
    example: { input: 'KthLargest(3, [4, 5, 8, 2]), add(3), add(5), add(10), add(9), add(4)', output: '4, 5, 5, 8, 8' },
    idea: 'Keep only the `k` largest numbers in a min-heap. The smallest of them, at the top of the heap, is exactly the `k`-th largest overall. When the heap grows past `k`, remove its smallest item.',
    complexity: { time: 'O(log k) per add', space: 'O(k)' },
    code: {
      python: `import heapq


class KthLargest:
    def __init__(self, k: int, nums: list[int]):
        self.k = k
        self.heap = []
        for n in nums:
            self.add(n)

    def add(self, val: int) -> int:
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]`,
      javascript: `class KthLargest {
    constructor(k, nums) {
        this.k = k;
        this.heap = new Heap((a, b) => a - b);
        for (const n of nums) {
            this.add(n);
        }
    }

    add(val) {
        this.heap.push(val);
        if (this.heap.size() > this.k) {
            this.heap.pop();
        }
        return this.heap.peek();
    }
}

${JS_HEAP}`,
      php: `class KthLargest
{
    private SplMinHeap $heap;

    public function __construct(private int $k, array $nums)
    {
        $this->heap = new SplMinHeap();
        foreach ($nums as $n) {
            $this->add($n);
        }
    }

    public function add(int $val): int
    {
        $this->heap->insert($val);
        if (count($this->heap) > $this->k) {
            $this->heap->extract();
        }
        return $this->heap->top();
    }
}`,
      java: `import java.util.*;

class KthLargest {
    private final int k;
    private final PriorityQueue<Integer> heap = new PriorityQueue<>();

    public KthLargest(int k, int[] nums) {
        this.k = k;
        for (int n : nums) {
            add(n);
        }
    }

    public int add(int val) {
        heap.offer(val);
        if (heap.size() > k) {
            heap.poll();
        }
        return heap.peek();
    }
}`,
    },
    notes: [
      'Heaps per language: Python `heapq` (functions that treat a plain list as a min-heap), PHP `SplMinHeap` / `SplMaxHeap`, Java `PriorityQueue` (a min-heap by default). JS has none; LeetCode preloads `MinPriorityQueue`, but plain JS needs a class like the one at the bottom.',
      'The same three operations everywhere: add (`heappush`, `push`, `insert`, `offer`), remove the top (`heappop`, `pop`, `extract`, `poll`) and look at the top (`heap[0]`, `peek`, `top`, `peek`).',
      'Python `heapq` is not a class: you call `heapq.heappush(self.heap, val)` and pass the list each time.',
    ],
  },

  'last-stone-weight': {
    problem: 'You get the weights of some stones. Each turn, smash the two heaviest together: if they weigh the same both are destroyed, otherwise the lighter is destroyed and the heavier loses the lighter\'s weight. Return the weight of the last stone, or `0` if none is left.',
    example: { input: 'stones = [2, 7, 4, 1, 8, 1]', output: '1', why: '8 and 7 → 1; 4 and 2 → 2; 2 and 1 → 1; 1 and 1 → 0; one stone of weight 1 is left.' },
    idea: 'A max-heap always gives the two heaviest stones in O(log n). Pop two, push back the difference if it is not zero, and repeat until at most one stone is left.',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    code: {
      python: `import heapq


def last_stone_weight(stones: list[int]) -> int:
    heap = [-s for s in stones]  # heapq is a min-heap, so store negatives
    heapq.heapify(heap)
    while len(heap) > 1:
        first = -heapq.heappop(heap)
        second = -heapq.heappop(heap)
        if first != second:
            heapq.heappush(heap, -(first - second))
    return -heap[0] if heap else 0`,
      javascript: `function lastStoneWeight(stones) {
    const heap = new Heap((a, b) => b - a);
    for (const s of stones) {
        heap.push(s);
    }
    while (heap.size() > 1) {
        const first = heap.pop();
        const second = heap.pop();
        if (first !== second) {
            heap.push(first - second);
        }
    }
    return heap.size() > 0 ? heap.peek() : 0;
}

${JS_HEAP}`,
      php: `function lastStoneWeight(array $stones): int
{
    $heap = new SplMaxHeap();
    foreach ($stones as $s) {
        $heap->insert($s);
    }
    while (count($heap) > 1) {
        $first = $heap->extract();
        $second = $heap->extract();
        if ($first !== $second) {
            $heap->insert($first - $second);
        }
    }
    return count($heap) > 0 ? $heap->top() : 0;
}`,
      java: `import java.util.*;

class Solution {
    public int lastStoneWeight(int[] stones) {
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int s : stones) {
            heap.offer(s);
        }
        while (heap.size() > 1) {
            int first = heap.poll();
            int second = heap.poll();
            if (first != second) {
                heap.offer(first - second);
            }
        }
        return heap.isEmpty() ? 0 : heap.peek();
    }
}`,
    },
    notes: [
      'Getting a max-heap: Python `heapq` only does min-heaps, so the code stores negative numbers and flips the sign back when reading. PHP has `SplMaxHeap`, Java passes `Collections.reverseOrder()`, JS passes the comparator `(a, b) => b - a`.',
      'Python `heapq.heapify(list)` turns a whole list into a heap in O(n), faster than pushing items one by one.',
      'Python `-heap[0] if heap else 0`: an empty list counts as false, so this reads "the top, or 0 when empty".',
    ],
  },

  'k-closest-points-to-origin': {
    problem: 'You get a list of points `[x, y]` and a number `k`. Return the `k` points closest to the origin `(0, 0)`. The answer is unique and can be in any order.',
    example: { input: 'points = [[3, 3], [5, -1], [-2, 4]], k = 2', output: '[[3, 3], [-2, 4]]', why: 'Squared distances are 18, 26 and 20.' },
    idea: 'Sort the points by squared distance `x² + y²` and take the first `k`. No square root is needed: if `a² < b²` then `a < b` for distances. A max-heap of size `k` gives O(n log k) when `k` is much smaller than `n`.',
    complexity: { time: 'O(n log n)', space: 'O(log n) for the sort' },
    code: {
      python: `def k_closest(points: list[list[int]], k: int) -> list[list[int]]:
    points.sort(key=lambda p: p[0] * p[0] + p[1] * p[1])
    return points[:k]`,
      javascript: `function kClosest(points, k) {
    const dist = (p) => p[0] * p[0] + p[1] * p[1];
    points.sort((a, b) => dist(a) - dist(b));
    return points.slice(0, k);
}`,
      php: `function kClosest(array $points, int $k): array
{
    $dist = fn(array $p): int => $p[0] * $p[0] + $p[1] * $p[1];
    usort($points, fn($a, $b) => $dist($a) <=> $dist($b));
    return array_slice($points, 0, $k);
}`,
      java: `import java.util.*;

class Solution {
    public int[][] kClosest(int[][] points, int k) {
        Arrays.sort(points, (a, b) -> (a[0] * a[0] + a[1] * a[1]) - (b[0] * b[0] + b[1] * b[1]));
        return Arrays.copyOfRange(points, 0, k);
    }
}`,
    },
    notes: [
      'Sorting by a computed value: Python gives a `key` function; JS, PHP and Java give a comparator that returns a negative number, zero or a positive number.',
      'PHP arrow function `fn($a, $b) => ...` can read `$dist` from outside without `use`; a classic `function () use ($dist)` would need it.',
      'Java `Arrays.copyOfRange(points, 0, k)` is the slice; Python `points[:k]`, JS `slice(0, k)`, PHP `array_slice($points, 0, $k)`.',
      'The JS and Python versions sort the caller\'s list in place. PHP sorts a copy, because PHP arrays are passed by value.',
    ],
  },

  'kth-largest-element-in-an-array': {
    problem: 'You get a list `nums` and a number `k`. Return the `k`-th largest element in sorted order (not the `k`-th distinct one). Try to do better than sorting the whole list.',
    example: { input: 'nums = [3, 2, 1, 5, 6, 4], k = 2', output: '5' },
    idea: 'Same trick as Kth Largest in a Stream: keep a min-heap of the `k` largest numbers seen. After all numbers, its top is the answer. Quickselect is another option with O(n) average time.',
    complexity: { time: 'O(n log k)', space: 'O(k)' },
    code: {
      python: `import heapq


def find_kth_largest(nums: list[int], k: int) -> int:
    heap = []
    for n in nums:
        heapq.heappush(heap, n)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
      javascript: `function findKthLargest(nums, k) {
    const heap = new Heap((a, b) => a - b);
    for (const n of nums) {
        heap.push(n);
        if (heap.size() > k) {
            heap.pop();
        }
    }
    return heap.peek();
}

${JS_HEAP}`,
      php: `function findKthLargest(array $nums, int $k): int
{
    $heap = new SplMinHeap();
    foreach ($nums as $n) {
        $heap->insert($n);
        if (count($heap) > $k) {
            $heap->extract();
        }
    }
    return $heap->top();
}`,
      java: `import java.util.*;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int n : nums) {
            heap.offer(n);
            if (heap.size() > k) {
                heap.poll();
            }
        }
        return heap.peek();
    }
}`,
    },
    notes: [
      'Notice the pattern "min-heap of size k for the k largest". It looks backwards at first; read it as "the heap keeps the winners, and the weakest winner sits on top".',
      'The simplest correct answer is to sort and pick `nums[len(nums) - k]`. It is fine to say that first in an interview, then improve it.',
    ],
  },

  'task-scheduler': {
    problem: 'You get a list of CPU tasks (letters) and a cooldown `n`: the same letter must have at least `n` other slots between two runs. Each slot runs one task or stays idle. Return the minimum number of slots to run every task.',
    example: { input: 'tasks = ["A", "A", "A", "B", "B", "B"], n = 2', output: '8', why: '`A B idle A B idle A B`.' },
    idea: 'The most frequent task decides the shape. With `maxCount` copies, you need `maxCount - 1` full blocks of length `n + 1`, then a last block holding every task that ties for the top count. If there are so many different tasks that no idle slot is needed, the answer is just the number of tasks. A heap simulation gives the same answer but is longer.',
    complexity: { time: 'O(n)', space: 'O(26)' },
    code: {
      python: `def least_interval(tasks: list[str], n: int) -> int:
    count = {}
    for task in tasks:
        count[task] = count.get(task, 0) + 1
    max_count = max(count.values())
    tied = sum(1 for c in count.values() if c == max_count)
    return max(len(tasks), (max_count - 1) * (n + 1) + tied)`,
      javascript: `function leastInterval(tasks, n) {
    const count = new Map();
    for (const task of tasks) {
        count.set(task, (count.get(task) ?? 0) + 1);
    }
    const maxCount = Math.max(...count.values());
    const tied = [...count.values()].filter((c) => c === maxCount).length;
    return Math.max(tasks.length, (maxCount - 1) * (n + 1) + tied);
}`,
      php: `function leastInterval(array $tasks, int $n): int
{
    $count = array_count_values($tasks);
    $maxCount = max($count);
    $tied = count(array_filter($count, fn($c) => $c === $maxCount));
    return max(count($tasks), ($maxCount - 1) * ($n + 1) + $tied);
}`,
      java: `class Solution {
    public int leastInterval(char[] tasks, int n) {
        int[] count = new int[26];
        for (char task : tasks) {
            count[task - 'A']++;
        }
        int maxCount = 0;
        for (int c : count) {
            maxCount = Math.max(maxCount, c);
        }
        int tied = 0;
        for (int c : count) {
            if (c == maxCount) {
                tied++;
            }
        }
        return Math.max(tasks.length, (maxCount - 1) * (n + 1) + tied);
    }
}`,
    },
    notes: [
      'Counting items: PHP has it built in with `array_count_values($tasks)`. Python could use `collections.Counter(tasks)`; this version uses a plain dict to match the others.',
      'Counting matches: Python `sum(1 for c in ... if ...)`, JS `filter(...).length`, PHP `count(array_filter(...))`, Java a loop.',
      'Java gets tasks as `char[]`, so it counts in an `int[26]` indexed by `task - \'A\'`.',
    ],
  },

  'design-twitter': {
    problem: 'Design a small Twitter: `postTweet(userId, tweetId)`, `getNewsFeed(userId)` (the 10 most recent tweet ids from the user and the people they follow, newest first), `follow(followerId, followeeId)` and `unfollow(followerId, followeeId)`.',
    example: { input: 'postTweet(1, 5), getNewsFeed(1), follow(1, 2), postTweet(2, 6), getNewsFeed(1), unfollow(1, 2), getNewsFeed(1)', output: '[5], [6, 5], [5]' },
    idea: 'Give every tweet a growing timestamp. Store each user\'s tweets as `(time, id)` pairs and each user\'s followees as a set. For the feed, collect the tweets of the user and their followees, sort by time from newest, and take 10. A heap that merges the users\' lists would avoid sorting everything, but this version is easier to read.',
    complexity: { time: 'feed O(T log T), T = tweets of those users; others O(1)', space: 'O(users + tweets + follows)' },
    code: {
      python: `class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = {}  # user -> list of (time, tweet id)
        self.following = {}  # user -> set of followees

    def post_tweet(self, user_id: int, tweet_id: int) -> None:
        self.time += 1
        self.tweets.setdefault(user_id, []).append((self.time, tweet_id))

    def get_news_feed(self, user_id: int) -> list[int]:
        users = self.following.get(user_id, set()) | {user_id}
        feed = []
        for user in users:
            feed.extend(self.tweets.get(user, []))
        feed.sort(reverse=True)
        return [tweet_id for _, tweet_id in feed[:10]]

    def follow(self, follower_id: int, followee_id: int) -> None:
        self.following.setdefault(follower_id, set()).add(followee_id)

    def unfollow(self, follower_id: int, followee_id: int) -> None:
        self.following.get(follower_id, set()).discard(followee_id)`,
      javascript: `class Twitter {
    constructor() {
        this.time = 0;
        this.tweets = new Map(); // user -> list of [time, tweet id]
        this.following = new Map(); // user -> set of followees
    }

    postTweet(userId, tweetId) {
        this.time++;
        if (!this.tweets.has(userId)) {
            this.tweets.set(userId, []);
        }
        this.tweets.get(userId).push([this.time, tweetId]);
    }

    getNewsFeed(userId) {
        const users = new Set(this.following.get(userId) ?? []);
        users.add(userId);
        const feed = [];
        for (const user of users) {
            feed.push(...(this.tweets.get(user) ?? []));
        }
        feed.sort((a, b) => b[0] - a[0]);
        return feed.slice(0, 10).map(([, tweetId]) => tweetId);
    }

    follow(followerId, followeeId) {
        if (!this.following.has(followerId)) {
            this.following.set(followerId, new Set());
        }
        this.following.get(followerId).add(followeeId);
    }

    unfollow(followerId, followeeId) {
        this.following.get(followerId)?.delete(followeeId);
    }
}`,
      php: `class Twitter
{
    private int $time = 0;
    private array $tweets = []; // user -> list of [time, tweet id]
    private array $following = []; // user -> [followee => true]

    public function postTweet(int $userId, int $tweetId): void
    {
        $this->time++;
        $this->tweets[$userId][] = [$this->time, $tweetId];
    }

    public function getNewsFeed(int $userId): array
    {
        $users = array_keys($this->following[$userId] ?? []);
        $users[] = $userId;
        $feed = [];
        foreach (array_unique($users) as $user) {
            array_push($feed, ...($this->tweets[$user] ?? []));
        }
        usort($feed, fn($a, $b) => $b[0] <=> $a[0]);
        return array_map(fn($t) => $t[1], array_slice($feed, 0, 10));
    }

    public function follow(int $followerId, int $followeeId): void
    {
        $this->following[$followerId][$followeeId] = true;
    }

    public function unfollow(int $followerId, int $followeeId): void
    {
        unset($this->following[$followerId][$followeeId]);
    }
}`,
      java: `import java.util.*;

class Twitter {
    private int time = 0;
    private final Map<Integer, List<int[]>> tweets = new HashMap<>(); // user -> list of {time, tweet id}
    private final Map<Integer, Set<Integer>> following = new HashMap<>(); // user -> set of followees

    public void postTweet(int userId, int tweetId) {
        time++;
        tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[] {time, tweetId});
    }

    public List<Integer> getNewsFeed(int userId) {
        Set<Integer> users = new HashSet<>(following.getOrDefault(userId, new HashSet<>()));
        users.add(userId);
        List<int[]> feed = new ArrayList<>();
        for (int user : users) {
            feed.addAll(tweets.getOrDefault(user, new ArrayList<>()));
        }
        feed.sort((a, b) -> b[0] - a[0]);
        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < Math.min(10, feed.size()); i++) {
            result.add(feed.get(i)[1]);
        }
        return result;
    }

    public void follow(int followerId, int followeeId) {
        following.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId);
    }

    public void unfollow(int followerId, int followeeId) {
        Set<Integer> set = following.get(followerId);
        if (set != null) {
            set.remove(followeeId);
        }
    }
}`,
    },
    notes: [
      'Set union: Python `set_a | {user_id}`. JS copies the set with `new Set(...)` and adds. PHP stores followees as keys (`[$followee => true]`) and reads them with `array_keys`. Java copies into a `new HashSet<>(...)` and adds.',
      'Removing safely when the key may be missing: Python `discard` (no error if absent), JS optional chaining `?.delete(...)`, PHP `unset` (silent if absent), Java checks for `null` first.',
      'Appending a whole list: Python `extend`, JS `push(...list)`, PHP `array_push($feed, ...$list)`, Java `addAll`.',
      'Sorting pairs: Python sorts tuples by the first item, then the second, with no comparator needed (`reverse=True` = newest first). The others compare `b[0] - a[0]` by hand.',
    ],
  },

  'find-median-from-data-stream': {
    problem: 'Design a `MedianFinder` with `addNum(num)`, which adds a number from a stream, and `findMedian()`, which returns the median of all numbers so far (the average of the two middle values when the count is even).',
    example: { input: 'addNum(1), addNum(2), findMedian(), addNum(3), findMedian()', output: '1.5, 2.0' },
    idea: 'Split the numbers into two halves. A max-heap `low` holds the smaller half and a min-heap `high` the larger half, with `low` allowed one extra item. Each new number goes through `low` into `high`, and if `high` gets bigger it gives its smallest back. The median is then the top of `low`, or the average of both tops.',
    complexity: { time: 'add O(log n), median O(1)', space: 'O(n)' },
    code: {
      python: `import heapq


class MedianFinder:
    def __init__(self):
        self.low = []  # max-heap (stored as negatives): the smaller half
        self.high = []  # min-heap: the larger half

    def add_num(self, num: int) -> None:
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def find_median(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2`,
      javascript: `class MedianFinder {
    constructor() {
        this.low = new Heap((a, b) => b - a); // max-heap: the smaller half
        this.high = new Heap((a, b) => a - b); // min-heap: the larger half
    }

    addNum(num) {
        this.low.push(num);
        this.high.push(this.low.pop());
        if (this.high.size() > this.low.size()) {
            this.low.push(this.high.pop());
        }
    }

    findMedian() {
        if (this.low.size() > this.high.size()) {
            return this.low.peek();
        }
        return (this.low.peek() + this.high.peek()) / 2;
    }
}

${JS_HEAP}`,
      php: `class MedianFinder
{
    private SplMaxHeap $low; // the smaller half
    private SplMinHeap $high; // the larger half

    public function __construct()
    {
        $this->low = new SplMaxHeap();
        $this->high = new SplMinHeap();
    }

    public function addNum(int $num): void
    {
        $this->low->insert($num);
        $this->high->insert($this->low->extract());
        if (count($this->high) > count($this->low)) {
            $this->low->insert($this->high->extract());
        }
    }

    public function findMedian(): float
    {
        if (count($this->low) > count($this->high)) {
            return $this->low->top();
        }
        return ($this->low->top() + $this->high->top()) / 2;
    }
}`,
      java: `import java.util.*;

class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder()); // the smaller half
    private final PriorityQueue<Integer> high = new PriorityQueue<>(); // the larger half

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());
        if (high.size() > low.size()) {
            low.offer(high.poll());
        }
    }

    public double findMedian() {
        if (low.size() > high.size()) {
            return low.peek();
        }
        return (low.peek() + high.peek()) / 2.0;
    }
}`,
    },
    notes: [
      'Python max-heap again via negatives: every push stores `-num` and every read flips it back with `-`. It is the part most people misread, so read those lines slowly.',
      'Java `/ 2.0` instead of `/ 2`: two `Integer` values added and divided by `2` would drop the `.5`.',
      'PHP declares the return type `: float`, so returning an integer top is converted to a float automatically (`2` becomes `2.0`).',
    ],
  },
}
