---
id: "ibm-keras--04"
title: "Gradient descent"
description: "Giải thích cách gradient descent điều chỉnh trọng số để giảm hàm mất mát và cách chọn tốc độ học phù hợp."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "gradient-descent", "optimization"]
objectives:
  - "Giải thích vai trò của hàm mất mát và gradient trong việc học trọng số."
  - "Mô tả các bước của gradient descent và công thức cập nhật trọng số."
  - "So sánh ảnh hưởng của tốc độ học lớn và nhỏ."
  - "Tính một bước cập nhật trọng số trong ví dụ đơn giản."
prerequisites:
  - "Ôn tập: Deep Learning và mạng nơ-ron"
assessment: true
---

# Gradient descent

> [!SUMMARY] Tóm tắt nhanh
> Gradient descent điều chỉnh trọng số theo hướng làm giảm hàm mất mát, giúp dự đoán của mạng gần dữ liệu thực tế hơn. Tốc độ học quyết định độ dài mỗi bước cập nhật và ảnh hưởng đến khả năng tiến tới điểm cực tiểu.

## 1. Tổng quan

Ở bài trước, bạn đã ôn cách mạng nơ-ron nhận dữ liệu và tạo dự đoán. Nhưng dự đoán ban đầu thường chưa tốt: trọng số chưa phù hợp nên đầu ra lệch khỏi giá trị cần dự đoán. Gradient descent là cách lặp lại việc đo sai số rồi điều chỉnh trọng số để giảm sai số đó. Đây là nền tảng của quá trình tối ưu hóa khi huấn luyện mạng nơ-ron; bài tiếp theo sẽ xem cách tính gradient trong mạng nhiều lớp.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của hàm mất mát và gradient trong việc học trọng số.
- [ ] Mô tả các bước của gradient descent và công thức cập nhật trọng số.
- [ ] So sánh ảnh hưởng của tốc độ học lớn và nhỏ.
- [ ] Tính một bước cập nhật trọng số trong ví dụ đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ phép nhân trọng số với đầu vào trong một mô hình đơn giản và ý nghĩa của dự đoán. Xem lại [Ôn tập: Deep Learning và mạng nơ-ron](../01-mang-no-ron/03-on-tap-deep-learning-va-mang-no-ron.md). Hai ý cần nhớ: trọng số quyết định mức ảnh hưởng của đầu vào; hàm mất mát biến độ lệch giữa dự đoán và giá trị thực thành một con số để so sánh.

## 4. Thử đoán trước

1. Nếu dự đoán lệch nhiều, trọng số nên được điều chỉnh theo hướng làm hàm mất mát tăng hay giảm?
2. Vì sao một bước cập nhật quá dài có thể làm ta đi qua điểm tốt nhất?
3. Nếu gradient bằng không tại điểm hiện tại, công thức cập nhật sẽ làm gì?

## 5. Kiến thức cốt lõi

### 5.1. Hàm mất mát đo độ lệch

**Cost function** (hàm mất mát) đo mức khác nhau giữa đầu ra thực tế và đầu ra dự đoán. Trong ghi chú của khóa, đầu ra thực tế ký hiệu là $z$, dự đoán là $w x$, còn $w$ là trọng số và $x$ là đầu vào. Hàm được nêu là tổng bình phương sai số:

$$J(w)=\sum (z-wx)^2$$

Ký hiệu tổng có nghĩa là cộng sai số bình phương trên các mẫu dữ liệu đang xét. Bình phương làm sai số âm và dương không triệt tiêu nhau, đồng thời sai số lớn bị phạt mạnh hơn. Hàm $J(w)$ nhận một giá trị khi ta chọn một giá trị $w$; giá trị nhỏ hơn biểu thị dự đoán phù hợp hơn theo tiêu chí này.

Trong mô hình tuyến tính một trọng số với dữ liệu cố định, hàm trên có dạng parabol và có một cực tiểu toàn cục nếu các đầu vào không đồng thời bằng không. Mục tiêu là tìm trọng số tại đáy parabol. Trong mạng nơ-ron lớn, hàm mất mát thường phụ thuộc nhiều trọng số và hình dạng phức tạp hơn, nên không thể hình dung chỉ là một parabol đơn giản.

