import type { TestVi } from '../types'

export const CYBER_CIA_THREATS_TEST_VI: TestVi = {
  choice: {
    'cia-triad': {
      question: 'Kẻ tấn công đổi địa chỉ giao hàng trong đơn của người khác, nhưng không đọc gì thêm. Phần nào của bộ ba CIA bị phá?',
      options: ['Integrity', 'Confidentiality', 'Availability', 'Không phần nào, vì không có gì bị đánh cắp'],
      explain: 'Dữ liệu bị sửa khi chưa được phép: đó là phá [[integrity]].',
    },
    'cia-triad-b': {
      question: 'Một bản backup database bị để trong storage bucket công khai, và người lạ tải về. Phần nào của bộ ba CIA bị phá?',
      options: ['Confidentiality', 'Integrity', 'Availability', 'Không phần nào, dữ liệu vẫn còn đó'],
      explain: 'Những người không được phép đã đọc được dữ liệu: đó là phá [[confidentiality]].',
    },
    'threat-vulnerability': {
      question: 'Server của bạn chạy một thư viện cũ có lỗi đã được công bố. Một con bot quét khắp internet để tìm lỗi đó. Đâu là vulnerability?',
      options: ['Thư viện cũ có lỗi đã được công bố', 'Con bot quét internet', 'Chủ của server', 'Chính internet'],
      explain: '[[vulnerability|Vulnerability]] là điểm yếu. Con bot là [[threat]] có thể lợi dụng nó.',
    },
    'threat-vulnerability-b': {
      question: 'Cái nào dưới đây là threat, không phải vulnerability?',
      options: ['Một nhóm tội phạm chuyên đánh cắp số thẻ', 'Form đăng nhập không giới hạn số lần thử', 'Mật khẩu admin là “admin”', 'Một thư viện có lỗi đã được công bố'],
      explain: '[[threat|Threat]] là ai hoặc cái gì có thể gây hại. Ba cái còn lại là điểm yếu mà họ có thể lợi dụng.',
    },
    'risk-score': {
      question: 'Bạn sửa risk nào trước?',
      options: ['Dễ xảy ra và rất nguy hại: khả năng 4, thiệt hại 5', 'Rất dễ xảy ra nhưng vô hại: khả năng 5, thiệt hại 1', 'Rất hiếm và vô hại: khả năng 1, thiệt hại 1', 'Hiếm nhưng nguy hại: khả năng 1, thiệt hại 5'],
      explain: '[[risk|Risk]] là khả năng xảy ra × mức thiệt hại: 4 × 5 = 20 là điểm cao nhất.',
    },
    'risk-score-b': {
      question: 'Rủi ro A có khả năng xảy ra 2 và tác động 4. Rủi ro B có khả năng xảy ra 5 và tác động 1. Rủi ro nào lớn hơn?',
      options: ['A: 2 × 4 = 8 so với 5 × 1 = 5', 'B, vì nó xảy ra thường hơn', 'Bằng nhau', 'Không so sánh được'],
      explain: 'Rủi ro = khả năng xảy ra × tác động, nên A được 8 điểm còn B được 5.',
    },
    'attack-surface': {
      question: 'Thay đổi nào làm attack surface nhỏ lại?',
      options: ['Tắt một API endpoint cũ không ai dùng', 'Thêm một trang upload file mà chỉ người dùng đã đăng nhập mới mở được', 'Mở port của database ra internet', 'Cài thêm ba thư viện'],
      explain: 'Ít chỗ gửi dữ liệu vào hơn nghĩa là ít cửa hơn. Các thay đổi còn lại đều làm [[attack surface]] lớn thêm.',
    },
    'attack-surface-b': {
      question: 'Cái gì thuộc về attack surface của một web app?',
      options: ['Mọi form, API endpoint, chỗ upload và thư viện nhận dữ liệu từ bên ngoài', 'Chỉ trang đăng nhập, vì kẻ tấn công lúc nào cũng phải bắt đầu từ việc đăng nhập', 'Chỉ database', 'Chỉ phần code do chính đội của bạn viết, vì các thư viện vốn đã được kiểm thử rồi'],
      explain: '[[attack surface|Attack surface]] là mọi chỗ mà kẻ tấn công gửi được thứ gì đó vào.',
    },
    'defense-in-depth': {
      question: 'Vì sao vẫn kiểm tra quyền trong API khi trang web đã giấu nút admin?',
      options: ['Defense in depth: nếu một lớp hỏng hoặc bị bỏ qua, lớp sau vẫn chặn được kẻ tấn công', 'Vì trang có thể tải chậm, và bước kiểm tra ở API giúp cái nút đó hiện ra nhanh hơn một chút', 'Để code ngắn hơn', 'Không cần, khi nút đã bị giấu'],
      explain: 'Ai cũng gọi được API mà không cần qua trang web của bạn. [[defense in depth|Nhiều lớp]] nghĩa là một sai sót chưa phải là hết.',
    },
    'defense-in-depth-b': {
      question: 'Cách bố trí nào là ví dụ của defense in depth?',
      options: ['Đăng nhập, rồi kiểm tra quyền trong API, rồi dữ liệu được mã hóa trong database', 'Một mật khẩu cực mạnh mà cả đội dùng chung, và được thay mới vào cuối mỗi tháng làm việc', 'Một URL admin bí mật không ai biết', 'Một firewall mạnh, và tin hoàn toàn mọi request đi ra từ bên trong mạng văn phòng'],
      explain: '[[defense in depth|Nhiều lớp]]: khi một lớp hỏng, lớp sau vẫn bảo vệ dữ liệu. URL bí mật không phải là một lớp.',
    },
    'least-privilege': {
      question: 'Một service chỉ gửi email báo cáo hằng tuần. Nó nên có quyền gì với database?',
      options: ['Chỉ đọc các bảng mà báo cáo cần', 'Toàn quyền admin, cho chắc', 'Cùng mức quyền như app chính, để hai bên luôn đồng bộ với nhau', 'Quyền ghi vào mọi bảng, nhưng chỉ được mở mỗi tuần một lần'],
      explain: '[[least privilege|Least privilege]]: chỉ những gì công việc cần, nên service bị chiếm cũng gây được rất ít thiệt hại.',
    },
    'least-privilege-b': {
      question: 'Một role mới được tạo cho thực tập sinh. Ngày đầu tiên role này nên cho phép gì?',
      options: ['Mặc định không gì cả, rồi chỉ thêm những gì công việc cần', 'Mọi thứ, sau đó gỡ bớt cái không dùng', 'Quyền giống hệt quản lý của họ', 'Quyền admin trong tuần đầu'],
      explain: 'Mặc định từ chối, rồi chỉ thêm quyền công việc cần: [[least privilege]].',
    },
  },
  code: {},
  explain: {
    'first-security-review': {
      question: 'Một startup nhỏ nhờ bạn xem bảo mật của web app mới. Bạn có một ngày. Bạn bắt đầu từ đâu?',
      points: [
        'Tìm thứ quan trọng nhất cần bảo vệ: dữ liệu và dịch vụ nào, và mất C, I hay A thì doanh nghiệp tốn bao nhiêu',
        'Liệt kê attack surface: endpoint công khai, đăng nhập, upload, trang admin, thư viện',
        'Xếp hạng risk theo khả năng xảy ra × mức thiệt hại và sửa vài cái đầu tiên',
        'Kiểm tra least privilege: tài khoản, API key và service có nhiều quyền hơn mức cần',
        'Thêm lớp (defense in depth): kiểm tra quyền trong API, không chỉ trên trang web',
      ],
      answer: 'Tôi sẽ bắt đầu từ thứ họ phải bảo vệ: dữ liệu khách hàng, thanh toán, việc dịch vụ luôn chạy, và một vụ lộ dữ liệu, bị sửa dữ liệu hay sập dịch vụ sẽ làm họ tốn bao nhiêu. Sau đó tôi liệt kê attack surface, tức mọi endpoint công khai, đăng nhập, upload và trang admin, cùng các thư viện họ dùng, vì đó là chỗ kẻ tấn công đi vào. Với danh sách đó tôi xếp hạng risk theo khả năng xảy ra nhân mức thiệt hại, để một ngày được dành cho vài vấn đề quan trọng nhất, ví dụ một trang admin không cần đăng nhập. Tôi cũng kiểm tra least privilege: tài khoản, API key và service có nhiều quyền hơn việc của chúng cần. Cuối cùng tôi tìm các lớp còn thiếu, ví dụ việc kiểm tra quyền chỉ nằm trên trang web mà không có trong API.',
    },
  },
  primers: {},
}

export const CYBER_THREAT_MODELING_TEST_VI: TestVi = {
  choice: {
    'four-questions': {
      question: 'Lúc nào là tốt nhất để threat model một tính năng mới?',
      options: ['Khi nó còn là bản thiết kế, trước khi phần lớn code được viết', 'Sau lần bị tấn công đầu tiên, vì chỉ khi đó mới biết các mối đe dọa thật', 'Chỉ mỗi năm một lần', 'Ngay sau khi phát hành, khi người dùng thật đã cho thấy vấn đề nằm ở đâu'],
      explain: 'Đổi thiết kế thì rẻ. Đổi code trên production thì đắt. [[threat model|Threat model]] có ích nhất khi làm sớm.',
    },
    'four-questions-b': {
      question: 'Câu nào là một trong bốn câu hỏi của threat modeling?',
      options: ['Điều gì có thể sai?', 'Ngôn ngữ nào nhanh nhất?', 'Chúng ta có bao nhiêu người dùng?', 'Ai viết đoạn code này?'],
      explain: 'Bốn câu hỏi: chúng ta đang làm gì, điều gì có thể sai, chúng ta sẽ làm gì với nó, chúng ta đã làm đủ tốt chưa.',
    },
    'trust-boundary': {
      question: 'Trong data flow diagram, bạn tìm threat ở đâu trước?',
      options: ['Nơi mũi tên đi qua trust boundary, ví dụ từ internet vào API', 'Bên trong database, vì đó là nơi lưu trữ toàn bộ dữ liệu của hệ thống', 'Ở màu sắc của sơ đồ', 'Ở các mũi tên bên trong mạng công ty, vì phần internet thì không phải việc của bạn'],
      explain: 'Dữ liệu đi qua [[trust boundary]] đến từ nơi kém tin cậy hơn, nên cần được kiểm tra.',
    },
    'trust-boundary-b': {
      question: 'Luồng dữ liệu nào đi qua một trust boundary?',
      options: ['Trình duyệt của người dùng gửi form tới API của bạn', 'Một hàm gọi hàm khác trong cùng chương trình', 'API đọc file cấu hình của chính nó', 'API ghi một dòng vào log trên máy'],
      explain: 'Trình duyệt ở ngoài internet còn API ở trong công ty: dữ liệu đi từ vùng ít tin cậy sang vùng tin cậy hơn.',
    },
    'stride-s-t': {
      question: 'Kẻ tấn công đánh cắp session cookie của một người dùng và dùng app dưới tên người đó. Đó là threat nào của STRIDE?',
      options: ['Spoofing', 'Tampering', 'Repudiation', 'Denial of service'],
      explain: 'Giả làm người khác là spoofing. Nó phá authentication.',
    },
    'stride-s-t-b': {
      question: 'Người dùng sửa `price=100` thành `price=1` trong request thanh toán và chỉ trả 1. Đó là threat nào của STRIDE?',
      options: ['Tampering', 'Spoofing', 'Information disclosure', 'Elevation of privilege'],
      explain: 'Dữ liệu bị sửa trên đường tới server: tampering phá integrity. Đừng bao giờ tin giá tiền do client gửi lên.',
    },
    'stride-r-i': {
      question: 'Một trang báo lỗi hiện đầy đủ chuỗi kết nối database cho mọi người xem. Đó là threat nào của STRIDE?',
      options: ['Information disclosure', 'Elevation of privilege', 'Spoofing', 'Repudiation'],
      explain: 'Dữ liệu bí mật tới tay những người không được xem: information disclosure phá confidentiality.',
    },
    'stride-r-i-b': {
      question: 'Một người dùng xóa tài liệu chung rồi sau đó nói “không phải tôi”. Không ai chứng minh được điều ngược lại. Đó là threat nào của STRIDE?',
      options: ['Repudiation', 'Tampering', 'Denial of service', 'Spoofing'],
      explain: 'Không có log, người dùng có thể chối hành động của mình: repudiation. Một audit log sẽ sửa được.',
    },
    'stride-d-e': {
      question: 'Một người dùng thường gửi `"role": "admin"` khi cập nhật hồ sơ và trở thành admin. Đó là threat nào của STRIDE?',
      options: ['Elevation of privilege', 'Denial of service', 'Information disclosure', 'Repudiation'],
      explain: 'Người dùng có được quyền mà họ không được có: elevation of privilege phá authorization.',
    },
    'stride-d-e-b': {
      question: 'Một con bot gửi hàng nghìn file upload khổng lồ mỗi phút và trang web ngừng trả lời. Đó là threat nào của STRIDE?',
      options: ['Denial of service', 'Elevation of privilege', 'Repudiation', 'Spoofing'],
      explain: 'Người dùng thật không dùng được dịch vụ: denial of service phá availability. Giới hạn dung lượng và giới hạn số request mỗi người giúp được.',
    },
    'threat-response': {
      question: 'Nhóm của bạn quyết định bỏ nút “xuất toàn bộ người dùng” cũ vì gần như không ai dùng. Đó là cách xử lý nào?',
      options: ['Eliminate', 'Mitigate', 'Transfer', 'Accept'],
      explain: 'Bỏ tính năng gây ra threat là eliminate. Mitigate thì thêm biện pháp và vẫn giữ tính năng.',
    },
    'threat-response-b': {
      question: 'Bạn để nhà cung cấp dịch vụ thanh toán giữ số thẻ, nên server của bạn không bao giờ thấy chúng. Đó là cách xử lý nào?',
      options: ['Transfer', 'Accept', 'Eliminate', 'Mitigate'],
      explain: 'Rủi ro lưu số thẻ được chuyển cho bên có nghề xử lý việc đó: transfer.',
    },
  },
  code: {},
  explain: {
    'threat-model-reset': {
      question: 'Hãy threat model tính năng “quên mật khẩu”: người dùng nhập email, nhận một link, rồi đặt mật khẩu mới.',
      points: [
        'Vẽ ra: trình duyệt, API, database người dùng, dịch vụ gửi email, và các trust boundary giữa chúng',
        'Spoofing: ai đó đặt lại mật khẩu của người khác, nên link phải ngẫu nhiên, dùng một lần và hết hạn sớm',
        'Information disclosure: trang không được cho biết một email có tài khoản hay không',
        'Denial of service: giới hạn số email đặt lại mà một địa chỉ hoặc một IP được yêu cầu',
        'Repudiation: ghi log mọi lần đặt lại; xếp hạng các threat và nêu cách xử lý cho những cái đầu',
      ],
      answer: 'Trước tiên tôi vẽ luồng: trình duyệt gửi email tới API, API tìm người dùng trong database và nhờ dịch vụ email gửi link, sau đó trình duyệt gửi token và mật khẩu mới. Các trust boundary là mũi tên từ trình duyệt vào API và từ API ra dịch vụ email. Đi qua STRIDE, threat lớn nhất là spoofing: kẻ tấn công đặt lại mật khẩu của người khác, nên token phải dài và ngẫu nhiên, chỉ dùng một lần và hết hạn trong vài phút. Information disclosure: trang phải hiện cùng một thông báo dù email có tồn tại hay không, để kẻ tấn công không liệt kê được các tài khoản. Denial of service và spam: giới hạn số email đặt lại mà một địa chỉ hoặc một IP được yêu cầu trong một giờ. Repudiation: ghi log mọi lần đặt lại và gửi email báo cho người dùng rằng mật khẩu đã đổi. Sau đó tôi xếp hạng chúng theo khả năng xảy ra nhân mức thiệt hại và biến những cái đầu thành ticket.',
    },
  },
  primers: {},
}

export const CYBER_HASHING_TEST_VI: TestVi = {
  choice: {
    'hash-properties': {
      question: 'Bạn đổi một chữ trong file 10 MB rồi hash lại bằng SHA-256. Dấu vân tay thay đổi thế nào?',
      options: ['Khác hoàn toàn, và vẫn dài 64 ký tự hex', 'Chỉ một ký tự của nó đổi', 'Nó dài thêm một ký tự', 'Giữ nguyên, vì file gần như giống hệt'],
      explain: '[[cryptographic hash|Cryptographic hash]] cho dấu vân tay khác hẳn chỉ với một thay đổi nhỏ, và độ dài không bao giờ đổi.',
    },
    'hash-properties-b': {
      question: 'Điều nào KHÔNG phải tính chất của một cryptographic hash như SHA-256?',
      options: ['Có thể biến dấu vân tay ngược lại thành dữ liệu gốc', 'Cùng một input luôn cho cùng một dấu vân tay', 'Output luôn dài như nhau', 'Một thay đổi nhỏ cho dấu vân tay rất khác'],
      explain: '[[cryptographic hash|Hash mật mã]] chỉ đi một chiều: không lấy lại được input từ dấu vân tay.',
    },
    'hash-integrity': {
      question: 'Trang tải về ghi SHA-256 của bộ cài. Kiểm tra nó cho bạn biết điều gì?',
      options: ['Bản của bạn có giống từng byte với file mà trang mô tả không', 'Chương trình có thật sự không có lỗi và an toàn để cài lên máy của bạn hay không', 'Ai đã viết ra chương trình, vì trong hash có chứa tên của tác giả viết ra nó', 'Tải về có nhanh không'],
      explain: 'Cùng dấu vân tay nghĩa là cùng các byte: hash bảo vệ [[integrity]]. Nó không nói gì về lỗi.',
    },
    'hash-integrity-b': {
      question: 'Bạn hash file vừa tải và dấu vân tay khác với trên website. Bạn làm gì?',
      options: ['Không chạy nó; tải lại từ nguồn chính thức và kiểm tra lại', 'Cứ chạy nó: dấu vân tay khác một chút chỉ có nghĩa là đường truyền lúc tải bị chậm', 'Đổi tên file rồi chạy', 'Kiểm tra dung lượng file thay thế: nếu dung lượng đúng thì file chắc chắn cũng đúng'],
      explain: 'Dấu vân tay khác nghĩa là các byte khác: file bị hỏng hoặc bị sửa trên đường đi.',
    },
    'weak-hashes': {
      question: 'Hôm nay bạn chọn hash nào để kiểm tra file chống lại kẻ tấn công?',
      options: ['SHA-256', 'MD5', 'SHA-1', 'hash() có sẵn của Python'],
      explain: 'MD5 và SHA-1 đã có collision, còn hash() chỉ dùng cho dictionary. Hãy dùng SHA-256 hoặc SHA-3.',
    },
    'weak-hashes-b': {
      question: 'Điều gì đã xảy ra với SHA-1 năm 2017?',
      options: ['Các nhà nghiên cứu tạo ra hai file PDF khác nhau có cùng dấu vân tay SHA-1', 'Nó trở thành tiêu chuẩn mới để lưu mật khẩu, vì không ai phá được nó cả', 'Các nhà nghiên cứu tìm ra cách biến mọi dấu vân tay SHA-1 trở lại thành file gốc của nó', 'Không có gì, nó vẫn được khuyên dùng'],
      explain: 'Một collision thật (SHAttered) nghĩa là kẻ tấn công có thể tráo một file bằng file khác có cùng dấu vân tay.',
    },
    'hmac-proof': {
      question: 'Vì sao Stripe gửi HMAC của mỗi webhook thay vì chỉ SHA-256 của body?',
      options: ['Chỉ ai biết secret dùng chung mới tạo ra được nó', 'HMAC ngắn hơn', 'SHA-256 không dùng được với JSON', 'HMAC còn mã hóa cả phần body, nên không ai khác đọc được nó nữa'],
      explain: 'Kẻ tấn công sửa body thì tính được SHA-256 mới, nhưng không tạo được [[hmac|HMAC]] mới nếu không có secret.',
    },
    'hmac-proof-b': {
      question: 'HMAC cần thứ gì mà hash thường không cần?',
      options: ['Một khóa bí mật chung giữa bên gửi và bên nhận', 'Một public key', 'Một chứng chỉ', 'Kết nối internet'],
      explain: 'Khóa bí mật là thứ khiến người ngoài không thể giả mạo [[hmac|HMAC]].',
    },
    'constant-time': {
      question: 'Vì sao so chữ ký webhook bằng hmac.compare_digest mà không dùng ==?',
      options: ['Thời gian chạy của == có thể làm lộ dần chữ ký', '== không dùng được với chuỗi', 'compare_digest còn kiểm tra cả timestamp, nên các webhook cũ đều bị từ chối', '== chỉ so sánh vài ký tự đầu tiên của hai chuỗi dài với nhau'],
      explain: 'compare_digest mất cùng một khoảng thời gian dù khớp bao nhiêu ký tự, nên thời gian phản hồi không để lộ gì.',
    },
    'constant-time-b': {
      options: ['False', 'True', 'sha256=abc', 'None'],
      explain: 'Ký tự cuối khác nhau ("c" và "d"), nên hai chữ ký không bằng nhau.',
    },
    'webhook-check': {
      question: 'Server của bạn nhận một webhook có chữ ký không khớp. Nó nên làm gì?',
      options: ['Từ chối và không làm gì với body', 'Vẫn xử lý nhưng ghi cảnh báo vào log', 'Xử lý nếu JSON trông hợp lệ', 'Nhờ bên gửi gửi lại với secret mới'],
      explain: 'Chữ ký sai nghĩa là request không đến từ nhà cung cấp, hoặc đã bị sửa. Không bao giờ làm theo nó.',
    },
    'webhook-check-b': {
      question: 'Khi kiểm tra HMAC của webhook, bạn hash body nào?',
      options: ['Các byte gốc đúng như lúc nhận', 'JSON sau khi parse và định dạng lại', 'Chỉ các trường bạn cần', 'Body đã bỏ hết dấu cách'],
      explain: 'Parse rồi định dạng lại có thể đổi dấu cách hoặc thứ tự key, và khi đó HMAC không bao giờ khớp.',
    },
  },
  code: {},
  explain: {
    'webhook-design': {
      question: 'Bạn làm endpoint nhận webhook thanh toán từ một nhà cung cấp. Làm sao bảo đảm không ai giả được sự kiện “thanh toán thành công”?',
      points: [
        'Chia sẻ một secret với nhà cung cấp và không để nó trong code (biến môi trường hoặc kho secret)',
        'Tính HMAC-SHA256 của body gốc bằng secret đó',
        'So với header chữ ký bằng phép so sánh thời gian không đổi',
        'Từ chối request có chữ ký sai hoặc timestamp cũ, để không ai gửi lại được request đã ghi lại',
        'Giải thích vì sao hash thường không đủ: ai cũng tính được',
      ],
      answer: 'Tôi và nhà cung cấp dùng chung một secret, tôi giữ nó trong biến môi trường hoặc kho secret, không bao giờ để trong code. Với mỗi request, tôi tính HMAC-SHA256 của body gốc, đúng như lúc nhận, bằng secret đó, rồi so với header chữ ký bằng phép so sánh thời gian không đổi như hmac.compare_digest, để thời gian phản hồi không làm lộ gì. Nếu không khớp, tôi từ chối request và bỏ qua body. Tôi cũng kiểm tra timestamp mà nhà cung cấp ký kèm và từ chối request cũ, để kẻ tấn công không ghi lại một sự kiện thật rồi gửi lại. Chỉ SHA-256 thì không giúp được, vì ai sửa body cũng tính được cái mới; chỉ có secret mới làm chữ ký khó giả.',
    },
  },
  primers: {},
}

