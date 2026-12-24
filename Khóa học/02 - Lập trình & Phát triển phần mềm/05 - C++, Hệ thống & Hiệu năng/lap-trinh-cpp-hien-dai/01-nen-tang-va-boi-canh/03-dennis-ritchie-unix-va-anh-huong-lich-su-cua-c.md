---
id: "cpp--03"
title: "Dennis Ritchie, Unix và ảnh hưởng lịch sử của C"
description: "Giải thích được bối cảnh C ra đời, vai trò của Dennis Ritchie và ảnh hưởng của C đối với Unix cùng các hệ điều hành về sau."
order: 3
duration: 22
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "lich-su", "unix"]
objectives:
  - "Nêu được Dennis Ritchie là người tạo ra ngôn ngữ C và C ra đời năm 1972."
  - "Giải thích được nhu cầu hệ thống chia sẻ thời gian và máy tính mini trong bối cảnh C ra đời."
  - "Mô tả được mục đích dùng C để viết Unix và ảnh hưởng lịch sử tới các hệ điều hành sau này."
  - "Phân biệt được ảnh hưởng lịch sử của C với việc khẳng định một hệ điều hành được viết hoàn toàn bằng C."
prerequisites:
  - "Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C"
assessment: true
---

# Dennis Ritchie, Unix và ảnh hưởng lịch sử của C

> [!SUMMARY] Tóm tắt nhanh
> C do Dennis Ritchie phát triển năm 1972 trong bối cảnh cần xây dựng Unix hiệu quả trên máy tính mini. Cách kết hợp tính gần phần cứng với khả năng tổ chức chương trình đã ảnh hưởng sâu rộng đến hệ điều hành và ngôn ngữ về sau.

## 1. Tổng quan

Bài trước đã giải thích vì sao họ ngôn ngữ C phù hợp với những chương trình cần kiểm soát tài nguyên và hiệu năng. Bài này đặt lựa chọn ấy vào lịch sử: ai tạo ra C, C xuất hiện khi nào, và vấn đề nào khiến nó hữu ích. Ta cũng nối C với Unix và ảnh hưởng của Unix đối với những hệ điều hành khác. Hiểu bối cảnh giúp người học C++ thấy rằng C++ kế thừa một truyền thống kỹ thuật, nhưng không cần xem C++ như một bản sao của C.

## 2. Mục tiêu học tập

- [ ] Nêu được Dennis Ritchie là người tạo ra ngôn ngữ C và C ra đời năm 1972.
- [ ] Giải thích được nhu cầu hệ thống chia sẻ thời gian và máy tính mini trong bối cảnh C ra đời.
- [ ] Mô tả được mục đích dùng C để viết Unix và ảnh hưởng lịch sử tới các hệ điều hành sau này.
- [ ] Phân biệt được ảnh hưởng lịch sử của C với việc khẳng định một hệ điều hành được viết hoàn toàn bằng C.

## 3. Kiến thức cần chuẩn bị

Đọc [Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C](./02-cap-thap-hieu-nang-va-ly-do-chon-ho-ngon-ngu-c.md) trước nếu có thể. Bài đó đặt ra mối liên hệ giữa kiểm soát phần cứng, hiệu năng và lựa chọn ngôn ngữ; bài này giải thích bối cảnh lịch sử của mối liên hệ ấy.

Hai khái niệm cần nhớ: **operating system** (hệ điều hành) là phần mềm nền tảng quản lý máy tính và cung cấp dịch vụ cho chương trình; **time-sharing system** (hệ thống chia sẻ thời gian) cho phép nhiều người dùng hoặc tiến trình luân phiên sử dụng năng lực máy tính, tạo cảm giác họ có thể làm việc tương tác.

## 4. Thử đoán trước

1. Vì sao một ngôn ngữ có khả năng làm việc gần phần cứng lại hữu ích khi viết hệ điều hành?
2. Điều gì có thể thay đổi khi tổ chức muốn dùng máy tính mini thay vì chỉ dựa vào máy tính lớn đắt tiền?
3. Nếu một hệ điều hành về sau chịu ảnh hưởng của Unix, điều đó có nhất thiết có nghĩa là toàn bộ hệ điều hành ấy được viết bằng C không?

