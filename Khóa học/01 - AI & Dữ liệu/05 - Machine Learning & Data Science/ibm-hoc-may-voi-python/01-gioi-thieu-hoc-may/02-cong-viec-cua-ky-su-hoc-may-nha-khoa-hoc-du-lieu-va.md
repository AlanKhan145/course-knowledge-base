---
id: "ibm-ml--02"
title: "Công việc của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI"
description: "Phân biệt vai trò của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI qua dữ liệu, mô hình và quy trình làm việc."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "ky-su-hoc-may", "khoa-hoc-du-lieu", "ky-su-ai"]
objectives:
  - "Giải thích các bước chính trong công việc của kỹ sư học máy bằng một tình huống gợi ý sản phẩm."
  - "So sánh nhà khoa học dữ liệu và kỹ sư AI về trường hợp sử dụng, dữ liệu, mô hình và quy trình."
  - "Phân biệt lọc dựa trên nội dung với lọc cộng tác và nêu cách kết hợp chúng."
  - "Vận dụng hiểu biết về vai trò để đề xuất một quy trình làm sản phẩm học máy phù hợp."
prerequisites:
  - "Học máy là gì và vòng đời của một mô hình"
assessment: true
---

# Công việc của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI

> [!SUMMARY] Tóm tắt nhanh
> Bài này mô tả cách một kỹ sư học máy biến nhu cầu thành mô hình được đưa vào sản phẩm, đồng thời phân biệt công việc đó với khoa học dữ liệu và kỹ thuật AI. Hiểu ranh giới và điểm giao nhau giữa các vai trò giúp chọn đúng dữ liệu, phương pháp và cách đánh giá.

## 1. Tổng quan

Một sản phẩm học máy cần nhiều hơn một thuật toán: nhóm phải hiểu nhu cầu, tìm dữ liệu thích hợp, kiểm tra kết quả rồi vận hành giải pháp. Kỹ sư học máy thường tập trung biến mô hình thành một phần đáng tin cậy của sản phẩm. Nhà khoa học dữ liệu thường phân tích dữ liệu để tìm hiểu điều gì đang xảy ra hoặc dự đoán điều gì có thể xảy ra; kỹ sư AI thường ghép mô hình AI vào hệ thống có thể phục vụ một nhiệm vụ rộng hơn. Các vai trò có thể chồng lấn tùy tổ chức, nhưng cách so sánh theo công việc, dữ liệu, mô hình và quy trình sẽ giúp người mới hình dung rõ hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước chính trong công việc của kỹ sư học máy bằng một tình huống gợi ý sản phẩm.
- [ ] So sánh nhà khoa học dữ liệu và kỹ sư AI về trường hợp sử dụng, dữ liệu, mô hình và quy trình.
- [ ] Phân biệt lọc dựa trên nội dung với lọc cộng tác và nêu cách kết hợp chúng.
- [ ] Vận dụng hiểu biết về vai trò để đề xuất một quy trình làm sản phẩm học máy phù hợp.

## 3. Kiến thức cần chuẩn bị

Ở [Học máy là gì và vòng đời của một mô hình](./01-hoc-may-la-gi-va-vong-doi-cua-mot-mo-hinh.md), bạn đã gặp các bước từ xác định vấn đề đến theo dõi mô hình. Hai điều cần nhớ là mô hình chỉ có ích khi giải quyết đúng nhu cầu, và chất lượng cần được đánh giá trên dữ liệu phù hợp trước khi đưa vào sử dụng.

## 4. Thử đoán trước

1. Nếu người mua chưa từng đánh giá sản phẩm, hệ thống gợi ý còn có thể dựa vào loại dữ liệu nào?
2. Vì sao một mô hình tốt trong thử nghiệm vẫn có thể cho trải nghiệm kém khi được đưa lên website?
3. Nhà khoa học dữ liệu và kỹ sư AI có thể cùng tham gia một sản phẩm ở những phần nào?

