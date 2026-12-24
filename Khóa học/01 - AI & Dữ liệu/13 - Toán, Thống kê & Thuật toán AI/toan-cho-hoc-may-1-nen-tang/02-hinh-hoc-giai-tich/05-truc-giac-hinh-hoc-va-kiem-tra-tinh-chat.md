---
id: "toan-hoc-may--10"
title: "Trực giác hình học và kiểm tra tính chất"
description: "Dựng và phân tích véc-tơ, kiểm tra chuẩn, góc, trực giao, phép chiếu và sai số làm tròn bằng tính tay."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["dai-so-tuyen-tinh", "hinh-hoc-giai-tich", "vec-to", "phep-chieu"]
objectives:
  - "Giải thích ý nghĩa hình học của chuẩn, góc, trực giao và phép chiếu."
  - "Tính chuẩn và góc của véc-tơ trong hai và ba chiều bằng tay."
  - "Kiểm tra bất đẳng thức tam giác và phân biệt trực giao với độc lập tuyến tính."
  - "Nhận diện sai số do làm tròn trong phép tính hình học."
prerequisites:
  - "Bù trực giao, phép chiếu và phép quay"
assessment: true
---

# Trực giác hình học và kiểm tra tính chất

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối công thức véc-tơ với hình dung hình học, đồng thời rèn cách kiểm tra kết quả để tránh nhầm dấu, nhầm khái niệm và sai số làm tròn.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Các phép tính hình học thường bắt đầu từ những véc-tơ rất cụ thể: một độ dời trên mặt phẳng, một hướng trong không gian hoặc một dự đoán cần biểu diễn bằng đặc trưng số. Công thức chuẩn hóa độ dài và góc giúp ta so sánh độ lớn và hướng. Nhưng một con số có vẻ hợp lý chưa chắc đúng: cần kiểm tra các tính chất như bất đẳng thức tam giác, tính vuông góc và tính lũy đẳng của phép chiếu. Bài này nằm ở cuối phần Hình học giải tích, trước bài ôn tập, và tập trung vào cách tự kiểm chứng bằng tính tay.

## 2. Mục tiêu học tập

- [ ] Giải thích ý nghĩa hình học của chuẩn, góc, trực giao và phép chiếu.
- [ ] Tính chuẩn và góc của véc-tơ trong hai và ba chiều bằng tay.
- [ ] Kiểm tra bất đẳng thức tam giác và phân biệt trực giao với độc lập tuyến tính.
- [ ] Nhận diện sai số do làm tròn trong phép tính hình học.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Bù trực giao, phép chiếu và phép quay](./04-bu-truc-giao-phep-chieu-va-phep-quay.md), giới thiệu cách tách thành phần theo một không gian con và cách biến đổi bảo toàn hình học. Ta cần nhớ hai ý: tích vô hướng chuẩn trong $mathbb{R}^n$ là $x^\top y=\sum_i x_i y_i$; và chuẩn Euclid là độ dài $\|x\|_2=\sqrt{x^\top x}$. Nếu tích vô hướng bằng không, hai véc-tơ trực giao.

## 4. Thử đoán trước

1. Hai véc-tơ có tích vô hướng bằng không thì có nhất thiết độc lập tuyến tính không?
2. Nếu làm tròn một cosin thành $1.02$, góc tương ứng có thể tính bằng arccos trực tiếp không?
3. Phép chiếu một điểm lên đường thẳng có thể làm khoảng cách tới đường thẳng lớn hơn khoảng cách ban đầu tới gốc không?

## 5. Kiến thức cốt lõi

### 5.1. Véc-tơ là độ dời có hướng

Trong mặt phẳng, $x=(3,2)$ có thể được hình dung là đi 3 đơn vị theo trục ngang và 2 đơn vị theo trục đứng từ gốc. Trong không gian, $z=(1,-2,2)$ thêm thành phần theo trục thứ ba. Véc-tơ không chỉ là điểm cuối; nó biểu diễn hướng và độ dời. Cùng một véc-tơ có thể đặt ở nhiều vị trí mà không đổi độ dài hay hướng.

