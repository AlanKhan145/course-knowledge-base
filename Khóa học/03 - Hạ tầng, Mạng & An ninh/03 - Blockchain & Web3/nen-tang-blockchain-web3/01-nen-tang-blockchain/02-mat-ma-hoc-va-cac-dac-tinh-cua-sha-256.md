---
id: "blockchain--02"
title: "Mật mã học và các đặc tính của SHA-256"
description: "Giải thích vai trò của mật mã học và vận dụng các đặc tính SHA-256 để hiểu dấu vân tay số, tính toàn vẹn và giới hạn của mã băm."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["blockchain", "web3", "mat-ma-hoc", "sha-256"]
objectives:
  - "Giải thích vai trò của mật mã học và SHA-256 trong việc tạo dấu vân tay số cho dữ liệu."
  - "Mô tả năm đặc tính của hàm băm tốt và liên hệ chúng với SHA-256."
  - "So sánh mã băm của dữ liệu giống nhau và dữ liệu chỉ khác một ký tự."
  - "Phân tích khả năng và giới hạn của mã băm khi kiểm tra tính toàn vẹn tài liệu."
prerequisites:
  - "Blockchain là gì, cấu trúc khối và liên kết mật mã"
assessment: true
---

# Mật mã học và các đặc tính của SHA-256
> [!SUMMARY] Tóm tắt nhanh
> Mật mã học cung cấp công cụ bảo vệ dữ liệu; SHA-256 biến dữ liệu thành dấu vân tay số có độ dài cố định. Hiểu đặc tính và giới hạn của mã băm giúp bạn biết blockchain có thể phát hiện thay đổi dữ liệu như thế nào.

## 1. Tổng quan
Blockchain dựa vào các kỹ thuật mật mã để bảo vệ và liên kết dữ liệu. Bài trước giới thiệu cấu trúc khối và liên kết mật mã; bài này tập trung vào một công cụ cụ thể là SHA-256. Bạn sẽ hiểu vì sao nội dung giống nhau cho cùng kết quả, một thay đổi nhỏ làm mã băm biến đổi mạnh, và vì sao không thể xem mã băm như bằng chứng tuyệt đối rằng tài liệu là thật. Những kiến thức này chuẩn bị cho bài về sổ cái bất biến và khả năng chống sửa đổi.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của mật mã học và SHA-256 trong việc tạo dấu vân tay số cho dữ liệu.
- [ ] Mô tả năm đặc tính của hàm băm tốt và liên hệ chúng với SHA-256.
- [ ] So sánh mã băm của dữ liệu giống nhau và dữ liệu chỉ khác một ký tự.
- [ ] Phân tích khả năng và giới hạn của mã băm khi kiểm tra tính toàn vẹn tài liệu.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Blockchain là gì, cấu trúc khối và liên kết mật mã](./01-blockchain-la-gi-cau-truc-khoi-va-lien-ket-mat-ma.md). Cần nhớ rằng dữ liệu có thể được đại diện bằng mã băm, và mã băm của khối trước giúp tạo liên kết giữa các khối. Mã băm là kết quả tính toán trên dữ liệu, không phải bản sao có thể đọc được của dữ liệu đó.

## 4. Thử đoán trước
1. Nếu nhập cùng một văn bản vào SHA-256 hai lần, kết quả có giống nhau không?
2. Nếu chỉ đổi một dấu câu, mã băm có thay đổi nhẹ hay rất khác?
3. Nếu hai tệp có cùng mã băm, điều đó có chứng minh tài liệu chắc chắn đáng tin không?

## 5. Kiến thức cốt lõi

### 5.1. Mật mã học và hàm băm
**Cryptography** (mật mã học) là lĩnh vực xây dựng các phương pháp bảo vệ thông tin. Trong blockchain, các kỹ thuật mật mã góp phần bảo vệ dữ liệu và giúp các bên kiểm tra tính toàn vẹn. **Hash function** (hàm băm) nhận dữ liệu đầu vào dài ngắn khác nhau và tạo chuỗi đầu ra có kích thước cố định.

