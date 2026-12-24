---
id: "ds-ml--20"
title: "Ôn tập: Chọn mô hình và giảm chiều"
description: "Hệ thống hóa cách chọn mô hình theo dữ liệu và mục tiêu, nhận diện lỗi dự đoán, lựa chọn đặc trưng và giải thích quy trình PCA."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "chon-mo-hinh", "giam-chieu"]
objectives:
  - "Giải thích bias, variance và dấu hiệu underfitting, overfitting."
  - "So sánh tiêu chí chọn mô hình theo dữ liệu, chỉ số và yêu cầu triển khai."
  - "Liệt kê các cách chọn hoặc trích xuất đặc trưng và nêu điểm khác nhau."
  - "Mô tả thứ tự các bước PCA, từ chuẩn hóa đến chiếu dữ liệu."
prerequisites:
  - "Dự án khoa học dữ liệu hoàn chỉnh"
assessment: true
---

# Ôn tập: Chọn mô hình và giảm chiều

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối việc chẩn đoán sai số với lựa chọn mô hình và cách rút gọn biểu diễn dữ liệu. Những quyết định đó giúp mô hình vừa dự đoán tốt, vừa phù hợp với giới hạn về tốc độ, bộ nhớ và khả năng giải thích.

## 1. Tổng quan

Module này tập trung vào câu hỏi sau khi đã xây dựng được quy trình dữ liệu: mô hình nào phù hợp, làm sao nhận ra mô hình quá đơn giản hoặc quá phức tạp, và khi nào nên giảm số chiều. Không có thuật toán tốt nhất cho mọi bài toán. Cùng một dữ liệu, lựa chọn có thể thay đổi theo số mẫu, số đặc trưng, chỉ số cần tối ưu và môi trường triển khai.

Ta cũng cần phân biệt hai cách giảm chiều. Chọn đặc trưng giữ lại một phần biến ban đầu. Trích xuất đặc trưng tạo ra biến mới từ tổ hợp hoặc phép biến đổi của các biến cũ. PCA là ví dụ quan trọng của cách thứ hai.

Bài ôn tập này giúp bạn tự kiểm tra cả trực giác lẫn quy trình. Khi đọc câu hỏi, hãy chú ý dữ kiện nào nói về chất lượng dự đoán và dữ kiện nào nói về yêu cầu thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích bias, variance và dấu hiệu underfitting, overfitting.
- [ ] So sánh tiêu chí chọn mô hình theo dữ liệu, chỉ số và yêu cầu triển khai.
- [ ] Liệt kê các cách chọn hoặc trích xuất đặc trưng và nêu điểm khác nhau.
- [ ] Mô tả thứ tự các bước PCA, từ chuẩn hóa đến chiếu dữ liệu.

## 3. Kiến thức cần chuẩn bị

