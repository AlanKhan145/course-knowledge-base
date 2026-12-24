---
id: "kg--07"
title: "Thực hành Neo4j với Cypher"
description: "Bạn sẽ mô hình hóa dữ liệu phim bằng đồ thị thuộc tính và viết truy vấn Cypher để tạo, tìm và kiểm soát dữ liệu."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "neo4j", "cypher"]
objectives:
  - "Giải thích node, relationship, label và property trong mô hình thuộc tính."
  - "Vận dụng CREATE, MERGE, MATCH, WHERE và RETURN để thao tác dữ liệu phim."
  - "Viết truy vấn đường đi nhiều bước và giải thích kết quả."
  - "Thiết lập ràng buộc duy nhất để hạn chế dữ liệu trùng."
prerequisites:
  - "Ứng dụng: linked data, tìm kiếm ngữ nghĩa, doanh nghiệp và RAG"
assessment: true
---

# Thực hành Neo4j với Cypher
> [!SUMMARY] Tóm tắt nhanh
> Bài này đưa các khái niệm đồ thị vào thực hành với mô hình thuộc tính của Neo4j và ngôn ngữ Cypher. Bạn sẽ học cách tạo dữ liệu, truy vấn quan hệ nhiều bước và tránh tạo thực thể trùng lặp.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Đồ thị tri thức chỉ hữu ích khi ta biểu diễn được thực thể và quan hệ một cách rõ ràng, rồi truy vấn chúng để trả lời câu hỏi. Neo4j là một hệ quản trị cơ sở dữ liệu đồ thị; mô hình phổ biến của nó là đồ thị thuộc tính. Cypher cho phép mô tả mẫu đồ thị cần tạo hoặc tìm bằng cú pháp gần với sơ đồ node và cạnh. Bài này nối phần ứng dụng dữ liệu liên kết, tìm kiếm ngữ nghĩa và doanh nghiệp với thao tác cụ thể trên một đồ thị phim nhỏ.

## 2. Mục tiêu học tập
- [ ] Giải thích node, relationship, label và property trong mô hình thuộc tính.
- [ ] Vận dụng CREATE, MERGE, MATCH, WHERE và RETURN để thao tác dữ liệu phim.
- [ ] Viết truy vấn đường đi nhiều bước và giải thích kết quả.
- [ ] Thiết lập ràng buộc duy nhất để hạn chế dữ liệu trùng.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Ứng dụng: linked data, tìm kiếm ngữ nghĩa, doanh nghiệp và RAG](./02-ung-dung-linked-data-tim-kiem-ngu-nghia-doanh.md). Hai ý cần nhớ là dữ liệu đồ thị mô tả sự vật bằng thực thể và quan hệ, còn ontology giúp thống nhất lớp và ý nghĩa của quan hệ. Trong bài thực hành, ta dùng một lát cắt nhỏ của ontology phim: phim, diễn viên và quan hệ đóng vai.

## 4. Thử đoán trước
1. Nếu hai người cùng tên nhưng là hai diễn viên khác nhau, chỉ lưu `name` có đủ để phân biệt không?
2. Muốn tìm diễn viên của một phim qua quan hệ, ta nên truy vấn một bảng hay mô tả mẫu node và cạnh?
3. Nếu chạy cùng một lệnh tạo dữ liệu nhiều lần, làm sao tránh tạo bản sao?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình thuộc tính
**Property graph** (đồ thị thuộc tính) lưu đồ thị gồm node và relationship; cả hai có thể mang property là cặp khóa–giá trị. **Node** (nút) đại diện một thực thể như phim hoặc diễn viên. **Relationship** (quan hệ/cạnh) nối hai node và có hướng, kiểu quan hệ cùng property tùy mô hình. **Label** (nhãn) phân loại node, chẳng hạn `Movie` hoặc `Person`. **Property** (thuộc tính) lưu thông tin như tên, năm phát hành hoặc vai diễn.

