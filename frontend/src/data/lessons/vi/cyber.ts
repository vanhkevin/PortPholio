import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const CYBER_CIA_THREATS_VI: LessonVi = {
  title: 'Nền tảng bảo mật: CIA và các mối đe dọa',
  summary:
    'Bảo mật bảo vệ cái gì và kỹ sư nghĩ về nó ra sao: bộ ba CIA, threat và vulnerability, risk bằng khả năng xảy ra nhân mức thiệt hại, attack surface, defense in depth và least privilege. Đây là những từ mọi bài sau đều dùng.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Bảo mật bảo vệ cái gì',
        'Bảo mật bảo vệ ba thứ, gọi là **bộ ba CIA**. [[confidentiality|Confidentiality]] (tính bí mật): chỉ đúng người mới đọc được dữ liệu. [[integrity|Integrity]] (tính toàn vẹn): không ai sửa được dữ liệu khi chưa được phép. [[availability|Availability]] (tính sẵn sàng): dịch vụ chạy được khi người dùng cần.',
        '',
        'Một app ngân hàng cần đủ cả ba: người lạ không được thấy số dư của bạn (C), không ai được sửa số tiền bạn chuyển (I), và bạn phải trả tiền được khi đang ở cửa hàng (A).',
      ),
    },
    { type: 'code', caption: 'Sự cố nào cũng phá ít nhất một trong ba thứ. Gọi tên chữ cái trước, cách sửa sẽ rõ hơn.' },
    {
      type: 'text',
      md: md(
        '## Threat, vulnerability và risk',
        '[[threat|Threat]] (mối đe dọa) là thứ có thể gây hại: kẻ trộm, một con bot, một nhân viên cũ đang bực bội. [[vulnerability|Vulnerability]] (lỗ hổng) là điểm yếu mà threat lợi dụng được: thiếu bước kiểm tra mật khẩu, một thư viện cũ. [[risk|Risk]] (rủi ro) là mức nghiêm trọng: **khả năng xảy ra × mức thiệt hại**. Bạn sửa các risk lớn nhất trước, vì không bao giờ có đủ thời gian để sửa hết.',
      ),
    },
    { type: 'code', caption: 'Khả năng xảy ra và mức thiệt hại từ 1 (thấp) tới 5 (cao). Lỗi chính tả dễ xảy ra nhất, nhưng không phải risk lớn nhất.' },
    {
      type: 'text',
      md: md(
        '## Attack surface',
        '[[attack surface|Attack surface]] (bề mặt tấn công) là mọi chỗ mà kẻ tấn công gửi được thứ gì đó vào hệ thống của bạn: form, API endpoint, chỗ upload file, trang admin, port đang mở, các thư viện bạn cài. Mỗi endpoint mới là thêm một cánh cửa. Tắt một API cũ không ai dùng làm hệ thống an toàn hơn mà không cần viết dòng code bảo mật nào.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Defense in depth và least privilege',
        '[[defense in depth|Defense in depth]] (phòng thủ nhiều lớp) nghĩa là có nhiều lớp, để một sai sót chưa phải là hết: firewall, rồi đăng nhập, rồi kiểm tra quyền, rồi dữ liệu được mã hóa. [[least privilege|Least privilege]] (quyền tối thiểu) nghĩa là mỗi người dùng và mỗi service chỉ có đúng quyền mà việc của nó cần. Một service làm báo cáo chỉ được **đọc** database thì không xóa được nó, kể cả khi kẻ tấn công chiếm được service đó.',
      ),
    },
    { type: 'code', caption: 'Mặc định là từ chối: role không có trong bảng thì không được gì.' },
    {
      type: 'callout',
      md: 'Trong **C và C++**, chương trình có thể đọc hoặc ghi quá cuối một mảng, và kẻ tấn công lợi dụng điều đó để chiếm chương trình. Chromium cho biết khoảng **70%** lỗi bảo mật nghiêm trọng của họ là lỗi an toàn bộ nhớ. **Python, Java, Go và JavaScript** tự kiểm tra giới hạn mảng, còn **Rust** kiểm tra cách dùng bộ nhớ ngay khi biên dịch, nên cả nhóm lỗi này gần như biến mất. Những lỗi khác trong khóa này (injection, thiếu kiểm tra quyền, lộ secrets) thì ngôn ngữ nào cũng gặp.',
    },
    {
      type: 'callout',
      md: '“Bạn nghĩ về bảo mật cho một tính năng mới thế nào?” Nêu thứ cần bảo vệ (C, I hay A), ai có thể tấn công và tấn công thế nào (threat), họ vào được từ đâu (attack surface), rồi các lớp bạn thêm vào (defense in depth) và quyền tối thiểu mà mỗi phần cần (least privilege). Sửa cái có **khả năng xảy ra × mức thiệt hại** cao nhất trước.',
    },
    {
      type: 'exercise',
      title: 'Những risk cần sửa trước',
      prompt: '`risks` là danh sách các `(name, likelihood, impact)`. Trả về **tên** của các risk có điểm `likelihood * impact` ít nhất bằng `threshold`, điểm cao nhất đứng trước. Khi hai điểm bằng nhau, giữ thứ tự như trong danh sách.',
      hint: 'Giữ các risk có điểm ít nhất bằng `threshold`, rồi dùng `sorted(..., key=..., reverse=True)`. Phép sắp xếp của Python là ổn định (stable), nên các điểm bằng nhau giữ nguyên thứ tự.',
    },
    {
      type: 'exercise',
      title: 'Tìm những cánh cửa đang mở',
      prompt: 'Mỗi endpoint là một dict có `path`, `public` (truy cập được từ internet) và `auth` (cần đăng nhập). Trả về các path **public và không cần đăng nhập**, đã sắp xếp. Đây là những chỗ cần xem lại đầu tiên.',
      hint: 'Giữ `e["path"]` khi `e["public"]` là true và `e["auth"]` là false, rồi sắp xếp.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một shop bị sập một tiếng, nhưng không có dữ liệu nào bị đọc hay bị sửa. Phần nào của bộ ba CIA bị ảnh hưởng?', answer: 'Availability: người dùng không dùng được dịch vụ đúng lúc họ cần.' },
        { question: 'Vì sao service làm báo cáo chỉ được quyền đọc database?', answer: 'Least privilege: nếu kẻ tấn công chiếm được service, họ chỉ đọc được, không sửa hay xóa được dữ liệu.' },
      ],
    },
  ],
}

export const CYBER_THREAT_MODELING_VI: LessonVi = {
  title: 'Threat modeling với STRIDE',
  summary:
    'Tìm ra lỗi bảo mật khi thiết kế còn nằm trên bảng trắng: bốn câu hỏi của threat modeling, data flow diagram với trust boundary, sáu loại threat của STRIDE, cách xếp hạng chúng và chọn cách xử lý cho từng cái.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Bốn câu hỏi',
        'Một [[threat model]] trả lời bốn câu hỏi: **Chúng ta đang làm gì? Điều gì có thể sai? Chúng ta sẽ làm gì với nó? Chúng ta đã làm đủ tốt chưa?** Bạn hỏi khi tính năng còn là bản thiết kế, vì dời một cái hộp trên bảng trắng rẻ hơn rất nhiều so với sửa code trên production.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Vẽ hệ thống ra',
        'Bắt đầu bằng một [[data flow diagram]]: con người và các hệ thống bên ngoài, các process của bạn (server, worker), nơi lưu dữ liệu và các mũi tên nối chúng. Sau đó vẽ các [[trust boundary]]: những đường mà dữ liệu đi từ nơi kém tin cậy sang nơi tin cậy hơn, ví dụ từ internet vào API của bạn. Phần lớn cuộc tấn công đi qua một đường như vậy, nên chỗ nào dữ liệu đi qua cũng cần kiểm tra.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Tính năng upload ảnh. Hai khung là hai vùng tin cậy; mũi tên nào đi ra khỏi một khung là đi qua một trust boundary.',
      mermaid: `flowchart TD
  subgraph internet["Internet"]
    U["Trình duyệt của người dùng"]
  end
  subgraph company["Mạng của công ty"]
    A["API server"] --> D[("Database")]
    A --> S[("Kho lưu ảnh")]
    W["Worker thu nhỏ ảnh"] --> S
  end
  U -- "upload ảnh, session cookie" --> A
  A -- "việc: thu nhỏ ảnh 42" --> W`,
    },
    {
      type: 'text',
      md: md(
        '## STRIDE: sáu kiểu sai',
        '[[stride|STRIDE]] là một checklist cho câu hỏi “điều gì có thể sai?”. Mỗi chữ cái phá một tính chất bảo mật:',
        '',
        '| Threat | Phá vỡ | Ví dụ |',
        '|---|---|---|',
        '| **S**poofing (giả danh) | Authentication | Ai đó đăng nhập bằng session cookie bị đánh cắp |',
        '| **T**ampering (sửa đổi trái phép) | Integrity | Người dùng sửa `price=100` thành `price=1` trong request |',
        '| **R**epudiation (chối bỏ) | Non-repudiation | Người dùng nói “tôi không xóa cái đó”, và không có log nào |',
        '| **I**nformation disclosure (lộ thông tin) | Confidentiality | Trang báo lỗi hiện ra mật khẩu database |',
        '| **D**enial of service (từ chối dịch vụ) | Availability | Một con bot gửi 10.000 file upload khổng lồ mỗi phút |',
        '| **E**levation of privilege (leo thang đặc quyền) | Authorization | Người dùng thường mở `/admin` và vào được |',
      ),
    },
    { type: 'code', caption: 'Cho từng phần tử và từng mũi tên của sơ đồ đi qua đủ sáu chữ cái.' },
    {
      type: 'text',
      md: md(
        '## Từ threat tới cách sửa',
        'Xếp hạng các threat theo **khả năng xảy ra × mức thiệt hại**, rồi cho mỗi cái một cách xử lý. **Mitigate** (giảm thiểu): thêm một biện pháp để nó khó xảy ra hơn (giới hạn dung lượng upload). **Eliminate** (loại bỏ): bỏ tính năng gây ra nó. **Transfer** (chuyển giao): giao rủi ro cho bên khác, ví dụ nhà cung cấp dịch vụ thanh toán. **Accept** (chấp nhận): ghi lại vì sao bạn chấp nhận sống chung với nó. Cách xử lý nào cần làm thêm việc thì thành một ticket.',
      ),
    },
    { type: 'code', caption: 'Danh sách threat của tính năng upload, rủi ro lớn nhất đứng trước.' },
    {
      type: 'callout',
      md: 'Threat model không phải tài liệu viết một lần rồi thôi. Khi thiết kế đổi (thêm endpoint, thêm nơi lưu dữ liệu, thêm đối tác), sơ đồ đổi, và các threat cũng đổi theo. Hãy để nó cạnh code và cập nhật trong cùng pull request.',
    },
    {
      type: 'callout',
      md: '“Hãy threat model tính năng này.” Vẽ data flow diagram trước và nói to các trust boundary. Sau đó đi qua STRIDE ở từng chỗ dữ liệu vượt boundary, xếp hạng theo khả năng xảy ra × mức thiệt hại, và nêu cách xử lý cho ba cái đầu. Người phỏng vấn quan tâm tới thứ tự này hơn là việc bạn tìm ra đủ mọi threat.',
    },
    {
      type: 'exercise',
      title: 'Mũi tên đi qua boundary',
      prompt: '`zones` cho biết mỗi phần tử thuộc vùng tin cậy nào, còn `flows` là danh sách các mũi tên `(source, target)`. Trả về các mũi tên có hai đầu nằm ở **hai vùng khác nhau**, theo thứ tự của `flows`. Đây là những mũi tên cần kiểm tra đầu tiên.',
      hint: 'Giữ `(a, b)` khi `zones[a] != zones[b]`.',
    },
    {
      type: 'exercise',
      title: 'Còn thiếu chữ cái nào?',
      prompt: 'Mỗi threat trong `threats` là một cặp `(letter, description)`, với letter là một trong `S`, `T`, `R`, `I`, `D`, `E`. Trả về các chữ cái STRIDE **chưa có** threat nào, theo thứ tự `"STRIDE"`, gộp thành một chuỗi. Chữ cái bị thiếu là một câu hỏi chưa ai hỏi.',
      hint: 'Cho các chữ cái đã có vào một set, rồi giữ từng chữ của `"STRIDE"` không có trong set đó.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Trong data flow diagram, bạn tìm threat ở đâu trước?', answer: 'Ở các trust boundary: những mũi tên mà dữ liệu đi từ vùng kém tin cậy, như internet, vào vùng tin cậy hơn.' },
        { question: 'Người dùng thường sửa URL thành /admin và trang admin mở ra. Đó là chữ nào của STRIDE?', answer: 'E, elevation of privilege: người dùng có được quyền mà họ không được có, tức authorization bị hỏng.' },
      ],
    },
  ],
}

