---
id: "toan-hoc-may--25"
title: "Xác suất rời rạc, liên tục, quy tắc tổng và quy tắc tích"
description: "Phân biệt xác suất rời rạc và liên tục, rồi vận dụng quy tắc tổng, quy tắc tích và Bayes để suy luận từ dữ liệu."
order: 2
duration: 28
difficulty: beginner
language: vi
tags: ["xac-suat", "phan-phoi", "xac-suat-co-dieu-kien"]
objectives:
  - "So sánh hàm khối xác suất, mật độ xác suất và hàm phân phối tích lũy."
  - "Tính xác suất biên bằng quy tắc tổng và xác suất đồng thời bằng quy tắc tích."
  - "Diễn giải các thành phần của định lý Bayes trong một tình huống cụ thể."
  - "Phân biệt kỳ vọng, trung vị và mode qua ý nghĩa và ví dụ."
prerequisites:
  - "Không gian xác suất, biến cố và biến ngẫu nhiên"
assessment: true
---

# Xác suất rời rạc, liên tục, quy tắc tổng và quy tắc tích

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt cách gán xác suất cho giá trị rời rạc và khoảng liên tục, rồi kết nối phân phối chung, biên và có điều kiện bằng hai quy tắc nền tảng. Các quy tắc ấy giúp mô hình học máy mô tả điều chưa biết và cập nhật suy luận khi có dữ liệu.

## 1. Tổng quan

Khi mô hình dự đoán một nhãn như loại hoa, ta cần xác suất trên một số lựa chọn riêng biệt. Khi mô hình mô tả chiều cao hoặc sai số đo, giá trị có thể nằm trên cả một khoảng nên cách biểu diễn xác suất khác đi. Từ phân phối của nhiều biến, ta có thể bỏ qua biến không quan tâm hoặc kết hợp các biến để tính xác suất. Đây là nền để đọc các mô hình xác suất trong học máy; kỳ vọng, trung vị và mode cũng là những cách tóm tắt phân phối hữu ích.

## 2. Mục tiêu học tập

- [ ] So sánh hàm khối xác suất, mật độ xác suất và hàm phân phối tích lũy.
- [ ] Tính xác suất biên bằng quy tắc tổng và xác suất đồng thời bằng quy tắc tích.
- [ ] Diễn giải các thành phần của định lý Bayes trong một tình huống cụ thể.
- [ ] Phân biệt kỳ vọng, trung vị và mode qua ý nghĩa và ví dụ.

## 3. Kiến thức cần chuẩn bị

Bài này tiếp nối [Không gian xác suất, biến cố và biến ngẫu nhiên](./01-khong-gian-xac-suat-bien-co-va-bien-ngau-nhien.md). Hãy nhớ rằng biến cố là tập các kết quả, còn biến ngẫu nhiên gán một giá trị cho kết quả ngẫu nhiên. Xác suất của toàn bộ không gian bằng $1$; xác suất mỗi biến cố nằm trong đoạn $[0,1]$.

## 4. Thử đoán trước

1. Một biến liên tục có thể có mật độ lớn hơn $1$ mà vẫn là phân phối hợp lệ không?
2. Nếu biết xác suất đồng thời của hai biến, phép tính nào cho ta phân phối của một biến riêng lẻ?
3. Trung bình có luôn là một giá trị “điển hình” tốt khi dữ liệu có ngoại lệ lớn không?

## 5. Kiến thức cốt lõi

### 5.1. Phân phối rời rạc

Biến rời rạc nhận một tập hữu hạn hoặc đếm được các trạng thái. Với biến phân loại (**categorical variable**), các trạng thái không nhất thiết có thứ tự: màu đỏ, xanh, tím là các nhãn khác nhau chứ không phải các số để so sánh lớn nhỏ. Trong học máy, phân phối rời rạc mô tả đặc trưng phân loại như ngành học hoặc nhãn chữ cái trong nhận dạng chữ viết. Chúng còn có thể kết hợp một số phân phối liên tục thành mô hình xác suất.

**Hàm khối xác suất** (**probability mass function**, PMF) gán xác suất cho từng trạng thái: $p(x)=P(X=x)$. Mỗi giá trị không âm, không vượt quá $1$, và tổng trên mọi trạng thái bằng $1$.

