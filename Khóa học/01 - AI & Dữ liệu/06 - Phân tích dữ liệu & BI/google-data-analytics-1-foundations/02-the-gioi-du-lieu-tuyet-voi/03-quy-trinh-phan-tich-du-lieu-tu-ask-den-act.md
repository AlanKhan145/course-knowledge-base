---
id: "gda-foundations--15"
title: "Quy trình phân tích dữ liệu: từ Ask đến Act"
description: "Giải thích sáu bước phân tích dữ liệu và vận dụng chúng để biến một câu hỏi thực tế thành hành động có căn cứ."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "quy-trinh-phan-tich", "ask-den-act"]
objectives:
  - "Liệt kê và giải thích sáu bước của quy trình phân tích dữ liệu."
  - "Phân biệt quy trình phân tích dữ liệu với vòng đời dữ liệu."
  - "Xác định vấn đề, bên liên quan và dữ liệu phù hợp cho một dự án."
  - "Vận dụng các bước phân tích để đề xuất hành động dựa trên kết quả."
prerequisites:
  - "Vòng đời dữ liệu trong thực tế và nguyên tắc quản lý dữ liệu"
assessment: true
---

# Quy trình phân tích dữ liệu: từ Ask đến Act

> [!SUMMARY] Tóm tắt nhanh
> Quy trình phân tích dữ liệu giúp đi từ câu hỏi kinh doanh đến hành động dựa trên bằng chứng. Nắm rõ từng bước giúp nhà phân tích phối hợp đúng với bên liên quan, xử lý dữ liệu có trách nhiệm và truyền đạt kết quả để người khác có thể quyết định.

## 1. Tổng quan

Một dự án phân tích thường bắt đầu khi có vấn đề cần hiểu hoặc cải thiện. Để giải quyết vấn đề đó, nhà phân tích cần xác định câu hỏi, thu thập dữ liệu phù hợp, kiểm tra và phân tích dữ liệu, rồi trình bày kết quả. Sáu bước Ask, Prepare, Process, Analyze, Share và Act tạo thành một quy trình làm việc có thể lặp lại. Quy trình này bổ trợ cho vòng đời dữ liệu: vòng đời mô tả cách dữ liệu được quản lý qua thời gian, còn quy trình phân tích mô tả cách dùng dữ liệu để trả lời câu hỏi.

## 2. Mục tiêu học tập

- [ ] Liệt kê và giải thích sáu bước của quy trình phân tích dữ liệu.
- [ ] Phân biệt quy trình phân tích dữ liệu với vòng đời dữ liệu.
- [ ] Xác định vấn đề, bên liên quan và dữ liệu phù hợp cho một dự án.
- [ ] Vận dụng các bước phân tích để đề xuất hành động dựa trên kết quả.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Vòng đời dữ liệu trong thực tế và nguyên tắc quản lý dữ liệu](./02-vong-doi-du-lieu-trong-thuc-te-va-nguyen-tac-quan-ly.md). Hãy nhớ rằng dữ liệu cần được quản lý từ khi tạo hoặc thu thập cho đến khi lưu trữ hay hủy bỏ. Trong bài này, ta tập trung vào quy trình dùng dữ liệu để giải quyết một câu hỏi cụ thể.

## 4. Thử đoán trước

1. Vì sao một dự án phân tích cần bắt đầu bằng câu hỏi và kỳ vọng rõ ràng?
2. Có nên tự động loại bỏ mọi điểm dữ liệu khác thường không? Vì sao?
3. Kết quả phân tích có giá trị gì nếu không ai sử dụng nó để ra quyết định?

## 5. Kiến thức cốt lõi

### 5.1. Quy trình phân tích không phải vòng đời dữ liệu

