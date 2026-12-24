---
id: "backend--05"
title: "Công việc backend, nguyên tắc thiết kế và công nghệ phổ biến"
description: "Giải thích được công việc backend, áp dụng nguyên tắc thiết kế cơ bản và nhận diện các nhóm công nghệ thường dùng."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "thiet-ke", "cong-nghe"]
objectives:
  - "Liệt kê và giải thích các nhóm công việc chính của lập trình viên backend."
  - "Phân biệt trách nhiệm frontend và backend trong một luồng đăng nhập."
  - "Vận dụng nguyên tắc phân lớp, validation, bảo mật và xử lý lỗi vào tình huống cụ thể."
  - "Phân loại một số ngôn ngữ, framework và database backend phổ biến."
prerequisites:
  - "Nguyên tắc hoạt động, phân lớp và luồng tạo đơn hàng"
assessment: true
---

# Công việc backend, nguyên tắc thiết kế và công nghệ phổ biến
> [!SUMMARY] Tóm tắt nhanh
> Backend vừa xử lý nghiệp vụ, dữ liệu và bảo mật, vừa phối hợp với frontend qua API. Bài này giúp bạn biết công việc backend gồm những gì, cách tổ chức để dễ sửa và cách chọn đúng nhóm công nghệ.

## 1. Tổng quan
Ở bài trước, bạn đã theo dõi cách các lớp phối hợp trong luồng tạo đơn hàng. Bài này mở rộng góc nhìn từ một luồng cụ thể sang công việc thường ngày của lập trình viên backend. Một ứng dụng không chỉ cần nhận và lưu dữ liệu; nó còn phải kiểm tra, bảo vệ, quyết định và phản hồi nhất quán. Vì vậy, thiết kế rõ trách nhiệm và chọn công nghệ phù hợp giúp hệ thống an toàn, dễ bảo trì khi có thêm tính năng.

## 2. Mục tiêu học tập
- [ ] Liệt kê và giải thích các nhóm công việc chính của lập trình viên backend.
- [ ] Phân biệt trách nhiệm frontend và backend trong một luồng đăng nhập.
- [ ] Vận dụng nguyên tắc phân lớp, validation, bảo mật và xử lý lỗi vào tình huống cụ thể.
- [ ] Phân loại một số ngôn ngữ, framework và database backend phổ biến.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Nguyên tắc hoạt động, phân lớp và luồng tạo đơn hàng](./04-nguyen-tac-hoat-dong-phan-lop-va-luong-tao-don-hang.md). Hãy nhớ **request** là yêu cầu client gửi tới server, còn **response** là kết quả server trả về. **Database** là nơi ứng dụng lưu và truy vấn dữ liệu có tổ chức.

## 4. Thử đoán trước
1. Nếu giao diện đã kiểm tra email, backend có cần kiểm tra lại không? Vì sao?
2. Khi người dùng bấm đăng nhập, phần nào hiển thị form và phần nào xác minh tài khoản?
3. Nếu mọi xử lý và truy vấn dữ liệu nằm trong một hàm lớn, việc thêm tính năng có thể khó ở điểm nào?

## 5. Kiến thức cốt lõi

### 5.1. Các nhóm việc của backend
Lập trình viên backend thường thiết kế **API** (giao diện lập trình ứng dụng) cho đăng nhập, đăng ký, lấy sản phẩm hay tạo đơn hàng. API quy định client có thể yêu cầu điều gì và nhận dữ liệu theo cách nào.

Họ làm việc với database: tạo bảng, viết và tối ưu truy vấn, thiết kế quan hệ dữ liệu. Họ cũng xây dựng **business logic** (logic nghiệp vụ), chẳng hạn tính tổng đơn hàng, quản lý quyền truy cập, xử lý thanh toán và gửi email xác nhận.

