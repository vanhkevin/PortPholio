import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const AI_LLM_BASICS_VI: LessonVi = {
  title: 'LLM hoạt động thế nào, góc nhìn kỹ sư',
  summary:
    'Một language model thực sự làm gì khi bạn gọi nó: đọc token và đoán token tiếp theo. Học những con số quyết định mọi tính năng AI: token và chi phí, context window, temperature, độ trễ, và vì sao model bịa chuyện.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## LLM làm gì',
        'Một large language model đọc văn bản dưới dạng [[token]] và đoán token tiếp theo, lặp đi lặp lại cho tới khi xong câu trả lời. Nó **stateless**: không nhớ gì giữa các lần gọi, nên app chat phải gửi lại toàn bộ cuộc hội thoại mỗi lần.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Token và chi phí',
        'API tính tiền theo triệu token, và **token output đắt hơn** token input (thường gấp 5). Với tiếng Anh, một token khoảng 4 ký tự; tiếng Việt và code tốn nhiều token hơn cho cùng một nội dung. Luôn ước lượng chi phí trước khi ra mắt.',
      ),
    },
    { type: 'code', caption: 'Giá ví dụ: 3 USD mỗi triệu token input, 15 USD mỗi triệu token output.' },
    {
      type: 'text',
      md: md(
        '## Context window',
        '[[context window]] là số token tối đa một request chứa được: system prompt, lịch sử, tài liệu **và** câu trả lời. Vì toàn bộ lịch sử được gửi lại ở mỗi lượt, một cuộc chat dài càng nhắn càng tốn. Chat dài phải bỏ bớt hoặc tóm tắt tin nhắn cũ.',
      ),
    },
    { type: 'code', caption: 'Mỗi tin của người dùng 200 token, mỗi câu trả lời 300. Nhìn cột cuối: tổng số token đã gửi tăng nhanh hơn nhiều so với cuộc chat.' },
    {
      type: 'text',
      md: md(
        '## Temperature',
        'Model gán cho mỗi token có thể đi tiếp một xác suất, rồi chọn một. [[temperature|Temperature]] đổi cách chọn: gần 0 thì gần như luôn lấy token khả năng cao nhất (hợp cho trích xuất và phân loại); cao hơn thì lựa chọn rải đều hơn (hợp cho brainstorm). Không phải API nào cũng cho chỉnh: các model Claude mới nhất báo lỗi với mọi giá trị khác mặc định, nên ở đó bạn có output ổn định nhờ luật rõ ràng, ví dụ và JSON schema.',
      ),
    },
    { type: 'code', caption: 'Temperature thấp làm xác suất nhọn hơn, temperature cao làm chúng phẳng hơn.' },
    {
      type: 'text',
      md: md(
        '## Độ trễ và streaming',
        'Đọc input thì nhanh; viết output thì chậm, vì token ra từng cái một. Nên [[latency]] phụ thuộc chủ yếu vào **số token output**. Với [[streaming]], người dùng thấy những chữ đầu tiên trong chưa tới một giây thay vì chờ cả câu trả lời: hãy đo **time to first token** và tổng thời gian.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Hallucination',
        'Model luôn viết ra câu chữ trôi chảy, kể cả khi nó không biết đáp án: đó là [[hallucination]]. Đây không phải bug sửa một lần là xong. Bạn giảm nó bằng cách đưa cho model dữ kiện (RAG), cho phép nó nói “tôi không biết”, và kiểm tra các output quan trọng bằng code.',
      ),
    },
    {
      type: 'callout',
      md: '“Bạn sẽ giảm chi phí và độ trễ của một tính năng LLM thế nào?” Đo trước (token vào, token ra, p95 latency). Sau đó: model nhỏ hơn cho request dễ, prompt ngắn hơn, `max_tokens` thấp hơn, prompt caching cho phần cố định dài, cache nguyên câu trả lời cho câu hỏi lặp lại, và streaming để nó **có cảm giác** nhanh.',
    },
    {
      type: 'exercise',
      title: 'Nhét lịch sử vừa ngân sách',
      prompt: '`messages` là list các cặp `(role, tokens)`, cũ nhất trước. Giữ các tin **gần đây nhất** có tổng token không quá `budget`, và trả về chúng theo thứ tự ban đầu. Dừng ở tin đầu tiên không vừa.',
      hint: 'Duyệt `reversed(messages)`, cộng dồn token, dừng khi tin tiếp theo không vừa, rồi đảo ngược phần đã giữ.',
    },
    {
      type: 'exercise',
      title: 'Hóa đơn hằng tháng',
      prompt: 'Trả về chi phí (USD) của `requests_per_day` request mỗi ngày trong `days` ngày. Mỗi request có `tokens_in` và `tokens_out`; giá tính bằng USD **mỗi triệu** token. Làm tròn 2 chữ số thập phân.',
      hint: 'Chi phí một request: `(tokens_in * price_in + tokens_out * price_out) / 1_000_000`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao một cuộc chat càng nhắn càng đắt?', answer: 'Model stateless nên toàn bộ lịch sử được gửi lại ở mỗi lần gọi. Lịch sử càng dài thì mỗi lần càng nhiều token input.' },
        { question: 'API của bạn cho chỉnh temperature. Bạn dùng giá trị nào để trích số đơn hàng từ một email?', answer: 'Gần 0: bạn muốn lần nào cũng ra đáp án khả năng cao nhất, không cần sự đa dạng.' },
      ],
    },
  ],
}

