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
        'File `app.py` trên ổ đĩa chỉ là một file. Khi bạn chạy nó, hệ điều hành tạo ra một [[process]]: chương trình đang chạy cùng mọi thứ nó cần:',
        '',
        '- [[address space]] riêng: code, dữ liệu, heap và stack, process khác không đụng tới được;',
        '- một process id (PID), các file và network socket đang mở;',
        '- các thanh ghi CPU, được lưu lại mỗi khi process bị tạm dừng.',
        '',
        'Mở hai tab Chrome rồi xem task manager: mỗi tab có thể là một process riêng. Nếu một tab bị crash, các tab khác vẫn chạy, đó chính là ý nghĩa của bộ nhớ riêng.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Một CPU, nhiều process: chia sẻ thời gian',
        'Một nhân CPU mỗi lúc chỉ chạy một việc. [[scheduler]] của hệ điều hành cho mỗi process đang sẵn sàng một lát thời gian ngắn (vài mili giây), rồi thực hiện [[context switch]]: lưu thanh ghi của process này và nạp process khác. Việc này diễn ra thường xuyên tới mức mọi thứ trông như chạy cùng lúc.',
        '',
        'Một process luôn ở một trong ba trạng thái chính:',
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
        'Scheduler công bằng đơn giản nhất là round robin: một hàng đợi các job sẵn sàng; mỗi job chạy một lát thời gian (gọi là **quantum**), chưa xong thì quay về cuối hàng. Quantum nhỏ thì phản hồi nhanh nhưng tốn thời gian cho context switch; quantum lớn thì ít tốn hơn nhưng job ngắn phải chờ lâu hơn.',
      ),
    },
    { type: 'code', caption: 'Ba job cần 5, 2 và 4 đơn vị thời gian, quantum 2. Output là (job, thời điểm nó xong).' },
    {
      type: 'text',
      md: md(
        '## Thread: nhiều người làm việc trong một process',
        '[[thread]] là một luồng thực thi bên trong process. Mọi thread của một process **dùng chung** bộ nhớ của nó (cùng biến, cùng heap), nhưng mỗi thread có stack và thanh ghi riêng.',
        '',
        '| | Process | Thread |',
        '| --- | --- | --- |',
        '| bộ nhớ | riêng, được bảo vệ | dùng chung với các thread khác |',
        '| chi phí khởi tạo | cao (address space mới) | thấp |',
        '| trao đổi với nhau | pipe, socket, file (phải chép dữ liệu) | đọc chung các biến là xong |',
        '| khi crash | chỉ chết process đó | chết cả process |',
        '| dùng điển hình | cô lập: tab trình duyệt, service riêng, worker pool | nhiều việc trong một app: web server trả lời nhiều request |',
        '',
        'Trên Unix, process mới được tạo bằng `fork()` (sao chép tôi) rồi `exec()` (thay tôi bằng chương trình khác), đó là cách terminal của bạn chạy mọi lệnh.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## Concurrency không phải parallelism',
        '- [[concurrency|Concurrency]]: nhiều việc **đang dở dang** cùng lúc, thay phiên nhau. Một đầu bếp nấu ba món, chuyển qua lại giữa các món trong lúc chờ nước sôi.',
        '- [[parallelism|Parallelism]]: nhiều việc **chạy cùng một thời điểm** trên các nhân CPU khác nhau. Ba đầu bếp.',
        '',
        'Chờ mạng hay ổ đĩa (I/O) chỉ cần concurrency: trong lúc việc này chờ thì việc khác chạy. Tính toán nặng thì cần parallelism: nhiều nhân cùng làm một lúc.',
      ),
    },
    {
      type: 'text',
      md: md(
        '## GIL của Python',
        'Trong CPython tiêu chuẩn, [[gil|Global Interpreter Lock]] chỉ cho **một thread chạy code Python tại một thời điểm**. Vì vậy:',
        '',
        '- Việc **I/O-bound** (tải file, gọi API, query database): thread chạy tốt, vì thread nhả GIL trong lúc chờ. Hoặc dùng `asyncio`.',
        '- Việc **CPU-bound** (xử lý ảnh, tính toán lớn bằng Python thuần): thread không nhanh hơn; hãy dùng **process** (`multiprocessing`, `ProcessPoolExecutor`), mỗi process có interpreter và GIL riêng. NumPy và các thư viện tương tự làm phần nặng bằng C mà không cần GIL.',
        '',
        'Python 3.13 có thêm bản build “free-threaded” không có GIL (tùy chọn), nhưng phần lớn code vẫn chạy trên bản build thường.',
        '',
        '```python',
        'from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor',
        '',
        'with ThreadPoolExecutor(max_workers=8) as pool:       # I/O: many downloads at once',
        '    pages = list(pool.map(download, urls))',
        '',
        'with ProcessPoolExecutor() as pool:                   # CPU: one process per core',
        '    results = list(pool.map(resize_image, files))',
        '```',
        '',
        '(Ví dụ này không chạy được ở đây: Python trong trình duyệt không tạo được thread hay process.)',
      ),
    },
    {
      type: 'callout',
      md: 'Thread của **Java** và **C#** chạy song song thật trên mọi nhân (không có GIL), và Java 21 có thêm **virtual thread** rẻ cho hàng triệu việc đang chờ. **Go** khởi chạy goroutine (thread siêu nhỏ do runtime của Go quản lý) chỉ bằng một từ, `go f()`. **JavaScript / Node.js** chạy code của bạn trên **một** thread với event loop: rất hợp cho I/O, còn việc CPU nặng sẽ chặn mọi thứ (phải chuyển sang worker thread). **Rust** kiểm tra lúc compile để thread không thể dùng chung dữ liệu một cách không an toàn. Trade-off của Python: thread đơn giản, tương đối an toàn cho I/O, process cho CPU.',
    },
    {
      type: 'text',
      md: md(
        '## Race condition: khi dùng chung bị sai',
        '`counter += 1` trông như một bước, nhưng thật ra là ba: **đọc** giá trị, **cộng** 1, **ghi** lại. Nó không [[atomic]]. Nếu scheduler chuyển thread giữa lúc đọc và lúc ghi, hai thread có thể cùng đọc ra 0, cùng ghi 1, và một lần cập nhật bị mất. Bug mà kết quả phụ thuộc vào thời điểm chạy gọi là [[race condition]].',
        '',
        'Thread thật không chạy được trong trình duyệt này, nên đoạn code dưới đây tự tay phát lại một thứ tự bước “xui xẻo”:',
      ),
    },
    { type: 'code', caption: 'Hai thread, mỗi thread cộng 1. Đáp án đúng là 2.' },
    {
      type: 'text',
      md: md(
        '## Lock sửa được lỗi này, và có thể gây ra deadlock',
        'Một lock ([[mutex]]) chỉ cho một thread vào **critical section** tại một thời điểm:',
        '',
        '```python',
        'import threading',
        'lock = threading.Lock()',
        '',
        'def add_one():',
        '    global counter',
        '    with lock:              # read, add and write happen as one step',
        '        counter += 1',
        '```',
        '',
        'Lock có cái giá của nó: các thread phải chờ nhau. Và khi có hai lock thì xuất hiện nguy hiểm mới, [[deadlock]]: thread A giữ lock 1 và chờ lock 2, thread B giữ lock 2 và chờ lock 1, cả hai chờ mãi mãi. Luật đơn giản để tránh: **mọi thread lấy lock theo cùng một thứ tự**.',
      ),
    },
    {
      type: 'callout',
      md: '“Process vs thread?” Trả lời bằng bộ nhớ trước: process có bộ nhớ **riêng** (an toàn, khởi tạo tốn kém, trao đổi bằng cách chép), thread **dùng chung** bộ nhớ (rẻ, trao đổi nhanh, nhưng cần lock). Sau đó đưa một ví dụ thật (tab trình duyệt là process; web server xử lý request bằng thread) và, với Python, luật GIL: thread cho I/O, process cho CPU.',
    },
    {
      type: 'text',
      md: md(
        '## Gặp ở đâu khi đi làm',
        '- Web server: Gunicorn chạy nhiều **worker process**, mỗi worker có thể dùng thread; Node chạy mỗi nhân một process.',
        '- Background job: worker của Celery hay RQ là các process riêng đọc từ một queue.',
        '- “Máy tôi chạy được mà lên tải là lỗi” thường là race condition: hai request cùng cập nhật một dòng hoặc cùng một cache key.',
        '- Docker container là các process có góc nhìn riêng về file và mạng.',
      ),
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
      type: 'exercise',
      title: 'Scheduler round-robin',
      prompt:
        '`jobs` là list các `(name, time_needed)` theo thứ tự tới (tất cả tới ở thời điểm 0). Chạy chúng theo round robin với lát thời gian `quantum`, và trả về số lần **context switch**: mỗi lần CPU chuyển từ job này sang một job khác. (Chạy lại chính job đó ngay sau nó thì không tính là switch.)',
      hint: 'Mô phỏng bằng `deque` như ví dụ. Giữ tên job chạy gần nhất; khi job tiếp theo có tên khác thì cộng 1.',
    },
    {
      type: 'quiz',
      items: [
        { question: 'Các thread của một process dùng chung gì, và không dùng chung gì?', answer: 'Dùng chung bộ nhớ (biến, heap, file đang mở). Mỗi thread có stack và thanh ghi riêng.' },
        { question: 'Trong Python, dùng thread hay process để resize 10.000 ảnh bằng code Python thuần?', answer: 'Process: đây là việc CPU-bound, và GIL chỉ cho một thread chạy code Python tại một thời điểm.' },
        { question: 'Vì sao `counter += 1` không an toàn khi có nhiều thread?', answer: 'Nó gồm đọc, cộng, ghi. Một lần chuyển thread giữa đọc và ghi khiến hai thread ghi cùng một giá trị, nên mất một lần cập nhật.' },
      ],
    },
  ],
}
