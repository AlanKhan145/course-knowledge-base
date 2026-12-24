---
id: "nmkhdl--17"
title: "Gom cụm và giảm chiều dữ liệu"
description: "Giải thích cách gom các quan sát tương tự và giảm số chiều để khám phá cấu trúc dữ liệu hiệu quả hơn."
order: 3
duration: 28
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "gom-cum", "giam-chieu", "hoc-khong-giam-sat"]
objectives:
  - "Giải thích gom cụm và vì sao đây là một dạng học không giám sát."
  - "So sánh gom cụm phân cấp với K-means và mô tả yêu cầu của mỗi phương pháp."
  - "Phân biệt các cách đo khoảng cách và chọn cách phù hợp với kiểu dữ liệu."
  - "Nêu lý do, lợi ích và giới hạn của giảm chiều dữ liệu."
prerequisites:
  - "Biểu đồ khám phá: histogram, box, độ lệch, scatter"
assessment: true
---

# Gom cụm và giảm chiều dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Gom cụm tìm nhóm quan sát tương tự khi chưa có nhãn; giảm chiều giúp biểu diễn dữ liệu bằng ít đặc trưng hơn. Hai hướng này hỗ trợ khám phá cấu trúc, trực quan hóa và xử lý dữ liệu nhiều đặc trưng.

## 1. Tổng quan

Sau khi dùng thống kê mô tả và biểu đồ để quan sát phân bố, ta có thể muốn biết dữ liệu tự hình thành những nhóm nào. Gom cụm trả lời câu hỏi đó mà không cần nhãn có sẵn. Tuy nhiên, kết quả phụ thuộc vào cách định nghĩa “gần nhau”, cách thuật toán ghép nhóm và cách ta diễn giải cụm. Khi dữ liệu có quá nhiều đặc trưng, giảm chiều có thể làm cho việc phân tích và trực quan hóa dễ hơn. Bài này nối tiếp việc khám phá bằng biểu đồ và chuẩn bị cho việc học các phương pháp học máy.

## 2. Mục tiêu học tập

- [ ] Giải thích gom cụm và vì sao đây là một dạng học không giám sát.
- [ ] So sánh gom cụm phân cấp với K-means và mô tả yêu cầu của mỗi phương pháp.
- [ ] Phân biệt các cách đo khoảng cách và chọn cách phù hợp với kiểu dữ liệu.
- [ ] Nêu lý do, lợi ích và giới hạn của giảm chiều dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Biểu đồ khám phá: histogram, box, độ lệch, scatter](./02-bieu-do-kham-pha-histogram-box-do-lech-scatter.md). Cần nhớ một quan sát có thể được mô tả bởi nhiều đặc trưng, và biểu đồ scatter giúp xem quan hệ giữa hai đặc trưng. Khoảng cách chỉ có ý nghĩa khi biết đặc trưng đang đo gì và dùng thang đo nào.

## 4. Thử đoán trước

1. Nếu dữ liệu không có nhãn “khách hàng trung thành” hay “khách hàng mới”, thuật toán vẫn có thể tìm nhóm không?
2. Hai điểm có thể gần nhau theo một cách đo nhưng xa nhau theo cách khác không?
3. Nếu biểu diễn dữ liệu từ nhiều chiều thành hai chiều, thông tin nào có thể bị mất?

## 5. Kiến thức cốt lõi

### 5.1. Gom cụm và học không giám sát

**Clustering** (gom cụm) là cách nhóm các điểm dữ liệu tương tự nhau theo tiêu chí đã xác định. Ví dụ, tiêu chí có thể dựa trên khoảng cách giữa các điểm. Gom cụm là một dạng **unsupervised learning** (học không giám sát): thuật toán không cần nhãn cho từng quan sát để hình thành nhóm. Nó tìm cấu trúc từ chính các đặc trưng đầu vào.

“Nhóm tự nhiên” không phải lúc nào cũng tồn tại rõ ràng. Người phân tích phải chọn cách đo độ tương tự, thuật toán, tham số và cách xem kết quả. Sau đó cần diễn giải cụm bằng ngữ cảnh thực tế, thay vì cho rằng tên cụm tự nói lên ý nghĩa.

### 5.2. Hai cách tiếp cận gom cụm

**Hierarchical clustering** (gom cụm phân cấp) thường dùng hướng kết tụ (**agglomerative**): bắt đầu từ các điểm riêng lẻ, ghép hai điểm gần nhau nhất thành một cụm, rồi tiếp tục ghép các điểm hoặc cụm gần nhất. Kết quả là cây phân cấp gọi là **dendrogram**. Cây cho thấy thứ tự ghép và có thể chọn mức cắt để tạo số cụm phù hợp.

