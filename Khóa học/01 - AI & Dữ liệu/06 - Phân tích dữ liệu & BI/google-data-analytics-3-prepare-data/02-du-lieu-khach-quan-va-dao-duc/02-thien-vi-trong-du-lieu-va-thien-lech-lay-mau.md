---
id: "gda-prepare--11"
title: "Thiên vị trong dữ liệu và thiên lệch lấy mẫu"
description: "Nhận diện nguồn thiên vị và đánh giá cách lấy mẫu để diễn giải kết quả thận trọng hơn."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "thien-lech", "lay-mau"]
objectives:
  - "Giải thích thiên vị trong dữ liệu và phân biệt thiên vị có ý thức với vô thức."
  - "Nhận diện các nguồn thiên vị và hậu quả của chúng trong phân tích."
  - "Phân tích một tình huống thiên lệch lấy mẫu và đề xuất cách cải thiện."
  - "Đánh giá vai trò của nhà phân tích khi phát hiện và báo cáo thiên vị."
prerequisites:
  - "Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan"
assessment: true
---

# Thiên vị trong dữ liệu và thiên lệch lấy mẫu

> [!SUMMARY] Tóm tắt nhanh
> Thiên vị có thể xuất hiện từ cách đặt câu hỏi, chọn người tham gia hoặc tổ chức thu thập dữ liệu. Nhận diện giới hạn của mẫu giúp tránh khái quát quá mức và đưa ra quyết định công bằng, đáng tin cậy hơn.

## 1. Tổng quan

Bài này nối tiếp các khái niệm về thiên lệch và độ tin cậy trong bài [Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan](./01-thien-lech-do-tin-cay-va-du-lieu-tot-xau.md). Trọng tâm là cách thiên vị nảy sinh trong dữ liệu và vì sao một mẫu không phù hợp có thể làm sai kết luận. Nhà phân tích không thể mặc định rằng dữ liệu đã thu thập là khách quan chỉ vì dữ liệu có dạng số. Họ cần xem xét ai được hỏi, ai bị bỏ sót, quy trình diễn ra ra sao và kết luận có vượt quá phạm vi dữ liệu hay không.

## 2. Mục tiêu học tập

- [ ] Giải thích thiên vị trong dữ liệu và phân biệt thiên vị có ý thức với vô thức.
- [ ] Nhận diện các nguồn thiên vị và hậu quả của chúng trong phân tích.
- [ ] Phân tích một tình huống thiên lệch lấy mẫu và đề xuất cách cải thiện.
- [ ] Đánh giá vai trò của nhà phân tích khi phát hiện và báo cáo thiên vị.

## 3. Kiến thức cần chuẩn bị

Nên nhớ rằng phân tích tốt cần dữ liệu phù hợp với câu hỏi và đối tượng mà ta muốn tìm hiểu. Mẫu là một phần được chọn từ quần thể; quần thể là toàn bộ nhóm nằm trong phạm vi câu hỏi. Độ tin cậy liên quan đến tính nhất quán và đáng tin của dữ liệu, còn tính khách quan đòi hỏi cách thu thập và diễn giải không bị định hướng tùy tiện.

## 4. Thử đoán trước

1. Nếu hỏi về sở thích của cả lớp nhưng chỉ hỏi những người tình cờ gặp ở cửa lớp, điều gì có thể bị bỏ sót?
2. Một người vô tình ưu tiên ý kiến giống quan điểm của mình có thể tạo ra thiên vị không?
3. Chọn ngẫu nhiên có tự động bảo đảm mẫu đại diện không? Vì sao?

## 5. Kiến thức cốt lõi

### 5.1. Thiên vị trong dữ liệu

**Bias** (thiên vị/thiên kiến) là một xu hướng ưa thích nghiêng về hoặc chống lại một người, nhóm người hay sự vật. Thiên vị có thể **có ý thức**: người ra quyết định biết mình đang làm vậy; hoặc **vô thức**: người đó không nhận ra tác động của khuôn mẫu hay thành kiến tiềm ẩn.

