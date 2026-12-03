import type { TestVi } from '../types'

export const DSA_TREES_TEST_VI: TestVi = {
  choice: {
    'tree-depth': {
      options: ['3', '2', '4', '5'],
      explain: 'Đường dài nhất từ root tới leaf là 1 → 2 → 4: ba node. Đệ quy trả về 1 + độ sâu lớn hơn của hai node con.',
    },
    orders: {
      options: ['[1, 2, 4, 5, 3]', '[4, 2, 5, 1, 3]', '[4, 5, 2, 3, 1]', '[1, 2, 3, 4, 5]'],
      explain: 'Pre-order: node trước, rồi toàn bộ subtree trái, rồi subtree phải.',
    },
    'inorder-bst': {
      question: 'Cách duyệt nào cho ra các giá trị của binary search tree theo thứ tự đã sắp xếp?',
      options: ['In-order (trái, node, phải)', 'Pre-order (node, trái, phải)', 'Post-order (trái, phải, node)', 'Level order (BFS)'],
      explain: 'Mọi thứ bên trái một node đều nhỏ hơn và mọi thứ bên phải đều lớn hơn, nên “trái, node, phải” thăm các giá trị từ nhỏ tới lớn.',
    },
    'bfs-queue': {
      question: 'BFS trên tree dùng `collections.deque` với `popleft()`. Vì sao không dùng list với `pop(0)`?',
      options: ['`pop(0)` dịch mọi phần tử, mỗi lần O(n); `popleft()` là O(1)', '`pop(0)` trả về phần tử cuối', 'List không chứa được node', 'Không có khác biệt'],
      explain: 'Queue lấy từ đầu. Trên list việc đó tốn O(n) mỗi lần pop, làm BFS thành O(n²) trên một tree lớn.',
    },
    'bfs-print': {
      options: ['[[1], [2, 3], [4, 5]]', '[[1], [2, 3, 4, 5]]', '[[1, 2, 3], [4, 5]]', '[1, 2, 3, 4, 5]'],
      explain: 'Mỗi vòng xử lý đúng `len(queue)` node, tức tầng hiện tại, và thêm tầng tiếp theo vào cuối.',
    },
    'dfs-vs-bfs': {
      question: 'Minimum Depth of Binary Tree (đường ngắn nhất tới một leaf): vì sao BFS hợp?',
      options: ['BFS tới các node theo từng tầng, nên leaf đầu tiên nó gặp là leaf nông nhất: nó có thể dừng sớm', 'BFS tốn ít bộ nhớ hơn DFS với mọi tree', 'DFS không tìm được leaf', 'BFS sắp xếp các node'],
      explain: 'DFS phải duyệt cả tree mới chắc chắn; BFS có thể trả về ngay khi tìm thấy một leaf.',
    },
    'bst-rule': {
      question: 'Tree nào **không** phải BST hợp lệ?',
      options: ['Root 5, con trái 3, con phải 7, và 7 có con trái 4', 'Root 5, trái 3, phải 7', 'Root 5, trái 3, và 3 có con phải 4', 'Một node duy nhất 5'],
      explain: '4 nhỏ hơn 7 (ổn với cha của nó) nhưng nó nằm trong subtree **phải** của 5, nơi mọi giá trị phải lớn hơn 5. Chỉ kiểm tra cha và con sẽ bỏ sót điều này.',
    },
    'bst-cost': {
      question: 'Bạn chèn 1, 2, 3, …, 1000 vào một BST thường, theo thứ tự đó. Giờ một lần tìm kiếm tốn bao lâu?',
      options: ['O(n): mọi node chỉ có con phải, nên tree là một đường thẳng cao 1000', 'O(log n)', 'O(1)', 'O(n log n)'],
      explain: 'Tốc độ BST phụ thuộc chiều cao. Chèn theo thứ tự đã sắp xếp tạo ra hình dạng tệ nhất. Tree cân bằng (red-black, AVL) giữ chiều cao khoảng log n.',
    },
    'recursion-cost': {
      question: 'DFS đệ quy trên một tree n node và chiều cao h. Thời gian và bộ nhớ thêm?',
      options: ['O(n) thời gian, O(h) bộ nhớ cho call stack', 'O(h) thời gian, O(n) bộ nhớ', 'O(n log n) thời gian, O(1) bộ nhớ', 'O(n) thời gian, O(1) bộ nhớ'],
      explain: 'Mỗi node được thăm một lần. Ở bất kỳ thời điểm nào call stack giữ một frame cho mỗi tầng của đường đi hiện tại: h frame (log n nếu cân bằng, n nếu là đường thẳng).',
    },
    diameter: {
      question: 'Trong Diameter of Binary Tree, hàm đệ quy **trả về** gì, và **ghi lại** gì?',
      options: ['Nó trả về chiều cao của subtree; nó ghi lại `chiều cao trái + chiều cao phải` tốt nhất tới giờ', 'Nó trả về đường kính và ghi lại chiều cao', 'Nó trả về số node', 'Nó trả về một list các đường đi'],
      explain: 'Node cha cần chiều cao để đi tiếp; đường dài nhất có thể rẽ ở bất kỳ node nào, nên bạn ghi nó lại ở bên ngoài.',
    },
    invert: {
      options: ['[1, 3, 2, 5, 4]', '[1, 2, 4, 5, 3]', '[3, 1, 2, 5, 4]', '[1, 3, 2, 4, 5]'],
      explain: 'Đảo ngược đổi chỗ các con của mọi node: 3 giờ ở bên trái, và các con của 2 bị đổi chỗ (5, rồi 4).',
    },
    'lca-bst': {
      question: 'Lowest Common Ancestor của `p` và `q` trong một **BST**: khi nào bạn dừng ở node hiện tại?',
      options: ['Khi p và q nằm ở hai phía khác nhau của nó (hoặc một trong hai chính là node đó)', 'Khi node là leaf', 'Khi cả hai đều nhỏ hơn node', 'Chỉ ở root'],
      explain: 'Nếu cả hai nhỏ hơn, đáp án nằm trong subtree trái; cả hai lớn hơn thì subtree phải. Node đầu tiên nơi chúng tách ra là đáp án: O(h).',
    },
    'tree-depth-b': {
      options: ['6', '5', '3', '4'],
      explain: 'Cùng dạng đệ quy, nhưng cộng thay vì lấy max: 1 cho node cộng kích thước của cả hai subtree.',
    },
    'orders-b': {
      options: ['[4, 5, 2, 3, 1]', '[1, 2, 4, 5, 3]', '[4, 2, 5, 1, 3]', '[5, 4, 3, 2, 1]'],
      explain: 'Post-order: subtree trái, subtree phải, rồi chính node. Root luôn đứng cuối.',
    },
    'inorder-bst-b': {
      question: 'Để xóa một thư mục cùng mọi thư mục con, bạn thăm chúng theo thứ tự nào?',
      options: ['Post-order: xóa các con trước, rồi mới tới chính thư mục', 'Pre-order: thư mục trước', 'In-order', 'Level order'],
      explain: 'Một thư mục chỉ xóa được khi nó rỗng, nên các con của nó phải được xử lý trước.',
    },
    'bfs-queue-b': {
      question: 'Trong BFS theo tầng, vì sao đọc `len(queue)` ở đầu mỗi vòng?',
      options: ['Ở thời điểm đó queue giữ đúng các node của tầng hiện tại', 'Để dừng vòng lặp sớm', 'Để sắp xếp queue', 'Vì deque không có `empty()`'],
      explain: 'Các con được thêm trong vòng thuộc về tầng tiếp theo; số đếm cố định giữ các tầng tách biệt.',
    },
    'bfs-print-b': {
      options: ['[1, 3, 5]', '[1, 2, 4]', '[1, 3, 6]', '[4, 5]'],
      explain: 'Right side view: node **cuối** của mỗi tầng. Tầng 2 là [2, 3], tầng 3 là [4, 5].',
    },
    'dfs-vs-bfs-b': {
      question: 'Một complete binary tree có 1.000.000 node. BFS cần bao nhiêu bộ nhớ cho queue ở tầng rộng nhất?',
      options: ['Khoảng 500.000 node: tầng cuối chiếm khoảng một nửa tree', 'Khoảng 20 node', 'Một node', 'Khoảng 1.000 node'],
      explain: 'Trong một tree đầy, tầng dưới cùng giữ khoảng n / 2 node. DFS chỉ giữ khoảng 20 frame (chiều cao).',
    },
    'bst-rule-b': {
      options: ['False', 'True', 'None', '5'],
      explain: '6 lớn hơn 3 (cha của nó), nhưng nó nằm trong subtree **trái** của 5, nơi mọi thứ phải nhỏ hơn 5. Kiểm tra theo khoảng bắt được lỗi này.',
    },
    'bst-cost-b': {
      question: 'Trong một BST **cân bằng** có 1.000.000 giá trị, một lần tìm kiếm xem khoảng bao nhiêu node?',
      options: ['Khoảng 20', 'Khoảng 1.000', 'Khoảng 500.000', 'Đúng 1'],
      explain: 'Chiều cao của tree cân bằng khoảng log₂ n ≈ 20, và một lần tìm kiếm đi theo một đường từ root.',
    },
    'recursion-cost-b': {
      question: 'DFS đệ quy của bạn crash với `RecursionError` trên một tree có hình đường thẳng dài 50.000 node. Cách sửa là gì?',
      options: ['Viết lại bằng stack của riêng bạn (một list) thay vì đệ quy', 'Dùng BFS với `pop(0)`', 'Sắp xếp tree trước', 'Bắt lỗi và trả về 0'],
      explain: 'Python dừng ở khoảng 1.000 lời gọi lồng nhau. Vòng lặp với stack tường minh không có giới hạn đó.',
    },
    'diameter-b': {
      options: ['2', '3', '1', '0'],
      explain: 'Một đường thẳng 3 node: đường dài nhất đi 3 → 2 → 1, tức 2 cạnh. Đường kính đếm cạnh, chiều cao đếm node.',
    },
    'invert-b': {
      question: 'Đảo ngược một binary tree n node: thời gian và bộ nhớ thêm?',
      options: ['O(n) thời gian, O(h) bộ nhớ cho đệ quy', 'O(log n) thời gian, O(1) bộ nhớ', 'O(n²) thời gian', 'O(n) thời gian, O(n²) bộ nhớ'],
      explain: 'Mỗi node được thăm một lần và hai con của nó được đổi chỗ. Call stack giữ một frame cho mỗi tầng.',
    },
    'lca-bst-b': {
      options: ['6', '2', '8', '4'],
      explain: '2 < 6 < 8: chúng tách ra ở root, nên 6 là lowest common ancestor.',
    },
  },
  code: {
    'average-levels': {
      title: 'Average of Levels',
      prompt: 'Trả về giá trị trung bình của các node trên mỗi tầng, từ trên xuống, dưới dạng số thực. Dùng BFS.',
      hint: 'Template theo tầng; với mỗi tầng cộng các giá trị và chia cho số node của tầng đó.',
    },
    'symmetric-tree': {
      title: 'Symmetric Tree',
      prompt: 'Trả về `True` nếu tree là ảnh phản chiếu của chính nó qua trục giữa.',
      hint: 'Viết `mirror(a, b)`: cả hai None → True; một cái None → False; ngược lại giá trị bằng nhau và `mirror(a.left, b.right)` và `mirror(a.right, b.left)`.',
    },
  },
  explain: {
    'dfs-bfs-explain': {
      question: '“DFS hay BFS?” Giải thích mỗi cách duyệt tree thế nào, dùng gì, bộ nhớ của nó, và một bài mà mỗi cách là lựa chọn tốt hơn.',
      points: [
        'DFS đi sâu trước: đệ quy (call stack) hoặc stack tường minh; pre/in/post order',
        'BFS đi theo từng tầng với một queue (deque)',
        'Cả hai O(n) thời gian; bộ nhớ DFS O(chiều cao), bộ nhớ BFS O(tầng rộng nhất)',
        'BFS: tầng, right side view, độ sâu nhỏ nhất; nó có thể dừng ở leaf đầu tiên',
        'DFS: tổng đường đi, đáp án theo subtree (chiều cao, đường kính), in-order trên BST; tree sâu → DFS dạng vòng lặp',
      ],
      answer: 'Depth-first search đi theo một nhánh tới tận cùng rồi mới quay lại, bằng đệ quy (call stack nhớ chỗ quay về) hoặc bằng stack của riêng tôi. Tùy lúc tôi xử lý node, đó là pre-order, in-order hay post-order. Breadth-first search thăm tree theo từng tầng bằng một queue, một `deque`, và đọc `len(queue)` ở đầu mỗi vòng cho tôi đúng một tầng. Cả hai thăm mỗi node một lần, nên đều O(n) thời gian. DFS giữ một đường đi trong bộ nhớ, O(chiều cao); BFS giữ cả một tầng, có thể khoảng n / 2 node trong một tree đầy. Tôi chọn BFS cho câu hỏi về tầng (level order, right side view) và cho “gần nhất” hoặc độ sâu nhỏ nhất, vì nó tới các node nông trước và có thể dừng sớm. Tôi chọn DFS khi đáp án được xây từ các subtree, như chiều cao, đường kính hay tổng đường đi, và cho duyệt in-order trên BST. Với một tree rất sâu trong Python tôi viết DFS bằng stack tường minh để tránh giới hạn đệ quy.',
    },
    'bst-explain': {
      question: 'Binary search tree là gì, làm sao kiểm tra một tree là BST hợp lệ, và vì sao một BST có thể trở nên chậm?',
      points: [
        'Quy tắc: mọi giá trị trong subtree trái < node < mọi giá trị trong subtree phải',
        'Tìm kiếm rẽ trái hoặc phải ở mỗi node: O(chiều cao)',
        'Kiểm tra bằng cách truyền khoảng cho phép (low, high) xuống đệ quy; chỉ so với các con là sai',
        'Hoặc: duyệt in-order phải tăng nghiêm ngặt',
        'Chèn theo thứ tự đã sắp xếp biến nó thành đường thẳng (chiều cao n, O(n)); tree cân bằng (red-black, AVL, B-tree) giữ chiều cao ~log n',
      ],
      answer: 'Binary search tree là một binary tree với một quy tắc: mọi thứ trong subtree trái của một node nhỏ hơn node, và mọi thứ trong subtree phải lớn hơn. Nhờ đó, một lần tìm kiếm so với node rồi rẽ trái hoặc phải, giống binary search, nên tốn O(chiều cao). Để kiểm tra một tree hợp lệ, chỉ so mỗi node với hai con của nó là không đủ: một giá trị nằm sâu trong subtree phải vẫn có thể nhỏ hơn root. Tôi truyền một khoảng cho phép xuống: root có thể là bất kỳ giá trị nào, rẽ trái thì giới hạn trên thành giá trị của node, rẽ phải thì giới hạn dưới thành giá trị đó, và mọi node phải nằm hẳn trong khoảng của nó. Một cách khác là duyệt in-order, phải cho ra các giá trị tăng nghiêm ngặt. Điểm yếu là hình dạng: nếu tôi chèn giá trị theo thứ tự đã sắp xếp, mọi node chỉ có con phải, chiều cao thành n và tìm kiếm thành O(n). Đó là lý do hệ thống thật dùng tree tự cân bằng (red-black tree trong `TreeMap` của Java, B-tree trong index của database) giữ chiều cao gần log n.',
    },
  },
  primers: {},
}
