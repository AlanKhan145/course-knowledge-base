---
id: "mathai--23"
title: "Tương quan, nhân quả và dữ liệu thực tế"
description: "Diễn giải tương quan, nhận diện ảnh hưởng của ngoại lệ và quan hệ phi tuyến, đồng thời đánh giá thận trọng các tuyên bố nhân quả từ dữ liệu."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xac-suat", "thong-ke", "tuong-quan", "nhan-qua"]
objectives:
  - "Giải thích dấu và độ lớn của hệ số tương quan trong bối cảnh dữ liệu."
  - "So sánh ảnh hưởng của ngoại lệ và quan hệ phi tuyến lên cách đọc tương quan."
  - "Liệt kê các yếu tố gây nhiễu có thể tạo ra liên hệ quan sát được."
  - "Vận dụng quy trình kiểm tra dữ liệu trước khi đưa ra kết luận nhân quả."
prerequisites:
  - "Kỳ vọng, phương sai, phân phối thường gặp và quan hệ giữa các biến"
assessment: true
---

# Tương quan, nhân quả và dữ liệu thực tế

> [!SUMMARY] Tóm tắt nhanh
> Tương quan mô tả mức độ hai biến cùng thay đổi, nhưng tự nó không cho biết biến này gây ra biến kia. Bài học chỉ cách đọc hệ số tương quan, nhận ra ngoại lệ và dạng phi tuyến, rồi kiểm tra các giải thích thay thế trước khi diễn giải dữ liệu.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong dữ liệu thực tế, hai đại lượng có thể thay đổi cùng nhau mà không có quan hệ nguyên nhân trực tiếp. Chẳng hạn, số giờ dùng một dịch vụ và số lần mua hàng có thể cùng tăng, nhưng điều đó chưa chứng minh dùng dịch vụ nhiều làm khách mua nhiều hơn. Bài này nối các khái niệm về phân phối và quan hệ giữa biến với cách đọc dữ liệu quan sát. Mục tiêu là mô tả đúng điều dữ liệu cho thấy và tránh nói quá điều dữ liệu chưa chứng minh.

## 2. Mục tiêu học tập

- [ ] Giải thích dấu và độ lớn của hệ số tương quan trong bối cảnh dữ liệu.
- [ ] So sánh ảnh hưởng của ngoại lệ và quan hệ phi tuyến lên cách đọc tương quan.
- [ ] Liệt kê các yếu tố gây nhiễu có thể tạo ra liên hệ quan sát được.
- [ ] Vận dụng quy trình kiểm tra dữ liệu trước khi đưa ra kết luận nhân quả.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Kỳ vọng, phương sai, phân phối thường gặp và quan hệ giữa các biến](./02-ky-vong-phuong-sai-phan-phoi-thuong-gap-va-quan-he.md). Cần nhớ rằng phương sai mô tả độ phân tán của một biến, còn hiệp phương sai cho biết hai biến có xu hướng cùng lệch khỏi trung bình hay lệch ngược chiều. Hệ số tương quan chuẩn hóa hiệp phương sai, nên không phụ thuộc đơn vị đo.

## 4. Thử đoán trước

1. Nếu tương quan giữa hai biến gần 0, liệu chắc chắn chúng không liên hệ với nhau?
2. Nếu hai biến có tương quan dương mạnh, liệu có thể kết luận biến thứ nhất gây ra biến thứ hai?
3. Một điểm dữ liệu nằm xa phần còn lại có thể làm thay đổi hệ số tương quan như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Hệ số tương quan nói gì?

**Correlation** (tương quan) mô tả chiều và mức độ liên hệ tuyến tính giữa hai biến. Hệ số tương quan Pearson thường ký hiệu $r$, nằm trong đoạn $[-1,1]$. Khi $r>0$, các giá trị lớn của biến này thường đi cùng giá trị lớn của biến kia. Khi $r<0$, giá trị lớn của biến này thường đi cùng giá trị nhỏ của biến kia. $r$ gần 0 cho thấy ít liên hệ tuyến tính, chứ không khẳng định không có mọi dạng liên hệ.

