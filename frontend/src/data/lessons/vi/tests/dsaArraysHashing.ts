import type { TestVi } from '../types'

export const DSA_ARRAYS_HASHING_TEST_VI: TestVi = {
  choice: {
    'tuple-key': {
      question: 'Trong Group Anagrams với key đếm chữ, vì sao ta viết `tuple(counts)` mà không dùng list `counts` làm key?',
      options: ['List không hashable, nên không thể làm key của dict', 'Tạo tuple nhanh hơn', 'List sẽ tự sắp xếp', 'Tuple tốn ít bộ nhớ hơn, nhưng list cũng dùng được'],
      explain: 'Key của dict phải [[hashable]]. Một tuple các số nguyên là hashable; list thì không. Đây là lý do gần như mọi lời giải “gom nhóm theo hình dạng” đều đổi key thành tuple hoặc chuỗi.',
    },
    'one-zero': {
      question: '`nums` có đúng một số `0`. Trong Product of Array Except Self, đáp án nào khác 0?',
      options: ['Chỉ đáp án ở index của số 0', 'Mọi đáp án trừ đáp án ở số 0', 'Mọi đáp án đều bằng 0', 'Mọi đáp án đều khác 0'],
      explain: 'Mọi tích **có chứa** số 0 đều bằng 0. Chỉ vị trí của số 0 là bỏ qua nó. Đây là một lý do ý tưởng đơn giản “tổng tích ÷ nums[i]” bị hỏng (không chia được cho 0).',
    },
    'consecutive-start': {
      question: 'Trong Longest Consecutive Sequence, vì sao ta chỉ bắt đầu đếm ở `x` khi `x - 1` không có trong set?',
      options: ['Để mỗi dãy được đếm một lần từ số đầu tiên của nó, giữ tổng công việc là O(n)', 'Để bỏ qua số âm', 'Vì set giữ các số theo thứ tự tăng dần, nên `x - 1` luôn là phần tử đứng ngay trước `x`', 'Để tìm dãy ngắn nhất trước'],
      explain: 'Nếu bắt đầu đếm từ mọi số, một dãy dài L sẽ bị đi L lần: O(n²). Chỉ bắt đầu ở số đầu tiên của mỗi dãy nghĩa là mỗi số được `while` bên trong thăm tối đa một lần.',
    },
    'bucket-size': {
      question: 'Trong bucket sort cho Top K Frequent, vì sao ta tạo `len(nums) + 1` xô?',
      options: ['Một số đếm có thể là bất kỳ giá trị nào từ 0 tới n, nên ta cần các index 0…n', 'Để chừa chỗ cho số âm', 'Vì list Python bắt đầu từ 1', 'Thêm một xô cho các giá trị không có số đếm'],
      explain: 'Số đếm lớn nhất có thể là n (mọi giá trị bằng nhau). Index n phải tồn tại, nên list cần n + 1 chỗ.',
    },
    'two-sum-sort': {
      question: 'Vì sao “sắp xếp, rồi two pointers” không phải đáp án chuẩn cho Two Sum (trả về index)?',
      options: ['Sắp xếp làm mất index gốc và tốn O(n log n)', 'Two pointers chỉ chạy đúng khi mọi số đều dương', 'Sắp xếp tốn O(n²) thời gian, chậm hơn cả việc thử mọi cặp', 'Hash map tốn ít bộ nhớ hơn'],
      explain: 'Two pointers cần dữ liệu đã sắp xếp. Sắp xếp đổi vị trí, nên bạn phải giữ các cặp `(value, index)`, và nó là O(n log n). Hash map là O(n) nhưng tốn O(n) bộ nhớ. Khi input **đã sắp xếp sẵn** (Two Sum II), two pointers thắng: O(n) thời gian và O(1) bộ nhớ.',
    },
    'hash-worst': {
      question: 'Khi nào một lần tra cứu hash map có thể thành O(n)?',
      options: ['Khi nhiều key va chạm vào cùng một ô', 'Khi key là chuỗi', 'Khi map có hơn 1.000 key và phải sắp xếp lại từ đầu', 'Khi bạn dùng `get` thay vì `[]`'],
      explain: 'Với [[collision|va chạm]], một lần tra cứu phải kiểm tra nhiều mục. Hệ thống thật chống kẻ tấn công bằng hash seed ngẫu nhiên: Python ngẫu nhiên hóa hash của chuỗi vì lý do này.',
    },
    'tuple-key-b': {
      options: ['ok', 'KeyError', 'TypeError', 'None'],
      explain: '`tuple([0] * 3)` bằng `(0, 0, 0)` và có cùng hash, nên lần tra cứu tìm thấy nó. Các tuple bằng nhau là cùng một key: đó là điều làm key đếm hoạt động.',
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
    'bucket-size-b': {
      options: ['[[], [7], [], [5], []]', '[[], [7], [5], [], []]', '[[5], [7]]', '[[], [5], [], [7], []]'],
      explain: '5 xuất hiện 3 lần và vào xô 3; 7 xuất hiện một lần và vào xô 1. Có n + 1 = 5 xô.',
    },
    'two-sum-sort-b': {
      question: 'Trong Two Sum một lượt, vì sao dict ánh xạ **value → index** chứ không phải index → value?',
      options: ['Ta tìm theo giá trị và cần lấy lại index của nó', 'Index là số nguyên thường, mà số nguyên thì không làm key của dict được', 'Các giá trị luôn khác nhau', 'Nó tốn ít bộ nhớ hơn'],
      explain: 'Chọn key của dict theo thứ bạn **tra cứu**. Ở đây bạn hỏi “mình đã thấy số `target - x` chưa?”, nên con số là key và index là câu trả lời.',
    },
    'hash-worst-b': {
      question: 'Thời gian trung bình và trường hợp xấu nhất của `x in some_set` là bao nhiêu?',
      options: ['O(1) trung bình, O(n) xấu nhất', 'Luôn O(1)', 'O(log n) trung bình, O(n log n) trường hợp xấu nhất', 'O(n) trung bình, O(n) trường hợp xấu nhất'],
      explain: 'Trường hợp xấu nhất xảy ra khi có nhiều [[collision|va chạm]]. Trong phỏng vấn, hãy nói “O(1) trung bình”.',
    },
  },
  code: {
    'subarray-sum-k': {
      title: 'Subarray Sum Equals K',
      prompt: 'Đếm số [[subarray]] (đoạn liên tục) có tổng đúng bằng `k` (LeetCode 560). Các số có thể âm, nên sliding window không dùng được. Kết hợp [[prefix sum]] với hash map: O(n).',
      hint: 'Một subarray `(i, j]` có tổng k khi `prefix[j] - prefix[i] == k`. Đi một lượt, giữ `counts[prefix]`, và ở mỗi bước cộng thêm `counts[running - k]`. Bắt đầu với `counts = {0: 1}`.',
    },
  },
  explain: {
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
    'tuple-key': [
      'Key của dict không bao giờ được thay đổi, nên Python chỉ nhận giá trị **hashable** (không đổi được) làm key. List thay đổi được; tuple thì không:',
      '',
      '```python',
      'print(hash((1, 2)) == hash((1, 2)))  # True',
      '```',
    ].join('\n'),
    'one-zero': 'Đáp án ở index i nhân **mọi số khác**. Tích nào có chứa `0` thì bằng `0`. Vậy với mỗi index, hỏi: tích của các số còn lại có còn chứa số 0 nào không?',
    'consecutive-start': 'Một dãy như `1, 2, 3, 4` chỉ nên được đếm **một lần**, từ số đầu tiên của nó. Làm sao biết bằng một set, trong O(1), rằng `x` là số đầu tiên của dãy?',
    'bucket-size': [
      'Xô `c` giữ các giá trị xuất hiện đúng `c` lần. Số đếm lớn nhất có thể trong một list n phần tử là bao nhiêu, và xô đó cần index nào?',
      '',
      '```python',
      'print(len([0] * 4), list(range(4))[-1])  # 4 3',
      '```',
    ].join('\n'),
    'two-sum-sort': 'Two Sum trả về **index**. Một dict cho bạn hỏi “mình đã thấy `target - x` chưa, và ở đâu?” trong O(1). Sắp xếp đưa mọi số rời khỏi index gốc của nó. Key tra cứu phải là gì, và nó nên trả lại gì?',
    'hash-worst': 'Hash map biến một key thành số thứ tự của một xô. Thường mỗi xô giữ một hai phần tử, nên tra cứu là O(1) **trung bình**. Chuyện gì xảy ra với việc tra cứu nếu nhiều key rơi vào cùng một xô?',
    'subarray-sum-k': [
      'Một [[prefix sum]] là tổng cộng dồn. Tổng của một [[subarray]] là **hiệu của hai prefix sum**:',
      '',
      '```python',
      'prefix = [3, 7, 14, 16]       # running totals of [3, 4, 7, 2]',
      'print(prefix[2] - prefix[0])  # 11',
      '```',
      '',
      'Nên “một subarray kết thúc ở đây có tổng k” nghĩa là “mình đã thấy prefix sum `running - k` trước đó”: một lần tra dict, có đếm số lần.',
    ].join('\n'),
    'two-sum-ladder': 'Đưa ra ba bước, mỗi bước kèm thời gian và bộ nhớ: brute force trên mọi cặp, một lượt với dict giá trị → index, và sắp xếp + two pointers (khi bộ nhớ quan trọng). Nói mỗi cách đánh đổi điều gì.',
  },
}