## 5. Kiến thức cốt lõi

### 5.1. Một ngày làm việc của kỹ sư học máy

Hãy hình dung nhóm làm hệ thống gợi ý sản phẩm làm đẹp tương tự từ lịch sử mua hàng. Mục tiêu kinh doanh là tăng doanh thu, nhưng yêu cầu của khách hàng cần rõ hơn: một khách hàng muốn thấy sản phẩm khác phù hợp với lịch sử mua của mình để chăm sóc sức khỏe làn da. Việc làm rõ nhu cầu giúp nhóm tránh tối ưu một con số mà bỏ quên trải nghiệm người dùng.

Quy trình thường gồm xác định vấn đề, thu thập dữ liệu, chuẩn bị dữ liệu, phát triển mô hình, đánh giá, triển khai và theo dõi. Đây là vòng lặp: dữ liệu và phản hồi mới có thể khiến nhóm điều chỉnh cách làm hoặc huấn luyện lại.

```mermaid
flowchart LR
A["Xác định nhu cầu"] --> B["Thu thập dữ liệu"]
B --> C["Chuẩn bị dữ liệu"]
C --> D["Phát triển mô hình"]
D --> E["Đánh giá"]
E --> F["Triển khai và theo dõi"]
F --> C
```

### 5.2. Dữ liệu và mô hình gợi ý

Dữ liệu người dùng có thể gồm thông tin nhân khẩu học, lịch sử mua hàng và giao dịch hoàn tất. Dữ liệu sản phẩm có thể gồm thành phần, công dụng, độ phổ biến và đánh giá khách hàng. Sản phẩm đã lưu, yêu thích, lịch sử tìm kiếm và sản phẩm được truy cập nhiều cũng có thể cung cấp tín hiệu. Nhóm thường tổng hợp, nối và ánh xạ dữ liệu từ nhiều cơ sở dữ liệu về một nguồn tập trung để truy xuất thuận tiện hơn.

**Content-based filtering** (lọc dựa trên nội dung) so sánh đặc điểm sản phẩm. Chẳng hạn, nếu một sản phẩm có thành phần và loại da tương tự món người dùng từng quan tâm, nó có thể được đưa vào danh sách gợi ý. Hệ thống cũng nên xét tìm kiếm về thành phần không mong muốn để tránh đề xuất không phù hợp.

**Collaborative filtering** (lọc cộng tác) khai thác cách người dùng tương tác hoặc đánh giá sản phẩm. Hệ thống tìm những người có kiểu đánh giá tương tự rồi dùng tín hiệu từ họ để dự đoán sản phẩm người dùng có thể thích. Có thể phân nhóm theo tuổi, khu vực hay loại da, nhưng các nhóm này là đặc điểm bổ sung chứ không thay thế bằng chứng tương tác. Điểm đánh giá trung bình có thể là một tín hiệu dự đoán. Kết hợp hai cách giúp gợi ý dựa cả vào nội dung sản phẩm lẫn hành vi của người dùng.

### 5.3. Ba vai trò nhìn từ công việc

| Khía cạnh | Nhà khoa học dữ liệu | Kỹ sư học máy | Kỹ sư AI |
|---|---|---|---|
| Trọng tâm | Tìm insight từ dữ liệu; mô tả, khám phá, phân nhóm, dự đoán | Xây dựng, đánh giá và vận hành mô hình trong sản phẩm | Xây hệ thống AI, thường dựa vào mô hình nền tảng |
| Dữ liệu thường gặp | Chủ yếu bảng có cấu trúc; làm sạch, nối bảng, lọc và tạo đặc trưng | Dữ liệu phù hợp bài toán, có thể gồm bảng và tín hiệu sản phẩm | Thường khai thác dữ liệu phi cấu trúc như văn bản, ảnh, video, âm thanh |
| Mô hình | Nhiều thuật toán, thường chuyên cho từng trường hợp | Chọn và tích hợp mô hình theo nhu cầu triển khai | Mô hình nền tảng có thể hỗ trợ nhiều nhiệm vụ |
| Kỹ thuật | EDA, thống kê, phân cụm, hồi quy, phân loại | Tạo đặc trưng, xác thực, điều chỉnh tham số, triển khai | Prompt, RAG, PEFT, chuỗi prompt, agent và tích hợp ứng dụng |
| Kết quả điển hình | Báo cáo insight hoặc dự đoán | Dịch vụ dự đoán hoạt động trong sản phẩm | Trợ lý, chatbot hoặc tự động hóa có AI |