**Flat clustering** (gom cụm phẳng) tạo một cách chia dữ liệu thành các cụm, không biểu diễn toàn bộ quan hệ lồng nhau thành cây. **K-means** (K-trung bình) là phương pháp phân tách phổ biến: chọn trước số cụm, gán mỗi quan sát vào tâm cụm gần nhất, tính lại tâm (**centroid**) từ các điểm đang được gán, rồi lặp lại việc gán và cập nhật. Kết quả là mỗi quan sát thuộc về một cụm dựa theo tâm cụm.

| Khía cạnh | Phân cấp kết tụ | K-means |
|---|---|---|
| Khởi đầu | Mỗi điểm là cụm riêng | Chọn số cụm và điểm khởi đầu cho tâm |
| Bước chính | Ghép cặp điểm hoặc cụm gần nhất | Gán điểm vào tâm gần nhất rồi cập nhật tâm |
| Kết quả | Cây dendrogram | Các cụm quanh tâm, mỗi điểm được gán một tâm |
| Điều cần quyết định | Khoảng cách và luật ghép cụm | Hàm khoảng cách, số cụm và cách khởi đầu tâm |

### 5.3. Đo độ gần

Một phương pháp gom cụm cần cách đo mức gần nhau giữa các quan sát. Với dữ liệu liên tục, khoảng cách Euclidean đo đoạn thẳng ngắn nhất giữa hai điểm: $d(A,B)=\sqrt{\sum_i (A_i-B_i)^2}$. Khoảng cách Manhattan cộng độ chênh tuyệt đối theo từng trục: $d(A,B)=\sum_i |A_i-B_i|$, giống đi trên lưới phố chỉ theo chiều ngang và dọc.

Độ tương tự tương quan (**correlation similarity**) so sánh cách các đặc trưng cùng biến thiên. Khoảng cách cosine xem góc giữa hai vector: $d_{\cos}(A,B)=1-\frac{A\cdot B}{\|A\|\|B\|}$. Nó hữu ích khi hướng quan trọng hơn độ lớn, chẳng hạn so sánh hai hồ sơ có tỷ lệ đặc trưng giống nhau nhưng tổng mức khác nhau. Với dữ liệu rời rạc, cần cân nhắc cách mã hóa và định nghĩa khoảng cách; Manhattan có thể được dùng khi các tọa độ biểu diễn các bước/chênh lệch có ý nghĩa. Không có một độ đo tốt nhất cho mọi dữ liệu.

**Luật ghép cụm** (linkage) quy định khoảng cách giữa hai cụm được tính thế nào, chẳng hạn dựa trên hai điểm gần nhất, xa nhất hoặc khoảng cách trung bình giữa các điểm. Luật này ảnh hưởng đến hình dạng các cụm trong phân cấp. Cần thống nhất độ đo và luật ghép với bài toán, thay vì xem chúng là chi tiết mặc định.

### 5.4. Giảm chiều dữ liệu

**Dimensionality reduction** (giảm chiều) là hướng tiếp cận làm giảm kích thước biểu diễn dữ liệu. Dữ liệu nhiều đặc trưng có thể khiến một số thuật toán phân tích và học máy hoạt động kém hiệu quả. Đặc trưng không liên quan hoặc dư thừa tạo nhiễu; số chiều nguyên thủy cũng có thể ít hơn số cột đang quan sát vì nhiều cột phản ánh cùng một khía cạnh.

Khi số chiều tăng, số mẫu cần có để đạt cùng chất lượng có thể tăng theo cấp số nhân. Trong thực tế, số quan sát thường cố định; dữ liệu trở nên thưa so với không gian có thể có. Hiệu năng của hàm phân lớp cũng có thể giảm khi thêm đặc trưng không hữu ích. Giảm chiều có ba lợi ích thường gặp: đưa dữ liệu về 2 hoặc 3 chiều để hình dung, nén để giảm chi phí lưu trữ và truy xuất, và giảm nhiễu bằng cách bỏ hoặc gộp thông tin không cần thiết. Việc giảm chiều có thể làm mất tín hiệu hữu ích, nên cần kiểm tra phần thông tin còn giữ được.

```mermaid
flowchart LR
A["Quan sát và đặc trưng"] --> B["Chọn độ đo"]
B --> C["Gom cụm"]
A --> D["Giảm chiều"]
D --> E["Trực quan hóa hoặc phân tích"]
C --> E
```

## 6. Giải thích chi tiết

Chọn khoảng cách là một giả định về ý nghĩa của dữ liệu. Với Euclidean, chênh lệch lớn ở một trục bị bình phương nên có thể chi phối kết quả. Vì vậy, nếu các đặc trưng có đơn vị hoặc thang đo khác nhau, cần chuẩn hóa phù hợp trước khi tính khoảng cách. Manhattan cộng chênh lệch theo trục và thường ít bị một sai khác lớn chi phối hơn Euclidean, nhưng vẫn phụ thuộc thang đo. Cosine chú trọng hướng vector, còn tương quan chú trọng kiểu biến thiên; hai cách này không đồng nghĩa trong mọi trường hợp.

