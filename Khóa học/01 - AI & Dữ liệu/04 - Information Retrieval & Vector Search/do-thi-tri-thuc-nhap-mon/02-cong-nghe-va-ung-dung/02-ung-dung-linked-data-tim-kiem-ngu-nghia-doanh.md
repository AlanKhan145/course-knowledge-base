---
id: "kg--06"
title: "Ứng dụng: linked data, tìm kiếm ngữ nghĩa, doanh nghiệp và RAG"
description: "Giải thích cách đồ thị tri thức kết nối dữ liệu, cải thiện tìm kiếm và hỗ trợ ứng dụng doanh nghiệp cùng RAG."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "linked-data", "semantic-search"]
objectives:
  - "Giải thích cách linked data, tìm kiếm ngữ nghĩa và hội nhập ngữ nghĩa hoạt động."
  - "So sánh vai trò của đồ thị tri thức doanh nghiệp trong tích hợp dữ liệu."
  - "Mô tả luồng RAG có đồ thị tri thức và giới hạn của nó."
  - "Liệt kê ứng dụng đồ thị tri thức trong các lĩnh vực."
prerequisites:
  - "Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema"
assessment: true
---

# Ứng dụng: linked data, tìm kiếm ngữ nghĩa, doanh nghiệp và RAG
> [!SUMMARY] Tóm tắt nhanh
> Bài học cho thấy đồ thị tri thức biến dữ liệu rời rạc thành các quan hệ có thể truy vấn và dùng trong nhiều nghiệp vụ. Bạn sẽ nhận biết cách áp dụng chúng trong tìm kiếm, tích hợp doanh nghiệp và hệ thống AI tạo sinh có truy xuất.

## 1. Tổng quan
Một tổ chức thường lưu thông tin ở nhiều hệ thống với tên gọi và cấu trúc khác nhau. Đồ thị tri thức giúp nối các thực thể và quan hệ để truy vấn vượt qua ranh giới từng nguồn. Bài này mở rộng kiến thức về kiến trúc và schema từ [Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema](./01-cong-nghe-do-thi-tri-thuc-kien-truc-so-sanh-va.md) sang các ứng dụng thực tế. Cuối bài, bạn sẽ thấy vì sao cùng một cách biểu diễn có thể hỗ trợ tìm kiếm, tích hợp dữ liệu và RAG.

## 2. Mục tiêu học tập
- [ ] Giải thích cách linked data, tìm kiếm ngữ nghĩa và hội nhập ngữ nghĩa hoạt động.
- [ ] So sánh vai trò của đồ thị tri thức doanh nghiệp trong tích hợp dữ liệu.
- [ ] Mô tả luồng RAG có đồ thị tri thức và giới hạn của nó.
- [ ] Liệt kê ứng dụng đồ thị tri thức trong các lĩnh vực.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema](./01-cong-nghe-do-thi-tri-thuc-kien-truc-so-sanh-va.md). Hai ý cần nhớ: đồ thị biểu diễn thực thể bằng nút và quan hệ bằng cạnh; schema hoặc ontology quy định các loại thực thể, quan hệ và thuộc tính hợp lệ. Dữ liệu từ hai nguồn chỉ kết nối có ý nghĩa khi ta hiểu chúng nói về cùng thực thể hoặc khái niệm.

## 4. Thử đoán trước
1. Vì sao tìm kiếm theo từ khóa có thể bỏ lỡ kết quả hữu ích dù nội dung liên quan?
2. Nếu hai bộ phận gọi cùng một loại khách hàng bằng tên khác nhau, cần làm gì trước khi gộp dữ liệu?
3. RAG có thể giảm câu trả lời bịa đặt bằng cách nào, và điều đó có bảo đảm câu trả lời luôn đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Linked data kết nối các nguồn
**Linked data** (dữ liệu liên kết) là cách công bố và kết nối thông tin từ nhiều nguồn Web bằng định danh và quan hệ có thể máy đọc. Khi đưa các nguồn vào đồ thị dưới dạng bộ ba chủ thể–quan hệ–đối tượng (triple), ta có thể nối dữ liệu bên ngoài với đồ thị nội bộ. Các nguồn như DBpedia hay GeoNames có thể bổ sung mô tả thực thể hoặc địa điểm.

