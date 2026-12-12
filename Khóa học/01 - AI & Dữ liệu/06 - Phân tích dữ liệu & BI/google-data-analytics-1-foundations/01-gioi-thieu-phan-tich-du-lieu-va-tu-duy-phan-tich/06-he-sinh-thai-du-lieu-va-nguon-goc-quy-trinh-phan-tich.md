---
id: "gda-foundations--06"
title: "Hệ sinh thái dữ liệu và nguồn gốc các quy trình phân tích"
description: "Giải thích các thành phần của hệ sinh thái dữ liệu và so sánh những quy trình phân tích phổ biến để chọn cách tiếp cận phù hợp."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "he-sinh-thai-du-lieu", "quy-trinh-phan-tich"]
objectives:
  - "Liệt kê và giải thích vai trò của các thành phần chính trong hệ sinh thái dữ liệu."
  - "Mô tả mối liên hệ giữa thống kê học, cách ghi chép ban đầu và phân tích dữ liệu hiện đại."
  - "So sánh năm quy trình phân tích theo các giai đoạn và trọng tâm của chúng."
  - "Vận dụng quy trình phù hợp để mô tả cách xử lý một câu hỏi kinh doanh."
prerequisites:
  - "Sáu giai đoạn trong kinh doanh, Decision Intelligence và các vai trò dữ liệu"
assessment: true
---

# Hệ sinh thái dữ liệu và nguồn gốc các quy trình phân tích
> [!SUMMARY] Tóm tắt nhanh
> Hệ sinh thái dữ liệu gồm con người, công cụ, dữ liệu và quy trình phối hợp để biến dữ liệu thành quyết định. Bài học giúp bạn nhận diện các thành phần đó và hiểu vì sao các tổ chức có thể dùng những quy trình phân tích khác nhau nhưng vẫn tuân theo các nguyên tắc chung.

## 1. Tổng quan
Một kết quả phân tích đáng tin cậy không chỉ phụ thuộc vào người biết tính toán. Dữ liệu phải đến từ nguồn phù hợp, được lưu trữ và chuẩn bị cẩn thận, rồi được phân tích và truyền đạt cho người cần hành động. Tập hợp các thành phần cùng mối quan hệ giữa chúng tạo thành hệ sinh thái dữ liệu của tổ chức. Trong khóa học, bài này nối các vai trò dữ liệu với cách công việc phân tích diễn ra, đồng thời đặt quy trình Ask–Prepare–Process–Analyze–Share–Act cạnh những mô hình khác.

## 2. Mục tiêu học tập
- [ ] Liệt kê và giải thích vai trò của các thành phần chính trong hệ sinh thái dữ liệu.
- [ ] Mô tả mối liên hệ giữa thống kê học, cách ghi chép ban đầu và phân tích dữ liệu hiện đại.
- [ ] So sánh năm quy trình phân tích theo các giai đoạn và trọng tâm của chúng.
- [ ] Vận dụng quy trình phù hợp để mô tả cách xử lý một câu hỏi kinh doanh.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Sáu giai đoạn trong kinh doanh, Decision Intelligence và các vai trò dữ liệu](./05-sau-giai-doan-trong-kinh-doanh-va-cac-vai-tro-du-lieu.md). Hãy nhớ rằng phân tích dữ liệu phục vụ việc giải quyết vấn đề và hỗ trợ quyết định; các vai trò như nhà phân tích, kỹ sư dữ liệu và nhà quản lý thường phối hợp với nhau. Bài này mở rộng góc nhìn từ vai trò cá nhân sang toàn bộ môi trường dữ liệu của tổ chức.

## 4. Thử đoán trước
1. Nếu một tổ chức có nhiều dữ liệu nhưng dữ liệu bị phân tán và khó tìm, vấn đề nằm ở công cụ phân tích hay ở cả hệ sinh thái?
2. Tại sao một quy trình phân tích có thể có năm bước, còn quy trình khác có chín bước?
3. Sau khi đã áp dụng một giải pháp dựa trên phân tích, vì sao tổ chức vẫn cần đánh giá kết quả?

