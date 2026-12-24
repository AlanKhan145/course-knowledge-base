---
id: "webdev--30"
title: "Rust: ownership, xử lý lỗi và ứng dụng backend"
description: "Giải thích ownership, borrowing và cách dùng kiểu kết quả để viết chương trình Rust an toàn cho backend."
order: 8
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "rust", "ownership", "error-handling"]
objectives:
  - "Giải thích ownership, borrowing và quy tắc tham chiếu của Rust."
  - "So sánh String với &str và vận dụng mượn dữ liệu trong hàm."
  - "Phân biệt Option và Result để xử lý tình huống có thể thất bại."
  - "Liên hệ đặc tính an toàn, hiệu năng và concurrency của Rust với backend."
prerequisites:
  - "Rust: cú pháp, kiểu dữ liệu và an toàn bộ nhớ"
assessment: true
---

# Rust: ownership, xử lý lỗi và ứng dụng backend
> [!SUMMARY] Tóm tắt nhanh
> Ownership giúp Rust quản lý vòng đời dữ liệu mà không cần garbage collection; borrowing cho phép dùng dữ liệu tạm thời theo quy tắc rõ ràng. Bài này cũng hướng dẫn biểu diễn giá trị có thể vắng mặt và lỗi, rồi liên hệ chúng với dịch vụ backend.

## 1. Tổng quan
Rust là ngôn ngữ lập trình hệ thống hướng tới an toàn bộ nhớ, hiệu năng và xử lý đồng thời. Bài trước đã giới thiệu cú pháp, kiểu dữ liệu và ý tưởng an toàn bộ nhớ; ở đây ta đi sâu vào cách Rust kiểm soát quyền sở hữu dữ liệu và buộc chương trình xử lý khả năng thất bại. Những quy tắc này đôi khi làm người mới chậm lại lúc đầu, nhưng giúp phát hiện nhiều lỗi trước khi chạy ứng dụng. Chúng hữu ích khi xây máy chủ, dịch vụ cloud, công cụ hạ tầng, phần mềm hệ thống và công cụ cho lập trình viên.

## 2. Mục tiêu học tập
- [ ] Giải thích ownership, borrowing và quy tắc tham chiếu của Rust.
- [ ] So sánh String với &str và vận dụng mượn dữ liệu trong hàm.
- [ ] Phân biệt Option và Result để xử lý tình huống có thể thất bại.
- [ ] Liên hệ đặc tính an toàn, hiệu năng và concurrency của Rust với backend.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Rust: cú pháp, kiểu dữ liệu và an toàn bộ nhớ](./07-rust-cu-phap-kieu-du-lieu-va-an-toan-bo-nho.md). Cần nhớ biến có thể bất biến hoặc mutable, kiểu dữ liệu được kiểm tra chặt và hàm nhận tham số có kiểu xác định. Rust thường suy luận kiểu trong một số biểu thức, nhưng không bỏ qua kiểm tra kiểu.

## 4. Thử đoán trước
1. Nếu chuyển một `String` sang biến khác, biến ban đầu còn dùng được không?
2. Vì sao hàm thường nhận `&str` thay vì nhận quyền sở hữu một chuỗi?
3. Một hàm tìm kiếm có thể không tìm thấy kết quả nên biểu diễn điều đó thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Ownership là quyền sở hữu dữ liệu
**Ownership** (quyền sở hữu) là quy tắc xác định biến nào chịu trách nhiệm với một giá trị. Mỗi giá trị có một chủ sở hữu chính tại một thời điểm. Khi chủ sở hữu rời khỏi phạm vi, Rust giải phóng tài nguyên liên quan. Cơ chế này cho phép an toàn bộ nhớ mà không cần **garbage collection** (bộ thu gom rác chạy lúc chương trình đang hoạt động).

Các kiểu đơn giản như số nguyên thường được sao chép khi gán. Với dữ liệu cấp phát động như `String`, phép gán thường chuyển quyền sở hữu:

```rust
let ten = String::from("Lan");
let ten_moi = ten;
// println!("{ten}"); // lỗi: quyền sở hữu đã chuyển
println!("{ten_moi}");
```