**Descriptive analytics** (phân tích mô tả) và **exploratory data analysis, EDA** (phân tích dữ liệu khám phá) giúp mô tả và tìm mẫu qua biểu đồ, suy luận thống kê. **Clustering** (phân cụm) phân đoạn dữ liệu theo đặc điểm. **Regression** (hồi quy) dự đoán giá trị số như nhiệt độ hoặc doanh thu; **classification** (phân loại) dự đoán nhãn như thành công hay thất bại. Đây là các ví dụ tiêu biểu cho công việc của nhà khoa học dữ liệu.

Kỹ sư AI có thể làm **prescriptive use cases** (trường hợp sử dụng mang tính đề xuất hành động), như tối ưu quyết định chọn phương án hoặc gợi ý chiến dịch marketing. Với **generative use cases** (trường hợp sử dụng tạo sinh), họ có thể xây trợ lý lập trình, cố vấn số hoặc chatbot hỗ trợ tìm kiếm hội thoại và tóm tắt nội dung.

### 5.4. Mô hình chuyên biệt và mô hình nền tảng

Nhà khoa học dữ liệu có thể chọn trong hộp công cụ gồm hàng trăm thuật toán. Một mô hình thường giải quyết phạm vi hẹp, được huấn luyện cho dữ liệu và trường hợp cụ thể, khó tổng quát hóa xa ngoài phạm vi đó. Mô hình truyền thống thường nhỏ hơn, ít tham số và yêu cầu tính toán thấp hơn; thời gian huấn luyện có thể từ vài giây đến vài giờ.

**Foundation model** (mô hình nền tảng) được huấn luyện trước trên dữ liệu quy mô lớn và có thể áp dụng cho nhiều nhiệm vụ mà không cần huấn luyện lại từ đầu. Mô hình kiểu LLM (**large language model**, mô hình ngôn ngữ lớn) học từ lượng văn bản rất lớn, theo ghi chú học tập là hàng tỷ đến nghìn tỷ từ. Mô hình nền tảng có thể có hàng tỷ tham số, cần tài nguyên tính toán lớn, được mô tả trong ghi chú là hàng trăm đến hàng nghìn GPU và thời gian huấn luyện từ vài tuần đến vài tháng. Đây là các quy mô nêu trong tài liệu khóa học, không phải yêu cầu cố định cho mọi mô hình hay công việc AI.

## 6. Giải thích chi tiết

### Từ dữ liệu thô đến dữ liệu dùng được

Dữ liệu từ nhiều nguồn thường có lỗi, định dạng không nhất quán hoặc giá trị thiếu. Nhóm làm sạch bằng cách loại dữ liệu không liên quan và xem xét ngoại lệ. Với giá trị thiếu, có thể loại bỏ hàng/cột khi hợp lý hoặc điền giá trị dựa trên quy tắc phù hợp. Tạo giá trị ngẫu nhiên không phải lựa chọn mặc định: cách điền phải có lý do, nếu không có thể tạo tín hiệu giả. Ngày tháng, chuỗi và kiểu dữ liệu khác cần chuẩn hóa để các bước sau hiểu nhất quán.