## 5. Kiến thức cốt lõi

### 5.1. Dennis Ritchie và C

Dennis Ritchie là người tạo ra ngôn ngữ C. C ra đời năm 1972, vào thời điểm các nhóm phát triển cần công cụ phù hợp để xây dựng phần mềm hệ thống. C không chỉ là một tập hợp cú pháp để viết chương trình nhỏ; nó được hình thành trong một công việc thực tế có yêu cầu rõ ràng: hỗ trợ phát triển hệ điều hành Unix.

Mốc 1972 là thông tin cần nhớ để định vị câu chuyện. Quan trọng hơn việc thuộc lòng mốc năm là hiểu mối liên hệ: một ngôn ngữ thường được định hình bởi loại vấn đề mà người tạo ra nó muốn giải quyết.

### 5.2. Nhu cầu hệ thống chia sẻ thời gian

Máy tính có giá trị khi nhiều người có thể dùng năng lực tính toán một cách hiệu quả. Trong bối cảnh hệ thống chia sẻ thời gian, hệ điều hành cần điều phối việc dùng CPU, bộ nhớ, thiết bị vào ra và các chương trình đang chạy. Phần mềm nền tảng như vậy cần tương tác chặt với máy, đồng thời phải đủ linh hoạt để nhóm phát triển sửa đổi và mở rộng.

Một ngôn ngữ quá xa đặc điểm máy có thể khiến một số thao tác hệ thống khó biểu đạt hoặc khó kiểm soát. Ngược lại, chỉ viết bằng mã máy hay hợp ngữ khiến chương trình khó đọc, khó bảo trì và khó chuyển sang phần cứng khác. C tạo ra một điểm cân bằng hữu ích: có cấu trúc cấp cao hơn mã máy, nhưng vẫn cho phép biểu đạt nhiều thao tác gần phần cứng.

### 5.3. Máy tính mini và động lực phát triển

Bối cảnh còn có sự phát triển của máy tính mini, bên cạnh các máy tính lớn đắt tiền của những nhà sản xuất như IBM hoặc Burroughs. Máy mini mở ra khả năng đưa năng lực tính toán đến nhiều tổ chức và nhóm hơn, nhưng tài nguyên của từng máy vẫn cần được sử dụng cẩn thận. Phần mềm hệ thống phải làm việc hiệu quả trong giới hạn của thiết bị, chứ không thể dựa vào tài nguyên vô hạn.

Điều này giúp lý giải vì sao tính gọn, khả năng kiểm soát và tính thực dụng của ngôn ngữ C có ý nghĩa. Nhu cầu không đơn giản là “máy nhỏ cần ngôn ngữ nhỏ”; đó là nhu cầu xây dựng hệ thống có thể quản lý máy tính và hỗ trợ người dùng một cách hiệu quả trên phần cứng cụ thể.

### 5.4. C, Unix và ảnh hưởng về sau

Mục đích chính khi phát triển C là để viết Unix. Unix là hệ điều hành quan trọng trong lịch sử máy tính; cách tổ chức và các ý tưởng của nó ảnh hưởng đến nhiều hệ thống về sau. Linux và hệ điều hành Macintosh là những ví dụ thường được nhắc đến khi nói về ảnh hưởng lịch sử của C và Unix.

Cần nói chính xác về mối quan hệ này. C được dùng để xây dựng Unix, còn Unix góp phần định hình những hệ điều hành về sau. Vì thế, nói Linux hoặc hệ điều hành Macintosh có liên hệ lịch sử với C/Unix không đồng nghĩa khẳng định mọi thành phần của chúng đều được viết hoàn toàn bằng C. Hệ điều hành hiện đại có thể gồm nhiều ngôn ngữ, thư viện và thành phần khác nhau.

| Khía cạnh | Bối cảnh | Ý nghĩa đối với C |
|---|---|---|
| Nhu cầu sử dụng | Hệ thống chia sẻ thời gian | Cần hệ điều hành điều phối tài nguyên và chương trình |
| Phần cứng | Máy tính mini phát triển bên cạnh máy lớn đắt tiền | Cần phần mềm hệ thống hiệu quả trên thiết bị cụ thể |
| Mục tiêu trực tiếp | Xây dựng Unix | C được dùng để triển khai phần mềm nền tảng |
| Ảnh hưởng lịch sử | Unix và họ hệ thống về sau, trong đó có Linux và Macintosh | C trở thành một phần quan trọng của truyền thống phần mềm hệ thống |

