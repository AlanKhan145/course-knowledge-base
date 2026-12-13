---
id: "gda-process--08"
title: "Kích thước mẫu, tỷ lệ phản hồi và công thức biên độ sai số"
description: "Tính cỡ mẫu, số khảo sát cần gửi và biên độ sai số để lập kế hoạch khảo sát."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lay-mau", "bien-do-sai-so"]
objectives:
  - "Giải thích vai trò của mẫu, quần thể và kích thước mẫu."
  - "So sánh ảnh hưởng của mức tin cậy và biên độ sai số đến cỡ mẫu."
  - "Vận dụng công thức biên độ sai số."
  - "Tính số khảo sát cần gửi theo tỷ lệ phản hồi."
prerequisites:
  - "Dữ liệu mở để thử nghiệm và các định dạng CSV, JSON, SQLite, BigQuery"
assessment: true
---

# Kích thước mẫu, tỷ lệ phản hồi và công thức biên độ sai số

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn ước tính số người cần khảo sát và độ lệch có thể có giữa kết quả mẫu với quần thể. Các phép tính giúp lập kế hoạch và diễn giải kết quả có giới hạn rõ ràng.

## 1. Tổng quan

Khi quần thể lớn, khảo sát mọi thành viên có thể tốn thời gian và chi phí. Một mẫu phù hợp giúp ước lượng đặc điểm của quần thể với ít dữ liệu hơn. Kết quả mẫu vẫn có độ không chắc chắn và cần được xem xét cùng mức tin cậy, biên độ sai số, cách chọn mẫu và tỷ lệ phản hồi. Bài này tiếp nối kiến thức về lấy mẫu và kiểm định trong Module 1.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của mẫu, quần thể và kích thước mẫu.
- [ ] So sánh ảnh hưởng của mức tin cậy và biên độ sai số đến cỡ mẫu.
- [ ] Vận dụng công thức biên độ sai số.
- [ ] Tính số khảo sát cần gửi theo tỷ lệ phản hồi.

## 3. Kiến thức cần chuẩn bị

Xem lại [Dữ liệu mở để thử nghiệm và các định dạng CSV, JSON, SQLite, BigQuery](./07-du-lieu-mo-de-thu-nghiem-va-cac-dinh-dang.md). **Quần thể** là toàn bộ nhóm muốn tìm hiểu; **mẫu** là phần được chọn từ nhóm đó. Bài này dùng thêm mức tin cậy và biên độ sai số.

## 4. Thử đoán trước

1. Muốn sai số nhỏ hơn thì thường cần khảo sát nhiều hay ít người?
2. Cần 400 phản hồi đầy đủ, tỷ lệ phản hồi dự kiến 20%. Cần gửi bao nhiêu khảo sát?
3. Z ở mức tin cậy 99% lớn hơn hay nhỏ hơn Z ở mức 95%?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao dùng mẫu?

**Mẫu** (**sample**) cho phép thu thập và phân tích dữ liệu từ một phần quần thể thay vì khảo sát toàn bộ. Nhờ đó, doanh nghiệp tiết kiệm thời gian, chi phí và công sức. Mẫu được chọn phù hợp có thể cho kết quả g%E1%BA%A7n đúng với đặc điểm của toàn quần thể.

Mẫu lớn không mặc nhiên đại diện. Nếu chỉ khảo sát người dễ tiếp cận hoặc tự nguyện trả lời, nhóm được chọn có thể khác quần thể. Cả cách chọn lẫn số lượng mẫu đều quan trọng.

### 5.2. Kích thước mẫu và quần thể

**Kích thước mẫu** (**sample size**) là số đơn vị quan sát, thường ký hiệu *n*. Nếu hỏi 400 khách hàng thì *n* = 400. **Kích thước quần thể** (**population size**) là tổng số đơn vị thuộc nhóm mục tiêu, ký hiệu *N*. Mẫu là phần được chọn để đại diện cho nhóm đầy đủ.

Tính toán cỡ mẫu giúp tránh phải xử lý toàn bộ dữ liệu khi điều đó không cần thiết, đồng thời hỗ trợ lên kế hoạch nguồn lực.

### 5.3. Mức tin cậy

**Mức tin cậy** (**confidence level**) mô tả tính chất của phương pháp ước lượng khi lặp lại việc lấy mẫu. Các mức thường dùng là 90%, 95% và 99%. 99% có thể phù hợp khi cần độ chính xác cao; 90% hoặc 95% phổ biến ở nhiều ngành.