**Feature engineering** (tạo đặc trưng) biến dữ liệu thô thành biến hữu ích. Ví dụ, từ lịch sử giao dịch có thể tính khoảng thời gian trung bình giữa các lần mua; từ mô tả sản phẩm có thể xác định vấn đề da mà sản phẩm hướng tới. EDA dùng biểu đồ để tìm mẫu, kiểm tra với chuyên gia miền để xác thực ý nghĩa, và phân tích tương quan để tìm đặc trưng có liên hệ với mục tiêu. Tương quan không tự chứng minh quan hệ nhân quả.

Cách chia dữ liệu phải phản ánh lúc dự đoán thật. Với dữ liệu theo thời gian, có thể dùng giao dịch gần nhất làm tập kiểm tra và dùng dữ liệu cũ hơn để phát triển mô hình. Như vậy đánh giá mô phỏng việc dự đoán tương lai tốt hơn so với trộn ngẫu nhiên dữ liệu thời gian.

> [!TIP] Mẹo
> Hãy hỏi mỗi cột dữ liệu trả lời câu hỏi gì. Nếu không thể giải thích vì sao cột đó liên quan đến nhu cầu khách hàng, hãy kiểm tra lại trước khi đưa vào mô hình.

### Đánh giá và vận hành

Sau khi huấn luyện, nhóm tinh chỉnh mô hình và kiểm tra trên tập dữ liệu kiểm tra chưa dùng để lựa chọn mô hình. Sau đó, thử nghiệm với người dùng thực cho biết đề xuất có hữu ích không. Phản hồi định tính về chất lượng nên đi cùng các chỉ số như tỉ lệ nhấp, số lượt mua bắt nguồn từ đề xuất và những chỉ số phù hợp khác. Một đề xuất được nhấp chưa chắc đã dẫn tới mua hàng hoặc cải thiện trải nghiệm.

Khi triển khai trên ứng dụng hoặc website, nhóm theo dõi chất lượng theo thời gian. Sở thích, danh mục sản phẩm và hành vi thay đổi; nếu hiệu suất giảm, có thể cần cập nhật dữ liệu hoặc huấn luyện lại. Triển khai vì thế bao gồm cả tích hợp vào sản phẩm và trách nhiệm duy trì.

> [!WARNING] Cảnh báo
> Không dùng kết quả trên tập huấn luyện để tuyên bố mô hình sẽ hoạt động tốt với khách hàng mới. Tập kiểm tra và thử nghiệm thực tế cung cấp bằng chứng khác nhau, cả hai đều có ích.

### Quy trình của nhà khoa học dữ liệu và kỹ sư AI

Nhà khoa học dữ liệu thường xác định trường hợp sử dụng, chọn dữ liệu, làm sạch, tạo đặc trưng, huấn luyện và xác thực. **Cross-validation** (kiểm định chéo) đánh giá mô hình qua nhiều lần chia dữ liệu; **hyperparameter tuning** (điều chỉnh siêu tham số) tìm cấu hình phù hợp. Sau đó, mô hình có thể được triển khai trên đám mây để dự đoán hoặc suy luận thời gian thực.

Kỹ sư AI thường bắt đầu từ mô hình nền tảng có sẵn, thay vì huấn luyện toàn bộ từ đầu. Nguồn mở và các cộng đồng như Hugging Face góp phần phổ biến quyền tiếp cận mô hình. **Prompt engineering** (thiết kế chỉ dẫn) là viết prompt để định hướng nhiệm vụ. **PEFT** (**parameter-efficient fine-tuning**, tinh chỉnh hiệu quả tham số) điều chỉnh một phần nhỏ tham số để thích nghi với dữ liệu chuyên ngành. **RAG** (**retrieval-augmented generation**, tạo sinh tăng cường truy xuất) tìm thông tin liên quan từ dữ liệu thực rồi đưa vào ngữ cảnh trả lời. Kỹ sư cũng có thể nối chuỗi prompt, tạo **agent** (tác tử) tự động phối hợp bước để giải quyết nhiệm vụ phức tạp, và tích hợp AI vào trợ lý ảo, giao diện người dùng hoặc quy trình tự động hóa.

