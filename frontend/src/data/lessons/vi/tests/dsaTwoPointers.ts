import type { TestVi } from '../types'

export const DSA_TWO_POINTERS_TEST_VI: TestVi = {
  choice: {
    'tp-cost': {
      question: 'Two Sum II với two pointers trên một mảng đã sắp xếp n số: thời gian và bộ nhớ thêm là bao nhiêu?',
      options: ['O(n) thời gian, O(1) bộ nhớ', 'O(n log n) thời gian, O(1) bộ nhớ', 'O(n) thời gian, O(n) bộ nhớ', 'O(n²) thời gian, O(1) bộ nhớ'],
      explain: 'Mỗi bước di chuyển một pointer và loại hẳn một số, nên có tối đa n bước. Chỉ hai index được lưu.',
    },
    'tp-why-left': {
      question: 'Mảng đã sắp xếp `[1, 3, 5, 8]`, target 12, `l` ở 1, `r` ở 8: tổng là 9. Vì sao di chuyển `l` là an toàn?',
      options: ['1 cộng bất kỳ số nào tới 8 tối đa là 9 < 12, nên 1 không bao giờ nằm trong đáp án', 'Vì pointer trái luôn di chuyển trước', 'Vì 9 là số lẻ', 'Không an toàn; ta nên kiểm tra mọi cặp'],
      explain: 'Đây là [[invariant]]: mọi cặp bị bỏ qua đều đã được chứng minh là quá nhỏ (hoặc quá lớn). Nói điều này ra là thứ làm lời giải thuyết phục.',
    },
    'tp-trace': {
      options: ['1 4 1', '0 4 0', '1 3 2', '2 4 1'],
      explain: '1 + 11 = 12 quá nhỏ → `l` chuyển tới 2; 2 + 11 = 13 dừng vòng lặp sau một bước.',
    },
    'tp-sorted': {
      question: 'Điều gì sai nếu bạn dùng two pointers hai đầu cho Two Sum trên một mảng **chưa sắp xếp**?',
      options: ['Di chuyển một pointer có thể bỏ qua đáp án: “quá nhỏ” không còn chứng minh được gì về các số khác', 'Không gì cả: nó chạy y như vậy', 'Nó thành O(n²)', 'Python báo lỗi'],
      explain: 'Chứng minh cần thứ tự. Khi chưa sắp xếp, hãy dùng hash map từ Week 1, hoặc sắp xếp trước (và giữ index gốc nếu bạn cần).',
    },
    'three-dupes': {
      question: 'Trong 3Sum, vì sao ta bỏ qua `i` khi `nums[i] == nums[i - 1]` (sau khi sắp xếp)?',
      options: ['Cùng một số đầu tiên sẽ tìm lại các bộ ba giống hệt → đáp án bị trùng', 'Chỉ để vòng lặp nhanh hơn', 'Vì các số bằng nhau không thể có tổng bằng 0', 'Để tránh IndexError'],
      explain: 'Sắp xếp đặt các giá trị bằng nhau cạnh nhau, nên bỏ qua các lần lặp lại rất dễ. Cùng ý tưởng đó được dùng cho `l` sau khi tìm được một bộ ba.',
    },
    'three-cost': {
      question: '3Sum với sắp xếp + two pointers: thời gian là bao nhiêu?',
      options: ['O(n²)', 'O(n log n)', 'O(n³)', 'O(n)'],
      explain: 'Sắp xếp là O(n log n). Rồi với mỗi giá trị trong n giá trị, một lượt two pointers tốn O(n): tổng cộng O(n²), tốt hơn nhiều so với ba vòng lặp (O(n³)).',
    },
    'container-move': {
      question: 'Container With Most Water: đường bên trái cao 2, đường bên phải cao 7. Pointer nào di chuyển?',
      options: ['Pointer trái (đường thấp hơn)', 'Pointer phải (đường cao hơn)', 'Cả hai cùng lúc', 'Pointer nào gần giữa hơn'],
      explain: 'Diện tích bị giới hạn bởi đường thấp hơn. Di chuyển đường cao hơn chỉ làm chiều rộng nhỏ đi, nên không bao giờ cho diện tích lớn hơn.',
    },
    'trap-formula': {
      question: 'Các cột `[3, 0, 2]`. Lượng nước đọng trên cột giữa là bao nhiêu?',
      options: ['2', '3', '0', '5'],
      explain: 'Nước trên cột i = min(cột cao nhất bên trái, cột cao nhất bên phải) − height[i] = min(3, 2) − 0 = 2. Bức tường thấp hơn quyết định.',
    },
    'trap-side': {
      question: 'Trapping Rain Water: `left_max = 3`, `right_max = 5`. Bạn hoàn tất được phía nào ngay bây giờ?',
      options: ['Phía trái: ở đâu đó bên phải có bức tường 5 > 3, nên nước ở l chỉ phụ thuộc left_max', 'Phía phải, vì 5 lớn hơn', 'Không phía nào: bạn cần mọi cột trước', 'Cả hai phía cùng lúc'],
      explain: 'Giá trị lớn nhất nhỏ hơn là giới hạn. Phía của nó tính được an toàn và pointer đó di chuyển. Đó là lý do một lượt với O(1) bộ nhớ là đủ.',
    },
    'same-direction': {
      question: 'Remove Duplicates tại chỗ (mảng đã sắp xếp). Hai pointer làm gì?',
      options: ['Pointer đọc thăm mọi phần tử; pointer ghi đánh dấu chỗ đặt giá trị mới tiếp theo', 'Chúng bắt đầu ở hai đầu và gặp nhau ở giữa', 'Một pointer sắp xếp, pointer kia xóa', 'Cả hai nhảy hai ô mỗi bước'],
      explain: 'Đây là dạng **cùng chiều**. Pointer ghi chỉ di chuyển khi một giá trị được giữ lại, nên các giá trị được giữ nằm ở đầu, trong O(n) thời gian và O(1) bộ nhớ.',
    },
    'palindrome-memory': {
      question: 'Valid Palindrome bằng two pointers (bỏ qua ký tự không phải chữ/số) thay vì tạo một chuỗi đã làm sạch: điều gì thay đổi?',
      options: ['Bộ nhớ thêm giảm từ O(n) xuống O(1); thời gian vẫn là O(n)', 'Thời gian giảm từ O(n) xuống O(1)', 'Nó thành O(n²)', 'Không gì thay đổi'],
      explain: 'Chuỗi đã làm sạch và chuỗi đảo của nó là các chuỗi mới (O(n) bộ nhớ). Các pointer đọc thẳng chuỗi gốc.',
    },
    'tp-signals': {
      question: 'Dấu hiệu nào chỉ rõ nhất tới two pointers?',
      options: ['Input đã sắp xếp và bạn tìm một cặp, hoặc bạn phải làm tại chỗ với O(1) bộ nhớ', 'Bạn phải đếm mỗi từ xuất hiện bao nhiêu lần', 'Input là một tree', 'Bạn cần k phần tử lớn nhất'],
      explain: 'Đếm là việc của hash map, k lớn nhất là việc của heap. Input đã sắp xếp, hai đầu, hoặc làm tại chỗ là các gợi ý kinh điển của two pointers.',
    },
    'tp-cost-b': {
      question: 'Một mảng có 100.000 số đã sắp xếp. Kiểm tra mọi cặp so với two pointers: mỗi cách khoảng bao nhiêu bước?',
      options: ['Khoảng 5.000.000.000 cặp so với khoảng 100.000 bước', 'Khoảng 100.000 cho cả hai', 'Khoảng 10.000 so với 100', 'Cả hai cần khoảng n log n bước'],
      explain: 'n² / 2 cặp ≈ 5 × 10⁹, mất nhiều giây trong Python. Two pointers di chuyển tối đa n lần.',
    },
    'tp-why-left-b': {
      question: 'Mảng đã sắp xếp `[2, 4, 7, 9]`, target 8, `l` ở 2, `r` ở 9: tổng là 11. Vì sao di chuyển `r` là an toàn?',
      options: ['9 cộng bất kỳ số nào từ 2 trở lên ít nhất là 11 > 8, nên 9 không bao giờ nằm trong đáp án', 'Vì pointer phải luôn di chuyển sau', 'Vì 11 là số lẻ', 'Không an toàn'],
      explain: 'Đối xứng với trường hợp “quá nhỏ”: cặp nhỏ nhất có thể đã quá lớn, nên `nums[r]` bị loại.',
    },
    'tp-trace-b': {
      options: ['1 3 2', '0 3 1', '1 4 1', '2 3 2'],
      explain: '1 + 11 = 12 > 9 → `r` chuyển tới 7; 1 + 7 = 8 < 9 → `l` chuyển tới 2; 2 + 7 = 9 dừng sau hai bước.',
    },
    'tp-sorted-b': {
      question: 'Two Sum trên một list **chưa sắp xếp**, và bạn phải trả về index gốc. Kế hoạch tốt nhất là gì?',
      options: ['Một hash map value → index: O(n) thời gian, O(n) bộ nhớ', 'Two pointers hai đầu trên list chưa sắp xếp', 'Sắp xếp list và trả về vị trí sau khi sắp xếp', 'Ba vòng lặp lồng nhau'],
      explain: 'Two pointers cần dữ liệu đã sắp xếp, và sắp xếp làm các số rời khỏi index gốc. Hash map của Week 1 là đáp án chuẩn.',
    },
    'three-dupes-b': {
      options: ['[-1, -1, 0, 2, 2]', '[2, -1, 0, -1, 2]', '[-1, 0, 2]', '[2, 2, 0, -1, -1]'],
      explain: 'Sau khi sắp xếp, các giá trị bằng nhau nằm cạnh nhau: đó là lý do “bỏ qua nếu bằng giá trị trước” loại trùng lặp dễ như vậy.',
    },
    'three-cost-b': {
      question: 'Vì sao không giải 3Sum bằng ba vòng lặp lồng nhau với n = 3.000?',
      options: ['O(n³) ≈ 4,5 × 10⁹ bộ ba: quá chậm; sắp xếp + two pointers là O(n²) ≈ 9 × 10⁶', 'Python không cho phép ba vòng lặp', 'Ba vòng lặp cho đáp án sai', 'Thật ra nó nhanh hơn'],
      explain: 'Cố định một số và dùng two pointers cho phần còn lại loại bỏ cả một vòng lặp.',
    },
    'container-move-b': {
      question: 'Container With Most Water: nếu bạn đẩy đường **cao hơn** vào trong, diện tích mới tối đa là…',
      options: ['Nhỏ hơn hoặc bằng hiện tại: chiều rộng giảm và chiều cao vẫn bị giới hạn bởi đường thấp hơn', 'Lớn hơn, vì đường cao hơn đã đi', 'Đúng bằng như cũ', 'Bất kỳ: ta không biết được'],
      explain: 'Đó là chứng minh rằng chỉ di chuyển đường thấp hơn mới có thể tìm ra diện tích lớn hơn.',
    },
    'trap-formula-b': {
      question: 'Các cột `[2, 0, 4]`. Lượng nước đọng trên cột giữa là bao nhiêu?',
      options: ['2', '4', '0', '6'],
      explain: 'min(2, 4) − 0 = 2. Nước tràn qua bức tường thấp hơn.',
    },
    'trap-side-b': {
      question: '`left_max = 6`, `right_max = 4`. Bạn di chuyển pointer nào tiếp theo?',
      options: ['Pointer phải: right_max nhỏ hơn, nên nước ở r được quyết định bởi right_max', 'Pointer trái, vì 6 lớn hơn', 'Cả hai cùng lúc', 'Không cái nào'],
      explain: 'Luôn hoàn tất phía có giá trị lớn nhất nhỏ hơn: phía kia chắc chắn có bức tường cao hơn.',
    },
    'same-direction-b': {
      options: ['[1, 3, 12, 0, 0]', '[0, 0, 1, 3, 12]', '[1, 3, 12]', '[12, 3, 1, 0, 0]'],
      explain: 'Pointer ghi `w` gom các giá trị khác 0 lên đầu, theo thứ tự ban đầu; các số 0 nằm ở cuối.',
    },
    'palindrome-memory-b': {
      question: 'Trong Valid Palindrome bằng two pointers, các pointer bỏ qua những ký tự nào?',
      options: ['Mọi ký tự có `isalnum()` là False (khoảng trắng, dấu phẩy, dấu hai chấm…)', 'Mọi nguyên âm', 'Mọi chữ in hoa', 'Không gì cả: chúng so mọi ký tự'],
      explain: 'Việc bỏ qua diễn ra tại chỗ, nên không cần bản sao đã làm sạch. Các chữ cái được so bằng `lower()`.',
    },
    'tp-signals-b': {
      question: 'Bài nào **không** hợp với two pointers hai đầu?',
      options: ['Gom các từ là anagram của nhau', 'Chuỗi này có phải palindrome không?', 'Hai số trong một list đã sắp xếp có tổng bằng k', 'Container rộng nhất giữa hai đường'],
      explain: 'Gom nhóm là việc của hash map (Week 1). Các bài còn lại so hai đầu hoặc dùng thứ tự đã sắp xếp.',
    },
  },
  code: {
    'sorted-squares': {
      title: 'Squares of a Sorted Array',
      prompt: '`nums` đã sắp xếp và có thể chứa số âm. Trả về các bình phương, đã sắp xếp, trong **O(n)**: không gọi `sort`. Bình phương lớn nhất luôn ở một trong hai đầu.',
      hint: 'Pointer ở hai đầu; điền đáp án từ cuối lên bằng bình phương lớn hơn trong hai, rồi di chuyển pointer đó.',
    },
    'move-zeroes': {
      title: 'Move Zeroes',
      prompt: 'Chuyển mọi số `0` trong `nums` về cuối **tại chỗ**, giữ thứ tự của các số còn lại. Dùng một pointer đọc và một pointer ghi.',
      hint: 'Với mỗi index đọc `r`: nếu `nums[r] != 0`, đổi chỗ nó với `nums[w]` và di chuyển `w`.',
    },
  },
  explain: {
    'two-pointer-proof': {
      question: 'Người phỏng vấn hỏi: “Vì sao lời giải two pointers cho Two Sum II của bạn đúng? Nó có thể bỏ qua đáp án không?” Hãy chứng minh.',
      points: [
        'Mảng đã sắp xếp',
        'Nếu tổng quá nhỏ, nums[l] cộng bất kỳ số nào tại hoặc bên trái r đều quá nhỏ, nên nums[l] không nằm trong đáp án nào → l += 1',
        'Nếu tổng quá lớn, nums[r] quá lớn với bất kỳ cặp nào tại hoặc bên phải l → r -= 1',
        'Invariant: nếu có đáp án, nó vẫn nằm giữa l và r',
        'Mỗi bước loại một số: O(n) thời gian, O(1) bộ nhớ',
      ],
      answer: 'Vì mảng đã sắp xếp, mỗi lần di chuyển loại một số không thể là một phần của bất kỳ đáp án nào. Nếu `nums[l] + nums[r]` nhỏ hơn target, thì `nums[l]` cộng bất kỳ số nào tại hoặc bên trái `r` còn nhỏ hơn, nên `nums[l]` không thể nằm trong lời giải và tôi được di chuyển `l`. Nếu tổng quá lớn, `nums[r]` cộng bất kỳ số nào tại hoặc bên phải `l` còn lớn hơn, nên tôi bỏ `nums[r]`. Vậy invariant luôn đúng: nếu có một cặp, nó luôn nằm giữa `l` và `r`, và tôi không bao giờ bỏ qua nó. Mỗi bước loại một số, nên tốn tối đa n bước: O(n) thời gian và O(1) bộ nhớ thêm.',
    },
    'trap-explain': {
      question: 'Giải thích Trapping Rain Water: công thức cho một cột, lời giải đơn giản dùng O(n) bộ nhớ, và cách two pointers đưa bộ nhớ về O(1).',
      points: [
        'Nước ở i = min(chiều cao lớn nhất bên trái, chiều cao lớn nhất bên phải) − height[i] (không bao giờ dưới 0)',
        'Bản đơn giản: tính trước các mảng left_max[] và right_max[]: O(n) thời gian, O(n) bộ nhớ',
        'Two pointers chỉ giữ left_max và right_max',
        'Di chuyển phía có max nhỏ hơn: nước ở đó được quyết định bởi max đó, vì phía kia có bức tường cao hơn',
        'O(n) thời gian, O(1) bộ nhớ',
      ],
      answer: 'Nước trên cột i chỉ dâng tới mức thấp hơn giữa bức tường cao nhất bên trái và bức tường cao nhất bên phải, nên nước ở đó là `min(max_left, max_right) - height[i]`. Lời giải đơn giản tính trước hai mảng chứa giá trị lớn nhất chạy dần từ trái và từ phải: O(n) thời gian nhưng O(n) bộ nhớ. Với two pointers tôi chỉ giữ `left_max` và `right_max`. Nếu `left_max < right_max`, tôi biết bên phải có một bức tường cao ít nhất bằng `right_max`, nên nước ở `l` chỉ bị giới hạn bởi `left_max`: tôi cộng `left_max - height[l]` và di chuyển `l`. Ngược lại tôi làm tương tự ở bên phải. Mỗi cột được xử lý một lần: O(n) thời gian và O(1) bộ nhớ.',
    },
  },
  primers: {
    'tp-cost': 'Để so hai lời giải, hãy **đếm số bước**. Kiểm tra mọi cặp của n số là vòng lặp trong vòng lặp:\n\n```python\nn = 5\npairs = sum(1 for i in range(n) for j in range(i + 1, n))\nprint(pairs)               # 10\nprint(n * (n - 1) // 2)    # 10\n```\n\nVới two pointers, `l` bắt đầu ở 0 và `r` ở n − 1, nên chúng bắt đầu cách nhau n − 1 vị trí. Mỗi bước đẩy một trong hai lại gần cái kia một vị trí. Bao nhiêu bước thì chúng gặp nhau? Về bộ nhớ, hãy đếm những gì bạn giữ **ngoài** input.',
    'tp-why-left': 'Một pointer chỉ được di chuyển khi số nó trỏ tới **đã được chứng minh là vô dụng**. Để chứng minh, hãy cho số đó **cặp tốt nhất có thể**: trong các số còn nằm giữa `l` và `r`, số giúp nó nhiều nhất.\n\n- Nếu tổng quá nhỏ, cặp tốt nhất là số lớn nhất còn lại. Nó nằm ở đâu trong một list đã sắp xếp?\n- Nếu tổng quá lớn, cặp tốt nhất là số nhỏ nhất còn lại.\n\nNếu ngay cả cặp tốt nhất cũng không được, mọi cặp khác cũng không được, và số đó bị loại hẳn. Lời hứa này, “nếu có đáp án, nó vẫn nằm giữa `l` và `r`”, là [[invariant]] của vòng lặp.',
    'tp-trace': 'Để lần theo một vòng lặp bằng tay, viết một dòng cho mỗi bước: các giá trị **trước** bước đó, phép kiểm tra, rồi cái gì thay đổi. Nhớ rằng điều kiện `while` được kiểm tra trước mỗi bước, nên vòng lặp có thể dừng trước khi bắt đầu.\n\n```python\nnums = [1, 3, 6]\nl, r, steps = 0, 2, []\nwhile l < r and nums[l] + nums[r] != 9:\n    steps.append((l, r, nums[l] + nums[r]))\n    if nums[l] + nums[r] < 9:\n        l += 1\n    else:\n        r -= 1\nprint(steps, l, r)         # [(0, 2, 7)] 1 2\n```\n\n1 + 6 = 7 quá nhỏ, nên `l` di chuyển; rồi 3 + 6 = 9 và điều kiện dừng vòng lặp. Đã thực hiện một bước.',
    'tp-sorted': 'Chứng minh rằng một pointer được di chuyển dựa trên một sự thật: mọi thứ giữa `l` và `r` **tối đa** là `nums[r]` và **tối thiểu** là `nums[l]`. Chỉ list đã sắp xếp mới làm điều đó đúng. Trong `[8, 1, 5, 3]` đầu phải là 3, nhưng 8 và 5 lớn hơn: “3 là cặp lớn nhất còn lại” đơn giản là sai.\n\nSắp xếp sửa được thứ tự nhưng làm mọi số rời khỏi index gốc. Nếu bạn cần các index đó, hãy giữ chúng cạnh giá trị:\n\n```python\npairs = sorted((x, i) for i, x in enumerate([8, 1, 5]))\nprint(pairs)               # [(1, 1), (5, 2), (8, 0)]\n```\n\nVà nhớ công cụ của Week 1 cho các cặp trong dữ liệu **chưa sắp xếp**, thứ không cần thứ tự gì cả.',
    'three-dupes': 'Sắp xếp đặt **các giá trị bằng nhau cạnh nhau**. Nên một giá trị là lặp lại đúng khi nó bằng giá trị ngay trước nó:\n\n```python\nnums = sorted([3, 1, 3, 2, 1])\nprint(nums)                # [1, 1, 2, 3, 3]\nprint([x for i, x in enumerate(nums) if i == 0 or x != nums[i - 1]])  # [1, 2, 3]\n```\n\nTrong 3Sum số đầu tiên được cố định, rồi two pointers tìm phần còn lại. Hãy hỏi: nếu hai số đầu tiên bằng nhau, lượt tìm sau chúng có tìm ra gì mới không?',
    'three-cost': 'Hai quy tắc cho chi phí của cả lời giải:\n\n- Các bước làm **nối tiếp nhau**: cộng chúng, rồi chỉ giữ số hạng lớn nhất. O(n log n) + O(n) = O(n log n).\n- Một vòng lặp **bên trong** vòng lặp: nhân. n bước ngoài × O(n) việc bên trong = O(n²).\n\nBig O giấu đi các hằng số, nhưng khoảng cách quy mô rất lớn. Với n = 1.000: n log n ≈ 10.000, n² = 1.000.000 và n³ = 1.000.000.000. Python làm khoảng 10–50 triệu bước đơn giản mỗi giây.',
    'container-move': 'Lượng nước một container giữ được là **chiều rộng × chiều cao của đường thấp hơn**: nước tràn qua phía thấp.\n\n```python\ndef area(h, l, r):\n    return (r - l) * min(h[l], h[r])\n\nh = [1, 8, 6, 2]\nprint(area(h, 0, 3))       # 3\n```\n\nMọi bước di chuyển làm chiều rộng nhỏ đi một. Nên một bước chỉ có thể thắng nếu **chiều cao** có thể tăng. Thử cả hai bước trên `h` ở trên: đường nào giới hạn chiều cao, và giữ nó lại có bao giờ cho nhiều hơn 3 không?',
    'trap-formula': 'Hãy coi một cột là đáy của một bồn tắm. Nước dâng cho tới khi tràn qua bức tường **thấp hơn** trong hai bức: cột cao nhất bên trái và cột cao nhất bên phải. Nước trên cột là mức đó trừ chiều cao của chính cột (không bao giờ dưới 0).\n\n```python\nbars = [5, 1, 3]\nlevel = min(max(bars[:1]), max(bars[2:]))\nprint(level, level - bars[1])  # 3 2\n```',
    'trap-side': 'Nước ở một cột cần cả hai bức tường, nhưng bạn chỉ cần biết bức **thấp hơn**.\n\nGiả sử bức tường cao nhất nhìn từ bên trái là 4, và bạn biết có một bức tường **ít nhất** 9 ở đâu đó bên phải. Dù không biết chính xác bức tường bên phải, bức thấp hơn là 4: mức nước đã được quyết định.\n\nVậy hãy so `left_max` và `right_max`: ở phía nào bạn biết chắc rằng phía **kia** có bức tường cao ít nhất bằng? Phía đó hoàn tất được ngay, và pointer của nó di chuyển.',
    'same-direction': 'Two pointers không phải lúc nào cũng bắt đầu ở hai đầu. Trong dạng **cùng chiều**, pointer đọc `r` thăm mọi phần tử, và pointer ghi `w` đánh dấu chỗ đặt phần tử tiếp theo bạn giữ lại. `w` chỉ di chuyển khi một phần tử được giữ, nên các phần tử được giữ nằm ở đầu, đúng thứ tự, không cần list thêm:\n\n```python\nnums = [3, 4, 7, 6, 8]\nw = 0\nfor r in range(len(nums)):\n    if nums[r] % 2 == 0:\n        nums[w] = nums[r]\n        w += 1\nprint(nums[:w], w)         # [4, 6, 8] 3\n```',
    'palindrome-memory': 'Cách dễ tạo một **bản sao đã làm sạch**, rồi bản đảo của nó: hai chuỗi mới dài bằng input:\n\n```python\ns = "No, on!"\nclean = "".join(c.lower() for c in s if c.isalnum())\nprint(clean, clean == clean[::-1])  # noon True\nprint("a".isalnum(), "7".isalnum(), " ".isalnum(), ",".isalnum())  # True True False False\n```\n\nTwo pointers đọc chuỗi **gốc** thay vào đó. Mỗi pointer nhảy qua các ký tự không tính và so phần còn lại bằng `lower()`. Hãy hỏi: giờ ngoài hai index còn lưu gì nữa, và số lần thăm ký tự có thay đổi không?',
    'tp-signals': 'Two pointers hoạt động vì một pointer có thể **loại hẳn một phần tử** sau một phép so sánh. Điều đó cần một lý do để biết loại phần tử nào. Các lý do điển hình: một **thứ tự** (dữ liệu đã sắp xếp), một câu hỏi về **hai đầu** (palindrome, container), hoặc quy tắc phải sửa dữ liệu **tại chỗ**.\n\nCác việc khác có công cụ riêng: đếm và gom nhóm dùng [[hash map]] (Week 1), “k lớn nhất” dùng heap, tree dùng đệ quy. Khi đọc một bài, trước tiên hãy hỏi: điều gì cho phép mình loại một phần tử mà không phải so nó với mọi thứ?',
    'sorted-squares': 'Số âm thành lớn khi bình phương. Nên trong một list đã sắp xếp có số âm, các bình phương lớn ở **cả hai đầu** và nhỏ ở giữa, giống một thung lũng:\n\n```python\nnums = [-5, -2, 1, 4]\nprint([x * x for x in nums])  # [25, 4, 1, 16]\nprint(list(range(3, -1, -1)))  # [3, 2, 1, 0]\n```\n\nBình phương lớn nhất còn lại luôn ở một trong hai đầu, nên bạn biết nó sau **một** phép so sánh. Giá trị lớn nhất nằm ở đâu trong đáp án? `range(n - 1, -1, -1)` đi qua các ô đáp án từ cuối lên.',
    'move-zeroes': 'Đây là dạng **cùng chiều**: pointer đọc nhìn mọi phần tử, pointer ghi đánh dấu chỗ trống tiếp theo ở đầu. Python đổi chỗ hai phần tử list trong một dòng:\n\n```python\nnums = [1, 2, 3]\nnums[0], nums[2] = nums[2], nums[0]\nprint(nums)                # [3, 2, 1]\n```\n\nĐổi chỗ (thay vì chỉ chép) giữ mọi giá trị trong list, nên những gì không được đưa lên đầu sẽ nằm phía sau.',
    'two-pointer-proof': 'Một chứng minh tính đúng cho vòng lặp pointer có ba phần:\n\n1. **Sự thật bạn dựa vào**: ở đây là thứ tự đã sắp xếp.\n2. **Mỗi bước di chuyển là an toàn**: với cả hai trường hợp (tổng quá nhỏ, tổng quá lớn), nói vì sao số bị loại không thể nằm trong đáp án nào. Dùng cặp tốt nhất có thể của nó.\n3. **[[invariant]]**: một câu đúng trước mọi bước, như “nếu có đáp án, nó nằm giữa `l` và `r`”. Vì nó không bao giờ bị phá và các pointer gặp nhau, vòng lặp không thể bỏ lỡ đáp án.\n\nKết thúc bằng chi phí: bao nhiêu bước, và bạn lưu gì.',
    'trap-explain': 'Xây câu trả lời theo ba bước: công thức cho một cột, một lời giải đơn giản, rồi lời giải tốt hơn.\n\nLời giải đơn giản tính trước **giá trị lớn nhất chạy dần** từ bên trái (và tương tự từ bên phải):\n\n```python\nh = [0, 2, 1, 3]\nleft_max, best = [], 0\nfor x in h:\n    best = max(best, x)\n    left_max.append(best)\nprint(left_max)            # [0, 2, 2, 3]\n```\n\nHai mảng như vậy tốn O(n) bộ nhớ. Để bỏ chúng, hãy giải thích con số duy nhất nào cho mỗi phía là đủ, và vì sao phía có giá trị lớn nhất **nhỏ hơn** hoàn tất được trước.',
  },
}
