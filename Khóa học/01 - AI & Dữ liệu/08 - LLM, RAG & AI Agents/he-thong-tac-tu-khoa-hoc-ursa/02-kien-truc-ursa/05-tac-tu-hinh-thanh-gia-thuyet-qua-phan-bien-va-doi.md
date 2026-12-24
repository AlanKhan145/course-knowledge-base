---
id: "ursa--09"
title: "Tác tử hình thành giả thuyết qua phản biện và đối trọng"
description: "Giải thích và vận dụng quy trình tạo, phản biện, đối trọng và tinh chỉnh giả thuyết trong một hệ đa tác tử nghiên cứu."
order: 5
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "hypothesis-generation", "scientific-research"]
objectives:
  - "Giải thích vai trò của tác tử tạo giả thuyết, phản biện và đối trọng trong URSA."
  - "So sánh luồng hình thành giả thuyết với tác tử lập kế hoạch và nghiên cứu."
  - "Mô tả vòng lặp phản hồi, điều kiện dừng và cách tổng hợp kết quả."
  - "Vận dụng quy trình để tạo một giả thuyết có giới hạn và có thể kiểm tra."
prerequisites:
  - "Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp"
assessment: true
---

# Tác tử hình thành giả thuyết qua phản biện và đối trọng

> [!SUMMARY] Tóm tắt nhanh
> Tác tử hình thành giả thuyết tạo một lời giải sơ bộ, chủ động tìm điểm yếu và xây dựng phương án đối trọng trước khi chỉnh sửa. Vòng tranh luận giúp làm rõ giả định và giới hạn của lời giải, nhưng không tự biến một giả thuyết thành kết luận đã được kiểm chứng.

## 1. Tổng quan

Một câu hỏi nghiên cứu thường có nhiều lời giải khả dĩ, trong khi kết quả tìm kiếm ban đầu có thể thiên lệch hoặc thiếu ngữ cảnh. URSA dùng một tác tử hình thành giả thuyết gồm ba tác tử con: bộ tạo giả thuyết, bộ phản biện và bộ đối trọng. Chúng làm việc theo vòng lặp nội bộ: tạo, soi lỗi, đề xuất cách chống lại lời giải ban đầu rồi chuyển phản hồi về để chỉnh sửa. Bài này nằm sau tác tử nghiên cứu web và tập trung vào cách biến thông tin tổng hợp thành một giả thuyết có lý do, có giới hạn và có thể đưa sang bước tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tác tử tạo giả thuyết, phản biện và đối trọng trong URSA.
- [ ] So sánh luồng hình thành giả thuyết với tác tử lập kế hoạch và nghiên cứu.
- [ ] Mô tả vòng lặp phản hồi, điều kiện dừng và cách tổng hợp kết quả.
- [ ] Vận dụng quy trình để tạo một giả thuyết có giới hạn và có thể kiểm tra.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp](./04-tac-tu-nghien-cuu-web-voi-thu-thap-ra-soat-va-tong.md). Cần nhớ rằng kết quả tìm kiếm là đầu vào cần được diễn giải, chứ không phải bằng chứng tự động xác nhận kết luận. Một **tác tử** là thành phần nhận nhiệm vụ và đầu vào, rồi tạo đầu ra theo vai trò được giao; nhiều tác tử có thể phối hợp bằng cách trao đổi đầu ra trung gian.

## 4. Thử đoán trước

1. Vì sao một tác tử tạo giả thuyết cần một tác tử phản biện riêng?
2. Đối trọng khác gì với việc chỉ liệt kê nhược điểm?
3. Nếu các tác tử vẫn bất đồng khi chạm giới hạn vòng lặp, nên trình bày kết quả thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu và khác biệt của tác tử hình thành giả thuyết

**Hypothesizer Agent** (tác tử hình thành giả thuyết) của URSA sử dụng tìm kiếm web và tranh luận mạnh để đề xuất lời giải cho yêu cầu của người dùng. Điểm khác với tác tử lập kế hoạch hoặc nghiên cứu là tác tử này có vòng lặp nội bộ để giải quyết vấn đề và có cấu trúc đầu ra riêng. Lập kế hoạch thường xác định các bước cần làm; nghiên cứu web thu thập, rà soát và tổng hợp thông tin; còn hypothesizer dùng thông tin đã tổng hợp để đề xuất, kiểm tra sức chịu đựng và điều chỉnh một giả thuyết.