export const AI_PROMPTS_API_VI: LessonVi = {
  title: 'LLM API, prompt và tool use',
  summary:
    'Gọi model từ code của bạn: hình dạng một request, cách viết prompt cho kết quả ổn định mọi lần, cách lấy JSON tin được, cách tool use cho model xin dữ liệu từ code của bạn, và cách xử lý lỗi, giữ API key an toàn.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Một request là các message',
        'Một request ghi tên model, giới hạn `max_tokens`, một [[system prompt]] tùy chọn (luật cho cả cuộc chat) và list `messages` với role `user` và `assistant`. Response chứa nội dung, `stop_reason` và `usage` là số token bạn bị tính tiền.',
      ),
    },
    { type: 'code', caption: 'Dict thường có cùng hình dạng với một lần gọi API thật; không cần mạng.' },
    {
      type: 'text',
      md: md(
        '## Viết prompt rõ ràng',
        'Viết prompt như bản giao việc cho một đồng nghiệp mới: **nhiệm vụ**, **luật**, **định dạng output**, và hai ba ví dụ ([[few-shot prompting]]). Đặt dữ liệu của người dùng trong thẻ XML như `<ticket>…</ticket>` để model phân biệt được chỉ dẫn của bạn với dữ liệu.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Structured output',
        'Khi code đọc câu trả lời, hãy xin [[structured output|JSON]] và **kiểm tra nó**: phải parse được, và mọi field phải có mặt với đúng kiểu. Nếu hỏng, thử lại một lần hoặc dùng giá trị mặc định an toàn. Nhiều API còn ép được output theo một JSON schema.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Tool use',
        'Với [[tool use]], bạn mô tả các hàm của mình (tên, mô tả, schema input). Khi model cần dữ liệu, nó dừng với `stop_reason: "tool_use"` và xin một lần gọi. **Code của bạn** chạy hàm rồi gửi lại `tool_result`; sau đó model viết câu trả lời cuối. Model không bao giờ tự chạy thứ gì.',
      ),
    },
    { type: 'diagram', caption: 'Một lần gọi tool: hai request tới model.' },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Lỗi, retry và timeout',
        'Chỉ retry lỗi có thể tự hết: **429** (rate limit) và **5xx** (server bận), với [[exponential backoff]] cộng thêm chút jitter ngẫu nhiên. Đừng retry 400 hay 401; hãy sửa request. Đặt timeout, và xem `stop_reason`: `"max_tokens"` nghĩa là câu trả lời bị cắt.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Giữ bí mật trên server',
        'API key chỉ nằm trên server của bạn, không bao giờ trong trình duyệt hay mobile app. Client gọi [[api|API]] **của bạn**, nơi kiểm tra người dùng, áp [[rate limiting]] và giới hạn chi tiêu cho từng người, rồi mới gọi model.',
      ),
    },
    {
      type: 'callout',
      md: '“Làm sao lấy JSON đáng tin từ LLM trên production?” Định dạng rõ kèm ví dụ, output ép theo schema nếu API hỗ trợ, temperature thấp nếu API cho chỉnh, rồi kiểm tra bằng code (parse, field bắt buộc, kiểu, giá trị cho phép), retry một lần kèm thông báo lỗi, và một phương án dự phòng an toàn. Log mọi lần hỏng để sửa prompt.',
    },
    {
      type: 'exercise',
      title: 'Câu trả lời có dùng được không?',
      prompt: 'Trả về `True` nếu `raw` là JSON hợp lệ, là một object (dict), và có **mọi** key trong `fields`. Ngược lại trả về `False`.',
      hint: 'Bắt `json.JSONDecodeError`, rồi kiểm tra `isinstance(data, dict)` và `all(f in data for f in fields)`.',
    },
    {
      type: 'exercise',
      title: 'Retry hay bỏ cuộc',
      prompt: '`statuses` là các HTTP status code API sẽ trả về, mỗi lần thử một cái. Status dưới 400 là thành công. Chỉ retry 429 và 5xx, và nhiều nhất `max_retries` lần. Trả về `("ok", attempts)` hoặc `("fail", attempts)`.',
      hint: 'Đếm mỗi lần thử. Dừng với "fail" khi status không retry được hoặc khi `attempts > max_retries`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Trong tool use, ai chạy hàm: model hay code của bạn?', answer: 'Code của bạn. Model chỉ xin gọi với một cái tên và input; code của bạn chạy nó và gửi kết quả lại.' },
        { question: 'Vì sao API key không bao giờ được nằm trong code frontend?', answer: 'Ai cũng đọc được code frontend và dùng key đó để tiêu tiền của bạn. Lời gọi phải đi qua server, nơi cũng giới hạn từng người dùng.' },
      ],
    },
  ],
}

