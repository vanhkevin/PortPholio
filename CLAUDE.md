# PortPholio — Project Rules

Rules riêng của project này, bổ sung trên global rules. File này là nguồn lưu ý chung cho mọi phiên
Claude (VS Code, terminal, claude.ai/code trên web): phiên web không đọc được ghi nhớ trên máy, nên
mọi lưu ý cần giữ lâu dài phải nằm ở đây.

## Stack
- Frontend (`frontend/`): React 19 + TypeScript + Vite + Tailwind v4 + Framer Motion + TanStack Query.
- Backend: Node.js + Express + Drizzle ORM.
- Database: Supabase (PostgreSQL, RLS).

## Supabase
- Dùng Supabase JS client cho queries, không connect trực tiếp DB.
- Migration nằm trong `supabase/migrations/NNN_<mô_tả>.sql`, **người dùng tự chạy** trong SQL Editor.
- Thứ tự khi đổi schema: commit migration → người dùng chạy SQL → kiểm tra → mới push code cần nó.
  Không bao giờ push code cần migration trước khi người dùng xác nhận đã chạy.
- Không hỏi các secret (service role key, VAPID private key, CRON_SECRET); người dùng tự thêm.

## Deploy
- Push lên `main` = Cloudflare Workers tự build và deploy (Worker `portpholio`, https://portpholio.vanhkevin.workers.dev, cấu hình `wrangler.jsonc`). Không dùng Vercel nữa.
- GitHub Actions (`ci.yml`, `deploy.yml`) chỉ chạy tay (`workflow_dispatch`): tài khoản GitHub bị khóa
  billing và người dùng muốn mọi thứ miễn phí. Không bật lại chạy theo push, không thêm dịch vụ trả phí.
- Commit message: Conventional Commits, tiếng Anh, ghi rõ triệu chứng, nguyên nhân, cách sửa, cách kiểm chứng.
- Thông báo đẩy do Cloudflare Worker gửi (`frontend/worker/index.ts`, cron trong `wrangler.jsonc`): 20:00 nhắc học, mỗi phút
  "Knowledge reminders" (1 mục glossary theo area và giờ đã chọn). Cài đặt ở bảng 1 dòng `notification_settings` (migration 013);
  hai loại dùng chung push subscription của thiết bị, chỉ hủy khi cả hai tắt (`ReminderToggle.tsx`).
  Khóa VAPID: build và secret Worker dùng cặp `BAeOErzN…` như `frontend/.env`. Push ký sai cặp bị từ chối (FCM 403, Apple 400 VapidPkHashMismatch).
  Bật thông báo từ `portpholio.vanhkevin.workers.dev`. Ngôn ngữ thông báo lấy theo EN/VI lúc lưu cài đặt gần nhất.
  Bấm thông báo kiến thức mở `/roadmap/term/<từ>` (`useSavedView.ts`): bài có `[[từ]]` (`getTermPlace`), không có thì bài đầu tiên nhắc
  tới từ đó (`getTermMention`), không có nữa thì mở ô tìm kiếm với từ đó (`state.searchFor` → `SearchDialog initialQuery`).

## Trang chủ `/` — khối 3D

- `components/portfolio/stackScene.ts` vẽ khối 4 tầng (Three.js, tải sau khi chữ đã hiện). Mỗi phần của `HomePage.tsx` có `data-scene="..."`, khớp tên với bảng `POSES`; thêm hoặc bớt phần thì sửa cả hai nơi.
- Màu nằm ở `palette.ts` (đen trắng, có bản sáng và tối). Scene ghi màu vào biến CSS trên `<html>` theo vị trí cuộn, rời trang chủ thì xóa. Đã thử đỏ và vàng kim, xanh ngọc, đỏ thương hiệu; người dùng chọn đen trắng (26/12/2026), đừng tự thêm màu.
- **Chữ không bao giờ được đè lên khối 3D**, ở mọi cỡ màn hình. Vị trí và cỡ khối không ghi sẵn: `measure()` đo chữ thật (`data-scene-title`, `data-scene-text`)
  rồi `fitPose` đặt khối vào chỗ trống, `keepOffText` giữ khoảng cách khi cuộn hoặc kéo xoay. Từ 1024px cột phải chỉ dành cho khối 3D, chữ luôn ở cột trái (trừ tên ở đầu trang);
  dưới 1024px chữ nằm trên nền đặc ở dưới khối. Phần mới phải gắn các thuộc tính này.
- Ảnh dự án: `src/assets/work/*.webp`, 1280×800.

## App `/roadmap` — "Road to Big Tech"
**Đang ẩn từ 29/12/2026** (người dùng chuyển sang học với Claude Code trong VS Code; project này giờ chỉ phát triển portfolio). Đừng viết thêm bài hay
tính năng cho app. Công tắc: `IS_ROADMAP_HIDDEN` trong `frontend/src/lib/roadmapAccess.ts`: khi `true`, `/roadmap` và `/journey` chuyển về `/`, menu không có
Journey, Worker không gửi thông báo. Code và dữ liệu Supabase giữ nguyên. Mở lại: đổi thành `false`; tên và `start_url` trong `manifest.webmanifest`,
tiêu đề PWA trong `index.html`, dự án thứ 4 ở trang chủ (`HomePage.tsx`, pose `work3` trong `stackScene.ts`) lấy lại từ commit ẩn app. Ticket Cyber 3–6 viết dở nằm trong `git stash`.

App học tập cá nhân (PWA), người dùng học hằng ngày trên iPhone 15 (PWA) và máy tính. Mọi thay đổi lên
`main` đến tay người dùng ngay, nên luôn kiểm tra trước khi push.

### Ngôn ngữ và nội dung
- Nguồn là **tiếng Anh**, trình độ A2–B1, kèm thuật ngữ chuyên ngành. Có nút **EN / VI** trên header (12/2026):
  lựa chọn lưu ở `localStorage` (`roadmap-lang`, `lib/lang.ts`), đổi ngôn ngữ thì tải lại trang (URL giữ màn hình).
  - Chữ giao diện: bọc bằng `tr('English text')` / `trNodes(...)` (`lib/i18n.ts`, `{0}` là tham số); bản tiếng Việt ở
    `data/i18n/vi.ts`, key = câu tiếng Anh. Thiếu key thì hiện tiếng Anh. Chữ mới trên giao diện phải bọc `tr` và thêm key.
    Không ghép câu từ nhiều mảnh `tr` (tiếng Việt khác trật tự từ): một câu = một key, số nhiều tách 2 key.
  - Bài học tiếng Việt: `data/lessons/vi/<bài>.ts` (`LessonVi`: cùng số block, cùng thứ tự, chỉ chữ; code/test/id lấy từ bản
    tiếng Anh), đăng ký trong `data/lessons/vi/index.ts`. Block lệch với bản tiếng Anh thì bài đó tự hiện tiếng Anh, nên sửa bài
    tiếng Anh phải sửa luôn bản tiếng Việt. Chỉ dịch khóa System Design, DSA, AI engineering (`lessons/ai.ts` + `lessons/nn.ts`, bản Việt ở `vi/ai.ts`, `vi/nn.ts` + `vi/tests/`) và Cybersecurity (`lessons/cyber.ts`, `tests/cyber.ts`, bản Việt `vi/cyber.ts`, `vi/tests/cyber.ts`); khóa khác giữ tiếng Anh.
  - Bài test tiếng Việt: `data/lessons/vi/tests/<bài>.ts` (`TestVi`, key = id câu hỏi kể cả câu `-b` trong variants.ts,
    primer key = concept/id). Đáp án giữ thứ tự tiếng Anh (đáp án đúng đứng đầu); câu “What does this print?” bỏ `question`
    và giữ nguyên các option. Thêm/bớt/đổi câu hỏi tiếng Anh mà không sửa bản tiếng Việt thì cả bài test hiện tiếng Anh
    và `check:lessons` báo lỗi.
  - Bài thi mock tiếng Việt: `data/lessons/vi/mockTests.ts` (`MockVi` theo ngày: code, explain, primers theo id; tên bài code
    giữ tiếng Anh; số `points` phải bằng bản tiếng Anh). Quiz lấy từ bài test của các bài học. Tiêu đề dịch bằng PATTERNS
    trong `data/i18n/vi.ts`. Thêm/bớt/đổi câu hỏi mock mà không sửa bản tiếng Việt thì bài mock đó hiện tiếng Anh và
    `check:lessons` báo lỗi.
  - "Read the code" tiếng Việt: `data/codeReading/vi/<file>.ts` (`CodeReadingVi`: problem, why, idea, notes theo đúng thứ tự),
    cùng tên file với bản tiếng Anh, đăng ký ở `VI_LOADERS` trong `data/codeReading/index.ts`. Code, input/output, complexity
    lấy từ bản tiếng Anh. Số notes lệch thì bài đó hiện tiếng Anh và `check:lessons` báo lỗi. Đã dịch cả 14 nhóm.
  - **Giữ nguyên tiếng Anh các thuật ngữ quan trọng**: System Design, Big O, Hash Map, Two Pointers, Sliding Window, Stack,
    Binary Search, Linked List, Tree, Heap, Graph, DP, TCP/UDP/TLS/HTTP/DNS, latency, bandwidth, round trip, cache,
    load balancer, replication, index, transaction, thread, process, deadlock, test case, flashcard, quiz… và tên bài NeetCode.
    Khóa glossary `[[key|chữ hiển thị]]` giữ key tiếng Anh, chỉ dịch chữ hiển thị.
- Thuật ngữ khó trong bài: đánh dấu `[[key]]` hoặc `[[key|chữ hiển thị]]`, và thêm vào
  `frontend/src/data/lessons/glossary.ts` dạng `{ area, en, example }`: giải thích tiếng Anh dễ hiểu +
  **một ví dụ thực tế**. `area` là nhóm của từ.
- Thẻ lý thuyết chỉ chọn kiến thức đáng giá nhất: hay hỏi khi phỏng vấn, dùng nhiều khi đi làm, rèn tư
  duy. Mỗi thẻ trả lời: nhận ra khi nào dùng, mô hình tư duy, mẫu dùng lại, đánh đổi, lỗi hay gặp, dùng ở đâu
  khi đi làm.
- Mọi link nguồn (kể cả `#anchor`) và mọi output in ra trong ví dụ phải được kiểm tra thật trước khi push.
- Mỗi bài nên có khung `{ type: 'callout', tone: 'compare' }` ("In other languages") ở những chỗ đáng so sánh:
  ngôn ngữ khác (C, Java, JavaScript, Go, Rust…) làm việc đó thế nào, điểm mạnh / yếu so với Python.
- Hàm/công cụ Python mới hay dùng: thêm vào `frontend/src/data/reference/python.ts` (ví dụ có comment output,
  `check:lessons` chạy và so khớp từng dòng print).

### Bài học (`frontend/src/data/lessons/`)
Mỗi bài mới phải có đủ:
- Bài học (`python.ts`, `pythonSyntax.ts`, `dsa.ts`, `cs.ts`), `videos` (YouTube id đã kiểm tra qua oEmbed).
- Bài viết gọn kiểu w3schools (12/2026, đã áp dụng cho cả khóa DSA): mỗi mục 2–3 câu + 1 ví dụ, tối đa ~3 bài tập,
  quiz cuối bài 2 câu.
- Khóa System Design và Cybersecurity: chỉ đưa code (Python hay ngôn ngữ khác) khi chính đoạn code là kỹ năng cần học
  (vd parameterized query, verify HMAC/JWT, PKCE, escape HTML, kiểm tra owner); còn lại giải thích bằng chữ, ví dụ số, sơ đồ.
  Bài không có code thì test không có bài code và không có câu “What does this print?”. Giữ nguyên `## heading` mà primer trỏ tới và id bài.
- Test trong `tests/`: phần trắc nghiệm 6 concept, **mỗi concept 2 câu** (câu thứ hai trong
  `tests/variants.ts` hoặc file variants của bài; làm lại thì đổi câu ở concept làm sai) + 1 bài code
  + 1 câu phỏng vấn; primer 1–3 dòng. (Bài cũ chưa rút gọn còn ~12 concept.) Task "Lesson:" bị khóa cho tới khi qua test.
- Đáp án đúng không được thường xuyên là câu dài nhất (25/12/2026 đã cân lại toàn bộ, trước đó 81% số câu đoán được theo độ dài);
  đáp án sai phải nghe hợp lý, dài ngang đáp án đúng, không trùng ý nhau. Bài tập không được chép lại code mẫu trong bài.
- Nguồn cho từng concept/bài trong `tests/sources.ts`.
- **Challenge first** (12/2026): mỗi bài có một thử thách ngắn trong `challenges.ts` (bản Việt ở `vi/challenges.ts` cho bài có bản Việt),
  kiểu `guess` (đoán, đáp án đúng đứng đầu) hoặc `code`. Làm được bằng kiến thức có trước bài, không nhắc tên kỹ thuật của bài; `lookFor` = điều cần tìm khi đọc.
  Bài bị đóng cho tới khi trả lời hoặc bấm "I’m stuck" (`hooks/useChallengeGate.ts`); bài đã có tiến độ, link có `#mục` và kết quả tìm kiếm thì mở thẳng.
  Kết quả lưu ở roadmap_code key `<bài>:challenge`, code ở `<bài>:challenge-code`. Không đưa thử thách vào chỉ mục tìm kiếm.
- **Học từng bước** (12/2026, khóa System Design và Cybersecurity): bài có câu kiểm tra nhanh trong `checks/<khóa>.ts` (bản Việt `vi/checks/<khóa>.ts`)
  thì mở theo từng bước: đọc một mục `## `, chữ ẩn đi, trả lời một câu, đi tiếp; câu sai quay lại ở bước "Once more" trước bài test.
  **Mỗi mục `## ` đúng một câu, cùng thứ tự** (thêm/bớt mục phải sửa cả hai file, lệch thì bài tự về dạng một trang và `check:lessons` báo lỗi).
  Câu hỏi là tình huống ngắn, chỉ dùng kiến thức của mục đó, không trùng câu trong test, không đưa vào chỉ mục tìm kiếm.
  Bước dựng ở `lib/lessonSteps.ts`, trạng thái ở `hooks/useLessonSteps.ts` (roadmap_code key `<bài>:steps`), giao diện `learn/LessonStepper.tsx`.
  Link có `#mục`, tìm trong bài và nút "One page" thì hiện cả bài. Lộ trình của khóa có bài kiểu này là `CourseJourney.tsx` (`JOURNEY_COURSES`).
- **Ticket thực hành** (12/2026, khóa Cybersecurity): tình huống ở công ty hư cấu Paperkite (`tickets/company.ts`), mỗi ticket một file trong `tickets/`,
  đăng ký theo id bài ở `tickets/index.ts`, chữ tiếng Việt ở `vi/tickets/index.ts` (cùng số goals/hints/steps, cùng id rules/questions; email và log giữ tiếng Anh).
  Người học điều tra bằng terminal (`miniShell`, chỉ đọc) và các tab Mail/People/Machines/Blocklist, chấm bằng **trạng thái công ty sau cùng** + báo cáo
  (`lib/ticketEngine.ts`, `rules`), giao diện `learn/TicketCard.tsx`. Không bắt buộc để qua bài: là một bước trước "Once more", anchor `#lesson-ticket`,
  danh sách ở đầu lộ trình (`CourseJourney`). Trạng thái lưu ở roadmap_code key `<bài>:ticket`, xong = item `ticket`. `miss` chỉ chỗ sai, không nói đáp án.
  Mỗi ticket nên có một bẫy (người vô tội trông đáng ngờ) và một dấu hiệu lặng lẽ không ai báo. `check:lessons` chạy lời giải, bỏ từng bước và thử xử lý nhầm từng người/máy/email.
- "Learn first" cho từng concept, bài code và câu phỏng vấn trong `tests/primers.ts` (cả bài phỏng vấn thử, key
  `mock-<ngày>`, phải ghi `lessonId`): giải thích ý cần để trả lời bằng chữ đơn giản + một ví dụ nhỏ, **không lộ đáp án**
  của cả hai câu cùng concept, và `section` = tên một mục trong mục lục bài. Ví dụ Python ghi output bằng `# comment`
  (`check:lessons` chạy và so khớp). Đã có cho tuần 1 (dsa-arrays-hashing, net-latency-tcp, mock 22/11) và tuần 2
  (dsa-two-pointers, dsa-sliding-window, net-udp-tls, mock 29/11), tuần 3–4 (`primersWeek34.ts`: dsa-stack, dsa-binary-search,
  net-http-dns, mock 06/12 và 13/12), dsa-tries, dsa-heap, dsa-backtracking, dsa-graphs, mock 10/01, 17/01 và 24/01/2027; bài khác viết dần theo góp ý của người dùng.
  Mỗi `## heading` (kể cả nhiều heading trong một khối text) là một mục lục riêng (`splitTextSections`, `sectionAnchor`).
- Test **chỉ được dùng kiến thức bài đó hoặc bài trước đã dạy**; thiếu thì dạy thêm trong bài hoặc đổi câu.
- Chạy `npm run check:lessons` (chạy Python thật trên mọi ví dụ, bài tập và câu "What does this print?").
- Thêm task vào lịch trong `frontend/src/data/roadmap/plan.ts`. Đổi lịch không được làm đổi id của task
  ở các ngày khác (id = `ngày:slug-tiêu-đề`; tiến độ đã lưu dựa vào id).
- Mục lục bài và tìm kiếm tự sinh từ cấu trúc bài (`## heading`, bài tập, sơ đồ động).
  Sơ đồ động mới: thêm vào `components/learn/visuals` và `VISUAL_TITLES`.
- Thẻ AI/Career nằm ở `data/roadmap/practicalReferences.ts`, gắn vào task theo tiêu đề (`PRACTICAL_RULES`).
- Không còn tab Library (bỏ 12/2026): mọi kiến thức tìm qua ô tìm kiếm, kết quả xếp theo khóa và Day.

### Khóa học, lộ trình tháng và bài kiểm tra
- Lộ trình chia theo tháng từ 16/11/2026: `m1` (16/11–13/12), `m2` (14/12–31/12), từ 2027 là các phase cũ.
- Courses → Big Tech → **Topics** (`data/course.ts`, `components/roadmap/CourseView.tsx`) gom mọi thứ theo chủ đề; người học
  học bất kỳ bài nào, lúc nào; test của bài nằm cuối mỗi bài (làm lại được). Bài mới phải thêm vào đúng module ở đây.
- Bài chưa viết trong lịch dùng `plannedLesson(id, title, kind)` trong `plan.ts`; khi viết bài, `id` và `title`
  phải trùng y hệt để id task không đổi (plan.ts báo lỗi nếu lệch).
- Phỏng vấn thử: `data/lessons/mockTests.ts`, theo ngày. Cuối tuần (CN) = quiz bài trong tuần + 1 bài code + 2 câu
  nói, dễ hơn; cuối tháng = quiz cả tháng + 2 bài code + 4 câu nói, có đồng hồ. Chỉ dùng kiến thức đã dạy.
- Học theo **Day**, không theo lịch (`data/roadmap/studyDays.ts`): ngày lịch trong `plan.ts` vẫn là nguồn thứ tự, id task,
  bài test tuần/tháng (`mock-<ngày>`), nhưng được gộp trong từng tuần thành Day 1, 2, … mỗi Day ~1–3 giờ (`estimateMinutes`),
  tiêu đề = tên kiến thức. Không bao giờ tách một ngày lịch (id, ghi chú, đáp án giữ nguyên). "Today" = Day đầu tiên còn
  task bắt buộc chưa xong (`getCurrentDay`); task "Optional" không tính giờ. Ghi chú/file lưu dưới `day.key` (ngày đầu của Day),
  đọc theo mọi ngày trong `day.dates`. Nhắc học (`api/remind.ts`) đếm task tick từ nửa đêm giờ VN.
- **Track riêng tư** (vd "Gateway of Asia"): repo này CÔNG KHAI, nên nội dung track riêng tư **không bao giờ** nằm trong
  repo hay bundle JS. Nội dung để ngoài mọi repo, ở `My Project/private-tracks/<id>/` cạnh PortPholio (GOA:
  `private-tracks/goa/goa-track.ts`; KHÔNG commit vào repo GOA), kiểm tra và sinh SQL
  bằng `npx tsx scripts/build-private-track.ts <track.ts> <out.sql>`, người dùng dán SQL vào SQL Editor (bảng
  `roadmap_private_tracks`, RLS chỉ owner, migration 012). App tải khi owner đăng nhập (`lib/privateTracks.ts`) rồi đăng ký
  vào LESSON_BY_ID / LESSON_TESTS / GLOSSARY / TASK_BY_ID / ngày học (`lib/privateTrackRegistry.ts`). URL
  `/roadmap/track/<id>[/day/<n>]`. Id task = `<track>:<lessonId>` (đổi ngày không mất tiến độ). Track riêng không có
  ghi chú/file (cột `day` là DATE). Không dùng tên khách hay số liệu thật trong nội dung.
- Track Ethical Hacking (`security`) đã bỏ 12/2026 vì trùng khóa Cybersecurity; nội dung còn ở `private-tracks/security/` (ngoài repo),
  link lab thực hành (PortSwigger, Bandit, Wireshark, Juice Shop) đã chuyển vào `furtherReading` của bài Cyber.
- **Nhiệm vụ (mission) và soi lỗi (spot)** cho track riêng (engine vẫn giữ, từng dùng cho track Ethical Hacking): khối `mission` là mục tiêu mô phỏng
  viết bằng dữ liệu (`lib/missionEngine.ts`: luật đầu tiên khớp sẽ trả lời; `needs`/`id` = bước; `foul` = ra ngoài scope, trừ điểm), không gửi gì ra mạng.
  `missions` trong test = Boss (không bắt buộc nếu test có quiz). `walkthrough` phải ra flag, `build-private-track.ts` chơi thử để kiểm tra. Tên công ty hư cấu, host
  `.example`, IP 203.0.113.x/198.51.100.x. Điểm lưu ở roadmap_code (`<bài>:<mission>`), cấp bậc tính ở `lib/agentRank.ts`. Push app trước, dán SQL sau.
  Mission terminal có `files` thì chạy bằng `lib/miniShell.ts` (ls, find, grep, cut, sort, uniq… và pipe; chỉ đọc): viết bài theo hành vi bash thật,
  đáp án dùng luật `submit …` để không dò được flag bằng `grep -r`. Track riêng dùng được block `code`/`exercise` và test `code` (Python chạy thật khi build).
- Pass test = pass quiz (`getRequiredItemIds`); Coding/Interview/Boss là luyện thêm, chỉ bắt buộc khi test không có quiz. Áp dụng cả bài thi tuần/tháng.
  Test nằm ngay dưới task bài học ở trang Study (nút Take test, `#test-<lesson id>` mở và cuộn tới).
- Test đã pass thì luôn tính là pass; làm lại thoải mái (kết quả mỗi lần + điểm cao nhất lưu trong `choice-state`).
- URL giữ màn hình đang mở (`hooks/useSavedView.ts` → `useRoadmapRoute`): `/roadmap/today` (Day hiện tại),
  `/roadmap/day/<n>` (`#test` = cuộn tới bài test tuần), link cũ `/roadmap/today/<ngày>` tự chuyển sang Day chứa ngày đó,
  `/roadmap/courses[/<khóa>[/topics|schedule]]`, `/roadmap/notes`, `/roadmap/learn/<id>[#<mục>]`.
  `/roadmap` (start_url của PWA) mở lại tab lần trước, Today luôn mở Day hiện tại. Đổi Day/chế độ/topic dùng `replace`,
  đổi tab thì thêm vào lịch sử. Màn hình mới phải có path, không giữ trạng thái chỉ trong state.
- Flashcard (`lib/reviewDeck.ts`, lưu trong roadmap_code key `review-deck`, ôn 1/3/7/30 ngày): câu trắc nghiệm sai,
  từ đã tra, bài code của test bị Submit sai hoặc đã mở Solution, câu phỏng vấn chưa đủ ý. Ref của code/explain là
  `<testId>/<itemId>` (testId = id bài hoặc `mock-<ngày>`). Loại thẻ mới phải thêm vào `cardSchema`; `parseDeck` bỏ
  qua từng thẻ không đọc được chứ không xóa cả bộ.
- Key lưu đáp án của test luôn bắt đầu bằng id của test (`<id>:test:…`). Đừng đặt tên biến cục bộ là `id`
  trong `LessonTestCard` (12–16/11/2026 lỗi này làm đáp án lưu sai key; có đọc bù key cũ).
- Ba tab: **Study** (id `today`), **Courses**, **Notes**; các khóa trong `data/courses.ts`. Link cũ `/roadmap/plan…`, `/roadmap/library…` tự chuyển.
- **Trang Study** (thiết kế lại 26/12/2026): thẻ lớn `NextStepCard` nêu đúng một việc tiếp theo (`lib/nextStep.ts`: học bài → test → tick → việc khác; vừa xong một Day
  trong hôm nay thì ôn thẻ rồi "Hôm nay xong rồi"), con đường các Day (`DayPath`, bản đồ đầy đủ mở bằng "All days"), hàng 3 số (`StudyTimeCard`), rồi danh sách task.
  Đọc tới cuối bài thì lưu roadmap_code key `<bài>:read`. Màu mỗi khóa ở `index.css` (`data-course`, biến `--course`), hình ở `CourseArt`; khóa mới thêm cả hai.
  Ghi chú/tài liệu/Scratchpad mở bằng nút (`Sheet`, máy tính); điện thoại thì cuộn tới phần đó trong trang (tránh lỗi bàn phím iOS với `fixed`).
  Syne không có chữ tiếng Việt: tiêu đề lớn bản VI dùng Inter.
- Tìm kiếm (`lib/searchIndex.ts`, `SearchDialog`) đọc mọi Day của mọi khóa, xếp theo khóa → Day; từ, hàm Python, thẻ lý thuyết hiện ngay
  thành câu trả lời. **Không đưa đáp án, giải thích, lời giải, gợi ý, flag vào chỉ mục.** Block bài mới phải thêm vào `lessonEntries`.
  Câu tìm được đọc ở `lib/searchQuery.ts`: bỏ từ đệm (`lib/normalize.ts`), gõ có dấu thì phải khớp dấu (không dấu thì khớp mọi dấu), từ đồng nghĩa Việt – Anh
  và câu hỏi theo chủ đề ("lỗi bảo mật" → SQL injection, XSS…) ở `data/searchSynonyms.ts`, sửa lỗi gõ khi từ đó không có trong bài. Từ hiếm nặng điểm hơn từ hay gặp;
  thẻ chỉ lên đầu khi tên thẻ khớp. Bài mới có thuật ngữ tiếng Anh mà người học hay gõ tiếng Việt thì thêm vào `SEARCH_SYNONYMS`; câu hỏi hay gặp mà chưa có từ trong
  glossary thì thêm vào glossary. Sửa tìm kiếm hoặc thêm nhiều bài thì chạy `npm run check:search` (câu tìm thật kèm Day phải ra, cả EN và VI).
- **Weak spots** (`lib/weakSpots.ts`, Courses → khóa → Weak spots): ý sai lấy từ flashcard (level < 2) và lần làm gần nhất của bài test; luyện ở đây
  không đẩy sớm thẻ chưa tới hạn (`practiceCard`). **Module test** của khóa riêng (`lib/moduleTests.ts`, id `module-<khóa>-<module>`): 15 câu trộn, ở Day cuối
  module, không khóa gì. Id câu hỏi chỉ duy nhất trong một bài: test trộn nhiều bài phải truyền `keyOf={getMixedKey}` cho `ChoiceTest`.
- **Big Tech = 5 khóa** `python` / `dsa` (DSA & Interviews) / `systems` (System Design) / `ai` (AI Engineering, từ 12/2026) / `cyber` (Cybersecurity, khung 12/2026: phase `p5`, Week 52–62, task kind `security`, 26 bài `plannedLesson` id `cyber-*`, 11 module, viết dần từng module; id và tiêu đề đã cố định) (`PLAN_TRACKS` trong `studyDays.ts`). Courses ghim System Design rồi Cybersecurity lên đầu (`ORDER` trong `data/courses.ts`). Chương trình mỗi khóa đối chiếu với roadmap.sh (cyber-security, python, datastructures-and-algorithms, system-design, ai-engineer) làm checklist: chủ đề quan trọng còn thiếu được thêm vào `COURSE` dạng `topic(...)` ("Sẽ có sau"); chỉ lấy danh sách chủ đề, bài tự viết, không chép nội dung roadmap.sh. Tab Roadmap của mỗi khóa (`CourseRoadmap.tsx`) lấy phần của khóa từ `COURSE_PARTS` trong `data/course.ts`; khóa Cyber có bản Việt cho cả 11 module; Module 1–11 đã viết đủ 26 bài (`cyber-cia-threats`, `cyber-threat-modeling`, `cyber-hashing`, `cyber-encryption`, `cyber-signatures`, `cyber-passwords`, `cyber-sessions-jwt`, `cyber-oauth`, `cyber-injection`, `cyber-xss-csrf`, `cyber-access-control`, `cyber-tls-mitm`, `cyber-network-defense`, `cyber-least-privilege`, `cyber-secrets-supply-chain`, `cyber-logging-detection`, `cyber-incident-response`, `cyber-social-engineering`, `cyber-malware`, `cyber-password-attacks`, `cyber-hardening`, `cyber-zero-trust`, `cyber-backups`, `cyber-port-scanning`, `cyber-packet-capture`, `cyber-security-review`). Glossary area `Security` chưa có trong `KNOWLEDGE_AREAS` vì CHECK của `notification_settings.knowledge_areas` (migration 013) chưa cho phép; muốn thêm phải có migration. Lộ trình gốc
  (`STUDY_DAYS`, `MAIN_TRACK='bigtech'`) vẫn nằm bên dưới: ngày lịch, id task, ghi chú, trang Topics/Progress. Mỗi khóa lấy task của mình từ
  từng Day gốc và đánh số lại từ Day 1 (`getPlanTrack`: python → python; cs/sd → systems; ai → ai; còn lại, mock interview → dsa; week quiz → khóa
  có nhiều bài học nhất trong tuần). Day gốc → Day khóa: `getPlanDay` / `formatPlanDay`; task → `getPlanDayOfTask`. URL không có khóa
  (`/roadmap/today`) mở khóa của việc kế tiếp trong lộ trình; link cũ `/roadmap/day/<n>` là số Day gốc. Chọn Day phải kèm `track`.
- **Read the code** (bài NeetCode): đề viết lại bằng lời mình (không chép đề LeetCode) + ví dụ + ý tưởng + Big O + lời giải cơ bản
  nhất bằng Python / JavaScript / PHP / Java (cùng cách giải, cùng tên biến) + ghi chú khác biệt giữa các ngôn ngữ. Dữ liệu ở
  `data/codeReading/<nhóm>.ts`, đăng ký nhóm trong `LOADERS` (`data/codeReading/index.ts`), tải lười khi mở. Đã có: Arrays & Hashing, Two Pointers, Sliding Window, Stack, Binary Search, Linked List, Trees, Tries, Heap, Backtracking, Graphs, Advanced Graphs, 1-D DP, 2-D DP.
  Mỗi lời giải phải chạy thật bằng cả 4 ngôn ngữ với vài test trước khi push. Không đưa lời giải vào chỉ mục tìm kiếm.
- Đăng nhập Google bị Supabase trả về Home (Site URL): `App.tsx` thấy `#access_token`/`?code=` thì chuyển sang `/roadmap`, giữ hash.
- Chuyển màn hình không có hiệu ứng vào/ra, và cuộn do `hooks/useScrollMemory.ts` lo: back từ bài học về đúng chỗ cũ. CSS bật
  `scroll-behavior: smooth`, nên nhảy trang phải dùng `jumpTo` (instant); đừng gọi `window.scrollTo` cạnh `navigate` (màn hình cũ bị giật).

### Dữ liệu và đồng bộ giữa các máy
- Mọi tài khoản đã đăng nhập có ghi chú, file, scratchpad, tiến độ bài học riêng (`user_id`, migration 011, 014; file ở
  `roadmap-files/<user id>/...`). Chỉ owner mới tick task lộ trình, có track riêng, nhắc học, lịch ôn task (`roadmap_reviews`).
- Đọc Supabase qua `fetchAllRows` (vượt giới hạn 1.000 dòng, cần `order` ổn định).
- `lib/queryPersistence.ts` lưu bản sao dữ liệu học vào localStorage để mở nhanh và dùng offline.
  Bản sao khôi phục có `updatedAt: 0` (luôn cũ). Các query được lưu phải `refetchOnMount: 'always'`,
  không dùng `staleTime: Infinity`.
- Thứ gì ghi ngược lên server (bài test, bộ flashcard) phải đợi dữ liệu được cập nhật sau
  `PAGE_LOADED_AT` (hoặc đang offline). Không dùng `isFetchedAfterMount` (không bao giờ true khi key đổi
  sau đăng nhập → Day test treo). Sai một trong hai điều này thì máy tính và iPhone hiện tiến độ khác nhau.

### Lỗi đã gặp — đừng lặp lại
- `components` của react-markdown phải khai báo ở cấp module (object inline làm GlossTerm remount, đóng thẻ giải thích).
- Trên iPhone, nút dùng khi bàn phím đang mở phải xử lý ở `pointerdown` (iOS bỏ mất `click` đầu tiên);
  thanh công cụ cạnh ô nhập không dùng `position: fixed`.
- Phần tử kéo được (vuốt câu hỏi) không được nuốt thao tác cuộn ngang của code bên trong.
- Grid chứa code/bảng dài cần `grid-cols-1` + `min-w-0`, nếu không trang bị tràn ngang trên điện thoại.

### Kiểm tra trước khi push (trong `frontend/`)
- `npx tsc -b`, `npm run lint` (0 lỗi), `npm run check:lessons`, `npm run build`.
- Thay đổi giao diện: kiểm tra ở bề ngang điện thoại (390px) — không tràn ngang, không chữ bị cắt.
- Lỗi chỉ có trên iPhone thật mà Playwright WebKit không tái hiện được: nói rõ với người dùng và nhờ họ thử.

### Làm việc với người dùng
- Trả lời tiếng Việt, xưng "tôi", gọi "bạn"; ngắn gọn.
- Việc cần người dùng tự làm (chạy SQL, cấu hình): chỉ đưa bước tiếp theo, chờ kết quả rồi mới sang bước sau.
- Người dùng sẽ góp ý về độ dài/độ khó sau khi học thử tuần 0–1; các bài từ tuần 2 cần chỉnh theo góp ý đó.
