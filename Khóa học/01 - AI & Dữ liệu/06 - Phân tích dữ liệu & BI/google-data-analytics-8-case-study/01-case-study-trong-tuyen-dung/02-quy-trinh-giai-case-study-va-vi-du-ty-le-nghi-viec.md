---
id: "gda-case--02"
title: "Quy trình giải case study và ví dụ dự đoán tỷ lệ nghỉ việc"
description: "Vận dụng sáu bước phân tích dữ liệu để xác định vấn đề, tính tỷ lệ nghỉ việc và trình bày khuyến nghị thận trọng."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "case-study", "ty-le-nghi-viec"]
objectives:
  - "Giải thích cách sáu bước phân tích dữ liệu hỗ trợ giải case study."
  - "Phân biệt ba việc trọng tâm của case study với sáu bước phân tích."
  - "Tính tỷ lệ nghỉ việc theo phòng ban và kiểm tra tỷ lệ chung."
  - "Đề xuất cách trình bày phát hiện, khuyến nghị và giới hạn của kết luận."
prerequisites:
  - "Case study là gì và nhà tuyển dụng dùng nó ra sao"
assessment: true
---

# Quy trình giải case study và ví dụ dự đoán tỷ lệ nghỉ việc
> [!SUMMARY] Tóm tắt nhanh
> Bài này chuyển một đề bài về tỷ lệ nghỉ việc thành quy trình có thể thực hiện, từ làm rõ câu hỏi đến trình bày khuyến nghị. Bạn sẽ tập tính tỷ lệ trên dữ liệu giả định và thấy vì sao một chênh lệch giữa các phòng ban chưa đủ để kết luận nguyên nhân.

## 1. Tổng quan
Case study tuyển dụng thường yêu cầu bạn xử lý một vấn đề thực tế bằng dữ liệu rồi trình bày cách suy nghĩ của mình. Bài trước, [Case study là gì và nhà tuyển dụng dùng nó ra sao](./01-case-study-la-gi-va-nha-tuyen-dung-dung-no-ra-sao.md), giới thiệu mục đích của dạng bài này. Ở đây, ta tập trung vào quy trình: hiểu vấn đề, thu thập và phân tích dữ liệu, rồi chia sẻ kết quả và khuyến nghị. Đề bài xuyên suốt là dự đoán tỷ lệ nghỉ việc nhân viên, dùng một tệp dữ liệu được cung cấp sẵn và nộp bài thuyết trình phân tích cùng khuyến nghị.

## 2. Mục tiêu học tập
- [ ] Giải thích cách sáu bước phân tích dữ liệu hỗ trợ giải case study.
- [ ] Phân biệt ba việc trọng tâm của case study với sáu bước phân tích.
- [ ] Tính tỷ lệ nghỉ việc theo phòng ban và kiểm tra tỷ lệ chung.
- [ ] Đề xuất cách trình bày phát hiện, khuyến nghị và giới hạn của kết luận.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Case study là gì và nhà tuyển dụng dùng nó ra sao](./01-case-study-la-gi-va-nha-tuyen-dung-dung-no-ra-sao.md) để nhớ rằng nhà tuyển dụng quan tâm cả quá trình lập luận, không chỉ một con số cuối cùng. Hai ý cần nhớ: câu hỏi phân tích phải gắn với quyết định cần đưa ra; dữ liệu có thể cho thấy nhóm nào khác biệt nhưng không tự giải thích vì sao khác biệt.

## 4. Thử đoán trước
1. Nếu một phòng ban có tỷ lệ nghỉ việc cao nhất trong bảng, bạn đã biết nguyên nhân chưa?
2. Sáu bước phân tích dữ liệu giúp ta làm những việc gì trước khi đề xuất hành động?
3. Khi các phòng ban có quy mô khác nhau, nên so sánh số người nghỉ hay tỷ lệ nghỉ?

## 5. Kiến thức cốt lõi

### 5.1. Ba việc trọng tâm
Một case study có thể được nhìn qua ba việc lớn: tìm hiểu vấn đề; thu thập và phân tích dữ liệu; đưa ra kết quả và khuyến nghị. Đây là cách nhóm công việc để dễ hình dung. Để thực hiện chúng có trình tự, ta dùng **data analysis process** (quy trình phân tích dữ liệu) gồm sáu bước: **Ask** (hỏi), **Prepare** (chuẩn bị), **Process** (xử lý), **Analyze** (phân tích), **Share** (chia sẻ) và **Act** (hành động).

