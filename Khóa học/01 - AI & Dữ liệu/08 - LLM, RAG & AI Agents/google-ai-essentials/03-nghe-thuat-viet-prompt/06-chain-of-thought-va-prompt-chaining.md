---
id: "gai-ess--17"
title: "Chain-of-thought và prompt chaining"
description: "Phân biệt và vận dụng cách yêu cầu AI xử lý nhiệm vụ theo bước hoặc qua chuỗi lời nhắc có kiểm tra."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "chain-of-thought", "prompt-chaining"]
objectives:
  - "Giải thích chain-of-thought prompting và prompt chaining."
  - "So sánh mục đích, cách dùng và rủi ro của hai kỹ thuật."
  - "Thiết kế chuỗi lời nhắc có checkpoint cho một nhiệm vụ công việc."
  - "Đánh giá và điều chỉnh đầu ra trung gian trước khi tiếp tục."
prerequisites:
  - "Zero-shot, one-shot và few-shot prompting"
assessment: true
---

# Chain-of-thought và prompt chaining
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chọn giữa yêu cầu AI xử lý một nhiệm vụ theo các bước và nối nhiều lời nhắc để tạo kết quả dần dần. Việc chia nhỏ giúp công việc dễ theo dõi, nhưng bạn vẫn cần kiểm tra từng kết quả và giữ mục tiêu rõ ràng.

## 1. Tổng quan
Một yêu cầu đơn giản thường có thể xử lý bằng một lời nhắc. Với việc cần phân tích, lập kế hoạch hoặc tạo tài liệu nhiều phần, một câu trả lời duy nhất có thể thiếu cấu trúc hoặc bỏ sót bước. **Chain-of-thought prompting** và **prompt chaining** là hai cách tổ chức việc tương tác với AI theo từng bước. Chúng nằm sau các kỹ thuật zero-shot, one-shot và few-shot prompting, nơi bạn đã học cách cung cấp chỉ dẫn và ví dụ. Bài này tập trung vào cách chia nhiệm vụ, kiểm tra tiến độ và điều chỉnh hướng làm việc.

## 2. Mục tiêu học tập
- [ ] Giải thích chain-of-thought prompting và prompt chaining.
- [ ] So sánh mục đích, cách dùng và rủi ro của hai kỹ thuật.
- [ ] Thiết kế chuỗi lời nhắc có checkpoint cho một nhiệm vụ công việc.
- [ ] Đánh giá và điều chỉnh đầu ra trung gian trước khi tiếp tục.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Zero-shot, one-shot và few-shot prompting](./05-zero-shot-one-shot-few-shot.md). Hãy nhớ rằng prompt là chỉ dẫn bạn đưa cho AI, còn đầu ra là nội dung AI phản hồi. Một lời nhắc cụ thể về mục tiêu và bối cảnh giúp kết quả phù hợp hơn.

## 4. Thử đoán trước
1. Khi nào yêu cầu AI xử lý công việc theo từng bước có ích hơn một câu trả lời ngắn?
2. Nếu bước đầu trong một chuỗi lời nhắc có sai sót, điều gì có thể xảy ra ở bước sau?
3. Cách nào giúp phát hiện chuỗi đang đi lệch mục tiêu?

## 5. Kiến thức cốt lõi

### 5.1. Chain-of-thought prompting là gì?
**Chain-of-thought prompting** (nhắc AI trình bày quá trình theo từng bước) là cách yêu cầu AI phân rã một nhiệm vụ phức tạp thành những phần dễ quản lý. Thay vì chỉ yêu cầu kết luận, bạn có thể đề nghị AI giải thích lý do hoặc lần lượt xử lý các khía cạnh. Mục tiêu là nhận câu trả lời rõ ràng, có hệ thống, để người dùng hiểu các điểm cần xem xét.

Cách yêu cầu thường gồm những cụm như “Hãy giải thích lý do của bạn” hoặc “Hãy làm từng bước một”. Những chỉ dẫn này định hướng kiểu trình bày. Chúng không bảo đảm mọi bước đều đúng, cũng không thay thế việc kiểm chứng. Hãy xem phần giải thích như một bản trình bày cần đánh giá, không phải bằng chứng tự thân rằng kết luận chính xác.