export const CYBER_ENCRYPTION_TEST_VI: TestVi = {
  choice: {
    'sym-asym': {
      question: 'Khác biệt chính giữa mã hóa đối xứng và bất đối xứng là gì?',
      options: ['Symmetric dùng một khóa chung; asymmetric dùng một cặp khóa', 'Đối xứng cho chữ, bất đối xứng cho ảnh', 'Symmetric dùng một public key; asymmetric dùng một khóa duy nhất mà hai bên cùng giữ', 'Đối xứng không cần khóa'],
      explain: '[[symmetric encryption|Đối xứng]]: một khóa cho cả hai việc. [[asymmetric encryption|Bất đối xứng]]: một cặp khóa.',
    },
    'sym-asym-b': {
      question: 'Câu nào về mã hóa bất đối xứng là đúng?',
      options: ['Ai cũng khóa được tin nhắn bằng public key, nhưng chỉ private key mở được', 'Private key phải được gửi cho mọi người muốn khóa một tin nhắn hoặc đọc nó về sau', 'Nó dùng một khóa cho cả khóa lẫn mở', 'Nó nhanh hơn mã hóa đối xứng'],
      explain: 'Đó là lý do nó dùng được giữa những người lạ: công bố [[public key]] là an toàn.',
    },
    'hybrid': {
      question: 'Vì sao TLS không mã hóa toàn bộ dữ liệu bằng khóa bất đối xứng?',
      options: ['Mã hóa asymmetric quá chậm để dùng cho toàn bộ dữ liệu', 'Khóa asymmetric không đủ an toàn để dùng cho mật khẩu và số thẻ ngân hàng', 'Trình duyệt không hỗ trợ khóa bất đối xứng', 'Có, nó mã hóa mọi byte như vậy'],
      explain: 'Hệ thống thật dùng cả hai: bất đối xứng để lập bí mật, đối xứng để có tốc độ.',
    },
    'hybrid-b': {
      question: 'Bạn gửi một file lớn cho người mà bạn có public key của họ. Công cụ thực tế làm gì?',
      options: ['Mã hóa file bằng một key đối xứng ngẫu nhiên, rồi mã hóa key đó bằng public key của họ', 'Mã hóa cả file bằng public key của họ, từng khối nhỏ một, rồi gửi tất cả các khối đó đi cho họ', 'Gửi file dạng chữ thường, chỉ mã hóa tên file', 'Mã hóa file bằng public key của chính bạn, rồi gửi cho họ private key của bạn trong một email khác'],
      explain: 'Mã hóa lai: mã hóa đối xứng nhanh cho dữ liệu, mã hóa bất đối xứng chậm chỉ dùng cho key nhỏ.',
    },
    'aead': {
      question: 'Vì sao AES-GCM tốt hơn mã hóa không có MAC?',
      options: ['Nó còn phát hiện thay đổi: giải mã thất bại nếu ciphertext bị sửa', 'Nó làm ciphertext nhỏ đi rất nhiều, nên kẻ tấn công có ít dữ liệu hơn để phân tích', 'Nó không cần khóa', 'Nó giấu độ dài của tin nhắn, nên kẻ tấn công không đoán được bên trong có gì'],
      explain: '[[authenticated encryption|Authenticated encryption]] bảo vệ cả confidentiality lẫn integrity.',
    },
    'aead-b': {
      question: 'Kẻ tấn công lật bit trong một ciphertext AES-GCM. Chuyện gì xảy ra khi server của bạn giải mã nó?',
      options: ['Giải mã thất bại, nên server biết nó đã bị sửa', 'Nó giải ra một tin nhắn hơi khác', 'Nó giải ra tin nhắn gốc', 'Khóa bị đổi'],
      explain: '[[authenticated encryption|Authenticated encryption]] kiểm tra dữ liệu trước khi trả lại.',
    },
    'nonce': {
      question: 'Bạn mã hóa mọi bản ghi trong một bảng bằng AES-GCM và cùng một khóa. Còn nonce thì sao?',
      options: ['Tạo một nonce ngẫu nhiên mới cho mỗi bản ghi', 'Dùng một nonce cố định cho cả bảng', 'Dùng khóa làm nonce', 'Để trống'],
      explain: '[[nonce|Nonce]] không bao giờ được lặp lại với cùng một khóa; dùng lại có thể làm lộ dữ liệu.',
    },
    'nonce-b': {
      question: '“Nonce” là viết tắt của gì?',
      options: ['Một số chỉ dùng một lần', 'Một mật khẩu bí mật', 'Một loại public key', 'Tên của cipher'],
      explain: '[[nonce|Nonce]] có thể công khai, nhưng không bao giờ được dùng hai lần với cùng một khóa.',
    },
    'use-library': {
      question: 'Một đồng đội tự viết cipher vì “không ai biết nó hoạt động thế nào, nên không ai phá được”. Bạn nói gì?',
      options: ['Dùng thư viện nổi tiếng như cryptography; thiết kế bí mật thường dễ bị phá', 'Rất tốt: thuật toán bí mật là loại an toàn nhất, miễn là không ai trong đội để lộ đoạn code đó', 'Được, nếu code có unit test', 'Ổn thôi, miễn là khóa thật dài: chỉ có độ dài của khóa mới làm cho một cipher trở nên mạnh'],
      explain: 'Cipher mạnh vẫn mạnh kể cả khi ai cũng biết cách nó hoạt động. Cipher tự chế hiếm khi được vậy.',
    },
    'use-library-b': {
      question: 'Thư viện chuẩn của Python có hashlib và hmac. Project Python thêm gì để dùng AES-GCM?',
      options: ['Package cryptography', 'Không cần gì, hashlib mã hóa được', 'Một cipher tự viết', 'Module random'],
      explain: 'Thư viện chuẩn không có AES, nên project thêm package nổi tiếng `cryptography`.',
    },
    'encrypt-where': {
      question: 'Kẻ trộm lấy một ổ cứng từ data center của bạn. Biện pháp nào giữ dữ liệu không đọc được?',
      options: ['Mã hóa at rest', 'Mã hóa in transit (TLS)', 'Mật khẩu đăng nhập mạnh trên website', 'Firewall'],
      explain: 'TLS bảo vệ dữ liệu trên mạng. Dữ liệu trên ổ đĩa cần mã hóa at rest.',
    },
    'encrypt-where-b': {
      question: 'Trong app chat có mã hóa end-to-end, ai đọc được tin nhắn?',
      options: ['Chỉ những người dùng trong cuộc chat', 'Đội hỗ trợ của công ty', 'Bất kỳ ai truy cập được server', 'Nhà cung cấp internet'],
      explain: 'End to end nghĩa là chỉ người dùng giữ khóa, nên ngay cả công ty cũng không đọc được.',
    },
  },
  code: {},
  explain: {
    'protect-backups': {
      question: 'Mỗi đêm công ty bạn sao chép database lên cloud storage. Bạn bảo vệ các bản backup đó thế nào?',
      points: [
        'Mã hóa backup at rest bằng authenticated encryption (ví dụ AES-GCM) từ một thư viện nổi tiếng',
        'Giữ khóa ngoài bản backup và ngoài code, trong key manager, chỉ job backup được dùng',
        'Dùng TLS khi backup được đưa lên storage',
        'Giới hạn ai đọc được bucket (least privilege) và ghi log truy cập',
        'Thử khôi phục backup, để việc mã hóa không khóa luôn chính bạn',
      ],
      answer: 'Tôi sẽ mã hóa mỗi bản backup trước khi nó rời server, bằng authenticated encryption như AES-GCM từ một thư viện nổi tiếng, để file có bị lộ cũng chỉ là dữ liệu vô nghĩa và mọi thay đổi đều bị phát hiện. Khóa nằm trong key manager, không để cạnh bản backup và không trong code, và chỉ job backup và khôi phục được dùng nó. Việc tải lên đi qua TLS, nên dữ liệu cũng được bảo vệ khi truyền. Bucket để private, càng ít tài khoản truy cập càng tốt và mọi lần đọc đều ghi log. Cuối cùng tôi thử khôi phục định kỳ, vì bản backup không giải mã được cũng tệ như không có backup.',
    },
  },
  primers: {},
}

export const CYBER_SIGNATURES_TEST_VI: TestVi = {
  choice: {
    'signature-proof': {
      question: 'Một bản cập nhật phần mềm có chữ ký số hợp lệ của nhà phát hành. Điều đó chứng minh gì?',
      options: ['Nó đến từ chủ của private key của nhà phát hành và không bị sửa', 'Nó không có lỗi nào, vì nhà cung cấp kiểm thử mọi bản cập nhật trước khi ký', 'Nó được tải về qua TLS, vì chữ ký số chỉ tồn tại ở trên các trang HTTPS mà thôi', 'Không ai khác đã đọc nó'],
      explain: '[[digital signature|Chữ ký số]] chứng minh ai và cái gì: authenticity và integrity, không phải chất lượng hay tính bí mật.',
    },
    'signature-proof-b': {
      question: 'Chữ ký số giúp chống threat nào của STRIDE, vì người ký sau này không chối được?',
      options: ['Repudiation', 'Denial of service', 'Information disclosure', 'Elevation of privilege'],
      explain: 'Chỉ chủ private key mới tạo được chữ ký, nên họ không thể nói “không phải tôi”.',
    },
    'sign-verify-keys': {
      question: 'Khóa nào tạo chữ ký và khóa nào kiểm tra nó?',
      options: ['Private key ký; public key kiểm tra', 'Public key ký; private key kiểm tra', 'Cùng một khóa chung làm cả hai', 'Khóa của certificate authority làm cả hai'],
      explain: 'Chỉ chủ khóa ký được, và ai có [[public key]] cũng kiểm tra được.',
    },
    'sign-verify-keys-b': {
      question: 'Private key dùng để ký của bạn bị lộ. Kẻ tấn công làm được gì?',
      options: ['Ký các bản phát hành giả mà phần mềm của mọi người đều chấp nhận', 'Chỉ đọc được các bản phát hành cũ từng được ký bằng khóa này', 'Không làm được gì, vì họ còn cần cả public key thì mới ký được một file', 'Chỉ làm chậm việc tải về'],
      explain: 'Private key là quyền ký. Đó là lý do nó nằm trong một dịch vụ ký được bảo vệ.',
    },
    'sig-vs-hmac': {
      question: 'Hàng nghìn điện thoại phải kiểm tra một bản cập nhật là thật. Vì sao dùng chữ ký thay vì HMAC?',
      options: ['Điện thoại chỉ cần public key, không cần giữ secret', 'HMAC mất quá nhiều thời gian để tính trên CPU chậm của điện thoại', 'Chữ ký ngắn hơn', 'HMAC chỉ dùng được với văn bản chứ không dùng được với file'],
      explain: 'Khóa [[hmac|HMAC]] vừa tạo vừa kiểm tra, nên phải giữ bí mật. Chữ ký tách riêng hai quyền đó.',
    },
    'sig-vs-hmac-b': {
      question: 'Server của bạn trao đổi với một đối tác và hai bên giữ một secret chung. Cách nào hợp nhất để kiểm tra request của họ?',
      options: ['HMAC với secret chung', 'Một certificate authority', 'Mã hóa at rest', 'Một public key đăng trên website'],
      explain: 'Giữa hai bên đã có secret chung, [[hmac|HMAC]] đơn giản và đủ dùng.',
    },
    'certificate-ca': {
      question: 'Cốt lõi của chứng chỉ cho shop.example chứa gì?',
      options: ['Public key của shop.example, được một certificate authority ký', 'Private key của shop.example, được mã hóa để chỉ có trình duyệt mới đọc được nó', 'Mật khẩu của admin trang web', 'Danh sách mọi trang của shop.example được phép dùng HTTPS khi truy cập'],
      explain: '[[certificate|Chứng chỉ]] là một tuyên bố đã ký: public key này thuộc về tên này. [[certificate authority|Certificate authority]] ký nó.',
    },
    'certificate-ca-b': {
      question: 'Trình duyệt quyết định tin chứng chỉ của một trang web thế nào?',
      options: ['Nó đi theo các chữ ký lên tới một root CA mà nó tin', 'Tin mọi chứng chỉ trang web gửi', 'Nó hỏi trang web private key của trang rồi so sánh hai khóa với nhau', 'Kiểm tra trang tải có nhanh không'],
      explain: 'Chuỗi kết thúc ở một [[certificate authority|root CA]] có sẵn trong trình duyệt hoặc hệ điều hành.',
    },
    'cert-expiry': {
      question: 'Chứng chỉ Let’s Encrypt dùng được 90 ngày. Cách xử lý an toàn là gì?',
      options: ['Tự động gia hạn và cảnh báo trước ngày hết hạn', 'Ghi ngày vào lịch rồi gia hạn bằng tay', 'Mua chứng chỉ không bao giờ hết hạn', 'Tắt kiểm tra ngày trong trình duyệt'],
      explain: 'Thời hạn ngắn chỉ an toàn khi gia hạn tự động. Gia hạn bằng tay là cách chứng chỉ hết hạn làm sập trang web.',
    },
    'cert-expiry-b': {
      question: 'Certificate của một website hết hạn từ hôm qua. Hôm nay người truy cập thấy gì?',
      options: ['Trình duyệt cảnh báo và chặn trang', 'Không có gì, trang vẫn mở bình thường', 'Một certificate mới do trình duyệt tạo', 'Trang vẫn mở nhưng không có hình'],
      explain: 'Trình duyệt không chấp nhận certificate đã hết hạn, nên người dùng thấy cảnh báo che cả trang cho tới khi gia hạn.',
    },
    'signatures-daily': {
      question: 'Cái nào dưới đây dựa vào chữ ký số?',
      options: ['Điện thoại từ chối cài bản cập nhật app đã bị sửa', 'Ô mật khẩu che các ký tự bạn gõ', 'Index của database làm truy vấn nhanh hơn', 'Load balancer chia request'],
      explain: 'App store và hệ điều hành kiểm tra chữ ký trước khi cài bất cứ thứ gì.',
    },
    'signatures-daily-b': {
      question: 'Vì sao service nào cũng kiểm tra được token đã ký mà không cần gọi server đăng nhập?',
      options: ['Nó chỉ cần public key của server đăng nhập để kiểm tra chữ ký', 'Token được mã hóa bằng mật khẩu ai cũng biết', 'Mỗi service giữ một bản sao của private key và tự ký lại token đó một lần nữa', 'Không ai sửa được token'],
      explain: 'Kiểm tra chỉ cần public key, thứ có thể chia sẻ cho mọi service.',
    },
  },
  code: {},
  explain: {
    'cert-outage': {
      question: 'Thứ Bảy, chứng chỉ của shop hết hạn và mọi khách hàng thấy cảnh báo của trình duyệt trong sáu tiếng. Làm sao để chuyện này không lặp lại?',
      points: [
        'Nói rõ chuyện gì xảy ra: chứng chỉ qua ngày not_after và trình duyệt chặn chứng chỉ hết hạn',
        'Tự động gia hạn (ví dụ Let’s Encrypt với một ACME client) từ sớm trước ngày hết hạn',
        'Theo dõi ngày hết hạn của mọi chứng chỉ và cảnh báo trước nhiều ngày, gửi cho cả nhóm chứ không phải một người',
        'Giữ danh sách mọi chứng chỉ và domain, kể cả API và service nội bộ',
        'Nhắc rằng thời hạn ngày càng ngắn (90 ngày, 45 ngày vào 2028), nên gia hạn bằng tay không theo kịp',
      ],
      answer: 'Chứng chỉ đã qua ngày not_after, và trình duyệt từ chối chứng chỉ hết hạn, nên shop coi như bị sập dù code vẫn ổn. Trước hết tôi tự động hóa việc gia hạn, ví dụ dùng Let’s Encrypt với một ACME client gia hạn trước một tháng, để không ai phải nhớ. Thứ hai là theo dõi: một bước kiểm tra đọc ngày hết hạn của mọi chứng chỉ và cảnh báo vào kênh của nhóm trước vài tuần và vài ngày, chứ không chỉ gửi email cho một người. Thứ ba là danh sách mọi domain và chứng chỉ, kể cả API và service nội bộ, vì cái bị quên thường là cái hết hạn. Thời hạn ngày càng ngắn, 90 ngày hiện nay và 45 ngày vào 2028 ở Let’s Encrypt, nên việc gì làm bằng tay sẽ lại hỏng.',
    },
  },
  primers: {},
}

export const CYBER_PASSWORDS_TEST_VI: TestVi = {
  choice: {
    'never-plain': {
      question: 'Vì sao mã hóa mật khẩu trong database là chưa đủ?',
      options: ['Ai lấy được khóa là giải mã được mọi mật khẩu', 'Mã hóa làm đăng nhập quá chậm', 'Mật khẩu đã mã hóa không so sánh được', 'Luật không cho phép mã hóa'],
      explain: 'Mã hóa có thể gỡ ra được. Hãy lưu [[password hashing|password hash]], thứ không gỡ ngược được.',
    },
    'never-plain-b': {
      question: 'Vì sao mật khẩu nguyên văn bị lộ còn gây hại cho người dùng ở các trang khác?',
      options: ['Nhiều người dùng lại cùng một mật khẩu ở nhiều trang', 'Trình duyệt chia sẻ mật khẩu giữa các trang', 'Mọi trang dùng chung một database', 'Không, các trang khác vẫn an toàn'],
      explain: 'Kẻ tấn công thử các cặp email và mật khẩu bị lộ ở trang khác, và việc dùng lại mật khẩu làm chúng hoạt động.',
    },
    'fast-hash': {
      question: 'Vì sao chỉ SHA-256 là cách tệ để lưu mật khẩu?',
      options: ['Nó nhanh, nên kẻ tấn công thử được cực nhiều lần đoán và dùng bảng tính sẵn', 'Nó cho ra cùng một độ dài với mọi mật khẩu, nên kẻ tấn công biết mỗi mật khẩu dài bao nhiêu', 'Nó không hash được chữ Unicode', 'Ai có hash cũng giải mã ngược lại được mật khẩu, vì SHA-256 không dùng khóa bí mật nào cả'],
      explain: 'Tốc độ giúp kẻ tấn công. Hash nhanh không có salt sẽ thua một [[rainbow table|bảng tra]] mật khẩu phổ biến.',
    },
    'fast-hash-b': {
      question: 'Tấn công bằng rainbow table, hay bảng tra, là gì?',
      options: ['Hash sẵn nhiều mật khẩu phổ biến một lần, rồi tra các hash bị lộ trong danh sách đó', 'Đoán mật khẩu theo màu sắc', 'Đánh cắp salt trong database, rồi dùng nó để giải mã mọi hash cùng một lúc với nhau', 'Làm chậm trang đăng nhập'],
      explain: '[[rainbow table|Bảng tra]] chỉ hiệu quả khi hash không có salt.',
    },
    'salt': {
      question: 'Hai người dùng cùng chọn “qwerty123”. Với salt đúng cách, hash đã lưu của họ trông thế nào?',
      options: ['Khác nhau, vì mỗi người có salt ngẫu nhiên riêng', 'Giống nhau, vì salt chỉ được thêm vào sau khi hash đã được tạo xong', 'Trống, vì salt thay thế hash', 'Giống nhau, nhưng đã mã hóa'],
      explain: 'Mỗi người một [[salt]] làm các mật khẩu giống nhau cho hash khác nhau.',
    },
    'salt-b': {
      options: ['False', 'True', 'qwerty', 'None'],
      explain: 'Cùng mật khẩu nhưng salt khác nhau thì kết quả khác nhau.',
    },
    'slow-hash': {
      question: 'Với hệ thống mới, OWASP khuyên dùng lựa chọn nào trước tiên?',
      options: ['Argon2id', 'MD5 có salt', 'SHA-256 chạy một lần', 'Mã hóa AES'],
      explain: 'Argon2id chậm và cần bộ nhớ, khiến việc đoán tốn kém. Sau đó mới tới scrypt, bcrypt hay PBKDF2.',
    },
    'slow-hash-b': {
      question: 'Vì sao hash mật khẩu được cố tình làm chậm?',
      options: ['Một lần đăng nhập gần như không thấy, nhưng hàng tỷ lần đoán trở nên rất tốn kém', 'Để người dùng không đăng nhập quá thường xuyên', 'Hash chậm thì dài hơn, nên hai người dùng không bao giờ có cùng một hash được', 'Để tiết kiệm bộ nhớ'],
      explain: 'Chi phí đó làm khổ kẻ tấn công hơn nhiều so với người dùng.',
    },
    'nist-rules': {
      question: 'Quy tắc nào khớp với NIST SP 800-63B cho mật khẩu là yếu tố duy nhất?',
      options: ['Ít nhất 15 ký tự, kiểm tra với danh sách mật khẩu phổ biến hoặc đã bị lộ', 'Ít nhất 8 ký tự gồm một chữ số, một ký hiệu và một chữ hoa, và phải đổi lại mỗi 90 ngày một lần', 'Bắt đổi mỗi 90 ngày', 'Một gợi ý mật khẩu mà người dùng xem được'],
      explain: 'NIST bỏ quy tắc thành phần và việc bắt đổi định kỳ, thay bằng độ dài cộng với blocklist.',
    },
    'nist-rules-b': {
      question: 'Mật khẩu của một người dùng đã hai năm không đổi và không có dấu hiệu bị lộ. NIST nói gì?',
      options: ['Không bắt đổi; chỉ bắt đổi khi có bằng chứng bị lộ', 'Bắt đổi ngay bây giờ, rồi từ hôm nay trở đi cứ mỗi 90 ngày lại bắt đổi một lần nữa', 'Khóa tài khoản', 'Yêu cầu người dùng thêm một ký hiệu'],
      explain: 'Bắt đổi định kỳ sinh ra các mẫu yếu như Summer2026!, nên NIST đã bỏ nó.',
    },
    'password-check': {
      question: 'Vì sao lưu thuật toán và số vòng lặp cạnh mỗi hash mật khẩu?',
      options: ['Để kiểm tra được hash cũ và nâng cấp lên thông số mạnh hơn ở lần đăng nhập tới', 'Để người dùng thấy mật khẩu của mình được lưu ra sao và tự chọn một thuật toán mạnh hơn', 'Vì một hash chỉ kiểm tra được sau khi nó được giải mã với đúng số vòng lặp như lúc ban đầu tạo ra', 'Để database nhỏ hơn'],
      explain: 'Có thông số đã lưu, bản ghi cũ vẫn kiểm tra được và có thể hash lại với chi phí cao hơn.',
    },
    'password-check-b': {
      options: ['600000', 'pbkdf2_sha256', 'ab12', 'cd34'],
      explain: 'Phần tử chỉ số 1 sau khi tách theo "$" là số vòng lặp.',
    },
  },
  code: {},
  explain: {
    'password-leak': {
      question: 'Bạn vào làm ở một startup và thấy mật khẩu được lưu bằng SHA-256 trơn. Làm sao chuyển sang cách lưu an toàn mà ít phải bắt đặt lại mật khẩu nhất?',
      points: [
        'Giải thích rủi ro: hash nhanh, không salt dễ bị bẻ bằng bảng tra và rất nhiều lần đoán',
        'Chọn hash chậm, có salt: Argon2id (hoặc scrypt, bcrypt, PBKDF2 theo thông số OWASP)',
        'Ở lần đăng nhập thành công tiếp theo của mỗi người, hash lại mật khẩu họ vừa gõ bằng thuật toán mới',
        'Tài khoản không bao giờ đăng nhập lại: bắt đặt lại sau một hạn chót, để không còn hash cũ nào',
        'Lưu thuật toán và chi phí cùng mỗi hash để tăng sau này; cân nhắc bắt đặt lại nếu nghi đã bị lộ',
      ],
      answer: 'SHA-256 trơn vừa nhanh vừa không có salt, nên nếu bảng bị lộ, các mật khẩu phổ biến bị bẻ ngay bằng bảng tra, phần còn lại bằng một lượt đoán nhanh. Tôi sẽ chuyển sang Argon2id với salt ngẫu nhiên cho mỗi người dùng, hoặc scrypt, bcrypt hay PBKDF2 theo thông số OWASP nếu không có Argon2id. Lúc đăng nhập tôi vẫn biết mật khẩu người dùng vừa gõ, nên sau khi kiểm tra đúng với hash SHA-256 cũ, tôi hash lại bằng Argon2id và thay bản ghi. Tài khoản nào không đăng nhập trong vài tháng thì bị bắt đặt lại, để không còn hash cũ nào trong bảng. Mỗi bản ghi lưu thuật toán và chi phí của nó, để sau này tăng chi phí được. Nếu có dấu hiệu bảng cũ đã bị lộ, tôi cũng bắt những người dùng đó đặt lại mật khẩu.',
    },
  },
  primers: {},
}