Một nhóm việc khác là bảo mật: băm mật khẩu, xác thực token, kiểm tra quyền quản trị và ngăn truy cập trái phép. Cuối cùng, họ cải thiện hiệu năng bằng cách giảm thời gian phản hồi, dùng cache khi phù hợp, tối ưu truy vấn và xử lý nhiều request đồng thời. Cache có thể giảm việc đọc lặp lại, nhưng dữ liệu lưu trong cache cần được làm mới hoặc hết hạn đúng lúc.

### 5.2. Frontend và backend phối hợp
**Frontend** (phần giao diện phía người dùng) xử lý giao diện, nút bấm, form, danh sách hiển thị và trải nghiệm người dùng. Trang đăng nhập, giỏ hàng và hồ sơ cá nhân là ví dụ. **Backend** (phần xử lý phía máy chủ) kiểm tra tài khoản, lưu thông tin, truy vấn dữ liệu, phân quyền và tính toán nghiệp vụ.

```mermaid
flowchart LR
A["Người dùng nhập thông tin"] --> B["Frontend gửi request"]
B --> C["Backend kiểm tra và xử lý"]
C --> D["Database đọc dữ liệu nếu cần"]
D --> C
C --> E["Backend trả response"]
E --> F["Frontend hiển thị kết quả"]
```

Khi đăng nhập, frontend lấy email và mật khẩu rồi gửi request. Backend kiểm tra dữ liệu, tìm người dùng, so sánh mật khẩu với giá trị băm đã lưu, tạo token nếu hợp lệ và trả kết quả. Frontend nhận kết quả để hiển thị thông báo hoặc chuyển trang. Frontend không nên kết nối thẳng tới database.

### 5.3. Nguyên tắc thiết kế
**Separation of concerns** (phân tách trách nhiệm) nghĩa là mỗi phần tập trung vào một nhiệm vụ. Trong cách tổ chức phổ biến, router định tuyến request, controller nhận request và định dạng response, service xử lý logic, repository thao tác database. Tách lớp không bắt buộc dự án nhỏ phải có thật nhiều tệp; mục tiêu là tránh để một nơi vừa định tuyến, vừa quyết định nghiệp vụ, vừa truy vấn dữ liệu.

**Validation** (kiểm tra dữ liệu đầu vào) là kiểm tra dữ liệu có đủ và đúng điều kiện trước khi sử dụng. Ví dụ: email có định dạng hợp lý không, mật khẩu có đạt yêu cầu tối thiểu không, số lượng có phải số dương không. Dữ liệu từ client luôn có thể bị sửa, nên kiểm tra ở giao diện chỉ hỗ trợ trải nghiệm, không thay thế kiểm tra ở backend.

Bảo vệ dữ liệu nhạy cảm bằng cách không lưu mật khẩu dạng văn bản thường, không trả dữ liệu quá nhạy cảm, không để lộ chi tiết câu lệnh SQL trong phản hồi và không ghi secret key trực tiếp trong mã nguồn. Mật khẩu nên được băm bằng thuật toán phù hợp cho mật khẩu; băm không đồng nghĩa với mã hóa có thể giải ngược.

### 5.4. Lỗi, khả năng bảo trì và nhóm công nghệ
Backend cần trả lỗi phù hợp. **HTTP status code** (mã trạng thái HTTP) thường gặp gồm 400 khi dữ liệu đầu vào sai, 401 khi chưa xác thực, 403 khi đã nhận diện nhưng không có quyền, 404 khi không tìm thấy tài nguyên và 500 khi có lỗi phía server. Phản hồi cho client nên hữu ích nhưng không tiết lộ bí mật hoặc chi tiết nội bộ.

Code dễ đọc, dễ sửa, dễ thêm tính năng và dễ kiểm thử sẽ giúp dự án thích ứng khi lớn lên. Công nghệ backend có thể nhìn theo ba nhóm:

| Nhóm | Ví dụ | Vai trò |
|---|---|---|
| Ngôn ngữ | JavaScript với Node.js, Python, Java, PHP, C#, Go | Viết logic ứng dụng phía server |
| Framework | Express.js, NestJS, Django, Flask, Spring Boot, Laravel, ASP.NET Core | Cung cấp cấu trúc và công cụ xây ứng dụng |
| Database | MySQL, PostgreSQL, MongoDB, Redis | Lưu trữ hoặc hỗ trợ truy xuất dữ liệu |

Các lựa chọn trong cùng nhóm không giống hệt nhau; nhu cầu dữ liệu và hệ sinh thái dự án ảnh hưởng đến lựa chọn. Redis thường được dùng như kho dữ liệu trong bộ nhớ, chẳng hạn cho cache hoặc dữ liệu cần truy cập nhanh; không nên mặc định mọi database có cùng mô hình lưu trữ.

## 6. Giải thích chi tiết
Tách lớp làm rõ nơi cần sửa khi yêu cầu thay đổi. Nếu quy tắc tính phí thay đổi, service là nơi thích hợp để cập nhật nghiệp vụ; nếu cách lưu dữ liệu đổi, repository giúp giới hạn phần cần chỉnh. Tuy vậy, chia quá vụn cũng làm người mới khó lần theo luồng. Hãy bắt đầu bằng ranh giới trách nhiệm dễ giải thích, rồi tách thêm khi mã thực sự phức tạp.

Luồng đăng nhập minh họa rằng frontend và backend có thể cùng kiểm tra dữ liệu nhưng vì mục đích khác nhau. Frontend báo sớm lỗi nhập liệu để người dùng sửa thuận tiện. Backend phải tự kiểm tra vì request có thể được gửi từ công cụ khác, bỏ qua giao diện. Backend cũng phải xác minh danh tính và quyền trước khi trả dữ liệu hoặc cho phép hành động.

> [!TIP] Mẹo
> Với mỗi endpoint, hãy hỏi: dữ liệu nào đi vào, quy tắc nào cần kiểm tra, ai được phép thực hiện, dữ liệu nào được trả ra và lỗi nào có thể xảy ra.

> [!WARNING] Cảnh báo
> Không trả mật khẩu, secret key hay thông tin nội bộ trong response hoặc log công khai. Lỗi 500 nên có mã tham chiếu hoặc thông báo chung cho client; chi tiết phục vụ chẩn đoán cần được kiểm soát ở phía server.

Mã trạng thái giúp client hiểu loại kết quả, nhưng không tự giải quyết lỗi. Chẳng hạn 401 không có nghĩa là dữ liệu sai định dạng; nó biểu thị thiếu thông tin xác thực hợp lệ. 403 thể hiện người gọi không có quyền với hành động hoặc tài nguyên. Thiết kế lỗi nhất quán giúp frontend xử lý thông báo và điều hướng đúng.

Hiệu năng cũng là một phần của công việc backend, nhưng tối ưu cần dựa trên điểm nghẽn quan sát được. Cache có thể giảm truy vấn lặp, song dữ liệu cũ trong cache gây kết quả sai. Truy vấn tốt và xử lý đồng thời phù hợp quan trọng hơn việc thêm cache ở mọi nơi. Không có một framework hay database tốt nhất cho mọi bài toán.

> [!NOTE] Ghi chú
> Token chứng minh hoặc mang thông tin xác thực theo cơ chế của hệ thống; việc tạo token không tự động cấp mọi quyền. Backend vẫn phải kiểm tra quyền cho từng hành động cần bảo vệ.

## 7. Ví dụ minh họa
Giả sử một website blog cho phép tạo và sửa bài viết. Ta có thể lần lượt xác định việc backend cần làm và lý do:

1. **Đăng ký:** nhận username, email, password; kiểm tra trường bắt buộc và định dạng; băm mật khẩu rồi lưu dữ liệu. Băm giúp không lưu mật khẩu ở dạng có thể đọc trực tiếp.
2. **Đăng nhập:** kiểm tra email và mật khẩu, tìm tài khoản và so sánh mật khẩu gửi lên với bản băm. Nếu hợp lệ, tạo token theo cơ chế đã chọn và trả token về client.
3. **Tạo bài:** chỉ cho người đã xác thực tạo bài. Backend kiểm tra nội dung hợp lệ, gắn bài viết với tác giả hiện tại rồi lưu vào database.
4. **Sửa bài:** kiểm tra người yêu cầu là tác giả hoặc admin. Nếu không có quyền, trả lỗi phù hợp; nếu có, cập nhật dữ liệu.
5. **Xem danh sách:** truy vấn các bài cần hiển thị và trả dữ liệu phù hợp cho frontend, không đưa trường nội bộ không cần thiết.

Ở từng bước, backend kiểm tra dữ liệu, bảo vệ quyền, quyết định hành động và điều phối lưu trữ. Nó không chỉ “lưu dữ liệu”.

## 8. Thực hành
Thiết kế luồng cho API tạo đơn hàng. Viết ngắn gọn các đầu vào, kiểm tra, trách nhiệm từng lớp, quyền cần xác minh và phản hồi có thể trả về. Sau đó tự đối chiếu:

- [ ] Nêu được dữ liệu cần nhận, ví dụ sản phẩm và số lượng.
- [ ] Nêu cách kiểm tra dữ liệu thiếu hoặc số lượng không dương.
- [ ] Phân công router, controller, service và repository.
- [ ] Nêu được vì sao cần xác thực người dùng và kiểm tra quyền phù hợp.
- [ ] Chọn mã trạng thái hợp lý cho dữ liệu sai, chưa đăng nhập, không có quyền và lỗi server.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm: router nối endpoint tới controller; controller đọc request và gọi service; service kiểm tra quy tắc đơn hàng, xác thực quyền và quyết định tổng tiền; repository đọc sản phẩm và lưu đơn. Dữ liệu thiếu hoặc số lượng không dương có thể trả 400. Chưa đăng nhập có thể trả 401, không đủ quyền trả 403, còn lỗi bất ngờ phía server trả 500 với thông báo an toàn. Cần kiểm tra giá và tồn kho ở phía server thay vì tin dữ liệu giá do client gửi.
</details>

## 9. Những lỗi thường gặp
- **Nhầm frontend validation với backend validation** — frontend giúp nhập liệu thuận tiện; backend phải kiểm tra lại trước khi tin và xử lý dữ liệu.
- **Nhầm xác thực với phân quyền** — xác thực xác định người dùng là ai; phân quyền quyết định họ được làm gì.
- **Nhầm băm mật khẩu với mã hóa mật khẩu** — băm phù hợp để kiểm tra mật khẩu mà không cần khôi phục bản rõ; mã hóa được thiết kế để giải mã khi có khóa.
- **Nhầm 401 với 403** — 401 là chưa có xác thực hợp lệ; 403 là đã xác thực nhưng thiếu quyền.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả các nhóm việc chính của lập trình viên backend bằng một ví dụ ứng dụng.
2. Hãy giải thích vì sao frontend không nên truy cập trực tiếp database.
3. Hãy mô tả request đăng nhập đi qua frontend, backend và database như thế nào.
4. Hãy nêu cách bạn phân biệt ngôn ngữ, framework và database, kèm mỗi nhóm một ví dụ.

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào thường chịu trách nhiệm kiểm tra quy tắc nghiệp vụ khi tạo đơn hàng?

A. Service xử lý logic nghiệp vụ  
B. Router chọn đường dẫn request  
C. Frontend vẽ nút xác nhận đơn  
D. Database tự quyết định quyền admin  

**Đáp án:** A. **Giải thích:** Service thường xử lý quy tắc nghiệp vụ; router định tuyến, frontend trình bày giao diện, còn database không tự thay thế logic phân quyền ứng dụng.

### Câu 2
Trong luồng đăng nhập, việc nào thuộc trách nhiệm frontend?