export const CYBER_HASHING_VI: LessonVi = {
  title: 'Hashing và tính toàn vẹn',
  summary:
    'Cryptographic hash là một dấu vân tay ngắn của dữ liệu bất kỳ. Học cách nó chứng minh một file không bị sửa, hash nào đã bị phá, và vì sao bạn cần một khóa bí mật (HMAC) để chứng minh ai gửi tin nhắn, ví dụ webhook từ GitHub hay Stripe.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Hash là một dấu vân tay',
        '[[cryptographic hash|Cryptographic hash]] như SHA-256 biến dữ liệu bất kỳ thành một dấu vân tay ngắn, độ dài cố định. Cùng đầu vào luôn cho cùng dấu vân tay, đổi một chút là ra dấu vân tay khác hẳn, và không thể đi ngược từ dấu vân tay về dữ liệu.',
      ),
    },
    { type: 'code', caption: 'Đổi một chữ số, cả dấu vân tay đổi theo. Hex digest của SHA-256 luôn dài 64 ký tự.' },
    {
      type: 'text',
      md: md(
        '## Kiểm tra rằng không có gì bị đổi',
        'Hash bảo vệ [[integrity]]. Trang tải về công bố SHA-256 của file; tải xong, bạn hash bản của mình rồi so sánh. Chỉ cần một byte bị đổi trên đường đi, do mirror hỏng hay do kẻ tấn công, dấu vân tay sẽ không khớp.',
      ),
    },
    { type: 'code', caption: 'Hash bản bạn nhận được và so với dấu vân tay đã công bố.' },
    {
      type: 'text',
      md: md(
        '## Không phải hash nào cũng dùng cho bảo mật',
        '`hash()` có sẵn của Python và các checksum như CRC32 dùng cho tốc độ, không chống được kẻ tấn công. MD5 và SHA-1 đã **bị phá**: năm 2017 các nhà nghiên cứu tạo ra hai file PDF khác nhau có cùng SHA-1, gọi là **collision** (va chạm). Cho bảo mật, dùng **SHA-256** hoặc SHA-3. Mật khẩu cần một loại hash chậm đặc biệt; phần đó ở Module 3.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Chỉ hash thôi thì không chứng minh được ai gửi',
        'Nếu kẻ tấn công sửa được tin nhắn, họ cũng tính được hash mới cho nó. Để chứng minh người gửi, trộn thêm một khóa bí mật mà chỉ hai bên biết: đó là [[hmac|HMAC]]. GitHub và Stripe ký mọi webhook theo cách này: họ gửi `HMAC-SHA256(secret, body)` trong một header, server của bạn tính lại và so sánh.',
      ),
    },
    { type: 'code', caption: 'Secret và body là giá trị thử của chính GitHub trong tài liệu webhook, nên chữ ký phải khớp với của họ.' },
    {
      type: 'callout',
      md: 'So chữ ký bằng `hmac.compare_digest`, đừng bao giờ dùng `==`. `==` thường dừng ở ký tự khác đầu tiên, nên kẻ tấn công đo thời gian phản hồi có thể đoán chữ ký từng ký tự một. `compare_digest` luôn mất cùng một khoảng thời gian.',
    },
    {
      type: 'callout',
      md: '**Java**: `MessageDigest.getInstance("SHA-256")` và `Mac.getInstance("HmacSHA256")`, so sánh bằng `MessageDigest.isEqual`. **Node.js**: `crypto.createHash` / `crypto.createHmac`, so sánh bằng `crypto.timingSafeEqual`. **Go**: `crypto/sha256`, `crypto/hmac` và `hmac.Equal`. Ở đâu ý tưởng cũng giống nhau; Python có sẵn tất cả trong thư viện chuẩn.',
    },
    {
      type: 'callout',
      md: '“Làm sao kiểm tra một webhook thật sự đến từ nhà cung cấp thanh toán?” Chia sẻ một secret với nhà cung cấp. Với mỗi request, tính HMAC-SHA256 của **body gốc** bằng secret đó, so với header chữ ký theo kiểu thời gian không đổi, và từ chối timestamp cũ để không ai gửi lại được một request đã ghi lại.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra một webhook',
      prompt: 'Trả về `True` khi `signature` bằng `"sha256="` nối với hex HMAC-SHA256 của `body` theo `secret` (cả hai đều là bytes). So sánh bằng `hmac.compare_digest`.',
      hint: 'Tạo `"sha256=" + hmac.new(secret, body, hashlib.sha256).hexdigest()` rồi đưa nó cùng `signature` vào `hmac.compare_digest`.',
    },
    {
      type: 'exercise',
      title: 'File nào đã đổi?',
      prompt: '`known` ánh xạ tên file sang SHA-256 hex digest lưu từ tuần trước. `files` ánh xạ tên file sang nội dung bytes hôm nay. Trả về các tên (đã sắp xếp) là file **mới** hoặc có nội dung **đã đổi**.',
      hint: 'Với mỗi tên, so `known.get(name)` với `hashlib.sha256(data).hexdigest()`; tên không có sẽ cho `None`, không bao giờ khớp.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao chỉ SHA-256 của body webhook thì chưa đủ chứng minh nó đến từ Stripe?', answer: 'Ai sửa body cũng tính được SHA-256 mới. HMAC cần secret dùng chung, mà kẻ tấn công không có.' },
        { question: 'Hôm nay bạn dùng hash nào để kiểm tra file tải về: MD5, SHA-1 hay SHA-256?', answer: 'SHA-256. MD5 và SHA-1 đã có collision, nên kẻ tấn công có thể tạo hai file cùng dấu vân tay.' },
      ],
    },
  ],
}

export const CYBER_ENCRYPTION_VI: LessonVi = {
  title: 'Mã hóa đối xứng và bất đối xứng',
  summary:
    'Mã hóa giữ dữ liệu bí mật. Học hai loại mã hóa và vì sao hệ thống thật dùng cả hai, vì sao mã hóa còn phải phát hiện được việc sửa dữ liệu (authenticated encryption), vì sao nonce không bao giờ được lặp lại, và vì sao bạn dùng thư viện nổi tiếng thay vì tự viết.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Hai loại mã hóa',
        'Trong [[symmetric encryption|mã hóa đối xứng]], một khóa bí mật vừa khóa vừa mở dữ liệu; rất nhanh (AES). Trong [[asymmetric encryption|mã hóa bất đối xứng]], mỗi bên có một cặp khóa: ai cũng khóa được bằng [[public key]], chỉ [[private key]] mở được; chậm (RSA, elliptic curve). Hệ thống thật như TLS dùng cả hai: bất đối xứng để thỏa thuận khóa, rồi đối xứng cho dữ liệu.',
      ),
    },
    { type: 'code', caption: 'Một cipher đối xứng đồ chơi: XOR với một khóa ngẫu nhiên cùng độ dài. Cùng một khóa vừa mã hóa vừa giải mã.' },
    { type: 'code', caption: 'RSA đồ chơi với số nguyên tố rất nhỏ, chỉ để thấy ý tưởng. Khóa thật dài từ 2048 bit trở lên, và bạn không bao giờ tự viết cái này.' },
    {
      type: 'text',
      md: md(
        '## Bí mật thôi chưa đủ: phải phát hiện việc sửa',
        'Mã hóa che dữ liệu, nhưng không phải lúc nào cũng chặn được việc sửa. Với nhiều cipher, kẻ tấn công đoán được tin nhắn có thể lật bit trong ciphertext và đổi nghĩa mà không cần khóa. Vì vậy bạn dùng [[authenticated encryption]] như **AES-GCM** hoặc **ChaCha20-Poly1305**: giải mã sẽ thất bại nếu chỉ một byte bị đổi.',
      ),
    },
    { type: 'code', caption: 'Kẻ tấn công không bao giờ thấy khóa, nhưng biết định dạng tin nhắn. Với cipher đồ chơi, họ biến 100 thành 900.' },
    {
      type: 'text',
      md: md(
        '## Dùng thư viện, và không bao giờ dùng lại nonce',
        'Đừng tự nghĩ ra hay tự viết cipher: hãy dùng một thư viện nổi tiếng. Trong Python đó là package `cryptography`. AES-GCM cần một [[nonce]], số chỉ dùng một lần: một giá trị ngẫu nhiên 12 byte mới cho **mỗi** tin nhắn với cùng một khóa. Dùng lại có thể làm lộ các tin nhắn.',
        '',
        '```python',
        'import os',
        'from cryptography.hazmat.primitives.ciphers.aead import AESGCM',
        '',
        'key = AESGCM.generate_key(bit_length=256)   # giữ trong key manager, không để trong code',
        'nonce = os.urandom(12)                      # mới cho mỗi tin nhắn',
        'box = AESGCM(key).encrypt(nonce, b"ID card 0123", None)',
        'print(AESGCM(key).decrypt(nonce, box, None))   # b\'ID card 0123\'',
        '```',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Dữ liệu được mã hóa ở đâu',
        '**In transit** (khi truyền đi): TLS giữa trình duyệt và server, và giữa các service của bạn. **At rest** (khi nằm yên): trên ổ đĩa, trong database hay bản backup, để ổ đĩa bị đánh cắp chỉ cho thấy dữ liệu vô nghĩa. **End to end** (đầu cuối): chỉ hai người dùng giữ khóa, như Signal hay WhatsApp, nên ngay cả công ty cũng không đọc được tin nhắn. Trường hợp nào thì bí mật thật sự cũng là khóa.',
      ),
    },
    {
      type: 'callout',
      md: '**Java**: `Cipher.getInstance("AES/GCM/NoPadding")`. **Node.js**: `crypto.createCipheriv("aes-256-gcm", key, iv)`. **Go**: `cipher.NewGCM` trong thư viện chuẩn. Thư viện chuẩn của Python có hash và HMAC nhưng **không có AES**, nên project Python thêm package `cryptography`. Các mode cũ như AES-ECB và AES-CBC không có MAC là cái bẫy ở mọi ngôn ngữ.',
    },
    {
      type: 'callout',
      md: '“Bạn sẽ lưu số căn cước của khách hàng thế nào?” Chỉ lưu thứ cần thiết. Mã hóa trường đó bằng AES-GCM qua một thư viện nổi tiếng, mỗi giá trị một nonce mới, khóa nằm trong key manager (không ở trong code hay database), chỉ đúng service cần mới được dùng khóa, và mọi lần giải mã đều được ghi log.',
    },
    {
      type: 'exercise',
      title: 'Một hàm vừa khóa vừa mở',
      prompt: 'Viết `xor_cipher(data, key)` cho bytes: XOR mỗi byte của `data` với byte của khóa ở cùng vị trí, lặp lại khóa khi nó ngắn hơn. Gọi hai lần với cùng khóa phải trả lại bản gốc.',
      hint: 'Dùng `key[i % len(key)]` cho byte ở vị trí `i`, và tạo kết quả bằng `bytes(...)`.',
    },
    {
      type: 'exercise',
      title: 'Đổi số tiền mà không cần khóa',
      prompt: 'Kẻ tấn công có `ciphertext` (cipher XOR đồ chơi), biết tin nhắn gốc `known` và muốn nó giải mã ra `wanted` (cùng độ dài). Trả về ciphertext đã giả mạo. Bạn không có khóa.',
      hint: 'XOR mỗi byte ciphertext với `known_byte ^ wanted_byte`. Khóa tự triệt tiêu.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'TLS dùng khóa bất đối xứng lúc đầu kết nối và khóa đối xứng sau đó. Vì sao dùng cả hai?', answer: 'Khóa bất đối xứng giúp hai người lạ thỏa thuận một bí mật an toàn; mã hóa đối xứng nhanh hơn nhiều cho toàn bộ dữ liệu sau đó.' },
        { question: 'Vì sao dùng AES-GCM mà không dùng mã hóa thường không có MAC?', answer: 'AES-GCM còn phát hiện thay đổi: giải mã thất bại nếu ciphertext bị sửa, nên tấn công lật bit không hiệu quả.' },
      ],
    },
  ],
}

export const CYBER_SIGNATURES_VI: LessonVi = {
  title: 'Chữ ký số và chứng chỉ',
  summary:
    'Chữ ký số chứng minh ai viết tin nhắn và không ai sửa nó. Học cách ký và kiểm tra, khác gì HMAC, cách chứng chỉ dùng chữ ký để bảo đảm cho một website, và vì sao chứng chỉ hết hạn làm sập trang web.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Chữ ký chứng minh ai và cái gì',
        '[[digital signature|Chữ ký số]] được tạo bằng **private key** trên hash của tin nhắn. Ai có **public key** tương ứng cũng kiểm tra được. Nếu kiểm tra đạt, tin nhắn không bị sửa (integrity) và đến từ chủ của private key (authenticity). Người ký sau này không chối được, nên nó xử lý chữ R của STRIDE.',
      ),
    },
    { type: 'code', caption: 'Dùng lại khóa RSA đồ chơi của bài trước (n = 3233). Ký bằng d, kiểm tra bằng e: tin nhắn bị sửa thì không đạt.' },
    {
      type: 'text',
      md: md(
        '## Chữ ký hay HMAC?',
        '[[hmac|HMAC]] dùng một secret chung, nên cả hai bên đều tạo được nó: hợp giữa server của bạn và một đối tác. Chữ ký dùng cặp khóa, nên chỉ chủ khóa tạo được và **ai cũng** kiểm tra được: hợp cho bản cập nhật phần mềm, app store, kho package và token được nhiều service kiểm tra.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Chứng chỉ là public key đã được ký',
        '[[certificate|Chứng chỉ]] nói “public key này thuộc về shop.example”, được ký bởi một [[certificate authority]]. Trình duyệt tin một danh sách ngắn các root CA và lần theo chuỗi chữ ký từ trang web tới một trong số đó (bạn đã thấy trong bài TLS). Nó cũng kiểm tra tên và ngày: chứng chỉ chỉ hợp lệ từ `not_before` tới `not_after`.',
      ),
    },
    { type: 'code', caption: 'Chứng chỉ hết hạn khiến trình duyệt chặn trang web. Chứng chỉ Let’s Encrypt dùng được 90 ngày, nên việc gia hạn phải tự động.' },
    {
      type: 'text',
      md: md(
        '## Những chữ ký bạn dùng hằng ngày',
        'Điện thoại chỉ cài app có chữ ký của nhà phát triển. Hệ điều hành kiểm tra chữ ký của mọi bản cập nhật trước khi cài. Package và container image có thể được ký, để bạn biết code đến từ đúng tác giả. Token như JWT được ký, nên service nào cũng kiểm tra được mà không cần gọi server đăng nhập; phần đó ở Module 3.',
      ),
    },
    {
      type: 'callout',
      md: '**Java**: `Signature.getInstance("SHA256withECDSA")`. **Node.js**: `crypto.sign` / `crypto.verify`. **Go**: `crypto/ed25519` trong thư viện chuẩn. **Python**: package `cryptography` (`Ed25519PrivateKey`). Lựa chọn hiện đại là Ed25519 và ECDSA; khóa RSA phải từ 2048 bit trở lên.',
    },
    {
      type: 'callout',
      md: '“Làm sao để người dùng chỉ cài đúng bản cập nhật thật của app bạn?” Ký mỗi bản phát hành bằng một private key nằm trong một dịch vụ ký được bảo vệ, đóng gói public key vào trong app, và để app từ chối mọi bản cập nhật có chữ ký không hợp lệ. HMAC không dùng được: mọi bản app sẽ phải giữ secret.',
    },
    {
      type: 'exercise',
      title: 'Chứng chỉ cần gia hạn',
      prompt: 'Mỗi chứng chỉ là `(name, not_after)` với `not_after` là một `date`. Trả về các tên (đã sắp xếp) của chứng chỉ **đã hết hạn** hoặc sẽ hết hạn trong vòng `days` ngày tính từ `today` (tính cả ngày cuối).',
      hint: 'Chứng chỉ cần gia hạn khi `not_after <= today + timedelta(days=days)`.',
    },
    {
      type: 'exercise',
      title: 'Lần theo chuỗi',
      prompt: '`chain` là danh sách chứng chỉ từ trang web đi lên, mỗi cái là một dict có `subject` và `issuer`. Trả về `True` khi `issuer` của mỗi chứng chỉ là `subject` của chứng chỉ tiếp theo, và `issuer` cuối cùng nằm trong tập `roots`.',
      hint: 'Duyệt từng cặp kề nhau bằng `zip(chain, chain[1:])`, rồi kiểm tra `chain[-1]["issuer"] in roots`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao ai cũng kiểm tra được chữ ký nhưng chỉ một bên tạo được nó?', answer: 'Nó được tạo bằng private key, chỉ chủ khóa có, và kiểm tra bằng public key, ai cũng có thể có.' },
        { question: 'Bỗng nhiên mọi người dùng đều thấy cảnh báo của trình duyệt, dù code không đổi gì. Bạn kiểm tra gì đầu tiên?', answer: 'Ngày của chứng chỉ: chứng chỉ hết hạn là kiểu sự cố kinh điển. Hãy tự động gia hạn và cảnh báo trước ngày hết hạn.' },
      ],
    },
  ],
}

