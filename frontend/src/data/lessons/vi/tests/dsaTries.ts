import type { TestVi } from '../types'

export const DSA_TRIES_TEST_VI: TestVi = {
  choice: {
    'end-flag': {
      question: 'Một trie chỉ chứa từ "apple". `starts_with("app")` và `search("app")` trả về gì?',
      options: ['`True` và `False`: đường đi có, nhưng không từ nào kết thúc ở đó', '`True` và `True`: mọi node trên đường đi cũng là một từ đã lưu', '`False` và `False`: "app" chưa từng được insert, nên không có đường đi', '`False` và `True`: prefix bắt buộc phải ngắn hơn từ'],
      explain: 'Insert "apple" tạo các node a, p, p, l, e. Chỉ node cuối có cờ, nên "app" là prefix chứ không phải một từ.',
    },
    'trie-cost': {
      question: 'Một trie chứa 10 triệu từ. `starts_with("pre")` tốn bao nhiêu công?',
      options: ['3 bước, mỗi bước cho một chữ của prefix', 'Khoảng 23 bước, vì mỗi bước loại bỏ được một nửa số từ', '10 triệu bước trong trường hợp xấu nhất, mỗi từ một bước', 'Số bước bằng số từ bắt đầu bằng "pre" trong trie'],
      explain: 'Bạn đi p → r → e và kiểm tra đường đi có tồn tại. Số từ đã lưu không quan trọng: O(L).',
    },
    'trie-or-set': {
      question: 'Tính năng nào thật sự cần trie chứ không chỉ một set?',
      options: ['Hiện các từ bắt đầu bằng phần người dùng đã gõ', 'Kiểm tra một username đã có người dùng hay chưa', 'Đếm xem một văn bản có bao nhiêu từ khác nhau', 'Xóa các dòng bị trùng khỏi một file rất lớn'],
      explain: 'Ba tính năng kia hỏi về giá trị **trọn vẹn**, nên set trả lời được. Set không tìm được từ theo phần đầu nếu không xem hết mọi từ.',
    },
    autocomplete: {
      question: 'Autocomplete cho "car": bạn đã đi tới node của "car". Làm gì tiếp theo?',
      options: ['DFS bên dưới node đó và ghi lại mọi node có cờ', 'DFS từ root và giữ lại những từ có chứa "car" ở trong', 'Trả về các con của node đó: mỗi con là một từ', 'Đi xuống tới node đầu tiên có cờ rồi dừng lại ở đó'],
      explain: 'Mọi từ có prefix này đều nằm dưới node đó, ở độ sâu bất kỳ. "car", "card" và "careful" đều có thể ở đó, nên phải đi tiếp sau từ đầu tiên.',
    },
    wildcard: {
      question: 'Khi tìm trong trie, pattern có một dấu `.` khớp với chữ bất kỳ. Tới dấu `.` thì làm gì?',
      options: ['Thử mọi con của node; chỉ cần một lần thành công', 'Bỏ qua chữ này và đứng yên ở node hiện tại trong trie', 'Chỉ đi theo con nào có nhiều từ nhất ở bên dưới nó', 'Trả về `True`, vì dấu chấm khớp với mọi thứ phía sau'],
      explain: 'Dấu chấm thay cho đúng một chữ, nên bạn đi xuống một tầng, nhưng không biết con nào đúng. Thử từng con bằng đệ quy.',
    },
    prune: {
      question: 'Word Search II tìm nhiều từ trên một bảng chữ cái. Vì sao trie giúp được nhiều như vậy?',
      options: ['Đường đi trên bảng không phải prefix của từ nào thì bị bỏ ngay', 'Nó sắp xếp các từ, nên tìm được từng từ bằng binary search', 'Nó lưu bảng chữ cái tốn ít bộ nhớ hơn một list các list', 'Nó cho phép dùng một ô nhiều lần ở trong cùng một từ'],
      explain: 'Mọi từ được kiểm tra trong một lần đi, và việc đi dừng lại ở chữ đầu tiên không dẫn tới đâu trong trie.',
    },
    'end-flag-b': {
      question: '`insert` của bạn không bao giờ đặt cờ kết thúc từ. Lời gọi nào cho kết quả sai?',
      options: ['`search`: nó không còn phân biệt được từ với prefix', '`starts_with`: nó không còn tìm được đường đi nào trong trie', 'Cả hai: không có cờ thì không node nào được tạo ra', 'Không cái nào: node cuối của một từ không bao giờ có con'],
      explain: '`starts_with` chỉ cần đường đi. `search` cần cờ, vì node cuối của một từ vẫn có thể có con: "car" và "card".',
    },
    'trie-cost-b': {
      question: 'Bạn insert một từ 8 chữ vào một trie đang có một triệu từ. Chi phí là bao nhiêu?',
      options: ['O(8): mỗi chữ một bước, tạo thêm những node còn thiếu', 'O(log n): trước hết phải tìm đúng chỗ theo thứ tự đã sắp xếp', 'O(n): mọi từ đứng sau nó đều phải dời chỗ', 'O(1): từ đó vào đúng một ô, giống như trong hash table'],
      explain: 'Insert đi theo các chữ của từ, nên chỉ độ dài của từ là quan trọng.',
    },
    'trie-or-set-b': {
      question: 'Một bộ lọc spam kiểm tra một địa chỉ email trọn vẹn có nằm trong danh sách 5 triệu địa chỉ không. Bạn chọn gì?',
      options: ['Set: tra giá trị trọn vẹn không cần gì hơn', 'Trie: lúc nào nó cũng nhanh hơn set', 'List đã sắp xếp, vì set không chứa được chuỗi', 'Trie, vì set chạy chậm đi khi có hơn một triệu phần tử'],
      explain: 'Cả hai đều cần O(L) để tra một giá trị trọn vẹn. Set chỉ một dòng code và tốn ít bộ nhớ hơn so với mỗi chữ một object.',
    },
    'autocomplete-b': {
      options: ["['to', 'top', 'tea']", "['to', 'tea', 'top']", "['top', 'tea']", "['tea', 'to', 'top']"],
      explain: 'DFS vào "o" trước, vì nó được insert trước, và làm xong mọi thứ bên dưới rồi mới sang "e". "to" là một từ **và** có "top" bên dưới. Dict lồng dict là cách viết trie ngắn gọn; "$" là cờ.',
    },
    'wildcard-b': {
      question: 'Pattern nào có thể tìm chậm nhất trong một trie lớn?',
      options: ['`"....z"`: bốn tầng mà tầng nào cũng thử mọi con', '`"apple"`: năm tầng, mỗi tầng chỉ có một con để đi theo', '`"appl."`: nó thử tất cả các con của đúng một node', '`"zzzzz"`: z là chữ cái cuối cùng nên được tìm thấy sau cùng'],
      explain: 'Mỗi dấu chấm nhân số đường đi lên. Dấu chấm ở đầu là tệ nhất, vì các đường đi tách ra từ sớm.',
    },
    'prune-b': {
      question: 'Một trie cần bao nhiêu node bên dưới root cho "tea", "ten" và "tent"?',
      options: ['5', '10', '3', '7'],
      explain: 't và e được cả ba từ dùng chung. Thêm a, n và một chữ t nữa: 5 node cho 10 chữ cái. Prefix chung chỉ được lưu, và đi qua, một lần.',
    },
  },
  code: {
    'short-ids': {
      title: 'Id ngắn nhất không trùng',
      prompt: 'Git hiện một id ngắn như `a1b2` khi không commit nào khác bắt đầu giống vậy. Với mỗi id trong `ids` (đều khác nhau, không id nào là prefix của id khác), trả về **prefix ngắn nhất** mà không id nào khác có, theo đúng thứ tự ban đầu. Nhắm tới O(tổng số chữ cái).',
      hint: 'Ở mỗi node, đếm có bao nhiêu id đi qua nó. Rồi đi lại từng id: ở node đầu tiên chỉ thuộc về id này, số đếm là bao nhiêu?',
    },
  },
  explain: {
    'trie-explain': {
      question: 'Bạn làm ô tìm kiếm của một shop online: nó gợi ý tên sản phẩm trong lúc người dùng gõ. So sánh set, list đã sắp xếp và trie, chọn một cái, và nói chi phí của nó.',
      points: [
        'Set: O(L) cho một tên trọn vẹn, nhưng tìm theo prefix thì phải xem mọi tên',
        'List đã sắp xếp + `bisect`: tìm chỗ bắt đầu của khoảng prefix trong O(L log n); đơn giản và gọn, nhưng thêm mới là O(n)',
        'Trie: đi theo prefix trong O(L), rồi DFS bên dưới node đó; chi phí không phụ thuộc n',
        'Cái giá của trie: nhiều node, nên tốn bộ nhớ hơn',
        'Prefix ngắn khớp với quá nhiều tên: giới hạn số kết quả hoặc lưu sẵn vài tên tốt nhất ở mỗi node',
      ],
      answer: 'Câu hỏi luôn là “những tên nào bắt đầu bằng đoạn chữ này?”. Set rất tốt cho tên trọn vẹn, nhưng với prefix tôi phải xem mọi tên, tức O(n) cho mỗi phím người dùng gõ. List đã sắp xếp thì tốt hơn: các tên có cùng prefix nằm cạnh nhau, nên `bisect` tìm được chỗ bắt đầu trong O(L log n) và tôi đọc tiếp từ đó. Nó tốn ít bộ nhớ, nhưng thêm một sản phẩm phải dời các phần tử, O(n). Trong trie tôi đi mỗi chữ đã gõ một node, O(L), dù có bao nhiêu sản phẩm, rồi gom các từ bên dưới node đó bằng DFS. Thêm một tên cũng là O(L). Cái giá là bộ nhớ, vì mỗi prefix khác nhau có một node với dict riêng. Nếu danh sách sản phẩm ít thay đổi, tôi bắt đầu với list đã sắp xếp vì nó quá đơn giản. Nếu tên được thêm liên tục, tôi chọn trie. Ở cả hai cách, một chữ cái có thể khớp với hàng nghìn tên, nên tôi chỉ trả về mười tên đầu, hoặc lưu sẵn vài tên phổ biến nhất ở mỗi node.',
    },
  },
  primers: {
    'end-flag': 'Trie được tạo từ các đường đi. Sau khi insert `"tea"`, mỗi chữ t, e, a có một node, nên đường t → e cũng tồn tại. Hãy tự hỏi: thứ gì trong node cho bạn biết có người thật sự đã insert một từ dừng ở đây?',
    'trie-cost': 'Đi theo code của `find`: vòng lặp chạy bao nhiêu lần? Nhìn xem nó lặp qua cái gì, và cái gì nó không bao giờ chạm tới.',
    'trie-or-set': 'Set dùng hash của **toàn bộ** giá trị, và các chuỗi gần giống nhau có hash khác hẳn nhau. Nên set chỉ biết những chuỗi trọn vẹn:\n\n```python\nwords = {"card", "care"}\nprint("card" in words, "car" in words)  # True False\n```\n\nVới mỗi tính năng hãy hỏi: câu hỏi nói về cả chuỗi hay chỉ một phần của nó?',
    'autocomplete': 'Mọi thứ bên dưới một node đều bắt đầu bằng các chữ trên đường tới node đó. DFS đi vào các con theo thứ tự chúng được lưu, và làm xong hẳn một con rồi mới sang con kế tiếp. Nhớ rằng: một node có thể là chỗ kết thúc của một từ mà vẫn có con.',
    'wildcard': 'Với một chữ bình thường, bạn biết phải đi đâu. Với wildcard thì không, nên hãy nghĩ tới số đường đi còn có thể. Nếu mỗi node có 3 con thì sau một chữ không biết có bao nhiêu node? Sau hai chữ thì sao?',
    'prune': 'Các từ có cùng phần đầu dùng chung node, nên phần chung chỉ có một bản. Vẽ `"in"` và `"inn"` ra giấy: từ thứ hai cần thêm bao nhiêu node mới? Rồi nghĩ tới lúc đang đi mà gặp một chữ không có node nào.',
    'short-ids': 'Một node có thể lưu nhiều hơn cái cờ, ví dụ số từ đã đi qua nó. Insert `"car"` và `"cat"`: node c và a được đi qua hai lần, r và t một lần. Một số đếm nhỏ cho bạn biết gì về prefix kết thúc ở đó?',
    'trie-explain': 'Sắp xếp câu trả lời: 1. Chính xác thì cấu trúc dữ liệu phải trả lời câu hỏi nào? 2. Với mỗi lựa chọn: chi phí tìm theo prefix, chi phí thêm một tên, và bộ nhớ. 3. Bạn chọn gì và điều gì có thể làm bạn đổi ý. 4. Khi người dùng mới gõ một chữ cái thì sao?',
  },
}
