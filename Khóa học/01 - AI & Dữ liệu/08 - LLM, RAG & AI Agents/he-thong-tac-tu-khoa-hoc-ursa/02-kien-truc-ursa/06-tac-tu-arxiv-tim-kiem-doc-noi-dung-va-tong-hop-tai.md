---
id: "ursa--10"
title: "Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học"
description: "Bạn sẽ mô tả, thiết kế và rà soát quy trình tác tử tìm bài arXiv, đọc văn bản cùng hình và tổng hợp bằng chứng khoa học."
order: 6
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "arxiv", "literature-review"]
objectives:
  - "Giải thích được vai trò của tác tử arXiv trong quy trình nghiên cứu URSA."
  - "Mô tả được luồng tìm kiếm, tải PDF, trích xuất văn bản và hình, rồi tóm tắt từng bài."
  - "So sánh được tổng hợp từ nhiều tóm tắt với một bản tóm tắt đơn lẻ."
  - "Vận dụng được tiêu chí kiểm tra độ phù hợp, khả năng truy vết và giới hạn của kết quả."
prerequisites:
  - "Tác tử hình thành giả thuyết qua phản biện và đối trọng"
assessment: true
---

# Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học

> [!SUMMARY] Tóm tắt nhanh
> Tác tử arXiv biến một câu hỏi nghiên cứu thành tập bài báo, phần đọc có cấu trúc và bản tổng quan ngắn gọn. Chất lượng phụ thuộc vào cả việc tìm đúng bài lẫn việc giữ được bằng chứng và giới hạn của từng bài khi tổng hợp.

## 1. Tổng quan

Trong nghiên cứu, một câu hỏi tốt vẫn cần được đặt cạnh những công trình liên quan để biết vấn đề đã được giải quyết đến đâu. Kho lưu trữ arXiv cung cấp quyền truy cập mở tới các bản in nghiên cứu, nhưng người đọc vẫn phải tìm, tải và đọc nhiều tài liệu. Tác tử arXiv của URSA dùng API tìm kiếm arXiv, xử lý văn bản và hình trong bài, rồi tổng hợp các tóm tắt độc lập. Bài này tập trung vào tuyến xử lý tài liệu; bài học tiếp theo sẽ ghép các tác tử thành một workflow nghiên cứu.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của tác tử arXiv trong quy trình nghiên cứu URSA.
- [ ] Mô tả được luồng tìm kiếm, tải PDF, trích xuất văn bản và hình, rồi tóm tắt từng bài.
- [ ] So sánh được tổng hợp từ nhiều tóm tắt với một bản tóm tắt đơn lẻ.
- [ ] Vận dụng được tiêu chí kiểm tra độ phù hợp, khả năng truy vết và giới hạn của kết quả.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách một tác tử nhận mục tiêu, gọi công cụ và trả kết quả cho bước sau từ [Tác tử hình thành giả thuyết qua phản biện và đối trọng](./05-tac-tu-hinh-thanh-gia-thuyet-qua-phan-bien-va-doi.md). Một **API** (giao diện lập trình ứng dụng) cho phép chương trình gửi yêu cầu tìm kiếm tới dịch vụ khác. **Metadata** (siêu dữ liệu) là thông tin mô tả tài liệu như mã arXiv và danh sách tác giả; nó giúp nhận diện, lọc và truy vết bài báo.

## 4. Thử đoán trước

1. Nếu truy vấn trả về nhiều bài, điều gì khiến việc chỉ đọc vài bài đầu có thể gây thiếu sót?
2. Vì sao mô tả một biểu đồ có thể bổ sung điều mà văn bản trích xuất không giữ được?
3. Khi gộp tóm tắt của nhiều bài, cần giữ thông tin nào để người đọc kiểm tra lại kết luận?

## 5. Kiến thức cốt lõi

### 5.1. Vai trò và đầu vào

**ArXiv agent** (tác tử arXiv) nhận một chuỗi mô tả thông tin cần tìm. Chuỗi đó nên nêu chủ đề, bối cảnh và khía cạnh quan tâm thay vì chỉ gồm một từ khóa rộng. Tác tử dùng **arXiv search API** (API tìm kiếm arXiv) để lấy các bài liên quan đến vấn đề, sau đó dùng LLM xử lý nội dung văn bản và hình nhằm tóm lược nghiên cứu tiên tiến liên quan đến vấn đề tạo động lực.

