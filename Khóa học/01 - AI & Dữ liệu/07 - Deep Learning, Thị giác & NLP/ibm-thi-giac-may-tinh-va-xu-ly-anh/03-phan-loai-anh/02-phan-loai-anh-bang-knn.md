---
id: "ibm-cv--12"
title: "Phân loại ảnh bằng KNN"
description: "Giải thích cách KNN phân loại ảnh bằng láng giềng gần nhất, đánh giá dự đoán và chọn giá trị K phù hợp."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "knn", "phan-loai-anh", "hoc-may"]
objectives:
  - "Giải thích cách KNN biểu diễn ảnh, tính khoảng cách và bỏ phiếu để dự đoán nhãn."
  - "So sánh ảnh hưởng của giá trị K và phân biệt tập huấn luyện, xác thực, kiểm tra."
  - "Tính khoảng cách Euclid và accuracy trên ví dụ nhỏ."
  - "Nhận diện giới hạn của KNN khi phân loại ảnh và nêu cách đánh giá phù hợp."
prerequisites:
  - "Bài toán phân loại ảnh và học có giám sát"
assessment: true
---

# Phân loại ảnh bằng KNN
> [!SUMMARY] Tóm tắt nhanh
> KNN dự đoán nhãn ảnh mới bằng cách tìm những ảnh đã gán nhãn gần nó nhất rồi bỏ phiếu. Bài học này giúp bạn hiểu cách biểu diễn ảnh, chọn K và kiểm tra chất lượng dự đoán.

## 1. Tổng quan
Ở bài [Bài toán phân loại ảnh và học có giám sát](./01-bai-toan-phan-loai-anh-va-hoc-co-giam-sat.md), ta đã xác định đầu vào là ảnh và đầu ra là một nhãn. KNN là một cách trực tiếp để tạo dự đoán: so ảnh mới với ví dụ đã biết thay vì học một công thức tham số phức tạp. Ý tưởng dễ hình dung, nhưng kết quả phụ thuộc mạnh vào cách biểu diễn ảnh và đo độ gần. Ta sẽ lần lượt xem quy trình dự đoán, đánh giá và chọn số láng giềng.

## 2. Mục tiêu học tập
- [ ] Giải thích cách KNN biểu diễn ảnh, tính khoảng cách và bỏ phiếu để dự đoán nhãn.
- [ ] So sánh ảnh hưởng của giá trị K và phân biệt tập huấn luyện, xác thực, kiểm tra.
- [ ] Tính khoảng cách Euclid và accuracy trên ví dụ nhỏ.
- [ ] Nhận diện giới hạn của KNN khi phân loại ảnh và nêu cách đánh giá phù hợp.

## 3. Kiến thức cần chuẩn bị
Bài trước: [Bài toán phân loại ảnh và học có giám sát](./01-bai-toan-phan-loai-anh-va-hoc-co-giam-sat.md). Cần nhớ rằng mỗi ví dụ huấn luyện gồm ảnh đầu vào và nhãn đúng; mô hình dùng chúng để dự đoán nhãn cho ảnh chưa biết. Một ảnh số có thể chuyển thành dãy số, tức vector. Khoảng cách giữa hai vector biểu thị mức khác nhau theo phép đo đã chọn, chứ không nhất thiết là mức giống nhau về ngữ nghĩa.

## 4. Thử đoán trước
1. Nếu ảnh mới có hai ảnh mèo và một ảnh chó trong ba láng giềng gần nhất, nhãn nào được chọn?
2. Vì sao KNN có thể chậm khi tập huấn luyện có rất nhiều ảnh?
3. Tập nào nên dùng để chọn K, và tập nào giữ lại để đánh giá cuối cùng?

## 5. Kiến thức cốt lõi

### 5.1. Ý tưởng KNN
**K-Nearest Neighbors (K láng giềng gần nhất, KNN)** là thuật toán phân loại đơn giản: tìm K điểm dữ liệu đã biết gần mẫu chưa biết nhất, rồi gán cho mẫu nhãn phổ biến nhất trong nhóm đó. “Láng giềng” ở đây được xác định bằng một phép đo khoảng cách. KNN thường không tạo ra một bộ trọng số học được như nhiều mô hình khác; khi dự đoán, nó tra cứu các ví dụ huấn luyện.