### 5.2. Chuẩn và góc

**Norm** (chuẩn) đo độ lớn của véc-tơ. Với chuẩn Euclid, $\|x\|_2=\sqrt{x_1^2+\cdots+x_n^2}$. Tích vô hướng đo sự cùng hướng theo nghĩa đại số: $x^\top y=\sum_i x_i y_i$. Với hai véc-tơ khác không, góc $\theta$ thỏa

$$\cos\theta=\frac{x^\top y}{\|x\|_2\|y\|_2},\qquad 0\leq\theta\leq\pi.$$

Tích vô hướng dương gợi ý góc nhọn, bằng không là góc vuông, âm là góc tù. Cauchy–Schwarz bảo đảm tỉ số nằm trong $[-1,1]$ nếu tính chính xác.

### 5.3. Bốn phép kiểm tra hình học

| Tính chất | Cách kiểm tra | Điều cần nhớ |
|---|---|---|
| Độ dài | Tính căn bậc hai của tổng bình phương tọa độ | Chuẩn không âm và chỉ bằng không ở véc-tơ không |
| Góc | Chia tích vô hướng cho tích hai chuẩn | Chỉ xác định góc bằng công thức này khi cả hai véc-tơ khác không |
| Trực giao | Kiểm tra tích vô hướng bằng không | Kết luận phụ thuộc tích vô hướng đang dùng |
| Phép chiếu | Kiểm tra phần dư vuông góc với không gian đích | Chiếu lần nữa phải cho cùng kết quả |

### 5.4. Vuông góc không đồng nghĩa độc lập

**Orthogonality** (tính trực giao) là điều kiện tích vô hướng bằng không. **Linear independence** (độc lập tuyến tính) nghĩa là không véc-tơ nào trong tập có thể tạo bởi tổ hợp tuyến tính của các véc-tơ còn lại. Một tập véc-tơ trực giao gồm toàn véc-tơ khác không thì độc lập tuyến tính. Chiều ngược lại không đúng: hai véc-tơ độc lập vẫn có thể tạo góc không vuông.

### 5.5. Phép chiếu và phần dư

**Orthogonal projection** (phép chiếu trực giao) đưa véc-tơ tới điểm gần nhất trên một đường hoặc không gian con theo chuẩn đã chọn. Nếu chiếu $x$ thành $p$ lên không gian $U$, thì $p\in U$ và phần dư $x-p$ vuông góc với mọi véc-tơ trong $U$. Với đường qua gốc có véc-tơ hướng khác không $b$,

$$p=\frac{b^\top x}{b^\top b}b.$$

Ma trận chiếu $P$ còn có tính chất $P^2=P$: sau khi đã chiếu, chiếu tiếp không đổi điểm.

### 5.6. Kiểm tra bằng sơ đồ

```mermaid
flowchart TD
A["Véc-tơ đầu vào"] --> B["Tính tích vô hướng và chuẩn"]
B --> C["Kiểm tra góc và trực giao"]
C --> D["Tính phép chiếu nếu cần"]
D --> E["Kiểm tra phần dư vuông góc"]
E --> F["Ước lượng ảnh hưởng làm tròn"]
```

## 6. Giải thích chi tiết

Chuẩn Euclid trong hai chiều chính là định lý Pythagoras: véc-tơ $(a,b)$ là cạnh huyền của tam giác vuông có hai cạnh $|a|$ và $|b|$. Trong ba chiều, ta áp dụng Pythagoras thêm một lần: độ dài bình phương là tổng ba bình phương tọa độ. Ví dụ, $z=(1,-2,2)$ có chuẩn $\sqrt{1+4+4}=3$.

