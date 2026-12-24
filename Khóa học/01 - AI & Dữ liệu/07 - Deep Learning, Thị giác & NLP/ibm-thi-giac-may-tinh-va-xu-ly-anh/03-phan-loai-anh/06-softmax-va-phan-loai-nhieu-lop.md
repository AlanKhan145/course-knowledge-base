---
id: "ibm-cv--16"
title: "Softmax và phân loại nhiều lớp"
description: "Giải thích cách tạo điểm số cho nhiều lớp, chuyển chúng thành xác suất bằng softmax và huấn luyện bộ phân loại đa lớp."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phan-loai-anh", "softmax", "hoc-may"]
objectives:
  - "Giải thích vai trò của argmax và softmax trong phân loại nhiều lớp."
  - "Tính điểm số tuyến tính và xác suất softmax cho các lớp."
  - "So sánh hồi quy logistic nhị phân, softmax, OvR và OvO."
  - "Mô tả cách cross-entropy và gradient descent huấn luyện mô hình softmax."
prerequisites:
  - "Mini-batch gradient descent và overfitting"
assessment: true
---

# Softmax và phân loại nhiều lớp
> [!SUMMARY] Tóm tắt nhanh
> Bài học mở rộng bộ phân loại tuyến tính từ hai lớp sang nhiều lớp, rồi giải thích cách softmax đổi điểm số thành phân phối xác suất để hỗ trợ dự đoán và huấn luyện.

## 1. Tổng quan
Trong phân loại ảnh, một ảnh đầu vào có thể thuộc một trong nhiều nhãn loại trừ nhau, chẳng hạn mèo, chó hoặc cá. Hồi quy logistic nhị phân phù hợp với câu hỏi có/không, nên cần mở rộng khi ta muốn chọn giữa nhiều lớp. Ta tính một điểm số cho mỗi lớp; lớp có điểm cao nhất là dự đoán. Softmax cung cấp thêm cách diễn giải các điểm số đó thành xác suất, còn cross-entropy giúp đo sai số khi huấn luyện.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của argmax và softmax trong phân loại nhiều lớp.
- [ ] Tính điểm số tuyến tính và xác suất softmax cho các lớp.
- [ ] So sánh hồi quy logistic nhị phân, softmax, OvR và OvO.
- [ ] Mô tả cách cross-entropy và gradient descent huấn luyện mô hình softmax.

## 3. Kiến thức cần chuẩn bị
Nên nhớ nội dung [Mini-batch gradient descent và overfitting](./05-mini-batch-gradient-descent-va-overfitting.md): mô hình tạo dự đoán, tính loss rồi cập nhật tham số qua gradient descent. Trong phân loại, mỗi ảnh thường được biểu diễn thành vector đặc trưng $x$. Phép nhân vô hướng giữa trọng số $w$ và $x$, cộng độ lệch $b$, tạo điểm số tuyến tính $z=w\cdot x+b$.

## 4. Thử đoán trước
1. Nếu ba lớp có điểm số lần lượt là 100, 50 và 2, lớp nào được chọn bằng argmax?
2. Softmax có làm thay đổi lớp đứng đầu khi đổi điểm số thành xác suất không?
3. Vì sao cần một đầu ra riêng cho mỗi lớp trong phân loại mèo, chó và cá?

## 5. Kiến thức cốt lõi

### 5.1. Argmax chọn lớp điểm cao nhất
**Argmax** (chỉ số của giá trị lớn nhất) trả về vị trí của phần tử lớn nhất trong một dãy. Với chỉ số bắt đầu từ 0, $Z=[100,50,2]$ cho $\operatorname{argmax}(Z)=0$, vì 100 lớn nhất. Tương tự, $Z=[3,7,10]$ cho kết quả 2. Argmax chỉ trả về lớp được chọn, không cho biết mức độ tự tin hay xác suất.

### 5.2. Một điểm số cho mỗi lớp
Với ba nhãn $Y=0$ là mèo, $Y=1$ là chó và $Y=2$ là cá, mô hình tuyến tính dùng ba phương trình:

