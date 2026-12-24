---
id: "ds-ml--04"
title: "Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu"
description: "Giải thích cách mô hình học từ dữ liệu có nhãn, đo sai số bằng hàm mất mát và chia dữ liệu để đánh giá đáng tin cậy."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "huan-luyen-mo-hinh", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích vai trò của đặc trưng, nhãn và mô hình trong quá trình huấn luyện."
  - "Tính và so sánh L1 loss với L2 loss trên các dự đoán đơn giản."
  - "Phân biệt tập huấn luyện, tập xác thực và tập kiểm tra."
  - "Vận dụng quy trình chia tập dữ liệu để tránh đánh giá sai lệch."
prerequisites:
  - "Ôn tập: Tổng quan AI và khoa học dữ liệu"
assessment: true
---

# Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách mô hình dùng ví dụ có nhãn để tạo dự đoán, đo độ lệch bằng hàm mất mát và cải thiện qua các lần cập nhật. Chia dữ liệu thành các tập phù hợp giúp đánh giá mô hình trên dữ liệu chưa dùng để học.

## 1. Tổng quan
Trong học có giám sát, mỗi ví dụ gồm các đặc trưng và một nhãn đã biết. Mô hình tìm mối liên hệ giữa chúng để dự đoán nhãn cho ví dụ mới. Ta cần một cách đo dự đoán sai bao nhiêu để điều chỉnh mô hình. Bài này nằm sau phần tổng quan về AI và dữ liệu, trước các bài đi sâu vào phân loại và hồi quy.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của đặc trưng, nhãn và mô hình trong quá trình huấn luyện.
- [ ] Tính và so sánh L1 loss với L2 loss trên các dự đoán đơn giản.
- [ ] Phân biệt tập huấn luyện, tập xác thực và tập kiểm tra.
- [ ] Vận dụng quy trình chia tập dữ liệu để tránh đánh giá sai lệch.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Tổng quan AI và khoa học dữ liệu](../01-tong-quan/03-on-tap-tong-quan-ai-va-khoa-hoc-du-lieu.md). Cần nhớ **đặc trưng** là thông tin đầu vào mô tả một ví dụ; **nhãn** là kết quả cần dự đoán. Trong bộ dữ liệu có nhãn, các cặp đầu vào–đáp án được dùng để học.

## 4. Thử đoán trước
1. Nếu mô hình dự đoán gần nhãn thật hơn, mất mát thường thay đổi thế nào?
2. Vì sao không nên chỉ đánh giá mô hình trên dữ liệu mà nó đã học?
3. Khi một sai số lớn xuất hiện, bình phương sai số sẽ làm gì so với lấy trị tuyệt đối?

## 5. Kiến thức cốt lõi

### 5.1. Từ ví dụ đến ma trận đặc trưng
Một **sample** (mẫu) là một hàng dữ liệu. **Feature** (đặc trưng) là thuộc tính đầu vào của mẫu, chẳng hạn diện tích nhà hoặc số tầng. **Label** hay **target** (nhãn hoặc mục tiêu) là giá trị cần dự đoán. Trong bài toán dự đoán giá nhà, diện tích và số tầng có thể là đặc trưng; giá bán là nhãn.

Một mẫu có nhiều đặc trưng được biểu diễn bằng **feature vector** (vectơ đặc trưng). Gom các vectơ thành **feature matrix** (ma trận đặc trưng) $X$; các nhãn tương ứng tạo thành vectơ $y$. Mỗi hàng trong $X$ phải khớp với phần tử cùng vị trí trong $y$. Bộ dữ liệu Diabetes thường được dùng làm ví dụ về dữ liệu có nhãn: mỗi bệnh nhân là một mẫu, các phép đo là đặc trưng, và giá trị mục tiêu là nhãn cần dự đoán.

### 5.2. Mô hình học như thế nào
**Model training** (huấn luyện mô hình) là quá trình mô hình nhận đặc trưng, tạo dự đoán, so sánh dự đoán với nhãn thật, rồi cập nhật tham số để giảm sai số. Quy trình lặp lại trên dữ liệu huấn luyện. Mô hình không ghi nhớ một đáp án duy nhất cho mỗi hàng; mục tiêu là học quy luật có ích cho dữ liệu mới.

```mermaid
flowchart LR
A["Ma trận đặc trưng X"] --> B["Mô hình"]
B --> C["Dự đoán"]
C --> D["So với nhãn y"]
D --> E["Hàm mất mát"]
E --> F["Cập nhật mô hình"]
F --> B
```

### 5.3. Hàm mất mát
**Loss function** (hàm mất mát) biến chênh lệch giữa dự đoán và nhãn thật thành một con số. Với dự đoán $\hat{y}$ và giá trị thật $y$, L1 loss cho một mẫu là $|\hat{y}-y|$; L2 loss là $(\hat{y}-y)^2$. Khi tính trên nhiều mẫu, ta thường lấy trung bình các sai số tuyệt đối hoặc bình phương.

