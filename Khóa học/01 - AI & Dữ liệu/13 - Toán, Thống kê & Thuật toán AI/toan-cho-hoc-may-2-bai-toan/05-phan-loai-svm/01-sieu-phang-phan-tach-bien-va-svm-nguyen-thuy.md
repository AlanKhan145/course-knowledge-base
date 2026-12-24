---
id: "toan-hoc-may-2--21"
title: "Siêu phẳng phân tách, biên và SVM nguyên thủy"
description: "Giải thích cách biểu diễn bộ phân loại tuyến tính, đo biên và viết bài toán SVM nguyên thủy cho dữ liệu phân tách được."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "svm", "classification", "optimization"]
objectives:
  - "Giải thích cách siêu phẳng và véc-tơ pháp tuyến xác định bộ phân loại nhị phân."
  - "Tính khoảng cách từ điểm đến siêu phẳng và phân biệt hai cách chuẩn hóa biên."
  - "Viết bài toán SVM nguyên thủy cho dữ liệu phân tách tuyến tính."
  - "Vận dụng quy tắc dấu để phân loại và kiểm tra một bộ dữ liệu nhỏ."
prerequisites:
  - "Bài trước: Ôn tập: Ước lượng mật độ bằng GMM"
assessment: true
---

# Siêu phẳng phân tách, biên và SVM nguyên thủy

> [!SUMMARY] Tóm tắt nhanh
> Bài học biểu diễn bộ phân loại nhị phân bằng một siêu phẳng, rồi chọn siêu phẳng có khoảng cách an toàn lớn nhất tới dữ liệu. Cách nhìn hình học này dẫn đến bài toán tối ưu SVM nguyên thủy.

## 1. Tổng quan

Nhiều tác vụ cần dự đoán một trong hai nhãn, chẳng hạn thư cá nhân hay thư rác, hoặc một kết quả kiểm tra dương hay âm. **Binary classification** (phân loại nhị phân) nhận véc-tơ đặc trưng và trả về một trong hai nhãn. SVM xây dựng ranh giới quyết định tuyến tính bằng hình học và tối ưu hóa một hàm mục tiêu. Phương pháp này có nền tảng lý thuyết về tổng quát hóa và thường đạt kết quả tốt trong nhiều ứng dụng, dù chất lượng cụ thể phụ thuộc dữ liệu và cách thiết lập. Bài này là phần mở đầu của module SVM: ta xây nền tảng về siêu phẳng, khoảng cách và biên trước khi học đối ngẫu, kernel và giải số.

## 2. Mục tiêu học tập

- [ ] Giải thích cách siêu phẳng và véc-tơ pháp tuyến xác định bộ phân loại nhị phân.
- [ ] Tính khoảng cách từ điểm đến siêu phẳng và phân biệt hai cách chuẩn hóa biên.
- [ ] Viết bài toán SVM nguyên thủy cho dữ liệu phân tách tuyến tính.
- [ ] Vận dụng quy tắc dấu để phân loại và kiểm tra một bộ dữ liệu nhỏ.

## 3. Kiến thức cần chuẩn bị

Học trước [Ôn tập: Ước lượng mật độ bằng GMM](../04-uoc-luong-mat-do-gmm/05-on-tap-uoc-luong-mat-do-bang-gmm.md). Để theo dõi bài này, cần nhớ tích vô hướng, chuẩn Euclid, phép chiếu trực giao và ý tưởng tối ưu có ràng buộc. Nhãn nhị phân có thể ký hiệu bằng nhiều cặp giá trị; ta dùng $+1$ và $-1$ vì phép nhân nhãn với điểm số giúp viết gọn điều kiện phân loại.

## 4. Thử đoán trước

1. Nếu nhân cả véc-tơ pháp tuyến và hệ số chặn với cùng một số dương, ranh giới hình học có đổi không?
2. Vì sao chỉ yêu cầu phân loại đúng chưa đủ để chọn duy nhất một đường thẳng?
3. Một điểm nằm đúng trên ranh giới sẽ được quy ước dự đoán nhãn nào trong bài này?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán phân loại nhị phân