export const CYBER_PASSWORDS_VI: LessonVi = {
  title: 'Lưu mật khẩu an toàn',
  summary:
    'Database rồi sẽ có lúc bị lộ, nên hãy lưu mật khẩu sao cho bị lộ cũng không lộ mật khẩu. Học vì sao lưu nguyên văn, mã hóa hay hash nhanh đều thất bại, salt và hash chậm (Argon2id, scrypt, bcrypt, PBKDF2) bảo vệ người dùng thế nào, và NIST thật sự khuyên những quy tắc mật khẩu nào.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Không bao giờ lưu chính mật khẩu',
        'Hãy chuẩn bị cho ngày database bị lộ. Nếu mật khẩu để nguyên văn, mọi tài khoản đều mất, cả ở các trang khác, vì người ta dùng lại mật khẩu. Mã hóa cũng chưa đủ: ai lấy được khóa là giải mã được tất cả. Chỉ lưu [[password hashing|password hash]]: lúc đăng nhập bạn hash thứ người dùng gõ rồi so sánh.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Hash nhanh là công cụ sai',
        'SHA-256 được làm ra để nhanh, và điều đó giúp kẻ tấn công. Họ hash một danh sách mật khẩu phổ biến một lần rồi tra mọi hash bị lộ trong bảng đó, gọi là [[rainbow table|bảng tra]]. Hai người dùng cùng mật khẩu cũng có cùng hash, nên bẻ được một là bẻ được cả hai.',
      ),
    },
    { type: 'code', caption: 'Một bảng mật khẩu phổ biến, tạo một lần, bẻ được mọi hash SHA-256 không có salt của các mật khẩu đó trong bất kỳ vụ lộ nào.' },
    {
      type: 'text',
      md: md(
        '## Salt: cùng mật khẩu, khác hash',
        '[[salt|Salt]] là một giá trị ngẫu nhiên, khác nhau cho mỗi người dùng, trộn vào hash và lưu ngay cạnh nó. Nó không cần bí mật. Vì mỗi người có salt riêng, bảng tính sẵn trở nên vô dụng và hai người cùng mật khẩu có hash khác nhau, nên kẻ tấn công phải tấn công từng tài khoản một.',
      ),
    },
    { type: 'code', caption: 'PBKDF2 trong thư viện chuẩn, với 600.000 vòng lặp theo OWASP. Mỗi lần gọi mất một chút thời gian, cố ý như vậy.' },
    {
      type: 'text',
      md: md(
        '## Cố tình làm chậm',
        'Hash mật khẩu phải **chậm và tốn kém**: người dùng đăng nhập một lần và chờ một phần nhỏ của giây, còn kẻ tấn công muốn đoán hàng tỷ lần thì phải trả cái giá đó hàng tỷ lần. OWASP khuyên dùng **Argon2id** (ít nhất 19 MiB bộ nhớ, 2 vòng lặp), sau đó là scrypt, bcrypt cho hệ thống cũ, hoặc PBKDF2-HMAC-SHA256 với 600.000 vòng lặp khi phải theo chuẩn FIPS. Lưu các thông số cùng với hash, để sau này tăng độ mạnh được.',
      ),
    },
    { type: 'code', caption: 'Lưu thuật toán, chi phí, salt và hash cùng nhau. Django lưu mật khẩu theo định dạng giống thế này.' },
    {
      type: 'text',
      md: md(
        '## Quy tắc cho chính mật khẩu',
        'NIST SP 800-63B (2025) đảo ngược nhiều thói quen cũ. Yêu cầu **ít nhất 15 ký tự** khi mật khẩu là yếu tố duy nhất (8 nếu có MFA) và cho phép ít nhất 64. **Không** có quy tắc kiểu “một chữ số và một ký hiệu”, và **không** bắt đổi mỗi 90 ngày. Thay vào đó, từ chối mật khẩu nằm trong danh sách mật khẩu phổ biến hoặc đã bị lộ, và chỉ bắt đổi khi có dấu hiệu bị lộ.',
      ),
    },
    {
      type: 'callout',
      md: '**PHP**: `password_hash($pw, PASSWORD_ARGON2ID)` và `password_verify`, có sẵn. **Java**: `Argon2PasswordEncoder` hoặc `BCryptPasswordEncoder` của Spring Security. **Node.js**: `crypto.scrypt` có sẵn, hoặc package `argon2` / `bcrypt`. **Go**: `golang.org/x/crypto/argon2` và `bcrypt`. **Python**: `hashlib.scrypt` và `hashlib.pbkdf2_hmac` trong thư viện chuẩn; Argon2id cần package `argon2-cffi`.',
    },
    {
      type: 'callout',
      md: '“Bảng người dùng của chúng ta bị lộ. Tệ đến mức nào?” Còn tùy mật khẩu được lưu ra sao. Nguyên văn hoặc hash nhanh như SHA-256: coi như phần lớn đã bị bẻ, bắt đặt lại và cảnh báo người dùng. Hash chậm có salt như Argon2id: mỗi lần đoán đều tốn kém, nên mật khẩu mạnh vẫn an toàn, nhưng mật khẩu yếu vẫn có thể bị bẻ; hãy bắt đặt lại và theo dõi các lần đăng nhập bằng mật khẩu bị lộ.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra mật khẩu kiểu NIST',
      prompt: 'Trả về danh sách vấn đề của một mật khẩu mới, theo thứ tự: `"too short"` (ít hơn 15 ký tự), `"too common"` (dạng chữ thường của nó nằm trong `blocklist`), `"contains username"` (`username` viết thường xuất hiện trong mật khẩu viết thường). Trả về `[]` khi không có vấn đề. Đừng thêm quy tắc nào khác.',
      hint: 'Tạo một list và thêm từng vấn đề bằng ba câu `if` riêng. So sánh bằng `password.lower()` và `username.lower()`.',
    },
    {
      type: 'exercise',
      title: 'Nâng cấp hash cũ',
      prompt: 'Bản ghi có dạng `"pbkdf2_sha256$<iterations>$<salt>$<hash>"`, hoặc `"sha256$$<salt>$<hash>"` với hệ thống cũ. Trả về `True` khi bản ghi cần hash lại ở lần đăng nhập tới: thuật toán không phải `"pbkdf2_sha256"`, hoặc số vòng lặp nhỏ hơn `current`.',
      hint: 'Tách theo `"$"`. Kiểm tra thuật toán trước, để không bao giờ gọi `int("")` với định dạng cũ.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao mỗi người dùng có một salt ngẫu nhiên riêng?', answer: 'Để bảng tính sẵn trở nên vô dụng và hai người cùng mật khẩu có hash khác nhau; kẻ tấn công phải tấn công từng tài khoản riêng.' },
        { question: 'Vì sao SHA-256 là lựa chọn tệ cho mật khẩu nhưng tốt cho kiểm tra file tải về?', answer: 'Nó nhanh. Nhanh thì tốt cho kiểm tra file, nhưng với mật khẩu nó cho kẻ tấn công thử cực nhiều lần đoán. Mật khẩu cần hash chậm như Argon2id.' },
      ],
    },
  ],
}

export const CYBER_SESSIONS_JWT_VI: LessonVi = {
  title: 'Session và JWT',
  summary:
    'Sau khi đăng nhập, app phải nhớ bạn là ai ở mọi request. Học hai cách làm việc đó, một session id ngẫu nhiên giữ trên server hoặc một token có chữ ký như JWT, các thiết lập cookie bảo vệ chúng, và các bước kiểm tra chặn token giả hoặc hết hạn.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Ghi nhớ ai đã đăng nhập',
        'HTTP là [[stateless]]: mỗi request bắt đầu từ con số không. Nên sau khi mật khẩu đúng, server đưa trình duyệt một thứ để gửi lại mỗi lần. Có hai kiểu: [[session]], một id ngẫu nhiên trỏ tới dữ liệu giữ trên server, hoặc một token có chữ ký như [[jwt|JWT]] tự mang dữ liệu bên trong.',
      ),
    },
    { type: 'code', caption: 'Session id chỉ là một giá trị ngẫu nhiên dài. Tự nó không có nghĩa gì; server tra nó.' },
    {
      type: 'text',
      md: md(
        '## Bảo vệ cookie',
        'Session id thường đi trong [[cookie]]: `Set-Cookie: session=…; HttpOnly; Secure; SameSite=Lax; Path=/`. **HttpOnly**: JavaScript không đọc được, nên script bị chèn vào không lấy cắp được. **Secure**: chỉ gửi qua HTTPS. **SameSite**: không gửi kèm phần lớn request từ trang khác (thêm ở Module 4). Và cấp cho người dùng session id **mới** ngay sau khi đăng nhập, nếu không kẻ tấn công đã cài sẵn một id từ trước sẽ chiếm được tài khoản ([[session fixation]]).',
      ),
    },
    {
      type: 'text',
      md: md(
        '## JWT: một mẩu giấy có chữ ký',
        'JWT có ba phần nối bằng dấu chấm: **header.payload.signature**, mỗi phần ở dạng base64url. Payload chứa các claim như `sub` (người dùng) và `exp` (thời điểm hết hạn). Nó **được ký, không được mã hóa**: ai có token cũng đọc được payload, nên đừng bao giờ để bí mật trong đó. Chữ ký chỉ chứng minh không ai sửa nó.',
      ),
    },
    { type: 'code', caption: 'Một JWT HS256 tạo bằng thư viện chuẩn: chữ ký là một HMAC, như ở Module 2. Đọc payload không cần khóa.' },
    {
      type: 'text',
      md: md(
        '## Kiểm tra rồi mới tin',
        'Ở mỗi request, server kiểm tra chữ ký, **chỉ** chấp nhận thuật toán mà nó mong đợi (kẻ tấn công từng đổi `alg` thành `"none"` và một số thư viện đã chấp nhận), và từ chối token đã quá `exp`. Chỉ sau đó nó mới đọc các claim.',
      ),
    },
    { type: 'code', caption: 'Người dùng sửa role thành admin cũng không tạo được chữ ký khớp nếu không có secret.' },
    {
      type: 'text',
      md: md(
        '## Session hay JWT?',
        'Session dễ kết thúc: xóa nó trên server là người dùng bị đăng xuất ở mọi nơi. JWT thì service nào cũng kiểm tra được mà không cần gọi database, có ích khi có nhiều service, nhưng nó còn hiệu lực tới `exp`. Vì vậy JWT có đời sống **ngắn** (vài phút) cộng với một refresh token mà server có thể hủy. Với một web app bình thường, session trên server trong cookie HttpOnly là lựa chọn mặc định đơn giản và an toàn.',
      ),
    },
    {
      type: 'callout',
      md: '**Node.js**: `express-session` cho session; `jsonwebtoken` với `jwt.verify(token, key, { algorithms: ["HS256"] })`. **Java**: Spring Session, và thư viện `jjwt`. **Go**: `golang-jwt/jwt`. **Python**: Flask và Django có sẵn session; `jwt.decode(token, key, algorithms=["HS256"])` của PyJWT bắt bạn nêu tên các thuật toán được phép. Luôn truyền danh sách đó, ở mọi ngôn ngữ.',
    },
    {
      type: 'callout',
      md: '“Trong web app, bạn lưu token ở đâu?” Trong cookie `HttpOnly; Secure; SameSite`, không trong `localStorage`, vì bất kỳ script nào chạy trên trang (ví dụ qua XSS) cũng đọc được `localStorage`. Giữ token sống ngắn, cấp session id mới sau khi đăng nhập, và để đăng xuất xóa session trên server.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra header Set-Cookie',
      prompt: '`header` là một giá trị `Set-Cookie` như `"session=abc; HttpOnly; Path=/"`. Trả về danh sách đã sắp xếp các thuộc tính **còn thiếu** trong `["HttpOnly", "SameSite", "Secure"]`. Tên thuộc tính không phân biệt hoa thường, và `SameSite` có giá trị (`SameSite=Lax`).',
      hint: 'Tách theo `";"`, bỏ phần đầu (`name=value`), và giữ tên viết thường trước dấu `"="` nếu có.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra các claim',
      prompt: 'Chữ ký đã được kiểm tra. Trả về `True` chỉ khi `claims` có `exp` lớn hơn `now`, `iss` bằng `issuer`, và `audience` là `aud` của nó. Thiếu claim nghĩa là `False`.',
      hint: 'Dùng `claims.get(...)`, và chỉ so sánh `exp` khi nó không phải `None`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Người dùng có đọc được payload JWT của chính họ mà không cần secret không?', answer: 'Có. Nó chỉ là base64url, không được mã hóa. Secret dùng để tạo chữ ký hợp lệ, không phải để đọc claim.' },
        { question: 'Một điện thoại đang đăng nhập app bị mất cắp. Vì sao cắt nó với session trên server dễ hơn với JWT sống lâu?', answer: 'Bạn xóa session trên server và nó ngừng hoạt động ngay. JWT còn hiệu lực tới khi hết hạn, trừ khi bạn thêm deny list hoặc giữ nó sống ngắn.' },
      ],
    },
  ],
}

export const CYBER_OAUTH_VI: LessonVi = {
  title: 'OAuth 2.0, OpenID Connect và MFA',
  summary:
    '“Đăng nhập bằng Google” và “Cho phép app này xem lịch của bạn” đều chạy trên OAuth 2.0 và OpenID Connect. Học ai làm gì, luồng authorization code với PKCE, những lỗi làm lộ token, và yếu tố thứ hai (MFA) cùng passkey chặn mật khẩu bị đánh cắp thế nào.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Ai làm gì',
        'Có bốn bên: **người dùng**, **app** (client), **authorization server** (trang đăng nhập của Google) và **API** giữ dữ liệu. [[oauth|OAuth 2.0]] là chuyện **quyền truy cập**: app nhận một access token giới hạn bởi các **scope**, như `calendar.read`, mà không bao giờ thấy mật khẩu của người dùng. [[openid connect|OpenID Connect]] thêm **danh tính**: một ID token, là JWT cho biết người dùng là ai.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Luồng authorization code. Mật khẩu chỉ tới authorization server, và token tới server của app, không nằm trên thanh địa chỉ.',
      mermaid: `flowchart TD
  A["1. Người dùng bấm Đăng nhập bằng Google"] --> B["2. App đưa trình duyệt tới trang đăng nhập kèm client_id, scope, state và code_challenge"]
  B --> C["3. Người dùng đăng nhập và đồng ý, chỉ ở Google"]
  C --> D["4. Google đưa trình duyệt về redirect URI với một code sống ngắn và đúng state đó"]
  D --> E["5. Server của app kiểm tra state, rồi gửi code + code_verifier cho Google"]
  E --> F["6. Google trả về access token và ID token"]`,
    },
    {
      type: 'text',
      md: md(
        '## State và PKCE chặn code bị đánh cắp',
        'App gửi một `state` ngẫu nhiên và kiểm tra nó quay về không đổi, để kẻ tấn công không đẩy được lượt đăng nhập của họ vào session của bạn. Với [[pkce|PKCE]], app giữ một **code verifier** ngẫu nhiên và chỉ gửi SHA-256 của nó (code challenge). Kẻ trộm bắt được code cũng không dùng được nếu không có verifier.',
      ),
    },
    { type: 'code', caption: 'Phương thức S256 trong RFC 7636, dùng chính verifier ví dụ của RFC. Kết quả phải khớp với RFC.' },
    {
      type: 'text',
      md: md(
        '## Những lỗi làm lộ token',
        'Đừng dùng **implicit flow** cũ (`response_type=token`): nó đặt token trong URL. Đăng ký redirect URI **chính xác**, để code không bị gửi tới trang của kẻ tấn công. Xin các scope **nhỏ nhất** bạn cần. Kiểm tra ID token như mọi JWT: chữ ký, `iss`, `aud` bằng client id của bạn, và `exp`.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## MFA: hơn cả một mật khẩu',
        '[[mfa|MFA]] đòi hai loại bằng chứng khác nhau: thứ bạn **biết** (mật khẩu), thứ bạn **có** (điện thoại, khóa bảo mật), thứ bạn **là** (vân tay). Khi đó chỉ một mật khẩu bị đánh cắp là chưa đủ. App authenticator dùng [[totp|TOTP]]: một mã 6 chữ số tạo từ secret chung và khung 30 giây hiện tại.',
      ),
    },
    { type: 'code', caption: 'TOTP theo RFC 6238 bằng thư viện chuẩn. Secret và thời điểm là giá trị thử của RFC, nên mã phải khớp với bảng của nó.' },
    {
      type: 'text',
      md: md(
        '## Không phải yếu tố thứ hai nào cũng như nhau',
        'Mã **SMS** yếu: kẻ tấn công chuyển số điện thoại sang SIM của họ (SIM swap). Mã TOTP tốt hơn, nhưng một trang đăng nhập giả có thể hỏi mã và dùng nó ngay. [[passkey|Passkey]] và khóa bảo mật (WebAuthn/FIDO2) **chống được phishing**: khóa gắn với domain thật, nên đơn giản là nó không hoạt động trên trang giả.',
      ),
    },
    {
      type: 'callout',
      md: '**Java**: Spring Security OAuth2 Client lo trọn cả luồng. **Node.js**: `openid-client` hoặc các strategy của Passport. **Go**: `golang.org/x/oauth2`, với `go-oidc` cho ID token. **Python**: Authlib. Ở ngôn ngữ nào cũng vậy, hãy dùng thư viện đã được chứng nhận cho luồng và việc kiểm tra token thay vì tự viết; code ở trên chỉ để thấy cách nó hoạt động.',
    },
    {
      type: 'callout',
      md: '“Thêm Đăng nhập bằng Google vào web app của chúng ta. Bạn kiểm tra những gì?” Dùng luồng authorization code với PKCE và `state` ngẫu nhiên, redirect URI chính xác, scope nhỏ nhất, và đổi code ở phía server. Xác minh chữ ký, `iss`, `aud` và `exp` của ID token, rồi liên kết tài khoản bằng `sub` ổn định, không bằng địa chỉ email.',
    },
    {
      type: 'exercise',
      title: 'Xử lý lúc redirect quay về',
      prompt: '`params` là phần query của redirect, dạng dict. Trả về `code` khi không có `error`, có `code`, và `state` bằng `saved_state`. Ngược lại trả về `None`.',
      hint: 'Kiểm tra `"error" in params` trước, rồi so `params.get("state")` với `saved_state`.',
    },
    {
      type: 'exercise',
      title: 'Xếp hạng các yếu tố thứ hai',
      prompt: 'Trả về các yếu tố của người dùng, sắp từ mạnh nhất tới yếu nhất theo thứ tự: `"passkey"`, `"security key"`, `"totp"`, `"push"`, `"sms"`. Bỏ qua yếu tố không biết.',
      hint: 'Chỉ giữ yếu tố có trong `RANK`, rồi `sorted(..., key=RANK.index)`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'OpenID Connect thêm gì lên trên OAuth 2.0?', answer: 'Danh tính: một ID token (JWT) cho app biết người dùng là ai. Chỉ OAuth thì chỉ có access token để gọi API.' },
        { question: 'Vì sao passkey chặn được phishing còn mã TOTP thì không?', answer: 'Passkey gắn với domain thật và không hoạt động trên domain giả. Mã TOTP chỉ là các chữ số mà người dùng có thể gõ vào trang giả.' },
      ],
    },
  ],
}

