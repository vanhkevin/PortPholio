import type { CodeReadingVi } from '../types'

export const TWO_POINTERS_VI: Record<string, CodeReadingVi> = {
  'valid-palindrome': {
    problem: 'Bạn nhận một chuỗi `s`. Bỏ qua mọi ký tự không phải chữ cái hay chữ số, và bỏ qua chữ hoa chữ thường. Trả về `true` nếu phần còn lại đọc xuôi ngược như nhau.',
    why: 'Làm sạch xong là `amanaplanacanalpanama`, xuôi ngược như nhau.',
    idea: 'Đặt một pointer ở đầu và một ở cuối. Bỏ qua mọi thứ không phải chữ cái hay chữ số. So hai ký tự ở dạng chữ thường; nếu khác nhau thì không phải palindrome. Nếu không, đẩy cả hai pointer vào trong cho tới khi gặp nhau.',
    notes: [
      '“Có phải chữ cái hay chữ số không?” có sẵn: `ch.isalnum()` (Python), `ctype_alnum($ch)` (PHP), `Character.isLetterOrDigit(ch)` (Java). JS không có method như vậy, nên nó kiểm tra bằng regular expression: `/[a-z0-9]/i.test(ch)` (`i` = bỏ qua hoa thường).',
      '“Else if” được viết theo ba cách: `elif` (Python), `elseif` (PHP, một từ), `else if` (JS và Java).',
      'Hai biến trên một dòng: Python `left, right = 0, len(s) - 1`. Ba ngôn ngữ kia khai báo chúng trên các dòng riêng.',
      'Chữ thường: `.lower()`, `.toLowerCase()`, `strtolower()` và `Character.toLowerCase()`. Python và JS gọi method trên chuỗi; PHP gọi một hàm bình thường.',
    ],
  },
  'two-sum-ii-input-array-is-sorted': {
    problem: 'Bạn nhận một list `numbers` đã sắp xếp từ nhỏ tới lớn, và một `target`. Tìm hai số có tổng bằng `target` và trả về vị trí của chúng tính từ 1, không phải 0. Có đúng một đáp án, và bạn chỉ nên dùng O(1) bộ nhớ thêm.',
    why: '`2 + 7 = 9`, ở vị trí 1 và 2 khi đếm từ 1.',
    idea: 'Bắt đầu với số nhỏ nhất (trái) và lớn nhất (phải). Nếu tổng quá nhỏ, cách duy nhất làm nó lớn lên là đẩy left sang phải một bước. Nếu quá lớn, đẩy right sang trái một bước. Vì list đã sắp xếp, bạn không bao giờ bỏ qua đáp án, và không cần hash map.',
    notes: [
      'Vòng lặp `while (left < right)` có cùng hình dạng ở cả bốn ngôn ngữ. Chỉ Python bỏ ngoặc tròn và ngoặc nhọn và kết thúc dòng bằng `:`.',
      'JS dùng `let` cho giá trị thay đổi (`left`, `right`) và `const` cho giá trị gán một lần mỗi vòng (`total`). Java ghi kiểu thay vào đó: `int total`.',
      'PHP `===` kiểm tra cả giá trị lẫn kiểu, nên `9 === 9.0` là false (int so với float). Ở đây cả hai vế là số nguyên, nên nó hoạt động như `==` ở các ngôn ngữ khác.',
      'Giá trị trả về khi “không có đáp án” phải khớp kiểu đã khai báo trong Java: `new int[0]` là một `int[]` rỗng.',
    ],
  },
  '3sum': {
    problem: 'Bạn nhận một list số nguyên `nums`. Trả về mọi nhóm ba vị trí khác nhau có giá trị cộng lại bằng 0. Mỗi nhóm giá trị chỉ được xuất hiện một lần trong đáp án, kể cả khi list có số lặp lại.',
    why: 'Cả hai nhóm có tổng bằng 0. `[-1, 0, 1]` chỉ xuất hiện một lần dù có hai số `-1`.',
    idea: 'Sắp xếp list. Cố định số đầu tiên `nums[i]`, rồi giải “hai số có tổng `-nums[i]`” trên phần còn lại bằng two pointers, như Two Sum II. Để tránh nhóm lặp lại, bỏ qua giá trị `i` bằng giá trị ngay trước nó, và sau khi khớp thì đẩy `left` qua các giá trị bằng nhau.',
    notes: [
      'Bẫy trong JS: `nums.sort()` không có comparator sẽ sắp xếp như văn bản, nên `[10, 9, 1]` thành `[1, 10, 9]`. Số cần `sort((a, b) => a - b)`. Python `sort()`, PHP `sort()` và Java `Arrays.sort()` vốn đã sắp xếp số theo giá trị.',
      'Cả bốn sắp xếp list tại chỗ: thứ tự ban đầu mất sau dòng này.',
      'Thêm một hàng vào kết quả: `append([...])`, `push([...])`, `$result[] = [...]` và `add(Arrays.asList(...))`. Java cần `Arrays.asList` để biến ba giá trị `int` thành một `List<Integer>`.',
      '`continue` nghĩa là “nhảy sang vòng lặp tiếp theo” ở cả bốn ngôn ngữ.',
    ],
  },
  'container-with-most-water': {
    problem: 'Bạn nhận một list `height` mà mỗi giá trị là chiều cao của một đường thẳng đứng, cách nhau một đơn vị. Chọn hai đường mà cùng với trục x giữ được nhiều nước nhất. Trả về lượng nước đó: đường thấp hơn nhân với khoảng cách giữa hai đường.',
    why: 'Các đường ở vị trí 1 và 8: `min(8, 7) × (8 - 1) = 7 × 7 = 49`.',
    idea: 'Bắt đầu với cặp rộng nhất, đường đầu và đường cuối. Mực nước bị quyết định bởi đường thấp hơn, nên đẩy đường cao hơn vào trong không bao giờ giúp được. Luôn đẩy phía thấp hơn vào trong và giữ diện tích lớn nhất từng thấy.',
    notes: [
      '`min` / `max` là hàm bình thường trong Python và PHP, nhưng nằm trên object `Math` trong JS và class `Math` trong Java: `Math.min(a, b)`.',
      'Lời giải này gần như giống hệt nhau trong JS, PHP và Java. Chỉ cách viết biến thay đổi: `let` (JS), `$` (PHP), `int` (Java).',
      'Kiểu trả về trong PHP: `function maxArea(array $height): int` đọc giống Java `public int maxArea(int[] height)`, nhưng trong PHP kiểu đứng sau tên với dấu `:`.',
    ],
  },
  'trapping-rain-water': {
    problem: 'Bạn nhận một list `height` mô tả các cột rộng 1 (ít nhất một cột). Sau mưa, nước đọng lại ở các chỗ trũng giữa các cột. Trả về tổng số đơn vị nước bị giữ lại.',
    idea: 'Nước trên cột `i` dâng tới bức tường thấp hơn trong hai bức: cột cao nhất bên trái và cột cao nhất bên phải. Nên nước ở `i` là `min(maxLeft[i], maxRight[i]) - height[i]`. Tạo `maxLeft` trong một lượt từ trái, `maxRight` trong một lượt từ phải, rồi cộng lại. Phiên bản two pointers cho cùng đáp án với O(1) bộ nhớ bằng cách chỉ giữ hai giá trị lớn nhất chạy dần.',
    notes: [
      'Một array `const` trong JS vẫn sửa được: `maxLeft[i] = ...` là hợp lệ. `const` chỉ ngăn bạn cho cái tên trỏ tới một array khác.',
      'Python `range(1, n)` đếm từ 1 tới n - 1; các vòng lặp kiểu C viết cùng điều đó thành `i = 1; i < n; i++`.',
      'Array toàn số 0: `[0] * n`, `new Array(n).fill(0)`, `array_fill(0, $n, 0)` và `new int[n]` (Java tự điền 0 cho array `int`).',
      'Kiểu đặt tên: Python dùng `max_left` (snake_case); JS, PHP và Java dùng `maxLeft` (camelCase).',
    ],
  },
}