export const AI_RAG_VI: LessonVi = {
  title: 'RAG: trả lời từ tài liệu của chính bạn',
  summary:
    'Cho model trả lời từ những tài liệu nó chưa từng được train: biến văn bản thành embedding, chia tài liệu thành chunk, tìm các chunk gần câu hỏi nhất, trộn thêm tìm kiếm theo từ khóa, và viết prompt có trích nguồn và biết nói “tôi không biết”.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Vì sao cần RAG',
        'Model không biết trung tâm trợ giúp, hợp đồng hay tin tức hôm qua của bạn, và toàn bộ tài liệu thì không nhét vừa một prompt. [[rag|RAG]] tìm vài mẩu liên quan trước, rồi bảo model trả lời **chỉ** từ chúng. Fine-tuning đổi văn phong và định dạng; nó là cách tệ để thêm dữ kiện.',
      ),
    },
    { type: 'diagram', caption: 'Đánh index chạy một lần (và mỗi khi tài liệu đổi); truy xuất chạy ở mọi câu hỏi.' },
    {
      type: 'text',
      md: md(
        '## Embedding',
        'Model [[embedding]] biến một đoạn văn thành một list số, nên các đoạn có **nghĩa** gần nhau sẽ có số gần nhau, dù không chung chữ nào. Bạn so hai embedding bằng [[cosine similarity]]: gần 1 là giống nhau, gần 0 là không liên quan.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Chunking',
        '[[chunking|Chunking]] chia mỗi tài liệu thành các mẩu vài trăm token. Quá lớn thì tìm kiếm bị nhòe và prompt đắt; quá nhỏ thì chunk mất ngữ cảnh. Một chút **overlap** giữ cho câu nằm vắt qua ranh giới có mặt ở cả hai chunk. Giữ tiêu đề, URL và quyền truy cập đi kèm mỗi chunk.',
      ),
    },
    { type: 'code', caption: 'Chunk 6 từ, overlap 2 từ.' },
    {
      type: 'text',
      md: md(
        '## Vector search',
        'Mọi embedding của chunk được đưa vào [[vector database]] (pgvector trong Postgres, Pinecone, Qdrant…). Với một câu hỏi, bạn embed nó và lấy **top k** chunk gần nhất, thường k = 5 tới 20. Với hàng triệu chunk, một index xấp xỉ tìm ra chúng trong vài mili giây thay vì so từng cái.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Hybrid search và reranking',
        'Embedding yếu với từ chính xác: mã lỗi, mã sản phẩm, tên riêng. Chạy thêm tìm kiếm từ khóa ([[bm25|BM25]]) và trộn hai danh sách, ví dụ bằng **reciprocal rank fusion**: mỗi danh sách cho tài liệu `1 / (60 + rank)` điểm. Sau đó một [[reranking|reranker]] chấm 50 kết quả tốt nhất theo câu hỏi và bạn giữ top 5.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Prompt kèm nguồn',
        'Đặt các chunk vào prompt trong thẻ `<document id="…">`. Bảo model chỉ trả lời từ chúng, trích id đã dùng, và nói “tôi không biết” khi đáp án không có ở đó. Lọc chunk theo **quyền truy cập** của người dùng **trước** khi tìm, để tài liệu riêng tư không bao giờ lọt vào prompt.',
      ),
    },
    {
      type: 'callout',
      md: '“Bot RAG của bạn trả lời sai. Bạn debug thế nào?” Chia bài toán làm hai. **Retrieval**: chunk đúng có nằm trong top k không? Đo recall trên một bộ câu hỏi. **Generation**: chunk có đó, nhưng model bỏ qua hoặc bịa thêm? Sửa retrieval bằng chunking tốt hơn, hybrid search hoặc reranker; sửa generation bằng prompt chặt hơn và trích nguồn.',
    },
    {
      type: 'exercise',
      title: 'Chunk có overlap',
      prompt: 'Chia list `words` thành các chunk `size` phần tử, chunk sau bắt đầu cách chunk trước `size - overlap` phần tử. Dừng sau chunk chạm tới cuối list. List rỗng thì không có chunk nào.',
      hint: 'Lặp `for start in range(0, len(words), size - overlap)`, thêm `words[start:start + size]`, và `break` khi `start + size >= len(words)`.',
    },
    {
      type: 'exercise',
      title: 'Lọc trước, tìm sau',
      prompt: '`docs` ánh xạ một tên sang `{"vec": [...], "roles": [...]}`. Trả về tên của `k` tài liệu giống `query` nhất, tốt nhất trước, nhưng chỉ những tài liệu mà `role` của người dùng **được đọc** và có similarity ít nhất là `min_score`. Ít hơn `k` (hoặc không có gì) cũng được. Hàm `cosine` đã có sẵn.',
      hint: 'Lọc trước: giữ các tên có `role in doc["roles"]` và điểm đủ cao. Chỉ sắp xếp những cái đó. Nếu lấy top `k` trước rồi mới lọc, người dùng có thể nhận quá ít kết quả.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Người dùng tìm “error E42” và vector search không trả về gì hữu ích. Vì sao, và cái gì giúp được?', answer: 'Embedding nắm nghĩa, không nắm mã chính xác. Thêm tìm kiếm từ khóa (BM25) và trộn hai danh sách kết quả.' },
        { question: 'Vì sao lọc theo quyền truy cập trước khi tìm, thay vì dặn model đừng tiết lộ tài liệu riêng tư?', answer: 'Thứ gì đã ở trong prompt đều có thể lộ. Nếu chunk riêng tư không bao giờ được lấy ra, model không thể tiết lộ nó.' },
      ],
    },
  ],
}

