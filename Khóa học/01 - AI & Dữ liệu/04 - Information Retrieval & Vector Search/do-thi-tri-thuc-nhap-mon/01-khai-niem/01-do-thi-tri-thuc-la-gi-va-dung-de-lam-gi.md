---
id: "kg--01"
title: "Đồ thị tri thức là gì và dùng để làm gì"
description: "Giải thích cấu trúc bộ ba của đồ thị tri thức, phân biệt thực thể với quan hệ và vận dụng chúng để mô tả một gợi ý có thể giải thích."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["knowledge-graph", "do-thi-tri-thuc", "thuc-the", "he-thong-goi-y"]
objectives:
  - "Giải thích đồ thị tri thức và cấu trúc bộ ba (h, r, t)."
  - "Phân biệt tập thực thể E với tập quan hệ R và diễn giải hướng của quan hệ."
  - "So sánh lợi ích và giới hạn của đồ thị tri thức trong hệ thống gợi ý."
  - "Vận dụng bộ ba để mô hình hóa một gợi ý sách và nêu căn cứ giải thích."
prerequisites:
  - "Khuyến nghị biết khái niệm cơ sở dữ liệu cơ bản"
assessment: true
---

# Đồ thị tri thức là gì và dùng để làm gì

> [!SUMMARY] Tóm tắt nhanh
> Đồ thị tri thức biểu diễn đối tượng và mối quan hệ giữa chúng bằng các bộ ba có hướng. Cách biểu diễn này giúp máy truy vấn các kết nối, mở rộng thông tin và giải thích một số gợi ý dựa trên căn cứ cụ thể.

## 1. Tổng quan

Một ứng dụng thường lưu nhiều mẩu thông tin: tên người, sản phẩm, thể loại, tác giả hoặc địa điểm. Nếu các mẩu này chỉ nằm riêng lẻ, máy khó trả lời câu hỏi cần nối nhiều dữ kiện. Đồ thị tri thức tổ chức dữ kiện thành các thực thể và quan hệ để những kết nối có ý nghĩa trở nên rõ ràng. Đây là bài đầu của khóa; bài này giới thiệu khái niệm và công dụng, còn định nghĩa hình thức, suy diễn và ontology được học trong “Định nghĩa, suy diễn và ontology”.

## 2. Mục tiêu học tập

- [ ] Giải thích đồ thị tri thức và cấu trúc bộ ba (h, r, t).
- [ ] Phân biệt tập thực thể E với tập quan hệ R và diễn giải hướng của quan hệ.
- [ ] So sánh lợi ích và giới hạn của đồ thị tri thức trong hệ thống gợi ý.
- [ ] Vận dụng bộ ba để mô hình hóa một gợi ý sách và nêu căn cứ giải thích.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết khái niệm cơ sở dữ liệu cơ bản, chẳng hạn dữ liệu có thể được lưu thành các bản ghi và trường; tuy vậy, phần giải thích dưới đây đủ để học độc lập.

Hai khái niệm cần nhớ:

- **Thực thể (entity)** là một đối tượng có thể nhận diện trong miền đang mô tả, như một người, bộ phim, cuốn sách hay địa điểm.
- **Quan hệ (relation)** là cách nói rõ hai thực thể liên hệ với nhau như thế nào, chẳng hạn “là tác giả của” hoặc “thuộc thể loại”.

## 4. Thử đoán trước

1. Nếu chỉ biết tên hai cuốn sách mà không biết chúng liên quan ra sao, hệ thống có thể giải thích vì sao nên đọc cuốn này sau cuốn kia không?
2. Trong phát biểu “Peter Jackson đạo diễn Chúa tể những chiếc nhẫn”, phần nào là quan hệ?
3. Vì sao đổi chiều một quan hệ có thể làm câu diễn đạt dễ hiểu hơn?

## 5. Kiến thức cốt lõi

### 5.1. Đồ thị tri thức là cách biểu diễn kết nối

**Đồ thị tri thức (Knowledge Graph, KG)** là mô hình biểu diễn các đối tượng trong một miền và mối quan hệ giữa chúng. “Đồ thị” nhấn mạnh các điểm và liên kết; “tri thức” nhấn mạnh rằng liên kết mang ý nghĩa, không chỉ là đường nối tùy ý.

