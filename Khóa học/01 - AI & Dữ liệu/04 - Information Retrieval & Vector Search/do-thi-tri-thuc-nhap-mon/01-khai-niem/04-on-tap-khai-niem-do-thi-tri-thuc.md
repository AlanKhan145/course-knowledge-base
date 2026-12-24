---
id: "kg--04"
title: "Ôn tập: Khái niệm đồ thị tri thức"
description: "Ôn lại thành phần, ý nghĩa và ứng dụng của đồ thị tri thức, rồi kiểm tra khả năng đọc bộ ba, quan hệ, suy diễn và ontology."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "ontology", "suy-dien"]
objectives:
  - "Giải thích cấu trúc bộ ba và vai trò của thực thể, quan hệ."
  - "Phân biệt dữ liệu rời rạc với mạng lưới sự kiện có liên kết."
  - "Nhận diện trường hợp có thể suy diễn và giới hạn của luật suy diễn."
  - "Vận dụng khái niệm ontology, đường đi và kết nối vào tình huống."
prerequisites:
  - "Vì sao kết nối quan trọng và gốc lý thuyết đồ thị"
assessment: true
---

# Ôn tập: Khái niệm đồ thị tri thức

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa cách đồ thị tri thức biểu diễn sự kiện bằng các thực thể và quan hệ có hướng. Nắm được cấu trúc đó giúp bạn đọc dữ liệu, đánh giá suy luận và hiểu vì sao kết nối có ích trong doanh nghiệp lẫn hệ thống gợi ý.

## 1. Tổng quan

Module này đi từ câu hỏi đồ thị tri thức là gì, qua cấu trúc bộ ba và ontology, rồi đến vai trò của kết nối và nền tảng lý thuyết đồ thị. Các ý này liên kết với nhau: một tập dữ liệu chỉ trở thành mạng tri thức hữu ích khi các thực thể được nối bằng quan hệ có nghĩa, và khi cách nối đó có thể được truy vấn hoặc dùng để suy luận.

Bài ôn tập giúp bạn gom các khái niệm thành một khung dễ nhớ. Khi gặp một ví dụ mới, hãy xác định sự kiện nào đang được phát biểu, thực thể nào tham gia, quan hệ có hướng ra sao, và quy tắc nào cho phép suy ra điều tiếp theo. Cũng cần phân biệt điều được lưu trực tiếp với điều chỉ được suy ra theo quy tắc.

## 2. Mục tiêu học tập

