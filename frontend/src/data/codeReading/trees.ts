import type { CodeReading } from './types'

export const TREES: Record<string, CodeReading> = {
  'invert-binary-tree': {
    problem: 'You get the `root` of a binary tree: each node has `val`, `left` and `right`. Mirror the tree (swap every left and right child) and return its root.',
    example: { input: 'root = [4, 2, 7, 1, 3, 6, 9]', output: '[4, 7, 2, 9, 6, 3, 1]', why: 'Trees are written level by level, left to right.' },
    idea: 'Recursion: an empty tree stays empty. Otherwise swap the node\'s two children, then invert each subtree the same way. Every node is visited once.',
    complexity: { time: 'O(n)', space: 'O(h), h = height, for the recursion' },
    code: {
      python: `def invert_tree(root: TreeNode | None) -> TreeNode | None:
    if root is None:
        return None
    root.left, root.right = root.right, root.left
    invert_tree(root.left)
    invert_tree(root.right)
    return root`,
      javascript: `function invertTree(root) {
    if (root === null) {
        return null;
    }
    [root.left, root.right] = [root.right, root.left];
    invertTree(root.left);
    invertTree(root.right);
    return root;
}`,
      php: `function invertTree(?TreeNode $root): ?TreeNode
{
    if ($root === null) {
        return null;
    }
    [$root->left, $root->right] = [$root->right, $root->left];
    invertTree($root->left);
    invertTree($root->right);
    return $root;
}`,
      java: `class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) {
            return null;
        }
        TreeNode temp = root.left;
        root.left = root.right;
        root.right = temp;
        invertTree(root.left);
        invertTree(root.right);
        return root;
    }
}`,
    },
    notes: [
      'The node class is given: `val`, `left`, `right`. Python `class TreeNode: def __init__(self, val=0, left=None, right=None)`, Java `class TreeNode { int val; TreeNode left, right; }`.',
      'Swapping two values: Python `a, b = b, a`, JS `[a, b] = [b, a]`, PHP `[$a, $b] = [$b, $a]`. Java has no such syntax and uses a `temp` variable.',
      'Every recursive tree function starts with the "base case": what to do for an empty tree (`None` / `null`).',
    ],
  },

  'maximum-depth-of-binary-tree': {
    problem: 'You get the `root` of a binary tree. Return its maximum depth: the number of nodes on the longest path from the root down to a leaf.',
    example: { input: 'root = [3, 9, 20, null, null, 15, 7]', output: '3', why: 'The path `3 → 20 → 15` has 3 nodes. `null` marks a missing child.' },
    idea: 'The depth of a tree is 1 (the root) plus the deeper of its two subtrees. An empty tree has depth 0.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def max_depth(root: TreeNode | None) -> int:
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
      javascript: `function maxDepth(root) {
    if (root === null) {
        return 0;
    }
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      php: `function maxDepth(?TreeNode $root): int
{
    if ($root === null) {
        return 0;
    }
    return 1 + max(maxDepth($root->left), maxDepth($root->right));
}`,
      java: `class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) {
            return 0;
        }
        return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
    }
}`,
    },
    notes: [
      'Four lines in every language. A good first tree problem to compare: only `None` / `null`, `.` / `->` and `max` / `Math.max` change.',
      'Trees on LeetCode are written as a level-order list like `[3, 9, 20, null, null, 15, 7]`; the site builds the nodes for you before calling the function.',
    ],
  },

  'diameter-of-binary-tree': {
    problem: 'You get the `root` of a binary tree. Return the length (in edges) of the longest path between any two nodes. The path does not have to pass through the root.',
    example: { input: 'root = [1, 2, 3, 4, 5]', output: '3', why: 'The path `4 → 2 → 1 → 3` has 3 edges.' },
    idea: 'For every node, the longest path that bends at it is `height(left) + height(right)`. One depth-first search returns each subtree\'s height and, on the way, updates the best sum seen so far.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def diameter_of_binary_tree(root: TreeNode | None) -> int:
    best = 0

    def height(node: TreeNode | None) -> int:
        nonlocal best
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    height(root)
    return best`,
      javascript: `function diameterOfBinaryTree(root) {
    let best = 0;

    function height(node) {
        if (node === null) {
            return 0;
        }
        const left = height(node.left);
        const right = height(node.right);
        best = Math.max(best, left + right);
        return 1 + Math.max(left, right);
    }

    height(root);
    return best;
}`,
      php: `function diameterOfBinaryTree(?TreeNode $root): int
{
    $best = 0;

    $height = function (?TreeNode $node) use (&$height, &$best): int {
        if ($node === null) {
            return 0;
        }
        $left = $height($node->left);
        $right = $height($node->right);
        $best = max($best, $left + $right);
        return 1 + max($left, $right);
    };

    $height($root);
    return $best;
}`,
      java: `class Solution {
    private int best = 0;

    public int diameterOfBinaryTree(TreeNode root) {
        best = 0;
        height(root);
        return best;
    }

    private int height(TreeNode node) {
        if (node == null) {
            return 0;
        }
        int left = height(node.left);
        int right = height(node.right);
        best = Math.max(best, left + right);
        return 1 + Math.max(left, right);
    }
}`,
    },
    notes: [
      'Changing an outer variable from an inner function: Python needs `nonlocal best` (without it, `best = ...` would create a new local variable). JS closures can change it directly. PHP passes it by reference: `use (&$best)`. Java keeps it in a field of the class.',
      'The helper returns one thing (height) but also updates another (best). This "return one value, track a global answer" pattern appears in many tree problems.',
    ],
  },

  'balanced-binary-tree': {
    problem: 'You get the `root` of a binary tree. Return `true` if, for every node, the heights of its left and right subtrees differ by at most 1.',
    example: { input: 'root = [1, 2, 2, 3, 3, null, null, 4, 4]', output: 'false', why: 'At the root, the left side has height 3 and the right side 1.' },
    idea: 'Compute heights bottom-up. If a subtree is already unbalanced, return a special value `-1` all the way up instead of a height, so the whole check is one pass.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def is_balanced(root: TreeNode | None) -> bool:
    def height(node: TreeNode | None) -> int:
        if node is None:
            return 0
        left = height(node.left)
        right = height(node.right)
        if left == -1 or right == -1 or abs(left - right) > 1:
            return -1
        return 1 + max(left, right)

    return height(root) != -1`,
      javascript: `function isBalanced(root) {
    function height(node) {
        if (node === null) {
            return 0;
        }
        const left = height(node.left);
        const right = height(node.right);
        if (left === -1 || right === -1 || Math.abs(left - right) > 1) {
            return -1;
        }
        return 1 + Math.max(left, right);
    }

    return height(root) !== -1;
}`,
      php: `function isBalanced(?TreeNode $root): bool
{
    return balancedHeight($root) !== -1;
}

function balancedHeight(?TreeNode $node): int
{
    if ($node === null) {
        return 0;
    }
    $left = balancedHeight($node->left);
    $right = balancedHeight($node->right);
    if ($left === -1 || $right === -1 || abs($left - $right) > 1) {
        return -1;
    }
    return 1 + max($left, $right);
}`,
      java: `class Solution {
    public boolean isBalanced(TreeNode root) {
        return height(root) != -1;
    }

    private int height(TreeNode node) {
        if (node == null) {
            return 0;
        }
        int left = height(node.left);
        int right = height(node.right);
        if (left == -1 || right == -1 || Math.abs(left - right) > 1) {
            return -1;
        }
        return 1 + Math.max(left, right);
    }
}`,
    },
    notes: [
      'Absolute value: `abs(x)` in Python and PHP, `Math.abs(x)` in JS and Java.',
      'The helper needs no outer variable here, so PHP uses a plain second function instead of a closure. Java makes it a `private` method.',
      'Using `-1` as "failed" works because a real height is never negative. This trick of a sentinel value is common across all four languages.',
    ],
  },

  'same-tree': {
    problem: 'You get the roots of two binary trees `p` and `q`. Return `true` if they have the same shape and the same value in every node.',
    example: { input: 'p = [1, 2, 3], q = [1, 2, 3]', output: 'true' },
    idea: 'Two empty trees are the same. If only one is empty, or the root values differ, they are not. Otherwise both left subtrees and both right subtrees must be the same.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:
    if p is None and q is None:
        return True
    if p is None or q is None or p.val != q.val:
        return False
    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)`,
      javascript: `function isSameTree(p, q) {
    if (p === null && q === null) {
        return true;
    }
    if (p === null || q === null || p.val !== q.val) {
        return false;
    }
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
      php: `function isSameTree(?TreeNode $p, ?TreeNode $q): bool
{
    if ($p === null && $q === null) {
        return true;
    }
    if ($p === null || $q === null || $p->val !== $q->val) {
        return false;
    }
    return isSameTree($p->left, $q->left) && isSameTree($p->right, $q->right);
}`,
      java: `class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) {
            return true;
        }
        if (p == null || q == null || p.val != q.val) {
            return false;
        }
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
    }
}`,
    },
    notes: [
      'The order of checks matters: `p is None or q is None` comes before `p.val`, so the code never reads a field of `null`.',
      'Python writes `and` / `or` as words; JS, PHP and Java use `&&` / `||`. Both stop early ("short-circuit").',
    ],
  },

  'subtree-of-another-tree': {
    problem: 'You get two binary trees `root` and `subRoot`. Return `true` if some node of `root` has a subtree exactly equal to `subRoot` (same shape and values, all the way down).',
    example: { input: 'root = [3, 4, 5, 1, 2], subRoot = [4, 1, 2]', output: 'true' },
    idea: 'Try every node of `root` as a starting point and compare with Same Tree. Return `true` as soon as one matches.',
    complexity: { time: 'O(n · m)', space: 'O(h)' },
    code: {
      python: `def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:
    if root is None:
        return False
    if is_same(root, sub_root):
        return True
    return is_subtree(root.left, sub_root) or is_subtree(root.right, sub_root)


