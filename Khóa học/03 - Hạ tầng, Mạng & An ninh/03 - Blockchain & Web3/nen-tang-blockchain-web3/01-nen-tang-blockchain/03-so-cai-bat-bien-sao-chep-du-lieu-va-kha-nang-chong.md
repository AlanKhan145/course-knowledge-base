---
id: "blockchain--03"
title: "Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi"
description: "Giải thích cách lịch sử được liên kết và sao chép giúp phát hiện sửa đổi, đồng thời nhận diện giới hạn của tính bất biến."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "so-cai", "bao-mat-du-lieu"]
objectives:
  - "Giải thích sổ cái bất biến và cơ chế liên kết các khối bằng mã băm."
  - "So sánh rủi ro của sổ cái tập trung với sổ cái blockchain được sao chép."
  - "Mô tả vì sao sửa dữ liệu có thể làm lộ dấu vết và cần vượt qua nhiều bản sao."
  - "Vận dụng mô hình này để đánh giá một hồ sơ quyền sở hữu minh họa."
prerequisites:
  - "Mật mã học và các đặc tính của SHA-256"
assessment: true
---

# Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi
> [!SUMMARY] Tóm tắt nhanh
> Blockchain liên kết lịch sử bằng mã băm và có thể sao chép trên nhiều nút. Cách này làm thay đổi trái phép dễ bị phát hiện, khó được chấp nhận, nhưng không tự bảo đảm dữ liệu ban đầu là đúng.

## 1. Tổng quan
Quyền sở hữu nhà cần được ghi nhận để người mua chứng minh giao dịch và cơ quan có thẩm quyền tra cứu lịch sử. Sổ giấy hay tệp điện tử tập trung có thể mất, hỏng, bị đánh cắp hoặc bị sửa. Blockchain lưu lịch sử theo các khối liên kết và thường được nhiều nút giữ bản sao. Bài này nối tiếp kiến thức về mã băm và chuẩn bị cho chủ đề mạng ngang hàng.

## 2. Mục tiêu học tập
- [ ] Giải thích sổ cái bất biến và cơ chế liên kết các khối bằng mã băm.
- [ ] So sánh rủi ro của sổ cái tập trung với sổ cái blockchain được sao chép.
- [ ] Mô tả vì sao sửa dữ liệu có thể làm lộ dấu vết và cần vượt qua nhiều bản sao.
- [ ] Vận dụng mô hình này để đánh giá một hồ sơ quyền sở hữu minh họa.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Mật mã học và các đặc tính của SHA-256](./02-mat-ma-hoc-va-cac-dac-tinh-cua-sha-256.md). Cần nhớ hàm băm biến dữ liệu thành giá trị có độ dài cố định; thay đổi đầu vào thường làm đầu ra thay đổi mạnh. Mã băm giúp nhận biết dữ liệu đã khác, nhưng không tự mã hóa hay chứng minh dữ liệu đúng.

## 4. Thử đoán trước
1. Nếu một dòng hồ sơ điện tử bị sửa, điều gì có thể giúp phát hiện?
2. Vì sao một bản sao duy nhất dễ gặp rủi ro hơn nhiều bản sao?
3. Ghi dữ liệu lên blockchain có đồng nghĩa dữ liệu chắc chắn đúng không?

## 5. Kiến thức cốt lõi
### 5.1. Sổ cái quyền sở hữu
**Immutable ledger** (sổ cái bất biến) là sổ ghi lịch sử mà các mục đã xác nhận được thiết kế để không thể tùy tiện viết lại. Trong giao dịch nhà, người mua dùng tiền mua nhà và nhận giấy chứng nhận quyền sở hữu, thường gọi là **deed** hoặc **title deed**. Người mua mang giấy tờ đến cơ quan có thẩm quyền như UBND hoặc hội đồng thành phố để đăng ký quyền sở hữu vào sổ cái của cơ quan.

Sổ cái ghi ai sở hữu tài sản và lịch sử thay đổi quyền. Cơ quan đăng ký vẫn xác minh hồ sơ và công nhận quyền theo quy định; công nghệ lưu trữ không thay thế quy trình pháp lý.

### 5.2. Điểm yếu của cách lưu tập trung
Nhiều nơi có thể vẫn dùng sổ giấy viết tay; ngay cả ở quốc gia phát triển, hồ sơ giấy có đánh số trang cũng từng được sử dụng. Giấy có thể thất lạc, hỏng do cháy hoặc bị trộm. Xé trang rồi dán trang khác là kiểu giả mạo trực quan. Tệp điện tử như bảng tính có thể bị chỉnh sửa một dòng nếu người có quyền truy cập thao tác được.