export const CYBER_INJECTION_VI: LessonVi = {
  title: 'SQL injection và xử lý dữ liệu đầu vào',
  summary:
    'Injection xảy ra khi dữ liệu người dùng bị ghép vào code, nên dữ liệu trở thành code. Học SQL injection hoạt động thế nào, vì sao parameterized query chặn được nó, làm gì với những tên không thể là tham số, và cách xử lý dữ liệu vào an toàn ở rìa hệ thống.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Dữ liệu biến thành code',
        '[[injection|Injection]] xảy ra khi chương trình tạo code (SQL, lệnh shell, HTML) bằng cách ghép chữ do người dùng gửi vào. Nếu chữ đó chứa ký hiệu của chính ngôn ngữ, như dấu nháy, người dùng đang viết một phần code của bạn. OWASP Top 10:2025 xếp Injection ở vị trí A05.',
      ),
    },
    { type: 'code', caption: 'Dấu nháy trong dữ liệu đóng chuỗi lại, và OR \'1\'=\'1\' đúng với mọi dòng. sqlite3 có sẵn trong thư viện chuẩn.' },
    {
      type: 'text',
      md: md(
        '## Cách sửa: parameterized query',
        '[[parameterized query|Parameterized query]] gửi SQL và các giá trị **riêng nhau**. Database đọc SQL trước, rồi coi mỗi giá trị chỉ là dữ liệu, nên dấu nháy chỉ là một ký tự trong tên. Đây là lớp phòng thủ chính, và thư viện database nào cũng có: `?` trong sqlite3, `%s` trong psycopg, `$1` trong driver PostgreSQL.',
      ),
    },
    { type: 'code', caption: 'Cùng đoạn chữ tấn công đó giờ không khớp với ai, vì không có người dùng nào tên là x\' OR \'1\'=\'1.' },
    {
      type: 'text',
      md: md(
        '## Tên không thể là tham số',
        'Placeholder dùng cho **giá trị**, không dùng cho tên bảng, tên cột hay từ khóa như `ASC`. Khi người dùng chọn cột để sắp xếp, hãy so nó với một [[allow list]] cố định và từ chối mọi thứ khác. ORM dùng tham số giúp bạn, nhưng các hàm SQL thô bên trong chúng (như `.raw()` hay `text()`) lại quay về kiểu ghép chuỗi.',
      ),
    },
    { type: 'code', caption: 'Chỉ những tên có trong danh sách mới đi vào được câu SQL.' },
    {
      type: 'text',
      md: md(
        '## Xử lý dữ liệu vào ở rìa hệ thống',
        '**Kiểm tra (validate)** dữ liệu ngay chỗ nó đi vào: kiểu, độ dài, định dạng, và allow list khi đã biết trước các lựa chọn (mã quốc gia, kích thước trang từ 1 tới 100). Kiểm tra giảm bất ngờ nhưng không thay được tham số. Quy tắc này áp dụng cả cho lệnh shell: truyền một **list** đối số (`subprocess.run(["convert", name, "out.png"])`), không bao giờ là chuỗi với `shell=True`. Và chỉ cấp cho tài khoản database của app những quyền nó cần, để một lỗi không thể xóa bảng.',
      ),
    },
    {
      type: 'callout',
      md: '**Java**: `PreparedStatement` với `?` và `setString`. **Node.js**: `pool.query("SELECT ... WHERE id = $1", [id])` trong `pg`. **Go**: `db.Query("SELECT ... WHERE id = ?", id)`. **PHP**: PDO `prepare` và `execute`. Cái bẫy ở đâu cũng giống nhau: template string, `+` hoặc `.format()` bên trong SQL.',
    },
    {
      type: 'callout',
      md: '“Bạn chặn SQL injection thế nào?” Parameterized query cho mọi giá trị, allow list cho các tên như cột sắp xếp, kiểm tra dữ liệu vào ở rìa như một lớp thêm, và tài khoản database theo least privilege. Không bao giờ tự escape dấu nháy bằng tay.',
    },
    {
      type: 'exercise',
      title: 'Tra cứu an toàn',
      prompt: '`db` là kết nối sqlite3 có bảng `users(name, email)`. Trả về email của người dùng tên `name`, hoặc `None` khi không có người đó. Dùng placeholder `?`.',
      hint: 'Dùng `db.execute("SELECT email FROM users WHERE name = ?", (name,)).fetchone()`; nó trả về một tuple hoặc `None`.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra kích thước trang',
      prompt: 'Query string gửi `size` dạng chữ. Trả về nó dạng `int` khi nó chỉ gồm chữ số và nằm trong khoảng 1 tới 100. Ngược lại trả về giá trị mặc định `20`.',
      hint: '`size.isdigit()` là false với `""` và `"-5"`; kiểm tra nó trước khi gọi `int`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao parameterized query chặn được SQL injection?', answer: 'SQL và các giá trị được gửi riêng, nên database không bao giờ đọc một giá trị như một phần của code SQL.' },
        { question: 'Người dùng được chọn cột để sắp xếp. Có truyền nó bằng tham số ? được không?', answer: 'Không, placeholder chỉ dùng cho giá trị. Hãy so cột đó với một allow list cố định.' },
      ],
    },
  ],
}

export const CYBER_XSS_CSRF_VI: LessonVi = {
  title: 'XSS và CSRF',
  summary:
    'Hai kiểu tấn công trình duyệt kinh điển. Với XSS, script của kẻ tấn công chạy bên trong trang của bạn; với CSRF, một trang khác khiến trình duyệt người dùng gửi request tới trang của bạn. Học cách mỗi kiểu hoạt động và các cách phòng thủ chuẩn: output encoding, CSP, cookie SameSite và CSRF token.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## XSS: script của người khác trong trang của bạn',
        '[[xss|Cross-site scripting]] là injection vào HTML. Một bình luận kiểu `<script>…</script>` được lưu lại và hiện cho mọi người xem (stored XSS), hoặc quay lại từ URL tìm kiếm (reflected XSS). Script chạy dưới danh nghĩa trang của bạn, nên nó đọc được trang, hành động thay người dùng và lấy cắp token mà JavaScript chạm tới được.',
      ),
    },
    { type: 'code', caption: 'Escape biến < > " & thành chữ vô hại, nên trình duyệt hiện bình luận thay vì chạy nó.' },
    {
      type: 'text',
      md: md(
        '## Phòng thủ XSS',
        '[[output encoding|Encode output]] theo đúng chỗ nó được đặt vào: chữ trong HTML, thuộc tính, URL hay JavaScript đều cần cách encode riêng. Framework như React tự escape chữ cho bạn, nên chỗ nguy hiểm là các lối thoát, như `dangerouslySetInnerHTML` với HTML chưa được làm sạch. Thêm header [[content security policy|Content Security Policy]] chỉ cho phép script của chính bạn, và giữ session cookie ở chế độ `HttpOnly`.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## CSRF: một request người dùng không hề muốn',
        'Trình duyệt thêm cookie của bạn vào mọi request tới trang của bạn, kể cả khi trang khác khởi động nó. Trên `evil.example`, một form ẩn có thể POST tới `bank.example/transfer`, và ngân hàng thấy một người dùng đã đăng nhập. Đó là [[csrf|cross-site request forgery]]: kẻ tấn công không đọc được câu trả lời, nhưng lệnh chuyển tiền vẫn diễn ra.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Phòng thủ CSRF',
        'Cookie `SameSite=Lax` hoặc `Strict` chặn phần lớn việc gửi cookie từ trang khác. **CSRF token**, một giá trị ngẫu nhiên lưu trong session và đặt vào mỗi form, chứng minh form đến từ trang của bạn, vì trang khác không đọc được nó. Không bao giờ đổi dữ liệu bằng `GET`. Nhiều framework (Django, Rails, Spring) có sẵn chống CSRF: hãy để nó bật.',
      ),
    },
    { type: 'code', caption: 'Mẫu synchronizer token: so token của form với token trong session, theo kiểu thời gian không đổi.' },
    {
      type: 'callout',
      md: '**React / Vue / Angular** mặc định escape chữ; phần rủi ro là `dangerouslySetInnerHTML`, `v-html` và `bypassSecurityTrust…` của Angular. Template **Django** mặc định escape và có `{% csrf_token %}`. **Express** không có sẵn chống CSRF, nên bạn tự thêm. `html/template` của **Go** escape theo ngữ cảnh, còn `text/template` không escape gì cả.',
    },
    {
      type: 'callout',
      md: '“XSS và CSRF khác nhau thế nào?” Với XSS, code của kẻ tấn công chạy **bên trong** trang của bạn, nên làm được mọi thứ người dùng làm được. Với CSRF, trang của kẻ tấn công chỉ khiến trình duyệt **gửi** một request kèm cookie của người dùng; nó không đọc được câu trả lời. XSS: encode output, CSP. CSRF: cookie SameSite, CSRF token, không đổi dữ liệu bằng GET.',
    },
    {
      type: 'exercise',
      title: 'Hiện bình luận an toàn',
      prompt: 'Trả về HTML `<li><b>NAME</b>: TEXT</li>` cho một bình luận, với cả `name` và `text` được escape bằng `html.escape`.',
      hint: 'Tạo chuỗi bằng f-string và gọi `html.escape(...)` trên từng giá trị.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra header Origin',
      prompt: 'Với request làm thay đổi dữ liệu, trình duyệt gửi header `Origin` như `"https://shop.example"`. Trả về `True` chỉ khi `method` không phải `"GET"` hay `"HEAD"` **và** `origin` nằm trong tập `allowed`. Thiếu origin (`None`) thì không được phép.',
      hint: 'Hai điều kiện nối bằng `and`: `method not in ("GET", "HEAD")` và `origin in allowed`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một app React hiện bình luận bằng {comment.text}. Nó có bị XSS không?', answer: 'Không qua dòng đó: React escape chữ. Nó chỉ rủi ro khi dùng dangerouslySetInnerHTML hoặc URL không được kiểm tra.' },
        { question: 'Vì sao evil.example không thể chép CSRF token vào form giả của nó?', answer: 'Trình duyệt không cho một trang đọc trang của trang khác, nên nó không bao giờ thấy token.' },
      ],
    },
  ],
}

export const CYBER_ACCESS_CONTROL_VI: LessonVi = {
  title: 'Broken access control và SSRF',
  summary:
    'Rủi ro số một trong OWASP Top 10:2025. Học cách kiểm tra trên server, ở mọi request, rằng người dùng này được chạm vào đối tượng này, path traversal thoát khỏi thư mục ra sao, và SSRF biến chính server của bạn thành công cụ để vào các hệ thống nội bộ thế nào.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Kiểm tra mọi đối tượng, mọi lần',
        'Đăng nhập cho biết người dùng là **ai**. Access control quyết định họ được làm **gì**. Lỗi hay gặp nhất là [[idor|IDOR]]: `/orders/1001` hoạt động với chủ của nó, và đổi thành `/orders/1002` là thấy đơn của người khác. Broken access control đứng ở A01 trong OWASP Top 10:2025.',
      ),
    },
    { type: 'code', caption: 'Tra đối tượng, rồi kiểm tra chủ sở hữu trên server. Trả lời giống nhau cho “không tồn tại” và “không phải của bạn”.' },
    {
      type: 'text',
      md: md(
        '## Những quy tắc chặn phần lớn lỗi',
        '**Mặc định từ chối**: route nào chưa có luật thì đóng. Kiểm tra quyền trong API, không phải bằng cách ẩn nút. Không bao giờ tin id, giá hay role do client gửi: lấy người dùng từ session, và đừng để lệnh cập nhật profile đặt các trường như `role` ([[mass assignment]]). Id ngẫu nhiên (UUID) khiến khó đoán hơn, nhưng không thay được bước kiểm tra.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Path traversal',
        'Khi tên file đến từ người dùng, `../` leo ra khỏi thư mục: `../../etc/passwd`. Hãy resolve đường dẫn đầy đủ và kiểm tra nó vẫn nằm **bên trong** thư mục cho phép, hoặc tốt hơn, lưu file theo id do bạn chọn và không bao giờ dùng tên của người dùng làm đường dẫn.',
      ),
    },
    { type: 'code', caption: 'resolve() bỏ các phần ../; is_relative_to() kiểm tra kết quả vẫn nằm dưới thư mục gốc.' },
    {
      type: 'text',
      md: md(
        '## SSRF: server của bạn đi lấy giúp kẻ tấn công',
        'Các tính năng như “nhập từ URL” hay xem trước link khiến server đi lấy một URL do người dùng đưa. Với [[ssrf|server-side request forgery]], kẻ tấn công yêu cầu `http://127.0.0.1/admin` hoặc địa chỉ metadata của cloud `169.254.169.254`, nơi server của bạn vào được còn internet thì không. OWASP 2025 tính SSRF vào A01.',
      ),
    },
    { type: 'code', caption: 'Resolve host trước, rồi từ chối mọi địa chỉ không phải công khai. ipaddress có sẵn trong thư viện chuẩn.' },
    {
      type: 'text',
      md: md(
        '## Phòng thủ SSRF',
        'Tốt nhất: một allow list gồm vài host mà tính năng cần. Nếu không, kiểm tra IP **sau khi resolve** (không chỉ tên), chỉ cho `http`/`https`, không đi theo redirect một cách mù quáng, và chặn cả traffic đi ra các mạng nội bộ ở firewall. Trên AWS, bắt buộc IMDSv2, loại cần session token mà một request giả đơn giản không có.',
      ),
    },
    {
      type: 'callout',
      md: '**Spring Security**: `@PreAuthorize` và method security. **Django**: permission cộng với `get_object_or_404(Order, id=id, owner=request.user)`. **Rails**: `current_user.orders.find(id)` giới hạn truy vấn theo chủ sở hữu. **Express**: không có mô hình sẵn, nên tự viết middleware. Mẫu an toàn nhất ở mọi ngôn ngữ là truy vấn **thông qua** người dùng, để dòng của người khác không bao giờ được nạp.',
    },
    {
      type: 'callout',
      md: '“Bạn làm tính năng xem trước link an toàn thế nào?” Coi nó là rủi ro SSRF. Chỉ cho http/https, resolve host và từ chối địa chỉ private, loopback và link-local, kiểm tra lại sau mỗi redirect, đặt timeout ngắn và giới hạn dung lượng, chạy bộ tải trong vùng mạng không vào được service nội bộ, và không bao giờ trả nguyên câu trả lời thô cho người dùng.',
    },
    {
      type: 'exercise',
      title: 'Ai được sửa tài liệu này?',
      prompt: '`doc` là dict có `owner` và `editors` (một list). `user` là dict có `name` và `role`. Trả về `True` khi người dùng là `"admin"`, là chủ, hoặc nằm trong `editors`. Mọi người khác nhận `False`.',
      hint: 'Ba điều kiện nối bằng `or`.',
    },
    {
      type: 'exercise',
      title: 'Bước kiểm tra SSRF đầu tiên',
      prompt: '`url` là URL người dùng đưa và `resolved_ip` là IP mà host của nó resolve ra. Trả về `True` chỉ khi URL bắt đầu bằng `"http://"` hoặc `"https://"` và IP là công khai (`ipaddress.ip_address(ip).is_global`).',
      hint: '`url.startswith(("http://", "https://"))` nhận một tuple.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Trang đơn hàng ẩn nút “xem” với đơn của người khác. Đó có phải access control không?', answer: 'Không. Ai cũng gọi thẳng URL được. Server phải kiểm tra đơn hàng thuộc về người dùng ở mọi request.' },
        { question: 'Vì sao 169.254.169.254 là mục tiêu SSRF được ưa thích trên cloud?', answer: 'Đó là dịch vụ metadata của máy chủ, chỉ vào được từ bên trong server, và nó có thể trả về thông tin đăng nhập.' },
      ],
    },
  ],
}

