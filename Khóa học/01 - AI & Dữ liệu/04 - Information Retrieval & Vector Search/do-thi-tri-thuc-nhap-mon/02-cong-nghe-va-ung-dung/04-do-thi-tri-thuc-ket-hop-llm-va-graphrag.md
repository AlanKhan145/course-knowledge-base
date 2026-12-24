---
id: "kg--08"
title: "Đồ thị tri thức kết hợp LLM và GraphRAG"
description: "Giải thích cách kết hợp đồ thị tri thức với LLM để truy xuất, kiểm chứng và tạo câu trả lời có căn cứ."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "llm", "graphrag"]
objectives:
  - "Giải thích vai trò của đồ thị tri thức trong quy trình RAG và GraphRAG."
  - "So sánh truy xuất theo đồ thị, tìm kiếm vector và cách kết hợp hai phương pháp."
  - "Liệt kê các bước trích xuất bộ ba và giải quyết thực thể trùng lặp."
  - "Vận dụng quy trình kiểm tra truy vấn, bằng chứng và câu trả lời do LLM tạo."
prerequisites:
  - "Bài trước: Thực hành Neo4j với Cypher"
assessment: true
---

# Đồ thị tri thức kết hợp LLM và GraphRAG

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách đồ thị tri thức cung cấp dữ kiện và quan hệ cho mô hình ngôn ngữ lớn, từ trích xuất dữ liệu đến truy xuất và kiểm chứng câu trả lời. Kết hợp đúng giúp câu trả lời bám bằng chứng hơn, nhưng không tự động loại bỏ thông tin sai.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Mô hình ngôn ngữ lớn có thể diễn đạt trôi chảy, nhưng có thể tạo thông tin không được dữ liệu hỗ trợ. RAG giải quyết một phần vấn đề bằng cách tìm tài liệu liên quan trước khi yêu cầu mô hình trả lời. Khi câu hỏi cần nối nhiều thực thể và quan hệ, đồ thị tri thức có thể bổ sung cấu trúc cho bước truy xuất đó. Bài này nối tiếp [Thực hành Neo4j với Cypher](./03-thuc-hanh-neo4j-voi-cypher.md) và tập trung vào cách phối hợp LLM, đồ thị và tìm kiếm vector.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của đồ thị tri thức trong quy trình RAG và GraphRAG.
- [ ] So sánh truy xuất theo đồ thị, tìm kiếm vector và cách kết hợp hai phương pháp.
- [ ] Liệt kê các bước trích xuất bộ ba và giải quyết thực thể trùng lặp.
- [ ] Vận dụng quy trình kiểm tra truy vấn, bằng chứng và câu trả lời do LLM tạo.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Thực hành Neo4j với Cypher](./03-thuc-hanh-neo4j-voi-cypher.md), nhất là cách biểu diễn nút, quan hệ và thuộc tính. Hai ý cần nhớ: một bộ ba ghi lại thực thể chủ thể, quan hệ và thực thể hoặc giá trị đích; ontology đặt tên và ràng buộc ý nghĩa cho các loại thực thể, quan hệ.

## 4. Thử đoán trước

1. Nếu câu hỏi hỏi “những sản phẩm nào bị ảnh hưởng bởi nhà cung cấp này?”, tìm kiếm đoạn văn giống câu hỏi có đủ để trả lời không?
2. LLM trích xuất được một quan hệ từ câu văn thì điều đó đã chứng minh quan hệ ấy đúng chưa?
3. Khi nào nên dùng cả truy vấn đồ thị và tìm kiếm vector?

## 5. Kiến thức cốt lõi

### 5.1. LLM và RAG làm hai việc khác nhau

**Large Language Model (LLM)** (mô hình ngôn ngữ lớn) tạo và diễn giải văn bản dựa trên đầu vào cùng những mẫu đã học. **Retrieval-Augmented Generation (RAG)** (sinh tăng cường truy xuất) đưa thông tin tìm được từ kho dữ liệu vào ngữ cảnh trước khi LLM trả lời. RAG không biến mô hình thành cơ sở dữ liệu; chất lượng phụ thuộc vào dữ liệu truy xuất, cách diễn giải và cách kiểm tra đầu ra.

Đồ thị tri thức (KG) lưu các thực thể cùng quan hệ có kiểu rõ ràng. Chẳng hạn, “Linh thuộc nhóm Nghiên cứu” có thể được biểu diễn thành hai nút và quan hệ THUỘC_NHÓM. LLM giúp hiểu câu hỏi, trích xuất ứng viên quan hệ từ tài liệu và diễn đạt câu trả lời; KG cung cấp cấu trúc để tìm đường nối giữa các dữ kiện.

