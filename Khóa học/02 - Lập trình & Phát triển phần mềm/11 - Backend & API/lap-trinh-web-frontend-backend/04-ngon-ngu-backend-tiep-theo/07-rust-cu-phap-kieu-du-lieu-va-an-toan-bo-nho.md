---
id: "webdev--29"
title: "Rust: cú pháp, kiểu dữ liệu và an toàn bộ nhớ"
description: "Giải thích cú pháp Rust cơ bản, kiểu dữ liệu và cách trình biên dịch hỗ trợ an toàn bộ nhớ để vận dụng trong chương trình backend nhỏ."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "rust", "data-types", "memory-safety"]
objectives:
  - "Giải thích Rust là ngôn ngữ hệ thống đã biên dịch, có hiệu năng cao và hỗ trợ đồng thời an toàn."
  - "Phân biệt các kiểu dữ liệu cơ bản và vận dụng biến, hàm, điều kiện, vòng lặp trong Rust."
  - "Mô tả cách hệ kiểu và ownership góp phần giảm lỗi bộ nhớ mà không cần garbage collection."
  - "Liệt kê một số lĩnh vực phù hợp với Rust và định hướng các chủ đề nền tảng cần học tiếp."
prerequisites:
  - "PHP: biểu mẫu, cơ sở dữ liệu và phiên người dùng"
assessment: true
---

# Rust: cú pháp, kiểu dữ liệu và an toàn bộ nhớ

> [!SUMMARY] Tóm tắt nhanh
> Rust kết hợp hiệu năng của ngôn ngữ hệ thống với cơ chế kiểm tra giúp tránh nhiều lỗi bộ nhớ và đồng thời. Bài này giới thiệu cú pháp, kiểu dữ liệu và lý do Rust phù hợp cho một số backend cần tốc độ, độ ổn định và kiểm soát tài nguyên.

## 1. Tổng quan

Backend nhận yêu cầu, xử lý dữ liệu và trả phản hồi; khi tải tăng hoặc tài nguyên hạn chế, hiệu năng và độ ổn định trở nên đáng quan tâm. Rust là ngôn ngữ lập trình hệ thống được biên dịch, hướng đến an toàn, hiệu năng cao và xử lý đồng thời tốt. Điểm khác biệt đáng chú ý là Rust đạt an toàn bộ nhớ mà không cần bộ thu gom rác chạy tự động. Bài này là phần mở đầu Rust trong module backend; bài tiếp theo sẽ đi sâu vào ownership, xử lý lỗi và ứng dụng backend.

## 2. Mục tiêu học tập

- [ ] Giải thích Rust là ngôn ngữ hệ thống đã biên dịch, có hiệu năng cao và hỗ trợ đồng thời an toàn.
- [ ] Phân biệt các kiểu dữ liệu cơ bản và vận dụng biến, hàm, điều kiện, vòng lặp trong Rust.
- [ ] Mô tả cách hệ kiểu và ownership góp phần giảm lỗi bộ nhớ mà không cần garbage collection.
- [ ] Liệt kê một số lĩnh vực phù hợp với Rust và định hướng các chủ đề nền tảng cần học tiếp.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc lại [PHP: biểu mẫu, cơ sở dữ liệu và phiên người dùng](./06-php-bieu-mau-co-so-du-lieu-va-phien-nguoi-dung.md). Hãy nhớ rằng backend xử lý yêu cầu ở máy chủ, còn hệ kiểu giúp giới hạn những giá trị có thể được dùng trong một phép toán.

Không cần biết Rust trước. Nếu từng viết biến, điều kiện hoặc hàm bằng ngôn ngữ khác, bạn có thể dùng kinh nghiệm đó để nhận ra ý tưởng chung, dù cú pháp Rust có quy tắc riêng.

## 4. Thử đoán trước

1. Nếu không có garbage collection, điều gì có thể giúp chương trình biết khi nào giải phóng dữ liệu?
2. Vì sao kiểm tra kiểu trước khi chạy có thể hữu ích cho backend?
3. Chương trình có nhiều luồng cùng sửa một dữ liệu cần đề phòng lỗi gì?

## 5. Kiến thức cốt lõi

### 5.1. Rust thuộc nhóm ngôn ngữ nào?

**Rust** là **systems programming language** (ngôn ngữ lập trình hệ thống), **compiled language** (ngôn ngữ được biên dịch) và **strongly typed language** (ngôn ngữ có hệ kiểu mạnh). Điều đó có nghĩa mã thường được dịch thành chương trình thực thi trước khi chạy, và kiểu giá trị được kiểm tra nghiêm ngặt. Rust hướng tới ba mục tiêu: **safety** (an toàn), **performance** (hiệu năng) và **concurrency** (xử lý đồng thời).