Giả sử node diễn viên có label `Person`, property `name: "Linh An"`, `actorId: "p-17"`. Node phim có label `Movie`, property `title: "Mùa mưa"`, `released: 2022`. Cạnh `ACTED_IN` nối diễn viên với phim; cạnh có thể có property `role: "Mai"`. Label không thay thế node: nhiều node có thể cùng label. Property cũng không phải relationship: `released` mô tả phim, còn `ACTED_IN` biểu đạt liên kết giữa hai thực thể.

### 5.2. Đọc mẫu Cypher
**Cypher** là ngôn ngữ truy vấn đồ thị của Neo4j. Node được viết trong ngoặc đơn, relationship trong dấu gạch và ngoặc vuông, ví dụ `(a:Person)-[:ACTED_IN]->(m:Movie)`. Tên biến `a`, `m` chỉ có tác dụng trong truy vấn. Dấu `:` gắn label hoặc chỉ kiểu relationship; dấu `->` thể hiện hướng.

```mermaid
flowchart LR
A["Person: diễn viên"] -->|"ACTED_IN: vai diễn"| B["Movie: phim"]
B -->|"DIRECTED: đạo diễn"| C["Person: đạo diễn"]
```

Sơ đồ thể hiện kiểu liên kết có thể đi từ diễn viên tới phim, rồi từ phim tới đạo diễn. Trong một truy vấn, hướng phải khớp dữ liệu đã lưu; nếu cần tìm theo cả hai hướng có thể dùng mẫu không chỉ định hướng, nhưng nên giữ hướng nhất quán khi mô hình hóa.

### 5.3. Tạo và hợp nhất dữ liệu
`CREATE` tạo node hoặc relationship mới mỗi lần được thực thi. Nó phù hợp khi muốn tạo bản ghi mới có chủ đích. `MERGE` tìm mẫu đã chỉ định; nếu tìm thấy thì giữ lại, nếu không thì tạo mẫu đó. Vì vậy, `MERGE` thường thích hợp cho quá trình nạp lặp lại, nhưng chỉ an toàn khi mẫu có tiêu chí định danh đủ đáng tin.

```cypher
CREATE (m:Movie {title: "Mùa mưa", released: 2022})
```

```cypher
MERGE (p:Person {actorId: "p-17"})
SET p.name = "Linh An"
```

Ở ví dụ hai, `actorId` được chọn làm định danh ổn định. Nếu hợp nhất chỉ theo tên, hai người trùng tên có thể bị gộp sai; nếu dùng `CREATE` lặp lại, một người có thể thành nhiều node.

### 5.4. Tìm, lọc và trả kết quả
`MATCH` mô tả mẫu cần tìm. `WHERE` lọc các kết quả theo điều kiện. `RETURN` chọn dữ liệu trả về. Ba mệnh đề thường phối hợp như sau:

```cypher
MATCH (m:Movie)
WHERE m.released >= 2020
RETURN m.title AS title, m.released AS year
```

Truy vấn này tìm node phim, giữ phim phát hành từ năm 2020 trở đi rồi trả về tên và năm. `AS` đặt tên cột kết quả. Có thể dùng `MATCH` cho mẫu có cạnh, ví dụ `MATCH (p:Person)-[:ACTED_IN]->(m:Movie)` để tìm các cặp diễn viên–phim.

### 5.5. Đường đi nhiều bước và tính duy nhất
**Đường đi nhiều bước** (multi-hop path) là chuỗi node và relationship nối tiếp nhau. Ví dụ diễn viên đóng trong phim, phim do đạo diễn chỉ đạo: `(p:Person)-[:ACTED_IN]->(m:Movie)<-[:DIRECTED]-(d:Person)`. Truy vấn kiểu này trả lời câu hỏi cần lần theo nhiều liên kết thay vì chỉ kiểm tra một cặp.