Dòng in `ten` bị chú thích vì nếu bỏ chú thích, trình biên dịch báo lỗi. `ten_moi` đã nhận quyền sở hữu; không có hai biến cùng giải phóng một vùng nhớ. Nếu thực sự cần bản sao độc lập, dùng `clone()`, nhưng thao tác đó có thể tốn chi phí sao chép dữ liệu.

### 5.2. Borrowing dùng tham chiếu tạm thời
**Borrowing** (mượn dữ liệu) cho phép một đoạn mã truy cập dữ liệu mà không nhận quyền sở hữu. Tham chiếu bất biến viết bằng `&`; tham chiếu mutable viết bằng `&mut`.

```rust
fn do_dai(s: &str) -> usize {
    s.len()
}

fn main() {
    let ten = String::from("Lan");
    let so_ky_tu = do_dai(&ten);
    println!("{ten}: {so_ky_tu}");
}
```

Hàm chỉ mượn `ten`, vì vậy sau khi gọi, chủ sở hữu vẫn dùng được. Quy tắc cơ bản: có thể có nhiều tham chiếu bất biến cùng lúc, hoặc một tham chiếu mutable; không đồng thời có tham chiếu mutable và tham chiếu khác đang hoạt động tới cùng dữ liệu. Điều này ngăn những lần ghi/đọc xung đột khó dự đoán.

### 5.3. String và &str phục vụ mục đích khác nhau
`String` sở hữu chuỗi có thể thay đổi độ dài; `&str` là lát cắt chuỗi được mượn. Hàm chỉ đọc thường nhận `&str` để dùng được với cả `String` lẫn lát chuỗi. Cần trả dữ liệu mới, lưu dữ liệu dài hạn hoặc sửa nội dung thì cân nhắc `String`.

| Kiểu | Sở hữu dữ liệu? | Dùng khi | Ví dụ |
|---|---|---|---|
| `String` | Có | Tạo hoặc quản lý chuỗi động | `String::from("xin chao")` |
| `&str` | Không | Đọc chuỗi qua tham chiếu | `fn doc(s: &str)` |

### 5.4. Option và Result làm rõ trường hợp đặc biệt
**Option** (giá trị có thể có hoặc không) có hai dạng `Some(value)` và `None`. Nó phù hợp với việc tìm kiếm không có kết quả, thay vì trả về một giá trị giả như chuỗi rỗng. **Result** (kết quả có thể thành công hoặc lỗi) có `Ok(value)` và `Err(error)`. Đọc tệp, phân tích dữ liệu yêu cầu hoặc thao tác mạng đều có thể thất bại, nên `Result` buộc người gọi phải xét tới khả năng đó.

```rust
fn tim_ma(ma: &str) -> Option<u32> {
    if ma == "A1" { Some(101) } else { None }
}

fn phan_tich_so(s: &str) -> Result<u32, std::num::ParseIntError> {
    s.parse::<u32>()
}
```

Có thể xử lý bằng `match`, hoặc dùng toán tử `?` trong hàm trả về kiểu `Result` để chuyển lỗi lên tầng gọi. `?` không làm lỗi biến mất; nó chuyển trách nhiệm xử lý cho nơi phù hợp hơn.

### 5.5. Rust trong backend và hệ sinh thái
Rust thường được cân nhắc cho web server, backend hiệu năng cao, cloud services, infrastructure, developer tooling và systems software. **Concurrency** (xử lý đồng thời) là việc nhiều tác vụ tiến triển trong cùng khoảng thời gian; quy tắc ownership và kiểu của Rust giúp ngăn một số lỗi chia sẻ dữ liệu như **data race** (tranh chấp dữ liệu không được đồng bộ). Rust cũng hạn chế lỗi null bằng các kiểu như `Option`, nhưng không thể loại bỏ mọi lỗi logic hay lỗi vận hành.

