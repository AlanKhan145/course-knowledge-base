---
id: "ibm-cv--11"
title: "Bài toán phân loại ảnh và học có giám sát"
description: "Giải thích cách biểu diễn ảnh, nhãn và dữ liệu để xác định một bài toán phân loại ảnh có giám sát."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phan-loai-anh", "hoc-co-giam-sat", "du-lieu-anh"]
objectives:
  - "Giải thích phân loại ảnh, lớp, đầu vào X và nhãn Y."
  - "Mô tả cách biểu diễn ảnh màu và ảnh xám dưới dạng số."
  - "Liệt kê các thách thức thường gặp khi phân loại ảnh."
  - "So sánh khái quát KNN, trích xuất đặc trưng và bộ phân loại tuyến tính."
prerequisites:
  - "Ôn tập: Xử lý ảnh với OpenCV và Pillow"
assessment: true
---

# Bài toán phân loại ảnh và học có giám sát
> [!SUMMARY] Tóm tắt nhanh
> Phân loại ảnh gán một ảnh vào lớp phù hợp hoặc ước lượng mức độ ảnh thuộc từng lớp. Bài này nối cách biểu diễn ảnh bằng pixel với dữ liệu có nhãn và các hướng học máy sẽ dùng trong phần tiếp theo.

## 1. Tổng quan
Máy tính lưu ảnh thành các con số, nhưng để sử dụng ảnh, ta thường muốn biết ảnh mô tả điều gì. Phân loại ảnh biến yêu cầu đó thành một bài toán: nhận ảnh đầu vào và dự đoán một nhãn trong tập lớp đã định nghĩa. Khi có nhiều ảnh kèm nhãn đúng, mô hình có thể học mối liên hệ giữa biểu diễn số của ảnh và nhãn. Đây là bước mở đầu của module phân loại ảnh; các bài sau sẽ lần lượt tìm hiểu những bộ phân loại cụ thể.

## 2. Mục tiêu học tập
- [ ] Giải thích phân loại ảnh, lớp, đầu vào X và nhãn Y.
- [ ] Mô tả cách biểu diễn ảnh màu và ảnh xám dưới dạng số.
- [ ] Liệt kê các thách thức thường gặp khi phân loại ảnh.
- [ ] So sánh khái quát KNN, trích xuất đặc trưng và bộ phân loại tuyến tính.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ôn tập: Xử lý ảnh với OpenCV và Pillow](../02-xu-ly-anh/06-on-tap-xu-ly-anh-voi-opencv-va-pillow.md). Hai ý cần nhớ là ảnh số gồm các pixel, và mỗi pixel có giá trị cường độ ở một hoặc nhiều kênh màu. Trong bài này, các giá trị ấy được xem như dữ liệu đầu vào cho mô hình.

## 4. Thử đoán trước
1. Nếu ảnh đầu vào là một mảng số, nhãn “chó” đóng vai trò gì?
2. Hai ảnh cùng chụp một con mèo nhưng khác ánh sáng có thể làm mô hình khó khăn ở điểm nào?
3. Khi ứng dụng cần chọn giữa mèo và chó, đầu ra xác suất có thể hữu ích ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Phân loại ảnh tạo ra nhãn cho ảnh
**Image classification** (phân loại ảnh) là quá trình xử lý một ảnh đầu vào để máy tính tự động gán ảnh vào một hoặc nhiều nhóm đã học. Một mô hình có thể trả về một lớp dự đoán, hoặc đưa ra xác suất ảnh thuộc về từng lớp. Ví dụ, đầu ra có thể cho biết ảnh nghiêng về “mèo” hơn “chó”; xác suất là mức độ mô hình tin vào từng lựa chọn, không phải lời đảm bảo rằng dự đoán luôn đúng.

**Class** (lớp) là một nhóm nội dung được đặt tên bằng nhãn. Các lớp thường gặp có thể là mèo (**cat**), ô tô (**car**) hoặc tòa nhà (**building**). Tập lớp phụ thuộc mục tiêu của ứng dụng. Nếu hệ thống chỉ được huấn luyện để nhận mèo và chó, nó không tự nhiên có thêm lớp “xe đạp” chỉ vì ảnh mới chứa xe đạp.