Không nên hiểu 95% là xác suất một mẫu cụ thể chắc chắn đúng. Mức tin cậy nói về tỷ lệ dài hạn của các khoảng ước lượng được tạo bởi phương pháp, theo các giả định thống kê.

### 5.4. Biên độ sai số và các yếu tố liên quan

**Biên độ sai số** (**margin of error**) là độ lệch tối đa ước tính giữa kết quả mẫu và giá trị quần thể trong khoảng ước lượng ở mức tin cậy đã chọn. Biên độ càng gần 0 thì ước lượng càng sát. Biên độ nhỏ hơn thường đòi hỏi mẫu lớn hơn; biên độ lớn hơn cần mẫu nhỏ hơn nhưng giảm độ chính xác.

| Thay đổi | Ảnh hưởng thường thấy |
|---|---|
| Tăng kích thước mẫu | Biên độ sai số giảm |
| Giảm biên độ mong muốn | Cỡ mẫu cần thiết tăng |
| Tăng mức tin cậy | Z tăng; cần mẫu lớn hơn để giữ cùng biên độ |
| Thay đổi kích thước quần thể | Ảnh hưởng hiệu chỉnh quần thể hữu hạn |

Cỡ mẫu cần cân nhắc mức tin cậy, kích thước quần thể và biên độ mong muốn. Công thức sai số cho tỷ lệ còn sử dụng kích thước mẫu *n* và tỷ lệ ước lượng *p*. Biên độ sai số giúp diễn giải độ không chắc chắn trong kiểm định giả thuyết, nhưng không tự nó quyết định kết quả kiểm định.

### 5.5. Công thức biên độ sai số

Với ước lượng tỷ lệ trong quần thể hữu hạn, công thức là:

`Biên độ sai số = Z × √[(p × (1 − p) / n) × ((N − n) / (N − 1))]`

- *Z* là hệ số theo mức tin cậy: khoảng 1,96 ở mức 95%, khoảng 2,576 ở mức 99%.
- *p* là tỷ lệ mẫu ước tính có đặc điểm đang xét, viết dạng thập phân; khi chưa biết, thường lấy 0,5.
- *n* là kích thước mẫu.
- *N* là kích thước quần thể.

Thừa số `((N − n) / (N − 1))` hiệu chỉnh cho quần thể hữu hạn. Kết quả là tỷ lệ; 0,048 tương ứng khoảng 4,8 điểm phần trăm.

### 5.6. Tỷ lệ phản hồi

**Tỷ lệ phản hồi ước tính** (**estimated response rate**) là phần trăm số người dự kiến hoàn thành khảo sát trong số người đã nhận khảo sát. Nó giúp quy đổi số phản hồi hoàn chỉnh cần có thành số khảo sát cần gửi:

`Số khảo sát cần gửi = Số phản hồi hoàn chỉnh cần có ÷ Tỷ lệ phản hồi dạng thập phân`

Cần 400 phiếu hoàn thành và dự kiến phản hồi 20% thì gửi khoảng 400 ÷ 0,2 = 2.000 khảo sát. Đây là ước tính, không phải bảo đảm.

### 5.7. Quy trình lập kế hoạch

```mermaid
flowchart TD
A["Xác định quần thể"] --> B["Chọn mức tin cậy"]
B --> C["Đặt biên độ sai số"]
C --> D["Ước tính tỷ lệ p"]
D --> E["Tính cỡ mẫu"]
E --> F["Điều chỉnh theo phản hồi"]
F --> G["Lập kế hoạch khảo sát"]
```

## 6. Giải thích chi tiết

Mẫu quá nhỏ có thể tạo ước lượng thiếu chính xác. Tăng cỡ mẫu thường làm giảm biến động do lấy mẫu. Tuy nhiên, mẫu lớn không sửa được sai lệch do khung mẫu thiếu nhóm, câu hỏi dẫn dắt, đo lường không chính xác hoặc người không trả lời khác biệt có hệ thống.

Mức tin cậy cao hơn cần Z lớn hơn. Nếu giữ cỡ mẫu và các yếu tố khác không đổi, biên độ sai số tăng; muốn giữ nguyên biên độ, thường phải tăng cỡ mẫu. Khi chưa có tỷ lệ *p*, dùng 0,5 là giả định thận trọng cho cỡ mẫu tỷ lệ vì *p(1 − p)* đạt cực đại tại đó.

> [!TIP] Mẹo
> Đổi tỷ lệ phần trăm sang số thập phân trước khi chia. 20% là 0,2, không phải 20.

