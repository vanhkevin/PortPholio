import type { TestVi } from '../types'

export const NN_MICROGRAD_TEST_VI: TestVi = {
  choice: {
    derivative: {
      question: 'f(x) = x² và x = 5. Bạn nhích x từ 5 lên 5,001. f(x) thay đổi khoảng bao nhiêu?',
      options: ['Khoảng 0,01: độ dốc 10 nhân với cú nhích 0,001', 'Khoảng 0,001', 'Khoảng 25', 'Không thay đổi'],
      explain: '[[derivative|Đạo hàm]] của x² tại 5 là 10, nên một cú nhích 0,001 làm output dịch khoảng 10 × 0,001 = 0,01.',
    },
    'derivative-b': {
      options: ['12', '8', '4', '6'],
      explain: 'f(x) = x³ có độ dốc 3x², bằng 12 tại x = 2. Nhích x rồi chia cho h là đo được nó.',
    },
    'chain-rule': {
      question: '`e = a * b` với b = 4, và gradient của loss tại e là 3. Gradient tại a là bao nhiêu?',
      options: ['12', '7', '3', '0.75'],
      explain: '[[chain rule|Chain rule]] nhân lại: đạo hàm cục bộ de/da = b = 4, nhân với gradient từ phía trên là 3.',
    },
    'chain-rule-b': {
      question: 'Vì sao backpropagation không cần một công thức lớn cho cả network?',
      options: ['Chain rule dựng mỗi gradient từ các đạo hàm nhỏ của từng bước, nhân dọc theo đường đi', 'Neural network lúc nào cũng tuyến tính', 'PyTorch lưu sẵn công thức cho bạn', 'Nó nhích từng weight một thay vào đó'],
      explain: 'Mỗi node chỉ cần đạo hàm cục bộ của chính nó; chain rule nhân chúng lại dọc theo đường đi.',
    },
    'add-mul': {
      question: '`L = x * y` với x = 2 và y = 5, và L.grad = 1. x.grad và y.grad là bao nhiêu?',
      options: ['x.grad = 5 và y.grad = 2', 'x.grad = 2 và y.grad = 5', 'Cả hai bằng 1', 'Cả hai bằng 10'],
      explain: 'Với `*`, mỗi input nhận gradient nhân với input **kia**.',
    },
    'add-mul-b': {
      question: '`L = x + y` và L.grad bằng 3. Mỗi input nhận gradient bao nhiêu?',
      options: ['Mỗi cái 3: + chép nguyên gradient', 'Mỗi cái 1,5', 'Mỗi cái 0', 'x nhận 3 còn y nhận 0'],
      explain: 'Đạo hàm cục bộ của một tổng là 1 với cả hai input, nên cả hai nhận nguyên gradient.',
    },
    accumulate: {
      question: 'Trong micrograd, `y = x + x`, rồi `y.backward()`. Vì sao `_backward` phải dùng `+=` cho gradient?',
      options: ['x đi tới y bằng hai đường, và hai gradient phải cộng lại thành 2', 'Cho code ngắn hơn', 'Dùng = sẽ báo lỗi', 'Gradient lúc nào cũng phải tăng'],
      explain: 'Một giá trị được dùng nhiều lần sẽ nhận gradient từ mọi đường. Dùng `=` thì chỉ đường cuối cùng còn lại.',
    },
    'accumulate-b': {
      question: 'Trong vòng lặp train, bạn gọi `backward()` hai lần mà không đặt gradient về 0 ở giữa. Chuyện gì xảy ra?',
      options: ['Gradient của hai lần gọi cộng dồn, nên bước tiếp theo quá lớn', 'Không sao: lần gọi thứ hai thay lần thứ nhất', 'Python báo lỗi', 'Loss về lại 0'],
      explain: 'Vì gradient được cộng bằng +=, phải đặt chúng về 0 trước mỗi lượt backward (`zero_grad()` trong PyTorch).',
    },
    'gradient-descent': {
      question: 'w.grad bằng 2.0 và learning rate là 0.1. Một bước gradient descent làm gì?',
      options: ['w thành w − 0.2', 'w thành w + 0.2', 'w thành 0.2', 'w thành w − 2.0'],
      explain: '[[gradient descent|Gradient descent]] bước ngược chiều gradient: w −= 0.1 × 2.0.',
    },
    'gradient-descent-b': {
      question: 'Vì sao ta bước ngược chiều gradient?',
      options: ['Gradient chỉ về hướng loss tăng nhanh nhất, nên đi hướng ngược lại làm loss giảm', 'Không được phép bước theo chiều dương', 'Weight nhỏ hơn lúc nào cũng tốt hơn', 'Để tiết kiệm bộ nhớ'],
      explain: '[[gradient]] là hướng tăng dốc nhất. Ta muốn loss đi xuống.',
    },
    'learning-rate': {
      question: 'Loss của bạn đi 56, 280, 9.000 rồi thành inf. Nguyên nhân khả năng cao nhất là gì?',
      options: ['Learning rate quá lớn, nên bước nào cũng vượt quá đích', 'Learning rate quá nhỏ', 'Có quá nhiều dữ liệu', 'Network có quá ít layer'],
      explain: 'Với [[learning rate]] quá lớn, mỗi bước nhảy qua điểm thấp nhất tới một chỗ tệ hơn, và loss bùng nổ.',
    },
    'learning-rate-b': {
      options: ['196.7', '2.0', '0.0', '5.6'],
      explain: 'Đáp án đúng là w = 2, nhưng learning rate 0,2 vượt quá nó mỗi bước một xa hơn, nên w chạy mất.',
    },
  },
  code: {
    'nn-value-mul': {
      title: 'Hoàn thành bộ máy autograd',
      prompt: 'Lớp `Value` dưới đây đã cộng được. Hãy viết `__mul__` (kèm `_backward` của nó) và `backward()`, để `L.backward()` điền `.grad` cho mọi giá trị trong biểu thức. Nhớ: gradient dùng `+=`, và `backward()` phải đi qua các node theo thứ tự topo ngược.',
      hint: '`__mul__` giống `__add__`, nhưng mỗi input nhận `other.data * out.grad`. Trong `backward()`, dựng một list các node sao cho mỗi node đứng sau các con của nó (một DFS thêm node vào list sau khi đã thăm các con), đặt `self.grad = 1.0`, rồi gọi `_backward()` trên list theo chiều ngược.',
    },
  },
  explain: {
    'nn-backprop-explain': {
      question: 'Hãy giải thích backpropagation tìm gradient của loss cho mọi weight thế nào, và vì sao nó rẻ hơn rất nhiều so với nhích từng weight một.',
      points: [
        'Network là một đồ thị các phép tính đơn giản; lượt forward tính mọi giá trị và loss',
        'Bắt đầu ở loss với gradient bằng 1 và đi qua các node theo thứ tự topo ngược',
        'Ở mỗi node áp chain rule: đạo hàm cục bộ nhân với gradient từ phía trên (+ chép nguyên, * dùng input kia)',
        'Khi một giá trị đi vào nhiều node, gradient từ mọi đường được cộng lại',
        'Một lượt backward tốn khoảng bằng một lượt forward, còn nhích thì cần thêm một lượt forward cho mỗi weight',
      ],
      answer: 'Một neural network là một đồ thị các phép tính đơn giản như cộng, nhân và tanh. Lượt forward tính mọi giá trị từ input lên tới loss. Sau đó backpropagation bắt đầu ở loss với gradient bằng 1 và đi qua các node theo thứ tự topo ngược, để một node chỉ được xử lý sau mọi node dùng nó. Ở mỗi node nó áp chain rule: gradient từ phía trên được nhân với đạo hàm cục bộ của node rồi chuyển xuống các input. Với phép cộng, gradient được chép nguyên; với phép nhân, mỗi input nhận gradient nhân với input kia. Nếu một giá trị đi vào nhiều node, gradient từ mọi đường được cộng lại. Kết quả là gradient của mọi weight chỉ sau một lượt backward, tốn khoảng bằng một lượt forward. Nhích từng weight thì cần thêm một lượt forward cho mỗi weight, mà network thật có hàng triệu hay hàng tỉ weight.',
    },
  },
  primers: {},
}

