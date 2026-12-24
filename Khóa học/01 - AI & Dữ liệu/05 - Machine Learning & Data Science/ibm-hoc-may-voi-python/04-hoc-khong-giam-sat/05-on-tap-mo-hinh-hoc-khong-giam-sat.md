---
id: "ibm-ml--19"
title: "Ôn tập: Mô hình học không giám sát"
description: "Hệ thống hóa phân cụm, giảm chiều và tạo đặc trưng, đồng thời tự kiểm tra cách chọn và sử dụng các kỹ thuật này."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-cum", "giam-chieu"]
objectives:
  - "Giải thích và so sánh các nhóm thuật toán phân cụm trong module."
  - "Mô tả quy trình K-Means, DBSCAN và HDBSCAN cùng các giả định chính."
  - "So sánh PCA, t-SNE và UMAP theo mục tiêu sử dụng và hạn chế."
  - "Vận dụng kiến thức để chọn cách phân cụm, giảm chiều hoặc tạo đặc trưng cho tình huống đơn giản."
prerequisites:
  - "Giảm chiều bằng PCA, t-SNE, UMAP và tạo đặc trưng"
assessment: true
---

# Ôn tập: Mô hình học không giám sát

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối phân cụm, giảm chiều và tạo đặc trưng để giúp bạn chọn kỹ thuật phù hợp với cấu trúc dữ liệu. Nắm được giả định và giới hạn của từng phương pháp giúp tránh diễn giải quá mức kết quả.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module đã đi từ ý tưởng nhóm các điểm tương đồng đến các thuật toán cụ thể: phân cụm phân cấp, K-Means, DBSCAN và HDBSCAN. Sau đó, module mở rộng sang giảm chiều với PCA, t-SNE, UMAP và cách dùng phân cụm để hỗ trợ tạo đặc trưng.

Bài ôn tập giúp bạn nối các lựa chọn đó với dạng dữ liệu và mục tiêu thực tế. Chẳng hạn, nếu cần cụm hình cong và muốn đánh dấu điểm nhiễu, DBSCAN có thể hợp lý hơn K-Means. Nếu cần biểu diễn dữ liệu nhiều chiều trên mặt phẳng, PCA, t-SNE hoặc UMAP có thể tạo phép chiếu để quan sát, nhưng biểu đồ hai chiều không tự chứng minh rằng các cụm có ý nghĩa ngoài đời.

## 2. Mục tiêu học tập — danh sách `- [ ]` (3–4 mục).

