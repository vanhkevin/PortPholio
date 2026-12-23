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
        '[[bandwidth|**Bandwidth**]] là lượng dữ liệu đường truyền chở được mỗi giây. [[latency|**Latency**]] là một chuyến đi mất bao lâu; [[rtt|**round-trip time (RTT)**]] là đi rồi về.',
        '',
        'Với dữ liệu nhỏ (phần lớn API call và trang web) **latency thắng**: tăng gấp đôi bandwidth thì response 20 KB gần như không nhanh hơn, giảm một nửa số round trip thì nhanh hơn hẳn. Phần lớn nhất thường là [[propagation delay|propagation]]: ánh sáng trong [[fiber|cáp quang]] chỉ đi ~200 km mỗi ms, nên chỉ có đưa server lại gần ([[region]], [[cdn|CDN]]) mới giúp được. Hà Nội tới Singapore tốn ít nhất ~22 ms mỗi round trip; Hà Nội tới California ít nhất ~125 ms.',
      ),
    },
    { type: 'visual', caption: 'Chọn hai thành phố: chỉ riêng khoảng cách đã đặt ra mức sàn cho latency.' },
    {
      type: 'text',
      md: md(
        '## Chuyện gì xảy ra trước byte đầu tiên',
        'Một kết nối HTTPS mới tốn vài round trip trước khi có dữ liệu nào được gửi:',
        '',
        '1. Tra [[dns|**DNS**]], trừ khi đã có trong [[cache]].',
        '2. **TCP three-way [[handshake]]** (`SYN`, `SYN-ACK`, `ACK`): **1 RTT**. Cả hai bên gửi sequence number bắt đầu và được xác nhận.',
        '3. [[tls|**TLS**]] handshake: **1 RTT** với TLS 1.3, 2 với TLS 1.2. Server chứng minh danh tính bằng **certificate**.',
        '4. Request và những byte đầu tiên của response: **1 RTT**.',
      ),
    },
    { type: 'visual', caption: 'Đổi TLS 1.2 / 1.3 và thay RTT: đếm số round trip trước byte đầu tiên.' },
    {
      type: 'text',
      md: md(
        '## TCP đáng tin cậy, nhưng có cái giá của nó',
        '- **Đúng thứ tự**: mỗi ACK nói “tôi đã có đủ tới byte N”. Thiếu ACK nghĩa là một [[packet]] đã mất và được gửi lại ([[retransmission]]). [[flow control|**Flow control**]] còn giữ bên gửi không làm tràn [[buffer]] của bên nhận.',
        '- [[slow start|**Slow start**]]: kết nối mới bắt đầu với [[congestion window|window]] ~14 KB và **nhân đôi sau mỗi round trip**, nên kết nối mới luôn chậm kể cả trên đường truyền nhanh.',
        '- [[head-of-line blocking|**Head-of-line blocking**]]: một packet mất giữ chân mọi thứ phía sau. Một lý do HTTP/3 dùng [[quic|QUIC]] trên UDP.',
        '',
        'Vì vậy hãy **dùng lại kết nối** ([[keep-alive]], [[connection pool]]; trong Python là `requests.Session`) và **cắt bớt round trip** (gộp call, [[cache]], server gần người dùng).',
      ),
    },
    { type: 'visual', caption: 'Vì sao một packet bị mất có thể làm khựng cả một response.' },
    { type: 'visual', caption: 'Thử 50 KB, 200 KB và 1.000 KB.' },
    {
      type: 'callout',
      md: 'Với câu “What happens when you type a URL?” hay “Why is this slow?”, hãy **đếm số round trip** (DNS + TCP + TLS + request) rồi nhân với RTT. Chỉ một phép tính này đã làm câu trả lời rõ ràng và cụ thể.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Có bao nhiêu round trip trước byte đầu tiên trên một kết nối HTTPS mới với TLS 1.3 (DNS đã cache)?', answer: 'Ba: TCP handshake, TLS 1.3 handshake, rồi tới chính request.' },
        { question: 'Vì sao một kết nối mới tinh vẫn chậm kể cả trên Wi-Fi gigabit?', answer: 'Slow start: window bắt đầu khoảng 14 KB và chỉ nhân đôi sau mỗi round trip, nên lúc đầu tốc độ bị giới hạn bởi số round trip chứ không phải bandwidth.' },
      ],
    },
  ],
}
