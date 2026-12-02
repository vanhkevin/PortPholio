import { JS_HEAP } from './jsHeap'
import type { CodeReading } from './types'

export const ADVANCED_GRAPHS: Record<string, CodeReading> = {
  'reconstruct-itinerary': {
    problem: 'You get a list of plane tickets `[from, to]`. Using every ticket exactly once, build the full trip. It always starts at `"JFK"`. If several trips are possible, return the one that comes first in alphabetical order (compare the airport list word by word).',
    example: { input: 'tickets = [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]', output: '["JFK","ATL","JFK","SFO","ATL","SFO"]' },
    idea: 'Every ticket is an edge that must be used once: an Euler path (Hierholzer\'s algorithm). Sort each airport\'s destinations so the smallest is taken first. From an airport, keep flying along unused tickets; when an airport has none left, add it to the route. The route is built backwards, so reverse it at the end. A dead end is added first, which is why this still uses every ticket.',
    complexity: { time: 'O(E log E) for sorting, E = number of tickets', space: 'O(E)' },
    code: {
      python: `from collections import defaultdict


def find_itinerary(tickets: list[list[str]]) -> list[str]:
    graph = defaultdict(list)
    for src, dst in tickets:
        graph[src].append(dst)
    for dests in graph.values():
        dests.sort(reverse=True)

    route = []

    def visit(airport: str) -> None:
        while graph[airport]:
            visit(graph[airport].pop())
        route.append(airport)

    visit("JFK")
    return route[::-1]`,
      javascript: `function findItinerary(tickets) {
    const graph = new Map();
    for (const [src, dst] of tickets) {
        if (!graph.has(src)) {
            graph.set(src, []);
        }
        graph.get(src).push(dst);
    }
    for (const dests of graph.values()) {
        dests.sort().reverse();
    }

    const route = [];

    function visit(airport) {
        const dests = graph.get(airport) ?? [];
        while (dests.length > 0) {
            visit(dests.pop());
        }
        route.push(airport);
    }

    visit('JFK');
    return route.reverse();
}`,
      php: `function findItinerary(array $tickets): array
{
    $graph = [];
    foreach ($tickets as [$src, $dst]) {
        $graph[$src][] = $dst;
    }
    foreach (array_keys($graph) as $src) {
        rsort($graph[$src]);
    }

    $route = [];

    $visit = function (string $airport) use (&$visit, &$graph, &$route): void {
        while (!empty($graph[$airport])) {
            $visit(array_pop($graph[$airport]));
        }
        $route[] = $airport;
    };

    $visit('JFK');
    return array_reverse($route);
}`,
      java: `import java.util.*;

class Solution {
    private final Map<String, List<String>> graph = new HashMap<>();
    private final List<String> route = new ArrayList<>();

    public List<String> findItinerary(List<List<String>> tickets) {
        for (List<String> ticket : tickets) {
            graph.computeIfAbsent(ticket.get(0), k -> new ArrayList<>()).add(ticket.get(1));
        }
        for (List<String> dests : graph.values()) {
            dests.sort(Collections.reverseOrder());
        }

        visit("JFK");
        Collections.reverse(route);
        return route;
    }

    private void visit(String airport) {
        List<String> dests = graph.getOrDefault(airport, new ArrayList<>());
        while (!dests.isEmpty()) {
            visit(dests.remove(dests.size() - 1));
        }
        route.add(airport);
    }
}`,
    },
    notes: [
      'Sorting in reverse means the smallest destination sits at the end, where `pop` is cheap. Python `sort(reverse=True)`, JS `sort().reverse()`, PHP `rsort`, Java `sort(Collections.reverseOrder())`.',
      'Python `defaultdict(list)` creates an empty list the first time a key is read, so `graph[airport]` is safe for an airport with no tickets out. JS uses `?? []`, PHP `!empty(...)` (no warning for a missing key), Java `getOrDefault`.',
      'Reversing: Python `route[::-1]` makes a reversed copy, PHP `array_reverse` too. JS `route.reverse()` and Java `Collections.reverse(route)` reverse the list in place.',
      'PHP `$graph[$src][] = $dst` creates the inner array automatically on first use; JS and Java must create it (`set(src, [])`, `computeIfAbsent`).',
    ],
  },

  'min-cost-to-connect-all-points': {
    problem: 'You get points `[x, y]` on a plane. Connecting two points costs their Manhattan distance `|x1 - x2| + |y1 - y2|`. Return the smallest total cost to connect all points, so every point can reach every other one.',
    example: { input: 'points = [[0,0],[2,2],[3,10],[5,2],[7,0]]', output: '20' },
    idea: 'This is a minimum spanning tree. Prim\'s algorithm grows one tree: keep for every point outside the tree the cheapest cost to join it (`dist`). Each round, add the outside point with the smallest `dist`, pay that cost, and update the other points using the new member. Every pair of points is an edge here, so a simple O(n²) scan is the fastest choice; no heap needed.',
    complexity: { time: 'O(n²)', space: 'O(n)' },
    code: {
      python: `def min_cost_connect_points(points: list[list[int]]) -> int:
    n = len(points)
    in_tree = [False] * n
    dist = [float("inf")] * n
    dist[0] = 0
    total = 0
    for _ in range(n):
        u = -1
        for i in range(n):
            if not in_tree[i] and (u == -1 or dist[i] < dist[u]):
                u = i
        in_tree[u] = True
        total += dist[u]
        for v in range(n):
            if not in_tree[v]:
                cost = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1])
                dist[v] = min(dist[v], cost)
    return total`,
      javascript: `function minCostConnectPoints(points) {
    const n = points.length;
    const inTree = new Array(n).fill(false);
    const dist = new Array(n).fill(Infinity);
    dist[0] = 0;
    let total = 0;
    for (let round = 0; round < n; round++) {
        let u = -1;
        for (let i = 0; i < n; i++) {
            if (!inTree[i] && (u === -1 || dist[i] < dist[u])) {
                u = i;
            }
        }
        inTree[u] = true;
        total += dist[u];
        for (let v = 0; v < n; v++) {
            if (!inTree[v]) {
                const cost = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                dist[v] = Math.min(dist[v], cost);
            }
        }
    }
    return total;
}`,
      php: `function minCostConnectPoints(array $points): int
{
    $n = count($points);
    $inTree = array_fill(0, $n, false);
    $dist = array_fill(0, $n, PHP_INT_MAX);
    $dist[0] = 0;
    $total = 0;
    for ($round = 0; $round < $n; $round++) {
        $u = -1;
        for ($i = 0; $i < $n; $i++) {
            if (!$inTree[$i] && ($u === -1 || $dist[$i] < $dist[$u])) {
                $u = $i;
            }
        }
        $inTree[$u] = true;
        $total += $dist[$u];
        for ($v = 0; $v < $n; $v++) {
            if (!$inTree[$v]) {
                $cost = abs($points[$u][0] - $points[$v][0]) + abs($points[$u][1] - $points[$v][1]);
                $dist[$v] = min($dist[$v], $cost);
            }
        }
    }
    return $total;
}`,
      java: `import java.util.*;

class Solution {
    public int minCostConnectPoints(int[][] points) {
        int n = points.length;
        boolean[] inTree = new boolean[n];
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        int total = 0;
        for (int round = 0; round < n; round++) {
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!inTree[i] && (u == -1 || dist[i] < dist[u])) {
                    u = i;
                }
            }
            inTree[u] = true;
            total += dist[u];
            for (int v = 0; v < n; v++) {
                if (!inTree[v]) {
                    int cost = Math.abs(points[u][0] - points[v][0]) + Math.abs(points[u][1] - points[v][1]);
                    dist[v] = Math.min(dist[v], cost);
                }
            }
        }
        return total;
    }
}`,
    },
    notes: [
      '"Not reached yet": Python `float("inf")` and JS `Infinity` are real infinity values. PHP uses `PHP_INT_MAX` and Java `Integer.MAX_VALUE` (the biggest int) so the array stays all ints.',
      'Filling an array: Python `[x] * n`, JS `new Array(n).fill(x)`, PHP `array_fill(0, $n, x)`, Java `Arrays.fill(arr, x)` on an existing array (`new int[n]` starts at `0`).',
      'Absolute value: Python and PHP have a plain `abs`; JS and Java use `Math.abs`.',
      'Python writes `for _ in range(n)` when the counter is not used; the others still name it (`round`).',
    ],
  },

  'network-delay-time': {
    problem: 'There are `n` network nodes labelled `1` to `n`. `times[i] = [u, v, w]` means a signal from `u` reaches `v` after `w` time. A signal starts at node `k`. Return the time until every node has received it, or `-1` if some node never does.',
    example: { input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2', output: '2' },
    idea: 'Dijkstra\'s algorithm. A min-heap holds `(time, node)` pairs, starting with `(0, k)`. Pop the smallest time: the first time a node is popped is its shortest arrival time, so save it and push its neighbours with `time + w`. Nodes popped again later are skipped. The answer is the largest saved time, if all `n` nodes were reached.',
    complexity: { time: 'O(E log E), E = number of edges', space: 'O(n + E)' },
    code: {
      python: `import heapq
from collections import defaultdict


def network_delay_time(times: list[list[int]], n: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))

    best = {}
    heap = [(0, k)]
    while heap:
        time, node = heapq.heappop(heap)
        if node in best:
            continue
        best[node] = time
        for neighbor, w in graph[node]:
            if neighbor not in best:
                heapq.heappush(heap, (time + w, neighbor))
    return max(best.values()) if len(best) == n else -1`,
      javascript: `function networkDelayTime(times, n, k) {
    const graph = new Map();
    for (const [u, v, w] of times) {
        if (!graph.has(u)) {
            graph.set(u, []);
        }
        graph.get(u).push([v, w]);
    }

    const best = new Map();
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([0, k]);
    while (heap.size() > 0) {
        const [time, node] = heap.pop();
        if (best.has(node)) {
            continue;
        }
        best.set(node, time);
        for (const [neighbor, w] of graph.get(node) ?? []) {
            if (!best.has(neighbor)) {
                heap.push([time + w, neighbor]);
            }
        }
    }
    return best.size === n ? Math.max(...best.values()) : -1;
}

${JS_HEAP}`,
      php: `function networkDelayTime(array $times, int $n, int $k): int
{
    $graph = [];
    foreach ($times as [$u, $v, $w]) {
        $graph[$u][] = [$v, $w];
    }

    $best = [];
    $heap = new SplPriorityQueue();
    $heap->insert([0, $k], 0);
    while (!$heap->isEmpty()) {
        [$time, $node] = $heap->extract();
        if (isset($best[$node])) {
            continue;
        }
        $best[$node] = $time;
        foreach ($graph[$node] ?? [] as [$neighbor, $w]) {
            if (!isset($best[$neighbor])) {
                $heap->insert([$time + $w, $neighbor], -($time + $w));
            }
        }
    }
    return count($best) === $n ? max($best) : -1;
}`,
      java: `import java.util.*;

class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        Map<Integer, List<int[]>> graph = new HashMap<>();
        for (int[] t : times) {
            graph.computeIfAbsent(t[0], key -> new ArrayList<>()).add(new int[] {t[1], t[2]});
        }

        Map<Integer, Integer> best = new HashMap<>();
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        heap.add(new int[] {0, k});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int time = top[0];
            int node = top[1];
            if (best.containsKey(node)) {
                continue;
            }
            best.put(node, time);
            for (int[] edge : graph.getOrDefault(node, List.of())) {
                int neighbor = edge[0];
                int w = edge[1];
                if (!best.containsKey(neighbor)) {
                    heap.add(new int[] {time + w, neighbor});
                }
            }
        }
        return best.size() == n ? Collections.max(best.values()) : -1;
    }
}`,
    },
    notes: [
      'Min-heap per language: Python `heapq` on a plain list (tuples compare by their first item), Java `PriorityQueue` with a compare function, JS the small `Heap` class at the bottom. PHP `SplPriorityQueue` always gives the largest priority first, so the code inserts `-time` to get the smallest time out.',
      'The `java` lambda parameter is called `key` because `k` is already used by the method parameter: Java does not allow a lambda to reuse a local name.',
      'The largest value in a map: Python `max(best.values())`, JS `Math.max(...best.values())` (spread the values into arguments), PHP `max($best)` (an array works directly), Java `Collections.max(best.values())`.',
      'Skipping already-finished nodes when popping is "lazy deletion": the heap may hold old, longer times for a node, and they are simply ignored.',
    ],
  },

  'swim-in-rising-water': {
    problem: 'You get an `n × n` grid of different heights. At time `t`, the water level is `t` and you can swim between neighbouring cells (up, down, left, right) if both are at most `t` high; swimming takes no time. Return the earliest time at which you can get from the top-left cell to the bottom-right cell.',
    example: { input: 'grid = [[0,2],[1,3]]', output: '3', why: 'Any path ends at the cell of height `3`, so you must wait until `t = 3`.' },
    idea: 'The cost of a path is its highest cell, and we want the path with the smallest highest cell. Dijkstra with a min-heap of `(time, r, c)`, where `time` = the highest cell on the way so far. Pop the smallest; moving to a neighbour costs `max(time, its height)`. The first time the bottom-right cell is popped, that time is the answer.',
    complexity: { time: 'O(n² log n)', space: 'O(n²)' },
    code: {
      python: `import heapq


def swim_in_water(grid: list[list[int]]) -> int:
    n = len(grid)
    seen = [[False] * n for _ in range(n)]
    seen[0][0] = True
    heap = [(grid[0][0], 0, 0)]
    while heap:
        time, r, c = heapq.heappop(heap)
        if r == n - 1 and c == n - 1:
            return time
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < n and 0 <= nc < n and not seen[nr][nc]:
                seen[nr][nc] = True
                heapq.heappush(heap, (max(time, grid[nr][nc]), nr, nc))
    return -1`,
      javascript: `function swimInWater(grid) {
    const n = grid.length;
    const seen = Array.from({ length: n }, () => new Array(n).fill(false));
    seen[0][0] = true;
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([grid[0][0], 0, 0]);
    while (heap.size() > 0) {
        const [time, r, c] = heap.pop();
        if (r === n - 1 && c === n - 1) {
            return time;
        }
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) {
                seen[nr][nc] = true;
                heap.push([Math.max(time, grid[nr][nc]), nr, nc]);
            }
        }
    }
    return -1;
}

${JS_HEAP}`,
      php: `function swimInWater(array $grid): int
{
    $n = count($grid);
    $seen = array_fill(0, $n, array_fill(0, $n, false));
    $seen[0][0] = true;
    $heap = new SplPriorityQueue();
    $heap->insert([$grid[0][0], 0, 0], -$grid[0][0]);
    while (!$heap->isEmpty()) {
        [$time, $r, $c] = $heap->extract();
        if ($r === $n - 1 && $c === $n - 1) {
            return $time;
        }
        foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$dr, $dc]) {
            $nr = $r + $dr;
            $nc = $c + $dc;
            if ($nr >= 0 && $nr < $n && $nc >= 0 && $nc < $n && !$seen[$nr][$nc]) {
                $seen[$nr][$nc] = true;
                $next = max($time, $grid[$nr][$nc]);
                $heap->insert([$next, $nr, $nc], -$next);
            }
        }
    }
    return -1;
}`,
      java: `import java.util.*;

class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public int swimInWater(int[][] grid) {
        int n = grid.length;
        boolean[][] seen = new boolean[n][n];
        seen[0][0] = true;
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
        heap.add(new int[] {grid[0][0], 0, 0});
        while (!heap.isEmpty()) {
            int[] top = heap.poll();
            int time = top[0];
            int r = top[1];
            int c = top[2];
            if (r == n - 1 && c == n - 1) {
                return time;
            }
            for (int[] d : DIRS) {
                int nr = r + d[0];
                int nc = c + d[1];
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && !seen[nr][nc]) {
                    seen[nr][nc] = true;
                    heap.add(new int[] {Math.max(time, grid[nr][nc]), nr, nc});
                }
            }
        }
        return -1;
    }
}`,
    },
    notes: [
      'A cell is marked `seen` when it is pushed, not when popped. That is safe here: times come out of the heap in rising order, so the first push already has the smallest possible `max(...)` for that cell.',
      'PHP `SplPriorityQueue` keeps the value and the priority apart: `insert(value, priority)`. Python, JS and Java put the priority inside the value as its first item.',
      'Python `heapq` compares whole tuples, so equal times are broken by `r`, then `c`. That never matters for the answer, but it means every part of the tuple must be comparable.',
    ],
  },

  'alien-dictionary': {
    problem: 'An alien language uses lowercase English letters in an unknown order. You get a list of words that is sorted in that alien order. Return a string of all letters that appear, in an order that fits the list. If the list cannot be sorted in any order, return `""`. Any valid order is accepted.',
    example: { input: 'words = ["wrt","wrf","er","ett","rftt"]', output: '"wertf"', why: '"wrt" before "wrf" gives t < f; "wrf" before "er" gives w < e; "er" before "ett" gives r < t; "ett" before "rftt" gives e < r.' },
    idea: 'Compare each pair of neighbouring words. The first position where they differ tells you one rule: "this letter comes before that one". Those rules form a graph, and a valid order is a topological sort (Kahn\'s algorithm, as in Course Schedule). A cycle means no order exists. Also invalid: a longer word placed before its own prefix, like "abc" before "ab".',
    complexity: { time: 'O(total letters in all words)', space: 'O(number of different letters)²' },
    code: {
      python: `def alien_order(words: list[str]) -> str:
    graph = {ch: set() for word in words for ch in word}
    needs = {ch: 0 for ch in graph}
    for i in range(len(words) - 1):
        first, second = words[i], words[i + 1]
        length = min(len(first), len(second))
        if len(first) > len(second) and first[:length] == second:
            return ""
        for j in range(length):
            if first[j] != second[j]:
                if second[j] not in graph[first[j]]:
                    graph[first[j]].add(second[j])
                    needs[second[j]] += 1
                break

    ready = [ch for ch in graph if needs[ch] == 0]
    order = []
    while ready:
        ch = ready.pop()
        order.append(ch)
        for after in graph[ch]:
            needs[after] -= 1
            if needs[after] == 0:
                ready.append(after)
    return "".join(order) if len(order) == len(graph) else ""`,
      javascript: `function alienOrder(words) {
    const graph = new Map();
    const needs = new Map();
    for (const word of words) {
        for (const ch of word) {
            graph.set(ch, new Set());
            needs.set(ch, 0);
        }
    }
    for (let i = 0; i < words.length - 1; i++) {
        const first = words[i];
        const second = words[i + 1];
        const length = Math.min(first.length, second.length);
        if (first.length > second.length && first.slice(0, length) === second) {
            return '';
        }
        for (let j = 0; j < length; j++) {
            if (first[j] !== second[j]) {
                if (!graph.get(first[j]).has(second[j])) {
                    graph.get(first[j]).add(second[j]);
                    needs.set(second[j], needs.get(second[j]) + 1);
                }
                break;
            }
        }
    }

    const ready = [...graph.keys()].filter((ch) => needs.get(ch) === 0);
    const order = [];
    while (ready.length > 0) {
        const ch = ready.pop();
        order.push(ch);
        for (const after of graph.get(ch)) {
            needs.set(after, needs.get(after) - 1);
            if (needs.get(after) === 0) {
                ready.push(after);
            }
        }
    }
    return order.length === graph.size ? order.join('') : '';
}`,
      php: `function alienOrder(array $words): string
{
    $graph = [];
    $needs = [];
    foreach ($words as $word) {
        foreach (str_split($word) as $ch) {
            $graph[$ch] = [];
            $needs[$ch] = 0;
        }
    }
    for ($i = 0; $i < count($words) - 1; $i++) {
        $first = $words[$i];
        $second = $words[$i + 1];
        $length = min(strlen($first), strlen($second));
        if (strlen($first) > strlen($second) && substr($first, 0, $length) === $second) {
            return '';
        }
        for ($j = 0; $j < $length; $j++) {
            if ($first[$j] !== $second[$j]) {
                if (!isset($graph[$first[$j]][$second[$j]])) {
                    $graph[$first[$j]][$second[$j]] = true;
                    $needs[$second[$j]]++;
                }
                break;
            }
        }
    }

    $ready = [];
    foreach ($needs as $ch => $count) {
        if ($count === 0) {
            $ready[] = (string) $ch;
        }
    }
    $order = [];
    while ($ready) {
        $ch = array_pop($ready);
        $order[] = $ch;
        foreach (array_keys($graph[$ch]) as $after) {
            $needs[$after]--;
            if ($needs[$after] === 0) {
                $ready[] = (string) $after;
            }
        }
    }
    return count($order) === count($graph) ? implode('', $order) : '';
}`,
      java: `import java.util.*;

class Solution {
    public String alienOrder(String[] words) {
        Map<Character, Set<Character>> graph = new HashMap<>();
        Map<Character, Integer> needs = new HashMap<>();
        for (String word : words) {
            for (char ch : word.toCharArray()) {
                graph.put(ch, new HashSet<>());
                needs.put(ch, 0);
            }
        }
        for (int i = 0; i < words.length - 1; i++) {
            String first = words[i];
            String second = words[i + 1];
            int length = Math.min(first.length(), second.length());
            if (first.length() > second.length() && first.startsWith(second)) {
                return "";
            }
            for (int j = 0; j < length; j++) {
                if (first.charAt(j) != second.charAt(j)) {
                    if (graph.get(first.charAt(j)).add(second.charAt(j))) {
                        needs.merge(second.charAt(j), 1, Integer::sum);
                    }
                    break;
                }
            }
        }

        Deque<Character> ready = new ArrayDeque<>();
        for (char ch : graph.keySet()) {
            if (needs.get(ch) == 0) {
                ready.push(ch);
            }
        }
        StringBuilder order = new StringBuilder();
        while (!ready.isEmpty()) {
            char ch = ready.pop();
            order.append(ch);
            for (char after : graph.get(ch)) {
                needs.merge(after, -1, Integer::sum);
                if (needs.get(after) == 0) {
                    ready.push(after);
                }
            }
        }
        return order.length() == graph.size() ? order.toString() : "";
    }
}`,
    },
    notes: [
      'Only the first different letter of two neighbouring words tells you anything. The letters after it say nothing, hence the `break`.',
      'Java `set.add(x)` returns `false` if `x` was already there, so one call both checks and adds. The other languages check first so the same rule is not counted twice in `needs`.',
      'PHP has no set type: `$graph[$a][$b] = true` uses array keys as a set, and `array_keys` lists them. The `(string)` cast is a safety habit: PHP turns a digit key like `"1"` into the int `1`.',
      'Building the result string: Python `"".join(order)`, JS `order.join(\'\')`, PHP `implode(\'\', $order)`, Java a `StringBuilder` (adding to a Java `String` in a loop makes a new string each time).',
      'Python `{ch: set() for word in words for ch in word}` is one comprehension with two `for` parts, read left to right like nested loops.',
    ],
  },

  'cheapest-flights-within-k-stops': {
    problem: 'There are `n` cities and a list of flights `[from, to, price]`. Return the cheapest price from city `src` to city `dst` using at most `k` stops in between (so at most `k + 1` flights). Return `-1` if there is no such route.',
    example: { input: 'n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1', output: '700', why: '0 → 1 → 3 costs 700. 0 → 1 → 2 → 3 is cheaper (400) but needs 2 stops.' },
    idea: 'Bellman-Ford, limited to `k + 1` rounds. `prices[city]` is the cheapest cost found so far using the flights taken in earlier rounds. Each round tries every flight once. The new prices are written to a copy, so one round never uses a flight that was itself improved in the same round: after round `r`, `prices` only counts routes with at most `r` flights.',
    complexity: { time: 'O(k × flights)', space: 'O(n)' },
    code: {
      python: `def find_cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:
    inf = float("inf")
    prices = [inf] * n
    prices[src] = 0
    for _ in range(k + 1):
        next_prices = prices[:]
        for u, v, price in flights:
            if prices[u] != inf and prices[u] + price < next_prices[v]:
                next_prices[v] = prices[u] + price
        prices = next_prices
    return -1 if prices[dst] == inf else prices[dst]`,
      javascript: `function findCheapestPrice(n, flights, src, dst, k) {
    const inf = Infinity;
    let prices = new Array(n).fill(inf);
    prices[src] = 0;
    for (let round = 0; round < k + 1; round++) {
        const nextPrices = [...prices];
        for (const [u, v, price] of flights) {
            if (prices[u] !== inf && prices[u] + price < nextPrices[v]) {
                nextPrices[v] = prices[u] + price;
            }
        }
        prices = nextPrices;
    }
    return prices[dst] === inf ? -1 : prices[dst];
}`,
      php: `function findCheapestPrice(int $n, array $flights, int $src, int $dst, int $k): int
{
    $inf = PHP_INT_MAX;
    $prices = array_fill(0, $n, $inf);
    $prices[$src] = 0;
    for ($round = 0; $round < $k + 1; $round++) {
        $nextPrices = $prices;
        foreach ($flights as [$u, $v, $price]) {
            if ($prices[$u] !== $inf && $prices[$u] + $price < $nextPrices[$v]) {
                $nextPrices[$v] = $prices[$u] + $price;
            }
        }
        $prices = $nextPrices;
    }
    return $prices[$dst] === $inf ? -1 : $prices[$dst];
}`,
      java: `class Solution {
    public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
        int inf = Integer.MAX_VALUE;
        int[] prices = new int[n];
        java.util.Arrays.fill(prices, inf);
        prices[src] = 0;
        for (int round = 0; round < k + 1; round++) {
            int[] nextPrices = prices.clone();
            for (int[] f : flights) {
                int u = f[0];
                int v = f[1];
                int price = f[2];
                if (prices[u] != inf && prices[u] + price < nextPrices[v]) {
                    nextPrices[v] = prices[u] + price;
                }
            }
            prices = nextPrices;
        }
        return prices[dst] == inf ? -1 : prices[dst];
    }
}`,
    },
    notes: [
      'Copying the array is the key line. Python `prices[:]`, JS `[...prices]`, Java `prices.clone()`. In PHP a plain `$nextPrices = $prices` already copies, because PHP arrays are values; in the other three that line would only make a second name for the same list.',
      'The `prices[u] != inf` check matters most in Java and PHP: `Integer.MAX_VALUE + price` overflows to a negative number in Java, and `PHP_INT_MAX + $price` turns into a float. Python and JS infinity stays infinity, but the check keeps all four the same.',
      'Java can write `java.util.Arrays.fill(...)` with the full package name instead of an `import` line at the top.',
      'Why not plain Dijkstra? It finds the cheapest route but ignores the stop limit; a cheap route with too many stops would hide a valid, more expensive one.',
    ],
  },
}
