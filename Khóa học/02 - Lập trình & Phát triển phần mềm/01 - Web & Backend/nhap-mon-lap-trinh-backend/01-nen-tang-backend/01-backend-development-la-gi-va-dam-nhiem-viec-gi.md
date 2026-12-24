---
id: "backend--01"
title: "Backend Development là gì và đảm nhiệm việc gì"
description: "Giải thích được backend làm gì, phân biệt với frontend và mô tả luồng xử lý một thao tác mua hàng."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "kien-truc-ung-dung", "nen-tang"]
objectives:
  - "Giải thích backend development và vai trò của backend trong ứng dụng web."
  - "So sánh nhiệm vụ của backend và frontend qua ví dụ cụ thể."
  - "Liệt kê các công việc backend thường xử lý trong ứng dụng mua hàng."
  - "Mô tả theo thứ tự luồng xử lý một request từ giao diện đến dữ liệu và quay lại."
prerequisites:
  - "Khuyến nghị biết Biết sử dụng máy tính, quản lý tệp và thao tác cơ bản với dòng lệnh; chưa cần kinh nghiệm backend"
assessment: true
---

# Backend Development là gì và đảm nhiệm việc gì
> [!SUMMARY] Tóm tắt nhanh
> Backend là phần xử lý phía sau ứng dụng: tiếp nhận dữ liệu, áp dụng quy tắc nghiệp vụ, làm việc với dữ liệu và trả kết quả cho giao diện. Hiểu ranh giới giữa backend và frontend giúp bạn biết một ứng dụng web được tạo nên từ những phần nào.

## 1. Tổng quan
Khi dùng một website, bạn thường nhìn thấy nút bấm, biểu mẫu, hình ảnh và thông báo. Nhưng thao tác như đăng nhập hay đặt hàng còn cần kiểm tra dữ liệu, áp dụng quy tắc và lưu kết quả ở nơi đáng tin cậy. Phần mềm xử lý những việc phía sau này được gọi là backend. Bài này mở đầu module về backend và kiến trúc ứng dụng; các bài tiếp theo sẽ lần lượt phân tích request đăng nhập, server, API, cơ sở dữ liệu và cách tổ chức luồng xử lý.

## 2. Mục tiêu học tập
- [ ] Giải thích backend development và vai trò của backend trong ứng dụng web.
- [ ] So sánh nhiệm vụ của backend và frontend qua ví dụ cụ thể.
- [ ] Liệt kê các công việc backend thường xử lý trong ứng dụng mua hàng.
- [ ] Mô tả theo thứ tự luồng xử lý một request từ giao diện đến dữ liệu và quay lại.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết sử dụng máy tính, quản lý tệp và thao tác cơ bản với dòng lệnh; chưa cần kinh nghiệm backend. Bài giải thích đủ để bạn học độc lập.

Hai ý cần nhớ: một ứng dụng có thể gồm nhiều phần phối hợp; dữ liệu người dùng nhập cần được kiểm tra trước khi hệ thống sử dụng hoặc lưu lại.

## 4. Thử đoán trước
1. Khi bấm “Đặt hàng”, phần nào kiểm tra tồn kho và tính tổng tiền?
2. Nếu giao diện hiển thị thông báo thành công, điều đó có tự chứng minh đơn hàng đã được lưu không?
3. Vì sao không nên để giao diện tự quyết định người dùng có quyền xem đơn hàng hay không?

## 5. Kiến thức cốt lõi

### 5.1. Backend development là gì
**Backend development** (phát triển phần phía sau) là quá trình xây dựng và duy trì phần xử lý của ứng dụng mà người dùng thường không nhìn thấy trực tiếp. Backend nhận dữ liệu từ người dùng hoặc phần giao diện, xử lý **business logic** (logic nghiệp vụ), làm việc với dữ liệu, áp dụng kiểm tra bảo mật và gửi kết quả trở lại giao diện.

“Không nhìn thấy trực tiếp” không có nghĩa backend không ảnh hưởng trải nghiệm. Nếu backend trả danh sách sản phẩm sai, giao diện dù đẹp vẫn hiển thị nội dung sai. Nếu backend không lưu đơn hàng, việc màn hình vừa hiện chữ “Đã đặt” không thể thay thế kết quả lưu trữ thật.

### 5.2. Backend và frontend phối hợp
**Frontend** (phần giao diện phía người dùng) là phần người dùng nhìn thấy và tương tác, chẳng hạn nút, biểu mẫu, danh sách sản phẩm và trạng thái đang tải. Backend là phần tiếp nhận yêu cầu và quyết định hệ thống cần làm gì dựa trên dữ liệu, quy tắc và quyền hạn.

