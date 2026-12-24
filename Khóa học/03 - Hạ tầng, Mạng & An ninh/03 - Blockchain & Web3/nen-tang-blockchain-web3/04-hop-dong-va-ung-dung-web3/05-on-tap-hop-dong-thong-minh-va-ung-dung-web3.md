---
id: "blockchain--19"
title: "Ôn tập: Hợp đồng thông minh và ứng dụng Web3"
description: "Hệ thống hóa cách hợp đồng thông minh, ứng dụng Web3 và các rủi ro liên quan hoạt động để người học phân tích tình huống và tự kiểm tra kiến thức."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "smart-contracts", "security"]
objectives:
  - "Giải thích cách hợp đồng thông minh thực thi giao dịch và cập nhật trạng thái."
  - "Nhận diện thành phần Solidity và lần theo quyền hạn, luồng tài sản."
  - "So sánh vai trò của DApp, DeFi, NFT, DAO, token hóa và oracle."
  - "Vận dụng câu hỏi thẩm định để nhận diện rủi ro bảo mật và tác động người dùng."
prerequisites:
  - "Rủi ro bảo mật, pháp lý và trách nhiệm"
assessment: true
---

# Ôn tập: Hợp đồng thông minh và ứng dụng Web3

> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập nối cách hợp đồng thông minh vận hành với những ứng dụng Web3 và rủi ro người dùng có thể gặp. Nắm được mối liên hệ này giúp đánh giá một ứng dụng dựa trên quy tắc, dữ liệu, quyền hạn và khả năng khôi phục.

## 1. Tổng quan

Module này đi từ chương trình chạy trên blockchain đến cách đọc hợp đồng Solidity, ứng dụng Web3 và các rủi ro phát sinh. Một hợp đồng có thể tự thực thi theo quy tắc giao thức, nhưng điều đó không có nghĩa là nó tự biết mọi dữ kiện ngoài đời, không có lỗi, hay luôn bảo vệ người dùng.

Bài ôn tập giúp bạn nối các ý thành một quy trình phân tích: hợp đồng nhận giao dịch, kiểm tra điều kiện, cập nhật trạng thái; ứng dụng đưa người dùng tương tác với hợp đồng; oracle có thể cung cấp dữ liệu bên ngoài; còn khóa, quyền quản trị, cầu nối và nghẽn mạng tạo ra những điểm cần thẩm định riêng.

## 2. Mục tiêu học tập