## 5. Kiến thức cốt lõi

### 5.1. Hệ sinh thái dữ liệu là một hệ thống phối hợp
**Data ecosystem** (hệ sinh thái dữ liệu) là tập hợp các thành phần, công cụ, quy trình và mối quan hệ giúp dữ liệu được tạo ra, quản lý, xử lý và sử dụng trong một tổ chức hoặc môi trường. Có thể hình dung nó như một mạng lưới: dữ liệu đi qua các hệ thống lưu trữ và quy trình xử lý; người dùng dựa vào dữ liệu đã được chuẩn bị để phân tích và ra quyết định.

### 5.2. Sáu nhóm thành phần thường gặp
- **Nguồn dữ liệu** có thể là cơ sở dữ liệu, hệ thống web, thiết bị Internet vạn vật (IoT), ứng dụng và nguồn bên ngoài. Mỗi nguồn ghi lại một phần hoạt động.
- **Hệ thống lưu trữ** quyết định dữ liệu được giữ và tổ chức ra sao. Ví dụ gồm kho dữ liệu (data warehouse), hồ dữ liệu (data lake), cơ sở dữ liệu quan hệ thường được truy vấn bằng SQL, cơ sở dữ liệu phi quan hệ NoSQL và dịch vụ điện toán đám mây.
- **Công cụ phân tích và xử lý** hỗ trợ xử lý lượng dữ liệu lớn hoặc thực hiện phân tích. Ví dụ gồm Hadoop, Spark và ngôn ngữ lập trình Python, R.
- **Dòng dữ liệu (data pipeline)** là chuỗi công việc đưa dữ liệu từ nguồn đến nơi lưu trữ hoặc phân tích, có thể gồm di chuyển, chuyển đổi và làm sạch.
- **Quản lý dữ liệu** bao gồm chính sách và quy trình nhằm bảo đảm dữ liệu được quản lý an toàn, chính xác và tuân thủ quy định áp dụng.
- **Người sử dụng dữ liệu** gồm nhà khoa học dữ liệu, kỹ sư dữ liệu, nhà phân tích và nhà quản lý. Họ có trách nhiệm và góc nhìn khác nhau, nhưng cần phối hợp để kết quả được sử dụng đúng.

### 5.3. Từ ghi chép đến phân tích có hệ thống
Phân tích dữ liệu có gốc rễ trong thống kê học, lĩnh vực nghiên cứu cách thu thập, tổ chức, phân tích và diễn giải dữ liệu. Những cách ghi chép trên giấy từ lâu đã giúp con người lưu lại phép tính và thông tin. Giấy papyrus là vật liệu giống giấy người Ai Cập cổ đại dùng để ghi chép các phép tính và lý thuyết. Tài liệu khóa học xem kiểu ghi chép này như tiền thân rất sớm của những công cụ như bảng tính và danh sách kiểm tra: chúng giúp lưu thông tin có cấu trúc để có thể xem lại và làm việc tiếp. Không nên hiểu rằng papyrus là bảng tính điện tử; điểm tương đồng nằm ở mục đích ghi chép và tổ chức thông tin.

### 5.4. Năm quy trình có cấu trúc khác nhau
Quy trình hiện đại có thể phức tạp nhưng hiệu quả, đưa dữ liệu thô đến quyết định có căn cứ hơn. Không có một kiến trúc duy nhất phù hợp cho mọi tổ chức. Mỗi quy trình có thể chia nhỏ hoặc sắp xếp công việc khác nhau, trong khi vẫn chia sẻ những nguyên tắc như xác định vấn đề, chuẩn bị dữ liệu, phân tích và sử dụng kết quả.

