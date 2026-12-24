---
id: "webdev--33"
title: "Ôn tập: Ngôn ngữ backend tiếp theo"
description: "Hệ thống hóa điểm mạnh, giới hạn và hướng ứng dụng của Java, C#, PHP, Rust cùng công cụ phát triển để chọn lộ trình backend phù hợp."
order: 11
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "ngon-ngu-lap-trinh", "cong-cu-phat-trien"]
objectives:
  - "Giải thích được đặc điểm chính và lĩnh vực ứng dụng của Java, C#, PHP và Rust."
  - "So sánh được JVM, .NET, xử lý phía máy chủ PHP và ownership của Rust ở mức nhập môn."
  - "Liệt kê được các bước nền tảng cần học tiếp cho từng ngôn ngữ."
  - "Vận dụng tiêu chí dự án để chọn hướng học backend và cộng tác mã nguồn."
prerequisites:
  - "Git và cộng tác mã nguồn"
assessment: true
---

# Ôn tập: Ngôn ngữ backend tiếp theo
> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập này giúp bạn kết nối kiến thức về Java, C#, PHP, Rust với lựa chọn công cụ và cách làm việc có tổ chức. Nắm được điểm mạnh, giới hạn và hướng ứng dụng sẽ giúp bạn chọn một lộ trình học phù hợp thay vì học dàn trải.

## 1. Tổng quan

Module này giới thiệu bốn ngôn ngữ backend tiếp theo: Java, C#, PHP và Rust; đồng thời đề cập cách cài đặt môi trường phát triển và cộng tác mã nguồn bằng Git. Mỗi ngôn ngữ có cách tổ chức và thế mạnh khác nhau. Java nổi bật với JVM và ứng dụng doanh nghiệp; C# gắn với hệ sinh thái .NET; PHP tập trung vào web phía máy chủ; Rust ưu tiên an toàn bộ nhớ, hiệu năng và xử lý đồng thời.

Mục tiêu của bài ôn là giúp bạn nhớ những khái niệm nền tảng, phân biệt các hướng ứng dụng và lập thứ tự học tiếp. Đây không phải cuộc thi xem ngôn ngữ nào “tốt nhất”: lựa chọn hợp lý phụ thuộc vào loại sản phẩm, môi trường làm việc và điều bạn muốn học sâu.

## 2. Mục tiêu học tập

