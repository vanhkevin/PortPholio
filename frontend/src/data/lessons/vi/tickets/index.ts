import type { Ticket } from '../../tickets/types'

// A practice ticket in Vietnamese, by lesson id: only its text, with the same number of goals, hints and steps, and
// the same rule and question ids as data/lessons/tickets. Emails, logs and names stay in English, as at work.
interface TicketVi {
  title: string
  from: string
  story: string
  goals: string[]
  // Rule id → [when it is met, when it is not].
  rules: Record<string, [string, string]>
  questions: Record<string, { question: string; options?: string[]; miss: string }>
  hints: string[]
  steps: string[]
  debrief: string
}

const TICKETS_VI: Record<string, TicketVi> = {
  'cyber-social-engineering': {
    title: 'Sếp nhờ một việc',
    from: 'Mai Tran, kế toán',
    story:
      '“Sáng nay Daniel gửi email cho tôi, nhờ duyệt một hóa đơn trước giờ bay, nói là không nghe điện thoại được và dặn giữ kín. Đúng tên, đúng kiểu viết, nhưng tôi thấy có gì đó không ổn. Tôi chưa bấm vào gì cả. Bạn xem giúp được không?”',
    goals: [
      'Xác định email đó thật hay giả. Nếu giả, tìm mọi bản của nó và đưa vào quarantine (cách ly).',
      'Chặn trang giả để không ai khác mở được nữa.',
      'Tìm xem ai đã để lộ mật khẩu, rồi đẩy kẻ tấn công ra khỏi tài khoản đó.',
    ],
    rules: {
      quarantine: ['Mọi bản của email giả đã ra khỏi hộp thư.', 'Vẫn còn email giả trong hộp thư của ai đó. Kẻ tấn công không gửi cùng một nội dung cho mọi người, nên hãy so domain của người gửi, đừng so tiêu đề.'],
      evidence: ['Bằng chứng còn nguyên: không có gì bị xóa.', 'Bạn đã xóa một email. Header và link của nó là bằng chứng, và quarantine đã đủ để mọi người không chạm vào nó. Bấm Làm lại để lấy lại.'],
      'real-mail': ['Email thật không bị đụng tới.', 'Bạn đã lấy mất một email thật của ai đó. Chữ “URGENT” không làm email thành giả: hãy đối chiếu domain của nó với ghi chú và log web.'],
      block: ['Trang giả đã bị chặn cho cả văn phòng.', 'Mọi người vẫn mở được trang đăng nhập giả. Hãy chặn domain nằm trong link.'],
      'only-block': ['Không có gì người dùng bình thường cần mà bị chặn.', 'Bạn đã chặn một địa chỉ mà người bình thường cũng dùng. Chỉ chặn thứ của riêng kẻ tấn công, không chặn dịch vụ email dùng chung hay nhà cung cấp.'],
      password: ['Mật khẩu bị lộ không còn dùng được.', 'Kẻ tấn công vẫn có một mật khẩu dùng được. Mở trang thì chưa lộ gì, gửi form đi mới lộ. Hãy tìm việc đó trong log web.'],
      session: ['Session đang mở của kẻ tấn công đã bị đóng.', 'Vẫn có người bên ngoài đang đăng nhập. So các địa chỉ trong log đăng nhập với địa chỉ văn phòng: đổi mật khẩu không phải lúc nào cũng đóng session đang mở.'],
      work: ['Những người khác vẫn làm việc bình thường.', 'Có người không làm việc được vì bạn: một tài khoản còn bị khóa, một máy bị ngắt mạng, hoặc một người chưa hề mở trang giả lại bị đăng xuất hay đổi mật khẩu. Hoàn tác những gì không có bằng chứng.'],
    },
    questions: {
      domain: { question: 'Các email giả được gửi từ domain nào?', miss: 'Domain trong báo cáo không phải của người gửi. Mở header và đọc phần sau dấu @ ở dòng From.' },
      victim: { question: 'Mật khẩu của ai đã bị lộ? (tên đăng nhập)', miss: 'Người trong báo cáo không hề gửi mật khẩu. Có hai máy mở trang giả, nhưng chỉ một máy gửi form.' },
    },
    hints: [
      'Ứng dụng mail chỉ hiện **tên**, mà ai cũng đặt được tên bất kỳ. Mở email của Mai, xem header, rồi so địa chỉ với email lúc 07:55 của Daniel.',
      'Khi đã biết domain giả, tìm nó ở mọi nơi: trong header của từng email khác, và trong log web bằng `grep`.',
      'Trong log web, `GET` là mở trang, `POST` là gửi form. Đối chiếu địa chỉ máy với người dùng ở tab Máy tính, rồi tìm người đó trong log đăng nhập.',
    ],
    steps: [
      'Mở email của Mai và xem header. Tên là Daniel Osei, nhưng địa chỉ kết thúc bằng `paperkite-pay.example`. Địa chỉ thật, ở email 07:55, kết thúc bằng `paperkite.example`.',
      'Kiểm tra mọi email khác theo cách đó. Tom và Lena nhận cùng nội dung. Omar nhận nội dung khác, về tiền hoa hồng, từ cùng domain đó. Đưa cả bốn vào quarantine. Hóa đơn của Northmill thì giục giã nhưng là thật.',
      'Chặn `paperkite-pay.example`.',
      'Xem ai đã mở trang:',
      '`10.20.0.15` (Lena) chỉ mở trang. `10.20.0.16` (Omar) đã gửi form bằng `POST`. Giờ xem tài khoản đó:',
      'Tám phút sau, có người đăng nhập bằng tài khoản Omar từ ngoài văn phòng. Đặt mật khẩu mới cho Omar, rồi đăng xuất tài khoản đó ở mọi nơi.',
      'Báo cáo: `paperkite-pay.example` và `omar.haddad`.',
    ],
    debrief: `**SPF, DKIM và DMARC đều báo “pass”.** Chúng chỉ chứng minh email đúng là đến từ \`paperkite-pay.example\`. Kẻ tấn công sở hữu domain đó nên dĩ nhiên là pass. Chúng không cho biết đó có phải domain bạn tin hay không. Việc đó là của mắt bạn, hoặc của một bộ lọc [[lookalike domain]].

**Hai loại mồi khác nhau.** Kẻ tấn công biết Daniel đang đi công tác và Omar làm sales. Nếu chỉ tìm theo một tiêu đề, bạn sẽ bỏ sót đúng email duy nhất đã lừa được người.

**Đổi mật khẩu trước, đăng xuất sau.** Làm ngược lại thì kẻ tấn công có thể đăng nhập lại bằng mật khẩu cũ trong vài giây ở giữa.

**Việc cần sửa vào thứ Hai.** Omar chưa có bước đăng nhập thứ hai. Mã từ app sẽ làm vụ này khó hơn; [[passkey]] thì chặn hẳn, vì nó không hoạt động trên domain giả.`,
  },
  'cyber-password-attacks': {
    title: 'Lần đăng nhập lúc 3 giờ sáng',
    from: 'Sofia Lindqvist, chăm sóc khách hàng',
    story:
      '“Điện thoại tôi có một thông báo lúc 03:34 đêm qua: *New sign-in to your Paperkite account*. Lúc đó tôi đang ngủ, không phải tôi. Có ai vào được tài khoản không, và có phải chỉ mình tôi bị không?”',
    goals: [
      'Đọc log đăng nhập và xác định đây là kiểu tấn công nào.',
      'Tìm mọi tài khoản mà kẻ tấn công đã biết mật khẩu, rồi đẩy kẻ đó ra.',
      'Chặn nơi cuộc tấn công xuất phát, mà không chặn nhầm người đang làm ở đây.',
    ],
    rules: {
      sofia: ['Tài khoản của Sofia đã an toàn: có mật khẩu mới, không còn session nào mở.', 'Kẻ tấn công vẫn dùng được tài khoản của Sofia. Tài khoản cần mật khẩu mới, và session mở lúc 03:34 phải bị đóng.'],
      quiet: ['Mọi tài khoản kẻ tấn công đã vào đều đã đóng lại, kể cả tài khoản không ai báo.', 'Kẻ tấn công vẫn còn ở trong một tài khoản. Xem mọi dòng OK đến từ địa chỉ của kẻ tấn công, đừng chỉ xem người đã gọi cho bạn.'],
      known: ['Mọi mật khẩu bị đoán trúng đều đã đổi.', 'Kẻ tấn công biết một mật khẩu vẫn còn dùng được. Đoán trúng không phải lúc nào cũng hiện OK: ghi chú có giải thích từng lý do.'],
      block: ['Cả hai địa chỉ của kẻ tấn công đã bị chặn.', 'Một địa chỉ của kẻ tấn công vẫn chưa bị chặn. Cuộc tấn công có nhiều hơn một đợt.'],
      'only-block': ['Văn phòng và người làm ở nhà vẫn đăng nhập được.', 'Bạn đã chặn một địa chỉ không phải của kẻ tấn công. Hãy đối chiếu với ghi chú.'],
      work: ['Những người khác vẫn làm việc bình thường.', 'Có người không làm việc được vì bạn: một tài khoản còn bị khóa, một máy bị ngắt mạng, hoặc một người chưa hề bị đoán trúng mật khẩu lại bị đăng xuất hay đổi mật khẩu. Sai nhiều lần chưa chắc là bị tấn công: hãy xem các lần đó đến từ đâu.'],
      mail: ['Không email thật nào bị lấy đi.', 'Bạn đã gỡ một email thật. Cả ba email đều do chính Paperkite gửi. (Email đã xóa chỉ lấy lại được khi bấm Làm lại.)'],
    },
    questions: {
      kind: { question: 'Đây là kiểu tấn công nào?', options: ['Password spraying', 'Brute force vào một tài khoản', 'Credential stuffing', 'Không có tấn công: mọi người gõ nhầm'], miss: 'Kiểu tấn công chưa đúng. Đếm số lần thử trên mỗi người dùng từ địa chỉ của kẻ tấn công, và xem có tên đăng nhập nào không tồn tại không.' },
      count: { question: 'Kẻ tấn công đã thử bao nhiêu tài khoản khác nhau? (một con số)', miss: 'Số tài khoản chưa đúng. Chỉ giữ các dòng từ địa chỉ của kẻ tấn công, chỉ giữ tên người dùng, và đếm mỗi người một lần.' },
    },
    hints: [
      'Bắt đầu từ giờ Sofia nói: `grep T03: /var/log/auth.log` hiện mọi dòng trong giờ đó. Bạn thấy những địa chỉ nào?',
      'Đếm số lần sai theo người dùng bằng `grep FAIL /var/log/auth.log | cut -d\' \' -f3 | sort | uniq -c | sort -rn`. Rồi làm lại với `-f4` để đếm theo địa chỉ. Người sai nhiều nhất có thể có lý do đơn giản: hãy xem mail.',
      'Giờ chỉ xem địa chỉ của kẻ tấn công và bỏ các lần sai mật khẩu: `grep 198.51.100 /var/log/auth.log | grep -v bad_password`. Đọc ý nghĩa từng lý do trong `notes.txt`.',
    ],
    steps: [
      'Xem giờ mà Sofia nói:',
      'Hai địa chỉ đi lần lượt qua danh sách nhân viên, mỗi người một lần thử, trong hai đợt. Đó là [[password spraying]]: một mật khẩu phổ biến thử lên tất cả mọi người.',
      'Chỉ giữ những lần mật khẩu đúng:',
      'Có ba người: kẻ tấn công đã vào được tài khoản của Ken và Sofia; mật khẩu của Anna bị đoán trúng nhưng bước thứ hai đã chặn lại. Đặt mật khẩu mới cho cả ba. Đăng xuất Ken và Sofia ở mọi nơi.',
      'Chặn `198.51.100.23` và `198.51.100.24`. Lần đăng nhập 03:17 của Priya đến từ địa chỉ trực ca có trong ghi chú, và đã qua bước thứ hai.',
      'Hugo sai nhiều nhất, nhưng là từ văn phòng, vào buổi sáng, và có email giải thích. Để yên tài khoản đó.',
      'Đếm số tài khoản cho báo cáo:',
    ],
    debrief: `**Dòng ồn ào nhất không phải là cuộc tấn công.** Hugo sai 8 lần, nhiều hơn bất kỳ ai, và phần lớn chỉ là gõ nhầm. Kẻ tấn công chỉ thử tối đa 2 lần mỗi tài khoản, nên luật kiểu “khóa sau 5 lần sai” không bao giờ kích hoạt. Hãy đếm số lần sai **theo địa chỉ, trên nhiều người dùng**, chứ không chỉ theo từng người.

**Người gọi cho bạn hiếm khi là người duy nhất bị.** Tài khoản của Ken bị vào trước Sofia 26 phút mà không ai để ý.

**Bước thứ hai bị từ chối là một tín hiệu báo động.** Nó nghĩa là có người đang cầm đúng mật khẩu. MFA đã cứu tài khoản của Anna, nhưng mật khẩu đó vẫn phải đổi.

**Vì sao không phải credential stuffing.** Stuffing dùng các cặp tài khoản lộ từ trang khác, nên nhiều tên đăng nhập sẽ không tồn tại ở đây. Danh sách này toàn người thật, mỗi đợt thử một lần. Chỉ thiếu Ivan, người mới vào làm tuần trước, nên có lẽ các tên được lấy từ một trang công khai.

**Việc cần sửa vào thứ Hai.** Bật MFA cho Ken và Sofia, không cho đặt mật khẩu phổ biến, và chặn một địa chỉ khi nó sai trên nhiều tài khoản. Kẻ tấn công có thể thuê địa chỉ mới trong vài phút, nên việc chặn chỉ giúp câu thêm thời gian.`,
  },
}

