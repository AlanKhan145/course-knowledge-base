---
id: "gai-ess--02"
title: "Công cụ AI, học máy và dữ liệu huấn luyện"
description: "Giải thích cách công cụ AI sử dụng học máy và dữ liệu huấn luyện, đồng thời nhận biết dữ liệu kém hoặc mất cân bằng có thể làm sai lệch kết quả."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "hoc-may", "du-lieu-huan-luyen"]
objectives:
  - "Giải thích công cụ AI và nêu ví dụ trong đời sống, công việc."
  - "Mô tả mối quan hệ giữa AI, học máy và dữ liệu huấn luyện."
  - "Phân tích cách chất lượng và tính cân bằng của dữ liệu ảnh hưởng đến dự đoán."
  - "Thiết kế bằng lời một bộ ví dụ huấn luyện và chỉ ra nguy cơ thiên lệch."
prerequisites:
  - "AI là gì và vì sao AI thay đổi cách làm việc"
assessment: true
---

# Công cụ AI, học máy và dữ liệu huấn luyện

> [!SUMMARY] Tóm tắt nhanh
> Công cụ AI hỗ trợ hoặc tự động hóa công việc bằng cách xử lý dữ liệu để đưa ra gợi ý, phân loại hay dự đoán. Hiểu dữ liệu đã dùng để huấn luyện giúp bạn biết kết quả có thể hữu ích ở đâu và cần kiểm tra điều gì.

## 1. Tổng quan

Bạn có thể bắt gặp AI khi xem video, tìm đường hoặc dịch một cuộc trò chuyện. Những ứng dụng ấy không phải phép màu: phía sau công cụ là phần mềm được thiết kế để nhận thông tin đầu vào và tạo ra kết quả có ích. Một cách phổ biến để xây dựng năng lực đó là học máy, trong đó máy phân tích các ví dụ từ dữ liệu. Bài này nối khái niệm AI với cách công cụ học từ dữ liệu, trước khi bài tiếp theo tập trung vào AI tạo sinh, giới hạn và sự giám sát của con người.

## 2. Mục tiêu học tập

- [ ] Giải thích công cụ AI và nêu ví dụ trong đời sống, công việc.
- [ ] Mô tả mối quan hệ giữa AI, học máy và dữ liệu huấn luyện.
- [ ] Phân tích cách chất lượng và tính cân bằng của dữ liệu ảnh hưởng đến dự đoán.
- [ ] Thiết kế bằng lời một bộ ví dụ huấn luyện và chỉ ra nguy cơ thiên lệch.

## 3. Kiến thức cần chuẩn bị

Đọc lại [AI là gì và vì sao AI thay đổi cách làm việc](./01-ai-la-gi-va-vi-sao-ai-thay-doi-cach-lam-viec.md). Hai ý cần nhớ: AI là lĩnh vực rộng về các hệ thống thực hiện nhiệm vụ thường cần năng lực trí tuệ; một ứng dụng AI cụ thể được dùng qua phần mềm hoặc dịch vụ mà bạn tương tác.

## 4. Thử đoán trước

1. Vì sao một nền tảng phát video có thể gợi ý nội dung khác nhau cho mỗi người?
2. Nếu máy được học từ rất ít ảnh táo xanh, điều gì có thể xảy ra khi nó gặp táo đỏ?
3. Khi một công cụ phân loại sai, có phải lúc nào lỗi cũng nằm ở cách người dùng thao tác không?

## 5. Kiến thức cốt lõi

### 5.1. Công cụ AI trong đời sống

**AI tool** (công cụ AI) là phần mềm được điều khiển bởi AI để tự động hóa một việc hoặc hỗ trợ người dùng thực hiện việc đó. Công cụ nhận dữ liệu đầu vào, xử lý theo cách đã được xây dựng, rồi tạo kết quả như gợi ý, bản dịch hoặc dự đoán. Người dùng không nhất thiết nhìn thấy quá trình xử lý bên trong.

