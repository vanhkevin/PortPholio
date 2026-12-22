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

export const CYBER_HARDENING_VI: LessonVi = {
  title: 'Hardening server và vá lỗi',
  summary:
    'Phần lớn các vụ đột nhập không cần mẹo gì mới: chúng dùng thiết lập mặc định, dịch vụ không ai tắt và bản vá không ai cài. Học cách thu nhỏ những gì một server để lộ ra, kiểm tra nó theo một benchmark, đọc một CVE và điểm CVSS của nó, và quyết định vá gì trước.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Hardening là gì',
        '[[hardening|Hardening]] là làm cho hệ thống nhỏ gọn và chặt chẽ hơn để nó có ít [[attack surface|bề mặt tấn công]] hơn: gỡ phần mềm và dịch vụ bạn không dùng, đổi mật khẩu và thiết lập mặc định, và chỉ bật những gì hệ thống cần. Security Misconfiguration đứng thứ 2 trong OWASP Top 10:2025, với các ví dụ như tài khoản mặc định, tính năng bị để bật và trang lỗi hiện quá nhiều thông tin. Bạn không phải tự nghĩ ra các thiết lập: một [[cis benchmark|CIS Benchmark]] là checklist miễn phí, chi tiết cho một hệ điều hành hay sản phẩm.',
      ),
    },
    { type: 'code', caption: 'So thiết lập SSH của một server với baseline và in ra mọi thiết lập không khớp.' },
    {
      type: 'text',
      md: md(
        '## Checklist hardening ngắn',
        'Đăng nhập server chỉ bằng SSH key, và không bao giờ bằng root. Đặt [[firewall]] mặc định từ chối và chỉ mở những port dịch vụ cần. Gỡ các gói, dịch vụ và app mẫu không dùng. Đổi hoặc tắt tài khoản mặc định. Chạy mỗi dịch vụ bằng user riêng với [[least privilege|quyền tối thiểu]]. Bật cập nhật bảo mật tự động, ghi log và mã hóa ổ đĩa. Tạo mọi server mới từ cùng một image hoặc code đã hardening (Ansible, Terraform) để nó an toàn ngay từ đầu, và quét thường xuyên để phát hiện drift, khi một server dần lệch khỏi baseline.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## CVE và CVSS',
        'Một mã [[cve|CVE]] như CVE-2021-44228 (Log4Shell, trong thư viện Java Log4j) đặt tên cho một [[vulnerability|lỗ hổng]] đã công khai, để mọi người cùng nói về đúng một lỗi. Điểm [[cvss|CVSS]] từ 0 đến 10 cho biết nó nghiêm trọng thế nào: 0.1–3.9 Low, 4.0–6.9 Medium, 7.0–8.9 High, 9.0–10.0 Critical. Log4Shell được 10 điểm. CVSS đo một lỗi tệ đến đâu, không đo khả năng nó bị dùng để tấn công bạn, nên hãy kiểm tra thêm kẻ tấn công đã khai thác nó chưa, ví dụ trong danh sách Known Exploited Vulnerabilities (KEV) của CISA hoặc bằng xác suất EPSS.',
      ),
    },
    { type: 'code', caption: 'Đổi điểm CVSS thành mức xếp hạng, theo thang trong đặc tả CVSS.' },
    {
      type: 'text',
      md: md(
        '## Vá lỗi: cái gì trước',
        'Một [[patch|bản vá]] sửa một lỗi, nhưng bạn không bao giờ vá được mọi thứ trong cùng một ngày. Vá trước những gì **đang bị khai thác ngoài thực tế** và **truy cập được từ internet**, rồi tới các lỗi critical và high khác, rồi phần còn lại, mỗi loại trong một thời hạn (ví dụ, lỗi critical hướng ra internet trong vài ngày). Bạn chỉ vá được thứ bạn biết mình đang chạy, nên hãy giữ danh sách server và một [[sbom|SBOM]] cho phần mềm. Thử ở staging, triển khai theo từng đợt và giữ đường lui. Nếu chưa có bản vá, hãy giảm rủi ro bằng cách khác: tắt tính năng đó hoặc chặn bằng luật firewall hay WAF. Năm 2017, Equifax bị xâm nhập qua Apache Struts hai tháng sau khi bản sửa đã ra.',
      ),
    },
    { type: 'code', caption: 'Xếp các lỗ hổng theo thứ tự vá: đang bị khai thác trước, rồi hướng ra internet, rồi theo điểm CVSS. False đứng trước True khi sắp xếp, nên key dùng not.' },
    {
      type: 'callout',
      md: 'Server **Windows** được hardening bằng Group Policy và security baseline của Microsoft; server **Linux** thường bằng Ansible, Chef hoặc Puppet theo một CIS Benchmark. **Container** bắt đầu từ image nhỏ (distroless, Alpine), chạy bằng user không phải root với file system chỉ đọc, và được build lại thay vì vá tại chỗ. Với **dịch vụ managed** như AWS Lambda hay RDS, nhà cung cấp vá hệ điều hành cho bạn, nhưng code và các thư viện của bạn vẫn là việc của bạn: `pip-audit`, `npm audit` và Dependabot tìm các CVE đã biết trong đó.',
    },
    {
      type: 'callout',
      md: '“Một CVE critical trong thư viện bạn dùng được công bố vào tối thứ Sáu. Bạn làm gì?” Tìm xem bạn chạy nó ở đâu (danh sách tài sản, SBOM). Kiểm tra các hệ thống đó có hướng ra internet không và lỗi đã bị khai thác chưa. Nếu có bản vá, thử rồi triển khai cho các hệ thống hướng ra internet trước; nếu chưa có, áp dụng biện pháp giảm thiểu ngay (tắt tính năng, thêm luật WAF). Sau đó xác nhận bằng một lần quét rằng không còn gì bị lỗi, và tìm trong log các lần thử khai thác kể từ khi lỗi được công bố.',
    },
    {
      type: 'exercise',
      title: 'Các thiết lập không đạt',
      prompt: 'Trả về danh sách đã sắp xếp các key trong `baseline` có giá trị trong `config` khác đi. Key không có trong `config` cũng tính là không đạt.',
      hint: '`config.get(key)` trả về `None` cho key không có, và `None` không bao giờ bằng một chuỗi.',
    },
    {
      type: 'exercise',
      title: 'Bản vá quá hạn',
      prompt: 'Mỗi phần tử là `(cve, rating, days_open)`. Một bản vá bị quá hạn khi `days_open` lớn hơn số ngày mục tiêu của mức đó trong `sla`. Trả về các mã CVE quá hạn theo thứ tự ban đầu.',
      hint: 'Lặp với `for cve, rating, days in items` và so `days > sla[rating]`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Lỗi A có CVSS 9.8 trên một server nội bộ. Lỗi B có CVSS 7.5, hướng ra internet và có trong danh sách KEV. Bạn vá cái nào trước, và vì sao?', answer: 'Lỗi B. Nó truy cập được từ internet và kẻ tấn công đã đang dùng nó, nên rủi ro thật cao hơn dù điểm thấp hơn.' },
        { question: 'Vì sao nên tạo server từ một image đã hardening thay vì hardening từng cái bằng tay?', answer: 'Mọi server bắt đầu với cùng thiết lập an toàn, không bỏ sót gì, và drift dễ phát hiện bằng cách so với image.' },
      ],
    },
  ],
}

