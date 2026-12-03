import type { CodeReadingVi } from '../types'

export const HEAP_VI: Record<string, CodeReadingVi> = {
  'kth-largest-element-in-a-stream': {
    problem: 'Thiết kế class `KthLargest(k, nums)` nhận một luồng số. Mỗi lần gọi `add(val)` thêm một số và trả về số lớn thứ `k` trong những số đã thấy.',
    idea: 'Chỉ giữ `k` số lớn nhất trong một min-heap. Số nhỏ nhất trong chúng, ở đỉnh heap, chính là số lớn thứ `k` trên toàn bộ. Khi heap vượt quá `k` phần tử, bỏ phần tử nhỏ nhất.',
    notes: [
      'Heap ở từng ngôn ngữ: Python `heapq` (các hàm coi một list thường là min-heap), PHP `SplMinHeap` / `SplMaxHeap`, Java `PriorityQueue` (mặc định là min-heap). JS không có; LeetCode nạp sẵn `MinPriorityQueue`, còn JS thuần cần một class như cái ở cuối.',
      'Cùng ba thao tác ở mọi nơi: thêm (`heappush`, `push`, `insert`, `offer`), bỏ đỉnh (`heappop`, `pop`, `extract`, `poll`) và xem đỉnh (`heap[0]`, `peek`, `top`, `peek`).',
      'Python `heapq` không phải class: bạn gọi `heapq.heappush(self.heap, val)` và truyền list vào mỗi lần.',
    ],
  },
  'last-stone-weight': {
    problem: 'Bạn nhận cân nặng của một số viên đá. Mỗi lượt, đập hai viên nặng nhất vào nhau: nếu nặng bằng nhau cả hai bị phá hủy, ngược lại viên nhẹ hơn bị phá hủy và viên nặng hơn mất đi cân nặng của viên nhẹ. Trả về cân nặng của viên cuối cùng, hoặc `0` nếu không còn viên nào.',
    why: '8 và 7 → 1; 4 và 2 → 2; 2 và 1 → 1; 1 và 1 → 0; còn lại một viên nặng 1.',
    idea: 'Một max-heap luôn cho hai viên nặng nhất trong O(log n). Pop hai viên, push lại phần chênh lệch nếu nó khác không, và lặp lại tới khi còn tối đa một viên.',
    notes: [
      'Có max-heap: Python `heapq` chỉ làm min-heap, nên code lưu số âm và đổi dấu lại khi đọc. PHP có `SplMaxHeap`, Java truyền `Collections.reverseOrder()`, JS truyền comparator `(a, b) => b - a`.',
      'Python `heapq.heapify(list)` biến cả list thành heap trong O(n), nhanh hơn push từng phần tử một.',
      'Python `-heap[0] if heap else 0`: list rỗng được tính là false, nên câu này đọc là “phần tử đỉnh, hoặc 0 khi rỗng”.',
    ],
  },
  'k-closest-points-to-origin': {
    problem: 'Bạn nhận một list điểm `[x, y]` và một số `k`. Trả về `k` điểm gần gốc tọa độ `(0, 0)` nhất. Đáp án là duy nhất và có thể theo thứ tự bất kỳ.',
    why: 'Bình phương khoảng cách là 18, 26 và 20.',
    idea: 'Sắp xếp các điểm theo bình phương khoảng cách `x² + y²` và lấy `k` điểm đầu. Không cần căn bậc hai: nếu `a² < b²` thì `a < b` với khoảng cách. Một max-heap kích thước `k` cho O(n log k) khi `k` nhỏ hơn `n` rất nhiều.',
    notes: [
      'Sắp xếp theo một giá trị tính ra: Python truyền hàm `key`; JS, PHP và Java truyền comparator trả về số âm, không hoặc số dương.',
      'Arrow function PHP `fn($a, $b) => ...` đọc được `$dist` bên ngoài mà không cần `use`; một `function () use ($dist)` kiểu cũ thì cần.',
      'Java `Arrays.copyOfRange(points, 0, k)` là phép cắt; Python `points[:k]`, JS `slice(0, k)`, PHP `array_slice($points, 0, $k)`.',
      'Bản JS và Python sắp xếp tại chỗ list của người gọi. PHP sắp xếp một bản copy, vì array PHP được truyền theo giá trị.',
    ],
  },
  'kth-largest-element-in-an-array': {
    problem: 'Bạn nhận một list `nums` và một số `k`. Trả về phần tử lớn thứ `k` theo thứ tự đã sắp xếp (không phải phần tử khác nhau thứ `k`). Cố làm tốt hơn việc sắp xếp cả list.',
    idea: 'Cùng mẹo với Kth Largest in a Stream: giữ một min-heap gồm `k` số lớn nhất đã thấy. Sau khi đi hết các số, đỉnh của nó là đáp án. Quickselect là một lựa chọn khác, trung bình O(n).',
    notes: [
      'Để ý pattern “min-heap kích thước k cho k số lớn nhất”. Lúc đầu nó trông ngược; hãy đọc là “heap giữ những người thắng, và người thắng yếu nhất ngồi trên đỉnh”.',
      'Đáp án đúng đơn giản nhất là sắp xếp rồi lấy `nums[len(nums) - k]`. Trong phỏng vấn nói cách này trước rồi cải thiện là hoàn toàn ổn.',
    ],
  },
  'task-scheduler': {
    problem: 'Bạn nhận một list task CPU (các chữ cái) và thời gian chờ `n`: cùng một chữ phải cách nhau ít nhất `n` ô khác giữa hai lần chạy. Mỗi ô chạy một task hoặc để trống. Trả về số ô ít nhất để chạy hết mọi task.',
    why: '`A B idle A B idle A B`.',
    idea: 'Task xuất hiện nhiều nhất quyết định hình dạng. Với `maxCount` bản, bạn cần `maxCount - 1` khối đầy đủ dài `n + 1`, rồi một khối cuối chứa mọi task có số lần bằng mức cao nhất. Nếu có quá nhiều task khác nhau tới mức không cần ô trống nào, đáp án chỉ là số task. Mô phỏng bằng heap cho cùng đáp án nhưng dài hơn.',
    notes: [
      'Đếm phần tử: PHP có sẵn `array_count_values($tasks)`. Python có thể dùng `collections.Counter(tasks)`; bản này dùng dict thường để giống các ngôn ngữ kia.',
      'Đếm số phần tử khớp: Python `sum(1 for c in ... if ...)`, JS `filter(...).length`, PHP `count(array_filter(...))`, Java một vòng lặp.',
      'Java nhận task dạng `char[]`, nên nó đếm trong một `int[26]` đánh index theo `task - \'A\'`.',
    ],
  },
  'design-twitter': {
    problem: 'Thiết kế một Twitter nhỏ: `postTweet(userId, tweetId)`, `getNewsFeed(userId)` (10 tweet id mới nhất của user đó và những người họ follow, mới nhất trước), `follow(followerId, followeeId)` và `unfollow(followerId, followeeId)`.',
    idea: 'Gán cho mỗi tweet một timestamp tăng dần. Lưu tweet của mỗi user thành các cặp `(time, id)` và những người mỗi user follow thành một set. Với feed, gom tweet của user và những người họ follow, sắp xếp theo thời gian từ mới nhất, rồi lấy 10. Một heap merge list của các user sẽ tránh phải sắp xếp tất cả, nhưng bản này dễ đọc hơn.',
    notes: [
      'Hợp hai set: Python `set_a | {user_id}`. JS copy set bằng `new Set(...)` rồi thêm vào. PHP lưu followee dưới dạng key (`[$followee => true]`) và đọc chúng bằng `array_keys`. Java copy vào một `new HashSet<>(...)` rồi thêm vào.',
      'Xóa an toàn khi key có thể không có: Python `discard` (không lỗi nếu không có), JS optional chaining `?.delete(...)`, PHP `unset` (im lặng nếu không có), Java kiểm tra `null` trước.',
      'Nối cả một list: Python `extend`, JS `push(...list)`, PHP `array_push($feed, ...$list)`, Java `addAll`.',
      'Sắp xếp cặp: Python sắp xếp tuple theo phần tử đầu, rồi phần tử thứ hai, không cần comparator (`reverse=True` = mới nhất trước). Các ngôn ngữ kia tự so `b[0] - a[0]`.',
    ],
  },
  'find-median-from-data-stream': {
    problem: 'Thiết kế `MedianFinder` với `addNum(num)`, thêm một số từ một luồng, và `findMedian()`, trả về median của mọi số tới giờ (trung bình hai giá trị ở giữa khi số lượng là chẵn).',
    idea: 'Chia các số thành hai nửa. Một max-heap `low` giữ nửa nhỏ hơn và một min-heap `high` giữ nửa lớn hơn, `low` được phép nhiều hơn một phần tử. Mỗi số mới đi qua `low` vào `high`, và nếu `high` lớn hơn thì nó trả phần tử nhỏ nhất về lại. Median khi đó là đỉnh của `low`, hoặc trung bình của hai đỉnh.',
    notes: [
      'Lại là max-heap trong Python bằng số âm: mỗi lần push lưu `-num` và mỗi lần đọc đổi dấu lại bằng `-`. Đây là phần hay đọc sai nhất, nên đọc những dòng đó thật chậm.',
      'Java `/ 2.0` thay vì `/ 2`: cộng hai giá trị `Integer` rồi chia cho `2` sẽ bỏ mất `.5`.',
      'PHP khai báo kiểu trả về `: float`, nên trả về một đỉnh là số nguyên sẽ tự được đổi sang float (`2` thành `2.0`).',
    ],
  },
}