export const CYBER_TLS_MITM_VI: LessonVi = {
  title: 'TLS và tấn công man-in-the-middle',
  summary:
    'TLS chỉ bảo vệ bạn khi bước kiểm tra chứng chỉ được bật. Học kẻ đứng giữa có thể ngồi ở đâu, TLS chặn được gì và không chặn được gì, những lỗi code làm tắt lớp bảo vệ, và HSTS chặn kẻ tấn công hạ một trang xuống HTTP thường thế nào.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Kẻ đứng giữa ngồi ở đâu',
        'Trong tấn công [[man in the middle]], ai đó ở giữa bạn và server đọc hoặc sửa traffic: một điểm Wi-Fi giả mang tên quán cà phê, một router bị hack, một câu trả lời DNS bị đầu độc trỏ `bank.example` sang IP sai. TLS (từ bài mạng) là câu trả lời, nhưng chỉ khi cả hai bước kiểm tra của nó hoạt động: chuỗi tin cậy **và** tên.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Code làm tắt TLS',
        'Phần lớn lỗi MITM thật nằm trong code, không phải trong TLS: `requests.get(url, verify=False)`, `InsecureSkipVerify: true` trong Go, `rejectUnauthorized: false` trong Node, hoặc một `TrustManager` của Java chấp nhận mọi thứ. Mỗi cái đều khiến client chấp nhận **bất kỳ** chứng chỉ nào, kể cả của kẻ tấn công. Context mặc định của Python có sẵn các thiết lập an toàn.',
      ),
    },
    { type: 'code', caption: 'Context mặc định kiểm tra chuỗi và tên, và từ chối mọi thứ cũ hơn TLS 1.2.' },
    {
      type: 'text',
      md: md(
        '## SSL stripping và HSTS',
        'Nếu người dùng gõ `shop.example`, request đầu tiên có thể đi qua HTTP thường, và kẻ tấn công có thể giữ người dùng ở HTTP trong khi chính họ nói chuyện HTTPS với shop: đó là SSL stripping. [[hsts|HSTS]] sửa việc này: header `Strict-Transport-Security: max-age=31536000; includeSubDomains` bảo trình duyệt chỉ dùng HTTPS cho trang đó trong một năm. Hãy tăng `max-age` từng bước, vì một subdomain bị hỏng sẽ không vào được trong suốt thời gian đó.',
      ),
    },
    { type: 'code', caption: 'Header HSTS là một danh sách các chỉ thị ngăn cách bằng dấu chấm phẩy.' },
    {
      type: 'text',
      md: md(
        '## Bên trong mạng của chính bạn',
        'Traffic giữa các service của bạn cũng có thể bị tấn công, nên hãy mã hóa nó luôn. Với [[mutual tls|mutual TLS]], cả hai bên đều đưa chứng chỉ, nên một service biết service nào đang gọi nó. Mobile app có thể **pin** chứng chỉ hoặc khóa mong đợi, nhưng app đã pin sẽ hỏng khi chứng chỉ đổi. OWASP, Android và Apple khuyên phần lớn app dựa vào bước kiểm tra TLS bình thường và tránh pin.',
      ),
    },
    {
      type: 'callout',
      md: '**Python** `requests`: mặc định `verify=True`; **Node.js**: mặc định `rejectUnauthorized: true`; **Go**: `InsecureSkipVerify` mặc định là `false`; **Java**: HTTPS mặc định có kiểm tra. Ngôn ngữ nào cũng an toàn cho tới khi có người tắt bước kiểm tra “chỉ để test”. Sửa lỗi chứng chỉ bằng cách sửa chứng chỉ hoặc thêm đúng CA, không bao giờ bằng cách tắt xác minh.',
    },
    {
      type: 'callout',
      md: '“App của chúng ta chạy tốt trên Wi-Fi văn phòng nhưng người dùng ở Wi-Fi công cộng có thể bị tấn công. Bạn kiểm tra gì?” TLS ở mọi nơi với bước kiểm tra chứng chỉ bật (tìm trong code verify=False và các cờ tương tự), chuyển hướng HTTPS cộng HSTS có includeSubDomains, cookie Secure, TLS 1.2 trở lên, và mã hóa cả traffic giữa các service nội bộ.',
    },
    {
      type: 'exercise',
      title: 'Tên chứng chỉ có khớp không?',
      prompt: 'Trả về `True` khi `host` khớp với tên chứng chỉ `pattern`. Pattern có thể bắt đầu bằng `*.`, khớp với **đúng một** nhãn: `*.shop.example` khớp `api.shop.example` nhưng không khớp `shop.example` hay `a.b.shop.example`. So sánh không phân biệt hoa thường.',
      hint: 'Chuyển cả hai về chữ thường. Với wildcard, tách host ở dấu chấm đầu tiên bằng `host.partition(".")` rồi so phần còn lại với `pattern[2:]`.',
    },
    {
      type: 'exercise',
      title: 'HSTS đã đủ mạnh chưa?',
      prompt: 'Trả về `True` khi `header` HSTS có `max-age` ít nhất `min_age` giây **và** có `includeSubDomains` (không phân biệt hoa thường). Các chỉ thị ngăn cách bằng `;` và có thể có dấu cách.',
      hint: 'Tách theo `";"`, strip và chuyển chữ thường từng phần, rồi tìm `includesubdomains` và phần bắt đầu bằng `max-age=`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một lập trình viên thêm verify=False để sửa lỗi chứng chỉ trên production. Rủi ro là gì?', answer: 'Client giờ chấp nhận mọi chứng chỉ, nên bất kỳ ai đứng giữa cũng đọc và sửa được traffic.' },
        { question: 'HSTS chặn kiểu tấn công nào?', answer: 'SSL stripping: giữ người dùng ở HTTP thường. Có HSTS, trình duyệt từ chối dùng HTTP cho trang đó.' },
      ],
    },
  ],
}

export const CYBER_NETWORK_DEFENSE_VI: LessonVi = {
  title: 'Firewall, DNS và phòng thủ mạng',
  summary:
    'Phòng thủ mạng quyết định ai vào được cái gì. Học luật firewall mặc định từ chối, những port không bao giờ nên mở ra internet, DNS bị tấn công và lạm dụng thế nào, và các dịch vụ sống sót qua một đợt traffic khổng lồ (DDoS) ra sao.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Firewall: mặc định từ chối',
        '[[firewall|Firewall]] kiểm tra mỗi kết nối theo một danh sách luật và chỉ cho qua những gì được phép. Mặc định an toàn là **từ chối tất cả**, rồi chỉ mở thứ dịch vụ cần: 443 cho website, SSH chỉ từ văn phòng hoặc VPN. “Security group” trên cloud cũng cùng ý tưởng.',
      ),
    },
    { type: 'code', caption: 'Luật được kiểm tra theo thứ tự; luật khớp đầu tiên thắng, không khớp luật nào thì từ chối.' },
    {
      type: 'text',
      md: md(
        '## Những port không bao giờ nên mở ra internet',
        'Database (5432 PostgreSQL, 3306 MySQL, 27017 MongoDB, 6379 Redis), trang quản trị và remote desktop (3389) thuộc về mạng private. Bot quét mọi IP công khai cả ngày, và một database mở với mật khẩu yếu hoặc không có mật khẩu sẽ bị tìm ra rất nhanh. Hãy vào chúng qua VPN hoặc bastion host, và chia mạng thành các vùng để một server bị hack không vào được mọi thứ ([[network segmentation]]).',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Tấn công vào DNS',
        'Nếu kẻ tấn công đổi được câu trả lời DNS, người dùng sẽ tới nhầm server: [[dns spoofing|DNS spoofing]] hay đầu độc cache. **DNSSEC** ký các bản ghi DNS để resolver phát hiện được bản giả, còn DNS over HTTPS (DoH) che các lượt tra cứu khỏi mạng nội bộ. TLS vẫn cứu bạn nếu bước kiểm tra chứng chỉ bật, vì server giả không có chứng chỉ hợp lệ cho tên đó.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## DNS như một kênh ẩn',
        'Malware thường “gọi về nhà” qua DNS, vì DNS được cho phép gần như ở mọi nơi. Nó giấu dữ liệu trong các subdomain dài, trông ngẫu nhiên như `q8xz3kf0p2v9w7m1t4ry6bn5.evil.example`. Bên phòng thủ ghi log các truy vấn DNS và tìm những tên dài bất thường hoặc ngẫu nhiên. Độ ngẫu nhiên đo được bằng Shannon entropy.',
      ),
    },
    { type: 'code', caption: 'Nhãn bình thường lặp chữ nên điểm thấp; nhãn ngẫu nhiên điểm cao. Một tín hiệu đơn giản, không phải bằng chứng.' },
    {
      type: 'text',
      md: md(
        '## Sống sót qua cơn lũ: DDoS',
        'Trong tấn công [[ddos|DDoS]], hàng nghìn máy cùng lúc gửi traffic để làm đầy băng thông hoặc vắt kiệt server của bạn. Bạn không thể tự thắng nó ngay tại server của mình: đặt một CDN hoặc dịch vụ chống DDoS phía trước (Cloudflare, AWS Shield), giấu IP thật của server, [[rate limiting|rate limit]] các endpoint tốn tài nguyên, và autoscale phía sau.',
      ),
    },
    {
      type: 'callout',
      md: 'Trên server Linux, **nftables** / **iptables** (hoặc `ufw` trên Ubuntu) đặt luật firewall cho máy. Trên **AWS** bạn dùng security group và network ACL, trên **Azure** là network security group, trên **GCP** là VPC firewall rule. Công cụ khác nhau, cùng một quy tắc: mặc định từ chối, mở ít port nhất, cho ít nguồn nhất.',
    },
    {
      type: 'callout',
      md: '“Bạn bố trí mạng cho một web app có database thế nào?” Chỉ load balancer là công khai, ở 443 (và 80 để chuyển hướng sang HTTPS). App server nằm trong subnet private và chỉ nhận traffic từ load balancer. Database ở một subnet private khác, chỉ app server vào được qua port của nó. Truy cập quản trị đi qua VPN hoặc bastion, và traffic đi ra cũng bị giới hạn.',
    },
    {
      type: 'exercise',
      title: 'Tìm luật firewall rủi ro',
      prompt: 'Mỗi luật là `(port, source)`. Trả về danh sách đã sắp xếp các port đang mở cho toàn bộ internet (`source == "0.0.0.0/0"`) và nằm trong `SENSITIVE`.',
      hint: 'Dùng set comprehension để bỏ trùng, rồi `sorted(...)`.',
    },
    {
      type: 'exercise',
      title: 'Firewall khớp luật đầu tiên',
      prompt: 'Mỗi luật là `(action, port)` trong đó `port` có thể là `"*"` cho mọi port. Trả về action của luật **đầu tiên** khớp với `port`, hoặc `"deny"` khi không có luật nào khớp.',
      hint: 'Duyệt các luật và trả về ngay khi `rule_port == port or rule_port == "*"`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao port database không nên mở cho 0.0.0.0/0, kể cả khi mật khẩu mạnh?', answer: 'Bot quét mọi IP công khai, và khi đó mọi lỗi hay thiết lập yếu đều bị khai thác được từ cả internet. Chỉ app server cần vào nó.' },
        { question: 'Kẻ tấn công đầu độc DNS để shop.example trỏ về server của họ. Điều gì vẫn bảo vệ người dùng?', answer: 'TLS với bước kiểm tra chứng chỉ bật: kẻ tấn công không có chứng chỉ hợp lệ cho shop.example, nên trình duyệt báo lỗi.' },
      ],
    },
  ],
}