**Data analysis process** (quy trình phân tích dữ liệu) là chuỗi bước hướng tới việc trả lời câu hỏi và giải quyết vấn đề. Nó thường được mô tả bằng sáu bước. Đây không phải một vòng đời dữ liệu; hai khung nhìn có liên quan nhưng phục vụ mục đích khác nhau. Một dự án có thể quay lại bước trước nếu phát hiện dữ liệu chưa đủ hoặc câu hỏi cần điều chỉnh.

| Khung nhìn | Trọng tâm | Câu hỏi điển hình |
|---|---|---|
| Quy trình phân tích dữ liệu | Dùng dữ liệu để hiểu vấn đề và hỗ trợ hành động | Cần trả lời điều gì và làm gì tiếp theo? |
| Vòng đời dữ liệu | Quản lý dữ liệu trong suốt thời gian tồn tại | Dữ liệu được tạo, lưu trữ, quản lý và hủy ra sao? |

### 5.2. Sáu bước từ Ask đến Act

Các bước gồm **Ask** (Hỏi), **Prepare** (Chuẩn bị), **Process** (Xử lý), **Analyze** (Phân tích), **Share** (Chia sẻ) và **Act** (Hành động).

```mermaid
flowchart LR
A["Hỏi (Ask)"] --> B["Chuẩn bị (Prepare)"]
B --> C["Xử lý (Process)"]
C --> D["Phân tích (Analyze)"]
D --> E["Chia sẻ (Share)"]
E --> F["Hành động (Act)"]
```

Các bước giúp nhóm không bỏ qua những việc quan trọng. Tuy nhiên, thực tế có thể cần quay lại bước trước, chẳng hạn bổ sung dữ liệu sau khi nhận ra câu hỏi chưa được trả lời.

### 5.3. Ask: xác định vấn đề và kỳ vọng

Ở bước Ask, nhà phân tích làm hai việc: xác định vấn đề cần giải quyết và bảo đảm hiểu đầy đủ mong đợi của các bên liên quan. **Stakeholders** (các bên liên quan) là những người có lợi ích trong dự án, đã đầu tư thời gian hoặc nguồn lực, và quan tâm đến kết quả. Họ có thể tham gia quyết định, ảnh hưởng đến hành động và chiến lược, đồng thời có những mục tiêu cụ thể.

Xác định vấn đề nghĩa là so sánh trạng thái hiện tại với trạng thái lý tưởng. Khoảng cách giữa hai trạng thái cho thấy trở ngại cần loại bỏ hoặc điều gì cần khắc phục. Ví dụ, sân vận động muốn người hâm mộ đến chỗ ngồi nhanh hơn; trở ngại có thể là thời gian chờ tại hàng vé. Nhà phân tích cần giao tiếp với các bên liên quan trong suốt dự án để hiểu kỳ vọng và giữ công việc đi đúng hướng.

### 5.4. Prepare: tìm và chọn dữ liệu

Ở bước Prepare, nhà phân tích xác định nơi thu thập, cách lưu trữ và loại dữ liệu cần cho phân tích. Dữ liệu có thể là định lượng, như thời lượng chờ được đo bằng phút, hoặc định tính, như ý kiến của người hâm mộ. Có thể thu thập dữ liệu mới hoặc sử dụng dữ liệu sẵn có. Việc chọn loại dữ liệu phụ thuộc vào vấn đề cần giải quyết.

Dữ liệu nên khách quan, không thiên vị và phù hợp với câu hỏi. Cần cân nhắc dữ liệu có đại diện cho nhóm cần tìm hiểu hay không, cách thu thập có làm một số tiếng nói bị bỏ sót không, và dữ liệu có thể được sử dụng hợp lệ cho mục đích dự án không.

### 5.5. Process: làm sạch và chuẩn bị dữ liệu

**Data cleaning** (làm sạch dữ liệu) là tìm và sửa hoặc loại bỏ lỗi, sai sót có thể cản trở kết quả. Nhà phân tích có thể chuyển dữ liệu sang định dạng hữu ích hơn, kết hợp hai hay nhiều tập dữ liệu để có thông tin đầy đủ hơn, và kiểm tra lỗi đánh máy, dữ liệu thiếu, định dạng không nhất quán.