## 6. Giải thích chi tiết

Lịch sử C cho thấy quan hệ hai chiều giữa phần mềm và phần cứng. Phần cứng đặt ra giới hạn về tài nguyên và cách giao tiếp với thiết bị. Phần mềm hệ thống biến những khả năng phần cứng ấy thành dịch vụ mà chương trình và người dùng có thể sử dụng. Ngôn ngữ dùng để viết hệ điều hành phải giúp người phát triển nhìn thấy đủ chi tiết để kiểm soát máy, nhưng cũng phải giúp họ tổ chức mã thành những phần có thể đọc và sửa.

**Portability** (tính khả chuyển) là khả năng chuyển chương trình sang môi trường khác với mức chỉnh sửa hợp lý. C không làm mọi chương trình tự động chạy giống nhau trên mọi máy; tuy nhiên, viết phần lớn hệ điều hành bằng ngôn ngữ bậc cao hơn mã máy có thể giúp chuyển đổi và bảo trì thuận lợi hơn so với việc gắn toàn bộ chương trình vào một bộ lệnh cụ thể. Một số phần vẫn cần xử lý riêng theo kiến trúc phần cứng.

> [!TIP] Mẹo ghi nhớ
> Hãy nối bốn ý theo chuỗi: nhu cầu chia sẻ máy tính → cần hệ điều hành → Unix là mục tiêu → C là công cụ triển khai. Chuỗi này giúp nhớ quan hệ nhân quả thay vì chỉ học rời rạc tên người và năm.

Ảnh hưởng lịch sử cũng không có nghĩa là mọi hệ điều hành liên quan đều giống nhau. Có thể chịu ảnh hưởng từ ý tưởng, giao diện, cách tổ chức hoặc di sản kỹ thuật, mà vẫn có mã nguồn và cấu trúc riêng. Khi nói về Linux hoặc Macintosh, nên phân biệt ảnh hưởng của Unix/C khỏi tuyên bố cụ thể về ngôn ngữ dùng cho từng thành phần.

> [!WARNING] Tránh khẳng định quá mức
> Câu “Unix được viết bằng C” mô tả mục đích và vai trò quan trọng của C trong phát triển Unix. Câu “mọi hệ điều hành chịu ảnh hưởng Unix đều viết hoàn toàn bằng C” là khẳng định rộng hơn và không được suy ra từ mối liên hệ lịch sử đó.

Trong khóa C++ này, lịch sử C có tác dụng giải thích di sản kỹ thuật. C++ phát triển trong bối cảnh đã có C và hệ sinh thái phần mềm hệ thống. Tuy nhiên, các bài sau sẽ học công cụ, cú pháp, kiểu dữ liệu và thư viện C++ hiện đại; không nên lấy cách viết C cũ làm chuẩn duy nhất cho C++ hiện đại.

## 7. Ví dụ minh họa

Giả sử một nhóm kỹ sư cần xây dựng hệ điều hành cho máy tính mini, đồng thời muốn nhiều người có thể tương tác với máy trong các lượt sử dụng. Họ cần một chương trình quản lý thiết bị và tài nguyên, nhưng cũng cần thay đổi phần mềm khi thiết kế hệ thống tiến triển.

1. **Xác định vấn đề:** máy phải điều phối CPU, bộ nhớ và thiết bị cho hệ thống chia sẻ thời gian. Chương trình thông thường không đủ; cần phần mềm nền tảng.
2. **Chọn mục tiêu hệ thống:** nhóm xây dựng Unix để cung cấp môi trường vận hành và quản lý máy. Đây là mục tiêu trực tiếp gắn với sự ra đời của C.
3. **Chọn công cụ phù hợp:** dùng C giúp viết phần mềm hệ thống với cấu trúc dễ quản lý hơn mã máy, trong khi vẫn giữ khả năng làm việc gần phần cứng.
4. **Nhìn về ảnh hưởng:** khi Unix trở thành một mốc quan trọng, các hệ điều hành về sau như Linux và hệ điều hành Macintosh có thể được nhắc đến trong câu chuyện ảnh hưởng của C và Unix. Điều đó không cho phép kết luận rằng tất cả mã của chúng đều là C.

