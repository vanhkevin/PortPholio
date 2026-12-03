import type { CodeReadingVi } from '../types'

export const DP_1D_VI: Record<string, CodeReadingVi> = {
  'climbing-stairs': {
    problem: 'Một cầu thang có `n` bậc. Mỗi lần bạn leo 1 hoặc 2 bậc. Có bao nhiêu cách khác nhau để lên tới đỉnh?',
    why: '1+1+1, 1+2 và 2+1.',
    idea: 'Bước cuối lên bậc `i` đến từ bậc `i - 1` hoặc bậc `i - 2`, nên `ways(i) = ways(i - 1) + ways(i - 2)`: dãy Fibonacci. Chỉ cần hai giá trị cuối, nên giữ hai biến và trượt chúng lên.',
    notes: [
      'Cập nhật hai biến cùng lúc: Python `prev, curr = curr, prev + curr`, JS `[prev, curr] = [curr, prev + curr]`, PHP `[$prev, $curr] = [$curr, $prev + $curr]`. Vế phải được tính xong trước. Java không có cú pháp này, nên nó dùng một biến tạm `next`.',
      'Đây là toàn bộ pattern DP thu nhỏ: một luật xây mỗi đáp án từ các đáp án nhỏ hơn, rồi chỉ giữ những gì luật đó cần.',
      'Đệ quy thường `ways(n - 1) + ways(n - 2)` mà không lưu kết quả sẽ lặp lại cùng một việc và tốn O(2ⁿ).',
    ],
  },
  'min-cost-climbing-stairs': {
    problem: 'Bạn nhận `cost`, trong đó `cost[i]` là giá để bước lên bậc `i`. Trả tiền xong, bạn leo 1 hoặc 2 bậc. Bạn có thể bắt đầu ở bậc `0` hoặc bậc `1`. Trả về giá rẻ nhất để lên tới đỉnh, tức ngay sau bậc cuối cùng.',
    why: 'Bắt đầu ở bậc 1, trả 15, leo 2 bậc lên đỉnh.',
    idea: 'Gọi `best(i)` là giá rẻ nhất để đứng ở vị trí `i`. Đứng ở `0` hoặc `1` là miễn phí. Để đứng ở `i` bạn đến từ `i - 1` (trả giá của nó) hoặc từ `i - 2` (trả giá của nó): lấy cách rẻ hơn. Đỉnh là vị trí `n`. Hai biến là đủ.',
    notes: [
      'Python `range(2, len(cost) + 1)` dừng trước giá trị cuối, nên cần `+ 1` để tính cả `len(cost)`. Các vòng lặp kia viết thẳng `<=`.',
      'Số nhỏ hơn trong hai số: Python và PHP `min`, JS và Java `Math.min`.',
      'PHP `count($cost)` trong điều kiện vòng lặp chạy mỗi vòng; với array điều đó ổn (PHP lưu sẵn kích thước), nhưng một số người lưu nó vào biến trước.',
    ],
  },
  'house-robber': {
    problem: 'Các ngôi nhà nằm thành một hàng và `nums[i]` là số tiền trong nhà `i`. Bạn không được cướp hai nhà cạnh nhau. Trả về số tiền nhiều nhất bạn cướp được.',
    why: 'Cướp nhà 0, 2 và 4: 2 + 9 + 1.',
    idea: 'Ở mỗi nhà bạn chọn: bỏ qua (giữ kết quả tốt nhất tới giờ), hoặc cướp (tiền của nó cộng kết quả tốt nhất tới hai nhà trước). `best(i) = max(best(i - 1), best(i - 2) + nums[i])`. Lại một lần nữa, hai biến là đủ.',
    notes: [
      '`prev` = tốt nhất tới hai nhà trước, `curr` = tốt nhất tới nhà ngay trước. Đặt tên rõ ràng cho hai ô này là phần lớn công việc trong các bài kiểu này.',
      'Lặp qua giá trị không cần index: Python `for money in nums`, JS `for (const money of nums)`, PHP `foreach ($nums as $money)`, Java `for (int money : nums)`.',
      'JS có hai vòng lặp trông giống nhau: `for...of` cho các giá trị, `for...in` cho các index dạng chuỗi. Dùng `of` cho array.',
    ],
  },
  'house-robber-ii': {
    problem: 'Giống House Robber, nhưng các ngôi nhà xếp thành vòng tròn: nhà đầu và nhà cuối là hàng xóm. Trả về số tiền nhiều nhất bạn cướp được mà không cướp hai nhà cạnh nhau.',
    why: 'Nhà 0 và 2 là hàng xóm, nên tốt nhất là chỉ cướp nhà 1.',
    idea: 'Nhà đầu và nhà cuối không bao giờ bị cướp cùng lúc. Nên giải House Robber trên đường thẳng hai lần: một lần bỏ nhà cuối, một lần bỏ nhà đầu, và lấy kết quả lớn hơn. Chỉ có một nhà là trường hợp đặc biệt.',
    notes: [
      '“Tất cả trừ phần tử đầu” và “tất cả trừ phần tử cuối”: Python `nums[1:]` và `nums[:-1]`, JS `slice(1)` và `slice(0, -1)`, PHP `array_slice($nums, 1)` và `array_slice($nums, 0, -1)`. Điểm cuối âm được đếm từ phía sau ở cả ba. Java không có index âm: `Arrays.copyOfRange(nums, from, to)` không tính `to`.',
      'Mỗi lần cắt là một bản copy mới (tốn thêm O(n) bộ nhớ). Truyền index đầu và cuối thay vào đó sẽ tránh được copy, đổi lại code rối hơn một chút.',
      'Dùng lại hàm House Robber làm helper là toàn bộ mẹo: biến bài mới thành bài cũ.',
    ],
  },
  'longest-palindromic-substring': {
    problem: 'Trả về chuỗi con dài nhất của `s` mà đọc xuôi hay ngược đều giống nhau. Nếu có nhiều chuỗi cùng độ dài, chuỗi nào cũng được.',
    why: '"aba" cũng đúng.',
    idea: 'Mọi palindrome đều có một tâm: một chữ cái (độ dài lẻ) hoặc khe giữa hai chữ cái (độ dài chẵn). Với mỗi tâm trong `2n - 1` tâm này, mở rộng ra hai bên khi hai đầu còn khớp, và nhớ palindrome dài nhất tìm được.',
    notes: [
      'Lấy một mảnh của chuỗi: Python `s[start:start + length]`, JS `slice(start, end)`, Java `substring(start, end)` đều nhận index cuối. PHP `substr($s, $start, $length)` nhận độ dài thay vào đó.',
      'Khi `while` dừng, `left` và `right` đã vượt palindrome một bước, nên độ dài của nó là `right - left - 1` và nó bắt đầu ở `left + 1`.',
      'JS `for (let [left, right] of ...)` dùng `let`, không phải `const`, vì thân vòng lặp sửa `left` và `right`.',
      'Java đọc một ký tự bằng `s.charAt(i)`; `s[i]` không dùng được với `String` của Java. Python, JS và PHP đều cho phép `s[i]`.',
    ],
  },
  'palindromic-substrings': {
    problem: 'Đếm có bao nhiêu chuỗi con của `s` là palindrome. Các chuỗi con ở vị trí khác nhau được đếm riêng, kể cả khi chúng chứa cùng các chữ.',
    why: '"a", "a", "a", "aa", "aa", "aaa".',
    idea: 'Cùng cách mở rộng từ tâm như Longest Palindromic Substring. Mỗi bước mà hai đầu còn khớp là thêm một palindrome, nên đếm các bước đó cho cả `2n - 1` tâm.',
    notes: [
      'Độ dài chuỗi: Python `len(s)`, JS `s.length` (một property), PHP `strlen($s)` (tính theo byte, nên dùng cho chữ ASCII thường), Java `s.length()` (một method, có ngoặc). Array Java dùng `.length` không có ngoặc: dễ nhầm.',
      'So từng ký tự: `$s[$i]` của PHP là chuỗi một chữ, `charAt` của Java cho một `char`, cả hai so an toàn bằng `===` / `==`.',
      'Tâm chẵn `(center, center + 1)` ở chữ cuối cùng bắt đầu với `right` ngoài phạm vi, nên `while` đơn giản là không chạy.',
    ],
  },
  'decode-ways': {
    problem: 'Các chữ cái được mã hóa thành số: `A` = 1, `B` = 2, ..., `Z` = 26. Bạn nhận một chuỗi chữ số. Trả về có bao nhiêu cách giải mã nó lại thành chữ cái. `"0"` không đứng một mình được, và `"06"` không phải mã hợp lệ.',
    why: '"2 2 6" = BBF, "22 6" = VF, "2 26" = BZ.',
    idea: '`ways[i]` = số cách giải mã `i` chữ số đầu tiên. Mảnh cuối là một chữ số (được phép nếu khác `0`, cộng thêm `ways[i - 1]`) hoặc hai chữ số (được phép nếu tạo thành 10 tới 26, cộng thêm `ways[i - 2]`). Bắt đầu với `ways[0] = 1`: prefix rỗng có một cách giải mã.',
    notes: [
      'Chuỗi thành số: Python `int("26")`, JS `Number("26")`, PHP `(int) "26"`, Java `Integer.parseInt("26")`. `"06"` thành `6`, không qua được kiểm tra `>= 10`: đúng là luật “không có số 0 ở đầu”.',
      'Python cho phép `10 <= x <= 26` như một phép so sánh nối. Trong JS, `10 <= x <= 26` vẫn chạy, nhưng nghĩa là `(10 <= x) <= 26`: một `true`/`false` so với 26, luôn là `true`.',
      '`ways` có `n + 1` ô để `ways[0]` đại diện cho “chưa giải mã gì”. Ô thêm này bỏ đi các trường hợp đặc biệt cho một hai chữ số đầu.',
    ],
  },
  'coin-change': {
    problem: 'Bạn nhận các mệnh giá xu `coins` (mỗi loại không giới hạn số lượng) và một số tiền `amount`. Trả về số xu ít nhất cộng lại bằng `amount`, hoặc `-1` nếu không tạo được.',
    why: '5 + 5 + 1.',
    idea: '`fewest[a]` = số xu ít nhất cho số tiền `a`. Với mỗi số tiền từ 1 trở lên, thử mọi đồng xu `c` làm đồng cuối: `fewest[a - c] + 1`. Giữ giá trị nhỏ nhất. Số tiền không tạo được giữ một giá trị lớn hơn mọi đáp án thật (`amount + 1`).',
    notes: [
      'Sao lại `amount + 1` mà không phải vô cực? Không đáp án nào dùng quá `amount` đồng xu (mọi đồng ít nhất là 1), nên `amount + 1` đã nghĩa là “không thể”, và `+ 1` trên nó không bao giờ overflow trong Java.',
      'Tham lam (luôn lấy đồng lớn nhất) sai: với xu `[1, 3, 4]` và số tiền `6`, tham lam lấy 4+1+1 (3 đồng) nhưng 3+3 chỉ dùng 2. DP thử mọi đồng cuối.',
      'Python `[x] * (n + 1)` ổn với số. Nó chỉ là cái bẫy với list lồng trong list, vì chúng sẽ cùng là một list.',
    ],
  },
  'maximum-product-subarray': {
    problem: 'Trả về tích lớn nhất của một dãy liền nhau, không rỗng, các số trong `nums`. Các số có thể âm hoặc bằng không.',
    why: '[2, 3]. Thêm -2 vào làm tích thành số âm.',
    idea: 'Một số âm biến tích lớn nhất thành nhỏ nhất và nhỏ nhất thành lớn nhất. Nên theo dõi cả hai: `hi` = tích lớn nhất kết thúc ở đây, `lo` = tích nhỏ nhất kết thúc ở đây. Với mỗi số mới `x`, giá trị mới là max và min của `x`, `hi × x` và `lo × x`. Đáp án là `hi` lớn nhất từng thấy.',
    notes: [
      '`hi` và `lo` đều phải tính từ giá trị cũ. Python, JS và PHP làm điều đó bằng một lần gán tuple / array; Java cần `newHi` và `newLo` trước. Cập nhật `hi` trước rồi dùng nó cho `lo` là bug kinh điển.',
      'Max của ba số: `max` / `Math.max` của Python, PHP và JS nhận bao nhiêu tham số cũng được. `Math.max` của Java nhận đúng hai, nên nó lồng các lời gọi.',
      'Gán nối `best = hi = lo = nums[0]` khai báo cả ba tên trong Python và PHP. Trong JS, `let best = hi = lo = x` chỉ khai báo `best`; `hi` và `lo` thành biến global ngoài ý muốn (lỗi trong strict mode), nên JS khai báo từng biến một.',
    ],
  },
  'word-break': {
    problem: 'Bạn nhận một chuỗi `s` và một list từ `wordDict`. Trả về `true` nếu `s` cắt được thành các mảnh đều là từ trong từ điển (một từ có thể dùng nhiều lần).',
    why: '"apple" + "pen" + "apple".',
    idea: '`can[i]` = `i` chữ đầu tiên cắt được thành các từ. `can[0]` là `true`. Với mỗi `i`, thử mọi từ làm mảnh cuối: nếu nó khớp với các chữ ngay trước `i` và `can[i - len(word)]` là `true`, thì `can[i]` là `true`.',
    notes: [
      'Kiểm tra `start >= 0` đứng trước. `&&` / `and` dừng ở phần false đầu tiên, nên `can[start]` không bao giờ bị đọc với index âm. (Trong Python `can[-1]` sẽ lặng lẽ đọc phần tử cuối thay vì báo lỗi.)',
      'Java so chuỗi bằng `.equals`, các ngôn ngữ kia bằng `==` / `===`. `==` của Java trên hai chuỗi chỉ kiểm tra chúng có phải cùng một object không.',
      '`break` chỉ thoát vòng lặp trong (các từ). PHP còn viết được `break 2` để thoát hai vòng; các ngôn ngữ kia cần một cờ hoặc `return` cho việc đó.',
    ],
  },
  'longest-increasing-subsequence': {
    problem: 'Trả về độ dài của dãy con tăng ngặt dài nhất của `nums`. Một dãy con giữ thứ tự ban đầu nhưng có thể bỏ qua phần tử.',
    why: 'Ví dụ [2, 3, 7, 101].',
    idea: '`longest[i]` = dãy con tăng dài nhất kết thúc ở `nums[i]`. Nó ít nhất là 1 (chỉ riêng số đó). Với mỗi `j` trước đó có số nhỏ hơn, dãy kết thúc ở `j` có thể nối dài: `longest[j] + 1`. Đáp án là giá trị lớn nhất trong `longest`.',
    notes: [
      'Phần tử lớn nhất của list: Python `max(longest)`, PHP `max($longest)`, JS `Math.max(...longest)` (spread). Java không có cách viết một dòng cho `int[]` nếu không dùng stream, nên nó giữ một biến `best` cập nhật dần.',
      'JS `Math.max(...arr)` truyền mỗi phần tử thành một tham số riêng; với array hàng trăm nghìn phần tử nó có thể chạm giới hạn số tham số của engine. Vòng lặp thì luôn an toàn.',
      'Có một phiên bản nhanh hơn O(n log n) dùng binary search (“patience sorting”), hay được hỏi tiếp trong phỏng vấn.',
    ],
  },
  'partition-equal-subset-sum': {
    problem: 'Các số trong `nums` (đều dương) có chia được thành hai nhóm có tổng bằng nhau không? Trả về `true` hoặc `false`.',
    why: '[1, 5, 5] và [11] đều có tổng 11.',
    idea: 'Nếu tổng là số lẻ thì không thể. Ngược lại câu hỏi là: có số nào cộng lại đúng bằng `total / 2` không? Giữ `can[s]` = “tổng `s` đạt được”. Với mỗi số `x`, đi qua các tổng từ cao xuống thấp và đặt `can[s]` nếu `can[s - x]` đã đạt được từ trước. Đi xuống đảm bảo mỗi số chỉ dùng tối đa một lần.',
    notes: [
      'Tính tổng một list: Python `sum(nums)`, PHP `array_sum($nums)`, JS `reduce((a, b) => a + b, 0)`, Java một vòng lặp (hoặc `Arrays.stream(nums).sum()`).',
      'Chia nguyên: Python `//`, PHP `intdiv`, Java `/` trên hai int. JS chỉ có một kiểu số, nên `total / 2` chính xác ở đây chỉ vì `total` là số chẵn.',
      '`range` của Python đếm ngược: `range(target, x - 1, -1)`; giá trị dừng không được tính, nên là `x - 1`.',
      'Sao lại đi xuống? Nếu đi lên, `can[s - x]` có thể vừa được đặt bởi chính `x` này, tức dùng `x` hai lần. Đây là mẹo chuẩn “0/1 knapsack”.',
    ],
  },
}