```mermaid
flowchart LR
A["Ask - làm rõ câu hỏi"] --> B["Prepare - chuẩn bị dữ liệu"] --> C["Process - làm sạch dữ liệu"] --> D["Analyze - tìm phát hiện"] --> E["Share - trình bày kết quả"] --> F["Act - đề xuất hành động"]
```

Ba việc là các chặng lớn; sáu bước mô tả thao tác cụ thể hơn bên trong. Một số bước có thể lặp lại khi phát hiện dữ liệu thiếu hoặc câu hỏi ban đầu chưa rõ.

### 5.2. Ánh xạ ba việc với sáu bước

| Việc trọng tâm | Các bước phù hợp | Câu hỏi dẫn đường |
|---|---|---|
| Tìm hiểu vấn đề | Ask | Cần trả lời điều gì và ai sẽ dùng câu trả lời? |
| Thu thập và phân tích dữ liệu | Prepare, Process, Analyze | Có dữ liệu nào, dữ liệu có đáng tin và cho thấy điều gì? |
| Đưa ra kết quả và khuyến nghị | Share, Act | Nên truyền đạt phát hiện ra sao và bước tiếp theo là gì? |

### 5.3. Tỷ lệ nghỉ việc
**Attrition rate** (tỷ lệ nghỉ việc) trong ví dụ này được tính bằng số người nghỉ trong kỳ chia cho số nhân sự bình quân trong kỳ, rồi nhân 100%. Mẫu số là số bình quân để phản ánh quy mô nhân sự trong cả kỳ; cần thống nhất định nghĩa kỳ và cách tính với người giao đề trước khi phân tích. Khi so sánh đơn vị có quy mô khác nhau, tỷ lệ thường hữu ích hơn số đếm thô.

### 5.4. Nghĩa của “dự đoán” trong phạm vi này
Trong phạm vi các khóa đã học, “dự đoán tỷ lệ nghỉ việc” có thể được xử lý bằng cách mô tả xu hướng, nhận diện nhóm có rủi ro cao hơn và đưa ra khuyến nghị cần kiểm chứng. Xây dựng mô hình học máy để dự đoán từng cá nhân hay tỷ lệ tương lai là việc khác và nằm ngoài phạm vi này. Không nên gọi một so sánh mô tả là dự báo chính xác.

## 6. Giải thích chi tiết

### Bắt đầu từ quyết định
Ở bước Ask, hãy xác định người dùng kết quả và quyết định họ cần đưa ra. Câu “Tỷ lệ nghỉ việc là bao nhiêu?” có thể chưa đủ. Hỏi thêm: phạm vi thời gian nào, toàn tổ chức hay theo phòng ban, và kết quả sẽ hỗ trợ quyết định gì? Nếu kỳ đo thay đổi giữa các phòng ban, phép so sánh có thể gây hiểu nhầm.

### Kiểm tra dữ liệu trước khi phân tích
Ở Prepare, xác nhận tệp được cung cấp có các trường cần thiết, chẳng hạn phòng ban, số nhân sự bình quân và số người nghỉ trong kỳ. Ở Process, kiểm tra giá trị thiếu, tên phòng ban không thống nhất, bản ghi trùng và mẫu số bằng không. Không tự điền số thiếu chỉ để có thể tính; cần ghi lại cách xử lý và giới hạn còn lại.

> [!TIP] Kiểm tra mẫu số
> Trước khi tính tỷ lệ, xác nhận tử số và mẫu số cùng phạm vi phòng ban và cùng kỳ. Tỷ lệ đúng công thức vẫn có thể sai ý nghĩa nếu ghép số liệu khác kỳ.

### Đọc phát hiện có giới hạn
Ở Analyze, tính tỷ lệ, so sánh và tìm điểm đáng chú ý. Một tỷ lệ cao là tín hiệu để hỏi tiếp, không phải bằng chứng cho thấy chính sách, quản lý hay điều kiện làm việc gây ra nghỉ việc. Các yếu tố khác như cơ cấu vị trí, thời gian đo hoặc biến động nhỏ có thể ảnh hưởng. Muốn nói về nguyên nhân cần thêm dữ liệu và thiết kế phân tích phù hợp.

