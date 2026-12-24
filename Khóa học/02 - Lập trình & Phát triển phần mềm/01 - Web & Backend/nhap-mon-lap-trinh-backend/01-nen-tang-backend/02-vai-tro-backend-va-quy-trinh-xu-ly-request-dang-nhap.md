---
id: "backend--02"
title: "Vai trò backend và quy trình xử lý request đăng nhập"
description: "Giải thích vai trò của backend và mô tả được cách một request đăng nhập đi từ giao diện đến phản hồi."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "authentication", "request-response"]
objectives:
  - "Giải thích các vai trò chính của backend trong một ứng dụng web."
  - "Mô tả đúng thứ tự xử lý một request đăng nhập."
  - "Phân biệt kiểm tra dữ liệu đầu vào, xác thực mật khẩu và trả kết quả."
  - "Vận dụng luồng xử lý để nhận diện trách nhiệm của frontend, backend và database."
prerequisites:
  - "Backend Development là gì và đảm nhiệm việc gì"
assessment: true
---

# Vai trò backend và quy trình xử lý request đăng nhập
> [!SUMMARY] Tóm tắt nhanh
> Backend xử lý quy tắc nghiệp vụ, dữ liệu và các kiểm tra bảo mật ở phía máy chủ. Qua luồng đăng nhập, bạn sẽ thấy request được kiểm tra, đối chiếu với dữ liệu và chuyển thành response như thế nào.

## 1. Tổng quan
Một giao diện đăng nhập chỉ thu thập email và mật khẩu; nó không thể tự quyết định an toàn rằng tài khoản có hợp lệ hay bị khóa. Backend đảm nhiệm việc áp dụng quy tắc đó, truy xuất dữ liệu cần thiết và trả kết quả cho giao diện. Bài này nối khái niệm backend với một luồng cụ thể: đăng nhập. Trong khóa học, đây là bước chuẩn bị để tìm hiểu rõ hơn về server, API, database, authentication và authorization.

## 2. Mục tiêu học tập
- [ ] Giải thích các vai trò chính của backend trong một ứng dụng web.
- [ ] Mô tả đúng thứ tự xử lý một request đăng nhập.
- [ ] Phân biệt kiểm tra dữ liệu đầu vào, xác thực mật khẩu và trả kết quả.
- [ ] Vận dụng luồng xử lý để nhận diện trách nhiệm của frontend, backend và database.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Backend Development là gì và đảm nhiệm việc gì](./01-backend-development-la-gi-va-dam-nhiem-viec-gi.md) trước. Hãy nhớ rằng frontend là phần người dùng tương tác, còn backend xử lý ở phía máy chủ. **Request** là yêu cầu được gửi đi; **response** là phản hồi được gửi về.

## 4. Thử đoán trước
1. Vì sao giao diện không nên tự xác nhận mật khẩu đăng nhập?
2. Backend cần kiểm tra gì trước khi tìm tài khoản trong database?
3. Nếu email hoặc mật khẩu sai, response nên tiết lộ chính xác thông tin nào?

## 5. Kiến thức cốt lõi

### 5.1. Xử lý logic nghiệp vụ
**Business logic** (logic nghiệp vụ) là tập hợp quy tắc và điều kiện quyết định ứng dụng được phép làm gì. Với đăng nhập, backend có thể kiểm tra email có tồn tại, mật khẩu có khớp và tài khoản có bị khóa không. Với đặt hàng, backend kiểm tra sản phẩm còn hàng, số lượng hợp lệ, người dùng đã đăng nhập và thanh toán thành công hay chưa. Các kiểm tra này không chỉ là thao tác hiển thị; chúng quyết định kết quả nghiệp vụ.

### 5.2. Lưu trữ và truy xuất dữ liệu
Backend làm việc với **database** (cơ sở dữ liệu) để lưu thông tin người dùng, bài viết, sản phẩm và đơn hàng, cũng như truy xuất chúng khi cần. Khi đăng ký, backend nhận họ tên, email và mật khẩu, rồi lưu dữ liệu phù hợp. Khi người dùng đăng nhập lại, backend tìm hồ sơ theo email để thực hiện kiểm tra. Mật khẩu cần được lưu dưới dạng hash an toàn thay vì chuỗi nguyên bản.