### 5.2. Phân phối liên tục

Với biến liên tục, xác suất trên một khoảng được tính bằng tích phân của **hàm mật độ xác suất** (**probability density function**, PDF): $P(a\le X\le b)=\int_a^b f(x)\,dx$. Mật độ không âm và diện tích dưới toàn bộ đường mật độ bằng $1$. Khác với PMF, giá trị mật độ có thể lớn hơn $1$; xác suất là diện tích trên khoảng, không phải chiều cao tại một điểm. Với biến liên tục, xác suất đúng một giá trị là $P(X=x)=0$.

**Hàm phân phối tích lũy** (**cumulative distribution function**, CDF) cho biết $F_X(x)=P(X\le x)$. Với nhiều chiều, $F_X(\mathbf{x})=P(X_1\le x_1,\ldots,X_D\le x_D)$. Có CDF không có PDF tương ứng, vì không phải mọi phân phối đều biểu diễn được bằng một mật độ thông thường.

Trong không gian liên tục, việc xác định tập biến cố cần cẩn thận: tập hợp được chọn phải ổn định dưới phép lấy phần bù, giao và hợp; khái niệm “kích thước” được thay bằng **measure** (độ đo). Số phần tử, độ dài đoạn thẳng và thể tích vùng là các ví dụ độ đo. Một cấu trúc tập hợp quen thuộc phù hợp với các phép toán tập hợp và tô-pô là **Borel σ-algebra**. Đây là nền kỹ thuật; ta thường dùng tích phân mà không cần tự dựng cấu trúc ấy.

### 5.3. Đối chiếu hai kiểu phân phối

| Tính chất | Rời rạc | Liên tục |
|---|---|---|
| Xác suất cơ bản | $P(X=x)=p(x)$ | Tích phân mật độ trên khoảng |
| Chuẩn hóa | Tổng các xác suất bằng $1$ | Tích phân mật độ bằng $1$ |
| Xác suất tại một điểm | Có thể dương | Bằng $0$ |
| Giá trị hàm | PMF không quá $1$ | Mật độ có thể lớn hơn $1$ |

Ví dụ minh họa: biến đều rời rạc $Z$ có ba trạng thái $-1.1, 0.3, 1.5$, mỗi trạng thái có xác suất $1/3$. Con số biểu diễn trạng thái không làm cho chúng có ý nghĩa thứ tự; đây chỉ là nhãn được viết bằng số. Một biến đều liên tục $X$ trên đoạn $[0.9,1.6]$ có mật độ hằng bằng $1/(1.6-0.9)$ trên đoạn đó. Mật độ này lớn hơn $1$, nhưng tích phân trên đoạn vẫn bằng $1$.

### 5.4. Quy tắc tổng và quy tắc tích

**Phân phối chung** $p(x,y)$ mô tả hai biến cùng lúc; **phân phối biên** $p(x)$ chỉ giữ lại biến $X$. **Quy tắc tổng** (còn gọi là phép lấy biên, **marginalization**) loại bỏ biến không quan tâm:

$$p(x)=\sum_y p(x,y)\quad\text{(Y rời rạc)},\qquad p(x)=\int p(x,y)\,dy\quad\text{(Y liên tục).}$$

Với nhiều biến, ta lặp phép cộng hoặc tích phân để giữ biến cần thiết. Ký hiệu $\mathbf{x}_{\setminus i}$ chỉ tất cả thành phần trừ thành phần thứ $i$; do đó $p(x_i)=\int p(\mathbf{x})\,d\mathbf{x}_{\setminus i}$, với tổng thay cho tích phân ở thành phần rời rạc.

**Quy tắc tích** nối phân phối chung với phân phối có điều kiện: $p(x,y)=p(y\mid x)p(x)=p(x\mid y)p(y)$. Nó tách xác suất đồng thời thành xác suất điều kiện nhân xác suất biên.

### 5.5. Bayes và các thống kê tóm tắt

