import type { CodeReadingVi } from '../types'

export const TREES_VI: Record<string, CodeReadingVi> = {
  'invert-binary-tree': {
    problem: 'Bạn nhận `root` của một binary tree: mỗi node có `val`, `left` và `right`. Lấy ảnh phản chiếu của tree (đổi chỗ mọi con trái và con phải) và trả về root của nó.',
    why: 'Tree được viết theo từng tầng, từ trái sang phải.',
    idea: 'Đệ quy: tree rỗng vẫn rỗng. Ngược lại đổi chỗ hai con của node, rồi đảo ngược mỗi subtree theo cùng cách. Mỗi node được thăm một lần.',
    notes: [
      'Class node được cho sẵn: `val`, `left`, `right`. Python `class TreeNode: def __init__(self, val=0, left=None, right=None)`, Java `class TreeNode { int val; TreeNode left, right; }`.',
      'Đổi chỗ hai giá trị: Python `a, b = b, a`, JS `[a, b] = [b, a]`, PHP `[$a, $b] = [$b, $a]`. Java không có cú pháp này và dùng một biến `temp`.',
      'Mọi hàm đệ quy trên tree đều bắt đầu bằng “base case”: làm gì với tree rỗng (`None` / `null`).',
    ],
  },
  'maximum-depth-of-binary-tree': {
    problem: 'Bạn nhận `root` của một binary tree. Trả về độ sâu lớn nhất của nó: số node trên đường dài nhất từ root xuống một leaf.',
    why: 'Đường `3 → 20 → 15` có 3 node. `null` đánh dấu một con không có.',
    idea: 'Độ sâu của một tree là 1 (root) cộng độ sâu lớn hơn của hai subtree. Tree rỗng có độ sâu 0.',
    notes: [
      'Bốn dòng ở mọi ngôn ngữ. Một bài tree đầu tiên tốt để so sánh: chỉ có `None` / `null`, `.` / `->` và `max` / `Math.max` thay đổi.',
      'Tree trên LeetCode được viết thành một list theo tầng như `[3, 9, 20, null, null, 15, 7]`; trang web tạo các node cho bạn trước khi gọi hàm.',
    ],
  },
  'diameter-of-binary-tree': {
    problem: 'Bạn nhận `root` của một binary tree. Trả về độ dài (tính bằng cạnh) của đường dài nhất giữa hai node bất kỳ. Đường đó không nhất thiết đi qua root.',
    why: 'Đường `4 → 2 → 1 → 3` có 3 cạnh.',
    idea: 'Với mỗi node, đường dài nhất rẽ tại nó là `height(left) + height(right)`. Một lượt depth-first search trả về chiều cao của mỗi subtree và, trên đường đi, cập nhật tổng tốt nhất từng thấy.',
    notes: [
      'Đổi một biến bên ngoài từ một hàm bên trong: Python cần `nonlocal best` (không có nó, `best = ...` sẽ tạo một biến cục bộ mới). Closure của JS đổi được trực tiếp. PHP truyền theo reference: `use (&$best)`. Java giữ nó trong một field của class.',
      'Hàm phụ trả về một thứ (chiều cao) nhưng cũng cập nhật một thứ khác (best). Pattern “trả về một giá trị, theo dõi đáp án toàn cục” này xuất hiện trong nhiều bài tree.',
    ],
  },
  'balanced-binary-tree': {
    problem: 'Bạn nhận `root` của một binary tree. Trả về `true` nếu, với mọi node, chiều cao của subtree trái và phải chênh nhau tối đa 1.',
    why: 'Ở root, phía trái có chiều cao 3 và phía phải 1.',
    idea: 'Tính chiều cao từ dưới lên. Nếu một subtree đã mất cân bằng, trả về giá trị đặc biệt `-1` lên tận trên thay vì một chiều cao, để cả phép kiểm tra chỉ là một lượt.',
    notes: [
      'Giá trị tuyệt đối: `abs(x)` trong Python và PHP, `Math.abs(x)` trong JS và Java.',
      'Ở đây hàm phụ không cần biến bên ngoài, nên PHP dùng một hàm thứ hai bình thường thay vì closure. Java biến nó thành method `private`.',
      'Dùng `-1` làm “thất bại” được vì chiều cao thật không bao giờ âm. Mẹo dùng giá trị đánh dấu này phổ biến ở cả bốn ngôn ngữ.',
    ],
  },
  'same-tree': {
    problem: 'Bạn nhận root của hai binary tree `p` và `q`. Trả về `true` nếu chúng có cùng hình dạng và cùng giá trị ở mọi node.',
    idea: 'Hai tree rỗng là giống nhau. Nếu chỉ một cái rỗng, hoặc giá trị root khác nhau, chúng không giống. Ngược lại cả hai subtree trái và cả hai subtree phải phải giống nhau.',
    notes: [
      'Thứ tự kiểm tra quan trọng: `p is None or q is None` đứng trước `p.val`, nên code không bao giờ đọc field của `null`.',
      'Python viết `and` / `or` bằng chữ; JS, PHP và Java dùng `&&` / `||`. Cả hai đều dừng sớm (“short-circuit”).',
    ],
  },
  'subtree-of-another-tree': {
    problem: 'Bạn nhận hai binary tree `root` và `subRoot`. Trả về `true` nếu có node nào của `root` có subtree bằng đúng `subRoot` (cùng hình dạng và giá trị, tới tận cùng).',
    idea: 'Thử mọi node của `root` làm điểm bắt đầu và so sánh bằng Same Tree. Trả về `true` ngay khi có một cái khớp.',
    notes: [
      'Hai hàm gọi lẫn nhau: trong Python, JS và PHP hàm phụ có thể được định nghĩa sau hàm dùng nó, vì tên được tra khi lời gọi chạy. Java hoàn toàn không quan tâm thứ tự method trong class.',
      'Tên tham số theo từng phong cách: `sub_root` trong Python, `subRoot` / `$subRoot` ở các ngôn ngữ kia.',
    ],
  },
  'lowest-common-ancestor-of-a-binary-search-tree': {
    problem: 'Bạn nhận root của một binary search tree (giá trị subtree trái nhỏ hơn node, giá trị subtree phải lớn hơn) và hai node `p` và `q` của nó. Trả về lowest common ancestor của chúng: node sâu nhất có cả hai trong subtree của nó (một node được tính là con cháu của chính nó).',
    idea: 'Bắt đầu ở root. Nếu cả hai giá trị nhỏ hơn, đáp án nằm trong subtree trái; nếu cả hai lớn hơn, trong subtree phải. Ngược lại chúng tách ra ở đây (hoặc một trong hai chính là node này), nên node này là đáp án. Không cần đệ quy.',
    notes: [
      'Hàm nhận các object node (`p`, `q`), không phải số bình thường, nên nó đọc `p.val` / `$p->val`.',
      'Kiểu PHP `TreeNode $root` (không có `?`) nghĩa là không cho phép null, còn kiểu trả về `?TreeNode` thì cho phép. Java không nói được điều này trong kiểu; object nào cũng có thể là null.',
      'Vòng lặp thay cho đệ quy: đi xuống một đường không cần stack, nên bộ nhớ là O(1).',
    ],
  },
  'binary-tree-level-order-traversal': {
    problem: 'Bạn nhận `root` của một binary tree. Trả về các giá trị theo từng tầng: một list các list, tầng trên cùng trước, mỗi tầng từ trái sang phải.',
    idea: 'Breadth-first search với một queue. Ở đầu mỗi vòng queue giữ đúng một tầng: đọc kích thước của nó, lấy ra chừng ấy node, ghi lại giá trị và thêm các con của chúng cho vòng sau.',
    notes: [
      'Các kiểu queue: Python `collections.deque` (`append` / `popleft`), PHP `SplQueue` (`enqueue` / `dequeue`), Java `Queue` tạo từ `LinkedList` (`add` / `poll`). JS không có queue, nên phiên bản này thay một array mới cho mỗi tầng thay vì xóa từ đầu.',
      'Đọc kích thước trước vòng lặp bên trong (`size = queue.size()`): queue lớn lên trong lúc bạn thêm các con, nên dùng kích thước đang thay đổi của nó sẽ trộn hai tầng. Python đọc `len(queue)` một lần khi `range` được tạo, nên an toàn.',
      'Kiểm tra truthy: `if node.left:` (Python), `if (node.left)` (JS, PHP). Java cần `!= null` tường minh; nó không bao giờ coi object là true/false.',
    ],
  },
  'binary-tree-right-side-view': {
    problem: 'Hãy tưởng tượng đứng ở bên phải một binary tree. Trả về các giá trị bạn thấy được từ trên xuống dưới: node cuối cùng của mỗi tầng.',
    idea: 'Cùng BFS theo từng tầng như Level Order Traversal; từ mỗi tầng chỉ giữ giá trị cuối cùng.',
    notes: [
      'So sánh với Level Order Traversal: chỉ một dòng thay đổi (giữ giá trị cuối thay vì cả tầng). Đọc cả một họ lời giải cạnh nhau là cách học pattern nhanh.',
      '`count($queue)` dùng được trên `SplQueue` của PHP vì nó implement `Countable`; `count` không chỉ dành cho array.',
    ],
  },
  'count-good-nodes-in-binary-tree': {
    problem: 'Một node là “tốt” nếu không node nào trên đường từ root xuống nó có giá trị lớn hơn. Trả về số node tốt trong tree.',
    why: 'Các node tốt là 3 (root), 4, 3 (dưới 1) và 5.',
    idea: 'Depth-first search mang theo giá trị lớn nhất đã thấy trên đường đi tới giờ. Một node là tốt nếu giá trị của nó ít nhất bằng giá trị lớn nhất đó. Truyền giá trị lớn nhất mới xuống các con.',
    notes: [
      'Truyền trạng thái xuống: `max_so_far` là một tham số, nên mỗi đường giữ bản sao riêng. Số được truyền theo giá trị ở cả bốn ngôn ngữ, nên một node con không thể đổi giá trị lớn nhất của cha nó.',
      'Biến một điều kiện thành 0 hoặc 1: Python `1 if cond else 0`, các ngôn ngữ kia `cond ? 1 : 0`.',
    ],
  },
  'validate-binary-search-tree': {
    problem: 'Bạn nhận `root` của một binary tree. Trả về `true` nếu nó là binary search tree hợp lệ: mọi giá trị trong subtree trái của một node nhỏ hơn node, và mọi giá trị trong subtree phải lớn hơn.',
    why: '`3` nằm trong subtree phải của `5` nhưng nhỏ hơn 5.',
    idea: 'Chỉ kiểm tra cha và con là không đủ. Truyền xuống một khoảng cho phép `(low, high)`: rẽ trái thì giá trị của node thành cận trên mới; rẽ phải thì nó thành cận dưới mới. “Không có cận” là `None` / `null`.',
    notes: [
      'Một số có thể vắng mặt: Python `int | None`, PHP `?int`, Java `Integer` (kiểu object, có thể là `null`; `int` thường thì không). Biến JS vốn đã chứa được `null`.',
      'Dùng `null` cho “không có cận” tránh phải chọn một số nhỏ nhất giả. Giá trị có thể thấp tới `int` nhỏ nhất, nên một con số đoán như `-1000000` sẽ sai.',
    ],
  },
  'kth-smallest-element-in-a-bst': {
    problem: 'Bạn nhận `root` của một binary search tree và một số `k`. Trả về giá trị nhỏ thứ `k` trong tree (đếm từ 1).',
    idea: 'Duyệt in-order (trái, node, phải) một binary search tree thăm các giá trị từ nhỏ nhất tới lớn nhất. Làm bằng một stack tường minh và dừng ở node thứ `k` được thăm.',
    notes: [
      'Đây là cách duyệt in-order dạng vòng lặp chuẩn; học hình dạng của nó một lần (“đi trái xa nhất có thể, pop, đi phải”) là bạn đọc được nó ở mọi ngôn ngữ.',
      'Đổi một tham số (`k -= 1`, `k--`) chỉ đổi bản sao cục bộ, điều đó ổn ở đây vì không ai bên ngoài cần giá trị cũ.',
    ],
  },
  'construct-binary-tree-from-preorder-and-inorder-traversal': {
    problem: 'Bạn nhận hai list giá trị của cùng một tree (mọi giá trị khác nhau): `preorder` (node, trái, phải) và `inorder` (trái, node, phải). Xây lại tree và trả về root của nó.',
    idea: 'Giá trị đầu tiên của `preorder` là root. Vị trí của nó trong `inorder` chia các giá trị thành subtree trái (trước nó) và subtree phải (sau nó). Xây bằng đệ quy: đọc giá trị preorder tiếp theo làm root của khoảng hiện tại, rồi xây khoảng trái của nó, rồi khoảng phải. Một map từ giá trị tới index inorder làm mỗi lần chia là O(1).',
    notes: [
      'Map giá trị → index: dict comprehension của Python `{value: i for i, value in enumerate(inorder)}`, JS `new Map(inorder.map((value, i) => [value, i]))`, PHP `array_flip($inorder)` (giá trị thành key), Java một vòng lặp với `put`.',
      'Biến đếm dùng chung `next_root`: Python `nonlocal`, JS closure, PHP `use (&$nextRoot)`, Java một field. Subtree trái phải được xây trước subtree phải, vì cả hai đọc biến đếm theo thứ tự preorder.',
      'Java `this.preorder = preorder` chép tham số vào field cùng tên; `this.` phân biệt hai cái.',
    ],
  },
  'binary-tree-maximum-path-sum': {
    problem: 'Một đường đi là bất kỳ chuỗi node nối với nhau nào (mỗi node dùng một lần); nó không cần đi qua root. Giá trị có thể âm. Trả về tổng lớn nhất có thể của một đường đi không rỗng.',
    why: 'Đường `15 → 20 → 7` có tổng 42.',
    idea: 'Với mỗi node, tính phần lợi “đi xuống” tốt nhất nó đưa được cho cha: giá trị của nó cộng phần lợi tốt hơn của hai con, trong đó phần lợi âm được coi là 0 (đơn giản là không đi đường đó). Trong lúc làm vậy, một đường đi cũng có thể rẽ tại node này: `value + left gain + right gain`. Theo dõi đường rẽ tốt nhất thấy ở bất kỳ đâu.',
    notes: [
      'Cùng dạng với Diameter of Binary Tree: trả một giá trị lên trên, theo dõi kết quả tốt nhất toàn cục ở bên ngoài. Nhận ra dạng quan trọng hơn ngôn ngữ.',
      '`best` bắt đầu ở `root.val`, không phải 0, vì mọi giá trị có thể âm và đường đi phải có ít nhất một node.',
      'Closure đệ quy: PHP phải liệt kê chính closure trong `use (&$gain)` để gọi được chính nó. Hàm bên trong của JS và Python gọi được chính nó bằng tên.',
    ],
  },
  'serialize-and-deserialize-binary-tree': {
    problem: 'Thiết kế một `Codec` có `serialize(root)`, biến một binary tree thành chuỗi, và `deserialize(data)`, biến chuỗi đó trở lại đúng tree ban đầu. Bạn tự chọn định dạng chuỗi.',
    idea: 'Ghi tree theo preorder (node, trái, phải) và đánh dấu mọi con vắng mặt bằng `N`. Vì các chỗ trống được ghi lại, chuỗi có đủ thông tin để xây lại đúng hình dạng: đọc các token theo cùng thứ tự, và `N` nghĩa là “không có node ở đây”.',
    notes: [
      'Tách và nối: Python `data.split(",")` / `",".join(parts)`, JS `split(\',\')` / `parts.join(\',\')`, PHP `explode(\',\', $data)` / `implode(\',\', $parts)`, Java `data.split(",")` / một `StringBuilder`.',
      'Python `",".join(parts)` được gọi trên ký tự phân cách, không phải trên list. JS và PHP để list làm chủ (`parts.join(\',\')`, `implode(\',\', $parts)`).',
      'Java `String.split` nhận một regular expression. Dấu phẩy thì an toàn, nhưng tách theo `"."` hoặc `"|"` sẽ cần escape (`"\\\\."`).',
      'JS dùng arrow function (`const write = (node) => {...}`) bên trong method; chúng nhìn thấy `parts` và `pos` từ method bao quanh, giống closure của Python.',
    ],
  },
}
