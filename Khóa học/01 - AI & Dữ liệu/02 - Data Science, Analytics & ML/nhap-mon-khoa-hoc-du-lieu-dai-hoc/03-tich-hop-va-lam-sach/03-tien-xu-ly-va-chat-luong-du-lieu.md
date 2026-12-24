---
id: "nmkhdl--12"
title: "Tiền xử lý và chất lượng dữ liệu"
description: "Giải thích vai trò tiền xử lý và vận dụng các thước đo để nhận diện vấn đề chất lượng dữ liệu ở nhiều mức."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "tien-xu-ly", "chat-luong-du-lieu", "tich-hop-du-lieu"]
objectives:
  - "Giải thích mục đích và chi phí của tiền xử lý dữ liệu."
  - "Phân biệt sáu thước đo chất lượng dữ liệu bằng ví dụ."
  - "Phân loại vấn đề dữ liệu theo năm mức từ giá trị đến đa quan hệ."
  - "Vận dụng quy trình kiểm tra để đề xuất cách xử lý dữ liệu."
prerequisites:
  - "Tích hợp ảo, wrapper và Apache NiFi"
assessment: true
---

# Tiền xử lý và chất lượng dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu thu thập được thường thiếu, nhiễu, trùng lặp hoặc không đồng nhất. Tiền xử lý giúp nhận diện và xử lý các vấn đề ấy để phân tích và quyết định dựa trên dữ liệu đáng tin cậy hơn.

## 1. Tổng quan
Dữ liệu từ nhiều hệ thống hiếm khi sẵn sàng để phân tích ngay. Một trường có thể bỏ trống, một mã có thể mang hai ý nghĩa, hoặc cùng khách hàng xuất hiện dưới hai tên. Tiền xử lý là phần chuẩn bị dữ liệu trước khi phân tích hay đưa vào mô hình học máy. Bài này đặt trọng tâm vào việc nhận diện chất lượng và phân loại lỗi; các phép làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu sẽ được học tiếp trong [Làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu](./04-lam-sach-bien-doi-chuan-hoa-va-giam-du-lieu.md).

## 2. Mục tiêu học tập
- [ ] Giải thích mục đích và chi phí của tiền xử lý dữ liệu.
- [ ] Phân biệt sáu thước đo chất lượng dữ liệu bằng ví dụ.
- [ ] Phân loại vấn đề dữ liệu theo năm mức từ giá trị đến đa quan hệ.
- [ ] Vận dụng quy trình kiểm tra để đề xuất cách xử lý dữ liệu.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Tích hợp ảo, wrapper và Apache NiFi](./02-tich-hop-ao-wrapper-va-apache-nifi.md), giới thiệu cách kết nối dữ liệu từ những nguồn khác nhau. Hãy nhớ rằng tích hợp đưa dữ liệu về một luồng hoặc nơi làm việc chung, nhưng không tự đảm bảo dữ liệu đã đúng. Một thuộc tính là cột mô tả một đặc điểm; một bản ghi là một hàng mô tả một đối tượng hoặc sự kiện. Ràng buộc là quy tắc mà dữ liệu phải thỏa mãn, chẳng hạn mã đơn hàng không được rỗng.

## 4. Thử đoán trước
1. Nếu ngày sinh trống, dữ liệu đã chắc chắn sai hay chỉ chưa đầy đủ?
2. Hai hệ thống ghi cùng một độ dài lần lượt bằng mét và inch. Có thể so sánh trực tiếp không?
3. Một giá trị tuổi rất lớn có nhất thiết là lỗi nhập liệu không?

## 5. Kiến thức cốt lõi

### 5.1. Tiền xử lý giải quyết vấn đề gì?
**Data preprocessing** (tiền xử lý dữ liệu) là quá trình chuẩn bị và làm sạch dữ liệu trước khi phân tích hoặc dùng trong mô hình học máy. Mục đích chính là cải thiện chất lượng, qua đó hỗ trợ kết quả phân tích chính xác hơn. Tiền xử lý không đồng nghĩa với việc sửa mọi giá trị khác thường thành giá trị “đẹp”: cần hiểu quy tắc nghiệp vụ và giữ lại tín hiệu có ý nghĩa.

