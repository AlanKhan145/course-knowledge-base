---
id: "rl3--22"
title: "Ôn tập: Dự án: hệ thống học tăng cường hoàn chỉnh"
description: "Hệ thống hóa quy trình thiết kế, cài đặt và đánh giá một tác nhân học tăng cường cho bài toán thực tế."
order: 5
duration: 35
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "expected-sarsa", "evaluation"]
objectives:
  - "Mô tả quy trình chuyển một bài toán thực tế thành MDP và nhận diện bẫy của hàm thưởng."
  - "So sánh Expected Sarsa, Q-learning, average reward và actor-critic theo đặc điểm bài toán."
  - "Giải thích các thành phần của tác nhân Expected Sarsa dùng mạng nơ-ron và experience replay."
  - "Đề xuất cách quét tham số, dùng nhiều seed và báo cáo độ bất định."
prerequisites:
  - "Khảo sát tham số và đánh giá tin cậy"
assessment: true
---

# Ôn tập: Dự án: hệ thống học tăng cường hoàn chỉnh

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập kết nối việc mô hình hóa MDP, chọn thuật toán, xây dựng tác nhân và đánh giá kết quả thành một quy trình dự án. Mục tiêu là giúp bạn giải thích được vì sao từng lựa chọn phù hợp với bài toán, thay vì chỉ chạy một thuật toán rồi nhìn vào một con số.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Một hệ thống học tăng cường bắt đầu từ quyết định về bài toán, không phải từ việc chọn thư viện. Ta cần xác định tác nhân quan sát gì, có thể làm gì, nhận thưởng ra sao và nhiệm vụ kết thúc khi nào. Sau đó mới chọn thuật toán, biểu diễn giá trị hoặc chính sách, cài đặt vòng tương tác và đánh giá qua nhiều lần chạy.

Module này đi từ mô hình hóa **Markov decision process (MDP, quá trình quyết định Markov)** đến lựa chọn thuật toán như Expected Sarsa, Q-learning, average reward và actor-critic. Phần cài đặt tập trung vào Expected Sarsa với mạng nơ-ron và **experience replay** (phát lại kinh nghiệm). Cuối cùng, khảo sát tham số và đánh giá tin cậy giúp phân biệt cải thiện có thể lặp lại với kết quả may mắn từ một lần chạy.

Các ví dụ xuyên suốt gồm hạ cánh tàu vũ trụ như MoonShot hoặc lunar lander và bài toán sức khỏe di động. Chúng nhắc ta rằng trạng thái, hành động và phần thưởng phải phản ánh mục tiêu thực tế. Một tác nhân có thể tối ưu đúng hàm thưởng nhưng vẫn tạo hành vi không mong muốn nếu hàm thưởng bỏ sót ràng buộc quan trọng.

## 2. Mục tiêu học tập

