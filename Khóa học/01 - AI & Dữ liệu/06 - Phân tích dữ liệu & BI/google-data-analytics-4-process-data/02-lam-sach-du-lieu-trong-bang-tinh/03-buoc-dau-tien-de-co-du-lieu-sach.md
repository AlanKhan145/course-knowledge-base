---
id: "gda-process--12"
title: "Những bước đầu tiên để có dữ liệu sạch"
description: "Bạn sẽ biết cách chuẩn bị bản sao an toàn, loại bỏ dữ liệu gây nhiễu và xử lý các vấn đề thường gặp trước khi phân tích."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lam-sach-du-lieu", "bang-tinh"]
objectives:
  - "Giải thích vì sao dữ liệu sạch hỗ trợ tính toàn vẹn và quyết định đáng tin cậy."
  - "Liệt kê các bước chuẩn bị và làm sạch ban đầu trong bảng tính."
  - "Phân biệt dữ liệu không liên quan, bản sao, khoảng trắng thừa và định dạng không đồng nhất."
  - "Vận dụng các câu hỏi kiểm tra trước khi hợp nhất nhiều bộ dữ liệu."
prerequisites:
  - "Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ"
assessment: true
---

# Những bước đầu tiên để có dữ liệu sạch

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày trình tự chuẩn bị và làm sạch ban đầu để dữ liệu dùng cho phân tích đáng tin cậy. Giữ bản gốc, xác định dữ liệu cần thiết và xử lý có kiểm soát giúp giảm sai lệch và tránh mất thông tin.

## 1. Tổng quan

Sau khi nhận diện các lỗi và kiểm tra tính hợp lệ, bước kế tiếp là xử lý dữ liệu theo một quy trình có thể kiểm soát. Làm sạch giúp bảo vệ tính toàn vẹn của dữ liệu và tạo cơ sở cho giải pháp, quyết định đáng tin cậy. Những thao tác ban đầu thường gồm tạo bản sao, xóa bản ghi trùng, bỏ dữ liệu không liên quan, xử lý khoảng trắng và thống nhất văn bản, định dạng. Khi dữ liệu đến từ nhiều tổ chức hoặc phòng ban, việc hợp nhất còn cần kiểm tra trường dữ liệu và mức độ tương thích trước khi gộp.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao dữ liệu sạch hỗ trợ tính toàn vẹn và quyết định đáng tin cậy.
- [ ] Liệt kê các bước chuẩn bị và làm sạch ban đầu trong bảng tính.
- [ ] Phân biệt dữ liệu không liên quan, bản sao, khoảng trắng thừa và định dạng không đồng nhất.
- [ ] Vận dụng các câu hỏi kiểm tra trước khi hợp nhất nhiều bộ dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đọc [Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ](./02-cac-loi-du-lieu-ban-thuong-gap.md). Hãy nhớ rằng một trường dữ liệu là một thuộc tính được ghi lại, chẳng hạn email hoặc trạng thái thành viên; một bản ghi thường là một hàng mô tả một đối tượng, chẳng hạn một khách hàng. Việc sửa dữ liệu phải dựa trên mục tiêu phân tích và quy tắc đã thống nhất, không chỉ dựa vào việc một giá trị trông khác lạ.

## 4. Thử đoán trước

1. Vì sao nên tạo bản sao trước khi sửa tập dữ liệu?
2. Hai hàng giống hệt nhau có luôn là dữ liệu thừa không?
3. Nếu hai bộ dữ liệu có các tên trường gần giống nhau nhưng không hoàn toàn khớp, cần làm gì trước khi gộp?

## 5. Kiến thức cốt lõi

### 5.1. Làm sạch để bảo vệ tính toàn vẹn

**Data integrity** (tính toàn vẹn dữ liệu) là mức độ dữ liệu giữ được tính chính xác, nhất quán và đáng tin cậy trong quá trình sử dụng. Lỗi nhỏ có thể lan thành kết quả sai: một địa chỉ viết lệch có thể tạo thành hai nhóm khách hàng, còn hàng bị lặp có thể làm tổng số giao dịch tăng giả tạo. Làm sạch không bảo đảm mọi phân tích đều đúng, nhưng nó loại bớt những nguồn sai lệch có thể nhận diện và giúp quyết định dựa trên dữ liệu đáng tin cậy hơn.