| Quy trình | Các giai đoạn | Trọng tâm |
|---|---|---|
| Chuẩn hiện đại | Ask, Prepare, Process, Analyze, Share, Act | Từ câu hỏi đến hành động |
| EMC | Discovery, Pre-processing data, Model planning, Model building, Communicate results, Operationalize | Quy trình tuần hoàn, liên kết; nhấn mạnh khám phá và chuẩn bị dữ liệu |
| SAS lặp lại | Ask, Prepare, Explore, Model, Implement, Act, Evaluate | Đánh giá giải pháp và quay lại câu hỏi khi cần |
| Phân tích dữ liệu lớn | Business case evaluation, Data identification, Data acquisition and filtering, Data extraction, Data validation and cleaning, Data aggregation and representation, Data analysis, Data visualization, Utilization of analysis results | Chia nhỏ các nhiệm vụ tìm, lấy, xác thực, làm sạch và biểu diễn dữ liệu |
| Dựa trên dự án | Identifying the problem, Designing data requirements, Pre-processing data, Performing data analysis, Visualizing data | Tập trung vào các bước của dự án, kết thúc ở trực quan hóa |

### 5.5. Sơ đồ quy trình chuẩn hiện đại
```mermaid
flowchart LR
A["Ask"] --> B["Prepare"] --> C["Process"] --> D["Analyze"] --> E["Share"] --> F["Act"]
```
Sơ đồ thể hiện trình tự dễ nhớ, nhưng công việc thực tế có thể quay lại bước trước khi phát hiện dữ liệu thiếu, câu hỏi chưa rõ hoặc kết quả chưa giúp giải quyết vấn đề.

## 6. Giải thích chi tiết

### Tại sao cần nhìn toàn hệ sinh thái?
Một nhà phân tích có thể chọn phương pháp tốt nhưng vẫn đưa ra kết luận yếu nếu dữ liệu ban đầu thiếu, định nghĩa giữa các hệ thống không thống nhất hoặc không biết dữ liệu được thu thập trong hoàn cảnh nào. Hệ sinh thái giúp đặt câu hỏi về cả chuỗi: dữ liệu xuất phát từ đâu, ai quản lý, được chuyển đổi thế nào, ai dùng và kết quả sẽ phục vụ quyết định nào.

Các thành phần không nhất thiết nằm trong một phần mềm duy nhất. Một tổ chức có thể dùng ứng dụng để tạo dữ liệu, cơ sở dữ liệu để lưu trữ, pipeline để chuyển dữ liệu sang hệ thống khác, rồi dùng Python hoặc công cụ trực quan hóa để phân tích. Quy mô và lựa chọn công nghệ thay đổi theo nhu cầu; nguyên tắc về chất lượng, an toàn và mục đích sử dụng vẫn quan trọng.

> [!TIP] Mẹo
> Khi gặp tên công cụ, hãy hỏi nó đóng vai trò gì: tạo dữ liệu, lưu trữ, di chuyển, xử lý, phân tích hay trình bày. Một công cụ có thể hỗ trợ nhiều vai trò, nhưng câu hỏi này giúp bạn đặt nó vào đúng vị trí trong hệ sinh thái.

### Vì sao có nhiều quy trình?
Quy trình chuẩn sáu bước dễ dùng để ghi nhớ hành trình từ xác định câu hỏi đến hành động. Mô hình EMC tách rõ khâu lập kế hoạch và xây dựng mô hình; tính tuần hoàn thể hiện các bước có thể liên kết và quay lại. Quy trình SAS có bảy bước, làm rõ khám phá, xây dựng mô hình, triển khai và đánh giá. Sau Evaluate, nhóm có thể quay về Ask để điều chỉnh giải pháp hoặc đặt câu hỏi mới.