Bất đẳng thức tam giác nói rằng đi thẳng từ đầu véc-tơ $x$ đến đầu véc-tơ $y$ không dài hơn hành trình ghép độ dời $x$ rồi $y$: $\|x+y\|\leq\|x\|+\|y\|$. Dấu bằng xảy ra khi hai véc-tơ cùng hướng hoặc có một véc-tơ bằng không. Đây là kiểm tra hữu ích: nếu phép tính cho vế trái lớn hơn tổng hai độ dài, thường có lỗi dấu hoặc lỗi số học.

Trực giao và độc lập trả lời hai câu hỏi khác nhau. Vuông góc là quan hệ hình học giữa véc-tơ theo một tích vô hướng. Độc lập là quan hệ về khả năng biểu diễn tuyến tính. Chẳng hạn, $(1,0)$ và $(1,1)$ độc lập trong mặt phẳng vì không phải bội của nhau, nhưng tích vô hướng bằng $1$, nên không vuông góc. Ngược lại, tập gồm véc-tơ không và véc-tơ $(1,0)$ có tích vô hướng bằng không, nhưng tập phụ thuộc tuyến tính vì véc-tơ không luôn tạo ra quan hệ tuyến tính tầm thường.

> [!TIP] Kiểm tra nhanh
> Khi tính góc, hãy tính riêng tích vô hướng và hai bình phương chuẩn trước. Sau đó kiểm tra tỉ số cosin có nằm trong $[-1,1]$ không rồi mới dùng arccos.

Một phép chiếu trực giao là phép chọn điểm gần nhất trong không gian đích. Với đường thẳng, điểm chiếu nằm trên đường nên là một bội của véc-tơ hướng $b$. Phần chênh lệch giữa điểm ban đầu và điểm chiếu phải vuông góc với đường; nếu còn thành phần song song, ta có thể dịch điểm chiếu dọc theo đường để đến gần hơn. Với không gian con nhiều chiều, phần dư phải vuông góc với từng véc-tơ cơ sở.

> [!WARNING] Cảnh báo
> Công thức góc không áp dụng cho véc-tơ không vì chuẩn ở mẫu bằng không. Ngoài ra, phép chiếu trực giao gần nhất phụ thuộc vào tích vô hướng và chuẩn được chọn; đổi cách đo có thể đổi điểm chiếu.

Số học trên máy tính có hữu hạn chữ số. Một góc có thể cho cosin gần $1$ nhưng do làm tròn thành $1.0001$, nằm ngoài miền của arccos. Cách xử lý là giữ độ chính xác đầy đủ trong bước tính, kiểm tra sai lệch nhỏ, rồi giới hạn giá trị tính toán vào $[-1,1]$ khi sai lệch chỉ do làm tròn. Không nên dùng cách này để che một lỗi công thức lớn. Với véc-tơ gần phụ thuộc hoặc gần vuông góc, sai số nhỏ có thể làm kết luận số học thay đổi; cần nêu ngưỡng dung sai thay vì đòi kết quả máy phải đúng tuyệt đối bằng không.

## 7. Ví dụ minh họa

Giả sử một véc-tơ độ dời trên mặt phẳng là $x=(3,2)$ và véc-tơ hướng của một con đường qua gốc là $b=(1,1)$. Ta kiểm tra độ dài, góc giữa hai véc-tơ, rồi chiếu $x$ lên đường.

