---
id: "ds-ml--17"
title: "Giảm chiều: chọn và trích xuất đặc trưng"
description: "Phân biệt chọn và trích xuất đặc trưng, giải thích nguy cơ số chiều cao và vận dụng các tiêu chí phổ biến để giảm số đặc trưng."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "giam-chieu", "dac-trung"]
objectives:
  - "Giải thích nguy cơ của số chiều cao và mục đích giảm chiều."
  - "So sánh chọn đặc trưng với trích xuất đặc trưng."
  - "Mô tả cách dùng tương quan, ngưỡng phương sai, Lasso và Random Forest để chọn đặc trưng."
  - "Phân biệt phương sai, hiệp phương sai và tương quan trong bối cảnh giảm chiều."
prerequisites:
  - "Sai số, bias-variance, chọn mô hình và regularization"
assessment: true
---

# Giảm chiều: chọn và trích xuất đặc trưng
> [!SUMMARY] Tóm tắt nhanh
> Giảm chiều giúp mô hình làm việc với ít thông tin đầu vào hơn, qua đó có thể giảm nhiễu, chi phí và nguy cơ quá khớp. Bài này phân biệt giữ lại đặc trưng gốc với biến đổi chúng thành không gian mới, đồng thời giới thiệu các cách chọn đặc trưng thường gặp.

## 1. Tổng quan
Một bảng dữ liệu có thể chứa hàng trăm cột, nhưng không phải cột nào cũng hữu ích cho mục tiêu dự đoán. Cột dư thừa làm việc khám phá, huấn luyện và giải thích mô hình khó hơn. **Dimensionality reduction** (giảm chiều) là nhóm cách giảm số lượng biến đầu vào hoặc biểu diễn dữ liệu bằng ít chiều hơn. Bài này nối tiếp việc chọn mô hình và regularization, chuẩn bị cho bài tiếp theo về PCA.

## 2. Mục tiêu học tập
- [ ] Giải thích nguy cơ của số chiều cao và mục đích giảm chiều.
- [ ] So sánh chọn đặc trưng với trích xuất đặc trưng.
- [ ] Mô tả cách dùng tương quan, ngưỡng phương sai, Lasso và Random Forest để chọn đặc trưng.
- [ ] Phân biệt phương sai, hiệp phương sai và tương quan trong bối cảnh giảm chiều.

## 3. Kiến thức cần chuẩn bị
Bạn nên ôn [Sai số, bias-variance, chọn mô hình và regularization](./01-sai-so-bias-variance-chon-mo-hinh-va-regularization.md), nhất là ý tưởng mô hình quá phức tạp có thể khớp cả nhiễu. Một **feature** (đặc trưng) là biến đầu vào mô tả mỗi quan sát; **label** (nhãn) là kết quả cần dự đoán trong bài toán có giám sát. Giảm chiều tác động lên biểu diễn đầu vào, nên cần thực hiện cẩn thận trong quy trình huấn luyện và đánh giá.

## 4. Thử đoán trước
1. Nếu hai cột đo gần như cùng một đại lượng, giữ cả hai có thể gây vấn đề gì?
2. Sau khi chọn đặc trưng, các cột còn lại có còn ý nghĩa gốc không?
3. Một cột gần như không thay đổi giữa các dòng có chắc hữu ích cho dự đoán không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần giảm chiều?
**Curse of dimensionality** (lời nguyền số chiều) mô tả các khó khăn xuất hiện khi dữ liệu có quá nhiều chiều so với lượng quan sát. Không gian có nhiều hướng để dữ liệu phân tán; các điểm trở nên thưa, và việc tìm vùng lân cận hay ranh giới đáng tin cậy khó hơn. Mô hình có thể cần nhiều dữ liệu hơn để khái quát tốt, tốn tài nguyên hơn và dễ học cả những quan hệ ngẫu nhiên. Đây không phải lời khẳng định rằng cứ nhiều cột là mô hình kém: cột hữu ích vẫn có thể cải thiện dự đoán. Cần đánh giá trên dữ liệu chưa dùng để huấn luyện.

