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
        'Một node của [[binary tree]] có một giá trị và tối đa hai con, `left` và `right`. Node trên cùng là **root**; node không có con là [[leaf]]; [[tree height|chiều cao]] là số node trên đường dài nhất từ root đi xuống.',
        '',
        'Ý chính: **mỗi node con là root của một tree nhỏ hơn**. Nên phần lớn đáp án là “cây con trái + cây con phải + node này”: [[recursion|đệ quy]] với base case `node is None`.',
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
        '[[bfs|BFS]] thăm root, rồi lần lượt từng tầng, bằng một **queue** (`collections.deque`, `popleft` O(1)). Để gom theo tầng, đọc `len(queue)` ở đầu mỗi vòng. Dùng cho “tầng”, “gần nhất”, “độ sâu nhỏ nhất”, “nhìn từ bên phải”.',
      ),
    },
    { type: 'code' },
    {
      type: 'text',
      md: md(
        '## DFS hay BFS?',
        '| | DFS (đệ quy hoặc stack) | BFS (queue) |',
        '| --- | --- | --- |',
        '| bộ nhớ | O(chiều cao) | O(chiều rộng), tới n / 2 |',
        '| hợp với | đường đi, đáp án theo cây con, thứ tự BST | các tầng, node gần nhất |',
        '| rủi ro | giới hạn đệ quy của Python (~1.000) | không có vì độ sâu |',
        '',
        'Cả hai đều **O(n) thời gian**. Với tree rất sâu, viết DFS bằng stack của riêng bạn: push `right`, rồi `left`.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Binary search tree',
        'Một [[binary search tree|BST]]: **mọi thứ** bên trái nhỏ hơn, **mọi thứ** bên phải lớn hơn. Tìm kiếm đi trái hoặc phải ở mỗi node: O(chiều cao), tức O(log n) khi cân bằng nhưng O(n) khi các giá trị được chèn theo thứ tự (tree thành một đường thẳng).',
        '',
        'Để **kiểm tra** một BST, so một node với các con của nó là chưa đủ: truyền khoảng cho phép `(low, high)` xuống dưới.',
      ),
    },
    { type: 'code', caption: 'Trong `bad`, 4 nhỏ hơn 7 (cha của nó) nhưng cũng nhỏ hơn 5 (root): nó nằm sai phía.' },
    {
      type: 'text',
      md: md(
        '## Trả về một thứ, ghi nhớ một thứ khác',
        'Diameter of a Binary Tree: đường dài nhất đi qua một node là `height(left) + height(right)`. Hàm **trả về** chiều cao (thứ node cha cần) và **ghi lại** đường kính tốt nhất ở bên ngoài (`nonlocal`). Cùng dạng này giải Binary Tree Maximum Path Sum.',
      ),
    },
    { type: 'code' },
    {
      type: 'callout',
      md: '`TreeMap` / `TreeSet` của **Java** và `std::map` / `std::set` của **C++** là BST cân bằng với key đã sắp xếp và thao tác O(log n). **Python không có**: `dict` là hash table. Dùng `sorted()`, `bisect`, hoặc thư viện ngoài `sortedcontainers`.',
    },
    {
      type: 'callout',
      md: 'Hãy nói: “Tôi giải cho cây con trái và phải, rồi kết hợp ở node này; base case: tree rỗng.” Chi phí: **O(n) thời gian**, **O(h) bộ nhớ** (h = log n nếu cân bằng, n trong trường hợp xấu nhất). Thử tree rỗng và tree một node.',
    },
    {
      type: 'exercise',
      title: 'Invert Binary Tree',
      prompt: 'Đổi chỗ con trái và con phải của **mọi** node (ảnh phản chiếu) và trả về root.',
      hint: 'Nếu node là None, trả về None. Ngược lại đổi chỗ: `root.left, root.right = invert(root.right), invert(root.left)`.',
    },
    {
      type: 'exercise',
      title: 'Nhìn tree từ bên phải',
      prompt: 'Bạn nhìn tree từ phía **bên phải**. Trả về các giá trị bạn thấy, từ trên xuống dưới: mỗi tầng một giá trị.',
      hint: 'Đi từng tầng với `deque`. Nhìn từ bên phải thì bạn thấy node nào của mỗi tầng? Cẩn thận: nó có thể là một con **trái** khi phía bên phải ngắn hơn.',
    },
    {
      type: 'exercise',
      title: 'Tổng một khoảng trong BST',
      prompt: 'Trả về tổng mọi giá trị nằm từ `low` tới `high` (tính cả hai đầu) trong một **BST**. Đừng đi vào các subtree không thể chứa giá trị như vậy: test cuối có gài bẫy ở đó.',
      hint: 'Nếu `root.val < low` thì mọi thứ bên trái đều quá nhỏ, nên chỉ bên phải mới có ích. Quy tắc tương tự với `high` là gì? Nếu giá trị nằm trong khoảng thì cả hai bên đều có ích.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Cách duyệt nào cho các giá trị của BST theo thứ tự đã sắp xếp?', answer: 'In-order: trái, node, phải.' },
        { question: 'Vì sao một BST có thể bị chậm?', answer: 'Chèn các giá trị theo thứ tự đã sắp xếp làm nó thành một đường thẳng, nên tìm kiếm đi qua O(n) node. Tree cân bằng sửa được điều đó.' },
      ],
    },
  ],
}
