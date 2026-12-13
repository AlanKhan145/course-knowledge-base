---
id: "gda-rprog--01"
title: "Lập trình, ngôn ngữ R và cuộc so sánh R với Python"
description: "Giải thích vai trò của lập trình và R, đồng thời so sánh R với Python để chọn công cụ phù hợp với mục tiêu phân tích."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ngon-ngu-r", "python"]
objectives:
  - "Giải thích lập trình và vai trò của R trong phân tích dữ liệu."
  - "Liệt kê lợi ích của việc học R và các ứng dụng của R."
  - "So sánh điểm mạnh, thách thức và lĩnh vực sử dụng thường gặp của R và Python."
  - "Mô tả vai trò của RStudio và chuẩn bị tâm thế học R qua việc sửa lỗi."
prerequisites:
  - "Khuyến nghị đã học Khóa 1 đến Khóa 6 hoặc biết sáu bước phân tích dữ liệu; không cần biết lập trình hay R từ trước"
assessment: true
---

# Lập trình, ngôn ngữ R và cuộc so sánh R với Python

> [!SUMMARY] Tóm tắt nhanh
> Lập trình biến yêu cầu thành chỉ dẫn máy tính có thể thực hiện; R là một ngôn ngữ được thiết kế nổi bật cho thống kê và phân tích dữ liệu. Bài này đặt R và Python cạnh nhau để bạn hiểu lựa chọn công cụ phụ thuộc vào dự án, đồng thời chuẩn bị tâm thế kiên trì khi mới học.

## 1. Tổng quan

Phân tích dữ liệu cần các bước lặp lại như tổ chức, làm sạch, tính toán và trình bày kết quả. Lập trình giúp diễn đạt những bước đó thành chỉ dẫn để máy tính thực hiện. Khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming bắt đầu bằng các khái niệm nền tảng về lập trình, R, Python và môi trường làm việc RStudio. Đây là phần định hướng; mã R đầu tiên và biểu đồ phân tán sẽ được thực hành ở [Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R](./02-bo-du-lieu-palmer-penguins-va-bieu-do-phan-tan-dau-tien.md).

## 2. Mục tiêu học tập

- [ ] Giải thích lập trình và vai trò của R trong phân tích dữ liệu.
- [ ] Liệt kê lợi ích của việc học R và các ứng dụng của R.
- [ ] So sánh điểm mạnh, thách thức và lĩnh vực sử dụng thường gặp của R và Python.
- [ ] Mô tả vai trò của RStudio và chuẩn bị tâm thế học R qua việc sửa lỗi.

## 3. Kiến thức cần chuẩn bị

Bài đầu khóa này không có bài trước để liên kết. Nên có kiến thức từ Khóa 1 đến Khóa 6 của chứng chỉ, chẳng hạn sáu bước Ask–Act, bảng tính, SQL và trực quan hóa; tuy vậy, phần dưới nhắc lại các ý cần thiết để bạn học độc lập. Bạn không cần biết R hay lập trình từ trước.

Hãy nhớ hai ý: phân tích dữ liệu nhằm trả lời câu hỏi bằng dữ liệu, và một quy trình gồm những bước có thứ tự có thể được lặp lại. Lập trình sẽ giúp máy tính thực hiện một số bước một cách nhất quán.

## 4. Thử đoán trước

1. Nếu một nhóm muốn lặp lại cùng một phép tính trên nhiều tệp dữ liệu, điều gì trong lập trình có thể hữu ích?
2. R và Python có nhất thiết phải có một ngôn ngữ tốt hơn trong mọi dự án không?
3. Khi mới học, một thông báo lỗi có thể cho bạn biết điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Lập trình là đưa ra chỉ dẫn

**Lập trình máy tính** (computer programming) là việc viết chỉ dẫn cho máy tính thực hiện hành động. Những chỉ dẫn được diễn đạt bằng **ngôn ngữ lập trình** (programming language). Máy tính không tự suy ra ý định mơ hồ; người viết cần mô tả thao tác đủ rõ theo cú pháp mà ngôn ngữ đó quy định.