**SHA** là viết tắt của **Secure Hash Algorithm** (thuật toán băm an toàn). SHA-256 là thành viên trong họ SHA; “256” chỉ độ dài đầu ra tính bằng bit. Thuật toán được phát triển bởi NSA của Hoa Kỳ và được công khai, nên mọi người có thể nghiên cứu và sử dụng. Tính công khai cho phép phân tích thuật toán; nó không có nghĩa mọi cách sử dụng SHA-256 đều tự động an toàn.

### 5.2. Mã băm như dấu vân tay số
**Hash** (mã băm) thường được ví như dấu vân tay số của dữ liệu. Vân tay con người được dùng nhận diện trong pháp y và điều tra tội phạm; tài liệu khóa học nêu xác suất trùng vân tay khoảng 1 trên 60 triệu. Đây là phép so sánh trực giác, không phải xác suất va chạm của SHA-256.

Khi băm tài liệu, ta có thể dùng mã băm để nhận diện phiên bản hoặc kiểm tra nội dung có bị thay đổi. Người nhận tính lại mã từ tệp đang có rồi đối chiếu với mã được cung cấp qua kênh đáng tin. Nếu khác, dữ liệu không giống hoàn toàn ở mức đầu vào được băm. Nếu khớp, đó là bằng chứng mạnh về sự trùng khớp, nhưng không tự xác nhận ai tạo tài liệu hay nội dung có đúng sự thật.

### 5.3. Độ dài và cách biểu diễn
SHA-256 tạo đầu ra 256 bit. Thông thường, đầu ra được viết bằng 64 ký tự hệ thập lục phân; mỗi ký tự biểu diễn 4 bit: $64 \times 4 = 256$. Hệ thập lục phân dùng các chữ số 0–9 và chữ cái A–F (chữ thường cũng thường được chấp nhận khi biểu diễn).

Độ dài cố định nghĩa là một đoạn văn bản ngắn và cả một chương sách đều cho ra đầu ra 64 ký tự, miễn là dùng cùng quy tắc biểu diễn. Ví dụ, dán chương đầu của *War and Peace* vào công cụ SHA-256 vẫn cho mã băm dài 64 ký tự. Độ dài đầu ra không tiết lộ trực tiếp độ dài hay nội dung đầu vào.

### 5.4. Năm đặc tính của hàm băm tốt
| Đặc tính | Ý nghĩa | Tác dụng và giới hạn |
|---|---|---|
| Một chiều | Khó khôi phục đầu vào từ mã băm | Dùng để đối chiếu, không phải mã hóa có thể giải mã |
| Tính quyết định | Cùng đầu vào cho cùng đầu ra | Giúp nhiều bên tự tính và so sánh |
| Tính toán nhanh | Có thể tính mã băm hiệu quả | Hữu ích khi hệ thống xử lý nhiều dữ liệu |
| Hiệu ứng tuyết lở | Thay đổi nhỏ ở đầu vào làm đầu ra thay đổi mạnh | Khiến thay đổi khó bị che bằng cách chỉnh chút ít |
| Chống va chạm | Khó tìm hai đầu vào khác nhau có cùng đầu ra | Giảm khả năng giả mạo bằng cách giữ nguyên mã băm |

**Collision** (va chạm) là trường hợp hai dữ liệu khác nhau cho cùng mã băm. Vì số đầu vào có thể lớn hơn số đầu ra hữu hạn, va chạm phải tồn tại về mặt toán học theo nguyên lý pigeonhole (nguyên lý Dirichlet). Mục tiêu của thuật toán an toàn là khiến việc tìm va chạm thực tế cực kỳ khó, chứ không phải làm va chạm bất khả thi về lý thuyết.

### 5.5. Quy trình kiểm tra dấu vân tay số
```mermaid
flowchart LR
A["Tệp ban đầu"] --> B["Tính SHA-256"]
B --> C["Lưu hoặc gửi mã băm"]
D["Tệp nhận được"] --> E["Tính lại SHA-256"]
E --> F["So sánh hai mã"]
C --> F
```
Đầu vào phải được xác định chính xác: đổi một khoảng trắng, xuống dòng hoặc mã hóa ký tự cũng có thể làm đầu ra khác. Mã băm nhận diện đúng chuỗi byte được đưa vào; nó không tự hiểu rằng hai cách trình bày trông giống nhau là cùng tài liệu.

