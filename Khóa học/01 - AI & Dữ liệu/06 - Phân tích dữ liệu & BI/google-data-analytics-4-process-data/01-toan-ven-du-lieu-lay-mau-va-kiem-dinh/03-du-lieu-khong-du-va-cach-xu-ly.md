---
id: "gda-process--03"
title: "Dữ liệu không đủ: nhận biết và cách xử lý"
description: "Nhận biết các giới hạn khiến dữ liệu không đủ và chọn cách xử lý phù hợp với mục tiêu phân tích."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-thieu", "chat-luong-du-lieu"]
objectives:
  - "Giải thích dữ liệu không đủ và nhận biết các giới hạn thường gặp."
  - "So sánh cách xử lý khi không có dữ liệu, có quá ít dữ liệu hoặc dữ liệu sai."
  - "Vận dụng các lựa chọn như điều chỉnh phạm vi, chờ dữ liệu hoặc tìm dữ liệu liên quan."
  - "Nêu rõ giới hạn và phạm vi áp dụng của kết luận phân tích."
prerequisites:
  - "Sao chép, chuyển và thao tác dữ liệu: các mối đe dọa với tính toàn vẹn"
assessment: true
---

# Dữ liệu không đủ: nhận biết và cách xử lý

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu không đủ khiến phân tích không thể trả lời đáng tin cậy câu hỏi kinh doanh. Bài này giúp nhận diện nguyên nhân, điều chỉnh phạm vi hoặc nguồn dữ liệu, và trình bày rõ giới hạn của kết luận.

## 1. Tổng quan

Một tập dữ liệu có thể trông đầy đủ nhưng vẫn thiếu thông tin cần thiết cho một mục tiêu cụ thể. Chẳng hạn, dữ liệu của một quốc gia không thể đại diện cho hoạt động toàn cầu, và dữ liệu mới thu thập chưa đủ để nhìn thấy mùa vụ. Bài này nối tiếp nội dung về tính toàn vẹn dữ liệu bằng cách tập trung vào mức độ phù hợp và đầy đủ của dữ liệu. Trước khi phân tích, cần đối chiếu mục tiêu kinh doanh với dữ liệu hiện có, rồi quyết định nên chờ thêm, thu hẹp phạm vi hay tìm nguồn khác.

## 2. Mục tiêu học tập

- [ ] Giải thích dữ liệu không đủ và nhận biết các giới hạn thường gặp.
- [ ] So sánh cách xử lý khi không có dữ liệu, có quá ít dữ liệu hoặc dữ liệu sai.
- [ ] Vận dụng lựa chọn điều chỉnh phạm vi, chờ dữ liệu hoặc tìm dữ liệu liên quan.
- [ ] Nêu rõ giới hạn và phạm vi áp dụng của kết luận phân tích.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Sao chép, chuyển và thao tác dữ liệu: các mối đe dọa với tính toàn vẹn](./02-sao-chep-chuyen-thao-tac-va-kiem-tra-toan-ven.md). Bài đó nhắc rằng thao tác dữ liệu có thể làm thay đổi hoặc làm mất thông tin. Hai điều cần nhớ ở đây là mục tiêu kinh doanh quyết định dữ liệu nào cần thiết, còn phạm vi phân tích cho biết kết luận sẽ áp dụng cho nhóm, thời gian và địa điểm nào.

## 4. Thử đoán trước

1. Nếu chỉ có dữ liệu hỗ trợ của năm nay, bạn có thể dự báo nhu cầu tháng 1 năm sau với độ tin cậy nào? Vì sao?
2. Khi dữ liệu một nhóm tuổi bị thiếu, có nên tự điền giá trị ước đoán để kết quả trông đầy đủ không?
3. Dữ liệu cập nhật liên tục có thể vẫn chưa đủ trong trường hợp nào?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu không đủ là gì?