Ngôn ngữ hệ thống thường cho phép kiểm soát tài nguyên và tương tác gần phần cứng. Rust giữ khả năng đó nhưng thiết kế nhiều quy tắc để trình biên dịch phát hiện sớm cách dùng bộ nhớ không an toàn. Vì vậy, Rust phù hợp với chương trình cần chạy nhanh, ổn định và kiểm soát tài nguyên.

### 5.2. Cú pháp đầu tiên

Biến khai báo bằng `let`. Theo mặc định, biến không thể gán lại; dùng `mut` nếu cần thay đổi. Dấu `;` kết thúc phần lớn câu lệnh. Hàm khai báo bằng `fn`, kiểu tham số đặt sau dấu hai chấm, và kiểu trả về đặt sau `->`.

```rust
fn main() {
    let mut count: u32 = 2;
    count = count + 1;
    println!("Số yêu cầu: {}", count);
}
```

`u32` là số nguyên không âm có độ rộng 32 bit. `println!` là macro in nội dung; dấu `!` cho biết đây là macro, không phải lời gọi hàm thông thường. Trình biên dịch kiểm tra kiểu của `count` và các phép toán liên quan.

### 5.3. Kiểu dữ liệu cơ bản

Rust có kiểu số nguyên như `i32` và `u32`, số thực như `f64`, kiểu đúng sai `bool`, và ký tự Unicode `char`. Chuỗi ký tự ngắn đặt trong dấu nháy kép thường có kiểu `&str`; chuỗi có thể sở hữu dữ liệu như `String` sẽ được học kỹ hơn khi tìm hiểu ownership.

Tuple gom một số giá trị có thể khác kiểu; array chứa số lượng phần tử cố định cùng kiểu. Ví dụ `let pair: (i32, bool) = (4, true);` và `let scores: [u8; 3] = [8, 9, 10];`. Chỉ số array bắt đầu từ 0, nên phần tử đầu là `scores[0]`.

### 5.4. Hàm và luồng điều khiển

Hàm giúp đặt tên cho công việc có thể tái sử dụng. Rust phân biệt câu lệnh với biểu thức: một biểu thức có thể tạo ra giá trị. Trong hàm, biểu thức cuối không có dấu `;` có thể là giá trị trả về.

```rust
fn is_accepted(score: u8) -> bool {
    score >= 50
}

fn main() {
    let score = 72;
    if is_accepted(score) {
        println!("Đạt điều kiện");
    } else {
        println!("Cần kiểm tra thêm");
    }
}
```

`if` là biểu thức điều kiện. Rust cũng có `loop`, `while` và `for` để lặp. `for` thường duyệt qua một dãy hoặc tập phần tử, giúp giới hạn vòng lặp rõ ràng hơn.

### 5.5. An toàn bộ nhớ và ownership

**Memory safety** (an toàn bộ nhớ) là tránh nhiều lỗi như truy cập vùng nhớ không hợp lệ, dùng dữ liệu sau khi đã giải phóng, con trỏ rỗng và ghi đè bộ nhớ. Rust dùng **ownership model** (mô hình quyền sở hữu) để xác định ai quản lý một giá trị, khi nào giá trị còn hợp lệ, khi nào tài nguyên được giải phóng và ai được phép truy cập.

Rust không cần **garbage collection** (bộ thu gom rác) để đạt mục tiêu này. Quy tắc ownership được kiểm tra khi biên dịch, nhờ đó nhiều tình huống sai bị từ chối trước khi chạy. Ownership là chủ đề trọng tâm của bài sau; ở đây chỉ cần nhớ nó là cơ chế quản lý vòng đời dữ liệu, không phải một kiểu dữ liệu đơn lẻ.

```mermaid
flowchart LR
A["Mã Rust"] --> B["Trình biên dịch kiểm tra kiểu và quyền truy cập"]
B --> C["Chương trình thực thi"]
B --> D["Báo lỗi trước khi chạy"]
C --> E["Tài nguyên được quản lý theo quy tắc"]
```

### 5.6. Kiểu mạnh, đồng thời và ứng dụng

**Type system** (hệ kiểu) mạnh giúp phát hiện lỗi sớm, làm ý định của mã rõ hơn, giảm một số lỗi logic và tăng độ tin cậy khi dự án lớn. Hệ kiểu không thể chứng minh mọi quy tắc nghiệp vụ đúng, nhưng có thể loại bỏ nhiều cách dùng sai giá trị.

