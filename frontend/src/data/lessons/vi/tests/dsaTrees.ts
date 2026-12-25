import type { TestVi } from '../types'

export const DSA_TREES_TEST_VI: TestVi = {
  choice: {
    'inorder-bst': {
      question: 'Cách duyệt nào cho ra các giá trị của binary search tree theo thứ tự đã sắp xếp?',
      options: ['In-order (trái, node, phải)', 'Pre-order (node, trái, phải)', 'Post-order (trái, phải, node)', 'Level order (BFS)'],
      explain: 'Mọi thứ bên trái một node đều nhỏ hơn và mọi thứ bên phải đều lớn hơn, nên “trái, node, phải” thăm các giá trị từ nhỏ tới lớn.',
    },
    'bfs-queue': {
      question: 'BFS trên tree dùng `collections.deque` với `popleft()`. Vì sao không dùng list với `pop(0)`?',
      options: ['`pop(0)` dịch mọi phần tử, mỗi lần O(n); `popleft()` là O(1)', '`pop(0)` trả về phần tử cuối, nên các node sẽ đi ra sai thứ tự so với lúc vào', 'List không chứa được node', 'Không có khác biệt'],
      explain: 'Queue lấy từ đầu. Trên list việc đó tốn O(n) mỗi lần pop, làm BFS thành O(n²) trên một tree lớn.',
    },
    'dfs-vs-bfs': {
      question: 'Minimum Depth of Binary Tree (đường ngắn nhất tới một leaf): vì sao BFS hợp?',
      options: ['Leaf đầu tiên mà BFS gặp là leaf nông nhất', 'BFS tốn ít bộ nhớ hơn DFS với mọi tree', 'DFS không tìm được leaf trong một tree không cân bằng', 'BFS sắp xếp các node'],
      explain: 'DFS phải duyệt cả tree mới chắc chắn; BFS có thể trả về ngay khi tìm thấy một leaf.',
    },
    'bst-rule': {
      question: 'Tree nào **không** phải BST hợp lệ?',
      options: ['Root 5, con trái 3, con phải 7, và 7 có con trái 4', 'Root 5, con trái 3, con phải 7, và node 7 có thêm một con phải là 9 của riêng nó', 'Root 5, con trái 3, con phải 7, và node 3 có thêm một con phải là 4 của riêng nó', 'Một node duy nhất 5'],
      explain: '4 nhỏ hơn 7 (ổn với cha của nó) nhưng nó nằm trong subtree **phải** của 5, nơi mọi giá trị phải lớn hơn 5. Chỉ kiểm tra cha và con sẽ bỏ sót điều này.',
    },
    'recursion-cost': {
      question: 'DFS đệ quy trên một tree n node và chiều cao h. Thời gian và bộ nhớ thêm?',
      options: ['O(n) thời gian, O(h) bộ nhớ cho call stack', 'O(h) thời gian, O(n) bộ nhớ', 'O(n log n) thời gian, O(1) bộ nhớ', 'O(n) thời gian, O(1) bộ nhớ'],
      explain: 'Mỗi node được thăm một lần. Ở bất kỳ thời điểm nào call stack giữ một frame cho mỗi tầng của đường đi hiện tại: h frame (log n nếu cân bằng, n nếu là đường thẳng).',
    },
    diameter: {
      question: 'Trong Diameter of Binary Tree, hàm đệ quy **trả về** gì, và **ghi lại** gì?',
      options: ['Nó trả về chiều cao và ghi lại đường kính lớn nhất', 'Nó trả về đường kính lớn nhất và ghi lại chiều cao của mọi node', 'Nó trả về số lượng node và ghi lại leaf nằm sâu nhất trong tree', 'Nó trả về một list các đường đi'],
      explain: 'Node cha cần chiều cao để đi tiếp; đường dài nhất có thể rẽ ở bất kỳ node nào, nên bạn ghi nó lại ở bên ngoài.',
    },
    'inorder-bst-b': {
      question: 'Để xóa một thư mục cùng mọi thư mục con, bạn thăm chúng theo thứ tự nào?',
      options: ['Post-order: xóa các con trước, rồi mới tới chính thư mục', 'Pre-order: xóa chính thư mục đó trước, rồi mới đi xuống xóa các thư mục con của nó', 'In-order: xóa nửa bên trái trước, rồi tới thư mục đó, rồi tới nửa bên phải', 'Level order'],
      explain: 'Một thư mục chỉ xóa được khi nó rỗng, nên các con của nó phải được xử lý trước.',
    },
    'bfs-queue-b': {
      question: 'Trong BFS theo tầng, vì sao đọc `len(queue)` ở đầu mỗi vòng?',
      options: ['Ở thời điểm đó queue giữ đúng các node của tầng hiện tại', 'Để biết tree còn lại bao nhiêu tầng nữa, và dừng vòng lặp khi không còn tầng nào', 'Để sắp xếp queue', 'Vì một deque tự thay đổi độ dài của chính nó mỗi khi bạn đọc nó trong vòng lặp'],
      explain: 'Các con được thêm trong vòng thuộc về tầng tiếp theo; số đếm cố định giữ các tầng tách biệt.',
    },
    'dfs-vs-bfs-b': {
      question: 'Một complete binary tree có 1.000.000 node. BFS cần bao nhiêu bộ nhớ cho queue ở tầng rộng nhất?',
      options: ['Khoảng 500.000 node: tầng cuối chiếm khoảng một nửa tree', 'Khoảng 20 node: BFS chỉ giữ đúng một node cho mỗi tầng của tree mà thôi', 'Một node', 'Khoảng 1.000 node'],
      explain: 'Trong một tree đầy, tầng dưới cùng giữ khoảng n / 2 node. DFS chỉ giữ khoảng 20 frame (chiều cao).',
    },
    'bst-rule-b': {
      options: ['False', 'True', 'None', '5'],
      explain: '6 lớn hơn 3 (cha của nó), nhưng nó nằm trong subtree **trái** của 5, nơi mọi thứ phải nhỏ hơn 5. Kiểm tra theo khoảng bắt được lỗi này.',
    },
    'recursion-cost-b': {
      question: 'DFS đệ quy của bạn crash với `RecursionError` trên một tree có hình đường thẳng dài 50.000 node. Cách sửa là gì?',
      options: ['Viết lại bằng stack của riêng bạn (một list) thay vì đệ quy', 'Dùng BFS với `pop(0)`', 'Sắp xếp các giá trị trong tree trước, để đệ quy không đi sâu tới như vậy nữa', 'Bắt lỗi đó, trả về 0, rồi gọi lại hàm một lần nữa trên cùng node đó'],
      explain: 'Python dừng ở khoảng 1.000 lời gọi lồng nhau. Vòng lặp với stack tường minh không có giới hạn đó.',
    },
    'diameter-b': {
      options: ['2', '3', '1', '0'],
      explain: 'Một đường thẳng 3 node: đường dài nhất đi 3 → 2 → 1, tức 2 cạnh. Đường kính đếm cạnh, chiều cao đếm node.',
    },
  },
  code: {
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
  },
  primers: {},
}