Với bài toán mèo và chó, quy ước có thể là $y=0$ cho mèo và $y=1$ cho chó. Kết quả dự đoán ký hiệu là $\hat{y}$ (y-hat). Mở rộng sang lớp khác, chẳng hạn cá, nghĩa là bổ sung ảnh cá cùng nhãn vào dữ liệu; quy tắc bỏ phiếu vẫn áp dụng.

### 5.2. Ảnh thành vector và khoảng cách
Ảnh RGB có ba kênh màu. Có thể ghép giá trị của các kênh thành một vector dài; ảnh xám cũng có thể trải các pixel thành vector. Khi minh họa, ta thường rút gọn mỗi ảnh thành một điểm trong không gian hai chiều để dễ nhìn. Hai trục là hai đặc trưng giả định, không phải toàn bộ pixel của ảnh thật; màu hoặc ký hiệu có thể biểu thị lớp.

**Khoảng cách Euclid (Euclidean distance)** là độ dài đoạn thẳng nối hai vector. Với hai điểm $a=(a_1,a_2)$ và $b=(b_1,b_2)$, khoảng cách là $d(a,b)=\sqrt{(a_1-b_1)^2+(a_2-b_2)^2}$. Trong nhiều chiều, cộng bình phương hiệu của từng thành phần rồi lấy căn bậc hai. Khoảng cách nhỏ hơn nghĩa là gần hơn theo cách biểu diễn đang dùng.

### 5.3. Quy trình dự đoán
Có tập huấn luyện gồm ảnh đã gán nhãn và một ảnh mới. Tính khoảng cách từ ảnh mới đến từng ảnh huấn luyện, lập danh sách gồm ảnh, nhãn và khoảng cách, rồi sắp xếp tăng dần. Lấy K dòng đầu và bỏ phiếu đa số. Lặp lại quy trình cho từng ảnh cần phân loại. Có thể tự cài đặt hoặc dùng thư viện **scikit-learn** (thường viết tắt là sklearn).

```mermaid
flowchart LR
 A["Ảnh mới"] --> B["Tính khoảng cách"]
 C["Ảnh huấn luyện có nhãn"] --> B
 B --> D["Chọn K láng giềng gần nhất"]
 D --> E["Bỏ phiếu nhãn"]
 E --> F["Dự đoán y-hat"]
```

### 5.4. Vai trò của K
Nếu $K=1$, nhãn của một điểm duy nhất quyết định dự đoán. Cách này nhạy với điểm nhiễu hoặc ví dụ bị gán nhãn sai. Chọn $K>1$ giúp quyết định dựa trên nhiều láng giềng. Chẳng hạn với $K=3$, nếu hai trong ba ảnh gần nhất là mèo thì dự đoán là mèo.

| Lựa chọn | Cách quyết định | Đặc điểm cần lưu ý |
|---|---|---|
| $K=1$ | Theo nhãn của một láng giềng | Dễ bị ảnh hưởng bởi một điểm bất thường |
| $K>1$ | Bỏ phiếu trong nhóm láng giềng | Ổn định hơn trước một điểm nhiễu, nhưng vẫn phụ thuộc K |

### 5.5. Chia dữ liệu và đánh giá
Tách dữ liệu thành tập huấn luyện (training set) để làm ví dụ cho mô hình và tập kiểm tra (test set) để đánh giá trên ảnh chưa dùng. Một tỷ lệ phổ biến trong tài liệu khóa học là 70% huấn luyện và 30% kiểm tra; đây là lựa chọn minh họa, không phải quy tắc bắt buộc cho mọi bộ dữ liệu.

Với từng ảnh kiểm tra, ghi số thứ tự, nhãn thật, nhãn dự đoán và giá trị đúng/sai (1/0). **Accuracy (độ chính xác)** là trung bình cột 1/0, tương đương số dự đoán đúng chia tổng số mẫu được đánh giá. Accuracy cho biết tỷ lệ đúng tổng thể, nhưng không mô tả riêng từng lớp.

