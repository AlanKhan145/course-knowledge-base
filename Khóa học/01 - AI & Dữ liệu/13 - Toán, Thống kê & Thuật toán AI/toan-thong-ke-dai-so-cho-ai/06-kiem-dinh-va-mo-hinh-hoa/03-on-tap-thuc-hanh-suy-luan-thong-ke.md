---
id: "mathai--27"
title: "Ôn tập: Thực hành suy luận thống kê"
description: "Hệ thống hóa quy trình kiểm định và vận dụng kiểm định trung bình, tỷ lệ cùng so sánh hai nhóm."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["thống-kê", "kiểm-định", "suy-luận", "khoảng-tin-cậy"]
objectives:
  - "Giải thích vai trò của giả thuyết, mức ý nghĩa, giá trị p và sai số chuẩn."
  - "So sánh cách chọn kiểm định trung bình, tỷ lệ và hai nhóm."
  - "Vận dụng quy trình kiểm định để đưa ra kết luận đúng phạm vi."
  - "Nhận diện lỗi diễn giải thường gặp trong suy luận thống kê."
prerequisites:
  - "Kiểm định tỷ lệ và so sánh hai nhóm"
assessment: true
---

# Ôn tập: Thực hành suy luận thống kê

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối dữ liệu mẫu với kết luận về tổng thể qua ước lượng và kiểm định. Nắm quy trình giúp ta phân biệt bằng chứng thống kê với khẳng định nhân quả hay ý nghĩa thực tiễn.

## 1. Tổng quan

Module này chuyển từ mô tả dữ liệu sang suy luận về tổng thể. Ta đặt câu hỏi có thể kiểm tra, mô tả giả thuyết không và đối thuyết, chọn thống kê phù hợp, rồi đánh giá bằng phân phối tham chiếu. Hai bài trước tập trung vào kiểm định trung bình khi phương sai đã biết hoặc chưa biết, kiểm định tỷ lệ và so sánh hai nhóm.