Độ lớn $|r|$ càng gần 1 thì các điểm càng bám sát một đường thẳng, trong phạm vi dữ liệu quan sát. Không có ngưỡng phổ quát để gọi tương quan là “mạnh”: bối cảnh, chất lượng đo và mục đích phân tích đều quan trọng. Tương quan không có đơn vị đo; đổi cm sang m không làm thay đổi $r$.

### 5.2. Tương quan không đồng nghĩa với nhân quả

**Causation** (quan hệ nhân quả) là khi thay đổi một yếu tố tạo ra thay đổi ở yếu tố khác, trong một điều kiện xác định. Dữ liệu quan sát thường chỉ cho thấy hai biến xuất hiện cùng nhau. Có thể tồn tại nguyên nhân chung, chiều tác động ngược, hoặc một cơ chế chọn mẫu làm liên hệ xuất hiện.

**Confounding variable** (biến gây nhiễu) là yếu tố liên quan đến cả biến được xem là nguyên nhân và kết quả, khiến liên hệ quan sát bị trộn lẫn. Ví dụ, mùa trong năm có thể đồng thời ảnh hưởng đến nhu cầu một dịch vụ và lượng quảng bá. Nếu bỏ qua mùa, ta có thể gán nhầm phần thay đổi do mùa cho quảng bá.

### 5.3. Ngoại lệ và quan hệ phi tuyến

**Outlier** (ngoại lệ) là quan sát cách xa phần lớn dữ liệu theo một cách đáng chú ý. Một ngoại lệ có thể kéo hệ số tương quan lên hoặc xuống mạnh, nhất là khi mẫu nhỏ. Cần kiểm tra lỗi nhập liệu, đơn vị đo và bối cảnh; không nên xóa điểm chỉ vì nó làm kết quả kém thuận mắt.

**Nonlinear relationship** (quan hệ phi tuyến) là quan hệ mà thay đổi của biến này không tương ứng với một mức thay đổi cố định của biến kia. Ví dụ minh họa: hiệu quả luyện tập tăng nhanh ban đầu rồi gần như chững lại. Nếu chỉ tính Pearson $r$, quan hệ cong này có thể bị đánh giá thấp, thậm chí tạo $r$ gần 0 dù hai biến có liên hệ rõ. Luôn xem biểu đồ phân tán trước khi diễn giải một con số.

### 5.4. Mô tả, dự đoán và can thiệp

Tương quan hữu ích để tóm tắt dữ liệu và tạo giả thuyết. Nó cũng có thể giúp dự đoán nếu liên hệ ổn định trong dữ liệu tương lai tương tự. Nhưng dự đoán tốt không tự chứng minh cơ chế nhân quả. Muốn biết tác động của một can thiệp, cần thiết kế nghiên cứu hoặc lập luận nhận diện nhân quả phù hợp, cùng kiểm tra các giả định.

| Khái niệm | Câu hỏi trả lời | Điều chưa thể kết luận |
|---|---|---|
| Tương quan | Hai biến cùng thay đổi ra sao? | Biến nào gây ra biến nào |
| Dự đoán | Biết biến này, dự đoán biến kia tốt đến đâu? | Can thiệp vào biến này sẽ đổi kết quả bao nhiêu |
| Nhân quả | Thay đổi có chủ đích tạo ra kết quả gì? | Không thể kết luận nếu thiết kế và giả định không đủ |

## 6. Giải thích chi tiết

Để tính Pearson $r$, ta chuẩn hóa hiệp phương sai bằng độ lệch chuẩn của hai biến: $r = \frac{\operatorname{cov}(X,Y)}{s_Xs_Y}$. Công thức biến mức đồng biến thành thước đo không đơn vị. Nếu một biến hầu như không biến thiên, tương quan có thể không xác định hoặc không hữu ích; tương quan cũng không mô tả tốt mọi hình dạng quan hệ.

