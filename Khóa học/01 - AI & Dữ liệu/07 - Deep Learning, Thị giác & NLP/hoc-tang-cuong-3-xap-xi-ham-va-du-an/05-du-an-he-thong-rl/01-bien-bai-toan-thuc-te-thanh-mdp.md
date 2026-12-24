---
id: "rl3--18"
title: "Biến bài toán thực tế thành MDP"
description: "Sau bài này, bạn có thể mô hình hóa một tình huống thực tế thành MDP và nhận diện các bẫy khi thiết kế phần thưởng."
order: 1
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "mdp", "reward-design", "rl-project"]
objectives:
  - "Giải thích vai trò của trạng thái, hành động, phần thưởng và điều kiện kết thúc trong MDP."
  - "So sánh cách mô hình hóa bài toán theo tập hữu hạn và bài toán liên tục."
  - "Vận dụng khung MDP để mô tả bài toán hạ cánh tàu và sức khỏe di động."
  - "Nhận diện các bẫy thường gặp khi thiết kế hàm thưởng."
prerequisites:
  - "Ôn tập: Policy gradient và actor-critic"
assessment: true
---

# Biến bài toán thực tế thành MDP
> [!SUMMARY] Tóm tắt nhanh
> Một hệ thống học tăng cường chỉ có thể học mục tiêu mà mô hình và phần thưởng diễn tả được. Bài này giúp bạn xác định trạng thái, hành động, phần thưởng và cách kết thúc trước khi chọn thuật toán.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Khi đưa học tăng cường vào dự án, bước đầu tiên không phải là chọn mạng nơ-ron mà là mô tả rõ tác nhân đang tương tác với môi trường nào. Mô tả ấy cần cho biết tác nhân quan sát gì, có thể làm gì, nhận tín hiệu nào và khi nào một lần tương tác kết thúc. Một mô hình thiếu hoặc sai có thể khiến thuật toán tối ưu rất tốt một mục tiêu không mong muốn. Bài này nối phần policy gradient và actor-critic với dự án cuối khóa: trước khi cài đặt, ta chuyển tình huống thực tế thành một quá trình quyết định Markov.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của trạng thái, hành động, phần thưởng và điều kiện kết thúc trong MDP.
- [ ] So sánh cách mô hình hóa bài toán theo tập hữu hạn và bài toán liên tục.
- [ ] Vận dụng khung MDP để mô tả bài toán hạ cánh tàu và sức khỏe di động.
- [ ] Nhận diện các bẫy thường gặp khi thiết kế hàm thưởng.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Policy gradient và actor-critic](../04-policy-gradient/05-on-tap-policy-gradient-va-actor-critic.md). Cần nhớ rằng chính sách ánh xạ thông tin hiện có sang phân phối hành động, còn phần thưởng là tín hiệu đánh giá kết quả mà tác nhân nhận được. Trong MDP, trạng thái tóm tắt lịch sử theo cách đủ để dự đoán phân phối trạng thái kế tiếp và phần thưởng khi biết hành động.

## 4. Thử đoán trước
1. Nếu robot biết vị trí nhưng không biết vận tốc, thông tin đó có đủ để quyết định hạ cánh an toàn không?
2. Vì sao thưởng cho mỗi bước đi bộ có thể làm ứng dụng sức khỏe đưa ra lời khuyên gây hại?
3. Một nhiệm vụ nên kết thúc khi tác nhân đạt mục tiêu, hay có thể tiếp tục vô hạn?

## 5. Kiến thức cốt lõi

### 5.1. MDP là bản mô tả tương tác
**Markov decision process** (quá trình quyết định Markov, MDP) thường được biểu diễn bằng trạng thái $S_t$, hành động $A_t$, phần thưởng $R_{t+1}$ và quy luật chuyển trạng thái. Tại thời điểm $t$, tác nhân nhận trạng thái, chọn hành động; môi trường chuyển sang trạng thái mới và phát phần thưởng. Một chính sách $pi(a\mid s)$ mô tả xác suất chọn hành động $a$ khi đang ở trạng thái $s$.

Điều kiện Markov nói rằng trạng thái hiện tại phải chứa đủ thông tin liên quan để phân phối trạng thái kế tiếp và phần thưởng không cần phụ thuộc thêm vào toàn bộ lịch sử. Đây là yêu cầu về cách biểu diễn, không khẳng định thế giới thật không có quá khứ. Nếu trạng thái bỏ mất thông tin quan trọng, ta có thể cần bổ sung biến, dùng lịch sử gần đây hoặc thừa nhận bài toán quan sát không đầy đủ.

