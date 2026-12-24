---
id: "webdev--16"
title: "Go: kiểu dữ liệu, hàm và cấu trúc điều khiển"
description: "Bạn sẽ đọc và viết được chương trình Go nhỏ với kiểu dữ liệu rõ ràng, hàm, điều kiện và vòng lặp, đồng thời hiểu nền tảng Go dùng trong backend."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "go", "kieu-du-lieu", "luong-dieu-khien"]
objectives:
  - "Giải thích đặc điểm kiểu tĩnh và biên dịch của Go cùng ý nghĩa với backend."
  - "Khai báo biến, hằng và chọn kiểu dữ liệu phù hợp trong Go."
  - "Viết hàm có tham số, giá trị trả về và phạm vi biến rõ ràng."
  - "Vận dụng if, switch và for để điều khiển luồng chương trình."
prerequisites:
  - "JavaScript backend: bất đồng bộ, module và ứng dụng web"
assessment: true
---

# Go: kiểu dữ liệu, hàm và cấu trúc điều khiển
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn đọc và viết chương trình Go nhỏ với kiểu dữ liệu rõ ràng, hàm có trách nhiệm cụ thể và luồng điều khiển dễ theo dõi. Đây là nền tảng để hiểu cách Go phục vụ backend trước khi học cấu trúc dữ liệu, đồng thời và dịch vụ web.

## 1. Tổng quan
Go là ngôn ngữ được Google phát triển, thường được gọi là Golang để phân biệt với từ tìm kiếm chung “go”. Ngôn ngữ này hướng tới phần mềm hiệu quả, dễ đọc, dễ học và dễ triển khai, nhất là cho máy chủ và hệ thống hiện đại. Trong khóa học, bạn đã làm quen với JavaScript backend; ở đây ta chuyển sang cách Go biểu đạt dữ liệu và quy tắc chạy chương trình. Bài này tập trung vào nền tảng ngôn ngữ, chưa xây API hoàn chỉnh.

## 2. Mục tiêu học tập
- [ ] Giải thích đặc điểm kiểu tĩnh và biên dịch của Go cùng ý nghĩa với backend.
- [ ] Khai báo biến, hằng và chọn kiểu dữ liệu phù hợp trong Go.
- [ ] Viết hàm có tham số, giá trị trả về và phạm vi biến rõ ràng.
- [ ] Vận dụng if, switch và for để điều khiển luồng chương trình.

## 3. Kiến thức cần chuẩn bị
Đọc [JavaScript backend: bất đồng bộ, module và ứng dụng web](./04-javascript-backend-bat-dong-bo-module-va-ung-dung.md) để nhớ vai trò của máy chủ, module và xử lý yêu cầu. Một biến lưu dữ liệu để chương trình sử dụng; một hàm gom các bước xử lý thành đơn vị có tên. Go cũng có các khái niệm quen thuộc ấy, nhưng yêu cầu kiểu dữ liệu rõ ràng hơn.

## 4. Thử đoán trước
1. Vì sao compiler có thể phát hiện một số lỗi kiểu dữ liệu trước khi chương trình chạy?
2. Nếu một hàm cần trả cả kết quả lẫn thông tin lỗi, Go có thể biểu đạt điều đó thế nào?
3. Go có một cấu trúc lặp riêng tên `while` không?

## 5. Kiến thức cốt lõi

### 5.1. Go, kiểu tĩnh và biên dịch
**Go** là ngôn ngữ **statically typed** (kiểu tĩnh): kiểu của giá trị được xác định và kiểm tra theo quy tắc ngôn ngữ khi biên dịch. Chẳng hạn, số nguyên, chuỗi và boolean là các kiểu khác nhau. Nếu cố cộng chuỗi với số nguyên mà không chuyển đổi phù hợp, compiler báo lỗi thay vì để phép toán sai đó âm thầm đi tới một nhánh đang chạy.

Go là **compiled language** (ngôn ngữ biên dịch). Compiler chuyển mã nguồn thành chương trình thực thi, thường là binary, rồi hệ điều hành chạy chương trình đó. Điều này hỗ trợ hiệu năng tốt và triển khai gọn: thường build binary phù hợp với môi trường đích rồi đưa lên máy chủ. Binary không có nghĩa là mọi ứng dụng tự động chạy trên mọi hệ điều hành hay kiến trúc; cần build tương thích với môi trường cần chạy.