### 5.2. Gradient chỉ hướng thay đổi

**Gradient** (gradient, hay đạo hàm theo trọng số trong trường hợp một chiều) cho biết hàm mất mát thay đổi thế nào khi trọng số thay đổi một lượng nhỏ. Dấu của gradient cho biết hướng dốc; độ lớn cho biết độ dốc mạnh hay nhẹ. Ở điểm có gradient dương, tăng trọng số làm mất mát tăng cục bộ, nên ta dịch trọng số theo chiều âm để đi xuống. Nếu gradient âm, dịch theo chiều dương có thể làm mất mát giảm.

### 5.3. Quy tắc cập nhật

**Gradient descent** (hạ gradient) lặp các bước: khởi tạo trọng số, tính gradient tại trọng số hiện tại, cập nhật trọng số, rồi kiểm tra hàm mất mát. Công thức cập nhật là:

$$w_{\text{mới}}=w_{\text{cũ}}-\eta\frac{dJ}{dw}$$

Trong đó $\eta$ là **learning rate** (tốc độ học), còn $dJ/dw$ là gradient tại $w_{\text{cũ}}$. Dấu trừ khiến ta đi ngược chiều tăng của hàm mất mát. Ta tiếp tục cho đến khi mất mát gần như không giảm thêm, đạt tiêu chí dừng đã chọn, hoặc hết số vòng lặp cho phép.

```mermaid
flowchart LR
 A["Khởi tạo trọng số"] --> B["Tính hàm mất mát"]
 B --> C["Tính gradient"]
 C --> D["Cập nhật trọng số"]
 D --> E["Kiểm tra hội tụ"]
 E -->|"Chưa đạt"| B
 E -->|"Đạt"| F["Kết thúc"]
```

### 5.4. Vai trò của tốc độ học

| Lựa chọn tốc độ học | Ảnh hưởng thường gặp | Rủi ro |
|---|---|---|
| Lớn | Trọng số thay đổi nhiều, có thể tiến nhanh | Dễ vượt qua đáy, dao động hoặc làm mất mát tăng |
| Nhỏ | Mỗi bước thận trọng và ngắn | Tiến chậm, cần nhiều bước để gần cực tiểu |
| Phù hợp | Cân bằng độ dài bước với độ dốc | Vẫn phụ thuộc dữ liệu, khởi tạo và hình dạng hàm mất mát |

Không có một giá trị tốc độ học luôn phù hợp cho mọi bài toán. “An toàn hơn” khi chọn nhỏ không có nghĩa là chắc chắn hội tụ nhanh hoặc tìm được nghiệm tốt trong thời gian hữu hạn.

## 6. Giải thích chi tiết

Hãy tưởng tượng hàm mất mát là địa hình và trọng số là vị trí của bạn trên địa hình ấy. Gradient cho biết con dốc đang lên theo hướng nào. Hạ gradient dịch chuyển ngược hướng đó. Khi đến vùng bằng phẳng, gradient nhỏ nên cập nhật cũng nhỏ; điều này thường báo hiệu đang gần điểm dừng, dù không tự nó chứng minh đã tìm được nghiệm tốt nhất toàn cục.

Khởi tạo ảnh hưởng đến đường đi. Với hàm parabol đơn giản, đáy là duy nhất nên các điểm bắt đầu thường có thể đi về cùng một đáy nếu bước cập nhật phù hợp. Với mô hình phức tạp, có thể có vùng phẳng, điểm yên ngựa hoặc nhiều vùng cực tiểu; việc dừng tại một điểm có gradient nhỏ không đảm bảo đạt cực tiểu toàn cục.

> [!TIP] Đọc dấu gradient
> Tạm bỏ qua độ lớn và nhìn dấu trước. Gradient dương: cập nhật trừ sẽ giảm trọng số. Gradient âm: trừ số âm sẽ tăng trọng số. Sau đó mới xem tốc độ học để hiểu kích thước bước.

> [!WARNING] Bước quá lớn
> Nếu mất mát liên tục dao động hoặc tăng, bước cập nhật có thể quá lớn. Giảm tốc độ học là một cách xử lý thường dùng, nhưng cũng cần kiểm tra phép tính gradient và dữ liệu đầu vào.