Kho arXiv là kho lưu trữ mở các bản in nghiên cứu. “Mở” giúp truy cập tài liệu thuận lợi, nhưng không tự bảo đảm rằng mọi bài đã qua cùng một quy trình thẩm định, phù hợp với câu hỏi, hay còn ở phiên bản mới nhất. Vì vậy, tác tử là trợ lý tìm và đọc, không thay cho đánh giá khoa học.

### 5.2. Từ truy vấn đến tài liệu

**Fetch node** (nút truy xuất) gửi truy vấn tới API và nhận tập bài phù hợp. Tập này được sắp theo thuật toán sắp xếp mặc định của arXiv. Người dùng cấu hình số bài cần tải từ phần đầu tập kết quả; lựa chọn này quyết định phạm vi đọc, chứ không phải bằng chứng rằng các bài đứng đầu là quan trọng nhất hoặc bao quát nhất.

Với mỗi bài được chọn, **LangChain PyPDFLoader** (bộ tải PDF của LangChain) trích xuất toàn bộ nội dung văn bản của PDF, đồng thời lấy metadata như mã arXiv và danh sách tác giả. “Toàn bộ” ở đây mô tả phạm vi xử lý dự định; trích xuất PDF trên thực tế có thể sai thứ tự cột, bỏ công thức hoặc làm mất cấu trúc bảng. Cần kiểm tra đầu ra trước khi xem đó là bản sao hoàn hảo của tài liệu.

### 5.3. Đọc hình cùng văn bản

Một hàm riêng trích xuất hình từ PDF, gồm hình khoa học và đồ thị, rồi đưa hình vào **vision-language model** (mô hình thị giác-ngôn ngữ). Mô hình tạo mô tả ngắn bằng văn bản. Sau đó, văn bản bài báo cùng mô tả hình được đưa vào **summarize node** (nút tóm tắt) để tạo tóm tắt toàn bài.

Việc thêm mô tả hình có ích vì một kết quả có thể được trình bày trong đồ thị, sơ đồ thiết kế hoặc ảnh thực nghiệm. Tuy nhiên, mô tả ngắn có thể bỏ mất trục, đơn vị, chú giải, điều kiện thí nghiệm hoặc độ bất định. Nếu kết luận dựa vào hình, cần trở lại hình gốc và kiểm tra văn bản chú thích.

### 5.4. Xử lý độc lập và tổng hợp

Các bài được xử lý độc lập: mỗi bài có phần văn bản và hình riêng, rồi có tóm tắt riêng. Sau đó các tóm tắt được tổng hợp thành một cái nhìn chi tiết nhưng cô đọng về tài liệu arXiv cho chủ đề trong bối cảnh quan tâm. Cách này tránh việc đưa toàn bộ nhiều bài cùng lúc vào một lượt xử lý duy nhất, nhưng có thể làm mất các chi tiết không được giữ trong từng tóm tắt.

```mermaid
flowchart LR
 A["Câu hỏi nghiên cứu"] --> B["Fetch node tìm kiếm arXiv"]
 B --> C["Chọn và tải PDF"]
 C --> D["Trích xuất văn bản và metadata"]
 C --> E["Trích xuất hình và mô tả hình"]
 D --> F["Tóm tắt từng bài"]
 E --> F
 F --> G["Tổng hợp các tóm tắt"]
```

## 6. Giải thích chi tiết

### 6.1. Tìm kiếm không đồng nghĩa với chọn lọc hoàn tất

Truy vấn là một biểu diễn cô đọng của mục tiêu. Nếu câu hỏi nói “mô hình thay thế cho tối ưu hóa vật liệu dưới ràng buộc”, truy vấn chỉ ghi “vật liệu” có thể trả về tài liệu rộng nhưng ít liên quan. Ngược lại, truy vấn quá hẹp có thể bỏ qua cách gọi khác của cùng một phương pháp. Nên diễn đạt chủ đề và bối cảnh, sau đó rà soát tiêu đề, tóm tắt và metadata của kết quả trước khi tải.

Sắp xếp mặc định của arXiv là cơ chế xếp thứ tự kết quả, không phải đánh giá chất lượng hay mức độ phù hợp do chuyên gia xác nhận. Giới hạn số bài tải giúp kiểm soát khối lượng, nhưng tạo ra điểm cắt. Ghi lại truy vấn, ngày tìm, số bài lấy và lý do loại bài sẽ giúp người khác hiểu phạm vi tổng quan.

### 6.2. Tách xử lý theo bài để giữ ranh giới bằng chứng

