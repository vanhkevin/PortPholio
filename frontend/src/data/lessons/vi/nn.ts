import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const NN_MICROGRAD_VI: LessonVi = {
  title: 'Tự viết backpropagation từ đầu',
  summary:
    'Tự xây bộ máy nằm bên trong mọi thư viện neural network: vài dòng Python tính xem mỗi weight làm loss thay đổi thế nào. Đạo hàm như một cú nhích, chain rule, backpropagation và gradient descent, theo micrograd của Andrej Karpathy.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Neural network học cái gì',
        'Một [[neural network]] là một hàm toán học lớn với rất nhiều núm vặn gọi là weight. Train nghĩa là: chạy nó trên các ví dụ, đo nó sai bao nhiêu bằng một [[loss]], rồi vặn mỗi núm một chút theo hướng làm loss giảm. Để biết hướng đó cho từng núm, ta cần [[gradient]] của nó.',
      ),
    },
    {
      type: 'callout',
      md: 'Module này đi theo khóa học miễn phí *Neural Networks: Zero to Hero* của Andrej Karpathy (giấy phép MIT). Video cho thấy toàn bộ quá trình xây dựng; ở đây bạn có bản ngắn gọn và bài tập chạy ngay trên trình duyệt.',
    },
    {
      type: 'text',
      md: md(
        '## Đạo hàm là một cú nhích',
        '[[derivative|Đạo hàm]] của một hàm tại `x` cho biết output thay đổi bao nhiêu khi bạn nhích `x` một chút xíu. Bạn đo được nó mà không cần giải tích: cộng thêm một `h` nhỏ, rồi chia độ thay đổi của output cho `h`.',
      ),
    },
    { type: 'code', caption: 'f(x) = 3x² − 4x + 5. Tại x = 3, output tăng nhanh gấp 14 lần x; tại x = −1 nó giảm.' },
    {
      type: 'text',
      md: md(
        '## Chain rule',
        'Một network là một chuỗi các bước nhỏ. [[chain rule|Chain rule]] nói: nếu `a` làm `e` thay đổi, và `e` làm `L` thay đổi, thì tác động của `a` lên `L` bằng hai tác động nhỏ đó **nhân với nhau**. Nên bạn không bao giờ cần một công thức lớn, chỉ cần đạo hàm của từng bước.',
      ),
    },
    { type: 'code', caption: 'L = (a·b + c)·f. Đi ngược từng bước một cho cùng đáp án với việc nhích a.' },
    {
      type: 'text',
      md: md(
        '## Backpropagation',
        '[[backpropagation|Backpropagation]] dùng chain rule trên mọi node của biểu thức. Bắt đầu ở output với gradient bằng 1, rồi đi **ngược lại**: mỗi node chuyển một gradient xuống các input của nó. Hai luật lo gần hết mọi việc: `+` chép nguyên gradient cho cả hai input, còn `*` cho mỗi input gradient nhân với input **kia**.',
      ),
    },
    { type: 'code', caption: 'Một micrograd tí hon. backward() sắp xếp các node để mỗi node chạy sau mọi node dùng nó.' },
    {
      type: 'callout',
      md: 'Gradient được **cộng dồn** bằng `+=`, không bao giờ gán bằng `=`. Khi một giá trị được dùng hai lần, như trong `x + x`, cả hai đường đều gửi gradient về cho nó. Dùng `=` thì đường thứ hai ghi đè đường thứ nhất, và `x.grad` ra 1 thay vì 2.',
    },
    {
      type: 'text',
      md: md(
        '## Một neuron',
        'Một neuron nhân mỗi input với một weight, cộng thêm bias, rồi cho tổng đi qua một [[activation function]] như `tanh`, hàm ép mọi số vào khoảng −1 đến 1. Một layer là nhiều neuron đứng cạnh nhau, và một network là các layer nối tiếp nhau. Mỗi phép tính có một đạo hàm cục bộ đơn giản: với `tanh` là `1 − tanh²`.',
      ),
    },
    { type: 'code', caption: 'Một neuron với hai input. Số thứ hai là đạo hàm cục bộ mà backpropagation sẽ dùng.' },
    {
      type: 'text',
      md: md(
        '## Gradient descent',
        'Giờ train chỉ là một vòng lặp: tính loss, chạy backpropagation, rồi dời mọi weight một bước nhỏ **ngược** chiều gradient của nó: `w -= learning_rate * w.grad`. Đó là [[gradient descent]]. [[learning rate]] quyết định độ dài mỗi bước: quá nhỏ thì train rất chậm, quá lớn thì loss nhảy lung tung hoặc bùng nổ.',
      ),
    },
    { type: 'code', caption: 'Học w trong y = w·x từ ba ví dụ. Loss giảm và w tiến về 2.' },
    {
      type: 'callout',
      md: 'Ở ngôn ngữ và thư viện khác: PyTorch làm đúng như thế này. Bạn dựng biểu thức từ tensor, gọi `loss.backward()` rồi đọc `w.grad`. JAX cho bạn `grad(f)`, còn TensorFlow.js làm điều tương tự bằng JavaScript. Chúng nhanh hơn vì mỗi node chứa cả một ma trận và chạy trên GPU, nhưng luật vẫn là những luật trong 40 dòng Python của bạn.',
    },
    {
      type: 'callout',
      md: '“Hãy giải thích backpropagation.” Một network là một đồ thị các phép tính đơn giản. Backpropagation bắt đầu ở loss với gradient bằng 1, đi qua các node theo thứ tự ngược và áp chain rule ở từng node: đạo hàm cục bộ × gradient từ phía trên. Một lượt backward cho gradient của **mọi** weight, tốn khoảng bằng một lượt forward.',
    },
    {
      type: 'exercise',
      title: 'Đo độ dốc',
      prompt: 'Trả về độ dốc của `f` tại `x`: nhích `x` thêm `h`, chia độ thay đổi của `f` cho `h`, rồi làm tròn 3 chữ số thập phân.',
      hint: '`(f(x + h) - f(x)) / h`, rồi `round(…, 3)`.',
    },
    {
      type: 'exercise',
      title: 'Train một weight',
      prompt: '`xs` và `ys` tuân theo `y = w * x`. Bắt đầu với `w = 0.0` và chạy `steps` bước gradient descent trên loss `sum((w * x - y) ** 2)`, có gradient là `sum(2 * (w * x - y) * x)`. Trả về `w` làm tròn 3 chữ số thập phân.',
      hint: 'Ở mỗi bước, tính gradient từ `w` hiện tại, rồi `w -= lr * grad`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao gradient được cộng dồn bằng += mà không gán bằng =?', answer: 'Một giá trị có thể đi vào nhiều node. Mỗi đường gửi về một phần gradient, và tổng của chúng mới là gradient thật.' },
        { question: 'Một weight có gradient −3. Nó nên tăng hay giảm để loss giảm?', answer: 'Tăng. Gradient âm nghĩa là loss giảm khi weight tăng, và w −= lr × (−3) làm w lớn hơn.' },
      ],
    },
  ],
}