Ví dụ, hệ thống GPS có thể gợi ý tuyến đường nhanh dựa trên thông tin liên quan đến hành trình. Hệ thống dịch thuật có thể dịch cuộc trò chuyện theo thời gian thực. Trên nền tảng phát trực tuyến, hệ thống gợi ý có thể đưa ra video phù hợp với sở thích người dùng. Netflix và YouTube sử dụng AI để cải thiện trải nghiệm qua hệ thống gợi ý theo tài liệu khóa học của Google. Gợi ý là đề xuất để cân nhắc, không phải bằng chứng rằng nội dung chắc chắn phù hợp.

Trong công ty, AI có thể đơn giản hóa quy trình, tiết kiệm thời gian và góp phần nâng cao chất lượng sản phẩm hoặc dịch vụ. Chẳng hạn, một nhóm có thể dùng công cụ để sắp xếp yêu cầu hỗ trợ theo chủ đề, sau đó nhân viên xem lại các trường hợp cần xử lý. Giá trị thực tế tùy thuộc vào nhiệm vụ, dữ liệu và cách con người đưa kết quả vào quy trình.

### 5.2. Học máy và dữ liệu huấn luyện

**Machine learning (ML)** (học máy) là một nhánh của AI. ML giúp máy tính phân tích dữ liệu để đưa ra quyết định hoặc dự đoán. Thay vì viết sẵn mọi tình huống và phản ứng bằng các quy tắc riêng lẻ, người xây dựng cung cấp các ví dụ để hệ thống nhận ra những mẫu có liên quan.

**Training data** (dữ liệu huấn luyện) là tập hợp ví dụ dùng để dạy hệ thống. Mỗi ví dụ có thể thể hiện một tình huống và cách phản ứng mong muốn. Ví dụ nhận diện táo qua hình ảnh: các hình ảnh được gắn nhãn “táo” giúp hệ thống học một số đặc điểm thường gặp. Khi nhận ảnh mới, hệ thống có thể dự đoán ảnh đó có phải táo hay không. Nó không hiểu trái cây theo cách con người hiểu; nó tìm mẫu trong dữ liệu đã học.

| Khái niệm | Nghĩa | Ví dụ |
|---|---|---|
| Công cụ AI | Phần mềm dùng AI để hỗ trợ hoặc tự động hóa | GPS gợi ý tuyến đường nhanh |
| Học máy (ML) | Nhánh AI phân tích dữ liệu để quyết định hoặc dự đoán | Hệ thống học mẫu từ ảnh đã gắn nhãn |
| Dữ liệu huấn luyện | Ví dụ cung cấp để hệ thống học mẫu | Ảnh táo kèm nhãn “táo” |
| Dự đoán | Kết quả hệ thống đưa ra khi xử lý trường hợp mới | Đánh giá một ảnh mới có thể là táo |

Luồng khái quát:

```mermaid
flowchart LR
    A["Dữ liệu huấn luyện"] --> B["Học máy"]
    B --> C["Công cụ AI"]
    C --> D["Dự đoán"]
```

### 5.3. Dữ liệu tốt và dữ liệu thiên lệch

Độ chính xác của kết quả phụ thuộc vào chất lượng và tính phù hợp của dữ liệu huấn luyện. Dữ liệu cần đại diện đủ tốt cho những trường hợp mà công cụ sẽ gặp. Nếu ví dụ thiếu, sai nhãn hoặc khác xa tình huống sử dụng, dự đoán có thể không đáng tin cậy.

**Bias** (thiên lệch) trong dữ liệu xảy ra khi các ví dụ không cân bằng hoặc không đại diện. Ví dụ, nếu hệ thống nhận diện táo chỉ học từ ảnh táo xanh chụp trên nền sáng, nó có thể gặp khó khi phân loại táo đỏ hoặc ảnh chụp trong điều kiện khác. Dữ liệu mất cân bằng có thể làm kết quả sai lệch. Khi công cụ phân loại sai, nhân viên có thể phải làm lại, hoặc tổ chức lãng phí tài nguyên vì hành động dựa trên phân loại đó.

