---
id: "toan-hoc-may--24"
title: "Không gian xác suất, biến cố và biến ngẫu nhiên"
description: "Mô tả thí nghiệm bất định bằng không gian xác suất, biến cố và biến ngẫu nhiên, rồi diễn giải phân phối rời rạc cơ bản."
order: 1
duration: 28
difficulty: beginner
language: vi
tags: ["xac-suat", "bien-ngau-nhien", "phan-phoi", "hoc-may"]
objectives:
  - "Giải thích không gian mẫu, họ biến cố và độ đo xác suất bằng ví dụ cụ thể."
  - "Phân biệt kết quả, biến cố, biến ngẫu nhiên và phân phối của biến ngẫu nhiên."
  - "Tính phân phối của biến ngẫu nhiên từ các kết quả và xác suất tương ứng."
  - "So sánh cách diễn giải xác suất Bayes và tần suất, đồng thời phân biệt xác suất với thống kê."
prerequisites:
  - "Ôn tập: Giải tích véc-tơ"
assessment: true
---

# Không gian xác suất, biến cố và biến ngẫu nhiên

> [!SUMMARY] Tóm tắt nhanh
> Bài này xây dựng ngôn ngữ để mô tả một thí nghiệm có kết quả chưa biết: các kết quả có thể xảy ra, những biến cố ta quan tâm và xác suất của chúng. Biến ngẫu nhiên biến kết quả thành đại lượng hữu ích để mô hình hóa dữ liệu và dự đoán trong học máy.

## 1. Tổng quan

Trong học máy, dữ liệu, mô hình và dự đoán đều có thể mang tính bất định. Ta cần biểu diễn bất định bằng toán học để đặt câu hỏi như “mô hình có thể cho nhãn nào?” hoặc “khả năng quan sát một kết quả là bao nhiêu?”. Không gian xác suất cung cấp nền tảng cho cách biểu diễn đó. Biến ngẫu nhiên chuyển các kết quả thô sang một đại lượng quan tâm, còn phân phối mô tả xác suất của các giá trị đại lượng ấy. Các bài tiếp theo sẽ phát triển cách tính xác suất rời rạc, liên tục, kỳ vọng và suy luận Bayes.

## 2. Mục tiêu học tập

- [ ] Giải thích không gian mẫu, họ biến cố và độ đo xác suất bằng ví dụ cụ thể.
- [ ] Phân biệt kết quả, biến cố, biến ngẫu nhiên và phân phối của biến ngẫu nhiên.
- [ ] Tính phân phối của biến ngẫu nhiên từ các kết quả và xác suất tương ứng.
- [ ] So sánh cách diễn giải xác suất Bayes và tần suất, đồng thời phân biệt xác suất với thống kê.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Giải tích véc-tơ](../04-giai-tich-ve-to/06-on-tap-giai-tich-vec-to.md). Bài này không đòi hỏi dùng đạo hàm véc-tơ; chỉ cần đọc được tập hợp, hàm số và phép cộng nhân cơ bản.

Hãy nhớ rằng một hàm có thể nhận đầu vào và trả về đầu ra theo một quy tắc. Một tập con là tập được tạo từ một phần các phần tử của tập lớn hơn. Ta sẽ dùng ý tưởng hàm để định nghĩa biến ngẫu nhiên và ý tưởng tập con để định nghĩa biến cố.

## 4. Thử đoán trước

1. Khi tung hai đồng xu, có bao nhiêu chuỗi kết quả có thứ tự?
2. Nếu hai kết quả khác nhau cùng được biến ngẫu nhiên ánh xạ thành số 1, xác suất của số 1 được tính từ kết quả nào?
3. Xác suất có nghĩa là tần suất đã quan sát, niềm tin hiện tại, hay có thể được hiểu theo cả hai cách?

## 5. Kiến thức cốt lõi

### 5.1. Bất định và xác suất