export const CYBER_SESSIONS_JWT_TEST_VI: TestVi = {
  choice: {
    'session-id': {
      question: 'Điều gì làm một session id an toàn?',
      options: ['Nó dài và ngẫu nhiên, nên không ai đoán được id của người khác', 'Nó chứa tên người dùng, để dễ debug', 'Nó tăng dần, như 1, 2, 3', 'Nó là mật khẩu của người dùng đã hash'],
      explain: '[[session|Session]] id phải không đoán được: OWASP yêu cầu ít nhất 64 bit ngẫu nhiên.',
    },
    'session-id-b': {
      question: 'Một website cấp session id 1001, 1002, 1003… Kẻ tấn công có thể làm gì?',
      options: ['Đoán id của người khác và chiếm phiên của họ', 'Không gì cả, vì id nằm trong cookie', 'Chỉ biết có bao nhiêu người dùng', 'Làm server chậm đi'],
      explain: 'Một [[session]] id phải dài và ngẫu nhiên để không ai đoán được id của người khác.',
    },
    'cookie-flags': {
      question: 'Cờ HttpOnly trên session cookie làm gì?',
      options: ['JavaScript trên trang không đọc được cookie', 'Cookie chỉ được gửi qua HTTPS', 'Cookie bị xóa sau một giờ', 'Cookie được mã hóa'],
      explain: 'HttpOnly ngăn script bị chèn vào lấy cắp id. Secure mới là cờ chỉ-HTTPS.',
    },
    'cookie-flags-b': {
      question: 'Cờ cookie nào có nghĩa “chỉ gửi cookie này qua HTTPS”?',
      options: ['Secure', 'HttpOnly', 'Path=/', 'Max-Age'],
      explain: 'Secure giữ cookie khỏi HTTP thường, nơi bất kỳ ai trên mạng cũng đọc được.',
    },
    'session-fixation': {
      question: 'Vì sao cấp cho người dùng session id mới ngay sau khi đăng nhập?',
      options: ['Kẻ tấn công có thể đã cài sẵn id cũ trước khi đăng nhập', 'Để cookie nhỏ hơn', 'Session id hết hạn sau đúng một request, nên id cũ không còn dùng được nữa', 'Nhờ vậy người dùng đăng nhập được trên hai thiết bị với cùng một phiên'],
      explain: 'Đổi id sau khi đăng nhập chặn [[session fixation]].',
    },
    'session-fixation-b': {
      question: 'Kẻ tấn công gửi cho nạn nhân một link đặt session id là "abc", rồi nạn nhân đăng nhập. Điều gì chặn được tấn công này?',
      options: ['Server cấp session id mới khi đăng nhập, nên "abc" vẫn ở trạng thái chưa đăng nhập', 'Cookie có thời hạn dài, nên trình duyệt từ chối đổi session id của nó thành "abc"', 'Mật khẩu được lưu bằng Argon2id, nên một session id bị đánh cắp không dùng được nữa', 'Trang có thiết kế đẹp'],
      explain: 'Đổi id sau khi đăng nhập phá được [[session fixation]].',
    },
    'jwt-readable': {
      question: 'Payload của một JWT chứa email người dùng. Ai đọc được nó?',
      options: ['Bất kỳ ai có token, vì payload chỉ là base64url', 'Chỉ có server, vì phải có secret thì mới giải mã được phần payload của token', 'Không ai, nó đã được mã hóa', 'Chỉ người dùng đó, vì payload chỉ mở ra được bằng mật khẩu của chính họ'],
      explain: '[[jwt|JWT]] được ký, không được mã hóa. Đừng bao giờ để bí mật trong đó.',
    },
    'jwt-readable-b': {
      options: ['viewer', 'admin', 'eyJyb2xlIjogInZpZXdlciJ9', 'None'],
      explain: 'Giải mã base64url không cần khóa: ai cũng đọc được payload.',
    },
    'jwt-verify': {
      question: 'Một token tới với "alg": "none" trong header. Server nên làm gì?',
      options: ['Từ chối: chỉ chấp nhận thuật toán mà server mong đợi', 'Chấp nhận, vì không có chữ ký để kiểm tra', 'Chấp nhận nếu payload trông bình thường', 'Chuyển sang thuật toán ghi trong header rồi kiểm tra lại token đó'],
      explain: 'Kẻ tấn công đặt alg là none để bỏ qua bước kiểm tra chữ ký. Luôn cố định các thuật toán được phép.',
    },
    'jwt-verify-b': {
      question: 'Người dùng sửa payload JWT của họ từ "role": "viewer" thành "role": "admin". Điều gì làm nó không có tác dụng?',
      options: ['Chữ ký không còn khớp với payload đã sửa', 'Payload đã được mã hóa, nên người dùng không sửa được role ở bên trong', 'Trình duyệt chặn việc sửa', 'Trình duyệt gửi lại token gốc chứ không gửi token đã bị sửa'],
      explain: 'Không có secret thì người dùng không tạo được chữ ký hợp lệ mới.',
    },
    'session-vs-jwt': {
      question: 'Khi người dùng bấm “đăng xuất khỏi mọi thiết bị”, cách nào dễ hủy ngay hơn?',
      options: ['Session trên server: xóa chúng trên server', 'JWT sống lâu: tự chúng sẽ hết hạn', 'Cả hai dễ như nhau', 'Không cách nào hủy được'],
      explain: 'JWT còn hiệu lực tới exp trừ khi bạn thêm cơ chế phụ. Session đã xóa là hết.',
    },
    'session-vs-jwt-b': {
      question: 'Vì sao access token JWT thường hết hạn sau vài phút?',
      options: ['Vì chúng khó hủy, đời sống ngắn hạn chế thiệt hại nếu một token bị đánh cắp', 'Vì chữ ký yếu dần theo thời gian, cho tới lúc ai cũng tạo được một bản sao hợp lệ của nó', 'Vì trình duyệt tự xóa mọi cookie và token sau khoảng mười lăm phút kể từ khi nhận được chúng', 'Để người dùng đăng nhập nhiều hơn'],
      explain: 'Đời sống ngắn cộng với refresh token mà server hủy được giúp lấy lại quyền kiểm soát.',
    },
  },
  code: {},
  explain: {
    'logout-everywhere': {
      question: 'Một người dùng báo điện thoại của họ bị mất cắp khi đang đăng nhập app của bạn. Bạn cắt thiết bị đó thế nào, và việc chọn session hay JWT thay đổi câu trả lời ra sao?',
      points: [
        'Với session trên server: xóa các session của người dùng trên server, mọi thiết bị bị đăng xuất ngay',
        'Với JWT: chúng còn hiệu lực tới exp, nên giữ access token sống ngắn và hủy refresh token',
        'Muốn cắt ngay với JWT, thêm một deny list các token đã hủy, kiểm tra ở mỗi request',
        'Yêu cầu người dùng đổi mật khẩu, kiểm tra MFA, và ghi log sự kiện',
        'Mặc định cho web app: session trên server trong cookie HttpOnly, Secure, SameSite',
      ],
      answer: 'Với session trên server thì đơn giản: tôi xóa mọi session của người dùng đó, hoặc chỉ session của điện thoại, và request tiếp theo từ nó bị từ chối. Với JWT thì token còn hiệu lực tới exp, nên thiết kế là quan trọng. Access token chỉ nên sống vài phút, và refresh token, thứ server lưu, bị hủy, nên điện thoại bị cắt ở lần làm mới tiếp theo. Nếu cần dừng ngay lập tức, chúng ta thêm một deny list nhỏ các token đã hủy mà mọi service đều kiểm tra. Tôi cũng yêu cầu người dùng đổi mật khẩu và ghi log sự kiện. Đây là một lý do tôi chọn session trên server trong cookie HttpOnly, Secure, SameSite cho một web app bình thường.',
    },
  },
  primers: {},
}

export const CYBER_OAUTH_TEST_VI: TestVi = {
  choice: {
    'oauth-roles': {
      question: 'Với “Đăng nhập bằng Google” trên một trang bán hàng, bên nào kiểm tra mật khẩu của người dùng?',
      options: ['Authorization server của Google', 'Trang bán hàng', 'Database của trang bán hàng', 'Trình duyệt'],
      explain: 'App không bao giờ thấy mật khẩu. Đó là điểm cốt lõi của [[oauth|OAuth]].',
    },
    'oauth-roles-b': {
      question: 'Một app lịch hỏi “Cho phép app này xem Google Calendar của bạn?”. Nếu bạn đồng ý, nó nhận được gì?',
      options: ['Một access token giới hạn ở scope lịch', 'Mật khẩu Google của bạn, được lưu ở trong app lịch đó', 'Toàn quyền vào tài khoản Google của bạn cho tới khi bạn đổi mật khẩu', 'Một bản sao điện thoại của bạn'],
      explain: 'Scope giữ quyền truy cập nhỏ: ở đây chỉ có lịch.',
    },
    'oauth-vs-oidc': {
      question: 'Phần nào cho app biết danh tính người dùng, như một user id ổn định?',
      options: ['ID token của OpenID Connect', 'Access token của OAuth 2.0', 'Danh sách scope', 'Redirect URI'],
      explain: '[[openid connect|OpenID Connect]] thêm ID token. Access token dùng để gọi API.',
    },
    'oauth-vs-oidc-b': {
      question: 'Bạn nên dùng claim nào trong ID token để liên kết người dùng với bảng tài khoản của mình?',
      options: ['sub, cùng với iss', 'email', 'name', 'picture'],
      explain: 'iss + sub là id ổn định. Email có thể đổi hoặc bị dùng lại.',
    },
    'auth-code-flow': {
      question: 'Trong luồng authorization code, thứ gì quay về trình duyệt sau khi đăng nhập?',
      options: ['Một code sống ngắn, server của app đổi nó lấy token', 'Mật khẩu của người dùng, để sau này app có thể tự đăng nhập lại khi cần', 'Access token nằm ngay trong URL, để trang gọi được API ngay lập tức', 'Client secret'],
      explain: 'Chỉ code đi qua trình duyệt; token tới server của app.',
    },
    'auth-code-flow-b': {
      question: 'Vì sao không nên dùng implicit flow cũ (response_type=token)?',
      options: ['Nó đặt access token trong URL, nơi token có thể lộ qua lịch sử duyệt web và log', 'Nó cần nhiều hơn code flow một lần redirect, nên lần đăng nhập nào cũng lâu hơn hẳn', 'Nó gửi mật khẩu của người dùng cho app, và app phải tự lưu mật khẩu đó ở một nơi an toàn', 'Nó không chạy trong trình duyệt'],
      explain: 'OWASP đánh dấu implicit grant là đã lỗi thời: đừng dùng.',
    },
    'state-pkce': {
      question: 'PKCE bảo vệ chống lại điều gì?',
      options: ['Ai đó đánh cắp authorization code rồi dùng nó, vì họ không có code verifier', 'Trang đăng nhập chậm', 'Kẻ đoán được mật khẩu của người dùng, vì mỗi lần đăng nhập còn cần thêm cả code verifier nữa', 'Kẻ gửi hàng triệu request đăng nhập, vì mỗi request bây giờ đều cần một code của riêng nó'],
      explain: 'Với [[pkce|PKCE]], code vô dụng nếu không có verifier bí mật mà chỉ app có.',
    },
    'state-pkce-b': {
      options: ['43', '32', '64', '44'],
      explain: 'SHA-256 cho 32 byte; base64url không padding cần 43 ký tự.',
    },
    'mfa-factors': {
      question: 'Cặp nào là xác thực đa yếu tố thật sự?',
      options: ['Mật khẩu và mã từ app authenticator', 'Mật khẩu và câu hỏi bảo mật', 'Hai mật khẩu khác nhau', 'Tên đăng nhập và mật khẩu'],
      explain: '[[mfa|MFA]] cần các loại bằng chứng khác nhau: thứ bạn biết cộng thứ bạn có.',
    },
    'mfa-factors-b': {
      question: 'Mật khẩu của bạn bị lộ, nhưng bạn dùng MFA với app xác thực. Kẻ tấn công còn cần gì?',
      options: ['Mã hiện tại trên điện thoại của bạn', 'Không cần gì thêm, có mật khẩu là đủ', 'Chỉ cần username của bạn, mà cái đó thì dễ tìm ra', 'Một máy tính nhanh hơn'],
      explain: 'Có [[mfa|MFA]] thì chỉ mật khẩu bị lộ là chưa đủ: kẻ tấn công còn cần thứ bạn có.',
    },
    'phishing-resistant': {
      question: 'Yếu tố thứ hai nào mà trang đăng nhập giả không vượt qua được?',
      options: ['Passkey hoặc khóa bảo mật (WebAuthn)', 'Mã SMS', 'Mã TOTP từ app', 'Mã gửi qua email'],
      explain: '[[passkey|Passkey]] gắn với domain thật, nên không hoạt động trên domain giả.',
    },
    'phishing-resistant-b': {
      question: 'Vì sao mã SMS là yếu tố thứ hai phổ biến yếu nhất?',
      options: ['Kẻ tấn công có thể chuyển số điện thoại sang SIM của họ (SIM swap) và nhận mã', 'Mã SMS quá dài', 'Điện thoại không đọc được SMS', 'Mã SMS không bao giờ hết hạn, nên mã trong một tin nhắn cũ vẫn dùng được sau nhiều tháng'],
      explain: 'SIM swap và chiếm số điện thoại là các kiểu tấn công đã biết nhắm vào mã SMS.',
    },
  },
  code: {
    'pkce-challenge': {
      title: 'Tạo PKCE challenge',
      prompt: 'Trả về code challenge S256 cho chuỗi `verifier`: SHA-256 của các byte ASCII của nó, mã hóa base64url **không có** padding `=`.',
      hint: '`hashlib.sha256(verifier.encode()).digest()`, rồi `base64.urlsafe_b64encode(...)`, `.rstrip(b"=")` và `.decode()`.',
    },
  },
  explain: {
    'login-with-google': {
      question: 'Nhóm của bạn thêm “Đăng nhập bằng Google” vào một web app. Hãy đi qua luồng và các bước kiểm tra bạn nhất định phải có.',
      points: [
        'Luồng authorization code với PKCE và state ngẫu nhiên; không bao giờ dùng implicit flow',
        'Redirect URI chính xác và scope nhỏ nhất mà app cần',
        'Đổi code ở server và giữ token ngoài URL và localStorage',
        'Xác minh ID token: chữ ký, iss, aud bằng client id của mình, exp',
        'Nhận diện người dùng bằng iss + sub, không bằng email; rồi tạo session riêng của mình',
      ],
      answer: 'App đưa trình duyệt tới Google kèm client id, scope nhỏ nhất cần dùng, một state ngẫu nhiên và PKCE code challenge. Người dùng chỉ đăng nhập ở Google, và Google gửi lại một code sống ngắn tới đúng redirect URI chúng ta đã đăng ký. Server của chúng ta kiểm tra state khớp, rồi đổi code cùng code verifier lấy token, nên token không bao giờ nằm trong URL hay localStorage. Chúng ta xác minh ID token như mọi JWT: chữ ký bằng public key của Google, iss, aud bằng client id của mình, và exp. Sau đó tìm hoặc tạo người dùng theo issuer và sub, vốn ổn định, thay vì theo email, và bắt đầu session riêng trong cookie HttpOnly. Chúng ta không bao giờ dùng implicit flow cũ.',
    },
  },
  primers: {},
}

export const CYBER_INJECTION_TEST_VI: TestVi = {
  choice: {
    'injection-idea': {
      question: 'Nguyên nhân gốc của mọi lỗi injection là gì?',
      options: ['Dữ liệu người dùng bị ghép vào code, nên dữ liệu có thể đổi việc code làm', 'Database nhận query từ web server mà không hỏi mật khẩu cho từng query một', 'Mật khẩu quá ngắn, nên kẻ tấn công đoán ra được và đăng nhập thẳng vào database', 'Database không có index'],
      explain: '[[injection|Injection]] = dữ liệu bị coi như code: SQL, lệnh shell, HTML.',
    },
    'injection-idea-b': {
      options: ["SELECT * FROM users WHERE name = 'x' OR '1'='1'", "SELECT * FROM users WHERE name = 'x OR 1=1'", "SELECT * FROM users WHERE name = ?", 'Error'],
      explain: 'Dấu nháy trong dữ liệu đóng chuỗi sớm, và phần còn lại trở thành SQL.',
    },
    'parameterized': {
      question: 'Dòng nào an toàn trước SQL injection?',
      options: ['db.execute("SELECT * FROM users WHERE name = ?", (name,))', 'db.execute(f"SELECT * FROM users WHERE name = \'{name}\'")', 'db.execute("SELECT * FROM users WHERE name = \'" + name + "\'")', 'db.execute("SELECT * FROM users WHERE name = \'%s\'" % name)'],
      explain: 'Chỉ [[parameterized query]] gửi giá trị tách riêng khỏi SQL.',
    },
    'parameterized-b': {
      options: ['0', '3', '1', 'Error'],
      explain: 'Với placeholder, đoạn chữ tấn công chỉ là một cái tên lạ, nên không dòng nào khớp.',
    },
    'allow-list-names': {
      question: 'Người dùng chọn cột để sắp xếp. Làm sao đưa nó vào SQL an toàn?',
      options: ['So nó với một allow list cố định các tên cột', 'Truyền nó vào như một tham số ?, giống mọi giá trị khác trong query', 'Xóa hết dấu nháy trong đó, rồi ghép nó vào chuỗi câu SQL', 'Viết hoa nó'],
      explain: 'Placeholder chỉ dùng cho giá trị, nên tên cần một [[allow list]].',
    },
    'allow-list-names-b': {
      question: 'Allow list cho cột sắp xếp nên chấp nhận giá trị nào?',
      options: ['price', 'price; DROP TABLE users', 'price --', '1=1'],
      explain: 'Chỉ đúng các tên trong danh sách cố định mới qua được.',
    },
    'validate-input': {
      question: 'Kiểm tra dữ liệu vào (validation) có tác dụng gì?',
      options: ['Từ chối dữ liệu xấu sớm, như một lớp thêm bên cạnh parameterized query', 'Thay thế cho parameterized query, vì input đã sạch thì không bao giờ đổi được câu SQL', 'Mã hóa input, để không ai đọc được nó ở trên đường đi tới database', 'Làm database nhanh hơn'],
      explain: 'Validation giảm bất ngờ, nhưng không phải lớp phòng thủ chính chống injection.',
    },
    'validate-input-b': {
      question: 'Một trường trong form phải là kích thước trang từ 1 tới 100. Kiểm tra nào đúng?',
      options: ['Chỉ nhận chữ số, đổi sang int và kiểm tra từ 1 tới 100', 'Bỏ chữ DROP khỏi dữ liệu', 'Nhận mọi thứ ngắn hơn 1.000 ký tự', 'Nhận nếu không có dấu cách'],
      explain: 'Hãy allow-list những gì hợp lệ thay vì cố chặn những gì xấu.',
    },
    'command-injection': {
      question: 'Lời gọi nào an toàn khi name đến từ người dùng?',
      options: ['subprocess.run(["convert", name, "out.png"])', 'subprocess.run(f"convert {name} out.png", shell=True)', 'os.system("convert " + name + " out.png")', 'subprocess.run("convert " + name, shell=True)'],
      explain: 'List đối số không bao giờ đi qua shell, nên ; hay && trong tên chỉ là chữ.',
    },
    'command-injection-b': {
      question: 'Vì sao shell=True với dữ liệu người dùng là nguy hiểm?',
      options: ['Shell đọc ; && | và các ký hiệu khác, nên người dùng chạy được thêm lệnh', 'Nó chậm hơn, vì Python phải mở một shell mới và chờ shell đó chạy xong trong mọi lần gọi', 'Nó không chạy được Python', 'Nó chỉ chạy được với root, nên cả web app của bạn cũng phải chạy bằng quyền root theo'],
      explain: 'Với list đối số, không có shell nào đọc dữ liệu vào.',
    },
    'db-privilege': {
      question: 'Vì sao chỉ cấp cho tài khoản database của app quyền SELECT, INSERT và UPDATE trên bảng của nó?',
      options: ['Nếu có lỗi injection, kẻ tấn công không xóa được bảng hay đọc database khác', 'Nó làm truy vấn nhanh hơn', 'Parameterized query chỉ chạy được khi tài khoản đó có ít hơn bốn loại quyền khác nhau trong database', 'Database bắt buộc như vậy'],
      explain: 'Least privilege hạn chế thiệt hại của lỗi bạn chưa tìm ra.',
    },
    'db-privilege-b': {
      question: 'Phát hiện lỗi injection ở trang báo cáo, mà user database của nó chỉ được SELECT từ hai view. Điều đó hạn chế gì?',
      options: ['Kẻ tấn công không sửa, xóa hay đọc được gì ngoài hai view đó', 'Không giới hạn gì: một lỗi ở trang đó cho toàn quyền vào cả database', 'Nó khiến lỗi không còn tồn tại', 'Nó khiến truy vấn thành parameterized'],
      explain: 'Least privilege không sửa lỗi, nhưng giới hạn những gì lỗi làm được.',
    },
  },
  code: {
    'search-products': {
      title: 'Tìm kiếm không bị injection',
      prompt: '`db` có bảng `products(name, price)`. Trả về tên (đã sắp xếp) của các sản phẩm có tên chứa `term`. Dùng `LIKE` với placeholder `?` và đặt dấu `%` trong **giá trị**, không trong chữ SQL.',
      hint: '`db.execute("SELECT name FROM products WHERE name LIKE ?", ("%" + term + "%",))`.',
    },
  },
  explain: {
    'injection-review': {
      question: 'Bạn review một codebase cũ tạo SQL bằng cách định dạng chuỗi ở nhiều chỗ. Bạn sửa nó và giữ cho nó không tái phát thế nào?',
      points: [
        'Tìm mọi chỗ tạo SQL từ chuỗi (f-string, +, .format, % bên trong câu truy vấn)',
        'Thay giá trị bằng parameterized query; dùng allow list cho các tên như cột sắp xếp',
        'Kiểm tra dữ liệu vào ở rìa như một lớp thêm',
        'Cấp cho tài khoản database theo least privilege',
        'Giữ cho không tái phát: luật code review, linter hoặc phân tích tĩnh, và test với chuỗi tấn công',
      ],
      answer: 'Đầu tiên tôi tìm trong code những câu SQL tạo từ chuỗi: f-string, dấu cộng, .format hay định dạng % gần SELECT, INSERT, UPDATE và DELETE, và cả các hàm SQL thô bên trong ORM. Mỗi giá trị trở thành một tham số; với những tên không thể là tham số, như cột sắp xếp, tôi thêm allow list. Tôi thêm bước kiểm tra ở rìa, ví dụ kiểu và độ dài, như một lớp thêm, và giảm quyền tài khoản database xuống đúng mức app cần, để một lỗi bị sót cũng không xóa được bảng. Để không tái phát, tôi thêm một luật phân tích tĩnh đánh dấu SQL ghép chuỗi khi review code và vài test gửi dấu nháy và kiểu OR 1=1 tới các endpoint chính.',
    },
  },
  primers: {},
}

export const CYBER_XSS_CSRF_TEST_VI: TestVi = {
  choice: {
    'xss-idea': {
      question: 'Khi script của kẻ tấn công chạy trong trang của bạn qua XSS, họ làm được gì?',
      options: ['Mọi thứ người dùng làm được trên trang, như đọc dữ liệu và gửi request thay họ', 'Chỉ đổi màu trang', 'Không gì cả, script không chạy được trên trang khác', 'Chỉ đọc trực tiếp database của server, chứ không xem hay sửa được bất cứ thứ gì trên trang'],
      explain: 'Code [[xss|XSS]] chạy dưới danh nghĩa trang của bạn, với quyền của người dùng.',
    },
    'xss-idea-b': {
      question: 'Stored XSS đến từ đâu?',
      options: ['Dữ liệu của kẻ tấn công được lưu lại và hiển thị mà không escape', 'Người dùng mở một link mà trong URL của nó chứa sẵn đoạn script', 'Một database chạy chậm nên hiển thị cho người này trang của người khác', 'Cookie có SameSite=Strict'],
      explain: 'Stored XSS đánh vào mọi người xem nội dung đã lưu.',
    },
    'output-encoding': {
      question: 'Lớp phòng thủ chính chống XSS là gì?',
      options: ['Encode output theo ngữ cảnh nơi nó được đặt vào', 'Hash mọi bình luận', 'Dùng POST thay cho GET', 'Session id dài hơn'],
      explain: '[[output encoding|Output encoding]] biến ký tự đặc biệt thành chữ vô hại.',
    },
    'output-encoding-b': {
      options: ['&lt;b&gt;hi&lt;/b&gt;', '<b>hi</b>', 'hi', '&amp;lt;b&amp;gt;'],
      explain: 'html.escape đổi < và > thành &lt; và &gt;.',
    },
    'csp': {
      question: 'Content Security Policy thêm được gì?',
      options: ['Trình duyệt chỉ chạy script từ các nguồn bạn cho phép', 'Nó mã hóa cả trang, nên một script bị chèn vào không đọc được trang đó', 'Nó thay thế output encoding', 'Nó chặn toàn bộ JavaScript, nên trang chỉ còn lại HTML và CSS'],
      explain: '[[content security policy|Content Security Policy]] là lớp thứ hai, không phải lớp đầu tiên.',
    },
    'csp-b': {
      question: 'Vì sao chỉ CSP thôi là chưa đủ?',
      options: ['Nó là lớp thứ hai; output encoding vẫn là lớp phòng thủ chính chống XSS', 'Trình duyệt bỏ qua nó, trừ khi chính người dùng bật nó lên trong phần cài đặt của trình duyệt', 'Nó chặn script của chính bạn', 'Nó chỉ chạy trên HTTP'],
      explain: 'OWASP cảnh báo không nên chỉ dựa vào CSP.',
    },
    'csrf-idea': {
      question: 'Vì sao tấn công CSRF hoạt động được?',
      options: ['Trình duyệt tự gắn cookie của người dùng vào request', 'Kẻ tấn công biết mật khẩu người dùng', 'Kẻ tấn công đọc được trang của bạn', 'Script của kẻ tấn công chạy ngay bên trong trang của bạn và đọc được token'],
      explain: '[[csrf|CSRF]] lợi dụng cookie mà trình duyệt tự gửi.',
    },
    'csrf-idea-b': {
      question: 'Kẻ tấn công CSRF KHÔNG làm được gì?',
      options: ['Đọc câu trả lời từ server của bạn', 'Khiến trình duyệt gửi request kèm cookie', 'Dùng form ẩn trên trang của họ', 'Lừa người dùng mở một trang'],
      explain: 'Quy tắc same-origin chặn trang của họ đọc câu trả lời của bạn.',
    },
    'csrf-defense': {
      question: 'Bộ phòng thủ nào hợp với CSRF?',
      options: ['Cookie SameSite, CSRF token và không đổi dữ liệu bằng GET', 'Escape HTML, một Content Security Policy và dùng React cho trang', 'Parameterized query', 'Hash mật khẩu mạnh hơn'],
      explain: 'Escape và CSP dành cho XSS. CSRF cần bằng chứng request đến từ chính trang của bạn.',
    },
    'csrf-defense-b': {
      question: 'Vì sao hành động “xóa tài khoản” không bao giờ được là một link GET?',
      options: ['Trang nào cũng kích hoạt được GET, ví dụ bằng thẻ ảnh, nên rất dễ giả mạo', 'GET chậm hơn', 'Một GET request không mang theo cookie được, nên server sẽ không biết đó là người dùng nào cả', 'Trình duyệt không cho link GET'],
      explain: 'GET chỉ nên đọc. Thay đổi cần POST và CSRF token.',
    },
    'xss-vs-csrf': {
      question: 'Kiểu tấn công nào đọc được câu trả lời từ server của bạn?',
      options: ['XSS, vì code của nó chạy bên trong trang của bạn', 'CSRF, vì nó dùng cookie của người dùng', 'Cả hai như nhau', 'Không kiểu nào'],
      explain: 'CSRF chỉ gửi; XSS chạy bên trong, nên vừa đọc vừa gửi được.',
    },
    'xss-vs-csrf-b': {
      question: 'Session cookie có cờ HttpOnly. Điều đó chặn được gì?',
      options: ['Script XSS đọc giá trị cookie', 'Một CSRF request được gửi đi kèm theo cookie của người dùng đó', 'SQL injection thông qua giá trị nằm trong cookie đó', 'Tấn công man-in-the-middle'],
      explain: 'HttpOnly giấu cookie khỏi JavaScript; nó không chặn trình duyệt gửi cookie.',
    },
  },
  code: {
    'safe-link': {
      title: 'Một link an toàn',
      prompt: 'Trả về `<a href="URL">TEXT</a>` với cả hai phần được escape bằng `html.escape`. Nếu URL không bắt đầu bằng `"https://"` hay `"http://"`, dùng `"#"` thay vào, để link `javascript:` không chạy được code.',
      hint: 'Chọn URL trước, rồi escape cả hai bằng `html.escape` (nó escape cả dấu nháy).',
    },
  },
  explain: {
    'comments-feature': {
      question: 'Nhóm của bạn thêm bình luận dưới bài blog, kèm nút “xóa bình luận”. Bạn thiết kế để chống những kiểu tấn công trình duyệt nào, và bằng cách nào?',
      points: [
        'XSS: escape chữ bình luận khi hiển thị (hoặc để framework làm), không dùng HTML thô',
        'Nếu cần định dạng, làm sạch bằng thư viện đáng tin thay vì cho phép HTML thô',
        'Thêm Content Security Policy và giữ session cookie HttpOnly',
        'CSRF ở nút xóa: dùng POST/DELETE, không bao giờ GET, kèm CSRF token và cookie SameSite',
        'Kiểm tra trên server người dùng có được xóa bình luận đó không',
      ],
      answer: 'Rủi ro chính là stored XSS, vì mọi người đọc đều thấy mọi bình luận. Tôi lưu chữ nguyên như vậy và escape khi hiển thị, việc React hay template Django làm sẵn, và không bao giờ chèn nó dưới dạng HTML thô; nếu muốn chữ đậm hay link, một thư viện làm sạch đáng tin sẽ lọc HTML trước. Content Security Policy chỉ cho phép script của chính mình và session cookie HttpOnly hạn chế thiệt hại nếu có gì lọt qua. Với nút xóa, CSRF là vấn đề: nó phải là request POST hoặc DELETE, không bao giờ là link GET, kèm CSRF token từ session và cookie SameSite. Và server kiểm tra người dùng là tác giả bình luận hoặc moderator trước khi xóa.',
    },
  },
  primers: {},
}

