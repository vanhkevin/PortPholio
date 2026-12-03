import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_TREES_VI: LessonVi = {
  title: 'Trees: DFS và BFS',
  summary:
    'Một tree là một node có các tree nhỏ hơn bên dưới, nên hầu hết đáp án về tree là các hàm đệ quy ngắn. Học hai cách duyệt tree: theo chiều sâu bằng đệ quy, theo chiều rộng bằng queue, và một quy tắc làm binary search tree chạy nhanh.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Thuật ngữ trước',
        'Một [[binary tree]] gồm các node; mỗi node có một giá trị và tối đa hai node con, `left` và `right`. Node trên cùng là **root**; node không có con là [[leaf]]. [[tree height|Chiều cao]] (hay độ sâu) là số node trên đường dài nhất từ root xuống một leaf.',
        '',
        'Ý tưởng then chốt: **mỗi node con là root của một tree nhỏ hơn**. Nên một câu hỏi về tree gần như luôn trả lời được dưới dạng “đáp án cho subtree trái + đáp án cho subtree phải + node này”: [[recursion|đệ quy]] với base case `node is None`.',
      ),
    },
    { type: 'code', caption: 'Tree dùng trong bài này, và độ sâu của nó với ba dòng đệ quy.' },
    {
      type: 'text',
      md: md(
        '## Depth-first search (DFS): ba thứ tự',
        '[[dfs|DFS]] đi sâu nhất có thể rồi mới quay lại. Khác biệt duy nhất giữa ba thứ tự là **khi nào** bạn xem chính node đó:',
        '',
        '| Thứ tự | Các bước | Cách dùng điển hình |',
        '| --- | --- | --- |',
        '| pre-order | node, trái, phải | sao chép hoặc in một tree, serialize nó |',
        '| in-order | trái, node, phải | một BST cho ra các giá trị **đã sắp xếp** |',
        '| post-order | trái, phải, node | đáp án cần các con trước: chiều cao, đường kính, xóa một thư mục |',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## Breadth-first search (BFS): từng tầng một',
        '[[bfs|BFS]] thăm root, rồi mọi node ở tầng dưới, rồi tầng tiếp theo. Nó dùng một **queue** (`collections.deque`, `popleft` O(1)). Để gom node theo tầng, đọc `len(queue)` ở đầu mỗi vòng: đúng chừng ấy node thuộc tầng hiện tại.',
        '',
        'BFS là lựa chọn tự nhiên cho các câu hỏi “tầng”, “gần nhất”, “độ sâu nhỏ nhất” hoặc “right side view”: nó tới các node gần nhất trước.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## DFS hay BFS?',
        '| | DFS (đệ quy hoặc stack) | BFS (queue) |',
        '| --- | --- | --- |',
        '| bộ nhớ | O(chiều cao): nhỏ với tree cân bằng | O(chiều rộng): tầng rộng nhất có thể là n / 2 node |',
        '| hợp với | đường đi, đáp án theo subtree, thứ tự BST | tầng, node gần nhất, đường đi ngắn nhất |',
        '| rủi ro | tree rất sâu chạm giới hạn đệ quy của Python (~1.000) | không có rủi ro về độ sâu |',
        '',
        'Cả hai thăm mỗi node một lần: **O(n) thời gian**. Với tree rất sâu, viết DFS bằng stack của riêng bạn (bài Stack): push `right`, rồi `left`, để `left` được pop trước.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Binary search tree',
        'Một [[binary search tree|BST]] thêm một quy tắc: **mọi thứ** trong subtree trái nhỏ hơn node, **mọi thứ** trong subtree phải lớn hơn. Khi đó việc tìm kiếm rẽ trái hoặc phải ở mỗi node: binary search trên tree, O(chiều cao).',
        '',
        '- Cân bằng (chiều cao ≈ log n): tìm, chèn và xóa là O(log n).',
        '- Không cân bằng, ví dụ chèn 1, 2, 3, 4, … theo thứ tự: tree thành một đường thẳng, O(n). Thư viện thật dùng tree tự cân bằng (red-black, AVL, B-tree).',
        '',
        'Để **kiểm tra** một BST, chỉ so node với hai con của nó là không đủ: hãy truyền xuống khoảng giá trị cho phép `(low, high)`.',
      ),
    },
    { type: 'code', caption: 'Trong `bad`, 4 nhỏ hơn 7 (cha của nó) nhưng cũng nhỏ hơn 5 (root): nó nằm sai phía.' },
    {
      type: 'text',
      md: md(
        '## Trả về một thứ, ghi nhớ một thứ khác',
        'Diameter of a Binary Tree: đường dài nhất giữa hai node bất kỳ (đếm bằng số cạnh). Đường đi qua một node là `height(left) + height(right)`. Vậy hàm đệ quy **trả về** chiều cao (thứ node cha cần) và **cập nhật** đường kính tốt nhất ở bên ngoài (bằng `nonlocal`). Dạng “trả về X, ghi lại Y” này giải được nhiều bài tree khó, như Binary Tree Maximum Path Sum.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: '**Java** có `TreeMap` / `TreeSet` và **C++** có `std::map` / `std::set`: BST cân bằng (red-black tree) với key đã sắp xếp và thao tác O(log n). **Python không có** trong thư viện chuẩn: `dict` là hash table, không có thứ tự theo key. Trong Python bạn dùng `sorted()`, `bisect` trên list đã sắp xếp, hoặc thư viện bên thứ ba `sortedcontainers`. Giới hạn đệ quy cũng khác: Java và C++ thường cho hàng nghìn lời gọi lồng nhau, Python dừng ở khoảng 1.000.',
    },
    {
      type: 'callout',
      md: 'Nói kế hoạch trong một câu: “Tôi giải cho subtree trái và phải, rồi kết hợp ở node này; base case: tree rỗng.” Rồi nói chi phí: **O(n) thời gian**, **O(h) bộ nhớ** cho đệ quy (h = chiều cao: log n nếu cân bằng, n trong trường hợp xấu nhất). Luôn thử tree rỗng và một node.',
    },
    {
      type: 'text',
      md: md(
        '## Bạn gặp tree ở đâu khi đi làm',
        '- File system: thư mục trong thư mục. Xóa một thư mục là một lượt duyệt post-order.',
        '- HTML DOM và tài liệu JSON là tree; React duyệt chúng để render trang.',
        '- Index của database là B-tree; query planner đọc tree, không đọc cả bảng.',
        '- Sơ đồ tổ chức, menu danh mục, luồng bình luận.',
      ),
    },
    {
      type: 'exercise',
      title: 'Maximum Depth of Binary Tree',
      prompt: 'Trả về số node trên đường dài nhất từ root xuống một leaf. Tree rỗng có độ sâu 0.',
      hint: 'Base case: `None` → 0. Ngược lại `1 + max(độ sâu bên trái, độ sâu bên phải)`.',
    },
    {
      type: 'exercise',
      title: 'Invert Binary Tree',
      prompt: 'Đổi chỗ con trái và con phải của **mọi** node (ảnh phản chiếu) và trả về root.',
      hint: 'Nếu node là None, trả về None. Ngược lại đổi chỗ: `root.left, root.right = invert(root.right), invert(root.left)`.',
    },
    {
      type: 'exercise',
      title: 'Binary Tree Level Order Traversal',
      prompt: 'Trả về các giá trị theo từng tầng, từ trái sang phải: một list các list. Dùng BFS với `deque`.',
      hint: 'Queue bắt đầu với root (nếu có). Mỗi vòng: `for _ in range(len(queue))`, pop trái, ghi lại, push các con của nó.',
    },
    {
      type: 'exercise',
      title: 'Validate Binary Search Tree',
      prompt: 'Trả về `True` nếu tree là BST hợp lệ: mọi giá trị trong subtree trái **nhỏ hơn** node, mọi giá trị trong subtree phải **lớn hơn** (không có trùng lặp).',
      hint: 'Truyền khoảng cho phép xuống: `check(node, low, high)`. Rẽ trái thì `high` thành `node.val`; rẽ phải thì `low` thành `node.val`.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Cách duyệt nào cho ra các giá trị của BST theo thứ tự đã sắp xếp?', answer: 'In-order: trái, node, phải.' },
        { question: 'Khi nào BFS là lựa chọn tốt hơn DFS?', answer: 'Cho các tầng hoặc node gần nhất / nông nhất: BFS tới chúng trước. DFS tốt hơn cho đường đi và đáp án theo subtree, và tốn ít bộ nhớ hơn với tree rộng.' },
        { question: 'Vì sao một BST có thể trở nên chậm?', answer: 'Nếu các giá trị được chèn theo thứ tự đã sắp xếp, nó thành một đường thẳng: chiều cao n, nên tìm kiếm là O(n). Tree cân bằng giữ chiều cao gần log n.' },
      ],
    },
  ],
}