Trong phân tích dữ liệu, thiên vị là một dạng lỗi khiến kết quả bị đẩy lệch theo một hướng nhất định. Nó có thể làm giảm tính khách quan và độ chính xác. Thiên vị không nhất thiết xuất phát từ ý định xấu; đôi khi một quy trình tiện lợi nhưng thiếu suy xét đã đủ khiến một số nhóm ít được phản ánh.

### 5.2. Những điểm có thể đưa thiên vị vào dữ liệu

- Câu hỏi khảo sát được viết theo hướng dẫn dắt, khiến người trả lời nghiêng về một câu trả lời.
- Nhóm mẫu không phản ánh đặc điểm của quần thể mục tiêu.
- Mẫu thiếu đa dạng, chẳng hạn nghiên cứu sức khỏe có quá ít người khuyết tật.
- Người tham gia phải trả lời trong thời gian quá ngắn, dễ chọn vội hoặc trả lời không chính xác.
- Quy trình khảo sát được thực hiện vội vàng, khiến người trả lời hoặc người thu thập mắc sai sót.

Ví dụ, chỉ dùng hồ sơ bệnh nhân Medicare, nhóm thường từ 65 tuổi trở lên, để tính tuổi trung bình của toàn dân số sẽ bỏ qua nhiều người trẻ. Kết quả có thể phản ánh nhóm được chọn, nhưng không thể đại diện cho toàn dân số.

### 5.3. Thiên lệch lấy mẫu

**Sampling bias** (thiên lệch lấy mẫu) xảy ra khi mẫu không đại diện cho toàn bộ quần thể. Khi đó, kết quả phân tích có thể không phản ánh đúng sự đa dạng trong nhóm mà ta muốn hiểu. Một mẫu lớn vẫn có thể thiên lệch nếu cách chọn người tham gia liên tục loại trừ một nhóm nhất định.

| Khía cạnh | Mẫu phù hợp hơn | Dấu hiệu thiên lệch |
|---|---|---|
| Phạm vi | Bao quát các nhóm thuộc quần thể mục tiêu | Chỉ lấy từ một nhóm dễ tiếp cận |
| Cơ hội tham gia | Các thành phần có cơ hội được chọn phù hợp | Một số nhóm hầu như không thể được chọn |
| Kết luận | Giới hạn theo đối tượng thực sự được khảo sát | Khái quát cho nhóm rộng hơn dữ liệu hỗ trợ |

### 5.4. Giảm nguy cơ thiên lệch

Có thể dùng cách chọn ngẫu nhiên để hạn chế việc người thu thập tự chọn người thuận tiện. Cần thiết kế sao cho mọi thành phần thuộc quần thể có cơ hội được chọn, đồng thời kiểm tra xem nhóm mẫu có phản ánh đủ các đặc điểm quan trọng hay không. Trực quan hóa dữ liệu về thành phần mẫu giúp phát hiện nhóm nào bị thiếu hoặc chiếm tỷ trọng bất thường.

```mermaid
flowchart LR
A["Xác định quần thể"] --> B["Chọn cách lấy mẫu"]
B --> C["Thu thập câu trả lời"]
C --> D["Kiểm tra đa dạng mẫu"]
D --> E["Diễn giải có giới hạn"]
```

Lấy mẫu không thiên lệch giúp tạo mẫu đại diện chính xác hơn, từ đó kết quả đáng tin cậy và có ý nghĩa hơn. Đây là mục tiêu cần hướng tới, không phải điều có thể mặc định chỉ vì đã chọn ngẫu nhiên.

### 5.5. Trách nhiệm của nhà phân tích

Nhà phân tích cần nhận diện thiên vị tiềm ẩn, thiết kế phương pháp thu thập và phân tích để hạn chế nó, và điều chỉnh cách diễn giải khi phát hiện vấn đề. Họ cũng cần báo cáo mức độ ảnh hưởng của thiên vị lên kết quả. Điều này giúp người ra quyết định hiểu kết luận nào được dữ liệu hỗ trợ và kết luận nào còn bất định.