Luồng cơ bản gồm nhập dữ liệu linked data dưới dạng triple, đối chiếu và gộp với đồ thị nội bộ để lấp khoảng trống, rồi truy vấn thống nhất dữ liệu nội bộ lẫn bên ngoài. Đây không chỉ là kỹ thuật cho Web công khai: doanh nghiệp cũng có thể dùng cách tiếp cận này để tích hợp dữ liệu giữa các hệ thống trong tổ chức.

### 5.2. Tìm kiếm ngữ nghĩa
**Semantic search** (tìm kiếm ngữ nghĩa) xếp hạng và lọc kết quả dựa trên thực thể, quan hệ và ý nghĩa, thay vì chỉ dò từ khóa. Hệ thống có thể gắn nội dung với metadata theo ontology, lập chỉ mục thực thể cùng liên kết, rồi dùng ngữ cảnh người dùng như vai trò hoặc sở thích để điều chỉnh kết quả.

Một **Knowledge Panel** (hộp thông tin tri thức) có thể tổng hợp các sự kiện về một thực thể từ nhiều nguồn, chẳng hạn thông tin kiểu bách khoa. Bộ lọc theo lớp và thuộc tính của ontology cũng giúp người dùng thu hẹp kết quả theo ý nghĩa: ví dụ chỉ xem sách thuộc một chủ đề, có tác giả cụ thể.

### 5.3. Hội nhập ngữ nghĩa
**Semantic federation** (hội nhập ngữ nghĩa) là quản lý thống nhất ý nghĩa của dữ liệu và metadata đến từ nhiều bộ phận. Nó thường dựa vào danh mục dữ liệu, bảng thuật ngữ (glossary), từ điển dữ liệu, ánh xạ ontology, thesaurus (từ điển quan hệ từ) và taxonomy (hệ phân loại).

**SKOS** (Simple Knowledge Organization System) hỗ trợ biểu diễn nhãn, quan hệ phân cấp và ánh xạ giữa các hệ thống khái niệm. Một ứng dụng quan trọng là **entity resolution** (đối sánh thực thể): xác định hồ sơ ở hai hệ thống có thể nói về cùng một đối tượng hay không. Quy tắc có thể dùng email trùng khớp, nhưng phải xét chất lượng dữ liệu và quyền riêng tư trước khi gộp.

### 5.4. Đồ thị tri thức doanh nghiệp
**Enterprise knowledge graph** (đồ thị tri thức doanh nghiệp) có phạm vi toàn tổ chức, thay vì chỉ giải quyết một điểm nghiệp vụ riêng lẻ. Nó nối dữ liệu từ nhiều phòng ban, giảm các kho dữ liệu biệt lập (silo), đồng thời cho phép xem tổng quan hoặc phóng to vào một nhánh theo ontology và data graph.

Đồ thị doanh nghiệp có thể làm nền cho **digital twin** (bản sao số) của doanh nghiệp: biểu diễn các bộ phận, tài sản, quy trình và quan hệ để hỗ trợ hiểu trạng thái hoặc tác động thay đổi. Khi dữ liệu tự mô tả bằng loại, thuộc tính và quan hệ rõ ràng, tổ chức có cơ sở tốt hơn để hoạch định, đổi mới và thích nghi.