Quy trình dữ liệu lớn có chín bước vì chia việc chuẩn bị thành những nhiệm vụ cụ thể: đánh giá trường hợp kinh doanh, xác định dữ liệu, thu thập và lọc, trích xuất, xác thực và làm sạch, rồi tổng hợp và biểu diễn. Việc phân chia này làm rõ công việc cần hoàn tất trước khi phân tích. Quy trình dựa trên dự án có năm bước, bắt đầu từ vấn đề, xác định yêu cầu dữ liệu, chuẩn bị, phân tích và trực quan hóa. Mô tả này không có giai đoạn thứ sáu riêng về hành động; điều đó không có nghĩa dự án thực tế không cần hành động, mà mô hình này kết thúc ở phần trình bày trực quan.

> [!WARNING] Cảnh báo
> Đừng so sánh quy trình chỉ bằng số bước. Hai mô hình có thể đặt tên hoặc chia nhỏ công việc khác nhau nhưng vẫn bao quát các nguyên tắc tương tự. Hãy nhìn xem quy trình có xử lý câu hỏi, dữ liệu, phân tích, truyền đạt và việc sử dụng kết quả ra sao.

### Giới hạn của mô hình
Sơ đồ quy trình là bản đồ để định hướng, không phải cam kết rằng mọi dự án đi thẳng từ bước đầu đến bước cuối. Nếu dữ liệu không đạt yêu cầu, nhóm có thể cần quay lại thu thập hoặc làm rõ định nghĩa. Nếu kết quả không giải thích được vấn đề, cần điều chỉnh câu hỏi hoặc cách phân tích. Tính lặp lại có ích vì việc đánh giá sau triển khai có thể mở ra câu hỏi mới.

## 7. Ví dụ minh họa
Giả sử một cửa hàng trực tuyến muốn biết vì sao khách thường bỏ dở đơn hàng. Ta có thể lần lượt đi qua quy trình chuẩn:

1. **Ask:** Làm rõ câu hỏi, chẳng hạn “Ở bước nào khách thường rời khỏi quy trình đặt hàng?” Mục tiêu là xác định điểm cần cải thiện, không vội kết luận nguyên nhân.
2. **Prepare:** Xác định dữ liệu cần có, như sự kiện truy cập các bước thanh toán và thông tin đơn hàng. Kiểm tra nguồn dữ liệu web và hệ thống đơn hàng có thể kết nối hay không.
3. **Process:** Làm sạch các dòng sự kiện lỗi, xử lý sự kiện trùng và thống nhất cách nhận diện từng bước. Việc này giúp các lượt truy cập được so sánh trên cùng một định nghĩa.
4. **Analyze:** Tóm tắt số lượt đi qua từng bước và tìm điểm giảm rõ rệt. Nếu thấy nhiều lượt rời ở bước nhập địa chỉ, đây là dấu hiệu để điều tra tiếp, chưa đủ để khẳng định nguyên nhân.
5. **Share:** Trình bày kết quả bằng bảng hoặc biểu đồ, kèm định nghĩa và giới hạn của dữ liệu để nhóm sản phẩm hiểu đúng.
6. **Act:** Nhóm có thể kiểm tra biểu mẫu địa chỉ, đề xuất thay đổi rồi theo dõi lại dữ liệu. Đánh giá sau thay đổi giúp quyết định nên duy trì, điều chỉnh hay đặt câu hỏi mới.

Có thể mô tả cùng dự án bằng quy trình dữ liệu lớn nếu nhóm cần nêu riêng các công việc trích xuất, xác thực, làm sạch và tổng hợp dữ liệu. Nếu làm theo SAS, giai đoạn Evaluate nhấn mạnh việc đo kết quả giải pháp và quay lại Ask. Mô hình dựa trên dự án có thể kết thúc ở việc trực quan hóa để trình bày phát hiện, còn quyết định hành động được quản lý trong công việc tiếp theo.

## 8. Thực hành
Một thư viện muốn hiểu vì sao số lượt gia hạn sách trực tuyến thấp. Hãy tự viết một kế hoạch ngắn theo quy trình Ask–Prepare–Process–Analyze–Share–Act. Nêu một nguồn dữ liệu phù hợp, một kiểm tra chất lượng và cách đánh giá kết quả sau hành động.