### 5.3. Bảo mật và ranh giới giữa các thành phần
Backend có trách nhiệm lớn về bảo mật: hạn chế người lạ xem dữ liệu riêng tư, kiểm tra token, phân quyền admin và user, và ngăn truy cập trái phép. Việc lưu mật khẩu an toàn thường được gọi phổ biến là băm mật khẩu, không phải mã hóa có thể giải ngược.

Frontend thường không truy cập trực tiếp database. Thay vào đó, frontend gửi request đến backend; backend áp dụng quy tắc, lấy dữ liệu từ database nếu cần, rồi trả response. Cách này giúp tập trung quyền truy cập và kiểm soát, đồng thời dễ bảo trì hơn. Backend thiết kế kém có thể khiến dữ liệu bị lộ hoặc bị sửa sai.

### 5.4. Luồng xử lý tổng quát
**Validation** (kiểm tra tính hợp lệ) giúp phát hiện dữ liệu sai định dạng hoặc thiếu trước khi xử lý sâu hơn. Luồng thường gặp là:

```mermaid
flowchart TD
A["Người dùng thao tác"] --> B["Frontend gửi request"]
B --> C["Backend nhận và kiểm tra"]
C --> D["Xử lý logic nghiệp vụ"]
D --> E["Truy cập database nếu cần"]
E --> F["Tạo response"]
F --> G["Frontend hiển thị kết quả"]
```

Không phải request nào cũng cần database, nhưng backend vẫn phải kiểm tra và tạo phản hồi phù hợp.

### 5.5. Đăng nhập từng bước
Giả sử người dùng nhập email `an@gmail.com` và mật khẩu `123456`. Frontend gửi request ví dụ `POST /login` với dữ liệu JSON gồm hai trường `email` và `password`. Backend nhận request, kiểm tra email đúng định dạng và mật khẩu không để trống, rồi truy vấn database để tìm người dùng có email đó.

Backend không so sánh mật khẩu thô theo cách đơn giản. Nó lấy hash đã lưu và dùng thuật toán kiểm tra hash để xác định mật khẩu nhập vào có khớp hay không. Nếu hợp lệ, backend trả thông báo đăng nhập thành công và có thể cấp token, chẳng hạn giá trị minh họa `abc123xyz`. Nếu không hợp lệ, backend trả thông báo chung như “Email hoặc mật khẩu không đúng”.

## 6. Giải thích chi tiết

### Vì sao backend là nơi kiểm tra?
Trình duyệt và mã frontend chạy trên thiết bị người dùng. Người dùng có thể thay đổi dữ liệu gửi đi hoặc giao diện hiển thị, vì vậy không thể lấy kết quả kiểm tra ở giao diện làm bằng chứng bảo mật. Backend có thể kiểm tra lại request và chỉ trả dữ liệu mà người dùng được phép nhận.

### Kiểm tra đầu vào khác kiểm tra mật khẩu
Kiểm tra email có hình thức hợp lệ và mật khẩu có bị bỏ trống là kiểm tra dữ liệu đầu vào. Nó chưa chứng minh người dùng là chủ tài khoản. Việc xác thực cần tra tài khoản và kiểm tra mật khẩu với hash đã lưu. Sau đó, backend còn có thể kiểm tra trạng thái tài khoản như bị khóa hay không.

> [!TIP] Kiểm tra theo lớp
> Khi đọc một luồng đăng nhập, hãy hỏi lần lượt: dữ liệu có đủ và đúng dạng không, tài khoản có tồn tại không, thông tin xác thực có khớp không, rồi tài khoản có được phép tiếp tục không.

