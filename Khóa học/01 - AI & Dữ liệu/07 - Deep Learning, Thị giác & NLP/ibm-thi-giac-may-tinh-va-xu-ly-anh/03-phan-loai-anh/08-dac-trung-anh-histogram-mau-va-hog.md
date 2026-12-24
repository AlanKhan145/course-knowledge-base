---
id: "ibm-cv--18"
title: "Đặc trưng ảnh: histogram màu và HOG"
description: "Giải thích cách biểu diễn ảnh bằng histogram màu và HOG, so sánh giới hạn của chúng, rồi chọn đặc trưng phù hợp để phân loại ảnh."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "opencv", "hog", "phan-loai-anh"]
objectives:
  - "Giải thích vì sao cường độ pixel thô thường chưa đủ tốt cho phân loại ảnh."
  - "So sánh histogram màu toàn ảnh và histogram theo vùng về thông tin chúng giữ lại."
  - "Mô tả các bước tạo đặc trưng HOG và vai trò của chuẩn hóa block."
  - "Vận dụng HOG cùng bộ phân loại như SVM và nêu giới hạn của cách biểu diễn này."
prerequisites:
  - "Máy vectơ hỗ trợ cho ảnh"
assessment: true
---

# Đặc trưng ảnh: histogram màu và HOG

> [!SUMMARY] Tóm tắt nhanh
> Pixel thô nhạy với dịch chuyển, còn histogram màu gọn nhưng làm mất vị trí. HOG mô tả hướng biên theo vùng, tạo một biểu diễn phù hợp hơn cho một số bài toán hình dạng trước khi đưa vào bộ phân loại.

## 1. Tổng quan

Trong các bài phân loại trước, ta đã dùng mô hình như KNN, hồi quy logistic, softmax và SVM để ánh xạ dữ liệu thành nhãn. Nhưng một ảnh chứa rất nhiều pixel, và biểu diễn trực tiếp bằng các giá trị pixel có thể khiến mô hình nhạy với thay đổi nhỏ về vị trí hoặc ánh sáng. Bài này tập trung vào bước biến ảnh thành vector đặc trưng có ý nghĩa hơn. Ta sẽ xem histogram màu giữ lại thông tin nào, rồi tìm hiểu HOG, một cách mô tả cấu trúc biên thường kết hợp với SVM.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao cường độ pixel thô thường chưa đủ tốt cho phân loại ảnh.
- [ ] So sánh histogram màu toàn ảnh và histogram theo vùng về thông tin chúng giữ lại.
- [ ] Mô tả các bước tạo đặc trưng HOG và vai trò của chuẩn hóa block.
- [ ] Vận dụng HOG cùng bộ phân loại như SVM và nêu giới hạn của cách biểu diễn này.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Máy vectơ hỗ trợ cho ảnh](./07-may-vecto-ho-tro-cho-anh.md). Hãy nhớ rằng bộ phân loại nhận một vector đầu vào và tìm cách dự đoán nhãn; vì vậy, cách tạo vector đặc trưng có ảnh hưởng trực tiếp đến điều mô hình có thể học.

Một ảnh màu thường có nhiều kênh cường độ tại mỗi vị trí. Ảnh xám có một kênh. **Gradient** (độ dốc cường độ) mô tả mức thay đổi cường độ theo hướng trong lân cận pixel; nơi cường độ thay đổi mạnh thường nằm gần biên vật thể.

## 4. Thử đoán trước

1. Nếu một vật thể dịch sang bên vài pixel, vector pixel thô có thể đổi ra sao?
2. Hai hình khác hình dạng nhưng có cùng số pixel đen có thể có histogram giống nhau không?
3. Vì sao thống kê hướng biên theo từng vùng có thể giúp nhận ra hình dạng?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao không dùng pixel thô?

