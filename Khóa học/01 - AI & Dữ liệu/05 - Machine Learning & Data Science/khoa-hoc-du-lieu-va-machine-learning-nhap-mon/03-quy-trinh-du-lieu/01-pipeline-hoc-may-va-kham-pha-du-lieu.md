---
id: "ds-ml--08"
title: "Pipeline học máy và khám phá dữ liệu"
description: "Bạn sẽ mô tả pipeline học máy và dùng thống kê, kiểu dữ liệu cùng phân bố danh mục để khám phá dữ liệu trước khi tiền xử lý."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "pipeline", "kham-pha-du-lieu"]
objectives:
  - "Giải thích được các bước trong pipeline học máy và vai trò của từng bước."
  - "Liệt kê được những kiểm tra khám phá dữ liệu cơ bản trước khi xây dựng mô hình."
  - "Phân biệt được kiểu dữ liệu với ý nghĩa của biến và mục tiêu."
  - "Vận dụng thống kê mô tả để đề xuất bước chuẩn bị dữ liệu tiếp theo."
prerequisites:
  - "Ôn tập: Học có giám sát và đánh giá"
assessment: true
---

# Pipeline học máy và khám phá dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Một mô hình hữu ích bắt đầu từ việc hiểu dữ liệu và đi qua quy trình có thể kiểm tra, đánh giá, triển khai. Bài này giúp bạn đặt bước khám phá dữ liệu đúng vị trí trước khi xử lý và trực quan hóa sâu hơn.

## 1. Tổng quan
Khi làm học máy, ta không bắt đầu bằng việc chọn thuật toán ngay lập tức. Trước hết cần thu thập dữ liệu, kiểm tra dữ liệu trông ra sao và hiểu các đặc trưng cũng như mục tiêu. Các bước này thuộc một **machine learning pipeline** (quy trình học máy), gồm cả khâu xây dựng, đánh giá và triển khai mô hình. Bài này mở đầu Module 3, tập trung vào cách nhìn dữ liệu để chuẩn bị cho tiền xử lý và trực quan hóa ở các bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích được các bước trong pipeline học máy và vai trò của từng bước.
- [ ] Liệt kê được những kiểm tra khám phá dữ liệu cơ bản trước khi xây dựng mô hình.
- [ ] Phân biệt được kiểu dữ liệu với ý nghĩa của biến và mục tiêu.
- [ ] Vận dụng thống kê mô tả để đề xuất bước chuẩn bị dữ liệu tiếp theo.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ôn tập: Học có giám sát và đánh giá](../02-hoc-co-giam-sat/04-on-tap-hoc-co-giam-sat-va-danh-gia.md). Hai khái niệm cần nhớ là **feature** (đặc trưng) dùng làm đầu vào và **target** (mục tiêu/nhãn) mà mô hình cần dự đoán. Trong học có giám sát, dữ liệu thường gồm các cặp đầu vào và mục tiêu.

## 4. Thử đoán trước
1. Vì sao cần xem kiểu dữ liệu của từng cột trước khi đưa dữ liệu vào mô hình?
2. Nếu một cột chứa mã nhóm dạng số nguyên, cột đó có nhất thiết là đại lượng số để tính trung bình không?
3. Sau khi xây dựng mô hình, vì sao chưa thể xem công việc đã hoàn tất?

## 5. Kiến thức cốt lõi

### 5.1. Bảy bước của pipeline
Một pipeline phổ biến có bảy bước. Trong thực tế, công việc có thể quay lại bước trước khi phát hiện vấn đề; đây không phải dây chuyền cứng nhắc.

```mermaid
flowchart LR
A["Thu thập dữ liệu"] --> B["Thống kê và hiểu dữ liệu"]
B --> C["Tiền xử lý dữ liệu"]
C --> D["Trực quan hóa dữ liệu"]
D --> E["Xây dựng và huấn luyện mô hình"]
E --> F["Đánh giá mô hình"]
F --> G["Triển khai mô hình"]
```

Thu thập dữ liệu xác định dữ liệu đến từ đâu và có phù hợp với câu hỏi hay không. Thống kê giúp mô tả cấu trúc và phân bố. Tiền xử lý sửa hoặc biến đổi dữ liệu để dùng được. Trực quan hóa hỗ trợ phát hiện mẫu và vấn đề. Sau đó ta xây dựng, huấn luyện, đánh giá rồi triển khai mô hình để sử dụng trong bối cảnh thực tế.

### 5.2. Khám phá cấu trúc dữ liệu
**Exploratory data analysis (EDA)** (phân tích khám phá dữ liệu) là việc khảo sát dữ liệu bằng tóm tắt và biểu đồ trước khi đưa ra quyết định mô hình hóa. Một câu hỏi đầu tiên là dữ liệu trông như thế nào: có những cột nào, mỗi hàng đại diện cho gì, có bao nhiêu quan sát, cột nào là đặc trưng và cột nào là mục tiêu.