- [ ] Giải thích được một bộ ba gồm chủ thể, quan hệ và đối tượng.
- [ ] So sánh đồ thị tri thức với dữ liệu bị chia cắt thành các silo.
- [ ] Nhận diện được suy luận hợp lệ dựa trên tính chất quan hệ hoặc luật đã nêu.
- [ ] Mô tả vai trò của ontology trong việc giữ ý nghĩa và cấu trúc nhất quán.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Đồ thị tri thức là gì và dùng để làm gì](./01-do-thi-tri-thuc-la-gi-va-dung-de-lam-gi.md) để nhớ mục đích của mô hình, rồi xem [Định nghĩa, suy diễn và ontology](./02-dinh-nghia-suy-dien-va-ontology.md) để ôn bộ ba, luật và cấu trúc nền tảng. Bài [Vì sao kết nối quan trọng và gốc lý thuyết đồ thị](./03-vi-sao-ket-noi-quan-trong-va-goc-ly-thuyet-do-thi.md) nối những khái niệm đó với dữ liệu doanh nghiệp, silo và lý thuyết đồ thị.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Thực thể"] --> B["Bộ ba sự kiện"]
C["Quan hệ có hướng"] --> B
B --> D["Mạng lưới sự kiện"]
E["Ontology"] --> D
D --> F["Truy vấn đường đi"]
D --> G["Suy diễn"]
G --> H["Ứng dụng và quyết định"]
```

Thực thể là những đối tượng được mô tả, còn quan hệ cho biết chúng liên hệ thế nào. Một bộ ba ghi lại một phát biểu đơn lẻ; nhiều bộ ba dùng chung thực thể tạo thành mạng lưới sự kiện. Ontology định hướng lớp thực thể và cách dùng quan hệ để các phát biểu cùng tuân theo một ý nghĩa. Khi mạng đã có cấu trúc, ta có thể lần theo đường đi hoặc áp dụng luật để suy ra thông tin mới. Kết quả hỗ trợ tìm kiếm, gợi ý, phân tích và ra quyết định.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Knowledge Graph (KG)** (đồ thị tri thức) | Mạng các sự kiện được nối bằng quan hệ định nghĩa rõ ràng, có thể hỗ trợ suy ra kiến thức mới. | Kết nối người, phim và vai trò đạo diễn. |
| **Entity** (thực thể) | Đối tượng được biểu diễn trong đồ thị, như người, phim, sách hoặc địa điểm. | Peter Jackson, một người. |
| **Relation** (quan hệ) | Liên kết có ý nghĩa giữa các thực thể; quan hệ có nhãn và hướng. | isDirectorOf nối đạo diễn với phim. |
| **Triple / Triplet** (bộ ba) | Đơn vị phát biểu gồm chủ thể, quan hệ và đối tượng; thường viết (h, r, t). | (Peter Jackson, isDirectorOf, Lord of the Rings). |
| **Subject** (chủ thể) | Thực thể ở đầu phát biểu, từ đó quan hệ được diễn đạt. | Peter Jackson trong bộ ba đạo diễn. |
| **Predicate** (quan hệ/vị từ) | Thành phần mang nhãn quan hệ, chỉ cách chủ thể liên hệ với đối tượng. | isDirectorOf. |
| **Object** (đối tượng/vị ngữ) | Thực thể ở cuối phát biểu, được nối tới từ chủ thể qua quan hệ. | Lord of the Rings. |
| **Direction** (hướng) | Chiều đọc của quan hệ trong một phát biểu; đảo chiều thường cần quan hệ ngược tương ứng. | isDirectorOf và isDirectedBy. |
| **Symmetric relation** (quan hệ đối xứng) | Quan hệ mà khi A liên hệ với B thì có thể suy ra B liên hệ với A theo cùng quan hệ. | related person trong ví dụ Churchill và Elizabeth II. |
| **Reflexive relation** (quan hệ phản xạ) | Quan hệ mà mỗi thực thể thuộc phạm vi áp dụng có quan hệ đó với chính nó. | Một quan hệ “cùng định danh với” có thể được mô hình hóa phản xạ. |
| **Inference** (suy diễn) | Dùng dữ kiện cùng luật hoặc thuộc tính quan hệ để suy ra phát biểu mới. | Từ quan hệ đối xứng suy ra chiều ngược. |
| **Ontology** (luận thể) | Bản thiết kế mô tả lớp, quy tắc dùng quan hệ và có thể cả phân cấp, giúp thống nhất ý nghĩa dữ liệu. | Person và Event là các lớp; related person nối Person với Person. |
| **Class / Type** (lớp/kiểu) | Nhóm khái niệm dùng để phân loại thực thể. | Person, Event. |
| **Taxonomy** (phân cấp khái niệm) | Cách tổ chức các khái niệm theo cấp bậc cha-con khi cần. | Một lớp khái quát có thể có các lớp con cụ thể hơn. |
| **Semantic graph** (đồ thị ngữ nghĩa) | Mạng biểu diễn ý nghĩa qua các liên kết giữa thực thể. | Thông tin về Churchill mở rộng qua các sự kiện liên quan. |
| **Graph traversal** (duyệt đồ thị) | Lần theo các quan hệ để tìm đường hoặc thực thể kết nối. | Tìm kết nối bậc hai trong mạng xã hội. |
| **Path query** (truy vấn đường đi) | Truy vấn tìm chuỗi kết nối giữa các thực thể. | Tìm người có thể nối hai hồ sơ qua quan hệ chung. |
| **Entity resolution** (giải quyết thực thể) | Xác định các bản ghi ở hệ thống khác nhau có thể cùng nói về một thực thể hay không. | Đối chiếu email và địa chỉ để nhận diện cùng một người. |
| **Silo** (ốc đảo dữ liệu) | Tình trạng dữ liệu hoặc tri thức bị giữ riêng trong hệ thống hay bộ phận, khó liên thông và tái sử dụng. | Bộ phận sản phẩm không nối được thông tin khách hàng từ bộ phận bán hàng. |
| **Recommendation system** (hệ thống gợi ý) | Hệ thống chọn nội dung hoặc sản phẩm có thể phù hợp dựa trên dữ liệu và quan hệ. | Gợi ý sách dựa trên tác giả, thể loại và series. |
| **Graph theory** (lý thuyết đồ thị) | Nhánh toán học nghiên cứu các đối tượng và liên kết giữa chúng. | Mô hình hóa địa điểm và cây cầu thành nút và cạnh. |

## 6. Ví dụ minh họa

**Câu 4 — đọc hướng của bộ ba.** Với (Peter Jackson, isDirectorOf, Lord of the Rings), Peter Jackson là chủ thể, isDirectorOf là quan hệ, còn Lord of the Rings là đối tượng. Có thể đổi cách diễn đạt tự nhiên thành “Lord of the Rings isDirectedBy Peter Jackson”, nhưng khi lưu dưới dạng bộ ba, đó là một phát biểu với quan hệ ngược, không phải tự ý đảo vị trí mà giữ nguyên nhãn. Vì vậy, phương án nói bộ ba chỉ rõ hướng là đúng; phương án coi phim là chủ thể hoặc coi tên phim là quan hệ đều nhầm thành phần.

**Câu 7 — điều kiện suy diễn.** Nếu related person được khai báo đối xứng, từ Churchill —related person→ Elizabeth II có thể suy ra chiều ngược. Điều này không đúng với mọi quan hệ: từ “đạo diễn phim” không thể suy rằng bộ phim đạo diễn con người. Chọn nhiều các kết luận có căn cứ từ tính đối xứng, ontology và truy vấn đường đi; loại kết luận coi mọi cạnh đều hai chiều.

**Câu 9 — luật không phải sự thật phổ quát.** Hai sự kiện Churchill là kẻ thù của Hitler và de Gaulle là kẻ thù của Hitler không tự động chứng minh Churchill là bạn của de Gaulle. Chỉ khi hệ thống được cung cấp luật “kẻ thù của kẻ thù là bạn” thì mới suy ra phát biểu đó trong phạm vi mô hình. Đây là ví dụ để phân biệt suy luận theo luật với chân lý đời thực; không nên dùng một luật tùy ý như thể nó luôn đúng.

## 7. Những lỗi thường gặp

- **Thực thể và quan hệ:** Peter Jackson là thực thể; isDirectorOf là nhãn liên kết. Một tên gọi không trở thành quan hệ chỉ vì nó xuất hiện giữa hai cụm từ trong câu tiếng Việt.
- **Chủ thể và đối tượng:** bộ ba có hướng. Đọc “A viết sách B” không giống “B viết A”; muốn diễn đạt chiều ngược, dùng quan hệ ngược thích hợp.
- **Dữ kiện và suy diễn:** phát biểu được lưu trực tiếp khác với phát biểu sinh ra từ luật. Cần biết quy tắc nào đã cho phép kết luận.
- **Đồ thị và ontology:** đồ thị chứa các phát biểu và liên kết; ontology mô tả cấu trúc, lớp và quy tắc có thể áp dụng. Không phải đồ thị nào cũng cần ontology phức tạp, nhưng quản trị dữ liệu chặt chẽ thường đòi hỏi khung ngữ nghĩa rõ.
- **Đường đi và quan hệ trực tiếp:** hai thực thể có thể nối qua nhiều cạnh. Tìm đường đi không đồng nghĩa với có một cạnh trực tiếp giữa hai thực thể.
- **Liên kết và tự động đúng:** kết nối dữ liệu giúp truy vấn và tái sử dụng, nhưng không bảo đảm mọi dữ kiện chính xác hoặc mọi suy luận hợp lý. Chất lượng còn phụ thuộc dữ liệu và luật.

## 8. Câu hỏi ôn tập

### Câu 1

Trong bộ ba (Peter Jackson, isDirectorOf, Lord of the Rings), thành phần nào là quan hệ?

A. Peter Jackson, vì đây là thực thể đứng đầu phát biểu  
B. Lord of the Rings, vì đây là đối tượng được nói đến  
C. isDirectorOf, vì nó biểu thị liên kết có hướng giữa hai thực thể  
D. Toàn bộ bộ ba, vì ba phần ghép lại mới tạo thành quan hệ  

**Đáp án:** C. **Giải thích:** isDirectorOf là nhãn quan hệ; hai tên còn lại là thực thể, còn toàn bộ cấu trúc là một bộ ba.

### Câu 2

Một bộ ba đồ thị tri thức thường gồm những thành phần nào?

A. Chủ thể, quan hệ và đối tượng  
B. Thực thể, bảng tính và chỉ mục  
C. Nút, màu sắc và giao diện hiển thị  
D. Lớp, phân cấp và luật suy diễn  

**Đáp án:** A. **Giải thích:** Bộ ba ghi một phát biểu bằng chủ thể, quan hệ và đối tượng. Các thành phần ở phương án khác có thể liên quan tới hệ thống dữ liệu nhưng không tạo định nghĩa bộ ba.

### Câu 3

Phát biểu “nếu A có quan hệ đối xứng R với B thì có thể suy ra B có quan hệ R với A” là đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là ý nghĩa của tính đối xứng. Quan hệ không được khai báo đối xứng thì không thể mặc nhiên suy ra chiều ngược.

### Câu 4

Giả sử một đồ thị lưu (Peter Jackson, isDirectorOf, Lord of the Rings). Cách đọc nào phù hợp nhất?

A. Lord of the Rings là đạo diễn của Peter Jackson  
B. Peter Jackson là đạo diễn của Lord of the Rings  
C. Peter Jackson và Lord of the Rings là cùng một thực thể  
D. isDirectorOf là một bộ phim do Peter Jackson tạo ra  

**Đáp án:** B. **Giải thích:** Chủ thể là Peter Jackson, quan hệ là đạo diễn của, và đối tượng là phim. Phương án A đảo chiều; C và D nhầm ý nghĩa thành phần.

### Câu 5

Ontology có thể giúp ích gì cho đồ thị tri thức? (chọn nhiều)

A. Mô tả các lớp như Person và Event  
B. Quy định quan hệ chỉ được nối những lớp phù hợp  
C. Thay thế mọi dữ liệu sự kiện bằng giao diện trực quan  
D. Hỗ trợ tính nhất quán, tái sử dụng và chia sẻ ý nghĩa  

**Đáp án:** A, B, D. **Giải thích:** Ontology có thể định nghĩa lớp, quy tắc quan hệ và cấu trúc phân cấp để thống nhất ý nghĩa. Nó không thay thế dữ liệu sự kiện hay giao diện.

### Câu 6

Dữ liệu bị chia thành silo thường gây ra khó khăn nào?

A. Mọi quan hệ đều tự trở thành đối xứng  
B. Các bộ ba tự động được sắp theo phân cấp  
C. Khó có cái nhìn tổng thể và tái sử dụng tri thức giữa bộ phận  
D. Không thể lưu bất kỳ thực thể nào trong cơ sở dữ liệu  

**Đáp án:** C. **Giải thích:** Khi dữ liệu và tri thức nằm tách biệt, việc liên kết và tìm “nguồn chân lý” cho quyết định trở nên khó. Các phương án khác không mô tả hệ quả của silo.

### Câu 7

Chọn các lợi ích mà đồ thị tri thức có thể hỗ trợ trong hệ thống gợi ý. (chọn nhiều)

A. Kết nối sách với tác giả, thể loại và series  
B. Giải thích một gợi ý dựa trên các liên kết liên quan  
C. Bảo đảm tất cả đề xuất luôn chính xác tuyệt đối  
D. Tận dụng thông tin phụ trợ để đề xuất phù hợp hơn  

**Đáp án:** A, B, D. **Giải thích:** Các liên kết cung cấp ngữ cảnh để tìm và giải thích gợi ý. Chúng có thể cải thiện cách hệ thống sử dụng thông tin, nhưng không bảo đảm tuyệt đối về độ chính xác.

### Câu 8

Phát biểu rằng đồ thị tri thức biểu diễn các sự kiện qua quan hệ có nghĩa, có thể hỗ trợ suy diễn là đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mạng các sự kiện, quan hệ rõ ràng và khả năng suy diễn là các ý cốt lõi của đồ thị tri thức.

### Câu 9

Hai dữ kiện Churchill là kẻ thù của Hitler và de Gaulle là kẻ thù của Hitler đủ để chứng minh Churchill là bạn của de Gaulle trong mọi trường hợp là đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kết luận chỉ theo được trong mô hình nếu có luật “kẻ thù của kẻ thù là bạn”. Luật đó không phải chân lý phổ quát được bảo đảm chỉ bởi hai dữ kiện.

### Câu 10

Tìm kết nối bậc hai giữa hai người trên mạng xã hội chủ yếu là thao tác nào?

A. Phân loại tất cả người dùng thành một lớp duy nhất  
B. Duyệt các quan hệ để tìm đường qua một người trung gian  
C. Đổi hướng mọi quan hệ trong đồ thị cùng lúc  
D. Xóa các thực thể không trực tiếp liên quan  

**Đáp án:** B. **Giải thích:** Kết nối bậc hai là đường có một người trung gian; truy vấn đường đi hoặc duyệt đồ thị giúp tìm các mối nối như vậy.

### Câu 11

Leonhard Euler gắn với mốc nào trong lịch sử lý thuyết đồ thị?

A. Năm 1736 và bài toán Bảy cây cầu Königsberg  
B. Năm 1736 và việc phát minh ontology  
C. Năm 1936 và hệ thống gợi ý sách  
D. Năm 1936 và khái niệm silo dữ liệu  

**Đáp án:** A. **Giải thích:** Bài toán Bảy cây cầu Königsberg năm 1736 thường được xem là nền tảng của lý thuyết đồ thị. Các phương án khác ghép sai mốc hoặc chủ đề.

### Câu 12

Giả sử công ty An Phú có dữ liệu khách hàng, sản phẩm và đơn hàng nằm ở các hệ thống riêng. Nêu hai cách một đồ thị tri thức có thể giúp giảm khó khăn do silo.

**Đáp án:** Có thể liên kết các thực thể khách hàng, sản phẩm và đơn hàng bằng quan hệ rõ ràng để truy vấn xuyên hệ thống. Các bộ phận cũng có thể tái sử dụng ngữ nghĩa chung, giảm việc khám phá lại thông tin.

### Câu 13

Giải quyết thực thể nhằm xử lý vấn đề gì khi một tổ chức có nhiều hệ thống dữ liệu?

A. Tìm đường đi dài nhất giữa các phòng ban  
B. Xác định các bản ghi khác nhau có thể cùng nói về một người hay đối tượng  
C. Chuyển mọi quan hệ thành quan hệ phản xạ  
D. Thay thế tên lớp bằng tên đối tượng  

**Đáp án:** B. **Giải thích:** Entity resolution đối chiếu thông tin như email hoặc địa chỉ để nhận diện các bản ghi có thể cùng chỉ một thực thể. Nó không phải thao tác đổi tính chất quan hệ hay lớp.

### Câu 14

Nếu một ontology quy định related person chỉ nối Person với Person, điều đó có nghĩa gì?

A. Mọi thực thể đều phải có quan hệ related person với chính nó  
B. related person chỉ được dùng giữa hai thực thể thuộc lớp Person theo quy tắc mô hình  
C. Person và Event là hai tên của cùng một cá thể  
D. Mọi phát biểu về Person đều được suy ra mà không cần dữ liệu  

**Đáp án:** B. **Giải thích:** Quy tắc giới hạn kiểu thực thể mà quan hệ có thể kết nối. Nó không kéo theo tính phản xạ hoặc suy ra sự kiện thiếu căn cứ.

## 9. Tóm tắt kiến thức

- Đồ thị tri thức nối các sự kiện qua quan hệ có nhãn và có hướng.
- Bộ ba gồm chủ thể, quan hệ và đối tượng; nhiều bộ ba tạo thành mạng lưới sự kiện.
- Thuộc tính quan hệ và luật suy diễn quyết định kết luận nào có thể được tạo ra.
- Ontology tổ chức lớp, quy tắc quan hệ và phân cấp để thống nhất ý nghĩa.
- Duyệt đồ thị, truy vấn đường đi và giải quyết thực thể giúp khai thác các kết nối.
- Liên kết dữ liệu hỗ trợ giảm silo, tái sử dụng tri thức và giải thích gợi ý.
- Lý thuyết đồ thị bắt nguồn từ cách mô hình hóa bài toán Bảy cây cầu Königsberg của Euler năm 1736.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ tìm hiểu [Công nghệ đồ thị tri thức: kiến trúc, so sánh và schema](../02-cong-nghe-va-ung-dung/01-cong-nghe-do-thi-tri-thuc-kien-truc-so-sanh-va.md), qua đó xem các khái niệm nền tảng được triển khai thành cấu trúc và lựa chọn công nghệ như thế nào.