export const CYBER_ZERO_TRUST_VI: LessonVi = {
  title: 'Zero trust và phân vùng mạng',
  summary:
    'Mô hình cũ tin mọi thứ bên trong mạng văn phòng. Học vì sao điều đó thất bại ngay khi một laptop bị chiếm, cách zero trust kiểm tra mọi request theo người dùng, thiết bị và tài nguyên, và cách phân vùng giới hạn khoảng cách kẻ tấn công có thể đi.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Vấn đề lâu đài và hào nước',
        'Trong mô hình vành đai (perimeter) cũ, mạng công ty là một lâu đài: firewall và VPN canh cổng, và mọi thứ bên trong đều được tin. Vấn đề là chuyện xảy ra sau khi một email phishing thành công. Kẻ tấn công giờ đã ở bên trong và tới được file server, database và trang admin, đi từ máy này sang máy khác: [[lateral movement]]. Trong vụ Target năm 2013, kẻ tấn công dùng thông tin đăng nhập đánh cắp từ một nhà cung cấp và đi được tới tận hệ thống thanh toán.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Zero trust nghĩa là gì',
        '[[zero trust|Zero trust]] nghĩa là “không bao giờ tin, luôn kiểm tra”. NIST SP 800-207 nói không có niềm tin nào được cho chỉ vì vị trí mạng: đang dùng Wi-Fi văn phòng không chứng minh được gì. Mọi request tới mọi tài nguyên đều được kiểm tra riêng, dựa trên người dùng là ai (có [[mfa|MFA]]), tình trạng thiết bị (được quản lý, đã vá, đã mã hóa) và các tín hiệu khác, và chỉ được đúng quyền nó cần. BeyondCorp của Google là ví dụ nổi tiếng: nhân viên mở app nội bộ từ bất kỳ mạng nào, không cần VPN, qua một access proxy kiểm tra từng request.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Mọi request đi qua cùng các bước kiểm tra, dù đến từ văn phòng hay quán cà phê. Mạng mà request đến từ đó không nằm trong các bước kiểm tra.',
      mermaid: `flowchart TD
  A["Người dùng và thiết bị gửi request"] --> B["Policy enforcement point: access proxy"]
  B --> C["Policy decision point"]
  C --> D["Kiểm tra: danh tính và MFA, tình trạng thiết bị, thời gian và vị trí"]
  D -->|đạt hết| E["Chỉ được vào đúng app này"]
  D -->|có cái không đạt| F["Từ chối và ghi log"]`,
    },
    { type: 'code', caption: 'Một policy decision point nhỏ. Địa chỉ IP hay mạng không bao giờ được kiểm tra; danh tính, thiết bị và app thì có.' },
    {
      type: 'text',
      md: md(
        '## Phân vùng mạng',
        '[[network segmentation|Phân vùng mạng]] chia một mạng thành các vùng, và traffic giữa các vùng chỉ được phép ở những port cần thiết, mặc định là từ chối. [[microsegmentation|Microsegmentation]] đi xuống tới từng workload: web server được gọi app server ở port 8443, chỉ app server được tới database ở 5432, và không gì khác lọt qua. Trên cloud, việc này làm bằng security group; trong Kubernetes bằng NetworkPolicy. Nếu một web server bị chiếm, kẻ tấn công vẫn không nói chuyện trực tiếp được với database.',
      ),
    },
    { type: 'code', caption: 'Các luật liệt kê mọi bộ (vùng nguồn, vùng đích, port) được phép. Bất cứ thứ gì không có trong danh sách đều bị từ chối.' },
    {
      type: 'text',
      md: md(
        '## Đi tới đó từng bước',
        'Zero trust là một hướng đi, không phải một sản phẩm bạn mua. Một thứ tự thường gặp: liệt kê người dùng, thiết bị, app và dữ liệu; đặt mọi app sau single sign-on có MFA, loại chống phishing nếu được; quản lý thiết bị để biết chúng đã được vá chưa; đặt app nội bộ sau một identity-aware proxy thay cho VPN; phân vùng các hệ thống giá trị nhất trước; ghi log mọi quyết định cho phép và từ chối; và cuối cùng bỏ quyền VPN rộng. Admin vào server qua một điểm vào duy nhất có audit, với thông tin đăng nhập ngắn hạn.',
      ),
    },
    {
      type: 'callout',
      md: '**Các nhà cung cấp cloud** có identity-aware proxy: Google Cloud IAP, AWS Verified Access, Cloudflare Access. Công cụ như **Tailscale** tạo mạng riêng mà mỗi kết nối gắn với một người dùng và thiết bị. Trong **Kubernetes**, NetworkPolicy làm microsegmentation, và một service mesh như **Istio** hay **Linkerd** thêm [[mutual tls|mutual TLS]], để các service chứng minh danh tính với nhau. **VPN** cổ điển vẫn phổ biến, nhưng nó thường mở cả mạng cho bất kỳ ai kết nối vào.',
    },
    {
      type: 'callout',
      md: '“Thiết kế cách truy cập app nội bộ cho 500 nhân viên làm từ xa mà không dùng VPN cổ điển.” Single sign-on với MFA chống phishing cho mọi người. Thiết bị công ty được quản lý, và tình trạng thiết bị là một phần của mọi quyết định. Mỗi app nội bộ đứng sau một identity-aware proxy kiểm tra người dùng, thiết bị và vai trò ở mọi request và chỉ cho vào đúng app đó. Các server được phân vùng để app không tự do gọi nhau, mọi quyết định được ghi vào SIEM, và quyền admin là ngắn hạn, đi qua một điểm vào duy nhất có audit.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra một request',
      prompt: 'Chỉ trả về `"allow"` khi người dùng có MFA, thiết bị đã được vá, và vai trò của người dùng nằm trong các vai trò được phép của app. Ngược lại trả về `"deny"`. `roles` ánh xạ tên app sang một set các vai trò; app không có trong đó luôn bị từ chối.',
      hint: '`roles.get(app, set())` cho một set rỗng với app không có.',
    },
    {
      type: 'exercise',
      title: 'Kẻ tấn công đi được bao xa?',
      prompt: '`links` là danh sách các cặp `(src, dst)`: vùng `src` mở được kết nối tới vùng `dst`. Trả về danh sách đã sắp xếp mọi vùng mà kẻ tấn công tới được từ `start`, kể cả chính `start`.',
      hint: 'Giữ một set `seen` và một list `todo` bắt đầu bằng `[start]`. Lấy ra một vùng, và thêm mọi `dst` trong các link của nó chưa có trong `seen`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một nhân viên đang dùng Wi-Fi văn phòng với laptop đã một năm không được vá. Trong thiết kế zero trust, họ có vào được app lương không?', answer: 'Không. Ở trong mạng văn phòng không mang lại niềm tin nào, và thiết bị không đạt bước kiểm tra tình trạng, nên request bị từ chối.' },
        { question: 'Một web server bị chiếm. Phân vùng giới hạn thiệt hại thế nào?', answer: 'Vùng web chỉ được gọi vùng app ở một port, nên kẻ tấn công không kết nối trực tiếp được tới database hay các server khác.' },
      ],
    },
  ],
}