### 5.5. RAG và đồ thị tri thức
**Retrieval-Augmented Generation (RAG)** (sinh tạo tăng cường truy xuất) kết hợp truy xuất thông tin với mô hình ngôn ngữ lớn (**LLM**). LLM có thể tạo nội dung nghe hợp lý nhưng sai, hiện tượng thường gọi là **hallucination** (ảo giác mô hình). Trong một luồng RAG có đồ thị, hệ thống nhận câu hỏi, ưu tiên truy vấn đồ thị tri thức và ontology để tìm câu trả lời có sẵn. Nếu dữ liệu chưa đủ, nó lấy ngữ cảnh từ đồ thị và đưa cùng câu hỏi vào LLM để tạo câu trả lời.

Kết quả truy xuất có thể kèm **provenance** (thông tin xuất xứ), giúp người dùng kiểm tra câu trả lời dựa trên dữ liệu nào. Một kiến trúc RAG có thể kết hợp graph database với vector database: đồ thị tìm quan hệ có cấu trúc, còn cơ sở dữ liệu vector hỗ trợ tìm nội dung gần nghĩa. RAG giảm rủi ro bịa đặt và tăng khả năng kiểm chứng, nhưng không bảo đảm loại bỏ hoàn toàn lỗi.

### 5.6. Ứng dụng theo lĩnh vực
| Lĩnh vực | Ví dụ ứng dụng |
|---|---|
| Xuất bản và giáo dục | Gắn thẻ nội dung, quản lý thư mục tài liệu tham khảo, tìm kiếm ngữ nghĩa |
| Y tế và dược | Tích hợp dữ liệu y khoa, liên thông ngữ nghĩa, dùng ontology chuẩn như SNOMED CT |
| Kỹ thuật và sản xuất | Quản lý vòng đời sản phẩm, kiểm chứng tri thức, tìm kiếm thông minh |
| Truyền thông và giải trí | Cá nhân hóa nội dung, tự động gắn metadata |
| Tài chính | Customer 360, KYC, thẩm định khách hàng, phát hiện gian lận; FIBO chuẩn hóa khái niệm sản phẩm tài chính |
| Nhiều lĩnh vực | Hệ gợi ý, kết hợp ML/AI, phân tích mạng như centrality, clustering và risk profiling |

**Customer 360** là góc nhìn hợp nhất về khách hàng. **KYC** (Know Your Customer) là quy trình nhận biết khách hàng. **FIBO** (Financial Industry Business Ontology) là ontology nghiệp vụ ngành tài chính.

## 6. Giải thích chi tiết
Các ứng dụng trên chia sẻ một bước nền tảng: làm rõ danh tính và ý nghĩa. Việc nhập hai tập dữ liệu vào cùng kho không tự động biến chúng thành dữ liệu tích hợp. Nếu “địa điểm”, “chi nhánh” hay “khách hàng” được định nghĩa khác nhau, cần ánh xạ khái niệm và đặt quy tắc đối sánh. Hội nhập ngữ nghĩa giải quyết lớp nghĩa đó; linked data mô tả cách kết nối dữ liệu; đồ thị doanh nghiệp mở rộng cách kết nối ra phạm vi tổ chức.

Tìm kiếm ngữ nghĩa cũng không đơn thuần là thêm một ontology vào công cụ tìm kiếm. Nội dung cần được gắn nhãn đủ tốt, thực thể cần được phân giải, và chỉ mục phải phản ánh quan hệ phù hợp. Cá nhân hóa có thể giúp kết quả liên quan hơn với vai trò người dùng, nhưng phải tránh để sở thích che khuất thông tin quan trọng hoặc tạo ra kết quả thiên lệch.

> [!TIP] Mẹo
> Khi đánh giá một ứng dụng, hãy hỏi ba câu: thực thể nào được nối, quan hệ nào hỗ trợ tác vụ, và người dùng có thể kiểm tra dữ liệu căn cứ hay không?

