import type { TestVi } from '../types'

export const OS_PROCESSES_THREADS_TEST_VI: TestVi = {
  choice: {
    'proc-memory': {
      question: 'Điều gì ngăn một process đọc hoặc phá bộ nhớ của process khác?',
      options: [
        'Mỗi process có address space riêng, và OS cùng CPU chặn nó chạm vào bất kỳ vùng nào khác',
        'GIL của Python',
        'Hệ thống file',
        'Các process lần lượt ghi vào một vùng nhớ dùng chung',
      ],
      explain: 'Mỗi process nhìn thấy [[address space]] riêng của nó. Đó là lý do một tab trình duyệt bị sập không kéo các tab khác sập theo.',
    },
    'thread-share': {
      question: 'Các thread trong cùng một process dùng chung những gì?',
      options: [
        'Bộ nhớ: biến toàn cục, heap, file đang mở; mỗi thread có stack và register riêng',
        'Không gì cả; mỗi thread có bộ nhớ riêng',
        'Chỉ stack',
        'Chỉ các register của CPU',
      ],
      explain: 'Dùng chung bộ nhớ làm thread rẻ và trao đổi dữ liệu nhanh, và cũng là nguồn gốc của race condition.',
    },
    states: {
      question: 'Một process đang chạy yêu cầu đọc một file từ đĩa. Nó chuyển sang trạng thái nào?',
      options: [
        'Blocked (đang chờ), để CPU chạy process khác',
        'Ready',
        'Running: nó giữ CPU trong lúc chờ',
        'Finished',
      ],
      explain: 'Đĩa và mạng chậm hơn CPU hàng triệu chu kỳ. Vừa chờ vừa giữ CPU là lãng phí nó.',
    },
    'context-switch': {
      question: 'Chuyện gì xảy ra trong một context switch?',
      options: [
        'OS lưu các register của process hoặc thread đang chạy và nạp register của cái tiếp theo',
        'Process được chép xuống đĩa',
        'Chương trình được compile lại',
        'Toàn bộ bộ nhớ bị xóa',
      ],
      explain: '[[context switch]] là chi phí thuần túy: trong lúc đó không có việc có ích nào chạy. Switch quá nhiều sẽ lãng phí thời gian CPU.',
    },
    'rr-print': {
      options: ["[('B', 3), ('A', 4)]", "[('A', 3), ('B', 4)]", "[('B', 1), ('A', 3)]", "[('A', 2), ('B', 3)]"],
      explain: 'A chạy 2 đơn vị (đồng hồ ở 2, còn lại 1), B chạy 1 đơn vị của nó và xong ở 3, rồi A chạy đơn vị cuối và xong ở 4.',
    },
    'conc-par': {
      question: 'Concurrency và parallelism khác nhau thế nào?',
      options: [
        'Concurrency: các việc cùng đang dang dở, chạy luân phiên; parallelism: các việc chạy cùng một thời điểm trên các core khác nhau',
        'Hai cái giống nhau',
        'Parallelism chỉ dành cho mạng',
        'Concurrency cần nhiều core',
      ],
      explain: 'Một core cho bạn được [[concurrency]] (chuyển qua lại). Chỉ nhiều core mới cho bạn [[parallelism]].',
    },
    'gil-io': {
      question: 'Script Python của bạn tải 200 trang web. Dùng thread hay process?',
      options: [
        'Thread (hoặc asyncio): việc chủ yếu là chờ mạng, và thread đang chờ sẽ nhả GIL',
        'Process: thread không bao giờ giúp được gì trong Python',
        'Không cái nào: một vòng lặp luôn nhanh nhất',
        'Process, vì tải về dùng CPU',
      ],
      explain: '[[gil|GIL]] chỉ quan trọng khi đang chạy code Python. Việc I/O-bound tốn thời gian chủ yếu vào chờ, nên các thread chờ chồng lên nhau được.',
    },
    race: {
      question: 'Vì sao hai thread cùng chạy `counter += 1` có thể làm mất một lần cập nhật?',
      options: [
        'Đó là ba bước (đọc, cộng, ghi), và một lần switch giữa bước đọc và bước ghi khiến cả hai ghi cùng một giá trị',
        'Int của Python không dùng chung được',
        'GIL khiến chuyện này không thể xảy ra',
        'Vì `+=` tạo ra một thread mới',
      ],
      explain: 'Thao tác này không [[atomic]]. Kết quả phụ thuộc vào thời điểm: một [[race condition]].',
    },
    lock: {
      question: '`with lock:` bao quanh `counter += 1` đảm bảo điều gì?',
      options: [
        'Mỗi lúc chỉ một thread chạy khối đó, nên đọc, cộng và ghi diễn ra liền một mạch',
        'Code chạy nhanh hơn',
        'Counter được lưu xuống đĩa',
        'Mỗi thread có counter riêng',
      ],
      explain: '[[mutex]] biến một critical section thành một bước duy nhất dưới góc nhìn của các thread khác. Cái giá: các thread phải chờ nhau.',
    },
    deadlock: {
      question: 'Thread A giữ lock 1 và chờ lock 2. Thread B giữ lock 2 và chờ lock 1. Đây là gì, và cách sửa đơn giản là gì?',
      options: [
        'Deadlock; bắt mọi thread lấy lock theo cùng một thứ tự',
        'Race condition; thêm một lock nữa',
        'Context switch; dùng quantum lớn hơn',
        'Chờ bình thường; nó sẽ tự hết',
      ],
      explain: 'Với một thứ tự chung (luôn lấy lock 1 trước lock 2), không thể hình thành một vòng các thread chờ nhau.',
    },
    'fork-exec': {
      question: 'Một terminal Unix chạy lệnh `ls` bằng cách nào?',
      options: [
        'Nó gọi `fork()` để tự sao chép, và bản sao gọi `exec()` để trở thành `ls`',
        'Nó khởi động một thread mới bên trong terminal',
        'Nó đọc `ls` vào bộ nhớ của chính nó rồi nhảy tới đó',
        'Nó hỏi GIL',
      ],
      explain: 'fork = “sao chép tôi”, exec = “thay tôi bằng một chương trình khác”. Sau đó terminal (process cha) chờ process con.',
    },
    'lang-compare': {
      question: 'Trong Node.js, một request chạy một vòng lặp nặng CPU mất 3 giây. Các request khác thì sao?',
      options: [
        'Chúng phải chờ: JavaScript chạy trên một thread với event loop, nên vòng lặp đó chặn mọi thứ',
        'Chúng chạy song song trên các core khác',
        'Node tự động khởi động một process mới cho mỗi request',
        'Không sao cả; event loop tạm dừng vòng lặp nặng',
      ],
      explain: 'Event loop rất giỏi với I/O, nhưng việc nặng CPU phải chuyển sang worker thread hoặc process khác.',
    },
    'proc-memory-b': {
      question: 'Chrome thường chạy mỗi tab thành một process riêng. Lợi ích chính là gì?',
      options: [
        'Một tab bị sập hoặc bị tấn công không thể phá bộ nhớ của các tab khác',
        'Tab tải nhanh hơn vì dùng chung bộ nhớ',
        'Nó tốn ít RAM hơn',
        'Nó tránh được GIL',
      ],
      explain: 'Address space riêng mang lại sự cô lập. Cái giá là tốn nhiều bộ nhớ hơn và giao tiếp giữa các tab chậm hơn.',
    },
    'thread-share-b': {
      question: 'Vì sao khởi động một thread rẻ hơn khởi động một process?',
      options: [
        'Thread dùng lại bộ nhớ của process; chỉ cần một stack và register mới',
        'Thread không dùng CPU',
        'Thread bỏ qua scheduler',
        'Process phải được compile trước',
      ],
      explain: 'Một process mới cần OS dựng cả một address space mới. Thread sống trong address space đã có sẵn.',
    },
    'states-b': {
      question: 'Một process đang blocked nhận được dữ liệu từ mạng. Nó chuyển sang trạng thái nào tiếp theo?',
      options: ['Ready: nó chờ scheduler cấp cho một CPU', 'Running, ngay lập tức', 'Finished', 'Lại Blocked'],
      explain: 'Dữ liệu tới không có nghĩa là có CPU rảnh. Process vào hàng đợi ready và chạy khi được lên lịch.',
    },
    'context-switch-b': {
      question: 'Vì sao một time slice (quantum) quá nhỏ là ý tưởng tồi?',
      options: [
        'CPU dành phần lớn thời gian cho context switch thay vì việc thật',
        'Việc dài xong trước',
        'Process không thể block được nữa',
        'Nó biến thread thành process',
      ],
      explain: 'Mỗi lần switch tốn thời gian và làm nguội cache của CPU. Scheduler thật dùng slice vài mili giây.',
    },
    'rr-print-b': {
      options: ["[('A', 3), ('B', 4)]", "[('B', 3), ('A', 4)]", "[('A', 2), ('B', 4)]", "[('A', 4), ('B', 4)]"],
      explain: 'Slice 1: A (1), B (2), A xong ở 3, B xong ở 4.',
    },
    'conc-par-b': {
      question: 'Một máy tính chỉ có **một** core CPU chạy một web server xử lý 100 request “cùng lúc”. Đây là gì?',
      options: [
        'Concurrency mà không có parallelism: các request luân phiên nhau trên một core',
        'Parallelism',
        'Không phải cái nào',
        'Cả hai, vì có 100 request',
      ],
      explain: 'Trên một core, tại mỗi thời điểm chỉ một việc chạy. Các việc chồng lên nhau theo thời gian nhờ chuyển qua lại.',
    },
    'gil-io-b': {
      question: 'Code Python của bạn resize 10.000 ảnh bằng phép tính Python thuần. Thread hay process?',
      options: [
        'Process: việc là CPU-bound, và GIL chỉ cho một thread chạy code Python mỗi lúc',
        'Thread: chúng luôn chia việc ra các core',
        'Một thread là nhanh nhất',
        'asyncio',
      ],
      explain: 'Việc CPU-bound bằng Python thuần không nhanh hơn nhờ thread. Mỗi process riêng có interpreter và GIL của riêng nó.',
    },
    'race-b': {
      options: ['2', '3', '1', '0'],
      explain: 'A và B cùng đọc 0. B ghi 1, rồi C đọc 1 và ghi 2. A không bao giờ ghi, nên giá trị cuối là 2; với thứ tự khác có thể là 1 hoặc 3.',
    },
    'lock-b': {
      question: 'Cái giá của việc đặt lock quanh dữ liệu dùng chung là gì?',
      options: [
        'Các thread phải chờ nhau, nên lock quá nhiều làm chương trình chậm hoặc chạy tuần tự',
        'Dữ liệu được sao chép cho từng thread',
        'GIL bị tắt',
        'Không có giá nào',
      ],
      explain: 'Giữ critical section ngắn, và chỉ lock phần dùng chung.',
    },
    'deadlock-b': {
      question: 'Tình huống nào có thể gây deadlock?',
      options: [
        'Hai thread mỗi cái cần hai lock, và chúng lấy lock theo thứ tự ngược nhau',
        'Hai thread đọc cùng một biến',
        'Một thread lấy một lock rồi nhả ra',
        'Các thread không bao giờ dùng chung dữ liệu',
      ],
      explain: 'Một vòng “tôi giữ một cái, tôi chờ cái của bạn” chính là công thức. Một thứ tự lock cố định sẽ phá vòng đó.',
    },
    'fork-exec-b': {
      question: 'Ngay sau `fork()`, process con có gì?',
      options: [
        'Một bản sao bộ nhớ và các file đang mở của process cha, với PID mới của riêng nó',
        'Không có gì cho tới khi `exec()` chạy',
        'Cùng bộ nhớ với process cha, dùng chung như thread',
        'Chỉ các thread của process cha',
      ],
      explain: 'fork sao chép process (hệ thống hiện đại sao chép trang nhớ một cách lười, “copy on write”). Process con thường gọi exec ngay sau đó để chạy một chương trình khác.',
    },
    'lang-compare-b': {
      question: 'Go chạy nhiều việc cùng lúc bằng cách nào?',
      options: [
        'Goroutine: thread rất nhẹ khởi động bằng `go f()`, được Go runtime chia ra các core CPU',
        'Mỗi lúc chỉ một việc, giống Node.js',
        'Một GIL như Python',
        'Mỗi việc một process',
      ],
      explain: 'Goroutine khởi đầu với stack chỉ vài KB, nên một chương trình có thể chạy hàng trăm nghìn goroutine.',
    },
  },
  code: {
    'parallel-finish': {
      title: 'Thời điểm xong với k worker',
      prompt: 'Một pool gồm `k` worker chạy `tasks` (thời lượng, theo thứ tự). Mỗi task mới được giao cho worker rảnh **sớm nhất**. Trả về thời điểm mọi task đều xong. (Đây là cách `ProcessPoolExecutor` chia việc.) Dùng `heapq` cho thời điểm rảnh của các worker.',
      hint: 'Bắt đầu với một heap gồm `k` số 0. Với mỗi task: pop thời điểm rảnh sớm nhất `t`, push `t + task`. Đáp án là thời điểm lớn nhất trong heap.',
    },
    'detect-deadlock': {
      title: 'Phát hiện deadlock',
      prompt: '`waits_for` ánh xạ mỗi thread đang bị block sang thread mà nó đang chờ (một thread chờ tối đa một thread khác). Trả về `True` nếu có các thread chờ nhau thành một vòng: một deadlock.',
      hint: 'Từ mỗi thread, đi theo mũi tên chừng nào còn đi được, giữ một set các thread trên đường đi này. Gặp lại một thread nghĩa là có vòng.',
    },
  },
  explain: {
    'proc-thread-explain': {
      question: '“Process và thread khác nhau thế nào?” Đưa ra một ví dụ thật cho mỗi loại và nói Python thay đổi điều gì.',
      points: [
        'Process: một chương trình đang chạy với address space riêng; được cô lập, khởi động tốn hơn, giao tiếp bằng cách sao chép (pipe, socket)',
        'Thread: chạy bên trong một process và dùng chung bộ nhớ của nó; rẻ, chia sẻ dữ liệu nhanh, nhưng cần lock',
        'Một thread bị sập làm sập cả process; một process bị sập không ảnh hưởng process khác',
        'Ví dụ: tab trình duyệt / worker của Gunicorn là process; một server xử lý request trên các thread',
        'Python: GIL chỉ cho một thread chạy code Python mỗi lúc → thread cho I/O, process cho CPU',
      ],
      answer: 'Process là một chương trình đang chạy với address space riêng (code, heap, stack và file đang mở của riêng nó), và hệ điều hành giữ các process tách biệt, nên process này không đọc hay phá được bộ nhớ của process khác. Thread là một luồng thực thi bên trong một process; mọi thread của một process dùng chung bộ nhớ của nó, mỗi thread chỉ có stack và register riêng. Điều đó làm thread rẻ hơn khi tạo và chia sẻ dữ liệu rất nhanh, nhưng dữ liệu dùng chung cần lock, và một thread bị sập sẽ kéo sập cả process. Process an toàn hơn nhưng tốn hơn khi khởi động và phải sao chép dữ liệu để giao tiếp, qua pipe hay socket. Chrome chạy các tab thành process riêng để một trang lỗi không làm sập các trang khác; một web server xử lý nhiều request trên các thread bên trong một process. Trong CPython, GIL chỉ cho một thread chạy code Python mỗi lúc, nên tôi dùng thread hoặc asyncio cho việc I/O-bound, và process riêng (`multiprocessing` hoặc `ProcessPoolExecutor`) cho việc CPU-bound.',
    },
    'race-explain': {
      question: 'Giải thích race condition với `counter += 1`, lock sửa nó thế nào, và lock có thể gây ra vấn đề mới gì.',
      points: [
        '`counter += 1` là đọc, cộng, ghi: không atomic',
        'Hai thread đọc cùng một giá trị, cả hai ghi giá trị + 1 → một lần cập nhật bị mất; kết quả phụ thuộc thời điểm',
        'Một lock (mutex) chỉ cho một thread mỗi lúc vào critical section',
        'Lock thêm thời gian chờ; giữ critical section nhỏ',
        'Hai lock được lấy theo thứ tự khác nhau có thể gây deadlock → luôn lấy lock theo một thứ tự cố định',
      ],
      answer: '`counter += 1` trông như một bước nhưng thật ra là ba: đọc counter, cộng một, ghi lại. Nếu thread A đọc 0 và scheduler chuyển sang thread B trước khi A ghi, B cũng đọc 0; cả hai ghi 1, và một lần tăng bị mất. Chuyện đó có xảy ra hay không phụ thuộc vào thời điểm, nên nó được gọi là race condition: bug xuất hiện khi tải cao và biến mất khi bạn thêm một lệnh print. Cách sửa là biến ba bước thành một critical section bằng lock: `with lock: counter += 1`, để mỗi lúc chỉ một thread được ở bên trong. Lock có cái giá của nó: các thread phải chờ nhau, nên phần bị lock nên càng nhỏ càng tốt. Và khi có nhiều hơn một lock thì có một nguy cơ mới, deadlock: A giữ lock 1 và chờ lock 2 trong khi B giữ lock 2 và chờ lock 1, và cả hai chờ mãi mãi. Quy tắc thường dùng là mọi thread lấy lock theo cùng một thứ tự cố định.',
    },
  },
  primers: {},
}