export const NN_BIGRAM_VI: LessonVi = {
  title: 'Language model từ phép đếm',
  summary:
    'Xây language model đơn giản nhất có thể: học từ một danh sách tên xem chữ nào hay đi sau chữ nào, rồi tự nghĩ ra tên mới. Trên đường đi bạn gặp những ý mà mọi LLM đều dùng: xác suất, sampling, loss negative log likelihood và softmax.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Đoán ký tự tiếp theo',
        '*makemore* của Karpathy học từ một danh sách tên và tự nghĩ ra tên mới nghe như thật. Phiên bản đơn giản nhất là model [[bigram]]: nó chỉ nhìn ký tự ngay trước để đoán ký tự tiếp theo. Một ký tự đặc biệt `.` đánh dấu chỗ bắt đầu và kết thúc của mỗi tên.',
      ),
    },
    { type: 'code', caption: '"emma" cho năm cặp. zip của ".emma" và "emma." xếp mỗi ký tự cạnh ký tự đi sau nó.' },
    {
      type: 'text',
      md: md(
        '## Từ số đếm thành xác suất',
        'Train model này chỉ là đếm: mỗi cặp xuất hiện bao nhiêu lần trong tất cả các tên? Rồi chia mỗi số đếm cho tổng của hàng nó (mọi cặp bắt đầu bằng cùng một ký tự). Giờ mỗi hàng chứa xác suất của ký tự tiếp theo, và chúng cộng lại bằng 1.',
      ),
    },
    { type: 'code', caption: 'Tám cái tên. Sau "l" là "a", "i" hoặc "l", mỗi cái một phần ba; phần lớn tên bắt đầu bằng "a" hoặc "e".' },
    {
      type: 'text',
      md: md(
        '## Sampling ra tên mới',
        'Để sinh tên, bắt đầu ở `.`, chọn ngẫu nhiên ký tự tiếp theo theo xác suất của hàng đó, và lặp lại cho tới khi chọn trúng `.` lần nữa. Cặp khả năng cao ra thường xuyên, cặp hiếm thỉnh thoảng mới ra. Một LLM viết văn bản cũng y như vậy, từng token một.',
      ),
    },
    { type: 'code', caption: 'Có cái nghe giống tên, có cái không: một ký tự ngữ cảnh là quá ít.' },
    {
      type: 'text',
      md: md(
        '## Loss: negative log likelihood',
        'Model tốt cỡ nào? Hãy xem xác suất nó gán cho từng ký tự tiếp theo thật. Nhân chúng lại thì ra một số cực nhỏ, nên ta cộng log của chúng, đổi dấu và lấy trung bình: đó là [[negative log likelihood]]. Càng thấp càng tốt, và 0 nghĩa là model luôn chắc chắn và luôn đúng.',
      ),
    },
    { type: 'code', caption: 'Đoán đều trong 27 ký tự được log(27) ≈ 3,296. Một model có ích phải tốt hơn hẳn mức đó.' },
    {
      type: 'text',
      md: md(
        '## Smoothing',
        'Một cặp model chưa từng thấy có xác suất 0, mà `log(0)` là âm vô cùng: chỉ một cặp lạ cũng làm loss thành vô cực. Cách sửa là [[smoothing]]: cộng một số đếm giả nhỏ, như 1, cho mọi cặp trước khi chia. Khi đó không có gì là không thể, chỉ là ít khả năng.',
      ),
    },
    { type: 'code', caption: '"mz" không xuất hiện trong các tên. Với k = 1 nó có một xác suất nhỏ và một loss hữu hạn.' },
    {
      type: 'text',
      md: md(
        '## Cùng model đó, dưới dạng neural network',
        'Một network tí hon cũng cho ra đúng những xác suất này. Biến ký tự trước thành một vector [[one-hot]], nhân với một ma trận weight 27 × 27 để được 27 [[logits]], rồi biến logits thành xác suất bằng [[softmax]]. Train bằng gradient descent trên cùng loss, các weight cuối cùng khớp với số đếm. Cái lợi: một bảng thì không lớn lên được, còn network có thể học cách nhìn nhiều ngữ cảnh hơn, chính là bài tiếp theo.',
      ),
    },
    { type: 'code', caption: 'softmax dùng exp để biến mọi logit thành số dương, rồi chia cho tổng. Logit lớn nhất được phần lớn nhất.' },
    {
      type: 'callout',
      md: 'Ở ngôn ngữ và thư viện khác: trong PyTorch, bảng đếm là một `torch.Tensor` 27 × 27, `F.one_hot` tạo vector one-hot, còn `F.cross_entropy(logits, targets)` làm softmax cộng negative log likelihood trong một bước nhanh và an toàn về số học. List Python thuần như ở đây hợp để học, nhưng chậm hơn hàng nghìn lần trên dữ liệu thật.',
    },
    {
      type: 'callout',
      md: '“Cross-entropy loss là gì?” Với mỗi ví dụ, nó là âm log của xác suất model gán cho đáp án đúng, lấy trung bình trên toàn bộ dữ liệu. Nó bằng 0 khi model chắc chắn và đúng, và tăng rất nhanh khi model chắc chắn mà sai. Log biến một tích các xác suất cực nhỏ thành một tổng, vừa ổn định vừa dễ lấy đạo hàm.',
    },
    {
      type: 'exercise',
      title: 'Đếm bigram',
      prompt: 'Trả về một dict ánh xạ mỗi cặp `(a, b)` tới số lần nó xuất hiện trong `words`, với `.` được thêm vào đầu và cuối mỗi từ.',
      hint: 'Lặp qua `zip("." + w, w + ".")` cho mỗi từ và dùng `counts.get(pair, 0) + 1`.',
    },
    {
      type: 'exercise',
      title: 'Negative log likelihood trung bình',
      prompt: '`probs` ánh xạ một cặp `(a, b)` tới xác suất `b` đi sau `a`. Trả về negative log likelihood trung bình của `word` (có `.` ở hai đầu), làm tròn 3 chữ số thập phân.',
      hint: 'Cộng `-math.log(probs[pair])` qua các cặp, rồi chia cho số cặp.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao cộng 1 vào mọi số đếm trước khi chia?', answer: 'Để các cặp chưa gặp khi train có một xác suất nhỏ thay vì 0. Nếu không, log(0) làm loss thành vô cực.' },
        { question: 'Loss của model trên các tên mới là 3,4. Nó đã học được gì chưa?', answer: 'Chưa. Đoán đều trong 27 ký tự đã được log(27) ≈ 3,30, nên một model có ích phải thấp hơn hẳn mức đó.' },
      ],
    },
  ],
}