| Khía cạnh | Frontend | Backend |
|---|---|---|
| Người dùng thường thấy | Bố cục, nội dung, nút bấm | Không trực tiếp thấy; nhận ra qua kết quả ứng dụng |
| Việc tiêu biểu | Thu thập dữ liệu, trình bày kết quả | Kiểm tra, áp dụng nghiệp vụ, lưu và truy xuất dữ liệu |
| Ví dụ khi đặt hàng | Hiển thị giỏ hàng và nút đặt | Kiểm tra sản phẩm, tính tiền, lưu đơn |
| Giới hạn | Có thể bị thay đổi trên thiết bị người dùng | Cũng cần được thiết kế, kiểm tra và bảo vệ đúng cách |

Hai phần thường trao đổi với nhau. Frontend gửi thông tin cần xử lý; backend phản hồi kết quả để frontend trình bày. Một ứng dụng có thể có nhiều giao diện khác nhau cùng dùng chung backend, chẳng hạn website và ứng dụng di động.

### 5.3. Những việc backend đảm nhiệm
Backend có thể nhận dữ liệu từ người dùng, kiểm tra tính hợp lệ, thực hiện logic nghiệp vụ, đọc hoặc ghi dữ liệu, kiểm tra bảo mật và phản hồi cho giao diện. Các nhiệm vụ này gắn kết với nhau: hệ thống cần biết yêu cầu là gì, dữ liệu có phù hợp không, người gửi được phép làm gì, rồi mới quyết định thao tác nào được thực hiện.

Trong ứng dụng mua hàng, đăng nhập cần kiểm tra thông tin tài khoản. Tìm sản phẩm cần lấy danh sách phù hợp từ dữ liệu. Thêm sản phẩm vào giỏ có thể cần kiểm tra mã sản phẩm. Đặt hàng cần tính tổng tiền và ghi nhận đơn. Thanh toán cần phối hợp với quy trình thanh toán phù hợp; backend không nên chỉ tin số tiền do giao diện gửi lên.

### 5.4. Các thành phần thường gặp
**Server** (máy chủ) là máy hoặc môi trường chạy phần mềm backend và nhận yêu cầu qua mạng. **API** (giao diện lập trình ứng dụng) là cách các phần mềm quy định việc gửi yêu cầu và nhận dữ liệu, giúp frontend gọi chức năng backend. **Database** (cơ sở dữ liệu) là nơi tổ chức lưu trữ và truy xuất dữ liệu như tài khoản, sản phẩm và đơn hàng.

**Authentication** (xác thực) trả lời câu hỏi “người gửi là ai?”. **Authorization** (phân quyền) trả lời “người này được phép làm gì?”. Chẳng hạn, hệ thống xác thực một khách hàng đã đăng nhập, rồi phân quyền để khách chỉ xem đơn của mình. Đây là những khái niệm nền tảng; các bài sau sẽ tách chúng ra giải thích kỹ hơn.

### 5.5. Sơ đồ một request
**Request** (yêu cầu) là thông tin mà một phần mềm gửi để đề nghị phần khác thực hiện việc gì. **Response** (phản hồi) là kết quả được gửi lại. Sơ đồ sau cho thấy luồng khái quát; cách triển khai thực tế có thể có thêm nhiều lớp xử lý.

```mermaid
flowchart LR
A["Người dùng thao tác"] --> B["Frontend gửi request"]
B --> C["Backend kiểm tra và xử lý"]
C --> D["Đọc hoặc ghi database"]
D --> C
C --> E["Backend gửi response"]
E --> F["Frontend hiển thị kết quả"]
```

## 6. Giải thích chi tiết
Luồng này tồn tại vì giao diện và dữ liệu bền vững có vai trò khác nhau. Giao diện giúp người dùng nhập và xem thông tin. Backend là nơi áp dụng quy tắc dùng chung, còn database giữ dữ liệu qua những lần người dùng mở lại ứng dụng. Backend có thể từ chối yêu cầu không hợp lệ hoặc không được phép, thay vì để mọi thao tác trên màn hình mặc nhiên được chấp nhận.

Một request thường bắt đầu khi người dùng thực hiện thao tác. Frontend tạo yêu cầu có dữ liệu cần thiết. Backend kiểm tra cấu trúc dữ liệu, trạng thái người dùng và quyền truy cập; sau đó chạy logic nghiệp vụ. Nếu cần, backend đọc hoặc ghi database. Cuối cùng, backend gửi phản hồi để frontend cập nhật màn hình. Mỗi bước có thể thất bại: dữ liệu sai, người dùng chưa đăng nhập, không có quyền, hoặc dữ liệu cần thiết không tồn tại. Giao diện nên trình bày kết quả phù hợp thay vì giả định mọi yêu cầu đều thành công.

