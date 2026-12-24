---
id: "toan-hoc-may-2--14"
title: "PCA trong quy trình dữ liệu"
description: "Thiết kế quy trình PCA không rò rỉ dữ liệu, chọn số thành phần hợp lý và nhận biết giới hạn của phép giảm chiều."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "pca", "giam-chieu", "xu-ly-du-lieu"]
objectives:
  - "Giải thích vai trò của chuẩn hóa và cách khớp phép biến đổi PCA trên tập huấn luyện."
  - "Vận dụng phương sai tích lũy và hiệu quả tác vụ phía sau để chọn số thành phần."
  - "Phân tích giới hạn diễn giải thành phần chính, ảnh hưởng của ngoại lệ và cấu trúc phi tuyến."
  - "Liệt kê các bước đưa PCA vào quy trình dữ liệu mà không rò rỉ thông tin."
prerequisites:
  - "Tính véc-tơ riêng, xấp xỉ hạng thấp và PCA xác suất"
assessment: true
---

# PCA trong quy trình dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> PCA hữu ích khi dữ liệu có nhiều đặc trưng tương quan, nhưng kết quả phụ thuộc vào cách chuẩn bị dữ liệu và lựa chọn số thành phần. Bài này đặt PCA vào đúng quy trình huấn luyện, đánh giá và sử dụng mô hình.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
PCA biến dữ liệu nhiều chiều thành một biểu diễn gọn hơn bằng các trục mới, gọi là thành phần chính. Trong thực tế, phép biến đổi chỉ có ý nghĩa khi các đặc trưng được xử lý đúng thang đo và mọi bước được học từ dữ liệu huấn luyện. Ta cũng cần cân bằng giữa nén mạnh và giữ đủ thông tin hữu ích cho mô hình phía sau. Bài này nối các ý toán học về PCA với một quy trình dữ liệu có thể dùng khi xây dựng hệ thống học máy.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của chuẩn hóa và cách khớp phép biến đổi PCA trên tập huấn luyện.
- [ ] Vận dụng phương sai tích lũy và hiệu quả tác vụ phía sau để chọn số thành phần.
- [ ] Phân tích giới hạn diễn giải thành phần chính, ảnh hưởng của ngoại lệ và cấu trúc phi tuyến.
- [ ] Liệt kê các bước đưa PCA vào quy trình dữ liệu mà không rò rỉ thông tin.

## 3. Kiến thức cần chuẩn bị
Đọc [Tính véc-tơ riêng, xấp xỉ hạng thấp và PCA xác suất](./03-tinh-vec-to-rieng-xap-xi-hang-thap-va-pca-xac-suat.md). Hai ý cần nhớ: PCA tìm các hướng trực giao có phương sai lớn; với ma trận thành phần $B$, mã nén là $z=B^T(x-\mu)$ và phép dựng lại là $\tilde{x}=Bz+\mu$ khi dữ liệu chỉ được định tâm.

## 4. Thử đoán trước
1. Nếu một đặc trưng đo bằng milimét và một đặc trưng đo bằng kilômét, PCA có thể bị chi phối bởi đặc trưng nào?
2. Vì sao không nên tính trung bình và phương sai chuẩn hóa trên cả tập kiểm tra?
3. Giữ 95% phương sai có đảm bảo mô hình phân loại tốt nhất không?

## 5. Kiến thức cốt lõi

### 5.1. Chuẩn bị đặc trưng theo thang đo
**Standardization** (chuẩn hóa theo độ lệch chuẩn) thường biến từng đặc trưng thành $x'_d=(x_d-\mu_d)/s_d$, trong đó trung bình $\mu_d$ và độ lệch chuẩn $s_d$ được tính trên tập huấn luyện. Sau đó mỗi đặc trưng có trung bình gần 0 và phương sai gần 1. Điều này hữu ích khi các đơn vị hoặc độ lớn khác nhau khiến đặc trưng có trị số lớn lấn át các đặc trưng khác trong ma trận hiệp phương sai.

