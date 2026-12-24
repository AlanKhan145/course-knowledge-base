---
id: "nmkhdl--04"
title: "Ôn tập: Tổng quan khoa học dữ liệu"
description: "Hệ thống hóa kiến thức tổng quan và tự kiểm tra khả năng chọn cách tiếp cận khoa học dữ liệu phù hợp."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "tong-quan", "du-lieu-lon", "dao-duc-du-lieu"]
objectives:
  - "Giải thích vai trò và các thành phần nền tảng của khoa học dữ liệu."
  - "So sánh quy trình tìm kiếm tri thức và quy trình tạo sản phẩm."
  - "Phân biệt các đặc trưng dữ liệu lớn và vấn đề đạo đức liên quan."
  - "Vận dụng kiến thức để chọn cách xử lý phù hợp trong tình huống thực tế."
prerequisites:
  - "Dữ liệu lớn: các đặc trưng chữ V và đạo đức"
assessment: true
---

# Ôn tập: Tổng quan khoa học dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập kết nối khái niệm khoa học dữ liệu, hai hướng triển khai dự án, các đặc trưng dữ liệu lớn và trách nhiệm khi sử dụng dữ liệu. Nắm được mối liên hệ này giúp đặt đúng câu hỏi và tránh biến kết quả phân tích thành quyết định thiếu căn cứ.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Khoa học dữ liệu biến dữ liệu thành hiểu biết có ích cho quyết định. Người làm dữ liệu xác định mục tiêu, hiểu lĩnh vực, thu thập và chuẩn bị dữ liệu, phân tích, truyền đạt kết quả, rồi theo dõi tác động. Một dự án không chỉ là chọn thuật toán; chất lượng dữ liệu, cách đánh giá và khả năng sử dụng kết quả đều quan trọng.

Hai hướng làm việc thường gặp là tìm kiếm tri thức và tạo sản phẩm. Hướng thứ nhất tập trung khám phá, kiểm tra giả thuyết và hỗ trợ quyết định. Hướng thứ hai tổ chức công việc thành chu trình có đánh giá, triển khai và phản hồi để tạo hệ thống dùng được. Module cũng giới thiệu dữ liệu lớn qua các đặc trưng chữ V, đồng thời nhấn mạnh quyền riêng tư, bảo mật, công bằng và tính đúng sự thật.

