import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_SLIDING_WINDOW_VI: LessonVi = {
  title: 'Sliding Window',
  summary:
    'Với câu hỏi về một đoạn liên tục của mảng hoặc chuỗi, giữ một cửa sổ [l, r]: mở rộng bên phải, thu hẹp bên trái. Mỗi phần tử vào một lần và ra một lần, nên là O(n).',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Một cửa sổ biết di chuyển',
        'Để tìm [[subarray]] hay substring tốt nhất (dài nhất, ngắn nhất, tổng lớn nhất), kiểm tra mọi điểm đầu và điểm cuối tốn O(n²). Một [[sliding window]] giữ một cửa sổ `[l, r]` và dùng lại phần việc đã làm:',
        '',
        '1. Đẩy `r` sang phải và **thêm** `s[r]`.',
        '2. Khi cửa sổ phạm quy tắc, **bỏ** `s[l]` và đẩy `l` sang phải.',
        '3. Cửa sổ hợp lệ trở lại: cập nhật đáp án.',
        '',
        '`r` đi n lần và `l` tối đa n lần: **O(n)**, kể cả khi có `while` bên trong `for`.',
        '',
        '| Cửa sổ | Quy tắc | Bài |',
        '| --- | --- | --- |',
        '| Thay đổi, dài nhất | mở rộng; chỉ thu hẹp khi không hợp lệ | Longest Substring Without Repeating, Character Replacement |',
        '| Thay đổi, ngắn nhất | mở rộng tới khi hợp lệ, rồi thu hẹp khi vẫn còn hợp lệ | Minimum Window Substring |',
        '| Cố định kích thước k | thêm một bên phải, bỏ một bên trái | Permutation in String, Sliding Window Maximum |',
      ),
    },
    { type: 'visual', caption: 'Thử "pwwkew" và "bbbbb". Cửa sổ chỉ bao giờ đi về phía trước.' },
    { type: 'code', caption: 'Template kích thước thay đổi: cửa sổ dài nhất không có ký tự lặp.' },
    {
      type: 'text',
      md: md(
        '## Best Time to Buy and Sell Stock',
        'Giữ **giá rẻ nhất tới giờ**. Bán hôm nay được `price - cheapest`. Một lượt duyệt, O(1) bộ nhớ.',
        '',
        '## Longest Repeating Character Replacement',
        'Bạn được đổi tối đa `k` chữ. Cửa sổ hợp lệ khi `độ dài - số lần của chữ xuất hiện nhiều nhất <= k`. Giữ 26 số đếm và số đếm cao nhất từng thấy.',
        '',
        '## Permutation in String: cửa sổ kích thước cố định',
        'Trượt một cửa sổ dài `len(s1)` trên `s2` và so 26 số đếm chữ của nó với của `s1`. Mỗi bước thêm một chữ và bỏ một chữ.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Minimum Window Substring: mở rộng, rồi thu hẹp',
        'Đếm những gì bạn **cần** từ `t`. Đẩy `r` tới khi cửa sổ có đủ mọi thứ, rồi đẩy `l` xa nhất có thể chừng nào nó vẫn còn đủ, lưu lại cửa sổ ngắn nhất. Lặp lại.',
        '',
        '## Sliding Window Maximum: monotonic queue',
        'Giữ một [[deque]] các **index** có giá trị **giảm dần**. Một giá trị mới pop mọi giá trị nhỏ hơn ở cuối (chúng không bao giờ thắng được nữa). Phần tử đầu là max; bỏ nó khi nó rời cửa sổ. Mỗi index vào và ra một lần: O(n). Đây là một [[monotonic queue]].',
      ),
    },
    { type: 'code', caption: 'Monotonic queue chỉ giữ những giá trị còn có thể trở thành lớn nhất.' },
    {
      type: 'callout',
      md: 'Java dùng `ArrayDeque` (`pollFirst` / `pollLast`) và C++ dùng `std::deque` cho monotonic queue. JavaScript không có deque: dùng một array cộng một index `head` di chuyển, vì `shift()` là O(n).',
    },
    {
      type: 'callout',
      md: 'Dấu hiệu: “subarray / substring **liên tục**”, “dài nhất / ngắn nhất / tối đa k”. Nói quy tắc làm cửa sổ hợp lệ, rồi vì sao nó là O(n): mỗi index vào một lần và ra một lần. Với số **âm** và một tổng chính xác, cửa sổ không dùng được: dùng prefix sum + hash map.',
    },
    {
      type: 'exercise',
      title: 'Longest Substring Without Repeating Characters',
      prompt: 'Trả về độ dài của substring dài nhất không có ký tự lặp. Lần này lưu **index cuối cùng** của mỗi ký tự trong một dict, để `l` nhảy thẳng qua chỗ lặp.',
      hint: 'Nếu `ch` đã thấy ở index `j` và `j >= l`, đặt `l = j + 1`. Cẩn thận với "abba": không bao giờ đẩy `l` lùi lại.',
    },
    {
      type: 'exercise',
      title: 'Longest Repeating Character Replacement',
      prompt: 'Bạn được đổi tối đa `k` ký tự của `s` (chữ in hoa). Trả về độ dài substring dài nhất có thể trở thành một chữ lặp lại.',
      hint: 'Giữ các số đếm và `top` = số đếm cao nhất từng thấy. Khi `(r - l + 1) - top > k`, bỏ `s[l]` và đẩy `l`.',
    },
    {
      type: 'exercise',
      title: 'Minimum Window Substring',
      prompt: 'Trả về substring ngắn nhất của `s` chứa mọi ký tự của `t` (tính cả số lần), hoặc `""` nếu không có.',
      hint: 'Đếm `need` từ `t` và giữ `missing = len(t)`. Mở rộng `r`; khi `missing == 0`, thu hẹp từ `l` khi cửa sổ vẫn chứa đủ `t`, lưu lại cửa sổ ngắn nhất.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao sliding window là O(n) dù có `while` bên trong `for`?', answer: 'Mỗi index vào cửa sổ một lần (r) và ra tối đa một lần (l), nên tổng số bước tối đa là 2n.' },
        { question: 'Vì sao giữ index, không phải giá trị, trong monotonic deque?', answer: 'Bạn phải biết khi nào phần tử đầu đã rời cửa sổ (`index <= i - k`).' },
      ],
    },
  ],
}
