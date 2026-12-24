---
id: "webdev--36"
title: "Xác thực, phân quyền và bảo mật web"
description: "Giải thích cách xác minh người dùng, kiểm soát quyền và giảm các rủi ro bảo mật phổ biến trong ứng dụng web."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "bao-mat", "xac-thuc"]
objectives:
  - "Giải thích sự khác nhau giữa xác thực và phân quyền."
  - "So sánh session, cookie và token trong luồng đăng nhập."
  - "Nhận diện cách giảm rủi ro từ XSS, CSRF và SQL injection."
  - "Vận dụng nguyên tắc quản lý bí mật, HTTPS và tối thiểu hóa dữ liệu."
prerequisites:
  - "Cơ sở dữ liệu và truy cập dữ liệu"
assessment: true
---

# Xác thực, phân quyền và bảo mật web
> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách ứng dụng biết ai đang sử dụng, quyết định họ được làm gì và bảo vệ dữ liệu trong quá trình trao đổi.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ứng dụng web thường lưu dữ liệu cá nhân và cung cấp các thao tác có mức độ nhạy cảm khác nhau. Vì vậy, máy chủ cần xác minh danh tính, kiểm tra quyền cho từng hành động và bảo vệ dữ liệu trước các đầu vào hoặc yêu cầu không đáng tin. Các cơ chế này gắn với API và cơ sở dữ liệu đã học trong [Cơ sở dữ liệu và truy cập dữ liệu](./02-co-so-du-lieu-va-truy-cap-du-lieu.md). Bài này tập trung vào nguyên tắc bền vững, không phụ thuộc vào một framework cụ thể.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa xác thực và phân quyền.
- [ ] So sánh session, cookie và token trong luồng đăng nhập.
- [ ] Nhận diện cách giảm rủi ro từ XSS, CSRF và SQL injection.
- [ ] Vận dụng nguyên tắc quản lý bí mật, HTTPS và tối thiểu hóa dữ liệu.

## 3. Kiến thức cần chuẩn bị
Nên nắm các khái niệm request, response, API, bảng dữ liệu và truy vấn trong [Cơ sở dữ liệu và truy cập dữ liệu](./02-co-so-du-lieu-va-truy-cap-du-lieu.md). Hãy nhớ rằng frontend có thể gửi yêu cầu, nhưng backend mới là nơi phải kiểm tra dữ liệu và quyết định có thực hiện thao tác hay không.

## 4. Thử đoán trước
1. Một người đã đăng nhập có mặc nhiên được xem hồ sơ của mọi người không?
2. Nếu trình duyệt gửi cookie tự động, trang web có thể bị lợi dụng theo cách nào?
3. Vì sao không nên lưu mật khẩu gốc trong cơ sở dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Xác thực và phân quyền
**Authentication** (xác thực) trả lời “người dùng là ai?”. Ví dụ, hệ thống kiểm tra thông tin đăng nhập rồi gắn danh tính tài khoản vào phiên làm việc. **Authorization** (phân quyền) trả lời “người này được làm gì trên tài nguyên nào?”. Hai bước khác nhau: đăng nhập thành công không đồng nghĩa có quyền quản trị.

Giả sử một ứng dụng thư viện có người đọc và thủ thư. Cả hai có thể đăng nhập; người đọc xem sách và hồ sơ của mình, còn thủ thư có thể cập nhật tình trạng mượn. Backend phải kiểm tra quyền ở mỗi thao tác, kể cả khi giao diện đã ẩn nút sửa.

### 5.2. Lưu mật khẩu an toàn
Mật khẩu không được lưu dạng văn bản gốc hoặc chỉ mã hóa có thể giải ngược. Hệ thống nên dùng **password hashing** (băm mật khẩu) bằng thuật toán chuyên dụng cho mật khẩu như Argon2id, bcrypt hoặc scrypt, kèm **salt** (giá trị ngẫu nhiên riêng cho từng mật khẩu). Salt khiến hai mật khẩu giống nhau không nhất thiết tạo ra cùng chuỗi lưu trữ và làm khó việc dùng sẵn bảng băm.

Khi đăng nhập, máy chủ dùng hàm kiểm tra của thư viện để so sánh mật khẩu người dùng nhập với hash đã lưu. Không tự thiết kế thuật toán băm và không dùng hash nhanh thông thường như MD5 hoặc SHA-1 để lưu mật khẩu. Chính sách tham số cần phù hợp với thư viện và môi trường triển khai.

