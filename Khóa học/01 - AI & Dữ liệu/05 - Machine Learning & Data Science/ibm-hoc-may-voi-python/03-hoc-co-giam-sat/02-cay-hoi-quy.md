---
id: "ibm-ml--10"
title: "Cây hồi quy"
description: "Giải thích cách cây hồi quy chia dữ liệu và dự đoán giá trị liên tục bằng tiêu chí sai số phù hợp."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "hoi-quy", "cay-quyet-dinh"]
objectives:
  - "Giải thích cách cây hồi quy tạo các vùng dự đoán từ đặc trưng."
  - "So sánh cây hồi quy với cây phân loại về mục tiêu và giá trị tại nút lá."
  - "Tính MSE có trọng số và chọn ngưỡng chia từ các giá trị đặc trưng."
  - "Vận dụng quy trình huấn luyện để giải thích một phép chia dữ liệu."
prerequisites:
  - "Phân loại và cây quyết định"
assessment: true
---

# Cây hồi quy

> [!SUMMARY] Tóm tắt nhanh
> Cây hồi quy dự đoán giá trị số liên tục bằng cách chia dữ liệu thành các nhóm ngày càng đồng nhất. Bài học tập trung vào cách chọn phép chia bằng MSE và cách tạo dự đoán ở nút lá.

## 1. Tổng quan

Cây quyết định có thể dùng cho cả phân loại lẫn hồi quy. Ở bài [Phân loại và cây quyết định](./01-phan-loai-va-cay-quyet-dinh.md), cây được dùng để gán nhãn nhóm; ở đây, ta dùng cấu trúc phân nhánh tương tự để dự đoán một con số như nhiệt độ hoặc doanh thu. Mỗi phép chia đặt ra một câu hỏi về đặc trưng, đưa dữ liệu sang nhánh trái hoặc phải, rồi tiếp tục chia cho đến khi đạt điều kiện dừng. Cây hồi quy hữu ích khi quan hệ giữa đầu vào và đầu ra có dạng bậc thang hoặc khó mô tả bằng một đường thẳng đơn giản.

## 2. Mục tiêu học tập

- [ ] Giải thích cách cây hồi quy tạo các vùng dự đoán từ đặc trưng.
- [ ] So sánh cây hồi quy với cây phân loại về mục tiêu và giá trị tại nút lá.
- [ ] Tính MSE có trọng số và chọn ngưỡng chia từ các giá trị đặc trưng.
- [ ] Vận dụng quy trình huấn luyện để giải thích một phép chia dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết cách một cây quyết định đặt câu hỏi để chia tập dữ liệu; phần đó được trình bày trong [Phân loại và cây quyết định](./01-phan-loai-va-cay-quyet-dinh.md). Hai ý cần nhớ: đặc trưng là thông tin đầu vào dùng để phân nhánh, còn biến mục tiêu là đại lượng mô hình cần dự đoán. Trong hồi quy, biến mục tiêu là số liên tục, chẳng hạn mức lương hay nhiệt độ.

## 4. Thử đoán trước

1. Nếu hai nhóm dữ liệu đều có cùng số phần tử nhưng một nhóm có các giá trị mục tiêu gần nhau hơn, nhóm nào có MSE thấp hơn?
2. Khi một mẫu đi đến nút lá, cây hồi quy thường trả về nhãn hay một giá trị số?
3. Vì sao không nên chỉ đánh giá một phép chia bằng cách nhìn MSE của một nhánh?

## 5. Kiến thức cốt lõi

### 5.1. Cây hồi quy khác cây phân loại ở đâu?

**Regression tree** (cây hồi quy) là một dạng **decision tree** (cây quyết định) dùng để dự đoán giá trị liên tục, không phải để chọn một lớp rời rạc. Cây phân loại có mục tiêu dạng danh mục như đúng/sai hoặc A/B. Cây hồi quy có mục tiêu dạng số thực như nhiệt độ, lương hay doanh thu.

