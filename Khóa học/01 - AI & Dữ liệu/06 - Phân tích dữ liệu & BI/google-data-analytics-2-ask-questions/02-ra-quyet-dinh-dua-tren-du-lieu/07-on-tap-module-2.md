---
id: "gda-ask--13"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa thuật ngữ của Module 2 và vận dụng chúng để phân biệt dữ liệu, chỉ số, công cụ và cách ra quyết định."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ra-quyet-dinh", "on-tap"]
objectives:
  - "Giải thích và minh họa các thuật ngữ cốt lõi của Module 2."
  - "So sánh dữ liệu định tính với định lượng, dữ liệu nhỏ với dữ liệu lớn, báo cáo với bảng điều khiển."
  - "Phân biệt quyết định dựa trên dữ liệu với quyết định lấy cảm hứng từ dữ liệu."
  - "Vận dụng chỉ số, ROI và tư duy toán học vào tình huống ra quyết định."
prerequisites:
  - "Tư duy toán học, dữ liệu nhỏ, dữ liệu lớn và bốn chữ V"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các khái niệm về dữ liệu, quyết định, chỉ số, công cụ trình bày và quy mô dữ liệu. Bạn sẽ dùng chúng để chọn cách đọc bằng chứng phù hợp, đồng thời nhận ra giới hạn của từng cách tiếp cận.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module 2 giải thích cách dữ liệu hỗ trợ những quyết định lớn và nhỏ. Dữ liệu định lượng cho biết điều gì có thể đo đếm; dữ liệu định tính giúp hiểu lý do, cảm nhận và bối cảnh. Khi kết hợp hai loại, nhà phân tích vừa xác định được vấn đề vừa có thể tìm hiểu nguyên nhân.

Module cũng phân biệt báo cáo tĩnh với bảng điều khiển theo dõi dữ liệu cập nhật, giới thiệu chỉ số và ROI, và xem xét cách tư duy toán học kết nối các dấu hiệu trong dữ liệu. Dữ liệu nhỏ thường phục vụ câu hỏi cụ thể, trong khoảng thời gian ngắn; dữ liệu lớn có quy mô và độ phức tạp cao hơn, phù hợp với câu hỏi rộng hơn nhưng cũng tạo ra thách thức về chất lượng, khả năng tiếp cận và quá tải thông tin.

