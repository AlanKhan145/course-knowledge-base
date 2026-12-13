---
id: "gda-share--01"
title: "Truyền đạt insight bằng dữ liệu: trực quan hóa dữ liệu là gì và vì sao quan trọng"
description: "Giải thích vai trò của trực quan hóa dữ liệu và vận dụng hai nhiệm vụ cốt lõi để biến dữ liệu thành thông tin dễ hiểu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "truc-quan-hoa", "ke-chuyen-du-lieu"]
objectives:
  - "Giải thích trực quan hóa dữ liệu và hai nhiệm vụ chính của nó."
  - "Nêu vai trò của trực quan hóa trong phân tích và kể chuyện dữ liệu."
  - "Phân biệt việc đọc hình ảnh trực quan với việc tạo hình ảnh từ dữ liệu thô."
  - "Vận dụng nguyên tắc cân bằng lượng thông tin để trình bày một insight."
prerequisites:
  - "Khuyến nghị đã học Khóa 1 đến Khóa 5 hoặc biết sáu bước phân tích dữ liệu và đã làm quen bảng tính cơ bản"
assessment: true
---

# Truyền đạt insight bằng dữ liệu: trực quan hóa dữ liệu là gì và vì sao quan trọng
> [!SUMMARY] Tóm tắt nhanh
> Trực quan hóa biến dữ liệu thành hình ảnh giúp người xem nhận ra thông tin, xu hướng và mối liên hệ. Bài này giới thiệu cách nhà phân tích dùng hình ảnh để hiểu dữ liệu và truyền đạt insight cho người cần ra quyết định.

## 1. Tổng quan
Phân tích dữ liệu giúp tổ chức nhận ra xu hướng và thông tin hữu ích để đưa ra quyết định. Nhưng kết quả phân tích chỉ có giá trị khi người cần sử dụng hiểu được nó. Các bên liên quan thường thiếu thời gian, dữ liệu hoặc chuyên môn để tự tìm ra câu chuyện nằm trong những bảng số liệu. Nhà phân tích vì thế cần biết cách truyền đạt câu chuyện dữ liệu. Đây là bài mở đầu Module 1; các bài tiếp theo sẽ đi sâu vào tiêu chí thiết kế và cách chọn biểu đồ.

## 2. Mục tiêu học tập
- [ ] Giải thích trực quan hóa dữ liệu và hai nhiệm vụ chính của nó.
- [ ] Nêu vai trò của trực quan hóa trong phân tích và kể chuyện dữ liệu.
- [ ] Phân biệt việc đọc hình ảnh trực quan với việc tạo hình ảnh từ dữ liệu thô.
- [ ] Vận dụng nguyên tắc cân bằng lượng thông tin để trình bày một insight.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa nên không có bài trước để liên kết. Bạn nên có kiến thức từ Khóa 1 đến Khóa 5 của chứng chỉ, gồm sáu bước Ask–Act, làm sạch và phân tích dữ liệu bằng bảng tính và SQL. Bài vẫn nhắc lại các ý cần thiết để bạn có thể học độc lập.

Hai khái niệm cần nhớ: dữ liệu thô là các quan sát chưa được trình bày để người xem dễ nhận ra ý nghĩa; insight là thông tin hữu ích được rút ra từ phân tích, chẳng hạn một xu hướng đáng chú ý hoặc mối liên hệ cần tìm hiểu.

## 4. Thử đoán trước
1. Vì sao một bảng số liệu đầy đủ vẫn có thể khiến người xem khó nhận ra xu hướng?
2. Trực quan hóa chỉ hữu ích khi tạo biểu đồ, hay cả khi đọc và phân tích biểu đồ?
3. Làm thế nào để một hình ảnh vừa đủ thông tin mà không khiến khán giả bị phân tâm?

## 5. Kiến thức cốt lõi

### 5.1. Trực quan hóa dữ liệu là gì?
**Data visualization** (trực quan hóa dữ liệu) là việc biểu diễn và trình bày dữ liệu dưới dạng hình ảnh như biểu đồ, đồ thị hoặc bản đồ. Thay vì buộc người xem tự dò từng con số, hình ảnh sắp xếp dữ liệu để thông tin trở nên rõ ràng, dễ tiếp cận và dễ trao đổi hơn.

