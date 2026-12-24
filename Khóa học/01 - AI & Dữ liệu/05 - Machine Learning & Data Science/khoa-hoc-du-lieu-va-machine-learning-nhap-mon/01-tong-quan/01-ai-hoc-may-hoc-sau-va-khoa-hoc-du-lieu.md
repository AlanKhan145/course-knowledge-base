---
id: "ds-ml--01"
title: "AI, học máy, học sâu và khoa học dữ liệu"
description: "Giải thích và phân biệt AI, học máy, học sâu với khoa học dữ liệu qua ví dụ thực tế."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "tri-tue-nhan-tao", "hoc-sau"]
objectives:
  - "Giải thích được mối quan hệ giữa AI, học máy và học sâu."
  - "So sánh lập trình theo luật với học máy từ dữ liệu."
  - "Liệt kê được các thành phần và công việc chính của khoa học dữ liệu."
  - "Phân loại được một tình huống vào AI, học máy, học sâu hoặc khoa học dữ liệu."
prerequisites:
  - "Khuyến nghị biết Python cơ bản và đại số phổ thông"
assessment: true
---

# AI, học máy, học sâu và khoa học dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt bốn khái niệm thường bị dùng lẫn: AI, học máy, học sâu và khoa học dữ liệu. Hiểu đúng phạm vi của chúng giúp chọn cách tiếp cận phù hợp thay vì cho rằng mọi bài toán dữ liệu đều cần một mô hình học máy.

## 1. Tổng quan

Máy tính có thể làm theo quy tắc do con người viết, hoặc học quy luật từ dữ liệu để dự đoán và ra quyết định. Các cách làm đó thuộc những lĩnh vực có liên quan nhưng không đồng nghĩa. AI là phạm vi rộng về xây dựng hệ thống có hành vi thông minh; học máy và học sâu là các hướng nằm bên trong AI. Khoa học dữ liệu tập trung vào việc dùng dữ liệu để tạo ra hiểu biết và giá trị thực tế, trong đó mô hình chỉ là một phần.

## 2. Mục tiêu học tập

- [ ] Giải thích được mối quan hệ giữa AI, học máy và học sâu.
- [ ] So sánh lập trình theo luật với học máy từ dữ liệu.
- [ ] Liệt kê được các thành phần và công việc chính của khoa học dữ liệu.
- [ ] Phân loại được một tình huống vào AI, học máy, học sâu hoặc khoa học dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết Python cơ bản và đại số phổ thông, nhưng các khái niệm trong bài được giải thích đủ để học độc lập. Hai ý cần nhớ: máy tính thực thi chỉ dẫn hoặc thuật toán; dữ liệu là những ghi nhận như văn bản, con số, hình ảnh hay âm thanh dùng để mô tả sự việc.

## 4. Thử đoán trước

1. Một chatbot có nhất thiết dùng học sâu không?
2. Nếu doanh nghiệp tổng hợp doanh thu theo tháng để ra quyết định mà không huấn luyện mô hình, việc đó có thể thuộc khoa học dữ liệu không?
3. Khi luật “nhiệt độ trên 38°C thì báo sốt” không phân biệt được các tình huống phức tạp, điều gì có thể giúp cải thiện quyết định?

## 5. Kiến thức cốt lõi

### 5.1. AI là phạm vi rộng

**Artificial Intelligence** (trí tuệ nhân tạo, AI) là lĩnh vực con của khoa học máy tính nghiên cứu cách xây dựng hệ thống có khả năng thực hiện những nhiệm vụ thường cần trí thông minh. Máy có thể nhận biết môi trường qua hình ảnh, âm thanh hoặc dữ liệu; suy luận, ra quyết định và phản ứng để giải quyết vấn đề. Mục tiêu không phải làm cho máy thành con người, mà là giúp máy thực hiện những công việc trước đây chủ yếu do con người đảm nhận.

