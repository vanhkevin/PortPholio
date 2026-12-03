import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_TWO_POINTERS_VI: LessonVi = {
  title: 'Two Pointers',
  summary:
    'Thay hai vòng lặp lồng nhau bằng hai index đi về phía nhau. Cách này dùng được khi bạn chứng minh được một phía không bao giờ là một phần của đáp án, thường là vì dữ liệu đã sắp xếp.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Hai index thay cho hai vòng lặp',
        'Kiểm tra mọi cặp tốn O(n²). Với [[two pointers]] bạn giữ hai index, `l` và `r`, và ở mỗi bước bạn di chuyển **một** trong hai. Mỗi bước loại hẳn một phần tử, nên cả quá trình tối đa n bước: **O(n) thời gian, O(1) bộ nhớ thêm**.',
        '',
        'Có hai dạng:',
        '',
        '| Dạng | Cách các pointer di chuyển | Bài |',
        '| --- | --- | --- |',
        '| Hai đầu ngược nhau | `l` bắt đầu ở 0, `r` ở cuối; chúng đi về phía nhau | Valid Palindrome, Two Sum II, Container With Most Water, Trapping Rain Water |',
        '| Cùng chiều | pointer “đọc” đi qua mọi phần tử, pointer “ghi” đánh dấu chỗ đặt phần tử tốt tiếp theo | Remove Duplicates (bạn đã làm trong test Lists), Move Zeroes |',
      ),
    },
    {
      type: 'callout',
      md: 'Trong **C và C++**, “pointer” có thể là địa chỉ bộ nhớ thật (`int *left = arr;`): tên của pattern đến từ đó. Trong Python, Java và JavaScript chúng chỉ là hai index số nguyên. Thuật toán và chi phí O(n) giống hệt nhau.',
    },
    { type: 'visual', caption: 'Đổi target: mỗi bước loại một số không bao giờ nằm trong đáp án.' },
    {
      type: 'text',
      md: md(
        '## Vì sao nó đúng',
        'Mẹo pointer không phải đoán mò. Trong Two Sum II mảng đã sắp xếp. Nếu `nums[l] + nums[r]` **quá nhỏ**, thì `nums[l]` cộng với **bất kỳ** số nào bên trái `r` còn nhỏ hơn nữa, nên `nums[l]` không bao giờ là một phần của đáp án và ta bỏ qua nó an toàn (`l += 1`). Nếu tổng quá lớn, cùng lập luận đó loại `nums[r]`.',
        '',
        'Trong phỏng vấn, hãy nói điều này ra. Một quy tắc luôn đúng ở mọi bước (“đáp án vẫn nằm giữa `l` và `r`”) gọi là [[invariant]]. Giải thích được invariant là thứ làm lời giải two pointers thuyết phục.',
      ),
    },
    { type: 'code', caption: 'Xem các pointer di chuyển. Thử một target khác.' },
    {
      type: 'text',
      md: md(
        '## 3Sum: sắp xếp, cố định một số, two pointers cho phần còn lại',
        'Để tìm mọi bộ ba có tổng bằng 0: **sắp xếp**, rồi với mỗi `i` tìm hai số sau nó có tổng `-nums[i]` bằng two pointers. Mỗi `i` tốn O(n), nên tổng cộng **O(n²)**, tốt hơn nhiều so với O(n³).',
        '',
        'Phần khó là **trùng lặp**. Bỏ qua `i` khi `nums[i] == nums[i - 1]`, và sau khi tìm được một bộ ba, đẩy `l` qua các giá trị bằng nhau. Vì mảng đã sắp xếp, các giá trị bằng nhau nằm cạnh nhau.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Container With Most Water: di chuyển cạnh thấp hơn',
        'Lượng nước giữa hai đường là `min(h[l], h[r]) * (r - l)`. Bắt đầu với container rộng nhất. Đẩy đường **cao hơn** vào trong không bao giờ giúp được: chiều rộng nhỏ đi và chiều cao vẫn bị giới hạn bởi đường thấp hơn. Vậy luôn di chuyển đường **thấp hơn**: đó là bước duy nhất có thể tìm ra thứ lớn hơn.',
        '',
        '## Trapping Rain Water: bức tường thấp hơn quyết định',
        'Nước trên cột `i` là `min(max_left, max_right) - h[i]`. Với two pointers bạn giữ `left_max` và `right_max`. Nếu `left_max < right_max`, nước ở `l` chỉ phụ thuộc `left_max` (phía bên phải chắc chắn cao hơn), nên bạn tính được nó rồi di chuyển `l`. Ngược lại thì làm tương tự ở bên phải. Một lượt duyệt, O(1) bộ nhớ.',
      ),
    },
    {
      type: 'callout',
      md: 'Dấu hiệu của two pointers: input đã **sắp xếp** (hoặc bạn được phép sắp xếp), bạn so **hai đầu**, hoặc phải làm **tại chỗ** với O(1) bộ nhớ. Bắt đầu bằng brute force, rồi nói: “Vì mảng đã sắp xếp, nếu tổng quá nhỏ tôi có thể di chuyển pointer trái: phần tử đó không bao giờ nằm trong đáp án.”',
    },
    {
      type: 'exercise',
      title: 'Valid Palindrome với O(1) bộ nhớ',
      prompt: 'Trả về `True` nếu `s` đọc xuôi ngược như nhau, bỏ qua hoa thường và mọi ký tự không phải chữ cái hay chữ số. Lần này **không tạo chuỗi mới**: dùng two pointers và bỏ qua các ký tự có `isalnum()` là False.',
      hint: 'Khi `l < r`: đẩy `l` sang phải khi `s[l]` không phải chữ/số, đẩy `r` sang trái theo cách tương tự, rồi so `s[l].lower()` với `s[r].lower()`.',
    },
    {
      type: 'exercise',
      title: 'Two Sum II',
      prompt: '`numbers` đã sắp xếp. Trả về các index **bắt đầu từ 1** `[i, j]` (`i < j`) của hai số có tổng bằng `target`. Có đúng một đáp án. Dùng O(1) bộ nhớ thêm.',
      hint: 'Pointer ở hai đầu. Quá nhỏ → `l += 1`, quá lớn → `r -= 1`. Cộng 1 vào cả hai index khi trả về.',
    },
    {
      type: 'exercise',
      title: '3Sum',
      prompt: 'Trả về mọi bộ ba **khác nhau** `[a, b, c]` từ `nums` với `a + b + c == 0`. Mỗi bộ ba đã sắp xếp, thứ tự các bộ ba bất kỳ. Nhắm tới O(n²).',
      hint: 'Sắp xếp. Với mỗi `i` (bỏ qua nếu bằng giá trị trước), chạy two pointers trên `i+1 .. cuối` để tìm `-nums[i]`. Sau khi tìm được, đẩy `l` khi `nums[l] == nums[l - 1]`.',
    },
    {
      type: 'exercise',
      title: 'Container With Most Water',
      prompt: 'Mỗi `height[i]` là một đường thẳng đứng. Trả về lượng nước nhiều nhất hai đường có thể giữ: `min(height[l], height[r]) * (r - l)`. O(n).',
      hint: 'Bắt đầu ở hai đầu, giữ diện tích lớn nhất, và luôn di chuyển pointer ở đường **thấp hơn**.',
    },
    {
      type: 'exercise',
      title: 'Trapping Rain Water',
      prompt: 'Trả về lượng nước mưa bị giữ lại giữa các cột. Nước trên cột `i` = `min(cột cao nhất bên trái, cột cao nhất bên phải) - height[i]`. Làm trong một lượt với two pointers và O(1) bộ nhớ.',
      hint: 'Giữ `left_max` và `right_max`. Nếu `left_max < right_max`, di chuyển `l`: cập nhật `left_max`, cộng thêm `left_max - height[l]`. Ngược lại làm tương tự từ bên phải.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao Two Sum II được di chuyển `l` khi tổng quá nhỏ?', answer: 'Mảng đã sắp xếp, nên `nums[l]` cộng với bất kỳ số nào bên trái `r` còn nhỏ hơn. `nums[l]` không bao giờ nằm trong đáp án.' },
        { question: 'Trong Container With Most Water, vì sao di chuyển đường thấp hơn?', answer: 'Di chuyển đường cao hơn làm chiều rộng nhỏ đi trong khi chiều cao vẫn bị giới hạn bởi đường thấp hơn: diện tích chỉ có thể giảm.' },
        { question: 'Điều gì làm 3Sum là O(n²)?', answer: 'Sắp xếp là O(n log n); rồi với mỗi giá trị trong n giá trị, một lượt two pointers là O(n).' },
      ],
    },
  ],
}