export const CYBER_BACKUPS_VI: LessonVi = {
  title: 'Backup và khôi phục sau ransomware',
  summary:
    'Khi ransomware mã hóa mọi thứ, backup quyết định bạn ngừng hoạt động một ngày hay một tháng. Học quy tắc 3-2-1, RPO và RTO, vì sao kẻ tấn công nhắm vào backup trước, bản sao immutable và offline giúp gì, và vì sao một bản backup chưa từng khôi phục thử chỉ là một hy vọng.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Backup là một biện pháp bảo mật',
        'Backup bảo vệ [[availability|tính sẵn sàng]], chữ A trong CIA. Nó cứu bạn khỏi file bị xóa, lỗi phần mềm và ổ đĩa hỏng, nhưng ngày nay việc lớn nhất của nó là chống [[ransomware]]. Các nhóm ransomware hiện đại trước hết đánh cắp dữ liệu, rồi tìm các bản backup và xóa chúng (ví dụ shadow copy của Windows và server backup), và chỉ sau đó mới mã hóa. Nếu backup còn sống sót, bạn có thể khôi phục thay vì phải thương lượng.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Quy tắc 3-2-1',
        '[[3-2-1 rule|Quy tắc 3-2-1]]: giữ **3** bản sao dữ liệu, trên **2** loại lưu trữ khác nhau, với **1** bản ở nơi khác. Ổ đĩa server, một NAS và một bucket cloud đáp ứng quy tắc này; ba thư mục trên cùng một ổ đĩa thì không. Vì ransomware săn lùng backup, nhiều nhóm giờ thêm một số **1** nữa: một bản offline hoặc immutable, và một số **0**: không lỗi nào khi khôi phục thử (3-2-1-1-0).',
      ),
    },
    { type: 'code', caption: 'Kiểm tra ba phần của quy tắc 3-2-1 cho một danh sách bản sao.' },
    {
      type: 'text',
      md: md(
        '## RPO và RTO',
        '[[rpo|RPO]] (recovery point objective) là lượng dữ liệu bạn chấp nhận mất, đo bằng thời gian: backup mỗi 6 giờ thì bạn có thể mất tới 6 giờ công việc. [[rto|RTO]] (recovery time objective) là bạn được phép ngừng bao lâu trước khi chạy lại. Bên kinh doanh quyết định cả hai cho từng hệ thống, và con số càng nhỏ càng tốn kém: database thanh toán có thể cần RPO vài phút và RTO một giờ, wiki nội bộ thì 24 giờ và 3 ngày. [[replication|Replication]] không phải backup: một lệnh xóa hay một lần mã hóa được chép sang bản replica trong vài giây.',
      ),
    },
    { type: 'code', caption: 'Tìm bản backup cuối cùng trước vụ tấn công và lượng công việc bị mất. Khoảng đó không bao giờ được dài hơn RPO, nếu không thì các bản backup cách nhau quá xa.' },
    {
      type: 'text',
      md: md(
        '## Backup mà kẻ tấn công không xóa được',
        'Một [[immutable backup]] không thể bị sửa hay xóa cho tới khi hết thời gian lưu giữ. Với Amazon S3 Object Lock ở compliance mode, ngay cả root user của tài khoản cũng không xóa được nó. Một bản sao [[air gap|air-gapped]] hay offline, như ổ đĩa đã rút ra hoặc băng từ, hoàn toàn không truy cập được qua mạng. Cũng giữ hệ thống backup tách riêng: tài khoản riêng, admin riêng có MFA, và không có cách nào để mật khẩu domain admin bị đánh cắp xóa được backup. Mã hóa các bản backup, và giữ các điểm khôi phục cũ hơn, vì kẻ tấn công có thể ẩn nấp hàng tuần trước khi mã hóa.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Khôi phục, và thử trước khi cần',
        'Sau một vụ tấn công: ngăn chặn nó, tìm xem kẻ tấn công vào lần đầu khi nào, và chọn một điểm khôi phục từ **trước** lúc đó, nếu không bạn khôi phục luôn cả backdoor của họ. Khôi phục vào một môi trường sạch, cô lập, bịt lỗ hổng và đổi mật khẩu và khóa, rồi đưa các hệ thống trở lại theo thứ tự ưu tiên, danh tính (như Active Directory) trước tiên. Không cách nào trong số này chạy được nếu bạn chưa từng thử: hãy diễn tập khôi phục, đo thời gian thật so với RTO, và kiểm tra dữ liệu khôi phục có đúng không.',
      ),
    },
    { type: 'code', caption: 'Một buổi diễn tập khôi phục: so SHA-256 của từng file khôi phục với bản gốc. Một file chỉ khác một chút vẫn là sai.' },
    {
      type: 'callout',
      md: '**AWS Backup** có Vault Lock và **S3** có Object Lock; **Azure Backup** có soft delete và immutable vault; **Google Cloud Storage** có bucket lock. Database cần cách riêng: **PostgreSQL** khôi phục tới một thời điểm từ WAL archive (ví dụ bằng pgBackRest), **MySQL** dùng binary log. Với file, các công cụ như **restic** và **BorgBackup** mã hóa và khử trùng lặp backup. Một lệnh `rsync` đơn thuần hay một thư mục đồng bộ không phải backup: nó chép luôn cả thiệt hại.',
    },
    {
      type: 'callout',
      md: '“Ransomware mã hóa các file server, và server backup bị xóa bằng một tài khoản domain admin. Bạn sẽ thiết kế lại backup thế nào?” Theo 3-2-1-1-0: một bản immutable (Object Lock) hoặc offline. Đặt backup trong một tài khoản riêng với admin riêng, MFA và không liên kết với domain. Giữ các điểm khôi phục đủ lâu để quay về trước khi kẻ tấn công ẩn nấp xuất hiện. Đặt RPO và RTO cho từng hệ thống cùng bên kinh doanh, và diễn tập khôi phục để đo chúng.',
    },
    {
      type: 'exercise',
      title: 'Có đạt 3-2-1 không?',
      prompt: 'Mỗi bản sao là một dict có `"media"` và `"offsite"`. Trả về `True` nếu có ít nhất 3 bản sao, ít nhất 2 loại lưu trữ khác nhau, và ít nhất 1 bản ở nơi khác.',
      hint: 'Kết hợp ba điều kiện bằng `and`: một độ dài, kích thước của một set các loại lưu trữ, và `any(...)`.',
    },
    {
      type: 'exercise',
      title: 'Chọn điểm khôi phục',
      prompt: 'Cho các thời điểm backup và thời điểm kẻ tấn công vào lần đầu, tất cả dạng chuỗi `"YYYY-MM-DD HH:MM"`, trả về bản backup muộn nhất mà nằm hẳn **trước** thời điểm bị xâm nhập, dạng chuỗi. Trả về `None` nếu không có.',
      hint: 'Chuỗi đúng định dạng này sắp xếp theo thứ tự thời gian, nên bạn có thể so chúng bằng `<` và dùng `max`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Database được chép sang một replica ở region khác mỗi giây. Như vậy có đủ để thay cho backup không?', answer: 'Không. Replication chép cả lệnh xóa và dữ liệu bị mã hóa, trong vài giây. Bạn vẫn cần các bản backup theo thời điểm mà kẻ tấn công không sửa được.' },
        { question: 'Kẻ tấn công vào ngày 3 tháng 12 và mã hóa ngày 20 tháng 12. Vì sao không khôi phục bản backup ngày 19 tháng 12?', answer: 'Nó đã chứa quyền truy cập của kẻ tấn công, như backdoor hay tài khoản mới. Hãy khôi phục từ trước ngày 3 tháng 12, hoặc làm sạch bản backup đó thật cẩn thận.' },
      ],
    },
  ],
}

