import type { TestVi } from '../types'

export const DSA_SLIDING_WINDOW_TEST_VI: TestVi = {
  choice: {
    'sw-cost': {
      question: 'Vì sao sliding window là O(n), dù có vòng `while` bên trong vòng `for`?',
      options: ['Mỗi index vào cửa sổ một lần và rời đi tối đa một lần', 'Vòng while chỉ chạy đúng một lần cho cả hàm, ở ký tự cuối cùng của chuỗi', 'Thật ra là O(n²), nhưng vòng lặp trong quá ngắn nên ta bỏ qua nó', 'Vì dùng set thì vòng lặp trong không tốn gì'],
      explain: 'Đếm số lần di chuyển của mỗi pointer trên toàn bộ lần chạy, không phải từng bước. Lập luận “amortized” này là thứ người phỏng vấn muốn nghe.',
    },
    'sw-not': {
      question: 'Đếm các subarray có tổng đúng bằng k, khi các số có thể **âm**. Sliding window có dùng được không?',
      options: ['Không: tổng có thể tăng hoặc giảm, nên dùng prefix sum + hash map', 'Có: thu hẹp từ bên trái mỗi khi tổng lớn hơn k, giống hệt như mọi bài khác', 'Có, nhưng chỉ khi mọi cửa sổ đều có cùng kích thước cố định như cửa sổ đầu tiên', 'Không, bạn cần một heap'],
      explain: 'Sliding window cần một quy tắc chỉ tệ đi khi cửa sổ lớn lên. Số âm phá vỡ điều đó. Prefix sum + dict (Week 1) giải nó trong O(n).',
    },
    'replace-valid': {
      question: 'Character Replacement với k = 1. Cửa sổ "AABA" có hợp lệ không?',
      options: ['Có: độ dài 4 − số đếm phổ biến nhất 3 = 1 lần đổi, và 1 ≤ k', 'Không: nó có hai chữ cái khác nhau, mà cửa sổ chỉ được chứa đúng một loại chữ', 'Không: 4 > k', 'Có, mọi cửa sổ đều hợp lệ'],
      explain: 'Quy tắc: độ dài cửa sổ − số lần xuất hiện của chữ phổ biến nhất ≤ k. Đó chính là các chữ bạn sẽ đổi.',
    },
    'minwin-shrink': {
      question: 'Minimum Window Substring: khi nào bạn di chuyển `l`?',
      options: ['Khi cửa sổ chứa đủ mọi thứ trong t, và chừng nào vẫn còn đủ', 'Sau mỗi ký tự mới, để cửa sổ luôn giữ nguyên độ dài đúng bằng độ dài của t', 'Chỉ ở cuối chuỗi', 'Khi ký tự mới đã có sẵn trong cửa sổ, để không chữ cái nào xuất hiện tới hai lần'],
      explain: 'Mở rộng tới khi hợp lệ, rồi thu hẹp khi còn hợp lệ. Mỗi bước thu hẹp thử một đáp án ngắn hơn.',
    },
    'deque-pop': {
      question: 'Deque giữ các giá trị `[9, 5, 3]` (từ đầu tới cuối) và 7 đến. Deque trông thế nào sau khi thêm nó?',
      options: ['[9, 7]', '[9, 5, 3, 7]', '[7]', '[9, 7, 5, 3]'],
      explain: '5 và 3 nhỏ hơn và cũ hơn 7, nên chúng không bao giờ là lớn nhất được nữa: pop chúng ra từ cuối. 9 ở lại vì nó lớn hơn.',
    },
    'sw-rule': {
      question: 'Trước khi viết một cửa sổ kích thước thay đổi, bạn nên quyết định gì trước?',
      options: ['Quy tắc làm cửa sổ hợp lệ (và cập nhật gì khi một ký tự vào hoặc ra)', 'Kích thước chính xác của cửa sổ, vì nó không được thay đổi sau khi vòng lặp chạy xong bước đầu tiên', 'Có sắp xếp chuỗi không', 'Dùng hàm hash nào'],
      explain: 'Có quy tắc hợp lệ rõ ràng thì template tự viết ra: mở rộng, thu hẹp khi không hợp lệ, cập nhật đáp án.',
    },
    'sw-cost-b': {
      question: 'Substring dài nhất không lặp, bằng brute force: kiểm tra mọi substring xem có lặp không. Chi phí khoảng bao nhiêu?',
      options: ['O(n³): O(n²) substring, mỗi cái kiểm tra trong O(n)', 'O(n)', 'O(n log n)', 'O(1)'],
      explain: 'Cửa sổ dùng lại phần việc đã làm: nó không bao giờ bắt đầu lại từ đầu, nên cả lần chạy là O(n).',
    },
    'sw-not-b': {
      question: 'Câu hỏi nào cần cửa sổ **kích thước cố định**?',
      options: ['Tổng lớn nhất của 3 số liên tiếp bất kỳ', 'Substring dài nhất không lặp', 'Substring ngắn nhất chứa "abc"', 'Hai số có tổng bằng 10'],
      explain: 'Khi kích thước đã cho, ở mỗi bước thêm một bên phải và bỏ một bên trái.',
    },
    'replace-valid-b': {
      question: 'Character Replacement với k = 1. Cửa sổ "ABCA" có hợp lệ không?',
      options: ['Không: độ dài 4 − số đếm phổ biến nhất 2 = 2 lần đổi, nhiều hơn k', 'Có: nó bắt đầu và kết thúc bằng A, nên chỉ cần tính các chữ cái nằm ở giữa', 'Có: với k = 1 thì mọi cửa sổ có tối đa bốn chữ cái đều hợp lệ cả', 'Không: nó quá ngắn'],
      explain: 'Bạn sẽ phải đổi B và C: hai lần đổi, nhưng chỉ được một. Nên `l` phải di chuyển.',
    },
    'minwin-shrink-b': {
      question: 'Trong Minimum Window Substring, vì sao bạn lưu đáp án trong lúc **thu hẹp**?',
      options: ['Mỗi bước thu hẹp mà cửa sổ vẫn hợp lệ cho một cửa sổ hợp lệ ngắn hơn', 'Vì một cửa sổ còn đang mở rộng thì không bao giờ chứa đủ mọi chữ cái của t được', 'Để tiết kiệm bộ nhớ', 'Vì cửa sổ tốt nhất lúc nào cũng kết thúc ở ký tự cuối cùng của chuỗi s'],
      explain: 'Mở rộng để thành hợp lệ, thu hẹp để thành ngắn. Cửa sổ tốt nhất được thấy trong lúc thu hẹp.',
    },
    'deque-pop-b': {
      question: 'Vì sao một giá trị ở cuối deque có thể bị bỏ vĩnh viễn khi một giá trị **lớn hơn** đến?',
      options: ['Giá trị mới lớn hơn và ở lại trong cửa sổ lâu hơn', 'Deque chỉ được giữ k giá trị, nên lúc nào cũng phải có một cái rời đi', 'Giá trị cũ lúc đó đã nằm ngoài cửa sổ rồi, nên nó coi như hết hạn', 'Không được: có thể sau này cần nó'],
      explain: 'Đó là điều giữ deque giảm dần, và là lý do mỗi index chỉ được thêm và bỏ một lần: O(n).',
    },
    'sw-rule-b': {
      question: 'Substring dài nhất không lặp: khi nào cửa sổ không hợp lệ?',
      options: ['Khi ký tự mới đã có sẵn bên trong cửa sổ', 'Khi nó dài hơn 26', 'Khi nó chứa một nguyên âm', 'Khi l và r bằng nhau'],
      explain: 'Quy tắc đó cho bạn biết chính xác khi nào thu hẹp: cho tới khi bản sao cũ của ký tự đã rời đi.',
    },
  },
  code: {
    'two-distinct': {
      title: 'Đoạn dài nhất có tối đa hai loại ký tự',
      prompt: 'Trả về độ dài substring dài nhất của `s` có **tối đa 2 ký tự khác nhau**. Dùng cửa sổ kích thước thay đổi và một dict số đếm.',
      hint: 'Thêm `s[r]` vào các số đếm. Khi dict có hơn 2 key, giảm số đếm của `s[l]` (xóa nó khi về 0) và di chuyển `l`.',
    },
  },
  explain: {
    'window-template': {
      question: 'Giải thích template sliding window cho người phỏng vấn bằng Longest Substring Without Repeating Characters: các bước, quy tắc, và vì sao nó là O(n).',
      points: [
        'Cửa sổ [l, r] trên một phần liên tục của chuỗi',
        'Đẩy r một bước và thêm s[r]',
        'Khi cửa sổ không hợp lệ (s[r] đã có bên trong), bỏ s[l] và đẩy l',
        'Cập nhật độ dài tốt nhất khi cửa sổ hợp lệ',
        'Mỗi index vào một lần và ra tối đa một lần → O(n); một set/dict của cửa sổ → O(k) bộ nhớ',
      ],
      answer: 'Tôi giữ một cửa sổ `[l, r]` và một set các ký tự bên trong nó. Với mỗi index mới `r` tôi muốn thêm `s[r]`. Nếu nó đã có trong set, cửa sổ sẽ có ký tự lặp, nên tôi bỏ `s[l]` và đẩy `l` lên cho tới khi hết lặp. Rồi tôi thêm `s[r]` và cập nhật độ dài tốt nhất bằng `r - l + 1`. Các pointer chỉ đi về phía trước: `r` thăm mỗi index một lần và `l` thăm mỗi index tối đa một lần, nên tổng công việc là O(n) dù có vòng while bên trong vòng for. Set giữ tối đa số ký tự khác nhau. Một cải tiến là lưu index cuối cùng của mỗi ký tự trong một dict và cho `l` nhảy thẳng qua chỗ lặp, nhưng chỉ khi index đó nằm trong cửa sổ.',
    },
  },
  primers: {
    'sw-cost': 'Brute force kiểm tra mọi điểm đầu và điểm cuối: khoảng n²/2 substring, mà kiểm tra một substring còn tốn thêm. Với cửa sổ, đừng nhân hai vòng lặp một cách máy móc: đếm tổng số lần **mỗi pointer** có thể di chuyển. Cả hai chỉ đi tới và không cái nào vượt quá cuối.',
    'sw-not': 'Cửa sổ có kích thước **cố định** khi câu hỏi nêu độ dài (“mỗi k ngày”); ngược lại nó lớn lên và thu nhỏ. Thu hẹp chỉ an toàn khi bỏ một phần tử luôn đưa bạn **về phía** quy tắc: với số dương, bỏ một số làm tổng giảm. Bỏ một số **âm** thì sao?',
    'replace-valid': [
      'Giữ chữ xuất hiện nhiều nhất và đổi các chữ còn lại. Vậy số lần đổi một cửa sổ cần là:',
      '',
      '```python',
      'window = "ABBB"',
      'print(len(window) - max(window.count(c) for c in window))  # 1',
      '```',
      '',
      'Cửa sổ hợp lệ khi số đó tối đa là `k`.',
    ].join('\n'),
    'minwin-shrink': 'Với cửa sổ **ngắn nhất**, thứ tự ngược với “dài nhất”: đầu tiên mở rộng tới khi cửa sổ có đủ mọi thứ, rồi thu hẹp chừng nào nó vẫn còn đủ. Cửa sổ phải ở trạng thái nào thì `l` mới được di chuyển?',
    'deque-pop': 'Deque giữ các giá trị **giảm dần** từ đầu tới cuối. Một giá trị nhỏ hơn một giá trị mới hơn, và rời cửa sổ sớm hơn, không bao giờ có thể là max nữa. Giá trị mới làm những giá trị nào trở nên vô dụng?',
    'sw-rule': 'Mọi cửa sổ kích thước thay đổi đều xây quanh một **quy tắc** nói khi nào cửa sổ hợp lệ, ví dụ “không chữ nào lặp lại” hay “tổng tối đa k”. Quy tắc quyết định khi nào `l` di chuyển và đáp án là gì.',
    'two-distinct': [
      'Đếm các chữ trong cửa sổ bằng một dict. Số chữ **khác nhau** là số key, miễn là bạn xóa key khi số đếm của nó về 0:',
      '',
      '```python',
      'counts = {"a": 1, "b": 2}',
      'counts["a"] -= 1',
      'if counts["a"] == 0:',
      '    del counts["a"]',
      'print(len(counts))         # 1',
      '```',
    ].join('\n'),
    'window-template': 'Giải thích template theo ba bước: bạn thêm gì ở bên phải, quy tắc nào làm `l` di chuyển, và khi nào cập nhật đáp án. Kết thúc bằng chi phí: mỗi pointer di chuyển được bao nhiêu lần?',
  },
}
