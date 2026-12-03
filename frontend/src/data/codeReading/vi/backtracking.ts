import type { CodeReadingVi } from '../types'

export const BACKTRACKING_VI: Record<string, CodeReadingVi> = {
  subsets: {
    problem: 'Bạn nhận một list số nguyên khác nhau `nums`. Trả về mọi tập con có thể (power set), kể cả tập rỗng. Thứ tự không quan trọng.',
    idea: 'Backtracking: giữ một `path` (tập con đang xây). Mỗi path tự nó là một tập con, nên lưu một bản copy của nó. Rồi lần lượt thử thêm từng số phía sau, gọi đệ quy, và bỏ nó ra lại (“undo”) trước khi thử số tiếp theo. Bắt đầu từ `i + 1` nghĩa là mỗi tập con chỉ được xây một lần.',
    notes: [
      'Lưu bản copy của `path` là dòng quan trọng nhất. Python `path[:]`, JS `[...path]`, Java `new ArrayList<>(path)`. Không copy thì mọi tập con đã lưu sẽ là cùng một list, bị làm rỗng ở cuối. PHP `$result[] = $path` vốn đã copy, vì array PHP là giá trị.',
      'Undo: `path.pop()`, `array_pop($path)`, Java `path.remove(path.size() - 1)` (xóa theo index; phần tử cuối).',
      'Dạng “chọn, khám phá, bỏ chọn” này là template cho mọi bài trong nhóm này.',
    ],
  },
  'combination-sum': {
    problem: 'Bạn nhận các số nguyên dương khác nhau `candidates` và một `target`. Trả về mọi tổ hợp khác nhau của các candidate có tổng bằng `target`. Mỗi số được dùng bao nhiêu lần cũng được. Thứ tự trong một tổ hợp không quan trọng.',
    idea: 'Backtracking với số còn lại `remaining`. Ở mỗi bước, thử mọi candidate từ `start` trở đi; gọi đệ quy với cùng index `i` (số đó được dùng lại) và số còn lại nhỏ hơn. Khi `remaining` về 0, lưu path.',
    notes: [
      'So với Subsets: lời gọi đệ quy truyền `i` thay vì `i + 1`, đó là toàn bộ khác biệt giữa “dùng một lần” và “được dùng lại”.',
      'Java truyền mọi thứ dùng chung (`candidates`, `path`, `result`) làm tham số, vì một method không thấy được biến cục bộ của method khác.',
    ],
  },
  'combination-sum-ii': {
    problem: 'Bạn nhận `candidates` (có thể có số lặp) và một `target`. Trả về mọi tổ hợp khác nhau có tổng bằng `target`, mỗi phần tử của list dùng tối đa một lần. Đáp án không được chứa cùng một tổ hợp hai lần.',
    idea: 'Sắp xếp trước để các số bằng nhau đứng cạnh nhau. Gọi đệ quy với `i + 1` (mỗi phần tử một lần). Để tránh tổ hợp trùng, ở cùng một tầng đệ quy bỏ qua số bằng số ngay trước nó (`i > start and c[i] == c[i - 1]`). Vì list đã sắp xếp, có thể dừng vòng lặp ngay khi một số lớn hơn phần còn lại.',
    notes: [
      '`continue` nhảy sang `i` tiếp theo; `break` kết thúc cả vòng lặp. Cả hai hoạt động giống nhau ở bốn ngôn ngữ.',
      'Luật trùng ghi `i > start`, không phải `i > 0`: bản đầu tiên ở tầng này được phép, chỉ các bản bằng nó về sau ở cùng tầng bị bỏ qua.',
      'Tên hàm có chữ số: Python `combination_sum2`, các ngôn ngữ kia `combinationSum2`.',
    ],
  },
  permutations: {
    problem: 'Bạn nhận một list số nguyên khác nhau `nums`. Trả về mọi cách sắp thứ tự (hoán vị) của chúng, theo thứ tự bất kỳ.',
    idea: 'Xây thứ tự từng vị trí một. Giữ một cờ `used` cho mỗi số; ở mỗi bước thử mọi số chưa dùng, đánh dấu nó, gọi đệ quy, rồi bỏ đánh dấu. Khi path có đủ `n` số, lưu một bản copy.',
    notes: [
      'Một array toàn `false`: `[False] * n`, `new Array(n).fill(false)`, `array_fill(0, $n, false)`, và Java `new boolean[n]` (mặc định đã là `false`).',
      'PHP cũng phải truyền `$used` theo tham chiếu (`&$used`), nếu không closure sẽ sửa một bản copy riêng.',
      'Khác với Subsets, mọi vòng lặp bắt đầu từ 0: thứ tự có ý nghĩa, nên `[2, 1]` và `[1, 2]` đều là đáp án.',
    ],
  },
  'subsets-ii': {
    problem: 'Bạn nhận một list `nums` có thể chứa số trùng. Trả về mọi tập con có thể, không có tập con trùng nhau.',
    idea: 'Subsets cộng luật trùng từ Combination Sum II: sắp xếp, và ở cùng một tầng đệ quy bỏ qua số bằng số ngay trước nó (`i > start`).',
    notes: [
      'Đặt Subsets và Subsets II cạnh nhau: thêm hai dòng (sắp xếp, bỏ trùng). Phần lớn bài “II” trên LeetCode là “bài đầu tiên, nhưng có số trùng”.',
      'PHP `sort($nums)` sắp xếp bản copy của chính hàm; array của người gọi không đổi. Trong Python, JS và Java list của người gọi cũng bị sắp xếp.',
    ],
  },
  'word-search': {
    problem: 'Bạn nhận một lưới chữ `m × n` `board` và một `word`. Trả về `true` nếu từ đó có thể vẽ qua các ô kề nhau (lên, xuống, trái, phải), mỗi ô dùng tối đa một lần.',
    idea: 'Thử mọi ô làm điểm bắt đầu. Một hàm đệ quy `dfs(r, c, i)` kiểm tra ô nằm trong bảng và chứa `word[i]`, rồi tạm đánh dấu nó đã dùng và thử bốn ô kề cho `i + 1`. Khôi phục ô trước khi return để các đường khác dùng được.',
    notes: [
      'Kiểm tra biên đứng đầu chuỗi `or`, nên `board[r][c]` không bao giờ bị đọc ngoài lưới. Trong PHP và JS đọc ngoài phạm vi không làm crash (cho `null` / `undefined`), nhưng Python và Java sẽ báo lỗi.',
      'Đánh dấu bằng `#` rồi khôi phục rẻ hơn một set `visited` riêng. Nó chạy được vì `#` không bao giờ khớp với chữ nào của từ.',
      'Java chia một biểu thức dài thành hai dòng, dòng thứ hai bắt đầu bằng `||`; các ngôn ngữ kia để trên một dòng ở đây. Ngôn ngữ nào trong bốn ngôn ngữ cũng ngắt dòng dài theo cách này được.',
    ],
  },
  'palindrome-partitioning': {
    problem: 'Bạn nhận một chuỗi `s`. Cắt nó thành các mảnh sao cho mỗi mảnh là palindrome (đọc ngược vẫn giống). Trả về mọi cách cắt có thể.',
    idea: 'Backtracking trên vị trí mảnh tiếp theo kết thúc. Từ vị trí `start`, thử mọi điểm cuối `j`; nếu `s[start..j]` là palindrome, thêm nó vào path và gọi đệ quy từ `j + 1`. Khi `start` tới cuối chuỗi, path là một đáp án đầy đủ.',
    notes: [
      'Mảnh từ `start` tới `end` (tính cả hai đầu): Python `s[start : end + 1]`, JS `s.slice(start, end + 1)`, Java `s.substring(start, end + 1)`, PHP `substr($s, $start, $end - $start + 1)` (PHP cần độ dài).',
      'PHP: `$isPalindrome` chỉ cần `$s` và không bao giờ sửa nó, nên `use ($s)` không có `&` là đủ. `$backtrack` sửa `$result` và `$path`, nên chúng cần `&`.',
      'Java `path.remove(path.size() - 1)` trên một `List<String>` xóa theo index. Trên `List<Integer>`, `remove(int)` vẫn là “theo index”, điều này hay làm người ta bất ngờ.',
    ],
  },
  'letter-combinations-of-a-phone-number': {
    problem: 'Bạn nhận một chuỗi chữ số từ `2` tới `9`. Mỗi chữ số ứng với các chữ cái như trên bàn phím điện thoại cũ (`2` = "abc", `3` = "def", …). Trả về mọi tổ hợp chữ cái mà các chữ số có thể biểu diễn. Input rỗng cho list rỗng.',
    idea: 'Mỗi chữ số một tầng đệ quy. Ở tầng `i`, thử từng chữ cái của `digits[i]`, thêm nó vào chuỗi hiện tại và đi sâu thêm một tầng. Khi chuỗi dài bằng `digits`, nó đã hoàn chỉnh.',
    notes: [
      'Bảng bàn phím: một dict, một object literal, một array PHP với key là chuỗi, và trong Java một array thường đánh index theo chữ số (`digits.charAt(i) - \'0\'` biến ký tự `\'7\'` thành số 7).',
      'Key của object JS luôn là chuỗi, nên `{ 2: \'abc\' }` và `letters[\'2\']` khớp nhau. PHP biến key `\'2\'` thành số nguyên `2`, và `$letters[\'2\']` vẫn tìm thấy nó.',
      'Ở đây `current` là một chuỗi truyền theo giá trị, nên không có gì phải undo sau lời gọi. So sánh với list `path` ở các bài khác.',
    ],
  },
  'n-queens': {
    problem: 'Đặt `n` quân hậu lên bàn cờ `n × n` sao cho không hai quân nào ăn được nhau (không chung hàng, cột hay đường chéo). Trả về mọi bàn cờ khác nhau, mỗi bàn là một list chuỗi với `Q` là quân hậu và `.` là ô trống.',
    idea: 'Đặt một quân hậu mỗi hàng, lần lượt từng hàng. Giữ set các cột đã dùng và các đường chéo đã dùng: trên một đường chéo `r - c` bằng nhau, trên đường chéo kia `r + c` bằng nhau. Ở mỗi hàng thử mọi cột còn trống, đặt quân, gọi đệ quy sang hàng tiếp theo, rồi gỡ quân hậu ra. Tới được hàng `n` nghĩa là có một bàn cờ đầy đủ.',
    notes: [
      'Một lưới dấu chấm: Python `[["."] * n for _ in range(n)]` (không phải `[["."] * n] * n`, cách đó lặp lại cùng một object hàng n lần). JS `Array.from({ length: n }, () => ...)` vì cùng lý do. Chuỗi PHP sửa được theo index (`$board[$r][$c] = \'Q\'`), nên PHP giữ mỗi hàng là một chuỗi. Java điền một `char[][]` bằng `Arrays.fill`.',
      'Đổi hàng lại thành chuỗi: Python `"".join(row)`, JS `row.join(\'\')`, Java `new String(row)`. Hàng PHP vốn đã là chuỗi.',
      'Gán nối trong PHP `$a = $b = $c = true` gán cả ba; `unset` nhận nhiều phần tử cùng lúc.',
      'Đường chéo: mọi ô trên đường chéo “\\” có cùng `r - c`, mọi ô trên đường chéo “/” có cùng `r + c`. Nhờ đó “có bị ăn không?” thành ba lần tra set.',
    ],
  },
}
