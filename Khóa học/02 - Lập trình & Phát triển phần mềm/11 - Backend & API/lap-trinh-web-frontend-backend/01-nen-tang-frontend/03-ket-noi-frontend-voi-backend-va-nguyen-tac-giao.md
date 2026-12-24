---
id: "webdev--03"
title: "Kết nối frontend với backend và nguyên tắc giao diện cơ bản"
description: "Giải thích luồng trao đổi dữ liệu giữa trình duyệt và máy chủ, đồng thời vận dụng nguyên tắc giao diện để phối hợp frontend và backend."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["frontend", "backend", "api", "giao-dien"]
objectives:
  - "Giải thích được luồng request và response giữa frontend với backend."
  - "So sánh trách nhiệm HTML, CSS và JavaScript trong một tính năng web."
  - "Liệt kê được lợi ích của kiến thức frontend cơ bản với lập trình viên backend."
  - "Vận dụng nguyên tắc cấu trúc rõ ràng, giao diện nhất quán và phản hồi phù hợp."
prerequisites:
  - "HTML, CSS và JavaScript cùng tạo nên trang web"
assessment: true
---

# Kết nối frontend với backend và nguyên tắc giao diện cơ bản

> [!SUMMARY] Tóm tắt nhanh
> Frontend thu nhận thao tác, gửi yêu cầu tới backend và trình bày kết quả máy chủ trả về. Hiểu được vòng trao đổi này giúp xây dựng giao diện dễ dùng, API dễ tích hợp và xử lý lỗi xuyên suốt.

## 1. Tổng quan

Một trang web có thể hiển thị nội dung mà không cần lấy dữ liệu mới, nhưng nhiều tính năng thực tế cần làm việc với máy chủ. Khi đăng nhập, sửa hồ sơ hoặc tìm sản phẩm, trình duyệt và backend phải trao đổi dữ liệu theo một quy ước chung. Bài này nối kiến thức về HTML, CSS, JavaScript với góc nhìn backend, để người học thấy một tính năng đi qua cả giao diện lẫn hệ thống phía máy chủ. Ta cũng xem các nguyên tắc cơ bản giúp giao diện dễ hiểu và dễ phối hợp.

## 2. Mục tiêu học tập

- [ ] Giải thích được luồng request và response giữa frontend với backend.
- [ ] So sánh trách nhiệm HTML, CSS và JavaScript trong một tính năng web.
- [ ] Liệt kê được lợi ích của kiến thức frontend cơ bản với lập trình viên backend.
- [ ] Vận dụng nguyên tắc cấu trúc rõ ràng, giao diện nhất quán và phản hồi phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc lại [HTML, CSS và JavaScript cùng tạo nên trang web](./02-html-css-va-javascript-cung-tao-nen-trang-web.md). Cần nhớ: HTML tổ chức nội dung, CSS trình bày nội dung, còn JavaScript xử lý hành vi và dữ liệu trên trình duyệt. Phần này không yêu cầu bạn đã xây dựng máy chủ.

## 4. Thử đoán trước

1. Khi bấm nút đăng nhập, việc gì diễn ra trước khi giao diện báo thành công?
2. Nếu API trả dữ liệu thiếu trường tên người dùng, ai có thể nhận ra vấn đề và bằng cách nào?
3. Vì sao một nút đẹp mắt nhưng không phản hồi vẫn là giao diện kém?

## 5. Kiến thức cốt lõi

### 5.1. Frontend và backend phối hợp

**Frontend** (phần chạy phía người dùng) hiển thị nội dung, nhận thao tác, gửi dữ liệu và cập nhật giao diện. **Backend** (phần xử lý phía máy chủ) tiếp nhận yêu cầu, kiểm tra dữ liệu hoặc quyền truy cập, thực hiện nghiệp vụ rồi gửi kết quả. Một **API** (giao diện lập trình ứng dụng) định nghĩa cách hai phía trao đổi; **request** (yêu cầu) đi từ client tới server, **response** (phản hồi) quay lại.

