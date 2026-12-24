---
id: "mathai--30"
title: "Tích phân và kỳ vọng liên tục"
description: "Dùng tích phân để tính diện tích, xác suất và kỳ vọng của biến ngẫu nhiên liên tục, đồng thời kiểm tra các điều kiện cơ bản của hàm mật độ."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "tích-phân", "biến-liên-tục"]
objectives:
  - "Giải thích tích phân xác định như diện tích có dấu và nêu ý nghĩa hình học của nó."
  - "Liệt kê và kiểm tra các điều kiện cơ bản của hàm mật độ xác suất."
  - "Tính xác suất trên một khoảng bằng tích phân của hàm mật độ."
  - "Vận dụng tích phân để tính kỳ vọng của biến ngẫu nhiên liên tục."
prerequisites:
  - "Hàm, giới hạn và đạo hàm"
assessment: true
---

# Tích phân và kỳ vọng liên tục
> [!SUMMARY] Tóm tắt nhanh
> Tích phân cộng dồn những lượng rất nhỏ để cho biết diện tích, xác suất hoặc giá trị trung bình có trọng số. Với biến liên tục, diện tích dưới hàm mật độ cho xác suất, còn tích phân có thêm trọng số giá trị cho kỳ vọng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Đạo hàm mô tả tốc độ thay đổi tức thời; tích phân đi theo chiều ngược lại, cộng dồn thay đổi trên một khoảng. Trong khoa học dữ liệu, tích phân giúp tính diện tích dưới đường cong, xác suất của một khoảng giá trị, và trung bình của biến liên tục. Bài này là bước nối từ hàm và đạo hàm sang xác suất liên tục. Ta sẽ tập trung vào cách đọc công thức và tính toán cơ bản, chưa cần kỹ thuật giải tích nâng cao.

## 2. Mục tiêu học tập
- [ ] Giải thích tích phân xác định như diện tích có dấu và nêu ý nghĩa hình học của nó.
- [ ] Liệt kê và kiểm tra các điều kiện cơ bản của hàm mật độ xác suất.
- [ ] Tính xác suất trên một khoảng bằng tích phân của hàm mật độ.
- [ ] Vận dụng tích phân để tính kỳ vọng của biến ngẫu nhiên liên tục.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Hàm, giới hạn và đạo hàm](./02-ham-gioi-han-va-dao-ham.md). Hai ý cần nhớ: hàm số gán một giá trị đầu ra cho mỗi đầu vào; nguyên hàm là một hàm có đạo hàm bằng hàm đang xét. Khi học xác suất, biến liên tục có thể nhận giá trị trên một khoảng, nên ta thường cần tính xác suất cho khoảng thay vì một điểm đơn lẻ.

## 4. Thử đoán trước
1. Nếu chiều cao của một hình chữ nhật giữ nguyên và chiều rộng tăng gấp đôi, diện tích thay đổi thế nào?
2. Nếu một hàm mật độ nằm cao hơn ở vùng giá trị lớn, điều đó gợi ý gì về xác suất ở vùng đó?
3. Vì sao kỳ vọng cần tính đến cả giá trị và mức độ thường gặp của giá trị ấy?

## 5. Kiến thức cốt lõi

### 5.1. Tích phân xác định là phép cộng dồn
**Definite integral** (tích phân xác định) của hàm $f(x)$ từ $a$ đến $b$, ký hiệu $\int_a^b f(x)\,dx$, cộng dồn đóng góp của hàm trên khoảng đó. Có thể hình dung chia khoảng thành nhiều đoạn nhỏ, dựng các hình chữ nhật hẹp, rồi cộng diện tích có dấu của chúng. Khi các đoạn nhỏ dần, tổng tiến tới tích phân.

Nếu $f(x)\geq 0$ trên $[a,b]$, tích phân bằng diện tích hình phẳng nằm dưới đồ thị $y=f(x)$, phía trên trục hoành và giữa hai đường $x=a$, $x=b$. Nếu đồ thị nằm dưới trục hoành, phần đó đóng góp âm. Vì vậy, diện tích hình học luôn không âm, còn tích phân có thể âm hoặc bằng không do các phần dương và âm triệt tiêu.

### 5.2. Tính tích phân qua nguyên hàm
Nếu $F'(x)=f(x)$ thì $F$ là một nguyên hàm của $f$. Định lý cơ bản của giải tích cho ta:

