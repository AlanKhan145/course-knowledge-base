---
id: "nmkhdl--25"
title: "Ôn tập: Học máy"
description: "Hệ thống hóa khái niệm học máy và vận dụng chúng để nhận diện, thiết kế và đánh giá bài toán cơ bản."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "phan-loai", "hoi-quy", "tong-quat-hoa"]
objectives:
  - "Giải thích bài toán học máy bằng bộ ba T, P, E và ánh xạ đầu vào–đầu ra."
  - "So sánh học có giám sát, không giám sát và bán giám sát."
  - "Phân biệt phân loại nhiều lớp, đa nhãn và hồi quy qua ví dụ."
  - "Vận dụng nguyên tắc tổng quát hóa để nhận diện nguy cơ overfitting."
prerequisites:
  - "Phân loại, hồi quy, không giám sát và overfitting"
assessment: true
---

# Ôn tập: Học máy

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các khái niệm học máy thành một quy trình: xác định nhiệm vụ, dữ liệu kinh nghiệm, mô hình và cách đánh giá. Nắm được các phân biệt cốt lõi giúp chọn đúng cách học và tránh nhầm kết quả tốt trên dữ liệu cũ với khả năng dự đoán dữ liệu tương lai.

## 1. Tổng quan

Học máy là một lĩnh vực con của trí tuệ nhân tạo. Câu hỏi trung tâm là làm sao xây dựng hệ thống máy tính tự cải thiện nhờ kinh nghiệm, đồng thời hiểu những quy luật chi phối quá trình học. Có thể nhìn học máy như việc tối ưu một tiêu chí hiệu suất cho một nhiệm vụ cụ thể dựa trên dữ liệu và kinh nghiệm quá khứ.

Bộ ba $(T, P, E)$ giúp mô tả một bài toán: $T$ là nhiệm vụ, $P$ là tiêu chí đo hiệu năng, còn $E$ là kinh nghiệm mà hệ thống học từ đó. Chẳng hạn, lọc thư rác có nhiệm vụ nhận diện thư rác; hiệu năng có thể là số thư phân loại đúng; kinh nghiệm gồm thư mẫu được biểu diễn bằng thuộc tính như từ khóa và được gắn nhãn thư thường hoặc thư rác.

Mô hình học một ánh xạ $f: x \to y$. $x$ là quan sát hoặc dữ liệu đầu vào; $y$ là dự đoán, nhãn hay đầu ra. Khi gặp quan sát mới $z$, hệ thống dùng $y=f(z)$ để suy diễn. Nếu $y$ là số thực, bài toán thường là hồi quy; nếu $y$ thuộc các lớp rời rạc, đó là phân loại. Khi chưa có nhãn, bài toán có thể tìm cụm hoặc cấu trúc ẩn.