### 5.2. Vì sao Go được thiết kế như vậy?
Go được tạo ra nhằm xử lý những khó khăn ở phần mềm quy mô lớn: mã quá phức tạp, build chậm, quản lý dependency khó, xử lý đồng thời rắc rối và hệ thống server cần mở rộng. Mục tiêu thiết kế là đơn giản hơn C++, gọn và nhanh trong quy trình phát triển, phù hợp server, networking và hệ thống phân tán. Cú pháp ít “ma thuật”, ưu tiên cách viết rõ ràng để thành viên trong nhóm đọc và bảo trì.

Go thường có thời gian biên dịch nhanh, giúp vòng sửa mã, build và chạy kiểm tra thuận tiện. Tốc độ thực tế tùy kích thước dự án, máy tính và cấu hình build; không nên xem đây là cam kết thời gian cố định.

### 5.3. Biến, hằng và kiểu dữ liệu
Một biến có thể khai báo đầy đủ như `var count int = 3`, hoặc để Go suy ra kiểu từ giá trị với `count := 3`. Dạng `:=` chỉ dùng trong hàm để khai báo biến mới. Nếu cần giá trị không đổi trong phạm vi khai báo, dùng `const`, ví dụ `const maxItems = 20`.

Các kiểu thường gặp gồm `int` cho số nguyên, `float64` cho số thực, `string` cho văn bản và `bool` cho đúng/sai. Go không tự động trộn mọi kiểu số; khi cần, phải chuyển đổi rõ ràng. Biến khai báo mà chưa gán giá trị sẽ nhận **zero value** (giá trị không): `0`, `false`, `""` hoặc giá trị rỗng tương ứng kiểu đó. Quy tắc này giúp biến có trạng thái ban đầu xác định.

**Scope** (phạm vi biến) là phần mã nơi một tên biến có thể được dùng. Biến khai báo bên trong hàm chỉ thuộc phạm vi hàm đó; biến trong một khối `if` thường không dùng được sau khối. Phạm vi hẹp khiến dữ liệu ít bị thay đổi bất ngờ.

### 5.4. Hàm và giá trị trả về
**Function** (hàm) nhận dữ liệu đầu vào qua tham số, xử lý rồi có thể trả kết quả. Khai báo dùng từ khóa `func`. Ví dụ hàm `add` nhận hai `int` và trả về một `int`. Hàm có thể trả nhiều giá trị; cách phổ biến trong Go là trả kết quả cùng `error` để bên gọi quyết định xử lý lỗi.

Tên bắt đầu bằng chữ hoa có thể được truy cập từ package khác; tên bắt đầu bằng chữ thường chỉ dùng bên trong package. Quy ước này quan trọng khi chia mã thành module/package, nhưng trong ví dụ nhỏ ta dùng tên chữ thường.

### 5.5. Điều kiện và vòng lặp
`if` và `else` chọn nhánh theo biểu thức boolean. Go không yêu cầu ngoặc quanh điều kiện, nhưng dấu ngoặc nhọn cho khối lệnh là bắt buộc. `switch` chọn một nhánh trong nhiều trường hợp và thường không tự rơi xuống nhánh kế tiếp như một số ngôn ngữ.

Go dùng `for` cho vòng lặp. Có thể dùng dạng đủ ba phần để khởi tạo, kiểm tra và cập nhật; dạng điều kiện tương tự while; hoặc bỏ điều kiện để lặp đến khi có `break` hay `return`. `range` thường dùng để duyệt phần tử của chuỗi, slice, map hoặc các tập hợp phù hợp.

### 5.6. Go trong backend và concurrency
**Concurrency** (xử lý đồng thời) là tổ chức nhiều công việc có tiến triển chồng lấp; không nhất thiết mọi việc chạy cùng một thời điểm trên nhiều lõi. Backend thường nhận nhiều yêu cầu, chờ cơ sở dữ liệu hay dịch vụ khác, và xử lý việc nền. Vì vậy concurrency hữu ích cho server, networking và hệ thống phân tán.

