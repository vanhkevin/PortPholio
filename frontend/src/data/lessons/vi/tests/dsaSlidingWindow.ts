import type { TestVi } from '../types'

export const DSA_SLIDING_WINDOW_TEST_VI: TestVi = {
  choice: {
    'sw-cost': {
      question: 'Vì sao sliding window là O(n), dù có vòng `while` bên trong vòng `for`?',
      options: ['Mỗi index vào cửa sổ một lần (r) và ra tối đa một lần (l): tổng cộng tối đa 2n lần di chuyển', 'Vì vòng while chỉ chạy một lần', 'Vì vòng lặp Python nhanh', 'Nó là O(n²)'],
      explain: 'Đếm số lần di chuyển của mỗi pointer trên toàn bộ lần chạy, không phải từng bước. Lập luận “amortized” này là thứ người phỏng vấn muốn nghe.',
    },
    'sw-trace': {
      options: ['3', '2', '4', '1'],
      explain: '"dvdf": cửa sổ mở rộng tới "dv", rồi "d" lặp lại, nên `l` đi qua chữ "d" đầu tiên; "vdf" dài 3.',
    },
    'sw-not': {
      question: 'Đếm các subarray có tổng đúng bằng k, khi các số có thể **âm**. Sliding window có dùng được không?',
      options: ['Không: thêm hoặc bỏ một số có thể làm tổng tăng hoặc giảm, nên “thu hẹp khi quá lớn” bị hỏng. Dùng prefix sum + hash map', 'Có, như mọi khi', 'Có, nhưng chỉ với kích thước cố định', 'Không, bạn cần một heap'],
      explain: 'Sliding window cần một quy tắc chỉ tệ đi khi cửa sổ lớn lên. Số âm phá vỡ điều đó. Prefix sum + dict (Week 1) giải nó trong O(n).',
    },
    'stock-idea': {
      question: 'Best Time to Buy and Sell Stock trong một lượt: bạn giữ gì khi đi qua các giá?',
      options: ['Giá rẻ nhất tới giờ (và lợi nhuận tốt nhất)', 'Mọi cặp ngày', 'Giá đắt nhất tới giờ', 'Một bản sao đã sắp xếp của các giá'],
      explain: 'Nếu bán hôm nay, tốt nhất bạn làm được là giá hôm nay trừ giá rẻ nhất trước đó. Một biến là đủ: O(n) thời gian, O(1) bộ nhớ.',
    },
    'replace-valid': {
      question: 'Character Replacement với k = 1. Cửa sổ "AABA" có hợp lệ không?',
      options: ['Có: độ dài 4 − số đếm phổ biến nhất 3 = 1 lần đổi, và 1 ≤ k', 'Không: nó có hai chữ khác nhau', 'Không: 4 > k', 'Có, mọi cửa sổ đều hợp lệ'],
      explain: 'Quy tắc: độ dài cửa sổ − số lần xuất hiện của chữ phổ biến nhất ≤ k. Đó chính là các chữ bạn sẽ đổi.',
    },
    'perm-size': {
      question: 'Permutation in String: loại cửa sổ nào, và lớn cỡ nào?',
      options: ['Cửa sổ kích thước cố định len(s1)', 'Cửa sổ mở rộng tới khi có mọi chữ', 'Cửa sổ kích thước k = 26', 'Toàn bộ s2'],
      explain: 'Một hoán vị của s1 có đúng len(s1) chữ. Trượt cửa sổ đó và so 26 số đếm; mỗi lần trượt thêm một chữ và bỏ một chữ.',
    },
    'minwin-shrink': {
      question: 'Minimum Window Substring: khi nào bạn di chuyển `l`?',
      options: ['Khi cửa sổ chứa mọi thứ trong t: rồi thu hẹp khi nó vẫn còn chứa đủ, lưu lại cửa sổ ngắn nhất', 'Sau mỗi ký tự mới', 'Chỉ ở cuối chuỗi', 'Khi cửa sổ có ký tự lặp'],
      explain: 'Mở rộng tới khi hợp lệ, rồi thu hẹp khi còn hợp lệ. Mỗi bước thu hẹp thử một đáp án ngắn hơn.',
    },
    'deque-indexes': {
      question: 'Trong Sliding Window Maximum, vì sao deque lưu **index**, không phải giá trị?',
      options: ['Để biết khi nào phần tử đầu đã rời cửa sổ (index ≤ i − k)', 'Index tốn ít bộ nhớ hơn', 'Giá trị không so sánh được', 'Deque của Python chỉ chứa int'],
      explain: 'Hai giá trị bằng nhau có thể ở hai chỗ khác nhau. Có index, bạn luôn biết phần tử đầu còn trong cửa sổ không.',
    },
    'deque-pop': {
      question: 'Deque giữ các giá trị `[9, 5, 3]` (từ đầu tới cuối) và 7 đến. Deque trông thế nào sau khi thêm nó?',
      options: ['[9, 7]', '[9, 5, 3, 7]', '[7]', '[9, 7, 5, 3]'],
      explain: '5 và 3 nhỏ hơn và cũ hơn 7, nên chúng không bao giờ là lớn nhất được nữa: pop chúng ra từ cuối. 9 ở lại vì nó lớn hơn.',
    },
    'sw-vs-tp': {
      question: 'Sliding window khác two pointers hai đầu thế nào?',
      options: ['Cả hai pointer của cửa sổ chỉ đi về phía trước và đáp án là phần nằm giữa chúng', 'Không có khác biệt', 'Sliding window cần dữ liệu đã sắp xếp', 'Sliding window luôn có kích thước 2'],
      explain: 'Pointer hai đầu đi về phía nhau (thường trên dữ liệu đã sắp xếp). Cửa sổ đi từ trái sang phải trên dữ liệu liên tục.',
    },
    'sw-rule': {
      question: 'Trước khi viết một cửa sổ kích thước thay đổi, bạn nên quyết định gì trước?',
      options: ['Quy tắc làm cửa sổ hợp lệ (và cập nhật gì khi một ký tự vào hoặc ra)', 'Kích thước cửa sổ', 'Có sắp xếp chuỗi không', 'Dùng hàm hash nào'],
      explain: 'Có quy tắc hợp lệ rõ ràng thì template tự viết ra: mở rộng, thu hẹp khi không hợp lệ, cập nhật đáp án.',
    },
    'sw-jump': {
      options: ['3', '2', '4', '1'],
      explain: 'Phiên bản này quên kiểm tra `last[ch] >= l`. Ở chữ "a" cuối, `l` nhảy **lùi** về 1 và cửa sổ "bba" (có lặp) được tính. Đáp án đúng cho "abba" là 2.',
    },
    'sw-cost-b': {
      question: 'Substring dài nhất không lặp, bằng brute force: kiểm tra mọi substring xem có lặp không. Chi phí khoảng bao nhiêu?',
      options: ['O(n³): O(n²) substring, mỗi cái kiểm tra trong O(n)', 'O(n)', 'O(n log n)', 'O(1)'],
      explain: 'Cửa sổ dùng lại phần việc đã làm: nó không bao giờ bắt đầu lại từ đầu, nên cả lần chạy là O(n).',
    },
    'sw-trace-b': {
      options: ['5', '4', '6', '3'],
      explain: 'Với "tmmzuxt" cửa sổ dài nhất không lặp là "mzuxt" (dài 5).',
    },
    'sw-not-b': {
      question: 'Câu hỏi nào cần cửa sổ **kích thước cố định**?',
      options: ['Tổng lớn nhất của 3 số liên tiếp bất kỳ', 'Substring dài nhất không lặp', 'Substring ngắn nhất chứa "abc"', 'Hai số có tổng bằng 10'],
      explain: 'Khi kích thước đã cho, ở mỗi bước thêm một bên phải và bỏ một bên trái.',
    },
    'stock-idea-b': {
      options: ['5', '7', '4', '0'],
      explain: 'Giá rẻ nhất trước 8 là 3, cho ra 5. Sau đó 1 rẻ hơn, nhưng 5 − 1 = 4 thì ít hơn.',
    },
    'replace-valid-b': {
      question: 'Character Replacement với k = 1. Cửa sổ "ABCA" có hợp lệ không?',
      options: ['Không: độ dài 4 − số đếm phổ biến nhất 2 = 2 lần đổi, nhiều hơn k', 'Có: nó bắt đầu và kết thúc bằng A', 'Có: mọi cửa sổ dài 4 đều hợp lệ', 'Không: nó quá ngắn'],
      explain: 'Bạn sẽ phải đổi B và C: hai lần đổi, nhưng chỉ được một. Nên `l` phải di chuyển.',
    },
    'perm-size-b': {
      question: 'Permutation in String: mỗi lần trượt cửa sổ tốn bao nhiêu?',
      options: ['O(1): thêm một chữ, bỏ một chữ, so 26 số đếm', 'O(n): tạo lại các số đếm', 'O(n log n): sắp xếp cửa sổ', 'O(26 × n)'],
      explain: '26 là hằng số, nên cả lượt quét là O(len(s2)).',
    },
    'minwin-shrink-b': {
      question: 'Trong Minimum Window Substring, vì sao bạn lưu đáp án trong lúc **thu hẹp**?',
      options: ['Mỗi bước thu hẹp mà cửa sổ vẫn hợp lệ cho một cửa sổ hợp lệ ngắn hơn', 'Vì mở rộng không bao giờ tìm ra cửa sổ hợp lệ', 'Để tiết kiệm bộ nhớ', 'Vì đáp án luôn ở cuối'],
      explain: 'Mở rộng để thành hợp lệ, thu hẹp để thành ngắn. Cửa sổ tốt nhất được thấy trong lúc thu hẹp.',
    },
    'deque-indexes-b': {
      options: ['[4, 12, 12]', '[4, 2, 12]', '[12, 12, 12]', '[4, 12, 3]'],
      explain: 'Các cửa sổ kích thước 2: [4, 2] → 4, [2, 12] → 12, [12, 3] → 12.',
    },
    'deque-pop-b': {
      question: 'Vì sao một giá trị ở cuối deque có thể bị bỏ vĩnh viễn khi một giá trị **lớn hơn** đến?',
      options: ['Giá trị mới lớn hơn và sẽ ở lại trong cửa sổ lâu hơn, nên giá trị cũ không bao giờ là lớn nhất được nữa', 'Vì deque có giới hạn kích thước', 'Vì giá trị cũ luôn sai', 'Không được: có thể sau này cần nó'],
      explain: 'Đó là điều giữ deque giảm dần, và là lý do mỗi index chỉ được thêm và bỏ một lần: O(n).',
    },
    'sw-vs-tp-b': {
      question: 'Bài nào là bài sliding window?',
      options: ['Substring dài nhất có tối đa 2 ký tự khác nhau', 'Hai số trong một list đã sắp xếp có tổng bằng k', 'Container chứa nhiều nước nhất', 'Chuỗi này có phải palindrome không?'],
      explain: '“Phần liên tục dài nhất thỏa một quy tắc” là dấu hiệu của sliding window. Các bài còn lại là two pointers hai đầu.',
    },
    'sw-rule-b': {
      question: 'Substring dài nhất không lặp: khi nào cửa sổ không hợp lệ?',
      options: ['Khi ký tự mới đã có sẵn bên trong cửa sổ', 'Khi nó dài hơn 26', 'Khi nó chứa một nguyên âm', 'Khi l và r bằng nhau'],
      explain: 'Quy tắc đó cho bạn biết chính xác khi nào thu hẹp: cho tới khi bản sao cũ của ký tự đã rời đi.',
    },
    'sw-jump-b': {
      question: 'Với dict index cuối cùng, vì sao bạn phải kiểm tra `last[ch] >= l` trước khi nhảy?',
      options: ['Một ký tự thấy trước `l` đã nằm ngoài cửa sổ; nhảy tới nó sẽ đẩy `l` lùi lại', 'Để tránh KeyError', 'Để chạy nhanh hơn', 'Không cần thiết'],
      explain: '"abba" cho thấy lỗi: ở chữ "a" cuối, nhảy lùi về index 1 sẽ tính "bba", vốn có ký tự lặp.',
    },
  },
  code: {
    'max-sum-k': {
      title: 'Tổng lớn nhất của k số liền nhau',
      prompt: 'Trả về tổng lớn nhất của `k` số liên tiếp trong `nums` (các số có thể âm). Dùng cửa sổ kích thước cố định: thêm số mới, bỏ số vừa rời đi. O(n).',
      hint: 'Bắt đầu với `window = sum(nums[:k])`. Với i từ k: `window += nums[i] - nums[i - k]`.',
    },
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
    'min-window-explain': {
      question: 'Trình bày Minimum Window Substring: bạn đếm gì, khi nào mở rộng, khi nào thu hẹp, và độ phức tạp.',
      points: [
        'Đếm những gì t cần (một dict) và còn thiếu bao nhiêu ký tự',
        'Mở rộng r; khi một ký tự cần thiết đi vào, missing giảm',
        'Khi missing == 0 cửa sổ hợp lệ: lưu lại nếu là ngắn nhất, rồi thu hẹp từ l',
        'Ngừng thu hẹp khi bỏ s[l] làm một ký tự cần thiết bị thiếu trở lại',
        'O(|s| + |t|) thời gian; mỗi index vào và ra một lần',
      ],
      answer: 'Đầu tiên tôi đếm các ký tự của `t` vào một dict `need` và đặt `missing = len(t)`. Tôi đẩy `r` qua `s`; khi `s[r]` là ký tự vẫn còn cần, `missing` giảm, và tôi giảm số đếm của nó trong `need`. Khi `missing` về 0, cửa sổ chứa đủ mọi thứ, nên tôi ghi lại nếu nó ngắn hơn cửa sổ tốt nhất tới giờ và bắt đầu đẩy `l`: tôi trả `s[l]` lại cho `need`, và nếu điều đó làm nó cần thiết trở lại, `missing` tăng và cửa sổ không còn hợp lệ, nên tôi tiếp tục mở rộng `r`. Mỗi index được thêm một lần và bỏ tối đa một lần, nên thời gian là O(|s| + |t|), và dict giữ tối đa số ký tự khác nhau.',
    },
  },
  primers: {
    'sw-cost': 'Một `while` bên trong `for` **không** tự động là O(n²). Đếm tổng số lần di chuyển của mỗi pointer trên **toàn bộ lần chạy**, không phải từng bước:\n\n```python\nmoves_r = moves_l = l = 0\nfor r in range(6):\n    moves_r += 1\n    while r - l + 1 > 2:\n        l += 1\n        moves_l += 1\nprint(moves_r, moves_l)    # 6 4\n```\n\nCó bước của `for` không làm việc gì bên trong, có bước làm một ít; điều quan trọng là tổng. So với brute force, vốn tạo mọi substring lại từ đầu. Cách đếm này là phân tích [[amortized]].',
    'sw-trace': 'Để lần theo một cửa sổ, ghi lại cửa sổ **sau** mỗi bước. `while` ném các ký tự ra từ bên trái cho tới khi ký tự mới không còn bản sao bên trong:\n\n```python\ns = "abca"\nseen, l, trace = set(), 0, []\nfor r, ch in enumerate(s):\n    while ch in seen:\n        seen.remove(s[l])\n        l += 1\n    seen.add(ch)\n    trace.append(s[l:r + 1])\nprint(trace)               # [\'a\', \'ab\', \'abc\', \'bca\']\n```\n\nĐáp án là cửa sổ dài nhất bạn đã ghi.',
    'sw-not': 'Một cửa sổ thay đổi cần một quy tắc đi theo **một chiều**: thêm phần tử chỉ có thể làm cửa sổ “nhiều hơn” (tổng lớn hơn, nhiều chữ hơn), và bỏ phần tử chỉ có thể làm nó “ít hơn”. Khi đó “quá lớn → thu hẹp” luôn có ích.\n\nSố âm phá vỡ lời hứa đó:\n\n```python\nw = [4, -3]\nprint(sum(w[:1]), sum(w))  # 4 1\n```\n\nThêm một số làm tổng **nhỏ đi**. Cũng hãy học loại còn lại: khi câu hỏi cho sẵn kích thước (“3 số liên tiếp bất kỳ”), cửa sổ là **cố định**: mỗi bước một phần tử vào bên phải, một phần tử ra bên trái.',
    'stock-idea': 'Nếu bạn bán vào một ngày, ngày mua tốt nhất là **ngày rẻ nhất trước đó**. Nên khi đi qua các giá, bạn chỉ cần nhớ giá thấp nhất tới giờ, một giá trị nhỏ nhất chạy dần:\n\n```python\nprices = [7, 2, 9, 4]\ncheapest, mins = float("inf"), []\nfor p in prices:\n    cheapest = min(cheapest, p)\n    mins.append(cheapest)\nprint(mins)                # [7, 2, 2, 2]\n```\n\nMỗi ngày, “giá hôm nay − giá rẻ nhất tới giờ” là lợi nhuận tốt nhất nếu bán hôm nay. Giữ lại cái lớn nhất.',
    'replace-valid': 'Để mọi chữ trong cửa sổ giống nhau với ít lần đổi nhất, **giữ chữ phổ biến nhất và đổi các chữ còn lại**. Nên số lần đổi là độ dài cửa sổ trừ số lần xuất hiện của chữ phổ biến nhất:\n\n```python\nfrom collections import Counter\nw = "ABBB"\ntop = Counter(w).most_common(1)[0][1]\nprint(top, len(w) - top)   # 3 1\n```\n\nSo con số đó với `k`, số lần đổi bạn được phép.',
    'perm-size': 'Một **hoán vị** dùng cùng các chữ với cùng số lần, chỉ khác thứ tự. Nên hai chuỗi là hoán vị của nhau khi số đếm chữ cái của chúng khớp nhau:\n\n```python\ndef counts(s):\n    c = [0] * 26\n    for ch in s:\n        c[ord(ch) - ord("a")] += 1\n    return c\n\nprint(counts("abc") == counts("cab"))  # True\n```\n\nHãy hỏi hai điều: **mọi** hoán vị của `s1` có bao nhiêu chữ? Và khi cửa sổ trượt một bước, bao nhiêu số đếm thay đổi?',
    'minwin-shrink': 'Một cửa sổ **hợp lệ** khi nó chứa mọi ký tự `t` cần. Bạn muốn cửa sổ hợp lệ **ngắn nhất**.\n\nMột cửa sổ ngắn không thể thành hợp lệ bằng cách mất ký tự, nên trước hết nó phải mở rộng. Nhưng khi đã hợp lệ, đầu trái của nó có thể giữ những ký tự không cần. Hãy hỏi: sau khi một cửa sổ thành hợp lệ, một cửa sổ ngắn hơn bắt đầu xa hơn về bên phải có thể cũng hợp lệ không? Và khoảnh khắc duy nhất bạn thấy từng cửa sổ ngắn hơn đó là khi nào?',
    'deque-indexes': 'Một cửa sổ kích thước `k` kết thúc ở vị trí `i` bao các vị trí `i − k + 1 … i`. Để biết một phần tử còn ở bên trong không, bạn cần **vị trí** của nó, không chỉ giá trị.\n\nChỉ giá trị là không đủ khi chúng lặp lại:\n\n```python\nnums = [9, 1, 9]\nprint(nums.index(9))       # 0\n```\n\n`index()` chỉ tìm số 9 đầu tiên. Nếu deque chỉ giữ giá trị 9, bạn có phân biệt được đó là số cũ (có thể đã rời đi) hay số mới không?',
    'deque-pop': 'Một [[monotonic queue]] giữ các giá trị theo thứ tự **giảm dần** từ đầu tới cuối. Phần tử đầu là giá trị lớn nhất của cửa sổ.\n\nHãy nghĩ tới một đội mà người mạnh nhất được ra sân. Một người mới vào đội, **mạnh hơn và trẻ hơn** vài người đã có. Những người cũ, yếu hơn đó không bao giờ là mạnh nhất được nữa: người mới thắng họ và ở lại lâu hơn. Nên họ có thể rời đi ngay, từ phía cuối, nơi những người yếu nhất đứng:\n\n```python\nfrom collections import deque\nq = deque([8, 2])\nwhile q and q[-1] < 5:\n    q.pop()\nq.append(5)\nprint(q)                   # deque([8, 5])\n```',
    'sw-vs-tp': 'Vẽ chỗ các pointer đi trên một list 5 phần tử:\n\n```python\nprint([(l, 4 - l) for l in range(3)])  # [(0, 4), (1, 3), (2, 2)]\nprint([(l, l + 2) for l in range(3)])  # [(0, 2), (1, 3), (2, 4)]\n```\n\nDòng đầu là [[two pointers]] hai đầu; dòng hai là một [[sliding window]] kích thước 3. Ở mỗi cái, mỗi pointer đi theo hướng nào, và “đáp án” là gì: hai phần tử, hay mọi thứ nằm giữa chúng?',
    'sw-rule': 'Trước khi viết một cửa sổ thay đổi, hãy viết quy tắc của nó thành **một dòng có thể kiểm tra**, ví dụ `zeros <= 1` (“tối đa một số 0 bên trong”). Rồi quyết định hai cập nhật:\n\n- Khi `s[r]` **đi vào**, cái gì thay đổi? (`zeros += 1` nếu nó là 0)\n- Khi `s[l]` **đi ra**, cái gì thay đổi? (`zeros -= 1` nếu nó là 0)\n\nVới ba dòng đó, template lần nào cũng giống nhau: mở rộng, thu hẹp khi quy tắc bị phá, cập nhật đáp án.',
    'sw-jump': 'Thay vì đẩy `l` từng bước một, bạn có thể lưu **index cuối cùng** của mỗi ký tự và cho `l` nhảy thẳng qua chỗ lặp:\n\n```python\nlast = {}\nfor i, ch in enumerate("abba"):\n    last[ch] = i\nprint(last)                # {\'a\': 3, \'b\': 2}\n```\n\nNhưng dict cũng nhớ các ký tự ở **trước** cửa sổ. `l` chỉ được đi sang phải. Nếu `l` đã là 3 và `last["a"]` là 1, `l = last["a"] + 1` sẽ đặt nó ở đâu?',
    'max-sum-k': 'Tính tổng mọi cửa sổ lại từ đầu thì được, nhưng tốn O(k) mỗi cửa sổ:\n\n```python\nnums, k = [1, 2, 3, 4], 2\nprint([sum(nums[i:i + k]) for i in range(len(nums) - k + 1)])  # [3, 5, 7]\n```\n\nMỗi cửa sổ khác cửa sổ trước ở **một số vào và một số ra**. Dùng điều đó để cập nhật tổng trong O(1). Và vì các số có thể âm, hãy bắt đầu đáp án tốt nhất từ cửa sổ đầu tiên, không phải từ 0.',
    'two-distinct': 'Giữ một dict **số đếm** cho cửa sổ. `len(counts)` là số ký tự khác nhau, nhưng chỉ khi ký tự có số đếm về 0 bị xóa đi:\n\n```python\ncounts = {"a": 1, "b": 2}\ncounts["a"] -= 1\nprint(len(counts))         # 2\ndel counts["a"]\nprint(len(counts))         # 1\n```\n\nQuy tắc cho cửa sổ này là `len(counts) <= 2`.',
    'window-template': 'Một câu trả lời template rõ ràng có năm phần, theo thứ tự này:\n\n1. **Cửa sổ**: `[l, r]` trên một phần liên tục, và bạn lưu gì về nó (một set hoặc một dict).\n2. **Quy tắc**: khi nào cửa sổ hợp lệ?\n3. **Mở rộng**: đẩy `r`, thêm `s[r]`.\n4. **Thu hẹp**: khi không hợp lệ, bỏ `s[l]`, đẩy `l`.\n5. **Chi phí**: đếm tổng số lần di chuyển pointer trên toàn bộ lần chạy ([[amortized]]), cộng bộ nhớ của những gì bạn lưu.\n\nĐiểm cộng cho một câu trả lời mạnh: một cải tiến, và cái bẫy nó mang theo.',
    'min-window-explain': 'Trước các bước, hãy nói **bạn đếm gì**. `t` có thể lặp chữ, nên bạn cần số đếm cho mỗi chữ, không phải một set:\n\n```python\nfrom collections import Counter\nneed = Counter("aab")\nprint(need, len("aab"))    # Counter({\'a\': 2, \'b\': 1}) 3\n```\n\nMột con số thứ hai, “còn thiếu bao nhiêu ký tự”, cho bạn biết trong O(1) cửa sổ có hợp lệ không, không cần so cả hai dict. Rồi giải thích khi nào bạn mở rộng, khi nào thu hẹp, khi nào lưu, và chi phí.',
  },
}