def is_same(p: TreeNode | None, q: TreeNode | None) -> bool:
    if p is None and q is None:
        return True
    if p is None or q is None or p.val != q.val:
        return False
    return is_same(p.left, q.left) and is_same(p.right, q.right)`,
      javascript: `function isSubtree(root, subRoot) {
    if (root === null) {
        return false;
    }
    if (isSame(root, subRoot)) {
        return true;
    }
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}

function isSame(p, q) {
    if (p === null && q === null) {
        return true;
    }
    if (p === null || q === null || p.val !== q.val) {
        return false;
    }
    return isSame(p.left, q.left) && isSame(p.right, q.right);
}`,
      php: `function isSubtree(?TreeNode $root, ?TreeNode $subRoot): bool
{
    if ($root === null) {
        return false;
    }
    if (isSame($root, $subRoot)) {
        return true;
    }
    return isSubtree($root->left, $subRoot) || isSubtree($root->right, $subRoot);
}

function isSame(?TreeNode $p, ?TreeNode $q): bool
{
    if ($p === null && $q === null) {
        return true;
    }
    if ($p === null || $q === null || $p->val !== $q->val) {
        return false;
    }
    return isSame($p->left, $q->left) && isSame($p->right, $q->right);
}`,
      java: `class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (root == null) {
            return false;
        }
        if (isSame(root, subRoot)) {
            return true;
        }
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
    }

    private boolean isSame(TreeNode p, TreeNode q) {
        if (p == null && q == null) {
            return true;
        }
        if (p == null || q == null || p.val != q.val) {
            return false;
        }
        return isSame(p.left, q.left) && isSame(p.right, q.right);
    }
}`,
    },
    notes: [
      'Two functions calling each other: in Python, JS and PHP the helper can be defined after the function that uses it, because names are looked up when the call runs. Java does not care about method order inside a class at all.',
      'Parameter names follow each style: `sub_root` in Python, `subRoot` / `$subRoot` in the others.',
    ],
  },

  'lowest-common-ancestor-of-a-binary-search-tree': {
    problem: 'You get the root of a binary search tree (left subtree values are smaller than the node, right subtree values bigger) and two of its nodes `p` and `q`. Return their lowest common ancestor: the deepest node that has both in its subtree (a node counts as its own descendant).',
    example: { input: 'root = [6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], p = 2, q = 8', output: '6' },
    idea: 'Start at the root. If both values are smaller, the answer is in the left subtree; if both are bigger, in the right subtree. Otherwise they split here (or one of them is this node), so this node is the answer. No recursion needed.',
    complexity: { time: 'O(h)', space: 'O(1)' },
    code: {
      python: `def lowest_common_ancestor(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    node = root
    while node is not None:
        if p.val < node.val and q.val < node.val:
            node = node.left
        elif p.val > node.val and q.val > node.val:
            node = node.right
        else:
            return node
    return None`,
      javascript: `function lowestCommonAncestor(root, p, q) {
    let node = root;
    while (node !== null) {
        if (p.val < node.val && q.val < node.val) {
            node = node.left;
        } else if (p.val > node.val && q.val > node.val) {
            node = node.right;
        } else {
            return node;
        }
    }
    return null;
}`,
      php: `function lowestCommonAncestor(TreeNode $root, TreeNode $p, TreeNode $q): ?TreeNode
{
    $node = $root;
    while ($node !== null) {
        if ($p->val < $node->val && $q->val < $node->val) {
            $node = $node->left;
        } elseif ($p->val > $node->val && $q->val > $node->val) {
            $node = $node->right;
        } else {
            return $node;
        }
    }
    return null;
}`,
      java: `class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode node = root;
        while (node != null) {
            if (p.val < node.val && q.val < node.val) {
                node = node.left;
            } else if (p.val > node.val && q.val > node.val) {
                node = node.right;
            } else {
                return node;
            }
        }
        return null;
    }
}`,
    },
    notes: [
      'The function receives node objects (`p`, `q`), not plain numbers, so it reads `p.val` / `$p->val`.',
      'PHP type `TreeNode $root` (no `?`) means null is not allowed, while the return type `?TreeNode` allows it. Java cannot say this in the type; any object can be null.',
      'A loop instead of recursion: walking down one path needs no stack, so the memory is O(1).',
    ],
  },

  'binary-tree-level-order-traversal': {
    problem: 'You get the `root` of a binary tree. Return the values level by level: a list of lists, top level first, each level from left to right.',
    example: { input: 'root = [3, 9, 20, null, null, 15, 7]', output: '[[3], [9, 20], [15, 7]]' },
    idea: 'Breadth-first search with a queue. At the start of each round the queue holds exactly one level: read its size, take that many nodes out, record their values and add their children for the next round.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `from collections import deque


