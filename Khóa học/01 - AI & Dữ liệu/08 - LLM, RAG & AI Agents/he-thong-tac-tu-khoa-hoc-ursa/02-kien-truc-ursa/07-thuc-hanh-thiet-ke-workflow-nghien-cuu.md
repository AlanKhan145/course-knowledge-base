---
id: "ursa--11"
title: "Thực hành thiết kế workflow nghiên cứu"
description: "Thiết kế workflow nghiên cứu có tác tử, công cụ, bàn giao và tiêu chí hoàn tất rõ ràng."
order: 7
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "workflow-design", "scientific-research"]
objectives:
  - "Giải thích cách biến câu hỏi khoa học thành các bước có đầu ra và tiêu chí kiểm tra."
  - "So sánh vai trò của tác tử lập kế hoạch, nghiên cứu, giả thuyết và thực thi."
  - "Vận dụng cách thiết kế bàn giao dữ liệu và vòng phản hồi trong workflow."
  - "Đánh giá khi nào workflow đủ điều kiện kết thúc hoặc cần con người xem xét."
prerequisites:
  - "Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học"
assessment: true
---

# Thực hành thiết kế workflow nghiên cứu
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến một câu hỏi khoa học thành workflow có bước, tác tử, công cụ, đầu ra bàn giao và tiêu chí hoàn tất. Thiết kế rõ các điểm kiểm tra giúp giảm việc chạy tác vụ không hữu ích và giữ chuyên gia trong vòng quyết định.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Nghiên cứu khoa học thường cần phối hợp đọc tài liệu, hình thành giả thuyết, lập kế hoạch và phân tích dữ liệu. Một yêu cầu lớn như “tìm cách cải thiện một quy trình” chưa đủ để giao cho tác tử: hệ thống cần biết dữ liệu nào được phép dùng, việc gì phải làm và đầu ra nào chứng minh đã hoàn thành. URSA minh họa kiến trúc mô-đun, trong đó các tác tử chuyên trách có thể được ghép thành quy trình tuyến tính hoặc có vòng phản hồi. Bài này chuyển trọng tâm từ hiểu từng tác tử sang thiết kế workflow cho một câu hỏi giả lập.

## 2. Mục tiêu học tập
- [ ] Giải thích cách biến câu hỏi khoa học thành các bước có đầu ra và tiêu chí kiểm tra.
- [ ] So sánh vai trò của tác tử lập kế hoạch, nghiên cứu, giả thuyết và thực thi.
- [ ] Vận dụng cách thiết kế bàn giao dữ liệu và vòng phản hồi trong workflow.
- [ ] Đánh giá khi nào workflow đủ điều kiện kết thúc hoặc cần con người xem xét.

## 3. Kiến thức cần chuẩn bị
Đọc [Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học](./06-tac-tu-arxiv-tim-kiem-doc-noi-dung-va-tong-hop-tai.md). Cần nhớ rằng tác tử là thành phần nhận mục tiêu, dùng ngữ cảnh và có thể gọi công cụ; công cụ thực hiện thao tác cụ thể như tìm kiếm hoặc chạy mã. Một kế hoạch tốt mô tả đầu ra và điều kiện thành công cho từng bước, không chỉ liệt kê động từ.

## 4. Thử đoán trước
1. Một bước nghiên cứu nên bàn giao những thông tin nào cho bước sau?
2. Khi nào workflow nên quay lại sửa giả thuyết thay vì tiếp tục thực thi?
3. Nếu kết quả không đạt tiêu chí, có nên tự động thử vô hạn không?

## 5. Kiến thức cốt lõi

### 5.1. Bắt đầu từ câu hỏi có thể thao tác
Câu hỏi khoa học cần được thu hẹp thành mục tiêu quan sát được. Nêu rõ đối tượng, điều kiện, biến cần so sánh và giới hạn dữ liệu. Câu hỏi “Có cách nào giúp cây con phát triển tốt hơn?” còn mơ hồ. Câu hỏi cụ thể hơn có thể là: “Trong bộ dữ liệu giả lập của một nhà kính, tưới theo lịch cố định hay theo độ ẩm đất có liên hệ với chiều cao cây con sau một giai đoạn quan sát?” Đây là ví dụ minh họa, không phải kết luận khoa học.

