import type { TestVi } from '../types'

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

export const NET_LATENCY_TCP_TEST_VI: TestVi = {
  choice: {
    ttfb: {
      question: 'RTT là 100 ms. Một kết nối HTTPS **mới** với TLS 1.3, DNS đã có trong cache, thời gian xử lý của server bằng 0. Khi nào byte đầu tiên của response tới?',
      options: ['300 ms', '100 ms', '200 ms', '400 ms'],
      explain: 'Ba round trip: TCP handshake (1) + TLS 1.3 handshake (1) + chính request (1) = 3 × 100 ms. Với TLS 1.2 sẽ là 400 ms.',
    },
    'bandwidth-small': {
      question: 'Một API response 20 KB, RTT 150 ms. Bạn nâng từ 50 Mbit/s lên 100 Mbit/s. Thời gian response thay đổi thế nào?',
      options: [
        'Gần như không đổi: gửi 20 KB mất ~3 ms so với ~1,6 ms, trong khi các round trip tốn hàng trăm ms',
        'Nhanh hơn khoảng 2 lần',
        'Nhanh hơn khoảng 4 lần',
        'Chậm hơn vì congestion',
      ],
      explain: '20 KB = 160 kbit. Ở 50 Mbit/s mất 3,2 ms; ở 100 Mbit/s mất 1,6 ms. Mỗi round trip tốn 150 ms. Với response nhỏ, [[latency]] quan trọng hơn [[bandwidth]] rất nhiều.',
    },
    'three-way': {
      question: 'Vì sao TCP cần **ba** message (SYN, SYN-ACK, ACK) để mở kết nối, mà không phải hai?',
      options: [
        'Cả hai bên đều phải gửi sequence number bắt đầu của mình và được xác nhận, nên chiều nào cũng được kiểm tra',
        'Message thứ ba mang HTTP request',
        'Hai message thì quá nhanh với mạng',
        'Message thứ ba là certificate của TLS',
      ],
      explain: 'SYN: “số của tôi bắt đầu từ x”. SYN-ACK: “đã nhận x; số của tôi bắt đầu từ y”. ACK: “đã nhận y”. Sau đó cả hai bên đều biết cả hai chiều đều thông. Cách này còn ngăn các packet SYN cũ, tới muộn, mở ra kết nối giả.',
    },
    'slow-start-count': {
      question: 'Slow start: window đầu tiên là 14 KB và gấp đôi sau mỗi round trip. Cần bao nhiêu round trip để gửi 100 KB trên một kết nối mới?',
      options: ['4', '3', '7', '1'],
      explain: 'Sau 1 RTT: 14 KB. Sau 2: 14 + 28 = 42 KB. Sau 3: 42 + 56 = 98 KB, vẫn chưa tới 100. Sau 4: xong. Vậy ngay cả một trang 100 KB cũng cần 4 round trip chỉ cho phần dữ liệu.',
    },
    hol: {
      question: 'Với TCP, một packet ở giữa stream bị mất. Các packet tới sau nó thì sao?',
      options: [
        'Chúng chờ trong buffer của bên nhận; app không nhận được gì cho tới khi packet bị mất được gửi lại',
        'App nhận chúng ngay, còn packet bị mất thì nhận sau',
        'Chúng bị bỏ đi và phải gửi lại toàn bộ',
        'TCP bỏ qua packet bị mất',
      ],
      explain: 'TCP hứa giao byte **đúng thứ tự**, nên dữ liệu tới sau không được giao cho app trước phần còn thiếu. Đó là [[head-of-line blocking]]. HTTP/2 chạy nhiều stream trên một kết nối TCP, nên một packet bị mất chặn tất cả: một lý do để có HTTP/3 trên QUIC.',
    },
    'keep-alive': {
      question: 'Vì sao [[keep-alive]] và [[connection pool|connection pool]] làm API nhanh hơn?',
      options: [
        'Chúng dùng lại một kết nối đang mở, nên bỏ qua được TCP và TLS handshake, và slow start chỉ bắt đầu một lần',
        'Chúng nén dữ liệu',
        'Chúng làm packet đi nhanh hơn',
        'Chúng bỏ được bước DNS',
      ],
      explain: 'Một kết nối mới tốn 2 RTT cho handshake (TCP + TLS 1.3) và bắt đầu với window nhỏ. Kết nối được dùng lại thì đã “ấm” sẵn. Mọi database driver và HTTP client đều dùng pool vì lý do này.',
    },
    'ttfb-b': {
      question: 'RTT 50 ms, một kết nối HTTPS mới với **TLS 1.2**, DNS lookup mất 30 ms và server mất 20 ms. Khi nào byte đầu tiên tới?',
      options: ['250 ms', '200 ms', '180 ms', '300 ms'],
      explain: 'DNS 30 + TCP 50 + TLS 1.2 (2 × 50) + request 50 + server 20 = 250 ms. Với TLS 1.3 sẽ là 200 ms.',
    },
    'bandwidth-small-b': {
      question: 'Thay đổi nào giúp nhiều nhất cho việc tải một video **2 GB**?',
      options: [
        'Thêm bandwidth: với lượng dữ liệu lớn, thời gian đẩy các byte đi chiếm phần lớn',
        'Bớt một round trip trong handshake',
        'Chuyển từ TLS 1.2 sang 1.3',
        'Một tên miền ngắn hơn',
      ],
      explain: 'Ở 100 Mbit/s, 2 GB mất khoảng 160 giây. Tiết kiệm 100 ms handshake chẳng thay đổi được gì. Truyền dữ liệu nhỏ thì bị giới hạn bởi latency; truyền dữ liệu lớn thì bị giới hạn bởi bandwidth.',
    },
    'three-way-b': {
      question: 'Số ACK trong một packet TCP có nghĩa là gì?',
      options: ['Byte kế tiếp mà bên nhận chờ nhận', 'Đã có bao nhiêu packet tới', 'Byte cuối cùng vừa tới', 'Một mã bảo mật ngẫu nhiên'],
      explain: 'ACK có tính cộng dồn: “tôi đã có mọi thứ trước byte N, gửi N tiếp đi”. Nhờ vậy bên gửi biết phải gửi lại cái gì.',
    },
    'slow-start-count-b': {
      question: 'Window đầu tiên là 14 KB và gấp đôi sau mỗi round trip. Tổng cộng gửi được bao nhiêu dữ liệu trong **3** round trip đầu?',
      options: ['98 KB', '42 KB', '112 KB', '56 KB'],
      explain: '14 + 28 + 56 = 98 KB. Đó là lý do một trang 100 KB cần tới round trip thứ 4 trên một kết nối mới.',
    },
    'hol-b': {
      question: 'HTTP/3 (QUIC) tránh head-of-line blocking của TCP giữa các request bằng cách nào?',
      options: [
        'Mỗi stream tự giữ thứ tự riêng trên UDP, nên một packet bị mất chỉ chặn stream của chính nó',
        'QUIC không bao giờ mất packet',
        'Nó gửi packet lớn hơn',
        'Nó tắt mã hóa',
      ],
      explain: 'Với HTTP/2 trên TCP, một packet bị mất làm đứng mọi stream trên kết nối. QUIC đưa việc giữ thứ tự vào từng stream, nên các stream khác vẫn chạy tiếp.',
    },
    'keep-alive-b': {
      question: 'App của bạn mở một kết nối database **mới** cho mỗi request, và database ở một region khác (RTT 80 ms). Cách nào giúp nhiều nhất?',
      options: [
        'Một connection pool, và chạy app cùng region với database',
        'Thêm bandwidth',
        'Dùng UDP cho các query',
        'Gửi query lớn hơn',
      ],
      explain: 'Mỗi kết nối mới phải trả TCP + TLS handshake cộng với bước xác thực: vài round trip, mỗi cái 80 ms. Pool bỏ được các handshake; đặt cùng region làm mỗi round trip chỉ còn khoảng 1 ms.',
    },
  },
  code: {
    'slow-start-cap': {
      title: 'Slow start có window tối đa',
      prompt: 'Trả về số round trip cần để gửi `size_kb` trên một kết nối mới. Window bắt đầu từ `initial_kb`, gấp đôi sau mỗi round trip, nhưng **không bao giờ vượt quá `max_kb`** (giới hạn của bên nhận).',
      hint: 'Lặp khi `sent < size_kb`: cộng thêm window, rồi `window = min(window * 2, max_kb)`, và đếm round trip.',
    },
  },
  explain: {
    'type-url': {
      question: '“Chuyện gì xảy ra khi bạn gõ `https://example.com` và nhấn Enter?” Trả lời phần mạng: liệt kê từng bước theo thứ tự và mỗi bước tốn bao nhiêu round trip.',
      points: [
        'DNS: cache của trình duyệt/OS, rồi một resolver đổi tên thành IP (0 RTT nếu đã cache, thường 1+)',
        'TCP three-way handshake: 1 RTT',
        'TLS handshake: 1 RTT với TLS 1.3 (2 với 1.2); server chứng minh nó là ai bằng certificate',
        'HTTP request và các byte response đầu tiên: 1 RTT (cộng thời gian server)',
        'Slow start: response lớn cần thêm round trip; sau đó trang tải thêm file (keep-alive/HTTP/2 dùng lại kết nối)',
      ],
      answer: 'Đầu tiên trình duyệt cần một địa chỉ IP: nó xem cache của chính nó và cache của OS, nếu không có tên đó thì hỏi một DNS resolver, có thể mất một hoặc nhiều round trip. Tiếp theo, TCP mở kết nối bằng three-way handshake SYN, SYN-ACK, ACK: một round trip. Sau đó TLS handshake thống nhất key và server đưa ra certificate để trình duyệt kiểm tra đúng là example.com: một round trip với TLS 1.3, hai với TLS 1.2. Chỉ khi đó trình duyệt mới gửi `GET /`, và các byte đầu tiên quay về sau thêm một round trip cộng thời gian của server. Vậy một trang HTTPS mới tốn khoảng 3 round trip cộng DNS trước byte đầu tiên. Vì slow start, một file HTML lớn cần thêm vài round trip, rồi trang còn xin CSS, JS và ảnh, thường trên cùng kết nối nhờ keep-alive hoặc HTTP/2.',
    },
  },
  primers: {
    ttfb: '**Đếm số round trip rồi nhân với RTT**, sau đó cộng thời gian DNS và thời gian server. Ví dụ: 5 round trip × 40 ms = 200 ms, cộng thời gian server.',
    'bandwidth-small': md(
      'Thời gian gửi là **kích thước ÷ bandwidth** (1 byte = 8 bit). So nó với chi phí round trip:',
      py(
        'size_kbit = 50 * 8          # 50 KB, sent at 10 Mbit/s',
        'print(size_kbit / 10_000 * 1000, "ms")  # 40.0 ms',
      ),
    ),
    'three-way': 'Mỗi bên chọn một **sequence number** bắt đầu, và số đó chỉ an toàn khi bên kia đã ACK. Đếm số message cần để **cả hai** số đều được gửi và xác nhận.',
    'slow-start-count': md(
      'Cộng một window cho mỗi round trip, nhân đôi mỗi lần, tới khi đủ lớn. Với window đầu 10 KB:',
      py(
        'window, sent, trips = 10, 0, 0',
        'while sent < 60:',
        '    sent += window; window *= 2; trips += 1',
        'print(trips, sent)          # 3 70',
      ),
    ),
    hol: 'TCP giao byte **đúng thứ tự**, nên một packet mất làm mọi thứ phía sau phải chờ, như hàng người đứng sau một người làm mất vé. QUIC giữ thứ tự **theo từng stream**.',
    'keep-alive': 'Kết nối mới phải trả TCP handshake, TLS handshake rồi slow start. [[keep-alive|Keep-alive]] và [[connection pool|pool]] giữ kết nối mở và “ấm”, nên chi phí đó chỉ trả một lần.',
    'slow-start-cap': md(
      'Vòng lặp giống trong bài, nhưng window dừng tăng ở một mức trần. `min` làm việc đó trong một bước:',
      py('print(min(40 * 2, 64), min(16 * 2, 64))    # 64 32'),
    ),
    'type-url': 'Trả lời theo **dòng thời gian**: DNS, TCP, TLS, request, mỗi bước kèm số round trip. Sau đó thêm slow start cho response lớn, và chọn một RTT (ví dụ 50 ms) để cộng tổng.',
  },
}