Hãy bắt đầu bằng biểu đồ phân tán: mỗi điểm biểu diễn một cặp quan sát. Xem hướng chung, độ cong, cụm điểm và các điểm xa. Sau đó mới xem $r$, phạm vi dữ liệu, kích thước mẫu và cách lấy mẫu. Một giá trị tương quan duy nhất che mất hình dạng và khác biệt giữa các nhóm.

> [!TIP] Đọc theo ngữ cảnh
> Diễn giải dấu của $r$ cùng đơn vị và phạm vi đo. “Tương quan dương” nghĩa là hai biến có xu hướng tăng cùng nhau trong dữ liệu đang xét, không có nghĩa một biến tốt lên hay gây ra biến kia.

Khi phát hiện ngoại lệ, kiểm tra nguồn gốc trước. Nếu đó là lỗi đo có bằng chứng, sửa theo quy trình dữ liệu. Nếu quan sát hợp lệ, có thể báo cáo kết quả có và không có điểm đó như một phân tích độ nhạy, đồng thời giải thích lý do. Không được âm thầm loại bỏ điểm để đạt kết quả mong muốn.

> [!WARNING] Tránh kết luận vội
> Một tương quan lớn vẫn có thể do biến gây nhiễu, chọn mẫu hoặc chiều tác động ngược. Một tương quan nhỏ cũng không loại trừ quan hệ phi tuyến, hiệu ứng khác nhau giữa nhóm hay sai số đo lớn.

Các yếu tố cần xem xét gồm: yếu tố chung ảnh hưởng đến cả hai biến; biến kết quả có thể ảnh hưởng ngược lại biến giải thích; nhóm nào được đưa vào mẫu; dữ liệu bị thiếu có hệ thống hay không; và các biến được đo vào thời điểm nào. **Reverse causality** (nhân quả ngược) xảy ra khi ta nghĩ $X$ tác động $Y$ nhưng thực tế $Y$ cũng có thể tác động $X$. Quan sát cùng thời điểm thường khó phân biệt hai chiều này.

Thí nghiệm ngẫu nhiên, khi khả thi và phù hợp đạo đức, giúp cân bằng các yếu tố gây nhiễu giữa nhóm can thiệp và nhóm đối chứng. Với dữ liệu quan sát, có thể điều chỉnh biến đã đo hoặc tận dụng thiết kế tự nhiên, nhưng kết luận vẫn phụ thuộc giả định và yếu tố gây nhiễu chưa đo. Kết luận nhân quả cần nêu rõ đối tượng, can thiệp, kết quả và điều kiện áp dụng.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích ghi nhận số ngày quảng bá và số đơn hàng theo từng tuần. Biểu đồ cho thấy tuần có nhiều ngày quảng bá thường có nhiều đơn hơn; Pearson $r$ dương.

1. **Mô tả:** Hai biến có liên hệ tuyến tính dương trong các tuần đã quan sát. Đây là kết luận mô tả, chưa phải nhân quả.
2. **Kiểm tra hình dạng:** Xem biểu đồ phân tán để tìm độ cong, cụm tuần đặc biệt và ngoại lệ. Nếu một tuần có chiến dịch rất khác thường, xem hệ số thay đổi thế nào khi phân tích độ nhạy.
3. **Tìm yếu tố gây nhiễu:** Dịp lễ có thể làm tăng cả số ngày quảng bá lẫn nhu cầu. Khi đó, tương quan có thể một phần phản ánh lịch mùa vụ.
4. **Xem chiều tác động:** Nhóm có thể quảng bá nhiều hơn khi dự đoán nhu cầu tăng. Số đơn dự kiến khi đó ảnh hưởng quyết định quảng bá, tạo khả năng nhân quả ngược.
5. **Kết luận phù hợp:** Dữ liệu cho thấy quảng bá và đơn hàng cùng tăng trong mẫu. Để ước lượng tác động của việc tăng quảng bá, cần thiết kế so sánh có kiểm soát hoặc chiến lược nhân quả với giả định được nêu rõ.