### 5.2. Chọn hay trích xuất đặc trưng?
**Feature selection** (chọn đặc trưng) giữ nguyên các cột được chọn trong dữ liệu ban đầu và loại cột ít quan trọng hoặc dư thừa. Người phân tích có thể nói trực tiếp rằng mô hình dùng tuổi, diện tích hay số lần mua. **Feature extraction** (trích xuất đặc trưng) biến đổi các cột đầu vào thành tọa độ trong một không gian mới; các tọa độ mới có thể là tổ hợp của nhiều cột cũ. PCA là một phương pháp trích xuất tiêu biểu.

| Khía cạnh | Chọn đặc trưng | Trích xuất đặc trưng |
|---|---|---|
| Biến được dùng | Một tập con của cột gốc | Các biến mới được tạo từ dữ liệu |
| Khả năng giải thích | Thường dễ gắn với ý nghĩa cột ban đầu | Có thể khó giải thích từng chiều mới |
| Khi hữu ích | Cần giữ ý nghĩa nghiệp vụ hoặc loại cột dư thừa | Cần nén cấu trúc biến động thành ít chiều |

```mermaid
flowchart TD
A["Các đặc trưng ban đầu"] --> B["Chọn đặc trưng"]
A --> C["Trích xuất đặc trưng"]
B --> D["Giữ một số cột gốc"]
C --> E["Tạo tọa độ trong không gian mới"]
```

### 5.3. Tương quan và ngưỡng phương sai
**Correlation coefficient** (hệ số tương quan) mô tả chiều và mức độ liên hệ tuyến tính giữa hai biến, thường nằm trong khoảng từ -1 đến 1. Độ lớn gần 1 cho thấy quan hệ tuyến tính mạnh, còn dấu cho biết chiều liên hệ. Khi hai đặc trưng gần như trùng thông tin, có thể cân nhắc bỏ một biến; trong bài toán có nhãn, tương quan giữa đặc trưng và nhãn cũng có thể giúp sàng lọc ban đầu. Tương quan không chứng minh quan hệ nhân quả, và tương quan thấp không có nghĩa biến vô dụng: liên hệ có thể phi tuyến hoặc hữu ích khi kết hợp với biến khác.

**Variance threshold** (ngưỡng phương sai) loại các đặc trưng có phương sai thấp hơn một ngưỡng đã đặt. **Variance** (phương sai) đo mức độ các giá trị của một biến phân tán quanh trung bình. Nếu một cột gần như hằng số, nó thường khó phân biệt các quan sát. Tuy nhiên, ngưỡng thấp không tự động đồng nghĩa với vô ích: một biến nhị phân hiếm có thể quan trọng. Cần chọn ngưỡng theo ý nghĩa dữ liệu, không áp dụng máy móc.

### 5.4. Lasso và Random Forest
**Lasso** (hồi quy Lasso) là mô hình tuyến tính có regularization L1. Thành phần L1 phạt độ lớn các hệ số; khi huấn luyện, một số hệ số có thể bị đưa về đúng 0. Các biến có hệ số bằng 0 có thể bị loại khỏi tập đặc trưng của mô hình. Mức phạt cần được chọn bằng quy trình đánh giá phù hợp; đặc trưng phải được chuẩn hóa khi thang đo khác nhau có thể ảnh hưởng đến hệ số. Với các biến tương quan mạnh, Lasso có thể chỉ giữ một biến trong nhóm, và lựa chọn có thể thay đổi theo dữ liệu.

**Random Forest** (rừng ngẫu nhiên) kết hợp nhiều cây quyết định. Mức độ quan trọng của đặc trưng do mô hình cung cấp có thể dùng để xếp hạng và chọn cột. Chỉ số importance phụ thuộc cách tính và dữ liệu; nó không chứng minh quan hệ nhân quả. Nếu nhiều biến tương quan, mức quan trọng có thể bị chia sẻ hoặc phân bổ không ổn định. Vì vậy, hãy xem đây là tín hiệu hỗ trợ, rồi kiểm tra hiệu năng của quy trình chọn trên tập đánh giá phù hợp.