$$z_0=w_0\cdot x+b_0,\quad z_1=w_1\cdot x+b_1,\quad z_2=w_2\cdot x+b_2.$$

Ở đây, $x$ là vector đặc trưng của ảnh; mỗi lớp $k$ có vector trọng số $w_k$ và độ lệch $b_k$. Với $n$ lớp, ta cần $n$ phương trình điểm số. Các hệ số được học từ dữ liệu huấn luyện.

Có thể hình dung một đồ thị tính toán: mỗi nút đầu vào giữ một thành phần của $x$; mỗi nút đầu ra là một điểm $z_k$. Cạnh từ đặc trưng thứ $j$ đến đầu ra lớp $k$ mang trọng số $w_{kj}$. Khi đó $z_k=\sum_j w_{kj}x_j+b_k$. Đây là cách viết tường minh của phép nhân vector và cộng độ lệch.

### 5.3. Vùng quyết định
Mỗi điểm $x$ được đưa đến vùng của lớp có điểm số lớn nhất. Chẳng hạn vùng xanh là nơi $z_0$ lớn nhất, vùng đỏ là nơi $z_1$ lớn nhất, vùng vàng là nơi $z_2$ lớn nhất. Các đường biên quyết định nằm tại nơi hai điểm số cạnh tranh bằng nhau, như $z_0=z_1$, đồng thời không có lớp thứ ba có điểm cao hơn. Vì vậy, “giao điểm giữa các mặt phẳng” nên hiểu là giao tuyến/ranh giới nơi các hàm điểm số bằng nhau, chứ không nhất thiết là một điểm hình học duy nhất.

### 5.4. Từ điểm số đến dự đoán
Quy trình dự đoán đơn giản là tính mọi $z_k$, sau đó áp dụng argmax. Giả sử ảnh mới cho điểm số lớp mèo là 1.2, chó là 2.4, cá là 0.3. Argmax chọn lớp chó vì 2.4 lớn nhất. Các con số này chỉ minh họa cách tính, không phải kết quả đo của mô hình thực tế.

### 5.5. Softmax tạo phân phối xác suất
**Softmax** (hàm chuẩn hóa điểm số thành xác suất) chuyển từng điểm $z_k$ thành giá trị từ 0 đến 1, sao cho tổng các giá trị bằng 1:

$$p_k=\frac{\exp(z_k)}{\sum_{i=0}^{n-1}\exp(z_i)}.$$

Hàm mũ làm điểm số cao có trọng lượng lớn hơn, rồi phép chia chuẩn hóa toàn bộ. “Soft” ở đây nghĩa là kết quả giữ thông tin về mọi lớp thay vì chỉ trả về lớp thắng như argmax. Lớp có xác suất cao nhất thường là lớp dự đoán; vì softmax tăng đơn điệu, nó cũng là lớp có điểm số cao nhất.

### 5.6. So sánh các cách biểu diễn đầu ra

| Cách làm | Đầu ra | Khi hữu ích |
|---|---|---|
| Hồi quy logistic nhị phân | Một xác suất cho lớp 1; xác suất lớp 0 là phần bù | Hai lớp loại trừ nhau |
| Argmax trên điểm số | Chỉ số lớp có điểm cao nhất | Cần chọn nhãn, không cần phân phối xác suất |
| Softmax | Một xác suất cho từng lớp, tổng bằng 1 | Nhiều lớp loại trừ nhau, cần xác suất tương đối |
| OvR | Một bộ phân loại nhị phân cho mỗi lớp đối đầu phần còn lại | Muốn ghép các bộ phân loại nhị phân, thường thấy cùng SVM |
| OvO | Một bộ phân loại cho mỗi cặp lớp | Cách tiếp cận theo từng cặp, thường dùng với SVM |

### 5.7. Huấn luyện
Mô hình softmax thường được huấn luyện bằng **cross-entropy loss** (hàm mất mát entropy chéo), đo mức độ xác suất dự đoán lệch khỏi nhãn đúng. Gradient descent dùng gradient của loss để cập nhật trọng số và độ lệch, tương tự quy trình hồi quy logistic. Trong mini-batch, gradient được ước lượng từ một nhóm ảnh mỗi lần cập nhật. Mục tiêu là tăng xác suất lớp đúng, không phải chỉ tạo điểm số lớn nói chung.