Trong RAG, truy xuất không thay thế kiểm soát chất lượng dữ liệu. Nếu đồ thị chứa thông tin lỗi thời, ánh xạ sai hoặc thiếu quan hệ, LLM có thể diễn giải ngữ cảnh sai. Cần lưu xuất xứ, thời điểm cập nhật và nguồn dữ liệu; đồng thời giới hạn câu trả lời khi không tìm được căn cứ đủ tốt.

> [!WARNING] Cảnh báo
> Trùng email là một tín hiệu đối sánh, không phải bằng chứng tuyệt đối rằng hai hồ sơ cùng một người. Email có thể dùng chung, thay đổi hoặc bị nhập sai; hãy kết hợp quy tắc và quy trình xử lý ngoại lệ.

Graph database và vector database có thế mạnh khác nhau. Truy vấn đồ thị phù hợp với quan hệ rõ ràng như “nhà cung cấp của sản phẩm do nhà máy nào sản xuất”; truy xuất vector phù hợp khi cần tìm đoạn văn tương tự về nghĩa. Ghép cả hai có thể hữu ích, nhưng làm tăng yêu cầu về đồng bộ, quyền truy cập và giải thích kết quả.

## 7. Ví dụ minh họa
Giả sử một nhà bán lẻ có hồ sơ khách hàng ở hệ thống chăm sóc khách hàng và hệ thống đơn hàng. Hệ thống đầu gọi thuộc tính là “email liên hệ”, hệ thống sau gọi là “email người mua”. Nhóm dữ liệu muốn tạo hồ sơ hợp nhất và phục vụ tìm kiếm nghiệp vụ.

1. **Lập danh mục và thống nhất nghĩa.** Nhóm ghi nhận hai trường đều có thể là email của người mua, nhưng cũng có trường hợp email người nhận quà. Lý do: cùng kiểu dữ liệu không đồng nghĩa cùng ý nghĩa.
2. **Định nghĩa thực thể và quan hệ.** Ontology mô tả Khách hàng, Đơn hàng và quan hệ “đặt”. Trường hợp email người nhận được tách khỏi email tài khoản.
3. **Đối sánh hồ sơ.** Hệ thống chuẩn hóa chữ hoa/thường và khoảng trắng, sau đó dùng email tài khoản như một quy tắc ứng viên. Hồ sơ không đủ chắc chắn được đưa vào hàng chờ kiểm tra thay vì gộp tự động.
4. **Tạo truy vấn và kết quả có căn cứ.** Nhân viên hỏi “khách hàng này có đơn hàng nào đang chờ không?”. Truy vấn đồ thị đi từ khách hàng đến đơn hàng và trạng thái. Giao diện hiển thị hồ sơ cùng nguồn của trạng thái để người dùng xác minh.
5. **Mở rộng cho tìm kiếm và RAG.** Nếu câu hỏi cần giải thích chính sách đổi hàng, hệ thống truy xuất nội dung chính sách liên quan, đưa ngữ cảnh cùng quan hệ đơn hàng vào LLM. Câu trả lời nên nêu căn cứ và không tự suy đoán khi thiếu dữ liệu.

## 8. Thực hành
Một thư viện có danh mục sách, hồ sơ mượn và kho bài viết giới thiệu sách. Hãy phác thảo cách dùng đồ thị tri thức để tìm sách theo chủ đề, gộp dữ liệu giữa các nguồn và trả lời câu hỏi bằng RAG.

