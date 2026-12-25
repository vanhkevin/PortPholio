import type { TestVi } from '../types'

export const DSA_GRAPHS_TEST_VI: TestVi = {
  choice: {
    'gr-model': {
      question: 'Một app có 1 triệu người dùng, mỗi người khoảng 200 bạn. Vì sao không lưu một bảng có một ô cho mỗi **cặp** người dùng?',
      options: ['Nó có 10¹² ô, và gần như ô nào cũng trống', 'Nó không thể hiện được tình bạn hai chiều', 'Kiểm tra hai người có là bạn không sẽ tốn O(n)', 'Phải dựng lại cả bảng sau mỗi lần có thêm bạn mới'],
      explain: 'Adjacency list cần khoảng 200 triệu mục, ít hơn 5.000 lần. Bảng kiểm tra một cặp rất nhanh, O(1), nhưng ở đây nó quá lớn.',
    },
    'gr-visited': {
      question: 'BFS của bạn đánh dấu đã thấy khi node **ra khỏi** queue, và bỏ qua nó nếu đã có dấu. Hậu quả là gì?',
      options: ['Kết quả đúng, nhưng node vào queue nhiều lần', 'Một số node tới được nhưng không bao giờ được thăm', 'Việc tìm kiếm không bao giờ dừng khi graph có vòng', 'Mọi khoảng cách đều dài hơn một bước'],
      explain: 'Trước khi node ra khỏi queue, hàng xóm nào cũng thêm nó lần nữa. Trong graph nhiều cạnh, queue có thể dài tới E mục. Hãy đánh dấu ngay khi đưa vào.',
    },
    'gr-bfs': {
      question: 'Bạn cần **ít lần bấm nhất** để đi từ một trang web sang trang khác. Bạn chọn cách tìm nào, và vì sao?',
      options: ['BFS: tới mỗi trang bằng đường ngắn nhất trước', 'DFS: nó đi sâu, nên tới trang cần tìm sớm hơn', 'DFS: nó tìm ra cùng đường đi và tốn ít bộ nhớ hơn', 'Cách nào cũng được: cả hai thăm mỗi trang đúng một lần'],
      explain: 'BFS thăm mọi trang cách 1 lần bấm, rồi 2 lần bấm, cứ thế tiếp. DFS cũng thăm hết các trang, nhưng đường nó tìm ra có thể là một đường vòng rất dài.',
    },
    'gr-topo': {
      question: 'Topological sort cho 5 việc kết thúc với queue rỗng và chỉ có 3 việc trong kết quả. Bạn biết được gì?',
      options: ['Có một vòng, nên 2 việc kia không thể bắt đầu', 'Hai việc kia không nối gì với 3 việc đầu', 'Hai việc kia làm trước được, theo thứ tự nào cũng được', 'Queue đã bắt đầu với sai việc'],
      explain: 'Một việc vào queue khi nó không còn chờ gì. Việc không có kết nối nào thì ngay từ đầu đã không chờ gì, nên chỉ có vòng mới giữ các việc ở ngoài.',
    },
    'gr-union': {
      question: 'Các cạnh được thêm lần lượt. Với một cạnh mới, `find` trả về **cùng một trưởng nhóm** cho cả hai đầu. Cạnh này làm gì?',
      options: ['Khép lại một vòng', 'Gộp hai nhóm thành một', 'Thêm một node mới vào nhóm', 'Cho nhóm một trưởng nhóm mới'],
      explain: 'Cùng trưởng nhóm nghĩa là đã có đường đi giữa hai đầu. Thêm một cạnh nữa giữa chúng tạo ra đường thứ hai: một vòng.',
    },
    'gr-tool': {
      question: 'Bạn tìm chuyến đi rẻ nhất giữa hai thành phố, và mỗi chuyến bay có giá khác nhau. Vì sao BFS thông thường là sai?',
      options: ['Nó tìm ít chuyến bay nhất, không phải giá thấp nhất', 'Nó không dùng được trên một graph có chứa vòng', 'Nó chỉ chạy đúng nếu mọi chuyến bay đều có hai chiều', 'Nó đúng, nhưng tốn quá nhiều bộ nhớ'],
      explain: 'Hai chuyến rẻ có thể tốn ít tiền hơn một chuyến bay thẳng. BFS đếm số cạnh. Khi chi phí khác nhau, dùng Dijkstra.',
    },
    'gr-model-b': {
      question: 'Đường đi được hai chiều, nhưng bạn dựng adjacency list chỉ với `graph[a].append(b)` cho mỗi đường `(a, b)`. Chuyện gì sai?',
      options: ['Tìm từ b có thể không thấy a', 'Mỗi đường được lưu hai lần, nên tốn gấp đôi bộ nhớ', 'Việc tìm kiếm đi vòng tròn và không bao giờ kết thúc', 'Không sao: BFS dùng mỗi đường theo cả hai chiều'],
      explain: 'Đoạn code đã dựng ra đường một chiều. Với cạnh hai chiều, thêm cả `graph[b].append(a)`.',
    },
    'gr-visited-b': {
      options: ['2', '1', '5', '3'],
      explain: '0, 1 và 2 nối với nhau, 3 và 4 cũng vậy. Vòng lặp ngoài chỉ bắt đầu một lượt đi mới cho node mà chưa lượt nào trước đó tới được.',
    },
    'gr-bfs-b': {
      options: ['[0, 1, 2, 2, 1, 0, 1]', '[0, 1, 2, 3, 4, 0, 1]', '[0, 1, 2, 3, 4, 5, 6]', '[5, 4, 3, 2, 1, 0, 1]'],
      explain: 'Các ngôi nhà 0 tới 6 nằm trên một hàng, và việc tìm bắt đầu cùng lúc ở 0 và 5. Mỗi nhà nhận khoảng cách tới điểm bắt đầu gần hơn.',
    },
    'gr-topo-b': {
      question: '“wake” đứng trước “dress” và “coffee”, và cả hai việc này đứng trước “leave”. Thứ tự nào hợp lệ?',
      options: ['wake, coffee, dress, leave', 'wake, coffee, leave, dress', 'dress, wake, coffee, leave', 'coffee, dress, wake, leave'],
      explain: 'Mọi mũi tên phải chỉ về phía trước. “dress” và “coffee” không phụ thuộc nhau, nên việc nào trước cũng được.',
    },
    'gr-union-b': {
      question: '10 máy tính chưa có dây nào. Bạn thêm 7 dây, và mỗi dây nối hai nhóm **khác nhau**. Còn lại bao nhiêu nhóm?',
      options: ['3', '7', '2', '4'],
      explain: 'Lúc đầu có 10 nhóm, và mỗi lần union thành công làm bớt một nhóm: 10 − 7 = 3.',
    },
    'gr-tool-b': {
      question: 'Một bản đồ có đất và nước. Làm sao tìm mọi ô nước **không** nối với viền?',
      options: ['Một lượt tìm từ mọi ô nước ở viền; ô nào bị sót là đáp án', 'Mỗi ô nước một lượt tìm, để xem nó có đi tới được viền không', 'Sắp xếp các ô nước theo khoảng cách tới viền', 'Đếm số ô đất quanh mỗi ô nước; đủ bốn ô là bị vây kín'],
      explain: 'Một lượt tìm thăm mỗi ô một lần, O(số hàng · số cột). Tìm riêng từ từng ô nước sẽ lặp lại cùng một đường đi hết lần này tới lần khác.',
    },
  },
  code: {
    'two-tables': {
      title: 'Hai bàn tiệc',
      prompt: 'Bạn có `n` khách, đánh số từ 0, và hai bàn. Với mỗi cặp `(a, b)` trong `dislikes`, a và b không được ngồi cùng bàn. Có cách nào xếp chỗ cho mọi người không? Trả về `True` hoặc `False`.',
      hint: 'Xếp một khách vào bàn 0. Khi đó những người mà khách này không ưa không còn lựa chọn nào, và những người tiếp theo cũng vậy. Khi nào thì không thể? Và bạn đã xét những khách không nối với người đầu tiên chưa?',
    },
  },
  explain: {
    'gr-explain': {
      question: 'Một mạng xã hội nghề nghiệp hiện “1st”, “2nd” hoặc “3rd” cạnh mỗi hồ sơ: giữa bạn và người đó cách bao nhiêu bước. Bạn mô hình hóa thế nào, tính ra sao, và làm sao cho nhanh với hàng trăm triệu người dùng?',
      points: [
        'Mô hình: người là node, kết nối là cạnh hai chiều, lưu bằng adjacency list',
        'BFS, vì mọi bước tính như nhau và lần tới đầu tiên là ngắn nhất; giữ một set `seen`',
        'Dừng sau 3 tầng: xa hơn thì không có nhãn',
        'Với khoảng 200 kết nối mỗi người: 200 → 40.000 → 8 triệu người ở tầng 3, quá chậm cho mỗi lần xem hồ sơ',
        'Tìm từ hai phía: 2 tầng của tôi (khoảng 40.000) và tầng 1 của người kia (200) phải có người chung',
        'Cache hai tầng đầu của tôi trong vài phút, và làm mới khi kết nối thay đổi',
      ],
      answer: 'Người là node và một kết nối là một cạnh hai chiều. Tôi lưu bằng adjacency list: với mỗi người dùng là id các kết nối của họ. Mọi bước tính như nhau và tôi cần số bước nhỏ nhất, nên tôi dùng BFS từ hồ sơ của mình, với một set những người đã thấy, và dừng sau ba tầng, vì xa hơn thì không có nhãn. Vấn đề là chi phí. Với khoảng 200 kết nối mỗi người, tầng một có 200 người, tầng hai tới 40.000 và tầng ba tới 8 triệu, và tôi không thể làm vậy cho mỗi lần xem hồ sơ. Vì thế tôi tìm từ hai phía. Nếu người kia có trong danh sách của tôi thì là 1st. Nếu một kết nối của họ có trong danh sách của tôi thì là 2nd. Nếu một kết nối của họ nằm ở tầng hai của tôi thì là 3rd. Giờ tôi chỉ cần khoảng 40.000 id ở phía mình và 200 ở phía họ. Trên một trang tôi thấy nhiều hồ sơ, và phía của tôi luôn giống nhau, nên tôi cache hai tầng đầu của mình trong vài phút. Nhãn có thể hơi cũ sau khi ai đó thêm kết nối, điều này chấp nhận được. Bản thân các kết nối được chia ra nhiều database server theo user id, nên mỗi lần tra chỉ tới một server.',
    },
  },
  primers: {
    'gr-model': 'Adjacency list chỉ lưu các kết nối **có thật**. So nó với thứ bạn phải lưu nếu làm cách khác: nhân các con số ra. Rồi lấy một cạnh và đi từ mỗi phía: list của **mỗi** đầu có biết đầu kia không?',
    'gr-visited': '`seen` có hai việc: chặn vòng tròn, và giữ cho cùng một việc không bị làm hai lần. Lấy ba người bạn đều quen nhau và theo dõi queue từng bước: ai được thêm, do ai thêm, và mấy lần? Một lượt đi tới được mọi thứ nối với điểm bắt đầu.',
    'gr-bfs': 'Thả một viên đá xuống nước: các vòng sóng lan đều ra mọi hướng, nên chúng chạm tới vật ở gần trước. Với hai viên đá, mỗi điểm được vòng sóng của viên gần hơn chạm tới trước. Hãy viết số thứ tự của các vòng ra giấy.',
    'gr-topo': 'Khi mặc đồ: tất phải mang trước giày, còn mũ thì đội lúc nào cũng được. Một việc bắt đầu được khi nó **không** còn chờ việc nào chưa xong. Giờ nghĩ về hai việc chờ lẫn nhau: khi nào chúng bắt đầu được?',
    'gr-union': 'Hãy nghĩ tới các câu lạc bộ, mỗi cái có một trưởng nhóm. Lúc đầu mỗi người là một câu lạc bộ riêng. Một kết nối giữa hai câu lạc bộ gộp chúng thành một. Nếu hai người đã ở cùng câu lạc bộ thì có gì thay đổi? Hãy đếm số câu lạc bộ.',
    'gr-tool': 'Đọc xem câu hỏi cần gì: số bước, tổng chi phí, một thứ tự, hay chỉ có hoặc không. Rồi hỏi nên **bắt đầu** tìm từ đâu để một lượt đi trả lời được tất cả, thay vì mỗi ô một lượt.',
    'two-tables': 'Khách là node, và một cặp không ưa nhau là một cạnh. Hãy nhớ nhiều hơn là “đã thấy”: nhớ **bàn** của mỗi khách trong một dict. Một hàng người thì dễ: 0, 1, 0, 1. Chuyện gì xảy ra khi hàng đó khép lại thành vòng 3 người, hoặc 4 người?\n\n```python\nprint([1 - t for t in (0, 1)])  # [1, 0]\n```\n\nNhớ thêm rằng graph có thể có nhiều phần tách rời.',
    'gr-explain': 'Trả lời theo thứ tự: 1. node và cạnh, 2. dùng cách tìm nào và vì sao, 3. khi nào được dừng, 4. con số: mỗi tầng có bao nhiêu người nếu ai cũng quen 200 người khác? Rồi tìm cách làm con số lớn nhất biến mất. Hai người đi về phía nhau sẽ gặp nhau ở giữa.',
  },
}
