---
id: "kg--05"
title: "Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema"
description: "Giải thích kiến trúc đồ thị tri thức, so sánh graph database với RDBMS, và chọn cách phát triển schema phù hợp."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "kien-truc", "schema"]
objectives:
  - "Giải thích được các lớp chính trong kiến trúc đồ thị tri thức và vai trò của từng nhóm người."
  - "So sánh graph database và RDBMS theo cấu trúc, liên kết, schema, truy vấn, phân quyền và dữ liệu thời gian."
  - "Phân biệt RDF và Labeled Property Graph theo cách biểu diễn và hệ sinh thái truy vấn."
  - "Lựa chọn SchemaFirst, SchemaLate hoặc Schema OnDemand theo bối cảnh phát triển."
prerequisites:
  - "Ôn tập: Khái niệm đồ thị tri thức"
assessment: true
---

# Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema

> [!SUMMARY] Tóm tắt nhanh
> Bài này đi từ dữ liệu đầu vào đến đồ thị được lưu trữ và phục vụ ứng dụng, rồi giúp bạn chọn mô hình, cơ sở dữ liệu và cách xây schema. Những lựa chọn đó ảnh hưởng trực tiếp đến khả năng liên kết dữ liệu, thay đổi hệ thống và trả lời câu hỏi nhiều bước.

## 1. Tổng quan

Một đồ thị tri thức thường được tạo từ nhiều nguồn, qua bước chuyển đổi, mô hình hóa ngữ nghĩa, lưu trữ và truy vấn. Mỗi bước cần công nghệ và vai trò con người khác nhau. Graph database phù hợp khi quan hệ giữa dữ liệu là trọng tâm, còn RDBMS vẫn mạnh với dữ liệu đồng nhất và giao dịch. Bài này nối các khái niệm nền tảng ở [Ôn tập: Khái niệm đồ thị tri thức](../01-khai-niem/04-on-tap-khai-niem-do-thi-tri-thuc.md) với những ứng dụng và thực hành công nghệ ở các bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích được các lớp chính trong kiến trúc đồ thị tri thức và vai trò của từng nhóm người.
- [ ] So sánh graph database và RDBMS theo cấu trúc, liên kết, schema, truy vấn, phân quyền và dữ liệu thời gian.
- [ ] Phân biệt RDF và Labeled Property Graph theo cách biểu diễn và hệ sinh thái truy vấn.
- [ ] Lựa chọn SchemaFirst, SchemaLate hoặc Schema OnDemand theo bối cảnh phát triển.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Ôn tập: Khái niệm đồ thị tri thức](../01-khai-niem/04-on-tap-khai-niem-do-thi-tri-thuc.md). Hai ý cần nhớ: một sự kiện có thể biểu diễn thành bộ ba chủ thể–quan hệ–đối tượng; ontology quy định các lớp, quan hệ và ý nghĩa dùng chung. Cơ sở dữ liệu đồ thị lưu và truy vấn các kết nối, nhưng bản thân việc lưu dữ liệu chưa bảo đảm dữ liệu có ngữ nghĩa nhất quán.

## 4. Thử đoán trước

1. Khi nào một truy vấn nhiều bước có thể thuận lợi hơn trên graph database so với nhiều phép nối bảng?
2. Vì sao một ứng dụng thường chỉ hiển thị một phần đồ thị?
3. Nhóm dự án nên chốt schema trước hay khám phá dữ liệu trước?

## 5. Kiến thức cốt lõi

### 5.1. Kiến trúc từ nguồn đến ứng dụng

**Data sources** (nguồn dữ liệu) gồm dữ liệu có cấu trúc như cơ sở dữ liệu quan hệ (RDBMS) và kho dữ liệu (data warehouse), cùng dữ liệu không cấu trúc như văn bản, tài liệu, file log và API bên ngoài. Trước khi đưa chúng vào đồ thị, hệ thống cần trích xuất thông tin có ý nghĩa và chuẩn hóa cách biểu diễn.

**Text mining** (khai thác văn bản) và **document mining** (khai thác tài liệu) tìm thực thể, sự kiện hoặc quan hệ trong nội dung. **Ingestion** (tiếp nhận dữ liệu) đưa dữ liệu vào hệ thống. **Virtualisation** (ảo hóa) tạo một góc nhìn dữ liệu dùng được như đồ thị mà không nhất thiết sao chép toàn bộ dữ liệu gốc. **ETL** (trích xuất, biến đổi, nạp) lấy dữ liệu, chỉnh dạng và nạp vào nơi lưu đồ thị. Đây là các cách tiếp cận có thể kết hợp, không phải ba tên gọi cho cùng một thao tác.