Khi mỗi tài liệu được xử lý riêng, mã bài và metadata có thể gắn với tóm tắt tương ứng. Nhờ đó, phát biểu “bài này dùng phương pháp X” có thể truy về đúng tài liệu. Nếu trộn toàn bộ văn bản trước khi tóm tắt, hệ thống dễ gán kết quả của bài này cho bài khác hoặc làm mờ bất đồng giữa các nghiên cứu.

Ở bước tổng hợp, cần phân biệt điều một bài báo cáo với điều nhiều bài cùng gợi ý. Sự giống nhau giữa các tóm tắt chưa chắc là bằng chứng độc lập: các bài có thể dùng cùng bộ dữ liệu hoặc cùng giả định. Tóm tắt tổng hợp tốt nêu nhóm phương pháp, kết quả và điều kiện khác biệt, đồng thời chỉ ra chỗ chưa đủ thông tin.

> [!TIP] Giữ dấu vết
> Gắn mỗi tóm tắt với mã arXiv, tác giả, truy vấn và trích đoạn hỗ trợ. Khi bản tổng hợp nêu kết luận quan trọng, giữ liên kết nội bộ tới những bài đã tạo nên kết luận đó.

### 6.3. Ranh giới của bộ trích xuất và mô hình

PDF vốn được thiết kế để hiển thị trang, không nhất thiết để cung cấp cấu trúc dễ đọc cho máy. Hai cột có thể bị ghép sai thứ tự; công thức, bảng và ký hiệu có thể biến dạng. Mô hình thị giác có thể diễn giải nhầm xu hướng từ đồ thị nếu thiếu trục hoặc chú giải. LLM có thể viết một câu trôi chảy nhưng làm quá mức điều bài báo kết luận.

> [!WARNING] Kiểm tra bằng chứng
> Không dùng tóm tắt làm bằng chứng duy nhất cho một con số, quan hệ nhân quả hoặc tuyên bố mới. Mở tài liệu gốc, đối chiếu đoạn văn, bảng hoặc hình liên quan, và ghi rõ khi nội dung trích xuất không đủ để xác minh.

### 6.4. Phân biệt ba tầng kết quả

| Tầng | Đầu ra | Câu hỏi kiểm tra |
|---|---|---|
| Truy xuất | Danh sách bài được xếp hạng | Bài nào bị bỏ vì truy vấn hoặc giới hạn số lượng? |
| Đọc từng bài | Văn bản, metadata, mô tả hình và tóm tắt | Tóm tắt có khớp nội dung gốc và đúng bài không? |
| Tổng hợp | Bức tranh chung theo chủ đề | Kết luận nào được nhiều bài hỗ trợ, kết luận nào còn khác biệt? |

### 6.5. Vì sao đây là một hệ đa tác tử

Trong URSA, tác tử arXiv là một năng lực chuyên biệt nằm trong hệ nghiên cứu gồm nhiều thành phần có thể phối hợp. Tác tử này nhận mục tiêu tìm tài liệu, dùng công cụ truy xuất và trả đầu ra để các bước nghiên cứu khác sử dụng. Việc chia vai trò giúp tách nhiệm vụ tìm tài liệu khỏi lập kế hoạch, thực thi công cụ hay hình thành giả thuyết. Dù vậy, tên gọi “tác tử” không tự đảm bảo có nhiều tác tử độc lập đang đối thoại; trọng tâm ở đây là một thành phần chuyên trách trong workflow rộng hơn.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn tìm hiểu cách dùng mô hình thay thế để giảm số lần mô phỏng trong tối ưu hóa thiết kế. Họ muốn biết phương pháp nào được dùng, dữ liệu nào làm đầu vào và giới hạn nào thường được nêu.

1. **Viết truy vấn:** nêu mô hình thay thế, tối ưu hóa thiết kế và bối cảnh mô phỏng. Lý do: giữ cả phương pháp lẫn vấn đề, tránh tìm quá rộng chỉ theo từ “mô hình”.
2. **Tìm và chọn:** Fetch node lấy kết quả theo sắp xếp mặc định; nhóm đặt số bài muốn tải rồi rà soát tiêu đề, tóm tắt và metadata. Lý do: thứ hạng không thay cho tiêu chí phù hợp của nhóm.
3. **Đọc mỗi PDF:** PyPDFLoader trích xuất nội dung và metadata; hàm trích hình đưa hình tới mô hình thị giác-ngôn ngữ để tạo mô tả. Lý do: văn bản và đồ thị có thể bổ sung thông tin cho nhau.
4. **Tóm tắt riêng:** mỗi bài có bản tóm tắt giữ phương pháp, dữ liệu, kết quả được báo cáo và giới hạn, kèm mã bài. Lý do: giữ ranh giới để tránh nhầm lẫn giữa công trình.
5. **Tổng hợp:** nhóm sắp xếp các tóm tắt theo phương pháp và bối cảnh, ghi điểm tương đồng lẫn khác biệt, rồi kiểm tra lại các kết luận quan trọng trong PDF. Lý do: tổng quan cần phản ánh bằng chứng chứ không chỉ lặp lại câu chữ của mô hình.

