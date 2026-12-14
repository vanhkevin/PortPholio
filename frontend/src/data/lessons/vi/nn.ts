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

export const NN_MLP_VI: LessonVi = {
  title: 'Neural network nhìn được xa hơn',
  summary:
    'Cho model tên nhớ ba ký tự thay vì một. Mỗi ký tự thành một vector nhỏ học được (embedding), một hidden layer trộn chúng lại, và việc train chạy trên các minibatch ngẫu nhiên với tập train, dev và test tách riêng. Đây là model của Bengio và cộng sự (2003), dựng lại như trong makemore phần 2.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Nhìn xa hơn về phía trước',
        'Model bigram chỉ thấy một ký tự, nên không thể biết "em" thường đi tiếp thành "ma". Một bảng đếm với ngữ cảnh ba ký tự sẽ cần 27 × 27 × 27 = 19.683 dòng, và phần lớn sẽ trống. Neural network thì chia sẻ điều nó học được giữa các ngữ cảnh giống nhau. Trước hết ta biến mỗi tên thành các ví dụ: ba ký tự gần nhất, rồi ký tự đi tiếp theo. Số ký tự model nhìn vào là [[context window|ngữ cảnh]] của nó.',
      ),
    },
    { type: 'code', caption: 'Một tên cho một ví dụ cho mỗi ký tự, cộng thêm một cho điểm kết thúc. Cửa sổ trượt một bước mỗi lần.' },
    {
      type: 'text',
      md: md(
        '## Embedding',
        'Mỗi ký tự có một list số ngắn, gọi là [[embedding]] của nó, lưu thành một dòng của bảng `C`. Ban đầu các số là ngẫu nhiên; train sẽ dịch chúng như mọi weight khác. Những ký tự hành xử giống nhau, như các nguyên âm, sẽ có các dòng gần giống nhau, nên điều model học được về một ký tự giúp cả các ký tự kia. Tra một dòng cũng chính là nhân một vector one-hot với `C`, chỉ nhanh hơn.',
      ),
    },
    { type: 'code', caption: 'Bốn ký tự, mỗi ký tự 2 số. Input của network là ba embedding đặt cạnh nhau.' },
    {
      type: 'text',
      md: md(
        '## Hidden layer',
        'Các embedding đã ghép đi vào một [[hidden layer]]: nhiều neuron, mỗi neuron có weight riêng, rồi qua `tanh`. Output layer sau đó biến các giá trị ẩn thành một logit cho mỗi ký tự, softmax biến logits thành xác suất, và loss là negative log likelihood, y như trước. Cả network vẫn chỉ là cộng, nhân và tanh, nên backpropagation train được mọi weight, kể cả bảng `C`.',
      ),
    },
    { type: 'code', caption: 'Một model tí hon: ngữ cảnh 2 ký tự, 2 số cho mỗi ký tự, 2 neuron ẩn, 4 ký tự có thể đi tiếp.' },
    {
      type: 'text',
      md: md(
        '## Đếm tham số',
        'Mỗi con số network học được là một tham số (parameter). Biết cách đếm chúng cho bạn biết model lớn cỡ nào và kích thước đó đến từ đâu. Trong makemore phần 2 có 27 ký tự, 10 số cho mỗi embedding, ngữ cảnh 3 ký tự và 200 neuron ẩn.',
      ),
    },
    { type: 'code', caption: 'Layer đầu nhận 3 × 10 = 30 input. Phần lớn tham số nằm ở hai ma trận weight.' },
    {
      type: 'text',
      md: md(
        '## Minibatch',
        'Bộ dữ liệu tên cho khoảng 228.000 ví dụ. Chạy hết chúng trước mỗi bước thì rất chậm. Thay vào đó mỗi bước dùng một [[minibatch]] ngẫu nhiên, chẳng hạn 32 ví dụ. Gradient của nó hơi nhiễu, nhưng vẫn chỉ về gần đúng hướng, và bạn chạy được hàng nghìn bước rẻ trong thời gian của vài bước chính xác.',
      ),
    },
    { type: 'code', caption: 'Gradient của loss theo w trong y = 2x: cả bộ dữ liệu ra −1,35, hai batch ngẫu nhiên 32 ví dụ ra gần như vậy.' },
    {
      type: 'text',
      md: md(
        '## Train, dev và test',
        'Một network đủ lớn có thể học thuộc các tên trong tập train, đó là [[overfitting]]: training loss thấp nhưng chẳng nói gì về tên mới. Nên hãy chia dữ liệu, thường là 80 / 10 / 10. Train trên phần đầu, dùng [[dev set]] để chọn các thiết lập như kích thước embedding, kích thước hidden layer và learning rate, và chỉ nhìn tập test một lần ở cuối.',
      ),
    },
    { type: 'code', caption: '32.033 tên của makemore, xáo trộn một lần rồi cắt thành ba phần.' },
    {
      type: 'callout',
      md: 'Đọc hai loss cùng nhau. Training loss thấp hơn hẳn dev loss: model đang học thuộc, nên thu nhỏ nó hoặc thêm dữ liệu. Cả hai gần bằng nhau mà vẫn cao: model quá nhỏ để học thêm, nên làm nó lớn hơn. Nếu bạn chọn thiết lập bằng cách nhìn loss của tập **test**, con số đó không còn trung thực nữa.',
    },
    {
      type: 'callout',
      md: 'Ở ngôn ngữ và thư viện khác: trong PyTorch, tra bảng chỉ một dòng, `C[X]`, cho cả batch một lúc (hoặc `nn.Embedding`), `torch.randint` chọn minibatch, và `F.cross_entropy` làm cả softmax lẫn loss. Bản của Karpathy đạt dev loss khoảng 2,2, so với khoảng 2,45 của bigram đếm. Vòng lặp Python thuần như ở đây cho thấy từng bước, nhưng quá chậm cho 228.000 ví dụ.',
    },
    {
      type: 'callout',
      md: '“Embedding là gì, và vì sao dùng nó?” Đó là một vector học được cho mỗi token, lưu thành một dòng của một bảng. Nó thay một input one-hot khổng lồ và thưa bằng một input nhỏ và dày, và vì các token giống nhau có vector giống nhau, điều model học về một token cũng áp dụng cho các token kia. LLM bắt đầu đúng bằng bảng này.',
    },
    {
      type: 'exercise',
      title: 'Dựng bộ dữ liệu',
      prompt: 'Trả về một list các cặp `(context, next_char)` cho mọi từ trong `words`. Context là `block` ký tự gần nhất dưới dạng chuỗi, ban đầu là `block` dấu chấm; mỗi từ kết thúc bằng `.`.',
      hint: 'Với mỗi từ đặt `context = "." * block`, lặp qua `w + "."`, thêm cặp vào list, rồi trượt: `context = context[1:] + ch`.',
    },
    {
      type: 'exercise',
      title: 'Đếm tham số',
      prompt: 'Trả về số tham số của model trong bài này: một bảng embedding, một hidden layer có weight và bias, và một output layer có weight và bias.',
      hint: '`C` là vocab × emb, `W1` là (block × emb) × hidden, `b1` là hidden, `W2` là hidden × vocab, `b2` là vocab.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Sao không đếm luôn mọi ngữ cảnh 3 ký tự, như bảng bigram?', answer: 'Bảng sẽ có 19.683 dòng, phần lớn chưa từng gặp. Network có embedding chia sẻ điều nó học giữa các ngữ cảnh giống nhau.' },
        { question: 'Training loss 1,9, dev loss 2,6. Chuyện gì đang xảy ra?', answer: 'Overfitting: model học thuộc các tên trong tập train. Thu nhỏ model, thêm dữ liệu, hoặc dừng sớm hơn.' },
      ],
    },
  ],
}