```mermaid
flowchart LR
A["Nguồn có cấu trúc và phi cấu trúc"] --> B["Khai thác, ingestion hoặc ETL"]
B --> C["Bộ ba và data graph"]
D["Ontology: lớp, thuộc tính, luật"] --> C
C --> E["Graph database và truy vấn"]
E --> F["API, dashboard, giao diện người dùng"]
```

**Data graph** (đồ thị dữ liệu) là tập hợp các sự kiện, thường biểu diễn bằng **triples** (bộ ba), được nối bằng quan hệ. **Ontology** (bản thể luận) mô tả các lớp, thuộc tính quan hệ và luật để quy định ý nghĩa trong một lĩnh vực. Data graph nói những sự kiện nào đang được ghi nhận; ontology giúp diễn giải loại sự kiện và quan hệ nào được phép hoặc có ý nghĩa.

Sau đó, đồ thị dữ liệu cùng ontology có thể được lưu và truy vấn bằng **graph database** (cơ sở dữ liệu đồ thị), chẳng hạn Neo4j, Amazon Neptune hoặc ArangoDB. Hệ thống thường cung cấp **CRUD** (tạo, đọc, cập nhật, xóa) qua API và ngôn ngữ truy vấn như Cypher, Gremlin hoặc SPARQL. Ứng dụng có thể trình bày một phần đồ thị cần thiết cho dashboard hay giao diện người dùng cuối, thay vì phơi toàn bộ cấu trúc nội bộ.

### 5.2. Ai làm gì trong hệ thống

**Data engineers** (kỹ sư dữ liệu) xây ETL, ingestion và pipeline để dữ liệu đi vào đồ thị ổn định. **Knowledge architects** (kiến trúc sư tri thức) thiết kế mô hình ngữ nghĩa. **Subject matter experts, SMEs** (chuyên gia lĩnh vực) xác thực rằng lớp và quan hệ phản ánh đúng cách lĩnh vực dùng khái niệm. Nhà phát triển xây API, giao diện và phân tích. Người dùng cuối đặt câu hỏi hoặc xem kết quả qua giao diện, không cần hiểu mọi nút và cạnh bên trong.

Sự phối hợp quan trọng vì lỗi có thể nằm ở nhiều nơi: pipeline có thể làm mất mã định danh, ontology có thể định nghĩa quan hệ quá rộng, hoặc giao diện có thể trình bày điểm suy diễn như thể đó là sự kiện gốc.

### 5.3. Graph database và RDBMS

**RDBMS** (hệ quản trị cơ sở dữ liệu quan hệ) tổ chức dữ liệu thành bảng, hàng và cột. Graph database nhấn mạnh nút và cạnh, hoặc bộ ba trong cách biểu diễn RDF. Bảng dưới đây là xu hướng thiết kế, không phải bảo đảm hiệu năng tuyệt đối cho mọi sản phẩm hay dữ liệu.

| Tiêu chí | Graph database | RDBMS |
|---|---|---|
| Cấu trúc | Mạng lưới nút, cạnh hoặc bộ ba | Bảng, hàng và cột |
| Liên kết | Tự nhiên khi dữ liệu có nhiều quan hệ | Liên kết qua khóa và phép JOIN |
| Thay đổi mô hình | Có thể linh hoạt thêm loại quan hệ; vẫn cần quản trị nhất quán | Thường cần migration khi đổi schema bảng |
| Truy vấn | Có thể diễn đạt hành trình qua nhiều quan hệ | JOIN nhiều bảng có thể làm truy vấn phức tạp |
| Phân quyền | Khả năng và độ trưởng thành tùy nền tảng; cần thiết kế cẩn thận | Cơ chế phân quyền thường trưởng thành, từ bảng đến bản ghi |
| Dữ liệu thời gian | Nhiều hệ thống lưu trạng thái hoặc snapshot; cần thiết kế lịch sử | Rất phù hợp với giao dịch, chuỗi thời gian và nhật ký kiểm toán khi được thiết kế đúng |

