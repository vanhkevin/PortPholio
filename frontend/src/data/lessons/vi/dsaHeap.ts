import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const DSA_HEAP_VI: LessonVi = {
  title: 'Heap / priority queue',
  summary:
    'Heap cho bạn phần tử nhỏ nhất hết lần này tới lần khác, kể cả khi phần tử mới vẫn liên tục tới. Học cách nó hoạt động bên trong một list, rồi ba pattern đứng sau hầu hết các bài về heap: top k, hai heap để tìm median, và “luôn lấy cái tốt nhất đang sẵn sàng”.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Phần tử tốt nhất, trong khi phần tử mới vẫn tới',
        'Nếu có đủ dữ liệu ngay từ đầu thì sắp xếp một lần là xong. Nhưng thường thì các phần tử tới và đi liên tục: công việc, bệnh nhân, giá cả. [[heap|Heap]] sinh ra cho việc đó. Nó không giữ mọi thứ đúng thứ tự, chỉ giữ phần tử **trên đỉnh** đúng chỗ, và vì vậy nó rẻ.',
        '',
        '| | list không sắp xếp | list đã sắp xếp | heap |',
        '| --- | --- | --- | --- |',
        '| thêm một phần tử | O(1) | O(n) | **O(log n)** |',
        '| xem phần tử nhỏ nhất | O(n) | O(1) | **O(1)** |',
        '| lấy ra phần tử nhỏ nhất | O(n) | O(1) nếu ở cuối | **O(log n)** |',
        '| tìm một phần tử khác | O(n) | O(log n) | O(n) |',
        '',
        '“Priority queue” là công việc (phần tử tốt nhất ra trước); heap là cách thường dùng để làm việc đó.',
      ),
    },
    { type: 'visual', caption: 'Push vài số rồi pop. Đếm số lần đổi chỗ: không bao giờ nhiều hơn chiều cao của tree.' },
    {
      type: 'text',
      md: md(
        '## Một tree nằm trong list',
        'Heap là một [[binary tree]] với một luật: **mọi node cha ≤ các con của nó**. Bên trái và bên phải không có thứ tự. Tree không có chỗ trống nên nằm vừa trong một list mà không cần pointer: hai con của index `i` ở `2i + 1` và `2i + 2`, cha ở `(i - 1) // 2`.',
        '',
        '- **Push**: thêm vào cuối, rồi đổi chỗ với cha khi cha còn lớn hơn.',
        '- **Pop**: lấy đỉnh ra, đưa phần tử cuối lên đỉnh, rồi đổi chỗ xuống dưới với con nhỏ hơn.',
        '',
        'Cả hai đi theo đúng một đường trong tree cao log n: O(log n).',
      ),
    },
    { type: 'code', caption: 'Việc mà `heappush` làm. Số 1 mới leo từ index 5 lên đỉnh sau hai lần đổi chỗ.' },
    {
      type: 'text',
      md: md(
        '## heapq trong thực tế',
        '`heapq.heapify(items)` biến một list thành heap trong **O(n)**; push n lần sẽ tốn O(n log n). Có hai điều cần nhớ:',
        '',
        '- **Độ ưu tiên + dữ liệu**: push các tuple như `(priority, name)`. Python so sánh giá trị đầu, chỉ khi bằng nhau mới so giá trị kế tiếp. Nếu dữ liệu không so sánh được (hai dict) thì khi bằng nhau chương trình sẽ lỗi, nên hãy đặt một bộ đếm ở giữa.',
        '- **Lớn nhất ra trước**: `heapq` là min-heap, nên push `-x`. Python 3.14 có thêm `heappush_max` và các hàm tương tự, nhưng khi phỏng vấn và ở các bản cũ người ta vẫn dùng dấu trừ.',
      ),
    },
    { type: 'code', caption: 'Bộ đếm còn cho thứ tự công bằng: cùng độ ưu tiên thì ai tới trước được phục vụ trước.' },
    {
      type: 'text',
      md: md(
        '## Top k: chỉ giữ k phần tử',
        'Để tìm k số **lớn nhất** trong n số, giữ một **min**-heap gồm k số tốt nhất tới giờ. Đỉnh của nó là số yếu nhất trong nhóm, số duy nhất mà một số mới phải thắng. O(n log k) thời gian và O(k) bộ nhớ, nên dùng được cho một luồng dữ liệu không bao giờ kết thúc.',
        '',
        'Với k số nhỏ nhất hoặc gần nhất thì làm ngược lại: max-heap kích thước k. Chỉ cần một lần và mọi dữ liệu đã có trong bộ nhớ? `heapq.nlargest(k, nums)` hoặc sắp xếp là được.',
      ),
    },
    { type: 'code', caption: 'Sau mỗi số, đỉnh là số lớn thứ 3 tính tới lúc đó.' },
    {
      type: 'text',
      md: md(
        '## Hai heap: median liên tục',
        'Median là số ở giữa khi đã sắp xếp, nên bạn chỉ cần các số **quanh điểm giữa**. Cắt các số thành hai nửa: max-heap cho nửa dưới, min-heap cho nửa trên. Điểm giữa nằm ở hai đỉnh.',
        '',
        'Hai luật: mọi số ở nửa dưới ≤ mọi số ở nửa trên, và kích thước hai nửa lệch nhau tối đa một. Mỗi lần thêm là O(log n), đọc median là O(1).',
      ),
    },
    { type: 'code', caption: 'Mỗi số đi qua nửa dưới trước, nên hai nửa không bao giờ lẫn vào nhau. Nửa dưới được phép dư một số.' },
    {
      type: 'text',
      md: md(
        '## Luôn lấy cái tốt nhất đang sẵn sàng',
        'Bộ lập lịch có hai câu hỏi: **bây giờ cái gì đã sẵn sàng?** và **trong số đó cái nào tốt nhất?** Sắp xếp mọi thứ theo thời điểm nó sẵn sàng, đưa những cái đã sẵn sàng vào heap, rồi pop cái tốt nhất. Mỗi phần tử được push và pop một lần: O(n log n).',
        '',
        'Task Scheduler cũng cùng ý tưởng: heap giữ các task được phép chạy ngay (task còn nhiều bản nhất ra trước), còn một queue giữ các task vẫn phải chờ.',
      ),
    },
    { type: 'code', caption: 'Một worker luôn lấy công việc ngắn nhất đã tới. Trong lúc “report” chạy, có thêm hai việc tới.' },
    {
      type: 'callout',
      md: '`PriorityQueue` của **Java** là min-heap và nhận comparator, nên “lớn nhất ra trước” không cần dấu trừ. `priority_queue` của **C++** mặc định là **max**-heap, chỗ nhiều người hay nhầm. **Go** có `container/heap`, bạn phải tự viết năm method nhỏ. **JavaScript** không có heap trong ngôn ngữ.',
    },
    {
      type: 'callout',
      md: 'Các dấu hiệu gợi ý heap: “k lớn nhất / gần nhất”, “median của một luồng dữ liệu”, “merge k … đã sắp xếp”, “luôn lấy cái tiếp theo…”. Hãy nói heap **giữ** gì, **đỉnh** của nó nghĩa là gì và nó **lớn** tới đâu, rồi tới chi phí: “min-heap kích thước k, đỉnh là số lớn thứ k, O(n log k)”.',
    },
    {
      type: 'exercise',
      title: 'Nối các sợi dây',
      prompt: 'Nối hai sợi dây tốn chi phí bằng **tổng độ dài của chúng** và cho ra một sợi có độ dài đó. Trả về tổng chi phí nhỏ nhất để nối mọi sợi trong `ropes` thành một. Có 0 hoặc 1 sợi thì chi phí là 0.',
      hint: 'Sợi nào được nối sớm thì phải trả tiền lại ở mọi lần nối sau. Vậy nên nối hai sợi nào trước? Sợi mới quay lại nằm chung với các sợi khác.',
    },
    {
      type: 'exercise',
      title: 'Merge k list đã sắp xếp',
      prompt: '`lists` chứa k list đã sắp xếp với tổng cộng N số. Trả về một list đã sắp xếp trong **O(N log k)**. Đừng gộp hết vào một list rồi sắp xếp, và đừng dùng `heapq.merge`.',
      hint: 'Số tiếp theo luôn là số đầu tiên chưa dùng của một trong các list, nên heap chỉ cần k phần tử. Khi pop một số, làm sao biết phải push số nào tiếp theo?',
    },
    {
      type: 'exercise',
      title: 'Chọn dự án tốt nhất',
      prompt: 'Bạn có `money` và được làm nhiều nhất `k` dự án, lần lượt từng cái. Dự án `(need, profit)` chỉ bắt đầu được khi bạn có ít nhất `need`; số tiền đó không bị tiêu đi, và làm xong bạn có thêm `profit`. Trả về số tiền nhiều nhất bạn có thể có lúc cuối.',
      hint: 'Với số tiền hiện có, những dự án nào đã sẵn sàng, và cái nào tốt nhất? Sau mỗi dự án bạn có nhiều tiền hơn, nên có thể có thêm dự án sẵn sàng.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Min-heap hứa điều gì về list của nó?', answer: 'Mọi cha ≤ các con của nó, nên `h[0]` là nhỏ nhất. Phần còn lại **không** được sắp xếp.' },
        { question: 'Top k của một luồng dữ liệu: heap nào, lớn bao nhiêu, chi phí ra sao?', answer: 'Min-heap kích thước k cho k số lớn nhất: O(log k) cho mỗi số và O(k) bộ nhớ.' },
      ],
    },
  ],
}
