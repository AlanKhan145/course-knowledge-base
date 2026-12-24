---
id: "rl3--03"
title: "Mục tiêu của TD và TD tuyến tính"
description: "Giải thích mục tiêu bootstrap của TD, cập nhật bán gradient và điểm cố định của TD tuyến tính."
order: 3
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "temporal-difference", "linear-methods"]
objectives:
  - "Giải thích mục tiêu bootstrap và cập nhật semi-gradient TD."
  - "So sánh Gradient Monte Carlo với semi-gradient TD về mục tiêu, độ chệch và tốc độ học."
  - "Vận dụng công thức Linear TD với vector đặc trưng của trạng thái."
  - "Phân biệt nghiệm tối thiểu sai số bình phương với điểm cố định TD."
prerequisites:
  - "Mục tiêu dự đoán on-policy: sai số giá trị"
assessment: true
---

# Mục tiêu của TD và TD tuyến tính

> [!SUMMARY] Tóm tắt nhanh
> TD cập nhật dự đoán giá trị từ phần thưởng vừa nhận và dự đoán ở trạng thái kế tiếp, nên không cần đợi hết tập. Với xấp xỉ tuyến tính, mỗi cập nhật chỉ cần vector đặc trưng và có thể ổn định tại điểm cố định TD thay vì cực tiểu sai số dự đoán.

## 1. Tổng quan

Ở bài [Mục tiêu dự đoán on-policy: sai số giá trị](./02-muc-tieu-du-doan-on-policy-sai-so-gia-tri.md), ta xét mục tiêu dự đoán chính sách bằng sai số giữa giá trị ước lượng và giá trị thật. Bài này chuyển sang cách TD tạo mục tiêu học từ chính ước lượng hiện tại. Cách đó tiết kiệm thời gian chờ, nhưng mục tiêu có thể bị lệch vì giá trị trạng thái kế tiếp cũng chỉ là ước lượng. Sau đó ta biểu diễn giá trị bằng đặc trưng tuyến tính để thấy rõ cập nhật, giới hạn và điểm ổn định của thuật toán.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu bootstrap và cập nhật semi-gradient TD.
- [ ] So sánh Gradient Monte Carlo với semi-gradient TD về mục tiêu, độ chệch và tốc độ học.
- [ ] Vận dụng công thức Linear TD với vector đặc trưng của trạng thái.
- [ ] Phân biệt nghiệm tối thiểu sai số bình phương với điểm cố định TD.

## 3. Kiến thức cần chuẩn bị

Nên nhớ rằng giá trị trạng thái $v_\pi(s)$ là kỳ vọng tổng phần thưởng chiết khấu khi bắt đầu tại $s$ và làm theo chính sách $\pi$. Monte Carlo dùng tổng phần thưởng thực tế đến cuối tập làm mục tiêu. TD có thể cập nhật sau mỗi chuyển trạng thái bằng phần thưởng kế tiếp và một ước lượng giá trị.

## 4. Thử đoán trước

1. Vì sao TD có thể cập nhật trước khi tập kết thúc?
2. Nếu giá trị ở trạng thái kế tiếp sai, sai số TD sẽ bị ảnh hưởng thế nào?
3. Với biểu diễn tuyến tính, thông tin nào quyết định hướng cập nhật trọng số?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu bootstrap của TD

**Temporal-difference learning** (học sai phân thời gian, TD) cập nhật dự đoán giá trị ngay khi nhận thêm quan sát. Với trạng thái $S_t$, phần thưởng $R_{t+1}$ và trạng thái kế tiếp $S_{t+1}$, mục tiêu một bước là

$$U_t = R_{t+1} + \gamma \hat v(S_{t+1},w).$$

Đây là **bootstrap target** (mục tiêu bootstrap): nó dùng ước lượng hiện tại ở trạng thái kế tiếp thay cho toàn bộ phần thưởng tương lai. Sai số TD một bước là

$$\delta_t = R_{t+1} + \gamma \hat v(S_{t+1},w)-\hat v(S_t,w).$$

Nếu $S_{t+1}$ là trạng thái kết thúc, quy ước $\hat v(S_{t+1},w)=0$. Hệ số chiết khấu $\gamma$ nằm từ 0 đến 1 và điều chỉnh mức coi trọng phần thưởng xa.

