import type { TestVi } from '../types'

export const DSA_ARRAYS_HASHING_TEST_VI: TestVi = {
  choice: {
    'tuple-key': {
      question: 'Trong Group Anagrams với key đếm chữ, vì sao ta viết `tuple(counts)` mà không dùng list `counts` làm key?',
      options: ['List không hashable, nên không thể làm key của dict', 'Tạo tuple nhanh hơn', 'List sẽ tự sắp xếp', 'Tuple tốn ít bộ nhớ hơn, nhưng list cũng dùng được'],
      explain: 'Key của dict phải [[hashable]]. Một tuple các số nguyên là hashable; list thì không. Đây là lý do gần như mọi lời giải “gom nhóm theo hình dạng” đều đổi key thành tuple hoặc chuỗi.',
    },
    'group-cost': {
      question: 'Group Anagrams với key `"".join(sorted(word))`: n từ, mỗi từ tối đa k chữ cái. Thời gian là bao nhiêu?',
      options: ['O(n · k log k)', 'O(n log n)', 'O(n · k)', 'O(n² · k)'],
      explain: 'Mỗi từ được sắp xếp một lần: O(k log k). Có n từ. Với key 26 số đếm thì thành O(n · k).',
    },
    'one-zero': {
      question: '`nums` có đúng một số `0`. Trong Product of Array Except Self, đáp án nào khác 0?',
      options: ['Chỉ đáp án ở index của số 0', 'Mọi đáp án trừ đáp án ở số 0', 'Mọi đáp án đều bằng 0', 'Mọi đáp án đều khác 0'],
      explain: 'Mọi tích **có chứa** số 0 đều bằng 0. Chỉ vị trí của số 0 là bỏ qua nó. Đây là một lý do ý tưởng đơn giản “tổng tích ÷ nums[i]” bị hỏng (không chia được cho 0).',
    },
    'consecutive-start': {
      question: 'Trong Longest Consecutive Sequence, vì sao ta chỉ bắt đầu đếm ở `x` khi `x - 1` không có trong set?',
      options: ['Để mỗi dãy được đếm một lần từ số đầu tiên của nó, giữ tổng công việc là O(n)', 'Để bỏ qua số âm', 'Vì set đã được sắp xếp', 'Để tìm dãy ngắn nhất trước'],
      explain: 'Nếu bắt đầu đếm từ mọi số, một dãy dài L sẽ bị đi L lần: O(n²). Chỉ bắt đầu ở số đầu tiên của mỗi dãy nghĩa là mỗi số được `while` bên trong thăm tối đa một lần.',
    },
    'length-prefix': {
      question: 'Với mã hóa tiền tố độ dài (`"4#lint"`), vì sao một dấu `#` bên trong từ không gây vấn đề?',
      options: ['Bên giải mã đọc độ dài trước, rồi lấy đúng chừng ấy ký tự, không tìm `#` bên trong chúng', 'Vì `#` bị xóa trước khi mã hóa', 'Vì ta escape `#` thành `##`', 'Có vấn đề: từ không được chứa `#`'],
      explain: 'Bên giải mã chỉ tìm `#` ngay sau một con số. Sau đó nó chép một số lượng ký tự cố định, bất kể chúng là gì. Đây là cách nhiều giao thức thật đóng khung message của chúng (ví dụ HTTP có header `Content-Length`).',
    },
    'box-index': {
      question: 'Trong Valid Sudoku, ô 3×3 nào chứa ô ở hàng 4, cột 7 (đánh index từ 0)?',
      options: ['(1, 2)', '(2, 1)', '(1, 1)', '(4, 7)'],
      explain: 'Ô là `(r // 3, c // 3)` = `(4 // 3, 7 // 3)` = `(1, 2)`: hàng ô ở giữa, cột ô bên phải.',
    },
    'bucket-size': {
      question: 'Trong bucket sort cho Top K Frequent, vì sao ta tạo `len(nums) + 1` xô?',
      options: ['Một số đếm có thể là bất kỳ giá trị nào từ 0 tới n, nên ta cần các index 0…n', 'Để chừa chỗ cho số âm', 'Vì list Python bắt đầu từ 1', 'Thêm một xô cho các giá trị không có số đếm'],
      explain: 'Số đếm lớn nhất có thể là n (mọi giá trị bằng nhau). Index n phải tồn tại, nên list cần n + 1 chỗ.',
    },
    'two-sum-sort': {
      question: 'Vì sao “sắp xếp, rồi two pointers” không phải đáp án chuẩn cho Two Sum (trả về index)?',
      options: ['Sắp xếp làm mất index gốc (trừ khi bạn lưu lại) và tốn O(n log n); hash map là O(n)', 'Two pointers không dùng được trên mảng đã sắp xếp', 'Sắp xếp tốn O(n²) thời gian', 'Hash map tốn ít bộ nhớ hơn'],
      explain: 'Two pointers cần dữ liệu đã sắp xếp. Sắp xếp đổi vị trí, nên bạn phải giữ các cặp `(value, index)`, và nó là O(n log n). Hash map là O(n) nhưng tốn O(n) bộ nhớ. Khi input **đã sắp xếp sẵn** (Two Sum II), two pointers thắng: O(n) thời gian và O(1) bộ nhớ.',
    },
    'group-count': {
      options: ['2', '3', '1', "[['ab', 'ba'], ['c']]"],
      explain: '`"ab"` và `"ba"` có cùng các chữ cái đã sắp xếp, nên dùng chung một key. `"c"` có key riêng. Vậy là 2 nhóm.',
    },
    'prefix-left': {
      options: ['[1, 2, 6]', '[2, 6, 24]', '[1, 2, 8]', '[2, 3, 4]'],
      explain: 'Tích bên trái ở `i` dùng mọi thứ **trước** `i`, nên nó bắt đầu từ 1 (tích rỗng). Rồi 2, rồi 2 × 3 = 6.',
    },
    'dup-no-memory': {
      question: 'Contains Duplicate với O(1) bộ nhớ thêm: thời gian tốt nhất là bao nhiêu?',
      options: ['O(n log n): sắp xếp tại chỗ, rồi so các phần tử kề nhau', 'O(n): dùng một set', 'O(n²): đó là cách duy nhất', 'O(log n)'],
      explain: 'Set cho O(n) thời gian nhưng O(n) bộ nhớ. Sắp xếp tại chỗ cho O(n log n) thời gian và O(1) bộ nhớ thêm. Biết cả hai và [[trade-off]] giữa chúng.',
    },
    'hash-worst': {
      question: 'Khi nào một lần tra cứu hash map có thể thành O(n)?',
      options: ['Khi nhiều key va chạm vào cùng một ô (hàm hash tồi, hoặc key do kẻ tấn công chọn)', 'Khi key là chuỗi', 'Khi map có hơn 1.000 key', 'Khi bạn dùng `get` thay vì `[]`'],
      explain: 'Với [[collision|va chạm]], một lần tra cứu phải kiểm tra nhiều mục. Hệ thống thật chống kẻ tấn công bằng hash seed ngẫu nhiên: Python ngẫu nhiên hóa hash của chuỗi vì lý do này.',
    },
    'tuple-key-b': {
      options: ['ok', 'KeyError', 'TypeError', 'None'],
      explain: '`tuple([0] * 3)` bằng `(0, 0, 0)` và có cùng hash, nên lần tra cứu tìm thấy nó. Các tuple bằng nhau là cùng một key: đó là điều làm key đếm hoạt động.',
    },
    'group-cost-b': {
      question: 'Group Anagrams với key 26 số đếm: n từ, mỗi từ tối đa k chữ cái. Thời gian là bao nhiêu?',
      options: ['O(n · k)', 'O(n · k log k)', 'O(n log n)', 'O(n²)'],
      explain: 'Đếm một từ là O(k) và tạo một tuple 26 phần tử là O(26) = O(1). Không cần sắp xếp.',
    },
    'one-zero-b': {
      question: '`nums` chứa **hai** số 0. Trong Product of Array Except Self, đáp án là gì?',
      options: ['Toàn số 0', 'Bằng 0 ở mọi chỗ trừ hai vị trí số 0', 'Chỉ bằng 0 ở hai vị trí số 0', 'Không tính được'],
      explain: 'Mọi tích “mọi thứ trừ i” vẫn chứa ít nhất một số 0. Cách prefix/suffix cho kết quả đúng mà không cần xử lý riêng.',
    },
    'consecutive-start-b': {
      question: 'Với `nums = [100, 4, 200, 1, 3, 2]`, lời giải O(n) bắt đầu đếm một dãy ở những số nào?',
      options: ['100, 200 và 1', 'Mọi số', 'Chỉ 1', '1, 2, 3 và 4'],
      explain: 'Một số chỉ bắt đầu dãy khi `x - 1` không có. 4, 3 và 2 có hàng xóm bên trái trong set, nên bị bỏ qua.',
    },
    'length-prefix-b': {
      options: ['3#a#b0#2#12', '3#a#b#0#2#12', 'a#b##12', '3a#b02 12'],
      explain: 'Mỗi từ thành `len#word`, kể cả từ rỗng (`0#`). Bên giải mã không bao giờ tìm bên trong một từ, nên `#` và chữ số trong từ đều an toàn.',
    },
    'box-index-b': {
      question: 'Valid Sudoku có thể đánh số các ô là `(r // 3) * 3 + c // 3`. Ô hàng 7, cột 2 thuộc ô số mấy?',
      options: ['6', '2', '7', '8'],
      explain: '`7 // 3 = 2` → `2 * 3 = 6`, và `2 // 3 = 0`. Vậy ô 6: dưới cùng bên trái.',
    },
    'bucket-size-b': {
      options: ['[[], [7], [], [5], []]', '[[], [7], [5], [], []]', '[[5], [7]]', '[[], [5], [], [7], []]'],
      explain: '5 xuất hiện 3 lần và vào xô 3; 7 xuất hiện một lần và vào xô 1. Có n + 1 = 5 xô.',
    },
    'two-sum-sort-b': {
      question: 'Trong Two Sum một lượt, vì sao dict ánh xạ **value → index** chứ không phải index → value?',
      options: ['Ta tìm theo giá trị (`target - x`) và cần lấy lại index của nó: tra dict theo key là O(1)', 'Index không thể làm key của dict', 'Các giá trị luôn khác nhau', 'Nó tốn ít bộ nhớ hơn'],
      explain: 'Chọn key của dict theo thứ bạn **tra cứu**. Ở đây bạn hỏi “mình đã thấy số `target - x` chưa?”, nên con số là key và index là câu trả lời.',
    },
    'group-count-b': {
      options: ['[1, 3]', '[3, 1]', '[4]', '[1, 1, 1, 1]'],
      explain: '"listen", "silent" và "enlist" có chung key đã sắp xếp; "google" đứng một mình. Sắp xếp kích thước các nhóm cho ra `[1, 3]`.',
    },
    'prefix-left-b': {
      options: ['[12, 4, 1]', '[1, 4, 12]', '[24, 12, 4]', '[12, 4, 4]'],
      explain: 'Đi từ bên phải, mỗi ô nhận tích mọi thứ ở **bên phải** nó: 3 × 4 = 12, rồi 4, rồi tích rỗng 1.',
    },
    'dup-no-memory-b': {
      question: 'Contains Duplicate, nhưng input **đã sắp xếp sẵn**. Cách tốt nhất là gì?',
      options: ['So mỗi số với số trước nó: O(n) thời gian, O(1) bộ nhớ', 'Cho mọi thứ vào một set: O(n) bộ nhớ', 'Sắp xếp lại trước', 'Kiểm tra mọi cặp: O(n²)'],
      explain: 'Trong list đã sắp xếp, các giá trị bằng nhau nằm cạnh nhau, nên một lượt là đủ và không cần bộ nhớ thêm.',
    },
    'hash-worst-b': {
      question: 'Thời gian trung bình và trường hợp xấu nhất của `x in some_set` là bao nhiêu?',
      options: ['O(1) trung bình, O(n) xấu nhất', 'Luôn O(1)', 'O(log n) trung bình', 'O(n) trung bình'],
      explain: 'Trường hợp xấu nhất xảy ra khi có nhiều [[collision|va chạm]]. Trong phỏng vấn, hãy nói “O(1) trung bình”.',
    },
  },
  code: {
    'subarray-sum-k': {
      title: 'Subarray Sum Equals K',
      prompt: 'Đếm số [[subarray]] (đoạn liên tục) có tổng đúng bằng `k` (LeetCode 560). Các số có thể âm, nên sliding window không dùng được. Kết hợp [[prefix sum]] với hash map: O(n).',
      hint: 'Một subarray `(i, j]` có tổng k khi `prefix[j] - prefix[i] == k`. Đi một lượt, giữ `counts[prefix]`, và ở mỗi bước cộng thêm `counts[running - k]`. Bắt đầu với `counts = {0: 1}`.',
    },
    'nearby-duplicate': {
      title: 'Contains Duplicate II',
      prompt: 'Trả về `True` nếu có hai giá trị bằng nhau cách nhau tối đa `k` vị trí: `i != j`, `nums[i] == nums[j]` và `abs(i - j) <= k` (LeetCode 219). Một lượt, O(n).',
      hint: 'Giữ index **cuối cùng** của mỗi giá trị trong một dict. Khi gặp lại một giá trị, kiểm tra khoảng cách.',
    },
  },
  explain: {
    'consecutive-proof': {
      question: 'Giải thích lời giải Longest Consecutive Sequence của bạn, và chứng minh nó là O(n) dù có vòng `while` bên trong vòng `for`.',
      points: [
        'Cho mọi số vào một set để tra cứu O(1) (sắp xếp sẽ là O(n log n))',
        'Chỉ bắt đầu ở x khi x − 1 không có trong set (x là đầu một dãy)',
        'Từ điểm bắt đầu, đi x + 1, x + 2, … khi chúng còn trong set',
        'Mỗi số được vòng trong đi qua tối đa một lần, vì chỉ có một điểm bắt đầu tới được nó',
        'Tổng công việc: n (vòng ngoài) + n (mọi bước vòng trong cộng lại) = O(n); bộ nhớ O(n)',
      ],
      answer: 'Tôi cho mọi số vào một set để kiểm tra “số này có không?” trong O(1). Rồi với mỗi số x, tôi chỉ bắt đầu đếm nếu x − 1 không có trong set, nghĩa là x là số đầu tiên của một dãy. Từ đó tôi đi x + 1, x + 2, v.v. khi chúng còn trong set, và giữ độ dài lớn nhất. Trông như O(n²) vì có vòng lặp trong vòng lặp, nhưng mỗi số thuộc đúng một dãy, và chỉ số đầu tiên của dãy đó đi qua nó. Nên mọi bước vòng trong cộng lại tối đa là n. Vòng ngoài là n, nên tổng là O(n) thời gian, và set tốn O(n) bộ nhớ. Sắp xếp cũng được, nhưng sẽ là O(n log n).',
    },
    'encoding-design': {
      question: 'Thiết kế Encode/Decode cho một list chuỗi. Vì sao một ký tự phân cách đơn giản như `","` không dùng được? Mô tả hai thiết kế đúng khác nhau và trade-off của chúng.',
      points: [
        'Mọi ký tự phân cách đều có thể xuất hiện bên trong một chuỗi, nên split bị hỏng',
        'Tiền tố độ dài (`len#word`): bên giải mã đọc độ dài, rồi lấy đúng chừng ấy ký tự',
        'Escape: thay ký tự phân cách bên trong từ (ví dụ `#` → `##`) và dùng một `#` đơn để tách; phức tạp hơn và chậm hơn',
        'Header kích thước cố định (ví dụ 4 byte cho độ dài) là cách nhiều giao thức nhị phân dùng',
        'Edge case: list rỗng so với list có một chuỗi rỗng',
      ],
      answer: 'Ký tự phân cách đơn giản không dùng được vì các chuỗi có thể chứa bất kỳ ký tự nào, kể cả ký tự phân cách, nên `split` sẽ cắt một từ làm đôi. Một thiết kế đúng là tiền tố độ dài: với mỗi từ tôi ghi độ dài, một `#`, rồi từ đó, như `4#lint`. Bên giải mã đọc các chữ số tới `#`, đổi thành số, rồi chép đúng chừng ấy ký tự mà không nhìn vào bên trong. Nó đơn giản và O(n). Thiết kế thứ hai là escape: nhân đôi mọi `#` bên trong từ và dùng một `#` đơn giữa các từ; nó chạy được, nhưng mã hóa và giải mã phức tạp hơn. Giao thức nhị phân thường dùng header kích thước cố định, ví dụ 4 byte cho độ dài, để khỏi phải parse chữ số. Tôi cũng sẽ test các edge case: list rỗng và list có một chuỗi rỗng phải giải mã khác nhau; với tiền tố độ dài thì đúng vậy: `""` so với `"0#"`.',
    },
    'two-sum-ladder': {
      question: '“Tìm hai số có tổng bằng target.” Trình bày ba lời giải: brute force, hash map, sắp xếp + two pointers, kèm thời gian và bộ nhớ, và nói khi nào mỗi cách là lựa chọn tốt nhất.',
      points: [
        'Brute force: kiểm tra mọi cặp, O(n²) thời gian, O(1) bộ nhớ; ổn với input rất nhỏ và làm ý tưởng đầu tiên',
        'Hash map: với mỗi x tìm target − x trong dict các giá trị đã thấy, O(n) thời gian, O(n) bộ nhớ',
        'Sắp xếp + two pointers: O(n log n) thời gian, O(1) bộ nhớ thêm; mất index gốc trừ khi bạn giữ lại',
        'Nếu input đã sắp xếp sẵn, two pointers là O(n) thời gian và O(1) bộ nhớ: tốt nhất',
        'Nói trade-off ra trước khi code',
      ],
      answer: 'Đầu tiên là brute force: hai vòng lặp kiểm tra mọi cặp, O(n²) thời gian và O(1) bộ nhớ. Đây là điểm khởi đầu tốt và ổn với input rất nhỏ. Để nhanh hơn, tôi hỏi “mình đã thấy target − x chưa?” và giữ một dict value → index; một lượt là đủ, nên O(n) thời gian nhưng O(n) bộ nhớ. Nếu bộ nhớ quan trọng, tôi có thể sắp xếp và dùng two pointers, mỗi pointer ở một đầu: nếu tổng quá nhỏ, đẩy pointer trái sang phải; nếu quá lớn, đẩy pointer phải sang trái. Cách đó là O(n log n) vì phải sắp xếp và O(1) bộ nhớ thêm, nhưng sắp xếp làm mất index gốc, nên tôi cần giữ các cặp (value, index). Khi input đã sắp xếp sẵn, two pointers là tốt nhất: O(n) và O(1). Trong phỏng vấn tôi sẽ nói các trade-off này trước khi bắt đầu code bản hash map.',
    },
  },
  primers: {
    'tuple-key': 'Dict tìm một key bằng **hash** của nó: một con số Python tính từ giá trị của key khi bạn lưu nó. Nếu key có thể đổi sau đó, hash của nó cũng đổi, và dict sẽ tìm sai chỗ. Nên Python chỉ nhận key có giá trị không bao giờ đổi, gọi là [[hashable]]: `int`, `str`, và `tuple` (chứa các giá trị hashable). `list`, `dict` và `set` có thể đổi, nên không hashable.\n\n```python\ncounts = [1, 0, 2]\nkey = tuple(counts)        # a frozen copy of the list\nd = {key: "abc"}\nprint(d[(1, 0, 2)])        # abc\n```\n\nHai tuple bằng nhau có cùng hash, nên một tuple bạn tạo sau vẫn tìm được đúng mục đó.',
    'group-cost': 'Để tìm thời gian của một vòng lặp, hãy nhân: **(số lần chạy) × (chi phí một lần chạy)**.\n\nỞ đây vòng lặp chạy một lần cho mỗi từ. Bên trong, chi phí phụ thuộc cách bạn tạo key: sắp xếp k chữ cái tốn O(k log k); đếm k chữ cái vào 26 ô tốn O(k), mỗi chữ một bước, và tạo một tuple 26 số là chi phí cố định.\n\nVí dụ: 1.000 từ, mỗi từ 10 chữ cái, mỗi chữ một bước → khoảng 1.000 × 10 = 10.000 bước.',
    'one-zero': 'Quy tắc tích: nếu **bất kỳ** số nào trong một tích bằng 0, cả tích bằng 0.\n\n“Mọi thứ trừ i” bỏ ra đúng một số. Vậy với mỗi vị trí, hãy hỏi: *thứ mình nhân còn chứa số 0 không?* Thử bằng tay với một list nhỏ, ví dụ `[3, 0, 5]`:\n\n| trừ index | nhân | kết quả |\n| --- | --- | --- |\n| 0 | 0 × 5 | ? |\n| 1 | 3 × 5 | ? |\n| 2 | 3 × 0 | ? |\n\nVới hai số 0, mọi tích “trừ i” vẫn giữ ít nhất một số 0.',
    'consecutive-start': 'Một **dãy** là các số nối tiếp nhau, như 7, 8, 9. Mỗi dãy có đúng một số đầu tiên: số có hàng xóm bên trái `x - 1` vắng mặt.\n\n```python\nnums = {7, 8, 9, 20}\nstarts = [x for x in sorted(nums) if x - 1 not in nums]\nprint(starts)              # [7, 20]\n```\n\nNếu bắt đầu đếm từ mọi số, dãy 7, 8, 9 sẽ bị đi từ 7, lại từ 8 và lại từ 9: cùng một việc lặp lại. Chỉ bắt đầu ở các số đầu tiên nghĩa là mỗi số được đi một lần.',
    'length-prefix': 'Nối các chuỗi bằng một ký tự phân cách như `,` sẽ hỏng khi chính chuỗi chứa `,`: bên giải mã không biết một chuỗi kết thúc ở đâu.\n\n**Tiền tố độ dài** giải quyết điều đó: ghi chuỗi dài bao nhiêu, một dấu đánh dấu, rồi tới chuỗi. Bên giải mã đọc con số, rồi chép đúng chừng ấy ký tự **mà không nhìn vào chúng**:\n\n```python\ns = "5#a,b,c"\nn = int(s[:s.index("#")])\nstart = s.index("#") + 1\nprint(s[start:start + n])  # a,b,c\n```\n\nCác giao thức thật cũng làm vậy: header `Content-Length` của HTTP nói body có bao nhiêu byte.',
    'box-index': 'Một bàn Sudoku 9×9 có chín ô 3×3. Phép chia nguyên `//` đổi số hàng hoặc cột (0–8) thành hàng ô hoặc cột ô (0–2):\n\n```python\nfor r in [0, 2, 3, 5, 6, 8]:\n    print(r, "->", r // 3)\n# 0 -> 0\n# 2 -> 0\n# 3 -> 1\n# 5 -> 1\n# 6 -> 2\n# 8 -> 2\n```\n\nLàm một lần cho hàng và một lần cho cột. Để mỗi ô có một số duy nhất từ 0 tới 8, dùng `box_row * 3 + box_col`, giống đánh số ghế rạp phim theo từng hàng.',
    'bucket-size': 'Trong bucket sort cho số đếm, **số đếm chính là index**: một giá trị xuất hiện 3 lần vào `buckets[3]`. Nên list cần một index cho mọi số đếm có thể xảy ra.\n\nHãy hỏi: trong một list n số, số đếm nhỏ nhất và lớn nhất một giá trị có thể có là bao nhiêu? Và nhớ rằng list dài m có index 0 … m − 1:\n\n```python\nbuckets = [[] for _ in range(4)]\nprint(len(buckets), "buckets, last index", len(buckets) - 1)  # 4 buckets, last index 3\n```',
    'two-sum-sort': 'Có hai cách phổ biến để tìm một cặp: một **hash map** các số đã thấy (tra [[complement|phần bù]] `target - x` trong O(1)), hoặc **sắp xếp + two pointers** (mỗi pointer ở một đầu). So chúng theo thời gian, bộ nhớ thêm, và vị trí gốc có còn giữ được không. Sắp xếp làm các số di chuyển:\n\n```python\nnums = [3, 1, 2]\nprint(sorted(nums))        # [1, 2, 3]\nprint(nums.index(1))       # 1\n```\n\nSau khi sắp xếp, `1` ở index 0, nhưng câu hỏi cần index của nó trong input.\n\nDict trả lời nhanh một câu hỏi: *“cái gì được lưu cho key này?”* Nên hãy chọn làm key thứ bạn **tra cứu**, và lưu thứ bạn cần lấy lại.',
    'group-count': '`defaultdict(list)` tạo một list rỗng lần đầu bạn dùng một key mới, nên bạn `append` được ngay. Các từ có cùng key chuẩn rơi vào cùng một list. `len(g)` đếm các **key** (các nhóm), không phải các từ.\n\n```python\nfrom collections import defaultdict\ng = defaultdict(list)\nfor w in ["no", "on", "hi"]:\n    g["".join(sorted(w))].append(w)\nprint(dict(g))             # {\'no\': [\'no\', \'on\'], \'hi\': [\'hi\']}\nprint(len(g))              # 2\n```',
    'prefix-left': 'Một **tích chạy** đi qua list và nhân dần. Thứ tự của hai dòng quyết định bạn lưu gì. Viết `out.append(running)` **trước** `running *= x`, và mỗi ô nhận tích các số **trước** nó, nên ô đầu tiên nhận 1, “tích rỗng” (giống 0 là tổng rỗng).\n\n```python\nrunning, out = 1, []\nfor x in [5, 2]:\n    out.append(running)\n    running *= x\nprint(out, running)        # [1, 5] 10\n```\n\nĐi từ bên phải với cùng mẹo đó cho tích các số **sau** mỗi ô.',
    'dup-no-memory': 'Contains Duplicate có hai đáp án kinh điển:\n\n- Một **set** nhớ những gì bạn đã thấy: một lượt, O(n) thời gian, nhưng O(n) bộ nhớ thêm.\n- **Sắp xếp** đặt các giá trị bằng nhau cạnh nhau, nên bạn chỉ cần so các phần tử kề nhau. `list.sort()` làm tại chỗ. Sắp xếp tốn O(n log n), trừ khi dữ liệu đã sắp xếp sẵn.\n\n```python\nnums = [4, 1, 4, 2]\nnums.sort()\nprint(nums)                # [1, 2, 4, 4]\nprint(any(nums[i] == nums[i - 1] for i in range(1, len(nums))))  # True\n```',
    'hash-worst': 'Một hash table giống một bức tường hộp thư. **Hash** của một key là con số cho biết mở hộp nào, nên bạn đi thẳng tới đó thay vì kiểm tra mọi hộp: đó là O(1).\n\nĐôi khi hai key rơi vào cùng một hộp: một [[collision|va chạm]]. Khi đó hộp đó giữ nhiều key, và Python phải kiểm tra từng cái. Một va chạm thì rẻ. Giờ hãy tưởng tượng **mọi** key rơi vào cùng một hộp: một lần tra cứu cần bao nhiêu lần kiểm tra?\n\nĐó là lý do người phỏng vấn muốn nghe “O(1) **trung bình**”.',
    'subarray-sum-k': '[[prefix sum]] là tổng chạy tới mỗi vị trí. Tổng của bất kỳ [[subarray]] nào là **hiệu của hai prefix sum**:\n\n```python\nnums = [3, 4, 7, 2]\nprefix, running = [], 0\nfor x in nums:\n    running += x\n    prefix.append(running)\nprint(prefix)                 # [3, 7, 14, 16]\nprint(prefix[2] - prefix[0])  # 11\n```\n\n11 = 4 + 7: phần sau index 0, tới index 2. Nên câu hỏi “có subarray nào kết thúc ở đây có tổng k không?” trở thành “mình đã thấy prefix sum `running - k` trước đây chưa?”, một lần tra cứu mà dict làm trong O(1). Hãy đếm mỗi prefix sum đã xuất hiện bao nhiêu lần. (Còn subarray bắt đầu ở index 0 thì sao?)',
    'nearby-duplicate': 'Khi câu hỏi là “mình đã thấy giá trị này **gần đây** chưa?”, một set là không đủ: bạn cũng cần biết **ở đâu** bạn đã thấy nó. Một dict có thể ánh xạ value → index cuối cùng nó xuất hiện. Ghi đè mỗi lần: index mới nhất luôn gần nhất với thứ tiếp theo.\n\n```python\nlast = {}\nfor i, x in enumerate(["a", "b", "a"]):\n    last[x] = i\nprint(last)                # {\'a\': 2, \'b\': 1}\n```',
    'consecutive-proof': 'Để chứng minh vòng lặp trong vòng lặp là O(n), đừng nhân hai vòng lặp. **Đếm tổng công việc của vòng trong trên toàn bộ lần chạy**: một số có thể được `while` bên trong thăm bao nhiêu lần?\n\nNếu mỗi số được thăm bởi tối đa một điểm bắt đầu, mọi bước vòng trong cộng lại tối đa là n. Có bước ngoài làm nhiều việc, đa số không làm gì: tổng mới là thứ quan trọng. (Cách đếm này gọi là phân tích *aggregate* hay *amortized*.)\n\nMột câu trả lời tốt có bốn phần: cấu trúc dữ liệu và lý do, quy tắc chọn chỗ bắt đầu, lập luận đếm, rồi thời gian và bộ nhớ.',
    'encoding-design': 'Một câu trả lời thiết kế tốt nêu vấn đề trước, rồi so sánh các lựa chọn. Vấn đề: ký tự phân cách cũng có thể xuất hiện **bên trong** dữ liệu.\n\nCó hai nhóm cách sửa:\n\n- **Nói rõ độ dài** của mỗi phần, để bên đọc không bao giờ nhìn vào bên trong nó.\n- **Escape** ký tự đặc biệt bên trong dữ liệu, giống viết `\\"` cho dấu nháy bên trong một chuỗi trong code.\n\nVới mỗi thiết kế, nghĩ về độ đơn giản của bên giải mã, tốc độ, và edge case: list rỗng và list có một chuỗi rỗng phải được mã hóa khác nhau.',
    'two-sum-ladder': 'Người phỏng vấn thích một **bậc thang**: bắt đầu đơn giản, rồi cải thiện, và nói chi phí ở mỗi bước. Với các bài tìm cặp, các bước thường là: kiểm tra mọi cặp → nhớ những gì đã thấy trong hash map → sắp xếp và đi bằng two pointers.\n\nVới mỗi bước, nói thời gian, bộ nhớ thêm, và khi nào nó là lựa chọn tốt nhất: input lớn cỡ nào, bộ nhớ có eo hẹp không, input đã sắp xếp sẵn chưa? Nói [[trade-off]] ra trước khi code là một phần của câu trả lời.',
  },
}