```mermaid
flowchart LR
A["Người dùng thao tác"] --> B["Frontend thu nhận dữ liệu"]
B --> C["Request tới API"]
C --> D["Backend kiểm tra và xử lý"]
D --> E["Response trả về"]
E --> F["Frontend cập nhật giao diện"]
```

### 5.2. Theo dấu một lần đăng nhập

Giả sử An nhập email và mật khẩu vào biểu mẫu. Trình duyệt có thể kiểm tra sơ bộ xem ô email có rỗng hay không, sau đó JavaScript gửi dữ liệu đến API. Ví dụ nội dung gửi có thể biểu diễn như sau:

```json
{
  "email": "an@example.com",
  "password": "mat-khau-do-nguoi-dung-nhap"
}
```

Backend kiểm tra tài khoản và mật khẩu theo quy tắc bảo mật của hệ thống. Nếu hợp lệ, server trả kết quả, có thể gồm thông báo và thông tin phiên đăng nhập. Frontend đọc response rồi hiện thông báo hoặc điều hướng tới trang hồ sơ. Nếu không hợp lệ, giao diện cần báo lỗi gần biểu mẫu để người dùng biết việc cần làm.

Dữ liệu trên chỉ minh họa cấu trúc. Không nên ghi mật khẩu thật vào log, mã nguồn hoặc thông báo; xác thực thực tế cần được thiết kế an toàn ở backend. Việc kiểm tra trên trình duyệt hữu ích cho trải nghiệm nhưng không thay thế kiểm tra phía server, vì client có thể bị sửa đổi.

### 5.3. Trách nhiệm của ba công nghệ

| Công nghệ | Việc thường đảm nhiệm | Ví dụ ở trang hồ sơ |
|---|---|---|
| HTML | Tạo cấu trúc và ngữ nghĩa nội dung | Tiêu đề, email, biểu mẫu, nút chỉnh sửa |
| CSS | Trình bày bố cục và trạng thái nhìn thấy | Căn lề, hình avatar tròn, màu nút và lỗi |
| JavaScript | Xử lý tương tác, gọi API, cập nhật nội dung | Mở biểu mẫu, gửi thay đổi, báo kết quả |

Một danh sách sản phẩm cũng kết hợp cả ba: HTML đặt cấu trúc thẻ và nút mua, CSS tạo lưới và định dạng, JavaScript lấy danh sách từ API rồi render (kết xuất) sản phẩm, lọc hoặc tìm kiếm. Trong form đăng ký, JavaScript có thể kiểm tra đầu vào trước khi gửi, còn backend vẫn phải kiểm tra và từ chối email đã tồn tại.

### 5.4. Vì sao backend developer cần hiểu frontend

Lập trình viên backend không cần trở thành chuyên gia frontend để phối hợp tốt. Nhưng hiểu form gửi gì, response được hiển thị thế nào và trạng thái lỗi xuất hiện ở đâu sẽ giúp thiết kế API có dữ liệu cần thiết, định dạng dễ đọc và lỗi nhất quán. Chẳng hạn dữ liệu lồng nhiều tầng với tên viết tắt như `u.n` khiến phía giao diện khó hiểu hơn một trường `user.name` rõ nghĩa.

Kiến thức client cũng hỗ trợ debug (tìm và sửa lỗi). Lỗi có thể do frontend gửi sai dữ liệu, backend xử lý sai, API trả định dạng không khớp, validation (kiểm tra hợp lệ) từ chối đầu vào, CORS (cơ chế cho phép chia sẻ tài nguyên khác nguồn) cấu hình chưa phù hợp, hoặc authentication (xác thực danh tính) thất bại. Kiểm tra request, response và thông báo trong trình duyệt giúp nhóm xác định lỗi nằm ở đâu thay vì đoán.

### 5.5. Nguyên tắc giao diện cơ bản

Cấu trúc nên rõ và đúng ngữ nghĩa: tiêu đề dùng phần tử tiêu đề, đoạn văn dùng phần tử đoạn văn, nút thao tác dùng nút và dữ liệu nhập nằm trong biểu mẫu phù hợp. Cách viết có tổ chức giúp người khác đọc, bảo trì, hỗ trợ công cụ tìm kiếm và cải thiện accessibility (khả năng tiếp cận) cho nhiều cách sử dụng khác nhau.