- [ ] Viết câu hỏi phân tích cụ thể, không giả định trước nguyên nhân.
- [ ] Nêu dữ liệu cần thu thập và hệ thống có thể chứa dữ liệu đó.
- [ ] Mô tả một việc làm sạch hoặc kiểm tra tính toàn vẹn.
- [ ] Nêu cách trình bày kết quả và một hành động có thể thử.
- [ ] Xác định điều gì cần theo dõi để đánh giá hành động.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu hỏi phù hợp là: “Trong quy trình gia hạn trực tuyến, người dùng thường dừng ở bước nào?” Thư viện có thể dùng nhật ký sự kiện trên trang gia hạn và dữ liệu giao dịch gia hạn. Trước khi phân tích, cần kiểm tra sự kiện trùng, thiếu thời gian hoặc thiếu mã phiên; thống nhất định nghĩa một lượt bắt đầu và một lượt hoàn tất. Sau đó tính số lượt qua từng bước và trình bày bằng biểu đồ phễu kèm giới hạn dữ liệu. Nếu có nhiều người dừng ở bước xác nhận, nhóm có thể kiểm tra nội dung hướng dẫn tại bước đó. Theo dõi tỷ lệ hoàn tất sau thay đổi và so sánh trong điều kiện phù hợp để đánh giá. Kết quả này là phương án minh họa; dữ liệu thực tế mới quyết định nguyên nhân.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hệ sinh thái dữ liệu với một công cụ lưu trữ** — hệ sinh thái bao gồm nguồn, nơi lưu, pipeline, công cụ, chính sách, người dùng và mối liên hệ giữa chúng.
- **Nhầm pipeline với công cụ phân tích** — pipeline di chuyển và biến đổi dữ liệu; công cụ phân tích dùng dữ liệu để khám phá, tính toán hoặc lập mô hình.
- **Nhầm số bước nhiều hơn với quy trình tốt hơn** — số bước phản ánh cách chia việc; mức phù hợp phụ thuộc câu hỏi, dữ liệu và nhu cầu của tổ chức.
- **Nhầm trực quan hóa với hành động** — biểu đồ truyền đạt kết quả; hành động là áp dụng hiểu biết để giải quyết vấn đề và cần được đánh giá.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả hệ sinh thái dữ liệu bằng một ví dụ quen thuộc và nêu ít nhất ba thành phần liên quan.
2. Vì sao chất lượng của kết quả phân tích phụ thuộc cả nguồn dữ liệu và cách dữ liệu được quản lý?
3. Chọn hai quy trình trong bài và giải thích một điểm khác nhau về cách chia công việc.
4. Hãy nêu vì sao đánh giá sau khi hành động có thể làm nảy sinh câu hỏi phân tích mới.

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào mô tả chuỗi công việc đưa dữ liệu từ nguồn đến nơi lưu trữ hoặc phân tích, có thể bao gồm chuyển đổi và làm sạch?

A. Dòng dữ liệu (data pipeline)  
B. Quản lý dữ liệu  
C. Người sử dụng dữ liệu  
D. Nguồn dữ liệu  

**Đáp án:** A. **Giải thích:** Dòng dữ liệu điều phối việc di chuyển và biến đổi dữ liệu. Quản lý dữ liệu đặt ra chính sách; người dùng làm việc với dữ liệu; nguồn dữ liệu là nơi dữ liệu phát sinh.

### Câu 2
Quy trình nào có giai đoạn Evaluate để đánh giá mô hình hoặc giải pháp và có thể quay lại Ask?

A. Quy trình dựa trên dự án  
B. Quy trình phân tích dữ liệu lặp lại của SAS  
C. Quy trình chuẩn hiện đại  
D. Quy trình EMC  

**Đáp án:** B. **Giải thích:** SAS có bảy giai đoạn, trong đó Evaluate xem xét hiệu quả và có thể dẫn đến việc điều chỉnh câu hỏi. Các quy trình còn lại không liệt kê Evaluate như một giai đoạn riêng.

