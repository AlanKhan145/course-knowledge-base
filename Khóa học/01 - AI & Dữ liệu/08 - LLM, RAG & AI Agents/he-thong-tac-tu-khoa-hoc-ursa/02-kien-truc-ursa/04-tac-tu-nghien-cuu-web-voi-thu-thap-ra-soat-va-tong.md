---
id: "ursa--08"
title: "Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp"
description: "Giải thích và vận dụng quy trình tác tử nghiên cứu web để thu thập, rà soát và rút gọn thông tin có căn cứ."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "web-research", "information-synthesis"]
objectives:
  - "Giải thích được ba pha generation, review và summarization của tác tử nghiên cứu web URSA."
  - "Mô tả được cách tìm kiếm web, phân tích trang và tóm tắt theo ngữ cảnh."
  - "Phân biệt được thu thập bằng chứng với tạo câu trả lời và rà soát câu trả lời."
  - "Thiết kế được quy trình web research có kiểm tra độ bao phủ, độ chính xác và giới hạn."
prerequisites:
  - "Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả"
assessment: true
---

# Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp

> [!SUMMARY] Tóm tắt nhanh
> Tác tử nghiên cứu web biến một câu hỏi thành quy trình tìm kiếm, đọc trang, rút gọn bằng chứng và rà soát câu trả lời. Chia công việc thành các pha giúp giảm thông tin thừa, nhưng vẫn cần kiểm tra nguồn và giới hạn của nội dung được thu thập.

## 1. Tổng quan

Một LLM có thể trả lời câu hỏi từ kiến thức đã học, nhưng câu hỏi nghiên cứu thường cần thông tin cụ thể, cập nhật hoặc gắn với tài liệu bên ngoài. Tác tử nghiên cứu web của URSA dùng tìm kiếm web và phân tích nội dung trang để thu thập thông tin liên quan đến một vấn đề. Sau đó, hệ thống tạo câu trả lời, rà soát độ chính xác và tính đầy đủ, rồi tóm tắt để chuyển tiếp gọn hơn. Bài này tập trung vào một tác tử chuyên trách trong kiến trúc URSA; bài trước giải thích tác tử thực thi công cụ, còn các bài tiếp theo mở rộng sang hình thành giả thuyết và tìm tài liệu khoa học.

## 2. Mục tiêu học tập

- [ ] Giải thích được ba pha generation, review và summarization của tác tử nghiên cứu web URSA.
- [ ] Mô tả được cách tìm kiếm web, phân tích trang và tóm tắt theo ngữ cảnh.
- [ ] Phân biệt được thu thập bằng chứng với tạo câu trả lời và rà soát câu trả lời.
- [ ] Thiết kế được quy trình web research có kiểm tra độ bao phủ, độ chính xác và giới hạn.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả](./03-tac-tu-thuc-thi-cong-cu-workspace-kiem-tra-lenh-va.md). Tác tử thực thi cho thấy LLM có thể chọn công cụ và nhận kết quả từ môi trường bên ngoài. Hai khái niệm cần nhớ là: công cụ trả về dữ liệu quan sát được, còn LLM diễn giải dữ liệu đó; và một workflow nhiều tác tử cần chuyển giao thông tin đủ dùng nhưng tránh mang theo nội dung thừa.

## 4. Thử đoán trước

1. Vì sao tác tử không nên chỉ yêu cầu LLM trả lời ngay từ trí nhớ khi câu hỏi đòi hỏi nghiên cứu web?
2. Tóm tắt một trang trước khi đưa qua các bước sau có lợi ích gì, và có thể gây mất mát gì?
3. Nếu trang tìm được không trả lời đúng ngữ cảnh câu hỏi, tác tử nên làm gì với nội dung đó?

## 5. Kiến thức cốt lõi

### 5.1. Vai trò của tác tử nghiên cứu web

**Research agent** (tác tử nghiên cứu) của URSA dùng tìm kiếm web qua DuckDuckGo và trích xuất nội dung trang để thu thập, tóm tắt thông tin phục vụ giải quyết vấn đề được giao. Tác tử không chỉ là một hộp hỏi đáp. Nó điều phối các lời gọi công cụ, đưa ngữ cảnh cần tìm vào quá trình đọc trang, rồi dùng kết quả làm căn cứ cho câu trả lời.

Ở đây, “nghiên cứu” có phạm vi thực dụng: tìm thông tin trên web mở và xử lý nội dung được truy cập. Điều đó không tự động biến kết quả thành tổng quan tài liệu khoa học có hệ thống. Tác tử arXiv ở bài sau xử lý một miền tài liệu học thuật riêng.