Hãy hình dung một bản đồ: các địa điểm là điểm, đường đi là liên kết. Trong đồ thị tri thức, điểm là thực thể, còn liên kết được đặt tên theo quan hệ. Vì thế, máy có thể phân biệt “A là tác giả của B” với “A xuất bản B”, dù cả hai cùng nối A và B.

### 5.2. Bộ ba gồm đầu, quan hệ và đuôi

Một phát biểu cơ bản được viết thành **bộ ba (triplet)**:

$$(h, r, t)$$

Trong đó:

- $h$ là thực thể đầu (**head**).
- $r$ là quan hệ (**relation**).
- $t$ là thực thể đuôi (**tail**).

Ví dụ: `(Peter Jackson, isDirectorOf, Lord of the Rings)` diễn đạt rằng Peter Jackson là đạo diễn của phim *Chúa tể những chiếc nhẫn*. Tên quan hệ `isDirectorOf` cho biết ý nghĩa liên kết, còn vị trí đầu và đuôi cho biết quan hệ đang hướng từ ai tới đối tượng nào.

### 5.3. Tập thực thể và tập quan hệ

Có thể ký hiệu tập các thực thể là $E$ và tập các quan hệ là $R$. Trong một đồ thị nhỏ về sách, $E$ có thể gồm “Mây qua núi”, “An” và “Khoa học viễn tưởng”; $R$ có thể gồm `được viết bởi` và `thuộc thể loại`.

Một bộ ba hợp lệ có dạng $(h,r,t)$ với hai đầu mút là thực thể và phần giữa là quan hệ. Mỗi thực thể có thể xuất hiện trong nhiều bộ ba. Nhờ vậy, một cuốn sách có thể nối với tác giả, nhà xuất bản, thể loại và sách cùng series mà không cần nhét toàn bộ ý nghĩa vào một tên gọi dài.

### 5.4. Quan hệ có hướng

Quan hệ thường có hướng. “Peter Jackson là đạo diễn của phim” và “phim được đạo diễn bởi Peter Jackson” mô tả cùng một sự kiện theo hai cách nhìn. Tên quan hệ thuận có thể là `isDirectorOf`; tên quan hệ ngược có thể là `isDirectedBy`.

| Cách diễn đạt | Bộ ba minh họa | Cách đọc |
|---|---|---|
| Quan hệ thuận | (Peter Jackson, isDirectorOf, Lord of the Rings) | Peter Jackson đạo diễn phim |
| Quan hệ ngược | (Lord of the Rings, isDirectedBy, Peter Jackson) | Phim được đạo diễn bởi Peter Jackson |

Khi dùng cả hai hướng, hệ thống thuận tiện hơn nếu câu hỏi bắt đầu từ người hoặc từ bộ phim. Tuy nhiên, quan hệ ngược không tự động có mặt trong mọi đồ thị. Người thiết kế cần lưu nó, hoặc hệ thống cần có quy tắc truy vấn để đi ngược cạnh. Hai tên quan hệ ngược cũng phải được xác định nhất quán để không tạo ra dữ kiện mâu thuẫn.

### 5.5. Đồ thị tri thức hỗ trợ hệ thống gợi ý

**Hệ thống gợi ý (recommendation system)** chọn hoặc xếp hạng sản phẩm, nội dung hay dịch vụ có thể phù hợp với người dùng. Nếu hệ thống biết các kết nối giữa sách, tác giả, thể loại, nhà xuất bản và series, nó có thể dùng thông tin phụ trợ để tìm ứng viên ngoài những gì người dùng đã chọn trực tiếp.

Ví dụ minh họa: người đọc thích một cuốn thuộc thể loại trinh thám. Hệ thống có thể tìm những sách khác cùng thể loại, cùng tác giả, cùng nhà xuất bản hoặc cùng series. Các mối liên hệ này tạo căn cứ để đưa ra đề xuất chính xác hơn theo thông tin mà hệ thống có, đồng thời cho phép giải thích lý do đề xuất rõ ràng hơn.

### 5.6. Lợi ích và phạm vi