Graph database đáng cân nhắc khi dữ liệu có kết nối dày đặc và câu hỏi cần đi qua nhiều quan hệ (**multihop**, nhiều bước). RDBMS phù hợp khi cấu trúc đồng nhất, giao dịch là trọng tâm, hoặc cần báo cáo và dữ liệu theo thời gian. Có thể dùng cả hai: chẳng hạn RDBMS lưu giao dịch chuẩn, còn đồ thị hỗ trợ khám phá quan hệ giữa khách hàng, tài khoản và thiết bị.

### 5.4. Các lớp công nghệ và mô hình đồ thị

Cảnh quan công nghệ gồm **graph databases** để lưu trữ, truy vấn và có thể hỗ trợ suy diễn; **processing engines and platforms** (bộ máy xử lý và nền tảng) để tích hợp, mở rộng hoặc xử lý phân tán; **visual analytics** (phân tích trực quan) như Gephi, Linkurious và Graphistry; cùng giải pháp chuyên ngành cho phát hiện gian lận, an ninh mạng hoặc phân tích mạng xã hội.

**RDF** (Resource Description Framework, Khung mô tả tài nguyên) là mô hình chuẩn mở của W3C, thường biểu diễn dữ kiện thành các bộ ba và gắn với Semantic Web Stack. SPARQL là ngôn ngữ truy vấn phổ biến trong hệ RDF. **Labeled Property Graph, LPG** (đồ thị thuộc tính có nhãn) biểu diễn nút và cạnh có nhãn, đồng thời có thể gắn thuộc tính trực tiếp vào chúng; Neo4j là một hệ sinh thái thường gắn với LPG, còn Gremlin có thể dùng với nhiều hệ đồ thị.

| Khía cạnh | RDF | LPG |
|---|---|---|
| Đơn vị biểu diễn cơ bản | Bộ ba chủ thể–thuộc tính–đối tượng | Nút và cạnh có nhãn, có thể mang thuộc tính |
| Điểm mạnh thường gặp | Chuẩn mở, định danh và liên kết dữ liệu theo ngữ nghĩa | Biểu đạt trực tiếp thuộc tính trên cạnh, thuận tiện cho nhiều ứng dụng đồ thị |
| Truy vấn thường gặp | SPARQL | Cypher hoặc Gremlin tùy nền tảng |
| Lưu ý | Một sự kiện phức tạp có thể cần nhiều bộ ba | Cách biểu diễn và tính di động khác nhau theo hệ thống |

Nói “RDF có nhiều triple, LPG có ít cạnh” chỉ là một quan sát có thể gặp ở một thiết kế cụ thể, không phải quy luật về số lượng. Một cạnh LPG có thể tương ứng với nhiều bộ ba RDF khi thuộc tính cạnh được biểu diễn riêng. Khác biệt cốt lõi là mô hình dữ liệu và cách gắn ngữ nghĩa, không phải cuộc thi đếm cạnh.

### 5.5. Phát triển theo Agile/Scrum

**Agile** là cách phát triển lặp, lấy phản hồi thường xuyên; **Scrum** là một khuôn khổ tổ chức công việc theo sprint. **Product Owner, PO** (người chịu trách nhiệm sản phẩm) thu thập yêu cầu từ các bên liên quan và quản lý backlog. Trong **Sprint Planning** (lập kế hoạch sprint), nhóm chọn tính năng đưa vào sprint backlog.

Ví dụ phạm vi có thể là nạp dữ liệu “UK Parliament Members”, thêm sự kiện “bill voting” (bỏ phiếu dự luật), rồi xây cách tính corruption score (điểm rủi ro tham nhũng). Đây là ví dụ về tính năng và dữ liệu, không có nghĩa điểm số đã được định nghĩa hoặc xác thực. Trong **Sprint Execution** (thực hiện sprint), kỹ sư dữ liệu làm ETL và data graph; chuyên gia ontology mở rộng lớp và luật; nhà phát triển xây API, giao diện và phân tích. **Daily Scrum** (họp Scrum hằng ngày) giúp cập nhật tiến độ và nêu trở ngại.

Ở **Sprint Review** (đánh giá sprint), nhóm trình diễn phần tăng trưởng có thể dùng được, chẳng hạn tìm kiếm đại biểu và hiển thị điểm đã được định nghĩa rõ. **Sprint Retrospective** (họp cải tiến) tập trung vào cách làm việc và điều chỉnh quy trình. Làm lặp giúp phát hiện sớm sai khác giữa dữ liệu, ontology và nhu cầu giao diện.