AI có mặt trong giáo dục, kinh doanh, y tế, giải trí, tài chính và sản xuất. Trợ lý ảo, chatbot như ChatGPT, hệ thống gợi ý phim và nhận diện khuôn mặt là những ví dụ sản phẩm. AI là “vùng lớn” bao gồm nhiều phương pháp tạo hành vi thông minh; không phải hệ thống AI nào cũng cần học từ dữ liệu.

### 5.2. Học máy học quy luật từ dữ liệu

**Machine Learning** (học máy, ML) là một nhánh của AI. Thay vì con người viết tường minh mọi quy tắc, thuật toán học từ dữ liệu quá khứ để phát hiện quy luật, dự đoán, phân loại hoặc hỗ trợ ra quyết định. Kết quả của quá trình học là một mô hình có thể áp dụng cho dữ liệu mới.

| Cách làm | Quy trình khái quát | Ví dụ |
|---|---|---|
| Lập trình theo luật | Người viết luật → máy chạy luật → kết quả | “Nếu nhiệt độ > 38°C thì báo sốt.” |
| Học máy | Dữ liệu + thuật toán học → mô hình → dự đoán | Dùng bệnh án để học và dự đoán nguy cơ bệnh. |

Luật phù hợp khi điều kiện rõ ràng, ổn định và dễ diễn đạt. Học máy hữu ích khi quy luật khó viết thành từng điều kiện nhưng có dữ liệu đại diện. Học máy không tự nhiên biết điều gì đúng: chất lượng dữ liệu, cách đặt mục tiêu và kiểm tra kết quả vẫn do con người quyết định.

### 5.3. Học sâu là nhánh của học máy

**Deep Learning** (học sâu, DL) là một nhánh nổi bật của học máy. DL dùng mạng nơ-ron nhiều lớp, lấy cảm hứng khái quát từ cách các tế bào thần kinh liên kết, để học các biểu diễn và đặc trưng phức tạp từ dữ liệu. Quan hệ phạm vi là $DL \subset ML \subset AI$.

DL thường cần nhiều dữ liệu và tài nguyên tính toán mạnh; GPU (bộ xử lý đồ họa) thường được dùng để tăng tốc phép tính song song. Đổi lại, DL có thể hiệu quả với bài toán mà cách học máy truyền thống khó xử lý, như thị giác máy tính (nhận diện vật thể, phân loại ảnh), xử lý ngôn ngữ tự nhiên (dịch máy, chatbot, tóm tắt), nhận diện giọng nói và sinh ảnh hoặc video. “Sâu” nói về nhiều lớp trong mạng, không đảm bảo mô hình luôn tốt hơn hay cần thiết hơn.

### 5.4. Khoa học dữ liệu kết hợp nhiều lĩnh vực

**Data Science** (khoa học dữ liệu) giao thoa giữa ba nhóm kiến thức: khoa học máy tính (lập trình, xử lý dữ liệu, hệ thống); toán học và thống kê (xác suất, mô hình, kiểm định); cùng kiến thức chuyên ngành, hay **domain knowledge** (kiến thức miền), như y tế, tài chính, giáo dục, trò chơi hoặc tuyển dụng. Kiến thức miền giúp hiểu dữ liệu có ý nghĩa gì và kết quả nào có ích trong bối cảnh thật. Khi đi làm, kiến thức này thường được bồi dưỡng mạnh qua các dự án thực tế.

Công việc phổ biến gồm xây dựng mô hình dự đoán, thường bằng ML hoặc DL; phân tích dữ liệu để phục vụ quyết định kinh doanh; khai phá dữ liệu và phát hiện xu hướng. Tuy vậy, khoa học dữ liệu không chỉ có mô hình. Nó còn gồm thu thập và làm sạch dữ liệu, thống kê mô tả, kiểm định giả thuyết, trực quan hóa, đánh giá và trình bày **insight** (nhận định có ích rút ra từ dữ liệu), rồi tối ưu quy trình ra quyết định dựa trên dữ liệu.

### 5.5. Nhìn nhanh mối quan hệ