> [!NOTE] Ký hiệu đầu ra
> $z$ và $w x$ là ký hiệu trong mô hình đơn giản của khóa. Trong nhiều tài liệu khác, đầu ra thực tế và dự đoán thường được ký hiệu khác; điều quan trọng là xác định rõ hai đại lượng đang được so sánh.

Khi huấn luyện thực tế, gradient có thể được tính từ một mẫu, một nhóm mẫu hoặc toàn bộ dữ liệu, tùy phương pháp. Bài này tập trung vào nguyên tắc cập nhật chung, chưa đi sâu các biến thể tối ưu hóa. Tương tự, “hội tụ” là khái niệm thực hành: người xây dựng mô hình đặt tiêu chí như mức thay đổi của mất mát đủ nhỏ hoặc đạt số vòng lặp giới hạn.

## 7. Ví dụ minh họa

Giả sử có một đầu vào $x=1$ và giá trị thực tế $z=2$. Dự đoán là $wx$, nên với một mẫu ta có $J(w)=(2-w)^2$. Theo tính tay, hàm có đáy tại $w=2$.

Giả sử bắt đầu với $w=0$ và tốc độ học $\eta=0.1$. Đạo hàm là $dJ/dw=2(w-2)$. Tại $w=0$, gradient bằng $-4$. Cập nhật một bước:

$$w_{\text{mới}}=0-0.1(-4)=0.4$$

Trọng số tăng vì gradient âm. Dự đoán mới là $0.4\times1=0.4$, gần $2$ hơn so với dự đoán ban đầu là $0$. Mất mát giảm từ $4$ xuống $2.56$ theo tính tay. Nếu lặp lại, trọng số tiếp tục tiến gần $2$ trong ví dụ này. Theo minh họa của tài liệu khóa học, khi ban đầu $w=0$, dự đoán bằng $0$ và sai số lớn; qua các vòng lặp, $w$ tiến gần $2$, sai số giảm, và sau 4 vòng lặp đường thẳng gần khớp dữ liệu. Kết quả sau 4 vòng phụ thuộc tốc độ học và dữ liệu cụ thể, nên không phải bảo đảm chung.

## 8. Thực hành

Xét một mẫu có $x=1$, $z=2$, hàm mất mát $J(w)=(z-wx)^2$, trọng số hiện tại $w=0.5$ và tốc độ học $\eta=0.1$. Hãy tự làm các việc sau:

- [ ] Tính gradient $dJ/dw=2x(wx-z)$ tại trọng số hiện tại.
- [ ] Dùng công thức cập nhật để tính trọng số mới.
- [ ] Tính dự đoán trước và sau khi cập nhật.
- [ ] Giải thích vì sao trọng số thay đổi theo hướng đó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Gradient là $2\times1\times(0.5-2)=-3$. Trọng số mới là $0.5-0.1(-3)=0.8$. Dự đoán đổi từ $0.5$ lên $0.8$, tiến gần giá trị thực $2$. Gradient âm khiến phép trừ gradient làm trọng số tăng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàm mất mát với gradient** — hàm mất mát đo độ lệch; gradient cho biết nó thay đổi theo trọng số ra sao.
- **Nhầm dấu trừ là luôn giảm trọng số** — phép trừ gradient có thể làm trọng số tăng nếu gradient âm.
- **Nhầm tốc độ học nhỏ với học tốt hơn** — bước nhỏ dễ kiểm soát nhưng có thể tiến rất chậm.
- **Nhầm gradient gần không với chắc chắn tối ưu toàn cục** — điểm phẳng hoặc điểm yên ngựa cũng có thể có gradient nhỏ.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả quan hệ giữa dự đoán, hàm mất mát và trọng số.
2. Hãy giải thích dấu trừ trong quy tắc cập nhật.
3. Hãy nêu điều có thể xảy ra khi tốc độ học quá lớn.
4. Hãy mô tả một tiêu chí thực tế để dừng việc lặp cập nhật.

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình dự đoán $wx$, hàm $J(w)=\sum(z-wx)^2$ dùng để làm gì?