### 5.2. X và Y mô tả ảnh cùng câu trả lời mong muốn
Trong **supervised learning** (học có giám sát), mỗi ví dụ huấn luyện gồm dữ liệu đầu vào và câu trả lời đúng tương ứng. Với phân loại ảnh, ký hiệu $X$ thường chỉ biểu diễn số của ảnh, còn $Y$ là nhãn ảnh. Một quy ước minh họa có thể đặt $Y=0$ cho ảnh mèo và $Y=1$ cho ảnh chó. Con số này chỉ là mã nhãn; đổi quy ước mã không làm thay đổi nội dung ảnh.

Một tập dữ liệu vì thế gồm nhiều cặp $(X_i,Y_i)$. Chẳng hạn, $X_4$ là ảnh thứ tư và $Y_4=1$ cho biết ảnh đó được gán nhãn chó. Mô hình học từ các cặp này để dự đoán nhãn cho ảnh chưa gặp.

### 5.3. Ảnh được biểu diễn dưới dạng mảng số
Ảnh màu RGB thường được biểu diễn bằng một **tensor** (mảng nhiều chiều) có chiều cao, chiều rộng và ba kênh màu: đỏ, lục, lam. Có thể hình dung mỗi vị trí pixel giữ bộ ba giá trị màu. Ảnh xám chỉ cần một giá trị cường độ tại mỗi pixel nên thường là ma trận hai chiều gồm chiều cao và chiều rộng.

Trong cả hai trường hợp, $X$ không phải ý nghĩa “con chó” hay “con mèo”; nó là cách mã hóa ảnh thành số. Mô hình cần tìm mẫu trong các con số đó. Kích thước ảnh, thứ tự kênh và cách chuẩn hóa giá trị cần nhất quán giữa dữ liệu dùng để học và ảnh đem dự đoán.

### 5.4. Tập dữ liệu có thể có hai hoặc nhiều lớp
Bài toán hai lớp phân biệt hai nhóm, chẳng hạn mèo và chó. Bài toán nhiều lớp có từ ba lớp trở lên. Theo tài liệu khóa học, MNIST có 60.000 ảnh chữ số viết tay, mỗi ảnh kích thước 28x28 pixel và ở dạng đen trắng; nhãn $Y$ là số nguyên từ 0 đến 9. Đây là ví dụ về dữ liệu nhiều lớp: một ảnh thuộc một trong các lớp chữ số được quy ước.

| Thành phần | Ví dụ mèo/chó | Ví dụ MNIST |
|---|---|---|
| Đầu vào $X$ | Mảng số biểu diễn ảnh | Mảng 28x28 pixel |
| Nhãn $Y$ | 0 là mèo, 1 là chó theo quy ước | Số nguyên từ 0 đến 9 |
| Số lớp | Hai lớp | Mười lớp chữ số |

### 5.5. Các thay đổi trong ảnh gây khó cho mô hình
Một vật thể có thể trông khác nhau giữa các ảnh dù thuộc cùng lớp. **Viewpoint** (góc nhìn) thay đổi khi máy ảnh nhìn vật thể từ phía trước hoặc bên cạnh. **Illumination** (điều kiện ánh sáng) làm vùng ảnh sáng, tối hoặc đổi sắc độ. **Deformation** (biến dạng) xảy ra khi hình dạng vật thể thay đổi, như con vật đang cuộn mình.

**Occlusion** (che khuất) nghĩa là một phần vật thể bị vật khác che. **Background clutter** (phông nền phức tạp) xuất hiện khi nền có nhiều chi tiết cạnh tranh sự chú ý với vật thể. Vì vậy, hai ảnh cùng lớp có thể khác nhau nhiều về pixel, còn hai ảnh khác lớp có thể có nền gần giống nhau.

### 5.6. Học có giám sát dẫn tới nhiều cách xây bộ phân loại
Một **classifier** (bộ phân loại) dùng thông tin đã học để ánh xạ ảnh sang lớp. **K-Nearest Neighbors**, thường viết KNN (K láng giềng gần nhất), so sánh ảnh mới với các ảnh đã biết dựa trên khoảng cách trong biểu diễn số. **Feature extraction** (trích xuất đặc trưng) chuyển ảnh thành thông tin hữu ích, chẳng hạn mô tả màu hoặc hình dạng, trước khi phân loại. **Linear classifier** (bộ phân loại tuyến tính) chia không gian biểu diễn bằng đường biên tuyến tính; trong nhiều chiều, đường biên đó là một **hyperplane** (siêu phẳng).

