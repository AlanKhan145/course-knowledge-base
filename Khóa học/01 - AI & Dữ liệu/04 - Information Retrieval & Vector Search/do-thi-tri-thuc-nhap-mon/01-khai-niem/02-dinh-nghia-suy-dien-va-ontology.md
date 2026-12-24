---
id: "kg--02"
title: "Định nghĩa, suy diễn và ontology"
description: "Giải thích cấu trúc bộ ba, vai trò của quan hệ, cách suy diễn tri thức và cách ontology giữ đồ thị nhất quán."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "suy-dien", "ontology"]
objectives:
  - "Giải thích đồ thị tri thức qua bộ ba chủ thể–quan hệ–đối tượng."
  - "Phân biệt dữ kiện được lưu với tri thức được suy diễn, đồng thời nêu giới hạn của luật suy diễn."
  - "Mô tả vai trò của ontology, lớp, quy tắc quan hệ và phân cấp."
  - "Vận dụng một số bộ ba và quy tắc để kiểm tra phát biểu mới."
prerequisites:
  - "Đồ thị tri thức là gì và dùng để làm gì"
assessment: true
---

# Định nghĩa, suy diễn và ontology

> [!SUMMARY] Tóm tắt nhanh
> Đồ thị tri thức biểu diễn các sự kiện bằng những quan hệ có nghĩa, nhờ đó máy có thể truy vấn và suy diễn thêm thông tin. Ontology cung cấp khung quy tắc để các dữ liệu được tổ chức nhất quán.

## 1. Tổng quan

Ở phần nhập môn, bạn đã thấy một giao diện có thể mở thông tin về Winston Churchill như ngày sinh, ngày mất, người liên quan và sự kiện liên quan. Giao diện chỉ là cách trình bày; phía sau là dữ liệu nối với nhau bằng các quan hệ rõ nghĩa. Bài này giải thích đơn vị dữ liệu nhỏ nhất, cách rút ra kết luận từ dữ kiện và vai trò của ontology. Đây là nền tảng để bài tiếp theo bàn sâu hơn về sức mạnh của kết nối và gốc lý thuyết đồ thị.

## 2. Mục tiêu học tập

- [ ] Giải thích đồ thị tri thức qua bộ ba chủ thể–quan hệ–đối tượng.
- [ ] Phân biệt dữ kiện được lưu với tri thức được suy diễn, đồng thời nêu giới hạn của luật suy diễn.
- [ ] Mô tả vai trò của ontology, lớp, quy tắc quan hệ và phân cấp.
- [ ] Vận dụng một số bộ ba và quy tắc để kiểm tra phát biểu mới.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Đồ thị tri thức là gì và dùng để làm gì](./01-do-thi-tri-thuc-la-gi-va-dung-de-lam-gi.md). Hãy nhớ hai ý: một thực thể là đối tượng được nhận diện trong dữ liệu; một kết nối biểu thị ý nghĩa giữa các thực thể hoặc giữa thực thể với giá trị. Bài này vẫn giải thích lại cấu trúc đủ để tự học độc lập.

## 4. Thử đoán trước

1. Nếu một ứng dụng vẽ các chấm màu và đường nối, phần nào mới là đồ thị tri thức: hình vẽ hay dữ liệu phía sau?
2. Khi một quan hệ có hướng, đổi chỗ hai đầu mút có luôn giữ nguyên nghĩa không?
3. Một ontology giúp kiểm soát điều gì khi nhiều người cùng bổ sung dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Định nghĩa đồ thị tri thức

**Knowledge graph** (đồ thị tri thức) là mạng lưới các sự kiện (**facts**) được nối bằng những quan hệ có định nghĩa rõ ràng, để hệ thống có thể truy vấn và suy diễn kiến thức mới. Trong phạm vi khóa học này, “graph” và “knowledge graph” được dùng thay thế nhau. Trong thực tế, từ “graph” có thể chỉ một cấu trúc đồ thị nói chung, nên cần xem ngữ cảnh để biết nó có mang ý nghĩa tri thức hay không.

Ứng dụng web có thể đọc cấu trúc dữ liệu đó, vẽ thực thể thành nút và quan hệ thành đường nối. Người dùng nhấn vào một chấm màu để xem Churchill, các mốc ngày sinh và ngày mất, người liên quan hay sự kiện. Màn hình làm dữ liệu dễ tiếp cận; nó không tự tạo ra ý nghĩa nếu nhãn quan hệ và dữ liệu phía sau không rõ ràng.