export const CYBER_LEAST_PRIVILEGE_VI: LessonVi = {
  title: 'Least privilege và IAM',
  summary:
    'Trên cloud, kẻ tấn công hiếm khi phá xuyên qua mạng: họ đánh cắp một key rồi đăng nhập. Học cách IAM quyết định ai được làm gì, một policy được đánh giá thế nào, vì sao role với credential ngắn hạn tốt hơn key dùng lâu dài, và cách giữ quyền truy cập luôn nhỏ theo thời gian.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Danh tính là vành đai mới',
        '[[iam|IAM]] (identity and access management) trả lời hai câu hỏi cho mỗi request: **bạn là ai** (authentication) và **bạn có được làm việc này không** (authorization). Mỗi người, mỗi service và mỗi máy có danh tính riêng. Trên cloud, một danh tính bị đánh cắp thường là tất cả những gì kẻ tấn công cần, nên quy tắc từ bài đầu tiên quan trọng nhất ở đây: [[least privilege]], chỉ cấp đúng quyền công việc cần.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Policy: ai được làm gì, trên resource nào',
        '[[iam policy|IAM policy]] là một danh sách câu lệnh. Mỗi câu có **effect** (Allow hoặc Deny), **action** như `s3:GetObject` và **resource** như các file trong `reports/`. AWS theo hai quy tắc: mọi thứ **mặc định bị từ chối** (implicit deny), và **Deny tường minh luôn thắng** mọi Allow. Google Cloud và Azure cũng mặc định từ chối như vậy.',
      ),
    },
    { type: 'code', caption: 'Một bộ kiểm tra policy tí hon. fnmatch so một cái tên với một mẫu, trong đó * khớp với mọi thứ.' },
    {
      type: 'text',
      md: md(
        '## Role và credential ngắn hạn',
        'Một access key dùng lâu dài (trên AWS bắt đầu bằng `AKIA`) chạy được cho tới khi có người xóa nó, nên một key bỏ quên trên laptop hay bị push lên git là nguyên nhân hay gặp của các vụ lộ dữ liệu trên cloud. Hãy dùng [[temporary credentials|credential tạm thời]]: một service nhận một **role** và được cấp credential có hạn, thường trong vòng một giờ (AWS STS, Google service account impersonation, Azure managed identity). Trên server hay function của cloud, nền tảng tự đưa credential cho bạn, nên không có key nào để lộ. Con người đăng nhập qua single sign-on có MFA thay vì có key riêng.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Thiết kế quyền hẹp',
        'Bắt đầu từ công việc: những action nào, trên resource nào. Tránh `"Action": "*"` và `"Resource": "*"`. Cấp quyền cho role và nhóm, không cho từng người ([[rbac|RBAC]], role-based access control): khi ai đó đổi nhóm, bạn chuyển họ giữa các nhóm thay vì sửa mười policy. Tách production sang tài khoản riêng với development, để một sai sót ở dev không chạm được dữ liệu khách hàng.',
      ),
    },
    { type: 'code', caption: 'Bước review đầu tiên: liệt kê mọi Allow dùng action wildcard hoặc phủ mọi resource.' },
    {
      type: 'text',
      md: md(
        '## Review quyền theo thời gian',
        'Quyền chỉ tăng lên nếu không ai gỡ bớt: người ta đổi việc mà vẫn giữ quyền cũ, key thử nghiệm không bao giờ bị xóa. Hiện tượng này gọi là privilege creep. Hãy review quyền theo lịch, gỡ những role và key không dùng nhiều tháng (AWS cho biết key hay quyền được dùng lần cuối khi nào, và IAM Access Analyzer gợi ý policy hẹp hơn), và cảnh báo mỗi lần tài khoản root được dùng. Với việc admin hiếm khi làm, cấp quyền **just-in-time**: có duyệt, có ghi log và tự gỡ sau vài giờ.',
      ),
    },
    {
      type: 'callout',
      md: '**AWS** viết policy bằng JSON với action như `s3:GetObject` và resource ARN. **Google Cloud** gắn một role (ví dụ `roles/storage.objectViewer`) cho một principal trên project hay bucket. **Azure** dùng role assignment ở một scope (subscription, resource group, resource). **Kubernetes** có RBAC riêng với đối tượng Role và RoleBinding. Tên gọi khác nhau, nhưng tất cả đều mặc định từ chối và cấp quyền qua role.',
    },
    {
      type: 'callout',
      md: '“Một lập trình viên xin quyền admin trên production để debug một lỗi. Bạn làm gì?” Không cấp admin vĩnh viễn. Tìm xem họ thật sự cần gì, thường là quyền chỉ đọc log và metric. Nếu thật sự cần sửa gì đó, cấp quyền có thời hạn qua một bước duyệt, ghi log mọi thứ họ làm, và tự động gỡ quyền sau đó.',
    },
    {
      type: 'exercise',
      title: 'Đánh giá một policy',
      prompt: 'Mỗi câu lệnh là `(effect, action_pattern, resource_pattern)`. Trả về `True` chỉ khi có câu Allow khớp cả `action` lẫn `resource` và **không** có câu Deny nào khớp. Dùng `fnmatch` cho các mẫu.',
      hint: 'Viết một hàm kiểm tra nhỏ `matches(s)`, rồi trả về `any(Allow khớp) and not any(Deny khớp)`.',
    },
    {
      type: 'exercise',
      title: 'Tìm key cần gỡ',
      prompt: 'Mỗi key là một dict có `id` và `last_used_days` (số ngày từ lần dùng cuối, hoặc `None` nếu chưa từng dùng). Trả về các id đã sắp xếp của key chưa từng dùng hoặc không dùng quá `max_days` ngày.',
      hint: 'Kiểm tra `k["last_used_days"] is None` trước, để không bao giờ so `None` với một số.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một policy cho phép s3:* trên backups/* và một câu khác từ chối s3:DeleteObject trên backups/*. Role đó xóa được bản backup không?', answer: 'Không. Deny tường minh luôn thắng Allow.' },
        { question: 'Vì sao credential tạm thời từ một role an toàn hơn access key trong file cấu hình?', answer: 'Chúng tự hết hạn, thường trong vòng một giờ, và nền tảng tự đưa cho bạn, nên không có key dùng lâu dài nào để lộ hay bị bỏ quên.' },
      ],
    },
  ],
}

export const CYBER_SECRETS_SUPPLY_CHAIN_VI: LessonVi = {
  title: 'Secret và chuỗi cung ứng phần mềm',
  summary:
    'Hai lối vào lặng lẽ: một secret bỏ quên trong code, và một package bạn đã tin. Học secret nên nằm ở đâu, key bị lộ được tìm ra thế nào và phải làm gì trước tiên, và kẻ tấn công đầu độc dependency ra sao qua package bị chiếm, tên giống nhau và phiên bản không ghim.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Secret không thuộc về code',
        'API key, mật khẩu database và key ký là **secret**. Một khi đã commit vào git, chúng nằm trong lịch sử mãi mãi, mọi bản sao repo đều có, và bot quét các repo công khai tìm key chỉ trong vài phút. Giữ secret ngoài code: nền tảng truyền chúng vào bằng biến môi trường, hoặc app đọc chúng lúc khởi động từ một [[secrets manager]] (AWS Secrets Manager, Google Secret Manager, HashiCorp Vault), nơi còn kiểm soát ai được đọc và ghi log mỗi lần đọc.',
      ),
    },
    { type: 'code', caption: 'Code chỉ gọi tên secret; giá trị đến từ môi trường. Dòng đầu tiên đóng vai nền tảng. Đừng bao giờ ghi log phần chứa mật khẩu.' },
    {
      type: 'text',
      md: md(
        '## Tìm secret bị lộ',
        'Các công cụ [[secret scanning]] (gitleaks, trufflehog, GitHub secret scanning) tìm các định dạng key đã biết trong code và lịch sử. Ví dụ, một AWS access key id có 20 ký tự và bắt đầu bằng `AKIA`. Khi một secret bị lộ, **thu hồi và thay nó trước**, rồi xem log nó đã được dùng chưa, và chỉ sau đó mới dọn lịch sử. Xóa commit không giúp được gì: key có thể đã bị chép.',
      ),
    },
    { type: 'code', caption: 'Một bộ quét rất nhỏ. Công cụ thật dùng biểu thức chính quy cho hàng trăm định dạng key; AKIAIOSFODNN7EXAMPLE là key ví dụ trong tài liệu AWS.' },
    {
      type: 'text',
      md: md(
        '## Dependency chạy như chính code của bạn',
        'Một app bình thường kéo về hàng trăm package, và mỗi cái chạy với quyền của app. [[supply chain attack|Tấn công chuỗi cung ứng]] nhắm vào sự tin tưởng đó: kẻ tấn công chiếm tài khoản maintainer và đăng một phiên bản xấu (package npm event-stream năm 2018), bỏ nhiều năm lấy lòng tin trong một dự án rồi giấu backdoor (xz utils, CVE-2024-3094), hoặc đăng một package có tên lệch một lỗi gõ so với package phổ biến ([[typosquatting]]). OWASP Top 10:2025 xếp mục này là A03, Software Supply Chain Failures.',
      ),
    },
    { type: 'code', caption: 'difflib.get_close_matches tìm những cái tên gần như giống nhau. Registry và công cụ quét dùng kiểm tra kiểu này để đánh dấu tên giả.' },
    {
      type: 'text',
      md: md(
        '## Phòng thủ cho dependency',
        'Ghim đúng phiên bản trong [[lock file]] (`package-lock.json`, `poetry.lock`, `uv.lock`) và cài từ nó trong CI (`npm ci`), tốt nhất kèm hash để file bị đổi sẽ bị từ chối (`pip install --require-hashes`). Review một package mới trước khi thêm: ai maintain nó, bao nhiêu người dùng, nó chạy gì lúc cài. Quét lỗ hổng đã biết (Dependabot, `npm audit`, `pip-audit`) và giữ một [[sbom|SBOM]], danh sách mọi thành phần bạn phát hành, để trả lời được “chúng ta có bị ảnh hưởng không?” trong vài phút khi CVE lớn tiếp theo xuất hiện.',
      ),
    },
    {
      type: 'callout',
      md: '**Go** mặc định kiểm tra mọi module với hash trong `go.sum`. **Rust** có `Cargo.lock` và **JavaScript** có `package-lock.json` (cài đúng y bằng `npm ci`). **Python** không có một chuẩn duy nhất: `pip` cần `--require-hashes` với file requirements đã ghim, còn Poetry và uv tự viết lock file. **Java** với Maven mặc định không có lock file; Gradle khóa được phiên bản nếu bạn bật lên.',
    },
    {
      type: 'callout',
      md: '“Một lập trình viên đã push một AWS key lên repo GitHub công khai mười phút trước. Bạn làm gì?” Thu hồi key ngay và cấp key mới cho app. Xem CloudTrail mọi thứ key đó đã làm kể từ lúc push. Sau đó xóa nó khỏi lịch sử, thêm secret scanning cho repo và cho pre-commit, và hỏi vì sao app lại dùng key lâu dài thay vì một role.',
    },
    {
      type: 'exercise',
      title: 'Che secret trước khi ghi log',
      prompt: 'Trả về secret với mọi ký tự trừ 4 ký tự cuối được thay bằng `*`. Nếu secret có từ 4 ký tự trở xuống, trả về `"****"` để secret ngắn được che hoàn toàn.',
      hint: '`"*" * (len(secret) - 4) + secret[-4:]`, sau bước kiểm tra secret ngắn.',
    },
    {
      type: 'exercise',
      title: 'Tìm requirement chưa ghim',
      prompt: 'Cho các dòng của một file `requirements.txt`, trả về các dòng (đã strip) **không** ghim đúng phiên bản bằng `==`. Bỏ qua dòng trống và dòng comment bắt đầu bằng `#`.',
      hint: 'Strip từng dòng trước, rồi bỏ qua nó nếu trống hoặc bắt đầu bằng `#`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một mật khẩu bị commit rồi được xóa ở commit kế tiếp. Giờ đã an toàn chưa?', answer: 'Chưa. Nó vẫn nằm trong lịch sử git và trong mọi bản clone. Đổi mật khẩu trước, rồi mới dọn lịch sử.' },
        { question: 'Lock file bảo vệ bạn khỏi điều gì?', answer: 'Khỏi việc nhận một phiên bản khác với bản bạn đã test, ví dụ một bản phát hành mới độc hại, vì mỗi lần cài đều dùng đúng phiên bản đã ghim (và hash, nếu có ghi).' },
      ],
    },
  ],
}

export const CYBER_LOGGING_DETECTION_VI: LessonVi = {
  title: 'Logging và phát hiện tấn công',
  summary:
    'Nhiều vụ xâm nhập chỉ bị phát hiện sau nhiều tuần, thường bởi người ngoài công ty. Học những sự kiện bảo mật cần ghi log và những dữ liệu không bao giờ được ghi, cách viết dòng log máy tìm kiếm được, SIEM biến log thành cảnh báo ra sao, và cách giữ cảnh báo hữu ích.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Không thấy thì không phòng thủ được',
        'Phòng ngừa luôn thủng ở đâu đó, nên bạn còn cần **nhận ra**. Ghi log những sự kiện quan trọng cho bảo mật: đăng nhập (thành công và thất bại), đổi mật khẩu và MFA, đổi quyền và role, thao tác admin, bị từ chối truy cập, dữ liệu vào không qua được kiểm tra, và việc dùng hay tạo key. OWASP Top 10:2025 xếp việc thiếu log và cảnh báo là A09, Security Logging and Alerting Failures.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Một dòng log tốt có gì',
        'Mỗi sự kiện trả lời **khi nào** (timestamp UTC), **ai** (user id, IP nguồn), **cái gì** (sự kiện và kết quả) và **ở đâu** (service, request id). Viết dưới dạng JSON có cấu trúc để công cụ tìm và đếm được. Không bao giờ ghi log mật khẩu, session id, access token, số thẻ đầy đủ hay secret; hãy che chúng đi. Coi giá trị từ người dùng là dữ liệu, để một ký tự xuống dòng trong username không giả được một dòng log thứ hai.',
      ),
    },
    { type: 'code', caption: 'Một sự kiện, một object JSON mỗi dòng. Các trường có tên cố định, nên truy vấn kiểu event=login AND success=false chạy được.' },
    {
      type: 'text',
      md: md(
        '## Từ log tới cảnh báo',
        '[[siem|SIEM]] (Splunk, Elastic Security, Microsoft Sentinel, Google Security Operations) gom log từ server, tài khoản cloud, app và laptop về một chỗ và chạy **luật phát hiện** trên đó: năm lần đăng nhập sai của một người dùng trong năm phút, đăng nhập từ một quốc gia mới, tài khoản root của cloud được dùng, một người tải nhiều file gấp trăm lần bình thường. Mỗi lần khớp trở thành một cảnh báo để một người xem.',
      ),
    },
    { type: 'code', caption: 'Một luật phát hiện trong vài dòng: báo động khi một người dùng sai năm lần trong vòng năm phút.' },
    {
      type: 'text',
      md: md(
        '## Tín hiệu, nhiễu và false positive',
        'Luật cũng có thể khớp với những thứ xấu đã biết, gọi là [[indicator of compromise|indicator of compromise]] (IoC): một IP, một tên miền hay một hash file đã thấy trong một cuộc tấn công. [[false positive|False positive]] là cảnh báo về thứ vô hại, như một người dùng quên mật khẩu. Quá nhiều false positive gây ra [[alert fatigue]]: người ta thôi đọc cảnh báo và bỏ lỡ cái thật. Tinh chỉnh luật bằng dữ liệu thật, gán mức nghiêm trọng cho mỗi cảnh báo, và kèm bối cảnh (ai, cái gì, link tới log) để kiểm tra được trong vài phút.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Giữ log an toàn và đủ lâu',
        'Kẻ tấn công hay xóa log để che dấu vết, nên hãy gửi log ngay sang một hệ thống riêng mà app server không sửa được, với kho chỉ ghi thêm hoặc ghi một lần ([[audit log]]). Giữ log đủ lâu để điều tra: sự cố thường bị phát hiện sau nhiều tháng, và một số luật đặt thời hạn tối thiểu. Đồng bộ đồng hồ bằng NTP và dùng UTC ở mọi nơi, để sự kiện từ các server khác nhau khớp với nhau.',
      ),
    },
    {
      type: 'callout',
      md: '**Python** có module `logging`; các thư viện như structlog hay python-json-logger viết ra JSON. **Go** có `log/slog` trong thư viện chuẩn (Go 1.21). App **Java** thường dùng SLF4J với Logback, còn app **Node.js** dùng pino hoặc winston. Trên cloud, nhà cung cấp ghi log lời gọi API cho bạn: **AWS CloudTrail**, **Google Cloud Audit Logs**, **Azure Activity Log**.',
    },
    {
      type: 'callout',
      md: '“Bạn sẽ ghi log gì cho một endpoint đăng nhập?” Thời gian UTC, user id hoặc username đã thử, IP nguồn, user agent, thành công hay thất bại kèm mã lý do, có dùng MFA không, và request id. Không bao giờ ghi mật khẩu, kể cả mật khẩu sai, và không bao giờ ghi session token. Rồi thêm luật: nhiều lần sai cho một người dùng, nhiều người dùng từ một IP, và đăng nhập thành công ngay sau nhiều lần sai.',
    },
    {
      type: 'exercise',
      title: 'Che dữ liệu trong một dòng log',
      prompt: 'Trả về một dict **mới** có cùng các key với `entry`, trong đó giá trị của mọi key thuộc `SENSITIVE` được thay bằng `"[REDACTED]"`. Không được sửa chính `entry`.',
      hint: 'Một dict comprehension: `{k: ("[REDACTED]" if k in SENSITIVE else v) for k, v in entry.items()}`.',
    },
    {
      type: 'exercise',
      title: 'Người dùng đăng nhập sai nhiều lần',
      prompt: 'Mỗi sự kiện là `(user, success)`. Trả về danh sách đã sắp xếp những người dùng có tổng cộng ít nhất `limit` lần đăng nhập thất bại.',
      hint: 'Đếm số lần sai theo người dùng bằng `collections.Counter`, rồi giữ những người có số đếm `>= limit`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao gửi log sang một hệ thống riêng thay vì chỉ giữ trên app server?', answer: 'Kẻ tấn công chiếm được server có thể xóa hoặc sửa log trên máy. Một kho riêng, chỉ ghi thêm giữ lại bằng chứng.' },
        { question: 'SIEM gửi 500 cảnh báo mỗi ngày và nhóm bỏ qua phần lớn. Vấn đề là gì và bạn làm gì?', answer: 'Alert fatigue do quá nhiều false positive. Tinh chỉnh hoặc gỡ các luật gây nhiễu, thêm mức nghiêm trọng và bối cảnh, và chỉ giữ những cảnh báo cần có người xử lý.' },
      ],
    },
  ],
}

