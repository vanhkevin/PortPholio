import type { TestVi } from '../types'

export const DSA_LINKED_LIST_TEST_VI: TestVi = {
  choice: {
    'll-cost': {
      question: 'Đọc phần tử ở index `i` của một linked list tốn bao nhiêu?',
      options: ['O(i): bạn đi từ head, từng node một', 'O(1): Python tính được địa chỉ của node từ chính `i`, giống như với list', 'O(log n): các node nằm theo thứ tự, nên có thể nhảy từng nửa một', 'O(n²)'],
      explain: 'Các node không nằm cạnh nhau trong bộ nhớ, nên không có cách nào nhảy tới node i. Đây là cái giá cho việc chèn O(1) tại một node bạn đang giữ.',
    },
    'll-reverse-order': {
      question: 'Đảo ngược một list: trong vòng lặp, dòng nào phải đứng **đầu tiên**?',
      options: ['`nxt = cur.next`', '`cur.next = prev`', '`prev = cur`', '`cur = nxt`'],
      explain: 'Khi `cur.next` đã trỏ ngược về `prev`, cách duy nhất để tới phần còn lại của list đã mất. Hãy lưu nó trước.',
    },
    dummy: {
      question: 'Vì sao nhiều lời giải linked list bắt đầu bằng `dummy = ListNode(0)`?',
      options: ['Nó xóa trường hợp đặc biệt khi head thay đổi', 'Nó làm list dài thêm một node, nên vòng lặp kết thúc muộn hơn', 'Python cần một node có sẵn để giữ chỗ bộ nhớ cho phần còn lại của list', 'Để lưu độ dài'],
      explain: 'Với [[dummy node]] bạn luôn gắn vào `tail.next` và trả về `dummy.next`, kể cả khi head thật đã bị xóa.',
    },
    'cycle-meet': {
      question: 'Trong thuật toán phát hiện chu trình của Floyd, vì sao `fast` phải gặp `slow` nếu có chu trình?',
      options: ['Khoảng cách giữa chúng giảm một sau mỗi bước', 'Vì fast nhanh gấp đôi, nó gặp slow sau đúng n bước', 'Vì list đã sắp xếp', 'Không phải lúc nào cũng gặp; bạn cũng cần một set'],
      explain: 'Khi cả hai đã ở trong vòng, hãy nghĩ fast đang đuổi slow: mỗi bước thu hẹp khoảng cách đúng một, nên nó không thể nhảy qua slow.',
    },
    'nth-end': {
      question: 'Xóa node thứ n tính từ cuối trong một lượt. Mẹo là gì?',
      options: ['Đẩy một pointer đi trước n bước, rồi đẩy cả hai tới khi pointer đầu tới cuối', 'Đảo ngược list, xóa node thứ n tính từ đầu, rồi đảo ngược nó trở lại như cũ lần nữa', 'Cho mọi node vào một dict với key là vị trí của nó, rồi xóa số n khỏi dict đó', 'Đi qua list n lần'],
      explain: 'Khoảng cách giữa hai pointer giữ nguyên là n, nên khi pointer trước ở cuối, pointer sau ở ngay trước node cần xóa.',
    },
    'lru-structures': {
      question: 'Một LRU cache cần `get` và `put` trong O(1). Nó dùng cặp cấu trúc nào?',
      options: ['Một dict (key → node) và một doubly linked list (thứ tự sử dụng)', 'Một list key đã sắp xếp và binary search theo thời điểm dùng gần nhất', 'Một heap (xếp theo thời điểm dùng) và một set (các key đang có trong cache)', 'Hai stack'],
      explain: 'Dict tìm node; list đưa nó lên đầu và bỏ node cũ nhất ở cuối, tất cả trong O(1).',
    },
    'll-cost-b': {
      question: 'Thêm một giá trị vào **đầu**: `insert(0, x)` của list Python so với linked list?',
      options: ['Python list O(n), linked list O(1)', 'Cả hai O(1)', 'Cả hai O(n)', 'Python list O(1), linked list O(n) (nó phải đi tới cuối trước)'],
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
    'cycle-meet-b': {
      question: 'Phát hiện chu trình bằng một `set` các node đã thấy cũng được. Vì sao người phỏng vấn thích cách của Floyd hơn?',
      options: ['Nó chỉ cần O(1) bộ nhớ thêm thay vì O(n)', 'Nó là O(log n)', 'Bản dùng set bị sai', 'Nó còn sắp xếp list'],
      explain: 'Cả hai đều O(n) thời gian. Cách của Floyd chỉ giữ hai pointer.',
    },
    'nth-end-b': {
      question: 'Vì sao Remove Nth Node From End dùng dummy node?',
      options: ['Node cần xóa có thể chính là head', 'Để đếm độ dài của list trong lượt đi đầu tiên', 'Hai pointer cần có một node chung để chúng gặp nhau ở đó', 'Hoàn toàn không cần'],
      explain: 'Để xóa một node bạn đổi `next` của node **đứng trước** nó. Head không có node nào đứng trước, trừ khi bạn thêm dummy.',
    },
    'lru-structures-b': {
      options: ["['c', 'b']", "['a', 'c']", "['b', 'c']", "['c', 'a']"],
      explain: '`move_to_end("b")` làm thứ tự thành a, c, b. `popitem(last=False)` bỏ phần tử cũ nhất: `a`.',
    },
  },
  code: {
    'palindrome-list': {
      title: 'Palindrome Linked List',
      prompt: 'Trả về `True` nếu các giá trị đọc xuôi ngược như nhau. Nhắm tới O(n) thời gian và O(1) bộ nhớ thêm: tìm điểm giữa, đảo ngược nửa sau, so sánh.',
      hint: 'Nhanh/chậm tới điểm giữa. Đảo ngược từ `slow`. Đi đồng thời nửa đầu và nửa đã đảo và so các giá trị.',
    },
  },
  explain: {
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
