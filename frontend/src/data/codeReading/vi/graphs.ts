import type { CodeReadingVi } from '../types'

export const GRAPHS_VI: Record<string, CodeReadingVi> = {
  'number-of-islands': {
    problem: 'Bạn nhận một lưới gồm `"1"` (đất) và `"0"` (nước). Một đảo là một nhóm ô đất nối với nhau theo chiều lên, xuống, trái hoặc phải. Đếm số đảo.',
    why: 'Ba ô ở góc trên trái chạm nhau; ô ở góc dưới phải đứng riêng.',
    idea: 'Đi qua mọi ô. Khi gặp đất, đó là một đảo mới: cộng một, rồi “nhấn chìm” cả đảo bằng DFS (biến mọi ô đất nối với nó thành nước) để không bao giờ đếm lại.',
    notes: [
      'Các ô chứa chữ, không phải số. Java dùng `char` với nháy đơn: `grid[r][c] == \'1\'`. Viết `"1"` (một String) ở đó sẽ không compile. Trong PHP, `\'1\'` và `"1"` là cùng một chuỗi.',
      'Tác dụng phụ: Python, JS và Java sửa lưới của người gọi. PHP `array $grid` là bản copy, nên lưới của người gọi giữ nguyên (closure vẫn cần `&$grid` để sửa bản copy đó).',
      'Kiểm tra “ngoài lưới hoặc không phải đất” đứng đầu, nên mỗi lời gọi cứ thử cả bốn ô kề mà không cần tự kiểm tra biên.',
      'Một lưới toàn đất rất lớn có thể đệ quy sâu hơn giới hạn mặc định 1000 lời gọi của Python (`RecursionError`). Một vòng lặp với stack hoặc queue tự quản lý tránh được điều đó.',
    ],
  },
  'max-area-of-island': {
    problem: 'Bạn nhận một lưới gồm `1` (đất) và `0` (nước). Diện tích một đảo là số ô đất của nó (các ô nối lên, xuống, trái hoặc phải). Trả về diện tích lớn nhất, hoặc `0` nếu không có đất.',
    idea: 'Giống đếm đảo, nhưng DFS trả về một số: diện tích từ một ô là `1` cộng diện tích từ bốn ô kề. Đất đã đi qua thành `0`, nên không ô nào bị đếm hai lần. Giữ kết quả lớn nhất.',
    notes: [
      'Số lớn hơn trong hai số: Python `max(a, b)` và PHP `max($a, $b)` là hàm thường; JS và Java dùng `Math.max`. `Math.max` của Java nhận đúng hai giá trị, các ngôn ngữ kia nhận bao nhiêu cũng được.',
      'Method Java cũng cần lưới, nên nó được lưu vào một field (`this.grid = grid`). Python, JS và PHP dùng hàm lồng bên trong thấy được biến bên ngoài (PHP liệt kê chúng trong `use`).',
      'Gọi `area` trên nước hoặc ô đã đi qua chỉ trả về `0`, nên vòng lặp ngoài gọi được trên mọi ô mà không cần `if`.',
    ],
  },
  'clone-graph': {
    problem: 'Bạn nhận một node của một graph vô hướng liên thông. Mỗi node có một giá trị và một list hàng xóm. Trả về một bản deep copy: các node mới với cùng giá trị và cùng kết nối, không dùng chung node nào với bản gốc.',
    why: 'Node 1 nối với 2 và 4, node 2 với 1 và 3, và cứ thế: một hình vuông. Bản copy có cùng hình dạng, làm từ các node mới.',
    idea: 'DFS với một map “node cũ → bản copy của nó”. Khi tới một node đã có trong map, trả về bản copy của nó (điều này chặn vòng lặp). Ngược lại tạo bản copy, đưa nó vào map trước, rồi clone mọi hàng xóm và thêm vào list của bản copy.',
    notes: [
      'Dùng object làm key của map: `dict` Python, `Map` JS và `HashMap` Java đều so object thường theo danh tính (cùng một object trong bộ nhớ), đúng thứ ta cần. Một object JS thường `{}` sẽ biến key thành chuỗi `"[object Object]"`, nên phải là `Map`.',
      'Key của array PHP chỉ có thể là int hoặc chuỗi, nên code dùng `spl_object_id($old)`, một số riêng cho mỗi object còn sống.',
      'Bản copy được đưa vào map trước khi clone các hàng xóm. Nếu thêm sau, một vòng (1 → 2 → 1) sẽ đệ quy mãi mãi.',
      'Object được truyền bằng handle ở cả bốn ngôn ngữ: `$copy->neighbors[] = ...` trong PHP sửa node thật, khác với array PHP.',
    ],
  },
  'walls-and-gates': {
    problem: 'Bạn nhận một lưới phòng: `-1` là tường, `0` là cổng, và `2147483647` là phòng trống. Điền tại chỗ vào mỗi phòng trống số bước tới cổng gần nhất (đi lên, xuống, trái hoặc phải). Phòng không tới được cổng nào giữ nguyên `2147483647`.',
    why: 'INF = 2147483647. Số bước được đếm từ cổng ở góc trên phải.',
    idea: 'Breadth-first search (BFS) từ mọi cổng cùng lúc. Đưa mọi cổng vào queue, rồi lặp lại: lấy một ô và gán cho mỗi ô kề còn trống “khoảng cách của tôi + 1”. BFS tới các ô theo thứ tự khoảng cách, nên giá trị ghi đầu tiên là ngắn nhất; phòng đã có số thì không bao giờ bị đổi nữa.',
    notes: [
      'Queue ở từng ngôn ngữ: Python `collections.deque` (`append` / `popleft`), PHP `SplQueue` (`enqueue` / `dequeue`), Java `ArrayDeque` (`add` / `poll`). JS không có, nên nó giữ một array và một index `head`; `queue.shift()` cũng chạy nhưng dời mọi phần tử, chậm với queue lớn.',
      '`2147483647` là int 32-bit lớn nhất, Java gọi nó là `Integer.MAX_VALUE`. Int của Python không có giới hạn trên, nên code chỉ viết thẳng con số.',
      'Sửa lưới của người gọi: PHP cần `array &$rooms` (theo tham chiếu). Không có `&`, PHP điền vào một bản copy và người gọi không thấy thay đổi. Ba ngôn ngữ kia vốn đã dùng chung object lưới.',
      'Một ô trong queue là một cặp: tuple `(r, c)` trong Python, một array nhỏ trong JS, PHP và Java. Python và JS tách nó trong một dòng (`r, c = ...`, `const [r, c] = ...`), PHP với `[$r, $c] = ...`, Java đọc `cell[0]` và `cell[1]`.',
    ],
  },
  'rotting-oranges': {
    problem: 'Bạn nhận một lưới: `0` là ô trống, `1` là cam tươi, `2` là cam hỏng. Mỗi phút, mỗi quả cam hỏng làm hỏng những quả cam tươi bên cạnh (lên, xuống, trái, phải). Trả về số phút cho tới khi không còn cam tươi, hoặc `-1` nếu có quả không bao giờ hỏng.',
    idea: 'BFS theo từng vòng, mỗi vòng là một phút. Bắt đầu với mọi quả cam hỏng. Mỗi vòng, mọi quả trong list hiện tại làm hỏng các hàng xóm còn tươi, và những quả đó thành list cho vòng sau. Đếm số cam tươi lúc đầu và trừ đi khi chúng hỏng: nếu cuối cùng vẫn còn quả tươi, trả về `-1`.',
    notes: [
      'Hai list thay vì một queue: `rotten` là phút này, `next_rotten` là phút sau. Nhờ đó đếm phút dễ dàng và không cần kiểu queue ở ngôn ngữ nào.',
      '“else if” được viết ba kiểu: Python `elif`, PHP `elseif` (một từ; `else if` cũng được), JS và Java `else if`.',
      '“List có rỗng không?”: Python `while rotten` và PHP `while ($rotten && ...)` coi list rỗng là false. Trong JS array rỗng là truthy, nên phải kiểm tra `rotten.length > 0`; Java cần `!rotten.isEmpty()`.',
      'Biểu thức điều kiện “nếu… thì”: Python `a if cond else b` đặt điều kiện ở giữa; các ngôn ngữ kia viết `cond ? a : b`.',
    ],
  },
  'pacific-atlantic-water-flow': {
    problem: 'Bạn nhận một lưới độ cao. Thái Bình Dương chạm cạnh trên và cạnh trái, Đại Tây Dương chạm cạnh dưới và cạnh phải. Nước mưa chảy từ một ô sang ô kề (lên, xuống, trái, phải) có độ cao bằng hoặc thấp hơn. Trả về mọi ô `[r, c]` mà từ đó nước tới được cả hai đại dương.',
    why: 'Ô (0,0) chỉ tới được Thái Bình Dương: các ô kề của nó cao hơn.',
    idea: 'Nghĩ ngược lại: bắt đầu từ đại dương và leo lên. DFS từ mọi ô ở cạnh Thái Bình Dương, chỉ đi sang ô kề cao bằng hoặc cao hơn, và đánh dấu những ô tới được. Làm tương tự với Đại Tây Dương. Các ô được cả hai lượt đánh dấu là đáp án.',
    notes: [
      'Tạo lưới 2 chiều toàn `false`: Java `new boolean[rows][cols]` (vốn đã toàn `false`), PHP `array_fill` hai lần. Python cần comprehension: `[[False] * cols] * rows` sẽ lặp lại cùng một object hàng, nên đánh dấu một ô là đánh dấu cả cột. JS có cùng cái bẫy với `new Array(rows).fill(new Array(cols))`, nên nó dùng `Array.from` với một hàm.',
      'PHP `array_fill(0, $rows, array_fill(...))` an toàn vì array PHP được copy theo giá trị: mỗi hàng là một bản copy riêng.',
      'Closure PHP nhận `array &$seen` theo tham chiếu, nên dấu đánh bên trong tới được `$pacific` và `$atlantic`. Không có `&`, mỗi lời gọi sẽ đánh dấu một bản copy bỏ đi.',
      'Một điều kiện dài chia thành hai dòng: Python cần ngoặc tròn bao quanh (hoặc `\\` ở cuối dòng); các ngôn ngữ kia không quan tâm xuống dòng bên trong `if (...)`.',
    ],
  },
  'surrounded-regions': {
    problem: 'Bạn nhận một bảng gồm `"X"` và `"O"`. Đổi tại chỗ mọi `"O"` bị `"X"` bao quanh hoàn toàn thành `"X"`. Một `"O"` nằm ở cạnh, hoặc nối (lên, xuống, trái, phải) với một `"O"` ở cạnh, là an toàn và giữ nguyên.',
    why: '`O` ở giữa bị bao kín; `O` ở góc nằm trên cạnh.',
    idea: 'Tìm các ô an toàn thay vì các ô bị bắt. DFS từ mọi `"O"` ở cạnh và đánh dấu cả vùng của nó là `"S"` (safe). Rồi một lượt qua bảng: `"O"` còn lại bị bắt và thành `"X"`, mọi `"S"` trở lại `"O"`.',
    notes: [
      'Hàm PHP nhận `array &$board`, nên bảng của người gọi được sửa tại chỗ như ở ba ngôn ngữ kia. Bên trong, closure cũng cần `use (&$board)`: hai `&` riêng, mỗi cái cho một lần chuyển giao.',
      'Java so giá trị `char` bằng `==` và nháy đơn (`\'O\'`). Với giá trị `String` Java cần `.equals(...)`, vì `==` trên object so danh tính.',
      'Dùng dấu thứ ba `"S"` tránh được một lưới “visited” riêng: chính bảng ghi nhớ những gì đã kiểm tra.',
    ],
  },
  'course-schedule': {
    problem: 'Có `numCourses` môn học, đánh số từ `0` tới `numCourses - 1`. Mỗi cặp `[a, b]` trong `prerequisites` nghĩa là “học `b` trước `a`”. Trả về `true` nếu bạn học xong được mọi môn.',
    why: 'Môn nào cũng cần môn kia trước: một vòng.',
    idea: 'Topological sort (thuật toán Kahn). Đếm cho mỗi môn còn cần bao nhiêu môn. Môn không cần gì là sẵn sàng. Lấy một môn sẵn sàng, “học xong” nó, và giảm số đếm của mọi môn đang chờ nó; môn nào về `0` thì thành sẵn sàng. Nếu học xong mọi môn, không có vòng.',
    notes: [
      'Tách từng cặp: Python `for course, before in ...`, JS `for (const [course, before] of ...)`, PHP `foreach (... as [$course, $before])`. Java không tách được, nên nó đọc `pair[0]` và `pair[1]`.',
      'Một list các list rỗng: Python `[[] for _ in range(n)]`, JS `Array.from({ length: n }, () => [])`, PHP `array_fill(0, $n, [])`, Java một vòng lặp `graph.add(new ArrayList<>())`. Java `new int[n]` cho sẵn các số 0.',
      'Thuật toán Kahn đúng với mọi thứ tự lấy môn sẵn sàng, nên một stack đơn giản (`pop` từ cuối) là đủ. Phần lớn bài giải dùng queue; cả hai đều đúng.',
      'PHP `$graph[$before][] = $course` thêm thẳng vào array bên trong. Trong Java bạn phải `get` list bên trong trước: `graph.get(before).add(course)`.',
    ],
  },
  'course-schedule-ii': {
    problem: 'Cùng bối cảnh với Course Schedule: `numCourses` môn và các cặp `[a, b]` nghĩa là “học `b` trước `a`”. Trả về một thứ tự học được mọi môn, hoặc list rỗng nếu không thể. Thứ tự hợp lệ nào cũng được chấp nhận.',
    why: '`[0,1,2,3]` cũng đúng.',
    idea: 'Giống hệt Course Schedule (thuật toán Kahn), nhưng ghi lại mỗi môn ngay lúc học nó. List đó là một thứ tự hợp lệ. Nếu nó không chứa đủ mọi môn, đã có vòng: trả về list rỗng.',
    notes: [
      'Java trả về `int[]`, một array kích thước cố định, nên nó tạo sẵn `new int[numCourses]` và điền bằng một bộ đếm (`order[taken++] = before`). Các ngôn ngữ kia cho list lớn dần và kiểm tra độ dài ở cuối.',
      '`order[taken++] = before` dùng giá trị cũ của `taken` làm index, rồi cộng một. `++taken` sẽ cộng trước. Python không có `++`.',
      'Kết quả rỗng: Python và JS `[]`, PHP `[]`, Java `new int[0]` (array dài 0, không phải `null`).',
    ],
  },
  'graph-valid-tree': {
    problem: 'Bạn nhận `n` node đánh số `0` tới `n - 1` và một list cạnh vô hướng `edges`. Trả về `true` nếu các cạnh này tạo thành một cây hợp lệ: mọi node liên thông, và không có vòng.',
    idea: 'Một cây có `n` node có đúng `n - 1` cạnh, nên kiểm tra điều đó trước. Rồi dùng Union-Find: mỗi node bắt đầu ở nhóm riêng, và mỗi cạnh gộp hai nhóm. Nếu một cạnh nối hai node đã cùng nhóm, nó khép một vòng. `n - 1` cạnh và không có vòng nghĩa là mọi thứ liên thông.',
    notes: [
      'List `[0, 1, ..., n-1]`: Python `list(range(n))`, JS `Array.from({ length: n }, (_, i) => i)`, PHP `range(0, $n - 1)` (`range` của PHP tính cả điểm cuối, `range` của Python thì không), Java một vòng lặp.',
      '`parent[x] = parent[parent[x]]` là “path halving”: mỗi bước làm một node trỏ tới ông của nó, nên các lần gọi `find` sau tốn ít bước hơn.',
      'Closure PHP dùng `&$parent` vì `find` sửa array (path halving). Không có `&`, thay đổi sẽ mất sau mỗi lời gọi, kết quả vẫn đúng nhưng chậm hơn.',
      'Python và JS gán được hai tên cùng lúc (`root_a, root_b = ...`); PHP và Java dùng hai dòng.',
    ],
  },
  'number-of-connected-components-in-an-undirected-graph': {
    problem: 'Bạn nhận `n` node đánh số `0` tới `n - 1` và một list cạnh vô hướng `edges`. Trả về graph có bao nhiêu thành phần liên thông (các nhóm node nối với nhau tách rời).',
    why: 'Các nhóm `{0, 1, 2}` và `{3, 4}`.',
    idea: 'Union-Find. Bắt đầu với `n` nhóm, mỗi node một nhóm. Với mỗi cạnh, tìm nhóm của từng đầu. Nếu khác nhau, gộp chúng lại và số nhóm giảm một. Nếu giống nhau, cạnh đó không đổi gì.',
    notes: [
      'Cùng Union-Find với Graph Valid Tree: hàm `find` được chép y nguyên. Học một lần rồi dùng lại.',
      'DFS từ mọi node chưa đi qua cũng được: mỗi lần bắt đầu DFS là một thành phần mới. Union-Find không cần adjacency list, chỉ cần các cạnh.',
      'PHP `!==` và JS `!==` so sánh không tự đổi kiểu; Java `!=` trên hai giá trị `int` là phép so số bình thường.',
    ],
  },
  'redundant-connection': {
    problem: 'Một cây với các node `1` tới `n` bị thêm một cạnh, nên giờ nó có đúng một vòng. Bạn nhận `n` cạnh. Trả về một cạnh có thể bỏ để phần còn lại lại là một cây; nếu có nhiều cạnh như vậy, trả về cạnh xuất hiện cuối cùng trong list.',
    idea: 'Union-Find, thêm cạnh theo thứ tự. Cạnh đầu tiên có hai đầu đã cùng nhóm khép vòng, nên nó là đáp án. Mọi cạnh trước nó đều cần thiết, và nó là cạnh cuối của vòng trong list.',
    notes: [
      'Node bắt đầu từ `1`, nên `parent` có `n + 1` ô và ô `0` không bao giờ dùng. PHP `range(0, count($edges))` cho đúng `n + 1` số vì `range` của PHP tính cả điểm cuối.',
      'Java trả về chính array `edge`; các ngôn ngữ kia tạo một cặp mới `[a, b]`. Ở đây cả hai đều ổn vì không ai sửa nó sau đó.',
      '`return []` ở cuối không bao giờ chạy với input hợp lệ (luôn có một vòng), nhưng ngôn ngữ nào cũng cần return ở cuối hàm: Java không compile nếu thiếu.',
    ],
  },
  'word-ladder': {
    problem: 'Bạn nhận `beginWord`, `endWord` và một list từ được phép, tất cả cùng độ dài. Mỗi bước bạn đổi đúng một chữ cái, và từ mới phải có trong list. Trả về số từ trong chuỗi ngắn nhất từ `beginWord` tới `endWord` (tính cả hai đầu), hoặc `0` nếu không có.',
    why: '"hit" → "hot" → "dot" → "dog" → "cog".',
    idea: 'BFS, mỗi bước một tầng. Từ mỗi từ trong tầng hiện tại, thử mọi vị trí và mọi chữ `a`–`z`. Mỗi từ mới còn trong set được đưa vào tầng sau và bị xóa khỏi set, nên không bao giờ đi qua hai lần. Tầng mà `endWord` xuất hiện cho ra độ dài.',
    notes: [
      'Một set chuỗi: Python `set(...)`, JS `new Set(...)`, Java `new HashSet<>(...)`. PHP không có kiểu set, nên `array_flip` biến các từ thành key của array và `isset` / `unset` đóng vai “contains” / “remove”.',
      'Java `words.remove(candidate)` trả về `true` nếu từ có ở đó, nên nó kiểm tra và xóa trong một lời gọi. `remove` của Python báo lỗi với phần tử không có (`discard` thì không), nên Python kiểm tra bằng `in` trước.',
      'Cắt chuỗi: Python `word[:i]` và `word[i + 1:]`, JS `slice`, PHP `substr`, Java `substring`. Java so chuỗi bằng `.equals`, không bao giờ `==`.',
      'Lặp qua các chữ cái: Java `for (char ch = \'a\'; ch <= \'z\'; ch++)` chạy được vì `char` là một số; PHP `range(\'a\', \'z\')` tạo ra các chữ; Python và JS lặp qua chuỗi `"abc...z"`.',
    ],
  },
}