Bài ôn tập giúp người học chọn đúng công cụ và diễn giải kết quả cẩn trọng. Một phép kiểm định không chứng minh giả thuyết không đúng hay sai tuyệt đối. Nó cho biết dữ liệu mẫu có đủ bằng chứng để bác bỏ giả thuyết không ở một mức ý nghĩa đã chọn hay không. Khoảng tin cậy bổ sung góc nhìn về độ lớn và độ bất định của tham số.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của giả thuyết không, đối thuyết, mức ý nghĩa và giá trị p.
- [ ] Phân biệt được kiểm định Z, kiểm định t, kiểm định tỷ lệ và kiểm định hai nhóm.
- [ ] Tính và diễn giải được thống kê kiểm định, sai số chuẩn hoặc khoảng tin cậy trong tình huống đơn giản.
- [ ] Phát hiện được kết luận vượt quá dữ liệu hoặc nhầm ý nghĩa thống kê với ý nghĩa thực tiễn.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Kiểm định trung bình với phương sai đã biết hoặc chưa biết](./01-kiem-dinh-trung-binh-voi-phuong-sai-da-biet-hoac.md) để phân biệt Z và t, cùng [Kiểm định tỷ lệ và so sánh hai nhóm](./02-kiem-dinh-ty-le-va-so-sanh-hai-nhom.md) để xác định tham số và thiết kế phù hợp. Bài [Ôn tập: Suy luận và kiểm định](../03-suy-luan-thong-ke/06-on-tap-suy-luan-va-kiem-dinh.md) nhắc lại quy trình kiểm định và khoảng tin cậy. Cần biết trung bình, tỷ lệ mẫu, độ lệch chuẩn, phân phối chuẩn và cách đọc biểu đồ.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Câu hỏi nghiên cứu"] --> B["Tham số và giả thuyết"]
B --> C["Chọn thống kê kiểm định"]
C --> D["Phân phối tham chiếu"]
D --> E["Giá trị p hoặc miền bác bỏ"]
E --> F["Kết luận theo dữ liệu"]
B --> G["Khoảng tin cậy"]
G --> F
```

Bắt đầu bằng cách nêu rõ đại lượng cần tìm: trung bình, tỷ lệ hay chênh lệch giữa hai nhóm. Giả thuyết không thường biểu diễn trạng thái chuẩn để đối chiếu; đối thuyết mô tả hướng khác biệt cần đánh giá. Sai số chuẩn cho biết thống kê mẫu dao động cỡ nào qua các mẫu tương tự. Cuối cùng, kết luận phải giữ nguyên phạm vi của thiết kế: khác biệt quan sát được không tự nó chứng minh nguyên nhân.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **population** (tổng thể) | Tập hợp đối tượng mà câu hỏi nghiên cứu muốn hiểu. | Toàn bộ khách hàng thuộc phạm vi khảo sát. |
| **sample** (mẫu) | Một phần được quan sát hoặc đo từ tổng thể. | Một nhóm khách hàng được chọn khảo sát. |
| **parameter** (tham số tổng thể) | Đại lượng số mô tả tổng thể, thường chưa biết. | Tỷ lệ thật của một đặc tính trong tổng thể. |
| **statistic** (thống kê mẫu) | Đại lượng tính từ mẫu để mô tả hoặc suy luận về tham số. | Tỷ lệ quan sát được trong mẫu. |
| **null hypothesis** (giả thuyết không) | Phát biểu chuẩn về tham số, thường có dấu bằng, được kiểm tra bằng dữ liệu. | Trung bình tổng thể bằng một giá trị chuẩn. |
| **alternative hypothesis** (đối thuyết) | Phát biểu cạnh tranh, thể hiện khác biệt hoặc hướng cần phát hiện. | Trung bình khác giá trị chuẩn. |
| **significance level** (mức ý nghĩa) | Ngưỡng xác suất sai lầm loại I được chấp nhận trước khi xem kết quả. | Chọn α = 0,05 trước kiểm định. |
| **p-value** (giá trị p) | Xác suất, giả sử giả thuyết không đúng, thu được kết quả ít nhất cực đoan như dữ liệu quan sát theo mô hình kiểm định. | Giá trị p nhỏ hơn α là bằng chứng chống lại giả thuyết không. |
| **standard error** (sai số chuẩn) | Độ lệch chuẩn của phân phối lấy mẫu của một thống kê. | Sai số chuẩn của trung bình mẫu phản ánh dao động giữa các mẫu. |
| **confidence interval** (khoảng tin cậy) | Khoảng được tạo bằng thủ tục có mức bao phủ dài hạn đã định đối với tham số. | Khoảng tin cậy 95% cho trung bình. |
| **Type I error** (sai lầm loại I) | Bác bỏ giả thuyết không trong khi nó đúng. | Kết luận có khác biệt dù thực tế không có. |
| **Type II error** (sai lầm loại II) | Không bác bỏ giả thuyết không trong khi đối thuyết đúng. | Bỏ lỡ khác biệt đang tồn tại. |
| **power** (lực kiểm định) | Xác suất bác bỏ giả thuyết không khi một đối thuyết cụ thể đúng. | Lực kiểm định cao hơn giúp dễ phát hiện hiệu ứng đã định. |
| **Z-test** (kiểm định Z) | Kiểm định dùng phân phối chuẩn chuẩn hóa; với trung bình, thường áp dụng khi độ lệch chuẩn tổng thể đã biết hoặc điều kiện xấp xỉ phù hợp. | Chuẩn hóa chênh lệch trung bình mẫu bằng sai số chuẩn. |
| **t-test** (kiểm định t) | Kiểm định trung bình dùng phân phối t khi độ lệch chuẩn tổng thể chưa biết và được ước lượng từ mẫu. | Dùng độ lệch chuẩn mẫu thay cho độ lệch chuẩn tổng thể. |
| **proportion** (tỷ lệ) | Phần tổng thể có đặc tính nhị phân đang xét. | Tỷ lệ hộ gia đình có máy giặt. |

## 6. Ví dụ minh họa

**Ví dụ minh họa: kiểm định trung bình khi độ lệch chuẩn tổng thể chưa biết.** Giả sử nhóm phân tích muốn biết trung bình một chỉ số có khác mức chuẩn μ₀ hay không. Họ đặt H₀: μ = μ₀ và H₁: μ ≠ μ₀. Vì độ lệch chuẩn tổng thể chưa biết, thống kê thường có dạng $t=(\bar{x}-\mu_0)/(s/\sqrt{n})$ và so với phân phối t có bậc tự do $n-1$. Không chọn Z chỉ vì mẫu có trung bình; cần xét thông tin về độ lệch chuẩn và điều kiện mô hình.

**Ví dụ minh họa: tỷ lệ trong một nhóm.** Giả sử một quy trình cần kiểm tra xem tỷ lệ sản phẩm đạt chuẩn có khác mức mục tiêu hay không. Thống kê mẫu là $\hat p=x/n$, trong đó $x$ là số sản phẩm đạt chuẩn và $n$ là cỡ mẫu. Nếu kiểm định H₀: $p=p_0$, sai số chuẩn dưới giả thuyết không thường dùng $\sqrt{p_0(1-p_0)/n}$ khi xấp xỉ chuẩn thích hợp. Không thay $p_0$ bằng tỷ lệ mẫu trong bước này, vì phân phối tham chiếu được dựng dưới H₀.

**Ví dụ minh họa: diễn giải giá trị p.** Nếu giá trị p nhỏ hơn mức ý nghĩa đã chọn, ta bác bỏ H₀ theo quy tắc kiểm định. Điều đó không có nghĩa xác suất H₀ đúng bằng giá trị p. Nếu giá trị p lớn hơn ngưỡng, ta không bác bỏ H₀; điều đó cũng chưa chứng minh hai nhóm bằng nhau. Muốn đánh giá mức chênh lệch đáng quan tâm, cần xem ước lượng hiệu ứng và khoảng tin cậy, không chỉ nhìn quyết định bác bỏ.

## 7. Những lỗi thường gặp

- **Không bác bỏ** không đồng nghĩa với **chấp nhận H₀ là đúng**. Dữ liệu có thể chưa đủ chính xác để phát hiện khác biệt.
- **Giá trị p** không phải xác suất giả thuyết không đúng. Nó được tính với điều kiện mô hình H₀.
- **Mức ý nghĩa** được chọn trước khi xem kết quả. Đổi ngưỡng sau khi quan sát dữ liệu làm thay đổi quy tắc quyết định.
- **Ý nghĩa thống kê** không đảm bảo khác biệt có ích trong thực tế. Hãy xét độ lớn hiệu ứng và bối cảnh.
- **Sai số chuẩn** không phải độ lệch chuẩn của từng quan sát. Nó mô tả độ biến thiên của thống kê qua các mẫu.
- **Kiểm định một phía** chỉ phù hợp khi hướng dự đoán được xác lập trước và có ý nghĩa chuyên môn. Không chọn hướng sau khi nhìn dữ liệu.
- **Hai mẫu độc lập** khác với **dữ liệu ghép cặp**. Trước khi so sánh hai nhóm, xác định cách thu thập và sự phụ thuộc giữa các quan sát.
- **Tương quan hoặc khác biệt nhóm** không tự chứng minh quan hệ nhân quả. Thiết kế nghiên cứu quyết định mức kết luận có thể đưa ra.

## 8. Câu hỏi ôn tập

### Câu 1

Một nhóm muốn kiểm tra trung bình tổng thể có khác một mức chuẩn hay không. Cặp giả thuyết nào phù hợp?

A. H₀: μ = μ₀; H₁: μ ≠ μ₀  
B. H₀: $\bar{x}=\mu_0$; H₁: $\bar{x}>\mu_0$  
C. H₀: μ ≠ μ₀; H₁: μ = μ₀  
D. H₀: n = μ₀; H₁: n ≠ μ₀  

**Đáp án:** A. **Giải thích:** Câu hỏi “có khác” dẫn đến đối thuyết hai phía về tham số μ. B dùng thống kê mẫu làm giả thuyết và một phía; C đảo vai trò; D so sánh sai đại lượng.

### Câu 2

Khi kiểm định trung bình, độ lệch chuẩn tổng thể chưa biết và được ước lượng bằng độ lệch chuẩn mẫu. Lựa chọn nào thường phù hợp?

A. Phân phối nhị thức  
B. Kiểm định t  
C. Kiểm định tỷ lệ  
D. Phân phối đều  

**Đáp án:** B. **Giải thích:** Kiểm định t tính đến việc ước lượng độ lệch chuẩn từ mẫu. Kiểm định tỷ lệ dành cho dữ liệu nhị phân; nhị thức và đều không phải lựa chọn thay thế trực tiếp cho kiểm định trung bình này.

### Câu 3

Đúng hay sai: Giá trị p là xác suất giả thuyết không đúng sau khi đã quan sát dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giá trị p là xác suất có kết quả ít nhất cực đoan như đã quan sát, giả sử H₀ và các điều kiện mô hình đúng; nó không phải xác suất H₀ đúng hoặc sai.

### Câu 4

Một kiểm định có mức ý nghĩa α = 0,05 và giá trị p = 0,03. Theo quy tắc thông thường, kết luận nào đúng?

A. Chấp nhận H₀ vì giá trị p gần 0  
B. Chứng minh đối thuyết đúng tuyệt đối  
C. Bác bỏ H₀ ở mức ý nghĩa đã chọn  
D. Xác suất H₀ đúng là 3%  

**Đáp án:** C. **Giải thích:** Vì 0,03 nhỏ hơn 0,05 nên bác bỏ H₀ theo quy tắc. Kết quả không chứng minh tuyệt đối H₁ và không biến giá trị p thành xác suất H₀.

### Câu 5

Đúng hay sai: Sai lầm loại I xảy ra khi bác bỏ một giả thuyết không thực ra đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là định nghĩa sai lầm loại I. Không bác bỏ H₀ khi đối thuyết đúng mới là sai lầm loại II.

### Câu 6

Giả sử một nhà phân tích muốn ước lượng tỷ lệ tổng thể có một đặc tính nhị phân. Thống kê mẫu nào phù hợp?

A. $s^2/n$  
B. $\hat p=x/n$  
C. $\bar{x}/s$  
D. $n/(x+1)$  

**Đáp án:** B. **Giải thích:** Tỷ lệ mẫu là số trường hợp có đặc tính chia cho tổng số quan sát. Các biểu thức khác không phải định nghĩa tỷ lệ mẫu.

### Câu 7

Chọn tất cả phát biểu đúng về khoảng tin cậy 95% (chọn nhiều).

A. Khoảng luôn chứa đúng 95% dữ liệu quan sát.  
B. Nếu lặp lại quy trình lấy mẫu và dựng khoảng nhiều lần, khoảng 95% các khoảng sẽ bao phủ tham số cố định khi giả định đúng.  
C. Khoảng hẹp hơn thường cho ước lượng chính xác hơn trong cùng bối cảnh và phương pháp.  
D. Một khoảng tin cậy 95% có nghĩa tham số có xác suất 95% nằm trong khoảng cụ thể đã tính theo cách diễn giải tần suất cổ điển.  

**Đáp án:** B, C. **Giải thích:** Mức 95% mô tả tỷ lệ bao phủ dài hạn của quy trình; độ rộng phản ánh độ chính xác tương đối. A nhầm tham số với dữ liệu. D không phải cách diễn giải tần suất cổ điển cho tham số cố định.

### Câu 8

Sai số chuẩn của trung bình mẫu mô tả điều gì?

A. Mức dao động của từng quan sát quanh trung bình tổng thể  
B. Độ lớn chắc chắn của sai lệch do nhập liệu  
C. Độ biến thiên của trung bình mẫu qua các mẫu tương tự  
D. Tỷ lệ quan sát thuộc nhóm thành công  

**Đáp án:** C. **Giải thích:** Sai số chuẩn là độ lệch chuẩn của phân phối lấy mẫu của thống kê. A gần với độ lệch chuẩn dữ liệu; B là lỗi dữ liệu; D là tỷ lệ.

### Câu 9

Giả sử một nhóm so sánh điểm trước và sau trên cùng những người tham gia. Cần lưu ý điều gì trước khi chọn kiểm định hai nhóm?

A. Hai phép đo có ghép cặp vì đến từ cùng người; cần xét chênh lệch từng cặp.  
B. Có thể mặc định mọi phép đo là độc lập vì được ghi ở hai thời điểm.  
C. Chỉ cần so sánh hai cỡ mẫu, không cần xét thiết kế.  
D. Luôn dùng kiểm định tỷ lệ vì có hai thời điểm.  

**Đáp án:** A. **Giải thích:** Hai phép đo trên cùng đối tượng có phụ thuộc. Cấu trúc ghép cặp cần được phản ánh; B và C bỏ qua thiết kế, còn D chọn sai loại đại lượng.

### Câu 10

Đúng hay sai: Một kết quả có ý nghĩa thống kê luôn có ý nghĩa thực tiễn lớn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ý nghĩa thống kê phản ánh bằng chứng theo mô hình và ngưỡng đã chọn. Độ lớn tác động có thể nhỏ; cần đánh giá thêm bối cảnh và khoảng tin cậy.

### Câu 11

Lực kiểm định là xác suất nào?

A. Bác bỏ H₀ khi H₀ đúng  
B. Không bác bỏ H₀ khi H₀ đúng  
C. Bác bỏ H₀ khi một đối thuyết cụ thể đúng  
D. Giá trị p lớn hơn mức ý nghĩa  

**Đáp án:** C. **Giải thích:** Lực kiểm định là xác suất phát hiện và bác bỏ H₀ dưới một đối thuyết cụ thể. A là sai lầm loại I; B là xác suất không bác bỏ khi H₀ đúng; D chỉ là một quan hệ giữa hai con số.

### Câu 12

Giả sử hai nhóm có tỷ lệ thành công cần được so sánh. Nêu hai điều cần xác định trước khi diễn giải kết quả kiểm định.

**Đáp án:** Xác định cách lấy mẫu và hai nhóm độc lập hay có ghép cặp; nêu rõ tỷ lệ hoặc chênh lệch tỷ lệ cần kiểm định cùng giả thuyết đối thuyết. Các điều kiện áp dụng xấp xỉ và cách diễn giải cần phù hợp với thiết kế.

### Câu 13

Đúng hay sai: Nếu giá trị p lớn hơn mức ý nghĩa, dữ liệu đã chứng minh hai nhóm bằng nhau.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kết quả chỉ cho biết chưa đủ bằng chứng để bác bỏ H₀ theo quy tắc đã chọn. Muốn đánh giá tương đương cần thiết kế và phương pháp phù hợp, không thể suy ra từ việc không bác bỏ.

### Câu 14

Nêu một khác biệt giữa sai lầm loại I và loại II, đồng thời cho biết vì sao kết luận kiểm định cần gắn với mức ý nghĩa.

**Đáp án:** Loại I là bác bỏ H₀ khi H₀ đúng; loại II là không bác bỏ H₀ khi đối thuyết đúng. Mức ý nghĩa đặt ngưỡng kiểm soát xác suất sai lầm loại I theo quy trình trước khi xem kết quả.

## 9. Tóm tắt kiến thức

- Bắt đầu suy luận bằng câu hỏi rõ ràng, xác định tổng thể, tham số và thiết kế mẫu.
- H₀ và H₁ phải nói về tham số tổng thể, không phải chỉ về thống kê mẫu.
- Chọn phương pháp theo đại lượng cần xét, thông tin phương sai và cấu trúc các nhóm.
- Giá trị p được diễn giải với điều kiện H₀; so sánh nó với mức ý nghĩa đã chọn.
- Khoảng tin cậy và ước lượng hiệu ứng giúp hiểu độ lớn, độ chính xác bên cạnh quyết định kiểm định.
- Không bác bỏ không chứng minh H₀ đúng; ý nghĩa thống kê không đồng nghĩa với ý nghĩa thực tiễn.
- Kết luận phải tôn trọng giả định, cách lấy mẫu và giới hạn nhân quả của thiết kế.

## 10. Bài học tiếp theo

Tiếp tục với [Phép toán ma trận và định thức qua các dạng bài tổng hợp](../07-giai-tich-va-ung-dung-ai/01-phep-toan-ma-tran-va-dinh-thuc-qua-cac-dang-bai.md) để chuyển sang đại số tuyến tính và các phép tính nền tảng cho khoa học dữ liệu.