Bài ôn này gom các thuật ngữ quan trọng thành một bản đồ, sau đó kiểm tra khả năng phân biệt và áp dụng. Mục tiêu không phải học thuộc tên công cụ mà là giải thích vì sao một cách đo lường hay cách trình bày phù hợp với câu hỏi đang cần trả lời.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích thuật ngữ và nêu ví dụ ngắn gắn với quyết định.
- [ ] Phân biệt các cặp khái niệm dễ nhầm trong module.
- [ ] Chọn công cụ hoặc loại dữ liệu thích hợp cho tình huống cụ thể.
- [ ] Giải thích đáp án bằng bằng chứng, thay vì chỉ chọn phương án.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nếu cần xem lại nền tảng về loại dữ liệu và quyết định, đọc [Dữ liệu định lượng, dữ liệu định tính và sức mạnh khi kết hợp](./03-du-lieu-dinh-luong-va-dinh-tinh.md). Phần báo cáo, bảng điều khiển và bảng tổng hợp được trình bày trong [Báo cáo và bảng điều khiển: ưu điểm, nhược điểm và bảng tổng hợp](./04-bao-cao-va-bang-dieu-khien.md); chỉ số và ROI nằm trong [Chỉ số, ROI và công cụ trình bày dữ liệu: bảng tính, Tableau, dựng dashboard](./05-chi-so-roi-va-cong-cu-trinh-bay-du-lieu.md). Với dữ liệu nhỏ, dữ liệu lớn và tư duy toán học, xem lại [Tư duy toán học, dữ liệu nhỏ, dữ liệu lớn và bốn chữ V](./06-tu-duy-toan-hoc-du-lieu-nho-va-du-lieu-lon.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Câu hỏi kinh doanh"] --> B["Dữ liệu định lượng"]
A --> C["Dữ liệu định tính"]
B --> D["Chỉ số và mục tiêu"]
C --> E["Ngữ cảnh và chủ đề"]
D --> F["Tư duy toán học"]
E --> F
F --> G["Quyết định"]
G --> H["Báo cáo hoặc bảng điều khiển"]
I["Dữ liệu nhỏ hoặc dữ liệu lớn"] --> F
```

Câu hỏi quyết định cần đo lường điều gì và loại bằng chứng nào có ích. Chỉ số biến dữ liệu thành thước đo có thể theo dõi, còn phản hồi định tính bổ sung lý do và trải nghiệm. Tư duy toán học giúp phân tích có trình tự và nhận ra mẫu, nhưng một mối liên hệ chưa tự chứng minh quan hệ nhân quả. Báo cáo và bảng điều khiển là những cách trình bày khác nhau; quy mô dữ liệu cũng ảnh hưởng đến công cụ xử lý phù hợp.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Algorithm** (thuật toán) | *“A process or set of rules followed for a specific task”* — quy trình hoặc tập quy tắc thực hiện một nhiệm vụ cụ thể. | Các bước sắp xếp danh sách theo thứ tự ngày. |
| **Big data** (dữ liệu lớn) | *“Large, complex datasets typically involving long periods of time, which enable data analysts to address far-reaching business problems”* — tập dữ liệu lớn, phức tạp, thường trải dài thời gian, giúp phân tích vấn đề kinh doanh quy mô rộng. | Dữ liệu hoạt động tích lũy lâu dài để tìm xu hướng. |
| **Dashboard** (bảng điều khiển) | *“A tool that monitors live, incoming data”* — công cụ theo dõi dữ liệu mới đến và được cập nhật trực tiếp. | Màn hình theo dõi hoạt động bán hàng đang diễn ra. |
| **Data-inspired decision-making** (ra quyết định lấy cảm hứng từ dữ liệu) | *“The process of exploring different data sources to find out what they have in common”* — quá trình khám phá nhiều nguồn dữ liệu để tìm điểm chung. Trong thực hành, dữ liệu góp phần định hướng quyết định cùng với bối cảnh và phán đoán. | Kết hợp điểm hài lòng, nhận xét khách hàng và trao đổi với nhân viên để chọn cải tiến. |
| **Metric** (chỉ số) | *“A single, quantifiable type of data that is used for measurement”* — một loại dữ liệu đơn lẻ có thể định lượng và dùng để đo lường. | Số đơn hàng hoàn tất. |
| **Metric goal** (mục tiêu chỉ số) | *“A measurable goal set by a company and evaluated using metrics”* — mục tiêu đo lường được do công ty đặt ra và đánh giá bằng chỉ số. | Theo dõi mục tiêu giảm thời gian chờ bằng chỉ số thời gian chờ. |
| **Pivot chart** (biểu đồ tổng hợp) | *“A chart created from the fields in a pivot table”* — biểu đồ được tạo từ các trường trong bảng tổng hợp. | Biểu đồ cột thể hiện số đơn theo khu vực từ bảng tổng hợp. |
| **Pivot table** (bảng tổng hợp) | *“A data summarization tool used to sort, reorganize, group, count, total, or average data”* — công cụ tóm tắt dữ liệu để sắp xếp, tổ chức lại, nhóm, đếm, tính tổng hoặc trung bình. | Nhóm phản hồi theo chủ đề và đếm số lần xuất hiện. |
| **Problem types** (các loại vấn đề) | *“The various problems that data analysts encounter, including categorizing things, discovering connections, finding patterns, identifying themes, making predictions, and spotting something unusual”* — các dạng vấn đề gồm phân loại, tìm mối liên hệ, mẫu, chủ đề, dự đoán và phát hiện điều bất thường. | Tìm giao dịch khác thường là phát hiện bất thường. |
| **Qualitative data** (dữ liệu định tính) | *“A subjective and explanatory measure of a quality or characteristic”* — mô tả chủ quan, có tính giải thích về phẩm chất hoặc đặc điểm. | Khách viết rằng thao tác đặt hàng khó hiểu. |
| **Quantitative data** (dữ liệu định lượng) | *“A specific and objective measure, such as a number, quantity, or range”* — phép đo cụ thể, khách quan như con số, số lượng hoặc khoảng. | Thời gian chờ tính bằng phút. |
| **Report** (báo cáo) | *“A static collection of data periodically given to stakeholders”* — tập hợp dữ liệu tĩnh được gửi định kỳ cho các bên liên quan. | Báo cáo doanh số hàng tháng. |
| **Return on investment (ROI)** (tỷ suất lợi nhuận đầu tư) | *“A formula that uses the metrics of investment and profit to evaluate the success of an investment”* — công thức dùng chỉ số về khoản đầu tư và lợi nhuận để đánh giá hiệu quả đầu tư. | So sánh lợi nhuận thu được với chi phí đầu tư. |
| **Revenue** (doanh thu) | *“The total amount of income generated by the sale of goods or services”* — tổng thu nhập tạo ra từ việc bán hàng hóa hoặc dịch vụ. | Tổng tiền thu từ việc bán dịch vụ. |
| **Small data** (dữ liệu nhỏ) | *“Small, specific data points typically involving a short period of time, which are useful for making day-to-day decisions”* — các điểm dữ liệu nhỏ, cụ thể, thường trong thời gian ngắn, hữu ích cho quyết định hằng ngày. | Lượng nước uống được theo dõi trong một ngày. |
| **Four Vs of big data** (bốn chữ V của dữ liệu lớn) | **Volume** là khối lượng; **Variety** là sự đa dạng loại dữ liệu; **Velocity** là tốc độ dữ liệu được xử lý; **Veracity** là chất lượng và độ tin cậy. | Cân nhắc cả lượng dữ liệu, dạng dữ liệu, tốc độ cập nhật và độ tin cậy. |
| **Mathematical thinking** (tư duy toán học) | Phân tích vấn đề hợp lý, từng bước; dùng mẫu và mối quan hệ để chọn hướng phân tích. | Xác định biến cần theo dõi trước khi chọn công cụ. |

Một chỉ số là phép đo; mục tiêu chỉ số là đích cần đạt được qua phép đo đó. Doanh thu là tổng thu từ bán hàng hóa hoặc dịch vụ, còn ROI dùng phép đo về đầu tư và lợi nhuận để đánh giá hiệu quả. Khi kết quả định lượng thay đổi, dữ liệu định tính có thể giúp giải thích trải nghiệm đằng sau thay đổi ấy.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

### Tình huống 1: Chọn cách ra quyết định

Giả sử một trung tâm hỗ trợ muốn cải thiện trải nghiệm khách hàng. Nhóm xem điểm hài lòng dạng số, đọc bình luận và phỏng vấn nhân viên. Đây là quyết định lấy cảm hứng từ dữ liệu: dữ liệu đo lường cung cấp bằng chứng, còn ý kiến và bối cảnh giúp lựa chọn hướng cải tiến. Nếu chỉ chọn phương án “dựa hoàn toàn vào con số”, ta bỏ qua phản hồi giải thích nguyên nhân. Nếu chỉ đọc bình luận mà không xem điểm số, ta mất khả năng theo dõi mức độ thay đổi.

### Tình huống 2: Phân biệt báo cáo và bảng điều khiển

Giả sử quản lý cần bản tổng kết doanh số vào cuối mỗi tháng để gửi các bên liên quan. Báo cáo tĩnh phù hợp vì thông tin được tổng hợp theo kỳ. Nếu nhóm cần quan sát dữ liệu mới đến liên tục và lọc theo một số trường, bảng điều khiển thích hợp hơn. Phương án nói dashboard chỉ là một biểu đồ sai vì dashboard là công cụ theo dõi dữ liệu, có thể chứa nhiều cách trình bày; phương án nói báo cáo luôn cập nhật trực tiếp cũng sai.

### Tình huống 3: Quy mô dữ liệu và công cụ

Giả sử cần ghi lượng nước uống trong một ngày để cân nhắc thói quen cá nhân. Đây là dữ liệu nhỏ, cụ thể, và bảng tính có thể đủ dùng. Nếu tổ chức cần phân tích tập dữ liệu lớn, phức tạp trong thời gian dài để trả lời câu hỏi rộng, đó là bối cảnh dữ liệu lớn; theo nội dung module, SQL là công cụ phù hợp để xử lý dữ liệu lớn. Chọn công cụ chỉ vì nó quen thuộc mà không xét kích thước và câu hỏi sẽ khiến công việc kém hiệu quả.

> [!TIP] Mẹo
> Hãy hỏi: dữ liệu này đo điều gì, ai cần dùng kết quả, và quyết định cần cập nhật theo kỳ hay liên tục? Ba câu hỏi này thường giúp phân biệt chỉ số, loại dữ liệu và cách trình bày.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Định lượng và định tính:** con số đo mức độ; mô tả giúp hiểu tính chất hoặc lý do. Hai loại bổ sung cho nhau.
- **Dữ liệu và chỉ số:** dữ liệu là các sự kiện; chỉ số là phép đo cụ thể được dùng để theo dõi một khía cạnh.
- **Chỉ số và mục tiêu chỉ số:** số đo hiện trạng không đồng nghĩa với đích doanh nghiệp muốn đạt.
- **Báo cáo và bảng điều khiển:** báo cáo thường là tập hợp tĩnh được gửi theo kỳ; bảng điều khiển theo dõi dữ liệu cập nhật và thường có tương tác.
- **Dữ liệu nhỏ và dữ liệu lớn:** khác nhau ở quy mô, mức độ phức tạp, khoảng thời gian và câu hỏi phục vụ; không chỉ khác nhau ở tên gọi.
- **Doanh thu và ROI:** doanh thu là tổng thu từ bán hàng hóa hoặc dịch vụ; ROI đánh giá hiệu quả khoản đầu tư bằng cách xét đầu tư và lợi nhuận.
- **Mối liên hệ và nguyên nhân:** hai biến cùng thay đổi không đủ để kết luận biến này gây ra biến kia. Cần xem xét thiết kế phân tích và các yếu tố khác.
- **Dữ liệu trực tiếp và dữ liệu đáng tin cậy:** dữ liệu cập nhật nhanh vẫn có thể sai hoặc thiếu. Bốn chữ V nhắc ta xem xét cả tốc độ lẫn độ tin cậy.

> [!WARNING] Cảnh báo
> Quyết định dựa trên dữ liệu bị giới hạn bởi dữ liệu sẵn có và chất lượng đo lường. Dữ liệu lịch sử có thể phản ánh thiên kiến; bỏ qua trải nghiệm định tính cũng có thể làm quyết định thiếu bối cảnh.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Thuật toán (algorithm) là gì?

A. Một biểu đồ được tạo từ bảng tổng hợp  
B. Quy trình hoặc tập quy tắc thực hiện một nhiệm vụ cụ thể  
C. Tập dữ liệu lớn trải dài nhiều năm  
D. Mục tiêu định lượng do công ty đặt ra  

**Đáp án:** B. **Giải thích:** Thuật toán là các bước hoặc quy tắc cho nhiệm vụ. A là biểu đồ tổng hợp; C mô tả dữ liệu lớn; D là mục tiêu chỉ số.

### Câu 2

Đặc điểm nào phù hợp nhất với dữ liệu lớn?

A. Chỉ gồm vài điểm đo trong một ngày  
B. Chỉ chứa nhận xét bằng văn bản  
C. Tập dữ liệu lớn, phức tạp, có thể giúp trả lời vấn đề kinh doanh rộng  
D. Luôn được cập nhật trực tiếp trên dashboard  

**Đáp án:** C. **Giải thích:** Dữ liệu lớn thường có quy mô và độ phức tạp cao, có thể tích lũy qua thời gian dài. A gần với dữ liệu nhỏ; B không phải tiêu chí định nghĩa; D mô tả cách theo dõi, không định nghĩa quy mô dữ liệu.

### Câu 3

Công cụ nào thường dùng để theo dõi dữ liệu mới đến và cập nhật liên tục?

A. Dashboard  
B. Report  
C. Pivot chart  
D. Metric goal  

**Đáp án:** A. **Giải thích:** Dashboard theo dõi dữ liệu trực tiếp. Report thường là tập hợp tĩnh gửi định kỳ; pivot chart là biểu đồ từ bảng tổng hợp; metric goal là một đích đo lường.

### Câu 4

Một nhóm xem điểm hài lòng, đọc bình luận khách hàng và cân nhắc trải nghiệm của nhân viên trước khi chọn cách cải thiện. Đây là cách ra quyết định nào?

A. Chỉ dựa vào dữ liệu định lượng  
B. Chỉ dựa vào dữ liệu định tính  
C. Không sử dụng bằng chứng  
D. Lấy cảm hứng từ dữ liệu  

**Đáp án:** D. **Giải thích:** Nhóm dùng dữ liệu nhưng cũng xét bối cảnh và thông tin khó đo lường. A và B bỏ sót một loại bằng chứng; C sai vì có sử dụng dữ liệu.

### Câu 5

Một metric goal (mục tiêu chỉ số) khác metric (chỉ số) ở điểm nào?

A. Mục tiêu chỉ số là dữ liệu phi số; chỉ số là nhận xét  
B. Mục tiêu chỉ số là đích đo lường được; chỉ số là phép đo dùng để theo dõi  
C. Mục tiêu chỉ số chỉ có trong dashboard  
D. Không có khác biệt  

**Đáp án:** B. **Giải thích:** Chỉ số là phép đo; mục tiêu chỉ số là đích được đánh giá thông qua một hay nhiều phép đo. A nhầm định tính với định lượng; C và D đều không đúng.

### Câu 6

Loại bằng chứng nào trực tiếp giúp hiểu vì sao khách hàng không hài lòng?

A. Tổng doanh thu  
B. Số lượng đơn hàng  
C. Bình luận mô tả trải nghiệm của khách hàng  
D. Số lượt truy cập  

**Đáp án:** C. **Giải thích:** Bình luận là dữ liệu định tính, có thể giải thích lý do hoặc trải nghiệm. Các lựa chọn khác là số đo định lượng hữu ích để xác định quy mô, nhưng tự chúng không giải thích nguyên nhân.

### Câu 7

Bảng tổng hợp (pivot table) có thể làm những việc nào sau đây? (chọn nhiều)

A. Nhóm dữ liệu  
B. Tính tổng hoặc trung bình  
C. Đếm các mục  
D. Tự chứng minh quan hệ nhân quả  

**Đáp án:** A, B, C. **Giải thích:** Bảng tổng hợp hỗ trợ nhóm, đếm và tổng hợp số liệu như tổng hoặc trung bình. D là kết luận nhân quả, không phải chức năng của công cụ.

### Câu 8

Một công ty lập báo cáo doanh số tĩnh để gửi các bên liên quan theo lịch hàng tháng. Công cụ trình bày nào phù hợp nhất?

A. Dashboard theo thời gian thực  
B. Thuật toán  
C. Báo cáo  
D. Dữ liệu nhỏ  

**Đáp án:** C. **Giải thích:** Báo cáo là tập hợp dữ liệu tĩnh được cung cấp định kỳ. Dashboard theo dõi dữ liệu động; thuật toán là quy trình; dữ liệu nhỏ là loại dữ liệu chứ không phải công cụ trình bày.

### Câu 9

Pivot chart (biểu đồ tổng hợp) được tạo từ đâu?

A. Các trường trong bảng tổng hợp  
B. Mục tiêu chỉ số  
C. Một cuộc phỏng vấn  
D. Công thức ROI  

**Đáp án:** A. **Giải thích:** Biểu đồ tổng hợp được tạo từ các trường trong bảng tổng hợp. Các lựa chọn còn lại có thể là dữ liệu hoặc khái niệm liên quan nhưng không phải cấu trúc tạo biểu đồ này.

### Câu 10

Câu nào mô tả đúng doanh thu (revenue)?

A. Lợi nhuận chia cho chi phí đầu tư  
B. Tổng thu nhập tạo ra từ việc bán hàng hóa hoặc dịch vụ  
C. Số nhận xét tích cực của khách hàng  
D. Mục tiêu tăng hiệu suất  

**Đáp án:** B. **Giải thích:** Doanh thu là tổng thu từ việc bán hàng hóa hoặc dịch vụ. A gần với cách diễn giải ROI; C là một số đếm có thể dùng làm chỉ số; D là mục tiêu, không phải doanh thu.

### Câu 11

Bốn chữ V của dữ liệu lớn gồm những yếu tố nào? (chọn nhiều)

A. Volume  
B. Variety  
C. Velocity  
D. Veracity  

**Đáp án:** A, B, C, D. **Giải thích:** Volume là khối lượng, Variety là sự đa dạng, Velocity là tốc độ xử lý, Veracity là chất lượng và độ tin cậy. Cả bốn đều thuộc mô hình bốn chữ V.

### Câu 12

Một nhà phân tích ghi lượng nước uống trong một ngày để hỗ trợ quyết định thói quen cá nhân. Đây gần nhất là loại dữ liệu nào?

A. Dữ liệu lớn  
B. Báo cáo định kỳ  
C. Dữ liệu nhỏ  
D. Dashboard  

**Đáp án:** C. **Giải thích:** Đây là dữ liệu cụ thể trong khoảng thời gian ngắn, hữu ích cho quyết định hằng ngày. A không phù hợp với quy mô; B và D là cách trình bày hoặc theo dõi dữ liệu.

### Câu 13

Đúng hay sai: Nếu hai chỉ số thay đổi cùng chiều, ta có thể kết luận chắc chắn chỉ số này gây ra chỉ số kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cùng biến động cho thấy có thể tồn tại mối liên hệ, nhưng chưa đủ chứng minh nguyên nhân. Cần xem thiết kế phân tích và các yếu tố khác có thể tác động.

### Câu 14

Nêu ngắn gọn cách kết hợp dữ liệu định lượng và định tính khi xếp hạng của một tiệm kem giảm.

**Đáp án:** Đếm số đánh giá tiêu cực và xem xếp hạng để xác định quy mô vấn đề; đọc nội dung đánh giá để tìm lý do khách không hài lòng. **Giải thích:** Số liệu định lượng xác định vấn đề, còn nội dung định tính bổ sung nguyên nhân và bối cảnh.

### Câu 15

Một nhóm muốn theo dõi dữ liệu đang cập nhật, lọc theo nhóm khách hàng và xem biểu đồ tương tác. Nêu công cụ trình bày phù hợp và một giới hạn cần lưu ý.

**Đáp án:** Bảng điều khiển phù hợp vì có thể theo dõi dữ liệu động và hỗ trợ tương tác. Nhóm cần tránh quá tải thông tin và dành công sức bảo trì, thiết kế. **Giải thích:** Dashboard hữu ích khi cần truy cập thường xuyên, nhưng không tự động đảm bảo dữ liệu chính xác hay thiết kế dễ hiểu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Dữ liệu định lượng đo lường bằng số; dữ liệu định tính cung cấp mô tả và lý do.
- Chỉ số là phép đo; mục tiêu chỉ số là đích đo lường được.
- Báo cáo thường tĩnh và định kỳ; bảng điều khiển theo dõi dữ liệu cập nhật, thường có tương tác.
- Bảng tổng hợp tổ chức và tóm tắt dữ liệu; biểu đồ tổng hợp trực quan hóa trường từ bảng đó.
- ROI đánh giá hiệu quả đầu tư bằng các phép đo về khoản đầu tư và lợi nhuận; doanh thu là tổng thu từ bán hàng hóa hoặc dịch vụ.
- Dữ liệu nhỏ hỗ trợ quyết định cụ thể hằng ngày; dữ liệu lớn giúp xem xét vấn đề rộng nhưng đòi hỏi xử lý và đánh giá chất lượng cẩn thận.
- Tư duy toán học, dữ liệu định tính và định lượng cùng hỗ trợ quyết định; cần xem xét thiên kiến, chất lượng dữ liệu và giới hạn của bằng chứng.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói khóa tiếp theo là Khóa 3 "Prepare Data for Exploration").

Tiếp theo, học cách dùng bảng tính để tổ chức dữ liệu, cùng vai trò của hàm và công thức trong [Vai trò của bảng tính, hàm và công thức](../03-bang-tinh-va-tu-duy-cau-truc/01-vai-tro-cua-bang-tinh-ham-va-cong-thuc.md).