export const CYBER_ACCESS_CONTROL_TEST_VI: TestVi = {
  choice: {
    'idor': {
      question: 'Người dùng đổi /invoices/2001 thành /invoices/2002 và thấy hóa đơn của công ty khác. Lỗi này gọi là gì?',
      options: ['IDOR, thiếu bước kiểm tra quyền sở hữu', 'SQL injection', 'XSS', 'CSRF'],
      explain: '[[idor|IDOR]] là tham chiếu đối tượng mà không kiểm tra người dùng có được dùng nó không.',
    },
    'idor-b': {
      options: ['404', 'binh', '900', 'None'],
      explain: 'Đơn hàng có tồn tại, nhưng không phải của An, nên câu trả lời là 404.',
    },
    'server-side-check': {
      question: 'Access control phải được thực thi ở đâu?',
      options: ['Trên server, ở mọi request', 'Bằng cách ẩn nút trên trang', 'Chỉ trong mobile app', 'Trong bản backup database'],
      explain: 'Ai cũng gọi thẳng API được, nên chỉ kiểm tra trên server mới tính.',
    },
    'server-side-check-b': {
      question: 'Vì sao trả 404 thay vì 403 cho đơn hàng của người khác?',
      options: ['Nó không để lộ là đơn hàng đó có tồn tại', 'Nó nhanh hơn', 'HTTP không cho phép 403', 'Trình duyệt ẩn 404'],
      explain: 'Cùng một câu trả lời cho không tồn tại và không phải của bạn thì kẻ tấn công không học được gì.',
    },
    'deny-default': {
      question: 'Một endpoint admin mới được thêm nhưng chưa ai viết luật quyền cho nó. Điều gì nên xảy ra?',
      options: ['Nó bị đóng, vì mặc định là từ chối', 'Nó mở cho tới khi có người thêm luật', 'Nó mở cho người đã đăng nhập', 'Nó mở vào cuối tuần'],
      explain: 'Mặc định từ chối biến luật bị quên thành cửa đóng, không phải cửa mở.',
    },
    'deny-default-b': {
      question: 'Dùng UUID ngẫu nhiên thay cho 1, 2, 3 làm id đơn hàng. Có còn cần kiểm tra quyền sở hữu không?',
      options: ['Có: id bị lộ qua link và log, nên bước kiểm tra mới là lớp bảo vệ thật', 'Không: UUID thì không đoán được, nên chỉ có chủ đơn hàng mới biết địa chỉ đó', 'Chỉ cần với trang admin, vì người dùng thường không bao giờ tự gõ link bằng tay', 'Chỉ trên mobile'],
      explain: 'Id khó đoán có giúp, nhưng không thay được access control.',
    },
    'mass-assignment': {
      question: 'Lệnh cập nhật profile lưu mọi trường trong request vào dòng người dùng. Điều gì có thể sai?',
      options: ['Người dùng gửi "role": "admin" và tự cấp quyền admin', 'Việc cập nhật bị chậm, vì database phải kiểm tra lại từng cột một trong bảng', 'Mật khẩu ngắn đi', 'Không sao cả: đó là profile của chính họ, nên mọi trường trong đó đều là của họ'],
      explain: '[[mass assignment|Mass assignment]]: chỉ chép những trường người dùng được phép đổi.',
    },
    'mass-assignment-b': {
      question: 'Làm sao chặn mass assignment trong lệnh cập nhật profile?',
      options: ['Chỉ chép một allow list các trường, như name và avatar', 'Ẩn trường role ở trong form, để trình duyệt không bao giờ gửi nó đi', 'Đặt cho cột role một cái tên thật dài và khó đoán ra được', 'Mã hóa request'],
      explain: 'Server quyết định người dùng được đổi những trường nào.',
    },
    'path-traversal': {
      question: 'Một URL tải file là /files?name=../../etc/passwd. Đây là kiểu tấn công gì?',
      options: ['Path traversal: leo ra khỏi thư mục cho phép', 'SSRF: khiến server tải về một địa chỉ nằm trong mạng nội bộ', 'CSRF: lợi dụng cookie của một người dùng đang đăng nhập', 'DNS spoofing'],
      explain: 'Resolve đường dẫn và kiểm tra nó vẫn nằm trong thư mục gốc.',
    },
    'path-traversal-b': {
      question: 'Một trang tải file nhận tên file từ người dùng. Trang nên từ chối tên nào?',
      options: ['../config/secrets.env', 'report-2026.pdf', 'photo_01.jpg', 'notes.txt'],
      explain: '".." trèo ra khỏi thư mục được phép: đó là path traversal.',
    },
    'ssrf': {
      question: 'Tính năng “nhập từ URL” đi lấy http://169.254.169.254/latest/meta-data/. Chuyện gì đang xảy ra?',
      options: ['SSRF: kẻ tấn công dùng server của bạn để vào một địa chỉ nội bộ', 'XSS trong trang nhập', 'Tấn công brute force', 'Một lần import bình thường: 169.254.169.254 là server công khai của nhà cung cấp cloud'],
      explain: '[[ssrf|SSRF]] vào những chỗ chỉ server của bạn vào được, như metadata của cloud.',
    },
    'ssrf-b': {
      options: ['False', 'True', '127.0.0.1', 'None'],
      explain: 'Loopback không phải địa chỉ công khai, nên lượt tải bị từ chối.',
    },
  },
  code: {
    'owned-orders': {
      title: 'Chỉ đơn hàng của tôi',
      prompt: '`orders` là list các dict có `id`, `owner` và `total`. Trả về id (đã sắp xếp) của các đơn thuộc về `user`. Bỏ qua mọi giá trị `owner` đến từ request: chỉ `user` quyết định.',
      hint: 'Một list comprehension đã sắp xếp, lọc theo `o["owner"] == user`.',
    },
  },
  explain: {
    'access-control-design': {
      question: 'Bạn làm một app hóa đơn nhiều tenant: mỗi công ty chỉ thấy hóa đơn của mình, và một số người dùng là admin của công ty họ. Làm sao để access control khó làm sai?',
      points: [
        'Lấy người dùng và công ty từ session, không bao giờ từ id hay trường trong request',
        'Truy vấn thông qua công ty: mọi lượt tra đều lọc theo company_id, nên dòng của bên khác không bao giờ được nạp',
        'Mặc định từ chối, với bước kiểm tra tập trung (middleware hoặc một hàm policy) thay vì các if rải rác',
        'Allow-list các trường mỗi role được đổi, để tránh mass assignment',
        'Trả 404 cho đối tượng của công ty khác, ghi log lượt bị từ chối và thêm test truy cập chéo tenant',
      ],
      answer: 'Người dùng và công ty chỉ lấy từ session. Mọi truy vấn đều đi qua công ty, ví dụ hóa đơn có company_id bằng công ty trong session, nên dòng của công ty khác không bao giờ được nạp và đổi id trên URL cũng không tìm thấy gì. Tôi đặt các luật ở một chỗ, một hàm policy hoặc middleware mặc định từ chối, thay vì các câu if rải rác, và quyền admin cũng được kiểm tra ở đó. Lệnh cập nhật chỉ chép những trường mà mỗi role được đổi, nên không ai tự đặt role cho mình. Đối tượng của công ty khác trả về 404, các lượt bị từ chối được ghi log, và chúng tôi giữ các test thử đọc và sửa hóa đơn của tenant khác.',
    },
  },
  primers: {},
}

export const CYBER_TLS_MITM_TEST_VI: TestVi = {
  choice: {
    'mitm-where': {
      question: 'Tình huống nào giúp kẻ đứng giữa thấy traffic của bạn dễ nhất?',
      options: ['Một điểm Wi-Fi giả mang tên quán cà phê', 'Dùng mật khẩu dài', 'Một server nhiều bộ nhớ', 'Đọc file PDF khi offline'],
      explain: '[[man in the middle|Kẻ đứng giữa]] cần một chỗ trên đường đi: Wi-Fi, router hoặc DNS.',
    },
    'mitm-where-b': {
      question: 'Kẻ tấn công điều khiển DNS trên Wi-Fi quán cà phê và gửi shop.example tới server của họ. Thiết lập nào ở client cứu người dùng?',
      options: ['Bật xác minh chứng chỉ (mặc định)', 'verify=False', 'Timeout dài hơn', 'Dùng HTTP thay cho HTTPS'],
      explain: 'Kẻ tấn công không đưa ra được chứng chỉ hợp lệ cho shop.example.',
    },
    'verify-false': {
      question: 'requests.get(url, verify=False) làm gì?',
      options: ['Nó chấp nhận mọi chứng chỉ, nên kẻ đứng giữa cũng được chấp nhận', 'Nó làm request nhanh hơn mà vẫn an toàn', 'Nó chỉ bỏ qua bước kiểm tra ngày hết hạn, nên certificate cũ vẫn dùng được bình thường', 'Nó tắt mã hóa nhưng vẫn kiểm tra chứng chỉ'],
      explain: 'Không có xác minh thì không có bằng chứng bạn đang nói chuyện với server thật.',
    },
    'verify-false-b': {
      options: ['True True', 'False False', 'True False', 'False True'],
      explain: 'Context mặc định kiểm tra cả hostname lẫn chuỗi chứng chỉ.',
    },
    'name-check': {
      question: 'Vì sao client kiểm tra tên chứng chỉ khớp với host?',
      options: ['Nếu không, kẻ tấn công có thể đưa ra một chứng chỉ hợp lệ cho chính domain của họ', 'Để handshake ngắn hơn', 'Vì DNS chỉ trả tên về sau khi certificate đã được trình duyệt chấp nhận xong xuôi', 'Để chọn cipher'],
      explain: 'Chuỗi chứng minh chứng chỉ là thật; tên chứng minh nó dành cho trang này.',
    },
    'name-check-b': {
      question: 'Một chứng chỉ cho *.shop.example. Nó áp dụng cho host nào?',
      options: ['api.shop.example', 'shop.example', 'a.b.shop.example', 'evil-shop.example'],
      explain: 'Wildcard khớp đúng một nhãn ở bên trái.',
    },
    'hsts': {
      question: 'Strict-Transport-Security bảo trình duyệt điều gì?',
      options: ['Chỉ dùng HTTPS cho trang này trong max-age giây', 'Cho phép dùng HTTP với trang này cho tới khi hết max-age giây', 'Xóa mọi cookie', 'Tin mọi certificate của trang này trong max-age giây kế tiếp'],
      explain: '[[hsts|HSTS]] chặn SSL stripping bằng cách từ chối HTTP thường.',
    },
    'hsts-b': {
      question: 'SSL stripping là gì?',
      options: ['Giữ người dùng ở HTTP thường trong khi kẻ tấn công nói chuyện HTTPS với trang thật', 'Xóa certificate khỏi một server, để không còn ai mở được trang web đó bằng trình duyệt nữa', 'Ép dùng một phiên bản TLS cũ, để về sau kẻ tấn công phá được lớp mã hóa yếu của nó', 'Xóa cookie'],
      explain: 'HSTS khiến trình duyệt từ chối HTTP thường, nên stripping thất bại.',
    },
    'mtls': {
      question: 'Trong mutual TLS, điều gì khác với TLS bình thường?',
      options: ['Client cũng đưa chứng chỉ, nên server biết service nào đang gọi', 'Không có mã hóa', 'Chỉ có client có certificate, nên server không còn phải chứng minh nó là ai với client nữa', 'Nó chạy không cần chứng chỉ'],
      explain: '[[mutual tls|Mutual TLS]] xác thực cả hai bên.',
    },
    'mtls-b': {
      question: 'Vì sao nên mã hóa traffic giữa các service nội bộ của bạn?',
      options: ['Nếu không, kẻ tấn công ở bên trong mạng có thể đọc hoặc sửa nó', 'Traffic nội bộ luôn đi trên internet', 'DNS cần điều đó', 'Nó làm service nhanh hơn'],
      explain: 'Đừng mặc định rằng mạng nội bộ là an toàn.',
    },
    'pinning': {
      question: 'OWASP, Android và Apple khuyên phần lớn app điều gì về certificate pinning?',
      options: ['Dựa vào bước kiểm tra TLS bình thường và tránh pin trừ khi có nhu cầu cụ thể', 'Pin mọi certificate, và chỉ thêm pin mới vào app khi có người dùng báo lỗi kết nối', 'Pin và không bao giờ cập nhật app', 'Pin certificate rồi tắt các bước kiểm tra TLS bình thường, vì pinning đã thay thế chúng rồi'],
      explain: 'Pinning thêm rủi ro về tính sẵn sàng: app hỏng khi chứng chỉ đổi.',
    },
    'pinning-b': {
      question: 'Rủi ro chính khi pin chứng chỉ trong mobile app là gì?',
      options: ['Khi chứng chỉ đổi, app ngừng hoạt động cho tới khi người dùng cập nhật', 'Pinning tắt mã hóa', 'Pinning để private key nằm ngay trong app, nên ai cũng chép được nó ra từ đó', 'Request nào cũng chậm hơn, vì app phải tải lại certificate đó thêm một lần nữa'],
      explain: 'Rủi ro về tính sẵn sàng đó là lý do phần lớn app nên tránh pin.',
    },
  },
  code: {},
  explain: {
    'cert-error-prod': {
      question: 'Một đồng đội nói: “Lời gọi API thanh toán lỗi chứng chỉ, tôi đặt verify=False để kịp phát hành.” Bạn nói gì và làm gì?',
      points: [
        'Giải thích rủi ro: verify=False chấp nhận mọi chứng chỉ, nên kẻ đứng giữa đọc và sửa được dữ liệu thanh toán',
        'Tìm nguyên nhân thật: chứng chỉ hết hạn hoặc sai tên, thiếu chứng chỉ trung gian, một proxy, hoặc bộ CA cũ',
        'Sửa nguyên nhân đó: cập nhật bộ CA, trỏ tới đúng file CA, hoặc nhờ nhà cung cấp sửa chuỗi',
        'Tìm trong code những chỗ khác đã tắt xác minh',
        'Thêm test hoặc luật lint để verify=False không thể được merge lại',
      ],
      answer: 'Tôi sẽ nói không, vì verify=False khiến client chấp nhận mọi chứng chỉ, nên bất kỳ ai trên đường đi cũng có thể đọc và sửa request thanh toán mà không ai nhận ra. Sau đó tôi xem lỗi thật: chứng chỉ hết hạn hoặc sai tên ở phía nhà cung cấp, thiếu chứng chỉ trung gian, một proxy của công ty ký lại traffic, hoặc bộ CA cũ trên server của chúng ta. Cách sửa là cập nhật bộ CA, truyền đúng file CA với verify="path", hoặc nhờ nhà cung cấp sửa chuỗi của họ. Tôi cũng tìm trong code những chỗ khác đã tắt xác minh, và thêm một luật lint hoặc test chặn verify=False và các cờ tương tự khỏi bị merge.',
    },
  },
  primers: {},
}

export const CYBER_NETWORK_DEFENSE_TEST_VI: TestVi = {
  choice: {
    'default-deny': {
      question: 'Mặc định an toàn cho firewall chiều vào là gì?',
      options: ['Từ chối tất cả, rồi chỉ cho phép các port dịch vụ cần', 'Cho phép tất cả, rồi chặn từng kẻ tấn công ngay khi bạn biết địa chỉ của nó', 'Cho phép mọi thứ đến từ trong nước, và chặn toàn bộ phần còn lại của thế giới', 'Không cần firewall nếu app có mật khẩu'],
      explain: '[[firewall|Firewall]] mặc định từ chối giữ các dịch vụ bị quên luôn đóng.',
    },
    'default-deny-b': {
      question: 'Firewall có hai luật: cho port 443 từ mọi nơi, và cho port 22 từ văn phòng. Một gói tới port 22 từ internet. Chuyện gì xảy ra?',
      options: ['Bị bỏ: không luật nào khớp, nên áp dụng mặc định từ chối', 'Nó được cho qua: luật đầu tiên cho mọi người vào, nên luật thứ hai không được đọc tới', 'Nó được cho qua, vì port 22 có xuất hiện trong một trong hai luật đó', 'Firewall hỏi admin'],
      explain: 'Luật được đọc theo thứ tự, luật khớp đầu tiên thắng; gói không khớp luật nào thì bị từ chối.',
    },
    'sensitive-ports': {
      question: 'Cái nào dưới đây nên vào được từ toàn bộ internet?',
      options: ['443 trên load balancer', '5432 trên server PostgreSQL', '6379 trên server Redis', '3389 remote desktop trên file server'],
      explain: 'Chỉ cửa vào công khai mới hướng ra internet. Database và port quản trị giữ private.',
    },
    'sensitive-ports-b': {
      question: 'Server Redis phải được các app server dùng. Luật nào đúng?',
      options: ['Cho 6379 chỉ từ security group của app server', 'Cho 6379 từ 0.0.0.0/0 kèm mật khẩu', 'Cho mọi port từ 0.0.0.0/0', 'Cho 6379 từ 0.0.0.0/0 vào ngày thường'],
      explain: 'Chỉ mở port cho đúng các nguồn cần nó.',
    },
    'segmentation': {
      question: 'Vì sao chia mạng thành các vùng có luật giữa chúng?',
      options: ['Để một server bị hack không vào được mọi thứ khác', 'Để mạng nhanh hơn, vì mỗi vùng mạng có ít traffic hơn', 'Vì DNS cần nó', 'Để tiết kiệm địa chỉ IP, vì vùng nào cũng dùng lại chúng được'],
      explain: '[[network segmentation|Phân vùng mạng]] giới hạn kẻ tấn công đi được bao xa.',
    },
    'segmentation-b': {
      question: 'Admin nên vào các server trong subnet private bằng cách nào?',
      options: ['Qua VPN hoặc bastion host', 'Mở SSH ra internet', 'Cấp IP công khai cho mọi server', 'Qua website công khai'],
      explain: 'Một cửa vào được kiểm soát thì dễ bảo vệ và ghi log hơn.',
    },
    'dns-spoofing': {
      question: 'Kẻ tấn công đầu độc một resolver để bank.example trỏ tới IP của họ. Điều gì vẫn bảo vệ người dùng gõ địa chỉ?',
      options: ['TLS có kiểm tra chứng chỉ: kẻ tấn công không có chứng chỉ hợp lệ cho bank.example', 'Mật khẩu mạnh', 'Rate limiting', 'Không gì cả: một khi DNS đã sai thì trình duyệt không có cách nào phân biệt được hai trang đó với nhau'],
      explain: '[[dns spoofing|DNS spoofing]] đưa người dùng tới nhầm server, nhưng TLS bắt được bản giả.',
    },
    'dns-spoofing-b': {
      question: 'DNSSEC thêm gì cho DNS?',
      options: ['Chữ ký trên bản ghi, để resolver phát hiện câu trả lời giả', 'Mã hóa, để không ai trên mạng thấy được bạn đang tra cứu những tên miền nào', 'Tra cứu nhanh hơn, vì các câu trả lời được giữ trong cache lâu hơn trước', 'Một firewall'],
      explain: 'DNSSEC là chuyện tính xác thực của dữ liệu DNS, không phải sự riêng tư.',
    },
    'dns-exfil': {
      question: 'Vì sao bên phòng thủ theo dõi các truy vấn DNS có subdomain dài, trông ngẫu nhiên?',
      options: ['Malware có thể giấu dữ liệu và lệnh trong tên DNS', 'Tên dài chậm', 'Tên ngẫu nhiên làm hỏng DNSSEC và khiến resolver phải khởi động lại', 'Trình duyệt chặn chúng'],
      explain: 'DNS được cho phép gần như ở mọi nơi, nên nó thành một kênh ẩn.',
    },
    'dns-exfil-b': {
      question: 'Truy vấn DNS nào giống dữ liệu đang bị tuồn ra ngoài nhất?',
      options: ['x7f3k9q2m8z1w4p6v0b5n3j7h2.files.evil.example', 'www.google.com', 'mail.company.example', 'api.github.com'],
      explain: 'Một subdomain dài, trông ngẫu nhiên có thể chở dữ liệu bị đánh cắp; entropy cao là dấu hiệu cảnh báo.',
    },
    'ddos': {
      question: 'Cách phòng thủ hiệu quả nhất trước một đợt DDoS lớn là gì?',
      options: ['Một CDN hoặc dịch vụ chống DDoS phía trước, giấu IP thật của server', 'Một server lớn hơn hẳn, để nó tự mình trả lời được hết mọi request giả gửi tới', 'Tắt HTTPS', 'Một luật firewall ngay trên server để chặn thủ công từng địa chỉ IP đang tấn công'],
      explain: '[[ddos|DDoS]] đến từ hàng nghìn IP; nó phải được hứng trước khi tới bạn.',
    },
    'ddos-b': {
      question: 'Vì sao chặn một IP là vô ích trước DDoS?',
      options: ['Traffic đến từ hàng nghìn máy cùng lúc', 'Không chặn được IP', 'DDoS không dùng IP', 'Một firewall chỉ giữ được đúng một địa chỉ bị chặn trong cùng một lúc'],
      explain: 'Phân tán nghĩa là nhiều nguồn; bạn cần năng lực xử lý phía trước, như một CDN.',
    },
  },
  code: {},
  explain: {
    'network-layout': {
      question: 'Thiết kế mạng cho một web shop có load balancer, app server và database PostgreSQL trên cloud. Bạn đặt những luật nào?',
      points: [
        'Chỉ load balancer là công khai: 443, và 80 chỉ để chuyển hướng sang HTTPS',
        'App server trong subnet private, chỉ nhận traffic từ load balancer',
        'Database trong subnet private riêng, port 5432 chỉ từ app server',
        'Truy cập quản trị (SSH) chỉ qua VPN hoặc bastion host, không bao giờ mở 22 cho 0.0.0.0/0',
        'Giới hạn traffic đi ra, đặt CDN/chống DDoS phía trước và ghi log DNS và firewall',
      ],
      answer: 'Tôi để load balancer là cửa vào công khai duy nhất, ở 443, với 80 chỉ mở để chuyển hướng sang HTTPS. App server nằm trong subnet private, security group của nó chỉ nhận traffic từ group của load balancer. PostgreSQL có subnet private riêng và chỉ nhận 5432 từ app server, không gì khác. SSH không bao giờ mở ra internet: admin vào qua VPN hoặc bastion host, và mọi luật đều bắt đầu từ mặc định từ chối. Traffic đi ra từ server bị giới hạn ở đúng thứ nó cần, điều này cũng làm SSRF và các lời gọi của malware khó hơn. Phía trước tất cả tôi đặt một CDN có chống DDoS, và giữ log firewall và DNS để phát hiện sự cố.',
    },
  },
  primers: {},
}