**Insufficient data** (dữ liệu không đủ) là tình trạng không có đủ dữ liệu cần thiết để thực hiện phân tích, đánh giá hoặc dự báo chính xác và toàn diện. “Đủ” không chỉ là có nhiều dòng. Dữ liệu phải phù hợp với câu hỏi, nhóm cần phân tích, giai đoạn thời gian và phạm vi địa lý.

Khi đã xác định mục tiêu kinh doanh, nhà phân tích mới có thể đánh giá dữ liệu có đáp ứng được mục tiêu đó không. Nếu thấy thiếu, cần xử lý giới hạn trước khi bắt đầu phân tích hoặc nêu rõ giới hạn nếu không thể khắc phục.

### 5.2. Những giới hạn thường gặp

| Giới hạn | Vì sao có thể làm dữ liệu không đủ | Hướng xử lý |
|---|---|---|
| Chỉ có một nguồn | Một trang đặt chỗ du lịch có thể không phản ánh toàn bộ xu hướng | Tạm dừng và trao đổi với các bên liên quan để tìm thêm nguồn hoặc điều chỉnh câu hỏi |
| Dữ liệu đang cập nhật | Dữ liệu lượng khách ở điểm du lịch mới chưa ghi nhận đủ thời gian | Chờ thêm dữ liệu hoặc phân tích theo tuần thay vì tháng |
| Dữ liệu cũ | Khảo sát hài lòng cũ có thể không phản ánh trải nghiệm hiện tại | Tìm tập dữ liệu mới hơn |
| Phạm vi địa lý hẹp | Dữ liệu một quốc gia không đại diện cho công ty hoạt động toàn cầu | Tìm dữ liệu bao gồm các quốc gia cần thiết |
| Không có dữ liệu hoặc quá ít | Không đủ quan sát để trả lời câu hỏi trong phạm vi đặt ra | Thu thập thêm, dùng dữ liệu liên quan có ghi rõ giới hạn, hoặc thu hẹp phạm vi |

Dữ liệu trùng lặp có thể gây vấn đề chất lượng và làm sai kết quả, nhưng bản thân nó không đồng nghĩa với thiếu dữ liệu. Cần phân biệt các loại vấn đề để chọn biện pháp đúng.

### 5.3. Ba trạng thái cần phân biệt

- **Không có dữ liệu:** chưa có tập dữ liệu phù hợp cho câu hỏi hoặc địa điểm.
- **Dữ liệu quá ít:** đã có một số quan sát nhưng lượng thông tin chưa đủ cho phạm vi dự kiến.
- **Dữ liệu sai hoặc chứa lỗi:** dữ liệu tồn tại nhưng không khớp yêu cầu hoặc có lỗi ghi nhận, xử lý hay tính toán.

Mỗi trạng thái cần một hướng xử lý khác nhau. Không có dữ liệu có thể cần thu thập hoặc tìm nguồn thay thế. Dữ liệu quá ít có thể cần mở rộng có kiểm soát hoặc giới hạn kết luận. Dữ liệu sai cần làm rõ yêu cầu, tìm mẫu lỗi và sửa từ nguồn nếu có thể.

### 5.4. Khung quyết định

```mermaid
flowchart TD
    A["Xác định mục tiêu kinh doanh"] --> B["Đối chiếu dữ liệu hiện có"]
    B --> C["Đủ và phù hợp"]
    B --> D["Thiếu, cũ hoặc sai"]
    D --> E["Chờ hoặc thu thập thêm"]
    D --> F["Tìm dữ liệu liên quan"]
    D --> G["Điều chỉnh phạm vi"]
    E --> H["Ghi rõ giới hạn kết luận"]
    F --> H
    G --> H
```

Khung này không thay thế phán đoán chuyên môn. Trước khi dùng dữ liệu thay thế, cần kiểm tra xem nó có đại diện hợp lý cho câu hỏi hay không.

## 6. Giải thích chi tiết

### Chọn phạm vi có thể trả lời

