import type { CodeReadingVi } from '../types'

export const BINARY_SEARCH_VI: Record<string, CodeReadingVi> = {
  'binary-search': {
    problem: 'Bạn nhận một list số nguyên khác nhau đã sắp xếp `nums` và một `target`. Trả về index của `target`, hoặc `-1` nếu nó không có ở đó. Phải chạy trong O(log n).',
    idea: 'Nhìn vào giữa khoảng còn có thể chứa target. Nếu giá trị ở giữa quá nhỏ, target chỉ có thể ở bên phải; nếu quá lớn, chỉ có thể ở bên trái. Mỗi bước chia đôi khoảng, nên tốn khoảng log₂(n) bước.',
    notes: [
      'Index ở giữa: `(lo + hi) // 2` (Python), `Math.floor((lo + hi) / 2)` (JS), `intdiv($lo + $hi, 2)` (PHP). `/` của JS và PHP cho số thập phân, nên kết quả phải được làm tròn xuống.',
      'Java viết `lo + (hi - lo) / 2`. Đó là cùng một số, nhưng `lo + hi` có thể vượt quá `int` lớn nhất (khoảng 2,1 tỷ) và thành số âm. Số nguyên Python không bao giờ overflow; JS và PHP chuyển sang số thực từ rất lâu trước khi điều đó quan trọng ở đây.',
      'Đây là template cần nhớ: `while lo <= hi`, rồi `lo = mid + 1` hoặc `hi = mid - 1`. Chính `+ 1` / `- 1` ngăn vòng lặp vô tận.',
    ],
  },
  'search-a-2d-matrix': {
    problem: 'Bạn nhận một ma trận `m × n` mà mỗi hàng đã sắp xếp và số đầu tiên của mỗi hàng lớn hơn số cuối cùng của hàng phía trên. Trả về `true` nếu `target` có trong ma trận. Phải chạy trong O(log(m · n)).',
    idea: 'Đọc theo từng hàng, ma trận là một list dài đã sắp xếp gồm `m · n` số. Binary search trên các vị trí `0 … m·n - 1` và đổi một vị trí thành ô: hàng `= mid / n` (chia nguyên), cột `= mid % n`.',
    notes: [
      'Array 2 chiều là một list các list ở cả bốn ngôn ngữ: `matrix[row][col]`. Java khai báo nó là `int[][]`.',
      'Số hàng và số cột: `len(matrix)` / `len(matrix[0])`, `matrix.length` / `matrix[0].length`, `count($matrix)` / `count($matrix[0])`.',
      '`%` (phần dư) là cùng một ký hiệu ở cả bốn ngôn ngữ. Với số âm Python khác biệt (`-1 % 4` là `3`, ở các ngôn ngữ kia là `-1`), nhưng vị trí ở đây không bao giờ âm.',
    ],
  },
  'koko-eating-bananas': {
    problem: 'Có các đống chuối `piles` và `h` giờ. Koko chọn tốc độ ăn `k` (số chuối mỗi giờ). Mỗi giờ cô ấy ăn `k` quả từ một đống; nếu đống có ít hơn, cô ấy ăn hết đống đó và chờ tới giờ tiếp theo. Trả về `k` nhỏ nhất giúp cô ấy ăn hết mọi đống trong `h` giờ.',
    why: 'Ở tốc độ 4 cô ấy cần `1 + 2 + 2 + 3 = 8` giờ. Ở tốc độ 3 cô ấy sẽ cần 10.',
    idea: 'Đáp án nằm giữa 1 và đống lớn nhất. Tốc độ nhanh hơn luôn cần ít giờ hơn, nên binary search trên tốc độ: nếu tốc độ `mid` đủ nhanh, thử chậm hơn (`hi = mid`), ngược lại thì nhanh hơn (`lo = mid + 1`). Số giờ cho một đống là `ceil(pile / k)`, viết bằng số nguyên là `(pile + k - 1) / k`.',
    notes: [
      'Làm tròn lên một phép chia: JS dùng được `Math.ceil(pile / k)` vì `/` cho số thập phân. Python, PHP và Java giữ số nguyên: `(pile + k - 1) // k` tương đương làm tròn lên.',
      'Java giữ `hours` trong một `long`: với tối đa 10.000 đống, mỗi đống tới một tỷ quả, tổng có thể vượt giới hạn `int` (khoảng 2,1 tỷ).',
      'Giá trị lớn nhất của một list: `max(piles)` (Python, PHP), `Math.max(...piles)` (JS). Java không có cách viết một dòng cho `int[]` nếu không dùng stream, nên nó dùng vòng lặp.',
      'Phiên bản này dùng `while lo < hi` và `hi = k` (không phải `k - 1`), vì chính `k` có thể là đáp án. So sánh nó với template Binary Search cơ bản.',
    ],
  },
  'find-minimum-in-rotated-sorted-array': {
    problem: 'Một list số khác nhau đã sắp xếp bị xoay: một số số ở đầu bị chuyển ra cuối, như `[3, 4, 5, 1, 2]`. Trả về số nhỏ nhất trong O(log n).',
    idea: 'So giá trị ở giữa với số cuối cùng. Nếu `nums[mid] > nums[hi]`, điểm tụt (và giá trị nhỏ nhất) nằm bên phải `mid`. Ngược lại phần bên phải tính từ `mid` đã sắp xếp, nên giá trị nhỏ nhất ở `mid` hoặc bên trái nó. Thu hẹp cho tới khi `lo == hi`.',
    notes: [
      'Một bài ngắn mà bốn phiên bản chỉ khác nhau về cú pháp: `$` cho biến PHP, `let` / `const` trong JS, `int` trong Java, và cách mỗi ngôn ngữ làm tròn `mid` xuống.',
      'Tên hàm: Python `find_min` (snake_case), các ngôn ngữ kia `findMin` (camelCase). Mỗi ngôn ngữ có style guide riêng; hãy theo nó khi bạn viết code bằng ngôn ngữ đó.',
    ],
  },
  'search-in-rotated-sorted-array': {
    problem: 'Một list số khác nhau đã sắp xếp bị xoay ở một điểm không biết trước, như `[4, 5, 6, 7, 0, 1, 2]`. Trả về index của `target`, hoặc `-1`. Phải chạy trong O(log n).',
    idea: 'Ở bất kỳ `mid` nào, ít nhất một nửa được sắp xếp bình thường. Kiểm tra nửa nào: nếu `nums[lo] <= nums[mid]`, nửa trái đã sắp xếp. Nếu target nằm trong khoảng giá trị của nửa đã sắp xếp, tìm ở đó; ngược lại tìm ở nửa kia.',
    notes: [
      'Python nối được các phép so sánh: `nums[lo] <= target < nums[mid]` nghĩa là “nằm giữa”. JS, PHP và Java phải viết hai phép so sánh nối bằng `&&`. Viết `a <= b < c` trong JS vẫn chạy nhưng so `true`/`false` với `c`, một bug âm thầm.',
      'Phần còn lại là template binary search từ trước, cộng thêm một câu hỏi mỗi bước: “nửa nào đã sắp xếp?”',
    ],
  },
  'time-based-key-value-store': {
    problem: 'Thiết kế class `TimeMap`. `set(key, value, timestamp)` lưu một giá trị cho key tại một thời điểm. `get(key, timestamp)` trả về giá trị được lưu với timestamp lớn nhất `<= timestamp`, hoặc `""` nếu không có. Timestamp của `set` luôn tăng dần.',
    idea: 'Với mỗi key giữ hai list theo thứ tự được set: các timestamp (vốn đã sắp xếp, vì chúng chỉ tăng) và các giá trị. `get` binary search trên các timestamp để tìm cái cuối cùng `<= timestamp`.',
    notes: [
      '“Tạo list ở lần đầu, rồi thêm vào”: Python và JS kiểm tra bằng `not in` / `has`. PHP `$this->times[$key][] = ...` tự tạo nó. Java dùng `computeIfAbsent(key, k -> new ArrayList<>())`, trả về list đã có hoặc tạo mới.',
      'Đọc một phần tử list: `times[mid]` trong Python, JS và PHP, nhưng `list.get(mid)` với `List` của Java (ngoặc vuông chỉ dùng được với array của Java).',
      'Binary search này nhớ vị trí tốt cuối cùng trong `found` và tiếp tục tìm sang phải, một pattern phổ biến cho “giá trị cuối cùng <= x”.',
      'Python `self.times.get(key, [])` trả về giá trị mặc định khi key không có. JS dùng `?? []`, PHP `?? []`, Java `getOrDefault(key, ...)`.',
    ],
  },
  'median-of-two-sorted-arrays': {
    problem: 'Bạn nhận hai list đã sắp xếp `nums1` và `nums2`. Trả về median của mọi số của chúng gộp lại: giá trị ở giữa, hoặc trung bình của hai giá trị ở giữa khi tổng số lượng là chẵn.',
    why: 'Gộp lại là `[1, 2, 3, 4]`; median là `(2 + 3) / 2`.',
    idea: 'Phiên bản dễ đọc nhất: merge hai list như trong merge sort (two pointers, luôn lấy giá trị đầu nhỏ hơn) cho tới khi tới điểm giữa, rồi đọc median. Nó là O(m + n). Phỏng vấn yêu cầu O(log(m + n)): binary search trên số lượng số lấy từ list ngắn hơn để nửa trái của cả hai list cộng lại giữ đúng một nửa tổng số.',
    notes: [
      'Lấy trung bình thập phân: `/` của Python và JS luôn có thể cho số thập phân. `/` của PHP cho float khi chia không hết. Java `int / 2` sẽ bỏ mất `.5`, nên nó chia cho `2.0` để ép thành `double`.',
      'Java `merged[k++] = nums1[i++]` dùng giá trị của `k` và `i` trước rồi mới cộng 1 vào mỗi biến. Python không có `++`, nên nó viết hai bước trên hai dòng riêng.',
      '`if` bảo vệ trường hợp rỗng: `j == len(nums2)` được kiểm tra trước, nên `nums2[j]` không bao giờ bị đọc quá cuối. Cả bốn ngôn ngữ ngừng tính `or` / `||` ngay khi vế trái là true.',
    ],
  },
}