| Nội dung | Cây phân loại | Cây hồi quy |
|---|---|---|
| Biến mục tiêu | Danh mục, chẳng hạn lớp A hoặc B | Liên tục, chẳng hạn nhiệt độ |
| Giá trị tại nút lá | Nhãn có nhiều mẫu nhất, tức đa số | Thường là trung bình các mục tiêu trong lá |
| Ví dụ ứng dụng | Phát hiện spam, phân loại ảnh | Dự đoán doanh thu, nhiệt độ, rủi ro cháy rừng |

### 5.2. Cây chia dữ liệu đệ quy

**Recursive splitting** (chia đệ quy) nghĩa là cây lặp lại việc chia một nhóm thành các nhóm con. Ở mỗi nút, thuật toán tìm đặc trưng và điều kiện chia sao cho các giá trị mục tiêu trong từng nhóm con gần nhau hơn. Quá trình này hướng tới giảm sai số dự đoán; không có nghĩa mọi phép chia đều làm mô hình tổng quát tốt hơn trên dữ liệu mới.

```mermaid
flowchart TD
    A["Tập dữ liệu tại nút"] --> B["Thử đặc trưng và điều kiện chia"]
    B --> C["Tính MSE có trọng số"]
    C --> D["Chọn phép chia tốt nhất"]
    D --> E["Nhánh trái"]
    D --> F["Nhánh phải"]
    E --> G["Dự đoán tại nút lá"]
    F --> G
```

### 5.3. Cách tạo nhánh

Với đặc trưng liên tục như diện tích, cây chọn ngưỡng $\alpha$: giá trị nhỏ hơn hoặc bằng ngưỡng đi sang trái, giá trị lớn hơn ngưỡng đi sang phải. Với đặc trưng nhị phân, ví dụ có/không, chia theo hai giá trị mà không cần tìm ngưỡng số. Với đặc trưng nhiều lớp, các nhóm có thể được chuyển thành những phép chia nhị phân rồi đánh giá từng cách. Các chiến lược one-versus-one và one-versus-all là cách tổ chức lớp vốn thường gặp trong phân loại đa lớp; trong cây, điều cốt yếu là đánh giá các phép chia nhị phân khả dĩ cho đặc trưng đó.

### 5.4. Giá trị dự đoán ở nút lá

Thông thường, giá trị dự đoán tại một nút lá là **mean** (trung bình) của các giá trị mục tiêu thuộc lá. Cách này làm tổng bình phương sai số trong lá nhỏ nhất. **Median** (trung vị) cũng có thể được dùng trong một số thiết kế cây hoặc tiêu chí tối ưu khác; trung vị ít bị kéo lệch bởi giá trị ngoại lai. Mean thường phù hợp khi muốn tối ưu sai số bình phương; không nên khẳng định nó chỉ phù hợp với phân phối chuẩn. Tính trung vị bằng cách sắp xếp dữ liệu thường tốn thêm công hơn tính trung bình, dù chi phí cụ thể tùy cách triển khai.

### 5.5. Đo chất lượng phép chia bằng MSE

**Mean Squared Error, MSE** (sai số bình phương trung bình) đo bình phương độ lệch giữa mục tiêu thật $y_i$ và dự đoán $\hat{y}_i$, rồi lấy trung bình:

$$MSE = \frac{1}{N}\sum_{i=1}^{N}(y_i-\hat{y}_i)^2$$

MSE nhỏ cho thấy các dự đoán gần các giá trị thực hơn trên tập đang xét. Khi chia thành hai nhánh, dùng MSE có trọng số theo số mẫu:

$$Weighted\ MSE = \frac{N_{left}MSE_{left}+N_{right}MSE_{right}}{N}$$

Trong đó $N$ là tổng số điểm dữ liệu; $N_{left}$ và $N_{right}$ là số điểm ở mỗi nhánh. Trọng số theo số mẫu khiến một nhánh đông có ảnh hưởng tương ứng lớn hơn nhánh ít mẫu.

## 6. Giải thích chi tiết

### Tìm phép chia tốt nhất