### 5.2. Trích xuất bộ ba cần kiểm soát

**Trích xuất bộ ba bằng LLM** là yêu cầu mô hình đề xuất các bộ ba từ văn bản, thường kèm loại thực thể và bằng chứng văn bản. Ví dụ câu “Công ty An Phú cung cấp linh kiện cho Nhà máy Bắc” có thể tạo ra (An Phú, CUNG_CẤP_CHO, Nhà máy Bắc). Cần ghi rõ đoạn nguồn, vị trí hoặc định danh tài liệu, và trạng thái kiểm duyệt.

Mô hình có thể đoán sai tên, đảo chiều quan hệ hoặc biến suy luận thành sự thật. Vì thế, đầu ra của bước trích xuất nên được xem là ứng viên. Kiểm tra lược đồ, xác nhận bằng chứng và quy tắc miền trước khi nạp vào KG.

### 5.3. Giải quyết thực thể trùng lặp

**Entity resolution** (giải quyết thực thể) xác định các cách gọi khác nhau có cùng chỉ một đối tượng hay không. “An Phú”, “Công ty An Phú” và tên pháp lý đầy đủ có thể là một tổ chức, nhưng cũng có thể là các đơn vị khác nhau. So khớp tên gần giống chỉ tạo ứng viên, không đủ để gộp.

Có thể đối chiếu định danh ổn định, địa chỉ, thuộc tính, nguồn và ngữ cảnh quan hệ. Hệ thống nên giữ bí danh, nguồn bằng chứng và lịch sử quyết định. Trường hợp chưa chắc chắn cần chuyển cho người rà soát, vì gộp nhầm lan sai qua mọi đường đi trong đồ thị.

### 5.4. Truy xuất theo đồ thị và vector

**Vector search** (tìm kiếm vector) biểu diễn đoạn văn hoặc đối tượng thành vector để tìm nội dung gần nghĩa với câu hỏi. Nó hữu ích khi người dùng diễn đạt khác từ ngữ tài liệu. Truy xuất theo đồ thị đi theo thực thể, loại quan hệ, thuộc tính và đường nối; nó hữu ích khi cần câu trả lời có cấu trúc hoặc cần nối nhiều bước.

Hai cách có thể bổ trợ. Tìm vector tìm đoạn khởi đầu, KG mở rộng sang các thực thể liên quan; hoặc KG lọc đúng thực thể rồi vector tìm đoạn nguồn giải thích. Kết quả đều cần giới hạn theo quyền truy cập và thời điểm phù hợp.

| Cách truy xuất | Mạnh ở điểm nào | Hạn chế thường gặp |
|---|---|---|
| Tìm kiếm vector | Tìm đoạn gần nghĩa dù cách dùng từ khác | Có thể bỏ sót điều kiện quan hệ hoặc trả đoạn tương tự nhưng không trả lời |
| Truy vấn đồ thị | Theo dấu quan hệ nhiều bước, lọc theo loại và thuộc tính | Phụ thuộc vào độ đầy đủ, đúng đắn của KG và cách chuyển câu hỏi thành truy vấn |
| Kết hợp | Dùng đoạn văn và cấu trúc quan hệ làm bằng chứng bổ sung | Tăng độ phức tạp điều phối, cần khử trùng và xếp hạng kết quả |

### 5.5. GraphRAG và tóm tắt cộng đồng

**GraphRAG** (RAG dựa trên đồ thị) là cách tổ chức truy xuất và tổng hợp thông tin có dùng cấu trúc đồ thị; thuật ngữ này bao quát nhiều thiết kế, không phải một thuật toán duy nhất. Một hướng xây dựng phát hiện **cộng đồng** (community), tức nhóm nút liên kết dày hơn với phần còn lại, rồi tạo tóm tắt cho từng nhóm. Khi câu hỏi rộng, hệ thống tìm tóm tắt liên quan để định hướng; khi cần chi tiết, nó quay lại các nút, cạnh và đoạn nguồn.

Tóm tắt cộng đồng giúp xử lý câu hỏi tổng quan trên kho lớn, nhưng là lớp tổng hợp có thể làm mất ngoại lệ hoặc sắc thái. Câu trả lời cụ thể vẫn cần kiểm tra lại dữ kiện gốc và provenance (xuất xứ dữ liệu).

### 5.6. Sinh truy vấn và kiểm tra đầu ra