Chuẩn hóa không phải thao tác luôn đúng. Nếu các đơn vị đã giống nhau và độ lớn có ý nghĩa thực chất, hoặc dữ liệu là biến nhị phân/thưa với ý nghĩa riêng, việc chia theo độ lệch chuẩn có thể làm thay đổi trọng số mong muốn. Cần chọn quy tắc dựa trên ý nghĩa dữ liệu và đánh giá trên tác vụ.

### 5.2. Khớp trên huấn luyện, áp dụng nhất quán
**Fit** (khớp) nghĩa là ước lượng các tham số biến đổi: trung bình, độ lệch chuẩn, các véc-tơ thành phần và số thành phần được giữ. **Transform** (biến đổi) dùng đúng các tham số đã khớp để chuyển một mẫu sang tọa độ mới. Tập kiểm tra và dữ liệu phục vụ dự đoán chỉ được biến đổi, không được dùng để tính lại các tham số này.

| Bước | Tập huấn luyện | Tập kiểm tra hoặc dữ liệu mới |
|---|---|---|
| Tính trung bình, độ lệch chuẩn | Khớp và lưu | Dùng giá trị đã lưu |
| Tìm hướng PCA | Khớp và lưu | Dùng cùng các hướng |
| Tạo mã thành phần | Biến đổi | Biến đổi cùng phép đã khớp |
| Đánh giá mô hình | Dùng trong huấn luyện/điều chỉnh theo quy trình | Đánh giá sau cùng, không khớp lại PCA |

Quy trình:
```mermaid
flowchart LR
A["Tách dữ liệu"] --> B["Khớp chuẩn hóa trên huấn luyện"]
B --> C["Khớp PCA trên huấn luyện"]
C --> D["Huấn luyện mô hình phía sau"]
D --> E["Đánh giá trên dữ liệu giữ lại"]
B --> F["Biến đổi dữ liệu mới"]
C --> F
```

### 5.3. Chọn số thành phần
Nếu các trị riêng theo thứ tự giảm dần là $\lambda_1,\ldots,\lambda_D$, tỷ lệ phương sai tích lũy khi giữ $M$ thành phần là $\sum_{j=1}^{M}\lambda_j/\sum_{j=1}^{D}\lambda_j$. Đường cong này cho biết bao nhiêu độ phân tán tuyến tính được giữ lại. Có thể chọn một ngưỡng đặt trước hoặc tìm điểm mà lợi ích thêm thành phần bắt đầu nhỏ.

Dù vậy, số thành phần tốt cho nén không nhất thiết tốt cho dự đoán. Cần so sánh hiệu quả của tác vụ phía sau bằng kiểm định chéo chỉ trên phần huấn luyện, đồng thời giữ tập kiểm tra cuối cùng cho đánh giá sau khi lựa chọn xong. Với phân loại, có thể theo dõi một chỉ số phù hợp như lỗi hoặc F1; với hồi quy, có thể theo dõi lỗi dự báo. Không có một ngưỡng phương sai tích lũy nào đảm bảo tối ưu cho mọi mục tiêu.

### 5.4. Thành phần chính có giới hạn diễn giải
Mỗi thành phần chính là tổ hợp tuyến tính của đặc trưng ban đầu. Hệ số của nó cho biết hướng trong không gian đặc trưng, chứ không tự động là quan hệ nhân quả hay một khái niệm dễ gọi tên. Dấu của véc-tơ riêng có thể đảo mà không đổi trục; nếu các trị riêng gần nhau, các hướng trong vùng đó có thể thay đổi đáng kể khi mẫu dữ liệu thay đổi.

### 5.5. Ngoại lệ và cấu trúc phi tuyến
PCA cổ điển dựa trên hiệp phương sai và bình phương độ lệch, nên vài điểm ngoại lệ xa có thể kéo trung bình và xoay các hướng chính. PCA cũng chỉ tìm không gian con tuyến tính. Nếu dữ liệu nằm trên một đường cong hoặc cấu trúc uốn cong, chiếu tuyến tính có thể làm hai vùng khác nhau chồng lên nhau hoặc không giữ được quan hệ lân cận.