### 5.6. Chọn K và giới hạn
K là **hyperparameter (siêu tham số)**: người thiết kế chọn giá trị trước khi dùng mô hình. Để chọn, chia dữ liệu thành tập huấn luyện, tập xác thực (validation) và tập kiểm tra. Thử nhiều K bằng tập huấn luyện, so accuracy trên tập xác thực, chọn K tốt nhất theo tiêu chí đã định, rồi đánh giá lựa chọn cuối cùng trên tập kiểm tra. Không dùng tập kiểm tra để thử đi thử lại K, vì khi đó nó không còn là phép kiểm tra độc lập.

KNN phải tính khoảng cách tới các ảnh huấn luyện khi dự đoán nên chậm với tập lớn. So sánh pixel trực tiếp cũng có thể thất bại khi ảnh nhiễu, bị che khuất hoặc chụp ở góc nhìn khác: nội dung cùng loại có thể cách xa trong không gian pixel. Các phương pháp như SVM và CNN là hướng học tiếp để xử lý phân loại mạnh hơn trong nhiều tình huống.

## 6. Giải thích chi tiết
KNN chuyển câu hỏi “ảnh này thuộc lớp nào?” thành câu hỏi “những ví dụ nào gần ảnh này nhất?”. Để cách làm có ý nghĩa, biểu diễn phải giữ được thông tin liên quan. Nếu vector chỉ gồm pixel thô, một dịch chuyển nhỏ của vật thể có thể làm nhiều pixel đổi vị trí. Khi đó khoảng cách Euclid có thể tăng dù ảnh vẫn là cùng một loại. Đây là lý do kết quả không chỉ phụ thuộc vào thuật toán mà còn phụ thuộc vào cách tạo vector và chuẩn hóa dữ liệu.

**Majority voting (bỏ phiếu đa số)** đếm nhãn trong K láng giềng được chọn. K nhỏ phản ứng nhanh với vùng lân cận, nhưng một điểm lạ dễ tác động. K lớn cân nhắc nhiều ví dụ hơn, song có thể để các điểm xa hơn lấn át cấu trúc cục bộ. Không có một K tốt cho mọi tập dữ liệu; cần chọn trên tập xác thực.

> [!TIP] Mẹo
> Khi kiểm tra một dự đoán, hãy nhìn danh sách vài láng giềng gần nhất cùng nhãn và khoảng cách. Điều đó giúp phát hiện trường hợp mô hình dựa vào ví dụ bất thường.

> [!WARNING] Cảnh báo
> Không chọn K dựa trên accuracy của tập kiểm tra. Hãy dành tập xác thực cho lựa chọn này, rồi chỉ dùng tập kiểm tra để báo cáo đánh giá cuối.

Tỷ lệ 70/30 là một cách chia thường gặp theo tài liệu khóa học, nhưng kết quả đánh giá còn phụ thuộc vào cách chia và dữ liệu. Nếu lớp này nhiều hơn lớp kia, accuracy tổng thể có thể che khuất việc mô hình bỏ sót lớp ít mẫu. Vì vậy, cần xem kết quả theo từng lớp khi đánh giá thực tế; các chỉ số chi tiết sẽ được học ở phần phù hợp hơn.

Một lựa chọn kỹ thuật khác là tính khoảng cách theo mọi thành phần vector. Nếu số chiều lớn, việc so sánh lặp lại cho nhiều ảnh có thể tốn tài nguyên. KNN đơn giản về ý tưởng nhưng không đồng nghĩa với dự đoán nhanh ở quy mô lớn. SVM và CNN sẽ được giới thiệu ở các bài sau với cách xây dựng ranh giới phân loại khác.

## 7. Ví dụ minh họa
Giả sử một hệ thống phân loại ảnh mèo và chó biểu diễn mỗi ảnh thành điểm hai chiều. Quy ước mèo là $y=0$, chó là $y=1$. Ảnh mới có vector $q=(2,2)$. Ba ảnh huấn luyện gần đó là mèo $m_1=(1,2)$, chó $c_1=(3,2)$ và mèo $m_2=(2,4)$.