> [!WARNING] Không suy ra nguyên nhân
> Bảng đếm đơn giản cho thấy những gì đã quan sát được. Nó không chứng minh quan hệ nhân quả. Hãy trình bày giả thuyết như câu hỏi cần kiểm tra, không biến chúng thành kết luận.

### Chia sẻ và hành động
Ở Share, chọn biểu đồ và câu chữ giúp người nghe hiểu quy mô, tỷ lệ và giới hạn. Ở Act, khuyến nghị nên cụ thể nhưng vừa với bằng chứng, ví dụ đề nghị kiểm tra thêm dữ liệu hoặc trao đổi với bộ phận liên quan trước khi thử thay đổi. Dữ liệu nhân sự là dữ liệu cá nhân nhạy cảm: chỉ dùng dữ liệu được phép, hạn chế thông tin nhận diện và ẩn danh khi chia sẻ. Module 2 sẽ bàn kỹ hơn về trung thực, quyền sở hữu và dữ liệu công khai khi đưa dự án vào danh mục công việc.

## 7. Ví dụ minh họa
Giả sử một tổ chức muốn xem tỷ lệ nghỉ việc theo năm phòng ban trong cùng một kỳ. Bảng dưới hoàn toàn là số giả định để minh họa cách tính, không phải số liệu thống kê thực tế.

| Phòng ban | Nhân sự bình quân | Số người nghỉ | Phép tính | Tỷ lệ nghỉ việc |
|---|---:|---:|---|---:|
| Bán hàng | 40 | 6 | 6 ÷ 40 × 100% | 15% |
| Hỗ trợ | 30 | 3 | 3 ÷ 30 × 100% | 10% |
| Vận hành | 50 | 5 | 5 ÷ 50 × 100% | 10% |
| Sản phẩm | 20 | 4 | 4 ÷ 20 × 100% | 20% |
| Tài chính | 10 | 1 | 1 ÷ 10 × 100% | 10% |

Làm theo sáu bước:

1. **Ask:** Câu hỏi là tỷ lệ nghỉ việc trong kỳ theo phòng ban ra sao, và nhóm nào cần được xem xét thêm?
2. **Prepare:** Lấy tệp được cung cấp, xác nhận kỳ đo và định nghĩa hai cột số liệu. Trong ví dụ, mọi phòng ban dùng cùng kỳ.
3. **Process:** Kiểm tra rằng số người nghỉ không âm và không vượt quá quy mô hợp lý; xác nhận không có phòng ban bị ghi hai cách khác nhau.
4. **Analyze:** Tính từng hàng. Ví dụ Bán hàng: 6 ÷ 40 = 0,15, nên tỷ lệ là 15%. Sản phẩm: 4 ÷ 20 = 0,20, nên tỷ lệ là 20%.
5. **Kiểm tra tổng:** Nhân sự bình quân tổng cộng là 40 + 30 + 50 + 20 + 10 = 150. Số người nghỉ là 6 + 3 + 5 + 4 + 1 = 19. Tỷ lệ chung là 19 ÷ 150 × 100% = 12,67% (làm tròn hai chữ số). Kiểm tra chéo: tỷ lệ chung cũng nằm giữa tỷ lệ thấp nhất 10% và cao nhất 20%, phù hợp với các nhóm có quy mô khác nhau.
6. **Share và Act:** Sản phẩm có tỷ lệ cao nhất trong bảng (20%), nhưng chỉ là điểm cần tìm hiểu. Có thể đề nghị kiểm tra dữ liệu qua các kỳ, xem cơ cấu vai trò và thời gian làm việc, rồi trao đổi với nhóm phụ trách để tìm bối cảnh. Không kết luận nguyên nhân từ bảng này.

Trước khi kết luận, hãy hỏi: kỳ đo có đủ dài và giống nhau ở mọi phòng ban không? Nhóm Sản phẩm có thay đổi cơ cấu nhân sự hoặc tuyển dụng mới trong kỳ không? Có dữ liệu bổ sung được phép sử dụng về thâm niên hoặc loại vị trí để kiểm tra giả thuyết không? Sự khác biệt có thể đi cùng một yếu tố mà không phải do yếu tố đó gây ra.