Cách đơn giản là xếp các cường độ pixel thành một vector. Tuy nhiên, vector này gắn chặt với vị trí từng pixel. Khi ảnh dịch nhẹ, nhiều vị trí nhận giá trị mới, nên vector có thể thay đổi dù vật thể vẫn là vật đó. Cường độ gốc cũng có thể bị ảnh hưởng bởi ánh sáng, bóng tối hoặc cách căn chỉnh.

Một cách biểu diễn khác là gom thông tin thành các ô lớn hơn, tức **patch** (mảng vùng ảnh). Thay vì yêu cầu mô hình ghi nhớ từng pixel chính xác, ta có thể thống kê những đặc điểm của vùng. Việc gom nhóm thường giảm độ nhạy với dao động nhỏ, nhưng đổi lại có thể làm mất chi tiết.

### 5.2. Histogram màu: thống kê có ích nhưng mất vị trí

**Color histogram** (histogram màu) đếm tần suất cường độ hoặc nhóm màu trong ảnh. Chẳng hạn, histogram từng kênh có thể cho biết ảnh chứa nhiều giá trị đỏ, lục hay lam ở mức nào. Histogram thường ít thay đổi khi nội dung dịch chuyển trong khung, miễn là phân bố màu tổng thể giữ nguyên. Khi so sánh histogram, có thể bỏ hoặc xử lý riêng bin giá trị 0 để nền đen lớn không lấn át các màu khác; cách xử lý này phải phù hợp với bài toán.

Đổi lại, histogram toàn ảnh không cho biết màu nằm ở đâu hay các pixel liên hệ ra sao. Một hình tròn đen và hình vuông đen trên nền trắng, nếu có cùng số lượng pixel đen và trắng, sẽ có histogram giống nhau dù hình dạng khác nhau.

### 5.3. Chia vùng để giữ một phần thông tin không gian

Để giữ lại vị trí tương đối, ta chia ảnh thành các vùng con (**sub-images**, ảnh con) rồi tính histogram riêng cho mỗi vùng. Sau đó nối các histogram thành một vector. Nếu vùng phía trên có màu khác vùng phía dưới, biểu diễn ghép vùng còn lưu được khác biệt đó. Đây là sự thỏa hiệp: histogram toàn ảnh gọn và ít nhạy với dịch chuyển; histogram theo vùng giàu thông tin vị trí hơn nhưng nhạy hơn với căn chỉnh.

Màu sắc cũng không phải lúc nào là đặc trưng đủ tốt. Hình tròn đỏ có giá trị kênh đỏ cao, còn hình tròn xanh có thể có giá trị kênh xanh hoặc lục cao. Màu giúp phân biệt hai trường hợp ấy, nhưng không mô tả đầy đủ cấu trúc hình dạng. Khi chuyển các hình sang thang xám, chúng có thể trông rất giống nhau về cường độ tổng thể; tuy vậy, gradient của chúng vẫn thể hiện hướng biên và có thể hữu ích để phân biệt hình.

### 5.4. HOG mô tả hướng biên

**HOG (Histogram of Oriented Gradients)** (histogram các gradient có hướng) là phương pháp trích xuất đặc trưng phổ biến, dễ hình dung. Ý tưởng là đếm hướng gradient xuất hiện trong các vùng nhỏ. Gradient có cả độ lớn và hướng: độ lớn cho biết biên mạnh hay yếu, hướng cho biết cường độ đổi theo chiều nào.

HOG thường dùng ảnh xám. Ảnh được chia thành các **cell** (ô nhỏ); mỗi cell tạo histogram hướng gradient. Các hướng gần nhau được gom vào **bin** (ngăn histogram). Biên ngang, dọc và xiên sẽ đóng góp vào các bin tương ứng. Hình tròn và hình vuông có thể tạo phân bố hướng khác nhau vì cách biên đổi hướng quanh hình không giống nhau.

