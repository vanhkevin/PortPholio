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
        'UDP gửi các [[datagram]]: từng packet riêng lẻ, mỗi packet có một số [[port]] cho biết nó dành cho app nào. **Không handshake, không thứ tự, không gửi lại và không congestion control**. Header chỉ có 8 byte. Nếu một datagram bị mất thì không ai biết, trừ khi chính ứng dụng tự kiểm tra.',
        '',
        '| | TCP | UDP |',
        '| --- | --- | --- |',
        '| Thiết lập | 3-way handshake (1 RTT) | không có, gửi ngay |',
        '| Thứ tự | luôn đúng thứ tự | thứ tự bất kỳ |',
        '| Dữ liệu bị mất | được gửi lại | mất luôn (app tự quyết) |',
        '| Kiểm soát tốc độ | congestion control | không có sẵn |',
        '| Phù hợp với | trang web, API, file, database | DNS, video và gọi thoại trực tiếp, game, QUIC |',
        '',
        'UDP không phải là “TCP kém hơn”. Đó là một lựa chọn: khi **dữ liệu tới trễ là vô dụng** (một frame video, vị trí trong game), thì chờ gửi lại chỉ làm mọi thứ tệ hơn.',
      ),
    },
    { type: 'visual', caption: 'Cùng một packet bị mất: TCP chờ và giao mọi thứ muộn; UDP giao phần còn lại ngay lập tức.' },
    { type: 'code', caption: 'Vì sao DNS dùng UDP: một câu hỏi nhỏ, một câu trả lời nhỏ, không cần thiết lập gì.' },
    {
      type: 'text',
      md: md(
        '## QUIC: độ tin cậy xây trên UDP',
        'HTTP/3 chạy trên [[quic|QUIC]], và QUIC được xây trên UDP. QUIC thêm những gì app cần: gửi lại, thứ tự **theo từng stream** (nên một packet bị mất không chặn các request khác, không có [[head-of-line blocking]] giữa các stream) và TLS 1.3 tích hợp sẵn, nên kết nối mới chỉ cần một round trip. Sao không sửa luôn TCP? TCP nằm trong mọi hệ điều hành và trong rất nhiều thiết bị mạng; muốn đổi nó phải mất nhiều năm. UDP đi qua được gần như mọi nơi, nên ý tưởng mới có thể ra mắt ngay bên trong app.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## TLS: ba lời hứa',
        '[[tls|TLS]] (chữ S trong HTTPS) mang lại cho kết nối ba thứ:',
        '',
        '1. **Riêng tư (privacy)**: [[encryption]], người trên mạng chỉ thấy những byte trông như ngẫu nhiên.',
        '2. **Xác thực (authentication)**: server đưa ra một [[certificate]] được một [[certificate authority]] đáng tin ký, nên bạn biết mình đang nói chuyện với `bank.com` thật.',
        '3. **Toàn vẹn (integrity)**: nếu ai đó sửa dữ liệu trên đường đi, bên nhận sẽ phát hiện.',
        '',
        'Mã hóa mà không xác thực thì chưa đủ: kẻ tấn công đứng giữa vẫn có thể vui vẻ mã hóa traffic của bạn **gửi tới chính hắn**.',
      ),
    },
    {
      type: 'callout',
      md: 'Module `ssl` của Python và Node dùng OpenSSL bên dưới, Java có TLS riêng (JSSE), còn `crypto/tls` của Go viết bằng Go. Mỗi cái đều có một công tắc **tắt** việc kiểm tra certificate: `verify=False` trong `requests` của Python, `InsecureSkipVerify` trong Go, `rejectUnauthorized: false` trong Node. Đừng bao giờ đưa nó lên production: nó xóa mất lời hứa “bạn đang nói chuyện với server thật”.',
    },
    {
      type: 'text',
      md: md(
        '## Hai loại key',
        '- [[symmetric encryption|Symmetric]]: một key bí mật dùng chung để mã hóa và giải mã. Rất nhanh (AES, ChaCha20). Dùng cho toàn bộ dữ liệu thật.',
        '- **Asymmetric**: một [[public key]] ai cũng được xem và một [[private key]] không bao giờ rời khỏi server. Chậm, nên chỉ dùng để thiết lập: chứng minh danh tính (chữ ký) và thống nhất key dùng chung.',
        '',
        'Làm sao hai bên thống nhất được một key bí mật khi ai cũng đang nghe? Bằng [[key exchange]] (Diffie–Hellman). Mỗi bên giữ một số bí mật, gửi đi một giá trị công khai, và cả hai cùng tính ra **cùng một** key, còn người chỉ thấy các giá trị công khai thì không tính được. TLS 1.3 tạo số bí mật mới cho mỗi kết nối, nên kể cả khi private key của server bị lộ sau này, traffic cũ đã bị ghi lại vẫn an toàn: đó là [[forward secrecy]].',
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
        '- Chuỗi phải dẫn tới một **root đáng tin**, **tên** trong certificate phải khớp với trang web, và certificate **chưa hết hạn**. Sai bất kỳ điều nào, bạn sẽ gặp lỗi certificate.',
        '- Đừng bao giờ “sửa” lỗi đó bằng `verify=False`: làm vậy là tắt xác thực, ai cũng có thể giả làm server.',
        '- TLS giấu nội dung, không giấu tất cả: tên trang web vẫn lộ trong DNS và trong trường [[sni|SNI]] của handshake, còn kích thước và thời điểm của các message cũng tiết lộ khá nhiều.',
        '- Certificate hết hạn là nguyên nhân sự cố kinh điển. Hãy gia hạn tự động (Let’s Encrypt) và theo dõi ngày hết hạn.',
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
      title: 'TCP giao gì cho app',
      prompt:
        'Các packet đánh số 1, 2, 3, … tới theo thứ tự trong `arrivals` (có thể thiếu một số packet). TCP chỉ giao byte cho app **theo đúng thứ tự**: một packet được giao ngay khi mọi packet đứng trước nó đã tới. Trả về list các packet đã giao cho app, theo thứ tự app nhận được.',
      hint: 'Giữ `next_needed = 1` và một set `waiting`. Sau mỗi packet tới, chừng nào `next_needed` còn nằm trong `waiting` thì giao nó và cộng thêm 1.',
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
        { question: 'Vì sao video trực tiếp thường dùng UDP?', answer: 'Một frame tới trễ là vô dụng. Chờ TCP gửi lại sẽ làm hình bị đứng; bỏ qua frame đó thì tốt hơn.' },
        { question: 'TLS mang lại ba thứ gì?', answer: 'Riêng tư (mã hóa), xác thực (certificate được một CA đáng tin ký) và toàn vẹn (phát hiện được thay đổi).' },
        { question: 'Vì sao dữ liệu được mã hóa bằng symmetric chứ không phải asymmetric?', answer: 'Symmetric nhanh hơn nhiều. Asymmetric key chỉ dùng để chứng minh danh tính và thống nhất key dùng chung.' },
      ],
    },
  ],
}
