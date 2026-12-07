import type { TestVi } from '../types'

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

export const NET_HTTP_DNS_TEST_VI: TestVi = {
  choice: {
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
    idempotent: {
      question: 'Sau một lần timeout, bạn không biết server đã làm xong việc chưa. Request nào an toàn để tự động gửi lại?',
      options: ['`PUT /users/7` với toàn bộ profile mới', '`POST /orders`', '`POST /payments`', '`PATCH /counter` với `{"add": 1}`'],
      explain: 'PUT thay thế resource bằng cùng một dữ liệu, nên làm hai lần cũng như một lần: [[idempotent]]. Mỗi POST có thể tạo ra một thứ mới, còn “add 1” sẽ cộng thêm lần nữa.',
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
    'ttl-b': {
      options: ['1.1.1.1 ask again', '1.1.1.1 1.1.1.1', 'ask again ask again', 'ask again 1.1.1.1'],
      explain: 'Ở thời điểm 99, câu trả lời chưa hết hạn. Ở 100, `now < expires` là False: [[ttl|TTL]] đã hết và cache phải hỏi lại.',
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
    'follow-redirects': {
      title: 'Đi theo redirect',
      prompt: '`site` ánh xạ một URL sang `(status, location)`. 301 hoặc 302 nghĩa là “đi tới `location`”; status nào khác là câu trả lời cuối cùng. Bắt đầu từ `url`, trả về `(final_url, hops)`. Nếu cần **nhiều hơn** `max_hops` lần redirect, hoặc bạn ghé một URL hai lần (vòng lặp), trả về `None`.',
      hint: 'Giữ một set các URL đã ghé và một biến đếm hop. Lặp khi status là 301/302: kiểm tra vòng lặp và giới hạn trước khi chuyển sang `location`.',
    },
  },
  explain: {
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
    ttl: md(
      'Cache giữ câu trả lời tới khi hết TTL, và chỉ khi đó mới hỏi lại:',
      py(
        'expires = 0 + 300            # stored at t=0 with TTL 300',
        'print(299 < expires, 300 < expires)   # True False',
      ),
    ),
    'status-401-403': '401 hỏi **“bạn là ai?”** (chưa đăng nhập hợp lệ). 403 nói **“tôi biết bạn là ai, nhưng không.”** Trước hết hãy xác định server có biết người dùng không.',
    'status-5xx': 'Cả hai đều tới từ một proxy đứng trước app: **502** nghĩa là app trả câu trả lời hỏng (hoặc đã crash), **504** nghĩa là **không trả lời kịp**.',
    idempotent: 'Hỏi: nếu request này chạy **hai lần**, kết quả có giống chạy một lần không? Thay cả profile: có. Cộng thêm 1 hay tạo đơn hàng: không.',
    'cache-headers': '`no-cache` = được giữ, nhưng phải **hỏi** server trước khi dùng. `no-store` = **không bao giờ giữ**. Hỏi lại bằng ETag mà không có gì thay đổi thì nhận 304 không body.',
    http2: 'HTTP/1.1: mỗi lần một request trên một kết nối. HTTP/2: nhiều request cùng lúc trên **một** kết nối TCP. HTTP/3: cùng ý đó nhưng trên QUIC, nên packet mất chỉ chặn stream của nó.',
    'follow-redirects': 'Vòng lặp: tra URL, và khi status là 301 hoặc 302 thì chuyển sang `location`. Giữ một **set các URL đã đi qua** để bắt vòng lặp, và đếm số bước so với giới hạn.',
    'safe-retry-explain': 'Bắt đầu bằng ý nghĩa thật của timeout (việc có thể đã xong), vì sao POST rủi ro, rồi cách sửa: một **idempotency key** mà server lưu cùng kết quả.',
  },
}