### 5.2. Ba pha của quy trình

**Generation phase** (pha tạo sinh) thu thập nội dung bằng công cụ tìm kiếm web hoặc công cụ phân tích trang web. LLM cung cấp địa chỉ trang và ngữ cảnh cho parser, sau đó dùng kết quả công cụ để đề xuất câu trả lời.

**Review phase** (pha rà soát) xem xét câu trả lời về độ chính xác và tính đầy đủ. Một câu trả lời nghe hợp lý vẫn có thể bỏ sót phần câu hỏi, suy rộng quá mức hoặc không khớp với bằng chứng đã lấy. Vì vậy cần đối chiếu nội dung đầu ra với kết quả thu thập.

**Summarization phase** (pha tóm tắt) rút gọn văn bản trang theo ngữ cảnh được yêu cầu. Mục đích là tránh mang lượng văn bản quá lớn và tốn token sang các bước tiếp theo, đồng thời giữ lại thông tin có ích cho vấn đề đang giải.

| Pha | Câu hỏi chính | Đầu vào và đầu ra tiêu biểu |
|---|---|---|
| Generation | Cần tìm và trả lời điều gì? | Câu hỏi, kết quả công cụ, câu trả lời dự thảo |
| Review | Câu trả lời có chính xác và đủ ý không? | Dự thảo cùng bằng chứng đã thu thập |
| Summarization | Thông tin nào cần giữ cho bước sau? | Văn bản trang được rút gọn theo ngữ cảnh |

### 5.3. Tìm kiếm và phân tích trang

**Web search** (tìm kiếm web) giúp khám phá các trang có khả năng liên quan. **Web parser** (bộ phân tích trang web) nhận một URL và ngữ cảnh do LLM cung cấp, rồi trích xuất văn bản từ trang. Trong mô tả URSA, parser dùng gói Python BeautifulSoup để phân tích nội dung HTML.

Hai thao tác này khác nhau. Tìm kiếm đưa ra ứng viên; parser đọc nội dung của một ứng viên cụ thể. Kết quả tìm kiếm có thể chứa tiêu đề hoặc đoạn trích nhưng chưa đủ để xác nhận một tuyên bố. Ngược lại, phân tích một trang cũng không bảo đảm trang ấy đáng tin hay trả lời toàn bộ câu hỏi.

### 5.4. Tóm tắt có điều kiện theo ngữ cảnh

Parser không chỉ đưa toàn bộ văn bản thô về cho tác tử. Một LLM được gọi để tóm tắt văn bản trang trong ngữ cảnh đã cho. Nếu câu hỏi là “trang này nêu những yếu tố ảnh hưởng đến kết quả?”, bản tóm tắt nên ưu tiên các yếu tố đó, thay vì ghi lại mọi phần điều hướng, quảng bá hoặc chủ đề bên lề.

Cách làm này giảm lượng token phải xử lý ở các bước tiếp theo. Đổi lại, nếu ngữ cảnh đặt sai hoặc tóm tắt bỏ mất điều kiện quan trọng, các bước sau có thể dựa trên một biểu diễn thiếu. Do vậy, rút gọn phải giữ các chi tiết cần để kiểm tra: nội dung được khẳng định, điều kiện áp dụng và căn cứ liên quan.

### 5.5. Luồng thông tin

```mermaid
flowchart LR
A["Câu hỏi nghiên cứu"] --> B["Tìm kiếm web"]
B --> C["Chọn URL và ngữ cảnh"]
C --> D["Phân tích trang"]
D --> E["Tóm tắt theo ngữ cảnh"]
E --> F["Tạo câu trả lời"]
F --> G["Rà soát độ chính xác và đầy đủ"]
```

Luồng này thể hiện sự phân công chức năng, không phải cam kết rằng mỗi truy vấn luôn cần đúng một trang hay một lần gọi công cụ. Nếu bằng chứng thiếu, tác tử có thể cần tìm thêm hoặc nêu rõ phần chưa xác định.

## 6. Giải thích chi tiết

Tại sao cần cả thu thập lẫn rà soát? LLM có thể tạo văn bản trôi chảy ngay cả khi thông tin đầu vào không đủ. Việc tìm trang tạo ra căn cứ bên ngoài; bước rà soát kiểm tra xem câu trả lời có thực sự theo căn cứ ấy và bao phủ yêu cầu hay không. Hai bước phục vụ hai câu hỏi khác nhau: “Ta đã lấy được gì?” và “Ta có thể kết luận gì từ đó?”.