**Outliers** (giá trị ngoại lai) là những điểm nằm đáng kể ngoài mẫu hình chung và có khả năng làm lệch thông tin. Chúng cần được kiểm tra; không nên mặc định xóa mọi giá trị ngoại lai, vì đôi khi đó là sự kiện thật và quan trọng. Sau khi làm sạch, hãy xác minh dữ liệu đầy đủ và chính xác, đồng thời chia sẻ cách làm sạch với các bên liên quan để họ hiểu các thay đổi.

### 5.6. Analyze: tìm kết luận hữu ích

Ở bước Analyze, nhà phân tích dùng công cụ để chuyển đổi và sắp xếp thông tin, tìm kết luận hữu ích, đưa ra dự đoán và hỗ trợ quyết định dựa trên dữ liệu. Bảng tính và **SQL** (ngôn ngữ truy vấn cấu trúc) là những công cụ có thể dùng để làm việc với dữ liệu. **R** là một ngôn ngữ lập trình phổ biến để thao tác dữ liệu, tính toán và trực quan hóa.

Phân tích cần khách quan. Dữ liệu giúp kiểm tra giả thuyết, nhưng không nên ép dữ liệu xác nhận điều mình muốn tin. Diễn giải cũng cần gắn với câu hỏi ban đầu và giới hạn của dữ liệu.

### 5.7. Share và Act: truyền đạt rồi áp dụng

Ở bước Share, nhà phân tích diễn giải kết quả và chia sẻ với người khác để các bên liên quan có thể ra quyết định dựa trên dữ liệu. Trực quan hóa giúp con số dễ nhìn thấy và khái niệm phức tạp dễ hiểu hơn. Biểu đồ cần phù hợp với thông điệp, có nhãn rõ và không làm sai lệch quy mô hay bối cảnh.

Ở bước Act, tổ chức áp dụng kết quả phân tích vào thực tế để giải quyết vấn đề. Hành động có thể là thử nghiệm một thay đổi, phân bổ nguồn lực hoặc điều chỉnh quy trình. Kết quả cần được theo dõi để biết hành động có tạo ra cải thiện như kỳ vọng hay không.

## 6. Giải thích chi tiết

Sáu bước tạo một đường đi từ nhu cầu đến quyết định, nhưng chất lượng các bước phụ thuộc lẫn nhau. Nếu ở Ask ta hiểu sai vấn đề, phân tích chính xác vẫn có thể trả lời nhầm câu hỏi. Nếu Prepare chọn dữ liệu không phù hợp, Process không thể biến nó thành bằng chứng đáng tin. Nếu Share không giải thích rõ giới hạn, người nghe có thể diễn giải quá mức kết quả. Vì vậy, giao tiếp với các bên liên quan không chỉ diễn ra lúc đầu mà xuyên suốt dự án.

Một ví dụ khảo sát mức độ gắn kết của nhân viên cho thấy mối liên kết này. Trước hết, nhóm xác định vấn đề, mục tiêu và kỳ vọng của phân tích. Tiếp đó, nhóm chọn dữ liệu định lượng và định tính, cùng phương thức thu thập dữ liệu mới hoặc tận dụng dữ liệu sẵn có. Dữ liệu được chuẩn bị bằng cách kiểm tra tính đầy đủ, giá trị ngoại lai và định dạng. Khi phân tích, nhóm giữ cách tiếp cận khách quan để dữ liệu phản ánh điều đang xảy ra. Kết quả được trình bày cho lãnh đạo với cái nhìn tổng quan lẫn chi tiết. Cuối cùng, tổ chức dùng kết quả để đề xuất biện pháp cải thiện ở cấp tổ chức và đội nhóm.

> [!TIP] Mẹo
> Khi bắt đầu dự án, hãy viết một câu mô tả khoảng cách giữa hiện trạng và trạng thái mong muốn. Sau đó hỏi: ai cần kết quả này, họ sẽ dùng nó để quyết định điều gì?