Tiếp theo, kiểm tra **data type** (kiểu dữ liệu) của từng đặc trưng. Một bảng có thể chứa số thực, số nguyên, chuỗi hoặc giá trị ngày giờ. Kiểu lưu trữ cho biết máy tính đang biểu diễn dữ liệu ra sao, nhưng chưa đủ để kết luận ý nghĩa của biến. Cần xem cả mô tả nghiệp vụ.

### 5.3. Thống kê mô tả và phân bố danh mục
**Descriptive statistics** (thống kê mô tả) tóm lược dữ liệu bằng các đại lượng như số lượng quan sát, trung bình, độ lệch chuẩn, giá trị nhỏ nhất, trung vị và giá trị lớn nhất. Những con số này giúp phát hiện thang đo bất thường, khoảng giá trị đáng ngờ hoặc phân bố lệch. Chúng không tự giải thích nguyên nhân.

Với biến phân loại, hãy xem **category distribution** (phân bố danh mục): mỗi nhóm xuất hiện bao nhiêu lần hoặc chiếm tỷ lệ bao nhiêu. Nếu một nhóm áp đảo, điều đó có thể ảnh hưởng cách chia dữ liệu và đánh giá mô hình. Các kỹ thuật xử lý mất cân bằng sẽ được học trong bài kế tiếp.

### 5.4. Đọc ví dụ bộ dữ liệu tiểu đường
Trong ví dụ bộ dữ liệu tiểu đường, phần khám phá nhắc kiểm tra từng kiểu dữ liệu, xem tóm tắt thống kê và phân bố danh mục. Tài liệu khóa học ghi rằng tất cả đặc trưng và mục tiêu đều là dữ liệu số; có hai đặc trưng kiểu số thực, còn lại là số nguyên. Đây là mô tả của bộ dữ liệu minh họa, không phải quy tắc cho mọi bộ dữ liệu.

| Câu hỏi | Kiểm tra phù hợp | Điều cần lưu ý |
|---|---|---|
| Dữ liệu có những cột nào? | Xem tên cột, số hàng, vài dòng mẫu | Kiểm tra hàng có đúng đơn vị quan sát |
| Cột được lưu kiểu gì? | Xem kiểu số thực, số nguyên, chuỗi | Mã số có thể đại diện cho nhóm |
| Giá trị số phân bố ra sao? | Xem tóm tắt thống kê | Trung bình có thể bị kéo bởi ngoại lai |
| Nhóm xuất hiện thế nào? | Đếm hoặc tính tỷ lệ từng danh mục | Nhóm hiếm có thể khó học và đánh giá |

## 6. Giải thích chi tiết
Pipeline kết nối các quyết định. Nếu thu thập dữ liệu không đúng đối tượng, mô hình tốt đến đâu cũng không trả lời đúng câu hỏi. Nếu bỏ qua khám phá, ta có thể nhầm cột mã danh mục là đại lượng liên tục hoặc không nhận ra mục tiêu bị lưu sai kiểu. Nếu tiền xử lý trước khi chia tập một cách cẩn thận, thông tin từ tập đánh giá có thể lọt vào quá trình huấn luyện. Bài trước đã đề cập chia dữ liệu và đánh giá; ở đây ta nhấn mạnh việc hiểu cấu trúc dữ liệu trước các thao tác đó.

Thống kê mô tả là bước định hướng, không phải bằng chứng nhân quả. Trung bình của một cột không cho biết các giá trị phân bố đều quanh trung bình; hãy xem trung vị, khoảng giá trị và biểu đồ. Tương tự, tỷ lệ danh mục mất cân bằng là tín hiệu để điều tra, không tự động có nghĩa phải xóa hay nhân bản mẫu.

> [!TIP] Kiểm tra có hệ thống
> Với mỗi cột, ghi lại tên, ý nghĩa, kiểu lưu trữ, số giá trị thiếu, khoảng giá trị hoặc các nhóm có thể có. Cách này nối câu hỏi nghiệp vụ với những gì dữ liệu thực sự chứa.

> [!WARNING] Kiểu số chưa đủ
> Một cột 1, 2, 3 có thể là mức độ, mã nhóm hoặc số đo. Chỉ nhìn kiểu số nguyên rồi tính trung bình có thể tạo ra kết luận vô nghĩa nếu các con số chỉ là nhãn nhóm.

> [!NOTE] Pipeline có vòng lặp
> Kết quả đánh giá kém có thể khiến ta quay lại xem dữ liệu, bổ sung thu thập, đổi cách tiền xử lý hoặc định nghĩa lại mục tiêu. Triển khai cũng cần theo dõi để biết dữ liệu thực tế có thay đổi hay không.