### 5.2. Bộ ba là đơn vị phát biểu

Một **triple** (bộ ba) hay **statement** (phát biểu) gồm ba thành phần:

- **Subject** (chủ thể): thực thể bắt đầu phát biểu.
- **Predicate** (quan hệ): nhãn cạnh nói hai đầu liên hệ như thế nào.
- **Object** (đối tượng): thực thể hoặc giá trị ở đầu còn lại.

Ví dụ: `Winston Churchill — related person → Elizabeth II`. Churchill là chủ thể, `related person` là quan hệ, Elizabeth II là đối tượng. Mũi tên biểu thị chiều đọc của phát biểu. Nhiều bộ ba ghép lại tạo thành một mạng lưới lớn, đôi khi được hình dung như một cấu trúc nhiều tầng phức tạp.

### 5.3. Quan hệ mang ý nghĩa

Một **relation** (quan hệ) không chỉ là đường kẻ trang trí. Nhãn của nó giúp người đọc hiểu phát biểu; hướng cho biết chiều đọc; và các thuộc tính quy định cách sử dụng. Chẳng hạn, quan hệ đối xứng cho phép đảo chiều mà vẫn đúng theo quy tắc. Quan hệ phản xạ cho biết một thực thể có quan hệ đó với chính nó. Không phải quan hệ nào cũng có các thuộc tính này.

Khi thêm phát biểu như ngày sinh, ngày mất hoặc một sự kiện liên quan, ta bổ sung mô tả về thực thể. Mạng các liên kết có nghĩa như vậy còn được gọi là **semantic graph** (đồ thị ngữ nghĩa): ý nghĩa của mỗi thực thể hiện ra qua các mối liên hệ của nó.

### 5.4. Suy diễn từ dữ kiện và quy tắc

**Inference** (suy diễn) là quá trình áp dụng luật và thuộc tính quan hệ lên các dữ kiện để rút ra kết luận. Nếu `related person` được khai báo đối xứng và đồ thị có `Winston Churchill —related person→ Elizabeth II`, hệ thống có thể suy ra chiều ngược lại.

Một ví dụ khác dùng hai phát biểu `Winston Churchill —enemy_of→ Adolf Hitler` và `Charles de Gaulle —enemy_of→ Adolf Hitler`. Nếu mô hình định nghĩa rõ quy tắc “kẻ thù của kẻ thù là bạn”, hệ thống có thể suy ra Churchill là bạn của de Gaulle; nếu `friend_of` đối xứng, có thể suy ra chiều ngược lại nữa. Đây chỉ là minh họa cho luật suy diễn. Trong đời thực, quan hệ thù địch với cùng một người không đủ để kết luận hai người là bạn. Luật cần được đánh giá xem có hợp lý trong lĩnh vực đang mô hình hóa hay không.

### 5.5. Ontology tổ chức đồ thị

**Ontology** (luận thể) là bản thiết kế khái niệm và quy tắc cho đồ thị tri thức. Ontology có thể xác định lớp như `Person` (Người) và `Event` (Sự kiện), quy định quan hệ nào nối loại đối tượng nào, và thiết lập cây phân cấp khi phù hợp. Ví dụ, nếu `related person` chỉ nối người với người, một phát biểu nối người với một sự kiện qua quan hệ này có thể bị đánh dấu là không hợp lệ.

Không phải đồ thị nào cũng cần ontology phức tạp. Tuy nhiên, khi yêu cầu quản trị dữ liệu cao, ontology giúp bảo đảm dữ liệu nhất quán, hỗ trợ tái sử dụng và giúp các nhóm chia sẻ cùng cách hiểu về thuật ngữ.

| Thành phần | Câu hỏi nó trả lời | Ví dụ |
|---|---|---|
| Bộ ba | Ai/cái gì có quan hệ nào với ai/cái gì? | Churchill —related person→ Elizabeth II |
| Thuộc tính quan hệ | Quan hệ được phép suy ra hoặc dùng ra sao? | `related person` đối xứng |
| Ontology | Có những lớp và quy tắc nào? | `Person`, `Event`, quan hệ người–người |
| Giao diện | Dữ liệu được trình bày thế nào? | Nút và đường nối trên màn hình |

### 5.6. Một số tác vụ dựa trên đồ thị