Các cell lân cận được gộp thành **block** (khối) để chuẩn hóa. Chuẩn hóa làm giảm ảnh hưởng của tương phản cục bộ, ánh sáng mạnh hoặc bóng tối. Cuối cùng, các histogram đã chuẩn hóa được nối thành vector HOG.

### 5.5. Quy trình đặc trưng và bộ phân loại

Quy trình HOG cơ bản gồm: chuyển ảnh sang xám; tính gradient bằng bộ lọc Sobel để lấy độ lớn và góc; chia ảnh thành lưới cell; lập histogram hướng trong từng cell; gộp cell thành block và chuẩn hóa; nối các histogram thành vector đặc trưng.

Vector HOG có thể đưa vào SVM. Kernel của SVM là lựa chọn ánh xạ hoặc so sánh đặc trưng để tạo ranh giới phù hợp; các kernel thông dụng gồm tuyến tính, đa thức và RBF. HOG là cách trích xuất đặc trưng, không phải kernel. Một quy trình học máy cổ điển có thể trích xuất đặc trưng bằng HOG, SIFT hoặc SURF, sau đó dùng kernel khi thích hợp, rồi phân loại bằng SVM hoặc mô hình tuyến tính.

| Cách biểu diễn | Thông tin giữ lại | Điểm hạn chế |
|---|---|---|
| Pixel thô | Cường độ tại từng vị trí | Nhạy với dịch chuyển và thay đổi cường độ |
| Histogram màu toàn ảnh | Phân bố màu chung | Không giữ vị trí hay hình dạng |
| Histogram theo vùng | Phân bố màu và vị trí vùng thô | Nhạy hơn với căn chỉnh |
| HOG | Phân bố hướng biên theo vùng | Không trực tiếp giữ màu; phụ thuộc tham số |

## 6. Giải thích chi tiết

HOG không đếm màu. Nó đếm hướng của biến thiên cường độ. Một đường biên thẳng có gradient chủ yếu theo hướng vuông góc với đường biên; các biên cong hoặc nhiều cạnh tạo ra hỗn hợp hướng khác nhau. Vì vậy, HOG thường hữu ích khi hình dạng và cấu trúc biên quan trọng hơn màu sắc.

Hai tham số quan trọng là kích thước hoặc số lượng cell trên ảnh và số bin hướng trong histogram. Cell nhỏ giữ chi tiết không gian tốt hơn nhưng tạo biểu diễn lớn và có thể nhạy với nhiễu. Cell lớn gộp nhiều thông tin, làm vector gọn hơn nhưng có thể xóa mất cấu trúc nhỏ. Nhiều bin phân biệt hướng tinh hơn, song cũng làm vector dài hơn.

> [!TIP] Chọn độ phân giải
> Hãy bắt đầu bằng cách xác định kích thước vật thể và mức chi tiết cần nhận ra. Sau đó thử cell và bin phù hợp trên tập huấn luyện, rồi chọn cấu hình bằng dữ liệu xác thực.

> [!WARNING] Giới hạn HOG
> HOG vẫn có thể bị ảnh hưởng bởi thay đổi tỉ lệ, xoay, che khuất và căn chỉnh. Chuẩn hóa block giảm ảnh hưởng tương phản cục bộ nhưng không giải quyết mọi biến đổi. Tiền xử lý nhất quán và dữ liệu đa dạng vẫn quan trọng.

SIFT (**Scale-Invariant Feature Transform**, biến đổi đặc trưng bất biến theo tỉ lệ) và SURF (**Speeded-Up Robust Features**, đặc trưng bền vững tăng tốc) là các họ đặc trưng ảnh khác. Chúng thường tìm đặc trưng cục bộ để hỗ trợ so khớp, trong khi HOG mô tả thống kê hướng biên trên lưới. Lựa chọn phụ thuộc vào việc bài toán cần phân loại toàn ảnh, so khớp điểm cục bộ hay xử lý biến đổi hình học.