// Puts the Vietnamese text into the ticket; false (it stays in English) when the two no longer match.
export function applyVietnameseTicket(lessonId: string, ticket: Ticket): boolean {
  const vi = TICKETS_VI[lessonId]
  const matches =
    vi !== undefined &&
    vi.goals.length === ticket.goals.length &&
    vi.hints.length === ticket.hints.length &&
    vi.steps.length === ticket.steps.length &&
    Object.keys(vi.rules).length === ticket.rules.length &&
    ticket.rules.every((r) => vi.rules[r.id]) &&
    Object.keys(vi.questions).length === ticket.questions.length &&
    ticket.questions.every((q) => vi.questions[q.id]?.options?.length === q.options?.length && vi.questions[q.id])
  if (!matches) return false
  Object.assign(ticket, {
    title: vi.title,
    from: vi.from,
    story: vi.story,
    goals: vi.goals,
    hints: vi.hints,
    debrief: vi.debrief,
    rules: ticket.rules.map((r) => ({ ...r, met: vi.rules[r.id][0], miss: vi.rules[r.id][1] })),
    questions: ticket.questions.map((q) => ({ ...q, ...vi.questions[q.id] })),
    steps: ticket.steps.map((step, i) => ({ ...step, md: vi.steps[i] })),
  })
  return true
}
