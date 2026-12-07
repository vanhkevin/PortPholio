import type { LessonVi } from './types'

const md = (...lines: string[]) => lines.join('\n')

export const OS_PROCESSES_THREADS_VI: LessonVi = {
  title: 'Process và thread',
  summary:
    'Một máy tính chạy hàng trăm chương trình cùng lúc như thế nào: mỗi chương trình chạy thành một process có bộ nhớ riêng, và một process có thể chạy nhiều thread dùng chung bộ nhớ đó. Dùng chung thì nhanh, và cũng là nơi sinh ra race condition và deadlock.',
  blocks: [
    {
      type: 'text',
      md: md(
        '## Chương trình là một file; process là chương trình đang chạy',
        'Khi bạn chạy `app.py`, hệ điều hành tạo một [[process]]: chương trình đang chạy cùng [[address space]] riêng (code, heap, stack), một PID, các file đang mở và các register CPU đã lưu. Không process nào khác chạm được vùng nhớ đó, vì vậy một tab trình duyệt bị crash không kéo theo các tab khác.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Một CPU, nhiều process: chia sẻ thời gian',
        'Một core chỉ chạy một thứ tại một thời điểm. [[scheduler]] cho mỗi process sẵn sàng một lát thời gian vài mili giây, rồi làm [[context switch]]: lưu register của process này, nạp của process kế tiếp. Một process luôn ở một trong ba trạng thái:',
      ),
    },
    {
      type: 'diagram',
      caption: 'Chờ I/O sẽ chuyển process sang Blocked, để trong lúc đó CPU chạy process khác.',
      mermaid: `stateDiagram-v2
    [*] --> Ready: được tạo
    Ready --> Running: được lên lịch
    Running --> Ready: hết lát thời gian
    Running --> Blocked: chờ ổ đĩa / mạng
    Blocked --> Ready: dữ liệu đã tới
    Running --> [*]: chạy xong`,
    },
    {
      type: 'text',
      md: md(
        '## Round robin: ai cũng tới lượt',
        'Các job sẵn sàng chờ trong một hàng đợi; mỗi job chạy một **quantum**, chưa xong thì quay về cuối hàng. Quantum nhỏ cho cảm giác nhanh nhưng tốn thời gian chuyển đổi; quantum lớn khiến job ngắn phải chờ.',
      ),
    },
    { type: 'code', caption: 'Ba job cần 5, 2 và 4 đơn vị thời gian, quantum 2. Output là (job, thời điểm nó xong).' },
    {
      type: 'text',
      md: md(
        '## Thread: nhiều người làm việc trong một process',
        '[[thread]] là một luồng thực thi bên trong process. Các thread **dùng chung** bộ nhớ của process (biến, heap, file đang mở) nhưng mỗi thread có stack và register riêng. Vì vậy thread rẻ và trao đổi bằng cách đọc cùng biến, còn process thì tách biệt và trao đổi bằng cách sao chép dữ liệu (pipe, socket). Trên Unix, process mới bắt đầu bằng `fork()` rồi `exec()`.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Concurrency không phải parallelism',
        '[[concurrency|Concurrency]]: nhiều việc **đang dở dang** cùng lúc, thay phiên nhau (một đầu bếp, ba món). [[parallelism|Parallelism]]: nhiều việc **chạy cùng một khoảnh khắc** trên các core khác nhau (ba đầu bếp). Chờ I/O chỉ cần concurrency; tính toán nặng cần parallelism.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## GIL của Python',
        'Trong CPython, [[gil|GIL]] chỉ cho **một thread chạy code Python tại một thời điểm**. Việc **I/O-bound** (tải trang, query): thread hoặc `asyncio` chạy tốt, vì thread đang chờ sẽ nhả GIL. Việc **CPU-bound** bằng Python thuần: dùng **process**, mỗi process có GIL riêng. (Thread của Java, C# và Go không có GIL; Node chạy JavaScript của bạn trên một thread.)',
        '',
        '```python',
        'with ThreadPoolExecutor(max_workers=8) as pool:   # I/O: many downloads',
        '    pages = list(pool.map(download, urls))',
        'with ProcessPoolExecutor() as pool:               # CPU: one process per core',
        '    results = list(pool.map(resize_image, files))',
        '```',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Race condition: khi dùng chung bị sai',
        '`counter += 1` gồm ba bước: **đọc**, **cộng**, **ghi**; nó không [[atomic]]. Nếu hai thread cùng đọc 0 trước khi bên nào ghi, cả hai ghi 1 và mất một lần cập nhật: một [[race condition]]. Đoạn code dưới đây diễn lại thứ tự xui xẻo đó bằng tay.',
      ),
    },
    { type: 'code', caption: 'Hai thread, mỗi thread cộng 1. Đáp án đúng là 2.' },
    {
      type: 'text',
      md: md(
        '## Lock sửa được lỗi này, và có thể gây ra deadlock',
        'Một [[mutex]] chỉ cho một thread vào **critical section** tại một thời điểm, nên đọc, cộng và ghi diễn ra như một bước. Có hai lock thì xuất hiện nguy hiểm mới, [[deadlock]]: A giữ lock 1 và chờ lock 2, B giữ lock 2 và chờ lock 1. Tránh bằng cách **lấy lock theo cùng một thứ tự ở mọi nơi**.',
        '',
        '```python',
        'with lock:',
        '    counter += 1',
        '```',
      ),
    },
    {
      type: 'callout',
      md: '“Process vs thread?” Trả lời bằng bộ nhớ trước: process có bộ nhớ **riêng** (an toàn, khởi tạo tốn kém, trao đổi bằng cách chép), thread **dùng chung** bộ nhớ (rẻ, trao đổi nhanh, nhưng cần lock). Sau đó đưa một ví dụ thật (tab trình duyệt là process; web server xử lý request bằng thread) và, với Python, luật GIL: thread cho I/O, process cho CPU.',
    },
    {
      type: 'exercise',
      title: 'Máy trạng thái của process',
      prompt:
        'Viết `next_state(state, event)` theo sơ đồ ở trên. Trạng thái: `"ready"`, `"running"`, `"blocked"`. Sự kiện: `"schedule"` (ready → running), `"timeout"` (running → ready), `"wait_io"` (running → blocked), `"io_done"` (blocked → ready). Mọi cặp khác đều không hợp lệ: trả về `None`.',
      hint: 'Một dict có key là tuple `(state, event)`, và `.get(...)` trả về `None` cho cặp không có.',
    },
    {
      type: 'exercise',
      title: 'Phát lại một race',
      prompt:
        'Tổng quát hóa ví dụ race. `schedule` là list các `(thread, step)` với step là `"read"` (chép counter dùng chung vào bản sao riêng của thread) và `"write"` (gán counter dùng chung = bản sao riêng + 1). Trả về giá trị counter cuối cùng, bắt đầu từ 0.',
      hint: 'Giữ `counter` và một dict `local` từ tên thread tới bản sao của nó.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Trong Python, dùng thread hay process để resize 10.000 ảnh bằng code Python thuần?', answer: 'Process: đây là việc CPU-bound, và GIL chỉ cho một thread chạy code Python tại một thời điểm.' },
        { question: 'Vì sao `counter += 1` không an toàn khi có nhiều thread?', answer: 'Nó gồm đọc, cộng, ghi. Một lần chuyển thread giữa đọc và ghi khiến hai thread ghi cùng một giá trị, nên mất một lần cập nhật.' },
      ],
    },
  ],
}
