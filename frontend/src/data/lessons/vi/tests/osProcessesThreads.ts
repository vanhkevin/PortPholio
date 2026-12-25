import type { TestVi } from '../types'

export const OS_PROCESSES_THREADS_TEST_VI: TestVi = {
  choice: {
    'thread-share': {
      question: 'Các thread trong cùng một process dùng chung những gì?',
      options: [
        'Bộ nhớ: biến global, heap và các file đang mở',
        'Không gì cả; mỗi thread có bộ nhớ riêng',
        'Stack và các thanh ghi CPU, nhưng không dùng chung heap',
        'Chỉ các register của CPU',
      ],
      explain: 'Dùng chung bộ nhớ làm thread rẻ và trao đổi dữ liệu nhanh, và cũng là nguồn gốc của race condition.',
    },
    states: {
      question: 'Một process đang chạy yêu cầu đọc một file từ đĩa. Nó chuyển sang trạng thái nào?',
      options: [
        'Blocked (đang chờ), để CPU chạy process khác',
        'Ready: nó xếp hàng chờ tới lượt dùng CPU như mọi process khác',
        'Running: nó giữ CPU cho tới khi ổ đĩa trả dữ liệu về cho nó',
        'Finished',
      ],
      explain: 'Đĩa và mạng chậm hơn CPU hàng triệu chu kỳ. Vừa chờ vừa giữ CPU là lãng phí nó.',
    },
    'conc-par': {
      question: 'Concurrency và parallelism khác nhau thế nào?',
      options: [
        'Concurrency là thay phiên nhau; parallelism là chạy cùng một lúc',
        'Hai cái giống nhau',
        'Concurrency dành cho các request qua mạng; parallelism dành cho việc đọc file',
        'Concurrency cần nhiều core; parallelism thì chạy được trên một core nhờ chuyển qua lại',
      ],
      explain: 'Một core cho bạn được [[concurrency]] (chuyển qua lại). Chỉ nhiều core mới cho bạn [[parallelism]].',
    },
    'gil-io': {
      question: 'Script Python của bạn tải 200 trang web. Dùng thread hay process?',
      options: [
        'Thread hoặc asyncio: công việc chủ yếu là chờ',
        'Process: thread không bao giờ giúp được gì trong Python',
        'Không cái nào: một vòng lặp luôn nhanh nhất',
        'Process: một lần tải luôn làm CPU bận rộn, nên nó cần một core của riêng mình',
      ],
      explain: '[[gil|GIL]] chỉ quan trọng khi đang chạy code Python. Việc I/O-bound tốn thời gian chủ yếu vào chờ, nên các thread chờ chồng lên nhau được.',
    },
    race: {
      question: 'Vì sao hai thread cùng chạy `counter += 1` có thể làm mất một lần cập nhật?',
      options: [
        'Chuyển thread giữa lúc đọc và lúc ghi làm mất một lần cập nhật',
        'Số int của Python không dùng chung được, nên mỗi thread luôn sửa một bản sao riêng của mình',
        'GIL khiến chuyện này không thể xảy ra',
        'Vì `+=` tạo ra một thread mới',
      ],
      explain: 'Thao tác này không [[atomic]]. Kết quả phụ thuộc vào thời điểm: một [[race condition]].',
    },
    deadlock: {
      question: 'Thread A giữ lock 1 và chờ lock 2. Thread B giữ lock 2 và chờ lock 1. Đây là gì, và cách sửa đơn giản là gì?',
      options: [
        'Deadlock; bắt mọi thread lấy lock theo cùng một thứ tự',
        'Một race condition; thêm một lock thứ ba mà cả hai thread cùng phải lấy',
        'Một context switch; dùng quantum lớn hơn để cả hai thread kịp chạy xong',
        'Chờ bình thường; nó sẽ tự hết',
      ],
      explain: 'Với một thứ tự chung (luôn lấy lock 1 trước lock 2), không thể hình thành một vòng các thread chờ nhau.',
    },
    'thread-share-b': {
      question: 'Vì sao khởi động một thread rẻ hơn khởi động một process?',
      options: [
        'Thread dùng lại bộ nhớ của process; chỉ cần một stack và register mới',
        'Thread không dùng CPU',
        'Thread bỏ qua scheduler, nên CPU chạy chúng được ngay mà không cần một context switch nào cả',
        'Process phải được biên dịch lại mỗi lần khởi động, còn thread thì chỉ biên dịch đúng một lần',
      ],
      explain: 'Một process mới cần OS dựng cả một address space mới. Thread sống trong address space đã có sẵn.',
    },
    'states-b': {
      question: 'Một process đang blocked nhận được dữ liệu từ mạng. Nó chuyển sang trạng thái nào tiếp theo?',
      options: ['Ready: nó chờ scheduler cấp cho một CPU', 'Running: dữ liệu vừa tới là nó được trả lại CPU ngay lập tức', 'Finished', 'Lại Blocked'],
      explain: 'Dữ liệu tới không có nghĩa là có CPU rảnh. Process vào hàng đợi ready và chạy khi được lên lịch.',
    },
    'conc-par-b': {
      question: 'Một máy tính chỉ có **một** core CPU chạy một web server xử lý 100 request “cùng lúc”. Đây là gì?',
      options: [
        'Concurrency mà không có parallelism: các request luân phiên nhau trên một core',
        'Parallelism: cả 100 request đều đang được phục vụ ở đúng cùng một thời điểm',
        'Không phải cái nào',
        'Cả hai: 100 request là đủ để ngay cả một core cũng chạy được vài cái cùng một lúc',
      ],
      explain: 'Trên một core, tại mỗi thời điểm chỉ một việc chạy. Các việc chồng lên nhau theo thời gian nhờ chuyển qua lại.',
    },
    'gil-io-b': {
      question: 'Code Python của bạn resize 10.000 ảnh bằng phép tính Python thuần. Thread hay process?',
      options: [
        'Process: việc là CPU-bound, và GIL chỉ cho một thread chạy code Python mỗi lúc',
        'Thread: chúng dùng chung bộ nhớ, nên các ảnh được chia đều ra cho mọi core của máy cùng làm',
        'Một thread là nhanh nhất',
        'asyncio',
      ],
      explain: 'Việc CPU-bound bằng Python thuần không nhanh hơn nhờ thread. Mỗi process riêng có interpreter và GIL của riêng nó.',
    },
    'race-b': {
      options: ['2', '3', '1', '0'],
      explain: 'A và B cùng đọc 0. B ghi 1, rồi C đọc 1 và ghi 2. A không bao giờ ghi, nên giá trị cuối là 2; với thứ tự khác có thể là 1 hoặc 3.',
    },
    'deadlock-b': {
      question: 'Tình huống nào có thể gây deadlock?',
      options: [
        'Hai thread mỗi cái cần hai lock, và chúng lấy lock theo thứ tự ngược nhau',
        'Hai thread cùng đọc một biến ở cùng một thời điểm mà không lấy lock nào cả',
        'Một thread lấy một lock, làm xong việc rồi thả lock đó ra trước khi lấy lock tiếp theo',
        'Các thread không bao giờ dùng chung dữ liệu',
      ],
      explain: 'Một vòng “tôi giữ một cái, tôi chờ cái của bạn” chính là công thức. Một thứ tự lock cố định sẽ phá vòng đó.',
    },
  },
  code: {},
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
  },
  primers: {},
}