export const CYBER_INCIDENT_RESPONSE_VI: LessonVi = {
  title: 'Ứng phó sự cố',
  summary:
    'Sự cố rồi sẽ xảy ra; điều quan trọng là bạn nhận ra nhanh thế nào và ứng phó bình tĩnh ra sao. Học vòng đời ứng phó sự cố, những gì cần chuẩn bị trước khi có chuyện, vì sao phải ngăn chặn trước khi dọn dẹp, cách dựng timeline, và cách một blameless postmortem ngăn cùng sự cố lặp lại.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Một kế hoạch có trước sự cố',
        '[[incident response|Ứng phó sự cố]] là những gì một nhóm làm từ lúc có gì đó trông bất thường cho tới khi nó được sửa và hiểu rõ. Kế hoạch được viết **trước** sự cố, vì lúc 2 giờ sáng không ai nghĩ được sáng suốt. NIST SP 800-61 mô tả bốn giai đoạn: chuẩn bị; phát hiện và phân tích; ngăn chặn, loại bỏ và khôi phục; và hoạt động sau sự cố. Bản Revision 3 (2025) gắn cùng công việc đó với các function của NIST CSF 2.0, nhưng bốn giai đoạn vẫn là cách phần lớn các nhóm giải thích nó.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Vòng đời ứng phó sự cố. Bài học rút ra quay lại phần chuẩn bị.',
      mermaid: `flowchart TD
  P["Chuẩn bị: con người, runbook, log, backup"] --> D["Phát hiện và phân tích: có thật không, nặng thế nào, từ khi nào"]
  D --> C["Ngăn chặn: chặn lây lan"]
  C --> E["Loại bỏ: gỡ nguyên nhân"]
  E --> R["Khôi phục: chạy lại và theo dõi sát"]
  R --> L["Sau sự cố: blameless postmortem"]
  L --> P`,
    },
    {
      type: 'text',
      md: md(
        '## Chuẩn bị',
        'Quyết định ai trực, ai dẫn dắt một sự cố và ai có quyền ra quyết định lớn như tắt một dịch vụ. Thống nhất một kênh liên lạc vẫn dùng được nếu email hay chat bị xâm nhập. Viết các [[runbook]] ngắn cho những tình huống hay gặp (lộ key, bị chiếm tài khoản, ransomware), bảo đảm log bạn sẽ cần đã được thu thập sẵn, thử khôi phục backup, và giữ liên hệ của bộ phận pháp lý, truyền thông và nhà cung cấp cloud.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Phát hiện và phân tích',
        'Trước tiên xác nhận cảnh báo là thật và gán mức nghiêm trọng. Rồi tìm **phạm vi**: những hệ thống nào, tài khoản nào, dữ liệu nào, và từ khi nào. Ghi mọi thứ vào timeline trong lúc làm. Giữ bằng chứng: chụp snapshot đĩa và bộ nhớ, sao log trước khi thay đổi bất cứ gì, vì xóa sạch một máy cũng xóa luôn dấu vết cho thấy kẻ tấn công vào bằng cách nào.',
      ),
    },
    { type: 'code', caption: 'Sự kiện từ nhiều nguồn log, được sắp thành một timeline. Thời gian ISO 8601 theo UTC sắp xếp đúng khi so như chuỗi bình thường.' },
    {
      type: 'text',
      md: md(
        '## Ngăn chặn, loại bỏ, khôi phục',
        '[[containment|Ngăn chặn]] đi trước, để thiệt hại không lớn thêm: cô lập máy bị nhiễm khỏi mạng, khóa tài khoản bị đánh cắp, thu hồi key và session, chặn IP của kẻ tấn công. Sau đó **loại bỏ**: gỡ malware hay backdoor và bịt lỗ hổng đã cho họ vào. Rồi **khôi phục**: chạy lại từ backup sạch, đưa dịch vụ trở lại từng bước và theo dõi sát. Nếu bạn dọn dẹp trước khi biết họ vào bằng cách nào, họ chỉ việc quay lại đúng đường đó.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Sau sự cố',
        'Viết một [[blameless postmortem]]: chuyện gì đã xảy ra, timeline, nguyên nhân gốc, điều gì làm tốt, và các việc cần làm có người phụ trách và hạn chót. Đổ lỗi cho hệ thống, không cho con người; nếu sai sót bị phạt, người ta sẽ giấu và sự cố sau bị phát hiện muộn hơn. Một số luật đặt hạn chót để báo cho bên khác: theo GDPR, vụ lộ dữ liệu cá nhân phải được báo cho cơ quan quản lý trong vòng 72 giờ kể từ khi biết, nếu khả thi.',
      ),
    },
    {
      type: 'callout',
      md: '**NIST SP 800-61** chia công việc thành bốn giai đoạn. **SANS** dạy sáu bước, PICERL: Preparation, Identification, Containment, Eradication, Recovery, Lessons learned. Cả hai mô tả cùng một công việc. Nhiều công ty còn mượn các vai trò từ quản lý sự cố của SRE: **incident commander** ra quyết định, **communications lead** cập nhật cho mọi người, và những người làm phần kỹ thuật.',
    },
    {
      type: 'callout',
      md: '“Lúc 2 giờ sáng một cảnh báo nói một server production đang gửi rất nhiều traffic tới một IP lạ. Hãy trình bày cách bạn xử lý.” Xác nhận trong flow log, tuyên bố sự cố và bắt đầu timeline. Ngăn chặn: cô lập server (một security group chặn mọi thứ trừ quyền truy cập của bạn), nhưng để nó chạy và chụp snapshot đĩa và bộ nhớ làm bằng chứng. Thu hồi mọi credential server đó có. Tìm xem họ vào bằng cách nào và đã chạm vào những gì khác, rồi dựng lại từ image sạch, vá lỗi và viết postmortem.',
    },
    {
      type: 'exercise',
      title: 'Xếp hạng một sự cố',
      prompt: 'Một sự cố là dict có `data_exposed` (bool), `systems` (int) và `customer_facing` (bool). Trả về `"SEV1"` nếu dữ liệu bị lộ hoặc có từ 10 hệ thống bị ảnh hưởng trở lên, nếu không thì `"SEV2"` khi nó ảnh hưởng trực tiếp tới khách hàng, còn lại là `"SEV3"`.',
      hint: 'Kiểm tra các luật từ nghiêm trọng nhất tới nhẹ nhất, và trả về ngay khi một luật khớp.',
    },
    {
      type: 'exercise',
      title: 'Tìm các host bị ảnh hưởng',
      prompt: 'Mỗi sự kiện là `(host, destination)`. Trả về danh sách đã sắp xếp các host (không trùng) đã liên lạc với bất kỳ đích nào trong `bad`, tức các indicator of compromise từ cuộc điều tra.',
      hint: 'Một set comprehension bỏ trùng; `sorted` biến nó thành list.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao không xóa sạch và cài lại một server bị hack ngay lập tức?', answer: 'Bạn sẽ phá hủy bằng chứng cho thấy kẻ tấn công vào bằng cách nào và đã làm gì. Hãy ngăn chặn, chụp snapshot, rồi mới dựng lại.' },
        { question: 'Điều gì làm một postmortem “blameless”, và vì sao nó quan trọng?', answer: 'Nó tìm nguyên nhân trong hệ thống và quy trình, không trong con người. Nhờ đó người ta báo sai sót sớm thay vì giấu đi.' },
      ],
    },
  ],
}

export const CYBER_SOCIAL_ENGINEERING_VI: LessonVi = {
  title: 'Phishing và social engineering',
  summary:
    'Đường dễ nhất để vào một công ty thường là một con người, không phải một server. Học cách phishing và pretexting dùng sự gấp gáp và lòng tin, cách đọc tên miền thật của một link, tên miền giả và email “CEO” giả hoạt động thế nào, và những lớp phòng thủ thật sự chặn được chúng.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Hack con người thay vì máy tính',
        '[[social engineering|Social engineering]] lừa một người đưa cho kẻ tấn công thứ họ muốn: mật khẩu, mã MFA, một khoản thanh toán, một cú bấm vào file. Nó hoạt động bằng cách đánh vào những cảm xúc rất bình thường: **gấp gáp** (“tài khoản của bạn sẽ bị đóng sau 1 giờ”), **quyền lực** (“tôi là CEO”), **sợ hãi**, **muốn giúp đỡ** và **tò mò**. Báo cáo vi phạm dữ liệu hằng năm của Verizon thấy yếu tố con người, như một sai sót hay một người bị lừa, trong phần lớn các vụ vi phạm.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Phishing và họ hàng của nó',
        '[[phishing|Phishing]] là tin nhắn giả khiến bạn bấm, đăng nhập hay mở một file. Nó đến qua email, qua SMS (smishing) và qua điện thoại (vishing). [[spear phishing|Spear phishing]] nhắm vào một người với chi tiết đã tìm hiểu, như tên dự án thật và một đồng nghiệp thật. Dấu hiệu cảnh báo: thúc ép làm ngay, yêu cầu bỏ qua quy trình bình thường, file đính kèm bất ngờ, và một link có tên miền thật không phải tên bạn mong đợi.',
      ),
    },
    { type: 'code', caption: 'Đọc tên miền từ bên phải. bank.example.evil.example thuộc về evil.example, phần đầu viết gì cũng vậy.' },
    {
      type: 'text',
      md: md(
        '## Tên miền giả',
        'Kẻ tấn công đăng ký [[lookalike domain|tên miền giả]]: `bank-example.com`, `rn` thay cho `m`, hoặc chữ từ bảng chữ cái khác trông y hệt. Chữ `а` Cyrillic trông giống hệt chữ `a` Latin, nhưng là một ký tự khác, nên tên miền cũng khác. Ở bên dưới, những tên như vậy được lưu dưới dạng punycode, bắt đầu bằng `xn--`, và trình duyệt hiện dạng đó khi một tên trộn nhiều bảng chữ cái. Một mánh khác: trong `https://bank.example@evil.example/`, mọi thứ trước `@` chỉ là tên người dùng, còn host thật là evil.example.',
      ),
    },
    { type: 'code', caption: 'chr(0x430) là chữ а Cyrillic. Nó trông giống chữ a Latin, nhưng tên miền không giống nhau.' },
    {
      type: 'text',
      md: md(
        '## Sếp giả và nhà cung cấp giả',
        'Trong [[business email compromise]] (BEC), một email có vẻ đến từ CEO, luật sư hay nhà cung cấp đòi thanh toán gấp hoặc đổi số tài khoản ngân hàng. Thường không có link hay malware nào, nên bộ lọc bỏ sót, và FBI xếp nó vào nhóm tội phạm internet gây thiệt hại lớn nhất. **Pretexting** là phiên bản qua điện thoại: một người gọi giả làm IT hỗ trợ và xin mã MFA của bạn. Cách phòng thủ là một quy trình: xác nhận qua một kênh thứ hai bạn đã biết, ví dụ gọi số đã có trong hồ sơ, không bao giờ dùng số trong tin nhắn.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Những lớp phòng thủ hiệu quả',
        'Kỹ thuật: công bố **SPF**, **DKIM** và **DMARC** cho tên miền của bạn để server khác từ chối được thư giả danh bạn, đánh dấu thư từ bên ngoài công ty, và quét link và file đính kèm. Mạnh nhất là **MFA chống phishing** ([[passkey|passkey]] hoặc khóa bảo mật): key gắn với tên miền thật, nên trang giả không lấy được gì để dùng lại. Con người: đào tạo ngắn, đều đặn với ví dụ thật và một nút “Báo phishing” chỉ một cú bấm. Không bao giờ phạt người báo, kể cả khi họ đã lỡ bấm.',
      ),
    },
    { type: 'code', caption: 'Bản ghi DMARC là một bản ghi DNS TXT gồm các cặp tag=value. p là chính sách: none (chỉ báo cáo), quarantine hoặc reject.' },
    {
      type: 'callout',
      md: 'Không phải MFA nào cũng chặn được phishing. **Mã SMS** có thể bị gõ vào trang giả hoặc bị đánh cắp bằng cách đổi SIM. **Ứng dụng TOTP** tốt hơn, nhưng trang giả vẫn có thể xin mã và dùng ngay. **Duyệt qua thông báo đẩy** có thể bị đánh bại bằng cách gửi thật nhiều yêu cầu tới khi người dùng mệt mỏi bấm “Approve” (MFA fatigue); so khớp số giúp ích. **Passkey và khóa bảo mật** (FIDO2/WebAuthn) tự kiểm tra tên miền, nên hoàn toàn không dùng được trên trang giả.',
    },
    {
      type: 'callout',
      md: '“Bạn bảo vệ nhóm tài chính khỏi email giả ‘chúng tôi đã đổi tài khoản ngân hàng’ thế nào?” Một luật quy trình: chỉ đổi thông tin ngân hàng sau khi gọi lại số đã có trong hồ sơ, và khoản thanh toán lớn cần người duyệt thứ hai. Hỗ trợ kỹ thuật: DMARC cho tên miền của mình, dải “External” trên thư từ bên ngoài, và cảnh báo về tên miền giả. Và đào tạo cho thấy đúng kiểu lừa này.',
    },
    {
      type: 'exercise',
      title: 'Link này có phải của mình không?',
      prompt: 'Trả về `True` nếu host của `url` đúng bằng `domain` hoặc là subdomain của nó (kết thúc bằng `"." + domain`). Dùng `urlparse(url).hostname`.',
      hint: 'Chỉ kiểm tra `host.endswith(domain)` là chưa đủ: `evilshop.example` cũng kết thúc bằng `shop.example`. Hãy kiểm tra cả dấu chấm.',
    },
    {
      type: 'exercise',
      title: 'Chấm điểm một email đáng ngờ',
      prompt: 'Một email là dict có `sender_domain`, `reply_to_domain` và `subject`. Cộng 2 điểm nếu tên miền người gửi không thuộc `TRUSTED`, 2 điểm nếu tên miền reply-to khác tên miền người gửi, và 1 điểm cho mỗi từ trong `URGENT` xuất hiện trong tiêu đề (không phân biệt hoa thường). Trả về số điểm.',
      hint: 'Chuyển tiêu đề sang chữ thường một lần, rồi `sum(1 for word in URGENT if word in subject)`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'https://bank.example.secure-login.example/ thuộc về trang nào?', answer: 'secure-login.example. Tên miền được đọc từ bên phải; bank.example chỉ là tên subdomain do kẻ tấn công chọn.' },
        { question: 'Vì sao passkey chặn được phishing còn mã SMS thì không?', answer: 'Passkey gắn với tên miền thật và trình duyệt sẽ không dùng nó trên trang giả. Mã SMS chỉ là chữ mà người dùng có thể gõ vào bất kỳ trang nào.' },
      ],
    },
  ],
}

