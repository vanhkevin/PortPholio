import type { TestVi } from '../types'

export const DSA_STACK_TEST_VI: TestVi = {
  choice: {
    'paren-end': {
      question: 'Trong Valid Parentheses, vì sao ta kết thúc bằng `return not stack` thay vì `return True`?',
      options: ['Một dấu ngoặc mở còn lại trên stack là chưa bao giờ được đóng, như `"(("`', 'Để trả lại bộ nhớ của stack cho Python trước khi hàm kết thúc hẳn', 'Vì `pop()` trên một stack rỗng có thể đã thất bại từ trước mà không báo gì cho ta biết', 'Để xử lý chuỗi có khoảng trắng'],
      explain: 'Mọi dấu đóng đều được kiểm tra trong vòng lặp, nhưng không ai kiểm tra các dấu mở còn đang chờ. Nếu còn sót cái nào, chuỗi không hợp lệ.',
    },
    'minstack-idea': {
      question: 'Min Stack trả về giá trị nhỏ nhất trong O(1) bằng cách nào?',
      options: ['Mỗi phần tử được lưu cùng giá trị nhỏ nhất của chính nó và mọi thứ bên dưới', 'Nó luôn giữ stack được sắp xếp sau mỗi lần push, nên phần tử nhỏ nhất luôn nằm trên đỉnh', 'Nó giữ một biến `min`, và mỗi lần pop thì khôi phục giá trị nhỏ nhất cũ từ chính biến đó', 'Nó quét stack nhưng dừng sớm'],
      explain: 'Một biến là không đủ: sau khi pop giá trị nhỏ nhất, bạn sẽ không biết giá trị kế tiếp. Lưu “nhỏ nhất tới giờ” cùng mỗi phần tử nghĩa là đỉnh luôn biết đáp án, kể cả sau các lần pop.',
    },
    'rpn-order': {
      question: 'Trong RPN, các token là `["10", "4", "-"]`. Khi gặp `-`, hai lần pop cho bạn gì?',
      options: ['Lần pop đầu: 4 (toán hạng bên phải), lần pop hai: 10: tính 10 - 4 = 6', 'Lần pop đầu: 10 (số đứng đầu trong list), lần pop hai: 4: tính 10 - 4 = 6 như bình thường', 'Lần pop đầu: 4 (toán hạng bên trái), lần pop hai: 10 (toán hạng bên phải): tính 4 - 10 = -6', 'Cả hai số cùng lúc, thứ tự bất kỳ'],
      explain: 'Số được push sau cùng nằm trên đỉnh, nên nó ra trước, và nó là vế **phải** của toán tử. Với `+` và `*` thứ tự không quan trọng; với `-` và `/` thì có.',
    },
    'mono-cost': {
      question: 'Daily Temperatures với monotonic stack có `while` bên trong `for`. Thời gian là bao nhiêu?',
      options: ['O(n): mỗi index được push một lần và pop tối đa một lần', 'O(n²): vòng while có thể chạy n lần cho mỗi ngày', 'O(n log n)', 'O(1)'],
      explain: 'Đếm công việc theo từng index thay vì theo vòng lặp: một lần push và tối đa một lần pop. Tức là tối đa 2n thao tác stack cho cả input.',
    },
    fleet: {
      question: 'Trong Car Fleet, vì sao ta xét các xe **gần đích nhất trước**?',
      options: ['Một xe chỉ có thể bị làm chậm bởi các xe phía trước, nên các xe phía trước phải được quyết định trước', 'Các xe gần đích nhất luôn là các xe nhanh nhất, nên chúng quyết định tốc độ của tất cả các xe còn lại', 'Để phép sắp xếp ổn định', 'Vì input đã được sắp xếp như vậy'],
      explain: 'Một xe có nhập đoàn hay không chỉ phụ thuộc đoàn ngay phía trước. Đi từ đầu về sau, bạn luôn biết thời gian tới đích của đoàn phía trước.',
    },
    'stack-signal': {
      question: 'Stack là công cụ tự nhiên cho việc nào?',
      options: ['Kiểm tra mọi thẻ HTML như `<div>` đều được đóng đúng thứ tự', 'Tìm đường ngắn nhất ra khỏi mê cung', 'Đếm mỗi từ xuất hiện bao nhiêu lần', 'Tìm hai số trong mảng đã sắp xếp có tổng bằng target'],
      explain: 'Cấu trúc lồng nhau “mở bây giờ, đóng sau” là dấu hiệu của stack. Mê cung là BFS với queue, đếm là hash map, cặp số trong mảng đã sắp xếp là two pointers.',
    },
    'paren-end-b': {
      question: 'Bạn quên kiểm tra cuối “stack rỗng chưa?” trong Valid Parentheses và chỉ `return True`. Giờ input nào bị chấp nhận sai?',
      options: ['`"(()"`', '`"())"`', '`"(]"`', '`")("`'],
      explain: '`"(()"` không bao giờ gặp dấu đóng sai, nên vòng lặp chạy hết, nhưng một `(` vẫn còn mở. Ba input còn lại thất bại trong vòng lặp: dấu đóng gặp stack rỗng hoặc sai cặp.',
    },
    'minstack-idea-b': {
      options: ['(6, 4)', '(6, 2)', '(2, 2)', '(4, 4)'],
      explain: 'Các cặp là (4, 4), (6, 4), (2, 2), (5, 2). Hai lần pop bỏ (5, 2) và (2, 2). Giờ đỉnh là (6, 4): giá trị nhỏ nhất quay lại 4 mà không cần tìm kiếm.',
    },
    'rpn-order-b': {
      options: ['6 -6', '-6 6', '6 6', '14 -6'],
      explain: '4 được push sau cùng, nên `pop()` trả nó về trước: `b = 4`, `a = 10`. Với `-`, kết quả đúng là `a - b`.',
    },
    'mono-cost-b': {
      question: 'Next greater element với monotonic stack trên `[5, 4, 3, 2, 1, 6]`. Tổng cộng có bao nhiêu lần pop?',
      options: ['5', '1', '15', '0'],
      explain: '5, 4, 3, 2 và 1 đều chờ trên stack. Khi 6 đến, nó pop cả năm. Ngay cả trong trường hợp “xấu nhất” này, mỗi phần tử bị pop một lần: đó là lý do nó là O(n).',
    },
    'fleet-b': {
      question: 'Car Fleet, `target = 10`. Xe A ở 8 với tốc độ 1, xe B ở 4 với tốc độ 3. Có bao nhiêu đoàn tới đích?',
      options: ['1', '2', '0', 'Tùy thứ tự của input'],
      explain: 'A cần (10 − 8) / 1 = 2 giờ. B cần (10 − 4) / 3 = 2 giờ. B đuổi kịp A đúng tại đích, tính là một đoàn. Thời gian của B không **lớn hơn** của A, nên không push đoàn mới.',
    },
    'stack-signal-b': {
      question: 'Một hàm duyệt cây thư mục bằng đệ quy và crash với `RecursionError` trên một cây rất sâu. Bạn dùng gì để viết lại nó thành vòng lặp?',
      options: ['Stack của riêng bạn (một list) chứa các thư mục còn phải thăm', 'Một set gồm mọi thư mục đã gặp, sắp xếp theo độ sâu của chúng', 'Một list tên thư mục đã sắp xếp, tìm kiếm bằng `bisect`', 'Một dict từ độ sâu tới thư mục'],
      explain: 'Đệ quy dùng [[call stack]] cho bạn. Một vòng lặp với list của riêng bạn làm cùng việc đó (`append` các thư mục con, `pop` thư mục tiếp theo) nhưng không có giới hạn độ sâu.',
    },
  },
  code: {
    'next-greater': {
      title: 'Next Greater Element I',
      prompt: 'Mọi giá trị của `nums1` cũng xuất hiện trong `nums2` (mọi giá trị khác nhau). Với mỗi giá trị của `nums1`, trả về giá trị **lớn hơn** đầu tiên ở bên phải nó **trong `nums2`**, hoặc -1. Đi qua `nums2` một lần với monotonic stack và lưu đáp án vào một dict.',
      hint: 'Stack các giá trị đang chờ một giá trị lớn hơn. Khi `x` lớn hơn đỉnh, pop nó ra và đặt `answer[top] = x`. Cuối cùng tra mỗi giá trị `nums1` bằng `answer.get(v, -1)`.',
    },
  },
  explain: {
    'mono-explain': {
      question: 'Giải thích cách bạn giải Daily Temperatures trong O(n): stack giữ gì, khi nào bạn pop, và vì sao nó là O(n) dù có vòng lặp trong vòng lặp.',
      points: [
        'Brute force kiểm tra mọi ngày sau đó: O(n²)',
        'Stack giữ index của các ngày còn chờ một ngày ấm hơn; nhiệt độ của chúng không bao giờ tăng từ đáy lên đỉnh',
        'Với ngày mới i: khi nó ấm hơn ngày j ở đỉnh, pop j và đặt answer[j] = i - j; rồi push i',
        'Mỗi index được push một lần và pop tối đa một lần → O(n) thời gian, O(n) bộ nhớ trong trường hợp xấu nhất',
        'Các ngày còn lại trên stack ở cuối giữ đáp án 0',
      ],
      answer: 'Lời giải đơn giản xem mọi ngày sau đó cho mỗi ngày, tức là O(n²). Thay vào đó tôi đi qua các ngày một lần và giữ một stack các index của những ngày chưa tìm được ngày ấm hơn. Vì một ngày ấm hơn bỏ mọi ngày lạnh hơn trước khi được push, nhiệt độ trên stack không bao giờ tăng từ đáy lên đỉnh. Với mỗi ngày mới `i`, khi nhiệt độ của nó cao hơn ngày ở đỉnh, ngày `j` ở đỉnh đó đã tìm được đáp án: tôi pop nó ra và ghi `i - j`. Rồi tôi push `i`, vì nó cũng đang chờ. Các ngày còn trên stack ở cuối không bao giờ gặp ngày ấm hơn, nên đáp án của chúng vẫn là 0. Mỗi index được push một lần và pop tối đa một lần, nên tổng mọi công việc là O(n), và stack tốn O(n) bộ nhớ khi nhiệt độ chỉ giảm dần.',
    },
  },
  primers: {
    'paren-end': 'Một ngoặc đóng kiểm tra ngoặc mở trên đỉnh. Nhưng có những ngoặc mở có thể không bao giờ gặp ngoặc đóng. Khi vòng lặp kết thúc, một ngoặc mở còn nằm trên stack nghĩa là gì?',
    'minstack-idea': [
      'Quét stack để tìm min là O(n). Thay vào đó, lưu sẵn đáp án **từ trước**: cạnh mỗi giá trị, lưu giá trị nhỏ nhất ở thời điểm đó.',
      '',
      '```python',
      'items = [(5, 5), (3, 3), (7, 3)]',
      'print(items[-1][1])        # 3',
      '```',
    ].join('\n'),
    'rpn-order': [
      'Stack trả lại phần tử **cuối cùng** trước. Nếu `a` được push trước `b`, `pop()` đầu tiên cho ra cái nào?',
      '',
      '```python',
      'stack = [10, 4]',
      'print(stack.pop(), stack.pop())  # 4 10',
      '```',
    ].join('\n'),
    'mono-cost': 'Đừng nhân hai vòng lặp. Đếm trên **toàn bộ lần chạy**: một index được push bao nhiêu lần, và pop bao nhiêu lần?',
    'fleet': 'Một xe chỉ bị làm chậm bởi xe **phía trước** nó. So thời gian tới đích, không so tốc độ: `(target - position) / speed`. Bạn cần biết về xe nào trước khi quyết định cho xe phía sau nó?',
    'stack-signal': 'Stack hợp khi thứ được mở **gần nhất** được xử lý trước: ngoặc lồng nhau, lời gọi hàm, undo. Đệ quy dùng call stack theo cùng cách, nên một vòng lặp với list của riêng bạn có thể thay nó.',
    'next-greater': [
      'Mỗi giá trị chờ trên stack tới giá trị lớn hơn đầu tiên bên phải nó. Một giá trị mới trả lời **mọi** giá trị nhỏ hơn đang chờ trên đỉnh. Lưu mỗi đáp án trong một dict theo chính giá trị đó:',
      '',
      '```python',
      'found = {3: 8}',
      'print(found.get(3, -1), found.get(5, -1))   # 8 -1',
      '```',
    ].join('\n'),
    'mono-explain': 'Trả lời ba điều: stack giữ gì (các index còn chờ, nhiệt độ giảm dần), điều gì làm bạn pop (một ngày ấm hơn), và vì sao tổng là O(n) (mỗi index vào một lần, ra một lần).',
  },
}