Bài ôn này giúp kiểm tra cách phân loại bài toán và hiểu vì sao chất lượng dữ liệu, lựa chọn mô hình, thuật toán và khả năng tổng quát hóa đều quan trọng. Các nội dung về cách chia tập và chỉ số đánh giá sẽ được học riêng trong module Đánh giá kết quả phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của $T$, $P$, $E$ trong một tình huống học máy.
- [ ] Phân biệt được học có giám sát, không giám sát và bán giám sát.
- [ ] Nhận diện đúng hồi quy, phân loại nhiều lớp và phân loại đa nhãn.
- [ ] Giải thích được tổng quát hóa, overfitting và nguyên tắc không có thuật toán tốt nhất cho mọi bài toán.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Học máy là gì và biểu diễn bài toán](./01-hoc-may-la-gi-va-bieu-dien-bai-toan.md) để ôn bộ ba nhiệm vụ, hiệu năng, kinh nghiệm; sau đó xem [Phân loại, hồi quy, không giám sát và overfitting](./02-phan-loai-hoi-quy-khong-giam-sat-va-overfitting.md) để củng cố các kiểu bài toán và khả năng tổng quát hóa. Bài này là phần tiếp nối trực tiếp của [Phân loại, hồi quy, không giám sát và overfitting](./02-phan-loai-hoi-quy-khong-giam-sat-va-overfitting.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nhiệm vụ T, tiêu chí P, kinh nghiệm E"] --> B["Dữ liệu và nhãn"]
B --> C["Chọn mô hình và thuật toán"]
C --> D["Học ánh xạ f"]
D --> E["Dự đoán dữ liệu mới"]
E --> F["Tổng quát hóa"]
F --> G["Kiểm soát overfitting"]
B --> H["Có nhãn: giám sát"]
B --> I["Chưa có nhãn: không giám sát"]
```

Trước hết cần xác định hệ thống phải làm gì và thế nào là làm tốt. Dữ liệu có nhãn thường dẫn đến học có giám sát; dữ liệu thiếu nhãn có thể được dùng để tìm cấu trúc. Mô hình là cách biểu diễn ánh xạ cần học, còn thuật toán là phương pháp tìm các tham số hoặc cấu trúc của mô hình. Mục đích cuối cùng không chỉ là ghi nhớ tập học mà còn dự đoán tốt trên các quan sát tương lai.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Machine learning** (học máy) | Nhánh của trí tuệ nhân tạo xây dựng hệ thống cải thiện hiệu suất nhờ kinh nghiệm và dữ liệu. | Hệ thống học nhận diện thư rác từ thư đã gắn nhãn. |
| **Task (T)** (nhiệm vụ) | Công việc cụ thể mà hệ thống cần thực hiện. | Phân loại email thành thư thường hoặc thư rác. |
| **Performance (P)** (tiêu chí hiệu năng) | Cách đo mức độ hoàn thành nhiệm vụ. | Số lượng email được phân loại chính xác. |
| **Experience (E)** (kinh nghiệm) | Dữ liệu hoặc ví dụ hệ thống dùng để học. | Email mẫu, từ khóa và nhãn tương ứng. |
| **Training data** (dữ liệu huấn luyện) | Các quan sát quá khứ được dùng trong quá trình học; trong học có giám sát thường đi cùng nhãn. | Ảnh cùng các nhãn mô tả. |
| **Feature** (thuộc tính) | Thông tin mô tả một quan sát đầu vào. | Từ khóa xuất hiện trong email. |
| **Label / response / output** (nhãn / phản hồi / đầu ra) | Kết quả gắn với đầu vào, dùng làm mục tiêu học hoặc dự đoán. | Nhãn “spam” cho một email. |
| **Model** (mô hình) | Biểu diễn đã học, thường ký hiệu $f$, dùng để ánh xạ đầu vào sang đầu ra. | Mô hình dự đoán nhãn email từ các từ khóa. |
| **Inference / prediction** (suy diễn / dự đoán) | Dùng mô hình đã học để tạo đầu ra cho quan sát mới. | Tính $y=f(z)$ cho email mới $z$. |
| **Supervised learning** (học có giám sát) | Học ánh xạ từ các ví dụ đầu vào có đầu ra tương ứng. | Học phân loại ảnh từ ảnh đã gắn nhãn. |
| **Unsupervised learning** (học không giám sát) | Tìm cụm hoặc cấu trúc ẩn trong dữ liệu đầu vào chưa có nhãn mục tiêu. | Gom khách hàng có hành vi tương tự. |
| **Semi-supervised learning** (học bán giám sát) | Kết hợp dữ liệu có nhãn và dữ liệu chưa có nhãn. | Một phần ảnh được gắn nhãn, phần còn lại chưa có nhãn. |
| **Regression** (hồi quy) | Dự đoán đầu ra số thực, thường là giá trị liên tục. | Ước lượng một giá trị chỉ số trong tương lai. |
| **Classification** (phân loại) | Dự đoán đầu ra thuộc một tập nhãn rời rạc. | Phân biệt thư thường và thư rác. |
| **Multi-class classification** (phân loại nhiều lớp) | Mỗi quan sát nhận đúng một nhãn trong tập gồm nhiều lớp. | Đánh giá rủi ro ở mức cao, bình thường hoặc thấp. |
| **Multi-label classification** (phân loại đa nhãn) | Một quan sát có thể nhận nhiều nhãn cùng lúc. | Ảnh có thể mang nhãn chim, tổ và cây. |
| **Clustering** (gom cụm) | Nhóm các quan sát tương tự nhau mà không cần nhãn lớp có sẵn. | Tìm nhóm khách hàng theo hành vi. |
| **Precision, recall, F1-score** (độ chính xác, độ bao phủ, điểm F1) | Các chỉ số thường dùng để đánh giá nhãn dự đoán, nhất là khi cần cân nhắc dự đoán đúng và mức độ tìm đủ trường hợp. | Đánh giá chất lượng nhãn ảnh; cách tính sẽ học ở module đánh giá. |
| **Generalization** (tổng quát hóa) | Khả năng hoạt động tốt trên dữ liệu tương lai chưa dùng khi học. | Mô hình nhận diện đúng email mới. |
| **Overfitting** (quá khớp) | Mô hình khớp rất tốt với dữ liệu huấn luyện nhưng có thể kém trên dữ liệu tương lai. | Mô hình ghi nhớ ví dụ cũ và sai với mẫu mới. |
| **Learning algorithm** (thuật toán học) | Quy trình tìm mô hình từ dữ liệu theo một cách biểu diễn đã chọn. | SGD điều chỉnh mô hình qua các bước học. |
| **Ridge regression** (hồi quy Ridge) | Phương pháp hồi quy có thêm điều chuẩn để hạn chế độ lớn hệ số. | Một lựa chọn thuật toán/mô hình cho nhiệm vụ hồi quy. |
| **Backpropagation** (lan truyền ngược) | Phương pháp tính tín hiệu điều chỉnh trong quá trình huấn luyện mạng nơ-ron. | Cập nhật trọng số mạng dựa trên sai số. |
| **Stochastic Gradient Descent, SGD** (hạ gradient ngẫu nhiên) | Thuật toán tối ưu cập nhật tham số dựa trên các mẫu hoặc nhóm mẫu nhỏ. | Tìm tham số mô hình bằng các bước cập nhật lặp. |
| **Decision tree** (cây quyết định) | Mô hình dự đoán bằng chuỗi phép kiểm tra và nhánh quyết định. | Chia email theo các thuộc tính từ khóa. |
| **Artificial neural network** (mạng nơ-ron nhân tạo) | Mô hình gồm các đơn vị tính toán kết nối, có thể biểu diễn quan hệ phức tạp. | Nhận diện nội dung ảnh. |
| **No-free-lunch theorem** (định lý không có bữa trưa miễn phí) | Không có thuật toán nào luôn tốt nhất trên mọi miền bài toán; hiệu quả phụ thuộc bài toán và dữ liệu. | Thuật toán hợp với ảnh chưa chắc hợp với dự đoán chuỗi giá trị. |

Thiết kế hệ thống học bắt đầu từ việc chọn ví dụ đại diện cho dữ liệu sẽ gặp về sau. Cần cân nhắc có thể thu thập nhãn hay không, dữ liệu có nhiễu hoặc thiếu thuộc tính không, và mô hình nào đủ khả năng biểu diễn hàm mục tiêu. Các lựa chọn có thể gồm hàm đa thức, tập luật, cây quyết định hoặc mạng nơ-ron; sau đó mới chọn thuật toán phù hợp.

Không có một thuật toán luôn thắng. Hiệu quả phụ thuộc vào lĩnh vực, cách biểu diễn dữ liệu, lượng và chất lượng ví dụ, cùng mục tiêu cụ thể. Quá trình học còn đặt ra câu hỏi về số ví dụ cần thiết, thứ tự sử dụng ví dụ, tác động của tri thức miền và điều kiện để thuật toán hội tụ. Mô hình quá đơn giản có thể không biểu diễn được quan hệ cần học; mô hình quá linh hoạt có thể overfit. Hạn chế không gian các hàm khả dĩ là một cách giảm nguy cơ đó.

## 6. Ví dụ minh họa

**Câu khó về T, P, E.** Với hệ thống lọc email, nhiệm vụ $T$ là quyết định thư nào là spam; tiêu chí $P$ là số thư phân loại chính xác; kinh nghiệm $E$ là tập email mẫu có thuộc tính và nhãn. Không nên xếp từ khóa vào $P$: từ khóa mô tả dữ liệu, còn tiêu chí đo kết quả. Cũng không nên gọi nhãn “spam” là toàn bộ kinh nghiệm, vì kinh nghiệm gồm các ví dụ cùng thông tin tương ứng.

**Câu khó về nhiều lớp và đa nhãn.** Nếu mỗi ảnh chỉ được gán một trong các lớp “chim”, “thú” hoặc “xe”, đó là phân loại nhiều lớp. Nếu một ảnh đồng thời được gán “chim”, “tổ” và “cây”, đó là đa nhãn. Điểm phân biệt là số nhãn có thể gắn cho một quan sát, không phải số lượng lớp trong toàn bộ bài toán.

**Câu khó về overfitting.** Giả sử mô hình $h$ đạt kết quả rất tốt trên tập huấn luyện, nhưng mô hình $g$ dù kém hơn trên tập đó lại dự đoán tốt hơn trên dữ liệu tương lai. Đây là dấu hiệu $h$ overfit theo định nghĩa so sánh: tồn tại mô hình khác kém hơn trên tập huấn luyện nhưng tốt hơn trên dữ liệu tương lai. Kết quả huấn luyện riêng lẻ chưa đủ chứng minh tổng quát hóa.

## 7. Những lỗi thường gặp

- **Hồi quy và phân loại:** hồi quy cho đầu ra số thực; phân loại chọn nhãn rời rạc. Một con số dùng làm mã lớp vẫn có thể là phân loại nếu các giá trị chỉ là nhãn, không mang ý nghĩa liên tục.
- **Nhiều lớp và đa nhãn:** nhiều lớp vẫn chỉ một nhãn cho mỗi quan sát; đa nhãn cho phép nhiều nhãn cùng lúc.
- **Không giám sát và bán giám sát:** không giám sát tìm cấu trúc từ dữ liệu chưa gắn nhãn; bán giám sát dùng cả phần có nhãn lẫn phần chưa nhãn.
- **Mô hình và thuật toán:** mô hình là dạng biểu diễn được học; thuật toán là cách tìm hoặc điều chỉnh mô hình.
- **Hiệu năng trên tập học và tổng quát hóa:** điểm tốt trên dữ liệu đã học không đảm bảo dự đoán tốt cho tương lai.
- **Nhiễu và thiếu dữ liệu:** ví dụ sai nhãn, nhiễu hoặc thiếu thuộc tính có thể ảnh hưởng độ chính xác; cần nhận diện trước khi kết luận mô hình kém.
- **Thuật toán tốt nhất:** thuật toán phù hợp phụ thuộc bài toán và dữ liệu. Định lý không có bữa trưa miễn phí bác bỏ ý tưởng có một lựa chọn tối ưu cho mọi miền.

## 8. Câu hỏi ôn tập

### Câu 1

Trong bài toán lọc thư rác, thành phần nào dưới đây là nhiệm vụ $T$?

A. Tập email mẫu được gắn nhãn thư thường hoặc thư rác  
B. Phân loại email mới thành thư thường hoặc thư rác  
C. Số email được phân loại chính xác  
D. Các từ khóa xuất hiện trong từng email  

**Đáp án:** B. **Giải thích:** $T$ là công việc cần làm; A là kinh nghiệm $E$, C là tiêu chí $P$, D là thuộc tính đầu vào.

### Câu 2

Đầu ra của một mô hình là giá trị số thực cần ước lượng. Đây thường là dạng bài toán nào?

A. Gom cụm  
B. Phân loại nhiều lớp  
C. Hồi quy  
D. Phân loại đa nhãn  

**Đáp án:** C. **Giải thích:** Hồi quy dự đoán giá trị số thực; các phương án còn lại liên quan đến nhóm hoặc nhãn rời rạc.

### Câu 3

Đúng hay sai: Trong học có giám sát, các ví dụ huấn luyện thường có đầu ra hoặc nhãn tương ứng với đầu vào.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Học có giám sát học ánh xạ từ đầu vào đến đầu ra dựa trên các cặp ví dụ đã biết nhãn.

### Câu 4

Giả sử một nhóm phân tích có một phần ảnh đã gắn nhãn và một phần ảnh chưa gắn nhãn, và muốn dùng cả hai phần trong quá trình học. Cách học nào phù hợp nhất?

A. Học không giám sát  
B. Học hồi quy  
C. Học phân loại đa nhãn  
D. Học bán giám sát  

**Đáp án:** D. **Giải thích:** Học bán giám sát kết hợp dữ liệu có nhãn và chưa có nhãn; hồi quy và phân loại đa nhãn mô tả dạng đầu ra, không phải tình trạng nhãn của tập dữ liệu.

### Câu 5

Một hệ thống gán cho mỗi ảnh một tập nhãn như “chim”, “tổ”, “cây”. Đây là loại phân loại nào?

A. Phân loại đa nhãn  
B. Hồi quy  
C. Phân loại nhiều lớp với đúng một nhãn  
D. Gom cụm  

**Đáp án:** A. **Giải thích:** Một ảnh có thể nhận nhiều nhãn đồng thời, đúng với phân loại đa nhãn; phân loại nhiều lớp thông thường chỉ chọn một lớp cho mỗi quan sát.

### Câu 6

Trong học không giám sát, mục tiêu nào phù hợp? (chọn nhiều)

A. Ước lượng một giá trị số thực từ nhãn đã biết  
B. Tìm các nhóm quan sát có đặc điểm tương tự  
C. Phát hiện cấu trúc ẩn trong dữ liệu  
D. Bắt buộc mỗi quan sát phải có nhãn lớp do con người cung cấp  

**Đáp án:** B, C. **Giải thích:** Gom nhóm và tìm cấu trúc ẩn là mục tiêu thường gặp của học không giám sát; A là hồi quy có giám sát, D mô tả dữ liệu gắn nhãn.

### Câu 7

Đúng hay sai: Một mô hình có độ chính xác cao trên tập huấn luyện chắc chắn sẽ tổng quát hóa tốt trên dữ liệu tương lai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình có thể overfit và dự đoán kém trên dữ liệu tương lai dù khớp tốt tập huấn luyện.

### Câu 8

Giả sử mô hình $h$ khớp tập huấn luyện tốt hơn mô hình $g$, nhưng $g$ hoạt động tốt hơn trên dữ liệu tương lai. Nhận định nào hợp lý nhất?

A. $g$ chắc chắn là học không giám sát  
B. $h$ chắc chắn là hồi quy  
C. $h$ có thể bị overfitting  
D. Hai mô hình chắc chắn dùng cùng thuật toán  

**Đáp án:** C. **Giải thích:** Tình huống phù hợp với định nghĩa overfitting của $h$; các thông tin còn lại không cho biết loại học hoặc thuật toán.

### Câu 9

Điều gì mô tả đúng định lý không có bữa trưa miễn phí?

A. Mọi thuật toán đều hội tụ với mọi tập dữ liệu  
B. Không có thuật toán nào luôn tốt nhất trên mọi miền bài toán  
C. Mô hình càng phức tạp càng tổng quát hóa tốt  
D. Dữ liệu có nhãn không cần tiêu chí đánh giá  

**Đáp án:** B. **Giải thích:** Hiệu quả thuật toán phụ thuộc bài toán và cách biểu diễn; các khẳng định A, C, D không được định lý bảo đảm.

### Câu 10

Trong việc thiết kế hệ thống học, lựa chọn nào giúp dữ liệu huấn luyện hữu ích hơn cho dự đoán tương lai?

A. Chọn ví dụ đại diện cho các trường hợp hệ thống sẽ gặp  
B. Chỉ lấy ví dụ dễ phân loại và bỏ qua tình huống thực tế  
C. Chọn nhãn sau khi xem mô hình dự đoán để khớp kết quả  
D. Dùng mọi thuộc tính kể cả thuộc tính không có ở lúc dự đoán  

**Đáp án:** A. **Giải thích:** Ví dụ học cần tương thích với các mẫu tương lai; những lựa chọn khác gây lệch hoặc dùng thông tin không sẵn có.

### Câu 11

Nêu một khác biệt giữa mô hình và thuật toán học máy, rồi cho một ví dụ về mỗi loại.

**Đáp án:** Mô hình là dạng biểu diễn được học, chẳng hạn cây quyết định. Thuật toán là cách tìm hoặc cập nhật mô hình, chẳng hạn SGD.

### Câu 12

Kể tên hai vấn đề về dữ liệu huấn luyện có thể ảnh hưởng độ chính xác của mô hình.

**Đáp án:** Kích thước tập huấn luyện và chất lượng ví dụ đều có thể ảnh hưởng. Ví dụ chất lượng kém gồm dữ liệu nhiễu hoặc thiếu giá trị thuộc tính.

### Câu 13

Đúng hay sai: Học không giám sát chỉ có thể tạo ra các cụm dữ liệu, không thể phát hiện cấu trúc ẩn hoặc xu hướng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ngoài gom cụm, học không giám sát còn có thể hỗ trợ phát hiện cấu trúc ẩn, cộng đồng hoặc xu hướng trong dữ liệu.

### Câu 14

Nêu hai việc cần quyết định khi thiết kế một hệ thống học máy, ngoài việc xác định nhiệm vụ.

**Đáp án:** Có thể quyết định cách đo hiệu năng, cách chọn tập học, dạng mô hình hoặc thuật toán học. Các lựa chọn cần phù hợp dữ liệu và mục tiêu dự đoán.

## 9. Tóm tắt kiến thức

- Học máy dùng kinh nghiệm để cải thiện hiệu suất trên một nhiệm vụ; mô tả bằng bộ ba $T$, $P$, $E$.
- Mô hình học ánh xạ từ quan sát $x$ đến đầu ra $y$ và dùng để dự đoán cho quan sát mới.
- Học có giám sát dùng đầu ra tương ứng; không giám sát tìm cụm hoặc cấu trúc; bán giám sát phối hợp dữ liệu có và chưa có nhãn.
- Hồi quy dự đoán số thực; phân loại dự đoán nhãn rời rạc, có thể là nhiều lớp hoặc đa nhãn.
- Ví dụ huấn luyện cần đại diện cho dữ liệu tương lai; nhiễu, thiếu thuộc tính và kích thước tập học đều cần được cân nhắc.
- Tổng quát hóa là mục tiêu dự đoán tốt trên dữ liệu mới; overfitting là khớp tập học nhưng kém trên tương lai.
- Không có thuật toán tốt nhất cho mọi miền; lựa chọn mô hình và thuật toán phụ thuộc bài toán.

## 10. Bài học tiếp theo

Tiếp tục với [Dữ liệu lớn và tính khả mở](../07-du-lieu-lon/01-du-lieu-lon-va-tinh-kha-mo.md) để chuyển từ mô hình học trên dữ liệu sang câu hỏi xử lý dữ liệu ở quy mô lớn.