### 5.2. Chuẩn bị: bảo vệ dữ liệu gốc

Trước khi thao tác, tạo một bản sao của tập dữ liệu. Bản sao cho phép quay lại dữ liệu ban đầu nếu xóa nhầm, áp dụng quy tắc không phù hợp hoặc cần kiểm tra khác biệt. Giữ bản gốc nguyên vẹn cũng giúp so sánh trước và sau khi chỉnh sửa. Đặt tên rõ ràng cho bản gốc và bản làm việc, đồng thời tránh sửa trực tiếp bản gốc.

### 5.3. Một trình tự làm sạch ban đầu

Có thể hình dung quá trình như một chuỗi quyết định, chứ không phải một nút bấm duy nhất:

```mermaid
flowchart TD
  A["Tạo bản sao làm việc"] --> B["Xác định mục tiêu và dữ liệu cần"]
  B --> C["Kiểm tra bản ghi trùng"]
  C --> D["Xử lý dữ liệu không liên quan"]
  D --> E["Sửa khoảng trắng và ô trống"]
  E --> F["Chuẩn hóa văn bản và định dạng"]
  F --> G["Kiểm tra lại kết quả"]
```

Trình tự có thể thay đổi theo dữ liệu. Điểm quan trọng là hiểu mỗi thao tác làm thay đổi điều gì và kiểm tra kết quả sau thao tác.

### 5.4. Xóa bản sao và dữ liệu không liên quan

**Duplicate** (bản sao hoặc bản ghi trùng) có thể xuất hiện khi ghép dữ liệu từ nhiều nguồn hay nhiều phòng ban. Nếu giữ các bản trùng, số đếm hoặc tổng có thể bị sai lệch. Công cụ bảng tính có thể tìm và loại bỏ hàng trùng, nhưng cần xác định tiêu chí trùng trước: hai hàng giống hệt nhau, hay cùng mã khách hàng nhưng khác thông tin cập nhật? Không phải mọi trường hợp cùng mã đều có thể xóa ngay.

**Irrelevant data** (dữ liệu không liên quan) là dữ liệu không phù hợp với vấn đề cần giải quyết. Xác định trường và bản ghi cần thiết trước khi bỏ phần không cần thiết sẽ tiết kiệm công sức và tránh làm việc trên dữ liệu không phục vụ câu hỏi phân tích. Một cột có vẻ không cần cho câu hỏi hiện tại vẫn có thể hữu ích cho kiểm tra hoặc dự án khác, nên quyết định loại bỏ cần có lý do.

### 5.5. Khoảng trắng, ô trống và chất lượng văn bản

Khoảng trắng thừa ở đầu, cuối hoặc giữa chuỗi có thể khiến việc sắp xếp, lọc hay tìm kiếm cho kết quả không như mong đợi. Ví dụ, "Lan" và "Lan " có thể bị bảng tính coi là hai giá trị khác nhau. Có thể sửa thủ công với ít ô, hoặc dùng công cụ bảng tính để loại bỏ khoảng trắng hàng loạt. Ô trống cũng cần được xem xét: không phải ô trống nào cũng là lỗi, vì có thể dữ liệu chưa được thu thập hoặc không áp dụng.

Lỗi chính tả, chữ hoa không đồng nhất, dấu câu sai và lỗi đánh máy làm giảm khả năng nhóm và khớp văn bản. Chúng thậm chí có thể khiến email được gửi sai người hoặc sai nhóm khách hàng. Một lỗi chính tả trong nhãn loại thành viên có thể làm sai số lượng thành viên chuyên nghiệp được đếm. Có thể sửa thủ công hoặc tận dụng kiểm tra chính tả, tự động sửa và định dạng có điều kiện để nhận diện vấn đề.

### 5.6. Thống nhất định dạng và hợp nhất dữ liệu

