import type { TestVi } from '../types'

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

export const NET_HTTP_DNS_TEST_VI: TestVi = {
  choice: {
    'dns-chain': {
      question: 'Cả trình duyệt lẫn OS đều chưa cache IP của `shop.example.com`. Ai được hỏi tiếp theo?',
      options: [
        'Một recursive resolver (của nhà mạng, hoặc 1.1.1.1), nó hỏi root, `.com` rồi cuối cùng là name server của chính tên miền đó',
        'Hỏi thẳng web server của shop.example.com',
        'Trình duyệt hỏi thẳng root server',
        'Certificate authority',
      ],
      explain: 'Trình duyệt chỉ nói chuyện với một [[dns resolver|resolver]]. Resolver đi hết chuỗi (root, rồi TLD server, rồi [[authoritative name server]]) và cache mọi câu trả lời dọc đường.',
    },
    ttl: {
      question: 'Bạn chuyển trang web sang server mới và cập nhật A record. TTL của nó là 86.400 (một ngày). Sáu tiếng sau, một số người dùng vẫn vào server cũ. Vì sao?',
      options: [
        'Resolver của họ đã cache câu trả lời cũ và có thể giữ nó tới 24 tiếng',
        'Thay đổi DNS chỉ được gửi đi mỗi ngày một lần',
        'Trình duyệt chặn IP mới vì lý do an toàn',
        'Certificate vẫn trỏ tới server cũ',
      ],
      explain: 'Cache được phép dùng một câu trả lời cho tới khi [[ttl|TTL]] của nó hết hạn. Đó là lý do bạn hạ TTL xuống một hai ngày **trước khi** chuyển.',
    },
    records: {
      question: '`www.example.com` phải luôn trỏ tới bất cứ thứ gì `example.com` đang trỏ tới. Bạn thêm record nào cho `www`?',
      options: ['CNAME', 'MX', 'TXT', 'NS'],
      explain: 'CNAME biến một tên thành bí danh của một tên khác. A và AAAA ánh xạ sang địa chỉ, MX cho biết email đi đâu, TXT chứa văn bản (ví dụ để xác minh tên miền), NS ghi tên các authoritative server.',
    },
    'dns-transport': {
      question: 'Một câu hỏi DNS thông thường thường được gửi đi bằng cách nào?',
      options: [
        'Qua UDP, port 53: một câu hỏi nhỏ, một câu trả lời nhỏ, không handshake',
        'Qua HTTPS, port 443, luôn luôn',
        'Qua TCP với keep-alive',
        'Qua QUIC',
      ],
      explain: 'Một câu hỏi DNS nằm gọn trong một [[datagram]], còn handshake sẽ làm thời gian tăng gấp đôi. Câu trả lời lớn thì chuyển sang TCP. (“DNS over HTTPS” mới hơn có tồn tại, nhưng DNS thông thường là UDP.)',
    },
    'status-401-403': {
      question: 'Một người dùng thường đã đăng nhập mở `/admin`. Server biết họ là ai, nhưng họ không phải admin. Status nào?',
      options: ['403 Forbidden', '401 Unauthorized', '404 Not Found', '400 Bad Request'],
      explain: '401 nghĩa là “tôi không biết bạn là ai” (chưa đăng nhập hoặc token sai). 403 nghĩa là “tôi biết bạn, và câu trả lời là không”. (Một số API cố ý trả 404 để giấu việc trang đó tồn tại.)',
    },
    'status-5xx': {
      question: 'Nginx đứng trước app của bạn. Một query database chậm làm app mất 90 giây, nhưng Nginx bỏ cuộc sau 60 giây. Người dùng nhận được gì?',
      options: ['504 Gateway Timeout', '502 Bad Gateway', '500 Internal Server Error', '408 Request Timeout'],
      explain: 'Proxy **không nhận được câu trả lời kịp**: 504. Nếu app bị sập hoặc trả về thứ vô nghĩa, proxy sẽ báo 502. 500 thì do chính app trả về.',
    },
    'retry-4xx': {
      question: 'Client của bạn nhận `400 Bad Request`. Nó có nên tự động gửi lại đúng request đó không?',
      options: [
        'Không: 4xx nghĩa là chính request bị sai; gửi y nguyên sẽ lại thất bại',
        'Có, 3 lần, mỗi lần chờ một chút',
        'Có, nhưng chỉ một lần',
        'Chỉ khi method là GET',
      ],
      explain: '4xx = client phải sửa gì đó. 5xx (và 429 sau khi chờ) mới là những trường hợp thử lại sau có thể thành công.',
    },
    idempotent: {
      question: 'Sau một lần timeout, bạn không biết server đã làm xong việc chưa. Request nào an toàn để tự động gửi lại?',
      options: ['`PUT /users/7` với toàn bộ profile mới', '`POST /orders`', '`POST /payments`', '`PATCH /counter` với `{"add": 1}`'],
      explain: 'PUT thay thế resource bằng cùng một dữ liệu, nên làm hai lần cũng như một lần: [[idempotent]]. Mỗi POST có thể tạo ra một thứ mới, còn “add 1” sẽ cộng thêm lần nữa.',
    },
    'idempotency-key': {
      question: 'Làm sao để `POST /payments` an toàn khi thử lại?',
      options: [
        'Client gửi một idempotency key duy nhất; server lưu kết quả theo key đó và trả lại kết quả này cho các lần lặp',
        'Dùng PUT thay thế và không đổi gì khác',
        'Chỉ thử lại sau 10 giây',
        'Gửi request qua HTTP/2',
      ],
      explain: 'Key biến “tạo một khoản thanh toán” thành “tạo khoản thanh toán X”, việc chỉ có thể xảy ra một lần. Server phải lưu key → kết quả trước khi trả lời.',
    },
    stateless: {
      question: 'HTTP là stateless. Làm sao server biết bạn đã đăng nhập ở request tiếp theo?',
      options: [
        'Mỗi request đều mang theo bằng chứng: một cookie chứa session id, hoặc một token trong header `Authorization`',
        'Kết nối TCP nhớ bạn',
        'Server lưu địa chỉ IP của bạn',
        'Trình duyệt gửi mật khẩu của bạn mỗi lần',
      ],
      explain: 'Server không nhớ gì giữa các request, nên mỗi request tự mang [[cookie]] hoặc [[auth token|token]] của nó. Kết nối và IP thay đổi liên tục (mạng di động, load balancer).',
    },
    'cache-headers': {
      question: '`Cache-Control: no-cache` và `no-store` khác nhau thế nào?',
      options: [
        '`no-cache`: được giữ bản sao nhưng phải hỏi server trước khi dùng; `no-store`: không bao giờ giữ bản sao',
        'Hai cái giống nhau',
        '`no-cache` cấm lưu; `no-store` cho phép lưu 60 giây',
        '`no-store` chỉ dành cho ảnh',
      ],
      explain: 'Tên gọi gây nhầm lẫn vì lý do lịch sử. `no-cache` = “kiểm tra lại mỗi lần” (thường bằng [[etag|ETag]] → 304). `no-store` dành cho dữ liệu riêng tư như trang ngân hàng.',
    },
    http2: {
      question: 'Thay đổi chính của HTTP/2 so với HTTP/1.1 là gì?',
      options: [
        'Nhiều request và response đi cùng lúc trên một kết nối (multiplexing)',
        'Nó dùng UDP thay cho TCP',
        'Nó bỏ header',
        'Nó thêm status code',
      ],
      explain: 'HTTP/1.1 gửi mỗi lúc một request trên một kết nối, nên trình duyệt mở khoảng 6 kết nối. HTTP/2 chia message thành các frame và trộn chúng trên một kết nối TCP: [[multiplexing]]. Sau đó HTTP/3 chuyển sang QUIC trên UDP.',
    },
    'dns-chain-b': {
      question: 'Server nào đưa ra câu trả lời cuối cùng, chính thức cho `shop.example.com`?',
      options: ['Authoritative name server của `example.com`', 'Root server', 'TLD server của `.com`', 'Resolver của nhà mạng'],
      explain: 'Root và TLD server chỉ cho biết **hỏi ai tiếp theo**. Resolver cache câu trả lời, nhưng [[authoritative name server]] mới giữ record thật.',
    },
    'ttl-b': {
      options: ['1.1.1.1 ask again', '1.1.1.1 1.1.1.1', 'ask again ask again', 'ask again 1.1.1.1'],
      explain: 'Ở thời điểm 99, câu trả lời chưa hết hạn. Ở 100, `now < expires` là False: [[ttl|TTL]] đã hết và cache phải hỏi lại.',
    },
    'records-b': {
      question: 'Một email gửi tới `anna@example.com` được giao tới đâu?',
      options: [
        'Tới server có tên trong MX record của `example.com`',
        'Tới IP trong A record của `example.com`, luôn luôn',
        'Tới server trong CNAME record',
        'Tới server trong TXT record',
      ],
      explain: 'MX (“mail exchanger”) record cho biết server nào nhận mail cho một tên miền. Đó là lý do website và email của bạn có thể do hai công ty khác nhau lưu trữ.',
    },
    'dns-transport-b': {
      question: 'Khi nào DNS chuyển từ UDP sang TCP?',
      options: ['Khi câu trả lời quá lớn so với một UDP datagram', 'Luôn luôn với tên `.com`', 'Khi TTL bằng 0', 'Khi người dùng dùng Wi-Fi'],
      explain: 'Câu trả lời nhỏ nằm gọn trong một [[datagram]]. Nếu câu trả lời quá lớn, server đánh dấu nó bị cắt, và client hỏi lại qua TCP.',
    },
    'status-401-403-b': {
      question: 'Một request tới API riêng tư hoàn toàn không có header `Authorization`. Status nào phù hợp nhất?',
      options: ['401 Unauthorized', '403 Forbidden', '400 Bad Request', '500 Internal Server Error'],
      explain: 'Server chưa biết bạn là ai: 401 (tên gọi đã cũ, thật ra nó nghĩa là “chưa xác thực”). 403 dành cho người dùng đã biết nhưng không có quyền.',
    },
    'status-5xx-b': {
      question: 'Process của app bị sập. Nginx đứng trước nó không nhận được câu trả lời hợp lệ. Người dùng nhận được gì?',
      options: ['502 Bad Gateway', '504 Gateway Timeout', '404 Not Found', '401 Unauthorized'],
      explain: 'Proxy bị từ chối kết nối hoặc nhận câu trả lời hỏng từ app thì báo 502. 504 dành cho “không có câu trả lời kịp”.',
    },
    'retry-4xx-b': {
      options: ['retry later | fix the request | ok', 'fix the request | retry later | ok', 'retry later | retry later | ok', 'ok | fix the request | retry later'],
      explain: '503 ≥ 500 → lỗi phía server, thử lại sau. 404 là lỗi phía client. 201 là thành công.',
    },
    'idempotent-b': {
      question: 'Bạn gửi `DELETE /posts/9` hai lần. Trạng thái sau lần gọi thứ hai là gì?',
      options: [
        'Giống như sau một lần gọi: bài viết đã bị xóa (lần gọi thứ hai có thể trả 404)',
        'Hai bài viết bị xóa',
        'Bài viết quay lại',
        'Server bị sập',
      ],
      explain: '[[idempotent|Idempotent]] nói về **trạng thái**, không phải response: lần gọi đầu xóa, lần thứ hai không còn gì để xóa. Không có gì khác thay đổi.',
    },
    'idempotency-key-b': {
      question: 'Idempotency key phải được tạo ở đâu?',
      options: [
        'Ở client, một lần cho mỗi lần thanh toán, và cùng key đó được gửi trong mọi lần thử lại',
        'Ở server, một key mới cho mỗi request',
        'Từ thời gian hiện tại tính bằng giây',
        'Từ mật khẩu của người dùng',
      ],
      explain: 'Nếu mỗi lần thử lại có key mới, server không thể nhận ra đó là cùng một khoản thanh toán. Client tạo một key khi người dùng bấm “Pay” và dùng lại nó.',
    },
    'stateless-b': {
      question: 'Vì sao server stateless dễ scale?',
      options: [
        'Server nào sau load balancer cũng trả lời được request nào, nên chỉ việc thêm server',
        'Chúng không cần database',
        'Chúng dùng ít bandwidth hơn',
        'Chúng không bao giờ sập',
      ],
      explain: 'Không có trí nhớ về người dùng nằm trong một server nào, nên request không cần quay về “server của nó”. Trạng thái được chuyển sang cookie/token và các kho dùng chung như database hay Redis.',
    },
    'cache-headers-b': {
      question: 'Trình duyệt gửi `If-None-Match: "v42"` và file chưa thay đổi. Server trả lời gì?',
      options: ['304 Not Modified, không có body', '200 OK kèm toàn bộ file lần nữa', '204 No Content', '412 Precondition Failed'],
      explain: '[[etag|ETag]] `"v42"` vẫn khớp, nên server chỉ nói “bản sao của bạn vẫn ổn”. Một round trip, gần như không tốn byte nào.',
    },
    'http2-b': {
      question: 'Trên mạng di động hay mất packet, vì sao HTTP/3 có thể nhanh hơn HTTP/2?',
      options: [
        'Trong QUIC một packet bị mất chỉ làm chậm stream của chính nó; trong HTTP/2 trên TCP nó chặn mọi stream',
        'HTTP/3 nén ảnh',
        'HTTP/3 gửi ít header hơn',
        'HTTP/3 không dùng mã hóa',
      ],
      explain: 'TCP giao byte đúng thứ tự, nên một packet bị thiếu giữ chân mọi stream trên kết nối: [[head-of-line blocking]]. [[quic|QUIC]] giữ thứ tự theo từng stream.',
    },
  },
  code: {
    'query-parse': {
      title: 'Phân tích query string',
      prompt: 'Biến một query string như `"q=shoes&tag=a&tag=b"` thành một dict từ mỗi tên sang **list** các giá trị của nó, theo thứ tự: `{"q": ["shoes"], "tag": ["a", "b"]}`. Chuỗi rỗng cho ra `{}`. Một phần không có `=` (như `"debug"`) nhận giá trị `""`. Không dùng `urllib`.',
      hint: 'Tách theo `"&"`. Với mỗi phần, `name, _, value = part.partition("=")` chỉ tách ở dấu `=` đầu tiên. Dùng `setdefault(name, []).append(value)`.',
    },
    'follow-redirects': {
      title: 'Đi theo redirect',
      prompt: '`site` ánh xạ một URL sang `(status, location)`. 301 hoặc 302 nghĩa là “đi tới `location`”; status nào khác là câu trả lời cuối cùng. Bắt đầu từ `url`, trả về `(final_url, hops)`. Nếu cần **nhiều hơn** `max_hops` lần redirect, hoặc bạn ghé một URL hai lần (vòng lặp), trả về `None`.',
      hint: 'Giữ một set các URL đã ghé và một biến đếm hop. Lặp khi status là 301/302: kiểm tra vòng lặp và giới hạn trước khi chuyển sang `location`.',
    },
  },
  explain: {
    'dns-http-explain': {
      question: '“Chuyện gì xảy ra khi bạn gõ `https://shop.example.com/cart`?” Tập trung vào phần DNS và phần HTTP: các bước, cái gì được cache, và request với response trông như thế nào.',
      points: [
        'DNS: cache trình duyệt → cache OS → recursive resolver → root → .com → authoritative server; câu trả lời được cache trong thời gian TTL của nó',
        'Sau đó là TCP + TLS handshake tới IP (port 443)',
        'HTTP request: method + path + version, các header như Host, Cookie/Authorization, Accept',
        'Response: status code, header (Content-Type, Cache-Control, ETag, Set-Cookie), body',
        'Cache: bản sao còn trong max-age được dùng lại; bản đã cũ được kiểm tra bằng If-None-Match → 304',
      ],
      answer: 'Đầu tiên trình duyệt cần IP của `shop.example.com`. Nó xem cache của chính nó và cache của OS; nếu không có, một recursive resolver (của nhà mạng hoặc kiểu như 1.1.1.1) trả lời từ cache của nó hoặc đi hết chuỗi: root server chỉ tới các server `.com`, các server này chỉ tới authoritative name server của tên miền, và server đó trả về A record kèm một TTL, mọi cache sẽ giữ nó trong chừng ấy thời gian. Có IP rồi, trình duyệt mở TCP rồi TLS trên port 443. Sau đó nó gửi một HTTP request: `GET /cart HTTP/1.1` (hoặc cùng message đó dưới dạng frame HTTP/2) với các header như `Host: shop.example.com`, cookie session, và `Accept`. Vì HTTP là stateless, cookie là cách server biết phải hiển thị giỏ hàng của ai. Response bắt đầu bằng một status code như 200, rồi tới header (`Content-Type`, `Cache-Control`, có thể có `ETag`) và body HTML. Lần sau, bản sao còn trong `max-age` được dùng lại, còn bản đã cũ được kiểm tra bằng `If-None-Match`, server trả 304 không kèm body nếu không có gì thay đổi.',
    },
    'safe-retry-explain': {
      question: 'Một mobile app gọi `POST /orders` và request bị timeout. Chuyện gì có thể đã xảy ra ở server, và bạn thiết kế API thế nào để người dùng thử lại an toàn?',
      points: [
        'Timeout không có nghĩa là thất bại: đơn hàng có thể đã được tạo, chỉ có response bị mất',
        'POST không idempotent, nên thử lại một cách mù quáng có thể tạo đơn hàng thứ hai hoặc trừ tiền lần hai',
        'Client tạo một idempotency key cho mỗi lần đặt hàng và gửi nó trong mọi lần thử lại',
        'Server lưu key → kết quả (với unique constraint) và trả lại kết quả đã lưu cho các lần lặp',
        'Chỉ thử lại khi timeout, 502/503/504, kèm backoff; không bao giờ thử lại với 4xx',
      ],
      answer: 'Timeout chỉ cho tôi biết là tôi không nhận được câu trả lời. Có ba khả năng: request chưa bao giờ tới, server vẫn đang xử lý, hoặc đơn hàng đã được tạo và response bị mất trên đường về. POST không idempotent, nên nếu app chỉ đơn giản gửi lại, nó có thể tạo đơn hàng thứ hai và trừ tiền thẻ hai lần. Cách sửa là idempotency key: khi người dùng bấm “Place order”, app tạo một id ngẫu nhiên và gửi nó trong một header kèm request và kèm mọi lần thử lại của cùng đơn hàng đó. Server lưu key cùng với kết quả, được bảo vệ bằng một unique constraint trong database. Nếu một request tới với key nó đã thấy, nó trả lại kết quả đã lưu thay vì làm lại việc. Client chỉ thử lại khi timeout và khi gặp 502, 503 hoặc 504, mỗi lần chờ lâu hơn một chút, và không bao giờ thử lại 4xx, vì cùng một request sai sẽ lại thất bại.',
    },
  },
  primers: {
    'dns-chain': md(
      'Bạn cần số điện thoại của một cửa hàng nhỏ ở thị trấn khác. Bạn hỏi **tổng đài thông tin**. Họ có thể nhớ sẵn câu trả lời; nếu không, họ gọi văn phòng quốc gia, văn phòng này chỉ tới văn phòng của vùng, văn phòng vùng chỉ tới văn phòng của thị trấn, và **văn phòng đó** mới giữ danh bạ.',
      '',
      'Phân biệt hai vai trò: người **đi hỏi giúp bạn**, và người **sở hữu câu trả lời**.',
    ),
    ttl: md(
      'Mỗi câu trả lời DNS mang theo một “hạn dùng”, đó là [[ttl|TTL]]. Trước thời điểm đó, ai có câu trả lời cũng được dùng lại mà không cần hỏi.',
      '',
      py('expires_at = 50', 'print(49 < expires_at, 51 < expires_at)   # True False'),
      '',
      'Hãy nghĩ xem ai vẫn còn giữ bản sao khi bản gốc thay đổi, và họ được tin nó trong bao lâu. Trong code, kiểm tra kỹ chuyện gì xảy ra **đúng vào** thời điểm hết hạn.',
    ),
    records: md(
      'DNS giữ nhiều loại ghi chú khác nhau cho một tên:',
      '',
      '- một tên → một **địa chỉ** (A, AAAA)',
      '- một tên → **một tên khác** (bí danh đi theo tên kia)',
      '- ai nhận **mail**',
      '- **văn bản** tự do, ví dụ để chứng minh bạn sở hữu tên miền',
      '- name server nào **chịu trách nhiệm**',
      '',
      'Với mỗi câu hỏi, xác định việc nào cần làm, rồi tìm loại record cho việc đó.',
    ),
    'dns-transport': md(
      'Một câu hỏi DNS nhỏ như một tấm bưu thiếp, và câu trả lời thường cũng vậy. Nhớ lại hai cách gửi của tuần trước: một cách cần [[handshake]] trước và giữ mọi thứ đúng thứ tự; cách kia thì cứ gửi.',
      '',
      'Cách nào hợp với một tấm bưu thiếp? Và bạn làm gì khi câu trả lời **không** vừa một tấm bưu thiếp?',
    ),
    'status-401-403': md(
      'Hai lý do khác nhau để bị chặn ở cửa:',
      '',
      '1. “**Bạn là ai?**” Bạn không đưa ra gì, hoặc thẻ của bạn không hợp lệ.',
      '2. “**Tôi biết bạn là ai**, nhưng phòng này không dành cho bạn.”',
      '',
      'Mỗi trường hợp có một status code riêng. Trong từng câu hỏi, xác định xem server đã biết người đó chưa.',
    ),
    'status-5xx': md(
      'Một người phục vụ (proxy) đứng giữa bạn và nhà bếp (app). Hai chuyện có thể hỏng trong bếp:',
      '',
      '- Người phục vụ nhận về **thứ không dùng được**: bếp đóng cửa, hoặc mang ra một thứ hỏng.',
      '- Người phục vụ **chờ mãi**, và tới một lúc thì thôi không chờ nữa.',
      '',
      'Cả hai đều là lỗi phía server (5xx), nhưng có số khác nhau. Một trong hai cái tên chứa từ mang nghĩa “chờ quá lâu”.',
    ),
    'retry-4xx': md(
      'Chữ số đầu tiên cho biết **lỗi của ai**: 2 = ổn, 4 = do request, 5 = do server.',
      '',
      py('for code in (204, 418, 500):', '    print(code // 100, end=" ")', 'print()   # 2 4 5'),
      '',
      'Gửi lại y nguyên có làm kết quả khác đi không? Với một lá thư ghi sai địa chỉ, và với một cửa hàng đóng cửa một tiếng, câu trả lời khác nhau. Trong chuỗi điều kiện, điều kiện đúng đầu tiên sẽ thắng.',
    ),
    idempotent: md(
      '“Bật đèn **lên**” nói mười lần thì đèn vẫn sáng. “**Nhấn** công tắc” nói hai lần thì ra kết quả khác. Loại thứ nhất được gọi là [[idempotent]]: làm lại vẫn để lại cùng một **trạng thái**.',
      '',
      'Với mỗi request hãy hỏi: nó nói kết quả **phải là** gì, hay nó nói **thêm / tạo / đổi thêm**? Lưu ý: tính theo trạng thái, không phải câu trả lời lần hai có giống không.',
    ),
    'idempotency-key': md(
      'Bạn đặt hàng qua điện thoại và cuộc gọi bị ngắt. Bạn gọi lại: “đơn **số 4417**, bên bạn nhận được chưa?” Cửa hàng tra số đó và hoặc nói “rồi, đã xong”, hoặc nhận đơn.',
      '',
      'Để cách này chạy được, cả hai cuộc gọi phải dùng **cùng** một số. Vậy ai nên nghĩ ra số đó, và lúc nào: trước cuộc gọi đầu tiên, hay mỗi lần một số mới?',
    ),
    stateless: md(
      'Hãy tưởng tượng một quầy giao dịch mà nhân viên quên bạn sau mỗi câu nói. Muốn được nhận ra, bạn phải **đưa ra thứ gì đó mỗi lần**.',
      '',
      'Nghe thì phiền, nhưng có một cái lợi: nghĩ tới mười quầy với mười nhân viên hay quên. Lần sau bạn tới quầy nào thì có quan trọng không?',
    ),
    'cache-headers': md(
      'Bạn có bản photo một bảng giá. Có ba quy tắc khả dĩ: dùng thoải mái tới một ngày nào đó; chỉ dùng **sau khi hỏi** nó còn đúng không; **không bao giờ giữ** bản sao.',
      '',
      'Khi hỏi, bạn nói phiên bản mình đang giữ. Nếu nó vẫn là bản hiện hành, cửa hàng có phải đưa lại cho bạn cả bảng giá không?',
    ),
    http2: md(
      'Qua từng phiên bản, hãy hỏi **cái gì đang chờ cái gì**:',
      '',
      '- một con đường, mỗi lúc một xe tải',
      '- nhiều xe tải cùng lúc trên một con đường, nhưng nếu một kiện hàng bị mất, cả con đường dừng lại cho tới khi nó được gửi lại',
      '- nhiều xe tải, và một kiện hàng bị mất chỉ làm dừng **chính xe của nó**',
      '',
      'Ghép các hình ảnh này với HTTP/1.1, HTTP/2 và HTTP/3, và nhớ tới [[head-of-line blocking]].',
    ),
    'query-parse': md(
      'Cắt chuỗi theo hai bước: trước tiên thành các phần, rồi mỗi phần thành tên và giá trị. `partition` luôn cho ba mảnh, kể cả khi thiếu dấu:',
      '',
      py('print("color=red".partition("="))   # (\'color\', \'=\', \'red\')', 'print("sale".partition("="))        # (\'sale\', \'\', \'\')'),
      '',
      'Một tên có thể xuất hiện nhiều lần, nên mỗi tên cần một **list**. `setdefault` tạo list đó ở lần đầu tiên:',
      '',
      py('d = {}', 'd.setdefault("x", []).append(1)', 'd.setdefault("x", []).append(2)', 'print(d)   # {\'x\': [1, 2]}'),
      '',
      'Tự thử `"".split("&")` trước khi quyết định xử lý chuỗi rỗng thế nào.',
    ),
    'follow-redirects': md(
      'Đi như một người theo biển chỉ đường: nhìn chỗ hiện tại, và chừng nào biển còn ghi “đi tiếp tới …” thì đi tới đó. Ghi lại hai điều: đã theo **bao nhiêu** biển, và đã ghé **những chỗ nào**.',
      '',
      'Quyết định thứ tự các bước kiểm tra bằng vài trường hợp nhỏ làm tay: không có redirect nào; đúng bằng số lần cho phép; nhiều hơn cho phép một lần; hai trang trỏ qua lại nhau.',
    ),
    'dns-http-explain': md(
      'Kể như một hành trình có các trạm dừng, và ở mỗi trạm nói **ai nói chuyện với ai** và **cái gì có thể đã được cache**: tên → địa chỉ, kết nối, request, response.',
      '',
      'Mô tả một message theo các phần của nó: dòng đầu, header, body. Nhắc tới hai ba header thực sự có tác dụng, và chuyện gì xảy ra ở lần truy cập **thứ hai**.',
    ),
    'safe-retry-explain': md(
      'Timeout nghĩa là “tôi không nghe thấy câu trả lời”. Liệt kê mọi thứ có thể đã xảy ra ở phía bên kia, từ “chưa bao giờ tới” tới “đã xong hết, chỉ mất câu trả lời”.',
      '',
      'Rồi thiết kế ngược lại: server phải **nhận ra** được điều gì để một lần lặp lại là vô hại, nó phải **nhớ** điều gì, và app nên thử lại với những lỗi nào?',
    ),
  },
}