### 5.2. Cập nhật bán gradient

Với mô hình khả vi $\hat v(s,w)$, cập nhật **semi-gradient TD** (TD bán gradient) là

$$w \leftarrow w + \alpha\delta_t\nabla_w\hat v(S_t,w),$$

trong đó $\alpha>0$ là kích thước bước. Ta lấy gradient theo dự đoán hiện tại ở $S_t$, nhưng coi mục tiêu bootstrap $U_t$ như hằng số. Vì mục tiêu thực ra còn phụ thuộc vào $w$ qua $\hat v(S_{t+1},w)$, đây không phải gradient descent chuẩn trên bình phương sai số với mục tiêu luôn cố định.

### 5.3. Linear TD

**Linear function approximation** (xấp xỉ hàm tuyến tính) biểu diễn giá trị bằng vector đặc trưng $x(s)$:

$$\hat v(s,w)=w^\top x(s).$$

Gradient theo trọng số bằng chính vector đặc trưng: $\nabla_w\hat v(s,w)=x(s)$. Do đó cập nhật **Linear TD** là

$$w \leftarrow w+\alpha\delta_t x(S_t).$$

Mỗi đặc trưng có trọng số tương ứng. Khi một đặc trưng của trạng thái hiện tại lớn hoặc đang bật, cập nhật sẽ điều chỉnh trọng số liên quan. Các trạng thái có đặc trưng chung có thể cùng thay đổi dự đoán; đó là cách tuyến tính chia sẻ thông tin.

### 5.4. TD bảng là trường hợp tuyến tính

TD bảng lưu một giá trị riêng cho mỗi trạng thái. Điều này cũng có thể xem là tuyến tính nếu $x(s)$ là vector one-hot: chỉ tọa độ tương ứng với trạng thái $s$ bằng 1, các tọa độ khác bằng 0. Khi đó mỗi trọng số chính là giá trị của một trạng thái. Linear TD tổng quát thay one-hot bằng đặc trưng có thể chia sẻ giữa trạng thái, giảm số tham số nhưng tạo khả năng xấp xỉ.

| Khía cạnh | TD bảng với one-hot | Linear TD với đặc trưng chia sẻ |
|---|---|---|
| Biểu diễn | Một trọng số cho mỗi trạng thái | Một trọng số cho mỗi đặc trưng |
| Chia sẻ thông tin | Hầu như không giữa trạng thái khác nhau | Có nếu trạng thái cùng kích hoạt đặc trưng |
| Ưu điểm | Trực tiếp, dễ diễn giải | Gọn hơn, có thể khái quát hóa |
| Giới hạn | Khó mở rộng khi trạng thái rất nhiều | Phụ thuộc chất lượng đặc trưng |

### 5.5. So sánh Monte Carlo và TD

**Gradient Monte Carlo** (Monte Carlo bán gradient) dùng tổng lợi tức thực tế $G_t$ làm mục tiêu và lấy mẫu gradient không chệch của sai số giá trị bình phương trung bình dưới phân phối dữ liệu. Khi có đủ mẫu và điều kiện phù hợp, nó hướng tới cực tiểu cục bộ của mục tiêu đó. Đổi lại, thường phải đợi đến cuối tập mới biết $G_t$.

Semi-gradient TD dùng mục tiêu bootstrap, cập nhật từng bước và thường học nhanh hơn vì tận dụng được quan sát sớm. Mục tiêu bootstrap bị lệch khi giá trị trạng thái kế tiếp chưa chính xác; thuật toán có thể dao động quanh nghiệm ổn định và không nhất thiết đạt cực tiểu của sai số giá trị. Trong trường hợp tuyến tính on-policy với điều kiện thích hợp, TD có thể hội tụ đến điểm cố định TD.

### 5.6. Điểm cố định TD

**TD fixed point** (điểm cố định TD) là tham số $w_*$ mà cập nhật kỳ vọng không còn làm thay đổi tham số, tức

$$\mathbb{E}_\pi[\delta_t x(S_t)]=0.$$