export const CYBER_LEAST_PRIVILEGE_TEST_VI: TestVi = {
  choice: {
    'iam-idea': {
      question: 'IAM trả lời hai câu hỏi nào cho mỗi request?',
      options: ['Bạn là ai, và bạn có được làm việc này không?', 'Mạng nhanh thế nào, và có mã hóa không?', 'Server nào gần nhất, và nó có khỏe không?', 'Mật khẩu nào mạnh nhất, và nó đã được hash chưa?'],
      explain: '[[iam|IAM]] gồm authentication (ai) và authorization (bạn được làm gì).',
    },
    'iam-idea-b': {
      question: 'Authentication và authorization: cái nào là cái nào?',
      options: ['Authentication kiểm tra bạn là ai; authorization kiểm tra bạn được làm gì', 'Authentication kiểm tra bạn được làm gì; authorization kiểm tra bạn là ai', 'Chúng là hai tên của cùng một bước kiểm tra', 'Cả hai chỉ kiểm tra mật khẩu'],
      explain: 'IAM làm cả hai: trước là ai, sau là được làm gì.',
    },
    'explicit-deny': {
      question: 'Một role có Allow s3:* trên backups/* và Deny s3:DeleteObject trên backups/*. Nó thử xóa backups/db.gz. Chuyện gì xảy ra?',
      options: ['Bị từ chối: Deny tường minh luôn thắng', 'Được phép: Allow rộng hơn', 'Được phép, vì Allow đứng trước', 'Tùy vào ai đã tạo role'],
      explain: 'Trong một [[iam policy|IAM policy]], Deny tường minh lấn át mọi Allow.',
    },
    'explicit-deny-b': {
      question: 'Một policy chỉ có Allow s3:GetObject trên reports/*. Một request đọc backups/db.gz. Kết quả?',
      options: ['Bị từ chối: không có gì cho phép, nên mặc định là từ chối', 'Được phép: một câu Allow cho S3 là mở ra mọi thư mục của bucket đó', 'Được phép: vì không có câu lệnh Deny nào cho thư mục backups cả', 'Tùy dung lượng file'],
      explain: 'Thứ gì [[iam policy|IAM policy]] không cho phép thì mặc định bị từ chối.',
    },
    'temp-credentials': {
      question: 'Vì sao một service trên server cloud nên dùng role thay vì access key trong file cấu hình?',
      options: ['Credential của role tự hết hạn, và không có key dùng lâu dài nào để lộ', 'Role làm lời gọi API nhanh hơn', 'Access key không gọi được API của cloud', 'Role thì không cần quyền nào cả, nên không có policy nào để bạn có thể viết sai được'],
      explain: '[[temporary credentials|Credential tạm thời]] hết hạn, thường trong vòng một giờ, và nền tảng tự đưa cho bạn.',
    },
    'temp-credentials-b': {
      question: 'Con người nên vào console của cloud bằng cách nào?',
      options: ['Single sign-on có MFA, nhận một role', 'Một mật khẩu admin dùng chung', 'Access key dùng lâu dài của riêng họ', 'Tài khoản root'],
      explain: 'Con người nhận quyền ngắn hạn qua SSO, không có key riêng.',
    },
    'wildcards': {
      question: 'Một job chỉ đọc file trong reports/. Câu lệnh nào theo đúng least privilege?',
      options: ['Allow s3:GetObject trên reports/*', 'Allow s3:* trên *', 'Allow * trên reports/*', 'Allow s3:GetObject trên *'],
      explain: 'Một action, chỉ trên đúng resource job cần: [[least privilege]].',
    },
    'wildcards-b': {
      question: 'Vì sao Allow s3:* trên * nguy hiểm?',
      options: ['Nó cho phép mọi hành động S3 trên mọi bucket, kể cả xóa', 'Nó cho phép đọc mọi file, nhưng không bao giờ sửa hay xóa được file nào', 'Nó làm mọi request chậm đi, vì phải kiểm tra qua tất cả các bucket', 'Nó sai cú pháp policy'],
      explain: 'Wildcard cho nhiều hơn hẳn mức công việc cần, phá vỡ [[least privilege]].',
    },
    'rbac': {
      question: 'Vì sao cấp quyền cho role hay nhóm thay vì cho từng người dùng?',
      options: ['Khi ai đó chuyển đội, bạn chỉ cần đổi nhóm của họ', 'Các nhà cung cấp cloud không cho một người dùng riêng lẻ có quyền nào cả', 'Mỗi nhóm có mật khẩu riêng, nên người dùng không cần mật khẩu nữa', 'Nó tắt MFA'],
      explain: '[[rbac|RBAC]] gắn quyền với công việc, không với con người.',
    },
    'rbac-b': {
      question: 'Vì sao tách production sang tài khoản cloud riêng với development?',
      options: ['Một sai sót hay một key bị đánh cắp ở dev không chạm được dữ liệu production', 'Nó luôn rẻ hơn', 'Production không cần IAM', 'Tài khoản development chạy trên máy chậm hơn và sẽ làm chậm cả production'],
      explain: 'Tài khoản riêng là bức tường cứng giữa các môi trường.',
    },
    'access-review': {
      question: 'Một access key không được dùng 200 ngày. Bạn nên làm gì?',
      options: ['Gỡ nó đi (hoặc vô hiệu hóa trước, rồi gỡ)', 'Giữ lại phòng khi có người cần', 'Chia sẻ nó cho cả nhóm', 'Cấp thêm quyền cho nó'],
      explain: 'Key không dùng là rủi ro mà không có lợi ích. Quyền chỉ giảm khi có người gỡ bớt.',
    },
    'access-review-b': {
      question: 'Một lập trình viên cần quyền admin trên production một lần, trong một giờ. Cách tốt nhất là gì?',
      options: ['Quyền just-in-time: có duyệt, có ghi log và tự động gỡ', 'Cấp admin vĩnh viễn cho đỡ mất thời gian', 'Chia sẻ mật khẩu root', 'Thêm họ vào nhóm admin và cố nhớ để gỡ sau'],
      explain: 'Quyền có thời hạn chặn privilege creep ngay từ đầu.',
    },
  },
  code: {},
  explain: {
    'cloud-access-design': {
      question: 'Bạn thiết lập quyền AWS cho 8 kỹ sư và 3 service: một API, một job báo cáo chạy hằng đêm và một deploy pipeline. Bạn áp dụng least privilege thế nào?',
      points: [
        'Con người đăng nhập qua SSO có MFA và nhận role; không ai có access key riêng',
        'Mỗi service có role riêng chỉ với các action và resource nó cần (job báo cáo chỉ đọc reports/)',
        'Production là một tài khoản riêng; quyền ghi ở đó chỉ cho vài người, qua duyệt just-in-time',
        'Deploy pipeline dùng credential ngắn hạn (ví dụ OIDC từ CI), không dùng key lưu sẵn',
        'Review quyền thường xuyên, gỡ role và key không dùng, và cảnh báo khi tài khoản root được dùng hay khi IAM thay đổi',
      ],
      answer: 'Các kỹ sư đăng nhập qua single sign-on có MFA và nhận role, nên không ai có access key riêng. Mỗi service có role riêng: API đọc và ghi được bảng và bucket của nó, job báo cáo chỉ đọc được các file trong reports/, và deploy pipeline chỉ cập nhật được những service nó deploy. Tôi tách production sang tài khoản riêng với development, cho phần lớn kỹ sư quyền chỉ đọc ở đó, và cho họ quyền ghi trong vài giờ qua một bước duyệt có ghi log. Pipeline nhận credential ngắn hạn từ nhà cung cấp CI (OIDC) thay vì một key lưu sẵn. Mỗi quý chúng tôi review quyền, gỡ role và key không còn dùng, và cảnh báo khi tài khoản root được dùng hay khi IAM thay đổi.',
    },
  },
  primers: {},
}

export const CYBER_SECRETS_SUPPLY_CHAIN_TEST_VI: TestVi = {
  choice: {
    'secrets-in-git': {
      question: 'Một mật khẩu bị commit, rồi bị xóa ở commit kế tiếp. Điều gì đúng?',
      options: ['Nó vẫn nằm trong lịch sử git và trong mọi bản clone', 'Nó đã biến mất, vì commit mới nhất không còn chứa mật khẩu đó nữa', 'Git mã hóa các dòng đã xóa, nên bây giờ không ai đọc được nó nữa', 'Chỉ admin GitHub mới thấy được'],
      explain: 'Git giữ mọi phiên bản. Xóa dòng chỉ giấu nó khỏi phiên bản mới nhất.',
    },
    'secrets-in-git-b': {
      question: 'Vì sao bot quét các repo GitHub công khai suốt ngày?',
      options: ['Để tìm secret như key cloud, thường chỉ vài phút sau khi push', 'Để đếm sao', 'Để sửa lỗi miễn phí rồi gửi cho chủ repo một pull request chứa thay đổi đó', 'Chỉ để kiểm tra giấy phép'],
      explain: 'Key trong repo công khai bị tìm ra rất nhanh; hãy coi như nó đã bị chép.',
    },
    'secrets-manager': {
      question: 'Một app production nên lấy mật khẩu database từ đâu?',
      options: ['Từ biến môi trường hoặc một secrets manager lúc khởi động', 'Từ một hằng số trong source code, ở một repo mà chỉ có đội của bạn mở được', 'Từ một ghi chú trong README, để lập trình viên mới tìm ra nó thật nhanh', 'Từ lịch sử git'],
      explain: '[[secrets manager|Secrets manager]] còn kiểm soát ai được đọc secret và ghi log mỗi lần đọc.',
    },
    'secrets-manager-b': {
      options: ['missing', 'None', 'API_KEY', 'Error'],
      explain: 'get trả về giá trị mặc định khi biến chưa được đặt.',
    },
    'rotate-first': {
      question: 'Một API key bị lộ trong repo công khai. Bước đầu tiên là gì?',
      options: ['Thu hồi nó và cấp key mới', 'Xóa commit', 'Chuyển repo sang private', 'Chờ xem có ai dùng nó không'],
      explain: 'Key có thể đã bị chép, nên chỉ thu hồi mới làm nó vô dụng.',
    },
    'rotate-first-b': {
      question: 'Sau khi đổi một key bị lộ, bạn kiểm tra gì tiếp theo?',
      options: ['Log, xem key đã làm gì trong thời gian bị lộ', 'Không gì cả, đổi key là sửa được hết', 'Key dài bao nhiêu', 'Repo có README không'],
      explain: 'Đổi key chặn việc dùng sau này; log cho thấy việc đã dùng trước đó.',
    },
    'supply-chain': {
      question: 'Tấn công chuỗi cung ứng là gì?',
      options: ['Tấn công bạn qua phần mềm bạn phụ thuộc vào, như một package bị chiếm', 'Đánh cắp xe tải giao hàng', 'Gửi thật nhiều traffic tới các nhà cung cấp của bạn khiến đơn hàng của bạn tới quá trễ', 'Tấn công các form trên trang của bạn bằng câu SQL mà chính đội của bạn không kiểm tra'],
      explain: '[[supply chain attack|Tấn công chuỗi cung ứng]] lợi dụng sự tin tưởng bạn dành cho dependency.',
    },
    'supply-chain-b': {
      question: 'Trong vụ backdoor xz utils (CVE-2024-3094), kẻ tấn công vào bằng cách nào?',
      options: ['Bằng cách lấy lòng tin làm maintainer trong nhiều năm rồi giấu backdoor vào các bản phát hành', 'Bằng SQL injection ở trang tải về, nhờ đó thay file gốc bằng một file khác hẳn', 'Bằng cách đoán ra mật khẩu SSH của build server rồi sửa các file ở trên đó vào ban đêm', 'Bằng một đợt DDoS'],
      explain: 'Cuộc tấn công đi qua chính dự án, không qua server của nạn nhân.',
    },
    'typosquatting': {
      question: 'Một package tên reqeusts xuất hiện trong một pull request. Vì sao phải lo?',
      options: ['Nó có thể là typosquat: một package độc hại có tên lệch một lỗi gõ so với requests', 'Có lẽ nó là phiên bản mới nhất của requests, mà bản mới thì có thể có thêm lỗi mới', 'Python tự sửa lại cái tên đó, nên cùng một package sẽ bị cài vào máy tới hai lần liền', 'Lỗi gõ làm package chậm hơn'],
      explain: '[[typosquatting|Typosquatting]] chờ ai đó gõ nhầm một cái tên phổ biến.',
    },
    'typosquatting-b': {
      question: 'Cách nào giảm rủi ro cài phải package typosquatting?',
      options: ['Chép đúng tên từ tài liệu chính thức và ghim phiên bản trong lock file', 'Cài thật nhanh trước khi tên package đổi', 'Luôn chạy pip install bằng sudo', 'Ưu tiên package có tên ngắn'],
      explain: 'Tên chính xác và phiên bản được ghim giúp package gõ nhầm hoặc bị đánh tráo không lọt vào.',
    },
    'lock-file': {
      question: 'Cài từ lock file có hash bảo vệ bạn khỏi điều gì?',
      options: ['Nhận một phiên bản khác hoặc đã bị đổi so với bản bạn đã test', 'Mọi lỗi có trong package, vì từng hash đều đã được chính tác giả kiểm tra', 'Secret nằm trong chính code của bạn, vì lock file quét luôn cả repo của bạn nữa', 'Tải xuống chậm'],
      explain: '[[lock file|Lock file]] ghim đúng phiên bản; hash từ chối file đã bị đổi.',
    },
    'lock-file-b': {
      question: 'SBOM là gì?',
      options: ['Danh sách mọi thành phần và phiên bản phần mềm của bạn phát hành kèm', 'Một luật firewall', 'Danh sách mọi secret mà phần mềm của bạn cần có trước khi nó khởi động được', 'Một framework test'],
      explain: '[[sbom|SBOM]] trả lời “chúng ta có bị ảnh hưởng không?” khi có CVE mới.',
    },
  },
  code: {},
  explain: {
    'dependency-policy': {
      question: 'Nhóm của bạn thêm package npm thoải mái và chưa bao giờ ghim phiên bản. Hãy thiết kế một chính sách giảm rủi ro chuỗi cung ứng.',
      points: [
        'Commit lock file và cài bằng npm ci trong CI, để mỗi bản build dùng đúng các phiên bản đã test',
        'Review dependency mới trước khi thêm: maintainer, mức độ phổ biến, script lúc cài, lỗi gõ tên',
        'Chạy quét lỗ hổng tự động và pull request cập nhật (Dependabot, npm audit)',
        'Giữ một SBOM để trả lời nhanh “chúng ta có bị ảnh hưởng không?” khi có CVE mới',
        'Chỉ cấp cho CI những secret nó cần, và quét secret trong code và lịch sử',
      ],
      answer: 'Trước tiên tôi commit package-lock.json và bắt CI cài bằng npm ci, để mỗi bản build dùng đúng các phiên bản đã test và một bản phát hành xấu mới không lọt vào được. Thêm một dependency trở thành một bước review nhỏ: ai maintain nó, bao nhiêu dự án dùng nó, nó có chạy script lúc cài không, và tên có phải là lỗi gõ của một package phổ biến không. Dependabot hay npm audit chạy trên mọi pull request và mở pull request cập nhật, chúng tôi merge sau khi test qua thay vì nhảy mù quáng lên bản mới nhất. Chúng tôi sinh SBOM cho mỗi bản phát hành để kiểm tra trong vài phút xem một CVE mới có ảnh hưởng không. Và CI chỉ nhận những secret mỗi job cần, với secret scanning trên repository.',
    },
  },
  primers: {},
}

export const CYBER_LOGGING_DETECTION_TEST_VI: TestVi = {
  choice: {
    'what-to-log': {
      question: 'Sự kiện nào quan trọng nhất cần ghi log cho bảo mật?',
      options: ['Role của một người dùng bị đổi thành admin', 'Một file CSS được trả về', 'Một health check trả về 200', 'Trang chủ được cache'],
      explain: 'Đổi quyền là việc kẻ tấn công làm sau khi vào được, nên phải được ghi log.',
    },
    'what-to-log-b': {
      question: 'Bộ trường nào tốt nhất cho một sự kiện đăng nhập?',
      options: ['Thời gian UTC, người dùng, IP nguồn, kết quả, request id', 'Người dùng và mật khẩu', 'Chỉ thời gian', 'Toàn bộ HTTP request kể cả cookie'],
      explain: 'Khi nào, ai, cái gì và ở đâu, không có secret.',
    },
    'never-log': {
      question: 'Giá trị nào không bao giờ được xuất hiện trong log?',
      options: ['Mật khẩu gõ lúc đăng nhập, kể cả mật khẩu sai', 'User id', 'IP nguồn', 'Thời gian UTC'],
      explain: 'Log được nhiều người và công cụ đọc; mật khẩu, token và session id phải nằm ngoài log.',
    },
    'never-log-b': {
      options: ["{'user': 'an', 'token': '[REDACTED]'}", "{'user': 'an', 'token': 'abc123'}", "{'user': '[REDACTED]', 'token': '[REDACTED]'}", "{'token': '[REDACTED]'}"],
      explain: 'Chỉ các key trong SENSITIVE bị thay; các key khác giữ nguyên.',
    },
    'structured-logs': {
      question: 'Vì sao viết log dưới dạng JSON với tên trường cố định?',
      options: ['Công cụ tìm và đếm được sự kiện, như event=login AND success=false', 'Các dòng JSON đều được mã hóa, nên kẻ tấn công ở trên server không đọc được dòng nào', 'JSON lúc nào cũng nhỏ hơn văn bản thường, nên lưu log nhiều năm sẽ tốn ít tiền hơn', 'Trình duyệt cần nó'],
      explain: 'Log có cấu trúc biến câu hỏi thành truy vấn.',
    },
    'structured-logs-b': {
      options: ['{"event": "login", "success": false}', "{'event': 'login', 'success': False}", '{"event": "login", "success": False}', 'event=login success=False'],
      explain: 'json.dumps viết ra JSON: nháy kép và false viết thường.',
    },
    'siem-rules': {
      question: 'SIEM làm gì?',
      options: ['Gom log về một chỗ và báo động theo các luật', 'Mã hóa database và cất các khóa ở một nơi khác an toàn hơn', 'Chặn mọi traffic', 'Thay thế firewall và chặn traffic xấu trước khi nó tới được hệ thống'],
      explain: '[[siem|SIEM]] là nơi log trở thành cảnh báo.',
    },
    'siem-rules-b': {
      question: 'Luật phát hiện nào bắt được việc đoán mật khẩu trên một tài khoản?',
      options: ['Từ năm lần đăng nhập sai trở lên cho một người dùng trong vòng năm phút', 'Mọi lần đăng nhập thành công từ một địa chỉ mà người dùng từng dùng trước đây', 'Mọi request tới trang chủ mà mất nhiều hơn năm giây mới trả lời xong', 'Mọi dòng log có địa chỉ IP'],
      explain: 'Một luật tốt khớp với cuộc tấn công và rất ít thứ khác.',
    },
    'false-positive': {
      question: 'Nhóm nhận 500 cảnh báo mỗi ngày và bỏ qua phần lớn. Hiện tượng này gọi là gì?',
      options: ['Alert fatigue', 'Defense in depth', 'Least privilege', 'Rate limiting'],
      explain: 'Quá nhiều [[false positive]] gây ra [[alert fatigue]], và cảnh báo thật bị bỏ lỡ.',
    },
    'false-positive-b': {
      question: 'Indicator of compromise là gì?',
      options: ['Một dấu hiệu thấy trong một cuộc tấn công, như IP, tên miền hay hash file đã biết là xấu', 'Một mật khẩu đủ dài để chống lại được tấn công brute force trong nhiều năm liền', 'Một luật firewall', 'Một cảnh báo hóa ra là báo nhầm sau khi đã có người xem xét kỹ lại nó'],
      explain: '[[indicator of compromise|IoC]] giúp luật khớp với các cuộc tấn công đã biết.',
    },
    'log-protection': {
      question: 'Vì sao gửi log sang một kho riêng, chỉ ghi thêm?',
      options: ['Kẻ tấn công trên server không xóa hay sửa được chúng', 'Ghi trên máy chậm hơn', 'Log chỉ ghi thêm không cần timestamp', 'Để lập trình viên sửa được log về sau mà không làm chậm server'],
      explain: '[[audit log|Audit log]] mà app server không sửa được giữ lại bằng chứng.',
    },
    'log-protection-b': {
      question: 'Vì sao giữ đồng hồ các server đồng bộ và ghi log theo UTC?',
      options: ['Để sự kiện từ các server khác nhau khớp vào một timeline', 'UTC an toàn hơn', 'Nó làm log ngắn hơn', 'NTP mã hóa log'],
      explain: 'Một cuộc điều tra ghép log từ nhiều nơi theo thời gian.',
    },
  },
  code: {},
  explain: {
    'detect-takeover': {
      question: 'Bạn phát hiện việc bị chiếm tài khoản từ log của web app thế nào?',
      points: [
        'Ghi log mọi lần đăng nhập với thời gian UTC, người dùng, IP, user agent, kết quả và có dùng MFA không, dưới dạng JSON có cấu trúc',
        'Gửi log tới một SIEM hoặc kho trung tâm mà app server không sửa được',
        'Luật cho chính lần đăng nhập: nhiều lần sai rồi thành công, quốc gia hay thiết bị mới, hai quốc gia quá xa nhau trong thời gian ngắn',
        'Luật cho những gì xảy ra sau đăng nhập: đổi mật khẩu, email hay MFA, tải xuống lớn bất thường',
        'Tinh chỉnh luật để ít false positive, và gán cho mỗi cảnh báo mức nghiêm trọng và bối cảnh',
      ],
      answer: 'Tôi bảo đảm mỗi lần đăng nhập ghi một sự kiện JSON với thời gian UTC, user id, IP, user agent, kết quả và có dùng MFA không, và các sự kiện này đi thẳng tới một kho trung tâm mà app server không sửa được. Trên đó tôi viết luật cho chính lần đăng nhập: thành công ngay sau nhiều lần sai, đăng nhập từ quốc gia mới hay thiết bị mới, và hai lần đăng nhập từ hai quốc gia quá xa nhau so với khoảng thời gian giữa chúng. Việc chiếm tài khoản cũng lộ ra sau đó, nên tôi thêm luật cho việc đổi email, mật khẩu hay phương thức MFA ngay sau một lần đăng nhập từ thiết bị mới, và cho lượng tải xuống vượt xa mức bình thường của người dùng. Rồi tôi chạy các luật trên dữ liệu cũ, tinh chỉnh tới khi số cảnh báo đủ ít để đọc, và gán cho mỗi cảnh báo mức nghiêm trọng cùng link tới các sự kiện gần đây của người dùng.',
    },
  },
  primers: {},
}