> [!NOTE] Ghi chú
> Các vai trò không phải những chiếc hộp kín. Một nhà khoa học dữ liệu có thể triển khai mô hình, kỹ sư học máy có thể phân tích dữ liệu, và kỹ sư AI vẫn cần đánh giá đầu ra. Bảng trên mô tả trọng tâm thường gặp, không phải ranh giới nghề nghiệp cứng.

## 7. Ví dụ minh họa

Giả sử một cửa hàng chăm sóc da muốn gợi ý sản phẩm phù hợp cho khách hàng quay lại. Nhóm làm theo các bước sau.

1. **Xác định nhu cầu:** ngoài mục tiêu tăng doanh thu, nhóm ghi nhận nhu cầu khách muốn nhận sản phẩm khác dựa trên lịch sử mua để chăm sóc da. Điều này xác định trải nghiệm cần cải thiện.
2. **Tập hợp dữ liệu:** nhóm xem xét lịch sử mua và giao dịch hoàn tất, thông tin sản phẩm như thành phần, công dụng, độ phổ biến và đánh giá, cùng lượt lưu, yêu thích, tìm kiếm và truy cập. Nhóm nối các bảng bằng mã người dùng và mã sản phẩm.
3. **Chuẩn bị:** chuẩn hóa ngày tháng và tên thành phần, xử lý giá trị thiếu có lý do, kiểm tra ngoại lệ. Tính khoảng cách trung bình giữa các giao dịch làm đặc trưng hành vi; phân loại sản phẩm theo loại da hoặc vấn đề da bằng thông tin đã xác thực.
4. **Chọn phương pháp:** lọc dựa trên nội dung tìm sản phẩm có đặc điểm gần với món khách đã mua. Lọc cộng tác xem người có cách đánh giá tương tự đã tương tác với sản phẩm nào. Nhóm kết hợp hai tín hiệu; lịch sử tìm kiếm về thành phần không mong muốn có thể dùng để loại ứng viên không phù hợp.
5. **Đánh giá:** dùng giao dịch gần nhất làm tập kiểm tra để mô phỏng việc gợi ý cho tương lai. Sau đó kiểm tra chất lượng đề xuất với người dùng và theo dõi lượt nhấp, mua hàng từ đề xuất cùng phản hồi.
6. **Triển khai và theo dõi:** đưa kết quả vào website, theo dõi chất lượng khi dữ liệu mới xuất hiện và cân nhắc huấn luyện lại khi hành vi hoặc danh mục thay đổi.

Lý do của trình tự này là mỗi quyết định sau phụ thuộc vào quyết định trước: nếu mục tiêu chưa rõ, nhóm không biết cần đo gì; nếu dữ liệu chưa được kiểm tra, mô hình có thể học mẫu sai; nếu không theo dõi sau triển khai, nhóm không biết chất lượng đã thay đổi.

## 8. Thực hành

**Đề bài:** Giả sử một ứng dụng bán sách muốn đề xuất sách cho người đọc. Hãy viết kế hoạch ngắn gồm dữ liệu cần thu thập, một đặc trưng có thể tạo, cách dùng lọc dựa trên nội dung và lọc cộng tác, cách chia dữ liệu, hai tín hiệu đánh giá sau triển khai, và một lý do có thể cần huấn luyện lại.

