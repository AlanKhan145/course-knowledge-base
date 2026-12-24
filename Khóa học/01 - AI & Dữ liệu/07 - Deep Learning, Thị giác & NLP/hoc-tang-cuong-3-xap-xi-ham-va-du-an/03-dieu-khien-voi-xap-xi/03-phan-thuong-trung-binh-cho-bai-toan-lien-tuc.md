---
id: "rl3--11"
title: "Phần thưởng trung bình cho bài toán liên tục"
description: "Giải thích mục tiêu phần thưởng trung bình, giá trị hành động vi sai và cách dùng Differential Semi-Gradient Sarsa trong môi trường liên tục."
order: 3
duration: 28
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "average-reward", "sarsa"]
objectives:
  - "Giải thích vì sao mục tiêu phần thưởng trung bình phù hợp với nhiệm vụ liên tục."
  - "So sánh mục tiêu chiết khấu và mục tiêu phần thưởng trung bình qua ví dụ vòng trạng thái."
  - "Vận dụng công thức giá trị hành động vi sai và nêu vai trò của mức thưởng trung bình."
  - "Mô tả các bước của Differential Semi-Gradient Sarsa và phân biệt thưởng ngoài với thưởng nội tại."
prerequisites:
  - "Khám phá khi dùng xấp xỉ hàm"
assessment: true
---

# Phần thưởng trung bình cho bài toán liên tục

> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách tối ưu phần thưởng dài hạn trong môi trường tương tác liên tục mà không cần chọn hệ số chiết khấu sát 1. Ta dùng phần thưởng trung bình và giá trị vi sai để đánh giá lợi ích của phần thưởng so với mức nền dài hạn.

## 1. Tổng quan

Trong các nhiệm vụ như điều khiển nhiệt độ hoặc vận hành dây chuyền, tác nhân có thể tương tác liên tục thay vì kết thúc sau một số bước cố định. Mục tiêu khi ấy thường là tối đa hóa tốc độ tích lũy phần thưởng theo thời gian. Chiết khấu giúp cân bằng phần thưởng gần và xa, nhưng lựa chọn hệ số chiết khấu có thể khó và hệ số gần 1 làm việc học kém ổn định hơn. Bài này nối điều khiển với xấp xỉ hàm ở phần trước với cách nhìn dài hạn, rồi dẫn tới bài ôn tập và các chủ đề chính sách ở phần sau.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao mục tiêu phần thưởng trung bình phù hợp với nhiệm vụ liên tục.
- [ ] So sánh mục tiêu chiết khấu và mục tiêu phần thưởng trung bình qua ví dụ vòng trạng thái.
- [ ] Vận dụng công thức giá trị hành động vi sai và nêu vai trò của mức thưởng trung bình.
- [ ] Mô tả các bước của Differential Semi-Gradient Sarsa và phân biệt thưởng ngoài với thưởng nội tại.

## 3. Kiến thức cần chuẩn bị

Đọc [Khám phá khi dùng xấp xỉ hàm](./02-kham-pha-khi-dung-xap-xi-ham.md). Cần nhớ rằng hàm giá trị hành động ước lượng lợi ích khi chọn hành động trong trạng thái, còn chính sách quyết định hành động được lấy ra từ các giá trị đó. Trong xấp xỉ tuyến tính, chẳng hạn, $q(s,a,mathbf{w})=mathbf{w}^{\top}mathbf{x}(s,a)$; trọng số $mathbf{w}$ được cập nhật dần từ sai số dự đoán.

## 4. Thử đoán trước

1. Nếu hai chính sách đều nhận phần thưởng dương nhưng một chính sách phải đợi lâu hơn, đại lượng nào cho phép so sánh tốc độ nhận thưởng?
2. Vì sao đặt hệ số chiết khấu bằng 1 có thể không phù hợp với nhiệm vụ kéo dài vô hạn?
3. Trong cập nhật Sarsa, nếu phần thưởng quan sát được thấp hơn mức trung bình dài hạn, dấu của sai số có xu hướng ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần một mục tiêu cho nhiệm vụ liên tục

