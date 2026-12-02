import type { CodeReading } from './types'

export const TRIES: Record<string, CodeReading> = {
  'implement-trie-prefix-tree': {
    problem: 'Build a `Trie` class (prefix tree) for lowercase words with three methods: `insert(word)`, `search(word)` (was this exact word inserted?) and `startsWith(prefix)` (was any inserted word starting with this prefix?).',
    example: { input: 'insert("apple"), search("apple"), search("app"), startsWith("app"), insert("app"), search("app")', output: 'true, false, true, true' },
    idea: 'Each node stores its children in a map from letter to node, plus a flag "a word ends here". Inserting walks down letter by letter and creates missing nodes. Searching walks the same way; a missing letter means "no". `search` also needs the end flag, `startsWith` does not.',
    complexity: { time: 'O(length of the word) per call', space: 'O(total letters inserted)' },
    code: {
      python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word: str) -> bool:
        node = self.find(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self.find(prefix) is not None

    def find(self, text: str) -> TrieNode | None:
        node = self.root
        for ch in text:
            if ch not in node.children:
                return None
            node = node.children[ch]
        return node`,
      javascript: `class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    insert(word) {
        let node = this.root;
        for (const ch of word) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode());
            }
            node = node.children.get(ch);
        }
        node.isEnd = true;
    }

    search(word) {
        const node = this.find(word);
        return node !== null && node.isEnd;
    }

    startsWith(prefix) {
        return this.find(prefix) !== null;
    }

    find(text) {
        let node = this.root;
        for (const ch of text) {
            if (!node.children.has(ch)) {
                return null;
            }
            node = node.children.get(ch);
        }
        return node;
    }
}`,
      php: `class TrieNode
{
    public array $children = [];
    public bool $isEnd = false;
}

class Trie
{
    private TrieNode $root;

    public function __construct()
    {
        $this->root = new TrieNode();
    }

    public function insert(string $word): void
    {
        $node = $this->root;
        foreach (str_split($word) as $ch) {
            if (!isset($node->children[$ch])) {
                $node->children[$ch] = new TrieNode();
            }
            $node = $node->children[$ch];
        }
        $node->isEnd = true;
    }

    public function search(string $word): bool
    {
        $node = $this->find($word);
        return $node !== null && $node->isEnd;
    }

    public function startsWith(string $prefix): bool
    {
        return $this->find($prefix) !== null;
    }

    private function find(string $text): ?TrieNode
    {
        $node = $this->root;
        foreach (str_split($text) as $ch) {
            if (!isset($node->children[$ch])) {
                return null;
            }
            $node = $node->children[$ch];
        }
        return $node;
    }
}`,
      java: `import java.util.*;

class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    boolean isEnd = false;
}

class Trie {
    private final TrieNode root = new TrieNode();

    public void insert(String word) {
        TrieNode node = root;
        for (char ch : word.toCharArray()) {
            node.children.putIfAbsent(ch, new TrieNode());
            node = node.children.get(ch);
        }
        node.isEnd = true;
    }

    public boolean search(String word) {
        TrieNode node = find(word);
        return node != null && node.isEnd;
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;
    }

    private TrieNode find(String text) {
        TrieNode node = root;
        for (char ch : text.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return null;
            }
            node = node.children.get(ch);
        }
        return node;
    }
}`,
    },
    notes: [
      'A tiny data class: Python and JS set fields in the constructor. PHP declares typed public fields (`public array $children = []`). Java declares fields with default values and no constructor at all.',
      'Java `putIfAbsent(ch, new TrieNode())` adds the child only if the letter is missing, the one-line version of the `if` the others write.',
      'Method name style: `starts_with` in Python, `startsWith` elsewhere. On LeetCode the Python stub keeps `startsWith` so all languages match.',
      'PHP marks the helper `private function find`; Python has no real private methods (a leading `_` is only a convention), and JS uses `#find` for truly private ones.',
    ],
  },

  'design-add-and-search-words-data-structure': {
    problem: 'Build a `WordDictionary` with `addWord(word)` and `search(word)`. In `search`, the character `.` matches any single letter. Return whether any added word matches.',
    example: { input: 'addWord("bad"), addWord("dad"), addWord("mad"), search("pad"), search("bad"), search(".ad"), search("b..")', output: 'false, true, true, true' },
    idea: 'Store the words in a trie. Search with depth-first recursion over the pattern: a normal letter follows one child; a `.` tries every child and succeeds if any branch succeeds. At the end of the pattern, the node must mark the end of a word.',
    complexity: { time: 'add O(L), search O(26^dots · L) in the worst case', space: 'O(total letters)' },
    code: {
      python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False


class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def add_word(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word: str) -> bool:
        def dfs(node: TrieNode, i: int) -> bool:
            if i == len(word):
                return node.is_end
            ch = word[i]
            if ch == ".":
                return any(dfs(child, i + 1) for child in node.children.values())
            if ch not in node.children:
                return False
            return dfs(node.children[ch], i + 1)

        return dfs(self.root, 0)`,
      javascript: `class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEnd = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode();
    }

    addWord(word) {
        let node = this.root;
        for (const ch of word) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode());
            }
            node = node.children.get(ch);
        }
        node.isEnd = true;
    }

    search(word) {
        const dfs = (node, i) => {
            if (i === word.length) {
                return node.isEnd;
            }
            const ch = word[i];
            if (ch === '.') {
                return [...node.children.values()].some((child) => dfs(child, i + 1));
            }
            if (!node.children.has(ch)) {
                return false;
            }
            return dfs(node.children.get(ch), i + 1);
        };
        return dfs(this.root, 0);
    }
}`,
      php: `class TrieNode
{
    public array $children = [];
    public bool $isEnd = false;
}