def level_order(root: TreeNode | None) -> list[list[int]]:
    result = []
    queue = deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
        result.append(level)
    return result`,
      javascript: `function levelOrder(root) {
    const result = [];
    let queue = root ? [root] : [];
    while (queue.length > 0) {
        const level = [];
        const next = [];
        for (const node of queue) {
            level.push(node.val);
            if (node.left) {
                next.push(node.left);
            }
            if (node.right) {
                next.push(node.right);
            }
        }
        result.push(level);
        queue = next;
    }
    return result;
}`,
      php: `function levelOrder(?TreeNode $root): array
{
    $result = [];
    $queue = new SplQueue();
    if ($root !== null) {
        $queue->enqueue($root);
    }
    while (!$queue->isEmpty()) {
        $level = [];
        $size = count($queue);
        for ($i = 0; $i < $size; $i++) {
            $node = $queue->dequeue();
            $level[] = $node->val;
            if ($node->left) {
                $queue->enqueue($node->left);
            }
            if ($node->right) {
                $queue->enqueue($node->right);
            }
        }
        $result[] = $level;
    }
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> result = new ArrayList<>();
        Queue<TreeNode> queue = new LinkedList<>();
        if (root != null) {
            queue.add(root);
        }
        while (!queue.isEmpty()) {
            List<Integer> level = new ArrayList<>();
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                level.add(node.val);
                if (node.left != null) {
                    queue.add(node.left);
                }
                if (node.right != null) {
                    queue.add(node.right);
                }
            }
            result.add(level);
        }
        return result;
    }
}`,
    },
    notes: [
      'Queue types: Python `collections.deque` (`append` / `popleft`), PHP `SplQueue` (`enqueue` / `dequeue`), Java `Queue` built from `LinkedList` (`add` / `poll`). JS has no queue, so this version swaps in a fresh array per level instead of removing from the front.',
      'Read the size before the inner loop (`size = queue.size()`): the queue grows while you add children, so using its live size would mix two levels. Python reads `len(queue)` once when `range` is created, so it is safe.',
      'Truthy checks: `if node.left:` (Python), `if (node.left)` (JS, PHP). Java needs an explicit `!= null`; it never treats objects as true/false.',
    ],
  },

  'binary-tree-right-side-view': {
    problem: 'Imagine standing on the right side of a binary tree. Return the values you can see from top to bottom: the last node of every level.',
    example: { input: 'root = [1, 2, 3, null, 5, null, 4]', output: '[1, 3, 4]' },
    idea: 'Same level-by-level BFS as Level Order Traversal; from each level keep only the last value.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `from collections import deque