### 5.2. Bốn lựa chọn mô hình
| Thành phần | Câu hỏi cần trả lời | Ví dụ |
|---|---|---|
| Trạng thái | Tác nhân cần biết gì ngay lúc này? | Vị trí, vận tốc, pin |
| Hành động | Tác nhân được phép điều khiển điều gì? | Bật động cơ, nghỉ, nhắc vận động |
| Phần thưởng | Kết quả nào được khuyến khích hoặc phạt? | Hạ cánh an toàn, hoàn thành mục tiêu |
| Kết thúc | Tập kết thúc khi nào, hoặc không có kết thúc tự nhiên? | Chạm đất, hết ngày, tiếp tục liên tục |

Các thành phần cần khớp với quyền điều khiển thật. Nếu tác nhân không thể trực tiếp quyết định một biến, biến đó thuộc trạng thái hoặc môi trường, không phải hành động.

### 5.3. Tập hữu hạn hay liên tục
Trong bài toán **episodic** (theo tập), tương tác chia thành các tập có điểm kết thúc, chẳng hạn một lần hạ cánh. Tác nhân thường tối đa hóa tổng phần thưởng chiết khấu trong tập. Trong bài toán **continuing** (liên tục), hệ thống không có điểm kết thúc tự nhiên, như hỗ trợ thói quen sức khỏe lâu dài; mục tiêu có thể dùng phần thưởng chiết khấu hoặc phần thưởng trung bình.

Không gian trạng thái và hành động có thể rời rạc hoặc liên tục. Nút điều khiển động cơ có thể là một tập hữu hạn các mức, còn lực đẩy có thể là giá trị liên tục. Cách mô hình hóa này ảnh hưởng đến thuật toán, biểu diễn chính sách và cách kiểm thử.

### 5.4. Từ tình huống đến vòng lặp
```mermaid
flowchart LR
A["Quan sát trạng thái"] --> B["Chọn hành động"]
B --> C["Môi trường chuyển trạng thái"]
C --> D["Nhận phần thưởng"]
D --> A
C --> E["Kiểm tra điều kiện kết thúc"]
```
Trong thực tế, quan sát có thể đến từ cảm biến hoặc hồ sơ ứng dụng. Tác nhân chỉ nên nhận dữ liệu được phép dùng và có sẵn tại thời điểm ra quyết định. Phần thưởng có thể được tính sau đó, nhưng phải gắn đúng với hành động và kết quả tương ứng.

## 6. Giải thích chi tiết

### Xác định trạng thái đủ dùng
Hãy bắt đầu từ quyết định mà tác nhân phải đưa ra. Liệt kê những yếu tố có thể làm thay đổi hành động tốt nhất. Với hạ cánh, vị trí đơn độc thường chưa đủ: vận tốc, độ nghiêng, nhiên liệu và trạng thái càng đáp có thể quan trọng. Nếu cùng một vị trí nhưng tàu đang rơi nhanh hay đang bay lên, hành động phù hợp khác nhau.

Trạng thái cũng cần tránh đưa thông tin tương lai vào đầu vào. Chẳng hạn, không thể cho tác nhân xem kết quả sức khỏe ngày mai khi quyết định nhắc vận động hôm nay. Trong ứng dụng thật, dữ liệu thiếu, nhiễu hoặc cập nhật chậm làm trạng thái quan sát khác trạng thái vật lý. Cần mô tả rõ phần nào là ước lượng và tránh giả định tác nhân biết điều không thể biết.

> [!TIP] Bắt đầu từ quyết định
> Với mỗi biến dự kiến đưa vào trạng thái, hỏi: nếu bỏ biến này, hai tình huống có thể đòi hỏi hành động khác nhau nhưng trở nên giống hệt nhau không? Nếu có, biến đó có thể cần được giữ lại.

### Định nghĩa hành động và thời điểm quyết định
Hành động phải phản ánh điều tác nhân thật sự kiểm soát. Trong hệ thống sức khỏe, tác nhân có thể chọn thời điểm và nội dung nhắc nhở; nó không thể trực tiếp buộc người dùng đi bộ. Cũng cần định nghĩa nhịp ra quyết định: mỗi phút, mỗi giờ, hay sau mỗi sự kiện. Nhịp này ảnh hưởng đến ý nghĩa của trạng thái, chi phí hành động và phần thưởng.

