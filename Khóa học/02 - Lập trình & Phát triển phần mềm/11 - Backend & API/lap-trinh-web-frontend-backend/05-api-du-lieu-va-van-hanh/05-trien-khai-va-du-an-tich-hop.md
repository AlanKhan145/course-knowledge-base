---
id: "webdev--38"
title: "Triển khai và dự án tích hợp"
description: "Thiết kế, triển khai và kiểm tra một ứng dụng quản lý dữ liệu nhỏ gồm giao diện, API và cơ sở dữ liệu."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "api", "deployment"]
objectives:
  - "Giải thích được các thành phần và luồng dữ liệu của một ứng dụng web tích hợp."
  - "So sánh được môi trường phát triển và môi trường triển khai."
  - "Vận dụng được API CRUD để xây dựng ứng dụng quản lý dữ liệu nhỏ."
  - "Liệt kê được các bước kiểm tra sau triển khai và nội dung cần có trong README."
prerequisites:
  - "Kiểm thử, xử lý lỗi và ghi log"
assessment: true
---

# Triển khai và dự án tích hợp
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối giao diện, backend, API và cơ sở dữ liệu thành một ứng dụng có thể sử dụng. Bạn sẽ biết cách cấu hình môi trường, triển khai, kiểm tra hoạt động và ghi lại hướng dẫn dự án.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một ứng dụng web hoàn chỉnh thường có giao diện để người dùng thao tác, backend xử lý quy tắc, API trao đổi dữ liệu và cơ sở dữ liệu lưu thông tin. Khi các phần này được viết riêng lẻ, chúng vẫn cần được ghép nối và cấu hình đúng để hoạt động cùng nhau. Triển khai đưa ứng dụng từ máy phát triển đến môi trường mà người dùng có thể truy cập. Bài này tổng hợp kiến thức API và dữ liệu qua một dự án quản lý dữ liệu nhỏ.

## 2. Mục tiêu học tập
- [ ] Giải thích được các thành phần và luồng dữ liệu của một ứng dụng web tích hợp.
- [ ] So sánh được môi trường phát triển và môi trường triển khai.
- [ ] Vận dụng được API CRUD để xây dựng ứng dụng quản lý dữ liệu nhỏ.
- [ ] Liệt kê được các bước kiểm tra sau triển khai và nội dung cần có trong README.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Kiểm thử, xử lý lỗi và ghi log](./04-kiem-thu-xu-ly-loi-va-ghi-log.md). Cần nhớ rằng frontend gửi yêu cầu HTTP đến backend, còn backend kiểm tra yêu cầu trước khi đọc hoặc ghi cơ sở dữ liệu. Cũng cần phân biệt lỗi hiển thị cho người dùng với thông tin chi tiết chỉ nên ghi trong log.

## 4. Thử đoán trước
1. Khi người dùng bấm nút lưu, dữ liệu đi qua những thành phần nào trước khi được lưu bền vững?
2. Vì sao cấu hình kết nối cơ sở dữ liệu ở máy cá nhân có thể không dùng được khi triển khai?
3. Nếu trang chủ mở được nhưng danh sách dữ liệu không tải, bạn sẽ kiểm tra điều gì trước?

## 5. Kiến thức cốt lõi

### 5.1. Các phần của ứng dụng tích hợp
**Ứng dụng tích hợp** (integrated application) là ứng dụng trong đó các thành phần giao tiếp đúng hợp đồng và cùng phục vụ một luồng nghiệp vụ. Với ứng dụng quản lý công việc, giao diện HTML/CSS/JavaScript hiển thị danh sách; backend bằng JavaScript trên Node.js, Go, Python hoặc ngôn ngữ backend khác cung cấp API; cơ sở dữ liệu lưu công việc.

**CRUD** là bốn thao tác cơ bản: tạo (Create), đọc (Read), cập nhật (Update) và xóa (Delete). REST API thường biểu diễn chúng qua phương thức HTTP như POST, GET, PUT hoặc PATCH, và DELETE. Tên đường dẫn, định dạng dữ liệu và mã trạng thái cần nhất quán.

| Thành phần | Trách nhiệm | Ví dụ trong ứng dụng công việc |
|---|---|---|
| Frontend | Nhận thao tác, hiển thị trạng thái | Biểu mẫu thêm công việc |
| Backend/API | Kiểm tra yêu cầu, áp dụng quy tắc | Từ chối tiêu đề rỗng |
| Cơ sở dữ liệu | Lưu và truy xuất dữ liệu | Bản ghi công việc |

