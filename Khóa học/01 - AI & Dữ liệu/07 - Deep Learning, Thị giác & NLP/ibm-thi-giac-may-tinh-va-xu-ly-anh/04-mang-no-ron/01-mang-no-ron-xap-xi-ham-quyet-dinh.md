---
id: "ibm-cv--20"
title: "Mạng nơ-ron xấp xỉ hàm quyết định"
description: "Giải thích cách mạng nơ-ron kết hợp các phép biến đổi để biểu diễn ranh giới phân loại phi tuyến và ánh xạ dữ liệu sang không gian dễ phân tách hơn."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "mang-no-ron", "phan-loai-anh"]
objectives:
  - "Giải thích vì sao một hàm tuyến tính có thể không đủ để phân loại dữ liệu phi tuyến."
  - "Mô tả vai trò của trọng số, độ lệch và hàm kích hoạt trong một nơ-ron."
  - "Trình bày các bước lan truyền xuôi của mạng nơ-ron hai lớp đơn giản."
  - "Giải thích cách lớp ẩn tạo biểu diễn giúp lớp đầu ra phân loại dữ liệu."
prerequisites:
  - "Ôn tập: Phân loại ảnh bằng học máy"
assessment: true
---

# Mạng nơ-ron xấp xỉ hàm quyết định

> [!SUMMARY] Tóm tắt nhanh
> Mạng nơ-ron ghép các phép biến đổi tuyến tính với hàm kích hoạt để học một ranh giới phân loại linh hoạt. Ý tưởng này giúp xử lý dữ liệu mà một đường thẳng duy nhất không thể chia đúng.

## 1. Tổng quan

Trong phân loại ảnh, mô hình nhận dữ liệu đầu vào và dự đoán một nhãn, chẳng hạn mèo hoặc chó. Bộ phân loại tuyến tính tạo ranh giới đơn giản; khi các lớp xen kẽ hoặc bao quanh nhau, ranh giới đó không đủ. Mạng nơ-ron giải quyết vấn đề bằng cách học nhiều phép biến đổi liên tiếp, tạo ra biểu diễn mới rồi phân loại trong biểu diễn ấy. Đây là nền tảng cho mạng kết nối đầy đủ và CNN ở các phần tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao một hàm tuyến tính có thể không đủ để phân loại dữ liệu phi tuyến.
- [ ] Mô tả vai trò của trọng số, độ lệch và hàm kích hoạt trong một nơ-ron.
- [ ] Trình bày các bước lan truyền xuôi của mạng nơ-ron hai lớp đơn giản.
- [ ] Giải thích cách lớp ẩn tạo biểu diễn giúp lớp đầu ra phân loại dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đọc [Ôn tập: Phân loại ảnh bằng học máy](../03-phan-loai-anh/09-on-tap-phan-loai-anh-bang-hoc-may.md) để nhớ rằng bộ phân loại ánh xạ đặc trưng đầu vào thành nhãn. Ta cũng cần phân biệt đầu vào $x$, đầu ra dự đoán $\hat{y}$ và nhãn thật $y$. Một ranh giới quyết định là đường hoặc mặt phân chia vùng dự đoán giữa các lớp.

## 4. Thử đoán trước

1. Nếu các điểm lớp 1 nằm ở hai đầu trục số còn lớp 0 nằm ở giữa, một ngưỡng đơn có thể phân loại đúng mọi điểm không?
2. Vì sao nơ-ron cần hàm kích hoạt sau phép tính tuyến tính?
3. Nếu hai giá trị kích hoạt tạo thành hai tọa độ mới, lớp đầu ra có thể làm gì với chúng?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại và hàm quyết định

**Classification** (phân loại) là ánh xạ dữ liệu đầu vào thành nhãn đầu ra. Với bài toán nhị phân, có thể biểu diễn nhãn bằng $y=0$ hoặc $y=1$. Khi vẽ, trục ngang là đầu vào $x$, trục dọc là nhãn: điểm được ánh xạ lên mức 0 hoặc mức 1.