Khi kết hợp dữ liệu từ nhiều nguồn, cách trình bày có thể không đồng nhất. Công cụ "xóa định dạng" trong bảng tính có thể tiết kiệm thời gian khi cần loại bỏ kiểu định dạng ô và áp dụng cách trình bày thống nhất. Tuy nhiên, lệnh này thường tác động đến định dạng hiển thị, không sửa bản thân giá trị dữ liệu hay giải quyết khác biệt về ý nghĩa. Sau đó vẫn cần kiểm tra kiểu dữ liệu và quy ước sử dụng.

**Data merging** (hợp nhất dữ liệu) là kết hợp hai hay nhiều bộ dữ liệu thành một bộ duy nhất. Việc này có thể cần khi hai tổ chức hợp nhất thành một tổ chức mới, hoặc khi các phòng ban muốn kết hợp thông tin. Thách thức là dữ liệu có thể không đồng nhất và không khớp: tên cột khác nhau, cách ghi khác nhau, hoặc thiếu trường ở một bộ. Trước khi gộp, hãy hỏi:

| Câu hỏi | Điều cần làm rõ |
|---|---|
| Dữ liệu có đủ không? | Có đủ phạm vi và bản ghi cần cho mục tiêu không? |
| Dữ liệu có tồn tại trong các bộ dữ liệu này không? | Trường hoặc nhóm thông tin cần tìm có mặt ở bộ nào? |
| Dữ liệu có cần làm sạch không? | Có lỗi, giá trị thiếu, cách ghi hoặc định dạng không nhất quán không? |
| Trường dữ liệu nào thường lặp lại? | Trường nào xuất hiện ở nhiều bộ và có thể dùng để đối chiếu? |

### 5.7. Chọn công cụ phù hợp

Bảng tính hoặc truy vấn **SQL** (ngôn ngữ truy vấn có cấu trúc) đều có thể được dùng để làm sạch, hợp nhất và chuẩn bị dữ liệu. Mức độ phức tạp thay đổi theo công cụ, khối lượng và cấu trúc dữ liệu. Ngôn ngữ lập trình **R** cũng là một lựa chọn để làm sạch dữ liệu. Lựa chọn công cụ phụ thuộc vào nhiệm vụ, môi trường làm việc và kỹ năng; mục tiêu vẫn là thực hiện các quy tắc rõ ràng, kiểm tra được.

## 6. Giải thích chi tiết

Làm sạch là một chuỗi quyết định có chủ đích. Trước hết phải hiểu câu hỏi phân tích: nếu chưa biết cần trả lời điều gì, rất khó xác định dữ liệu nào liên quan. Sau đó cần bảo vệ dữ liệu gốc, kiểm tra lỗi, áp dụng quy tắc phù hợp và xem lại kết quả. Như vậy, "làm sạch" không đồng nghĩa với xóa càng nhiều càng tốt. Mỗi lần bỏ bản ghi, cột hay khoảng trắng đều có thể ảnh hưởng cách phân tích.

> [!TIP] Mẹo
> Trước khi xóa hàng, hãy xác định khóa hoặc tổ hợp trường dùng để nhận diện một đối tượng duy nhất. Nếu hai hàng cùng mã nhưng khác ngày cập nhật, đó có thể là hai trạng thái theo thời gian chứ không phải bản sao dư thừa.

Việc bỏ dữ liệu không liên quan giúp giảm công sức, nhưng cần phân biệt "không cần cho câu hỏi hiện tại" với "sai". Một cột không cần cho báo cáo doanh thu hiện tại vẫn có thể cần cho đối chiếu hoặc kiểm tra chất lượng. Tốt hơn hết là làm trên bản sao và giữ lại khả năng truy nguyên.

> [!WARNING] Cảnh báo
> Công cụ xóa bản sao có thể xóa hàng hợp lệ nếu tiêu chí trùng quá rộng. Hãy kiểm tra một mẫu kết quả, xác định quy tắc nghiệp vụ rồi mới áp dụng cho toàn bộ dữ liệu.

Công cụ tự động như kiểm tra chính tả, tự động sửa, định dạng có điều kiện và xóa định dạng hữu ích để phát hiện hoặc xử lý nhiều ô nhanh chóng. Nhưng công cụ không biết ý nghĩa nghiệp vụ trong mọi trường hợp. Tự động sửa có thể biến tên riêng thành một từ khác; xóa định dạng có thể làm mất dấu hiệu trực quan mà nhóm đang dùng. Vì vậy, cần kiểm tra lại và ghi nhớ quy ước chuẩn.

