---
id: "gda-foundations--24"
title: "Công bằng trong phân tích dữ liệu"
description: "Giải thích cách nhận diện và giảm thiên kiến để xây dựng phân tích đại diện, minh bạch và có ngữ cảnh."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "cong-bang-du-lieu", "thien-kien"]
objectives:
  - "Giải thích công bằng trong phân tích dữ liệu và tác hại của kết luận thiên lệch."
  - "Liệt kê năm phương pháp hỗ trợ phân tích công bằng."
  - "So sánh dữ liệu tự báo cáo và oversampling với các cách thu thập mẫu khác."
  - "Vận dụng quy trình xem xét dữ liệu, ngữ cảnh và truyền đạt để cải thiện một phân tích."
prerequisites:
  - "Nhiệm vụ kinh doanh và ra quyết định dựa trên dữ liệu"
assessment: true
---

# Công bằng trong phân tích dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Công bằng giúp phân tích không tạo ra hoặc củng cố thiên kiến và phản ánh được những người chịu ảnh hưởng. Bài học trình bày các cách kiểm tra dữ liệu, ngữ cảnh và quy trình để kết luận có cơ sở hơn.

## 1. Tổng quan

Phân tích dữ liệu hỗ trợ trả lời câu hỏi kinh doanh và định hướng quyết định, nhưng kết quả không tự động khách quan chỉ vì được tính từ dữ liệu. Nếu dữ liệu thiếu một số nhóm hoặc cách diễn giải bỏ qua hoàn cảnh, phân tích có thể lặp lại bất bình đẳng sẵn có. Trong Module 4, bài này nối việc xác định nhiệm vụ kinh doanh với trách nhiệm của chuyên gia dữ liệu khi chọn và trình bày bằng chứng. Mục tiêu là xem xét ai được đại diện, yếu tố nào ảnh hưởng kết quả và cách giúp các bên liên quan hiểu kết luận đúng bối cảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích công bằng trong phân tích dữ liệu và tác hại của kết luận thiên lệch.
- [ ] Liệt kê năm phương pháp hỗ trợ phân tích công bằng.
- [ ] So sánh dữ liệu tự báo cáo và oversampling với các cách thu thập mẫu khác.
- [ ] Vận dụng quy trình xem xét dữ liệu, ngữ cảnh và truyền đạt để cải thiện một phân tích.

## 3. Kiến thức cần chuẩn bị

Đọc [Nhiệm vụ kinh doanh và ra quyết định dựa trên dữ liệu](./02-nhiem-vu-kinh-doanh-va-ra-quyet-dinh-dua-tren-du-lieu.md) trước. Hai ý cần nhớ: nhiệm vụ kinh doanh là câu hỏi cần trả lời hoặc vấn đề cần giải quyết bằng phân tích; quyết định cần dựa trên kết quả được hiểu trong ngữ cảnh thích hợp.

## 4. Thử đoán trước

1. Nếu một nhóm ít xuất hiện trong dữ liệu, kết quả chung có thể bỏ sót điều gì?
2. Vì sao số liệu cho thấy một nhóm thành công hơn chưa đủ để kết luận nhóm đó có năng lực hơn?
3. Bạn sẽ làm gì nếu kết quả ban đầu trái với kỳ vọng của mình?

## 5. Kiến thức cốt lõi

### 5.1. Công bằng là chủ động kiểm tra thiên kiến

**Fairness** (công bằng) trong phân tích dữ liệu nghĩa là đảm bảo quy trình không tạo ra hoặc củng cố **bias** (thiên kiến). Một phân tích công bằng cần minh bạch, không thiên vị và đại diện cho tất cả đối tượng liên quan. Công bằng không chỉ là một phép tính ở cuối dự án: nó ảnh hưởng đến dữ liệu được thu thập, cách xử lý, nội dung được so sánh và cách kết quả được trình bày.

### 5.2. Dữ liệu có thể khiến kết luận sai