## 6. Giải thích chi tiết
Một quy trình an toàn bắt đầu bằng việc chia dữ liệu trước khi học bất kỳ phép biến đổi nào. Trên mỗi lượt kiểm định chéo, chuẩn hóa và PCA phải được khớp lại chỉ bằng phần huấn luyện của lượt đó. Nếu chuẩn hóa trước khi chia, thông tin về phân bố tập giữ lại đã đi vào các tham số tiền xử lý. Đây là rò rỉ dữ liệu, dù nhãn tập kiểm tra chưa được dùng.

> [!TIP] Nhớ hai bước
> Lưu tham số chuẩn hóa và các trục PCA từ huấn luyện. Dữ liệu mới đi qua đúng hai phép biến đổi đó theo đúng thứ tự.

**Cumulative explained variance** (phương sai giải thích tích lũy) là tiêu chí mô tả lượng phương sai toàn cục được giữ. Nó không biết nhãn hoặc mục tiêu dự báo. Một hướng có phương sai thấp vẫn có thể mang tín hiệu phân loại quan trọng; ngược lại, biến thiên lớn có thể chỉ là nhiễu hoặc khác biệt không liên quan. Vì thế nên coi ngưỡng phương sai là điểm khởi đầu, rồi chọn số chiều bằng đánh giá tác vụ và chi phí tính toán.

> [!WARNING] Tránh rò rỉ
> Không khớp PCA trên dữ liệu gộp cả huấn luyện lẫn kiểm tra. Khi triển khai, cũng không tính lại trung bình, độ lệch chuẩn hoặc trục PCA riêng cho từng lô dữ liệu mới.

Ngoại lệ nên được kiểm tra bằng hiểu biết miền và biểu đồ phân bố. Có thể cân nhắc biến đổi đặc trưng, quy tắc xử lý ngoại lệ đã xác định trước, hoặc phương pháp giảm chiều bền vững hơn. Tuy nhiên, không nên xóa điểm chỉ vì nó nằm xa theo PCA: đó có thể là trường hợp hiếm nhưng hợp lệ. Tương tự, nếu cấu trúc phi tuyến quan trọng, hãy so sánh PCA với cách biểu diễn phù hợp hơn; việc thay phương pháp vẫn cần kiểm định trên dữ liệu huấn luyện.

## 7. Ví dụ minh họa
Giả sử một nhóm dự báo nhu cầu lưu trữ từ hai đặc trưng: dung lượng đo bằng GB và số lượt truy cập. Mục tiêu là giảm số đầu vào trước một mô hình hồi quy.

1. Nhóm chia dữ liệu thành phần huấn luyện và phần giữ lại trước khi tiền xử lý. Lý do: phần giữ lại phải mô phỏng dữ liệu tương lai chưa biết.
2. Trên phần huấn luyện, nhóm tính trung bình và độ lệch chuẩn riêng cho từng đặc trưng. Nếu thang đo khác nhau, chuẩn hóa giúp PCA không ưu tiên dung lượng chỉ vì giá trị số có độ lớn khác.
3. Nhóm khớp PCA trên dữ liệu huấn luyện đã chuẩn hóa. Giả sử hai trị riêng tính tay là $1.6$ và $0.4$; tổng phương sai là $2.0$. Thành phần đầu giữ $1.6/2.0=80\%$ phương sai. Đây là phép tính minh họa, không phải số liệu thực nghiệm.
4. Nhóm thử mô hình với một và hai thành phần trong kiểm định chéo bên trong tập huấn luyện. Nếu một thành phần cho dự báo đủ tốt và rẻ hơn, có thể chọn nó; nếu chất lượng giảm đáng kể thì giữ hai thành phần, dù mức nén thấp hơn.
5. Cuối cùng, nhóm dùng đúng trung bình, độ lệch chuẩn và véc-tơ PCA đã khớp để biến đổi phần giữ lại. Không ước lượng lại PCA trên phần này.

## 8. Thực hành
Một bộ dữ liệu có ba đặc trưng: nhiệt độ, số lần giao dịch và doanh thu. Nhiệt độ có thang đo nhỏ hơn nhiều so với doanh thu. Bạn cần dùng PCA trước một mô hình phân loại.

