---
id: "gda-case--03"
title: "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
description: "Ôn lại cách hiểu case study tuyển dụng, phân biệt các dạng đề và vận dụng quy trình sáu bước để phân tích dữ liệu, đưa ra khuyến nghị."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "case-study", "on-tap"]
objectives:
  - "Giải thích mục đích và đặc điểm của case study trong tuyển dụng."
  - "Phân biệt ba dạng case study và ghép tình huống với dạng đề phù hợp."
  - "Liệt kê các việc chính trong quy trình giải case study và liên hệ với sáu bước phân tích dữ liệu."
  - "Tính tỷ lệ nghỉ việc và trình bày kết quả cùng khuyến nghị có căn cứ."
prerequisites:
  - "Quy trình giải case study và ví dụ dự đoán tỷ lệ nghỉ việc"
assessment: true
---

# Ôn tập Module 1: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại cách nhà tuyển dụng dùng case study để xem kỹ năng và cách ứng viên suy nghĩ, cùng quy trình từ tìm hiểu vấn đề đến khuyến nghị. Bạn sẽ luyện phân loại đề, tính tỷ lệ nghỉ việc và giải thích kết quả mà không khẳng định quá mức dữ liệu cho phép.

## 1. Tổng quan

Trong module này, bạn đã tìm hiểu **case study** (dự án phân tích dữ liệu thực hành) là gì, nhà tuyển dụng dùng nó ra sao và cách xử lý một tình huống phân tích. Một đề tuyển dụng có thể yêu cầu làm sạch và phân tích tập dữ liệu, đề xuất cách đo thành công của dự án, hoặc chọn các chỉ số để đánh giá một sản phẩm.

Case study thường có giới hạn thời gian. Nhà tuyển dụng không nhất thiết đòi một kết quả hoàn hảo; họ muốn thấy cách bạn xác định vấn đề, lựa chọn dữ liệu, kiểm tra kết quả và giải thích đề xuất. Bài ôn này giúp bạn phân biệt những yêu cầu đó, nhớ các khái niệm nền tảng và tự kiểm tra khả năng áp dụng chúng.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao case study có thể được dùng trong tuyển dụng.
- [ ] Phân biệt ba loại yêu cầu thường gặp trong case study.
- [ ] Mô tả được các việc chính khi giải case study và vai trò của quy trình sáu bước.
- [ ] Tính tỷ lệ nghỉ việc từ số liệu giả định và nêu giới hạn của kết luận.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại quy trình, đọc [Quy trình giải case study và ví dụ dự đoán tỷ lệ nghỉ việc](./02-quy-trinh-giai-case-study-va-vi-du-ty-le-nghi-viec.md). Bài đầu module, [Case study là gì và nhà tuyển dụng dùng nó ra sao](./01-case-study-la-gi-va-nha-tuyen-dung-dung-no-ra-sao.md), giúp ôn mục đích tuyển dụng và các dạng đề.