1. Tính khoảng cách từ $q$ đến $m_1$: $\sqrt{(2-1)^2+(2-2)^2}=1$.
2. Tính đến $c_1$: $\sqrt{(2-3)^2+(2-2)^2}=1$.
3. Tính đến $m_2$: $\sqrt{(2-2)^2+(2-4)^2}=2$.
4. Chọn $K=3$. Cả ba điểm đều được chọn; nhãn là mèo, chó, mèo. Hai phiếu mèo thắng một phiếu chó, nên $\hat{y}=0$, tức dự đoán mèo.

Đây là tính tay trên tọa độ minh họa, không phải kết quả thực nghiệm trên ảnh thật. Trong hệ thống thật, mỗi điểm có thể đại diện cho vector nhiều chiều. Danh sách khoảng cách có thể được sắp xếp tăng dần trước khi chọn K; nhãn thật của ảnh mới chỉ dùng được nếu có để đánh giá, không dùng để tạo dự đoán.

## 8. Thực hành
Một bộ kiểm tra có 5 ảnh. Nhãn thật lần lượt là mèo, chó, mèo, chó, mèo; nhãn dự đoán lần lượt là mèo, chó, chó, chó, mèo. Hãy đánh dấu từng dự đoán đúng/sai và tính accuracy.

- [ ] Ghi 1 nếu nhãn dự đoán trùng nhãn thật, nếu không ghi 0.
- [ ] Cộng các giá trị đúng và chia cho tổng số ảnh.
- [ ] Nêu accuracy dưới dạng phân số hoặc phần trăm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Cột đúng/sai là 1, 1, 0, 1, 1. Có 4 dự đoán đúng trên 5 ảnh, nên accuracy là $4/5=0{,}8=80\%$. Phần trăm này được tính tay từ dữ liệu của bài tập.

</details>

## 9. Những lỗi thường gặp
- **Nhầm K với số lớp** — K là số láng giềng được bỏ phiếu; số lớp là số nhãn có thể dự đoán.
- **Nhầm tập xác thực với tập kiểm tra** — dùng tập xác thực để chọn K, giữ tập kiểm tra cho đánh giá cuối.
- **Nhầm khoảng cách pixel với mức giống nhau về ý nghĩa** — khoảng cách chỉ phản ánh vector và phép đo đã chọn.
- **Nhầm accuracy với số dự đoán đúng** — accuracy là tỷ lệ, tức trung bình các giá trị 1/0, không phải số đếm đơn thuần.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả KNN dự đoán nhãn một ảnh mới theo cách bạn sẽ giải thích cho bạn học.
2. Vì sao ảnh RGB và ảnh xám đều có thể biểu diễn thành vector?
3. Điều gì có thể xảy ra khi K bằng 1, và vì sao thử nhiều K trên tập xác thực hữu ích?
4. Hãy nêu một lý do khiến KNN chậm hoặc dự đoán kém với ảnh thực tế.

## 11. Câu hỏi ôn tập

### Câu 1
KNN chọn nhãn cho ảnh mới như thế nào?

A. Chọn nhãn phổ biến nhất trong K ảnh huấn luyện gần nhất  
B. Chọn nhãn của ảnh xa nhất để tăng độ đa dạng  
C. Tính trung bình các nhãn rồi làm tròn theo kích thước ảnh  
D. Gán nhãn theo thứ tự ảnh được đưa vào tập huấn luyện  

**Đáp án:** A. **Giải thích:** KNN tìm K láng giềng gần nhất và bỏ phiếu. Các lựa chọn còn lại không mô tả quy tắc này.

### Câu 2
Trong ví dụ mèo và chó, quy ước $y=0$ cho mèo và $y=1$ cho chó. Nếu 3 láng giềng gần nhất có nhãn mèo, chó, mèo, dự đoán là gì?

