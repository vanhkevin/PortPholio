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
      options: ['lost laptop', 'typo', 'sql injection', 'nothing'],
      explain: 'Chỉ "lost laptop" (2 × 4 = 8) và "sql injection" (4 × 5 = 20) đạt 8; sắp từ nhỏ tới lớn thì "lost laptop" đứng đầu.',
    },
    'attack-surface': {
      question: 'Thay đổi nào làm attack surface nhỏ lại?',
      options: ['Tắt một API endpoint cũ không ai dùng', 'Thêm một trang upload file mới', 'Mở port của database ra internet', 'Cài thêm ba thư viện'],
      explain: 'Ít chỗ gửi dữ liệu vào hơn nghĩa là ít cửa hơn. Các thay đổi còn lại đều làm [[attack surface]] lớn thêm.',
    },
    'attack-surface-b': {
      question: 'Cái gì thuộc về attack surface của một web app?',
      options: ['Mọi form, API endpoint, chỗ upload và thư viện nhận dữ liệu từ bên ngoài', 'Chỉ trang đăng nhập', 'Chỉ database', 'Chỉ phần code do đội bảo mật viết'],
      explain: '[[attack surface|Attack surface]] là mọi chỗ mà kẻ tấn công gửi được thứ gì đó vào.',
    },
    'defense-in-depth': {
      question: 'Vì sao vẫn kiểm tra quyền trong API khi trang web đã giấu nút admin?',
      options: ['Defense in depth: nếu một lớp hỏng hoặc bị bỏ qua, lớp sau vẫn chặn được kẻ tấn công', 'Vì trang web chạy chậm', 'Để code ngắn hơn', 'Không cần, khi nút đã bị giấu'],
      explain: 'Ai cũng gọi được API mà không cần qua trang web của bạn. [[defense in depth|Nhiều lớp]] nghĩa là một sai sót chưa phải là hết.',
    },
    'defense-in-depth-b': {
      question: 'Cách bố trí nào là ví dụ của defense in depth?',
      options: ['Đăng nhập, rồi kiểm tra quyền trong API, rồi dữ liệu được mã hóa trong database', 'Một mật khẩu thật mạnh dùng chung cho mọi người', 'Một URL admin bí mật không ai biết', 'Tin mọi request đến từ trong văn phòng'],
      explain: '[[defense in depth|Nhiều lớp]]: khi một lớp hỏng, lớp sau vẫn bảo vệ dữ liệu. URL bí mật không phải là một lớp.',
    },
    'least-privilege': {
      question: 'Một service chỉ gửi email báo cáo hằng tuần. Nó nên có quyền gì với database?',
      options: ['Chỉ đọc các bảng mà báo cáo cần', 'Toàn quyền admin, cho chắc', 'Quyền giống app chính', 'Quyền ghi vào mọi bảng'],
      explain: '[[least privilege|Least privilege]]: chỉ những gì công việc cần, nên service bị chiếm cũng gây được rất ít thiệt hại.',
    },
    'least-privilege-b': {
      options: ['False', 'True', 'None', 'delete'],
      explain: 'Role "reporter" chỉ có "read", nên hỏi "delete" thì ra False.',
    },
  },
  code: {
    'can-access': {
      title: 'Mặc định là từ chối',
      prompt: '`roles` cho biết mỗi người dùng có danh sách role nào, còn `grants` cho biết mỗi role được làm những action nào (một set). Trả về `True` khi **bất kỳ** role nào của người dùng cho phép `action`. Người dùng lạ và role lạ không được gì.',
      hint: 'Dùng `roles.get(user, [])` và `grants.get(role, set())`, để cái gì lạ cũng thành rỗng.',
    },
  },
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
      options: ['Khi nó còn là bản thiết kế, trước khi phần lớn code được viết', 'Sau khi đã bị hack', 'Chỉ mỗi năm một lần', 'Ngay trước khi bán công ty'],
      explain: 'Đổi thiết kế thì rẻ. Đổi code trên production thì đắt. [[threat model|Threat model]] có ích nhất khi làm sớm.',
    },
    'four-questions-b': {
      question: 'Câu nào là một trong bốn câu hỏi của threat modeling?',
      options: ['Điều gì có thể sai?', 'Ngôn ngữ nào nhanh nhất?', 'Chúng ta có bao nhiêu người dùng?', 'Ai viết đoạn code này?'],
      explain: 'Bốn câu hỏi: chúng ta đang làm gì, điều gì có thể sai, chúng ta sẽ làm gì với nó, chúng ta đã làm đủ tốt chưa.',
    },
    'trust-boundary': {
      question: 'Trong data flow diagram, bạn tìm threat ở đâu trước?',
      options: ['Nơi mũi tên đi qua trust boundary, ví dụ từ internet vào API', 'Bên trong database', 'Ở màu sắc của sơ đồ', 'Chỉ ở các mũi tên bên trong mạng công ty'],
      explain: 'Dữ liệu đi qua [[trust boundary]] đến từ nơi kém tin cậy hơn, nên cần được kiểm tra.',
    },
    'trust-boundary-b': {
      options: ['2', '1', '3', '0'],
      explain: 'browser → api đổi vùng, api → partner cũng đổi vùng. api → db vẫn ở trong "company".',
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
  code: {
    'open-threats': {
      title: 'Danh sách threat cho sprint tới',
      prompt: 'Mỗi threat là một dict có `name`, `likelihood`, `impact` (từ 1 tới 5) và `status` (`"open"` hoặc `"done"`). Trả về tên của các threat **đang open**, `likelihood * impact` lớn nhất đứng trước. Điểm bằng nhau thì sắp theo tên.',
      hint: 'Lọc theo `status == "open"`, rồi sắp xếp với key `(-score, name)`.',
    },
  },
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
      options: ['64 64', '1 21', '64 128', '32 32'],
      explain: 'Hex digest của SHA-256 luôn dài 64 ký tự, dù là một byte hay cả một cuốn sách.',
    },
    'hash-integrity': {
      question: 'Trang tải về ghi SHA-256 của bộ cài. Kiểm tra nó cho bạn biết điều gì?',
      options: ['Bản của bạn có giống từng byte với file mà trang mô tả không', 'Chương trình có lỗi hay không', 'Ai viết chương trình', 'Tải về có nhanh không'],
      explain: 'Cùng dấu vân tay nghĩa là cùng các byte: hash bảo vệ [[integrity]]. Nó không nói gì về lỗi.',
    },
    'hash-integrity-b': {
      question: 'Bạn hash file vừa tải và dấu vân tay khác với trên website. Bạn làm gì?',
      options: ['Không chạy nó; tải lại từ nguồn chính thức và kiểm tra lại', 'Cứ chạy, hash hay sai lắm', 'Đổi tên file rồi chạy', 'Chỉ kiểm tra dung lượng file thay vào đó'],
      explain: 'Dấu vân tay khác nghĩa là các byte khác: file bị hỏng hoặc bị sửa trên đường đi.',
    },
    'weak-hashes': {
      question: 'Hôm nay bạn chọn hash nào để kiểm tra file chống lại kẻ tấn công?',
      options: ['SHA-256', 'MD5', 'SHA-1', 'hash() có sẵn của Python'],
      explain: 'MD5 và SHA-1 đã có collision, còn hash() chỉ dùng cho dictionary. Hãy dùng SHA-256 hoặc SHA-3.',
    },
    'weak-hashes-b': {
      question: 'Điều gì đã xảy ra với SHA-1 năm 2017?',
      options: ['Các nhà nghiên cứu tạo ra hai file PDF khác nhau có cùng dấu vân tay SHA-1', 'Nó trở thành chuẩn mới cho mật khẩu', 'Nó bị MD5 thay thế', 'Không có gì, nó vẫn được khuyên dùng'],
      explain: 'Một collision thật (SHAttered) nghĩa là kẻ tấn công có thể tráo một file bằng file khác có cùng dấu vân tay.',
    },
    'hmac-proof': {
      question: 'Vì sao Stripe gửi HMAC của mỗi webhook thay vì chỉ SHA-256 của body?',
      options: ['Chỉ ai biết secret chung mới tạo được HMAC đúng; còn SHA-256 thì ai cũng tính được', 'HMAC ngắn hơn', 'SHA-256 không dùng được với JSON', 'HMAC còn mã hóa luôn body'],
      explain: 'Kẻ tấn công sửa body thì tính được SHA-256 mới, nhưng không tạo được [[hmac|HMAC]] mới nếu không có secret.',
    },
    'hmac-proof-b': {
      question: 'HMAC cần thứ gì mà hash thường không cần?',
      options: ['Một khóa bí mật chung giữa bên gửi và bên nhận', 'Một public key', 'Một chứng chỉ', 'Kết nối internet'],
      explain: 'Khóa bí mật là thứ khiến người ngoài không thể giả mạo [[hmac|HMAC]].',
    },
    'constant-time': {
      question: 'Vì sao so chữ ký webhook bằng hmac.compare_digest mà không dùng ==?',
      options: ['== có thể dừng ở ký tự khác đầu tiên, nên thời gian phản hồi làm lộ chữ ký từng bước', '== không dùng được với chuỗi', 'compare_digest nhanh hơn', 'compare_digest còn kiểm tra cả timestamp'],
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
  code: {
    'tampered-records': {
      title: 'Tìm bản ghi bị sửa',
      prompt: 'Mỗi bản ghi là `(data, saved)`: `data` là bytes và `saved` là SHA-256 hex digest lưu lúc ghi bản ghi. Trả về **chỉ số** của các bản ghi mà dữ liệu không còn khớp với digest đã lưu.',
      hint: 'Duyệt bằng `enumerate(records)` và giữ `i` khi `hashlib.sha256(data).hexdigest() != saved`.',
    },
  },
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
      options: ['Đối xứng dùng một khóa chung; bất đối xứng dùng public key để khóa và private key để mở', 'Đối xứng cho chữ, bất đối xứng cho ảnh', 'Bất đối xứng nhanh hơn', 'Đối xứng không cần khóa'],
      explain: '[[symmetric encryption|Đối xứng]]: một khóa cho cả hai việc. [[asymmetric encryption|Bất đối xứng]]: một cặp khóa.',
    },
    'sym-asym-b': {
      question: 'Câu nào về mã hóa bất đối xứng là đúng?',
      options: ['Ai cũng khóa được tin nhắn bằng public key, nhưng chỉ private key mở được', 'Private key phải chia sẻ cho mọi người', 'Nó dùng một khóa cho cả khóa lẫn mở', 'Nó nhanh hơn mã hóa đối xứng'],
      explain: 'Đó là lý do nó dùng được giữa những người lạ: công bố [[public key]] là an toàn.',
    },
    'hybrid': {
      question: 'Vì sao TLS không mã hóa toàn bộ dữ liệu bằng khóa bất đối xứng?',
      options: ['Mã hóa bất đối xứng chậm; nó dùng để thỏa thuận khóa, rồi mã hóa đối xứng nhanh chở dữ liệu', 'Khóa bất đối xứng không an toàn', 'Trình duyệt không hỗ trợ khóa bất đối xứng', 'Có, nó mã hóa mọi byte như vậy'],
      explain: 'Hệ thống thật dùng cả hai: bất đối xứng để lập bí mật, đối xứng để có tốc độ.',
    },
    'hybrid-b': {
      options: ['42', '17', '3233', '2753'],
      explain: 'Khóa bằng e rồi mở bằng d sẽ trả lại số ban đầu.',
    },
    'aead': {
      question: 'Vì sao AES-GCM tốt hơn mã hóa không có MAC?',
      options: ['Nó còn phát hiện thay đổi: giải mã thất bại nếu ciphertext bị sửa', 'Nó làm ciphertext nhỏ hơn', 'Nó không cần khóa', 'Nó giấu được độ dài tin nhắn'],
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
      options: ['Dùng thư viện nổi tiếng như cryptography; thiết kế bí mật thường dễ bị phá', 'Tuyệt, thuật toán bí mật là an toàn nhất', 'Được, nếu code có unit test', 'Được, nếu khóa đủ dài'],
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
  code: {
    'recover-key': {
      title: 'Một tin nhắn đã biết là đủ',
      prompt: 'Với cipher XOR đồ chơi, `ciphertext[i] = plain[i] ^ key[i]`. Cho một tin nhắn `plain` và `ciphertext` của nó (cùng độ dài), trả về các byte của khóa. Đây là lý do khóa dùng một lần không bao giờ được dùng hai lần.',
      hint: 'XOR tự là phép ngược của chính nó: `plain ^ key ^ plain == key`.',
    },
  },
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
      options: ['Nó đến từ chủ của private key của nhà phát hành và không bị sửa', 'Nó không có lỗi', 'Nó được tải qua TLS', 'Không ai khác đã đọc nó'],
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
      options: ['Ký các bản phát hành giả mà phần mềm của mọi người đều chấp nhận', 'Chỉ đọc được các bản phát hành cũ', 'Không làm gì được, họ còn cần public key', 'Chỉ làm chậm việc tải về'],
      explain: 'Private key là quyền ký. Đó là lý do nó nằm trong một dịch vụ ký được bảo vệ.',
    },
    'sig-vs-hmac': {
      question: 'Hàng nghìn điện thoại phải kiểm tra một bản cập nhật là thật. Vì sao dùng chữ ký thay vì HMAC?',
      options: ['Với HMAC, mọi điện thoại sẽ giữ secret và tạo được bản cập nhật giả; chữ ký chỉ cần public key để kiểm tra', 'HMAC quá chậm trên điện thoại', 'Chữ ký ngắn hơn', 'HMAC không dùng được với file'],
      explain: 'Khóa [[hmac|HMAC]] vừa tạo vừa kiểm tra, nên phải giữ bí mật. Chữ ký tách riêng hai quyền đó.',
    },
    'sig-vs-hmac-b': {
      question: 'Server của bạn trao đổi với một đối tác và hai bên giữ một secret chung. Cách nào hợp nhất để kiểm tra request của họ?',
      options: ['HMAC với secret chung', 'Một certificate authority', 'Mã hóa at rest', 'Một public key đăng trên website'],
      explain: 'Giữa hai bên đã có secret chung, [[hmac|HMAC]] đơn giản và đủ dùng.',
    },
    'certificate-ca': {
      question: 'Cốt lõi của chứng chỉ cho shop.example chứa gì?',
      options: ['Public key của shop.example, được một certificate authority ký', 'Private key của shop.example', 'Mật khẩu của admin trang web', 'Danh sách mọi người dùng của shop'],
      explain: '[[certificate|Chứng chỉ]] là một tuyên bố đã ký: public key này thuộc về tên này. [[certificate authority|Certificate authority]] ký nó.',
    },
    'certificate-ca-b': {
      question: 'Trình duyệt quyết định tin chứng chỉ của một trang web thế nào?',
      options: ['Lần theo chuỗi chữ ký lên tới một root CA nó đã tin, và kiểm tra tên và ngày', 'Tin mọi chứng chỉ trang web gửi', 'Hỏi người dùng mỗi lần', 'Kiểm tra trang tải có nhanh không'],
      explain: 'Chuỗi kết thúc ở một [[certificate authority|root CA]] có sẵn trong trình duyệt hoặc hệ điều hành.',
    },
    'cert-expiry': {
      question: 'Chứng chỉ Let’s Encrypt dùng được 90 ngày. Cách xử lý an toàn là gì?',
      options: ['Tự động gia hạn và cảnh báo trước ngày hết hạn', 'Ghi ngày vào lịch rồi gia hạn bằng tay', 'Mua chứng chỉ không bao giờ hết hạn', 'Tắt kiểm tra ngày trong trình duyệt'],
      explain: 'Thời hạn ngắn chỉ an toàn khi gia hạn tự động. Gia hạn bằng tay là cách chứng chỉ hết hạn làm sập trang web.',
    },
    'cert-expiry-b': {
      options: ['60', '59', '30', '2'],
      explain: 'Trừ hai ngày cho ra một timedelta; .days là số ngày giữa chúng.',
    },
    'signatures-daily': {
      question: 'Cái nào dưới đây dựa vào chữ ký số?',
      options: ['Điện thoại từ chối cài bản cập nhật app đã bị sửa', 'Ô mật khẩu che các ký tự bạn gõ', 'Index của database làm truy vấn nhanh hơn', 'Load balancer chia request'],
      explain: 'App store và hệ điều hành kiểm tra chữ ký trước khi cài bất cứ thứ gì.',
    },
    'signatures-daily-b': {
      question: 'Vì sao service nào cũng kiểm tra được token đã ký mà không cần gọi server đăng nhập?',
      options: ['Nó chỉ cần public key của server đăng nhập để kiểm tra chữ ký', 'Token được mã hóa bằng mật khẩu ai cũng biết', 'Service nào cũng có private key', 'Không ai sửa được token'],
      explain: 'Kiểm tra chỉ cần public key, thứ có thể chia sẻ cho mọi service.',
    },
  },
  code: {
    'cert-status': {
      title: 'Trạng thái chứng chỉ',
      prompt: 'Mỗi chứng chỉ là `(name, not_before, not_after)` với giá trị `date`. Trả về dict ánh xạ mỗi tên sang `"valid"`, `"expired"` (hôm nay sau `not_after`) hoặc `"not yet valid"` (hôm nay trước `not_before`). Cả hai ngày đầu cuối đều tính là hợp lệ.',
      hint: 'Kiểm tra `today > not_after` trước, rồi `today < not_before`, còn lại là hợp lệ.',
    },
  },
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
      options: ['Nó nhanh, nên kẻ tấn công thử được cực nhiều lần đoán và dùng bảng tính sẵn', 'Nó tạo hash quá dài', 'Nó không hash được chữ Unicode', 'Nó không phải một chiều'],
      explain: 'Tốc độ giúp kẻ tấn công. Hash nhanh không có salt sẽ thua một [[rainbow table|bảng tra]] mật khẩu phổ biến.',
    },
    'fast-hash-b': {
      question: 'Tấn công bằng rainbow table, hay bảng tra, là gì?',
      options: ['Hash sẵn nhiều mật khẩu phổ biến một lần, rồi tra các hash bị lộ trong danh sách đó', 'Đoán mật khẩu theo màu sắc', 'Lấy cắp salt trong database', 'Làm chậm trang đăng nhập'],
      explain: '[[rainbow table|Bảng tra]] chỉ hiệu quả khi hash không có salt.',
    },
    'salt': {
      question: 'Hai người dùng cùng chọn “qwerty123”. Với salt đúng cách, hash đã lưu của họ trông thế nào?',
      options: ['Khác nhau, vì mỗi người có salt ngẫu nhiên riêng', 'Giống nhau, vì mật khẩu giống nhau', 'Trống, vì salt thay thế hash', 'Giống nhau, nhưng đã mã hóa'],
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
      options: ['Một lần đăng nhập gần như không thấy, nhưng hàng tỷ lần đoán trở nên rất tốn kém', 'Để người dùng không đăng nhập quá thường xuyên', 'Vì hash nhanh không phải một chiều', 'Để tiết kiệm bộ nhớ'],
      explain: 'Chi phí đó làm khổ kẻ tấn công hơn nhiều so với người dùng.',
    },
    'nist-rules': {
      question: 'Quy tắc nào khớp với NIST SP 800-63B cho mật khẩu là yếu tố duy nhất?',
      options: ['Ít nhất 15 ký tự, kiểm tra với danh sách mật khẩu phổ biến hoặc đã bị lộ', 'Ít nhất 8 ký tự gồm một chữ số, một ký hiệu và một chữ hoa', 'Bắt đổi mỗi 90 ngày', 'Một gợi ý mật khẩu mà người dùng xem được'],
      explain: 'NIST bỏ quy tắc thành phần và việc bắt đổi định kỳ, thay bằng độ dài cộng với blocklist.',
    },
    'nist-rules-b': {
      question: 'Mật khẩu của một người dùng đã hai năm không đổi và không có dấu hiệu bị lộ. NIST nói gì?',
      options: ['Không bắt đổi; chỉ bắt đổi khi có bằng chứng bị lộ', 'Bắt đổi mỗi 90 ngày', 'Khóa tài khoản', 'Yêu cầu người dùng thêm một ký hiệu'],
      explain: 'Bắt đổi định kỳ sinh ra các mẫu yếu như Summer2026!, nên NIST đã bỏ nó.',
    },
    'password-check': {
      question: 'Vì sao lưu thuật toán và số vòng lặp cạnh mỗi hash mật khẩu?',
      options: ['Để kiểm tra được hash cũ và nâng cấp lên thông số mạnh hơn ở lần đăng nhập tới', 'Để người dùng xem được', 'Vì hash không kiểm tra được nếu không giải mã', 'Để database nhỏ hơn'],
      explain: 'Có thông số đã lưu, bản ghi cũ vẫn kiểm tra được và có thể hash lại với chi phí cao hơn.',
    },
    'password-check-b': {
      options: ['600000', 'pbkdf2_sha256', 'ab12', 'cd34'],
      explain: 'Phần tử chỉ số 1 sau khi tách theo "$" là số vòng lặp.',
    },
  },
  code: {
    'crack-unsalted': {
      title: 'Vì sao salt quan trọng',
      prompt: '`leak` ánh xạ người dùng sang hash SHA-256 hex **không có salt** của mật khẩu họ. `wordlist` là danh sách mật khẩu phổ biến. Trả về dict các người dùng bạn bẻ được, ánh xạ sang mật khẩu của họ.',
      hint: 'Tạo trước một dict `{hash: word}` từ wordlist, rồi tra hash của từng người dùng trong đó.',
    },
  },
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
      options: ['43', '32', '64', '256'],
      explain: '32 byte ngẫu nhiên ở dạng base64url cần 43 ký tự.',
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
      options: ['Kẻ tấn công có thể đã cài sẵn id cũ trước khi đăng nhập và sẽ dùng chung session đã đăng nhập', 'Để cookie nhỏ hơn', 'Vì id hết hạn sau mỗi request', 'Để người dùng đăng nhập được hai lần'],
      explain: 'Đổi id sau khi đăng nhập chặn [[session fixation]].',
    },
    'session-fixation-b': {
      question: 'Kẻ tấn công gửi cho nạn nhân một link đặt session id là "abc", rồi nạn nhân đăng nhập. Điều gì chặn được tấn công này?',
      options: ['Server cấp session id mới khi đăng nhập, nên "abc" vẫn ở trạng thái chưa đăng nhập', 'Cookie có hạn dùng dài', 'Mật khẩu được hash bằng Argon2id', 'Trang có thiết kế đẹp'],
      explain: 'Đổi id sau khi đăng nhập phá được [[session fixation]].',
    },
    'jwt-readable': {
      question: 'Payload của một JWT chứa email người dùng. Ai đọc được nó?',
      options: ['Bất kỳ ai có token, vì payload chỉ là base64url', 'Chỉ server có secret', 'Không ai, nó đã được mã hóa', 'Chỉ người dùng, bằng mật khẩu của họ'],
      explain: '[[jwt|JWT]] được ký, không được mã hóa. Đừng bao giờ để bí mật trong đó.',
    },
    'jwt-readable-b': {
      options: ['viewer', 'admin', 'eyJyb2xlIjogInZpZXdlciJ9', 'None'],
      explain: 'Giải mã base64url không cần khóa: ai cũng đọc được payload.',
    },
    'jwt-verify': {
      question: 'Một token tới với "alg": "none" trong header. Server nên làm gì?',
      options: ['Từ chối: chỉ chấp nhận thuật toán mà server mong đợi', 'Chấp nhận, vì không có chữ ký để kiểm tra', 'Chấp nhận nếu payload trông bình thường', 'Đổi sang thuật toán ghi trong header'],
      explain: 'Kẻ tấn công đặt alg là none để bỏ qua bước kiểm tra chữ ký. Luôn cố định các thuật toán được phép.',
    },
    'jwt-verify-b': {
      question: 'Người dùng sửa payload JWT của họ từ "role": "viewer" thành "role": "admin". Điều gì làm nó không có tác dụng?',
      options: ['Chữ ký không còn khớp với payload đã sửa', 'Payload đã được mã hóa', 'Trình duyệt chặn việc sửa', 'Không gì cả, server tin role'],
      explain: 'Không có secret thì người dùng không tạo được chữ ký hợp lệ mới.',
    },
    'session-vs-jwt': {
      question: 'Khi người dùng bấm “đăng xuất khỏi mọi thiết bị”, cách nào dễ hủy ngay hơn?',
      options: ['Session trên server: xóa chúng trên server', 'JWT sống lâu: tự chúng sẽ hết hạn', 'Cả hai dễ như nhau', 'Không cách nào hủy được'],
      explain: 'JWT còn hiệu lực tới exp trừ khi bạn thêm cơ chế phụ. Session đã xóa là hết.',
    },
    'session-vs-jwt-b': {
      question: 'Vì sao access token JWT thường hết hạn sau vài phút?',
      options: ['Vì chúng khó hủy, đời sống ngắn hạn chế thiệt hại nếu một token bị đánh cắp', 'Vì JWT to dần theo thời gian', 'Vì chữ ký bị mòn', 'Để người dùng đăng nhập nhiều hơn'],
      explain: 'Đời sống ngắn cộng với refresh token mà server hủy được giúp lấy lại quyền kiểm soát.',
    },
  },
  code: {
    'active-sessions': {
      title: 'Kết thúc session không hoạt động',
      prompt: '`sessions` ánh xạ session id sang `(user, last_seen)` tính bằng giây. Trả về một dict **mới** đã bỏ các session không hoạt động quá `idle_limit` giây tại thời điểm `now`. Session không hoạt động đúng bằng `idle_limit` thì giữ lại.',
      hint: 'Dùng dict comprehension và giữ các mục có `now - last_seen <= idle_limit`.',
    },
  },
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
      options: ['Một access token giới hạn ở scope lịch', 'Mật khẩu Google của bạn', 'Toàn quyền tài khoản Google của bạn', 'Một bản sao điện thoại của bạn'],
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
      options: ['Một code sống ngắn, server của app đổi nó lấy token', 'Mật khẩu của người dùng', 'Access token trong URL', 'Client secret'],
      explain: 'Chỉ code đi qua trình duyệt; token tới server của app.',
    },
    'auth-code-flow-b': {
      question: 'Vì sao không nên dùng implicit flow cũ (response_type=token)?',
      options: ['Nó đặt access token trong URL, nơi token có thể lộ qua lịch sử duyệt web và log', 'Nó quá chậm', 'Nó cần mật khẩu', 'Nó không chạy trong trình duyệt'],
      explain: 'OWASP đánh dấu implicit grant là đã lỗi thời: đừng dùng.',
    },
    'state-pkce': {
      question: 'PKCE bảo vệ chống lại điều gì?',
      options: ['Ai đó đánh cắp authorization code rồi dùng nó, vì họ không có code verifier', 'Trang đăng nhập chậm', 'Người dùng quên mật khẩu', 'Chứng chỉ hết hạn'],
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
      options: ['287082 081804', '287082 81804', '94287082 07081804', '287082 7081804'],
      explain: 'zfill(6) thêm số 0 bên trái, nên số 0 đầu của 081804 được giữ lại.',
    },
    'phishing-resistant': {
      question: 'Yếu tố thứ hai nào mà trang đăng nhập giả không vượt qua được?',
      options: ['Passkey hoặc khóa bảo mật (WebAuthn)', 'Mã SMS', 'Mã TOTP từ app', 'Mã gửi qua email'],
      explain: '[[passkey|Passkey]] gắn với domain thật, nên không hoạt động trên domain giả.',
    },
    'phishing-resistant-b': {
      question: 'Vì sao mã SMS là yếu tố thứ hai phổ biến yếu nhất?',
      options: ['Kẻ tấn công có thể chuyển số điện thoại sang SIM của họ (SIM swap) và nhận mã', 'Mã SMS quá dài', 'Điện thoại không đọc được SMS', 'Mã SMS không bao giờ hết hạn'],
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