Giả sử một công ty từ lâu ưu tiên tuyển nam giới và các giới tính khác ít có cơ hội. Công ty thu thập dữ liệu hiệu suất và văn hóa, rồi thấy phần lớn người đang thành công là nam. Kết luận “nên tuyển thêm nam vì họ làm tốt” là sai lệch: dữ liệu mô tả những người đã có cơ hội trong môi trường hiện tại, chứ không chứng minh tiềm năng của những người ít được đại diện. Kết luận ấy bỏ qua văn hóa và cơ hội bình đẳng, đồng thời củng cố chính thiên kiến đã tạo ra mẫu dữ liệu.

### 5.3. Năm cách tăng tính công bằng

| Cách làm | Câu hỏi cần đặt ra | Tác dụng |
|---|---|---|
| Xem xét toàn bộ dữ liệu có sẵn | Còn dữ liệu hữu ích nào chưa được xét? | Tránh chọn lọc chỉ bằng chứng hợp kỳ vọng ban đầu. |
| Xác định yếu tố xung quanh | Hoàn cảnh nào có thể ảnh hưởng kết quả? | Giúp diễn giải kết quả đúng ngữ cảnh. |
| Bao gồm dữ liệu tự báo cáo | Người tham gia có thể mô tả trải nghiệm của họ không? | Bổ sung góc nhìn và bối cảnh, giảm thiên kiến của người quan sát. |
| Dùng oversampling hiệu quả | Nhóm nào quá ít để phân tích đáng tin? | Tăng đại diện của nhóm không chiếm ưu thế trong mẫu phân tích. |
| Suy nghĩ về công bằng từ đầu đến cuối | Công bằng đã được xem xét ở từng giai đoạn chưa? | Giảm nguy cơ kết luận bị bóp méo hoặc bị hiểu sai. |

### 5.4. Quy trình công bằng xuyên suốt

**Oversampling** (lấy mẫu quá mức) là tăng cỡ mẫu của nhóm không chiếm ưu thế so với tỷ lệ nhóm đó trong dân số để nhóm được đại diện đủ cho mục đích phân tích. Cần phân biệt tỷ trọng trong mẫu nghiên cứu với tỷ trọng thực tế trong dân số khi báo cáo kết quả.

```mermaid
flowchart LR
 A["Thu thập dữ liệu"] --> B["Kiểm tra nhóm được đại diện"]
 B --> C["Bổ sung ngữ cảnh và dữ liệu"]
 C --> D["Phân tích và kiểm tra thiên kiến"]
 D --> E["Trình bày kết quả minh bạch"]
```

## 6. Giải thích chi tiết

### Xem xét toàn bộ dữ liệu có sẵn

Nhà phân tích xác định dữ liệu nào hữu ích cho câu hỏi, nhưng không nên loại bỏ dữ liệu chỉ vì nó không phù hợp giả thuyết ban đầu. Ví dụ, một cơ quan giao thông của bang muốn đo lưu lượng xe vào ngày lễ. Ban đầu họ xem lưu lượng và loại ngày lễ; sau đó nhận ra thời tiết cũng có thể ảnh hưởng và bổ sung thông tin thời tiết. Phân tích vì thế có cơ hội phản ánh thực tế đầy đủ hơn.

Điều này không có nghĩa là đưa mọi cột dữ liệu vào mô hình. Dữ liệu cần liên quan, có chất lượng đủ dùng và được thu thập phù hợp. Cần ghi rõ vì sao biến được chọn hoặc loại bỏ.

### Xác định yếu tố xung quanh

Ngữ cảnh là các điều kiện xung quanh dữ liệu có thể làm thay đổi ý nghĩa của kết quả. Nếu bộ phận nhân sự lập lịch nghỉ chỉ theo ngày lễ ngân hàng mà không xem xét các ngày lễ quan trọng khác, kế hoạch có thể gây bất tiện cho một số nhân viên và tạo kết quả thiếu chính xác. Cùng một con số có thể mang ý nghĩa khác khi nhóm, thời điểm hoặc điều kiện được tính đến thay đổi.