LLM có thể chuyển câu hỏi tự nhiên thành truy vấn Cypher hoặc SPARQL. Quy trình nên cung cấp lược đồ hợp lệ, giới hạn loại truy vấn, tham số hóa giá trị và chạy bằng tài khoản chỉ đọc khi phù hợp. Trước khi thực thi, kiểm tra xem truy vấn có đúng chiều quan hệ, giới hạn số lượng kết quả và tránh truy cập trường không được phép hay không.

Sau truy xuất, LLM tổng hợp câu trả lời từ bằng chứng. Hệ thống cần kiểm tra từng mệnh đề quan trọng có được hỗ trợ không, giữ liên kết tới tài liệu hoặc bộ ba, và nói rõ khi không tìm thấy căn cứ. Việc có trích dẫn không tự chứng minh câu trả lời đúng; trích dẫn phải khớp nội dung được khẳng định.

Sơ đồ một quy trình tham khảo:

```mermaid
flowchart LR
A["Câu hỏi"] --> B["Phân tích ý định"]
B --> C["Truy vấn đồ thị"]
B --> D["Tìm vector"]
C --> E["Bằng chứng"]
D --> E
E --> F["LLM tổng hợp"]
F --> G["Kiểm tra và trả lời"]
```

## 6. Giải thích chi tiết

Trong RAG dựa trên văn bản, mỗi đoạn được tìm thường là đơn vị chính. Với KG, một câu trả lời có thể phụ thuộc vào một đường đi: người A làm ở tổ chức B, B ký hợp đồng với C, và C cung cấp mặt hàng D. Truy xuất quan hệ làm rõ vì sao D liên quan; đoạn văn bổ sung chi tiết và cách diễn đạt tự nhiên. Nếu KG thiếu một cạnh, đường đi bị đứt dù văn bản liên quan vẫn tồn tại. Vì vậy, đồ thị không thay thế chất lượng nạp dữ liệu.

Một pipeline thực tế có thể gồm: lấy tài liệu; chia đoạn và lưu định danh nguồn; LLM đề xuất thực thể, quan hệ; kiểm tra theo ontology; giải quyết thực thể trùng; nạp ứng viên đã duyệt; lập chỉ mục vector cho đoạn; truy vấn; tổng hợp và kiểm tra. Những bước này có thể lặp lại khi tài liệu cập nhật. Nên lưu thời điểm hiệu lực và nguồn, nhất là khi một quan hệ có thể thay đổi.

> [!TIP] Kiểm tra từng bước
> Hãy ghi lại câu hỏi, truy vấn đã tạo, các nút/cạnh hoặc đoạn được lấy, và mệnh đề cuối cùng được hỗ trợ bởi bằng chứng nào. Nhật ký này giúp tìm lỗi ở bước truy xuất hay bước sinh câu.

Rủi ro **hallucination** (ảo giác) không chỉ xuất hiện khi mô hình tự thêm kiến thức. Nó cũng có thể xảy ra khi truy vấn trả dữ liệu không phù hợp, tóm tắt cộng đồng làm mất ngoại lệ, hoặc mô hình suy diễn mạnh hơn bằng chứng. Cách giảm rủi ro gồm: giới hạn câu trả lời trong ngữ cảnh; yêu cầu phân biệt dữ kiện với suy luận; kiểm tra nguồn; đánh giá trên câu hỏi có đáp án chuẩn; và cho phép từ chối trả lời khi thiếu bằng chứng.

> [!WARNING] Truy vấn do mô hình tạo
> Không thực thi mù quáng truy vấn do LLM sinh. Kiểm tra cú pháp, quyền, phạm vi và chi phí dự kiến; ưu tiên truy vấn chỉ đọc, tham số hóa dữ liệu đầu vào và giới hạn kết quả.

Một đồ thị có thể ghi nhận provenance ở cấp bộ ba: tài liệu nào hỗ trợ, đoạn nào chứa phát biểu, ai hoặc quy trình nào trích xuất, và trạng thái xác nhận. Khi nguồn mâu thuẫn, đừng âm thầm chọn một sự thật duy nhất. Giữ cả nguồn và thời điểm, rồi áp dụng quy tắc ưu tiên phù hợp với lĩnh vực.

## 7. Ví dụ minh họa

Giả sử một nhóm mua hàng hỏi: “Nhà cung cấp nào có liên quan đến sản phẩm được nhắc trong cảnh báo thu hồi?” Hệ thống có tài liệu cảnh báo, danh mục sản phẩm và quan hệ cung cấp.