| Cách gọi | Công thức trên một mẫu | Tên tương đương | Đặc điểm |
|---|---|---|---|
| L1 loss | $\lvert\hat{y}-y\rvert$ | Absolute Error, Least Absolute Deviations (LAD) | Tăng tuyến tính theo độ lớn sai số |
| L2 loss | $(\hat{y}-y)^2$ | Squared Error, Least Square Errors (LS) | Sai số lớn bị phạt mạnh hơn |

### 5.4. Chia dữ liệu
**Training set** (tập huấn luyện) dùng để điều chỉnh mô hình. **Validation set** (tập xác thực) hỗ trợ so sánh lựa chọn như cấu hình hoặc mô hình trong lúc phát triển. **Test set** (tập kiểm tra) được giữ riêng để đánh giá cuối cùng trên dữ liệu chưa dùng trong lựa chọn.

## 6. Giải thích chi tiết
Giả sử mô hình dự đoán giá nhà theo đơn vị triệu đồng. Một căn có giá thật 3,75 và dự đoán 3,45 thì sai số có dấu là $3,45-3,75=-0,30$. L1 loss bằng $0,30$; L2 loss bằng $0,09$ (tính tay). Đơn vị của L1 giống đơn vị giá, còn L2 có đơn vị bình phương, nên diễn giải trực tiếp thường khó hơn.

Nếu có nhiều sai số, lấy trung bình L1 sẽ cho biết độ lệch tuyệt đối trung bình. L2 khiến một sai số lớn có ảnh hưởng nhiều hơn, nên hữu ích khi muốn mô hình chú ý mạnh tới lỗi lớn. Tuy nhiên, lựa chọn hàm mất mát phụ thuộc mục tiêu và dữ liệu; ngoại lệ có thể làm L2 nhạy hơn. Tên LAD và LS thường chỉ cách tối ưu tổng hoặc trung bình các sai số tuyệt đối và bình phương.

> [!TIP] Mẹo
> Tính sai số có dấu trước để kiểm tra hướng dự đoán, sau đó lấy trị tuyệt đối hoặc bình phương theo hàm mất mát. Hàm mất mát không nhất thiết giữ dấu của sai số.

Chia tập cần giữ test set ngoài quá trình lựa chọn. Nếu nhìn kết quả test nhiều lần rồi liên tục điều chỉnh mô hình theo đó, tập kiểm tra đã góp phần vào quyết định và đánh giá cuối có thể lạc quan. Với dữ liệu có thứ tự thời gian hoặc các mẫu phụ thuộc nhau, chia ngẫu nhiên đơn giản cũng có thể làm lộ thông tin tương lai; khi ấy cần chia theo thời gian hoặc theo nhóm phù hợp.

> [!WARNING] Rò rỉ dữ liệu
> Không để thông tin từ tập kiểm tra tác động đến huấn luyện hay lựa chọn mô hình. Các bước học tham số tiền xử lý cũng cần được khớp trên tập huấn luyện rồi áp dụng cho tập còn lại.

Các tỷ lệ chia cụ thể không phải quy tắc bất biến. Chúng phụ thuộc kích thước dữ liệu, mục tiêu và cách lấy mẫu. Điều quan trọng là xác định vai trò từng tập trước khi xem kết quả và giữ test set cho đánh giá cuối.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích dự đoán giá nhà bằng diện tích, số tầng, thành phố và thông tin có nhà trong ngõ hay không. Bảng dữ liệu có các hàng với một số giá trị minh họa: diện tích 40, số tầng 6, thành phố HCM, trong ngõ No, dự đoán 3,45 và nhãn 3,75; một hàng khác có dự đoán 3,9 và nhãn 4,12. Các con số giá tính theo nghìn tỷ đồng như tiêu đề ví dụ của tài liệu khóa học.

1. Mỗi hàng là một sample. Các cột diện tích, số tầng, thành phố và trong ngõ là feature; cột giá thật là label.
2. Tạo $X$ từ các cột đặc trưng và $y$ từ cột giá. Hàng thứ nhất của $X$ ghép với nhãn 3,75.
3. Với hàng đầu, sai số tuyệt đối là $|3,45-3,75|=0,30$; sai số bình phương là $(3,45-3,75)^2=0,09$ (tính tay).
4. Mô hình dùng mất mát trên các hàng huấn luyện để cập nhật tham số. Nhóm dùng validation set khi so sánh các lựa chọn, rồi chỉ dùng test set cho đánh giá cuối.

Các cột thành phố và Yes/No cần được biểu diễn thành dạng số trước khi đưa vào nhiều thuật toán; việc mã hóa và xử lý dữ liệu sẽ được học sâu hơn trong bài về tiền xử lý.

## 8. Thực hành
Một mô hình dự đoán ba giá trị: 5, 8 và 10. Nhãn thật tương ứng là 4, 10 và 10. Hãy tính L1 loss trung bình và L2 loss trung bình; sau đó mô tả vai trò của ba tập dữ liệu.

