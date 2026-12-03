import type { CodeReadingVi } from '../types'

export const DP_2D_VI: Record<string, CodeReadingVi> = {
  'unique-paths': {
    problem: 'Một robot đứng ở ô trên trái của lưới `m × n` và phải tới ô dưới phải. Nó chỉ đi được sang phải hoặc xuống dưới. Đếm số đường đi khác nhau.',
    idea: 'Số đường tới một ô = số đường tới ô phía trên + số đường tới ô bên trái. Hàng trên cùng và cột bên trái mỗi ô có đúng 1 đường. Điền lưới từng hàng; chỉ cần giữ một hàng, vì “phía trên” là giá trị cũ ở cùng ô đó.',
    notes: [
      '`row[c] += row[c - 1]`: trước khi cập nhật, `row[c]` vẫn giữ giá trị của hàng trên; `row[c - 1]` đã được cập nhật, nên nó là ô bên trái. Một dòng làm “trên + trái”.',
      'Python `for _ in range(1, m)` chạy `m - 1` lần mà không đặt tên biến đếm; các ngôn ngữ kia đặt tên nó là `r` dù không dùng.',
      'Còn có công thức toán: chọn `m - 1` bước nào trong `m + n - 2` bước là đi xuống, `C(m + n - 2, m - 1)`. Python có sẵn `math.comb`.',
    ],
  },
  'longest-common-subsequence': {
    problem: 'Trả về độ dài của dãy con dài nhất mà hai chuỗi `text1` và `text2` cùng có. Một dãy con giữ thứ tự chữ nhưng có thể bỏ qua chữ.',
    why: '"ace".',
    idea: 'Một bảng `lcs[i][j]` = đáp án cho `i` chữ đầu của `text1` và `j` chữ đầu của `text2`. Nếu hai chữ cuối khớp, `lcs[i][j] = lcs[i - 1][j - 1] + 1`. Nếu không, bỏ chữ cuối của chuỗi này hoặc chuỗi kia và giữ kết quả tốt hơn: `max(lcs[i - 1][j], lcs[i][j - 1])`. Hàng 0 và cột 0 (chuỗi rỗng) toàn `0`.',
    notes: [
      'Bảng 2 chiều toàn số 0: Java `new int[m + 1][n + 1]` (mặc định là 0), PHP `array_fill` trong `array_fill` (các hàng được copy, nên an toàn), Python một comprehension, JS `Array.from` với một hàm. Python `[[0] * (n + 1)] * (m + 1)` và JS `new Array(m + 1).fill(row)` sẽ dùng chung một object hàng.',
      'Bảng lớn hơn mỗi chuỗi một ô để index `0` nghĩa là “prefix rỗng”. Vì vậy các chữ được đọc ở `i - 1` và `j - 1`.',
      'Dạng “hai chuỗi, bảng các prefix” này được dùng lại ở Edit Distance, Distinct Subsequences, Interleaving String và Regular Expression Matching.',
    ],
  },
  'best-time-to-buy-and-sell-stock-with-cooldown': {
    problem: '`prices[i]` là giá một cổ phiếu ở ngày `i`. Bạn được mua và bán nhiều lần, nhưng giữ tối đa một cổ phiếu, và sau khi bán phải nghỉ một ngày rồi mới được mua lại. Trả về lợi nhuận lớn nhất.',
    why: 'Mua ở 1, bán ở 3, nghỉ, mua ở 0, bán ở 2.',
    idea: 'Mỗi ngày bạn ở một trong ba trạng thái. `hold`: bạn đang giữ một cổ phiếu. `sold`: bạn vừa bán hôm nay (nên ngày mai phải nghỉ). `rest`: bạn không giữ gì và được mua. Từ trạng thái hôm qua: `hold = max(hold, rest - price)`, `sold = hold + price`, `rest = max(rest, sold)`. Cuối cùng bạn không nên còn giữ cổ phiếu: đáp án là `max(sold, rest)`.',
    notes: [
      'Cả ba giá trị mới đều đến từ giá trị hôm qua. Python, JS và PHP tính xong cả vế phải trước rồi mới gán. Java cần ba biến tạm.',
      'Thời gian nghỉ nằm ở `hold = max(hold, rest - price)`: bạn chỉ mua được từ `rest`, không bao giờ trực tiếp từ `sold`.',
      'Một “state machine” nhỏ như thế này là cách giải phần lớn các bài cổ phiếu: đặt tên các trạng thái, rồi viết một dòng cho mỗi trạng thái.',
    ],
  },
  'coin-change-ii': {
    problem: 'Bạn nhận các mệnh giá xu `coins` (mỗi loại không giới hạn số lượng) và một `amount`. Trả về có bao nhiêu tổ hợp xu khác nhau tạo ra số tiền đó. Thứ tự không quan trọng: 1+2 và 2+1 là cùng một tổ hợp.',
    why: '5, 2+2+1, 2+1+1+1, 1+1+1+1+1.',
    idea: '`ways[a]` = số tổ hợp tạo ra số tiền `a`, với `ways[0] = 1`. Thêm từng loại xu một: với mỗi đồng `c`, mọi số tiền `a >= c` có thêm `ways[a - c]` tổ hợp mới kết thúc bằng `c`. Đặt vòng lặp xu ở ngoài là điều ngăn 1+2 và 2+1 bị đếm hai lần.',
    notes: [
      'Đổi chỗ hai vòng lặp (số tiền ở ngoài, xu ở trong) thì bạn đếm theo thứ tự: 1+2 và 2+1 thành hai cách. Đó là một bài khác (Combination Sum IV).',
      'Ở đây vòng lặp trong đi lên, nên cùng một đồng xu được dùng lại; Partition Equal Subset Sum đi xuống để mỗi số chỉ dùng một lần.',
      'Python `range(c, amount + 1)` bắt đầu thẳng từ `c`, bỏ được kiểm tra `if c <= a` mà Coin Change cần.',
    ],
  },
  'target-sum': {
    problem: 'Bạn nhận các số `nums` và một `target`. Đặt `+` hoặc `-` trước mỗi số. Đếm có bao nhiêu cách chọn dấu làm biểu thức bằng `target`.',
    why: 'Đúng một số mang dấu trừ, và có 5 cách chọn số đó.',
    idea: 'Giữ một map “tổng tới giờ → số cách đạt được nó”, bắt đầu với `{0: 1}`. Với mỗi số `x`, mọi tổng `s` có `count` cách chuyển sang `s + x` và `s - x`, cả hai đều được cộng thêm `count` cách. Sau số cuối cùng, tra `target`.',
    notes: [
      '“Cộng vào bộ đếm, bắt đầu từ 0”: Python `defaultdict(int)` rồi `+=`, JS `(map.get(k) ?? 0) + count`, PHP `($arr[$k] ?? 0) + $count`, Java `merge(k, count, Integer::sum)`.',
      'Lặp qua key và value cùng lúc: Python `.items()`, JS `for (const [s, count] of map)`, PHP `foreach ($counts as $s => $count)`, Java `entrySet()` với `getKey()` / `getValue()`.',
      'Array PHP nhận key là int âm như `-3` không vấn đề gì, nên một array thường dùng được làm map.',
      'Dùng map thay vì array vì tổng có thể âm. Với array bạn sẽ phải dịch mọi index đi một khoảng bằng tổng.',
    ],
  },
  'interleaving-string': {
    problem: 'Trả về `true` nếu `s3` có thể tạo bằng cách đan xen `s1` và `s2`: lấy mọi chữ của cả hai chuỗi, giữ thứ tự chữ riêng của mỗi chuỗi, và trộn chúng lại.',
    idea: '`can[i][j]` = `i` chữ đầu của `s1` và `j` chữ đầu của `s2` tạo được `i + j` chữ đầu của `s3`. Bạn tới đó hoặc bằng cách lấy chữ thứ `i` của `s1` cuối cùng (cần `can[i - 1][j]` và chữ khớp) hoặc chữ thứ `j` của `s2` cuối cùng (cần `can[i][j - 1]`). Nếu độ dài cộng lại không khớp, đáp án là `false` ngay.',
    notes: [
      'Các vòng lặp bắt đầu từ `0`, không phải `1`: hàng 0 và cột 0 (chỉ dùng một trong hai chuỗi) cũng phải được điền. Các kiểm tra `i > 0` / `j > 0` bảo vệ index `- 1`.',
      'Không có kiểm tra độ dài, một `s3` quá dài vẫn có thể kết thúc với `can[m][n] = true`, và `s3[i + j - 1]` có thể đọc quá cuối một `s3` quá ngắn.',
      'Hai khối `if` riêng, không phải `if / else`: cách tới nào cũng đủ, và cả hai đều được kiểm tra.',
    ],
  },
  'longest-increasing-path-in-a-matrix': {
    problem: 'Bạn nhận một lưới số nguyên. Từ một ô bạn đi được lên, xuống, trái hoặc phải sang ô có giá trị lớn hơn hẳn. Trả về độ dài của đường đi như vậy dài nhất (tính theo số ô).',
    why: '1 → 2 → 6 → 9.',
    idea: 'DFS có ghi nhớ. `longest(r, c)` = 1 + `longest` tốt nhất của các ô kề lớn hơn. Vì giá trị tăng ngặt dọc theo đường đi nên không có vòng, và đáp án của mỗi ô không bao giờ đổi: lưu nó trong `memo` và dùng lại. Thử mọi ô làm điểm bắt đầu.',
    notes: [
      '`0` trong `memo` nghĩa là “chưa tính”, an toàn vì mọi đáp án thật đều ít nhất là 1.',
      'Không cần set `visited`: một đường đi không bao giờ quay lại một ô, vì giá trị phải tăng mãi.',
      'Python có thể thay `memo` bằng `@functools.cache` trên `longest`; lưới viết rõ ra giữ cả bốn ngôn ngữ giống nhau.',
      'Python `max(longest(r, c) for r in ... for c in ...)` lặp qua mọi ô trong một biểu thức; các ngôn ngữ kia viết hai vòng lặp.',
    ],
  },
  'distinct-subsequences': {
    problem: 'Đếm có bao nhiêu cách khác nhau mà chuỗi `t` xuất hiện như một dãy con của chuỗi `s` (giữ thứ tự, bỏ qua chữ bất kỳ). Các cách được tính là khác nhau khi chúng dùng các vị trí khác nhau của `s`.',
    why: 'Dùng hai trong ba chữ b nào cũng được.',
    idea: '`ways[i][j]` = số cách tạo `j` chữ đầu của `t` từ `i` chữ đầu của `s`. Tạo `t` rỗng có 1 cách. Với chữ thứ `i` của `s` bạn luôn bỏ qua được (`ways[i - 1][j]`), và nếu nó bằng chữ thứ `j` của `t` bạn còn dùng được nó (`ways[i - 1][j - 1]`).',
    notes: [
      'Số đếm tăng nhanh. Int của Python không bao giờ overflow và int của PHP là 64-bit. `int` của Java có thể bị quay vòng ở các ô giữa, nhưng đáp án cuối vẫn đúng khi nó vừa một `int`: chỉ có phép cộng thì quay vòng cũng như tính modulo 2³², và đáp án thật nhỏ hơn 2³¹.',
      'Cột 0 toàn `1` (một cách tạo chuỗi rỗng: bỏ qua hết), còn hàng 0 từ cột 1 trở đi là `0` (một `s` rỗng không tạo được `t` khác rỗng).',
      'So với Longest Common Subsequence: cùng bảng, nhưng ở đây ta cộng số đếm thay vì lấy max.',
    ],
  },
  'edit-distance': {
    problem: 'Trả về số thao tác ít nhất để biến `word1` thành `word2`. Một thao tác là chèn một chữ, xóa một chữ, hoặc thay một chữ.',
    why: 'horse → rorse (thay h) → rose (xóa r) → ros (xóa e).',
    idea: '`dist[i][j]` = số thao tác để biến `i` chữ đầu của `word1` thành `j` chữ đầu của `word2`. Biến một prefix thành chuỗi rỗng tốn đúng độ dài của nó (hàng 0 và cột 0). Nếu hai chữ cuối khớp, không cần thao tác: `dist[i - 1][j - 1]`. Ngược lại lấy 1 + cách rẻ nhất trong xóa (`dist[i - 1][j]`), chèn (`dist[i][j - 1]`) và thay (`dist[i - 1][j - 1]`).',
    notes: [
      'Nhỏ nhất trong ba số: Python và PHP `min(a, b, c)`, JS `Math.min(a, b, c)`. `Math.min` của Java nhận hai giá trị, nên nó được lồng nhau.',
      'Đây là khoảng cách Levenshtein, dùng trong trình kiểm tra chính tả (“có phải bạn muốn tìm ...?”) và trong các công cụ diff.',
      'Mỗi ô chỉ cần hàng trên và hàng hiện tại, nên bộ nhớ có thể giảm xuống O(n) với hai hàng, một câu hỏi tiếp theo hay gặp.',
    ],
  },
  'burst-balloons': {
    problem: 'Các quả bóng xếp thành hàng có số `nums`. Làm nổ quả `i` được `left × nums[i] × right` xu, trong đó `left` và `right` là hai quả bên cạnh hiện tại (thiếu hàng xóm thì tính là `1`). Sau khi nổ, hai quả bên cạnh nó trở thành kề nhau. Trả về số xu nhiều nhất thu được khi làm nổ hết bóng.',
    why: 'Nổ 1, 5, 3, 8: 3×1×5 + 3×5×8 + 1×3×8 + 1×8×1 = 167.',
    idea: 'Nghĩ về quả bóng nổ cuối cùng thay vì quả đầu tiên. Thêm `1` vào hai đầu. `best[left][right]` = số xu nhiều nhất khi làm nổ mọi quả nằm hẳn giữa `left` và `right`. Nếu `k` là quả nổ cuối cùng ở đó, hai quả bên cạnh nó lúc ấy chính là `left` và `right`, nên nó được `vals[left] × vals[k] × vals[right]`, cộng `best[left][k]` và `best[k][right]`, hai phần độc lập với nhau. Điền bảng từ khoảng ngắn tới khoảng dài.',
    notes: [
      'Thêm phần tử vào hai đầu: Python `[1] + nums + [1]`, JS `[1, ...nums, 1]`, PHP `[1, ...$nums, 1]` (spread chạy từ PHP 7.4+). Array Java có kích thước cố định, nên nó copy sang một array mới, lớn hơn.',
      'Điền theo `gap` (khoảng cách giữa `left` và `right`) đảm bảo `best[left][k]` và `best[k][right]`, vốn có gap nhỏ hơn, đã sẵn sàng trước khi được dùng.',
      '“Chọn hành động cuối, không phải đầu” là mẹo: chọn quả nổ đầu tiên sẽ làm đổi hàng xóm của mọi quả khác.',
    ],
  },
  'regular-expression-matching': {
    problem: 'Trả về `true` nếu pattern `p` khớp với toàn bộ chuỗi `s`. Trong pattern, `.` khớp với một chữ bất kỳ và `*` nghĩa là “không hoặc nhiều lần phần tử ngay trước nó”.',
    why: '`c*` không khớp gì, `a*` khớp "aa", `b` khớp "b".',
    idea: '`match[i][j]` = `s` từ index `i` khớp với `p` từ index `j`. Điền từ cuối ngược lên. `first` = còn một chữ và `p[j]` bằng nó hoặc là `.`. Nếu phần tử pattern tiếp theo là `*`, hoặc bỏ qua hẳn `x*` (`match[i][j + 2]`), hoặc dùng nó cho một chữ và ở lại cùng phần tử pattern (`first and match[i + 1][j]`). Ngược lại cả hai cùng tiến một bước: `first and match[i + 1][j + 1]`.',
    notes: [
      '`i < m` đứng đầu trong `first`, nên `s[i]` không bao giờ bị đọc quá cuối. `and` / `&&` ngắt sớm làm điều đó an toàn ở cả bốn ngôn ngữ.',
      'Python `p[j] in (s[i], ".")` hỏi “có phải một trong hai cái này không?”; các ngôn ngữ kia viết hai phép so sánh với `||`.',
      '`i` bắt đầu từ `m` (phần còn lại của `s` rỗng) vì một pattern như `a*` vẫn có thể không khớp gì.',
      'Trong Python và JS, `a and b` / `a && b` trả về một trong hai giá trị, không phải lúc nào cũng là boolean. Ở đây mọi giá trị đã là `True` / `False`, nên bảng vẫn toàn boolean; `&&` của PHP và Java luôn cho boolean.',
    ],
  },
}
