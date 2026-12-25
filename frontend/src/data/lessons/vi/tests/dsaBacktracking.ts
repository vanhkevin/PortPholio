import type { TestVi } from '../types'

export const DSA_BACKTRACKING_TEST_VI: TestVi = {
  choice: {
    'bt-copy': {
      question: 'Một lời giải lưu kết quả bằng `res.append(path)` và hoàn tác mỗi bước bằng `path.pop()`. Cuối cùng trong `res` có gì?',
      options: ['Cùng một list rỗng, lặp lại nhiều lần', 'Mọi kết quả đúng, nhưng theo thứ tự ngược lại', 'Chỉ có kết quả cuối, vì nó thay thế các kết quả cũ', 'Mọi kết quả đúng, vì `append` lưu một bản copy'],
      explain: 'Mọi mục đều là cùng một list với `path`. Sau lần hoàn tác cuối, nó rỗng, nên mọi mục đều rỗng. Hãy lưu `path[:]`.',
    },
    'bt-start': {
      question: 'Mỗi đồng xu được dùng **nhiều lần**, và `[2, 3]` với `[3, 2]` là cùng một đáp án. Vòng lặp là `for i in range(start, n)`. Bạn truyền gì vào lời gọi tiếp theo?',
      options: ['`i`: lại đồng xu này, hoặc đồng sau nó', '`i + 1`: chỉ các đồng xu phía sau', '`0`: mọi đồng xu, ở mọi bước', '`start`: cùng các đồng xu như ở bước này'],
      explain: '`i` cho dùng lại cùng đồng xu nhưng không bao giờ quay về đồng đứng trước, nên mỗi nhóm chỉ được tìm thấy một lần. Với `0` hoặc `start` bạn sẽ có cả `[2, 3]` lẫn `[3, 2]`.',
    },
    'bt-size': {
      question: 'Một tiệm pizza có 10 loại topping. Bạn được chọn bao nhiêu loại cũng được, hoặc không chọn gì. Có bao nhiêu loại pizza khác nhau?',
      options: ['1.024', '100', '55', '3.628.800'],
      explain: 'Mỗi topping có hai lựa chọn, có hoặc không: 2¹⁰ = 1.024. Còn 10! = 3.628.800 là số **thứ tự** xếp các topping.',
    },
    'bt-prune': {
      question: 'Các mức giá **đã sắp xếp** và bạn muốn tiêu đúng hết số tiền còn lại. Giá hiện tại cao hơn số tiền đó. Bước tiếp theo tốt nhất là gì?',
      options: ['`break`: mọi giá phía sau cũng đều quá cao', '`continue`: một trong các giá phía sau vẫn có thể vừa', 'Cứ lấy nó, rồi kiểm tra tổng khi path đã hoàn chỉnh', '`path.pop()`, rồi thử lại chính giá đó'],
      explain: 'Trong list đã sắp xếp, mọi giá phía sau đều cao ít nhất bằng giá này. `continue` cũng cho kết quả đúng, nhưng phải xem từng giá một cách vô ích.',
    },
    'bt-duplicates': {
      question: '`nums = [1, 2, 2]`. Dòng `if i > start and nums[i] == nums[i - 1]: continue` làm gì?',
      options: ['Một vòng lặp chỉ thử giá trị 2 một lần, nhưng vẫn tìm được `[2, 2]`', 'Nó bỏ số 2 thứ hai, nên không kết quả nào có hai số 2', 'Nó so mỗi kết quả với các kết quả đã lưu và bỏ qua cái bị lặp', 'Nó kết thúc vòng lặp ở giá trị đầu tiên xuất hiện hai lần'],
      explain: 'Với phần tử đầu tiên của vòng lặp thì `i == start`, nên luật không áp dụng. Ở tầng sâu hơn, số 2 thứ hai là phần tử đầu tiên, và nó được phép.',
    },
    'bt-undo': {
      question: 'Trong Word Search, bạn đánh dấu một ô, thử các ô bên cạnh rồi quên bỏ dấu. Chuyện gì sai?',
      options: ['Path sau không dùng được ô đó, nên có thể bỏ sót một từ', 'Một path dùng cùng một ô hai lần, nên tìm ra một từ sai', 'Việc tìm kiếm đi vòng tròn và không bao giờ kết thúc', 'Không có gì sai, chỉ là tốn thêm bộ nhớ'],
      explain: 'Dấu đó thuộc về một path. Nếu nó còn lại, các path sau thấy một ô bị chặn, và những từ cần ô đó sẽ không được tìm thấy.',
    },
    'bt-copy-b': {
      options: ['[[], [1], [], [2]]', '[[1], [1], [2], [2]]', '[[2], [1], [2], [2]]', '[[], [], [], []]'],
      explain: 'Chính `path` được lưu hai lần: cả hai mục đó cho thấy nó **bây giờ** là gì, tức là rỗng. Các bản copy `path[:]` giữ lại đúng thời điểm chúng được tạo.',
    },
    'bt-start-b': {
      options: ["['ab', 'ac', 'bc']", "['ab', 'ac', 'ba', 'bc', 'ca', 'cb']", "['aa', 'ab', 'ac', 'bb', 'bc', 'cc']", "['ab', 'bc']"],
      explain: '`i + 1` chỉ dùng các chữ phía sau, nên không chữ nào lặp lại và `ba` không bao giờ xuất hiện. `path + ch` tạo ra một chuỗi mới, nên không có gì phải hoàn tác.',
    },
    'bt-size-b': {
      question: 'Một chương trình thử mọi thứ tự của 12 thành phố trong 8 phút. Với 13 thành phố thì cần khoảng bao lâu?',
      options: ['1 giờ 45 phút', '9 phút', '16 phút', '12 giờ'],
      explain: '13! gấp 13 lần 12!, nên 13 · 8 = 104 phút. Gấp đôi sau mỗi phần tử là 2ⁿ; n! tăng nhanh hơn nhiều.',
    },
    'bt-prune-b': {
      question: 'Bạn tìm nhiều nhất 3 số có tổng bằng 10, và các số có thể **âm**. Phép kiểm tra nào vứt mất đáp án đúng?',
      options: ['Dừng khi tổng vượt quá 10', 'Dừng khi đã chọn 3 số', 'Dừng khi không còn số nào', 'Bắt đầu vòng lặp sau ở `i + 1`, không phải 0'],
      explain: '7 + 8 vượt quá 10, nhưng 7 + 8 − 5 = 10. Một luật pruning phải đúng với **mọi thứ** nằm dưới điểm đó của cây.',
    },
    'bt-duplicates-b': {
      question: '`[1, 1, 1]` có bao nhiêu subset khác nhau, tính cả subset rỗng?',
      options: ['4', '8', '2', '3'],
      explain: 'Chỉ số lượng số 1 là quan trọng: không, một, hai hoặc ba số. Không có luật bỏ qua thì bạn nhận 2³ = 8 kết quả, phần lớn là lặp lại.',
    },
    'bt-undo-b': {
      question: 'Trong bài nào dưới đây, một ô đã đi qua nên được **giữ** dấu?',
      options: ['Đếm số ô của một hòn đảo', 'Tìm một từ trong lưới chữ cái', 'Đếm mọi đường đi từ góc này sang góc kia', 'Tìm đường dài nhất không tự cắt chính nó'],
      explain: 'Mỗi ô của hòn đảo chỉ được tính một lần cho cả bài. Ba bài còn lại có nhiều path riêng biệt, và mỗi path cần một lưới sạch.',
    },
  },
  code: {
    'ip-addresses': {
      title: 'Những dấu chấm bị mất',
      prompt: '`s` từng là một địa chỉ IP, nhưng các dấu chấm đã mất. Trả về mọi địa chỉ hợp lệ có được khi đặt lại **ba dấu chấm**, theo thứ tự bất kỳ. Một địa chỉ có bốn số từ 0 tới 255, và không số nào có số 0 đứng đầu (`"0"` thì được, `"01"` thì không).',
      hint: 'Mỗi bước lấy số tiếp theo: 1, 2 hoặc 3 chữ số. Kiểm tra nó trước khi đi tiếp. Khi nào bạn có một đáp án? Đủ bốn số **và** không còn chữ số nào.',
    },
  },
  explain: {
    'bt-explain': {
      question: '“Viết một chương trình giải Sudoku.” Giải thích cách làm của bạn: một bước làm gì, bạn kiểm tra thế nào, làm sao cho nhanh, và chi phí là bao nhiêu.',
      points: [
        'Một bước: lấy một ô trống và thử các chữ số 1–9 được phép ở đó',
        'Chọn, đi tiếp, hoàn tác: ghi chữ số, giải phần còn lại, xóa nó nếu phần còn lại không giải được',
        'Trả về `True` ngay khi tìm được một lời giải, và khi đó không xóa gì',
        'Một set các chữ số đã dùng cho mỗi hàng, cột và ô vuông 3×3 (`r // 3`, `c // 3`) giúp kiểm tra trong O(1)',
        'Nhanh hơn: điền trước ô trống có ít chữ số khả dĩ nhất',
        'Tệ nhất là 9 mũ số ô trống; các phép kiểm tra cắt gần hết số đó',
      ],
      answer: 'Tôi dùng backtracking. Một bước tìm một ô trống và thử các chữ số từ 1 tới 9 ở đó. Với mỗi chữ số được phép, tôi ghi nó vào rồi gọi chính hàm đó cho phần còn lại của bảng. Nếu lời gọi trả về True thì bảng đã giải xong, và tôi trả về True ngay mà không xóa gì. Nếu nó trả về False, tôi xóa chữ số và thử số tiếp theo. Khi không chữ số nào được, tôi trả về False, tức là báo cho bước trước rằng lựa chọn của nó sai. Để kiểm tra nhanh một chữ số, tôi giữ ba nhóm set: các chữ số đã dùng của mỗi hàng, mỗi cột và mỗi ô vuông 3×3, trong đó ô vuông là `r // 3` và `c // 3`. Khi đó phép kiểm tra là O(1), nhưng tôi cũng phải hoàn tác cả ba set. Để nhanh hơn, tôi chọn ô trống có ít chữ số khả dĩ nhất chứ không lấy ô kế tiếp: ô chỉ còn một khả năng thì không phải đoán, còn ô không còn khả năng nào cho thấy lỗi từ sớm. Trường hợp tệ nhất, cây có 9 mũ số ô trống, nghe như không thể, nhưng các phép kiểm tra cắt gần hết các nhánh. Đệ quy sâu nhiều nhất 81 tầng, nên bộ nhớ không phải vấn đề.',
    },
  },
  primers: {
    'bt-copy': 'Một list chỉ có một “thân”, và nhiều tên có thể cùng trỏ tới nó. `a[:]` tạo một thân thứ hai có cùng phần tử:\n\n```python\na = [1]\nb = a\nc = a[:]\na.append(2)\nprint(b, c)  # [1, 2] [1]\n```\n\nTrong một lời giải backtracking chỉ có một `path`. Hãy theo dõi chuyện gì xảy ra với nó sau khi một kết quả đã được lưu.',
    'bt-start': '`start` cho biết bước tiếp theo được dùng những phần tử nào. Tự vẽ hai tầng đầu của cây cho `a, b, c`. Rồi hỏi: phần tử vừa dùng có được dùng lại không? Một phần tử **đứng trước** có được dùng lại không?',
    'bt-size': 'Đếm số lựa chọn của một bước, rồi nhân qua mọi bước. Ba đồng xu, mỗi đồng sấp hoặc ngửa: 2 · 2 · 2 = 8. Ba người xếp hàng: 3 cách cho chỗ đầu, 2 cho chỗ thứ hai, 1 cho chỗ cuối: 3 · 2 · 1 = 6. Câu hỏi của bạn giống trường hợp nào?',
    'bt-prune': 'Một luật pruning là một lời hứa: “bên dưới điểm này không còn đáp án nào”. Thử phá lời hứa đó bằng một ví dụ nhỏ. Sau này còn có thể thêm gì nữa, và bạn biết gì về các phần tử đứng sau phần tử này?',
    'bt-duplicates': 'Có hai tình huống khác nhau: hai giá trị bằng nhau **đi cùng nhau trong một path**, và hai giá trị bằng nhau là **các lựa chọn thay thế trong cùng một vòng lặp**. Vẽ cây cho `[5, 5]` và ghi subset vào từng ô. Ô nào xuất hiện hai lần?',
    'bt-undo': 'Hãy hỏi dấu đó dành cho ai. Nếu nó nói “**path này** đang dùng ô đó” thì nó hết hiệu lực cùng với path. Nếu nó nói “ô này đã **xong** cho cả bài” thì nó được giữ lại. Đọc đề và quyết định câu nào đúng.',
    'ip-addresses': "Lựa chọn ở đây là mẩu tiếp theo kết thúc ở đâu:\n\n```python\ns = \"1921\"\nprint([s[0:end] for end in (1, 2, 3)])  # ['1', '19', '192']\n```\n\nKiểm tra một mẩu trước khi đi tiếp với nó. Nghĩ xem mẩu nào không thể thành đúng dù thêm một chữ số nữa, và `int(\"01\")` sẽ che mất điều gì.",
    'bt-explain': 'Dùng bốn câu hỏi của mọi bài backtracking: 1. **Một lựa chọn** là gì? 2. Khi nào path là một đáp án hoàn chỉnh? 3. Làm sao thấy nhanh một lựa chọn không được phép? 4. Cây lớn tới đâu? Rồi thêm một ý: điền ô trống **nào** trước có quan trọng không?',
  },
}