Cho dữ liệu huấn luyện gồm các cặp $(x_n,y_n)$, trong đó $x_ninmathbb{R}^D$ là véc-tơ đặc trưng và $y_nin{+1,-1}$ là nhãn. Bộ phân loại dự đoán một nhãn từ đầu vào. Dấu “dương” và “âm” chỉ là quy ước số học, không nói lớp nào tốt hay xấu; trong một ứng dụng, lớp cần phát hiện có thể được gán $+1$.

Phân loại khác hồi quy ở kiểu đầu ra: hồi quy dự đoán giá trị liên tục, còn phân loại chọn một lớp rời rạc. Ở đây ta xét bộ phân loại tuyến tính. Nếu dữ liệu không tách được trong không gian ban đầu, một phép biến đổi đặc trưng có thể được xem xét ở các nội dung tiếp theo.

### 5.2. Siêu phẳng và hàm quyết định

Một **hyperplane** (siêu phẳng) trong không gian $D$ chiều là tập affine có số chiều $D-1$. Ta biểu diễn hàm quyết định bằng
$$
f(x)=langle w,xangle+b,
$$
với $winmathbb{R}^D$ và $binmathbb{R}$. Tập điểm thỏa $f(x)=0$ tạo thành siêu phẳng phân tách. Trong hai chiều, siêu phẳng là đường thẳng; trong ba chiều, đó là mặt phẳng.

Véc-tơ $w$ là **normal vector** (véc-tơ pháp tuyến), vuông góc với mọi hướng nằm dọc theo siêu phẳng. Thật vậy, với hai điểm $x_a,x_b$ trên siêu phẳng, ta có
$$
f(x_a)-f(x_b)=langle w,x_a-x_bangle=0.
$$
Do đó véc-tơ nối hai điểm bất kỳ trên siêu phẳng vuông góc với $w$. Hệ số $b$ tịnh tiến ranh giới so với gốc tọa độ.

Quy tắc dự đoán là $+1$ nếu $f(x)geq 0$, và $-1$ nếu $f(x)<0$. Dấu của $f(x)$ cho biết điểm nằm ở phía nào; trị tuyệt đối của nó chưa phải khoảng cách hình học nếu chưa chuẩn hóa theo độ dài $w$.

### 5.3. Điều kiện phân tách

Một điểm huấn luyện được phân loại đúng nếu điểm số cùng dấu với nhãn. Hai điều kiện riêng là $f(x_n)geq0$ khi $y_n=+1$ và $f(x_n)<0$ khi $y_n=-1$. Có thể gộp thành
$$
y_n(langle w,x_nangle+b)geq 0.
$$
Điều kiện này mô tả tính đúng phía, nhưng không yêu cầu điểm cách ranh giới bao xa.

Một tập dữ liệu được gọi là phân tách tuyến tính nếu tồn tại ít nhất một siêu phẳng đặt tất cả điểm dương ở một phía và điểm âm ở phía kia. Thường có nhiều siêu phẳng thỏa điều kiện đó, nên tiêu chí “không sai trên tập huấn luyện” chưa xác định được một nghiệm duy nhất.

### 5.4. Khoảng cách và biên

**Margin** (biên) đo khoảng cách tới những điểm gần ranh giới nhất. Khoảng cách vuông góc từ điểm $x$ đến siêu phẳng $f(x)=0$ là
$$
\frac{|langle w,xangle+b|}{|w|}.
$$
Chia cho $|w|$ là cần thiết vì cùng một ranh giới có thể được viết bằng nhiều hệ số tỷ lệ. Nếu nhân $w,b$ với một số dương, tập nghiệm $f(x)=0$ không đổi, nhưng điểm số thay đổi.

Ta có thể chuẩn hóa $|w|=1$. Khi đó trị tuyệt đối của điểm số chính là khoảng cách có dấu. Muốn mọi điểm cách ranh giới ít nhất $r$, ta yêu cầu
$$
y_n(langle w,x_nangle+b)geq r,qquad |w|=1.
$$
SVM chọn ranh giới làm lớn nhất khoảng cách nhỏ nhất này.

| Góc nhìn | Chuẩn hóa | Ràng buộc dữ liệu | Biên mỗi phía |
|---|---|---|---|
| Chuẩn hóa véc-tơ pháp tuyến | $\Vert w\Vert=1$ | $y_nf(x_n)\geq r$ | $r$ |
| Chuẩn hóa điểm gần nhất | $y_nf(x_n)\geq1$ | $\Vert w\Vert$ được tối ưu | $1/\Vert w\Vert$ |

