---
id: "ibm-cv--13"
title: "Bộ phân loại tuyến tính và hàm sigmoid"
description: "Giải thích cách biểu diễn ảnh thành vector, tạo ranh giới phân lớp tuyến tính và chuyển điểm số thành xác suất bằng sigmoid."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phan-loai-anh", "hoi-quy-logistic", "sigmoid"]
objectives:
  - "Giải thích cách chuyển ảnh RGB hoặc ảnh xám thành vector đầu vào."
  - "Diễn giải vai trò của trọng số, bias, điểm số và ranh giới quyết định trong bộ phân loại tuyến tính."
  - "So sánh hàm ngưỡng với hàm sigmoid và giải thích cách sigmoid tạo đầu ra trong khoảng 0 đến 1."
  - "Vận dụng quy tắc ngưỡng 0,5 để phân lớp một điểm số sigmoid."
prerequisites:
  - "Phân loại ảnh bằng KNN"
assessment: true
---

# Bộ phân loại tuyến tính và hàm sigmoid
> [!SUMMARY] Tóm tắt nhanh
> Ảnh có thể được trải thành vector, rồi kết hợp với trọng số và bias để tạo điểm số phân lớp. Hàm sigmoid biến điểm số thành giá trị từ 0 đến 1, giúp diễn giải đầu ra như xác suất cho một lớp và đưa ra quyết định bằng ngưỡng.

## 1. Tổng quan
KNN phân loại ảnh bằng cách so sánh ảnh mới với các ví dụ đã biết. Một hướng khác là học một hàm trực tiếp từ các pixel: hàm này gán điểm cho ảnh và quyết định ảnh thuộc lớp nào. Bộ phân loại tuyến tính là một phương pháp phổ biến trong học máy, đồng thời là nền tảng cho nhiều thuật toán phân loại hiện đại hơn. Bài này nối cách biểu diễn ảnh ở các bài trước với hồi quy logistic, là nội dung sẽ được huấn luyện chi tiết ở bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích cách chuyển ảnh RGB hoặc ảnh xám thành vector đầu vào.
- [ ] Diễn giải vai trò của trọng số, bias, điểm số và ranh giới quyết định trong bộ phân loại tuyến tính.
- [ ] So sánh hàm ngưỡng với hàm sigmoid và giải thích cách sigmoid tạo đầu ra trong khoảng 0 đến 1.
- [ ] Vận dụng quy tắc ngưỡng 0,5 để phân lớp một điểm số sigmoid.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Phân loại ảnh bằng KNN](./02-phan-loai-anh-bang-knn.md), đặc biệt là ý tưởng mỗi ảnh có thể được biểu diễn bằng các giá trị pixel và mỗi ví dụ có một nhãn. Hai khái niệm cần nhớ: **vector** là dãy số có thứ tự; **nhãn** là tên lớp cần dự đoán, chẳng hạn chó hoặc mèo. Phần dưới giải thích các phép tính cần thiết để bạn có thể tự học độc lập.

## 4. Thử đoán trước
1. Nếu ảnh màu có ba kênh, ta có thể gộp dữ liệu pixel thành một đầu vào duy nhất bằng cách nào?
2. Một điểm số âm sẽ được xếp vào lớp nào nếu quy ước điểm dương là chó?
3. Vì sao đầu ra 0,8 của sigmoid thuận tiện hơn điểm số tuyến tính 3,2 khi muốn diễn giải độ tin cậy?

## 5. Kiến thức cốt lõi

### 5.1. Từ ảnh thành vector
Một **bộ phân loại tuyến tính** (**linear classifier**) nhận ảnh và trả về nhãn, chẳng hạn 0 hoặc 1, hoặc điểm có thể được diễn giải thành xác suất thuộc một lớp. Để tính toán, ta trải ảnh thành vector. Với ảnh RGB, các giá trị pixel của kênh đỏ, lục, lam được ghép nối theo một thứ tự cố định. Ảnh xám chỉ có một giá trị cường độ tại mỗi pixel nên cũng có thể trải thành vector tương tự. Thứ tự phải nhất quán cho mọi ảnh.

### 5.2. Trọng số và bias tạo điểm số
Trong một chiều, một đường thẳng có dạng $z = wx + b$. $x$ là đầu vào, $w$ là **trọng số** (**weight**) và $b$ là **bias** (độ lệch). Cả $w$ và $b$ là **tham số có thể học** (**learnable parameters**): chúng được điều chỉnh trong quá trình huấn luyện. Trong phân loại ảnh, vector pixel thay cho một số $x$, và điểm số trở thành $z = \mathbf{w} \cdot \mathbf{x} + b$. Tích vô hướng cộng các tích giữa từng trọng số và giá trị pixel tương ứng.

