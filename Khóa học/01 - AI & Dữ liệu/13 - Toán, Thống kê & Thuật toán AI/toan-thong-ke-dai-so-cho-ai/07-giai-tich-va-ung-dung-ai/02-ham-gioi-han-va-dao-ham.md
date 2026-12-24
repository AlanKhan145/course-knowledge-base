---
id: "mathai--29"
title: "Hàm, giới hạn và đạo hàm"
description: "Giải thích hàm và giới hạn, tính đạo hàm một biến và nhiều biến, rồi diễn giải chúng như tốc độ thay đổi và độ nhạy."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["giai-tich", "ham-so", "dao-ham", "hoc-may"]
objectives:
  - "Giải thích hàm một biến, hàm nhiều biến và giới hạn bằng ngôn ngữ trực giác."
  - "Tính đạo hàm bằng định nghĩa đơn giản và vận dụng các quy tắc đạo hàm cơ bản."
  - "So sánh đạo hàm riêng với gradient và diễn giải chúng như tốc độ thay đổi, độ nhạy."
  - "Vận dụng quy tắc dây chuyền để theo dõi sự thay đổi qua các hàm hợp."
prerequisites:
  - "Phép toán ma trận và định thức qua các dạng bài tổng hợp"
assessment: true
---

# Hàm, giới hạn và đạo hàm

> [!SUMMARY] Tóm tắt nhanh
> Hàm mô tả cách đầu ra phụ thuộc vào đầu vào; giới hạn mô tả xu hướng khi đầu vào tiến gần một giá trị, còn đạo hàm đo tốc độ thay đổi tại đó. Các ý này là nền tảng để hiểu độ nhạy của mô hình và cách tối ưu hóa ở những bài tiếp theo.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong dữ liệu, ta thường muốn biết đầu ra thay đổi ra sao khi đầu vào đổi: doanh thu theo giá, xác suất dự đoán theo một đặc trưng, hoặc sai số theo tham số mô hình. Hàm số cho ta ngôn ngữ để biểu diễn quan hệ đó. Giới hạn giúp mô tả hành vi gần một điểm, kể cả khi không thể thay trực tiếp giá trị tại điểm ấy. Đạo hàm biến ý tưởng “thay đổi bao nhiêu” thành một đại lượng có thể tính và dùng để phân tích độ nhạy. Bài này nối đại số tuyến tính ở [Phép toán ma trận và định thức qua các dạng bài tổng hợp](./01-phep-toan-ma-tran-va-dinh-thuc-qua-cac-dang-bai.md) với giải tích nhiều biến và tối ưu hóa.

## 2. Mục tiêu học tập

- [ ] Giải thích hàm một biến, hàm nhiều biến và giới hạn bằng ngôn ngữ trực giác.
- [ ] Tính đạo hàm bằng định nghĩa đơn giản và vận dụng các quy tắc đạo hàm cơ bản.
- [ ] So sánh đạo hàm riêng với gradient và diễn giải chúng như tốc độ thay đổi, độ nhạy.
- [ ] Vận dụng quy tắc dây chuyền để theo dõi sự thay đổi qua các hàm hợp.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Phép toán ma trận và định thức qua các dạng bài tổng hợp](./01-phep-toan-ma-tran-va-dinh-thuc-qua-cac-dang-bai.md). Cần nhớ cách giải phương trình đơn giản, lũy thừa, phân số và cách đọc đồ thị. Một hàm có thể xem như quy tắc nhận đầu vào rồi trả về đầu ra; độ dốc của đường thẳng là mức thay đổi theo phương ngang.

## 4. Thử đoán trước

1. Nếu đầu vào tăng một lượng rất nhỏ, độ dốc tại điểm đó giúp ta ước lượng điều gì?
2. Với hàm có hai đầu vào, có thể có nhiều hướng thay đổi khác nhau không?
3. Nếu một hàm hợp gồm hai bước, sự thay đổi đầu ra phụ thuộc vào những độ dốc nào?

## 5. Kiến thức cốt lõi

### 5.1. Hàm một biến và nhiều biến

**Function** (hàm số) là quy tắc gán một đầu ra cho mỗi đầu vào hợp lệ. Hàm một biến có dạng $y=f(x)$, chẳng hạn $f(x)=x^2$: mỗi giá trị $x$ cho một giá trị $y$. Hàm nhiều biến nhận nhiều đầu vào, ví dụ $z=f(x,y)=x^2+y$; đầu ra phụ thuộc đồng thời vào hai biến.

Trong học máy, đầu vào có thể là các đặc trưng, còn đầu ra là điểm số dự đoán hoặc hàm mất mát. Hàm không nhất thiết là đường cong vẽ được trên mặt phẳng; với nhiều biến, ta thường suy luận bằng công thức, bảng giá trị hoặc các lát cắt.