Dữ liệu thực tế thường không sạch vì ba nhóm nguyên nhân lớn. Dữ liệu **không đầy đủ** khi thiếu thuộc tính cần thiết hoặc chỉ lưu số liệu tổng hợp mà không có chi tiết cần cho câu hỏi phân tích. Dữ liệu **nhiễu** khi có thông tin sai lệch hoặc không cần thiết. Dữ liệu **không nhất quán** khi cùng một khái niệm được ghi theo cách khác nhau giữa các nguồn. Bản ghi trùng lặp cũng cần được phát hiện: nếu một giao dịch được đếm hai lần, tổng doanh thu có thể bị lệch.

### 5.2. Vì sao dữ liệu bị thiếu, nhiễu và không nhất quán?
Thiếu dữ liệu có thể do thuộc tính không được ghi, một số chi tiết bị thay bằng giá trị thống kê, quy trình thu thập thay đổi qua các giai đoạn, hoặc lỗi của con người, phần cứng hay phần mềm khi thu thập và lưu trữ. Nhiễu có thể đến từ điểm bất thường, thiết bị đo sai, nhập liệu nhầm hoặc dữ liệu bị biến dạng hay mất mát trong truyền tải. Không nhất quán thường phát sinh khi nhiều nguồn dùng quy chuẩn khác nhau, hoặc khi các ràng buộc phụ thuộc giữa thuộc tính bị vi phạm.

Ví dụ, một hệ thống lưu tỉnh thành dưới dạng mã, hệ thống khác lưu tên đầy đủ. Điều này chưa chắc là sai, nhưng trước khi ghép cần có quy tắc ánh xạ. Mặt khác, nếu quy tắc nói mỗi mã bưu chính chỉ xác định một địa phương mà dữ liệu gán cùng mã cho hai nơi, quan hệ giữa các thuộc tính đáng được kiểm tra.

### 5.3. Chất lượng dữ liệu và sáu thước đo
**Data quality** (chất lượng dữ liệu) mô tả mức dữ liệu phù hợp với mục đích sử dụng. Các khía cạnh thường xét gồm độ chính xác, đầy đủ, nhất quán và kịp thời; có thể cụ thể hóa thành sáu thước đo:

| Thước đo | Câu hỏi kiểm tra | Ví dụ |
|---|---|---|
| **Completeness** (tính đầy đủ) | Trường cần thiết có giá trị không? | Hồ sơ khách hàng có mã định danh không? |
| **Validity** (tính hợp lệ) | Giá trị có tuân thủ kiểu, cú pháp, miền và quy tắc? | Tuổi là số trong miền cho phép |
| **Accuracy** (độ chính xác) | Giá trị có phản ánh sự thật ngoài thực tế? | Địa chỉ giao hàng có đúng địa chỉ khách cung cấp? |
| **Consistency** (tính nhất quán) | Các nguồn có cùng biểu diễn và cùng kết quả theo quy tắc? | Một mã khách không gắn với hai tên không liên quan |
| **Integrity** (tính toàn vẹn) | Ràng buộc và liên kết có được giữ? | Mã đơn hàng trong chi tiết phải tồn tại ở bảng đơn |
| **Timeliness** (tính kịp thời) | Dữ liệu có mới và sẵn sàng khi cần? | Trạng thái tồn kho được cập nhật trước quyết định nhập hàng |

Một giá trị hợp lệ về cú pháp vẫn có thể không chính xác: ngày có định dạng hợp lệ nhưng thuộc về người khác. Dữ liệu đầy đủ cũng chưa chắc đúng. Dữ liệu chất lượng cao hỗ trợ phân tích và quyết định chính xác, hiệu quả hơn; dữ liệu kém chất lượng khiến kết quả khó có ý nghĩa và có thể dẫn tới quyết định sai hoặc thiếu thông tin. Vì vậy quyết định tốt cần được đúc rút từ dữ liệu có chất lượng phù hợp.

### 5.4. Năm mức của vấn đề chất lượng
Có thể phân loại vấn đề theo phạm vi: một giá trị, một tập giá trị, một bản ghi, một quan hệ (thường là bảng), rồi nhiều quan hệ/bảng. Phân loại giúp biết cần kiểm tra ở đâu và tránh nhầm lỗi định dạng với lỗi liên kết.