- [Sai số, bias-variance, chọn mô hình và regularization](./01-sai-so-bias-variance-chon-mo-hinh-va-regularization.md) — nền tảng để đọc lỗi huấn luyện và kiểm tra, cũng như kiểm soát độ phức tạp.
- [Giảm chiều: chọn và trích xuất đặc trưng](./02-giam-chieu-chon-va-trich-xuat-dac-trung.md) — phân biệt giữ biến cũ với tạo biểu diễn mới.
- [Phân tích thành phần chính (PCA) từng bước](./03-phan-tich-thanh-phan-chinh-pca-tung-buoc.md) — xem lại phép biến đổi và ý nghĩa các thành phần.
- [Dự án khoa học dữ liệu hoàn chỉnh](./04-du-an-khoa-hoc-du-lieu-hoan-chinh.md) — bài trước, đặt các quyết định này trong toàn bộ quy trình dự án.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Dữ liệu và mục tiêu"] --> B["Chẩn đoán bias và variance"]
B --> C["Chọn mô hình và điều chỉnh"]
C --> D["Đánh giá theo chỉ số và ràng buộc"]
A --> E["Chọn đặc trưng"]
A --> F["Trích xuất đặc trưng"]
F --> G["PCA"]
E --> H["Dữ liệu gọn hơn"]
G --> H
H --> C
```

Ta bắt đầu từ dữ liệu và mục tiêu, rồi quan sát sai số trên các tập dữ liệu thích hợp để nhận ra mức độ khớp. Chọn mô hình không chỉ dựa vào tên thuật toán: chỉ số, tốc độ, bộ nhớ và khả năng giải thích đều có thể quyết định. Giảm chiều có thể giúp xử lý nhiều đặc trưng, nhưng cách làm phải phù hợp với câu hỏi. PCA tạo trục mới theo hướng biến thiên của dữ liệu; nó không tự biết nhãn nào quan trọng cho nhiệm vụ dự đoán.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **bias** (độ chệch) | Sai khác có hệ thống giữa dự đoán của mô hình và giá trị thực; bias cao thường cho thấy mô hình quá đơn giản và học chưa đủ. | Đường thẳng không mô tả được quan hệ cong trong dữ liệu. |
| **variance** (độ biến thiên) | Mức độ dự đoán thay đổi khi dữ liệu huấn luyện thay đổi; variance cao thường làm mô hình nhạy với mẫu cụ thể. | Cây quyết định quá sâu có thể thay đổi mạnh nếu một số mẫu huấn luyện đổi đi. |
| **bias-variance tradeoff** (sự đánh đổi giữa độ chệch và độ biến thiên) | Cân bằng mức đơn giản hóa với độ nhạy của mô hình để đạt khả năng tổng quát hóa phù hợp. | Tăng độ phức tạp có thể giảm bias nhưng làm variance tăng. |
| **underfitting** (khớp thiếu) | Mô hình không nắm được cấu trúc cần thiết của dữ liệu; thường có lỗi cao trên cả tập huấn luyện và kiểm tra. | Đường tuyến tính không khớp quan hệ cong. |
| **overfitting** (khớp quá mức) | Mô hình học cả chi tiết riêng hoặc nhiễu của dữ liệu huấn luyện, nên kết quả trên dữ liệu mới kém hơn. | Lỗi huấn luyện thấp nhưng lỗi kiểm tra cao. |
| **regularization** (điều chuẩn) | Cách hạn chế độ phức tạp của mô hình để giảm xu hướng khớp quá mức. | Phạt độ lớn hệ số có thể làm mô hình bớt phụ thuộc vào hệ số cực lớn. |
| **hyperparameter tuning** (điều chỉnh siêu tham số) | Tìm cấu hình siêu tham số phù hợp bằng quy trình đánh giá trên dữ liệu huấn luyện, thường qua xác thực chéo. | Thử các độ sâu cây khác nhau rồi so sánh kết quả xác thực. |
| **GridSearchCV** (tìm kiếm lưới kèm xác thực chéo) | Đánh giá các tổ hợp được liệt kê trong lưới siêu tham số bằng xác thực chéo. | Hợp khi số tổ hợp cần thử tương đối ít. |
| **RandomizedSearchCV** (tìm kiếm ngẫu nhiên kèm xác thực chéo) | Lấy mẫu một số cấu hình từ không gian siêu tham số thay vì thử mọi tổ hợp. | Hữu ích khi không gian cấu hình lớn. |
| **dimensionality reduction** (giảm chiều) | Giảm số biến đầu vào hoặc số chiều biểu diễn, nhằm làm dữ liệu gọn hơn và có thể giảm độ phức tạp. | Rút bảng nhiều cột về biểu diễn ít chiều hơn. |
| **feature selection** (chọn đặc trưng) | Chọn một tập con biến ban đầu; các biến được giữ lại vẫn mang ý nghĩa và đơn vị gốc. | Chỉ giữ những cột có ích cho bài toán. |
| **correlation coefficient** (hệ số tương quan) | Đo mức độ liên hệ tuyến tính giữa hai biến; có thể hỗ trợ sàng lọc biến nhưng không chứng minh quan hệ nhân quả. | Hai đặc trưng gần như trùng thông tin có thể tương quan cao. |
| **Variance Threshold** (ngưỡng phương sai) | Phương pháp chọn đặc trưng loại biến có phương sai thấp hơn ngưỡng đặt trước. | Cột gần như cùng một giá trị ở mọi dòng có thể ít phân biệt mẫu. |
| **Lasso (L1)** (điều chuẩn L1) | Mô hình có phạt L1 có thể đẩy một số hệ số về đúng không, qua đó hỗ trợ chọn biến trong mô hình tuyến tính. | Hệ số bị đưa về không thì biến tương ứng không đóng góp trong mô hình đã khớp. |
| **Random Forest** (rừng ngẫu nhiên) | Tập hợp nhiều cây quyết định; có thể cung cấp mức độ quan trọng của đặc trưng để hỗ trợ sàng lọc. | Xếp hạng biến để xem biến nào được mô hình dùng nhiều. |
| **feature extraction** (trích xuất đặc trưng) | Biến đổi đặc trưng ban đầu thành các đặc trưng mới trong một không gian mới. | PCA tạo các trục mới là tổ hợp tuyến tính của biến cũ. |
| **variance** (phương sai dữ liệu) | Mức phân tán của một biến quanh giá trị trung bình; trong PCA, phương sai theo hướng trục cho biết dữ liệu trải rộng đến mức nào theo hướng đó. | Trục có phương sai lớn hơn giữ lại nhiều biến thiên dữ liệu hơn. |
| **covariance** (hiệp phương sai) | Đo chiều hướng hai biến cùng thay đổi; độ lớn phụ thuộc đơn vị đo. | Hiệp phương sai dương thường biểu thị hai biến tăng giảm cùng chiều. |
| **correlation** (tương quan) | Phiên bản chuẩn hóa của hiệp phương sai, thường nằm từ -1 đến 1 và ít phụ thuộc đơn vị đo. | Tương quan gần 0 cho thấy quan hệ tuyến tính yếu. |
| **Principal Component Analysis, PCA** (phân tích thành phần chính) | Phương pháp trích xuất các trục trực giao theo thứ tự phương sai được giải thích giảm dần, rồi chiếu dữ liệu lên một số trục đầu. | Giữ hai thành phần đầu để tạo biểu diễn hai chiều từ nhiều biến. |
| **eigenvector** (vector riêng) | Hướng trục của phép biến đổi tuyến tính; trong PCA, vector riêng của ma trận hiệp phương sai xác định hướng thành phần chính. | Các hệ số trong vector cho biết cách kết hợp biến chuẩn hóa. |
| **eigenvalue** (giá trị riêng) | Giá trị gắn với vector riêng; trong PCA, nó biểu thị phương sai theo hướng thành phần tương ứng. | Sắp giá trị riêng giảm dần để xếp các thành phần theo biến thiên. |
| **curse of dimensionality** (lời nguyền số chiều) | Khó khăn phát sinh khi số chiều tăng: không gian thưa hơn, khoảng cách và nhu cầu dữ liệu trở nên khó xử lý hơn. | Lân cận gần nhất có thể kém hữu ích khi có rất nhiều chiều. |

## 6. Ví dụ minh họa

**Câu 2** kiểm tra cách đọc lỗi huấn luyện và kiểm tra. Nếu cả hai đều cao, mô hình chưa mô tả được cấu trúc dữ liệu; tăng dữ liệu không nhất thiết sửa được giới hạn biểu diễn. Vì vậy chọn phương án mô tả bias cao và underfitting. Nếu lỗi huấn luyện thấp nhưng kiểm tra cao, đó là dấu hiệu ngược lại: mô hình khớp quá sát tập huấn luyện.

**Câu 5** đặt mục tiêu triển khai thời gian thực trên thiết bị hạn chế bộ nhớ. Có thể mô hình phức tạp cho chỉ số tốt hơn, nhưng nếu không đáp ứng độ trễ thì không phù hợp. Cần đo tốc độ trong môi trường triển khai và cân bằng với chỉ số mục tiêu. Loại phương án khẳng định accuracy luôn quan trọng nhất, vì yêu cầu thay đổi theo lĩnh vực.

**Câu 11** hỏi trình tự PCA. Chuẩn hóa trước giúp biến khác thang đo không lấn át chỉ vì đơn vị lớn. Sau đó tính ma trận hiệp phương sai, tìm vector riêng và giá trị riêng, sắp xếp theo giá trị riêng giảm dần, chọn số thành phần cần giữ và chiếu dữ liệu lên các vector đã chọn. Nhầm bước chọn k lên trước sắp xếp có nguy cơ giữ sai hướng.

## 7. Những lỗi thường gặp

- **Bias và variance:** bias cao gắn với mô hình quá đơn giản, lỗi huấn luyện và kiểm tra thường cùng cao. Variance cao gắn với độ nhạy và overfitting, thường thể hiện qua lỗi huấn luyện thấp nhưng lỗi kiểm tra cao.
- **Tập huấn luyện và tập kiểm tra:** kết quả trên dữ liệu đã dùng để học không đủ để kết luận mô hình tổng quát hóa tốt. Không chọn cấu hình dựa trên tập kiểm tra cuối.
- **Độ chính xác và chỉ số phù hợp:** accuracy, precision, recall và F1 trả lời các câu hỏi khác nhau. Cần xác định chi phí của từng loại sai lầm trước khi chọn chỉ số.
- **Feature selection và feature extraction:** cách thứ nhất giữ nguyên các biến được chọn; cách thứ hai tạo biến mới. Sau PCA, trục mới thường khó diễn giải trực tiếp như cột ban đầu.
- **Covariance và correlation:** hiệp phương sai phụ thuộc thang đo; tương quan đã chuẩn hóa. Liên hệ không tự chứng minh quan hệ nhân quả.
- **Phương sai lớn và tầm quan trọng dự đoán:** PCA ưu tiên hướng có biến thiên lớn, không nhất thiết là hướng giúp dự đoán nhãn tốt nhất.
- **Tìm siêu tham số:** GridSearchCV thử các tổ hợp đã liệt kê; RandomizedSearchCV lấy mẫu cấu hình. Cả hai cần quy trình tách dữ liệu phù hợp để tránh rò rỉ.
- **Nhiều đặc trưng:** giảm chiều có thể hỗ trợ khi số chiều lớn, nhưng không phải bước bắt buộc. Cần so sánh kết quả và cân nhắc khả năng diễn giải.

## 8. Câu hỏi ôn tập

### Câu 1

Một mô hình có bias cao thường có dấu hiệu nào?

A. Mô hình quá đơn giản và lỗi cao trên cả tập huấn luyện lẫn tập kiểm tra  
B. Mô hình ghi nhớ tập huấn luyện, lỗi huấn luyện thấp nhưng lỗi kiểm tra cao  
C. Mô hình thay đổi rất ít khi thay đổi dữ liệu huấn luyện  
D. Mô hình luôn cần giảm số lượng mẫu để hoạt động tốt hơn  

**Đáp án:** A. **Giải thích:** Bias cao thường đi cùng underfitting và lỗi cao ở cả hai tập; B mô tả overfitting, còn C nghiêng về variance thấp.

### Câu 2

Một mô hình có lỗi huấn luyện thấp nhưng lỗi kiểm tra cao. Nhận định nào phù hợp nhất?

A. Mô hình chắc chắn có bias cao vì dự đoán quá đơn giản  
B. Mô hình có thể overfit và có variance cao  
C. Mô hình đã tổng quát hóa tốt vì tập huấn luyện có lỗi thấp  
D. Mô hình cần thêm đặc trưng bất kể loại dữ liệu  

**Đáp án:** B. **Giải thích:** Khoảng cách giữa lỗi huấn luyện và kiểm tra là dấu hiệu overfitting; lỗi huấn luyện thấp riêng lẻ không bảo đảm tổng quát hóa.

### Câu 3

Khi số tổ hợp siêu tham số cần thử còn nhỏ và đã được xác định rõ, phương án nào phù hợp?

A. Random Forest, vì mọi điều chỉnh đều do rừng tự thực hiện  
B. PCA, vì PCA thay thế bước xác thực chéo  
C. GridSearchCV, vì có thể đánh giá lần lượt các tổ hợp đã liệt kê  
D. Variance Threshold, vì phương pháp này tìm tham số mô hình  

**Đáp án:** C. **Giải thích:** GridSearchCV thử lưới cấu hình đã định nghĩa; PCA và Variance Threshold xử lý đặc trưng, không phải tìm siêu tham số mô hình.

### Câu 4

Khi không gian siêu tham số rất lớn, cách tìm kiếm nào thường giúp giới hạn số cấu hình cần đánh giá?

A. Chạy GridSearchCV trên toàn bộ mọi tổ hợp mà không đặt giới hạn  
B. Bỏ hoàn toàn xác thực và chọn cấu hình đầu tiên  
C. Chọn cấu hình dựa vào lỗi trên tập kiểm tra cuối  
D. Dùng RandomizedSearchCV để lấy mẫu một số cấu hình  

**Đáp án:** D. **Giải thích:** RandomizedSearchCV lấy mẫu cấu hình thay vì thử toàn bộ lưới; đánh giá vẫn cần thực hiện trên dữ liệu huấn luyện và xác thực phù hợp.

### Câu 5

Giả sử ứng dụng nhận diện nguy cơ cần phản hồi ngay trên thiết bị có bộ nhớ hạn chế. Nhóm phát triển nên làm gì khi chọn mô hình?

A. Chỉ tối ưu accuracy, không đo tốc độ hay kích thước mô hình  
B. Cân nhắc độ trễ và bộ nhớ cùng với chỉ số chất lượng cần thiết  
C. Luôn chọn neural network vì bài toán có dữ liệu đầu vào  
D. Chọn mô hình lớn nhất rồi giảm tập kiểm tra  

**Đáp án:** B. **Giải thích:** Tốc độ và kích thước là ràng buộc triển khai thực tế; chất lượng dự đoán vẫn quan trọng nhưng không thể là tiêu chí duy nhất.

### Câu 6

Giả sử cần một bộ phân loại để hỗ trợ bác sĩ xem xét trường hợp có nguy cơ cao. Nhóm cần làm rõ điều gì trước khi chọn mô hình? (chọn nhiều)

A. Chỉ số nào phản ánh mục tiêu và loại sai lầm cần hạn chế  
B. Màu sắc biểu đồ nào khiến mô hình có vẻ chính xác hơn  
C. Có cần giải thích kết quả hoặc xác định đặc trưng ảnh hưởng hay không  
D. Có ràng buộc tốc độ hoặc bộ nhớ nào trong quy trình sử dụng hay không  

**Đáp án:** A, C, D. **Giải thích:** Chỉ số phù hợp, khả năng diễn giải và yêu cầu triển khai đều cần được xác định; màu biểu đồ không quyết định chất lượng mô hình.

### Câu 7

Trong chọn đặc trưng, Variance Threshold thường loại biến nào?

A. Biến có phương sai thấp theo ngưỡng đặt ra  
B. Biến có tương quan cao với nhãn trong mọi trường hợp  
C. Biến có tên dài và khó đọc  
D. Biến có đơn vị đo nhỏ nhất  

**Đáp án:** A. **Giải thích:** Phương pháp dựa trên phương sai của từng biến, không trực tiếp xét độ dài tên, đơn vị hay tương quan với nhãn.

### Câu 8

Lasso có thể hỗ trợ chọn đặc trưng trong mô hình tuyến tính bằng cách nào?

A. Tự tạo các thành phần chính trực giao từ dữ liệu  
B. Dùng phạt L1 khiến một số hệ số có thể bằng không  
C. Giữ lại mọi biến có phương sai lớn nhất  
D. Đo tốc độ suy luận trên thiết bị nhúng  

**Đáp án:** B. **Giải thích:** Phạt L1 có thể đưa một số hệ số về không; tạo thành phần chính là vai trò của PCA.

### Câu 9

Phát biểu nào phân biệt đúng feature selection với feature extraction?

A. Selection tạo biến mới, còn extraction chỉ xóa dòng dữ liệu  
B. Cả hai luôn giữ nguyên toàn bộ biến và thứ tự ban đầu  
C. Selection giữ một số biến ban đầu; extraction tạo biểu diễn mới từ biến cũ  
D. Extraction chỉ áp dụng được khi đã biết nhãn  

**Đáp án:** C. **Giải thích:** Selection giữ cột gốc được chọn; extraction biến đổi dữ liệu sang không gian đặc trưng mới.

### Câu 10

Nhận định sau đúng hay sai: PCA luôn giữ lại những biến quan trọng nhất đối với dự đoán nhãn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** PCA không dùng nhãn để tìm hướng có phương sai lớn nhất, nên hướng quan trọng cho biến thiên dữ liệu chưa chắc hữu ích nhất cho dự đoán.

### Câu 11

Trình tự nào mô tả đúng quy trình PCA cơ bản?

A. Chiếu dữ liệu, chọn k, chuẩn hóa, tính hiệp phương sai, sắp thứ tự  
B. Chuẩn hóa, tính ma trận hiệp phương sai, tìm vector riêng và giá trị riêng, sắp xếp, chọn k, chiếu dữ liệu  
C. Chọn k, tìm nhãn, tính tương quan, tạo cây quyết định, chiếu dữ liệu  
D. Tính phương sai từng cột, bỏ nhãn, chọn mô hình, rồi tính vector riêng  

**Đáp án:** B. **Giải thích:** Sau chuẩn hóa và ma trận hiệp phương sai, PCA tìm các hướng cùng mức phương sai, sắp theo giá trị riêng rồi chọn và chiếu lên k hướng đầu.

### Câu 12

Một PCA có các giá trị riêng tính tay là 2.515, 1.065, 0.393 và 0.025. Nếu cần giữ hai thành phần có phương sai lớn nhất, cần chọn hai hướng nào?

A. Các vector riêng ứng với 0.025 và 0.393  
B. Hai vector riêng bất kỳ vì hướng PCA không cần sắp thứ tự  
C. Các vector riêng ứng với 2.515 và 1.065  
D. Chỉ vector riêng ứng với 2.515 vì chỉ có một giá trị lớn nhất  

**Đáp án:** C. **Giải thích:** Mỗi giá trị riêng gắn với một vector riêng; giữ hai giá trị lớn nhất nghĩa là lấy hai hướng tương ứng với 2.515 và 1.065.

### Câu 13

Đúng hay sai: tương quan và hiệp phương sai đều mô tả cách hai biến cùng thay đổi, nhưng tương quan được chuẩn hóa nên ít phụ thuộc đơn vị đo hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tương quan là dạng chuẩn hóa của hiệp phương sai, còn hiệp phương sai phụ thuộc thang đo của các biến.

### Câu 14

Vì sao số chiều cao có thể gây khó khăn cho một số phương pháp học máy?

A. Mọi đặc trưng tự động trở thành nhãn khi số chiều tăng  
B. Không gian trở nên thưa hơn và các khái niệm khoảng cách có thể kém hữu ích  
C. Dữ liệu nhiều chiều không thể chứa biến dạng số  
D. Mô hình bắt buộc đạt bias bằng không  

**Đáp án:** B. **Giải thích:** Lời nguyền số chiều liên quan đến độ thưa và khó khăn khi dùng khoảng cách hoặc cần đủ dữ liệu trong không gian nhiều chiều.

### Câu 15

Nêu một điểm cần kiểm tra sau khi đã thử nhiều mô hình và điều chỉnh siêu tham số.

**Đáp án:** So sánh các mô hình tốt nhất bằng cùng quy trình đánh giá và chỉ số phù hợp, rồi xác nhận lựa chọn trên tập kiểm tra chỉ dành cho đánh giá cuối. Cũng cần kiểm tra tốc độ, bộ nhớ và khả năng giải thích theo bối cảnh sử dụng.

## 9. Tóm tắt kiến thức

- Bias cao thường gắn với mô hình đơn giản và underfitting; variance cao thường gắn với độ nhạy và overfitting.
- Chọn mô hình cần xét dữ liệu, chỉ số, khả năng diễn giải, tốc độ và bộ nhớ.
- Bắt đầu bằng mô hình đơn giản là cách thiết lập mốc; nếu chưa đáp ứng yêu cầu, thử mô hình khác và điều chỉnh siêu tham số.
- GridSearchCV thử các tổ hợp trong lưới; RandomizedSearchCV lấy mẫu từ không gian cấu hình lớn.
- Feature selection giữ biến ban đầu; feature extraction tạo biến trong không gian mới.
- PCA chuẩn hóa dữ liệu, tính hiệp phương sai, tìm và sắp vector riêng theo giá trị riêng, chọn k hướng rồi chiếu dữ liệu.
- PCA giữ các hướng biến thiên lớn, không bảo đảm giữ thông tin quan trọng nhất cho nhãn.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là học sâu hơn về kỹ thuật đặc trưng và các mô hình tổ hợp, đồng thời thực hành đánh giá chúng trên những bài toán có ràng buộc triển khai.
