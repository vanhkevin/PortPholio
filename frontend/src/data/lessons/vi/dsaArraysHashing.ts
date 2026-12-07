import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_ARRAYS_HASHING_VI: LessonVi = {
  title: 'Arrays & Hashing',
  summary:
    'Cách đầu tiên để tăng tốc gần như mọi bài về mảng: nhớ những gì đã thấy trong một hash map, để trả lời cho mỗi phần tử trong O(1). Cộng thêm hai mẹo về mảng bạn cần trong tuần này: tích prefix/suffix và mã hóa có tiền tố độ dài.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Bước cốt lõi: đổi bộ nhớ lấy thời gian',
        '[[brute force]] so mọi cặp: **O(n²)**. Thay vào đó hãy hỏi *“mình đã thấy thứ mình cần chưa?”*: một [[hash map]] (dict) hoặc set trả lời trong **O(1)**, nên một lượt duyệt là đủ: **O(n) thời gian, O(n) bộ nhớ**. Đó là [[trade-off]].',
        '',
        'Kỹ năng là chọn **key**:',
        '',
        '| Câu hỏi | Key | Ví dụ |',
        '| --- | --- | --- |',
        '| Đã thấy giá trị này chưa? | chính giá trị (một set) | Contains Duplicate |',
        '| Đã thấy số mình cần chưa? | [[complement|phần bù]] `target - x` | Two Sum |',
        '| Phần tử nào thuộc cùng nhóm? | một [[canonical form|dạng chuẩn]] | Group Anagrams |',
        '| Nó xuất hiện bao nhiêu lần? | giá trị → số đếm | Top K Frequent |',
      ),
    },
    { type: 'visual', caption: 'Key phần bù khi chạy thật: một lượt duyệt, một dict.' },
    {
      type: 'text',
      md: md(
        '## Key chuẩn: gom những thứ “trông giống nhau”',
        'Các [[anagram|anagram]] dùng chung một key: các chữ cái đã sắp xếp (`"eat" → "aet"`, O(k log k)) hoặc một tuple 26 số đếm chữ cái (O(k)). Gom nhóm bằng `defaultdict(list)`.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Bucket sort: top-k trong O(n)',
        'Một số đếm không bao giờ lớn hơn n, nên tạo **một xô cho mỗi số đếm**: `buckets[c]` giữ mọi giá trị xuất hiện `c` lần. Đi qua các xô từ cao xuống thấp: những giá trị xuất hiện nhiều nhất ra trước, tổng cộng O(n). Đây là [[bucket sort]].',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Duyệt prefix và suffix',
        '“Tích của mọi thứ trừ index i”, không dùng phép chia: *(tích bên trái i) × (tích bên phải i)*. Một lượt từ trái sang phải gom các tích [[prefix]], một lượt từ phải sang trái nhân thêm các tích [[suffix]]. O(n) thời gian, O(1) bộ nhớ thêm ngoài output.',
      ),
    },
    { type: 'visual', caption: 'Lượt trái điền các tích bên trái, lượt phải nhân thêm các tích bên phải.' },
    {
      type: 'callout',
      md: 'Java: `HashSet` / `HashMap`, C++: `unordered_set` / `unordered_map`, JavaScript: `Set` / `Map`. Big O như nhau ở mọi nơi; Java chỉ cần thêm kiểu và boxing (`int` → `Integer`).',
    },
    {
      type: 'callout',
      md: 'Nói trade-off trước khi code: *“Brute force là O(n²). Với hash map là O(n) thời gian và O(n) bộ nhớ.”* Chờ câu “Bạn dùng ít bộ nhớ hơn được không?”: thường là sắp xếp trước.',
    },
    {
      type: 'exercise',
      title: 'Group Anagrams',
      prompt: 'Gom các từ là anagram của nhau. Trả về một list các nhóm (thứ tự bất kỳ).',
      hint: 'Dùng key `"".join(sorted(word))` cho mỗi từ trong một `defaultdict(list)`.',
    },
    {
      type: 'exercise',
      title: 'Product of Array Except Self',
      prompt: 'Trả về `answer[i]` = tích mọi số trừ `nums[i]`, trong O(n) và **không dùng phép chia**.',
      hint: 'Lượt đầu: `out[i]` = tích mọi thứ bên trái i. Lượt hai từ bên phải: nhân với một tích bên phải chạy dần.',
    },
    {
      type: 'exercise',
      title: 'Longest Consecutive Sequence',
      prompt: 'Trả về độ dài của dãy số nguyên liên tiếp dài nhất (thứ tự trong input bất kỳ) trong **O(n)**.',
      hint: 'Cho mọi thứ vào một set. Chỉ bắt đầu đếm từ `x` khi `x - 1` không có trong set. Khi đó mỗi dãy chỉ được đi một lần.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao Longest Consecutive Sequence là O(n) dù có `while` bên trong `for`?', answer: '`while` chỉ chạy từ đầu một dãy (`x - 1` không có trong set), nên tổng cộng mỗi số chỉ được đếm một lần.' },
        { question: 'Group Anagrams: key là chữ đã sắp xếp hay key số đếm?', answer: 'Sắp xếp chữ tốn O(k log k) mỗi từ, 26 số đếm tốn O(k). Cả hai đều đúng; số đếm nhanh hơn với từ dài.' },
      ],
    },
  ],
}