### 5.2. Giới hạn

**Limit** (giới hạn) mô tả giá trị mà $f(x)$ tiến gần khi $x$ tiến gần $a$, viết là $\lim_{x\to a} f(x)=L$. Ý chính là nhìn xu hướng ở gần $a$, không chỉ thế đúng $x=a$. Chẳng hạn, với $f(x)=(x^2-1)/(x-1)$ khi $x\ne1$, rút gọn được $x+1$, nên khi $x$ tiến gần 1 thì hàm tiến gần 2 dù công thức ban đầu không xác định tại 1.

Giới hạn hai phía tồn tại khi xu hướng từ bên trái và bên phải cùng tiến đến một giá trị hữu hạn. Nếu hai phía khác nhau, giới hạn hai phía không tồn tại. Giới hạn cũng là cách định nghĩa đạo hàm: ta xét độ dốc trung bình trên khoảng ngày càng nhỏ.

### 5.3. Đạo hàm như tốc độ thay đổi

**Derivative** (đạo hàm) của $f$ tại $x$ đo tốc độ thay đổi tức thời theo $x$. Theo định nghĩa:

$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$

Phân số bên trong là độ dốc trung bình giữa hai điểm; cho $h$ tiến về 0 thì ta thu được độ dốc tại một điểm, nếu giới hạn tồn tại. Nếu $f(x)$ là quãng đường theo thời gian, đạo hàm là vận tốc tức thời. Nếu $f(x)$ là dự đoán theo một đặc trưng, đạo hàm cho biết dự đoán nhạy đến mức nào với thay đổi nhỏ của đặc trưng đó.

### 5.4. Quy tắc đạo hàm thường dùng

Với hằng số $c$, $(c)'=0$; với lũy thừa, $(x^n)'=nx^{n-1}$. Đạo hàm của tổng bằng tổng các đạo hàm. Quy tắc tích là $(uv)'=u'v+uv'$, còn quy tắc thương là $(u/v)'=(u'v-uv')/v^2$ khi $v\ne0$.

Một quy tắc đặc biệt quan trọng là **chain rule** (quy tắc dây chuyền). Nếu $y=f(g(x))$, thì $y'=f'(g(x))g'(x)$. Ta nhân tốc độ thay đổi của lớp ngoài theo đầu ra lớp trong với tốc độ thay đổi của lớp trong theo $x$.

### 5.5. Đạo hàm riêng và gradient

Với hàm nhiều biến, **partial derivative** (đạo hàm riêng) theo $x$ đo tốc độ thay đổi khi thay $x$, giữ các biến còn lại cố định. Với $f(x,y)=x^2+3y$, ta có $\partial f/\partial x=2x$ và $\partial f/\partial y=3$.

**Gradient** (gradient, hay véc-tơ gradient) gom các đạo hàm riêng thành một véc-tơ: $\nabla f=(\partial f/\partial x,\partial f/\partial y)$. Gradient chỉ hướng tăng nhanh nhất cục bộ; hướng ngược lại là hướng giảm nhanh nhất. Độ lớn mỗi thành phần biểu thị mức nhạy theo biến tương ứng tại điểm đang xét.

| Khái niệm | Đầu vào thay đổi | Kết quả diễn giải |
|---|---|---|
| Đạo hàm một biến | Một biến $x$ | Tốc độ thay đổi theo $x$ |
| Đạo hàm riêng | Một biến, giữ biến khác cố định | Tốc độ theo một trục |
| Gradient | Xét các biến cùng lúc | Véc-tơ hướng tăng nhanh nhất |

### 5.6. Bản đồ ý tưởng

```mermaid
flowchart TD
A["Đầu vào"] --> B["Hàm số"]
B --> C["Đầu ra"]
B --> D["Giới hạn quanh một điểm"]
D --> E["Đạo hàm tại điểm"]
E --> F["Độ nhạy theo một biến"]
E --> G["Đạo hàm riêng nhiều biến"]
G --> H["Gradient"]
```

## 6. Giải thích chi tiết

Đạo hàm có đơn vị “đơn vị đầu ra trên một đơn vị đầu vào”. Nếu đầu ra là điểm số và đầu vào là một đặc trưng đo bằng đơn vị nào đó, đạo hàm cho biết điểm số ước tính đổi bao nhiêu khi đặc trưng đổi một lượng nhỏ. Đạo hàm dương nghĩa là hàm đang tăng tại vùng đó; âm nghĩa là đang giảm. Đạo hàm gần 0 chỉ nói rằng thay đổi tức thời nhỏ theo hướng đang xét, không khẳng định hàm luôn phẳng hay không thể đổi mạnh ở nơi khác.

