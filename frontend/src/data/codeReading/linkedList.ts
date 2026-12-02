import type { CodeReading } from './types'

export const LINKED_LIST: Record<string, CodeReading> = {
  'reverse-linked-list': {
    problem: 'You get the `head` of a singly linked list: each node has a value `val` and a pointer `next` to the following node (or nothing at the end). Reverse the list and return the new head.',
    example: { input: 'head = 1 → 2 → 3 → 4 → 5', output: '5 → 4 → 3 → 2 → 1' },
    idea: 'Walk the list once and turn every arrow around. Keep `prev` (the part already reversed) and `curr` (the node being turned). Save `curr.next` first, because you are about to overwrite it. When `curr` runs off the end, `prev` is the new head.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def reverse_list(head: ListNode | None) -> ListNode | None:
    prev = None
    curr = head
    while curr is not None:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    return prev`,
      javascript: `function reverseList(head) {
    let prev = null;
    let curr = head;
    while (curr !== null) {
        const nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }
    return prev;
}`,
      php: `function reverseList(?ListNode $head): ?ListNode
{
    $prev = null;
    $curr = $head;
    while ($curr !== null) {
        $nextNode = $curr->next;
        $curr->next = $prev;
        $prev = $curr;
        $curr = $nextNode;
    }
    return $prev;
}`,
      java: `class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;
        while (curr != null) {
            ListNode nextNode = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextNode;
        }
        return prev;
    }
}`,
    },
    notes: [
      'The node class is given by LeetCode. It is the same idea everywhere: a value and a `next` reference. In Python `class ListNode: def __init__(self, val=0, next=None)`, in Java `class ListNode { int val; ListNode next; }`.',
      '"Nothing" is `None` in Python and `null` in JS, PHP and Java.',
      'Reading a field: `curr.next` in Python, JS and Java, but `$curr->next` in PHP (`->` for objects, `[]` for arrays).',
      'May be empty: Python writes `ListNode | None`, PHP `?ListNode` (the `?` means "or null"). In Java any object variable can already be `null`.',
    ],
  },

  'merge-two-sorted-lists': {
    problem: 'You get the heads of two sorted linked lists `list1` and `list2`. Join them into one sorted list by relinking their nodes, and return its head.',
    example: { input: 'list1 = 1 → 2 → 4, list2 = 1 → 3 → 4', output: '1 → 1 → 2 → 3 → 4 → 4' },
    idea: 'Start from a fake "dummy" node so you never need a special case for the first node. Keep a `tail` pointer at the end of the merged list. Each step, attach the smaller of the two front nodes and move forward. When one list runs out, attach the rest of the other.',
    complexity: { time: 'O(n + m)', space: 'O(1)' },
    code: {
      python: `def merge_two_lists(list1: ListNode | None, list2: ListNode | None) -> ListNode | None:
    dummy = ListNode()
    tail = dummy
    while list1 is not None and list2 is not None:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 if list1 is not None else list2
    return dummy.next`,
      javascript: `function mergeTwoLists(list1, list2) {
    const dummy = new ListNode();
    let tail = dummy;
    while (list1 !== null && list2 !== null) {
        if (list1.val <= list2.val) {
            tail.next = list1;
            list1 = list1.next;
        } else {
            tail.next = list2;
            list2 = list2.next;
        }
        tail = tail.next;
    }
    tail.next = list1 ?? list2;
    return dummy.next;
}`,
      php: `function mergeTwoLists(?ListNode $list1, ?ListNode $list2): ?ListNode
{
    $dummy = new ListNode();
    $tail = $dummy;
    while ($list1 !== null && $list2 !== null) {
        if ($list1->val <= $list2->val) {
            $tail->next = $list1;
            $list1 = $list1->next;
        } else {
            $tail->next = $list2;
            $list2 = $list2->next;
        }
        $tail = $tail->next;
    }
    $tail->next = $list1 ?? $list2;
    return $dummy->next;
}`,
      java: `class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode();
        ListNode tail = dummy;
        while (list1 != null && list2 != null) {
            if (list1.val <= list2.val) {
                tail.next = list1;
                list1 = list1.next;
            } else {
                tail.next = list2;
                list2 = list2.next;
            }
            tail = tail.next;
        }
        tail.next = list1 != null ? list1 : list2;
        return dummy.next;
    }
}`,
    },
    notes: [
      '"This one, or that one if it is null": JS and PHP have `??` (`list1 ?? list2`). Python and Java write it as a conditional expression.',
      'Creating an object: `ListNode()` in Python (no `new`), `new ListNode()` in JS, PHP and Java.',
      'The dummy node trick is used in many list problems: the real answer is always `dummy.next`.',
    ],
  },

  'linked-list-cycle': {
    problem: 'You get the `head` of a linked list. Return `true` if following `next` pointers ever brings you back to a node you already visited (the list has a cycle), otherwise `false`.',
    example: { input: '3 → 2 → 0 → -4, and -4 points back to 2', output: 'true' },
    idea: 'Floyd\'s "tortoise and hare": move `slow` one step and `fast` two steps at a time. If there is no cycle, `fast` reaches the end. If there is one, `fast` laps `slow` inside the loop and they land on the same node. No extra memory needed.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def has_cycle(head: ListNode | None) -> bool:
    slow = head
    fast = head
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
      javascript: `function hasCycle(head) {
    let slow = head;
    let fast = head;
    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) {
            return true;
        }
    }
    return false;
}`,
      php: `function hasCycle(?ListNode $head): bool
{
    $slow = $head;
    $fast = $head;
    while ($fast !== null && $fast->next !== null) {
        $slow = $slow->next;
        $fast = $fast->next->next;
        if ($slow === $fast) {
            return true;
        }
    }
    return false;
}`,
      java: `class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
    }
}`,
    },
    notes: [
      '"Is it the very same node?" (not just an equal value): Python `slow is fast`, JS `===`, PHP `===` (same instance for objects; `==` would compare the fields) and Java `==` for objects.',
      'The loop checks `fast.next` before using `fast.next.next`, so it never reads a field of `null`. All four languages stop at the first false part of `and` / `&&`.',
    ],
  },

  'reorder-list': {
    problem: 'You get the head of a list `L0 → L1 → … → Ln`. Reorder it in place to `L0 → Ln → L1 → Ln-1 → L2 → …` by changing links, not values. Return nothing.',
    example: { input: '1 → 2 → 3 → 4 → 5', output: '1 → 5 → 2 → 4 → 3' },
    idea: 'Three steps you already know: find the middle with slow and fast pointers, reverse the second half, then merge the two halves by taking one node from each in turn.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def reorder_list(head: ListNode) -> None:
    # 1. find the middle
    slow, fast = head, head.next
    while fast is not None and fast.next is not None:
        slow = slow.next
        fast = fast.next.next
    # 2. reverse the second half
    second = slow.next
    slow.next = None
    prev = None
    while second is not None:
        next_node = second.next
        second.next = prev
        prev = second
        second = next_node
    # 3. merge the two halves
    first, second = head, prev
    while second is not None:
        next1, next2 = first.next, second.next
        first.next = second
        second.next = next1
        first, second = next1, next2`,
      javascript: `function reorderList(head) {
    // 1. find the middle
    let slow = head;
    let fast = head.next;
    while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    // 2. reverse the second half
    let second = slow.next;
    slow.next = null;
    let prev = null;
    while (second !== null) {
        const nextNode = second.next;
        second.next = prev;
        prev = second;
        second = nextNode;
    }
    // 3. merge the two halves
    let first = head;
    second = prev;
    while (second !== null) {
        const next1 = first.next;
        const next2 = second.next;
        first.next = second;
        second.next = next1;
        first = next1;
        second = next2;
    }
}`,
      php: `function reorderList(ListNode $head): void
{
    // 1. find the middle
    $slow = $head;
    $fast = $head->next;
    while ($fast !== null && $fast->next !== null) {
        $slow = $slow->next;
        $fast = $fast->next->next;
    }
    // 2. reverse the second half
    $second = $slow->next;
    $slow->next = null;
    $prev = null;
    while ($second !== null) {
        $nextNode = $second->next;
        $second->next = $prev;
        $prev = $second;
        $second = $nextNode;
    }
    // 3. merge the two halves
    $first = $head;
    $second = $prev;
    while ($second !== null) {
        $next1 = $first->next;
        $next2 = $second->next;
        $first->next = $second;
        $second->next = $next1;
        $first = $next1;
        $second = $next2;
    }
}`,
      java: `class Solution {
    public void reorderList(ListNode head) {
        // 1. find the middle
        ListNode slow = head;
        ListNode fast = head.next;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
        // 2. reverse the second half
        ListNode second = slow.next;
        slow.next = null;
        ListNode prev = null;
        while (second != null) {
            ListNode nextNode = second.next;
            second.next = prev;
            prev = second;
            second = nextNode;
        }
        // 3. merge the two halves
        ListNode first = head;
        second = prev;
        while (second != null) {
            ListNode next1 = first.next;
            ListNode next2 = second.next;
            first.next = second;
            second.next = next1;
            first = next1;
            second = next2;
        }
    }
}`,
    },
    notes: [
      'Returning nothing: Python `-> None`, PHP `: void`, Java `void`. JS has no return types; the function simply has no `return`.',
      'Python swaps two variables at once with `first, second = next1, next2`. The others need one line per variable (in a real swap they would need a temporary variable).',
      'Objects are passed by reference in all four: changing `first.next` inside the function changes the caller\'s list, which is why no return value is needed.',
    ],
  },

  'remove-nth-node-from-end-of-list': {
    problem: 'You get the `head` of a linked list and a number `n`. Remove the `n`-th node counted from the end and return the head.',
    example: { input: 'head = 1 → 2 → 3 → 4 → 5, n = 2', output: '1 → 2 → 3 → 5' },
    idea: 'Move a `fast` pointer `n` nodes ahead. Then move `fast` and `slow` together until `fast` falls off the end: `slow` is now just before the node to remove. Starting `slow` at a dummy node handles removing the head itself.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:
    dummy = ListNode(0, head)
    fast = head
    for _ in range(n):
        fast = fast.next
    slow = dummy
    while fast is not None:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next`,
      javascript: `function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0, head);
    let fast = head;
    for (let i = 0; i < n; i++) {
        fast = fast.next;
    }
    let slow = dummy;
    while (fast !== null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,
      php: `function removeNthFromEnd(?ListNode $head, int $n): ?ListNode
{
    $dummy = new ListNode(0, $head);
    $fast = $head;
    for ($i = 0; $i < $n; $i++) {
        $fast = $fast->next;
    }
    $slow = $dummy;
    while ($fast !== null) {
        $slow = $slow->next;
        $fast = $fast->next;
    }
    $slow->next = $slow->next->next;
    return $dummy->next;
}`,
      java: `class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);
        ListNode fast = head;
        for (int i = 0; i < n; i++) {
            fast = fast.next;
        }
        ListNode slow = dummy;
        while (fast != null) {
            slow = slow.next;
            fast = fast.next;
        }
        slow.next = slow.next.next;
        return dummy.next;
    }
}`,
    },
    notes: [
      '"Repeat n times" without using the counter: Python `for _ in range(n)` (`_` = "I do not need this name"). The others write a normal counting loop.',
      'Removing a node is just skipping it: `slow.next = slow.next.next`. Java and JS free the skipped node automatically (garbage collection); Python and PHP do the same with reference counting.',
    ],
  },

  'copy-list-with-random-pointer': {
    problem: 'Each node of a linked list has `val`, `next` and an extra pointer `random` that points to any node in the list or to nothing. Return a deep copy: brand-new nodes with the same values and the same `next` / `random` structure.',
    example: { input: '7 → 13 → 11 → 10 → 1, where 13.random = 7, 11.random = 1, 10.random = 11, 1.random = 7', output: 'a new list with the same values and the same random links between the new nodes' },
    idea: 'Two passes with a hash map from each old node to its copy. Pass 1 creates every copy. Pass 2 sets each copy\'s `next` and `random` by looking up the copies of the old node\'s `next` and `random`.',
    complexity: { time: 'O(n)', space: 'O(n)' },
    code: {
      python: `def copy_random_list(head: Node | None) -> Node | None:
    copy_of = {None: None}
    node = head
    while node is not None:
        copy_of[node] = Node(node.val)
        node = node.next
    node = head
    while node is not None:
        copy_of[node].next = copy_of[node.next]
        copy_of[node].random = copy_of[node.random]
        node = node.next
    return copy_of[head]`,
      javascript: `function copyRandomList(head) {
    const copyOf = new Map([[null, null]]);
    let node = head;
    while (node !== null) {
        copyOf.set(node, new Node(node.val));
        node = node.next;
    }
    node = head;
    while (node !== null) {
        copyOf.get(node).next = copyOf.get(node.next);
        copyOf.get(node).random = copyOf.get(node.random);
        node = node.next;
    }
    return copyOf.get(head);
}`,
      php: `function copyRandomList(?Node $head): ?Node
{
    $copyOf = new SplObjectStorage();
    $node = $head;
    while ($node !== null) {
        $copyOf[$node] = new Node($node->val);
        $node = $node->next;
    }
    $node = $head;
    while ($node !== null) {
        $copyOf[$node]->next = $node->next === null ? null : $copyOf[$node->next];
        $copyOf[$node]->random = $node->random === null ? null : $copyOf[$node->random];
        $node = $node->next;
    }
    return $head === null ? null : $copyOf[$head];
}`,
      java: `import java.util.*;

class Solution {
    public Node copyRandomList(Node head) {
        Map<Node, Node> copyOf = new HashMap<>();
        copyOf.put(null, null);
        Node node = head;
        while (node != null) {
            copyOf.put(node, new Node(node.val));
            node = node.next;
        }
        node = head;
        while (node != null) {
            copyOf.get(node).next = copyOf.get(node.next);
            copyOf.get(node).random = copyOf.get(node.random);
            node = node.next;
        }
        return copyOf.get(head);
    }
}`,
    },
    notes: [
      'Objects as map keys: Python dict, JS `Map` and Java `HashMap` accept them directly (by identity here). A PHP array cannot, so PHP uses `SplObjectStorage`, a map whose keys are objects.',
      'Storing `null → null` in the map (Python `{None: None}`, JS `new Map([[null, null]])`, Java `put(null, null)`) means "copy of nothing is nothing", so `next` and `random` need no `if`. `SplObjectStorage` cannot hold `null`, so PHP checks with `=== null` instead.',
      'A JS plain object `{}` would turn every key into a string, so it cannot map objects. That is why JS uses `Map` here.',
    ],
  },

  'add-two-numbers': {
    problem: 'Two non-negative numbers are stored as linked lists of digits in reverse order (ones digit first). Add the numbers and return the sum as a list in the same format.',
    example: { input: 'l1 = 2 → 4 → 3, l2 = 5 → 6 → 4', output: '7 → 0 → 8', why: '`342 + 465 = 807`.' },
    idea: 'Add digit by digit like on paper, starting from the ones. Keep a `carry`. Each new node holds `total % 10`, and the carry becomes `total / 10` (integer division). Keep going while either list has digits or a carry is left.',
    complexity: { time: 'O(max(n, m))', space: 'O(max(n, m)) for the result' },
    code: {
      python: `def add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:
    dummy = ListNode()
    tail = dummy
    carry = 0
    while l1 is not None or l2 is not None or carry > 0:
        total = carry
        if l1 is not None:
            total += l1.val
            l1 = l1.next
        if l2 is not None:
            total += l2.val
            l2 = l2.next
        carry = total // 10
        tail.next = ListNode(total % 10)
        tail = tail.next
    return dummy.next`,
      javascript: `function addTwoNumbers(l1, l2) {
    const dummy = new ListNode();
    let tail = dummy;
    let carry = 0;
    while (l1 !== null || l2 !== null || carry > 0) {
        let total = carry;
        if (l1 !== null) {
            total += l1.val;
            l1 = l1.next;
        }
        if (l2 !== null) {
            total += l2.val;
            l2 = l2.next;
        }
        carry = Math.floor(total / 10);
        tail.next = new ListNode(total % 10);
        tail = tail.next;
    }
    return dummy.next;
}`,
      php: `function addTwoNumbers(?ListNode $l1, ?ListNode $l2): ?ListNode
{
    $dummy = new ListNode();
    $tail = $dummy;
    $carry = 0;
    while ($l1 !== null || $l2 !== null || $carry > 0) {
        $total = $carry;
        if ($l1 !== null) {
            $total += $l1->val;
            $l1 = $l1->next;
        }
        if ($l2 !== null) {
            $total += $l2->val;
            $l2 = $l2->next;
        }
        $carry = intdiv($total, 10);
        $tail->next = new ListNode($total % 10);
        $tail = $tail->next;
    }
    return $dummy->next;
}`,
      java: `class Solution {
    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
        ListNode dummy = new ListNode();
        ListNode tail = dummy;
        int carry = 0;
        while (l1 != null || l2 != null || carry > 0) {
            int total = carry;
            if (l1 != null) {
                total += l1.val;
                l1 = l1.next;
            }
            if (l2 != null) {
                total += l2.val;
                l2 = l2.next;
            }
            carry = total / 10;
            tail.next = new ListNode(total % 10);
            tail = tail.next;
        }
        return dummy.next;
    }
}`,
    },
    notes: [
      'The function changes `l1` and `l2` (moves them forward). That only changes the local names, not the caller\'s lists: the nodes themselves are not modified.',
      '`or` / `||` with three conditions reads the same in all four languages.',
      'Integer division by 10 for the carry: `// 10`, `Math.floor(total / 10)`, `intdiv($total, 10)` and plain `/ 10` in Java.',
    ],
  },

  'find-the-duplicate-number': {
    problem: 'You get a list `nums` of `n + 1` integers where every value is between `1` and `n`. Exactly one value is repeated (maybe several times). Return it without changing the list and with O(1) extra memory.',
    example: { input: 'nums = [1, 3, 4, 2, 2]', output: '2' },
    idea: 'Treat each value as a pointer: index `i` points to index `nums[i]`. Because two positions hold the same value, two arrows point at the same index, which makes a cycle, and the duplicate is where the cycle starts. Floyd\'s algorithm finds it: first let slow and fast meet, then move one pointer from the start and one from the meeting point, one step each; they meet at the duplicate.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def find_duplicate(nums: list[int]) -> int:
    slow = nums[0]
    fast = nums[nums[0]]
    while slow != fast:
        slow = nums[slow]
        fast = nums[nums[fast]]
    slow = 0
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow`,
      javascript: `function findDuplicate(nums) {
    let slow = nums[0];
    let fast = nums[nums[0]];
    while (slow !== fast) {
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    slow = 0;
    while (slow !== fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
      php: `function findDuplicate(array $nums): int
{
    $slow = $nums[0];
    $fast = $nums[$nums[0]];
    while ($slow !== $fast) {
        $slow = $nums[$slow];
        $fast = $nums[$nums[$fast]];
    }
    $slow = 0;
    while ($slow !== $fast) {
        $slow = $nums[$slow];
        $fast = $nums[$fast];
    }
    return $slow;
}`,
      java: `class Solution {
    public int findDuplicate(int[] nums) {
        int slow = nums[0];
        int fast = nums[nums[0]];
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[nums[fast]];
        }
        slow = 0;
        while (slow != fast) {
            slow = nums[slow];
            fast = nums[fast];
        }
        return slow;
    }
}`,
    },
    notes: [
      'Same idea as Linked List Cycle, but the "nodes" are indexes and `next` is `nums[i]`. No list objects are created.',
      '`nums[nums[fast]]` reads from the inside out: first `nums[fast]`, then use that value as the next index. It reads the same in all four languages.',
      'A simpler O(n)-memory answer would use a set (like Contains Duplicate); this problem forbids it, which is why the cycle trick is needed.',
    ],
  },

  'lru-cache': {
    problem: 'Design an `LRUCache` with a fixed `capacity`. `get(key)` returns the value or `-1`. `put(key, value)` inserts or updates; if the cache is full, first remove the least recently used key. Both must run in O(1). Using a key (get or put) makes it the most recently used.',
    example: { input: 'LRUCache(2), put(1, 1), put(2, 2), get(1), put(3, 3), get(2), get(3)', output: 'get(1) = 1, get(2) = -1, get(3) = 3', why: 'After `get(1)`, key 2 is the oldest, so `put(3, 3)` removes it.' },
    idea: 'Use a map that remembers insertion order, so the oldest key is always first. Using a key = remove it and insert it again, which moves it to the newest end. When full, delete the first key. Python dict, JS `Map`, PHP arrays and Java `LinkedHashMap` all keep insertion order. In interviews you may be asked to build this yourself from a hash map plus a doubly linked list.',
    complexity: { time: 'O(1) per operation', space: 'O(capacity)' },
    code: {
      python: `class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = {}  # keeps insertion order: oldest first

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        value = self.cache.pop(key)
        self.cache[key] = value
        return value

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.pop(key)
        elif len(self.cache) == self.capacity:
            oldest = next(iter(self.cache))
            self.cache.pop(oldest)
        self.cache[key] = value`,
      javascript: `class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map(); // keeps insertion order: oldest first
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }
        const value = this.cache.get(key);
        this.cache.delete(key);
        this.cache.set(key, value);
        return value;
    }

    put(key, value) {
        if (this.cache.has(key)) {
            this.cache.delete(key);
        } else if (this.cache.size === this.capacity) {
            const oldest = this.cache.keys().next().value;
            this.cache.delete(oldest);
        }
        this.cache.set(key, value);
    }
}`,
      php: `class LRUCache
{
    private array $cache = []; // keeps insertion order: oldest first

    public function __construct(private int $capacity)
    {
    }

    public function get(int $key): int
    {
        if (!array_key_exists($key, $this->cache)) {
            return -1;
        }
        $value = $this->cache[$key];
        unset($this->cache[$key]);
        $this->cache[$key] = $value;
        return $value;
    }

    public function put(int $key, int $value): void
    {
        if (array_key_exists($key, $this->cache)) {
            unset($this->cache[$key]);
        } elseif (count($this->cache) === $this->capacity) {
            unset($this->cache[array_key_first($this->cache)]);
        }
        $this->cache[$key] = $value;
    }
}`,
      java: `import java.util.*;

class LRUCache {
    private final int capacity;
    private final LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(); // keeps insertion order: oldest first

    public LRUCache(int capacity) {
        this.capacity = capacity;
    }

    public int get(int key) {
        if (!cache.containsKey(key)) {
            return -1;
        }
        int value = cache.remove(key);
        cache.put(key, value);
        return value;
    }

    public void put(int key, int value) {
        if (cache.containsKey(key)) {
            cache.remove(key);
        } else if (cache.size() == capacity) {
            int oldest = cache.keySet().iterator().next();
            cache.remove(oldest);
        }
        cache.put(key, value);
    }
}`,
    },
    notes: [
      'The first (oldest) key: Python `next(iter(self.cache))`, JS `this.cache.keys().next().value`, PHP `array_key_first($this->cache)`, Java `cache.keySet().iterator().next()`. All four ask an iterator for its first item.',
      'Remove and get the value in one step: Python `dict.pop(key)` and Java `map.remove(key)` return the removed value. JS `Map.delete` returns only `true` / `false`, so JS reads the value first.',
      'PHP `public function __construct(private int $capacity)` declares and fills the field in one line (constructor promotion, PHP 8). Java writes the field and `this.capacity = capacity` separately.',
      'Java `HashMap` does not keep order; `LinkedHashMap` does. Picking the right map class is part of the answer in Java.',
    ],
  },

  'merge-k-sorted-lists': {
    problem: 'You get an array of `k` sorted linked lists. Merge them all into one sorted linked list and return its head.',
    example: { input: 'lists = [1 → 4 → 5, 1 → 3 → 4, 2 → 6]', output: '1 → 1 → 2 → 3 → 4 → 4 → 5 → 6' },
    idea: 'Reuse Merge Two Sorted Lists. Merge the lists in pairs (1 with 2, 3 with 4, …), which halves their number each round, and repeat until one list is left. With `N` nodes in total that is `log k` rounds of O(N) work. A min-heap of the `k` front nodes is the other common answer.',
    complexity: { time: 'O(N log k)', space: 'O(k) for the list of lists' },
    code: {
      python: `def merge_k_lists(lists: list[ListNode | None]) -> ListNode | None:
    if not lists:
        return None
    while len(lists) > 1:
        merged = []
        for i in range(0, len(lists), 2):
            second = lists[i + 1] if i + 1 < len(lists) else None
            merged.append(merge_two(lists[i], second))
        lists = merged
    return lists[0]


def merge_two(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    dummy = ListNode()
    tail = dummy
    while a is not None and b is not None:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a if a is not None else b
    return dummy.next`,
      javascript: `function mergeKLists(lists) {
    if (lists.length === 0) {
        return null;
    }
    while (lists.length > 1) {
        const merged = [];
        for (let i = 0; i < lists.length; i += 2) {
            const second = i + 1 < lists.length ? lists[i + 1] : null;
            merged.push(mergeTwo(lists[i], second));
        }
        lists = merged;
    }
    return lists[0];
}

function mergeTwo(a, b) {
    const dummy = new ListNode();
    let tail = dummy;
    while (a !== null && b !== null) {
        if (a.val <= b.val) {
            tail.next = a;
            a = a.next;
        } else {
            tail.next = b;
            b = b.next;
        }
        tail = tail.next;
    }
    tail.next = a ?? b;
    return dummy.next;
}`,
      php: `function mergeKLists(array $lists): ?ListNode
{
    if (count($lists) === 0) {
        return null;
    }
    while (count($lists) > 1) {
        $merged = [];
        for ($i = 0; $i < count($lists); $i += 2) {
            $second = $lists[$i + 1] ?? null;
            $merged[] = mergeTwo($lists[$i], $second);
        }
        $lists = $merged;
    }
    return $lists[0];
}

function mergeTwo(?ListNode $a, ?ListNode $b): ?ListNode
{
    $dummy = new ListNode();
    $tail = $dummy;
    while ($a !== null && $b !== null) {
        if ($a->val <= $b->val) {
            $tail->next = $a;
            $a = $a->next;
        } else {
            $tail->next = $b;
            $b = $b->next;
        }
        $tail = $tail->next;
    }
    $tail->next = $a ?? $b;
    return $dummy->next;
}`,
      java: `import java.util.*;

class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        if (lists.length == 0) {
            return null;
        }
        List<ListNode> current = new ArrayList<>(Arrays.asList(lists));
        while (current.size() > 1) {
            List<ListNode> merged = new ArrayList<>();
            for (int i = 0; i < current.size(); i += 2) {
                ListNode second = i + 1 < current.size() ? current.get(i + 1) : null;
                merged.add(mergeTwo(current.get(i), second));
            }
            current = merged;
        }
        return current.get(0);
    }

    private ListNode mergeTwo(ListNode a, ListNode b) {
        ListNode dummy = new ListNode();
        ListNode tail = dummy;
        while (a != null && b != null) {
            if (a.val <= b.val) {
                tail.next = a;
                a = a.next;
            } else {
                tail.next = b;
                b = b.next;
            }
            tail = tail.next;
        }
        tail.next = a != null ? a : b;
        return dummy.next;
    }
}`,
    },
    notes: [
      'Stepping by 2: `range(0, len(lists), 2)` in Python, `i += 2` in the others.',
      'Reading past the end: PHP `$lists[$i + 1] ?? null` quietly gives `null`. Python would raise `IndexError` and Java `ArrayIndexOutOfBoundsException`, so they check `i + 1 < length` first. JS would give `undefined`, which is why it checks too.',
      'Java arrays have a fixed size, so the code copies them into an `ArrayList` it can rebuild every round.',
    ],
  },

  'reverse-nodes-in-k-group': {
    problem: 'You get the `head` of a linked list and a number `k`. Reverse the nodes `k` at a time and return the new head. If fewer than `k` nodes are left at the end, leave them as they are.',
    example: { input: 'head = 1 → 2 → 3 → 4 → 5, k = 2', output: '2 → 1 → 4 → 3 → 5' },
    idea: 'Process one group at a time. From the node before the group (`group_prev`), walk `k` steps to find the group\'s last node; if the list ends first, stop. Reverse the group the usual way, but start `prev` at the node after the group so the reversed group stays connected. Then link `group_prev` to the new first node and move `group_prev` to the group\'s new last node.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    code: {
      python: `def reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next
        group_next = kth.next
        prev, curr = group_next, group_prev.next
        while curr is not group_next:
            next_node = curr.next
            curr.next = prev
            prev = curr
            curr = next_node
        first = group_prev.next
        group_prev.next = kth
        group_prev = first`,
      javascript: `function reverseKGroup(head, k) {
    const dummy = new ListNode(0, head);
    let groupPrev = dummy;
    while (true) {
        let kth = groupPrev;
        for (let i = 0; i < k; i++) {
            kth = kth.next;
            if (kth === null) {
                return dummy.next;
            }
        }
        const groupNext = kth.next;
        let prev = groupNext;
        let curr = groupPrev.next;
        while (curr !== groupNext) {
            const nextNode = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextNode;
        }
        const first = groupPrev.next;
        groupPrev.next = kth;
        groupPrev = first;
    }
}`,
      php: `function reverseKGroup(?ListNode $head, int $k): ?ListNode
{
    $dummy = new ListNode(0, $head);
    $groupPrev = $dummy;
    while (true) {
        $kth = $groupPrev;
        for ($i = 0; $i < $k; $i++) {
            $kth = $kth->next;
            if ($kth === null) {
                return $dummy->next;
            }
        }
        $groupNext = $kth->next;
        $prev = $groupNext;
        $curr = $groupPrev->next;
        while ($curr !== $groupNext) {
            $nextNode = $curr->next;
            $curr->next = $prev;
            $prev = $curr;
            $curr = $nextNode;
        }
        $first = $groupPrev->next;
        $groupPrev->next = $kth;
        $groupPrev = $first;
    }
}`,
      java: `class Solution {
    public ListNode reverseKGroup(ListNode head, int k) {
        ListNode dummy = new ListNode(0, head);
        ListNode groupPrev = dummy;
        while (true) {
            ListNode kth = groupPrev;
            for (int i = 0; i < k; i++) {
                kth = kth.next;
                if (kth == null) {
                    return dummy.next;
                }
            }
            ListNode groupNext = kth.next;
            ListNode prev = groupNext;
            ListNode curr = groupPrev.next;
            while (curr != groupNext) {
                ListNode nextNode = curr.next;
                curr.next = prev;
                prev = curr;
                curr = nextNode;
            }
            ListNode first = groupPrev.next;
            groupPrev.next = kth;
            groupPrev = first;
        }
    }
}`,
    },
    notes: [
      'An endless loop that ends with `return`: `while True:` (Python, capital T) and `while (true)` in the others. Java accepts the method without a final `return` because it can see the loop never ends normally.',
      'The inner reverse loop is exactly Reverse Linked List; only the start (`prev = groupNext`) and the stop (`curr != groupNext`) change.',
      '`return` inside a `for` loop leaves the whole function at once in all four languages, not just the loop.',
    ],
  },
}