Từ hai cách phân tích phân phối chung, ta có **định lý Bayes**: $p(x\mid y)=p(y\mid x)p(x)/p(y)$. $p(x)$ là **prior** (tiên nghiệm), $p(y\mid x)$ là likelihood (hàm hợp lý, mô tả dữ liệu khi biết trạng thái), $p(x\mid y)$ là posterior (hậu nghiệm), còn $p(y)$ là evidence (bằng chứng hay xác suất biên của dữ liệu). Với biến liên tục, $p(y)=\int p(y\mid x)p(x)\,dx$; với biến rời rạc, dùng tổng. Evidence chuẩn hóa hậu nghiệm và có thể được hiểu là likelihood trung bình theo prior. Bayes đảo chiều suy luận từ dữ liệu quan sát về biến ẩn, nên đôi khi gọi là phép nghịch đảo xác suất. Likelihood là phân phối theo $y$ khi cố định $x$, không phải phân phối theo $x$.

**Kỳ vọng** $\mathbb{E}[g(X)]$ là tổng $\sum_x g(x)p(x)$ ở trường hợp rời rạc hoặc tích phân $\int g(x)p(x)\,dx$ ở trường hợp liên tục. Chọn $g(x)=x$ cho **trung bình**. Với véc-tơ ngẫu nhiên, kỳ vọng được tính theo từng thành phần. **Trung vị** chia phân phối sao cho hai phía có khối lượng xác suất bằng nhau; trong một chiều, có thể hiểu qua điểm CDF đạt $0.5$. **Mode** là trạng thái có tần suất cao nhất (rời rạc) hoặc đỉnh mật độ (liên tục). Phân phối lệch hoặc có đuôi dài khiến trung vị thường gần giá trị điển hình hơn trung bình; trung vị cũng bền hơn trước ngoại lệ. Phân phối có thể có nhiều mode; ở nhiều chiều, việc tìm tất cả mode khó. Trung vị nhiều chiều không đơn giản vì không có một cách sắp thứ tự điểm duy nhất.

## 6. Giải thích chi tiết

Tổng và tích phân đều “cộng dồn” xác suất, nhưng dùng cho kiểu miền khác nhau. Với trạng thái rời rạc, cộng từng ô trong bảng phân phối chung. Với biến liên tục, tích phân trên miền cần gộp. Nếu phân phối chung có nhiều biến, mỗi lần loại một biến bằng tổng hoặc tích phân ta thu được một phân phối biên; chi phí tính toán có thể tăng rất nhanh khi số biến hoặc số trạng thái lớn. Tính chính xác tổng/tích phân nhiều chiều thường là thách thức tính toán đáng kể.

> [!TIP] Mẹo
> Trước khi tính, xác định biến nào cần giữ lại. Biến nào không nằm trong câu hỏi thì cộng hoặc tích phân nó đi.

Quy tắc tích không đòi hỏi hai biến độc lập. Nó chỉ là phép phân tích xác suất chung. Độc lập là điều kiện đặc biệt sẽ được học sâu hơn: khi độc lập, thông tin của biến này không đổi phân phối của biến kia.

> [!WARNING] Cảnh báo
> Đừng đọc chiều của điều kiện ngược lại. $p(y\mid x)$ hỏi về dữ liệu $y$ khi trạng thái $x$ đã biết; Bayes dùng nó cùng prior để suy ra $p(x\mid y)$.

Trong Bayes, prior nên gán xác suất khác không cho mọi trạng thái $x$ còn khả dĩ, kể cả trạng thái hiếm; nếu prior bằng không thì dữ liệu không thể làm hậu nghiệm tăng lên tại trạng thái đó. Hậu nghiệm giữ lại toàn bộ mức độ tin tưởng sau khi quan sát. Chỉ giữ một thống kê như giá trị cực đại hậu nghiệm sẽ làm mất thông tin về độ bất định. Trong quyết định phía sau, phân phối đầy đủ có thể hữu ích hơn một điểm duy nhất, nhất là khi cần tính đến nhiều khả năng.