### 5.5. Phương sai, hiệp phương sai và tương quan
**Covariance** (hiệp phương sai) cho biết hai biến có xu hướng cùng tăng hoặc một tăng khi biến kia giảm hay không. Dấu dương biểu thị xu hướng cùng chiều; dấu âm biểu thị xu hướng ngược chiều. Độ lớn phụ thuộc đơn vị đo nên khó so sánh trực tiếp giữa các cặp biến. Tương quan chuẩn hóa hiệp phương sai theo độ lệch chuẩn của hai biến, vì vậy không phụ thuộc đơn vị và nằm trong khoảng -1 đến 1. Phương sai là trường hợp hiệp phương sai của một biến với chính nó. Các ý này quan trọng khi xem cấu trúc biến động trong PCA.

## 6. Giải thích chi tiết
Giảm chiều không chỉ là xóa cột cho gọn. Mục tiêu là giữ đủ tín hiệu dự đoán hoặc cấu trúc dữ liệu trong khi bỏ bớt thông tin ít ích lợi. Chọn đặc trưng thường dễ trình bày với người dùng nghiệp vụ. Trích xuất đặc trưng hữu ích khi nhiều biến cùng mô tả một cấu trúc, nhưng chiều mới có thể không có tên gọi trực quan.

> [!TIP] Chọn theo mục tiêu
> Nếu cần giải thích quyết định bằng các cột quen thuộc, bắt đầu bằng phương pháp chọn đặc trưng. Nếu nhiều biến liên hệ và mục tiêu là biểu diễn gọn, xem xét trích xuất đặc trưng.

> [!WARNING] Tránh rò rỉ dữ liệu
> Mọi bước chọn đặc trưng phải được học chỉ từ tập huấn luyện trong mỗi lần chia hoặc mỗi fold kiểm định chéo. Nếu dùng cả dữ liệu kiểm tra để tính tương quan, phương sai hay importance rồi mới đánh giá, thông tin từ tập kiểm tra đã ảnh hưởng đến mô hình và điểm đánh giá có thể lạc quan.

Phương pháp lọc như tương quan và ngưỡng phương sai thường độc lập với mô hình dự đoán. Lasso gắn với một dạng mô hình cụ thể; importance của Random Forest gắn với cây. Có thể chọn khác nhau tùy dữ liệu, nhưng nên so sánh chúng trong cùng quy trình và cùng cách chia dữ liệu. Không nên chọn phương pháp chỉ vì nó tạo ra ít cột nhất.

> [!NOTE] Đọc độ tương quan
> Tương quan tuyến tính có thể bỏ qua quan hệ cong. Hãy kết hợp hiểu biết về dữ liệu, biểu đồ và đánh giá mô hình thay vì coi một hệ số là kết luận cuối cùng.

Một điểm cần nhớ là **variance** trong dữ liệu không giống **covariance** giữa hai cột, và cả hai không giống correlation đã chuẩn hóa. Phương sai thấp có thể là dấu hiệu để sàng lọc một cột; hiệp phương sai và tương quan giúp xem các cột cùng biến động thế nào. PCA sẽ dùng những quan hệ biến động này để xây dựng các thành phần mới.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn dự đoán khách có quay lại mua hàng hay không. Bảng có các cột `so_don_30_ngay`, `tong_don_30_ngay`, `ma_khach`, `so_lan_mo_email` và nhãn quay lại.

1. `ma_khach` là mã định danh. Dù các giá trị khác nhau, thứ tự mã không thể hiện mức độ mua; không nên xem nó như đại lượng số thông thường.
2. `so_don_30_ngay` và `tong_don_30_ngay` có thể liên hệ mạnh. Tính tương quan trên phần huấn luyện có thể phát hiện trùng lặp tuyến tính, nhưng cửa hàng cần cân nhắc ý nghĩa và giữ biến phù hợp hơn với mục tiêu.
3. Nếu `so_lan_mo_email` hầu như không đổi trong tập huấn luyện, variance threshold có thể gợi ý loại nó. Trước khi loại, cần kiểm tra xem sự kiện hiếm đó có mang tín hiệu quan trọng hay không.
4. Huấn luyện Lasso có thể làm hệ số của một số cột bằng 0; Random Forest có thể xếp hạng độ quan trọng. Hai cách có thể đưa ra lựa chọn khác nhau vì chúng dựa trên giả định và cấu trúc mô hình khác nhau.
5. Nếu cửa hàng cần giữ tên biến để trao đổi với đội vận hành, chọn đặc trưng thuận tiện. Nếu cần nén nhiều biến liên hệ thành vài tọa độ mới để mô hình làm việc, trích xuất đặc trưng là hướng khác; PCA sẽ được học ở bài tiếp theo.

