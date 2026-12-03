import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const SD_BASICS_VI: LessonVi = {
  title: 'System Design cơ bản',
  summary:
    'Phát triển một web app từ một server lên hàng triệu người dùng, từng bước một: scale up, rồi scale out sau một load balancer; thêm read replica, cache và CDN; và học cách ước lượng tải bằng những con số đơn giản. Các khối này xuất hiện trong mọi buổi phỏng vấn System Design.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Bước 0: một server',
        'Sản phẩm nào cũng bắt đầu từ đây: một máy chạy cả web app **và** database. Người dùng tìm tới nó qua [[dns|DNS]] và nói chuyện với nó qua HTTPS. Rẻ và đơn giản, nhưng nó là một [[single point of failure]]: máy đó chết là mọi thứ sập, và nó chỉ lớn được tới mức một chiếc máy.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Scale up hay scale out',
        '| | [[vertical scaling|Vertical]] (scale up) | [[horizontal scaling|Horizontal]] (scale out) |',
        '| --- | --- | --- |',
        '| cách làm | máy lớn hơn: thêm CPU, RAM | thêm máy cùng làm một việc |',
        '| ưu điểm | không phải sửa code | gần như không có giới hạn trên; một máy chết cũng không sao |',
        '| nhược điểm | có giới hạn cứng và rất đắt ở mức cao; vẫn chỉ là một máy | cần load balancer và server **stateless** |',
        '',
        'Bước đầu tiên thường là tách database ra máy riêng. Sau đó mới scale out các app server.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Load balancer + app server stateless',
        '[[load balancer]] nhận mọi request và chuyển nó tới một trong nhiều app server: theo round robin, hoặc server đang có ít kết nối mở nhất. Nó chạy **health check** và ngừng gửi traffic tới server đã chết.',
        '',
        'Cách này chỉ chạy được khi app server là [[stateless]]: không giữ session người dùng trong bộ nhớ của một server. Session được đưa vào một kho dùng chung (Redis, database) hoặc vào token mà client gửi lên. Khi đó server nào cũng trả lời được request nào, và bạn thêm bớt server lúc nào cũng được.',
      ),
    },
    { type: 'code', caption: 'Round robin trong một dòng: `cycle` lặp lại list mãi mãi.' },
    {
      type: 'text',
      md: md(
        '## Database: replica cho việc đọc',
        'Hầu hết app đọc nhiều hơn ghi rất nhiều (một news feed được đọc 100 lần cho mỗi bài đăng). [[replication|Replication]] giữ các bản sao của database:',
        '',
        '- **primary** nhận mọi lệnh ghi;',
        '- các [[read replica]] chép lại thay đổi và trả lời các lệnh đọc. Thêm replica = thêm khả năng đọc.',
        '',
        'Hai điều nên nói khi phỏng vấn: replica luôn **chậm hơn** một chút (replication lag: người dùng có thể chưa thấy bài mình vừa đăng ngay, nên “đọc dữ liệu chính mình vừa ghi” có thể chuyển sang primary), và nếu primary chết thì một replica được nâng lên thay ([[failover]]). Khi ngay cả lệnh ghi cũng không vừa một máy, bạn chia dữ liệu theo key ra nhiều máy: [[sharding]].',
      ),
    },
    {
      type: 'diagram',
      caption: 'Bức tranh chuẩn cho “một web app có vài triệu người dùng”.',
      mermaid: `flowchart LR
    U[Người dùng] --> CDN[CDN: ảnh, JS, CSS]
    U --> LB[Load balancer]
    LB --> A1[App server 1]
    LB --> A2[App server 2]
    LB --> A3[App server 3]
    A1 & A2 & A3 --> C[(Cache: Redis)]
    A1 & A2 & A3 -->|ghi| P[(Primary DB)]
    A1 & A2 & A3 -->|đọc| R[(Read replica)]
    P -. chép thay đổi .-> R`,
    },
    {
      type: 'text',
      md: md(
        '## Cache: đừng hỏi database hai lần',
        '[[cache]] giữ dữ liệu hay dùng trong bộ nhớ (Redis, Memcached): đọc bộ nhớ mất chưa tới một mili giây, còn một query database thường mất vài mili giây hoặc hơn. Pattern hay gặp nhất là [[cache-aside]]:',
        '',
        '1. tìm trong cache; nếu có (**hit**) thì trả về;',
        '2. nếu **miss**, đọc database, đặt kết quả vào cache kèm [[ttl|TTL]], rồi trả về.',
        '',
        '[[hit rate]] (số hit / tổng số request) cho biết cache gánh bớt được bao nhiêu tải.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: 'Phần khó của cache là **dữ liệu cũ (stale)**. Khi người dùng đổi tên, cache vẫn giữ tên cũ. Cách sửa: xóa key mỗi lần ghi (lần đọc sau sẽ nạp lại), và luôn đặt TTL làm lưới an toàn. Cache cũng có bộ nhớ giới hạn, nên nó sẽ xóa các key cũ, thường là key lâu nhất chưa được dùng ([[lru cache|LRU]], xem bài Linked List).',
    },
    {
      type: 'text',
      md: md(
        '## CDN cho file tĩnh, queue cho việc chậm',
        '- [[cdn|CDN]] giữ bản sao của ảnh, video, JS và CSS trên các server gần người dùng. File tải nhanh và không bao giờ chạm tới app server của bạn.',
        '- [[message queue]] (SQS, RabbitMQ, Kafka) đưa việc chậm ra khỏi request: app đặt “resize ảnh này” hay “gửi email này” vào queue rồi trả lời ngay; các [[worker process]] làm việc đó ở background. Nếu worker làm không kịp, queue chỉ dài thêm chứ trang web không sập.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Tính nhẩm trên mặt sau phong bì',
        'Người phỏng vấn muốn con số ước lượng, không cần tính chính xác. Vài con số hữu ích: một ngày có **86.400 ≈ 100.000** giây; traffic giờ cao điểm thường gấp **2–3 lần** trung bình; 1 triệu × 1 MB = 1 TB.',
      ),
    },
    { type: 'code', caption: '10 triệu người dùng mỗi ngày, mỗi người 20 request; 10% trong số họ tải lên một ảnh 2 MB mỗi ngày.' },
    {
      type: 'text',
      md: md(
        '## Cách dẫn dắt một buổi phỏng vấn thiết kế',
        '1. **Yêu cầu** (5 phút): hệ thống phải làm gì? Bao nhiêu người dùng? Đọc nhiều hay ghi nhiều? Điều gì quan trọng nhất: tốc độ, tính nhất quán, chi phí?',
        '2. **Ước lượng**: [[qps|QPS]], dung lượng lưu trữ, bandwidth, chỉ vừa đủ để chọn các khối.',
        '3. **API và dữ liệu**: các endpoint và bảng chính.',
        '4. **Thiết kế tổng thể (high-level design)**: vẽ các khối ở trên, đi theo một request qua chúng.',
        '5. **Đào sâu (deep dive)**: phần khó nhất (feed, cache, hot key), điểm nghẽn và các [[single point of failure]].',
        '6. **Trade-off**: nói rõ bạn chọn gì **và đã đánh đổi điều gì**.',
      ),
    },
    {
      type: 'callout',
      md: 'Đừng bắt đầu bằng việc vẽ. Hãy hỏi trước, ghi các con số ra, rồi phát triển thiết kế từng bước như bài này: một server → load balancer + server stateless → replica → cache → CDN → queue. Với mỗi khối, nói **vì sao** nó có mặt và thiếu nó thì cái gì hỏng.',
    },
    {
      type: 'exercise',
      title: 'Round robin có health check',
      prompt:
        'Gửi `n` request tới `servers` theo thứ tự round robin, nhưng **bỏ qua** các server không nằm trong set `healthy`. Trả về list các server đã dùng. Nếu không server nào khỏe, trả về list rỗng.',
      hint: 'Lọc trước: `alive = [s for s in servers if s in healthy]`. Sau đó request thứ `i` đi tới `alive[i % len(alive)]`.',
    },
    {
      type: 'exercise',
      title: 'Đếm cache hit với LRU',
      prompt:
        'Một cache chứa tối đa `capacity` key và xóa key **lâu nhất chưa được dùng** khi đầy. Cho các key của `requests` theo thứ tự, trả về số lần **hit**. Dùng `OrderedDict`.',
      hint: 'Khi hit: đếm và `move_to_end(key)`. Khi miss: thêm key; nếu cache giờ lớn hơn `capacity` thì `popitem(last=False)`.',
    },
    {
      type: 'exercise',
      title: 'Ước lượng số server cần dùng',
      prompt:
        'Trả về `(avg_qps, peak_qps, servers)`. `avg_qps` = `dau * requests_per_user / 86400`, **làm tròn lên** thành số nguyên. `peak_qps` = `avg_qps * peak_factor`. `servers` = số server cần để gánh lúc cao điểm nếu mỗi server chịu được `qps_per_server`, làm tròn lên, **cộng thêm một máy dự phòng** (để một máy chết vẫn ổn).',
      hint: 'Làm tròn lên mà không dùng số thực: `-(-a // b)`, hoặc `(a + b - 1) // b`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao app server sau load balancer phải là stateless?', answer: 'Request tiếp theo của một người dùng có thể tới bất kỳ server nào. Nếu session nằm trong bộ nhớ của một server, người dùng sẽ bị đăng xuất khi sang server khác.' },
        { question: 'Read replica giải quyết được gì, và mang tới vấn đề gì?', answer: 'Chúng tăng khả năng đọc. Dữ liệu trên replica có thể chậm hơn primary một chút (replication lag).' },
        { question: '1 triệu người dùng mỗi ngày × 10 request thì khoảng bao nhiêu request mỗi giây?', answer: '10 triệu / ~100.000 giây ≈ trung bình 100 QPS (chính xác khoảng 116), lúc cao điểm có thể tới 300.' },
      ],
    },
  ],
}