Nó tương ứng với dự đoán tuyến tính thỏa phương trình chiếu Bellman trong phân phối trạng thái do chính sách tạo ra. Đây là nghiệm cân bằng của phép cập nhật TD, không đồng nghĩa với nghiệm tối thiểu sai số giữa $\hat v$ và $v_\pi$ trên mọi trạng thái. Với đặc trưng hạn chế, không thể biểu diễn chính xác giá trị thật; vì vậy điểm cố định phản ánh cách TD cân bằng sai số Bellman trong không gian biểu diễn sẵn có.

### 5.7. Kiến thức dự đoán và kiến thức thủ tục

**Predictive knowledge** (kiến thức dự đoán) là dự đoán điều gì có thể xảy ra dưới hành vi của tác nhân; hàm giá trị là ví dụ. **Procedural knowledge** (kiến thức thủ tục) mô tả cách thực hiện nhiệm vụ; chính sách là ví dụ vì nó quy định hành động trong mỗi tình huống. Kiến thức thủ tục đôi khi được gọi là **empirical knowledge** (kiến thức dựa trên kinh nghiệm thực tiễn).

Một biểu diễn kiến thức hữu ích cần học được từ dữ liệu, biểu đạt tốt nhiều tình huống và kết hợp được kiến thức thành cấu trúc lớn hơn. Trừu tượng hóa cũng giúp tác nhân mô tả hành vi kéo dài nhiều bước, thay vì chỉ một hành động cơ bản tại mỗi thời điểm.

### 5.8. Tùy chọn và hành vi kéo dài

**Option** (tùy chọn) là một hành động trừu tượng có thể kéo dài nhiều bước. Ví dụ minh họa: đi từ Montreal đến Edmonton có thể gồm gọi taxi ra sân bay, bay đến Edmonton rồi đi taxi đến trường đại học. Tùy chọn có ba thành phần:

- **Initiation set** (tập khởi đầu): trạng thái mà tùy chọn được phép bắt đầu, chẳng hạn phải ở sân bay mới có thể chọn tùy chọn bay.
- **Internal policy** (chính sách nội bộ): cách chọn hành động trong lúc tùy chọn đang chạy, chẳng hạn cách đi bộ đến cổng.
- **Termination condition** (điều kiện kết thúc): xác suất tùy chọn kết thúc tại mỗi trạng thái.

Option mở rộng cách tác nhân biểu đạt và kết hợp kiến thức thủ tục. Nội dung về tùy chọn là bối cảnh khái niệm cho trừu tượng hóa hành động; trọng tâm kỹ thuật trong bài vẫn là cập nhật dự đoán TD.

## 6. Giải thích chi tiết

Trong cập nhật bán gradient, $\delta_t$ vừa cho biết dự đoán hiện tại thấp hay cao so với mục tiêu một bước, vừa quyết định độ lớn cập nhật. Nếu $\delta_t>0$, dự đoán ở trạng thái hiện tại cần tăng theo hướng gradient; nếu âm, nó cần giảm. Với Linear TD, hướng đó chính là $x(S_t)$ nên phép cập nhật thay đổi trọng số theo đặc trưng đang có ở trạng thái hiện tại.

> [!TIP] Đọc dấu sai số
> Hãy tính mục tiêu $R_{t+1}+\gamma\hat v(S_{t+1},w)$ trước. So sánh mục tiêu với $\hat v(S_t,w)$ để biết cập nhật cần tăng hay giảm dự đoán hiện tại.

Mục tiêu Monte Carlo dùng kết quả tương lai đã quan sát, nên không dựa vào ước lượng của trạng thái kế tiếp. Điều này làm gradient của mục tiêu sai số giá trị không chệch theo mẫu, nhưng buộc ta chờ đủ kết quả. TD đổi một phần độ chính xác mục tiêu lấy khả năng học sớm. Lợi thế tốc độ không đảm bảo dự đoán luôn chính xác hơn sau mọi khoảng thời gian; chất lượng còn phụ thuộc dữ liệu, chính sách, đặc trưng và kích thước bước.

> [!WARNING] Bootstrap có thể lệch
> Nếu $\hat v(S_{t+1},w)$ sai, mục tiêu TD kế thừa sai số đó. Cập nhật nhanh không có nghĩa là tối ưu chính xác sai số bình phương giá trị.