- [ ] Giải thích trạng thái, giao dịch gọi hàm, phí thực thi, tính xác định và giới hạn dữ liệu ngoài chuỗi.
- [ ] Nhận diện state variable, function, visibility, event và modifier trong Solidity.
- [ ] Mô tả vai trò của oracle trong DApp và các nguy cơ liên quan đến nguồn dữ liệu.
- [ ] Phân tích tình huống rủi ro bằng câu hỏi về quyền hạn, riêng tư, tuân thủ và tác động người dùng.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Hợp đồng thông minh và máy ảo](./01-hop-dong-thong-minh-va-may-ao.md), [Đọc hiểu hợp đồng thông minh bằng Solidity](./02-doc-hieu-hop-dong-thong-minh-bang-solidity.md), và [Ứng dụng Web3 và oracle](./03-ung-dung-web3-va-oracle.md). Bài ngay trước là [Rủi ro bảo mật, pháp lý và trách nhiệm](./04-rui-ro-bao-mat-phap-ly-va-trach-nhiem.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Giao dịch gọi hàm"] --> B["Máy ảo thực thi quy tắc"]
B --> C["Trạng thái hợp đồng"]
C --> D["Ứng dụng Web3"]
D --> E["Oracle và dữ liệu ngoài chuỗi"]
E --> F["Quyết định của hợp đồng"]
D --> G["Quyền hạn và tài sản"]
G --> H["Rủi ro và tác động người dùng"]
B --> H
```

Giao dịch gọi hàm đưa yêu cầu vào hợp đồng; máy ảo thực thi chương trình theo quy tắc giao thức và phí thực thi được tính cho hoạt động đó. Hợp đồng cần xử lý xác định để các nút đi đến kết quả nhất quán, nên không tự đọc tùy ý dữ liệu ngoài chuỗi. Ứng dụng Web3 thường kết nối giao diện người dùng với hợp đồng, còn oracle là một cách đưa dữ liệu ngoài chuỗi vào. Quyền hạn, nguồn dữ liệu và khả năng khôi phục đều ảnh hưởng đến rủi ro thực tế.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| Hợp đồng thông minh | Chương trình được thực thi theo quy tắc giao thức; có trạng thái và phản hồi với giao dịch gọi hàm. | Hàm kiểm tra điều kiện trước khi chuyển tài sản. |
| Máy ảo | Môi trường thực thi quy tắc của hợp đồng trên mạng blockchain. | Máy ảo xử lý lệnh gọi hàm và cập nhật trạng thái. |
| Tính xác định | Cùng đầu vào và trạng thái, việc thực thi tuân thủ quy tắc cho kết quả nhất quán. | Các nút cần thống nhất kết quả một giao dịch. |
| Phí thực thi | Chi phí mạng gắn với việc thực hiện hoạt động của hợp đồng. | Gọi hàm có thể cần trả phí thực thi. |
| Dữ liệu ngoài chuỗi | Thông tin không nằm trực tiếp trong trạng thái blockchain mà hợp đồng đang xử lý. | Một mức giá được ghi nhận bên ngoài mạng. |
| State variable (biến trạng thái) | Biến lưu dữ liệu thuộc trạng thái của hợp đồng. | Biến lưu số dư hoặc cờ đã hoàn tất. |
| Function (hàm) | Đoạn chương trình có thể được gọi để đọc hoặc thực hiện logic của hợp đồng. | Hàm yêu cầu rút tiền. |
| Visibility (phạm vi truy cập) | Khai báo quy định nơi nào có thể gọi hoặc truy cập thành phần. | Một hàm chỉ cho phép gọi nội bộ. |
| Event (sự kiện) | Thông tin hợp đồng phát ra để bên ngoài theo dõi hoạt động. | Sự kiện ghi nhận một lần chuyển trạng thái. |
| Modifier (bộ điều kiện) | Thành phần áp dụng điều kiện hoặc kiểm tra lặp lại cho hàm. | Modifier giới hạn hàm cho người có quyền. |
| DApp (ứng dụng phi tập trung) | Ứng dụng có logic hoặc tương tác dựa trên hợp đồng và mạng blockchain. | Giao diện cho người dùng gửi giao dịch tới hợp đồng. |
| DeFi (tài chính phi tập trung) | Nhóm ứng dụng tài chính sử dụng hợp đồng và tài sản số trên blockchain. | Ứng dụng cho phép tương tác với quy tắc tài chính lập trình được. |
| NFT (token không thể thay thế) | Token đại diện cho một mục riêng biệt, không thể hoán đổi một-một như các đơn vị đồng nhất. | Token gắn với một vật phẩm số cụ thể. |
| DAO (tổ chức tự trị phi tập trung) | Hình thức tổ chức dùng quy tắc và cơ chế trên blockchain để phối hợp hoặc ra quyết định. | Thành viên biểu quyết một đề xuất. |
| Token hóa | Biểu diễn quyền hoặc tài sản dưới dạng token trên blockchain. | Một quyền sở hữu được ghi nhận bằng token, tùy thiết kế và bối cảnh pháp lý. |
| Oracle (bộ chuyển dữ liệu ngoài chuỗi) | Cơ chế đưa dữ liệu bên ngoài vào để hợp đồng có thể sử dụng. | Hợp đồng nhận thông tin kết quả từ một nguồn được cấu hình. |
| Quyền quản trị | Quyền thay đổi cấu hình, nâng cấp hoặc điều khiển một phần hệ thống. | Một vai trò được phép thay đổi tham số. |
| Phishing (lừa đảo giả mạo) | Cách dụ người dùng tiết lộ thông tin hoặc ký hành động có hại. | Trang giả mạo yêu cầu kết nối ví và ký giao dịch. |
| Cầu nối | Hệ thống chuyển thông điệp hoặc tài sản giữa các mạng blockchain. | Người dùng đưa tài sản qua một cơ chế liên mạng. |
| Kiểm toán hợp đồng | Việc rà soát mã và thiết kế nhằm tìm vấn đề; không bảo đảm tuyệt đối không còn lỗi. | Báo cáo rà soát không thay thế việc hiểu quyền hạn và rủi ro còn lại. |

## 6. Ví dụ minh họa

**Câu 5:** Dữ liệu giá từ bên ngoài cần đi vào hợp đồng. Oracle có vai trò gì? Hãy loại các lựa chọn coi oracle là bảo đảm dữ liệu đúng hoặc là cơ chế đồng thuận.

Oracle chuyển dữ liệu ngoài chuỗi vào phạm vi hợp đồng có thể sử dụng. Nó không tự chứng minh dữ liệu ngoài đời là đúng: cần xem nguồn dữ liệu, cách cập nhật và quyền kiểm soát. Nó cũng không thay thế cơ chế đồng thuận của mạng. Vì vậy đáp án đúng là **B**.

**Câu 7:** Một hàm Solidity có modifier giới hạn người gọi. Điều đó nói gì về quyền hạn, và vì sao không đủ để kết luận hợp đồng an toàn?

Modifier áp dụng một điều kiện cho hàm, có thể giới hạn người được gọi. Nhưng cần xem điều kiện dựa trên vai trò nào, ai có quyền cấp hoặc đổi vai trò, và luồng tài sản đi qua đâu. Một modifier đúng cú pháp không loại trừ lỗi ở nơi khác. Vì vậy đáp án đúng là **C**.

**Câu 10:** Khi đánh giá một ứng dụng có cầu nối và quyền quản trị, vì sao phải xem cả hai?

Cầu nối tạo thêm đường đi cho thông điệp hoặc tài sản giữa các mạng; quyền quản trị có thể cho phép thay đổi cấu hình hay điều khiển hệ thống. Hai yếu tố có cơ chế rủi ro khác nhau, nên không thể kết luận an toàn chỉ từ giao diện hay việc mã đã được rà soát. Đáp án **A, C** nêu đúng hai điểm cần xét.

## 7. Những lỗi thường gặp

- **Trạng thái hợp đồng** không đồng nghĩa với toàn bộ sự thật ngoài đời. Dữ liệu ngoài chuỗi cần cơ chế đưa vào, chẳng hạn oracle.
- **Tính xác định** không đồng nghĩa với chương trình không có lỗi. Một lỗi vẫn có thể được thực thi nhất quán.
- **Visibility** quy định khả năng truy cập thành phần; nó không tự chứng minh logic hàm an toàn.
- **Event** giúp bên ngoài theo dõi hoạt động; không nên nhầm nó với việc tự bảo đảm quyền hạn hay tính đúng đắn của trạng thái.
- **Kiểm toán** có thể tìm vấn đề nhưng không phải cam kết rằng không còn lỗi.
- **Phi tập trung** không xóa mọi điểm kiểm soát: quyền quản trị, oracle hoặc cầu nối có thể tạo phụ thuộc và rủi ro riêng.
- **Pháp lý và tuân thủ** phụ thuộc bối cảnh, cách dùng và nơi hoạt động; không suy ra chỉ từ nhãn Web3.
- **Mất khả năng khôi phục** là rủi ro riêng: giao dịch hoặc lỗi vận hành có thể khó hoặc không thể đảo ngược theo thiết kế hệ thống.

## 8. Câu hỏi ôn tập

### Câu 1

Hợp đồng thông minh được hiểu phù hợp nhất là gì?

A. Một chương trình thực thi theo quy tắc giao thức khi được gọi.  
B. Một văn bản pháp lý tự động có hiệu lực ở mọi quốc gia.  
C. Một kho dữ liệu ngoài chuỗi do một công ty vận hành.  
D. Một giao diện web chỉ hiển thị số dư token.  

**Đáp án:** A. **Giải thích:** Hợp đồng là chương trình được thực thi theo quy tắc giao thức. B khẳng định quá mức về pháp lý; C mô tả kho dữ liệu; D chỉ là giao diện.

### Câu 2

Cùng đầu vào và trạng thái, các nút cần có kết quả thực thi nhất quán. Tính chất này gọi là gì?

A. Token hóa  
B. Tính xác định  
C. Phishing  
D. Quản trị  

**Đáp án:** B. **Giải thích:** Tính xác định giúp các nút xử lý cùng quy tắc và thống nhất kết quả. Các lựa chọn khác là khái niệm khác.

### Câu 3

Đúng hay sai: Phát biểu sau đúng hay sai: Hợp đồng thông minh có thể tự tùy ý lấy mọi dữ liệu ngoài chuỗi mà không cần cơ chế trung gian.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hợp đồng không tự truy cập tùy ý dữ liệu ngoài chuỗi; có thể cần oracle hoặc cơ chế đưa dữ liệu vào.

### Câu 4

Trong Solidity, thành phần nào lưu dữ liệu thuộc trạng thái hợp đồng?

A. Event  
B. Visibility  
C. State variable  
D. Modifier  

**Đáp án:** C. **Giải thích:** State variable lưu dữ liệu trạng thái. Event phát thông tin, visibility quy định truy cập, modifier áp điều kiện.

### Câu 5

Một hợp đồng cần dùng dữ liệu từ bên ngoài blockchain. Vai trò phù hợp của oracle là gì?

A. Bảo đảm mọi dữ liệu bên ngoài luôn đúng.  
B. Đưa dữ liệu bên ngoài vào để hợp đồng có thể sử dụng.  
C. Thay thế máy ảo trong việc thực thi hàm.  
D. Xóa mọi rủi ro liên quan đến nguồn dữ liệu.  

**Đáp án:** B. **Giải thích:** Oracle chuyển dữ liệu ngoài chuỗi vào hệ thống. Nó không bảo đảm dữ liệu đúng, thay máy ảo hay xóa rủi ro nguồn.

### Câu 6

Đúng hay sai: Phát biểu sau đúng hay sai: Kiểm toán hợp đồng chứng minh rằng hợp đồng không còn lỗi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kiểm toán là hoạt động rà soát để tìm vấn đề, không phải bảo đảm tuyệt đối rằng không còn lỗi.

### Câu 7

Giả sử một hàm có modifier chỉ cho phép tài khoản quản trị gọi. Kết luận nào hợp lý nhất?

A. Mọi tài khoản đều gọi được vì hàm nằm trên blockchain.  
B. Hợp đồng chắc chắn an toàn vì đã có modifier.  
C. Modifier có thể giới hạn người gọi, nhưng cần xem ai kiểm soát vai trò và logic liên quan.  
D. Modifier tự đưa dữ liệu ngoài chuỗi vào hợp đồng.  

**Đáp án:** C. **Giải thích:** Modifier có thể áp điều kiện truy cập, nhưng cần lần theo quyền quản trị và logic. Nó không tự bảo đảm an toàn hay cung cấp dữ liệu.

### Câu 8

Chọn các mô tả phù hợp về thành phần Solidity (chọn nhiều).

A. Event có thể phát thông tin để bên ngoài theo dõi hoạt động.  
B. Visibility là nguồn dữ liệu ngoài chuỗi.  
C. Function chứa logic có thể được gọi.  
D. Modifier có thể áp dụng điều kiện cho hàm.  

**Đáp án:** A, C, D. **Giải thích:** Event phát thông tin, function thực hiện logic, modifier áp điều kiện. Visibility quy định truy cập, không phải nguồn dữ liệu.

### Câu 9

Giả sử người dùng vào một trang giả mạo, kết nối ví và ký một giao dịch mà họ hiểu sai. Rủi ro nào được minh họa trực tiếp?

A. Tính xác định  
B. Phishing  
C. Token hóa  
D. Phí thực thi  

**Đáp án:** B. **Giải thích:** Trang giả mạo dụ người dùng ký hành động có hại là phishing. Các lựa chọn khác không mô tả hành vi lừa đảo này.

### Câu 10

Giả sử một ứng dụng dùng cầu nối và có vai trò quản trị được phép đổi cấu hình. Khi thẩm định, nên xem những điểm nào (chọn nhiều)?

A. Cơ chế và rủi ro của cầu nối.  
B. Màu sắc giao diện là bằng chứng duy nhất về an toàn.  
C. Ai nắm quyền quản trị và có thể thay đổi điều gì.  
D. Việc dùng blockchain tự động loại bỏ mọi nghĩa vụ tuân thủ.  

**Đáp án:** A, C. **Giải thích:** Cần xem cầu nối và quyền quản trị. Giao diện không chứng minh an toàn; tuân thủ phụ thuộc bối cảnh.

### Câu 11

DApp là gì ở mức khái niệm?

A. Ứng dụng có logic hoặc tương tác dựa trên hợp đồng và mạng blockchain.  
B. Mọi trang web có nút đăng nhập.  
C. Một khóa riêng dùng để ký giao dịch.  
D. Một cơ chế chỉ dùng để tạo dữ liệu ngoài chuỗi.  

**Đáp án:** A. **Giải thích:** DApp gắn với logic hoặc tương tác dựa trên blockchain. Các lựa chọn còn lại lần lượt mô tả tính năng web chung, khóa và một chức năng dữ liệu.

### Câu 12

Đúng hay sai: Phát biểu sau đúng hay sai: Nghẽn mạng có thể ảnh hưởng đến khả năng người dùng thực hiện giao dịch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nghẽn mạng là một rủi ro vận hành có thể làm người dùng khó thực hiện giao dịch đúng lúc.

### Câu 13

Nêu hai câu hỏi thẩm định hữu ích khi xem một ứng dụng Web3 có quản trị và oracle.

**Đáp án:** Có thể hỏi ai kiểm soát quyền quản trị và quyền đó cho phép thay đổi điều gì; dữ liệu oracle đến từ đâu và cách xử lý khi dữ liệu sai hoặc không sẵn có ra sao.

### Câu 14

Kể tên hai yếu tố ngoài lỗi hợp đồng có thể gây tác động đáng kể tới người dùng.

**Đáp án:** Ví dụ: khóa bị lộ, phishing, quyền quản trị, oracle, cầu nối, nghẽn mạng hoặc mất khả năng khôi phục.

## 9. Tóm tắt kiến thức

- Hợp đồng thông minh là chương trình thực thi theo quy tắc giao thức, với trạng thái được tác động bởi giao dịch gọi hàm.
- Máy ảo thực thi logic; phí thực thi gắn với hoạt động, còn tính xác định giúp các nút đi đến kết quả nhất quán.
- Solidity có biến trạng thái, hàm, visibility, event và modifier; cần đọc chúng cùng luồng tài sản và quyền hạn.
- DApp, DeFi, NFT, DAO và token hóa là các khái niệm ứng dụng khác nhau, không tự bảo đảm lợi ích hay an toàn.
- Oracle đưa dữ liệu ngoài chuỗi vào hợp đồng nhưng tạo câu hỏi về độ tin cậy và nguồn dữ liệu.
- Đánh giá rủi ro cần xét khóa, phishing, lỗi, quản trị, cầu nối, nghẽn mạng, khả năng khôi phục, riêng tư và tuân thủ theo bối cảnh.

## 10. Bài học tiếp theo

Tiếp tục với [Ứng dụng sổ cái bất biến trong nhà đất, nguồn gốc và chuỗi cung ứng](../05-mo-rong-va-danh-gia/01-ung-dung-so-cai-bat-bien-trong-nha-dat-nguon-goc-va.md).