### 5.2. Lợi ích và phạm vi sử dụng
Cách làm theo bước có thể tăng tính minh bạch vì AI nêu các lý do và điểm cân nhắc thay vì chỉ đưa kết luận. Người đọc có thêm cơ sở để xem xét logic, phát hiện chỗ thiếu hoặc yêu cầu điều chỉnh. Nó có thể hỗ trợ độ chính xác bằng cách làm rõ các bước cần thực hiện, nhưng bản thân lời giải thích không bảo đảm giảm lỗi trong mọi trường hợp.

Khi các phần công việc được trình bày riêng, bạn cũng dễ kiểm chứng kết quả hơn: có thể theo dõi, hỏi lại hoặc sửa một phần trước khi dùng. Cách này phù hợp với phân tích dữ liệu, lập kế hoạch và viết nội dung chuyên sâu, đặc biệt khi tiêu chí và dữ liệu đầu vào được nêu rõ. Với quyết định quan trọng, vẫn cần đối chiếu thông tin và chịu trách nhiệm về lựa chọn cuối cùng.

### 5.3. Prompt chaining là gì?
**Prompt chaining** (nối chuỗi lời nhắc) là phương pháp liên kết nhiều lời nhắc thành một chuỗi logic để xử lý nhiệm vụ phức tạp. Mỗi lời nhắc đảm nhiệm một phần. Đầu ra ở bước trước trở thành đầu vào cho bước sau, sau khi bạn xem xét và quyết định có sử dụng hay không. Nhờ đó, kết quả được xây dựng dần thay vì yêu cầu AI hoàn tất mọi thứ trong một lần.

Quy trình cơ bản có ba bước: phân tích mục tiêu và chia thành các phần hợp lý; viết lời nhắc đầu tiên để xử lý phần mở đầu; rồi chuyển đầu ra phù hợp sang lời nhắc tiếp theo. Chuỗi có thể gồm các bước như tạo đề cương, phát triển nội dung và rà soát. Người dùng vẫn là người điều phối giữa các bước.

### 5.4. So sánh hai kỹ thuật
| Tiêu chí | Chain-of-thought prompting | Prompt chaining |
|---|---|---|
| Số lời nhắc | Thường là một lời nhắc yêu cầu trình bày theo bước | Nhiều lời nhắc nối tiếp nhau |
| Mục đích | Làm rõ các bước hoặc lý do trong một phản hồi | Tạo kết quả qua nhiều phần, dùng đầu ra trước làm đầu vào sau |
| Khi nào dùng | Muốn xem xét một vấn đề có nhiều khía cạnh | Nhiệm vụ có các giai đoạn riêng như lập kế hoạch rồi soạn tài liệu |
| Rủi ro | Lời giải thích nghe hợp lý nhưng vẫn có thể sai hoặc thiếu | Thông tin có thể bị quên, các bước thiếu nhất quán hoặc lệch mục tiêu |

Hai kỹ thuật có thể phối hợp. Chẳng hạn, mỗi lời nhắc trong một chuỗi có thể yêu cầu AI giải thích tiêu chí hoặc trình bày các bước ngắn gọn.

### 5.5. Sơ đồ một chuỗi có checkpoint
**Checkpoint** (điểm kiểm tra) là lúc dừng lại để xem tiến độ, tóm tắt mục tiêu và quyết định có tiếp tục hay cần sửa hướng.

```mermaid
flowchart LR
A["Lời nhắc 1: xác định mục tiêu và đề cương"] --> B["Checkpoint: kiểm tra mục tiêu và phạm vi"]
B --> C["Lời nhắc 2: phát triển nội dung đã duyệt"]
C --> D["Checkpoint: rà soát tính nhất quán"]
D --> E["Lời nhắc 3: hoàn thiện và kiểm tra"]
```

Checkpoint không phải thủ tục hình thức. Nếu đầu ra trung gian sai hoặc thiếu, hãy sửa ở đó thay vì chuyển nguyên lỗi sang bước tiếp theo.