> [!WARNING] Không lưu mật khẩu thô
> Database không nên lưu mật khẩu nguyên bản. Khi người dùng đăng nhập, hệ thống dùng cơ chế kiểm tra hash phù hợp; không giải mã một mật khẩu đã băm để so sánh.

> [!NOTE] Thông báo lỗi
> Thông báo chung khi thông tin đăng nhập sai có thể giảm việc tiết lộ email nào đã đăng ký. Token cũng cần được bảo vệ khi truyền và lưu; token không thay thế việc kiểm tra quyền truy cập ở các request sau.

## 7. Ví dụ minh họa
Giả sử An gửi email `an@gmail.com` cùng mật khẩu `123456` qua form đăng nhập.

1. Frontend gửi `POST /login` và phần thân request có hai trường email, password. Frontend chỉ chuyển dữ liệu đi, chưa kết luận đăng nhập thành công.
2. Backend kiểm tra email có định dạng phù hợp và password không rỗng. Nếu sai, backend có thể trả lỗi dữ liệu đầu vào mà không truy vấn database.
3. Nếu dữ liệu hợp lệ, backend tìm hồ sơ theo email. Nếu không tìm thấy, backend trả thông báo đăng nhập thất bại.
4. Nếu tìm thấy, backend dùng thuật toán kiểm tra hash để đối chiếu mật khẩu nhập với hash đã lưu. Cách này không cần lưu hoặc so sánh mật khẩu thô.
5. Backend kiểm tra thêm trạng thái tài khoản, chẳng hạn tài khoản có bị khóa không. Nếu đủ điều kiện, backend trả thông báo thành công và token để request tiếp theo có thể chứng minh phiên đăng nhập theo cơ chế của ứng dụng.
6. Frontend nhận response và hiển thị kết quả. Việc hiển thị không thay đổi sự thật do backend quyết định.

## 8. Thực hành
Với tình huống đăng nhập bằng email và mật khẩu, hãy tự sắp xếp và giải thích các bước sau: nhận request, kiểm tra đầu vào, truy vấn database, kiểm tra hash, kiểm tra trạng thái tài khoản, tạo response, hiển thị kết quả.

- [ ] Viết đúng thứ tự các bước.
- [ ] Ghi rõ bước nào thuộc frontend và bước nào thuộc backend.
- [ ] Nêu một lý do không lưu mật khẩu thô.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>Frontend gửi request. Backend nhận và kiểm tra đầu vào; nếu hợp lệ thì truy vấn database, kiểm tra mật khẩu với hash, kiểm tra trạng thái tài khoản, rồi tạo response. Frontend hiển thị response. Mật khẩu thô không nên được lưu vì nếu database bị lộ, kẻ khác có thể đọc trực tiếp mật khẩu của người dùng.</p>
</details>

## 9. Những lỗi thường gặp
- **Nhầm kiểm tra định dạng với xác thực** — email đúng dạng chưa chứng minh tài khoản tồn tại hoặc mật khẩu khớp.
- **Nhầm băm với mã hóa** — mật khẩu băm được kiểm tra bằng thuật toán phù hợp, không giải mã ngược như dữ liệu mã hóa thông thường.
- **Nhầm frontend với nơi lưu dữ liệu** — frontend gửi request; backend kiểm soát truy cập database.
- **Nhầm token với quyền mặc định** — có token không đồng nghĩa được phép thực hiện mọi thao tác; backend vẫn cần kiểm tra quyền.

## 10. Giải thích bằng lời của bạn
1. Backend chịu trách nhiệm gì trong một ứng dụng web?
2. Vì sao frontend thường gửi request qua backend thay vì kết nối database trực tiếp?
3. Khác nhau thế nào giữa kiểm tra đầu vào và kiểm tra mật khẩu?
4. Hãy mô tả luồng đăng nhập từ lúc gửi form đến lúc hiển thị kết quả.

## 11. Câu hỏi ôn tập

### Câu 1
Trong một ứng dụng web, thành phần nào thường áp dụng quy tắc nghiệp vụ đăng nhập?

