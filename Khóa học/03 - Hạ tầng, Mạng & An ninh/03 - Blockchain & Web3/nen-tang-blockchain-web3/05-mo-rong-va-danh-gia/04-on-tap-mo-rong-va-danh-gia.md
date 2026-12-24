---
id: "blockchain--23"
title: "Ôn tập: Mở rộng và đánh giá"
description: "Hệ thống hóa ứng dụng sổ cái bất biến, kiến trúc mở rộng và tiêu chí đánh giá để nhận diện khi nào blockchain có thể tạo giá trị."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "so-cai-bat-bien", "chuoi-cung-ung"]
objectives:
  - "Giải thích các ứng dụng của sổ cái bất biến trong hồ sơ nhà đất và chuỗi cung ứng."
  - "Diễn giải các số liệu giao dịch nhà đất tại Vương quốc Anh và kiểm tra phép quy đổi gần đúng."
  - "Phân biệt khả năng ghi nhận dữ liệu minh bạch với việc xác minh dữ liệu ngoài đời thực."
  - "Vận dụng tiêu chí về nhiều bên, niềm tin và chi phí để đánh giá một tình huống ứng dụng blockchain."
prerequisites:
  - "Chọn nơi blockchain tạo giá trị"
assessment: true
---

# Ôn tập: Mở rộng và đánh giá
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối nhu cầu lưu hồ sơ đáng tin cậy với lựa chọn kiến trúc và đánh giá giá trị thực tế của blockchain. Bạn sẽ ôn các ứng dụng, nhận diện giới hạn, rồi tự kiểm tra bằng tình huống và phép tính gần đúng.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module Mở rộng và đánh giá đi từ các trường hợp cần theo dõi quyền sở hữu và lịch sử hàng hóa, đến kiến trúc nhiều lớp để xử lý nhu cầu mở rộng, rồi đặt câu hỏi quan trọng: nơi nào blockchain thực sự tạo giá trị? Hồ sơ nhà đất, nguồn gốc kim cương và chuỗi cung ứng minh họa cách nhiều bên có thể cùng tham chiếu một lịch sử giao dịch.

Bản ghi được chia sẻ có thể giảm phụ thuộc vào các bảng dữ liệu rời rạc và giúp phát hiện thay đổi không nhất quán. Tuy nhiên, blockchain không tự xác nhận sự thật của dữ liệu đầu vào. Nếu thông tin chủ sở hữu hoặc nguồn gốc được nhập sai, việc ghi thông tin đó lên sổ cái không làm nó đúng. Do vậy, đánh giá phải xét cả quy trình xác minh ngoài đời, quyền sửa sai, trách nhiệm của các bên và chi phí vận hành.

Bài ôn tập gom các ý này thành bản đồ, bảng thuật ngữ và câu hỏi. Mục tiêu không phải mặc định blockchain luôn phù hợp, mà là giải thích được vấn đề, lợi ích kỳ vọng, điều kiện cần và giới hạn của giải pháp.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích cách sổ cái bất biến có thể hỗ trợ theo dõi hồ sơ nhà đất, kim cương và hàng hóa.
- [ ] Tính và diễn giải các con số giao dịch gần đúng theo tháng, ngày, giờ và khoảng thời gian.
- [ ] Nhận diện vì sao dữ liệu sai đầu vào, quyền sở hữu pháp lý và xác minh thực địa vẫn là vấn đề cần xử lý.
- [ ] Đánh giá một tình huống bằng cách nêu lợi ích, điều kiện và giới hạn của blockchain.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nên xem lại [Ứng dụng sổ cái bất biến trong nhà đất, nguồn gốc và chuỗi cung ứng](./01-ung-dung-so-cai-bat-bien-trong-nha-dat-nguon-goc-va.md) để nhớ các trường hợp sử dụng; [Khả năng mở rộng và kiến trúc nhiều lớp](./02-kha-nang-mo-rong-va-kien-truc-nhieu-lop.md) để đặt ứng dụng trong bối cảnh năng lực xử lý; và [Chọn nơi blockchain tạo giá trị](./03-chon-noi-blockchain-tao-gia-tri.md) để ôn cách cân nhắc mức độ phù hợp. Không yêu cầu kiến thức lập trình.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Vấn đề hồ sơ phân tán"] --> B["Sổ cái bất biến"]
 B --> C["Lịch sử giao dịch chung"]
 C --> D["Nhà đất và quyền sở hữu"]
 C --> E["Nguồn gốc kim cương"]
 C --> F["Lộ trình chuỗi cung ứng"]
 B --> G["Nhu cầu mở rộng"]
 G --> H["Kiến trúc nhiều lớp"]
 H --> I["Đánh giá lợi ích và giới hạn"]
