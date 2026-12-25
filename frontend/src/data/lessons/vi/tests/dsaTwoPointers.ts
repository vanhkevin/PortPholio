import type { TestVi } from '../types'

export const DSA_TWO_POINTERS_TEST_VI: TestVi = {
  choice: {
    'tp-why-left': {
      question: 'Mảng đã sắp xếp `[1, 3, 5, 8]`, target 12, `l` ở 1, `r` ở 8: tổng là 9. Vì sao di chuyển `l` là an toàn?',
      options: ['1 cộng bất kỳ số nào tới 8 tối đa là 9 < 12, nên 1 không bao giờ nằm trong đáp án', '9 gần 12 hơn mọi tổng đã thử cho tới giờ, nên phía bên trái không còn gì tốt hơn để thử nữa', 'Tổng đang quá nhỏ nên thay đổi kiểu gì cũng được; di chuyển `r` sang trái cũng đúng', 'Không an toàn; ta nên kiểm tra mọi cặp'],
      explain: 'Đây là [[invariant]]: mọi cặp bị bỏ qua đều đã được chứng minh là quá nhỏ (hoặc quá lớn). Nói điều này ra là thứ làm lời giải thuyết phục.',
    },
    'tp-sorted': {
      question: 'Điều gì sai nếu bạn dùng two pointers hai đầu cho Two Sum trên một mảng **chưa sắp xếp**?',
      options: ['Di chuyển một pointer có thể bỏ lỡ đáp án', 'Không gì cả: nó chạy y như vậy', 'Vẫn đúng, nhưng thành O(n²) vì hai pointer phải chạy lại từ đầu', 'Python báo lỗi'],
      explain: 'Chứng minh cần thứ tự. Khi chưa sắp xếp, hãy dùng hash map từ Week 1, hoặc sắp xếp trước (và giữ index gốc nếu bạn cần).',
    },
    'three-dupes': {
      question: 'Trong 3Sum, vì sao ta bỏ qua `i` khi `nums[i] == nums[i - 1]` (sau khi sắp xếp)?',
      options: ['Cùng một số đầu tiên sẽ tìm lại các bộ ba giống hệt → đáp án bị trùng', 'Vòng lặp sẽ chạy quá cuối list nếu nó gặp cùng một số tới lần thứ hai', 'Vì hai số bằng nhau đứng cạnh nhau không bao giờ cùng nằm trong một bộ ba có tổng bằng 0', 'Để tránh IndexError'],
      explain: 'Sắp xếp đặt các giá trị bằng nhau cạnh nhau, nên bỏ qua các lần lặp lại rất dễ. Cùng ý tưởng đó được dùng cho `l` sau khi tìm được một bộ ba.',
    },
    'container-move': {
      question: 'Container With Most Water: đường bên trái cao 2, đường bên phải cao 7. Pointer nào di chuyển?',
      options: ['Pointer trái (đường thấp hơn)', 'Pointer phải (đường cao hơn)', 'Cả hai cùng lúc', 'Pointer nào gần giữa hơn'],
      explain: 'Diện tích bị giới hạn bởi đường thấp hơn. Di chuyển đường cao hơn chỉ làm chiều rộng nhỏ đi, nên không bao giờ cho diện tích lớn hơn.',
    },
    'trap-side': {
      question: 'Trapping Rain Water: `left_max = 3`, `right_max = 5`. Bạn hoàn tất được phía nào ngay bây giờ?',
      options: ['Bên trái: nước tại l chỉ phụ thuộc left_max', 'Bên phải: 5 là bức tường cao hơn, nên nó quyết định chứa được bao nhiêu nước', 'Không bên nào: phải biết hết mọi cột nằm giữa hai bên trước đã', 'Cả hai phía cùng lúc'],
      explain: 'Giá trị lớn nhất nhỏ hơn là giới hạn. Phía của nó tính được an toàn và pointer đó di chuyển. Đó là lý do một lượt với O(1) bộ nhớ là đủ.',
    },
    'tp-signals': {
      question: 'Dấu hiệu nào chỉ rõ nhất tới two pointers?',
      options: ['Input đã sắp xếp và bạn tìm một cặp, hoặc bạn phải làm tại chỗ với O(1) bộ nhớ', 'Bạn phải đếm số lần mỗi từ xuất hiện trong một văn bản dài rồi trả về các từ phổ biến nhất', 'Input là một tree', 'Bạn cần k phần tử lớn nhất của một list chưa sắp xếp, và phần tử mới vẫn liên tục được thêm vào'],
      explain: 'Đếm là việc của hash map, k lớn nhất là việc của heap. Input đã sắp xếp, hai đầu, hoặc làm tại chỗ là các gợi ý kinh điển của two pointers.',
    },
    'tp-why-left-b': {
      question: 'Mảng đã sắp xếp `[2, 4, 7, 9]`, target 8, `l` ở 2, `r` ở 9: tổng là 11. Vì sao di chuyển `r` là an toàn?',
      options: ['9 cộng bất kỳ số nào từ 2 trở lên ít nhất là 11 > 8, nên 9 không bao giờ nằm trong đáp án', '11 xa 8 hơn tổng ở bước trước đó, nên lúc này hai pointer phải đổi hướng di chuyển', 'Vì 11 là số lẻ', 'Không an toàn'],
      explain: 'Đối xứng với trường hợp “quá nhỏ”: cặp nhỏ nhất có thể đã quá lớn, nên `nums[r]` bị loại.',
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
    'container-move-b': {
      question: 'Container With Most Water: nếu bạn đẩy đường **cao hơn** vào trong, diện tích mới tối đa là…',
      options: ['Nhỏ hơn hoặc bằng bây giờ', 'Lớn hơn, vì đường cao hơn không còn giới hạn chiều cao nữa', 'Đúng bằng như cũ', 'Bất kỳ: ta không biết được'],
      explain: 'Đó là chứng minh rằng chỉ di chuyển đường thấp hơn mới có thể tìm ra diện tích lớn hơn.',
    },
    'trap-side-b': {
      question: '`left_max = 6`, `right_max = 4`. Bạn di chuyển pointer nào tiếp theo?',
      options: ['Pointer phải: right_max nhỏ hơn, nên nước ở r được quyết định bởi right_max', 'Bên trái: left_max lớn hơn, nên lượng nước tại l được quyết định bởi left_max trước tiên', 'Cả hai cùng lúc: chúng luôn phải cách đều điểm giữa của list trong suốt quá trình chạy', 'Không cái nào'],
      explain: 'Luôn hoàn tất phía có giá trị lớn nhất nhỏ hơn: phía kia chắc chắn có bức tường cao hơn.',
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
  },
  primers: {
    'tp-why-left': [
      'Một pointer chỉ được di chuyển khi số của nó đã **được chứng minh là vô dụng**. Thử nó với **đối tác tốt nhất có thể** trong các số còn nằm giữa `l` và `r`. Nếu ngay cả đối tác đó cũng không được, mọi đối tác đều không được, và số đó bị loại hẳn.',
      '',
      'Lời hứa “nếu có đáp án, nó vẫn nằm giữa `l` và `r`” là [[invariant]] của vòng lặp.',
    ].join('\n'),
    'tp-sorted': [
      'Chứng minh dựa vào một điều: mọi số giữa `l` và `r` đều ít nhất là `nums[l]` và nhiều nhất là `nums[r]`. Chỉ dữ liệu đã sắp xếp mới làm điều đó đúng.',
      '',
      'Với cặp số trong dữ liệu **chưa sắp xếp**, Week 1 có một công cụ không cần thứ tự gì cả.',
    ].join('\n'),
    'three-dupes': [
      'Sắp xếp đặt **các giá trị bằng nhau cạnh nhau**:',
      '',
      '```python',
      'nums = sorted([3, 1, 3, 2, 1])',
      'print(nums)                # [1, 1, 2, 3, 3]',
      '```',
      '',
      'Nếu hai số đầu tiên bằng nhau, việc tìm kiếm sau chúng có tìm ra được gì mới không?',
    ].join('\n'),
    'container-move': 'Diện tích = chiều rộng × chiều cao của đường **thấp hơn**. Mỗi bước di chuyển làm chiều rộng nhỏ đi một, nên một bước chỉ có lợi nếu chiều cao có thể tăng. Lúc này đường nào đang giới hạn chiều cao?',
    'trap-side': 'Nước ở một cột được quyết định bởi bức tường **thấp hơn** trong hai bức tường của nó. Nếu bạn đã biết phía bên kia có một bức tường cao ít nhất bằng, thì mực nước ở phía này đã chốt. Bạn chắc chắn được điều đó ở phía nào?',
    'tp-signals': [
      'Two pointers chạy được khi một phép so sánh cho phép bạn **loại hẳn một phần tử**: dữ liệu đã sắp xếp, câu hỏi về hai đầu, hoặc việc phải làm tại chỗ.',
      '',
      'Việc khác có công cụ khác: đếm và gom nhóm dùng [[hash map]], “k phần tử lớn nhất” dùng heap.',
    ].join('\n'),
    'sorted-squares': [
      'Số âm bình phương lên thành số lớn, nên các bình phương lớn ở **hai đầu** và nhỏ ở giữa:',
      '',
      '```python',
      'nums = [-5, -2, 1, 4]',
      'print([x * x for x in nums])  # [25, 4, 1, 16]',
      '```',
      '',
      'Bình phương lớn nhất còn lại luôn nằm ở một đầu. Nó nằm ở đâu trong đáp án?',
    ].join('\n'),
    'two-pointer-proof': 'Chứng minh cho một vòng lặp pointer có ba phần: điều bạn dựa vào (thứ tự đã sắp xếp), vì sao mỗi bước di chuyển là an toàn (dùng đối tác tốt nhất có thể), và [[invariant]] đúng trước mọi bước. Kết thúc bằng chi phí: số bước và bộ nhớ.',
  },
}