A. Lưu mật khẩu dạng văn bản thường vào database  
B. Hiển thị form và gửi thông tin đăng nhập tới backend  
C. Cấp quyền admin cho tài khoản mới  
D. Tự truy vấn bảng người dùng trên server database  

**Đáp án:** B. **Giải thích:** Frontend hiển thị form, gửi request và trình bày kết quả. Backend xác minh tài khoản; frontend không nên truy cập thẳng database hay tự quyết định quyền.

### Câu 3
Những việc nào là nguyên tắc backend phù hợp? (chọn nhiều)

A. Kiểm tra dữ liệu đầu vào ở backend  
B. Trả secret key trong response để client dễ cấu hình  
C. Tách trách nhiệm giữa xử lý nghiệp vụ và truy cập dữ liệu  
D. Lưu mật khẩu dưới dạng có thể đọc để tiện hỗ trợ  

**Đáp án:** A, C. **Giải thích:** Backend cần kiểm tra dữ liệu và phân tách trách nhiệm. Secret key không được công khai; mật khẩu không nên lưu ở dạng văn bản thường.

### Câu 4
Một người dùng đã đăng nhập nhưng không được phép sửa bài của người khác. Mã trạng thái nào phù hợp nhất?

A. 400 Bad Request  
B. 401 Unauthorized  
C. 403 Forbidden  
D. 404 Not Found  

**Đáp án:** C. **Giải thích:** Người dùng đã xác thực nhưng thiếu quyền, phù hợp với 403. 401 dành cho thiếu xác thực hợp lệ; 400 là dữ liệu sai và 404 là không tìm thấy tài nguyên.

### Câu 5
Đúng hay sai: Nếu frontend đã kiểm tra email đúng định dạng thì backend có thể tin mọi request và bỏ qua validation.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Client có thể gửi request không qua giao diện hoặc bị chỉnh sửa, nên backend vẫn phải kiểm tra dữ liệu đầu vào.

### Câu 6
Cặp nào gồm một framework backend và một database?

A. Java và Go  
B. Express.js và PostgreSQL  
C. Django và Spring Boot  
D. MongoDB và Redis  

**Đáp án:** B. **Giải thích:** Express.js là framework và PostgreSQL là database. Java, Go là ngôn ngữ; Django và Spring Boot đều là framework; MongoDB và Redis đều là hệ quản trị/kho dữ liệu.

### Câu 7
Vì sao backend không chỉ có nhiệm vụ lưu dữ liệu? Nêu ít nhất hai trách nhiệm khác.

**Đáp án:** Backend còn kiểm tra dữ liệu, bảo vệ thông tin và quyền truy cập, xử lý logic nghiệp vụ, điều phối các thành phần và phản hồi lỗi phù hợp. Ví dụ, trước khi lưu bài viết, backend cần xác minh người dùng có quyền tạo bài hay không.

## 12. Tóm tắt kiến thức
- Backend thiết kế API, làm việc với database, xử lý nghiệp vụ, bảo mật và cải thiện hiệu năng.
- Frontend đảm nhiệm giao diện và trải nghiệm; backend xác minh, phân quyền, truy vấn và xử lý nghiệp vụ.
- Tách trách nhiệm, validation, bảo vệ dữ liệu và xử lý lỗi giúp hệ thống dễ bảo trì hơn.
- Ngôn ngữ, framework và database là các nhóm công nghệ khác nhau; lựa chọn phụ thuộc bài toán.
- Backend là bộ não và bộ phận vận hành phía sau: không hiện ra trước người dùng nhưng quyết định ứng dụng chạy đúng, an toàn và hiệu quả.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: HTTP Semantics; OWASP Cheat Sheet Series; Separation of Concerns; Password Hashing.

## 14. Bài học tiếp theo
Tiếp tục với [Nền tảng lập trình bằng ngôn ngữ backend](./06-nen-tang-lap-trinh-bang-ngon-ngu-backend.md) để làm quen với những khái niệm lập trình cần thiết trước khi xây dựng ứng dụng backend.
