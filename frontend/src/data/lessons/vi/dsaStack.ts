import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_STACK_VI: LessonVi = {
  title: 'Stack',
  summary:
    'Vào sau, ra trước. Một stack nhớ những thứ còn đang “mở”: một dấu ngoặc, một số chờ toán tử của nó, một ngày chờ ngày ấm hơn, và đóng cái mới nhất trước.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Vào sau, ra trước',
        'Một [[stack]] là một chồng đĩa: bạn đặt lên **đỉnh** và lấy từ **đỉnh** ([[lifo|LIFO]]). Một `list` của Python là stack hoàn hảo vì cả hai thao tác đều làm ở cuối:',
        '',
        '| Từ của stack | Python | Chi phí |',
        '| --- | --- | --- |',
        '| push | `stack.append(x)` | O(1) [[amortized]] |',
        '| pop | `stack.pop()` | O(1) |',
        '| peek | `stack[-1]` | O(1) |',
        '| rỗng chưa? | `not stack` | O(1) |',
        '',
        'Đừng bao giờ `pop(0)`: nó dời mọi phần tử khác, O(n). Cần cả hai đầu thì dùng `deque`.',
      ),
    },
    { type: 'code', caption: 'Nút Back của trình duyệt là một stack các trang.' },
    {
      type: 'text',
      md: md(
        '## Khi nào nghĩ tới “stack”',
        'Một thứ được **mở** bây giờ và **đóng** sau, và cái mở gần nhất đóng trước: dấu ngoặc, [[call stack]] của các hàm, undo (Ctrl+Z), nút Back của trình duyệt. Cả câu hỏi “với mỗi phần tử, phần tử **lớn hơn / nhỏ hơn tiếp theo**”: các phần tử chờ trên stack tới khi có cái lớn hơn.',
        '',
        'Mọi [[recursion|đệ quy]] đều có thể thành một vòng lặp với stack của riêng bạn, tránh được `RecursionError` với input rất sâu.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Valid Parentheses: khớp với dấu mở gần nhất',
        'Push mọi dấu ngoặc mở. Với dấu ngoặc đóng, **đỉnh** stack phải là cặp của nó; pop nó ra. Cuối cùng stack phải **rỗng**, nếu không thì có dấu ngoặc chưa bao giờ được đóng (`"(("`).',
      ),
    },
    { type: 'code', caption: 'Mỗi dấu ngoặc đóng bỏ đi dấu mở gần nhất.' },
    {
      type: 'text',
      md: md(
        '## Min Stack: nhớ giá trị nhỏ nhất ở mọi tầng',
        '`push`, `pop`, `top` và `get_min`, tất cả **O(1)**. Lưu mỗi giá trị cùng với giá trị nhỏ nhất **ở thời điểm đó**; sau khi pop, giá trị nhỏ nhất cũ tự quay lại. (Trong class bên dưới, `__init__` chạy khi object được tạo và `self.items` là list riêng của nó.)',
      ),
    },
    { type: 'code', caption: 'Mỗi phần tử là (giá trị, nhỏ nhất tới giờ).' },
    {
      type: 'text',
      md: md(
        '## Reverse Polish Notation: các số chờ toán tử của chúng',
        '`3 4 +` nghĩa là 3 + 4. Push các số; gặp toán tử thì pop hai số, tính, push kết quả. Lần pop **đầu tiên** là toán hạng **bên phải**: với `a b -` tính `a - b`.',
        '',
        'Phép chia phải làm tròn **về phía 0**. `//` của Python làm tròn xuống (`-7 // 2` là `-4`), nên dùng `int(a / b)` (`-3`).',
      ),
    },
    { type: 'code', caption: '["4", "13", "5", "/", "+"] nghĩa là 4 + 13 / 5.' },
    {
      type: 'text',
      md: md(
        '## Monotonic stack: chờ một thứ lớn hơn',
        'Daily Temperatures: bao nhiêu ngày nữa thì ấm hơn? Giữ một stack các **index** còn đang chờ; nhiệt độ của chúng **giảm dần** từ đáy lên đỉnh (một [[monotonic stack]]). Một ngày ấm hơn `i` pop mọi ngày lạnh hơn `j` đang chờ và ghi `i - j`, rồi tự nó vào chờ.',
        '',
        'Mỗi index được push một lần và pop tối đa một lần: tổng cộng O(n), kể cả khi có `while` bên trong `for`.',
      ),
    },
    { type: 'code', caption: 'List được in ra là các nhiệt độ còn đang chờ (luôn giảm dần).' },
    {
      type: 'text',
      md: md(
        '## Car Fleet: sắp xếp trước, rồi stack các thời gian tới đích',
        'Sắp xếp xe **gần đích nhất trước** và tính thời gian tới đích của mỗi xe `(target - p) / speed`. Xe nào tới **muộn hơn** đoàn phía trước thì không bao giờ đuổi kịp: push một đoàn mới. Ngược lại nó nhập vào đoàn đó.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Largest Rectangle in Histogram (khó)',
        'Giữ `(start, height)` trên một stack tăng dần. Một cột thấp hơn pop mọi cột cao hơn và đo `height * (i - start)`; cột mới lấy start của cột bị pop cuối cùng. Một số `0` ở cuối pop hết phần còn lại. O(n).',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: '**Java**: dùng `ArrayDeque` (`push`, `pop`, `peek`), không dùng class `Stack` cũ. **C++**: `std::stack`. **JavaScript**: `push` / `pop` của array, và `shift()` là O(n) giống `pop(0)`. **Go**: append vào slice và cắt bằng `s = s[:len(s)-1]`.',
    },
    {
      type: 'callout',
      md: 'Dấu hiệu: dấu ngoặc hoặc cấu trúc lồng nhau, “tính một biểu thức”, undo, “lớn hơn / nhỏ hơn tiếp theo”. Hãy nói: “Mỗi index được push một lần và pop một lần, nên `while` bên trong tổng cộng là O(n).” Kiểm tra stack rỗng trước khi `pop()` hoặc `stack[-1]`.',
    },
    {
      type: 'exercise',
      title: 'Số dấu ngoặc ít nhất cần thêm',
      prompt: '`s` chỉ có `(` và `)`. Trả về **số dấu ngoặc ít nhất** phải thêm, ở bất kỳ đâu, để mọi dấu ngoặc đều có cặp. Ví dụ: `"())("` cần 2.',
      hint: 'Push mỗi dấu `(`. Một dấu `)` lấy đi một `(` khỏi stack; nếu stack rỗng thì dấu `)` đó cần thêm một cặp mới. Cuối cùng mà stack vẫn còn dấu ngoặc thì có nghĩa là gì?',
    },
    {
      type: 'exercise',
      title: 'Xóa các chữ giống nhau đứng cạnh nhau',
      prompt: 'Hai chữ cái **giống nhau** đứng cạnh nhau sẽ biến mất. Việc này lặp lại cho tới khi không còn hai chữ giống nhau nào cạnh nhau. Trả về chuỗi cuối cùng. O(n). Ví dụ: `"abbaca"` → `"aaca"` → `"ca"`.',
      hint: 'Giữ các chữ còn sống trên một stack. Chữ mới chỉ cần so với đỉnh stack. Cuối cùng: `"".join(stack)`.',
    },
    {
      type: 'exercise',
      title: 'Ngày gần nhất trước đó có giá cao hơn',
      prompt: 'Với mỗi ngày `i`, trả về **index** của ngày gần nhất **trước đó** có giá cao hơn hẳn, hoặc `-1` nếu không có. O(n) với monotonic stack.',
      hint: 'Stack các index. Hôm nay che khuất mọi ngày trước có giá không cao hơn, nên pop các ngày đó ra trước. Phần tử còn ở đỉnh là đáp án của hôm nay. Rồi push hôm nay.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao stack phải rỗng ở cuối Valid Parentheses?', answer: 'Một dấu mở còn trên stack chưa bao giờ được đóng, như trong `"(("`.' },
        { question: 'Vì sao Daily Temperatures là O(n) dù có `while` bên trong `for`?', answer: 'Mỗi index được push một lần và pop tối đa một lần, nên tổng số lần pop tối đa là n.' },
      ],
    },
  ],
}
