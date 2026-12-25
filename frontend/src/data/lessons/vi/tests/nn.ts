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
      options: ['Chain rule kết hợp đạo hàm nhỏ của từng bước lại', 'Mạng neural luôn chỉ là một đường thẳng, nên độ dốc của nó là cố định', 'PyTorch lưu sẵn công thức cho bạn', 'Nó nhích từng weight một và đo lại loss sau mỗi lần nhích như vậy'],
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
      options: ['x đi tới y bằng hai đường, và hai gradient phải cộng lại thành 2', 'Dùng = thì chậm hơn, vì Python phải tạo ra một object mới mỗi lần gán giá trị', 'Dùng = sẽ báo lỗi', 'Trong lúc backward thì gradient chỉ được phép tăng lên chứ không bao giờ được nhỏ đi'],
      explain: 'Một giá trị được dùng nhiều lần sẽ nhận gradient từ mọi đường. Dùng `=` thì chỉ đường cuối cùng còn lại.',
    },
    'accumulate-b': {
      question: 'Trong vòng lặp train, bạn gọi `backward()` hai lần mà không đặt gradient về 0 ở giữa. Chuyện gì xảy ra?',
      options: ['Gradient của hai lần gọi cộng dồn, nên bước tiếp theo quá lớn', 'Không sao cả: lần gọi thứ hai thay thế toàn bộ gradient của lần gọi thứ nhất', 'Python báo lỗi, vì mỗi graph chỉ được phép dùng đúng một lần duy nhất', 'Loss về lại 0'],
      explain: 'Vì gradient được cộng bằng +=, phải đặt chúng về 0 trước mỗi lượt backward (`zero_grad()` trong PyTorch).',
    },
    'gradient-descent': {
      question: 'w.grad bằng 2.0 và learning rate là 0.1. Một bước gradient descent làm gì?',
      options: ['w thành w − 0.2', 'w thành w + 0.2', 'w thành 0.2', 'w thành w − 2.0'],
      explain: '[[gradient descent|Gradient descent]] bước ngược chiều gradient: w −= 0.1 × 2.0.',
    },
    'gradient-descent-b': {
      question: 'Vì sao ta bước ngược chiều gradient?',
      options: ['Gradient chỉ về hướng loss tăng nhanh nhất, nên đi hướng ngược lại làm loss giảm', 'Một bước đi theo chiều gradient sẽ làm learning rate thành số âm, mà điều đó không được phép', 'Weight nhỏ hơn thì luôn tốt hơn, và hướng này lúc nào cũng làm cho các weight nhỏ lại', 'Để tiết kiệm bộ nhớ'],
      explain: '[[gradient]] là hướng tăng dốc nhất. Ta muốn loss đi xuống.',
    },
    'learning-rate': {
      question: 'Loss của bạn đi 56, 280, 9.000 rồi thành inf. Nguyên nhân khả năng cao nhất là gì?',
      options: ['Learning rate quá lớn, nên bước nào cũng vượt quá đích', 'Learning rate quá nhỏ, nên các bước đi mãi mà không tới được đâu cả', 'Có quá nhiều dữ liệu training so với một mạng có kích thước như thế này', 'Network có quá ít layer'],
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
      options: ['Để model học được chữ nào hay mở đầu một tên và khi nào tên kết thúc', 'Để mọi tên đều dài bằng nhau, vì bảng đếm bắt buộc phải như vậy mới dùng được', 'zip cần nó mới chạy', 'Nó thay cho khoảng trắng nằm giữa tên và họ của mỗi người ở trong danh sách'],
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
      options: ['A: nó cho các ký tự thật xác suất cao hơn', 'B: loss cao hơn nghĩa là model chắc chắn hơn về các câu trả lời của nó', 'Hai cái như nhau', 'Không biết được: loss chỉ có ý nghĩa khi tính trên các tên trong training'],
      explain: '[[negative log likelihood]] là mức “bất ngờ” trung bình trước ký tự tiếp theo thật, nên càng thấp càng tốt.',
    },
    'nll-b': {
      options: ['0.693', '0.5', '-0.693', '2.0'],
      explain: 'Nếu model gán cho ký tự thật xác suất 0,5, loss của nó là −log(0,5) ≈ 0,693.',
    },
    smoothing: {
      question: 'Một tên trong bộ test có cặp ("z", "o"), cặp chưa từng xuất hiện khi train. Không có smoothing, loss sẽ ra sao?',
      options: ['Thành vô cực, vì log(0) là âm vô cùng', 'Nó thành 0, vì một cặp không có lượt đếm nào thì không gây ra lỗi nào', 'Không có gì đổi, vì những cặp không có lượt đếm nào thì được bỏ qua', 'Tăng gấp đôi'],
      explain: 'Không có [[smoothing]], cặp đó có xác suất 0, và một số hạng vô cực làm cả trung bình thành vô cực.',
    },
    'smoothing-b': {
      question: 'Vì sao cộng 1 vào mọi số đếm mà không phải 1.000?',
      options: ['Số đếm giả quá lớn sẽ che mất dữ liệu thật', '1.000 thì chậm hơn', 'Số đếm lớn hơn 1.000 thì không còn vừa trong một ô của bảng nữa', 'Không khác gì nhau'],
      explain: 'Số đếm giả càng lớn thì xác suất càng phẳng (càng đều).',
    },
    softmax: {
      options: ['[0.5, 0.5]', '[1.0, 1.0]', '[0.0, 1.0]', '[2.718, 2.718]'],
      explain: '[[logits]] bằng nhau cho xác suất bằng nhau: [[softmax]] chia mỗi exp cho tổng.',
    },
    'softmax-b': {
      question: 'Softmax làm gì với một list logits?',
      options: ['Biến chúng thành các xác suất dương có tổng bằng 1', 'Giữ logit lớn nhất thành 1 và đặt mọi logit còn lại thành đúng 0 hết', 'Sắp xếp chúng', 'Lấy log của từng số một rồi đổi dấu của kết quả vừa nhận được'],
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

export const NN_MLP_TEST_VI: TestVi = {
  choice: {
    context: {
      question: 'Với ngữ cảnh 3 ký tự, tên "ava" cho bao nhiêu ví dụ train?',
      options: ['4: một cho mỗi ký tự và một cho điểm kết thúc', '3', '5', '1'],
      explain: 'Mỗi ký tự của "ava." làm đích đúng một lần: "..." → a, "..a" → v, ".av" → a, "ava" → ".".',
    },
    'context-b': {
      options: ['ab', '..', '.a', 'b.'],
      explain: 'Mỗi lần, cửa sổ bỏ ký tự đầu và thêm ký tự mới vào cuối.',
    },
    embedding: {
      question: 'Bảng C trong model này là gì?',
      options: ['Một bảng học được, mỗi ký tự một dòng số ngắn', 'Số lần mà mỗi cặp ký tự xuất hiện trong danh sách các tên dùng để train', 'Một bảng one-hot cố định, giữ nguyên không đổi trong suốt quá trình training', 'Danh sách tên dùng để train'],
      explain: 'C chứa một [[embedding]] cho mỗi ký tự. Các số của nó bắt đầu ngẫu nhiên và được train như mọi weight khác.',
    },
    'embedding-b': {
      question: 'Vì sao embedding giúp được với một ngữ cảnh model chưa từng thấy?',
      options: ['Các ký tự giống nhau có vector giống nhau, nên ngữ cảnh mới trông giống những cái model đã biết', 'Bảng này lưu mọi context từng xuất hiện, nên với model thì không có gì thực sự là mới cả', 'Chúng làm model bỏ qua ngữ cảnh', 'Chúng thay thế hàm loss'],
      explain: 'Vì các token giống nhau có [[embedding]] giống nhau, điều học được truyền từ token này sang token kia.',
    },
    'hidden-layer': {
      question: 'Ngữ cảnh là 3 ký tự và mỗi embedding có 10 số. Hidden layer nhận bao nhiêu input?',
      options: ['30', '13', '10', '3'],
      explain: 'Ba embedding được ghép cạnh nhau: 3 × 10 = 30 số.',
    },
    'hidden-layer-b': {
      question: 'Mỗi neuron của hidden layer tính gì?',
      options: ['Tổng có trọng số của mọi input cộng một bias, rồi qua tanh', 'Số lần mà một cặp ký tự nào đó xuất hiện ở trong context đang xét', 'Softmax của tất cả input, sao cho các output của nó cộng lại đúng bằng 1', 'Trung bình của các embedding'],
      explain: 'Một [[hidden layer]] là nhiều neuron song song, mỗi neuron cùng một kiểu tổng có trọng số rồi tanh.',
    },
    'param-count': {
      question: 'Hidden layer có 200 neuron và có 27 ký tự. W2 có bao nhiêu weight (không tính b2)?',
      options: ['5,400', '227', '200', '27'],
      explain: 'W2 nối mỗi neuron ẩn với mỗi logit output: 200 × 27.',
    },
    'param-count-b': {
      question: 'Trong model 11.897 tham số (27 ký tự, 10 số mỗi embedding, ngữ cảnh 3, 200 neuron ẩn), phần nào lớn nhất?',
      options: ['W1, weight của hidden layer: 30 × 200 = 6.000', 'C, bảng embedding: 270', 'b1: 200', 'b2: 27'],
      explain: 'Các ma trận weight chứa phần lớn tham số; bias và bảng embedding nhỏ thì không đáng kể bên cạnh chúng.',
    },
    minibatch: {
      question: 'Vì sao mỗi bước train trên minibatch ngẫu nhiên 32 ví dụ thay vì cả 228.000 ví dụ?',
      options: ['Mỗi bước rẻ hơn rất nhiều, và gradient hơi nhiễu vẫn chỉ về gần đúng hướng', 'Một minibatch cho gradient giống hệt như toàn bộ dữ liệu, mà lại phải lưu ít con số hơn nhiều', 'Toàn bộ dữ liệu không vừa trong list Python', 'Minibatch bỏ được nhu cầu có loss'],
      explain: 'Gradient của một [[minibatch]] là một ước lượng. Nhiều bước rẻ, hơi nhiễu thắng vài bước chính xác.',
    },
    'minibatch-b': {
      question: 'So với gradient của cả bộ dữ liệu, gradient của một minibatch là…',
      options: ['Một ước lượng hơi nhiễu: gần đúng, nhưng mỗi batch lệch một chút khác nhau', 'Luôn giống hệt nhau, vì batch nào cũng chứa cùng một số lượng tên như nhau', 'Lúc nào cũng bằng 0', 'Luôn lớn hơn rất nhiều, vì một batch nhỏ thì có loss trên mỗi tên cao hơn'],
      explain: 'Một [[minibatch]] ngẫu nhiên lấy mẫu dữ liệu, nên gradient của nó dao động quanh gradient đầy đủ.',
    },
    'data-split': {
      question: 'Training loss 2,3 và dev loss 2,3, cả hai vẫn còn cao. Bạn nên thử gì trước?',
      options: ['Một model lớn hơn: nó không học thuộc, nó quá nhỏ để học thêm', 'Một model nhỏ hơn: nó đang học thuộc các tên trong training và làm sai với tên mới', 'Train luôn trên cả test set, để model được nhìn thấy nhiều tên hơn trước', 'Dừng train ngay'],
      explain: 'Hai loss không chênh nhau nghĩa là không có [[overfitting]]. Model thiếu sức chứa, nên hãy cho nó lớn hơn.',
    },
    'data-split-b': {
      question: 'Dev set dùng để làm gì?',
      options: ['Chọn các thiết lập như hidden size và learning rate, mà không đụng tới tập test', 'Train các weight thêm một lần thứ hai, sau khi model đã học xong toàn bộ training set', 'Làm tập train lớn hơn', 'Không làm gì: nó là bản sao của tập test'],
      explain: '[[dev set|Dev set]] dẫn đường cho các lựa chọn của bạn; tập test để nguyên cho một con số cuối cùng trung thực.',
    },
  },
  code: {
    'nn-mlp-loss': {
      title: 'Một lượt forward của MLP',
      prompt: 'Ghép embedding của các ký tự trong `context` (các dòng của `C`, theo thứ tự của `chars`), áp hidden layer `tanh(x · W1 + b1)`, rồi output layer `h · W2 + b2` để được logits. Trả về negative log likelihood của `target`, làm tròn 3 chữ số thập phân. `W1[i][j]` là weight từ input `i` tới neuron ẩn `j`; `W2[j][k]` từ neuron ẩn `j` tới logit `k`.',
      hint: '`x = [v for ch in context for v in C[chars.index(ch)]]`. Rồi `h[j] = tanh(sum(x[i] * W1[i][j]) + b1[j])` và `logits[k] = sum(h[j] * W2[j][k]) + b2[k]`. Kết thúc bằng softmax và `-log`.',
    },
  },
  explain: {
    'nn-mlp-explain': {
      question: 'Hãy giải thích model ngôn ngữ MLP đoán ký tự tiếp theo từ ba ký tự gần nhất thế nào, và vì sao nó làm tốt hơn một bảng đếm.',
      points: [
        'Mỗi ký tự trong 3 ký tự ngữ cảnh được tra trong một bảng embedding học được, và các vector được ghép lại',
        'Một hidden layer (weight, bias, tanh) trộn chúng, và một output layer cho một logit cho mỗi ký tự',
        'Softmax biến logits thành xác suất; train hạ negative log likelihood bằng backpropagation trên các minibatch',
        'Một bảng đếm cho 3 ký tự sẽ cần 27³ dòng, phần lớn trống',
        'Ký tự giống nhau có embedding giống nhau, nên network khái quát được cho ngữ cảnh chưa từng gặp y hệt',
      ],
      answer: 'Model lấy ba ký tự gần nhất và tra từng ký tự trong một bảng embedding học được, nên mỗi ký tự thành một vector ngắn; ba vector được ghép thành một input. Một hidden layer có weight, bias và tanh trộn chúng lại, và một output layer cho một logit cho mỗi ký tự có thể đi tiếp. Softmax biến logits thành xác suất, và việc train hạ negative log likelihood của ký tự tiếp theo thật bằng backpropagation và gradient descent trên các minibatch ngẫu nhiên. Một bảng đếm với ngữ cảnh ba ký tự sẽ cần 27 mũ 3, khoảng 20.000 dòng, và phần lớn không bao giờ gặp, nên nó chẳng nói được gì về ngữ cảnh mới. Network thì chia sẻ điều nó học: các ký tự giống nhau có embedding giống nhau, nên một ngữ cảnh chưa từng gặp y hệt vẫn được đoán hợp lý. Vì thế nó đạt dev loss thấp hơn rõ so với bigram đếm.',
    },
  },
  primers: {},
}

export const NN_TRAINING_HEALTH_TEST_VI: TestVi = {
  choice: {
    'initial-loss': {
      question: 'Một model mới chọn giữa 10 lớp và chưa biết gì. Ở bước 0 bạn chờ loss khoảng bao nhiêu?',
      options: ['Khoảng log(10) ≈ 2,3', 'Khoảng 0', 'Khoảng 10', 'Khoảng 0,1'],
      explain: 'Một model chưa chắc chắn cho mỗi lớp khoảng 1/10, nên loss là −log(1/10) = log(10).',
    },
    'initial-loss-b': {
      question: 'Loss đầu tiên là 27 thay vì khoảng 3,3. Cách sửa thường dùng là gì?',
      options: ['Khởi tạo weight của output layer nhỏ và bias bằng 0', 'Tăng learning rate, để những bước đầu tiên kéo loss xuống nhanh hơn', 'Thêm dữ liệu train', 'Train với số bước nhiều gấp mười lần, cho tới khi loss xuống tới đó'],
      explain: 'Logits ban đầu lớn làm model sai một cách tự tin. Weight output nhỏ làm nó bắt đầu ở trạng thái chưa chắc chắn.',
    },
    saturation: {
      options: ['0.01', '0.995', '1.0', '0.0'],
      explain: 'tanh(3) ≈ 0,995, nên đạo hàm cục bộ 1 − t² chỉ khoảng 0,01: rất ít gradient đi qua được.',
    },
    'saturation-b': {
      question: 'Dead neuron là gì?',
      options: ['Một tanh bị kẹt ở −1 hoặc 1 với mọi ví dụ, nên không có gradient đi qua nó', 'Một neuron có mọi weight đều đúng bằng 0 lúc bắt đầu, nên chưa bao giờ được dùng khi training', 'Một neuron trong output layer', 'Một neuron đã bị PyTorch gỡ khỏi mạng, vì weight của nó quá nhỏ nên không còn quan trọng gì'],
      explain: 'Một [[dead neuron]] có đạo hàm cục bộ gần 0 ở mọi nơi, nên weight của nó không bao giờ đổi.',
    },
    'init-scale': {
      question: 'Một neuron có 400 input. Bạn chia weight ngẫu nhiên ban đầu của nó cho bao nhiêu (trước hệ số của tanh)?',
      options: ['20, căn bậc hai của 400', '400', '2', 'Không chia: weight ngẫu nhiên là ổn'],
      explain: 'Chia cho căn bậc hai của fan-in giữ độ trải của tổng gần 1.',
    },
    'init-scale-b': {
      question: 'Nếu không co lại, vì sao tổng của một neuron nhiều input lại lớn như vậy?',
      options: ['Nhiều tích ngẫu nhiên cộng lại làm giá trị trải rất rộng', 'Python cộng số sai', 'tanh làm cho mọi tổng lớn thêm trước khi chuyển nó sang layer kế tiếp', 'Bias quá lớn'],
      explain: 'Với 100 input, tổng trải rộng gấp khoảng √100 = 10 lần một input.',
    },
    batchnorm: {
      options: ['[-1.0, 0.0, 1.0]', '[1.0, 2.0, 3.0]', '[0.0, 0.0, 0.0]', '[-2.0, 0.0, 2.0]'],
      explain: '[[batch normalization|Batch normalization]] bắt đầu bằng việc trừ mean của batch, ở đây là 2.0.',
    },
    'batchnorm-b': {
      question: 'Lúc inference với một ví dụ, batch norm dùng gì làm mean và variance?',
      options: ['Các trung bình chạy dần đã lưu trong lúc train', 'Giá trị của chính ví dụ đó', 'Luôn là 0 và 1', 'Một batch ngẫu nhiên mới'],
      explain: 'Một ví dụ thì không có batch để lấy trung bình, nên layer dùng thống kê nó đã giữ khi train.',
    },
    'gradient-check': {
      question: 'Gradient bạn tự viết ra 0,69, nhưng độ dốc tính số ra 1,07. Bạn kết luận gì?',
      options: ['Công thức backward có lỗi', 'Độ dốc tính số lúc nào cũng sai', 'Learning rate quá cao', 'Mọi thứ ổn: chỉ cần cùng dấu'],
      explain: '[[gradient check|Gradient check]] so hai con số này. Lệch lớn như vậy nghĩa là có một đạo hàm cục bộ sai.',
    },
    'gradient-check-b': {
      question: 'Vì sao dùng (f(x + h) − f(x − h)) / 2h cho gradient check?',
      options: ['Hiệu đối xứng chính xác hơn nhiều so với cú nhích một phía', 'Nó nhanh hơn, vì chỉ gọi f đúng một lần thay vì phải gọi hai lần cho mỗi weight', 'Nó không cần gọi f', 'Nó cho luôn cả đạo hàm bậc hai, nên tìm được hai lỗi sai cùng một lúc'],
      explain: 'Bản đối xứng triệt tiêu phần lớn sai số mà độ dốc một phía mắc phải.',
    },
    hierarchy: {
      options: ["['ab', 'cd']", "['abcd']", "['a', 'b', 'c', 'd']", "['ab', 'bc', 'cd']"],
      explain: 'Một bước gộp ghép các phần cạnh nhau thành cặp, nên 4 mảnh thành 2.',
    },
    'hierarchy-b': {
      question: 'Nếu gộp các phần cạnh nhau theo cặp, kiểu WaveNet, ngữ cảnh 16 ký tự cần bao nhiêu layer?',
      options: ['4', '16', '8', '2'],
      explain: '16 → 8 → 4 → 2 → 1: bốn bước gộp, log₂(16).',
    },
  },
  code: {
    'nn-batchnorm-layer': {
      title: 'Một layer batch norm',
      prompt: '`rows` là một minibatch: mỗi ví dụ là một list giá trị feature. Chuẩn hóa mỗi feature (cột) trên cả batch: trừ mean của nó, chia cho `sqrt(variance + eps)` (population variance), rồi nhân với `gamma[j]` và cộng `beta[j]`. Trả về các dòng mới, mỗi giá trị làm tròn 3 chữ số thập phân.',
      hint: 'Làm từng cột một: `col = [r[j] for r in rows]`, tính mean và variance của nó, rồi ghi từng giá trị đã chuẩn hóa vào một bảng mới cùng kích thước.',
    },
  },
  explain: {
    'nn-debug-training': {
      question: 'Network sâu mới của bạn bắt đầu với loss 20 trên bài toán 27 lớp rồi gần như không giảm. Hãy nói bạn sẽ kiểm tra gì và sửa thế nào.',
      points: [
        'So loss đầu tiên với log(27) ≈ 3,3: 20 nghĩa là output layer đang sai một cách tự tin, nên khởi tạo weight nhỏ và bias bằng 0',
        'Xem các activation ẩn: nhiều tanh ở ±1 là bị bão hòa và gần như không cho gradient đi qua',
        'Co weight ban đầu theo 1 / sqrt(fan-in) (Kaiming, kèm hệ số của tanh)',
        'Thêm batch normalization (hoặc LayerNorm) để các layer sâu giữ độ trải khỏe mạnh',
        'Nếu backward pass tự viết tay, chạy gradient check; sau đó mới chỉnh learning rate',
      ],
      answer: 'Trước hết tôi so loss ban đầu với mức của một model chưa chắc chắn: log 27, khoảng 3,3. Loss 20 nghĩa là output layer đang sai một cách tự tin, nên tôi khởi tạo weight của nó nhỏ và bias bằng 0. Tiếp theo tôi xem các hidden layer: nếu nhiều tanh nằm ở âm một hoặc một, chúng đã bão hòa, đạo hàm cục bộ gần 0 và gần như không có gradient chảy ngược, nên các layer đầu gần như không học. Nguyên nhân thường gặp là weight ban đầu quá lớn, nên tôi co chúng theo một chia căn bậc hai của fan-in, tức khởi tạo Kaiming, kèm hệ số 5/3 cho tanh. Với network sâu tôi thêm batch normalization, hoặc LayerNorm, để mỗi layer giữ độ trải khỏe mạnh khi train. Nếu tôi tự viết backward pass, tôi chạy gradient check so với độ dốc tính số. Chỉ sau đó tôi mới chỉnh learning rate.',
    },
  },
  primers: {},
}

export const NN_GPT_TEST_VI: TestVi = {
  choice: {
    'next-token': {
      question: 'Một đoạn 9 token được chia thành x (8 token đầu) và y (8 token cuối). Nó chứa bao nhiêu ví dụ train?',
      options: ['8: một cho mỗi độ dài ngữ cảnh từ 1 tới 8', '1', '9', '64'],
      explain: 'Vị trí t của x đoán y[t] từ x[0..t], nên 8 vị trí cho 8 ví dụ.',
    },
    'next-token-b': {
      options: ['4 4', '5 4', '4 2', '5 2'],
      explain: 'x bỏ token cuối còn y bỏ token đầu, nên cả hai có 4 token và y[1] là token thứ ba của đoạn.',
    },
    'causal-mask': {
      question: 'Vì sao một token GPT không được nhìn các token phía sau nó?',
      options: ['Khi model viết, các token sau chưa tồn tại, nên train không được cho nó ăn gian', 'Các token phía sau tốn quá nhiều bộ nhớ, nên GPT cắt chúng đi để việc training rẻ hơn', 'Token phía sau lúc nào cũng là padding', 'Softmax chỉ chạy trên token phía trước'],
      explain: '[[causal mask]] làm cho việc train khớp với lúc sinh chữ, khi chỉ biết quá khứ.',
    },
    'causal-mask-b': {
      options: ['[2.0, 3.0, 4.0]', '[4.0, 4.0, 4.0]', '[2.0, 4.0, 6.0]', '[6.0, 5.0, 4.0]'],
      explain: 'Mỗi vị trí chỉ lấy trung bình của chính nó và các vị trí trước nó.',
    },
    attention: {
      question: 'Trong self-attention, điều gì quyết định token t lấy bao nhiêu từ một token s đứng trước?',
      options: ['Tích vô hướng của query của t với key của s, sau khi co nhỏ và qua softmax', 's nằm gần t tới mức nào trong câu: token gần nhất lúc nào cũng được phần lớn nhất', 'Value của t', 'Một phần cố định: token nào đứng trước cũng góp cho token t cùng một lượng như nhau'],
      explain: 'Trong [[self-attention]], điểm query–key được softmax đổi thành trọng số, quyết định cách trộn các value.',
    },
    'attention-b': {
      question: 'Value vector của một token chứa gì?',
      options: ['Thứ token đó chuyển đi cho các token attend tới nó', 'Thứ mà token đang tìm kiếm ở trong các token đứng trước nó', 'Vị trí của token', 'Xác suất để chính token này là token tiếp theo ở trong văn bản'],
      explain: 'Query và key quyết định trọng số; value là thứ thật sự được trộn.',
    },
    'attention-scale': {
      question: 'Vì sao điểm attention được chia cho √(head size)?',
      options: ['Để softmax không trở nên gần như one-hot', 'Để code chạy nhanh hơn', 'Để mọi điểm số luôn dương, vì softmax bắt buộc phải như vậy', 'Để các trọng số cộng lại bằng 1'],
      explain: 'Co nhỏ giữ softmax mềm lúc đầu train, giống như giữ tanh ra khỏi vùng phẳng.',
    },
    'attention-scale-b': {
      options: ['[0.25, 0.25, 0.25, 0.25]', '[1.0, 0.0, 0.0, 0.0]', '[0.0, 0.0, 0.0, 0.0]', '[0.4, 0.3, 0.2, 0.1]'],
      explain: 'Điểm bằng nhau cho trọng số bằng nhau. Điểm nhỏ, gần nhau giữ softmax mềm.',
    },
    positional: {
      question: 'Không có position embedding, self-attention biết gì về thứ tự các token?',
      options: ['Không gì cả: nó chỉ so các vector, nên coi các token như một tập hợp', 'Mọi thứ: thứ tự của các token vốn đã nằm sẵn trong các phép dot product rồi', 'Chỉ biết token nào đứng đầu, vì phía trước nó không có token nào khác cả', 'Chỉ biết token nào đứng cuối'],
      explain: 'Một [[positional embedding]] được cộng vào mỗi token để thứ tự hiện ra.',
    },
    'positional-b': {
      question: 'GPT cho model biết vị trí của mỗi token bằng cách nào?',
      options: ['Cộng một position embedding học được vào mỗi token embedding', 'Nó sắp xếp các token theo id trước khi đưa vào attention layer đầu tiên', 'Nó viết số thứ tự vị trí vào trong văn bản, ngay phía trước mỗi token', 'Attention đã tự biết'],
      explain: 'Một bảng vector học được, mỗi vị trí một vector, được cộng vào trước block đầu tiên.',
    },
    'transformer-block': {
      question: 'Một residual connection tính gì?',
      options: ['x + f(x): output của layer được cộng vào input của nó', 'Chỉ f(x): input x chỉ được dùng để chọn ra layer nào sẽ chạy', 'x × f(x)', 'Trung bình của x và f(x), tính trên mọi ví dụ có trong batch'],
      explain: '[[residual connection|Residual connection]] cho gradient một đường thẳng xuyên qua chồng block sâu.',
    },
    'transformer-block-b': {
      question: 'Gấp đôi độ dài ngữ cảnh thì công việc attention lớn lên khoảng bao nhiêu?',
      options: ['Khoảng 4 lần: mỗi token chấm điểm mọi token đứng trước', 'Khoảng 2 lần', 'Như cũ', 'Khoảng 8 lần'],
      explain: 'Attention so mọi cặp vị trí, nên chi phí tăng theo bình phương độ dài.',
    },
  },
  code: {
    'nn-causal-attention': {
      title: 'Một head causal self-attention',
      prompt: '`q`, `k` và `v` chứa một vector cho mỗi token. Với mỗi vị trí `t`, chấm điểm mọi vị trí `s <= t` bằng `dot(q[t], k[s]) / sqrt(d)` (d = độ dài một query), softmax các điểm, và trả về tổng có trọng số của `v[s]`. Trả về một vector output cho mỗi token, mỗi số làm tròn 2 chữ số thập phân.',
      hint: 'Với mỗi `t`: `scores = [dot(q[t], k[s]) / math.sqrt(d) for s in range(t + 1)]`, rồi softmax (trừ max trước khi `exp`), rồi cộng `w[s] * v[s][j]` cho từng thành phần `j`.',
    },
  },
  explain: {
    'nn-attention-explain': {
      question: 'Hãy giải thích self-attention hoạt động thế nào trong GPT và transformer block thêm gì xung quanh nó.',
      points: [
        'Mỗi token tạo một query, một key và một value',
        'Một token chấm điểm các token nó được nhìn (chỉ các token trước, causal mask) bằng query · key, chia cho √d',
        'Softmax biến điểm thành trọng số, và output là tổng có trọng số của các value',
        'Position embedding được cộng vào vì attention tự nó không biết thứ tự',
        'Một block = multi-head attention (token trò chuyện) + một MLP trên từng token (token suy nghĩ), mỗi phần có residual connection và LayerNorm',
      ],
      answer: 'Mỗi token được biến thành ba vector: query nói nó đang tìm gì, key nói nó chứa gì, và value là thứ nó chuyển đi. Một token so query của mình với key của các token nó được phép nhìn, mà trong GPT chỉ là các token đứng trước, do causal mask. Các tích vô hướng được chia cho căn bậc hai của head size để softmax còn mềm, softmax đổi chúng thành trọng số, và output là tổng có trọng số của các value. Vì attention chỉ so các vector, một position embedding được cộng vào mỗi token để biết thứ tự. Một transformer block chạy vài head như vậy song song rồi ghép lại, để các token trao đổi thông tin, rồi một MLP nhỏ trên từng token xử lý điều nó gom được. Cả hai phần được bọc trong residual connection, x cộng f của x, cùng LayerNorm, giúp chồng block sâu vẫn train được.',
    },
  },
  primers: {},
}

export const NN_TOKENIZER_TEST_VI: TestVi = {
  choice: {
    utf8: {
      options: ['2', '1', '4', '8'],
      explain: 'Trong [[utf-8|UTF-8]], chữ ngoài bảng chữ tiếng Anh cơ bản tốn 2 tới 4 byte; "é" tốn 2.',
    },
    'utf8-b': {
      question: 'Vì sao tokenizer GPT bắt đầu từ byte UTF-8?',
      options: ['Mọi văn bản ở mọi ngôn ngữ thành các số từ 0 tới 255, nên không có gì là lạ', 'Byte lúc nào cũng ngắn hơn ký tự, nên văn bản nào cũng cần ít con số hơn số chữ cái của nó', 'Chỉ tiếng Anh mới tokenize được', 'Nó bỏ dấu câu'],
      explain: 'Với 256 token byte làm gốc, cả emoji lẫn chữ viết hiếm đều encode được.',
    },
    'pair-count': {
      options: ['[((1, 2), 2)]', '[((2, 1), 1)]', '[((1, 2), 1)]', '[((2, 3), 2)]'],
      explain: 'Cặp (1, 2) xuất hiện hai lần; mọi cặp khác một lần.',
    },
    'pair-count-b': {
      question: 'Khi train, BPE chọn lần gộp tiếp theo thế nào?',
      options: ['Cặp token đứng cạnh nhau xuất hiện nhiều nhất', 'Từ dài nhất trong văn bản mà hiện vẫn chưa có token của riêng nó', 'Một cặp ngẫu nhiên', 'Cặp có hai id nhỏ nhất, để danh sách token luôn được sắp xếp'],
      explain: 'Gộp cặp phổ biến nhất làm văn bản ngắn đi nhiều nhất.',
    },
    'bpe-merge': {
      question: 'Bạn gộp cặp (97, 97) thành 256 trong list [97, 97, 97]. Bạn được gì?',
      options: ['[256, 97]', '[256, 256]', '[97, 256]', '[256]'],
      explain: 'Gộp quét từ trái sang phải, không chồng nhau: hai số đầu thành 256, số thứ ba giữ nguyên.',
    },
    'bpe-merge-b': {
      question: 'Mỗi lần gộp khi train làm gì với bộ từ vựng?',
      options: ['Thêm một token mới', 'Bớt một token', 'Gấp đôi nó', 'Không làm gì'],
      explain: 'Mỗi lần gộp tạo một id mới, bắt đầu từ 256.',
    },
    'encode-order': {
      question: 'Khi encode văn bản mới, các lần gộp được áp theo thứ tự nào?',
      options: ['Theo thứ tự đã học, vì các lần gộp sau được dựng từ các lần trước', 'Merge nào tạo ra token dài nhất thì làm trước, vì token dài tiết kiệm được nhiều chỗ nhất', 'Thứ tự ngẫu nhiên', 'Từ merge mới nhất về merge cũ nhất, vì các merge mới nhất là những cặp phổ biến nhất'],
      explain: 'Một lần gộp như (256, 97) → 257 chỉ xảy ra được sau khi đã có 256.',
    },
    'encode-order-b': {
      question: 'Vì sao decode dùng errors="replace"?',
      options: ['Một số list id không phải UTF-8 hợp lệ, chẳng hạn một nửa của ký tự nhiều byte', 'Để sửa các lỗi chính tả mà model mắc phải trong lúc nó đang viết ra các token', 'Để bỏ dấu cách', 'Decode không bao giờ lỗi'],
      explain: 'Một chuỗi token sample ra có thể dừng giữa một ký tự; replace tránh bị crash.',
    },
    'vocab-size': {
      question: 'Bộ từ vựng lớn hơn (gộp nhiều hơn) cho bạn lợi gì?',
      options: ['Chuỗi token ngắn hơn, nên nhiều chữ vừa ngữ cảnh hơn', 'Một model nhỏ hơn, vì bảng embedding sẽ có ít dòng hơn trước', 'Đánh vần tốt hơn, vì từng chữ cái một đều có token của riêng nó', 'Không cần embedding'],
      explain: 'Mỗi lần gộp ghép các mảnh thành một token, nên cùng văn bản cần ít token hơn.',
    },
    'vocab-size-b': {
      question: 'Bộ từ vựng lớn hơn phải trả giá gì?',
      options: ['Bảng embedding và output layer lớn hơn, và token hiếm ít được train', 'Chuỗi dài hơn', 'Nó không encode được văn bản mới nữa, vì mỗi token bắt buộc phải là một từ trọn vẹn', 'Không tốn gì cả'],
      explain: 'Mỗi token cần một dòng riêng trong bảng embedding và một logit riêng.',
    },
    'token-quirks': {
      question: 'Vì sao LLM hay đếm sai số chữ cái trong "strawberry"?',
      options: ['Nó thấy vài token, không thấy từng chữ cái riêng', 'Nó hoàn toàn không biết đếm', 'Từ này quá dài nên không nằm vừa trong context window của model', 'Chữ cái bị xóa trước khi train'],
      explain: 'Sau [[byte pair encoding]], model nhận một id cho mỗi token, và cách đánh vần bên trong token bị giấu đi.',
    },
    'token-quirks-b': {
      question: 'Vì sao văn bản tiếng Việt thường cần nhiều token hơn tiếng Anh cho cùng một ý?',
      options: ['Chữ của nó tốn nhiều byte UTF-8 hơn và tokenizer học ít lần gộp cho nó hơn', 'Từ tiếng Việt lúc nào cũng dài hơn', 'Tokenizer bỏ qua tiếng Việt', 'Tiếng Anh không dùng token'],
      explain: 'Ít lần gộp đã học nghĩa là nhiều token nhỏ hơn cho cùng một văn bản.',
    },
  },
  code: {
    'nn-bpe-train': {
      title: 'Train một tokenizer BPE',
      prompt: 'Bắt đầu từ các byte UTF-8 của `text`. Lặp `num_merges` lần (dừng sớm nếu hết cặp): tìm cặp đứng cạnh nhau phổ biến nhất (nếu hòa, lấy cặp gặp trước), cho nó id tiếp theo từ 256 trở lên, và gộp nó ở mọi chỗ. Trả về `(merges, ids)`: dict từ cặp tới id mới, theo thứ tự đã học, và các id cuối cùng.',
      hint: '`stats = Counter(zip(ids, ids[1:]))`, `pair = max(stats, key=stats.get)` (max giữ cặp đầu tiên khi hòa). Viết một hàm phụ `merge` quét bằng chỉ số và nhảy 2 bước khi khớp.',
    },
  },
  explain: {
    'nn-tokenizer-explain': {
      question: 'Hãy giải thích byte pair encoding dựng tokenizer cho LLM thế nào, và nêu hai vấn đề LLM gặp vì tokenization.',
      points: [
        'Bắt đầu từ byte UTF-8 của một lượng lớn văn bản train: 256 token gốc phủ mọi ngôn ngữ',
        'Đếm các cặp đứng cạnh nhau, gộp cặp phổ biến nhất thành token mới, ghi lại lần gộp, và lặp tới khi bộ từ vựng đủ lớn',
        'Encode áp các lần gộp theo thứ tự đã học; decode đổi token ngược lại thành byte',
        'Kích thước bộ từ vựng đánh đổi giữa chuỗi ngắn hơn và bảng embedding cùng output layer lớn hơn',
        'Vấn đề: việc ở mức chữ cái (đếm, đánh vần, đảo ngược), số bị tách lạ làm hại phép tính, ngôn ngữ ít dữ liệu tốn nhiều token và tiền hơn',
      ],
      answer: 'Byte pair encoding bắt đầu từ các byte UTF-8 của một lượng lớn văn bản, nên có 256 token gốc và mọi ngôn ngữ đều viết được. Nó đếm mọi cặp token đứng cạnh nhau, gộp cặp phổ biến nhất thành một token mới, ghi lại lần gộp đó, và lặp lại tới khi bộ từ vựng đạt kích thước mong muốn, chẳng hạn khoảng 50.000 với GPT-2. Danh sách các lần gộp theo thứ tự chính là tokenizer: encode đổi văn bản thành byte rồi áp các lần gộp theo đúng thứ tự đó, còn decode tra byte của từng token rồi nối lại. Bộ từ vựng lớn hơn làm chuỗi ngắn hơn, nên nhiều chữ vừa ngữ cảnh hơn, nhưng cần bảng embedding và output layer lớn hơn. Tokenization gây ra vấn đề thật. Model thấy token chứ không thấy chữ cái, nên đếm số chữ r trong strawberry hay đảo ngược một từ là khó. Con số bị tách thành các mảnh không đều, làm hại phép tính. Và những ngôn ngữ hiếm trong dữ liệu train của tokenizer, như tiếng Việt, cần nhiều token hơn, nên tốn tiền hơn và vừa ngữ cảnh ít hơn.',
    },
  },
  primers: {},
}