export const CYBER_PORT_SCANNING_VI: LessonVi = {
  title: 'Port và quét bằng nmap',
  summary:
    'Trước khi bảo vệ được một server, bạn cần biết nó để lộ gì ra mạng. Học các trạng thái của port, SYN scan làm gì, cách đọc output của nmap, cách bên phòng thủ dùng việc quét để tìm các dịch vụ bị bỏ quên, và quy tắc chỉ quét những gì bạn được phép.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Chỉ quét những gì bạn được phép quét',
        'Một lần [[port scan|quét port]] hỏi một máy, từng port một, chương trình nào đang lắng nghe. Quét máy không phải của bạn mà không có giấy phép bằng văn bản có thể vi phạm pháp luật và điều khoản của nhà mạng, và nó trông y hệt bước đầu của một cuộc tấn công. Hãy luyện trên máy của chính bạn, trên máy ảo trong lab, hoặc trên `scanme.nmap.org`, nơi dự án Nmap dựng sẵn cho việc này. Ở công ty, chỉ quét những host và thời gian đã ghi trong scope.',
        '',
        '## Port và các trạng thái',
        'Số [[port]] cho biết chương trình nào trên máy nhận traffic: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 3389 remote desktop của Windows, 5432 PostgreSQL, 6379 Redis. Nmap hiện mỗi port ở một trạng thái. **open**: có chương trình nhận kết nối. **closed**: máy có trả lời, nhưng không có gì lắng nghe ở đó. **filtered**: không có câu trả lời nào quay về, thường vì [[firewall]] bỏ các gói tin đi. (Nmap có tổng cộng sáu trạng thái; ba trạng thái này là hay gặp nhất.)',
      ),
    },
    { type: 'code', caption: 'Connect scan trên máy của chính bạn: mở một socket lắng nghe, rồi thử kết nối tới nó trước và sau khi nó đóng. connect_ex trả về 0 khi kết nối thành công.' },
    {
      type: 'text',
      md: md(
        '## SYN scan làm gì',
        'Nhớ lại [[handshake]] TCP: SYN, SYN-ACK, ACK. Connect scan (`nmap -sT`) hoàn tất cả handshake, như đoạn code trên. [[syn scan|SYN scan]] (`nmap -sS`, mặc định khi bạn chạy nmap bằng root hoặc Administrator) chỉ gửi SYN. Nhận lại SYN-ACK nghĩa là **open**, và nmap gửi reset thay vì ACK cuối. Nhận lại RST nghĩa là **closed**. Không có trả lời, kể cả sau khi thử lại, hoặc nhận lỗi ICMP unreachable nghĩa là **filtered**. Cách này nhanh và không bao giờ mở một kết nối đầy đủ, nhưng firewall và hệ thống phát hiện xâm nhập vẫn thấy nó.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Cách nmap đọc câu trả lời cho một gói SYN thăm dò.',
      mermaid: `flowchart TD
  A["Gửi SYN tới port"] --> B{"Cái gì quay về?"}
  B -->|SYN-ACK| C["open: gửi RST, không hoàn tất"]
  B -->|RST| D["closed"]
  B -->|không có gì, kể cả sau khi thử lại| E["filtered"]
  B -->|ICMP unreachable| E`,
    },
    { type: 'code', caption: 'Cùng quyết định như sơ đồ, viết bằng code.' },
    {
      type: 'text',
      md: md(
        '## Đọc output của nmap',
        '`nmap scanme.nmap.org` quét 1.000 port TCP phổ biến nhất. `-p 22,80,443` chọn port, `-p-` quét cả 65.535 port, `-sV` hỏi mỗi port đang mở xem nó chạy chương trình và phiên bản nào, và `-sU` quét UDP, chậm hơn nhiều. Output là một bảng gồm port, trạng thái và dịch vụ; `-oX` hoặc `-oG` lưu nó ở định dạng mà chương trình khác đọc được. Tên dịch vụ chỉ là đoán từ số port, trừ khi bạn thêm `-sV`.',
      ),
    },
    { type: 'code', caption: 'Đọc bảng port từ output của nmap và chỉ giữ các port đang mở.' },
    {
      type: 'text',
      md: md(
        '## Quét từ phía phòng thủ',
        'Kẻ tấn công quét toàn bộ internet IPv4 trong vài phút, và các trang như Shodan và Censys công bố những gì chúng tìm được. Vì vậy hãy quét các dải IP public của chính bạn từ bên ngoài, theo lịch, và so các port đang mở với danh sách bạn mong đợi. Mỗi điều bất ngờ là một phát hiện: Redis ở 6379 hay remote desktop ở 3389 mở ra cả thế giới là một lối vào kinh điển. Ở phía bạn, nhiều lần thử kết nối tới nhiều port từ một IP trong thời gian ngắn là hình dạng của một lần quét.',
      ),
    },
    {
      type: 'callout',
      md: '**masscan** và **ZMap** quét các dải rất lớn rất nhanh; **Shodan** và **Censys** cho bạn tìm trong các lần quét đã có. Bên trong một máy, bạn hoàn toàn không cần quét: `ss -tlnp` trên Linux hay `netstat -ano` trên Windows liệt kê các port đang lắng nghe và chương trình của chúng, và lệnh `Test-NetConnection host -Port 443` của PowerShell thử một port. Trên cloud, hãy xem lại security group và dùng công cụ kiểm tra mức độ phơi bày của nhà cung cấp, vì một lần quét chỉ cho thấy những gì đang mở ở đúng lúc đó.',
    },
    {
      type: 'callout',
      md: '“Lần quét bên ngoài hằng đêm thấy port 6379 mở trên một IP production. Bạn làm gì?” Đó là Redis, thường không có mật khẩu. Xác nhận phát hiện, rồi chặn ngay trong security group hoặc firewall. Kiểm tra log của Redis và log mạng xem có kết nối từ bên ngoài không và dữ liệu có bị đọc hay sửa không, và đổi mọi secret lưu trong đó. Sau đó tìm vì sao nó bị mở (một luật sai, drift khỏi infrastructure as code) và thêm một bước kiểm tra để chuyện này không lặp lại.',
    },
    {
      type: 'exercise',
      title: 'Những port không ai ngờ',
      prompt: 'Cho các port đang mở mà một lần quét tìm được và set các port lẽ ra được mở, trả về các port bất ngờ, đã sắp xếp.',
      hint: 'Một phép hiệu set, `set(found) - expected`, rồi `sorted`.',
    },
    {
      type: 'exercise',
      title: 'Ai đang quét chúng ta?',
      prompt: 'Mỗi sự kiện là `(ip, port)`: một lần thử kết nối. Trả về các IP đã sắp xếp đã thử ít nhất `min_ports` port **khác nhau**.',
      hint: 'Ánh xạ mỗi IP sang một set các port, rồi giữ các IP có set đủ lớn.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Một gói SYN tới port 3389 không nhận được trả lời nào, kể cả sau khi thử lại. Nmap báo trạng thái gì, và lý do có khả năng là gì?', answer: 'filtered. Có lẽ firewall đang bỏ các gói tin, nên nmap không biết có gì lắng nghe ở đó không.' },
        { question: 'Vì sao một công ty nên quét các IP public của chính mình từ bên ngoài?', answer: 'Kẻ tấn công đã làm vậy rồi. Một lần quét từ bên ngoài cho thấy internet thật sự thấy gì, nên các dịch vụ bị bỏ quên hay cấu hình sai được tìm ra và đóng lại trước.' },
      ],
    },
  ],
}