```mermaid
flowchart TD
  A["AI: hệ thống thực hiện nhiệm vụ thông minh"] --> B["ML: học quy luật từ dữ liệu"]
  B --> C["DL: mạng nơ-ron nhiều lớp"]
  D["Khoa học dữ liệu: tạo giá trị từ dữ liệu"] --> E["Phân tích, thống kê, trực quan hóa"]
  D --> B
```

Khoa học dữ liệu không phải một vòng con đơn giản trong AI. Hai lĩnh vực có phần giao nhau: dự án khoa học dữ liệu có thể dùng ML/DL, nhưng cũng có thể chỉ cần thống kê, trực quan hóa và kiến thức miền. Ngược lại, một sản phẩm AI có thể được phát triển mà không bao gồm toàn bộ quy trình khoa học dữ liệu.

## 6. Giải thích chi tiết

Hãy hình dung một hệ thống đánh giá nguy cơ bệnh. Nếu chỉ đặt ngưỡng nhiệt độ, ta đang dùng luật. Nếu dùng nhiều hồ sơ để học mối liên hệ giữa triệu chứng và kết quả, đó là học máy. Nếu dữ liệu chủ yếu là ảnh y khoa và hệ thống dùng mạng nhiều lớp nhận diện vùng bất thường, có thể đó là học sâu. Nhóm khoa học dữ liệu còn phải kiểm tra hồ sơ có thiếu hay sai không, thống kê đặc điểm, trao đổi với chuyên gia y tế, đánh giá kết quả và trình bày giới hạn để hỗ trợ quyết định.

> [!TIP] Mẹo phân biệt
> Hỏi hai câu: “Máy được yêu cầu làm việc gì?” và “Quy tắc đến từ đâu?”. Phạm vi nhiệm vụ thông minh gợi đến AI; quy tắc được học từ dữ liệu gợi đến ML; mạng nhiều lớp gợi đến DL; quy trình biến dữ liệu thành quyết định hoặc hiểu biết gợi đến khoa học dữ liệu.

> [!WARNING] Không đồng nhất
> Dùng GPU không tự động biến chương trình thành học sâu. Có GPU chỉ là dùng một loại phần cứng; DL được xác định bởi cách mô hình học, thường là mạng nơ-ron nhiều lớp.

> [!NOTE] Giới hạn cần nhớ
> “Học từ quá khứ” không bảo đảm dự đoán tương lai đúng. Dữ liệu cũ có thể không còn đại diện, hoặc có thể mang sai lệch. Khoa học dữ liệu cần kiểm tra dữ liệu, bối cảnh và cách sử dụng kết quả, không chỉ xây mô hình.

## 7. Ví dụ minh họa

Giả sử một dịch vụ xem phim muốn giúp người dùng tìm nội dung phù hợp.

1. Dịch vụ có thể dùng luật: nếu người dùng chọn thể loại trinh thám thì hiển thị thêm phim trinh thám. Đây là lập trình theo luật vì con người chỉ định điều kiện.
2. Nếu hệ thống học từ lịch sử xem và đánh giá để dự đoán phim người dùng có thể thích, phần học quy luật từ dữ liệu là ML.
3. Nếu hệ thống xử lý nội dung hình ảnh, âm thanh hoặc ngôn ngữ bằng mạng nơ-ron nhiều lớp, một thành phần có thể dùng DL. Không phải mọi hệ thống gợi ý đều cần DL.
4. Đội khoa học dữ liệu có thể thu thập và làm sạch lịch sử xem, mô tả xu hướng, kiểm tra cách đo mức độ hữu ích, rồi trình bày insight cho nhóm sản phẩm. Việc này vẫn là khoa học dữ liệu dù có bước không dùng mô hình.

Lý do phân loại: luật nói rõ điều kiện; ML suy ra quy luật từ dữ liệu; DL là một cách ML dùng mạng nhiều lớp; khoa học dữ liệu mô tả công việc rộng hơn quanh dữ liệu và quyết định.

## 8. Thực hành