### 5.3. Mặt phẳng và ranh giới quyết định
Trong nhiều chiều, tập hợp đầu vào có cùng điểm số $z=0$ tạo thành một **siêu phẳng** (**hyperplane**). Siêu phẳng này là **mặt phẳng quyết định** (**decision plane**); khi nhìn trong không gian hai chiều, giao tuyến của nó là **ranh giới quyết định** (**decision boundary**). Một phía có $z>0$, phía kia có $z<0$. Ví dụ minh họa: đặt $w_1=1$, $w_2=-1$, $b=1$, khi đó $z=x_1-x_2+1$; đường $z=0$ chia mặt phẳng đầu vào thành hai vùng.

```mermaid
flowchart LR
 A["Ảnh pixel"] --> B["Vector đầu vào x"]
 B --> C["Điểm số z = w · x + b"]
 C --> D["Sigmoid: giá trị 0 đến 1"]
 D --> E["Ngưỡng quyết định"]
 E --> F["Nhãn dự đoán"]
```

### 5.4. Điểm số thành nhãn bằng hàm ngưỡng
Điểm số $z$ là số thực, có thể là $-2$ hoặc $3$, chứ chưa phải nhãn. Một **hàm ngưỡng** (**threshold function**) đơn giản gán lớp 1 nếu $z>0$ và lớp 0 nếu $z<0$. Trong ví dụ chó/mèo, ta quy ước 1 là chó và 0 là mèo. Tài liệu khóa học minh họa rằng $x_1$ có $z=2$ nên thuộc chó; $x_2$ và $x_3$ nằm phía trái ranh giới nên có $z>0$ và thuộc chó; $x_4$ và $x_6$ nằm phía phải nên có $z<0$ và thuộc mèo. Tại đúng $z=0$, cần quy định riêng cách xử lý; quy tắc trên chỉ mô tả hai phía.

### 5.5. Hàm sigmoid làm mềm quyết định
Hàm ngưỡng đổi đột ngột giữa 0 và 1. **Hàm sigmoid** (**sigmoid function**, còn gọi là hàm logistic) làm chuyển đổi trơn hơn:

$$\sigma(z)=\frac{1}{1+e^{-z}}$$

Khi $z$ rất âm, sigmoid gần 0; khi $z$ rất dương, sigmoid gần 1; với giá trị trung gian, kết quả nằm giữa 0 và 1. Do đó, điểm tuyến tính có thể được chuyển thành xác suất ước lượng cho lớp 1. Với quy tắc ngưỡng 0,5, sigmoid lớn hơn 0,5 cho $\hat{y}=1$ (chó), còn nhỏ hơn 0,5 cho $\hat{y}=0$ (mèo).

### 5.6. So sánh hai cách ra quyết định
| Đặc điểm | Hàm ngưỡng | Hàm sigmoid |
|---|---|---|
| Đầu vào | Điểm số $z$ | Điểm số $z$ |
| Đầu ra | Nhãn 0 hoặc 1 | Giá trị từ 0 đến 1 |
| Chuyển tiếp | Đổi nhãn đột ngột tại ranh giới | Thay đổi trơn theo điểm số |
| Cách hiểu | Quyết định lớp | Mức xác suất ước lượng của lớp 1 |

## 6. Giải thích chi tiết
Trong biểu thức nhiều chiều, mỗi trọng số cho biết pixel tương ứng đóng góp thế nào vào điểm số. Trọng số dương làm tăng $z$ khi pixel tăng; trọng số âm làm giảm $z$. Bias dịch ranh giới mà không cần thay đổi hướng của nó. Khi vector ảnh thay đổi, điểm số dịch chuyển; dấu của $z$ xác định ảnh nằm ở phía nào của mặt phẳng.

Sigmoid giữ thứ tự điểm số: nếu một ảnh có $z$ lớn hơn ảnh khác, nó cũng có giá trị sigmoid lớn hơn. Vì $\sigma(0)=0,5$, dùng ngưỡng xác suất 0,5 tương đương với dùng ngưỡng điểm số 0. Giá trị như 0,92 có thể được diễn giải là mô hình ước lượng xác suất lớp 1 bằng 92%, nhưng chỉ có ý nghĩa xác suất tốt nếu mô hình được huấn luyện và hiệu chỉnh phù hợp. Nó không tự chứng minh rằng ảnh chắc chắn là chó.

