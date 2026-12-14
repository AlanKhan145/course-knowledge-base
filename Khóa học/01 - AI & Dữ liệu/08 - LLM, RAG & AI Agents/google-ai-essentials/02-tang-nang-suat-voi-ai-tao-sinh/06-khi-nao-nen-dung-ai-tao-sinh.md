---
id: "gai-ess--10"
title: "Khi nào nên và không nên dùng AI tạo sinh"
description: "Bạn sẽ đánh giá một nhiệm vụ có phù hợp với AI tạo sinh hay không và xác định cách giám sát kết quả."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "nang-suat-cong-viec", "ra-quyet-dinh"]
objectives:
  - "Giải thích vai trò của con người trong vòng lặp sử dụng AI."
  - "Liệt kê và vận dụng ba câu hỏi để cân nhắc dùng AI tạo sinh."
  - "So sánh nhiệm vụ phù hợp và chưa phù hợp với AI dựa trên sáng tạo, khả năng lặp lại và nguồn lực giám sát."
  - "Đề xuất cách kiểm tra kết quả AI trong một tình huống công việc."
prerequisites:
  - "Con người trong vòng lặp, giới hạn kiến thức và ảo giác AI"
assessment: true
---

# Khi nào nên và không nên dùng AI tạo sinh
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn cân nhắc AI tạo sinh có hữu ích cho một nhiệm vụ hay không bằng ba câu hỏi về tính sáng tạo, khả năng lặp lại và nguồn lực giám sát. Đây là công cụ suy xét, không phải luật tuyệt đối; con người vẫn chịu trách nhiệm xem xét kết quả.

## 1. Tổng quan
AI tạo sinh có thể hỗ trợ nhiều công việc, nhưng không phải nhiệm vụ nào cũng nên giao cho AI. Chọn đúng việc giúp tiết kiệm công sức mà vẫn giữ được phán đoán, giao tiếp và trách nhiệm của con người. Trong Module 2, bài này nối những hiểu biết về vai trò con người với quyết định thực tế: dùng AI ở đâu, dùng đến mức nào và ai kiểm tra. Bạn sẽ thử một khung ba câu hỏi và áp dụng nó vào các tình huống đi làm.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của con người trong vòng lặp sử dụng AI.
- [ ] Liệt kê và vận dụng ba câu hỏi để cân nhắc dùng AI tạo sinh.
- [ ] So sánh nhiệm vụ phù hợp và chưa phù hợp với AI dựa trên ba tiêu chí.
- [ ] Đề xuất cách kiểm tra kết quả AI trong một tình huống công việc.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Con người trong vòng lặp, giới hạn kiến thức và ảo giác AI](./05-con-nguoi-trong-vong-lap-va-ai-co-trach-nhiem.md). Cần nhớ rằng kết quả AI có thể cần kiểm tra, và con người phải tham gia khi đánh giá, lựa chọn hoặc sử dụng kết quả.

**Human-in-the-loop** (con người trong vòng lặp) nghĩa là con người tham gia vào quá trình dùng AI. AI không phải hệ thống hoàn toàn tự động: người dùng có thể cung cấp dữ liệu để huấn luyện, đánh giá đầu ra để cải thiện chất lượng, và tinh chỉnh cách hướng dẫn bằng lời nhắc phù hợp.

## 4. Thử đoán trước
1. Khi nào khả năng tạo nhiều phương án của AI có thể hữu ích?
2. Nếu một nhiệm vụ lặp lại nhưng không ai có thời gian kiểm tra, bạn có nên giao kết quả cho AI ngay không?
3. Việc nào trong một cuộc thương lượng cần sự hiện diện của con người?

## 5. Kiến thức cốt lõi

### 5.1. Con người giữ vai trò chủ động
Con người tham gia vào nhiều khâu. Khi huấn luyện AI, con người cung cấp dữ liệu để hệ thống học. Khi đánh giá AI, con người xem đầu ra để góp phần cải thiện chất lượng. Khi tinh chỉnh, người dùng viết lời nhắc phù hợp hơn để định hướng kết quả cho nhiệm vụ cụ thể. Những vai trò này cho thấy AI là công cụ do con người tạo ra và sử dụng; nó không tự xác định thay bạn mục tiêu nào đáng theo đuổi.