Ở quy ước thứ hai, khoảng cách giữa hai biên song song là $2/|w|$. Trong quy ước thứ nhất, $r$ là khoảng cách tối thiểu từ siêu phẳng trung tâm đến điểm gần nhất. Hai cách mô tả tương đương sau khi chọn tỷ lệ hệ số thích hợp.

### 5.5. SVM nguyên thủy

**Support vector machine (SVM)** (máy véc-tơ hỗ trợ) trong trường hợp phân tách tuyến tính tìm siêu phẳng có biên lớn nhất. Với chuẩn hóa $|w|=1$, dạng hình học là
$$
max_{w,b,r} r
quad\text{với điều kiện}quad
y_n(langle w,x_nangle+b)geq r, |w|=1, r>0.
$$
Đây là cách viết trực tiếp “tối đa hóa khoảng cách” với ràng buộc dữ liệu ở đúng phía.

Một dạng tương đương thường dùng đặt giá trị hàm quyết định ở điểm gần nhất bằng $1$. Vì $r=1/|w|$, tối đa hóa $r$ tương đương tối thiểu hóa độ dài véc-tơ pháp tuyến. Bài toán SVM nguyên thủy chuẩn là
$$
min_{w,b} \frac{1}{2}|w|^2
quad\text{với điều kiện}quad
y_n(langle w,x_nangle+b)geq1,quad n=1,ldots,N.
$$
Hệ số $1/2$ thuận tiện khi lấy đạo hàm và không làm đổi nghiệm. Dạng này giả định dữ liệu phân tách được; biến nới lỏng và biên mềm sẽ được xét sau.

## 6. Giải thích chi tiết

Tại sao biên lớn lại là tiêu chí hợp lý? Khi ranh giới nằm sát một điểm huấn luyện, thay đổi nhỏ ở dữ liệu hoặc đặc trưng có thể làm điểm đó đổi phía. Ranh giới có khoảng cách dự phòng lớn hơn thường ít nhạy với nhiễu nhỏ quanh các điểm huấn luyện. Đây là trực giác hình học về khả năng tổng quát hóa, không phải bảo đảm rằng mọi tập kiểm tra đều được phân loại đúng.

Tích vô hướng $langle w,xangle$ đo thành phần của $x$ theo hướng pháp tuyến, còn $b$ dịch điểm mốc. Vì thế mọi điểm cùng phía đều có cùng dấu của $f(x)$. Nhưng hệ số $w,b$ không có tỷ lệ cố định: $(w,b)$ và $(cw,cb)$ với $c>0$ cho cùng nhãn dự đoán. Chuẩn hóa loại bỏ sự tùy ý này, giúp khoảng cách có ý nghĩa và bài toán tối ưu có thang đo rõ ràng.

> [!TIP] Kiểm tra dấu
> Trước khi tính khoảng cách, hãy tính $y_nf(x_n)$. Nếu giá trị âm, điểm đang sai phía; nếu bằng không, điểm nằm trên ranh giới; nếu dương, điểm ở đúng phía.

> [!WARNING] Phân tách chưa đủ
> Có thể vẽ vô số đường phân loại đúng một tập huấn luyện phân tách được. Chỉ chọn một đường bất kỳ sẽ bỏ qua độ an toàn của phân loại. SVM dùng biên lớn nhất để đưa ra tiêu chí lựa chọn rõ ràng.

Với chuẩn hóa $|w|=1$, ràng buộc $y_nf(x_n)geq r$ nói mọi điểm cách ranh giới ít nhất $r$. Với chuẩn hóa $y_nf(x_n)geq1$, ta không còn cố định độ dài $w$; phép chia khoảng cách cho $|w|$ khôi phục khoảng cách hình học. Chúng là hai cách chọn thang đo, không phải hai mô hình phân loại khác nhau.

SVM cũng khác cách tiếp cận xác suất như hợp lý cực đại trong mô hình hồi quy hay GMM. Ở đây ta bắt đầu từ một hàm mục tiêu hình học trên dữ liệu huấn luyện, theo tinh thần tối thiểu hóa rủi ro thực nghiệm. Bài toán có thể giải bằng tối ưu hóa, nhưng nhìn chung không có công thức đóng đơn giản cho nghiệm. Bài tiếp theo sẽ đưa các ràng buộc vào đối ngẫu để làm rõ vai trò của những điểm nằm sát biên.

