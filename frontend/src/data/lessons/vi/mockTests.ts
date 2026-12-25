import type { MockVi } from './types'

const md = (...lines: string[]) => lines.join('\n')
const py = (...lines: string[]) => ['```python', ...lines, '```'].join('\n')

// Vietnamese text for the mock interviews (data/lessons/mockTests.ts), keyed by day.
// Titles of coding tasks are problem names and stay in English.
export const MOCK_TESTS_VI: Record<string, MockVi> = {
  '2026-11-22': {
    code: {
      'first-unique': {
        title: 'First Unique Character',
        prompt: 'Trả về index của ký tự đầu tiên trong `s` xuất hiện **đúng một lần**, hoặc -1 nếu không có. Nói thời gian và bộ nhớ trước khi code.',
        hint: 'Hai lượt: đếm mọi ký tự bằng `Counter`, rồi đi qua `s` lần nữa và trả về index đầu tiên có số đếm bằng 1.',
      },
    },
    explain: {
      'hash-o1': {
        question: '“Vì sao tra một key trong dict là O(1)? Có phải lúc nào cũng O(1) không?”',
        points: [
          'Key được hash thành một số chọn ra một slot trong mảng, nên nhảy thẳng tới đó',
          'O(1) trung bình, không phải luôn luôn: collision khiến nhiều key nằm cùng một chỗ',
          'Nhiều collision (hash tệ hoặc key do kẻ tấn công chọn) → O(n) trong trường hợp xấu nhất',
          'Mở rộng bảng thỉnh thoảng tốn O(n), nhưng thêm phần tử vẫn là O(1) amortized',
          'Key phải hashable (immutable), ví dụ tuple chứ không phải list',
        ],
        answer: 'Dict là một hash table. Python biến key thành một số bằng hàm hash, và số đó chọn ra một slot trong mảng bên trong, nên nó nhảy thẳng tới đúng chỗ thay vì quét từng phần tử; vì vậy tra cứu là O(1) trung bình. Đó không phải lời hứa cho mọi trường hợp: hai key có thể rơi vào cùng một slot, gọi là collision, và khi đó Python phải kiểm tra nhiều hơn một mục. Với hàm hash tệ, hoặc key do kẻ tấn công chọn, nhiều key va nhau và một lần tra có thể thành O(n); một phần vì lý do này mà Python ngẫu nhiên hóa hash của string. Khi bảng quá đầy, nó được dựng lại thành bảng lớn hơn, tốn O(n) một lần, nhưng chia đều cho mọi lần thêm thì vẫn là O(1) amortized. Key phải hashable, nên tuple dùng được còn list thì không.',
      },
      'far-api': {
        question: 'Người dùng ở Việt Nam gọi API của bạn đặt ở Mỹ. Mỗi lần gọi mất khoảng 600 ms, nhưng server chỉ tốn 20 ms. Thời gian đi đâu, và bạn sẽ làm gì?',
        points: [
          'Phần lớn thời gian là round trip: RTT qua Thái Bình Dương khoảng 150–200 ms',
          'Một kết nối HTTPS mới tốn TCP + TLS handshake trước request (≈ 3 RTT)',
          'Dùng lại kết nối: keep-alive / connection pool, để chỉ lần gọi đầu trả phí handshake',
          'Ít lần gọi hơn: gộp request, trả về mọi thứ màn hình cần trong một response',
          'Đưa lại gần: CDN hoặc server region ở châu Á; cache các response không đổi',
        ],
        answer: 'Server không phải vấn đề: 20 ms trên 600 ms. Thời gian nằm ở các round trip: giữa Việt Nam và Mỹ một round trip khoảng 150 tới 200 ms. Nếu mỗi lần gọi đều mở kết nối HTTPS mới, nó phải trả TCP handshake và TLS handshake trước khi request bắt đầu, tức khoảng ba round trip, gần đúng 600 ms ta thấy. Trước tiên tôi dùng lại kết nối bằng keep-alive hoặc connection pool, để chỉ lần gọi đầu trả phí handshake. Sau đó tôi giảm số lần gọi bằng cách gộp, để một màn hình chỉ cần một request thay vì năm. Cuối cùng tôi đưa dữ liệu lại gần: CDN cho mọi thứ cache được, và có thể một server region ở châu Á, vì không code nào thắng được tốc độ ánh sáng.',
      },
    },
    primers: {
      'first-unique': md(
        '“Phần tử đầu tiên xuất hiện đúng một lần” cần hai thông tin cho mỗi phần tử: nó xuất hiện **bao nhiêu lần** (chỉ biết sau khi đã xem hết input) và nó ở **đâu** (thứ tự). Một lượt không thể biết số đếm trước khi thấy hết mọi thứ, nên dùng hai lượt: đếm trước, rồi đi lại theo thứ tự.',
        '',
        '`Counter` đếm trong một dòng, và key không có thì đếm là 0:',
        '',
        py(
          'from collections import Counter',
          'c = Counter("banana")',
          'print(c["a"], c["b"], c["z"])   # 3 1 0',
        ),
      ),
      'hash-o1': md(
        'Hash table giống một bức tường hộp thư. **Hash** của key là một số cho biết mở hộp nào, nên bạn đi thẳng tới đó thay vì kiểm tra từng hộp: đó là O(1).',
        '',
        'Đôi khi hai key cùng một hộp: một [[collision]]. Khi đó hộp chứa nhiều key, và Python phải kiểm tra từng cái. Một collision thì rẻ. Giờ hãy tưởng tượng **mọi** key rơi vào cùng một hộp: một lần tra cần bao nhiêu lần kiểm tra?',
        '',
        'Câu trả lời đầy đủ gồm: key thành slot thế nào, vì sao O(1) trung bình chứ không phải luôn luôn, nhiều collision gây ra gì, chuyện gì xảy ra khi bảng lớn lên, và key nào được phép.',
      ),
      'far-api': md(
        'Bắt đầu bằng việc tách 600 ms: bao nhiêu là thời gian server, bao nhiêu là chờ mạng? Rồi đếm số round trip của một kết nối HTTPS mới và nhân với RTT qua Thái Bình Dương (khoảng 150–200 ms).',
        '',
        'Cách sửa chia ba nhóm: dùng lại kết nối, gọi ít hơn, và đưa lại gần người dùng.',
      ),
    },
  },
  '2026-11-29': {
    code: {
      'is-subsequence': {
        title: 'Is Subsequence',
        prompt: 'Trả về `True` nếu `s` là **subsequence** của `t`: bạn có được `s` bằng cách xóa một số ký tự của `t` mà không đổi thứ tự phần còn lại. `"ace"` là subsequence của `"abcde"`, `"aec"` thì không. Thời gian O(len(t)), bộ nhớ O(1).',
        hint: 'Một index `i` trong `s`. Đi qua `t`; khi `t[j] == s[i]` thì tăng `i`. Cuối cùng, kiểm tra `i == len(s)`.',
      },
    },
    explain: {
      'tp-vs-sw': {
        question: '“Làm sao biết một bài cần two pointers hay sliding window?” Nêu các dấu hiệu và một ví dụ cho mỗi loại.',
        points: [
          'Cả hai thay vòng lặp lồng nhau bằng các index chỉ đi tới → O(n)',
          'Two pointers: input đã sắp xếp, so sánh hai đầu, hoặc sửa tại chỗ (Two Sum II, Valid Palindrome)',
          'Sliding window: một subarray/substring liên tiếp có điều kiện, dài nhất/ngắn nhất/đếm (Longest Substring Without Repeating Characters)',
          'Window phải có luật: mở rộng bên phải, thu hẹp bên trái khi nó sai luật',
          'Số âm phá vỡ “thu hẹp để giảm tổng” → dùng prefix sum + hash map thay thế',
        ],
        answer: 'Cả hai pattern đều thay hai vòng lặp lồng nhau bằng các index chỉ đi tới, nên thường đều là O(n). Tôi nghĩ tới two pointers khi input đã sắp xếp hoặc có thể sắp xếp, khi tôi so sánh phần tử từ hai đầu, hoặc khi phải sửa mảng tại chỗ với bộ nhớ O(1). Two Sum II là ví dụ kinh điển: nếu tổng quá nhỏ, số bên trái không bao giờ nằm trong đáp án, nên tôi dịch con trỏ trái. Tôi nghĩ tới sliding window khi câu hỏi về một phần liên tiếp: substring hay subarray dài nhất, ngắn nhất, hoặc số lượng thỏa một điều kiện, như substring dài nhất không lặp ký tự. Window mở rộng bên phải và thu hẹp bên trái khi nó sai luật. Một lưu ý: window chỉ chạy được nếu thu hẹp đẩy điều kiện đi đúng hướng. Với số âm và “tổng bằng k” thì không, và tôi chuyển sang prefix sum với hash map.',
      },
      'wifi-https': {
        question: 'Bạn đang dùng Wi-Fi công cộng và mở trang ngân hàng qua HTTPS. Người dùng cùng Wi-Fi thấy được gì, không thấy được gì, và điều gì ngăn họ giả làm ngân hàng?',
        points: [
          'Họ thấy bạn kết nối tới ngân hàng: IP, tên miền (DNS và SNI), kích thước và thời điểm',
          'Họ không thấy path, header, cookie, mật khẩu hay nội dung trang: tất cả được mã hóa bằng session key',
          'Sửa dữ liệu sẽ bị phát hiện (integrity)',
          'Certificate, được CA đáng tin ký và kiểm tra tên lẫn hạn dùng, ngăn ngân hàng giả',
          'Forward secrecy: traffic đã ghi lại vẫn an toàn kể cả khi key của server bị lộ sau này',
        ],
        answer: 'Họ thấy được tôi đang nói chuyện với ngân hàng: địa chỉ IP, tên site từ lần tra DNS và từ SNI trong TLS handshake, và lượng dữ liệu đi lại cùng thời điểm. Họ không thấy tôi mở trang nào, cookie, mật khẩu hay số dư: mọi thứ sau handshake được mã hóa bằng một session key chỉ trình duyệt của tôi và ngân hàng biết, và nếu họ sửa một byte thì thay đổi đó bị phát hiện. Để giả làm ngân hàng, họ cần một certificate cho tên của ngân hàng, được một tổ chức mà trình duyệt tin tưởng ký; trình duyệt kiểm tra chuỗi chữ ký, tên và hạn dùng, nên server giả sẽ thất bại và tôi thấy một cảnh báo lớn. Và vì key exchange dùng bí mật tạm thời, kể cả ghi lại traffic bây giờ rồi đánh cắp private key của ngân hàng sau này cũng không giúp họ đọc được.',
      },
    },
    primers: {
      'is-subsequence': md(
        'Đây là dạng **cùng chiều**, nhưng trên hai string: một con trỏ trong `s`, một con trỏ trong `t`. Con trỏ trong `t` đi mỗi bước; con trỏ trong `s` chỉ đi khi tìm thấy thứ nó đang tìm.',
        '',
        'Vì sao lấy khớp **đầu tiên** bạn thấy là an toàn? Khớp một ký tự của `s` càng sớm càng để lại nhiều phần của `t` nhất cho các ký tự còn lại; khớp muộn hơn không bao giờ để lại nhiều hơn.',
        '',
        'Trước khi code, thử các trường hợp biên bằng tay: `s` rỗng, `t` rỗng, và chữ lặp như `"aa"`.',
      ),
      'tp-vs-sw': md(
        'Bắt đầu bằng điểm chung của hai pattern: cả hai thay vòng lặp lồng nhau bằng các index chỉ đi tới, nên thường đều là O(n). Rồi nêu các **dấu hiệu** phân biệt: input trông thế nào (đã sắp xếp? liên tiếp?), con trỏ đi theo hướng nào, và đáp án là gì (một cặp, hay một đoạn).',
        '',
        'Dùng một bài quen thuộc cho mỗi loại. Câu trả lời xuất sắc còn nói khi nào window **thất bại**: nghĩ xem số âm làm gì với một tổng.',
      ),
      'wifi-https': md(
        'Trả lời theo ba phần:',
        '',
        '1. **Thấy được**: những gì mạng cần để chuyển traffic (“địa chỉ trên phong bì”), cộng kích thước và thời điểm.',
        '2. **Bị giấu**: mọi thứ bên trong HTTP message, được mã hóa bằng session key, và thay đổi bị phát hiện.',
        '3. **Không bị lừa**: các bước kiểm tra [[certificate]] ngăn ngân hàng giả thế nào, và [[forward secrecy]] thêm được gì.',
      ),
    },
  },
  '2026-12-06': {
    code: {
      'backspace-compare': {
        title: 'Backspace String Compare',
        prompt: 'Trong `s` và `t`, `#` nghĩa là Backspace: nó xóa ký tự đứng trước (nếu có). Trả về `True` nếu hai string bằng nhau sau khi gõ. `"ab#c"` → `"ac"`.',
        hint: 'Viết `build(text)`: đẩy chữ vào một stack, gặp `#` thì pop nếu stack không rỗng. So sánh hai kết quả.',
      },
    },
    explain: {
      'stack-when': {
        question: '“Khi nào bạn dùng stack?” Nêu ba dấu hiệu trong đề bài, và một chỗ stack được dùng trong phần mềm thật.',
        points: [
          'Cấu trúc lồng nhau “mở bây giờ, đóng sau”: ngoặc, tag, lời gọi hàm',
          'Phần tử gần nhất phải xử lý trước (LIFO): undo, nút Back',
          '“Phần tử lớn hơn / nhỏ hơn kế tiếp” → monotonic stack, O(n) vì mỗi phần tử được push và pop một lần',
          'Tính giá trị biểu thức (RPN, máy tính)',
          'Phần mềm thật: call stack trong error trace, parser cho JSON/HTML, undo/redo, biến đệ quy thành vòng lặp',
        ],
        answer: 'Tôi dùng stack khi thứ gần nhất phải được xử lý trước. Dấu hiệu thứ nhất là lồng nhau: ngoặc, tag HTML hay lời gọi hàm, nơi thứ mở sau cùng phải đóng trước tiên; Valid Parentheses là ví dụ. Dấu hiệu thứ hai là hành vi undo hoặc “quay lại”, khi bạn trở về trạng thái trước. Thứ ba là họ bài “phần tử lớn hơn hoặc nhỏ hơn kế tiếp”, như Daily Temperatures: các phần tử chờ trên một monotonic stack tới khi có phần tử lớn hơn tới, và vì mỗi phần tử được push và pop một lần nên là O(n) thay vì O(n²). Tính giá trị biểu thức, như Reverse Polish Notation, là dấu hiệu thứ tư. Trong phần mềm thật, call stack là thứ ai cũng gặp: một error trace chính là stack các lời gọi hàm. Parser JSON và HTML, undo và redo trong editor, và việc biến đệ quy sâu thành vòng lặp cũng đều dùng stack.',
      },
      'status-retry': {
        question: 'Giải thích 401 vs 403 và 502 vs 504. Client nên tự động thử lại mã nào trong bốn mã này?',
        points: [
          '401: chưa xác thực (không có hoặc sai login/token); 403: đã xác thực nhưng không được phép',
          '502: proxy nhận câu trả lời hỏng hoặc không kết nối được tới app phía sau',
          '504: proxy chờ và không nhận được câu trả lời kịp (app hoặc database chậm)',
          'Không tự thử lại 401/403: request phải thay đổi (đăng nhập, xin quyền); 401 có thể refresh token một lần',
          'Thử lại 502/504 với backoff, nhưng chỉ request idempotent, hoặc có idempotency key',
        ],
        answer: '401 nghĩa là server không biết tôi là ai: không có token, hoặc token đã hết hạn. 403 nghĩa là nó biết rõ tôi là ai, và tôi không được phép làm việc này. 502 và 504 đều đến từ một proxy hoặc load balancer đứng trước app: 502 nghĩa là nó nhận câu trả lời hỏng hoặc hoàn toàn không kết nối được, ví dụ vì app đã crash; 504 nghĩa là nó đã chờ và app không trả lời kịp, thường vì một query chậm. Client không nên thử lại 401 hay 403 một cách mù quáng, vì cùng request đó sẽ lại thất bại: với 401 nó có thể refresh token một lần rồi thử lại, với 403 nó nên hiện lỗi. 502 và 504 là lỗi phía server và thường tạm thời, nên thử lại với độ trễ tăng dần là hợp lý, nhưng chỉ với method idempotent như GET và PUT, hoặc với POST có kèm idempotency key.',
      },
    },
    primers: {
      'backspace-compare': md(
        'Gõ đoạn text trong đầu: mỗi phím thường thêm vào cuối, Backspace xóa **ký tự gần nhất**. Cấu trúc nào cho bạn đúng điều đó?',
        '',
        'Bấm Backspace trong ô trống thì không có gì xảy ra, nên kiểm tra trước khi xóa. Viết việc gõ thành một hàm phụ và dùng nó cho cả hai đoạn text.',
      ),
      'stack-when': md(
        'Dấu hiệu là thứ bạn **thấy được trong đề bài**, không phải tên của lời giải. Gom các từ: “lồng nhau”, “undo”, “lớn hơn kế tiếp”, “tính giá trị”.',
        '',
        'Với ví dụ thực tế, nghĩ xem editor, trình duyệt và một thông báo lỗi làm gì mỗi ngày.',
      ),
      'status-retry': md(
        'Trả lời theo cặp: hai mã trong một cặp trông giống nhau, nên hãy nêu **một câu hỏi phân biệt chúng** (server có biết tôi không? có câu trả lời nào tới không?).',
        '',
        'Về thử lại, hỏi với từng mã: cùng request đó gửi lại sau một chút có thành công không? Và gửi hai lần có an toàn không?',
      ),
    },
  },
  '2026-12-13': {
    code: {
      'sorted-squares': {
        title: 'Squares of a Sorted Array (Easy)',
        prompt: '`nums` đã sắp xếp và có thể chứa số âm. Trả về bình phương của mọi số, **đã sắp xếp**. Bình phương rồi sort là O(n log n); hãy làm trong O(n). Giải thích ý tưởng trước.',
        hint: 'Bình phương lớn nhất nằm ở một trong hai đầu. Hai con trỏ ở hai đầu; đặt bình phương lớn hơn vào **cuối** kết quả và dịch con trỏ đó.',
      },
      'asteroid-collision': {
        title: 'Asteroid Collision (Medium)',
        prompt: 'Mỗi số là một tiểu hành tinh: kích thước là `abs(x)`, dấu là hướng đi (dương = sang phải, âm = sang trái). Khi một tiểu hành tinh đi sang phải gặp một cái đi sang trái, cái nhỏ hơn nổ; nếu bằng nhau thì cả hai nổ. Các tiểu hành tinh đi cùng hướng không bao giờ gặp nhau. Trả về những gì còn lại. O(n).',
        hint: 'Stack các tiểu hành tinh còn sống. Một tiểu hành tinh âm mới đấu với đỉnh stack khi đỉnh là số dương: pop các đỉnh nhỏ hơn; nếu bằng nhau thì pop và dừng; nếu đỉnh lớn hơn thì cái mới nổ. Nếu nó sống sót, push nó vào.',
      },
    },
    explain: {
      'm1-patterns': {
        question: '“Bạn gặp một bài array hoặc string mới. Bạn chọn giữa hash map, two pointers, sliding window và stack thế nào?” Nêu dấu hiệu cho mỗi loại.',
        points: [
          'Hash map: “đã thấy cái này chưa?”, đếm, gom nhóm, cặp có tổng bằng target (chưa sắp xếp)',
          'Two pointers: input đã sắp xếp, so sánh hai đầu, sửa tại chỗ với bộ nhớ O(1)',
          'Sliding window: dài nhất/ngắn nhất/đếm một đoạn liên tiếp có điều kiện',
          'Stack: lồng nhau, undo, “phần tử lớn hơn/nhỏ hơn kế tiếp”',
          'Luôn bắt đầu từ brute force, nêu chi phí của nó, rồi nói pattern nào loại bỏ vòng lặp trong',
        ],
        answer: 'Tôi bắt đầu với brute force và chi phí của nó, thường là O(n²), rồi hỏi vòng lặp trong đang làm gì. Nếu nó tìm thứ tôi đã thấy trước đó (phần bù trong Two Sum, một số đếm, một nhóm anagram), hash map biến lần tìm đó thành O(1). Nếu input đã sắp xếp, hoặc tôi so sánh phần tử từ hai đầu, hoặc phải làm tại chỗ, two pointers cho phép tôi loại một phần tử ở mỗi bước. Nếu câu hỏi về một subarray hay substring liên tiếp (dài nhất, ngắn nhất, hoặc bao nhiêu đoạn thỏa luật), sliding window mở rộng bên phải và thu hẹp bên trái. Nếu có lồng nhau, như ngoặc, hoặc tôi cần phần tử lớn hơn hay nhỏ hơn kế tiếp, stack giữ các phần tử còn đang chờ. Trong mọi trường hợp tôi giải thích vì sao mỗi phần tử chỉ được xử lý một số lần cố định, đó là điều làm lời giải thành O(n).',
      },
      'm1-url': {
        question: '“Chuyện gì xảy ra khi bạn gõ `https://shop.example.com` và nhấn Enter?” Trình bày DNS, TCP, TLS và HTTP, và đếm số round trip trước byte HTML đầu tiên.',
        points: [
          'DNS: các cache → recursive resolver → root → .com → authoritative; 0 RTT nếu đã cache, vài RTT nếu chưa',
          'TCP three-way handshake: 1 RTT',
          'TLS 1.3 handshake: 1 RTT (2 với TLS 1.2); kiểm tra certificate và key exchange',
          'HTTP GET với Host và cookie; response: status, header, body: 1 RTT + thời gian server',
          'Khoảng 3 RTT + DNS cho kết nối mới; slow start và nhiều file hơn thêm round trip; keep-alive / HTTP/2 dùng lại kết nối',
        ],
        answer: 'Trước tiên trình duyệt cần một địa chỉ IP. Nó xem cache của chính nó và cache của hệ điều hành; nếu không có, một recursive resolver trả lời từ cache của nó hoặc hỏi các root server, rồi server `.com`, rồi authoritative name server của tên miền, và câu trả lời được cache trong thời gian TTL. Việc này tốn không round trip nào nếu đã cache và vài round trip nếu chưa. Có IP rồi, TCP mở kết nối bằng SYN, SYN-ACK, ACK: một round trip. Sau đó TLS 1.3 handshake kiểm tra certificate (được tổ chức đáng tin ký, đúng tên, chưa hết hạn) và thống nhất một session key: thêm một round trip, hai với TLS 1.2. Giờ trình duyệt gửi `GET /` với header `Host` và cookie nếu có, và những byte đầu tiên của response (dòng status, các header như `Content-Type` và `Cache-Control`, rồi HTML) tới sau một round trip cộng thời gian server. Vậy một kết nối mới tốn khoảng ba round trip cộng DNS trước byte đầu tiên. Slow start thêm round trip cho trang lớn, còn CSS, JS và ảnh dùng lại cùng kết nối nhờ keep-alive hoặc HTTP/2.',
      },
      'm1-tcp-udp': {
        question: 'Bạn đang làm hai tính năng: gọi video và upload file. Mỗi cái dùng TCP, UDP hay QUIC, và vì sao?',
        points: [
          'Upload file: mọi byte phải tới đúng thứ tự → TCP (HTTP trên TCP, hoặc HTTP/3 trên QUIC)',
          'Gọi video: dữ liệu tới trễ là vô dụng; chờ gửi lại gây đứng hình → UDP (WebRTC dùng UDP)',
          'App tự quyết định làm gì khi mất dữ liệu: bỏ frame, giảm chất lượng',
          'QUIC cho độ tin cậy theo từng stream trên UDP, thiết lập nhanh hơn, không có head-of-line blocking giữa các stream',
          'Đánh đổi: tin cậy và đúng thứ tự vs. độ trễ thấp',
        ],
        answer: 'Với upload file, mọi byte phải tới, đúng thứ tự, nếu không file sẽ hỏng, nên tôi cần một transport tin cậy: TCP, thường chỉ là HTTPS, hoặc HTTP/3 trên QUIC, cũng tin cậy. Chờ thêm một chút cho packet được gửi lại thì không sao. Với gọi video, dữ liệu tới trễ là vô dụng: một frame từ nửa giây trước nên bỏ qua, không nên chờ, nên việc gửi lại và giao đúng thứ tự của TCP sẽ gây đứng hình. Tôi dùng UDP, đúng như WebRTC làm, và để app xử lý mất dữ liệu bằng cách bỏ frame hoặc giảm chất lượng. QUIC nằm ở giữa: nó chạy trên UDP, thêm độ tin cậy và thứ tự theo từng stream cùng TLS có sẵn, nên một packet mất chỉ làm chậm stream của nó. Đánh đổi cốt lõi là tin cậy và đúng thứ tự so với độ trễ thấp.',
      },
      'm1-faster-api': {
        question: 'Một API có cảm giác chậm với người dùng ở xa server. Liệt kê những thứ bạn sẽ kiểm tra và thay đổi, từ tầng mạng lên tới HTTP.',
        points: [
          'Đo trước: thời gian server vs. thời gian mạng (RTT, DNS, TLS) trong tab network của trình duyệt',
          'Dùng lại kết nối (keep-alive, pooling, HTTP/2) để tránh lặp lại TCP + TLS handshake',
          'Ít round trip hơn: gộp call, tránh chuỗi request, gửi những gì màn hình cần trong một response',
          'Cache: Cache-Control max-age, ETag → 304, CDN ở edge cho response cache được',
          'Đưa lại gần: region gần người dùng; payload nhỏ hơn (nén, phân trang)',
        ],
        answer: 'Trước tiên tôi đo, vì cần biết thời gian nằm ở server hay ở mạng: tab network của trình duyệt cho thấy thời gian DNS, kết nối, TLS, chờ và tải về của từng request. Nếu server nhanh và người dùng ở xa, chi phí là các round trip. Tôi đảm bảo kết nối được dùng lại với keep-alive, pooling và HTTP/2, để TCP và TLS handshake chỉ diễn ra một lần. Rồi tôi cắt round trip trong thiết kế API: không có chuỗi call mà call này chờ call kia, có endpoint gộp, và response chứa mọi thứ một màn hình cần. Tiếp theo là cache: `Cache-Control` với `max-age` cho dữ liệu ít thay đổi, ETag để một lần kiểm tra trả về 304 không có body, và CDN để các câu trả lời cache được tới từ server gần người dùng. Nếu vẫn chưa đủ, tôi deploy API hoặc một read replica ở region gần người dùng, và làm payload nhỏ hơn bằng nén và phân trang.',
      },
    },
    primers: {
      'sorted-squares': md(
        'Nhìn xem bình phương lớn có thể nằm ở đâu. Trong một list đã sắp xếp như `[-5, -1, 2, 3]`, các số xa số 0 đứng ở **hai đầu**, còn các số nhỏ nằm đâu đó ở giữa.',
        '',
        'Vậy bạn có thể quyết định bình phương **lớn nhất** chỉ bằng cách xem hai ứng viên. Khi đó bạn sẽ điền kết quả theo hướng nào?',
        '',
        py('print(list(range(3, -1, -1)))   # [3, 2, 1, 0]'),
      ),
      'asteroid-collision': md(
        'Tìm xem **ai có thể gặp ai**: vẽ mũi tên. `→ →`, `← ←` và `← →` không bao giờ gặp nhau. Chỉ một tổ hợp là gặp.',
        '',
        'Các tiểu hành tinh sống sót tới giờ đứng trên một stack. Một cái mới có thể phải đấu với vài cái trong số đó, lần lượt, bắt đầu từ cái gần nhất. Viết ra ba kết quả của một trận đấu, và với mỗi kết quả: ai biến mất, và trận đấu có tiếp tục không?',
      ),
      'm1-patterns': md(
        'Với mỗi pattern chuẩn bị một dòng: **dấu hiệu → nó ghi nhớ gì → chi phí**. Dấu hiệu tốt là một từ trong đề bài: “đã thấy”, “đã sắp xếp”, “liên tiếp”, “lồng nhau”.',
        '',
        'Bắt đầu bằng cách bạn làm với bất kỳ bài mới nào: bạn nói gì đầu tiên, và bạn đang cố loại bỏ điều gì?',
      ),
      'm1-url': md(
        'Giữ một **bộ đếm round trip** trong lúc kể câu chuyện, và tăng nó ở mỗi chặng: tìm địa chỉ, mở kết nối, thống nhất key, xin trang.',
        '',
        'Nói chỗ nào cache có thể tiết kiệm một chuyến, và điều gì thay đổi với request thứ hai trên cùng kết nối.',
      ),
      'm1-tcp-udp': md(
        'Với mỗi tính năng hỏi cùng hai câu: **mọi byte có phải tới đủ không?** và **dữ liệu tới trễ còn giá trị gì không?**',
        '',
        'Rồi nêu lựa chọn, cái giá của nó, và app phải tự làm gì. Thêm vị trí của [[quic|QUIC]] giữa hai lựa chọn.',
      ),
      'm1-faster-api': md(
        'Bắt đầu bằng việc đo: tách thời gian thành **mạng** và **server**. Khoảng cách không thể bỏ đi, nên chỉ có vài đòn bẩy: ít chuyến hơn, chuyến rẻ hơn, không cần chuyến nào, hoặc khoảng cách ngắn hơn.',
        '',
        'Đặt mỗi ý tưởng của bạn dưới một đòn bẩy, và bắt đầu với cái rẻ nhất để thử.',
      ),
    },
  },
  '2026-12-20': {
    code: {
      'middle-node': {
        title: 'Middle of the Linked List',
        prompt: 'Trả về **giá trị** của node ở giữa. Nếu số node chẵn, trả về node thứ hai trong hai node giữa. Một lượt, bộ nhớ O(1).',
        hint: 'Con trỏ nhanh và chậm: khi `fast and fast.next`, chậm đi một bước và nhanh đi hai bước.',
      },
    },
    explain: {
      'fast-slow-explain': {
        question: 'Giải thích kỹ thuật con trỏ nhanh và chậm. Nó giải quyết hai bài nào, và vì sao tốt hơn lời giải đơn giản?',
        points: [
          'slow đi một node mỗi bước, fast đi hai',
          'Điểm giữa: khi fast tới cuối, slow ở giữa; một lượt, không cần độ dài',
          'Chu trình: nếu có vòng, fast đuổi kịp slow bên trong nó (khoảng cách giảm một mỗi bước)',
          'Các bản đơn giản dùng bộ nhớ O(n) (list các node, set các node đã thấy)',
          'Fast/slow là thời gian O(n) và bộ nhớ O(1); kiểm tra `fast and fast.next` để tránh lỗi',
        ],
        answer: 'Tôi đi qua list với hai con trỏ từ head: `slow` đi một node mỗi bước và `fast` đi hai. Với điểm giữa của list, khi `fast` tới cuối thì `slow` đã đi được nửa quãng đường, nên nó ở giữa; tôi có được nó trong một lượt mà không cần đếm độ dài trước. Với phát hiện chu trình, nếu list có điểm cuối thì `fast` gặp `None` và không có chu trình; nếu có vòng, cả hai con trỏ cuối cùng đều nằm trong vòng, và mỗi bước `fast` lấn thêm đúng một node so với `slow`, nên khoảng cách giảm về 0 và chúng gặp nhau. Lời giải đơn giản chép node vào một list hoặc giữ một set các node đã đi qua, tốn bộ nhớ O(n); con trỏ nhanh và chậm là thời gian O(n) và bộ nhớ O(1). Chi tiết cần làm đúng là điều kiện vòng lặp, `while fast and fast.next`, để `fast.next.next` không bao giờ chạy trên `None`.',
      },
      'threads-or-processes': {
        question: 'Service Python của bạn phải (1) gọi 50 API bên ngoài chậm cho mỗi báo cáo và (2) tính một thống kê nặng bằng Python thuần. Mỗi phần dùng thread hay process, và vì sao?',
        points: [
          'Gọi API là I/O-bound: thời gian dành cho việc chờ mạng',
          'Thread (hoặc asyncio) chồng các lần chờ lên nhau; thread đang chờ nhả GIL',
          'Thống kê là CPU-bound: GIL chỉ cho một thread chạy code Python tại một thời điểm, nên thread không làm nhanh hơn',
          'Dùng process (ProcessPoolExecutor / multiprocessing) hoặc thư viện C như NumPy cho phần CPU',
          'Process tốn hơn để khởi động và phải chép dữ liệu; giữ pool và gửi input nhỏ',
        ],
        answer: '50 lần gọi API là I/O-bound: gần như toàn bộ thời gian là chờ mạng, không phải tính toán. Thread đang chờ sẽ nhả GIL, nên với `ThreadPoolExecutor` (hoặc `asyncio`) 50 lần chờ chồng lên nhau và tổng thời gian gần bằng lần gọi chậm nhất thay vì tổng của tất cả. Thống kê nặng là Python thuần CPU-bound. Trong CPython, GIL chỉ cho một thread chạy bytecode Python tại một thời điểm, nên thêm thread không làm nó nhanh hơn và thậm chí có thể chậm đi. Với phần đó tôi dùng process, một `ProcessPoolExecutor` với mỗi core một worker, vì mỗi process có interpreter và GIL riêng; hoặc chuyển phần tính toán sang NumPy, thứ làm việc bằng C. Process tốn hơn để khởi động và input lẫn kết quả của chúng phải chép qua lại, nên tôi dùng lại một pool và gửi dữ liệu gọn.',
      },
    },
    primers: {},
  },
  '2026-12-27': {
    code: {
      'min-depth': {
        title: 'Minimum Depth of Binary Tree',
        prompt: 'Trả về số node trên đường **ngắn nhất** từ root xuống một **leaf** (node không có con). Cây rỗng có độ sâu 0. Gợi ý: node chỉ có một con thì không phải leaf.',
        hint: 'BFS theo từng tầng; trả về số tầng ngay khi bạn lấy ra một node không có con.',
      },
    },
    explain: {
      'right-view': {
        question: '“Binary Tree Right Side View”: trả về các giá trị bạn thấy khi nhìn cây từ bên phải. Giải thích một lời giải BFS và một lời giải DFS.',
        points: [
          'Đáp án là node cuối cùng của mỗi tầng',
          'BFS: duyệt theo tầng với deque; ghi lại node cuối của mỗi vòng',
          'DFS: thăm con phải trước con trái, mang theo độ sâu; node đầu tiên gặp ở độ sâu mới là node nhìn thấy',
          'Cả hai O(n) thời gian; bộ nhớ BFS O(chiều rộng), DFS O(chiều cao)',
          'Trường hợp biên: cây rỗng, nhánh trái dài hơn nhánh phải',
        ],
        answer: 'Nhìn từ bên phải, tôi thấy đúng một node mỗi tầng: node ngoài cùng bên phải. Với BFS, tôi duyệt theo tầng bình thường bằng một deque, và trong mỗi vòng (`len(queue)` node của một tầng) tôi giữ giá trị của node cuối cùng lấy ra và thêm nó vào đáp án. Với DFS, tôi thăm con phải trước con trái và truyền độ sâu hiện tại xuống; lần đầu tôi tới một độ sâu chưa có đáp án, node đó là node ngoài cùng bên phải ở độ sâu đó, nên tôi thêm nó vào. Cách này cũng xử lý được nhánh trái sâu hơn nhánh phải, thứ mà một câu trả lời cẩu thả kiểu “cứ đi theo con phải” bỏ sót. Cả hai đều thăm mỗi node một lần, nên thời gian O(n); BFS giữ cả một tầng trong bộ nhớ, DFS giữ một đường đi, O(chiều cao). Với cây rỗng, đáp án là list rỗng.',
      },
      'first-scale': {
        question: 'Web app của bạn chạy trên một server cùng database. Trang chậm dần khi người dùng tăng. Bạn kiểm tra gì trước, và hai ba thay đổi đầu tiên là gì?',
        points: [
          'Đo trước: CPU, bộ nhớ, query chậm, trang nào chậm',
          'Chuyển database sang server riêng; thêm index cho query chậm',
          'Cache dữ liệu đọc nhiều (cache-aside với TTL) và đưa file tĩnh lên CDN',
          'Sau đó nhiều app server stateless sau load balancer; session trong Redis hoặc token',
          'Read replica nếu database vẫn là nút thắt cho việc đọc',
        ],
        answer: 'Tôi không thêm máy một cách mù quáng; trước tiên tôi đo xem thời gian đi đâu: CPU và bộ nhớ của server, các query database chậm nhất, và trang nào chậm. Trên một máy, app và database tranh nhau cùng CPU và bộ nhớ, nên bước đầu dễ làm là chuyển database sang server riêng, và thêm index cho các query chậm đã tìm ra. Tiếp theo tôi giảm tải cho database: dữ liệu đọc thường xuyên vào cache như Redis theo pattern cache-aside kèm TTL, còn ảnh, CSS và JavaScript lên CDN. Khi một app server không đủ, tôi chạy nhiều server sau một load balancer có health check, nghĩa là app phải stateless: session chuyển sang Redis hoặc vào token. Nếu database vẫn là nút thắt vì việc đọc, tôi thêm read replica và giữ việc ghi ở primary.',
      },
    },
    primers: {},
  },
  '2026-12-31': {
    code: {
      'path-sum': {
        title: 'Path Sum (Easy)',
        prompt: 'Trả về `True` nếu cây có một đường **từ root tới leaf** mà tổng các giá trị bằng `target`. Nói ý tưởng và chi phí trước.',
        hint: 'Trừ giá trị node khỏi `target` trên đường đi xuống. Tới leaf, kiểm tra phần còn lại có bằng giá trị của leaf không.',
      },
      zigzag: {
        title: 'Zigzag Level Order (Medium)',
        prompt: 'Trả về các giá trị theo từng tầng, nhưng hướng đổi sau mỗi tầng: trái sang phải, rồi phải sang trái, cứ thế tiếp.',
        hint: 'BFS theo tầng bình thường. Trước khi thêm một tầng vào đáp án, đảo ngược nó ở mỗi tầng thứ hai.',
      },
    },
    explain: {
      'm2-linked-moves': {
        question: '“Reorder List: biến 1→2→3→4→5 thành 1→5→2→4→3 tại chỗ.” Giải thích kế hoạch của bạn và nó dùng những kỹ thuật linked list nào.',
        points: [
          'Tìm điểm giữa bằng con trỏ nhanh và chậm',
          'Cắt list ở đó và đảo ngược nửa sau (prev / cur / lưu next)',
          'Ghép hai nửa bằng cách xen kẽ các node',
          'Thời gian O(n), bộ nhớ thêm O(1); chép vào list sẽ tốn bộ nhớ O(n)',
          'Trường hợp biên: 1 hoặc 2 node; đừng làm mất phần còn lại của list khi đổi con trỏ next',
        ],
        answer: 'Kết quả lấy node xen kẽ từ đầu và từ cuối, nên tôi cần nửa sau theo thứ tự ngược. Trước tiên tôi tìm điểm giữa bằng con trỏ nhanh và chậm. Tôi cắt list sau điểm giữa và đảo ngược nửa sau tại chỗ bằng ba con trỏ quen thuộc, luôn lưu `next` trước khi quay một mũi tên. Giờ tôi có `1→2→3` và `5→4`, và tôi ghép chúng bằng cách xen kẽ: lấy một node từ list thứ nhất, rồi một node từ list thứ hai, lưu các node tiếp theo trước khi nối lại. Mỗi bước là O(n) và chỉ dùng vài con trỏ, nên cả lời giải là thời gian O(n) và bộ nhớ thêm O(1), còn chép các node vào một list Python thì dễ hơn nhưng tốn bộ nhớ O(n). Tôi sẽ kiểm tra một và hai node, nơi không có gì được thay đổi.',
      },
      'm2-tree-recursion': {
        question: '“Bạn tiếp cận một bài cây thế nào?” Trình bày phương pháp của bạn với Diameter of Binary Tree.',
        points: [
          'Coi mỗi node là root của một cây nhỏ hơn; base case: None',
          'Quyết định lời gọi đệ quy trả về gì cho node cha, và ghi lại thêm gì',
          'Diameter: trả về chiều cao; ghi lại chiều cao trái + chiều cao phải ở mỗi node',
          'Post-order: node cần đáp án của các con trước',
          'Thời gian O(n), bộ nhớ O(h); cân nhắc bản lặp/BFS cho cây rất sâu hoặc câu hỏi theo tầng',
        ],
        answer: 'Tôi coi mỗi node là root của một cây nhỏ hơn và hỏi hai câu: một lời gọi cần trả về gì cho node cha, và tôi tính được đáp án gì ở node này từ kết quả của các con? Base case là cây rỗng. Với Diameter of Binary Tree, đường dài nhất có thể gập ở bất kỳ node nào, và đường gập tại một node có độ dài bằng chiều cao bên trái cộng chiều cao bên phải. Vì vậy hàm đệ quy trả về chiều cao, thứ node cha cần, và bên cạnh đó tôi giữ giá trị `left + right` tốt nhất từng thấy trong một biến. Đây là duyệt post-order vì một node cần cả hai con trước. Mỗi node được thăm một lần, nên thời gian O(n) và bộ nhớ O(h) cho call stack, với h là chiều cao. Nếu cây có thể cực sâu, tôi chuyển sang một stack tường minh, và nếu câu hỏi về các tầng thì tôi dùng BFS thay thế.',
      },
      'm2-work-split': {
        question: 'Backend Python của một app ảnh phải làm cho mỗi lần upload: lưu file, tạo 3 bản resize (nặng CPU) và gửi 2 thông báo (API chậm). Bạn thiết kế thế nào để upload vẫn nhanh?',
        points: [
          'Làm tối thiểu trong request: lưu bản gốc, ghi row, đưa job vào queue, trả lời ngay',
          'Worker lấy job từ queue ở nền',
          'Resize là CPU-bound → worker process riêng (mỗi core một cái), không phải thread, vì GIL',
          'Thông báo là I/O-bound → thread hoặc asyncio trong một worker',
          'Thử lại job bị lỗi; job idempotent để thử lại không gửi hai lần',
        ],
        answer: 'Request chỉ nên làm những gì người dùng bắt buộc phải chờ: lưu file gốc, ghi row vào database, đưa phần việc tiếp theo vào một message queue, và trả lời ngay. Các worker chạy nền sau đó lấy job từ queue. Resize ảnh là việc thuần CPU-bound, nên tôi chạy nó trong các worker process riêng, khoảng mỗi CPU core một cái; thread sẽ không giúp được vì GIL. Gửi thông báo là I/O-bound: thời gian dành để chờ các service khác, nên một worker xử lý được nhiều thông báo bằng thread hoặc asyncio. Queue còn làm hệ thống bền hơn: nếu service thông báo bị sập, job chờ và được thử lại thay vì làm upload thất bại, và tôi làm job idempotent, ví dụ dùng id của lần upload làm key, để thử lại không resize hai lần hay gửi thông báo hai lần.',
      },
      'm2-design': {
        question: 'Thiết kế phiên bản đầu của một trang chia sẻ ảnh cho khoảng 1 triệu người dùng mỗi ngày. Vẽ các khối chính, đưa ra số liệu ước lượng, và giải thích từng khối.',
        points: [
          'Yêu cầu: upload ảnh, xem feed; đọc nhiều',
          'Ước lượng: ví dụ 1M người dùng × 20 lượt xem ≈ 230 lượt đọc/s trung bình, cao điểm ~3×; 10% upload một ảnh 2 MB → ~200 GB/ngày',
          'CDN + object storage cho ảnh; database chỉ lưu metadata',
          'Load balancer → app server stateless; cache cho feed và profile nóng',
          'Primary DB cho việc ghi + read replica; queue + worker cho resize; không có single point of failure',
        ],
        answer: 'Trước tiên là yêu cầu: người dùng upload ảnh và xem feed, và hệ thống đọc nhiều. Số liệu ước lượng: một triệu người dùng mỗi ngày xem khoảng 20 trang là 20 triệu request mỗi ngày, khoảng 230 mỗi giây trung bình và có thể 700 lúc cao điểm; nếu 10% upload một ảnh 2 MB mỗi ngày, đó là khoảng 200 GB ảnh mới mỗi ngày, nên file phải vào object storage như S3, không vào database, và được phục vụ qua CDN gần người dùng. Database chỉ giữ metadata: người dùng, ảnh, lượt follow. Request đi qua load balancer tới nhiều app server stateless, với session trong Redis hoặc token. Feed và profile được đọc nhiều hơn thay đổi rất nhiều, nên chúng nằm trong cache theo pattern cache-aside kèm TTL. Database có một primary cho việc ghi và read replica cho việc đọc, có failover. Upload đưa một job resize vào queue cho các worker process. Mỗi phần tồn tại ít nhất hai bản, nên không máy nào có thể làm sập cả site.',
      },
    },
    primers: {},
  },
  '2027-01-10': {
    code: {
      'buildable-word': {
        title: 'Longest Word in Dictionary',
        prompt: 'Trả về từ dài nhất trong `words` có thể **ghép dần từng chữ cái**, trong đó mỗi bước cũng là một từ có trong list: `"a"`, `"ap"`, `"app"`. Nếu nhiều từ dài bằng nhau, trả về từ đứng trước theo bảng chữ cái. Nếu không có từ nào, trả về `""`. Dùng [[trie]], và nói chi phí trước khi code.',
        hint: 'Thêm mọi từ vào trie. Rồi đi từ root xuống, nhưng chỉ bước vào node con nào có một từ **kết thúc** ở đó. Mọi node tới được theo cách này đều là một từ ghép được.',
      },
    },
    explain: {
      'kth-in-bst': {
        question: '“Tìm giá trị nhỏ thứ k trong một BST. Và bạn thay đổi gì nếu hàm này được gọi hàng nghìn lần trong khi giá trị liên tục được thêm và xóa?”',
        points: [
          'Duyệt in-order (trái, node, phải) cho các giá trị của BST theo thứ tự đã sắp xếp',
          'Vừa đi vừa đếm và dừng ở giá trị thứ k; không gom cả cây ra trước',
          'Thời gian O(h + k), bộ nhớ O(h), với h là chiều cao',
          'Câu hỏi thêm: lưu ở mỗi node số node trong subtree của nó, rồi rẽ trái hay phải bằng cách so k với kích thước bên trái → O(h)',
          'Mỗi lần thêm và xóa phải cập nhật kích thước trên đường đi; O(h) chỉ là O(log n) nếu cây còn cân bằng',
        ],
        answer: 'Trong BST, mọi thứ bên trái nhỏ hơn và mọi thứ bên phải lớn hơn, nên duyệt in-order sẽ thăm các giá trị theo thứ tự đã sắp xếp. Tôi duyệt in-order bằng một stack: đi trái hết mức có thể, lấy ra một node, đếm nó, rồi sang con phải của nó. Khi đếm tới k, tôi trả về giá trị đó và dừng. Cách này tốn thời gian O(h + k) và bộ nhớ O(h), tốt hơn việc chép cả n giá trị ra list trước. Nếu câu hỏi được gọi rất thường xuyên, tôi lưu ở mỗi node kích thước subtree của nó. Khi đó tôi không phải đếm từng node nữa: nếu cây con trái có L node và k không quá L, tôi rẽ trái; nếu k bằng L + 1, node này là đáp án; còn lại tôi rẽ phải và tìm k − L − 1. Đó là một đường đi xuống, O(h). Cái giá là mỗi lần thêm và xóa phải cập nhật kích thước dọc đường đi. Và h chỉ bằng log n khi cây còn cân bằng, nên trong hệ thống thật tôi dùng một cây tự cân bằng.',
      },
      'memory-slow': {
        question: 'Sau một bản release mới, server chậm đi khoảng 100 lần. CPU gần như rảnh, nhưng ổ đĩa bận liên tục. Process dùng nhiều bộ nhớ hơn trước. Chuyện gì có thể đang xảy ra, bạn kiểm tra thế nào, và sửa ra sao?',
        points: [
          'Các chương trình cần nhiều bộ nhớ hơn lượng RAM có, nên OS chuyển các page qua lại giữa RAM và ổ đĩa (swap)',
          'Virtual memory che giấu điều này: chạm vào một page không có trong RAM gây ra page fault, và OS nạp nó từ ổ đĩa',
          'Đọc SSD (~100 µs) chậm hơn RAM (~100 ns) khoảng 1.000 lần, nên CPU chỉ ngồi chờ; page fault liên tục gọi là thrashing',
          'Kiểm tra: bộ nhớ còn dùng được, hoạt động swap, và bộ nhớ của từng process (RSS) trước và sau release',
          'Sửa: rollback, rồi tìm chỗ leak hoặc chỗ nạp toàn bộ dữ liệu một lần; chạy ít worker hơn hoặc thêm RAM nếu thật sự cần',
        ],
        answer: 'CPU rảnh mà ổ đĩa bận cho tôi biết server đang chờ, không phải đang tính toán. Tôi đoán các chương trình giờ cần nhiều bộ nhớ hơn máy có. Mỗi process làm việc với địa chỉ ảo, và OS ánh xạ chúng theo từng page tới RAM thật. Khi RAM đầy, OS chuyển một số page xuống ổ đĩa. Chương trình không hay biết, nhưng lần sau chạm vào page đó thì có page fault và OS phải đọc nó lên lại. Truy cập bộ nhớ mất khoảng 100 nano giây còn đọc SSD khoảng 100 micro giây, gấp một nghìn lần, nên khi chuyện này xảy ra liên tục thì gần như không việc gì chạy xong. Đó gọi là thrashing. Để kiểm tra, tôi xem bộ nhớ còn dùng được, hoạt động swap và RSS của từng process, rồi so với trước release. Trước tiên tôi rollback để người dùng ổn trở lại. Sau đó tôi tìm nguyên nhân: một chỗ leak, một cache không có giới hạn, hoặc một file hay kết quả query lớn được nạp trọn vẹn thay vì từng phần nhỏ. Nếu thật sự cần từng đó bộ nhớ, tôi chạy ít worker hơn trên mỗi máy hoặc thêm RAM. Trong container, triệu chứng có thể khác: chạm giới hạn bộ nhớ thì process bị kill chứ không chậm đi.',
      },
    },
    primers: {
      'buildable-word': md(
        'Trong một [[trie]], đường đi từ root tới một node đánh vần một prefix, và cờ của node cho biết prefix đó có phải là một từ hay không. Hai từ chung phần đầu thì chung đường đi.',
        '',
        'Vẽ `a`, `ap`, `appl` và đánh dấu chỗ các từ kết thúc. Bạn đi được từ root tới đâu nếu **mọi** node trên đường đều phải được đánh dấu?',
        '',
        'So sánh hai string bằng `<` là theo thứ tự bảng chữ cái:',
        '',
        py('print("apple" < "apply")   # True'),
      ),
      'kth-in-bst': md(
        'Ba kiểu duyệt DFS thăm cùng các node nhưng khác thứ tự. Với [[binary search tree|BST]], một kiểu cho ra các giá trị theo thứ tự rất hữu ích. Thử trên cây có root 5 với hai con 3 và 8.',
        '',
        'Với phần sau, nghĩ về một node: nó cần biết con số nào về **cây con trái** để quyết định rẽ trái hay phải mà không phải đếm?',
      ),
      'memory-slow': md(
        'Mỗi process nhìn thấy bộ nhớ riêng của nó, chia thành các **page** (thường 4 KB). OS nhớ mỗi page thật ra nằm ở đâu: trong RAM, hoặc trên ổ đĩa. Chạm vào page không có trong RAM là một [[page fault]].',
        '',
        'Tưởng tượng một cái bàn chỉ đủ chỗ cho 4 quyển sách trong khi công việc cần 6 quyển, và số còn lại nằm ở thư viện bên kia đường. Bạn đọc được bao nhiêu, và đi bộ bao nhiêu?',
        '',
        'Dùng các triệu chứng trong câu hỏi làm bằng chứng: ai bận, ai đang chờ? Rồi trả lời theo thứ tự nguyên nhân → kiểm tra → sửa.',
      ),
    },
  },
  '2027-01-17': {
    code: {
      'furthest-building': {
        title: 'Furthest Building You Can Reach',
        prompt: 'Bạn đi qua các tòa nhà từ trái sang phải, bắt đầu ở index 0. Đi xuống hoặc đi ngang thì miễn phí. Để leo lên `d` mét, bạn dùng **`d` viên gạch** hoặc **một cái thang** (thang dùng được cho mọi độ cao). Trả về index của tòa nhà xa nhất tới được khi dùng cả hai theo cách tốt nhất. Nói heap của bạn chứa gì trước khi code.',
        hint: 'Thang nên dành cho các lần leo cao nhất, nhưng bạn không biết trước tương lai. Cứ cho mỗi lần leo một cái thang trước. Khi dùng quá một cái, lần leo nào nên đổi sang gạch?',
      },
    },
    explain: {
      'job-starvation': {
        question: 'Bạn xây một job queue: job khẩn chạy trước, và các job cùng độ ưu tiên chạy theo thứ tự tới. Nó chạy được, nhưng một số job ưu tiên thấp đã chờ hai ngày. Bạn xây queue thế nào, sai ở đâu, và sửa ra sao?',
        points: [
          'Một heap chứa (priority, counter, job): thêm và lấy ra là O(log n), xem job tiếp theo là O(1)',
          'Counter giữ đúng thứ tự tới trước phục vụ trước khi cùng độ ưu tiên, và tránh phải so sánh chính các job',
          'Starvation: chừng nào job khẩn mới còn tới, job ưu tiên thấp không bao giờ lên được đỉnh',
          'Sửa bằng aging: job chờ càng lâu thì càng quan trọng (hoặc thỉnh thoảng nâng ưu tiên cho mọi job cũ)',
          'Hoặc dành một phần cố định số worker cho ưu tiên thấp; đo thời gian chờ lâu nhất, và thêm worker nếu đơn giản là quá nhiều việc',
        ],
        answer: 'Tôi giữ các job đang chờ trong một min-heap gồm các tuple: độ ưu tiên, một counter tăng thêm một cho mỗi job, và chính job đó. Thêm một job và lấy job tiếp theo tốn O(log n). Nhờ counter, các job cùng độ ưu tiên ra theo đúng thứ tự tới, và Python không bao giờ phải so sánh hai job. Vấn đề là starvation. Heap luôn đưa tôi job khẩn nhất, nên khi job khẩn tới nhanh hơn tốc độ worker làm xong, job ưu tiên thấp không bao giờ lên tới đỉnh. Scheduler của hệ điều hành gặp đúng vấn đề này và có cùng câu trả lời: aging, nghĩa là việc chờ làm cho job quan trọng hơn. Một cách đơn giản là sắp theo thời điểm tới cộng một khoản phạt cố định, ví dụ 0 phút cho job khẩn và 60 phút cho job thấp. Khi đó job khẩn vẫn vượt qua hầu hết job khác, nhưng không vượt được job thấp đã tới trước nó hơn một giờ. Thứ tự giữa hai job không bao giờ đổi, nên tôi không phải dựng lại heap. Cách khác là dành riêng vài worker cho job ưu tiên thấp. Tôi cũng đặt cảnh báo cho thời gian chờ lâu nhất. Và nếu mọi queue cứ dài ra, vấn đề không phải là thứ tự: ta cần thêm worker hoặc bớt việc.',
      },
      'last-ticket': {
        question: 'Shop bán vé của bạn xử lý mỗi request trong một thread riêng. Code viết `if tickets > 0: tickets -= 1`. Còn một vé, nhưng hai khách đều mua được. Vì sao chuyện đó xảy ra, bạn sửa thế nào, và cách sửa đó còn đúng với ba server không?',
        points: [
          'Race condition: cả hai thread kiểm tra `tickets > 0` trước khi một trong hai kịp trừ',
          'GIL của Python không giúp được: thread có thể bị chuyển giữa lúc kiểm tra và lúc cập nhật',
          'Sửa: một lock bao **cả** kiểm tra lẫn cập nhật (`with lock:`)',
          'Giữ phần có lock thật nhỏ: không gọi thanh toán hay làm việc chậm khi đang giữ lock',
          'Ba server không dùng chung một lock trong bộ nhớ: để database chung làm kiểm tra và cập nhật trong một bước',
        ],
        answer: 'Đây là race condition. Kiểm tra và cập nhật là hai bước riêng. Thread A đọc thấy còn một vé và qua được bước kiểm tra. Trước khi nó trừ, scheduler chuyển sang thread B, thread này cũng đọc thấy một và cũng qua. Giờ cả hai cùng trừ và cả hai khách đều có vé. GIL không ngăn được chuyện này, vì nó chỉ cho một thread chạy tại một thời điểm nhưng vẫn có thể chuyển thread giữa hai bước bất kỳ. Cách sửa là gộp kiểm tra và cập nhật thành một khối mà thread khác không chen vào được: tôi đặt cả hai trong `with lock:`. Chỉ lock phần trừ là chưa đủ, vì kết quả kiểm tra vẫn có thể đã cũ. Tôi giữ phần có lock thật ngắn, nên không gọi dịch vụ thanh toán khi đang giữ lock; mọi người khác sẽ phải chờ. Với ba server thì chưa đủ, vì mỗi process có bộ nhớ riêng và lock riêng. Khi đó số vé phải nằm ở một nơi chung là database, và một câu lệnh làm cả hai việc: `UPDATE events SET tickets = tickets - 1 WHERE id = 7 AND tickets > 0`. Nếu nó đổi một row, khách có vé; nếu không đổi row nào, vé đã hết.',
      },
    },
    primers: {
      'furthest-building': md(
        'Một min-heap giữ k số lớn nhất cho bạn thấy số **yếu nhất** trong đó ở trên đỉnh. Khi có số mới tới và heap quá đầy, số yếu nhất rời đi:',
        '',
        py(
          'import heapq',
          'h = [5, 8]',
          'heapq.heapify(h)',
          'print(heapq.heappushpop(h, 6), sorted(h))   # 5 [6, 8]',
        ),
        '',
        'Giờ đọc lại bài: thứ gì có số lượng giới hạn, và khi nó hết thì ai phải nhường chỗ?',
      ),
      'job-starvation': md(
        'Bắt đầu với những gì bạn sẽ push vào [[heap]]. Hai job có thể cùng độ ưu tiên: khi đó cái gì quyết định thứ tự, và Python có so sánh được chính các job không?',
        '',
        'Rồi thử một ngày mà cứ mỗi phút có một job khẩn mới, và mỗi job mất một phút. Khi nào job ưu tiên thấp từ sáng được chạy?',
        '',
        'Để sửa, nghĩ xem điều gì nên **thay đổi trong lúc job chờ**.',
      ),
      'last-ticket': md(
        '`if tickets > 0: tickets -= 1` trông như một hành động, nhưng máy tính làm nhiều bước: đọc, so sánh, đọc, trừ, ghi. Viết các bước của hai thread thành hai cột và tìm một thứ tự cho kết quả sai. Đó là [[race condition]].',
        '',
        'Rồi quyết định những bước nào phải đi cùng nhau, và một [[mutex|lock]] trong bộ nhớ của một process bảo vệ được ai.',
      ),
    },
  },
  '2027-01-24': {
    code: {
      'unique-letters': {
        title: 'Maximum Length of a Concatenated String with Unique Characters',
        prompt: 'Chọn một số từ trong `words` và nối chúng thành một chuỗi. Không chữ cái nào được xuất hiện hai lần trong đó. Trả về độ dài lớn nhất đạt được, hoặc 0 nếu không dùng được từ nào. Có nhiều nhất 16 từ. Nói cây lựa chọn lớn tới đâu trước khi code.',
        hint: 'Đây là khuôn mẫu subsets: mỗi từ được lấy hoặc không. Một từ chỉ được thêm khi nó không có chữ nào chung với các chữ đã dùng. Còn một từ như `"aa"` thì sao?',
      },
    },
    explain: {
      vans: {
        question: 'Công cụ của bạn xếp kiện hàng vào 5 xe bằng cách thử mọi cách. Với 8 kiện nó trả lời ngay, với 14 kiện thì không bao giờ xong. Vì sao, làm sao cho nhanh hơn, và với 200 kiện thì làm gì?',
        points: [
          'Mỗi kiện có 5 lựa chọn: 5⁸ khoảng 390.000 cách, 5¹⁴ khoảng 6 tỷ',
          'Pruning: dừng ngay khi một xe vượt giới hạn, và xếp kiện lớn nhất trước để chuyện đó xảy ra sớm',
          'Không thử hai xe đang ở cùng trạng thái, ví dụ hai xe rỗng',
          'Nhớ lời giải tốt nhất tới giờ và bỏ các nhánh không thể tốt hơn nó',
          'Với 200 kiện, pruning là chưa đủ: dùng một luật tốt như “kiện lớn nhất trước, vào xe đầu tiên còn chỗ” và chấp nhận kết quả không hoàn hảo',
        ],
        answer: 'Mỗi kiện có thể vào một trong 5 xe, nên mỗi kiện mới làm cây lớn gấp năm lần. Với 8 kiện có 5 mũ 8, khoảng 390.000 cách, chẳng là gì với máy tính. Với 14 kiện là khoảng 6 tỷ. Code không hỏng, chỉ là cây đã bùng nổ. Tôi vẫn dùng backtracking nhưng cắt bớt nhánh. Thứ nhất, tôi dừng ngay khi một xe vượt giới hạn trọng lượng, và sắp các kiện từ lớn tới nhỏ, để lựa chọn sai lộ ra ở gần gốc cây, nơi mỗi lần cắt tiết kiệm được nhiều nhất. Thứ hai, các xe rỗng đều như nhau nên tôi chỉ thử một xe; hai xe có cùng chỗ trống cũng vậy. Thứ ba, tôi nhớ lời giải tốt nhất tới giờ và bỏ một nhánh khi nó không thể tốt hơn. Với 14 kiện như vậy thường là đủ. Với 200 kiện thì không, vì trong trường hợp tệ nhất nó vẫn tăng theo hàm mũ. Khi đó tôi hỏi xem đáp án có bắt buộc phải hoàn hảo không. Thường là không, nên tôi dùng một luật đơn giản: lấy các kiện từ lớn tới nhỏ và đặt mỗi kiện vào xe đầu tiên còn chỗ. Cách này chạy trong vài mili giây và thường cho kết quả tốt. Nếu công ty cần kết quả tốt hơn, tôi sẽ thử một thư viện tối ưu hóa có sẵn trước khi tự viết.',
      },
      'frozen-transfer': {
        question: 'Một dịch vụ ngân hàng chuyển tiền giữa các tài khoản. Để an toàn, mỗi lần chuyển sẽ lock tài khoản người gửi, rồi tới tài khoản người nhận. Mỗi tuần một lần, dịch vụ bị treo: không có lỗi nào, và CPU rảnh. Chuyện gì đang xảy ra, bạn chứng minh thế nào, và sửa ra sao?',
        points: [
          'Deadlock: lệnh A → B giữ A và chờ B, trong khi lệnh B → A giữ B và chờ A',
          'CPU rảnh vì mọi thread chỉ đang chờ; ngày càng nhiều request bị kẹt phía sau',
          'Chứng minh: xem mỗi thread đang chờ gì (thread dump, hoặc log về lock và deadlock của database)',
          'Sửa: luôn lấy lock theo cùng một thứ tự, ví dụ tài khoản có id nhỏ hơn trước, nên không thể tạo thành vòng',
          'An toàn thêm: đặt timeout khi chờ, rồi nhả hết và thử lại; giữ phần có lock thật ngắn',
        ],
        answer: 'Nghe giống một deadlock. Hãy tưởng tượng cùng một lúc An gửi tiền cho Bình và Bình gửi tiền cho An. Lệnh thứ nhất lock tài khoản của An và chờ tài khoản của Bình. Lệnh thứ hai đã lock tài khoản của Bình và chờ tài khoản của An. Mỗi bên giữ thứ bên kia cần và không bên nào nhường, nên chúng chờ mãi. Điều đó giải thích vì sao CPU rảnh và không có lỗi: chờ không phải là lỗi và không tốn gì. Mọi request sau đó cần một trong hai tài khoản này cũng bị kẹt, cho tới khi hết thread. Nó chỉ xảy ra mỗi tuần một lần vì hai lệnh phải đan vào nhau đúng thời điểm xấu nhất. Để chứng minh, tôi lấy một thread dump trong lúc dịch vụ bị treo: nó cho thấy hai thread, mỗi thread chờ một lock mà thread kia đang giữ. Nếu đó là row lock của database thì log của database sẽ cho thấy. Cách sửa là một thứ tự cố định: tôi luôn lock tài khoản có id nhỏ hơn trước, bất kể ai gửi. Khi đó lệnh thứ hai chờ ngay ở lock đầu tiên mà chưa giữ gì, và không thể tạo thành vòng. Để thêm một lớp an toàn, tôi dùng timeout: nếu sau vài giây chưa có lock, tôi nhả hết và thử lại sau một khoảng nghỉ ngắn ngẫu nhiên.',
      },
    },
    primers: {
      'unique-letters': md(
        'Mỗi từ là một quyết định: lấy hoặc bỏ. Khi thử một từ, bạn cần biết ngay nó có chữ nào trùng với các chữ đã dùng không. Set trả lời câu đó bằng `&`:',
        '',
        py(
          'used = set("dog")',
          'print(used & set("cat"), used & set("go") == {"g", "o"})   # set() True',
        ),
        '',
        'Nhớ bước thứ ba của [[backtracking]]: sau khi thử xong một từ, `used` phải trở lại như thế nào?',
      ),
      vans: md(
        'Đếm trước khi sửa: một kiện có bao nhiêu lựa chọn, và con số đó nhân lên thế nào khi có thêm kiện?',
        '',
        'Rồi tìm chỗ cắt ([[pruning]]). Nhánh nào chắc chắn hỏng? Hai nhánh nào giống hệt nhau? Thứ tự nào làm lỗi lộ ra sớm nhất?',
        '',
        'Với 200 kiện, hỏi một câu khác: có cần đáp án **tốt nhất**, hay một đáp án **đủ tốt** là được?',
      ),
      'frozen-transfer': md(
        'Hai người gặp nhau ở một cửa hẹp, mỗi người giữ một nửa chìa khóa và chờ người kia đưa nửa còn lại. Không ai làm gì sai, nhưng không ai đi tiếp được: đó là [[deadlock]].',
        '',
        'Viết hai lệnh chuyển tiền ngược chiều nhau thành hai cột, và cho chúng chạy xen kẽ từng dòng. Ai giữ gì, ai chờ gì?',
        '',
        'Để sửa, tìm một luật mà nếu **mọi** thread đều theo thì vòng chờ không thể xuất hiện.',
      ),
    },
  },
}
