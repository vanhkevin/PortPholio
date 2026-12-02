import type { CodeReading } from './types'

export const STACK: Record<string, CodeReading> = {
  'valid-parentheses': {
    problem: 'You get a string `s` made only of the brackets `( ) [ ] { }`. Return `true` if every opening bracket is closed by the same type of bracket, in the right order.',
    example: { input: 's = "([]{})"', output: 'true', why: 'Every bracket closes the last one that is still open. `"(]"` would be `false`.' },
    idea: 'Push every opening bracket on a stack. When a closing bracket comes, the top of the stack must be its matching opener; pop it. At the end the stack must be empty, or some bracket was never closed.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def is_valid(s: str) -> bool:
    opener_of = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in opener_of:
            if not stack or stack[-1] != opener_of[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return len(stack) == 0`,
      javascript: `function isValid(s) {
    const openerOf = { ')': '(', ']': '[', '}': '{' };
    const stack = [];
    for (const ch of s) {
        if (ch in openerOf) {
            if (stack.length === 0 || stack[stack.length - 1] !== openerOf[ch]) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(ch);
        }
    }
    return stack.length === 0;
}`,
      php: `function isValid(string $s): bool
{
    $openerOf = [')' => '(', ']' => '[', '}' => '{'];
    $stack = [];
    foreach (str_split($s) as $ch) {
        if (isset($openerOf[$ch])) {
            if (empty($stack) || end($stack) !== $openerOf[$ch]) {
                return false;
            }
            array_pop($stack);
        } else {
            $stack[] = $ch;
        }
    }
    return empty($stack);
}`,
      java: `import java.util.*;

class Solution {
    public boolean isValid(String s) {
        Map<Character, Character> openerOf = Map.of(')', '(', ']', '[', '}', '{');
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (openerOf.containsKey(ch)) {
                if (stack.isEmpty() || stack.peek() != openerOf.get(ch)) {
                    return false;
                }
                stack.pop();
            } else {
                stack.push(ch);
            }
        }
        return stack.isEmpty();
    }
}`,
    },
    notes: [
      'A small fixed map: Python dict literal `{")": "("}`, JS object literal `{ \')\': \'(\' }`, PHP array with `=>`, and Java `Map.of(key, value, key, value, ...)`.',
      'A stack is a plain list in Python, JS and PHP: push with `append` / `push` / `$stack[] =`, pop with `pop()` / `array_pop`. Java uses `ArrayDeque` with `push`, `pop` and `peek` (look at the top).',
      'Looking at the top: `stack[-1]` (Python), `stack[stack.length - 1]` (JS), `end($stack)` (PHP) and `stack.peek()` (Java).',
      'Java `stack.peek() != openerOf.get(ch)` compares two `Character` objects. It works here because Java keeps one shared object for each common character (codes 0–127), but `.equals(...)` is the safe habit.',
    ],
  },

  'min-stack': {
    problem: 'Design a stack class with `push(val)`, `pop()`, `top()` and `getMin()`. Every operation must run in O(1) time; `getMin` returns the smallest value currently in the stack.',
    example: { input: 'push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()', output: 'getMin() = -3, top() = 0, getMin() = -2' },
    idea: 'Keep a second stack beside the normal one. Each time you push, also push "the minimum so far" onto it: the smaller of the new value and the old minimum. Popping pops both stacks, so the top of the second stack is always the current minimum.',
    complexity: { time: 'O(1) per operation', space: 'O(n)' },
    code: {
      python: `class MinStack:
    def __init__(self):
        self.values = []
        self.mins = []

    def push(self, val: int) -> None:
        self.values.append(val)
        smallest = val if not self.mins else min(val, self.mins[-1])
        self.mins.append(smallest)

    def pop(self) -> None:
        self.values.pop()
        self.mins.pop()

    def top(self) -> int:
        return self.values[-1]

    def get_min(self) -> int:
        return self.mins[-1]`,
      javascript: `class MinStack {
    constructor() {
        this.values = [];
        this.mins = [];
    }

    push(val) {
        this.values.push(val);
        const smallest = this.mins.length === 0 ? val : Math.min(val, this.mins[this.mins.length - 1]);
        this.mins.push(smallest);
    }

    pop() {
        this.values.pop();
        this.mins.pop();
    }

    top() {
        return this.values[this.values.length - 1];
    }

    getMin() {
        return this.mins[this.mins.length - 1];
    }
}`,
      php: `class MinStack
{
    private array $values = [];
    private array $mins = [];

    public function push(int $val): void
    {
        $this->values[] = $val;
        $smallest = empty($this->mins) ? $val : min($val, end($this->mins));
        $this->mins[] = $smallest;
    }

    public function pop(): void
    {
        array_pop($this->values);
        array_pop($this->mins);
    }

    public function top(): int
    {
        return end($this->values);
    }

    public function getMin(): int
    {
        return end($this->mins);
    }
}`,
      java: `import java.util.*;

class MinStack {
    private Deque<Integer> values = new ArrayDeque<>();
    private Deque<Integer> mins = new ArrayDeque<>();

    public void push(int val) {
        values.push(val);
        int smallest = mins.isEmpty() ? val : Math.min(val, mins.peek());
        mins.push(smallest);
    }

    public void pop() {
        values.pop();
        mins.pop();
    }

    public int top() {
        return values.peek();
    }

    public int getMin() {
        return mins.peek();
    }
}`,
    },
    notes: [
      'The object itself: `self` (Python, written as the first parameter of every method), `this` (JS and Java), `$this->` (PHP).',
      'Constructor: `__init__` (Python), `constructor` (JS), `__construct` (PHP; here the fields get their start value directly instead) and a method named like the class in Java (here also skipped, fields start with `= new ArrayDeque<>()`).',
      'Fields: Python and JS create them by assigning (`self.values = []`). PHP and Java declare them at the top with a visibility: `private array $values`, `private Deque<Integer> values`.',
      'The ternary "if-else in one line": Python `a if cond else b`, the others `cond ? a : b`.',
      'Python method names are snake_case (`get_min`), so on LeetCode you will see `getMin` only because the site keeps one name for every language.',
    ],
  },

  'evaluate-reverse-polish-notation': {
    problem: 'You get a list of tokens that form an arithmetic expression in Reverse Polish Notation: the operator comes after its two numbers. Operators are `+ - * /`; division truncates toward zero. Return the result.',
    example: { input: 'tokens = ["4", "13", "5", "/", "+"]', output: '6', why: '`13 / 5` is `2` (truncated), then `4 + 2 = 6`.' },
    idea: 'Read the tokens left to right. A number goes on the stack. An operator pops the top two numbers (the second popped is the left operand), applies the operator and pushes the result. At the end the stack holds the answer.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def eval_rpn(tokens: list[str]) -> int:
    stack = []
    for token in tokens:
        if token in ("+", "-", "*", "/"):
            b = stack.pop()
            a = stack.pop()
            if token == "+":
                stack.append(a + b)
            elif token == "-":
                stack.append(a - b)
            elif token == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(token))
    return stack[0]`,
      javascript: `function evalRPN(tokens) {
    const stack = [];
    for (const token of tokens) {
        if (['+', '-', '*', '/'].includes(token)) {
            const b = stack.pop();
            const a = stack.pop();
            if (token === '+') {
                stack.push(a + b);
            } else if (token === '-') {
                stack.push(a - b);
            } else if (token === '*') {
                stack.push(a * b);
            } else {
                stack.push(Math.trunc(a / b));
            }
        } else {
            stack.push(Number(token));
        }
    }
    return stack[0];
}`,
      php: `function evalRPN(array $tokens): int
{
    $stack = [];
    foreach ($tokens as $token) {
        if (in_array($token, ['+', '-', '*', '/'], true)) {
            $b = array_pop($stack);
            $a = array_pop($stack);
            if ($token === '+') {
                $stack[] = $a + $b;
            } elseif ($token === '-') {
                $stack[] = $a - $b;
            } elseif ($token === '*') {
                $stack[] = $a * $b;
            } else {
                $stack[] = intdiv($a, $b);
            }
        } else {
            $stack[] = (int) $token;
        }
    }
    return $stack[0];
}`,
      java: `import java.util.*;

class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (String token : tokens) {
            if (token.equals("+") || token.equals("-") || token.equals("*") || token.equals("/")) {
                int b = stack.pop();
                int a = stack.pop();
                if (token.equals("+")) {
                    stack.push(a + b);
                } else if (token.equals("-")) {
                    stack.push(a - b);
                } else if (token.equals("*")) {
                    stack.push(a * b);
                } else {
                    stack.push(a / b);
                }
            } else {
                stack.push(Integer.parseInt(token));
            }
        }
        return stack.pop();
    }
}`,
    },
    notes: [
      'Division toward zero: Python `int(a / b)` (do not use `//`, it rounds down, so `-7 // 2` is `-4`), JS `Math.trunc(a / b)`, PHP `intdiv($a, $b)`, Java `a / b` (int division already truncates).',
      'Comparing strings in Java needs `token.equals("+")`. `==` asks "same object?" and can be false for equal text. Python, JS and PHP compare string content with `==` / `===`.',
      '"Is it one of these?": `token in (...)` (Python), `[...].includes(token)` (JS), `in_array($token, [...], true)` (PHP, `true` = strict compare).',
      'Order matters: the first `pop()` gives the right operand `b`, the second gives the left operand `a`.',
    ],
  },

  'generate-parentheses': {
    problem: 'You get a number `n`. Return every string of `n` pairs of brackets `()` that is correctly balanced. The order of the list does not matter.',
    example: { input: 'n = 3', output: '["((()))", "(()())", "(())()", "()(())", "()()()"]' },
    idea: 'Build the string one character at a time with recursion (backtracking). You may add `(` while fewer than `n` are open, and `)` while there are more opens than closes. When the string has `2n` characters it is complete and valid.',
    complexity: { time: 'O(4ⁿ / √n), the number of answers', space: 'O(n) for the recursion' },
    code: {
      python: `def generate_parenthesis(n: int) -> list[str]:
    result = []

    def build(current: str, opened: int, closed: int) -> None:
        if len(current) == 2 * n:
            result.append(current)
            return
        if opened < n:
            build(current + "(", opened + 1, closed)
        if closed < opened:
            build(current + ")", opened, closed + 1)

    build("", 0, 0)
    return result`,
      javascript: `function generateParenthesis(n) {
    const result = [];

    function build(current, opened, closed) {
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }
        if (opened < n) {
            build(current + '(', opened + 1, closed);
        }
        if (closed < opened) {
            build(current + ')', opened, closed + 1);
        }
    }

    build('', 0, 0);
    return result;
}`,
      php: `function generateParenthesis(int $n): array
{
    $result = [];

    $build = function (string $current, int $opened, int $closed) use (&$build, &$result, $n): void {
        if (strlen($current) === 2 * $n) {
            $result[] = $current;
            return;
        }
        if ($opened < $n) {
            $build($current . '(', $opened + 1, $closed);
        }
        if ($closed < $opened) {
            $build($current . ')', $opened, $closed + 1);
        }
    };

    $build('', 0, 0);
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> result = new ArrayList<>();
        build("", 0, 0, n, result);
        return result;
    }

    private void build(String current, int opened, int closed, int n, List<String> result) {
        if (current.length() == 2 * n) {
            result.add(current);
            return;
        }
        if (opened < n) {
            build(current + "(", opened + 1, closed, n, result);
        }
        if (closed < opened) {
            build(current + ")", opened, closed + 1, n, result);
        }
    }
}`,
    },
    notes: [
      'A helper function inside a function: Python and JS just define it inside and it can see `n` and `result`. PHP needs a closure with `use (&$build, &$result, $n)`: `&` passes by reference so the closure can call itself and add to `$result`.',
      'Java has no nested functions, so `build` is a separate private method and `n` and `result` are passed as extra parameters.',
      'Strings are immutable in all four, so `current + "("` makes a new string and the caller\'s `current` is unchanged. That is why no "undo" step is needed after each call.',
    ],
  },

  'daily-temperatures': {
    problem: 'You get a list `temperatures`, one per day. For each day, return how many days you must wait for a warmer temperature, or `0` if no warmer day comes.',
    example: { input: 'temperatures = [73, 74, 75, 71, 69, 72, 76, 73]', output: '[1, 1, 4, 2, 1, 1, 0, 0]', why: 'Day 2 (75) waits until day 6 (76): 4 days.' },
    idea: 'Keep a stack of days that are still waiting for a warmer day; their temperatures go down from bottom to top. For each new day, pop every waiting day that is colder and write the distance for it. Then push the new day. This is a "monotonic stack".',
    complexity: { time: 'O(n), each day is pushed and popped once', space: 'O(n)' },
    code: {
      python: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    answer = [0] * len(temperatures)
    waiting = []  # indexes of days without a warmer day yet
    for i, temp in enumerate(temperatures):
        while waiting and temperatures[waiting[-1]] < temp:
            day = waiting.pop()
            answer[day] = i - day
        waiting.append(i)
    return answer`,
      javascript: `function dailyTemperatures(temperatures) {
    const answer = new Array(temperatures.length).fill(0);
    const waiting = []; // indexes of days without a warmer day yet
    for (let i = 0; i < temperatures.length; i++) {
        while (waiting.length > 0 && temperatures[waiting[waiting.length - 1]] < temperatures[i]) {
            const day = waiting.pop();
            answer[day] = i - day;
        }
        waiting.push(i);
    }
    return answer;
}`,
      php: `function dailyTemperatures(array $temperatures): array
{
    $answer = array_fill(0, count($temperatures), 0);
    $waiting = []; // indexes of days without a warmer day yet
    foreach ($temperatures as $i => $temp) {
        while (!empty($waiting) && $temperatures[end($waiting)] < $temp) {
            $day = array_pop($waiting);
            $answer[$day] = $i - $day;
        }
        $waiting[] = $i;
    }
    return $answer;
}`,
      java: `import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] answer = new int[temperatures.length];
        Deque<Integer> waiting = new ArrayDeque<>(); // indexes of days without a warmer day yet
        for (int i = 0; i < temperatures.length; i++) {
            while (!waiting.isEmpty() && temperatures[waiting.peek()] < temperatures[i]) {
                int day = waiting.pop();
                answer[day] = i - day;
            }
            waiting.push(i);
        }
        return answer;
    }
}`,
    },
    notes: [
      'The stack stores indexes, not temperatures, because the answer is a distance in days. The temperature is read back with `temperatures[index]`.',
      'Empty check: `while waiting` (Python, an empty list is false), `waiting.length > 0` (JS), `!empty($waiting)` (PHP), `!waiting.isEmpty()` (Java).',
      'Comments: `#` in Python, `//` in JS, PHP and Java.',
    ],
  },

  'car-fleet': {
    problem: '`n` cars drive to the same `target` on a one-lane road. Car `i` starts at `position[i]` with speed `speed[i]`. A faster car cannot pass; when it catches a slower car they drive together as one "fleet". Return how many fleets arrive at the target.',
    example: { input: 'target = 12, position = [10, 8, 0, 5, 3], speed = [2, 4, 1, 1, 3]', output: '3', why: 'Cars at 10 and 8 meet at 12; cars at 5 and 3 meet at 6; the car at 0 arrives alone.' },
    idea: 'Sort cars from closest to the target to farthest. Work out each car\'s arrival time `(target - position) / speed` as if the road were empty. Walk through them in that order: a car that would arrive later than the fleet ahead starts a new fleet; a car that would arrive sooner gets stuck behind and joins it.',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    code: {
      python: `def car_fleet(target: int, position: list[int], speed: list[int]) -> int:
    cars = sorted(zip(position, speed), reverse=True)
    fleets = 0
    slowest_time = 0.0
    for pos, spd in cars:
        time = (target - pos) / spd
        if time > slowest_time:
            fleets += 1
            slowest_time = time
    return fleets`,
      javascript: `function carFleet(target, position, speed) {
    const cars = position.map((pos, i) => [pos, speed[i]]);
    cars.sort((a, b) => b[0] - a[0]);
    let fleets = 0;
    let slowestTime = 0;
    for (const [pos, spd] of cars) {
        const time = (target - pos) / spd;
        if (time > slowestTime) {
            fleets++;
            slowestTime = time;
        }
    }
    return fleets;
}`,
      php: `function carFleet(int $target, array $position, array $speed): int
{
    $cars = array_map(null, $position, $speed);
    usort($cars, fn($a, $b) => $b[0] <=> $a[0]);
    $fleets = 0;
    $slowestTime = 0.0;
    foreach ($cars as [$pos, $spd]) {
        $time = ($target - $pos) / $spd;
        if ($time > $slowestTime) {
            $fleets++;
            $slowestTime = $time;
        }
    }
    return $fleets;
}`,
      java: `import java.util.*;

class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        int n = position.length;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            order[i] = i;
        }
        Arrays.sort(order, (a, b) -> position[b] - position[a]);
        int fleets = 0;
        double slowestTime = 0;
        for (int i : order) {
            double time = (double) (target - position[i]) / speed[i];
            if (time > slowestTime) {
                fleets++;
                slowestTime = time;
            }
        }
        return fleets;
    }
}`,
    },
    notes: [
      'Pairing two lists: Python `zip(position, speed)`, PHP `array_map(null, $position, $speed)`, JS `position.map((pos, i) => [pos, speed[i]])`. Java sorts an array of indexes instead of building pairs.',
      'Unpacking a pair in the loop: `for pos, spd in cars`, `for (const [pos, spd] of cars)` and `foreach ($cars as [$pos, $spd])`.',
      'Division: Python `/`, JS `/` and PHP `/` give a decimal result when needed. In Java, `int / int` drops the decimals, so one side is cast first: `(double) (target - position[i]) / speed[i]`.',
      'PHP `<=>` (the "spaceship" operator) returns -1, 0 or 1, which is exactly what `usort` wants.',
    ],
  },

  'largest-rectangle-in-histogram': {
    problem: 'You get a list `heights`, the heights of bars of width 1 standing next to each other. Return the area of the largest rectangle that fits inside the bars.',
    example: { input: 'heights = [2, 1, 5, 6, 2, 3]', output: '10', why: 'The bars `5` and `6` hold a rectangle of height 5 and width 2.' },
    idea: 'Keep a stack of `[start, height]` with heights going up. When a lower bar comes, every taller bar on the stack cannot stretch further right: pop it and measure `height × (i - start)`. The new bar can stretch left to where the last popped bar started. At the end, bars left on the stack stretch to the end of the list.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def largest_rectangle_area(heights: list[int]) -> int:
    best = 0
    stack = []  # [start index, height], heights go up
    for i, h in enumerate(heights):
        start = i
        while stack and stack[-1][1] > h:
            index, height = stack.pop()
            best = max(best, height * (i - index))
            start = index
        stack.append([start, h])
    for index, height in stack:
        best = max(best, height * (len(heights) - index))
    return best`,
      javascript: `function largestRectangleArea(heights) {
    let best = 0;
    const stack = []; // [start index, height], heights go up
    for (let i = 0; i < heights.length; i++) {
        let start = i;
        while (stack.length > 0 && stack[stack.length - 1][1] > heights[i]) {
            const [index, height] = stack.pop();
            best = Math.max(best, height * (i - index));
            start = index;
        }
        stack.push([start, heights[i]]);
    }
    for (const [index, height] of stack) {
        best = Math.max(best, height * (heights.length - index));
    }
    return best;
}`,
      php: `function largestRectangleArea(array $heights): int
{
    $best = 0;
    $stack = []; // [start index, height], heights go up
    foreach ($heights as $i => $h) {
        $start = $i;
        while (!empty($stack) && end($stack)[1] > $h) {
            [$index, $height] = array_pop($stack);
            $best = max($best, $height * ($i - $index));
            $start = $index;
        }
        $stack[] = [$start, $h];
    }
    foreach ($stack as [$index, $height]) {
        $best = max($best, $height * (count($heights) - $index));
    }
    return $best;
}`,
      java: `import java.util.*;

class Solution {
    public int largestRectangleArea(int[] heights) {
        int best = 0;
        Deque<int[]> stack = new ArrayDeque<>(); // {start index, height}, heights go up
        for (int i = 0; i < heights.length; i++) {
            int start = i;
            while (!stack.isEmpty() && stack.peek()[1] > heights[i]) {
                int[] top = stack.pop();
                best = Math.max(best, top[1] * (i - top[0]));
                start = top[0];
            }
            stack.push(new int[] {start, heights[i]});
        }
        for (int[] bar : stack) {
            best = Math.max(best, bar[1] * (heights.length - bar[0]));
        }
        return best;
    }
}`,
    },
    notes: [
      'Unpacking a popped pair: `index, height = stack.pop()` (Python), `const [index, height] = stack.pop()` (JS), `[$index, $height] = array_pop($stack)` (PHP). Java has no unpacking, so it keeps the `int[]` and reads `top[0]` and `top[1]`.',
      'Java `Deque<int[]>` holds small arrays as items. Looping a `Deque` with `for (int[] bar : stack)` goes from top to bottom; the order does not matter here.',
      'PHP `end($stack)[1]` reads the last pair\'s height without removing it.',
    ],
  },
}