Một **decision function** (hàm quyết định) mô tả quy tắc ánh xạ ấy. **Box function** (hàm hộp) là ví dụ trực giác: trong một vùng xác định của $x$, đầu ra bằng 1; ở ngoài vùng đó, đầu ra bằng 0. Chẳng hạn, một quy tắc có thể gán lớp 1 cho một khoảng ở giữa trục số. Hàm này có cạnh nhảy đột ngột, nên mô hình thực tế thường học một phiên bản mềm hơn rồi áp ngưỡng để chọn nhãn.

Dữ liệu **non-linearly separable** (không phân tách tuyến tính) là dữ liệu không thể chia hoàn hảo bằng một đường thẳng trong 2D, một mặt phẳng trong 3D, hoặc siêu phẳng ở số chiều cao hơn. Trên một chiều, một ranh giới tuyến tính tương đương một ngưỡng; nó chỉ tạo được hai vùng liền nhau. Nếu vùng của một lớp xuất hiện ở hai phía, một ngưỡng duy nhất sẽ bỏ sót ít nhất một phần.

### 5.2. Nơ-ron tuyến tính và kích hoạt

Một nơ-ron bắt đầu bằng **linear transformation** (biến đổi tuyến tính có độ lệch): $z=w\cdot x+b$. Với nhiều đầu vào, $w\cdot x$ là tổng các tích giữa từng trọng số và đầu vào tương ứng. Trọng số $w$ điều chỉnh mức ảnh hưởng; độ lệch $b$ dịch chuyển điểm chuyển tiếp. Các giá trị này được học từ dữ liệu.

Sau đó, **activation function** (hàm kích hoạt) biến đổi $z$. Với **sigmoid** (hàm logistic), đầu ra là $\sigma(z)=1/(1+e^{-z})$, nằm trong khoảng từ 0 đến 1. Đầu ra sau hàm gọi là **activation** (giá trị kích hoạt). Sigmoid thay bước nhảy của ngưỡng cứng bằng chuyển tiếp trơn. Tuy vậy, một nơ-ron sigmoid vẫn chỉ tạo dạng phân chia đơn giản; tại một số vùng, dự đoán có thể sai.

### 5.3. Kết hợp các kích hoạt để tạo ranh giới phi tuyến

Một phép biến đổi tuyến tính đơn lẻ không thể tạo vùng quyết định có nhiều đoạn hoặc hình dạng cong. Nhiều nơ-ron sigmoid có thể tạo các điểm chuyển tiếp khác nhau. Trực giác, một sigmoid tăng có thể bật gần một ranh giới, còn sigmoid khác được trừ đi có thể tắt ở ranh giới kế tiếp; hiệu của chúng tạo một vùng giống “bật trong khoảng, tắt bên ngoài”. Tham số của từng nơ-ron quyết định vị trí và độ dốc của chuyển tiếp.

Đây là cách hiểu về xấp xỉ hàm quyết định, không phải công thức huấn luyện đầy đủ. Mạng thường kết hợp các kích hoạt bằng trọng số và độ lệch ở lớp sau, rồi tạo điểm số hoặc xác suất. Nếu đầu ra xác suất nhị phân là $\hat{y}$, quy tắc ngưỡng thường dùng là $\hat{y}<0.5$ dự đoán 0, còn $\hat{y}\geq0.5$ dự đoán 1.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Hiệu $\sigma(w_1x)-\sigma(w_2x)$ có thể âm và không tự động là xác suất; vì vậy không thể áp ngưỡng 0.5 một cách tổng quát cho hiệu này. Mạng cần lớp đầu ra và cách kết hợp phù hợp, chẳng hạn sigmoid trên điểm số, trước khi diễn giải ngưỡng 0.5 là xác suất nhị phân.

### 5.4. Mạng nơ-ron hai lớp và lan truyền xuôi