### Chọn phần thưởng mà không làm lệch mục tiêu
**Reward function** (hàm phần thưởng) biến kết quả thành tín hiệu số. Phần thưởng dương có thể khuyến khích kết quả mong muốn, còn phần thưởng âm có thể biểu diễn chi phí hoặc nguy hiểm. Tuy nhiên, tác nhân tối ưu hóa con số được cung cấp, không tự hiểu ý định con người. Thưởng cho số bước có thể khuyến khích nhiều bước bất kể mệt mỏi; thưởng cho hạ cánh nhanh có thể khuyến khích va chạm nếu an toàn không được tính đủ.

> [!WARNING] Bẫy mục tiêu thay thế
> Một đại lượng dễ đo không nhất thiết đại diện cho mục tiêu thật. Hãy kiểm tra hành vi mà tác nhân có thể tìm ra để tăng thưởng, nhất là khi phần thưởng là đại diện gián tiếp như số lần nhắc, quãng đường hoặc thời gian hoàn thành.

Một số bẫy phổ biến là bỏ qua tác dụng phụ, đặt trọng số giữa an toàn và tốc độ thiếu hợp lý, thưởng quá dày khiến tác nhân khai thác tín hiệu phụ, hoặc phạt mọi thất bại khiến tác nhân không dám khám phá. Cần thử các tình huống biên và xem phần thưởng từng bước lẫn kết quả cuối cùng. Nếu thêm thưởng trung gian, kiểm tra xem nó có làm thay đổi chính sách tối ưu ngoài ý muốn hay không.

### Kết thúc tập và xử lý tiếp tục
Điều kiện kết thúc phải phân biệt hoàn thành, thất bại và giới hạn vận hành. Với tàu hạ cánh, chạm đất có thể kết thúc tập; hỏng hóc hoặc bay khỏi vùng an toàn cũng có thể là kết thúc thất bại. Với bài toán sức khỏe, hết ngày có thể được dùng làm ranh giới tập để đánh giá, dù hành vi sức khỏe vốn liên tục. Đừng nhầm “hết dữ liệu trong mô phỏng” với kết thúc tự nhiên của nhiệm vụ: đây có thể chỉ là giới hạn thu thập.

## 7. Ví dụ minh họa
Giả sử một nhóm xây dựng tác nhân điều khiển mô phỏng tàu hạ cánh. Ta mô hình hóa theo từng lần hạ cánh.

1. **Xác định mục tiêu.** Tàu cần chạm vùng đích với vận tốc thấp và không gây hư hại. Tốc độ hoàn thành là phụ, an toàn là yêu cầu quan trọng.
2. **Chọn trạng thái.** Dùng vị trí tương đối với vùng đích, vận tốc ngang và dọc, độ nghiêng, nhiên liệu còn lại và trạng thái chân đáp. Lý do: cùng vị trí nhưng vận tốc hoặc nhiên liệu khác nhau cần điều khiển khác.
3. **Chọn hành động.** Giả sử mô phỏng cho phép điều chỉnh lực đẩy và hướng theo các mức rời rạc. Đây là lựa chọn thiết kế cho ví dụ, không phải thông số của một hệ thống cụ thể.
4. **Đặt phần thưởng.** Có thể cho tín hiệu thuận lợi khi tiến gần vùng đích và giảm vận tốc, phạt mạnh va chạm nguy hiểm, đồng thời tính chi phí nhiên liệu. Cần xác nhận rằng phần thưởng không khiến tàu đứng yên trên không để tích lũy điểm tiến gần hoặc dùng hết nhiên liệu trước khi chạm đất.
5. **Đặt điểm kết thúc.** Kết thúc khi hạ cánh thành công, va chạm, hoặc rời khỏi vùng mô phỏng. Ghi riêng loại kết thúc để đánh giá chính sách.

