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
        'Kiểm tra mọi cặp tốn O(n²). Với [[two pointers]] bạn giữ hai index và mỗi bước di chuyển **một** trong hai. Mỗi bước loại hẳn một phần tử: **O(n) thời gian, O(1) bộ nhớ thêm**.',
        '',
        '| Dạng | Cách các pointer di chuyển | Bài |',
        '| --- | --- | --- |',
        '| Hai đầu ngược nhau | `l = 0`, `r = n - 1`, đi về phía nhau | Two Sum II, 3Sum, Container With Most Water, Trapping Rain Water |',
        '| Cùng chiều | pointer đọc đi qua mọi phần tử, pointer ghi đánh dấu chỗ đặt phần tử giữ lại tiếp theo | Remove Duplicates, Move Zeroes |',
        '',
        '**Dùng khi** input đã sắp xếp (hoặc được phép sắp xếp), bạn so hai đầu, hoặc phải làm tại chỗ.',
      ),
    },
    { type: 'visual', caption: 'Đổi target: mỗi bước loại một số không bao giờ nằm trong đáp án.' },
    {
      type: 'text',
      md: md(
        '## Vì sao nó đúng',
        'Mảng đã sắp xếp. Nếu `nums[l] + nums[r]` **quá nhỏ**, `nums[l]` cộng với bất kỳ số nào bên trái `r` còn nhỏ hơn, nên `nums[l]` không nằm trong đáp án nào: `l += 1`. Nếu **quá lớn**, cùng lập luận đó loại `nums[r]`.',
        '',
        'Quy tắc “nếu có đáp án, nó vẫn nằm giữa `l` và `r`” là [[invariant]] của vòng lặp. Nói nó ra khi phỏng vấn là thứ làm lời giải thuyết phục.',
      ),
    },
    { type: 'code', caption: 'Xem các pointer di chuyển. Thử một target khác.' },
    {
      type: 'text',
      md: md(
        '## 3Sum: sắp xếp, cố định một số, two pointers cho phần còn lại',
        'Sắp xếp. Với mỗi `i`, two pointers trên các số sau nó tìm `-nums[i]`: mỗi `i` tốn O(n), nên tổng cộng **O(n²)** thay vì O(n³).',
        '',
        'Trùng lặp: bỏ qua `i` khi `nums[i] == nums[i - 1]`, và sau khi tìm được thì đẩy `l` qua các giá trị bằng nhau. Sắp xếp đặt các giá trị bằng nhau cạnh nhau.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Container With Most Water: di chuyển cạnh thấp hơn',
        'Diện tích = `min(h[l], h[r]) * (r - l)`. Di chuyển đường **cao hơn** chỉ có thể thua: chiều rộng giảm và đường thấp hơn vẫn giới hạn chiều cao. Vậy luôn di chuyển đường **thấp hơn**.',
        '',
        '## Trapping Rain Water: bức tường thấp hơn quyết định',
        'Nước trên cột `i` = `min(max_left, max_right) - h[i]`. Giữ `left_max` và `right_max`. Phía có max **nhỏ hơn** tính xong được ngay (phía kia chắc chắn có tường cao hơn): cộng nước của nó rồi di chuyển pointer đó. Một lượt duyệt, O(1) bộ nhớ.',
      ),
    },
    {
      type: 'callout',
      md: 'Trong **C và C++** hai pointer có thể là địa chỉ bộ nhớ thật (`int *l = arr;`): tên của pattern đến từ đó. Trong Python, Java và JavaScript chúng là hai index số nguyên. Cùng thuật toán, cùng O(n).',
    },
    {
      type: 'callout',
      md: 'Nói brute force O(n²) trước, rồi: “Mảng đã sắp xếp, nên nếu tổng quá nhỏ thì `nums[l]` không bao giờ nằm trong đáp án. Tôi di chuyển `l`.” Câu đó là toàn bộ chứng minh.',
    },
    {
      type: 'exercise',
      title: 'Đếm các cặp có tổng nhỏ hơn target',
      prompt: '`nums` đã sắp xếp. Trả về **số lượng** cặp `i < j` có `nums[i] + nums[j] < target`. O(n) thời gian, O(1) bộ nhớ thêm, nên đừng thử từng cặp.',
      hint: 'Pointer ở hai đầu. Nếu `nums[l] + nums[r] < target` thì `l` cũng đi được với **mọi** index nằm giữa `l` và `r`. Đó là bao nhiêu cặp? Đếm hết một lần rồi di chuyển `l`.',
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
      type: 'quiz',
      items: [
        { question: 'Vì sao Two Sum II được di chuyển `l` khi tổng quá nhỏ?', answer: 'Mảng đã sắp xếp, nên `nums[l]` cộng với bất kỳ số nào bên trái `r` còn nhỏ hơn. `nums[l]` không bao giờ nằm trong đáp án.' },
        { question: 'Trong Container With Most Water, vì sao di chuyển đường thấp hơn?', answer: 'Di chuyển đường cao hơn làm chiều rộng nhỏ đi trong khi chiều cao vẫn bị giới hạn bởi đường thấp hơn, nên diện tích chỉ có thể giảm.' },
      ],
    },
  ],
}