- [ ] Nêu ít nhất hai loại dữ liệu người đọc hoặc sản phẩm.
- [ ] Nêu một đặc trưng có ý nghĩa với mục tiêu.
- [ ] Phân biệt vai trò của hai phương pháp gợi ý.
- [ ] Chọn cách đánh giá phù hợp với dữ liệu theo thời gian.
- [ ] Nêu cách theo dõi sản phẩm sau khi phát hành.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch hợp lý dùng lịch sử mua, lượt lưu và tìm kiếm của người đọc cùng thể loại, tác giả, chủ đề và đánh giá của sách. Có thể tạo đặc trưng số ngày từ lần mua gần nhất hoặc tỉ lệ sách thuộc một thể loại trong lịch sử. Lọc dựa trên nội dung tìm sách gần với thể loại/chủ đề người đọc quan tâm; lọc cộng tác tìm người có hành vi tương tự rồi tận dụng sách họ đã đánh giá hoặc mua. Dùng giao dịch mới hơn làm tập kiểm tra nếu có thứ tự thời gian. Sau phát hành theo dõi lượt nhấp và lượt mua từ đề xuất, đồng thời thu thập phản hồi. Huấn luyện lại có thể cần thiết khi danh mục hoặc sở thích người đọc thay đổi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nhà khoa học dữ liệu với kỹ sư học máy** — nhà khoa học dữ liệu thường tập trung khai thác insight và mô hình dự đoán; kỹ sư học máy chú trọng đưa mô hình vào hệ thống có thể vận hành. Một người có thể đảm nhiệm cả hai.
- **Nhầm lọc dựa trên nội dung với lọc cộng tác** — cách thứ nhất so đặc điểm sản phẩm; cách thứ hai dựa vào tương đồng hành vi hoặc đánh giá giữa người dùng.
- **Nhầm dữ liệu có tương quan với bằng chứng nhân quả** — hai biến cùng thay đổi chưa chứng minh biến này gây ra biến kia; cần hiểu bối cảnh và thiết kế phân tích phù hợp.
- **Nhầm mô hình nền tảng là giải pháp tự động hoàn chỉnh** — vẫn phải chọn dữ liệu, thiết kế prompt hoặc RAG, kiểm tra đầu ra và tích hợp hệ thống.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả các bước từ nhu cầu khách hàng đến mô hình gợi ý được theo dõi trên website.
2. Hãy giải thích bằng ví dụ của bạn sự khác nhau giữa lọc dựa trên nội dung và lọc cộng tác.
3. Hãy nêu một nhiệm vụ phù hợp với nhà khoa học dữ liệu và một nhiệm vụ phù hợp với kỹ sư AI.
4. Hãy giải thích vì sao dữ liệu kiểm tra cần phản ánh thời điểm dự đoán trong thực tế.

## 11. Câu hỏi ôn tập

### Câu 1

Một nhà khoa học dữ liệu thường dùng EDA để làm gì?

A. Tìm mẫu và hiểu dữ liệu qua biểu đồ, thống kê  
B. Tự động triển khai mọi mô hình lên website  
C. Thay thế hoàn toàn việc xác thực dữ liệu  
D. Tạo prompt để mô hình nền tảng trả lời  

**Đáp án:** A. **Giải thích:** EDA hỗ trợ khám phá mẫu và hiểu dữ liệu. Triển khai, xác thực và thiết kế prompt là các việc khác, dù có thể phối hợp trong cùng dự án.

### Câu 2

Một cửa hàng có đặc điểm thành phần của sản phẩm và lịch sử đánh giá của khách. Cách nào mô tả đúng hai phương pháp gợi ý?

A. Cả hai chỉ cần thông tin nhân khẩu học  
B. Lọc nội dung so đặc điểm sản phẩm; lọc cộng tác khai thác tương đồng hành vi  
C. Lọc nội dung chỉ dùng lượt mua; lọc cộng tác chỉ dùng thành phần  
D. Cả hai đều yêu cầu huấn luyện mô hình ngôn ngữ lớn  

**Đáp án:** B. **Giải thích:** Lọc nội dung dựa vào đặc trưng sản phẩm; lọc cộng tác dựa vào hành vi hoặc đánh giá tương tự. Các phương án khác đánh đồng tín hiệu hoặc đòi hỏi công nghệ không liên quan.

### Câu 3

Đúng hay sai: Phân tích tương quan giữa đặc trưng và mục tiêu tự nó chứng minh đặc trưng đó gây ra mục tiêu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan cho thấy mối liên hệ, không tự chứng minh quan hệ nhân quả.

### Câu 4