## 6. Giải thích chi tiết
Một nhiệm vụ phức tạp thường gồm nhiều quyết định nhỏ: xác định người đọc, chọn nội dung, sắp xếp thứ tự và kiểm tra kết quả. Khi gộp tất cả vào một yêu cầu, bạn khó biết AI hiểu sai ở phần nào. Chia việc giúp nhìn rõ từng phần và tạo cơ hội chỉnh sửa sớm.

Với chain-of-thought prompting, bạn chủ yếu yêu cầu một phản hồi có cấu trúc theo bước. Với prompt chaining, bạn tổ chức nhiều lượt làm việc, mỗi lượt có mục tiêu riêng. Nếu muốn hoàn thành tài liệu dài, chẳng hạn, bạn có thể yêu cầu đề cương trước, kiểm tra đề cương, rồi mới yêu cầu phát triển từng phần. Nếu chỉ cần xem xét các lý do liên quan đến một đề xuất, một lời nhắc yêu cầu phân tích theo bước có thể đủ.

Chuỗi dài làm tăng khả năng thông tin trước đó bị quên hoặc biến dạng. Phản hồi giữa các bước cũng có thể thiếu nhất quán, và nhiệm vụ dễ mất trọng tâm nếu đầu vào quá rộng. Vì vậy, giữ từng phần nhỏ, truyền tiếp bối cảnh cần thiết và đặt checkpoint sau một số bước. Khi phát hiện lệch hướng, nhắc lại mục tiêu ban đầu, tóm tắt điều đã thống nhất và xác định rõ việc cần làm tiếp.

> [!TIP] Giữ chuỗi gọn
> Mỗi lời nhắc nên có một mục tiêu chính và nói rõ đầu ra cần chuyển sang bước sau. Chỉ đưa vào phần thông tin liên quan để hạn chế nhiễu.

> [!WARNING] Kiểm tra đầu vào
> Đầu ra sai ở bước trước có thể khiến các bước sau xây dựng trên giả định sai. Hãy đọc và chỉnh sửa kết quả trung gian trước khi dùng nó làm đầu vào.

> [!NOTE] Cách trình bày
> Yêu cầu AI giải thích các tiêu chí và bước chính có thể giúp bạn đánh giá câu trả lời. Đừng mặc định rằng phần giải thích phản ánh đầy đủ hoặc chính xác mọi quá trình bên trong mô hình.

## 7. Ví dụ minh họa
Một quản lý nhân sự tại công ty quảng cáo muốn chuẩn bị tài liệu đào tạo nhân viên thiết kế mới. Lời nhắc một lần có thể yêu cầu danh sách nhiệm vụ và giải thích vì sao chúng quan trọng. Một dạng lời nhắc phù hợp là:

Lời nhắc mẫu:
```text
Hãy tạo một danh sách các nhiệm vụ chính của nhân viên thiết kế mới tại công ty quảng cáo. Hãy giải thích từng bước vì sao những nhiệm vụ này quan trọng.
```

Kiểu kết quả có thể là một kế hoạch onboarding gồm giới thiệu văn hóa công ty, mô tả trách nhiệm công việc, cung cấp kiến thức nền tảng về ngành quảng cáo, đào tạo công cụ thiết kế và giới thiệu cách làm việc với khách hàng. Đây là các nội dung minh họa để người quản lý xem xét, không phải danh sách bắt buộc cho mọi công ty.

Có thể chuyển nhiệm vụ này thành chuỗi để dễ kiểm soát:

1. **Xác định phạm vi:** yêu cầu đề xuất các chủ đề đào tạo theo tuần hoặc theo giai đoạn, nêu giả định cần xác nhận. Lý do: tạo khung để người quản lý kiểm tra trước.
2. **Phát triển từng chủ đề:** sau khi duyệt khung, yêu cầu mô tả mục tiêu và hoạt động học cho từng chủ đề như trách nhiệm thiết kế hoặc phối hợp với khách hàng. Lý do: tập trung vào nội dung đã chọn.
3. **Rà soát:** yêu cầu kiểm tra xem kế hoạch có thiếu chủ đề nào trong danh sách mục tiêu và có nội dung nào lặp lại không. Lý do: nhìn lại tính đầy đủ và mạch lạc trước khi dùng.