### 5.2. Ba câu hỏi trước khi dùng
Hãy hỏi: (1) Nhiệm vụ có mang tính sáng tạo không? (2) Có thể lặp lại nhiều lần để cải thiện kết quả không? (3) Có đủ nguồn lực để bảo đảm sự giám sát của con người không? Nếu cả ba câu trả lời là “Có”, AI tạo sinh có thể hữu ích. Nếu bất kỳ câu nào là “Không”, AI có thể không phù hợp với nhiệm vụ đó hoặc cần được dùng ở phạm vi hẹp hơn. Dù câu trả lời thế nào, hãy giám sát kết quả.

```mermaid
flowchart TD
A["Nhiệm vụ có tính sáng tạo?"] --> B["Có thể lặp lại để cải thiện?"]
A --> C["Chưa phù hợp hoặc cần thu hẹp cách dùng"]
B --> D["Có nguồn lực giám sát?"]
B --> C
D --> E["AI có thể hữu ích; con người kiểm tra"]
D --> C
```

Sơ đồ là cách sắp xếp suy nghĩ. Ba câu hỏi không thay thế đánh giá chuyên môn, quy trình của tổ chức hay hoàn cảnh cụ thể.

### 5.3. Đối chiếu một số nhiệm vụ
Bảng dưới đây là gợi ý để thực hành cân nhắc, không phải kết luận chung cho mọi nơi làm việc. “Có” nghĩa là tiêu chí có thể được đáp ứng nếu thiết kế nhiệm vụ hợp lý.

| Nhiệm vụ giả định | Sáng tạo? | Có thể lặp lại để cải thiện? | Có nguồn lực giám sát? | Kết luận gợi ý |
|---|---|---|---|---|
| Soạn slide giới thiệu sản phẩm | Có | Có | Có | Có thể nhờ AI đề xuất dàn ý hoặc cách diễn đạt; người phụ trách kiểm tra thông tin và thông điệp. |
| Đặt tên chiến dịch | Có | Có | Có | Có thể tạo nhiều hướng tên để nhóm chọn và điều chỉnh theo đối tượng, thương hiệu. |
| Thương lượng hợp đồng với nhà cung cấp | Có thể có phần chuẩn bị | Không dễ lặp lại theo một khuôn kết quả | Có thể có, nhưng cần người trực tiếp | Không nên giao việc thương lượng cho AI; có thể dùng AI cho việc phụ trợ đã được kiểm tra. |
| Nhập liệu hóa đơn lặp lại | Ít tính sáng tạo | Có | Có nếu có bước rà soát | Có thể cân nhắc hỗ trợ tác vụ lặp lại, nhưng cần kiểm tra các trường quan trọng. |
| An ủi đồng nghiệp đang gặp khó khăn | Không phải mục tiêu sáng tạo nội dung | Không phù hợp để lặp lại máy móc | Có người, nhưng cần tương tác thật | Người đồng nghiệp nên lắng nghe và hỗ trợ trực tiếp; AI không thay thế mối quan hệ đó. |

### 5.4. AI có thể kết nối và hỗ trợ con người
AI có tiềm năng đem lại lợi ích vì là công cụ do con người tạo ra để kết nối con người, giúp giao tiếp và tương tác dễ dàng hơn, đồng thời hỗ trợ tối ưu hóa công việc để con người phát huy tiềm năng. Chẳng hạn, AI có thể giúp chuẩn bị bản nháp để người làm việc dành thời gian cho việc trao đổi, cân nhắc và quyết định. Lợi ích phụ thuộc vào cách dùng và sự giám sát, không chỉ vào việc có dùng AI hay không.

