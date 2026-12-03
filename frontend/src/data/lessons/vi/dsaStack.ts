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
        'Một [[stack]] giống một chồng đĩa: bạn đặt đĩa lên **đỉnh** và lấy từ **đỉnh**. Thứ vào cuối cùng là thứ ra đầu tiên: [[lifo|LIFO]].',
        '',
        'Trong Python một `list` bình thường là một stack hoàn hảo, vì cả hai thao tác đều làm ở **cuối** list:',
        '',
        '| Thuật ngữ stack | Python | Chi phí |',
        '| --- | --- | --- |',
        '| push | `stack.append(x)` | O(1) [[amortized]] |',
        '| pop | `stack.pop()` | O(1) |',
        '| peek (xem phần tử đỉnh) | `stack[-1]` | O(1) |',
        '| rỗng chưa? | `not stack` | O(1) |',
        '',
        'Đừng bao giờ dùng `pop(0)` cho stack: nó bỏ phần tử **đầu tiên** và dịch mọi phần tử còn lại, O(n). Nếu cần cả hai đầu, dùng `deque`.',
      ),
    },
    { type: 'code', caption: 'Nút Back của trình duyệt là một stack các trang.' },
    {
      type: 'callout',
      md: '**Java** có class `Stack` cũ, nhưng tài liệu khuyên dùng `ArrayDeque` (`push`, `pop`, `peek`) thay thế. **C++** có `std::stack` xây trên `vector` hoặc `deque`. Mảng **JavaScript** có `push` / `pop` ở cuối, giống Python, và `shift()` ở đầu là O(n), giống `pop(0)`. **Go** không có kiểu stack: bạn append vào slice và cắt phần tử cuối bằng `s = s[:len(s)-1]`.',
    },
    {
      type: 'text',
      md: md(
        '## Khi nào nghĩ tới “stack”',
        'Dùng stack khi có thứ được **mở** bây giờ và **đóng** sau đó, và thứ mở gần nhất phải được đóng trước:',
        '',
        '- dấu ngoặc: `(` chờ `)`;',
        '- lời gọi hàm: [[call stack]], hàm được gọi sau cùng trả về trước;',
        '- undo: Ctrl+Z bỏ thay đổi **cuối cùng** của bạn;',
        '- câu hỏi “phần tử lớn hơn / ấm hơn / cao hơn tiếp theo”: các phần tử chờ trên stack tới khi có phần tử lớn hơn đến.',
        '',
        'Mọi [[recursion|đệ quy]] đều viết lại được thành vòng lặp với stack của riêng bạn. Đó là cách tránh `RecursionError` với input rất sâu.',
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
        '## Min Stack: nhớ giá trị nhỏ nhất ở mỗi tầng',
        'LeetCode yêu cầu một stack có `push`, `pop`, `top` và `get_min`, **tất cả O(1)**. Quét tìm giá trị nhỏ nhất là O(n). Mẹo: lưu, cạnh mỗi giá trị, giá trị nhỏ nhất **tại thời điểm đó**. Khi pop, giá trị nhỏ nhất cũ tự động quay lại.',
        '',
        'Bài được viết dưới dạng một **class** nhỏ. Class là công thức tạo object giữ dữ liệu riêng: `__init__` chạy khi bạn tạo object, và `self.items` là một list thuộc về object đó. Mọi method nhận `self` làm tham số đầu tiên.',
      ),
    },
    { type: 'code', caption: 'Mỗi phần tử là (giá trị, nhỏ nhất tới giờ).' },
    {
      type: 'text',
      md: md(
        '## Reverse Polish Notation: các số chờ toán tử của chúng',
        'Trong RPN toán tử đứng **sau** hai số của nó: `3 4 +` nghĩa là 3 + 4. Push các số. Khi gặp toán tử, pop hai số, tính, và push kết quả. Lần pop **đầu tiên** là toán hạng **bên phải**: với `a b -` bạn pop `b`, rồi `a`, và tính `a - b`.',
      ),
    },
    { type: 'code', caption: '["4", "13", "5", "/", "+"] nghĩa là 4 + 13 / 5.' },
    {
      type: 'callout',
      md: 'LeetCode nói phép chia “làm tròn về phía 0”. `//` của Python làm tròn **xuống**: `-7 // 2` là `-4`, nhưng đáp án mong đợi là `-3`. Dùng `int(a / b)`. Java và C vốn đã làm tròn về phía 0, nên cái bẫy này chỉ có ở Python.',
    },
    {
      type: 'text',
      md: md(
        '## Monotonic stack: chờ thứ gì đó lớn hơn',
        'Daily Temperatures: với mỗi ngày, phải chờ bao nhiêu ngày mới có ngày ấm hơn? Kiểm tra mọi ngày sau đó là O(n²).',
        '',
        'Giữ một stack các **index** của những ngày còn đang chờ. Nhiệt độ của chúng **giảm dần** từ đáy lên đỉnh: một [[monotonic stack]]. Khi một ngày ấm hơn `i` đến, nó là đáp án cho mọi ngày đang chờ mà lạnh hơn: pop chúng ra và ghi `i - j`. Rồi push `i`, vì giờ nó cũng đang chờ.',
        '',
        'Mỗi index được push một lần và pop tối đa một lần, nên `while` bên trong `for` tốn O(n) **tổng cộng**, cùng lập luận với sliding window.',
      ),
    },
    { type: 'code', caption: 'List được in ra là các nhiệt độ còn đang chờ (luôn giảm dần).' },
    {
      type: 'text',
      md: md(
        '## Car Fleet: sắp xếp trước, rồi xếp chồng thời gian tới đích',
        'Các xe chạy tới `target`; một xe nhanh đuổi kịp xe chậm hơn phía trước phải giảm tốc và chúng thành một **đoàn**. Sắp xếp các xe theo vị trí, **xe gần đích nhất trước**. Tính thời gian tới đích của mỗi xe `(target - p) / speed`. Nếu một xe tới **muộn hơn** đoàn phía trước, nó không bao giờ đuổi kịp: nó bắt đầu một đoàn mới (push thời gian của nó). Nếu không thì nó nhập vào đoàn đó (không làm gì).',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Generate Parentheses: stack ẩn trong quy tắc',
        'Xây chuỗi từng ký tự một. Bạn được thêm `(` khi số dấu mở còn ít hơn `n`, và chỉ thêm `)` khi `closed < opened`, tức là khi còn một `(` chưa được khớp trên “stack”. Đây là [[recursion|đệ quy]] thử cả hai lựa chọn (sau này bạn sẽ gọi nó là **backtracking**).',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Largest Rectangle in Histogram (khó)',
        'Giữ các cột trên một stack tăng dần dưới dạng `(index bắt đầu, chiều cao)`. Khi một cột thấp hơn đến, mọi cột cao hơn trên stack không thể vươn xa hơn về bên phải: pop nó ra và đo `height * (i - start)`. Cột mới có thể vươn ngược về điểm bắt đầu của cột vừa pop cuối cùng, nên nó lấy điểm bắt đầu đó. Một số `0` thêm vào cuối sẽ pop mọi thứ còn lại. Mỗi cột được push và pop một lần: O(n).',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: 'Dấu hiệu của stack: **dấu ngoặc** hoặc cấu trúc lồng nhau, “tính giá trị một biểu thức”, **undo**, hoặc “với mỗi phần tử, tìm phần tử **lớn hơn / nhỏ hơn tiếp theo**”. Nói ra: “Mỗi index được push một lần và pop một lần, nên `while` bên trong là O(n) tổng cộng.” Luôn kiểm tra stack rỗng trước `pop()` hoặc `stack[-1]`.',
    },
    {
      type: 'text',
      md: md(
        '## Bạn gặp stack ở đâu khi đi làm',
        '- [[call stack]] trong mọi error trace: dòng cuối là hàm bị lỗi, các dòng phía trên là ai đã gọi nó.',
        '- Parser cho JSON, HTML và code kiểm tra mọi `{`, `<div>` và `(` đều được đóng.',
        '- Undo / redo trong editor: hai stack.',
        '- Lịch sử trình duyệt: Back và Forward là hai stack.',
        '- Biến đệ quy sâu (ví dụ duyệt một cây thư mục khổng lồ) thành vòng lặp với stack tường minh.',
      ),
    },
    {
      type: 'exercise',
      title: 'Valid Parentheses',
      prompt: '`s` chỉ có `()[]{}`. Trả về `True` nếu mọi dấu ngoặc được đóng bởi cùng loại, đúng thứ tự.',
      hint: 'Ánh xạ mỗi dấu đóng tới dấu mở của nó. Gặp dấu đóng: stack không được rỗng và đỉnh phải là cặp của nó. Cuối cùng: `return not stack`.',
    },
    {
      type: 'exercise',
      title: 'Min Stack',
      prompt: 'Viết class `MinStack` có `push(x)`, `pop()`, `top()` và `get_min()`. Mọi method phải là O(1).',
      hint: 'Push các cặp `(x, min(x, giá trị nhỏ nhất hiện tại))`. Giá trị nhỏ nhất luôn là phần tử thứ hai của cặp ở đỉnh.',
    },
    {
      type: 'exercise',
      title: 'Evaluate Reverse Polish Notation',
      prompt: 'Tính giá trị `tokens` dạng RPN với `+ - * /`. Phép chia làm tròn **về phía 0**. Các số có thể âm, như `"-3"`.',
      hint: 'Pop `b` trước, rồi `a`. Dùng `int(a / b)` cho phép chia. Kiểm tra toán tử bằng một set để `"-11"` được đọc là số.',
    },
    {
      type: 'exercise',
      title: 'Daily Temperatures',
      prompt: 'Với mỗi ngày, trả về số ngày phải chờ để có nhiệt độ **ấm hơn** (0 nếu không bao giờ). O(n) với monotonic stack.',
      hint: 'Stack các index. Khi nhiệt độ hiện tại **cao hơn** ngày ở đỉnh, pop nó ra và ghi khoảng cách. Rồi push index hiện tại.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao `list` là stack tốt nhưng `pop(0)` thì không?', answer: '`append` và `pop()` làm ở cuối: O(1). `pop(0)` bỏ phần tử đầu và dịch phần còn lại: O(n).' },
        { question: 'Vì sao stack phải rỗng ở cuối Valid Parentheses?', answer: 'Một dấu ngoặc còn lại trên stack là đã mở nhưng chưa bao giờ được đóng, như `"(("`.' },
        { question: 'Vì sao Daily Temperatures là O(n) dù có `while` bên trong `for`?', answer: 'Mỗi index được push một lần và pop tối đa một lần, nên tổng mọi bước bên trong tối đa n.' },
      ],
    },
  ],
}