Hợp nhất cũng không chỉ là nối hai bảng vào nhau. Trước khi nối, cần biết trường nào tồn tại, liệu dữ liệu đủ không, trường nào lặp và liệu các giá trị cùng nghĩa có cùng cách ghi hay không. Khi tổ chức sáp nhập, tên gọi và hệ thống cũ có thể khác nhau dù chúng mô tả cùng một khái niệm. Bài về lập bản đồ dữ liệu sẽ đi sâu cách khớp trường giữa các hệ thống.

## 7. Ví dụ minh họa

Giả sử hai phòng ban cùng gửi danh sách thành viên để lập báo cáo số lượng thành viên chuyên nghiệp. Mỗi danh sách có mã thành viên, email, tên hiển thị và loại thành viên. Một số hàng trùng nhau; tên loại thành viên có các cách ghi "Professional", "professional " và "Pro".

1. **Tạo bản sao.** Lưu nguyên hai tệp đầu vào, rồi tạo một bản làm việc. Nếu quy tắc gộp gây mất hàng, có thể quay lại và so sánh.
2. **Xác định mục tiêu.** Báo cáo cần đếm thành viên chuyên nghiệp duy nhất. Mã thành viên có thể là khóa để nhận diện, còn tên hiển thị không đủ tin cậy vì có thể viết khác nhau.
3. **Kiểm tra mức đầy đủ và sự hiện diện.** Hỏi dữ liệu có đủ không, mã và loại thành viên có mặt ở cả hai bộ không, bộ nào thiếu trường.
4. **Tìm bản sao theo tiêu chí.** So sánh mã thành viên. Với các mã trùng, kiểm tra email và thông tin cập nhật trước khi xóa; không xóa chỉ vì hai hàng có cùng tên.
5. **Chuẩn hóa văn bản.** Kiểm tra khoảng trắng và cách viết loại thành viên. Nếu "Pro" có nghĩa tương đương "Professional", xác nhận quy tắc với định nghĩa nghiệp vụ rồi mới đổi. Sửa lỗi chính tả có thể giúp các nhóm được đếm đúng.
6. **Rà soát định dạng.** Nếu hai tệp có kiểu chữ, màu và định dạng ô khác nhau, dùng công cụ xóa định dạng trên bản làm việc rồi áp dụng quy ước trình bày chung. Kiểm tra giá trị sau thao tác.
7. **Đánh giá kết quả.** So số hàng và một số mã thành viên với dữ liệu ban đầu. Đảm bảo không xóa nhầm thành viên hợp lệ trước khi dùng bảng cho báo cáo.

Lý do của từng bước là giảm nguy cơ đếm một người nhiều lần, đồng thời tránh loại nhầm bản ghi thật. Dữ liệu nhìn nhất quán hơn chưa chắc đã đúng về nghiệp vụ, nên những quy tắc như "Pro" tương đương "Professional" cần được xác nhận.

## 8. Thực hành

Bạn nhận hai danh sách đơn hàng từ hai cửa hàng để tạo một bảng dùng cho báo cáo. Mỗi bảng có mã đơn, email khách hàng, trạng thái và ghi chú. Có hàng trùng mã, email có khoảng trắng cuối, trạng thái viết hoa không đồng nhất, và một cột nội bộ không liên quan đến câu hỏi báo cáo. Hãy viết ra quy trình của bạn trước khi thao tác.

