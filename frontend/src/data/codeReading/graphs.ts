import type { CodeReading } from './types'

export const GRAPHS: Record<string, CodeReading> = {
  'number-of-islands': {
    problem: 'You get a grid of `"1"` (land) and `"0"` (water). An island is a group of land cells joined up, down, left or right. Count the islands.',
    example: { input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]', output: '2', why: 'The three cells in the top-left touch each other; the bottom-right cell is alone.' },
    idea: 'Walk over every cell. When you find land, that is a new island: add one, then "sink" the whole island with DFS (turn every connected land cell into water) so you never count it again.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols) for the recursion in the worst case' },
    code: {
      python: `def num_islands(grid: list[list[str]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def sink(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count`,
      javascript: `function numIslands(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    function sink(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] !== '1') {
            return;
        }
        grid[r][c] = '0';
        sink(r + 1, c);
        sink(r - 1, c);
        sink(r, c + 1);
        sink(r, c - 1);
    }

    let count = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                sink(r, c);
            }
        }
    }
    return count;
}`,
      php: `function numIslands(array $grid): int
{
    $rows = count($grid);
    $cols = count($grid[0]);

    $sink = function (int $r, int $c) use (&$sink, &$grid, $rows, $cols): void {
        if ($r < 0 || $r >= $rows || $c < 0 || $c >= $cols || $grid[$r][$c] !== '1') {
            return;
        }
        $grid[$r][$c] = '0';
        $sink($r + 1, $c);
        $sink($r - 1, $c);
        $sink($r, $c + 1);
        $sink($r, $c - 1);
    };

    $count = 0;
    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            if ($grid[$r][$c] === '1') {
                $count++;
                $sink($r, $c);
            }
        }
    }
    return $count;
}`,
      java: `class Solution {
    private char[][] grid;

    public int numIslands(char[][] grid) {
        this.grid = grid;
        int count = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    sink(r, c);
                }
            }
        }
        return count;
    }

    private void sink(int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        sink(r + 1, c);
        sink(r - 1, c);
        sink(r, c + 1);
        sink(r, c - 1);
    }
}`,
    },
    notes: [
      'The cells hold text, not numbers. Java uses a `char` with single quotes: `grid[r][c] == \'1\'`. Writing `"1"` (a String) there does not compile. In PHP, `\'1\'` and `"1"` are the same string.',
      'Side effect: Python, JS and Java change the caller\'s grid. PHP `array $grid` is a copy, so the caller\'s grid stays the same (the closure still needs `&$grid` to change that copy).',
      'The check "outside the grid or not land" comes first, so every call can just try all four neighbours without its own bounds checks.',
      'A huge all-land grid can recurse deeper than Python\'s default limit of 1000 calls (`RecursionError`). A loop with your own stack or queue avoids that.',
    ],
  },

  'max-area-of-island': {
    problem: 'You get a grid of `1` (land) and `0` (water). The area of an island is how many land cells it has (cells join up, down, left or right). Return the biggest area, or `0` if there is no land.',
    example: { input: 'grid = [[1,1,0],[0,1,0],[0,0,1]]', output: '3' },
    idea: 'Same as counting islands, but the DFS returns a number: the area from a cell is `1` plus the areas of its four neighbours. Visited land becomes `0`, so no cell is counted twice. Keep the biggest result.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols) for the recursion in the worst case' },
    code: {
      python: `def max_area_of_island(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])

    def area(r: int, c: int) -> int:
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
            return 0
        grid[r][c] = 0
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1)

    best = 0
    for r in range(rows):
        for c in range(cols):
            best = max(best, area(r, c))
    return best`,
      javascript: `function maxAreaOfIsland(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    function area(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === 0) {
            return 0;
        }
        grid[r][c] = 0;
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1);
    }

    let best = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            best = Math.max(best, area(r, c));
        }
    }
    return best;
}`,
      php: `function maxAreaOfIsland(array $grid): int
{
    $rows = count($grid);
    $cols = count($grid[0]);

    $area = function (int $r, int $c) use (&$area, &$grid, $rows, $cols): int {
        if ($r < 0 || $r >= $rows || $c < 0 || $c >= $cols || $grid[$r][$c] === 0) {
            return 0;
        }
        $grid[$r][$c] = 0;
        return 1 + $area($r + 1, $c) + $area($r - 1, $c) + $area($r, $c + 1) + $area($r, $c - 1);
    };

    $best = 0;
    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            $best = max($best, $area($r, $c));
        }
    }
    return $best;
}`,
      java: `class Solution {
    private int[][] grid;

    public int maxAreaOfIsland(int[][] grid) {
        this.grid = grid;
        int best = 0;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[0].length; c++) {
                best = Math.max(best, area(r, c));
            }
        }
        return best;
    }

    private int area(int r, int c) {
        if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] == 0) {
            return 0;
        }
        grid[r][c] = 0;
        return 1 + area(r + 1, c) + area(r - 1, c) + area(r, c + 1) + area(r, c - 1);
    }
}`,
    },
    notes: [
      'The bigger of two numbers: Python `max(a, b)` and PHP `max($a, $b)` are plain functions; JS and Java use `Math.max`. Java\'s `Math.max` takes exactly two values, the others take any number.',
      'A Java method needs the grid too, so it is saved in a field (`this.grid = grid`). Python, JS and PHP use an inner function that sees the outer variables (PHP lists them in `use`).',
      'Calling `area` on water or a visited cell just returns `0`, so the outer loop can call it on every cell without an `if`.',
    ],
  },

  'clone-graph': {
    problem: 'You get one node of a connected undirected graph. Each node has a value and a list of neighbours. Return a deep copy: new nodes with the same values and the same connections, sharing no node with the original.',
    example: { input: 'adjacency = [[2,4],[1,3],[2,4],[1,3]]', output: '[[2,4],[1,3],[2,4],[1,3]]', why: 'Node 1 links to 2 and 4, node 2 to 1 and 3, and so on: a square. The copy has the same shape, made of new nodes.' },
    idea: 'DFS with a map "old node → its copy". When you reach a node that is already in the map, return its copy (this stops loops). Otherwise create the copy, put it in the map first, then clone every neighbour and add it to the copy\'s list.',
    complexity: { time: 'O(nodes + edges)', space: 'O(nodes)' },
    code: {
      python: `def clone_graph(node: Node | None) -> Node | None:
    if node is None:
        return None
    copies = {}

    def clone(old: Node) -> Node:
        if old in copies:
            return copies[old]
        copy = Node(old.val)
        copies[old] = copy
        for neighbor in old.neighbors:
            copy.neighbors.append(clone(neighbor))
        return copy

    return clone(node)`,
      javascript: `function cloneGraph(node) {
    if (node === null) {
        return null;
    }
    const copies = new Map();

    function clone(old) {
        if (copies.has(old)) {
            return copies.get(old);
        }
        const copy = new Node(old.val);
        copies.set(old, copy);
        for (const neighbor of old.neighbors) {
            copy.neighbors.push(clone(neighbor));
        }
        return copy;
    }

    return clone(node);
}`,
      php: `function cloneGraph(?Node $node): ?Node
{
    if ($node === null) {
        return null;
    }
    $copies = [];

    $clone = function (Node $old) use (&$clone, &$copies): Node {
        $id = spl_object_id($old);
        if (isset($copies[$id])) {
            return $copies[$id];
        }
        $copy = new Node($old->val);
        $copies[$id] = $copy;
        foreach ($old->neighbors as $neighbor) {
            $copy->neighbors[] = $clone($neighbor);
        }
        return $copy;
    };

    return $clone($node);
}`,
      java: `import java.util.*;

class Solution {
    private final Map<Node, Node> copies = new HashMap<>();

    public Node cloneGraph(Node node) {
        if (node == null) {
            return null;
        }
        return clone(node);
    }

    private Node clone(Node old) {
        if (copies.containsKey(old)) {
            return copies.get(old);
        }
        Node copy = new Node(old.val);
        copies.put(old, copy);
        for (Node neighbor : old.neighbors) {
            copy.neighbors.add(clone(neighbor));
        }
        return copy;
    }
}`,
    },
    notes: [
      'Using an object as a map key: a Python `dict`, a JS `Map` and a Java `HashMap` all compare plain objects by identity (the same object in memory), which is what we need. A plain JS object `{}` would turn the key into the string `"[object Object]"`, so it must be a `Map`.',
      'PHP array keys can only be ints or strings, so the code uses `spl_object_id($old)`, a number unique to each live object.',
      'The copy goes into the map before its neighbours are cloned. If you add it after, a loop (1 → 2 → 1) recurses forever.',
      'Objects are passed by handle in all four languages: `$copy->neighbors[] = ...` in PHP changes the real node, unlike a PHP array.',
    ],
  },

  'walls-and-gates': {
    problem: 'You get a grid of rooms: `-1` is a wall, `0` is a gate, and `2147483647` is an empty room. Fill each empty room, in place, with the number of steps to its nearest gate (moving up, down, left or right). Rooms that cannot reach a gate stay `2147483647`.',
    example: { input: 'rooms = [[INF,-1,0],[INF,INF,INF]]', output: '[[4,-1,0],[3,2,1]]', why: 'INF = 2147483647. Steps are counted from the gate in the top-right corner.' },
    idea: 'Breadth-first search (BFS) from all gates at once. Put every gate in the queue, then repeatedly take a cell and give each empty neighbour "my distance + 1". BFS reaches cells in order of distance, so the first value written is the shortest; a room that already has a number is never changed again.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols) for the queue' },
    code: {
      python: `from collections import deque


def walls_and_gates(rooms: list[list[int]]) -> None:
    inf = 2147483647
    rows, cols = len(rooms), len(rooms[0])
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if rooms[r][c] == 0:
                queue.append((r, c))

    while queue:
        r, c = queue.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == inf:
                rooms[nr][nc] = rooms[r][c] + 1
                queue.append((nr, nc))`,
      javascript: `function wallsAndGates(rooms) {
    const inf = 2147483647;
    const rows = rooms.length;
    const cols = rooms[0].length;
    const queue = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (rooms[r][c] === 0) {
                queue.push([r, c]);
            }
        }
    }

    let head = 0;
    while (head < queue.length) {
        const [r, c] = queue[head++];
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && rooms[nr][nc] === inf) {
                rooms[nr][nc] = rooms[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }
}`,
      php: `function wallsAndGates(array &$rooms): void
{
    $inf = 2147483647;
    $rows = count($rooms);
    $cols = count($rooms[0]);
    $queue = new SplQueue();
    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            if ($rooms[$r][$c] === 0) {
                $queue->enqueue([$r, $c]);
            }
        }
    }

    while (!$queue->isEmpty()) {
        [$r, $c] = $queue->dequeue();
        foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$dr, $dc]) {
            $nr = $r + $dr;
            $nc = $c + $dc;
            if ($nr >= 0 && $nr < $rows && $nc >= 0 && $nc < $cols && $rooms[$nr][$nc] === $inf) {
                $rooms[$nr][$nc] = $rooms[$r][$c] + 1;
                $queue->enqueue([$nr, $nc]);
            }
        }
    }
}`,
      java: `import java.util.*;

class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public void wallsAndGates(int[][] rooms) {
        int inf = Integer.MAX_VALUE;
        int rows = rooms.length;
        int cols = rooms[0].length;
        Deque<int[]> queue = new ArrayDeque<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (rooms[r][c] == 0) {
                    queue.add(new int[] {r, c});
                }
            }
        }

        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            int r = cell[0];
            int c = cell[1];
            for (int[] d : DIRS) {
                int nr = r + d[0];
                int nc = c + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && rooms[nr][nc] == inf) {
                    rooms[nr][nc] = rooms[r][c] + 1;
                    queue.add(new int[] {nr, nc});
                }
            }
        }
    }
}`,
    },
    notes: [
      'A queue in each language: Python `collections.deque` (`append` / `popleft`), PHP `SplQueue` (`enqueue` / `dequeue`), Java `ArrayDeque` (`add` / `poll`). JS has none, so it keeps an array and a `head` index; `queue.shift()` would also work but moves every item, which is slow for big queues.',
      '`2147483647` is the largest 32-bit int, which Java names `Integer.MAX_VALUE`. Python ints have no upper limit, so the code just writes the number.',
      'Changing the caller\'s grid: PHP needs `array &$rooms` (by reference). Without the `&`, PHP fills a copy and the caller sees no change. The other three share the same grid object anyway.',
      'A cell in the queue is a pair: a tuple `(r, c)` in Python, a small array in JS, PHP and Java. Python and JS unpack it in one line (`r, c = ...`, `const [r, c] = ...`), PHP with `[$r, $c] = ...`, Java reads `cell[0]` and `cell[1]`.',
    ],
  },

  'rotting-oranges': {
    problem: 'You get a grid: `0` is empty, `1` is a fresh orange, `2` is a rotten orange. Every minute, each rotten orange rots the fresh oranges next to it (up, down, left, right). Return the minutes until no fresh orange is left, or `-1` if some can never rot.',
    example: { input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4' },
    idea: 'BFS in rounds, one round per minute. Start with all rotten oranges. Each round, every orange in the current list rots its fresh neighbours, and those become the list for the next round. Count the fresh oranges at the start and subtract as they rot: if some are still fresh at the end, return `-1`.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols)' },
    code: {
      python: `def oranges_rotting(grid: list[list[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    rotten = []
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                rotten.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while rotten and fresh > 0:
        next_rotten = []
        for r, c in rotten:
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    next_rotten.append((nr, nc))
        rotten = next_rotten
        minutes += 1
    return minutes if fresh == 0 else -1`,
      javascript: `function orangesRotting(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    let rotten = [];
    let fresh = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) {
                rotten.push([r, c]);
            } else if (grid[r][c] === 1) {
                fresh++;
            }
        }
    }

    let minutes = 0;
    while (rotten.length > 0 && fresh > 0) {
        const nextRotten = [];
        for (const [r, c] of rotten) {
            for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                    grid[nr][nc] = 2;
                    fresh--;
                    nextRotten.push([nr, nc]);
                }
            }
        }
        rotten = nextRotten;
        minutes++;
    }
    return fresh === 0 ? minutes : -1;
}`,
      php: `function orangesRotting(array $grid): int
{
    $rows = count($grid);
    $cols = count($grid[0]);
    $rotten = [];
    $fresh = 0;
    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            if ($grid[$r][$c] === 2) {
                $rotten[] = [$r, $c];
            } elseif ($grid[$r][$c] === 1) {
                $fresh++;
            }
        }
    }

    $minutes = 0;
    while ($rotten && $fresh > 0) {
        $nextRotten = [];
        foreach ($rotten as [$r, $c]) {
            foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$dr, $dc]) {
                $nr = $r + $dr;
                $nc = $c + $dc;
                if ($nr >= 0 && $nr < $rows && $nc >= 0 && $nc < $cols && $grid[$nr][$nc] === 1) {
                    $grid[$nr][$nc] = 2;
                    $fresh--;
                    $nextRotten[] = [$nr, $nc];
                }
            }
        }
        $rotten = $nextRotten;
        $minutes++;
    }
    return $fresh === 0 ? $minutes : -1;
}`,
      java: `import java.util.*;

class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public int orangesRotting(int[][] grid) {
        int rows = grid.length;
        int cols = grid[0].length;
        List<int[]> rotten = new ArrayList<>();
        int fresh = 0;
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == 2) {
                    rotten.add(new int[] {r, c});
                } else if (grid[r][c] == 1) {
                    fresh++;
                }
            }
        }

        int minutes = 0;
        while (!rotten.isEmpty() && fresh > 0) {
            List<int[]> nextRotten = new ArrayList<>();
            for (int[] cell : rotten) {
                for (int[] d : DIRS) {
                    int nr = cell[0] + d[0];
                    int nc = cell[1] + d[1];
                    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;
                        fresh--;
                        nextRotten.add(new int[] {nr, nc});
                    }
                }
            }
            rotten = nextRotten;
            minutes++;
        }
        return fresh == 0 ? minutes : -1;
    }
}`,
    },
    notes: [
      'Two lists instead of one queue: `rotten` is this minute, `next_rotten` is the next minute. That makes counting minutes easy and needs no queue type in any language.',
      '"else if" is spelled three ways: Python `elif`, PHP `elseif` (one word; `else if` also works), JS and Java `else if`.',
      '"Is the list non-empty?": Python `while rotten` and PHP `while ($rotten && ...)` treat an empty list as false. In JS an empty array is truthy, so it must check `rotten.length > 0`; Java needs `!rotten.isEmpty()`.',
      'The condition "if... else": Python `a if cond else b` puts the condition in the middle; the others write `cond ? a : b`.',
    ],
  },

  'pacific-atlantic-water-flow': {
    problem: 'You get a grid of heights. The Pacific Ocean touches the top and left edges, the Atlantic touches the bottom and right edges. Rain flows from a cell to a neighbour (up, down, left, right) with the same or lower height. Return every cell `[r, c]` from which water can reach both oceans.',
    example: { input: 'heights = [[1,2],[4,3]]', output: '[[0,1],[1,0],[1,1]]', why: 'Cell (0,0) can only reach the Pacific: its neighbours are higher.' },
    idea: 'Think backwards: start from the ocean and climb up. DFS from every Pacific edge cell, moving only to neighbours that are the same height or higher, and mark what you reach. Do the same for the Atlantic. Cells marked by both walks are the answer.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols)' },
    code: {
      python: `def pacific_atlantic(heights: list[list[int]]) -> list[list[int]]:
    rows, cols = len(heights), len(heights[0])
    pacific = [[False] * cols for _ in range(rows)]
    atlantic = [[False] * cols for _ in range(rows)]

    def climb(r: int, c: int, seen: list[list[bool]]) -> None:
        seen[r][c] = True
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if (0 <= nr < rows and 0 <= nc < cols and not seen[nr][nc]
                    and heights[nr][nc] >= heights[r][c]):
                climb(nr, nc, seen)

    for r in range(rows):
        climb(r, 0, pacific)
        climb(r, cols - 1, atlantic)
    for c in range(cols):
        climb(0, c, pacific)
        climb(rows - 1, c, atlantic)

    result = []
    for r in range(rows):
        for c in range(cols):
            if pacific[r][c] and atlantic[r][c]:
                result.append([r, c])
    return result`,
      javascript: `function pacificAtlantic(heights) {
    const rows = heights.length;
    const cols = heights[0].length;
    const pacific = Array.from({ length: rows }, () => new Array(cols).fill(false));
    const atlantic = Array.from({ length: rows }, () => new Array(cols).fill(false));

    function climb(r, c, seen) {
        seen[r][c] = true;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen[nr][nc]
                    && heights[nr][nc] >= heights[r][c]) {
                climb(nr, nc, seen);
            }
        }
    }

    for (let r = 0; r < rows; r++) {
        climb(r, 0, pacific);
        climb(r, cols - 1, atlantic);
    }
    for (let c = 0; c < cols; c++) {
        climb(0, c, pacific);
        climb(rows - 1, c, atlantic);
    }

    const result = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }
    return result;
}`,
      php: `function pacificAtlantic(array $heights): array
{
    $rows = count($heights);
    $cols = count($heights[0]);
    $pacific = array_fill(0, $rows, array_fill(0, $cols, false));
    $atlantic = array_fill(0, $rows, array_fill(0, $cols, false));

    $climb = function (int $r, int $c, array &$seen) use (&$climb, $heights, $rows, $cols): void {
        $seen[$r][$c] = true;
        foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$dr, $dc]) {
            $nr = $r + $dr;
            $nc = $c + $dc;
            if ($nr >= 0 && $nr < $rows && $nc >= 0 && $nc < $cols && !$seen[$nr][$nc]
                    && $heights[$nr][$nc] >= $heights[$r][$c]) {
                $climb($nr, $nc, $seen);
            }
        }
    };

    for ($r = 0; $r < $rows; $r++) {
        $climb($r, 0, $pacific);
        $climb($r, $cols - 1, $atlantic);
    }
    for ($c = 0; $c < $cols; $c++) {
        $climb(0, $c, $pacific);
        $climb($rows - 1, $c, $atlantic);
    }

    $result = [];
    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            if ($pacific[$r][$c] && $atlantic[$r][$c]) {
                $result[] = [$r, $c];
            }
        }
    }
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    private int[][] heights;
    private int rows;
    private int cols;

    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        this.heights = heights;
        rows = heights.length;
        cols = heights[0].length;
        boolean[][] pacific = new boolean[rows][cols];
        boolean[][] atlantic = new boolean[rows][cols];

        for (int r = 0; r < rows; r++) {
            climb(r, 0, pacific);
            climb(r, cols - 1, atlantic);
        }
        for (int c = 0; c < cols; c++) {
            climb(0, c, pacific);
            climb(rows - 1, c, atlantic);
        }

        List<List<Integer>> result = new ArrayList<>();
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (pacific[r][c] && atlantic[r][c]) {
                    result.add(List.of(r, c));
                }
            }
        }
        return result;
    }

    private void climb(int r, int c, boolean[][] seen) {
        seen[r][c] = true;
        for (int[] d : DIRS) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !seen[nr][nc]
                    && heights[nr][nc] >= heights[r][c]) {
                climb(nr, nc, seen);
            }
        }
    }
}`,
    },
    notes: [
      'Making a 2-D grid of `false`: Java `new boolean[rows][cols]` (already all `false`), PHP `array_fill` twice. Python needs a comprehension: `[[False] * cols] * rows` would repeat the same row object, so marking one cell marks the whole column. JS has the same trap with `new Array(rows).fill(new Array(cols))`, so it uses `Array.from` with a function.',
      'PHP `array_fill(0, $rows, array_fill(...))` is safe because PHP arrays are copied by value: each row is its own copy.',
      'The PHP closure takes `array &$seen` by reference, so marks made inside reach `$pacific` and `$atlantic`. Without the `&`, every call would mark a throw-away copy.',
      'A long condition split over two lines: Python needs round brackets around it (or a `\\` at the line end); the other languages do not care about line breaks inside `if (...)`.',
    ],
  },

  'surrounded-regions': {
    problem: 'You get a board of `"X"` and `"O"`. Change, in place, every `"O"` that is completely surrounded by `"X"` into `"X"`. An `"O"` that is on the edge, or connected (up, down, left, right) to an `"O"` on the edge, is safe and stays.',
    example: { input: 'board = [["X","X","X"],["X","O","X"],["X","X","O"]]', output: '[["X","X","X"],["X","X","X"],["X","X","O"]]', why: 'The middle `O` is closed in; the corner `O` is on the edge.' },
    idea: 'Find the safe cells instead of the captured ones. DFS from every `"O"` on the edge and mark its whole region as `"S"` (safe). Then one pass over the board: a remaining `"O"` is captured and becomes `"X"`, and every `"S"` goes back to `"O"`.',
    complexity: { time: 'O(rows × cols)', space: 'O(rows × cols) for the recursion in the worst case' },
    code: {
      python: `def solve(board: list[list[str]]) -> None:
    rows, cols = len(board), len(board[0])

    def mark(r: int, c: int) -> None:
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != "O":
            return
        board[r][c] = "S"
        mark(r + 1, c)
        mark(r - 1, c)
        mark(r, c + 1)
        mark(r, c - 1)

    for r in range(rows):
        mark(r, 0)
        mark(r, cols - 1)
    for c in range(cols):
        mark(0, c)
        mark(rows - 1, c)

    for r in range(rows):
        for c in range(cols):
            if board[r][c] == "O":
                board[r][c] = "X"
            elif board[r][c] == "S":
                board[r][c] = "O"`,
      javascript: `function solve(board) {
    const rows = board.length;
    const cols = board[0].length;

    function mark(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== 'O') {
            return;
        }
        board[r][c] = 'S';
        mark(r + 1, c);
        mark(r - 1, c);
        mark(r, c + 1);
        mark(r, c - 1);
    }

    for (let r = 0; r < rows; r++) {
        mark(r, 0);
        mark(r, cols - 1);
    }
    for (let c = 0; c < cols; c++) {
        mark(0, c);
        mark(rows - 1, c);
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === 'O') {
                board[r][c] = 'X';
            } else if (board[r][c] === 'S') {
                board[r][c] = 'O';
            }
        }
    }
}`,
      php: `function solve(array &$board): void
{
    $rows = count($board);
    $cols = count($board[0]);

    $mark = function (int $r, int $c) use (&$mark, &$board, $rows, $cols): void {
        if ($r < 0 || $r >= $rows || $c < 0 || $c >= $cols || $board[$r][$c] !== 'O') {
            return;
        }
        $board[$r][$c] = 'S';
        $mark($r + 1, $c);
        $mark($r - 1, $c);
        $mark($r, $c + 1);
        $mark($r, $c - 1);
    };

    for ($r = 0; $r < $rows; $r++) {
        $mark($r, 0);
        $mark($r, $cols - 1);
    }
    for ($c = 0; $c < $cols; $c++) {
        $mark(0, $c);
        $mark($rows - 1, $c);
    }

    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            if ($board[$r][$c] === 'O') {
                $board[$r][$c] = 'X';
            } elseif ($board[$r][$c] === 'S') {
                $board[$r][$c] = 'O';
            }
        }
    }
}`,
      java: `class Solution {
    private char[][] board;

    public void solve(char[][] board) {
        this.board = board;
        int rows = board.length;
        int cols = board[0].length;
        for (int r = 0; r < rows; r++) {
            mark(r, 0);
            mark(r, cols - 1);
        }
        for (int c = 0; c < cols; c++) {
            mark(0, c);
            mark(rows - 1, c);
        }

        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (board[r][c] == 'O') {
                    board[r][c] = 'X';
                } else if (board[r][c] == 'S') {
                    board[r][c] = 'O';
                }
            }
        }
    }

    private void mark(int r, int c) {
        if (r < 0 || r >= board.length || c < 0 || c >= board[0].length || board[r][c] != 'O') {
            return;
        }
        board[r][c] = 'S';
        mark(r + 1, c);
        mark(r - 1, c);
        mark(r, c + 1);
        mark(r, c - 1);
    }
}`,
    },
    notes: [
      'The PHP function takes `array &$board`, so the caller\'s board is changed in place like in the other three. Inside, the closure also needs `use (&$board)`: two separate `&`, one for each hand-off.',
      'Java compares `char` values with `==` and single quotes (`\'O\'`). For `String` values Java needs `.equals(...)`, because `==` on objects compares identity.',
      'Using a third mark `"S"` avoids a separate "visited" grid: the board itself remembers what was already checked.',
    ],
  },

  'course-schedule': {
    problem: 'There are `numCourses` courses, numbered `0` to `numCourses - 1`. Each pair `[a, b]` in `prerequisites` means "take `b` before `a`". Return `true` if you can finish every course.',
    example: { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', why: 'Each course needs the other first: a cycle.' },
    idea: 'Topological sort (Kahn\'s algorithm). Count for every course how many courses it still needs. Courses that need nothing are ready. Take a ready course, "finish" it, and lower the count of every course that was waiting for it; any that reach `0` become ready. If you finish all courses, there is no cycle.',
    complexity: { time: 'O(courses + prerequisites)', space: 'O(courses + prerequisites)' },
    code: {
      python: `def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    graph = [[] for _ in range(num_courses)]
    needs = [0] * num_courses
    for course, before in prerequisites:
        graph[before].append(course)
        needs[course] += 1

    ready = [c for c in range(num_courses) if needs[c] == 0]
    taken = 0
    while ready:
        before = ready.pop()
        taken += 1
        for course in graph[before]:
            needs[course] -= 1
            if needs[course] == 0:
                ready.append(course)
    return taken == num_courses`,
      javascript: `function canFinish(numCourses, prerequisites) {
    const graph = Array.from({ length: numCourses }, () => []);
    const needs = new Array(numCourses).fill(0);
    for (const [course, before] of prerequisites) {
        graph[before].push(course);
        needs[course]++;
    }

    const ready = [];
    for (let c = 0; c < numCourses; c++) {
        if (needs[c] === 0) {
            ready.push(c);
        }
    }
    let taken = 0;
    while (ready.length > 0) {
        const before = ready.pop();
        taken++;
        for (const course of graph[before]) {
            needs[course]--;
            if (needs[course] === 0) {
                ready.push(course);
            }
        }
    }
    return taken === numCourses;
}`,
      php: `function canFinish(int $numCourses, array $prerequisites): bool
{
    $graph = array_fill(0, $numCourses, []);
    $needs = array_fill(0, $numCourses, 0);
    foreach ($prerequisites as [$course, $before]) {
        $graph[$before][] = $course;
        $needs[$course]++;
    }

    $ready = [];
    for ($c = 0; $c < $numCourses; $c++) {
        if ($needs[$c] === 0) {
            $ready[] = $c;
        }
    }
    $taken = 0;
    while ($ready) {
        $before = array_pop($ready);
        $taken++;
        foreach ($graph[$before] as $course) {
            $needs[$course]--;
            if ($needs[$course] === 0) {
                $ready[] = $course;
            }
        }
    }
    return $taken === $numCourses;
}`,
      java: `import java.util.*;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int c = 0; c < numCourses; c++) {
            graph.add(new ArrayList<>());
        }
        int[] needs = new int[numCourses];
        for (int[] pair : prerequisites) {
            int course = pair[0];
            int before = pair[1];
            graph.get(before).add(course);
            needs[course]++;
        }

        Deque<Integer> ready = new ArrayDeque<>();
        for (int c = 0; c < numCourses; c++) {
            if (needs[c] == 0) {
                ready.push(c);
            }
        }
        int taken = 0;
        while (!ready.isEmpty()) {
            int before = ready.pop();
            taken++;
            for (int course : graph.get(before)) {
                needs[course]--;
                if (needs[course] == 0) {
                    ready.push(course);
                }
            }
        }
        return taken == numCourses;
    }
}`,
    },
    notes: [
      'Unpacking each pair: Python `for course, before in ...`, JS `for (const [course, before] of ...)`, PHP `foreach (... as [$course, $before])`. Java has no unpacking, so it reads `pair[0]` and `pair[1]`.',
      'A list of empty lists: Python `[[] for _ in range(n)]`, JS `Array.from({ length: n }, () => [])`, PHP `array_fill(0, $n, [])`, Java a loop of `graph.add(new ArrayList<>())`. Java `new int[n]` gives zeros for free.',
      'Kahn\'s algorithm works with any order of taking ready courses, so a simple stack (`pop` from the end) is enough. Most write-ups use a queue; both are correct.',
      'PHP `$graph[$before][] = $course` appends to the inner array directly. In Java you must `get` the inner list first: `graph.get(before).add(course)`.',
    ],
  },

  'course-schedule-ii': {
    problem: 'Same setup as Course Schedule: `numCourses` courses and pairs `[a, b]` meaning "take `b` before `a`". Return one order in which you can take all courses, or an empty list if it is impossible. Any valid order is accepted.',
    example: { input: 'numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]', output: '[0,2,1,3]', why: '`[0,1,2,3]` is also correct.' },
    idea: 'Exactly Course Schedule (Kahn\'s algorithm), but write down each course at the moment you take it. That list is a valid order. If it does not contain every course, there was a cycle: return an empty list.',
    complexity: { time: 'O(courses + prerequisites)', space: 'O(courses + prerequisites)' },
    code: {
      python: `def find_order(num_courses: int, prerequisites: list[list[int]]) -> list[int]:
    graph = [[] for _ in range(num_courses)]
    needs = [0] * num_courses
    for course, before in prerequisites:
        graph[before].append(course)
        needs[course] += 1

    ready = [c for c in range(num_courses) if needs[c] == 0]
    order = []
    while ready:
        before = ready.pop()
        order.append(before)
        for course in graph[before]:
            needs[course] -= 1
            if needs[course] == 0:
                ready.append(course)
    return order if len(order) == num_courses else []`,
      javascript: `function findOrder(numCourses, prerequisites) {
    const graph = Array.from({ length: numCourses }, () => []);
    const needs = new Array(numCourses).fill(0);
    for (const [course, before] of prerequisites) {
        graph[before].push(course);
        needs[course]++;
    }

    const ready = [];
    for (let c = 0; c < numCourses; c++) {
        if (needs[c] === 0) {
            ready.push(c);
        }
    }
    const order = [];
    while (ready.length > 0) {
        const before = ready.pop();
        order.push(before);
        for (const course of graph[before]) {
            needs[course]--;
            if (needs[course] === 0) {
                ready.push(course);
            }
        }
    }
    return order.length === numCourses ? order : [];
}`,
      php: `function findOrder(int $numCourses, array $prerequisites): array
{
    $graph = array_fill(0, $numCourses, []);
    $needs = array_fill(0, $numCourses, 0);
    foreach ($prerequisites as [$course, $before]) {
        $graph[$before][] = $course;
        $needs[$course]++;
    }

    $ready = [];
    for ($c = 0; $c < $numCourses; $c++) {
        if ($needs[$c] === 0) {
            $ready[] = $c;
        }
    }
    $order = [];
    while ($ready) {
        $before = array_pop($ready);
        $order[] = $before;
        foreach ($graph[$before] as $course) {
            $needs[$course]--;
            if ($needs[$course] === 0) {
                $ready[] = $course;
            }
        }
    }
    return count($order) === $numCourses ? $order : [];
}`,
      java: `import java.util.*;

class Solution {
    public int[] findOrder(int numCourses, int[][] prerequisites) {
        List<List<Integer>> graph = new ArrayList<>();
        for (int c = 0; c < numCourses; c++) {
            graph.add(new ArrayList<>());
        }
        int[] needs = new int[numCourses];
        for (int[] pair : prerequisites) {
            int course = pair[0];
            int before = pair[1];
            graph.get(before).add(course);
            needs[course]++;
        }

        Deque<Integer> ready = new ArrayDeque<>();
        for (int c = 0; c < numCourses; c++) {
            if (needs[c] == 0) {
                ready.push(c);
            }
        }
        int[] order = new int[numCourses];
        int taken = 0;
        while (!ready.isEmpty()) {
            int before = ready.pop();
            order[taken++] = before;
            for (int course : graph.get(before)) {
                needs[course]--;
                if (needs[course] == 0) {
                    ready.push(course);
                }
            }
        }
        return taken == numCourses ? order : new int[0];
    }
}`,
    },
    notes: [
      'Java returns `int[]`, a fixed-size array, so it creates `new int[numCourses]` up front and fills it with a counter (`order[taken++] = before`). The others grow a list and check its length at the end.',
      '`order[taken++] = before` uses the old value of `taken` as the index, then adds one. `++taken` would add first. Python has no `++` at all.',
      'An empty result: Python and JS `[]`, PHP `[]`, Java `new int[0]` (an array of length zero, not `null`).',
    ],
  },

  'graph-valid-tree': {
    problem: 'You get `n` nodes labelled `0` to `n - 1` and a list of undirected `edges`. Return `true` if these edges make one valid tree: every node connected, and no cycle.',
    example: { input: 'n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]', output: 'true' },
    idea: 'A tree with `n` nodes has exactly `n - 1` edges, so check that first. Then use Union-Find: each node starts in its own group, and each edge joins two groups. If an edge connects two nodes that are already in the same group, it closes a cycle. `n - 1` edges and no cycle means everything is connected.',
    complexity: { time: 'O(n + edges), almost; each `find` is nearly constant thanks to path halving', space: 'O(n)' },
    code: {
      python: `def valid_tree(n: int, edges: list[list[int]]) -> bool:
    if len(edges) != n - 1:
        return False
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a == root_b:
            return False
        parent[root_a] = root_b
    return True`,
      javascript: `function validTree(n, edges) {
    if (edges.length !== n - 1) {
        return false;
    }
    const parent = Array.from({ length: n }, (_, i) => i);

    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    for (const [a, b] of edges) {
        const rootA = find(a);
        const rootB = find(b);
        if (rootA === rootB) {
            return false;
        }
        parent[rootA] = rootB;
    }
    return true;
}`,
      php: `function validTree(int $n, array $edges): bool
{
    if (count($edges) !== $n - 1) {
        return false;
    }
    $parent = range(0, $n - 1);

    $find = function (int $x) use (&$parent): int {
        while ($parent[$x] !== $x) {
            $parent[$x] = $parent[$parent[$x]];
            $x = $parent[$x];
        }
        return $x;
    };

    foreach ($edges as [$a, $b]) {
        $rootA = $find($a);
        $rootB = $find($b);
        if ($rootA === $rootB) {
            return false;
        }
        $parent[$rootA] = $rootB;
    }
    return true;
}`,
      java: `class Solution {
    private int[] parent;

    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) {
            return false;
        }
        parent = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        for (int[] edge : edges) {
            int rootA = find(edge[0]);
            int rootB = find(edge[1]);
            if (rootA == rootB) {
                return false;
            }
            parent[rootA] = rootB;
        }
        return true;
    }

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}`,
    },
    notes: [
      'The list `[0, 1, ..., n-1]`: Python `list(range(n))`, JS `Array.from({ length: n }, (_, i) => i)`, PHP `range(0, $n - 1)` (PHP `range` includes the end, Python `range` does not), Java a loop.',
      '`parent[x] = parent[parent[x]]` is "path halving": each step makes a node point to its grandparent, so later `find` calls take fewer steps.',
      'The PHP closure uses `&$parent` because `find` changes the array (path halving). Without the `&`, the changes would be lost after each call, which is still correct but slower.',
      'Python and JS can set two names at once (`root_a, root_b = ...`); PHP and Java use two lines.',
    ],
  },

  'number-of-connected-components-in-an-undirected-graph': {
    problem: 'You get `n` nodes labelled `0` to `n - 1` and a list of undirected `edges`. Return how many connected components (separate groups of linked nodes) the graph has.',
    example: { input: 'n = 5, edges = [[0,1],[1,2],[3,4]]', output: '2', why: 'Groups `{0, 1, 2}` and `{3, 4}`.' },
    idea: 'Union-Find. Start with `n` groups, one per node. For every edge, find the group of each end. If they are different, join them and the number of groups drops by one. If they are the same, the edge changes nothing.',
    complexity: { time: 'O(n + edges), almost', space: 'O(n)' },
    code: {
      python: `def count_components(n: int, edges: list[list[int]]) -> int:
    parent = list(range(n))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    count = n
    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a != root_b:
            parent[root_a] = root_b
            count -= 1
    return count`,
      javascript: `function countComponents(n, edges) {
    const parent = Array.from({ length: n }, (_, i) => i);

    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    let count = n;
    for (const [a, b] of edges) {
        const rootA = find(a);
        const rootB = find(b);
        if (rootA !== rootB) {
            parent[rootA] = rootB;
            count--;
        }
    }
    return count;
}`,
      php: `function countComponents(int $n, array $edges): int
{
    $parent = range(0, $n - 1);

    $find = function (int $x) use (&$parent): int {
        while ($parent[$x] !== $x) {
            $parent[$x] = $parent[$parent[$x]];
            $x = $parent[$x];
        }
        return $x;
    };

    $count = $n;
    foreach ($edges as [$a, $b]) {
        $rootA = $find($a);
        $rootB = $find($b);
        if ($rootA !== $rootB) {
            $parent[$rootA] = $rootB;
            $count--;
        }
    }
    return $count;
}`,
      java: `class Solution {
    private int[] parent;

    public int countComponents(int n, int[][] edges) {
        parent = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        int count = n;
        for (int[] edge : edges) {
            int rootA = find(edge[0]);
            int rootB = find(edge[1]);
            if (rootA != rootB) {
                parent[rootA] = rootB;
                count--;
            }
        }
        return count;
    }

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}`,
    },
    notes: [
      'Same Union-Find as Graph Valid Tree: the `find` function is copied word for word. Learn it once and reuse it.',
      'A DFS from every unvisited node also works: each DFS start is one new component. Union-Find needs no adjacency list, only the edges.',
      'PHP `!==` and JS `!==` compare without type juggling; Java `!=` on two `int` values is a plain number comparison.',
    ],
  },

  'redundant-connection': {
    problem: 'A tree with nodes `1` to `n` had one extra edge added, so it now has exactly one cycle. You get the `n` edges. Return an edge you can remove so the rest is a tree again; if there are several, return the one that appears last in the list.',
    example: { input: 'edges = [[1,2],[1,3],[2,3]]', output: '[2,3]' },
    idea: 'Union-Find, adding edges in order. The first edge whose two ends are already in the same group closes the cycle, so it is the answer. Every edge before it was needed, and it is the last edge of the cycle in the list.',
    complexity: { time: 'O(n), almost', space: 'O(n)' },
    code: {
      python: `def find_redundant_connection(edges: list[list[int]]) -> list[int]:
    parent = list(range(len(edges) + 1))

    def find(x: int) -> int:
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in edges:
        root_a, root_b = find(a), find(b)
        if root_a == root_b:
            return [a, b]
        parent[root_a] = root_b
    return []`,
      javascript: `function findRedundantConnection(edges) {
    const parent = Array.from({ length: edges.length + 1 }, (_, i) => i);

    function find(x) {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    for (const [a, b] of edges) {
        const rootA = find(a);
        const rootB = find(b);
        if (rootA === rootB) {
            return [a, b];
        }
        parent[rootA] = rootB;
    }
    return [];
}`,
      php: `function findRedundantConnection(array $edges): array
{
    $parent = range(0, count($edges));

    $find = function (int $x) use (&$parent): int {
        while ($parent[$x] !== $x) {
            $parent[$x] = $parent[$parent[$x]];
            $x = $parent[$x];
        }
        return $x;
    };

    foreach ($edges as [$a, $b]) {
        $rootA = $find($a);
        $rootB = $find($b);
        if ($rootA === $rootB) {
            return [$a, $b];
        }
        $parent[$rootA] = $rootB;
    }
    return [];
}`,
      java: `class Solution {
    private int[] parent;

    public int[] findRedundantConnection(int[][] edges) {
        parent = new int[edges.length + 1];
        for (int i = 0; i < parent.length; i++) {
            parent[i] = i;
        }

        for (int[] edge : edges) {
            int rootA = find(edge[0]);
            int rootB = find(edge[1]);
            if (rootA == rootB) {
                return edge;
            }
            parent[rootA] = rootB;
        }
        return new int[0];
    }

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}`,
    },
    notes: [
      'Nodes start at `1`, so `parent` gets `n + 1` slots and slot `0` is never used. PHP `range(0, count($edges))` gives exactly `n + 1` numbers because PHP `range` includes the end.',
      'Java returns the `edge` array itself; the others build a new pair `[a, b]`. Both are fine here because nobody changes it later.',
      'The final `return []` never runs for valid input (there is always a cycle), but every language needs a return at the end of the function: Java will not compile without it.',
    ],
  },

  'word-ladder': {
    problem: 'You get `beginWord`, `endWord` and a list of allowed words, all the same length. In one step you change exactly one letter, and the new word must be in the list. Return how many words are in the shortest chain from `beginWord` to `endWord` (counting both ends), or `0` if there is none.',
    example: { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: '5', why: '"hit" → "hot" → "dot" → "dog" → "cog".' },
    idea: 'BFS, one level per step. From each word in the current level, try every position and every letter `a`–`z`. Each new word that is still in the set goes into the next level and is removed from the set, so it is never visited twice. The level where `endWord` shows up gives the length.',
    complexity: { time: 'O(words × length × 26 × length) (building each new string costs its length)', space: 'O(words × length)' },
    code: {
      python: `def ladder_length(begin_word: str, end_word: str, word_list: list[str]) -> int:
    words = set(word_list)
    if end_word not in words:
        return 0
    level = [begin_word]
    steps = 1
    while level:
        next_level = []
        for word in level:
            if word == end_word:
                return steps
            for i in range(len(word)):
                for ch in "abcdefghijklmnopqrstuvwxyz":
                    candidate = word[:i] + ch + word[i + 1:]
                    if candidate in words:
                        words.remove(candidate)
                        next_level.append(candidate)
        level = next_level
        steps += 1
    return 0`,
      javascript: `function ladderLength(beginWord, endWord, wordList) {
    const words = new Set(wordList);
    if (!words.has(endWord)) {
        return 0;
    }
    let level = [beginWord];
    let steps = 1;
    while (level.length > 0) {
        const nextLevel = [];
        for (const word of level) {
            if (word === endWord) {
                return steps;
            }
            for (let i = 0; i < word.length; i++) {
                for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
                    const candidate = word.slice(0, i) + ch + word.slice(i + 1);
                    if (words.has(candidate)) {
                        words.delete(candidate);
                        nextLevel.push(candidate);
                    }
                }
            }
        }
        level = nextLevel;
        steps++;
    }
    return 0;
}`,
      php: `function ladderLength(string $beginWord, string $endWord, array $wordList): int
{
    $words = array_flip($wordList);
    if (!isset($words[$endWord])) {
        return 0;
    }
    $level = [$beginWord];
    $steps = 1;
    while ($level) {
        $nextLevel = [];
        foreach ($level as $word) {
            if ($word === $endWord) {
                return $steps;
            }
            for ($i = 0; $i < strlen($word); $i++) {
                foreach (range('a', 'z') as $ch) {
                    $candidate = substr($word, 0, $i) . $ch . substr($word, $i + 1);
                    if (isset($words[$candidate])) {
                        unset($words[$candidate]);
                        $nextLevel[] = $candidate;
                    }
                }
            }
        }
        $level = $nextLevel;
        $steps++;
    }
    return 0;
}`,
      java: `import java.util.*;

class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        Set<String> words = new HashSet<>(wordList);
        if (!words.contains(endWord)) {
            return 0;
        }
        List<String> level = new ArrayList<>(List.of(beginWord));
        int steps = 1;
        while (!level.isEmpty()) {
            List<String> nextLevel = new ArrayList<>();
            for (String word : level) {
                if (word.equals(endWord)) {
                    return steps;
                }
                for (int i = 0; i < word.length(); i++) {
                    for (char ch = 'a'; ch <= 'z'; ch++) {
                        String candidate = word.substring(0, i) + ch + word.substring(i + 1);
                        if (words.remove(candidate)) {
                            nextLevel.add(candidate);
                        }
                    }
                }
            }
            level = nextLevel;
            steps++;
        }
        return 0;
    }
}`,
    },
    notes: [
      'A set of strings: Python `set(...)`, JS `new Set(...)`, Java `new HashSet<>(...)`. PHP has no set type, so `array_flip` turns the words into array keys and `isset` / `unset` work as "contains" / "remove".',
      'Java `words.remove(candidate)` returns `true` if the word was there, so it checks and removes in one call. Python `remove` raises an error for a missing item (`discard` does not), so Python checks with `in` first.',
      'Cutting a string: Python `word[:i]` and `word[i + 1:]`, JS `slice`, PHP `substr`, Java `substring`. Java compares strings with `.equals`, never `==`.',
      'Looping over letters: Java `for (char ch = \'a\'; ch <= \'z\'; ch++)` works because a `char` is a number; PHP `range(\'a\', \'z\')` builds the letters; Python and JS loop over the string `"abc...z"`.',
    ],
  },
}