- [ ] Giải thích các đặc điểm cốt lõi của Java, C#, PHP và Rust.
- [ ] So sánh được ngôn ngữ, runtime hoặc hệ sinh thái với vai trò của chúng.
- [ ] Chọn được lộ trình nền tảng phù hợp với một mục tiêu backend cụ thể.
- [ ] Nhận diện được lợi ích của công cụ phát triển và cộng tác bằng Git.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Java: cú pháp, kiểu dữ liệu và lớp đối tượng](./01-java-cu-phap-kieu-du-lieu-va-lop-doi-tuong.md), [C#: cú pháp, kiểu dữ liệu và nền tảng .NET](./03-c-cu-phap-kieu-du-lieu-va-nen-tang-net.md), [PHP: cú pháp, biến và xử lý phía máy chủ](./05-php-cu-phap-bien-va-xu-ly-phia-may-chu.md) và [Rust: cú pháp, kiểu dữ liệu và an toàn bộ nhớ](./07-rust-cu-phap-kieu-du-lieu-va-an-toan-bo-nho.md). Các bài tiếp theo về từng ngôn ngữ mở rộng cách tổ chức chương trình, ứng dụng web, dữ liệu và xử lý lỗi.

Bài trước là [Git và cộng tác mã nguồn](./10-git-va-cong-tac-ma-nguon.md). Git giúp theo dõi thay đổi, lưu các mốc công việc và phối hợp trên mã nguồn; đây là kỹ năng dùng cùng bất kỳ ngôn ngữ nào.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["Java"] --> E["Backend và ứng dụng"]
  B["C# và .NET"] --> E
  C["PHP phía máy chủ"] --> E
  D["Rust và ownership"] --> E
  F["Môi trường phát triển"] --> G["Git và cộng tác"]
  G --> E
```

Java đi qua JVM để thực thi bytecode và hỗ trợ tính đa nền tảng khi môi trường có JVM phù hợp. C# dựa vào .NET để tiếp cận công cụ và thư viện cho web, desktop, game cùng các loại ứng dụng khác. PHP chạy ở phía máy chủ, xử lý yêu cầu rồi tạo nội dung trả về trình duyệt. Rust dùng ownership và hệ kiểu chặt để ngăn nhiều lỗi bộ nhớ và đồng thời trước khi chạy. Môi trường phát triển và Git hỗ trợ viết, chạy, sửa và phối hợp với cả bốn hướng này.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **high-level language** (ngôn ngữ bậc cao) | Ngôn ngữ cho phép diễn đạt logic mà không phải thao tác sát với phần cứng ở mọi bước. | Java giúp tổ chức logic ứng dụng thay vì tự quản từng ô nhớ. |
| **object-oriented programming, OOP** (lập trình hướng đối tượng) | Cách tổ chức chương trình quanh lớp, đối tượng, thuộc tính và phương thức để chia trách nhiệm và tái sử dụng. | Lớp `Product` mô tả dữ liệu và hành vi của sản phẩm. |
| **Java Virtual Machine, JVM** (máy ảo Java) | Môi trường chạy bytecode Java; JVM giúp chương trình có thể chạy trên các hệ điều hành có môi trường tương ứng. | Cùng bytecode có thể chạy trên Windows hoặc Linux nếu có JVM phù hợp. |
| **write once, run anywhere** (viết một lần, chạy ở nhiều nơi) | Mục tiêu khả chuyển của Java: biên dịch thành bytecode và chạy qua JVM trên nhiều nền tảng. | Chương trình không cần được viết lại riêng cho từng hệ điều hành trong tình huống tương thích. |
| **automatic memory management** (quản lý bộ nhớ tự động) | Runtime hỗ trợ thu hồi vùng nhớ không còn được sử dụng, giảm phần việc quản lý thủ công. | Java và C# đều có cơ chế thu gom bộ nhớ tự động. |
| **standard library** (thư viện chuẩn) | Tập hợp chức năng sẵn có đi cùng ngôn ngữ hoặc nền tảng. | Java có công cụ xử lý chuỗi, tệp, collection, thời gian và mạng. |
| **.NET ecosystem** (hệ sinh thái .NET) | Nền tảng gồm runtime, thư viện, framework và công cụ hỗ trợ phát triển nhiều loại ứng dụng bằng C#. | ASP.NET dùng C# để xây web app và REST API. |
| **garbage collection** (thu gom rác) | Cơ chế tự động thu hồi bộ nhớ của đối tượng không còn được sử dụng. | C# hỗ trợ garbage collection để giảm việc giải phóng bộ nhớ thủ công. |
| **type safety** (an toàn kiểu) | Các quy tắc kiểu giúp hạn chế việc dùng dữ liệu sai kiểu và phát hiện lỗi sớm. | Biến số nguyên không nên được dùng như một chuỗi mà không chuyển đổi phù hợp. |
| **server-side scripting** (lập trình kịch bản phía máy chủ) | Mã được thực thi trên máy chủ để xử lý dữ liệu hoặc yêu cầu trước khi gửi kết quả cho trình duyệt. | PHP nhận dữ liệu biểu mẫu và tạo HTML phản hồi. |
| **dynamic page** (trang động) | Trang có nội dung được tạo hoặc thay đổi dựa trên dữ liệu, người dùng hay hành động. | Trang sản phẩm hiển thị thông tin đọc từ cơ sở dữ liệu. |
| **database integration** (tích hợp cơ sở dữ liệu) | Khả năng kết nối và trao đổi dữ liệu giữa ứng dụng với hệ quản trị cơ sở dữ liệu. | PHP thường được dùng cùng MySQL để lưu tài khoản hoặc bài viết. |
| **memory safety** (an toàn bộ nhớ) | Tránh nhiều lỗi như truy cập vùng nhớ không hợp lệ hoặc dùng dữ liệu sau khi đã hết hiệu lực. | Rust kiểm tra quy tắc sở hữu và mượn dữ liệu. |
| **ownership model** (mô hình quyền sở hữu) | Quy tắc Rust xác định giá trị thuộc về ai và khi nào dữ liệu còn hợp lệ hoặc được giải phóng. | Khi quyền sở hữu một giá trị được chuyển, bên cũ không tiếp tục dùng theo cách không hợp lệ. |
| **concurrency** (xử lý đồng thời) | Tổ chức chương trình để nhiều công việc có thể tiến triển đồng thời. | Một dịch vụ xử lý nhiều yêu cầu mà cần tránh tranh chấp dữ liệu. |
| **data race** (tranh chấp dữ liệu) | Tình huống truy cập đồng thời vào cùng dữ liệu có ít nhất một thao tác ghi mà thiếu đồng bộ an toàn. | Hai tác vụ cùng sửa một vùng dữ liệu không được bảo vệ có thể gây kết quả khó đoán. |
| **runtime** (môi trường thực thi) | Thành phần cung cấp môi trường và dịch vụ cần thiết khi chương trình chạy. | JVM thực thi bytecode Java; .NET cung cấp runtime cho ứng dụng C#. |
| **Git** (hệ thống quản lý phiên bản) | Công cụ ghi nhận lịch sử thay đổi mã nguồn và hỗ trợ cộng tác. | Tạo commit để lưu một mốc thay đổi có ý nghĩa. |
| **dependency** (phụ thuộc phần mềm) | Thư viện hoặc gói mà ứng dụng cần để xây dựng hay hoạt động. | Một dự án backend có thể khai báo framework web làm dependency. |

## 6. Ví dụ minh họa

### Phân biệt Java và JVM

Giả sử nhóm phát triển một dịch vụ Java muốn chạy trên máy của nhiều thành viên. Họ biên dịch mã Java thành bytecode; JVM là môi trường thực thi bytecode đó. Vì vậy, JVM không phải ngôn ngữ Java, và bytecode cũng không phải mã nguồn Java. Ý “viết một lần, chạy ở nhiều nơi” dựa trên sự hiện diện của JVM tương thích, chứ không bảo đảm mọi chương trình chạy giống nhau trong mọi cấu hình.

Loại phương án nói “JVM là thư viện để tạo giao diện” vì vai trò chính của JVM là thực thi bytecode và cung cấp dịch vụ runtime. Cũng loại phương án nói “Java chạy trực tiếp trên mọi hệ điều hành mà không cần môi trường” vì JVM là điều kiện quan trọng của mô hình này.

### Chọn C# cho một ứng dụng web doanh nghiệp

Giả sử một nhóm cần xây API và đã định hướng dùng ASP.NET. C# là lựa chọn tự nhiên để khảo sát vì ngôn ngữ này thuộc hệ sinh thái .NET, có công cụ và thư viện hỗ trợ xây ứng dụng web. Garbage collection giảm việc thu hồi bộ nhớ thủ công; type safety giúp phát hiện một số lỗi kiểu dữ liệu sớm. Những điểm này không có nghĩa ứng dụng tự động an toàn tuyệt đối: thiết kế, kiểm tra đầu vào, phân quyền và cấu hình vẫn cần được làm đúng.

Khi gặp lựa chọn “C# chỉ dùng cho Windows desktop”, loại bỏ vì C# còn được dùng với ASP.NET và Unity. Khi gặp lựa chọn “garbage collection thay thế kiểm thử”, cũng loại bỏ: thu gom bộ nhớ không kiểm tra logic nghiệp vụ.

### Chọn PHP hay Rust theo bài toán

Giả sử một cửa hàng cần trang động nhận dữ liệu biểu mẫu, đọc sản phẩm từ MySQL và trả HTML. PHP phù hợp với hướng xử lý phía máy chủ và tích hợp cơ sở dữ liệu thường gặp. Nếu mục tiêu là một dịch vụ cần kiểm soát chặt bộ nhớ và xử lý đồng thời, Rust là hướng đáng cân nhắc: ownership cùng hệ kiểu giúp chặn nhiều cách dùng dữ liệu không an toàn. Rust không phải lựa chọn “tự động tốt hơn” cho mọi website; đội ngũ cần tính đến độ khó ban đầu và nhu cầu dự án.

## 7. Những lỗi thường gặp

- **Java và JVM:** Java là ngôn ngữ; JVM là môi trường thực thi bytecode. Không nên gọi chúng là cùng một thứ.
- **Đa nền tảng và không cần môi trường:** khả chuyển của Java dựa vào JVM tương thích, không có nghĩa chương trình không cần runtime.
- **OOP và chỉ có class:** class là cấu trúc quan trọng, nhưng OOP còn liên quan đến đối tượng, thuộc tính, phương thức và cách phân chia trách nhiệm.
- **Garbage collection và không có lỗi bộ nhớ:** cơ chế thu gom giảm quản lý thủ công, nhưng không loại bỏ mọi lỗi ứng dụng hoặc mọi vấn đề hiệu năng.
- **Type safety và bảo mật toàn diện:** kiểm tra kiểu không thay thế xác thực, phân quyền hay kiểm tra dữ liệu đầu vào.
- **PHP nhúng HTML và PHP chạy trong trình duyệt:** mã PHP được xử lý trên máy chủ; trình duyệt thường nhận kết quả như HTML, không nhận mã PHP máy chủ.
- **Trang động và JavaScript phía trình duyệt:** trang động có thể được tạo ở máy chủ, trình duyệt hoặc cả hai; PHP trong module là ví dụ xử lý phía máy chủ.
- **Rust không có garbage collection và không quản lý bộ nhớ:** Rust vẫn quản lý vòng đời bộ nhớ bằng ownership, không dựa vào garbage collector truyền thống.
- **Concurrency và data race:** chạy nhiều việc đồng thời không nhất thiết gây data race; rủi ro xuất hiện khi truy cập dữ liệu chia sẻ thiếu an toàn.
- **Git và dịch vụ lưu trữ mã nguồn:** Git quản lý lịch sử phiên bản; dịch vụ như GitHub là nơi lưu trữ và cộng tác có thể dùng cùng Git.
- **Có công cụ và biết dùng công cụ:** cài runtime, trình biên dịch hoặc IDE mới là bước đầu; cần chạy dự án, quản lý phụ thuộc và đọc lỗi để làm việc hiệu quả.

## 8. Câu hỏi ôn tập

### Câu 1

Java thường được xếp vào nhóm nào?

A. Ngôn ngữ bậc cao, hướng đối tượng và chạy qua JVM  
B. Ngôn ngữ kịch bản chỉ chạy trong trình duyệt  
C. Ngôn ngữ hệ thống không có runtime  
D. Công cụ quản lý mã nguồn phân tán  

**Đáp án:** A. **Giải thích:** Java là ngôn ngữ bậc cao, hướng đối tượng; chương trình Java thường được thực thi qua JVM. Các phương án còn lại mô tả sai vai trò hoặc sai loại công cụ.

### Câu 2

JVM có vai trò chính nào trong ứng dụng Java?

A. Lưu lịch sử commit của dự án  
B. Thực thi bytecode và cung cấp môi trường chạy Java  
C. Thay thế cơ sở dữ liệu quan hệ  
D. Chuyển mọi ứng dụng thành trang HTML tĩnh  

**Đáp án:** B. **Giải thích:** JVM thực thi bytecode và hỗ trợ quản lý tài nguyên khi chạy. Nó không phải Git, cơ sở dữ liệu hay công cụ tạo HTML.

### Câu 3

Đặc điểm nào thường gắn với C#? (chọn nhiều)

A. Thuộc hệ sinh thái .NET  
B. Chỉ dùng để xử lý biểu mẫu PHP  
C. Có garbage collection và chú trọng type safety  
D. Dùng ownership thay cho mọi runtime  

**Đáp án:** A, C. **Giải thích:** C# gắn với .NET, hỗ trợ thu gom bộ nhớ tự động và có kiểm tra kiểu. PHP không phải một phần của C#, còn ownership là điểm đặc trưng của Rust.

### Câu 4

Đúng hay sai: PHP thường được xử lý trên máy chủ trước khi kết quả được gửi về trình duyệt.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** PHP là ngôn ngữ phía máy chủ trong ngữ cảnh web này; trình duyệt nhận kết quả do máy chủ tạo ra.

### Câu 5

Giả sử nhóm xây một trang bán hàng cần tạo HTML theo dữ liệu sản phẩm lưu trong MySQL. Hướng nào phù hợp nhất với nội dung đã học?

A. Dùng Git để trực tiếp truy vấn MySQL và tạo trang  
B. Dùng PHP phía máy chủ kết hợp truy cập MySQL  
C. Dùng JVM để thay thế hoàn toàn mã ứng dụng  
D. Dùng ownership của Rust như một hệ quản trị cơ sở dữ liệu  

**Đáp án:** B. **Giải thích:** PHP thường được dùng để xử lý web phía máy chủ và tích hợp MySQL. Git quản lý phiên bản, JVM là runtime, còn ownership không phải cơ sở dữ liệu.

### Câu 6

Rust nổi bật với tổ hợp mục tiêu nào?

A. Tạo CMS, nhúng mã vào HTML và quản lý cookie  
B. Xây giao diện Windows, Unity và ứng dụng mobile  
C. An toàn, hiệu năng và xử lý đồng thời  
D. Thay Git bằng một trình biên dịch  

**Đáp án:** C. **Giải thích:** Rust được thiết kế chú trọng safety, performance và concurrency. Các phương án khác trộn lĩnh vực của công nghệ khác hoặc nhầm công cụ.

### Câu 7

Đúng hay sai: Rust đạt memory safety bằng ownership mà không cần garbage collection truyền thống.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ownership và các quy tắc mượn dữ liệu giúp Rust kiểm soát vòng đời bộ nhớ. Không có garbage collection không có nghĩa là không quản lý bộ nhớ.

### Câu 8

Ý nào mô tả đúng nhất về type safety của C#?

A. Bắt buộc mọi biến phải chứa văn bản  
B. Giúp hạn chế dùng sai kiểu và phát hiện một số lỗi sớm  
C. Tự động bảo vệ ứng dụng khỏi mọi cuộc tấn công  
D. Là tên khác của hệ thống Git  

**Đáp án:** B. **Giải thích:** Kiểm tra kiểu giúp chương trình rõ ràng hơn và phát hiện một số sai sót trước khi chạy. Nó không ép mọi dữ liệu thành văn bản và không thay thế bảo mật ứng dụng.

### Câu 9

Giả sử một đội muốn phát triển game bằng Unity và dùng ngôn ngữ được nêu trong module là nổi bật với Unity. Nên tìm hiểu hướng nào?

A. PHP vì PHP là runtime của Unity  
B. Rust vì ownership là framework trò chơi  
C. Java vì JVM là công cụ chính của Unity  
D. C# vì C# thường được dùng để viết logic game Unity  

**Đáp án:** D. **Giải thích:** C# là ngôn ngữ nổi bật trong phát triển game với Unity. Các công nghệ còn lại có đặc điểm riêng nhưng không khớp với tình huống này.

### Câu 10

Đúng hay sai: Git và GitHub là cùng một khái niệm; Git chỉ hoạt động khi có GitHub.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Git là hệ thống quản lý phiên bản; GitHub là một dịch vụ lưu trữ và cộng tác có thể dùng Git. Git có thể được dùng mà không cần GitHub.

### Câu 11

Khi bắt đầu học Java theo lộ trình nền tảng, bước nào hợp lý trước khi đi sâu vào thuật toán?

A. Học cú pháp, kiểu dữ liệu, method, class và object  
B. Chỉ cài IDE rồi bỏ qua cú pháp  
C. Bắt đầu bằng cấu hình triển khai hệ thống lớn  
D. Học ownership của Rust như cú pháp Java  

**Đáp án:** A. **Giải thích:** Java Basics, kiểu dữ liệu, method, class và object tạo nền tảng trước khi học sâu cấu trúc dữ liệu và thuật toán. Cài IDE không thay thế kiến thức ngôn ngữ.

### Câu 12

Đúng hay sai: PHP thường phù hợp để xử lý biểu mẫu, tạo trang động và làm việc với cơ sở dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là các ứng dụng phổ biến của PHP phía máy chủ. Cần tổ chức mã và xử lý đầu vào cẩn thận để ứng dụng dễ bảo trì và an toàn.

### Câu 13

Giả sử một dịch vụ cần hạn chế lỗi dùng dữ liệu sau khi hết hiệu lực và muốn kiểm tra nhiều vấn đề trước khi chạy. Đặc điểm Rust nào liên quan trực tiếp nhất?

A. Nhúng mã vào HTML  
B. Tạo lớp giao diện qua ASP.NET  
C. Ownership cùng hệ kiểu được kiểm tra chặt  
D. Thu gom rác của C#  

**Đáp án:** C. **Giải thích:** Ownership và hệ kiểu của Rust giúp kiểm tra cách dùng dữ liệu và vòng đời bộ nhớ, qua đó ngăn nhiều lỗi trước khi chạy. Các phương án khác thuộc PHP hoặc C#.

### Câu 14

Nêu một trình tự hợp lý để người mới học PHP tiến tới ứng dụng web có dữ liệu.

**Đáp án:** Học cú pháp và biến, sau đó hàm cùng vòng lặp, biểu mẫu và dữ liệu người dùng, rồi kết nối MySQL và tìm hiểu sessions, cookies. Có thể tiếp tục với xác thực, dự án CRUD, framework và triển khai.

### Câu 15

Nêu hai tiêu chí có thể dùng để chọn giữa Java, C#, PHP và Rust cho một dự án backend.

**Đáp án:** Có thể xét loại ứng dụng cần xây, hệ sinh thái và công cụ phù hợp, yêu cầu về cấu trúc, dữ liệu, hiệu năng hoặc an toàn bộ nhớ, cùng kinh nghiệm và mục tiêu học của đội ngũ. Không có một ngôn ngữ tối ưu cho mọi tình huống.

## 9. Tóm tắt kiến thức

- Java là ngôn ngữ bậc cao, hướng đối tượng; JVM thực thi bytecode và giúp Java khả chuyển giữa các nền tảng có môi trường tương thích.
- C# gắn với .NET, hỗ trợ garbage collection và type safety; được dùng cho web, Windows, Unity và các ứng dụng khác.
- PHP chạy phía máy chủ, tạo trang động, xử lý biểu mẫu và thường tích hợp với MySQL.
- Rust tập trung vào an toàn, hiệu năng và concurrency; ownership giúp quản lý vòng đời bộ nhớ mà không cần garbage collection truyền thống.
- Mỗi hướng có lộ trình nền tảng riêng: cú pháp, kiểu dữ liệu, hàm hoặc method, cấu trúc dữ liệu và lớp hay ownership tùy ngôn ngữ.
- Runtime, thư viện, framework, IDE và dependency hỗ trợ phát triển; Git giúp theo dõi lịch sử và cộng tác.
- Chọn ngôn ngữ dựa trên nhu cầu ứng dụng, hệ sinh thái và mục tiêu của đội ngũ, rồi củng cố bằng dự án thực hành.

## 10. Bài học tiếp theo

Tiếp theo là [HTTP và REST API](../05-api-du-lieu-va-van-hanh/01-http-va-rest-api.md). Bài đó sẽ giúp bạn hiểu cách ứng dụng web trao đổi yêu cầu và dữ liệu qua HTTP, tạo nền tảng để kết nối frontend với backend.