Giả sử một trường muốn phát hiện học sinh có thể cần hỗ trợ thêm. Họ có điểm bài tập, số buổi vắng và ghi chú của giáo viên. Hãy viết vài câu phân loại các việc sau: đặt luật báo động khi vắng nhiều buổi; học mô hình dự đoán từ hồ sơ cũ; dùng mạng nhiều lớp đọc ghi chú; làm sạch dữ liệu và trình bày xu hướng cho nhà trường.

- [ ] Nêu việc nào là lập trình theo luật.
- [ ] Chỉ ra việc nào dùng ML và việc nào có thể là DL.
- [ ] Nêu ít nhất hai hoạt động khoa học dữ liệu không nhất thiết là xây mô hình.
- [ ] Giải thích vì sao kiến thức giáo dục cần thiết khi diễn giải kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Luật báo động khi vắng nhiều buổi là lập trình theo luật. Học từ hồ sơ cũ là ML. Đọc ghi chú bằng mạng nhiều lớp có thể là DL, tức một nhánh ML. Làm sạch dữ liệu, phân tích xu hướng và trình bày kết quả là hoạt động khoa học dữ liệu. Kiến thức giáo dục giúp phân biệt vắng học do nguyên nhân nào và tránh diễn giải một tín hiệu như kết luận chắc chắn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm AI với học máy** — AI là phạm vi rộng; ML là một nhánh, và có hệ thống AI dựa trên luật.
- **Nhầm học sâu với toàn bộ học máy** — DL chỉ là một nhánh ML, thường dùng mạng nơ-ron nhiều lớp.
- **Nhầm khoa học dữ liệu với xây mô hình** — làm sạch, thống kê mô tả, kiểm định, trực quan hóa và trình bày insight cũng thuộc công việc này.
- **Nhầm có dữ liệu là đủ** — dữ liệu cần được hiểu trong bối cảnh chuyên ngành và kết quả cần được đánh giá trước khi dùng.

## 10. Giải thích bằng lời của bạn

1. AI bao quát những nhiệm vụ nào, và vì sao nó rộng hơn ML?
2. Hãy tự nêu một ví dụ phân biệt luật viết sẵn với quy tắc học từ dữ liệu.
3. Vì sao DL thường cần nhiều dữ liệu và tài nguyên tính toán?
4. Khoa học máy tính, toán-thống kê và kiến thức miền đóng góp gì cho khoa học dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng nhất AI?

A. Một thuật toán duy nhất chuyên phân loại dữ liệu dạng bảng.  
B. Lĩnh vực xây dựng hệ thống có khả năng nhận biết, suy luận hoặc ra quyết định.  
C. Quy trình chỉ dùng thống kê mô tả, không tạo hành động.  
D. Một loại phần cứng chuyên dùng để tăng tốc phép tính.  

**Đáp án:** B. **Giải thích:** AI là lĩnh vực rộng về hệ thống thực hiện nhiệm vụ thường cần trí thông minh; các lựa chọn khác mô tả hẹp hoặc sai loại khái niệm.

### Câu 2

Điểm khác biệt chính giữa lập trình theo luật và học máy là gì?

A. Luật do con người viết; ML học quy luật từ dữ liệu bằng thuật toán.  
B. Luật luôn cần GPU; ML chỉ chạy trên máy chủ đám mây.  
C. Luật chỉ dùng trong y tế; ML chỉ dùng trong kinh doanh.  
D. Luật dùng dữ liệu quá khứ; ML không cần dữ liệu nào.  

**Đáp án:** A. **Giải thích:** Luật được chỉ định tường minh; ML dùng dữ liệu để học mô hình. GPU và lĩnh vực ứng dụng không tạo nên khác biệt định nghĩa.

### Câu 3

Mệnh đề nào đúng về quan hệ giữa DL, ML và AI?

A. AI là nhánh con của DL.  
B. ML nằm ngoài AI nếu dùng dữ liệu lớn.  
C. DL là một nhánh của ML, còn ML thuộc AI.  
D. Khoa học dữ liệu luôn là nhánh con của DL.  

**Đáp án:** C. **Giải thích:** Quan hệ phạm vi là DL thuộc ML, ML thuộc AI. Khoa học dữ liệu có phần giao với ML nhưng không đồng nhất với DL.