export const CYBER_MALWARE_VI: LessonVi = {
  title: 'Malware và cách nó lây lan',
  summary:
    'Malware là phần mềm làm ra để gây hại. Học các loại chính và cách mỗi loại lây lan, các bước một cuộc tấn công đi qua sau khi vào được, ransomware ngày nay hoạt động thế nào, và bên phòng thủ tìm malware ra sao qua dấu vân tay và qua hành vi của nó.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Các loại malware',
        '[[malware|Malware]] là mọi phần mềm làm ra để gây hại. Theo **cách lây lan**: virus bám vào file và cần ai đó chạy chúng; [[worm]] tự lan qua mạng (WannaCry năm 2017 dùng một lỗi SMB của Windows tên là EternalBlue); [[trojan]] giả làm thứ hữu ích, như một app crack hay một hóa đơn giả. Theo **việc nó làm**: [[ransomware]] khóa file, infostealer lấy mật khẩu và cookie trình duyệt, bot tham gia botnet, cryptominer dùng CPU của bạn, và rootkit giấu tất cả những thứ đó.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Nó vào bằng cách nào, và chuyện gì xảy ra sau đó',
        'Những lối vào hay gặp: link và file đính kèm phishing, một dịch vụ hướng ra internet chưa được vá (VPN, mail server, web app), mật khẩu bị đánh cắp của dịch vụ truy cập từ xa, và package xấu hay phần mềm lậu. Vào được chỉ là bước đầu. Tiếp theo malware bảo đảm nó sống sót qua lần khởi động lại (**persistence**), lấy thêm quyền, **lan ngang** (lateral movement) sang máy khác, liên lạc với chủ của nó và cuối cùng làm việc của mình. MITRE ATT&CK liệt kê các bước này là tactic, kèm kỹ thuật thật cho từng bước.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Con đường thường gặp của một cuộc tấn công. Bên phòng thủ có thể chặn ở mọi mũi tên, không chỉ ở mũi tên đầu tiên.',
      mermaid: `flowchart TD
  A["Initial access: phishing, dịch vụ chưa vá, mật khẩu bị đánh cắp"] --> B["Execution: malware chạy"]
  B --> C["Persistence: tự chạy lại sau khi khởi động lại"]
  C --> D["Lateral movement: lan sang máy khác"]
  D --> E["Command and control: nhận lệnh từ kẻ tấn công"]
  E --> F["Impact: đánh cắp dữ liệu, mã hóa file"]`,
    },
    {
      type: 'text',
      md: md(
        '## Ransomware ngày nay',
        '[[ransomware|Ransomware]] mã hóa file và đòi tiền để đổi lấy key. Các băng nhóm hiện đại **đánh cắp** dữ liệu trước, rồi mới mã hóa, và đe dọa công bố nếu bạn không trả (double extortion), nên chỉ có backup thì chưa giải quyết hết. Những lớp phòng thủ chính là những thứ từ các bài trước: vá nhanh hệ thống hướng ra internet, MFA cho mọi truy cập từ xa, least privilege, phân vùng mạng để một laptop không chạm được mọi server, và backup offline hoặc không sửa được, đã được thử khôi phục.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Gọi về nhà',
        'Máy bị nhiễm liên lạc với một server [[command and control]] (C2) để nhận lệnh, thường qua HTTPS hoặc DNS để lẫn vào traffic bình thường. Nhiều loại làm việc này theo bộ hẹn giờ, ví dụ mỗi 60 giây, gọi là **beaconing**. Con người duyệt web không đều đặn; một kết nối tới cùng một địa chỉ lạ mỗi phút, cả ngày lẫn đêm, là tín hiệu mạnh ngay cả khi nội dung đã được mã hóa.',
      ),
    },
    { type: 'code', caption: 'Khoảng cách giữa các kết nối từ một host tới một địa chỉ. Khoảng cách gần như bằng nhau trông giống bộ hẹn giờ, không giống con người.' },
    {
      type: 'text',
      md: md(
        '## Tìm malware: dấu vân tay và hành vi',
        'Antivirus cổ điển dùng **signature**: hash hoặc mẫu byte của malware đã biết. Nó nhanh và chính xác, nhưng chỉ đổi một byte là ra hash mới, nên biến thể mới lọt qua. [[edr|EDR]] (endpoint detection and response) theo dõi **hành vi** thay vào đó: Word khởi động PowerShell, một tiến trình đổi tên hàng nghìn file trong một phút, một chương trình mới được đặt chạy lúc khởi động. Nó còn ngắt được một máy khỏi mạng chỉ bằng một cú bấm. Phần lớn các nhóm dùng cả hai, cộng với tra hash trong các dịch vụ threat intelligence.',
      ),
    },
    { type: 'code', caption: 'Một bước kiểm tra signature bằng SHA-256 từ bài hashing. invoice2.exe là cùng malware đó với một byte bị đổi, và bước kiểm tra bỏ sót nó.' },
    {
      type: 'callout',
      md: '**Windows** là mục tiêu chính trên máy tính để bàn; nó có sẵn Microsoft Defender, và các công ty thêm EDR và Sysmon để có log chi tiết. **macOS** kiểm tra app bằng Gatekeeper và notarization và có signature XProtect. Server **Linux** ít bị malware qua email hơn nhưng bị tấn công nhiều hơn qua dịch vụ mở ra ngoài, thường để cài cryptominer; auditd và agent EDR theo dõi chúng. **Điện thoại** hạn chế thiệt hại bằng kho ứng dụng và sandbox, nên tấn công ở đó dựa vào app giả và phishing.',
    },
    {
      type: 'callout',
      md: '“EDR báo một laptop đang đổi tên hàng nghìn file thành .locked. Bạn làm gì trước tiên?” Cô lập nó khỏi mạng ngay (EDR isolation, hoặc rút dây mạng), nhưng đừng tắt máy nếu tránh được, vì bộ nhớ chứa bằng chứng và đôi khi cả key. Khóa tài khoản và session của người dùng, xem nó ghi được vào những thư mục chia sẻ nào, tìm cùng hành vi trên các máy khác, rồi làm theo kế hoạch ứng phó sự cố.',
    },
    {
      type: 'exercise',
      title: 'Phát hiện một beacon',
      prompt: 'Trả về `True` nếu `times` (số giây đã sắp xếp) có ít nhất 4 kết nối và khoảng cách lớn nhất trừ khoảng cách nhỏ nhất không quá `tolerance`. Nếu không thì trả về `False`.',
      hint: 'Kiểm tra độ dài trước, rồi tạo các khoảng cách bằng `zip(times, times[1:])`.',
    },
    {
      type: 'exercise',
      title: 'Đối chiếu file với hash đã biết',
      prompt: '`files` ánh xạ tên file sang bytes của nó. Trả về tên đã sắp xếp của các file có SHA-256 hex digest nằm trong `bad_hashes`.',
      hint: '`hashlib.sha256(data).hexdigest()` cho chuỗi hex để tra.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Worm và trojan khác nhau thế nào?', answer: 'Worm tự lan qua mạng. Trojan không tự lan; nó lừa một người tự chạy nó bằng cách trông có vẻ hữu ích.' },
        { question: 'Vì sao signature dạng hash không đủ để bắt malware mới?', answer: 'Đổi dù chỉ một byte cũng cho một hash hoàn toàn khác, nên biến thể mới hay được đóng gói lại sẽ bị bỏ sót. Cần thêm phát hiện theo hành vi (EDR).' },
      ],
    },
  ],
}

export const CYBER_PASSWORD_ATTACKS_VI: LessonVi = {
  title: 'Brute force, password spraying và credential stuffing',
  summary:
    'Ba cách kẻ tấn công đoán đường vào tài khoản, và vì sao mỗi cách trông khác nhau trong log. Học vì sao spraying và stuffing vượt qua được cơ chế khóa đơn giản, cách đối chiếu mật khẩu với danh sách bị lộ mà không gửi nó đi đâu, và những lớp phòng thủ chặn được cả ba.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Ba cách đoán',
        '[[brute-force attack|Tấn công brute force]] thử nhiều mật khẩu trên **một** tài khoản. [[password spraying|Password spraying]] làm ngược lại: thử một hai mật khẩu phổ biến, như `Winter2026!`, trên **nhiều** tài khoản, để không tài khoản nào bị sai đủ nhiều mà bị khóa. [[credential stuffing|Credential stuffing]] thử các cặp tên đăng nhập và mật khẩu bị lộ từ **trang khác**, vì nhiều người dùng lại mật khẩu. (Bẻ hash bị đánh cắp offline là bài mật khẩu; ở đây kẻ tấn công đoán qua trang đăng nhập của bạn.)',
      ),
    },
    { type: 'code', caption: 'Có bao nhiêu mật khẩu với một bảng ký tự và độ dài cho trước. Khi online, server quyết định tốc độ, nên chỉ mật khẩu ngắn hoặc phổ biến mới thua brute force thuần.' },
    {
      type: 'text',
      md: md(
        '## Vì sao spraying và stuffing hiệu quả',
        'Khóa sau 5 lần sai chặn được brute force đơn giản, nhưng spraying chỉ thử một hai lần mỗi tài khoản. Trong 10.000 nhân viên, sẽ có vài người chọn `Winter2026!`. Stuffing thậm chí không đoán: cặp đó đã đúng ở một nơi khác. Chỉ một phần nhỏ các cặp bị lộ dùng được trên trang của bạn, nhưng kẻ tấn công thử hàng triệu cặp bằng bot rải trên hàng nghìn địa chỉ IP, nên phần nhỏ đó vẫn là rất nhiều tài khoản.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Mỗi kiểu tấn công để lại dấu vết khác nhau',
        'Trong log đăng nhập: **brute force** là nhiều lần sai cho một người dùng. **Spraying** là các lần sai rải trên nhiều người dùng, thường từ một hay vài IP, với cùng vài mật khẩu. **Stuffing** là traffic đăng nhập tăng vọt từ nhiều IP trên nhiều username, tỷ lệ thất bại rất cao, và nhiều username không tồn tại. Biết hình dạng giúp bạn biết nên viết luật nào.',
      ),
    },
    { type: 'code', caption: 'Đếm mỗi IP đã sai với bao nhiêu người dùng khác nhau. Một IP sai với nhiều người dùng trông giống spraying.' },
    {
      type: 'text',
      md: md(
        '## Phòng thủ hiệu quả với cả ba',
        '**MFA** là lớp phòng thủ đơn lẻ tốt nhất, hơn hẳn mọi thứ khác: mật khẩu đúng không còn đủ nữa. Đối chiếu mật khẩu mới với danh sách mật khẩu bị lộ và phổ biến, như NIST SP 800-63B yêu cầu. [[rate limiting|Rate limit]] theo tài khoản và theo IP, và thêm độ trễ tăng dần hoặc CAPTCHA sau các lần sai. Cẩn thận với [[account lockout|khóa tài khoản]] cứng: kẻ tấn công có thể cố tình khóa mọi người dùng, nên hãy dùng khóa ngắn, tăng dần. Hiện cùng một thông báo cho “không có người dùng này” và “sai mật khẩu”, và báo cho người dùng khi có đăng nhập từ thiết bị mới.',
      ),
    },
    { type: 'code', caption: 'Range API của Pwned Passwords dùng k-anonymity: bạn chỉ gửi 5 ký tự đầu của hash SHA-1 và so phần còn lại trên server của chính mình.' },
    {
      type: 'callout',
      md: '**ASP.NET Core Identity** có sẵn cơ chế khóa (mặc định 5 lần sai khóa tài khoản 5 phút). **Django** đối chiếu mật khẩu mới với danh sách mật khẩu phổ biến bằng `CommonPasswordValidator`, và các add-on như django-axes thêm cơ chế khóa. **Spring Security** để việc khóa cho bạn tự làm. Các dịch vụ đăng nhập có sẵn như Auth0, Okta và Microsoft Entra ID thêm kiểm tra mật khẩu bị lộ và phát hiện bot cho bạn.',
    },
    {
      type: 'callout',
      md: '“Số lần đăng nhập sai tăng từ 200 lên 200.000 mỗi giờ, từ 50.000 IP và 30.000 username. Chuyện gì đang xảy ra?” Credential stuffing: nhiều IP, nhiều người dùng và tỷ lệ thất bại cao. Bật bảo vệ chống bot hoặc CAPTCHA cho trang đăng nhập, rate limit theo IP và theo tài khoản, yêu cầu MFA hoặc đặt lại mật khẩu cho những tài khoản đã đăng nhập thành công trong lúc bị tấn công, và kiểm tra các lần đăng nhập thành công đó có bị lạm dụng không.',
    },
    {
      type: 'exercise',
      title: 'Độ trễ tăng dần',
      prompt: 'Trả về số giây người dùng phải chờ sau `failures` lần đăng nhập sai: `0` nếu ít hơn 3 lần, ngược lại là `2 ** (failures - 3)`, nhưng không bao giờ quá `300`.',
      hint: '`min(2 ** (failures - 3), 300)` sau bước kiểm tra đầu tiên.',
    },
    {
      type: 'exercise',
      title: 'Đọc câu trả lời của range API',
      prompt: 'API Pwned Passwords trả lời một prefix bằng các dòng dạng `"SUFFIX:COUNT"`. Cho một mật khẩu và các dòng đó, trả về số lần mật khẩu đã xuất hiện trong các vụ lộ dữ liệu, hoặc `0` nếu suffix của nó không có trong danh sách. Dùng SHA-1 hex digest viết hoa.',
      hint: 'Tách mỗi dòng một lần bằng `line.split(":")` và so phần đầu với `digest[5:]`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Các lần sai đến từ một IP trên 3.000 người dùng khác nhau, mỗi người một lần. Đó là kiểu tấn công nào, và vì sao khóa sau 5 lần không chặn được?', answer: 'Password spraying. Mỗi tài khoản chỉ thấy một lần sai, nên cơ chế khóa theo tài khoản không bao giờ kích hoạt; bạn cần giới hạn theo IP và phát hiện trên nhiều tài khoản.' },
        { question: 'Vì sao khóa tài khoản cứng có thể nguy hiểm?', answer: 'Kẻ tấn công có thể cố tình đăng nhập sai với mọi username và khóa tất cả người dùng thật, đó là một kiểu từ chối dịch vụ.' },
      ],
    },
  ],
}