$$\int_a^b f(x)\,dx=F(b)-F(a).$$

Ta thay cận trên vào nguyên hàm, trừ giá trị nguyên hàm tại cận dưới. Chẳng hạn, $\int_0^2 x\,dx=[x^2/2]_0^2=2$. Đồ thị $y=x$ trên đoạn từ 0 đến 2 tạo thành tam giác có đáy 2 và chiều cao 2, diện tích là $2$; hai cách nhìn khớp nhau.

### 5.3. Mật độ và xác suất
**Probability density function** (hàm mật độ xác suất, viết tắt PDF) mô tả cách xác suất phân bố dọc theo trục giá trị của biến liên tục $X$. Hàm mật độ $f(x)$ cần thỏa mãn hai điều kiện cơ bản:

- $f(x)\geq 0$ trên miền xét.
- Tổng diện tích dưới mật độ trên toàn miền bằng 1: $\int_{-\infty}^{\infty} f(x)\,dx=1$.

Xác suất để $X$ nằm trong khoảng $[a,b]$ là $P(a\leq X\leq b)=\int_a^b f(x)\,dx$, miễn khoảng nằm trong miền xác định hoặc phần ngoài miền có mật độ bằng 0. Chiều cao $f(x)$ không tự nó là xác suất tại điểm $x$; xác suất tích lũy trên khoảng mới là diện tích. Với biến liên tục, xác suất tại đúng một điểm bằng 0, nên $P(a\leq X\leq b)=P(a<X<b)$.

### 5.4. Kỳ vọng là trung bình có trọng số
**Expected value** (kỳ vọng) của biến liên tục $X$ là giá trị trung bình theo phân phối của nó:

$$E[X]=\int_{-\infty}^{\infty}x f(x)\,dx.$$

Mỗi giá trị $x$ được cân theo mật độ tại đó. Các giá trị thường xuất hiện có ảnh hưởng lớn hơn đến trung bình. Kỳ vọng không nhất thiết là một giá trị mà biến thường nhận được; nó là tâm cân bằng theo xác suất. Tổng quát hơn, với hàm $g$, $E[g(X)]=\int_{-\infty}^{\infty}g(x)f(x)\,dx$, nếu tích phân tồn tại.

### 5.5. Bản đồ ý tưởng
```mermaid
flowchart TD
A["Hàm không âm f(x)"] --> B["Tích phân trên toàn miền bằng 1"]
B --> C["Tích phân trên khoảng là xác suất"]
C --> D["Nhân thêm x rồi tích phân là kỳ vọng"]
A --> E["Tích phân của f là diện tích"]
```

## 6. Giải thích chi tiết
Tích phân hữu ích khi lượng cần tính trải liên tục theo trục số. Hãy tưởng tượng đo thời gian chờ: mật độ cho biết vùng thời gian nào có nhiều khối xác suất hơn. Muốn biết xác suất chờ từ 2 đến 4 phút, cộng toàn bộ mật độ trong khoảng đó bằng tích phân. Muốn tính thời gian chờ trung bình, mỗi thời gian được cân theo mức độ có thể xảy ra, tạo thành tích phân $\int x f(x)dx$.

Một mật độ có thể cao hơn 1 tại vài điểm mà vẫn hợp lệ. Điều kiện là mật độ không âm và diện tích toàn phần bằng 1; chiều cao không bị giới hạn ở 1. Đơn vị của mật độ cũng khác đơn vị của xác suất: nếu $x$ đo bằng phút thì $f(x)$ có đơn vị nghịch đảo phút, còn tích phân trên một khoảng là xác suất không có đơn vị.

> [!TIP] Kiểm tra nhanh
> Trước khi tính xác suất, kiểm tra mật độ có không âm và tích phân toàn miền có bằng 1 không. Sau đó lấy đúng cận của khoảng cần hỏi.

> [!WARNING] Cận tích phân
> $\int_a^b f(x)dx$ có dấu theo thứ tự cận. Đổi thành $\int_b^a f(x)dx$ làm kết quả đổi dấu; xác suất không thể âm, nên hãy đặt cận dưới trước cận trên.

Giới hạn quan trọng: kỳ vọng có thể không hữu hạn nếu phần đuôi của phân phối giảm quá chậm. Trong các bài cơ bản, ta thường làm việc với mật độ mà tích phân kỳ vọng tồn tại. Tích phân cũng không tự giải thích nguyên nhân tạo ra dữ liệu; nó chỉ tổng hợp phân phối đã mô hình hóa.