Giả sử bạn muốn tính tổng doanh thu của một bảng bán hàng. Thay vì cộng từng dòng thủ công, bạn có thể mô tả việc đọc cột doanh thu, cộng các giá trị và trả về tổng. Máy tính thực hiện chỉ dẫn, còn người phân tích xác định câu hỏi và kiểm tra kết quả có hợp lý hay không. Ngôn ngữ phù hợp tùy dự án và vấn đề cần giải quyết.

### 5.2. R hỗ trợ phân tích dữ liệu

**R** là ngôn ngữ lập trình thường dùng cho phân tích thống kê, trực quan hóa và phân tích dữ liệu. R có thể hỗ trợ tổ chức, làm sạch dữ liệu, thực hiện phép tính thống kê, mô hình hóa và tạo biểu đồ. Khi dữ liệu lớn hoặc có nhiều bước xử lý, việc viết lại quy trình thành mã có thể giúp làm việc hiệu quả và lặp lại được.

R thường được xem là đơn giản để bắt đầu nhưng vẫn mạnh mẽ cho người mới học lập trình và phân tích dữ liệu. Bạn sẽ học dần cách dùng hàm, biến và viết mã để xử lý dữ liệu; chưa cần biết trước các khái niệm đó.

### 5.3. R và Python có thế mạnh khác nhau

**Python** là một ngôn ngữ lập trình đa mục đích, cũng được dùng rộng rãi trong phân tích dữ liệu. Cả R và Python đều là mã nguồn mở, có cộng đồng hỗ trợ và có thể làm việc với dữ liệu dạng bảng. Bảng dưới tóm tắt các đặc điểm được nhắc đến trong tài liệu khóa học; đây là xu hướng khái quát, không phải giới hạn cứng về khả năng của từng ngôn ngữ.

| Khía cạnh | R | Python |
|---|---|---|
| Tính năng và hệ sinh thái | Mã nguồn mở, có cộng đồng hỗ trợ; dữ liệu thường được làm việc dưới dạng bảng; có nhiều hàm cho thống kê và trực quan hóa | Mã nguồn mở, có cộng đồng hỗ trợ; có thể làm việc với dữ liệu dạng bảng; có nhiều thư viện và hàm cho học máy |
| Điểm mạnh thường gặp | Mạnh về thao tác và thống kê dữ liệu | Cú pháp thường dễ đọc với người mới; tích hợp được với dịch vụ đám mây và nhiều hệ thống |
| Thách thức có thể gặp | Quy ước đặt tên giữa các hàm và gói không phải lúc nào cũng đồng nhất; cách xử lý biến và cấu trúc dữ liệu có thể gây bỡ ngỡ | Có nhiều lựa chọn về cách nhập dữ liệu và cấu trúc dữ liệu, nên người mới có thể phân vân |
| Lĩnh vực thường gặp | Thống kê và nghiên cứu khoa học | Khai thác dữ liệu và học máy |

### 5.4. RStudio là môi trường làm việc

**Môi trường phát triển tích hợp** (integrated development environment, IDE) là ứng dụng gom các công cụ hỗ trợ viết và quản lý mã. **RStudio** là IDE dùng cho R và cũng hỗ trợ Python. Nó giúp quản lý dự án và tạo một nơi làm việc thống nhất; học cách dùng IDE cũng giúp bạn quen với quy trình lập trình có thể áp dụng khi chuyển sang ngôn ngữ khác.

### 5.5. Học R có giá trị thực tiễn

Học R giúp phân tích dữ liệu hiệu quả hơn và có thể mở ra cơ hội nghề nghiệp trong lĩnh vực phân tích dữ liệu. Bạn cũng có thể dùng kỹ năng này để tạo dự án ứng dụng vào công việc hoặc sở thích. Lập trình vừa hỗ trợ giải quyết vấn đề, vừa tạo không gian sáng tạo: chẳng hạn tự động hóa một phép tổng hợp thường xuyên hoặc xây dựng biểu đồ giúp người khác hiểu dữ liệu.

