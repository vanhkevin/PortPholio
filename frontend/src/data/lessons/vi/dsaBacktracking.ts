import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_BACKTRACKING_VI: LessonVi = {
  title: 'Backtracking',
  summary:
    'Backtracking xây đáp án từng lựa chọn một và lấy lại lựa chọn khi nó không dẫn tới đâu. Học một khuôn mẫu chung đứng sau subsets, permutations, word search và N-Queens, và cách cắt sớm các nhánh sai.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Chọn, đi tiếp, hoàn tác',
        'Có những bài hỏi **mọi** đáp án: mọi subset, mọi thứ tự, mọi cách đặt quân hậu. Hãy nghĩ tới một mê cung. Ở mỗi ngã rẽ bạn chọn một đường rồi đi tiếp. Gặp ngõ cụt, bạn quay lại ngã rẽ gần nhất và thử đường kế tiếp. Đó là [[backtracking]].',
        '',
        'Mọi lựa chọn gộp lại thành một cái cây. Bạn đi qua cây đó bằng [[dfs|DFS]], và một list dùng chung, `path`, giữ các lựa chọn tới lúc này.',
      ),
    },
    {
      type: 'diagram',
      caption: 'Mỗi subset của 1, 2, 3 là một ô. Đi xuống là thêm một số, đi lên là bỏ nó ra.',
      mermaid: `flowchart TD
  E["rỗng"] --> A["1"]
  E --> B["2"]
  E --> C["3"]
  A --> AB["1, 2"]
  A --> AC["1, 3"]
  AB --> ABC["1, 2, 3"]
  B --> BC["2, 3"]`,
    },
    { type: 'code', caption: 'Ba bước chính là ba dòng trong vòng lặp. `path[:]` lưu một bản copy, vì path còn thay đổi tiếp.' },
    {
      type: 'text',
      md: md(
        '## Lựa chọn tiếp theo được bắt đầu từ đâu?',
        'Hầu hết các bài dùng cùng một khuôn mẫu. Thứ thay đổi là bước tiếp theo được dùng những phần tử nào:',
        '',
        '| bài toán | bước tiếp theo được dùng | số đáp án |',
        '| --- | --- | --- |',
        '| subsets: thứ tự không quan trọng | các phần tử sau phần tử này: `explore(i + 1)` | 2ⁿ |',
        '| được dùng lại cùng một phần tử | phần tử này và các phần tử sau: `explore(i)` | tùy vào target |',
        '| permutations: thứ tự quan trọng | mọi phần tử chưa dùng | n! |',
        '',
        'Bắt đầu ở `i` hoặc `i + 1` nghĩa là không bao giờ nhìn lại bên trái, nên có `[1, 2]` mà không có `[2, 1]`.',
        '',
        'Cột cuối còn cho biết điều gì khả thi: 2²⁰ khoảng 1 triệu, nhưng 12! đã là 479 triệu. Giới hạn nhỏ như n ≤ 20 trong đề là một gợi ý cho backtracking.',
      ),
    },
    { type: 'code', caption: 'Trước lời gọi có hai thứ bị thay đổi, nên sau lời gọi phải hoàn tác cả hai.' },
    {
      type: 'text',
      md: md(
        '## Dừng sớm: pruning',
        'Nếu path đã sai thì mọi thứ bên dưới nó cũng sai. Đừng đi vào đó. Việc này gọi là [[pruning]] (cắt tỉa), và nó thường quyết định chương trình chạy trong vài mili giây hay vài phút.',
        '',
        'Sắp xếp giúp được nhiều: khi một phần tử quá lớn thì mọi phần tử sau nó cũng quá lớn, nên `break` kết thúc cả vòng lặp. Nhưng hãy kiểm tra xem luật đó có thật sự đúng không. “Tổng đã quá lớn, dừng” sẽ sai khi có số âm kéo tổng xuống trở lại.',
      ),
    },
    { type: 'code', caption: 'Tiêu hết đúng một thẻ quà tặng; mỗi giá được dùng nhiều lần. Một dòng code bớt được ba phần tư số lời gọi.' },
    {
      type: 'text',
      md: md(
        '## Cùng một đáp án hai lần',
        'Khi input có giá trị bằng nhau, như `[1, 2, 2]`, số 2 thứ nhất và số 2 thứ hai cho ra các subset giống nhau. Sắp xếp input để các giá trị bằng nhau đứng cạnh nhau. Rồi dùng một luật: **trong cùng một vòng lặp, mỗi giá trị chỉ thử một lần**.',
        '',
        '`i > start` là phần quan trọng. Nó cho phép số 2 thứ hai ở tầng sâu hơn, nơi số 2 thứ nhất đã nằm trong path, nên `[2, 2]` vẫn được tìm thấy.',
      ),
    },
    { type: 'code', caption: 'Sáu subset khác nhau thay vì tám subset có lặp.' },
    {
      type: 'text',
      md: md(
        '## Cắt một chuỗi thành nhiều mẩu',
        'Ở đây lựa chọn là **mẩu tiếp theo kết thúc ở đâu**. Lấy một mẩu từ đầu chuỗi, kiểm tra nó, rồi giải phần còn lại theo cùng cách. Khi không còn gì, các mẩu đó là một đáp án. Palindrome Partitioning là pattern này với một phép kiểm tra khác.',
      ),
    },
    { type: 'code', caption: 'Một đoạn chữ không có dấu cách đôi khi đọc được theo hai cách.' },
    {
      type: 'text',
      md: md(
        '## Đi trên lưới, và dọn dẹp phía sau',
        'Trong Word Search, một path không được dùng một ô hai lần. **Đánh dấu** ô đó, thử bốn ô bên cạnh, rồi **bỏ dấu**. Một path khác có thể cần chính ô đó sau này.',
        '',
        'So với việc đếm số ô của một hòn đảo: ở đó mỗi ô chỉ được tính một lần cho cả bài, nên dấu được giữ lại và không cần hoàn tác gì. Chỉ hoàn tác khi bài có **nhiều path riêng biệt**.',
        '',
        'Chi phí cho một từ có L chữ khoảng O(hàng · cột · 3ᴸ): từ mỗi ô có nhiều nhất 3 hướng mới, vì bạn không bao giờ bước lùi.',
      ),
    },
    { type: 'code', caption: 'Mọi trường hợp thất bại nằm ở trên cùng, nên bốn lời gọi bên dưới rất gọn.' },
    {
      type: 'text',
      md: md(
        '## N-Queens: kiểm tra trước khi đặt',
        'Đặt n quân hậu lên bàn cờ n × n sao cho không quân nào ăn được quân khác. Mỗi hàng có đúng một quân hậu, nên đi **từng hàng** và chỉ chọn cột. Để biết nhanh một chỗ có an toàn không, nhớ ba thứ trong các set:',
        '',
        '- cột `c`',
        '- đường chéo đi xuống bên phải: `r - c` bằng nhau ở mọi ô của nó',
        '- đường chéo đi xuống bên trái: `r + c` bằng nhau ở mọi ô của nó',
        '',
        'Phép kiểm tra là O(1) thay vì phải nhìn cả bàn cờ. Sudoku cũng làm như vậy, với một set cho mỗi hàng, mỗi cột và mỗi ô vuông 3×3.',
      ),
    },
    { type: 'code', caption: 'Với n = 8 có hơn 4 tỷ cách chọn 8 trong 64 ô. Nhờ pruning, chương trình chạy xong trong chốc lát.' },
    {
      type: 'callout',
      md: 'Ngôn ngữ nào cũng cần bản copy: `path[:]` trong **Python**, `[...path]` trong **JavaScript**, `new ArrayList<>(path)` trong **Java**. Trong **Go**, `append(res, path)` lưu một slice dùng chung bộ nhớ với `path`, nên hãy copy trước bằng `slices.Clone(path)`. **Python** còn có `itertools.combinations` và `permutations`; khi đi làm thì cứ dùng, nhưng người phỏng vấn muốn thấy khuôn mẫu.',
    },
    {
      type: 'callout',
      md: 'Các dấu hiệu gợi ý backtracking: “mọi … có thể”, “mọi cách để…”, “đặt … sao cho…”, kèm theo n nhỏ. Trước khi code, hãy nói bốn điều: một **lựa chọn** là gì, khi nào path là một **đáp án**, khi nào **dừng sớm** được, và cây **lớn** tới đâu. Nếu đề chỉ hỏi **số** cách hoặc giá trị **tốt nhất**, hãy nói thêm rằng dynamic programming có thể nhanh hơn nhiều.',
    },
    {
      type: 'exercise',
      title: 'Chữ hoa hay chữ thường',
      prompt: 'Một hệ thống không cho bạn biết mã dùng chữ hoa hay chữ thường. Trả về mọi phiên bản của `code`: mỗi chữ cái có thể là chữ thường hoặc chữ hoa, chữ số giữ nguyên. Thứ tự nào cũng được.',
      hint: 'Mỗi bước quyết định một ký tự. Chữ cái có mấy lựa chọn, chữ số có mấy? Path là một đáp án khi nó dài bằng mã.',
    },
    {
      type: 'exercise',
      title: 'Con đường nhiều vàng nhất',
      prompt: 'Mỗi ô của `grid` chứa một ít vàng; 0 nghĩa là tường. Bắt đầu ở bất kỳ ô nào có vàng và đi lên, xuống, trái hoặc phải. Bạn không được vào một ô hai lần hay đi vào tường. Trả về số vàng nhiều nhất mà một con đường nhặt được. Lúc kết thúc, lưới phải giữ nguyên như ban đầu.',
      hint: 'Cho `explore(r, c)` trả về số vàng nhiều nhất của một con đường bắt đầu ở ô này: vàng của chính nó cộng với kết quả tốt nhất trong bốn ô bên cạnh. Trong lúc xem các ô bên cạnh, ô này phải ở trạng thái nào, và sau đó thì sao?',
    },
    {
      type: 'exercise',
      title: 'Chia đội công bằng',
      prompt: 'Mỗi người chơi có một điểm kỹ năng, là số lớn hơn 0. Có thể chia **tất cả** người chơi thành `k` đội sao cho mọi đội có cùng tổng kỹ năng không? Trả về `True` hoặc `False`. Test cuối sẽ rất chậm nếu không có pruning.',
      hint: 'Mỗi bước đưa một người vào một đội. Trước hết kiểm tra tổng có chia hết cho k không. Rồi bắt đầu với những người mạnh nhất, không bao giờ vượt quá mức cần đạt, và đừng thử hai đội đang có cùng tổng.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Ba bước bên trong vòng lặp là gì?', answer: 'Chọn (thay đổi path), đi tiếp (lời gọi đệ quy), hoàn tác (trả path về đúng như cũ).' },
        { question: 'Điều gì quyết định dùng `explore(i)`, `explore(i + 1)` hay một set `used`?', answer: 'Phần tử được dùng lại? Dùng `i`. Chỉ một lần và thứ tự không quan trọng? `i + 1`. Thứ tự quan trọng? Một set `used`.' },
      ],
    },
  ],
}