def right_side_view(root: TreeNode | None) -> list[int]:
    result = []
    queue = deque([root] if root else [])
    while queue:
        size = len(queue)
        for i in range(size):
            node = queue.popleft()
            if i == size - 1:
                result.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
    return result`,
      javascript: `function rightSideView(root) {
    const result = [];
    let queue = root ? [root] : [];
    while (queue.length > 0) {
        result.push(queue[queue.length - 1].val);
        const next = [];
        for (const node of queue) {
            if (node.left) {
                next.push(node.left);
            }
            if (node.right) {
                next.push(node.right);
            }
        }
        queue = next;
    }
    return result;
}`,
      php: `function rightSideView(?TreeNode $root): array
{
    $result = [];
    $queue = new SplQueue();
    if ($root !== null) {
        $queue->enqueue($root);
    }
    while (!$queue->isEmpty()) {
        $size = count($queue);
        for ($i = 0; $i < $size; $i++) {
            $node = $queue->dequeue();
            if ($i === $size - 1) {
                $result[] = $node->val;
            }
            if ($node->left) {
                $queue->enqueue($node->left);
            }
            if ($node->right) {
                $queue->enqueue($node->right);
            }
        }
    }
    return $result;
}`,
      java: `import java.util.*;

class Solution {
    public List<Integer> rightSideView(TreeNode root) {
        List<Integer> result = new ArrayList<>();
        Queue<TreeNode> queue = new LinkedList<>();
        if (root != null) {
            queue.add(root);
        }
        while (!queue.isEmpty()) {
            int size = queue.size();
            for (int i = 0; i < size; i++) {
                TreeNode node = queue.poll();
                if (i == size - 1) {
                    result.add(node.val);
                }
                if (node.left != null) {
                    queue.add(node.left);
                }
                if (node.right != null) {
                    queue.add(node.right);
                }
            }
        }
        return result;
    }
}`,
    },
    notes: [
      'Compare with Level Order Traversal: only one line changes (keep the last value instead of the whole level). Reading a family of solutions side by side is a fast way to learn the pattern.',
      '`count($queue)` works on PHP `SplQueue` because it implements `Countable`; `count` is not only for arrays.',
    ],
  },

  'count-good-nodes-in-binary-tree': {
    problem: 'A node is "good" if no node on the path from the root down to it has a bigger value. Return the number of good nodes in the tree.',
    example: { input: 'root = [3, 1, 4, 3, null, 1, 5]', output: '4', why: 'The good nodes are 3 (root), 4, 3 (under 1) and 5.' },
    idea: 'Depth-first search that carries the biggest value seen on the path so far. A node is good if its value is at least that maximum. Pass the new maximum down to the children.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def good_nodes(root: TreeNode) -> int:
    def count(node: TreeNode | None, max_so_far: int) -> int:
        if node is None:
            return 0
        good = 1 if node.val >= max_so_far else 0
        max_so_far = max(max_so_far, node.val)
        return good + count(node.left, max_so_far) + count(node.right, max_so_far)

    return count(root, root.val)`,
      javascript: `function goodNodes(root) {
    function count(node, maxSoFar) {
        if (node === null) {
            return 0;
        }
        const good = node.val >= maxSoFar ? 1 : 0;
        const newMax = Math.max(maxSoFar, node.val);
        return good + count(node.left, newMax) + count(node.right, newMax);
    }

    return count(root, root.val);
}`,
      php: `function goodNodes(TreeNode $root): int
{
    return countGood($root, $root->val);
}

function countGood(?TreeNode $node, int $maxSoFar): int
{
    if ($node === null) {
        return 0;
    }
    $good = $node->val >= $maxSoFar ? 1 : 0;
    $newMax = max($maxSoFar, $node->val);
    return $good + countGood($node->left, $newMax) + countGood($node->right, $newMax);
}`,
      java: `class Solution {
    public int goodNodes(TreeNode root) {
        return count(root, root.val);
    }

    private int count(TreeNode node, int maxSoFar) {
        if (node == null) {
            return 0;
        }
        int good = node.val >= maxSoFar ? 1 : 0;
        int newMax = Math.max(maxSoFar, node.val);
        return good + count(node.left, newMax) + count(node.right, newMax);
    }
}`,
    },
    notes: [
      'Passing state down: `max_so_far` is a parameter, so each path keeps its own copy. Numbers are passed by value in all four languages, so a child cannot change its parent\'s maximum.',
      'Turning a condition into 0 or 1: Python `1 if cond else 0`, the others `cond ? 1 : 0`.',
    ],
  },

  'validate-binary-search-tree': {
    problem: 'You get the `root` of a binary tree. Return `true` if it is a valid binary search tree: every value in a node\'s left subtree is smaller than the node, and every value in its right subtree is bigger.',
    example: { input: 'root = [5, 1, 4, null, null, 3, 6]', output: 'false', why: '`3` sits in the right subtree of `5` but is smaller than 5.' },
    idea: 'Checking only parent and child is not enough. Pass down an allowed range `(low, high)`: going left, the node\'s value becomes the new upper bound; going right, it becomes the new lower bound. "No bound" is `None` / `null`.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def is_valid_bst(root: TreeNode | None) -> bool:
    def valid(node: TreeNode | None, low: int | None, high: int | None) -> bool:
        if node is None:
            return True
        if low is not None and node.val <= low:
            return False
        if high is not None and node.val >= high:
            return False
        return valid(node.left, low, node.val) and valid(node.right, node.val, high)

    return valid(root, None, None)`,
      javascript: `function isValidBST(root) {
    function valid(node, low, high) {
        if (node === null) {
            return true;
        }
        if (low !== null && node.val <= low) {
            return false;
        }
        if (high !== null && node.val >= high) {
            return false;
        }
        return valid(node.left, low, node.val) && valid(node.right, node.val, high);
    }

    return valid(root, null, null);
}`,
      php: `function isValidBST(?TreeNode $root): bool
{
    return validRange($root, null, null);
}

function validRange(?TreeNode $node, ?int $low, ?int $high): bool
{
    if ($node === null) {
        return true;
    }
    if ($low !== null && $node->val <= $low) {
        return false;
    }
    if ($high !== null && $node->val >= $high) {
        return false;
    }
    return validRange($node->left, $low, $node->val) && validRange($node->right, $node->val, $high);
}`,
      java: `class Solution {
    public boolean isValidBST(TreeNode root) {
        return valid(root, null, null);
    }

    private boolean valid(TreeNode node, Integer low, Integer high) {
        if (node == null) {
            return true;
        }
        if (low != null && node.val <= low) {
            return false;
        }
        if (high != null && node.val >= high) {
            return false;
        }
        return valid(node.left, low, node.val) && valid(node.right, node.val, high);
    }
}`,
    },
    notes: [
      'A number that may be missing: Python `int | None`, PHP `?int`, Java `Integer` (the object type, which can be `null`; plain `int` cannot). JS variables can hold `null` anyway.',
      'Using `null` for "no bound" avoids picking a fake smallest number. Values can be as low as the smallest `int`, so a guess like `-1000000` would be wrong.',
    ],
  },

  'kth-smallest-element-in-a-bst': {
    problem: 'You get the `root` of a binary search tree and a number `k`. Return the `k`-th smallest value in the tree (counting from 1).',
    example: { input: 'root = [3, 1, 4, null, 2], k = 1', output: '1' },
    idea: 'An in-order walk (left, node, right) of a binary search tree visits values from smallest to largest. Do it with an explicit stack and stop at the `k`-th visited node.',
    complexity: { time: 'O(h + k)', space: 'O(h)' },
    code: {
      python: `def kth_smallest(root: TreeNode | None, k: int) -> int:
    stack = []
    node = root
    while node is not None or stack:
        while node is not None:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right
    return -1`,
      javascript: `function kthSmallest(root, k) {
    const stack = [];
    let node = root;
    while (node !== null || stack.length > 0) {
        while (node !== null) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        k--;
        if (k === 0) {
            return node.val;
        }
        node = node.right;
    }
    return -1;
}`,
      php: `function kthSmallest(?TreeNode $root, int $k): int
{
    $stack = [];
    $node = $root;
    while ($node !== null || !empty($stack)) {
        while ($node !== null) {
            $stack[] = $node;
            $node = $node->left;
        }
        $node = array_pop($stack);
        $k--;
        if ($k === 0) {
            return $node->val;
        }
        $node = $node->right;
    }
    return -1;
}`,
      java: `import java.util.*;

class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode node = root;
        while (node != null || !stack.isEmpty()) {
            while (node != null) {
                stack.push(node);
                node = node.left;
            }
            node = stack.pop();
            k--;
            if (k == 0) {
                return node.val;
            }
            node = node.right;
        }
        return -1;
    }
}`,
    },
    notes: [
      'This is the standard iterative in-order traversal; learn its shape once ("go left as far as possible, pop, go right") and you can read it in any language.',
      'Changing a parameter (`k -= 1`, `k--`) only changes the local copy, which is fine here because nobody outside needs the old value.',
    ],
  },

  'construct-binary-tree-from-preorder-and-inorder-traversal': {
    problem: 'You get two lists of the same tree\'s values (all different): `preorder` (node, left, right) and `inorder` (left, node, right). Rebuild the tree and return its root.',
    example: { input: 'preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]', output: '[3, 9, 20, null, null, 15, 7]' },
    idea: 'The first value of `preorder` is the root. Its position in `inorder` splits the values into the left subtree (before it) and the right subtree (after it). Build recursively: read the next preorder value as the root of the current range, then build its left range, then its right range. A map from value to inorder index makes each split O(1).',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def build_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:
    index_of = {value: i for i, value in enumerate(inorder)}
    next_root = 0

    def build(left: int, right: int) -> TreeNode | None:
        nonlocal next_root
        if left > right:
            return None
        value = preorder[next_root]
        next_root += 1
        node = TreeNode(value)
        mid = index_of[value]
        node.left = build(left, mid - 1)
        node.right = build(mid + 1, right)
        return node

    return build(0, len(inorder) - 1)`,
      javascript: `function buildTree(preorder, inorder) {
    const indexOf = new Map(inorder.map((value, i) => [value, i]));
    let nextRoot = 0;

    function build(left, right) {
        if (left > right) {
            return null;
        }
        const value = preorder[nextRoot];
        nextRoot++;
        const node = new TreeNode(value);
        const mid = indexOf.get(value);
        node.left = build(left, mid - 1);
        node.right = build(mid + 1, right);
        return node;
    }

    return build(0, inorder.length - 1);
}`,
      php: `function buildTree(array $preorder, array $inorder): ?TreeNode
{
    $indexOf = array_flip($inorder);
    $nextRoot = 0;

    $build = function (int $left, int $right) use (&$build, &$nextRoot, $preorder, $indexOf): ?TreeNode {
        if ($left > $right) {
            return null;
        }
        $value = $preorder[$nextRoot];
        $nextRoot++;
        $node = new TreeNode($value);
        $mid = $indexOf[$value];
        $node->left = $build($left, $mid - 1);
        $node->right = $build($mid + 1, $right);
        return $node;
    };

    return $build(0, count($inorder) - 1);
}`,
      java: `import java.util.*;

class Solution {
    private Map<Integer, Integer> indexOf = new HashMap<>();
    private int[] preorder;
    private int nextRoot = 0;

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        this.preorder = preorder;
        for (int i = 0; i < inorder.length; i++) {
            indexOf.put(inorder[i], i);
        }
        return build(0, inorder.length - 1);
    }

    private TreeNode build(int left, int right) {
        if (left > right) {
            return null;
        }
        int value = preorder[nextRoot];
        nextRoot++;
        TreeNode node = new TreeNode(value);
        int mid = indexOf.get(value);
        node.left = build(left, mid - 1);
        node.right = build(mid + 1, right);
        return node;
    }
}`,
    },
    notes: [
      'Value → index map: Python dict comprehension `{value: i for i, value in enumerate(inorder)}`, JS `new Map(inorder.map((value, i) => [value, i]))`, PHP `array_flip($inorder)` (values become keys), Java a loop with `put`.',
      'Shared counter `next_root`: Python `nonlocal`, JS closure, PHP `use (&$nextRoot)`, Java a field. The left subtree must be built before the right one, because both read the counter in preorder order.',
      'Java `this.preorder = preorder` copies the parameter into the field with the same name; `this.` tells them apart.',
    ],
  },

  'binary-tree-maximum-path-sum': {
    problem: 'A path is any chain of connected nodes (each used once); it does not need to pass through the root. Values may be negative. Return the largest possible sum of a non-empty path.',
    example: { input: 'root = [-10, 9, 20, null, null, 15, 7]', output: '42', why: 'The path `15 → 20 → 7` sums to 42.' },
    idea: 'For each node, compute the best "downward" gain it can offer its parent: its value plus the better of its two children\'s gains, where a negative gain is treated as 0 (just do not go there). While doing that, a path can also bend at this node: `value + left gain + right gain`. Track the best bend seen anywhere.',
    complexity: { time: 'O(n)', space: 'O(h)' },
    code: {
      python: `def max_path_sum(root: TreeNode) -> int:
    best = root.val

    def gain(node: TreeNode | None) -> int:
        nonlocal best
        if node is None:
            return 0
        left = max(gain(node.left), 0)
        right = max(gain(node.right), 0)
        best = max(best, node.val + left + right)
        return node.val + max(left, right)

    gain(root)
    return best`,
      javascript: `function maxPathSum(root) {
    let best = root.val;

    function gain(node) {
        if (node === null) {
            return 0;
        }
        const left = Math.max(gain(node.left), 0);
        const right = Math.max(gain(node.right), 0);
        best = Math.max(best, node.val + left + right);
        return node.val + Math.max(left, right);
    }

    gain(root);
    return best;
}`,
      php: `function maxPathSum(TreeNode $root): int
{
    $best = $root->val;

    $gain = function (?TreeNode $node) use (&$gain, &$best): int {
        if ($node === null) {
            return 0;
        }
        $left = max($gain($node->left), 0);
        $right = max($gain($node->right), 0);
        $best = max($best, $node->val + $left + $right);
        return $node->val + max($left, $right);
    };

    $gain($root);
    return $best;
}`,
      java: `class Solution {
    private int best;

    public int maxPathSum(TreeNode root) {
        best = root.val;
        gain(root);
        return best;
    }

    private int gain(TreeNode node) {
        if (node == null) {
            return 0;
        }
        int left = Math.max(gain(node.left), 0);
        int right = Math.max(gain(node.right), 0);
        best = Math.max(best, node.val + left + right);
        return node.val + Math.max(left, right);
    }
}`,
    },
    notes: [
      'Same shape as Diameter of Binary Tree: return one value up, track the global best on the side. Spotting the shape matters more than the language.',
      '`best` starts at `root.val`, not 0, because every value can be negative and the path must have at least one node.',
      'Recursive closures: PHP must list the closure itself in `use (&$gain)` to call itself. JS and Python inner functions can call themselves by name.',
    ],
  },

  'serialize-and-deserialize-binary-tree': {
    problem: 'Design a `Codec` with `serialize(root)`, which turns a binary tree into a string, and `deserialize(data)`, which turns that string back into the same tree. You choose the string format.',
    example: { input: 'root = [1, 2, 3, null, null, 4, 5]', output: 'serialize gives "1,2,N,N,3,4,N,N,5,N,N"; deserialize rebuilds the same tree' },
    idea: 'Write the tree in preorder (node, left, right) and mark every missing child with `N`. Because empty spots are written, the string has enough information to rebuild the exact shape: read tokens in the same order, and an `N` means "no node here".',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `class Codec:
    def serialize(self, root: TreeNode | None) -> str:
        parts = []

        def write(node: TreeNode | None) -> None:
            if node is None:
                parts.append("N")
                return
            parts.append(str(node.val))
            write(node.left)
            write(node.right)

        write(root)
        return ",".join(parts)

    def deserialize(self, data: str) -> TreeNode | None:
        tokens = data.split(",")
        pos = 0

        def read() -> TreeNode | None:
            nonlocal pos
            token = tokens[pos]
            pos += 1
            if token == "N":
                return None
            node = TreeNode(int(token))
            node.left = read()
            node.right = read()
            return node

        return read()`,
      javascript: `class Codec {
    serialize(root) {
        const parts = [];
        const write = (node) => {
            if (node === null) {
                parts.push('N');
                return;
            }
            parts.push(String(node.val));
            write(node.left);
            write(node.right);
        };
        write(root);
        return parts.join(',');
    }

    deserialize(data) {
        const tokens = data.split(',');
        let pos = 0;
        const read = () => {
            const token = tokens[pos];
            pos++;
            if (token === 'N') {
                return null;
            }
            const node = new TreeNode(Number(token));
            node.left = read();
            node.right = read();
            return node;
        };
        return read();
    }
}`,
      php: `class Codec
{
    public function serialize(?TreeNode $root): string
    {
        $parts = [];
        $write = function (?TreeNode $node) use (&$write, &$parts): void {
            if ($node === null) {
                $parts[] = 'N';
                return;
            }
            $parts[] = (string) $node->val;
            $write($node->left);
            $write($node->right);
        };
        $write($root);
        return implode(',', $parts);
    }

    public function deserialize(string $data): ?TreeNode
    {
        $tokens = explode(',', $data);
        $pos = 0;
        $read = function () use (&$read, &$pos, $tokens): ?TreeNode {
            $token = $tokens[$pos];
            $pos++;
            if ($token === 'N') {
                return null;
            }
            $node = new TreeNode((int) $token);
            $node->left = $read();
            $node->right = $read();
            return $node;
        };
        return $read();
    }
}`,
      java: `import java.util.*;

class Codec {
    public String serialize(TreeNode root) {
        StringBuilder parts = new StringBuilder();
        write(root, parts);
        return parts.toString();
    }

    private void write(TreeNode node, StringBuilder parts) {
        if (parts.length() > 0) {
            parts.append(',');
        }
        if (node == null) {
            parts.append('N');
            return;
        }
        parts.append(node.val);
        write(node.left, parts);
        write(node.right, parts);
    }

    private String[] tokens;
    private int pos;

    public TreeNode deserialize(String data) {
        tokens = data.split(",");
        pos = 0;
        return read();
    }

    private TreeNode read() {
        String token = tokens[pos];
        pos++;
        if (token.equals("N")) {
            return null;
        }
        TreeNode node = new TreeNode(Integer.parseInt(token));
        node.left = read();
        node.right = read();
        return node;
    }
}`,
    },
    notes: [
      'Split and join: Python `data.split(",")` / `",".join(parts)`, JS `split(\',\')` / `parts.join(\',\')`, PHP `explode(\',\', $data)` / `implode(\',\', $parts)`, Java `data.split(",")` / a `StringBuilder`.',
      'Python `",".join(parts)` is called on the separator, not on the list. JS and PHP put the list in charge (`parts.join(\',\')`, `implode(\',\', $parts)`).',
      'Java `String.split` takes a regular expression. A comma is safe, but splitting on `"."` or `"|"` would need escaping (`"\\\\."`).',
      'JS uses arrow functions (`const write = (node) => {...}`) inside methods; they can see `parts` and `pos` from the method around them, like Python closures.',
    ],
  },
}