| Cách lưu | Rủi ro điển hình | Hậu quả |
|---|---|---|
| Sổ giấy | Mất, hỏng, trộm cắp, thay trang | Thiếu hồ sơ hoặc khó xác minh lịch sử |
| Tệp điện tử tập trung | Sửa dòng, lỗi thiết bị hoặc tài khoản | Nội dung có thể đổi tại một nơi |
| Blockchain nhiều bản sao | Sửa một bản không đủ để thay lịch sử mạng chấp nhận | Sai khác có thể bị phát hiện qua đối chiếu |

Hồ sơ sai có thể gây tranh chấp hoặc khiến người đang sống trong nhà gặp nguy cơ mất quyền nếu hồ sơ công nhận bị sửa mà không thể chứng minh lại. Đây là nguy cơ, không phải khẳng định một dòng dữ liệu tự động quyết định quyền sở hữu ở mọi hệ thống.

### 5.3. Liên kết bằng mã băm
Trong blockchain, giao dịch được đưa vào khối mới theo quy tắc mạng. Mỗi khối có dữ liệu và thông tin liên kết đến khối trước, thường thông qua mã băm. Có thể hình dung chuỗi như sau:

```mermaid
flowchart LR
A["Khối trước"] --> B["Mã băm tham chiếu"]
B --> C["Khối hiện tại"]
C --> D["Mã băm của khối hiện tại"]
D --> E["Khối tiếp theo"]
```

Nếu dữ liệu trong một khối bị đổi, mã băm tính từ nội dung đó sẽ đổi. Khối tiếp theo vẫn lưu tham chiếu cũ, nên liên kết không còn khớp. Người sửa muốn chuỗi nhất quán trở lại phải tạo lại các khối sau và thuyết phục mạng chấp nhận lịch sử đó.

### 5.4. Sao chép trên mạng
**Peer-to-peer (P2P)** (mạng ngang hàng) cho phép các nút trao đổi trực tiếp và duy trì bản sao theo quy tắc giao thức. Blockchain không nhất thiết chỉ nằm tại một máy chủ hay cơ quan. Thay đổi một bản đơn lẻ không tự làm các bản còn lại đổi theo. Muốn thay đổi lịch sử được mạng chấp nhận, kẻ tấn công phải vượt qua cơ chế xác thực và đồng thuận của mạng.

## 6. Giải thích chi tiết
Tính bất biến không có nghĩa dữ liệu vật lý không thể bị chạm tới. Nó mô tả mức độ khó để sửa lịch sử đã ghi mà không bị phát hiện hoặc không được mạng chấp nhận. Mã băm tạo dấu kiểm tra; liên kết giữa các khối khiến sửa một khối ảnh hưởng các tham chiếu phía sau. Bản sao phân tán tạo thêm lớp đối chiếu. Các yếu tố phối hợp với nhau.

> [!TIP] Hãy nhớ
> Mã băm giống dấu kiểm tra: nội dung đổi thì dấu không còn phù hợp. Nó không phải khóa bí mật để ngăn mọi người đọc dữ liệu.

Càng có thêm khối sau một giao dịch, việc viết lại lịch sử thường càng khó vì cần tính lại chuỗi phía sau và đạt sự chấp nhận của mạng. Mức bảo đảm cụ thể phụ thuộc giao thức, cơ chế đồng thuận, số lượng và tính độc lập của nút. Không có con số chung cho mọi blockchain.

> [!WARNING] Giới hạn cần biết
> Blockchain có thể lưu thông tin sai ngay từ đầu. Nếu người nhập hồ sơ dùng giấy tờ giả hoặc quy trình xác minh thất bại, tính bất biến chỉ giữ lịch sử đã ghi, không biến dữ liệu sai thành đúng.

Trong hệ thống tập trung, quản trị viên có thể có quyền sửa dữ liệu ở một nơi; điều đó thuận tiện cho đính chính nhưng đòi hỏi kiểm soát truy cập, nhật ký và sao lưu. Trong blockchain, sửa sai thường được biểu diễn bằng giao dịch hoặc bản ghi mới theo quy tắc, để lịch sử cũ còn truy vết. Không phải blockchain nào cũng công khai toàn bộ dữ liệu hay để mọi nút lưu mọi thông tin.