Tại mỗi nút, thuật toán thử các đặc trưng và điều kiện chia hợp lệ. Với mỗi phép chia, nó tính MSE ở từng nhánh, sau đó tính MSE có trọng số. Phép chia cho giá trị thấp nhất được chọn trong số các ứng viên đã thử. Nếu đặc trưng nhị phân chỉ tạo ra một cách chia, không cần so sánh nhiều ngưỡng. Với đặc trưng đa lớp, thuật toán xét các cách gom lớp thành hai phía và chọn cách có weighted MSE thấp nhất.

Với một đặc trưng liên tục, cách tìm ngưỡng toàn diện bắt đầu bằng việc sắp xếp các giá trị tăng dần và loại bỏ giá trị trùng. Giữa hai giá trị liên tiếp $X_i$ và $X_{i+1}$, đặt ngưỡng thử:

$$\alpha_i = \frac{X_i+X_{i+1}}{2}$$

Thử từng $\alpha_i$, tính MSE của phép chia rồi giữ ngưỡng có MSE thấp nhất. Khi dữ liệu lớn, thử mọi ngưỡng có thể tốn kém. Một lựa chọn là lấy một số ngưỡng đại diện hoặc ngẫu nhiên; nên xem xét phân phối dữ liệu để việc lấy mẫu bao phủ vùng quan trọng. Cách gần đúng có thể bỏ qua ngưỡng tốt nhất toàn cục.

> [!TIP] Mẹo
> Hãy tính giá trị dự đoán riêng trong từng nhánh trước khi tính sai số. Với MSE, dự đoán ở mỗi lá thường là mean của các mục tiêu thuộc lá đó.

> [!WARNING] Cây quá sâu
> Chia liên tục có thể làm các lá rất nhỏ và khớp cả nhiễu của dữ liệu huấn luyện. Giới hạn độ sâu, số mẫu tối thiểu ở lá hoặc cắt tỉa cây có thể giúp giảm quá khớp; chọn mức phù hợp cần đánh giá trên dữ liệu chưa dùng để huấn luyện.

> [!NOTE] MSE và trung vị
> MSE gắn với bình phương sai số và mean. Nếu dự đoán bằng median, thường cần tiêu chí phù hợp như sai số tuyệt đối; phối hợp median với MSE không còn là phép tối ưu cùng một mục tiêu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn dự đoán doanh thu theo số giờ mở cửa. Trong một nút có bốn ngày với doanh thu (đơn vị tùy quy ước) lần lượt là 2, 4, 8, 10. Xét phép chia thành hai nhóm: nhóm trái có 2 và 4, nhóm phải có 8 và 10.

1. Tính mean nhánh trái: $(2+4)/2=3$. Sai số bình phương là $(2-3)^2=1$ và $(4-3)^2=1$, nên $MSE_{left}=1$.
2. Mean nhánh phải là $(8+10)/2=9$. Hai sai số bình phương đều bằng 1, nên $MSE_{right}=1$.
3. Mỗi nhánh có 2 mẫu, tổng cộng $N=4$. Tính tay: $Weighted\ MSE=(2\times1+2\times1)/4=1$.
4. So sánh với việc chưa chia: mean toàn nút là 6; các sai số bình phương là 16, 4, 4, 16, nên MSE toàn nút là 10.

Phép chia làm MSE giảm từ 10 xuống 1 trên các dữ liệu này, vì doanh thu trong mỗi nhóm gần nhau hơn. Đây là lý do thuật toán ưu tiên chia theo điều kiện đó; kết quả trên chỉ là tính tay cho ví dụ, không phải số liệu đánh giá một mô hình thực tế.

## 8. Thực hành

Một nút có các giá trị mục tiêu 3, 5, 9, 11. Hãy xét phép chia sao cho nhánh trái có 3 và 5, nhánh phải có 9 và 11. Tính mean và MSE mỗi nhánh, sau đó tính weighted MSE. Giải thích vì sao phép chia này có thể hữu ích.