Rust cũng hỗ trợ **concurrency** (đồng thời), tức nhiều công việc tiến triển cùng lúc. Nhiều luồng cùng truy cập và sửa dữ liệu có thể gây tranh chấp, lỗi đồng bộ hoặc **data race** (tranh chấp dữ liệu không an toàn). Quy tắc kiểu và quyền truy cập của Rust giúp hạn chế mạnh data race trong mã an toàn.

Rust được dùng trong **systems programming** như công cụ dòng lệnh, runtime, engine, phần mềm hiệu năng cao và thành phần gần hệ điều hành. Rust cũng phù hợp để xây web server, backend service, network service, trình xử lý dữ liệu và developer tool khi yêu cầu tốc độ, độ an toàn hoặc tiết kiệm tài nguyên.

| Khía cạnh | Rust | Ngôn ngữ có garbage collection |
|---|---|---|
| Quản lý vòng đời | Quy tắc ownership được kiểm tra khi biên dịch | Runtime thường tự thu gom đối tượng không còn dùng |
| Chi phí lúc chạy | Không có chu kỳ thu gom rác của GC | Có thể phát sinh công việc thu gom khi chạy |
| Trách nhiệm người viết | Cần hiểu quyền sở hữu và mượn dữ liệu | Thường ít quản lý vòng đời trực tiếp hơn |
| Điểm cần nhớ | Trình biên dịch có thể từ chối mã chưa thỏa quy tắc | GC không tự bảo đảm mọi logic ứng dụng đúng |

## 6. Giải thích chi tiết

Trong ngôn ngữ có garbage collection, runtime theo dõi đối tượng và thu hồi phần không còn được dùng. Cách đó thuận tiện, nhưng có thể cần thêm bộ nhớ và công việc khi chương trình chạy. Rust chọn cách kiểm tra quy tắc sở hữu trong quá trình biên dịch; khi một giá trị không còn chủ sở hữu hợp lệ, tài nguyên được giải phóng theo quy tắc của ngôn ngữ. Nhờ vậy, Rust không phải dựa vào một bộ thu gom rác chạy định kỳ, trong khi vẫn giảm nhiều lỗi truy cập bộ nhớ.

An toàn không đồng nghĩa chương trình không thể có lỗi. Rust giúp ngăn nhiều lỗi bộ nhớ trong mã an toàn, nhưng vẫn có thể có lỗi nghiệp vụ, xử lý sai đầu vào hoặc lỗi logic. Một chương trình backend vẫn cần kiểm tra dữ liệu, xử lý lỗi, thiết kế xác thực và kiểm thử đúng mục tiêu.

> [!TIP] Đọc lỗi biên dịch
> Khi Rust từ chối mã, hãy xem kiểu dữ liệu và thời điểm giá trị được dùng. Thông báo lỗi thường chỉ ra chỗ cần xem lại trước khi chương trình chạy.

> [!WARNING] Hiểu đúng an toàn
> Hệ kiểu mạnh và ownership giảm nhiều lỗi, nhưng không tự bảo đảm ứng dụng web an toàn trước mọi vấn đề. Vẫn cần kiểm tra đầu vào, phân quyền và xử lý lỗi ở backend.

Cú pháp Rust có thể nghiêm hơn ngôn ngữ kịch bản quen thuộc: kiểu có thể cần được suy luận hoặc ghi rõ, biến mặc định không thay đổi, và một số cách dùng dữ liệu bị từ chối nếu vòng đời không rõ. Điều này có thể khiến bước đầu chậm hơn, nhưng giúp làm rõ trách nhiệm với dữ liệu. Cần học lần lượt kiểu dữ liệu, hàm, vòng lặp, cấu trúc dữ liệu rồi mới đi sâu ownership.

Rust có cú pháp rõ ràng, hệ kiểu mạnh, hỗ trợ xử lý lỗi tốt và xử lý đồng thời an toàn hơn trong phạm vi mã an toàn. Hệ sinh thái của ngôn ngữ đang phát triển; thư viện và công cụ cụ thể có thể khác nhau theo phiên bản. Với người học backend, Rust là một lựa chọn đáng cân nhắc cho server hiệu năng cao, công cụ hạ tầng và dịch vụ cần kiểm soát tài nguyên; không phải mọi website đều cần dùng Rust.

> [!NOTE] Lộ trình nền tảng
> Hãy học Rust Basics, Rust Variables & Data Types, Rust Functions, Rust Loops, rồi Rust Data Structures & Algorithms. Sau đó, ownership và xử lý lỗi sẽ dễ gắn với ví dụ thực tế hơn.