```mermaid
flowchart LR
A["Ảnh đầu vào X"] --> B["Biểu diễn pixel"]
B --> C["Mô hình học từ cặp X và Y"]
C --> D["Dự đoán lớp hoặc xác suất"]
```

## 6. Giải thích chi tiết
Học có giám sát dựa trên ví dụ đã được gắn nhãn. Người xây dựng tập dữ liệu cần xác định rõ lớp và cách gán nhãn trước khi huấn luyện. Nếu cùng một loại ảnh lúc được gán “mèo”, lúc lại được gán “chó” do nhầm lẫn, mô hình nhận tín hiệu mâu thuẫn. Nhãn không chỉ là phần phụ thêm; nó định nghĩa câu trả lời mà hệ thống đang học.

Bản thân pixel chưa nói cho mô hình biết vùng nào là vật thể, vùng nào là nền. Một ảnh RGB có thể chứa rất nhiều giá trị, và mô hình đơn giản có thể bị ảnh hưởng bởi vị trí, ánh sáng hoặc nền. Khi ảnh mèo luôn được chụp trên thảm xanh trong dữ liệu huấn luyện, mô hình có thể học nhầm màu thảm thành dấu hiệu của lớp mèo. Đó là lý do cần xem xét dữ liệu đại diện cho các điều kiện dự kiến khi sử dụng.

> [!TIP] Mẹo
> Khi mô tả bài toán, hãy viết rõ ba điều: ảnh nào được đưa vào, tập lớp nào được phép dự đoán, và nhãn nào là câu trả lời đúng cho từng ảnh.

Các hướng tiếp cận có điểm mạnh và giới hạn khác nhau. KNN trực quan vì dựa vào các ví dụ gần nhất, nhưng “gần” phụ thuộc cách biểu diễn và phép đo khoảng cách. Trích xuất đặc trưng có thể làm nổi bật tín hiệu liên quan, nhưng đặc trưng được chọn có thể bỏ sót thông tin quan trọng. Bộ phân loại tuyến tính có ranh giới đơn giản, song một ranh giới tuyến tính có thể không tách được dữ liệu có cấu trúc phức tạp.

> [!WARNING] Cảnh báo
> Xác suất do mô hình xuất ra không tự động đồng nghĩa với độ tin cậy đã được hiệu chỉnh tốt. Hãy hiểu nó là đầu ra của mô hình; muốn dùng cho quyết định quan trọng cần đánh giá riêng trên dữ liệu phù hợp.

Các ứng dụng cho thấy vì sao bài toán hữu ích. Điện thoại thông minh có thể tự nhóm ảnh theo người, bạn bè, gia đình hoặc chuyến đi. Trong **radiology** (chẩn đoán hình ảnh y khoa), phân loại có thể hỗ trợ bác sĩ phát hiện bất thường trên ảnh X-quang hoặc MRI. Trong xe tự lái, phân tích ảnh giúp nhận diện vật thể quanh xe và hỗ trợ điều hướng an toàn. Đây là hỗ trợ cho quy trình lớn hơn: một nhãn phân loại không nhất thiết cung cấp vị trí chính xác của vật thể như bài toán phát hiện đối tượng.

| Hướng tiếp cận | Ý tưởng | Câu hỏi cần cân nhắc |
|---|---|---|
| KNN | So sánh ảnh mới với ảnh đã biết | Biểu diễn và khoảng cách nào phù hợp? |
| Trích xuất đặc trưng | Rút thông tin quan trọng từ ảnh | Đặc trưng có giữ tín hiệu cần thiết không? |
| Tuyến tính | Chia không gian bằng đường hoặc siêu phẳng | Ranh giới đơn giản có đủ tách lớp không? |

## 7. Ví dụ minh họa
Giả sử một ứng dụng ảnh cần phân biệt mèo và chó. Ta xử lý như sau:

1. **Xác định lớp.** Có hai lớp: mèo và chó. Chọn quy ước $Y=0$ là mèo, $Y=1$ là chó để mã hóa nhãn.
2. **Chuẩn bị ví dụ.** Mỗi ảnh được chuyển thành biểu diễn số $X_i$ và ghép với nhãn đúng $Y_i$. Ví dụ, ảnh thứ tư là chó thì cặp dữ liệu là $(X_4,1)$.
3. **Chọn cách biểu diễn.** Nếu dùng ảnh RGB, mỗi ảnh có chiều cao, chiều rộng và ba kênh màu. Nếu chuyển sang ảnh xám, mỗi pixel chỉ còn cường độ; thông tin màu bị loại bỏ.
4. **Xem xét tình huống khó.** Một con chó chụp ban đêm có ánh sáng khác ảnh chó ban ngày. Một con mèo bị ghế che một phần tạo ra che khuất. Nền nhiều đồ vật làm việc nhận diện khó hơn. Đây đều là lý do cần nhiều ví dụ phù hợp, không chỉ ảnh rõ ràng trên nền trống.
5. **Chọn hướng mô hình.** KNN có thể so ảnh mới với ví dụ đã gán nhãn; trích xuất đặc trưng có thể tóm tắt màu hoặc hình dạng; bộ phân loại tuyến tính tìm ranh giới giữa các biểu diễn. Mỗi hướng giải quyết cùng mục tiêu nhưng dựa trên cách xử lý khác nhau.

## 8. Thực hành
Một bộ ảnh đồ vật có các lớp “cốc” và “đĩa”. Hãy tự mô tả bài toán bằng vài dòng, rồi kiểm tra các mục sau:

- [ ] Nêu rõ $X$ là gì và $Y$ là gì.
- [ ] Chọn mã nhãn cho hai lớp và ghi rõ quy ước.
- [ ] Mô tả ảnh RGB sẽ có những chiều nào.
- [ ] Nêu hai yếu tố làm ảnh cốc cùng lớp trông khác nhau.
- [ ] Chọn một trong ba hướng KNN, trích xuất đặc trưng hoặc tuyến tính và giải thích ý tưởng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách mô tả hợp lệ là: $X$ là mảng số của ảnh, còn $Y$ là nhãn “cốc” hoặc “đĩa”. Có thể quy ước cốc bằng 0 và đĩa bằng 1. Ảnh RGB được biểu diễn theo chiều cao, chiều rộng và ba kênh màu. Góc nhìn, ánh sáng, biến dạng hoặc nền phức tạp có thể khiến ảnh cốc khác nhau. Nếu chọn KNN, ta so biểu diễn ảnh mới với những ảnh đã có nhãn và dựa vào các láng giềng gần nhất để dự đoán.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lớp với một ảnh cụ thể** — lớp là nhóm như “mèo”; một ảnh riêng lẻ là ví dụ thuộc lớp đó.
- **Nhầm X với Y** — $X$ chứa biểu diễn số của ảnh, còn $Y$ là nhãn cần dự đoán.
- **Nhầm phân loại với phát hiện đối tượng** — phân loại trả lời ảnh thuộc lớp nào; phát hiện còn xác định vị trí đối tượng.
- **Nhầm mã nhãn với ý nghĩa cố định** — 0 và 1 là quy ước gán mã, không phải thuộc tính tự nhiên của mèo hay chó.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Phân loại ảnh nhận gì làm đầu vào và có thể trả về dạng kết quả nào?
2. Vì sao mỗi ảnh huấn luyện cần được ghép với nhãn?
3. Khác biệt chính giữa biểu diễn RGB và ảnh xám là gì?
4. Nêu một thách thức của ảnh thực tế và giải thích nó làm việc phân loại khó hơn thế nào.

## 11. Câu hỏi ôn tập

### Câu 1
Trong bài toán phân loại ảnh, biến $X$ thường biểu diễn điều gì?

A. Tên lớp được viết cho người dùng  
B. Dãy pixel hoặc biểu diễn số của ảnh  
C. Độ chính xác cuối cùng của mô hình  
D. Danh sách các ứng dụng của ảnh  

**Đáp án:** B. **Giải thích:** $X$ là dữ liệu ảnh được mã hóa bằng số; tên lớp thuộc về nhãn $Y$.