> [!WARNING] Cảnh báo
> Giá trị ngoại lai có thể là lỗi nhập liệu, nhưng cũng có thể phản ánh một trường hợp hiếm có thật. Kiểm tra bối cảnh trước khi sửa hoặc loại bỏ; ghi lại quyết định để người khác hiểu dữ liệu đã thay đổi thế nào.

> [!NOTE] Ghi chú
> “Để dữ liệu kể câu chuyện” không có nghĩa là dữ liệu tự giải thích. Nhà phân tích vẫn phải kiểm tra chất lượng, xem xét cách thu thập, diễn giải trong bối cảnh và nói rõ điều dữ liệu chưa thể kết luận.

## 7. Ví dụ minh họa

Giả sử một sân vận động muốn giảm thời gian người hâm mộ chờ ở hàng vé để họ đến chỗ ngồi nhanh hơn. Một quy trình có thể tiến hành như sau:

1. **Ask:** Trao đổi với quản lý vận hành, nhân viên bán vé và đại diện người hâm mộ. Làm rõ “nhanh hơn” nghĩa là giảm thời gian ở khâu nào, khung giờ nào cần ưu tiên và ai sẽ quyết định thay đổi. Như vậy nhóm không nhầm mục tiêu rộng “cải thiện trải nghiệm” với vấn đề cụ thể cần phân tích.
2. **Prepare:** Chọn dữ liệu thời gian chờ theo từng hàng và khung giờ, đồng thời thu thập phản hồi định tính về nguyên nhân chậm. Xác định dữ liệu nào đã có và dữ liệu nào cần thu thập thêm. Thời lượng cung cấp bức tranh định lượng; phản hồi có thể gợi ý nguyên nhân.
3. **Process:** Kiểm tra thời gian bị thiếu, sai định dạng hoặc nhập nhầm. Nếu kết hợp dữ liệu vé với dữ liệu thời gian, thống nhất cách nhận diện hàng và khung giờ. Điều tra những thời lượng khác thường trước khi quyết định giữ hay loại bỏ.
4. **Analyze:** So sánh thời gian chờ theo hàng và khung giờ, rồi đối chiếu với phản hồi. Tách kết luận quan sát được khỏi giả thuyết về nguyên nhân; dữ liệu có thể chỉ ra nơi chờ lâu nhưng chưa chứng minh nguyên nhân nếu chưa kiểm tra thêm.
5. **Share:** Trình bày biểu đồ dễ đọc, kèm giải thích cách đo và giới hạn dữ liệu. Người ra quyết định cần thấy khu vực cần chú ý và hiểu mức độ chắc chắn của kết luận.
6. **Act:** Đề xuất thử một thay đổi vận hành phù hợp với phát hiện, sau đó theo dõi thời gian chờ và phản hồi để đánh giá. Hành động cần gắn với kết quả đo được để biết có nên duy trì hoặc điều chỉnh.

## 8. Thực hành

Một nhóm nhân sự muốn hiểu mức độ gắn kết của nhân viên và đề xuất cải thiện. Hãy tự viết kế hoạch ngắn theo sáu bước. Nêu ít nhất một bên liên quan, một loại dữ liệu định lượng, một loại dữ liệu định tính, cách kiểm tra dữ liệu và cách chia sẻ kết quả.