Học máy là phần quan trọng trong phát triển AI và có tiềm năng ứng dụng rộng. Tuy vậy, tiềm năng không đồng nghĩa với kết quả luôn chính xác: hệ thống chỉ có thể học từ ví dụ và mục tiêu được cung cấp, còn người dùng cần đánh giá mức phù hợp trong công việc cụ thể.

## 6. Giải thích chi tiết

Có thể hình dung huấn luyện như cho người mới xem các mẫu đã phân loại để họ học cách nhận biết điểm chung. So sánh này chỉ để dễ hình dung: máy học mẫu từ dữ liệu, không có trải nghiệm hay hiểu biết đời sống như con người. Chất lượng mẫu vì thế ảnh hưởng trực tiếp đến thứ mà hệ thống có thể nhận ra.

Khi xem xét một công cụ phân loại, hãy hỏi: dữ liệu có liên quan đến nhiệm vụ không; có đủ đa dạng so với trường hợp thực tế không; nhãn có hợp lý không; nếu hệ thống sai thì hậu quả và chi phí sửa sai là gì? Đây là các câu hỏi thực dụng cho người đi làm, không yêu cầu lập trình hay toán.

> [!TIP] Kiểm tra mẫu
> Trước khi tin một dự đoán, hãy nghĩ đến những trường hợp thực tế khác với ví dụ quen thuộc: màu sắc, góc nhìn, cách diễn đạt hoặc điều kiện sử dụng. Những khác biệt đó có thể làm lộ phần dữ liệu còn thiếu.

> [!WARNING] Đừng khái quát vội
> Một kết quả đúng ở vài ví dụ không chứng minh công cụ sẽ đúng với mọi trường hợp. Nếu dữ liệu huấn luyện hẹp hoặc thiên lệch, lỗi có thể lặp lại theo cùng một hướng.

> [!NOTE] Vai trò của con người
> Dự đoán có thể giúp sàng lọc nhanh, nhưng quyết định sử dụng kết quả cần xét mục tiêu công việc và độ tin cậy cần thiết. Với trường hợp ảnh hưởng lớn đến khách hàng hoặc nguồn lực, hãy có bước rà soát phù hợp.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn phân loại ảnh hàng hóa thành “táo” và “cam” để nhân viên sắp xếp danh mục nhanh hơn.

1. **Xác định nhiệm vụ.** Kết quả cần là một trong hai nhãn, không phải đánh giá chất lượng trái cây. Giới hạn rõ giúp biết ví dụ nào cần thu thập.
2. **Tạo các ví dụ huấn luyện.** Nhóm tập hợp ảnh táo và cam, gắn nhãn đúng cho từng ảnh. Cần có nhiều hình dạng, màu sắc, kích thước và góc chụp khác nhau để phản ánh hàng hóa thực tế.
3. **Xem xét độ cân bằng.** Nếu phần lớn ảnh là táo đỏ trên nền trắng, còn cam chỉ có vài ảnh chụp nền tối, hệ thống có thể học nhầm rằng màu nền là dấu hiệu của loại quả. Đây là nguy cơ thiên lệch từ dữ liệu.
4. **Thử với ảnh mới và rà soát.** Nhân viên xem một số phân loại trong điều kiện chụp thường gặp. Nếu cam bị nhầm thành táo, nhóm kiểm tra lại ảnh, nhãn và các trường hợp còn thiếu rồi điều chỉnh dữ liệu hoặc quy trình.
5. **Dùng kết quả đúng vai trò.** Công cụ có thể hỗ trợ sắp xếp ban đầu; nhân viên vẫn xử lý các ảnh chưa rõ. Cách này giảm việc lặp lại mà không coi dự đoán là quyết định bất khả sai.

## 8. Thực hành

Thiết kế bằng lời một bộ ví dụ huấn luyện để máy phân biệt hai loại đồ vật, chẳng hạn cốc và chai. Không cần lập trình. Viết rõ nhãn, loại ví dụ và cách kiểm tra nguy cơ thiên lệch.

