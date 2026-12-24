---
id: "webdev--04"
title: "Ôn tập: Nền tảng frontend"
description: "Hệ thống hóa vai trò của frontend, HTML, CSS, JavaScript và luồng trao đổi dữ liệu với backend để chuẩn bị học xây dựng giao diện web."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "html-css-javascript", "on-tap"]
objectives:
  - "Giải thích frontend làm gì và vì sao người phát triển backend cần hiểu giao diện phía người dùng."
  - "So sánh vai trò của HTML, CSS và JavaScript qua một tình huống web cụ thể."
  - "Mô tả luồng request và response giữa trình duyệt với backend."
  - "Nhận diện nguyên tắc giao diện và lỗi phối hợp client-server thường gặp."
prerequisites:
  - "Kết nối frontend với backend và nguyên tắc giao diện cơ bản"
assessment: true
---

# Ôn tập: Nền tảng frontend

> [!SUMMARY] Tóm tắt nhanh
> Frontend tổ chức nội dung, giao diện và tương tác mà người dùng trực tiếp sử dụng; backend xử lý dữ liệu và logic phía máy chủ. Bài này giúp bạn nối các ý thành một luồng hoàn chỉnh trước khi học sâu HTML, CSS và JavaScript.

## 1. Tổng quan

Module Nền tảng frontend giới thiệu phần người dùng nhìn thấy và thao tác trong ứng dụng web. Bạn đã gặp các thành phần quen thuộc như nút đăng nhập, ô tìm kiếm, biểu mẫu, thẻ sản phẩm, bảng dữ liệu và thông báo lỗi. Chúng không chỉ cần trông rõ ràng; chúng còn phải cho phép người dùng nhập thông tin, gửi yêu cầu và hiểu kết quả hệ thống trả về.

Có thể hình dung ứng dụng web như một nhà hàng. Khu vực khách nhìn thấy gồm bàn ghế, thực đơn và cách món ăn được trình bày; đó là phần tương tự frontend. Bếp, kho, quản lý đơn hàng và hệ thống tính tiền nằm phía sau; đó là phần tương tự backend. Phép ví von giúp hình dung trách nhiệm khác nhau, nhưng trong ứng dụng thật hai phía cần trao đổi với nhau.

HTML dựng cấu trúc nội dung, CSS quyết định cách trình bày, còn JavaScript xử lý hành vi và tương tác. Khi người dùng đăng nhập, frontend hiển thị biểu mẫu và gửi thông tin; backend kiểm tra tài khoản rồi phản hồi; frontend trình bày thông báo hoặc chuyển sang trang phù hợp. Hiểu vòng này hữu ích cả với người học backend: nó giúp thiết kế dữ liệu dễ dùng, phối hợp với nhóm giao diện và tìm lỗi ở đúng phía.

## 2. Mục tiêu học tập

- [ ] Giải thích frontend và backend đảm nhiệm phần việc nào trong ứng dụng web.
- [ ] Phân biệt chức năng của HTML, CSS và JavaScript qua ví dụ.
- [ ] Mô tả các bước từ thao tác của người dùng đến request, xử lý server và response.
- [ ] Vận dụng kiến thức để nhận ra vấn đề về cấu trúc, trải nghiệm hoặc dữ liệu API.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Frontend là gì và giao diện web phục vụ người dùng](./01-frontend-la-gi-va-giao-dien-web-phuc-vu-nguoi-dung.md) và [HTML, CSS và JavaScript cùng tạo nên trang web](./02-html-css-va-javascript-cung-tao-nen-trang-web.md). Bài gần nhất là [Kết nối frontend với backend và nguyên tắc giao diện cơ bản](./03-ket-noi-frontend-voi-backend-va-nguyen-tac-giao.md). Không cần biết framework nào; trọng tâm là hiểu vai trò và luồng phối hợp.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["Người dùng"] --> B["Frontend: hiển thị và tương tác"]
  B --> C["HTML: cấu trúc"]
  B --> D["CSS: trình bày"]
  B --> E["JavaScript: hành vi"]
  E --> F["Request đến backend"]
  F --> G["Backend xử lý dữ liệu"]
  G --> H["Response về frontend"]
  H --> I["Giao diện cập nhật"]