1. Tách ý định: cần xác định sản phẩm trong cảnh báo, rồi tìm nhà cung cấp qua quan hệ CUNG_CẤP. Lý do là câu hỏi đòi hỏi nối dữ kiện, không chỉ tìm đoạn giống câu hỏi.
2. Tìm vector trên tài liệu cảnh báo để tìm đoạn nhắc sản phẩm, đồng thời trích định danh sản phẩm nếu có. KG tra sản phẩm và đi theo cạnh CUNG_CẤP tới nhà cung cấp.
3. Kiểm tra thực thể: tên sản phẩm trong văn bản có khớp mã sản phẩm trong KG không; tên nhà cung cấp có bí danh hoặc định danh đáng tin cậy không. Nếu chưa đủ căn cứ thì không gộp hay kết luận.
4. Lấy provenance của quan hệ cung cấp và đoạn cảnh báo. LLM viết câu trả lời kèm nguồn và giới hạn, chẳng hạn nêu rằng KG ghi nhận nhà cung cấp X cho mã sản phẩm Y, còn cảnh báo nói mã Y bị thu hồi.
5. Rà soát xem câu trả lời có vô tình khẳng định nhà cung cấp gây ra lỗi hay không. Quan hệ cung cấp và việc sản phẩm bị thu hồi không chứng minh quan hệ nhân quả.

## 8. Thực hành

Tự thiết kế luồng trả lời câu hỏi: “Những dự án nào có thể bị ảnh hưởng bởi thư viện phần mềm có lỗ hổng này?” Giả định KG có nút Thư viện, Phiên bản và Dự án; quan hệ DỰ ÁN_SỬ_DỤNG và một kho đoạn tài liệu có chỉ mục vector.

- [ ] Viết các thực thể, quan hệ cần tìm và hướng đi giữa chúng.
- [ ] Mô tả lúc nào dùng vector search và lúc nào truy vấn đồ thị.
- [ ] Nêu cách xử lý tên thư viện trùng hoặc bí danh.
- [ ] Ghi hai bước kiểm tra trước khi đưa kết luận cho người dùng.
- [ ] Nêu loại provenance cần hiển thị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể tìm đoạn cảnh báo bằng vector để nhận diện tên thư viện, phiên bản bị ảnh hưởng và nguồn tài liệu. Sau đó truy vấn KG từ thư viện và phiên bản qua DỰ ÁN_SỬ_DỤNG để lấy dự án liên quan. Đối chiếu định danh hoặc nhà phát hành trước khi gộp bí danh; không suy từ tên gần giống. Kiểm tra phiên bản trong dự án có nằm trong phạm vi cảnh báo, xác nhận quan hệ sử dụng còn hiệu lực, rồi đính kèm nguồn cảnh báo và nguồn ghi nhận phiên bản dự án. Nếu KG không có phiên bản hoặc dữ liệu cũ, nêu rõ giới hạn thay vì khẳng định dự án an toàn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm LLM trích xuất với xác minh dữ kiện** — đầu ra trích xuất là ứng viên; cần đối chiếu bằng chứng và quy tắc.
- **Nhầm tìm vector với truy vấn đồ thị** — vector tìm nội dung gần nghĩa; đồ thị lần theo thực thể và quan hệ có kiểu.
- **Nhầm tóm tắt cộng đồng với dữ liệu gốc** — tóm tắt định hướng truy xuất, còn mệnh đề cụ thể cần quay về nguồn.
- **Nhầm có trích dẫn với đã kiểm chứng** — kiểm tra trích dẫn có thật sự hỗ trợ câu khẳng định hay không.

## 10. Giải thích bằng lời của bạn

1. RAG đưa tài liệu tìm được vào quy trình tạo câu trả lời như thế nào?
2. Vì sao bộ ba do LLM trích xuất cần được kiểm tra trước khi nạp?
3. Nêu một tình huống truy xuất đồ thị có lợi hơn chỉ tìm đoạn văn.
4. Khi câu trả lời thiếu bằng chứng, hệ thống nên làm gì và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

RAG bổ sung bước nào trước khi LLM tạo câu trả lời?

A. Tìm dữ liệu liên quan và đưa vào ngữ cảnh  
B. Xóa ontology để giảm số quan hệ  
C. Gộp mọi thực thể có tên gần giống  
D. Chuyển câu hỏi thành câu trả lời cố định  

**Đáp án:** A. **Giải thích:** RAG truy xuất thông tin liên quan để làm ngữ cảnh cho bước sinh; nó không tự xác minh mọi thông tin.