| Lợi ích | Ý nghĩa thực tế |
|---|---|
| Dễ hiểu | Bộ ba làm rõ đối tượng nào nối với đối tượng nào bằng quan hệ gì. |
| Giải thích được | Hệ thống có thể trình bày đường kết nối làm căn cứ cho một gợi ý. |
| Dễ mở rộng | Có thể thêm thực thể và quan hệ mới khi miền dữ liệu phát triển. |
| Hỗ trợ suy luận | Có thể truy ngược kết nối hoặc suy ra thông tin mới khi có quy tắc phù hợp. |

Khả năng suy luận không có nghĩa là mọi liên hệ đều tự sinh ra. Dữ kiện phải có, và quy tắc phải được xác định. Các bài sau sẽ phân tích sâu hơn về suy diễn, cấu trúc lược đồ và công nghệ lưu trữ.

## 6. Giải thích chi tiết

### Từ dữ kiện rời rạc đến câu trả lời có căn cứ

Giả sử cửa hàng có danh sách sách và một bảng khác ghi thể loại. Nếu hệ thống chỉ lưu hai danh sách mà không nối chúng, việc tìm sách cùng thể loại đòi hỏi một phép liên kết giữa dữ liệu. Đồ thị tri thức làm quan hệ đó thành dữ kiện có tên: sách A `thuộc thể loại` trinh thám. Từ đây, truy vấn có thể tìm các sách khác có cùng thể loại.

Một gợi ý tốt thường cần hơn một thuộc tính. Nếu người dùng thích sách của tác giả An, hệ thống có thể đi theo quan hệ `được viết bởi` để tìm sách cùng tác giả. Nếu họ thích một thể loại, hệ thống có thể tìm sách khác nối với thể loại đó. Kết nối cũng mở ra cách kết hợp căn cứ: một cuốn sách có thể cùng tác giả và cùng thể loại với cuốn người đọc đã chọn.

> [!TIP] Lần theo căn cứ
> Khi giải thích một gợi ý, hãy nêu đường kết nối cụ thể: sách người đọc thích → tác giả → sách được đề xuất. Cách này giúp phân biệt căn cứ dữ liệu với một lời giải thích chung chung.

### Giải thích được không đồng nghĩa với chắc chắn phù hợp

Đồ thị có thể cho biết một cuốn sách được gợi ý vì cùng tác giả hoặc cùng series. Điều đó làm căn cứ dễ đọc hơn, nhưng không chứng minh người dùng chắc chắn sẽ thích sách ấy. Dữ liệu có thể thiếu, lỗi thời hoặc gán sai; một quan hệ có thật cũng chưa chắc đủ để dự đoán sở thích cá nhân.

> [!WARNING] Căn cứ chưa đủ
> Quan hệ “cùng nhà xuất bản” chỉ cho biết hai sách có điểm nối này. Nó không tự chứng minh hai sách cùng chất lượng, chủ đề hay mức độ phù hợp với một độc giả.

### Mở rộng cần có kỷ luật

Thêm thực thể mới thường trực quan, nhưng thêm nhiều tên quan hệ gần giống nhau có thể làm dữ liệu khó dùng. Chẳng hạn `tác giả`, `được viết bởi` và `sáng tác` có thể bị dùng lẫn nếu không thống nhất. Khi thiết kế một đồ thị, cần chọn cách gọi rõ ràng và giữ chiều quan hệ nhất quán. Phần này mới giới thiệu ý tưởng; ontology và schema sẽ được trình bày ở “Định nghĩa, suy diễn và ontology” và các bài công nghệ.

## 7. Ví dụ minh họa

Giả sử một thư viện số muốn giới thiệu sách cho người đọc đang xem *Bí ẩn bên sông*. Thư viện đã biết sách này do An viết, thuộc thể loại trinh thám; cuốn *Căn phòng cuối hành lang* cũng do An viết và thuộc thể loại trinh thám.

**Bước 1: Xác định thực thể.** Ta đưa hai cuốn sách, tác giả An và thể loại trinh thám vào $E$. Đây là các đối tượng có thể nhắc tới riêng biệt.

**Bước 2: Chọn quan hệ.** Ta dùng `được viết bởi` để nối sách với tác giả, và `thuộc thể loại` để nối sách với thể loại. Tên quan hệ diễn tả rõ ý nghĩa mỗi cạnh.