### 5.6. Ba cách định nghĩa schema

**Schema** (lược đồ) là cấu trúc và quy tắc mô tả dữ liệu. **SchemaFirst** (định schema trước) chốt phạm vi, lớp và quan hệ sớm; hợp khi nhiều nhóm cần đồng thuận và dữ liệu phải tuân thủ hợp đồng rõ. Cách này giảm mơ hồ nhưng có thể làm chậm khám phá nếu chưa hiểu dữ liệu.

**SchemaLate** (định schema muộn) bắt đầu khảo sát dữ liệu và làm bản thử nghiệm khái niệm (**proof of concept, PoC**) trước khi chốt cấu trúc. Cách này giúp nhìn ra “hình dạng” dữ liệu nhanh, nhưng nếu kéo dài có thể tạo nhiều biến thể khó chuẩn hóa. **Schema OnDemand** (định schema theo nhu cầu) vừa xây data graph vừa hoàn thiện ontology dựa trên câu hỏi và dữ liệu thực tế. Nó cân bằng khám phá với cấu trúc, nhưng cần quản trị để các thay đổi không khiến cùng một khái niệm có nhiều cách gọi.

| Phương pháp | Phù hợp khi | Rủi ro cần quản lý |
|---|---|---|
| SchemaFirst | Cần thống nhất phạm vi và đồng thuận nhiều nhóm | Chốt quá sớm khi dữ liệu chưa được hiểu rõ |
| SchemaLate | PoC hoặc khảo sát nhanh hình dạng dữ liệu | Tích lũy cấu trúc tạm thời, khó hợp nhất |
| Schema OnDemand | Vừa xây đồ thị vừa học từ nhu cầu thực tế | Thiếu kiểm soát thay đổi giữa các nhóm |

Lựa chọn phụ thuộc vào độ chín công nghệ, quy trình và **governance** (quản trị dữ liệu và quyết định). Không có một cách tốt nhất cho mọi tổ chức.

## 6. Giải thích chi tiết

Điểm cốt lõi của kiến trúc là giữ được ý nghĩa qua từng bước. Văn bản “Lan quản lý dự án X” có thể được khai thác thành thực thể Lan, dự án X và quan hệ quản lý. Nếu mã định danh của dự án bị mất khi ETL, đồ thị có thể tạo nút trùng. Nếu ontology cho phép mọi người “quản lý” mọi loại đối tượng mà không có ràng buộc phù hợp, truy vấn vẫn chạy nhưng kết quả sai về nghĩa.

> [!TIP] Mẹo chọn nền tảng
> Hãy bắt đầu từ câu hỏi cần trả lời và đường đi quan hệ cần truy vấn. Nếu câu hỏi chủ yếu tổng hợp các cột đồng nhất theo giao dịch, RDBMS có thể đủ. Nếu cần lần theo nhiều loại liên kết, hãy thử mô hình đồ thị trên một lát dữ liệu đại diện.

So sánh graph database với RDBMS không nên chỉ dựa vào câu “JOIN chậm”. Hiệu năng phụ thuộc dữ liệu, chỉ mục, truy vấn, phần cứng và cách triển khai. Nhiều phép nối không mặc nhiên chậm, cũng như lưu bằng graph không tự động làm truy vấn nhanh. Hãy đánh giá khả năng diễn đạt, vận hành, phân quyền và nhu cầu lịch sử cùng với hiệu năng.

> [!WARNING] Cẩn thận với điểm số
> Một chỉ số như corruption score cần định nghĩa nguồn dữ liệu, quy tắc tính, thời điểm và giới hạn diễn giải. Đồ thị có thể giúp nối các bằng chứng; nó không tự chứng minh hành vi sai phạm và không nên trình bày điểm suy diễn như kết luận pháp lý.

Khi mô hình dữ liệu thay đổi, RDF và LPG có cách biểu diễn khác nhau. RDF thuận tiện khi cần dùng chuẩn mở, định danh tài nguyên và chia sẻ dữ liệu ngữ nghĩa. LPG có thể thuận tiện khi thuộc tính của quan hệ là trọng tâm và nền tảng đích hỗ trợ tốt. Hệ thống thực tế có thể chuyển đổi hoặc tích hợp nhiều dạng; quyết định nên tính đến công cụ, kỹ năng nhóm, trao đổi dữ liệu và yêu cầu truy vấn.

