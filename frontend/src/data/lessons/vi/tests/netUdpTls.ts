import type { TestVi } from '../types'

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

export const NET_UDP_TLS_TEST_VI: TestVi = {
  choice: {
    'udp-use': {
      question: 'Việc nào hợp với UDP nhất?',
      options: ['Một cuộc gọi thoại trực tiếp', 'Tải sao kê ngân hàng dạng PDF', 'Lưu một đơn hàng vào database', 'Tải file JavaScript của một trang web'],
      explain: 'Trong cuộc gọi, packet tới trễ là vô dụng: bỏ qua nó tốt hơn là chờ. Ba việc còn lại cần đủ mọi byte, đúng thứ tự.',
    },
    'dns-udp': {
      question: 'Một DNS lookup qua UDP với RTT 40 ms mất khoảng…',
      options: ['40 ms: một câu hỏi, một câu trả lời, không cần thiết lập', '80 ms', '120 ms', '0 ms'],
      explain: 'Không cần handshake, nên một câu hỏi và câu trả lời nhỏ nằm gọn trong một round trip. Qua TCP sẽ là 80 ms; qua một kết nối HTTPS mới là 120 ms.',
    },
    'quic-why': {
      question: 'Vì sao QUIC được xây trên UDP thay vì sửa TCP?',
      options: [
        'TCP nằm trong mọi hệ điều hành và rất nhiều thiết bị mạng, nên đổi nó mất nhiều năm; UDP đi qua được gần như mọi nơi, nên QUIC có thể ra mắt ngay trong app',
        'UDP mặc định đã được mã hóa',
        'TCP không dùng được trên điện thoại',
        'UDP luôn nhanh hơn TCP',
      ],
      explain: 'QUIC tự thêm việc gửi lại, thứ tự theo từng stream và TLS 1.3, ở trong app chứ không phải trong hệ điều hành.',
    },
    'tls-three': {
      question: 'TLS mang lại cho kết nối ba thứ gì?',
      options: [
        'Riêng tư (mã hóa), xác thực (server là ai) và toàn vẹn (phát hiện được thay đổi)',
        'Tốc độ, nén và cache',
        'Chỉ riêng tư',
        'Thứ tự, gửi lại và flow control',
      ],
      explain: 'Thứ tự và gửi lại là của TCP. TLS thêm ba lời hứa về bảo mật ở bên trên.',
    },
    'sym-asym': {
      question: 'Vì sao dữ liệu thật được mã hóa bằng key **symmetric**?',
      options: [
        'Mã hóa symmetric nhanh hơn rất nhiều; asymmetric key chỉ dùng để chứng minh danh tính và thống nhất key',
        'Symmetric key an toàn hơn về mọi mặt',
        'Mã hóa asymmetric không mã hóa được dữ liệu',
        'Trình duyệt không hỗ trợ asymmetric key',
      ],
      explain: 'Các phép tính public key chậm, nên TLS chỉ dùng chúng trong handshake. Sau đó AES hay ChaCha20 nhanh sẽ bảo vệ từng byte.',
    },
    'verify-false': {
      question: 'Một lập trình viên gặp lỗi certificate và thêm `verify=False`. Tác dụng thật là gì?',
      options: [
        'Xác thực bị tắt: bất kỳ ai đứng giữa cũng có thể giả làm server',
        'Không có gì quan trọng: dữ liệu vẫn an toàn',
        'Kết nối nhanh hơn mà vẫn an toàn như cũ',
        'Certificate được gia hạn',
      ],
      explain: 'Dữ liệu vẫn được mã hóa, nhưng có thể là mã hóa gửi cho kẻ tấn công. Hãy sửa vấn đề thật: chuỗi certificate, tên, hoặc ngày hết hạn.',
    },
    'udp-use-b': {
      question: 'Việc nào sau đây nên dùng TCP (không phải UDP)?',
      options: ['Tải một file lên cloud storage', 'Một trận bóng đá phát trực tiếp', 'Một game online gửi vị trí người chơi', 'Một cuộc gọi video'],
      explain: 'File phải tới đầy đủ và đúng thứ tự. Các việc còn lại thích dữ liệu mới hơn là dữ liệu đầy đủ.',
    },
    'dns-udp-b': {
      question: 'DNS over HTTPS trên một kết nối **mới** (TLS 1.3), RTT 40 ms: mất khoảng bao lâu?',
      options: ['120 ms: TCP + TLS + câu hỏi', '40 ms', '80 ms', '160 ms'],
      explain: 'Đó là lý do DNS thông thường dùng UDP, và vì sao DNS mã hóa giữ kết nối mở để dùng lại.',
    },
    'quic-why-b': {
      question: 'QUIC tránh head-of-line blocking giữa các request bằng cách nào?',
      options: [
        'Nó giữ thứ tự theo từng stream, nên một packet bị mất chỉ giữ chân stream của chính nó',
        'Nó không bao giờ mất packet',
        'Nó gửi mọi thứ hai lần',
        'Nó tắt mã hóa',
      ],
      explain: 'Với HTTP/2 trên TCP, một packet bị mất làm dừng mọi request trên kết nối. QUIC đưa việc giữ thứ tự vào từng stream.',
    },
    'tls-three-b': {
      question: 'Vì sao mã hóa mà **không** xác thực thì chưa đủ?',
      options: [
        'Kẻ đứng giữa có thể mã hóa traffic của bạn gửi tới chính hắn và đọc được tất cả',
        'Thiếu nó thì mã hóa quá chậm',
        'Trình duyệt sẽ không hiển thị trang',
        'Như vậy là đủ',
      ],
      explain: 'Bạn phải biết **ai** đang giữ đầu bên kia. Bước kiểm tra certificate cho bạn biết điều đó.',
    },
    'sym-asym-b': {
      question: '**Private key** của server được dùng vào việc gì trong TLS 1.3 handshake?',
      options: [
        'Để chứng minh nó là server thật (ký), mà không bao giờ gửi key đi',
        'Để mã hóa từng byte của trang web',
        'Nó được gửi cho trình duyệt',
        'Để nén dữ liệu',
      ],
      explain: 'Private key không bao giờ rời khỏi server. Trình duyệt kiểm tra chữ ký bằng public key nằm trong certificate.',
    },
    'verify-false-b': {
      question: 'Certificate production của bạn hết hạn lúc nửa đêm và trang web sập. Cách sửa lâu dài đúng là gì?',
      options: [
        'Gia hạn nó, rồi tự động hóa việc gia hạn (ví dụ Let’s Encrypt) và cảnh báo trước khi hết hạn',
        'Tắt kiểm tra certificate ở mọi client',
        'Chuyển sang HTTP thường',
        'Đổi địa chỉ IP của server',
      ],
      explain: 'Certificate hết hạn là nguyên nhân sự cố kinh điển. Tự động hóa và theo dõi giúp nó không lặp lại.',
    },
  },
  code: {
    'missing-packets': {
      title: 'Tìm các datagram bị mất',
      prompt: 'Một app đánh số các UDP datagram từ 1..`total`. `arrivals` liệt kê các số đã tới (thứ tự bất kỳ, có thể trùng). Trả về list **đã sắp xếp** các số không bao giờ tới: app có thể xin gửi lại những số này.',
      hint: 'Cho các số đã tới vào một set, rồi kiểm tra từng số từ 1 tới `total`.',
    },
  },
  explain: {
    'tcp-or-udp': {
      question: '“TCP or UDP?” Giải thích trade-off kèm một ví dụ thật cho mỗi bên, và nói QUIC thay đổi điều gì.',
      points: [
        'TCP: handshake, đúng thứ tự và tin cậy, có congestion control: mọi byte đều tới, có thể tới trễ',
        'UDP: không thiết lập, không thứ tự, không gửi lại: app tự quyết định xử lý việc mất dữ liệu',
        'Ví dụ TCP: API, file, kết nối database; ví dụ UDP: cuộc gọi, game, video trực tiếp, DNS',
        'Trong thời gian thực, dữ liệu tới trễ là vô dụng, nên chờ gửi lại chỉ gây hại',
        'QUIC thêm độ tin cậy, thứ tự theo từng stream và TLS 1.3 trên UDP (HTTP/3)',
      ],
      answer: 'TCP cho một dòng byte tin cậy và đúng thứ tự: handshake trước, packet bị mất được gửi lại, và congestion control điều chỉnh tốc độ. Cái giá là thêm round trip và phải chờ: một packet bị mất giữ chân dữ liệu phía sau nó. UDP không cho gì trong số đó (không thiết lập, không thứ tự, không gửi lại) nên nó lý tưởng khi dữ liệu tới trễ là vô dụng, như cuộc gọi thoại hay game, hoặc khi trao đổi rất nhỏ, như DNS. Một API, một lần tải file hay một kết nối database phải dùng TCP vì byte nào cũng quan trọng. QUIC là con đường ở giữa hiện đại: nó chạy trên UDP nhưng thêm việc gửi lại, thứ tự theo từng stream và TLS 1.3 ngay trong app, nên HTTP/3 thiết lập nhanh hơn và không bị head-of-line blocking giữa các request.',
    },
  },
  primers: {
    'udp-use': 'Hỏi: **mọi byte có phải tới đủ và đúng thứ tự** không (một file, một lần ghi database)? Hay **dữ liệu tới trễ là vô dụng** (cuộc gọi, game)? TCP hoàn hảo cho loại đầu và khổ sở với loại sau.',
    'dns-udp': 'Đếm round trip × RTT: câu hỏi và câu trả lời tốn một, và mỗi bước thiết lập trước đó (TCP handshake, TLS handshake) tốn thêm một.',
    'quic-why': 'TCP nằm sẵn trong mọi hệ điều hành và bị router, firewall soi vào, nên đổi nó mất nhiều năm. UDP đi qua gần như mọi nơi, nên một protocol **nằm trong app** trên UDP có thể ra mắt cùng bản cập nhật trình duyệt.',
    'tls-three': 'Hình dung ba kẻ tấn công trên Wi-Fi: một kẻ **đọc** dữ liệu, một kẻ **giả làm** ngân hàng, một kẻ **sửa** message của bạn. TLS có một câu trả lời cho mỗi kẻ.',
    'sym-asym': 'Mã hóa symmetric nhanh; toán public-key thì chậm. Vì vậy TLS chỉ dùng public key trong handshake, rồi dùng symmetric key nhanh cho mọi byte.',
    'verify-false': 'Lỗi certificate nghĩa là một bước kiểm tra đã hỏng: chuỗi, tên hoặc hạn dùng. `verify=False` tắt **tất cả**, nên có thể bạn đang nói chuyện với kẻ tấn công. Hãy sửa nguyên nhân.',
    'missing-packets': md(
      'Cho những gì đã tới vào một set, rồi kiểm tra từng số cần có:',
      py(
        'got = {1, 2, 4}',
        'print([n for n in range(1, 5) if n not in got])   # [3]',
      ),
    ),
    'tcp-or-udp': 'Nêu đánh đổi (tin cậy và đúng thứ tự vs không thiết lập và không chờ), mỗi bên một ví dụ thật, rồi nói QUIC thêm gì lên trên UDP.',
  },
}