**Classification** (phân loại) có thể nhóm người dùng thành nhóm quan tâm ẩm thực, chẳng hạn “foodies”, dựa trên thói quen ăn uống đã mô hình hóa. **Path query** (truy vấn đường đi) tìm chuỗi kết nối giữa các nút, như kết nối bậc hai trên LinkedIn: người A biết người B, người B biết người C. **Entity resolution** (giải quyết thực thể) xác định liệu các bản ghi từ nhiều hệ thống có cùng chỉ một người hay không, dựa trên tín hiệu như email hoặc địa chỉ. Các kết quả này có thể hỗ trợ phân tích và ra quyết định, nhưng chất lượng phụ thuộc vào dữ liệu, quy tắc và cách định danh.

## 6. Giải thích chi tiết

### Từ màn hình về mô hình dữ liệu

Hãy tách ba lớp thường bị trộn lẫn. Dữ liệu là các phát biểu lưu trong hệ thống. Mô hình quy định ý nghĩa và cách nối các phát biểu. Giao diện lấy dữ liệu để vẽ hoặc trình bày. Vì vậy, bấm vào nút Churchill rồi thấy ngày sinh không có nghĩa ngày sinh “nằm trong nút”; nó có thể được lưu như một phát biểu riêng nối Churchill với một giá trị ngày tháng.

### Tường minh không có nghĩa là luôn đúng

Quan hệ tường minh cho người và máy biết một phát biểu đang nói gì. Nhưng nhãn rõ không bảo đảm dữ kiện chính xác. Nếu dữ liệu đầu vào sai, suy diễn có thể tạo ra kết luận sai theo cách rất nhất quán. Một quan hệ cũng có thể có nhiều sắc thái: “liên quan” quá rộng có thể hữu ích để duyệt thông tin, nhưng yếu để suy ra quan hệ cụ thể.

> [!TIP] Kiểm tra chiều đọc
> Đọc bộ ba thành một câu tiếng Việt trước khi truy vấn. Nếu đổi chủ thể và đối tượng làm câu đổi nghĩa, đừng đảo cạnh trừ khi mô hình cho phép.

### Chọn luật suy diễn cẩn thận

Luật đối xứng có cấu trúc rõ: khi cạnh A→B thuộc loại đối xứng, ta có thể thêm kết luận B→A. Quan hệ phản xạ là một quy tắc khác: mỗi thực thể trong phạm vi áp dụng liên hệ với chính nó. Các thuộc tính này phải được khai báo đúng cho loại quan hệ; không thể tự áp dụng cho mọi đường nối.

Các luật theo ngữ nghĩa đời thường có thể mong manh hơn. Quy tắc “kẻ thù của kẻ thù là bạn” bỏ qua nhiều bối cảnh, mức độ và trường hợp ngoại lệ. Dùng nó trong ví dụ học tập giúp thấy suy diễn hoạt động ra sao, nhưng không nên xem kết luận đó là sự thật phổ quát. Hệ thống tạo ra kết luận hợp lệ theo luật đã chọn, chứ không tự biết luật có đúng ngoài đời hay không.

> [!WARNING] Luật không thay sự thật
> Kết luận suy diễn nên được phân biệt với dữ kiện quan sát hoặc được xác nhận trực tiếp. Hãy lưu dấu quy tắc và các dữ kiện làm căn cứ nếu ứng dụng cần giải thích kết quả.

### Ontology là hợp đồng chung

Ontology giảm cách hiểu tùy tiện. Nếu một nhóm dùng `Person` cho con người, nhóm khác dùng cùng nhãn cho cả tổ chức, dữ liệu sẽ khó kết hợp. Quy tắc miền và miền giá trị của quan hệ (loại ở hai đầu) giúp phát hiện phát biểu sai kiểu. Taxonomy (cây phân cấp) có thể biểu diễn các lớp rộng và hẹp, nhưng không phải bài toán nào cũng cần phân cấp.

> [!NOTE] Phạm vi ontology
> Ontology định hướng cách tổ chức và kiểm soát chất lượng; nó không tự điền dữ kiện còn thiếu và cũng không bảo đảm mọi phát biểu được nhập là chính xác.

## 7. Ví dụ minh họa

Giả sử một thư viện xây dựng đồ thị đơn giản về người và sự kiện.