Lý do của từng bước nằm ở yêu cầu thực tế: điều phối máy cần quyền kiểm soát; phát triển lâu dài cần mã có thể đọc và sửa; ảnh hưởng lịch sử cần được diễn đạt cẩn trọng, không đánh đồng nguồn gốc với toàn bộ chi tiết triển khai.

## 8. Thực hành

**Đề bài:** Viết một đoạn 5–7 câu giải thích vì sao C xuất hiện trong bối cảnh Unix. Đoạn viết phải nêu Dennis Ritchie, năm 1972, nhu cầu chia sẻ thời gian, máy tính mini và một giới hạn khi nói về ảnh hưởng tới Linux hoặc Macintosh.

- [ ] Nêu đúng người tạo ra C và năm ra đời.
- [ ] Giải thích được nhu cầu hệ thống chia sẻ thời gian.
- [ ] Đề cập sự phát triển của máy tính mini bên cạnh máy lớn đắt tiền.
- [ ] Nêu Unix là mục tiêu chính khi phát triển C.
- [ ] Không khẳng định mọi thành phần Linux hoặc Macintosh đều viết bằng C.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dennis Ritchie tạo ra ngôn ngữ C, ra đời năm 1972. C được phát triển chủ yếu để hỗ trợ viết Unix. Khi đó, hệ thống chia sẻ thời gian đặt ra nhu cầu điều phối tài nguyên máy tính cho người dùng và chương trình. Máy tính mini cũng phát triển bên cạnh các máy tính lớn đắt tiền của IBM hoặc Burroughs, khiến việc xây dựng phần mềm hệ thống hiệu quả trở nên quan trọng. C cho phép tổ chức chương trình rõ hơn mã máy mà vẫn làm việc gần phần cứng. Unix và C có ảnh hưởng lịch sử tới nhiều hệ điều hành về sau, trong đó thường nhắc tới Linux và hệ điều hành Macintosh. Mối liên hệ này không chứng minh rằng toàn bộ mã của các hệ điều hành ấy được viết bằng C.

</details>

## 9. Những lỗi thường gặp

- **Nhầm C với Unix** — C là ngôn ngữ lập trình; Unix là hệ điều hành được phát triển với C.
- **Nhầm “ảnh hưởng” với “viết hoàn toàn bằng”** — ảnh hưởng có thể là ý tưởng và di sản kỹ thuật, không tự động cho biết mọi thành phần dùng ngôn ngữ nào.
- **Nhầm máy tính mini với máy tính không cần hệ điều hành** — máy nhỏ vẫn cần phần mềm quản lý tài nguyên, nhất là khi nhiều người hoặc tiến trình chia sẻ hệ thống.
- **Nhầm mốc lịch sử với lý do kỹ thuật** — nhớ năm 1972 là hữu ích, nhưng cần giải thích vì sao C phù hợp với mục tiêu xây dựng Unix.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vai trò của Dennis Ritchie trong lịch sử C bằng một câu.
2. Vì sao nhu cầu chia sẻ thời gian làm tăng yêu cầu đối với hệ điều hành?
3. Máy tính mini và máy lớn đắt tiền tạo nên bối cảnh phát triển phần mềm hệ thống như thế nào?
4. Hãy diễn đạt chính xác mối liên hệ giữa C, Unix, Linux và hệ điều hành Macintosh.

## 11. Câu hỏi ôn tập

### Câu 1

Ai là người tạo ra ngôn ngữ C?

A. Dennis Ritchie  
B. Một nhóm thiết kế Unix không có tác giả cụ thể  
C. Nhà sản xuất máy tính IBM  
D. Đội phát triển hệ điều hành Macintosh  

**Đáp án:** A. **Giải thích:** Dennis Ritchie là người tạo ra C; các lựa chọn còn lại không xác định tác giả của ngôn ngữ này.

### Câu 2

