---
id: "cpp--04"
title: "Ôn tập: Nền tảng và bối cảnh"
description: "Hệ thống hóa khái niệm lập trình, thuật toán, vai trò của C và bối cảnh lịch sử để chuẩn bị học C++ hiện đại."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "nen-tang", "lich-su"]
objectives:
  - "Giải thích mối liên hệ giữa lập trình, thuật toán và việc máy tính thực thi chương trình."
  - "So sánh lý do C phù hợp với phần mềm hệ thống và việc tiếp cận chi tiết cấp thấp."
  - "Liệt kê các mốc, nhân vật và bối cảnh chính trong lịch sử ra đời của C."
  - "Vận dụng kiến thức module để phân tích một tình huống chọn công cụ lập trình."
prerequisites:
  - "Bài trước: Dennis Ritchie, Unix và ảnh hưởng lịch sử của C"
assessment: true
---

# Ôn tập: Nền tảng và bối cảnh

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom các ý nền tảng về lập trình, thuật toán, máy tính và lịch sử C thành một bản đồ để bạn tự kiểm tra mức hiểu. Nắm được bối cảnh giúp bạn học C++ có chủ đích, thay vì chỉ ghi nhớ cú pháp.

## 1. Tổng quan

Module này bắt đầu từ câu hỏi chương trình là gì và máy tính thực thi nó ra sao. Bạn đã gặp thuật toán như một chuỗi bước có thể diễn đạt chính xác, các cách biến thuật toán thành mã máy tính chạy được, và lý do ngôn ngữ lập trình cần cân bằng giữa khả năng kiểm soát hệ thống, hiệu năng và mức độ dễ diễn đạt.

C là một phần quan trọng của bối cảnh đó. C được dùng rộng rãi trong hệ điều hành và phần mềm hệ thống, đồng thời cho người lập trình tiếp xúc gần hơn với quản lý bộ nhớ, con trỏ và cấu trúc dữ liệu. Lịch sử C gắn với Dennis Ritchie, Unix, nhu cầu về hệ thống chia sẻ thời gian hiệu quả và sự phát triển của máy tính mini.

Bài ôn tập giúp bạn kết nối các ý này và phân biệt điều gì là khái niệm chung của lập trình với điều gì là đặc điểm lịch sử của C. C++ kế thừa nhiều bối cảnh từ C nhưng có thêm những công cụ và cách tổ chức riêng sẽ được học ở các module sau. Vì vậy, không nên xem C và C++ là cùng một ngôn ngữ.

## 2. Mục tiêu học tập

- [ ] Giải thích lập trình là quá trình diễn đạt công việc cho máy tính bằng mã.
- [ ] Mô tả cách thuật toán được biểu diễn để máy tính thực hiện thông qua biên dịch hoặc thông dịch.
- [ ] Nêu được lý do C gần với hệ thống và có ích khi tìm hiểu chi tiết cấp thấp.
- [ ] Kể lại các mốc chính về tác giả, năm ra đời, mục đích và ảnh hưởng của C.

## 3. Kiến thức cần chuẩn bị

Để ôn lại khái niệm lập trình và cách máy tính thực hiện chương trình, xem [Lập trình, thuật toán và cách máy tính thực thi chương trình](./01-lap-trinh-thuat-toan-va-cach-may-tinh-thuc-thi.md). Phần lựa chọn ngôn ngữ, hiệu năng và chi tiết cấp thấp được trình bày trong [Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C](./02-cap-thap-hieu-nang-va-ly-do-chon-ho-ngon-ngu-c.md). Bạn cũng có thể đọc lại [Dennis Ritchie, Unix và ảnh hưởng lịch sử của C](./03-dennis-ritchie-unix-va-anh-huong-lich-su-cua-c.md), là bài trước trong lộ trình.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["Bài toán"] --> B["Thuật toán"]
  B --> C["Mã chương trình"]
  C --> D["Biên dịch hoặc thông dịch"]
  D --> E["Máy tính thực thi"]
  F["C"] --> G["Phần mềm hệ thống"]
  F --> H["Chi tiết cấp thấp"]
  I["Dennis Ritchie và Unix"] --> F
  J["Máy tính mini và chia sẻ thời gian"] --> I