**Goroutine** là một đơn vị thực thi nhẹ do Go quản lý; nó thường nhẹ hơn thread hệ điều hành, dễ khởi chạy và có thể dùng để tổ chức nhiều tác vụ đồng thời. **Channel** là kênh để goroutine gửi nhận dữ liệu và phối hợp thời điểm làm việc. Hình dung goroutine như công nhân, channel như đường ống chuyển sản phẩm. Channel có thể giúp luồng dữ liệu rõ ràng, nhưng không tự giải quyết mọi lỗi đồng thời; cần thiết kế việc đóng kênh, đồng bộ và vòng đời tác vụ cẩn thận.

Go được dùng nhiều trong **microservices** (kiến trúc dịch vụ nhỏ): hệ thống chia thành dịch vụ người dùng, đơn hàng, thanh toán hay thông báo. Binary gọn, khởi động nhanh, xử lý request và networking tốt giúp dịch vụ độc lập dễ đóng gói, triển khai container. **Cloud-native development** (phát triển ứng dụng hướng đám mây) thường gắn với container, Kubernetes, hệ phân tán, dịch vụ có khả năng mở rộng, observability và giao tiếp giữa dịch vụ. Go phổ biến trong lĩnh vực này nhờ nhẹ và dễ đóng gói.

Thư viện chuẩn của Go cung cấp công cụ cho HTTP, JSON, tệp, logging, networking, concurrency, testing, context và một số chức năng mật mã cơ bản. Nhờ đó, nhiều backend có thể bắt đầu mà chưa cần thư viện ngoài. Go phù hợp với web API, backend service, gateway, dịch vụ xác thực, dịch vụ tệp và công cụ nội bộ; lựa chọn cuối cùng vẫn tùy yêu cầu dự án và năng lực nhóm.

| Khía cạnh | Go | Ý nghĩa khi làm backend |
|---|---|---|
| Kiểu dữ liệu | Kiểu tĩnh, kiểm tra khi biên dịch | Lỗi kiểu thường được phát hiện sớm, dễ refactor |
| Cách chạy | Biên dịch thành binary | Có thể triển khai gọn, cần build đúng môi trường |
| Cú pháp | Ưu tiên đơn giản, rõ ràng | Dễ đọc và duy trì trong nhóm |
| Đồng thời | Goroutine và channel được hỗ trợ trong ngôn ngữ | Tổ chức nhiều request hoặc tác vụ I/O thuận tiện |

## 6. Giải thích chi tiết
Kiểu tĩnh không loại bỏ mọi lỗi. Compiler giúp phát hiện lỗi kiểu và một số vấn đề cấu trúc, nhưng không thể tự biết quy tắc nghiệp vụ như “số lượng đơn hàng không được âm”. Ta vẫn cần kiểm tra dữ liệu đầu vào và xử lý lỗi. So với JavaScript backend, Go khiến nhiều chuyển đổi dữ liệu hiển thị rõ trong mã; đổi lại, người đọc dễ nhận ra dữ liệu hàm mong đợi.

> [!TIP] Mẹo
> Đặt tên biến và hàm theo ý nghĩa nghiệp vụ, chẳng hạn `itemCount` thay vì `x`. Một hàm làm một việc cụ thể thường dễ kiểm tra hơn hàm gom cả nhận request, truy vấn và định dạng phản hồi.

Go có `if` dạng khởi tạo ngắn, nhưng biến tạo trong câu `if` chỉ tồn tại trong điều kiện và các nhánh của câu đó. Chia nhỏ phạm vi giúp hạn chế vô tình dùng nhầm trạng thái cũ. Với hàm trả `error`, hãy kiểm tra lỗi gần nơi phát sinh thay vì bỏ qua.

> [!WARNING] Cảnh báo
> Tạo goroutine không đồng nghĩa tác vụ chắc chắn hoàn tất trước khi chương trình kết thúc. Cần cơ chế phối hợp và quản lý vòng đời; channel không tự làm mọi truy cập dữ liệu an toàn nếu các goroutine vẫn cùng sửa một biến.

> [!NOTE] Ghi chú
> Các đặc điểm “nhanh”, “nhẹ” hay “dễ triển khai” phụ thuộc ứng dụng, cách build, dữ liệu và phần cứng. Hãy hiểu đó là thế mạnh thiết kế thường gặp, không phải con số hiệu năng bảo đảm.