Trong phân loại, đặc trưng không tự tạo ra dự đoán. Mô hình vẫn cần học từ vector và nhãn. Một bộ phân loại tuyến tính tạo ranh giới tuyến tính trong không gian đặc trưng; SVM có thể dùng kernel để tạo ranh giới linh hoạt hơn. Cần phân biệt bước trích xuất đặc trưng với bước phân loại: thay đổi HOG làm đổi đầu vào, còn thay đổi kernel làm đổi cách SVM phân chia dữ liệu.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn phân loại ảnh chụp hình tròn và hình vuông màu đen trên nền trắng.

1. Nếu dùng pixel thô, nhóm xếp cường độ của từng pixel thành vector. Khi hình dịch nhẹ, nhiều tọa độ trong vector đổi dù nhãn vẫn giữ nguyên. Vì thế, bộ phân loại phải học được biến thiên do vị trí.
2. Nhóm tính histogram toàn ảnh. Nếu hai hình có cùng diện tích đen và nền trắng như nhau, histogram có thể trùng nhau. Histogram không đủ để phân biệt hình dạng.
3. Nhóm chia ảnh thành vùng con và lập histogram riêng. Cách này giữ được khác biệt thô về vị trí, nhưng hình dạng vẫn chưa được mô tả trực tiếp.
4. Nhóm chuyển ảnh sang xám, tính gradient Sobel, rồi lập HOG trên các cell. Biên hình vuông tập trung vào các hướng cạnh đặc trưng; biên hình tròn đổi hướng liên tục hơn. Phân bố hướng giữa các vùng có thể giúp bộ phân loại phân biệt hai hình.
5. Nhóm nối vector HOG và huấn luyện SVM. Họ thử cấu hình cell, bin và kernel, rồi dùng dữ liệu xác thực để chọn cấu hình. Đây là cách kiểm tra khả năng khái quát thay vì chỉ nhìn kết quả trên dữ liệu huấn luyện.

Lý do chọn HOG ở đây là nhãn phụ thuộc nhiều vào hình dạng hơn màu. Nếu màu là tín hiệu chính, histogram màu có thể là đặc trưng bổ sung hữu ích; hai loại đặc trưng có thể được nối lại nếu được chuẩn hóa và đánh giá phù hợp.

## 8. Thực hành

Tự thiết kế cách biểu diễn ảnh cho bài toán phân biệt hình tròn đỏ và hình vuông xanh trên nền sáng. Viết câu trả lời ngắn cho từng mục:

- [ ] Nêu một điểm yếu của pixel thô khi vật thể dịch chuyển.
- [ ] Mô tả điều histogram màu toàn ảnh giữ lại và điều nó làm mất.
- [ ] Chọn giữa histogram theo vùng, HOG hoặc kết hợp; giải thích vì sao.
- [ ] Nêu các bước HOG từ ảnh đầu vào đến vector.
- [ ] Chỉ ra tham số HOG nào bạn sẽ điều chỉnh và dùng dữ liệu nào để chọn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Pixel thô thay đổi mạnh theo vị trí từng pixel khi vật dịch chuyển. Histogram màu toàn ảnh giữ phân bố màu nhưng làm mất vị trí và hình dạng. Vì hai lớp khác cả màu lẫn hình dạng, có thể thử nối histogram màu theo vùng với HOG: histogram giúp giữ tín hiệu đỏ/xanh và HOG mô tả biên. Quy trình HOG gồm chuyển xám, tính gradient, chia cell, lập histogram hướng, chuẩn hóa block và nối vector. Có thể điều chỉnh cell và số bin, sau đó chọn cấu hình bằng dữ liệu xác thực.

</details>

## 9. Những lỗi thường gặp

