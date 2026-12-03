import type { CodeReadingVi } from '../types'

export const LINKED_LIST_VI: Record<string, CodeReadingVi> = {
  'reverse-linked-list': {
    problem: 'Bạn nhận `head` của một singly linked list: mỗi node có một giá trị `val` và một pointer `next` tới node kế tiếp (hoặc không có gì ở cuối). Đảo ngược list và trả về head mới.',
    idea: 'Đi qua list một lần và quay mọi mũi tên lại. Giữ `prev` (phần đã đảo) và `curr` (node đang được quay). Lưu `curr.next` trước, vì bạn sắp ghi đè nó. Khi `curr` đi quá cuối, `prev` là head mới.',
    notes: [
      'Class node do LeetCode cho sẵn. Ở đâu cũng cùng ý tưởng: một giá trị và một reference `next`. Trong Python `class ListNode: def __init__(self, val=0, next=None)`, trong Java `class ListNode { int val; ListNode next; }`.',
      '“Không có gì” là `None` trong Python và `null` trong JS, PHP và Java.',
      'Đọc một field: `curr.next` trong Python, JS và Java, nhưng `$curr->next` trong PHP (`->` cho object, `[]` cho array).',
      'Có thể rỗng: Python viết `ListNode | None`, PHP `?ListNode` (`?` nghĩa là “hoặc null”). Trong Java mọi biến object vốn đã có thể là `null`.',
    ],
  },
  'merge-two-sorted-lists': {
    problem: 'Bạn nhận head của hai linked list đã sắp xếp `list1` và `list2`. Nối chúng thành một list đã sắp xếp bằng cách nối lại các node, và trả về head của nó.',
    idea: 'Bắt đầu từ một node “dummy” giả để không bao giờ cần trường hợp đặc biệt cho node đầu tiên. Giữ một pointer `tail` ở cuối list đã merge. Mỗi bước, gắn node đầu nhỏ hơn trong hai node và đi tiếp. Khi một list hết, gắn phần còn lại của list kia.',
    notes: [
      '“Cái này, hoặc cái kia nếu nó là null”: JS và PHP có `??` (`list1 ?? list2`). Python và Java viết bằng biểu thức điều kiện.',
      'Tạo object: `ListNode()` trong Python (không có `new`), `new ListNode()` trong JS, PHP và Java.',
      'Mẹo dummy node được dùng trong nhiều bài list: đáp án thật luôn là `dummy.next`.',
    ],
  },
  'linked-list-cycle': {
    problem: 'Bạn nhận `head` của một linked list. Trả về `true` nếu đi theo các pointer `next` có lúc đưa bạn quay lại một node đã thăm (list có chu trình), ngược lại `false`.',
    idea: '“Rùa và thỏ” của Floyd: mỗi lần đẩy `slow` một bước và `fast` hai bước. Nếu không có chu trình, `fast` tới cuối. Nếu có, `fast` vượt vòng `slow` bên trong vòng lặp và chúng rơi vào cùng một node. Không cần thêm bộ nhớ.',
    notes: [
      '“Có phải chính node đó không?” (không chỉ là giá trị bằng nhau): Python `slow is fast`, JS `===`, PHP `===` (cùng instance với object; `==` sẽ so các field) và Java `==` với object.',
      'Vòng lặp kiểm tra `fast.next` trước khi dùng `fast.next.next`, nên nó không bao giờ đọc field của `null`. Cả bốn ngôn ngữ dừng ở vế false đầu tiên của `and` / `&&`.',
    ],
  },
  'reorder-list': {
    problem: 'Bạn nhận head của một list `L0 → L1 → … → Ln`. Sắp xếp lại nó tại chỗ thành `L0 → Ln → L1 → Ln-1 → L2 → …` bằng cách đổi các liên kết, không đổi giá trị. Không trả về gì.',
    idea: 'Ba bước bạn đã biết: tìm điểm giữa bằng pointer chậm và nhanh, đảo ngược nửa sau, rồi ghép hai nửa bằng cách lấy lần lượt mỗi bên một node.',
    notes: [
      'Không trả về gì: Python `-> None`, PHP `: void`, Java `void`. JS không có kiểu trả về; hàm đơn giản là không có `return`.',
      'Python đổi hai biến cùng lúc bằng `first, second = next1, next2`. Các ngôn ngữ kia cần một dòng cho mỗi biến (trong một phép hoán đổi thật chúng sẽ cần một biến tạm).',
      'Object được truyền theo reference ở cả bốn ngôn ngữ: đổi `first.next` bên trong hàm sẽ đổi list của bên gọi, đó là lý do không cần giá trị trả về.',
    ],
  },
  'remove-nth-node-from-end-of-list': {
    problem: 'Bạn nhận `head` của một linked list và một số `n`. Xóa node thứ `n` tính từ cuối và trả về head.',
    idea: 'Đẩy pointer `fast` đi trước `n` node. Rồi đẩy `fast` và `slow` cùng nhau tới khi `fast` rơi khỏi cuối: giờ `slow` ở ngay trước node cần xóa. Cho `slow` bắt đầu ở một dummy node để xử lý cả việc xóa chính head.',
    notes: [
      '“Lặp n lần” mà không dùng biến đếm: Python `for _ in range(n)` (`_` = “tôi không cần cái tên này”). Các ngôn ngữ kia viết một vòng lặp đếm bình thường.',
      'Xóa một node chỉ là bỏ qua nó: `slow.next = slow.next.next`. Java và JS tự giải phóng node bị bỏ qua (garbage collection); Python và PHP làm điều tương tự bằng đếm reference.',
    ],
  },
  'copy-list-with-random-pointer': {
    problem: 'Mỗi node của linked list có `val`, `next` và một pointer thêm `random` trỏ tới bất kỳ node nào trong list hoặc không trỏ tới gì. Trả về một bản sao sâu: các node hoàn toàn mới với cùng giá trị và cùng cấu trúc `next` / `random`.',
    idea: 'Hai lượt với một hash map từ mỗi node cũ tới bản sao của nó. Lượt 1 tạo mọi bản sao. Lượt 2 gán `next` và `random` của mỗi bản sao bằng cách tra bản sao của `next` và `random` của node cũ.',
    notes: [
      'Object làm key của map: dict của Python, `Map` của JS và `HashMap` của Java nhận chúng trực tiếp (ở đây theo danh tính). Array PHP thì không, nên PHP dùng `SplObjectStorage`, một map có key là object.',
      'Lưu `null → null` trong map (Python `{None: None}`, JS `new Map([[null, null]])`, Java `put(null, null)`) nghĩa là “bản sao của không có gì là không có gì”, nên `next` và `random` không cần `if`. `SplObjectStorage` không chứa được `null`, nên PHP kiểm tra bằng `=== null` thay vào đó.',
      'Một object thường `{}` của JS sẽ đổi mọi key thành chuỗi, nên nó không ánh xạ được object. Đó là lý do JS dùng `Map` ở đây.',
    ],
  },
  'add-two-numbers': {
    problem: 'Hai số không âm được lưu dưới dạng linked list các chữ số theo thứ tự ngược (chữ số hàng đơn vị đầu tiên). Cộng hai số và trả về tổng dưới dạng list cùng định dạng.',
    why: '`342 + 465 = 807`.',
    idea: 'Cộng từng chữ số như trên giấy, bắt đầu từ hàng đơn vị. Giữ một biến `carry` (số nhớ). Mỗi node mới giữ `total % 10`, và số nhớ thành `total / 10` (chia nguyên). Tiếp tục khi còn list nào có chữ số hoặc còn số nhớ.',
    notes: [
      'Hàm thay đổi `l1` và `l2` (đẩy chúng lên). Điều đó chỉ đổi các tên cục bộ, không đổi list của bên gọi: bản thân các node không bị sửa.',
      '`or` / `||` với ba điều kiện đọc giống nhau ở cả bốn ngôn ngữ.',
      'Chia nguyên cho 10 để lấy số nhớ: `// 10`, `Math.floor(total / 10)`, `intdiv($total, 10)` và `/ 10` thường trong Java.',
    ],
  },
  'find-the-duplicate-number': {
    problem: 'Bạn nhận một list `nums` gồm `n + 1` số nguyên mà mọi giá trị nằm giữa `1` và `n`. Có đúng một giá trị bị lặp (có thể nhiều lần). Trả về nó mà không đổi list và với O(1) bộ nhớ thêm.',
    idea: 'Coi mỗi giá trị là một pointer: index `i` trỏ tới index `nums[i]`. Vì hai vị trí giữ cùng giá trị, hai mũi tên trỏ tới cùng một index, tạo thành một chu trình, và giá trị trùng là chỗ chu trình bắt đầu. Thuật toán Floyd tìm ra nó: trước hết cho slow và fast gặp nhau, rồi đẩy một pointer từ đầu và một từ điểm gặp, mỗi lần một bước; chúng gặp nhau ở giá trị trùng.',
    notes: [
      'Cùng ý tưởng với Linked List Cycle, nhưng “node” là các index và `next` là `nums[i]`. Không tạo object list nào.',
      '`nums[nums[fast]]` đọc từ trong ra ngoài: trước hết `nums[fast]`, rồi dùng giá trị đó làm index tiếp theo. Nó đọc giống nhau ở cả bốn ngôn ngữ.',
      'Một đáp án đơn giản hơn tốn O(n) bộ nhớ sẽ dùng set (như Contains Duplicate); bài này cấm điều đó, nên mới cần mẹo chu trình.',
    ],
  },
  'lru-cache': {
    problem: 'Thiết kế `LRUCache` với `capacity` cố định. `get(key)` trả về giá trị hoặc `-1`. `put(key, value)` chèn hoặc cập nhật; nếu cache đầy, trước hết xóa key được dùng lâu nhất. Cả hai phải chạy trong O(1). Dùng một key (get hoặc put) làm nó thành key được dùng gần nhất.',
    why: 'Sau `get(1)`, key 2 là cũ nhất, nên `put(3, 3)` xóa nó.',
    idea: 'Dùng một map nhớ thứ tự chèn, để key cũ nhất luôn đứng đầu. Dùng một key = xóa nó và chèn lại, việc này đưa nó về đầu mới nhất. Khi đầy, xóa key đầu tiên. Dict của Python, `Map` của JS, array của PHP và `LinkedHashMap` của Java đều giữ thứ tự chèn. Trong phỏng vấn bạn có thể bị yêu cầu tự xây nó từ hash map cộng doubly linked list.',
    notes: [
      'Key đầu tiên (cũ nhất): Python `next(iter(self.cache))`, JS `this.cache.keys().next().value`, PHP `array_key_first($this->cache)`, Java `cache.keySet().iterator().next()`. Cả bốn đều hỏi một iterator lấy phần tử đầu tiên của nó.',
      'Xóa và lấy giá trị trong một bước: Python `dict.pop(key)` và Java `map.remove(key)` trả về giá trị bị xóa. JS `Map.delete` chỉ trả về `true` / `false`, nên JS đọc giá trị trước.',
      'PHP `public function __construct(private int $capacity)` khai báo và gán field trong một dòng (constructor promotion, PHP 8). Java viết field và `this.capacity = capacity` riêng.',
      '`HashMap` của Java không giữ thứ tự; `LinkedHashMap` thì có. Chọn đúng class map là một phần của đáp án trong Java.',
    ],
  },
  'merge-k-sorted-lists': {
    problem: 'Bạn nhận một array `k` linked list đã sắp xếp. Merge tất cả thành một linked list đã sắp xếp và trả về head của nó.',
    idea: 'Dùng lại Merge Two Sorted Lists. Merge các list theo cặp (1 với 2, 3 với 4, …), mỗi vòng giảm số list đi một nửa, và lặp lại tới khi còn một list. Với tổng cộng `N` node, đó là `log k` vòng, mỗi vòng O(N) việc. Một min-heap chứa `k` node đầu là đáp án phổ biến còn lại.',
    notes: [
      'Bước nhảy 2: `range(0, len(lists), 2)` trong Python, `i += 2` ở các ngôn ngữ kia.',
      'Đọc quá cuối: PHP `$lists[$i + 1] ?? null` lặng lẽ cho `null`. Python sẽ báo `IndexError` và Java `ArrayIndexOutOfBoundsException`, nên chúng kiểm tra `i + 1 < length` trước. JS sẽ cho `undefined`, đó là lý do nó cũng kiểm tra.',
      'Array của Java có kích thước cố định, nên code chép chúng vào một `ArrayList` có thể tạo lại mỗi vòng.',
    ],
  },
  'reverse-nodes-in-k-group': {
    problem: 'Bạn nhận `head` của một linked list và một số `k`. Đảo ngược các node theo từng nhóm `k` node và trả về head mới. Nếu cuối cùng còn ít hơn `k` node, giữ nguyên chúng.',
    idea: 'Xử lý từng nhóm một. Từ node đứng trước nhóm (`group_prev`), đi `k` bước để tìm node cuối của nhóm; nếu list hết trước, dừng. Đảo ngược nhóm theo cách thường lệ, nhưng cho `prev` bắt đầu ở node sau nhóm để nhóm đã đảo vẫn được nối. Rồi nối `group_prev` tới node đầu mới và chuyển `group_prev` tới node cuối mới của nhóm.',
    notes: [
      'Vòng lặp vô tận kết thúc bằng `return`: `while True:` (Python, chữ T hoa) và `while (true)` ở các ngôn ngữ kia. Java chấp nhận method không có `return` ở cuối vì nó thấy vòng lặp không bao giờ kết thúc bình thường.',
      'Vòng lặp đảo ngược bên trong chính là Reverse Linked List; chỉ điểm bắt đầu (`prev = groupNext`) và điểm dừng (`curr != groupNext`) thay đổi.',
      '`return` bên trong vòng `for` rời khỏi cả hàm ngay lập tức ở cả bốn ngôn ngữ, không chỉ vòng lặp.',
    ],
  },
}