- [ ] Nêu thứ tự chia dữ liệu, chuẩn hóa, khớp PCA và huấn luyện mô hình.
- [ ] Nêu dữ liệu nào được dùng để tính trung bình và độ lệch chuẩn.
- [ ] Giải thích vì sao chọn số thành phần theo phương sai tích lũy chưa đủ.
- [ ] Nêu một rủi ro khi có ngoại lệ và một giới hạn nếu ranh giới lớp cong.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Chia dữ liệu trước; trong mỗi lượt kiểm định chéo, khớp chuẩn hóa rồi PCA chỉ trên phần huấn luyện, sau đó huấn luyện bộ phân loại. Dùng trung bình và độ lệch chuẩn của phần huấn luyện để biến đổi cả phần kiểm định. Phương sai tích lũy không xét nhãn nên phải so sánh chất lượng phân loại theo kiểm định chéo. Ngoại lệ có thể xoay hướng PCA; ranh giới cong có thể không được bảo toàn tốt bởi phép chiếu tuyến tính.
</details>

## 9. Những lỗi thường gặp
- **Nhầm chuẩn hóa với PCA** — chuẩn hóa đổi vị trí và tỷ lệ từng đặc trưng; PCA tìm các trục tổ hợp mới.
- **Nhầm phương sai giữ lại với chất lượng dự báo** — phương sai không xét nhãn; đánh giá tác vụ mới cho biết ích lợi dự đoán.
- **Nhầm thành phần với đặc trưng có ý nghĩa nhân quả** — thành phần là hướng tuyến tính, không phải lời giải thích nguyên nhân.
- **Nhầm PCA là phép bảo toàn mọi cấu trúc** — PCA tối ưu theo phương sai và sai số tuyến tính, không bảo đảm giữ cấu trúc phi tuyến hay lân cận.

## 10. Giải thích bằng lời của bạn
1. Vì sao cần khớp phép chuẩn hóa trên tập huấn luyện?
2. Phương sai tích lũy giúp chọn số thành phần như thế nào, và còn thiếu điều gì?
3. Thành phần chính biểu diễn điều gì, và vì sao không nên diễn giải nó quá mức?
4. Ngoại lệ và cấu trúc phi tuyến có thể khiến PCA hạn chế ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Khi hai đặc trưng có đơn vị và độ lớn rất khác nhau, thao tác nào thường giúp PCA cân nhắc chúng trên thang đo tương đương?

A. Chuẩn hóa từng đặc trưng bằng thống kê của tập huấn luyện  
B. Cộng nhãn mục tiêu vào ma trận đặc trưng trước khi tính PCA  
C. Tính PCA riêng trên từng mẫu rồi ghép véc-tơ riêng lại  
D. Nhân mọi giá trị của đặc trưng lớn với cùng một hằng số lớn hơn 1  

**Đáp án:** A. **Giải thích:** Chuẩn hóa bằng thống kê huấn luyện đưa các đặc trưng về thang đo so sánh được; các cách còn lại không thực hiện điều đó và có thể làm sai quy trình.

### Câu 2
Khi dùng PCA trong kiểm định chéo, cách nào tránh rò rỉ thông tin?

A. Khớp PCA một lần trên toàn bộ dữ liệu rồi chia các mã thành phần  
B. Khớp PCA trong từng phần huấn luyện của lượt kiểm định, rồi biến đổi phần đánh giá  
C. Dùng tập kiểm tra để chọn trung bình và độ lệch chuẩn chính xác nhất  
D. Tính lại trục PCA riêng cho từng mẫu kiểm định để cân bằng dữ liệu  

**Đáp án:** B. **Giải thích:** Mọi tham số tiền xử lý phải được học từ phần huấn luyện tương ứng; phần đánh giá chỉ được biến đổi bằng các tham số đó.

### Câu 3
Vì sao phương sai tích lũy không đủ để quyết định số thành phần tốt nhất cho phân loại?