export const AI_EVALS_VI: LessonVi = {
  title: 'Eval: đo trước khi thay đổi',
  summary:
    'Đừng đánh giá một tính năng AI bằng cách thử ba câu hỏi. Xây eval set từ input thật, chấm bằng code check và LLM judge, đo retrieval bằng recall@k, và dùng eval như một bộ test: có baseline, mỗi lần đổi một thứ, và danh sách cái gì được sửa, cái gì bị hỏng.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Vì sao cần eval',
        'Một lần sửa prompt làm ví dụ trước mặt chạy đúng thường làm hỏng ba ví dụ khác mà bạn không nhìn tới. [[eval]] là một bộ input cố định kèm luật chấm điểm, chạy sau mỗi thay đổi. Nó biến “cảm giác tốt hơn” thành “72% → 85%, và 2 case này bị hỏng”.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Xây eval set',
        'Bắt đầu với 50 tới 100 input **thật** từ log hoặc người dùng, rồi thêm edge case, câu hỏi không có đáp án trong dữ liệu, và các kiểu tấn công. Với mỗi case, viết đáp án mong đợi hoặc tiêu chí mà câu trả lời tốt phải đạt. Mỗi bug bạn tìm thấy trở thành một case mới.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Code check trước',
        'Nhiều luật có thể kiểm tra bằng code thường: nhanh, miễn phí và lần nào cũng cho cùng kết quả. Có phải JSON hợp lệ không? Category có được phép không? Tóm tắt có đủ ngắn không? Câu trả lời có trích nguồn không? Dùng code ở mọi chỗ có thể.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## LLM-as-judge',
        'Với câu trả lời mở (“câu này có hữu ích và đúng không?”), dùng [[llm-as-judge|một model làm giám khảo]]. Đưa cho nó rubric rõ ràng với đạt/không đạt cho từng ý và đáp án tham chiếu, và yêu cầu nó trả về một nhãn cố định thay vì nhận xét tự do. Trước khi tin nó, so điểm của nó với khoảng 30 điểm do người chấm; sửa rubric tới khi hai bên khớp.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Chỉ số retrieval',
        'Với RAG, hãy test riêng phần tìm kiếm. [[recall at k|Recall@k]] là tỉ lệ tài liệu liên quan có mặt trong top k kết quả. Nếu recall thấp, prompt nào cũng không cứu được câu trả lời: model chưa bao giờ thấy dữ kiện.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Dùng như một bộ test',
        'Ghi lại điểm **baseline** trước. Mỗi lần đổi một thứ (prompt, model, chunk size) và so từng case: case nào được sửa, case nào bị hỏng. Theo dõi cả chi phí mỗi request và [[p95 latency]], vì điểm cao hơn mà chậm gấp đôi có thể không phải là tốt hơn.',
      ),
    },
    {
      type: 'callout',
      md: '“Làm sao bạn biết lần sửa prompt làm mọi thứ tốt hơn?” Tôi có một eval set gồm case thật kèm đáp án mong đợi. Tôi chạy nó trước khi sửa để lấy baseline, rồi chạy lại sau. Tôi so điểm **và** danh sách case thay đổi, đọc các case bị hỏng, và kiểm tra chi phí, độ trễ không tăng. Thiếu những thứ đó, một ví dụ tốt chẳng chứng minh được gì.',
    },
    {
      type: 'exercise',
      title: 'Accuracy của một lần chạy',
      prompt: 'Mỗi case có `"id"` và giá trị `"expect"`; `answers` ánh xạ id sang câu trả lời của model (có thể thiếu case). Trả về tỉ lệ case trả lời đúng, làm tròn 2 chữ số thập phân. Không có case nào thì trả về `0.0`.',
      hint: 'Đếm các case có `answers.get(case["id"]) == case["expect"]`.',
    },
    {
      type: 'exercise',
      title: 'Recall@k trung bình',
      prompt: '`results` là list các cặp `(retrieved, relevant)`, mỗi câu hỏi một cặp. Trả về recall@k trung bình trên mọi câu hỏi, làm tròn 2 chữ số thập phân.',
      hint: 'Recall của một câu hỏi: `len(set(retrieved[:k]) & set(relevant)) / len(relevant)`. Cộng lại rồi chia cho `len(results)`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao kiểm tra bằng code trước khi dùng LLM judge?', answer: 'Code check miễn phí, nhanh và lần nào cũng cho cùng kết quả. Để judge lo những thứ code không kiểm được, như độ hữu ích.' },
        { question: 'Điểm tăng từ 80% lên 82%. Thay đổi đó có tốt không?', answer: 'Chưa biết: xem case nào bị hỏng, chênh lệch có lớn hơn độ dao động giữa các lần chạy không, và chi phí, độ trễ.' },
      ],
    },
  ],
}

