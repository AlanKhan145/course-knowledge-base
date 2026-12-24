---
id: "rl3--19"
title: "Chọn thuật toán và tham số hiệu năng chính"
description: "So sánh thuật toán học tăng cường theo cấu trúc bài toán và lập kế hoạch chọn các tham số, kiến trúc tác nhân cùng cách nhận diện hệ thống."
order: 2
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "algorithm-selection", "system-identification"]
objectives:
  - "So sánh Expected Sarsa, Q-learning, average reward và actor-critic theo tính chất bài toán."
  - "Liệt kê các lựa chọn kiến trúc tác nhân và vai trò của mạng nơ-ron trong xấp xỉ."
  - "Giải thích ảnh hưởng của bước học, mức khám phá và kích thước mạng đến quá trình học."
  - "Lập kế hoạch nhận diện hệ thống và chọn thuật toán phù hợp với MDP đã xác định."
prerequisites:
  - "Biến bài toán thực tế thành MDP"
assessment: true
---

# Chọn thuật toán và tham số hiệu năng chính

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp ghép thuật toán và cấu hình tác nhân với dạng nhiệm vụ, thay vì chọn theo tên gọi. Quyết định tốt bắt đầu từ MDP, mục tiêu dài hạn, dữ liệu quan sát được và giới hạn triển khai.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Sau khi mô tả trạng thái, hành động, chuyển trạng thái và phần thưởng, ta cần chọn cách biến kinh nghiệm thành chính sách tốt. Một nhiệm vụ theo từng lượt có điểm kết thúc thường phù hợp với mục tiêu chiết khấu; một hệ thống vận hành liên tục có thể cần tối đa hóa phần thưởng trung bình. Thuật toán còn phải phù hợp với không gian hành động, khả năng lấy mẫu và độ an toàn khi khám phá. Bài này nằm giữa bước mô hình hóa MDP và bước cài đặt tác nhân, nên tập trung vào quyết định thiết kế có thể kiểm tra được.

## 2. Mục tiêu học tập

- [ ] So sánh Expected Sarsa, Q-learning, average reward và actor-critic theo tính chất bài toán.
- [ ] Liệt kê các lựa chọn kiến trúc tác nhân và vai trò của mạng nơ-ron trong xấp xỉ.
- [ ] Giải thích ảnh hưởng của bước học, mức khám phá và kích thước mạng đến quá trình học.
- [ ] Lập kế hoạch nhận diện hệ thống và chọn thuật toán phù hợp với MDP đã xác định.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Biến bài toán thực tế thành MDP](./01-bien-bai-toan-thuc-te-thanh-mdp.md). Cần nhớ trạng thái $s$ tóm tắt thông tin liên quan đến quyết định, hành động $a$ là lựa chọn của tác nhân, và phần thưởng $R$ biểu đạt kết quả mong muốn. Với trạng thái lớn hoặc liên tục, bảng giá trị thường không đủ; khi đó ta dùng xấp xỉ hàm có tham số.

## 4. Thử đoán trước

1. Nếu hệ thống hoạt động liên tục, vì sao tối ưu tổng phần thưởng chiết khấu có thể không phản ánh đúng mục tiêu?
2. Thuật toán nào đánh giá hành động kế tiếp theo chính sách đang thực thi, còn thuật toán nào dùng hành động tốt nhất ước lượng?
3. Mạng nơ-ron lớn hơn có luôn làm tác nhân học tốt hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ mục tiêu và dữ liệu

**discounted return** (tổng phần thưởng chiết khấu) cộng phần thưởng tương lai với hệ số $gamma$ giảm dần: $G_t=sum_{k=0}^{infty}gamma^k R_{t+k+1}$. Mục tiêu này hợp với nhiệm vụ có chân trời hữu hạn hoặc khi phần thưởng gần hiện tại được ưu tiên. **average reward** (phần thưởng trung bình) đo mức thưởng trung bình trên mỗi bước trong quá trình dài hạn, ký hiệu $r(pi)$ với chính sách $pi$. Nó tự nhiên hơn khi hệ thống không có điểm kết thúc rõ ràng, như điều phối hàng đợi liên tục.

