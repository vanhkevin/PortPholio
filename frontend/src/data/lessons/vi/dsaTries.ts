import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_TRIES_VI: LessonVi = {
  title: 'Tries',
  summary:
    'Trie lưu các từ theo từng chữ cái, nên những từ có cùng phần đầu dùng chung một đường đi. Nó trả lời được “những từ nào bắt đầu bằng…?” mà không cần nhìn tới các từ khác. Học xem khi nào nó hơn set, và khi nào chỉ cần set là đủ.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Một đường đi cho mỗi phần đầu chung',
        '[[trie|Trie]] (đọc là “trai”) là một tree các chữ cái. Mỗi cạnh là một chữ, và một đường đi từ root đánh vần ra một [[prefix]]. `car`, `card` và `care` dùng chung đường c → a → r.',
        '',
        'Một node chỉ cần hai thứ: các **con** của nó (một dict từ chữ cái tới node) và một **cờ** nói rằng “có một từ kết thúc ở đây”.',
      ),
    },
    { type: 'code', caption: 'Bốn từ có 14 chữ cái chỉ cần 6 node bên dưới root. Dấu sao đánh dấu chỗ kết thúc một từ.' },
    {
      type: 'text',
      md: md(
        '## Là một từ hay chỉ là prefix?',
        'Tìm kiếm đi trên cùng đường đó. Nếu thiếu một chữ thì dừng: không có từ nào bắt đầu như vậy. Nếu tới được chữ cuối cùng thì có hai câu hỏi khác nhau:',
        '',
        '- `starts_with("ca")`: đường đi tồn tại, nên **có**.',
        '- `search("ca")`: đường đi tồn tại, nhưng không có từ nào **kết thúc** ở đó, nên **không**. Phải kiểm tra cờ.',
      ),
    },
    { type: 'code', caption: 'Một hàm phụ đi theo đường; hai method chỉ khác nhau ở cái cờ.' },
    {
      type: 'text',
      md: md(
        '## Chi phí, và khi nào chỉ cần set',
        'L là độ dài của từ hoặc prefix, n là số từ đã lưu.',
        '',
        '| | set | list đã sắp xếp + `bisect` | trie |',
        '| --- | --- | --- | --- |',
        '| có đúng từ này không? | O(L) | O(L log n) | O(L) |',
        '| có từ nào bắt đầu bằng…? | O(n · L): xem mọi từ | O(L log n) | **O(L)** |',
        '| thêm một từ | O(L) | O(n): phải dời các phần tử | O(L) |',
        '| bộ nhớ | các từ | các từ | một node cho mỗi prefix khác nhau |',
        '',
        'Chi phí của trie **không phụ thuộc n**: prefix 3 chữ mất 3 bước, dù có mười từ hay mười triệu từ. Cái giá là bộ nhớ: trong Python mỗi node là một object có dict riêng. Nếu chỉ hỏi về từ trọn vẹn thì dùng set.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Autocomplete: đi xuống, rồi gom lại',
        'Để liệt kê các từ bắt đầu bằng một prefix: đi tới node của prefix đó (L bước), rồi chạy [[dfs|DFS]] **chỉ bên dưới node đó**. Phần còn lại của trie không bị chạm tới.',
      ),
    },
    { type: 'code', caption: 'Mang theo các chữ cái dưới dạng một chuỗi. Đừng dừng ở từ đầu tiên: bên dưới nó có thể còn từ dài hơn.' },
    {
      type: 'text',
      md: md(
        '## Wildcard: thử mọi con',
        'Trong bài Design Add and Search Words, dấu `.` khớp với một chữ bất kỳ. Chữ bình thường đi theo một con. Dấu `.` thử **mọi** con, và chỉ cần một lần thành công, nên việc đi trở thành đệ quy: `match(node, i)` trả lời “có tìm được `pattern[i:]` bên dưới node này không?”.',
      ),
    },
    { type: 'code', caption: 'Không có dấu chấm thì vẫn là O(L). Có nhiều dấu chấm thì có thể phải đi qua phần lớn trie.' },
    {
      type: 'text',
      md: md(
        '## Word Search II: nhiều từ, một lần đi',
        'Tìm xem trong 30.000 từ, từ nào ghép được trên một bảng chữ cái. Tìm trên bảng **cho từng từ** thì quá chậm. Hãy đưa mọi từ vào một trie, rồi đi trên bảng và trên trie **cùng lúc**: mỗi bước trên bảng cũng phải là một bước trong trie.',
        '',
        'Nếu đường đi ghép thành `xq` mà không từ nào bắt đầu bằng `xq` thì dừng ngay. Việc này gọi là **pruning** (cắt tỉa), và đó là sức mạnh thật sự của trie: một bước hụt loại bỏ hàng nghìn từ. Bản thân cách đi là backtracking, sẽ có bài riêng.',
      ),
    },
    {
      type: 'callout',
      md: '**Java**, **JavaScript** và **Python** không có trie trong thư viện chuẩn, nên bạn phải tự viết. Trong Java và C++ các con thường là một mảng 26 ô (`children[ch - \'a\']`): nhanh, nhưng tốn chỗ và chỉ dùng được cho a–z. Dict hoặc `Map` nhận mọi ký tự. `TreeMap` có sắp xếp của Java cũng tìm được một khoảng prefix bằng `subMap`.',
    },
    {
      type: 'callout',
      md: 'Hãy nói: “Các câu hỏi xoay quanh **prefix**, nên các từ nên dùng chung phần đầu.” Vẽ ba từ có chung chữ cái và đánh dấu chỗ kết thúc từ. Nêu chi phí là **O(L)**, không phải O(n). Rồi nói khi nào bạn không dùng nó: nếu chỉ tra từ trọn vẹn thì set đơn giản hơn.',
    },
    {
      type: 'exercise',
      title: 'Có bao nhiêu từ bắt đầu bằng…',
      prompt: 'Viết `PrefixCounter` có `insert(word)` và `count(prefix)`: có bao nhiêu từ đã insert bắt đầu bằng `prefix`? Một từ có thể được insert hai lần và khi đó tính là hai. `count` phải là O(độ dài prefix), nên **đừng** gom các từ lại để đếm.',
      hint: 'Trên đường đi xuống, một từ đi qua những node nào? Cho mỗi node nhớ có bao nhiêu từ đã đi qua nó. Đừng quên root.',
    },
    {
      type: 'exercise',
      title: 'Thay từ bằng gốc của nó',
      prompt: 'Nếu một từ trong `sentence` bắt đầu bằng một trong các `roots`, thay từ đó bằng gốc ấy. Nếu có nhiều gốc phù hợp, dùng gốc **ngắn nhất**. Các từ cách nhau một dấu cách. Hãy dựng một trie từ các gốc.',
      hint: 'Đi trong trie theo các chữ của từ. Ở node đầu tiên có một gốc kết thúc, bạn biết được gì? Còn nếu thiếu một chữ trước khi tới đó thì sao?',
    },
    {
      type: 'exercise',
      title: 'Sai đúng một chữ',
      prompt: 'Trả về `True` nếu đổi **đúng một** chữ của `word` sang một chữ khác thì được một từ có trong trie. Độ dài giữ nguyên. Hàm `build` đã có sẵn.',
      hint: 'Giống wildcard, nhưng bạn chỉ được rời đường đúng một lần. Cho hàm đệ quy thêm một tham số: đã đổi chữ nào chưa? Cuối cùng thì điều gì phải đúng?',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Kể hai thứ mà một node của trie lưu.', answer: 'Các con của nó (chữ cái → node) và một cờ nói rằng có một từ kết thúc ở đây.' },
        { question: 'Bạn chỉ kiểm tra xem các từ trọn vẹn có tồn tại không. Trie hay set?', answer: 'Set: cùng O(L), ít code và ít bộ nhớ hơn. Trie chỉ đáng dùng khi có prefix, wildcard hoặc pruning.' },
      ],
    },
  ],
}