> [!TIP] Mẹo nhớ
> Hãy tách quy trình thành hai câu hỏi: điểm số nằm phía nào của 0, rồi sigmoid chuyển điểm số thành giá trị nào trong khoảng 0–1. Với ngưỡng 0,5, hai quy tắc phân lớp cho cùng kết quả.

> [!WARNING] Giới hạn tuyến tính
> Một ranh giới tuyến tính không thể phân tách hoàn hảo mọi dữ liệu. Nếu các mẫu chó và mèo đan xen theo hình dạng phức tạp, một số điểm sẽ bị gán sai dù trọng số được chọn hợp lý. Sigmoid làm đầu ra trơn hơn nhưng không biến ranh giới tuyến tính thành ranh giới cong.

> [!NOTE] Hiệu chỉnh ví dụ
> Hai cặp đầu vào $(0, 0.32)$ và $(-2,-3)$ được ghi cùng với điểm số $z=2$ và $z=-2$, nhưng không có đủ trọng số và bias để kiểm chứng phép tính đó. Vì vậy, chúng chỉ minh họa việc áp dụng sigmoid lên điểm số đã cho; không thể suy ra điểm số từ các tọa độ ấy nếu thiếu mô hình.

## 7. Ví dụ minh họa
Giả sử một bộ phân loại nhận điểm số tuyến tính $z=2$ cho ảnh cần xét, và lớp 1 được quy ước là chó.

1. Tính sigmoid: $\sigma(2)=1/(1+e^{-2})$, nên đầu ra lớn hơn 0,5 và gần 1.
2. So sánh với ngưỡng 0,5: đầu ra vượt ngưỡng.
3. Gán nhãn: $\hat{y}=1$, tức dự đoán chó. Giá trị gần 1 thể hiện mô hình nghiêng mạnh về lớp chó theo điểm số này.

Giả sử ảnh khác có $z=-2$. Khi đó $\sigma(-2)$ nhỏ hơn 0,5, nên quy tắc tương tự cho $\hat{y}=0$, tức mèo. Đây là tính tay từ công thức sigmoid, không phải kết quả đo trên tập ảnh.

## 8. Thực hành
Cho hai điểm số của hai ảnh lần lượt là $z=0$ và $z=3$. Quy ước lớp 1 là chó, lớp 0 là mèo, dùng ngưỡng sigmoid 0,5. Hãy ghi đầu ra sigmoid thuộc phía nào của 0,5 và nhãn dự đoán cho mỗi ảnh.

- [ ] Nhắc lại công thức sigmoid.
- [ ] Xác định dấu của từng điểm số.
- [ ] Dùng quan hệ giữa dấu của $z$ và sigmoid so với 0,5.
- [ ] Ghi nhãn dự đoán, đồng thời nhận ra trường hợp đúng ngưỡng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với $z=0$, sigmoid bằng đúng 0,5 nên ảnh nằm ngay ngưỡng. Quy tắc chỉ nói lớn hơn hoặc nhỏ hơn 0,5, vì vậy cần quy ước thêm; nếu chọn lớp 1 khi bằng ngưỡng thì dự đoán chó. Với $z=3$, sigmoid lớn hơn 0,5 nên dự đoán lớp 1, chó.
</details>

## 9. Những lỗi thường gặp
- **Nhầm điểm số với nhãn** — $z$ có thể là bất kỳ số thực nào; cần hàm ngưỡng hoặc sigmoid cùng quy tắc quyết định mới có nhãn.
- **Nhầm sigmoid với hàm ngưỡng** — sigmoid trả về giá trị liên tục trong khoảng 0 đến 1; hàm ngưỡng trả về nhãn rời rạc.
- **Nhầm bias với trọng số** — trọng số tác động theo từng thành phần đầu vào; bias cộng vào điểm số và dịch ranh giới.
- **Nhầm đầu ra 0,92 với bảo đảm đúng** — đó là xác suất ước lượng của mô hình, không phải cam kết chắc chắn về nhãn thật.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao cần trải pixel thành vector trước khi dùng bộ phân loại tuyến tính.
2. Hãy mô tả vai trò của trọng số và bias bằng một ví dụ pixel.
3. Hãy giải thích ranh giới quyết định liên hệ thế nào với dấu của $z$.
4. Hãy nêu vì sao sigmoid hữu ích khi muốn diễn giải đầu ra như xác suất lớp 1.

## 11. Câu hỏi ôn tập

### Câu 1

Với ảnh RGB, cách chuẩn bị đầu vào phù hợp cho bộ phân loại tuyến tính là gì?