- [ ] Tính sai số tuyệt đối từng mẫu.
- [ ] Tính bình phương sai số từng mẫu.
- [ ] Lấy trung bình mỗi loại.
- [ ] Nêu tập nào dùng để học, lựa chọn và đánh giá cuối.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Sai số tuyệt đối là 1, 2, 0 nên L1 trung bình bằng 1 (tính tay). Bình phương sai số là 1, 4, 0 nên L2 trung bình bằng $5/3$ (tính tay). Training set dùng để học tham số; validation set hỗ trợ lựa chọn; test set dành cho đánh giá cuối.

</details>

## 9. Những lỗi thường gặp
- **Nhầm feature với label** — feature là đầu vào; label là kết quả cần dự đoán.
- **Nhầm loss của một mẫu với loss trung bình** — công thức L1/L2 cơ bản tính cho từng mẫu; nhiều mẫu thường được gộp bằng tổng hoặc trung bình.
- **Nhầm validation với test** — validation hỗ trợ quyết định trong phát triển; test được giữ cho đánh giá cuối.
- **Nhầm L1 với L2** — L1 lấy trị tuyệt đối, L2 bình phương nên phạt lỗi lớn mạnh hơn.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bằng lời mối liên hệ giữa $X$, $y$ và một mẫu.
2. Vì sao mô hình cần hàm mất mát trong lúc huấn luyện?
3. Nêu khác biệt chính giữa L1 và L2 bằng một ví dụ sai số.
4. Hãy mô tả cách dùng training, validation và test set.

## 11. Câu hỏi ôn tập

### Câu 1
Trong một bảng dự đoán giá nhà, cột giá thật đóng vai trò gì?

A. Nhãn cần dự đoán  
B. Đặc trưng đầu vào  
C. Mã định danh mẫu  
D. Tham số của mô hình  

**Đáp án:** A. **Giải thích:** Giá thật là target; đặc trưng là thông tin đầu vào, còn mã định danh và tham số có vai trò khác.

### Câu 2
Với dự đoán 7 và nhãn thật 5, L1 loss bằng bao nhiêu?

A. 2  
B. 4  
C. 12  
D. 25  

**Đáp án:** A. **Giải thích:** L1 là trị tuyệt đối của hiệu, $|7-5|=2$; 4 là bình phương sai số.

### Câu 3
Điều nào mô tả đúng L2 loss?

A. Lấy căn bậc hai của hiệu  
B. Bình phương hiệu giữa dự đoán và nhãn  
C. Chỉ đếm số dự đoán đúng  
D. Lấy trị tuyệt đối của nhãn  

**Đáp án:** B. **Giải thích:** L2 dùng $(\hat{y}-y)^2$; các lựa chọn khác không phải công thức này.

### Câu 4
Vì sao giữ test set riêng khỏi quá trình lựa chọn mô hình?

A. Để tăng số đặc trưng của dữ liệu  
B. Để làm mô hình học nhanh hơn  
C. Để có đánh giá cuối ít bị ảnh hưởng bởi quyết định phát triển  
D. Để loại bỏ nhu cầu dùng nhãn  

**Đáp án:** C. **Giải thích:** Dùng test trong lựa chọn khiến đánh giá cuối chịu ảnh hưởng của các quyết định đã dựa vào nó.

### Câu 5
Nhận định: L2 loss thường làm sai số lớn đóng góp nhiều hơn L1 loss. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Bình phương làm độ lớn sai số tăng nhanh hơn trị tuyệt đối khi sai số lớn.

### Câu 6
Một mẫu trong dữ liệu có nhãn thường gồm những thành phần nào? (chọn nhiều)

A. Các đặc trưng đầu vào  
B. Nhãn tương ứng  
C. Một hàm mất mát bắt buộc lưu trong từng hàng  
D. Một dự đoán của mô hình bắt buộc có sẵn  

**Đáp án:** A, B. **Giải thích:** Dữ liệu có nhãn gồm đặc trưng và nhãn tương ứng; dự đoán và mất mát phát sinh khi đánh giá mô hình.

### Câu 7
Giải thích ngắn gọn vì sao cần chia dữ liệu thành training, validation và test set.

**Đáp án:** Training set giúp mô hình học tham số, validation set hỗ trợ lựa chọn trong quá trình phát triển, còn test set đánh giá cuối trên dữ liệu được giữ riêng.

## 12. Tóm tắt kiến thức
- Mỗi mẫu có đặc trưng đầu vào và nhãn tương ứng; $X$ chứa đặc trưng, $y$ chứa nhãn.
- Huấn luyện gồm dự đoán, đo mất mát và cập nhật mô hình.
- L1 dùng trị tuyệt đối; L2 bình phương sai số và nhạy hơn với lỗi lớn.
- Training dùng để học, validation để hỗ trợ lựa chọn, test cho đánh giá cuối.
- Tách biệt dữ liệu đánh giá giúp hạn chế ước lượng hiệu quả quá lạc quan.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Khái niệm: hàm mất mát, sai số tuyệt đối, sai số bình phương, chia tập dữ liệu.

## 14. Bài học tiếp theo
Đọc [Phân loại và các chỉ số đánh giá](./02-phan-loai-va-cac-chi-so-danh-gia.md) để tìm hiểu cách đánh giá mô hình khi nhãn là các lớp.