**Ràng buộc duy nhất** (uniqueness constraint) yêu cầu property xác định của một label không bị lặp giữa các node cùng label. Chẳng hạn, `actorId` của `Person` phải duy nhất. Ràng buộc giúp cơ sở dữ liệu từ chối dữ liệu vi phạm và hỗ trợ quy tắc định danh; nó không tự bảo đảm rằng dữ liệu có ý nghĩa đúng.

```cypher
CREATE CONSTRAINT person_actor_id_unique IF NOT EXISTS
FOR (p:Person) REQUIRE p.actorId IS UNIQUE
```

Cú pháp có thể khác giữa các phiên bản Neo4j. Trước khi áp dụng trong hệ thống thật, hãy đối chiếu phiên bản đang dùng; ý nghĩa cần nhớ là giới hạn duy nhất trên property của node có label `Person`.

## 6. Giải thích chi tiết
Một truy vấn Cypher thường được đọc như mô tả mẫu: tìm node nào, nối ra sao, lọc điều kiện nào và trả về phần nào. Cách đọc này hữu ích khi dữ liệu có nhiều liên kết. Trong RDBMS, người dùng thường nối bảng qua khóa; trong property graph, mẫu quan hệ hiện rõ ngay trong câu truy vấn. Điều đó không có nghĩa đồ thị luôn nhanh hơn hoặc thay thế mọi cơ sở dữ liệu quan hệ. Lựa chọn phù hợp phụ thuộc hình dạng dữ liệu, loại truy vấn, yêu cầu giao dịch và vận hành.

Khi tạo dữ liệu, hãy định nghĩa khóa định danh trước. Tên hiển thị thường không đủ làm khóa vì có thể đổi, có thể trùng hoặc có khác biệt về dấu và cách viết. Một mã nội bộ bền vững thường là lựa chọn tốt hơn. Sau đó, thêm ràng buộc duy nhất để bảo vệ quy tắc đó. `MERGE` giúp nạp lặp không tạo bản sao theo mẫu định danh, còn ràng buộc bảo vệ ở cấp cơ sở dữ liệu nếu có tiến trình khác ghi dữ liệu.

> [!TIP] Chọn khóa ổn định
> Dùng mã định danh có ý nghĩa ổn định khi có thể. Dùng `name` để hiển thị và tìm kiếm, nhưng cân nhắc kỹ trước khi xem tên là định danh duy nhất.

Đường đi nhiều bước có thể mở rộng khả năng trả lời, nhưng cũng cần giới hạn phạm vi. Một truy vấn tìm mọi thứ cách nhau nhiều cạnh có thể trả về rất nhiều đường đi hoặc kết quả lặp. Hãy mô tả loại quan hệ rõ ràng, đặt độ dài đường đi có giới hạn khi cần và chỉ trả về dữ liệu người dùng cần. Việc truy vấn sâu hơn không tự động làm câu trả lời đáng tin hơn; chất lượng còn phụ thuộc dữ liệu và ý nghĩa đã gán cho cạnh.

> [!WARNING] MERGE không phải phép gộp tùy ý
> `MERGE` hợp nhất theo đúng mẫu được mô tả. Nếu mẫu thiếu định danh hoặc bao gồm property thay đổi theo thời gian, cùng một thực thể có thể không khớp và vẫn bị tạo thêm. Xác định khóa trước, sau đó mới chọn mẫu `MERGE`.

Neo4j dùng mô hình Labeled Property Graph (LPG), nơi thuộc tính có thể gắn trực tiếp vào node và relationship. Trong RDF, tri thức thường biểu diễn thành các triple chủ thể–vị từ–đối tượng theo chuẩn mở. Hai cách biểu diễn có thể cùng mô tả một lĩnh vực, nhưng cách lưu, công cụ và quy tắc truy vấn khác nhau. Bài này tập trung vào Cypher và LPG; không nên hiểu cú pháp Neo4j là cú pháp chung cho mọi đồ thị tri thức.