- [ ] Nêu hai loại đồ vật và mục tiêu phân loại.
- [ ] Mô tả ví dụ cần thu thập cho mỗi loại: hình dáng, màu sắc, góc nhìn hoặc bối cảnh.
- [ ] Chỉ ra ít nhất một cách bộ dữ liệu có thể mất cân bằng hoặc thiên lệch.
- [ ] Đề xuất cách bổ sung ví dụ và cách con người rà soát dự đoán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giả sử nhóm muốn phân biệt cốc và chai từ ảnh. Có thể thu thập ảnh của cả hai loại với nhiều màu sắc, kích thước, góc chụp và phông nền, rồi gắn nhãn đúng. Nếu ảnh cốc luôn đặt trên bàn còn ảnh chai luôn chụp ngoài trời, hệ thống có thể dựa vào nền thay vì hình dáng đồ vật. Bổ sung ảnh chụp hai loại trong các bối cảnh tương tự sẽ giảm điểm lệch đó. Sau đó nhân viên thử phân loại ảnh mới, kiểm tra các trường hợp nhầm và sửa nhãn hoặc bổ sung ví dụ khi cần.

</details>

## 9. Những lỗi thường gặp

- **Nhầm công cụ AI với AI nói chung** — công cụ là phần mềm cụ thể để người dùng thực hiện nhiệm vụ; AI là lĩnh vực rộng hơn.
- **Nhầm học máy với toàn bộ AI** — ML là một nhánh quan trọng của AI, không phải tên gọi cho mọi phương pháp AI.
- **Nhầm nhiều dữ liệu với dữ liệu phù hợp** — số lượng không thay thế được tính chính xác, liên quan và đa dạng của ví dụ.
- **Nhầm dự đoán với quyết định chắc chắn** — dự đoán là kết quả từ mẫu đã học, có thể sai và cần được kiểm tra theo bối cảnh.

## 10. Giải thích bằng lời của bạn

1. Công cụ AI là gì và bạn đã gặp công cụ nào trong đời sống hoặc công việc?
2. Dữ liệu huấn luyện cung cấp cho hệ thống điều gì?
3. Dữ liệu mất cân bằng có thể làm kết quả phân loại sai theo cách nào?
4. Bạn sẽ kiểm tra điều gì trước khi đưa dự đoán của công cụ vào quy trình?

## 11. Câu hỏi ôn tập

### Câu 1

Công cụ AI được hiểu phù hợp nhất là gì?

A. Một bộ dữ liệu dùng riêng để lưu mọi câu trả lời của người dùng  
B. Phần mềm dùng AI để hỗ trợ người dùng hoặc tự động hóa nhiệm vụ  
C. Một thiết bị chỉ thực hiện phép tính số học  
D. Một quy trình không cần dữ liệu đầu vào  

**Đáp án:** B. **Giải thích:** Công cụ AI là phần mềm hỗ trợ hoặc tự động hóa nhiệm vụ bằng AI. Các lựa chọn còn lại mô tả dữ liệu, thiết bị hay quy trình không phù hợp với định nghĩa.

### Câu 2

Vai trò của dữ liệu huấn luyện trong học máy là gì?

A. Cung cấp ví dụ về tình huống và cách phản ứng để hệ thống học mẫu  
B. Bảo đảm mọi dự đoán tương lai đều chính xác  
C. Thay thế hoàn toàn việc xác định nhiệm vụ cần giải quyết  
D. Chỉ lưu kết quả sau khi công cụ đã đưa ra dự đoán  

**Đáp án:** A. **Giải thích:** Dữ liệu huấn luyện cung cấp ví dụ để hệ thống phân tích và học mẫu. Dữ liệu không thể bảo đảm chính xác tuyệt đối hay tự xác định mục tiêu.

### Câu 3

Giả sử một nhóm chỉ đưa ảnh táo xanh trên nền sáng vào bộ ví dụ huấn luyện. Hệ thống có thể gặp khó khăn gì?

