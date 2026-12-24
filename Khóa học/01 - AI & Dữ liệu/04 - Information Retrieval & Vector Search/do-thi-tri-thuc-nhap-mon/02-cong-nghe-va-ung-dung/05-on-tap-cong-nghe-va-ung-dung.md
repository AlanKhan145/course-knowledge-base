---
id: "kg--09"
title: "Ôn tập: Công nghệ và ứng dụng"
description: "Sau bài này, bạn hệ thống lại được kiến trúc, mô hình và ứng dụng của đồ thị tri thức, rồi tự kiểm tra bằng bộ câu hỏi có giải thích."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "on-tap", "graph-database", "graphrag"]
objectives:
  - "Giải thích đường đi của dữ liệu từ nguồn đến ứng dụng trong kiến trúc đồ thị tri thức"
  - "So sánh cơ sở dữ liệu đồ thị với RDBMS, và mô hình RDF với LPG"
  - "Vận dụng tiêu chí chọn cách định nghĩa schema và cách tổ chức sprint vào tình huống cụ thể"
  - "Liệt kê các ứng dụng chính của đồ thị tri thức và nêu vai trò của nó trong RAG"
prerequisites:
  - "Bài trước: Đồ thị tri thức kết hợp LLM và GraphRAG"
assessment: true
---

# Ôn tập: Công nghệ và ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý chính của module về công nghệ và ứng dụng đồ thị tri thức thành một bức tranh chung. Bạn sẽ biết mình đã đủ sức chọn mô hình, công cụ và cách làm cho một bài toán thật hay chưa.

## 1. Tổng quan

Module này trả lời hai câu hỏi. Thứ nhất, đồ thị tri thức được xây bằng gì: nguồn dữ liệu, cách chuyển thành bộ ba, ontology, nơi lưu trữ, ngôn ngữ truy vấn và quy trình phát triển. Thứ hai, nó được dùng vào đâu: dữ liệu liên kết, tìm kiếm ngữ nghĩa, tích hợp dữ liệu doanh nghiệp, hỗ trợ mô hình ngôn ngữ lớn và các lĩnh vực cụ thể.

Bài ôn gồm bản đồ kiến thức, bảng thuật ngữ, ba câu giải mẫu, các lỗi dễ mắc và đề tự kiểm tra. Bạn nên tự trả lời mỗi câu trước khi đọc đáp án.

## 2. Mục tiêu học tập

- [ ] Vẽ lại được luồng từ nguồn dữ liệu đến ứng dụng và nói ai phụ trách phần nào.
- [ ] Chọn được giữa đồ thị và bảng quan hệ, giữa RDF và LPG, kèm lý do.
- [ ] Chọn được cách định nghĩa schema phù hợp với từng hoàn cảnh dự án.
- [ ] Giải thích được đồ thị tri thức giúp tìm kiếm, tích hợp dữ liệu và RAG như thế nào.

## 3. Kiến thức cần chuẩn bị

Nếu còn chỗ chưa chắc, hãy xem lại các bài sau:

- [Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema](./01-cong-nghe-do-thi-tri-thuc-kien-truc-so-sanh-va.md)
- [Ứng dụng: linked data, tìm kiếm ngữ nghĩa, doanh nghiệp và RAG](./02-ung-dung-linked-data-tim-kiem-ngu-nghia-doanh.md)
- [Thực hành Neo4j với Cypher](./03-thuc-hanh-neo4j-voi-cypher.md)
- Bài ngay trước: [Đồ thị tri thức kết hợp LLM và GraphRAG](./04-do-thi-tri-thuc-ket-hop-llm-va-graphrag.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    A["Nguồn dữ liệu"] --> B["ETL, ảo hóa, khai phá văn bản"]
    B --> C["Data graph gồm các bộ ba"]
    O["Ontology gồm lớp, quan hệ, luật"] --> C
    C --> D["Graph database"]
    D --> E["Truy vấn Cypher, Gremlin, SPARQL"]
    E --> F["Tìm kiếm ngữ nghĩa"]
    E --> G["Tích hợp dữ liệu doanh nghiệp"]
    E --> H["RAG với LLM"]
    L["Linked Data bên ngoài"] --> C
```

Dữ liệu có cấu trúc và không cấu trúc đi qua bước chuyển đổi để thành các bộ ba. Ontology quy định ý nghĩa của các bộ ba đó. Cả hai được đưa vào cơ sở dữ liệu đồ thị và khai thác bằng ngôn ngữ truy vấn. Linked Data bổ sung dữ liệu bên ngoài vào cùng đồ thị. Các ứng dụng ở cuối sơ đồ đều dựa trên lớp truy vấn này.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

### Kiến trúc, mô hình và quy trình

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data source** (nguồn dữ liệu) | Nơi dữ liệu xuất phát, có cấu trúc hoặc không cấu trúc | RDBMS, kho dữ liệu, tài liệu, file log, API ngoài |
| **Triple** (bộ ba) | Một sự kiện gồm chủ ngữ, vị ngữ, tân ngữ | (An, làm việc tại, Công ty X) |
| **Text mining** (khai phá văn bản) | Rút thông tin từ tài liệu, văn bản | Tìm tên người và công ty trong hợp đồng |
| **ETL** (trích xuất, biến đổi, nạp) | Lấy dữ liệu ra, chuẩn hóa rồi nạp vào đồ thị | Đổi bảng nhân viên thành nút và cạnh |
| **Virtualisation** (ảo hóa dữ liệu) | Tạo khung nhìn đồ thị trên dữ liệu vẫn nằm ở nguồn | Hỏi qua đồ thị, dữ liệu được lấy từ CSDL gốc |
| **Data graph** (đồ thị dữ liệu) | Tập các sự kiện nối với nhau qua quan hệ | Các nhân viên, phòng ban và liên kết giữa họ |
| **Ontology** (bản thể luận) | Lớp, quan hệ và luật định nghĩa ngữ nghĩa của một lĩnh vực | Lớp Nhân viên là lớp con của lớp Người |
| **Inference** (suy diễn) | Rút ra sự kiện mới từ sự kiện đã có và luật | An là Nhân viên nên An là Người |
| **Graph database** (cơ sở dữ liệu đồ thị) | Hệ lưu trữ và truy vấn dữ liệu dạng nút, cạnh hoặc bộ ba | Neo4j, Amazon Neptune, ArangoDB |
| **CRUD** (tạo, đọc, sửa, xóa) | Bốn thao tác dữ liệu cơ bản, thường cung cấp qua API | Thêm một nhân viên mới |
| **RDF** (Resource Description Framework) | Mô hình bộ ba theo chuẩn W3C, truy vấn bằng SPARQL | Dữ liệu công khai trên Semantic Web |
| **LPG** (Labeled Property Graph, đồ thị thuộc tính có nhãn) | Nút và cạnh có nhãn hoặc kiểu, mang được thuộc tính trực tiếp | Cạnh LÀM_VIỆC có thuộc tính năm bắt đầu |
| **Cypher, Gremlin, SPARQL** | Các ngôn ngữ truy vấn đồ thị | Cypher mô tả mẫu cần tìm bằng nút và mũi tên |
| **Multi-hop query** (truy vấn nhiều bước) | Truy vấn đi qua liên tiếp nhiều quan hệ | Bạn của bạn của An |
| **Schema-First** (schema trước) | Thống nhất ontology trước khi nạp dữ liệu | Nhiều phòng ban cần chung định nghĩa |
| **Schema-Late** (schema sau) | Nạp dữ liệu trước, định nghĩa schema sau | Thử nghiệm khái niệm (PoC) để xem hình dạng dữ liệu |
| **Schema On-Demand** (schema theo nhu cầu) | Hoàn thiện ontology song song với việc xây data graph | Mỗi đợt thêm tính năng lại thêm lớp mới |
| **Product Owner** (chủ sản phẩm) | Người thu thập yêu cầu và quản lý backlog | Xếp ưu tiên tính năng tìm đại biểu |
| **Sprint** (chu kỳ làm việc ngắn) | Vòng lặp gồm lập kế hoạch, thực hiện, demo và cải tiến | Nạp dữ liệu biểu quyết dự luật trong một sprint |

### Ứng dụng

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Linked Data** (dữ liệu liên kết) | Cách công bố và nối dữ liệu từ nhiều nguồn Web thành mạng chung | Nối dữ liệu nội bộ với DBpedia, GeoNames |
| **Semantic search** (tìm kiếm ngữ nghĩa) | Tìm kiếm dựa trên thực thể và quan hệ, không chỉ từ khóa | Phân biệt táo là trái cây với tên công ty |
| **Knowledge panel** (hộp thông tin) | Khung tổng hợp các sự kiện về một thực thể | Hộp tóm tắt cạnh kết quả tìm kiếm |
| **Facet** (bộ lọc theo mặt) | Bộ lọc dựng từ lớp và thuộc tính của ontology | Lọc tài liệu theo tác giả, chủ đề |
| **Semantic federation** (liên hợp ngữ nghĩa) | Quản lý thống nhất ý nghĩa của dữ liệu và metadata giữa nhiều bộ phận | Hai phòng ban cùng hiểu một nghĩa của từ "khách hàng" |
| **SKOS** (Simple Knowledge Organization System) | Chuẩn W3C mô tả nhãn, phân cấp và ánh xạ khái niệm | Thesaurus, taxonomy |
| **Entity resolution** (phân giải thực thể) | Xác định các hồ sơ cùng chỉ một đối tượng thực | Ghép hai hồ sơ khách hàng trùng email |
| **Enterprise Knowledge Graph** (đồ thị tri thức doanh nghiệp) | Đồ thị phục vụ toàn tổ chức, phá các kho dữ liệu cô lập | Nối bán hàng, kho và chăm sóc khách hàng |
| **Digital twin** (bản sao số) | Mô hình số phản ánh một đối tượng hoặc tổ chức thật | Bản đồ số về quy trình và tài sản công ty |
| **Hallucination** (ảo giác của mô hình) | LLM sinh ra thông tin sai nhưng nghe hợp lý | Bịa ra một điều khoản không tồn tại |
| **RAG** (Retrieval-Augmented Generation, sinh tăng cường truy xuất) | Truy xuất thông tin liên quan rồi đưa cho LLM làm ngữ cảnh trả lời | Lấy sự kiện từ đồ thị trước khi sinh câu trả lời |
| **GraphRAG** | RAG dùng đồ thị tri thức để truy xuất ngữ cảnh | Lấy các thực thể lân cận của một sản phẩm |
| **Provenance** (nguồn gốc dữ liệu) | Thông tin cho biết một sự kiện đến từ đâu | Câu trả lời dẫn về đúng hợp đồng gốc |
| **Vector database** (cơ sở dữ liệu vector) | Lưu biểu diễn số của nội dung để tìm theo độ tương đồng | Tìm đoạn văn gần nghĩa với câu hỏi |
| **SNOMED CT, FIBO** | Ontology chuẩn cho y tế và cho tài chính | FIBO chuẩn hóa khái niệm sản phẩm tài chính |

## 6. Ví dụ minh họa

### Giải mẫu Câu 4: chọn đồ thị hay bảng quan hệ

1. Tìm dạng của câu hỏi nghiệp vụ. Lần theo tiền qua nhiều tài khoản trung gian là truy vấn nhiều bước, độ dài chuỗi không biết trước.
2. Loại A và B. Tổng doanh thu theo tháng và ghi sổ giao dịch là dữ liệu đồng nhất, cần báo cáo và tính toàn vẹn giao dịch. RDBMS làm tốt việc này.
3. Loại C. Chuỗi số đo theo thời gian là dữ liệu timeseries, ít quan hệ để khai thác.
4. Còn D. Đây là chỗ cạnh trong đồ thị phát huy tác dụng, vì không phải viết thêm một lần JOIN cho mỗi bước.

### Giải mẫu Câu 6: đếm bộ ba

1. Một cạnh LPG có hai thuộc tính. RDF cơ bản không gắn thuộc tính lên một quan hệ, nên đề dùng một nút trung gian.
2. Với một quan hệ: một triple nối nút trung gian với nhân viên, một triple nối với công ty, hai triple ghi hai thuộc tính. Tổng là $2 + 2 = 4$.
3. Với ba quan hệ: $3 \times 4 = 12$ (tính tay).
4. Đáp án 3 là số cạnh trong LPG. Đáp án 6 chỉ đếm triple nối hoặc chỉ đếm triple thuộc tính. Đáp án 9 bỏ sót một trong bốn triple của mỗi quan hệ.

### Giải mẫu Câu 9: đọc truy vấn Cypher

1. Mẫu truy vấn đi đúng hai bước KNOWS theo chiều mũi tên, bắt đầu từ An.
2. Bước một đến Bình hoặc Chi.
3. Bước hai: từ Bình đến Dũng; từ Chi đến Dũng hoặc quay về An.
4. Điều kiện `c <> a` loại An. `DISTINCT` gộp hai lần gặp Dũng thành một. Kết quả chỉ còn Dũng.

## 7. Những lỗi thường gặp

- **Data graph và ontology.** "An làm việc tại Công ty X" là sự kiện, thuộc data graph. "Nhân viên làm việc tại Tổ chức" là định nghĩa, thuộc ontology.
- **ETL và ảo hóa.** ETL chép và biến đổi dữ liệu vào đồ thị. Ảo hóa giữ dữ liệu ở nguồn và chỉ tạo khung nhìn.
- **RDF và LPG.** RDF mạnh về chuẩn mở và trao đổi dữ liệu. LPG tiện khi cần gắn thuộc tính ngay trên cạnh. Chọn theo nhu cầu, không có mô hình nào luôn hơn.
- **Schema-Late và không có schema.** Schema-Late chỉ hoãn việc định nghĩa. Dự án vẫn cần schema khi muốn dùng lâu dài.
- **Linked Data và đồ thị doanh nghiệp.** Linked Data là cách công bố và nối dữ liệu. Đồ thị doanh nghiệp là phạm vi áp dụng trong tổ chức, có thể dùng kỹ thuật Linked Data.
- **Entity resolution và tìm kiếm ngữ nghĩa.** Một bên quyết định hai hồ sơ có là cùng một đối tượng. Bên kia tìm và xếp hạng kết quả cho người dùng.
- **RAG và hết ảo giác.** RAG làm giảm ảo giác nhưng không loại bỏ. Truy xuất có thể sai, dữ liệu có thể cũ, LLM có thể diễn đạt lệch.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học xếp LPG vào nhóm thương mại hoặc độc quyền. Thực ra LPG là một mô hình dữ liệu, không phải sản phẩm độc quyền. Có các công cụ mã nguồn mở cho nó như Apache TinkerPop (Gremlin), đặc tả openCypher, và ISO đã ban hành chuẩn ngôn ngữ GQL cho đồ thị thuộc tính.

## 8. Câu hỏi ôn tập

### Câu 1

Một nhóm muốn hỏi dữ liệu trong CSDL quan hệ theo dạng đồ thị, nhưng không sao chép dữ liệu ra khỏi CSDL đó. Cách nào phù hợp nhất?

A. Khai phá văn bản để rút bộ ba từ các tài liệu mô tả CSDL  
B. Chạy ETL mỗi đêm để nạp toàn bộ bảng vào graph database  
C. Ảo hóa dữ liệu thành khung nhìn đồ thị  
D. Nhập tay từng sự kiện vào đồ thị qua giao diện quản trị  

**Đáp án:** C. **Giải thích:** ảo hóa giữ dữ liệu ở nguồn và cung cấp khung nhìn đồ thị. A dành cho dữ liệu không cấu trúc. B và D đều tạo ra bản sao dữ liệu trong đồ thị.

### Câu 2

Phát biểu nào sau đây thuộc về ontology chứ không phải data graph?

A. Mọi bác sĩ đều là nhân viên y tế  
B. Bác sĩ Lan đang công tác tại Bệnh viện Hòa Bình  
C. Bệnh nhân Minh được bác sĩ Lan khám vào sáng thứ Hai  
D. Bệnh viện Hòa Bình có một khoa mang tên Khoa Tim mạch  

**Đáp án:** A. **Giải thích:** A là luật giữa hai lớp nên thuộc ontology. B, C, D là sự kiện về những cá thể cụ thể nên thuộc data graph.

### Câu 3

Trong một dự án đồ thị tri thức, những phân công nào sau đây hợp lý? (chọn nhiều)

A. Data Engineer xây pipeline ETL và ingestion  
B. Người dùng cuối thiết kế các lớp và luật suy diễn trước khi được dùng hệ thống  
C. Kiến trúc sư tri thức cùng chuyên gia lĩnh vực thiết kế ontology và kiểm tra ngữ nghĩa  
D. Product Owner viết toàn bộ mã nạp dữ liệu và trực tiếp quản trị máy chủ đồ thị  

**Đáp án:** A, C. **Giải thích:** A và C đúng với chuyên môn của từng vai trò. B sai vì người dùng cuối chỉ cần tương tác qua giao diện. D sai vì Product Owner lo thu thập yêu cầu và quản lý backlog.

### Câu 4

Giả sử một ngân hàng có bốn bài toán. Bài toán nào hưởng lợi rõ nhất từ cơ sở dữ liệu đồ thị?

A. Lập báo cáo tổng doanh thu theo tháng cho từng chi nhánh từ một bảng giao dịch  
B. Ghi nhận giao dịch rút tiền tại máy ATM với yêu cầu toàn vẹn chặt chẽ  
C. Lưu chuỗi số đo tải của máy chủ theo từng giây để vẽ biểu đồ xu hướng  
D. Lần theo dòng tiền qua nhiều tài khoản trung gian  

**Đáp án:** D. **Giải thích:** lần theo dòng tiền là truy vấn nhiều bước trên dữ liệu kết nối dày. A, B, C là báo cáo, giao dịch và timeseries, vốn là thế mạnh của RDBMS hoặc hệ chuyên cho chuỗi thời gian.

### Câu 5

Đúng hay sai: Trong mô hình LPG, một cạnh có thể mang trực tiếp các thuộc tính như ngày bắt đầu hoặc trọng số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** LPG cho phép cả nút và cạnh mang thuộc tính dạng khóa và giá trị.

### Câu 6

Một đồ thị LPG có 3 cạnh LÀM_VIỆC, mỗi cạnh có 2 thuộc tính. Khi chuyển sang RDF cơ bản, mỗi cạnh được thay bằng một nút trung gian với: 1 triple nối tới nhân viên, 1 triple nối tới công ty, và 1 triple cho mỗi thuộc tính. Không tính triple khai báo kiểu. Cần tổng cộng bao nhiêu triple?

A. 3 triple  
B. 12 triple  
C. 9 triple  
D. 6 triple  

**Đáp án:** B. **Giải thích:** mỗi cạnh cần $1 + 1 + 2 = 4$ triple, nên ba cạnh cần $3 \times 4 = 12$ triple (tính tay).

### Câu 7

Giả sử một nhóm làm PoC và chưa biết dữ liệu khách hàng của mình có những loại thực thể, quan hệ nào. Họ muốn khảo sát nhanh hình dạng dữ liệu. Nên chọn cách nào?

A. Schema-First, chốt đầy đủ ontology với mọi phòng ban rồi mới nạp dữ liệu  
B. Áp dụng nguyên một ontology ngành và loại bỏ mọi dữ liệu không khớp với nó  
C. Schema-Late, nạp dữ liệu trước rồi định nghĩa sau  
D. Chuyển hết sang bảng quan hệ và cố định các cột trước khi xem xét dữ liệu  

**Đáp án:** C. **Giải thích:** Schema-Late hợp với PoC cần khám phá nhanh. A tốn thời gian đồng thuận khi chưa hiểu dữ liệu. B và D áp khuôn quá sớm, dễ làm mất thông tin cần khảo sát.

### Câu 8

Trong quy trình Agile/Scrum, nhóm trình diễn tính năng tìm kiếm đại biểu vừa làm xong cho các bên liên quan và nhận phản hồi. Đây là hoạt động nào?

A. Sprint Planning, nơi chọn các tính năng đưa vào sprint backlog  
B. Sprint Review  
C. Sprint Retrospective, nơi nhóm bàn cách cải thiện quy trình làm việc  
D. Daily Scrum, nơi cập nhật tiến độ và nêu các vướng mắc  

**Đáp án:** B. **Giải thích:** Sprint Review là lúc demo phần tăng trưởng của sản phẩm. A diễn ra đầu sprint, C hướng vào quy trình của nhóm, D là trao đổi ngắn hằng ngày.

### Câu 9

Đồ thị có các nút kiểu Person và các quan hệ KNOWS: An đến Bình, An đến Chi, Bình đến Dũng, Chi đến Dũng, Chi đến An. Truy vấn sau trả về gì?

```cypher
MATCH (a:Person {name: 'An'})-[:KNOWS]->(:Person)-[:KNOWS]->(c:Person)
WHERE c <> a
RETURN DISTINCT c.name
```

A. Dũng  
B. Dũng và An  
C. Bình và Chi  
D. Bình, Chi và Dũng  

**Đáp án:** A. **Giải thích:** truy vấn lấy các nút cách An đúng hai bước theo chiều mũi tên. An bị loại bởi `c <> a`, Dũng chỉ xuất hiện một lần nhờ `DISTINCT`. Bình và Chi là kết quả của một bước.

### Câu 10

Những đặc điểm nào là của tìm kiếm ngữ nghĩa dựa trên đồ thị tri thức? (chọn nhiều)

A. Xếp hạng chỉ theo số lần từ khóa xuất hiện trong từng văn bản  
B. Dùng lớp và thuộc tính của ontology làm bộ lọc  
C. Trả cùng một thứ tự kết quả cho mọi người, không được phép xét vai trò người dùng  
D. Xếp hạng có xét đến thực thể và quan hệ giữa chúng  

**Đáp án:** B, D. **Giải thích:** tìm kiếm ngữ nghĩa khai thác ontology, thực thể và liên kết. A chỉ là tìm theo từ khóa. C sai vì kết quả có thể được điều chỉnh theo vai trò và sở thích.

### Câu 11

Giả sử Hệ thống A và Hệ thống B của một công ty lưu khách hàng với mã khác nhau, nên một người bị gửi email tiếp thị hai lần. Giải pháp nào giải quyết đúng gốc vấn đề?

A. Thêm bộ lọc theo mặt vào trang tìm kiếm khách hàng của cả hai hệ thống  
B. Gộp mọi hồ sơ có cùng họ tên thành một khách hàng duy nhất, bỏ qua các trường khác  
C. Cho LLM soạn hai nội dung email khác nhau cho hai hồ sơ của cùng người đó  
D. Phân giải thực thể bằng quy tắc như khớp email  

**Đáp án:** D. **Giải thích:** phân giải thực thể nhận ra hai hồ sơ cùng chỉ một người. A và C không nối hai hồ sơ. B dễ gộp nhầm những người trùng tên.

### Câu 12

Đúng hay sai: Khi một hệ thống RAG đã dùng đồ thị tri thức, câu trả lời của LLM chắc chắn không còn thông tin bịa đặt.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** đồ thị giúp giảm ảo giác và cho phép kiểm chứng nguồn gốc, nhưng không bảo đảm tuyệt đối. Dữ liệu có thể thiếu hoặc sai, và LLM vẫn có thể diễn đạt lệch ngữ cảnh.

### Câu 13

Cặp chuẩn và lĩnh vực nào được ghép đúng?

A. FIBO dùng cho thuật ngữ lâm sàng, SNOMED CT dùng cho sản phẩm tài chính  
B. SPARQL dùng để mô tả sản phẩm tài chính, SKOS dùng để truy vấn đồ thị  
C. SNOMED CT dùng cho y tế, FIBO dùng cho tài chính  
D. SKOS dùng để lưu vector, GeoNames dùng để định nghĩa luật kiểm toán  

**Đáp án:** C. **Giải thích:** SNOMED CT là hệ thuật ngữ y khoa, FIBO là ontology tài chính. A bị đảo. B sai vì SPARQL là ngôn ngữ truy vấn còn SKOS để tổ chức khái niệm. D sai vì SKOS không lưu vector và GeoNames là dữ liệu địa danh.

### Câu 14

Nêu ba bước để dùng Linked Data lấp các khoảng trống trong đồ thị nội bộ.

**Đáp án:** Nhập các nguồn Linked Data dưới dạng bộ ba. Gộp chúng với đồ thị nội bộ, ghép đúng các thực thể trùng nhau. Sau đó truy vấn thống nhất trên cả dữ liệu trong và ngoài.

### Câu 15

Vì sao một kiến trúc RAG có thể dùng cả graph database lẫn vector database?

**Đáp án:** Vector database tìm nhanh những đoạn nội dung gần nghĩa với câu hỏi. Graph database lấy các quan hệ tường minh, đi được nhiều bước và cho biết nguồn gốc sự kiện. Kết hợp hai cách giúp ngữ cảnh đưa vào LLM vừa đủ rộng vừa kiểm chứng được.

## 9. Tóm tắt kiến thức

- Dữ liệu vào đồ thị qua ETL, ảo hóa hoặc khai phá văn bản; data graph chứa sự kiện, ontology định nghĩa ý nghĩa.
- Đồ thị hợp với dữ liệu kết nối dày và truy vấn nhiều bước; RDBMS hợp với giao dịch, báo cáo và dữ liệu đồng nhất.
- RDF theo chuẩn W3C và dùng SPARQL; LPG cho gắn thuộc tính trực tiếp lên cạnh, thường dùng Cypher hoặc Gremlin.
- Schema-First, Schema-Late và Schema On-Demand phù hợp với những hoàn cảnh khác nhau về đồng thuận và độ chín của tổ chức.
- Phát triển theo sprint giúp data engineer, chuyên gia ontology và lập trình viên giao từng phần dùng được.
- Ứng dụng chính gồm Linked Data, tìm kiếm ngữ nghĩa, liên hợp ngữ nghĩa và đồ thị doanh nghiệp, trải trên nhiều lĩnh vực.
- RAG dùng đồ thị giúp giảm ảo giác và truy được nguồn gốc câu trả lời, nhưng vẫn cần kiểm tra.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là dựng một đồ thị tri thức nhỏ từ dữ liệu của bạn và truy vấn nó.

Ví dụ minh họa: chọn danh sách sách bạn đã đọc. Xác định vài lớp như Sách, Tác giả, Chủ đề và các quan hệ giữa chúng. Viết ra ba câu hỏi bạn muốn đồ thị trả lời. Sau đó nạp dữ liệu vào Neo4j và viết truy vấn Cypher cho từng câu. Nếu một câu không trả lời được, hãy xem lại schema còn thiếu lớp hoặc quan hệ nào.