Mục tiêu học tăng cường thường là tối ưu hiệu suất dài hạn. Với nhiệm vụ hữu hạn, tổng thưởng đến lúc kết thúc có thể là đại lượng tự nhiên. Với nhiệm vụ liên tục, không có điểm kết thúc rõ ràng; tổng thưởng không chiết khấu có thể tăng vô hạn. Chiết khấu giải quyết điều đó bằng cách giảm trọng số của phần thưởng tương lai, nhưng tham số $gamma$ phải phản ánh độ dài thời hạn ta quan tâm.

**Discounting** (chiết khấu) tính tổng thưởng có trọng số, thường viết $G_t=R_{t+1}+gamma R_{t+2}+gamma^2R_{t+3}+cdots$. Khi $gamma$ nhỏ, phần thưởng gần có ảnh hưởng lớn; khi $gamma$ gần 1, tác nhân quan tâm xa hơn. Trong bài toán có chu kỳ dài, muốn nhìn xa có thể phải tăng $gamma$ dần. Nếu mỗi vòng có 100 trạng thái, ghi chú khóa học nêu rằng $gamma$ cần lớn hơn 0.99. Tuy nhiên, $gamma=1$ trong nhiệm vụ liên tục có thể làm tổng thưởng vô hạn.

### 5.2. Phần thưởng trung bình

**Average reward** (phần thưởng trung bình) đo tốc độ nhận thưởng thay vì tổng thưởng đến một kết thúc không tồn tại. Với chính sách $pi$, mức trung bình dài hạn là:

$$r(pi)=lim_{h	oinfty}\frac{1}{h}sum_{t=1}^{h}mathbb{E}_{pi}[R_t].$$

Có thể hiểu $R_t$ là phần thưởng nhận ở bước tương ứng khi tác nhân tuân theo $pi$. Mục tiêu là tối đa hóa $r(pi)$, tức trung bình phần thưởng mỗi bước. Trong hệ thống ergodic có phân phối trạng thái ổn định $mu_pi$, cách viết tương đương là $r(pi)=sum_smu_pi(s)sum_api(amid s)sum_{s',r}p(s',rmid s,a)r$. Biểu thức này cộng đóng góp trung bình của từng trạng thái, hành động và kết quả chuyển tiếp.

| Khía cạnh | Mục tiêu chiết khấu | Mục tiêu phần thưởng trung bình |
|---|---|---|
| Đại lượng tối ưu | Tổng thưởng có trọng số theo thời gian | Thưởng trung bình trên mỗi bước |
| Vai trò thời gian | Phần thưởng xa bị giảm bởi $gamma$ | So sánh tốc độ thưởng dài hạn |
| Điểm cần chú ý | Chọn $gamma$ phù hợp | Ước lượng mức trung bình ổn định |

### 5.3. Ví dụ hai vòng và cách diễn giải

Xét trạng thái $S$ có một lựa chọn: đi vòng trái hoặc vòng phải. Các trạng thái còn lại chỉ có một hành động. Mọi phần thưởng đều bằng 0, trừ một vị trí trên vòng trái nhận $+1$ ngay sau $S$, và một vị trí trên vòng phải nhận $+2$ ngay trước khi quay lại $S$.

Theo các giá trị xấp xỉ được nêu trong tài liệu khóa học, với $gamma=0.5$, giá trị tại $S$ của chính sách trái khoảng 1, còn chính sách phải khoảng 0.1. Với $gamma=0.9$, các giá trị lần lượt khoảng 2.4 và 3.2. Những con số này minh họa rằng thứ tự ưu tiên của chiết khấu phụ thuộc vào $gamma$: phần thưởng gần được đánh giá khác phần thưởng xa.

Xét theo trung bình, mỗi vòng có 5 bước trong mô tả này. Vòng trái đem lại $1/5=0.2$ phần thưởng mỗi bước; vòng phải đem lại $2/5=0.4$. Đây là phép tính tay từ phần thưởng và độ dài vòng, không phải kết quả đo thực nghiệm. Chính sách phải có tốc độ thưởng cao hơn dù phần thưởng xuất hiện muộn hơn trong vòng.