A. Không thể nhận bất kỳ dữ liệu hình ảnh nào  
B. Chắc chắn phân loại mọi loại quả thành cam  
C. Có thể phân loại kém ảnh táo đỏ hoặc ảnh trong điều kiện khác  
D. Tự động biết thêm các loại táo chưa có trong ví dụ  

**Đáp án:** C. **Giải thích:** Ví dụ hẹp có thể khiến hệ thống khó xử lý trường hợp khác màu sắc hoặc điều kiện chụp. Các lựa chọn khác khẳng định kết quả không có căn cứ.

### Câu 4

Điều nào có thể góp phần làm dữ liệu huấn luyện thiên lệch? (chọn nhiều)

A. Các nhóm trường hợp được đại diện không cân bằng  
B. Một số ví dụ được gắn nhãn sai  
C. Ví dụ phản ánh đa dạng tình huống sử dụng thực tế  
D. Ví dụ có liên quan trực tiếp đến nhiệm vụ cần làm  

**Đáp án:** A, B. **Giải thích:** Mất cân bằng và nhãn sai có thể làm hệ thống học mẫu lệch. Tính đa dạng và liên quan thường giúp dữ liệu phù hợp hơn.

### Câu 5

Đúng hay sai: Một công cụ phân loại đúng vài ví dụ chứng minh rằng dự đoán của nó luôn đúng với mọi tình huống.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một vài ví dụ không đại diện cho mọi tình huống. Chất lượng, độ đa dạng của dữ liệu và bối cảnh sử dụng đều ảnh hưởng kết quả.

### Câu 6

Giả sử một cửa hàng dùng hệ thống phân loại ảnh để hỗ trợ sắp xếp hàng. Khi ảnh cam thường bị gắn nhãn thành táo, nhóm nên làm gì trước?

A. Bỏ qua mọi dự đoán sai vì hệ thống đã được huấn luyện  
B. Kiểm tra ví dụ, nhãn và mức đại diện của dữ liệu cho hai loại quả  
C. Chỉ bổ sung thêm ảnh táo giống các ảnh đang có  
D. Để hệ thống tự đổi mục tiêu phân loại  

**Đáp án:** B. **Giải thích:** Xem lại dữ liệu, nhãn và mức cân bằng giúp xác định nguyên nhân có thể gây nhầm. Các phương án khác không xử lý đúng vấn đề dữ liệu.

### Câu 7

Vì sao học máy được xem là phần quan trọng trong phát triển AI?

**Đáp án:** Học máy giúp hệ thống phân tích dữ liệu để đưa ra quyết định hoặc dự đoán. Nhờ học từ các ví dụ, nhiều công cụ có thể hỗ trợ những nhiệm vụ như gợi ý nội dung hay phân loại ảnh; chất lượng kết quả vẫn phụ thuộc dữ liệu và cách sử dụng.

## 12. Tóm tắt kiến thức

- Công cụ AI là phần mềm dùng AI để hỗ trợ người dùng hoặc tự động hóa nhiệm vụ.
- Học máy là một nhánh của AI, phân tích dữ liệu để đưa ra quyết định hoặc dự đoán.
- Dữ liệu huấn luyện cung cấp ví dụ về tình huống và cách phản ứng, như ảnh táo có nhãn.
- Dữ liệu cần chất lượng, phù hợp và đủ đa dạng; dữ liệu mất cân bằng có thể tạo thiên lệch.
- Phân loại sai có thể khiến công việc bị làm lại và lãng phí tài nguyên; con người cần rà soát kết quả theo bối cảnh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google AI Essentials.
- Khái niệm nên tự tra cứu thêm: trí tuệ nhân tạo, học máy, dữ liệu huấn luyện, thiên lệch dữ liệu.

## 14. Bài học tiếp theo

Tiếp tục với [AI tạo sinh: cách hoạt động, hạn chế và vai trò giám sát của con người](./03-ai-tao-sinh-han-che-va-giam-sat-cua-con-nguoi.md), để hiểu cách AI tạo nội dung và vì sao cần đánh giá kết quả do hệ thống tạo ra.