### Bao gồm dữ liệu tự báo cáo

**Self-reported data** (dữ liệu tự báo cáo) là thông tin do người tham gia trực tiếp cung cấp về bản thân hoặc trải nghiệm của họ. Chẳng hạn, khảo sát khách hàng để họ tự mô tả nhu cầu có thể bổ sung bối cảnh mà nhân viên bán hàng quan sát không nhận ra. Cách này giúp giảm một số thiên kiến của người thu thập dữ liệu, nhưng không loại bỏ mọi sai lệch: câu hỏi dẫn dắt, người trả lời nhớ không chính xác hoặc chọn không trả lời vẫn có thể ảnh hưởng dữ liệu.

### Dùng oversampling có mục đích

Một công ty thể hình muốn thiết kế nội dung cho người dùng từ 70 tuổi trở lên. Nếu nhóm này chiếm tỷ lệ nhỏ trong mẫu thông thường, tăng số người từ nhóm tuổi đó được khảo sát giúp phân tích có thêm thông tin về nhu cầu của họ. Oversampling không làm thay đổi quy mô nhóm trong dân số; nó tăng số quan sát của nhóm trong mẫu. Khi cần ước lượng kết quả cho toàn dân số, nhà phân tích phải tính đến thiết kế lấy mẫu và không diễn giải mẫu đã tăng cường như một ảnh chụp tỷ lệ dân số.

### Duy trì công bằng từ đầu đến cuối

Công bằng cần được xem xét ở khâu thu thập, làm sạch, xử lý, phân tích và trình bày. Một nhóm có thể đã dùng biện pháp công bằng nhưng không giải thích điều đó với các bên liên quan. Khi ấy, người xem có thể hiểu nhầm kết quả, chẳng hạn tưởng nhóm ít xuất hiện trong dữ liệu cũng ít có nhu cầu. Minh bạch về cách chọn mẫu, giới hạn dữ liệu và cách diễn giải giúp người đọc đánh giá kết quả đúng mức.

> [!TIP] Mẹo
> Trước khi chốt kết luận, hỏi: “Ai không có mặt trong dữ liệu, và điều gì có thể khiến họ vắng mặt?” Câu hỏi này thường chỉ ra bước kiểm tra cần làm tiếp.

> [!WARNING] Cảnh báo
> Tỷ lệ thành công trong một tổ chức phản ánh cả cơ hội, quy trình và môi trường. Không suy ra năng lực bẩm sinh của một nhóm chỉ từ kết quả của những người hiện diện trong dữ liệu.

> [!NOTE] Ghi chú
> Tự báo cáo và oversampling là các phương pháp hỗ trợ công bằng, không phải bảo đảm tuyệt đối. Cần xem xét chất lượng câu hỏi, cách chọn người tham gia và giới hạn của dữ liệu.

## 7. Ví dụ minh họa

Giả sử cơ quan giao thông muốn hiểu vì sao lưu lượng xe trên một tuyến đường tăng vào ngày lễ.

1. **Làm rõ câu hỏi.** Xác định đang đo số xe, thời điểm và phạm vi tuyến đường nào. Nếu định nghĩa thay đổi giữa các ngày, phép so sánh không đáng tin.
2. **Kiểm tra dữ liệu sẵn có.** Xem lưu lượng và loại ngày lễ, đồng thời kiểm tra còn yếu tố liên quan nào chưa đưa vào. Thời tiết có thể ảnh hưởng quyết định đi lại, nên bổ sung nếu dữ liệu phù hợp và đáng tin.
3. **Xem xét ngữ cảnh.** Kiểm tra điều kiện của ngày lễ và tuyến đường, thay vì coi mọi ngày lễ là giống nhau. Ghi nhận yếu tố chưa đo được để tránh khẳng định quá mức.
4. **Đánh giá đại diện.** Xem dữ liệu có bao phủ các khung giờ và đoạn đường liên quan hay không. Nếu người dùng một số khu vực ít được ghi nhận, kết luận chung có thể bỏ sót họ.
5. **Trình bày minh bạch.** Nêu dữ liệu nào được dùng, giới hạn nào còn lại và yếu tố thời tiết được xem xét ra sao. Như vậy, người ra quyết định có thể dùng kết quả mà không nhầm tương quan thành nguyên nhân đã được chứng minh.