## 6. Giải thích chi tiết

### Vì sao thiên lệch lấy mẫu nguy hiểm?

Phân tích thường dùng mẫu để suy luận về quần thể. Nếu mẫu thiếu một nhóm, dữ liệu của nhóm ấy không thể tự xuất hiện trong phép tính. Ví dụ chỉ khảo sát người thường xuyên dùng ứng dụng sẽ bỏ qua người ít dùng hoặc không dùng ứng dụng. Khi kết quả được áp dụng cho mọi khách hàng, nhóm bị bỏ sót có thể nhận dịch vụ kém phù hợp.

Hậu quả gồm kết luận thiếu chính xác, quyết định và chiến lược sai hướng, đánh giá hoặc chính sách thiếu công bằng trong nghiên cứu xã hội, nhất là với nhóm dân số nhạy cảm. Nguồn lực cũng có thể bị phân bổ sai và lãng phí khi tổ chức hành động dựa trên kết quả thiên lệch.

> [!TIP] Kiểm tra phạm vi
> Trước khi khái quát, hãy nêu rõ quần thể mục tiêu, cách tuyển người tham gia và nhóm nào có thể vắng mặt. So sánh thành phần mẫu với những đặc điểm quan trọng của quần thể.

### Ngẫu nhiên không đồng nghĩa hoàn hảo

Chọn ngẫu nhiên giúp giảm lựa chọn chủ quan và tạo cơ hội được chọn tương đương trong thiết kế phù hợp. Tuy nhiên, mẫu ngẫu nhiên vẫn có thể tình cờ thiếu một nhóm, hoặc không còn đại diện nếu nhiều người được chọn không trả lời. Cần phân biệt cách chọn mẫu với kết quả thực tế sau khi thu thập. Nếu một số nhóm ít phản hồi, nhà phân tích nên nêu giới hạn và cân nhắc cách tuyển bổ sung phù hợp.

> [!WARNING] Tránh khái quát quá mức
> Kết quả từ một lớp học, một địa điểm hay một nhóm tuổi không tự động mô tả mọi người. Nêu rõ ai đã tham gia và chỉ kết luận trong phạm vi dữ liệu cho phép.

Thiếu đa dạng cũng là vấn đề cả về chất lượng lẫn công bằng. Chẳng hạn, nghiên cứu sức khỏe mà thiếu người khuyết tật có thể không nắm bắt được trải nghiệm và nhu cầu của họ. Việc điều chỉnh kết quả không phải lúc nào cũng xóa được vấn đề; đôi khi cần thu thập thêm dữ liệu hoặc giới hạn kết luận.

## 7. Ví dụ minh họa

Một lớp có 50 sinh viên muốn biết đa số thích thời tiết nóng hay lạnh. Người khảo sát chọn 10 sinh viên đầu tiên gặp được và từ câu trả lời của họ kết luận rằng cả lớp thích thời tiết nóng. Cả 10 người được hỏi đều là nữ.

1. **Xác định quần thể:** quần thể là toàn bộ 50 sinh viên trong lớp.
2. **Xem cách chọn:** chọn người đầu tiên gặp được là cách tiện lợi, không bảo đảm mọi sinh viên đều có cơ hội tương đương.
3. **Tìm nhóm có thể bị bỏ sót:** mẫu chỉ gồm nữ, nên không phản ánh đủ sự đa dạng giới trong lớp. Sở thích của 10 người không đủ cơ sở để khẳng định sở thích của cả lớp.
4. **Cải thiện:** chọn sinh viên ngẫu nhiên từ danh sách lớp, rồi kiểm tra thành phần mẫu. Có thể chủ động bảo đảm các nhóm giới hiện diện trong mẫu nếu điều đó phù hợp với mục tiêu khảo sát.
5. **Báo cáo:** mô tả số người trả lời, cách tuyển chọn và giới hạn của kết quả; không tuyên bố kết quả đại diện nếu mẫu chưa hỗ trợ điều đó.