**Bước 3: Viết bộ ba.**

- (Bí ẩn bên sông, được viết bởi, An)
- (Bí ẩn bên sông, thuộc thể loại, trinh thám)
- (Căn phòng cuối hành lang, được viết bởi, An)
- (Căn phòng cuối hành lang, thuộc thể loại, trinh thám)

**Bước 4: Tạo gợi ý và nêu lý do.** Hệ thống có thể đề xuất *Căn phòng cuối hành lang* vì sách này cùng tác giả và cùng thể loại với cuốn đang xem. Lý do dựa trên các kết nối đã lưu, không phải khẳng định chắc chắn người đọc sẽ thích.

## 8. Thực hành

**Đề bài:** Giả sử một ứng dụng đọc sách muốn gợi ý *Vườn sao* cho người đã đọc *Thành phố mưa*. Ứng dụng biết *Thành phố mưa* do Bình viết, thuộc thể loại giả tưởng; *Vườn sao* cũng do Bình viết và thuộc thể loại giả tưởng. Hãy liệt kê thực thể, quan hệ, viết bốn bộ ba và tạo một câu giải thích gợi ý.

- [ ] Ghi đủ các thực thể gồm hai sách, Bình và thể loại giả tưởng.
- [ ] Chọn quan hệ có tên dễ hiểu và giữ cùng chiều trong các bộ ba.
- [ ] Viết đủ bốn bộ ba.
- [ ] Nêu căn cứ gợi ý mà không khẳng định chắc chắn sở thích người đọc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thực thể: *Thành phố mưa*, *Vườn sao*, Bình, giả tưởng.

Quan hệ: `được viết bởi` và `thuộc thể loại`.

- (Thành phố mưa, được viết bởi, Bình)
- (Thành phố mưa, thuộc thể loại, giả tưởng)
- (Vườn sao, được viết bởi, Bình)
- (Vườn sao, thuộc thể loại, giả tưởng)

Có thể gợi ý *Vườn sao* vì sách này cùng tác giả và cùng thể loại với *Thành phố mưa*. Đây là căn cứ từ dữ liệu, không đảm bảo người đọc sẽ thích.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thực thể với quan hệ** — “An” là một thực thể; “được viết bởi” là quan hệ nối sách với An.
- **Nhầm quan hệ thuận với quan hệ ngược** — `(An, viết, sách)` và `(sách, được viết bởi, An)` có thể nói cùng sự kiện nếu quy ước tên quan hệ nhất quán; không đảo đầu mút mà giữ nguyên ý nghĩa một cách tùy tiện.
- **Nhầm đồ thị với danh sách thuộc tính** — các trường riêng lẻ lưu đặc điểm, còn đồ thị nhấn mạnh quan hệ giữa các đối tượng; hai cách có thể cùng được dùng.
- **Nhầm gợi ý có giải thích với bảo đảm phù hợp** — đường kết nối cho biết căn cứ hệ thống đã dùng, không chứng minh dự đoán đúng với mọi người.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân câu trả lời cho bốn gợi ý sau:

1. Bạn sẽ giải thích đồ thị tri thức cho một người bạn bằng ví dụ nào?
2. Trong bộ ba $(h,r,t)$, mỗi vị trí đảm nhiệm vai trò gì?
3. Vì sao một quan hệ có thể được diễn đạt theo hướng thuận và hướng ngược?
4. Nêu một gợi ý sách có thể giải thích bằng tác giả, thể loại, nhà xuất bản hoặc series.

## 11. Câu hỏi ôn tập

### Câu 1

Trong bộ ba `(Peter Jackson, isDirectorOf, Lord of the Rings)`, `isDirectorOf` là gì?

A. Một quan hệ mô tả cách hai thực thể liên hệ  
B. Thực thể đầu, tức một người  
C. Thực thể đuôi, tức một bộ phim  
D. Toàn bộ đồ thị tri thức đã lưu  

**Đáp án:** A. **Giải thích:** `isDirectorOf` là quan hệ; Peter Jackson và Lord of the Rings là hai thực thể, còn bộ ba là một phát biểu trong đồ thị.

### Câu 2

Ký hiệu nào chỉ tập hợp các quan hệ trong mô hình được giới thiệu ở bài này?