| Mức | Phạm vi | Ví dụ điển hình |
|---|---|---|
| Giá trị đơn lẻ | Một ô | Ngày sinh rỗng, tuổi ngoài miền |
| Tập giá trị | Nhiều giá trị cùng thuộc tính | Hai khách hàng dùng chung ID |
| Bản ghi | Nhiều trường trong một hàng | Tổng tiền không bằng giá cộng VAT |
| Quan hệ | Nhiều hàng trong một bảng | Mã bưu chính ánh xạ tới hai địa phương |
| Đa quan hệ | Nhiều bảng hoặc nguồn | Một bảng đo mét, bảng khác đo inch |

### 5.5. Nhận diện vấn đề ở từng mức
Ở **mức giá trị đơn lẻ**, có giá trị thiếu (chẳng hạn `birthdate=''`), vi phạm cú pháp, lỗi chính tả và vi phạm miền xác định. Ví dụ quy tắc cú pháp mã bưu chính là `xxxx-xxx` nhưng giá trị `27655-175` có dạng khác. `city='Lsboa'` có thể là lỗi chính tả của Lisbon. `age=240` không thuộc miền tuổi từ 0 đến 120. Những ví dụ này minh họa rằng kiểm tra cú pháp, chính tả và miền là ba phép kiểm khác nhau.

Ở **mức tập giá trị**, các mục khác cách viết nhưng cùng nghĩa tạo ra đồng nghĩa, ví dụ `emprego='futebolista'` và `emprego='jogador futebol'`. Một tên có thể chỉ nhiều người khác nhau, tức đồng âm khác nghĩa; ngược lại, nhiều tên có thể cùng chỉ một người. Cũng cần kiểm tra tính đơn nhất: hai khách hàng cùng ID là vi phạm nếu ID được quy định duy nhất. Một ràng buộc tổng hợp cũng có thể bị phá vỡ, chẳng hạn tổng các tỷ lệ thành phần vượt quá 100%.

Ở **mức bản ghi**, kiểm tra quan hệ giữa các trường trong cùng hàng. Nếu giá bán cuối cùng được định nghĩa bằng giá cộng thuế VAT, hai trường không khớp thì hàng vi phạm ràng buộc. Ở **mức quan hệ**, dữ liệu trong một bảng có thể được biểu diễn khác dạng (`John Smith` và `Smith, John`), vi phạm phụ thuộc hàm, gần trùng hoặc phá vỡ ràng buộc toàn cục. Ví dụ cùng mã bưu chính `2765-175` lại gắn với cả Estoril và Oeiras là dấu hiệu cần xác minh phụ thuộc giữa mã và địa phương. Hai dòng `(1, André Fialho, 12634268)` và `(2, André Pereira Fialho, 12634268)` có thể là bản ghi gần trùng; cần kiểm tra trước khi hợp nhất. Tổng lương nhân viên vượt tổng ngân quỹ lương là vi phạm ràng buộc ở phạm vi quan hệ.

Ở **mức đa quan hệ**, các bảng có thể dùng cách biểu diễn khác nhau, có đồng nghĩa/đồng âm, mức phân nhóm khác nhau, vi phạm tham chiếu, gần trùng hoặc vi phạm toàn vẹn. Chẳng hạn bảng này lưu số đo bằng mét, bảng kia bằng inch; phải đổi đơn vị trước khi đối chiếu. Một bảng chia tuổi thành 0–30, 31–60, trên 60; bảng khác chia 0–25, 26–40, 40–65, trên 65. Các nhóm không tương đương hoàn toàn, nên phép so sánh cần quy tắc quy đổi và xử lý ranh giới. Vi phạm tham chiếu xảy ra khi khóa ngoại trỏ đến mã không có ở bảng được tham chiếu.

### 5.6. Tiền xử lý tốn công vì sao?
Trích xuất, làm sạch và biến đổi thường chiếm phần lớn khối lượng công việc khi xây dựng kho dữ liệu và trong quy trình khoa học dữ liệu. Công việc cần thời gian, công cụ, phần mềm và nhân lực có chuyên môn. Chi phí phát sinh không chỉ từ chạy công cụ, mà còn từ hiểu định nghĩa trường, tìm nguyên nhân, thống nhất quy tắc giữa các nhóm và xác nhận rằng sửa đổi không làm mất thông tin có giá trị.

```mermaid
flowchart LR
 A["Nguồn dữ liệu"] --> B["Kiểm tra chất lượng"]
 B --> C["Phân loại vấn đề"]
 C --> D["Chọn quy tắc xử lý"]
 D --> E["Xác minh dữ liệu"]
```