- [ ] Nêu cách bảo vệ dữ liệu gốc.
- [ ] Xác định tiêu chí kiểm tra hàng trùng và trường hợp cần xem xét trước khi xóa.
- [ ] Giải thích cách quyết định cột nội bộ có thể bỏ hay không.
- [ ] Chọn cách xử lý khoảng trắng và trạng thái không đồng nhất.
- [ ] Trả lời bốn câu hỏi chuẩn bị hợp nhất dữ liệu.
- [ ] Nêu cách kiểm tra kết quả sau khi làm sạch.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tạo bản sao của cả hai tệp rồi làm trên bản làm việc. Dùng mã đơn để tìm hàng trùng, nhưng xem trạng thái và các trường khác trước khi loại bỏ vì hai hàng có thể chứa thông tin cập nhật khác nhau. Chỉ bỏ cột nội bộ sau khi xác nhận nó không cần cho câu hỏi, đối chiếu hay kiểm tra. Dùng công cụ bảng tính để loại khoảng trắng thừa ở email và thống nhất chữ hoa của trạng thái theo một quy ước đã chọn. Trước khi gộp, kiểm tra dữ liệu có đủ không, trường cần thiết có ở từng bảng không, cần làm sạch gì và trường nào lặp giữa hai bảng. Cuối cùng so sánh số lượng hàng, kiểm tra một số mã đơn và đảm bảo email, trạng thái vẫn gắn với đúng đơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bản sao với mọi hàng có chung một giá trị** — bản sao cần được xét theo khóa hoặc quy tắc nghiệp vụ; hai đơn có cùng email vẫn có thể là hai đơn khác nhau.
- **Nhầm dữ liệu không liên quan với dữ liệu sai** — dữ liệu không liên quan không phục vụ câu hỏi hiện tại; dữ liệu sai là dữ liệu cần sửa hoặc xác minh.
- **Nhầm ô trống với khoảng trắng thừa** — ô trống không có giá trị; khoảng trắng là ký tự nằm trong chuỗi và có thể làm hai giá trị trông giống nhau nhưng được xử lý khác.
- **Nhầm xóa định dạng với làm sạch giá trị** — xóa định dạng chủ yếu thay đổi cách ô hiển thị; nó không tự sửa chính tả, nội dung hay ý nghĩa của trường.

## 10. Giải thích bằng lời của bạn

1. Vì sao cần tạo bản sao trước khi làm sạch?
2. Một bản ghi cần đáp ứng điều kiện nào để được xem là bản trùng cần loại bỏ?
3. Khoảng trắng thừa có thể gây vấn đề gì khi sắp xếp, lọc hoặc tìm kiếm?
4. Bạn sẽ hỏi gì trước khi hợp nhất hai bộ dữ liệu và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của việc tạo bản sao trước khi làm sạch tập dữ liệu là gì?

A. Làm cho các cột tự động thống nhất định dạng  
B. Giữ dữ liệu gốc để có thể khôi phục hoặc đối chiếu  
C. Tăng số bản ghi để kết quả phân tích ổn định hơn  
D. Thay thế nhu cầu kiểm tra sau khi sửa  

**Đáp án:** B. **Giải thích:** Bảo toàn bản gốc cho phép khôi phục và so sánh. A không xảy ra tự động, C làm sai quy mô dữ liệu, còn D bỏ qua bước kiểm tra cần thiết.

### Câu 2

Trường hợp nào mô tả đúng dữ liệu không liên quan?

A. Một giá trị sai chính tả trong cột cần phân tích  
B. Một hàng bị lặp do ghép hai danh sách  
C. Một cột không phù hợp với câu hỏi đang cần trả lời  
D. Một ô thiếu giá trị cần được xác minh  

**Đáp án:** C. **Giải thích:** Dữ liệu không liên quan không phù hợp với vấn đề cần giải quyết. A là lỗi văn bản, B là bản sao, D là dữ liệu thiếu cần đánh giá.

### Câu 3

Vì sao khoảng trắng thừa có thể làm việc tìm kiếm và lọc bị sai?

A. Nó có thể khiến chuỗi trông giống nhau nhưng được coi là giá trị khác  
B. Nó tự động xóa các hàng liền kề trong bảng  
C. Nó làm cho mọi ô trống thành số không  
D. Nó đổi tên cột thành tên khác  

**Đáp án:** A. **Giải thích:** Khoảng trắng là ký tự trong chuỗi và có thể làm giá trị không khớp khi tìm kiếm, lọc hoặc sắp xếp. Các lựa chọn còn lại không phải tác động của khoảng trắng.

### Câu 4

Khi hợp nhất hai bộ dữ liệu (chọn nhiều), cần xem xét những điều nào?

A. Dữ liệu có đủ cho mục tiêu không?  
B. Có thể bỏ dữ liệu gốc ngay sau khi ghép không?  
C. Những trường nào thường lặp lại giữa các bộ?  
D. Dữ liệu có cần làm sạch và có hiện diện ở các bộ liên quan không?  

