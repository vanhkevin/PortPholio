import type { TestVi } from '../types'

export const DSA_HEAP_TEST_VI: TestVi = {
  choice: {
    'heap-order': {
      question: 'Một min-heap chứa nhiều số khác nhau trong list `h`. Số nhỏ **thứ hai** có thể nằm ở đâu?',
      options: ['Ở index 1 hoặc 2: nó là con của đỉnh', 'Luôn ở index 1, vì list được giữ đúng thứ tự', 'Bất kỳ đâu trừ index 0, vì chỉ có đỉnh là có chỗ cố định', 'Ở index cuối cùng của list'],
      explain: 'Mọi số trừ số nhỏ nhất đều có một cha nhỏ hơn nó. Chỉ có số nhỏ nhất là nhỏ hơn số nhỏ thứ hai, nên cha của nó phải là đỉnh.',
    },
    'heap-cost': {
      question: 'Một list 1.000.000 số đã có trong bộ nhớ và bạn chỉ cần 3 số nhỏ nhất. Cách nào rẻ nhất?',
      options: ['`heapify` list đó trong O(n), rồi pop 3 lần', '`sorted` trong O(n log n), rồi đọc 3 số', 'Push từng số một trong O(n log n), rồi pop ra 3 lần', 'Chèn từng số vào một list đã sắp xếp, mỗi lần O(n)'],
      explain: '`heapify` là O(n) và mỗi lần pop là O(log n). Dựng heap bằng n lần push sẽ mất đúng lợi thế này.',
    },
    'heap-ties': {
      question: 'Bạn push `(2, {"id": 1})` rồi `(2, {"id": 2})` bằng `heapq`. Chuyện gì xảy ra?',
      options: ['`TypeError`: độ ưu tiên bằng nhau nên Python so sánh hai dict', 'Cả hai được lưu, và cái được push trước sẽ ra trước', 'Cái thứ hai thay thế cái thứ nhất, vì cả hai có cùng độ ưu tiên', 'Cả hai được lưu, và cái có `id` nhỏ hơn sẽ ra trước'],
      explain: 'Tuple được so sánh từ trái sang phải. 2 == 2 nên Python thử `dict < dict`, mà điều đó không được phép. Một bộ đếm ở giữa sẽ tránh được lỗi này.',
    },
    'top-k': {
      question: 'Bạn giữ 3 số lớn nhất của một luồng dữ liệu trong min-heap `[5, 9, 7]`. Số tiếp theo là 6. Bạn làm gì?',
      options: ['Thêm 6 và bỏ 5', 'Bỏ qua 6', 'Thêm 6 và bỏ 9', 'Thêm 6 và bỏ 7, để heap vẫn đúng thứ tự'],
      explain: 'Đỉnh là 5, số yếu nhất trong ba số tốt nhất. 6 thắng nó, nên ba số tốt nhất bây giờ là 6, 7 và 9.',
    },
    'two-heaps': {
      question: 'Bạn giữ median liên tục bằng hai heap. Hai số nào nằm trên hai đỉnh?',
      options: ['Số lớn nhất của nửa dưới và số nhỏ nhất của nửa trên', 'Số nhỏ nhất và số lớn nhất trong mọi số đã thêm vào tới giờ', 'Trung bình của nửa dưới và trung bình của nửa trên', 'Hai số được thêm vào sau cùng'],
      explain: 'Hai số đó đứng cạnh nhau ở giữa thứ tự đã sắp xếp, nên median là một trong hai, hoặc là trung bình của chúng.',
    },
    'heap-or-not': {
      question: 'Việc nào **không** hợp với heap?',
      options: ['Tìm một người dùng theo id nhanh nhất có thể', 'Luôn gửi tin nhắn có độ ưu tiên cao nhất tiếp theo', 'Hiện 10 điểm cao nhất trong khi điểm mới vẫn tới', 'Merge 50 file log đã sắp xếp thành một file đã sắp xếp'],
      explain: 'Heap chỉ biết đỉnh của nó. Muốn tìm phần tử nào khác thì phải xem hết, O(n). Tra theo id thì dùng dict.',
    },
    'heap-order-b': {
      question: 'Bạn push 1 vào min-heap `[2, 5, 3, 9, 6, 8]`. Trên đường đi lên, nó đổi chỗ với những số nào?',
      options: ['3, rồi 2', '8, rồi 3, rồi 2', '6, rồi 5, rồi 2', '5, rồi 2'],
      explain: '1 được thêm ở index 6. Cha của nó là index (6 − 1) // 2 = 2, tức số 3. Sau khi đổi chỗ, cha của nó là index 0, tức số 2.',
    },
    'heap-cost-b': {
      question: 'Bạn muốn biết 42 có nằm đâu đó trong một min-heap n số không. Chi phí là bao nhiêu?',
      options: ['O(n): thứ tự của heap không cho biết phải tìm ở đâu', 'O(log n): số nhỏ hơn thì rẽ trái, số lớn hơn thì rẽ phải', 'O(1): nếu có trong heap thì số đó nằm ngay trên đỉnh', 'O(log n): dùng được binary search, vì list đã sắp xếp'],
      explain: 'Trong heap, bên trái và bên phải không có thứ tự, nên bạn không loại được nửa nào. Nó không phải BST, cũng không phải list đã sắp xếp.',
    },
    'heap-ties-b': {
      options: ["['z', 'a', 'b']", "['a', 'b', 'z']", "['z', 'b', 'a']", "['b', 'a', 'z']"],
      explain: 'Độ ưu tiên 1 ra trước. Hai cái còn lại có cùng độ ưu tiên, nên Python so sánh giá trị kế tiếp: "a" nhỏ hơn "b", dù nó được push sau.',
    },
    'top-k-b': {
      options: ['7', '8', '1', '5'],
      explain: 'Heap giữ 2 số lớn nhất là 7 và 8, và đỉnh là số nhỏ hơn trong hai: số lớn thứ hai.',
    },
    'two-heaps-b': {
      question: 'Median liên tục: nửa dưới có 4 số, nửa trên có 3 số. Median là gì?',
      options: ['Đỉnh của nửa dưới', 'Đỉnh của nửa trên', 'Trung bình của hai đỉnh', 'Số nằm ở giữa nửa dưới'],
      explain: 'Có 7 số nên median là số nhỏ thứ 4. Nửa dưới giữ đúng 4 số nhỏ nhất, và đỉnh của nó là số lớn nhất trong đó.',
    },
    'heap-or-not-b': {
      question: 'Mọi số đã có trong bộ nhớ, bạn đọc chúng một lần từ nhỏ tới lớn, và không có gì được thêm vào. Heap hay `sorted`?',
      options: ['`sorted`: cùng thời gian O(n log n) mà cần ít code hơn', 'Heap: pop hết n phần tử chỉ tốn tổng cộng O(n)', 'Heap: sau `heapify` thì list đã đúng thứ tự sẵn rồi', '`sorted`: nó là O(n), vì các số đã có trong bộ nhớ'],
      explain: 'n lần pop tốn O(n log n), bằng với sắp xếp. Heap chỉ đáng dùng khi có phần tử tới xen giữa, hoặc khi bạn chỉ cần vài phần tử.',
    },
  },
  code: {
    'spread-letters': {
      title: 'Không có hai chữ giống nhau cạnh nhau',
      prompt: 'Sắp xếp lại các chữ của `s` để không có hai chữ giống nhau nào đứng cạnh nhau. Trả về một chuỗi bất kỳ như vậy, hoặc `""` nếu không thể.',
      hint: 'Luôn dùng chữ còn nhiều bản nhất, nhưng không phải chữ vừa dùng xong: giữ chữ đó bên ngoài heap một bước, rồi push nó trở lại.',
    },
  },
  explain: {
    'heap-explain': {
      question: 'Một game nhận hàng triệu điểm số mỗi ngày. Lúc nào bạn cũng phải hiện được 10 điểm cao nhất **và** điểm median. Bạn dùng cấu trúc dữ liệu nào, chúng hoạt động ra sao, và chi phí là bao nhiêu?',
      points: [
        'Top 10: một min-heap kích thước 10; đỉnh là điểm yếu nhất trong nhóm tốt nhất',
        'Điểm mới chỉ cần thắng đỉnh: O(log 10), bộ nhớ cho 10 điểm',
        'Median: max-heap cho nửa dưới và min-heap cho nửa trên, kích thước lệch nhau tối đa một',
        'O(log n) cho mỗi điểm, O(1) để đọc median, O(n) bộ nhớ',
        'Vì sao không sắp xếp: O(n log n) lặp lại sau mỗi thay đổi',
        'Nếu điểm là số nguyên nhỏ, đếm số lần của từng giá trị tốn ít bộ nhớ hơn nhiều',
      ],
      answer: 'Tôi xem đây là hai bài toán riêng. Với 10 điểm cao nhất, tôi giữ một min-heap 10 phần tử. Đỉnh của nó là điểm yếu nhất trong mười điểm tốt nhất, nên điểm mới chỉ cần so với đỉnh: nếu lớn hơn thì tôi push nó và pop đỉnh cũ. Việc đó là O(log 10), tức hằng số, và bộ nhớ không tăng. Với median tôi cần điểm giữa của mọi điểm số, nên tôi dùng hai heap: max-heap cho nửa dưới và min-heap cho nửa trên. Tôi giữ cho mọi điểm ở nửa dưới không lớn hơn điểm nào ở nửa trên, và kích thước hai nửa bằng nhau hoặc lệch một. Khi đó median là đỉnh của heap lớn hơn, hoặc trung bình của hai đỉnh. Thêm một điểm là O(log n), đọc median là O(1), nhưng hai heap lưu mọi điểm nên bộ nhớ là O(n). Sắp xếp lại sau mỗi điểm thì lần nào cũng O(n log n). Nếu điểm là số nguyên trong một khoảng nhỏ, ví dụ 0 tới 1.000, tôi sẽ đếm số lần xuất hiện của từng điểm. Khi đó bộ nhớ cố định và tôi tìm median bằng cách đi qua các số đếm.',
    },
  },
  primers: {
    'heap-order': 'Luật của heap chỉ nói về cha và các con của nó. Hai phần tử đứng cạnh nhau trong list có thể theo thứ tự bất kỳ. Để theo dõi một lần push, dùng index của cha:\n\n```python\nprint([(i - 1) // 2 for i in range(1, 8)])  # [0, 0, 1, 1, 2, 2, 3]\n```\n\nVậy index 5 và index 6 có cùng cha là index 2.',
    'heap-cost': 'Xem bảng theo từng dòng: heap chỉ nhanh với đúng một loại câu hỏi. Với một kế hoạch nhiều bước, ghi chi phí của từng bước rồi lấy cái lớn nhất. Nhớ rằng dựng heap từ một list có sẵn và push từng phần tử có chi phí khác nhau.',
    'heap-ties': 'Python so sánh tuple từ trái sang phải và dừng ở chỗ khác nhau đầu tiên:\n\n```python\nprint((1, 9) < (2, 0), (2, 5) < (2, 7))  # True True\n```\n\nHãy tự hỏi: khi giá trị đầu bằng nhau thì cái gì được so sánh, và Python có so sánh được các giá trị đó không.',
    'top-k': 'Hãy nghĩ tới một đội có k chỗ. Người mới chỉ vào được khi thắng người **yếu nhất** trong đội. Min-heap cho bạn thấy đúng người đó. Sau mỗi bước, ghi ra trong đội đang có ai.',
    'two-heaps': 'Lấy `1, 3, 5, 15` và cắt ở giữa: `1, 3` và `5, 15`. Trong mỗi nửa, số nào nằm sát chỗ cắt? Khi số phần tử là số lẻ, một nửa có nhiều hơn một số, và số ở giữa thuộc về nửa đó.',
    'heap-or-not': 'Hỏi hai câu: tôi luôn cần phần tử **tốt nhất**, hay một phần tử cụ thể nào đó? Và có phần tử mới tới trong lúc tôi đang lấy ra không? Heap cần câu đầu là “có”, và hữu ích nhất khi câu thứ hai cũng là “có”.',
    'spread-letters': 'Heap chỉ giữ những gì bạn được dùng **ngay bây giờ**. Thứ vừa dùng xong có thể chờ bên ngoài một lúc rồi quay lại sau. Để số đếm lớn nhất ra trước, lưu nó dưới dạng số âm:\n\n```python\nimport heapq\nh = [(-1, "x"), (-4, "y")]\nheapq.heapify(h)\nprint(h[0])  # (-4, \'y\')\n```',
    'heap-explain': 'Xem đây là hai bài toán và trả lời cùng các câu hỏi cho mỗi bài: 1. Cấu trúc đó giữ những gì? 2. Trên đỉnh là gì? 3. Khi có điểm mới thì chuyện gì xảy ra, và tốn bao nhiêu? 4. Sau một năm thì nó cần bao nhiêu bộ nhớ?',
  },
}