> [!TIP] Đọc độ dốc
> Hãy ghi rõ đang thay đổi biến nào và giữ biến nào cố định. Với hàm nhiều biến, hai đạo hàm riêng có thể khác nhau đáng kể.

Đạo hàm là xấp xỉ cục bộ. Khi bước thay đổi lớn, độ dốc tại một điểm có thể dự đoán kém vì đường cong đổi độ dốc. Hàm cũng có thể không có đạo hàm tại điểm gấp khúc hoặc gián đoạn. Ví dụ, $|x|$ có góc nhọn tại 0: độ dốc bên trái là -1, bên phải là 1, nên không có một đạo hàm duy nhất tại đó.

> [!WARNING] Đừng khái quát quá
> Đạo hàm bằng 0 tại một điểm không tự động có nghĩa đó là cực tiểu. Điểm đó có thể là cực đại, điểm yên ngựa trong nhiều chiều, hoặc một điểm phẳng khác.

Quy tắc dây chuyền hữu ích khi phép tính có nhiều tầng. Giả sử đầu vào làm thay đổi một đại lượng trung gian, rồi đại lượng đó làm thay đổi đầu ra. Tác động tổng hợp là tích các tốc độ ở từng tầng. Trong mô hình học máy, phép tính này cho phép truyền ảnh hưởng của hàm mất mát ngược qua nhiều phép biến đổi để biết tham số nào cần điều chỉnh.

## 7. Ví dụ minh họa

Giả sử một mô hình đơn giản có điểm số $s(x)=(2x+1)^2$, trong đó $x$ là một đặc trưng. Ta muốn biết điểm số nhạy thế nào tại $x=1$.

1. Nhận ra hàm gồm lớp trong $g(x)=2x+1$ và lớp ngoài $f(u)=u^2$.
2. Đạo hàm lớp ngoài là $f'(u)=2u$; đạo hàm lớp trong là $g'(x)=2$.
3. Dùng quy tắc dây chuyền: $s'(x)=2(2x+1)\cdot2=4(2x+1)$.
4. Thay $x=1$: $s'(1)=12$. Tính tay, gần điểm này, nếu $x$ tăng một lượng nhỏ $\Delta x$, điểm số tăng xấp xỉ $12\Delta x$.

Giải thích: hệ số 12 là độ dốc cục bộ, không phải mức tăng chính xác cho mọi thay đổi lớn. Đầu ra vốn bằng 9 tại $x=1$, nhưng đạo hàm không phải đầu ra; nó là tốc độ thay đổi đầu ra theo đầu vào.

## 8. Thực hành

Cho $q(x,y)=x^2y+3y$. Hãy tìm hai đạo hàm riêng và gradient tại $(2,1)$, rồi diễn giải mỗi thành phần bằng một câu.

- [ ] Khi lấy đạo hàm theo $x$, giữ $y$ cố định.
- [ ] Khi lấy đạo hàm theo $y$, giữ $x$ cố định.
- [ ] Thay tọa độ $(2,1)$ sau khi đã lấy đạo hàm.
- [ ] Nêu rõ mỗi thành phần là độ nhạy theo biến nào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\partial q/\partial x=2xy$, vì $3y$ không đổi theo $x$. $\partial q/\partial y=x^2+3$. Tại $(2,1)$, gradient là $(4,7)$. Tính tay, gần điểm này, thay đổi nhỏ của $x$ tạo mức đổi xấp xỉ 4 lần lượng đổi đó nếu giữ $y$ cố định; thay đổi nhỏ của $y$ tạo mức đổi xấp xỉ 7 lần lượng đổi đó nếu giữ $x$ cố định.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàm với đạo hàm** — hàm cho giá trị đầu ra, đạo hàm cho tốc độ thay đổi của đầu ra.
- **Nhầm giới hạn với giá trị tại điểm** — giới hạn xét xu hướng gần điểm; giá trị hàm tại điểm có thể khác hoặc không xác định.
- **Nhầm đạo hàm riêng với thay đổi đồng thời** — đạo hàm riêng chỉ thay một biến và giữ các biến khác cố định.
- **Nhầm gradient với một con số** — gradient là véc-tơ gồm các đạo hàm riêng, mỗi thành phần ứng với một biến.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích giới hạn bằng cách mô tả điều gì xảy ra khi đầu vào tiến gần một điểm.
2. Hãy nêu ý nghĩa của dấu dương, dấu âm và giá trị gần 0 của đạo hàm.
3. Hãy giải thích vì sao phải nhân các đạo hàm trong quy tắc dây chuyền.
4. Hãy mô tả gradient của một hàm có hai biến bằng lời và nói mỗi thành phần biểu thị gì.