**Probability** (xác suất) là cách định lượng mức độ có thể xảy ra của một biến cố. Có thể hình dung xác suất như tỷ lệ xuất hiện trong nhiều lần lặp, hoặc như mức độ tin tưởng hợp lý khi ta có thông tin hiện tại. Xác suất dùng để suy luận từ mô hình về những gì có thể xảy ra; thống kê thường đi theo chiều ngược lại, từ quan sát để tìm hiểu quá trình tạo ra dữ liệu.

Logic Boolean phân loại mệnh đề là đúng hoặc sai. Suy luận đời thường còn có mức độ: nếu bạn mình đến muộn, giả thuyết “kẹt xe” trở nên hợp lý hơn “đến đúng giờ”, dù logic không bắt buộc phải chọn một nguyên nhân. Xác suất mở rộng cách biểu đạt nhị phân này bằng các mức độ tin cậy.

Một hệ thống suy luận hợp lý cần biểu diễn mức độ tin cậy bằng số thực, dựa trên quy tắc thường thức và nhất quán. Nhất quán có ba mặt: không mâu thuẫn (cùng một kết luận qua các cách tính hợp lệ phải cho cùng kết quả), trung thực (dùng mọi dữ liệu sẵn có) và tái lập (hai tình huống có cùng trạng thái hiểu biết thì được gán cùng mức độ tin cậy). Định lý Cox–Jaynes cho biết các quy tắc đáp ứng những điều kiện này tương đương quy tắc xác suất, sai khác có thể chỉ là một phép biến đổi đơn điệu.

### 5.2. Không gian xác suất và biến cố

**Probability space** (không gian xác suất) gồm bộ ba $(\Omega, \mathcal{A}, P)$:

- **Sample space** (không gian mẫu) $\Omega$: tập tất cả kết quả có thể của thí nghiệm. Tung hai đồng xu có $\Omega=\{HH, HT, TH, TT\}$, trong đó thứ tự lần tung được giữ lại.
- **Event space** (họ biến cố) $\mathcal{A}$: tập các tập con của $\Omega$ mà ta có thể xác định việc kết quả có thuộc tập đó hay không. Với không gian mẫu hữu hạn, thường lấy mọi tập con, gọi là tập lũy thừa.
- **Probability measure** (độ đo xác suất) $P$: quy tắc gán mỗi biến cố $A\in\mathcal{A}$ một số $P(A)$ trong $[0,1]$, với $P(\Omega)=1$.

Biến cố “có đúng một mặt ngửa” là $\{HT,TH\}$. Kết quả là một phần tử cụ thể như $HT$; biến cố là một tập hợp kết quả. Đây là phân biệt nền tảng để tránh coi một khả năng đơn lẻ và một điều kiện gồm nhiều khả năng là cùng một thứ.

### 5.3. Biến ngẫu nhiên và phân phối

**Random variable** (biến ngẫu nhiên) thực chất là một hàm, không phải một con số tự thay đổi. Ta viết $X: \Omega\to T$, trong đó $T$ là **target space** (không gian đích), chứa các giá trị ta quan tâm. Ví dụ tung hai đồng xu rồi đếm số mặt ngửa: $X(HH)=2$, $X(HT)=1$, $X(TH)=1$, $X(TT)=0$, nên $T=\{0,1,2\}$.

**Probability distribution** (phân phối xác suất), còn gọi là luật phân phối, mô tả xác suất các giá trị của $X$. Với tập $S\subseteq T$, ta lấy tất cả kết quả ban đầu được ánh xạ vào $S$, tức tiền ảnh $X^{-1}(S)=\{\omega\in\Omega:X(\omega)\in S\}$, rồi tính:

$$P_X(S)=P(X\in S)=P(X^{-1}(S)).$$

Vậy xác suất ở không gian đích được “đẩy” từ xác suất của các kết quả ban đầu. Nhiều kết quả có thể cùng ánh xạ vào một giá trị của $X$; khi đó xác suất giá trị ấy là tổng xác suất của các kết quả tương ứng.