A. Chó vì nhãn 1 lớn hơn nhãn 0  
B. Mèo vì nhãn này chiếm đa số hai trên ba  
C. Không thể dự đoán vì hai lớp cùng xuất hiện  
D. Chọn ngẫu nhiên giữa mèo và chó  

**Đáp án:** B. **Giải thích:** Hai trong ba nhãn là mèo, nên bỏ phiếu đa số chọn mèo.

### Câu 3
Khi cần chọn giá trị K, tập nào nên dùng để so sánh accuracy của các lựa chọn trước khi đánh giá cuối?

A. Tập kiểm tra được dùng lặp lại cho từng K  
B. Tập huấn luyện, bằng cách so nhãn với chính nó  
C. Tập xác thực, sau đó đánh giá lựa chọn trên tập kiểm tra  
D. Một tập ảnh mới không có nhãn thật  

**Đáp án:** C. **Giải thích:** Tập xác thực phục vụ chọn K; tập kiểm tra được giữ lại để đánh giá cuối.

### Câu 4
Những nhận định nào đúng về KNN? (chọn nhiều)

A. Ảnh xám có thể biểu diễn thành vector  
B. Khi dự đoán, KNN cần so khoảng cách tới các ví dụ huấn luyện  
C. Tăng K luôn đảm bảo accuracy cao hơn trên mọi dữ liệu  
D. Có thể thêm lớp cá bằng cách bổ sung ảnh cá có nhãn vào dữ liệu  

**Đáp án:** A, B, D. **Giải thích:** Cả ảnh xám và RGB đều có thể biểu diễn thành vector; KNN dựa vào khoảng cách; lớp mới có thể được thêm bằng ví dụ có nhãn. Tăng K không bảo đảm luôn tốt hơn.

### Câu 5
Đúng hay sai: Accuracy có thể tính bằng trung bình cột 1/0 ghi dự đoán đúng hoặc sai trên các ảnh được đánh giá.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trung bình cột chỉ báo đúng/sai chính là số dự đoán đúng chia tổng số mẫu.

### Câu 6
Hai điểm $a=(1,1)$ và $b=(4,5)$ được biểu diễn trong không gian hai chiều. Khoảng cách Euclid giữa chúng bằng bao nhiêu?

A. 4  
B. 5  
C. 6  
D. 7  

**Đáp án:** B. **Giải thích:** Hiệu tọa độ có độ lớn 3 và 4, nên khoảng cách là $\sqrt{3^2+4^2}=5$.

### Câu 7
Nêu quy trình dùng KNN để dự đoán nhãn ảnh mới và giải thích cách chọn K mà không dùng tập kiểm tra để điều chỉnh.

**Đáp án:** Biểu diễn ảnh mới và ảnh huấn luyện thành vector, tính khoảng cách tới từng ảnh huấn luyện, chọn K láng giềng gần nhất rồi bỏ phiếu nhãn. Thử các K trên tập xác thực, chọn K phù hợp và chỉ đánh giá lựa chọn cuối trên tập kiểm tra.

## 12. Tóm tắt kiến thức
- KNN dự đoán bằng nhãn phổ biến nhất trong K ví dụ huấn luyện gần mẫu mới.
- Ảnh RGB hoặc ảnh xám có thể chuyển thành vector; khoảng cách Euclid đo độ dài giữa hai vector.
- K nhỏ nhạy với điểm nhiễu; chọn K bằng tập xác thực.
- Accuracy là trung bình các chỉ báo đúng/sai; tập kiểm tra nên dành cho đánh giá cuối.
- KNN có thể chậm trên dữ liệu lớn và dễ gặp khó khăn với ảnh nhiễu, che khuất hoặc khác góc nhìn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Introduction to Computer Vision and Image Processing (IBM), Coursera.
- K-Nearest Neighbors; Euclidean distance; train, validation và test split; accuracy.

## 14. Bài học tiếp theo
Tiếp theo, học [Bộ phân loại tuyến tính và hàm sigmoid](./03-bo-phan-loai-tuyen-tinh-va-ham-sigmoid.md) để tìm hiểu cách mô hình tạo điểm số và ranh giới phân loại từ dữ liệu.