> [!WARNING] Cảnh báo
> Biên độ sai số chỉ mô tả sai số lấy mẫu theo giả định công thức. Nó không bao gồm sai lệch do chọn người, không phản hồi, câu hỏi hoặc đo lường.

> [!NOTE] Diễn giải
> 95% không có nghĩa 95% người trả lời đúng. Đây là đặc tính dài hạn của phương pháp tạo khoảng ước lượng khi các giả định được đáp ứng.

Tỷ lệ phản hồi thực tế có thể thấp hơn dự kiến, vì vậy cần theo dõi số phản hồi. Quần thể *N* là nhóm đầy đủ mà mẫu muốn đại diện, không nhất thiết là số người được mời. Cần xác định rõ nhóm mục tiêu để không suy rộng kết quả quá mức.

## 7. Ví dụ minh họa

Giả sử nghiên cứu tỷ lệ khách hàng hài lòng trong quần thể 10.000 người, lấy mẫu 400 người, chưa biết tỷ lệ nên *p* = 0,5, và chọn mức tin cậy 95%, *Z* = 1,96.

1. Tính tỷ lệ trên cỡ mẫu: `p(1 − p) / n = 0,5 × 0,5 / 400 = 0,000625`.
2. Tính hiệu chỉnh quần thể: `(N − n) / (N − 1) = 9.600 / 9.999 ≈ 0,9601`.
3. Nhân hai phần: `0,000625 × 0,9601 ≈ 0,0006`.
4. Lấy căn: `√0,0006 ≈ 0,0245`.
5. Nhân Z: `1,96 × 0,0245 ≈ 0,048`, tức khoảng ±4,8 điểm phần trăm.

Diễn giải: theo các giả định, tỷ lệ ước lượng từ mẫu có biên độ sai số khoảng 4,8 điểm phần trăm ở mức tin cậy 95%. Khoảng ước lượng được tạo bằng cách lấy tỷ lệ mẫu cộng và trừ biên độ này. Kết quả không bảo đảm mẫu đại diện nếu cách chọn mẫu bị lệch.

Nếu cần 400 câu trả lời hoàn chỉnh và dự kiến 20% người nhận sẽ hoàn thành, gửi `400 ÷ 0,2 = 2.000` khảo sát. Theo dõi phản hồi thực tế để điều chỉnh kế hoạch.

## 8. Thực hành

Một quần thể có 5.000 thành viên. Cần ước lượng một tỷ lệ với mức tin cậy 95%, cỡ mẫu 300, *p* = 0,5. Tính biên độ sai số. Sau đó, nếu cần 300 phản hồi hoàn chỉnh và tỷ lệ phản hồi dự kiến 25%, tính số khảo sát cần gửi.

- [ ] Xác định *N*, *n*, *p*, *Z*.
- [ ] Tính `p(1 − p) / n`.
- [ ] Tính `(N − n) / (N − 1)`.
- [ ] Nhân, lấy căn rồi nhân Z.
- [ ] Chia số phản hồi cần có cho tỷ lệ dạng thập phân.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. `0,5 × 0,5 / 300 = 0,0008333`.
2. `4.700 / 4.999 ≈ 0,9402`.
3. Tích xấp xỉ `0,0007835`; căn bậc hai xấp xỉ `0,0280`.
4. `1,96 × 0,0280 ≈ 0,0549`, tức khoảng ±5,5 điểm phần trăm.
5. `300 ÷ 0,25 = 1.200` khảo sát.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kích thước mẫu với kích thước quần thể** — *n* là số quan sát mẫu; *N* là tổng số đơn vị mục tiêu.
- **Nhầm mức tin cậy với tỷ lệ phản hồi** — mức tin cậy mô tả phương pháp ước lượng; tỷ lệ phản hồi là phần người nhận dự kiến hoàn thành.
- **Nhầm biên độ sai số với sai lệch chọn mẫu** — biên độ mô tả biến động lấy mẫu; sai lệch chọn mẫu do cách tuyển khiến mẫu không đại diện.
- **Nhầm mẫu lớn với độ chính xác tuyệt đối** — cỡ mẫu lớn giảm sai số lấy mẫu nhưng không loại bỏ sai số đo hoặc sai lệch hệ thống.

## 10. Giải thích bằng lời của bạn

1. Vì sao doanh nghiệp phân tích mẫu thay vì toàn bộ quần thể?
2. Mức tin cậy,%20cỡ mẫu và biên độ sai số liên hệ ra sao?
3. Tỷ lệ phản hồi ước tính hỗ trợ kế hoạch khảo sát thế nào?
4. Vì sao mẫu lớn vẫn có thể không đại diện?