```

Một nhu cầu cụ thể được phân tích thành thuật toán, rồi thuật toán được diễn đạt bằng mã. Mã cần được chuyển đổi hoặc xử lý để máy tính thực thi các bước và dữ liệu tương ứng. C phát triển trong bối cảnh xây dựng hệ thống, nơi việc kiểm soát tài nguyên và hiểu hoạt động của máy tính có ý nghĩa thực tế. Lịch sử của C gắn với Unix và nhu cầu làm hệ thống hiệu quả trên máy tính mini.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **programming** (lập trình) | Quá trình viết và phát triển mã để máy tính thực hiện tác vụ cụ thể. | Viết chương trình tự động tính tổng hai số. |
| **code** (mã chương trình) | Cách biểu diễn chỉ dẫn bằng ngôn ngữ lập trình để máy tính có thể xử lý. | Một biểu thức C++ tính diện tích. |
| **algorithm** (thuật toán) | Cách mô tả chính xác, dễ hiểu và có thể thực thi các bước giải quyết một vấn đề. | Nhận chiều dài, chiều rộng rồi nhân để tính diện tích hình chữ nhật. |
| **compiler** (trình biên dịch) | Công cụ chuyển đổi chương trình để tạo dạng có thể thực thi theo quy trình biên dịch. | Trình biên dịch C++ kiểm tra và tạo tệp thực thi từ mã nguồn. |
| **interpreter** (trình thông dịch) | Công cụ thực hiện chương trình thông qua cách thông dịch, thay vì quy trình biên dịch tạo chương trình thực thi như ví dụ trên. | Một ngôn ngữ có thể được chạy qua trình thông dịch. |
| **system programming** (lập trình hệ thống) | Lập trình cho hệ điều hành hoặc phần mềm nền tảng, thường cần quan tâm đến tài nguyên và hoạt động của máy. | Phát triển thành phần hệ điều hành. |
| **low-level details** (chi tiết cấp thấp) | Các cơ chế gần với cách hệ thống biểu diễn, lưu trữ và xử lý dữ liệu. | Quản lý bộ nhớ, con trỏ và cấu trúc dữ liệu. |
| **memory management** (quản lý bộ nhớ) | Việc kiểm soát cách chương trình sử dụng vùng nhớ trong khi chạy. | Theo dõi nơi dữ liệu được lưu và thời điểm vùng nhớ không còn cần thiết. |
| **pointer** (con trỏ) | Giá trị dùng để biểu diễn địa chỉ của một đối tượng trong bộ nhớ. | Con trỏ có thể cho phép truy cập đối tượng thông qua địa chỉ của nó. |
| **data structure** (cấu trúc dữ liệu) | Cách tổ chức dữ liệu để chương trình lưu trữ và thao tác với dữ liệu đó. | Mảng lưu nhiều phần tử cùng loại theo thứ tự. |
| **hardware** (phần cứng) | Các thành phần vật lý của máy tính thực thi chỉ dẫn và lưu trữ dữ liệu. | Bộ xử lý thực hiện các lệnh của chương trình. |
| **time-sharing system** (hệ thống chia sẻ thời gian) | Hệ thống cho phép nhiều tác vụ hoặc người dùng cùng chia sẻ năng lực xử lý theo thời gian. | Nhu cầu chạy hiệu quả một hệ thống chia sẻ thời gian nhỏ là bối cảnh liên quan đến Unix và C. |
| **Unix** | Hệ điều hành có liên hệ trực tiếp với mục đích ban đầu của C: hỗ trợ viết hệ điều hành. | C được tạo ra trong bối cảnh phát triển Unix. |

C không “tự động” làm mọi chương trình nhanh. Hiệu năng còn tùy thuật toán, cách viết, trình biên dịch, dữ liệu và phần cứng. Điểm cần nhớ là C cung cấp khả năng diễn đạt phù hợp cho phần mềm hệ thống và cho phép người viết tiếp cận những quyết định cấp thấp hơn.

Theo tài liệu khóa học, C ra đời năm 1972, do Dennis Ritchie tạo ra, với mục đích chính là viết hệ điều hành Unix. Nhu cầu về hệ thống chia sẻ thời gian nhỏ hiệu quả và sự phát triển của máy tính mini, thay vì phụ thuộc vào máy tính lớn đắt tiền từ IBM hoặc Burroughs, là một phần bối cảnh. C có ảnh hưởng đến nhiều hệ điều hành; các ví dụ được nêu gồm Linux và hệ điều hành Macintosh.

## 6. Ví dụ minh họa

### Phân biệt thuật toán với chương trình

Xét nhiệm vụ tính diện tích hình chữ nhật. Mô tả “nhận chiều dài và chiều rộng, nhân hai giá trị, đưa kết quả ra” là thuật toán ở mức các bước. Một chương trình C++ cụ thể mới là cách viết những bước ấy bằng cú pháp, kiểu dữ liệu và lệnh của ngôn ngữ. Gọi hai thứ này là một sẽ làm mờ ranh giới giữa cách giải và cách biểu diễn cách giải.

### Chọn lý do phù hợp với C

Giả sử một nhóm cần tìm hiểu cách phần mềm hệ thống quản lý bộ nhớ và tương tác với máy tính. C là lựa chọn có liên hệ lịch sử và kỹ thuật với lập trình hệ thống; nó cho phép học các chi tiết như con trỏ và quản lý bộ nhớ. Không thể kết luận rằng C luôn nhanh hơn mọi lựa chọn khác chỉ từ việc nó gần phần cứng: hiệu năng còn tùy cách triển khai và bối cảnh chạy.

### Đọc câu hỏi lịch sử

Khi câu hỏi nhắc đến tác giả, năm và mục đích, hãy ghép từng dữ kiện độc lập: Dennis Ritchie — năm 1972 — mục đích chính là viết Unix. Phương án nói C được tạo ra để thay thế máy tính mini là không đúng: máy tính mini là một phần bối cảnh công nghệ, không phải mục tiêu của ngôn ngữ. Linux và Macintosh là ví dụ về ảnh hưởng hệ điều hành, không phải tác giả hay năm ra đời.

## 7. Những lỗi thường gặp

- **Thuật toán và mã chương trình:** thuật toán mô tả cách giải; mã là cách diễn đạt cách giải bằng ngôn ngữ lập trình.
- **Biên dịch và thực thi:** biên dịch là một bước chuyển đổi trong một quy trình; thực thi là lúc máy tính chạy chương trình. Không phải cứ có mã nguồn là máy đã chạy nó.
- **C và C++:** C ảnh hưởng đến C++, nhưng hai ngôn ngữ không đồng nhất. Các bài sau sẽ học những đặc trưng hiện đại của C++.
- **Gần phần cứng và luôn nhanh:** khả năng kiểm soát thấp cấp không bảo đảm mọi chương trình đều có hiệu năng tốt.
- **Bối cảnh và mục đích:** máy tính mini và chia sẻ thời gian là bối cảnh; viết Unix là mục đích chính được nêu cho sự ra đời của C.
- **Ảnh hưởng và nguồn gốc:** Linux, Macintosh là ví dụ về ảnh hưởng; chúng không phải người tạo ra C hay mốc ra đời của ngôn ngữ.
- **Phần mềm hệ thống và mọi phần mềm:** C được dùng rộng rãi cho hệ điều hành, phần mềm hệ thống và ứng dụng hiệu năng cao; điều đó không có nghĩa mọi ứng dụng đều cần viết bằng C.

## 8. Câu hỏi ôn tập

### Câu 1

Lập trình được hiểu đúng nhất là gì?

A. Quá trình viết và phát triển mã để máy tính thực hiện tác vụ cụ thể.  
B. Việc lắp ráp các thành phần vật lý của máy tính thành một hệ thống.  
C. Việc chỉ vẽ sơ đồ dữ liệu mà không cần diễn đạt chỉ dẫn.  
D. Hoạt động chỉ dành cho người phát triển hệ điều hành.  

**Đáp án:** A. **Giải thích:** Lập trình là viết và phát triển mã nhằm giao nhiệm vụ cho máy tính. Lắp ráp thuộc phần cứng; sơ đồ đơn lẻ chưa phải chương trình; lập trình không chỉ dành cho hệ điều hành.

### Câu 2

Điểm nào mô tả đúng vai trò của thuật toán?

A. Một tên gọi khác của trình biên dịch.  
B. Mô tả chính xác các bước giải quyết vấn đề để có thể diễn đạt và thực hiện.  
C. Một thành phần vật lý bên trong bộ xử lý.  
D. Tệp thực thi được tạo ra sau khi chương trình chạy xong.  

**Đáp án:** B. **Giải thích:** Thuật toán là cách mô tả các bước giải quyết vấn đề. Compiler là công cụ, bộ xử lý là phần cứng, còn tệp thực thi không phải định nghĩa của thuật toán.

### Câu 3

Điều gì có thể xảy ra với thuật toán được diễn đạt bằng một ngôn ngữ lập trình?

A. Nó luôn được viết trực tiếp thành mạch điện bằng tay.  
B. Nó chỉ có thể được lưu dưới dạng văn bản và không thể chạy.  
C. Mã của nó có thể được biên dịch hoặc thông dịch để máy tính thực hiện.  
D. Nó tự chạy ngay khi người lập trình đặt tên cho thuật toán.  

**Đáp án:** C. **Giải thích:** Chương trình có thể đi qua quy trình biên dịch hoặc thông dịch để máy tính chạy được. Các phương án khác phủ nhận khả năng thực thi hoặc gán việc chạy cho thao tác đặt tên.

### Câu 4

Vì sao C phù hợp để tìm hiểu một số chi tiết cấp thấp của hệ thống?

A. Vì C loại bỏ hoàn toàn nhu cầu quản lý bộ nhớ.  
B. Vì C chỉ dùng cho giao diện người dùng.  
C. Vì mọi câu lệnh C tương ứng trực tiếp với một linh kiện riêng.  
D. Vì việc lập trình bằng C có thể giúp tiếp cận quản lý bộ nhớ, con trỏ và cấu trúc dữ liệu.  

**Đáp án:** D. **Giải thích:** C cho phép người học tiếp cận các chi tiết như bộ nhớ và con trỏ. Nó không xóa bỏ quản lý bộ nhớ, không chỉ dùng cho giao diện, và không có quan hệ một câu lệnh với một linh kiện.

### Câu 5

Đặc điểm nào sau đây hỗ trợ việc dùng C trong hệ điều hành và phần mềm hệ thống? (chọn nhiều)

A. C có thể được dùng để phát triển phần mềm hệ thống.  
B. C luôn bảo đảm chương trình nhanh nhất trên mọi phần cứng.  
C. C giúp lập trình viên tiếp cận các chi tiết cấp thấp.  
D. C loại bỏ nhu cầu thiết kế thuật toán.  

**Đáp án:** A, C. **Giải thích:** C được dùng rộng rãi trong phần mềm hệ thống và giúp tiếp cận chi tiết cấp thấp. Không ngôn ngữ nào bảo đảm nhanh nhất cho mọi trường hợp, và vẫn cần thuật toán.

### Câu 6

Đúng hay sai: Gần với phần cứng có thể giúp lập trình viên hiểu rõ hơn cách máy tính xử lý lệnh và cân nhắc tối ưu mã nguồn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tiếp cận gần hơn với hoạt động hệ thống có thể giúp hiểu việc xử lý lệnh và các cơ hội tối ưu. Điều đó không đồng nghĩa mọi tối ưu đều tự động thành công.

### Câu 7

Ai là tác giả của ngôn ngữ C?

A. Ken Thompson  
B. Dennis Ritchie  
C. Linus Torvalds  
D. Steve Jobs  

**Đáp án:** B. **Giải thích:** Tác giả được nêu cho C là Dennis Ritchie. Các tên còn lại gắn với những bối cảnh khác, không phải tác giả C.

### Câu 8

C ra đời năm nào theo tài liệu khóa học?

A. 1969  
B. 1983  
C. 1972  
D. 1991  

**Đáp án:** C. **Giải thích:** Mốc được nêu là năm 1972. Các năm còn lại không phải mốc ra đời C trong nội dung đang ôn.

### Câu 9

Mục đích chính của việc tạo ra C là gì?

A. Viết một hệ điều hành, cụ thể là Unix.  
B. Tạo ra một ngôn ngữ chỉ dùng để thiết kế trang web.  
C. Thay thế toàn bộ máy tính mini bằng máy tính lớn.  
D. Viết phần mềm bảng tính cho máy tính cá nhân.  

**Đáp án:** A. **Giải thích:** C được tạo ra chủ yếu để viết Unix. Các phương án khác không khớp mục đích lịch sử đã nêu.

### Câu 10

Bối cảnh nào có liên quan đến sự phát triển của C?

A. Sự phổ biến của điện thoại thông minh và ứng dụng di động.  
B. Nhu cầu hệ thống chia sẻ thời gian nhỏ hiệu quả cùng sự phát triển của máy tính mini.  
C. Sự ra đời của mạng xã hội và trình duyệt web hiện đại.  
D. Việc mọi máy tính lớn đã biến mất hoàn toàn.  

**Đáp án:** B. **Giải thích:** Nhu cầu hệ thống chia sẻ thời gian và máy tính mini là bối cảnh liên quan. Các lựa chọn khác thuộc thời kỳ hoặc khẳng định không được nêu.

### Câu 11

Đúng hay sai: Linux và hệ điều hành Macintosh là những ví dụ được nêu về ảnh hưởng của C đối với các hệ điều hành.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả Linux và hệ điều hành Macintosh đều được nêu trong nhóm ví dụ về ảnh hưởng. Đây không phải khẳng định rằng chúng được viết hoàn toàn bằng C.

### Câu 12

Giả sử một nhóm muốn tự động hóa việc xử lý dữ liệu đầu vào theo các bước rõ ràng. Họ nên bắt đầu xác định điều gì trước khi chọn cú pháp ngôn ngữ?

A. Tên của tệp thực thi sẽ tạo ra.  
B. Hãng sản xuất máy tính mà họ muốn dùng.  
C. Số lượng người sẽ đọc mã nguồn.  
D. Thuật toán mô tả đầu vào, các bước xử lý và kết quả mong muốn.  

**Đáp án:** D. **Giải thích:** Xác định thuật toán làm rõ nhiệm vụ trước khi biểu diễn nó bằng mã. Tên tệp, hãng máy và số người đọc mã không thay thế được mô tả cách giải.

### Câu 13

Nêu hai khác biệt giữa thuật toán và mã chương trình bằng một ví dụ ngắn.

**Đáp án:** Thuật toán là mô tả các bước giải, còn mã chương trình là cách viết các bước ấy bằng một ngôn ngữ cụ thể để máy tính xử lý. Ví dụ, “nhân chiều dài với chiều rộng” là bước thuật toán; biểu thức C++ dùng biến cụ thể để tính là mã.

### Câu 14

Vì sao không nên kết luận rằng C luôn tạo ra chương trình nhanh hơn mọi ngôn ngữ khác?

**Đáp án:** C có thể phù hợp với phần mềm hiệu năng cao và cho phép kiểm soát chi tiết thấp cấp, nhưng tốc độ còn phụ thuộc thuật toán, cách triển khai, trình biên dịch, dữ liệu và phần cứng. Bản thân việc chọn C không bảo đảm hiệu năng tối ưu.

## 9. Tóm tắt kiến thức

- Lập trình là quá trình viết và phát triển mã để máy tính thực hiện tác vụ.
- Thuật toán mô tả cách giải; mã chương trình diễn đạt thuật toán bằng ngôn ngữ lập trình.
- Chương trình có thể được biên dịch hoặc thông dịch để máy tính thực thi.
- C được dùng rộng rãi trong hệ điều hành và phần mềm hệ thống, đồng thời hỗ trợ tiếp cận các chi tiết cấp thấp.
- C do Dennis Ritchie tạo ra, ra đời năm 1972; mục đích chính là viết Unix.
- Nhu cầu chia sẻ thời gian hiệu quả và sự phát triển của máy tính mini là bối cảnh liên quan.
- Linux và hệ điều hành Macintosh là ví dụ về ảnh hưởng của C; khả năng gần phần cứng không tự bảo đảm hiệu năng tốt nhất.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ chuẩn bị môi trường làm việc trong [Chuẩn bị editor và trình biên dịch cho dự án C++](../02-cong-cu-va-chuong-trinh-dau-tien/01-chuan-bi-editor-va-trinh-bien-dich-cho-du-an-c.md).