## 6. Giải thích chi tiết
Hồi quy logistic nhị phân tạo một xác suất cho lớp 1; lớp kia có xác suất phần bù. Điều này đủ khi chỉ có hai khả năng. Với ba hay nhiều lớp, một đầu ra riêng cho mỗi lớp cho phép mô hình so sánh các ứng viên trong cùng một lần dự đoán. Điểm số tuyến tính $z_k$ tự nó chưa phải xác suất: có thể âm, lớn hơn 1, và tổng các điểm không bị ràng buộc. Softmax mới thực hiện chuẩn hóa.

Ví dụ tính tay với hai điểm số $z=[0,\ln 3]$: số mũ là $[1,3]$, nên softmax là $[1/4,3/4]$. Tổng bằng 1 và lớp thứ hai thắng. Đây chỉ là phép tính minh họa. Nếu cộng cùng một hằng số vào mọi điểm số, phân phối softmax không đổi vì tử và mẫu cùng được nhân với một hệ số. Trong thực tế, để tránh tràn số khi điểm số lớn, người ta thường trừ điểm lớn nhất trước khi tính số mũ; phép biến đổi này không đổi kết quả.

> [!TIP] Mẹo đọc đầu ra
> Xem argmax để biết nhãn được chọn; xem toàn bộ vector softmax để biết các lớp cạnh tranh ra sao. Xác suất là mức độ tương đối theo mô hình, không tự động bảo đảm mô hình đã được hiệu chỉnh tốt ngoài thực tế.

> [!WARNING] Lưu ý nhãn
> Softmax phù hợp nhất khi mỗi ảnh chỉ có một nhãn đúng trong tập lớp. Nếu một ảnh có thể đồng thời chứa nhiều nhãn đúng, ép các xác suất tổng bằng 1 có thể không phù hợp; khi đó cần cách mô hình hóa đa nhãn khác.

Softmax cũng không phải lựa chọn tốt nhất trong mọi bài toán. Các phương pháp **One-vs-Rest (OvR)** (một lớp đối đầu phần còn lại) tạo một mô hình cho mỗi lớp. Mô hình đó phân biệt lớp đang xét với tất cả lớp khác. **One-vs-One (OvO)** (một đối một) tạo mô hình riêng cho từng cặp lớp. Chúng thường được dùng trong **Support Vector Machine (SVM)** (máy vectơ hỗ trợ), chủ đề tiếp theo. Cách ghép kết quả và chi phí phụ thuộc triển khai; không có một lựa chọn luôn tốt nhất.

## 7. Ví dụ minh họa
Giả sử một hệ thống phân loại ảnh trái cây có ba lớp: táo, cam và chuối. Với một ảnh đã chuyển thành vector đặc trưng $x$, mô hình tính được $z=[1.2,2.4,0.3]$.

1. **Tính điểm:** ba giá trị là kết quả của ba phương trình $w_k\cdot x+b_k$. Mỗi phương trình chấm ảnh theo một lớp.
2. **Chọn trực tiếp:** argmax trả về chỉ số 1 vì 2.4 lớn nhất. Nếu lớp 0 là táo, 1 là cam, 2 là chuối, dự đoán là cam.
3. **Chuẩn hóa:** tính gần đúng bằng tay, $\exp(1.2)\approx3.32$, $\exp(2.4)\approx11.02$, $\exp(0.3)\approx1.35$. Tổng xấp xỉ 15.69, nên xác suất tương ứng xấp xỉ $[0.212,0.702,0.086]$.
4. **Diễn giải:** xác suất lớp cam cao nhất, phù hợp với argmax. Các giá trị là phép tính minh họa đã làm tròn, không phải số liệu thực nghiệm.
5. **Huấn luyện:** nếu nhãn thật là cam, cross-entropy phạt mô hình khi xác suất cam thấp. Gradient descent điều chỉnh các tham số để cải thiện dự đoán trên dữ liệu huấn luyện.