### 5.4. Hai cách diễn giải và vai trò trong học máy

**Bayesian interpretation** (cách diễn giải Bayes) xem xác suất là mức độ bất định hoặc niềm tin dựa trên thông tin hiện có. **Frequentist interpretation** (cách diễn giải tần suất) xem xác suất là giới hạn của tỷ lệ xuất hiện khi số lần lặp tiến tới vô hạn. Chúng là hai cách hiểu lớn trong thống kê và học máy; cách phù hợp tùy câu hỏi và mô hình.

**Statistics** (thống kê) thường bắt đầu từ điều đã quan sát để suy ra quá trình tiềm ẩn. Xác suất thường bắt đầu từ mô hình quá trình rồi suy ra kết quả có thể quan sát. Học máy vừa xây dựng mô hình giải thích dữ liệu vừa quan tâm khả năng tổng quát hóa, tức hiệu năng trên những trường hợp tương lai chưa thấy. Do đó xác suất và thống kê cùng đóng vai trò quan trọng.

### 5.5. Phân phối rời rạc và liên tục

Nếu $T$ hữu hạn hoặc đếm được, $X$ là biến ngẫu nhiên rời rạc. **Probability mass function** (hàm khối xác suất, PMF) cho biết $P(X=x)$ tại từng giá trị. Nếu $T$ là liên tục, chẳng hạn $\mathbb{R}$ hoặc $\mathbb{R}^D$, câu hỏi tự nhiên là xác suất một khoảng, như $P(a\le X\le b)$; **cumulative distribution function** (hàm phân phối tích lũy, CDF) cho biết $P(X\le x)$.

| Khái niệm | Đối tượng thường hỏi | Ký hiệu minh họa |
|---|---|---|
| Rời rạc | Xác suất tại một giá trị | $P(X=x)$ |
| Liên tục | Xác suất trong một khoảng hoặc đến ngưỡng | $P(a\le X\le b)$, $P(X\le x)$ |

Một phân phối của một biến là **univariate distribution** (phân phối đơn biến). Phân phối của nhiều biến là **multivariate distribution** (phân phối đa biến), thường viết trạng thái bằng véc-tơ in đậm.

### 5.6. Phân phối chung, biên và có điều kiện

Với hai biến rời rạc $X,Y$, **joint probability** (xác suất chung) $P(X=x_i,Y=y_j)$ là xác suất giao của hai biến cố. Nếu đếm được $n_{ij}$ trường hợp trong tổng $N$ trường hợp, tần suất chung là $n_{ij}/N$. Bảng các xác suất chung là một PMF nhiều chiều.

**Marginal probability** (xác suất biên) của $X=x_i$ bỏ qua giá trị $Y$, bằng tổng theo mọi giá trị $Y$: $P(X=x_i)=\sum_jP(X=x_i,Y=y_j)$. Tương tự, cộng theo mọi giá trị $X$ để lấy biên của $Y$. **Conditional probability** (xác suất có điều kiện) $P(Y=y\mid X=x)$ chỉ xét những trường hợp thỏa $X=x$, rồi hỏi tỷ lệ trong số đó có $Y=y$. Cách viết gọn $p(x,y)$, $p(x)$ và $p(y\mid x)$ thường dựa vào ngữ cảnh; hãy kiểm tra xem ký hiệu đang nói về xác suất chung, biên hay có điều kiện.

## 6. Giải thích chi tiết

Xét phép rút có hoàn lại hai đồng xu từ túi, mỗi lần đồng xu Mỹ ký hiệu $ có xác suất $0.3$, đồng xu Anh ký hiệu £ có xác suất $0.7$. Không gian mẫu có thứ tự gồm $(\$,\$),(\$,£),(£,\$),(£,£)$. Gọi $X$ là số lần rút được $. Khi rút lại đồng xu trước lượt kế, hai lượt độc lập. Phân phối của $X$ là:

| Giá trị $x$ | Kết quả thuộc $X^{-1}(\{x\})$ | Xác suất |
|---|---|---|
| 0 | $(£,£)$ | $0.7\cdot0.7=0.49$ |
| 1 | $(\$,£),(£,\$)$ | $0.3\cdot0.7+0.7\cdot0.3=0.42$ |
| 2 | $(\$,\$)$ | $0.3\cdot0.3=0.09$ |

Các con số tính tay từ xác suất mỗi lượt đã cho. Chúng cộng thành $1$, đúng với điều kiện tổng xác suất trên mọi khả năng bằng một. Hai chuỗi khác nhau cùng cho $X=1$, vì thế cần cộng xác suất của cả hai tiền ảnh, không chỉ lấy một chuỗi.

> [!TIP] Mẹo
> Khi tính xác suất một giá trị của biến ngẫu nhiên, hãy viết tiền ảnh của giá trị đó trước. Việc này giúp không bỏ sót những kết quả khác nhau có cùng đầu ra.

Trong trường hợp hữu hạn, PMF là danh sách xác suất tại các giá trị có thể. Với ví dụ trên, $P(X=0)=0.49$, $P(X=1)=0.42$, $P(X=2)=0.09$. Một biến cố như $X\ge1$ gồm hai giá trị đích, nên xác suất bằng tổng $0.42+0.09$. CDF trả lời câu hỏi tích lũy như $P(X\le1)=0.49+0.42$.

> [!WARNING] Cảnh báo
> Đừng đồng nhất xác suất của một đầu ra với xác suất của một kết quả đơn lẻ. Nếu nhiều kết quả tạo ra cùng đầu ra, phải lấy xác suất của hợp các tiền ảnh.

Mô hình hóa cũng phụ thuộc lựa chọn biến ngẫu nhiên. Cùng thí nghiệm hai lần rút, ta có thể đếm số $, ghi lại loại đồng xu ở lượt đầu, hoặc mã hóa chuỗi thành một giá trị. Không gian mẫu có thể giống nhau trong khi không gian đích và phân phối quan tâm khác nhau. Trong học máy, chọn biến ngẫu nhiên là xác định chính xác đại lượng nào của dữ liệu hoặc dự đoán cần mô tả.

> [!NOTE] Ghi chú
> Không gian mẫu đôi khi được gọi là không gian trạng thái, nhưng “trạng thái” cũng có thể chỉ trạng thái của hệ động lực. Hãy đọc định nghĩa tại chỗ: ở đây $\Omega$ luôn là tập kết quả của thí nghiệm.

## 7. Ví dụ minh họa

Giả sử một bộ phân loại thử dự đoán nhãn cho hai ảnh liên tiếp. Mỗi dự đoán là “mèo” (M) hoặc “khác” (K), và xác suất mỗi nhãn ở mỗi lượt lần lượt là $0.6$ và $0.4$. Giả sử hai lượt độc lập. Đặt $X$ bằng số lần dự đoán “mèo”.

1. Liệt kê không gian mẫu có thứ tự: $\Omega=\{MM,MK,KM,KK\}$. Thứ tự quan trọng vì ta phân biệt lượt đầu và lượt sau.
2. Ánh xạ sang số lần dự đoán mèo: $X(MM)=2$, $X(MK)=1$, $X(KM)=1$, $X(KK)=0$. Do đó $T=\{0,1,2\}$.
3. Tính xác suất đầu ra bằng cách cộng xác suất tiền ảnh. $P(X=2)=0.6^2=0.36$; $P(X=1)=0.6\cdot0.4+0.4\cdot0.6=0.48$; $P(X=0)=0.4^2=0.16$.
4. Kiểm tra: $0.36+0.48+0.16=1$. Nếu cần xác suất có ít nhất một dự đoán mèo, lấy $P(X\ge1)=0.36+0.48=0.84$.