```

Một vấn đề có nhiều tổ chức cùng giữ hồ sơ dễ phát sinh bản ghi không khớp. Sổ cái bất biến hướng đến một lịch sử chung, để các bên kiểm tra trình tự cập nhật và giao dịch. Ứng dụng cụ thể có thể là hồ sơ nhà đất, thông tin khai thác và chuyển nhượng kim cương, hoặc đường đi và quyền sở hữu hàng hóa. Khi số hoạt động lớn, kiến trúc cần đáp ứng năng lực xử lý mà vẫn phù hợp với yêu cầu tin cậy. Bước cuối là kiểm tra liệu lợi ích phối hợp có lớn hơn độ phức tạp, chi phí và rủi ro dữ liệu hay không.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Immutable ledger** (sổ cái bất biến) | Bản ghi được tổ chức để việc sửa đổi lịch sử đã ghi rất khó bị thực hiện một cách âm thầm; việc ghi nhận không tự bảo đảm dữ liệu đầu vào đúng. | Các bên cùng xem lịch sử chuyển giao lô hàng. |
| **Property ownership** (quyền sở hữu nhà đất) | Quyền hợp pháp đối với tài sản nhà đất, cần được xác lập bằng quy trình và bằng chứng có thẩm quyền. | Hồ sơ ghi nhận ai chuyển quyền cho ai. |
| **Supply chain** (chuỗi cung ứng) | Mạng lưới hoạt động đưa hàng hóa từ nguồn cung qua các khâu đến người nhận, kèm thông tin về vị trí và quyền sở hữu. | Theo dõi lộ trình một kiện hàng. |
| **Provenance** (nguồn gốc và lịch sử xuất xứ) | Thông tin về nơi tài sản bắt đầu và các lần chuyển giao hoặc xử lý trong quá trình lưu chuyển. | Ghi nơi khai thác và các lần mua bán kim cương. |
| **Data integrity** (tính toàn vẹn dữ liệu) | Mức độ dữ liệu được giữ nhất quán và có thể phát hiện thay đổi; khác với bảo đảm dữ liệu ban đầu phản ánh đúng sự thật. | Có lịch sử cập nhật để đối chiếu khi hồ sơ bất nhất. |
| **Scalability** (khả năng mở rộng) | Khả năng hệ thống đáp ứng nhu cầu hoạt động tăng lên mà vẫn giữ các đặc tính cần thiết. | Cân nhắc cách xử lý nhiều giao dịch hơn. |
| **Layered architecture** (kiến trúc nhiều lớp) | Cách chia hệ thống thành các lớp có nhiệm vụ khác nhau để đáp ứng yêu cầu như xử lý, lưu trữ hoặc tương tác. | Một lớp xử lý hoạt động, lớp khác neo kết quả lên mạng nền. |
| **Legal ownership** (quyền sở hữu hợp pháp) | Quyền sở hữu được pháp luật công nhận theo quy trình áp dụng; bản ghi kỹ thuật không tự thay thế việc xác lập quyền đó. | Sau thiên tai cần xác minh hồ sơ và căn cứ pháp lý. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu câu về phép quy đổi giao dịch:** Đề cho khoảng 100.000 giao dịch mỗi tháng tại Vương quốc Anh, với ngưỡng giá trị từ 40.000 bảng Anh trở lên, và đưa các mức gần đúng mỗi ngày, giờ, 30 giây. Trước tiên nhận ra đây là các con số xấp xỉ của cùng một khối lượng, không phải số đo chính xác cho mọi ngày. Chia 100.000 cho khoảng 30 ngày được gần 3.000 mỗi ngày; chia tiếp cho khoảng 24 giờ được gần 125 mỗi giờ, làm tròn thành khoảng 140 theo các con số của tài liệu khóa học; 140 giao dịch/giờ tương ứng gần một giao dịch mỗi 26 giây, có thể diễn đạt xấp xỉ một giao dịch mỗi 30 giây. Đáp án nói “đúng từng giây mỗi ngày” sai vì đầu vào là trung bình và các con số được làm tròn. Những phép quy đổi này minh họa quy mô, không chứng minh blockchain là giải pháp duy nhất.

**Mẫu câu về thiên tai và hồ sơ sở hữu:** Khi hồ sơ bị thất lạc sau bão lũ, sổ cái có thể giữ lịch sử đã được ghi và giúp các bên đối chiếu. Nhưng chọn phương án cho rằng blockchain tự quyết định ai là chủ sở hữu hợp pháp là sai: phải có dữ liệu xác thực, quy trình pháp lý và cơ chế xử lý tranh chấp. Chọn phương án “không thể hỗ trợ gì” cũng quá tuyệt đối, vì bản ghi phân tán vẫn có thể hữu ích nếu được thiết kế, cập nhật và quản trị phù hợp.

**Mẫu câu về kim cương:** Một hệ thống có thể ghi ai bán, ai mua và nguồn gốc khai thác để các bên lần theo lịch sử, từ đó hỗ trợ phát hiện tráo đổi hoặc làm giả. Điều đó không tương đương với bảo đảm mọi viên kim cương được nhập đúng thông tin: cần gắn vật phẩm vật lý với mã nhận diện đáng tin cậy và kiểm tra ở các khâu. Vì vậy, loại đáp án nói sổ cái tự nhìn thấy hoặc tự xác thực vật phẩm.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Bản ghi bất biến** không đồng nghĩa **sự thật bất biến**. Dữ liệu sai có thể được lưu bền vững; cần xác minh và quy trình đính chính có dấu vết.
- **Minh bạch** không đồng nghĩa **công khai mọi dữ liệu cá nhân**. Có thể cần giới hạn quyền xem hoặc chỉ ghi bằng chứng tham chiếu phù hợp.
- **Lịch sử chuyển quyền** không tự đồng nghĩa **quyền sở hữu pháp lý**. Quy định và cơ quan có thẩm quyền vẫn quan trọng.
- **Theo dõi nguồn gốc** không tự ngăn hàng giả. Liên kết giữa hồ sơ số và hàng hóa thực cần được kiểm chứng.
- **Nhiều giao dịch** không tự chứng minh blockchain cần thiết. Cũng phải hỏi có nhiều bên độc lập cần phối hợp hay không và liệu một cơ sở dữ liệu có quản trị tập trung đã đủ chưa.
- **Khả năng mở rộng** không chỉ là tăng số giao dịch. Cần xét độ trễ, chi phí, bảo mật, khả năng kiểm toán và phân quyền.
- **Bất biến** không có nghĩa không thể cập nhật. Hệ thống có thể thêm bản ghi sửa sai hoặc giao dịch mới, nhưng lịch sử trước đó vẫn được thể hiện.

> [!TIP] Cách đánh giá
> Nêu vấn đề hiện tại, các bên cần phối hợp, dữ liệu cần xác minh, lợi ích dự kiến và giới hạn. Nếu không chỉ ra được vấn đề phối hợp hoặc niềm tin, lý do chọn blockchain còn yếu.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Vì sao hồ sơ giao dịch nhà đất được nêu là một ứng dụng đáng xem xét của blockchain?

A. Vì mọi giao dịch nhà đất đều không cần cơ quan pháp lý khi có sổ cái.  
B. Vì hồ sơ do nhiều bên sử dụng có thể bị sai lệch, còn lịch sử chung hỗ trợ đối chiếu.  
C. Vì blockchain tự định giá mọi bất động sản theo thị trường.  
D. Vì tài sản nhà đất chỉ tồn tại dưới dạng kỹ thuật số.  

**Đáp án:** B. **Giải thích:** Lịch sử chung có thể giúp đối chiếu bản ghi giữa các bên. A, C và D gán cho blockchain chức năng pháp lý, định giá hoặc số hóa tài sản mà nó không tự cung cấp.

### Câu 2

Theo các con số trong tài liệu khóa học, khối lượng giao dịch nhà đất tại Vương quốc Anh được nêu là khoảng bao nhiêu mỗi tháng đối với giao dịch từ 40.000 bảng Anh trở lên?

A. 3.000 giao dịch.  
B. 140 giao dịch.  
C. 100.000 giao dịch.  
D. 1 giao dịch.  

**Đáp án:** C. **Giải thích:** Mức theo tháng được nêu là 100.000. 3.000 là mức gần đúng theo ngày, 140 theo giờ và 1 là con số gần đúng mỗi 30 giây.

### Câu 3

Các con số 100.000 giao dịch/tháng, khoảng 3.000/ngày, 140/giờ và 1 mỗi 30 giây nên được hiểu thế nào?

A. Các mức gần đúng diễn tả quy mô và nhịp giao dịch, không phải lịch cố định chính xác từng thời điểm.  
B. Chúng chứng minh mọi giao dịch hoàn tất đều được đưa lên blockchain.  
C. Chúng áp dụng cho mọi quốc gia và mọi mức giá nhà đất.  
D. Chúng cho biết mỗi giao dịch kéo dài chính xác 30 giây.  

**Đáp án:** A. **Giải thích:** Các số là cách diễn đạt gần đúng của khối lượng lớn được nêu trong ngữ cảnh. Chúng không nói giao dịch nào được ghi trên blockchain, không khái quát sang mọi nơi và không mô tả thời gian hoàn tất từng giao dịch.

### Câu 4

Nếu lấy xấp xỉ 3.000 giao dịch/ngày và chia đều cho 24 giờ, kết quả tính tay gần nhất là bao nhiêu giao dịch/giờ?

A. 30.  
B. 75.  
C. 140.  
D. 125.  

**Đáp án:** D. **Giải thích:** Tính tay $3.000 / 24 = 125$ giao dịch/giờ. Đây là ước lượng từ số đã cho; con số 140/giờ trong tài liệu khóa học cũng là mức gần đúng theo một cách quy đổi.

### Câu 5

Giả sử sau bão lũ, hai gia đình cùng đưa ra hồ sơ khác nhau về một thửa đất. Blockchain có thể đóng góp điều gì phù hợp nhất?

A. Tự chọn gia đình có quyền sở hữu mà không cần xét bằng chứng.  
B. Xóa mọi hồ sơ cũ để chỉ còn một lời khai mới.  
C. Cung cấp lịch sử ghi nhận để hỗ trợ đối chiếu, trong khi quyền sở hữu cần quy trình xác minh hợp pháp.  
D. Bảo đảm hồ sơ được nhập trước thiên tai luôn đúng.  

**Đáp án:** C. **Giải thích:** Lịch sử có thể giúp tìm và so sánh các lần ghi nhận, nhưng kết luận pháp lý cần bằng chứng và thẩm quyền phù hợp. A và D nhầm bản ghi với sự thật; B bỏ mất dấu vết cần thiết.

### Câu 6

Thông tin nào phù hợp để theo dõi nguồn gốc kim cương và các lần chuyển nhượng?

A. Ai bán, ai mua và nguồn gốc khai thác.  
B. Màu yêu thích của người mua.  
C. Giá trị tương lai chắc chắn của viên đá.  
D. Danh tính của mọi người xem sổ cái.  

**Đáp án:** A. **Giải thích:** Người bán, người mua và nguồn gốc khai thác là dữ liệu nêu rõ cho việc theo dõi xuất xứ. Các lựa chọn còn lại không phải thông tin cốt lõi, hoặc đưa ra khẳng định không thể bảo đảm.

### Câu 7

Chuỗi cung ứng có thể dùng sổ cái để theo dõi những thông tin nào? (chọn nhiều)

A. Tài sản vật lý.  
B. Lộ trình di chuyển.  
C. Quyền sở hữu qua các khâu.  
D. Chắc chắn chất lượng hàng hóa mà không cần kiểm tra.  

**Đáp án:** A, B, C. **Giải thích:** Tài sản, lộ trình và quyền sở hữu là các thông tin có thể theo dõi. D sai vì hồ sơ số không thay thế kiểm định chất lượng ngoài đời.

### Câu 8

Đúng hay sai: Nếu ghi dữ liệu sai về nguồn gốc lên một sổ cái bất biến, dữ liệu đó tự trở thành chính xác.

A. Đúng.  
B. Sai.  

**Đáp án:** B. **Giải thích:** Tính bất biến hỗ trợ phát hiện hoặc ngăn sửa đổi âm thầm sau khi ghi, nhưng không xác minh dữ liệu ban đầu. A nhầm khả năng bảo vệ lịch sử với độ đúng của đầu vào.

### Câu 9

Ngân hàng Thế giới được nêu là ước tính khoảng bao nhiêu dân số thế giới không có quyền sở hữu hợp pháp?

A. 70%.  
B. 30%.  
C. 3%.  
D. 140%.  

**Đáp án:** A. **Giải thích:** Con số trong ngữ cảnh là 70%. Các phương án còn lại không khớp với con số đã nêu; 140% còn vượt quá toàn bộ dân số.

### Câu 10

Điều gì được nêu về khủng hoảng tài chính năm 2008 tại Hoa Kỳ?

A. Blockchain đã xử lý toàn bộ giao dịch nhà đất thời kỳ đó.  
B. Ngân hàng tịch thu nhầm tài sản do dữ liệu sai.  
C. Mọi quyền sở hữu hợp pháp bị hủy bỏ.  
D. Tất cả hồ sơ đều bị lưu trên một sổ cái công khai.  

**Đáp án:** B. **Giải thích:** Ngữ cảnh nêu việc ngân hàng tịch thu nhầm tài sản do dữ liệu sai như một ví dụ về hậu quả của hồ sơ không chính xác. A, C và D đều thêm khẳng định không được nêu.

### Câu 11

Đúng hay sai: Khi một hệ thống theo dõi kim cương ghi lại các lần mua bán, nó có thể hỗ trợ phát hiện việc làm giả hoặc tráo đổi, nhưng vẫn cần xác minh liên kết với viên đá thực.

A. Đúng.  
B. Sai.  

**Đáp án:** A. **Giải thích:** Lịch sử giao dịch minh bạch có thể hỗ trợ truy vết, còn việc xác định viên đá nào đang được theo dõi cần quy trình gắn nhận diện và kiểm tra thực tế. B bỏ qua lợi ích truy vết có điều kiện này.

### Câu 12

Giả sử một doanh nghiệp chỉ có một bộ phận kiểm soát dữ liệu và các bên khác không cần cùng cập nhật hay kiểm chứng hồ sơ. Câu hỏi nào nên đặt ra trước khi chọn blockchain?

A. Có thể dùng cơ sở dữ liệu thông thường với quản trị rõ ràng hay không?  
B. Làm thế nào để biến toàn bộ hàng hóa thành token ngay lập tức?  
C. Có thể bỏ mọi quy trình kiểm tra dữ liệu không?  
D. Có thể bảo đảm dữ liệu đầu vào luôn đúng bằng cách tăng số khối không?  

**Đáp án:** A. **Giải thích:** Nếu không có nhu cầu phối hợp giữa các bên độc lập, một cơ sở dữ liệu có quản trị phù hợp có thể đủ; cần so sánh trước khi chọn blockchain. B không liên quan, C bỏ kiểm tra cần thiết và D hiểu sai vai trò của sổ cái.

### Câu 13

Nêu hai lợi ích và hai giới hạn cần xem xét khi dùng sổ cái bất biến cho hồ sơ nhà đất.

**Đáp án:** Lợi ích có thể gồm lịch sử giao dịch dùng chung để đối chiếu và khả năng phát hiện thay đổi bất nhất. Giới hạn gồm dữ liệu đầu vào có thể sai và bản ghi kỹ thuật không tự xác lập quyền sở hữu hợp pháp.

### Câu 14

Giả sử một chuỗi cung ứng muốn ghi nhận nguồn gốc, lộ trình và quyền sở hữu của hàng hóa. Nêu một điều kiện cần để hồ sơ số hữu ích và một giới hạn cần quản lý.

**Đáp án:** Cần có quy trình đáng tin cậy để gắn và cập nhật thông tin với hàng hóa thực ở các khâu. Giới hạn là sổ cái không tự xác nhận hàng hóa đúng như mô tả hoặc ngăn mọi hành vi gian lận.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Sổ cái bất biến có thể tạo lịch sử chung để nhiều bên đối chiếu hồ sơ.
- Nhà đất là trường hợp cần xem xét vì dữ liệu sai có thể gây hậu quả thực tế cho quyền sở hữu.
- Tài liệu khóa học nêu khoảng 100.000 giao dịch nhà đất mỗi tháng tại Vương quốc Anh ở ngưỡng từ 40.000 bảng Anh, tương ứng các mức gần đúng theo ngày, giờ và 30 giây.
- Theo ngữ cảnh, Ngân hàng Thế giới ước tính 70% dân số thế giới không có quyền sở hữu hợp pháp; đây là vấn đề về hồ sơ và pháp lý, không chỉ về công nghệ.
- Theo dõi kim cương và chuỗi cung ứng có thể làm rõ xuất xứ, lộ trình và chuyển giao quyền sở hữu.
- Bản ghi khó sửa âm thầm không đồng nghĩa dữ liệu đúng, hàng thật hay quyền sở hữu được pháp luật công nhận.
- Chọn blockchain sau khi cân nhắc nhu cầu phối hợp, niềm tin, khả năng mở rộng, chi phí và cách xác minh dữ liệu.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Tìm hiểu sâu một hệ sinh thái blockchain hoặc phân tích một ứng dụng Web3 theo mô hình đe dọa và lợi ích).

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là tìm hiểu sâu một hệ sinh thái blockchain hoặc phân tích một ứng dụng Web3 theo mô hình đe dọa và lợi ích: xác định tài sản cần bảo vệ, các bên liên quan, điểm có thể xảy ra sai sót, bằng chứng cần tin cậy và cách giảm rủi ro. Khi đánh giá một ứng dụng, hãy phân biệt rõ điều hệ thống ghi nhận được với điều cần con người, quy trình và pháp luật xác minh.
