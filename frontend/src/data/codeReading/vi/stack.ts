import type { CodeReadingVi } from '../types'

export const STACK_VI: Record<string, CodeReadingVi> = {
  'valid-parentheses': {
    problem: 'Bạn nhận một chuỗi `s` chỉ gồm các dấu ngoặc `( ) [ ] { }`. Trả về `true` nếu mọi dấu ngoặc mở được đóng bởi cùng loại dấu ngoặc, đúng thứ tự.',
    why: 'Mỗi dấu ngoặc đóng dấu cuối cùng còn đang mở. `"(]"` sẽ là `false`.',
    idea: 'Push mọi dấu ngoặc mở lên stack. Khi gặp dấu đóng, đỉnh stack phải là dấu mở tương ứng; pop nó ra. Cuối cùng stack phải rỗng, nếu không thì có dấu ngoặc chưa bao giờ được đóng.',
    notes: [
      'Một map nhỏ cố định: dict literal của Python `{")": "("}`, object literal của JS `{ \')\': \'(\' }`, array PHP với `=>`, và Java `Map.of(key, value, key, value, ...)`.',
      'Stack là một list bình thường trong Python, JS và PHP: push bằng `append` / `push` / `$stack[] =`, pop bằng `pop()` / `array_pop`. Java dùng `ArrayDeque` với `push`, `pop` và `peek` (xem đỉnh).',
      'Xem đỉnh: `stack[-1]` (Python), `stack[stack.length - 1]` (JS), `end($stack)` (PHP) và `stack.peek()` (Java).',
      'Java `stack.peek() != openerOf.get(ch)` so hai object `Character`. Nó chạy được ở đây vì Java giữ một object dùng chung cho mỗi ký tự phổ biến (mã 0–127), nhưng `.equals(...)` mới là thói quen an toàn.',
    ],
  },
  'min-stack': {
    problem: 'Thiết kế một class stack có `push(val)`, `pop()`, `top()` và `getMin()`. Mọi thao tác phải chạy trong O(1); `getMin` trả về giá trị nhỏ nhất hiện có trong stack.',
    idea: 'Giữ một stack thứ hai bên cạnh stack bình thường. Mỗi lần push, cũng push “giá trị nhỏ nhất tới giờ” lên nó: số nhỏ hơn giữa giá trị mới và giá trị nhỏ nhất cũ. Pop thì pop cả hai stack, nên đỉnh của stack thứ hai luôn là giá trị nhỏ nhất hiện tại.',
    notes: [
      'Chính object đó: `self` (Python, viết làm tham số đầu tiên của mọi method), `this` (JS và Java), `$this->` (PHP).',
      'Constructor: `__init__` (Python), `constructor` (JS), `__construct` (PHP; ở đây các field được gán giá trị ban đầu trực tiếp thay vào đó) và một method cùng tên với class trong Java (ở đây cũng bỏ qua, các field bắt đầu bằng `= new ArrayDeque<>()`).',
      'Field: Python và JS tạo chúng bằng phép gán (`self.values = []`). PHP và Java khai báo chúng ở đầu kèm phạm vi truy cập: `private array $values`, `private Deque<Integer> values`.',
      'Toán tử ba ngôi, “if-else trên một dòng”: Python `a if cond else b`, các ngôn ngữ kia `cond ? a : b`.',
      'Tên method Python là snake_case (`get_min`), nên trên LeetCode bạn thấy `getMin` chỉ vì trang đó giữ một tên cho mọi ngôn ngữ.',
    ],
  },
  'evaluate-reverse-polish-notation': {
    problem: 'Bạn nhận một list token tạo thành một biểu thức số học dạng Reverse Polish Notation: toán tử đứng sau hai số của nó. Các toán tử là `+ - * /`; phép chia làm tròn về phía 0. Trả về kết quả.',
    why: '`13 / 5` là `2` (cắt phần thập phân), rồi `4 + 2 = 6`.',
    idea: 'Đọc các token từ trái sang phải. Một số được đặt lên stack. Một toán tử pop hai số trên đỉnh (số pop thứ hai là toán hạng bên trái), áp dụng toán tử và push kết quả. Cuối cùng stack giữ đáp án.',
    notes: [
      'Chia về phía 0: Python `int(a / b)` (đừng dùng `//`, nó làm tròn xuống, nên `-7 // 2` là `-4`), JS `Math.trunc(a / b)`, PHP `intdiv($a, $b)`, Java `a / b` (chia số nguyên vốn đã cắt phần thập phân).',
      'So chuỗi trong Java cần `token.equals("+")`. `==` hỏi “cùng object không?” và có thể false với văn bản giống nhau. Python, JS và PHP so nội dung chuỗi bằng `==` / `===`.',
      '“Nó có phải một trong số này không?”: `token in (...)` (Python), `[...].includes(token)` (JS), `in_array($token, [...], true)` (PHP, `true` = so sánh chặt).',
      'Thứ tự quan trọng: `pop()` đầu tiên cho toán hạng bên phải `b`, lần thứ hai cho toán hạng bên trái `a`.',
    ],
  },
  'generate-parentheses': {
    problem: 'Bạn nhận một số `n`. Trả về mọi chuỗi gồm `n` cặp dấu ngoặc `()` được cân bằng đúng. Thứ tự trong list không quan trọng.',
    idea: 'Xây chuỗi từng ký tự một bằng đệ quy (backtracking). Bạn được thêm `(` khi số dấu mở còn ít hơn `n`, và `)` khi số dấu mở nhiều hơn số dấu đóng. Khi chuỗi có `2n` ký tự thì nó hoàn chỉnh và hợp lệ.',
    notes: [
      'Hàm phụ bên trong một hàm: Python và JS chỉ cần định nghĩa nó bên trong và nó nhìn thấy được `n` và `result`. PHP cần một closure với `use (&$build, &$result, $n)`: `&` truyền theo tham chiếu để closure gọi được chính nó và thêm vào `$result`.',
      'Java không có hàm lồng nhau, nên `build` là một method private riêng và `n` cùng `result` được truyền làm tham số thêm.',
      'Chuỗi là bất biến ở cả bốn ngôn ngữ, nên `current + "("` tạo một chuỗi mới và `current` của bên gọi không đổi. Đó là lý do không cần bước “hoàn tác” sau mỗi lời gọi.',
    ],
  },
  'daily-temperatures': {
    problem: 'Bạn nhận một list `temperatures`, mỗi ngày một giá trị. Với mỗi ngày, trả về số ngày phải chờ để có nhiệt độ ấm hơn, hoặc `0` nếu không có ngày ấm hơn nào đến.',
    why: 'Ngày 2 (75) chờ tới ngày 6 (76): 4 ngày.',
    idea: 'Giữ một stack các ngày còn đang chờ ngày ấm hơn; nhiệt độ của chúng giảm dần từ đáy lên đỉnh. Với mỗi ngày mới, pop mọi ngày đang chờ mà lạnh hơn và ghi khoảng cách cho nó. Rồi push ngày mới. Đây là một “monotonic stack”.',
    notes: [
      'Stack lưu index, không phải nhiệt độ, vì đáp án là khoảng cách tính bằng ngày. Nhiệt độ được đọc lại bằng `temperatures[index]`.',
      'Kiểm tra rỗng: `while waiting` (Python, list rỗng là false), `waiting.length > 0` (JS), `!empty($waiting)` (PHP), `!waiting.isEmpty()` (Java).',
      'Comment: `#` trong Python, `//` trong JS, PHP và Java.',
    ],
  },
  'car-fleet': {
    problem: '`n` xe chạy tới cùng một `target` trên đường một làn. Xe `i` bắt đầu ở `position[i]` với tốc độ `speed[i]`. Xe nhanh hơn không vượt được; khi đuổi kịp một xe chậm hơn, chúng chạy cùng nhau thành một “đoàn”. Trả về số đoàn tới đích.',
    why: 'Các xe ở 10 và 8 gặp nhau ở 12; các xe ở 5 và 3 gặp nhau ở 6; xe ở 0 tới một mình.',
    idea: 'Sắp xếp các xe từ gần đích nhất tới xa nhất. Tính thời gian tới đích của mỗi xe `(target - position) / speed` như thể đường trống. Đi qua chúng theo thứ tự đó: một xe sẽ tới muộn hơn đoàn phía trước thì bắt đầu một đoàn mới; một xe sẽ tới sớm hơn thì bị kẹt phía sau và nhập vào đoàn đó.',
    notes: [
      'Ghép hai list: Python `zip(position, speed)`, PHP `array_map(null, $position, $speed)`, JS `position.map((pos, i) => [pos, speed[i]])`. Java sắp xếp một array các index thay vì tạo các cặp.',
      'Tách một cặp trong vòng lặp: `for pos, spd in cars`, `for (const [pos, spd] of cars)` và `foreach ($cars as [$pos, $spd])`.',
      'Phép chia: `/` của Python, JS và PHP cho kết quả thập phân khi cần. Trong Java, `int / int` bỏ phần thập phân, nên một vế được ép kiểu trước: `(double) (target - position[i]) / speed[i]`.',
      'PHP `<=>` (toán tử “spaceship”) trả về -1, 0 hoặc 1, đúng thứ `usort` cần.',
    ],
  },
  'largest-rectangle-in-histogram': {
    problem: 'Bạn nhận một list `heights`, chiều cao các cột rộng 1 đứng cạnh nhau. Trả về diện tích hình chữ nhật lớn nhất nằm vừa bên trong các cột.',
    why: 'Các cột `5` và `6` chứa một hình chữ nhật cao 5 và rộng 2.',
    idea: 'Giữ một stack các `[start, height]` với chiều cao tăng dần. Khi một cột thấp hơn đến, mọi cột cao hơn trên stack không thể kéo dài thêm sang phải: pop nó ra và đo `height × (i - start)`. Cột mới có thể kéo dài sang trái tới chỗ cột vừa pop cuối cùng bắt đầu. Cuối cùng, các cột còn trên stack kéo dài tới cuối list.',
    notes: [
      'Tách một cặp vừa pop: `index, height = stack.pop()` (Python), `const [index, height] = stack.pop()` (JS), `[$index, $height] = array_pop($stack)` (PHP). Java không có cách tách, nên nó giữ `int[]` và đọc `top[0]` và `top[1]`.',
      'Java `Deque<int[]>` chứa các array nhỏ làm phần tử. Lặp qua một `Deque` bằng `for (int[] bar : stack)` đi từ đỉnh xuống đáy; thứ tự không quan trọng ở đây.',
      'PHP `end($stack)[1]` đọc chiều cao của cặp cuối mà không xóa nó.',
    ],
  },
}