### 5.3. Session, cookie và token
**Session** (phiên) là trạng thái đăng nhập được máy chủ quản lý, thường gắn với một mã phiên khó đoán. **Cookie** (cookie trình duyệt) là dữ liệu nhỏ mà trình duyệt lưu và gửi lại theo quy tắc của nó; cookie thường mang mã session chứ không phải toàn bộ hồ sơ người dùng. Thuộc tính `HttpOnly` ngăn JavaScript đọc cookie, `Secure` giới hạn gửi qua HTTPS, còn `SameSite` giúp kiểm soát gửi cookie trong một số ngữ cảnh liên trang.

**Token** (mã thông báo) là thông tin xác nhận mà client gửi kèm yêu cầu, thường qua header `Authorization`. Token có thể được ký để máy chủ phát hiện chỉnh sửa, nhưng nội dung token thường không bí mật chỉ vì đã ký. Cần đặt hạn dùng, có kế hoạch thu hồi hoặc xoay vòng khi phù hợp, và tránh đưa token vào URL hay nơi dễ bị ghi log.

| Cách lưu trạng thái | Nơi giữ dữ liệu chính | Điểm cần chú ý |
|---|---|---|
| Session | Máy chủ; trình duyệt giữ mã phiên trong cookie | Cần bảo vệ cookie và quản lý vòng đời phiên |
| Cookie | Trình duyệt gửi theo quy tắc cookie | Cần cấu hình thuộc tính bảo vệ phù hợp |
| Token | Client giữ token và gửi trong yêu cầu | Ký không đồng nghĩa mã hóa; cần bảo vệ nơi lưu |

Luồng cơ bản:
```mermaid
flowchart LR
A["Người dùng gửi thông tin đăng nhập"] --> B["Máy chủ kiểm tra mật khẩu"]
B --> C["Tạo session hoặc token"]
C --> D["Client gửi yêu cầu có thông tin xác thực"]
D --> E["Máy chủ kiểm tra danh tính và quyền"]
E --> F["Trả kết quả phù hợp"]
```

### 5.4. Phân quyền theo vai trò
**Role-based access control** (kiểm soát truy cập theo vai trò, RBAC) gán quyền cho vai trò, rồi gán người dùng vào vai trò. Ví dụ, vai trò `reader` có quyền xem sách; `librarian` có quyền cập nhật sách. Cách này dễ quản lý hơn việc gán từng quyền rời rạc cho từng tài khoản, nhưng vai trò không thay thế kiểm tra đối tượng: người đọc vẫn chỉ được sửa tài nguyên thuộc về mình nếu nghiệp vụ cho phép.

Quyền phải được kiểm tra ở backend trên từng endpoint và tài nguyên. Không tin `role` do client tự gửi; lấy thông tin từ danh tính đã được xác thực và dữ liệu có thẩm quyền.

### 5.5. Các rủi ro đầu vào và yêu cầu liên trang
**Cross-origin resource sharing** (chia sẻ tài nguyên khác nguồn, CORS) là cơ chế trình duyệt dựa trên header để quyết định JavaScript từ origin khác có được đọc phản hồi hay không. CORS không phải xác thực và không chặn mọi yêu cầu từ mọi công cụ. Máy chủ nên cho phép đúng origin cần thiết, nhất là khi dùng thông tin xác thực; không coi CORS là hàng rào phân quyền.

**Cross-site request forgery** (giả mạo yêu cầu liên trang, CSRF) lợi dụng việc trình duyệt tự gửi cookie để khiến người dùng đã đăng nhập vô tình gửi yêu cầu có tác động. Có thể giảm rủi ro bằng `SameSite`, token CSRF gắn với phiên, kiểm tra origin phù hợp và yêu cầu xác nhận cho thao tác nhạy cảm. Không dùng thao tác thay đổi dữ liệu qua GET.

**Cross-site scripting** (chèn mã chạy liên trang, XSS) xảy ra khi nội dung không đáng tin được đưa vào trang theo cách khiến mã độc chạy trong trình duyệt. Hãy mã hóa đầu ra theo ngữ cảnh, tránh chèn chuỗi chưa tin vào HTML, dùng API DOM an toàn và làm sạch HTML nếu thật sự cần cho phép định dạng. CSP có thể bổ sung lớp giảm thiểu nhưng không thay cho xử lý đầu ra đúng.