Từ câu hỏi, xác định đầu vào: bảng đo, định nghĩa cột, đơn vị, điều kiện thu thập, dữ liệu thiếu và quyền sử dụng. Nếu chưa có dữ liệu, workflow phải ghi rõ cần tìm tài liệu hay đề xuất thiết kế đo, thay vì giả vờ đã có bằng chứng.

### 5.2. Chọn tác tử theo trách nhiệm
**Composable agents** (các tác tử có thể ghép nối) cho phép chia việc theo năng lực. Tác tử lập kế hoạch phân rã mục tiêu thành bước, mỗi bước có tên, mô tả, yêu cầu mã, đầu ra dự kiến và tiêu chí thành công. Tác tử nghiên cứu tìm kiếm và tổng hợp thông tin web; tác tử arXiv xử lý bài báo; tác tử giả thuyết đưa ra phương án rồi nhận phản biện; tác tử thực thi gọi công cụ, ghi tệp hoặc chạy lệnh.

Không phải workflow nào cũng cần đủ mọi tác tử. Nếu câu hỏi chỉ yêu cầu tổng quan tài liệu, thực thi mã có thể không cần. Nếu cần phân tích bảng đã có, tác tử nghiên cứu web có thể chỉ dùng để làm rõ bối cảnh, không thay cho kiểm tra dữ liệu.

### 5.3. Bàn giao có cấu trúc
**Handoff** (bàn giao) là gói thông tin chuyển từ bước này sang bước khác. Gói tốt có dữ liệu hoặc tham chiếu dữ liệu, giả định, kết quả, hạn chế, trạng thái kiểm tra và việc cần làm tiếp. Dùng định dạng cấu trúc như JSON giúp máy đọc nhất quán; phần diễn giải bằng văn bản giúp người nghiên cứu hiểu ý nghĩa.

**Workflow** (quy trình công việc) có thể biểu diễn như sau:

```mermaid
flowchart TD
A["Câu hỏi và đầu vào"] --> B["Lập kế hoạch"]
B --> C["Tìm tài liệu"]
C --> D["Tạo và phản biện giả thuyết"]
D --> E["Phân tích hoặc thực thi"]
E --> F["Kiểm tra tiêu chí"]
F -->|"Đạt"| G["Tổng kết và bàn giao"]
F -->|"Chưa đạt"| D
```

### 5.4. Tiêu chí kết thúc và vòng phản hồi
Tiêu chí hoàn tất cần kiểm chứng được: chẳng hạn mọi bước bắt buộc có đầu ra, kết quả phân tích có thể truy về dữ liệu đầu vào, hạn chế được nêu, và người phụ trách đã duyệt phần cần quyết định chuyên môn. “Tác tử đã trả lời” không đồng nghĩa với “nghiên cứu đã hoàn tất”.

Vòng phản hồi hữu ích khi phản biện phát hiện giả thuyết thiếu căn cứ hoặc phân tích chưa trả lời câu hỏi. Đặt giới hạn lượt lặp và quy tắc dừng: nếu sau số lượt cấu hình mà chưa đạt, báo lỗi hoặc chuyển cho con người. Cấu trúc này tránh lặp vô hạn và làm rõ trạng thái chưa giải quyết.

### 5.5. Bảng thiết kế bước
| Bước | Tác tử hoặc người phụ trách | Đầu vào | Đầu ra bàn giao | Tiêu chí thành công |
|---|---|---|---|---|
| Đặt câu hỏi | Người nghiên cứu và tác tử lập kế hoạch | Mục tiêu ban đầu | Câu hỏi thao tác được | Đối tượng, biến và giới hạn đã nêu |
| Tìm bằng chứng | Tác tử nghiên cứu hoặc arXiv | Câu hỏi và phạm vi | Tóm tắt có thông tin nhận diện tài liệu | Kết quả liên quan, nêu phần chưa chắc chắn |
| Phản biện | Tác tử giả thuyết và người duyệt | Bằng chứng, giả thuyết | Giả thuyết sửa đổi và phản biện | Có thể kiểm tra, không vượt quá bằng chứng |
| Phân tích | Tác tử thực thi | Dữ liệu, kế hoạch, mã/công cụ | Kết quả và nhật ký | Lệnh chạy được, kết quả gắn với đầu vào |