Khi thiếu dữ liệu, trước hết xác định phần nào của câu hỏi dữ liệu hiện có thực sự trả lời được. Có thể giới hạn kết luận theo thời gian, địa điểm hoặc nhóm đối tượng. Ví dụ, nếu không có dữ liệu của nhóm 18–24 tuổi, có thể phân tích người trưởng thành từ 25 tuổi trở lên và ghi rõ kết luận không áp dụng cho nhóm bị thiếu. Không nên trình bày kết quả như thể bao quát mọi nhóm.

### Chờ, thu thập thêm hay đổi nhịp phân tích

Nếu dữ liệu đang được cập nhật và thời gian cho phép, chờ thêm có thể là lựa chọn tốt. Với điểm du lịch mới, có thể đợi thêm một tháng để quan sát đủ hơn. Nếu cần quyết định sớm, hãy trao đổi với bên liên quan để điều chỉnh mục tiêu, chẳng hạn xem lượng khách theo tuần thay vì theo tháng. Nhịp phân tích mới phải vẫn phù hợp với quyết định cần đưa ra.

> [!TIP] Kiểm tra mục tiêu
> Hỏi rõ quyết định nào sẽ dựa trên phân tích, nhóm nào cần đại diện và giai đoạn nào quan trọng. Ba câu trả lời này giúp xác định thiếu dữ liệu ở đâu.

### Dùng dữ liệu thay thế một cách minh bạch

Khi không thể thu thập dữ liệu đúng địa điểm hoặc đúng nhóm, có thể tìm một bộ dữ liệu liên quan. Ví dụ, để nghiên cứu giờ cao điểm đi làm ở một thành phố chưa có dữ liệu, có thể xem dữ liệu từ thành phố có quy mô và dân số tương tự. Đây là một phép thay thế, không phải bằng chứng rằng hai thành phố giống hệt nhau. Báo cáo cần nêu nguồn thay thế và giới hạn kết luận.

Một cách khác là kết hợp dữ liệu thực tế với dữ liệu thay thế. Điều này chỉ có ý nghĩa nếu các tập dữ liệu đo lường khái niệm tương thích và có thể đối chiếu. Không dùng dữ liệu giả thuyết được tạo ra để khớp với dự đoán hoặc kết luận mong muốn.

> [!WARNING] Tránh kết luận quá mức
> Dữ liệu nhỏ hoặc thay thế có thể hỗ trợ phân tích sơ bộ. Không được che giấu nguồn gốc, giả định hay nhóm bị thiếu, vì người đọc có thể hiểu nhầm kết luận áp dụng rộng hơn thực tế.

### Xử lý dữ liệu sai

Nếu dữ liệu sai vì hiểu nhầm yêu cầu, hãy giải thích lại yêu cầu rõ ràng. Chẳng hạn, nếu cần thông tin cử tri nữ nhưng nhận dữ liệu cử tri nam, vấn đề trước tiên là phải làm rõ yêu cầu và sửa việc trích xuất. Nếu phát hiện một mẫu sai trong dữ liệu, truy tìm nguyên nhân và sửa từ nguồn nếu có thể.

Khi phép tính bảng tính sai do điều kiện hoặc giá trị Boolean được viết không đúng, hãy sửa điều kiện hoặc công thức thay vì chỉnh thủ công từng giá trị tính ra. Nếu một số phần dữ liệu dịch từ ngôn ngữ khác không có ý nghĩa và không thể sửa, có thể loại bỏ những phần sai rồi phân tích phần còn lại khi lượng dữ liệu còn lại đủ lớn và việc loại bỏ không tạo sai lệch có hệ thống. Phải ghi nhận cách xử lý và giới hạn đó.

### Dữ liệu nhỏ để thăm dò