## 8. Thực hành

Một nhóm nghiên cứu muốn rà soát tài liệu về dùng mô hình thị giác-ngôn ngữ để đọc biểu đồ khoa học. Hãy phác thảo quy trình tác tử arXiv bằng các bước dưới đây. Nêu cách giữ dấu vết và một giới hạn cần cảnh báo.

- [ ] Viết câu truy vấn có chủ đề và bối cảnh.
- [ ] Nêu cách xử lý danh sách kết quả và lựa chọn số bài.
- [ ] Mô tả phần văn bản, metadata và hình cần trích xuất.
- [ ] Giải thích cách tóm tắt riêng rồi tổng hợp.
- [ ] Đề xuất một kiểm tra thủ công cho kết luận dựa trên hình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Truy vấn nên nêu mô hình thị giác-ngôn ngữ, biểu đồ khoa học và nhiệm vụ đọc hoặc diễn giải biểu đồ trong bối cảnh nghiên cứu. Fetch node tìm bài qua API arXiv; người dùng xác định số bài cần tải, rồi rà soát tiêu đề và metadata để xác nhận liên quan. Với từng PDF, trích văn bản cùng mã arXiv và tác giả, trích hình và tạo mô tả bằng mô hình thị giác-ngôn ngữ. Tóm tắt từng bài riêng, gắn mã bài, sau đó tổng hợp phương pháp, loại biểu đồ, kết quả báo cáo và giới hạn. Với một kết luận về xu hướng trên biểu đồ, mở hình gốc, kiểm tra trục, đơn vị, chú giải và đoạn văn mô tả; nếu thiếu các yếu tố này thì đánh dấu kết luận chưa xác minh.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thứ hạng tìm kiếm với chất lượng** — thứ tự mặc định chỉ sắp kết quả; người nghiên cứu vẫn cần đánh giá độ liên quan và bằng chứng.
- **Nhầm trích xuất văn bản với đọc hoàn hảo** — PDF có thể làm mất cấu trúc, công thức hoặc bảng; kiểm tra đoạn quan trọng trong tài liệu gốc.
- **Nhầm mô tả hình với hình gốc** — mô tả là bản diễn giải ngắn, có thể bỏ sót trục hay điều kiện; xác minh trực tiếp khi kết luận phụ thuộc vào hình.
- **Nhầm tổng hợp với đồng thuận khoa học** — nhiều bản tóm tắt giống nhau chưa chứng minh kết quả được xác nhận độc lập; xem xét dữ liệu, giả định và phương pháp của từng bài.

## 10. Giải thích bằng lời của bạn

1. Tác tử arXiv nhận đầu vào gì và tạo ra những loại đầu ra nào?
2. Vì sao cần xử lý từng bài độc lập trước khi tổng hợp?
3. Hình ảnh trong PDF đóng góp thông tin gì, và mô tả tự động có thể bỏ sót điều gì?
4. Bạn sẽ làm gì để truy ngược một kết luận tổng hợp về các tài liệu hỗ trợ nó?

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò trực tiếp của Fetch node trong tác tử arXiv là gì?

A. Tạo giả thuyết mới từ kết quả thí nghiệm  
B. Gửi truy vấn tới API arXiv và lấy tập bài liên quan  
C. Xác nhận mọi bài đã qua phản biện đồng cấp  
D. Viết kết luận chung sau khi đọc các bản tóm tắt  

**Đáp án:** B. **Giải thích:** Fetch node tìm và nhận tập kết quả qua API; các lựa chọn còn lại thuộc nhiệm vụ khác hoặc khẳng định điều tìm kiếm không bảo đảm.

### Câu 2

PyPDFLoader được dùng để làm gì trong quy trình này?

A. Xếp hạng lại bài theo chất lượng khoa học  
B. Tạo hình minh họa mới cho bài báo  
C. Trích xuất văn bản PDF và metadata của bài  
D. Gửi email xin quyền truy cập tài liệu  