## 6. Giải thích chi tiết
Chất lượng luôn gắn với mục đích. Thiếu số điện thoại có thể không ảnh hưởng phân tích doanh thu, nhưng thiếu mã sản phẩm có thể khiến việc nối bảng thất bại. Vì thế trước khi xử lý, hãy nêu câu hỏi phân tích, xác định trường và ràng buộc thiết yếu, rồi đo vấn đề theo phạm vi. Mức giá trị thường phát hiện bằng kiểm tra từng trường; lỗi phụ thuộc và tham chiếu đòi hỏi đối chiếu nhiều hàng hoặc bảng.

> [!TIP] Mẹo kiểm tra
> Với mỗi cột, ghi kiểu dữ liệu, miền hợp lệ, quy tắc định dạng và tỷ lệ thiếu cần chấp nhận theo nghiệp vụ. Với mỗi bảng, ghi khóa duy nhất và các quan hệ cần giữ.

Đừng tự động xóa ngoại lệ. Một giá trị cực đoan có thể là lỗi cảm biến, nhưng cũng có thể là sự kiện thật cần phân tích. Hãy truy nguyên nguồn, so sánh với quy tắc và ghi lại quyết định xử lý. Tương tự, hai bản ghi gần giống không chắc là trùng: cần thêm thuộc tính định danh hoặc quy trình xác minh.

> [!WARNING] Cảnh báo
> Điền giá trị thiếu bằng trung bình, đổi mọi lỗi chính tả theo từ điển hoặc xóa mọi dòng lặp có thể làm sai kết quả. Chọn cách xử lý dựa trên ngữ cảnh, ghi nhận quy tắc và giữ khả năng truy vết.

Chi phí tiền xử lý có thể giảm nếu quy tắc được đặt ngay tại khâu thu thập và lưu trữ: xác thực đầu vào, chuẩn hóa mã, lưu đơn vị tường minh và kiểm tra khóa tham chiếu. Tuy nhiên, các ràng buộc quá chặt có thể loại bỏ dữ liệu hợp lệ trong trường hợp ngoại lệ. Cần cân bằng giữa kiểm soát và khả năng phản ánh thực tế.

## 7. Ví dụ minh họa
Giả sử một cửa hàng ghép danh sách đơn hàng, khách hàng và sản phẩm để xem doanh thu theo khu vực. Trong dữ liệu có ngày đặt hàng bỏ trống, tuổi khách hàng là 240, một địa chỉ ghi `Lisbon` và một địa chỉ ghi `Lsboa`, mã khách hàng xuất hiện hai lần với tên gần giống, còn giá cuối không bằng giá cộng VAT.

1. Xác định mục đích: phân tích doanh thu theo thời gian và khu vực. Ngày đặt hàng và mã khu vực là thiết yếu; tuổi có thể không cần cho câu hỏi này.
2. Phân loại lỗi: ngày rỗng là thiếu ở mức giá trị; tuổi 240 vi phạm miền nếu quy tắc tuổi từ 0 đến 120; Lisbon/Lsboa là khả năng sai chính tả hoặc cách viết khác; mã khách trùng là vấn đề tính đơn nhất/gần trùng ở tập giá trị; giá cuối không khớp là ràng buộc ở mức bản ghi.
3. Kiểm chứng: đối chiếu ngày với hệ thống đơn hàng, xác minh tuổi và tên theo định danh, tra quy ước địa danh, tính lại giá theo quy tắc VAT. Không suy đoán ngày hay tự gộp hai khách chỉ vì tên giống.
4. Ghi quyết định: giữ dữ liệu gốc, ghi quy tắc biến đổi và đánh dấu trường chưa xác minh. Sau đó kiểm tra tính đầy đủ, hợp lệ, chính xác, nhất quán, toàn vẹn và kịp thời đối với câu hỏi phân tích.

Lý do của từng bước là mỗi lỗi cần bằng chứng khác nhau. Kiểm tra định dạng không thể xác nhận sự thật; đối chiếu nguồn mới giúp đánh giá độ chính xác. Phát hiện vấn đề là bước đầu, chưa phải giấy phép sửa tùy ý.