```

Người dùng bắt đầu luồng bằng thao tác trên giao diện. HTML tạo các phần tử như tiêu đề, trường nhập và nút; CSS giúp chúng có bố cục, màu sắc và khoảng cách dễ nhìn. JavaScript phản hồi thao tác, có thể kiểm tra dữ liệu và gửi request khi cần. Backend xử lý logic và dữ liệu rồi trả response; frontend dùng kết quả để cập nhật nội dung hoặc trạng thái.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **frontend** (phía giao diện) | Phần ứng dụng web người dùng nhìn thấy và tương tác; hiển thị dữ liệu, tổ chức bố cục và gửi hoặc nhận dữ liệu. | Trang hồ sơ có tên, email và nút chỉnh sửa. |
| **backend** (phía máy chủ) | Phần xử lý logic, dữ liệu và hoạt động phía máy chủ để phục vụ yêu cầu của ứng dụng. | Kiểm tra tài khoản khi đăng nhập. |
| **HTML** (**HyperText Markup Language**, ngôn ngữ đánh dấu siêu văn bản) | Ngôn ngữ mô tả cấu trúc và nội dung trang, chẳng hạn tiêu đề, đoạn văn, ảnh, liên kết, nút và biểu mẫu. | Dùng phần tử tiêu đề cho tên trang. |
| **CSS** (**Cascading Style Sheets**, bảng định kiểu xếp tầng) | Ngôn ngữ mô tả cách phần tử được trình bày: màu, chữ, kích thước, khoảng cách, vị trí, bố cục, viền và hiệu ứng cơ bản. | Tạo màu nền và khoảng đệm cho nút. |
| **JavaScript** (ngôn ngữ lập trình JavaScript) | Ngôn ngữ lập trình trên trình duyệt có thể xử lý logic giao diện, phản hồi sự kiện, kiểm tra dữ liệu, gọi API và cập nhật nội dung. | Bắt sự kiện bấm nút để mở biểu mẫu. |
| **DOM** (mô hình đối tượng tài liệu) | Cách trình duyệt biểu diễn cấu trúc tài liệu để JavaScript có thể tìm và thao tác với phần tử. | Tìm nút bằng `document.querySelector("button")`. |
| **event** (sự kiện) | Điều xảy ra trong giao diện mà mã có thể phản hồi, như người dùng bấm nút. | Sự kiện `click` kích hoạt thông báo. |
| **API** (giao diện lập trình ứng dụng) | Cách thức để frontend và backend trao đổi yêu cầu, dữ liệu và kết quả. | Frontend yêu cầu thông tin người dùng. |
| **request** (yêu cầu) | Thông điệp frontend gửi đến backend để yêu cầu xử lý hoặc dữ liệu. | Gửi email và mật khẩu khi đăng nhập. |
| **response** (phản hồi) | Thông điệp backend gửi lại sau khi xử lý request, có thể chứa kết quả hoặc thông tin lỗi. | Trả thông báo đăng nhập thành công. |
| **JSON** (ký pháp đối tượng JavaScript) | Định dạng văn bản thường dùng để biểu diễn và trao đổi dữ liệu có cấu trúc. | `{"user":{"name":"An"}}` |
| **validation** (kiểm tra tính hợp lệ) | Việc kiểm tra dữ liệu có đáp ứng điều kiện trước hoặc trong khi xử lý hay không. | Kiểm tra trường email có bị bỏ trống. |
| **CORS** (chia sẻ tài nguyên giữa các nguồn gốc) | Cơ chế trình duyệt liên quan đến việc một trang ở nguồn gốc này truy cập tài nguyên từ nguồn gốc khác. | Có thể cần kiểm tra cấu hình khi request bị trình duyệt chặn. |
| **authentication** (xác thực) | Quá trình xác minh danh tính hoặc thông tin đăng nhập của người dùng. | Backend kiểm tra email và mật khẩu. |
| **accessibility** (khả năng truy cập) | Mức độ nội dung và chức năng có thể được nhiều người sử dụng, kể cả người có nhu cầu hỗ trợ, tiếp cận. | Dùng phần tử đúng ngữ nghĩa để nội dung dễ hiểu hơn. |
| **SEO** (tối ưu cho công cụ tìm kiếm) | Thực hành giúp nội dung web có cấu trúc rõ ràng và thuận lợi hơn cho công cụ tìm kiếm hiểu. | Dùng cấu trúc tiêu đề phù hợp. |

## 6. Ví dụ minh họa

**Câu khó: phân vai công nghệ trong một form đăng nhập.** Trước tiên, xác định thứ người dùng cần thấy: ô email, ô mật khẩu và nút. Đây là cấu trúc nên do HTML mô tả. Tiếp theo, yêu cầu căn giữa form, tạo khoảng cách và tô màu nút thuộc về CSS. Cuối cùng, kiểm tra dữ liệu khi bấm nút và gửi thông tin đến backend là việc JavaScript có thể điều phối. Loại phương án nói HTML tự tạo giao diện đẹp vì HTML chủ yếu mô tả cấu trúc; loại phương án nói CSS kiểm tra tài khoản vì xác minh tài khoản thuộc xử lý backend.

**Câu khó: lần theo đăng nhập từ đầu đến cuối.** Trình duyệt hiển thị form; người dùng nhập dữ liệu; JavaScript gửi request qua API; backend kiểm tra tài khoản; backend gửi response; frontend hiển thị thông báo hoặc chuyển trang. Nếu response hợp lệ nhưng giao diện không đổi, vấn đề có thể nằm ở cách frontend hiểu hoặc trình bày response. Nếu request chứa sai dữ liệu, cần xem lại bước nhập và gửi. Không thể kết luận mọi lỗi đăng nhập đều do backend.

**Câu khó: chọn cấu trúc response dễ dùng.** So sánh `{"status":1,"payload":{"u":{"n":"An"}}}` với `{"message":"Lấy thông tin người dùng thành công","user":{"name":"An"}}`. Cấu trúc thứ hai diễn đạt rõ trường dữ liệu hơn, nên frontend dễ đọc và xử lý hơn. Khi thiết kế API, tên trường nhất quán và ý nghĩa rõ ràng giúp hai phía phối hợp; vẫn cần thống nhất định dạng và trạng thái lỗi với nhóm sử dụng API.

## 7. Những lỗi thường gặp

- **Frontend và backend:** frontend phụ trách nội dung hiển thị, tương tác và trao đổi dữ liệu phía người dùng; backend xử lý logic, dữ liệu và hệ thống phía máy chủ. Một lỗi trong luồng có thể phát sinh ở cả hai phía hoặc tại điểm tích hợp.
- **HTML và CSS:** HTML xác định phần tử là gì; CSS định kiểu và bố trí phần tử ấy. CSS không thay thế cấu trúc có ngữ nghĩa.
- **JavaScript và CSS:** JavaScript xử lý hành vi và logic; CSS trình bày. Dùng JavaScript cho mọi hiệu ứng không phải mục tiêu, và JavaScript không chỉ dành cho hiệu ứng.
- **Xác thực và validation:** validation kiểm tra dữ liệu có phù hợp điều kiện; authentication xác minh danh tính. Kiểm tra ở giao diện không thay thế việc backend xác minh đăng nhập.
- **Giao diện đẹp và giao diện dùng được:** frontend không chỉ là màu sắc. Cấu trúc rõ, thông báo phù hợp, tương tác hợp lý và xử lý response đều góp phần tạo trải nghiệm tốt.
- **Request và response:** request đi từ frontend tới backend; response quay lại từ backend. Cần kiểm tra cả dữ liệu gửi, dữ liệu trả và cách frontend diễn giải chúng.

> [!TIP] Mẹo nhớ
> HTML là khung nội dung, CSS là cách trình bày, JavaScript là hành vi. Hãy thử gắn từng yêu cầu vào đúng vai trò trước khi chọn đáp án.

## 8. Câu hỏi ôn tập

### Câu 1

Trong ứng dụng web, frontend chủ yếu đảm nhiệm việc gì?

A. Hiển thị nội dung và cho người dùng tương tác với hệ thống  
B. Quản lý kho dữ liệu và toàn bộ logic phía máy chủ  
C. Thay thế trình duyệt để lưu mọi tệp của người dùng  
D. Chỉ trang trí màu sắc, không xử lý dữ liệu hay thao tác  

**Đáp án:** A. **Giải thích:** Frontend hiển thị nội dung, tổ chức giao diện, xử lý tương tác và trao đổi dữ liệu khi cần. Các phương án còn lại mô tả sai hoặc thu hẹp quá mức vai trò này.

### Câu 2

Cách ghép vai trò nào đúng với ba công nghệ cốt lõi?

A. HTML tạo hành vi, CSS lưu dữ liệu, JavaScript định nghĩa cấu trúc  
B. HTML tạo cấu trúc, CSS trình bày, JavaScript tạo tương tác  
C. HTML gọi API, CSS xác thực, JavaScript chỉ chọn màu  
D. HTML xử lý máy chủ, CSS dựng dữ liệu, JavaScript tạo biểu mẫu  

**Đáp án:** B. **Giải thích:** HTML mô tả cấu trúc nội dung, CSS quyết định cách hiển thị, JavaScript xử lý hành vi. Những phương án khác đánh tráo vai trò.

### Câu 3

Giả sử trang hồ sơ cần hiển thị ảnh đại diện, tên, email và nút chỉnh sửa. Thành phần nào phù hợp để tạo cấu trúc các nội dung đó?

A. CSS vì CSS quyết định thứ tự và ý nghĩa của dữ liệu  
B. Backend vì máy chủ phải vẽ từng nút trên trình duyệt  
C. HTML vì HTML mô tả ảnh, nội dung và nút trong tài liệu  
D. JavaScript vì mọi phần tử giao diện phải được tạo bằng mã chạy  

**Đáp án:** C. **Giải thích:** HTML tạo cấu trúc phần tử. CSS có thể bố trí chúng, JavaScript có thể thêm tương tác, còn backend xử lý dữ liệu phía máy chủ.

### Câu 4

Đâu là việc CSS thường đảm nhiệm?

A. Kiểm tra mật khẩu có khớp tài khoản trong hệ thống hay không  
B. Nhận request đăng nhập và truy vấn dữ liệu người dùng  
C. Tạo sự kiện khi người dùng bấm và gửi API request  
D. Đặt màu chữ, khoảng cách và bố cục cho các phần tử  

**Đáp án:** D. **Giải thích:** Màu sắc, khoảng cách và bố cục thuộc cách trình bày do CSS mô tả. Kiểm tra tài khoản thuộc backend; sự kiện và gửi request thường do JavaScript điều phối.

### Câu 5

Trong ví dụ JavaScript lắng nghe thao tác bấm nút, `click` là gì?

A. Một kiểu response do API trả về  
B. Một sự kiện mà mã có thể phản hồi  
C. Một phần tử HTML dùng để tạo biểu mẫu  
D. Một quy tắc CSS làm nút đổi màu  

**Đáp án:** B. **Giải thích:** `click` là sự kiện xảy ra khi người dùng bấm. JavaScript có thể lắng nghe sự kiện đó để thực hiện hành động.

### Câu 6

Luồng đăng nhập nào diễn tả đúng sự phối hợp giữa frontend và backend?

A. Backend hiển thị form, frontend kiểm tra kho dữ liệu trực tiếp rồi bỏ response  
B. CSS gửi mật khẩu, HTML xác minh tài khoản và JavaScript lưu dữ liệu máy chủ  
C. Frontend gửi request, backend xử lý và trả response, frontend trình bày kết quả  
D. Người dùng gửi response lên backend, backend chuyển nguyên giao diện về CSS  

**Đáp án:** C. **Giải thích:** Frontend khởi tạo request từ thao tác người dùng; backend xử lý và phản hồi; frontend dùng response để cập nhật giao diện. Các phương án còn lại đảo chiều hoặc gán sai trách nhiệm.

### Câu 7

Giả sử một nhóm API trả dữ liệu người dùng trong `{"status":1,"payload":{"u":{"n":"An"}}}`. Vì sao cấu trúc `{"message":"Lấy thông tin người dùng thành công","user":{"name":"An"}}` thường dễ hiểu hơn?

A. Tên `user` và `name` gợi rõ ý nghĩa trường dữ liệu hơn các tên viết tắt  
B. JSON có trường tên dài thì backend không cần kiểm tra dữ liệu  
C. Frontend không cần biết response có cấu trúc thế nào  
D. Có `message` thì API không cần trả dữ liệu người dùng  

**Đáp án:** A. **Giải thích:** Tên trường rõ nghĩa giúp frontend đọc và xử lý dữ liệu thuận tiện hơn. Cấu trúc dễ hiểu không loại bỏ validation, thỏa thuận response hay nhu cầu dữ liệu.

### Câu 8

Đâu là lý do người phát triển backend nên hiểu frontend cơ bản? (chọn nhiều)

A. Để phối hợp tốt hơn với người xây dựng giao diện  
B. Để thiết kế dữ liệu API phù hợp và dễ dùng hơn  
C. Để debug request, response và lỗi giữa hai phía  
D. Để không cần hiểu logic hoặc dữ liệu phía máy chủ  

**Đáp án:** A, B, C. **Giải thích:** Kiến thức frontend hỗ trợ phối hợp, thiết kế API theo nhu cầu giao diện và lần theo lỗi toàn luồng. Nó không thay thế hiểu biết backend.

### Câu 9

Đúng hay sai: HTML chỉ tạo cấu trúc; muốn định kiểu giao diện cần CSS, còn JavaScript có thể xử lý tương tác.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là cách phân vai cơ bản: HTML cho cấu trúc, CSS cho trình bày, JavaScript cho hành vi và tương tác.

### Câu 10

Đúng hay sai: JavaScript trên frontend chỉ được dùng để tạo hiệu ứng hình ảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** JavaScript còn xử lý logic phía trình duyệt, kiểm tra dữ liệu, gọi API và cập nhật nội dung động.

### Câu 11

Giả sử một trang sản phẩm đã có HTML cho tiêu đề, ảnh và nút mua hàng. Cần hiển thị sản phẩm dạng lưới và tạo bóng cho thẻ sản phẩm. Công nghệ nào phù hợp nhất?

A. HTML, vì HTML quyết định màu và hiệu ứng bóng  
B. Backend, vì máy chủ phải sắp xếp các thẻ trên màn hình  
C. JavaScript, vì bố cục và màu sắc đều là sự kiện  
D. CSS, vì CSS có thể điều khiển bố cục và cách trình bày  

**Đáp án:** D. **Giải thích:** Lưới và bóng đổ là cách trình bày nên thuộc CSS. HTML cung cấp phần tử; JavaScript có thể xử lý lọc hoặc tương tác; backend có thể cung cấp dữ liệu sản phẩm.

### Câu 12

Giả sử form đăng ký báo email đã tồn tại sau khi gửi. Phân công nào hợp lý?

A. CSS xác minh email trong cơ sở dữ liệu rồi tô màu nút  
B. Backend kiểm tra tài khoản; frontend đọc response và hiển thị lỗi  
C. HTML gửi thông báo trực tiếp đến mọi người dùng khác  
D. JavaScript tự xác nhận email tồn tại mà không cần trao đổi dữ liệu  

**Đáp án:** B. **Giải thích:** Việc kiểm tra tài khoản cần xử lý phía backend; frontend trình bày kết quả trả về. Kiểm tra sơ bộ ở trình duyệt không thể tự xác nhận dữ liệu hệ thống.

### Câu 13

Đúng hay sai: Dùng đúng phần tử HTML theo ý nghĩa có thể giúp mã dễ đọc, dễ bảo trì và hỗ trợ accessibility.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cấu trúc có tổ chức và phần tử đúng ngữ nghĩa giúp người đọc mã hiểu hơn, đồng thời hỗ trợ công cụ và người dùng tiếp cận nội dung.

### Câu 14

Nêu ngắn gọn hai cách kiến thức frontend giúp người phát triển backend làm việc hiệu quả hơn.

**Đáp án:** Có thể hiểu nhu cầu dữ liệu của giao diện để thiết kế API rõ ràng, đồng thời lần theo request và response để phối hợp tìm lỗi giữa client và server.

## 9. Tóm tắt kiến thức

- Frontend là phần người dùng nhìn thấy và tương tác; backend xử lý logic và dữ liệu phía máy chủ.
- HTML mô tả cấu trúc, CSS trình bày phần tử, JavaScript tạo hành vi và xử lý tương tác.
- Frontend có thể gửi dữ liệu đến backend qua API và cập nhật giao diện theo response.
- Cấu trúc rõ ràng, giao diện nhất quán và tương tác hợp lý đều quan trọng với trải nghiệm người dùng.
- Validation, authentication, request và response là các khái niệm khác nhau cần phân biệt.
- Người phát triển backend hiểu frontend sẽ dễ phối hợp, thiết kế API phù hợp và debug toàn luồng hơn.

## 10. Bài học tiếp theo

Tiếp tục với [HTML: cấu trúc tài liệu, phần tử và nội dung](../02-html-css-javascript/01-html-cau-truc-tai-lieu-phan-tu-va-noi-dung.md) để bắt đầu xây dựng cấu trúc trang web bằng HTML.