## 8. Thực hành
Cho ba điểm số của ảnh là $z=[0,\ln 2,\ln 5]$, theo thứ tự lớp mèo, chó, cá. Hãy tự xác định lớp argmax, tính softmax bằng tay và giải thích tổng xác suất.

- [ ] Tìm chỉ số argmax và ánh xạ sang tên lớp.
- [ ] Tính số mũ của từng điểm số.
- [ ] Chia từng số mũ cho tổng để có xác suất.
- [ ] Kiểm tra tổng xác suất bằng 1.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Các số mũ là $[1,2,5]$, tổng là 8. Softmax là $[1/8,2/8,5/8]$, tức $[0.125,0.25,0.625]$. Argmax là chỉ số 2 nên dự đoán là cá. Tổng xác suất bằng $(1+2+5)/8=1$.

</details>

## 9. Những lỗi thường gặp
- **Nhầm điểm số với xác suất** — $z_k$ có thể là số bất kỳ; chỉ sau softmax mới thành các giá trị không âm có tổng bằng 1.
- **Nhầm argmax với softmax** — argmax chọn một chỉ số; softmax trả vector xác suất cho mọi lớp.
- **Nhầm lớp có điểm lớn nhất với lớp có điểm nhỏ nhất** — quy tắc dự đoán là chọn điểm lớn nhất, không phải điểm gần 0 nhất.
- **Nhầm xác suất cao với độ chắc chắn tuyệt đối** — softmax biểu diễn mức độ tương đối do mô hình đưa ra, không chứng minh ảnh chắc chắn thuộc lớp đó.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả argmax bằng lời và nêu thông tin mà nó không cung cấp.
2. Vì sao mỗi lớp cần một phương trình điểm số riêng?
3. Hãy giải thích softmax biến các điểm số thành xác suất như thế nào.
4. Khi nào bạn cân nhắc OvR hoặc OvO thay vì softmax?

## 11. Câu hỏi ôn tập

### Câu 1
Với $Z=[3,7,10]$ và chỉ số bắt đầu từ 0, argmax trả về gì?

A. Chỉ số 2, vì phần tử thứ ba có giá trị lớn nhất.  
B. Chỉ số 1, vì 7 gần trung bình hơn hai số kia.  
C. Giá trị 10, vì argmax trả về chính giá trị lớn nhất.  
D. Một vector xác suất có tổng bằng 1.  

**Đáp án:** A. **Giải thích:** Phần tử lớn nhất là 10 ở chỉ số 2; argmax trả về chỉ số, không phải giá trị hay phân phối.

### Câu 2
Trong bộ phân loại tuyến tính ba lớp, mỗi điểm số $z_k$ thường được tính thế nào?

A. Bằng tổng các xác suất của mọi lớp rồi chia cho số lớp.  
B. Bằng $w_k\cdot x+b_k$, với trọng số và độ lệch riêng cho lớp $k$.  
C. Bằng cách lấy argmax của vector đầu vào trước khi đọc ảnh.  
D. Bằng hiệu giữa nhãn thật và nhãn dự đoán trong mọi trường hợp.  

**Đáp án:** B. **Giải thích:** Mỗi lớp có một hàm tuyến tính riêng để chấm vector đặc trưng đầu vào.

### Câu 3
Với các điểm số $[0,\ln 3]$, softmax cho kết quả nào?

A. $[0,1]$, vì điểm số 0 luôn có xác suất 0.  
B. $[3/4,1/4]$, vì lớp đầu tiên được xét trước.  
C. $[1/4,3/4]$, vì số mũ là 1 và 3 rồi chuẩn hóa theo tổng 4.  
D. $[1,3]$, vì softmax chỉ tính hàm mũ mà không chuẩn hóa.  

**Đáp án:** C. **Giải thích:** Số mũ của hai điểm là 1 và 3; chia cho tổng 4 được $1/4$ và $3/4$.