C ra đời vào năm nào?

A. 1969  
B. 1972  
C. 1983  
D. 1991  

**Đáp án:** B. **Giải thích:** Mốc ra đời được nêu cho C là năm 1972; các năm khác không phải đáp án của câu hỏi này.

### Câu 3

Mục đích chính khi phát triển C là gì?

A. Tạo trình duyệt web cho máy tính mini  
B. Thay thế mọi hệ điều hành hiện có  
C. Hỗ trợ viết hệ điều hành Unix  
D. Xây dựng một ngôn ngữ chỉ dùng cho tính toán khoa học  

**Đáp án:** C. **Giải thích:** C được phát triển chủ yếu để viết Unix; các lựa chọn khác gán cho C những mục tiêu không phù hợp.

### Câu 4

Bối cảnh nào góp phần tạo nhu cầu phát triển C? (chọn nhiều)

A. Nhu cầu hệ thống chia sẻ thời gian hiệu quả  
B. Sự phát triển của máy tính mini bên cạnh máy lớn đắt tiền  
C. Nhu cầu viết ứng dụng di động cho điện thoại thông minh  
D. Sự phổ biến của dịch vụ đám mây hiện đại  

**Đáp án:** A, B. **Giải thích:** Chia sẻ thời gian và sự phát triển của máy tính mini là các yếu tố thuộc bối cảnh lịch sử nêu ra; ứng dụng điện thoại và dịch vụ đám mây thuộc thời kỳ khác.

### Câu 5

Đúng hay sai: Việc Unix và C có ảnh hưởng đến Linux hoặc hệ điều hành Macintosh chứng minh rằng mọi thành phần của các hệ điều hành đó đều được viết bằng C.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ảnh hưởng lịch sử không chứng minh ngôn ngữ triển khai của mọi thành phần; hệ điều hành có thể kết hợp nhiều ngôn ngữ và thành phần.

### Câu 6

Vì sao C phù hợp với công việc xây dựng phần mềm hệ thống trong bối cảnh máy tính mini và chia sẻ thời gian?

A. Vì C loại bỏ nhu cầu quản lý tài nguyên và thiết bị.  
B. Vì C khiến mọi phần mềm tự động tương thích với mọi máy tính.  
C. Vì C chỉ có thể chạy trên máy tính lớn đắt tiền.  
D. Vì C cân bằng khả năng tổ chức mã với khả năng làm việc gần phần cứng.  

**Đáp án:** D. **Giải thích:** Phần mềm hệ thống cần kiểm soát máy nhưng cũng cần mã dễ tổ chức hơn mã máy; C hỗ trợ sự cân bằng đó.

### Câu 7

Nêu mối liên hệ giữa Dennis Ritchie, C và Unix, đồng thời chỉ ra một giới hạn khi diễn đạt ảnh hưởng của C tới hệ điều hành về sau.

**Đáp án:** Dennis Ritchie tạo ra C, ra đời năm 1972 chủ yếu để viết Unix. Unix và C có ảnh hưởng lịch sử tới các hệ điều hành về sau, nhưng điều đó không chứng minh rằng mọi thành phần của những hệ điều hành ấy đều được viết bằng C.

## 12. Tóm tắt kiến thức

- Dennis Ritchie là người tạo ra C; C ra đời năm 1972.
- C được phát triển chủ yếu để viết hệ điều hành Unix.
- Bối cảnh gồm nhu cầu hệ thống chia sẻ thời gian hiệu quả và sự phát triển của máy tính mini bên cạnh máy lớn đắt tiền.
- C giúp viết phần mềm hệ thống với khả năng tổ chức mã và làm việc gần phần cứng.
- Unix và C có ảnh hưởng lịch sử tới các hệ điều hành về sau; ảnh hưởng không đồng nghĩa toàn bộ hệ điều hành được viết bằng C.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình C++ hiện đại từ nền tảng đến thực hành.
- The C Programming Language.
- Unix operating system history.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng và bối cảnh](./04-on-tap-nen-tang-va-boi-canh.md) để củng cố mối liên hệ giữa phần cứng, hiệu năng, C và lịch sử Unix trước khi chuyển sang công cụ phát triển.
