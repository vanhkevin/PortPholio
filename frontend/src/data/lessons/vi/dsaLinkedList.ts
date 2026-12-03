import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_LINKED_LIST_VI: LessonVi = {
  title: 'Linked List',
  summary:
    'Các phần tử trỏ tới phần tử kế tiếp thay vì nằm cạnh nhau. Bài phỏng vấn xoay quanh việc di chuyển các mũi tên an toàn: đảo ngược chúng, merge với dummy node, và tìm điểm giữa hoặc chu trình bằng một pointer nhanh và một pointer chậm.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Node và mũi tên',
        'Một [[linked list]] là một chuỗi [[node|các node]]. Mỗi node giữ một giá trị và một [[reference]] tới node kế tiếp; node cuối trỏ tới `None`. Bạn chỉ giữ node đầu tiên, gọi là **head**.',
        '',
        '| Thao tác | `list` Python (mảng) | Linked list |',
        '| --- | --- | --- |',
        '| đọc phần tử `i` | O(1) | O(n): đi từ head |',
        '| thêm / xóa ở đầu | O(n) | O(1) |',
        '| thêm / xóa cạnh một node bạn đang giữ | O(n) | O(1) |',
        '| bộ nhớ | các giá trị nằm cạnh nhau | thêm một reference cho mỗi node |',
        '',
        'LeetCode đưa node cho bạn dưới dạng một class nhỏ. `ListNode(v, head)` tạo một node mới trỏ tới head cũ: thêm vào đầu trong O(1).',
      ),
    },
    { type: 'code', caption: '`build` và `to_list` đổi list Python thành linked list và ngược lại, để bạn in ra được.' },
    {
      type: 'callout',
      md: 'Trong **C** một node là `struct` có pointer, và bạn phải tự `free` từng node: quên một node là rò rỉ bộ nhớ. **Java** có `java.util.LinkedList` (một [[doubly linked list]]), nhưng `ArrayList` nhanh hơn gần như mọi việc vì các giá trị nằm liền nhau trong bộ nhớ và cache của CPU rất thích điều đó. Python không có class linked list; `collections.deque` được xây từ các khối nối với nhau. Trong code thật bạn hiếm khi tự viết linked list, nhưng database, hệ điều hành và cache dùng chúng bên trong.',
    },
    {
      type: 'text',
      md: md(
        '## Đảo ngược: quay mọi mũi tên lại',
        'Đi với hai pointer, `prev` (bắt đầu là `None`) và `cur`. Ở mỗi node: **nhớ** `cur.next`, cho `cur.next` trỏ ngược về `prev`, rồi đẩy cả hai lên. Quên lưu `next` trước là bạn mất phần còn lại của list.',
      ),
    },
    { type: 'code', caption: 'In ra sau mỗi bước: phần đã đảo, rồi phần còn phải làm.' },
    {
      type: 'text',
      md: md(
        '## Dummy node',
        'Khi chính head có thể thay đổi (merge, xóa node đầu), hãy bắt đầu bằng một [[dummy node]] giả ở phía trước. Bạn luôn gắn vào `tail.next`, không bao giờ phải xử lý riêng trường hợp kết quả rỗng, và trả về `dummy.next` ở cuối.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Pointer nhanh và chậm',
        'Mỗi lần đẩy `slow` một bước và `fast` hai bước.',
        '',
        '- Khi `fast` tới cuối, `slow` ở **giữa**.',
        '- Nếu list có **chu trình**, `fast` không bao giờ tới cuối: nó đi vòng và đuổi kịp `slow` từ phía sau. Đó là [[floyd cycle detection|thuật toán rùa và thỏ của Floyd]]: O(n) thời gian, O(1) bộ nhớ (một set các node đã thấy sẽ tốn O(n) bộ nhớ).',
        '',
        'Một **khoảng cách** cũng hoạt động như vậy: để xóa node thứ n tính từ cuối, đẩy một pointer đi trước n bước, rồi đẩy cả hai tới khi pointer đầu chạm cuối.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: 'Dùng `is` để so node, không dùng `==`: hai node khác nhau có thể giữ cùng giá trị. Và kiểm tra `fast and fast.next` trước `fast.next.next`, nếu không list có độ dài chẵn sẽ crash với `AttributeError: \'NoneType\' object has no attribute \'next\'`.',
    },
    {
      type: 'text',
      md: md(
        '## LRU Cache: một dict cộng một doubly linked list',
        'Một [[lru cache|LRU cache]] giữ các phần tử được dùng gần đây nhất và, khi đầy, bỏ đi phần tử được dùng **lâu nhất về trước**. Cả `get` và `put` phải là O(1):',
        '',
        '- một **dict** tìm node của một key trong O(1);',
        '- một [[doubly linked list]] giữ thứ tự sử dụng: đưa một node lên đầu trong O(1) (nó biết `prev` và `next` của mình), và xóa node cuối trong O(1).',
        '',
        '`OrderedDict` của Python chính là cặp này. Trong phỏng vấn, hãy tự xây trước; rồi mới nhắc tới lối tắt.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: 'Vẽ các hộp và mũi tên trước khi code, và nói mũi tên nào đổi trước. Kiểm tra các edge case thành tiếng: list rỗng, một node, hai node, và xóa **head**. Nhắc tới chi phí: hầu hết lời giải linked list là O(n) thời gian và O(1) bộ nhớ thêm.',
    },
    {
      type: 'text',
      md: md(
        '## Bạn gặp linked list ở đâu khi đi làm',
        '- Cache: list LRU trong Redis, trong các web framework và trong trình duyệt của bạn.',
        '- `collections.deque` và nhiều queue là các khối nối với nhau, nên cả hai đầu đều O(1).',
        '- Hệ điều hành giữ các page bộ nhớ trống và các process đang chờ trong linked list.',
        '- Lịch sử Git: mỗi commit trỏ tới commit cha của nó, là một linked list (thành graph khi các branch merge).',
      ),
    },
    {
      type: 'exercise',
      title: 'Reverse Linked List',
      prompt: 'Đảo ngược list tại chỗ và trả về head mới. O(n) thời gian, O(1) bộ nhớ thêm.',
      hint: '`prev, cur = None, head`. Trong vòng lặp: lưu `cur.next`, cho `cur.next` trỏ tới `prev`, đẩy cả hai. Trả về `prev`.',
    },
    {
      type: 'exercise',
      title: 'Merge Two Sorted Lists',
      prompt: 'Merge hai linked list đã sắp xếp thành một list đã sắp xếp bằng cách nối lại các node của chúng. Trả về head.',
      hint: 'Bắt đầu với `dummy = tail = ListNode(0)`. Gắn head nhỏ hơn vào `tail.next`, đi tiếp. Cuối cùng gắn phần còn lại.',
    },
    {
      type: 'exercise',
      title: 'Linked List Cycle',
      prompt: 'Trả về `True` nếu list có chu trình. Dùng O(1) bộ nhớ thêm (không dùng set).',
      hint: '`slow` một bước, `fast` hai bước, khi `fast and fast.next`. Nếu `slow is fast` thì có chu trình.',
    },
    {
      type: 'exercise',
      title: 'Remove Nth Node From End',
      prompt: 'Xóa node thứ `n` tính từ **cuối** và trả về head, trong một lượt duyệt. `n` luôn hợp lệ.',
      hint: 'Dummy node ở phía trước. Đẩy `fast` đi trước `slow` n bước (cả hai bắt đầu ở dummy), rồi đẩy cả hai tới khi `fast.next` là None. Giờ `slow.next` là node cần xóa.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Ở mỗi bước đảo ngược list, bạn làm gì trước tiên, và vì sao?', answer: 'Lưu `cur.next`. Sau khi cho `cur.next` trỏ ngược lại, phần còn lại của list sẽ bị mất.' },
        { question: 'Vì sao dùng dummy node?', answer: 'Head có thể thay đổi hoặc kết quả có thể rỗng. Với một node đầu giả thì không có trường hợp đặc biệt; trả về `dummy.next`.' },
        { question: 'Vì sao LRU cache cần doubly linked list, không phải singly linked list?', answer: 'Để xóa một node ở giữa trong O(1) bạn cần node đứng trước nó; mỗi node giữ cả `prev` lẫn `next`.' },
      ],
    },
  ],
}