A. $h$  
B. $R$  
C. $E$  
D. $t$  

**Đáp án:** B. **Giải thích:** $R$ là tập quan hệ; $E$ là tập thực thể, còn $h$ và $t$ là đầu và đuôi của một bộ ba.

### Câu 3

Điều gì mô tả đúng nhất lợi ích của bộ ba?

A. Nó bảo đảm mọi gợi ý đều hợp sở thích  
B. Nó loại bỏ nhu cầu kiểm tra dữ liệu  
C. Nó ghi rõ hai thực thể nối với nhau bằng quan hệ nào  
D. Nó tự tạo thêm quan hệ khi dữ kiện còn thiếu  

**Đáp án:** C. **Giải thích:** Bộ ba làm rõ hai đầu mút và ý nghĩa liên kết; nó không tự bảo đảm gợi ý, kiểm tra chất lượng hay tạo dữ kiện thiếu.

### Câu 4

Một ứng dụng sách muốn giải thích gợi ý dựa trên tác giả, thể loại, nhà xuất bản và sách cùng series. Chọn những loại dữ kiện có thể tạo căn cứ (chọn nhiều).

A. Sách được viết bởi một tác giả  
B. Hai sách thuộc cùng thể loại  
C. Tên nút được chọn ngẫu nhiên mà không biểu diễn dữ kiện  
D. Sách thuộc cùng series  

**Đáp án:** A, B, D. **Giải thích:** Tác giả, thể loại và series đều có thể biểu diễn bằng quan hệ để làm căn cứ; tên nút ngẫu nhiên không mô tả mối liên hệ có ý nghĩa.

### Câu 5

Đúng hay sai: Nếu hệ thống lưu quan hệ thuận thì mọi đồ thị tri thức đều tự động có sẵn quan hệ ngược để truy vấn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quan hệ ngược có thể cần được lưu riêng hoặc được xử lý bằng quy tắc truy vấn; nó không tự động có trong mọi đồ thị.

### Câu 6

Một gợi ý có căn cứ trong đồ thị tri thức có chứng minh chắc chắn người dùng sẽ thích sản phẩm đó không?

A. Có, vì dữ liệu dạng đồ thị luôn đúng  
B. Có, nếu sản phẩm nối với ít nhất một thực thể  
C. Không, vì quan hệ chỉ có thể dùng để trình bày  
D. Không, vì căn cứ kết nối không bảo đảm sở thích cá nhân  

**Đáp án:** D. **Giải thích:** Kết nối có thể làm rõ vì sao gợi ý được tạo ra, nhưng dữ liệu có thể thiếu hoặc không đại diện đầy đủ cho sở thích người dùng.

### Câu 7

Hãy nêu một trường hợp đồ thị tri thức giúp giải thích gợi ý sách và nói rõ quan hệ nào làm căn cứ.  
**Đáp án:** Nếu sách người đọc đã chọn và sách được đề xuất đều nối với cùng một tác giả qua quan hệ “được viết bởi”, hệ thống có thể giải thích gợi ý dựa trên việc chúng cùng tác giả. Căn cứ này không bảo đảm hai cuốn đều hợp sở thích của người đọc.

## 12. Tóm tắt kiến thức

- Đồ thị tri thức biểu diễn đối tượng và quan hệ có ý nghĩa giữa chúng.
- Một bộ ba $(h,r,t)$ gồm thực thể đầu, quan hệ và thực thể đuôi.
- $E$ là tập thực thể; $R$ là tập quan hệ.
- Quan hệ có hướng; quan hệ ngược có thể giúp truy vấn từ góc nhìn khác.
- Trong hệ thống gợi ý, kết nối có thể hỗ trợ chọn ứng viên và giải thích căn cứ, nhưng không bảo đảm sở thích hay độ đúng của dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Đồ thị tri thức (Knowledge Graph) nhập môn”.
- Knowledge Graphs
- RDF Triples
- Recommendation Systems

## 14. Bài học tiếp theo

Tiếp tục với [Định nghĩa, suy diễn và ontology](./02-dinh-nghia-suy-dien-va-ontology.md) để làm rõ cách tổ chức khái niệm, quy tắc và suy ra tri thức từ các quan hệ đã biểu diễn.