## 6. Giải thích chi tiết
### Một chiều không đồng nghĩa với bí mật tuyệt đối
SHA-256 không phải công cụ mã hóa. Mã hóa được thiết kế để người có khóa phù hợp giải mã dữ liệu; hàm băm không có bước giải mã tương ứng. Tuy vậy, nếu đầu vào dễ đoán, kẻ khác có thể thử các khả năng phổ biến rồi băm chúng để so sánh. Vì thế, lưu mật khẩu chỉ bằng SHA-256 thông thường là không phù hợp: hệ thống cần cơ chế chuyên dụng cho mật khẩu, có salt và chi phí tính toán được thiết kế để làm chậm thử đoán.

> [!WARNING] Không thay chữ ký số
> Mã băm giúp kiểm tra dữ liệu có khớp một giá trị đã biết hay không. Nó không chứng minh tác giả, quyền sở hữu hoặc sự chấp thuận của một người. Muốn xác thực người gửi thường cần chữ ký số và khóa công khai; nội dung đó sẽ được học riêng.

### Tính quyết định và hiệu ứng tuyết lở
Tính quyết định giúp hai máy tính độc lập tính cùng mã khi đầu vào byte giống hệt. Hiệu ứng tuyết lở khiến thay đổi nhỏ tạo đầu ra trông rất khác, nên người quan sát khó suy ra vị trí thay đổi chỉ bằng cách nhìn hai mã. Hiệu ứng này không tự phát hiện hay ngăn thay đổi; việc phát hiện chỉ xảy ra khi có mã tham chiếu để đối chiếu.

> [!TIP] Kiểm tra đúng đầu vào
> Khi so mã băm, hãy chắc rằng hai bên băm cùng tệp, cùng phiên bản và cùng cách xử lý byte. Ghi lại tên tệp hoặc phiên bản cạnh mã băm giúp tránh so nhầm.

### Chống va chạm và giới hạn của bằng chứng
Không thể tạo giấy sở hữu nhà giả mà vẫn giữ mã băm cũ theo cách khả thi nếu hệ thống dựa trên SHA-256 đúng cách; mục tiêu chống va chạm làm việc tìm hai tài liệu khác nhau cùng mã trở nên rất khó. Nhưng nếu kẻ tấn công có thể thay cả tài liệu lẫn mã băm tham chiếu, phép so sánh đơn thuần không bảo vệ được. Mã tham chiếu cần được lưu hoặc truyền qua kênh đáng tin cậy, hay được bảo vệ bằng cơ chế xác thực khác.

SHA-256 được thiết kế để đáp ứng năm đặc tính nêu trên trong ứng dụng phù hợp. Không nên hiểu thành bảo đảm tuyệt đối cho mọi hệ thống: triển khai sai, quản lý khóa kém, đầu vào không chuẩn hóa, hoặc nguồn mã tham chiếu không đáng tin đều có thể làm hỏng mục đích bảo vệ.

> [!NOTE] Phân biệt xác suất
> Con số khoảng 1 trên 60 triệu trong phần so sánh là số liệu về vân tay con người được tài liệu khóa học nêu. Nó không phải xác suất va chạm SHA-256.

## 7. Ví dụ minh họa
Giả sử Lan gửi cho Minh hợp đồng dạng tệp và muốn Minh kiểm tra tệp có bị đổi sau khi gửi hay không.