> [!TIP] Chia vai trò
> Hãy hỏi “ai trình bày?” và “ai quyết định, lưu trữ?”. Câu hỏi thứ nhất thường dẫn đến frontend; câu thứ hai thường dẫn đến backend và database.

> [!WARNING] Không tin giao diện
> Dữ liệu gửi từ frontend có thể bị sửa trước khi tới backend. Backend cần tự kiểm tra dữ liệu và quyền hạn trước thao tác quan trọng; ẩn một nút trên giao diện không thay thế kiểm tra ở backend.

> [!NOTE] Ranh giới linh hoạt
> Phân chia frontend và backend là cách tổ chức trách nhiệm, không phải cam kết rằng mọi ứng dụng đều có hai nhóm mã tách biệt hoàn toàn. Một số hệ thống kết xuất giao diện ở server, nhưng vẫn có phần trình bày và phần xử lý nghiệp vụ cần được phân biệt về trách nhiệm.

Backend cũng có giới hạn. Nó không tự làm giao diện dễ dùng, không thể đảm bảo mọi dịch vụ bên ngoài luôn sẵn sàng và không nên chứa toàn bộ logic bất kể mục đích. Cần phân công hợp lý để quy tắc nghiệp vụ có thể kiểm tra, dữ liệu được bảo vệ và giao diện nhận được kết quả rõ ràng.

## 7. Ví dụ minh họa
Giả sử bạn đang dùng ứng dụng mua hàng và bấm đặt một sản phẩm. Một cách lần theo thao tác là:

1. Frontend thu thập mã sản phẩm, số lượng và thông tin phiên đăng nhập, rồi gửi request. Lý do: backend cần dữ liệu để biết thao tác nào đang được yêu cầu.
2. Backend kiểm tra người dùng đã được xác thực và có quyền đặt hàng. Lý do: không thể chỉ dựa vào việc màn hình đang hiển thị tên người dùng.
3. Backend kiểm tra sản phẩm và số lượng, rồi tính tổng tiền theo quy tắc nghiệp vụ. Lý do: dữ liệu do thiết bị gửi lên có thể sai hoặc bị chỉnh sửa.
4. Backend lưu đơn hàng vào database nếu yêu cầu hợp lệ. Lý do: đơn cần được ghi nhận để có thể truy xuất sau đó.
5. Backend phản hồi kết quả; frontend hiển thị trạng thái phù hợp. Lý do: giao diện chỉ nên báo thành công sau khi nhận kết quả xử lý, không tự suy đoán rằng thao tác đã hoàn tất.

## 8. Thực hành
**Đề bài:** Với thao tác “thêm một sản phẩm vào giỏ hàng”, hãy viết một luồng ngắn từ lúc bấm nút đến lúc thấy kết quả. Ghi rõ frontend làm gì, backend kiểm tra gì, database có thể được dùng ra sao và frontend nhận phản hồi nào.

- [ ] Nêu được dữ liệu frontend cần gửi.
- [ ] Nêu ít nhất một điều backend phải kiểm tra.
- [ ] Phân biệt thao tác trình bày với thao tác xử lý hoặc lưu dữ liệu.
- [ ] Mô tả kết quả backend trả về và cách frontend hiển thị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Frontend gửi mã sản phẩm và số lượng khi người dùng bấm thêm vào giỏ. Backend kiểm tra dữ liệu và người dùng, rồi áp dụng quy tắc của giỏ hàng. Nếu hệ thống lưu giỏ trong database, backend cập nhật dữ liệu tại đó; nếu cách thiết kế lưu giỏ khác, backend vẫn cần xử lý theo quy tắc của ứng dụng. Backend phản hồi thành công hoặc lý do không thể thêm; frontend dùng phản hồi để cập nhật giỏ hoặc hiện thông báo lỗi.

</details>

## 9. Những lỗi thường gặp
- **Nhầm backend với frontend** — frontend chủ yếu thu thập và trình bày tương tác; backend xử lý yêu cầu, quy tắc và dữ liệu phía sau.
- **Nhầm ẩn nút với phân quyền** — ẩn nút chỉ thay đổi giao diện; backend vẫn phải kiểm tra quyền khi nhận yêu cầu.
- **Nhầm response với việc đã lưu** — cần xác định phản hồi có dựa trên thao tác lưu thành công hay không; giao diện tự hiện thông báo không chứng minh dữ liệu đã được ghi.
- **Nhầm authentication với authorization** — xác thực nhận diện người gửi; phân quyền quyết định người đó được phép thực hiện hành động nào.

