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
        '## Chia đôi, rồi lại chia đôi',
        '[[binary search]]: nhìn vào **giữa**, quyết định nửa nào không thể chứa đáp án, rồi bỏ nó đi. Mỗi bước chia đôi khoảng, nên n phần tử cần khoảng log₂ n bước: [[logarithm|O(log n)]].',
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
      type: 'text',
      md: md(
        '## Lower bound: vị trí đầu tiên phù hợp',
        '“Phần tử **đầu tiên** ≥ target nằm ở đâu?” (chỗ bạn sẽ chèn nó vào). Dùng `[lo, hi)` với `hi = len(nums)`, vì “sau phần tử cuối” là một đáp án hợp lệ. Khi `nums[mid]` phù hợp, nó **có thể** là đáp án, nên giữ nó: `hi = mid`. Dừng khi `lo == hi`.',
      ),
    },
    { type: 'code', caption: 'Lower bound tự viết, và cùng thứ đó từ thư viện chuẩn.' },
    {
      type: 'text',
      md: md(
        '## Binary search trên đáp án',
        'Koko ăn với tốc độ `k`. Nếu tốc độ `k` được, **mọi tốc độ lớn hơn cũng được**: các đáp án có dạng `không, không, có, có`. Binary search để tìm “có” đầu tiên, mà input không cần mảng nào đã sắp xếp.',
        '',
        'Công thức: (1) đáp án nhỏ nhất và lớn nhất có thể, (2) `works(x)`, (3) tìm lower bound cho `x` đầu tiên chạy được. Chi phí: O(log(khoảng) × chi phí của `works`).',
      ),
    },
    { type: 'code', caption: '`(p + k - 1) // k` là phần nguyên trên của p / k mà không cần số thực.' },
    {
      type: 'text',
      md: md(
        '## Mảng đã sắp xếp bị xoay',
        '`[4, 5, 6, 7, 0, 1, 2]`. Nếu `nums[mid] > nums[hi]`, chỗ tụt (và giá trị nhỏ nhất) nằm bên phải `mid`; ngược lại `mid..hi` đã sắp xếp. Để tìm một target, tìm nửa đã sắp xếp trước, rồi kiểm tra target có nằm trong nửa đó không.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Ma trận 2 chiều là mảng 1 chiều trá hình',
        'Khi mỗi hàng bắt đầu sau khi hàng trước kết thúc, tìm trên các index `0 … rows*cols - 1` và đổi index `i` thành ô bằng `divmod(i, cols)`.',
        '',
        '## Time Based Key-Value Store',
        'Timestamp chỉ tăng, nên list `(timestamp, value)` của mỗi key vốn đã sắp xếp. Giá trị cuối cùng có timestamp ≤ t nằm ở `bisect_right(times, t) - 1`.',
      ),
    },
    {
      type: 'callout',
      md: 'Trong **Java, C và C++** `(lo + hi) / 2` có thể bị [[overflow]], nên họ viết `lo + (hi - lo) / 2`; số nguyên của Python không bao giờ overflow. Thư viện: Python `bisect`, Java `Arrays.binarySearch`, C++ `std::lower_bound`, Go `sort.Search`.',
    },
    {
      type: 'callout',
      md: 'Dấu hiệu: input **đã sắp xếp**, “phần tử đầu tiên / cuối cùng …”, hoặc “giá trị **nhỏ nhất** vẫn đủ lớn” (tốc độ, sức chứa, số ngày). Nói [[invariant]]: “đáp án luôn nằm trong `[lo, hi]`”. Bug kinh điển: `while lo < hi` với `lo = mid` chạy mãi; nếu một phía giữ `mid`, phía kia phải đi qua nó.',
    },
    {
      type: 'exercise',
      title: 'Đếm một giá trị',
      prompt: 'Trả về số lần `target` xuất hiện trong list số nguyên đã sắp xếp `nums`. O(log n): không dùng `bisect` hay `count`, và đừng đi qua từng bản sao một.',
      hint: 'Lower bound cho vị trí đầu tiên có giá trị `>= x`. Khối các bản sao bắt đầu ở đâu, và lower bound của số nào cho biết nó kết thúc ở đâu?',
    },
    {
      type: 'exercise',
      title: 'Chở hàng kịp hạn',
      prompt: 'Một con tàu chở tối đa `capacity` kg mỗi ngày. Các kiện hàng trong `weights` phải đi **đúng thứ tự đã cho** và không được tách một kiện. Trả về capacity **nhỏ nhất** để chở hết trong `days` ngày.',
      hint: 'Binary search trên đáp án. Capacity nhỏ nhất có thể là `max(weights)` và lớn nhất cần tới là `sum(weights)`. Trước hết hãy viết một hàm phụ đếm số ngày cho một capacity.',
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
        { question: 'Khi nào bạn binary search được mà không cần mảng đã sắp xếp?', answer: 'Khi các đáp án đơn điệu: khi `x` đã được thì mọi `x` lớn hơn cũng được (không, không, có, có).' },
        { question: 'Vì sao `hi = mid` trong lower bound, nhưng `hi = mid - 1` trong search cơ bản?', answer: 'Trong lower bound `mid` có thể là đáp án, nên nó ở lại; trong search cơ bản `mid` đã được kiểm tra và có thể rời đi.' },
      ],
    },
  ],
}