Giả sử lịch sử mua hàng có thứ tự thời gian và hệ thống sẽ gợi ý ở tương lai. Cách chia nào phù hợp để mô phỏng tình huống đó?

A. Trộn mọi giao dịch vào tập huấn luyện, không cần tập kiểm tra  
B. Chỉ giữ giao dịch cũ nhất làm tập kiểm tra  
C. Dùng giao dịch gần nhất làm tập kiểm tra, dữ liệu cũ hơn để phát triển  
D. Chia dữ liệu theo tên sản phẩm theo thứ tự bảng chữ cái  

**Đáp án:** C. **Giải thích:** Dùng giao dịch gần nhất làm tập kiểm tra mô phỏng việc dự đoán tương lai; các lựa chọn còn lại không tạo phép kiểm tra phù hợp.

### Câu 5

Kỹ sư AI có thể dùng RAG để làm gì? (chọn một)

A. Loại bỏ mọi bước kiểm tra câu trả lời  
B. Tìm thông tin liên quan từ dữ liệu thực để bổ sung ngữ cảnh tạo câu trả lời  
C. Chuyển mọi bảng thành dữ liệu nhân khẩu học  
D. Đảm bảo mô hình luôn đúng mà không cần đánh giá  

**Đáp án:** B. **Giải thích:** RAG truy xuất thông tin liên quan rồi đưa vào ngữ cảnh sinh. Nó không bảo đảm câu trả lời luôn đúng và không thay thế đánh giá.

### Câu 6

Những hoạt động nào có thể thuộc quy trình kỹ sư AI khi dùng mô hình nền tảng? (chọn nhiều)

A. Thiết kế prompt cho nhiệm vụ  
B. Dùng RAG để dựa câu trả lời vào dữ liệu thực  
C. Tích hợp trợ lý vào ứng dụng có giao diện  
D. Bắt buộc huấn luyện mọi mô hình từ đầu  

**Đáp án:** A, B, C. **Giải thích:** Prompt, RAG và tích hợp ứng dụng đều là hoạt động thường gặp. D sai vì kỹ sư có thể dùng mô hình nền tảng có sẵn, không nhất thiết huấn luyện từ đầu.

### Câu 7

Nêu hai khác biệt thường gặp giữa nhà khoa học dữ liệu và kỹ sư AI về dữ liệu hoặc quy trình. **Đáp án:** Nhà khoa học dữ liệu thường làm việc nhiều với dữ liệu bảng có cấu trúc, làm sạch, tạo đặc trưng và xác thực mô hình. Kỹ sư AI thường khai thác mô hình nền tảng với dữ liệu phi cấu trúc, dùng prompt, RAG hoặc PEFT rồi tích hợp vào ứng dụng.

## 12. Tóm tắt kiến thức

- Công việc kỹ sư học máy đi từ làm rõ nhu cầu đến dữ liệu, mô hình, đánh giá, triển khai và theo dõi.
- Lọc dựa trên nội dung so đặc điểm sản phẩm; lọc cộng tác khai thác sự tương đồng trong hành vi hoặc đánh giá.
- Nhà khoa học dữ liệu thường tìm insight và xây dự đoán trên dữ liệu; kỹ sư AI thường xây hệ thống quanh mô hình nền tảng.
- Dữ liệu cần được làm sạch, chuẩn hóa, tạo đặc trưng và chia phù hợp với cách dự đoán thực tế.
- Theo dõi phản hồi, lượt nhấp và mua hàng giúp nhóm nhận ra khi nào cần điều chỉnh hoặc huấn luyện lại.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- Exploratory Data Analysis
- Recommendation Systems
- Foundation Models
- Retrieval-Augmented Generation

## 14. Bài học tiếp theo

Tiếp tục với [Công cụ cho học máy và hệ sinh thái scikit-learn](./03-cong-cu-cho-hoc-may-va-he-sinh-thai-scikit-learn.md) để làm quen với các công cụ hỗ trợ xây dựng và đánh giá mô hình.
