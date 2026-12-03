import type { TestVi } from '../types'

export const DSA_BINARY_SEARCH_TEST_VI: TestVi = {
  choice: {
    'bs-steps': {
      question: 'Binary search cần tối đa bao nhiêu bước với 1.000.000 phần tử đã sắp xếp?',
      options: ['Khoảng 20', 'Khoảng 1.000', 'Khoảng 500.000', 'Khoảng 6'],
      explain: 'Mỗi bước chia đôi khoảng: 2²⁰ ≈ 1.000.000, nên khoảng 20 bước. Đó là sức mạnh của [[logarithm|O(log n)]].',
    },
    'bs-trace': {
      options: ['[8, 4]', '[2, 4]', '[8, 6, 4]', '[6, 4]'],
      explain: 'Điểm giữa đầu tiên là index 3 (8). 4 nhỏ hơn, nên `hi = 2`; điểm giữa tiếp theo là index 1, chính là 4.',
    },
    'bs-sorted': {
      question: 'Điều gì phải đúng để binary search hoạt động?',
      options: ['Dữ liệu đã sắp xếp, hay tổng quát hơn, các câu trả lời “có/không” chỉ đổi một lần (đơn điệu)', 'Dữ liệu không có phần tử trùng', 'Độ dài list là lũy thừa của 2', 'Các giá trị là số nguyên'],
      explain: 'Bỏ đi một nửa chỉ an toàn nếu bạn chứng minh được đáp án không nằm trong đó. Thứ tự đã sắp xếp (hoặc có/không đơn điệu) cho bạn chứng minh đó.',
    },
    'bs-plusone': {
      question: 'Trong template cơ bản, vì sao `lo = mid + 1` mà không phải `lo = mid`?',
      options: ['`mid` đã được kiểm tra; không có `+ 1` thì khoảng có thể ngừng thu hẹp và vòng lặp không bao giờ kết thúc', 'Để bỏ qua phần tử trùng', 'Vì index Python bắt đầu từ 0', 'Chỉ là lựa chọn phong cách'],
      explain: 'Khi `lo` và `hi` cạnh nhau, `mid == lo`. `lo = mid` sẽ không đổi gì, mãi mãi.',
    },
    'lower-bound': {
      options: ['1 4', '1 3', '3 4', '0 4'],
      explain: '`bisect_left(a, x)` là index đầu tiên mà `a[i] >= x`. Số 2 đầu tiên ở index 1. Không có số 3, nên nó sẽ được chèn trước 5, ở index 4.',
    },
    'lower-hi': {
      question: 'Trong template lower bound, vì sao `hi` bắt đầu ở `len(nums)` mà không phải `len(nums) - 1`?',
      options: ['Target có thể lớn hơn mọi phần tử; khi đó đáp án là `len(nums)`, nên nó phải nằm trong khoảng', 'Để tránh IndexError', 'Vì vòng lặp dùng `<=`', 'Để vòng lặp nhanh hơn'],
      explain: 'Lower bound trả lời “nó sẽ nằm ở đâu?”, và “sau phần tử cuối” là một đáp án thật. Vòng lặp không bao giờ đọc `nums[len(nums)]` vì luôn có `mid < hi`.',
    },
    'answer-monotonic': {
      question: 'Khi nào bạn binary search được **trên đáp án** (như tốc độ của Koko)?',
      options: ['Khi “x được” nghĩa là mọi x lớn hơn cũng được (hoặc mọi x nhỏ hơn)', 'Chỉ khi mảng input đã sắp xếp', 'Khi đáp án là số thực', 'Khi n nhỏ'],
      explain: 'Các đáp án trông như `không, không, có, có, có`. Binary search tìm “có” đầu tiên trong O(log(khoảng)) lần kiểm tra.',
    },
    'koko-cost': {
      question: 'Koko Eating Bananas: n đống, đống lớn nhất là m. Thời gian của lời giải binary search là bao nhiêu?',
      options: ['O(n log m)', 'O(n · m)', 'O(log n)', 'O(m log n)'],
      explain: 'Có log m lần đoán tốc độ, và mỗi lần đoán cộng qua cả n đống.',
    },
    'rotated-min': {
      question: 'Find Minimum in Rotated Sorted Array: `nums[mid] > nums[hi]` cho bạn biết gì?',
      options: ['Điểm tụt, và do đó giá trị nhỏ nhất, nằm bên phải `mid`', 'Giá trị nhỏ nhất ở `mid`', 'Mảng không bị xoay', 'Giá trị nhỏ nhất nằm bên trái `mid`'],
      explain: 'Trong một phần đã sắp xếp (không bị xoay), giá trị bên trái không bao giờ lớn hơn bên phải. Nếu `nums[mid] > nums[hi]`, điểm xoay nằm giữa chúng.',
    },
    'matrix-index': {
      question: 'Bạn tìm trong ma trận 3 × 4 (3 hàng, 4 cột) như một list đã sắp xếp. Index 7 là ô nào?',
      options: ['Hàng 1, cột 3', 'Hàng 2, cột 1', 'Hàng 1, cột 4', 'Hàng 2, cột 3'],
      explain: '`divmod(7, 4)` = `(1, 3)`: 7 // 4 = 1 hàng đầy trước nó, 7 % 4 = cột 3. Chia cho số **cột**.',
    },
    'bs-overflow': {
      question: 'Vì sao lập trình viên Java và C viết `lo + (hi - lo) / 2` thay vì `(lo + hi) / 2`?',
      options: ['`lo + hi` có thể lớn hơn số int 32-bit lớn nhất và quay vòng thành số âm', 'Nó làm tròn tốt hơn', 'Nó nhanh hơn', 'Nó dùng được với index âm'],
      explain: 'Với mảng khổng lồ `lo + hi` có thể [[overflow]]. Thư viện Java có lỗi này trong nhiều năm. Số nguyên Python không bao giờ overflow.',
    },
    'bs-signal': {
      question: 'Bài nào là bài binary search?',
      options: ['Tìm sức chứa tàu nhỏ nhất để chở mọi kiện hàng trong D ngày', 'Đếm số từ trong một văn bản', 'Kiểm tra dấu ngoặc có cân bằng không', 'Tìm hai số trong một mảng chưa sắp xếp có tổng cho trước'],
      explain: 'Nếu sức chứa c được thì mọi sức chứa lớn hơn cũng được: binary search trên đáp án. Các bài còn lại là hash map, stack và hash map.',
    },
    'bs-steps-b': {
      question: 'Một list đã sắp xếp tăng từ 1.000 lên 1.000.000 phần tử (lớn gấp 1.000 lần). Binary search cần **thêm** bao nhiêu bước?',
      options: ['Thêm khoảng 10', 'Gấp khoảng 1.000 lần', 'Thêm khoảng 999.000', 'Bằng như cũ'],
      explain: '1.000 ≈ 2¹⁰ cần ~10 bước; 1.000.000 ≈ 2²⁰ cần ~20. Nhân kích thước lên 1.000 lần chỉ thêm ~10 bước.',
    },
    'bs-trace-b': {
      options: ['[8, 12, 14] 6', '[8, 12] 5', '[8, 12, 14] 5', '[8, 10, 12, 14] 6'],
      explain: '13 không có trong list. Các điểm giữa là 8, 12 và 14; sau 14, `hi` thành 5 và vòng lặp dừng với `lo = 6`: chỗ 13 sẽ được chèn vào.',
    },
    'bs-sorted-b': {
      question: 'Bạn chạy binary search bình thường trên list **chưa sắp xếp** `[5, 1, 4, 2, 3]` để tìm 1. Chuyện gì xảy ra?',
      options: ['Nó trả về -1, dù 1 có trong list', 'Nó tìm thấy 1 ở index 1', 'Nó báo lỗi', 'Nó sắp xếp list trước'],
      explain: 'Điểm giữa là 4; 1 < 4, nên nó chỉ giữ `[5, 1]`. Giờ điểm giữa là 5; 1 < 5, nên nó không giữ gì. Nửa bị bỏ đi không thật sự “quá lớn”.',
    },
    'bs-plusone-b': {
      question: '`lo = 3`, `hi = 4`, vòng lặp là `while lo < hi`, và khi kiểm tra thất bại code làm `lo = mid`. Chuyện gì xảy ra?',
      options: ['Vòng lặp vô hạn: `mid` là 3, nên `lo` vẫn là 3', 'Nó trả về 3', 'Nó trả về 4', 'Một IndexError'],
      explain: '`(3 + 4) // 2` là 3. Đặt `lo = 3` không đổi gì, và vòng sau tính ra cùng `mid`.',
    },
    'lower-bound-b': {
      options: ['3', '1', '4', '2'],
      explain: '`bisect_right` cho index sau số 2 cuối cùng (4), `bisect_left` cho số 2 đầu tiên (1). Hiệu của chúng đếm các số 2 trong O(log n).',
    },
    'lower-hi-b': {
      question: 'Trong lower bound, khi `nums[mid] >= target`, vì sao `hi = mid` mà không phải `hi = mid - 1`?',
      options: ['Chính `mid` có thể là vị trí đầu tiên phù hợp, nên nó phải ở lại trong khoảng', 'Để vòng lặp ngắn hơn', 'Vì `mid - 1` có thể âm', 'Cách nào cũng như nhau'],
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
    'matrix-index-b': {
      options: ['(2, 2)', '(3, 1)', '(2, 3)', '(1, 2)'],
      explain: 'Với 4 cột, index 10 có 2 hàng đầy trước nó (10 // 4) và nằm ở cột 10 % 4 = 2.',
    },
    'bs-overflow-b': {
      question: 'Python có cần mẹo `lo + (hi - lo) // 2` không?',
      options: ['Không: số nguyên Python lớn lên khi cần và không bao giờ overflow', 'Có, luôn luôn', 'Chỉ trên Windows', 'Chỉ với số âm'],
      explain: 'Số nguyên Python có độ chính xác tùy ý. Mẹo này quan trọng trong Java, C, C++ và Go với số nguyên kích thước cố định.',
    },
    'bs-signal-b': {
      question: 'Time Based Key-Value Store: `get(key, t)` trả về giá trị được đặt ở timestamp muộn nhất ≤ t. Làm sao tìm nhanh?',
      options: ['Binary search trên list timestamp đã sắp xếp của key: `bisect_right(times, t) - 1`', 'Quét mọi timestamp từ đầu', 'Sắp xếp các timestamp ở mỗi lần get', 'Dùng một set các timestamp'],
      explain: 'Timestamp đến theo thứ tự tăng dần, nên list của mỗi key vốn đã sắp xếp: O(log n) cho mỗi `get`.',
    },
  },
  code: {
    'first-bad-version': {
      title: 'First Bad Version',
      prompt: 'Các phiên bản `1 … n`; khi một phiên bản hỏng, mọi phiên bản sau nó cũng hỏng. `is_bad(v)` cho biết phiên bản `v` có hỏng không. Trả về phiên bản hỏng đầu tiên, gọi `is_bad` càng ít lần càng tốt (O(log n)).',
      hint: 'Lower bound trên `[1, n]`: nếu `is_bad(mid)` thì `hi = mid`, ngược lại `lo = mid + 1`.',
    },
    'int-sqrt': {
      title: 'Sqrt(x)',
      prompt: 'Trả về căn bậc hai của `x` (x ≥ 0) **làm tròn xuống**, không dùng `**`, `math` hay bất kỳ hàm lũy thừa có sẵn nào. O(log x).',
      hint: 'Tìm `m` **cuối cùng** có `m * m <= x`. Tìm trong `[0, x]`; khi `mid * mid <= x`, nhớ nó lại và đi sang phải.',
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
    'bs-bugs-explain': {
      question: '“Binary search rất dễ viết sai.” Người ta hay mắc những lỗi nào, và bạn tránh chúng thế nào?',
      points: [
        'Vòng lặp vô hạn: lo = mid (hoặc hi = mid với <=) khiến khoảng ngừng thu hẹp',
        'Lệch một: điểm bắt đầu của hi sai (len - 1 so với len) hoặc < so với <=; chọn một template và giữ nó',
        'Overflow của lo + hi trong Java/C (không có trong Python)',
        'Dùng nó trên dữ liệu chưa sắp xếp / không đơn điệu',
        'Test edge case: rỗng, một phần tử, target nhỏ hơn và lớn hơn mọi thứ, phần tử trùng',
      ],
      answer: 'Lỗi phổ biến nhất là vòng lặp vô hạn: một phía được đặt thành `mid` thay vì `mid + 1` hoặc `mid - 1`, nên khi khoảng còn hai phần tử nó không bao giờ thu hẹp. Lỗi thứ hai là lệch một: trộn `while lo <= hi` với `hi = mid`, hoặc cho `hi` bắt đầu ở `len(nums) - 1` khi đáp án có thể là `len(nums)`. Tôi tránh cả hai bằng hai template cố định (khoảng đóng `[lo, hi]` với `<=` và `±1` để tìm một giá trị chính xác, và khoảng nửa mở `[lo, hi)` với `<` và `hi = mid` cho “vị trí đầu tiên phù hợp”) và bằng cách nói invariant: đáp án luôn nằm trong khoảng. Trong Java hoặc C, `lo + hi` có thể overflow, nên họ viết `lo + (hi - lo) / 2`; Python không có vấn đề đó. Cuối cùng, tôi kiểm tra dữ liệu có thật sự đã sắp xếp hoặc đơn điệu không, và tôi test list rỗng, một phần tử, target nhỏ hơn và lớn hơn mọi thứ, và phần tử trùng.',
    },
  },
  primers: {
    'bs-steps': 'Mỗi bước bỏ đi **một nửa**. Nên câu hỏi là: bạn chia đôi n được bao nhiêu lần cho tới khi còn một phần tử?\n\nCon số hữu ích: 2¹⁰ khoảng một nghìn. Nên một nghìn phần tử cần khoảng mười lần chia đôi. Giờ hãy hỏi số lần đó thay đổi thế nào khi list lớn gấp một nghìn lần: gấp một nghìn lần số lần chia đôi, hay chỉ thêm vài lần?',
    'bs-trace': 'Ghi một dòng cho mỗi vòng: `lo`, `hi`, `mid`, giá trị ở `mid`. `//` làm tròn xuống.\n\n```python\nnums = [1, 3, 5, 7, 9]\nlo, hi = 0, 4\nmid = (lo + hi) // 2\nprint(mid, nums[mid])   # 2 5\nlo = mid + 1\nprint((lo + hi) // 2)   # 3\n```\n\nVòng lặp chạy khi khoảng chưa rỗng (`lo <= hi`). Nếu giá trị không tồn tại, cứ tiếp tục tới khi khoảng **rỗng** và ghi lại `lo` dừng ở đâu.',
    'bs-sorted': 'Bạn tra một từ trong cuốn từ điển giấy: mở ở giữa và bỏ đi một nửa **mà không nhìn vào nó**. Điều gì phải đúng về các trang để việc đó được phép?\n\nGiờ hãy xáo trộn các trang. Làm theo thuật toán bằng tay: nó không biết các trang đã bị xáo trộn, nên nó làm y hệt như cũ.',
    'bs-plusone': 'Một vòng lặp chỉ kết thúc nếu **mỗi vòng làm khoảng nhỏ đi**. Kiểm tra trường hợp nguy hiểm nhỏ nhất: hai phần tử cạnh nhau, như `lo = 7`, `hi = 8`.\n\n```python\nprint((7 + 8) // 2)   # 7\n```\n\nĐiểm giữa làm tròn xuống về phía bên trái. Giờ áp dụng từng cách cập nhật `lo` có thể và xem khoảng có thật sự nhỏ hơn trước không.',
    'lower-bound': '`bisect_left(a, x)` trả lời: `x` phải đặt ở index nào để mọi thứ trước nó đều **nhỏ hơn**? `bisect_right` đặt **sau** mọi giá trị bằng nhau.\n\n```python\nfrom bisect import bisect_left, bisect_right\nb = [10, 20, 20, 40]\nprint(bisect_left(b, 20), bisect_right(b, 20))   # 1 3\nprint(bisect_left(b, 30))                        # 3\n```\n\nDòng output thứ hai cho thấy giá trị không cần phải tồn tại. Hai vị trí của cùng một giá trị cho bạn biết gì về các phần tử nằm giữa chúng?',
    'lower-hi': 'Trong template này khoảng `[lo, hi]` luôn chứa **mọi đáp án có thể**. Hai phép kiểm tra suy ra từ đó:\n\n1. Liệt kê mọi đáp án có thể cho một list 4 phần tử. Kể cả trường hợp không có gì trong list phù hợp.\n2. Khi phép kiểm tra ở `mid` thành công, `mid` có còn là đáp án có thể không? Đừng bao giờ bỏ đi thứ có thể là kết quả.',
    'answer-monotonic': 'Đôi khi bạn không tìm trong một list mà trong **các đáp án có thể**. Ghi cho mỗi ứng viên “nó có được không?”:\n\n`không không không không có có có`\n\nNếu các câu trả lời chỉ đổi một lần, bạn tìm được ranh giới bằng cách chia đôi. Hãy nghĩ vì sao điều đó đúng với bài toán. Với khoảng, hãy hỏi hai câu: ứng viên nhỏ nhất còn có nghĩa là gì, và từ ứng viên nào trở đi thì lớn hơn **không giúp gì thêm**?',
    'koko-cost': 'Chi phí = số ứng viên bạn thử × chi phí của một lần kiểm tra. Chia đôi một khoảng kích thước R thử khoảng log R ứng viên. Một lần kiểm tra phải xem những gì?\n\nSố giờ cho một đống được làm tròn **lên**. Mẹo này làm tròn lên bằng số nguyên:\n\n```python\nprint((7 + 3 - 1) // 3)   # 3\nprint((6 + 3 - 1) // 3)   # 2\n```\n\n7 quả chuối ở tốc độ 3 cần 3 giờ, 6 quả cần đúng 2 giờ.',
    'rotated-min': 'Một mảng đã sắp xếp bị xoay đi lên, **tụt một lần**, rồi đi lên lại: `[6, 8, 1, 3]`. Giá trị nhỏ nhất đứng ngay sau điểm tụt.\n\nTrong một đoạn đã sắp xếp bình thường, giá trị càng về bên phải càng lớn. Nên hãy so điểm giữa với **đầu bên phải**: nếu quy tắc đó bị phá, điểm tụt phải ở đâu? Nếu không bị phá, chính điểm giữa có thể là nhỏ nhất không?',
    'matrix-index': 'Đọc ma trận như đọc sách: hết hàng này tới hàng khác. Với số cột cố định, `divmod` đổi một vị trí thành hàng và cột, cả hai đếm từ 0:\n\n```python\nprint(divmod(5, 3))   # (1, 2)\nprint(divmod(6, 3))   # (2, 0)\n```\n\nVới 3 cột, vị trí 5 là hàng 1, cột 2. Nhớ chia cho số **cột**, không phải số hàng.',
    'bs-overflow': 'Trong nhiều ngôn ngữ một số nguyên có kích thước cố định, giống đồng hồ đo km của xe có số chữ số cố định. Một số 32-bit kết thúc ở khoảng hơn 2,1 tỷ một chút. Hai số có thể mỗi số đều vừa trong khi **tổng** của chúng thì không.\n\nCác ngôn ngữ khác đơn giản dùng thêm bộ nhớ khi một số lớn lên. Python thuộc loại nào?\n\n```python\nprint(2 ** 40)   # 1099511627776\n```',
    'bs-signal': 'Hai dấu hiệu của binary search:\n\n- dữ liệu **đã sắp xếp sẵn** (thường theo thời gian, vì mục mới đến sau)\n- bạn muốn **giá trị nhỏ nhất (hoặc lớn nhất) vẫn được**, và “được” chỉ đổi một lần\n\nVới “mục muộn nhất không sau t”, hãy nghĩ tới một cuốn nhật ký: tìm chỗ t sẽ được ghi, rồi xem mục ngay trước nó.',
    'first-bad-version': 'Ghi các phiên bản thành một hàng: `tốt tốt tốt hỏng hỏng`. Bạn tìm chỗ **đầu tiên** câu trả lời thành “hỏng”. Đó là lower bound, với một câu hỏi thay cho một phép so sánh.\n\nVới mỗi kết quả, quyết định phiên bản nào còn khả năng: một phiên bản hỏng có thể chính là cái đầu tiên; một phiên bản tốt thì chắc chắn không. Khi chỉ còn một ứng viên, bạn đã xong.',
    'int-sqrt': 'Bạn tìm số nguyên **lớn nhất** có bình phương không quá lớn. “m · m ≤ x” đúng với m nhỏ và sai từ một điểm nào đó trở đi, nên nó đổi một lần.\n\nKhi một ứng viên được, nhớ nó lại và thử các số lớn hơn; khi không được, đi nhỏ lại. Thử bằng tay với 0, 1 và 8 (kết quả cho 8 là 2, vì 3 · 3 đã là 9).',
    'bs-answer-explain': 'Sắp xếp câu trả lời thành bốn câu hỏi: **Mình đang tìm gì?** **Giữa hai giá trị nào, và vì sao đúng hai giá trị đó?** **Mình kiểm tra một ứng viên thế nào?** **Vì sao mình được bỏ đi một nửa?**\n\nKết thúc bằng chi phí: bao nhiêu ứng viên, nhân chi phí của một lần kiểm tra. Nói từ mô tả “đã được thì vẫn được mãi”.',
    'bs-bugs-explain': 'Gom các lỗi theo dòng code chúng nằm: **điểm bắt đầu** của khoảng, **điều kiện vòng lặp**, **điểm giữa**, **các cập nhật**. Và một lỗi không hề nằm trong code: điều bạn giả định về dữ liệu.\n\nRồi cho thấy cách bạn tự bảo vệ: một template bạn nắm chắc, và một danh sách ngắn các input nhỏ bạn luôn thử.',
  },
}