## 6. Giải thích chi tiết
Một workflow được thiết kế tốt giữ liên kết giữa câu hỏi và từng phép biến đổi. Nếu bước tìm tài liệu trả về đoạn tóm tắt không có tên bài hoặc thông tin nhận diện, bước tổng hợp khó kiểm tra. Nếu bước phân tích chỉ gửi một con số mà thiếu cách tạo ra nó, người nhận không thể đánh giá. Vì vậy, đầu ra cần đủ gọn để chuyển tiếp nhưng đủ chi tiết để truy vết.

**Modularity** (tính mô-đun) cho phép thay một tác tử hoặc công cụ mà không viết lại toàn bộ quy trình. Tuy nhiên, mô-đun chỉ hữu ích khi giao diện bàn giao ổn định. Tác tử nghiên cứu nên trả về các trường đã thống nhất; tác tử sau không nên phải đoán “kết luận chính” nằm ở đoạn nào.

> [!TIP] Mẹo thiết kế
> Với mỗi bước, viết trước câu “bước sau cần biết gì?”. Dùng câu trả lời đó để định nghĩa đầu ra bàn giao.

Công cụ cũng cần được chọn theo thao tác cụ thể. Tác tử thực thi URSA gọi các hàm Python bọc công cụ; workspace là nơi chứa tệp làm việc. Kiểm tra an toàn lệnh có thể giảm rủi ro nhưng không bảo đảm an toàn tuyệt đối. Một workflow nghiên cứu thật cần giới hạn quyền, xem xét lệnh và kiểm tra kết quả, nhất là khi thao tác có thể thay đổi dữ liệu.

> [!WARNING] Giới hạn tự động
> Tác tử có thể tạo kế hoạch hoặc tóm tắt trôi chảy nhưng sai, thiếu hoặc không phù hợp với miền chuyên môn. Không dùng việc một bước được “duyệt” nội bộ làm bằng chứng độc lập; quy định điểm chuyên gia kiểm tra khi kết quả ảnh hưởng đến quyết định khoa học quan trọng.

Lặp lại cần có lý do. Trong thiết kế tác tử lập kế hoạch, phản biện xem độ rõ, tính đầy đủ, liên quan, hiệu quả và khả thi; kế hoạch có thể được sửa đến khi được chấp nhận hoặc chạm giới hạn lượt. Chuẩn hóa đầu ra cũng có thể thử lại khi JSON sai định dạng, rồi kết thúc bằng lỗi nếu vượt giới hạn. Cùng nguyên tắc đó áp dụng cho workflow tổng thể: mỗi vòng phải sửa một thiếu sót xác định.

## 7. Ví dụ minh họa
Giả sử nhóm nghiên cứu muốn biết liệu lịch tưới cố định hay tưới theo cảm biến độ ẩm có liên hệ với chiều cao cây con trong dữ liệu nhà kính giả lập.

1. **Chốt đầu vào.** Người nghiên cứu cung cấp bảng với mã chậu, phương pháp tưới, độ ẩm đo được và chiều cao; kèm định nghĩa đơn vị, thời điểm đo và cách đánh dấu thiếu dữ liệu. Lý do: nếu đơn vị hoặc thời điểm khác nhau, so sánh có thể sai.
2. **Lập kế hoạch.** Tác tử lập kế hoạch tách việc thành kiểm tra cấu trúc bảng, tìm tài liệu nền, đề xuất cách so sánh và tổng kết giới hạn. Mỗi việc có đầu ra và tiêu chí. Lý do: bước nhỏ giúp phát hiện sớm thiếu dữ liệu.
3. **Thu thập bối cảnh.** Tác tử nghiên cứu hoặc arXiv tìm tài liệu liên quan, giữ thông tin nhận diện bài và tóm tắt phương pháp. Lý do: một bản tóm tắt không có xuất xứ khó kiểm chứng.
4. **Đề xuất và phản biện.** Tác tử giả thuyết đề xuất rằng phương pháp tưới có thể liên quan đến chiều cao; tác tử phản biện hỏi liệu khác biệt ánh sáng hay giống cây có thể giải thích kết quả. Lý do: phản biện làm lộ biến gây nhiễu trước khi kết luận.
5. **Thực thi phân tích.** Tác tử thực thi kiểm tra dữ liệu, chạy phép so sánh đã được người nghiên cứu chọn và ghi mã, lệnh, kết quả. Không suy ra quan hệ nhân quả chỉ từ tương quan. Lý do: kết quả số cần được diễn giải đúng thiết kế dữ liệu.
6. **Kiểm tra và bàn giao.** Nếu cột thiếu hoặc hai nhóm không thể so sánh theo kế hoạch, quay lại làm rõ dữ liệu; nếu đạt tiêu chí, bàn giao bảng kết quả, phương pháp, giả định và hạn chế cho chuyên gia duyệt. Lý do: trạng thái “đạt” dựa vào tiêu chí, không dựa vào văn phong của câu trả lời.