1. Chuẩn của $x$ là $\sqrt{3^2+2^2}=\sqrt{13}$. Chuẩn của $b$ là $\sqrt{2}$.
2. Tích vô hướng là $x^\top b=3+2=5$. Vì vậy cosin góc là $5/(\sqrt{13}\sqrt{2})=5/\sqrt{26}$, xấp xỉ $0.981$ khi tính tay. Góc xấp xỉ $11.3^\circ$; hai véc-tơ gần cùng hướng.
3. Điểm chiếu là $p=(5/2)(1,1)=(2.5,2.5)$, vì $b^\top b=2$.
4. Phần dư $x-p=(0.5,-0.5)$. Tích vô hướng của phần dư với $b$ bằng $0.5-0.5=0$, nên phần dư vuông góc với đường. Kiểm tra lũy đẳng: chiếu $p$ lên đường cho lại $p$.
5. Khoảng cách từ $x$ tới đường là chuẩn phần dư, $\sqrt{0.5^2+(-0.5)^2}=\sqrt{0.5}$. Nếu hiển thị các số thập phân đã làm tròn ở giữa phép tính, kết quả cuối có thể lệch nhẹ; giữ phân số đến bước cuối giúp tránh tích lũy sai số.

## 8. Thực hành

Cho $u=(2,1,-2)$ và $v=(1,0,2)$ trong không gian ba chiều. Tự làm các việc sau trước khi mở lời giải:

- [ ] Tính $\|u\|_2$ và $\|v\|_2$.
- [ ] Tính $u^\top v$ và kết luận hai véc-tơ có trực giao không.
- [ ] Kiểm tra bất đẳng thức tam giác với $u+v$.
- [ ] Nêu vì sao kết quả góc không cần tính nếu tích vô hướng bằng không, nhưng vẫn cần biết cả hai véc-tơ khác không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $\|u\|_2=\sqrt{4+1+4}=3$ và $\|v\|_2=\sqrt{1+0+4}=\sqrt{5}$. Tích vô hướng $u^\top v=2+0-4=-2$, nên chúng không trực giao. Tổng là $u+v=(3,1,0)$, có chuẩn $\sqrt{10}$. Bất đẳng thức đúng vì $\sqrt{10}\leq 3+\sqrt{5}$. Với dữ kiện này góc không phải góc vuông; nếu tích vô hướng bằng không và hai véc-tơ khác không thì cosin bằng không, nên góc là $90^\circ$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trực giao với độc lập tuyến tính** — tích vô hướng bằng không là quan hệ góc; độc lập hỏi có tổ hợp tuyến tính không tầm thường bằng không hay không.
- **Nhầm phép chiếu với giữ lại tọa độ bất kỳ** — điểm chiếu phải nằm trong không gian đích và phần dư phải vuông góc với không gian đó.
- **Nhầm chuẩn với bình phương chuẩn** — $\|x\|$ có căn, còn $x^\top x$ là bình phương độ dài.
- **Nhầm sai số làm tròn với sai công thức** — sai lệch rất nhỏ gần biên có thể do biểu diễn số; sai lệch lớn cần rà lại phép tính và giả thiết.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả véc-tơ như một độ dời có hướng, rồi nêu một ví dụ trong hai chiều.
2. Hãy giải thích vì sao tích vô hướng giúp nhận ra góc nhọn, vuông hoặc tù.
3. Hãy mô tả điều kiện hình học khiến một điểm là hình chiếu trực giao gần nhất.
4. Hãy nêu một tình huống làm tròn có thể khiến phép tính góc thất bại và cách kiểm tra.

## 11. Câu hỏi ôn tập

### Câu 1

Véc-tơ $w=(2,-1,2)$ trong không gian ba chiều có chuẩn Euclid bằng bao nhiêu?

A. $3$  
B. $5$  
C. $\sqrt{5}$  
D. $9$  

**Đáp án:** A. **Giải thích:** Bình phương chuẩn là $4+1+4=9$, nên chuẩn bằng $3$.

### Câu 2

Hai véc-tơ khác không có tích vô hướng âm. Góc giữa chúng thuộc khoảng nào?

A. Bằng $0^\circ$ chính xác  
B. Lớn hơn $90^\circ$ và không vượt quá $180^\circ$  
C. Bằng $90^\circ$ chính xác  
D. Nhỏ hơn $90^\circ$  