1. Lan chọn đúng tệp cuối cùng và tính mã SHA-256 của nội dung. Kết quả được biểu diễn bằng 64 ký tự thập lục phân.
2. Lan gửi tệp và mã băm cho Minh qua kênh Minh tin cậy. Gửi riêng mã băm qua cùng một kênh không đáng tin với tệp sẽ không đủ nếu kẻ khác có thể thay cả hai.
3. Minh tải tệp xuống và tự tính SHA-256 trên tệp nhận được.
4. Nếu hai mã giống nhau, Minh có cơ sở mạnh để kết luận tệp nhận được trùng nội dung byte với tệp Lan đã băm. Nếu khác, tệp đã thay đổi hoặc hai bên xử lý đầu vào khác nhau.
5. Kết quả khớp không chứng minh hợp đồng hợp pháp, chữ ký là của Lan, hay mọi điều khoản đúng. Nó chỉ trả lời câu hỏi về sự trùng khớp dữ liệu so với mã tham chiếu.

Giả sử Lan sửa một dấu phẩy. Tính quyết định đảm bảo mỗi lần băm bản sửa đều cho cùng một mã mới; hiệu ứng tuyết lở khiến mã mới khác mạnh so với mã cũ. Minh cần mã tham chiếu mới để xác nhận phiên bản đã sửa.

## 8. Thực hành
**Đề bài:** Một nhóm lưu mã SHA-256 của bản hướng dẫn trước khi phát hành. Người nhận có tệp tải về và mã tham chiếu được đăng trên trang nội bộ đã xác thực. Hãy viết cách kiểm tra, rồi nêu hai điều mà kết quả khớp không chứng minh.

- [ ] Nêu thao tác người nhận cần thực hiện.
- [ ] Giải thích ý nghĩa khi hai mã giống nhau.
- [ ] Nêu hai giới hạn của kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Người nhận tính SHA-256 trên đúng tệp tải về rồi so sánh với mã tham chiếu trên trang nội bộ đã xác thực. Nếu hai mã giống nhau, nội dung byte của tệp phù hợp với dữ liệu đã được băm để tạo mã tham chiếu, với giả định thuật toán và quy trình được dùng đúng. Kết quả không chứng minh tác giả là ai nếu không có cơ chế xác thực danh tính; cũng không chứng minh nội dung tài liệu là đúng hoặc hợp pháp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm mã băm với mã hóa** — mã hóa có thể giải mã bằng khóa; hàm băm không được thiết kế để khôi phục đầu vào.
- **Nhầm mã giống nhau với tài liệu đáng tin** — mã khớp chỉ so với giá trị tham chiếu, không xác nhận tính đúng đắn hay tác giả.
- **Nhầm va chạm hiếm với va chạm không thể có** — đầu ra hữu hạn khiến va chạm tồn tại về lý thuyết; điều cần thiết là khó tìm va chạm có chủ đích.
- **Nhầm thay đổi nhỏ với đầu ra đổi ít** — hiệu ứng tuyết lở làm đầu ra thay đổi mạnh dù đầu vào chỉ khác một ký tự.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích SHA-256 tạo dấu vân tay số cho dữ liệu như thế nào.
2. Hãy mô tả vì sao cùng một đầu vào luôn cho cùng mã băm.
3. Hãy dùng ví dụ để phân biệt hiệu ứng tuyết lở và chống va chạm.
4. Hãy nêu điều mã băm có thể kiểm tra và điều nó không thể tự chứng minh.

## 11. Câu hỏi ôn tập
### Câu 1

SHA-256 tạo đầu ra có độ dài nào?

A. 64 ký tự thập lục phân, tương ứng 256 bit  
B. 256 ký tự thập lục phân, tương ứng 1.024 bit  
C. Độ dài thay đổi theo số ký tự đầu vào  
D. Một ký tự thập lục phân đại diện toàn bộ tệp  

**Đáp án:** A. **Giải thích:** 64 ký tự, mỗi ký tự biểu diễn 4 bit, tương ứng 256 bit; các lựa chọn khác nhầm độ dài hoặc cách biểu diễn.

### Câu 2

Hai lần băm cùng một chuỗi byte bằng SHA-256 sẽ có đặc tính nào?

A. Mỗi lần cho mã ngẫu nhiên để tăng bảo mật  
B. Luôn cho cùng một mã băm  
C. Cho mã dài hơn nếu chạy lần thứ hai  
D. Khôi phục lại chuỗi byte ban đầu  