## 7. Ví dụ minh họa
Giả sử thời gian chờ $X$ tính bằng phút có mật độ $f(x)=x/2$ trên $0\leq x\leq2$, và bằng 0 ở ngoài khoảng này. Tính xác suất chờ từ 1 đến 2 phút và kỳ vọng thời gian chờ.

**Bước 1: kiểm tra mật độ.** Trên đoạn $[0,2]$, $x/2\geq0$. Diện tích toàn miền là $\int_0^2 x/2\,dx=[x^2/4]_0^2=1$. Vậy hai điều kiện mật độ được thỏa mãn.

**Bước 2: tính xác suất.**
$$P(1\leq X\leq2)=\int_1^2 x/2\,dx=[x^2/4]_1^2=1-1/4=3/4.$$

Khoảng $[1,2]$ chứa ba phần tư diện tích dưới mật độ, nên xác suất là $0{,}75$.

**Bước 3: tính kỳ vọng.**
$$E[X]=\int_0^2 x(x/2)\,dx=\int_0^2 x^2/2\,dx=[x^3/6]_0^2=8/6=4/3.$$

Theo phép tính tay, thời gian chờ trung bình là $4/3$ phút. Kết quả nằm trong miền khả dĩ từ 0 đến 2 phút; mật độ dồn về phía thời gian chờ lớn nên kỳ vọng lớn hơn trung điểm 1.

## 8. Thực hành
Cho $f(x)=1/3$ trên $0\leq x\leq3$, bằng 0 ở nơi khác. Tính xác suất $X$ nằm từ 1 đến 2 và kỳ vọng $E[X]$.

- [ ] Kiểm tra mật độ không âm.
- [ ] Tính tích phân trên toàn miền để kiểm tra diện tích bằng 1.
- [ ] Tính tích phân từ 1 đến 2.
- [ ] Tính tích phân của $x f(x)$ từ 0 đến 3.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mật độ không âm và $\int_0^3(1/3)dx=1$. Xác suất cần tìm là $\int_1^2(1/3)dx=1/3$. Kỳ vọng là $\int_0^3 x/3\,dx=[x^2/6]_0^3=3/2$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm mật độ với xác suất tại một điểm** — mật độ là chiều cao; xác suất trên khoảng là diện tích tích phân.
- **Nhầm tích phân có dấu với diện tích hình học** — phần dưới trục hoành mang dấu âm, còn diện tích hình học lấy độ lớn.
- **Nhầm kỳ vọng với trung vị hoặc giá trị chắc chắn** — kỳ vọng là trung bình có trọng số, không đảm bảo một quan sát riêng lẻ bằng giá trị đó.
- **Bỏ qua điều kiện chuẩn hóa** — mật độ phải có tích phân toàn miền bằng 1, ngoài việc không âm.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả tích phân xác định bằng hình ảnh các hình chữ nhật hẹp.
2. Vì sao xác suất của một khoảng là diện tích dưới mật độ?
3. Nêu hai điều kiện để một hàm là mật độ xác suất.
4. Giải thích vì sao công thức kỳ vọng có thừa số $x$.

## 11. Câu hỏi ôn tập

### Câu 1
Tích phân xác định $\int_a^b f(x)dx$ có ý nghĩa hình học nào khi $f(x)\geq0$ trên đoạn?

A. Diện tích dưới đồ thị và phía trên trục hoành trong đoạn đó  
B. Độ dốc của tiếp tuyến tại điểm $a$  
C. Giá trị lớn nhất của hàm trên đoạn  
D. Số điểm mà đồ thị cắt trục hoành  

**Đáp án:** A. **Giải thích:** Khi hàm không âm, tích phân bằng diện tích dưới đồ thị trong khoảng; độ dốc là ý nghĩa của đạo hàm, còn hai lựa chọn sau không phải định nghĩa tích phân.

### Câu 2
Điều kiện nào là bắt buộc đối với hàm mật độ $f(x)$?

A. $f(x)$ phải nhỏ hơn hoặc bằng 1 tại mọi điểm  
B. $f(x)$ không âm và tích phân toàn miền bằng 1  
C. $f(x)$ phải tăng trên toàn miền xác định  
D. $f(x)$ phải có giá trị nguyên tại mọi điểm  