## 8. Thực hành

Một bảng dữ liệu ghi nhận thời lượng luyện tập và điểm đánh giá kỹ năng của một nhóm người học. Hệ số Pearson dương, nhưng biểu đồ phân tán có dạng cong và một quan sát nằm xa nhóm còn lại. Hãy viết một nhận xét ngắn phân biệt điều có thể mô tả với điều chưa thể khẳng định.

- [ ] Nêu chiều liên hệ mà hệ số Pearson mô tả.
- [ ] Giải thích vì sao dạng cong và ngoại lệ cần được kiểm tra.
- [ ] Nêu một yếu tố gây nhiễu hợp lý và một cách thu thập bằng chứng tốt hơn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể nói hai biến có tương quan tuyến tính dương trong dữ liệu, nhưng không nên kết luận luyện tập chắc chắn gây ra điểm cao hơn. Dạng cong có thể khiến Pearson không tóm tắt đầy đủ; ngoại lệ có thể chi phối hệ số nên cần kiểm tra tính hợp lệ và báo cáo độ nhạy. Nền tảng kỹ năng ban đầu có thể liên quan cả thời lượng luyện tập lẫn điểm. Có thể đo nền tảng trước khi luyện tập, hoặc thiết kế phân nhóm can thiệp phù hợp để đánh giá tác động.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tương quan với nhân quả** — tương quan mô tả đồng biến; nhân quả cần bằng chứng về tác động và xử lý giải thích thay thế.
- **Nhầm $r$ gần 0 với không có liên hệ** — có thể có quan hệ cong hoặc các xu hướng trái chiều giữa nhóm.
- **Nhầm ngoại lệ với dữ liệu sai** — điểm xa có thể hợp lệ; kiểm tra nguồn gốc trước khi quyết định xử lý.
- **Nhầm tương quan mạnh với kết luận phổ quát** — nó chỉ tóm tắt mẫu và phạm vi đo cụ thể, không tự đảm bảo áp dụng sang nhóm khác.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích hệ số tương quan bằng ngôn ngữ không dùng công thức.
2. Vì sao biểu đồ phân tán nên được xem cùng với hệ số tương quan?
3. Hãy nêu một tình huống có biến gây nhiễu và mô tả cách nó tạo liên hệ giả.
4. Nêu một câu kết luận thận trọng khi thấy hai biến tương quan dương.

## 11. Câu hỏi ôn tập

### Câu 1

Hệ số Pearson $r=-0.8$ cho biết điều gì trong dữ liệu được xét?

A. Hai biến có xu hướng biến thiên ngược chiều theo quan hệ tuyến tính khá rõ.  
B. Biến thứ nhất chắc chắn gây giảm biến thứ hai trong mọi nhóm.  
C. Hai biến không có liên hệ vì hệ số mang dấu âm.  
D. Cứ tăng một đơn vị biến thứ nhất thì biến kia giảm 0.8 đơn vị.  

**Đáp án:** A. **Giải thích:** Dấu âm chỉ chiều liên hệ tuyến tính và độ lớn cho thấy liên hệ khá rõ; hệ số không chứng minh nhân quả hay mức thay đổi theo đơn vị.

### Câu 2

Một tương quan gần 0 có thể xuất hiện dù hai biến có liên hệ, khi nào?

A. Khi cả hai biến có đơn vị đo khác nhau.  
B. Khi quan hệ giữa chúng chủ yếu có dạng cong.  
C. Khi mẫu được biểu diễn bằng biểu đồ phân tán.  
D. Khi một biến được đổi từ mét sang xentimét.  

**Đáp án:** B. **Giải thích:** Pearson đo liên hệ tuyến tính; dạng cong có thể không được tóm tắt bằng tương quan tuyến tính.

