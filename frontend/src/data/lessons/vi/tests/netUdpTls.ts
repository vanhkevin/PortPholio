import type { TestVi } from '../types'

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

export const NET_UDP_TLS_TEST_VI: TestVi = {
  choice: {
    'udp-features': {
      question: 'Điều nào đúng với UDP?',
      options: [
        'Không handshake, không thứ tự và không gửi lại: mỗi datagram đi riêng',
        'Nó gửi lại packet bị mất, giống TCP',
        'Nó luôn giao packet đúng thứ tự',
        'Nó cần 3-way handshake trước',
      ],
      explain: 'UDP gần như không thêm gì trên IP: chỉ có [[port|port]] và một checksum nhỏ. Mọi thứ khác do ứng dụng tự lo.',
    },
    'udp-use': {
      question: 'Việc nào hợp với UDP nhất?',
      options: ['Một cuộc gọi thoại trực tiếp', 'Tải sao kê ngân hàng dạng PDF', 'Lưu một đơn hàng vào database', 'Tải file JavaScript của một trang web'],
      explain: 'Trong cuộc gọi, packet tới trễ là vô dụng: bỏ qua nó tốt hơn là chờ. Ba việc còn lại cần đủ mọi byte, đúng thứ tự.',
    },
    'udp-loss': {
      question: 'Một UDP datagram bị mất trên đường đi. Ai nhận ra?',
      options: [
        'Chỉ ứng dụng, nếu nó tự kiểm tra (ví dụ bằng sequence number)',
        'Tầng UDP, và nó gửi lại',
        'Hệ điều hành bên nhận, và nó xin gửi lại',
        'Không ai có thể nhận ra',
      ],
      explain: 'UDP không có ACK. Ứng dụng nào quan tâm sẽ tự đánh số và tự quyết định làm gì: bỏ qua, xin lại, hay che chỗ thiếu.',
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
    'dh-print': {
      options: ['10 17 True', '10 17 False', '8 19 True', '3 7 True'],
      explain: '`A = 5³ mod 23 = 10`, `B = 5⁷ mod 23 = 17`. Sau đó cả hai bên tính ra cùng một key mà không bao giờ gửi a hay b đi.',
    },
    'forward-secrecy': {
      question: 'Kẻ tấn công ghi lại traffic HTTPS của bạn hôm nay và năm sau đánh cắp được private key của server. Với TLS 1.3, hắn có đọc được traffic cũ không?',
      options: [
        'Không: mỗi kết nối dùng các bí mật tạm thời mới và chúng không bao giờ được gửi đi, nên key bị đánh cắp không giúp được gì',
        'Có, private key giải mã được tất cả',
        'Chỉ message đầu tiên',
        'Có, nếu hắn biết cả tên miền',
      ],
      explain: 'Đây là [[forward secrecy]]. Private key dài hạn chỉ dùng để ký; session key đến từ key exchange với các bí mật tạm thời.',
    },
    'cert-checks': {
      question: 'Trình duyệt kiểm tra những gì trên certificate của server?',
      options: [
        'Chuỗi dẫn tới một root đáng tin, tên khớp với trang web, và chưa hết hạn',
        'Chỉ kiểm tra nó có được mã hóa không',
        'Chỉ kiểm tra ngày hết hạn',
        'Kiểm tra server có nhanh không',
      ],
      explain: 'Chỉ cần một bước kiểm tra thất bại là bạn gặp cảnh báo certificate. Đó là phần xác thực của TLS.',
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
    'what-visible': {
      question: 'Với HTTPS, người dùng chung Wi-Fi vẫn thấy được gì?',
      options: [
        'Bạn vào trang nào (DNS và trường SNI) cùng kích thước và thời điểm của traffic',
        'Toàn bộ đường dẫn URL và nội dung trang',
        'Mật khẩu của bạn',
        'Không thấy gì cả',
      ],
      explain: 'Đường dẫn, header và nội dung đều được mã hóa. Tên trang web thường thì không, và kiểu traffic có thể tiết lộ khá nhiều.',
    },
    'udp-features-b': {
      question: 'UDP header lớn bao nhiêu so với TCP header?',
      options: ['8 byte so với ít nhất 20 byte', 'Bằng nhau', '20 byte so với 8 byte', 'UDP không có header'],
      explain: 'UDP chỉ mang port, độ dài và checksum. TCP cần sequence number, ACK, window và nhiều thứ khác.',
    },
    'udp-use-b': {
      question: 'Việc nào sau đây nên dùng TCP (không phải UDP)?',
      options: ['Tải một file lên cloud storage', 'Một trận bóng đá phát trực tiếp', 'Một game online gửi vị trí người chơi', 'Một cuộc gọi video'],
      explain: 'File phải tới đầy đủ và đúng thứ tự. Các việc còn lại thích dữ liệu mới hơn là dữ liệu đầy đủ.',
    },
    'udp-loss-b': {
      question: 'Một cuộc gọi video qua UDP mất một packet. Một app thông thường sẽ làm gì?',
      options: ['Bỏ qua hoặc che phần bị thiếu rồi chạy tiếp', 'Đứng hình cho tới khi packet được gửi lại', 'Ngắt cuộc gọi', 'Nhờ TCP gửi lại'],
      explain: 'Trong thời gian thực, frame kế tiếp có ích hơn một frame cũ. Một số app còn gửi thêm một chút dữ liệu dư để dựng lại được các chỗ thiếu nhỏ.',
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
    'dh-print-b': {
      question: 'Trong Diffie–Hellman key exchange, thứ gì được gửi qua mạng?',
      options: [
        'Chỉ các giá trị công khai (A và B); các bí mật a, b và key cuối cùng thì không bao giờ',
        'Các bí mật a và b',
        'Key dùng chung cuối cùng',
        'Không gì cả',
      ],
      explain: 'Người thấy A và B không tính ra được key: toàn bộ mẹo nằm ở đó.',
    },
    'forward-secrecy-b': {
      question: 'Forward secrecy nghĩa là gì?',
      options: [
        'Traffic cũ đã bị ghi lại vẫn an toàn kể cả khi private key dài hạn của server bị đánh cắp sau này',
        'Dữ liệu được gửi nhanh hơn',
        'Certificate không bao giờ hết hạn',
        'Chỉ request đầu tiên được mã hóa',
      ],
      explain: 'TLS 1.3 luôn dùng các bí mật key exchange tạm thời, nên forward secrecy có sẵn.',
    },
    'cert-checks-b': {
      question: 'Một certificate cho `example.com` được dùng trên `api.example.com` (không có wildcard). Chuyện gì xảy ra?',
      options: [
        'Lỗi certificate: tên không khớp với trang web',
        'Vẫn chạy: cùng một công ty',
        'Chỉ chạy trên điện thoại',
        'Trình duyệt lặng lẽ hạ xuống HTTP',
      ],
      explain: 'Tên trong certificate phải khớp với host bạn truy cập (một wildcard như `*.example.com` thì sẽ bao được).',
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
    'what-visible-b': {
      question: 'Bạn vào `https://bank.com/account/123`. Người dùng chung Wi-Fi có thấy được `/account/123` không?',
      options: [
        'Không: đường dẫn nằm trong request đã mã hóa; họ thấy được `bank.com`',
        'Có, toàn bộ URL đều thấy được',
        'Chỉ phần `/account`',
        'Chỉ trên trình duyệt cũ',
      ],
      explain: 'Đường dẫn, header, cookie và body đều được mã hóa. Tên trang web lộ ra qua DNS và SNI.',
    },
  },
  code: {
    'missing-packets': {
      title: 'Tìm các datagram bị mất',
      prompt: 'Một app đánh số các UDP datagram từ 1..`total`. `arrivals` liệt kê các số đã tới (thứ tự bất kỳ, có thể trùng). Trả về list **đã sắp xếp** các số không bao giờ tới: app có thể xin gửi lại những số này.',
      hint: 'Cho các số đã tới vào một set, rồi kiểm tra từng số từ 1 tới `total`.',
    },
    'first-byte-transport': {
      title: 'Thời gian tới byte đầu tiên theo từng transport',
      prompt: 'Cho RTT, trả về số mili giây tới byte trả lời đầu tiên trên một kết nối **mới**: `"udp"` (hỏi luôn: 1 RTT), `"tcp"` (handshake + request: 2), `"tls1.3"` (TCP + TLS 1.3 + request: 3), `"tls1.2"` (TCP + 2 cho TLS 1.2 + request: 4), `"quic"` (một handshake gộp + request: 2).',
      hint: 'Một dict từ transport sang số round trip, rồi nhân lên.',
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
    'https-walkthrough': {
      question: '“HTTPS giữ mật khẩu của tôi an toàn bằng cách nào?” Đi qua một kết nối TLS từng bước.',
      points: [
        'Sau TCP, TLS handshake bắt đầu (1 RTT với TLS 1.3)',
        'Server gửi certificate; trình duyệt kiểm tra chuỗi tới một root đáng tin, tên và ngày hết hạn',
        'Hai bên làm key exchange (Diffie–Hellman với bí mật tạm thời) và có cùng một session key mà không gửi nó đi',
        'Sau đó mọi dữ liệu được mã hóa bằng mã hóa symmetric nhanh, và mọi thay đổi đều bị phát hiện',
        'Key tạm thời cho forward secrecy; tên trang web (SNI/DNS) vẫn thấy được',
      ],
      answer: 'Sau TCP handshake, trình duyệt bắt đầu TLS. Server gửi certificate của nó, và trình duyệt kiểm tra certificate đó dẫn lên một root authority mà nó tin, tên khớp với trang web và chưa hết hạn: nhờ vậy tôi biết mình đang nói chuyện với server thật chứ không phải kẻ đứng giữa. Trong cùng round trip đó, hai bên làm Diffie–Hellman key exchange với các bí mật tạm thời mới: chúng chỉ gửi đi các giá trị công khai nhưng tính ra cùng một session key. Từ đó trở đi, mọi byte, kể cả mật khẩu của tôi, được mã hóa bằng mã hóa symmetric nhanh, và mọi thay đổi trên đường đi đều bị phát hiện. Vì các bí mật là tạm thời, traffic đã bị ghi lại vẫn an toàn kể cả khi private key của server bị lộ sau này. Thứ vẫn thấy được là tôi kết nối tới trang nào, cùng kích thước và thời điểm của traffic.',
    },
  },
  primers: {
    'udp-features': md(
      'Hãy nghĩ TCP như một **cuộc gọi điện thoại**: bạn quay số trước (handshake), lời nói tới đúng thứ tự, và nếu một từ bị mất thì bên kia hỏi lại “gì cơ?”.',
      '',
      '[[udp|UDP]] giống **bưu thiếp**: bạn chỉ việc thả từng tấm vào hòm thư. Mỗi tấm tự đi một mình: nó có thể tới trễ, sai thứ tự, hoặc không tới, và bưu điện không bao giờ báo cho bạn. UDP thêm rất ít trên IP: [[port|port]], độ dài và checksum.',
      '',
      'Với mỗi tính năng trong câu hỏi, hãy hỏi: bưu thiếp có làm được điều đó không?',
    ),
    'udp-use': md(
      'Hỏi hai câu về dữ liệu:',
      '',
      '1. **Mọi byte có phải tới đủ, đúng thứ tự không?** Một file, một lệnh ghi database, một đoạn JavaScript: thiếu một byte là hỏng cả.',
      '2. **Dữ liệu tới trễ còn có ích không?** Trong cuộc gọi hay game, một âm thanh hay vị trí từ nửa giây trước chẳng còn giá trị; cái tiếp theo mới quan trọng.',
      '',
      'TCP chờ và gửi lại cho tới khi đủ mọi thứ. Hoàn hảo cho loại thứ nhất và khổ sở cho loại thứ hai.',
    ),
    'udp-loss': md(
      'TCP nhận ra việc mất packet vì bên nhận gửi ACK và bên gửi đếm chúng. UDP **không có ACK và không đánh số**: [[datagram]] mất là mất, không tầng nào theo dõi.',
      '',
      'Vậy phải có ai khác đếm. Một app quan tâm có thể đặt số riêng vào mỗi message, nhận ra chỗ hổng, và chọn cách xử lý: bỏ qua, xin lại, hoặc che đi (cuộc gọi video có thể lặp lại frame cuối).',
    ),
    'dns-udp': md(
      'Đếm **round trip**, rồi nhân với [[rtt|RTT]]:',
      '',
      '- Câu hỏi và câu trả lời luôn tốn một round trip.',
      '- Mỗi bước thiết lập trước câu hỏi tốn thêm một: TCP [[handshake]], và thêm TLS handshake ở trên (một round trip với TLS 1.3).',
      '',
      'Mỗi transport cần những bước thiết lập nào **trước khi** câu hỏi được gửi đi? Một câu hỏi DNS rất nhỏ, nên với UDP nó nằm gọn trong một message.',
    ),
    'quic-why': md(
      'Mỗi giao thức nằm ở đâu?',
      '',
      '- **TCP** được xây sẵn trong mọi hệ điều hành (Windows, Linux, điện thoại) và bị nhiều thiết bị dọc đường soi vào: router, firewall, NAT. Đổi cách TCP hoạt động nghĩa là phải cập nhật tất cả chúng: mất rất nhiều năm.',
      '- **UDP** đơn giản tới mức gần như mạng nào cũng cho đi qua, và app muốn đặt gì bên trong cũng được.',
      '',
      'Vì vậy một giao thức mới chạy **bên trong app** trên UDP có thể ra mắt cùng một bản cập nhật trình duyệt. [[quic|QUIC]] tự xây lại những gì nó cần: gửi lại, thứ tự, mã hóa. Giữ thứ tự theo từng stream còn loại bỏ [[head-of-line blocking]] giữa các request.',
    ),
    'tls-three': md(
      'Hãy tưởng tượng ba kẻ tấn công khác nhau trên Wi-Fi:',
      '',
      '1. Một kẻ **đọc** mọi thứ bạn gửi.',
      '2. Một kẻ **giả làm** ngân hàng và trả lời bạn.',
      '3. Một kẻ **sửa** message của bạn trên đường đi (“chuyển $10” → “chuyển $1,000”).',
      '',
      'Một kết nối an toàn cần một lớp bảo vệ trước mỗi kẻ. Để ý rằng giấu dữ liệu (1) không giúp được gì trước (2): nếu bạn đang nói chuyện với nhầm server, bạn đang mã hóa bí mật của mình **cho kẻ tấn công**. Thứ tự và gửi lại dữ liệu bị mất không phải là bảo mật: một tầng khác đã lo việc đó.',
    ),
    'sym-asym': md(
      'Mã hóa [[symmetric encryption|symmetric]] dùng **một key chung** ở cả hai bên. Nó rất nhanh (AES, ChaCha20), nên bảo vệ được hàng gigabyte. Vấn đề của nó: làm sao hai người lạ có cùng một key mà không ai nhìn thấy?',
      '',
      'Asymmetric key đi theo **cặp**: một public key ai cũng được xem và một private key không bao giờ rời khỏi chủ của nó. Chúng chậm hơn nhiều, nhưng làm được điều key chung không làm được: chứng minh bạn là ai (chữ ký) và giúp hai bên thống nhất một bí mật.',
      '',
      'TLS dùng mỗi loại cho việc mà nó giỏi. Loại nào nên bảo vệ từng byte của một trang web?',
    ),
    'dh-print': md(
      '`pow(g, a, p)` nghĩa là g mũ a, rồi lấy số dư khi chia cho p: giống như `g ** a % p`, nhưng nhanh kể cả với số cực lớn:',
      '',
      py(
        'print(pow(2, 5, 7), 2 ** 5 % 7)  # 4 4',
      ),
      '',
      'Ý tưởng của Diffie–Hellman giống như pha sơn: mỗi bên giữ một màu bí mật, trộn nó với một màu công khai dùng chung rồi gửi hỗn hợp đi. Sau đó mỗi bên thêm màu bí mật của mình vào hỗn hợp của **bên kia**: cả hai cùng ra một màu cuối, nhưng người đứng xem không tách màu ra được. Tính từng bước `pow`, rồi so hai giá trị cuối cùng.',
    ),
    'forward-secrecy': md(
      'Trong TLS 1.3, private key dài hạn của server chỉ dùng để **ký**: nó chứng minh server là thật. Session key đến từ một key exchange với các **bí mật tạm thời**, được tạo ra cho một kết nối rồi bỏ đi.',
      '',
      'Để trả lời những câu như thế này, hãy lần theo key: key bị đánh cắp có bao giờ được dùng để tạo session key không? Có thứ gì bị ghi lại giúp ai đó dựng lại được các bí mật tạm thời không? Tính chất đó có tên: [[forward secrecy]].',
    ),
    'cert-checks': md(
      '[[certificate]] hoạt động như một cuốn hộ chiếu. Nhân viên cửa khẩu không tin một cuốn hộ chiếu chỉ vì nó trông chính thức. Họ kiểm tra:',
      '',
      '- **Ai cấp**: một quốc gia họ tin? Với certificate, chuỗi phải dẫn lên một root [[certificate authority]] mà trình duyệt tin.',
      '- **Của ai**: tên phải là người đang đứng trước mặt. Với một trang web, tên trong certificate phải khớp với host bạn truy cập (`*.example.com` bao được một cấp subdomain).',
      '- **Còn hiệu lực không**: chưa hết hạn.',
    ),
    'verify-false': md(
      'TLS có ba lời hứa, và mỗi lời hứa dựa vào một thứ: mã hóa dựa vào session key, toàn vẹn dựa vào việc kiểm tra từng message, và **biết server là ai** dựa vào việc kiểm tra certificate.',
      '',
      'Vậy hãy hỏi: nếu tắt kiểm tra certificate, lời hứa nào mất đi? Dữ liệu có còn được mã hóa không, và nếu có thì mã hóa cho ai?',
      '',
      'Lỗi certificate luôn có một nguyên nhân thật: chuỗi không đủ, sai tên, hoặc đã hết hạn. Sửa nguyên nhân, và ngăn nó quay lại (gia hạn tự động và cảnh báo trước khi hết hạn).',
    ),
    'what-visible': md(
      'Hãy nghĩ tới một phong bì dán kín. Người đưa thư phải đọc **địa chỉ** để giao, nhưng không đọc được **lá thư** bên trong.',
      '',
      'Với HTTPS, phần “địa chỉ” là thứ mạng cần để chuyển traffic của bạn: IP của server, tên trang web bạn tra trong DNS, và tên trong trường [[sni|SNI]] của handshake. Mọi thứ bên trong HTTP message là lá thư. Ngoài ra, ai cũng thấy được phong bì **lớn cỡ nào** và được gửi **lúc nào**.',
      '',
      'Với mỗi phần của một lần truy cập (tên trang web, đường dẫn, cookie, mật khẩu), hãy quyết định: địa chỉ hay lá thư?',
    ),
    'missing-packets': md(
      'Hai công cụ làm bài này ngắn gọn. `range(1, total + 1)` cho mọi số **đáng lẽ** phải tới (số cuối của range không được tính), còn một set trả lời “số này đã tới chưa?” trong O(1) và bỏ qua số trùng:',
      '',
      py(
        'print(list(range(1, 4)))   # [1, 2, 3]',
        'got = set([2, 2, 1])',
        'print(got, 3 in got)       # {1, 2} False',
      ),
      '',
      'Đi qua các số theo thứ tự, và kết quả tự nhiên đã được sắp xếp.',
    ),
    'first-byte-transport': md(
      'Thời gian là **số round trip × RTT**, và mỗi transport cần một số round trip cố định. Một dict ánh xạ tên sang con số, nên hàm chỉ còn một lần tra và một phép nhân:',
      '',
      py(
        'price = {"tea": 2, "cake": 5}',
        'print(price["cake"] * 3)   # 15',
      ),
      '',
      'Đề bài liệt kê số round trip cho mọi transport: chép cẩn thận vào dict.',
    ),
    'tcp-or-udp': md(
      'Một câu trả lời trade-off tốt có bốn phần:',
      '',
      '1. **Mỗi bên cho gì** và tốn gì: round trip thiết lập, chờ gửi lại, hoặc không đảm bảo gì cả.',
      '2. **Câu hỏi quyết định**: mọi byte có phải tới đủ không, và dữ liệu tới trễ còn có ích không?',
      '3. **Một ví dụ thật cho mỗi bên**, kèm lý do.',
      '4. **QUIC thay đổi gì**: nó giữ gì từ mỗi bên, và HTTP/3 được lợi gì.',
    ),
    'https-walkthrough': md(
      'Kể như một câu chuyện theo trình tự thời gian, và nối mỗi bước với lời hứa mà nó mang lại:',
      '',
      '1. TCP kết nối trước.',
      '2. Server đưa ra [[certificate]]; trình duyệt kiểm tra nó → biết **ai** đang nói chuyện với bạn.',
      '3. Hai bên thống nhất một session key mà không bao giờ gửi nó đi (Diffie–Hellman) → không ai khác có key.',
      '4. Mọi byte, kể cả mật khẩu, được mã hóa bằng [[symmetric encryption]] nhanh, và mọi thay đổi đều bị phát hiện → **riêng tư** và **toàn vẹn**.',
      '',
      'Kết thúc bằng các giới hạn: cái gì vẫn an toàn về sau ([[forward secrecy]]) và cái gì vẫn thấy được trên mạng.',
    ),
  },
}