export const CYBER_INCIDENT_RESPONSE_TEST_VI: TestVi = {
  choice: {
    'ir-phases': {
      question: 'Thứ tự nào theo đúng vòng đời ứng phó sự cố của NIST?',
      options: ['Chuẩn bị; phát hiện và phân tích; ngăn chặn, loại bỏ và khôi phục; hoạt động sau sự cố', 'Phát hiện và phân tích; chuẩn bị; hoạt động sau sự cố; ngăn chặn, loại bỏ và khôi phục hệ thống', 'Phát hiện; postmortem; chuẩn bị; khôi phục', 'Ngăn chặn; chuẩn bị; postmortem; phát hiện'],
      explain: '[[incident response|Ứng phó sự cố]] bắt đầu từ rất lâu trước sự cố, bằng việc chuẩn bị.',
    },
    'ir-phases-b': {
      question: 'Trong mô hình PICERL của SANS, chữ L là gì?',
      options: ['Lessons learned', 'Logging', 'Lockout', 'Least privilege'],
      explain: 'Preparation, Identification, Containment, Eradication, Recovery, Lessons learned.',
    },
    'preparation': {
      question: 'Việc nào thuộc phần chuẩn bị, trước mọi sự cố?',
      options: ['Runbook, danh sách trực và một cách liên lạc vẫn dùng được nếu email bị xâm nhập', 'Xóa sạch server bị hack', 'Bản postmortem, kèm timeline và danh sách các việc mà cả đội đã thống nhất sẽ làm', 'Chặn địa chỉ IP của kẻ tấn công và đổi lại toàn bộ những mật khẩu đã bị đánh cắp'],
      explain: '[[runbook|Runbook]] và danh bạ liên hệ được viết trước khi bạn cần chúng.',
    },
    'preparation-b': {
      question: 'Runbook là gì?',
      options: ['Hướng dẫn ngắn, từng bước cho một tình huống hay gặp, viết trước khi nó xảy ra', 'Bản ghi mọi câu lệnh đã được chạy trên server trong suốt sự cố nghiêm trọng gần đây nhất', 'Danh sách kẻ tấn công', 'Lịch backup'],
      explain: 'Lúc 2 giờ sáng, một checklist tốt hơn trí nhớ.',
    },
    'evidence': {
      question: 'Vì sao chụp snapshot một server bị hack trước khi dựng lại nó?',
      options: ['Snapshot giữ bằng chứng cho thấy kẻ tấn công vào bằng cách nào và đã làm gì', 'Bản snapshot xóa malware đi, nên có thể dùng lại server đó ngay lập tức', 'Nó làm server nhanh hơn', 'Luật cấm dựng lại server'],
      explain: 'Xóa sạch trước sẽ phá mất dấu vết bạn cần để bịt lỗ hổng.',
    },
    'evidence-b': {
      question: 'Bạn dựng dòng thời gian của sự cố từ log. Sắp xếp các sự kiện thế nào?',
      options: ['Theo thời gian, sớm nhất trước, để thấy cuộc tấn công diễn ra ra sao', 'Theo mức nghiêm trọng của từng cái, sự kiện tệ nhất thì đứng đầu', 'Theo tên host, để các sự kiện của cùng một server nằm cạnh nhau', 'Theo người báo cáo'],
      explain: 'Dòng thời gian theo thứ tự cho thấy điểm vào đầu tiên và từng bước sau đó.',
    },
    'containment': {
      question: 'Malware đang lan từ một laptop. Việc gì làm trước?',
      options: ['Ngăn chặn: cô lập laptop khỏi mạng', 'Viết bản postmortem, trong lúc mọi người vẫn còn nhớ rõ sự việc', 'Khôi phục mọi laptop trong văn phòng từ bản backup của đêm hôm qua', 'Tìm xem ai có lỗi'],
      explain: '[[containment|Ngăn chặn]] giữ cho thiệt hại không lớn thêm.',
    },
    'containment-b': {
      question: 'Bước nào là ngăn chặn sau khi một access key bị lộ?',
      options: ['Vô hiệu hóa key và kết thúc các session của nó', 'Viết postmortem', 'Mua server mới', 'Xóa mọi log'],
      explain: 'Ngăn chặn làm key không còn dùng được nữa.',
    },
    'eradicate-before-recover': {
      question: 'Vì sao phải tìm ra lối vào trước khi khôi phục dịch vụ?',
      options: ['Nếu không, kẻ tấn công quay lại đúng đường đó', 'Khôi phục mất quá nhiều thời gian', 'Backup cần lối vào mới chạy được', 'Chỉ cần cho bản báo cáo'],
      explain: 'Loại bỏ là bịt lỗ hổng; khôi phục mà không làm bước đó là mời một cuộc tấn công thứ hai.',
    },
    'eradicate-before-recover-b': {
      question: 'Khôi phục (recovery) trong ứng phó sự cố nghĩa là gì?',
      options: ['Chạy lại dịch vụ từ hệ thống hay backup sạch và theo dõi sát', 'Xóa log', 'Tìm ra người đã gây ra sự cố và gỡ bỏ mọi quyền truy cập của người đó khỏi hệ thống', 'Trả tiền cho kẻ tấn công'],
      explain: 'Khôi phục đến sau khi nguyên nhân đã được gỡ bỏ.',
    },
    'postmortem': {
      question: 'Điều gì làm một postmortem blameless?',
      options: ['Nó tìm nguyên nhân trong hệ thống và quy trình, không trong người đã phạm sai sót', 'Nó bỏ qua nguyên nhân gốc, để không ai trong đội phải cảm thấy mình có trách nhiệm về sự cố', 'Nó được giữ bí mật', 'Nó nêu tên người đã gây ra lỗi, nhưng chỉ được chia sẻ trong nội bộ của đội mà thôi'],
      explain: '[[blameless postmortem|Blameless postmortem]] khiến người ta báo sai sót sớm.',
    },
    'postmortem-b': {
      question: 'Theo GDPR, vụ lộ dữ liệu cá nhân nên được báo cho cơ quan quản lý trong thời hạn nào, nếu khả thi?',
      options: ['Trong vòng 72 giờ kể từ khi biết', 'Trong vòng 30 ngày', 'Chỉ khi có khách hàng khiếu nại', 'Trong vòng một năm'],
      explain: 'Điều 33 đặt 72 giờ, nên bộ phận pháp lý phải tham gia sớm.',
    },
  },
  code: {},
  explain: {
    'data-leak-response': {
      question: 'Một khách hàng báo rằng dữ liệu của họ từ app của bạn đang bị bán trên một diễn đàn. Hãy trình bày cách bạn ứng phó.',
      points: [
        'Tuyên bố sự cố, đặt mức nghiêm trọng, mở kênh riêng và bắt đầu timeline',
        'Kiểm tra mẫu dữ liệu: có thật là dữ liệu của bạn không, những trường nào, khách hàng nào, mới tới đâu',
        'Tìm nguồn và ngăn chặn: thu hồi key, khóa tài khoản, bịt lỗ hổng, giữ bằng chứng',
        'Loại bỏ và khôi phục, rồi theo dõi sát xem kẻ tấn công có quay lại không',
        'Báo cho khách hàng và cơ quan quản lý trong thời hạn luật định (GDPR: 72 giờ), và viết blameless postmortem với các việc cần làm',
      ],
      answer: 'Tôi tuyên bố sự cố ngay, gán mức nghiêm trọng cao, mở một kênh riêng và bắt đầu timeline. Sau đó chúng tôi kiểm tra mẫu: các bản ghi có khớp dữ liệu của mình không, có những trường và khách hàng nào, và bản ghi mới nhất là từ khi nào, điều đó cho biết đại khái vụ lộ xảy ra lúc nào. Với thông tin đó chúng tôi tìm nguồn trong log, ví dụ một key, một tài khoản admin hay một endpoint trả về quá nhiều dữ liệu. Chúng tôi ngăn chặn bằng cách thu hồi key và session và bịt lỗ hổng, nhưng chụp snapshot hệ thống và giữ log trước. Sau khi gỡ nguyên nhân chúng tôi khôi phục và theo dõi sát. Song song đó, bộ phận pháp lý quyết định việc thông báo: theo GDPR phải báo cho cơ quan quản lý trong vòng 72 giờ nếu khả thi, và báo cho khách hàng bị ảnh hưởng nếu rủi ro cao. Cuối cùng chúng tôi viết blameless postmortem với người phụ trách cho từng việc cần làm.',
    },
  },
  primers: {},
}

export const CYBER_SOCIAL_ENGINEERING_TEST_VI: TestVi = {
  choice: {
    'levers': {
      question: 'Một email viết: “Tài khoản của bạn sẽ bị đóng sau 1 giờ nếu bạn không xác nhận mật khẩu.” Nó dùng đòn bẩy nào?',
      options: ['Sự gấp gáp', 'Mã hóa', 'Least privilege', 'Rate limiting'],
      explain: '[[social engineering|Social engineering]] hối thúc người ta để họ không dừng lại kiểm tra.',
    },
    'levers-b': {
      question: 'Một người gọi nói họ là IT và cần mã MFA của bạn để sửa tài khoản. Đây là gì?',
      options: ['Pretexting qua điện thoại, một dạng social engineering', 'Một quy trình IT bình thường', 'Credential stuffing, vì họ vốn đã biết mật khẩu của bạn từ trước rồi', 'Một worm'],
      explain: 'Nhân viên IT thật không bao giờ cần mã MFA của bạn.',
    },
    'spear-phishing': {
      question: 'Spear phishing khác phishing thường ở điểm nào?',
      options: ['Nó nhắm vào một người với chi tiết thật đã tìm hiểu', 'Nó chỉ dùng SMS', 'Nó không bao giờ chứa link, chỉ có một số điện thoại để gọi tới', 'Nó được gửi tới hàng triệu người với cùng một nội dung đơn giản'],
      explain: '[[spear phishing|Spear phishing]] là [[phishing]] làm riêng cho một mục tiêu.',
    },
    'spear-phishing-b': {
      question: 'Đâu là dấu hiệu cảnh báo trong một email?',
      options: ['Yêu cầu bỏ qua quy trình bình thường vì việc gấp', 'Nó đến từ một đồng nghiệp về cuộc họp hai bên đã hẹn', 'Nó không có file đính kèm', 'Nó nói về một dự án bạn biết'],
      explain: 'Sức ép cộng với “bỏ qua quy trình” là mẫu kinh điển.',
    },
    'read-domain': {
      question: 'https://bank.example.login-check.example/ thuộc về trang nào?',
      options: ['login-check.example', 'bank.example', 'bank.example.login', 'example'],
      explain: 'Đọc tên miền từ bên phải: bank.example ở đây chỉ là tên một subdomain.',
    },
    'read-domain-b': {
      question: 'Link nào thật sự thuộc về bank.example?',
      options: ['https://login.bank.example/', 'https://bank.example.secure-login.example/', 'https://bank-example.com/', 'https://secure.example/bank.example'],
      explain: 'Đọc tên miền từ phải sang: chỉ login.bank.example kết thúc bằng bank.example.',
    },
    'lookalike': {
      question: 'Vì sao “bаnk.example” với chữ а Cyrillic lại nguy hiểm?',
      options: ['Nó trông giống bank.example nhưng là một tên miền khác mà kẻ tấn công có thể sở hữu', 'Trình duyệt chặn mọi tên miền không phải chữ Latin', 'Nó trỏ tới đúng ngân hàng thật, nhưng trình duyệt không mã hóa được một chữ cái Cyrillic', 'Chữ Cyrillic làm hỏng TLS, nên trang luôn được gửi đi mà không có lớp mã hóa nào'],
      explain: '[[lookalike domain|Tên miền giả]] đánh lừa mắt, không đánh lừa máy tính.',
    },
    'lookalike-b': {
      question: 'Cách nào bảo vệ tốt nhất trước tên miền giả mạo trên trang đăng nhập giả?',
      options: ['Passkey hoặc khóa bảo mật, vì chúng tự kiểm tra tên miền thật', 'Nhìn thật kỹ từng chữ cái trong địa chỉ mỗi khi chuẩn bị gõ mật khẩu vào', 'Biểu tượng ổ khóa trên thanh địa chỉ, vì trang giả thì không xin được certificate', 'Mã SMS'],
      explain: 'Con người dễ bỏ sót một chữ bị tráo; [[passkey]] không hoạt động trên tên miền nó không được tạo cho.',
    },
    'bec-verify': {
      question: 'Một email từ nhà cung cấp yêu cầu bạn chuyển khoản tháng này vào một tài khoản ngân hàng mới. Bạn làm gì?',
      options: ['Gọi nhà cung cấp theo số đã có trong hồ sơ trước khi đổi bất cứ gì', 'Trả lời email để xác nhận', 'Trả nhanh để tránh phí trễ hạn', 'Gọi vào số điện thoại trong chữ ký của chính email đó và hỏi xem có đúng không'],
      explain: '[[business email compromise|BEC]] bị đánh bại bằng cách kiểm tra qua một kênh kẻ tấn công không kiểm soát.',
    },
    'bec-verify-b': {
      question: 'Vì sao bộ lọc spam thường bỏ sót business email compromise?',
      options: ['Email thường không có link hay malware, chỉ có một yêu cầu thuyết phục', 'Những email này được mã hóa, nên bộ lọc không đọc được chút nội dung nào', 'Bộ lọc được cài đặt để bỏ qua mọi email có tên người gửi là quản lý', 'BEC chỉ đến qua SMS'],
      explain: 'Không có gì kỹ thuật để bắt, nên cách phòng thủ là một quy trình.',
    },
    'phishing-resistant-mfa': {
      question: 'Loại MFA nào chặn được một trang phishing giả đăng nhập thay người dùng?',
      options: ['Passkey hoặc khóa bảo mật, vì nó gắn với tên miền thật', 'Mã SMS', 'Mã TOTP, vì nó đổi mới sau mỗi 30 giây và không thể dùng lại được', 'Một câu hỏi bảo mật, vì chỉ có người dùng thật mới biết câu trả lời đúng'],
      explain: '[[passkey|Passkey]] không bao giờ được dùng trên tên miền sai, nên không có gì để đánh cắp.',
    },
    'phishing-resistant-mfa-b': {
      question: 'Vì sao mã TOTP vẫn có thể bị phishing?',
      options: ['Trang giả có thể xin mã và dùng ngay trên trang thật', 'Mã TOTP không bao giờ hết hạn', 'TOTP gửi mật khẩu của bạn đi', 'Mọi người dùng cùng một app đều nhận được cùng một mã vào cùng một thời điểm'],
      explain: 'Mã dùng được trên bất kỳ trang nào nó được gõ vào, trong một thời gian ngắn.',
    },
  },
  code: {},
  explain: {
    'phishing-program': {
      question: 'Hãy thiết kế các lớp phòng thủ chống phishing cho một công ty 200 người.',
      points: [
        'Email: SPF, DKIM và DMARC (tiến tới p=reject), quét link và file đính kèm, dải External',
        'MFA chống phishing (passkey hoặc khóa bảo mật), ít nhất cho admin và bộ phận tài chính',
        'Quy trình: gọi lại số đã biết khi đổi thông tin ngân hàng, và người duyệt thứ hai cho khoản thanh toán lớn',
        'Đào tạo ngắn, đều đặn với ví dụ thật, và nút Báo phishing một cú bấm, không đổ lỗi',
        'Phát hiện và ứng phó: theo dõi tên miền giả và có runbook cho việc lỡ bấm link hay bị lộ mật khẩu',
      ],
      answer: 'Tôi bắt đầu với email: SPF, DKIM và DMARC cho tên miền của mình, chuyển DMARC từ p=none sang p=reject khi báo cáo đã sạch, cộng với quét link và file đính kèm và dải External trên thư từ bên ngoài. Tiếp theo, MFA chống phishing bằng passkey hoặc khóa bảo mật, bắt đầu với admin và nhóm tài chính, vì khi đó một mật khẩu bị đánh cắp là không đủ. Với tiền bạc, một luật quy trình: thông tin ngân hàng chỉ được đổi sau khi gọi lại một số đã có trong hồ sơ, và khoản thanh toán lớn cần người duyệt thứ hai. Mọi người được đào tạo ngắn mỗi quý với ví dụ thật, và có nút Báo phishing; không ai bị phạt vì đã bấm, nên họ báo nhanh. Cuối cùng, chúng tôi theo dõi các tên miền giả mới đăng ký và giữ một runbook cho “tôi đã bấm vào link”: đặt lại mật khẩu, kết thúc session và kiểm tra luật trong hộp thư.',
    },
  },
  primers: {},
}

export const CYBER_MALWARE_TEST_VI: TestVi = {
  choice: {
    'malware-types': {
      question: 'Loại malware nào tự lan qua mạng, không cần ai bấm vào gì?',
      options: ['Worm', 'Trojan', 'Email phishing', 'Cookie'],
      explain: '[[worm|Worm]] không cần người dùng; WannaCry lan theo cách này năm 2017.',
    },
    'malware-types-b': {
      question: 'Một “trình chuyển PDF” miễn phí cài kèm một công cụ đánh cắp mật khẩu. Trình chuyển đó là loại malware nào?',
      options: ['Trojan', 'Worm', 'Firewall', 'Beacon'],
      explain: '[[trojan|Trojan]] trông hữu ích nên người ta tự chạy nó.',
    },
    'initial-access': {
      question: 'Đâu là một lối vào hay gặp của malware?',
      options: ['Một VPN hướng ra internet chưa được vá', 'Một passkey mạnh', 'Một bản backup đã mã hóa', 'Một firewall mặc định từ chối'],
      explain: 'Dịch vụ hướng ra internet chưa vá, phishing và mật khẩu bị đánh cắp là những cánh cửa thường gặp.',
    },
    'initial-access-b': {
      question: 'Tactic nào của MITRE ATT&CK mô tả việc lan từ một máy sang các máy khác?',
      options: ['Lateral movement', 'Initial access', 'Impact', 'Persistence'],
      explain: 'Lateral movement là cách một laptop bị nhiễm thành nhiều máy.',
    },
    'persistence': {
      question: 'Persistence là gì?',
      options: ['Làm malware tự chạy lại sau khi khởi động lại, ví dụ bằng một mục khởi động', 'Mã hóa các file hết lần này tới lần khác, cho tới khi nạn nhân trả số tiền mà kẻ tấn công đòi', 'Gửi spam từ máy đã bị nhiễm tới mọi địa chỉ tìm thấy trong hộp thư và danh bạ của máy đó', 'Vá hệ thống'],
      explain: 'Persistence giúp kẻ tấn công sống sót qua lần khởi động lại và ở lại bên trong.',
    },
    'persistence-b': {
      question: 'Phát hiện nào trên một server gợi ý có persistence?',
      options: ['Một scheduled task mới chạy một chương trình lạ mỗi lần khởi động', 'Ổ đĩa bị đầy, vì các file log của web server chưa bao giờ được xóa đi', 'Một trang web chậm', 'Một certificate đã hết hạn từ tuần trước mà chưa được gia hạn kịp thời'],
      explain: 'Thứ gì đó được đặt để tự chạy lại là cách malware ở lại.',
    },
    'ransomware': {
      question: 'Vì sao chỉ có backup không giải quyết được ransomware hiện đại?',
      options: ['Các băng nhóm thường đánh cắp dữ liệu trước và đe dọa công bố nó', 'Bản backup không bao giờ khôi phục được sau khi các file gốc đã bị mã hóa', 'Ransomware xóa cả internet', 'Bản backup vốn cũng được mã hóa, nên kẻ tấn công có sẵn khóa của chúng rồi'],
      explain: 'Double extortion: các băng nhóm [[ransomware]] vừa mã hóa vừa làm lộ dữ liệu.',
    },
    'ransomware-b': {
      question: 'Loại backup nào giúp nhiều nhất trước ransomware?',
      options: ['Backup offline hoặc không sửa được, đã được thử khôi phục', 'Một bản sao trên cùng thư mục chia sẻ', 'Một bản backup chưa từng được khôi phục', 'Backup mà laptop bị nhiễm xóa được'],
      explain: 'Nếu malware chạm được tới backup, nó cũng mã hóa được backup.',
    },
    'beaconing': {
      question: 'Vì sao một kết nối mỗi 60 giây tới một IP lạ là đáng ngờ?',
      options: ['Nhịp đều đặn giống malware hơn là giống con người', 'Con người duyệt web đúng mỗi 60 giây', 'Một máy tính chỉ được phép liên lạc với cùng một địa chỉ IP đúng một lần', 'Nó có nghĩa là mạng chậm'],
      explain: 'Beaconing tới server [[command and control]] thì đều đặn; con người thì không.',
    },
    'beaconing-b': {
      question: 'Mẫu lưu lượng nào giống beaconing nhất?',
      options: ['Kết nối nhỏ tới cùng một host mỗi 30 giây, suốt đêm', 'Một lần tải về rất lớn từ một host mới vào lúc chín giờ sáng ngày làm việc', 'Vào nhiều trang tin tức giờ nghỉ trưa', 'Gọi video trong giờ làm'],
      explain: 'Malware liên lạc với server [[command and control]] theo nhịp đều; con người thì không.',
    },
    'signature-behavior': {
      question: 'EDR thêm được gì so với antivirus dựa trên signature?',
      options: ['Nó theo dõi hành vi, nên bắt được malware mới có hash chưa ai biết', 'Nó giữ một danh sách dài hơn gồm các hash đã biết và cập nhật danh sách đó thường xuyên hơn', 'Nó thay thế backup', 'Nó mã hóa ổ đĩa'],
      explain: '[[edr|EDR]] nhìn vào việc chương trình làm, không chỉ vào chương trình là gì.',
    },
    'signature-behavior-b': {
      question: 'Kẻ tấn công đổi một byte trong malware. Vì sao antivirus dựa trên chữ ký có thể bỏ sót?',
      options: ['Hash của file khác hoàn toàn, nên không còn khớp chữ ký đã biết', 'Phần mềm antivirus chỉ nhìn vào dung lượng và tên của file, mà cả hai thứ đó đều đã thay đổi', 'Một byte không thay đổi gì', 'Thay đổi đó tắt luôn firewall của máy, nên file đó không bao giờ được phần mềm antivirus quét tới'],
      explain: 'Đổi một byte là ra hash mới; công cụ theo hành vi như [[edr|EDR]] vẫn thấy nó làm gì.',
    },
  },
  code: {},
  explain: {
    'ransomware-laptop': {
      question: 'Laptop của một nhân viên hiện thư đòi tiền chuộc. Bạn làm gì trong giờ đầu tiên, và sau đó?',
      points: [
        'Cô lập laptop khỏi mạng ngay (EDR isolation hoặc rút dây mạng), nhưng để máy bật nếu được, để giữ bằng chứng',
        'Khóa tài khoản và session của người dùng và thu hồi mọi key có trên laptop',
        'Tìm phạm vi: nó ghi được vào những thư mục chia sẻ nào, máy khác có cùng hành vi không, dữ liệu có bị đánh cắp không',
        'Làm theo kế hoạch ứng phó sự cố: mức nghiêm trọng, timeline, truyền thông và pháp lý',
        'Gỡ nguyên nhân, khôi phục từ backup sạch đã thử, bịt lối vào và viết postmortem',
      ],
      answer: 'Trong vài phút đầu tôi cô lập laptop bằng EDR, hoặc rút dây mạng nếu không làm được, nhưng để máy chạy vì bộ nhớ có thể chứa bằng chứng và đôi khi cả key. Rồi tôi khóa tài khoản và session của người dùng và thu hồi mọi key hay token có trên máy. Tiếp theo là phạm vi: người dùng đó ghi được vào những thư mục chia sẻ nào, EDR có thấy cùng kiểu đổi tên file trên máy khác không, và có một lượt tải lên lớn trước khi bắt đầu mã hóa không, điều đó nghĩa là dữ liệu cũng đã bị đánh cắp. Tất cả đi vào timeline của sự cố, có báo cho pháp lý và truyền thông. Sau đó chúng tôi tìm xem nó vào bằng cách nào, ví dụ một file đính kèm phishing, gỡ bỏ nó, xóa sạch và dựng lại laptop, khôi phục file từ backup offline, và viết blameless postmortem.',
    },
  },
  primers: {},
}