### Câu 3
Điểm nào mô tả đúng quy trình phân tích dữ liệu lớn?

A. Kết thúc ở giai đoạn trực quan hóa và có năm bước.  
B. Dùng sáu giai đoạn Ask đến Act.  
C. Chia nhỏ việc xác định, thu thập, trích xuất, xác thực và chuẩn bị dữ liệu.  
D. Chỉ tập trung vào lập kế hoạch và xây dựng mô hình.  

**Đáp án:** C. **Giải thích:** Mô hình dữ liệu lớn có chín bước và phân biệt nhiều nhiệm vụ trước phân tích. A mô tả gần với quy trình dựa trên dự án; B là quy trình chuẩn; D gần với trọng tâm EMC nhưng không đầy đủ.

### Câu 4
Những nhận định nào đúng về hệ sinh thái dữ liệu? (chọn nhiều)

A. Có thể bao gồm nguồn dữ liệu từ ứng dụng, web và thiết bị IoT.  
B. Chỉ gồm các cơ sở dữ liệu quan hệ dùng SQL.  
C. Bao gồm con người, quy trình và cách quản lý dữ liệu.  
D. Mọi tổ chức đều phải dùng cùng một cấu trúc lưu trữ và phân tích.  

**Đáp án:** A, C. **Giải thích:** Hệ sinh thái có nhiều loại nguồn và bao gồm người dùng, quy trình, công cụ, chính sách. B và D thu hẹp hệ sinh thái quá mức; tổ chức có thể lựa chọn hệ thống theo nhu cầu.

### Câu 5
Đúng hay sai: Quy trình dựa trên dự án được mô tả với một giai đoạn thứ sáu riêng tên là Act.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình năm bước kết thúc ở trực quan hóa dữ liệu và không nêu Act như một giai đoạn riêng. Điều đó không khẳng định dự án ngoài thực tế không có hành động.

### Câu 6
Trong quy trình EMC, Operationalize gần nhất với việc nào?

A. Xác định dữ liệu cần thiết  
B. Lập kế hoạch mô hình  
C. Truyền đạt kết quả  
D. Đưa kết quả vào triển khai và ứng dụng thực tế  

**Đáp án:** D. **Giải thích:** Operationalize là giai đoạn triển khai kết quả vào thực tế. A thuộc các nhiệm vụ xác định dữ liệu; B và C là các giai đoạn riêng trước đó trong EMC.

### Câu 7
Vì sao quy trình phân tích cần có thể lặp lại sau khi hành động?

**Đáp án:** Một hành động cần được đánh giá để biết giải pháp có hiệu quả hay không. Kết quả đánh giá có thể khiến nhóm điều chỉnh cách làm hoặc quay lại đặt câu hỏi mới.

## 12. Tóm tắt kiến thức
- Hệ sinh thái dữ liệu là mạng lưới nguồn, lưu trữ, công cụ, pipeline, quản lý và người sử dụng dữ liệu.
- Phân tích dữ liệu có nền tảng trong thống kê học; các phương tiện ghi chép có cấu trúc là tiền thân về mục đích của công cụ hiện đại.
- Các quy trình khác nhau về tên, số bước và mức độ chia nhỏ, nhưng có những nguyên tắc chung.
- Quy trình chuẩn hiện đại gồm Ask, Prepare, Process, Analyze, Share và Act.
- Đánh giá kết quả sau khi triển khai giúp tổ chức điều chỉnh giải pháp hoặc đặt câu hỏi mới.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Điện toán đám mây, nhà khoa học dữ liệu và phân biệt Data Analysis với Data Analytics](./07-cloud-nha-khoa-hoc-du-lieu-va-phan-tich-du-lieu.md) để hiểu thêm về môi trường công nghệ và các khái niệm nghề nghiệp liên quan đến công việc dữ liệu.