Ở mỗi bước, quản lý xem xét độ phù hợp với vai trò và quy trình thực tế. Nếu đề cương bỏ sót đào tạo công cụ, hãy bổ sung trước khi yêu cầu phát triển nội dung.

## 8. Thực hành
Giả sử bạn cần lập kế hoạch cho một sự kiện nội bộ. Hãy soạn một chuỗi ba lời nhắc: bước đầu xác định mục tiêu và đề cương; bước hai phát triển chương trình; bước ba rà soát tính đầy đủ. Chèn một checkpoint sau bước đầu, nêu rõ cách xử lý nếu kết quả chưa phù hợp.

- [ ] Mỗi lời nhắc có một mục tiêu cụ thể.
- [ ] Lời nhắc sau dùng đầu ra đã kiểm tra từ bước trước.
- [ ] Có checkpoint để nhắc lại mục tiêu và sửa hướng khi cần.
- [ ] Không yêu cầu AI tự xác nhận rằng mọi thông tin đều chính xác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm có thể là:

**Lời nhắc 1:** “Đề xuất mục tiêu, người tham dự và đề cương chương trình cho một sự kiện nội bộ. Nêu những giả định cần tôi xác nhận.”

**Checkpoint:** Đối chiếu mục tiêu, đối tượng và phạm vi với nhu cầu thực tế. Nếu chưa phù hợp, yêu cầu sửa đề cương trước khi tiếp tục.

**Lời nhắc 2:** “Dựa trên đề cương đã duyệt, đề xuất trình tự hoạt động và mục tiêu của từng phần.”

**Lời nhắc 3:** “Rà soát chương trình theo mục tiêu ban đầu; chỉ ra phần còn thiếu, phần trùng lặp và câu hỏi cần người tổ chức xác minh.”

</details>

## 9. Những lỗi thường gặp
- **Nhầm yêu cầu trình bày theo bước với bảo đảm chính xác** — các bước giúp dễ xem xét, nhưng kết luận vẫn cần kiểm tra.
- **Nhầm prompt chaining với một lời nhắc dài** — chaining gồm nhiều lời nhắc nối tiếp, có thể kiểm tra và điều chỉnh đầu ra giữa các lượt.
- **Chuyển nguyên đầu ra chưa rà soát sang bước sau** — hãy xác nhận nội dung trung gian trước khi dùng làm đầu vào.
- **Thêm quá nhiều việc vào mỗi bước** — chia thành phần nhỏ có mục tiêu rõ để dễ phát hiện chỗ cần sửa.

## 10. Giải thích bằng lời của bạn
1. Chain-of-thought prompting là gì và khác gì với chỉ yêu cầu một kết luận?
2. Prompt chaining phù hợp với loại nhiệm vụ nào trong công việc của bạn?
3. Bạn sẽ đặt checkpoint ở đâu và kiểm tra điều gì?
4. Khi đầu ra trung gian lệch mục tiêu, bạn sẽ tóm tắt và điều hướng lại ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Chain-of-thought prompting thường được dùng để làm gì?

A. Yêu cầu AI trình bày nhiệm vụ phức tạp theo các bước dễ xem xét.  
B. Thay người dùng xác minh mọi dữ kiện trong phản hồi.  
C. Nối tự động nhiều công cụ mà không cần lời nhắc.  
D. Bảo đảm câu trả lời luôn chính xác.  

**Đáp án:** A. **Giải thích:** Yêu cầu trình bày theo bước giúp phản hồi có cấu trúc; nó không thay việc kiểm chứng, không tự nối công cụ và không bảo đảm chính xác.

### Câu 2
Prompt chaining phù hợp nhất với mô tả nào?