> [!NOTE] Quản trị schema
> Ghi lại định nghĩa lớp, quan hệ, chủ sở hữu và cách xử lý thay đổi. Dù dùng SchemaLate hay Schema OnDemand, nhóm vẫn cần quyết định ai được thêm khái niệm và cách hợp nhất khái niệm trùng nghĩa.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn tìm hiểu quan hệ giữa thành viên nghị viện, dự luật và các lần bỏ phiếu. Nhóm cần chọn cấu trúc và cách triển khai cho phần đầu tiên.

1. **Xác định câu hỏi.** Người dùng muốn tìm các thành viên đã bỏ phiếu về dự luật nào và xem các sự kiện liên quan. Đây là truy vấn qua nhiều loại quan hệ, nên đồ thị là lựa chọn đáng thử.
2. **Xác định nguồn.** Danh sách thành viên và dự luật có thể đến từ dữ liệu có cấu trúc; nội dung giải thích có thể đến từ tài liệu. Nhóm giữ mã định danh và nguồn gốc từng trường để tránh nhập nhầm người hoặc dự luật.
3. **Chọn cách nạp.** Dùng ETL cho dữ liệu cần sao chép và chuẩn hóa vào đồ thị. Nếu cần đọc dữ liệu gốc trực tiếp, có thể khảo sát virtualisation. Văn bản cần bước khai thác tài liệu trước khi tạo sự kiện có cấu trúc.
4. **Thiết kế mô hình.** Có thể có lớp `Member`, `Bill` và `Vote`, cùng các quan hệ thành viên bỏ phiếu cho dự luật. Nhóm xác định thuộc tính như lựa chọn bỏ phiếu và thời điểm. Nếu cần lịch sử chỉnh sửa, phải thiết kế lưu phiên bản hoặc sự kiện thay đổi, không mặc định rằng đồ thị tự lưu lịch sử.
5. **Chọn cách làm schema.** Nếu nhiều nhóm cùng phải thống nhất ý nghĩa của “bỏ phiếu”, SchemaFirst có lợi. Nếu nhóm chưa biết dữ liệu thực có trường nào, SchemaLate phù hợp cho PoC. Nếu đã có câu hỏi chính nhưng cần học dần từ dữ liệu, Schema OnDemand có thể hợp lý.
6. **Chia việc theo sprint.** PO đưa yêu cầu vào backlog. Kỹ sư dữ liệu nạp thành viên và dự luật; chuyên gia lĩnh vực kiểm tra ý nghĩa sự kiện; nhà phát triển tạo API và giao diện tìm kiếm. Review trình diễn kết quả, retrospective ghi nhận chỗ cần cải thiện.

Lý do của từng bước là tách việc thu thập dữ kiện khỏi việc quyết định ý nghĩa, đồng thời cho phép người dùng kiểm tra một phần chức năng trước khi mở rộng phạm vi.

## 8. Thực hành

Một thư viện muốn liên kết tác giả, sách, chủ đề và lượt mượn. Họ cần báo cáo giao dịch mượn, đồng thời muốn tìm sách cùng chủ đề hoặc sách của tác giả có liên hệ qua nhiều bước. Hãy lập đề xuất ngắn:

- [ ] Nêu nguồn dữ liệu có cấu trúc và không cấu trúc có thể có.
- [ ] Chọn phần việc dùng ETL, khai thác tài liệu hoặc virtualisation, kèm lý do.
- [ ] Nêu lớp, quan hệ và ít nhất một thuộc tính trong mô hình.
- [ ] Chọn graph database, RDBMS hoặc kết hợp cho từng nhu cầu.
- [ ] Chọn SchemaFirst, SchemaLate hoặc Schema OnDemand và giải thích theo mức độ đồng thuận, độ hiểu dữ liệu.
- [ ] Phân công một việc cho kỹ sư dữ liệu, chuyên gia lĩnh vực và nhà phát triển.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Nguồn có cấu trúc có thể là bảng sách, mã tác giả và giao dịch mượn; nguồn phi cấu trúc có thể là mô tả sách hoặc tài liệu chủ đề.
- ETL phù hợp với danh mục và giao dịch cần chuẩn hóa; khai thác tài liệu có thể nhận diện chủ đề từ mô tả; virtualisation có thể dùng để khảo sát dữ liệu nguồn mà chưa sao chép toàn bộ.
- Các lớp có thể gồm `Book`, `Author`, `Topic` và `Loan`. Quan hệ gồm tác giả viết sách, sách thuộc chủ đề, độc giả mượn sách. Giao dịch mượn có ngày mượn và ngày trả.
- RDBMS phù hợp với giao dịch mượn và báo cáo đồng nhất. Đồ thị phù hợp với khám phá liên kết tác giả, sách và chủ đề nhiều bước. Có thể tích hợp hai hệ thống.
- Nếu các nhóm chưa thống nhất khái niệm chủ đề, bắt đầu SchemaLate cho khảo sát rồi chuyển sang Schema OnDemand có quản trị là phương án hợp lý. Nếu phạm vi và quy tắc đã được thống nhất trước, SchemaFirst cũng phù hợp.
- Kỹ sư dữ liệu xây pipeline; chuyên gia lĩnh vực xác thực ý nghĩa chủ đề và lượt mượn; nhà phát triển làm giao diện tìm kiếm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm data graph với ontology** — data graph ghi các sự kiện cụ thể; ontology định nghĩa lớp, quan hệ và quy tắc diễn giải.
- **Nhầm ingestion với ETL** — ingestion là tiếp nhận dữ liệu nói chung; ETL nêu rõ chu trình trích xuất, biến đổi rồi nạp.
- **Nhầm RDF với một cơ sở dữ liệu cụ thể** — RDF là mô hình/khung biểu diễn; sản phẩm lưu trữ là hệ thống triển khai.
- **Nhầm linh hoạt schema với không cần quản trị** — có thể thêm quan hệ dễ hơn không có nghĩa nhóm được bỏ qua định nghĩa và kiểm soát thay đổi.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một luồng từ nguồn dữ liệu đến giao diện ứng dụng.
2. Hãy giải thích vì sao một bài toán nhiều quan hệ có thể hưởng lợi từ mô hình đồ thị.
3. Hãy nêu điểm khác nhau giữa RDF và LPG bằng một ví dụ về thuộc tính của quan hệ.
4. Hãy mô tả khi nào bạn chọn SchemaFirst, SchemaLate hoặc Schema OnDemand.

## 11. Câu hỏi ôn tập

### Câu 1

Một nhóm cần truy vấn nhiều bước qua khách hàng, tài khoản và thiết bị. Lý do nào ủng hộ việc thử graph database?

A. Dữ liệu có nhiều liên kết cần lần theo qua nhiều loại quan hệ.  
B. Mọi truy vấn đồ thị luôn nhanh hơn truy vấn bảng trên mọi phần cứng.  
C. Graph database tự động lưu toàn bộ lịch sử thay đổi không cần thiết kế.  
D. Dữ liệu giao dịch không thể được lưu trong RDBMS.  

**Đáp án:** A. **Giải thích:** Graph database biểu diễn liên kết trực tiếp, thuận lợi để thử các truy vấn nhiều bước. B, C và D khẳng định tuyệt đối hoặc sai về khả năng của hai loại hệ thống.

### Câu 2

Trong kiến trúc đồ thị tri thức, ontology chủ yếu làm nhiệm vụ nào?

A. Lưu mọi bản sao dữ liệu gốc để dự phòng.  
B. Định nghĩa lớp, quan hệ và luật để diễn giải dữ liệu.  
C. Vẽ dashboard cho người dùng cuối.  
D. Thay thế hoàn toàn bước kiểm tra dữ liệu.  

**Đáp án:** B. **Giải thích:** Ontology cung cấp cấu trúc ngữ nghĩa như lớp, quan hệ và luật. Nó không phải kho sao lưu, giao diện hay sự thay thế cho kiểm tra dữ liệu.

### Câu 3

Điều gì mô tả đúng RDF?

A. Một giao diện trực quan chuyên dụng cho mạng xã hội.  
B. Một kiểu bảng quan hệ không hỗ trợ định danh tài nguyên.  
C. Một khung biểu diễn chuẩn mở thường dùng bộ ba và có thể truy vấn bằng SPARQL.  
D. Một công cụ ETL chỉ dành cho dữ liệu phi cấu trúc.  

**Đáp án:** C. **Giải thích:** RDF là Resource Description Framework, thường biểu diễn dữ kiện bằng bộ ba; SPARQL là ngôn ngữ truy vấn liên quan. Các lựa chọn còn lại mô tả sai loại công nghệ.

### Câu 4