### Câu 4
Phát biểu nào mô tả đúng sự khác nhau giữa hồi quy logistic nhị phân và softmax đa lớp?

A. Hồi quy logistic nhị phân cho một xác suất lớp 1; softmax cho xác suất của mọi lớp.  
B. Hồi quy logistic chỉ tạo điểm số nguyên, còn softmax chỉ tạo điểm số âm.  
C. Softmax chỉ có thể phân loại hai lớp, còn logistic luôn hỗ trợ mọi số lớp.  
D. Hai phương pháp đều chỉ trả về tên lớp, không có đầu ra xác suất.  

**Đáp án:** A. **Giải thích:** Với hai lớp, xác suất lớp còn lại là phần bù; softmax đa lớp tạo vector xác suất cho các lớp.

### Câu 5
Với ba lớp loại trừ nhau, phát biểu nào về argmax và softmax là đúng?

A. Softmax trả một chỉ số, còn argmax trả xác suất cho từng lớp.  
B. Hai phương pháp đều trả vector xác suất có tổng bằng 1.  
C. Argmax chọn lớp điểm cao nhất; softmax chuẩn hóa điểm số thành vector xác suất.  
D. Argmax chỉ dùng được khi điểm số đã là xác suất.  

**Đáp án:** C. **Giải thích:** Argmax chọn chỉ số thắng cuộc; softmax giữ thông tin mọi lớp dưới dạng xác suất.

### Câu 6
Một hệ phân loại dùng cả OvR và OvO làm các bộ phân loại theo lớp hoặc cặp lớp (chọn nhiều). Đặc điểm nào đúng?

A. OvR tạo một mô hình cho mỗi lớp, phân biệt lớp đó với phần còn lại.  
B. OvO tạo một mô hình cho từng cặp lớp cần so sánh.  
C. Cả hai phương pháp đều bắt buộc chỉ có đúng hai lớp trong dữ liệu.  
D. Các phương pháp này thường được dùng cùng SVM.  

**Đáp án:** A, B, D. **Giải thích:** OvR tách từng lớp khỏi phần còn lại, OvO xét các cặp, và cả hai thường được dùng trong SVM.

### Câu 7
Đúng hay sai: Vì tổng xác suất softmax bằng 1, xác suất lớn nhất bảo đảm mô hình đã được hiệu chỉnh hoàn hảo trên mọi ảnh thực tế.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tổng bằng 1 là tính chất chuẩn hóa; điều đó không bảo đảm độ hiệu chỉnh hay độ đúng trên dữ liệu thực tế.

### Câu 8
Vì sao cross-entropy và gradient descent được dùng khi huấn luyện bộ phân loại softmax?

**Đáp án:** Cross-entropy đo mức độ xác suất dự đoán lệch khỏi nhãn đúng. Gradient descent dùng gradient của loss để cập nhật trọng số và độ lệch, hướng tới tăng xác suất của lớp đúng.

## 12. Tóm tắt kiến thức
- Argmax trả chỉ số của điểm số lớn nhất; nó chọn nhãn nhưng không tạo xác suất.
- Phân loại $n$ lớp dùng $n$ hàm điểm số tuyến tính, mỗi lớp có trọng số và độ lệch riêng.
- Softmax đổi điểm số thành các xác suất không âm có tổng bằng 1; lớp có xác suất cao nhất là lớp dự đoán.
- Cross-entropy đo sai số xác suất, còn gradient descent cập nhật tham số mô hình.
- OvR và OvO là các phương pháp đa lớp thường dùng cùng SVM; lựa chọn phù hợp tùy bài toán.

## 13. Tài liệu tham khảo
- Khóa Introduction to Computer Vision and Image Processing (IBM) trên Coursera.
- Softmax function và categorical cross-entropy.
- Multiclass classification: One-vs-Rest và One-vs-One.

## 14. Bài học tiếp theo
[Máy vectơ hỗ trợ cho ảnh](./07-may-vecto-ho-tro-cho-anh.md) giới thiệu một bộ phân loại có thể dùng các chiến lược đa lớp OvR và OvO.