## 10. Giải thích bằng lời của bạn
1. Backend development là gì? Hãy giải thích bằng một câu của bạn.
2. Trong ví dụ mua hàng, frontend và backend mỗi phần làm những việc nào?
3. Vì sao backend phải kiểm tra yêu cầu thay vì tin mọi dữ liệu từ giao diện?
4. Hãy mô tả một request và response bạn gặp trong ứng dụng quen thuộc.

## 11. Câu hỏi ôn tập
### Câu 1
Backend development chủ yếu là quá trình nào?

A. Xây dựng phần xử lý phía sau ứng dụng, gồm nghiệp vụ và dữ liệu  
B. Chỉ chọn màu sắc, cỡ chữ và bố cục màn hình  
C. Chỉ tạo hình ảnh để website tải nhanh hơn  
D. Chỉ viết hướng dẫn sử dụng cho người dùng  

**Đáp án:** A. **Giải thích:** Backend xử lý yêu cầu, nghiệp vụ và dữ liệu; các lựa chọn còn lại mô tả việc trình bày hoặc tài liệu.

### Câu 2
Trong thao tác đặt hàng, việc nào thường thuộc backend?

A. Chọn màu nút đặt hàng  
B. Kiểm tra thông tin, tính tiền và lưu đơn  
C. Đặt vị trí biểu tượng trong trang  
D. Chọn kiểu chữ cho tên sản phẩm  

**Đáp án:** B. **Giải thích:** Kiểm tra và xử lý đơn là nhiệm vụ phía sau; các việc khác thuộc trình bày giao diện.

### Câu 3
Phát biểu nào phân biệt đúng authentication và authorization?

A. Cả hai đều chỉ là cách trình bày biểu mẫu đăng nhập  
B. Authentication lưu sản phẩm, authorization tính tiền  
C. Authentication xác định người dùng; authorization xác định quyền được làm  
D. Authentication hiển thị trang; authorization gửi ảnh  

**Đáp án:** C. **Giải thích:** Xác thực nhận diện người gửi, còn phân quyền kiểm tra hành động được phép.

### Câu 4
Chọn các việc backend có thể đảm nhiệm trong ứng dụng mua hàng (chọn nhiều).

A. Kiểm tra tài khoản khi đăng nhập  
B. Chọn khoảng cách giữa các nút trên màn hình  
C. Tính tổng tiền và lưu đơn hàng  
D. Lấy danh sách sản phẩm từ database  

**Đáp án:** A, C, D. **Giải thích:** Backend có thể kiểm tra tài khoản, tính và lưu đơn, truy xuất sản phẩm; khoảng cách nút thuộc phần trình bày.

### Câu 5
Đúng hay sai: Nếu frontend ẩn nút quản trị, backend không cần kiểm tra quyền quản trị khi nhận request.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ẩn nút không ngăn được mọi request bị tạo hoặc sửa; backend vẫn phải kiểm tra quyền.

### Câu 6
Vai trò chính của database trong luồng xử lý backend là gì?

A. Tạo bố cục cho trang web  
B. Thay thế mọi kiểm tra quyền truy cập  
C. Giúp người dùng bấm vào các nút  
D. Lưu trữ và hỗ trợ truy xuất dữ liệu của ứng dụng  

**Đáp án:** D. **Giải thích:** Database tổ chức lưu và truy xuất dữ liệu; nó không thay thế giao diện hay logic kiểm tra quyền.

### Câu 7
Vì sao frontend không nên tự thông báo đặt hàng thành công trước khi nhận kết quả từ backend?

**Đáp án:** Vì yêu cầu có thể bị từ chối hoặc không lưu được. Frontend nên dựa vào phản hồi của backend để hiển thị trạng thái đúng với kết quả xử lý.

## 12. Tóm tắt kiến thức
- Backend development xây dựng phần xử lý phía sau ứng dụng, gồm nhận dữ liệu, logic nghiệp vụ, dữ liệu và kiểm tra bảo mật.
- Frontend là phần người dùng nhìn thấy và tương tác; hai phần trao đổi qua request và response.
- Server chạy backend, API quy định cách phần mềm trao đổi, database lưu trữ và truy xuất dữ liệu.
- Authentication xác định người gửi; authorization xác định họ được phép làm gì.
- Backend cần tự kiểm tra dữ liệu và quyền, rồi phản hồi kết quả để frontend trình bày.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Danh sách khái niệm tự đọc thêm: Backend development, frontend development, API, database, authentication, authorization, request-response.

## 14. Bài học tiếp theo
Tiếp tục với [Vai trò backend và quy trình xử lý request đăng nhập](./02-vai-tro-backend-va-quy-trinh-xu-ly-request-dang-nhap.md) để theo dõi cụ thể hơn cách backend xử lý một yêu cầu đăng nhập.