Một bài thuyết trình có thể chia thành năm phần: vấn đề cần trả lời; dữ liệu và phương pháp; phát hiện chính; khuyến nghị; hạn chế. Nêu rõ tỷ lệ chung, nhóm cao nhất, cách làm tròn và những câu hỏi chưa có dữ liệu trả lời. Điều này giúp người nghe phân biệt quan sát với đề xuất.

## 8. Thực hành
Giả sử nhóm phân tích nhận bảng dưới đây cho cùng một kỳ. Hãy tính tỷ lệ từng phòng ban, tìm nhóm cao nhất, tính tỷ lệ chung và viết hai câu khuyến nghị thận trọng.

| Phòng ban | Nhân sự bình quân | Số người nghỉ |
|---|---:|---:|
| Chăm sóc khách hàng | 25 | 5 |
| Kho | 40 | 4 |
| Thiết kế | 15 | 3 |
| Kế toán | 20 | 2 |

- [ ] Tính từng tỷ lệ bằng công thức đã nêu.
- [ ] Cộng riêng nhân sự bình quân và số người nghỉ.
- [ ] Tính tỷ lệ chung từ hai tổng số.
- [ ] Viết hai câu: một câu mô tả phát hiện, một câu đề xuất bước kiểm tra tiếp theo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Chăm sóc khách hàng: 5 ÷ 25 × 100% = 20%. Kho: 4 ÷ 40 × 100% = 10%. Thiết kế: 3 ÷ 15 × 100% = 20%. Kế toán: 2 ÷ 20 × 100% = 10%. Chăm sóc khách hàng và Thiết kế cùng cao nhất với 20%.

Tổng nhân sự bình quân là 100; tổng số người nghỉ là 14. Tỷ lệ chung là 14 ÷ 100 × 100% = 14%. Khuyến nghị mẫu: “Hai nhóm có tỷ lệ cao nhất nên được kiểm tra thêm ở các kỳ khác để xem xu hướng có lặp lại không. Trước khi đề xuất thay đổi, hãy xác nhận định nghĩa kỳ đo và trao đổi với người phụ trách về bối cảnh, đồng thời chỉ dùng dữ liệu nhân sự được phép.” Đây là bước tìm hiểu thêm, không khẳng định nguyên nhân.
</details>

## 9. Những lỗi thường gặp
- **Nhầm số người nghỉ với tỷ lệ nghỉ việc** — số đếm phụ thuộc quy mô; tỷ lệ đặt số nghỉ trong tương quan với nhân sự bình quân.
- **Nhầm phát hiện với nguyên nhân** — phát hiện mô tả khác biệt; nguyên nhân cần bằng chứng phù hợp hơn.
- **Nhầm mô tả xu hướng với mô hình dự đoán** — nhận diện nhóm đáng chú ý không đồng nghĩa đã dự báo chính xác tương lai.
- **Nhầm khuyến nghị với kết luận chắc chắn** — khuyến nghị có thể là bước kiểm tra tiếp theo, nhất là khi dữ liệu còn giới hạn.

## 10. Giải thích bằng lời của bạn
1. Vì sao một case study cần bắt đầu bằng câu hỏi rõ ràng?
2. Ba việc trọng tâm liên hệ với sáu bước phân tích dữ liệu như thế nào?
3. Vì sao tỷ lệ có thể phù hợp hơn số người nghỉ khi so sánh phòng ban?
4. Bạn sẽ trình bày thế nào để người nghe không hiểu nhầm mối liên hệ là nguyên nhân?

## 11. Câu hỏi ôn tập

### Câu 1
Trong một case study về nghỉ việc, hành động nào phù hợp nhất ở bước Ask?

A. Làm rõ kỳ đo, phạm vi so sánh và người sẽ dùng kết quả  
B. Chọn màu biểu đồ trước khi biết câu hỏi cần trả lời  
C. Xóa mọi dòng có giá trị khác biệt mà không ghi lại  
D. Đề xuất thay đổi chính sách trước khi xem dữ liệu  

**Đáp án:** A. **Giải thích:** Ask làm rõ vấn đề và nhu cầu quyết định; B thuộc khâu trình bày, C là xử lý thiếu căn cứ, D đi trước bằng chứng.

### Câu 2
Một phòng ban có 8 người nghỉ, phòng ban khác có 4 người nghỉ. Điều gì cần xem thêm để so sánh mức nghỉ việc công bằng hơn?