## 8. Thực hành
Một bảng bán hàng có các cột `order_id`, `customer_id`, `quantity`, `unit_price`, `total`, `city`. Có dòng thiếu `customer_id`, dòng `quantity=-3`, hai dòng có cùng `order_id`, một dòng có `total` không bằng `quantity × unit_price`, và thành phố được ghi `Da Nang` hoặc `Đà Nẵng`.

- [ ] Phân loại từng vấn đề theo năm mức.
- [ ] Gắn ít nhất một thước đo chất lượng cho mỗi vấn đề.
- [ ] Nêu điều cần xác minh trước khi sửa hoặc xóa dữ liệu.
- [ ] Đề xuất một quy tắc phòng ngừa cho lần thu thập sau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- `customer_id` thiếu: mức giá trị; completeness và có thể integrity nếu đây là khóa tham chiếu bắt buộc. Tìm nguồn bổ sung hoặc đánh dấu chưa rõ.
- `quantity=-3`: mức giá trị; validity nếu số lượng phải không âm. Xác minh có phải trả hàng được ghi bằng số âm hay lỗi nhập.
- Hai `order_id` giống nhau: mức tập giá trị, vi phạm tính đơn nhất nếu mã đơn phải duy nhất. Kiểm tra xem dòng lặp thật hay đơn có nhiều dòng chi tiết.
- `total` không khớp phép tính: mức bản ghi; validity/integrity theo quy tắc nghiệp vụ. Kiểm tra thuế, giảm giá và làm tròn trước khi tính lại.
- Hai cách ghi thành phố: mức tập giá trị hoặc quan hệ khi đối chiếu nhiều dòng; consistency. Dùng danh mục địa danh chuẩn sau khi xác minh chúng cùng chỉ một nơi.
- Có thể xác thực kiểu, miền, khóa và công thức khi nhập dữ liệu; vẫn lưu ngoại lệ hợp lệ theo nghiệp vụ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tính hợp lệ với độ chính xác** — hợp lệ nghĩa là tuân quy tắc định dạng/miền; chính xác nghĩa là phản ánh đúng thực tế.
- **Nhầm giá trị khác cách viết với hai đối tượng khác nhau** — chuẩn hóa tên chỉ sau khi xác minh danh tính và ngữ cảnh.
- **Nhầm ngoại lệ với nhiễu** — ngoại lệ có thể là tín hiệu thật; cần truy nguyên trước khi loại bỏ.
- **Nhầm phát hiện trùng với xóa trùng** — trước tiên xác định khóa và ý nghĩa của các dòng; một đơn hàng có thể có nhiều dòng chi tiết hợp lệ.

## 10. Giải thích bằng lời của bạn
1. Tiền xử lý dữ liệu là gì và phục vụ mục đích nào?
2. Vì sao dữ liệu đầy đủ vẫn có thể không chính xác?
3. Hãy phân biệt vấn đề mức bản ghi với vấn đề đa quan hệ bằng ví dụ.
4. Khi nào bạn sẽ giữ lại một giá trị bất thường thay vì xóa nó?

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của tiền xử lý dữ liệu là gì?

A. Cải thiện chất lượng dữ liệu để hỗ trợ phân tích chính xác hơn.  
B. Biến mọi cột thành số để mô hình nào cũng nhận được.  
C. Xóa mọi giá trị khác biệt khỏi dữ liệu ban đầu.  
D. Tăng số bản ghi trước khi đưa vào kho dữ liệu.  

**Đáp án:** A. **Giải thích:** Tiền xử lý chuẩn bị và cải thiện dữ liệu; không phải ép mọi cột thành số hay xóa mọi ngoại lệ.

### Câu 2
Một trường có ngày sinh trống, giá trị `age=240` dù miền cho phép là 0 đến 120, và `city='Lsboa'` thay vì Lisbon. Nhận định nào đúng?

A. Cả ba đều là lỗi tham chiếu giữa bảng.  
B. Lần lượt là thiếu, vi phạm miền và lỗi chính tả.  
C. Lần lượt là không kịp thời, không nhất quán và trùng lặp.  
D. Cả ba chỉ là vấn đề độ chính xác và không thể kiểm tra quy tắc.  

**Đáp án:** B. **Giải thích:** Trống là thiếu, 240 nằm ngoài miền và `Lsboa` là lỗi chính tả có thể xác minh.

### Câu 3
Thước đo nào hỏi liệu dữ liệu có sẵn và được cập nhật khi cần không?