## 6. Giải thích chi tiết
Câu hỏi về tính sáng tạo giúp nhận diện những việc cần nhiều phương án hoặc cách diễn đạt mới. AI tạo sinh có thể đưa ra bản nháp, gợi ý cấu trúc hoặc cách tiếp cận. Nhưng có yếu tố sáng tạo không đồng nghĩa phải giao toàn bộ nhiệm vụ: tiêu chí chất lượng, hiểu biết về người nhận và lựa chọn cuối cùng vẫn cần người làm việc.

Khả năng lặp lại cho phép bạn thử, xem kết quả và điều chỉnh yêu cầu. Nếu nhiệm vụ thường có cấu trúc tương tự, những lần thử tiếp theo có thể giúp làm rõ loại kết quả cần dùng. Tuy nhiên, việc lặp đi lặp lại không tự động làm đầu ra đúng hơn. Người dùng cần nhận ra điểm chưa đạt, đưa phản hồi cụ thể và kiểm tra lại.

Câu hỏi về nguồn lực giám sát thường là điều kiện quyết định. Cần có người đủ thời gian, kiến thức và quyền hạn để rà soát đầu ra trước khi dùng. Nếu không ai có thể kiểm tra, hãy cân nhắc không dùng AI cho phần có ảnh hưởng lớn, hoặc thu hẹp nhiệm vụ thành việc chuẩn bị bản nháp để người có trách nhiệm xử lý.

> [!TIP] Chia nhỏ nhiệm vụ
> Một nhiệm vụ tổng thể có thể gồm phần phù hợp và phần cần con người trực tiếp đảm nhiệm. Hãy cân nhắc giao AI một bước phụ trợ có thể kiểm tra, thay vì coi cả quy trình là một việc duy nhất.

Ví dụ thương lượng giá với nhà cung cấp nguyên liệu cho thấy giới hạn quan trọng. Thương lượng đòi hỏi giao tiếp, hiểu phản ứng của bên kia và xây dựng mối quan hệ. Những kỹ năng này được con người đảm nhiệm tốt hơn AI, nên AI không thể thay thế hoàn toàn người thương lượng. Có thể cân nhắc dùng AI cho một phần chuẩn bị, nhưng người phụ trách phải tự xác minh và tham gia trao đổi.

> [!WARNING] Đừng bỏ giám sát
> Dù ba câu hỏi đều có câu trả lời “Có”, kết quả AI vẫn cần được kiểm tra về độ chính xác và mức phù hợp trước khi sử dụng.

> [!NOTE] Khung cân nhắc
> Ba câu hỏi là công cụ cân nhắc, không phải luật tuyệt đối. Bối cảnh, hậu quả của sai sót và quy trình tại nơi làm việc có thể khiến bạn điều chỉnh cách dùng.

## 7. Ví dụ minh họa
Giả sử một nhóm nhỏ chuẩn bị slide giới thiệu sản phẩm cho khách hàng. Người phụ trách muốn biết có nên nhờ AI hỗ trợ.

1. **Xác định phần việc.** Nhóm cần dàn ý, cách giải thích các điểm chính và một bản nháp. Đây là phần có thể hưởng lợi từ nhiều cách trình bày.
2. **Trả lời câu hỏi sáng tạo.** Có. Việc sắp xếp thông tin và tìm cách diễn đạt hấp dẫn có yếu tố sáng tạo.
3. **Trả lời câu hỏi lặp lại.** Có. Người phụ trách có thể xem bản nháp, làm rõ yêu cầu về người nghe và mục tiêu, rồi yêu cầu điều chỉnh.
4. **Kiểm tra nguồn lực giám sát.** Có, nếu thành viên phụ trách hiểu sản phẩm và có thời gian đối chiếu các thông tin trong slide.
5. **Chọn phạm vi sử dụng.** AI có thể hỗ trợ lên dàn ý hoặc bản nháp. Người phụ trách kiểm tra thông tin, bỏ nội dung không phù hợp, rồi quyết định bản cuối.

