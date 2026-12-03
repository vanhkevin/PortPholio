import type { CodeReadingVi } from '../types'

export const ARRAYS_HASHING_VI: Record<string, CodeReadingVi> = {
  'contains-duplicate': {
    problem: 'Bạn nhận một list số nguyên `nums`. Trả về `true` nếu có giá trị nào xuất hiện ít nhất hai lần, và `false` nếu mọi giá trị đều khác nhau.',
    why: '`1` xuất hiện hai lần.',
    idea: 'Đi qua list một lần và nhớ mọi giá trị đã thấy trong một set. Nếu giá trị hiện tại đã có trong set, bạn đã tìm thấy phần tử trùng. Set trả lời “có ở đó không?” trong O(1), nên không cần so mọi cặp.',
    notes: [
      'Python `set()`, JS `new Set()` và Java `HashSet` là set thật. PHP không có kiểu set, nên nó dùng một array có key là các giá trị: `$seen[$n] = true`, rồi kiểm tra bằng `isset($seen[$n])`.',
      '“Với mỗi phần tử” được viết theo bốn cách: `for n in nums`, `for (const n of nums)`, `foreach ($nums as $n)` và `for (int n : nums)`.',
      'Java ghi kiểu ở mọi nơi: `Set<Integer>` chứa `Integer` (phiên bản object của `int`), vì generics không chứa được kiểu nguyên thủy.',
      'Boolean: Python viết `True` / `False` có chữ hoa đầu; ba ngôn ngữ kia viết `true` / `false`.',
    ],
  },
  'valid-anagram': {
    problem: 'Bạn nhận hai chuỗi `s` và `t`. Trả về `true` nếu `t` dùng đúng các chữ cái như `s`, mỗi chữ cùng số lần (một anagram), ngược lại trả về `false`.',
    why: 'Cả hai đều có ba chữ `a`, một `n`, một `g`, một `r` và một `m`.',
    idea: 'Độ dài khác nhau thì không bao giờ khớp. Nếu bằng nhau, đếm mọi chữ của `s` vào một hash map, rồi đi qua `t` và trừ đi một cho mỗi chữ. Nếu thiếu một chữ (số đếm bằng 0), hai chuỗi không phải anagram.',
    notes: [
      'Dòng đếm là cùng một ý tưởng ở cả bốn ngôn ngữ, “key vắng mặt tính là 0”: `count.get(ch, 0)`, `count.get(ch) ?? 0`, `$count[$ch] ?? 0` và `count.getOrDefault(ch, 0)`.',
      'Python và JS lặp thẳng được trên chuỗi. PHP trước hết tách nó thành array bằng `str_split`, còn Java đổi nó thành `char[]` bằng `toCharArray()`.',
      'Độ dài là `len(s)` (một hàm), `s.length` (một property trong JS), `strlen($s)` (một hàm) và `s.length()` (một method trong Java).',
      'JS và PHP dùng `!==` / `===` để so sánh chặt (không đổi kiểu). Python và Java dùng `!=` / `==` ở đây.',
    ],
  },
  'two-sum': {
    problem: 'Bạn nhận một list số nguyên `nums` và một số `target`. Tìm hai vị trí có giá trị cộng lại bằng `target` và trả về hai index đó. Luôn có đúng một đáp án, và bạn không được dùng cùng một vị trí hai lần.',
    why: '`nums[0] + nums[1]` là `2 + 7 = 9`.',
    idea: 'Với mỗi số, số cặp bạn cần là `target - n`. Giữ một hash map từ giá trị tới index của các số đã đi qua. Nếu số cặp có trong map, bạn có cặp số; nếu không, lưu số hiện tại và đi tiếp. Một lượt thay vì kiểm tra mọi cặp.',
    notes: [
      'Index và giá trị cùng lúc: Python `enumerate(nums)` và PHP `foreach ($nums as $i => $n)` cho cả hai. JS và Java dùng vòng lặp kinh điển `for (let i = 0; i < n; i++)` và đọc `nums[i]`.',
      '“Key này có trong map không?” là `need in index_of`, `indexOf.has(need)`, `isset($indexOf[$need])` và `indexOf.containsKey(need)`.',
      'Trả về một cặp là một list bình thường trong Python, JS và PHP. Java phải tạo một array có kiểu: `new int[] {a, b}`.',
      'Array của Java dùng `nums.length` không có ngoặc, nhưng chuỗi dùng `s.length()` có ngoặc. Một lỗi nhầm lẫn hay gặp.',
    ],
  },
  'group-anagrams': {
    problem: 'Bạn nhận một list từ `strs`. Đặt các từ là anagram của nhau vào cùng một nhóm và trả về list các nhóm. Thứ tự các nhóm không quan trọng.',
    why: '"eat", "tea" và "ate" khi sắp xếp đều thành "aet".',
    idea: 'Hai từ là anagram đúng khi các chữ cái đã sắp xếp của chúng bằng nhau. Dùng từ đã sắp xếp làm key của một hash map, và giá trị là list các từ có key đó. Cuối cùng, các giá trị của map chính là các nhóm.',
    notes: [
      'Sắp xếp một từ: Python `sorted(word)` trả về một list chữ cái mới, nối lại bằng `"".join(...)`. JS đi chuỗi → array → chuỗi với `split(\'\')`, `sort()`, `join(\'\')`.',
      'PHP `sort($letters)` và Java `Arrays.sort(letters)` sắp xếp array tại chỗ và không trả về gì hữu ích, nên kết quả đã sắp xếp được đọc từ chính biến đó ở dòng tiếp theo.',
      'PHP `$groups[$key][] = $word` tạo array bên trong ở lần đầu; `[]` nghĩa là “thêm vào cuối”. Ba ngôn ngữ kia kiểm tra key trước.',
      'Giá trị của map thành list bình thường: `list(groups.values())`, `[...groups.values()]` (spread), `array_values($groups)` và `new ArrayList<>(groups.values())`.',
    ],
  },
  'top-k-frequent-elements': {
    problem: 'Bạn nhận một list số nguyên `nums` và một số `k`. Trả về `k` giá trị xuất hiện nhiều nhất. Đáp án là duy nhất và có thể theo thứ tự bất kỳ.',
    why: '`1` xuất hiện 3 lần và `2` xuất hiện 2 lần.',
    idea: 'Đếm mọi giá trị vào một hash map, sắp xếp các giá trị khác nhau theo số đếm từ cao xuống thấp, và lấy `k` cái đầu. Đây là phiên bản đơn giản nhất. Phiên bản O(n) nhanh hơn đặt các giá trị vào “xô” theo số đếm thay vì sắp xếp.',
    notes: [
      'Sắp xếp tùy chỉnh: Python truyền một `key` (sắp theo cái gì) cộng `reverse=True`. JS và Java truyền một comparator trả về một số; `b - a` (số đếm của b trừ số đếm của a) nghĩa là “lớn hơn đứng trước”.',
      'PHP `arsort($count)` sắp theo giá trị, từ cao xuống thấp, và giữ mỗi key đi cùng giá trị của nó, nên `array_keys` sau đó cho các giá trị theo thứ tự số đếm.',
      'Hàm nhỏ: `lambda n: count[n]` (Python), `(a, b) => ...` (arrow của JS), `(a, b) -> ...` (lambda của Java).',
      'Lấy k phần tử đầu: `[:k]`, `.slice(0, k)` và `array_slice(..., 0, $k)`. Java trả về `int[]`, nên nó chép k phần tử đầu trong một vòng lặp.',
    ],
  },
  'encode-and-decode-strings': {
    problem: 'Viết hai hàm. `encode` biến một list chuỗi thành một chuỗi duy nhất. `decode` biến chuỗi đó trở lại đúng list ban đầu. Các chuỗi có thể chứa bất kỳ ký tự nào, kể cả `#` và dấu phẩy.',
    idea: 'Ghi mỗi chuỗi thành độ dài của nó, một dấu `#`, rồi tới chính chuỗi. Để giải mã, đọc các chữ số tới dấu `#` đầu tiên để có độ dài, rồi lấy đúng chừng ấy ký tự. Vì độ dài cho biết phải đọc tới đâu, một dấu `#` bên trong chuỗi không bao giờ làm bên giải mã nhầm lẫn.',
    notes: [
      'Nối chuỗi: `+` trong Python, JS và Java, nhưng `.` trong PHP (`.=` để nối thêm). Python cần `str(len(s))` vì nó không bao giờ tự trộn số với chuỗi; JS và PHP tự đổi số cho bạn.',
      'Tham số lấy chuỗi con khác nhau: Python `encoded[a:b]`, JS `slice(a, b)` và Java `substring(a, b)` nhận điểm đầu và điểm cuối. PHP `substr($s, $start, $length)` nhận điểm đầu và độ dài.',
      'Chuỗi thành số: `int(...)`, `Number(...)`, `(int) ...` (ép kiểu) và `Integer.parseInt(...)`.',
      'Java dùng `StringBuilder` vì `+=` trên `String` tạo một chuỗi hoàn toàn mới mỗi lần. Một ký tự được đọc bằng `charAt(j)`, không phải `[j]`.',
    ],
  },
  'product-of-array-except-self': {
    problem: 'Bạn nhận một list số nguyên `nums`. Trả về một list mà vị trí `i` giữ tích của mọi số trừ `nums[i]`. Làm trong O(n) và không dùng phép chia.',
    why: 'Vị trí 0 là `2 · 3 · 4 = 24`, vị trí 1 là `1 · 3 · 4 = 12`, và cứ thế.',
    idea: 'Đáp án ở `i` là (tích mọi thứ bên trái) × (tích mọi thứ bên phải). Vòng lặp đầu đi từ trái sang phải và lưu tích bên trái. Vòng lặp thứ hai đi từ phải sang trái, giữ một tích bên phải chạy dần và nhân nó vào.',
    notes: [
      'Một list n số 1: `[1] * n`, `new Array(n).fill(1)` và `array_fill(0, $n, 1)`. Java `new int[n]` bắt đầu bằng các số 0, điều đó ổn ở đây vì vòng lặp đầu gán mọi ô.',
      'Đếm ngược: Python `range(n - 1, -1, -1)` nghĩa là “từ n-1, dừng trước -1, bước -1”. Ba ngôn ngữ kia viết thành `i >= 0; i--`.',
      'Kích thước một list: `len(nums)`, `nums.length`, `count($nums)` và `nums.length` (array của Java).',
      'JS và PHP khai báo biến khác nhau: JS cần `let` / `const`, PHP chỉ viết `$prefix = 1`. Java cần kiểu: `int prefix = 1`.',
    ],
  },
  'valid-sudoku': {
    problem: 'Bạn nhận một bàn Sudoku 9×9 với ô trống là `"."`. Trả về `true` nếu các ô đã điền không phạm quy tắc nào: không chữ số nào lặp lại trong một hàng, một cột, hay bất kỳ ô 3×3 nào trong chín ô. Bàn cờ không cần giải được.',
    why: 'Ô 3×3 trên cùng bên trái chứa `5` hai lần.',
    idea: 'Giữ một set cho mỗi hàng, một cho mỗi cột và một cho mỗi ô. Thăm mỗi ô đã điền một lần; nếu chữ số của nó đã có trong set của hàng, cột hoặc ô của nó, bàn cờ không hợp lệ. Số thứ tự của ô là `(r / 3) * 3 + c / 3` với phép chia nguyên, ánh xạ mỗi ô vào một ô 3×3 từ 0 tới 8.',
    notes: [
      'Chia nguyên: `r // 3` (Python), `Math.floor(r / 3)` (JS), `intdiv($r, 3)` (PHP). Trong Java `r / 3` vốn đã là phép chia nguyên vì cả hai vế là `int`.',
      'Chín set rỗng: một list comprehension, `Array.from({ length: 9 }, () => new Set())`, `array_fill(0, 9, [])` và một vòng lặp trong Java. Trong Python, `[set()] * 9` sẽ là bug: chín cái tên cho cùng một set duy nhất.',
      'Toán tử logic: Python viết `or` / `and`; JS, PHP và Java viết `||` / `&&`.',
      'Java đọc bàn cờ thành `char[][]`, nên ô trống là ký tự `\'.\'` trong nháy đơn. Các ngôn ngữ kia so chuỗi.',
    ],
  },
  'longest-consecutive-sequence': {
    problem: 'Bạn nhận một list số nguyên chưa sắp xếp `nums`. Trả về độ dài của dãy số liên tiếp dài nhất (như 1, 2, 3, 4) có thể tạo từ các giá trị của nó. Phải chạy trong O(n), nên không được sắp xếp.',
    why: 'Dãy là `1, 2, 3, 4`.',
    idea: 'Cho mọi số vào một set. Một số chỉ bắt đầu một dãy khi `n - 1` không có trong set. Từ mỗi điểm bắt đầu, đếm lên khi `n + length` còn trong set. Mỗi số được thăm tối đa hai lần, nên cả quá trình là O(n).',
    notes: [
      'Set từ list: `set(nums)`, `new Set(nums)` và một vòng lặp trong Java. PHP dùng `array_flip($nums)`, đổi chỗ key và giá trị để mỗi số thành một key mà `isset` kiểm tra nhanh được.',
      'PHP `foreach ($numSet as $n => $_)` lặp qua các key; `$_` chỉ là tên cho giá trị ta không cần.',
      'Số lớn hơn trong hai số: `max(a, b)` trong Python và PHP, `Math.max(a, b)` trong JS và Java.',
      'Python không có `++`. Nó viết `length += 1`; ba ngôn ngữ kia viết được `length++`.',
    ],
  },
}
