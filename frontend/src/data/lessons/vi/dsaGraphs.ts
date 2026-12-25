import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_GRAPHS_VI: LessonVi = {
  title: 'Graphs',
  summary:
    'Graph là một tập các thứ và những kết nối giữa chúng: bạn bè, đường đi, môn học, các ô trên bản đồ. Học cách nhìn ra graph trong đề bài, rồi bốn công cụ giải được phần lớn các bài: DFS, BFS, topological order và union-find.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Chấm và đường nối: tìm ra graph trước',
        '[[graph|Graph]] có các **node** (các thứ) và các **cạnh** (các kết nối). Tree là một graph nhỏ gọn: có một root và không có vòng. Graph nói chung có thể có vòng, có nhiều phần tách rời và có cạnh một chiều.',
        '',
        '| bài toán | node | cạnh |',
        '| --- | --- | --- |',
        '| bạn bè | một người | hai người quen nhau (hai chiều) |',
        '| môn học | một môn | phải học trước (một chiều) |',
        '| bản đồ đất và nước | một ô | ô nằm ngay bên cạnh |',
        '| Word Ladder | một từ | khác nhau đúng một chữ cái |',
        '',
        'Đề bài thường cho bạn một list các cặp. Trước hết đổi nó thành [[adjacency list]]: với mỗi node là danh sách hàng xóm của nó. Nếu cạnh đi được hai chiều, thêm **cả hai** chiều.',
      ),
    },
    { type: 'code', caption: 'Bộ nhớ O(V + E): V node và E cạnh. Vòng lặp này gần như giống nhau trong mọi bài graph.' },
    {
      type: 'text',
      md: md(
        '## Thăm mọi thứ đúng một lần',
        'Đi giống như trong tree, thêm đúng một thứ: một set `seen`. Không có nó thì A → B → C → A sẽ chạy mãi.',
        '',
        'Một lượt đi chỉ tới được các node nối với điểm bắt đầu: một **component**. Để tìm hết, thử mọi node làm điểm bắt đầu và bỏ qua những node đã thấy. Mỗi node và mỗi cạnh chỉ được xử lý một số lần cố định, nên tổng cộng là **O(V + E)**, dù có hai vòng lặp lồng nhau.',
      ),
    },
    { type: 'code', caption: 'DFS với một list làm stack. Đổi `pop()` thành `popleft()` trên một deque thì nó là BFS.' },
    {
      type: 'text',
      md: md(
        '## Lưới cũng là graph',
        'Bạn không phải dựng gì cả: hàng xóm của `(r, c)` là bốn ô xung quanh, nếu chúng còn nằm trong lưới. Một hòn đảo là một component gồm các ô đất.',
        '',
        'Hai mẹo cho lưới:',
        '',
        '- Python dừng ở khoảng 1.000 lời gọi lồng nhau, mà một hòn đảo có thể có nhiều ô hơn thế. Dùng stack hoặc queue an toàn hơn đệ quy.',
        '- Đôi khi **bắt đầu từ viền** dễ hơn. “Vùng nào bị vây kín?” rất khó kiểm tra cho từng vùng. Thay vào đó, đi từ viền vào, đánh dấu những gì tới được, và phần còn lại là bị vây kín. Surrounded Regions và Pacific Atlantic Water Flow dùng ý tưởng này.',
      ),
    },
    { type: 'code', caption: 'Hồ là các ô nước (~) mà nước ở viền không tới được.' },
    {
      type: 'text',
      md: md(
        '## Ít bước nhất: BFS đi theo từng vòng',
        '[[bfs|BFS]] thăm mọi thứ cách 1 bước trước, rồi mọi thứ cách 2 bước, cứ thế tiếp. Vì vậy lần **đầu tiên** nó tới một node là lần dùng ít bước nhất. DFS có thể tới nơi bằng một đường vòng rất dài.',
        '',
        'Điều này chỉ đúng khi mọi bước có chi phí bằng nhau. Khi chi phí khác nhau, bạn cần Dijkstra, thuộc phần graph nâng cao.',
        '',
        '**Nhiều điểm bắt đầu cùng lúc**: với câu “cửa hàng gần nhất cách mỗi ngôi nhà bao xa?”, đừng tìm từ từng ngôi nhà. Đưa **mọi cửa hàng** vào queue ngay từ đầu, với khoảng cách 0. Các vòng lan ra từ tất cả cùng lúc, và mỗi ngôi nhà được cửa hàng gần nhất chạm tới trước. Rotting Oranges và Walls and Gates làm như vậy.',
      ),
    },
    { type: 'code', caption: 'Một lượt tìm, hai điểm bắt đầu. `dist` kiêm luôn vai trò của set `seen`.' },
    {
      type: 'text',
      md: md(
        '## Cái gì phải làm trước: topological order',
        'Với các cạnh một chiều “X trước Y”, bạn thường cần một thứ tự mà mọi mũi tên đều chỉ về phía trước. Đó là [[topological sort]]. Làm y như ngoài đời:',
        '',
        '1. Với mỗi node, đếm xem nó còn chờ bao nhiêu thứ (gọi là **in-degree**).',
        '2. Mọi thứ có số đếm 0 làm được ngay: đưa vào queue.',
        '3. Lấy một cái ra, và giảm số đếm của mọi thứ đang chờ nó. Số đếm nào về 0 thì vào queue.',
        '',
        'Nếu queue đã rỗng mà vẫn còn node, chúng đang chờ nhau theo vòng tròn. Vậy cùng đoạn code này trả lời luôn câu “có vòng không?”, chính là bài Course Schedule.',
      ),
    },
    { type: 'code', caption: 'Lần gọi thứ hai có một vòng: a cần c, c cần b, b cần a.' },
    {
      type: 'text',
      md: md(
        '## Union-find: hai thứ này có nối với nhau không?',
        'Đôi khi các cạnh tới lần lượt, và sau mỗi cạnh bạn hỏi “hai thứ này đã nối với nhau chưa?”. Mỗi lần chạy lại DFS thì chậm. [[union-find]] giữ một **trưởng nhóm** cho mỗi nhóm:',
        '',
        '- `find(x)`: đi theo parent lên tới trưởng nhóm. Cùng trưởng nhóm nghĩa là cùng nhóm.',
        '- `union(a, b)`: cho một trưởng nhóm trỏ tới trưởng nhóm kia.',
        '',
        'Nếu hai đầu đã có cùng trưởng nhóm thì cạnh mới khép lại một **vòng**. Đó là đáp án của Redundant Connection. Mỗi lần union thành công làm số nhóm giảm một, nên n node với n − 1 lần union thành công tạo thành một **tree**: liên thông và không có vòng.',
      ),
    },
    { type: 'code', caption: 'Dòng gán trong vòng lặp làm đường đi ngắn lại trong lúc đi, nên cả hai hàm gần như O(1).' },
    {
      type: 'text',
      md: md(
        '## Dùng công cụ nào?',
        '| câu hỏi | công cụ | chi phí |',
        '| --- | --- | --- |',
        '| Tới được những đâu? Có bao nhiêu nhóm? | DFS hoặc BFS | O(V + E) |',
        '| Ít bước nhất, mọi bước có chi phí bằng nhau | BFS | O(V + E) |',
        '| Khoảng cách tới điểm gần nhất trong nhiều điểm | BFS từ mọi điểm bắt đầu | O(V + E) |',
        '| Một thứ tự với “X trước Y”; có vòng không? | topological sort | O(V + E) |',
        '| Cạnh tới lần lượt: đã nối chưa? có vòng không? | union-find | gần O(1) mỗi cạnh |',
        '| Đường rẻ nhất, các bước có chi phí khác nhau | Dijkstra (graph nâng cao) | O(E log V) |',
        '',
        'Trong lưới, V là số hàng · số cột, và E khoảng gấp đôi số đó, nên O(V + E) đơn giản là O(số hàng · số cột).',
      ),
    },
    {
      type: 'callout',
      md: '**Python** có sẵn topological sort trong thư viện chuẩn: `graphlib.TopologicalSorter`. Nó báo lỗi `CycleError` khi có vòng. **Java**, **JavaScript** và **Go** không có thứ tương tự, và không ngôn ngữ nào ở đây có sẵn union-find, nên hãy luyện viết cả hai. Trong **JavaScript**, đừng dùng `array.shift()` cho một queue BFS lớn: mỗi lần gọi có thể phải dời mọi phần tử. Hãy giữ một index thay thế.',
    },
    {
      type: 'callout',
      md: 'Bắt đầu bằng mô hình: “Node là …, có cạnh khi …, cạnh đi một chiều / hai chiều.” Rồi nêu công cụ và lý do: “Tôi cần ít bước nhất và mọi bước có chi phí bằng nhau, nên dùng BFS.” Nói chi phí theo V và E, rồi nói V và E là gì trong bài này. Hỏi về vòng, về các phần tách rời và về input rỗng.',
    },
    {
      type: 'exercise',
      title: 'Khi nào mọi máy nối được với nhau?',
      prompt: 'Có `n` máy tính, đánh số từ 0, và chưa có dây nào. `links` là list các dây `(a, b)` theo thứ tự được cắm. Sau bao nhiêu dây thì máy nào cũng tới được mọi máy khác? Trả về -1 nếu điều đó không bao giờ xảy ra. Chỉ có một máy thì xem như đã nối sau 0 dây.',
      hint: 'Lúc đầu bạn có n nhóm. Dây nào làm số nhóm giảm đi, và dây nào không thay đổi gì?',
    },
    {
      type: 'exercise',
      title: 'Ổ khóa xe đạp',
      prompt: 'Một ổ khóa có 4 vòng với các số 0–9 và đang hiện `"0000"`. Một lần xoay làm **một vòng tăng hoặc giảm một**; sau 9 lại là 0. Nếu ổ khóa hiện một mã nằm trong `blocked`, nó bị kẹt. Trả về số lần xoay ít nhất để tới `target`, hoặc -1 nếu không thể.',
      hint: 'Đề không cho graph nào, nhưng vẫn có một graph: mỗi mã là một node. Hàng xóm của nó là những mã nào, và có bao nhiêu? Chữ “ít nhất” cho biết nên dùng cách tìm nào.',
    },
    {
      type: 'exercise',
      title: 'Cần bao nhiêu học kỳ?',
      prompt: 'Có `n` môn học, đánh số từ 0. Một cặp `(a, b)` trong `before` nghĩa là: phải học xong môn a ở một học kỳ **trước** môn b. Mỗi học kỳ được học bao nhiêu môn cũng được. Trả về số học kỳ ít nhất để học hết các môn, hoặc -1 nếu không thể.',
      hint: 'Mọi môn không chờ gì được học ở học kỳ đầu. Khi chúng xong, những môn nào giờ không còn chờ gì? Làm việc với cả nhóm một lần, như BFS theo từng tầng.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Vì sao tìm kiếm trên graph cần set `seen` còn trên tree thì không?', answer: 'Graph có thể có vòng và có nhiều đường tới cùng một node. Trong tree chỉ có một đường đi xuống mỗi node.' },
        { question: 'Topological sort không đưa ra đủ mọi node thì nghĩa là gì?', answer: 'Các node còn thiếu nằm trong một vòng, hoặc đang chờ thứ gì đó nằm trong vòng. Không có thứ tự hợp lệ nào.' },
      ],
    },
  ],
}