Giao diện cần dễ nhìn, nhất quán và nhấn mạnh thông tin quan trọng. CSS không chỉ làm đẹp; khoảng cách, tương phản và cách nhóm nội dung còn giúp người dùng biết đâu là hành động chính. JavaScript nên tạo phản hồi đúng lúc, tránh để thao tác trông như bị treo hoặc phát sinh hành vi khó đoán. Cuối cùng, frontend cần gửi đúng định dạng, hiểu response và thể hiện rõ trạng thái tải, thành công hay lỗi.

## 6. Giải thích chi tiết

**Vòng đời dữ liệu** (*data life cycle*) ở một thao tác thường bắt đầu tại biểu mẫu, đi qua kiểm tra đầu vào, request, xử lý backend, response rồi kết thúc bằng giao diện được cập nhật. Ví dụ thay tên hồ sơ: người dùng nhập tên mới; JavaScript thu nhận giá trị; API nhận dữ liệu; backend kiểm tra quyền và lưu thay đổi; response báo kết quả; giao diện hiện tên mới hoặc lỗi. Nhìn theo chuỗi này giúp cả hai nhóm thống nhất dữ liệu nào cần gửi và kết quả nào cần trả.

API phục vụ giao diện nên ưu tiên tên trường có ý nghĩa, kiểu dữ liệu dự đoán được và trạng thái lỗi đủ rõ để xử lý. Ví dụ minh họa: response có thể chứa `user` với `name` và `email`, thay vì các khóa tắt khó suy đoán. Một giao diện có thể cần thông báo cho người dùng, còn nhóm phát triển cần mã lỗi hoặc chi tiết phù hợp để chẩn đoán. Thiết kế cụ thể phụ thuộc nghiệp vụ; không có một cấu trúc JSON duy nhất phù hợp mọi ứng dụng.

> [!TIP] Theo dấu yêu cầu
> Khi tính năng lỗi, ghi lại thao tác đã làm, dữ liệu request, response nhận được và trạng thái giao diện. Không đưa mật khẩu, token hay dữ liệu riêng tư vào thông tin chia sẻ công khai.

> [!WARNING] Kiểm tra phía server
> Kiểm tra ở trình duyệt chỉ giúp phản hồi nhanh. Backend vẫn phải xác thực dữ liệu và quyền trước khi thực hiện thay đổi, vì request có thể được gửi ngoài giao diện.

> [!NOTE] Hiểu đúng token
> Token là một dạng thông tin xác thực có thể được dùng để chứng minh quyền truy cập trong các request tiếp theo. Không nên tùy tiện lưu token lâu dài ở nơi mã độc chạy trong trang có thể đọc; cách lưu và bảo vệ cần theo thiết kế bảo mật của ứng dụng.

Luồng không phải lúc nào cũng thành công ngay. Mạng có thể mất kết nối, thông tin sai, tài khoản không tồn tại hoặc server từ chối thao tác. Frontend nên giữ giao diện ở trạng thái hợp lý, giải thích lỗi bằng lời dễ hiểu và cho phép người dùng thử lại khi thích hợp. Backend cần trả kết quả đủ nhất quán để frontend phân biệt các tình huống. CORS là giới hạn trình duyệt áp dụng khi trang và API khác nguồn; đây không đồng nghĩa với lỗi nghiệp vụ hoặc bằng chứng rằng API không tồn tại.

## 7. Ví dụ minh họa

Giả sử Mai xây trang danh sách sản phẩm và nhóm backend cung cấp API trả về tên, giá, ảnh và tình trạng còn hàng.