Lộ trình học nền tảng thường đi từ cú pháp, biến và kiểu dữ liệu sang hàm, vòng lặp, cấu trúc dữ liệu và thuật toán. Sau đó, người học tiếp tục ownership/borrowing, structs/enums, pattern matching, modules, xử lý lỗi, async Rust và dự án web backend. Rust có thể khó hơn Python hoặc PHP với người mới vì mô hình ownership mới lạ, quy tắc mượn nghiêm và compiler kiểm tra kỹ. Khi quen, người học rèn được hiểu biết sâu hơn về bộ nhớ, tham chiếu, hệ kiểu, lỗi và concurrency.

## 6. Giải thích chi tiết
Ownership giải quyết câu hỏi ai sẽ dọn dẹp dữ liệu và khi nào. Ở nhiều ngôn ngữ, garbage collector tự tìm dữ liệu không còn dùng, nhưng việc thu gom có thể phát sinh trong lúc chương trình chạy. Rust chuyển phần lớn quyết định vòng đời về lúc biên dịch. Kết quả là chương trình có thể đạt hiệu năng cao mà vẫn kiểm tra an toàn bộ nhớ; hiệu năng thực tế vẫn phụ thuộc thiết kế, dữ liệu, thư viện và phần cứng.

Trong backend, một handler có thể nhận dữ liệu yêu cầu, xác thực rồi chuyển tiếp tới tầng lưu trữ. Nếu hàm chỉ đọc chuỗi đầu vào, mượn `&str` tránh chuyển quyền sở hữu không cần thiết. Nếu tầng sau cần giữ dữ liệu sau khi hàm hiện tại kết thúc, nó cần sở hữu giá trị phù hợp. Trình biên dịch báo lỗi khi một tham chiếu có thể sống lâu hơn dữ liệu mà nó trỏ tới.

> [!TIP] Chọn kiểu rõ ràng
> Hỏi “ai cần giữ dữ liệu sau lời gọi này?” Nếu chỉ cần đọc trong thời gian ngắn, tham chiếu thường hợp lý. Nếu cần lưu hoặc chuyển cho thành phần khác, cân nhắc chuyển ownership.

Xử lý lỗi cũng là một phần thiết kế API. `Option` nói rằng sự vắng mặt là tình huống bình thường cần biểu diễn; `Result` nói rằng thao tác có thể thất bại với nguyên nhân. Lỗi cú pháp đầu vào có thể được đổi thành phản hồi phù hợp ở tầng HTTP, còn lỗi nội bộ có thể được ghi log và chuyển thành phản hồi tổng quát. Không nên tùy tiện trả chi tiết nhạy cảm cho người gọi.

> [!WARNING] Không nuốt lỗi
> Bỏ qua `Err` hoặc thay mọi lỗi bằng dữ liệu mặc định có thể khiến backend báo thành công giả. Hãy quyết định rõ lỗi nào được xử lý tại chỗ, lỗi nào chuyển lên tầng gọi và lỗi nào cần ghi nhận.

Rust có lợi thế về type system mạnh, an toàn bộ nhớ, không cần garbage collection và hỗ trợ concurrency. Tuy nhiên, ngôn ngữ nghiêm không tự động tạo ra sản phẩm tốt: người viết vẫn phải chọn cấu trúc dữ liệu, giới hạn tài nguyên và kiểm thử logic. Compiler báo lỗi chi tiết là trợ giúp, nhưng lúc đầu có thể khiến việc làm quen mất công hơn. Rust phù hợp với người muốn học systems programming, backend hiệu năng cao, code chặt chẽ, hoặc hiểu sâu về bộ nhớ và concurrency.

## 7. Ví dụ minh họa
Giả sử một API nhận mã sản phẩm dưới dạng chuỗi. API cần chuẩn hóa mã để hiển thị và thử đổi một chuỗi khác thành số. Ta muốn hàm chuẩn hóa chỉ mượn chuỗi, còn phép phân tích trả lỗi có kiểu.

```rust
fn chuan_hoa(ma: &str) -> String {
    ma.trim().to_uppercase()
}

fn doc_so(s: &str) -> Result<u32, std::num::ParseIntError> {
    s.parse::<u32>()
}

fn main() {
    let ma_goc = String::from(" sp-7 ");
    let ma_hien_thi = chuan_hoa(&ma_goc);
    println!("{ma_goc} -> {ma_hien_thi}");

    match doc_so("42") {
        Ok(so) => println!("Mã số: {so}"),
        Err(loi) => println!("Đầu vào không phải số: {loi}"),
    }
}
```