## 6. Giải thích chi tiết

### Chọn theo câu hỏi và môi trường

Tranh luận R hay Python thường bị biến thành cuộc thi xem ngôn ngữ nào “tốt hơn”. Cách đặt câu hỏi hữu ích hơn là: dự án cần làm gì, nhóm đang dùng công cụ nào, và bạn cần thư viện hay quy trình nào? Nếu trọng tâm là thống kê, nghiên cứu và trực quan hóa, R là lựa chọn tự nhiên. Nếu công việc gắn với hệ sinh thái học máy, khai thác dữ liệu hoặc hạ tầng Python hiện có, Python có thể phù hợp. Cả hai đều có khả năng rộng hơn các ví dụ điển hình này.

> [!TIP] Chọn theo dự án
> Bắt đầu bằng câu hỏi cần trả lời và đầu ra cần tạo. Sau đó cân nhắc công cụ, khả năng của nhóm và yêu cầu môi trường; đừng chọn chỉ vì một ngôn ngữ đang phổ biến.

Việc dữ liệu được lưu trong bảng không có nghĩa mọi dữ liệu trong R hoặc Python đều chỉ là bảng. Trong thực tế, có nhiều cấu trúc khác nhau để biểu diễn dữ liệu. Ở phần đầu, hình dung dữ liệu dạng bảng là đủ; các cấu trúc dữ liệu trong R sẽ được học ở phần sau của khóa.

> [!NOTE] Phạm vi so sánh
> Các điểm mạnh và thách thức trong bảng mô tả trải nghiệm thường gặp, không phải quy tắc tuyệt đối. Cả R lẫn Python đều có thể được mở rộng bằng gói hoặc thư viện, nên năng lực cụ thể còn tùy công cụ và cách sử dụng.

R có những quy ước đặt tên không đồng nhất giữa các hàm và gói. Điều này có thể làm người mới khó đoán tên hàm, nhưng có thể cải thiện bằng cách đọc hướng dẫn và quan sát ví dụ. Trong Python, nhiều cách nhập dữ liệu và lựa chọn cấu trúc cũng tạo ra khả năng linh hoạt, đồng thời khiến người học phải chọn giữa nhiều phương án.

Không cần kinh nghiệm R trước khóa này. Việc học sẽ tiến từ khái niệm cơ bản như hàm và biến đến thực hành viết mã để xử lý, phân tích dữ liệu. Một dự án ứng dụng có thể nhỏ: làm sạch một bảng cá nhân, tổng hợp chi tiêu hoặc biểu diễn dữ liệu cho một sở thích. Giá trị nằm ở việc áp dụng được cách suy nghĩ có trình tự vào vấn đề thật.

> [!WARNING] Đừng sợ lỗi
> Lỗi cú pháp và thông báo lỗi là chuyện bình thường khi mới học. Hãy đọc nội dung lỗi, kiểm tra từng bước và thử sửa; thông báo lỗi là manh mối để tìm nguyên nhân, không phải bằng chứng bạn không thể lập trình.

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu có bảng ghi nhận quan sát và cần tóm tắt số đo, kiểm tra một mối liên hệ rồi trình bày kết quả bằng biểu đồ. Đây là cách suy nghĩ để chọn công cụ, chưa phải bài thực hành mã.

1. **Xác định nhiệm vụ.** Nhóm cần tổ chức bảng, kiểm tra dữ liệu, tính toán thống kê và trực quan hóa. Đây đều là công việc R thường hỗ trợ.
2. **Xem bối cảnh.** Nếu nhóm đang làm nghiên cứu thống kê và muốn dùng quy trình phân tích tập trung vào thống kê, R có thể là lựa chọn phù hợp. Nếu quy trình hiện hữu dựa vào Python và có bước học máy, Python có thể thuận tiện hơn.
3. **Cân nhắc người dùng và môi trường.** Cả hai ngôn ngữ đều có cộng đồng và công cụ mở rộng. Nhóm nên tính đến kỹ năng đang có và cách kết quả sẽ được dùng.
4. **Thực hiện và kiểm tra.** Sau khi chọn công cụ, người phân tích viết chỉ dẫn, kiểm tra kết quả, rồi dùng biểu đồ để truyền đạt thông tin. RStudio có thể là môi trường để quản lý dự án và mã.