## 7. Ví dụ minh họa

Giả sử một hệ thống phân loại hai nhóm điểm trong mặt phẳng dùng
$$
f(x)=x^{(1)}+x^{(2)}-3,
$$
với $w=(1,1)^\top$ và $b=-3$. Ta xét các điểm $x_A=(2,2)$ mang nhãn $+1$ và $x_B=(0,0)$ mang nhãn $-1$.

1. Ranh giới thỏa $x^{(1)}+x^{(2)}=3$. Véc-tơ pháp tuyến là $(1,1)^\top$, nên hướng dọc theo đường thẳng vuông góc với véc-tơ này.
2. Với $x_A$, $f(x_A)=2+2-3=1$. Điểm có nhãn dương và điểm số dương nên nằm đúng phía. Khoảng cách của nó là $1/sqrt{2}$, vì $|w|=sqrt{2}$.
3. Với $x_B$, $f(x_B)=-3$. Điểm có nhãn âm và điểm số âm nên cũng nằm đúng phía. Khoảng cách là $3/sqrt{2}$.
4. Điểm gần ranh giới nhất trong hai điểm đã xét là $x_A$. Nếu thêm các điểm vào tập dữ liệu, phải kiểm tra toàn bộ; biên của tập bằng khoảng cách nhỏ nhất tới ranh giới. Chưa thể kết luận đường này là SVM tối ưu nếu chưa so sánh các ranh giới khả thi khác.

Lý do phải chia cho $sqrt{2}$ là điểm số đo theo véc-tơ pháp tuyến chưa chuẩn hóa. Nếu thay $w,b$ bằng $2w,2b$, đường ranh giới vẫn vậy và khoảng cách hình học không được phép tăng gấp đôi.

## 8. Thực hành

Xét $f(x)=2x^{(1)}-x^{(2)}-1$, điểm $u=(2,1)$ có nhãn $+1$, và điểm $v=(0,0)$ có nhãn $-1$.

- [ ] Xác định véc-tơ pháp tuyến và phương trình ranh giới.
- [ ] Tính $f(u)$ và $f(v)$, rồi kiểm tra từng nhãn có đúng phía không.
- [ ] Tính khoảng cách từ mỗi điểm đến ranh giới.
- [ ] Nêu điểm gần ranh giới hơn trong hai điểm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Véc-tơ pháp tuyến là $w=(2,-1)^\top$, và ranh giới là $2x^{(1)}-x^{(2)}-1=0$. Ta có $f(u)=2$ và $f(v)=-1$, nên cả hai điểm đều đúng phía theo nhãn. Chuẩn của $w$ là $sqrt{5}$; khoảng cách lần lượt là $2/sqrt{5}$ và $1/sqrt{5}$. Vì vậy $v$ gần ranh giới hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm số với khoảng cách** — $f(x)$ phụ thuộc tỷ lệ của $w,b$; khoảng cách hình học phải chia cho $|w|$.
- **Nhầm véc-tơ pháp tuyến với hướng của ranh giới** — $w$ vuông góc với siêu phẳng, không chạy dọc theo nó.
- **Nhầm nhãn dương với ý nghĩa tốt** — $+1$ chỉ là mã lớp được chọn cho tiện tính toán.
- **Nhầm phân loại đúng với biên lớn** — đúng phía chỉ đảm bảo dấu phù hợp; biên còn xét độ xa của điểm gần nhất.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích siêu phẳng $f(x)=0$ và ý nghĩa hình học của véc-tơ $w$.
2. Vì sao quy tắc dấu của $f(x)$ tạo ra hai lớp?
3. Tại sao công thức khoảng cách cần chia cho $|w|$?
4. Hãy diễn đạt bằng lời bài toán SVM nguyên thủy và nêu giả định dữ liệu phân tách được.

## 11. Câu hỏi ôn tập

### Câu 1

Trong bộ phân loại $f(x)=langle w,xangle+b$, tập điểm nào là ranh giới quyết định?

A. Các điểm có $|x|=1$  
B. Các điểm có $f(x)=0$  
C. Các điểm có nhãn $+1$  
D. Các điểm có tích vô hướng bằng $1$  

**Đáp án:** B. **Giải thích:** Ranh giới là tập nghiệm của phương trình hàm quyết định bằng không; các lựa chọn khác không mô tả ranh giới chung.