### 5.4. Giá trị hành động vi sai

**Differential return** (tổng lợi ích vi sai) đo phần thưởng sau khi trừ mức trung bình dài hạn ở mỗi bước. Nếu mức trung bình của chính sách là $r(pi)$, ta xét:

$$G_t=R_{t+1}-r(pi)+R_{t+2}-r(pi)+R_{t+3}-r(pi)+cdots.$$

**Differential action-value** (giá trị hành động vi sai) là kỳ vọng của tổng lợi ích này khi bắt đầu ở $s$, chọn $a$, rồi tiếp tục theo $pi$:

$$q_pi(s,a)=mathbb{E}_pi[G_tmid S_t=s,A_t=a].$$

Phương trình Bellman tương ứng là:

$$q_pi(s,a)=sum_{s',r}p(s',rmid s,a)left[r-r(pi)+sum_{a'}pi(a'mid s')q_pi(s',a')\right].$$

Trừ $r(pi)$ giúp đánh giá một bước tốt hay kém hơn nhịp thưởng thông thường. Giá trị hành động ở đây chỉ xác định tới một hằng số cộng chung; điều quan trọng là chênh lệch giữa các lựa chọn.

### 5.5. Differential Semi-Gradient Sarsa

**Differential Semi-Gradient Sarsa** (Sarsa bán-gradient vi sai) là phương pháp cập nhật giá trị hành động xấp xỉ trong bài toán liên tục. Với xấp xỉ khả vi $q(s,a,mathbf{w})$, tác nhân thực hiện $A_t$, nhận $R_{t+1}$ và quan sát $S_{t+1}$; sau đó chọn $A_{t+1}$ theo chính sách, chẳng hạn $epsilon$-greedy dựa trên $q$.

Sai số vi sai một bước là:

$$delta_t=R_{t+1}-\bar r_t+q(S_{t+1},A_{t+1},mathbf{w})-q(S_t,A_t,mathbf{w}).$$

Trọng số được cập nhật theo $ mathbf{w}leftarrowmathbf{w}+alphadelta_t
abla_{mathbf{w}}q(S_t,A_t,mathbf{w})$. Mức thưởng trung bình cũng được ước lượng, ví dụ $\bar r_{t+1}=\bar r_t+\betadelta_t$, với $alpha,\beta>0$. Bản ghi thuật toán ngắn ở tài liệu khóa học thiếu số hạng trừ mức thưởng trung bình và cập nhật $\bar r$; hai thành phần này cần có trong dạng vi sai chuẩn.

### 5.6. Ai quyết định phần thưởng?

Trong học tăng cường thường giả định hàm thưởng được cung cấp sẵn, rồi tác nhân tối ưu hóa nó. Nhưng cần hỏi ai hoặc quá trình nào quyết định con số thưởng. **Extrinsic reward** (thưởng ngoài) do người thiết kế quy định, thường thưa hoặc bị trì hoãn tới khi hoàn thành mục tiêu. **Intrinsic reward** (thưởng nội tại) là tín hiệu được thiết kế bên trong tác nhân để khuyến khích việc học và khám phá ngay cả khi thưởng ngoài ít.

Hàm thưởng có hai vai trò: thể hiện sở thích của nhà thiết kế và cung cấp tín hiệu để thuật toán điều chỉnh tham số. Gộp cả hai vai trò vào một hàm có thể đơn giản, nhưng sẽ khó xác định nên đổi sở thích hay đổi cách tối ưu khi hành vi chưa phù hợp. Một khung tách vai trò hình dung cơ thể (organism) tương tác và hành động trong môi trường, còn bộ phê bình (critic) thiết kế tín hiệu nội tại để hướng dẫn cơ thể. Trong tự nhiên, tiến hóa có thể tạo ra tín hiệu như cảm giác hài lòng khi ăn uống; trong hệ nhân tạo, nhà thiết kế lập trình tín hiệu theo nhiệm vụ.

Các hướng thiết kế liên quan gồm **Inverse Reinforcement Learning** (học ngược học tăng cường), suy ra hàm thưởng từ hành vi chuyên gia; **Reward Shaping** (định hình phần thưởng), thêm tín hiệu trung gian để thúc đẩy học; **Preference Elicitation** (khai thác sở thích), hỏi ý kiến con người để tinh chỉnh hành vi; và **Mechanism Design** (thiết kế cơ chế), dùng nguyên tắc kinh tế học để tạo động lực phù hợp.

**Optimal Reward Framework** (khung tối ưu hàm thưởng) tách thành vòng ngoài tìm hàm thưởng tốt và vòng trong tối ưu hành vi tác nhân theo hàm thưởng đó. **Policy Gradient for Reward Design, PGRD** (policy gradient cho thiết kế phần thưởng) dùng policy gradient để tìm tham số của phần thưởng nội tại. Tài liệu khóa học ghi nhận thử nghiệm trên 25 trò chơi Atari cải thiện hiệu suất trong hầu hết trò chơi nhờ tối ưu động lực nội tại. **Meta-gradient** (meta-gradient) cho phép tác nhân tự điều chỉnh phần thưởng nội tại trong lúc học; các thử nghiệm được ghi nhận cho thấy hiệu suất tăng so với chỉ dùng phần thưởng ngoài.

## 6. Giải thích chi tiết

Với phần thưởng trung bình, ta không cần liên tục tăng $gamma$ để kéo dài chân trời quan tâm. Cách nhìn này hợp với các hệ thống không có trạng thái kết thúc tự nhiên, nơi hiệu suất được đo như năng suất trên mỗi bước hoặc mỗi đơn vị thời gian. Dù vậy, nó không phải lựa chọn mặc định cho mọi bài toán: nếu nhiệm vụ có điểm kết thúc và mục tiêu rõ ràng là tổng thưởng tới lúc kết thúc, mục tiêu episodic vẫn có thể thích hợp hơn.

> [!TIP] Đọc mức nền
> Hãy xem $r(pi)$ như nhịp thưởng thường lệ. Phần thưởng $R_{t+1}$ lớn hơn mức nền tạo đóng góp dương; thấp hơn mức nền tạo đóng góp âm.

> [!WARNING] Mức trung bình sai
> Nếu $\bar r_t$ chưa ổn định hoặc dữ liệu không đại diện cho chính sách hiện tại, sai số vi sai có thể lệch. Khi chính sách thay đổi, phân phối trạng thái và nhịp thưởng cũng đổi; cần cập nhật đủ thận trọng.

> [!NOTE] Thiết kế mục tiêu
> Tối ưu hóa một hàm thưởng không bảo đảm hành vi mong muốn nếu hàm thưởng mã hóa sai sở thích. Thưởng nội tại có thể hỗ trợ khám phá, nhưng cần theo dõi xem nó có còn hướng tác nhân tới mục tiêu ngoài hay không.

Trong cập nhật bán-gradient, ta lấy gradient theo giá trị hiện tại $q(S_t,A_t,mathbf{w})$, còn mục tiêu chứa giá trị trạng thái-hành động kế tiếp được xem như mục tiêu cố định ở bước đó. Vì vậy tên gọi nhấn mạnh đây không phải gradient đầy đủ của toàn bộ sai số qua cả hai vế.

## 7. Ví dụ minh họa

Giả sử một robot kiểm tra đường ống có hai tuyến lặp lại, mỗi tuyến mất 5 bước rồi quay về điểm chọn tuyến. Tuyến trái nhận một điểm thưởng ở một bước; tuyến phải nhận hai điểm ở bước cuối. Các bước khác nhận 0.

1. Tính trung bình tuyến trái: tổng thưởng mỗi vòng là 1, chia 5 bước được 0.2 mỗi bước.
2. Tính trung bình tuyến phải: tổng thưởng mỗi vòng là 2, chia 5 được 0.4 mỗi bước.
3. So sánh: nếu mục tiêu là tốc độ thưởng dài hạn, chọn tuyến phải.
4. Diễn giải vi sai: với mức nền tạm lấy là 0.3, bước có thưởng 2 đóng góp $2-0.3=1.7$; bước không thưởng đóng góp $0-0.3=-0.3$. Trên cả vòng, tổng vi sai là $2-5(0.3)=0.5$, dương, phù hợp với việc tuyến này vượt mức nền.

Phép tính tay cho thấy mức nền biến bài toán thành so sánh hiệu suất tương đối, chứ không chỉ cộng thưởng thô. Trong học thực tế, $\bar r_t$ được ước lượng từ tương tác thay vì biết trước.

## 8. Thực hành

Một tác nhân làm việc liên tục. Chính sách hiện tại nhận các phần thưởng theo chu kỳ 4 bước: $0, 0, 3, 1$. Hãy tính phần thưởng trung bình mỗi bước, rồi tính tổng vi sai của một chu kỳ nếu mức nền là 0.75. Giải thích dấu của kết quả.

- [ ] Cộng phần thưởng trong chu kỳ.
- [ ] Chia tổng cho số bước.
- [ ] Trừ mức nền ở từng bước rồi cộng các đóng góp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tổng thưởng chu kỳ là $0+0+3+1=4$, nên trung bình là $4/4=1$ mỗi bước. Tổng vi sai là $4-4(0.75)=1$, dương. Chu kỳ này tốt hơn mức nền đã chọn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần thưởng trung bình với tổng thưởng** — trung bình chia tổng thưởng cho số bước; tổng thưởng không chiết khấu có thể tăng không giới hạn trong nhiệm vụ liên tục.
- **Nhầm trừ mức nền một lần với trừ ở mỗi bước** — tổng vi sai trừ $r(pi)$ tại từng bước, không chỉ ở phần thưởng đầu tiên.
- **Nhầm giá trị vi sai với điểm thưởng tuyệt đối** — giá trị vi sai đo lợi ích so với nhịp thưởng chính sách, nên có thể âm dù phần thưởng thực nhận không âm.
- **Nhầm thưởng nội tại với mục tiêu cuối cùng** — thưởng nội tại là tín hiệu điều khiển việc học; nó không tự động đại diện đúng sở thích của nhà thiết kế.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bằng lời vì sao nhiệm vụ liên tục cần một mục tiêu khác tổng thưởng không chiết khấu.
2. Hãy mô tả vai trò của $r(pi)$ trong sai số TD vi sai.
3. Hãy nêu cách Sarsa chọn hành động kế tiếp và cập nhật xấp xỉ giá trị hành động.
4. Hãy cho một ví dụ về khác biệt giữa thưởng ngoài và thưởng nội tại.

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu phần thưởng trung bình đo đại lượng nào trong một nhiệm vụ liên tục?

A. Tốc độ phần thưởng trung bình trên mỗi bước dài hạn  
B. Tổng thưởng tuyệt đối trước khi tác nhân bị dừng  
C. Phần thưởng lớn nhất có thể nhận trong một trạng thái  
D. Mức giảm phương sai của mọi phần thưởng tương lai  

**Đáp án:** A. **Giải thích:** Phần thưởng trung bình là tốc độ thưởng dài hạn; các lựa chọn khác mô tả đại lượng khác.

### Câu 2

Với vòng trái có thưởng $+1$ mỗi 5 bước và vòng phải có thưởng $+2$ mỗi 5 bước, chính sách nào có phần thưởng trung bình cao hơn?

A. Vòng trái, vì phần thưởng xuất hiện sớm hơn  
B. Hai vòng bằng nhau, vì đều chỉ có một vị trí nhận thưởng  
C. Vòng phải, với trung bình 0.4 mỗi bước  
D. Không thể so sánh nếu chưa đặt $gamma$  

**Đáp án:** C. **Giải thích:** Vòng trái đạt 0.2 mỗi bước, vòng phải đạt 0.4 mỗi bước; đây là so sánh trung bình, không cần $gamma$.

### Câu 3

Trong Sarsa bán-gradient vi sai, thành phần nào cần có trong sai số một bước?

A. Chỉ phần thưởng quan sát được  
B. Phần thưởng trừ mức trung bình, cộng giá trị kế tiếp, trừ giá trị hiện tại  
C. Tổng thưởng của toàn bộ quá khứ  
D. Gradient của chính sách theo tham số $\theta$ thay cho giá trị hiện tại  

**Đáp án:** B. **Giải thích:** Sai số vi sai so sánh thưởng đã trừ mức nền và giá trị kế tiếp với giá trị hiện tại.

### Câu 4

Đúng hay sai: Trong nhiệm vụ liên tục, đặt $gamma=1$ luôn an toàn vì tác nhân quan tâm toàn bộ tương lai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tổng thưởng không chiết khấu có thể vô hạn trong nhiệm vụ kéo dài vô hạn.

### Câu 5

Đâu là hai đặc điểm thường gặp của thưởng ngoài?

A. Luôn dày đặc và chỉ do tác nhân tự sinh  
B. Thưa hoặc bị trì hoãn, do nhà thiết kế xác định  
C. Chỉ xuất hiện trong trò chơi Atari và không thể lập trình  
D. Luôn bằng với mức thưởng trung bình của chính sách  

**Đáp án:** B. **Giải thích:** Thưởng ngoài đến từ nhà thiết kế và có thể thưa hoặc chỉ xuất hiện khi đạt mục tiêu.

### Câu 6

Mục nào mô tả đúng các hướng thiết kế hàm thưởng? (chọn nhiều)

A. Học ngược học tăng cường có thể suy ra thưởng từ hành vi chuyên gia  
B. Khai thác sở thích có thể dùng ý kiến con người để tinh chỉnh hành vi  
C. Reward Shaping thêm tín hiệu trung gian để hỗ trợ quá trình học  
D. Thiết kế cơ chế loại bỏ hoàn toàn vai trò của mục tiêu  

**Đáp án:** A, B, C. **Giải thích:** Cả ba mô tả đúng các hướng tương ứng; thiết kế cơ chế tìm động lực phù hợp, không xóa mục tiêu.

### Câu 7

PGRD được dùng để làm gì trong thiết kế phần thưởng?

A. Tìm tham số cho hàm thưởng nội tại bằng policy gradient  
B. Thay toàn bộ trạng thái bằng một phần thưởng vô hướng  
C. Bảo đảm chính sách tối ưu mà không cần tương tác  
D. Ước lượng giá trị trung bình chỉ bằng chiết khấu  

**Đáp án:** A. **Giải thích:** PGRD dùng policy gradient để tối ưu tham số của tín hiệu thưởng nội tại.

### Câu 8

Vì sao giá trị vi sai trừ mức thưởng trung bình ở từng bước?

**Đáp án:** Việc trừ mức thưởng trung bình tạo mức nền để phân biệt các bước tốt hơn hay kém hơn nhịp thưởng dài hạn. Nhờ đó tác nhân có thể đánh giá lựa chọn theo tốc độ thưởng, phù hợp với nhiệm vụ liên tục.

## 12. Tóm tắt kiến thức

- Phần thưởng trung bình tối ưu tốc độ thưởng dài hạn, phù hợp với nhiệm vụ liên tục.
- Chiết khấu cân bằng ngắn hạn và dài hạn nhưng việc chọn $gamma$ phụ thuộc bài toán.
- Giá trị hành động vi sai trừ mức thưởng trung bình ở mỗi bước để tạo mức nền.
- Differential Semi-Gradient Sarsa cập nhật giá trị hành động và ước lượng mức thưởng trung bình.
- Thưởng ngoài biểu diễn mục tiêu do nhà thiết kế quy định; thưởng nội tại có thể hỗ trợ học và khám phá.
- Thiết kế thưởng có các hướng như PGRD, meta-gradient, học ngược, định hình thưởng và khai thác sở thích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Differential semi-gradient Sarsa
- Average-reward reinforcement learning
- Inverse Reinforcement Learning và Reward Shaping

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Điều khiển với xấp xỉ](./04-on-tap-dieu-khien-voi-xap-xi.md) để củng cố cách kết hợp xấp xỉ hàm, khám phá và mục tiêu phần thưởng trung bình.