Tính tay này cho thấy xác suất phân phối đầu ra được gom từ xác suất kết quả của thí nghiệm. Nếu không có giả thiết độc lập, các tích ở bước 3 không tự động đúng; cần biết xác suất chung của từng cặp dự đoán.

## 8. Thực hành

Một thiết bị tạo hai ký hiệu liên tiếp, mỗi ký hiệu là A với xác suất $0.2$ và B với xác suất $0.8$. Hai lần độc lập. Đặt $X$ là số ký hiệu A.

- [ ] Viết không gian mẫu có thứ tự.
- [ ] Cho biết không gian đích và ánh xạ các kết quả sang $X$.
- [ ] Tính PMF của $X$ và kiểm tra tổng xác suất.
- [ ] Tính xác suất có ít nhất một ký hiệu A.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Không gian mẫu là $\{AA,AB,BA,BB\}$, không gian đích là $\{0,1,2\}$. Ta có $X(AA)=2$, $X(AB)=X(BA)=1$, $X(BB)=0$. Do độc lập, $P(X=2)=0.2^2=0.04$, $P(X=1)=0.2\cdot0.8+0.8\cdot0.2=0.32$, $P(X=0)=0.8^2=0.64$. Tổng bằng $1$; xác suất ít nhất một A là $0.04+0.32=0.36$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kết quả với biến cố** — kết quả là một phần tử của $\Omega$, còn biến cố là tập các kết quả.
- **Nhầm biến ngẫu nhiên với phân phối** — biến ngẫu nhiên là hàm ánh xạ; phân phối gán xác suất cho các giá trị hoặc tập giá trị của hàm.
- **Nhầm PMF với CDF** — PMF hỏi xác suất tại một giá trị rời rạc; CDF hỏi xác suất tích lũy đến một ngưỡng.
- **Nhầm xác suất biên với có điều kiện** — biên cộng trên biến bị bỏ qua; có điều kiện giới hạn vào các trường hợp đã biết điều kiện.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một thí nghiệm và liệt kê không gian mẫu của nó.
2. Hãy giải thích vì sao biến ngẫu nhiên là một hàm chứ không phải một kết quả bất định.
3. Hãy nêu cách lấy phân phối của biến ngẫu nhiên từ xác suất trên không gian mẫu.
4. Hãy dùng một ví dụ để phân biệt cách hiểu Bayes và cách hiểu tần suất.

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình xác suất, không gian mẫu $\Omega$ là gì?

A. Tập tất cả kết quả có thể của thí nghiệm  
B. Tập các xác suất của từng biến cố  
C. Một hàm đưa kết quả thành số thực  
D. Tập những kết quả đã quan sát trong dữ liệu huấn luyện  

**Đáp án:** A. **Giải thích:** $\Omega$ chứa mọi kết quả có thể; B là các giá trị xác suất, C mô tả một biến ngẫu nhiên, còn D chỉ là một phần quan sát thực tế.

### Câu 2

Với $X: \Omega\to T$, công thức nào cho xác suất biến cố $X\in S$ với $S\subseteq T$?

A. $P_X(S)=P(S)$ bất kể miền của $S$  
B. $P_X(S)=P(\{\omega:X(\omega)\in S\})$  
C. $P_X(S)$ bằng số phần tử của $S$ chia cho $|T|$ trong mọi trường hợp  
D. $P_X(S)=P(\Omega)-P(X\in S)$  

**Đáp án:** B. **Giải thích:** Ta lấy xác suất tiền ảnh của $S$ trong không gian mẫu; A nhầm hai không gian, C chỉ phù hợp dưới giả thiết đều đặc biệt, D là xác suất biến cố bù.

### Câu 3

Với hai lần rút độc lập, xác suất ký hiệu $ xuất hiện ở mỗi lượt là $0.3$. Nếu $X$ đếm số lần xuất hiện ký hiệu $, giá trị nào là $P(X=1)$?

A. $0.09$  
B. $0.49$  
C. $0.42$  
D. $0.30$  