**Đáp án:** C. **Giải thích:** Bộ tải trích nội dung văn bản và metadata như mã arXiv, danh sách tác giả; nó không tự đánh giá chất lượng hay tạo nội dung mới.

### Câu 3

Vì sao hình trong PDF được đưa qua mô hình thị giác-ngôn ngữ?

A. Để tạo mô tả văn bản ngắn có thể đi cùng phần văn bản bài báo  
B. Để loại bỏ nhu cầu giữ lại PDF gốc  
C. Để biến mọi kết quả thành số liệu có thể so sánh trực tiếp  
D. Để xác định chắc chắn bài nào được chấp nhận xuất bản  

**Đáp án:** A. **Giải thích:** Mô hình tạo mô tả hình để bổ sung cho văn bản đầu vào của bước tóm tắt; mô tả không thay thế hình gốc và không quyết định trạng thái xuất bản.

### Câu 4

Khi tổng hợp tài liệu, tác tử cần giữ dấu vết bài gốc cho các kết luận quan trọng. (chọn nhiều)

A. Giữ mã arXiv gắn với từng tóm tắt  
B. Bỏ metadata sau khi tạo tóm tắt để giảm nhiễu  
C. Đối chiếu kết luận với đoạn, bảng hoặc hình liên quan  
D. Gộp các bài thành một văn bản không ghi nguồn gốc  

**Đáp án:** A, C. **Giải thích:** Mã bài và đối chiếu nội dung giúp truy vết; bỏ metadata hoặc xóa ranh giới khiến việc kiểm chứng khó hơn.

### Câu 5

Đúng hay sai: Vì arXiv sắp xếp kết quả tìm kiếm, các bài ở đầu danh sách chắc chắn là những nghiên cứu chất lượng cao nhất và phù hợp nhất với câu hỏi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thứ tự mặc định là cơ chế sắp xếp kết quả, không phải bảo đảm về chất lượng hay độ phù hợp với bối cảnh cụ thể.

### Câu 6

Giả sử mô tả tự động của một biểu đồ nêu xu hướng tăng nhưng không giữ được nhãn trục và đơn vị. Nhóm nên làm gì trước khi đưa xu hướng vào tổng quan?

A. Dùng mô tả tự động vì nó đã được tạo từ hình  
B. Bỏ mọi bài có biểu đồ khỏi tập tìm kiếm  
C. Kiểm tra hình gốc và chú thích để xác minh trục, đơn vị, điều kiện  
D. Suy ra đơn vị từ tiêu đề bài báo  

**Đáp án:** C. **Giải thích:** Thiếu nhãn trục và đơn vị khiến xu hướng chưa thể diễn giải đáng tin cậy; cần kiểm tra hình và chú thích gốc.

### Câu 7

Nêu hai lý do cần xử lý từng bài riêng trước khi tạo tổng quan chung. **Đáp án:** Xử lý riêng giữ được ranh giới giữa phương pháp và kết quả của từng công trình, đồng thời cho phép gắn tóm tắt với metadata để truy vết. Nhờ vậy, bước tổng hợp có thể so sánh điểm chung và khác biệt mà giảm nguy cơ gán nhầm kết luận.

## 12. Tóm tắt kiến thức

- Tác tử nhận chuỗi truy vấn, tìm bài qua API arXiv và tải số lượng bài do người dùng xác định.
- PyPDFLoader trích văn bản và metadata; một hàm khác trích hình để mô hình thị giác-ngôn ngữ tạo mô tả.
- Văn bản và mô tả hình của mỗi bài đi vào nút tóm tắt; các bài được xử lý độc lập.
- Các tóm tắt được tổng hợp thành tổng quan cô đọng theo chủ đề và bối cảnh quan tâm.
- Thứ hạng, trích xuất PDF và mô tả hình đều có giới hạn; kết luận quan trọng cần truy vết và kiểm tra tài liệu gốc.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- URSA: The Universal Research and Scientific Agent.
- Retrieval-augmented generation.
- Hệ đa tác tử dựa trên LLM.

## 14. Bài học tiếp theo

[Thực hành thiết kế workflow nghiên cứu](./07-thuc-hanh-thiet-ke-workflow-nghien-cuu.md) sẽ giúp bạn kết nối các năng lực chuyên biệt thành một quy trình có đầu vào, đầu ra và điểm kiểm tra rõ ràng.