## 8. Thực hành
Thiết kế workflow cho câu hỏi giả lập: “Trong một bộ dữ liệu lớp học được tạo cho mục đích luyện tập, cách nhắc nghỉ giải lao nào có liên hệ với số lỗi gõ trong bài tập ngắn?” Không đưa ra kết luận thực nghiệm; chỉ thiết kế quy trình.

- [ ] Ghi đầu vào cần có, gồm định nghĩa biến và thông tin thiếu.
- [ ] Chọn các tác tử cần thiết và giải thích một tác tử có thể bỏ qua.
- [ ] Viết tối thiểu ba bước với đầu vào, đầu ra bàn giao và tiêu chí thành công.
- [ ] Nêu một điều kiện quay lại bước trước và một điều kiện kết thúc.
- [ ] Chỉ rõ điểm cần người nghiên cứu duyệt.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Đầu vào gồm mã người học giả lập, loại lời nhắc, số lỗi, độ dài bài tập và thời điểm đo; phải nêu cách xử lý dữ liệu thiếu. Tác tử lập kế hoạch chia việc kiểm tra bảng, xác định phép so sánh phù hợp và tổng kết. Tác tử thực thi kiểm tra dữ liệu rồi chạy phân tích đã được duyệt, bàn giao mã, kết quả và giả định. Tác tử nghiên cứu chỉ cần nếu cần bối cảnh phương pháp hoặc tài liệu; không bắt buộc nếu bài tập chỉ kiểm tra thiết kế quy trình. Nếu biến được định nghĩa không nhất quán thì quay lại làm rõ dữ liệu. Kết thúc khi đầu ra đủ, tiêu chí được kiểm tra và người phụ trách duyệt diễn giải.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm tác tử với công cụ** — tác tử quyết định bước và gọi công cụ; công cụ thực hiện thao tác như tìm kiếm, đọc tệp hoặc chạy lệnh.
- **Nhầm đầu ra với tiêu chí thành công** — “bảng kết quả” là đầu ra; “bảng có đủ cột và truy được về dữ liệu” mới là tiêu chí.
- **Nhầm vòng lặp với thử lại vô hạn** — vòng lặp cần điều kiện sửa, giới hạn lượt và cách thoát khi không đạt.
- **Nhầm tóm tắt với bằng chứng** — tóm tắt giúp đọc nhanh, còn bằng chứng phải có dữ liệu hoặc tài liệu nhận diện và có thể kiểm tra.

## 10. Giải thích bằng lời của bạn
1. Vì sao một câu hỏi nghiên cứu cần được chuyển thành đầu vào và biến rõ ràng?
2. Một gói bàn giao tốt cần có những trường thông tin nào?
3. Khi nào nên đưa kết quả về bước phản biện thay vì tiếp tục?
4. Vì sao chuyên gia vẫn cần duyệt một số kết quả của workflow?

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của việc ghi tiêu chí thành công cho từng bước là gì?

A. Giúp xác định đầu ra nào đủ để bước sau tiếp tục  
B. Làm cho mọi tác tử dùng cùng một mô hình ngôn ngữ  
C. Thay thế việc ghi lại dữ liệu đầu vào  
D. Bảo đảm kết luận khoa học luôn đúng  

**Đáp án:** A. **Giải thích:** Tiêu chí giúp đánh giá bước đã đạt yêu cầu chưa; nó không đồng nhất mô hình, thay dữ liệu hay bảo đảm chân lý.