### 5.2. Luồng dữ liệu
Khi người dùng thêm một công việc, frontend gửi JSON đến API. Backend xác thực dữ liệu, lưu qua lớp truy cập dữ liệu, rồi trả kết quả. Frontend cập nhật giao diện theo phản hồi; nếu có lỗi, giao diện cần báo phù hợp thay vì giả định lưu thành công.

```mermaid
flowchart LR
A["Người dùng"] --> B["Giao diện HTML CSS JavaScript"]
B --> C["API backend"]
C --> D["Cơ sở dữ liệu"]
D --> C
C --> B
B --> A
```

### 5.3. Môi trường và cấu hình
**Môi trường phát triển** (development environment) là nơi lập trình viên sửa mã và thử nghiệm. **Môi trường triển khai** (production environment) phục vụ người dùng thật, cần cấu hình phù hợp, bảo vệ bí mật và vận hành ổn định. Địa chỉ API, thông tin kết nối dữ liệu và chế độ log có thể khác nhau giữa hai môi trường.

**Biến môi trường** (environment variable) là giá trị cấu hình được cung cấp bên ngoài mã nguồn, chẳng hạn `DATABASE_URL` hoặc `PORT`. Không đưa mật khẩu, khóa bí mật hay thông tin truy cập thật vào mã hoặc kho mã công khai. Môi trường triển khai phải được cấu hình riêng các giá trị cần thiết.

### 5.4. Triển khai và xác minh
**Triển khai** (deployment) là quá trình đưa phiên bản ứng dụng lên môi trường vận hành. Quy trình thường gồm chuẩn bị mã, cài phụ thuộc, cấu hình biến môi trường, khởi tạo cấu trúc dữ liệu, chạy dịch vụ và kiểm tra kết quả. Cách thực hiện cụ thể tùy nền tảng lưu trữ và công nghệ, nhưng các nguyên tắc về cấu hình, bảo mật và kiểm tra vẫn giữ nguyên.

**README** là tài liệu trong kho mã hướng dẫn người khác hiểu, chạy và bảo trì dự án. README tốt nêu mục đích, yêu cầu môi trường, cách cài đặt và chạy, cấu hình cần thiết, các endpoint chính, cách kiểm thử và giới hạn đã biết. Không ghi bí mật thật trong tài liệu.

## 6. Giải thích chi tiết
Đưa ứng dụng lên môi trường triển khai không chỉ là sao chép tệp. Các phần phải tìm thấy nhau: frontend gọi đúng API, backend đọc đúng cấu hình, và cơ sở dữ liệu sẵn sàng nhận kết nối. Nếu URL API vẫn trỏ về máy cục bộ, trình duyệt của người dùng sẽ không thể gọi dịch vụ trên máy của lập trình viên.

Sau triển khai, kiểm tra theo từng lớp giúp khoanh vùng lỗi. Trước tiên xác nhận giao diện tải; tiếp theo thử API đọc dữ liệu; sau đó tạo, sửa và xóa một mục kiểm thử; cuối cùng quan sát log và xác nhận trạng thái dữ liệu. Kiểm thử cần tránh làm hỏng dữ liệu thật. Khi ứng dụng dùng dữ liệu thật, hãy chọn bản ghi thử an toàn hoặc môi trường thử nghiệm riêng.

> [!TIP] Kiểm tra theo lớp
> Khi một chức năng hỏng, kiểm tra lần lượt giao diện, yêu cầu HTTP, log backend và kết nối dữ liệu. Ghi lại phản hồi và thời điểm xảy ra để dễ đối chiếu.

> [!WARNING] Bảo vệ bí mật
> Không đưa mật khẩu cơ sở dữ liệu, khóa ký token hay khóa dịch vụ vào mã frontend. Mã frontend được tải xuống trình duyệt và có thể bị người khác đọc.

> [!NOTE] Thay đổi cấu hình
> Cấu hình cần được kiểm tra ngay khi ứng dụng khởi động. Nếu thiếu giá trị bắt buộc, báo lỗi rõ trong log thay vì để ứng dụng chạy rồi hỏng ở một yêu cầu ngẫu nhiên.