## 7. Ví dụ minh họa
Giả sử một câu lạc bộ phim muốn lưu phim `Mùa mưa`, diễn viên Linh An đóng vai Mai, và đạo diễn Minh Khoa. Ta chọn `actorId` làm khóa cho người, còn `title` cùng `released` nhận diện phim trong phạm vi ví dụ này.

**Bước 1: đặt ràng buộc cho người.** Lệnh này yêu cầu mỗi node `Person` có `actorId` không trùng. Làm việc này trước khi nạp dữ liệu giúp phát hiện xung đột sớm.

```cypher
CREATE CONSTRAINT person_actor_id_unique IF NOT EXISTS
FOR (p:Person) REQUIRE p.actorId IS UNIQUE
```

**Bước 2: tạo hoặc tìm các node.** `MERGE` giúp chạy lại lệnh mà không tạo thêm node khớp cùng khóa. Với phim, cặp tên và năm dùng làm mẫu trong ví dụ; hệ thống thực tế nên có mã phim ổn định.

```cypher
MERGE (a:Person {actorId: "p-17"})
SET a.name = "Linh An"
MERGE (d:Person {actorId: "p-29"})
SET d.name = "Minh Khoa"
MERGE (m:Movie {title: "Mùa mưa", released: 2022})
```

**Bước 3: nối các node.** Trước tiên tìm node bằng định danh rồi hợp nhất cạnh. `role` đặt trên relationship vì nó mô tả vai diễn của Linh An trong phim cụ thể này.

```cypher
MATCH (a:Person {actorId: "p-17"})
MATCH (m:Movie {title: "Mùa mưa", released: 2022})
MERGE (a)-[r:ACTED_IN]->(m)
SET r.role = "Mai"
```

```cypher
MATCH (d:Person {actorId: "p-29"})
MATCH (m:Movie {title: "Mùa mưa", released: 2022})
MERGE (d)-[:DIRECTED]->(m)
```

**Bước 4: truy vấn một bước và lọc.** Muốn xem diễn viên đóng trong phim phát hành từ năm 2020, mô tả node và cạnh, rồi lọc thuộc tính phim.

```cypher
MATCH (p:Person)-[r:ACTED_IN]->(m:Movie)
WHERE m.released >= 2020
RETURN p.name AS actor, m.title AS movie, r.role AS role
```

**Bước 5: truy vấn nhiều bước.** Muốn tìm diễn viên và đạo diễn cùng gắn với một phim, dùng hai cạnh gặp nhau ở node phim:

```cypher
MATCH (a:Person)-[:ACTED_IN]->(m:Movie)<-[:DIRECTED]-(d:Person)
RETURN a.name AS actor, m.title AS movie, d.name AS director
```

Lý do cách làm này có thể tái sử dụng là node phim làm điểm nối; ta thêm dữ liệu hay kiểu quan hệ mới mà không cần nhồi toàn bộ thông tin vào một trường văn bản. Tuy vậy, cần kiểm tra dữ liệu đầu vào và thống nhất ý nghĩa `ACTED_IN`/`DIRECTED` trong nhóm.

## 8. Thực hành
Tự tạo đồ thị gồm hai phim và ít nhất ba diễn viên. Một diễn viên đóng trong cả hai phim. Dùng mã `actorId` riêng cho mỗi người; tự chọn tên phim và năm phát hành. Tạo ít nhất một relationship có property `role`.