Nếu chưa có dữ liệu đầy đủ, một mẫu nhỏ có thể giúp phân tích sơ bộ và kiểm tra hướng câu hỏi. Ví dụ, khảo sát một nhóm nhân viên về kế hoạch thưởng mới, sau đó xin thêm ba tuần để thu thập phản hồi từ toàn bộ nhân viên. Kết quả sơ bộ không nên được coi là tiếng nói của toàn thể nhân viên nếu mẫu nhỏ chưa đại diện.

## 7. Ví dụ minh họa

Một nhóm được yêu cầu dự báo số vé hỗ trợ hàng tháng để lên kế hoạch tuyển dụng. Nhóm chỉ có dữ liệu của năm hiện tại.

1. **Xác định mục tiêu:** dự báo lượng vé để bố trí nhân sự, nên sai số vào tháng cao điểm có thể ảnh hưởng đến năng lực phục vụ.
2. **Kiểm tra dữ liệu cần có:** cần dữ liệu đủ qua vài năm để xem biến động theo năm và mùa. Chỉ một năm có thể không cho thấy xu hướng lặp lại.
3. **Nhận ra phần bị thiếu:** nếu chỉ xem dữ liệu năm hiện tại, nhà phân tích có thể bỏ lỡ đợt tăng đột biến tháng 1 do yêu cầu hoàn tiền sau kỳ nghỉ lễ.
4. **Chọn cách xử lý:** nếu thời gian cho phép, yêu cầu thêm dữ liệu của các năm trước. Nếu chưa lấy được, phân tích sơ bộ dữ liệu hiện có, trao đổi với các bên liên quan và trình bày rõ độ hạn chế của dự báo.
5. **Đưa ra quyết định có căn cứ:** khi dữ liệu nhiều năm cho thấy nhu cầu tháng 1 tăng theo mùa, có thể dự báo cần tuyển thêm nhân viên tháng đó để chuẩn bị.

Dữ liệu nhiều năm hỗ trợ nhận diện mùa vụ; dữ liệu một năm không đủ để xác nhận rằng biến động tháng 1 sẽ lặp lại. Cần phân biệt quan sát được với dự báo.

## 8. Thực hành

**Tình huống:** Bạn cần phân tích giờ cao điểm của người đi làm tại Thành phố A, nhưng hiện chưa có dữ liệu ở đó. Bạn có một tập dữ liệu từ Thành phố B, có quy mô và dân số tương tự. Một nhóm khác chỉ có dữ liệu khảo sát hài lòng khách hàng đã cũ.

Hãy tự viết kế hoạch ngắn trả lời các việc sau:

- [ ] Nêu giới hạn dữ liệu của từng trường hợp.
- [ ] Chọn cách xử lý cho Thành phố A và giải thích điều kiện để dùng dữ liệu thay thế.
- [ ] Đề xuất cách xử lý khảo sát cũ.
- [ ] Viết một câu nêu rõ giới hạn trong báo cáo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng dữ liệu Thành phố B cho phân tích sơ bộ nếu các định nghĩa và cách thu thập tương thích, đồng thời nêu rõ đây là dữ liệu thay thế nên kết quả không khẳng định chính xác giờ cao điểm ở Thành phố A. Nên tìm thêm dữ liệu trực tiếp ở Thành phố A nếu có thể. Với khảo sát hài lòng cũ, cần tìm tập dữ liệu mới hơn vì nó có thể không phản ánh tình hình hiện tại. Câu báo cáo mẫu: “Ước tính cho Thành phố A dựa trên dữ liệu thay thế từ Thành phố B; cần dữ liệu địa phương để xác nhận.”

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu trùng lặp với dữ liệu không đủ** — trùng lặp là vấn đề chất lượng có thể làm kết quả sai; thiếu dữ liệu là thiếu quan sát hoặc phạm vi cần thiết.
- **Nhầm dữ liệu cập nhật liên tục với dữ liệu đã đầy đủ** — quá trình thu thập đang diễn ra vẫn có thể chưa bao phủ đủ thời gian hoặc nhóm.
- **Nhầm dữ liệu thay thế với dữ liệu đại diện hoàn hảo** — nguồn tương tự chỉ hỗ trợ ước tính có giới hạn, cần nêu giả định.
- **Nhầm phân tích sơ bộ với kết luận cuối cùng** — mẫu nhỏ giúp thăm dò nhưng chưa chắc đại diện cho toàn bộ quần thể.