### 5.2. Ba vai trò trong tranh luận

**Hypothesis generator** (bộ tạo giả thuyết) tìm web bằng DuckDuckGo và tạo bản tóm tắt thông tin sẵn có trên Internet. Khác với tác tử nghiên cứu, nó không phân tích trực tiếp từng kết quả riêng lẻ trong luồng này; nó dùng phần thông tin đã được tóm tắt từ tìm kiếm web để tạo giả thuyết ban đầu.

**Critic** (bộ phản biện) nhận giả thuyết ban đầu và chỉ ra khiếm khuyết hoặc điểm cần cải thiện. Phản biện tốt nêu giả định chưa được hỗ trợ, khái niệm mơ hồ, khả năng giải thích thay thế hoặc điều kiện khiến lập luận không còn đúng.

**Competitor** (bộ đối trọng) nhận cả giả thuyết ban đầu lẫn các phê bình, rồi đề xuất một cách tiếp cận để chống lại giả thuyết đó. Vai trò này không chỉ nhắc lại điểm yếu: nó thử dựng một lời giải cạnh tranh, cơ chế khác hoặc diễn giải khác. Phản hồi của critic và competitor được gửi về bộ tạo giả thuyết để đề xuất thay đổi.

### 5.3. Vòng lặp và điều kiện dừng

Quá trình lặp lại tới khi đạt số vòng tối đa đã đặt. Mô tả quy trình cũng nêu điểm dừng khi reviewer (người rà soát) chấp thuận lời giải hoặc khi đã chạm giới hạn vòng lặp. Các pha được lặp cho tới một trong hai điều kiện; sau đó kết quả được tóm tắt trong ngữ cảnh câu hỏi ban đầu và trả cho người dùng hoặc chuyển xuống bước tiếp theo của workflow. Vì vậy, giới hạn vòng lặp là điều kiện dừng vận hành, không phải chứng nhận khoa học.

```mermaid
flowchart TD
    A["Tìm web và tóm tắt"] --> B["Tạo giả thuyết ban đầu"]
    B --> C["Phản biện điểm yếu"]
    B --> D["Đối trọng đề xuất hướng khác"]
    C --> E["Gửi phản hồi về bộ tạo"]
    D --> E
    E --> F["Chỉnh sửa giả thuyết"]
    F --> G["Rà soát và kiểm tra điều kiện dừng"]
    G -->|"Còn vòng"| C
    G -->|"Dừng"| H["Tóm tắt theo câu hỏi ban đầu"]
```

### 5.4. So sánh đầu ra

| Thành phần | Câu hỏi chính | Đầu ra trung gian |
|---|---|---|
| Bộ tạo giả thuyết | Lời giải nào có thể phù hợp? | Giả thuyết và cơ sở sơ bộ từ bản tóm tắt web |
| Bộ phản biện | Giả thuyết yếu ở đâu? | Khiếm khuyết, giả định và điểm cần cải thiện |
| Bộ đối trọng | Có cách giải thích cạnh tranh nào? | Hướng tiếp cận chống lại giả thuyết ban đầu |
| Reviewer / bước rà soát | Có thể chấp nhận để kết thúc vòng này chưa? | Chấp thuận hoặc tiếp tục tới giới hạn đã đặt |

## 6. Giải thích chi tiết

Tranh luận nội bộ có ích vì một mô hình dễ tiếp tục củng cố ý tưởng đầu tiên của chính nó. Giao vai trò riêng tạo ra áp lực tìm lỗi và tìm cách giải thích thay thế. Bộ tạo nhận được hai loại phản hồi khác nhau: critic yêu cầu gia cố hoặc thu hẹp lập luận; competitor buộc xem xét một hướng khác. Khi quay lại tạo giả thuyết, kết quả có thể sửa cơ chế, bổ sung điều kiện, hoặc thừa nhận bằng chứng chưa phân biệt được các khả năng.