Một mạng đơn giản có **hidden layer** (lớp ẩn) gồm hai nơ-ron và **output layer** (lớp đầu ra) gồm một nơ-ron. “Hai lớp” ở đây tính các lớp có tham số, không tính lớp đầu vào. Với đầu vào một chiều, lớp ẩn có thể tính $z_1=w_1x+b_1$, $z_2=w_2x+b_2$, rồi $a_1=\sigma(z_1)$ và $a_2=\sigma(z_2)$. Lớp đầu ra nhận vector $[a_1,a_2]$.

**Forward propagation** (lan truyền xuôi) là tính từ đầu vào đến dự đoán theo thứ tự. Ở dạng tổng quát, $z_3=v_1a_1+v_2a_2+b_3$, rồi $\hat{y}=\sigma(z_3)$. Sau đó áp dụng ngưỡng để lấy nhãn. Ký hiệu $v_1,v_2$ giúp phân biệt trọng số lớp đầu ra với trọng số lớp ẩn.

```mermaid
flowchart LR
X["Đầu vào x"] --> H1["Nơ-ron ẩn 1"]
X --> H2["Nơ-ron ẩn 2"]
H1 --> A1["Kích hoạt a1"]
H2 --> A2["Kích hoạt a2"]
A1 --> O["Nơ-ron đầu ra"]
A2 --> O
O --> Y["Dự đoán y"]
```

Hai kích hoạt $(a_1,a_2)$ xác định một điểm trong **activation space** (không gian kích hoạt) 2D. Lớp đầu ra tuyến tính phân chia mặt phẳng mới bằng một đường. Dù dữ liệu không thể tách bằng đường thẳng trong không gian đầu vào, nó có thể tách được sau khi ánh xạ sang không gian kích hoạt. Màu sắc nhóm trên hình minh họa thường chỉ nhãn, không phải thành phần tính toán.

### 5.5. Nhiều chiều và loại mạng

Với đầu vào nhiều chiều, mỗi nơ-ron lớp ẩn có một trọng số cho mỗi đặc trưng đầu vào, cộng thêm độ lệch. Thêm đầu vào làm tăng số tham số kết nối; thêm nơ-ron cũng làm tăng số tham số. Theo tài liệu khóa học, hồi quy logistic có thể có vài trăm tham số, còn mạng nơ-ron hiện đại có thể có hàng triệu tham số học được. Đây là các mức minh họa về quy mô, không phải giới hạn cố định.

**Feedforward neural network** (mạng nơ-ron truyền thẳng) truyền dữ liệu từ đầu vào qua các lớp đến đầu ra, không có vòng lặp. Mạng kết nối đầy đủ (**fully connected network**) là dạng trong đó mỗi nơ-ron ở một lớp kết nối với mọi nơ-ron của lớp kế tiếp. Mạng có thể nhận dữ liệu 2D, 3D hoặc nhiều chiều; số chiều đầu vào không làm mất đi nguyên tắc lan truyền xuôi.

## 6. Giải thích chi tiết

Vì sao nhiều lớp giúp ích? Mỗi phép tuyến tính riêng lẻ chỉ xoay, co giãn hoặc dịch chuyển không gian và vẫn tạo ranh giới tuyến tính. Hàm kích hoạt tạo tính phi tuyến; nhờ đó, lớp tiếp theo có thể kết hợp các vùng và ranh giới chuyển tiếp linh hoạt hơn. Nếu bỏ toàn bộ hàm kích hoạt giữa các lớp, nhiều phép biến đổi tuyến tính ghép lại vẫn tương đương một phép tuyến tính, nên không giải quyết được giới hạn cơ bản.