**SQL injection** (chèn SQL) xảy ra khi dữ liệu người dùng bị ghép trực tiếp vào câu truy vấn. Dùng truy vấn tham số hóa hoặc ORM đúng cách để dữ liệu được coi là giá trị, không phải cú pháp SQL. Kiểm tra đầu vào vẫn hữu ích cho quy tắc nghiệp vụ, nhưng không thay thế tham số hóa.

### 5.6. Bí mật, HTTPS và dữ liệu tối thiểu
**Secrets management** (quản lý bí mật) là cách lưu và cấp các giá trị nhạy cảm như khóa ký, mật khẩu cơ sở dữ liệu và token dịch vụ. Không ghi chúng vào mã nguồn, kho Git, frontend bundle hoặc log. Dùng cấu hình môi trường hay kho bí mật phù hợp, giới hạn quyền truy cập, và thay khóa khi bị lộ hoặc không còn cần thiết.

**HTTPS** (HTTP được bảo vệ bằng TLS) mã hóa kết nối và giúp phát hiện sửa đổi trên đường truyền, đồng thời xác thực máy chủ qua chứng chỉ. HTTPS không làm ứng dụng miễn nhiễm với XSS, SQL injection hay phân quyền sai; dữ liệu vẫn cần bảo vệ ở hai đầu.

**Data minimization** (tối thiểu hóa dữ liệu) nghĩa là chỉ thu thập, lưu và chia sẻ dữ liệu cần thiết cho mục đích cụ thể. Ít dữ liệu nhạy cảm hơn thường đồng nghĩa ít thứ cần bảo vệ và ít hậu quả nếu xảy ra sự cố. Xóa hoặc đặt thời hạn lưu khi dữ liệu không còn cần cho nghiệp vụ.

## 6. Giải thích chi tiết
Bảo mật là nhiều lớp kiểm tra nối tiếp. Sau khi xác thực, backend cần kiểm tra quyền, xác thực dữ liệu đầu vào, truy vấn an toàn và chỉ trả trường dữ liệu cần thiết. Nếu một lớp bị cấu hình sai, lớp khác có thể hạn chế tác động nhưng không đảm bảo tuyệt đối.

> [!TIP] Kiểm tra theo hành động
> Với mỗi endpoint, tự hỏi: ai đang gọi, họ được làm gì, trên bản ghi nào, dữ liệu nào được phép nhận và phản hồi cần chứa trường nào?

> [!WARNING] Không tin client
> Ẩn nút quản trị, kiểm tra JavaScript hay gửi `userId` từ giao diện không chứng minh người gọi có quyền. Client có thể bị sửa; máy chủ phải xác minh lại.

Session và token giải quyết việc mang thông tin xác thực giữa các yêu cầu, nhưng có đánh đổi. Cookie tự gửi giúp dùng thuận tiện nhưng làm CSRF cần được cân nhắc. Token do JavaScript quản lý có thể giảm một số kiểu gửi tự động, nhưng nếu bị XSS đánh cắp thì vẫn nguy hiểm. Lựa chọn phụ thuộc kiến trúc, cách lưu, yêu cầu thu hồi và khả năng bảo vệ trình duyệt.

CORS thường bị hiểu nhầm là tường lửa. Nó chủ yếu điều khiển việc mã trong trình duyệt đọc phản hồi khác origin; một số yêu cầu vẫn có thể được gửi. Vì vậy, API phải xác thực và phân quyền độc lập. Tương tự, HTTPS chỉ bảo vệ đường truyền, không sửa lỗi logic trong ứng dụng.

## 7. Ví dụ minh họa
Giả sử CourseFlow có API cho người học cập nhật tên hiển thị của mình. Một yêu cầu có thể chứa `displayName`, còn danh tính phải lấy từ session đã xác thực.