### Câu 4

Hoạt động nào có thể thuộc khoa học dữ liệu mà không cần huấn luyện mô hình dự đoán?

A. Chỉ viết giao diện nhập liệu cho một ứng dụng.  
B. Chỉ thay GPU của máy tính.  
C. Chỉ đặt tên cho các tệp trong một thư mục.  
D. Làm sạch dữ liệu, thống kê mô tả và trình bày xu hướng.  

**Đáp án:** D. **Giải thích:** Khoa học dữ liệu bao gồm làm sạch, thống kê, trực quan hóa và trình bày insight, không chỉ xây mô hình.

### Câu 5

Thành phần nào sau đây thường góp phần vào khoa học dữ liệu? (chọn nhiều)

A. Khoa học máy tính như lập trình và xử lý dữ liệu.  
B. Toán học và thống kê như xác suất, mô hình, kiểm định.  
C. Kiến thức miền như y tế, tài chính hoặc giáo dục.  
D. Chỉ kỹ năng thay linh kiện phần cứng, không cần hiểu dữ liệu.  

**Đáp án:** A, B, C. **Giải thích:** Khoa học dữ liệu kết hợp khoa học máy tính, toán-thống kê và kiến thức chuyên ngành; thay linh kiện không phải một trong ba nhóm cốt lõi.

### Câu 6

Đúng hay sai: mọi hệ thống AI đều phải dùng học máy để học quy tắc từ dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** AI rộng hơn ML; hệ thống AI có thể dùng các luật do con người viết mà không học từ dữ liệu.

### Câu 7

Một nhóm phân loại ảnh bằng mạng nơ-ron nhiều lớp. Cách tiếp cận này thuộc phạm vi nào?

A. Chỉ khoa học dữ liệu, không liên quan AI.  
B. Học sâu, đồng thời nằm trong học máy và AI.  
C. Lập trình theo luật, vì ảnh luôn có nhãn.  
D. Thống kê mô tả, vì đầu vào là dữ liệu.  

**Đáp án:** B. **Giải thích:** Mạng nơ-ron nhiều lớp là đặc trưng của DL, một nhánh ML nằm trong AI. Có nhãn không biến phương pháp thành luật viết sẵn.

### Câu 8

Vì sao kiến thức chuyên ngành quan trọng khi làm khoa học dữ liệu? **Đáp án:** Kiến thức miền giúp hiểu dữ liệu phản ánh điều gì, đặt câu hỏi phù hợp và diễn giải kết quả trong bối cảnh thực tế. Nhờ đó, nhóm có thể tránh xem một mẫu hình thống kê là kết luận có ý nghĩa khi chưa hiểu lĩnh vực.

## 12. Tóm tắt kiến thức

- AI là phạm vi rộng về hệ thống nhận biết, suy luận, ra quyết định và thực hiện nhiệm vụ thông minh.
- ML thuộc AI và học quy luật từ dữ liệu thay vì yêu cầu con người viết tường minh mọi quy tắc.
- DL thuộc ML, thường dùng mạng nơ-ron nhiều lớp; nó có thể cần nhiều dữ liệu và tài nguyên tính toán như GPU.
- Khoa học dữ liệu kết hợp khoa học máy tính, toán-thống kê và kiến thức miền để tạo giá trị từ dữ liệu.
- Công việc khoa học dữ liệu còn gồm thu thập, làm sạch, phân tích, kiểm định, trực quan hóa và hỗ trợ quyết định.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Artificial Intelligence: A Modern Approach.
- Pattern Recognition and Machine Learning.
- Thống kê mô tả và kiểm định giả thuyết.

## 14. Bài học tiếp theo

Tiếp tục với [Dữ liệu, đặc trưng, nhãn và các phương thức học](./02-du-lieu-dac-trung-nhan-va-cac-phuong-thuc-hoc.md) để hiểu mô hình nhận đầu vào nào, dự đoán điều gì và học theo những cách nào.