Điều này không có nghĩa ba vai trò là ba nguồn độc lập. Nếu cùng dựa vào một bản tóm tắt web thiếu chất lượng, cả ba có thể lặp lại cùng một thiên lệch. Hơn nữa, bản tóm tắt làm mất một phần ngữ cảnh của từng trang; vì thế, đầu ra không nên được trình bày như thể mỗi kết quả web đã được kiểm tra sâu. Cần giữ dấu vết về cơ sở được dùng và phân biệt điều tìm thấy với điều suy luận.

> [!TIP] Giữ giả thuyết kiểm tra được
> Viết giả thuyết theo quan hệ có thể quan sát: điều kiện nào, yếu tố nào thay đổi và kết quả nào dự kiến đổi. Sau đó nêu điều kiện có thể khiến dự đoán thất bại.

Một reviewer chấp thuận có thể chỉ xác nhận rằng lời giải đáp ứng tiêu chí rà soát trong workflow. Nó không đồng nghĩa cộng đồng khoa học đã xác nhận, hay thí nghiệm đã chứng minh giả thuyết. Nếu dừng vì chạm số vòng tối đa, nên nói rõ rằng đây là bản tốt nhất trong giới hạn đã định và ghi lại bất đồng còn tồn tại.

> [!WARNING] Đừng đồng nhất đồng thuận với chân lý
> Nhiều tác tử có thể đồng ý vì cùng chia sẻ dữ liệu, mô hình nền hoặc giả định sai. Hãy đánh giá chất lượng bằng căn cứ, khả năng kiểm tra và giới hạn, không bằng số vai trò tán thành.

Trong thực hành, có thể lưu mỗi lượt gồm giả thuyết, phê bình, hướng đối trọng, thay đổi và lý do dừng. Cách lưu này giúp người đọc biết vì sao phiên bản cuối khác phiên bản đầu. Đầu ra cuối cần quay lại câu hỏi ban đầu: trả lời điều được hỏi, tóm tắt tiến trình cần thiết, nêu điểm chưa chắc chắn và định dạng phù hợp để chuyển cho người dùng hoặc tác tử sau.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn tìm hiểu giả thuyết: “Thông báo nhắc nghỉ ngắn làm tăng tỷ lệ hoàn thành bài tập trực tuyến.” Đây chỉ là tình huống minh họa, không phải kết quả nghiên cứu có thật.

1. Bộ tạo giả thuyết tìm web bằng DuckDuckGo, dùng phần tóm tắt thông tin thu được để đề xuất lời giải sơ bộ. Nó không phân tích trực tiếp từng trang kết quả trong luồng hypothesizer này.
2. Bộ phản biện nhận ra “tăng tỷ lệ” chưa nói rõ so với điều kiện nào; người vốn chăm học có thể vừa dễ hoàn thành bài vừa thường bật thông báo.
3. Bộ đối trọng đề xuất cách giải thích cạnh tranh: thông báo có thể làm gián đoạn người học, hoặc khác biệt quan sát được có thể do mức độ tham gia ban đầu.
4. Bộ tạo chỉnh sửa thành giả thuyết có phạm vi hẹp hơn: với người học được phân bổ ngẫu nhiên giữa nhắc nghỉ và không nhắc, nhóm nhận nhắc có thể hoàn thành tỷ lệ bài tập cao hơn trong một khoảng thời gian xác định. Cần định nghĩa phép đo và khoảng thời gian trước khi kiểm tra.
5. Reviewer rà soát độ rõ, điều kiện và phản hồi. Nếu chấp thuận, hoặc nếu chạm giới hạn vòng đã đặt, hệ thống tóm tắt kết quả trong ngữ cảnh câu hỏi ban đầu. Khi chạm giới hạn mà chưa giải quyết bất đồng, bản tóm tắt phải nói rõ điều đó.

Lý do của quy trình là nó biến một khẳng định rộng thành dự đoán có thể thiết kế phép thử, đồng thời giữ lại cách giải thích đối lập. Nó chưa chứng minh tác động; dữ liệu và phương pháp nghiên cứu vẫn phải quyết định.

## 8. Thực hành

