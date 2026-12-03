import type { TestVi } from '../types'

export const DSA_STACK_TEST_VI: TestVi = {
  choice: {
    'lifo-print': {
      options: ['4 [1, 2]', '1 [2, 4]', '3 [1, 2, 4]', '4 [1, 2, 3]'],
      explain: 'Sau vòng lặp stack là `[1, 2, 3]`. `pop()` bỏ 3, `append(4)` đặt 4 lên đỉnh, và `pop()` cuối lấy đỉnh lần nữa: 4. Vào sau, ra trước.',
    },
    'pop-front': {
      question: 'Vì sao stack không bao giờ nên dùng `list.pop(0)`?',
      options: ['Nó bỏ phần tử đầu và dịch mọi phần tử khác sang trái một chỗ: O(n)', 'Nó báo lỗi với list rỗng, còn `pop()` thì không', 'Nó trả về một bản sao, không phải phần tử', 'Nó chỉ dùng được với list số'],
      explain: 'List giữ các phần tử nằm cạnh nhau trong bộ nhớ. Lấy phần tử đầu nghĩa là phải dời mọi phần tử khác: O(n). `append` và `pop()` làm ở cuối: O(1).',
    },
    'paren-end': {
      question: 'Trong Valid Parentheses, vì sao ta kết thúc bằng `return not stack` thay vì `return True`?',
      options: ['Một dấu ngoặc mở còn lại trên stack là chưa bao giờ được đóng, như `"(("`', 'Để giải phóng bộ nhớ của stack', 'Vì `pop()` có thể đã thất bại', 'Để xử lý chuỗi có khoảng trắng'],
      explain: 'Mọi dấu đóng đều được kiểm tra trong vòng lặp, nhưng không ai kiểm tra các dấu mở còn đang chờ. Nếu còn sót cái nào, chuỗi không hợp lệ.',
    },
    'paren-trace': {
      options: ["['(']", '[]', "['{']", "['{', '(']"],
      explain: '`{[()]}` mở và đóng trọn vẹn, nên stack rỗng trở lại. Dấu `(` cuối được push và không bao giờ được đóng.',
    },
    'minstack-idea': {
      question: 'Min Stack trả về giá trị nhỏ nhất trong O(1) bằng cách nào?',
      options: ['Mỗi phần tử được lưu cùng giá trị nhỏ nhất của chính nó và mọi thứ bên dưới', 'Nó sắp xếp stack sau mỗi lần push', 'Nó giữ một biến `min` và cập nhật khi push và pop', 'Nó quét stack nhưng dừng sớm'],
      explain: 'Một biến là không đủ: sau khi pop giá trị nhỏ nhất, bạn sẽ không biết giá trị kế tiếp. Lưu “nhỏ nhất tới giờ” cùng mỗi phần tử nghĩa là đỉnh luôn biết đáp án, kể cả sau các lần pop.',
    },
    'rpn-div': {
      options: ['-4 -3', '-3 -3', '-4 -4', '-3 -4'],
      explain: '7 ÷ −2 = −3,5. `//` làm tròn **xuống** thành −4. `int()` cắt bỏ phần thập phân, tức là làm tròn **về phía 0**: −3. Evaluate RPN cần −3.',
    },
    'rpn-order': {
      question: 'Trong RPN, các token là `["10", "4", "-"]`. Khi gặp `-`, hai lần pop cho bạn gì?',
      options: ['Lần pop đầu: 4 (toán hạng bên phải), lần pop hai: 10: tính 10 - 4 = 6', 'Lần pop đầu: 10, lần pop hai: 4: tính 10 - 4', 'Lần pop đầu: 4, lần pop hai: 10: tính 4 - 10', 'Cả hai số cùng lúc, thứ tự bất kỳ'],
      explain: 'Số được push sau cùng nằm trên đỉnh, nên nó ra trước, và nó là vế **phải** của toán tử. Với `+` và `*` thứ tự không quan trọng; với `-` và `/` thì có.',
    },
    'mono-cost': {
      question: 'Daily Temperatures với monotonic stack có `while` bên trong `for`. Thời gian là bao nhiêu?',
      options: ['O(n): mỗi index được push một lần và pop tối đa một lần', 'O(n²): vòng while có thể chạy n lần cho mỗi ngày', 'O(n log n)', 'O(1)'],
      explain: 'Đếm công việc theo từng index thay vì theo vòng lặp: một lần push và tối đa một lần pop. Tức là tối đa 2n thao tác stack cho cả input.',
    },
    'mono-order': {
      question: 'Trong Daily Temperatures, điều gì đúng về nhiệt độ của các ngày trên stack, từ đáy lên đỉnh?',
      options: ['Chúng không bao giờ tăng: mỗi ngày không ấm hơn ngày bên dưới nó', 'Chúng luôn tăng', 'Chúng theo thứ tự ngẫu nhiên', 'Chúng đều bằng nhau'],
      explain: 'Một ngày ấm hơn pop mọi ngày lạnh hơn trước khi được push. Nên stack chỉ giữ các ngày còn đang chờ, từ ấm nhất (đáy) tới lạnh nhất (đỉnh): một [[monotonic stack]].',
    },
    'mono-trace': {
      options: ['[3]', '[0, 3]', '[0, 2, 3]', '[]'],
      explain: '60 chờ dưới 70. 65 pop 60 nhưng không pop 70. 80 pop 65 và 70. Chỉ còn ngày 3 đang chờ.',
    },
    fleet: {
      question: 'Trong Car Fleet, vì sao ta xét các xe **gần đích nhất trước**?',
      options: ['Một xe chỉ có thể bị làm chậm bởi các xe phía trước, nên các xe phía trước phải được quyết định trước', 'Vì chúng nhanh nhất', 'Để phép sắp xếp ổn định', 'Vì input đã được sắp xếp như vậy'],
      explain: 'Một xe có nhập đoàn hay không chỉ phụ thuộc đoàn ngay phía trước. Đi từ đầu về sau, bạn luôn biết thời gian tới đích của đoàn phía trước.',
    },
    'stack-signal': {
      question: 'Stack là công cụ tự nhiên cho việc nào?',
      options: ['Kiểm tra mọi thẻ HTML như `<div>` đều được đóng đúng thứ tự', 'Tìm đường ngắn nhất ra khỏi mê cung', 'Đếm mỗi từ xuất hiện bao nhiêu lần', 'Tìm hai số trong mảng đã sắp xếp có tổng bằng target'],
      explain: 'Cấu trúc lồng nhau “mở bây giờ, đóng sau” là dấu hiệu của stack. Mê cung là BFS với queue, đếm là hash map, cặp số trong mảng đã sắp xếp là two pointers.',
    },
    'lifo-print-b': {
      options: ['c c 2', 'c c 3', 'a c 2', 'c b 2'],
      explain: '`s[-1]` chỉ nhìn đỉnh (`"c"`), `pop()` bỏ nó ra và trả về nó, nên còn lại 2 phần tử. Python tính các đối số từ trái sang phải.',
    },
    'pop-front-b': {
      question: 'Bạn cần một **queue** (vào trước, ra trước) trong Python. Nên dùng gì?',
      options: ['`collections.deque` với `append` và `popleft()`, cả hai O(1)', 'List với `pop(0)`, là O(1)', 'List với `pop()`', 'Một set'],
      explain: '`list.pop(0)` dịch mọi phần tử: O(n). [[deque]] được xây cho cả hai đầu. `pop()` trên list sẽ cho bạn một stack, không phải queue.',
    },
    'paren-end-b': {
      question: 'Bạn quên kiểm tra cuối “stack rỗng chưa?” trong Valid Parentheses và chỉ `return True`. Giờ input nào bị chấp nhận sai?',
      options: ['`"(()"`', '`"())"`', '`"(]"`', '`")("`'],
      explain: '`"(()"` không bao giờ gặp dấu đóng sai, nên vòng lặp chạy hết, nhưng một `(` vẫn còn mở. Ba input còn lại thất bại trong vòng lặp: dấu đóng gặp stack rỗng hoặc sai cặp.',
    },
    'paren-trace-b': {
      options: ['1 False', '0 True', '1 True', '2 False'],
      explain: 'Hai `(` được push, một `)` pop một trong số đó. Còn lại một dấu mở, nên chuỗi không cân bằng.',
    },
    'minstack-idea-b': {
      options: ['(6, 4)', '(6, 2)', '(2, 2)', '(4, 4)'],
      explain: 'Các cặp là (4, 4), (6, 4), (2, 2), (5, 2). Hai lần pop bỏ (5, 2) và (2, 2). Giờ đỉnh là (6, 4): giá trị nhỏ nhất quay lại 4 mà không cần tìm kiếm.',
    },
    'rpn-div-b': {
      question: 'Trong Evaluate RPN các token là `["-9", "2", "/"]` và LeetCode mong đợi `-4`. Biểu thức nào cho ra nó?',
      options: ['`int(a / b)`', '`a // b`', '`math.floor(a / b)`', '`a % b`'],
      explain: '−9 ÷ 2 = −4,5. Làm tròn **về phía 0** cho −4: đó là `int()`. `//` và `math.floor` làm tròn **xuống** thành −5. `%` là phần dư.',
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
    'mono-order-b': {
      question: 'Vì sao stack của Daily Temperatures giữ **index** chứ không phải nhiệt độ?',
      options: ['Đáp án là số ngày, `i - j`, nên bạn cần vị trí của mỗi ngày đang chờ', 'Index tốn ít bộ nhớ hơn', 'Nhiệt độ không so sánh được', 'List Python không chứa được một số hai lần'],
      explain: 'Có index bạn lấy được nhiệt độ (`temps[j]`) **và** khoảng cách (`i - j`). Chỉ có nhiệt độ là bạn mất vị trí.',
    },
    'mono-trace-b': {
      options: ['[3, 1, 1, 0]', '[1, 1, 1, 0]', '[3, 2, 1, 0]', '[0, 1, 1, 0]'],
      explain: '40 được 45 trả lời sau một ngày; 45 và 50 được 60 trả lời. 50 chờ 3 ngày. 60 không bao giờ gặp ngày ấm hơn: 0.',
    },
    'fleet-b': {
      question: 'Car Fleet, `target = 10`. Xe A ở 8 với tốc độ 1, xe B ở 4 với tốc độ 3. Có bao nhiêu đoàn tới đích?',
      options: ['1', '2', '0', 'Tùy thứ tự của input'],
      explain: 'A cần (10 − 8) / 1 = 2 giờ. B cần (10 − 4) / 3 = 2 giờ. B đuổi kịp A đúng tại đích, tính là một đoàn. Thời gian của B không **lớn hơn** của A, nên không push đoàn mới.',
    },
    'stack-signal-b': {
      question: 'Một hàm duyệt cây thư mục bằng đệ quy và crash với `RecursionError` trên một cây rất sâu. Bạn dùng gì để viết lại nó thành vòng lặp?',
      options: ['Stack của riêng bạn (một list) chứa các thư mục còn phải thăm', 'Chỉ một set các thư mục đã thăm', 'Một list đã sắp xếp', 'Một dict từ độ sâu tới thư mục'],
      explain: 'Đệ quy dùng [[call stack]] cho bạn. Một vòng lặp với list của riêng bạn làm cùng việc đó (`append` các thư mục con, `pop` thư mục tiếp theo) nhưng không có giới hạn độ sâu.',
    },
  },
  code: {
    'remove-adjacent': {
      title: 'Remove All Adjacent Duplicates',
      prompt: 'Lặp lại việc xóa hai **chữ bằng nhau đứng cạnh nhau** cho tới khi không còn cặp nào, và trả về kết quả. `"abbaca"` → xóa `bb` → `"aaca"` → xóa `aa` → `"ca"`. O(n) với stack.',
      hint: 'Với mỗi chữ: nếu nó bằng đỉnh stack thì pop; ngược lại thì push. Cuối cùng join stack lại.',
    },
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
    'min-stack-design': {
      question: 'Thiết kế một stack hỗ trợ push, pop, top và get_min trong O(1). Rồi: bạn sẽ hỗ trợ thêm get_max thế nào, và nó tốn bao nhiêu bộ nhớ?',
      points: [
        'Lưu mỗi giá trị cùng giá trị nhỏ nhất của chính nó và mọi thứ bên dưới',
        'get_min đọc cặp ở đỉnh; pop tự động khôi phục giá trị nhỏ nhất cũ',
        'Một biến min duy nhất không đủ: sau khi pop giá trị nhỏ nhất bạn không biết giá trị kế tiếp',
        'get_max: lưu thêm giá trị thứ ba, lớn nhất tới giờ (hoặc giữ một stack thứ hai)',
        'Bộ nhớ: thêm O(n); mọi thao tác vẫn O(1)',
      ],
      answer: 'Tôi lưu các cặp trên một list bình thường: giá trị và giá trị nhỏ nhất tại thời điểm đó, tức là `min(value, giá trị nhỏ nhất của cặp bên dưới)`. `push`, `pop` và `top` làm ở cuối list, và `get_min` chỉ đọc phần thứ hai của cặp ở đỉnh: tất cả O(1). Một biến duy nhất cho giá trị nhỏ nhất là không đủ, vì sau khi pop giá trị nhỏ nhất tôi sẽ phải quét stack để tìm giá trị kế tiếp. Pop một cặp mang giá trị nhỏ nhất trước đó trở lại miễn phí. Để hỗ trợ thêm `get_max`, tôi lưu giá trị thứ ba, lớn nhất tới giờ, theo cùng cách. Chi phí là thêm O(n) bộ nhớ, một hoặc hai số thêm cho mỗi phần tử, và một phiên bản với min stack riêng chỉ lớn lên khi có giá trị nhỏ nhất mới có thể tiết kiệm được một phần.',
    },
  },
  primers: {
    'lifo-print': 'Stack là một chồng đĩa: bạn thêm lên đỉnh và lấy từ đỉnh. Trong list Python, **cuối** list là đỉnh.\n\n```python\npile = ["red"]\npile.append("blue")\nprint(pile[-1])      # blue\nprint(len(pile))     # 2\nprint(pile.pop())    # blue\nprint(pile)          # [\'red\']\n```\n\nNhìn (`[-1]`) để đĩa ở nguyên đó; `pop()` lấy nó đi. Vẽ chồng đĩa sau mỗi dòng, và nhớ rằng `print(a, b, c)` tính các giá trị từ trái sang phải.',
    'pop-front': 'List giữ các phần tử cạnh nhau, giống người ngồi trên các ghế đánh số. Nếu người ở ghế **cuối** rời đi, không ai khác phải di chuyển. Nếu người ở ghế **đầu** rời đi, mọi người khác phải làm gì để các ghế không bị trống chỗ?\n\nHàng người ở cửa hàng thì ngược lại: đến trước, phục vụ trước. Python có một cấu trúc riêng cho việc đó, vì cả hai đầu của nó đều rẻ.',
    'paren-end': 'Có hai lỗi khác nhau với dấu ngoặc:\n\n1. Một dấu đóng đến và **không có gì để khớp** với nó. Bạn nhận ra điều này giữa chừng văn bản.\n2. Có thứ được mở và **không ai quay lại** đóng nó. Khi nào bạn nhận ra được điều đó?\n\nVới mỗi input, đi qua nó và nói cái gì còn đang chờ trên stack khi văn bản kết thúc.',
    'paren-trace': 'Lập một bảng nhỏ hai cột, ký tự và stack sau ký tự đó. Dấu mở được push; dấu đóng bỏ dấu mở gần nhất.\n\n```python\nstack = []\nfor ch in "[[]":\n    if ch == "[":\n        stack.append(ch)\n    else:\n        stack.pop()\nprint(stack)          # [\'[\']\nprint(not [], not [1])  # True False\n```\n\n`not` trên một list hỏi “nó rỗng không?”.',
    'minstack-idea': 'Bạn leo một tòa tháp và ghi ở **mỗi tầng** nhiệt độ thấp nhất đo được tới giờ. Khi xuống một tầng, ghi chú ở tầng đó vẫn đúng, và bạn không phải đo lại gì.\n\nSo hai kế hoạch: một ghi chú cho cả tòa tháp, hay một ghi chú cho mỗi tầng. Cái nào vẫn đúng sau khi bạn rời tầng có giá trị thấp nhất? Để lần theo một stack như vậy, ghi mỗi mục thành một cặp: giá trị, và giá trị nhỏ nhất tới đây.',
    'rpn-div': 'Có hai cách cắt phần thập phân: **xuống** (về phía âm vô cùng) hoặc **về phía 0**. Với số dương chúng giống nhau; dưới 0 thì không.\n\n```python\nprint(5 // 2, int(5 / 2))     # 2 2\nprint(-5 // 2, int(-5 / 2))   # -3 -2\n```\n\nĐọc chậm dòng cuối: -2,5 nằm giữa -3 và -2. Rồi hỏi đề bài muốn hướng nào trong hai hướng đó.',
    'rpn-order': 'Trong Reverse Polish Notation các số đứng trước và toán tử đứng sau. Stack trả các số về theo thứ tự **ngược** với thứ tự chúng vào.\n\n```python\nstack = ["first", "second"]\nprint(stack.pop())   # second\nprint(stack.pop())   # first\n```\n\nVới `+` và `*` điều này không quan trọng. Với `-` và `/` hãy quyết định số nào nằm bên trái dấu.',
    'mono-cost': 'Vòng lặp trong vòng lặp không phải lúc nào cũng là n × n. Đừng nhân các vòng lặp: **đếm công việc theo từng phần tử**.\n\nHãy nghĩ tới một câu lạc bộ: mỗi khách vào một lần và ra tối đa một lần. Dù mười khách cùng ra một lúc, với n khách thì tổng cộng có thể có bao nhiêu lượt qua cửa? Để đếm trên một list cụ thể, đánh dấu mỗi phần tử khi nó vào và khi nó ra, và xem ai còn ở bên trong lúc cuối.',
    'mono-order': 'Trên stack là các ngày còn **chờ** một ngày ấm hơn. Một ngày mới trước hết cho về mọi ngày đang chờ mà lạnh hơn nó. Chỉ sau đó nó mới vào hàng chờ.\n\nVậy hãy hỏi: sau lượt dọn đó, ngày mới so với ngày ngay bên dưới nó thế nào? Và cho câu hỏi thứ hai: hãy xem **đáp án** cho một ngày được tạo từ gì. Chỉ một giá trị không cho biết nó đứng ở đâu.',
    'mono-trace': 'Lần theo bằng một bảng: index, giá trị, cái gì bị pop, stack sau đó. Stack giữ **index**, nên đổi mỗi index về giá trị của nó trước khi so.\n\n```python\nvals = [3, 1, 2]\nstack = []\nfor i, v in enumerate(vals):\n    while stack and vals[stack[-1]] < v:\n        stack.pop()\n    stack.append(i)\nprint(stack)   # [0, 2]\n```\n\nIndex 1 rời đi khi số 2 đến, vì 1 < 2. Index 0 ở lại, vì 3 không nhỏ hơn 2. Khi code cũng ghi đáp án, đó là khoảng cách giữa hai index.',
    fleet: 'Trên đường một làn không ai vượt được. Tính cho mỗi xe thời gian nó cần nếu chạy **một mình**: quãng đường còn lại ÷ tốc độ.\n\nVí dụ với số khác: một xe cách đích 6 km với tốc độ 2 cần 3 giờ; một xe cách 12 km với tốc độ 6 cần 2 giờ. Xe thứ hai sẽ tới sớm hơn, nhưng có xe ở phía trước nó. Chuyện gì xảy ra khi nó đuổi kịp?\n\nAi có thể ảnh hưởng tới ai: một xe phụ thuộc vào các xe phía trước hay phía sau? Điều đó cho bạn biết bắt đầu từ đâu.',
    'stack-signal': 'Hỏi một câu: **mình cần phần tử đang chờ nào tiếp theo?**\n\n- cái **gần nhất** → stack (undo, những thứ lồng nhau đóng theo thứ tự ngược)\n- cái **cũ nhất** → queue\n- bất kỳ cái nào, theo tên của nó → dict hoặc set\n\nMột hàm gọi chính nó cũng dùng stack, stack mà ngôn ngữ giữ cho bạn, và stack đó có kích thước giới hạn.',
    'remove-adjacent': 'Sau khi xóa một cặp, hai chữ vốn ở xa nhau có thể thành hàng xóm. Thay vì bắt đầu lại từ bên trái, hãy giữ những gì bạn có tới giờ trên một stack: đỉnh của nó luôn là **hàng xóm bên trái hiện tại**.\n\nVới mỗi chữ mới chỉ có hai trường hợp. Nói chúng thành lời trước khi code. Cuối cùng, các chữ thành văn bản lại bằng `join`:\n\n```python\nprint("".join(["h", "i"]))   # hi\n```',
    'next-greater': 'Mỗi giá trị chờ trên stack giá trị lớn hơn đầu tiên ở bên phải nó. Khi một giá trị mới đến, nó trả lời **mọi** giá trị nhỏ hơn đang chờ ở trên, lần lượt từng cái.\n\nVì các giá trị đều khác nhau, bạn có thể lưu mỗi đáp án vào dict dưới chính giá trị đó. Những giá trị không bao giờ có đáp án thì đơn giản là vắng mặt:\n\n```python\nfound = {3: 8}\nprint(found.get(3, -1), found.get(5, -1))   # 8 -1\n```',
    'mono-explain': 'Một lời giải thích rõ ràng có năm câu: brute force và chi phí của nó; **stack giữ gì** và theo thứ tự nào; chuyện gì xảy ra khi một ngày mới đến; vì sao tổng công việc nhỏ (đếm theo từng phần tử, không theo vòng lặp); và điều gì đúng với các ngày còn đang chờ ở cuối.\n\nNói một ví dụ nhỏ với ba nhiệt độ trong lúc giải thích. Nó giúp cả bạn lẫn người nghe.',
    'min-stack-design': 'Trong câu hỏi thiết kế, trước hết hãy cho thấy vì sao **ý tưởng hiển nhiên thất bại**. Thử đi: một biến cho giá trị nhỏ nhất, push 5, push 2, pop. Giờ bạn biết gì?\n\nRồi đưa ra cấu trúc của bạn, đi qua mọi thao tác, và nói thời gian và bộ nhớ thêm của nó. Với câu hỏi tiếp theo, hãy hỏi liệu ý tưởng của bạn có cần đổi gì không, hay chỉ cần dùng thêm một lần nữa.',
  },
}