### Câu 2
Với ảnh RGB, biểu diễn cơ bản nào phù hợp?

A. Một nhãn duy nhất không kèm pixel  
B. Ma trận hai chiều chỉ có một cường độ mỗi pixel  
C. Tensor gồm chiều cao, chiều rộng và ba kênh màu  
D. Danh sách tên các đối tượng trong ảnh  

**Đáp án:** C. **Giải thích:** Ảnh màu RGB có ba kênh màu ngoài chiều cao và chiều rộng.

### Câu 3
MNIST trong ví dụ của tài liệu khóa học có đặc điểm nào?

A. 60.000 ảnh chữ số viết tay 28x28 pixel, nhãn từ 0 đến 9  
B. 60.000 ảnh màu ô tô, nhãn từ 1 đến 3  
C. 28 ảnh chữ số, mỗi ảnh 60x60 pixel, chỉ có hai nhãn  
D. 10 ảnh xám, mỗi ảnh có nhãn là tên người viết  

**Đáp án:** A. **Giải thích:** Tài liệu khóa học nêu 60.000 ảnh chữ số viết tay kích thước 28x28 pixel, với nhãn nguyên từ 0 đến 9.

### Câu 4
Những yếu tố nào có thể khiến việc phân loại ảnh khó hơn? (chọn nhiều)

A. Ánh sáng thay đổi giữa các ảnh  
B. Nhãn được lưu bằng số nguyên  
C. Vật thể bị che khuất một phần  
D. Nền có nhiều chi tiết gây nhiễu  

**Đáp án:** A, C, D. **Giải thích:** Ánh sáng, che khuất và nền phức tạp làm thay đổi hoặc che lấp tín hiệu hình ảnh; lưu nhãn bằng số nguyên tự nó không gây khó.

### Câu 5
Đúng hay sai: Trong học có giám sát, dữ liệu huấn luyện phân loại ảnh thường ghép mỗi biểu diễn ảnh với nhãn tương ứng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cặp đầu vào và nhãn đúng cung cấp ví dụ để mô hình học mối liên hệ giữa ảnh và lớp.

### Câu 6
Một bộ phân loại tuyến tính thường phân chia không gian biểu diễn bằng cách nào?

A. Xóa nền của toàn bộ ảnh trước khi xem  
B. Tìm các pixel có cùng màu trong một ảnh  
C. Tạo bản sao của mọi ảnh huấn luyện  
D. Dùng đường biên tuyến tính hoặc siêu phẳng  

**Đáp án:** D. **Giải thích:** Bộ phân loại tuyến tính dùng đường biên tuyến tính; trong không gian nhiều chiều, ranh giới là siêu phẳng.

### Câu 7
Nêu ngắn gọn một khác biệt giữa KNN và trích xuất đặc trưng trong phân loại ảnh.

**Đáp án:** KNN dựa vào khoảng cách giữa ảnh mới và các ví dụ đã biết để dự đoán lớp. Trích xuất đặc trưng biến ảnh thành thông tin quan trọng như màu hoặc hình dạng trước khi đưa vào bước phân loại.

## 12. Tóm tắt kiến thức
- Phân loại ảnh ánh xạ ảnh đầu vào sang một lớp hoặc phân bố xác suất trên các lớp.
- $X$ biểu diễn ảnh dưới dạng số; $Y$ là nhãn đúng đi kèm trong dữ liệu có giám sát.
- Ảnh RGB thường có ba chiều dữ liệu gồm chiều cao, chiều rộng và kênh màu; ảnh xám thường là ma trận hai chiều.
- Góc nhìn, ánh sáng, biến dạng, che khuất và nền phức tạp làm thay đổi tín hiệu ảnh.
- KNN, trích xuất đặc trưng và bộ phân loại tuyến tính là các hướng tiếp cận có nguyên lý khác nhau.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM), khóa học trên Coursera
- Image classification
- Supervised learning
- K-Nearest Neighbors
- Linear classifier

## 14. Bài học tiếp theo
Tiếp tục với [Phân loại ảnh bằng KNN](./02-phan-loai-anh-bang-knn.md) để tìm hiểu cụ thể cách so sánh ảnh mới với các ví dụ đã gán nhãn.