1. Thư viện ghi `Mai —tham_dự→ Hội thảo A`. Mai là chủ thể, `tham_dự` là quan hệ, Hội thảo A là đối tượng. Phát biểu này mô tả một sự kiện cụ thể.
2. Thư viện thêm lớp `Person` và `Event`, rồi quy định `tham_dự` nối `Person` với `Event`. Đây là phần ontology kiểm soát kiểu dữ liệu.
3. Một người nhập `Hội thảo A —tham_dự→ Mai`. Câu này đảo chiều, nên không khớp cách định nghĩa quan hệ. Hệ thống có thể cảnh báo thay vì âm thầm coi hai chiều giống nhau.
4. Thư viện có thêm `Mai —đồng_nghiệp→ An`. Nếu ontology khai báo `đồng_nghiệp` đối xứng, hệ thống suy ra `An —đồng_nghiệp→ Mai`.
5. Nếu truy vấn đường đi tìm người cách Mai hai cạnh, hệ thống có thể tìm Mai → An → một người khác, tùy các quan hệ được phép đi theo. Kết quả cho biết có đường nối trong dữ liệu, không nhất thiết chứng minh họ thân thiết hay có quan hệ ngoài đời.

Ví dụ cho thấy bộ ba lưu phát biểu, ontology đặt quy tắc, còn suy diễn áp dụng quy tắc lên dữ kiện. Ba phần phối hợp nhưng không thay thế nhau.

## 8. Thực hành

Tự mô hình hóa ba phát biểu về một câu lạc bộ đọc sách: Lan tham gia Câu lạc bộ Mây; Bình cũng tham gia Câu lạc bộ Mây; Lan và Bình là thành viên. Sau đó xác định liệu có thể suy ra quan hệ đối xứng nào không. Hãy ghi rõ giả định cần thêm.

- [ ] Viết mỗi phát biểu thành chủ thể, quan hệ và đối tượng.
- [ ] Đề xuất hai lớp và một quy tắc miền/miền giá trị.
- [ ] Chỉ ra dữ kiện nào được lưu trực tiếp.
- [ ] Nêu một kết luận chỉ suy ra được nếu có luật bổ sung.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ba bộ ba có thể là `Lan —tham_gia→ Câu lạc bộ Mây`, `Bình —tham_gia→ Câu lạc bộ Mây` và `Lan —là_thành_viên→ Câu lạc bộ Mây` nếu muốn biểu diễn riêng phát biểu thành viên. Có thể dùng lớp `Person` và `Club`, với quy tắc `tham_gia` nối `Person` tới `Club`. Hai người cùng tham gia một câu lạc bộ không tự động chứng minh họ là bạn hay đồng nghiệp. Muốn suy ra một quan hệ giữa họ, cần định nghĩa luật như “cùng tham gia câu lạc bộ thì là thành viên cùng câu lạc bộ”; luật đó chỉ hỗ trợ kết luận theo nghĩa được định nghĩa, không chứng minh quan hệ xã hội sâu hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm nút trên giao diện với dữ liệu** — nút là cách vẽ; phát biểu và quan hệ nằm trong cấu trúc dữ liệu phía sau.
- **Nhầm chiều quan hệ với quan hệ đối xứng** — mũi tên có hướng; chỉ đảo chiều khi thuộc tính hoặc luật cho phép.
- **Nhầm suy diễn với dữ kiện trực tiếp** — suy diễn là kết luận từ luật và dữ kiện, cần được phân biệt với phát biểu được lưu hoặc xác nhận.
- **Nhầm ontology với toàn bộ đồ thị** — ontology là khung lớp và quy tắc; các phát biểu cụ thể vẫn là nội dung của đồ thị.

## 10. Giải thích bằng lời của bạn

1. Vì sao một bộ ba có thể được đọc thành một phát biểu?
2. Hãy giải thích bằng lời quan hệ có hướng khác gì quan hệ đối xứng.
3. Một ontology có thể giúp phát hiện lỗi dữ liệu nào?
4. Vì sao kết luận từ luật “kẻ thù của kẻ thù là bạn” cần được xem xét thận trọng?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bộ ba `Winston Churchill —related person→ Elizabeth II`, thành phần `related person` có vai trò gì?

A. Chủ thể bắt đầu phát biểu  
B. Quan hệ mang nhãn nối hai đầu  
C. Đối tượng ở cuối phát biểu  
D. Lớp ontology chứa cả hai người  

**Đáp án:** B. **Giải thích:** `related person` là quan hệ. Churchill là chủ thể, Elizabeth II là đối tượng; lớp ontology là một phần quy tắc mô hình, không phải thành phần của bộ ba này.

### Câu 2

Khi nào có thể suy ra chiều ngược `Elizabeth II —related person→ Winston Churchill` từ phát biểu ban đầu?

