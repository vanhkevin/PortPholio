import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const NET_LATENCY_TCP_VI: LessonVi = {
  title: 'Latency, bandwidth và TCP',
  summary:
    'Vì sao web vẫn chậm dù mạng nhanh: số round trip quan trọng hơn bandwidth. Xem TCP và TLS làm gì trước khi byte đầu tiên tới, và slow start kìm mọi kết nối mới như thế nào.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Hai con số khác nhau',
        '- [[bandwidth|**Bandwidth**]]: lượng dữ liệu đường truyền chở được mỗi giây (ví dụ 100 Mbit/s).',
        '- [[latency|**Latency**]]: một chuyến đi mất bao lâu. [[rtt|**Round-trip time (RTT)**]] là thời gian đi tới nơi rồi quay về.',
        '',
        'Với dữ liệu nhỏ (phần lớn API call và trang web), **latency quan trọng nhất**. Tăng gấp đôi bandwidth thì một response 20 KB vẫn chậm gần như cũ. Giảm một nửa số round trip thì nhanh hơn hẳn.',
        '',
        'Latency gồm bốn phần:',
        '',
        '| Độ trễ | Nguyên nhân | Cách giảm |',
        '| --- | --- | --- |',
        '| [[propagation delay|Propagation]] | khoảng cách; ánh sáng trong [[fiber|cáp quang]] ≈ 200.000 km/s | đặt server gần người dùng hơn ([[region]], [[cdn|CDN]]) |',
        '| Transmission | đẩy các bit lên đường truyền | thêm bandwidth, payload nhỏ hơn |',
        '| Processing | router, server của bạn | code nhanh hơn, cache |',
        '| Queuing | [[congestion]] (nghẽn mạng) | bớt traffic, định tuyến tốt hơn |',
      ),
    },
    { type: 'code', caption: 'Chỉ riêng tốc độ ánh sáng đã đặt ra mức sàn cho latency. Thử các khoảng cách khác.' },
    { type: 'visual', caption: 'Chọn hai thành phố: chỉ riêng khoảng cách đã đặt ra mức sàn cho latency.' },
    {
      type: 'text',
      md: md(
        '## Chuyện gì xảy ra trước byte đầu tiên',
        'Một kết nối HTTPS mới cần vài round trip trước khi có dữ liệu hữu ích nào được gửi:',
        '',
        '1. Tra [[dns|**DNS**]] (nếu chưa có trong [[cache]]): tên miền được đổi thành địa chỉ IP.',
        '2. **TCP three-way [[handshake]]**: `SYN`, `SYN-ACK`, `ACK`, tốn **1 RTT**. `SYN` gửi sequence number bắt đầu của client, `SYN-ACK` xác nhận số đó và gửi số của server, `ACK` xác nhận số của server. Vậy là cả hai chiều đều được kiểm tra.',
        '3. [[tls|**TLS**]] handshake: **1 RTT** với TLS 1.3 (2 với TLS 1.2). Server còn gửi **certificate**, thứ chứng minh (có chữ ký của một tổ chức đáng tin) rằng nó thật sự sở hữu tên miền.',
        '4. HTTP request và những byte đầu tiên của response: **1 RTT**.',
      ),
    },
    { type: 'visual', caption: 'Đổi TLS 1.2 / 1.3 và thay RTT: đếm số round trip trước byte đầu tiên.' },
    {
      type: 'text',
      md: md(
        '## TCP đáng tin cậy, nhưng có cái giá của nó',
        '- **Tin cậy và đúng thứ tự**: mỗi ACK nói “tôi đã có đủ tới byte N, gửi tiếp byte N đi”. Nếu ACK không về kịp (hoặc cùng một ACK lặp lại), bên gửi biết một [[packet]] đã mất và gửi lại ([[retransmission]]). Byte luôn tới đúng thứ tự.',
        '- [[flow control|**Flow control**]]: bên nhận báo nó còn chứa được bao nhiêu dữ liệu trong [[buffer]], để bên gửi nhanh không làm nó tràn. Bên gửi gửi tối đa bằng giá trị **nhỏ hơn** giữa window này và congestion window của nó.',
        '- [[congestion control|**Congestion control**]] và [[slow start|**slow start**]]: một kết nối mới bắt đầu với [[congestion window|window]] nhỏ (khoảng **10 packet ≈ 14 KB**). Nó **nhân đôi window sau mỗi round trip** cho tới khi mất một packet hoặc chạm giới hạn. Sau khi mất packet, window lại bị thu nhỏ. Vì vậy kết nối mới luôn chậm, kể cả trên đường truyền nhanh.',
        '- [[head-of-line blocking|**Head-of-line blocking**]]: một packet bị mất sẽ giữ chân mọi thứ phía sau, vì TCP phải giao byte đúng thứ tự. Đây là một lý do HTTP/3 dùng [[quic|QUIC]] chạy trên UDP.',
        '',
        'Áp dụng thực tế: **dùng lại kết nối** ([[keep-alive]], [[connection pool]]) và **cắt bớt round trip** (gộp request, [[cache]], đặt server gần người dùng).',
      ),
    },
    {
      type: 'callout',
      md: 'Mọi ngôn ngữ đều nói chuyện với mạng qua hệ điều hành, nên chi phí TCP ở Python, Java hay Go là như nhau. Khác nhau ở mặc định **dùng lại kết nối**: `requests.get(url)` của Python mở kết nối mới mỗi lần gọi (dùng `requests.Session` để giữ kết nối), còn `HttpClient` của Java, `http.Client` của Go và `fetch` của Node mặc định đều gom và dùng lại kết nối. Dùng lại một kết nối đang “ấm” sẽ bỏ qua được handshake và slow start.',
    },
    { type: 'visual', caption: 'Vì sao một packet bị mất có thể làm khựng cả một response.' },
    { type: 'code', caption: 'Mô phỏng slow start: cần bao nhiêu round trip để gửi một response?' },
    { type: 'visual', caption: 'Thử 50 KB, 200 KB và 1.000 KB.' },
    {
      type: 'callout',
      md: 'Với câu “What happens when you type a URL?” hay “Why is this slow?”, hãy **đếm số round trip** (DNS + TCP + TLS + request) rồi nhân với RTT. Chỉ một phép tính này đã làm câu trả lời rõ ràng và cụ thể.',
    },
    {
      type: 'exercise',
      title: 'Time to first byte',
      prompt:
        'Trả về số mili giây cho tới byte đầu tiên của response với một kết nối HTTPS **mới**: DNS (`dns_ms`, bằng 0 nếu đã cache) + 1 RTT cho TCP + TLS (1 RTT với phiên bản `"1.3"`, 2 với `"1.2"`) + 1 RTT cho request + `server_ms` thời gian xử lý.',
      hint: 'Đếm số round trip: 1 (TCP) + số lượt TLS + 1 (request).',
    },
    {
      type: 'exercise',
      title: 'API gọi nhiều lần vs một lần gộp',
      prompt:
        'Một trang gọi `n` API nhỏ nối tiếp nhau trên một kết nối **đã mở sẵn** (mỗi lần 1 RTT, cộng `server_ms`). Trả về tuple `(sequential_ms, batched_ms)`, trong đó batched là một lần gọi trả về tất cả (1 RTT + `server_ms` một lần).',
      hint: 'Gọi nối tiếp thì trả giá round trip n lần.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Có bao nhiêu round trip trước byte đầu tiên trên một kết nối HTTPS mới với TLS 1.3 (DNS đã cache)?', answer: 'Ba: TCP handshake, TLS 1.3 handshake, rồi tới chính request.' },
        { question: 'Vì sao một kết nối mới tinh vẫn chậm kể cả trên Wi-Fi gigabit?', answer: 'Slow start: window bắt đầu khoảng 14 KB và chỉ nhân đôi sau mỗi round trip, nên lúc đầu tốc độ bị giới hạn bởi số round trip chứ không phải bandwidth.' },
        { question: 'Ba cách thực tế để giảm latency?', answer: 'Dùng lại kết nối (keep-alive/pool), gộp request, và đưa nội dung tới gần người dùng (CDN/region), cộng thêm cache.' },
      ],
    },
  ],
}
