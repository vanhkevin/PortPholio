import type { CodeReadingVi } from '../types'

export const ADVANCED_GRAPHS_VI: Record<string, CodeReadingVi> = {
  'reconstruct-itinerary': {
    problem: 'Bạn nhận một list vé máy bay `[from, to]`. Dùng mỗi vé đúng một lần, dựng lại toàn bộ chuyến đi. Chuyến đi luôn bắt đầu ở `"JFK"`. Nếu có nhiều chuyến đi hợp lệ, trả về chuyến đứng đầu theo thứ tự bảng chữ cái (so list sân bay từng từ một).',
    idea: 'Mỗi vé là một cạnh phải dùng đúng một lần: một Euler path (thuật toán Hierholzer). Sắp xếp các điểm đến của mỗi sân bay để lấy điểm nhỏ nhất trước. Từ một sân bay, cứ bay tiếp theo các vé chưa dùng; khi một sân bay hết vé, thêm nó vào route. Route được dựng ngược, nên đảo lại ở cuối. Điểm cụt được thêm vào trước, nên cách này vẫn dùng hết mọi vé.',
    notes: [
      'Sắp xếp ngược nghĩa là điểm đến nhỏ nhất nằm ở cuối, nơi `pop` rẻ. Python `sort(reverse=True)`, JS `sort().reverse()`, PHP `rsort`, Java `sort(Collections.reverseOrder())`.',
      'Python `defaultdict(list)` tạo list rỗng lần đầu một key được đọc, nên `graph[airport]` an toàn với sân bay không có vé đi. JS dùng `?? []`, PHP `!empty(...)` (không cảnh báo khi thiếu key), Java `getOrDefault`.',
      'Đảo ngược: Python `route[::-1]` tạo một bản copy đã đảo, PHP `array_reverse` cũng vậy. JS `route.reverse()` và Java `Collections.reverse(route)` đảo list tại chỗ.',
      'PHP `$graph[$src][] = $dst` tự tạo array bên trong ở lần dùng đầu; JS và Java phải tự tạo (`set(src, [])`, `computeIfAbsent`).',
    ],
  },
  'min-cost-to-connect-all-points': {
    problem: 'Bạn nhận các điểm `[x, y]` trên mặt phẳng. Nối hai điểm tốn chi phí bằng khoảng cách Manhattan `|x1 - x2| + |y1 - y2|`. Trả về tổng chi phí nhỏ nhất để nối mọi điểm, sao cho điểm nào cũng tới được mọi điểm khác.',
    idea: 'Đây là minimum spanning tree. Thuật toán Prim nuôi lớn một cây: với mỗi điểm ngoài cây, giữ chi phí rẻ nhất để nối nó vào (`dist`). Mỗi vòng, thêm điểm bên ngoài có `dist` nhỏ nhất, trả chi phí đó, và cập nhật các điểm còn lại dựa trên thành viên mới. Ở đây mọi cặp điểm đều là một cạnh, nên quét O(n²) đơn giản là lựa chọn nhanh nhất; không cần heap.',
    notes: [
      '“Chưa tới được”: Python `float("inf")` và JS `Infinity` là giá trị vô cực thật. PHP dùng `PHP_INT_MAX` và Java `Integer.MAX_VALUE` (int lớn nhất) để array vẫn toàn số nguyên.',
      'Điền array: Python `[x] * n`, JS `new Array(n).fill(x)`, PHP `array_fill(0, $n, x)`, Java `Arrays.fill(arr, x)` trên một array có sẵn (`new int[n]` bắt đầu bằng `0`).',
      'Giá trị tuyệt đối: Python và PHP có hàm `abs` thường; JS và Java dùng `Math.abs`.',
      'Python viết `for _ in range(n)` khi không dùng biến đếm; các ngôn ngữ kia vẫn đặt tên cho nó (`round`).',
    ],
  },
  'network-delay-time': {
    problem: 'Có `n` node mạng đánh số `1` tới `n`. `times[i] = [u, v, w]` nghĩa là tín hiệu từ `u` tới `v` sau `w` đơn vị thời gian. Một tín hiệu bắt đầu ở node `k`. Trả về thời gian cho tới khi mọi node đã nhận được nó, hoặc `-1` nếu có node không bao giờ nhận được.',
    idea: 'Thuật toán Dijkstra. Một min-heap giữ các cặp `(time, node)`, bắt đầu với `(0, k)`. Pop thời gian nhỏ nhất: lần đầu một node được pop là thời gian tới ngắn nhất của nó, nên lưu lại và push các hàng xóm với `time + w`. Node bị pop lại sau đó thì bỏ qua. Đáp án là thời gian lớn nhất đã lưu, nếu cả `n` node đều tới được.',
    notes: [
      'Min-heap ở từng ngôn ngữ: Python `heapq` trên list thường (tuple so theo phần tử đầu), Java `PriorityQueue` với hàm so sánh, JS class `Heap` nhỏ ở cuối. PHP `SplPriorityQueue` luôn cho priority lớn nhất ra trước, nên code insert `-time` để lấy ra thời gian nhỏ nhất.',
      'Tham số lambda trong `java` tên là `key` vì `k` đã là tham số của method: Java không cho lambda dùng lại một tên biến cục bộ.',
      'Giá trị lớn nhất trong một map: Python `max(best.values())`, JS `Math.max(...best.values())` (trải các giá trị thành tham số), PHP `max($best)` (dùng thẳng array được), Java `Collections.max(best.values())`.',
      'Bỏ qua node đã xong khi pop là “lazy deletion”: heap có thể còn giữ thời gian cũ, dài hơn của một node, và chúng chỉ đơn giản bị bỏ qua.',
    ],
  },
  'swim-in-rising-water': {
    problem: 'Bạn nhận một lưới `n × n` các độ cao khác nhau. Ở thời điểm `t`, mực nước là `t` và bạn bơi được giữa hai ô kề nhau (lên, xuống, trái, phải) nếu cả hai cao tối đa `t`; bơi không tốn thời gian. Trả về thời điểm sớm nhất bạn đi được từ ô trên trái tới ô dưới phải.',
    why: 'Đường nào cũng kết thúc ở ô cao `3`, nên bạn phải chờ tới `t = 3`.',
    idea: 'Chi phí của một đường là ô cao nhất trên đường, và ta muốn đường có ô cao nhất nhỏ nhất. Dijkstra với min-heap `(time, r, c)`, trong đó `time` = ô cao nhất trên đường đi tới giờ. Pop giá trị nhỏ nhất; đi sang ô kề tốn `max(time, độ cao của nó)`. Lần đầu ô dưới phải được pop, thời gian đó là đáp án.',
    notes: [
      'Một ô được đánh dấu `seen` khi được push, không phải khi pop. Ở đây điều đó an toàn: thời gian ra khỏi heap theo thứ tự tăng dần, nên lần push đầu tiên đã có `max(...)` nhỏ nhất có thể cho ô đó.',
      'PHP `SplPriorityQueue` giữ giá trị và priority riêng: `insert(value, priority)`. Python, JS và Java đặt priority bên trong giá trị làm phần tử đầu tiên.',
      'Python `heapq` so cả tuple, nên các thời gian bằng nhau được phân định bằng `r`, rồi `c`. Điều đó không bao giờ ảnh hưởng đáp án, nhưng nghĩa là mọi phần của tuple phải so sánh được.',
    ],
  },
  'alien-dictionary': {
    problem: 'Một ngôn ngữ ngoài hành tinh dùng chữ cái tiếng Anh thường theo một thứ tự chưa biết. Bạn nhận một list từ đã sắp xếp theo thứ tự đó. Trả về một chuỗi gồm mọi chữ cái xuất hiện, theo thứ tự khớp với list. Nếu list không thể sắp xếp theo thứ tự nào, trả về `""`. Thứ tự hợp lệ nào cũng được chấp nhận.',
    why: '"wrt" trước "wrf" cho t < f; "wrf" trước "er" cho w < e; "er" trước "ett" cho r < t; "ett" trước "rftt" cho e < r.',
    idea: 'So từng cặp từ đứng cạnh nhau. Vị trí đầu tiên chúng khác nhau cho bạn một luật: “chữ này đứng trước chữ kia”. Các luật đó tạo thành một graph, và một thứ tự hợp lệ là một topological sort (thuật toán Kahn, như ở Course Schedule). Có vòng nghĩa là không tồn tại thứ tự nào. Cũng không hợp lệ: một từ dài hơn đặt trước chính prefix của nó, như "abc" trước "ab".',
    notes: [
      'Chỉ chữ khác nhau đầu tiên của hai từ cạnh nhau mới cho biết điều gì đó. Các chữ sau nó không nói gì, vì vậy có `break`.',
      'Java `set.add(x)` trả về `false` nếu `x` đã có, nên một lời gọi vừa kiểm tra vừa thêm. Các ngôn ngữ kia kiểm tra trước để cùng một luật không bị đếm hai lần trong `needs`.',
      'PHP không có kiểu set: `$graph[$a][$b] = true` dùng key của array làm set, và `array_keys` liệt kê chúng. Ép kiểu `(string)` là thói quen an toàn: PHP biến key là chữ số như `"1"` thành int `1`.',
      'Tạo chuỗi kết quả: Python `"".join(order)`, JS `order.join(\'\')`, PHP `implode(\'\', $order)`, Java một `StringBuilder` (cộng vào một `String` Java trong vòng lặp sẽ tạo chuỗi mới mỗi lần).',
      'Python `{ch: set() for word in words for ch in word}` là một comprehension có hai phần `for`, đọc từ trái sang phải như các vòng lặp lồng nhau.',
    ],
  },
  'cheapest-flights-within-k-stops': {
    problem: 'Có `n` thành phố và một list chuyến bay `[from, to, price]`. Trả về giá rẻ nhất từ thành phố `src` tới thành phố `dst` với tối đa `k` điểm dừng ở giữa (tức tối đa `k + 1` chuyến bay). Trả về `-1` nếu không có đường như vậy.',
    why: '0 → 1 → 3 tốn 700. 0 → 1 → 2 → 3 rẻ hơn (400) nhưng cần 2 điểm dừng.',
    idea: 'Bellman-Ford, giới hạn `k + 1` vòng. `prices[city]` là chi phí rẻ nhất tìm được tới giờ khi dùng các chuyến bay ở những vòng trước. Mỗi vòng thử mọi chuyến bay một lần. Giá mới được ghi vào một bản copy, nên một vòng không bao giờ dùng một chuyến bay vừa được cải thiện trong chính vòng đó: sau vòng `r`, `prices` chỉ tính các đường có tối đa `r` chuyến bay.',
    notes: [
      'Copy array là dòng quan trọng nhất. Python `prices[:]`, JS `[...prices]`, Java `prices.clone()`. Trong PHP chỉ cần `$nextPrices = $prices` là đã copy, vì array PHP là giá trị; ở ba ngôn ngữ kia dòng đó chỉ tạo thêm một tên cho cùng một list.',
      'Kiểm tra `prices[u] != inf` quan trọng nhất ở Java và PHP: `Integer.MAX_VALUE + price` bị overflow thành số âm trong Java, và `PHP_INT_MAX + $price` thành float. Vô cực của Python và JS vẫn là vô cực, nhưng kiểm tra này giữ cả bốn giống nhau.',
      'Java có thể viết `java.util.Arrays.fill(...)` với tên package đầy đủ thay cho một dòng `import` ở đầu file.',
      'Sao không dùng Dijkstra thường? Nó tìm đường rẻ nhất nhưng bỏ qua giới hạn điểm dừng; một đường rẻ nhưng quá nhiều điểm dừng sẽ che mất một đường hợp lệ đắt hơn.',
    ],
  },
}