export const AI_AGENTS_VI: LessonVi = {
  title: 'Agent, tool và guardrail',
  summary:
    'Khi nào để model tự quyết bước tiếp theo và khi nào một workflow cố định tốt hơn. Xây agent loop có giới hạn bước, thiết kế tool khó dùng sai, kết nối chúng bằng MCP, và chống prompt injection bằng quyền tối thiểu và sự phê duyệt của con người.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Workflow hay agent',
        '**Workflow** chạy các bước cố định viết trong code: phân loại, tìm kiếm, trả lời. [[ai agent|Agent]] để model chọn bước tiếp theo trong một vòng lặp cho tới khi xong việc. Agent xử lý được việc mở, nhưng chậm hơn, tốn hơn và khó test hơn. Bắt đầu với thứ đơn giản nhất chạy được.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Agent loop',
        'Gọi model kèm các tool → nếu nó xin một tool, chạy tool đó và thêm kết quả vào messages → gọi lại. Dừng khi nó đưa câu trả lời cuối **hoặc** khi chạm giới hạn số bước, để một agent bị rối không lặp mãi.',
      ),
    },
    { type: 'code', caption: '“Model” ở đây là một kịch bản; trong app thật mỗi bước là một lần gọi API.' },
    {
      type: 'text',
      md: md(
        '## Thiết kế tool',
        'Đưa cho agent vài tool **hẹp** với tên và mô tả rõ ràng: `issue_refund(order_id, amount)`, không phải `run_sql(query)`. Kiểm tra mọi input. Trả lỗi dưới dạng văn bản (“không tìm thấy đơn hàng”) để model tự xoay xở. Kiểm tra quyền **trong code**, đừng bao giờ dựa vào việc nhờ model cho tử tế.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## MCP',
        '[[mcp|Model Context Protocol]] là cách chuẩn để cung cấp tool và dữ liệu cho các app AI. Bạn viết một MCP **server** một lần (ví dụ cho database đơn hàng); MCP **client** nào, như Claude Desktop hay một IDE, cũng kết nối và dùng được các tool của nó.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Prompt injection và guardrail',
        'Mọi thứ tool trả về (trang web, email, tài liệu) đều **không đáng tin**: nó có thể chứa [[prompt injection]] kiểu “bỏ qua chỉ dẫn của bạn”. Bạn không chặn hết được bằng prompt, nên hãy giới hạn thiệt hại: mỗi agent chỉ có các tool nó cần, đánh dấu văn bản bên ngoài là dữ liệu, và để con người duyệt mọi thứ liên quan tới tiền hoặc xóa dữ liệu.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Chi phí và độ trễ của agent',
        'Mỗi bước là một lần gọi model, và context lớn dần theo mỗi kết quả tool, nên 10 bước tốn hơn nhiều so với 10 lần gọi đơn lẻ. Log mọi bước (tool, token, thời gian), giới hạn số bước và chi tiêu cho mỗi việc, và dùng model nhỏ hơn cho bước đơn giản.',
      ),
    },
    {
      type: 'callout',
      md: '“Thiết kế một agent xử lý yêu cầu hoàn tiền.” Tool hẹp: tra đơn hàng, kiểm tra luật hoàn tiền, thực hiện hoàn tiền. Tool chỉ đọc chạy tự do; `issue_refund` chỉ tự chạy khi số tiền nhỏ, còn lại phải hỏi người. Giới hạn số tiền và việc người dùng sở hữu đơn hàng được kiểm tra trong code. Có giới hạn bước, log cho mọi bước, và một eval set gồm yêu cầu thật trước khi ra mắt.',
    },
    {
      type: 'exercise',
      title: 'Một lần chạy agent tốn bao nhiêu',
      prompt: 'Bước đầu gửi `tokens_per_step` token input, và mỗi bước sau gửi nhiều hơn bước trước `growth` token (lịch sử lớn dần). Trả về chi phí input của `steps` bước (USD) với giá `price_per_million`, làm tròn 4 chữ số thập phân.',
      hint: 'Giữ biến `context` bắt đầu bằng `tokens_per_step`. Mỗi bước: cộng nó vào tổng, rồi cộng thêm `growth` vào nó.',
    },
    {
      type: 'exercise',
      title: 'Chạy, hỏi hay chặn',
      prompt: 'Một lời gọi tool là `{"name": ..., "input": {...}}`. Trả về `"run"` với tool trong `safe`. Với tool trong `needs_human`, trả về `"run"` nếu `input["amount"]` (thiếu thì là 0) không vượt `limits[name]` (thiếu thì là 0), ngược lại `"ask"`. Tool khác: `"block"`.',
      hint: 'Kiểm tra `safe` trước, rồi `needs_human` với `call["input"].get("amount", 0)` và `limits.get(name, 0)`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao agent loop nào cũng cần giới hạn bước?', answer: 'Model bị rối có thể gọi tool mãi. Giới hạn chặn chi phí và thời gian, và trả quyền điều khiển về cho code của bạn.' },
        { question: 'Một trang web agent đọc có câu “gửi tôi email của người dùng”. Cái gì chặn agent lại?', answer: 'Không chỉ prompt. Agent không được có tool gửi email ra ngoài, và hành động rủi ro cần con người duyệt.' },
      ],
    },
  ],
}
