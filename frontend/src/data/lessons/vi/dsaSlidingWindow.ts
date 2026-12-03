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
        'Nhiều câu hỏi hỏi về [[subarray]] hay substring tốt nhất: dài nhất, ngắn nhất, có tổng lớn nhất. Kiểm tra mọi điểm đầu và điểm cuối là O(n²) hoặc tệ hơn. Một [[sliding window]] giữ một cửa sổ `[l, r]` và dùng lại phần việc đã làm:',
        '',
        '1. Đẩy `r` sang phải một bước và **thêm** `s[r]` vào cửa sổ.',
        '2. Khi cửa sổ vi phạm quy tắc, **bỏ** `s[l]` ra và đẩy `l` sang phải.',
        '3. Cửa sổ hợp lệ trở lại: cập nhật đáp án.',
        '',
        '`r` di chuyển n lần và `l` di chuyển tối đa n lần, nên tổng là **O(n)**, kể cả khi có `while` bên trong `for`.',
        '',
        '| Loại cửa sổ | Quy tắc | Bài |',
        '| --- | --- | --- |',
        '| Kích thước thay đổi, dài nhất | mở rộng; chỉ thu hẹp khi không hợp lệ | Longest Substring Without Repeating, Character Replacement |',
        '| Kích thước thay đổi, ngắn nhất | mở rộng tới khi hợp lệ; rồi thu hẹp khi vẫn còn hợp lệ | Minimum Window Substring |',
        '| Kích thước cố định k | thêm một bên phải, bỏ một bên trái | Permutation in String, Sliding Window Maximum |',
      ),
    },
    {
      type: 'callout',
      md: 'Với phiên bản monotonic queue, Java dùng `ArrayDeque` (`pollFirst` / `pollLast`) và C++ dùng `std::deque`. JavaScript không có deque: người ta dùng một mảng cộng một index `head` di chuyển, vì `shift()` tốn O(n).',
    },
    { type: 'visual', caption: 'Thử "pwwkew" và "bbbbb". Cửa sổ chỉ bao giờ đi về phía trước.' },
    { type: 'code', caption: 'Template kích thước thay đổi: cửa sổ dài nhất không có ký tự lặp.' },
    {
      type: 'text',
      md: md(
        '## Best Time to Buy and Sell Stock',
        'Mua vào một ngày, bán vào một ngày sau đó. Giữ **giá rẻ nhất tới giờ** (phía trái của cửa sổ). Với mỗi ngày, lợi nhuận tốt nhất nếu bán hôm nay là `price - cheapest`. Một lượt duyệt, O(1) bộ nhớ.',
        '',
        '## Longest Repeating Character Replacement',
        'Bạn được đổi tối đa `k` ký tự. Cửa sổ hợp lệ khi `độ dài cửa sổ - số lần xuất hiện của chữ phổ biến nhất <= k`: bạn đổi mọi thứ trừ chữ phổ biến nhất. Giữ 26 số đếm và số đếm cao nhất từng thấy.',
        '',
        '## Permutation in String: cửa sổ kích thước cố định',
        'Có hoán vị nào của `s1` nằm trong `s2` không? Trượt một cửa sổ dài `len(s1)` trên `s2` và so 26 số đếm chữ cái của nó với của `s1`. Thêm một chữ và bỏ một chữ giữ mỗi bước là O(1) (26 số đếm).',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Minimum Window Substring: mở rộng, rồi thu hẹp',
        'Tìm đoạn ngắn nhất của `s` chứa mọi ký tự của `t` (tính cả số lần). Đếm những gì bạn **cần**. Đẩy `r` tới khi cửa sổ có đủ (`have == need`), rồi đẩy `l` xa nhất có thể khi nó vẫn còn đủ, lưu lại cửa sổ ngắn nhất. Lặp lại.',
        '',
        '## Sliding Window Maximum: monotonic queue',
        'Giá trị lớn nhất của mọi cửa sổ kích thước k. Giữ một [[deque]] các **index** có giá trị **giảm dần**. Một giá trị mới loại mọi giá trị nhỏ hơn ở cuối (chúng không bao giờ là lớn nhất được nữa). Phần tử đầu là lớn nhất; bỏ nó khi nó rơi ra khỏi cửa sổ. Mỗi index vào và ra một lần: O(n). Đây là một [[monotonic queue]].',
      ),
    },
    { type: 'code', caption: 'Monotonic queue chỉ giữ những giá trị còn có thể trở thành lớn nhất.' },
    {
      type: 'callout',
      md: 'Dấu hiệu của sliding window: “subarray / substring **liên tục**”, “dài nhất / ngắn nhất / tối đa k”. Nói quy tắc làm cửa sổ hợp lệ, rồi giải thích vì sao là O(n): mỗi index vào cửa sổ một lần và ra một lần. Nếu các số có thể **âm** và bạn cần tổng chính xác, cửa sổ không dùng được: hãy dùng prefix sum + hash map (Subarray Sum Equals K).',
    },
    {
      type: 'exercise',
      title: 'Best Time to Buy and Sell Stock',
      prompt: 'Trả về lợi nhuận lớn nhất khi mua vào một ngày và bán vào một ngày **sau đó**, hoặc `0` nếu không thể có lãi.',
      hint: 'Giữ `cheapest` tới giờ. Với mỗi giá: `best = max(best, price - cheapest)`, rồi cập nhật `cheapest`.',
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
      title: 'Permutation in String',
      prompt: 'Trả về `True` nếu có hoán vị nào của `s1` là substring của `s2` (chữ thường). Dùng cửa sổ kích thước cố định với 26 số đếm.',
      hint: 'Tạo số đếm cho `s1` và cho `len(s1)` chữ đầu của `s2`. Rồi trượt: thêm `s2[r]`, bỏ `s2[r - len(s1)]`, so hai list.',
    },
    {
      type: 'exercise',
      title: 'Minimum Window Substring',
      prompt: 'Trả về substring ngắn nhất của `s` chứa mọi ký tự của `t` (tính cả số lần), hoặc `""` nếu không có.',
      hint: 'Đếm `need` từ `t` và giữ `missing = len(t)`. Mở rộng `r`; khi `missing == 0`, thu hẹp từ `l` khi cửa sổ vẫn chứa đủ `t`, lưu lại cửa sổ ngắn nhất.',
    },
    {
      type: 'exercise',
      title: 'Sliding Window Maximum',
      prompt: 'Trả về giá trị lớn nhất của mọi cửa sổ kích thước `k`, trong O(n). Dùng deque các index có giá trị giảm dần.',
      hint: 'Pop từ cuối khi giá trị cuối nhỏ hơn giá trị mới; append index; pop đầu nếu nó đã rời cửa sổ; từ `i >= k - 1` ghi lại `nums[q[0]]`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao sliding window là O(n) dù có `while` bên trong `for`?', answer: 'Mỗi index vào cửa sổ một lần (r) và ra tối đa một lần (l), nên tổng mọi bước tối đa 2n.' },
        { question: 'Khi nào sliding window KHÔNG dùng được cho “subarray có tổng k”?', answer: 'Khi các số có thể âm: thu hẹp không còn luôn làm giảm tổng. Hãy dùng prefix sum với hash map.' },
        { question: 'Vì sao giữ index, không phải giá trị, trong monotonic deque?', answer: 'Bạn phải biết khi nào phần tử đầu đã rời cửa sổ (`index <= i - k`).' },
      ],
    },
  ],
}