### Câu 2

Véc-tơ $w$ trong phương trình siêu phẳng có vai trò nào?

A. Nó vuông góc với siêu phẳng.  
B. Nó luôn là một điểm huấn luyện.  
C. Nó là véc-tơ nối hai điểm gần nhất.  
D. Nó quyết định nhãn dương theo độ dài riêng.  

**Đáp án:** A. **Giải thích:** $w$ là véc-tơ pháp tuyến; các hướng nằm trong siêu phẳng có tích vô hướng với $w$ bằng không.

### Câu 3

Một điểm $x$ mang nhãn $yin{-1,+1}$ được phân loại đúng phía khi điều kiện nào đúng?

A. $y f(x)leq0$  
B. $f(x)=y$  
C. $y f(x)geq0$  
D. $|x|=|w|$  

**Đáp án:** C. **Giải thích:** Tích nhãn với điểm số không âm thể hiện hai giá trị cùng dấu hoặc điểm nằm trên ranh giới.

### Câu 4

Khoảng cách vuông góc từ điểm $x$ đến siêu phẳng $langle w,xangle+b=0$ là công thức nào?

A. $|langle w,xangle+b||w|$  
B. $langle w,xangle+b$  
C. $|x|/|w|$  
D. $|langle w,xangle+b|/|w|$  

**Đáp án:** D. **Giải thích:** Điểm số có dấu được chuẩn hóa bằng độ dài véc-tơ pháp tuyến để thành khoảng cách hình học.

### Câu 5

Chọn tất cả phát biểu đúng về chuẩn hóa biên (chọn nhiều).

A. Nếu $|w|=1$, điểm số có dấu bằng khoảng cách có dấu.  
B. Điều kiện $y_nf(x_n)geq1$ cố định $|w|=1$.  
C. Khi dùng $y_nf(x_n)geq1$, khoảng cách biên mỗi phía là $1/|w|$.  
D. Nhân $w,b$ với số dương làm thay đổi ranh giới hình học.  

**Đáp án:** A, C. **Giải thích:** Chuẩn hóa đơn vị biến điểm số thành khoảng cách; chuẩn hóa tại điểm gần nhất cho khoảng cách $1/|w|$. Điều kiện ở B không cố định chuẩn, và phép nhân dương ở D giữ nguyên tập $f(x)=0$.

### Câu 6

Đúng hay sai: nếu nhân đồng thời $w$ và $b$ với cùng một số dương, ranh giới $f(x)=0$ vẫn giữ nguyên.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phương trình mới chỉ là phương trình cũ nhân với một số khác không, nên tập nghiệm không đổi.

### Câu 7

Vì sao SVM nguyên thủy cho dữ liệu phân tách tuyến tính tối thiểu hóa $\frac12|w|^2$ dưới ràng buộc $y_nf(x_n)geq1$?

**Đáp án:** Với chuẩn hóa điểm gần nhất có điểm số bằng $1$, khoảng cách tới mỗi biên là $1/|w|$. Tối thiểu hóa $\frac12|w|^2$ tương đương tối đa hóa biên hình học.

## 12. Tóm tắt kiến thức

- Bộ phân loại nhị phân tuyến tính dùng $f(x)=langle w,xangle+b$ và dự đoán theo dấu.
- Tập $f(x)=0$ là siêu phẳng; véc-tơ $w$ vuông góc với siêu phẳng.
- Khoảng cách điểm đến siêu phẳng là $|f(x)|/|w|$.
- Biên lớn nhất chọn ranh giới có khoảng cách nhỏ nhất tới dữ liệu lớn nhất.
- SVM nguyên thủy cho dữ liệu phân tách được có dạng tối thiểu hóa $\frac12|w|^2$ với ràng buộc nhãn đúng phía và điểm số ít nhất bằng $1$.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy II: bốn bài toán trung tâm.
- Mathematics for Machine Learning
- Tối ưu hóa lồi và hình học siêu phẳng

## 14. Bài học tiếp theo

Học [Bài toán đối ngẫu và vai trò của các véc-tơ hỗ trợ](./02-bai-toan-doi-ngau-va-vai-tro-cua-cac-vec-to-ho-tro.md) để hiểu cách viết lại bài toán tối ưu và vì sao một số điểm gần biên quyết định ranh giới.