export const CYBER_PACKET_CAPTURE_VI: LessonVi = {
  title: 'Đọc traffic mạng bằng Wireshark',
  summary:
    'Log cho biết chương trình nghĩ chuyện gì đã xảy ra; gói tin cho thấy thật sự cái gì đã đi qua dây. Học packet capture là gì, cách lọc hàng nghìn gói tin xuống vài gói quan trọng, cách đọc cờ TCP và theo dõi một kết nối, TLS che gì và không che gì, và cách capture an toàn.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Packet capture là gì',
        'Một file [[pcap]] ghi lại mọi [[packet|gói tin]] thấy được trên một card mạng, kèm thời điểm. Wireshark mở và giải mã nó trong một cửa sổ; `tcpdump` và `tshark` làm điều tương tự trên dòng lệnh, đó là thứ bạn dùng trên server. Capture giúp debug, giúp học các giao thức hoạt động thế nào và giúp điều tra sự cố. Chúng cũng có thể chứa mật khẩu, cookie và dữ liệu cá nhân, nên chỉ capture trên mạng bạn được phép, giữ file an toàn và xóa khi xong việc.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Capture filter và display filter',
        '**Capture filter** quyết định cái gì được lưu, trước khi capture. Nó dùng cú pháp tcpdump (BPF), như `host 10.0.0.5 and port 443` hay `port 53`. [[display filter|Display filter]] ẩn gói tin sau khi capture và dùng cú pháp riêng của Wireshark: `ip.addr == 10.0.0.5`, `tcp.port == 443`, `dns`, `http.request`, hoặc `tcp.flags.syn == 1 && tcp.flags.ack == 0` cho gói đầu tiên của mỗi kết nối mới. Hai cú pháp khác nhau, nên `ip.addr` không dùng được làm capture filter.',
      ),
    },
    { type: 'code', caption: 'Display filter ip.addr == 10.0.0.5 && tcp, viết bằng Python: giữ các gói TCP có địa chỉ đó là nguồn hoặc đích.' },
    {
      type: 'text',
      md: md(
        '## Cờ TCP và theo dõi một kết nối',
        'Mỗi gói TCP mang các cờ, lưu thành các bit trong một byte: FIN = 1, SYN = 2, RST = 4, ACK = 16. Một kết nối bắt đầu bằng SYN, rồi SYN + ACK, rồi ACK; nó kết thúc bằng FIN, hoặc bằng RST khi một bên từ chối hay hủy ngang. Nhiều SYN tới nhiều port mà không có trả lời trông giống lần quét port ở bài trước. Trong Wireshark, bấm chuột phải vào một gói và chọn **Follow → TCP Stream** để đọc cả cuộc trò chuyện dạng chữ.',
      ),
    },
    { type: 'code', caption: 'Đọc tên các cờ từ byte cờ bằng phép AND theo bit: flags & bit khác 0 khi bit đó được bật.' },
    {
      type: 'text',
      md: md(
        '## Cái gì bạn thấy được và cái gì không',
        'HTTP, FTP, Telnet thường và DNS cổ điển đi dưới dạng chữ đọc được: bất kỳ ai trên đường truyền đều thấy URL, trường form và mật khẩu. [[tls|TLS]] che nội dung, nhưng không che mọi thứ: địa chỉ IP, port, thời điểm và kích thước vẫn thấy được, và thường cả tên server, vì trình duyệt gửi nó trong thông điệp TLS đầu tiên (SNI). Truy vấn DNS thấy được trừ khi dùng DNS over HTTPS hoặc TLS. Để đọc traffic TLS của chính bạn, đưa cho Wireshark các session key mà trình duyệt ghi vào file trong `SSLKEYLOGFILE`.',
      ),
    },
    { type: 'code', caption: 'Xác thực HTTP Basic chỉ mã hóa mật khẩu bằng Base64 (encoding); nó không mã hóa bảo mật (encrypt). Qua HTTP thường, ai có bản capture đều giải mã được.' },
    {
      type: 'text',
      md: md(
        '## Tìm những gói tin đáng chú ý',
        'Bắt đầu rộng, rồi thu hẹp dần. **Statistics → Conversations** cho thấy các máy nào trao đổi nhiều dữ liệu nhất; **Protocol Hierarchy** cho thấy có những loại traffic nào. Sau đó tìm những thứ không khớp: một lượt upload lớn tới một IP lạ (đánh cắp dữ liệu), kết nối tới cùng một máy vào những thời điểm đều đặn (mẫu beacon của malware), tên DNS rất dài trông ngẫu nhiên (dữ liệu giấu trong DNS), hoặc nhiều lần truyền lại (vấn đề mạng, không phải tấn công).',
      ),
    },
    {
      type: 'callout',
      md: '`tcpdump -i eth0 -w out.pcap port 53` capture trên server; **tshark** áp dụng display filter của Wireshark trên dòng lệnh. Trong Python, **Scapy** đọc, tạo và gửi được gói tin. **Zeek** biến traffic trực tiếp thành log về kết nối, DNS và HTTP request, dễ lưu giữ hơn capture đầy đủ. Trên cloud bạn thường có **VPC Flow Logs**: ai nói chuyện với ai, ở port nào và bao nhiêu byte, nhưng không có nội dung. AWS Traffic Mirroring có thể sao chép gói tin đầy đủ khi bạn cần.',
    },
    {
      type: 'callout',
      md: '“Bạn kiểm tra thế nào xem một app nội bộ cũ có gửi mật khẩu dạng chữ thường không?” Xin phép trước, rồi capture trên một máy test trong lúc đăng nhập bằng tài khoản test, lọc theo host của app. Nếu traffic là HTTP thường, xem POST request hoặc header Authorization bằng Follow TCP Stream. Nếu là TLS, kiểm tra phiên bản và chứng chỉ. Báo cáo kết quả, khuyến nghị dùng TLS với HSTS, và xóa bản capture, vì nó chứa mật khẩu test.',
    },
    {
      type: 'exercise',
      title: 'Những máy nói nhiều nhất',
      prompt: 'Mỗi gói là `(src, size)`. Trả về `n` địa chỉ nguồn đã gửi nhiều byte nhất, lớn nhất trước. Nếu hai nguồn gửi số byte bằng nhau, nguồn nào đứng trước theo thứ tự chữ cái thì đứng trước.',
      hint: 'Cộng kích thước vào một dict, rồi sắp xếp với key `(-total, src)` và lấy `n` phần tử đầu.',
    },
    {
      type: 'exercise',
      title: 'Ai mở kết nối?',
      prompt: 'Mỗi gói là `(src, flags)` với flags là số nguyên (SYN = 0x02, ACK = 0x10). Trả về các nguồn đã sắp xếp, không trùng lặp, đã gửi một gói có bật SYN và **không** bật ACK, nghĩa là chúng bắt đầu một kết nối.',
      hint: '`flags & 0x02` khác 0 khi SYN được bật; `flags & 0x10 == 0` nghĩa là ACK không bật (đặt ngoặc quanh phép AND).',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Bản capture của bạn đầy traffic HTTPS tới một IP. Không có key, bạn vẫn biết được gì?', answer: 'Địa chỉ IP và port, khi nào và bao nhiêu dữ liệu được gửi, và thường cả tên server từ SNI trong TLS handshake. Không biết URL hay nội dung.' },
        { question: 'Vì sao ip.addr == 10.0.0.5 không dùng được làm capture filter?', answer: 'Capture filter dùng cú pháp tcpdump (BPF), như host 10.0.0.5. ip.addr là cú pháp display filter, dùng sau khi capture.' },
      ],
    },
  ],
}