### Câu 2

Khi LLM đề xuất một bộ ba từ câu trong tài liệu, thao tác nào phù hợp tiếp theo?

A. Xem bộ ba là đúng vì mô hình hiểu ngôn ngữ  
B. Kiểm tra kiểu, bằng chứng và thực thể trước khi nạp  
C. Xóa nguồn văn bản vì bộ ba đã thay thế nó  
D. Đổi mọi quan hệ thành cùng một loại  

**Đáp án:** B. **Giải thích:** Bộ ba do mô hình tạo là ứng viên cần xác thực và giữ xuất xứ.

### Câu 3

Khi nào truy vấn theo đồ thị có ưu thế rõ so với chỉ tìm đoạn gần nghĩa bằng vector?

A. Khi cần tìm đoạn có cách viết gần câu hỏi  
B. Khi kho tài liệu chỉ chứa một đoạn duy nhất  
C. Khi cần lần theo quan hệ nhiều bước giữa các thực thể  
D. Khi muốn bỏ qua lược đồ và nguồn dữ liệu  

**Đáp án:** C. **Giải thích:** Đồ thị biểu diễn quan hệ có kiểu và hỗ trợ lần theo các bước kết nối; các lựa chọn khác không phải lợi thế đặc trưng.

### Câu 4

Trong luồng kết hợp vector và KG, cách phối hợp nào hợp lý? (chọn nhiều)

A. Vector tìm đoạn liên quan, KG mở rộng thực thể và quan hệ  
B. KG có thể lọc thực thể, vector tìm đoạn giải thích  
C. Chỉ cần lấy kết quả vector, mọi cạnh KG đều thừa  
D. Có thể gộp kết quả rồi bỏ nguồn để câu trả lời gọn hơn  

**Đáp án:** A, B. **Giải thích:** Hai cách truy xuất có thể bổ sung nhau theo cả hai hướng; vẫn cần nguồn và kiểm tra kết quả.

### Câu 5

Đúng hay sai: Nếu một LLM tạo truy vấn Cypher hợp lệ về cú pháp thì truy vấn đó chắc chắn đúng ý người hỏi và an toàn để chạy.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cú pháp hợp lệ không bảo đảm ngữ nghĩa, quyền truy cập hay phạm vi an toàn; truy vấn cần được kiểm tra.

### Câu 6

Vì sao cần lưu provenance cho dữ kiện dùng trong câu trả lời?

A. Để truy nguyên nguồn và kiểm tra mệnh đề có được hỗ trợ  
B. Để thay thế kiểm tra thực thể trùng  
C. Để buộc LLM luôn đưa ra câu trả lời  
D. Để khiến dữ liệu cũ tự cập nhật  

**Đáp án:** A. **Giải thích:** Provenance chỉ ra nguồn và căn cứ, giúp rà soát; nó không tự xử lý các vấn đề còn lại.

### Câu 7

Nêu hai cách giảm rủi ro ảo giác khi LLM tổng hợp câu trả lời từ đồ thị và tài liệu. **Đáp án:** Giới hạn câu trả lời trong bằng chứng đã truy xuất và đối chiếu từng mệnh đề quan trọng với nguồn. Nếu dữ liệu không đủ, hệ thống nên nói rõ giới hạn hoặc từ chối kết luận.

## 12. Tóm tắt kiến thức

- LLM có thể trích xuất và diễn đạt; KG cung cấp cấu trúc thực thể, quan hệ và bằng chứng.
- Bộ ba trích xuất và quyết định gộp thực thể cần được kiểm tra, có lưu nguồn.
- Vector search tìm nội dung gần nghĩa; truy vấn đồ thị lần theo quan hệ; hai cách có thể phối hợp.
- GraphRAG có thể dùng cộng đồng và tóm tắt để định hướng truy xuất, nhưng câu trả lời cụ thể cần kiểm tra dữ liệu gốc.
- Cần xác thực truy vấn do mô hình tạo và đối chiếu từng khẳng định với provenance để giảm ảo giác.

## 13. Tài liệu tham khảo

- Khóa học Đồ thị tri thức nhập môn.
- Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks.
- From Local to Global: A Graph RAG Approach to Query-Focused Summarization.
- Knowledge Graphs.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Công nghệ và ứng dụng](./05-on-tap-cong-nghe-va-ung-dung.md) để hệ thống hóa kiến thức về công nghệ đồ thị và cách ứng dụng chúng.