## 10. Giải thích bằng lời của bạn

Hãy viết vào ghi chú cá nhân bằng lời của bạn:

1. Dữ liệu không đủ nghĩa là gì, và vì sao số dòng không phải tiêu chí duy nhất?
2. Nêu ba giới hạn có thể làm dữ liệu không đủ và cách xử lý từng giới hạn.
3. Khi nào bạn sẽ chờ thêm dữ liệu, điều chỉnh mục tiêu hoặc tìm bộ dữ liệu liên quan?
4. Bạn sẽ ghi gì để người đọc hiểu phạm vi và giới hạn của kết luận?

## 11. Câu hỏi ôn tập

### Câu 1

Một số chiến lược nào có thể giúp khi dữ liệu hiện có chưa đủ để đạt mục tiêu kinh doanh? (Chọn nhiều.)

A. Điều chỉnh mục tiêu hoặc phạm vi phân tích.  
B. Tạo dữ liệu giả thuyết theo dự đoán mong muốn.  
C. Tìm một bộ dữ liệu liên quan khác.  
D. Dùng dữ liệu quy mô nhỏ trong lúc chờ dữ liệu đầy đủ hơn.  

**Đáp án:** A, C, D. **Giải thích:** Có thể thu hẹp mục tiêu, tìm nguồn liên quan hoặc dùng mẫu nhỏ cho phân tích sơ bộ. Tạo dữ liệu cho khớp dự đoán làm sai nguyên tắc và không tạo bằng chứng thực tế.

### Câu 2

Những tình huống nào có thể khiến dữ liệu không đủ cho mục tiêu đã đặt? (Chọn nhiều.)

A. Dữ liệu lỗi thời, không phản ánh hiện tại.  
B. Dữ liệu chỉ đến từ một nguồn có phạm vi hẹp.  
C. Dữ liệu đang được thu thập nên chưa bao phủ đủ thời gian.  
D. Dữ liệu có một số bản ghi trùng lặp.  

**Đáp án:** A, B, C. **Giải thích:** Dữ liệu cũ, một nguồn hẹp và dữ liệu chưa thu thập xong đều có thể để lại khoảng trống so với mục tiêu. Bản ghi trùng lặp là vấn đề chất lượng dữ liệu; cần xử lý nhưng không tự nó đồng nghĩa với thiếu dữ liệu.

### Câu 3

Bạn cần dự báo số vé hỗ trợ hàng tháng nhưng chỉ có dữ liệu của năm hiện tại. Điều gì là rủi ro chính?

A. Không thể đếm số vé trong bảng.  
B. Không nhìn thấy xu hướng mùa vụ lặp lại qua các năm.  
C. Dữ liệu chắc chắn có bản ghi trùng lặp.  
D. Không thể phân tích bất kỳ tháng nào.  

**Đáp án:** B. **Giải thích:** Một năm dữ liệu có thể cho biết số vé từng tháng trong năm đó nhưng không đủ để kiểm tra liệu biến động có lặp lại theo mùa qua các năm hay không. Các lựa chọn khác không suy ra từ tình huống.

### Câu 4

Nhóm thiếu dữ liệu cho người trưởng thành từ 18 đến 24 tuổi. Cách trình bày nào phù hợp nhất nếu vẫn phân tích phần còn lại?

A. Điền số liệu giả định để nhóm tuổi trông đầy đủ.  
B. Không nêu giới hạn vì các nhóm còn lại có đủ dữ liệu.  
C. Nêu rõ kết luận chỉ áp dụng cho người trưởng thành từ 25 tuổi trở lên.  
D. Gộp nhóm tuổi bị thiếu vào nhóm lớn nhất.  