export const NN_TRAINING_HEALTH_VI: LessonVi = {
  title: 'Giữ cho việc train khỏe mạnh',
  summary:
    'Vì sao network sâu hơn hay không chịu train, và các bước kiểm tra bắt lỗi sớm: loss ở bước 0, tanh bị bão hòa, độ lớn của weight ban đầu, batch normalization và gradient check. Cuối bài là ý tưởng WaveNet: mở rộng ngữ cảnh từng bước. Dựa trên makemore phần 3 đến 5.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Kiểm tra loss ở bước 0',
        'Trước khi train, model chưa biết gì, nên nó phải cho 27 ký tự xác suất gần bằng nhau. Loss khi đó phải gần log(27) ≈ 3,30. Nếu loss đầu tiên cao hơn nhiều, output layer đang sai một cách tự tin, và nghìn bước đầu bị phí chỉ để gỡ lại điều đó. Cách sửa: khởi tạo weight của output layer nhỏ và bias bằng 0.',
      ),
    },
    { type: 'code', caption: 'Logits bằng nhau cho đúng 3,296 như dự đoán. Một logit lớn đặt vào ký tự sai tốn khoảng 10.' },
    {
      type: 'text',
      md: md(
        '## tanh bị bão hòa',
        'Khi input của `tanh` lớn, output của nó dính ở −1 hoặc 1. Đạo hàm cục bộ `1 − t²` khi đó gần bằng 0, nên gần như không có gradient chảy ngược qua neuron đó và các weight của nó ngừng học. Một neuron bị kẹt như vậy với mọi ví dụ là một [[dead neuron]].',
      ),
    },
    { type: 'code', caption: 'Tại x = 5, neuron chỉ chuyển tiếp 0,02% gradient.' },
    {
      type: 'text',
      md: md(
        '## Co lại weight ban đầu',
        'Một neuron cộng rất nhiều input nhân weight. Với 100 input ngẫu nhiên và weight ngẫu nhiên, tổng trải rộng gấp khoảng 10 lần một input, đẩy tanh vào vùng phẳng. Chia weight ban đầu cho căn bậc hai của số input (fan-in) giữ độ trải gần 1. Đây là cách khởi tạo Kaiming; với `tanh` còn nhân thêm một hệ số nhỏ 5/3.',
      ),
    },
    { type: 'code', caption: 'Độ lệch chuẩn của tổng qua 2.000 lần thử: khoảng 10 khi không co, khoảng 1 khi có co.' },
    {
      type: 'text',
      md: md(
        '## Batch normalization',
        'Chỉnh tay mọi độ lớn cho đúng rất mong manh trong network sâu. [[batch normalization|Batch normalization]] làm việc đó ngay khi train: với mỗi neuron, lấy các giá trị của nó trên minibatch, trừ đi mean và chia cho độ lệch chuẩn. Hai số học được, `gamma` và `beta`, sau đó co giãn và dịch kết quả, để network vẫn chọn được độ trải khác nếu cần.',
      ),
    },
    { type: 'code', caption: 'Một neuron trên batch 4 ví dụ. Sau chuẩn hóa: mean 0 và độ trải 1. Số nhỏ 1e-5 để tránh chia cho 0.' },
    {
      type: 'callout',
      md: 'Lúc inference thường chỉ có một ví dụ, nên không có batch nào để lấy trung bình. Vì vậy batch norm giữ một mean và variance chạy dần trong lúc train và dùng chúng về sau; quên chuyển chế độ (`model.eval()` trong PyTorch) là một lỗi kinh điển. Ngoài ra, bias ngay trước batch norm chẳng làm gì: phép trừ mean xóa mất nó.',
    },
    {
      type: 'text',
      md: md(
        '## Kiểm tra gradient',
        'Trong makemore phần 4, Karpathy tự viết tay toàn bộ backward pass, không dùng autograd. Sai một đạo hàm cục bộ là train lặng lẽ tệ đi. [[gradient check|Gradient check]] bắt được lỗi đó: so công thức của bạn với độ dốc tính số. Bản đối xứng, `(f(x + h) − f(x − h)) / 2h`, chính xác hơn nhiều so với cú nhích một phía.',
      ),
    },
    { type: 'code', caption: 'd/dw tanh(w·x) = (1 − t²)·x. Công thức đúng khớp với độ dốc tính số; công thức sai lệch xa.' },
    {
      type: 'text',
      md: md(
        '## Mở rộng ngữ cảnh từ từ',
        'Với ngữ cảnh dài hơn, chẳng hạn 8 ký tự, ép hết chúng vào một hidden layer một lúc sẽ làm mất chi tiết. Ý tưởng của WaveNet là gộp các phần cạnh nhau theo từng bước: từng cặp trước, rồi cặp của các cặp. 8 ký tự cần 3 layer (8 → 4 → 2 → 1), và mỗi layer chỉ phải ghép hai mảnh nhỏ.',
      ),
    },
    { type: 'code', caption: 'Các chữ cái đại diện cho embedding của 8 ký tự ngữ cảnh.' },
    {
      type: 'callout',
      md: 'Ở ngôn ngữ và thư viện khác: PyTorch có `torch.nn.init.kaiming_normal_`, `nn.BatchNorm1d` và `torch.autograd.gradcheck`. Transformer chủ yếu dùng LayerNorm thay cho batch norm: nó chuẩn hóa trên các feature của một ví dụ, nên chạy y hệt với batch 1 và không cần trung bình chạy dần. Keras và JAX (Flax) cũng có các layer tương tự.',
    },
    {
      type: 'callout',
      md: '“Network của bạn không train được. Bạn kiểm tra gì?” Loss ở bước 0 so với log(số lớp). Độ trải của activation và có bao nhiêu tanh nằm ở ±1. Độ lớn của weight ban đầu (fan-in). Gradient, bằng gradient check nếu backward pass tự viết tay. Rồi tới learning rate, và các layer chuẩn hóa cho network sâu.',
    },
    {
      type: 'exercise',
      title: 'Chuẩn hóa một batch',
      prompt: 'Trả về các giá trị của `batch` sau khi trừ mean và chia cho `sqrt(variance + eps)`, mỗi giá trị làm tròn 3 chữ số thập phân. Dùng population variance (chia cho số giá trị).',
      hint: 'Trước hết là mean, rồi `var = sum((x - mean) ** 2 for x in batch) / len(batch)`, rồi một list comprehension.',
    },
    {
      type: 'exercise',
      title: 'Gradient check',
      prompt: 'Trả về `True` nếu công thức `df(x)` khớp với độ dốc tính số đối xứng của `f` tại `x` trong phạm vi `tol`, ngược lại trả về `False`.',
      hint: '`numeric = (f(x + h) - f(x - h)) / (2 * h)`, rồi so `abs(numeric - df(x))` với `tol`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một model 27 lớp mới bắt đầu với loss 25. Có ổn không?', answer: 'Không. Nó phải bắt đầu gần log(27) ≈ 3,3. Output layer đang sai một cách tự tin: khởi tạo weight của nó nhỏ và bias bằng 0.' },
        { question: 'Vì sao một tanh bị kẹt ở 1 thì ngừng học?', answer: 'Đạo hàm cục bộ 1 − t² của nó gần bằng 0, nên gần như không có gradient tới được các weight phía trước.' },
      ],
    },
  ],
}