- [ ] Giải thích phân cụm và phân biệt phương pháp phân vùng, theo mật độ, phân cấp.
- [ ] Mô tả các bước K-Means, vai trò của centroid và các cách tham khảo để chọn K.
- [ ] So sánh DBSCAN với HDBSCAN và nhận diện core point, border point, noise point.
- [ ] Chọn cách giảm chiều hoặc tạo đặc trưng phù hợp với một mục tiêu cụ thể.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn nên ôn lại [Phân cụm và phân cụm phân cấp](./01-phan-cum-va-phan-cum-phan-cap.md), [K-Means và cách chọn số cụm](./02-k-means-va-cach-chon-so-cum.md), [DBSCAN và HDBSCAN](./03-dbscan-va-hdbscan.md), và [Giảm chiều bằng PCA, t-SNE, UMAP và tạo đặc trưng](./04-giam-chieu-bang-pca-t-sne-umap-va-tao-dac-trung.md). Nếu cần, hãy xem lại cách đo khoảng cách và đọc biểu đồ tán xạ.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Dữ liệu chưa gán nhãn"] --> B["Phân cụm"]
B --> C["K-Means"]
B --> D["DBSCAN và HDBSCAN"]
B --> E["Phân cụm phân cấp"]
A --> F["Giảm chiều"]
F --> G["PCA"]
F --> H["t-SNE và UMAP"]
B --> I["Tạo đặc trưng"]
F --> I
```

Phân cụm tìm nhóm dựa trên độ tương đồng giữa các điểm, thường dùng một hoặc nhiều đặc trưng. K-Means chia thành số cụm định trước và biểu diễn mỗi cụm bằng centroid; phương pháp theo mật độ có thể nhận ra hình dạng phức tạp và điểm nhiễu. Phân cụm phân cấp tạo các cụm lồng nhau, có thể hình dung qua dendrogram. Giảm chiều tạo biểu diễn ít chiều hơn để trực quan hóa hoặc giảm độ phức tạp, còn phân cụm đặc trưng có thể giúp chọn biến đại diện.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Clustering** (phân cụm) | Nhóm điểm dữ liệu sao cho điểm trong cùng cụm tương đồng hơn điểm ở các cụm khác; đây là kỹ thuật học không giám sát. | Gom khách hàng theo hành vi mua. |
| **Partition-based** (phân vùng) | Chia dữ liệu thành K nhóm không chồng lắp. | K-Means gán mỗi điểm vào cụm có tâm gần nhất. |
| **Centroid** (tâm cụm) | Tọa độ trung bình của các điểm đang được gán vào một cụm trong K-Means. | Sau khi gán lại điểm, tâm được cập nhật từ trung bình tọa độ. |
| **Dendrogram** (cây phân cụm) | Sơ đồ cây biểu diễn các cụm lồng nhau và thứ tự gộp hoặc tách. | Cắt cây ở một mức để xem các nhóm. |
| **Agglomerative** (phân cấp kết tụ) | Chiến lược từ dưới lên: bắt đầu mỗi điểm là một cụm rồi gộp dần cụm gần nhau. | Gộp hai thành phố gần nhất trước. |
| **Divisive** (phân cấp chia tách) | Chiến lược từ trên xuống: bắt đầu bằng một cụm chứa toàn bộ dữ liệu rồi chia thành cụm con. | Tiếp tục tách nhóm cho đến tiêu chí dừng. |
| **Cohesion** (độ chặt cụm) | Mức độ các điểm trong cùng cụm gần hoặc tương đồng với nhau. | Cụm có các điểm tập trung gần nhau có độ chặt cao. |
| **Separation** (độ tách cụm) | Mức độ các cụm khác nhau và cách xa nhau. | Hai nhóm cách biệt rõ có độ tách tốt. |
| **Elbow method** (phương pháp khuỷu tay) | Vẽ giá trị hàm mục tiêu theo K rồi tìm điểm đường cong giảm chậm lại rõ rệt. | Điểm gập gợi ý K cần cân nhắc. |
| **Silhouette analysis** (phân tích silhouette) | Đánh giá sự cân bằng giữa độ chặt của điểm trong cụm và độ tách khỏi cụm gần nhất. | Dùng để so sánh các cấu hình cụm. |
| **Davies–Bouldin index** (chỉ số Davies–Bouldin) | Đo mức tương tự trung bình giữa cụm; giá trị thấp hơn thường tốt hơn. | So sánh các kết quả phân cụm trên cùng dữ liệu. |
| **DBSCAN** (phân cụm theo mật độ có nhiễu) | Mở rộng từ “Density-Based Spatial Clustering of Applications with Noise”; nhóm vùng dày đặc và đánh dấu điểm không thuộc cụm là nhiễu. | Nhận dạng hai bán nguyệt móc vào nhau. |
| **Core point** (điểm lõi) | Có ít nhất số điểm tối thiểu trong vùng lân cận bán kính ε, tính cả chính nó. | Điểm ở vùng đông có thể là điểm lõi. |
| **Border point** (điểm biên) | Nằm trong vùng lân cận của điểm lõi nhưng bản thân không đủ điểm lân cận để thành lõi. | Điểm thưa ở rìa cụm. |
| **Noise point** (điểm nhiễu) | Không nằm trong vùng lân cận của bất kỳ điểm lõi nào và không được gán vào cụm. | Một điểm lẻ xa các vùng dày. |
| **HDBSCAN** (DBSCAN phân cấp) | Phương pháp dựa trên độ ổn định của cụm qua các mức mật độ, xây dựng cấu trúc phân cấp rồi chọn cụm ổn định. | Hữu ích khi mật độ địa phương thay đổi. |
| **Dimension reduction** (giảm chiều) | Giảm số đặc trưng đầu vào trong khi cố giữ thông tin hữu ích cho mục tiêu đã chọn. | Chiếu dữ liệu nhiều chiều xuống 2D để quan sát. |
| **PCA** (phân tích thành phần chính) | Phương pháp tuyến tính biến đổi dữ liệu thành các thành phần không tương quan, xếp theo lượng phương sai được giữ lại. | Nén dữ liệu có quan hệ gần tuyến tính. |
| **t-SNE** (nhúng láng giềng ngẫu nhiên phân phối t) | Phương pháp phi tuyến thường dùng để trực quan hóa, ưu tiên giữ quan hệ gần cục bộ nhưng không bảo toàn tốt cấu trúc toàn cục. | Quan sát nhóm ảnh trong biểu diễn 2D. |
| **UMAP** (xấp xỉ và chiếu đa tạp đồng nhất) | Phương pháp phi tuyến dựa trên lý thuyết đa tạp, thường giữ cấu trúc cục bộ và toàn cục tốt hơn t-SNE trong thực tế. | Tạo phép chiếu để khám phá dữ liệu. |
| **Feature engineering** (kỹ thuật tạo đặc trưng) | Tạo hoặc biến đổi đặc trưng từ dữ liệu gốc để biểu diễn thông tin hữu ích hơn và giảm phần dư thừa. | Nhóm các biến tương tự rồi chọn biến đại diện. |
| **Curse of dimensionality** (lời nguyền không gian nhiều chiều) | Khi số chiều tăng, dữ liệu thưa hơn và khoảng cách trở nên khó phân biệt, làm một số thuật toán gặp khó. | Khoảng cách giữa các điểm kém hữu ích hơn khi dữ liệu có nhiều chiều. |
| **Eigenface** (khuôn mặt riêng) | Thành phần chính dùng làm trục trong không gian biểu diễn khuôn mặt. | Chiếu ảnh khuôn mặt lên các thành phần để tạo biểu diễn gọn hơn. |
| **SVM** (máy vectơ hỗ trợ) | Mô hình có giám sát có thể dùng phân loại trên biểu diễn đặc trưng đã giảm chiều. | Dùng vector eigenface để dự đoán danh tính. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 2** kiểm tra lựa chọn K-Means. Trọng tâm là phân biệt cách thuật toán tối ưu với cách nó gán điểm: thuật toán lặp giữa gán điểm vào centroid gần nhất và cập nhật centroid bằng trung bình. Elbow chỉ gợi ý K từ đường cong hàm mục tiêu; nó không phải quy tắc đảm bảo tìm ra số lớp thật. Vì vậy, phương án nói K-Means tự phát hiện K không đúng.

**Câu 5** hỏi cách nhận diện điểm DBSCAN. Hãy xét hai điều kiện theo thứ tự: điểm lõi có đủ số điểm trong ε-neighborhood; điểm biên không đủ điều kiện lõi nhưng nằm trong vùng lân cận của lõi; điểm nhiễu không nằm trong vùng lân cận của lõi nào. Không nên gọi mọi điểm ngoài vùng dày là nhiễu, vì điểm biên có thể vẫn thuộc cụm.

**Câu 8** phân biệt PCA, t-SNE và UMAP. Nếu mục tiêu là giữ các quan hệ gần khi vẽ dữ liệu, t-SNE là lựa chọn thường gặp, nhưng khoảng cách giữa các nhóm xa nhau trên bản đồ không nên được xem là cấu trúc toàn cục đáng tin. PCA tuyến tính và xếp thành phần theo phương sai; UMAP cũng phi tuyến và thường cân bằng cấu trúc cục bộ, toàn cục tốt hơn t-SNE. Các phương án gán tính phi tuyến cho PCA hoặc khẳng định t-SNE giữ toàn cục là sai.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **K-Means và DBSCAN:** K-Means cần K và đại diện cụm bằng centroid; DBSCAN cần ngưỡng mật độ ε cùng số điểm tối thiểu, có thể để điểm thành nhiễu.
- **Agglomerative và divisive:** agglomerative khởi đầu từ nhiều cụm nhỏ rồi gộp; divisive khởi đầu từ một cụm rồi tách.
- **Điểm biên và điểm nhiễu:** điểm biên nằm gần một điểm lõi nên được đưa vào cụm; điểm nhiễu không nằm trong vùng lân cận của lõi nào.
- **PCA và t-SNE:** PCA là phép biến đổi tuyến tính, ưu tiên phương sai; t-SNE phi tuyến và chủ yếu giữ cấu trúc lân cận cục bộ.
- **Giảm chiều và chọn đặc trưng:** giảm chiều có thể tạo trục mới như thành phần chính; chọn đặc trưng đại diện giữ lại một số biến ban đầu.
- **Phân cụm và phân loại:** phân cụm tìm nhóm không cần nhãn; phân loại học từ nhãn để dự đoán lớp.

> [!WARNING] Cẩn trọng diễn giải
> Kết quả phân cụm không tự xác nhận rằng nhóm tìm được là các lớp thật. Kiểm tra ý nghĩa theo mục tiêu, đặc trưng, dữ liệu nhiễu và cách biểu diễn trước khi dùng kết quả để ra quyết định.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Một nhóm muốn chia khách hàng thành các nhóm theo mức độ tương đồng mà chưa có nhãn nhóm sẵn. Kỹ thuật nào phù hợp nhất?

A. Phân cụm  
B. Hồi quy tuyến tính  
C. Phân loại có giám sát  
D. Tính trung bình từng cột  

**Đáp án:** A. **Giải thích:** Phân cụm tìm nhóm trong dữ liệu chưa gán nhãn. Hồi quy dự đoán giá trị, phân loại cần nhãn, còn tính trung bình không tự tạo nhóm.

### Câu 2

K-Means lặp lại hai thao tác nào để tạo K cụm?

A. Tính nhãn thật rồi huấn luyện cây quyết định  
B. Gán điểm vào tâm gần nhất rồi cập nhật tâm bằng trung bình điểm trong cụm  
C. Loại mọi điểm xa khỏi dữ liệu rồi giữ nguyên các tâm ban đầu  
D. Tạo dendrogram rồi cắt cây mà không dùng khoảng cách  

**Đáp án:** B. **Giải thích:** K-Means luân phiên gán điểm theo centroid gần nhất và cập nhật centroid. Các lựa chọn khác mô tả thuật toán hay thao tác khác.

### Câu 3

Khi dùng Elbow method để cân nhắc số cụm cho K-Means, người phân tích thường tìm điều gì?

A. K lớn nhất có thể chạy được  
B. Điểm có silhouette bằng không  
C. Điểm đường cong hàm mục tiêu bắt đầu giảm chậm rõ rệt  
D. Số đặc trưng bằng số hàng dữ liệu  

**Đáp án:** C. **Giải thích:** Điểm gập khuỷu gợi ý phần lợi ích giảm thêm khi tăng K bắt đầu nhỏ đi. Elbow là công cụ tham khảo, không bảo đảm K đúng với lớp thực.

### Câu 4

Đúng hay sai: K-Means thường phù hợp với cụm lồi và có thể nhạy với ngoại lai vì mục tiêu dựa trên khoảng cách bình phương tới centroid.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** K-Means tối thiểu tổng bình phương khoảng cách trong cụm, nên điểm xa có thể ảnh hưởng mạnh đến centroid. Cụm phi lồi thường không phù hợp với giả định thực dụng của thuật toán.

### Câu 5

Trong DBSCAN, một điểm nằm trong vùng ε của điểm lõi nhưng bản thân không có đủ số điểm lân cận tối thiểu được gọi là gì?

A. Centroid  
B. Noise point  
C. Core point  
D. Border point  

**Đáp án:** D. **Giải thích:** Đó là điểm biên. Điểm lõi phải đạt ngưỡng số điểm trong vùng ε; điểm nhiễu không nằm trong vùng lân cận của điểm lõi nào.

### Câu 6

DBSCAN yêu cầu người dùng cung cấp những tham số cốt lõi nào?

A. Số cây và độ sâu tối đa  
B. Số điểm tối thiểu trong vùng lân cận và bán kính ε  
C. Số thành phần chính và phương sai cần giữ  
D. Số lớp thật và tỷ lệ huấn luyện  

**Đáp án:** B. **Giải thích:** DBSCAN dùng ngưỡng số điểm tối thiểu và ε để xác định mật độ lân cận. Các cặp tham số còn lại thuộc bài toán hoặc thuật toán khác.

### Câu 7

Giả sử nhóm phân tích bản đồ các điểm dịch vụ có mật độ rất khác nhau giữa các vùng và muốn thử phương pháp phân cấp dựa trên độ ổn định của cụm. Phương pháp nào phù hợp nhất?

A. HDBSCAN  
B. K-Means với K bằng số vùng trên bản đồ  
C. PCA  
D. Hồi quy logistic  

**Đáp án:** A. **Giải thích:** HDBSCAN xây dựng cấu trúc phân cấp theo mật độ và chọn cụm ổn định, linh hoạt hơn khi mật độ địa phương khác nhau. K-Means cần K và không mô hình hóa nhiễu theo cách này; PCA giảm chiều, logistic là phân loại.

### Câu 8

Một người muốn trực quan hóa quan hệ lân cận cục bộ trong dữ liệu nhiều chiều và chấp nhận rằng cấu trúc toàn cục có thể không được bảo toàn. Phát biểu nào phù hợp nhất?

A. PCA là thuật toán phi tuyến, còn t-SNE giữ chính xác cấu trúc toàn cục  
B. UMAP không có siêu tham số và luôn cho kết quả giống nhau  
C. t-SNE là phi tuyến, thường giữ quan hệ gần nhưng không bảo toàn cấu trúc toàn cục  
D. K-Means là thuật toán giảm chiều để tạo mặt phẳng  

**Đáp án:** C. **Giải thích:** t-SNE thường dùng để trực quan hóa và ưu tiên cấu trúc cục bộ. PCA là tuyến tính; UMAP vẫn có siêu tham số; K-Means là phân cụm.

### Câu 9

Trong quy trình nhận diện khuôn mặt được nêu trong module, vai trò của PCA và SVM là gì?

A. PCA gán nhãn danh tính; SVM nén ảnh thành 150 thành phần  
B. PCA tạo không gian đặc trưng eigenface; SVM dự đoán danh tính từ biểu diễn đó  
C. PCA phát hiện nhiễu; SVM chọn số cụm bằng Elbow  
D. PCA tạo nhãn; SVM dựng dendrogram  

**Đáp án:** B. **Giải thích:** PCA được dùng để tạo biểu diễn gọn từ các thành phần chính; SVM là mô hình có giám sát dùng biểu diễn đó để dự đoán danh tính. Các vai trò còn lại bị đảo hoặc gán nhầm.

### Câu 10

Một nhóm có năm đặc trưng, trong đó ba đặc trưng đầu có phân phối giống nhau. Theo ví dụ tạo đặc trưng bằng phân cụm, hướng xử lý nào hợp lý?

A. Bỏ toàn bộ dữ liệu vì có biến tương tự  
B. Dùng K-Means với K bằng năm rồi giữ mọi biến  
C. Dùng DBSCAN trên nhãn mục tiêu để tạo thêm lớp  
D. Gom các đặc trưng tương tự, rồi cân nhắc chọn một biến đại diện  

**Đáp án:** D. **Giải thích:** Phân cụm đặc trưng có thể nhóm các cột tương tự để hỗ trợ chọn đại diện và giảm dư thừa. Đây là cách hỗ trợ lựa chọn, không phải quy tắc tự động bảo đảm đặc trưng đại diện luôn tối ưu.

### Câu 11

Mục tiêu nào sau đây là lợi ích của giảm chiều trước khi phân cụm dữ liệu nhiều chiều? (chọn nhiều)

A. Làm biểu diễn dễ trực quan hóa hơn ở 2D hoặc 3D  
B. Bảo đảm mọi cụm tìm được đều là lớp thật  
C. Giảm số chiều cần dùng khi tính khoảng cách  
D. Loại bỏ nhu cầu kiểm tra nhiễu và giả định thuật toán  

**Đáp án:** A, C. **Giải thích:** Giảm chiều có thể hỗ trợ trực quan hóa và giảm độ phức tạp khi tính khoảng cách. Nó không bảo đảm cụm là lớp thật, cũng không loại bỏ nhu cầu kiểm tra dữ liệu.

### Câu 12

Đúng hay sai: UMAP là phương pháp phi tuyến dựa trên lý thuyết đa tạp và trong thực tế thường hiệu quả hơn t-SNE, nhưng vẫn có thể cần tinh chỉnh siêu tham số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** UMAP có các đặc điểm đó; kết quả phụ thuộc dữ liệu và cấu hình, nên không nên hiểu là luôn tốt nhất.

### Câu 13

Nêu khác biệt giữa agglomerative và divisive trong phân cụm phân cấp.

**Đáp án:** Agglomerative bắt đầu với mỗi điểm là một cụm rồi gộp dần các cụm gần nhau. Divisive bắt đầu với một cụm chứa toàn bộ dữ liệu rồi chia thành các cụm con.

### Câu 14

Đúng hay sai: Khi giảm số chiều của dữ liệu xuống hai chiều, biểu đồ thu được luôn bảo toàn chính xác mọi khoảng cách giữa các điểm ở không gian ban đầu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phép chiếu xuống ít chiều thường làm mất một phần thông tin hoặc thay đổi khoảng cách. Mức độ bảo toàn phụ thuộc phương pháp và mục tiêu của phép chiếu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Phân cụm là học không giám sát, tìm nhóm điểm tương đồng để hỗ trợ khám phá dữ liệu, phân đoạn, nén hoặc phát hiện bất thường.
- K-Means nhanh và mở rộng tốt, nhưng cần chọn K, nhạy với ngoại lai và hợp với cụm lồi hơn cụm hình dạng bất kỳ.
- Elbow, silhouette và Davies–Bouldin là các cách tham khảo để xem xét chất lượng hoặc số cụm; không cách nào thay thế hiểu biết về bài toán.
- DBSCAN tìm vùng dày đặc, phân loại điểm lõi, điểm biên và điểm nhiễu; HDBSCAN chọn cụm ổn định trên cấu trúc phân cấp mật độ.
- PCA là tuyến tính và giữ phương sai; t-SNE ưu tiên lân cận cục bộ; UMAP là phương pháp phi tuyến dựa trên đa tạp.
- Giảm chiều hỗ trợ trực quan hóa và có thể giảm chi phí tính toán; phân cụm đặc trưng hỗ trợ nhận diện biến dư thừa và chọn đại diện.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu (mạng nơ-ron) hoặc làm một dự án học máy trên dữ liệu thật).

Tiếp theo, bạn sẽ học [Đánh giá mô hình phân loại](../05-danh-gia-mo-hinh/01-danh-gia-mo-hinh-phan-loai.md). Bài đó chuyển trọng tâm sang cách đo hiệu quả của mô hình dự đoán có nhãn.