**Đáp án:** C. **Giải thích:** Có hai chuỗi đúng một ký hiệu $, mỗi chuỗi có xác suất $0.3\cdot0.7$; tổng là $0.42$. A là xác suất hai lần đều $, B là không lần nào $, D là xác suất một lượt đơn lẻ.

### Câu 4

Trong bảng xác suất chung của $X,Y$, xác suất biên $P(X=x_i)$ được tính như thế nào? (chọn nhiều)

A. Cộng $P(X=x_i,Y=y_j)$ trên mọi giá trị $y_j$  
B. Chia xác suất chung cho số biến ngẫu nhiên  
C. Cộng $P(X=x_k,Y=y_j)$ trên mọi giá trị $x_k$ và mọi $y_j$, luôn chỉ còn biên của $X$  
D. Lấy tổng các xác suất chung trong hàng hoặc cột ứng với $x_i$, tùy cách sắp bảng  

**Đáp án:** A, D. **Giải thích:** Biên của $X$ thu được bằng cách cộng xác suất chung qua mọi giá trị của $Y$; vị trí hàng hay cột tùy cách bố trí bảng. B không phải phép lấy biên, C cộng cả $X$ lẫn $Y$ thành tổng toàn cục.

### Câu 5

Đúng hay sai: một biến ngẫu nhiên là một hàm ánh xạ kết quả của thí nghiệm vào không gian đích.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Biến ngẫu nhiên được định nghĩa là hàm $X: \Omega\to T$; tên gọi không có nghĩa nó là một biến số tự phát sinh.

### Câu 6

Một biến cố $A$ trong không gian xác suất có xác suất nằm trong khoảng nào?

A. Chỉ có thể bằng $0$ hoặc $1$  
B. Có thể là bất kỳ số thực nào, kể cả số âm  
C. Luôn lớn hơn $1$ khi biến cố phức tạp  
D. Nằm trong $[0,1]$, và xác suất toàn bộ không gian mẫu bằng $1$  

**Đáp án:** D. **Giải thích:** Tiên đề xác suất yêu cầu $0\le P(A)\le1$ và $P(\Omega)=1$; các lựa chọn khác trái với giới hạn này.

### Câu 7

Nêu ngắn gọn sự khác nhau giữa xác suất và thống kê, đồng thời giải thích vì sao học máy cần cả hai.

**Đáp án:** Xác suất bắt đầu từ mô hình quá trình để suy ra kết quả có thể xảy ra, còn thống kê dùng quan sát để tìm hiểu quá trình tạo dữ liệu. Học máy cần cả hai để xây dựng mô hình từ dữ liệu và đánh giá khả năng dự đoán trên trường hợp tương lai.

## 12. Tóm tắt kiến thức

- Không gian xác suất gồm không gian mẫu $\Omega$, họ biến cố $\mathcal{A}$ và độ đo $P$.
- Biến ngẫu nhiên là hàm từ kết quả sang không gian đích; phân phối được tính qua tiền ảnh của các tập giá trị.
- Biến rời rạc thường được mô tả bằng PMF; với biến liên tục, CDF biểu diễn xác suất tích lũy.
- Xác suất chung mô tả giao của các giá trị; xác suất biên cộng qua biến khác, còn xác suất có điều kiện xét trong nhóm đã biết.
- Xác suất có thể diễn giải qua niềm tin hoặc giới hạn tần suất; thống kê suy ngược từ dữ liệu để tìm hiểu quá trình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng.
- Mathematics for Machine Learning — Probability and Distributions.

## 14. Bài học tiếp theo

Tiếp tục với [Xác suất rời rạc, liên tục, quy tắc tổng và quy tắc tích](./02-xac-suat-roi-rac-lien-tuc-quy-tac-tong-va-quy-tac.md) để rèn cách tính xác suất trong các tình huống có nhiều biến cố và biến ngẫu nhiên.