1. **Chốt nhu cầu hiển thị.** Mai cần biết mỗi thẻ cần những trường nào. Nhóm backend thống nhất tên trường dễ hiểu, kiểu dữ liệu ổn định và cách biểu diễn khi thiếu ảnh.
2. **Tạo cấu trúc.** HTML tổ chức tiêu đề trang, danh sách sản phẩm và nút mua. Mỗi phần tử có ý nghĩa phù hợp để dễ đọc và hỗ trợ công nghệ tiếp cận.
3. **Trình bày trạng thái.** CSS tạo lưới thẻ nhất quán. Giao diện có chỗ cho trạng thái đang tải, danh sách rỗng và lỗi, tránh để vùng nội dung trống khiến người dùng không biết chuyện gì xảy ra.
4. **Lấy và trình bày dữ liệu.** JavaScript gửi request, nhận response, rồi tạo nội dung sản phẩm. Nếu server báo lỗi, giao diện hiện lời giải thích thay vì giả vờ danh sách đã tải.
5. **Debug nếu giá không hiện.** Mai kiểm tra request đã gửi chưa, response có trường giá không, kiểu dữ liệu có như thỏa thuận không, rồi xem đoạn hiển thị có đọc đúng trường. Cách chia bước giúp xác định lỗi ở hợp đồng API hay ở frontend.

## 8. Thực hành

Tự phác thảo tính năng sửa email hồ sơ. Ghi các trường hợp thành công và lỗi; chưa cần chạy mã.

- [ ] Nêu nội dung HTML cần có và lý do chọn phần tử biểu mẫu/nút.
- [ ] Mô tả JavaScript gửi trường dữ liệu nào tới backend.
- [ ] Nêu backend cần kiểm tra điều gì trước khi lưu.
- [ ] Mô tả response thành công và lỗi, cùng cách giao diện phản hồi.
- [ ] Chỉ ra một cách debug nếu email mới không xuất hiện.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Một form có nhãn email, ô nhập và nút lưu. JavaScript gửi email mới tới API. Backend kiểm tra người dùng có quyền sửa hồ sơ, định dạng email hợp lệ và email không xung đột với tài khoản khác. Response thành công cho biết thông tin đã cập nhật; frontend thay email đang hiển thị và báo hoàn tất. Khi lỗi, frontend giữ giá trị nhập và hiện thông báo dễ hiểu. Nếu email cũ vẫn hiện, kiểm tra request, response có email mới chưa, rồi xem giao diện có cập nhật từ response hay không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm frontend validation với bảo mật backend** — kiểm tra trên client giúp báo sớm, nhưng server vẫn phải kiểm tra vì client không đáng tin tuyệt đối.
- **Nhầm response thành công với giao diện đã cập nhật** — dữ liệu có thể trả đúng nhưng JavaScript đọc sai trường hoặc không cập nhật trạng thái.
- **Nhầm CORS với lỗi đăng nhập** — CORS liên quan quy tắc trình duyệt khi truy cập khác nguồn; xác thực liên quan danh tính và quyền.
- **Nhầm frontend chỉ là làm đẹp** — frontend còn tổ chức nội dung, xử lý tương tác, gọi API và quản lý trạng thái hiển thị.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một request đi từ thao tác trên trang đến khi kết quả được hiển thị.
2. Nêu vai trò riêng của HTML, CSS và JavaScript trong một form đăng ký.
3. Giải thích vì sao backend developer cần hiểu cách frontend tiêu thụ API.
4. Nêu cách bạn sẽ lần theo lỗi khi dữ liệu đúng ở server nhưng sai trên trang.

## 11. Câu hỏi ôn tập

### Câu 1

Trong luồng đăng nhập, thành phần nào thường kiểm tra tài khoản và mật khẩu với dữ liệu của hệ thống?

A. Backend xử lý yêu cầu  
B. CSS của biểu mẫu  
C. Phần tử HTML của nút  
D. Trình duyệt tự xác nhận tài khoản  

**Đáp án:** A. **Giải thích:** Backend kiểm tra thông tin theo quy tắc hệ thống; HTML và CSS tạo cấu trúc, trình bày chứ không xác nhận tài khoản.

### Câu 2

Việc chính của CSS trong trang hồ sơ là gì?

A. Xác thực quyền sửa email ở máy chủ  
B. Trình bày bố cục, màu sắc và khoảng cách  
C. Lưu thông tin người dùng vào cơ sở dữ liệu  
D. Định nghĩa response mà API trả về  