## 7. Ví dụ minh họa
Giả sử một dịch vụ nhận số lượng sản phẩm cần xử lý. Ta muốn từ chối số lượng âm, trả về thông báo cho số lượng bằng không, và báo cần đóng gói khi số lượng dương.

```go
package main

import "fmt"

func describeQuantity(quantity int) string {
    if quantity < 0 {
        return "Số lượng không hợp lệ"
    }
    if quantity == 0 {
        return "Chưa có sản phẩm"
    }
    return "Cần đóng gói"
}

func main() {
    quantity := 3
    message := describeQuantity(quantity)
    fmt.Println(message)
}
```

Bước đầu, `quantity := 3` khai báo biến kiểu `int` ngay trong `main`; kiểu được suy ra từ giá trị. Tiếp theo, lời gọi `describeQuantity(quantity)` truyền biến vào tham số `quantity` của hàm. Hàm kiểm tra trường hợp âm trước, rồi trường hợp bằng không; nếu cả hai điều kiện đều sai, `return` trả kết quả cho số dương. Cuối cùng `main` in chuỗi nhận được. Các nhánh loại trừ nhau nên chương trình chỉ trả về một mô tả. Đây là ví dụ minh họa logic, chưa phải xử lý request HTTP hoàn chỉnh.

## 8. Thực hành
Viết hàm Go `classifyScore(score int) string` với quy tắc: điểm dưới 0 trả về `"Không hợp lệ"`; điểm từ 0 đến dưới 50 trả về `"Cần cải thiện"`; điểm từ 50 trở lên trả về `"Đạt"`. Trong `main`, gọi hàm với một giá trị bạn tự chọn và in kết quả. Có thể dùng `if` hoặc `switch`.

- [ ] Khai báo hàm với kiểu tham số và kiểu trả về rõ ràng.
- [ ] Xử lý điểm dưới 0 trước các nhánh còn lại.
- [ ] Kiểm tra hai ranh giới 0 và 50 trong suy luận.
- [ ] Gọi hàm và in kết quả trong `main`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```go
package main

import "fmt"

func classifyScore(score int) string {
    if score < 0 {
        return "Không hợp lệ"
    }
    if score < 50 {
        return "Cần cải thiện"
    }
    return "Đạt"
}

func main() {
    fmt.Println(classifyScore(50))
}
```

Sau khi đã loại trường hợp âm, điều kiện `score < 50` bao phủ các điểm hợp lệ còn lại dưới 50. Vì vậy nhánh cuối tương ứng điểm từ 50 trở lên.

</details>

## 9. Những lỗi thường gặp
- **Nhầm kiểu tĩnh với không thể thay đổi giá trị** — biến `int` có thể nhận số nguyên khác; kiểu tĩnh nghĩa là không tự biến thành `string` khi gán.
- **Nhầm biên dịch với chạy trên mọi máy** — binary cần tương thích hệ điều hành và kiến trúc đích.
- **Nhầm `:=` với phép gán thông thường** — `:=` khai báo biến mới trong hàm; `=` gán lại biến đã khai báo.
- **Nhầm goroutine với bảo đảm an toàn đồng thời** — goroutine tạo tác vụ đồng thời, còn đồng bộ và chia sẻ dữ liệu vẫn cần thiết kế.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích kiểu tĩnh bằng một ví dụ về biến số và chuỗi.
2. Mô tả đường đi từ mã Go đến chương trình chạy trên máy chủ.
3. Nêu khác biệt giữa khai báo biến bằng `:=` và gán bằng `=`.
4. Giải thích goroutine và channel bằng tình huống công việc bạn tự nghĩ ra.

## 11. Câu hỏi ôn tập
### Câu 1
Go được gọi là ngôn ngữ kiểu tĩnh vì lý do nào?

A. Kiểu dữ liệu được kiểm tra theo quy tắc ngôn ngữ khi biên dịch.  
B. Mọi biến đều phải có giá trị không đổi sau lần gán đầu tiên.  
C. Chương trình chỉ được chạy trên một luồng xử lý duy nhất.  
D. Compiler tự chuyển mọi giá trị sang kiểu cần thiết khi chạy.  

**Đáp án:** A. **Giải thích:** Kiểu tĩnh cho phép kiểm tra tính tương thích kiểu khi biên dịch; nó không làm biến bất biến, không giới hạn luồng và không đồng nghĩa tự chuyển kiểu.