export const CYBER_PASSWORD_ATTACKS_TEST_VI: TestVi = {
  choice: {
    'attack-types': {
      question: 'Các lần sai đến từ một IP trên 3.000 người dùng, mỗi người một lần, tất cả với Winter2026!. Đó là kiểu tấn công nào?',
      options: ['Password spraying', 'Brute force trên một tài khoản', 'Credential stuffing', 'Phishing'],
      explain: '[[password spraying|Password spraying]]: vài mật khẩu phổ biến trên nhiều tài khoản.',
    },
    'attack-types-b': {
      question: 'Brute force và password spraying khác nhau thế nào?',
      options: ['Nhiều mật khẩu trên một tài khoản so với vài mật khẩu trên nhiều tài khoản', 'Chúng giống nhau', 'Các cặp bị lộ từ một trang khác so với các mật khẩu lấy từ từ điển thử trên trang này', 'Tấn công vào một file hash bị đánh cắp so với tấn công vào mạng Wi-Fi'],
      explain: 'Cùng mục tiêu, ngược hướng.',
    },
    'stuffing': {
      question: 'Vì sao credential stuffing hiệu quả?',
      options: ['Người ta dùng cùng một mật khẩu cho nhiều trang', 'Hash của mật khẩu dùng để đăng nhập được ở mọi trang web', 'Các trang có dùng MFA thì không còn kiểm tra mật khẩu nữa', 'Mật khẩu được lưu trong cookie'],
      explain: '[[credential stuffing|Credential stuffing]] dùng lại các cặp bị lộ từ trang khác.',
    },
    'stuffing-b': {
      question: 'Điều gì làm credential stuffing khác với đoán mật khẩu?',
      options: ['Cặp tên đăng nhập và mật khẩu đã đúng ở một trang khác', 'Nó chỉ thử những mật khẩu phổ biến nhất, trên mọi tài khoản của một trang', 'Nó thử mọi mật khẩu có thể có, nhưng chỉ trên đúng một tài khoản duy nhất', 'Nó cần hash của mật khẩu'],
      explain: 'Stuffing dùng lại cặp thật; nó không đoán.',
    },
    'log-shape': {
      question: 'Số lần thử đăng nhập tăng lên 200.000 mỗi giờ từ 50.000 IP trên 30.000 username, nhiều cái không tồn tại. Đó là gì?',
      options: ['Credential stuffing', 'Một người dùng quên mật khẩu', 'Password spraying từ một IP', 'Một sự cố DNS'],
      explain: 'Nhiều IP, nhiều người dùng, nhiều tên không tồn tại và tỷ lệ thất bại cao: một danh sách stuffing.',
    },
    'log-shape-b': {
      question: 'Một IP thử mật khẩu "Winter2026!" một lần với mỗi người trong 500 người dùng. Đây là gì?',
      options: ['Password spraying', 'Credential stuffing', 'Brute force vào một tài khoản', 'Một người quên mật khẩu'],
      explain: '[[password spraying|Spraying]] thử một mật khẩu phổ biến trên nhiều tài khoản, nên mỗi tài khoản chỉ thấy một lần sai.',
    },
    'mfa-defense': {
      question: 'Lớp phòng thủ đơn lẻ tốt nhất, hơn hẳn mọi thứ khác, trước các kiểu tấn công mật khẩu này là gì?',
      options: ['MFA', 'Thông báo lỗi dài hơn', 'Giấu trang đăng nhập', 'Đổi URL đăng nhập mỗi tháng'],
      explain: 'Có MFA, mật khẩu đúng không còn đủ nữa.',
    },
    'mfa-defense-b': {
      question: 'NIST SP 800-63B yêu cầu kiểm tra gì khi người dùng đặt mật khẩu?',
      options: ['So nó với một blocklist các mật khẩu phổ biến và đã bị lộ', 'Bắt buộc trong đó phải có ít nhất một ký hiệu, một chữ số và một chữ hoa', 'Bắt đổi mỗi 30 ngày', 'Chặn mật khẩu dài hơn 16 ký tự'],
      explain: 'Blocklist chặn những mật khẩu mà spraying và stuffing thử đầu tiên.',
    },
    'breached-check': {
      question: 'Với range API của Pwned Passwords, bạn gửi đi cái gì?',
      options: ['Chỉ 5 ký tự đầu của hash SHA-1 của mật khẩu', 'Chính mật khẩu', 'Toàn bộ hash SHA-1 của mật khẩu, được gửi qua một kết nối đã mã hóa', 'Username và mật khẩu, để trang đó thử đăng nhập thật giúp bạn luôn'],
      explain: 'k-anonymity: server không bao giờ biết bạn đã kiểm tra mật khẩu nào.',
    },
    'breached-check-b': {
      options: ['CBFDA 40', 'CBFDA 35', 'cbfda 40', 'CBFDA 5'],
      explain: 'SHA-1 hex digest có 40 ký tự; upper() làm prefix thành chữ hoa.',
    },
    'lockout-tradeoff': {
      question: 'Vì sao nên dùng khóa ngắn, tăng dần thay vì khóa vĩnh viễn một tài khoản sau 5 lần sai?',
      options: ['Kẻ tấn công có thể cố tình khóa mọi người dùng', 'Người dùng thích bị khóa', 'Khóa vĩnh viễn chậm hơn', 'NIST cấm mọi kiểu khóa'],
      explain: '[[account lockout|Khóa tài khoản]] cứng biến một cuộc tấn công đoán mật khẩu thành từ chối dịch vụ.',
    },
    'lockout-tradeoff-b': {
      question: 'Cách phòng thủ nào làm chậm việc đoán mà không để kẻ tấn công khóa người dùng thật?',
      options: ['Tăng dần thời gian chờ và giới hạn tốc độ theo IP và theo tài khoản, kèm MFA', 'Khóa tài khoản sau 3 lần sai cho tới khi có một admin mở lại bằng tay', 'Báo cho người dùng biết sai tên hay sai mật khẩu, để họ đỡ phải thử lại nhiều lần', 'Cho thử không giới hạn'],
      explain: 'Thời gian chờ và giới hạn tốc độ làm việc đoán chậm lại nhưng tự hết, nên không dùng được để khóa mọi người.',
    },
  },
  code: {},
  explain: {
    'login-protection': {
      question: 'Hãy thiết kế lớp bảo vệ cho trang đăng nhập trước brute force, password spraying và credential stuffing.',
      points: [
        'MFA cho mọi người dùng, loại chống phishing nếu được',
        'Đối chiếu mật khẩu với danh sách mật khẩu bị lộ và phổ biến khi chúng được đặt',
        'Rate limit theo tài khoản và theo IP, với độ trễ tăng dần hoặc CAPTCHA sau các lần sai; tránh khóa vĩnh viễn',
        'Cùng một thông báo lỗi cho người dùng không tồn tại và sai mật khẩu, cộng với phát hiện bot trên endpoint đăng nhập',
        'Phát hiện từng mẫu trong log (nhiều người dùng từ một IP, traffic tăng vọt, nhiều username không tồn tại) và báo cho người dùng khi đăng nhập từ thiết bị mới',
      ],
      answer: 'Nền tảng là MFA cho mọi người, tốt nhất là passkey, vì khi đó ngay cả mật khẩu đúng cũng không đủ. Khi người dùng đặt mật khẩu, chúng tôi đối chiếu nó với danh sách mật khẩu bị lộ và phổ biến, ví dụ bằng range API của Pwned Passwords, nên Winter2026! bị từ chối. Endpoint đăng nhập được rate limit theo tài khoản và theo IP, với độ trễ tăng dần và CAPTCHA sau vài lần sai, nhưng không có khóa vĩnh viễn mà kẻ tấn công có thể kích hoạt cho tất cả mọi người. Thông báo lỗi giống nhau cho người dùng không tồn tại và sai mật khẩu, và có phát hiện bot đứng trước endpoint. Trong log chúng tôi cảnh báo khi một IP sai với nhiều người dùng, khi traffic đăng nhập tăng vọt, và khi có nhiều username không tồn tại, và người dùng nhận email khi có ai đăng nhập từ thiết bị mới.',
    },
  },
  primers: {},
}

export const CYBER_HARDENING_TEST_VI: TestVi = {
  choice: {
    'harden-idea': {
      question: 'Ý chính của việc hardening một server là gì?',
      options: ['Bỏ những gì không cần và làm phần còn lại chặt chẽ hơn, để có ít bề mặt tấn công hơn', 'Cài thêm nhiều phần mềm bảo mật, để kẻ tấn công trước hết phải vượt qua nhiều sản phẩm khác nhau', 'Giấu địa chỉ IP và số phiên bản của server, để không ai có khả năng tìm ra được server đó', 'Mua một server nhanh hơn'],
      explain: '[[hardening|Hardening]] thu nhỏ [[attack surface|bề mặt tấn công]].',
    },
    'harden-idea-b': {
      question: 'Thay đổi nào là hardening?',
      options: ['Tắt đăng nhập root qua SSH và gỡ dịch vụ không dùng', 'Cài công cụ debug lên mọi server để phòng khi cần dùng tới chúng', 'Mở mọi port cho dễ test', 'Dùng chung một mật khẩu admin thật mạnh cho tất cả mọi người trong đội'],
      explain: '[[hardening|Hardening]] bỏ những gì không cần và làm phần còn lại chặt hơn.',
    },
    'cis-benchmark': {
      question: 'CIS Benchmark là gì?',
      options: ['Một checklist miễn phí, chi tiết về các thiết lập an toàn cho một hệ điều hành hay sản phẩm', 'Một bài đo tốc độ cho thấy server chậm đi bao nhiêu khi chạy thêm các công cụ bảo mật', 'Một danh sách công khai gồm mọi CVE mà kẻ tấn công đang lợi dụng, sắp xếp theo điểm của chúng', 'Một phần mềm diệt virus trả phí'],
      explain: 'Một [[cis benchmark|CIS Benchmark]] cho bạn biết nên dùng thiết lập nào, để bạn không phải tự nghĩ ra.',
    },
    'cis-benchmark-b': {
      question: 'OWASP Top 10:2025 xếp Security Misconfiguration ở vị trí thứ 2. Đâu là một ví dụ của nó?',
      options: ['Một tài khoản admin mặc định vẫn để mật khẩu mặc định', 'Một lỗi trong thuật toán sắp xếp', 'Một câu query database chạy chậm vì chưa có ai thêm index cho bảng đó', 'Một người dùng chọn một passphrase dài rồi viết nó ra giấy'],
      explain: 'Tài khoản mặc định, tính năng bị để bật và trang lỗi hiện quá nhiều thông tin là các lỗi cấu hình điển hình.',
    },
    'cve-cvss': {
      question: 'Một lỗi có mã CVE-2021-44228 và điểm CVSS 10. Hai thứ này cho bạn biết gì?',
      options: ['CVE đặt tên cho lỗi; CVSS cho biết nó nghiêm trọng thế nào, trên thang 0 đến 10', 'CVE là bản vá; CVSS là ngày', 'CVE cho biết lỗi nặng tới mức nào, theo thang từ 0 tới 2021; CVSS cho biết có bao nhiêu hãng bị lỗi đó', 'Cả hai là cùng một mã ở hai định dạng'],
      explain: 'Mỗi lỗi đã biết có một mã [[cve|CVE]], và một điểm [[cvss|CVSS]] cho mức nghiêm trọng.',
    },
    'cve-cvss-b': {
      question: 'Điểm CVSS nào được xếp loại Critical?',
      options: ['9.8', '6.9', '7.5', '3.1'],
      explain: '0.1–3.9 Low, 4.0–6.9 Medium, 7.0–8.9 High, 9.0–10.0 Critical.',
    },
    'exploited-first': {
      question: 'Bạn nên vá lỗi nào trước?',
      options: ['CVSS 7.5, hướng ra internet, và kẻ tấn công đã đang khai thác nó', 'CVSS 9.8, trên một server test nội bộ, và chưa có ai công bố cách khai thác nó', 'CVSS 8.8, trên một server đang tắt và sẽ được gỡ bỏ vào tuần sau', 'CVSS 3.1 trên một laptop'],
      explain: 'Đang bị khai thác và truy cập được thì quan trọng hơn một điểm cao hơn trên giấy.',
    },
    'exploited-first-b': {
      question: 'Vì sao chỉ điểm CVSS là chưa đủ để quyết định vá gì trước?',
      options: ['Nó không cho biết kẻ tấn công có đang dùng lỗi đó hay không', 'Nó luôn sai', 'Nó chỉ dành cho Windows', 'Nó thay đổi mỗi ngày, nên thứ tự vá sẽ không bao giờ giữ nguyên được'],
      explain: 'Kiểm tra thêm việc bị khai thác (KEV, EPSS) và mức độ phơi bày.',
    },
    'inventory': {
      question: 'Vì sao cần danh sách tài sản và SBOM cho việc vá lỗi?',
      options: ['Bạn chỉ vá được thứ bạn biết mình đang chạy', 'Chúng làm bản vá cài nhanh hơn', 'Chúng thay thế được việc vá', 'Kiểm toán viên thích danh sách dài'],
      explain: 'Khi có một CVE mới, câu hỏi đầu tiên là “chúng ta chạy cái này ở đâu?”.',
    },
    'inventory-b': {
      question: 'Một CVE mới được công bố cho một thư viện. Câu hỏi đầu tiên cần trả lời là gì?',
      options: ['Chúng ta chạy thư viện này ở đâu, và phiên bản nào?', 'Giá cổ phiếu của nhà cung cấp là bao nhiêu?', 'Ai đã tìm ra lỗi?', 'Mã CVE dài bao nhiêu?'],
      explain: 'Danh sách tài sản và SBOM trả lời câu này trong vài phút thay vì vài ngày.',
    },
    'mitigate': {
      question: 'Một lỗi critical đã công khai, nhưng chưa có bản vá. Bạn làm gì?',
      options: ['Giảm rủi ro bằng cách khác: tắt tính năng đó hoặc chặn bằng luật firewall hay WAF', 'Chờ bản vá và không làm gì cả, vì mọi thay đổi khác đều có thể khiến lỗi đó dễ bị lợi dụng hơn', 'Xóa server', 'Hạ điểm CVSS'],
      explain: 'Biện pháp giảm thiểu giúp câu giờ cho tới khi [[patch|bản vá]] ra.',
    },
    'mitigate-b': {
      question: 'Lỗi A có CVSS 9.8 trên server nội bộ, chưa thấy bị tấn công. Lỗi B có CVSS 7.5 trên server ra internet và nằm trong danh sách KEV. Vá lỗi nào trước?',
      options: ['B: nó đang bị khai thác thật và truy cập được từ internet', 'A: lỗi có điểm CVSS cao nhất thì lúc nào cũng phải được vá trước tiên', 'Không lỗi nào: chờ tới khi cả hai đều có bản vá rồi cài chung một lượt', 'Cả hai cùng ngày, xếp theo điểm'],
      explain: 'Vá trước lỗi đang bị khai thác và lộ ra ngoài, rồi tới phần còn lại theo mức nghiêm trọng.',
    },
  },
  code: {},
  explain: {
    'patch-program': {
      question: 'Bạn vào một công ty có 300 server và chưa có quy trình vá lỗi. Bạn xây dựng nó thế nào?',
      points: [
        'Lập danh sách server và phần mềm, kể cả SBOM cho các ứng dụng',
        'Tạo mọi server từ một image đã hardening (CIS Benchmark) và kiểm tra drift',
        'Ưu tiên theo việc đang bị khai thác ngoài thực tế và mức phơi bày ra internet, không chỉ theo CVSS',
        'Thời hạn cho từng mức, cập nhật tự động khi an toàn, thử ở staging và triển khai theo từng đợt',
        'Biện pháp giảm thiểu khi chưa có bản vá, và quét để xác nhận bản vá đã thật sự được cài',
      ],
      answer: 'Trước hết tôi cần biết chúng ta đang chạy gì, nên tôi lập danh sách server và phần mềm, có SBOM cho các ứng dụng. Server mới được tạo từ một image đã hardening theo CIS Benchmark, và chúng tôi quét để phát hiện drift. Khi có CVE, chúng tôi xếp hạng: đang bị khai thác ngoài thực tế và hướng ra internet trước, rồi theo CVSS, mỗi mức có một thời hạn, ví dụ một tuần cho critical. Cập nhật bảo mật được cài tự động ở nơi an toàn; phần còn lại đi qua staging và triển khai theo từng đợt, có đường lui. Nếu chưa có bản vá, chúng tôi giảm thiểu bằng thay đổi cấu hình hoặc luật WAF, và một lần quét sau đó xác nhận không còn gì bị lỗi.',
    },
  },
  primers: {},
}

export const CYBER_ZERO_TRUST_TEST_VI: TestVi = {
  choice: {
    'perimeter': {
      question: 'Điểm yếu chính của mô hình lâu đài và hào nước là gì?',
      options: ['Khi kẻ tấn công đã vào trong mạng, họ được tin và đi lại tự do', 'Firewall phải kiểm tra nhiều gói tin tới mức cả mạng công ty trở nên quá chậm để làm việc', 'VPN không dùng được TLS, nên mọi thứ người làm từ xa gửi đi đều có thể bị người khác đọc', 'Nó cần quá nhiều mật khẩu'],
      explain: 'Một laptop bị phishing bên trong lâu đài tới được mọi thứ.',
    },
    'perimeter-b': {
      question: 'Trong vụ Target năm 2013, kẻ tấn công vào lần đầu bằng cách nào?',
      options: ['Bằng thông tin đăng nhập đánh cắp từ một nhà cung cấp', 'Qua một server Redis public', 'Bằng cách phá AES', 'Qua một chiếc USB trong phòng CEO'],
      explain: 'Thông tin đăng nhập của nhà cung cấp dẫn tới tận hệ thống thanh toán: lâu đài tin phần bên trong.',
    },
    'zt-principle': {
      question: 'Câu nào đúng với zero trust?',
      options: ['Không request nào được tin vì nơi nó đến; mọi request đều được kiểm tra', 'Mọi thứ trong mạng văn phòng đều được tin, vì firewall đã kiểm tra tất cả từ trước đó rồi', 'Chỉ traffic từ internet mới được kiểm tra', 'Người dùng đã đăng nhập một lần bằng MFA thì được tin trong một năm trên mọi thiết bị'],
      explain: '[[zero trust|Zero trust]]: không bao giờ tin, luôn kiểm tra.',
    },
    'zt-principle-b': {
      question: 'Người dùng qua MFA từ văn phòng, nhưng laptop thiếu bản cập nhật bảo mật. Kiểm tra zero trust làm gì?',
      options: ['Từ chối hoặc giới hạn truy cập, vì sức khỏe thiết bị là một phần của mọi quyết định', 'Hỏi lại mật khẩu thêm một lần nữa, rồi cho toàn quyền truy cập nếu gõ đúng', 'Cho phép, vì mạng văn phòng cộng với MFA là đã đủ để tin một người dùng rồi', 'Khóa tài khoản vĩnh viễn'],
      explain: '[[zero trust|Zero trust]] kiểm tra người dùng, thiết bị và tài nguyên ở mọi request; riêng mạng thì không được tin.',
    },
    'policy-signals': {
      question: 'Trong một quyết định truy cập zero trust, điều nào sau đây KHÔNG được dùng làm lý do để tin một request?',
      options: ['Request đến từ mạng văn phòng', 'Người dùng đã qua MFA', 'Thiết bị được quản lý và đã vá', 'Vai trò của người dùng được phép dùng app này'],
      explain: 'NIST SP 800-207: không có niềm tin nào chỉ dựa vào vị trí mạng.',
    },
    'policy-signals-b': {
      question: 'Theo NIST SP 800-207, policy enforcement point làm gì?',
      options: ['Nó đứng trước tài nguyên và cho qua hoặc chặn lại', 'Nó lưu backup', 'Nó quét port mở trên mọi thiết bị mỗi ngày một lần rồi gửi báo cáo', 'Nó mã hóa database'],
      explain: 'Enforcement point (ví dụ một access proxy) hỏi decision point và áp dụng câu trả lời.',
    },
    'segmentation': {
      question: 'Web server được gọi app server ở port 8443, và chỉ app server được tới database. Đây là gì?',
      options: ['Phân vùng mạng (microsegmentation)', 'Cân bằng tải', 'Mã hóa dữ liệu lưu trữ giữa hai nhóm server với nhau', 'Một CDN'],
      explain: '[[microsegmentation|Microsegmentation]] chỉ cho phép những luồng cần thiết.',
    },
    'segmentation-b': {
      question: 'Luật chỉ cho app → db ở port 5432. Server app thử vào db ở port 22. Kết quả?',
      options: ['Bị chặn: chỉ các luồng đã liệt kê mới được phép', 'Được, vì vẫn là hai server đó', 'Được, vì SSH luôn mở', 'Database khởi động lại'],
      explain: '[[microsegmentation|Microsegmentation]] cho phép đúng từng luồng và chặn mọi thứ khác.',
    },
    'lateral': {
      question: 'Kẻ tấn công trên một web server cố gắng tới database và các server khác. Bước này gọi là gì?',
      options: ['Lateral movement', 'Initial access', 'Phishing', 'Hardening'],
      explain: '[[lateral movement|Lateral movement]] là thứ mà phân vùng làm cho khó khăn.',
    },
    'lateral-b': {
      question: 'Cách bố trí nào làm lateral movement khó nhất?',
      options: ['Microsegmentation chỉ cho các luồng cần thiết, mỗi dịch vụ có đăng nhập riêng', 'Một mạng phẳng, server nào cũng tới được server khác', 'Một firewall mạnh ở rìa của mạng, và một tài khoản admin dùng chung cho mọi server ở bên trong mạng', 'Server to hơn'],
      explain: 'Mỗi server chỉ tới được thứ nó cần, nên một server bị hack là ngõ cụt.',
    },
    'zt-rollout': {
      question: 'Bước đầu tiên hợp lý để tiến tới zero trust là gì?',
      options: ['Đặt mọi app sau single sign-on với MFA mạnh', 'Tắt firewall', 'Mua một sản phẩm duy nhất để bật zero trust lên cho cả công ty', 'Cho mọi người quyền admin, để không bước kiểm tra quyền nào bị lỗi'],
      explain: 'Danh tính mạnh đi trước; mọi thứ khác xây trên nó.',
    },
    'zt-rollout-b': {
      question: 'Một service mesh như Istio dùng để làm gì trong thiết kế zero trust?',
      options: ['Thêm mutual TLS để các service chứng minh danh tính với nhau', 'Lưu mật khẩu của người dùng ở cùng một chỗ, để các service dùng chung được với nhau', 'Thay MFA cho người dùng', 'Quét cả internet để tìm những server vẫn còn dùng phiên bản TLS cũ'],
      explain: 'Danh tính giữa các service, cộng với chính sách ai được gọi ai.',
    },
  },
  code: {},
  explain: {
    'remote-access-design': {
      question: 'Thiết kế cách truy cập app nội bộ cho nhân viên làm từ xa mà không dùng VPN cổ điển.',
      points: [
        'Single sign-on với MFA chống phishing cho mọi người dùng',
        'Thiết bị được quản lý, với tình trạng thiết bị được kiểm tra trong mọi quyết định',
        'Một identity-aware proxy trước mỗi app, kiểm tra người dùng, thiết bị và vai trò ở từng request',
        'Phân vùng server để các app không tự do gọi nhau; quyền tối thiểu',
        'Ghi log mọi quyết định cho phép và từ chối, và cho admin quyền ngắn hạn qua một điểm vào duy nhất có audit',
      ],
      answer: 'Mọi người đăng nhập qua single sign-on với MFA chống phishing như passkey. Laptop công ty được quản lý, nên chúng tôi biết chúng đã được vá và mã hóa chưa, và tình trạng đó là một phần của mọi quyết định. Mỗi app nội bộ đứng sau một identity-aware proxy kiểm tra người dùng, thiết bị và vai trò ở mọi request và chỉ cho vào đúng app đó, không phải vào cả mạng. Phía sau proxy, các server được phân vùng, nên một app bị chiếm không tới được các app khác. Mọi quyết định cho phép và từ chối đi vào SIEM, và admin có quyền ngắn hạn qua một điểm vào duy nhất có audit thay vì quyền VPN thường trực.',
    },
  },
  primers: {},
}

export const CYBER_BACKUPS_TEST_VI: TestVi = {
  choice: {
    'ransomware-backups': {
      question: 'Vì sao các nhóm ransomware hiện đại tìm backup trước khi mã hóa?',
      options: ['Nếu backup không còn, nạn nhân không khôi phục được và dễ trả tiền hơn', 'Backup mã hóa nhanh hơn', 'Bản backup có chứa cái khóa mà chúng cần để mã hóa toàn bộ các server còn lại', 'Backup luôn không được mã hóa'],
      explain: 'Xóa backup trước sẽ lấy mất lối thoát của nạn nhân.',
    },
    'ransomware-backups-b': {
      question: 'Backup chủ yếu bảo vệ phần nào của bộ ba CIA?',
      options: ['Availability', 'Confidentiality', 'Chỉ Integrity', 'Không phần nào'],
      explain: 'Backup đưa hệ thống và dữ liệu trở lại sau thiệt hại.',
    },
    'rule-321': {
      question: 'Quy tắc 3-2-1 yêu cầu gì?',
      options: ['3 bản sao, trên 2 loại lưu trữ khác nhau, với 1 bản ở nơi khác', '3 lần backup mỗi ngày, giữ 2 tuần, ở 1 nơi', '3 admin, 2 mật khẩu, 1 server', '3 lần khôi phục thử mỗi năm'],
      explain: '[[3-2-1 rule|Quy tắc 3-2-1]].',
    },
    'rule-321-b': {
      question: 'Bạn giữ 3 bản trên 2 loại lưu trữ, tất cả ở cùng một văn phòng. Quy tắc 3-2-1 còn thiếu gì?',
      options: ['Một bản ở nơi khác (offsite)', 'Bản thứ ba', 'Loại lưu trữ thứ hai', 'Không thiếu gì'],
      explain: 'Một vụ cháy hay ransomware ở văn phòng có thể lấy mất mọi bản đặt ở đó.',
    },
    'rpo-rto': {
      question: 'Backup chạy mỗi 4 giờ, và hệ thống phải chạy lại trong vòng 2 giờ. RPO và RTO ở đây là bao nhiêu?',
      options: ['RPO tới 4 giờ, RTO 2 giờ', 'RPO 2 giờ, RTO 4 giờ', 'Cả hai đều 4 giờ', 'Cả hai đều 2 giờ'],
      explain: '[[rpo|RPO]] là lượng dữ liệu bạn được phép mất; [[rto|RTO]] là bạn được phép ngừng bao lâu.',
    },
    'rpo-rto-b': {
      question: 'Backup chạy lúc 00:00, 06:00, 12:00 và 18:00. Ransomware tấn công lúc 15:00. Mất bao nhiêu dữ liệu?',
      options: ['Khoảng 3 giờ: mọi thứ từ bản backup 12:00', 'Khoảng 6 giờ: trọn khoảng thời gian nằm giữa hai lần backup', 'Khoảng 9 giờ: mọi thứ kể từ bản backup lúc 06:00', 'Không mất gì'],
      explain: 'Bạn khôi phục bản backup cuối trước vụ tấn công, lúc 12:00, nên công việc từ 12:00 tới 15:00 mất. Khoảng đó là thứ [[rpo|RPO]] giới hạn.',
    },
    'replication': {
      question: 'Vì sao một replica trực tiếp ở region khác không phải là backup?',
      options: ['Lệnh xóa và dữ liệu bị mã hóa được chép sang replica trong vài giây', 'Replica quá đắt', 'Replica chỉ lưu những bảng mới nhất, còn những bảng cũ hơn thì bị thiếu mất', 'Replica dùng một loại database engine khác, nên không chép file ngược trở lại được'],
      explain: 'Backup phải giữ các phiên bản cũ mà thiệt hại về sau không chạm tới được.',
    },
    'replication-b': {
      question: 'Khôi phục database tới một thời điểm (point-in-time recovery) cho bạn điều gì mà replication không cho?',
      options: ['Dữ liệu như ở một thời điểm bạn chọn trước khi có thiệt hại', 'Một primary database thứ hai có thể tiếp quản chỉ trong vài giây đồng hồ', 'Ít server hơn', 'Tự động vá lỗi'],
      explain: 'Bạn có thể quay về ngay trước lệnh xóa sai hoặc lần mã hóa.',
    },
    'immutable': {
      question: 'Điều gì làm immutable backup hữu ích trước ransomware?',
      options: ['Nó không thể bị sửa hay xóa cho tới hết thời gian lưu giữ, kể cả bởi admin', 'Nó được nén và mã hóa, nên malware không có khả năng tìm ra các file nằm ở bên trong', 'Nó được lưu trên SSD', 'Nó được tự động khôi phục mỗi giờ, nên các file bị mã hóa được thay thế ngay tức khắc'],
      explain: 'Một [[immutable backup]] sống sót qua một mật khẩu admin bị đánh cắp.',
    },
    'immutable-b': {
      question: 'Ở compliance mode của Amazon S3 Object Lock, ai có thể xóa một đối tượng bị khóa trước khi hết thời gian lưu giữ?',
      options: ['Không ai cả, kể cả root user của tài khoản', 'Chỉ root user', 'Bất kỳ admin nào đăng nhập bằng MFA và có ghi lý do rõ ràng', 'Chính người đã upload nó lên, bằng cùng một key đó'],
      explain: 'Đó là điều giúp nó sống sót khi thông tin đăng nhập bị đánh cắp.',
    },
    'restore-test': {
      question: 'Vì sao phải diễn tập khôi phục?',
      options: ['Để chứng minh backup chạy được và đo thời gian khôi phục thật so với RTO', 'Để làm backup nhỏ hơn', 'Vì một bản backup sẽ hết hạn và tự xóa nếu suốt ba tháng liền không có ai khôi phục nó', 'Để xóa backup cũ'],
      explain: 'Một bản backup chưa thử chỉ là một hy vọng.',
    },
    'restore-test-b': {
      question: 'Trong buổi diễn tập khôi phục, làm sao kiểm tra file khôi phục giống hệt bản gốc?',
      options: ['So sánh hash SHA-256 của hai file', 'Kiểm tra tên file giống nhau', 'Kiểm tra file mở được', 'So sánh tên, kích thước và ngày tháng của hai file đó với nhau'],
      explain: 'Chỉ cần đổi một byte là hash khác, nên hash bằng nhau nghĩa là hai file giống nhau.',
    },
  },
  code: {},
  explain: {
    'backup-redesign': {
      question: 'Ransomware mã hóa các file server, và kẻ tấn công xóa các bản backup bằng một tài khoản domain admin. Bạn sẽ thiết kế lại backup thế nào?',
      points: [
        'Theo 3-2-1 và thêm một bản immutable hoặc offline (3-2-1-1-0)',
        'Một tài khoản backup và admin riêng có MFA, không liên kết với domain',
        'Giữ các điểm khôi phục đủ lâu để quay về trước khi kẻ tấn công ẩn nấp xuất hiện',
        'RPO và RTO đặt cho từng hệ thống cùng bên kinh doanh',
        'Diễn tập khôi phục định kỳ để đo thời gian khôi phục và kiểm tra dữ liệu',
      ],
      answer: 'Tôi sẽ theo 3-2-1-1-0: ba bản sao trên hai loại lưu trữ, một bản ở nơi khác, một bản immutable bằng thứ như S3 Object Lock ở compliance mode hoặc offline, và không lỗi nào khi khôi phục thử. Hệ thống backup nằm trong một tài khoản riêng với admin riêng và MFA, nên một domain admin bị đánh cắp không chạm tới được. Chúng tôi giữ các điểm khôi phục hàng tuần, vì kẻ tấn công thường ẩn nấp trước khi mã hóa và chúng tôi phải khôi phục từ trước khi họ vào. Cùng bên kinh doanh, chúng tôi đặt RPO và RTO cho từng hệ thống, điều này quyết định tần suất backup, và chúng tôi diễn tập khôi phục để đo thời gian thật và kiểm tra dữ liệu khôi phục bằng hash.',
    },
  },
  primers: {},
}