## 7. Ví dụ minh họa
Giả sử một phòng khám muốn dự đoán nguy cơ tiểu đường từ bảng bệnh nhân. Ta thực hiện khám phá ban đầu như sau:

1. Xác định một hàng là một hồ sơ bệnh nhân, các cột đo lường là đặc trưng và cột nguy cơ là mục tiêu. Lý do: mô hình cần biết đơn vị quan sát và điều cần dự đoán.
2. Kiểm tra kiểu cột. Giả sử tuổi được lưu số nguyên, chỉ số đo được lưu số thực, còn mục tiêu được mã hóa bằng 0 và 1. Lý do: kiểu lưu trữ cho biết phép toán khả dụng, nhưng phải kiểm tra ý nghĩa của mã mục tiêu.
3. Xem thống kê của tuổi và chỉ số đo: số lượng, nhỏ nhất, trung vị, trung bình và lớn nhất. Nếu một giá trị lớn khác thường xuất hiện, đánh dấu để kiểm tra nguồn ghi nhận, chưa vội xóa.
4. Đếm số hồ sơ ở từng giá trị mục tiêu. Nếu một lớp ít hơn đáng kể, ghi nhận nguy cơ phân bố lớp không cân bằng và chọn cách đánh giá phù hợp ở các bước sau.
5. Sau khi hiểu cấu trúc, chuyển sang tiền xử lý, trực quan hóa, huấn luyện và đánh giá. Mỗi bước cần giữ ranh giới dữ liệu huấn luyện và đánh giá đúng cách.

Ví dụ tính tay: một cột có các giá trị 2, 4, 6. Trung bình là $(2+4+6)/3=4$; trung vị cũng là $4$. Đây là tóm tắt nhỏ, không chứng minh rằng mọi giá trị tương lai sẽ gần 4.

## 8. Thực hành
Bạn có bảng đăng ký khóa học gồm ma_hoc_vien, so_gio_hoc, hinh_thuc, ket_qua. Hãy mô tả các bước khám phá trước khi huấn luyện mô hình dự đoán ket_qua.

- [ ] Nêu đơn vị của mỗi hàng, đặc trưng và mục tiêu.
- [ ] Ghi kiểu lưu trữ có thể có của từng cột và ý nghĩa cần xác minh.
- [ ] Chọn thống kê cần xem cho so_gio_hoc và cách xem phân bố của hinh_thuc và ket_qua.
- [ ] Nêu một điều cần kiểm tra trước khi tiền xử lý.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mỗi hàng nên đại diện cho một học viên hoặc một lượt đăng ký, cần xác nhận điều này từ cách tạo bảng. so_gio_hoc là đặc trưng số; xem số lượng, giá trị thiếu, nhỏ nhất, trung vị, trung bình và lớn nhất. hinh_thuc là đặc trưng phân loại dù có thể được mã hóa bằng số; đếm từng nhóm. ket_qua là mục tiêu; kiểm tra các lớp và tỷ lệ của chúng. Xác minh ma_hoc_vien chỉ là mã định danh để tránh dùng nó như đại lượng có ý nghĩa dự đoán.

</details>

## 9. Những lỗi thường gặp
- **Nhầm kiểu lưu trữ với ý nghĩa biến** — số nguyên có thể chỉ là mã danh mục; đọc định nghĩa cột trước khi tính toán.
- **Nhầm thống kê mô tả với kết luận nhân quả** — trung bình và tương quan mô tả dữ liệu, không chứng minh nguyên nhân.
- **Nhầm khám phá dữ liệu với tiền xử lý** — khám phá giúp hiểu và quyết định; biến đổi dữ liệu là một bước riêng cần kiểm soát.
- **Nhầm xây dựng mô hình với hoàn tất pipeline** — cần đánh giá, triển khai và theo dõi trong bối cảnh sử dụng.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả bảy bước pipeline bằng một câu ngắn cho mỗi bước.
2. Vì sao cần kiểm tra kiểu dữ liệu và ý nghĩa của cột cùng lúc?
3. Bạn sẽ dùng thống kê nào để hiểu một đặc trưng số? Vì sao?
4. Phân bố danh mục có thể gợi ý điều gì cho bước đánh giá mô hình?

## 11. Câu hỏi ôn tập

### Câu 1

Thứ tự nào mô tả hợp lý các giai đoạn chính của pipeline học máy?

A. Thu thập, khám phá/thống kê, tiền xử lý, trực quan hóa, xây dựng, đánh giá, triển khai  
B. Triển khai, đánh giá, thu thập, xây dựng, tiền xử lý, thống kê, trực quan hóa  
C. Trực quan hóa, triển khai, thu thập, đánh giá, tiền xử lý, xây dựng, thống kê  
D. Xây dựng, thu thập, triển khai, thống kê, đánh giá, tiền xử lý, trực quan hóa  