Tại sao tóm tắt ngay trong parser? Một trang dài có thể gồm nội dung chính, thanh điều hướng, thông báo, phần bình luận và nhiều đoạn không liên quan. Đưa tất cả qua workflow làm tăng lượng thông tin phải xử lý và khiến phần quan trọng khó nổi bật. Tóm tắt theo ngữ cảnh giúp giới hạn dữ liệu chuyển tiếp. Tuy vậy, nếu chỉ giữ câu trả lời mà bỏ điều kiện, phạm vi hoặc cách diễn đạt dè dặt của trang, bản tóm tắt có thể làm bằng chứng trông chắc chắn hơn thực tế.

**Information provenance** (xuất xứ thông tin) là khả năng gắn một kết luận với nội dung đã cung cấp căn cứ cho nó. Trong thực hành, nên lưu URL, thời điểm truy cập nếu workflow hỗ trợ, phần trích xuất có liên quan và bản tóm tắt. Ghi lại URL không đồng nghĩa xác minh nguồn; đó chỉ là bước giúp người rà soát quay lại kiểm tra.

> [!TIP] Giữ dấu vết
> Với mỗi ý quan trọng, ghi trang nào hỗ trợ ý đó và giữ lại câu hoặc đoạn liên quan. Khi bản tóm tắt không còn cho biết căn cứ nằm ở đâu, việc kiểm tra lại sẽ khó hơn.

Cần phân biệt độ chính xác với độ đầy đủ. Một câu trả lời có thể đúng ở từng mệnh đề nhưng vẫn không trả lời một phần câu hỏi. Ngược lại, câu trả lời có vẻ bao quát nhưng chứa suy luận vượt khỏi trang đã đọc. Rà soát nên kiểm tra từng yêu cầu của câu hỏi, đối chiếu từng mệnh đề với bằng chứng, và đánh dấu điều chưa được hỗ trợ.

> [!WARNING] Trang không phải sự thật
> Parser trích xuất văn bản; nó không chứng nhận chất lượng, tính mới hoặc tính độc lập của trang. Nhiều trang có thể lặp lại cùng một tuyên bố. Sự lặp lại không tự nó chứng minh tuyên bố đúng.

Giới hạn kỹ thuật cũng quan trọng. Một trang có thể chặn truy cập, thay đổi cấu trúc HTML, tải nội dung động hoặc không cung cấp văn bản dễ trích xuất. BeautifulSoup hỗ trợ phân tích HTML, nhưng không tự giải quyết mọi trường hợp tải nội dung động hoặc đánh giá độ tin cậy. Vì vậy cần phân biệt “không tìm thấy thông tin” với “không thể truy cập hoặc trích xuất thông tin”.

Trong bài báo URSA, các prompt của tác tử được đưa vào phụ lục dưới dạng tài liệu bổ sung. Điều đó cho thấy hành vi cụ thể còn phụ thuộc cách viết prompt, ngoài tên các pha và công cụ. Phần mô tả ngắn về kiến trúc không đủ để suy ra toàn bộ quy tắc tìm kiếm hay tiêu chí review.

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu muốn biết một trang hướng dẫn về cảm biến mô tả những yếu tố nào có thể làm phép đo dao động. Mục tiêu là tóm tắt nội dung trang, không phải xác nhận chân lý phổ quát về mọi cảm biến.

1. **Tạo truy vấn.** Tác tử chuyển yêu cầu thành truy vấn tìm kiếm có các khái niệm “cảm biến”, “dao động phép đo” và ngữ cảnh ứng dụng. Lý do: truy vấn nêu rõ đối tượng và loại thông tin cần tìm.
2. **Chọn trang ứng viên.** Công cụ tìm kiếm trả về một số trang. Tác tử chọn URL có vẻ liên quan để phân tích. Lý do: đoạn trích tìm kiếm chỉ giúp sàng lọc, chưa thay cho nội dung trang.
3. **Phân tích theo ngữ cảnh.** LLM đưa URL và ngữ cảnh “các yếu tố gây dao động phép đo” cho parser. Parser dùng BeautifulSoup trích xuất văn bản có thể đọc được từ HTML, rồi LLM tóm tắt phần liên quan. Lý do: nội dung không liên quan được giảm bớt trước khi chuyển tiếp.
4. **Soạn câu trả lời.** Tác tử nêu các yếu tố mà trang thực sự đề cập, kèm phạm vi rằng đây là nội dung của trang đang xem. Lý do: tránh biến một mô tả riêng thành kết luận bao quát.
5. **Rà soát.** Người hoặc tác tử review kiểm tra mỗi yếu tố có trong phần trích xuất hay không, và câu trả lời có bỏ sót phần yêu cầu nào không. Nếu trang không nêu một yếu tố, không tự thêm nó như thể trang đã xác nhận.