Bước đầu, `ma_goc` sở hữu chuỗi. Khi gọi `chuan_hoa(&ma_goc)`, hàm mượn chuỗi, tạo và trả về một `String` mới; vì vậy biến gốc còn dùng được. Tiếp theo, `doc_so` trả `Result`, nên `match` buộc chương trình phân biệt thành công và lỗi. Trong API thật, tầng xử lý yêu cầu thường chuyển kết quả này thành phản hồi HTTP thích hợp thay vì chỉ in ra màn hình.

## 8. Thực hành
Viết hàm Rust `lay_ten` nhận `&str` và trả về `Option<&str>`: nếu chuỗi sau khi trim không rỗng, trả về lát cắt đã trim; nếu rỗng, trả `None`. Viết đoạn gọi hàm với một chuỗi có khoảng trắng hai đầu và một chuỗi chỉ có khoảng trắng, rồi xử lý cả hai nhánh bằng `match`.

- [ ] Hàm không nhận ownership của chuỗi đầu vào.
- [ ] Hàm trả `Some(...)` khi còn nội dung sau trim.
- [ ] Hàm trả `None` khi đầu vào rỗng sau trim.
- [ ] Đoạn gọi xử lý cả hai nhánh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```rust
fn lay_ten(s: &str) -> Option<&str> {
    let da_trim = s.trim();
    if da_trim.is_empty() {
        None
    } else {
        Some(da_trim)
    }
}

fn main() {
    for dau_vao in ["  An  ", "   "] {
        match lay_ten(dau_vao) {
            Some(ten) => println!("Tên: {ten}"),
            None => println!("Không có tên"),
        }
    }
}
```

</details>

## 9. Những lỗi thường gặp
- **Nhầm chuyển ownership với mượn dữ liệu** — gán một `String` sang biến mới thường chuyển quyền sở hữu; truyền `&chuoi` chỉ tạo tham chiếu mượn.
- **Nhầm `String` với `&str`** — `String` sở hữu chuỗi động; `&str` là cách đọc qua lát cắt, không sở hữu nội dung.
- **Nhầm `Option` với `Result`** — `None` diễn tả không có giá trị; `Err` mang thông tin một thao tác thất bại.
- **Nhầm Rust bảo đảm ứng dụng không có lỗi** — compiler chặn nhiều lỗi bộ nhớ và kiểu, nhưng logic nghiệp vụ hoặc cấu hình backend vẫn có thể sai.

## 10. Giải thích bằng lời của bạn
1. Ownership giúp Rust quyết định điều gì khi dữ liệu không còn được dùng?
2. Khi nào bạn sẽ chọn `&str` thay vì `String` cho tham số hàm?
3. Vì sao thao tác phân tích đầu vào thường trả `Result`?
4. Rust hỗ trợ concurrency an toàn ra sao, và điều gì vẫn cần người phát triển chịu trách nhiệm?

## 11. Câu hỏi ôn tập

### Câu 1
Trong Rust, điều gì thường xảy ra khi gán một `String` sang biến mới?

A. Ownership chuyển sang biến mới và biến cũ không còn dùng giá trị đó được  
B. Hai biến cùng sở hữu vùng nhớ và cùng tự giải phóng  
C. Chuỗi luôn được chuyển thành một tham chiếu bất biến  
D. Compiler tự tạo bản sao sâu trong mọi trường hợp  

**Đáp án:** A. **Giải thích:** phép gán thường chuyển ownership của `String`; cần `clone()` nếu muốn bản sao độc lập.

### Câu 2
Quy tắc tham chiếu nào phù hợp với borrowing của Rust?

A. Có thể ghi qua mọi tham chiếu bất biến nếu dữ liệu còn trong phạm vi  
B. Có nhiều tham chiếu bất biến hoặc một tham chiếu mutable đang hoạt động  
C. Mọi hàm bắt buộc nhận ownership để tránh tham chiếu treo  
D. Một dữ liệu chỉ được đọc đúng một lần trong toàn chương trình  