## 11. Câu hỏi ôn tập

### Câu 1

Đạo hàm $f'(a)$ mô tả điều gì?

A. Giá trị đầu ra $f(a)$ tại điểm $a$  
B. Tốc độ thay đổi tức thời của hàm theo đầu vào tại $a$  
C. Tổng mọi đầu ra của hàm  
D. Khoảng đầu vào mà hàm được xác định  

**Đáp án:** B. **Giải thích:** Đạo hàm là độ dốc cục bộ; $f(a)$ là giá trị hàm, còn tổng và miền xác định là khái niệm khác.

### Câu 2

Với $f(x)=x^3$, đạo hàm là gì?

A. $x^2$  
B. $3x$  
C. $3x^2$  
D. $x^4/4$  

**Đáp án:** C. **Giải thích:** Quy tắc lũy thừa cho $(x^n)'=nx^{n-1}$, nên $(x^3)'=3x^2$.

### Câu 3

Với $r(x)=(x+2)^2$, đạo hàm theo quy tắc dây chuyền là gì?

A. $2(x+2)$  
B. $x+2$  
C. $2x+2$  
D. $(x+2)^2$  

**Đáp án:** A. **Giải thích:** Đạo hàm lớp ngoài là $2(x+2)$ và đạo hàm lớp trong $x+2$ là 1.

### Câu 4

Với $f(x,y)=x^2+5y$, phát biểu nào đúng về đạo hàm riêng theo $x$?

A. Bằng 5 vì $y$ là biến còn lại  
B. Bằng $x^2$ vì bỏ phần chứa $y$  
C. Bằng $2x+5$ vì cộng các hệ số  
D. Bằng $2x$ khi giữ $y$ cố định  

**Đáp án:** D. **Giải thích:** Khi lấy theo $x$, $5y$ là hằng số nên đạo hàm bằng 0.

### Câu 5

Với $p(x,y)=xy+x^2$, thành phần gradient theo $y$ tại $(2,3)$ bằng bao nhiêu?

A. 7  
B. 2  
C. 4  
D. 3  

**Đáp án:** B. **Giải thích:** Đạo hàm riêng theo $y$ là $x$, nên tại $x=2$ thành phần đó bằng 2.

### Câu 6

(chọn nhiều) Phát biểu nào đúng về gradient của hàm khả vi nhiều biến?

A. Gradient gom các đạo hàm riêng thành một véc-tơ.  
B. Mỗi thành phần cho tốc độ theo một biến khi giữ các biến khác cố định.  
C. Gradient luôn bằng giá trị của hàm tại điểm đang xét.  
D. Gradient chỉ có thể xác định khi hàm có đúng hai biến.  

**Đáp án:** A, B. **Giải thích:** Gradient gồm các đạo hàm riêng, một thành phần cho mỗi biến; nó không phải giá trị hàm và áp dụng cho nhiều hơn hai biến.

### Câu 7

Đúng hay sai: nếu đạo hàm tại một điểm bằng 0 thì điểm đó chắc chắn là cực tiểu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đạo hàm bằng 0 chỉ cho biết độ dốc tức thời bằng 0; điểm có thể là cực đại hoặc dạng điểm phẳng khác.

### Câu 8

Giả sử một đầu ra phụ thuộc vào $u=g(x)$, rồi $y=f(u)$. Hãy giải thích ngắn gọn quy tắc dây chuyền cho biết gì.

**Đáp án:** Quy tắc dây chuyền cho tốc độ thay đổi của $y$ theo $x$ bằng tốc độ thay đổi của $f$ theo $u$ nhân với tốc độ thay đổi của $g$ theo $x$. Nhờ vậy ta theo dõi được tác động qua các tầng hàm.

## 12. Tóm tắt kiến thức

- Hàm biểu diễn quan hệ giữa đầu vào và đầu ra; hàm nhiều biến có nhiều đầu vào.
- Giới hạn mô tả xu hướng của hàm khi đầu vào tiến gần một điểm.
- Đạo hàm là giới hạn của độ dốc trung bình khi khoảng thay đổi thu nhỏ.
- Đạo hàm riêng đo tốc độ theo một biến khi giữ các biến khác cố định.
- Gradient gom các đạo hàm riêng; quy tắc dây chuyền nối tốc độ thay đổi qua các tầng hàm.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Math for Data Science
- Calculus: đạo hàm, giới hạn và quy tắc dây chuyền

## 14. Bài học tiếp theo

Tiếp tục với [Tích phân và kỳ vọng liên tục](./03-tich-phan-va-ky-vong-lien-tuc.md) để mở rộng cách mô tả tích lũy và nối giải tích với các đại lượng xác suất liên tục.
