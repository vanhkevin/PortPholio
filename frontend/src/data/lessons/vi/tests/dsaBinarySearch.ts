import type { TestVi } from '../types'

export const DSA_BINARY_SEARCH_TEST_VI: TestVi = {
  choice: {
    'bs-plusone': {
      question: 'Trong template cơ bản, vì sao `lo = mid + 1` mà không phải `lo = mid`?',
      options: ['`mid` đã được kiểm tra, và khoảng phải nhỏ lại', 'Để bỏ qua các giá trị trùng, vì giá trị bằng `mid` nằm cạnh nó không bao giờ là đáp án', 'Vì index trong Python bắt đầu từ 0, nên index nào cũng cần cộng thêm 1', 'Chỉ là lựa chọn phong cách'],
      explain: 'Khi `lo` và `hi` cạnh nhau, `mid == lo`. `lo = mid` sẽ không đổi gì, mãi mãi.',
    },
    'lower-hi': {
      question: 'Trong template lower bound, vì sao `hi` bắt đầu ở `len(nums)` mà không phải `len(nums) - 1`?',
      options: ['Đáp án có thể là `len(nums)`, tức là sau phần tử cuối', 'Để tránh IndexError khi vòng lặp đọc `nums[hi]` ngay lúc bắt đầu', 'Vì vòng lặp dùng `<=`', 'Để vòng lặp nhanh hơn'],
      explain: 'Lower bound trả lời “nó sẽ nằm ở đâu?”, và “sau phần tử cuối” là một đáp án thật. Vòng lặp không bao giờ đọc `nums[len(nums)]` vì luôn có `mid < hi`.',
    },
    'answer-monotonic': {
      question: 'Khi nào bạn binary search được **trên đáp án** (như tốc độ của Koko)?',
      options: ['Khi “x được” nghĩa là mọi x lớn hơn cũng được (hoặc mọi x nhỏ hơn)', 'Chỉ khi mảng input đã sắp xếp và mọi giá trị trong đó đều khác nhau đôi một', 'Khi đáp án là số thực, vì số thực không có thứ tự chính xác để duyệt lần lượt', 'Khi n nhỏ'],
      explain: 'Các đáp án trông như `không, không, có, có, có`. Binary search tìm “có” đầu tiên trong O(log(khoảng)) lần kiểm tra.',
    },
    'koko-cost': {
      question: 'Koko Eating Bananas: n đống, đống lớn nhất là m. Thời gian của lời giải binary search là bao nhiêu?',
      options: ['O(n log m)', 'O(n · m)', 'O(log n)', 'O(m log n)'],
      explain: 'Có log m lần đoán tốc độ, và mỗi lần đoán cộng qua cả n đống.',
    },
    'rotated-min': {
      question: 'Find Minimum in Rotated Sorted Array: `nums[mid] > nums[hi]` cho bạn biết gì?',
      options: ['Điểm tụt, và do đó giá trị nhỏ nhất, nằm bên phải `mid`', 'Giá trị nhỏ nhất nằm đúng tại `mid`, nên có thể dừng tìm kiếm ở đó', 'Mảng không bị xoay', 'Giá trị nhỏ nhất nằm bên trái `mid`, vì phía đó là phía chưa được sắp xếp'],
      explain: 'Trong một phần đã sắp xếp (không bị xoay), giá trị bên trái không bao giờ lớn hơn bên phải. Nếu `nums[mid] > nums[hi]`, điểm xoay nằm giữa chúng.',
    },
    'bs-signal': {
      question: 'Bài nào là bài binary search?',
      options: ['Tìm sức chứa tàu nhỏ nhất để chở mọi kiện hàng trong D ngày', 'Đếm số lần mỗi từ xuất hiện trong một văn bản dài rồi trả về 10 từ đầu', 'Kiểm tra dấu ngoặc có cân bằng không', 'Tìm hai số có tổng cho trước trong một mảng chưa sắp xếp, rồi trả về index của chúng'],
      explain: 'Nếu sức chứa c được thì mọi sức chứa lớn hơn cũng được: binary search trên đáp án. Các bài còn lại là hash map, stack và hash map.',
    },
    'bs-plusone-b': {
      question: '`lo = 3`, `hi = 4`, vòng lặp là `while lo < hi`, và khi kiểm tra thất bại code làm `lo = mid`. Chuyện gì xảy ra?',
      options: ['Vòng lặp vô hạn: `mid` là 3, nên `lo` vẫn là 3', 'Nó trả về 3', 'Nó trả về 4', 'Một IndexError'],
      explain: '`(3 + 4) // 2` là 3. Đặt `lo = 3` không đổi gì, và vòng sau tính ra cùng `mid`.',
    },
    'lower-hi-b': {
      question: 'Trong lower bound, khi `nums[mid] >= target`, vì sao `hi = mid` mà không phải `hi = mid - 1`?',
      options: ['Chính `mid` có thể là vị trí đầu tiên phù hợp, nên nó phải ở lại trong khoảng', 'Vì `mid - 1` có thể là số âm, và index âm sẽ làm Python dừng lại với một lỗi ngay lập tức', 'Vì khi đó vòng lặp sẽ dừng sớm mất một bước và không bao giờ xét tới phần tử đầu tiên', 'Cách nào cũng như nhau'],
      explain: 'Bản tìm kiếm cơ bản bỏ `mid` vì nó đã được kiểm tra và bị loại. Ở đây `mid` phù hợp: nó là một ứng viên đáp án.',
    },
    'answer-monotonic-b': {
      question: 'Koko Eating Bananas: bạn tìm trong khoảng tốc độ nào?',
      options: ['1 tới max(piles)', '0 tới sum(piles)', '1 tới h', 'min(piles) tới max(piles)'],
      explain: 'Tốc độ 0 không bao giờ ăn xong. Ở tốc độ max(piles) mỗi đống tốn một giờ, luôn vừa vì h ≥ số đống. Đáp án có thể nhỏ hơn min(piles) khi h lớn.',
    },
    'koko-cost-b': {
      options: ['8', '7', '6', '27'],
      explain: 'Ở tốc độ 5: 3 → 1 giờ, 6 → 2, 7 → 2, 11 → 3. Tổng 8 giờ. `(p + k - 1) // k` là phần nguyên trên của p / k.',
    },
    'rotated-min-b': {
      options: ['1 1', '5 0', '2 2', '1 0'],
      explain: 'mid 2 (2) ≤ 4 → hi = 2; mid 1 (1) ≤ 2 → hi = 1; mid 0 (5) > 1 → lo = 1. Giá trị nhỏ nhất 1 ở index 1.',
    },
    'bs-signal-b': {
      question: 'Time Based Key-Value Store: `get(key, t)` trả về giá trị được đặt ở timestamp muộn nhất ≤ t. Làm sao tìm nhanh?',
      options: ['Binary search trên list timestamp đã sắp xếp của key: `bisect_right(times, t) - 1`', 'Quét mọi timestamp từ đầu', 'Sắp xếp lại các timestamp của key trong mỗi lần `get`, rồi lấy cái cuối cùng trong list', 'Dùng một set các timestamp'],
      explain: 'Timestamp đến theo thứ tự tăng dần, nên list của mỗi key vốn đã sắp xếp: O(log n) cho mỗi `get`.',
    },
  },
  code: {
    'first-bad-version': {
      title: 'First Bad Version',
      prompt: 'Các phiên bản `1 … n`; khi một phiên bản hỏng, mọi phiên bản sau nó cũng hỏng. `is_bad(v)` cho biết phiên bản `v` có hỏng không. Trả về phiên bản hỏng đầu tiên, gọi `is_bad` càng ít lần càng tốt (O(log n)).',
      hint: 'Lower bound trên `[1, n]`: nếu `is_bad(mid)` thì `hi = mid`, ngược lại `lo = mid + 1`.',
    },
  },
  explain: {
    'bs-answer-explain': {
      question: 'Giải thích “binary search trên đáp án” bằng Koko Eating Bananas: vì sao nó đúng, khoảng tìm kiếm, phép kiểm tra, và độ phức tạp.',
      points: [
        'Nếu tốc độ k giúp Koko ăn xong trong h giờ, mọi tốc độ nhanh hơn cũng vậy: các đáp án đơn điệu',
        'Khoảng: 1 tới max(piles); ở max(piles) mỗi đống tốn một giờ, và h ≥ số đống',
        'Kiểm tra: số giờ = tổng ceil(pile / k); được nếu số giờ ≤ h',
        'Lower bound: nếu được thì hi = mid (có thể chậm hơn vẫn được), ngược lại lo = mid + 1',
        'O(n log m) thời gian, O(1) bộ nhớ (n đống, m = đống lớn nhất)',
      ],
      answer: 'Ở đây không có mảng đã sắp xếp, nhưng các đáp án thì có thứ tự: nếu Koko ăn xong được ở tốc độ k, cô ấy cũng ăn xong được ở mọi tốc độ nhanh hơn. Nên các tốc độ trông như “quá chậm, quá chậm, … đủ nhanh, đủ nhanh”, và tôi muốn “đủ nhanh” đầu tiên. Tốc độ nhỏ nhất có thể là 1 và lớn nhất tôi từng cần là đống lớn nhất, vì khi đó mỗi đống tốn đúng một giờ và h ít nhất bằng số đống. Với một lần đoán `mid`, tôi cộng `ceil(pile / mid)` cho mọi đống; nếu tổng tối đa là h, `mid` được và tốc độ chậm hơn có thể cũng được, nên `hi = mid`; ngược lại `lo = mid + 1`. Khi `lo == hi`, đó là đáp án. Mỗi lần kiểm tra là O(n) và có khoảng log m lần kiểm tra, nên tổng là O(n log m) với O(1) bộ nhớ thêm.',
    },
  },
  primers: {
    'bs-plusone': [
      'Mỗi bước phải làm khoảng **nhỏ đi**, nếu không vòng lặp có thể chạy mãi. `mid` vừa được kiểm tra. Với `lo = 3` và `hi = 4`, `mid` là bao nhiêu, và `lo = mid` có thay đổi gì không?',
      '',
      '```python',
      'lo, hi = 3, 4',
      'print((lo + hi) // 2)       # 3',
      '```',
    ].join('\n'),
    'lower-hi': [
      'Lower bound trả lời “nó sẽ nằm ở đâu?”. Nếu target lớn hơn mọi phần tử, đáp án là vị trí **sau** phần tử cuối:',
      '',
      '```python',
      'from bisect import bisect_left',
      'print(bisect_left([1, 3, 5], 9))  # 3',
      '```',
      '',
      'Và nếu `nums[mid]` phù hợp, chính `mid` có thể là phần tử phù hợp đầu tiên không?',
    ].join('\n'),
    'answer-monotonic': 'Viết đáp án cho mọi ứng viên thành một hàng: `không, không, không, có, có`. Binary search cần dạng này: khi một ứng viên được, mọi ứng viên lớn hơn cũng được. Khoảng tìm là từ đáp án nhỏ nhất có thể được tới một đáp án chắc chắn được.',
    'koko-cost': [
      'Hai chi phí nhân với nhau: số lần đoán của việc tìm trên khoảng tốc độ, và chi phí của một lần kiểm tra `works(k)`. Số giờ cho một đống ở tốc độ `k` làm tròn **lên**:',
      '',
      '```python',
      'p, k = 7, 3',
      'print((p + k - 1) // k)     # 3',
      '```',
    ].join('\n'),
    'rotated-min': 'Trong một phần đã sắp xếp, đầu trái nhỏ hơn đầu phải. Nếu `nums[mid]` **lớn hơn** `nums[hi]`, thứ tự bị gãy ở đâu đó giữa chúng. Vậy giá trị nhỏ nhất nằm ở đâu?',
    'bs-signal': 'Binary search hợp khi một lần nhìn vào giữa cho phép bạn bỏ một nửa: dữ liệu đã sắp xếp (kể cả timestamp đã sắp xếp), “phần tử đầu tiên / cuối cùng mà …”, hoặc giá trị nhỏ nhất vẫn đủ lớn.',
    'first-bad-version': 'Các phiên bản có dạng `tốt, tốt, lỗi, lỗi`. Bạn cần phiên bản lỗi **đầu tiên**, tức là một lower bound: nếu `mid` lỗi, nó có thể là đáp án, nên giữ nó.',
    'bs-answer-explain': 'Nói bốn điều: vì sao đáp án đơn điệu (chậm mà được thì nhanh hơn chắc chắn được), khoảng tìm, phép kiểm tra `works(k)`, và chi phí O(n log m).',
  },
}