- [ ] Tìm mean của từng nhánh.
- [ ] Tính bình phương sai số trong mỗi nhánh.
- [ ] Tính MSE có trọng số theo số mẫu.
- [ ] Nêu điều mà MSE thấp nói lên và điều nó chưa đảm bảo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mean nhánh trái là 4, nhánh phải là 10. Mỗi nhánh có sai số bình phương 1 và 1, nên MSE mỗi nhánh bằng 1. Weighted MSE là $(2\times1+2\times1)/4=1$. MSE thấp cho thấy các giá trị trong từng nhánh gần mean của nhánh; riêng kết quả này không đảm bảo cây dự đoán tốt trên dữ liệu mới.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cây hồi quy với cây phân loại** — phân biệt bằng biến mục tiêu: cây hồi quy dự đoán số liên tục, cây phân loại dự đoán nhãn danh mục.
- **Nhầm mean với nhãn đa số** — mean là dự đoán phổ biến ở lá hồi quy; nhãn đa số thuộc về lá phân loại.
- **Nhầm MSE của một nhánh với chất lượng phép chia** — cần kết hợp MSE của cả hai nhánh bằng trọng số số mẫu.
- **Nhầm MSE thấp trên huấn luyện với khả năng tổng quát tốt** — cây quá sâu vẫn có thể quá khớp; cần đánh giá ngoài dữ liệu huấn luyện.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một cây hồi quy bằng cách nói với người chưa học cây quyết định.
2. Hãy giải thích vì sao nút lá hồi quy thường trả về trung bình.
3. Hãy diễn đạt MSE có trọng số bằng một ví dụ về hai nhóm có kích thước khác nhau.
4. Hãy nêu cách tìm ngưỡng giữa hai giá trị đặc trưng liên tiếp và một hạn chế của việc thử hết ngưỡng.

## 11. Câu hỏi ôn tập

### Câu 1

Phân loại thuộc loại phương pháp học máy nào?

A. Học bán giám sát dùng một phần dữ liệu chưa gán nhãn  
B. Học không giám sát tìm cấu trúc mà không cần nhãn  
C. Học tăng cường tối ưu hành động qua phần thưởng  
D. Học có giám sát dùng dữ liệu gán nhãn để dự đoán nhãn mới  

**Đáp án:** D. **Giải thích:** Phân loại thường học từ ví dụ có nhãn để dự đoán lớp cho dữ liệu mới; A, B, C mô tả các phương pháp khác.

### Câu 2

Mục đích của chiến lược one-versus-all trong phân loại là gì?

A. Mở rộng bộ phân loại nhị phân để xử lý bài toán nhiều lớp  
B. Thay nhãn lớp bằng giá trị liên tục để thành bài toán hồi quy  
C. Bỏ qua lớp thiểu số nhằm giảm số phép tính  
D. Thay thế mọi mô hình bằng mạng nơ-ron sâu  

**Đáp án:** A. **Giải thích:** Chiến lược này huấn luyện bộ phân loại cho từng lớp đối lại tất cả lớp còn lại; các lựa chọn khác không mô tả mục đích đó.

### Câu 3

Trong cây phân loại, mỗi nút lá biểu thị điều gì?

A. Một đặc trưng đầu vào được dùng để chia dữ liệu  
B. Nhãn lớp dự đoán cho các điểm đi tới nút lá  
C. Ngưỡng số dùng để tạo nhánh ở nút cha  
D. MSE của toàn bộ cây trên dữ liệu kiểm tra  

**Đáp án:** B. **Giải thích:** Lá của cây phân loại đưa ra một nhãn lớp, chẳng hạn Drug A hoặc Drug B; các mục còn lại là đặc trưng, điều kiện chia hoặc chỉ số đánh giá.

### Câu 4

Vì sao có thể cắt tỉa một cây quyết định?

A. Để bảo đảm cây sử dụng mọi đặc trưng đầu vào  
B. Để làm cây có thêm nhánh và tăng độ phức tạp  
C. Để đơn giản hóa cây, giảm quá khớp và hỗ trợ tổng quát hóa  
D. Để loại bỏ tất cả nút lá khỏi cây  