1. Khi đăng ký, backend kiểm tra định dạng đầu vào và băm mật khẩu bằng thư viện chuyên dụng trước khi lưu. Lý do: cơ sở dữ liệu không chứa mật khẩu gốc.
2. Khi đăng nhập, backend xác minh hash rồi tạo session có mã ngẫu nhiên; cookie mang mã đó được cấu hình `HttpOnly`, `Secure` khi chạy HTTPS và `SameSite` phù hợp. Lý do: giảm khả năng đọc cookie bằng script và gửi chéo trang ngoài ý muốn.
3. Khi nhận yêu cầu cập nhật, backend xác minh session rồi lấy ID người dùng từ session, không tin ID do client tự chọn. Lý do: ngăn người dùng giả danh tài khoản khác.
4. Backend kiểm tra quyền cập nhật đúng hồ sơ, xác thực token CSRF nếu luồng cookie cần, rồi lưu bằng truy vấn tham số hóa. Lý do: bảo vệ quyền sở hữu và giảm CSRF, SQL injection.
5. API chỉ trả tên hiển thị và trạng thái cần thiết, không trả hash mật khẩu hay bí mật cấu hình. Lý do: tối thiểu hóa dữ liệu.

## 8. Thực hành
Thiết kế trên giấy luồng bảo vệ cho API `PATCH /profile` để người dùng sửa tên hiển thị của chính họ. Không cần viết ứng dụng hoàn chỉnh.

- [ ] Ghi rõ cách lưu mật khẩu và bước kiểm tra khi đăng nhập.
- [ ] Chọn session-cookie hoặc token, nêu cách bảo vệ thông tin xác thực.
- [ ] Nêu nơi backend xác minh danh tính và quyền sở hữu hồ sơ.
- [ ] Ghi cách giảm CSRF, XSS và SQL injection trong luồng này.
- [ ] Liệt kê bí mật cần bảo vệ và dữ liệu không nên trả về.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Backend băm mật khẩu bằng thuật toán chuyên dụng có salt; khi đăng nhập, dùng hàm xác minh của thư viện. Có thể tạo session và gửi mã phiên qua cookie `HttpOnly`, `Secure` trên HTTPS, `SameSite` thích hợp; nếu dùng cookie, cân nhắc token CSRF. Backend lấy ID từ session, chỉ cho phép cập nhật hồ sơ tương ứng, mã hóa đầu ra khi hiển thị, và dùng truy vấn tham số hóa. Khóa ký, thông tin kết nối cơ sở dữ liệu không được đưa vào client hoặc log; phản hồi chỉ gồm dữ liệu hồ sơ cần thiết.

</details>

## 9. Những lỗi thường gặp
- **Nhầm xác thực với phân quyền** — xác thực biết ai đang gọi; phân quyền quyết định hành động cụ thể có được phép hay không.
- **Nhầm cookie với session** — cookie là cơ chế lưu/gửi ở trình duyệt; session là trạng thái thường do máy chủ quản lý.
- **Nhầm CORS với bảo vệ API** — CORS ảnh hưởng quyền đọc phản hồi trong trình duyệt; API vẫn cần xác thực và phân quyền.
- **Nhầm băm mật khẩu với mã hóa mật khẩu** — băm dùng để xác minh mà không cần khôi phục mật khẩu gốc; mã hóa có thể giải ngược khi có khóa.

## 10. Giải thích bằng lời của bạn
1. Xác thực và phân quyền khác nhau ở câu hỏi nào?
2. Vì sao một cookie session cần thuộc tính bảo vệ?
3. Hãy nêu một cách giảm mỗi rủi ro XSS, CSRF và SQL injection.
4. Tối thiểu hóa dữ liệu giúp giảm gánh nặng bảo mật ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Xác thực trong ứng dụng web chủ yếu trả lời câu hỏi nào?

A. Người dùng là ai?  
B. Bản ghi được lưu ở bảng nào?  
C. Máy chủ đang dùng giao thức nào?  
D. Giao diện có bao nhiêu nút?  

**Đáp án:** A. **Giải thích:** Xác thực xác minh danh tính; các lựa chọn còn lại nói về dữ liệu, giao thức hoặc giao diện.

### Câu 2
Cách nào phù hợp để lưu mật khẩu người dùng?

A. Lưu nguyên văn trong bảng tài khoản để dễ hỗ trợ.  
B. Mã hóa bằng một khóa chung đặt trong frontend.  
C. Băm bằng thuật toán chuyên dụng, có salt riêng.  
D. Dùng MD5 một lần vì chuỗi kết quả ngắn.  

