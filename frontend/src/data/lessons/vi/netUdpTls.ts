import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const NET_UDP_TLS_VI: LessonVi = {
  title: 'UDP và TLS',
  summary:
    'UDP gửi packet mà không hứa hẹn gì: không handshake, không thứ tự, không gửi lại. Chính vì vậy video trực tiếp, game và DNS lại thích nó. TLS là thứ làm kết nối trở nên riêng tư và chứng minh server là ai.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## UDP: cứ gửi đi',
        'UDP gửi từng [[datagram]] riêng lẻ, mỗi cái có một [[port]] chỉ đúng app. **Không handshake, không thứ tự, không gửi lại, không congestion control**; datagram bị mất thì chỉ app mới có thể nhận ra.',
        '',
        'Đó là một lựa chọn, không phải khiếm khuyết: khi **dữ liệu tới trễ là vô dụng** (một frame video, vị trí trong game) hoặc trao đổi rất nhỏ (DNS), chờ gửi lại chỉ làm tệ hơn. File, API và database cần đủ mọi byte theo thứ tự, nên chúng dùng TCP.',
      ),
    },
    { type: 'visual', caption: 'Cùng một packet bị mất: TCP chờ và giao mọi thứ muộn; UDP giao phần còn lại ngay lập tức.' },
    { type: 'code', caption: 'Vì sao DNS dùng UDP: một câu hỏi nhỏ, một câu trả lời nhỏ, không cần thiết lập gì.' },
    {
      type: 'text',
      md: md(
        '## QUIC: độ tin cậy xây trên UDP',
        'HTTP/3 chạy trên [[quic|QUIC]], xây trên UDP. Nó thêm việc gửi lại, thứ tự **theo từng stream** (không có [[head-of-line blocking]] giữa các request) và TLS 1.3 có sẵn, nên kết nối mới chỉ mất một round trip. Nó nằm trên UDP vì TCP nằm trong mọi hệ điều hành và thiết bị mạng, sửa nó mất nhiều năm.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## TLS: ba lời hứa',
        '[[tls|TLS]] (chữ S trong HTTPS) mang lại **riêng tư** ([[encryption|mã hóa]]), **xác thực** (một [[certificate]] được [[certificate authority]] đáng tin ký chứng minh đây đúng là `bank.com`) và **toàn vẹn** (phát hiện được thay đổi). Mã hóa mà không xác thực là chưa đủ: kẻ đứng giữa có thể mã hóa traffic của bạn **cho chính hắn**.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Hai loại key',
        'Key [[symmetric encryption|symmetric]] (AES, ChaCha20) nhanh và mã hóa toàn bộ dữ liệu. Key **asymmetric** (một [[public key]] cộng một [[private key]] không bao giờ rời server) thì chậm, nên chỉ dùng để chứng minh danh tính và giúp thống nhất key chung.',
        '',
        'Việc thống nhất đó là [[key exchange]] (Diffie–Hellman): mỗi bên giữ một bí mật, gửi một giá trị công khai, và cả hai tính ra **cùng** một key mà người nghe lén không tính được. TLS 1.3 dùng bí mật mới cho mỗi kết nối, nên key bị đánh cắp sau này không giải mã được traffic cũ: [[forward secrecy]].',
      ),
    },
    { type: 'code', caption: 'Diffie–Hellman đồ chơi với số rất nhỏ (số thật có hàng trăm chữ số). Thử đổi a và b.' },
    { type: 'visual', caption: 'Chuyển giữa TLS 1.3 và 1.2: certificate và key share được gửi trong handshake, trước mọi request.' },
    {
      type: 'diagram',
      caption: 'Chuỗi certificate: thiết bị của bạn tin một vài root authority; chúng bảo lãnh cho intermediate, và intermediate bảo lãnh cho trang web.',
      mermaid: `flowchart TD
  R["Root CA<br/>(có sẵn trong OS / trình duyệt)"] -- ký --> I["Intermediate CA"]
  I -- ký --> L["certificate của example.com<br/>(public key của server)"]
  L -- "server chứng minh nó có private key tương ứng" --> S["Bạn đang nói chuyện với example.com"]`,
    },
    {
      type: 'text',
      md: md(
        '## Trình duyệt kiểm tra gì, và TLS không giấu được gì',
        'Trình duyệt kiểm tra chuỗi certificate dẫn tới một **root đáng tin**, **tên** khớp với site, và certificate **chưa hết hạn**. Đừng bao giờ “sửa” lỗi bằng `verify=False` (hay `InsecureSkipVerify` của Go): làm vậy là tắt xác thực. TLS vẫn để lộ tên site (DNS, [[sni|SNI]]), và certificate hết hạn là nguyên nhân sập hệ thống kinh điển, nên hãy tự động gia hạn.',
      ),
    },
    {
      type: 'callout',
      md: '“TCP or UDP?”: nêu trade-off và mỗi bên một ví dụ: TCP khi mọi byte phải tới đủ và đúng thứ tự (API, file); UDP khi dữ liệu tới trễ là vô dụng (gọi điện, game) hoặc trao đổi rất nhỏ (DNS). Với “How does HTTPS work?”, đi lần lượt: kiểm tra certificate → key exchange → mã hóa symmetric nhanh, và nhắc rằng TLS 1.3 chỉ cần một round trip.',
    },
    {
      type: 'exercise',
      title: 'Tự tay làm Diffie–Hellman',
      prompt:
        'Trả về tuple `(A, B, alice_key, bob_key)`: hai giá trị công khai `A = g^a mod p`, `B = g^b mod p`, và key mỗi bên tính ra từ giá trị nó nhận được. Dùng `pow(x, y, p)`. Hai key phải bằng nhau.',
      hint: 'Alice dùng B và a của mình: `pow(B, a, p)`. Bob dùng A và b của mình.',
    },
    {
      type: 'exercise',
      title: 'Kiểm tra chuỗi certificate',
      prompt:
        '`chain` là list các certificate tính từ trang web đi lên, mỗi cái là một dict có `"subject"`, `"issuer"` và `"expired"`. Chỉ trả về `True` nếu: subject đầu tiên bằng `host`, không certificate nào hết hạn, issuer của mỗi certificate là subject của certificate kế tiếp, và issuer cuối cùng nằm trong `roots`. (Trình duyệt thật còn kiểm tra chữ ký, ở đây bỏ qua.)',
      hint: 'Kiểm tra host và chain rỗng trước. Lặp theo index: so `chain[i]["issuer"]` với `chain[i + 1]["subject"]`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao video trực tiếp thường dùng UDP?', answer: 'Một frame tới trễ là vô dụng. Chờ TCP gửi lại làm hình bị đứng; bỏ qua frame đó giữ cho hình vẫn trực tiếp.' },
        { question: 'Vì sao dữ liệu được mã hóa bằng symmetric chứ không phải asymmetric?', answer: 'Symmetric nhanh hơn nhiều. Asymmetric key chỉ dùng để chứng minh danh tính và thống nhất key chung.' },
      ],
    },
  ],
}