Các bài sau sẽ chuyển từ giải một tình huống sang xây dựng danh mục công việc. Bạn có thể xem trước bài [Danh mục công việc là gì: mục đích và tác dụng](../02-xay-dung-danh-muc-cong-viec/01-danh-muc-cong-viec-la-gi-muc-dich-va-tac-dung.md) sau khi hoàn tất phần tự kiểm tra.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Case study thực hành"] --> B["Đánh giá kỹ năng tuyển dụng"]
A --> C["Xác định vấn đề"]
C --> D["Thu thập và phân tích dữ liệu"]
D --> E["Kết quả và khuyến nghị"]
F["Đề bài về nghỉ việc"] --> D
E --> G["Bài thuyết trình"]
```

Case study đặt ra một vấn đề thực tế để ứng viên xử lý. Dạng đề có thể tập trung vào dữ liệu, cách đo thành công của dự án hoặc chỉ số của sản phẩm. Dù đề thuộc dạng nào, bạn vẫn cần làm rõ câu hỏi trước khi phân tích. Cuối cùng, hãy trình bày kết quả và khuyến nghị sao cho người đọc hiểu được chúng dựa trên dữ liệu nào.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **case study** (dự án phân tích dữ liệu thực hành) | Tình huống yêu cầu người học hoặc ứng viên vận dụng kỹ năng phân tích vào một vấn đề cụ thể. Trong tuyển dụng, nó giúp đánh giá kỹ năng công việc và cách tiếp cận thách thức liên quan đến dữ liệu. | Làm sạch dữ liệu nhân sự rồi mô tả xu hướng nghỉ việc. |
| **metrics** (danh sách chỉ số thành công) | Các thước đo được chọn để đánh giá sản phẩm, dự án hoặc kết quả đạt mục tiêu đến đâu. Chỉ số cần gắn với câu hỏi cần trả lời. | Theo dõi số lượt người dùng hoàn tất một quy trình sản phẩm. |
| **data analysis process** (quy trình phân tích dữ liệu sáu bước) | Chuỗi bước Ask, Prepare, Process, Analyze, Share, Act: hỏi, chuẩn bị, xử lý, phân tích, chia sẻ và hành động. Quy trình giúp tổ chức công việc từ câu hỏi đến quyết định. | Xác định câu hỏi nghỉ việc, kiểm tra dữ liệu rồi trình bày đề xuất. |
| **attrition rate** (tỷ lệ nghỉ việc) | Tỷ lệ nhân viên rời khỏi tổ chức trong một khoảng thời gian xác định, tính trên nhóm nhân viên được dùng làm mẫu số. Cần nêu rõ kỳ đo và cách xác định mẫu số. | Nếu trong kỳ có 4 người nghỉ trong nhóm 80 người, tỷ lệ theo cách tính đơn giản là 4/80. |
| **analytical presentation and recommendations** (bài thuyết trình phân tích và khuyến nghị) | Sản phẩm trình bày câu hỏi, cách phân tích, kết quả và hành động được đề xuất dựa trên kết quả. | Tóm tắt phân tích dữ liệu nghỉ việc và đề xuất kiểm tra thêm một nhóm có tỷ lệ cao. |
| **assumption** (giả định) | Điều được tạm xem là đúng để tiến hành phân tích, nhưng cần nêu rõ và kiểm tra nếu có thể. | Giả định mọi nhân viên trong mẫu số đều thuộc cùng kỳ đo. |
| **correlation and causation** (tương quan và nguyên nhân) | Tương quan là hai yếu tố thay đổi cùng nhau; điều đó tự nó chưa chứng minh yếu tố này gây ra yếu tố kia. Muốn kết luận nguyên nhân cần bằng chứng và thiết kế phân tích phù hợp. | Hai nhóm có tỷ lệ nghỉ khác nhau chưa đủ chứng minh một chính sách gây ra chênh lệch. |

Quy trình sáu bước là khung làm việc xuyên suốt, còn ba việc thường được nhấn mạnh trong case study là tìm hiểu vấn đề, thu thập và phân tích dữ liệu, rồi đưa ra kết quả và khuyến nghị. Hai cách mô tả không mâu thuẫn: ba việc là các chặng lớn, sáu bước giúp triển khai chi tiết hơn. Khi tính tỷ lệ nghỉ việc, phải xác định rõ nhóm nhân viên và thời gian; nếu không, con số dễ bị hiểu sai.

## 6. Ví dụ minh họa

**Câu phân loại yêu cầu:** Giả sử một nhóm được giao đề xuất cách biết một dự án cải thiện quy trình đã thành công hay chưa. Trọng tâm là lựa chọn thước đo, nên đây là đề đo lường thành công của dự án. Nếu đề chuyển sang chọn thước đo cho một sản phẩm cụ thể, đó là đề xác định metrics sản phẩm. Không chọn dạng làm sạch dữ liệu nếu đề không yêu cầu kiểm tra hoặc phân tích tập dữ liệu.

**Câu tính tỷ lệ nghỉ việc:** Giả sử trong một kỳ, 6 nhân viên rời công ty và nhóm được dùng làm mẫu số có 120 nhân viên. Tỷ lệ theo cách tính đơn giản là 6 ÷ 120 = 0,05, tức 5%. Phép tính chỉ mô tả tỷ lệ trong nhóm và kỳ đã nêu; nó không giải thích vì sao nhân viên nghỉ. Không thể kết luận một chính sách là nguyên nhân chỉ từ tỷ lệ này.

**Câu về cách chấm case study:** Giả sử ứng viên hoàn thành đúng thời hạn, giải thích cách kiểm tra dữ liệu và nêu rõ giới hạn, nhưng phần trình bày còn một điểm cần cải thiện. Không nên xem đây là thất bại chỉ vì kết quả chưa hoàn hảo. Trong bài có giới hạn thời gian, quy trình và cách tư duy là trọng tâm đánh giá; kết quả vẫn cần được kiểm tra và trình bày trung thực.

## 7. Những lỗi thường gặp

- **Đo thành công của dự án** và **chọn metrics cho sản phẩm**: một bên hỏi dự án đạt mục tiêu không, bên kia hỏi sản phẩm nên được đánh giá bằng những thước đo nào.
- **Làm sạch dữ liệu** và **phân tích dữ liệu**: làm sạch xử lý vấn đề về chất lượng, định dạng hoặc tính nhất quán; phân tích tìm câu trả lời từ dữ liệu đã chuẩn bị. Một case study có thể yêu cầu cả hai.
- **Kết quả** và **quy trình**: một con số cuối cùng không cho thấy bạn đã kiểm tra dữ liệu thế nào. Cần trình bày các bước và lý do ra quyết định.
- **Tương quan** và **nguyên nhân**: hai yếu tố cùng biến động không đủ để nói yếu tố này gây ra yếu tố kia.
- **Tỷ lệ** và **số người nghỉ**: số người là lượng tuyệt đối; tỷ lệ đặt số người nghỉ trong quan hệ với nhóm và kỳ đo cụ thể.

## 8. Câu hỏi ôn tập

### Câu 1

Trong tuyển dụng, case study chủ yếu giúp nhà tuyển dụng đánh giá điều gì?

A. Kỹ năng công việc và cách ứng viên tiếp cận thách thức liên quan đến dữ liệu  
B. Khả năng ghi nhớ định nghĩa mà không cần giải thích cách làm  
C. Tốc độ hoàn thành mọi dạng công việc trong bất kỳ điều kiện nào  
D. Mức độ quen thuộc với một công ty cụ thể trước buổi phỏng vấn  

**Đáp án:** A. **Giải thích:** Case study mô phỏng công việc để xem kỹ năng và cách suy nghĩ. Các lựa chọn khác không phải mục đích cốt lõi được nêu.

### Câu 2

Giả sử đề tuyển dụng yêu cầu sửa định dạng ngày tháng, xử lý giá trị thiếu rồi tìm xu hướng trong một tập dữ liệu. Đây là dạng case study nào?

A. Đề xuất cách đo thành công của dự án  
B. Làm sạch và phân tích một tập dữ liệu  
C. Chọn metrics cho một sản phẩm cụ thể  
D. Viết bài giới thiệu kinh nghiệm mà không dùng dữ liệu  

**Đáp án:** B. **Giải thích:** Đề yêu cầu trực tiếp làm sạch và phân tích dữ liệu. A và C tập trung vào lựa chọn cách đo; D không phù hợp với yêu cầu.

### Câu 3

Giả sử một tổ chức muốn biết một dự án đào tạo có đạt mục tiêu hay không và yêu cầu bạn đề xuất cách đo. Loại case study phù hợp nhất là gì?

A. Làm sạch dữ liệu và dừng trước khi phân tích  
B. Xác định metrics cho một sản phẩm cụ thể  
C. Đề xuất cách đo lường sự thành công của dự án  
D. Dự đoán nguyên nhân nghỉ việc khi không có dữ liệu  

**Đáp án:** C. **Giải thích:** Đề hỏi cách đánh giá một dự án có thành công hay không. Chọn chỉ số cho sản phẩm là yêu cầu khác; các lựa chọn còn lại không khớp.

### Câu 4

Yêu cầu nào phù hợp nhất với dạng case study xác định metrics cho sản phẩm?

A. Chuẩn hóa tên cột trong tập dữ liệu nhân sự  
B. Viết lại câu hỏi kinh doanh cho rõ nghĩa  
C. Tính số nhân viên rời tổ chức trong một kỳ  
D. Chọn các chỉ số để theo dõi một sản phẩm cụ thể đạt mục tiêu ra sao  

**Đáp án:** D. **Giải thích:** Metrics sản phẩm là thước đo dùng để đánh giá sản phẩm. Các lựa chọn khác lần lượt nói về làm sạch, xác định vấn đề hoặc một phép đếm.

### Câu 5

Đúng hay sai: Case study tuyển dụng thường có giới hạn thời gian, vì vậy ứng viên phải tạo ra kết quả hoàn hảo mới được đánh giá tốt.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thời gian có thể bị giới hạn, nhưng kết quả hoàn hảo không phải yêu cầu cốt lõi. Cách tư duy và quy trình giải quyết vấn đề rất quan trọng.

### Câu 6

Những việc nào thuộc phạm vi giải một case study phân tích dữ liệu? (chọn nhiều)

A. Tìm hiểu vấn đề cần giải quyết  
B. Thu thập và phân tích dữ liệu liên quan  
C. Đưa ra kết quả cùng khuyến nghị  
D. Bỏ qua mục tiêu để bắt đầu vẽ biểu đồ ngay  

**Đáp án:** A, B, C. **Giải thích:** Ba việc gồm tìm hiểu vấn đề, thu thập và phân tích dữ liệu, rồi trình bày kết quả và khuyến nghị. D bỏ qua bước xác định vấn đề.

### Câu 7

Giả sử trong kỳ đo có 9 người nghỉ trong nhóm gồm 180 nhân viên. Tỷ lệ nghỉ việc theo phép tính đơn giản là bao nhiêu?

A. 2%  
B. 5%  
C. 9%  
D. 20%  

**Đáp án:** B. **Giải thích:** 9 ÷ 180 = 0,05, tương đương 5%. 2% và 9% không phải kết quả phép chia; 20% cũng không đúng.

### Câu 8

Đúng hay sai: Nếu hai yếu tố có tương quan, điều đó đủ để kết luận yếu tố này gây ra yếu tố kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan chỉ cho thấy hai yếu tố biến động cùng nhau. Muốn kết luận nguyên nhân cần bằng chứng phù hợp hơn.

### Câu 9

Giả sử một nhóm được giao đề xuất chỉ số để biết một ứng dụng mới có giúp người dùng hoàn tất tác vụ hay không. Họ đang làm việc gì?

A. Chọn metrics cho một sản phẩm cụ thể  
B. Làm sạch tập dữ liệu đã có  
C. Tính tỷ lệ nghỉ việc của nhân viên  
D. Viết khuyến nghị trước khi xác định câu hỏi  

**Đáp án:** A. **Giải thích:** Ứng dụng là sản phẩm và nhóm cần chọn chỉ số đánh giá mục tiêu sử dụng. Những lựa chọn khác không mô tả yêu cầu này.

### Câu 10

Trong ví dụ case study dự đoán tỷ lệ nghỉ việc, dữ liệu được cung cấp sẵn và sản phẩm cuối là gì?

A. Một bộ chỉ số sản phẩm không kèm phân tích  
B. Một bài thuyết trình phân tích và khuyến nghị  
C. Một danh sách ứng viên cần tuyển  
D. Một báo cáo khẳng định nguyên nhân nghỉ việc mà không kiểm tra dữ liệu  

**Đáp án:** B. **Giải thích:** Ví dụ yêu cầu phân tích dữ liệu được cung cấp và trình bày kết quả cùng khuyến nghị. Các lựa chọn còn lại không phải sản phẩm đã nêu hoặc khẳng định quá mức.

### Câu 11

Giả sử một ứng viên có ít thời gian và chưa thể hoàn thiện mọi chi tiết. Việc nào thể hiện quy trình giải quyết vấn đề tốt nhất?

A. Chọn một biểu đồ bất kỳ để kịp nộp  
B. Đưa ra kết luận mạnh nhất có thể để bài trông thuyết phục  
C. Làm rõ câu hỏi, kiểm tra dữ liệu, phân tích trong phạm vi cho phép và nêu giới hạn  
D. Bỏ phần khuyến nghị vì không có kết quả hoàn hảo  

**Đáp án:** C. **Giải thích:** Cách này giữ được chuỗi công việc có căn cứ và nói rõ giới hạn. A và B bỏ qua kiểm tra; D không hoàn thành phần kết quả và khuyến nghị.

### Câu 12

Đúng hay sai: Một bài thuyết trình case study nên kết nối câu hỏi, phân tích, kết quả và khuyến nghị.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kết nối các phần này giúp người xem hiểu khuyến nghị dựa trên kết quả nào và giải quyết vấn đề gì.

### Câu 13

Nêu ngắn gọn ba loại case study thường gặp trong tuyển dụng phân tích dữ liệu.

**Đáp án:** Làm sạch và phân tích một tập dữ liệu; đề xuất cách đo lường sự thành công của một dự án; xác định các metrics cho một sản phẩm cụ thể.

### Câu 14

Vì sao không nên kết luận một yếu tố gây ra nghỉ việc chỉ từ một tỷ lệ nghỉ việc quan sát được?

**Đáp án:** Tỷ lệ mô tả số người rời đi so với nhóm và kỳ đo, nhưng không tự giải thích nguyên nhân. Cần kiểm tra thêm bằng chứng và các yếu tố liên quan trước khi đưa ra kết luận nhân quả.

## 9. Tóm tắt kiến thức

- Case study là dự án thực hành giúp đánh giá kỹ năng và cách ứng viên xử lý vấn đề dữ liệu.
- Ba dạng thường gặp gồm làm sạch và phân tích dữ liệu, đo thành công của dự án, và chọn metrics cho sản phẩm.
- Case study thường có giới hạn thời gian; quy trình và tư duy quan trọng hơn việc cố tạo ra kết quả hoàn hảo.
- Quy trình giải quyết gồm tìm hiểu vấn đề, thu thập và phân tích dữ liệu, rồi trình bày kết quả và khuyến nghị.
- Tỷ lệ nghỉ việc cần gắn với một nhóm nhân viên và kỳ đo xác định.
- Tương quan không tự chứng minh nguyên nhân; khuyến nghị cần bám vào bằng chứng.

## 10. Bài học tiếp theo

Tiếp tục với [Danh mục công việc là gì: mục đích và tác dụng](../02-xay-dung-danh-muc-cong-viec/01-danh-muc-cong-viec-la-gi-muc-dich-va-tac-dung.md) để tìm hiểu cách biến dự án phân tích thành một danh mục công việc có thể chia sẻ.
