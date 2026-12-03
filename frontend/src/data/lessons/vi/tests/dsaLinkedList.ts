import type { TestVi } from '../types'

export const DSA_LINKED_LIST_TEST_VI: TestVi = {
  choice: {
    'll-cost': {
      question: 'Đọc phần tử ở index `i` của một linked list tốn bao nhiêu?',
      options: ['O(i): bạn đi từ head, từng node một', 'O(1), như list Python', 'O(log n)', 'O(n²)'],
      explain: 'Các node không nằm cạnh nhau trong bộ nhớ, nên không có cách nào nhảy tới node i. Đây là cái giá cho việc chèn O(1) tại một node bạn đang giữ.',
    },
    'll-reverse-order': {
      question: 'Đảo ngược một list: trong vòng lặp, dòng nào phải đứng **đầu tiên**?',
      options: ['`nxt = cur.next`', '`cur.next = prev`', '`prev = cur`', '`cur = nxt`'],
      explain: 'Khi `cur.next` đã trỏ ngược về `prev`, cách duy nhất để tới phần còn lại của list đã mất. Hãy lưu nó trước.',
    },
    dummy: {
      question: 'Vì sao nhiều lời giải linked list bắt đầu bằng `dummy = ListNode(0)`?',
      options: ['Head có thể thay đổi hoặc kết quả có thể rỗng; một node đầu giả loại bỏ trường hợp đặc biệt', 'Để list dài thêm một', 'Python cần nó để cấp phát bộ nhớ', 'Để lưu độ dài'],
      explain: 'Với [[dummy node]] bạn luôn gắn vào `tail.next` và trả về `dummy.next`, kể cả khi head thật đã bị xóa.',
    },
    'merge-trace': {
      options: ['3 4 None', '4 4 None', '3 None 4', '2 4 3'],
      explain: 'Vòng lặp lấy 1 (từ `a`), rồi 2 và 3 (từ `b`). Giờ `b` rỗng, nên vòng lặp dừng: `tail` là 3 và `a` vẫn giữ 4.',
    },
    middle: {
      options: ['4', '3', '5', '6'],
      explain: 'Cùng ý tưởng nhanh/chậm với index: `fast` đi 2, `slow` đi 1. Với độ dài chẵn, `slow` dừng ở điểm giữa **thứ hai**.',
    },
    'cycle-meet': {
      question: 'Trong thuật toán phát hiện chu trình của Floyd, vì sao `fast` phải gặp `slow` nếu có chu trình?',
      options: ['Bên trong chu trình, fast gần thêm một node mỗi bước, nên khoảng cách giảm một mỗi bước cho tới khi bằng 0', 'Vì fast nhanh gấp đôi, nó gặp slow sau đúng n bước', 'Vì list đã sắp xếp', 'Không phải lúc nào cũng gặp; bạn cũng cần một set'],
      explain: 'Khi cả hai đã ở trong vòng, hãy nghĩ fast đang đuổi slow: mỗi bước thu hẹp khoảng cách đúng một, nên nó không thể nhảy qua slow.',
    },
    'is-vs-eq': {
      options: ['True False', 'True True', 'False False', 'False True'],
      explain: '`==` so **giá trị**; `is` hỏi “cùng một object không?”. Hai node có thể giữ giá trị bằng nhau mà vẫn là hai node khác nhau: đó là lý do phát hiện chu trình dùng `is`.',
    },
    'nth-end': {
      question: 'Xóa node thứ n tính từ cuối trong một lượt. Mẹo là gì?',
      options: ['Đẩy một pointer đi trước n bước, rồi đẩy cả hai tới khi pointer đầu tới cuối', 'Đảo ngược list hai lần', 'Lưu mọi node vào một dict', 'Đi qua list n lần'],
      explain: 'Khoảng cách giữa hai pointer giữ nguyên là n, nên khi pointer trước ở cuối, pointer sau ở ngay trước node cần xóa.',
    },
    'lru-structures': {
      question: 'Một LRU cache cần `get` và `put` trong O(1). Nó dùng cặp cấu trúc nào?',
      options: ['Một dict (key → node) và một doubly linked list (thứ tự sử dụng)', 'Một list đã sắp xếp và binary search', 'Một heap và một set', 'Hai stack'],
      explain: 'Dict tìm node; list đưa nó lên đầu và bỏ node cũ nhất ở cuối, tất cả trong O(1).',
    },
    doubly: {
      question: 'Vì sao LRU cache dùng **doubly** linked list?',
      options: ['Để xóa một node ở giữa trong O(1) bạn cần node đứng trước nó, và mỗi node giữ `prev`', 'Nó tốn ít bộ nhớ hơn', 'Để nó sắp xếp được', 'Singly linked list không chứa được chuỗi'],
      explain: 'Chỉ với `next`, tìm node đứng trước một node cho trước nghĩa là phải đi từ head: O(n).',
    },
    'll-vs-array': {
      question: 'Java có `LinkedList`, nhưng `ArrayList` thường nhanh hơn kể cả khi chèn nhiều. Vì sao?',
      options: ['Các giá trị của nó nằm liền nhau trong bộ nhớ, thứ mà cache của CPU rất thích; các node liên kết thì nằm rải rác', 'ArrayList được viết bằng C', 'LinkedList không thread-safe', 'ArrayList không bao giờ đổi kích thước'],
      explain: 'Big O giấu đi hằng số. Nhảy giữa các node rải rác gây cache miss; quét một mảng liền khối thì rất nhanh.',
    },
    reorder: {
      question: 'Reorder List (`1→2→3→4→5` thành `1→5→2→4→3`) với O(1) bộ nhớ thêm. Các bước là gì?',
      options: ['Tìm điểm giữa bằng nhanh/chậm, đảo ngược nửa sau, rồi ghép hai nửa xen kẽ từng node', 'Sắp xếp list', 'Chép vào một list Python và xây lại', 'Chỉ dùng đệ quy'],
      explain: 'Ba thao tác cơ bản của bài này kết hợp lại. (Chép vào list cũng được, nhưng tốn O(n) bộ nhớ.)',
    },
    'll-cost-b': {
      question: 'Thêm một giá trị vào **đầu**: `insert(0, x)` của list Python so với linked list?',
      options: ['List Python O(n) (nó dịch mọi thứ); linked list O(1) (node mới trỏ tới head cũ)', 'Cả hai O(1)', 'Cả hai O(n)', 'List Python O(1); linked list O(n)'],
      explain: 'Mảng giữ các phần tử cạnh nhau, nên chèn vào đầu phải dời mọi phần tử. Linked list chỉ đổi một mũi tên.',
    },
    'll-reverse-order-b': {
      options: ['2 1 3', '1 2 3', '3 2 1', '2 3 1'],
      explain: 'Sau hai bước, 1 và 2 đã được đảo (`prev` là 2, trỏ tới 1) và `cur` vẫn ở 3.',
    },
    'dummy-b': {
      question: 'Với `dummy = ListNode(0)` đứng trước kết quả, bạn trả về gì ở cuối?',
      options: ['`dummy.next`', '`dummy`', 'node cuối cùng', '`dummy.val`'],
      explain: 'Dummy là giả; list thật bắt đầu ngay sau nó. Nếu mọi thứ đã bị xóa, `dummy.next` là `None`: hoàn toàn đúng.',
    },
    'merge-trace-b': {
      question: 'Merge hai list đã sắp xếp: vì sao có `tail.next = a or b` sau vòng lặp?',
      options: ['Một list đã hết; phần còn lại của list kia vốn đã sắp xếp, nên gắn nó vào trong một bước', 'Để thêm một dummy ở cuối', 'Để kiểm tra chu trình', 'Để đảo ngược kết quả'],
      explain: '`a or b` cho list không rỗng (hoặc `None`). Không cần chép từng node còn lại.',
    },
    'middle-b': {
      question: 'Pointer nhanh/chậm trên một list **5** node. `slow` ở đâu khi `fast` dừng?',
      options: ['Ở node thứ 3: đúng điểm giữa', 'Ở node thứ 2', 'Ở node thứ 4', 'Ở node cuối'],
      explain: 'fast đi 1 → 3 → 5 trong khi slow đi 1 → 2 → 3. Rồi `fast.next` là None và vòng lặp dừng.',
    },
    'cycle-meet-b': {
      question: 'Phát hiện chu trình bằng một `set` các node đã thấy cũng được. Vì sao người phỏng vấn thích cách của Floyd hơn?',
      options: ['Nó chỉ cần O(1) bộ nhớ thêm thay vì O(n)', 'Nó là O(log n)', 'Bản dùng set bị sai', 'Nó còn sắp xếp list'],
      explain: 'Cả hai đều O(n) thời gian. Cách của Floyd chỉ giữ hai pointer.',
    },
    'is-vs-eq-b': {
      question: 'Vì sao so node bằng `slow is fast` khi phát hiện chu trình, mà không phải `slow.val == fast.val`?',
      options: ['Các node khác nhau có thể giữ cùng giá trị; chỉ `is` kiểm tra đó có phải chính node đó không', '`==` chậm hơn', '`is` còn so cả các pointer next', 'Không có khác biệt'],
      explain: 'Một list như `1 → 2 → 1 → 2` có giá trị bằng nhau ở các node khác nhau nhưng không có chu trình.',
    },
    'nth-end-b': {
      question: 'Vì sao Remove Nth Node From End dùng dummy node?',
      options: ['Nếu n bằng độ dài, node cần xóa là head; dummy cho nó một node đứng trước', 'Để đếm độ dài', 'Để tìm điểm giữa', 'Hoàn toàn không cần'],
      explain: 'Để xóa một node bạn đổi `next` của node **đứng trước** nó. Head không có node nào đứng trước, trừ khi bạn thêm dummy.',
    },
    'lru-structures-b': {
      options: ["['c', 'b']", "['a', 'c']", "['b', 'c']", "['c', 'a']"],
      explain: '`move_to_end("b")` làm thứ tự thành a, c, b. `popitem(last=False)` bỏ phần tử cũ nhất: `a`.',
    },
    'doubly-b': {
      question: 'Trong C, khi xóa một node khỏi linked list bạn có thêm việc gì?',
      options: ['Tự giải phóng bộ nhớ của nó (`free`), nếu không chương trình rò rỉ bộ nhớ', 'Không gì cả', 'Sắp xếp lại list', 'Đóng file'],
      explain: 'Python, Java và Go có garbage collector giải phóng các node không còn tới được. C thì không.',
    },
    'll-vs-array-b': {
      question: 'Python không có class linked list. Nó cung cấp gì để thêm và bỏ O(1) ở **cả hai đầu**?',
      options: ['`collections.deque`', '`list` với `insert(0, x)`', '`tuple`', '`set`'],
      explain: 'Deque được làm từ các khối nối với nhau, nên `appendleft` và `popleft` là O(1).',
    },
    'reorder-b': {
      question: 'Palindrome Linked List với O(1) bộ nhớ thêm. Kế hoạch nào dùng được?',
      options: ['Tìm điểm giữa, đảo ngược nửa sau, rồi so hai nửa từng node', 'Chép vào list Python và so với bản đảo của nó', 'Sắp xếp các giá trị', 'Chỉ dùng đệ quy'],
      explain: 'Chép thì được nhưng tốn O(n) bộ nhớ. Điểm giữa + đảo ngược + so sánh chỉ dùng vài pointer.',
    },
  },
  code: {
    'remove-elements': {
      title: 'Remove Linked List Elements',
      prompt: 'Xóa **mọi** node có giá trị bằng `val` và trả về head mới. Chính head có thể cũng cần bị xóa.',
      hint: 'Dummy node ở phía trước. `cur = dummy`; khi còn `cur.next`: nếu `cur.next.val == val` thì bỏ qua nó (`cur.next = cur.next.next`), ngược lại di chuyển `cur`.',
    },
    'palindrome-list': {
      title: 'Palindrome Linked List',
      prompt: 'Trả về `True` nếu các giá trị đọc xuôi ngược như nhau. Nhắm tới O(n) thời gian và O(1) bộ nhớ thêm: tìm điểm giữa, đảo ngược nửa sau, so sánh.',
      hint: 'Nhanh/chậm tới điểm giữa. Đảo ngược từ `slow`. Đi đồng thời nửa đầu và nửa đã đảo và so các giá trị.',
    },
  },
  explain: {
    'll-reverse-explain': {
      question: 'Giải thích cách bạn đảo ngược một singly linked list tại chỗ. Rồi: bạn sẽ làm bằng đệ quy thế nào, và nó tốn bao nhiêu?',
      points: [
        'Hai pointer: prev = None, cur = head',
        'Mỗi bước: lưu next, cho cur.next trỏ tới prev, đẩy prev và cur lên',
        'Cuối cùng prev là head mới; O(n) thời gian, O(1) bộ nhớ',
        'Đệ quy: đảo phần còn lại, rồi head.next.next = head và head.next = None',
        'Đệ quy dùng O(n) bộ nhớ stack và có thể chạm giới hạn đệ quy của Python với list dài',
      ],
      answer: 'Tôi giữ hai pointer, `prev` bắt đầu là `None` và `cur` ở head. Ở mỗi bước, trước tiên tôi lưu `cur.next`, vì tôi sắp ghi đè nó; rồi cho `cur.next` trỏ ngược về `prev`, và đẩy cả hai pointer lên một bước: `prev` thành `cur`, `cur` thành node next đã lưu. Khi `cur` là `None`, mọi mũi tên đã được quay lại và `prev` là head mới. Đó là O(n) thời gian và O(1) bộ nhớ thêm. Với đệ quy, tôi đảo mọi thứ sau head trước, thao tác này trả về head mới; rồi node thứ hai cũ trỏ ngược về head cũ bằng `head.next.next = head`, và tôi cắt `head.next = None`. Cách này gọn đẹp, nhưng mỗi node thêm một stack frame, nên nó tốn O(n) bộ nhớ và trong Python một list vài nghìn node sẽ chạm giới hạn đệ quy: tôi chọn vòng lặp.',
    },
    'lru-explain': {
      question: 'Thiết kế một LRU cache có `get(key)` và `put(key, value)`, cả hai O(1), với sức chứa cố định.',
      points: [
        'Một dict từ key tới node cho tra cứu O(1)',
        'Một doubly linked list giữ thứ tự sử dụng: dùng gần nhất ở một đầu, lâu nhất ở đầu kia',
        'get: tìm node, đưa nó về đầu gần nhất, trả về giá trị (hoặc -1)',
        'put: cập nhật hoặc chèn ở đầu gần nhất; nếu vượt sức chứa, xóa node dùng lâu nhất và key của nó',
        'Dummy head và tail tránh các trường hợp đặc biệt; OrderedDict của Python làm đúng điều này',
      ],
      answer: 'Tôi kết hợp hai cấu trúc. Một dict ánh xạ mỗi key tới một node, nên tôi tìm được bất kỳ mục nào trong O(1). Các node tạo thành một doubly linked list sắp theo thứ tự sử dụng: node dùng gần nhất nằm cạnh tail, node dùng lâu nhất nằm cạnh head. Tôi đặt dummy head và dummy tail ở hai đầu, để việc chèn và xóa không bao giờ cần trường hợp đặc biệt. Với `get`, tôi tra node; nếu không có thì trả về -1, nếu có thì tôi gỡ nó ra (O(1) vì nó biết `prev` và `next` của mình) và chèn nó trước tail, rồi trả về giá trị. Với `put`, nếu key đã có thì tôi cập nhật giá trị và di chuyển node; nếu chưa, tôi tạo một node, thêm nó trước tail và vào dict, và nếu kích thước giờ vượt sức chứa thì tôi xóa node ngay sau dummy head và xóa key của nó khỏi dict. Trong Python, `OrderedDict` với `move_to_end` và `popitem(last=False)` chính là thiết kế này.',
    },
  },
  primers: {},
}