### Câu 2
Sau khi biên dịch mã Go, sản phẩm thường được tạo để chạy là gì?

A. Một trang HTML chứa nguyên mã nguồn Go.  
B. Một binary tương thích với môi trường đích.  
C. Một bộ quy tắc để trình duyệt diễn giải cú pháp Go.  
D. Một tệp dữ liệu thay thế cho hệ điều hành.  

**Đáp án:** B. **Giải thích:** Go thường biên dịch thành binary; binary cần phù hợp hệ điều hành và kiến trúc dự định triển khai.

### Câu 3
Trong hàm Go, cách nào khai báo biến mới và để Go suy ra kiểu từ giá trị?

A. `count = 3`  
B. `const count := 3`  
C. `count := 3`  
D. `var count := 3`  

**Đáp án:** C. **Giải thích:** `:=` vừa khai báo biến cục bộ mới vừa suy ra kiểu; `=` chỉ gán, còn `const` và dạng `var` không viết theo các cách kia.

### Câu 4
Giả sử một chương trình cần tổ chức nhiều tác vụ nhẹ và truyền kết quả giữa chúng. Cặp khái niệm nào phù hợp trong Go?

A. `switch` để chạy tác vụ; `string` để đồng bộ.  
B. `binary` để gửi dữ liệu; `scope` để tạo tác vụ.  
C. `struct` để xếp lịch; `error` để truyền mọi kết quả.  
D. Goroutine để chạy tác vụ; channel để gửi nhận và phối hợp.  

**Đáp án:** D. **Giải thích:** Goroutine là đơn vị thực thi nhẹ; channel cho phép các goroutine giao tiếp và đồng bộ theo thiết kế. Cặp này không tự loại bỏ mọi lỗi đồng thời.

### Câu 5
Đúng hay sai: Go không có từ khóa `while` riêng; vòng lặp điều kiện có thể viết bằng `for`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Go dùng `for` cho các dạng vòng lặp, gồm cả dạng chỉ có điều kiện tương tự `while`.

### Câu 6
Đâu là lợi ích có thể có của thư viện chuẩn Go với một backend? (chọn nhiều)

A. Có công cụ HTTP và JSON để xây chức năng web.  
B. Tự động thiết kế quy tắc nghiệp vụ đúng cho mọi sản phẩm.  
C. Có công cụ cho tệp, networking, testing và context.  
D. Loại bỏ nhu cầu kiểm tra lỗi và dữ liệu đầu vào.  

**Đáp án:** A, C. **Giải thích:** Thư viện chuẩn bao gồm các công cụ HTTP, JSON, tệp, networking, testing và context. Nó không quyết định nghiệp vụ thay ứng dụng, cũng không xóa nhu cầu xác thực và xử lý lỗi.

### Câu 7
Vì sao Go thường phù hợp với microservices và cloud-native development?

**Đáp án:** Go có binary gọn, khởi động nhanh, thư viện HTTP và networking tốt, cùng hỗ trợ concurrency. Những đặc điểm này giúp xây dịch vụ độc lập và đóng gói triển khai thuận tiện, dù lựa chọn vẫn phụ thuộc yêu cầu dự án.

## 12. Tóm tắt kiến thức
- Go là ngôn ngữ kiểu tĩnh, biên dịch, ưu tiên cú pháp đơn giản và rõ ràng.
- Biến, hằng, kiểu dữ liệu và phạm vi giúp mô tả dữ liệu có kiểm soát.
- Hàm nhận tham số, trả kết quả; điều kiện và `for` điều khiển các nhánh xử lý.
- Goroutine và channel hỗ trợ tổ chức concurrency, nhưng vẫn cần quản lý đồng bộ và vòng đời.
- Thư viện chuẩn cùng khả năng triển khai binary khiến Go hữu ích cho API, server, microservices và hệ cloud-native.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tour of Go
- Go Language Specification
- Go standard library

## 14. Bài học tiếp theo
Tiếp tục với [Go: cấu trúc dữ liệu, đồng thời và dịch vụ web](./06-go-cau-truc-du-lieu-dong-thoi-va-dich-vu-web.md) để áp dụng các nền tảng ngôn ngữ vào cấu trúc dữ liệu, concurrency và xây dịch vụ web.