A. Backend xử lý ở phía máy chủ  
B. Database tự quyết định giao diện đăng nhập  
C. Trình duyệt tự xác nhận tài khoản  
D. CSS kiểm tra quyền người dùng  

**Đáp án:** A. **Giải thích:** Backend áp dụng quy tắc phía máy chủ; database lưu và truy xuất dữ liệu, còn trình duyệt và CSS không thể thay thế kiểm tra đó.

### Câu 2
Bước nào phù hợp ngay sau khi backend nhận request đăng nhập?

A. Cấp token trước khi đọc dữ liệu  
B. Kiểm tra dữ liệu đầu vào  
C. Hiển thị thông báo trong trình duyệt  
D. Ghi mật khẩu nguyên bản vào database  

**Đáp án:** B. **Giải thích:** Backend nên xác nhận dữ liệu đủ và đúng dạng trước khi xử lý tiếp; các lựa chọn còn lại không phải bước phù hợp.

### Câu 3
Khi người dùng đăng nhập, cách xử lý mật khẩu nào phù hợp?

A. Lưu mật khẩu nguyên bản để đối chiếu  
B. Gửi mật khẩu cho database tự giải mã  
C. So sánh với hash đã lưu bằng thuật toán kiểm tra hash  
D. Bỏ qua kiểm tra nếu email đúng định dạng  

**Đáp án:** C. **Giải thích:** Hệ thống kiểm tra mật khẩu nhập vào với hash đã lưu; định dạng email không xác nhận danh tính.

### Câu 4
Đúng hay sai: Frontend thường gửi request đăng nhập trực tiếp đến database để backend khỏi xử lý.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Frontend thường gửi request đến backend để backend kiểm soát quy tắc và truy cập database.

### Câu 5
Những việc nào thuộc vai trò thường gặp của backend? (chọn nhiều)

A. Áp dụng quy tắc kiểm tra tồn kho khi đặt hàng  
B. Lưu và truy xuất thông tin đơn hàng qua database  
C. Chọn màu nút bấm bằng CSS  
D. Kiểm tra token và hạn chế truy cập trái phép  

**Đáp án:** A, B, D. **Giải thích:** Backend xử lý logic nghiệp vụ, dữ liệu và bảo mật; chọn màu nút là công việc trình bày giao diện.

### Câu 6
Đúng hay sai: Nếu đăng nhập thành công, backend có thể trả thông báo và token cho frontend.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Backend có thể tạo response thành công kèm token; cách dùng token phụ thuộc thiết kế ứng dụng.

### Câu 7
Hãy nêu thứ tự cơ bản của luồng xử lý đăng nhập và giải thích vì sao frontend không nên tự quyết định kết quả xác thực.

**Đáp án:** Frontend gửi request; backend kiểm tra đầu vào, truy vấn database, kiểm tra mật khẩu với hash và trạng thái tài khoản, rồi tạo response để frontend hiển thị. Frontend chạy trên thiết bị người dùng nên kết quả do nó tự đưa ra có thể bị thay đổi và không đủ tin cậy cho bảo mật.

## 12. Tóm tắt kiến thức
- Backend xử lý logic nghiệp vụ, dữ liệu và nhiều kiểm tra bảo mật quan trọng.
- Frontend thường gửi request đến backend; backend truy cập database khi cần và trả response.
- Đăng nhập gồm kiểm tra đầu vào, tìm tài khoản, kiểm tra mật khẩu với hash và xét trạng thái tài khoản.
- Mật khẩu không nên được lưu dưới dạng nguyên bản.
- Response có thể chứa thông báo và token; frontend hiển thị kết quả nhận được.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- HTTP request và response
- OWASP Authentication Cheat Sheet
- Password hashing

## 14. Bài học tiếp theo
Đọc [Server, API, database, authentication và authorization](./03-server-api-database-authentication-va-authorization.md) để phân biệt rõ các khái niệm và vai trò thành phần vừa xuất hiện trong luồng đăng nhập.