A. Nó chỉ có thể tính khi số lớp bằng số đặc trưng  
B. Nó đo trực tiếp sai số phân loại nhưng bỏ qua phương sai  
C. Nó không dùng nhãn, nên hướng phương sai thấp vẫn có thể hữu ích cho phân loại  
D. Nó luôn giảm khi thêm thành phần nên không thể so sánh các lựa chọn  

**Đáp án:** C. **Giải thích:** Phương sai tích lũy mô tả biến thiên của đầu vào, không đo trực tiếp khả năng dự đoán nhãn.

### Câu 4
Một véc-tơ thành phần chính có hệ số lớn ở một số đặc trưng. Chọn tất cả nhận định đúng (chọn nhiều).

A. Hệ số cho biết hướng tổ hợp tuyến tính trong không gian đặc trưng  
B. Hệ số chứng minh đặc trưng tương ứng gây ra biến thiên quan sát được  
C. Đảo dấu toàn bộ véc-tơ vẫn biểu diễn cùng một trục PCA  
D. Thành phần luôn tương ứng một đặc trưng gốc duy nhất  

**Đáp án:** A, C. **Giải thích:** Véc-tơ tải mô tả hướng tuyến tính và dấu toàn véc-tơ có thể đảo; nó không tự chứng minh nhân quả hay tương ứng một biến đơn lẻ.

### Câu 5
Đúng hay sai: PCA cổ điển có thể bị ảnh hưởng mạnh bởi một số điểm ngoại lệ vì tối ưu hóa dựa trên phương sai và bình phương độ lệch.

A. Đúng  
B. Sai  

**Đáp án:** A. Đúng. **Giải thích:** Điểm xa có thể đóng góp lớn vào hiệp phương sai, làm thay đổi các hướng thành phần chính.

### Câu 6
Giả sử dữ liệu nằm gần một đường cong uốn cong trong không gian. Nhận định nào phù hợp nhất?

A. PCA tuyến tính luôn giữ nguyên mọi lân cận trên đường cong  
B. PCA tuyến tính có thể làm mất cấu trúc vì chỉ chiếu lên không gian con tuyến tính  
C. Chuẩn hóa sẽ biến đường cong thành một không gian con tuyến tính  
D. Giữ toàn bộ thành phần luôn làm mô hình phía sau tốt hơn  

**Đáp án:** B. **Giải thích:** PCA tìm phép chiếu tuyến tính; cấu trúc cong có thể không được biểu diễn tốt trong không gian con đó.

### Câu 7
Nêu quy trình ngắn gọn để chọn số thành phần PCA mà vẫn đánh giá công bằng mô hình phía sau.

**Đáp án:** Chia dữ liệu trước, rồi trong kiểm định chéo khớp chuẩn hóa và PCA trên từng phần huấn luyện. So sánh một số lựa chọn số thành phần bằng chỉ số phù hợp với tác vụ trên các phần đánh giá, sau đó đánh giá lựa chọn cuối cùng trên tập kiểm tra chưa dùng để điều chỉnh.

## 12. Tóm tắt kiến thức
- Chuẩn hóa hữu ích khi thang đo khác nhau; tham số chuẩn hóa phải được khớp từ tập huấn luyện.
- PCA cũng phải được khớp trong phần huấn luyện của từng lượt kiểm định và tái sử dụng nhất quán.
- Phương sai tích lũy đo lượng biến thiên giữ lại, còn lựa chọn cuối cùng cần xét hiệu quả tác vụ phía sau.
- Thành phần chính là hướng tuyến tính, không tự mang ý nghĩa nhân quả hay tên gọi dễ hiểu.
- Ngoại lệ có thể xoay hướng PCA và cấu trúc phi tuyến có thể không được bảo toàn.

## 13. Tài liệu tham khảo
- Toán cho học máy II: bốn bài toán trung tâm
- Mathematics for Machine Learning
- Principal Component Analysis

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Giảm chiều bằng PCA](./05-on-tap-giam-chieu-bang-pca.md) để củng cố các góc nhìn, phép tính và quyết định thực hành trong module.