K-means yêu cầu số cụm và khởi tạo tâm. Kết quả có thể thay đổi theo khởi tạo, và tâm trung bình phù hợp hơn với cụm có dạng tương đối gọn trong không gian đặc trưng. Vì vậy, hãy xem kết quả như một mô hình hóa dữ liệu, không phải sự thật duy nhất. Gom cụm phân cấp cung cấp nhiều mức để xem, nhưng việc chọn độ đo, luật ghép và mức cắt cây vẫn cần phán đoán.

> [!TIP] Mẹo
> Trước khi gom cụm, ghi rõ mỗi đặc trưng đo gì, đơn vị nào và vì sao các quan sát gần nhau theo độ đo đã chọn lại có ý nghĩa trong bài toán.

> [!WARNING] Cảnh báo
> Hình chiếu 2D có thể che khuất khác biệt ở các chiều bị loại bỏ. Cụm nhìn tách biệt trên hình không tự động chứng minh chúng tách biệt trong không gian ban đầu.

> [!NOTE] Ghi chú
> Giảm chiều không đồng nghĩa với xóa tùy tiện các cột. Có thể chọn đặc trưng hoặc biến đổi chúng thành biểu diễn ít chiều hơn; trong cả hai trường hợp cần cân nhắc thông tin bị mất.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn khám phá nhóm khách hàng bằng hai đặc trưng: số lần mua và số tiền chi tiêu. Chưa có nhãn nhóm.

1. Xem đơn vị và thang đo. Nếu tiền có trị số lớn hơn số lần mua rất nhiều, khoảng cách Euclidean có thể bị tiền chi phối; cần cân nhắc chuẩn hóa.
2. Chọn cách đo. Với hai đặc trưng liên tục, Euclidean là lựa chọn trực giác nếu đường thẳng trong mặt phẳng biểu diễn mức khác biệt phù hợp.
3. Chạy K-means sau khi quyết định số cụm và cách khởi tạo tâm. Mỗi khách hàng được gán vào tâm gần nhất; tâm được tính lại từ các khách hàng đã gán cho đến khi ổn định theo tiêu chí thuật toán.
4. Mô tả từng cụm bằng đặc trưng của các thành viên và xem biểu đồ. Không gán nhãn “tốt” hay “xấu” nếu chưa có căn cứ kinh doanh.

Tính tay, với hai điểm A=(1,2) và B=(4,6), Euclidean bằng $\sqrt{3^2+4^2}=5$; Manhattan bằng $|3|+|4|=7$. Hai con số khác nhau vì hai phép đo mô tả hai kiểu đường đi khác nhau.

## 8. Thực hành

Một nhóm phân tích có dữ liệu gồm số lần truy cập, thời lượng phiên và số trang đã xem. Hãy lập kế hoạch khám phá nhóm người dùng, chưa cần chạy thư viện.

- [ ] Viết một câu nêu mục tiêu gom cụm và giải thích vì sao chưa cần nhãn.
- [ ] Chỉ ra một nguy cơ do khác thang đo và cách xử lý trước khi tính khoảng cách.
- [ ] Nêu khi nào chọn phân cấp, khi nào chọn K-means; ghi rõ các quyết định cần có.
- [ ] Giải thích một lợi ích và một rủi ro nếu chiếu dữ liệu xuống hai chiều.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể gom cụm để tìm nhóm phiên truy cập có hành vi tương tự mà không cần nhãn nhóm có sẵn. Thời lượng có thể có thang đo khác số trang; cần xem phân bố và chuẩn hóa có cân nhắc trước khi dùng khoảng cách. Phân cấp phù hợp khi cần xem quan hệ lồng nhau qua dendrogram; K-means phù hợp khi có thể chọn trước số cụm và cần gán mỗi phiên vào một tâm. Chiếu xuống hai chiều giúp quan sát, nhưng có thể làm mất khác biệt ở chiều bị lược bỏ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm gom cụm với phân loại có giám sát** — gom cụm không dựa vào nhãn mục tiêu có sẵn; phân loại học từ nhãn.
- **Nhầm khoảng cách Euclidean với Manhattan** — Euclidean đo đường thẳng; Manhattan cộng chênh lệch theo từng trục.
- **Nhầm tâm cụm với một quan sát đại diện bắt buộc có thật** — centroid thường là trung bình tọa độ và có thể không trùng điểm dữ liệu nào.
- **Nhầm giảm chiều với bảo toàn toàn bộ thông tin** — biểu diễn gọn hơn thường đánh đổi một phần thông tin.

## 10. Giải thích bằng lời của bạn