Kết luận hợp lý không phải là chọn một phương pháp luôn tốt nhất, mà là kiểm tra lựa chọn trong quy trình huấn luyện và đánh giá, đồng thời giữ mục tiêu diễn giải của cửa hàng.

## 8. Thực hành
Một nhóm phân tích có các cột: số phút trên trang, số trang đã xem, mã phiên, số lần nhấp nút hỗ trợ. Họ muốn dự đoán người dùng có hoàn tất đăng ký không. Hãy tự đề xuất cách giảm chiều bằng chọn đặc trưng hoặc trích xuất đặc trưng.

- [ ] Nêu cột nào cần xem xét loại trước và lý do.
- [ ] Nêu một cách phát hiện cột gần như không đổi.
- [ ] Nêu cách kiểm tra hai cột hành vi có thông tin tuyến tính trùng lặp.
- [ ] Mô tả một phương pháp dựa trên mô hình để xếp hạng hoặc loại cột.
- [ ] Nêu cách tránh để tập kiểm tra ảnh hưởng đến lựa chọn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể xem `ma_phien` là mã định danh và loại khỏi đầu vào số nếu không có cách mã hóa mang ý nghĩa phù hợp. Dùng phương sai để phát hiện cột gần như hằng số, nhưng cần xem xét ý nghĩa của sự kiện hiếm. Tính tương quan giữa số phút và số trang trên tập huấn luyện để nhận biết liên hệ tuyến tính mạnh; không tự động loại biến nếu chúng bổ sung ý nghĩa khác nhau. Có thể dùng Lasso xem hệ số nào bị co về 0 hoặc dùng importance của Random Forest để xếp hạng. Đặt mọi bước học ngưỡng và chọn cột bên trong pipeline cùng từng fold huấn luyện, rồi mới đánh giá trên dữ liệu chưa dùng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm chọn đặc trưng với trích xuất đặc trưng** — chọn giữ một số cột gốc; trích xuất tạo tọa độ mới từ dữ liệu.
- **Nhầm phương sai thấp với chắc chắn vô ích** — phương sai thấp chỉ là tín hiệu sàng lọc; biến hiếm vẫn có thể quan trọng.
- **Nhầm tương quan với nhân quả** — tương quan mô tả liên hệ, không chứng minh một biến gây ra biến kia.
- **Nhầm importance với bằng chứng tuyệt đối** — độ quan trọng từ mô hình phụ thuộc dữ liệu, mô hình và cách tính.

## 10. Giải thích bằng lời của bạn
1. Vì sao nhiều chiều có thể khiến việc học và đánh giá mô hình khó hơn?
2. Khi nào bạn ưu tiên giữ nguyên tên cột, và khi nào chấp nhận tạo biến mới?
3. Hãy giải thích bằng lời khác nhau giữa phương sai của một biến và tương quan của hai biến.
4. Vì sao bước chọn đặc trưng không được nhìn vào tập kiểm tra?

## 11. Câu hỏi ôn tập

### Câu 1
Điều nào mô tả đúng **feature selection**?

A. Giữ lại một tập con các đặc trưng gốc.  
B. Biến mọi cột thành một nhãn phân loại.  
C. Tạo ra tọa độ mới từ tổ hợp các đặc trưng.  
D. Chia dữ liệu thành tập huấn luyện và kiểm tra.  

**Đáp án:** A. **Giải thích:** Chọn đặc trưng giữ các cột gốc được chọn; tạo tọa độ mới là trích xuất đặc trưng.

### Câu 2
Hệ số tương quan gần -1 giữa hai biến thường gợi ý điều gì?