Cũng cần phân biệt hành động rời rạc và liên tục. Với một số hữu hạn hành động, có thể ước lượng $Q(s,a)$ cho từng hành động. Với hành động liên tục, đầu ra của một chính sách tham số hóa thường thuận tiện hơn việc liệt kê tất cả hành động.

### 5.2. So sánh các họ thuật toán

**Expected Sarsa** (Sarsa kỳ vọng) là phương pháp điều khiển on-policy: mục tiêu TD lấy kỳ vọng của $Q(s',a')$ theo chính sách hiện tại, chẳng hạn chính sách $epsilon$-greedy. **Q-learning** (học Q) là off-policy: mục tiêu dùng hành động có giá trị lớn nhất tại trạng thái kế tiếp, dù hành động được lấy mẫu có thể do chính sách khám phá chọn. **actor-critic** (tác nhân-phê bình) kết hợp actor tạo chính sách với critic ước lượng giá trị hoặc lợi thế để hướng cập nhật actor.

| Phương pháp | Mục tiêu cập nhật điển hình | Hợp khi | Điểm cần cân nhắc |
|---|---|---|---|
| Expected Sarsa | $R+gammasum_api(amid s')Q(s',a)$ | Muốn học gắn với chính sách đang dùng, hành động rời rạc | Cần tính kỳ vọng trên hành động; chính sách thay đổi làm mục tiêu đổi |
| Q-learning | $R+gammamax_a Q(s',a)$ | Cần học giá trị chính sách tham lam từ dữ liệu khám phá | Dễ lạc quan do lấy cực đại; xấp xỉ phi tuyến có thể bất ổn |
| Average reward | $R-r(pi)+max_a Q(s',a)$ trong dạng điều khiển tương ứng | Nhiệm vụ liên tục, tối ưu hiệu suất trung bình dài hạn | Ước lượng $r(pi)$ và xử lý khởi động/độ trôi cần cẩn thận |
| Actor-critic | Critic tạo mục tiêu/advantage, actor cập nhật chính sách | Không gian hành động liên tục hoặc chính sách cần tham số hóa trực tiếp | Có nhiều thành phần và tương tác siêu tham số |

Công thức average reward trong bảng chỉ minh họa dạng sai số TD tương đối với trung bình, không phải công thức duy nhất cho mọi biến thể. Trong điều khiển, dạng phổ biến có mục tiêu $R_{t+1}-\bar r+max_a Q(s_{t+1},a)$; với đánh giá on-policy thì phép cực đại có thể được thay bởi kỳ vọng theo chính sách.

### 5.3. Chọn theo tính chất bài toán

Không thuật toán nào thắng trong mọi môi trường. Nếu có hành động rời rạc, trạng thái vừa phải và cần kiểm soát ảnh hưởng của chính sách khám phá, Expected Sarsa là lựa chọn tự nhiên. Nếu muốn học chính sách tham lam tối ưu từ dữ liệu do một chính sách khác tạo ra, Q-learning phù hợp về mặt mục tiêu, nhưng khi ghép với mạng nơ-ron cần kiểm soát tính bất ổn. Với vận hành không kết thúc và KPI là thông lượng hoặc lợi ích mỗi bước, hướng average reward biểu đạt mục tiêu trực tiếp hơn. Nếu hành động liên tục hoặc cần học phân phối hành động, actor-critic thường linh hoạt.

Sơ đồ sau nhắc trình tự quyết định:

```mermaid
flowchart TD
A["Xác định mục tiêu"] --> B["Theo lượt hay liên tục"]
B --> C["Chọn discounted hay average reward"]
C --> D["Xét hành động rời rạc hay liên tục"]
D --> E["Chọn value-based hay actor-critic"]
E --> F["Kiểm tra dữ liệu và an toàn"]
```

### 5.4. Kiến trúc tác nhân và mạng

**agent architecture** (kiến trúc tác nhân) xác định luồng từ quan sát đến hành động và từ trải nghiệm đến cập nhật. Một tác nhân giá trị có thể nhận trạng thái, đưa qua mạng để dự đoán $Q(s,a)$, chọn hành động theo chính sách khám phá, rồi cập nhật trọng số $w$. Với actor-critic, actor có tham số chính sách $\theta$ sinh phân phối hành động; critic có tham số riêng ước lượng $V(s)$ hoặc $Q(s,a)$.

**function approximation** (xấp xỉ hàm) cho phép mô hình hóa giá trị hoặc chính sách trên trạng thái chưa gặp. Mạng nơ-ron có thể gồm lớp đầu vào cho đặc trưng trạng thái, một hay nhiều lớp ẩn, và đầu ra tương ứng với giá trị hoặc tham số chính sách. Mạng nhỏ dễ tối ưu và ít tốn tài nguyên nhưng có thể thiếu khả năng biểu diễn. Mạng lớn có thể biểu diễn quan hệ phức tạp hơn, song tăng chi phí, nhu cầu dữ liệu và nguy cơ khớp nhiễu. Chuẩn hóa đặc trưng đầu vào thường giúp các chiều có thang đo khác nhau không lấn át nhau.

### 5.5. Các tham số hiệu năng chính

**learning rate** (bước học) $alpha$ quyết định mức thay đổi tham số sau mỗi cập nhật. Quá lớn có thể làm giá trị dao động hoặc phân kỳ; quá nhỏ làm tiến bộ chậm trong dữ liệu hữu hạn. Đây không phải là “tốc độ” phần cứng mà là độ lớn cập nhật.

**exploration rate** (mức khám phá) $epsilon$ trong $epsilon$-greedy là xác suất chọn ngẫu nhiên thay vì hành động có giá trị lớn nhất. Mức cao giúp thử lựa chọn mới nhưng có thể giảm hiệu suất tức thời; mức quá thấp khiến tác nhân mắc kẹt quanh lựa chọn ban đầu. Có thể giảm dần theo thời gian, nhưng nên giữ đủ khám phá khi môi trường thay đổi hoặc dữ liệu còn thiếu.

Kích thước mạng là một lựa chọn kiến trúc, không phải nút chỉnh duy nhất. Độ rộng, số lớp và số tham số ảnh hưởng đến khả năng biểu diễn, độ ổn định và chi phí. Cần khảo sát từng thay đổi có kiểm soát thay vì đồng thời đổi kiến trúc, bước học và khám phá; nếu đổi tất cả, khó biết nguyên nhân kết quả.

> [!TIP] Bắt đầu gọn
> Dùng mạng nhỏ đủ biểu diễn đặc trưng, rồi tăng năng lực khi thấy sai số có cấu trúc mà mô hình không học được. Ghi lại cấu hình và điều kiện đánh giá cho mỗi lần thử.

## 6. Giải thích chi tiết

### 6.1. Vì sao on-policy và off-policy quan trọng?

Expected Sarsa cập nhật theo phân phối hành động của chính sách hiện tại. Nếu chính sách thỉnh thoảng khám phá, kỳ vọng mục tiêu đã tính đến giá trị của các hành động có thể thực sự được chọn. Q-learning lại dùng cực đại, hướng tới chính sách tham lam dù dữ liệu được lấy theo chính sách khám phá. Khác biệt này tác động đến cách diễn giải kết quả và mức lệch mục tiêu. Khi hàm giá trị được xấp xỉ bằng mạng phi tuyến, dữ liệu tuần tự tương quan và mục tiêu thay đổi có thể làm cập nhật mất ổn định; danh xưng off-policy không tự đảm bảo học tốt.

### 6.2. Nhận diện hệ thống trước khi chọn cấu hình

**system identification** (nhận diện hệ thống) là quá trình suy ra mô hình động lực hoặc đặc tính chuyển trạng thái từ quan sát và can thiệp. Trong RL, ta có thể học trực tiếp chính sách từ tương tác mà không dựng mô hình chuyển trạng thái tường minh; tuy vậy, nhận diện hệ thống vẫn giúp phát hiện độ trễ, giới hạn điều khiển, nhiễu, biến ẩn và vùng nguy hiểm. Các kết luận này ảnh hưởng đến tần suất lấy mẫu, biểu diễn trạng thái, thiết kế phần thưởng và cách khám phá.

Quy trình thực dụng là: xác định biến đo được; kiểm tra đơn vị, thiếu dữ liệu và độ trễ; thử đầu vào an toàn để quan sát phản ứng; ước lượng mức nhiễu và giới hạn; sau đó quyết định dùng mô hình tường minh, học model-free hay kết hợp. Dữ liệu quan sát thụ động có thể không đủ để phân biệt tác động của hành động. Can thiệp giúp tăng thông tin nhưng phải nằm trong giới hạn an toàn.

> [!WARNING] Khám phá có rủi ro
> Trong hệ thống thật, hành động ngẫu nhiên có thể gây hỏng thiết bị hoặc làm giảm dịch vụ. Hãy dùng mô phỏng, giới hạn hành động, vùng vận hành an toàn và quy trình dừng trước khi thử trên hệ thống đang chạy.

### 6.3. Chẩn đoán thay vì đoán

Nếu học không ổn định, kiểm tra theo thứ tự: phần thưởng có đúng mục tiêu không; trạng thái có đủ thông tin và đúng đơn vị không; dữ liệu có chứa đủ tình huống không; bước học có quá mạnh không; và mục tiêu cập nhật có phù hợp thuật toán không. Nếu chính sách ổn định nhưng hiệu suất thấp, có thể thiếu khám phá, đặc trưng quan trọng chưa có, hoặc mạng không đủ năng lực. Nếu hiệu suất huấn luyện tốt nhưng kiểm tra kém, dữ liệu có thể quá hẹp hoặc mô hình đã khớp quá mức.

Đánh giá nên dùng cùng điều kiện khởi tạo và chính sách kiểm tra giữa các cấu hình, đồng thời xem nhiều lần chạy khi kết quả nhiễu. Không suy ra “tốt hơn” chỉ từ một đường cong huấn luyện. Bài khảo sát định lượng và độ tin cậy sẽ được mở rộng trong [Khảo sát tham số và đánh giá tin cậy](./04-khao-sat-tham-so-va-danh-gia-tin-cay.md).

## 7. Ví dụ minh họa

Giả sử một kho hàng muốn điều khiển tốc độ băng chuyền để giảm ùn tắc. Hệ thống chạy cả ngày, cảm biến trả về mật độ hàng, tốc độ và trạng thái động cơ; hành động ban đầu được giới hạn thành vài mức tốc độ rời rạc.

1. **Chốt mục tiêu.** Nếu mục tiêu là thông lượng ổn định theo thời gian, phần thưởng trung bình mỗi bước là cách diễn đạt sát hơn tổng chiết khấu của một lượt giả tạo.
2. **Nhận diện hệ thống.** Thu thập dữ liệu có dấu thời gian, kiểm tra độ trễ giữa thay đổi tốc độ và mật độ. Thử các mức điều khiển trong mô phỏng hoặc vùng an toàn để biết phản ứng và giới hạn.
3. **Chọn biểu diễn.** Mạng nhận các đặc trưng đã chuẩn hóa như mật độ và tốc độ. Vì hành động là rời rạc, đầu ra có thể là một giá trị $Q$ cho mỗi mức.
4. **Chọn thuật toán.** Có thể bắt đầu với Expected Sarsa nếu muốn mục tiêu tính đến chính sách $epsilon$-greedy đang vận hành. Nếu dùng Q-learning, cần để ý mục tiêu cực đại có thể lạc quan. Khi cần điều khiển tốc độ liên tục thay vì các mức, cân nhắc actor-critic.
5. **Chỉnh tham số.** Chọn bước học thận trọng để cập nhật không dao động, đặt mức khám phá có giới hạn trong mô phỏng, và dùng mạng nhỏ làm mốc. Thay một nhóm tham số mỗi lần, ghi lại cấu hình, rồi kiểm tra trên cùng kịch bản.
6. **Đặt hàng rào an toàn.** Giới hạn tốc độ, phát hiện trạng thái bất thường và giữ cơ chế điều khiển dự phòng. Chính sách học không được phép vượt các ràng buộc vận hành.

Lựa chọn ở đây không phải kết luận rằng Expected Sarsa luôn tốt hơn. Nó là giả thuyết khởi đầu dựa trên mục tiêu liên tục và hành động rời rạc; dữ liệu và đánh giá mới quyết định có giữ lựa chọn hay không.

## 8. Thực hành

**Đề bài:** Giả sử một hệ thống tưới tự động chạy liên tục. Trạng thái gồm độ ẩm đất và dự báo thời tiết; hành động là chọn một trong vài mức lượng nước. Mục tiêu là duy trì độ ẩm phù hợp và hạn chế lãng phí. Hãy lập kế hoạch lựa chọn thuật toán, cấu hình ban đầu và nhận diện hệ thống.

- [ ] Nêu mục tiêu phần thưởng trung bình hay chiết khấu, giải thích lý do.
- [ ] So sánh Expected Sarsa và Q-learning cho các hành động rời rạc này.
- [ ] Nêu khi nào actor-critic trở nên đáng cân nhắc.
- [ ] Chỉ ra ba kiểm tra nhận diện hệ thống và một biện pháp an toàn.
- [ ] Nêu cách điều chỉnh bước học, khám phá và kích thước mạng mà vẫn biết thay đổi nào có tác dụng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Vì hệ thống vận hành liên tục, phần thưởng trung bình có thể phản ánh mục tiêu dài hạn tốt hơn. Expected Sarsa cập nhật theo kỳ vọng của chính sách tưới đang dùng; Q-learning dùng cực đại giá trị tại trạng thái kế tiếp để hướng tới chính sách tham lam. Có thể bắt đầu với một tác nhân giá trị và mạng nhỏ nhận độ ẩm cùng dự báo đã chuẩn hóa. Actor-critic đáng cân nhắc nếu lượng nước chuyển thành hành động liên tục. Nhận diện hệ thống gồm kiểm tra độ trễ cảm biến và tưới, đo phản ứng độ ẩm với các mức nước trong thử nghiệm an toàn, và xác định giới hạn đất/cây trồng. Khám phá nên diễn ra trong mô phỏng hoặc giới hạn an toàn. Thay từng cấu hình có kiểm soát, theo dõi độ ổn định và hiệu suất trên cùng điều kiện.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Expected Sarsa với Q-learning** — Expected Sarsa lấy kỳ vọng theo chính sách hiện tại; Q-learning lấy giá trị cực đại.
- **Nhầm phần thưởng trung bình với tổng phần thưởng không chiết khấu** — trung bình đo hiệu suất trên mỗi bước dài hạn; tổng không chiết khấu có thể tăng theo độ dài episode.
- **Nhầm mạng lớn với tác nhân tốt hơn** — mạng lớn tăng năng lực biểu diễn nhưng cũng tăng nhu cầu dữ liệu và nguy cơ bất ổn.
- **Nhầm nhận diện hệ thống với học chính sách** — nhận diện tìm hiểu động lực hệ thống; học chính sách chọn hành động để tối ưu mục tiêu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một dấu hiệu cho thấy mục tiêu phần thưởng trung bình phù hợp hơn mục tiêu chiết khấu.
2. Hãy giải thích khác biệt giữa mục tiêu Expected Sarsa và mục tiêu Q-learning bằng ngôn ngữ của bạn.
3. Hãy nêu cách bước học, khám phá và kích thước mạng có thể làm thay đổi quá trình học.
4. Hãy mô tả vì sao cần nhận diện động lực và giới hạn hệ thống trước khi cho tác nhân khám phá.

## 11. Câu hỏi ôn tập

### Câu 1

Một hệ thống xử lý yêu cầu chạy liên tục, không có episode tự nhiên và quan tâm số yêu cầu xử lý trung bình mỗi bước. Mục tiêu nào phù hợp nhất?

A. Phần thưởng trung bình dài hạn  
B. Tổng phần thưởng của một episode cố định  
C. Sai số dự đoán trạng thái kế tiếp  
D. Tối đa hóa xác suất chọn ngẫu nhiên  

**Đáp án:** A. **Giải thích:** Phần thưởng trung bình biểu đạt hiệu suất trên mỗi bước trong vận hành liên tục; các lựa chọn còn lại không nêu đúng mục tiêu đó.

### Câu 2

Điểm khác nhau chính giữa mục tiêu cập nhật của Expected Sarsa và Q-learning là gì?

A. Expected Sarsa bỏ qua phần thưởng, còn Q-learning bỏ qua trạng thái  
B. Expected Sarsa lấy kỳ vọng theo chính sách hiện tại, Q-learning dùng cực đại  
C. Expected Sarsa chỉ dùng mạng, Q-learning chỉ dùng bảng  
D. Expected Sarsa luôn off-policy, Q-learning luôn on-policy  

**Đáp án:** B. **Giải thích:** Expected Sarsa đánh giá các hành động kế tiếp theo phân phối chính sách; Q-learning dùng giá trị lớn nhất ước lượng.

### Câu 3

Đâu là lý do hợp lý để cân nhắc actor-critic?

A. Muốn loại bỏ hoàn toàn việc ước lượng giá trị  
B. Hệ thống chỉ có một trạng thái và một hành động  
C. Cần chính sách tham số hóa cho hành động liên tục  
D. Muốn thay phần thưởng bằng kích thước mạng  

**Đáp án:** C. **Giải thích:** Actor có thể biểu diễn chính sách liên tục, còn critic cung cấp tín hiệu học; các lựa chọn khác không mô tả lợi ích này.

### Câu 4

Bước học quá lớn thường gây ra hậu quả nào?

A. Tự động làm dữ liệu ít nhiễu hơn  
B. Bảo đảm chính sách khám phá đầy đủ  
C. Giảm độ phức tạp của môi trường  
D. Cập nhật dao động hoặc mất ổn định  

**Đáp án:** D. **Giải thích:** Bước học lớn làm mỗi cập nhật mạnh, có thể vượt quá vùng ổn định; nó không sửa các vấn đề dữ liệu hay môi trường.

### Câu 5

Mạng nơ-ron lớn hơn luôn làm tác nhân học tốt hơn. Đúng hay sai: năng lực biểu diễn lớn hơn có thể đi kèm nhu cầu dữ liệu và chi phí cao hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mạng lớn có thể biểu diễn quan hệ phức tạp hơn nhưng không bảo đảm hiệu suất; chi phí và nguy cơ khớp nhiễu cũng tăng.

### Câu 6

Những thực hành nào hỗ trợ chọn tham số có căn cứ? (chọn nhiều)

A. Thay bước học, khám phá và kiến trúc cùng lúc trong mọi lần thử  
B. Ghi lại cấu hình và giữ điều kiện đánh giá nhất quán  
C. Dùng mạng nhỏ làm mốc rồi tăng năng lực khi có lý do  
D. Kết luận từ một lần chạy duy nhất dù kết quả nhiều nhiễu  

**Đáp án:** B, C. **Giải thích:** Ghi cấu hình và giữ điều kiện so sánh giúp quy kết thay đổi; mạng nhỏ làm mốc đơn giản hóa chẩn đoán. Đổi nhiều biến cùng lúc và kết luận từ một lần chạy gây khó diễn giải.

### Câu 7

Nêu một quy trình ngắn để chuẩn bị tác nhân RL cho hệ thống điều khiển thật.

**Đáp án:** Trước hết xác định mục tiêu, biến quan sát và giới hạn hành động. Tiếp đó nhận diện độ trễ, nhiễu và phản ứng hệ thống bằng dữ liệu cùng thử nghiệm an toàn; sau đó chọn thuật toán, cấu hình khởi đầu và đánh giá có kiểm soát trước khi triển khai.

## 12. Tóm tắt kiến thức

- Chọn mục tiêu chiết khấu hay phần thưởng trung bình theo cấu trúc episode và KPI dài hạn.
- Expected Sarsa theo chính sách hiện tại; Q-learning dùng cực đại để học mục tiêu tham lam.
- Actor-critic hữu ích khi cần tham số hóa chính sách, đặc biệt với hành động liên tục.
- Bước học, khám phá và kích thước mạng ảnh hưởng đến ổn định, hiệu suất và chi phí.
- Nhận diện hệ thống làm rõ độ trễ, nhiễu và giới hạn trước khi thử hành động.
- Thiết kế đánh giá có kiểm soát để biết cấu hình nào thực sự cải thiện kết quả.

## 13. Tài liệu tham khảo

- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Sutton và Barto: Expected Sarsa, Q-learning và average-reward methods
- System Identification: Theory for the User

## 14. Bài học tiếp theo

Tiếp tục với [Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay](./03-cai-dat-tac-nhan-expected-sarsa-voi-mang-no-ron-va.md) để chuyển lựa chọn thuật toán thành một tác nhân có luồng dữ liệu và cập nhật cụ thể.