A. Tên người quản lý của từng phòng ban  
B. Nhân sự bình quân và kỳ đo của từng phòng ban  
C. Màu được dùng trong biểu đồ  
D. Thứ tự các phòng ban trong tệp  

**Đáp án:** B. **Giải thích:** Số nghỉ cần đặt cạnh quy mô và cùng kỳ đo để tính tỷ lệ có thể so sánh.

### Câu 3
Tỷ lệ nghỉ việc theo định nghĩa trong bài được tính thế nào?

A. Nhân sự bình quân chia số người nghỉ rồi nhân 100%  
B. Số người nghỉ cộng nhân sự bình quân  
C. Số người nghỉ chia nhân sự bình quân rồi nhân 100%  
D. Số người nghỉ chia số phòng ban rồi nhân 100%  

**Đáp án:** C. **Giải thích:** Tử số là số người nghỉ trong kỳ, mẫu số là nhân sự bình quân trong kỳ; A đảo ngược, B và D không đo tỷ lệ này.

### Câu 4
Giả sử Phòng M có tỷ lệ nghỉ việc cao nhất trong bảng của cùng một kỳ. Nhận định nào phù hợp nhất? (chọn nhiều)

A. Có thể kết luận chính sách của Phòng M gây ra nghỉ việc.  
B. Nên xem đây là tín hiệu để kiểm tra thêm bối cảnh và dữ liệu qua các kỳ.  
C. Có thể nêu Phòng M có tỷ lệ cao nhất trong dữ liệu đã phân tích.  
D. Có thể bỏ qua quy mô nhân sự vì tỷ lệ đã cao.  

**Đáp án:** B, C. **Giải thích:** B đề xuất bước kiểm tra phù hợp; C mô tả quan sát. A kết luận nhân quả quá sớm, D bỏ qua các bước kiểm tra dữ liệu và bối cảnh.

### Câu 5
Đúng hay sai: “Nếu hai biến cùng thay đổi trong dữ liệu, điều đó tự nó chứng minh biến này gây ra biến kia.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cùng biến động cho thấy mối liên hệ có thể có, nhưng không tự chứng minh quan hệ nhân quả.

### Câu 6
Trong phạm vi các khóa đã học, “dự đoán tỷ lệ nghỉ việc” nên được hiểu thế nào?

A. Chắc chắn dự báo chính xác tỷ lệ tương lai cho từng cá nhân  
B. Mô tả xu hướng, nhận diện nhóm đáng chú ý và đưa khuyến nghị cần kiểm chứng  
C. Thay thế hoàn toàn việc kiểm tra chất lượng dữ liệu  
D. Kết luận nguyên nhân chỉ từ số đếm theo phòng ban  

**Đáp án:** B. **Giải thích:** Cách hiểu này phù hợp với phân tích mô tả và khuyến nghị trong phạm vi đã học; các lựa chọn còn lại phóng đại khả năng hoặc bỏ qua giới hạn.

### Câu 7
Nêu hai nội dung nên có trong bài thuyết trình và một giới hạn cần nói rõ khi trình bày tỷ lệ nghỉ việc theo phòng ban.

**Đáp án:** Bài thuyết trình nên nêu dữ liệu và phương pháp, phát hiện chính, khuyến nghị cùng hạn chế. Một giới hạn cần nói rõ là chênh lệch tỷ lệ chưa chứng minh nguyên nhân; cần kiểm tra thêm bối cảnh và chất lượng dữ liệu.

## 12. Tóm tắt kiến thức
- Case study đi từ hiểu vấn đề đến phân tích dữ liệu rồi chia sẻ kết quả và khuyến nghị.
- Sáu bước Ask, Prepare, Process, Analyze, Share, Act biến ba việc lớn thành quy trình cụ thể.
- Tỷ lệ nghỉ việc trong ví dụ bằng số người nghỉ chia nhân sự bình quân trong cùng kỳ, nhân 100%.
- Tỷ lệ cao là dấu hiệu để tìm hiểu thêm, không tự chứng minh nguyên nhân.
- Trình bày cần nêu dữ liệu, phương pháp, phát hiện, khuyến nghị và giới hạn; dữ liệu nhân sự phải được bảo vệ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Khóa 8: Complete a Case Study.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./03-on-tap-module-1.md) để củng cố cách dùng thuật ngữ và tự kiểm tra trước khi chuyển sang xây dựng danh mục công việc.