export const CYBER_SECURITY_REVIEW_VI: LessonVi = {
  title: 'Review thiết kế bảo mật',
  summary:
    'Phỏng vấn cho vị trí bảo mật và kỹ sư senior thường đưa bạn một thiết kế và hỏi “cái gì có thể hỏng?”. Học một cách trả lời lặp lại được: vẽ luồng dữ liệu, đánh dấu trust boundary, đi qua STRIDE, xếp hạng rủi ro và đề xuất cách sửa, dùng mọi thứ trong khóa học này.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Review thiết kế là gì',
        'Một buổi [[security design review|review thiết kế bảo mật]] xem xét hệ thống trên giấy, trước hoặc trong khi xây dựng, vì một lỗi tìm thấy trong thiết kế tốn ít hơn rất nhiều để sửa so với một lỗi tìm thấy trên production. Đó chính là [[threat model]] ở đầu khóa học, áp dụng vào một thiết kế thật. Threat Modeling Manifesto tóm tắt nó bằng bốn câu hỏi: Chúng ta đang làm gì? Cái gì có thể hỏng? Chúng ta sẽ làm gì với nó? Chúng ta đã làm đủ tốt chưa?',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Bước 1: vẽ ra và đánh dấu ranh giới',
        'Vẽ một [[data flow diagram]] đơn giản: người dùng, service, nơi lưu dữ liệu và các mũi tên giữa chúng. Rồi đánh dấu mọi [[trust boundary]], mỗi nơi dữ liệu đi từ phần ít đáng tin sang phần đáng tin hơn: internet tới API, API tới database, hệ thống của bạn tới bên thứ ba. Cũng ghi ra các tài sản (dữ liệu khách hàng, tiền, secret), người dùng và admin là ai, và mọi điểm vào. Phần lớn vấn đề nằm ở các ranh giới.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Một app chia sẻ file sẵn sàng để review. Mỗi mũi tên vượt qua một ranh giới (internet tới API, API tới storage, worker tới nhà cung cấp email) đều được hỏi các câu STRIDE.',
      mermaid: `flowchart TD
  A["Trình duyệt: không đáng tin"] -->|HTTPS| B["API sau một WAF"]
  B --> C["Database: người dùng, link chia sẻ"]
  B --> D["Object storage: file được tải lên"]
  B --> E["Queue và worker: quét và tạo thumbnail"]
  E --> F["Nhà cung cấp email: thông báo chia sẻ"]`,
    },
    {
      type: 'text',
      md: md(
        '## Bước 2: đi qua STRIDE ở mỗi ranh giới',
        'Với mỗi thành phần và ranh giới, hỏi sáu câu [[stride|STRIDE]] và gọi tên biện pháp từ khóa học này. **Spoofing**: mọi bên gọi có được xác thực không (session, OAuth, MFA, mutual TLS)? **Tampering**: dữ liệu có bị sửa được không (chữ ký, HMAC, parameterized query)? **Repudiation**: có chứng minh được ai đã làm gì không (audit log)? **Information disclosure**: dữ liệu có được mã hóa và quyền truy cập có được kiểm tra ở mọi đối tượng không? **Denial of service**: có rate limit và quota không? **Elevation of privilege**: quyền có được kiểm tra trên server, với quyền tối thiểu không?',
      ),
    },
    { type: 'code', caption: 'Một checklist STRIDE nhỏ dưới dạng dict: mỗi chữ cái ánh xạ tới các biện pháp bạn sẽ tìm.' },
    {
      type: 'text',
      md: md(
        '## Bước 3: xếp hạng rủi ro',
        'Một buổi review gọi mọi thứ là critical thì không giúp được ai. Cho mỗi phát hiện một điểm [[risk|rủi ro]], ví dụ khả năng xảy ra × mức ảnh hưởng, mỗi thứ từ 1 đến 3, và sửa cái cao nhất trước. Với mỗi phát hiện, ghi cách sửa, người phụ trách và ngày. Có những rủi ro bên kinh doanh sẽ chấp nhận: cũng ghi lại, kèm lý do, để quyết định đó nhìn thấy được về sau.',
      ),
    },
    { type: 'code', caption: 'Xếp hạng các phát hiện theo khả năng xảy ra × mức ảnh hưởng. sorted là ổn định (stable), nên hai phát hiện cùng điểm giữ nguyên thứ tự.' },
    {
      type: 'text',
      md: md(
        '## Bước 4: checklist để kết thúc, và cách trình bày',
        'Trước khi kết thúc, kiểm tra các mảng từ khóa học này: đăng nhập và session, kiểm tra quyền ở mọi đối tượng ([[idor|IDOR]]), đầu vào và đầu ra ([[injection]], [[xss|XSS]], [[ssrf|SSRF]] khi server tải URL), secret, mã hóa khi truyền và khi lưu, log và cảnh báo, thư viện phụ thuộc, backup và khôi phục, và lạm dụng (bot, chi phí). Trong phỏng vấn, hãy hỏi hệ thống làm gì và điều gì quan trọng nhất, vẽ nó ra, đi qua từng ranh giới, rồi đưa ra ba rủi ro hàng đầu kèm cách sửa và đánh đổi của chúng.',
      ),
    },
    {
      type: 'callout',
      md: 'Công cụ: **Microsoft Threat Modeling Tool** và **OWASP Threat Dragon** vẽ sơ đồ và gợi ý các mối đe dọa STRIDE; **pytm** viết threat model bằng code Python, nên nó nằm cạnh code của hệ thống và thay đổi cùng nó. Các phương pháp khác: **PASTA** (dựa trên rủi ro, bảy giai đoạn), **LINDDUN** (mối đe dọa về quyền riêng tư) và **attack tree**. Các công ty lớn biến review thành một bước bắt buộc, như Security Development Lifecycle của Microsoft.',
    },
    {
      type: 'callout',
      md: '“Người dùng đặt ảnh đại diện bằng cách đưa một URL, và server tải nó về. Hãy review.” Rủi ro lớn là SSRF: server có thể bị lừa tải `http://169.254.169.254/` (metadata của cloud, chứa thông tin đăng nhập) hoặc các trang admin nội bộ. Chỉ cho phép https, phân giải tên rồi chặn các dải IP riêng và nội bộ, không đi theo redirect một cách mù quáng, giới hạn kích thước và thời gian, kiểm tra file có thật là ảnh, lưu vào một bucket riêng, phục vụ từ một domain riêng, và rate limit tính năng này.',
    },
    {
      type: 'exercise',
      title: 'Biện pháp còn thiếu',
      prompt: '`components` ánh xạ tên thành phần sang set các biện pháp nó có. Trả về một dict ánh xạ mọi thành phần còn thiếu ít nhất một biện pháp trong `required` sang danh sách đã sắp xếp các biện pháp còn thiếu. Bỏ qua các thành phần đã có đủ.',
      hint: '`required - have` cho các biện pháp còn thiếu của một thành phần dưới dạng set.',
    },
    {
      type: 'exercise',
      title: 'Các rủi ro hàng đầu',
      prompt: 'Mỗi rủi ro là `(name, likelihood, impact)`. Trả về tên của `n` rủi ro có `likelihood * impact` cao nhất. Khi điểm bằng nhau, sắp xếp các tên đó theo thứ tự chữ cái.',
      hint: 'Sắp xếp với key `(-likelihood * impact, name)`, rồi cắt `[:n]`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Trong một thiết kế, bạn tìm vấn đề ở đâu trước, và vì sao?', answer: 'Ở các trust boundary, nơi dữ liệu đi từ phần ít đáng tin sang phần đáng tin hơn, vì đó là nơi phải có các bước kiểm tra như xác thực, kiểm tra đầu vào và phân quyền.' },
        { question: 'Một buổi review tìm ra 20 vấn đề. Vì sao phải xếp hạng thay vì báo tất cả là critical?', answer: 'Nhóm không sửa được mọi thứ cùng lúc. Xếp hạng theo khả năng xảy ra và mức ảnh hưởng đảm bảo các vấn đề nguy hiểm nhất được sửa trước và các rủi ro được chấp nhận là một quyết định nhìn thấy được.' },
      ],
    },
  ],
}