export const NN_GPT_VI: LessonVi = {
  title: 'Self-attention và một GPT tí hon',
  summary:
    'Ý tưởng đứng sau mọi LLM hiện đại. Biến chữ thành id token, học đoán token tiếp theo ở mọi vị trí, và cho mỗi token nhìn lại các token trước nó bằng self-attention. Rồi xếp attention, một MLP nhỏ và residual connection thành một transformer block, như trong video "Let’s build GPT" của Karpathy.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Từ tên người tới mọi loại văn bản',
        'GPT làm đúng việc của model tên: đoán token tiếp theo. Karpathy train nó trên các tác phẩm của Shakespeare, mỗi ký tự một token. Trước hết văn bản cần một bộ từ vựng: mỗi ký tự khác nhau có một id, `encode` biến chữ thành id và `decode` biến id ngược lại thành chữ.',
      ),
    },
    { type: 'code', caption: 'Bộ từ vựng của "hello world" có 8 ký tự, tính cả dấu cách.' },
    {
      type: 'text',
      md: md(
        '## Mỗi vị trí là một ví dụ',
        'Khi train, ta lấy các đoạn ngẫu nhiên của văn bản. Một đoạn `block_size + 1` token chứa `block_size` ví dụ: sau token đầu đoán token thứ hai, sau hai token đầu đoán token thứ ba, và cứ thế. Nhờ vậy model cũng học cách bắt đầu từ một ngữ cảnh rất ngắn, điều nó cần khi bắt đầu viết.',
      ),
    },
    { type: 'code', caption: 'Đoạn này là "hello" đã encode. y là x dịch sang trái một bước.' },
    {
      type: 'text',
      md: md(
        '## Trò chuyện với quá khứ',
        'Để đoán tốt, một token cần thông tin từ các token đứng trước nó, nhưng không bao giờ từ các token phía sau: khi model viết, những token đó chưa tồn tại. Luật này là [[causal mask]]. Cách đơn giản nhất để chia sẻ thông tin là lấy trung bình: mỗi vị trí lấy trung bình của chính nó và mọi thứ trước nó.',
      ),
    },
    { type: 'code', caption: 'Vị trí 2 lấy trung bình của 1, 3 và 2; nó không bao giờ thấy số 6 đến sau.' },
    {
      type: 'text',
      md: md(
        '## Self-attention',
        'Trung bình đều coi mọi token trước như nhau. [[self-attention|Self-attention]] cho mỗi token tự chọn. Mỗi token tạo ba vector: **query** (mình đang tìm gì?), **key** (mình chứa gì?) và **value** (mình chuyển đi cái gì?). Token `t` chấm điểm mỗi token `s` đứng trước bằng tích vô hướng của query của nó với key của `s`, softmax biến điểm thành trọng số, và output là tổng có trọng số của các value.',
      ),
    },
    { type: 'code', caption: 'Một head với vector 2 số. Token 2 khớp với key của chính nó nhất, nên nó tự lấy nửa trọng số.' },
    {
      type: 'text',
      md: md(
        '## Co nhỏ điểm số',
        'Điểm số được chia cho căn bậc hai của độ dài vector (head size). Nếu không, tích vô hướng của vector dài hơn trải rộng hơn, softmax gần như thành one-hot và gradient gần như biến mất, y như vấn đề tanh bị bão hòa.',
      ),
    },
    { type: 'code', caption: 'Cùng các điểm số với head size 16, không co và có co.' },
    {
      type: 'text',
      md: md(
        '## Mình đang ở đâu?',
        'Attention chỉ so sánh các vector, nên tự nó không biết thứ tự các token: "dog bites man" và "man bites dog" trông như nhau. GPT cộng một [[positional embedding]] học được vào mỗi token embedding, để cùng một token ở vị trí khác có vector khác.',
      ),
    },
    { type: 'code', caption: 'Không có vị trí, hai token "a" giống hệt nhau; cộng thêm vector vị trí thì phân biệt được.' },
    {
      type: 'text',
      md: md(
        '## Transformer block',
        'Một [[transformer]] block có hai phần. Multi-head attention chạy vài head nhỏ song song rồi ghép output lại: các token trò chuyện với nhau. Sau đó một MLP nhỏ chạy trên từng token riêng: mỗi token suy nghĩ về điều nó vừa nghe. Mỗi phần cộng kết quả vào input của nó, `x = x + f(x)`, gọi là [[residual connection]], và LayerNorm giữ các con số trong tầm, nên xếp chồng được hàng chục block. GPT gồm token embedding và position embedding, một chồng block, và một layer cuối cho mỗi token một logit. Để viết, nó sample một token, nối vào rồi chạy lại.',
      ),
    },
    {
      type: 'callout',
      md: 'Mỗi token chấm điểm mọi token đứng trước, nên chi phí attention tăng theo **bình phương** độ dài ngữ cảnh: ngữ cảnh gấp đôi, công việc attention gấp khoảng bốn. Đó là một lý do lớn khiến context window dài vừa chậm vừa đắt.',
    },
    {
      type: 'callout',
      md: 'Ở ngôn ngữ và thư viện khác: trong PyTorch một head chỉ vài dòng: `q @ k.transpose(-2, -1) * head_size**-0.5`, `masked_fill` với một ma trận tam giác dưới, `F.softmax`, rồi `@ v`. `F.scaled_dot_product_attention` làm tất cả trong một kernel nhanh. nanoGPT của Karpathy là một GPT đầy đủ trong khoảng 300 dòng. Với JavaScript, transformers.js chạy transformer đã train ngay trên trình duyệt.',
    },
    {
      type: 'callout',
      md: '“Hãy giải thích self-attention.” Mỗi token tạo một query, một key và một value. Query của nó được so với key của các token nó được nhìn (trong GPT chỉ các token trước), điểm số được chia cho √d rồi qua softmax, và output là tổng có trọng số của các value. Nhờ đó mỗi token gom thông tin từ những token liên quan nhất, và mọi vị trí được tính song song.',
    },
    {
      type: 'exercise',
      title: 'Trung bình nhân quả',
      prompt: 'Trả về một list trong đó vị trí `t` là trung bình của `vals[0]` tới `vals[t]`, làm tròn 3 chữ số thập phân.',
      hint: 'Giữ một tổng chạy dần; ở vị trí `t` chia nó cho `t + 1`.',
    },
    {
      type: 'exercise',
      title: 'Dựng causal mask',
      prompt: 'Trả về một list các list kích thước `n` × `n`, trong đó dòng `t` có `1` cho mọi vị trí `s <= t` (được nhìn) và `0` cho các vị trí sau (bị che).',
      hint: 'Một list comprehension lồng nhau: `1 if s <= t else 0`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao một token GPT không bao giờ attend tới các token phía sau?', answer: 'Khi model viết, các token phía sau chưa tồn tại. Train mà cho nhìn thấy chúng thì model học cách ăn gian.' },
        { question: 'Query, key và value của một token làm gì?', answer: 'Query hỏi cần tìm gì, key nói token chứa gì, còn value là thứ nó chuyển đi khi được chọn.' },
      ],
    },
  ],
}