**Đáp án:** C. **Giải thích:** Giới hạn phạm vi áp dụng giúp người đọc hiểu chính xác nhóm được phân tích. Các cách còn lại che giấu hoặc làm sai lệch dữ liệu.

### Câu 5

Dữ liệu ở một điểm du lịch mới đang được cập nhật và chưa đủ cho phân tích theo tháng. Có thể làm gì? (Chọn nhiều.)

A. Chờ thêm một tháng để thu thập dữ liệu.  
B. Trao đổi với bên liên quan để xem có thể phân tích theo tuần không.  
C. Tuyên bố kết quả theo tháng đã đại diện cho cả năm.  
D. Bỏ qua việc dữ liệu chưa đầy đủ.  

**Đáp án:** A, B. **Giải thích:** Có thể chờ thêm dữ liệu hoặc điều chỉnh nhịp phân tích nếu phù hợp mục tiêu. Hai cách còn lại phóng đại mức độ đầy đủ.

### Câu 6

Đúng hay sai: Dữ liệu từ một thành phố có quy mô và dân số tương tự có thể dùng làm dữ liệu thay thế cho nơi chưa có dữ liệu, miễn là giới hạn được nêu rõ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dữ liệu tương tự có thể hỗ trợ phân tích khi thiếu dữ liệu địa phương, nhưng cần kiểm tra tính tương thích và trình bày đây là phép thay thế có giới hạn.

### Câu 7

Một bảng tính tính sai một trường vì điều kiện Boolean trong công thức bị viết nhầm. Bạn nên sửa thế nào?

A. Chỉnh thủ công từng kết quả sai.  
B. Sửa điều kiện trong công thức rồi kiểm tra lại kết quả.  
C. Xóa toàn bộ bảng tính.  
D. Thay các giá trị bằng dự đoán của nhóm.  

**Đáp án:** B. **Giải thích:** Sửa nguyên nhân trong điều kiện giúp tính lại nhất quán. Chỉnh từng ô dễ bỏ sót và không khắc phục công thức gốc.

### Câu 8

Nếu không thể thu thập dữ liệu đúng địa điểm và thời hạn phân tích sắp đến, hãy nêu hai lựa chọn khả thi cùng một giới hạn cần báo cáo.

**Đáp án:** Có thể dùng tập dữ liệu liên quan để phân tích sơ bộ, hoặc thu hẹp mục tiêu theo phạm vi dữ liệu hiện có. Cần nói rõ nguồn thay thế hoặc nhóm, thời gian, địa điểm không được bao phủ nên kết luận không khái quát hơn phạm vi đó.

## 12. Tóm tắt kiến thức

- Dữ liệu đủ hay không phụ thuộc vào mục tiêu, nhóm, thời gian và địa lý cần phân tích.
- Dữ liệu từ một nguồn hẹp, dữ liệu cũ, đang cập nhật hoặc phạm vi địa lý thiếu có thể khiến dữ liệu không đủ.
- Khi thiếu dữ liệu, có thể chờ, thu thập thêm, tìm nguồn liên quan hoặc điều chỉnh phạm vi.
- Mẫu nhỏ và dữ liệu thay thế có thể hỗ trợ phân tích sơ bộ nếu giả định và giới hạn được nêu rõ.
- Với dữ liệu sai, cần làm rõ yêu cầu, tìm nguyên nhân và sửa từ nguồn; chỉ loại bỏ khi phần còn lại vẫn đủ và không bị lệch có hệ thống.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Quần thể, mẫu và lấy mẫu ngẫu nhiên](./04-quan-the-mau-va-lay-mau-ngau-nhien.md) sẽ giúp bạn hiểu cách mẫu đại diện cho quần thể và vì sao lựa chọn mẫu ảnh hưởng đến kết luận.