Hãy thiết kế một vòng hypothesizer cho câu hỏi: “Việc chia bài đọc dài thành các phần ngắn có giúp người học nhớ nội dung tốt hơn không?” Không cần tìm web; hãy mô phỏng đầu ra ngắn cho từng vai trò.

- [ ] Viết một giả thuyết ban đầu có thể kiểm tra.
- [ ] Nêu hai điểm yếu hoặc giả định mà critic có thể phát hiện.
- [ ] Đề xuất một lời giải cạnh tranh từ competitor.
- [ ] Chỉnh giả thuyết, ghi điều kiện dừng và điểm còn chưa chắc chắn.
- [ ] Viết câu tóm tắt trả lời đúng câu hỏi ban đầu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ minh họa: giả thuyết ban đầu là người học đọc văn bản được chia thành phần ngắn sẽ nhớ nhiều ý hơn sau cùng một khoảng trì hoãn. Critic nhắc rằng “nhớ nhiều” cần một phép đo thống nhất, và thời gian nghỉ hoặc mức kiến thức nền có thể giải thích khác biệt. Competitor nêu khả năng chia nhỏ làm mất mạch lập luận, khiến người học khó kết nối ý. Phiên bản chỉnh sửa có thể dự đoán rằng với cùng nội dung, thời lượng học và phép đo, nhóm đọc theo phần ngắn sẽ nhớ nhiều ý riêng lẻ hơn; cần đồng thời đo khả năng giải thích quan hệ giữa các ý. Có thể dừng khi reviewer thấy biến đo và lời giải thay thế đã được nêu, hoặc khi chạm giới hạn vòng; khi đó ghi rõ đây vẫn là giả thuyết cần kiểm tra bằng nghiên cứu phù hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phản biện với bác bỏ** — critic tìm điểm yếu và cách cải thiện; không nhất thiết kết luận giả thuyết sai.
- **Nhầm đối trọng với phản biện lần hai** — competitor dựng hướng giải thích hoặc cách tiếp cận cạnh tranh, thay vì chỉ liệt kê khuyết điểm.
- **Nhầm tóm tắt web với đọc từng nguồn** — hypothesizer dùng thông tin đã tóm tắt từ tìm kiếm; luồng này không trực tiếp phân tích từng kết quả như tác tử nghiên cứu.
- **Nhầm đạt giới hạn với được xác nhận** — số vòng tối đa kết thúc quy trình, không chứng minh tính đúng.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả bằng lời của bạn ba tác tử con và thứ tự chúng trao đổi đầu ra.
2. Vì sao bộ tạo giả thuyết trong luồng này dựa vào bản tóm tắt web?
3. Reviewer chấp thuận có thể khẳng định điều gì, và không thể khẳng định điều gì?
4. Nếu vòng lặp dừng ở giới hạn, bạn sẽ trình bày bất đồng còn lại ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong URSA, tác tử hình thành giả thuyết hướng tới mục tiêu nào?

A. Tổ chức các công cụ thành thứ tự chạy cố định  
B. Dùng tìm kiếm web và tranh luận để đề xuất lời giải cho yêu cầu  
C. Tải toàn văn mọi kết quả rồi thay thế nghiên cứu chuyên sâu  
D. Chọn một kết luận chỉ dựa trên số tác tử đồng ý  

**Đáp án:** B. **Giải thích:** Tác tử dùng tìm kiếm web cùng tranh luận nội bộ để hình thành lời giải. Các lựa chọn khác mô tả điều không phải mục tiêu của nó.

### Câu 2

Bộ tạo giả thuyết lấy thông tin web theo cách nào trong mô tả URSA?

A. Dùng bản tóm tắt từ DuckDuckGo, không phân tích trực tiếp từng kết quả riêng lẻ  
B. Chỉ dùng tài liệu do người dùng tải lên, không tìm web  
C. Đọc toàn văn từng trang rồi bỏ qua phần tóm tắt  
D. Dùng phản hồi của reviewer làm nguồn thông tin web duy nhất  

**Đáp án:** A. **Giải thích:** Bộ tạo tìm kiếm bằng DuckDuckGo và dựa vào thông tin đã tóm tắt. Các lựa chọn còn lại không khớp luồng xử lý được mô tả.

### Câu 3