Bây giờ xét sức khỏe di động. Giả sử ứng dụng chọn có gửi lời nhắc vận động hay không. Trạng thái có thể gồm mức hoạt động gần đây, thời điểm trong ngày, lịch sử phản hồi lời nhắc và thông tin người dùng đã đồng ý cung cấp. Hành động là gửi hoặc không gửi lời nhắc. Phần thưởng cần cân bằng mức hoạt động với sự làm phiền, mệt mỏi và lựa chọn của người dùng. Có thể đặt ranh giới theo ngày để đo lường, nhưng phải tính rằng thói quen và sức khỏe phát triển qua nhiều ngày; tối ưu một ngày riêng lẻ có thể làm hại mục tiêu dài hạn.

## 8. Thực hành
Giả sử một ứng dụng hỗ trợ người dùng duy trì vận động bằng cách chọn gửi lời nhắc hoặc im lặng. Hãy tự viết mô hình gồm trạng thái, hành động, phần thưởng, điều kiện kết thúc và một rủi ro thiết kế phần thưởng.

- [ ] Nêu ít nhất ba loại thông tin có thể cần trong trạng thái và lý do.
- [ ] Nêu rõ hành động nào nằm trong quyền kiểm soát của tác nhân.
- [ ] Mô tả mục tiêu phần thưởng cùng ít nhất một tác dụng phụ cần tránh.
- [ ] Chọn cách chia tập hoặc mô tả vì sao nhiệm vụ liên tục.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án: trạng thái gồm hoạt động gần đây, thời điểm, phản hồi trước đó với lời nhắc và trạng thái nghỉ ngơi nếu có dữ liệu được phép. Hành động là gửi lời nhắc hoặc im lặng. Phần thưởng khuyến khích vận động phù hợp và trừ chi phí làm phiền; không nên thưởng đơn thuần cho số lời nhắc vì tác nhân có thể gửi quá nhiều. Có thể dùng ngày làm tập đánh giá, đồng thời theo dõi ảnh hưởng qua nhiều ngày vì mục tiêu sức khỏe có tính liên tục. Đây là một mô hình khởi đầu, cần điều chỉnh theo quyền riêng tư, dữ liệu và mục tiêu đã thống nhất.

</details>

## 9. Những lỗi thường gặp
- **Nhầm trạng thái với toàn bộ dữ liệu sẵn có** — chỉ đưa dữ liệu liên quan, hợp lệ và có tại thời điểm quyết định; ưu tiên thông tin giúp phân biệt hành động phù hợp.
- **Nhầm hành động với kết quả** — gửi lời nhắc là hành động, người dùng vận động là kết quả do môi trường và người dùng cùng tạo ra.
- **Nhầm kết thúc mô phỏng với kết thúc nhiệm vụ** — giới hạn dữ liệu có thể cắt ngang một nhiệm vụ vốn liên tục.
- **Nhầm phần thưởng dễ đo với mục tiêu thật** — một chỉ số thuận tiện có thể bỏ quên an toàn, sự thoải mái hoặc tác dụng dài hạn.

## 10. Giải thích bằng lời của bạn
1. Trạng thái trong MDP cần thỏa mãn điều gì để hữu ích cho quyết định?
2. Hãy giải thích vì sao quyền điều khiển quyết định cách xác định hành động.
3. Khi nào nên mô hình hóa nhiệm vụ theo tập, và khi nào nên xem là liên tục?
4. Nêu một cách tác nhân có thể khai thác phần thưởng đại diện không tốt.

## 11. Câu hỏi ôn tập

### Câu 1
Trong một lần hạ cánh, thông tin nào giúp trạng thái phản ánh tốt hơn tình huống điều khiển?

A. Vị trí hiện tại cùng vận tốc và nhiên liệu còn lại  
B. Chỉ vị trí hiện tại vì các biến khác thuộc về quá khứ  
C. Kết quả hạ cánh tương lai được ghi trước vào trạng thái  
D. Tên thuật toán mà tác nhân sẽ dùng để học  

**Đáp án:** A. **Giải thích:** Vận tốc và nhiên liệu có thể làm thay đổi hành động phù hợp. Kết quả tương lai không sẵn có tại thời điểm quyết định; tên thuật toán không phải trạng thái môi trường.

### Câu 2
Trong ứng dụng sức khỏe, tác nhân chỉ được quyền chọn gửi lời nhắc hoặc im lặng. Thành phần nào mô tả lựa chọn này?

A. Phần thưởng  
B. Hành động  
C. Điều kiện kết thúc  
D. Trạng thái  

**Đáp án:** B. **Giải thích:** Gửi hoặc không gửi là lựa chọn trực tiếp của tác nhân. Phần thưởng đánh giá kết quả, điều kiện kết thúc xác định lúc dừng, còn trạng thái mô tả tình hình hiện tại.