Việc triển khai cũng có giới hạn. Một dự án nhỏ có thể chạy trên một dịch vụ, nhưng hệ thống lớn hơn có thể cần nhiều dịch vụ, sao lưu, giám sát và quy trình cập nhật dữ liệu. Không có một lệnh triển khai chung cho mọi ngôn ngữ và nhà cung cấp. Hãy hiểu quy trình của nền tảng đang dùng và giữ tài liệu dự án cập nhật.

## 7. Ví dụ minh họa
Giả sử nhóm xây dựng ứng dụng quản lý ghi chú với các trường `id`, `title` và `done`.

1. Tạo giao diện có ô nhập tiêu đề, nút thêm và vùng danh sách. Lý do: người dùng cần cách nhập và xem dữ liệu.
2. Xây API `GET /notes`, `POST /notes`, `PATCH /notes/{id}` và `DELETE /notes/{id}`. Lý do: mỗi thao tác có mục đích rõ và frontend không truy cập trực tiếp cơ sở dữ liệu.
3. Backend kiểm tra tiêu đề không rỗng, sau đó gọi lớp truy cập dữ liệu. Lý do: quy tắc phải được áp dụng ở phía máy chủ, kể cả khi có người tự gửi yêu cầu ngoài giao diện.
4. Cấu hình kết nối dữ liệu bằng biến môi trường tại môi trường triển khai. Lý do: thông tin riêng không nằm trong mã và mỗi môi trường có thể dùng kết nối khác nhau.
5. Triển khai, mở giao diện, tải danh sách, thêm một ghi chú, sửa trạng thái rồi xóa ghi chú thử. Lý do: chuỗi thao tác này kiểm tra cả đọc lẫn ghi qua toàn bộ hệ thống.
6. Ghi vào README cách cài phụ thuộc, cấu hình cần có, cách chạy backend và frontend, endpoint chính cùng cách kiểm thử. Lý do: người khác có thể tái tạo và hiểu dự án mà không cần đoán.

## 8. Thực hành
Tự thiết kế ứng dụng quản lý sách nhỏ với các trường mã, tên sách và trạng thái đã đọc. Chọn một ngôn ngữ backend đã học và một cơ sở dữ liệu phù hợp. Viết kế hoạch tích hợp, không cần triển khai lên dịch vụ trả phí.

- [ ] Phác thảo giao diện HTML/CSS/JavaScript gồm danh sách và biểu mẫu thêm sách.
- [ ] Liệt kê API tạo, đọc, cập nhật và xóa sách, gồm phương thức HTTP và dữ liệu đầu vào.
- [ ] Nêu cách backend kiểm tra dữ liệu và lưu vào cơ sở dữ liệu.
- [ ] Liệt kê cấu hình cần cung cấp ở môi trường triển khai, không ghi giá trị bí mật thật.
- [ ] Viết checklist kiểm tra sau triển khai và các mục README.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án là dùng `GET /books`, `POST /books`, `PATCH /books/{id}` và `DELETE /books/{id}`. Backend kiểm tra tên sách, xác nhận mã tồn tại khi cập nhật hoặc xóa, rồi thao tác với cơ sở dữ liệu. Frontend hiển thị lỗi nhận được và tải lại danh sách khi thao tác thành công. Cấu hình cần có thể gồm URL kết nối dữ liệu và cổng dịch vụ. Checklist gồm mở giao diện, tải danh sách, tạo, sửa, xóa sách thử và xem log khi có lỗi. README mô tả mục đích, công nghệ, yêu cầu, cài đặt, cấu hình, chạy, API và kiểm thử.

</details>

## 9. Những lỗi thường gặp
- **Nhầm triển khai với chỉ tải tệp lên máy chủ** — ứng dụng còn cần phụ thuộc, cấu hình, dữ liệu và quy trình chạy đúng.
- **Nhầm frontend có thể giữ bí mật cấu hình** — mã và yêu cầu phía trình duyệt có thể bị xem; bí mật phải ở backend.
- **Nhầm giao diện mở được là toàn hệ thống hoạt động** — API hoặc cơ sở dữ liệu vẫn có thể lỗi; hãy thử luồng CRUD.
- **Nhầm README chỉ cần tên dự án** — README cần hướng dẫn để cài, cấu hình, chạy và kiểm tra dự án.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả đường đi của dữ liệu khi người dùng tạo một mục mới.
2. Hãy giải thích vì sao cấu hình triển khai tách khỏi mã nguồn.
3. Hãy nêu cách bạn kiểm tra một ứng dụng sau khi đưa lên môi trường vận hành.
4. Hãy kể những thông tin cần có để người khác chạy dự án từ README.