Lý do chọn công cụ là sự phù hợp với nhiệm vụ và bối cảnh, không phải một bảng xếp hạng chung. Một công cụ tốt vẫn cần người phân tích đặt đúng câu hỏi và kiểm tra kết quả.

## 8. Thực hành

Một nhóm cần làm sạch bảng dữ liệu, tính thống kê mô tả, tạo biểu đồ và có thể thử mô hình học máy ở giai đoạn sau. Nhóm có thành viên đã quen Python, nhưng bạn đang bắt đầu học R. Hãy ghi ngắn gọn cách bạn sẽ cân nhắc công cụ và môi trường.

- [ ] Nêu ít nhất hai yêu cầu của dự án trước khi chọn ngôn ngữ.
- [ ] Ghi một lý do để cân nhắc R và một lý do để cân nhắc Python.
- [ ] Giải thích vai trò của RStudio trong quy trình.
- [ ] Viết một câu về cách bạn sẽ phản ứng khi gặp lỗi trong lúc học.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể chọn R cho các bước thống kê, làm sạch và trực quan hóa, nhất là nếu nhóm muốn học một quy trình phân tích bằng R. Python đáng cân nhắc vì nhóm đã có kinh nghiệm và có thể thử học máy. Cần hỏi rõ yêu cầu tích hợp, kỹ năng nhóm và đầu ra trước khi quyết định; hai công cụ đều có thể xử lý nhiều tác vụ phân tích. RStudio là IDE có thể giúp viết và quản lý dự án R hoặc Python. Khi gặp lỗi, đọc thông báo, kiểm tra mã từng phần và thử lại là cách học bình thường.

</details>

## 9. Những lỗi thường gặp

- **Nhầm “R chỉ dùng cho thống kê” với “R chỉ có thể làm thống kê”** — R nổi bật ở thống kê nhưng còn hỗ trợ làm sạch, phân tích, mô hình hóa và trực quan hóa dữ liệu.
- **Nhầm Python chỉ dành cho học máy** — học máy là một lĩnh vực Python thường gặp, nhưng Python cũng là ngôn ngữ đa mục đích.
- **Nhầm RStudio với ngôn ngữ R** — R là ngôn ngữ; RStudio là IDE hỗ trợ làm việc với R và Python.
- **Nhầm gặp lỗi với thất bại** — lỗi là phản hồi thường gặp khi viết mã; đọc và sửa lỗi là một phần của quá trình học.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích lập trình bằng một ví dụ từ việc hằng ngày.
2. Mô tả ít nhất ba việc R có thể hỗ trợ trong phân tích dữ liệu.
3. So sánh một điểm mạnh và một thách thức của R với Python.
4. Nêu cách bạn sẽ xử lý một thông báo lỗi khi mới học R.

## 11. Câu hỏi ôn tập

### Câu 1

Lập trình máy tính là gì?

A. Việc trình bày dữ liệu bằng biểu đồ  
B. Việc đưa ra chỉ dẫn để máy tính thực hiện hành động  
C. Việc lưu mọi tệp trong một bảng duy nhất  
D. Việc chọn thiết bị phần cứng cho dự án  

**Đáp án:** B. **Giải thích:** Lập trình là viết chỉ dẫn cho máy tính. Biểu đồ chỉ là một dạng đầu ra; lưu trữ và chọn phần cứng không định nghĩa lập trình.

### Câu 2

Mô tả nào phù hợp nhất với vai trò của R trong phân tích dữ liệu?

