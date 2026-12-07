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
        'Sản phẩm nào cũng bắt đầu với một máy chạy cả app **và** database. Rẻ và đơn giản, nhưng đó là một [[single point of failure]] và chỉ lớn được bằng một máy.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Scale up hay scale out',
        '[[vertical scaling|Scale up]] là dùng máy lớn hơn: không sửa code, nhưng có giới hạn cứng, giá rất cao và vẫn chỉ là một máy. [[horizontal scaling|Scale out]] là thêm máy làm cùng một việc: gần như không giới hạn, nhưng cần load balancer và server **stateless**. Bước đầu thường là chuyển database sang máy riêng.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Load balancer + app server stateless',
        '[[load balancer]] chia request cho nhiều app server và dùng **health check** để bỏ qua server chết. Cách này chỉ chạy được khi server là [[stateless]]: session nằm ở kho dùng chung (Redis, database) hoặc trong token, không bao giờ trong bộ nhớ của một server, nên server nào cũng trả lời được mọi request.',
      ),
    },
    { type: 'code', caption: 'Round robin trong một dòng: `cycle` lặp lại list mãi mãi.' },
    {
      type: 'text',
      md: md(
        '## Database: replica cho việc đọc',
        'Phần lớn app đọc nhiều hơn ghi rất nhiều. Với [[replication]], **primary** nhận mọi lần ghi và [[read replica]] sao chép thay đổi rồi phục vụ việc đọc. Replica luôn **chậm hơn** một chút (replication lag), và khi primary chết thì một replica được nâng lên ([[failover]]). Khi ngay cả việc ghi cũng không vừa một máy, hãy chia dữ liệu theo key: [[sharding]].',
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
        '[[cache]] (Redis, Memcached) trả lời từ bộ nhớ trong chưa tới một mili giây. Với [[cache-aside]], app xem cache trước; khi **miss** thì đọc database và lưu kết quả kèm [[ttl|TTL]]. Phần khó là **dữ liệu cũ**: xóa key mỗi lần ghi và giữ TTL làm lưới an toàn.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## CDN cho file tĩnh, queue cho việc chậm',
        '[[cdn|CDN]] phục vụ ảnh, JS và CSS từ server gần người dùng, nên chúng không bao giờ chạm tới app của bạn. [[message queue]] đưa việc chậm (resize ảnh, gửi email) ra khỏi request: app trả lời ngay và [[worker process|worker]] làm việc đó ở nền.',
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
        '**Yêu cầu** → **ước lượng** ([[qps|QPS]], dung lượng) → **API và dữ liệu** → **các khối tổng quan** → **đào sâu** phần khó nhất và các [[single point of failure]] → **đánh đổi**: bạn chọn gì và bỏ gì.',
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
      type: 'quiz',
      items: [
        { question: 'Vì sao app server sau load balancer phải là stateless?', answer: 'Request tiếp theo của một người dùng có thể tới bất kỳ server nào. Nếu session nằm trong bộ nhớ của một server, người dùng sẽ bị đăng xuất khi sang server khác.' },
        { question: 'Read replica giải quyết được gì, và mang tới vấn đề gì?', answer: 'Chúng tăng khả năng đọc. Dữ liệu trên replica có thể chậm hơn primary một chút (replication lag).' },
      ],
    },
  ],
}