Ví dụ cho thấy ba pha liên kết nhưng không hòa làm một: thu thập bằng công cụ, tạo câu trả lời dựa trên kết quả, rồi rà soát độ chính xác và đầy đủ. Bản tóm tắt ngắn giúp workflow gọn hơn, còn dấu vết trang giúp kiểm chứng.

## 8. Thực hành

**Đề bài:** Giả sử bạn cần trả lời câu hỏi “Một trang web giải thích những giới hạn nào của phương pháp đo được mô tả?”. Hãy thiết kế quy trình cho một tác tử nghiên cứu web. Không cần truy cập web thật.

- [ ] Viết truy vấn tìm kiếm nêu rõ phương pháp đo và loại giới hạn cần tìm.
- [ ] Nêu tiêu chí chọn một URL để phân tích.
- [ ] Viết ngữ cảnh parser sao cho giới hạn được tách khỏi nội dung ngoài lề.
- [ ] Nêu các trường cần có trong bản tóm tắt để giữ khả năng rà soát.
- [ ] Viết một tiêu chí kiểm tra độ chính xác và một tiêu chí kiểm tra độ đầy đủ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án hợp lý là tìm theo tên phương pháp đo kèm “limitations” hoặc “giới hạn”, rồi chọn trang có nội dung trực tiếp về phương pháp thay vì chỉ có đoạn giới thiệu. Ngữ cảnh parser có thể yêu cầu trích các giới hạn, điều kiện áp dụng và phần văn bản hỗ trợ từng ý. Bản tóm tắt nên giữ danh sách giới hạn, điều kiện hoặc ngoại lệ gắn với từng giới hạn, và dấu vết đoạn liên quan. Kiểm tra độ chính xác bằng cách đối chiếu từng mệnh đề với đoạn trích. Kiểm tra độ đầy đủ bằng cách xem mọi phần của câu hỏi về giới hạn đã được trả lời hay chưa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kết quả tìm kiếm với bằng chứng đã đọc** — kết quả tìm kiếm giúp tìm URL; cần phân tích nội dung trang để kiểm tra điều trang thực sự nói.
- **Nhầm trích xuất với xác minh** — parser lấy văn bản từ trang, không xác nhận trang đúng hoặc đáng tin.
- **Nhầm tóm tắt ngắn với tóm tắt đủ** — bản tóm tắt cần giữ điều kiện và căn cứ cần thiết, không chỉ giữ kết luận.
- **Nhầm độ chính xác với độ đầy đủ** — mệnh đề đúng vẫn có thể bỏ sót yêu cầu khác trong câu hỏi.

## 10. Giải thích bằng lời của bạn

1. Tác tử nghiên cứu web của URSA nhận nhiệm vụ gì và dùng những loại công cụ nào?
2. Ba pha generation, review và summarization khác nhau ở mục đích nào?
3. Vì sao parser cần cả URL lẫn ngữ cảnh từ LLM?
4. Bạn sẽ giữ lại dấu vết nào để người khác kiểm tra một bản tóm tắt?

## 11. Câu hỏi ôn tập

### Câu 1

Tác tử nghiên cứu web của URSA dùng DuckDuckGo và parser chủ yếu để làm gì?

A. Thu thập và tóm tắt thông tin web phục vụ một vấn đề được giao  
B. Chạy lệnh Python trên workspace rồi trả stdout cho người dùng  
C. Huấn luyện lại mô hình ngôn ngữ bằng mọi trang tìm thấy  
D. Thay thế hoàn toàn việc rà soát câu trả lời bằng công cụ  

**Đáp án:** A. **Giải thích:** Tác tử tìm kiếm và phân tích nội dung web để thu thập, tóm tắt thông tin. Các lựa chọn còn lại mô tả tác vụ khác hoặc gán cho công cụ chức năng không có.

### Câu 2

Trong mô tả URSA, web parser nhận trực tiếp thông tin nào từ LLM?

A. Tệp mô hình và bộ dữ liệu huấn luyện  
B. URL và ngữ cảnh cần phân tích  
C. Kết quả review đã được phê duyệt  
D. Lệnh shell để tải mọi trang trên web  