export const NN_BIGRAM_TEST_VI: TestVi = {
  choice: {
    bigram: {
      question: 'Một model bigram dùng gì để đoán ký tự tiếp theo?',
      options: ['Chỉ ký tự ngay trước nó', 'Cả từ tính tới lúc đó', 'Hai ký tự tiếp theo', 'Một ký tự ngẫu nhiên ở phía trước'],
      explain: 'Model [[bigram]] chỉ có một ký tự ngữ cảnh: ký tự ngay trước.',
    },
    'bigram-b': {
      options: ['4', '3', '5', '2'],
      explain: '".ava" và "ava." xếp thành 4 cặp: (".", "a"), ("a", "v"), ("v", "a") và ("a", ".").',
    },
    'special-token': {
      question: 'Vì sao thêm `.` vào đầu và cuối mỗi tên?',
      options: ['Để model học được chữ nào hay mở đầu một tên và khi nào tên kết thúc', 'Để tên dài hơn', 'zip cần nó mới chạy', 'Nó thay cho dấu cách giữa họ và tên'],
      explain: 'Các cặp như (".", "a") dạy chữ cái đầu, còn các cặp như ("a", ".") dạy khi nào dừng.',
    },
    'special-token-b': {
      question: 'Khi sampling một tên mới, lúc nào bạn dừng?',
      options: ['Khi model chọn `.`, ký tự đánh dấu kết thúc', 'Sau năm ký tự', 'Khi gặp một nguyên âm', 'Khi hết số đếm'],
      explain: 'Dấu `.` ở cuối mỗi tên khi train dạy model khi nào một tên đã xong.',
    },
    normalize: {
      options: ['0.3', '3', '0.33', '0.1'],
      explain: 'Chia một số đếm cho tổng của hàng nó ra một xác suất: 3 / 10 = 0,3.',
    },
    'normalize-b': {
      question: 'Sau khi chia mọi số đếm cho tổng của hàng, điều gì đúng với mỗi hàng?',
      options: ['Các xác suất của nó cộng lại bằng 1', 'Giá trị lớn nhất của nó là 1', 'Mọi giá trị của nó bằng nhau', 'Nó cộng lại bằng số tên'],
      explain: 'Giờ mỗi hàng là một phân phối xác suất cho ký tự tiếp theo.',
    },
    nll: {
      question: 'Model A có loss 2,1 và model B có 2,6 trên cùng các tên mới. Model nào tốt hơn?',
      options: ['A: negative log likelihood thấp hơn nghĩa là nó gán nhiều xác suất hơn cho các ký tự thật', 'B: loss cao hơn thì tốt hơn', 'Hai cái như nhau', 'Không so được hai loss'],
      explain: '[[negative log likelihood]] là mức “bất ngờ” trung bình trước ký tự tiếp theo thật, nên càng thấp càng tốt.',
    },
    'nll-b': {
      options: ['0.693', '0.5', '-0.693', '2.0'],
      explain: 'Nếu model gán cho ký tự thật xác suất 0,5, loss của nó là −log(0,5) ≈ 0,693.',
    },
    smoothing: {
      question: 'Một tên trong bộ test có cặp ("z", "o"), cặp chưa từng xuất hiện khi train. Không có smoothing, loss sẽ ra sao?',
      options: ['Thành vô cực, vì log(0) là âm vô cùng', 'Thành 0', 'Không sao: cặp đó bị bỏ qua', 'Tăng gấp đôi'],
      explain: 'Không có [[smoothing]], cặp đó có xác suất 0, và một số hạng vô cực làm cả trung bình thành vô cực.',
    },
    'smoothing-b': {
      question: 'Vì sao cộng 1 vào mọi số đếm mà không phải 1.000?',
      options: ['Số đếm giả nhỏ để dữ liệu thật vẫn quyết định; số rất lớn làm mọi cặp gần như khả năng như nhau', '1.000 thì chậm hơn', 'Số đếm phải dưới 1.000', 'Không khác gì nhau'],
      explain: 'Số đếm giả càng lớn thì xác suất càng phẳng (càng đều).',
    },
    softmax: {
      options: ['[0.5, 0.5]', '[1.0, 1.0]', '[0.0, 1.0]', '[2.718, 2.718]'],
      explain: '[[logits]] bằng nhau cho xác suất bằng nhau: [[softmax]] chia mỗi exp cho tổng.',
    },
    'softmax-b': {
      question: 'Softmax làm gì với một list logits?',
      options: ['Lấy exp của từng cái rồi chia cho tổng, ra các xác suất dương cộng lại bằng 1', 'Giữ cái lớn nhất và đặt các cái còn lại bằng 0', 'Sắp xếp chúng', 'Lấy log của từng cái'],
      explain: '[[softmax|Softmax]] biến mọi số thực thành một phân phối xác suất và giữ nguyên thứ tự của chúng.',
    },
  },
  code: {
    'nn-smoothed-nll': {
      title: 'Train và chấm điểm một model bigram',
      prompt: 'Đếm các bigram của `words` (có `.` ở hai đầu mỗi từ). Với add-one smoothing trên 27 ký tự trong `ALPHABET`, xác suất `b` đi sau `a` là `(count(a, b) + 1) / (row_total(a) + 27)`. Trả về negative log likelihood trung bình của `word`, làm tròn 3 chữ số thập phân.',
      hint: 'Trước tiên dựng `counts` bằng `zip("." + w, w + ".")`. Tổng của một hàng là tổng các số đếm có ký tự đầu là `a`. Sau đó cộng `-math.log(p)` cho mỗi cặp của `word` rồi chia cho số cặp.',
    },
  },
  explain: {
    'nn-eval-lm': {
      question: 'Bạn kiểm tra một language model có tốt không bằng cách nào? Model ký tự của bạn có loss 2,4: điều đó nói lên gì?',
      points: [
        'Đo negative log likelihood trung bình (cross-entropy) trên dữ liệu held-out mà model chưa train',
        'Càng thấp càng tốt: đó là mức bất ngờ trung bình trước token tiếp theo thật',
        'So với một baseline: đoán đều cho log(kích thước vocabulary), khoảng 3,30 với 27 ký tự, nên 2,4 tốt hơn hẳn',
        'Loss khi train thấp hơn nhiều so với loss held-out nghĩa là overfitting',
        'Đọc thêm các mẫu sinh ra: con số và văn bản sinh ra phải kể cùng một câu chuyện',
      ],
      answer: 'Tôi sẽ đo negative log likelihood trung bình, tức là cross-entropy, trên dữ liệu held-out mà model chưa từng thấy khi train. Nó là mức bất ngờ trung bình trước token tiếp theo thật, nên càng thấp càng tốt, và 0 nghĩa là model luôn chắc chắn và luôn đúng. Một con số đứng một mình thì ít ý nghĩa, nên tôi so nó với một baseline: đoán đều trong 27 ký tự cho log 27, khoảng 3,30. Vì vậy loss 2,4 cho thấy model đã học được quy luật thật, nhưng vẫn còn chỗ để cải thiện. Tôi cũng so loss khi train với loss held-out: nếu loss train thấp hơn nhiều, model đang overfitting và học thuộc lòng. Cuối cùng tôi đọc vài mẫu sinh ra, vì loss và văn bản sinh ra phải kể cùng một câu chuyện.',
    },
  },
  primers: {},
}