Một thống kê là hàm xác định của biến ngẫu nhiên. Kỳ vọng tuyến tính: $\mathbb{E}[a g(X)+b h(X)]=a\mathbb{E}[g(X)]+b\mathbb{E}[h(X)]$. Trung bình không đồng nghĩa với trung vị hay mode. Một phân phối hai chiều có thể có hai mode trong khi một phân phối biên chỉ có một mode; trung bình và trung vị của phân phối biên cũng có thể khác nhau. Ví dụ hỗn hợp được mô tả bởi $0.4\,\mathcal{N}(\mu_1,\Sigma_1)+0.6\,\mathcal{N}(\mu_2,\Sigma_2)$ với $\mu_1=(10,0)^\top$, $\Sigma_1=\begin{bmatrix}2&1\\1&0\end{bmatrix}$ và $\mu_2=(0,0)^\top$, $\Sigma_2=\begin{bmatrix}8.4&2.0\\2.0&1.7\end{bmatrix}$ minh họa khả năng phân phối chung hai mode nhưng một biên đơn mode. Ký hiệu Gaussian sẽ được học ở bài sau; các giá trị này chỉ minh họa cấu trúc hỗn hợp, không cần tính mật độ ở đây.

## 7. Ví dụ minh họa

Giả sử một bộ phân loại có hai trạng thái ẩn của ảnh: $X=A$ hoặc $X=B$. Trước khi xem ảnh, mô hình gán $P(A)=0.6$, $P(B)=0.4$. Một dấu hiệu quan sát $Y=1$ có xác suất $P(Y=1\mid A)=0.2$ và $P(Y=1\mid B)=0.5$.

1. Dùng quy tắc tích: $P(A,Y=1)=0.2\times0.6=0.12$; $P(B,Y=1)=0.5\times0.4=0.20$.
2. Dùng quy tắc tổng để lấy evidence: $P(Y=1)=0.12+0.20=0.32$.
3. Dùng Bayes: $P(B\mid Y=1)=0.20/0.32=0.625$.

Dấu hiệu quan sát làm mức tin tưởng vào $B$ tăng từ prior $0.4$ lên posterior $0.625$. Đây là tính tay từ các xác suất giả định trong ví dụ.

## 8. Thực hành

Một cảm biến có hai trạng thái ẩn $S$ và $T$, với $P(S)=0.7$, $P(T)=0.3$. Tín hiệu dương $D$ có xác suất $P(D\mid S)=0.1$ và $P(D\mid T)=0.6$. Tính $P(D)$ rồi tính $P(T\mid D)$.

- [ ] Viết xác suất chung $P(D,S)$ và $P(D,T)$ bằng quy tắc tích.
- [ ] Cộng hai xác suất chung để được $P(D)$.
- [ ] Chia $P(D,T)$ cho $P(D)$ để tìm hậu nghiệm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$P(D,S)=0.1\times0.7=0.07$ và $P(D,T)=0.6\times0.3=0.18$. Vì $S,T$ bao quát hai trạng thái nên quy tắc tổng cho $P(D)=0.07+0.18=0.25$. Do đó $P(T\mid D)=0.18/0.25=0.72$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mật độ với xác suất điểm** — mật độ có thể lớn hơn $1$; xác suất được tính bằng tích phân trên khoảng.
- **Nhầm phân phối chung với phân phối biên** — chung giữ nhiều biến, biên thu được sau khi cộng hoặc tích phân biến khác.
- **Nhầm $p(y\mid x)$ với $p(x\mid y)$** — vế đầu mô tả dữ liệu khi biết trạng thái; vế sau là suy luận trạng thái sau khi thấy dữ liệu.
- **Nhầm trung bình với giá trị điển hình duy nhất** — phân phối lệch, nhiều mode hoặc có ngoại lệ có thể làm trung bình kém đại diện.

## 10. Giải thích bằng lời của bạn

1. Vì sao xác suất tại một điểm của biến liên tục bằng không nhưng xác suất trên một khoảng có thể dương?
2. Hãy mô tả bằng lời việc “lấy biên” khi có hai biến ngẫu nhiên.
3. Trong Bayes, dữ liệu mới kết hợp với hiểu biết ban đầu như thế nào?
4. Khi dữ liệu lệch hoặc có ngoại lệ, bạn sẽ cân nhắc trung vị, trung bình và mode ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Một PMF hợp lệ phải thỏa điều kiện nào?