- [ ] Viết câu hỏi hoặc vấn đề cần giải quyết và trạng thái mong muốn.
- [ ] Liệt kê người có lợi ích hoặc ảnh hưởng đến quyết định.
- [ ] Chọn dữ liệu và cách thu thập phù hợp.
- [ ] Nêu cách xử lý dữ liệu thiếu, không nhất quán và giá trị ngoại lai.
- [ ] Mô tả phân tích và hình thức trực quan hóa dự kiến.
- [ ] Đề xuất hành động có thể xem xét dựa trên kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu trả lời hợp lý có thể xác định vấn đề là nhóm chưa hiểu yếu tố nào ảnh hưởng đến mức độ gắn kết. Bên liên quan gồm nhân viên, nhóm nhân sự và lãnh đạo có quyền quyết định biện pháp cải thiện. Dữ liệu định lượng có thể là câu trả lời theo thang đo trong khảo sát; dữ liệu định tính có thể là ý kiến mở. Nhóm kiểm tra câu trả lời thiếu, định dạng không thống nhất và điểm bất thường, đồng thời xem xét lý do trước khi loại bỏ. Sau đó, nhóm tổng hợp xu hướng, trình bày bằng biểu đồ kèm chủ đề từ phản hồi và nêu giới hạn khảo sát. Lãnh đạo có thể chọn một biện pháp phù hợp để thử ở cấp đội nhóm, rồi theo dõi phản hồi tiếp theo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm quy trình phân tích với vòng đời dữ liệu** — quy trình phân tích dẫn từ câu hỏi đến hành động; vòng đời mô tả cách dữ liệu được quản lý qua thời gian.
- **Nhầm bên liên quan với người trực tiếp phân tích** — bên liên quan là người có lợi ích, đầu tư nguồn lực hoặc ảnh hưởng đến quyết định; họ không nhất thiết là nhà phân tích.
- **Nhầm giá trị ngoại lai với dữ liệu chắc chắn sai** — điểm khác thường cần điều tra, không tự động bị xóa.
- **Nhầm chia sẻ với hành động** — chia sẻ giúp người khác hiểu kết quả; hành động là áp dụng phân tích để giải quyết vấn đề.

## 10. Giải thích bằng lời của bạn

1. Vì sao quy trình phân tích dữ liệu không phải là một vòng đời?
2. Hãy giải thích hai nhiệm vụ quan trọng của bước Ask bằng một ví dụ.
3. Bạn sẽ kiểm tra điều gì trước khi quyết định xử lý một giá trị ngoại lai?
4. Vì sao dự án cần cả bước Share lẫn Act?

## 11. Câu hỏi ôn tập

### Câu 1

Một nhà phân tích mới xác định vấn đề cần giải quyết và xác nhận rằng mình hiểu kỳ vọng của các bên liên quan. Người đó đang ở bước nào?

A. Ask  
B. Prepare  
C. Analyze  
D. Share  

**Đáp án:** A. **Giải thích:** Ask gồm xác định vấn đề và làm rõ kỳ vọng. Prepare chọn, thu thập dữ liệu; Analyze tìm kết luận; Share trình bày kết quả.

### Câu 2

Thuật ngữ nào chỉ những người đầu tư thời gian hoặc nguồn lực vào dự án và quan tâm đến kết quả?

A. Nhà thiết kế dữ liệu  
B. Nhà phân tích dữ liệu  
C. Các bên liên quan  
D. Chuyên gia lĩnh vực  

**Đáp án:** C. **Giải thích:** Các bên liên quan có lợi ích trong dự án và quan tâm đến kết quả. Nhà phân tích làm công việc phân tích; chuyên gia lĩnh vực có hiểu biết chuyên môn nhưng không nhất thiết là bên liên quan duy nhất.

### Câu 3

Nhà phân tích có thể loại bỏ giá trị ngoại lai, tức các điểm nằm đáng kể ngoài mẫu hình chung và có thể làm lệch thông tin, ở bước nào?

A. Ask  
B. Process  
C. Share  
D. Act  

**Đáp án:** B. **Giải thích:** Process bao gồm làm sạch, kiểm tra và chuẩn bị dữ liệu. Ask xác định vấn đề; Share truyền đạt kết quả; Act áp dụng phân tích.

### Câu 4

Bước nào thường bao gồm tạo hình ảnh trực quan để giúp người khác hiểu các con số và khái niệm phức tạp?