**Đáp án:** B. **Giải thích:** Tích vô hướng âm làm cosin góc âm, tương ứng góc tù trong khoảng đã nêu.

### Câu 3

Cho $a=(1,0)$ và $c=(1,2)$. Nhận định nào đúng?

A. Hai véc-tơ trực giao vì đều có tọa độ thứ nhất bằng $1$  
B. Hai véc-tơ phụ thuộc tuyến tính vì cùng nằm trong mặt phẳng  
C. Hai véc-tơ độc lập tuyến tính nhưng không trực giao  
D. Hai véc-tơ trực giao và độc lập tuyến tính  

**Đáp án:** C. **Giải thích:** Chúng không phải bội của nhau nên độc lập; tích vô hướng bằng $1$, không bằng không.

### Câu 4

Với $x=(1,2)$ và $y=(2,1)$, phát biểu nào đúng? (chọn nhiều)

A. $\|x+y\|_2\leq\|x\|_2+\|y\|_2$  
B. $x^\top y=0$  
C. $\|x\|_2=\|y\|_2$  
D. $x$ và $y$ là véc-tơ phụ thuộc tuyến tính  

**Đáp án:** A, C. **Giải thích:** Bất đẳng thức tam giác luôn đúng; hai chuẩn đều bằng $\sqrt{5}$. Tích vô hướng là $4$, và hai véc-tơ không phải bội của nhau.

### Câu 5

Đúng hay sai: Nếu $p$ là hình chiếu trực giao của $x$ lên không gian con $U$, thì chiếu $p$ lên $U$ lần nữa vẫn được $p$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phép chiếu thỏa $P^2=P$, nên điểm đã nằm trong $U$ không đổi khi chiếu lại.

### Câu 6

Khi tính góc, máy cho tỉ số cosin bằng $1.0001$ do sai số làm tròn rất nhỏ. Cách xử lý hợp lý nhất là gì?

A. Kết luận góc bằng $180^\circ$  
B. Bỏ qua tích vô hướng và đoán góc  
C. Kiểm tra lại phép tính, rồi giới hạn về miền $[-1,1]$ nếu sai lệch chỉ do làm tròn  
D. Đổi dấu một véc-tơ để cosin giảm  

**Đáp án:** C. **Giải thích:** Arccos chỉ nhận đầu vào trong $[-1,1]$; cần xác nhận công thức đúng và sai lệch nhỏ trước khi giới hạn giá trị.

### Câu 7

Vì sao phần dư $x-p$ phải vuông góc với đường thẳng khi $p$ là hình chiếu trực giao của $x$ lên đường đó?

**Đáp án:** Nếu phần dư còn thành phần theo hướng của đường, ta có thể dịch $p$ dọc theo đường để đến gần $x$ hơn. Vuông góc bảo đảm không còn dịch chuyển nào trong đường làm giảm khoảng cách.

## 12. Tóm tắt kiến thức

- Chuẩn Euclid tính độ dài từ tổng bình phương tọa độ; tích vô hướng liên hệ với góc.
- Tích vô hướng bằng không xác định trực giao theo tích vô hướng đang chọn.
- Trực giao và độc lập tuyến tính là hai khái niệm khác nhau.
- Phép chiếu trực giao tạo điểm gần nhất trong không gian đích; phần dư vuông góc với không gian đó.
- Kiểm tra bất đẳng thức tam giác, tính lũy đẳng và miền cosin giúp phát hiện lỗi.
- Giữ độ chính xác trong bước trung gian và chỉ làm tròn khi trình bày kết quả.

## 13. Tài liệu tham khảo

- Toán cho học máy I: Nền tảng
- Mathematics for Machine Learning
- Chuẩn, tích vô hướng và phép chiếu trực giao

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Hình học giải tích](./06-on-tap-hinh-hoc-giai-tich.md) để hệ thống hóa các phép tính và khái niệm hình học trước khi chuyển sang phân rã ma trận.