A. Chỉ dùng để thiết kế trang web  
B. Chỉ dùng để lưu tệp dữ liệu  
C. Hỗ trợ tổ chức, làm sạch, phân tích thống kê và trực quan hóa dữ liệu  
D. Thay thế việc xác định câu hỏi phân tích  

**Đáp án:** C. **Giải thích:** R hỗ trợ nhiều bước trong quy trình phân tích, gồm tổ chức, làm sạch, tính toán và trực quan hóa. Nó không chỉ có một mục đích và không thay người phân tích đặt câu hỏi.

### Câu 3

Phát biểu nào mô tả chính xác nhất mối quan hệ giữa R và Python? (chọn nhiều)

A. Cả hai đều là mã nguồn mở và có cộng đồng hỗ trợ  
B. R chỉ có thể dùng cho nghiên cứu khoa học  
C. Python có thể được dùng trong khai thác dữ liệu và học máy  
D. Một ngôn ngữ luôn tốt hơn ngôn ngữ kia trong mọi dự án  

**Đáp án:** A, C. **Giải thích:** Cả hai đều mã nguồn mở và có cộng đồng; Python thường gặp trong khai thác dữ liệu và học máy. R không chỉ dùng trong nghiên cứu, và lựa chọn phụ thuộc dự án.

### Câu 4

R thường được sử dụng trong lĩnh vực nào?

A. Quản trị mạng và lắp ráp thiết bị  
B. Thiết kế trò chơi và dựng phim  
C. Khai thác dữ liệu và học máy là hai lĩnh vực duy nhất  
D. Thống kê và nghiên cứu khoa học  

**Đáp án:** D. **Giải thích:** R thường gặp trong thống kê và nghiên cứu khoa học. Đây là xu hướng sử dụng, không giới hạn R ở hai lĩnh vực đó.

### Câu 5

Đúng hay sai: RStudio là một môi trường phát triển tích hợp (IDE) có thể dùng với R và Python.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** RStudio là IDE hỗ trợ làm việc với R và Python; nó không phải ngôn ngữ chỉ phục vụ vẽ biểu đồ.

### Câu 6

Đúng hay sai: Khi mới học R, gặp thông báo lỗi là điều bình thường và có thể là manh mối để kiểm tra, sửa mã.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lỗi và thông báo lỗi là điều bình thường khi mới học. Đọc lỗi và kiên trì tìm nguyên nhân là một phần của quá trình học.

### Câu 7

Hãy nêu một tình huống nên cân nhắc Python và một tình huống nên cân nhắc R.

**Đáp án:** Có thể cân nhắc Python khi dự án gắn với học máy và nhóm đã có quy trình Python. Có thể cân nhắc R khi trọng tâm là thống kê, nghiên cứu khoa học hoặc trực quan hóa dữ liệu; quyết định cuối cùng còn tùy yêu cầu và môi trường.

## 12. Tóm tắt kiến thức

- Lập trình là viết chỉ dẫn cho máy tính; ngôn ngữ được chọn theo dự án và vấn đề cần giải quyết.
- R hỗ trợ tổ chức, làm sạch, phân tích dữ liệu, tính toán thống kê, mô hình hóa và trực quan hóa.
- R và Python đều mã nguồn mở, có cộng đồng và có thể dùng với dữ liệu dạng bảng; mỗi ngôn ngữ có điểm mạnh và thách thức riêng.
- R thường gặp trong thống kê, nghiên cứu khoa học; Python thường gặp trong khai thác dữ liệu và học máy.
- RStudio là IDE hỗ trợ R và Python. Người mới không cần có kinh nghiệm R trước khóa học.
- Lỗi là phần bình thường của việc học; tiến bộ đến từ kiên trì và đào sâu để hiểu nguyên nhân.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R](./02-bo-du-lieu-palmer-penguins-va-bieu-do-phan-tan-dau-tien.md) để bắt đầu nhìn thấy cách R xử lý dữ liệu và tạo biểu đồ.