### Câu 2
Trong workflow, thành phần nào phù hợp nhất để thực hiện lệnh Python qua wrapper công cụ?

A. Tác tử giả thuyết  
B. Tác tử thực thi  
C. Tác tử nghiên cứu  
D. Tác tử arXiv  

**Đáp án:** B. **Giải thích:** Tác tử thực thi gọi công cụ để viết tệp hoặc chạy lệnh; các tác tử khác tập trung vào giả thuyết hay thu thập tài liệu.

### Câu 3
Đâu là bàn giao hữu ích nhất từ bước phân tích cho người duyệt?

A. Một câu kết luận tự tin, không kèm chi tiết  
B. Tệp kết quả không có mô tả cột  
C. Kết quả, cách tạo ra, giả định và hạn chế  
D. Toàn bộ lịch sử hội thoại không phân loại  

**Đáp án:** C. **Giải thích:** Gói này hỗ trợ kiểm tra và diễn giải; các lựa chọn khác thiếu ngữ cảnh hoặc khó sử dụng.

### Câu 4
Workflow nên quay lại bước trước trong trường hợp nào?

A. Đầu ra đạt tiêu chí nhưng người dùng muốn xem bản tóm tắt  
B. Số lượt lặp đã hết và hệ thống cần dừng  
C. Mọi tài liệu đã được tổng hợp đúng định dạng  
D. Phản biện cho thấy giả thuyết dựa trên biến chưa được đo  

**Đáp án:** D. **Giải thích:** Thiếu biến đo ảnh hưởng đến căn cứ của giả thuyết, cần sửa thiết kế hoặc câu hỏi; các tình huống còn lại không tự thân đòi hỏi quay lại.

### Câu 5
Chọn nhiều thành phần nên có trong bàn giao giữa hai bước nghiên cứu (chọn nhiều).

A. Đầu ra hoặc tham chiếu dữ liệu liên quan  
B. Giả định và hạn chế có ảnh hưởng  
C. Trạng thái kiểm tra theo tiêu chí đã đặt  
D. Nhận định không cần xuất xứ để rút ngắn báo cáo  

**Đáp án:** A, B, C. **Giải thích:** Ba mục này giúp bước sau tiếp tục và kiểm tra; nhận định không xuất xứ không tạo được bàn giao đáng tin.

### Câu 6
Đúng hay sai: Nếu tác tử lập kế hoạch đánh dấu kế hoạch được chấp nhận, workflow nghiên cứu đã chứng minh kết luận khoa học là đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Duyệt kế hoạch chỉ cho biết kế hoạch qua một bước kiểm tra nội bộ; kết luận vẫn cần bằng chứng và đánh giá chuyên môn.

### Câu 7
Vì sao cần giới hạn số vòng phản hồi trong workflow nghiên cứu?

**Đáp án:** Giới hạn lượt lặp giúp tránh quy trình chạy không dừng và xác định được lúc báo chưa đạt hoặc chuyển cho người phụ trách. Mỗi vòng cũng cần nhắm vào một thiếu sót cụ thể để tạo tiến triển.

## 12. Tóm tắt kiến thức
- Bắt đầu từ câu hỏi có thể thao tác, đầu vào được định nghĩa và giới hạn rõ.
- Chọn tác tử theo trách nhiệm; không cần đưa mọi tác tử vào mọi quy trình.
- Bàn giao phải đủ cấu trúc để máy xử lý và đủ ngữ cảnh để người kiểm tra.
- Vòng phản hồi cần điều kiện sửa, giới hạn lượt và lối thoát.
- Kết thúc dựa trên tiêu chí kiểm chứng được, có người duyệt ở điểm phù hợp.

## 13. Tài liệu tham khảo
- Hệ tác tử nghiên cứu khoa học với URSA
- The Universal Research and Scientific Agent (URSA)
- Multi-Agent Systems: Algorithmic, Game-Theoretic, and Logical Foundations

## 14. Bài học tiếp theo
Đọc [Ôn tập: Kiến trúc và các tác tử URSA](./08-on-tap-kien-truc-va-cac-tac-tu-ursa.md) để củng cố cách chọn tác tử, công cụ và điểm kiểm tra trong kiến trúc URSA.