A. Khi quan hệ được khai báo đối xứng  
B. Khi hai thực thể đều là người nổi tiếng  
C. Khi giao diện vẽ cạnh bằng đường liền  
D. Khi ontology có bất kỳ một lớp nào  

**Đáp án:** A. **Giải thích:** Tính đối xứng cho phép đảo chiều theo quy tắc. Độ nổi tiếng, kiểu hiển thị hay sự tồn tại của một lớp bất kỳ không đủ để suy ra quan hệ ngược.

### Câu 3

Ontology thường bao gồm những thành phần nào? (chọn nhiều)

A. Các lớp như `Person` và `Event`  
B. Quy tắc quan hệ nối những loại đối tượng nào  
C. Mọi giao diện và màu nút của ứng dụng  
D. Cây phân cấp khi bài toán cần  

**Đáp án:** A, B, D. **Giải thích:** Ontology mô tả lớp, quy tắc quan hệ và có thể có phân cấp. Màu nút thuộc cách trình bày giao diện, không phải thành phần cốt lõi của ontology.

### Câu 4

Đúng hay sai: Nếu quan hệ có nhãn rõ ràng thì mọi phát biểu sử dụng quan hệ đó chắc chắn đúng trong thực tế.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhãn rõ giúp hiểu ý nghĩa, nhưng không xác nhận tính chính xác của dữ kiện. Phát biểu vẫn có thể bị nhập sai hoặc dựa trên nguồn không đáng tin.

### Câu 5

Tác vụ nào nhằm xác định các bản ghi từ nhiều hệ thống có thể chỉ cùng một người?

A. Truy vấn đường đi  
B. Phân loại  
C. Giải quyết thực thể  
D. Vẽ đồ thị ngữ nghĩa  

**Đáp án:** C. **Giải thích:** Giải quyết thực thể đối chiếu bản ghi, có thể dùng tín hiệu như email hoặc địa chỉ. Truy vấn đường đi tìm chuỗi kết nối; phân loại nhóm đối tượng.

### Câu 6

Vì sao kết luận “Winston Churchill là bạn của Charles de Gaulle” từ hai cạnh kẻ thù chung cần được thận trọng?

A. Vì bộ ba không thể có người làm chủ thể  
B. Vì mọi quan hệ có hướng đều không dùng được trong suy diễn  
C. Vì ontology không thể chứa luật suy diễn  
D. Vì luật đó là giả định và có thể không đúng trong mọi bối cảnh  

**Đáp án:** D. **Giải thích:** Hệ thống suy ra kết luận khi luật đã được định nghĩa, nhưng điều đó không làm luật trở thành chân lý phổ quát. Các lựa chọn khác mâu thuẫn với cách biểu diễn và suy diễn thông thường.

### Câu 7

Nêu sự khác nhau giữa dữ kiện trực tiếp và kết luận suy diễn trong đồ thị tri thức.

**Đáp án:** Dữ kiện trực tiếp là phát biểu được lưu hoặc xác nhận trong đồ thị. Kết luận suy diễn được rút ra khi áp dụng luật và thuộc tính quan hệ lên các dữ kiện đó, nên cần biết căn cứ và giả định của luật.

## 12. Tóm tắt kiến thức

- Đồ thị tri thức là mạng các sự kiện nối bằng quan hệ có nghĩa và có thể hỗ trợ suy diễn.
- Bộ ba chủ thể–quan hệ–đối tượng là đơn vị phát biểu cơ bản.
- Quan hệ có nhãn, hướng và có thể có thuộc tính như đối xứng hoặc phản xạ.
- Suy diễn tạo kết luận theo luật; kết luận chỉ đáng tin khi dữ kiện và luật phù hợp.
- Ontology đặt lớp, quy tắc quan hệ và có thể cả phân cấp để giữ tính nhất quán và hỗ trợ chia sẻ ý nghĩa.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Đồ thị tri thức (Knowledge Graph) nhập môn.
- RDF và mô hình dữ liệu bộ ba.
- Ontology và taxonomy trong biểu diễn tri thức.

## 14. Bài học tiếp theo

Đọc [Vì sao kết nối quan trọng và gốc lý thuyết đồ thị](./03-vi-sao-ket-noi-quan-trong-va-goc-ly-thuyet-do-thi.md) để hiểu vì sao cấu trúc kết nối giúp trả lời câu hỏi mà từng dữ kiện riêng lẻ không thể hiện.
