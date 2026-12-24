---
id: "webdev--01"
title: "Frontend là gì và giao diện web phục vụ người dùng"
description: "Giải thích được frontend, vai trò của giao diện web và cách frontend trao đổi với backend."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["frontend", "backend", "giao-dien", "nen-tang-web"]
objectives:
  - "Giải thích frontend basics và xác định phần frontend trong ứng dụng web."
  - "Liệt kê các thành phần giao diện người dùng thường gặp."
  - "So sánh trách nhiệm của frontend và backend."
  - "Mô tả luồng tương tác từ giao diện đến backend và ngược lại."
prerequisites:
  - "Có thể sử dụng máy tính, trình duyệt và trình soạn thảo văn bản; chưa cần kinh nghiệm lập trình"
assessment: true
---

# Frontend là gì và giao diện web phục vụ người dùng

> [!SUMMARY] Tóm tắt nhanh
> Frontend là phần ứng dụng web người dùng nhìn thấy và tương tác trực tiếp. Hiểu vai trò của nó giúp bạn hình dung cách một yêu cầu từ nút bấm đi tới backend rồi trở thành nội dung hữu ích trên màn hình.

## 1. Tổng quan

Khi mở một website, người dùng nhìn thấy nội dung, bố cục, nút bấm và biểu mẫu chứ không nhìn thấy toàn bộ hệ thống phía sau. Phần giao diện đó cần được tổ chức để người dùng hiểu thông tin và thực hiện công việc. Bài này giới thiệu nền tảng frontend, mối quan hệ giữa frontend và backend, cùng lý do người học backend cũng cần hiểu phần giao diện. Các bài tiếp theo sẽ đi sâu vào công nghệ và cách xây dựng giao diện.

## 2. Mục tiêu học tập

- [ ] Giải thích frontend basics và xác định phần frontend trong ứng dụng web.
- [ ] Liệt kê các thành phần giao diện người dùng thường gặp.
- [ ] So sánh trách nhiệm của frontend và backend.
- [ ] Mô tả luồng tương tác từ giao diện đến backend và ngược lại.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa, nên không có bài trước. Bạn chỉ cần biết sử dụng máy tính, trình duyệt và trình soạn thảo văn bản; chưa cần kinh nghiệm lập trình. Bài giải thích đủ để bạn học độc lập.

Hai ý cần nhớ: website là một ứng dụng mà người dùng truy cập qua trình duyệt; giao diện là phần giúp người dùng xem thông tin và ra lệnh cho hệ thống.

## 4. Thử đoán trước

1. Một nút “Thêm vào giỏ” thuộc phần nào của ứng dụng web?
2. Khi bấm nút, vì sao có lúc trình duyệt cần gửi yêu cầu đến máy chủ?
3. Backend có thể hữu ích với người làm frontend như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Frontend basics là gì?

**Frontend basics** (kiến thức nền tảng về giao diện phía người dùng) là những hiểu biết ban đầu về phần người dùng nhìn thấy, chạm vào, bấm vào, nhập dữ liệu vào và tương tác trực tiếp. Frontend thường được gọi là “mặt trước” của website: nó biến dữ liệu và chức năng của hệ thống thành trải nghiệm mà con người có thể sử dụng.

Ví dụ minh họa: trang chủ có thể có menu điều hướng, ô tìm kiếm, thẻ sản phẩm, nút đăng nhập, biểu mẫu đăng ký, bảng dữ liệu và thông báo lỗi. Tất cả đều là những thành phần giao diện mà người dùng trực tiếp gặp.

### 5.2. Frontend phục vụ việc gì?

Frontend xây dựng giao diện và trải nghiệm người dùng. Nó hiển thị nội dung, sắp xếp bố cục, tạo nút bấm, biểu mẫu và menu, đồng thời phản hồi thao tác. Khi cần dữ liệu hoặc xử lý phía máy chủ, frontend gửi yêu cầu; khi nhận dữ liệu trả về, frontend trình bày dữ liệu đó trên màn hình.