A. Integrity.  
B. Accuracy.  
C. Timeliness.  
D. Validity.  

**Đáp án:** C. **Giải thích:** Timeliness xét tính kịp thời; integrity xét ràng buộc, accuracy xét sự thật, validity xét quy tắc.

### Câu 4
Những trường hợp nào thuộc vấn đề mức đa quan hệ? (chọn nhiều)

A. Một bảng lưu số đo bằng mét, bảng kia bằng inch.  
B. Một ô ngày sinh bị bỏ trống trong một bản ghi.  
C. Khóa ngoại của bảng chi tiết trỏ tới mã không có ở bảng đơn hàng.  
D. Hai cách chia nhóm tuổi khác nhau giữa hai bảng tổng hợp.  

**Đáp án:** A, C, D. **Giải thích:** Cả ba đòi hỏi đối chiếu nhiều bảng/quan hệ; ngày sinh trống là lỗi mức giá trị.

### Câu 5
Đúng hay sai: Một giá trị tuân thủ cú pháp và miền dữ liệu thì chắc chắn phản ánh đúng thực tế.

A. Đúng.  
B. Sai.  

**Đáp án:** B. **Giải thích:** Hợp lệ không đồng nghĩa chính xác; giá trị có thể đúng định dạng nhưng gắn sai người hoặc sai sự kiện.

### Câu 6
Một bảng lưu tên `John Smith` và `Smith, John` cho cùng một người. Đây là loại vấn đề nào cần xem xét trước tiên?

A. Thiếu giá trị ở mức ô.  
B. Vi phạm tham chiếu giữa các quan hệ.  
C. Vi phạm cú pháp của số đo.  
D. Nhiều dạng biểu diễn trong một quan hệ.  

**Đáp án:** D. **Giải thích:** Hai dạng tên xuất hiện trong cùng bảng là vấn đề biểu diễn ở mức quan hệ; cần xác nhận cùng người trước khi chuẩn hóa.

### Câu 7
Vì sao tổng các tỷ lệ thành phần vượt quá 100% là dấu hiệu chất lượng cần kiểm tra?

A. Nó luôn chứng minh thiết bị thu thập bị hỏng.  
B. Nó có thể vi phạm ràng buộc toàn vẹn trên tập giá trị.  
C. Nó chỉ cho thấy dữ liệu chưa được cập nhật kịp thời.  
D. Nó chứng minh mọi bản ghi đều là bản sao.  

**Đáp án:** B. **Giải thích:** Nếu các thành phần phải tạo thành tổng không quá 100%, kết quả vượt ngưỡng vi phạm ràng buộc; cần kiểm tra định nghĩa và dữ liệu.

### Câu 8
Nêu hai lý do khiến tiền xử lý tốn công và một nguyên tắc giúp tránh làm sai dữ liệu khi xử lý ngoại lệ. **Đáp án:** Tiền xử lý tốn thời gian vì phải trích xuất, làm sạch, biến đổi dữ liệu và cần công cụ cùng nhân lực có chuyên môn. Khi gặp ngoại lệ, cần truy nguyên và xác minh theo ngữ cảnh trước khi sửa hoặc xóa.

## 12. Tóm tắt kiến thức
- Tiền xử lý chuẩn bị dữ liệu cho phân tích và mô hình, nhằm cải thiện chất lượng.
- Dữ liệu thực tế có thể thiếu, nhiễu, không nhất quán hoặc trùng lặp do nhiều nguyên nhân ở khâu thu thập, lưu trữ và truyền tải.
- Sáu thước đo gồm đầy đủ, hợp lệ, chính xác, nhất quán, toàn vẹn và kịp thời; mỗi thước đo trả lời một câu hỏi riêng.
- Vấn đề có thể nằm ở giá trị đơn, tập giá trị, bản ghi, quan hệ hoặc nhiều quan hệ.
- Tiền xử lý tốn thời gian, công cụ và chuyên môn; quyết định xử lý phải dựa trên mục đích và bằng chứng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Data Quality
- Data Cleaning
- Database Integrity Constraints

## 14. Bài học tiếp theo
Học [Làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu](./04-lam-sach-bien-doi-chuan-hoa-va-giam-du-lieu.md) để chuyển từ nhận diện vấn đề sang chọn và áp dụng các phép xử lý dữ liệu phù hợp.