Lý do: ba tiêu chí gợi ý rằng AI có thể hữu ích ở khâu tạo và chỉnh bản nháp, còn tính chính xác và lựa chọn nội dung vẫn thuộc về nhóm.

## 8. Thực hành
**Đề bài:** Giả sử bạn phụ trách chuẩn bị phản hồi cho một khách hàng đang không hài lòng. Hãy quyết định liệu có nên dùng AI tạo sinh và xác định phần việc có thể giao cho AI.

- [ ] Ghi câu trả lời cho câu hỏi nhiệm vụ có mang tính sáng tạo không.
- [ ] Ghi câu trả lời cho câu hỏi có thể lặp lại để cải thiện không.
- [ ] Ghi câu trả lời cho câu hỏi có đủ nguồn lực giám sát không.
- [ ] Chọn phần việc AI có thể hỗ trợ và phần người phụ trách phải tự làm.
- [ ] Nêu cách kiểm tra đầu ra trước khi gửi phản hồi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Có thể cân nhắc dùng AI để phác thảo vài cách diễn đạt lịch sự hoặc sắp xếp các ý cần phản hồi. Việc này có yếu tố sáng tạo và có thể lặp lại để điều chỉnh giọng điệu. Tuy nhiên, người phụ trách phải hiểu sự việc, xác minh nội dung, thể hiện sự đồng cảm phù hợp và chịu trách nhiệm về phản hồi gửi đi. Nếu không có thời gian hoặc người có thẩm quyền kiểm tra, không nên dùng bản do AI tạo làm phản hồi cuối cùng.
</details>

## 9. Những lỗi thường gặp
- **Nhầm “có sáng tạo” với “AI tự làm toàn bộ”** — sáng tạo chỉ là một tiêu chí; người dùng vẫn chọn và kiểm tra kết quả.
- **Nhầm “có thể lặp lại” với “càng lặp càng đúng”** — cần đánh giá và điều chỉnh giữa các lần thử.
- **Nhầm “có người dùng AI” với “có giám sát”** — giám sát cần người có khả năng rà soát và thời gian thực hiện.
- **Nhầm “AI không phù hợp cho toàn bộ việc” với “không thể hỗ trợ bước nào”** — hãy xem xét từng phần phụ trợ, như chuẩn bị trước một cuộc trao đổi.

## 10. Giải thích bằng lời của bạn
1. Con người tham gia vòng lặp AI bằng những cách nào?
2. Ba câu hỏi nào giúp bạn cân nhắc dùng AI tạo sinh?
3. Vì sao một câu trả lời “Không” có thể khiến bạn thu hẹp phạm vi sử dụng?
4. Trong công việc của bạn, ai sẽ kiểm tra kết quả AI và kiểm tra điều gì?

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò nào mô tả việc con người xem xét đầu ra để góp phần cải thiện chất lượng AI?

A. Cung cấp dữ liệu để AI học  
B. Đánh giá AI  
C. Tự động hóa mọi quyết định  
D. Loại bỏ nhu cầu giám sát  

**Đáp án:** B. **Giải thích:** Đánh giá AI là xem xét đầu ra để cải thiện chất lượng. Cung cấp dữ liệu thuộc vai trò huấn luyện; hai lựa chọn còn lại không mô tả vai trò con người trong vòng lặp.

### Câu 2
Điều gì cần được cân nhắc trước khi sử dụng AI tạo sinh? (chọn nhiều)

A. Nhiệm vụ có mang tính sáng tạo không?  
B. Nhiệm vụ có thể lặp lại để cải thiện kết quả không?  
C. Có nguồn lực để con người giám sát không?  
D. Có thể bỏ qua việc kiểm tra kết quả không?  

**Đáp án:** A, B, C. **Giải thích:** Ba câu hỏi đầu là khung cân nhắc. Việc giám sát luôn cần thiết, nên không được bỏ qua.

### Câu 3
Đúng hay sai: Nếu một nhiệm vụ có thể lặp lại, kết quả AI tự động trở nên chính xác mà không cần người đánh giá.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lặp lại tạo cơ hội xem xét và cải thiện, nhưng con người vẫn phải đánh giá kết quả.