Ví dụ, trang bán hàng có thể hiển thị danh sách sản phẩm, ảnh, giá, nút thêm vào giỏ, thanh tìm kiếm và khu vực đăng nhập. Giao diện giúp người dùng biết họ đang xem gì và có thể làm gì tiếp theo.

### 5.3. Frontend và backend phối hợp

**Backend** (phần xử lý phía máy chủ) thường chịu trách nhiệm xử lý logic, làm việc với dữ liệu và các chức năng hệ thống. Frontend tập trung vào hiển thị và tương tác. Đây là hai phần có trách nhiệm khác nhau nhưng phối hợp trong một ứng dụng web.

Có thể hình dung ứng dụng web như nhà hàng. Frontend tương tự khu vực khách nhìn thấy: bàn ghế, menu, nhân viên phục vụ và cách trình bày món ăn. Backend tương tự khu vực phía sau: bếp, kho, hệ thống tính tiền và quản lý đơn hàng. Phép so sánh giúp hình dung ranh giới trách nhiệm, dù một ứng dụng web thực tế có nhiều chi tiết hơn nhà hàng.

| Khía cạnh | Frontend | Backend |
|---|---|---|
| Người dùng tiếp xúc | Trực tiếp qua giao diện | Thường gián tiếp qua yêu cầu |
| Công việc chính | Hiển thị và nhận tương tác | Xử lý logic, dữ liệu và hệ thống |
| Ví dụ | Form đăng ký, menu, thẻ sản phẩm | Kiểm tra và lưu thông tin đăng ký |
| Trao đổi | Gửi yêu cầu, hiển thị kết quả | Nhận yêu cầu, trả dữ liệu hoặc kết quả |

### 5.4. Luồng tương tác trong một hệ thống web

**User interface** (giao diện người dùng) là nơi người dùng thao tác. Một thao tác có thể được xử lý ngay trên giao diện hoặc cần backend. Chẳng hạn, mở menu có thể chỉ đổi trạng thái hiển thị; tìm kiếm sản phẩm thường cần yêu cầu dữ liệu phù hợp.

```mermaid
flowchart LR
A["Người dùng"] --> B["Giao diện frontend"]
B --> C["Yêu cầu khi cần"]
C --> D["Backend xử lý logic và dữ liệu"]
D --> E["Dữ liệu hoặc kết quả"]
E --> B
B --> F["Nội dung hiển thị"]
```

## 6. Giải thích chi tiết

Frontend không chỉ là phần trang trí. Bố cục, nhãn nút và thông báo giúp người dùng hiểu trạng thái hiện tại, biết thao tác nào khả dụng và nhận ra khi có lỗi. Một form đăng ký cần cho người dùng chỗ nhập thông tin; phản hồi sau khi gửi cần cho biết yêu cầu đã được tiếp nhận hay cần sửa.

Không phải mọi thao tác đều cần backend. Mở hoặc đóng menu có thể diễn ra ngay trên giao diện. Nhưng dữ liệu dùng chung như danh sách sản phẩm hoặc kết quả đăng nhập thường cần được lấy hay xác nhận qua hệ thống phía máy chủ. Frontend không nên được hiểu là nơi lưu giữ mọi dữ liệu có thẩm quyền của ứng dụng.

> [!TIP] Theo dõi luồng
> Khi gặp một chức năng, hãy tự hỏi: người dùng nhìn thấy gì, thao tác gì, dữ liệu nào cần gửi và kết quả nào cần hiển thị?

> [!WARNING] Đừng nhập nhằng
> Một nút đăng nhập là thành phần giao diện; việc xác minh thông tin đăng nhập thuộc trách nhiệm xử lý phía backend. Nút bấm có thể khởi đầu quy trình nhưng không tự chứng minh danh tính người dùng.