Điều gì phân biệt rõ nhất critic với competitor?

A. Critic tìm web, competitor quyết định số vòng lặp  
B. Critic viết câu trả lời cuối, competitor kiểm tra chính tả  
C. Critic chỉ ra điểm yếu, competitor đề xuất hướng chống lại giả thuyết  
D. Critic tóm tắt câu hỏi, competitor chuyển dữ liệu xuống workflow  

**Đáp án:** C. **Giải thích:** Critic xác định khiếm khuyết; competitor tiếp nhận phê bình và đề xuất cách tiếp cận cạnh tranh. Hai vai trò đều góp phản hồi cho bộ tạo.

### Câu 4

Chọn các nhận định đúng về vòng lặp hypothesizer (chọn nhiều).

A. Phản hồi từ critic và competitor được gửi về bộ tạo để chỉnh sửa giả thuyết  
B. Quy trình có thể dừng khi reviewer chấp thuận hoặc chạm giới hạn vòng  
C. Chạm giới hạn vòng chứng minh giả thuyết đúng về mặt khoa học  
D. Sau khi dừng, kết quả được đặt trong ngữ cảnh câu hỏi ban đầu  

**Đáp án:** A, B, D. **Giải thích:** Phản hồi quay về bộ tạo, quy trình có điều kiện dừng và kết quả cuối được tóm tắt theo câu hỏi ban đầu. Giới hạn vòng không xác nhận tính đúng.

### Câu 5

Đúng hay sai: Trong luồng hypothesizer, bộ tạo giả thuyết phân tích trực tiếp từng kết quả tìm kiếm web riêng lẻ như tác tử nghiên cứu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bộ tạo sử dụng thông tin tóm tắt từ tìm kiếm web; mô tả phân biệt cách này với việc phân tích trực tiếp từng kết quả của tác tử nghiên cứu.

### Câu 6

Nếu reviewer chấp thuận một lời giải, điều đó có nghĩa gì?

A. Mọi giả định của lời giải đã được chứng minh bằng thực nghiệm  
B. Lời giải đã đáp ứng tiêu chí rà soát để kết thúc vòng trong workflow  
C. Các cách giải thích cạnh tranh không còn tồn tại  
D. Tìm kiếm web đã bao quát toàn bộ tri thức liên quan  

**Đáp án:** B. **Giải thích:** Reviewer chấp thuận là điều kiện dừng của quy trình. Nó không tự chứng minh giả thuyết hoặc loại bỏ mọi bất định.

### Câu 7

Nêu ngắn gọn vì sao cần ghi lại điểm chưa chắc chắn khi hypothesizer dừng ở giới hạn vòng lặp. **Đáp án:** Giới hạn vòng chỉ là điều kiện vận hành để dừng, không chứng minh giả thuyết đúng. Ghi lại bất định giúp người dùng và tác tử tiếp theo hiểu phần nào còn tranh luận và cần kiểm tra thêm.

## 12. Tóm tắt kiến thức

- Hypothesizer dùng tìm kiếm web và tranh luận nội bộ để đề xuất lời giải cho yêu cầu.
- Bộ tạo giả thuyết dùng thông tin tóm tắt từ DuckDuckGo, không phân tích trực tiếp từng kết quả riêng lẻ trong luồng này.
- Critic chỉ ra điểm yếu; competitor tiếp nhận phê bình và đề xuất hướng chống lại giả thuyết ban đầu.
- Phản hồi quay về bộ tạo để chỉnh sửa, và vòng lặp dừng khi reviewer chấp thuận hoặc đạt giới hạn tối đa.
- Kết quả được tóm tắt theo câu hỏi ban đầu để trả người dùng hoặc chuyển xuống workflow; dừng không đồng nghĩa đã chứng minh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- URSA: The Universal Research and Scientific Agent.
- Multi-Agent Systems.
- Scientific Hypothesis Testing.

## 14. Bài học tiếp theo

Tiếp tục với [Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học](./06-tac-tu-arxiv-tim-kiem-doc-noi-dung-va-tong-hop-tai.md) để xem một tác tử chuyên làm việc với kho bài báo khoa học tổ chức việc tìm, đọc và tổng hợp tài liệu ra sao.
