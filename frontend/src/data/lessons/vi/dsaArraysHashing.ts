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
        'Một lời giải [[brute force]] thường so mọi cặp: hai vòng lặp lồng nhau, **O(n²)**. Nếu bạn đặt được câu hỏi dưới dạng *“mình đã thấy thứ mình cần chưa?”*, một [[hash map]] (dict) hoặc set trả lời nó trong **O(1)**. Khi đó một lượt duyệt là đủ: **O(n) thời gian, nhưng O(n) bộ nhớ**. Đây là một [[trade-off]]: bạn trả bằng bộ nhớ để tiết kiệm thời gian.',
        '',
        'Kỹ năng thật sự là chọn **cái gì làm key**:',
        '',
        '| Câu hỏi | Key | Ví dụ |',
        '| --- | --- | --- |',
        '| Đã thấy giá trị này chưa? | chính giá trị (một set) | Contains Duplicate |',
        '| Đã thấy số mình cần chưa? | [[complement|phần bù]] `target - x` | Two Sum |',
        '| Những phần tử nào thuộc cùng nhóm? | một [[canonical form|dạng chuẩn]] | Group Anagrams |',
        '| Nó xuất hiện bao nhiêu lần? | giá trị → số đếm | Top K Frequent |',
      ),
    },
    {
      type: 'callout',
      md: 'Ý tưởng này không phụ thuộc ngôn ngữ: Java dùng `HashSet<Integer>` / `HashMap<Integer, Integer>`, C++ dùng `unordered_set` / `unordered_map`, JavaScript dùng `Set` / `Map`. Big O ở đâu cũng như nhau; cái khác là lượng code: Java cần khai báo kiểu và boxing (`int` → `Integer`), Python và JavaScript thì không.',
    },
    { type: 'visual', caption: 'Key phần bù khi chạy thật: một lượt duyệt, một dict.' },
    {
      type: 'diagram',
      caption: 'Cách chọn hướng giải cho một câu hỏi về mảng.',
      mermaid: `flowchart TD
  Q["Câu hỏi về mảng / chuỗi"] --> P{"So các cặp hoặc<br/>tra cứu một thứ?"}
  P -- có --> H["Hash map / set: O(n)"]
  P -- không --> S{"Cần 'mọi thứ trừ i'<br/>hoặc tổng chạy?"}
  S -- có --> X["Duyệt prefix / suffix: O(n)"]
  S -- không --> O{"Thứ tự quan trọng / input đã sắp xếp?"}
  O -- có --> T["Sắp xếp hoặc two pointers: O(n log n)"]
  O -- không --> B["Brute force trước, rồi tối ưu"]`,
    },
    {
      type: 'text',
      md: md(
        '## Key chuẩn: gom những thứ “trông giống nhau”',
        '[[anagram|Anagram]] có cùng các chữ cái, nên hãy cho chúng cùng một **key**: các chữ cái đã sắp xếp (`"eat" → "aet"`), hoặc một tuple 26 số đếm chữ cái. Rồi gom nhóm bằng `defaultdict(list)`.',
        '',
        'Sắp xếp mỗi từ tốn O(k log k). Đếm chữ cái của nó tốn O(k). Với n từ, đó là O(n·k log k) hoặc O(n·k).',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Bucket sort: top-k trong O(n)',
        'Sắp xếp các số đếm tốn O(n log n). Nhưng một số đếm không bao giờ lớn hơn n. Vậy hãy tạo một list **các xô, mỗi số đếm một xô**: `buckets[c]` giữ mọi giá trị xuất hiện `c` lần. Đi qua các xô từ cao xuống thấp là bạn có các giá trị phổ biến nhất trước: tổng cộng O(n). Đây là [[bucket sort]].',
      ),
    },
    { type: 'code' },
    { type: 'visual', caption: 'Số đếm trở thành index của xô; đi từ trên xuống để lấy k giá trị phổ biến nhất.' },
    {
      type: 'text',
      md: md(
        '## Duyệt prefix và suffix',
        '“Tích của mọi thứ trừ index i”, không dùng phép chia: đáp án là *(tích mọi thứ bên trái i) × (tích mọi thứ bên phải i)*. Một lượt từ trái sang phải gom các tích bên trái ([[prefix]]). Một lượt từ phải sang trái nhân thêm các tích bên phải ([[suffix]]). O(n) thời gian, và O(1) bộ nhớ thêm ngoài mảng kết quả.',
        '',
        '| i | 0 | 1 | 2 | 3 |',
        '| --- | --- | --- | --- | --- |',
        '| nums | 1 | 2 | 3 | 4 |',
        '| tích bên trái | 1 | 1 | 2 | 6 |',
        '| tích bên phải | 24 | 12 | 4 | 1 |',
        '| đáp án | 24 | 12 | 8 | 6 |',
      ),
    },
    { type: 'visual', caption: 'Lượt trái điền các tích bên trái, lượt phải nhân thêm các tích bên phải.' },
    {
      type: 'callout',
      md: 'Nói trade-off trước khi code: *“Brute force là O(n²). Với hash map là O(n) thời gian và O(n) bộ nhớ.”* Rồi chờ câu hỏi tiếp theo: “Bạn dùng ít bộ nhớ hơn được không?” Câu trả lời thường là: sắp xếp trước.',
    },
    {
      type: 'exercise',
      title: 'Group Anagrams',
      prompt: 'Gom các từ là anagram của nhau. Trả về một list các nhóm (thứ tự bất kỳ).',
      hint: 'Dùng key `"".join(sorted(word))` cho mỗi từ trong một `defaultdict(list)`.',
    },
    {
      type: 'exercise',
      title: 'Top K Frequent Elements: trong O(n)',
      prompt: 'Trả về `k` giá trị phổ biến nhất (thứ tự bất kỳ) **mà không sắp xếp các số đếm**: dùng bucket sort.',
      hint: 'Các xô đánh index theo số đếm, rồi đi từ số đếm cao nhất xuống cho tới khi đủ k giá trị.',
    },
    {
      type: 'exercise',
      title: 'Encode and Decode Strings',
      prompt: 'Biến một list chuỗi thành một chuỗi, rồi chuyển ngược lại. Các chuỗi có thể chứa **bất kỳ** ký tự nào, kể cả `#` và chữ số, nên một [[delimiter|ký tự phân cách]] đơn giản không dùng được. Đặt **độ dài ở trước** mỗi chuỗi: `"4#lint"`.',
      hint: 'Mã hóa mỗi từ thành `f"{len(w)}#{w}"`. Khi giải mã, đọc các chữ số tới `#`, rồi lấy đúng chừng ấy ký tự.',
    },
    {
      type: 'exercise',
      title: 'Product of Array Except Self',
      prompt: 'Trả về `answer[i]` = tích mọi số trừ `nums[i]`, trong O(n) và **không dùng phép chia**.',
      hint: 'Lượt đầu: `out[i]` = tích mọi thứ bên trái i. Lượt hai từ bên phải: nhân với một tích bên phải chạy dần.',
    },
    {
      type: 'exercise',
      title: 'Valid Sudoku',
      prompt: 'Một bàn 9×9 (`"."` = ô trống) hợp lệ nếu không chữ số nào lặp lại trong bất kỳ hàng, cột hay ô 3×3 nào. Làm trong một lượt duyệt bằng set.',
      hint: 'Giữ một set cho mỗi hàng, mỗi cột và mỗi ô. Index của ô là `(r // 3, c // 3)`.',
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
        { question: 'Vì sao Longest Consecutive Sequence là O(n) dù có `while` bên trong `for`?', answer: 'Việc đếm chỉ bắt đầu ở số đầu tiên của mỗi dãy, nên tính chung mỗi số được vòng lặp trong thăm tối đa một lần.' },
        { question: 'Vì sao ký tự phân cách đơn giản làm hỏng Encode/Decode?', answer: 'Ký tự phân cách có thể nằm trong chính chuỗi. Tiền tố độ dài cho bên giải mã biết chính xác phải lấy bao nhiêu ký tự.' },
        { question: 'Group Anagrams: key là từ đã sắp xếp hay key đếm chữ?', answer: 'Key sắp xếp tốn O(k log k) mỗi từ, key đếm tốn O(k). Cả hai đều được; hãy nhắc tới trade-off.' },
      ],
    },
  ],
}