Trong ví dụ một chiều, giả sử các mẫu cần nhận diện nằm trong một khoảng, còn các mẫu khác ở hai phía. Một ranh giới bên trái có thể bật một tín hiệu, ranh giới bên phải có thể tắt tín hiệu đó. Lớp ẩn biểu diễn hai chuyển tiếp; lớp sau kết hợp chúng để quyết định mẫu có nằm trong vùng hay không. Trong ảnh, mỗi đầu vào có thể là nhiều giá trị pixel hoặc đặc trưng, nên ranh giới được học trong không gian có nhiều chiều hơn.

> [!TIP] Mẹo đọc mạng
> Lần theo từng nơ-ron: nhân đầu vào với trọng số, cộng độ lệch, áp hàm kích hoạt. Sau đó xem lớp kế tiếp kết hợp các giá trị kích hoạt ra sao. Cách này giúp tránh nhầm trọng số với đầu ra.

> [!WARNING] Cảnh báo về trực giác
> Hai sigmoid chỉ minh họa cách tạo các chuyển tiếp, không bảo đảm mọi dữ liệu phức tạp sẽ được phân loại đúng. Kết quả phụ thuộc cấu trúc mạng, dữ liệu, cách tối ưu và khả năng khái quát; lớp ẩn cũng không tự động khiến mô hình tốt hơn.

Trong bài toán hai chiều, đầu vào là $(x_1,x_2)$ và đầu ra là $\hat{y}$. Nếu quy ước lớp mèo là 0 và chó là 1, dự đoán gần 0 nghiêng về mèo, gần 1 nghiêng về chó. Mạng ánh xạ dữ liệu qua các kích hoạt để các nhóm có thể nằm rõ hơn ở hai phía ranh giới đầu ra. Đây là mục tiêu biểu diễn, chứ không phải bảo đảm tuyệt đối rằng mọi điểm sẽ tách hoàn hảo.

Mạng nơ-ron được huấn luyện bằng cách điều chỉnh tham số để giảm sai khác giữa dự đoán và nhãn. **Gradient descent** (hạ gradient) là một cách cập nhật tham số theo hướng làm giảm hàm mất mát. Bài này tập trung vào cách mạng biểu diễn quy tắc; kỹ thuật huấn luyện chi tiết sẽ được học tiếp. Khi số tham số tăng từ vài trăm lên quy mô hàng triệu như mô tả trong tài liệu khóa học, việc tối ưu và kiểm soát quá khớp càng cần được chú ý.

## 7. Ví dụ minh họa

Giả sử một nhóm điểm một chiều cần phân loại lớp 1 khi nằm giữa hai ranh giới, còn điểm ở ngoài thuộc lớp 0. Một đường thẳng duy nhất không thể cắt trục số thành “ngoài, giữa, ngoài” với vùng giữa là lớp 1.

1. Nơ-ron ẩn thứ nhất dùng $z_1=w_1x+b_1$ và $a_1=\sigma(z_1)$ để tạo chuyển tiếp gần ranh giới trái. Chọn dấu và độ lớn tham số phù hợp sẽ khiến activation tăng khi đi qua ranh giới.
2. Nơ-ron thứ hai tính $z_2=w_2x+b_2$ và $a_2=\sigma(z_2)$ để tạo chuyển tiếp gần ranh giới phải. Hai nơ-ron cung cấp cho lớp sau tín hiệu về vị trí tương đối với mỗi ranh giới.
3. Lớp đầu ra kết hợp $a_1$ và $a_2$ bằng trọng số, độ lệch, rồi sigmoid để tạo $\hat{y}$. Cách kết hợp có thể tạo giá trị cao khi cả hai điều kiện vùng giữa được thỏa.
4. Nếu $\hat{y}=0.72$ trong một phép tính minh họa, ngưỡng 0.5 cho nhãn 1; nếu $\hat{y}=0.31$, nhãn là 0. Các số này chỉ minh họa quy tắc ngưỡng, không phải kết quả thực nghiệm.

Lý do cần lớp ẩn là hai tín hiệu ranh giới giúp biểu diễn một vùng có hai biên. Lớp đầu ra quyết định dựa trên biểu diễn đó, thay vì cố dùng một ngưỡng duy nhất trên đầu vào ban đầu.