**Đáp án:** C. **Giải thích:** Cắt tỉa có thể giảm độ phức tạp và quá khớp, nhờ đó cải thiện khả năng áp dụng lên dữ liệu mới; các lựa chọn khác đi ngược mục đích hoặc khiến cây không còn dự đoán được.

### Câu 5

Mục tiêu chính của cây hồi quy là gì?

A. Dự đoán giá trị liên tục dựa trên các đặc trưng  
B. Gán dữ liệu vào các danh mục rời rạc  
C. Tối đa hóa số nút lá bất kể sai số  
D. Chia dữ liệu chỉ bằng entropy và information gain  

**Đáp án:** A. **Giải thích:** Cây hồi quy dự đoán kết quả liên tục; giảm số lá có thể là một ràng buộc thiết kế, còn entropy và information gain thường dùng trong cây phân loại.

### Câu 6

Với đặc trưng liên tục, những thao tác nào thuộc quy trình tìm ngưỡng ứng viên bằng tìm kiếm toàn diện? (chọn nhiều)

A. Sắp xếp các giá trị đặc trưng và loại bỏ giá trị trùng trước khi xét ngưỡng  
B. Chọn ngưỡng có MSE lớn nhất để giữ lại nhiều biến động  
C. Lấy trung điểm $(X_i+X_{i+1})/2$ làm ngưỡng giữa hai giá trị liên tiếp  
D. Dùng mean của biến mục tiêu làm ngưỡng đặc trưng cho mọi nút  

**Đáp án:** A, C. **Giải thích:** Quy trình tìm ngưỡng toàn diện sắp xếp giá trị đặc trưng, bỏ trùng rồi thử trung điểm giữa các giá trị liên tiếp; chọn phép chia có MSE nhỏ nhất. B đảo ngược tiêu chí, còn D dùng biến mục tiêu thay cho đặc trưng.

### Câu 7

Đúng hay sai: MSE có trọng số của một phép chia hai nhánh được tính từ MSE mỗi nhánh và số mẫu tương ứng ở nhánh đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi MSE nhánh được nhân với số mẫu của nhánh, cộng lại rồi chia tổng số mẫu; đây là trung bình có trọng số theo kích thước nhánh.

### Câu 8

Giả sử một cây hồi quy chia một nút thành hai nhánh. Hãy giải thích ngắn gọn cách thuật toán chọn phép chia và vì sao MSE có trọng số phản ánh cả hai nhánh.

**Đáp án:** Thuật toán thử các đặc trưng và ngưỡng, tính MSE ở từng nhánh rồi tính trung bình có trọng số theo số mẫu. Phép chia có weighted MSE thấp nhất trong các ứng viên được chọn vì nó tổng hợp sai số của cả hai nhánh, đồng thời tính đến kích thước của mỗi nhánh.

## 12. Tóm tắt kiến thức

- Cây hồi quy là cây quyết định dự đoán giá trị liên tục như nhiệt độ, lương hoặc doanh thu.
- Cây chia dữ liệu đệ quy; đặc trưng liên tục thường được chia tại ngưỡng, còn đặc trưng nhị phân tạo hai nhóm trực tiếp.
- Giá trị dự đoán ở lá thường là mean; median có thể phù hợp hơn với mục tiêu ít nhạy với ngoại lai và cần tiêu chí tương ứng.
- MSE đo sai số bình phương trung bình; phép chia hai nhánh được đánh giá bằng MSE có trọng số theo số mẫu.
- Ngưỡng ứng viên có thể là trung điểm giữa các giá trị đặc trưng liên tiếp; thử mọi ngưỡng có thể kém hiệu quả trên dữ liệu lớn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- Regression Trees.
- Mean Squared Error.
- Decision Trees: Classification and Regression.

## 14. Bài học tiếp theo

Tiếp tục với [Máy vectơ hỗ trợ (SVM)](./03-may-vecto-ho-tro-svm.md) để tìm hiểu một họ mô hình học có giám sát dựa trên ranh giới phân tách và các vectơ hỗ trợ.