Trực quan hóa vừa là công cụ phân tích, vừa là cách truyền đạt. Khi dữ liệu phức tạp được thể hiện phù hợp, người xem có thể nhận ra mô hình, xu hướng và mối quan hệ giữa các yếu tố. Hình ảnh cũng có thể thu hút chú ý, khơi gợi ý tưởng và thúc đẩy thảo luận.

### 5.2. Hai nhiệm vụ chính
Người làm phân tích sử dụng trực quan hóa theo hai hướng bổ trợ nhau:

| Nhiệm vụ | Người làm gì? | Mục đích |
|---|---|---|
| Đọc và diễn giải | Xem hình ảnh trực quan, đặt câu hỏi về mẫu hình và rút kết luận | Hiểu dữ liệu, nhận ra thông tin cần quan tâm |
| Tạo hình ảnh | Chuyển dữ liệu thô thành biểu đồ, bản đồ hoặc hình thức phù hợp | Truyền đạt insight và kể câu chuyện từ dữ liệu |

Hai nhiệm vụ thường lặp lại: người phân tích xem dữ liệu, tìm điều đáng chú ý, tạo hình ảnh để kiểm tra cách diễn giải rồi chỉnh hình ảnh để truyền đạt kết quả rõ hơn.

### 5.3. Từ phân tích đến quyết định
Phân tích dữ liệu bao gồm thu thập và phân tích dữ liệu để tìm xu hướng, thông tin hữu ích. Sau đó, nhà phân tích dùng biểu đồ và hình ảnh để kể câu chuyện từ dữ liệu. Khi người ra quyết định hiểu được kết quả, doanh nghiệp có cơ sở tốt hơn để lựa chọn hành động.

Trực quan hóa là một phần quan trọng của kể chuyện dữ liệu và là chìa khóa để trình bày kết quả phân tích. Nó giúp khán giả hiểu góc nhìn và suy nghĩ của nhà phân tích, nhưng không thay thế việc kiểm tra dữ liệu hay giải thích giới hạn của kết luận.

### 5.4. Từ bản đồ đến máy tính
Tài liệu khóa học đưa ra một số ví dụ lịch sử để minh họa sự phát triển của trực quan hóa. Bản đồ thế giới năm 1502 là ví dụ về cách thể hiện dữ liệu địa lý. Khi việc khám phá vùng đất mới mở rộng, các nhà làm bản đồ tiếp tục cải tiến cách mô tả địa lý. Tài liệu cũng nêu biểu đồ cột năm 1821 như một ví dụ về dạng biểu đồ xuất hiện trong thế kỷ 18–19.

Đến thập niên 1990, lượng dữ liệu lớn khiến trực quan hóa phát triển nhanh hơn; máy tính hỗ trợ thu thập, phân tích và tạo hình ảnh. Đây là các mốc ví dụ trong tài liệu khóa học, không phải khẳng định về hình ảnh trực quan đầu tiên hay người sáng tạo đầu tiên.

### 5.5. Vì sao hình ảnh giúp ích?
Nếu chỉ xem từng điểm dữ liệu hoặc từng bảng thông tin, người xem có thể khó nhận ra xu hướng và mối liên hệ. Hình ảnh sắp xếp thông tin theo một cách có thể nhìn thấy, nhờ đó làm rõ ý nghĩa và truyền tải thông tin ngắn gọn, sinh động hơn.

Có nhiều cách thể hiện dữ liệu, nên người phân tích có thể chọn hình thức phù hợp với câu hỏi và khán giả. Hình ảnh có thể tăng sự hiểu biết, tạo kết nối cảm xúc và khuyến khích tham gia. Tuy nhiên, màu sắc và hình dạng chỉ nên hỗ trợ thông điệp; bản thân chúng không chứng minh một kết luận.

## 6. Giải thích chi tiết

### Khán giả cần câu chuyện, không chỉ các con số
Bên liên quan thường có ít thời gian để tự rà soát dữ liệu và có thể không có chuyên môn phân tích. Nhà phân tích giúp họ bằng cách xác định điều đáng chú ý, trình bày bằng hình ảnh phù hợp và giải thích ý nghĩa trong bối cảnh. Một hình ảnh tốt giúp người xem nhanh chóng hiểu điểm chính, đồng thời vẫn cho phép họ kiểm tra thông tin cần thiết.