class WordDictionary
{
    private TrieNode $root;

    public function __construct()
    {
        $this->root = new TrieNode();
    }

    public function addWord(string $word): void
    {
        $node = $this->root;
        foreach (str_split($word) as $ch) {
            if (!isset($node->children[$ch])) {
                $node->children[$ch] = new TrieNode();
            }
            $node = $node->children[$ch];
        }
        $node->isEnd = true;
    }

    public function search(string $word): bool
    {
        return $this->dfs($this->root, $word, 0);
    }

    private function dfs(TrieNode $node, string $word, int $i): bool
    {
        if ($i === strlen($word)) {
            return $node->isEnd;
        }
        $ch = $word[$i];
        if ($ch === '.') {
            foreach ($node->children as $child) {
                if ($this->dfs($child, $word, $i + 1)) {
                    return true;
                }
            }
            return false;
        }
        if (!isset($node->children[$ch])) {
            return false;
        }
        return $this->dfs($node->children[$ch], $word, $i + 1);
    }
}`,
      java: `import java.util.*;

class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    boolean isEnd = false;
}

class WordDictionary {
    private final TrieNode root = new TrieNode();

    public void addWord(String word) {
        TrieNode node = root;
        for (char ch : word.toCharArray()) {
            node.children.putIfAbsent(ch, new TrieNode());
            node = node.children.get(ch);
        }
        node.isEnd = true;
    }

    public boolean search(String word) {
        return dfs(root, word, 0);
    }