A. Đo tổng sai số bình phương giữa giá trị thực và dự đoán  
B. Chọn ngẫu nhiên trọng số mới cho mỗi mẫu  
C. Biến đầu vào thành nhãn phân loại  
D. Xác định số lớp ẩn trong mạng  

**Đáp án:** A. **Giải thích:** Hàm này đo độ lệch dự đoán qua tổng bình phương sai số; các lựa chọn khác nói về việc không được định nghĩa bởi công thức.

### Câu 2

Trong công thức $w_{mới}=w_{cũ}-\eta(dJ/dw)$, vì sao ta trừ gradient?

A. Để ép trọng số luôn dương  
B. Để đi ngược hướng hàm mất mát tăng cục bộ  
C. Để xóa ảnh hưởng của dữ liệu đầu vào  
D. Để đảm bảo mọi bài toán có cùng cực tiểu  

**Đáp án:** B. **Giải thích:** Gradient chỉ hướng tăng cục bộ, nên trừ gradient đưa ta theo hướng giảm; nó không ép trọng số dương hay đảm bảo cùng nghiệm.

### Câu 3

Điều nào có thể xảy ra khi tốc độ học quá lớn?

A. Gradient trở thành hàm mất mát  
B. Mọi trọng số lập tức bằng không  
C. Các bước vượt qua đáy và mất mát dao động  
D. Mô hình không cần dữ liệu thực tế  

**Đáp án:** C. **Giải thích:** Bước dài có thể đi qua vùng cực tiểu và khiến quá trình dao động hoặc mất mát tăng.

### Câu 4

Chọn tất cả phát biểu đúng về tốc độ học (chọn nhiều).

A. Tốc độ học nhỏ thường tạo bước cập nhật ngắn hơn.  
B. Tốc độ học lớn có thể khiến cập nhật vượt qua cực tiểu.  
C. Một giá trị tốc độ học luôn tốt nhất cho mọi mô hình.  
D. Tốc độ học nhỏ đảm bảo tìm cực tiểu toàn cục.  

**Đáp án:** A, B. **Giải thích:** Tốc độ học điều khiển độ dài bước; giá trị quá lớn có thể gây vượt đáy. Không có giá trị phổ quát và bước nhỏ không đảm bảo nghiệm toàn cục.

### Câu 5

Đúng hay sai: Trong mô hình một trọng số có hàm mất mát parabol lồi, gradient bằng không tại đáy parabol.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đạo hàm của hàm tại điểm cực tiểu trơn bằng không.

### Câu 6

Với một mẫu $x=1$, $z=2$, $w=0.5$, $\eta=0.1$ và $J(w)=(z-wx)^2$, trọng số sau một bước cập nhật là bao nhiêu?

A. $0.2$  
B. $0.5$  
C. $0.8$  
D. $1.1$  

**Đáp án:** C. **Giải thích:** Gradient là $2x(wx-z)=-3$, nên cập nhật cho $w_{mới}=0.5-0.1(-3)=0.8$.

### Câu 7

Vì sao quá trình gradient descent thường cần lặp nhiều lần thay vì chỉ cập nhật trọng số một lần?

**Đáp án:** Một bước chỉ điều chỉnh trọng số dựa trên gradient tại vị trí hiện tại. Sau bước đó, gradient có thể đổi; lặp lại giúp mô hình tiếp tục giảm mất mát cho đến khi đạt tiêu chí dừng.

## 12. Tóm tắt kiến thức

- Hàm mất mát đo độ lệch giữa đầu ra thực tế và đầu ra dự đoán.
- Gradient cho biết chiều và độ dốc thay đổi của mất mát theo trọng số.
- Gradient descent cập nhật trọng số theo hướng ngược gradient.
- Tốc độ học lớn có thể làm bước nhảy quá xa; tốc độ nhỏ có thể làm tiến trình chậm.
- Hội tụ là đạt gần điểm dừng theo một tiêu chí, không mặc nhiên đồng nghĩa với cực tiểu toàn cục.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM), ghi chú học của khóa.
- Đạo hàm và gradient trong tối ưu hóa.

## 14. Bài học tiếp theo

Tiếp tục với [Backpropagation và tiêu biến gradient](./02-backpropagation-va-tieu-bien-gradient.md) để tìm hiểu cách gradient được truyền qua các lớp của mạng nơ-ron.