Bài này giúp bạn tự nối các ý thành bản đồ và kiểm tra khả năng phân biệt những khái niệm dễ lẫn. Các chủ đề chuyên sâu như API, làm sạch, EDA, học máy và đánh giá mô hình sẽ được học ở các module tiếp theo.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vai trò của khoa học dữ liệu và sự giao thoa giữa khoa học máy tính, toán thống kê và chuyên môn lĩnh vực.
- [ ] So sánh hai hướng làm việc qua mục tiêu và các bước chính.
- [ ] Nhận diện ý nghĩa của mười đặc trưng dữ liệu lớn và thách thức tương ứng.
- [ ] Phân tích tình huống để xác định rủi ro đạo đức hoặc bước dự án phù hợp.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Khoa học dữ liệu là gì và các bước của dự án](./01-khoa-hoc-du-lieu-la-gi-va-cac-buoc-cua-du-an.md)
- [Hướng tìm kiếm tri thức và hướng tạo sản phẩm](./02-huong-tim-kiem-tri-thuc-va-huong-tao-san-pham.md)
- [Dữ liệu lớn: các đặc trưng chữ V và đạo đức](./03-du-lieu-lon-cac-dac-trung-chu-v-va-dao-duc.md)

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Vấn đề thực tế"] --> B["Dữ liệu và ngữ cảnh"]
B --> C["Chuẩn bị dữ liệu"]
C --> D["Phân tích và mô hình"]
D --> E["Đánh giá và truyền đạt"]
E --> F["Quyết định hoặc triển khai"]
F --> G["Phản hồi"]
G --> B
B --> H["Đặc trưng dữ liệu lớn"]
H --> C
F --> I["Đạo đức và tác động"]
```

Vấn đề thực tế và bối cảnh lĩnh vực định hướng dữ liệu cần thu thập. Dữ liệu thường phải được kiểm tra, làm sạch, biến đổi hoặc tích hợp trước khi phân tích. Kết quả có thể mô tả hiện trạng, phát hiện nhóm, tìm quy luật kết hợp hoặc dự đoán thuộc tính. Khi kết quả được triển khai, phản hồi giúp cải thiện sản phẩm. Đặc trưng dữ liệu lớn và cân nhắc đạo đức ảnh hưởng đến lựa chọn kỹ thuật lẫn cách sử dụng kết quả.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data science** (khoa học dữ liệu) | Nghiên cứu, khai thác và phân tích dữ liệu để rút tri thức có giá trị, hỗ trợ quyết định. | Phân tích doanh thu để tìm cửa hàng cần hỗ trợ. |
| **Computer science** (khoa học máy tính) | Nền tảng xây dựng hệ thống thu thập, xử lý và phân tích dữ liệu. | Chương trình đọc dữ liệu giao dịch. |
| **Math and statistics** (toán và thống kê) | Công cụ định lượng để tìm và đánh giá mô hình trong dữ liệu. | Dùng trung vị mô tả mức chi tiêu. |
| **Business/domain expertise** (chuyên môn lĩnh vực) | Hiểu bối cảnh để đặt câu hỏi và diễn giải kết quả đúng mục đích. | Biết đợt giảm giá có thể ảnh hưởng doanh số. |
| **Machine learning** (học máy) | Phương pháp học mẫu từ dữ liệu để hỗ trợ phân tích hoặc dự đoán. | Ước lượng khả năng trả nợ. |
| **Traditional software** (phần mềm truyền thống) | Phần mềm xử lý và quản lý dữ liệu theo quy tắc được lập trình. | Hệ thống lưu đơn hàng theo biểu mẫu. |
| **Data analytics** (phân tích dữ liệu) | Dùng phương pháp phân tích và thống kê để rút thông tin quan trọng. | So sánh doanh thu theo tháng. |
| **Descriptive task** (tác vụ mô tả) | Tóm tắt dữ liệu và hiện trạng đã quan sát. | Mô tả doanh số năm qua. |
| **Predictive task** (tác vụ dự đoán) | Ước lượng kết quả hoặc giá trị chưa biết từ dữ liệu có sẵn. | Ước lượng hành vi mua tiếp theo. |
| **Data cleaning** (làm sạch dữ liệu) | Xử lý dữ liệu thiếu, sai hoặc không hợp lệ. | Xử lý ngày tháng sai định dạng. |
| **Transforming** (biến đổi dữ liệu) | Chuyển dữ liệu sang dạng phù hợp cho phân tích. | Đổi cột ngày sang kiểu ngày. |
| **Integration** (tích hợp dữ liệu) | Kết hợp dữ liệu nhiều nguồn thành dạng thống nhất hơn. | Ghép đơn hàng với hồ sơ khách bằng mã khách. |
| **Exploratory data analysis, EDA** (phân tích dữ liệu thăm dò) | Khảo sát dữ liệu bằng số đo và biểu đồ để hiểu đặc điểm, mẫu và bất thường. | Xem trung vị và biểu đồ phân bố. |
| **Unsupervised learning** (học không giám sát) | Tìm cấu trúc hoặc nhóm trong dữ liệu chưa có nhãn mục tiêu. | Gom khách hàng theo hành vi tương tự. |
| **Supervised learning** (học có giám sát) | Học từ dữ liệu có nhãn để dự đoán nhãn hoặc giá trị. | Học hồ sơ khách đã biết kết quả trả nợ. |
| **Recommendation system** (hệ gợi ý) | Đưa ra đề xuất dựa trên dữ liệu lịch sử và sở thích. | Gợi ý sản phẩm từ lịch sử mua. |
| **Association rule** (luật kết hợp) | Quy tắc mô tả các mục thường xuất hiện cùng nhau. | Một số sản phẩm thường nằm chung giỏ. |
| **Big Data** (dữ liệu lớn) | Dữ liệu có quy mô, tốc độ, đa dạng hoặc độ phức tạp gây khó cho cách xử lý thông thường. | Văn bản, ảnh và sự kiện liên tục từ nhiều nguồn. |
| **Volume** (khối lượng) | Lượng dữ liệu cần lưu trữ và xử lý. | Kho giao dịch lớn dần. |
| **Velocity** (tốc độ) | Tốc độ dữ liệu được tạo, cập nhật và xử lý. | Sự kiện cần tiếp nhận nhanh. |
| **Variety** (đa dạng) | Sự khác nhau về loại và cấu trúc dữ liệu. | Bảng, văn bản và ảnh cùng được phân tích. |
| **Veracity** (độ tin cậy) | Mức độ chính xác, đáng tin và sai lệch của dữ liệu. | Kiểm tra thông tin mạng trước khi dùng. |
| **Value** (giá trị) | Lợi ích có thể tạo ra khi phân tích và sử dụng dữ liệu. | Phát hiện thông tin giúp cải thiện quyết định. |
| **Validity** (tính hợp lệ) | Mức độ dữ liệu đáp ứng quy tắc và tiêu chuẩn cần thiết. | Mã phải đúng định dạng quy định. |
| **Variability** (tính biến động) | Sự thay đổi của dữ liệu hoặc nguồn dữ liệu theo thời gian. | Nguồn đổi cấu trúc trường dữ liệu. |
| **Venue** (phân tán nền tảng) | Dữ liệu đến từ nhiều nền tảng hoặc hệ thống. | Web, ứng dụng và cảm biến cùng phát sinh dữ liệu. |
| **Vocabulary** (từ vựng và ngữ nghĩa dữ liệu) | Mô hình và ngữ nghĩa mô tả cấu trúc, ý nghĩa dữ liệu. | Hai hệ thống thống nhất ý nghĩa của “khách hoạt động”. |
| **Vagueness** (tính mơ hồ) | Sự không rõ ràng khi diễn giải dữ liệu, khái niệm hoặc kết quả. | Nhầm tương quan với quan hệ nhân quả. |
| **Privacy** (riêng tư) | Quyền kiểm soát thông tin cá nhân và cách thông tin được thu thập, sử dụng. | Thu thập đúng mục đích đã thông báo. |
| **Security** (bảo mật) | Bảo vệ dữ liệu khỏi truy cập, tiết lộ, sửa đổi hoặc đánh cắp trái phép. | Giới hạn quyền xem hồ sơ nhạy cảm. |
| **Commercial exploitation** (khai thác thương mại) | Dùng dữ liệu để nhắm mục tiêu hoặc tạo lợi ích thương mại. | Dùng hồ sơ cá nhân hóa quảng cáo. |
| **Power and politics** (quyền lực và chính trị) | Dùng dữ liệu để củng cố quan điểm, quyền lực hoặc tuyên truyền. | Chọn lọc dữ liệu tạo ấn tượng một chiều. |
| **Truth** (sự thật) | Mối quan tâm về tin giả, tin đồn và thiên lệch phân phối thông tin. | Hệ gợi ý làm một nhóm nội dung xuất hiện nhiều hơn. |
| **Social justice** (công bằng xã hội) | Mối quan tâm dữ liệu phản ánh công bằng các nhóm hay khiến nhóm nào bị bỏ sót. | Dữ liệu thiếu đại diện gây bất lợi cho một nhóm. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu mẫu 1 — phân biệt hướng làm việc.** Giả sử một nhóm phân tích bán hàng, kiểm tra giả thuyết vì sao doanh thu thay đổi rồi trình bày phát hiện để quản lý quyết định. Đây thiên về tìm kiếm tri thức: trọng tâm là hiểu dữ liệu và hỗ trợ quyết định. Nếu nhóm xây dịch vụ gợi ý, đánh giá trước khi dùng và thu phản hồi sau triển khai, đó là hướng tạo sản phẩm. Chỉ thấy có mô hình học máy chưa đủ phân biệt hai hướng; mục tiêu và vòng đời sử dụng mới là dấu hiệu chính.

**Câu mẫu 2 — phân biệt Veracity, Validity và Vagueness.** Giả sử dữ liệu lấy từ mạng có thể sai sự thật: vấn đề gần với Veracity. Nếu trường ngày tháng không theo định dạng bắt buộc, cần xử lý Validity. Nếu người đọc kết luận hai biến cùng tăng thì biến này gây ra biến kia, đó là mơ hồ trong diễn giải. Vì vậy, kiểm tra nguồn, kiểm tra quy tắc và giải thích kết quả là ba thao tác khác nhau.

**Câu mẫu 3 — phân biệt Variety, Venue và Variability.** Bảng đơn hàng và ảnh sản phẩm thể hiện Variety. Dữ liệu nằm ở nhiều nền tảng là Venue. Nếu một nền tảng đổi cấu trúc trường hoặc nhịp cập nhật, đó là Variability. Một dự án có thể gặp cả ba, nên cần mô tả đúng nguyên nhân.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Mô tả và dự đoán:** mô tả tóm tắt điều đã quan sát; dự đoán ước lượng kết quả chưa biết. Biểu đồ quá khứ tự nó chưa phải dự báo.
- **Học có giám sát và không giám sát:** loại đầu dùng nhãn đã biết; loại sau tìm cấu trúc không có nhãn mục tiêu.
- **Tìm kiếm tri thức và tạo sản phẩm:** hướng đầu nhấn vào khám phá, kiểm định và hỗ trợ quyết định; hướng sau thường thêm triển khai và phản hồi.
- **Veracity và Validity:** độ tin cậy khác với việc dữ liệu có thỏa quy tắc định dạng hay không.
- **Variety, Venue và Variability:** loại dữ liệu, nơi dữ liệu đến và sự thay đổi theo thời gian là các khía cạnh riêng.
- **Tương quan và nhân quả:** hai đại lượng cùng biến đổi không chứng minh đại lượng này gây ra đại lượng kia.
- **Mô hình và dự án:** thuật toán không thay thế việc đặt đúng vấn đề, chọn dữ liệu thích hợp, đánh giá và truyền đạt kết quả.
- **Có thể truy cập và được phép sử dụng:** khả năng tiếp cận dữ liệu không xóa bỏ trách nhiệm về riêng tư, bảo mật và mục đích.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Mục tiêu cốt lõi của khoa học dữ liệu là gì?

A. Lưu trữ mọi dữ liệu tổ chức có thể thu thập  
B. Rút tri thức có giá trị từ dữ liệu để hỗ trợ quyết định  
C. Thay thế chuyên môn lĩnh vực bằng thuật toán  
D. Tạo biểu đồ mà không cần câu hỏi cụ thể  

**Đáp án:** B. **Giải thích:** Khoa học dữ liệu khai thác dữ liệu để tạo hiểu biết hữu ích; lưu trữ hay vẽ biểu đồ chỉ là một phần việc.

### Câu 2

Dự án khoa học dữ liệu thường cần sự giao thoa giữa những lĩnh vực nào?

A. Thiết kế đồ họa, kế toán và luật hình sự  
B. Tiếp thị, bán hàng và quản trị nhân sự  
C. Vật lý, hóa học và sinh học  
D. Khoa học máy tính, toán thống kê và chuyên môn lĩnh vực  

**Đáp án:** D. **Giải thích:** Hệ thống cần nền tảng tính toán, phương pháp định lượng và hiểu biết bối cảnh.

### Câu 3

Báo cáo tóm tắt doanh thu đã quan sát trong năm qua thuộc tác vụ nào?

A. Mô tả  
B. Dự đoán  
C. Triển khai  
D. Tích hợp  

**Đáp án:** A. **Giải thích:** Báo cáo tóm tắt hiện trạng đã quan sát; dự đoán hướng tới kết quả chưa biết.

### Câu 4

Giả sử một nhóm gom khách hàng theo hành vi tương tự khi dữ liệu chưa có nhãn nhóm. Cách tiếp cận nào phù hợp?

A. Học có giám sát với nhãn trả nợ  
B. Biến đổi định dạng ngày tháng  
C. Học không giám sát để tìm cấu trúc nhóm  
D. Kiểm tra bảo mật hệ thống  

**Đáp án:** C. **Giải thích:** Không có nhãn mục tiêu và mục tiêu là tìm nhóm tương tự, nên phù hợp với học không giám sát.

### Câu 5

Đâu là mô tả đúng về hai hướng làm việc? (chọn nhiều)

A. Hướng tìm kiếm tri thức có thể kiểm định giả thuyết và hỗ trợ quyết định.  
B. Hướng tạo sản phẩm thường có đánh giá, triển khai và phản hồi.  
C. Cả hai chỉ bắt đầu sau khi mô hình đã triển khai.  
D. Tìm kiếm tri thức không cần hiểu dữ liệu.  

**Đáp án:** A, B. **Giải thích:** Hai ý đầu nêu đúng trọng tâm. Cả hai hướng đều cần hiểu vấn đề và dữ liệu.

### Câu 6

Đặc trưng nào nói về tốc độ dữ liệu được tạo ra và xử lý?

A. Volume  
B. Velocity  
C. Variety  
D. Value  

**Đáp án:** B. **Giải thích:** Velocity là tốc độ; Volume là khối lượng, Variety là độ đa dạng, Value là giá trị.

### Câu 7

Giả sử dữ liệu đơn hàng, lượt tương tác ứng dụng và phép đo cảm biến nằm ở các hệ thống khác nhau. Đặc trưng nào nhấn mạnh sự phân tán trên nhiều nền tảng?

A. Validity  
B. Veracity  
C. Vocabulary  
D. Venue  

**Đáp án:** D. **Giải thích:** Venue nhấn mạnh các nền tảng hoặc hệ thống phát sinh dữ liệu. Variety nói về loại dữ liệu.

### Câu 8

Đúng hay sai: Tương quan giữa hai đại lượng đủ để kết luận đại lượng này gây ra đại lượng kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan không tự chứng minh quan hệ nhân quả; có thể còn yếu tố khác.

### Câu 9

Đặc trưng nào tập trung vào lợi ích dữ liệu mang lại sau khi phân tích và sử dụng?

A. Value  
B. Variability  
C. Venue  
D. Veracity  

**Đáp án:** A. **Giải thích:** Value nói về giá trị tạo ra từ việc sử dụng dữ liệu.

### Câu 10

Giả sử tổ chức thu thập hồ sơ cá nhân mà không thông báo rõ mục đích hoặc xin sự đồng ý phù hợp. Mối quan tâm đạo đức nào nổi bật nhất?

A. Đa dạng dữ liệu  
B. Tối ưu biểu đồ  
C. Quyền riêng tư  
D. Giảm chiều dữ liệu  

**Đáp án:** C. **Giải thích:** Thu thập thông tin cá nhân thiếu minh bạch liên quan trực tiếp đến quyền riêng tư.

### Câu 11

Đúng hay sai: Hiểu lĩnh vực ứng dụng giúp diễn giải kết quả trong đúng bối cảnh.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chuyên môn lĩnh vực giúp đặt câu hỏi phù hợp và tránh diễn giải số liệu tách khỏi thực tế.

### Câu 12

Giả sử dữ liệu có bản ghi sai, trường bắt buộc bị bỏ trống và giá trị ngoài quy tắc cho phép. Nêu hai thao tác tiền xử lý phù hợp và lý do.

**Đáp án:** Có thể kiểm tra chất lượng và tính hợp lệ, rồi làm sạch bản ghi sai hoặc thiếu theo quy tắc đã xác định. Như vậy giảm lỗi trước khi phân tích hoặc tích hợp.

### Câu 13

Nêu ba yếu tố dùng để đánh giá một dự án khoa học dữ liệu ngoài việc xem mô hình có chạy hay không.

**Đáp án:** Có thể xét độ khó và ý nghĩa của vấn đề, mức phù hợp của phương pháp, chất lượng lựa chọn và đánh giá mô hình, báo cáo, cùng chức năng và tính dễ dùng của hệ thống thử nghiệm.

### Câu 14

Giả sử hệ gợi ý khiến người dùng thường xuyên chỉ thấy một nhóm quan điểm dù thông tin khác vẫn tồn tại. Nêu một rủi ro xã hội có thể phát sinh.

**Đáp án:** Cách phân phối có thể tạo thiên lệch thông tin hoặc củng cố quan điểm sẵn có, ảnh hưởng đến sự thật và công bằng trong tiếp cận thông tin.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Khoa học dữ liệu kết hợp tính toán, toán thống kê và hiểu biết lĩnh vực để biến dữ liệu thành tri thức hỗ trợ quyết định.
- Dự án thường đi từ xác định vấn đề, thu thập và chuẩn bị dữ liệu đến phân tích, đánh giá, truyền đạt hoặc triển khai.
- Tìm kiếm tri thức nhấn mạnh khám phá và kiểm định; tạo sản phẩm bổ sung triển khai và vòng phản hồi.
- Mô tả tóm tắt dữ liệu đã có; dự đoán ước lượng kết quả chưa biết. Học có giám sát dùng nhãn, không giám sát tìm cấu trúc.
- Mười đặc trưng dữ liệu lớn gồm Volume, Velocity, Variety, Veracity, Value, Validity, Variability, Venue, Vocabulary và Vagueness.
- Cần phân biệt loại dữ liệu, nền tảng dữ liệu, sự biến động, độ tin cậy, tính hợp lệ và giá trị dữ liệu.
- Quyền riêng tư, bảo mật, khai thác thương mại, quyền lực chính trị, sự thật và công bằng xã hội đều cần được cân nhắc.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là thực hành một dự án dữ liệu đầu cuối và học sâu hơn về học máy).

Tiếp theo: [Chu trình khai thác dữ liệu, nguồn, API và log](../02-thu-thap-du-lieu/01-chu-trinh-khai-thac-du-lieu-nguon-api-va-log.md).