## 11. Câu hỏi ôn tập

### Câu 1
Trong ứng dụng web, thành phần nào nên kiểm tra quy tắc bắt buộc trước khi lưu dữ liệu?

A. Backend nhận yêu cầu API  
B. CSS của biểu mẫu  
C. Tệp README  
D. Trình duyệt của người dùng  

**Đáp án:** A. **Giải thích:** Backend cần kiểm tra yêu cầu trước khi ghi dữ liệu; CSS chỉ trình bày, README hướng dẫn, còn kiểm tra trên trình duyệt có thể bị bỏ qua.

### Câu 2
Một frontend cần đọc danh sách ghi chú từ backend. Phương thức HTTP nào thường phù hợp?

A. DELETE  
B. GET  
C. PATCH  
D. POST  

**Đáp án:** B. **Giải thích:** GET thường dùng để đọc tài nguyên; DELETE xóa, PATCH cập nhật một phần và POST thường tạo tài nguyên.

### Câu 3
Đâu là cách phù hợp để cấu hình mật khẩu kết nối cơ sở dữ liệu khi triển khai?

A. Viết trực tiếp vào mã frontend  
B. Đưa vào README để tiện tìm  
C. Cung cấp qua cấu hình môi trường được bảo vệ  
D. Đặt trong tên endpoint công khai  

**Đáp án:** C. **Giải thích:** Biến cấu hình môi trường được bảo vệ giúp tách bí mật khỏi mã; các lựa chọn kia làm lộ thông tin.

### Câu 4
Cần kiểm tra những phần nào trong một dự án CRUD sau triển khai? (chọn nhiều)

A. Tạo, đọc, cập nhật và xóa dữ liệu thử  
B. Chỉ nhìn giao diện có màu sắc đúng  
C. Xác nhận backend nhận được cấu hình cần thiết  
D. Bỏ qua log vì trang đã mở  

**Đáp án:** A, C. **Giải thích:** Kiểm tra toàn bộ CRUD và cấu hình backend giúp xác minh chức năng; giao diện đẹp không chứng minh dữ liệu hoạt động, còn log hữu ích khi chẩn đoán.

### Câu 5
Đúng hay sai: Nếu giao diện tải thành công thì API và cơ sở dữ liệu chắc chắn hoạt động.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giao diện có thể tải độc lập trong khi API hoặc cơ sở dữ liệu gặp lỗi; cần kiểm tra các luồng dữ liệu thực tế.

### Câu 6
Tài liệu README của một dự án web nên giúp người đọc làm được việc gì?

A. Chỉ xem được tên tác giả  
B. Cài đặt, cấu hình, chạy và kiểm tra dự án  
C. Thay thế mọi kiểm thử tự động  
D. Chứa mật khẩu thật để tiện thiết lập  

**Đáp án:** B. **Giải thích:** README hướng dẫn tái tạo và sử dụng dự án; nó không thay thế kiểm thử và không được chứa bí mật thật.

### Câu 7
Vì sao một dự án web nên tách cấu hình môi trường khỏi mã nguồn? **Đáp án:** Mỗi môi trường có thể cần giá trị khác nhau, như địa chỉ cơ sở dữ liệu. Tách cấu hình giúp thay đổi môi trường mà không sửa mã và giảm nguy cơ đưa bí mật vào kho mã.

## 12. Tóm tắt kiến thức
- Ứng dụng tích hợp kết nối giao diện, API backend và cơ sở dữ liệu bằng hợp đồng rõ ràng.
- CRUD bao gồm tạo, đọc, cập nhật và xóa dữ liệu.
- Môi trường triển khai cần cấu hình riêng; bí mật phải được bảo vệ ở phía máy chủ.
- Kiểm tra sau triển khai cần thử luồng thực tế, xem phản hồi và log.
- README ghi cách cài, cấu hình, chạy, dùng API và kiểm tra dự án.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- HTTP Semantics
- Representational State Transfer (REST)
- Twelve-Factor App
- README documentation

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: API, dữ liệu và vận hành ứng dụng](./06-on-tap-api-du-lieu-va-van-hanh-ung-dung.md) để hệ thống hóa các khái niệm và quy trình đã học.