- [ ] Nêu ba loại thực thể và hai quan hệ cần có.
- [ ] Chọn metadata ontology cần gắn cho sách và bài viết.
- [ ] Đưa ra một quy tắc đối sánh sách giữa hai nguồn và một trường hợp cần chuyển sang kiểm tra thủ công.
- [ ] Mô tả thông tin truy xuất nào sẽ được đưa vào LLM và cách người đọc kiểm tra xuất xứ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án gồm thực thể Sách, Tác giả, Chủ đề và Bài viết; quan hệ “có tác giả”, “thuộc chủ đề” và “giới thiệu sách”. Metadata có thể gồm mã định danh, nhãn chủ đề và ngày xuất bản. Dùng ISBN đã chuẩn hóa làm tín hiệu đối sánh; nếu thiếu ISBN hoặc các thuộc tính mâu thuẫn thì chuyển kiểm tra thủ công. RAG truy vấn sách và bài viết theo chủ đề, đưa các đoạn nội dung cùng định danh sách vào LLM, rồi hiển thị nguồn và quan hệ làm căn cứ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm linked data với việc sao chép dữ liệu** — linked data chú trọng định danh và liên kết giữa nguồn; sao chép đơn thuần có thể tạo thêm bản trùng mà không làm rõ quan hệ.
- **Nhầm tìm kiếm ngữ nghĩa với tìm kiếm từ khóa có bộ lọc** — bộ lọc theo ontology dùng lớp và thuộc tính có nghĩa; khớp từ khóa chỉ tìm chuỗi hoặc biến thể chuỗi.
- **Nhầm hội nhập ngữ nghĩa với gom dữ liệu vào một kho** — cần thống nhất khái niệm, ánh xạ và quy tắc, không chỉ tập trung dữ liệu.
- **Nhầm RAG với bảo đảm sự thật** — truy xuất cung cấp căn cứ và giảm rủi ro, nhưng dữ liệu sai hoặc truy xuất kém vẫn dẫn tới câu trả lời sai.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích vì sao dữ liệu liên kết có thể bổ sung cho đồ thị nội bộ.
2. Hãy mô tả khác biệt giữa tìm theo từ khóa và tìm dựa trên thực thể, quan hệ.
3. Hãy nêu một rủi ro khi đối sánh hai hồ sơ chỉ bằng email.
4. Hãy viết luồng RAG có đồ thị và chỉ ra provenance giúp kiểm tra điều gì.

## 11. Câu hỏi ôn tập
### Câu 1
Một nhóm muốn bổ sung thông tin địa điểm công khai vào đồ thị nội bộ. Cách làm nào phù hợp với linked data?

A. Nhập dữ liệu thành triple, nối với thực thể nội bộ đã đối sánh rồi truy vấn kết hợp  
B. Chép toàn bộ trang Web vào một bảng văn bản và bỏ các định danh nguồn  
C. Chỉ lưu tên địa điểm, không tạo liên kết tới thực thể hoặc thuộc tính liên quan  
D. Thay mọi dữ liệu nội bộ bằng bản mô tả từ nguồn bên ngoài  

**Đáp án:** A. **Giải thích:** Linked data kết nối các nguồn qua định danh và quan hệ; các cách còn lại không tạo truy vấn kết hợp đáng tin cậy.

### Câu 2
Một công cụ tìm kiếm cần cho phép lọc sách theo chủ đề và tác giả, kể cả khi người dùng dùng cách diễn đạt khác với nhãn trong tài liệu. Thành phần nào hỗ trợ trực tiếp nhất?

A. Sắp xếp theo thời điểm nhập dữ liệu và bỏ qua thuộc tính của sách  
B. Gắn metadata theo ontology, lập chỉ mục thực thể và quan hệ  
C. Tìm chính xác chuỗi ký tự mà người dùng đã nhập  
D. Chỉ cá nhân hóa kết quả bằng lịch sử nhấp chuột  

**Đáp án:** B. **Giải thích:** Metadata ontology và chỉ mục thực thể, quan hệ hỗ trợ lọc theo ý nghĩa; các lựa chọn khác không biểu diễn đầy đủ khái niệm.

### Câu 3
Đúng hay sai: Đồ thị tri thức doanh nghiệp chỉ nên giải quyết một tác vụ riêng lẻ và không cần nối dữ liệu giữa các phòng ban.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Đồ thị tri thức doanh nghiệp có phạm vi toàn tổ chức và nhằm kết nối dữ liệu giữa các phòng ban.