Mẫu ngẫu nhiên hơn, có sinh viên thuộc các giới trong lớp, sẽ cải thiện tính đại diện. Nhưng chỉ riêng việc có các giới khác nhau không bảo đảm mẫu đã cân bằng mọi đặc điểm liên quan; vẫn cần kiểm tra dữ liệu.

## 8. Thực hành

Một trung tâm muốn khảo sát mức độ hài lòng của toàn bộ học viên. Nhân viên gửi khảo sát qua ứng dụng và chỉ thu được câu trả lời từ những người mở ứng dụng trong ngày. Hãy tự xác định nguy cơ thiên vị và cách xử lý.

- [ ] Viết rõ quần thể mục tiêu.
- [ ] Nêu nhóm nào có thể ít được đại diện.
- [ ] Giải thích vì sao kết quả có thể không phản ánh toàn bộ học viên.
- [ ] Đề xuất cách thu thập bổ sung và giới hạn cần báo cáo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Quần thể mục tiêu là toàn bộ học viên. Người ít dùng ứng dụng hoặc không mở ứng dụng trong ngày khảo sát có thể bị bỏ sót; nhóm trả lời có thể quan tâm hoặc tương tác với trung tâm nhiều hơn. Vì thế, mức hài lòng tính từ nhóm phản hồi không tự động đại diện cho toàn bộ học viên. Có thể gửi lời mời qua nhiều kênh, cho thời gian phản hồi đủ dài và theo dõi nhóm nào còn thiếu. Khi báo cáo, nêu cách tuyển người trả lời và giới hạn do không phản hồi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thiên vị với sai sót ngẫu nhiên** — sai sót ngẫu nhiên có thể làm số đo dao động; thiên vị thường đẩy kết quả theo một hướng có hệ thống.
- **Nhầm mẫu lớn với mẫu đại diện** — số lượng lớn không sửa được cách tuyển người loại trừ nhóm quan trọng.
- **Nhầm lấy mẫu ngẫu nhiên với bảo đảm đại diện** — ngẫu nhiên cải thiện cơ hội được chọn, nhưng cần kiểm tra mẫu thu được và tình trạng không phản hồi.
- **Nhầm mọi thiên vị đều có chủ ý** — thiên vị có thể vô thức, do khuôn mẫu hoặc quy trình thiếu suy xét.

## 10. Giải thích bằng lời của bạn

1. Thiên vị trong dữ liệu là gì và nó làm kết quả thay đổi như thế nào?
2. Khác biệt giữa thiên vị có ý thức và vô thức là gì?
3. Vì sao mẫu phải phù hợp với quần thể mục tiêu?
4. Nhà phân tích cần làm gì khi mẫu thiếu đại diện?

## 11. Câu hỏi ôn tập

### Câu 1

Thiên kiến là một xu hướng ưa thích nghiêng về hoặc chống lại điều gì?

A. Một người, nhóm người hoặc sự vật  
B. Chỉ một con số trong bảng  
C. Một phép tính trung bình  
D. Chỉ dữ liệu đã được làm sạch  

**Đáp án:** A. **Giải thích:** Thiên kiến có thể hướng về hoặc chống lại người, nhóm hay sự vật; B, C và D mô tả đối tượng hoặc thao tác dữ liệu, không phải định nghĩa.

### Câu 2

Một người thiết kế câu hỏi dẫn dắt vì muốn người trả lời chọn phương án mình ưa thích. Đây là dạng thiên vị nào?

A. Vô thức  
B. Có ý thức  
C. Thiên lệch do thiếu phản hồi ngẫu nhiên  
D. Sai số đo lường không định hướng  

**Đáp án:** B. **Giải thích:** Người đó nhận thức rõ quyết định định hướng câu trả lời. A trái với tình huống; C không mô tả việc cố ý viết câu hỏi; D không phải bản chất của hành vi này.