- [ ] Liệt kê trạng thái, hành động, phần thưởng và điều kiện kết thúc phù hợp cho một bài toán.
- [ ] So sánh thuật toán theo tính chất episodic hay liên tục và loại chính sách cần học.
- [ ] Trình bày luồng cập nhật Expected Sarsa khi dùng mạng nơ-ron, bộ đệm kinh nghiệm và Adam.
- [ ] Đề xuất cách quét tham số, dùng nhiều seed và báo cáo độ bất định.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Biến bài toán thực tế thành MDP](./01-bien-bai-toan-thuc-te-thanh-mdp.md) để rà soát cách định nghĩa môi trường và hàm thưởng, cùng [Chọn thuật toán và tham số hiệu năng chính](./02-chon-thuat-toan-va-tham-so-hieu-nang-chinh.md) để nhớ tiêu chí chọn thuật toán. Phần cài đặt được trình bày trong [Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay](./03-cai-dat-tac-nhan-expected-sarsa-voi-mang-no-ron-va.md). Bài liền trước là [Khảo sát tham số và đánh giá tin cậy](./04-khao-sat-tham-so-va-danh-gia-tin-cay.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Bài toán thực tế"] --> B["MDP"]
B --> C["Chọn thuật toán"]
C --> D["Kiến trúc tác nhân"]
D --> E["Vòng tương tác và cập nhật"]
E --> F["Quét tham số"]
F --> G["Nhiều seed và khoảng tin cậy"]
G --> H["Báo cáo và quyết định"]
```

MDP làm rõ điều gì được quan sát và điều gì được tối ưu. Tính chất của nhiệm vụ định hướng lựa chọn thuật toán, còn ngân sách tính toán và độ phức tạp trạng thái ảnh hưởng đến kiến trúc tác nhân. Trong khi học, dữ liệu tương tác đi vào bộ đệm và được lấy mẫu để cập nhật mô hình. Đánh giá cần tách khỏi quá trình chọn tham số để tránh báo cáo quá lạc quan.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **MDP** (quá trình quyết định Markov) | Mô hình gồm trạng thái, hành động, quy luật chuyển trạng thái và phần thưởng. | Tàu đổ bộ quan sát vị trí và vận tốc rồi điều khiển lực đẩy. |
| **State** (trạng thái) | Thông tin tác nhân dùng để chọn hành động và mô tả tình huống hiện tại. | Vị trí, vận tốc và trạng thái chân đáp. |
| **Action** (hành động) | Lựa chọn điều khiển tác nhân gửi cho môi trường. | Bật động cơ trái, phải hoặc động cơ chính. |
| **Reward** (phần thưởng) | Tín hiệu vô hướng đánh giá hệ quả tức thời theo mục tiêu thiết kế. | Thưởng hạ cánh an toàn, phạt va chạm. |
| **Episodic task** (nhiệm vụ theo tập) | Nhiệm vụ có điểm kết thúc xác định; lợi ích thường xét theo tập. | Một lượt hạ cánh kết thúc khi đáp hoặc gặp sự cố. |
| **Continuing task** (nhiệm vụ liên tục) | Nhiệm vụ không có điểm kết thúc tự nhiên; có thể tối ưu phần thưởng trung bình. | Hỗ trợ sức khỏe di động qua thời gian. |
| **Expected Sarsa** | Phương pháp TD on-policy dùng kỳ vọng giá trị hành động theo chính sách hiện tại làm mục tiêu. | $R_{t+1}+\gamma\sum_a\pi(a\mid S_{t+1})Q(S_{t+1},a)$. |
| **Q-learning** | Phương pháp TD off-policy dùng giá trị lớn nhất ở trạng thái kế tiếp trong mục tiêu. | Mục tiêu có $\max_a Q(S_{t+1},a)$. |
| **Average reward** (phần thưởng trung bình) | Tiêu chí cho nhiệm vụ liên tục, xét phần thưởng trung bình dài hạn. | Đánh giá hành vi duy trì theo thời gian. |
| **Actor-critic** | Actor biểu diễn chính sách, critic ước lượng giá trị để hỗ trợ cập nhật actor. | Critic cung cấp tín hiệu đánh giá cho actor. |
| **Softmax policy** (chính sách softmax) | Chuyển điểm số hành động thành xác suất chọn bằng hàm softmax. | Điểm cao thường có xác suất lớn hơn. |
| **Function approximation** (xấp xỉ hàm) | Mô hình có tham số biểu diễn giá trị hoặc chính sách trên nhiều trạng thái. | Mạng nơ-ron ánh xạ đặc trưng $x(s)$ sang giá trị hành động. |
| **Experience replay** (phát lại kinh nghiệm) | Lưu chuyển tiếp đã quan sát rồi lấy mẫu lại để cập nhật. | Lưu $(s,a,r,s',done)$ trong bộ đệm. |
| **Adam** | Bộ tối ưu thích nghi cập nhật tham số mạng từ gradient và thống kê gradient tích lũy. | Cập nhật trọng số $w$ của mạng giá trị. |
| **Dyna planning** (lập kế hoạch kiểu Dyna) | Thực hiện thêm cập nhật từ kinh nghiệm hoặc mô hình sau tương tác thật. | Lấy mẫu bộ đệm để cập nhật bổ sung. |
| **Step size** (bước học) | Tham số điều khiển độ lớn cập nhật mỗi lần học. | Bước quá lớn có thể làm học thiếu ổn định. |
| **Exploration** (khám phá) | Thử hành động để thu thập thông tin, kể cả khi hành động chưa được đánh giá cao. | Chính sách softmax vẫn lấy mẫu nhiều hành động. |
| **Seed** (hạt giống ngẫu nhiên) | Giá trị khởi tạo chuỗi giả ngẫu nhiên để có thể tái lập một lần chạy. | Nhiều seed cho thấy độ nhạy với ngẫu nhiên. |
| **Confidence interval** (khoảng tin cậy) | Khoảng biểu diễn độ bất định của ước lượng thống kê theo phương pháp đã chọn. | Dải bất định quanh đường trung bình qua các seed. |
| **System identification** (nhận diện hệ thống) | Tìm hiểu động lực hoặc quy luật chuyển tiếp của môi trường để hỗ trợ mô hình hóa và điều khiển. | Quan sát phản ứng khi thay đổi lực điều khiển. |

## 6. Ví dụ minh họa

**Câu 2** kiểm tra phân biệt Expected Sarsa với Q-learning. Hãy nhìn vào cách tính mục tiêu ở trạng thái kế tiếp: Expected Sarsa lấy trung bình theo xác suất của chính sách hiện tại, còn Q-learning lấy giá trị lớn nhất. Phương án nói Expected Sarsa luôn chọn hành động tốt nhất giống Q-learning là sai vì nó bỏ qua các hành động khác vẫn có xác suất trong chính sách. Expected Sarsa là on-policy; phép lấy kỳ vọng không biến nó thành off-policy.

**Câu 8** đòi hỏi đọc đúng cấu trúc mục tiêu. Với chính sách softmax, thành phần $\sum_a\pi(a\mid s')Q(s',a)$ tính giá trị có trọng số xác suất. Phương án dùng $\max_a Q(s',a)$ mô tả mục tiêu Q-learning; tổng không trọng số không phải kỳ vọng theo chính sách. Phần thưởng tức thời vẫn được cộng vào, còn $\gamma$ điều chỉnh đóng góp tương lai.

**Câu 11** phân biệt kết quả đẹp với bằng chứng đáng tin. Một seed có thể tình cờ khởi tạo thuận lợi hoặc gặp chuỗi trải nghiệm tốt. Chỉ giữ seed tốt nhất sau khi quét tham số làm kết quả có vẻ mạnh hơn thực tế. Cần chạy nhiều seed, báo cáo trung bình và khoảng bất định, đồng thời nêu cách chọn cấu hình và đánh giá.

## 7. Những lỗi thường gặp

- **Expected Sarsa và Q-learning:** Expected Sarsa lấy kỳ vọng theo chính sách đang theo; Q-learning dùng cực đại hành động.
- **Episodic và continuing:** nhiệm vụ theo tập có điểm kết thúc tự nhiên; nhiệm vụ liên tục thường cần cách đánh giá như average reward.
- **Trạng thái và đặc trưng:** trạng thái mô tả tình huống môi trường; đặc trưng $x(s)$ mã hóa trạng thái để đưa vào mô hình.
- **Khám phá và khai thác:** khám phá thu thập thông tin; khai thác chọn hành động đang được đánh giá cao.
- **Phần thưởng và mục tiêu thực:** phần thưởng chỉ là đại diện thiết kế. Tác nhân có thể tối ưu chỉ số đo được mà bỏ qua mục tiêu lớn hơn.
- **Đường trung bình và một lần chạy:** một đường đơn lẻ không thể hiện độ nhạy với seed; khoảng tin cậy cũng không thay thế mô tả giao thức.
- **Bước học và kích thước mạng:** bước học chi phối độ lớn cập nhật; kích thước mạng chi phối năng lực biểu diễn và chi phí. Tăng mạng không sửa được dữ liệu hoặc hàm thưởng sai.

## 8. Câu hỏi ôn tập

### Câu 1

Trong MDP cho một lượt hạ cánh tàu vũ trụ, lựa chọn nào là thành phần cốt lõi?

A. Trạng thái, hành động, phần thưởng và quy luật chuyển trạng thái  
B. Chỉ mạng nơ-ron và thuật toán tối ưu  
C. Chỉ điểm số cuối cùng của một lần chạy  
D. Tên thư viện và phần cứng huấn luyện  

**Đáp án:** A. **Giải thích:** MDP mô tả trạng thái, hành động, chuyển tiếp và phần thưởng; các lựa chọn khác thuộc cài đặt hoặc báo cáo.

### Câu 2

Khác biệt chính giữa mục tiêu Expected Sarsa và Q-learning là gì?

A. Expected Sarsa bỏ phần thưởng, còn Q-learning bỏ trạng thái kế tiếp  
B. Expected Sarsa lấy kỳ vọng theo chính sách hiện tại, còn Q-learning dùng cực đại giá trị hành động  
C. Expected Sarsa chỉ dùng trạng thái rời rạc, còn Q-learning chỉ dùng mạng nơ-ron  
D. Hai phương pháp có cùng mục tiêu, chỉ khác tên  

**Đáp án:** B. **Giải thích:** Expected Sarsa tính tổng có trọng số theo chính sách; Q-learning dùng phép cực đại. Cả hai có thể kết hợp với biểu diễn trạng thái phù hợp.

### Câu 3

Đúng hay sai: Nhiệm vụ liên tục không có điểm kết thúc tự nhiên có thể được đánh giá bằng phần thưởng trung bình dài hạn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Average reward phù hợp với nhiều bài toán continuing; nhiệm vụ episodic thường đánh giá theo kết quả mỗi tập.

### Câu 4

Giả sử nhóm xây dựng ứng dụng sức khỏe di động chỉ thưởng tác nhân khi người dùng mở ứng dụng thường xuyên. Rủi ro nào đáng quan tâm nhất?

A. Mạng chắc chắn không thể học vì phần thưởng không âm  
B. Tác nhân có thể tối ưu tần suất mở ứng dụng dù điều đó không phản ánh đầy đủ sức khỏe  
C. MDP không thể có hành động liên quan đến người dùng  
D. Experience replay sẽ tự động sửa mục tiêu sai  

**Đáp án:** B. **Giải thích:** Tác nhân tối ưu tín hiệu được cung cấp. Bộ đệm hay kiến trúc không tự sửa sai lệch trong mục tiêu.

### Câu 5

Khi nào actor-critic thường là lựa chọn tự nhiên?

A. Khi actor biểu diễn chính sách và critic cung cấp ước lượng giá trị hỗ trợ cập nhật  
B. Khi không cần chính sách và không cần tín hiệu đánh giá  
C. Chỉ khi trạng thái có đúng một chiều  
D. Khi muốn thay môi trường bằng Adam  

**Đáp án:** A. **Giải thích:** Actor biểu diễn chính sách, critic ước lượng giá trị hoặc tín hiệu liên quan. Adam chỉ là bộ tối ưu.

### Câu 6

Trong mạng giá trị $Q(s,a;w)$, ký hiệu $w$ thường chỉ điều gì?

A. Seed đánh giá  
B. Trạng thái kế tiếp  
C. Trọng số của hàm xấp xỉ  
D. Phần thưởng trung bình $r(\pi)$  

**Đáp án:** C. **Giải thích:** $w$ là tham số hoặc trọng số của hàm giá trị. Seed điều khiển ngẫu nhiên; $r(\pi)$ biểu diễn phần thưởng trung bình của chính sách.

### Câu 7

Experience replay chủ yếu làm gì?

A. Lưu kinh nghiệm và lấy mẫu lại để cập nhật mô hình  
B. Thay mọi hành động bằng hành động ngẫu nhiên  
C. Bảo đảm mỗi seed có cùng kết quả  
D. Xóa chuyển tiếp có phần thưởng thấp  

**Đáp án:** A. **Giải thích:** Bộ đệm lưu chuyển tiếp để tái sử dụng trong cập nhật, không bảo đảm kết quả giống nhau hay loại kinh nghiệm chỉ vì phần thưởng thấp.

### Câu 8

Với chính sách $\pi(a\mid s')$, biểu thức nào là phần giá trị kế tiếp trong mục tiêu Expected Sarsa?

A. $\max_a Q(s',a)$  
B. $Q(s,a)$ cho mọi trạng thái  
C. $\sum_a\pi(a\mid s')Q(s',a)$  
D. $\sum_a Q(s',a)$ không dùng xác suất chính sách  

**Đáp án:** C. **Giải thích:** Expected Sarsa lấy kỳ vọng theo xác suất hành động. Phép cực đại thuộc mục tiêu Q-learning; tổng không trọng số không phải kỳ vọng theo chính sách.

### Câu 9

Trong chính sách softmax, điểm số hành động được chuyển thành dạng nào?

A. Một trạng thái mới duy nhất  
B. Xác suất chọn hành động  
C. Bước học cố định  
D. Khoảng tin cậy của phần thưởng  

**Đáp án:** B. **Giải thích:** Softmax chuẩn hóa điểm số thành phân phối xác suất, không tạo trạng thái hay khoảng tin cậy.

### Câu 10

Thực hiện thêm cập nhật từ kinh nghiệm đã lưu sau tương tác gần nhất với thành phần nào?

A. Dyna planning  
B. Điều kiện kết thúc tập  
C. Nhận diện seed  
D. Mã hóa nhãn hành động  

**Đáp án:** A. **Giải thích:** Lập kế hoạch kiểu Dyna bổ sung cập nhật ngoài bước tương tác trực tiếp, thường từ kinh nghiệm hoặc mô hình.

### Câu 11

Vì sao cần nhiều seed khi đánh giá tác nhân?

A. Để chọn lần chạy tốt nhất làm đại diện duy nhất  
B. Để giảm phụ thuộc kết luận vào một chuỗi ngẫu nhiên tình cờ  
C. Để bảo đảm mọi thuật toán cho cùng kết quả  
D. Để không cần báo cáo cách đánh giá  

**Đáp án:** B. **Giải thích:** Nhiều seed cho thấy biến thiên do ngẫu nhiên và giúp ước lượng xu hướng cùng độ bất định. Chọn seed đẹp gây thiên lệch.

### Câu 12

Đường trung bình kèm khoảng tin cậy giúp người đọc hiểu điều gì?

A. Phần cứng chắc chắn tối ưu  
B. Mạng đã học đúng mục tiêu thực tế  
C. Xu hướng trung tâm và mức độ bất định giữa các lần chạy  
D. Một lần chạy duy nhất sẽ tái lập chính xác  

**Đáp án:** C. **Giải thích:** Đường trung bình tóm tắt xu hướng, dải bất định biểu diễn biến thiên theo phương pháp tính đã chọn. Chúng không chứng minh mục tiêu đúng.

### Câu 13

Khi quét bước học và kích thước mạng, cách báo cáo nào hữu ích nhất?

A. Chỉ nêu cấu hình tốt nhất và bỏ qua cách tìm ra nó  
B. Nêu tham số khảo sát, cách đánh giá và kết quả qua nhiều seed  
C. Chỉ báo cáo seed có đường cong đẹp nhất  
D. Thay đổi nhiều yếu tố mà không ghi cấu hình  

**Đáp án:** B. **Giải thích:** Cách này cho phép hiểu phép so sánh và độ tin cậy. Chỉ nêu kết quả tốt nhất che khuất thiên lệch và khả năng lặp lại.

### Câu 14

Đúng hay sai: Tăng kích thước mạng luôn làm tác nhân học tốt hơn, bất kể chất lượng phần thưởng và dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mạng lớn tăng khả năng biểu diễn nhưng cũng tăng chi phí và không khắc phục phần thưởng sai, dữ liệu kém hay tối ưu không ổn định.

### Câu 15

Nêu hai việc cần làm trước khi kết luận một tác nhân giải quyết tốt bài toán thực tế.

**Đáp án:** Xác minh trạng thái, hành động và phần thưởng phản ánh mục tiêu cùng ràng buộc thực tế; sau đó đánh giá qua nhiều seed, báo cáo biến thiên và không chỉ chọn một lần chạy thuận lợi.

## 9. Tóm tắt kiến thức

- Bắt đầu dự án bằng cách định nghĩa trạng thái, hành động, phần thưởng và điều kiện kết thúc.
- Kiểm tra bẫy hàm thưởng: tác nhân tối ưu tín hiệu đã thiết kế, kể cả khi tín hiệu chưa đại diện đầy đủ mục tiêu.
- Chọn Expected Sarsa, Q-learning, average reward hoặc actor-critic theo cấu trúc nhiệm vụ và chính sách cần học.
- Mạng nơ-ron, softmax, experience replay, Adam và số lượt Dyna có vai trò khác nhau trong tác nhân.
- Bước học, mức khám phá và kích thước mạng cần được khảo sát có hệ thống.
- Dùng nhiều seed, đường trung bình và khoảng tin cậy để thể hiện xu hướng lẫn độ bất định.
- Báo cáo cách chọn cấu hình và đánh giá; không lấy một seed đẹp làm bằng chứng duy nhất.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là học tăng cường sâu, tập trung vào DQN và PPO, rồi vận dụng quy trình mô hình hóa, cài đặt và đánh giá vào một bài toán thực tế có ràng buộc rõ ràng.