**Đáp án:** C. **Giải thích:** Thuật toán chuyên dụng và salt phù hợp cho lưu mật khẩu; lưu nguyên văn, khóa phía client và hash nhanh yếu đều không an toàn.

### Câu 3
Phát biểu nào mô tả chính xác nhất CORS?

A. CORS xác minh mật khẩu trước khi API đọc dữ liệu.  
B. CORS điều khiển việc JavaScript khác origin đọc phản hồi theo chính sách trình duyệt.  
C. CORS ngăn mọi công cụ gửi yêu cầu đến máy chủ.  
D. CORS thay thế kiểm tra vai trò ở backend.  

**Đáp án:** B. **Giải thích:** CORS là cơ chế trình duyệt liên quan đến truy cập phản hồi khác origin; nó không xác thực, không chặn mọi công cụ và không thay phân quyền.

### Câu 4
Chọn tất cả biện pháp trực tiếp giúp giảm SQL injection trong truy vấn (chọn nhiều).

A. Ghép chuỗi đầu vào vào câu SQL sau khi đổi tên biến.  
B. Dùng ORM đúng cách để giá trị được truyền tách khỏi cú pháp truy vấn.  
C. Bật HTTPS cho kết nối tới API.  
D. Dùng truy vấn tham số hóa để tách giá trị khỏi cú pháp SQL.  

**Đáp án:** B, D. **Giải thích:** ORM dùng đúng cách và truy vấn tham số hóa đều tách giá trị khỏi cú pháp SQL; ghép chuỗi tùy tiện và HTTPS không xử lý cách truy vấn được tạo.

### Câu 5
Đúng hay sai: HTTPS mã hóa đường truyền nhưng tự nó không sửa lỗi XSS hoặc phân quyền sai.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** HTTPS bảo vệ kết nối; lỗi xử lý đầu ra và logic quyền vẫn cần được xử lý riêng.

### Câu 6
Giả sử một trang dùng cookie session và có thao tác xóa hồ sơ qua yêu cầu POST. Vì sao vẫn cần cân nhắc biện pháp chống CSRF?

A. Vì POST luôn bị trình duyệt chặn khi có cookie.  
B. Vì cookie có thể được trình duyệt tự gửi cùng yêu cầu do trang khác khởi tạo.  
C. Vì CSRF chỉ xảy ra khi mật khẩu được lưu nguyên văn.  
D. Vì HTTPS biến mọi yêu cầu thành yêu cầu đáng tin.  

**Đáp án:** B. **Giải thích:** Trình duyệt có thể tự gửi cookie theo quy tắc cookie, nên kẻ tấn công có thể dụ người dùng gửi yêu cầu; POST và HTTPS không tự loại bỏ nguy cơ.

### Câu 7
Nêu ngắn gọn sự khác nhau giữa xác thực và phân quyền, kèm một ví dụ.

**Đáp án:** Xác thực xác minh danh tính, còn phân quyền xác định danh tính đó được phép làm gì. Ví dụ, đăng nhập xác nhận người đọc là chủ tài khoản; kiểm tra quyền quyết định họ có được sửa hồ sơ đó hay không.

## 12. Tóm tắt kiến thức
- Xác thực xác minh danh tính; phân quyền kiểm tra hành động và tài nguyên.
- Mật khẩu cần được băm bằng thuật toán chuyên dụng với salt; không lưu dạng gốc.
- Session, cookie và token có vai trò khác nhau; cần bảo vệ vòng đời và nơi lưu thông tin xác thực.
- RBAC tổ chức quyền theo vai trò, nhưng backend vẫn phải kiểm tra quyền trên từng tài nguyên.
- CORS, CSRF, XSS và SQL injection là vấn đề khác nhau, cần biện pháp tương ứng.
- Quản lý bí mật, HTTPS và tối thiểu hóa dữ liệu là các lớp bảo vệ thiết yếu.

## 13. Tài liệu tham khảo
- Lập trình web từ frontend cơ bản đến backend
- OWASP Cheat Sheet Series
- OWASP Top 10
- MDN Web Docs: HTTP, CORS, Cookies và Web Security

## 14. Bài học tiếp theo
Tiếp tục với [Kiểm thử, xử lý lỗi và ghi log](./04-kiem-thu-xu-ly-loi-va-ghi-log.md) để biết cách kiểm tra hành vi ứng dụng và quan sát sự cố trong quá trình vận hành.