A. Hai biến chắc chắn có quan hệ nhân quả.  
B. Hai biến có liên hệ tuyến tính ngược chiều mạnh.  
C. Cả hai biến đều có phương sai bằng 0.  
D. Hai biến luôn có cùng đơn vị đo.  

**Đáp án:** B. **Giải thích:** Dấu âm biểu thị chiều ngược và độ lớn gần 1 biểu thị liên hệ tuyến tính mạnh; điều đó không chứng minh nhân quả.

### Câu 3
Ngưỡng phương sai thường được dùng để làm gì?

A. Đo độ chính xác của mô hình phân loại.  
B. Biến các cột số thành nhãn.  
C. Sàng lọc cột gần như không thay đổi.  
D. Chứng minh quan hệ giữa hai biến là nhân quả.  

**Đáp án:** C. **Giải thích:** Phương pháp này loại cột có phương sai thấp theo ngưỡng, nhưng cột ít biến thiên vẫn cần cân nhắc theo ngữ cảnh.

### Câu 4
Lasso có thể hỗ trợ chọn đặc trưng bằng cách nào?

A. Đổi mọi giá trị thành thứ hạng.  
B. Chỉ giữ cột có tương quan bằng 1 với nhãn.  
C. Dùng cây để chia không gian nhiều lần.  
D. Dùng phạt L1 khiến một số hệ số bằng 0.  

**Đáp án:** D. **Giải thích:** Hệ số bằng 0 có thể được dùng làm căn cứ loại biến trong mô hình Lasso.

### Câu 5
Phát biểu nào đúng về các cách giảm chiều sau đây? (chọn nhiều)

A. Chọn đặc trưng giữ lại cột gốc được chọn.  
B. Importance của Random Forest chứng minh nhân quả.  
C. Trích xuất đặc trưng tạo biểu diễn trong không gian mới.  
D. Tương quan thấp luôn đồng nghĩa biến vô ích.  

**Đáp án:** A, C. **Giải thích:** Chọn đặc trưng giữ cột gốc, còn trích xuất tạo biểu diễn mới. Importance không chứng minh nhân quả và tương quan thấp có thể bỏ qua quan hệ phi tuyến.

### Câu 6
Đúng hay sai: Có thể dùng cả tập kiểm tra để tính tương quan rồi chọn đặc trưng trước khi đánh giá mà không gây rò rỉ dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dùng tập kiểm tra để lựa chọn đặc trưng làm lộ thông tin của tập đánh giá vào quy trình huấn luyện.

### Câu 7
Vì sao trích xuất đặc trưng đôi khi khó diễn giải hơn chọn đặc trưng? Nêu một tình huống phù hợp với mỗi cách.

**Đáp án:** Trích xuất có thể tạo các chiều là tổ hợp của nhiều cột, nên khó gắn với một ý nghĩa nghiệp vụ đơn giản. Chọn đặc trưng phù hợp khi cần báo cáo các biến gốc; trích xuất phù hợp khi muốn nén cấu trúc biến động thành biểu diễn gọn.

## 12. Tóm tắt kiến thức
- Giảm chiều nhằm làm gọn đầu vào, hạn chế dư thừa và hỗ trợ mô hình khái quát, nhưng không đảm bảo hiệu năng luôn tăng.
- Chọn đặc trưng giữ cột gốc; trích xuất đặc trưng tạo biểu diễn mới.
- Tương quan, ngưỡng phương sai, Lasso và Random Forest là các căn cứ khác nhau để chọn hoặc xếp hạng đặc trưng.
- Phương sai mô tả độ phân tán của một biến; hiệp phương sai mô tả biến động chung; tương quan chuẩn hóa hiệp phương sai.
- Học bước giảm chiều chỉ từ dữ liệu huấn luyện để tránh rò rỉ dữ liệu đánh giá.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Feature Selection
- Feature Extraction
- Covariance and Correlation
- Principal Component Analysis

## 14. Bài học tiếp theo
Tiếp tục với [Phân tích thành phần chính (PCA) từng bước](./03-phan-tich-thanh-phan-chinh-pca-tung-buoc.md) để xem cụ thể cách trích xuất đặc trưng tạo ra các thành phần mới từ dữ liệu.