## 7. Ví dụ minh họa

Giả sử một dịch vụ nhận điểm đánh giá trong khoảng 0 đến 100 và cần quyết định điểm có đạt ngưỡng 50 hay không.

1. Chọn `u8` cho điểm vì kiểu này biểu diễn số nguyên không âm; ta vẫn cần kiểm tra quy tắc nghiệp vụ để từ chối giá trị lớn hơn 100.
2. Viết hàm nhận điểm và trả `bool`. Khai báo `-> bool` cho trình biên dịch biết kết quả là đúng hoặc sai.
3. Đặt biểu thức `score >= 50` làm giá trị cuối của hàm, không có dấu chấm phẩy. Đây là kết quả mà hàm trả về.
4. Dùng `if` để chọn phản hồi. Kiểu dữ liệu khiến phép so sánh rõ ràng, nhưng không thay thế bước kiểm tra đầu vào từ yêu cầu web.
5. Khi dịch vụ phát triển, có thể mở rộng hàm để trả một kết quả giàu thông tin hơn và xử lý lỗi rõ ràng; phần sau sẽ học cách tổ chức điều đó cùng ownership.

## 8. Thực hành

Viết chương trình Rust ngắn nhận một số nguyên `u8`, kiểm tra điều kiện từ 50 trở lên và in một trong hai thông báo. Tự làm trước khi mở lời giải.

- [ ] Khai báo hàm `is_accepted` nhận `u8` và trả `bool`.
- [ ] Dùng biểu thức so sánh làm giá trị trả về của hàm.
- [ ] Trong `main`, khai báo một điểm và gọi hàm trong `if`.
- [ ] Giải thích vì sao khai báo kiểu giúp trình biên dịch phát hiện một số cách dùng sai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```rust
fn is_accepted(score: u8) -> bool {
    score >= 50
}

fn main() {
    let score: u8 = 72;
    if is_accepted(score) {
        println!("Đạt điều kiện");
    } else {
        println!("Cần kiểm tra thêm");
    }
}
```

Hàm nhận đúng kiểu `u8`, trả về kết quả đúng sai và được dùng trong điều kiện. Trình biên dịch có thể bắt các kiểu không tương thích, nhưng quy tắc nghiệp vụ về giới hạn 100 vẫn cần được chương trình xác minh riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Rust đã biên dịch với ngôn ngữ không có runtime nào** — Rust cần công cụ biên dịch; điều đó không có nghĩa mọi thành phần runtime đều biến mất.
- **Nhầm memory safety với không thể có lỗi** — Rust ngăn nhiều lỗi bộ nhớ trong mã an toàn, nhưng logic và nghiệp vụ vẫn có thể sai.
- **Nhầm ownership với garbage collection** — ownership quy định quyền truy cập và vòng đời được kiểm tra khi biên dịch; GC thu hồi đối tượng lúc chạy.
- **Nhầm kiểu mạnh với tự kiểm tra quy tắc nghiệp vụ** — kiểu giúp giới hạn dạng giá trị và phép toán, còn ứng dụng phải kiểm tra các điều kiện như điểm không vượt 100.

## 10. Giải thích bằng lời của bạn

1. Giải thích Rust là ngôn ngữ hệ thống đã biên dịch và nêu ba mục tiêu cốt lõi.
2. Mô tả cách ownership giúp quản lý vòng đời dữ liệu mà không cần garbage collection.
3. So sánh một lợi ích và một giới hạn của hệ kiểu mạnh trong Rust.
4. Nêu hai loại ứng dụng phù hợp với Rust và các chủ đề nền tảng bạn sẽ học trước ownership.

## 11. Câu hỏi ôn tập

### Câu 1

Rust được mô tả chính xác nhất như thế nào?

A. Ngôn ngữ tạo kiểu giao diện, chủ yếu chạy trong trình duyệt  
B. Ngôn ngữ hệ thống đã biên dịch, hướng tới an toàn và hiệu năng  
C. Ngôn ngữ truy vấn dữ liệu chỉ chạy trong cơ sở dữ liệu  
D. Ngôn ngữ kịch bản không có hệ thống kiểu tĩnh  

**Đáp án:** B. **Giải thích:** Rust là ngôn ngữ hệ thống, đã biên dịch và có hệ kiểu mạnh; các lựa chọn khác mô tả vai trò hoặc đặc điểm không đúng.

### Câu 2

Điều gì giúp Rust đạt an toàn bộ nhớ mà không cần garbage collection?