## 7. Ví dụ minh họa
Giả sử chị An mua một căn nhà và hồ sơ quyền sở hữu được ghi vào blockchain do nhiều nút duy trì.

1. Cơ quan có thẩm quyền kiểm tra hồ sơ giao dịch. Việc xác minh ngoài đời vẫn cần thiết vì blockchain không tự biết ai thật sự có quyền bán nhà.
2. Giao dịch chuyển quyền được đưa vào khối mới. Khối liên kết với khối trước bằng mã băm, bổ sung lịch sử sở hữu.
3. Một người sửa dữ liệu trong bản sao trên máy mình. Nội dung khối đổi nên mã băm đổi; tham chiếu từ khối sau không còn khớp.
4. Các nút khác đối chiếu bản sao và kiểm tra quy tắc. Bản sửa đơn lẻ không tự trở thành lịch sử được chấp nhận.
5. Nếu có sai sót hợp lệ, cơ quan và mạng cần xử lý theo quy trình sửa hoặc ghi nhận mới. Lịch sử thay đổi có thể được giữ để kiểm toán.

Cơ chế hữu ích vì kết hợp dấu kiểm tra mật mã, liên kết theo thứ tự và nhiều bản sao. Nó không loại bỏ tranh chấp pháp lý, lỗi nhập liệu hay nhu cầu quản trị.

## 8. Thực hành
Một cơ quan lưu hồ sơ quyền sở hữu trong một bảng tính duy nhất trên máy chủ. Nêu ba rủi ro, mô tả cách liên kết khối và lưu nhiều bản sao có thể cải thiện khả năng phát hiện sửa đổi, rồi nêu một giới hạn blockchain không giải quyết.

- [ ] Nêu rủi ro mất, hỏng, bị đánh cắp hoặc sửa tệp.
- [ ] Giải thích thay đổi dữ liệu làm mã băm và liên kết sau đó không khớp.
- [ ] Giải thích vì sao một bản sao bị sửa không tự đổi các bản khác.
- [ ] Nêu giới hạn về tính đúng đắn của dữ liệu đầu vào.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bảng tính tập trung có thể bị sửa một dòng, mất do lỗi máy chủ hoặc không truy cập được sau sự cố. Trong blockchain, thay đổi dữ liệu khối làm mã băm đổi và khiến tham chiếu của khối sau không khớp; các bản sao độc lập giúp phát hiện sai khác và mạng chỉ chấp nhận lịch sử phù hợp quy tắc. Tuy vậy, blockchain không tự xác minh giao dịch mua nhà ngoài đời, nên dữ liệu đầu vào vẫn có thể sai.

</details>

## 9. Những lỗi thường gặp
- **Nhầm bất biến với không thể sửa về mặt vật lý** — sửa vẫn có thể xảy ra ở một bản, nhưng có thể bị phát hiện hoặc không được mạng chấp nhận.
- **Nhầm mã băm với mã hóa** — mã băm tạo dấu kiểm tra; mã hóa nhằm che nội dung với người không có khóa.
- **Nhầm nhiều bản sao với nhiều bản sao lưu do một người kiểm soát** — nút độc lập và quy tắc mạng mới tạo khả năng đối chiếu có ý nghĩa.
- **Nhầm dữ liệu bất biến với dữ liệu đúng** — tính bất biến bảo vệ lịch sử đã ghi, không xác nhận sự thật ban đầu.

## 10. Giải thích bằng lời của bạn
1. Sổ cái bất biến có nghĩa gì trong thực tế?
2. Mã băm liên hệ thế nào với khối trước và khối sau?
3. Nhiều bản sao giúp phát hiện sửa đổi ra sao?
4. Vì sao dữ liệu ghi lên blockchain vẫn có thể sai?

## 11. Câu hỏi ôn tập
### Câu 1
Trong ví dụ mua nhà, người mua thường làm gì để quyền sở hữu được ghi nhận trong sổ cái của cơ quan?

A. Mang giấy tờ đến cơ quan có thẩm quyền để đăng ký quyền sở hữu  
B. Tự sửa mọi bản sao hồ sơ trên mạng  
C. Chỉ giữ giấy chứng nhận ở nhà, không cần đăng ký  
D. Tính mã băm căn nhà để thay thủ tục đăng ký  

**Đáp án:** A. **Giải thích:** Đăng ký tại cơ quan có thẩm quyền đưa thông tin vào sổ cái chính thức; các lựa chọn khác không mô tả quy trình này.