1. Gom cụm khác phân loại có giám sát ở điểm nào?
2. Vì sao K-means cần xác định số cụm và cách khởi tạo tâm?
3. Hãy giải thích Euclidean, Manhattan hoặc cosine bằng một tình huống đời thường.
4. Giảm chiều giúp việc phân tích ra sao và có thể gây mất mát gì?

## 11. Câu hỏi ôn tập

### Câu 1

Điều gì làm cho gom cụm trở thành một dạng học không giám sát?

A. Thuật toán không cần nhãn nhóm có sẵn để tìm cấu trúc.  
B. Thuật toán luôn dùng dữ liệu không có giá trị thiếu.  
C. Người phân tích không cần lựa chọn cách đo độ gần.  
D. Mỗi cụm được tạo ra đều có ý nghĩa nghiệp vụ rõ ràng.  

**Đáp án:** A. **Giải thích:** Gom cụm tìm nhóm từ đặc trưng mà không cần nhãn; các lựa chọn khác không phải đặc tính bắt buộc.

### Câu 2

Trong gom cụm phân cấp kết tụ, bước khởi đầu thường là gì?

A. Chọn một nhãn đúng cho từng điểm.  
B. Bắt đầu với mỗi điểm là một cụm rồi ghép các cụm gần nhau.  
C. Chiếu dữ liệu về đúng hai chiều.  
D. Tạo ngẫu nhiên một cây không dựa trên khoảng cách.  

**Đáp án:** B. **Giải thích:** Agglomerative bắt đầu từ các cụm đơn điểm rồi gộp dần theo khoảng cách và luật ghép.

### Câu 3

K-means cần quyết định những gì để bắt đầu?

A. Chỉ cần số cột dữ liệu ban đầu.  
B. Chỉ cần tên của các cụm mong muốn.  
C. Hàm khoảng cách, số cụm và cách khởi đầu centroid.  
D. Số nhãn đúng cho từng quan sát trong dữ liệu.  

**Đáp án:** C. **Giải thích:** K-means cần độ đo, số cụm và cách khởi tạo tâm; nó không yêu cầu nhãn đúng.

### Câu 4

Với hai vector có cùng hướng nhưng độ lớn khác nhau, lựa chọn nào tập trung vào khác biệt về hướng?

A. Khoảng cách Manhattan.  
B. Khoảng cách Euclidean.  
C. Khoảng cách theo số hàng.  
D. Khoảng cách cosine.  

**Đáp án:** D. **Giải thích:** Cosine dựa trên góc giữa vector, nên nhấn mạnh hướng thay vì độ lớn.

### Câu 5

Vì sao thêm nhiều đặc trưng không liên quan có thể làm phân tích kém hiệu quả? (chọn nhiều)

A. Chúng có thể tạo nhiễu cho việc đo độ gần.  
B. Chúng luôn làm mọi cụm tách biệt hơn.  
C. Chúng có thể làm tăng yêu cầu dữ liệu để giữ chất lượng.  
D. Chúng tự động cung cấp nhãn đúng cho từng quan sát.  

**Đáp án:** A, C. **Giải thích:** Đặc trưng dư thừa hoặc không liên quan có thể tạo nhiễu; số mẫu cần thiết tăng theo số chiều. Chúng không đảm bảo cụm tốt hay tạo nhãn.

### Câu 6

Đúng hay sai: Dendrogram là cây biểu diễn các cụm phân cấp và thứ tự ghép cụm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dendrogram biểu diễn cách các điểm hoặc cụm được ghép qua các mức.

### Câu 7

Nêu hai lợi ích và một giới hạn của giảm chiều dữ liệu.

**Đáp án:** Giảm chiều có thể giúp trực quan hóa dữ liệu trong 2 hoặc 3 chiều và giảm chi phí lưu trữ, truy xuất. Giới hạn là phép chiếu hoặc biểu diễn mới có thể làm mất thông tin hữu ích.

## 12. Tóm tắt kiến thức

- Gom cụm nhóm quan sát tương tự theo tiêu chí đã chọn và không cần nhãn có sẵn.
- Phân cấp kết tụ gộp dần, tạo dendrogram; K-means gán điểm vào centroid gần nhất và cập nhật tâm.
- Euclidean, Manhattan, cosine và tương quan mô tả những kiểu gần nhau khác nhau; thang đo và luật ghép ảnh hưởng kết quả.
- Giảm chiều hỗ trợ trực quan hóa, nén dữ liệu và giảm nhiễu, nhưng có thể làm mất thông tin.
- Cụm là kết quả của lựa chọn mô hình và cần được diễn giải trong bối cảnh dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Clustering
- Agglomerative Hierarchical Clustering
- K-means
- Dimensionality Reduction

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phân tích và khám phá dữ liệu](./04-on-tap-phan-tich-va-kham-pha-du-lieu.md) để củng cố cách mô tả, trực quan hóa và khám phá cấu trúc dữ liệu.