export const CYBER_PORT_SCANNING_TEST_VI: TestVi = {
  choice: {
    'scan-permission': {
      question: 'Khi nào thì quét một server bằng nmap là ổn?',
      options: ['Khi nó là của bạn, hoặc bạn có giấy phép bằng văn bản và nó nằm trong scope', 'Khi bạn quét thật chậm, vì một lần quét chậm thì không hiện ra trong log', 'Khi nó nằm trên internet công khai, vì ai cũng được phép kết nối tới nó cả', 'Vào ban đêm, khi không ai để ý'],
      explain: 'Chỉ quét những gì bạn sở hữu hoặc được phép kiểm thử, như scanme.nmap.org.',
    },
    'scan-permission-b': {
      question: 'Dự án Nmap cho phép mọi người quét host nào để luyện tập?',
      options: ['scanme.nmap.org', 'www.google.com', 'Bất kỳ trang .gov nào', 'Router của hàng xóm'],
      explain: 'Luyện ở đó, trên máy của chính bạn, hoặc trong lab.',
    },
    'port-states': {
      question: 'Nmap hiện một port là closed. Điều đó nghĩa là gì?',
      options: ['Host có trả lời, nhưng không có chương trình nào lắng nghe ở port đó', 'Một firewall đã bỏ các gói tin, nên không có câu trả lời nào quay về', 'Có chương trình nhận kết nối', 'Host đang offline, nên nmap không gửi được gói tin nào tới nó cả'],
      explain: 'closed = tới được, không có gì lắng nghe. filtered = không có trả lời.',
    },
    'port-states-b': {
      question: 'Nmap hiện một port là filtered. Điều đó thường nghĩa là gì?',
      options: ['Không có trả lời nào quay về, thường vì một firewall bỏ các gói tin', 'Có chương trình đang lắng nghe', 'Host đã trả lời bằng RST, vì không có chương trình nào lắng nghe ở port đó cả', 'Số port không hợp lệ'],
      explain: 'filtered: nmap không biết có gì lắng nghe ở đó không.',
    },
    'syn-scan': {
      question: 'Trong một SYN scan, máy đích trả lời SYN bằng SYN-ACK. Nmap làm gì và báo gì?',
      options: ['Báo open và gửi RST thay vì hoàn tất handshake', 'Báo closed và gửi ACK', 'Báo là filtered, vì một server thật không bao giờ gửi lại SYN-ACK cả', 'Báo là open, hoàn tất handshake rồi gửi tới nó một tin nhắn thử nghiệm'],
      explain: 'Một [[syn scan|SYN scan]] không bao giờ hoàn tất handshake.',
    },
    'syn-scan-b': {
      question: 'Trong SYN scan, port 25 trả về RST, còn port 3389 không trả lời dù đã thử lại. nmap báo gì?',
      options: ['25 closed, 3389 filtered', '25 open, 3389 closed', '25 filtered, 3389 open', 'Cả hai closed'],
      explain: 'RST nghĩa là closed; không trả lời thường là firewall bỏ gói, nên là filtered.',
    },
    'nmap-flags': {
      question: 'Tùy chọn nmap nào hỏi mỗi port đang mở xem nó chạy chương trình và phiên bản nào?',
      options: ['-sV', '-p-', '-sU', '-oX'],
      explain: '-p- quét mọi port, -sU quét UDP, -oX lưu XML.',
    },
    'nmap-flags-b': {
      question: 'Tùy chọn nmap nào quét cả 65.535 port TCP thay vì 1.000 port phổ biến nhất?',
      options: ['-p-', '-sV', '-sU', '-oX'],
      explain: '-sV hỏi phiên bản, -sU quét UDP, -oX lưu XML.',
    },
    'defender-scan': {
      question: 'Vì sao các công ty tự quét các địa chỉ IP public của mình từ bên ngoài?',
      options: ['Để tìm các dịch vụ bị bỏ quên hay cấu hình sai trước kẻ tấn công', 'Để làm server nhanh hơn', 'Vì một lần quét port sẽ cài luôn các bản vá còn thiếu lên từng server', 'Để giấu các port đang mở đi, khiến kẻ tấn công không còn tìm ra chúng nữa'],
      explain: 'Kẻ tấn công và các trang như Shodan đã quét mọi thứ rồi.',
    },
    'defender-scan-b': {
      question: 'Bạn quét server của mình và thấy 22, 443 như mong đợi, cùng với 6379 (Redis) mở ra internet. Bạn làm gì?',
      options: ['Đóng hoặc chặn 6379 bằng firewall, rồi tìm hiểu vì sao nó bị lộ', 'Không làm gì, port mở là bình thường', 'Chuyển SSH sang port khác', 'Tắt HTTPS'],
      explain: 'Một port mở ngoài dự kiến là một phát hiện: sửa nó, rồi sửa quy trình đã để nó xảy ra.',
    },
    'service-ports': {
      question: 'Một lần quét server public cho thấy 6379/tcp open. Dịch vụ nào có lẽ đang bị phơi bày?',
      options: ['Redis', 'SSH', 'HTTPS', 'DNS'],
      explain: '22 SSH, 53 DNS, 443 HTTPS, 6379 Redis, 3389 remote desktop.',
    },
    'service-ports-b': {
      question: 'Port nào được remote desktop của Windows dùng, một mục tiêu phổ biến khi để mở ra internet?',
      options: ['3389', '22', '53', '5432'],
      explain: '22 SSH, 53 DNS, 5432 PostgreSQL.',
    },
  },
  code: {},
  explain: {
    'exposure-monitoring': {
      question: 'Bạn theo dõi thế nào những gì công ty mình để lộ ra internet?',
      points: [
        'Một danh sách các dải IP public và domain, và các port mỗi cái được phép mở',
        'Quét từ bên ngoài theo lịch, có cho phép và scope bằng văn bản',
        'So kết quả với danh sách mong đợi và cảnh báo khi có gì mới',
        'Xử lý phát hiện nhanh: chặn trước, rồi tìm nguyên nhân (luật, drift) và kiểm tra log',
        'Xem lại cả luật firewall và security group, vì một lần quét chỉ cho thấy một thời điểm',
      ],
      answer: 'Tôi bắt đầu bằng danh sách các dải IP public và domain của chúng tôi, và với mỗi cái là các port lẽ ra được mở, ví dụ 443 trên các load balancer và không gì khác. Một lần quét theo lịch từ bên ngoài, trong scope đã thống nhất, so những gì thật sự đang mở với danh sách đó, và bất cứ gì mới sẽ tạo cảnh báo. Một điều bất ngờ như Redis ở 6379 được chặn trước, rồi chúng tôi kiểm tra log xem có truy cập không và tìm vì sao nó bị mở, như một luật sai hay drift khỏi infrastructure code. Vì một lần quét chỉ cho thấy một thời điểm, chúng tôi cũng xem lại các luật security group và firewall để tìm thứ gì mở ra toàn bộ internet.',
    },
  },
  primers: {},
}

export const CYBER_PACKET_CAPTURE_TEST_VI: TestVi = {
  choice: {
    'pcap-safety': {
      question: 'Vì sao phải xử lý các bản packet capture cẩn thận?',
      options: ['Chúng có thể chứa mật khẩu, cookie và dữ liệu cá nhân', 'Chúng làm hỏng card mạng', 'Chúng luôn được mã hóa', 'Chúng làm chậm mọi server trên internet'],
      explain: 'Chỉ capture khi được phép, lưu an toàn, xóa khi xong.',
    },
    'pcap-safety-b': {
      question: 'Công cụ dòng lệnh nào capture gói tin trên server và lưu vào file pcap?',
      options: ['tcpdump', 'nmap', 'pip', 'ssh-keygen'],
      explain: 'tcpdump -w out.pcap; rồi mở file bằng Wireshark.',
    },
    'filter-types': {
      question: 'Capture filter và display filter khác nhau thế nào?',
      options: ['Capture filter quyết định cái gì được lưu; display filter thì cái gì được hiện', 'Chúng là một thứ', 'Display filter xóa các gói khỏi file; còn capture filter thì chỉ ẩn chúng đi khỏi màn hình', 'Capture filter chỉ chạy trên Windows'],
      explain: '`host 10.0.0.5` là capture filter; `ip.addr == 10.0.0.5` là [[display filter]].',
    },
    'filter-types-b': {
      question: 'Đâu là một display filter của Wireshark?',
      options: ['tcp.port == 443', 'host 10.0.0.5 and port 443', 'port 53', 'dst net 192.168.0.0/24'],
      explain: 'Ba cái còn lại là capture filter theo cú pháp tcpdump (BPF).',
    },
    'flag-bits': {
      question: 'Một gói có bật cả SYN và ACK. Nó nằm ở đâu trong một kết nối TCP?',
      options: ['Gói thứ hai của handshake: server chấp nhận kết nối', 'Gói đầu tiên của handshake: client xin được mở một kết nối tới server', 'Lúc kết thúc kết nối: server báo rằng nó không còn dữ liệu nào để gửi nữa cả', 'Một kết nối bị từ chối'],
      explain: 'SYN, rồi SYN-ACK, rồi ACK.',
    },
    'flag-bits-b': {
      question: 'Client gửi SYN tới port 8080, server trả về RST. Điều đó cho biết gì?',
      options: ['Port đó đóng: không có gì đang lắng nghe', 'Kết nối đã mở', 'Dữ liệu đã tới nơi', 'TLS đã bắt đầu'],
      explain: 'RST từ chối kết nối: máy vẫn sống, nhưng không chương trình nào lắng nghe ở port đó.',
    },
    'tls-visibility': {
      question: 'Không có session key, bạn vẫn thấy được gì trong traffic TLS?',
      options: ['Địa chỉ IP, port, thời điểm, kích thước và thường cả tên server (SNI)', 'Toàn bộ URL và các trường trong form, nhưng không thấy mật khẩu và cookie đâu cả', 'Mật khẩu', 'Không gì cả'],
      explain: '[[tls|TLS]] che nội dung, không che metadata.',
    },
    'tls-visibility-b': {
      question: 'Làm sao để đọc traffic TLS của trình duyệt của chính bạn trong Wireshark?',
      options: ['Đưa cho Wireshark các session key mà trình duyệt đã lưu ra', 'Tắt TLS trên mọi website', 'Tải certificate của trang web về rồi mở nó ở trong Wireshark', 'Dùng một capture filter cho port 443, vì filter đó giải mã luôn cả traffic'],
      explain: 'Có key, Wireshark giải mã được traffic của phiên đó.',
    },
    'cleartext': {
      question: 'Một bản capture HTTP thường cho thấy Authorization: Basic YWRtaW46czNjcmV0. Mật khẩu này an toàn tới đâu?',
      options: ['Không an toàn: Base64 chỉ là encoding, nên ai có bản capture đều giải mã được', 'An toàn: nó được mã hóa bằng một khóa mà chỉ trình duyệt và server mới biết được thôi', 'An toàn: nó là một hash', 'An toàn: chỉ server mới đọc được Base64'],
      explain: 'Xác thực Basic cần có TLS bao quanh.',
    },
    'cleartext-b': {
      options: ['bob:pass', 'Ym9iOnBhc3M=', "b'bob:pass'", 'bob'],
      explain: 'Giải mã Base64 cho ra tên người dùng và mật khẩu; decode() biến bytes thành chuỗi.',
    },
    'triage': {
      question: 'Bạn mở một bản capture lớn và không biết bắt đầu từ đâu. Bước đầu tiên tốt là gì?',
      options: ['Xem Statistics → Conversations để thấy các máy nào trao đổi nhiều dữ liệu nhất', 'Đọc từng gói tin một từ gói đầu tiên cho tới gói cuối cùng, để không bỏ sót bất cứ thứ gì', 'Xóa một nửa số gói', 'Sắp xếp các gói theo màu sắc, vì Wireshark luôn đánh dấu mọi cuộc tấn công bằng màu đỏ'],
      explain: 'Bắt đầu rộng, rồi thu hẹp bằng filter.',
    },
    'triage-b': {
      question: 'Statistics → Conversations cho thấy một laptop văn phòng gửi 5 GB tới một IP lạ lúc 3 giờ sáng. Bước tiếp theo?',
      options: ['Lọc theo laptop và IP đó để xem đã gửi gì và lúc nào', 'Bỏ qua nó, vì những lần truyền dữ liệu lớn vào ban đêm luôn là backup', 'Xóa bản capture đi, vì nó có thể chứa dữ liệu riêng tư của người dùng', 'Khởi động lại Wireshark'],
      explain: 'Bắt đầu từ bức tranh rộng để tìm cuộc trao đổi lạ, rồi thu hẹp bằng display filter.',
    },
  },
  code: {},
  explain: {
    'investigate-host': {
      question: 'Một cảnh báo nói một laptop có thể bị nhiễm. Bạn dùng traffic mạng để điều tra thế nào?',
      points: [
        'Làm việc khi được phép, và chỉ capture hoặc lấy flow log cho máy đó',
        'Bắt đầu với conversation và top talker: nó nói chuyện với ai và bao nhiêu',
        'Tìm beacon đều đặn tới cùng một máy, các lượt upload lớn và tên DNS lạ',
        'Nhớ những gì TLS che; dùng SNI, IP, thời điểm và kích thước, và đối chiếu với threat intelligence',
        'Giữ bản capture an toàn làm bằng chứng và đưa phát hiện vào bước ngăn chặn',
      ],
      answer: 'Khi người phụ trách sự cố đồng ý, tôi sẽ capture traffic từ laptop đó, hoặc lấy flow log của nó nếu không capture đầy đủ được. Tôi bắt đầu rộng: nó nói chuyện với những máy nào và bao nhiêu dữ liệu đi đâu. Rồi tôi tìm các mẫu từ bài malware, như kết nối tới cùng một máy vào những thời điểm đều đặn, một lượt upload lớn tới IP lạ, hoặc tên DNS dài ngẫu nhiên. Phần lớn traffic là TLS, nên tôi làm việc với metadata: tên server từ SNI, IP, thời điểm và kích thước, và đối chiếu chúng với threat intelligence. Bản capture được giữ an toàn làm bằng chứng, và bất cứ gì tôi tìm được, như địa chỉ command and control, được đưa vào việc chặn và ngăn chặn.',
    },
  },
  primers: {},
}

export const CYBER_SECURITY_REVIEW_TEST_VI: TestVi = {
  choice: {
    'review-why': {
      question: 'Vì sao nên review bảo mật ở giai đoạn thiết kế?',
      options: ['Một lỗi tìm thấy trong thiết kế tốn ít hơn rất nhiều để sửa so với lỗi tìm thấy trên production', 'Vì code không thể có lỗi', 'Vì không được phép kiểm thử cho tới khi bản thiết kế đã được một đội bảo mật ký duyệt', 'Để sau này khỏi phải viết tài liệu: buổi review sẽ thay thế cho nó khi code đã xong'],
      explain: 'Một buổi [[security design review|review thiết kế bảo mật]] đưa bảo mật lên sớm hơn.',
    },
    'review-why-b': {
      question: 'Threat Modeling Manifesto dùng bốn câu hỏi nào?',
      options: ['Chúng ta đang làm gì? Cái gì có thể hỏng? Chúng ta sẽ làm gì với nó? Chúng ta đã làm đủ tốt chưa?', 'Ai, cái gì, ở đâu, khi nào?', 'Nó phải nhanh tới mức nào? Nó có thể lớn tới đâu? Nó được tốn bao nhiêu tiền? Ai trả tiền, và khi nào thì xong?', 'Lập kế hoạch, làm, kiểm tra, hành động?'],
      explain: 'Cùng bốn câu hỏi đó phù hợp với mọi buổi review thiết kế.',
    },
    'trust-boundaries': {
      question: 'Bạn tìm vấn đề ở đâu trước trong một data flow diagram?',
      options: ['Ở các trust boundary, nơi dữ liệu đi từ phần ít đáng tin sang phần đáng tin hơn', 'Ở màu của các hộp', 'Ở database, vì nó giữ dữ liệu và mọi cuộc tấn công đều bắt buộc phải bắt đầu từ chính chỗ đó', 'Ở mũi tên dài nhất trong sơ đồ, vì ở đó dữ liệu phải đi qua quãng đường xa nhất'],
      explain: 'Một [[trust boundary]] là nơi phải có các bước kiểm tra.',
    },
    'trust-boundaries-b': {
      question: 'Trong buổi review thiết kế, luồng nào cần kiểm tra input nhất?',
      options: ['Từ trình duyệt vào API', 'Từ API vào file log của chính nó', 'Giữa hai hàm trong một chương trình', 'Từ file cấu hình do nhóm viết'],
      explain: 'Trình duyệt là phần ít tin cậy nhất; dữ liệu từ đó vào API đi qua một [[trust boundary]].',
    },
    'stride-walk': {
      question: 'Trong STRIDE, biện pháp nào chủ yếu trả lời cho Repudiation?',
      options: ['Audit log mà người dùng không sửa được', 'Giới hạn số request ở trang đăng nhập và ở API', 'Mã hóa dữ liệu lưu trữ cho toàn bộ database', 'Kiểm tra đầu vào'],
      explain: 'Repudiation là chuyện chứng minh ai đã làm gì.',
    },
    'stride-walk-b': {
      question: 'Người dùng gọi được một endpoint admin vì việc kiểm tra chỉ diễn ra ở frontend. Đó là chữ cái STRIDE nào?',
      options: ['E: Elevation of privilege', 'S: Spoofing', 'R: Repudiation', 'D: Denial of service'],
      explain: 'Quyền phải được kiểm tra trên server.',
    },
    'risk-ranking': {
      question: 'Hai phát hiện: A có khả năng xảy ra 3 và ảnh hưởng 2; B có khả năng xảy ra 1 và ảnh hưởng 3. Cái nào trước?',
      options: ['A, với điểm 6 so với 3', 'B, vì ảnh hưởng quan trọng nhất', 'Cả hai bằng nhau', 'Không cái nào, báo cáo chung'],
      explain: 'Khả năng xảy ra × mức ảnh hưởng xếp hạng [[risk|rủi ro]].',
    },
    'risk-ranking-b': {
      question: 'Các phát hiện: A có khả năng 3 và tác động 3, B có 2 và 3, C có 1 và 3. Báo cáo theo thứ tự nào?',
      options: ['A, B, C', 'C, B, A', 'B, A, C', 'Gộp chung, không theo thứ tự'],
      explain: 'Điểm là 9, 6 và 3, nên [[risk|rủi ro]] lớn nhất đi trước.',
    },
    'review-checklist': {
      question: 'Một thiết kế cho server tải file từ bất kỳ URL nào người dùng đưa. Bạn nêu rủi ro nào trước?',
      options: ['SSRF: server có thể bị lừa gọi các địa chỉ nội bộ như metadata của cloud', 'XSS: tên của file có thể chứa một đoạn script chạy ngay trong nút tải về của trang đó', 'Hash mật khẩu yếu', 'Thiếu CDN'],
      explain: '[[ssrf|SSRF]]: chỉ cho phép https và chặn các dải IP nội bộ.',
    },
    'review-checklist-b': {
      question: 'Khi review một tính năng tải URL, bạn đặc biệt muốn server từ chối địa chỉ IP nào?',
      options: ['169.254.169.254, dịch vụ metadata của cloud', '8.8.8.8', '1.1.1.1', 'Bất kỳ IP nào có số 4'],
      explain: 'Metadata của cloud có thể trao thông tin đăng nhập cho một lỗi SSRF.',
    },
    'present': {
      question: 'Trong một buổi review lúc phỏng vấn, bạn nên làm gì trước khi gọi tên các mối đe dọa?',
      options: ['Hỏi hệ thống làm gì và điều gì quan trọng nhất, rồi vẽ nó ra', 'Liệt kê đủ mười mục của OWASP Top 10, bất kể hệ thống đó làm việc gì', 'Nói thiết kế này không an toàn', 'Bắt đầu viết luôn code cho các bản sửa, để bạn tiết kiệm được thời gian'],
      explain: 'Làm rõ, vẽ, đi qua các ranh giới, rồi xếp hạng.',
    },
    'present-b': {
      question: 'Công cụ nào viết threat model bằng code Python, để nó nằm cạnh code của hệ thống?',
      options: ['pytm', 'nmap', 'Wireshark', 'pip-audit'],
      explain: 'OWASP Threat Dragon và Microsoft Threat Modeling Tool thì dựa trên sơ đồ.',
    },
  },
  code: {},
  explain: {
    'review-reset': {
      question: 'Review thiết kế của tính năng “quên mật khẩu”: người dùng nhập email, nhận một link, và đặt mật khẩu mới.',
      points: [
        'Cùng một câu trả lời dù email có tồn tại hay không, và rate limit theo email và theo IP',
        'Một token dài ngẫu nhiên, lưu dạng hash, dùng một lần và có hạn ngắn',
        'Chỉ gửi link tới email đã đăng ký, dưới dạng link HTTPS',
        'Sau khi đặt lại, kết thúc các session khác, báo cho người dùng, và giữ MFA',
        'Ghi log mọi yêu cầu đặt lại và lần dùng để phát hiện lạm dụng',
      ],
      answer: 'Tôi sẽ vẽ ra trước: trình duyệt, API, database chứa reset token, và nhà cung cấp email, với ranh giới ở API. Để tránh lộ danh sách tài khoản, trang hiện cùng một thông báo dù email có tồn tại hay không, và các yêu cầu được rate limit theo email và theo IP. Token dài và ngẫu nhiên từ một bộ sinh an toàn, chỉ lưu dạng hash, dùng được một lần và trong thời gian ngắn như 30 phút. Link dùng HTTPS và chỉ gửi tới địa chỉ đã đăng ký. Sau khi đặt lại, chúng tôi kết thúc các session khác, gửi email báo người dùng rằng mật khẩu đã đổi, và vẫn hỏi MFA nếu nó đang bật. Mọi yêu cầu và lần đặt lại đều được ghi log để chúng tôi phát hiện lạm dụng.',
    },
  },
  primers: {},
}
