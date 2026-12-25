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
        'Một [[linked list]] là một chuỗi [[node|node]]: mỗi node giữ một giá trị và một [[reference]] tới node kế tiếp; node cuối trỏ tới `None`. Bạn chỉ giữ node đầu tiên, gọi là **head**.',
        '',
        '| Thao tác | `list` Python (mảng) | Linked list |',
        '| --- | --- | --- |',
        '| đọc phần tử `i` | O(1) | O(n), đi từ head |',
        '| thêm / bỏ ở đầu | O(n) | O(1) |',
        '| thêm / bỏ cạnh một node bạn đang giữ | O(n) | O(1) |',
        '',
        '`ListNode(v, head)` tạo một node mới trỏ tới head cũ: thêm ở đầu trong O(1).',
      ),
    },
    { type: 'code', caption: '`build` và `to_list` đổi list Python thành linked list và ngược lại, để bạn in ra được.' },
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
        '## Pointer nhanh và pointer chậm',
        'Đẩy `slow` một bước và `fast` hai bước. Khi `fast` tới cuối, `slow` ở **giữa**. Nếu có **chu trình**, `fast` không bao giờ tới cuối và đuổi kịp `slow` từ phía sau: [[floyd cycle detection|thỏ và rùa của Floyd]], O(n) thời gian, O(1) bộ nhớ.',
        '',
        'Một **khoảng cách** cũng dùng như vậy: để xóa node thứ n tính từ cuối, đẩy một pointer đi trước n bước, rồi đẩy cả hai tới khi pointer đầu chạm cuối.',
        '',
        'So sánh node bằng `is`, không dùng `==`, và kiểm tra `fast and fast.next` trước `fast.next.next`.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## LRU Cache: một dict cộng một doubly linked list',
        'Một [[lru cache|LRU cache]] bỏ phần tử được dùng **lâu nhất** khi đầy; `get` và `put` phải là O(1). Một **dict** tìm node của một key; một [[doubly linked list]] giữ thứ tự sử dụng, nên một node được đưa lên đầu và node cuối bị bỏ trong O(1). `OrderedDict` của Python chính là cặp này.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: 'Trong **C** một node là một `struct` có pointer, và bạn phải tự `free` từng node. **Java** có `LinkedList`, nhưng `ArrayList` nhanh hơn trong hầu hết mọi việc: các giá trị nằm cạnh nhau trong bộ nhớ, thứ mà CPU cache rất thích. Python không có class linked list; `collections.deque` được xây từ các khối nối với nhau.',
    },
    {
      type: 'callout',
      md: 'Vẽ hộp và mũi tên trước, và nói mũi tên nào đổi trước. Kiểm tra thành tiếng: list rỗng, một node, hai node, xóa **head**. Phần lớn đáp án là O(n) thời gian và O(1) bộ nhớ thêm.',
    },
    {
      type: 'exercise',
      title: 'Đảo ngược k node đầu',
      prompt: 'Chỉ đảo ngược **`k` node đầu tiên** tại chỗ, giữ nguyên thứ tự phần còn lại và trả về head mới. Nếu list có ít hơn `k` node thì đảo ngược cả list. O(1) bộ nhớ thêm.',
      hint: 'Chạy vòng lặp đảo ngược nhiều nhất `k` lần. Sau đó `prev` là head mới và `cur` là node đầu của phần còn lại. Node nào bây giờ phải trỏ tới `cur`?',
    },
    {
      type: 'exercise',
      title: 'Xóa mọi node có một giá trị',
      prompt: 'Xóa **mọi** node có giá trị bằng `x` và trả về head. Các node cần xóa có thể nằm ở đầu, đứng cạnh nhau, hoặc là cả list.',
      hint: 'Bắt đầu với một dummy node đứng trước head và nhìn vào `cur.next`. Nếu vừa xóa nó thì đứng yên: `cur.next` mới có thể cũng phải xóa.',
    },
    {
      type: 'exercise',
      title: 'Độ dài chu trình',
      prompt: 'Trả về **số node nằm trong chu trình**, hoặc `0` nếu list không có chu trình. Dùng O(1) bộ nhớ thêm (không dùng set).',
      hint: 'Trước hết cho `slow` và `fast` gặp nhau. Node gặp nhau luôn nằm trong chu trình, nên từ đó đi một vòng và đếm số bước cho tới khi quay lại.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Ở mỗi bước đảo list, bạn làm gì đầu tiên, và vì sao?', answer: 'Lưu `cur.next`: khi `cur.next` đã trỏ ngược về `prev`, phần còn lại của list sẽ bị mất.' },
        { question: 'Vì sao LRU cache cần doubly linked list, không phải singly linked list?', answer: 'Để bỏ một node ở giữa trong O(1) bạn cần node `prev` của nó, thứ chỉ doubly linked list mới giữ.' },
      ],
    },
  ],
}