**Đáp án:** B. **Giải thích:** CSS trình bày giao diện; xử lý quyền, lưu trữ và hợp đồng response thuộc phần khác của ứng dụng.

### Câu 3

Lợi ích nào phù hợp nhất khi backend developer hiểu cách frontend dùng API?

A. Có thể bỏ qua kiểm tra dữ liệu phía server  
B. Không cần trao đổi với nhóm frontend nữa  
C. Có thể thiết kế dữ liệu dễ dùng và debug toàn luồng  
D. Có thể thay mọi biểu mẫu bằng CSS  

**Đáp án:** C. **Giải thích:** Hiểu nhu cầu phía giao diện giúp thiết kế response phù hợp và tìm lỗi giữa client, API, server; không loại bỏ kiểm tra hay phối hợp.

### Câu 4

(chọn nhiều) Những nguyên tắc nào giúp tính năng web dễ sử dụng và bảo trì?

A. Dùng phần tử HTML đúng ngữ nghĩa  
B. Để mọi lỗi chỉ xuất hiện trong log server  
C. Làm các nút cùng chức năng có cách trình bày nhất quán  
D. Dùng JavaScript tạo phản hồi rõ khi thao tác  

**Đáp án:** A, C, D. **Giải thích:** Ngữ nghĩa, nhất quán và phản hồi rõ đều hỗ trợ người dùng lẫn bảo trì; chỉ ghi lỗi ở server khiến người dùng không biết kết quả.

### Câu 5

Đúng hay sai: Kiểm tra dữ liệu ở trình duyệt có thể thay thế hoàn toàn việc kiểm tra dữ liệu ở backend.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Client có thể bị sửa đổi hoặc request được gửi ngoài giao diện, nên backend vẫn phải kiểm tra dữ liệu và quyền.

### Câu 6

Giả sử API trả về đúng tên người dùng nhưng giao diện hiện chữ trống. Nên kiểm tra điều gì trước?

A. Đổi màu nền trang để làm rõ chữ  
B. Xem frontend có đọc đúng trường tên trong response và cập nhật nội dung không  
C. Xóa biểu mẫu khỏi HTML  
D. Tắt toàn bộ kiểm tra dữ liệu backend  

**Đáp án:** B. **Giải thích:** Khi response có dữ liệu mà giao diện trống, cần kiểm tra cách frontend đọc trường và cập nhật nội dung, đồng thời xác nhận tên trường khớp thỏa thuận.

### Câu 7

Vì sao response API có tên trường rõ nghĩa thường dễ tích hợp hơn dữ liệu lồng nhiều tầng với khóa viết tắt?

**Đáp án:** Tên trường rõ nghĩa giúp frontend hiểu dữ liệu đại diện cho điều gì và đọc đúng trường khi hiển thị. Cấu trúc dễ dự đoán cũng giúp nhóm phối hợp và tìm lỗi nhanh hơn.

## 12. Tóm tắt kiến thức

- Frontend nhận thao tác, gửi request tới API, đọc response và cập nhật giao diện; backend xử lý nghiệp vụ và trả kết quả.
- HTML tổ chức nội dung, CSS trình bày, JavaScript điều khiển tương tác, gọi API và cập nhật dữ liệu động.
- Backend developer hiểu frontend sẽ phối hợp tốt hơn, thiết kế API phù hợp và debug được toàn luồng.
- Giao diện tốt cần cấu trúc có ngữ nghĩa, trình bày nhất quán, phản hồi hợp lý và xử lý rõ trạng thái lỗi.
- Kiểm tra phía client cải thiện trải nghiệm nhưng không thay thế kiểm tra dữ liệu và quyền ở server.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên khái niệm nên tự đọc thêm: HTML semantics, CSS layout, JavaScript Fetch API, HTTP request và response, CORS, accessibility.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng frontend](./04-on-tap-nen-tang-frontend.md) để củng cố mối liên hệ giữa cấu trúc, giao diện, tương tác và backend trước khi chuyển sang xây dựng giao diện web.