### Câu 3

Vì sao chỉ dùng bệnh nhân Medicare từ 65 tuổi trở lên để ước tính tuổi trung bình của toàn dân số là không phù hợp?

A. Vì người lớn tuổi không thể tham gia khảo sát  
B. Vì tuổi không phải dữ liệu có thể phân tích  
C. Vì mẫu không bao quát đầy đủ các nhóm tuổi của quần thể  
D. Vì số liệu tuổi luôn mang tính chủ quan  

**Đáp án:** C. **Giải thích:** Mẫu chỉ tập trung vào người từ 65 tuổi trở lên, nên không đại diện cho toàn dân số. A, B, D đều không phải lý do đúng.

### Câu 4

Trong các ví dụ sau, đâu là những trường hợp thiên lệch mẫu? (Chọn nhiều.)

A. Một nghiên cứu lâm sàng có số nam giới gấp ba lần nữ giới  
B. Khảo sát bầu cử chỉ phỏng vấn người có bằng đại học  
C. Khảo sát sinh viên không gồm sinh viên học ở nhà  
D. Giáo viên cho điểm cao hơn cho bài luận giống phong cách viết của mình  

**Đáp án:** A, B, C. **Giải thích:** A, B và C mô tả mẫu thiếu đại diện cho nhóm mục tiêu. D là thiên vị cá nhân của người chấm trong đánh giá, không phải thiên lệch mẫu.

### Câu 5

Đúng hay sai: Nếu chọn người trả lời hoàn toàn ngẫu nhiên thì mẫu thu được chắc chắn đại diện hoàn hảo cho quần thể.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lấy mẫu ngẫu nhiên giúp hạn chế lựa chọn chủ quan nhưng mẫu thực tế vẫn có thể thiếu nhóm, và tình trạng không phản hồi có thể làm giảm tính đại diện.

### Câu 6

Một khảo sát có thời gian trả lời quá ngắn có thể ảnh hưởng dữ liệu ra sao?

A. Làm mọi câu trả lời trở nên đại diện hơn  
B. Khiến người trả lời chọn vội hoặc trả lời thiếu chính xác  
C. Loại bỏ hoàn toàn thiên vị vô thức  
D. Bảo đảm mọi thành phần quần thể đều được hỏi  

**Đáp án:** B. **Giải thích:** Thời gian quá ngắn có thể dẫn tới câu trả lời thiếu chính xác. A, C và D không phải hệ quả được bảo đảm.

### Câu 7

Nêu hai việc nhà phân tích nên làm khi phát hiện mẫu có thể bị thiên lệch.

**Đáp án:** Nhà phân tích nên đánh giá nhóm nào bị thiếu và mức ảnh hưởng tới kết quả, sau đó cân nhắc thu thập bổ sung hoặc điều chỉnh cách diễn giải. Cần báo cáo rõ giới hạn để người dùng kết quả không khái quát quá mức.

## 12. Tóm tắt kiến thức

- Thiên vị là xu hướng lệch về hoặc chống lại người, nhóm hay sự vật; có thể có ý thức hoặc vô thức.
- Thiên vị có thể xuất hiện từ câu hỏi khảo sát, nhóm mẫu thiếu đại diện, thiếu đa dạng, thời gian trả lời ngắn hoặc quy trình vội vàng.
- Thiên lệch lấy mẫu xảy ra khi mẫu không phản ánh quần thể mục tiêu, khiến kết luận khó khái quát.
- Chọn ngẫu nhiên, kiểm tra sự đa dạng và bổ sung kênh thu thập giúp giảm nguy cơ, nhưng không tự động loại bỏ mọi thiên lệch.
- Nhà phân tích cần nhận diện, hạn chế, điều chỉnh cách diễn giải và báo cáo ảnh hưởng của thiên vị.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận](./03-bon-loai-thien-kien-du-lieu.md) để phân biệt các dạng thiên kiến và nhận diện chúng trong từng giai đoạn phân tích.