## 8. Thực hành

Một công ty thể hình khảo sát người dùng để chọn chủ đề nội dung mới. Mẫu hiện tại có ít người từ 70 tuổi trở lên. Nhóm phân tích định chỉ dùng kết quả chung và kết luận người lớn tuổi ít quan tâm đến nội dung hướng dẫn.

- [ ] Chỉ ra nguy cơ về tính đại diện trong mẫu.
- [ ] Đề xuất cách dùng oversampling và nêu điều cần lưu ý khi báo cáo.
- [ ] Nêu một cách thu thập bối cảnh trực tiếp từ người dùng.
- [ ] Liệt kê ít nhất hai yếu tố cần truyền đạt cùng kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mẫu có quá ít người từ 70 tuổi trở lên nên kết quả chung có thể không phản ánh nhu cầu của họ. Nhóm có thể tuyển thêm người thuộc nhóm tuổi này để khảo sát, tức oversampling, rồi nêu rõ mẫu đã tăng cường nhóm tuổi đó và thận trọng khi suy rộng tỷ lệ sang toàn bộ người dùng. Khảo sát tự báo cáo có thể hỏi họ muốn học nội dung gì và gặp trở ngại nào. Khi trình bày, cần nêu cách chọn mẫu, số lượng tương đối giữa các nhóm, giới hạn dữ liệu và việc kết quả chung không đủ để kết luận người lớn tuổi ít quan tâm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu mô tả với bằng chứng về năng lực** — kết quả phản ánh cả cơ hội và môi trường; cần xem nhóm nào được tiếp cận cơ hội.
- **Nhầm dữ liệu tự báo cáo với dữ liệu chắc chắn chính xác** — lời tự thuật thêm bối cảnh nhưng vẫn có thể thiếu hoặc sai; xem cách hỏi và tỷ lệ phản hồi.
- **Nhầm oversampling với thay đổi cơ cấu dân số** — oversampling tăng quan sát trong mẫu, không làm nhóm đó đông hơn ngoài thực tế.
- **Nhầm minh bạch với chỉ công bố kết quả** — cần trình bày cả ngữ cảnh, lựa chọn dữ liệu và giới hạn có ảnh hưởng đến cách hiểu.

## 10. Giải thích bằng lời của bạn

1. Công bằng trong phân tích dữ liệu có ý nghĩa gì?
2. Một nhóm vắng mặt hoặc ít được đại diện có thể làm kết luận sai theo cách nào?
3. Bạn sẽ phân biệt dữ liệu tự báo cáo và oversampling ra sao?
4. Bạn sẽ giải thích kết quả và giới hạn nào cho bên liên quan để tránh hiểu nhầm?

## 11. Câu hỏi ôn tập

### Câu 1

Trong phân tích dữ liệu, nhiệm vụ kinh doanh là gì?

A. Quản lý liên tục các nguồn lực của tổ chức  
B. Thực hiện chiến lược mới để thúc đẩy tổ chức  
C. Câu hỏi cần trả lời hoặc vấn đề cần giải quyết bằng phân tích  
D. Mục tiêu dài hạn của mọi bộ phận trong công ty  

**Đáp án:** C. **Giải thích:** Nhiệm vụ kinh doanh là câu hỏi hoặc vấn đề mà phân tích cần giải quyết. A, B và D mô tả hoạt động hay mục tiêu rộng hơn, không phải định nghĩa này.

### Câu 2

Công bằng trong phân tích dữ liệu hướng đến việc đảm bảo thiên kiến không bị tạo ra hoặc ____ bởi quy trình phân tích.

A. củng cố  
B. đo lường  
C. phân nhóm  
D. công bố  

