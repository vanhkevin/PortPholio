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
    'light-floor': {
      question: 'Ánh sáng trong cáp quang đi khoảng 200.000 km/s. RTT **tối thiểu** giữa hai thành phố cách nhau 10.000 km là bao nhiêu?',
      options: ['100 ms', '50 ms', '200 ms', '10 ms'],
      explain: 'Một chiều: 10.000 / 200.000 s = 50 ms. Round trip gấp đôi: 100 ms. Mạng thật còn chậm hơn (đường đi không thẳng, router thêm độ trễ). Không phần mềm nào vượt được con số này, chỉ có đưa server lại gần mới giảm được.',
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
    'flow-vs-congestion': {
      question: 'Flow control và congestion control khác nhau thế nào?',
      options: [
        'Flow control bảo vệ **bên nhận** khỏi quá nhiều dữ liệu; congestion control bảo vệ **mạng**',
        'Đó là hai tên của cùng một thứ',
        'Flow control dành cho UDP, congestion control dành cho TCP',
        'Flow control mã hóa dữ liệu; congestion control nén dữ liệu',
      ],
      explain: 'Bên nhận báo cho bên gửi biết nó còn bao nhiêu chỗ trống trong [[buffer]] (receive window). Bên gửi còn tự giới hạn bằng [[congestion window]], con số nó đoán ra từ việc mất packet. Nó gửi tối đa bằng giá trị nhỏ hơn trong hai cái.',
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
    chatty: {
      question: 'Một trang gọi 10 API **lần lượt từng cái** trên một kết nối đang mở. RTT là 80 ms, thời gian server bằng 0. Mất bao lâu, và nếu gộp thành một lời gọi thì mất bao lâu?',
      options: ['800 ms so với 80 ms', '80 ms so với 80 ms', '800 ms so với 240 ms', '2.400 ms so với 80 ms'],
      explain: 'Mỗi lời gọi phải chờ trọn một round trip rồi lời gọi sau mới bắt đầu: 10 × 80 ms. Một lời gọi trả về tất cả chỉ tốn một round trip. Đó là lý do có GraphQL, batch endpoint và các service “backend for frontend”.',
    },
    cdn: {
      question: 'Thay đổi nào giảm được **propagation** delay?',
      options: [
        'Phục vụ nội dung từ [[cdn|CDN]] hoặc một region server gần người dùng',
        'Mua thêm bandwidth',
        'Code server nhanh hơn',
        'Nén response',
      ],
      explain: '[[propagation delay|Propagation]] chỉ phụ thuộc vào khoảng cách. Cách duy nhất là rút ngắn khoảng cách. Bandwidth giúp phần transmission, code nhanh hơn giúp phần processing.',
    },
    'tls-versions': {
      question: 'TLS handshake cần bao nhiêu round trip với TLS 1.2 và với TLS 1.3 (kết nối mới)?',
      options: ['2 và 1', '1 và 1', '3 và 2', '2 và 0'],
      explain: 'TLS 1.3 gửi key share ngay trong message đầu tiên, nên tiết kiệm một round trip. (TLS 1.3 còn dùng được 0-RTT khi kết nối lại tới cùng server, kèm một số giới hạn về bảo mật.)',
    },
    'loss-detect': {
      question: 'Làm sao bên gửi TCP biết một packet đã bị mất?',
      options: [
        'Không có ACK tới kịp (timeout), hoặc nhận được nhiều ACK trùng nhau cho cùng một vị trí',
        'Router gửi một thông báo lỗi',
        'Bên nhận gửi NACK cho mọi packet',
        'Nó không bao giờ biết; app phải tự kiểm tra',
      ],
      explain: 'Bên nhận ACK byte kế tiếp mà nó chờ. Nếu thiếu một packet, các packet tới sau sẽ làm cùng một ACK được gửi lại (duplicate ACK); sau 3 lần như vậy bên gửi gửi lại ngay. Nếu không thì một timer hết giờ. Trong cả hai trường hợp, TCP cũng giảm window của nó.',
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
    'light-floor-b': {
      question: 'Hà Nội tới Singapore khoảng 2.200 km (≈ 22 ms RTT theo tốc độ ánh sáng trong cáp quang). Một người dùng đo được 180 ms. Điều gì giải thích phần lớn khoảng chênh?',
      options: [
        'Đường đi vòng, đi qua nhiều router, cộng với thời gian xếp hàng và xử lý dọc đường',
        'Ánh sáng trong cáp quang chậm hơn 200.000 km/s rất nhiều',
        'Mã hóa TLS trên mọi packet',
        'DNS lookup cho mọi packet',
      ],
      explain: 'Giới hạn tốc độ ánh sáng là mức sàn, không phải con số thường gặp. Đường đi thật dài hơn đường thẳng, và mỗi router, mỗi hàng đợi lại thêm độ trễ, nhất là trên các đường truyền đông hoặc không dây.',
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
    'flow-vs-congestion-b': {
      question: 'Window của bên nhận là 64 KB và congestion window là 20 KB. Bên gửi được có tối đa bao nhiêu dữ liệu chưa được ACK đang trên đường đi?',
      options: ['20 KB: giá trị nhỏ hơn trong hai cái', '64 KB', '84 KB', '44 KB'],
      explain: 'Bên gửi tôn trọng cả hai giới hạn: lượng bên nhận chứa được trong buffer và lượng mạng có vẻ chịu được. Giới hạn chặt hơn sẽ thắng.',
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
    'chatty-b': {
      question: 'Một trang gọi 10 API nhỏ lần lượt từng cái trên một kết nối đang mở (RTT 100 ms). Thay đổi nào giúp nhiều nhất?',
      options: [
        'Gộp chúng thành một lời gọi: 1 round trip thay vì 10',
        'Mua thêm bandwidth',
        'CPU điện thoại nhanh hơn',
        'URL ngắn hơn',
      ],
      explain: 'Mỗi lời gọi tuần tự phải trả trọn một round trip. Giảm số round trip là lợi lớn nhất với request nhỏ; bandwidth gần như không quan trọng ở đây.',
    },
    'cdn-b': {
      question: 'Một mình CDN **không** làm nhanh hơn đáng kể được thứ gì?',
      options: [
        'Một API response riêng cho từng người, phải tính trong một database ở rất xa',
        'Ảnh và file JavaScript',
        'TCP và TLS handshake (chúng kết thúc ở edge gần người dùng)',
        'Các file phổ biến mà nhiều người dùng tải',
      ],
      explain: 'CDN cache nội dung gần người dùng và kết thúc kết nối ở gần họ. Một response duy nhất, không cache được, vẫn phải đi từ origin: khi đó bạn cần một region gần hơn hoặc một replica.',
    },
    'tls-versions-b': {
      question: 'Certificate của server chứng minh điều gì trong TLS handshake?',
      options: [
        'Rằng server được phép dùng tên miền này, được ký bởi một certificate authority mà trình duyệt tin',
        'Rằng dữ liệu đã được nén',
        'Người dùng là ai',
        'Rằng mạng nhanh',
      ],
      explain: 'Chỉ mã hóa thôi thì chưa đủ: bạn còn phải biết **ai** đang ở đầu bên kia. Không kiểm tra certificate, kẻ đứng giữa (man-in-the-middle) có thể mã hóa traffic gửi tới chính hắn.',
    },
    'loss-detect-b': {
      question: 'Sau khi TCP phát hiện một packet bị mất, tốc độ gửi của nó thay đổi thế nào?',
      options: [
        'Congestion window bị giảm, rồi tăng lại từ từ',
        'Không có gì thay đổi',
        'Window gấp đôi để bù nhanh hơn',
        'Kết nối bị đóng',
      ],
      explain: 'Mất packet được hiểu là dấu hiệu của [[congestion]]. Lùi lại giúp bảo vệ mạng dùng chung; đó là lý do một đường Wi-Fi hay mất packet có cảm giác chậm hơn nhiều so với bandwidth của nó.',
    },
  },
  code: {
    'slow-start-cap': {
      title: 'Slow start có window tối đa',
      prompt: 'Trả về số round trip cần để gửi `size_kb` trên một kết nối mới. Window bắt đầu từ `initial_kb`, gấp đôi sau mỗi round trip, nhưng **không bao giờ vượt quá `max_kb`** (giới hạn của bên nhận).',
      hint: 'Lặp khi `sent < size_kb`: cộng thêm window, rồi `window = min(window * 2, max_kb)`, và đếm round trip.',
    },
    'reuse-connection': {
      title: 'Keep-alive tiết kiệm được gì',
      prompt: 'Một client gửi `n` request lần lượt từng cái (TLS 1.3, DNS đã cache, thời gian server bằng 0). Một kết nối **mới** tốn 3 RTT cho request đầu tiên của nó (TCP + TLS + request). Trên kết nối **được dùng lại**, mỗi request tiếp theo tốn 1 RTT. Trả về tổng thời gian tính bằng ms: với `reuse=True` chỉ mở một kết nối một lần; với `reuse=False` mỗi request mở một kết nối mới.',
      hint: 'Có dùng lại: 3 RTT cho request đầu + 1 RTT cho mỗi request trong n − 1 request còn lại.',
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
    'slow-for-vietnam': {
      question: 'API của bạn nhanh với người dùng ở Mỹ, nơi đặt server, nhưng chậm với người dùng ở Việt Nam. Giải thích vì sao bằng con số, và đưa ra ba cách sửa.',
      points: [
        'Khoảng cách: Việt Nam ↔ bờ tây nước Mỹ khoảng 12.000+ km, nên RTT ít nhất ~125 ms, thực tế thường 200+ ms',
        'Mỗi kết nối mới tốn vài RTT (TCP + TLS + request), và trang gọi nhiều API tuần tự tốn một RTT cho mỗi lời gọi',
        'Vấn đề không phải bandwidth, mà là số round trip × RTT',
        'Cách sửa: CDN/edge cho nội dung tĩnh và cache được; một region server ở châu Á (ví dụ Singapore)',
        'Ít round trip hơn: keep-alive / dùng lại kết nối, HTTP/2, TLS 1.3, gộp các lời gọi, cache',
      ],
      answer: 'Khác biệt nằm ở khoảng cách. Từ Việt Nam tới bờ tây nước Mỹ khoảng 12.000 km, nên chỉ riêng ánh sáng trong cáp quang đã cần khoảng 125 ms cho một round trip, còn đường đi thật thường từ 200 ms trở lên. Một người dùng ở Mỹ có thể chỉ 20 ms. Một kết nối HTTPS mới cần khoảng 3 round trip trước byte đầu tiên, nên người dùng Việt Nam mất khoảng 600 ms so với 60 ms ở Mỹ, và nếu trang còn gọi năm API lần lượt thì cộng thêm một giây nữa. Thêm bandwidth không giúp được, vì vấn đề là số round trip × RTT. Cách sửa: (1) đưa nội dung tĩnh và cache được lên CDN có edge server gần Việt Nam; (2) chạy API, hoặc ít nhất một read replica, ở một region châu Á như Singapore; (3) giảm round trip: dùng lại kết nối bằng keep-alive, dùng HTTP/2 và TLS 1.3, gộp các lời gọi API thành một, và cache response.',
    },
    'slow-start-why': {
      question: 'Giải thích TCP slow start: nó làm gì, vì sao nó tồn tại, và nó có ý nghĩa gì với một lần tải 1 MB trên kết nối mới.',
      points: [
        'Bên gửi không biết mạng chịu được bao nhiêu, nên bắt đầu nhỏ (~10 packet ≈ 14 KB)',
        'Nó gấp đôi congestion window sau mỗi round trip (tăng theo cấp số nhân) cho tới khi mất packet hoặc chạm giới hạn',
        'Khi mất packet nó giảm window: điều này bảo vệ mạng dùng chung khỏi bị sập',
        'Tải 1 MB cần khoảng 7 round trip chỉ riêng cho slow start, nên kết nối ngắn không bao giờ đạt tốc độ tối đa',
        'Đó là lý do dùng lại kết nối và trả về response ít hơn, nhỏ hơn lại quan trọng',
      ],
      answer: 'Khi một kết nối TCP bắt đầu, bên gửi không biết đường truyền chịu được bao nhiêu, và gửi quá nhiều một lúc sẽ làm đầy hàng đợi của router, gây mất packet cho tất cả mọi người. Vì vậy nó bắt đầu với một congestion window nhỏ, khoảng 10 packet hay 14 KB, và gấp đôi sau mỗi round trip mà dữ liệu được ACK. Khi một packet bị mất, nó hiểu đó là dấu hiệu congestion và giảm window. Với một lần tải 1 MB, 14 + 28 + 56 + … KB nghĩa là khoảng 7 round trip mới gửi xong dữ liệu, kể cả khi đường truyền rất nhanh: với RTT 150 ms là khoảng một giây. Kết nối ngắn không bao giờ đạt tốc độ tối đa. Đó là lý do ta dùng lại kết nối đã “ấm” bằng keep-alive và pool, và vì sao response nhỏ hơn tải nhanh hơn nhiều.',
    },
  },
  primers: {
    ttfb: md(
      'Để ước lượng khi nào byte đầu tiên tới, **đếm số round trip rồi nhân với RTT**, sau đó cộng thời gian DNS và thời gian của server.',
      '',
      'Trên một kết nối HTTPS mới, các bước là: DNS (bỏ qua nếu đã cache) → TCP handshake → TLS handshake → request. Bài học liệt kê mỗi bước tốn bao nhiêu round trip, và phiên bản TLS làm thay đổi một trong số đó.',
      '',
      'Ví dụ phép cộng: RTT 40 ms và 5 round trip → 5 × 40 = 200 ms, cộng thời gian của server.',
    ),
    'bandwidth-small': md(
      'Hai con số khác nhau quyết định tốc độ: [[bandwidth]] (số bit mỗi giây) và [[latency]] (một chuyến đi mất bao lâu). Thời gian đẩy dữ liệu lên đường truyền là **kích thước ÷ bandwidth**, và 1 byte = 8 bit:',
      '',
      py(
        'size_kbit = 50 * 8          # 50 KB',
        'mbit_per_s = 10',
        'print(size_kbit / (mbit_per_s * 1000) * 1000, "ms")  # 40.0 ms',
      ),
      '',
      'So con số đó với chi phí của các round trip. Cái nào lớn hơn sẽ quyết định thay đổi nào có ích.',
    ),
    'light-floor': md(
      'Ánh sáng trong cáp quang đi khoảng 200.000 km mỗi giây, tức là **200 km mỗi mili giây**. Một round trip đi **và về**, nên phải nhân đôi khoảng cách:',
      '',
      py(
        'km = 3_000',
        'print(2 * km / 200, "ms")   # 30.0 ms',
      ),
      '',
      'Đây là mức sàn, không phải con số thường gặp: đường đi thật dài hơn đường thẳng, và mỗi router, mỗi hàng đợi dọc đường đều thêm thời gian.',
    ),
    'three-way': md(
      'TCP đánh cho mỗi byte một **sequence number**, để bên kia xếp byte đúng thứ tự và báo cái gì còn thiếu. Mỗi bên tự chọn số bắt đầu của mình, và một số chỉ dùng an toàn sau khi bên kia đã xác nhận nó.',
      '',
      'Bên nhận xác nhận bằng một **ACK** ghi byte kế tiếp mà nó chờ, giống như nói “tôi có trang 1–40 rồi, gửi trang 41 đi”.',
      '',
      'Hãy nghĩ xem cần bao nhiêu message để số của **cả hai** bên đều được gửi đi và được xác nhận.',
    ),
    'slow-start-count': md(
      'Một kết nối TCP mới không biết mạng nhanh tới đâu, nên nó bắt đầu với một [[congestion window]] nhỏ và **gấp đôi** nó sau mỗi round trip. Để đếm số round trip cho một kích thước, cứ cộng dồn các window cho tới khi tổng đủ lớn. (Ở đây window đầu tiên là 10 KB cho dễ tính.)',
      '',
      py(
        'window, sent, trips = 10, 0, 0',
        'while sent < 60:',
        '    sent += window',
        '    window *= 2',
        '    trips += 1',
        'print(trips, sent)          # 3 70',
      ),
      '',
      '10 + 20 + 40 = 70 KB sau 3 round trip. Làm phép cộng tương tự với window đầu tiên là 14 KB.',
    ),
    hol: md(
      'TCP hứa app nhận byte **đúng thứ tự**. Hãy hình dung một hàng người ở quầy vé, người đầu tiên làm mất vé: mọi người phía sau đều phải chờ, dù vé của họ không có vấn đề gì. Đó là [[head-of-line blocking]].',
      '',
      'HTTP/2 đặt nhiều request trên một kết nối TCP, nên chúng dùng chung một hàng. [[quic|QUIC]] (HTTP/3 dùng nó) chạy trên UDP và giữ thứ tự **theo từng stream**, nên mỗi stream có hàng riêng.',
    ),
    'flow-vs-congestion': md(
      'Bên gửi TCP có hai giới hạn khác nhau:',
      '',
      '- [[flow control|Flow control]]: **bên nhận** báo nó còn bao nhiêu chỗ trống trong [[buffer]], để bên gửi không đổ dữ liệu vào nhanh hơn tốc độ app đọc ra.',
      '- [[congestion control|Congestion control]]: bên gửi đoán xem **mạng** giữa hai bên chịu được bao nhiêu, dựa vào việc mất packet.',
      '',
      'Hãy hình dung nước được rót qua một cái ống vào một cái xô: kích thước xô là một giới hạn, độ rộng ống là giới hạn kia. Bên gửi phải tôn trọng cả hai cùng lúc.',
    ),
    'keep-alive': md(
      'Mở một kết nối tốn thời gian **trước khi** dữ liệu có ích nào được gửi đi: TCP handshake, TLS handshake (với database còn có bước đăng nhập), rồi slow start bắt đầu từ một window nhỏ. Một kết nối được giữ mở thì đã “ấm”: nó đã trả hết những chi phí đó.',
      '',
      '[[keep-alive|Keep-alive]] giữ một kết nối mở giữa các request; [[connection pool]] giữ sẵn vài kết nối mở và cho mượn. Trong Python, `requests.Session()` dùng lại kết nối, còn mỗi lần gọi `requests.get()` trần lại mở một kết nối mới.',
    ),
    chatty: md(
      'Khi các lời gọi chạy **lần lượt từng cái**, mỗi lời gọi phải chờ câu trả lời của lời gọi trước, nên lời gọi nào cũng trả trọn một round trip:',
      '',
      '**tổng ≈ số lời gọi × (RTT + thời gian server)**',
      '',
      'Khi gộp việc thành **một** lời gọi, bạn chỉ trả round trip một lần. Với request nhỏ, bandwidth hầu như không quan trọng; việc chờ mới quan trọng.',
    ),
    cdn: md(
      'Latency có bốn phần, và mỗi phần có cách sửa riêng:',
      '',
      '| Phần | Đến từ | Cách sửa |',
      '| --- | --- | --- |',
      '| Propagation | khoảng cách | đưa lại gần |',
      '| Transmission | kích thước ÷ bandwidth | thêm bandwidth, dữ liệu nhỏ hơn |',
      '| Processing | router, code của bạn | code nhanh hơn, cache |',
      '| Queuing | đường truyền đông | bớt congestion |',
      '',
      '[[cdn|CDN]] giữ bản sao của file trên các server gần người dùng, và kết nối kết thúc ở server gần đó. Nó chỉ phục vụ được những gì nó được phép sao chép; một response phải tính mới cho từng người vẫn đến từ origin server.',
    ),
    'tls-versions': md(
      'TLS làm hai việc trước khi dữ liệu được gửi đi:',
      '',
      '1. Client và server **thống nhất key** để mã hóa.',
      '2. Server **chứng minh nó là ai** bằng một certificate, được ký bởi một tổ chức mà trình duyệt tin, giống như hộ chiếu được chính phủ đóng dấu.',
      '',
      'Các phiên bản TLS mới tiết kiệm thời gian bằng cách gửi nhiều thứ hơn trong message đầu tiên. Mở hình động handshake, chuyển giữa 1.2 và 1.3, và đếm số chuyến đi và về ở đó.',
    ),
    'loss-detect': md(
      'TCP không có message nào báo “packet này đã mất”. Bên gửi phải tự **nhận ra**: hoặc ACK nó chờ không bao giờ tới (một timer hết giờ), hoặc bên nhận cứ gửi **cùng một** ACK (“vẫn đang chờ byte N”) vì các packet sau đã tới mà N thì thiếu.',
      '',
      'Khi đó bên gửi gửi lại packet ([[retransmission]]) và hiểu việc mất packet là dấu hiệu của [[congestion]]: nó chậm lại, rồi tăng tốc lại một cách thận trọng.',
    ),
    'slow-start-cap': md(
      'Bắt đầu từ vòng lặp slow start trong bài học: mỗi round trip gửi một window, rồi window gấp đôi. Có **giới hạn trên** nghĩa là window tăng tới một mức rồi đứng yên ở đó. `min(a, b)` trả về giá trị nhỏ hơn, nên nó chặn trên một số chỉ trong một bước:',
      '',
      py(
        'print(min(40 * 2, 64))    # 64',
        'print(min(16 * 2, 64))    # 32',
      ),
    ),
    'reuse-connection': md(
      'Viết ra chi phí của từng request trước, rồi cộng lại. Kết nối **mới** trả tiền handshake và request; kết nối **được dùng lại** chỉ trả tiền request.',
      '',
      'Vẽ một bảng nhỏ cho n = 3 (request 1, 2 và 3) và đánh dấu request nào phải trả handshake ở mỗi chế độ. Sau đó kiểm tra trường hợp biên n = 0: không có request nghĩa là không tốn thời gian.',
    ),
    'type-url': md(
      'Trả lời câu này như một **dòng thời gian**: mỗi dòng một bước, theo thứ tự, kèm chi phí tính bằng round trip. Phần mạng có bốn bước: DNS, TCP, TLS, rồi request và response.',
      '',
      'Sau đó nói chuyện gì xảy ra khi response lớn (slow start) và khi trang cần thêm file. Chọn một con số RTT, ví dụ 50 ms, rồi cộng lại ở cuối sẽ làm câu trả lời cụ thể.',
    ),
    'slow-for-vietnam': md(
      'Dùng con số: khoảng cách → RTT tối thiểu (200 km mỗi ms trong cáp quang, đi và về), rồi **× số round trip** một trang cần. Cùng một đoạn code mà nhanh hay chậm chỉ vì người dùng ở xa tới đâu.',
      '',
      'Sau đó nhóm các cách sửa: **đưa lại gần** (CDN, một region gần người dùng) và **ít round trip hơn** (dùng lại kết nối, giao thức mới hơn, gộp lời gọi, cache). Cũng nói vì sao thêm bandwidth không giúp được.',
    ),
    'slow-start-why': md(
      'Một cấu trúc rõ ràng:',
      '',
      '1. Nó làm **gì**: bắt đầu với một window nhỏ, gấp đôi sau mỗi round trip, thu nhỏ lại sau khi mất packet.',
      '2. **Vì sao** nó tồn tại: bên gửi không nhìn thấy mạng; gửi quá nhiều một lúc làm đầy hàng đợi của router và gây mất packet cho mọi người.',
      '3. Nó **tốn gì**: đếm số round trip cho một kích thước, như đoạn code slow start trong bài học.',
      '',
      'Kết thúc bằng việc kỹ sư làm gì với nó: dùng lại kết nối đã ấm và giữ response nhỏ.',
    ),
  },
}