## 8. Thực hành

Xét một mạng có một đầu vào $x$ và hai nơ-ron sigmoid ở lớp ẩn. Không cần tìm tham số tối ưu. Hãy mô tả bằng lời cách mạng có thể biểu diễn một vùng lớp 1 nằm giữa hai vùng lớp 0.

- [ ] Viết công thức tuyến tính $z_1,z_2$ có trọng số và độ lệch.
- [ ] Nêu vì sao cần áp sigmoid sau từng giá trị $z$.
- [ ] Mô tả cách lớp đầu ra nhận hai activation và tạo dự đoán.
- [ ] Nêu quy tắc ngưỡng để chuyển dự đoán xác suất thành nhãn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đặt $z_1=w_1x+b_1$ và $z_2=w_2x+b_2$, sau đó tính $a_1=\sigma(z_1)$ và $a_2=\sigma(z_2)$. Hai activation biểu diễn tín hiệu quanh hai ranh giới; lớp đầu ra tính một tổ hợp tuyến tính của chúng rồi áp sigmoid để tạo $\hat{y}$. Với đầu ra xác suất, dự đoán 0 nếu $\hat{y}<0.5$ và dự đoán 1 nếu $\hat{y}\geq0.5$. Dấu và độ lớn tham số cần được học để tổ hợp biểu diễn vùng giữa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàm tuyến tính với toàn bộ mạng** — nơ-ron còn có hàm kích hoạt; chính phi tuyến giúp mạng biểu diễn ranh giới phức tạp.
- **Nhầm activation với nhãn dự đoán** — activation là giá trị trung gian; nhãn thường được tạo sau lớp đầu ra và quy tắc ngưỡng.
- **Nhầm hiệu hai sigmoid với xác suất** — hiệu có thể âm hoặc vượt phạm vi xác suất; cần đầu ra phù hợp trước khi dùng ngưỡng xác suất.
- **Nhầm nhiều chiều đầu vào với nhiều lớp** — số chiều là số đặc trưng, còn lớp là các tầng phép tính trong mạng.

## 10. Giải thích bằng lời của bạn

1. Vì sao một ranh giới tuyến tính không phân loại đúng được dữ liệu có vùng lớp xen kẽ?
2. Trọng số và độ lệch làm thay đổi phép tính của nơ-ron như thế nào?
3. Lớp ẩn biến đầu vào thành không gian kích hoạt ra sao?
4. Vì sao cần hàm kích hoạt phi tuyến giữa các phép biến đổi tuyến tính?

## 11. Câu hỏi ôn tập

### Câu 1

Phân loại có thể được mô tả chính xác nhất là gì?

A. Ánh xạ dữ liệu đầu vào thành nhãn đầu ra  
B. Tạo thêm pixel để tăng độ phân giải ảnh  
C. Sắp xếp mẫu theo thứ tự xuất hiện trong tập dữ liệu  
D. Tính trung bình mọi giá trị đầu vào  

**Đáp án:** A. **Giải thích:** Phân loại gán nhãn cho dữ liệu đầu vào; các lựa chọn còn lại là thao tác khác, không phải định nghĩa phân loại.

### Câu 2

Một tập dữ liệu một chiều có lớp 1 ở hai đầu trục và lớp 0 ở khoảng giữa. Vì sao một ngưỡng duy nhất không thể phân loại hoàn hảo?

A. Vì ngưỡng chỉ dùng được khi đầu vào là ảnh màu  
B. Vì một ngưỡng tạo hai vùng liền nhau, không tạo được hai vùng lớp 1 tách rời  
C. Vì mọi ngưỡng đều yêu cầu ba đầu vào trở lên  
D. Vì nhãn nhị phân không thể dùng trên trục số  

**Đáp án:** B. **Giải thích:** Một ngưỡng chia trục thành hai nửa, trong khi lớp 1 cần xuất hiện ở hai phía tách biệt quanh lớp 0.

