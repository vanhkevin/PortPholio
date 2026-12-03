import type { TestVi } from '../types'

export const SD_BASICS_TEST_VI: TestVi = {
  choice: {
    'vert-horiz': {
      question: 'Giới hạn chính của vertical scaling (một máy lớn hơn) là gì?',
      options: [
        'Có một máy lớn nhất mà bạn mua được, nó rất đắt, và vẫn chỉ là một máy có thể chết',
        'Nó cần một load balancer',
        'Nó buộc phải viết lại app',
        'Nó làm database chậm hơn',
      ],
      explain: '[[vertical scaling|Scale up]] là bước đầu dễ dàng, không phải sửa code, nhưng nó có trần và vẫn giữ nguyên [[single point of failure]].',
    },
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
    'health-check': {
      question: 'Vì sao load balancer chạy health check?',
      options: [
        'Để ngừng gửi traffic tới server đã chết hoặc bị hỏng',
        'Để đo tốc độ internet của người dùng',
        'Để mã hóa traffic',
        'Để khởi động lại database',
      ],
      explain: 'Không có health check, một server đã chết vẫn nhận phần request của nó, và những người dùng đó sẽ thấy lỗi.',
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
    failover: {
      question: 'Database primary bị sập. Failover làm gì?',
      options: [
        'Nâng một replica lên làm primary mới, để lệnh ghi tiếp tục được',
        'Khôi phục bản backup hôm qua',
        'Gửi mọi lệnh ghi vào cache',
        'Dừng trang web cho tới khi có người sửa',
      ],
      explain: '[[failover|Failover]] giúp database không còn là single point of failure. Các lệnh ghi chưa kịp tới replica có thể bị mất.',
    },
    sharding: {
      question: 'Khi nào bạn cần sharding thay vì chỉ dùng replica?',
      options: [
        'Khi lượng ghi hoặc kích thước dữ liệu không còn vừa một máy primary',
        'Khi lệnh đọc chậm',
        'Khi bạn thêm CDN',
        'Luôn luôn, ngay từ ngày đầu',
      ],
      explain: 'Replica sao chép **cùng một** dữ liệu, nên chúng không giúp được lệnh ghi. [[sharding|Sharding]] chia dữ liệu theo một key (ví dụ `user_id`) ra nhiều máy.',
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
    cdn: {
      question: 'CDN làm gì cho một trang chia sẻ ảnh?',
      options: [
        'Phục vụ ảnh và các file tĩnh khác từ server gần người dùng, nên chúng tải nhanh và không đi qua app server của bạn',
        'Lưu mật khẩu của người dùng',
        'Cân bằng lệnh ghi giữa các database shard',
        'Chạy các job background',
      ],
      explain: '[[cdn|CDN]] cache file tĩnh ở edge, gần người dùng.',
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
    'interview-order': {
      question: 'Trong một buổi phỏng vấn System Design, việc **đầu tiên** bạn làm là gì?',
      options: [
        'Hỏi về yêu cầu và quy mô: hệ thống phải làm gì, bao nhiêu người dùng, đọc nhiều hay ghi nhiều',
        'Vẽ các bảng database',
        'Chọn Kafka hay RabbitMQ',
        'Viết code cho API',
      ],
      explain: 'Yêu cầu quyết định mọi thứ khác. Thiết kế khi chưa biết quy mô là lỗi phổ biến nhất.',
    },
    'vert-horiz-b': {
      question: 'Horizontal scaling cần gì mà vertical scaling không cần?',
      options: [
        'Một load balancer phía trước, và app server không giữ trạng thái người dùng',
        'CPU lớn hơn',
        'Một ngôn ngữ lập trình mới',
        'Không cần gì thêm',
      ],
      explain: 'Thêm máy cùng làm một việc chỉ chạy được khi máy nào cũng trả lời được request nào.',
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
    'health-check-b': {
      options: ["['a', 'b', 'a']", "['a', 'a', 'b']", "['b', 'a', 'b']", "['a', 'b']"],
      explain: '`cycle` lặp lại list mãi mãi: a, b, a, b, … Round robin chính là như vậy.',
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
    'failover-b': {
      question: 'Trong “hai app server, một load balancer, một database không có replica”, phần nào là single point of failure?',
      options: ['Database (và load balancer duy nhất)', 'Các app server', 'Không có', 'Chỉ DNS'],
      explain: 'Thứ gì chỉ có một và hệ thống dừng lại khi thiếu nó, thì đó là [[single point of failure]].',
    },
    'sharding-b': {
      question: 'Bạn shard người dùng theo `user_id % 4`. Vì sao shard key quan trọng?',
      options: [
        'Nó quyết định dữ liệu và traffic được chia đều tới đâu; một key tồi dồn phần lớn tải vào một shard “nóng”',
        'Nó đặt TTL cho cache',
        'Nó mã hóa dữ liệu',
        'Nó không quan trọng',
      ],
      explain: 'Một key tốt chia tải đều và giữ dữ liệu mà một request cần nằm trên cùng một shard.',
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
    'cdn-b': {
      question: 'Nội dung nào **không** nên đi qua cache của một CDN công khai?',
      options: ['Trang sao kê ngân hàng riêng của một người dùng', 'Logo của trang', 'File JavaScript bundle', 'Ảnh sản phẩm'],
      explain: 'CDN cache nội dung công khai, dùng chung. Trang riêng của từng người phải được đánh dấu `no-store` / private.',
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
    'interview-order-b': {
      question: 'Vì sao nên ước lượng QPS và dung lượng lưu trữ sớm trong buổi phỏng vấn thiết kế?',
      options: [
        'Các con số quyết định bạn cần những khối nào: một database hay nhiều, có cache hay không',
        'Người phỏng vấn chấm điểm tính toán',
        'Để lấp thời gian',
        'Để chọn ngôn ngữ lập trình',
      ],
      explain: 'Một hệ thống cho 100 QPS và một hệ thống cho 100.000 QPS trông rất khác nhau. Con số ước lượng là đủ.',
    },
  },
  code: {
    'route-query': {
      title: 'Chuyển query tới primary hoặc replica',
      prompt: 'Trả về `"primary"` với SQL **thay đổi** dữ liệu (bắt đầu bằng `INSERT`, `UPDATE` hoặc `DELETE`, chữ hoa hay thường đều được, có thể có khoảng trắng phía trước) và `"replica"` với mọi thứ khác.',
      hint: '`first = sql.strip().split()[0].upper()`, rồi kiểm tra nó với một set các từ.',
    },
    'shard-counts': {
      title: 'Shard theo user id',
      prompt: 'Người dùng được chia ra `n` shard bằng `user_id % n`. Trả về một list số người dùng trên mỗi shard (index = số thứ tự shard), và index của shard **bận nhất** (shard đầu tiên nếu hòa): `(counts, busiest)`.',
      hint: '`counts = [0] * n`, cộng một tại `user_id % n`. Shard bận nhất là `counts.index(max(counts))`.',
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
    'cache-explain': {
      question: 'Giải thích pattern cache-aside. Bạn sẽ cache cái gì, giữ nó mới bằng cách nào, và cái gì có thể hỏng?',
      points: [
        'Đọc: xem cache; khi miss thì đọc DB, lưu kèm TTL, trả về',
        'Cache dữ liệu được đọc thường xuyên và ít thay đổi: profile, trang sản phẩm, feed đã tính sẵn',
        'Giữ mới: xóa key khi ghi (invalidate) + TTL làm lưới an toàn',
        'Bộ nhớ có hạn → eviction, thường là LRU; đo hit rate',
        'Vấn đề: dữ liệu cũ, một loạt miss cùng dồn vào DB (ví dụ sau khi khởi động lại), cache nhầm dữ liệu riêng tư của từng người',
      ],
      answer: 'Với cache-aside, ứng dụng làm chủ cache. Khi đọc, nó tìm trong cache trước, ví dụ Redis; nếu hit thì trả giá trị ngay, nếu miss thì đọc database, lưu kết quả vào cache kèm TTL rồi trả về. Tôi cache dữ liệu được đọc nhiều hơn hẳn số lần thay đổi (profile người dùng, trang sản phẩm, một feed đã tính sẵn) vì đó là chỗ hit rate cao. Để giữ dữ liệu mới, mỗi lần ghi vào database sẽ xóa cache key tương ứng, nên lần đọc sau nạp giá trị mới, và TTL là lưới an toàn phòng khi một lần invalidate bị sót. Cache có bộ nhớ giới hạn, nên key cũ bị loại bỏ, thường theo kiểu lâu nhất chưa được dùng, và tôi theo dõi hit rate để xem nó có đáng không. Những thứ có thể hỏng: người dùng thấy dữ liệu cũ, nhiều request cùng miss một lúc và cùng dồn vào database (ví dụ sau khi cache khởi động lại), và sai key, như cache dữ liệu riêng tư của một người dưới một key mà người khác đọc được.',
    },
  },
  primers: {},
}