- [ ] Tạo uniqueness constraint cho `Person.actorId`.
- [ ] Dùng `MERGE` để thêm node `Person` và `Movie`.
- [ ] Tạo `ACTED_IN` và ít nhất một `DIRECTED` relationship.
- [ ] Dùng `MATCH`, `WHERE`, `RETURN` để liệt kê diễn viên trong phim từ một năm bạn chọn.
- [ ] Viết truy vấn nhiều bước để tìm diễn viên cùng phim và đạo diễn.
- [ ] Chạy lại lệnh nạp và xem xét liệu khóa định danh có ngăn tạo node lặp không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm là dùng dữ liệu giả định: phim `Bến vắng` năm 2021 và `Ngày xanh` năm 2023; người có mã `p-1`, `p-2`, `p-3`. Tạo ba node Person và hai node Movie bằng `MERGE`, sau đó nối `p-1` với cả hai phim bằng `ACTED_IN`, nối `p-2` với `Bến vắng` và `p-3` với `Ngày xanh`. Thêm `role` vào một hoặc nhiều cạnh diễn xuất.

Ví dụ truy vấn lọc:

```cypher
MATCH (p:Person)-[r:ACTED_IN]->(m:Movie)
WHERE m.released >= 2022
RETURN p.name, m.title, r.role
```

Ví dụ truy vấn nhiều bước:

```cypher
MATCH (a:Person)-[:ACTED_IN]->(m:Movie)<-[:DIRECTED]-(d:Person)
RETURN a.name, m.title, d.name
```

Kết quả thực tế tùy các node và relationship bạn đã tạo. Nếu không có đạo diễn nối với phim, truy vấn nhiều bước không trả về cặp tương ứng; điều này phản ánh mẫu không khớp chứ không nhất thiết là lỗi cú pháp.
</details>

## 9. Những lỗi thường gặp
- **Nhầm CREATE với MERGE** — `CREATE` luôn thêm mẫu mới; `MERGE` tìm mẫu và chỉ tạo nếu chưa có. Chọn theo ý định và khóa định danh.
- **Nhầm label với property** — `Person` phân loại node, còn `name` là giá trị thuộc tính. Một label có thể áp dụng cho nhiều node.
- **Nhầm property với relationship** — năm phát hành là thông tin của phim; `ACTED_IN` nối hai thực thể. Vai diễn có thể là property của relationship vì phụ thuộc cặp người–phim.
- **Nhầm ràng buộc duy nhất với xác thực ngữ nghĩa** — uniqueness ngăn trùng khóa trong phạm vi xác định, nhưng không chứng minh người đó là diễn viên thật hay thông tin đúng.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích node, relationship, label và property bằng một ví dụ phim do bạn chọn.
2. Khi nào bạn dùng `CREATE`, khi nào dùng `MERGE`? Nêu một rủi ro nếu chọn sai.
3. Hãy diễn đạt bằng lời một truy vấn có `MATCH`, `WHERE` và `RETURN`.
4. Một đường đi nhiều bước giúp trả lời loại câu hỏi nào, và vì sao dữ liệu phải có quan hệ phù hợp?

## 11. Câu hỏi ôn tập
### Câu 1
Trong mô hình thuộc tính, thành phần nào thường biểu diễn liên kết giữa một diễn viên và một bộ phim?

A. Label `Person` trên node diễn viên  
B. Relationship `ACTED_IN` nối hai node  
C. Property `released` của node phim  
D. Biến `p` trong câu lệnh Cypher  

**Đáp án:** B. **Giải thích:** Relationship nối hai node và biểu đạt quan hệ diễn xuất. Label phân loại node, `released` mô tả phim, còn `p` chỉ là tên biến trong truy vấn.

### Câu 2
Một lệnh Cypher cần tìm phim phát hành từ năm 2020 rồi trả về tên phim. Mệnh đề nào dùng để đặt điều kiện lọc?

A. `WHERE m.released >= 2020`  
B. `RETURN m.title`  
C. `CREATE (m:Movie)`  
D. `MERGE (m:Movie)`  

**Đáp án:** A. **Giải thích:** `WHERE` lọc các kết quả theo điều kiện. `RETURN` chọn dữ liệu đầu ra, còn `CREATE` và `MERGE` dùng để tạo hoặc hợp nhất mẫu.

### Câu 3
Điều gì mô tả đúng hành vi cơ bản của `CREATE`?