### Câu 2
Điều gì thường xảy ra khi dữ liệu trong một khối bị thay đổi?

A. Mã băm cũ tự cập nhật trên mọi nút  
B. Mã băm của khối thay đổi và liên kết sau đó có thể không còn khớp  
C. Các khối sau tự xóa mà không để lại dấu vết  
D. Dữ liệu trở nên bí mật với mọi người  

**Đáp án:** B. **Giải thích:** Nội dung đổi làm mã băm đổi, khiến tham chiếu tiếp theo có thể lệch; mã băm không tự cập nhật hoặc mã hóa dữ liệu.

### Câu 3
Đúng hay sai: Sổ cái bất biến có thể khiến dữ liệu sai được ghi ban đầu trở thành đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tính bất biến bảo vệ lịch sử đã ghi, không xác nhận độ chính xác của dữ liệu đầu vào.

### Câu 4
Vì sao nhiều bản sao blockchain có thể làm việc sửa đổi trái phép khó hơn? (chọn nhiều)

A. Một bản bị sửa không tự thay đổi các bản sao còn lại  
B. Mọi bản sao luôn do một quản trị viên duy nhất kiểm soát  
C. Các nút có thể đối chiếu dữ liệu và áp dụng quy tắc mạng  
D. Có bản sao đồng nghĩa giao dịch ngoài đời đã được xác minh  

**Đáp án:** A, C. **Giải thích:** Các bản sao cho phép đối chiếu và kiểm tra theo quy tắc; B và D không phải đặc tính được bảo đảm.

### Câu 5
Rủi ro nào phù hợp với sổ giấy truyền thống?

A. Mã băm thay đổi vì dữ liệu được sao chép  
B. Mạng ngang hàng từ chối giao dịch  
C. Trang giấy có thể bị mất, hỏng, trộm hoặc thay thế  
D. Mọi bản sao tự phát hiện lỗi nhập liệu ngoài đời  

**Đáp án:** C. **Giải thích:** Sổ giấy có thể gặp rủi ro vật lý nêu ở C; các lựa chọn khác mô tả cơ chế số hoặc khẳng định không có cơ sở.

### Câu 6
Điều gì khiến càng có nhiều khối sau một giao dịch thì việc viết lại lịch sử thường khó hơn?

A. Mỗi khối mới xóa nội dung khối cũ  
B. Cần làm lại các liên kết phía sau và đạt chấp nhận của mạng  
C. Mã băm trở thành khóa riêng của chủ sở hữu  
D. Các nút ngừng lưu bản sao khi chuỗi dài hơn  

**Đáp án:** B. **Giải thích:** Sửa khối cũ làm lệch liên kết tiếp theo và người sửa phải vượt qua quy tắc chấp nhận của mạng.

### Câu 7
Nêu khác biệt chính giữa sổ cái tập trung và sổ cái blockchain có nhiều bản sao, cùng một giới hạn của blockchain trong việc ghi nhận quyền sở hữu.

**Đáp án:** Sổ cái tập trung thường được quản lý tại một nơi nên việc sửa một tệp có thể ảnh hưởng bản ghi chính; blockchain có thể được nhiều nút sao chép và đối chiếu theo quy tắc chung. Blockchain không tự xác minh giấy tờ hoặc sự kiện ngoài đời, nên dữ liệu đầu vào vẫn có thể sai.

## 12. Tóm tắt kiến thức
- Sổ cái quyền sở hữu ghi nhận giao dịch và lịch sử thay đổi quyền.
- Sổ giấy và tệp tập trung có thể mất, hỏng, bị trộm hoặc bị sửa.
- Mã băm liên kết các khối; sửa dữ liệu có thể làm liên kết phía sau không khớp.
- Nhiều bản sao giúp phát hiện sai khác và khiến sửa lịch sử được chấp nhận khó hơn.
- Tính bất biến không bảo đảm dữ liệu ban đầu đúng và không thay thế xác minh pháp lý.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nền tảng Blockchain và Web3
- Hàm băm mật mã
- Sổ cái phân tán
- Mạng ngang hàng và cơ chế đồng thuận

## 14. Bài học tiếp theo
Tiếp tục với [Phi tập trung và mạng ngang hàng](./04-phi-tap-trung-va-mang-ngang-hang.md) để hiểu các nút kết nối và phối hợp duy trì bản sao sổ cái như thế nào.