A. Act  
B. Prepare  
C. Ask  
D. Share  

**Đáp án:** D. **Giải thích:** Share diễn giải và truyền đạt kết quả; trực quan hóa hỗ trợ người xem hiểu thông tin. Các bước còn lại phục vụ xác định câu hỏi, chuẩn bị dữ liệu hoặc áp dụng kết quả.

### Câu 5

Phát biểu nào phân biệt đúng quy trình phân tích dữ liệu và vòng đời dữ liệu?

A. Quy trình phân tích hướng tới trả lời câu hỏi và hỗ trợ hành động; vòng đời tập trung quản lý dữ liệu qua thời gian.  
B. Hai khái niệm là hai tên gọi cho cùng một chuỗi công việc.  
C. Vòng đời dữ liệu chỉ bắt đầu sau khi đã chia sẻ kết quả.  
D. Quy trình phân tích chỉ gồm thu thập và lưu trữ dữ liệu.  

**Đáp án:** A. **Giải thích:** Hai khung nhìn liên quan nhưng có trọng tâm khác nhau. Quy trình phân tích dẫn từ câu hỏi đến hành động; vòng đời theo dõi việc quản lý dữ liệu từ lúc hình thành đến các giai đoạn sau.

### Câu 6

Vì sao không nên tự động loại bỏ mọi giá trị ngoại lai? (chọn nhiều)

A. Vì điểm khác thường có thể là lỗi cần kiểm tra.  
B. Vì điểm khác thường luôn là bằng chứng dữ liệu sai.  
C. Vì điểm khác thường có thể là trường hợp hiếm nhưng có thật.  
D. Vì việc xử lý cần dựa trên bối cảnh và được ghi lại.  

**Đáp án:** A, C, D. **Giải thích:** Giá trị ngoại lai có thể do lỗi hoặc phản ánh một trường hợp thực tế; cần điều tra và ghi lại quyết định. B sai vì khẳng định mọi điểm khác thường đều sai.

### Câu 7

Dữ liệu phải được khách quan và không thiên vị chỉ ở bước Analyze, còn bước Prepare không cần cân nhắc điều đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chất lượng và tính công bằng cần được cân nhắc ngay khi chọn, thu thập dữ liệu ở Prepare và tiếp tục duy trì trong phân tích. Không thể đợi đến Analyze mới quan tâm.

### Câu 8

Một nhà phân tích đã tìm thấy mẫu hình trong dữ liệu. Hãy nêu hai điều cần làm khi chia sẻ kết quả để giúp bên liên quan đưa ra quyết định phù hợp.

**Đáp án:** Cần diễn giải mẫu hình trong bối cảnh câu hỏi, trình bày bằng hình thức dễ hiểu như trực quan hóa phù hợp, đồng thời nêu giới hạn của dữ liệu để người nghe không kết luận quá mức.

## 12. Tóm tắt kiến thức

- Quy trình phân tích dữ liệu không phải vòng đời dữ liệu; nó tập trung vào việc trả lời câu hỏi và hỗ trợ giải quyết vấn đề.
- Sáu bước là Ask, Prepare, Process, Analyze, Share và Act; công việc có thể quay lại bước trước khi cần.
- Ask làm rõ vấn đề và kỳ vọng của các bên liên quan; Prepare chọn dữ liệu phù hợp, khách quan.
- Process làm sạch, chuyển đổi, kết hợp và kiểm tra dữ liệu; giá trị ngoại lai cần được điều tra trước khi xử lý.
- Analyze rút ra kết luận bằng công cụ phù hợp; Share truyền đạt rõ ràng bằng trực quan hóa; Act áp dụng kết quả vào thực tế.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Hộp công cụ: bảng tính, cơ sở dữ liệu với SQL và trực quan hóa](./04-hop-cong-cu-bang-tinh-co-so-du-lieu-va-truc-quan-hoa.md) để tìm hiểu những công cụ thường được dùng trong các bước phân tích.