A. Tổng xác suất trên mọi trạng thái bằng $1$.  
B. Mật độ tại mọi trạng thái phải bằng nhau.  
C. Mỗi trạng thái phải có một thứ tự số tự nhiên.  
D. Xác suất từng trạng thái phải lớn hơn $0$.  

**Đáp án:** A. **Giải thích:** PMF không âm và tổng bằng $1$; xác suất có thể bằng $0$, trạng thái không cần có thứ tự.

### Câu 2

Điều nào đúng về mật độ của biến liên tục?

A. Mật độ luôn là xác suất tại đúng điểm đó.  
B. Mật độ có thể vượt $1$ nếu tích phân toàn miền bằng $1$.  
C. Mật độ phải là số nguyên từ $0$ đến $1$.  
D. Tổng mật độ tại mọi điểm phải bằng $1$.  

**Đáp án:** B. **Giải thích:** Chuẩn hóa áp dụng cho tích phân; xác suất điểm đơn lẻ bằng $0$.

### Câu 3

Cho $p(x,y)$ rời rạc. Công thức nào lấy phân phối biên của $X$?

A. $p(x,y)/p(x)$  
B. $p(y\mid x)p(y)$  
C. $\sum_y p(x,y)$  
D. $\sum_x p(x,y)$  

**Đáp án:** C. **Giải thích:** Cộng trên mọi trạng thái $y$ để loại $Y$ và giữ $X$.

### Câu 4

Định lý Bayes dùng đại lượng nào để chuyển prior thành posterior sau khi quan sát $y$? (chọn nhiều)

A. $p(x)$  
B. $p(y\mid x)$  
C. $p(y)$ ở mẫu số  
D. Chỉ riêng mode của $p(x)$  

**Đáp án:** A, B, C. **Giải thích:** Công thức là $p(x\mid y)=p(y\mid x)p(x)/p(y)$; mode riêng lẻ không đủ.

### Câu 5

Đúng hay sai: Với biến liên tục, mật độ tại một điểm chính là xác suất biến nhận đúng giá trị đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Xác suất tại một điểm bằng không; mật độ là hàm dùng để tích phân trên miền.

### Câu 6

Giả sử một biến có phân phối lệch và một số ngoại lệ lớn. Nhận định nào hợp lý nhất về trung vị?

A. Trung vị luôn trùng mode của mọi phân phối.  
B. Trung vị được tính bằng tổng các giá trị chia cho số quan sát.  
C. Trung vị bắt buộc là một trạng thái có xác suất lớn nhất.  
D. Trung vị có thể phản ánh giá trị điển hình và ít nhạy với ngoại lệ hơn trung bình.  

**Đáp án:** D. **Giải thích:** Trung vị chia khối lượng xác suất làm hai phía và thường bền hơn trước ngoại lệ.

### Câu 7

Kỳ vọng của hàm $g(X)$ được tính như thế nào trong trường hợp rời rạc và liên tục?

**Đáp án:** Trường hợp rời rạc, cộng $g(x)p(x)$ trên mọi trạng thái; trường hợp liên tục, tích phân $g(x)p(x)$ trên miền giá trị. Đây là trung bình có trọng số theo phân phối.

## 12. Tóm tắt kiến thức

- PMF cộng xác suất từng trạng thái; PDF tích phân mật độ trên khoảng, và xác suất điểm của biến liên tục bằng $0$.
- CDF cho xác suất tích lũy đến ngưỡng; không phải CDF nào cũng có PDF.
- Quy tắc tổng lấy phân phối biên; quy tắc tích phân tích chung thành biên nhân có điều kiện.
- Bayes cập nhật prior bằng likelihood, rồi chuẩn hóa bằng evidence để thu được posterior.
- Kỳ vọng là trung bình có trọng số; trung vị và mode tóm tắt phân phối theo những cách khác nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy I: Nền tảng.
- Probability theory; Probability mass function; Probability density function; Cumulative distribution function; Bayes’ theorem.

## 14. Bài học tiếp theo

Tiếp tục với [Bayes, kỳ vọng, phương sai, độc lập và phân phối Gaussian](./03-bayes-ky-vong-phuong-sai-doc-lap-va-phan-phoi.md) để đào sâu các đại lượng tóm tắt, độc lập và phân phối Gaussian.