**Đáp án:** A, C, D. **Giải thích:** Cần kiểm tra tính đầy đủ, sự hiện diện của thông tin, nhu cầu làm sạch và các trường lặp. B không phải câu hỏi chuẩn bị hợp nhất và việc bỏ dữ liệu gốc sẽ làm mất khả năng đối chiếu.

### Câu 5

Đúng hay sai: Công cụ xóa định dạng trong bảng tính tự sửa lỗi chính tả và đồng nhất ý nghĩa của giá trị.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Xóa định dạng chủ yếu loại bỏ kiểu hiển thị của ô. Nó không tự sửa chính tả hay quyết định các giá trị có cùng ý nghĩa.

### Câu 6

Một tổ chức hợp nhất với tổ chức khác, và dữ liệu của hai bên có tên trường cùng cách ghi trạng thái khác nhau. Bước nào hợp lý nhất trước khi gộp hoàn tất?

A. Xóa toàn bộ các cột không có cùng tên  
B. Nối hai bảng rồi coi mọi giá trị là đã tương đương  
C. Xác định trường cần thiết, kiểm tra dữ liệu hiện có và làm rõ quy tắc khớp  
D. Sắp xếp theo tên tổ chức rồi xóa các hàng kế tiếp  

**Đáp án:** C. **Giải thích:** Dữ liệu có thể không đồng nhất hoặc không khớp, vì vậy cần kiểm tra trường, mức đầy đủ và quy tắc tương đương. A có thể làm mất thông tin, B giả định điều chưa xác minh, còn D không xác định bản ghi trùng hợp lệ.

### Câu 7

Một nhãn loại thành viên có lỗi chính tả. Hậu quả nào có thể xảy ra trong báo cáo?

A. Thành viên bị tự động chuyển sang nhóm đúng  
B. Số lượng theo loại thành viên có thể bị chia thành các nhóm sai lệch  
C. Bản gốc tự cập nhật giống bản làm việc  
D. Bảng tính tự xác nhận lỗi đó không ảnh hưởng  

**Đáp án:** B. **Giải thích:** Cách viết khác nhau có thể bị nhóm hoặc đếm thành các giá trị riêng, khiến số lượng thành viên chuyên nghiệp bị sai. Các hệ thống không tự đảm bảo các kết quả ở A, C hay D.

### Câu 8

Nêu hai cách hoặc công cụ có thể hỗ trợ làm sạch dữ liệu, và giải thích ngắn gọn khi nào cần kiểm tra thủ công.

**Đáp án:** Có thể dùng công cụ bảng tính hoặc truy vấn SQL để làm sạch và hợp nhất; R cũng là một lựa chọn lập trình. Cần kiểm tra thủ công khi quy tắc nghiệp vụ chưa rõ, chẳng hạn xác định hai mã trùng có thật sự là cùng một bản ghi hay không.

## 12. Tóm tắt kiến thức

- Làm sạch hỗ trợ tính toàn vẹn dữ liệu và các quyết định đáng tin cậy hơn.
- Tạo bản sao trước khi sửa để giữ nguyên dữ liệu gốc và có thể khôi phục hoặc đối chiếu.
- Xóa bản sao và dữ liệu không liên quan theo quy tắc rõ ràng; không xóa chỉ dựa vào vẻ ngoài giống nhau.
- Khoảng trắng, ô trống, lỗi chính tả, chữ hoa, dấu câu và định dạng không thống nhất đều cần được xem xét theo đúng nguyên nhân.
- Trước khi hợp nhất, kiểm tra dữ liệu có đủ và có mặt không, có cần làm sạch không, trường nào lặp lại.
- Bảng tính, SQL và R có thể hỗ trợ làm sạch; cần kiểm tra đầu ra vì công cụ không tự hiểu mọi quy tắc nghiệp vụ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo là [Định dạng có điều kiện, xóa trùng lặp, COUNTIF và LEN](./04-dinh-dang-co-dieu-kien-xoa-trung-lap-va-ham-dem.md), nơi bạn sẽ thực hành các công cụ bảng tính để phát hiện và xử lý những vấn đề vừa học.