A. Trình duyệt tự xóa mọi vùng nhớ sau mỗi yêu cầu  
B. Máy chủ chỉ cho phép chương trình dùng một biến  
C. Ownership và các quy tắc được kiểm tra khi biên dịch  
D. Cơ sở dữ liệu tự động sửa lỗi con trỏ của chương trình  

**Đáp án:** C. **Giải thích:** Quy tắc ownership xác định quyền truy cập và vòng đời dữ liệu; trình biên dịch kiểm tra nhiều vi phạm trước khi chạy.

### Câu 3

Trong Rust, khai báo nào biểu thị hàm `check` nhận số nguyên không dấu 32 bit và trả về giá trị đúng sai?

A. `fn check(value: u32) -> bool`  
B. `function check(bool) returns u32`  
C. `fn check(value bool): u32`  
D. `let check = fn(u32) -> String`  

**Đáp án:** A. **Giải thích:** Rust đặt kiểu tham số sau dấu hai chấm và kiểu trả về sau `->`; các phương án còn lại không khớp cú pháp hoặc kiểu yêu cầu.

### Câu 4

Giả sử một dịch vụ Rust xử lý nhiều yêu cầu đồng thời. Chọn những nhận định đúng (chọn nhiều).

A. Data race là một dạng lỗi có thể xuất hiện khi nhiều luồng truy cập dữ liệu không an toàn  
B. Dùng Rust khiến mọi lỗi nghiệp vụ tự biến mất  
C. Quy tắc kiểu và quyền truy cập có thể hạn chế data race trong mã an toàn  
D. Garbage collection là yêu cầu bắt buộc để Rust chạy nhiều luồng  

**Đáp án:** A, C. **Giải thích:** Tranh chấp dữ liệu có thể phát sinh khi truy cập đồng thời không an toàn, và Rust giúp hạn chế dạng lỗi này. Rust không tự sửa lỗi nghiệp vụ và không yêu cầu GC.

### Câu 5

Đúng hay sai: Rust cần garbage collection để giải phóng mọi giá trị sau khi chương trình hoàn tất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Rust dùng quy tắc ownership để quản lý vòng đời và giải phóng tài nguyên, không cần garbage collection.

### Câu 6

Lĩnh vực nào là ví dụ phù hợp với Rust?

A. Chỉ tạo hiệu ứng chuyển động CSS cho nút bấm  
B. Chỉ lưu bảng tính cá nhân trong trình duyệt  
C. Chỉ viết nội dung HTML tĩnh không xử lý  
D. Web server, công cụ dòng lệnh và thành phần hệ thống  

**Đáp án:** D. **Giải thích:** Rust được dùng cho hệ thống, công cụ, network service, backend và phần mềm hiệu năng cao; các lựa chọn khác không phản ánh phạm vi chính.

### Câu 7

Vì sao hệ kiểu mạnh có thể tăng độ tin cậy nhưng không bảo đảm mọi quy tắc ứng dụng đều đúng?

**Đáp án:** Hệ kiểu giúp phát hiện sớm nhiều cách dùng giá trị không phù hợp và làm ý định mã rõ hơn. Tuy vậy, ứng dụng vẫn phải kiểm tra quy tắc nghiệp vụ và xử lý các lỗi logic hoặc đầu vào sai.

## 12. Tóm tắt kiến thức

- Rust là ngôn ngữ hệ thống đã biên dịch, có hệ kiểu mạnh và hướng tới an toàn, hiệu năng, xử lý đồng thời.
- Cú pháp cơ bản gồm `let`, `mut`, hàm `fn`, kiểu dữ liệu, điều kiện `if` và các vòng lặp.
- Ownership quản lý quyền truy cập và vòng đời dữ liệu, giúp Rust đạt an toàn bộ nhớ mà không cần garbage collection.
- Rust hạn chế nhiều lỗi bộ nhớ, null pointer và data race trong mã an toàn; điều đó không loại bỏ lỗi nghiệp vụ.
- Rust phù hợp với công cụ hệ thống, web server, backend service, network service và xử lý dữ liệu cần hiệu năng hoặc kiểm soát tài nguyên.
- Lộ trình nền tảng gồm Rust Basics, biến và kiểu dữ liệu, hàm, vòng lặp, cấu trúc dữ liệu và thuật toán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: The Rust Programming Language, Rust Basics, Rust Variables & Data Types, Rust Functions, Rust Loops, Rust Data Structures & Algorithms.

## 14. Bài học tiếp theo

Tiếp tục với [Rust: ownership, xử lý lỗi và ứng dụng backend](./08-rust-ownership-xu-ly-loi-va-ung-dung-backend.md) để hiểu cách quản lý dữ liệu và xây dựng logic backend bằng Rust.