**Đáp án:** A. **Giải thích:** Pipeline thường bắt đầu từ dữ liệu và hiểu dữ liệu, rồi chuẩn bị, xây dựng, đánh giá và triển khai.

### Câu 2

Vì sao cần kiểm tra kiểu dữ liệu của từng cột khi khám phá bảng?

A. Để biết thuật toán nào chắc chắn đạt kết quả tốt nhất  
B. Để hiểu cách lưu trữ và phát hiện dữ liệu cần cách xử lý phù hợp  
C. Để thay thế việc xác định mục tiêu dự đoán  
D. Để kết luận nguyên nhân tạo ra các giá trị trong cột  

**Đáp án:** B. **Giải thích:** Kiểu dữ liệu hướng dẫn phép xử lý phù hợp, nhưng không tự chọn thuật toán hay chứng minh nguyên nhân.

### Câu 3

Một cột số nguyên chứa các mã 1, 2, 3 cho ba hình thức học. Nên làm gì trước khi tính trung bình?

A. Kết luận nhóm 3 nhiều hơn nhóm 1 theo hai đơn vị  
B. Chuẩn hóa cột vì mọi cột số đều cần chuẩn hóa  
C. Xác minh các mã biểu diễn đại lượng hay chỉ là nhãn nhóm  
D. Xóa cột vì số nguyên không thể dùng làm đặc trưng  

**Đáp án:** C. **Giải thích:** Ý nghĩa nghiệp vụ quyết định liệu phép tính trung bình có hợp lý; kiểu số không đủ để kết luận.

### Câu 4

Phân bố danh mục của mục tiêu thường được xem để làm gì? (chọn nhiều)

A. Biết số lượng hoặc tỷ lệ quan sát ở mỗi lớp  
B. Chứng minh đặc trưng gây ra mục tiêu  
C. Phát hiện lớp hiếm hoặc chênh lệch số mẫu giữa các lớp  
D. Tính chắc chắn độ chính xác tương lai mà không cần mô hình  

**Đáp án:** A, C. **Giải thích:** Đếm nhóm giúp nhận ra phân bố lớp; nó không chứng minh quan hệ nhân quả hay bảo đảm hiệu năng.

### Câu 5

Đúng hay sai: Xem thống kê mô tả là đủ để kết luận nguyên nhân của một hiện tượng trong dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thống kê mô tả tóm lược dữ liệu, không tự chứng minh quan hệ nhân quả.

### Câu 6

Vai trò phù hợp của bước đánh giá mô hình là gì?

A. Thay thế việc xác định mục tiêu và thu thập dữ liệu  
B. Đưa mô hình vào sử dụng mà không cần kiểm tra  
C. Chỉ chỉnh kiểu dữ liệu của các cột  
D. Ước lượng mức đáp ứng mục tiêu trên dữ liệu đánh giá phù hợp  

**Đáp án:** D. **Giải thích:** Đánh giá kiểm tra chất lượng dự đoán theo mục tiêu và cách chia dữ liệu đã chọn.

### Câu 7

Nêu hai điều cần kiểm tra khi bắt đầu khám phá một bộ dữ liệu trước khi xây dựng mô hình.

**Đáp án:** Trước hết, xác định mỗi hàng đại diện cho gì và cột nào là đặc trưng, cột nào là mục tiêu. Sau đó xem kiểu dữ liệu, thống kê mô tả cho biến số và phân bố danh mục để phát hiện vấn đề cần xử lý.

## 12. Tóm tắt kiến thức
- Pipeline gồm thu thập, thống kê/hiểu dữ liệu, tiền xử lý, trực quan hóa, xây dựng, đánh giá và triển khai.
- Khám phá dữ liệu bắt đầu bằng việc xác định hàng, cột, đặc trưng, mục tiêu và kiểu dữ liệu.
- Thống kê mô tả tóm lược biến số; phân bố danh mục cho thấy mức phổ biến của từng nhóm.
- Kiểu lưu trữ không thay thế việc hiểu ý nghĩa nghiệp vụ của cột.
- Kết quả khám phá định hướng tiền xử lý và đánh giá, nhưng không tự chứng minh nguyên nhân hay hiệu năng mô hình.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python
- Phân tích khám phá dữ liệu; thống kê mô tả; quy trình học máy

## 14. Bài học tiếp theo
Tiếp tục với [Tiền xử lý: thiếu, ngoại lai, mã hóa và cân bằng](./02-tien-xu-ly-thieu-ngoai-lai-ma-hoa-va-can-bang.md) để học cách xử lý các vấn đề vừa nhận diện trong dữ liệu.