**Đáp án:** B. **Giải thích:** Mật độ không âm và có diện tích toàn phần bằng 1; mật độ có thể lớn hơn 1 và không cần tăng hay nhận giá trị nguyên.

### Câu 3
Với biến liên tục có mật độ $f$, xác suất $P(a\leq X\leq b)$ được tính bằng cách nào?

A. $f(a)+f(b)$  
B. $b-a$ bất kể hình dạng mật độ  
C. $\int_a^b f(x)dx$  
D. $\int_{-\infty}^{\infty}x f(x)dx$  

**Đáp án:** C. **Giải thích:** Xác suất trên khoảng là tích phân mật độ trên khoảng đó; D là công thức kỳ vọng, còn A và B bỏ qua phần phân bố.

### Câu 4
Công thức kỳ vọng của biến liên tục $X$ có mật độ $f$ là công thức nào?

A. $\int f(x)dx$ trên một điểm bất kỳ  
B. $\int x^2 f(x)dx$ trong mọi trường hợp  
C. $\int f(x)/x\,dx$ trên toàn miền  
D. $\int_{-\infty}^{\infty}x f(x)dx$  

**Đáp án:** D. **Giải thích:** Kỳ vọng cân mỗi giá trị $x$ theo mật độ $f(x)$; các biểu thức còn lại không phải công thức tổng quát của kỳ vọng.

### Câu 5
Đúng hay sai: Với biến ngẫu nhiên liên tục có mật độ, xác suất để biến nhận đúng một giá trị cụ thể bằng 0.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Một điểm riêng lẻ không có độ rộng nên diện tích dưới mật độ tại điểm đó bằng 0.

### Câu 6
Với $f(x)=1/2$ trên $0\leq x\leq2$ và bằng 0 ngoài đoạn đó, xác suất $P(0{,}5\leq X\leq1{,}5)$ bằng bao nhiêu?

A. $1/4$  
B. $1/2$  
C. $3/4$  
D. $1$  

**Đáp án:** B. **Giải thích:** Tích phân mật độ trên khoảng dài 1 bằng $(1/2)\times1=1/2$; các lựa chọn khác không bằng diện tích hình chữ nhật này.

### Câu 7
Vì sao công thức kỳ vọng liên tục có thừa số $x$ bên cạnh mật độ $f(x)$?

**Đáp án:** Thừa số $x$ giữ lại giá trị đang được tính trung bình, còn $f(x)dx$ biểu thị phần xác suất rất nhỏ gần giá trị đó. Tích phân cộng các đóng góp có trọng số này trên toàn miền.

### Câu 8

Những phát biểu nào đúng về hàm mật độ và tích phân của biến liên tục? (chọn nhiều)

A. Mật độ phải không âm trên miền xác định  
B. Mật độ tại một điểm chính là xác suất biến nhận đúng điểm đó  
C. Tích phân mật độ trên toàn miền bằng 1  
D. Xác suất trên một khoảng bằng tích phân mật độ trên khoảng ấy  

**Đáp án:** A, C, D. **Giải thích:** Mật độ không âm, có tổng diện tích bằng 1, và tích phân trên khoảng cho xác suất; mật độ tại một điểm không phải xác suất tại điểm đó.
## 12. Tóm tắt kiến thức
- Tích phân xác định cộng dồn đóng góp trên một khoảng; khi hàm không âm, nó là diện tích dưới đồ thị.
- Nguyên hàm giúp tính tích phân xác định bằng giá trị tại cận trên trừ giá trị tại cận dưới.
- Hàm mật độ phải không âm và có tích phân toàn miền bằng 1.
- Xác suất trên một khoảng là tích phân mật độ trên khoảng đó; xác suất tại một điểm của biến liên tục bằng 0.
- Kỳ vọng là $\int x f(x)dx$, tức trung bình có trọng số theo phân phối.

## 13. Tài liệu tham khảo
- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Math for Data Science
- Tích phân xác định và định lý cơ bản của giải tích
- Hàm mật độ xác suất và kỳ vọng của biến ngẫu nhiên liên tục

## 14. Bài học tiếp theo
Học tiếp [Gradient descent và liên hệ với học máy](./04-gradient-descent-va-lien-he-voi-hoc-may.md) để thấy đạo hàm và các ý tưởng giải tích hỗ trợ việc tối ưu mô hình.
