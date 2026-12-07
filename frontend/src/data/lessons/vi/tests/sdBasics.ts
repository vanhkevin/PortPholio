import type { TestVi } from '../types'

export const SD_BASICS_TEST_VI: TestVi = {
  choice: {
    'stateless-lb': {
      question: 'Người dùng bị đăng xuất ngẫu nhiên sau khi bạn thêm app server thứ hai sau load balancer. Vì sao?',
      options: [
        'Session được giữ trong bộ nhớ của từng server; request tiếp theo có thể tới server kia',
        'Load balancer xóa cookie',
        'Database quá chậm',
        'Hai server không dùng chung được một tên miền',
      ],
      explain: 'App server phải [[stateless]]: giữ session trong Redis hoặc database, hoặc trong một token có chữ ký.',
    },
    replicas: {
      question: 'App của bạn đọc 100 lần cho mỗi lần ghi và database đang ở mức 90% CPU. Cách nào giúp nhiều nhất?',
      options: [
        'Read replica: gửi lệnh đọc tới các bản sao, giữ lệnh ghi ở primary',
        'Một CDN lớn hơn',
        'Sharding lệnh ghi',
        'Thêm app server',
      ],
      explain: 'Điểm nghẽn là lệnh đọc. [[read replica|Replica]] tăng khả năng đọc; app server không phải là vấn đề.',
    },
    'cache-aside': {
      question: 'Trong pattern cache-aside, chuyện gì xảy ra khi cache **miss**?',
      options: [
        'App đọc database, lưu kết quả vào cache kèm TTL, rồi trả về',
        'Cache tự đọc database và app phải chờ',
        'Request thất bại',
        'App ghi vào database',
      ],
      explain: 'App tự quản lý cache: xem cache → khi miss thì đọc DB → nạp vào cache. Lần sau sẽ là hit.',
    },
    'stale-cache': {
      question: 'Một người dùng đổi tên trong profile, nhưng tên cũ vẫn hiện ra trong vài phút. Cách sửa thường dùng là gì?',
      options: [
        'Xóa (invalidate) cache key khi dữ liệu được ghi, và giữ TTL làm lưới an toàn',
        'Làm cache lớn hơn',
        'Tắt database',
        'Thêm một read replica',
      ],
      explain: 'Sau lệnh ghi, lần đọc tiếp theo sẽ miss và nạp lại cache bằng giá trị mới.',
    },
    queue: {
      question: 'Tải lên một video còn phải tạo thêm 5 kích thước của nó, mất một phút. Làm sao giữ request upload nhanh?',
      options: [
        'Đặt một job “xử lý video này” vào message queue và để các worker process làm ở background',
        'Bắt người dùng chờ 60 giây',
        'Làm việc đó trên load balancer',
        'Cache video',
      ],
      explain: '[[message queue]] đưa việc chậm ra khỏi request. Nếu worker làm không kịp, queue dài thêm chứ trang web không chậm đi.',
    },
    estimate: {
      options: ['116', '1157', '12', '86400'],
      explain: '1 triệu người dùng × 10 request = 10 triệu mỗi ngày, chia cho 86.400 giây ≈ trung bình 116 request mỗi giây.',
    },
    'stateless-lb-b': {
      question: 'Khi có nhiều app server, session đăng nhập nên nằm ở đâu?',
      options: [
        'Trong một kho dùng chung như Redis hoặc database, hoặc trong một token có chữ ký do client gửi lên',
        'Trong bộ nhớ của từng server',
        'Trong log của load balancer',
        'Trong CDN',
      ],
      explain: 'Khi đó server nào cũng kiểm tra được người dùng nào, và bạn thêm bớt server thoải mái.',
    },
    'replicas-b': {
      question: 'Một người dùng đăng bình luận, tải lại trang, và bình luận biến mất trong một giây. Lệnh đọc đi tới một replica. Vì sao?',
      options: [
        'Replication lag: replica chưa kịp chép dòng mới',
        'Cache đã xóa nó',
        'Load balancer làm mất request',
        'CDN chặn nó',
      ],
      explain: 'Replica luôn chậm hơn một chút. Cách sửa hay dùng: đọc các lệnh ghi gần đây của chính người dùng từ primary.',
    },
    'cache-aside-b': {
      options: ['3', '2', '5', '1'],
      explain: 'a miss, a hit, b miss, b hit, c miss: 3 lần đọc database cho 5 request.',
    },
    'stale-cache-b': {
      question: 'Vì sao vẫn đặt TTL dù bạn đã xóa key mỗi lần ghi?',
      options: [
        'Làm lưới an toàn: nếu một lần invalidate bị sót (bug, crash), giá trị cũ vẫn hết hạn',
        'Để đọc nhanh hơn',
        'Vì Redis bắt buộc',
        'Để tiết kiệm dung lượng đĩa',
      ],
      explain: 'Code invalidate có thể lỗi. TTL giới hạn thời gian một giá trị sai còn tồn tại.',
    },
    'queue-b': {
      question: 'Nhà cung cấp email của bạn sập 10 phút, nhưng đăng ký vẫn chạy và email chào mừng tới sau. Vì sao?',
      options: [
        'Bước đăng ký chỉ đặt một job “gửi email” vào queue; worker thử lại sau khi nhà cung cấp hoạt động lại',
        'CDN đã gửi các email',
        'Load balancer đã lưu chúng',
        'Database gửi email',
      ],
      explain: 'Queue tách rời các phần của hệ thống: một phần có thể sập mà không chặn phần kia.',
    },
    'estimate-b': {
      question: 'Mỗi ngày 1 triệu người dùng tải lên một ảnh 1 MB. Mỗi ngày cần thêm khoảng bao nhiêu dung lượng lưu trữ?',
      options: ['Khoảng 1 TB', 'Khoảng 1 GB', 'Khoảng 1 PB', 'Khoảng 1 MB'],
      explain: '1.000.000 × 1 MB = 1.000.000 MB = 1.000 GB ≈ 1 TB. Mỗi năm khoảng 365 TB, chưa tính các bản sao.',
    },
  },
  code: {
    'route-query': {
      title: 'Chuyển query tới primary hoặc replica',
      prompt: 'Trả về `"primary"` với SQL **thay đổi** dữ liệu (bắt đầu bằng `INSERT`, `UPDATE` hoặc `DELETE`, chữ hoa hay thường đều được, có thể có khoảng trắng phía trước) và `"replica"` với mọi thứ khác.',
      hint: '`first = sql.strip().split()[0].upper()`, rồi kiểm tra nó với một set các từ.',
    },
  },
  explain: {
    'scale-story': {
      question: '“App của bạn chạy trên một server và đang tiến tới một triệu người dùng.” Trình bày cách bạn scale nó, từng bước một, và vì sao có mỗi bước.',
      points: [
        'Khởi đầu: app + database trên một máy; một single point of failure',
        'Chuyển database ra máy riêng; scale up trước (đơn giản)',
        'Nhiều app server stateless sau một load balancer có health check; session trong Redis hoặc token',
        'Read replica cho tải đọc nhiều; failover cho primary; sharding về sau nếu lệnh ghi không vừa',
        'Cache (cache-aside + TTL) cho dữ liệu nóng, CDN cho file tĩnh, queue + worker cho việc chậm; đo trước mỗi bước',
      ],
      answer: 'Lúc đầu web app và database dùng chung một máy: đơn giản nhưng là single point of failure. Các bước đầu tiên là chuyển database ra server riêng và scale up, vì máy lớn hơn không cần sửa code. Khi một app server không đủ, tôi chạy nhiều server sau một load balancer có kiểm tra health; để làm vậy app server phải stateless, nên session được chuyển sang Redis hoặc vào token. Hầu hết app đọc nhiều hơn ghi rất nhiều, nên tiếp theo tôi thêm read replica cho lệnh đọc và giữ lệnh ghi ở primary, kèm failover để một replica thay thế khi primary chết. Dữ liệu nóng đi vào cache theo pattern cache-aside với TTL, gánh bớt phần lớn lệnh đọc khỏi database, còn ảnh, CSS và JavaScript đi lên CDN gần người dùng. Việc chậm như gửi email hay resize ảnh được đưa vào message queue do các worker background xử lý. Chỉ khi lệnh ghi vượt quá một primary tôi mới shard dữ liệu theo user id. Ở mỗi bước tôi sẽ đo trước, để sửa đúng điểm nghẽn thật.',
    },
  },
  primers: {},
}