Một tổ chức cần khảo sát nhanh hình dạng dữ liệu để làm proof of concept, chưa muốn chốt ontology rộng. Cách schema nào phù hợp nhất ở giai đoạn đầu?

A. SchemaFirst, vì phải đồng thuận mọi lớp trước khi xem dữ liệu.  
B. Schema OnDemand, vì mọi khái niệm đã ổn định.  
C. RDBMS, vì đó là một phương pháp định nghĩa schema.  
D. SchemaLate, vì có thể khám phá dữ liệu trước khi chốt cấu trúc.  

**Đáp án:** D. **Giải thích:** SchemaLate hợp với PoC và khảo sát nhanh hình dạng dữ liệu. SchemaFirst phù hợp hơn khi cần thống nhất trước; RDBMS là loại hệ quản trị, không phải phương pháp schema.

### Câu 5

Đồ thị LPG có thể gắn thuộc tính trực tiếp vào cạnh, còn RDF thường biểu diễn sự kiện dưới dạng bộ ba. (chọn nhiều)

A. Cả hai mô hình đều có thể biểu diễn quan hệ giữa các thực thể.  
B. RDF và LPG là hai tên của cùng một chuẩn W3C.  
C. Một thuộc tính cạnh trong LPG có thể cần biểu diễn bằng nhiều bộ ba RDF khi chuyển đổi.  
D. RDF luôn cần ít bộ ba hơn mọi đồ thị LPG.  

**Đáp án:** A, C. **Giải thích:** Cả hai đều biểu diễn quan hệ, nhưng cấu trúc và cách gắn thuộc tính khác nhau. Chuyển thuộc tính cạnh có thể tạo thêm bộ ba; không có quy luật RDF luôn ít bộ ba hơn.

### Câu 6

Đúng hay sai: Dữ liệu có cấu trúc đồng nhất, giao dịch là trọng tâm và cần báo cáo thường là trường hợp RDBMS đáng cân nhắc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** RDBMS thường phù hợp với cấu trúc đồng nhất và giao dịch; quyết định cuối vẫn phụ thuộc yêu cầu thực tế.

### Câu 7

Giả sử nhóm xây đồ thị thành viên nghị viện và sự kiện bỏ phiếu theo sprint. Nêu vai trò của PO, kỹ sư dữ liệu, chuyên gia ontology và nhà phát triển; giải thích một mục tiêu của sprint review.

**Đáp án:** PO thu thập yêu cầu và quản lý backlog; kỹ sư dữ liệu xây pipeline và data graph; chuyên gia ontology mở rộng, xác thực lớp và luật; nhà phát triển xây API, giao diện hoặc phân tích. Sprint review trình diễn increment để kiểm tra sản phẩm đáp ứng nhu cầu và nhận phản hồi.

## 12. Tóm tắt kiến thức

- Kiến trúc đi từ nguồn dữ liệu qua khai thác, ingestion, virtualisation hoặc ETL đến data graph, ontology, lưu trữ, truy vấn và ứng dụng.
- Data engineers xử lý pipeline; knowledge architects và SMEs kiểm soát ngữ nghĩa; nhà phát triển xây API và giao diện; người dùng cuối dùng phần đồ thị phù hợp.
- Graph database thuận lợi để mô hình và truy vấn nhiều liên kết; RDBMS phù hợp với dữ liệu đồng nhất, giao dịch, báo cáo và nhiều nhu cầu thời gian.
- RDF dựa trên bộ ba và chuẩn mở; LPG gắn nhãn và thuộc tính lên nút, cạnh. Không thể kết luận mô hình nào luôn ít cạnh hay nhanh hơn.
- Scrum chia việc thành các vòng lặp có lập kế hoạch, thực hiện, review và retrospective.
- SchemaFirst, SchemaLate và Schema OnDemand phù hợp với các mức độ đồng thuận và hiểu biết dữ liệu khác nhau; cả ba đều cần quản trị.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Đồ thị tri thức (Knowledge Graph) nhập môn.
- Resource Description Framework (RDF) và SPARQL.
- Labeled Property Graph.
- Scrum Guide.
- Ontology engineering.

## 14. Bài học tiếp theo

Tiếp tục với [Ứng dụng: linked data, tìm kiếm ngữ nghĩa, doanh nghiệp và RAG](./02-ung-dung-linked-data-tim-kiem-ngu-nghia-doanh.md) để xem các lựa chọn công nghệ này được dùng trong những bài toán thực tế nào.