Kỹ năng chia sẻ câu chuyện dữ liệu gồm hiểu trực quan hóa và tầm quan trọng của nó, lập kế hoạch để hình ảnh dễ hiểu và dễ tiếp cận, rồi dùng công cụ như Tableau để tạo trực quan hóa từ kết quả phân tích. Khi trình bày, hãy dự đoán câu hỏi của các bên liên quan và xem phản hồi là thông tin giúp cải thiện thông điệp.

### Hình ảnh cần đủ thông tin
Hiển thị quá nhiều dữ liệu có thể gây xao lạc; hiển thị quá ít có thể khiến kết quả mơ hồ. Mục tiêu là cung cấp vừa đủ thông tin để khán giả hiểu thông điệp mà không bị dẫn đến hiểu nhầm. Điều này đòi hỏi người thiết kế cân nhắc câu hỏi, dữ liệu cần thiết và mức độ quen thuộc của người xem.

> [!TIP] Mẹo
> Trước khi tạo biểu đồ, viết một câu trả lời cho câu hỏi: “Người xem cần hiểu điều gì sau khi nhìn hình ảnh này?” Dùng câu đó làm tiêu chí chọn nội dung cần hiển thị.

> [!WARNING] Cảnh báo
> Một hình ảnh bắt mắt không đồng nghĩa với một kết luận đúng. Nếu dữ liệu bị lược bỏ ngữ cảnh, sắp xếp thiếu hợp lý hoặc thể hiện quá ít thông tin, người xem có thể hiểu sai. Hai ví dụ biểu đồ gây hiểu nhầm sẽ được phân tích kỹ trong bài “Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm”.

> [!NOTE] Ghi chú
> Quy tắc 5 giây và 5 giây là nguyên tắc định hướng sẽ được học chi tiết ở bài “Tạo hình ảnh trực quan hiệu quả: quy tắc 5 giây, bốn yếu tố của McCandless và Trifecta của Kaiser Fung”. Ở mức nhập môn, hãy nhớ rằng người xem cần nhận ra thông điệp chính nhanh chóng và có thể dành thêm thời gian để kiểm tra, hiểu sâu hình ảnh.

### Vai trò của sáng tạo
Trực quan hóa kết hợp dữ liệu với sáng tạo. Dữ liệu cung cấp bằng chứng; lựa chọn cách sắp xếp và trình bày giúp bằng chứng trở nên dễ hiểu, thu hút. Tính sáng tạo hữu ích khi nó làm dữ liệu dễ tiếp cận hoặc gợi mở câu hỏi mới. Nó không nên làm người xem mất tập trung khỏi thông tin quan trọng.

## 7. Ví dụ minh họa
Giả sử một cửa hàng ghi lại số đơn hàng mỗi ngày trong một tháng. Nhà quản lý muốn biết liệu lượng đơn có giảm vào cuối tuần hay không. Đây là ví dụ giả định, không phải số liệu thực tế.

1. **Xác định câu hỏi.** Cần so sánh số đơn theo ngày trong tuần, thay vì chỉ hỏi tổng đơn cả tháng.
2. **Đọc dữ liệu.** Nhà phân tích rà soát các quan sát và kiểm tra xem có đủ ngày, có ngày thiếu dữ liệu hay không. Việc này giúp tránh nhầm một khoảng trống dữ liệu với mức giảm đơn hàng.
3. **Tạo hình ảnh.** Có thể nhóm hoặc trình bày số đơn theo ngày trong tuần bằng biểu đồ phù hợp. Hình ảnh cho phép người xem so sánh các nhóm nhanh hơn so với rà từng dòng trong bảng.
4. **Diễn giải có giới hạn.** Nếu cuối tuần có ít đơn hơn trong dữ liệu, đó là một xu hướng quan sát được. Chưa thể kết luận nguyên nhân nếu chưa xem xét các yếu tố khác.
5. **Truyền đạt.** Tiêu đề và lời giải thích cần nêu rõ khoảng thời gian, cách nhóm ngày và điểm cần chú ý. Nếu hiển thị mọi chi tiết không liên quan, người xem có thể mất tập trung; nếu chỉ đưa ra một kết luận mà không có ngữ cảnh, họ khó đánh giá kết quả.

