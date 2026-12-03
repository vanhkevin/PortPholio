import type { CodeReadingVi } from '../types'

export const TRIES_VI: Record<string, CodeReadingVi> = {
  'implement-trie-prefix-tree': {
    problem: 'Xây class `Trie` (cây tiền tố) cho các từ chữ thường với ba method: `insert(word)`, `search(word)` (từ này có được insert đúng y như vậy không?) và `startsWith(prefix)` (có từ nào đã insert bắt đầu bằng prefix này không?).',
    idea: 'Mỗi node lưu các con trong một map từ chữ cái tới node, cộng một cờ “có từ kết thúc ở đây”. Insert đi xuống từng chữ và tạo node còn thiếu. Search đi theo cùng cách; thiếu một chữ nghĩa là “không”. `search` cần thêm cờ kết thúc, `startsWith` thì không.',
    notes: [
      'Một class dữ liệu nhỏ: Python và JS gán field trong constructor. PHP khai báo field public có kiểu (`public array $children = []`). Java khai báo field với giá trị mặc định và không cần constructor.',
      'Java `putIfAbsent(ch, new TrieNode())` chỉ thêm con khi chữ đó chưa có, bản một dòng của câu `if` mà các ngôn ngữ kia viết ra.',
      'Style tên method: `starts_with` trong Python, `startsWith` ở các ngôn ngữ khác. Trên LeetCode stub Python vẫn giữ `startsWith` để mọi ngôn ngữ khớp nhau.',
      'PHP đánh dấu helper là `private function find`; Python không có method private thật (dấu `_` ở đầu chỉ là quy ước), còn JS dùng `#find` cho method private thật.',
    ],
  },
  'design-add-and-search-words-data-structure': {
    problem: 'Xây `WordDictionary` với `addWord(word)` và `search(word)`. Trong `search`, ký tự `.` khớp với một chữ cái bất kỳ. Trả về có từ nào đã thêm khớp hay không.',
    idea: 'Lưu các từ trong một trie. Search bằng đệ quy theo chiều sâu trên pattern: một chữ bình thường đi theo một con; `.` thử mọi con và thành công nếu nhánh nào đó thành công. Ở cuối pattern, node phải được đánh dấu là cuối một từ.',
    notes: [
      '“Có cái nào đúng không?”: Python `any(... for child in ...)`, JS `array.some(...)`. PHP và Java viết vòng lặp và `return true` sớm. Cả bốn dừng ở lần thành công đầu tiên.',
      'JS `[...node.children.values()]` biến các giá trị của Map thành array để dùng được `.some`; iterator của Map không có method `.some` trong JS cũ.',
      'Python `any(dfs(child, i + 1) for child in ...)` dùng generator expression (ngoặc tròn, không tạo list), nên nó ngừng gọi `dfs` sau lần `True` đầu tiên.',
    ],
  },
  'word-search-ii': {
    problem: 'Bạn nhận một bảng chữ `m × n` và một list `words`. Trả về mọi từ có thể vẽ trên bảng bằng cách đi lên, xuống, trái hoặc phải giữa các ô kề nhau, mỗi ô dùng tối đa một lần cho mỗi từ.',
    idea: 'Đưa mọi từ vào một trie, node ở cuối từ lưu chính từ đó. Bắt đầu tìm theo chiều sâu từ mọi ô, đi trên bảng và trên trie cùng lúc; dừng ngay khi các chữ đi được không còn là prefix của từ nào. Khi tới một node giữ một từ, ghi lại và xóa nó để không thêm hai lần. Đánh dấu ô đã đi trong lúc duyệt và khôi phục sau đó.',
    notes: [
      '“Lấy con, tạo nếu cần” trong một bước: Python `setdefault(ch, TrieNode())`, PHP `??=` (chỉ gán khi chưa có), Java `computeIfAbsent(ch, k -> new TrieNode())`. JS tự viết kiểm tra `has` / `set`.',
      'Sửa bảng bên trong closure PHP cần `use (&$board)`: array PHP bị copy khi truyền đi, khác với list trong Python, JS và Java vốn là object dùng chung.',
      'Bốn ô kề: một list nhỏ các cặp `(bước hàng, bước cột)` được lặp qua ở mọi ngôn ngữ. Java giữ nó là hằng `static final int[][]`.',
      'Python `0 <= nr < rows` là một phép kiểm tra nối; các ngôn ngữ kia viết `nr >= 0 && nr < rows`.',
    ],
  },
}