A. Ghép các giá trị pixel của ba kênh thành một vector theo thứ tự cố định.  
B. Chỉ giữ kênh đỏ vì hai kênh kia không phải ảnh.  
C. Đổi mỗi pixel thành một nhãn chó hoặc mèo trước khi phân loại.  
D. Xóa toàn bộ pixel rồi dùng tên tệp làm vector đầu vào.  

**Đáp án:** A. **Giải thích:** Vector giữ các giá trị ảnh dưới dạng đầu vào số có thứ tự; ba kênh RGB đều có thể góp thông tin.

### Câu 2

Trong $z=wx+b$, phát biểu nào mô tả đúng bias $b$?

A. Nó là nhãn thật của ảnh trong tập huấn luyện.  
B. Nó là tham số cộng vào điểm số, có thể dịch ranh giới quyết định.  
C. Nó là số pixel bắt buộc phải có trong mọi ảnh.  
D. Nó chuyển trực tiếp ảnh màu thành ảnh xám mà không đổi điểm số.  

**Đáp án:** B. **Giải thích:** Bias là tham số của hàm tuyến tính, cộng vào tổng có trọng số.

### Câu 3

Một bộ phân loại quy ước $z>0$ là chó và $z<0$ là mèo. Nếu ảnh có $z=-2$, nhãn theo quy tắc này là gì?

A. Chó, vì điểm số có độ lớn lớn hơn 0.  
B. Chưa thể xác định vì mọi điểm âm đều nằm đúng ranh giới.  
C. Mèo, vì điểm số nằm phía âm của ranh giới.  
D. Chó và mèo cùng lúc vì sigmoid chưa được tính.  

**Đáp án:** C. **Giải thích:** Điểm số âm tương ứng phía mèo theo quy ước đã nêu.

### Câu 4

Phát biểu nào đúng về sigmoid và hàm ngưỡng?

A. Cả hai luôn trả về cùng một giá trị thực bất kỳ.  
B. Sigmoid chỉ nhận ảnh màu, còn ngưỡng chỉ nhận ảnh xám.  
C. Hàm ngưỡng tạo xác suất liên tục, còn sigmoid chỉ xuất nhãn 0 hoặc 1.  
D. Sigmoid cho giá trị từ 0 đến 1; ngưỡng có thể dùng để chuyển sang nhãn.  

**Đáp án:** D. **Giải thích:** Sigmoid tạo đầu ra liên tục, còn quy tắc ngưỡng quyết định lớp rời rạc.

### Câu 5

Những phát biểu nào đúng về bộ phân loại tuyến tính và sigmoid? (chọn nhiều)

A. Trọng số và bias là các tham số có thể học.  
B. Sigmoid biến mọi ranh giới tuyến tính thành ranh giới cong.  
C. Điểm số rất âm cho giá trị sigmoid gần 0.  
D. Điểm số rất dương cho giá trị sigmoid gần 1.  

**Đáp án:** A, C, D. **Giải thích:** Trọng số và bias được học; hai tính chất giới hạn của sigmoid đúng. Sigmoid không làm ranh giới tuyến tính tự thành đường cong.

### Câu 6

Đúng hay sai: Nếu dùng ngưỡng 0,5 cho sigmoid, một điểm số $z>0$ cho đầu ra sigmoid lớn hơn 0,5.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sigmoid tăng theo $z$ và có giá trị 0,5 tại $z=0$.

### Câu 7

Vì sao hàm sigmoid hữu ích khi phân loại ảnh nhị phân bằng điểm số tuyến tính?

**Đáp án:** Sigmoid chuyển điểm số thực thành giá trị từ 0 đến 1 để biểu diễn xác suất ước lượng cho lớp 1. Có thể áp dụng ngưỡng như 0,5 để chọn nhãn dự đoán.

## 12. Tóm tắt kiến thức
- Ảnh RGB hoặc ảnh xám có thể trải thành vector số để đưa vào mô hình.
- Trọng số nhân với các thành phần đầu vào, còn bias cộng vào tổng để tạo điểm số tuyến tính.
- $z=0$ xác định ranh giới; dấu của $z$ cho biết phía lớp theo quy ước.
- Hàm ngưỡng trả về nhãn; sigmoid tạo giá trị trơn trong khoảng 0 đến 1.
- Sigmoid vượt ngưỡng 0,5 khi $z>0$; đầu ra là xác suất ước lượng, không phải bảo đảm đúng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM).
- Linear classifiers
- Logistic regression
- Sigmoid function

## 14. Bài học tiếp theo
Tiếp tục với [Huấn luyện hồi quy logistic bằng gradient descent](./04-huan-luyen-hoi-quy-logistic-bang-gradient-descent.md) để tìm hiểu cách điều chỉnh trọng số và bias từ dữ liệu huấn luyện.