A. Chỉ trả về node đã tồn tại mà không sửa dữ liệu  
B. Tự động gộp mọi node cùng tên trong cơ sở dữ liệu  
C. Tạo mẫu node hoặc relationship mới mỗi lần lệnh được thực thi  
D. Tạo ràng buộc bắt buộc property phải duy nhất  

**Đáp án:** C. **Giải thích:** `CREATE` tạo mẫu mới. Nó không tự gộp node, không chỉ tìm dữ liệu và cũng không thay thế lệnh tạo constraint.

### Câu 4
Một nhóm muốn nạp lại cùng danh sách diễn viên nhiều lần mà không tạo node lặp theo mã diễn viên. Chọn nhiều cách phù hợp.

A. Dùng `MERGE` với `actorId` ổn định trong mẫu node  
B. Chỉ dùng `CREATE` rồi hy vọng hệ thống tự nhận ra người trùng  
C. Tạo uniqueness constraint trên `Person.actorId`  
D. Chỉ dùng property `name` làm khóa dù tên có thể trùng  

**Đáp án:** A, C. **Giải thích:** `MERGE` theo mã ổn định tìm hoặc tạo node, còn uniqueness constraint bảo vệ quy tắc khóa ở cấp cơ sở dữ liệu. `CREATE` không tự loại trùng; tên có thể không duy nhất.

### Câu 5
Đúng hay sai: `RETURN` là mệnh đề dùng để lọc các node theo giá trị property.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `WHERE` lọc kết quả theo điều kiện; `RETURN` chọn biểu thức hoặc property sẽ được trả về.

### Câu 6
Một uniqueness constraint trên `Person.actorId` đảm bảo điều gì?

A. Mọi người trong đồ thị đều là diễn viên chuyên nghiệp  
B. Không có hai node `Person` dùng cùng giá trị `actorId`  
C. Tên của mọi node `Person` đều khác nhau  
D. Mỗi phim chỉ có thể có đúng một relationship `ACTED_IN`  

**Đáp án:** B. **Giải thích:** Ràng buộc chỉ bảo vệ tính duy nhất của property được chỉ định trong phạm vi label, không xác minh sự thật về nghề nghiệp, tên hoặc số lượng diễn viên.

### Câu 7
Một truy vấn tìm diễn viên, theo `ACTED_IN` đến phim, rồi theo `DIRECTED` ngược từ phim đến đạo diễn là ví dụ gì?

**Đáp án:** Đây là truy vấn đường đi nhiều bước vì nó lần theo hai relationship nối tiếp qua node phim để tìm các thực thể có liên quan.

## 12. Tóm tắt kiến thức
- Mô hình thuộc tính gồm node, relationship, label và property; mỗi thành phần có vai trò riêng.
- Cypher mô tả mẫu đồ thị rõ ràng; `MATCH`, `WHERE` và `RETURN` lần lượt tìm, lọc và chọn kết quả.
- `CREATE` tạo mẫu mới; `MERGE` tìm mẫu theo các tiêu chí đã nêu rồi tạo nếu chưa có.
- Đường đi nhiều bước truy vấn các liên kết nối tiếp, nhưng cần kiểm soát độ dài và loại quan hệ.
- Uniqueness constraint bảo vệ khóa định danh khỏi trùng lặp, không thay cho kiểm tra chất lượng ngữ nghĩa.

## 13. Tài liệu tham khảo
- Khóa Đồ thị tri thức (Knowledge Graph) nhập môn
- Neo4j Cypher Manual
- Property Graph Model
- RDF 1.1 Concepts and Abstract Syntax

## 14. Bài học tiếp theo
Tiếp tục với [Đồ thị tri thức kết hợp LLM và GraphRAG](./04-do-thi-tri-thuc-ket-hop-llm-va-graphrag.md) để xem đồ thị có thể cung cấp ngữ cảnh có cấu trúc cho hệ thống ngôn ngữ lớn như thế nào.