## 11. Câu hỏi ôn tập

### Câu 1

Mẫu được dùng chủ yếu để làm gì?

A. Thay đổi định nghĩa quần thể  
B. Ước lượng đặc điểm quần thể với ít dữ liệu hơn  
C. Loại bỏ mọi sai lệch  
D. Bảo đảm mọi người đều được hỏi  

**Đáp án:** B. **Giải thích:** Mẫu tiết kiệm nguồn lực và giúp ước lượng quần thể. A không phải mục đích; C sai vì mẫu không loại bỏ mọi sai lệch; D là điều tra toàn bộ.

### Câu 2

Trong công thức biên độ sai số, *n* là gì?

A. Hệ số tin cậy  
B. Tỷ lệ phản hồi  
C. Kích thước quần thể  
D. Kích thước mẫu  

**Đáp án:** D. **Giải thích:** *n* là số quan sát trong mẫu; *N* là kích thước quần thể, *Z* là hệ số tin cậy, *p* là tỷ lệ ước tính.

### Câu 3

Khi chưa biết tỷ lệ *p*, giá trị nào thường được dùng?

A. 0,5  
B. 0  
C. 1,96  
D. 2,576  

**Đáp án:** A. **Giải thích:** 0,5 làm *p(1 − p)* lớn nhất. 1,96 và 2,576 là Z thường dùng cho 95% và 99%; 0 không phải giả định thận trọng.

### Câu 4

Điều gì thường xảy ra khi muốn biên độ sai số nhỏ hơn?

A. Cần mẫu nhỏ hơn  
B. Cỡ mẫu không đổi  
C. Thường cần mẫu lớn hơn  
D. Tỷ lệ phản hồi tăng  

**Đáp án:** C. **Giải thích:** Ước lượng sát hơn thường đòi hỏi nhiều quan sát hơn. A đảo quan hệ; B bỏ qua quan hệ; D nhầm hai khái niệm.

### Câu 5

Chọn tất cả phát biểu đúng về tỷ lệ phản hồi ước tính. (chọn nhiều)

A. Là phần trăm người nhận dự kiến hoàn thành khảo sát  
B. Giúp ước tính số lời mời cần gửi  
C. Bảo đảm số phản hồi thực tế  
D. Dùng dạng thập phân trong phép chia  

**Đáp án:** A, B, D. **Giải thích:** Đây là tỷ lệ dự kiến để lập kế hoạch và phải đổi sang số thập phân. C sai vì ước tính không bảo đảm kết quả.

### Câu 6

Mức tin cậy 99% thường có Z lớn hơn mức 95%.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Z xấp xỉ 2,576 ở mức 99%, lớn hơn 1,96 ở mức 95%. Với cỡ mẫu không đổi, Z lớn hơn làm biên độ lớn hơn.

### Câu 7

Cần 600 phản hồi hoàn chỉnh, tỷ lệ dự kiến là 30%. Cần gửi khoảng bao nhiêu khảo sát?

**Đáp án:** `600 ÷ 0,3 = 2.000` khảo sát. Đây là ước tính, cần theo dõi tỷ lệ thực tế.

### Câu 8

Nêu hai lý do mẫu lớn vẫn có thể không phản ánh tốt quần th%E1%BB%83.

**Đáp án:** Người được chọn có thể tập trung ở nhóm dễ tiếp cận; hoặc một số nhóm có tỷ lệ không phản hồi cao. Cỡ mẫu lớn không tự khắc phục các sai lệch hệ thống.

## 12. Tóm tắt kiến thức

- Mẫu là một phần quần thể; *n* là cỡ mẫu, *N* là cỡ quần thể.
- Mẫu tiết kiệm nguồn lực nhưng tính đại diện còn phụ thuộc cách chọn.
- Mức tin cậy thường là 90%, 95% hoặc 99%; sai số nhỏ thường cần mẫu lớn.
- Công thức tỷ lệ dùng *Z*, *p*, *n*, *N*; khi chưa biết *p* thường lấy 0,5.
- Tỷ lệ phản hồi giúp tính số khảo sát cần gửi để đạt số hoàn thành dự kiến.
- Biên độ sai số không bao gồm mọi sai lệch đo lường, chọn mẫu và không phản hồi.

## 13. Tài liệu tham khảo

- Ghi chú học của Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Học [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./09-on-tap-module-1.md) để củng cố khái niệm về tính toàn vẹn dữ liệu, lấy mẫu và kiểm định.