**Đáp án:** B. **Giải thích:** Rust cho phép nhiều tham chiếu chỉ đọc hoặc một tham chiếu mutable, tránh xung đột đọc ghi.

### Câu 3
Giả sử một hàm chỉ đọc chuỗi tên người dùng trong lúc kiểm tra yêu cầu. Kiểu tham số nào thường hợp lý?

A. `Option<String>` để mọi tham số luôn có thể thiếu  
B. `&mut String` để hàm có quyền sửa chuỗi  
C. `&str` để mượn chuỗi mà không nhận ownership  
D. `Result<String, String>` vì mọi chuỗi đều có thể lỗi  

**Đáp án:** C. **Giải thích:** `&str` phù hợp với thao tác chỉ đọc và không cần giữ quyền sở hữu chuỗi.

### Câu 4
Điểm khác nhau chính giữa `Option<T>` và `Result<T, E>` là gì?

A. `Option` luôn chứa lỗi còn `Result` luôn chứa giá trị  
B. `Option` chỉ dùng cho chuỗi, `Result` chỉ dùng cho số  
C. `Result` làm lỗi biến mất còn `Option` chuyển lỗi lên caller  
D. `Option` biểu diễn có hoặc không có giá trị; `Result` biểu diễn thành công hoặc lỗi  

**Đáp án:** D. **Giải thích:** `Option` có `Some`/`None`, còn `Result` có `Ok`/`Err` kèm giá trị hoặc lỗi.

### Câu 5
(chọn nhiều) Những đặc điểm nào được xem là lợi thế của Rust?

A. Không cần garbage collection và có thể giữ hiệu năng tốt  
B. Compiler bảo đảm mọi logic nghiệp vụ đều đúng  
C. Type system mạnh và hỗ trợ hạn chế lỗi đồng thời  
D. Luôn dễ học hơn Python hoặc PHP với người mới  

**Đáp án:** A, C. **Giải thích:** Rust kết hợp quản lý bộ nhớ không cần garbage collection với hệ kiểu và quy tắc giúp hạn chế data race; nó không đảm bảo logic luôn đúng và thường khó tiếp cận ban đầu.

### Câu 6
Đúng hay sai: `?` trong một hàm trả `Result` xử lý lỗi bằng cách xóa lỗi khỏi chương trình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `?` chuyển lỗi lên tầng gọi theo kiểu trả về phù hợp, không làm lỗi biến mất.

### Câu 7
Rust có thể giúp giảm lỗi bộ nhớ và data race, nhưng vì sao backend Rust vẫn cần thiết kế và xử lý lỗi cẩn thận?

**Đáp án:** Compiler không thể xác nhận mọi quy tắc nghiệp vụ, cấu hình hoặc tình huống vận hành. Người phát triển vẫn phải xử lý lỗi đầu vào, quyết định cách phản hồi và kiểm soát tài nguyên.

## 12. Tóm tắt kiến thức
- Ownership xác định chủ sở hữu dữ liệu và thời điểm giải phóng tài nguyên; gán `String` thường chuyển quyền sở hữu.
- Borrowing cho phép truy cập tạm thời; nhiều tham chiếu bất biến hoặc một tham chiếu mutable được phép theo quy tắc.
- `String` sở hữu chuỗi; `&str` mượn lát cắt, phù hợp với hàm chỉ đọc.
- `Option` biểu diễn có/không có giá trị; `Result` biểu diễn thành công/lỗi và buộc nơi gọi cân nhắc lỗi.
- Rust kết hợp an toàn bộ nhớ, hiệu năng, concurrency và type system mạnh; đổi lại, ownership và quy tắc nghiêm cần thời gian làm quen.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên khái niệm nên đọc thêm: Rust Ownership, Borrowing and References, Option and Result, Error Handling, Concurrency.

## 14. Bài học tiếp theo
Tiếp tục với [Cài đặt môi trường và công cụ phát triển](./09-cai-dat-moi-truong-va-cong-cu-phat-trien.md) để chuẩn bị công cụ cần thiết cho việc thực hành các ngôn ngữ và dự án backend.
