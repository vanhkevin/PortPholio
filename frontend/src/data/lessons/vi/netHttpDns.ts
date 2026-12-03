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
        'Bạn đã biết phần giữa của câu chuyện: TCP handshake và TLS handshake. Bài này bổ sung hai đầu:',
        '',
        '1. **DNS**: trước mọi thứ, trình duyệt cần địa chỉ IP của `shop.example.com`.',
        '2. TCP handshake, rồi TLS handshake (các bài trước).',
        '3. **HTTP**: trình duyệt gửi một request message và đọc response message.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## DNS: từ tên miền tới địa chỉ',
        '[[dns|DNS]] là danh bạ điện thoại của internet. Hỏi DNS là đi qua một chuỗi [[cache]] và server; mỗi bước chỉ được thử khi bước trước không biết câu trả lời:',
        '',
        '1. cache riêng của trình duyệt;',
        '2. cache của hệ điều hành;',
        '3. một [[dns resolver|recursive resolver]]: của nhà mạng, hoặc resolver công cộng như `1.1.1.1` hay `8.8.8.8`. Nếu nó không có câu trả lời trong cache, nó sẽ hỏi:',
        '4. một server **root**: “ai biết về `.com`?”',
        '5. server **TLD** của `.com`: “ai biết về `example.com`?”',
        '6. [[authoritative name server]] của `example.com`, server đưa ra câu trả lời thật.',
        '',
        'Phần lớn các lần tra dừng ở bước 1–3 vì câu trả lời đã có trong cache. Một lần tra đầy đủ, không có cache, có thể tốn vài round trip, đó là một lý do các trang web đặt file trên ít domain.',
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
        'Mỗi câu trả lời đi kèm một [[ttl|TTL]] (time to live) tính bằng giây. Cache giữ câu trả lời trong khoảng đó và không hỏi lại. Nhờ vậy DNS nhanh, nhưng nếu bạn chuyển trang web sang server mới, người dùng vẫn tiếp tục vào **IP cũ** cho tới khi câu trả lời trong cache của họ hết hạn.',
      ),
    },
    { type: 'code', caption: 'Một cache nhỏ có TTL: lần tra thứ hai miễn phí, lần thứ ba đã hết hạn.' },
    {
      type: 'callout',
      md: 'Trước khi chuyển server, hãy giảm TTL (ví dụ từ 1 ngày xuống 60 giây) **trước một hai ngày**, để các câu trả lời cũ sống lâu hết hạn trước. Chuyển xong và chạy ổn thì tăng lại. TTL dài = ít lần tra; TTL ngắn = đổi nhanh hơn. Một [[trade-off]] kinh điển.',
    },
    {
      type: 'text',
      md: md(
        '## Các record bạn sẽ gặp',
        'Một name server lưu các [[dns record|record]]. Những loại hay gặp:',
        '',
        '| Record | Ý nghĩa | Ví dụ |',
        '| --- | --- | --- |',
        '| A | tên → địa chỉ IPv4 | `shop.example.com → 203.0.113.10` |',
        '| AAAA | tên → địa chỉ IPv6 | `→ 2001:db8::10` |',
        '| CNAME | tên → **một tên khác** (bí danh) | `www.example.com → example.com` |',
        '| MX | email được giao tới đâu | `example.com → mail.example.com` |',
        '| TXT | văn bản tự do, thường để chứng minh bạn sở hữu domain | kiểm tra domain của Google hoặc Vercel |',
        '| NS | server nào là authoritative | `example.com → ns1.provider.com` |',
        '',
        'Câu hỏi DNS rất nhỏ, nên thường đi qua **UDP** ở [[port]] 53: một [[datagram]] đi, một datagram về. Câu trả lời lớn sẽ chuyển sang TCP. DNS còn làm được load balancing đơn giản: trả về nhiều IP, hoặc IP khác nhau tùy người dùng ở đâu (một [[cdn|CDN]] hoạt động theo cách này).',
      ),
    },
    {
      type: 'text',
      md: md(
        '## HTTP: message dạng văn bản',
        '[[http|HTTP]] là protocol kiểu request–response. Ở HTTP/1.1 một message chỉ là văn bản:',
        '',
        '```',
        'GET /search?q=shoes HTTP/1.1',
        'Host: shop.example.com',
        'Accept: application/json',
        '',
        '```',
        '',
        'Dòng đầu tiên là [[http method|method]], path và phiên bản. Tiếp theo là các [[http header|header]] (`Name: value`), một dòng trống, và body (không bắt buộc). Header `Host` cho phép một server (một IP) chứa nhiều website. Response trông giống vậy, nhưng bắt đầu bằng một [[status code]]:',
      ),
    },
    { type: 'code', caption: 'Tách một response thô thành status, header và body. Tên header không phân biệt hoa thường, nên lưu ở dạng chữ thường.' },
    {
      type: 'text',
      md: md(
        '## Status code: chữ số đầu tiên cho biết lỗi của ai',
        '| Code | Ý nghĩa | Khi nào gặp |',
        '| --- | --- | --- |',
        '| 200 OK / 201 Created / 204 No Content | thành công | đọc dữ liệu, tạo dòng mới, xóa không cần body |',
        '| 301 / 302 | đã chuyển (vĩnh viễn / tạm thời), hãy tới header `Location` | `http://` → `https://` |',
        '| 304 Not Modified | bản cache của bạn vẫn dùng được | kiểm tra cache bằng ETag |',
        '| 400 Bad Request | request sai | JSON không hợp lệ, thiếu trường |',
        '| 401 Unauthorized | **bạn là ai?** chưa đăng nhập, hoặc token sai | phiên đăng nhập hết hạn |',
        '| 403 Forbidden | **tôi biết bạn, nhưng không được** | người dùng thường mở trang admin |',
        '| 404 Not Found / 409 Conflict | không tồn tại / xung đột với trạng thái hiện tại | sai id / email đã được dùng |',
        '| 429 Too Many Requests | chạm [[rate limiting|rate limit]], hãy chậm lại | gọi API liên tục trong vòng lặp |',
        '| 500 Internal Server Error | code server bị crash | một bug |',
        '| 502 Bad Gateway | proxy nhận được **câu trả lời hỏng** từ app phía sau | app bị crash hoặc đang khởi động lại |',
        '| 503 Service Unavailable | quá tải hoặc đang bảo trì | quá nhiều traffic |',
        '| 504 Gateway Timeout | proxy **không nhận được câu trả lời kịp** | một query database chậm |',
        '',
        '4xx: **client** phải sửa gì đó; thử lại cũng vô ích. 5xx: **server** bị lỗi; thử lại sau có thể được.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Method: safe và idempotent',
        '| Method | Dùng để | [[safe method|Safe]] (chỉ đọc) | [[idempotent|Idempotent]] (làm hai lần = một lần) |',
        '| --- | --- | --- | --- |',
        '| GET | đọc | có | có |',
        '| POST | tạo mới, hoặc “thực hiện hành động này” | không | **không** |',
        '| PUT | thay toàn bộ | không | có |',
        '| PATCH | sửa vài trường | không | không đảm bảo |',
        '| DELETE | xóa | không | có |',
        '',
        'Vì sao quan trọng: mạng có thể lỗi **sau khi** server đã làm xong việc nhưng **trước khi** bạn nhận được câu trả lời. Thử lại GET hay PUT thì vô hại. Thử lại POST có thể tạo hai đơn hàng hoặc trừ tiền thẻ hai lần.',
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
        'Mỗi request đứng riêng: server không nhớ request trước đó. HTTP là [[stateless]]. Để biết bạn là ai, mọi request đều mang theo bằng chứng: một [[cookie]] chứa session id (trình duyệt tự gửi), hoặc một [[auth token|access token]] trong header `Authorization: Bearer …`. Server stateless dễ scale: bất kỳ server nào sau [[load balancer]] cũng trả lời được bất kỳ request nào.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Caching: đừng tải lại lần nữa',
        '- `Cache-Control: max-age=60`: bản sao còn mới trong 60 giây; cứ dùng mà không cần hỏi.',
        '- `Cache-Control: no-cache`: bạn **được** lưu, nhưng phải hỏi server trước mỗi lần dùng.',
        '- `Cache-Control: no-store`: không bao giờ lưu (trang ngân hàng, dữ liệu riêng tư).',
        '- [[etag|ETag]] là nhãn phiên bản của response. Khi bản sao đã cũ, trình duyệt hỏi `If-None-Match: "v42"`. Nếu không có gì thay đổi, server trả **304 Not Modified** không có body: một round trip, gần như không tốn byte nào.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## HTTP/1.1 → HTTP/2 → HTTP/3',
        '| Phiên bản | Ý chính | Vấn đề còn lại |',
        '| --- | --- | --- |',
        '| HTTP/1.1 | message dạng văn bản, [[keep-alive]] dùng lại kết nối | mỗi kết nối chỉ một request một lúc, nên trình duyệt mở ~6 kết nối cho mỗi trang |',
        '| HTTP/2 | frame nhị phân, nhiều request cùng lúc trên **một** kết nối TCP ([[multiplexing]]), header được nén | một packet TCP bị mất chặn **tất cả** các stream ([[head-of-line blocking]]) |',
        '| HTTP/3 | ý tưởng của HTTP/2 chạy trên [[quic|QUIC]] qua UDP, có sẵn TLS 1.3 | một số mạng chặn UDP, nên trình duyệt vẫn giữ HTTP/2 để dự phòng |',
        '',
        'Ý nghĩa của message ở cả ba phiên bản là như nhau: cùng method, status code và header. Chỉ cách chúng di chuyển là thay đổi.',
      ),
    },
    {
      type: 'callout',
      md: 'Ở hầu hết các client, lỗi HTTP **không phải** là exception. `fetch` của JavaScript chỉ reject khi lỗi mạng; 404 hay 500 vẫn resolve bình thường, bạn phải tự kiểm tra `response.ok`. `requests` của Python cũng vậy cho tới khi bạn gọi `response.raise_for_status()`. `HttpClient` của Java và `http.Client` của Go cũng trả 4xx/5xx như response bình thường và chỉ báo lỗi khi không có response nào về. Quên kiểm tra này là bug hay gặp ở mọi ngôn ngữ.',
    },
    {
      type: 'text',
      md: md(
        '## Các phần của một URL',
        '`https://shop.example.com:8443/search?q=shoes&page=2#top` = scheme `https`, host `shop.example.com` (thứ DNS tra), port `8443` (443 là mặc định của https), path `/search`, query `q=shoes&page=2`, fragment `top` (không bao giờ gửi lên server, chỉ trình duyệt dùng).',
      ),
    },
    { type: 'code' },
    {
      type: 'exercise',
      title: 'Phân tích header của response',
      prompt:
        'Cho phần header của một response (các dòng ngăn cách bằng `"\\r\\n"`, dòng đầu là status line), trả về `(status_code, headers)`: code dạng `int`, và một dict có tên header **viết thường**. Giá trị có thể chứa chính `": "`, nên mỗi dòng chỉ tách ở lần xuất hiện đầu tiên.',
      hint: '`lines = head.split("\\r\\n")`. Code là `int(lines[0].split(" ")[1])`. Với các dòng còn lại: `name, value = line.split(": ", 1)`.',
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
        { question: '401 hay 403: cái nào nghĩa là “tôi biết bạn là ai, nhưng bạn không được làm việc này”?', answer: '403 Forbidden. 401 nghĩa là bạn chưa được xác thực (chưa đăng nhập hoặc đăng nhập sai).' },
        { question: 'Vì sao thử lại POST lại rủi ro?', answer: 'POST không idempotent: request đầu có thể đã thành công, nên thử lại có thể tạo đơn hàng thứ hai. Hãy dùng idempotency key.' },
        { question: 'HTTP/2 giải quyết vấn đề gì, và vấn đề nào còn lại cho HTTP/3?', answer: 'HTTP/2 gửi nhiều request cùng lúc trên một kết nối. Một packet TCP bị mất vẫn chặn tất cả; QUIC trong HTTP/3 sửa điều đó.' },
      ],
    },
  ],
}