A. Cung cấp nhiều ví dụ trong cùng một lời nhắc.  
B. Liên kết đầu ra của một lời nhắc làm đầu vào cho lời nhắc tiếp theo.  
C. Yêu cầu câu trả lời chỉ có một dòng.  
D. Đưa ra kết luận trước khi xác định nhiệm vụ.  

**Đáp án:** B. **Giải thích:** Chaining tổ chức nhiều lời nhắc theo chuỗi logic, dùng kết quả trung gian để xây dựng bước kế tiếp.

### Câu 3
Điều nào giúp hạn chế nguy cơ prompt chaining mất trọng tâm?

A. Làm chuỗi dài hơn để bao quát mọi nội dung.  
B. Không xem lại kết quả trung gian.  
C. Tóm tắt mục tiêu tại checkpoint và chia việc thành phần nhỏ.  
D. Bỏ bối cảnh khỏi các lời nhắc tiếp theo.  

**Đáp án:** C. **Giải thích:** Checkpoint củng cố mục tiêu và việc chia nhỏ giúp kiểm soát từng phần; các cách còn lại làm giảm khả năng phát hiện vấn đề.

### Câu 4
Giả sử một nhóm nhân sự dùng chuỗi lời nhắc để tạo tài liệu onboarding. Những việc nào nên làm để kiểm soát chuỗi (chọn nhiều)?

A. Kiểm tra đề cương trước khi yêu cầu phát triển nội dung.  
B. Nhắc lại mục tiêu chung nếu kết quả bắt đầu lệch hướng.  
C. Chuyển mọi đầu ra sang bước sau mà không đọc.  
D. Chia tài liệu thành các phần có mục tiêu riêng.  

**Đáp án:** A, B, D. **Giải thích:** Kiểm tra, nhắc lại mục tiêu và chia nhỏ giúp giữ hướng. Chuyển đầu ra chưa đọc có thể đưa lỗi hoặc giả định sai sang các bước sau.

### Câu 5
Đúng hay sai: Yêu cầu AI giải thích từng bước khiến mọi kết luận của AI trở nên đáng tin cậy mà không cần kiểm tra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cách trình bày theo bước hỗ trợ xem xét, nhưng không bảo đảm kết luận đúng; người dùng vẫn cần kiểm chứng.

### Câu 6
Giả sử một nhân viên muốn AI lập kế hoạch đào tạo theo đề cương, rồi rà soát kế hoạch. Vì sao prompt chaining có thể hữu ích?

**Đáp án:** Có thể tách việc tạo đề cương, phát triển kế hoạch và rà soát thành các lượt riêng. Nhân viên kiểm tra đầu ra trung gian trước khi dùng cho bước tiếp theo, nhờ đó dễ phát hiện nội dung thiếu hoặc lệch mục tiêu.

### Câu 7
Nêu hai rủi ro khi chuỗi lời nhắc quá dài và một cách giảm thiểu.

**Đáp án:** AI có thể quên thông tin trước đó, phản hồi giữa các bước có thể không đồng nhất hoặc chuỗi bị mất trọng tâm. Có thể chia việc thành các chuỗi nhỏ và dùng checkpoint để tóm tắt lại mục tiêu.

## 12. Tóm tắt kiến thức
- Chain-of-thought prompting yêu cầu trình bày nhiệm vụ phức tạp theo các bước có thể xem xét.
- Prompt chaining liên kết nhiều lời nhắc, dùng đầu ra đã rà soát làm đầu vào tiếp theo.
- Hai kỹ thuật hỗ trợ tổ chức và kiểm tra công việc, nhưng không bảo đảm AI luôn đúng.
- Chuỗi dài có thể làm mất thông tin, thiếu nhất quán hoặc lệch mục tiêu.
- Chia phần nhỏ, đặt checkpoint và điều hướng lại giúp kiểm soát tiến độ.

## 13. Tài liệu tham khảo
- Google AI Essentials (ghi chú tiếng Việt)
- Chain-of-thought prompting
- Prompt chaining
- Checkpoint

## 14. Bài học tiếp theo
Học tiếp [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./07-on-tap-module-3.md) để củng cố các kỹ thuật viết prompt và tự đánh giá mức độ nắm vững nội dung.