Với xấp xỉ tuyến tính, TD bảng là trường hợp đặc biệt khi dùng one-hot. Còn khi đặc trưng được thiết kế tốt, trạng thái tương tự có thể chia sẻ cập nhật, giúp học với ít tham số hơn. Nhưng đặc trưng kém có thể gộp những trạng thái có giá trị khác nhau, khiến không mô hình tuyến tính nào trong biểu diễn đó khớp hoàn toàn.

## 7. Ví dụ minh họa

Giả sử một robot đang ở trạng thái $s$ với hai đặc trưng $x(s)=[1, 0.5]^\top$ và trọng số $w=[2, 1]^\top$. Robot nhận phần thưởng $R_{t+1}=1$, chuyển sang trạng thái $s'$ có đặc trưng $x(s')=[0,1]^\top$. Chọn $\gamma=0.9$ và $\alpha=0.1$.

1. Tính dự đoán hiện tại: $\hat v(s,w)=2(1)+1(0.5)=2.5$.
2. Tính dự đoán kế tiếp: $\hat v(s',w)=2(0)+1(1)=1$.
3. Tính mục tiêu bootstrap: $U_t=1+0.9(1)=1.9$.
4. Sai số TD là $\delta_t=1.9-2.5=-0.6$.
5. Cập nhật: $w'=w+0.1(-0.6)[1,0.5]^\top=[1.94,0.97]^\top$.

Dấu âm cho biết dự đoán ở trạng thái hiện tại cần giảm. Trọng số thứ hai cũng giảm vì đặc trưng thứ hai của trạng thái hiện tại bằng $0.5$. Các con số này là tính tay để minh họa một bước cập nhật, không phải kết quả thực nghiệm.

## 8. Thực hành

Một tác nhân dùng Linear TD có $w=[1,2]^\top$, $x(S_t)=[1,1]^\top$, $x(S_{t+1})=[0,1]^\top$, phần thưởng $R_{t+1}=2$, $\gamma=0.5$ và $\alpha=0.2$. Hãy tính dự đoán hiện tại, mục tiêu bootstrap, sai số TD và trọng số sau cập nhật.

- [ ] Tính $\hat v(S_t,w)$ và $\hat v(S_{t+1},w)$.
- [ ] Tính $U_t$ và $\delta_t$.
- [ ] Cập nhật $w$ theo $w+\alpha\delta_t x(S_t)$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dự đoán hiện tại là $1+2=3$; dự đoán kế tiếp là $2$. Mục tiêu bootstrap là $2+0.5(2)=3$, nên $\delta_t=0$. Vì sai số bằng 0, trọng số sau cập nhật vẫn là $[1,2]^\top$. Ở bước này mục tiêu khớp dự đoán hiện tại nên không cần điều chỉnh.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mục tiêu TD với lợi tức đầy đủ** — TD dùng phần thưởng kế tiếp cộng dự đoán trạng thái sau; Monte Carlo dùng tổng lợi tức đã quan sát.
- **Nhầm bán gradient với gradient descent chuẩn** — bán gradient bỏ qua phụ thuộc của mục tiêu bootstrap vào trọng số khi lấy gradient.
- **Nhầm điểm cố định TD với cực tiểu sai số giá trị** — điểm cố định làm cập nhật TD kỳ vọng bằng không, nhưng không nhất thiết tối thiểu sai số dự đoán.
- **Nhầm TD bảng không phải tuyến tính** — bảng tương đương mô hình tuyến tính với đặc trưng one-hot.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao TD có thể học ngay sau một chuyển trạng thái.
2. Hãy mô tả bằng lời ý nghĩa của sai số TD dương và âm.
3. Hãy nêu cách vector đặc trưng quyết định trọng số nào được cập nhật trong Linear TD.
4. Hãy giải thích vì sao điểm cố định TD có thể khác nghiệm tối thiểu sai số giá trị.

## 11. Câu hỏi ôn tập

### Câu 1

Trong TD một bước, mục tiêu bootstrap được tính như thế nào?

A. Phần thưởng kế tiếp cộng giá trị chiết khấu của trạng thái kế tiếp  
B. Tổng mọi phần thưởng đã nhận từ đầu tập  
C. Giá trị hiện tại trừ phần thưởng kế tiếp  
D. Trung bình các giá trị của mọi trạng thái trong tập  

**Đáp án:** A. **Giải thích:** TD dùng $R_{t+1}+\gamma\hat v(S_{t+1},w)$; các lựa chọn khác không mô tả mục tiêu một bước.

### Câu 2

Trong cập nhật semi-gradient TD, yếu tố nào bị xem như hằng số khi lấy gradient theo $w$?

A. Dự đoán tại trạng thái hiện tại  
B. Mục tiêu bootstrap chứa dự đoán trạng thái kế tiếp  
C. Vector đặc trưng của trạng thái hiện tại  
D. Kích thước bước $\alpha$  

**Đáp án:** B. **Giải thích:** Bán gradient không đạo hàm qua mục tiêu bootstrap; dự đoán hiện tại vẫn được đạo hàm theo $w$.

### Câu 3

Với mô hình tuyến tính $\hat v(s,w)=w^\top x(s)$, gradient theo trọng số là gì?

A. $w$  
B. $\gamma x(s)$  
C. $x(s)$  
D. $R_{t+1}$  

**Đáp án:** C. **Giải thích:** Đạo hàm của $w^\top x(s)$ theo $w$ bằng $x(s)$.

### Câu 4

Chọn mọi nhận định đúng về Gradient Monte Carlo và semi-gradient TD (chọn nhiều).

A. Monte Carlo có thể dùng lợi tức thực tế làm mục tiêu sau khi có kết quả tập  
B. TD luôn tối thiểu chính xác sai số giá trị bình phương  
C. TD có thể cập nhật trước khi tập kết thúc  
D. Gradient Monte Carlo dùng ước lượng không chệch của gradient mục tiêu sai số giá trị  

**Đáp án:** A, C, D. **Giải thích:** Monte Carlo dùng lợi tức và gradient không chệch; TD cập nhật sớm bằng bootstrap. TD không đảm bảo tối thiểu chính xác sai số giá trị.

### Câu 5

Đúng hay sai: TD bảng có thể biểu diễn như Linear TD nếu mỗi trạng thái được gán một vector đặc trưng one-hot.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** One-hot gán một trọng số riêng cho mỗi trạng thái, tái tạo biểu diễn bảng.

### Câu 6

Một điểm cố định TD tuyến tính có nghĩa là gì?

A. Mọi trạng thái đều được dự đoán chính xác tuyệt đối  
B. Lợi tức của mọi tập đều bằng nhau  
C. Mọi đặc trưng đều bằng không  
D. Cập nhật TD kỳ vọng không làm thay đổi trọng số nữa  

**Đáp án:** D. **Giải thích:** Ở điểm cố định, kỳ vọng của $\delta_t x(S_t)$ bằng không; điều này không đòi hỏi dự đoán hoàn hảo.

### Câu 7

Nêu hai khác biệt giữa kiến thức dự đoán và kiến thức thủ tục trong học tăng cường.

**Đáp án:** Kiến thức dự đoán mô tả điều có thể xảy ra, chẳng hạn giá trị trạng thái; kiến thức thủ tục mô tả cách hành động, chẳng hạn chính sách chọn hành động trong mỗi tình huống.

## 12. Tóm tắt kiến thức

- TD dùng phần thưởng một bước và ước lượng trạng thái kế tiếp làm mục tiêu bootstrap.
- Semi-gradient TD cập nhật theo sai số TD nhưng bỏ qua đạo hàm qua mục tiêu bootstrap.
- Linear TD dùng $\hat v(s,w)=w^\top x(s)$ nên gradient theo $w$ là $x(s)$.
- TD bảng tương đương biểu diễn tuyến tính one-hot; đặc trưng chia sẻ giúp khái quát hóa nhưng có thể gây sai số biểu diễn.
- Điểm cố định TD là trạng thái cân bằng của cập nhật kỳ vọng, không nhất thiết là cực tiểu sai số giá trị.
- Monte Carlo thường chờ hết tập; TD cập nhật sớm và có thể học nhanh hơn nhưng mục tiêu bootstrap bị lệch.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án.
- Reinforcement Learning: An Introduction
- Temporal-Difference Learning
- Linear Function Approximation

## 14. Bài học tiếp theo

[Phương pháp tuyến tính: coarse coding và tile coding](./04-phuong-phap-tuyen-tinh-coarse-coding-va-tile-coding.md) sẽ cho thấy cách thiết kế đặc trưng tuyến tính để biểu diễn trạng thái hữu ích hơn.