    private boolean dfs(TrieNode node, String word, int i) {
        if (i == word.length()) {
            return node.isEnd;
        }
        char ch = word.charAt(i);
        if (ch == '.') {
            for (TrieNode child : node.children.values()) {
                if (dfs(child, word, i + 1)) {
                    return true;
                }
            }
            return false;
        }
        if (!node.children.containsKey(ch)) {
            return false;
        }
        return dfs(node.children.get(ch), word, i + 1);
    }
}`,
    },
    notes: [
      '"Is any of these true?": Python `any(... for child in ...)`, JS `array.some(...)`. PHP and Java write the loop and `return true` early. All four stop at the first success.',
      'JS `[...node.children.values()]` turns the Map\'s values into an array so `.some` can be used; a Map iterator has no `.some` method in older JS.',
      'Python `any(dfs(child, i + 1) for child in ...)` uses a generator expression (round brackets, no list built), so it stops calling `dfs` after the first `True`.',
    ],
  },

  'word-search-ii': {
    problem: 'You get an `m × n` board of letters and a list of `words`. Return every word that can be traced on the board by moving up, down, left or right between neighbouring cells, using each cell at most once per word.',
    example: { input: 'board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]', output: '["eat", "oath"]' },
    idea: 'Put all words in a trie, where the node at the end of a word stores the word. Start a depth-first search from every cell, walking the board and the trie together; stop as soon as the letters so far are not a prefix of any word. When you reach a node holding a word, record it and clear it so it is not added twice. Mark cells as visited during the walk and restore them after.',
    complexity: { time: 'O(m · n · 4 · 3^(L-1)), L = longest word', space: 'O(total letters in words)' },
    code: {
      python: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.word = None


def find_words(board: list[list[str]], words: list[str]) -> list[str]:
    root = TrieNode()
    for word in words:
        node = root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.word = word

    rows, cols = len(board), len(board[0])
    found = []

    def dfs(r: int, c: int, node: TrieNode) -> None:
        ch = board[r][c]
        if ch not in node.children:
            return
        node = node.children[ch]
        if node.word is not None:
            found.append(node.word)
            node.word = None
        board[r][c] = "#"
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols:
                dfs(nr, nc, node)
        board[r][c] = ch

    for r in range(rows):
        for c in range(cols):
            dfs(r, c, root)
    return found`,
      javascript: `class TrieNode {
    constructor() {
        this.children = new Map();
        this.word = null;
    }
}

function findWords(board, words) {
    const root = new TrieNode();
    for (const word of words) {
        let node = root;
        for (const ch of word) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode());
            }
            node = node.children.get(ch);
        }
        node.word = word;
    }

    const rows = board.length;
    const cols = board[0].length;
    const found = [];
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    function dfs(r, c, node) {
        const ch = board[r][c];
        if (!node.children.has(ch)) {
            return;
        }
        node = node.children.get(ch);
        if (node.word !== null) {
            found.push(node.word);
            node.word = null;
        }
        board[r][c] = '#';
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                dfs(nr, nc, node);
            }
        }
        board[r][c] = ch;
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            dfs(r, c, root);
        }
    }
    return found;
}`,
      php: `class TrieNode
{
    public array $children = [];
    public ?string $word = null;
}

function findWords(array $board, array $words): array
{
    $root = new TrieNode();
    foreach ($words as $word) {
        $node = $root;
        foreach (str_split($word) as $ch) {
            $node->children[$ch] ??= new TrieNode();
            $node = $node->children[$ch];
        }
        $node->word = $word;
    }

    $rows = count($board);
    $cols = count($board[0]);
    $found = [];

    $dfs = function (int $r, int $c, TrieNode $node) use (&$dfs, &$board, &$found, $rows, $cols): void {
        $ch = $board[$r][$c];
        if (!isset($node->children[$ch])) {
            return;
        }
        $node = $node->children[$ch];
        if ($node->word !== null) {
            $found[] = $node->word;
            $node->word = null;
        }
        $board[$r][$c] = '#';
        foreach ([[1, 0], [-1, 0], [0, 1], [0, -1]] as [$dr, $dc]) {
            $nr = $r + $dr;
            $nc = $c + $dc;
            if ($nr >= 0 && $nr < $rows && $nc >= 0 && $nc < $cols) {
                $dfs($nr, $nc, $node);
            }
        }
        $board[$r][$c] = $ch;
    };

    for ($r = 0; $r < $rows; $r++) {
        for ($c = 0; $c < $cols; $c++) {
            $dfs($r, $c, $root);
        }
    }
    return $found;
}`,
      java: `import java.util.*;

class TrieNode {
    Map<Character, TrieNode> children = new HashMap<>();
    String word = null;
}

class Solution {
    private static final int[][] DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    private char[][] board;
    private List<String> found;

    public List<String> findWords(char[][] board, String[] words) {
        TrieNode root = new TrieNode();
        for (String word : words) {
            TrieNode node = root;
            for (char ch : word.toCharArray()) {
                node = node.children.computeIfAbsent(ch, k -> new TrieNode());
            }
            node.word = word;
        }
        this.board = board;
        this.found = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {
            for (int c = 0; c < board[0].length; c++) {
                dfs(r, c, root);
            }
        }
        return found;
    }

    private void dfs(int r, int c, TrieNode node) {
        char ch = board[r][c];
        if (!node.children.containsKey(ch)) {
            return;
        }
        node = node.children.get(ch);
        if (node.word != null) {
            found.add(node.word);
            node.word = null;
        }
        board[r][c] = '#';
        for (int[] d : DIRS) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr >= 0 && nr < board.length && nc >= 0 && nc < board[0].length) {
                dfs(nr, nc, node);
            }
        }
        board[r][c] = ch;
    }
}`,
    },
    notes: [
      '"Get the child, creating it if needed" in one step: Python `setdefault(ch, TrieNode())`, PHP `??=` (assign only if missing), Java `computeIfAbsent(ch, k -> new TrieNode())`. JS writes the `has` / `set` check by hand.',
      'Changing the board inside a PHP closure needs `use (&$board)`: PHP arrays are copied when passed, unlike lists in Python, JS and Java, which are shared objects.',
      'The four neighbours: a small list of `(row step, column step)` pairs looped over in every language. Java keeps it as a `static final int[][]` constant.',
      'Python `0 <= nr < rows` is one chained check; the others write `nr >= 0 && nr < rows`.',
    ],
  },
}