export const NN_TOKENIZER_VI: LessonVi = {
  title: 'Tokenizer của LLM hoạt động thế nào',
  summary:
    'Tự dựng tokenizer byte pair encoding (BPE) mà các model GPT dùng: bắt đầu từ byte UTF-8, gộp cặp phổ biến nhất hết lần này tới lần khác, rồi encode và decode văn bản. Bài này cũng giải thích nhiều lỗi lạ của LLM, từ đếm chữ cái tới việc vì sao một số ngôn ngữ tốn nhiều token hơn.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Sao không dùng ký tự hay từ?',
        'Mỗi ký tự một token thì chuỗi rất dài, nên ít chữ vừa ngữ cảnh hơn. Mỗi từ một token thì cần bộ từ vựng khổng lồ mà vẫn gặp từ lạ. LLM dùng các mảnh ở giữa, học bằng [[byte pair encoding]]. Nó bắt đầu từ các byte [[utf-8|UTF-8]] của văn bản: chỉ 256 token gốc, và mọi văn bản ở mọi ngôn ngữ đều viết được bằng chúng.',
      ),
    },
    { type: 'code', caption: 'Chữ tiếng Anh tốn 1 byte mỗi chữ; "ệ" tốn 3 và mỗi chữ tiếng Nhật 3.' },
    {
      type: 'text',
      md: md(
        '## Đếm các cặp',
        'BPE nhìn mọi cặp token đứng cạnh nhau và đếm xem mỗi cặp xuất hiện bao nhiêu lần. Cặp phổ biến nhất là ứng viên tốt nhất cho một token mới, vì gộp nó làm văn bản ngắn đi nhiều nhất. Ví dụ dưới đây là ví dụ Wikipedia dùng.',
      ),
    },
    { type: 'code', caption: '"aa" xuất hiện 4 lần, vì "aaa" chứa hai cặp chồng lên nhau.' },
    {
      type: 'text',
      md: md(
        '## Gộp cặp đứng đầu',
        'Thay mọi lần xuất hiện của cặp đã chọn, từ trái sang phải, bằng một id mới. Id mới đầu tiên là 256, ngay sau các byte. Mỗi lần gộp thêm một token vào bộ từ vựng và làm chuỗi ngắn đi.',
      ),
    },
    { type: 'code', caption: 'Trong "aaa" chỉ hai chữ "a" đầu được gộp; chữ thứ ba đứng riêng.' },
    {
      type: 'text',
      md: md(
        '## Train tokenizer',
        'Lặp lại: đếm, gộp cặp đứng đầu, ghi lại lần gộp. Danh sách các lần gộp theo thứ tự **chính là** tokenizer. Nó được train một lần, trên một lượng lớn văn bản, trước và tách riêng khỏi chính LLM.',
      ),
    },
    { type: 'code', caption: 'Ba lần gộp biến 11 byte thành 5 token. Token 258 đại diện cho "aaab".' },
    {
      type: 'text',
      md: md(
        '## Encode và decode',
        'Để encode văn bản mới, đổi nó thành byte rồi áp các lần gộp **theo đúng thứ tự đã học**, vì các lần gộp sau được dựng từ các lần trước. Để decode, tra byte của từng token rồi nối lại. Không phải list id nào cũng là UTF-8 hợp lệ, chẳng hạn một nửa của ký tự 2 byte, nên decode dùng `errors="replace"`.',
      ),
    },
    { type: 'code', caption: 'Dùng các lần gộp ở trên. Một byte 0xE1 đứng riêng chỉ là phần đầu của một ký tự, nên nó decode thành dấu thay thế.' },
    {
      type: 'text',
      md: md(
        '## Kích thước bộ từ vựng là một sự đánh đổi',
        'GPT-2 có 50.257 token và GPT-4 khoảng 100.000. Gộp nhiều hơn thì chuỗi ngắn hơn, nên nhiều chữ vừa context window hơn. Nhưng mỗi token cần một dòng trong bảng embedding và một logit ở output layer, và token hiếm thì ít được train. Tokenizer GPT thật còn tách văn bản bằng một regex trước, để không bao giờ gộp một từ với dấu câu hay dấu cách quanh nó.',
      ),
    },
    {
      type: 'callout',
      md: 'Nhiều lỗi lạ của LLM thật ra là lỗi tokenizer. Model thấy "strawberry" là hai hoặc ba token, không phải mười chữ cái, nên đếm số chữ r rất khó. Con số bị tách thành các mảnh kỳ quặc, làm hại phép tính. Những ngôn ngữ có ít lần gộp trong văn bản train, trong đó có tiếng Việt, cần nhiều token hơn cho cùng một ý, nên tốn tiền hơn và vừa ngữ cảnh ít hơn.',
    },
    {
      type: 'callout',
      md: 'Ở ngôn ngữ và thư viện khác: `tiktoken` của OpenAI (viết bằng Rust, dùng từ Python) encode bằng các bộ từ vựng GPT; `js-tiktoken` làm việc tương tự bằng JavaScript. Llama và nhiều model của Google dùng SentencePiece, gộp ký tự Unicode và lùi về byte khi cần. `tokenizers` của Hugging Face, cũng viết bằng Rust, train và chạy được mọi loại phổ biến.',
    },
    {
      type: 'callout',
      md: '“Vì sao LLM đếm sai số chữ r trong strawberry?” Nó không bao giờ thấy chữ cái. Văn bản được BPE tách thành token, và model nhận một id cho mỗi token. Cách đánh vần bên trong một token chỉ được học gián tiếp, nên các việc với từng chữ cái, đảo ngược một từ hay một số phép tính khó hơn vẻ ngoài.',
    },
    {
      type: 'exercise',
      title: 'Đếm các cặp đứng cạnh nhau',
      prompt: 'Trả về một dict ánh xạ mỗi cặp id đứng cạnh nhau trong `ids` tới số lần nó xuất hiện.',
      hint: 'Lặp qua `zip(ids, ids[1:])` và dùng `counts.get(pair, 0) + 1`.',
    },
    {
      type: 'exercise',
      title: 'Gộp một cặp',
      prompt: 'Trả về một list mới trong đó mọi lần xuất hiện của `pair`, quét từ trái sang phải và không chồng nhau, được thay bằng `new_id`.',
      hint: 'Đi bằng một chỉ số `i`. Nếu `ids[i]` và `ids[i + 1]` tạo thành cặp, thêm `new_id` và nhảy 2 bước, ngược lại thêm `ids[i]` và đi 1 bước.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao tokenizer GPT bắt đầu từ byte mà không từ một danh sách từ?', answer: 'Mọi văn bản ở mọi ngôn ngữ đều là một list byte 0–255, nên không input nào là lạ cả.' },
        { question: 'Vì sao phải áp các lần gộp theo đúng thứ tự đã học?', answer: 'Các lần gộp sau được dựng từ token mà các lần trước tạo ra, như 257 = 256 + "a".' },
      ],
    },
  ],
}