### Câu 3

Trong một nơ-ron, biểu thức nào mô tả phép tính tuyến tính có độ lệch?

A. $z=\sigma(x)$  
B. $z=x+b$ và không có trọng số  
C. $z=w\cdot x+b$  
D. $z=y-\hat{y}$  

**Đáp án:** C. **Giải thích:** Nơ-ron kết hợp đầu vào có trọng số rồi cộng độ lệch; sigmoid có thể được áp dụng sau đó.

### Câu 4

Trong mạng có hai nơ-ron ẩn sigmoid, dữ liệu được ánh xạ thành điểm $(a_1,a_2)$. Lớp đầu ra tuyến tính chủ yếu làm gì? (chọn nhiều)

A. Ánh xạ mỗi mẫu thành một điểm có tọa độ là hai activation  
B. Bỏ qua các activation và dùng nhãn làm tọa độ  
C. Thay mọi giá trị activation bằng 0  
D. Tạo đường phân chia trong không gian kích hoạt 2D  

**Đáp án:** A, D. **Giải thích:** Hai activation là tọa độ của mẫu trong không gian mới, nơi lớp đầu ra có thể tạo ranh giới tuyến tính.

### Câu 5

Đúng hay sai: Ghép nhiều lớp tuyến tính mà không có hàm kích hoạt phi tuyến sẽ tạo được ranh giới phi tuyến bất kỳ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép hợp thành các phép tuyến tính vẫn là tuyến tính, nên tự nó không tạo ranh giới phi tuyến.

### Câu 6

Một đầu ra sigmoid được diễn giải là xác suất nhị phân và bằng $0.5$. Theo quy tắc ngưỡng đã nêu, nhãn dự đoán là gì?

A. 0 vì đầu ra chưa lớn hơn 0.5  
B. Không xác định vì sigmoid không có giới hạn  
C. 1 vì đầu ra lớn hơn 0  
D. 1 vì đầu ra bằng hoặc lớn hơn 0.5  

**Đáp án:** D. **Giải thích:** Quy ước gán nhãn 1 khi $\hat{y}\geq0.5$, bao gồm trường hợp bằng đúng 0.5.

### Câu 7

Vì sao mạng nơ-ron có thể xử lý dữ liệu không phân tách tuyến tính trong không gian đầu vào?

**Đáp án:** Mạng dùng các nơ-ron và hàm kích hoạt phi tuyến để tạo biểu diễn mới. Trong không gian kích hoạt, lớp sau có thể tìm ranh giới đơn giản hơn để phân tách các nhóm.

## 12. Tóm tắt kiến thức

- Phân loại ánh xạ dữ liệu đầu vào thành nhãn; hàm hộp minh họa một vùng có nhãn 1 và phần ngoài có nhãn 0.
- Một hàm tuyến tính không đủ cho dữ liệu có cấu trúc phi tuyến.
- Mỗi nơ-ron tính tổng có trọng số và độ lệch, sau đó áp dụng hàm kích hoạt như sigmoid.
- Lớp ẩn ánh xạ dữ liệu sang không gian kích hoạt; lớp đầu ra phân loại trong không gian ấy.
- Mạng truyền thẳng xử lý dữ liệu theo một chiều từ đầu vào tới đầu ra; số chiều và số tham số có thể tăng theo bài toán.

## 13. Tài liệu tham khảo

- Introduction to Computer Vision and Image Processing (IBM), ghi chú học của khóa.
- Hàm sigmoid và hồi quy logistic.
- Mạng truyền thẳng và lan truyền xuôi.

## 14. Bài học tiếp theo

Đọc [Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện](./02-mang-ket-noi-day-du-relu-va-ky-thuat-huan-luyen.md) để tìm hiểu cách xây dựng lớp kết nối đầy đủ, dùng ReLU và huấn luyện tham số hiệu quả.