**Đáp án:** B. **Giải thích:** Đây là tính quyết định; SHA-256 không tạo mã ngẫu nhiên theo mỗi lần chạy và không phải cơ chế giải mã.

### Câu 3

Hiệu ứng tuyết lở mô tả điều gì?

A. Dữ liệu lớn làm mã băm dài hơn  
B. Mã băm có thể giải mã bằng khóa riêng  
C. Thay đổi nhỏ ở đầu vào làm đầu ra thay đổi mạnh  
D. Mọi đầu vào khác nhau chắc chắn có mã khác nhau  

**Đáp án:** C. **Giải thích:** Hiệu ứng tuyết lở nói về mức thay đổi đầu ra; nó không bảo đảm không có va chạm.

### Câu 4

Tình huống nào thể hiện va chạm hàm băm? (chọn nhiều)

A. Cùng một tệp được băm hai lần và cho cùng mã  
B. Hai tệp khác nhau cùng tạo ra một mã băm  
C. Hai chuỗi byte khác nhau cùng tạo ra một mã băm  
D. Tệp nhận được cho mã khác mã tham chiếu  

**Đáp án:** B, C. **Giải thích:** Cả B và C đều mô tả hai đầu vào khác nhau tạo cùng đầu ra. A là tính quyết định; D chỉ cho thấy mã không khớp.

### Câu 5

Đúng hay sai: Mã SHA-256 khớp với mã tham chiếu tự nó chứng minh tài liệu do một người cụ thể viết.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã băm kiểm tra sự trùng khớp nội dung với mã tham chiếu; xác thực tác giả cần cơ chế khác như chữ ký số.

### Câu 6

Vì sao va chạm SHA-256 có thể tồn tại về mặt toán học nhưng vẫn được xem là khó khai thác?

A. Vì đầu ra chỉ gồm chữ số, còn đầu vào chỉ gồm chữ cái  
B. Vì mọi tệp đều có cùng độ dài trước khi băm  
C. Vì thuật toán thêm ngẫu nhiên khác nhau cho mỗi lần băm  
D. Vì số đầu vào vượt số đầu ra hữu hạn, nhưng thuật toán được thiết kế để khó tìm cặp đầu vào khác nhau cùng mã  

**Đáp án:** D. **Giải thích:** Nguyên lý pigeonhole bảo đảm có va chạm khi đầu vào có thể vô hạn còn đầu ra hữu hạn; tính chống va chạm khiến việc tìm một va chạm hữu ích trở nên rất khó.

### Câu 7

Nêu quy trình cơ bản để người nhận kiểm tra tệp có khớp với mã SHA-256 tham chiếu.

**Đáp án:** Người nhận tính SHA-256 trên đúng tệp nhận được, rồi so sánh mã mới với mã tham chiếu lấy từ kênh đáng tin cậy. Nếu hai mã khớp, tệp phù hợp với dữ liệu đã được băm để tạo mã tham chiếu.

## 12. Tóm tắt kiến thức
- Mật mã học cung cấp kỹ thuật giúp bảo vệ dữ liệu; SHA-256 tạo dấu vân tay số.
- SHA-256 tạo đầu ra 256 bit, thường biểu diễn bằng 64 ký tự thập lục phân.
- Năm đặc tính gồm một chiều, tính quyết định, tính toán nhanh, hiệu ứng tuyết lở và chống va chạm.
- Mã băm giúp kiểm tra sự trùng khớp dữ liệu nhưng không tự chứng minh tác giả, tính hợp pháp hay độ đúng.
- Va chạm tồn tại về lý thuyết vì đầu ra hữu hạn; mục tiêu là khiến việc tìm va chạm thực tế rất khó.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nền tảng Blockchain và Web3
- Secure Hash Standard (FIPS 180-4)
- SHA-256
- Hash function và collision resistance

## 14. Bài học tiếp theo
Tiếp tục với [Sổ cái bất biến, sao chép dữ liệu và khả năng chống sửa đổi](./03-so-cai-bat-bien-sao-chep-du-lieu-va-kha-nang-chong.md) để tìm hiểu cách mã băm hỗ trợ phát hiện thay đổi trong sổ cái blockchain.
