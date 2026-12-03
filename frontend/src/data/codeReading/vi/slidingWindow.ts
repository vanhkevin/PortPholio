import type { CodeReadingVi } from '../types'

export const SLIDING_WINDOW_VI: Record<string, CodeReadingVi> = {
  'best-time-to-buy-and-sell-stock': {
    problem: 'Bạn nhận một list `prices` mà `prices[i]` là giá một cổ phiếu vào ngày `i`. Mua vào một ngày và bán vào một ngày sau đó. Trả về lợi nhuận lớn nhất bạn có thể kiếm, hoặc `0` nếu không giao dịch nào có lãi.',
    why: 'Mua ở `1` (ngày 1) và bán ở `6` (ngày 4).',
    idea: 'Đi qua các ngày một lần. Giữ giá thấp nhất từng thấy; đó là ngày tốt nhất để đã mua. Mỗi ngày, bán hôm nay sẽ được `price - lowest`. Giữ lại cái tốt nhất trong số đó.',
    notes: [
      'Bốn phiên bản giống nhau từng dòng. Một bài tốt để đọc đầu tiên và chỉ thấy cú pháp thay đổi.',
      'JS `for (const price of prices)` cho các giá trị. Đừng nhầm với `for (const i in prices)`, cái cho các index dưới dạng chuỗi.',
      'PHP `foreach ($prices as $price)` đặt tập hợp trước; Python, JS và Java đặt tên phần tử trước.',
    ],
  },
  'longest-substring-without-repeating-characters': {
    problem: 'Bạn nhận một chuỗi `s`. Trả về độ dài của substring dài nhất (một đoạn các ký tự liền nhau) mà không ký tự nào xuất hiện hai lần.',
    why: '`abc` là đoạn dài nhất không có chữ lặp.',
    idea: 'Giữ một cửa sổ `s[left..right]` không có lặp và một set các ký tự bên trong nó. Đẩy `right` lên từng bước một. Nếu ký tự mới đã có trong set, thu hẹp từ bên trái cho tới khi nó biến mất. Sau mỗi bước cửa sổ hợp lệ, nên so độ dài của nó với kết quả tốt nhất.',
    notes: [
      'Xóa khỏi set: `remove` (Python, Java), `delete` (JS), `unset($inWindow[$key])` (PHP, một câu lệnh của ngôn ngữ, không phải method).',
      'Một ký tự của chuỗi: `s[i]` dùng được trong Python, JS và PHP. Chuỗi Java không phải array, nên là `s.charAt(i)`.',
      'Độ dài cửa sổ là `right - left + 1` trong mọi ngôn ngữ: tính cả hai đầu.',
    ],
  },
  'longest-repeating-character-replacement': {
    problem: 'Bạn nhận một chuỗi `s` gồm chữ in hoa và một số `k`. Bạn được đổi tối đa `k` ký tự thành bất kỳ chữ nào khác. Trả về độ dài của substring dài nhất có thể tạo thành từ một chữ lặp lại.',
    why: 'Đổi chữ `B` trong `AABA` để được `AAAA`, dài 4.',
    idea: 'Một cửa sổ có thể thành một chữ nếu `độ dài cửa sổ - số lần xuất hiện của chữ phổ biến nhất <= k`: các chữ khác đó là những chữ bạn đổi. Mở rộng cửa sổ sang phải; khi nó cần hơn `k` lần đổi, thu hẹp nó từ bên trái. Theo dõi các số đếm trong một hash map.',
    notes: [
      'Giá trị lớn nhất trong map: `max(count.values())` (Python), `Math.max(...count.values())` (JS, `...` rải các giá trị thành đối số), `max($count)` (PHP, dùng được trên cả array) và `Collections.max(count.values())` (Java).',
      'PHP `$count[$key]--` sửa giá trị bên trong array trực tiếp. Map của JS và Java không có lối tắt đó, nên chúng `set` / `put` giá trị mới.',
      'Java lưu ký tự hiện tại vào một biến cục bộ `char ch` để khỏi lặp `s.charAt(right)` ba lần. Python, JS và PHP đánh index chuỗi trực tiếp bằng `s[right]`.',
    ],
  },
  'permutation-in-string': {
    problem: 'Bạn nhận hai chuỗi chữ thường `s1` và `s2`. Trả về `true` nếu có substring nào của `s2` là một cách sắp xếp lại của `s1` (cùng các chữ, cùng số lần, thứ tự bất kỳ).',
    why: '`s2` chứa `ba`, một cách sắp xếp lại của `ab`.',
    idea: 'Mọi kết quả khớp có đúng `len(s1)` ký tự, nên trượt một cửa sổ kích thước cố định đó trên `s2`. Giữ số đếm chữ cái của `s1` (`need`) và của cửa sổ (`have`) trong các array 26 phần tử. Mỗi bước thêm chữ mới bên phải và bỏ chữ vừa rơi ra bên trái. Nếu hai array bằng nhau, bạn đã tìm thấy một kết quả.',
    notes: [
      'Chữ cái thành index 0–25: Python và PHP dùng `ord(ch) - ord("a")`, JS dùng `ch.charCodeAt(0) - \'a\'.charCodeAt(0)`. Java làm trực tiếp bằng `ch - \'a\'`, vì bên dưới một `char` là một con số.',
      'So hai array theo nội dung: Python `have == need` và PHP `$have === $need` so từng phần tử. Trong JS và Java, `==` chỉ hỏi “có phải cùng một object không?”, nên JS dùng `every(...)` và Java dùng `Arrays.equals(have, need)`.',
      'Java `need[ch - \'a\']++` chạy được vì `ch - \'a\'` là một `int`. Trong JS, `\'c\' - \'a\'` sẽ là `NaN`.',
    ],
  },
  'minimum-window-substring': {
    problem: 'Bạn nhận hai chuỗi `s` và `t`. Trả về substring ngắn nhất của `s` chứa mọi ký tự của `t`, kể cả các ký tự lặp. Nếu không có, trả về `""`.',
    why: '`BANC` có một `A`, một `B` và một `C`, và không cửa sổ nào ngắn hơn làm được.',
    idea: 'Đếm những gì `t` cần. Mở rộng cửa sổ sang phải và đếm những gì nó có. `formed` là số ký tự khác nhau đã có đủ bản sao. Khi `formed` bằng số ký tự khác nhau trong `t`, cửa sổ hợp lệ: ghi lại nó, rồi thu hẹp từ bên trái để tìm cửa sổ ngắn hơn, cho tới khi nó không còn hợp lệ.',
    notes: [
      'Bẫy trong Java: `have.get(ch) == need.get(ch)` so hai object `Integer`, chỉ đáng tin với số nhỏ (-128 tới 127). Hãy dùng `.equals(...)`. `<` thì an toàn, vì nó đổi cả hai về `int` thường trước.',
      'Số key trong map: `len(need)`, `need.size` (property trong JS), `count($need)` và `need.size()` (method trong Java).',
      'Cùng một phép cắt chuỗi với bốn cách viết: `s[start : start + length]`, `s.slice(start, start + length)`, `substr($s, $start, $length)` và `s.substring(start, start + length)`. Chỉ PHP nhận độ dài làm đối số cuối.',
      'Dùng `len(s) + 1` làm “chưa có đáp án” tránh được các giá trị đặc biệt như `float("inf")` của Python hay `Infinity` của JS, và hoạt động giống nhau ở cả bốn ngôn ngữ.',
    ],
  },
  'sliding-window-maximum': {
    problem: 'Bạn nhận một list `nums` và kích thước cửa sổ `k`. Trượt một cửa sổ `k` số từ đầu trái sang đầu phải, mỗi lần một bước. Trả về số lớn nhất trong cửa sổ ở mỗi vị trí.',
    why: 'Cửa sổ đầu `[1, 3, -1]` có max `3`, cửa sổ tiếp `[3, -1, -3]` có max `3`, và cứ thế.',
    idea: 'Giữ một hàng đợi hai đầu chứa các index có giá trị đi từ lớn tới nhỏ. Trước khi thêm index `i`, bỏ ở cuối mọi index có giá trị nhỏ hơn: chúng không bao giờ là lớn nhất được nữa. Bỏ phần tử đầu nếu nó đã rời cửa sổ. Khi đó phần tử đầu luôn là index của giá trị lớn nhất hiện tại.',
    notes: [
      'Hàng đợi hai đầu: Python `collections.deque`, PHP `SplDoublyLinkedList`, Java `ArrayDeque`. JS không có sẵn, nên dùng một array bình thường; `shift()` dời mọi phần tử, đọc thì ổn nhưng chậm với input khổng lồ.',
      'Tên gọi khác nhau nhiều. Cuối: `queue[-1]` / `pop()` (Python), `queue[queue.length - 1]` / `pop()` (JS), `top()` / `pop()` (PHP), `peekLast()` / `pollLast()` (Java). Đầu: `queue[0]` / `popleft()`, `queue[0]` / `shift()`, `bottom()` / `shift()`, `peekFirst()` / `pollFirst()`.',
      '“Nó rỗng không?”: Python coi deque rỗng là false (`while queue`). JS kiểm tra `queue.length > 0`, PHP và Java gọi `isEmpty()`.',
      'Python `queue[-1]` nghĩa là “phần tử cuối”. Trong JS, `queue[-1]` chỉ là `undefined`; JS mới hơn có `queue.at(-1)` cho cùng ý tưởng.',
    ],
  },
}