Ví dụ cho thấy hai nhiệm vụ chính gắn liền: phân tích hình ảnh để rút kết luận và tạo hình ảnh từ dữ liệu thô để người khác hiểu kết luận ấy.

## 8. Thực hành
**Đề bài:** Một nhóm vận hành có bảng ghi thời gian xử lý từng yêu cầu hỗ trợ. Trưởng nhóm bận và chưa quen đọc bảng dữ liệu. Hãy đề xuất cách trình bày để giúp trưởng nhóm nhận ra liệu thời gian xử lý có thay đổi theo ngày trong tuần hay không. Không cần tính số liệu cụ thể.

- [ ] Viết câu hỏi mà hình ảnh cần trả lời.
- [ ] Nêu hình thức trực quan bạn sẽ cân nhắc và lý do.
- [ ] Chỉ ra thông tin tối thiểu cần có để người xem hiểu hình ảnh.
- [ ] Nêu một giới hạn cần giải thích để tránh kết luận quá mức.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Có thể đặt câu hỏi: thời gian xử lý có khác nhau theo ngày trong tuần không? Hãy cân nhắc biểu đồ cho phép so sánh các ngày hoặc nhóm ngày, tùy cách dữ liệu được ghi. Cần nêu rõ đơn vị thời gian, khoảng thời gian quan sát và cách nhóm dữ liệu. Nếu thấy một ngày có thời gian xử lý dài hơn, hãy mô tả đó là khác biệt trong dữ liệu; không tự khẳng định nguyên nhân nếu chưa phân tích thêm. Lựa chọn biểu đồ cụ thể sẽ được học trong các bài về dạng biểu đồ và cách chọn biểu đồ.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm trực quan hóa với trang trí** — hình ảnh cần làm rõ dữ liệu; màu sắc và hình dạng không thể thay cho bằng chứng.
- **Nhầm đọc biểu đồ với tạo biểu đồ** — đọc giúp hiểu và rút kết luận; tạo biểu đồ giúp chuyển dữ liệu thành hình ảnh để truyền đạt.
- **Nhầm xu hướng với nguyên nhân** — một xu hướng cho biết điều gì xảy ra trong dữ liệu, chưa đủ để giải thích vì sao.
- **Nhầm càng nhiều thông tin càng tốt** — quá nhiều gây xao lạc, quá ít gây mơ hồ; hãy hiển thị vừa đủ để hiểu đúng.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. Trực quan hóa dữ liệu là gì? Hãy giải thích bằng lời của bạn.
2. Vì sao các bên liên quan cần nhà phân tích giúp kể câu chuyện từ dữ liệu?
3. Hai nhiệm vụ chính của trực quan hóa dữ liệu khác nhau và bổ trợ nhau như thế nào?
4. Bạn sẽ cân bằng lượng thông tin hiển thị ra sao để hình ảnh dễ hiểu mà không mơ hồ?

## 11. Câu hỏi ôn tập

### Câu 1

Trực quan hóa dữ liệu là gì?

A. Thu thập dữ liệu mà không cần diễn giải  
B. Biểu diễn và trình bày dữ liệu dưới dạng hình ảnh  
C. Thay thế toàn bộ quá trình phân tích bằng màu sắc  
D. Lưu dữ liệu thô trong một bảng dài  

**Đáp án:** B. **Giải thích:** Trực quan hóa biểu diễn dữ liệu bằng hình ảnh như biểu đồ, đồ thị hoặc bản đồ; các lựa chọn còn lại mô tả việc khác hoặc diễn giải sai vai trò của hình ảnh.

### Câu 2

Hai nhiệm vụ chính của trực quan hóa dữ liệu là gì?

A. Thu thập dữ liệu và xóa dữ liệu  
B. Viết báo cáo và gửi thư điện tử  
C. Hiểu, rút kết luận từ hình ảnh và tạo hình ảnh từ dữ liệu thô  
D. Tạo bảng tính và cài đặt phần mềm  

**Đáp án:** C. **Giải thích:** Trực quan hóa hỗ trợ cả việc đọc để hiểu dữ liệu lẫn việc tạo hình ảnh để kể câu chuyện từ dữ liệu thô.

### Câu 3