### Câu 3
Vì sao thưởng riêng cho số bước đi bộ có thể tạo hành vi không mong muốn?

A. Vì số bước luôn là trạng thái ẩn  
B. Vì hành động nhắc nhở không thể được mô hình hóa  
C. Vì tác nhân có thể tăng bước mà bỏ qua mệt mỏi hoặc sự làm phiền  
D. Vì mọi bài toán sức khỏe bắt buộc phải là bài toán episodic  

**Đáp án:** C. **Giải thích:** Tác nhân tối ưu tín hiệu được thưởng; nếu bỏ qua chi phí và an toàn, nó có thể đẩy chỉ số bước bằng cách gây tác dụng phụ. Các lựa chọn khác không phải quy tắc chung của MDP.

### Câu 4
Khi nào việc kết thúc mỗi ngày trong ứng dụng sức khỏe có thể hữu ích? (chọn nhiều)

A. Để tạo mốc đánh giá theo ngày  
B. Để chứng minh sức khỏe của người dùng cũng kết thúc mỗi ngày  
C. Để cho phép tổng kết kết quả của một tập quy ước  
D. Để bỏ qua ảnh hưởng tích lũy qua nhiều ngày  

**Đáp án:** A, C. **Giải thích:** Ranh giới ngày có thể hỗ trợ đánh giá và tổng kết tập quy ước. Nó không có nghĩa mục tiêu sức khỏe kết thúc thật, và không nên khiến ta bỏ qua ảnh hưởng dài hạn.

### Câu 5
Đúng hay sai: nếu một biến có trong cơ sở dữ liệu thì luôn nên đưa biến đó vào trạng thái của tác nhân.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trạng thái cần thông tin phù hợp với quyết định, hợp lệ và có sẵn tại thời điểm đó. Việc dữ liệu tồn tại không tự động khiến nó cần thiết hoặc được phép sử dụng.

### Câu 6
Trong mô hình MDP, điều kiện Markov có ý nghĩa gì?

A. Tác nhân phải ghi nhớ toàn bộ lịch sử dù trạng thái đã đủ thông tin  
B. Mọi phần thưởng phải bằng nhau ở các thời điểm  
C. Môi trường không được có ngẫu nhiên  
D. Biết trạng thái hiện tại và hành động thì lịch sử cũ không cần thêm để xác định phân phối bước kế tiếp  

**Đáp án:** D. **Giải thích:** Trạng thái được thiết kế để tóm tắt đủ thông tin liên quan cho chuyển trạng thái và phần thưởng tiếp theo. Điều kiện này không loại bỏ tính ngẫu nhiên.

### Câu 7
Nêu một ví dụ về bẫy phần thưởng trong bài toán hạ cánh và một cách giảm rủi ro đó.

**Đáp án:** Nếu chỉ thưởng cho việc tiến gần vùng đích, tác nhân có thể trì hoãn hạ cánh để tiếp tục nhận thưởng. Có thể kết hợp đánh giá trạng thái hạ cánh cuối cùng, vận tốc và an toàn, rồi kiểm tra các hành vi khai thác tín hiệu trong tình huống biên.

## 12. Tóm tắt kiến thức
- MDP mô tả trạng thái, hành động, phần thưởng và quy luật tương tác theo thời gian.
- Trạng thái cần đủ thông tin cho quyết định nhưng không chứa dữ liệu tương lai không thể biết.
- Hành động phản ánh quyền điều khiển thật; kết thúc tập phải phân biệt hoàn thành, thất bại và giới hạn mô phỏng.
- Bài toán có thể theo tập hoặc liên tục, với không gian trạng thái và hành động rời rạc hoặc liên tục.
- Hàm thưởng dễ đo có thể lệch khỏi mục tiêu; cần kiểm tra tác dụng phụ và hành vi khai thác tín hiệu.

## 13. Tài liệu tham khảo
- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Markov Decision Processes
- Reward Design in Reinforcement Learning

## 14. Bài học tiếp theo
Học tiếp [Chọn thuật toán và tham số hiệu năng chính](./02-chon-thuat-toan-va-tham-so-hieu-nang-chinh.md) để nối mô hình MDP với lựa chọn thuật toán và các tiêu chí đánh giá dự án.