### Câu 3

Một điểm ngoại lệ xuất hiện trong biểu đồ phân tán. Bước xử lý đầu tiên phù hợp nhất là gì?

A. Xóa điểm đó để hệ số ổn định hơn.  
B. Thay điểm đó bằng giá trị trung bình.  
C. Kiểm tra lỗi đo và bối cảnh tạo ra quan sát.  
D. Kết luận hai biến không liên quan.  

**Đáp án:** C. **Giải thích:** Cần xác minh tính hợp lệ trước khi quyết định; xóa hoặc thay điểm không có căn cứ có thể làm sai lệch kết quả.

### Câu 4

Một nghiên cứu quan sát thấy tương quan giữa mức quảng bá và số đơn hàng. Yếu tố nào có thể gây nhiễu? (chọn nhiều)

A. Mùa lễ làm nhu cầu và hoạt động quảng bá cùng tăng.  
B. Cách đổi đơn vị tiền tệ nhưng giữ nguyên mọi thứ khác.  
C. Dự báo đơn hàng cao khiến nhóm quyết định quảng bá nhiều hơn.  
D. Việc vẽ biểu đồ phân tán sau khi thu thập dữ liệu.  

**Đáp án:** A, C. **Giải thích:** Mùa lễ có thể ảnh hưởng cả hai biến; dự báo nhu cầu cũng có thể tác động quyết định quảng bá, tạo chiều tác động ngược. Đổi đơn vị và vẽ biểu đồ không tự tạo yếu tố gây nhiễu.

### Câu 5

Đúng hay sai: Nếu hai biến có tương quan dương mạnh, dữ liệu đó tự chứng minh biến thứ nhất gây ra biến thứ hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan không loại trừ biến gây nhiễu, chọn mẫu hoặc chiều tác động ngược.

### Câu 6

Trong phân tích nhân quả, biến gây nhiễu là gì?

A. Một biến chỉ được đo bằng đơn vị không chuẩn.  
B. Một quan sát nằm xa phần lớn các điểm khác.  
C. Một biến liên quan cả yếu tố giải thích lẫn kết quả và làm lẫn lộn liên hệ.  
D. Một biến luôn có tương quan bằng 0 với kết quả.  

**Đáp án:** C. **Giải thích:** Biến gây nhiễu có thể tạo hoặc làm sai lệch liên hệ quan sát giữa yếu tố được xem là nguyên nhân và kết quả.

### Câu 7

Vì sao tương quan giữa hai biến không đủ để khẳng định một biến gây ra biến kia? **Đáp án:** Tương quan chỉ mô tả cách hai biến cùng thay đổi trong dữ liệu quan sát. Một yếu tố thứ ba có thể ảnh hưởng đến cả hai, chiều tác động có thể ngược lại, hoặc cách chọn mẫu có thể tạo ra liên hệ; vì vậy cần thiết kế và giả định phù hợp để kết luận nhân quả.

## 12. Tóm tắt kiến thức

- Pearson $r$ mô tả chiều và độ mạnh của liên hệ tuyến tính trong phạm vi dữ liệu.
- Tương quan gần 0 không loại trừ dạng liên hệ phi tuyến.
- Ngoại lệ có thể làm thay đổi tương quan; kiểm tra tính hợp lệ và báo cáo độ nhạy.
- Biến gây nhiễu, nhân quả ngược và chọn mẫu là các giải thích thay thế cần xem xét.
- Kết luận nhân quả đòi hỏi thiết kế hoặc giả định nhận diện phù hợp, không chỉ một hệ số tương quan.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- *Essential Math for Data Science*.
- Tương quan Pearson, biến gây nhiễu và suy luận nhân quả.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Bài toán xác suất và thống kê](./04-on-tap-bai-toan-xac-suat-va-thong-ke.md) để kết nối các khái niệm xác suất, phân phối và phân tích dữ liệu đã học.