- **Nhầm histogram màu với mô tả hình dạng** — histogram cho biết phân bố màu, không cho biết các màu hoặc pixel tạo thành hình gì.
- **Nhầm HOG với kernel** — HOG tạo vector đặc trưng; kernel là thành phần của SVM, không phải một loại HOG.
- **Nhầm chuẩn hóa block với bất biến hoàn toàn trước ánh sáng** — chuẩn hóa giảm ảnh hưởng tương phản cục bộ nhưng không loại bỏ mọi thay đổi ánh sáng.
- **Nhầm màu kênh với cấu trúc biên** — màu đỏ/xanh giúp phân biệt sắc độ; gradient mô tả hướng biến thiên cường độ.

## 10. Giải thích bằng lời của bạn

1. Vì sao vector pixel thô có thể đổi nhiều khi ảnh chỉ dịch nhẹ?
2. Hãy giải thích bằng ví dụ vì sao hai hình khác nhau có thể có histogram màu giống nhau.
3. HOG lưu lại thông tin gì trong mỗi cell và vì sao cần chuẩn hóa block?
4. Trong một bài toán của bạn, khi nào bạn sẽ chọn histogram màu, HOG hoặc kết hợp cả hai?

## 11. Câu hỏi ôn tập

### Câu 1

Khi chọn learning rate cho quá trình huấn luyện bộ phân loại, cách nào hợp lý?

A. Chọn ngẫu nhiên một giá trị rồi giữ nguyên cho mọi bài toán  
B. Dùng dữ liệu xác thực để so sánh các lựa chọn  
C. Luôn đặt learning rate bằng 1  
D. Chọn giá trị lớn nhất để giảm số vòng lặp  

**Đáp án:** B. **Giải thích:** Dữ liệu xác thực giúp so sánh khả năng tổng quát hóa; learning rate không luôn bằng 1 và cần điều chỉnh theo bài toán.

### Câu 2

SVM có thể dùng các kernel nào? Chọn phương án KHÔNG phải kernel.

A. Kernel đa thức  
B. Kernel tuyến tính  
C. Kernel radial basis function  
D. Histogram of Oriented Gradients  

**Đáp án:** D. **Giải thích:** HOG là phương pháp trích xuất đặc trưng; tuyến tính, đa thức và RBF là các kernel thường dùng.

### Câu 3

Phát biểu nào mô tả đúng sự khác biệt giữa logistic regression và softmax?

A. Softmax thường dùng trực tiếp cho phân loại nhiều lớp; logistic regression nhị phân là trường hợp hai lớp  
B. Chỉ logistic regression mới có thể tạo đầu ra xác suất  
C. Hai phương pháp luôn giống hệt nhau trong mọi bài toán  
D. Softmax chỉ dùng để phát hiện biên trong ảnh  

**Đáp án:** A. **Giải thích:** Softmax thường biểu diễn xác suất trên nhiều lớp; logistic regression nhị phân thường dùng sigmoid, và hai cách không giống hệt trong mọi trường hợp.

### Câu 4

Các cách nào có thể mở rộng bộ phân loại hai lớp thành phân loại nhiều lớp? (chọn nhiều)

A. One-vs-rest  
B. One-vs-one  
C. Đổi ảnh sang thang xám  
D. Tăng số bin HOG  

**Đáp án:** A, B. **Giải thích:** One-vs-rest và one-vs-one tổ hợp các bộ phân loại nhị phân cho nhiều lớp; đổi ảnh xám hay tăng bin không tự mở rộng bộ phân loại.

### Câu 5

Phương pháp nào thường hỗ trợ phân loại nhiều lớp trực tiếp mà không cần dựng nhiều bộ phân loại nhị phân?

A. Hồi quy logistic nhị phân  
B. Softmax  
C. SVM nhị phân tuyến tính  
D. Kernel RBF  

**Đáp án:** B. **Giải thích:** Softmax tạo phân phối trên nhiều lớp trong một mô hình; kernel là thành phần của bộ phân loại, không phải phương pháp phân loại riêng.

### Câu 6

Ảnh thang độ xám thông thường có bao nhiêu kênh cường độ?

A. Một  
B. Hai  
C. Ba  
D. Bốn  