### Câu 4
RAG có thể kết hợp những thành phần nào để xử lý quan hệ có cấu trúc và tìm đoạn văn gần nghĩa? (chọn nhiều)

A. Graph database để truy vấn quan hệ trong đồ thị  
B. Chỉ một bảng từ khóa và không có bước truy xuất  
C. Vector database để truy xuất nội dung tương tự về nghĩa  
D. Một LLM không có ngữ cảnh bên ngoài  

**Đáp án:** A, C. **Giải thích:** Graph database xử lý quan hệ rõ ràng; vector database hỗ trợ tìm nội dung gần nghĩa. Hai lựa chọn còn lại thiếu truy xuất phù hợp.

### Câu 5
SKOS hỗ trợ công việc nào?

A. Chạy mô hình ngôn ngữ lớn để viết câu trả lời cuối  
B. Lưu trữ mọi loại dữ liệu giao dịch mà không cần mô hình  
C. Định nghĩa nhãn, quan hệ phân cấp và ánh xạ giữa các hệ khái niệm  
D. Thay thế mọi quy tắc đối sánh thực thể trong tổ chức  

**Đáp án:** C. **Giải thích:** SKOS hỗ trợ tổ chức khái niệm bằng nhãn, phân cấp và mapping; nó không thay thế cơ sở dữ liệu giao dịch, LLM hay toàn bộ quy trình đối sánh.

### Câu 6
Trong lĩnh vực y tế và dược, ví dụ ontology chuẩn được nhắc đến là gì?

A. GeoNames  
B. SNOMED CT  
C. FIBO  
D. SKOS  

**Đáp án:** B. **Giải thích:** SNOMED CT là ontology/y thuật ngữ chuẩn được dùng trong ngữ cảnh y tế; FIBO thuộc tài chính, còn SKOS là hệ tổ chức tri thức.

### Câu 7
Nêu hai lợi ích và một giới hạn của việc dùng đồ thị tri thức trong RAG.

**Đáp án:** Đồ thị tri thức có thể cung cấp ngữ cảnh có cấu trúc, giúp giảm nguy cơ LLM bịa thông tin và lưu xuất xứ để người dùng kiểm chứng. Tuy nhiên, nếu dữ liệu hoặc liên kết trong đồ thị sai hay thiếu, câu trả lời vẫn có thể sai.

## 12. Tóm tắt kiến thức
- Linked data đưa thông tin nhiều nguồn vào các liên kết có định danh, cho phép truy vấn cùng dữ liệu nội bộ.
- Tìm kiếm ngữ nghĩa dùng thực thể, quan hệ, ontology và metadata để xếp hạng, lọc kết quả.
- Hội nhập ngữ nghĩa thống nhất ý nghĩa giữa bộ phận; SKOS hỗ trợ nhãn, phân cấp và ánh xạ khái niệm.
- Đồ thị tri thức doanh nghiệp nối các silo, hỗ trợ nhìn tổng thể hoặc chi tiết và có thể làm nền cho digital twin.
- RAG truy xuất đồ thị và nội dung liên quan trước khi LLM tạo câu trả lời; provenance giúp kiểm tra căn cứ nhưng không bảo đảm tuyệt đối.
- Ứng dụng trải từ giáo dục, y tế, sản xuất, truyền thông đến tài chính, gợi ý và phân tích mạng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Đồ thị tri thức (Knowledge Graph) nhập môn
- Linked Data
- Semantic Web
- Simple Knowledge Organization System (SKOS)
- SNOMED CT
- Financial Industry Business Ontology (FIBO)
- Retrieval-Augmented Generation (RAG)

## 14. Bài học tiếp theo
Tiếp tục với [Thực hành Neo4j với Cypher](./03-thuc-hanh-neo4j-voi-cypher.md) để biến các khái niệm về nút, quan hệ và truy vấn thành thao tác cụ thể trên đồ thị.