### Câu 4
Giả sử một nhân viên chuẩn bị slide giới thiệu sản phẩm và có thời gian kiểm tra thông tin. Kết luận nào hợp lý nhất?

A. Không bao giờ dùng AI vì slide có nội dung công việc  
B. Giao toàn bộ nội dung và quyết định cuối cho AI  
C. Dùng AI tạo bản nháp rồi để người phụ trách kiểm tra  
D. Chỉ dùng AI nếu không cần chỉnh sửa  

**Đáp án:** C. **Giải thích:** AI có thể hỗ trợ phần sáng tạo và có thể lặp để chỉnh sửa; người phụ trách kiểm tra thông tin và quyết định bản cuối.

### Câu 5
Giả sử một người cần thương lượng giá nguyên liệu và xây dựng quan hệ lâu dài với nhà cung cấp. Vì sao AI không nên thay người đó hoàn toàn?

A. Vì nhiệm vụ không thể được chuẩn bị trước dưới bất kỳ hình thức nào  
B. Vì thương lượng cần giao tiếp và xây dựng mối quan hệ  
C. Vì AI chỉ có thể hỗ trợ công việc nhập liệu  
D. Vì con người không thể dùng AI cho việc phụ trợ  

**Đáp án:** B. **Giải thích:** Giao tiếp và xây dựng mối quan hệ là phần cốt lõi của thương lượng. AI có thể hỗ trợ một số bước chuẩn bị, nhưng không thay thế hoàn toàn người thương lượng.

### Câu 6
Kết luận nào đúng khi một trong ba câu hỏi có câu trả lời “Không”?

A. AI chắc chắn bị cấm trong mọi phần của quy trình  
B. Có thể cân nhắc AI cho phạm vi hẹp hơn hoặc không dùng cho nhiệm vụ đó  
C. Chỉ cần viết lời nhắc dài hơn là đủ  
D. Không cần xem xét nguồn lực giám sát nữa  

**Đáp án:** B. **Giải thích:** Khung này gợi ý cân nhắc lại mức độ phù hợp, không phải luật cấm tuyệt đối. Lời nhắc dài hơn không giải quyết mọi vấn đề và giám sát vẫn cần thiết.

### Câu 7
Bạn sẽ đề xuất cách dùng AI tạo sinh nào cho một nhiệm vụ lặp lại, có thể cải thiện qua thử nghiệm nhưng chưa có người được giao kiểm tra kết quả?

**Đáp án:** Tôi sẽ chưa dùng đầu ra AI như kết quả cuối cùng vì hiện chưa có nguồn lực giám sát. Tôi có thể thu hẹp thử nghiệm vào bản nháp ít rủi ro và chỉ đưa vào quy trình khi có người đủ khả năng kiểm tra.

## 12. Tóm tắt kiến thức
- AI không phải hệ thống hoàn toàn tự động; con người cung cấp dữ liệu, đánh giá đầu ra và tinh chỉnh lời nhắc.
- AI có tiềm năng kết nối và hỗ trợ con người tối ưu hóa công việc, giúp con người phát huy tiềm năng.
- Trước khi dùng, hãy hỏi về tính sáng tạo, khả năng lặp lại để cải thiện và nguồn lực giám sát.
- Cả ba câu trả lời “Có” gợi ý AI có thể hữu ích; một câu “Không” là lý do để cân nhắc lại phạm vi.
- Luôn có người kiểm tra độ chính xác và mức phù hợp; ba câu hỏi không phải luật tuyệt đối.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google AI Essentials.
- Human-in-the-loop; đánh giá AI; tinh chỉnh lời nhắc; giám sát con người.

## 14. Bài học tiếp theo
[Ôn tập Module 2: thuật ngữ và đề kiểm tra](./07-on-tap-module-2.md) giúp bạn củng cố các khái niệm và tự kiểm tra cách vận dụng chúng.
