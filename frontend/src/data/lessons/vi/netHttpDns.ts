import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const NET_HTTP_DNS_VI: LessonVi = {
  title: 'HTTP và DNS',
  summary:
    'Bước đầu tiên và bước cuối cùng của mọi web request: DNS đổi tên miền thành địa chỉ, còn HTTP là message bạn gửi khi kết nối đã mở. Status code, method, caching và HTTP/1.1 → 2 → 3: những phần phỏng vấn backend nào cũng hỏi.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Bài này nằm ở đâu',
        'Bạn đã biết phần giữa của câu chuyện (TCP, rồi TLS). Bài này thêm hai đầu: **DNS** tìm địa chỉ IP trước tiên, và **HTTP** là request và response đi sau cùng.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## DNS: từ tên miền tới địa chỉ',
        '[[dns|DNS]] đổi `shop.example.com` thành IP qua một chuỗi [[cache]]: trình duyệt, hệ điều hành, rồi một [[dns resolver|recursive resolver]] (của nhà mạng hoặc `1.1.1.1`). Chỉ khi resolver không có câu trả lời, nó mới hỏi server **root**, server **.com** và cuối cùng là [[authoritative name server]]. Phần lớn lần tra dừng ở một cache.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Một lần tra không có cache. Lần sau resolver trả lời từ cache cho tới khi hết TTL.',
      mermaid: `sequenceDiagram
    participant B as Trình duyệt / OS
    participant R as Recursive resolver
    participant Root as Root server
    participant T as Server .com
    participant A as Name server của example.com
    B->>R: shop.example.com?
    R->>Root: shop.example.com?
    Root-->>R: hỏi các server .com
    R->>T: shop.example.com?
    T-->>R: hỏi name server của example.com
    R->>A: shop.example.com?
    A-->>R: 203.0.113.10 (TTL 300)
    R-->>B: 203.0.113.10`,
    },
    {
      type: 'text',
      md: md(
        '## TTL: vì sao đổi DNS lại mất thời gian',
        'Mỗi câu trả lời kèm một [[ttl|TTL]] tính bằng giây, và cache dùng lại nó trong thời gian đó mà không hỏi lại. Vì vậy sau khi chuyển server, người dùng vẫn tới IP **cũ** cho tới khi bản sao của họ hết hạn. Hãy giảm TTL một ngày trước khi chuyển, rồi tăng lại sau đó.',
      ),
    },
    { type: 'code', caption: 'Một cache nhỏ có TTL: lần tra thứ hai miễn phí, lần thứ ba đã hết hạn.' },
    {
      type: 'text',
      md: md(
        '## Các record bạn sẽ gặp',
        '`A` trỏ tên miền tới địa chỉ IPv4, `AAAA` tới IPv6, `CNAME` tới **một tên khác** (bí danh), `MX` cho biết email đi đâu và `TXT` chứa bằng chứng bạn sở hữu tên miền. Câu hỏi rất nhỏ, nên DNS thường dùng **UDP** ở [[port]] 53.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## HTTP: message dạng văn bản',
        '[[http|HTTP]] là request–response. Trong HTTP/1.1 một request chỉ là văn bản: [[http method|method]], path và phiên bản, rồi các [[http header|header]], một dòng trống và body tùy chọn. Header `Host` cho phép một IP phục vụ nhiều site.',
        '',
        '```',
        'GET /search?q=shoes HTTP/1.1',
        'Host: shop.example.com',
        '```',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Status code: chữ số đầu tiên cho biết lỗi của ai',
        '**4xx**: **client** phải sửa gì đó, nên thử lại không giúp được. **5xx**: **server** hỏng, nên thử lại sau có thể được.',
        '',
        '| Code | Ý nghĩa |',
        '| --- | --- |',
        '| 401 / 403 | **bạn là ai?** (chưa đăng nhập) / **tôi biết bạn, nhưng không** |',
        '| 404 / 429 | không có thứ đó / chạm [[rate limiting|rate limit]] |',
        '| 502 / 504 | proxy nhận câu trả lời **hỏng** / **không có câu trả lời kịp** từ app |',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Method: safe và idempotent',
        'GET chỉ đọc ([[safe method|safe]]). GET, PUT và DELETE là [[idempotent]]: làm hai lần cũng như một lần. **POST thì không**, và PATCH không được đảm bảo. Điều này quan trọng vì mạng có thể hỏng **sau khi** server đã làm xong: thử lại PUT thì vô hại, thử lại POST có thể tạo hai đơn hàng.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: '“How do you make a payment API safe to retry?” Gắn cho mỗi request một **idempotency key** (một id ngẫu nhiên do client tạo). Server lưu key cùng kết quả; lần thử lại với cùng key sẽ nhận kết quả đã lưu thay vì thanh toán lần hai. API của Stripe hoạt động đúng như vậy.',
    },
    {
      type: 'text',
      md: md(
        '## HTTP là stateless',
        'Server không nhớ request trước ([[stateless]]), nên mỗi request phải mang bằng chứng bạn là ai: một [[cookie]] chứa session id, hoặc một [[auth token|access token]] trong `Authorization: Bearer …`.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Caching: đừng tải lại lần nữa',
        '`Cache-Control: max-age=60` nghĩa là “còn mới trong 60 s, cứ dùng không cần hỏi”. `no-cache` nghĩa là được lưu nhưng phải hỏi server trước khi dùng; `no-store` nghĩa là không bao giờ lưu. [[etag|ETag]] làm việc hỏi lại rẻ đi: nếu không có gì thay đổi, server trả **304 Not Modified** không kèm body.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## HTTP/1.1 → HTTP/2 → HTTP/3',
        'HTTP/1.1 gửi mỗi lần một request trên một kết nối. HTTP/2 gửi nhiều request cùng lúc trên **một** kết nối TCP ([[multiplexing]]), nhưng một packet mất sẽ chặn tất cả ([[head-of-line blocking]]). HTTP/3 chuyển sang [[quic|QUIC]] trên UDP để sửa điều đó. Method, status code và header mang nghĩa như nhau ở cả ba.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Các phần của một URL',
        '`https://shop.example.com:8443/search?q=shoes#top` = scheme, host (thứ DNS tra), port (mặc định 443), path, query, và fragment **không bao giờ được gửi** lên server.',
      ),
    },
    {
      type: 'exercise',
      title: 'Có dùng được bản cache không?',
      prompt:
        '`cache_control` là giá trị `Cache-Control` như `"public, max-age=60"`; `age` là số giây kể từ khi bạn lưu bản sao. Chỉ trả về `True` nếu bạn được dùng bản sao **mà không cần hỏi server**: có `max-age`, `age < max-age`, và không có `no-cache` hay `no-store`.',
      hint: 'Tách theo `","` và `strip()` từng phần. Ghi nhớ `max-age` bằng `part.startswith("max-age=")` và `int(part.split("=")[1])`.',
    },
    {
      type: 'exercise',
      title: 'Chính sách retry',
      prompt:
        'Trả về số lần client nên **thử lại** một request bị lỗi (0, 1, 2 hoặc 3). Luật: không bao giờ thử lại 4xx; không bao giờ thử lại method không idempotent (`POST`, `PATCH`) trừ khi `has_key` là `True` (đã gửi idempotency key); với 502, 503 và 504 thử lại 3 lần; với 5xx khác thử lại 1 lần.',
      hint: 'Kiểm tra 4xx trước, rồi tới method, rồi tới các code 5xx.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao đổi DNS có thể mất hàng giờ mới tới được mọi người?', answer: 'Resolver và trình duyệt giữ câu trả lời cũ cho tới khi hết TTL. Hãy giảm TTL trước khi chuyển.' },
        { question: 'Vì sao thử lại POST lại rủi ro?', answer: 'POST không idempotent: request đầu có thể đã thành công, nên thử lại có thể tạo đơn hàng thứ hai. Hãy dùng idempotency key.' },
      ],
    },
  ],
}
