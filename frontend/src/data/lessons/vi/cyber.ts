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
