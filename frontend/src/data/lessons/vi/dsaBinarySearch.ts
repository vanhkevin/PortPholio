import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_BINARY_SEARCH_VI: LessonVi = {
  title: 'Binary Search',
  summary:
    'Loại bỏ một nửa số đáp án có thể ở mỗi bước. Cách này dùng được trên dữ liệu đã sắp xếp, và trên mọi câu hỏi có đáp án dạng “không, không, không… có, có, có”, như tốc độ nhỏ nhất vẫn đủ nhanh.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Chia đôi, lặp đi lặp lại',
        'Đoán một số từ 1 đến 100: nếu mỗi câu trả lời là “cao hơn” hoặc “thấp hơn”, bạn không bao giờ cần quá 7 lần đoán. Đó là [[binary search]]: nhìn vào **giữa**, quyết định nửa nào không thể chứa đáp án, và bỏ nó đi.',
        '',
        'Mỗi bước chia đôi khoảng tìm kiếm, nên n phần tử cần khoảng log₂ n bước: [[logarithm|O(log n)]]. Con số đó tăng rất chậm:',
      ),
    },
    { type: 'code', caption: 'Số bước trong trường hợp xấu nhất với n phần tử đã sắp xếp.' },
    {
      type: 'text',
      md: md(
        '## Template cơ bản',
        'Giữ khoảng `[lo, hi]` nơi target vẫn có thể nằm. Nhìn vào `mid`. Nếu `nums[mid]` quá nhỏ, target ở bên phải: `lo = mid + 1`. Nếu quá lớn: `hi = mid - 1`. Dừng khi khoảng rỗng (`lo > hi`).',
        '',
        '`+ 1` và `- 1` rất quan trọng: `mid` đã được kiểm tra rồi, nên nó rời khỏi khoảng. Quên chúng là vòng lặp có thể chạy mãi.',
      ),
    },
    { type: 'code', caption: 'Tìm 11 trong 7 số: 2 bước.' },
    {
      type: 'callout',
      md: 'Trong **Java, C và C++**, `(lo + hi) / 2` có thể [[overflow]] khi cả hai gần 2³¹: lỗi này nằm trong chính `Arrays.binarySearch` của Java suốt chín năm. Họ viết `lo + (hi - lo) / 2`. Số nguyên Python không bao giờ overflow, nên `(lo + hi) // 2` an toàn. Thư viện: Python `bisect`, Java `Arrays.binarySearch` (trả về `-(insertion point) - 1` khi không tìm thấy), C++ `std::lower_bound` / `upper_bound`, Go `sort.Search`.',
    },
    {
      type: 'text',
      md: md(
        '## Lower bound: vị trí đầu tiên phù hợp',
        'Nhiều bài không hỏi “nó có ở đó không?” mà hỏi “**đâu là phần tử đầu tiên** ≥ target?”, tức là chỗ bạn sẽ chèn nó vào. Dùng khoảng nửa mở `[lo, hi)` với `hi = len(nums)`, vì “sau phần tử cuối” cũng là một đáp án hợp lệ. Khi `nums[mid]` phù hợp, `mid` **có thể** là đáp án, nên giữ nó lại: `hi = mid` (không có `- 1`). Vòng lặp dừng khi `lo == hi`.',
      ),
    },
    { type: 'code', caption: 'Lower bound tự viết, và cùng thứ đó từ thư viện chuẩn.' },
    {
      type: 'text',
      md: md(
        '## Binary search trên đáp án',
        'Koko ăn chuối với tốc độ `k` quả mỗi giờ; cô ấy có ăn hết mọi đống trong `h` giờ không? Nếu tốc độ `k` được, thì **mọi tốc độ lớn hơn cũng được**. Vậy các đáp án trông như `không, không, không, có, có, có`, và bạn có thể binary search tìm “có” đầu tiên, mà input không hề có mảng đã sắp xếp nào.',
        '',
        'Công thức: (1) tìm đáp án nhỏ nhất và lớn nhất có thể, (2) viết `works(x)`, (3) tìm kiểu lower bound cho `x` đầu tiên thỏa mãn. Chi phí là O(log(khoảng) × chi phí của `works`).',
      ),
    },
    { type: 'code', caption: '`(p + k - 1) // k` là phần nguyên trên của p / k mà không cần số thực.' },
    {
      type: 'text',
      md: md(
        '## Mảng đã sắp xếp bị xoay',
        '`[4, 5, 6, 7, 0, 1, 2]` là một mảng đã sắp xếp bị xoay vòng. So `nums[mid]` với `nums[hi]`: nếu `nums[mid] > nums[hi]`, “điểm tụt” (và giá trị nhỏ nhất) nằm bên phải `mid`; nếu không thì `mid..hi` đã sắp xếp và giá trị nhỏ nhất ở `mid` hoặc bên trái nó. Với **Search in Rotated Sorted Array**, trước tiên tìm nửa nào đã sắp xếp, rồi kiểm tra target có nằm trong nửa đó không.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Ma trận 2 chiều là mảng 1 chiều trá hình',
        'Trong Search a 2D Matrix mỗi hàng bắt đầu sau khi hàng trước kết thúc, nên cả ma trận là một list đã sắp xếp gồm `rows × cols` phần tử. Tìm trên các index `0 … rows*cols - 1` và đổi mỗi index thành một ô bằng `divmod(i, cols)`.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Time Based Key-Value Store',
        'Mỗi key giữ một list các cặp `(timestamp, value)`. Timestamp chỉ tăng, nên list vốn đã sắp xếp. `get(key, t)` cần giá trị cuối cùng có timestamp ≤ t: đó là `bisect_right(times, t) - 1`.',
      ),
    },
    {
      type: 'callout',
      md: 'Dấu hiệu: input **đã sắp xếp**, “tìm phần tử đầu tiên / cuối cùng …”, hoặc “tìm giá trị **nhỏ nhất** vẫn đủ lớn” (tốc độ, sức chứa, số ngày). Nói [[invariant]] ra: “đáp án luôn nằm trong `[lo, hi]`”. Cố tình test các edge case: list rỗng, một phần tử, target nhỏ hơn mọi thứ và lớn hơn mọi thứ.',
    },
    {
      type: 'callout',
      md: 'Vòng lặp vô hạn kinh điển: `while lo < hi` với `lo = mid` (không phải `mid + 1`). Khi `hi = lo + 1`, `mid` bằng `lo` và không gì di chuyển. Quy tắc: nếu một phía giữ `mid`, phía kia phải đi qua nó.',
    },
    {
      type: 'text',
      md: md(
        '## Bạn gặp nó ở đâu khi đi làm',
        '- **Index của database** (B-tree) tìm một dòng trong hàng triệu dòng chỉ bằng vài lần đọc page: một phiên bản rộng hơn của cùng ý tưởng.',
        '- `git bisect` tìm commit làm hỏng một test: tốt, tốt, … hỏng, hỏng.',
        '- Tìm batch size lớn nhất hoặc số server nhỏ nhất vẫn kịp deadline.',
        '- Tra cứu một giá trị theo thời gian trong log hoặc lịch sử giá đã sắp xếp.',
      ),
    },
    {
      type: 'exercise',
      title: 'Binary Search',
      prompt: '`nums` đã sắp xếp và không có phần tử trùng. Trả về index của `target`, hoặc -1. O(log n).',
      hint: '`lo, hi = 0, len(nums) - 1`, lặp khi `lo <= hi`, chuyển tới `mid + 1` hoặc `mid - 1`.',
    },
    {
      type: 'exercise',
      title: 'Search Insert Position',
      prompt: 'Trả về index của `target` trong list đã sắp xếp `nums`, hoặc index nơi nó sẽ được chèn để giữ thứ tự. Đây là lower bound: không dùng `bisect`.',
      hint: '`lo, hi = 0, len(nums)`. Khi `lo < hi`: nếu `nums[mid] >= target` thì `hi = mid`, ngược lại `lo = mid + 1`. Trả về `lo`.',
    },
    {
      type: 'exercise',
      title: 'Koko Eating Bananas',
      prompt: 'Mỗi giờ Koko chọn một đống và ăn tối đa `k` quả chuối từ đống đó. Trả về số nguyên `k` **nhỏ nhất** để cô ấy ăn hết mọi `piles` trong `h` giờ (`h >= len(piles)`).',
      hint: 'Tìm `k` trong `[1, max(piles)]`. Số giờ với tốc độ k: `sum((p + k - 1) // k for p in piles)`.',
    },
    {
      type: 'exercise',
      title: 'Search in Rotated Sorted Array',
      prompt: '`nums` đã được sắp xếp (mọi giá trị khác nhau) rồi bị xoay. Trả về index của `target`, hoặc -1, trong O(log n).',
      hint: 'Ở mỗi bước có một nửa đã sắp xếp. Nếu `nums[lo] <= nums[mid]`, nửa trái đã sắp xếp: target có nằm giữa `nums[lo]` và `nums[mid]` không? Nếu không thì nửa phải đã sắp xếp.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Binary search cần bao nhiêu bước cho một tỷ phần tử đã sắp xếp?', answer: 'Khoảng 30, vì 2³⁰ xấp xỉ một tỷ.' },
        { question: 'Khi nào bạn binary search được mà không cần mảng đã sắp xếp?', answer: 'Khi đáp án có tính đơn điệu: nếu x được thì mọi x lớn hơn cũng được (Koko, sức chứa, số ngày). Tìm x đầu tiên thỏa mãn.' },
        { question: 'Vì sao `hi = mid` trong lower bound, nhưng `hi = mid - 1` trong bản tìm kiếm cơ bản?', answer: 'Trong lower bound, mid có thể là đáp án, nên nó phải ở lại trong khoảng. Trong bản cơ bản mid đã được kiểm tra rồi.' },
      ],
    },
  ],
}