**Đáp án:** A. **Giải thích:** Phân tích công bằng tránh tạo ra hoặc củng cố thiên kiến. Các lựa chọn còn lại không diễn tả tác hại mà nguyên tắc này nhắm đến.

### Câu 3

Những hành động nào hỗ trợ phân tích dữ liệu công bằng? (chọn nhiều)

A. Bỏ qua yếu tố hệ thống để dữ liệu đơn giản hơn  
B. Trình bày thông tin với ngữ cảnh cho các bên liên quan  
C. Xem xét bối cảnh xã hội có thể tạo ra thiên kiến  
D. Ưu tiên công bằng trong quá trình thu thập dữ liệu  

**Đáp án:** B, C, D. **Giải thích:** Ngữ cảnh, bối cảnh xã hội và công bằng khi thu thập đều quan trọng. A loại bỏ yếu tố có thể ảnh hưởng dữ liệu nên làm tăng nguy cơ thiên lệch.

### Câu 4

Nhà phân tích tuyển thêm người từ một nhóm ít được đại diện để nhóm đó có đủ quan sát trong mẫu. Phương pháp này là gì?

A. Làm sạch dữ liệu  
B. Xác định ngữ cảnh  
C. Chọn biến kết quả  
D. Oversampling  

**Đáp án:** D. **Giải thích:** Oversampling tăng cỡ mẫu của nhóm không chiếm ưu thế để cải thiện mức độ đại diện cho mục đích phân tích. A xử lý chất lượng dữ liệu, B xem xét hoàn cảnh, C xác định điều cần đo.

### Câu 5

Đúng hay sai: Nếu một công ty có nhiều nam giới thành công hơn trong dữ liệu hiện tại, điều đó đủ chứng minh nên tuyển thêm nam giới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dữ liệu hiện tại có thể phản ánh thiên kiến tuyển dụng và khác biệt về cơ hội. Cần xem xét môi trường, mức độ đại diện và khả năng của các nhóm ít được trao cơ hội.

### Câu 6

Vì sao dữ liệu tự báo cáo có thể giúp nhà phân tích hiểu khách hàng tốt hơn?

A. Vì người tham gia luôn trả lời chính xác mọi câu hỏi  
B. Vì nó thay thế được mọi dữ liệu quan sát  
C. Vì nó cung cấp góc nhìn và bối cảnh trực tiếp từ người tham gia  
D. Vì nó loại bỏ hoàn toàn thiên kiến trong khảo sát  

**Đáp án:** C. **Giải thích:** Người tham gia có thể mô tả trải nghiệm mà người quan sát không biết. A và D khẳng định quá mức; B sai vì tự báo cáo bổ sung chứ không luôn thay thế nguồn khác.

### Câu 7

Nêu hai điểm cần làm rõ khi báo cáo kết quả từ một mẫu đã oversample người từ 70 tuổi trở lên.

**Đáp án:** Cần nêu nhóm tuổi nào được tăng cường trong mẫu và giải thích tỷ trọng mẫu không nhất thiết tương ứng tỷ trọng dân số. Cũng cần trình bày giới hạn suy rộng kết quả.

## 12. Tóm tắt kiến thức

- Công bằng nghĩa là tránh tạo ra hoặc củng cố thiên kiến; phân tích cần minh bạch và đại diện cho đối tượng liên quan.
- Một kết quả quan sát được không tự chứng minh nguyên nhân hay năng lực; cơ hội và môi trường cũng ảnh hưởng dữ liệu.
- Xem xét dữ liệu rộng, ngữ cảnh và tự báo cáo giúp bổ sung bằng chứng và góc nhìn.
- Oversampling tăng đại diện trong mẫu cho nhóm ít được đại diện; cần lưu ý cách suy rộng kết quả.
- Công bằng cần được xem xét và truyền đạt xuyên suốt từ thu thập đến trình bày.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Khám phá công việc của nhà phân tích dữ liệu](./04-kham-pha-cong-viec-nha-phan-tich-du-lieu.md) để kết nối nguyên tắc công bằng với những công việc cụ thể của nhà phân tích.