**Đáp án:** B. **Giải thích:** Parser được cung cấp URL và ngữ cảnh từ LLM để trích xuất nội dung phù hợp. Những lựa chọn khác không phải đầu vào được nêu cho parser.

### Câu 3

Vì sao văn bản trang được tóm tắt theo ngữ cảnh trước khi chuyển đến các bước sau?

A. Để bảo đảm mọi trang được tìm thấy đều đúng  
B. Để xóa nhu cầu lưu lại căn cứ của kết luận  
C. Để giảm lượng token thừa mà vẫn giữ thông tin liên quan  
D. Để biến nội dung HTML thành dữ liệu huấn luyện  

**Đáp án:** C. **Giải thích:** Tóm tắt theo ngữ cảnh tạo biểu diễn gọn hơn cho xử lý tiếp theo. Nó không chứng nhận trang, thay thế dấu vết hay biến trang thành dữ liệu huấn luyện.

### Câu 4

Khi thiết kế bản tóm tắt trang cho câu hỏi nghiên cứu (chọn nhiều), đâu là thực hành phù hợp?

A. Giữ điều kiện quan trọng gắn với kết luận  
B. Bỏ dấu vết của đoạn làm căn cứ để tiết kiệm chỗ  
C. Giữ nội dung liên quan đến ngữ cảnh câu hỏi  
D. Ghi rõ phần câu hỏi mà trang không cung cấp thông tin  

**Đáp án:** A, C, D. **Giải thích:** Bản tóm tắt cần giữ điều kiện và nội dung liên quan, đồng thời biểu thị khoảng trống thông tin. Bỏ căn cứ làm giảm khả năng rà soát.

### Câu 5

Đúng hay sai: BeautifulSoup phân tích HTML, vì vậy mọi văn bản trích xuất được đều đã được xác minh là đáng tin.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** BeautifulSoup hỗ trợ phân tích HTML và trích xuất nội dung; nó không xác nhận độ tin cậy hay tính đúng của nội dung.

### Câu 6

Đúng hay sai: Một câu trả lời có thể chính xác ở các mệnh đề đã nêu nhưng vẫn chưa đầy đủ đối với câu hỏi ban đầu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Độ chính xác của từng mệnh đề và mức độ bao phủ yêu cầu là hai tiêu chí khác nhau.

### Câu 7

Một tác tử đã tìm được trang và tạo bản tóm tắt, nhưng câu trả lời dự thảo bỏ qua một phần yêu cầu của người dùng. Pha nào cần phát hiện vấn đề này?

A. Tìm kiếm web  
B. Phân tích HTML  
C. Chuẩn bị workspace  
D. Rà soát câu trả lời  

**Đáp án:** D. **Giải thích:** Review kiểm tra cả độ chính xác lẫn tính đầy đủ của câu trả lời dự thảo so với nhiệm vụ và bằng chứng.

### Câu 8

Nêu một lý do nên tóm tắt nội dung trang theo ngữ cảnh và một giới hạn của thao tác đó.

**Đáp án:** Tóm tắt theo ngữ cảnh giảm văn bản thừa và lượng token chuyển sang bước sau. Tuy nhiên, nếu tóm tắt làm mất điều kiện hoặc căn cứ quan trọng, người đọc có thể hiểu quá mức những gì trang hỗ trợ.

## 12. Tóm tắt kiến thức

- Tác tử nghiên cứu web URSA dùng tìm kiếm DuckDuckGo và parser để thu thập, tóm tắt thông tin web cho vấn đề được giao.
- Quy trình có pha tạo sinh, rà soát và tóm tắt; mỗi pha đảm nhiệm một mục đích riêng.
- Parser nhận URL và ngữ cảnh từ LLM, dùng BeautifulSoup để trích xuất văn bản trang.
- LLM tóm tắt văn bản theo ngữ cảnh nhằm giảm token và nội dung thừa trong workflow.
- Trích xuất và tóm tắt không tự xác minh độ tin cậy; cần đối chiếu câu trả lời với bằng chứng, điều kiện và phạm vi của trang.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Hệ tác tử nghiên cứu khoa học với URSA
- The Universal Research and Scientific Agent
- Beautiful Soup Documentation
- Information Retrieval
- Evidence Synthesis

## 14. Bài học tiếp theo

Tiếp tục với [Tác tử hình thành giả thuyết qua phản biện và đối trọng](./05-tac-tu-hinh-thanh-gia-thuyet-qua-phan-bien-va-doi.md) để tìm hiểu cách biến thông tin và phản biện thành các giả thuyết cạnh tranh có thể xem xét.