**Đáp án:** A. **Giải thích:** Mỗi pixel xám được biểu diễn bằng một giá trị cường độ.

### Câu 7

Đúng hay sai: phân loại ảnh có thể gặp thay đổi do tỉ lệ, ánh sáng và vật thể bị che khuất.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả scaling, illumination và occlusion đều có thể làm thay đổi biểu diễn ảnh hoặc che mất dấu hiệu nhận dạng.

### Câu 8

Giả sử một bộ phân loại cần tìm ranh giới phân tách ảnh hổ và sư tử trong không gian đặc trưng. Thuật toán nào được thiết kế để tìm siêu phẳng phân tách có biên phù hợp?

A. K-means  
B. K-nearest neighbors  
C. Support Vector Machine  
D. Histogram màu  

**Đáp án:** C. **Giải thích:** SVM tìm ranh giới phân tách dựa trên biên; K-means là thuật toán gom cụm, KNN dựa vào láng giềng và histogram là đặc trưng.

### Câu 9

Trong một mảng số, hàm argmax trả về gì?

A. Mảng đã được sắp xếp tăng dần  
B. Giá trị lớn nhất của mảng  
C. Chỉ số của giá trị nhỏ nhất  
D. Chỉ số tương ứng với giá trị lớn nhất  

**Đáp án:** D. **Giải thích:** Argmax trả về vị trí chỉ số đạt giá trị lớn nhất, không phải bản thân giá trị đó.

### Câu 10

Một SVM dùng kernel RBF đạt độ chính xác hoàn hảo trên dữ liệu huấn luyện nhưng chỉ đạt mức thấp hơn nhiều trên dữ liệu xác thực. Nếu dấu hiệu này cho thấy mô hình quá khớp, nên thử điều chỉnh gamma theo hướng nào?

A. Tăng gamma để ranh giới linh hoạt hơn  
B. Giảm gamma để mỗi điểm ảnh hưởng trên vùng rộng hơn  
C. Giữ gamma vì kết quả huấn luyện đã hoàn hảo  
D. Đổi gamma thành số lớp của bài toán  

**Đáp án:** B. **Giải thích:** Gamma thấp hơn thường làm ảnh hưởng của từng điểm rộng hơn và ranh giới bớt cục bộ, là một hướng thử khi quá khớp; cần xác nhận bằng dữ liệu xác thực.

### Câu 11

Vì sao histogram màu toàn ảnh có thể không phân biệt được hình tròn đen và hình vuông đen trên nền trắng, và HOG có thể bổ sung thông tin gì?

**Đáp án:** Histogram toàn ảnh chỉ đếm phân bố màu hoặc cường độ nên hai hình có cùng số pixel đen và trắng có thể cho histogram giống nhau. HOG thống kê hướng gradient theo từng vùng, nhờ đó có thể giữ dấu hiệu về cấu trúc biên giúp phân biệt hình dạng.

## 12. Tóm tắt kiến thức

- Pixel thô giữ vị trí chi tiết nhưng có thể nhạy với dịch chuyển và biến đổi cường độ.
- Histogram màu tóm tắt phân bố màu; histogram toàn ảnh không giữ vị trí hay hình dạng.
- Histogram theo vùng giữ lại một phần thông tin không gian bằng cách thống kê từng vùng.
- HOG đếm hướng gradient theo cell, chuẩn hóa các block rồi nối thành vector đặc trưng.
- HOG có thể kết hợp với SVM; cell, bin và kernel cần được chọn phù hợp với dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM), Coursera
- Histogram of Oriented Gradients
- Scale-Invariant Feature Transform
- Speeded-Up Robust Features
- Support Vector Machines và kernel methods

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phân loại ảnh bằng học máy](./09-on-tap-phan-loai-anh-bang-hoc-may.md) để hệ thống hóa các bộ phân loại, đặc trưng ảnh và cách đánh giá lựa chọn mô hình.