Người phát triển backend cũng cần hiểu frontend cơ bản vì backend phục vụ các chức năng mà giao diện sử dụng. Khi biết người dùng nhập gì và cần nhận kết quả ra sao, người làm backend dễ xác định dữ liệu đầu vào, kết quả đầu ra và cách một chức năng được dùng trong thực tế. Tương tự, người làm frontend cần biết backend cung cấp dữ liệu và xử lý phần nào để không giả định rằng mọi nội dung đã có sẵn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến có ô tìm kiếm sản phẩm.

1. Người dùng nhập “balo” vào ô tìm kiếm. Ô nhập và nút tìm là phần frontend vì người dùng trực tiếp nhìn và thao tác với chúng.
2. Người dùng gửi tìm kiếm. Frontend lấy nội dung người dùng nhập và gửi yêu cầu khi cần tìm dữ liệu của cửa hàng.
3. Backend xử lý yêu cầu, tìm dữ liệu sản phẩm phù hợp và trả kết quả. Việc tìm kiếm dữ liệu và xử lý phía máy chủ thuộc phía backend.
4. Frontend nhận kết quả rồi hiển thị các thẻ sản phẩm, ảnh và giá. Nhờ vậy, thông tin hệ thống trở thành nội dung dễ xem và có thể tiếp tục tương tác.

Lý do cần cả hai phần: giao diện nhận thao tác và trình bày kết quả; backend xử lý dữ liệu dùng chung. Nếu người dùng chỉ mở một menu, thao tác đó có thể được phản hồi ngay trên giao diện mà không cần tìm sản phẩm ở máy chủ.

## 8. Thực hành

Hãy chọn một website quen thuộc, chẳng hạn trang bán hàng hoặc trang đăng nhập. Không cần viết mã. Ghi lại ba thành phần người dùng nhìn thấy và mô tả một thao tác có thể dẫn đến trao đổi với backend.

- [ ] Ghi tên ba thành phần giao diện cụ thể.
- [ ] Chọn một thao tác của người dùng.
- [ ] Nêu thông tin frontend cần gửi (nếu cần).
- [ ] Nêu kết quả backend có thể trả về và cách giao diện trình bày.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ví dụ với trang bán hàng: ô tìm kiếm, menu điều hướng và thẻ sản phẩm là ba thành phần giao diện. Khi người dùng tìm “balo”, frontend có thể gửi từ khóa đến backend. Backend trả về danh sách sản phẩm phù hợp; frontend hiển thị từng sản phẩm cùng thông tin như ảnh và giá. Menu điều hướng có thể mở ngay trên giao diện mà không cần yêu cầu tìm kiếm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm frontend với toàn bộ website** — frontend là phần giao diện và tương tác; ứng dụng còn có thể có backend và các thành phần hệ thống khác.
- **Nhầm frontend với thiết kế trang trí** — frontend còn nhận thao tác, gửi yêu cầu và trình bày dữ liệu trả về.
- **Nhầm nút bấm với xử lý nghiệp vụ** — nút là nơi khởi đầu thao tác; quy tắc và dữ liệu có thể được xử lý ở backend.
- **Nhầm mọi tương tác đều cần máy chủ** — một số thay đổi giao diện diễn ra tại chỗ, còn việc cần dữ liệu hoặc xử lý hệ thống thường cần backend.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Frontend là phần nào của ứng dụng web?
2. Kể tên những thành phần giao diện bạn gặp hằng ngày.
3. Frontend và backend khác nhau ở trách nhiệm nào?
4. Mô tả một thao tác người dùng đi từ giao diện đến backend rồi quay lại giao diện.

## 11. Câu hỏi ôn tập

### Câu 1

Frontend basics chủ yếu nói về phần nào của ứng dụng web?

A. Giao diện phía người dùng và các tương tác trực tiếp  
B. Phần cứng đặt trong trung tâm dữ liệu  
C. Hệ điều hành của máy chủ  
D. Quy trình tuyển dụng đội ngũ phát triển  