Vì sao trực quan hóa có thể giúp các bên liên quan?

A. Vì giúp thông tin và xu hướng dễ nhận ra hơn khi họ thiếu thời gian hoặc chuyên môn tự dò dữ liệu  
B. Vì bảo đảm mọi quyết định từ biểu đồ đều chính xác  
C. Vì loại bỏ nhu cầu kiểm tra dữ liệu  
D. Vì mọi khán giả đều thích cùng một kiểu biểu đồ  

**Đáp án:** A. **Giải thích:** Hình ảnh có thể giúp thông tin dễ tiếp cận và truyền đạt nhanh hơn. Nó không bảo đảm quyết định đúng, không thay việc kiểm tra dữ liệu và cần phù hợp với khán giả.

### Câu 4

Chọn tất cả ý đúng về lượng thông tin trên hình ảnh trực quan. (chọn nhiều)

A. Hiển thị quá nhiều dữ liệu có thể gây xao lạc.  
B. Hiển thị càng ít thì kết luận luôn càng rõ.  
C. Nên cung cấp đủ thông tin để hiểu mà không gây hiểu nhầm.  
D. Cần cân nhắc câu hỏi và khán giả khi quyết định nội dung hiển thị.  

**Đáp án:** A, C, D. **Giải thích:** Quá nhiều thông tin có thể làm nhiễu, còn quá ít có thể khiến kết quả mơ hồ. Cần chọn lượng thông tin vừa đủ theo mục đích và người xem.

### Câu 5

Bản đồ thế giới năm 1502, biểu đồ cột năm 1821 và máy tính trong thập niên 1990 được dùng để minh họa điều gì?

A. Ba mốc do cùng một người sáng tạo  
B. Các ví dụ về sự phát triển của trực quan hóa dữ liệu qua thời gian  
C. Bằng chứng rằng bản đồ là dạng biểu đồ duy nhất  
D. Quy tắc chọn biểu đồ cho mọi tình huống  

**Đáp án:** B. **Giải thích:** Tài liệu khóa học nêu các mốc này như ví dụ về trực quan hóa địa lý, biểu đồ và sự phát triển nhờ máy tính; chúng không chỉ ra một người sáng tạo chung hay một quy tắc chọn biểu đồ.

### Câu 6

Đúng hay sai: Khi chỉ xem từng điểm dữ liệu hoặc từng bảng thông tin riêng lẻ, rất khó nhận ra các xu hướng hoặc mối liên hệ quan trọng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi xem từng điểm hoặc bảng riêng lẻ, người xem có thể khó nhận ra xu hướng và mối liên hệ; hình ảnh phù hợp có thể giúp làm rõ chúng.

### Câu 7

Nêu ngắn gọn cách trực quan hóa nối phân tích dữ liệu với quyết định kinh doanh.

**Đáp án:** Trực quan hóa giúp nhà phân tích trình bày xu hướng và thông tin hữu ích theo cách dễ hiểu. Khi các bên liên quan hiểu kết quả và giới hạn của nó, họ có thêm cơ sở để cân nhắc quyết định.

## 12. Tóm tắt kiến thức
- Trực quan hóa dữ liệu là cách biểu diễn dữ liệu bằng hình ảnh như biểu đồ, đồ thị và bản đồ.
- Hai nhiệm vụ chính là đọc hình ảnh để hiểu, rút kết luận và tạo hình ảnh từ dữ liệu thô để truyền đạt câu chuyện.
- Trực quan hóa giúp làm rõ thông tin, xu hướng, mối liên hệ, đồng thời thu hút chú ý và hỗ trợ thảo luận.
- Nhà phân tích kết hợp dữ liệu với cách trình bày sáng tạo để giúp khán giả hiểu insight và cân nhắc quyết định.
- Cần hiển thị vừa đủ thông tin: quá nhiều gây xao lạc, quá ít gây mơ hồ; hình ảnh không tự chứng minh nguyên nhân.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Tạo hình ảnh trực quan hiệu quả: quy tắc 5 giây, bốn yếu tố của McCandless và Trifecta của Kaiser Fung](./02-quy-tac-5-giay-mccandless-va-trifecta-kaiser-fung.md) để học cách đánh giá nhanh liệu hình ảnh có truyền đạt thông điệp rõ ràng hay không.