**Đáp án:** A. **Giải thích:** Frontend là phần người dùng nhìn thấy và tương tác; các lựa chọn còn lại không mô tả giao diện web.

### Câu 2

Thành phần nào sau đây là ví dụ về giao diện frontend?

A. Quy tắc sao lưu cơ sở dữ liệu  
B. Ô tìm kiếm trên trang web  
C. Hệ thống quản lý đơn hàng phía sau  
D. Bộ xử lý của máy chủ  

**Đáp án:** B. **Giải thích:** Ô tìm kiếm được người dùng nhìn thấy và nhập liệu trực tiếp; các lựa chọn kia thuộc hạ tầng hoặc xử lý phía sau.

### Câu 3

Trách nhiệm nào phù hợp nhất với backend?

A. Sắp xếp vị trí các thẻ sản phẩm trên màn hình  
B. Hiển thị nhãn trên nút đăng nhập  
C. Xử lý logic và dữ liệu phía máy chủ  
D. Chọn màu nền cho menu điều hướng  

**Đáp án:** C. **Giải thích:** Backend xử lý logic, dữ liệu và hệ thống; các lựa chọn khác mô tả trình bày giao diện.

### Câu 4

Vì sao người làm backend nên hiểu kiến thức frontend cơ bản? (chọn nhiều)

A. Để hiểu dữ liệu và kết quả mà giao diện cần trao đổi  
B. Để thay thế hoàn toàn công việc của người dùng  
C. Để hình dung cách chức năng phía máy chủ được sử dụng  
D. Để mọi thao tác đều chuyển thành xử lý giao diện  

**Đáp án:** A, C. **Giải thích:** Hiểu giao diện giúp xác định đầu vào, đầu ra và bối cảnh sử dụng chức năng; không khiến backend thay thế người dùng hay biến mọi việc thành frontend.

### Câu 5

Đúng hay sai: Khi người dùng bấm nút trên giao diện, mọi trường hợp đều bắt buộc phải gửi yêu cầu đến backend.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một số thao tác như mở menu có thể xử lý trên giao diện; chỉ thao tác cần dữ liệu hoặc xử lý phía máy chủ mới cần yêu cầu phù hợp.

### Câu 6

Giả sử người dùng chọn “Thêm vào giỏ” trên trang bán hàng. Phần nào trực tiếp nhận thao tác và phần nào có thể xử lý dữ liệu đơn hàng?

**Đáp án:** Frontend trực tiếp nhận thao tác và hiển thị phản hồi; backend có thể xử lý dữ liệu giỏ hàng hoặc đơn hàng theo chức năng của hệ thống.

### Câu 7

Mô tả ngắn cách frontend và backend phối hợp khi trang bán hàng tìm sản phẩm.

**Đáp án:** Frontend nhận từ khóa và gửi yêu cầu tìm kiếm khi cần; backend xử lý yêu cầu, trả kết quả, rồi frontend hiển thị sản phẩm cho người dùng.

## 12. Tóm tắt kiến thức

- Frontend basics là nền tảng về giao diện phía người dùng và tương tác trực tiếp.
- Giao diện có thể gồm nút, menu, biểu mẫu, bảng dữ liệu, thẻ sản phẩm và thông báo.
- Frontend hiển thị nội dung, tổ chức bố cục, nhận thao tác và trình bày kết quả.
- Backend xử lý logic, dữ liệu và hệ thống phía máy chủ.
- Frontend và backend phối hợp: giao diện gửi yêu cầu khi cần, backend trả dữ liệu hoặc kết quả để giao diện hiển thị.
- Người học backend cũng cần hình dung người dùng thao tác thế nào và chức năng được dùng ra sao.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Khái niệm nhập môn phát triển web
- Mô hình client-server

## 14. Bài học tiếp theo

[HTML, CSS và JavaScript cùng tạo nên trang web](./02-html-css-va-javascript-cung-tao-nen-trang-web.md) sẽ giúp bạn nhận diện ba công nghệ cốt lõi thường dùng để xây dựng frontend.
