---
id: "webdev--37"
title: "Kiểm thử, xử lý lỗi và ghi log"
description: "Bạn sẽ biết cách kiểm thử API, thiết kế phản hồi lỗi nhất quán, ghi log an toàn và tái hiện sự cố để tìm nguyên nhân."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "api", "kiem-thu", "ghi-log"]
objectives:
  - "Giải thích được vai trò của kiểm thử đơn vị và kiểm thử tích hợp cho API."
  - "Vận dụng được kiểm thử đầu vào và trường hợp lỗi để kiểm tra hành vi API."
  - "Thiết kế được cấu trúc phản hồi lỗi nhất quán và log có ngữ cảnh mà không lộ bí mật."
  - "Liệt kê được các bước tái hiện và khoanh vùng một lỗi."
prerequisites:
  - "Xác thực, phân quyền và bảo mật web"
assessment: true
---

# Kiểm thử, xử lý lỗi và ghi log
> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách kiểm tra API cả khi hoạt động bình thường lẫn khi đầu vào hoặc hệ thống gặp sự cố. Kiểm thử, phản hồi lỗi rõ ràng và log an toàn giúp tìm nguyên nhân mà không làm lộ dữ liệu nhạy cảm.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một API có thể trả kết quả đúng trong tình huống thuận lợi nhưng vẫn thất bại khi thiếu dữ liệu, dữ liệu sai định dạng hoặc dịch vụ phụ trợ không sẵn sàng. Người phát triển cần kiểm tra các hành vi đó trước khi thay đổi được đưa vào sử dụng. Khi lỗi xuất hiện, API cần trả thông tin nhất quán cho phía gọi, còn log cần giúp nhóm phát triển hiểu chuyện gì đã xảy ra. Bài này nối kiến thức về API, dữ liệu và bảo mật với công việc vận hành ở bài tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích được vai trò của kiểm thử đơn vị và kiểm thử tích hợp cho API.
- [ ] Vận dụng được kiểm thử đầu vào và trường hợp lỗi để kiểm tra hành vi API.
- [ ] Thiết kế được cấu trúc phản hồi lỗi nhất quán và log có ngữ cảnh mà không lộ bí mật.
- [ ] Liệt kê được các bước tái hiện và khoanh vùng một lỗi.

## 3. Kiến thức cần chuẩn bị
Nên xem lại [Xác thực, phân quyền và bảo mật web](./03-xac-thuc-phan-quyen-va-bao-mat-web.md). Hãy nhớ API nhận yêu cầu, kiểm tra quyền và dữ liệu, sau đó trả phản hồi; mã trạng thái HTTP cho biết khái quát kết quả xử lý. Đầu vào từ client luôn cần được kiểm tra ở phía máy chủ, kể cả khi giao diện đã kiểm tra trước.

## 4. Thử đoán trước
1. Nếu hàm kiểm tra email hoạt động riêng lẻ nhưng API vẫn lưu sai dữ liệu, bạn cần kiểm tra ở lớp nào?
2. Khi API báo lỗi máy chủ, nên gửi toàn bộ nội dung ngoại lệ cho trình duyệt không?
3. Log nào giúp nối yêu cầu của người dùng với lỗi mà không cần ghi mật khẩu?

## 5. Kiến thức cốt lõi

### 5.1. Kiểm thử đơn vị và kiểm thử tích hợp
**Unit test** (kiểm thử đơn vị) kiểm tra một phần nhỏ, thường là một hàm hoặc thành phần, trong điều kiện có thể kiểm soát. Ví dụ, hàm kiểm tra dữ liệu tạo tài khoản cần từ chối email sai định dạng và mật khẩu quá ngắn. Bài kiểm thử nên kiểm tra kết quả mong đợi, không phụ thuộc cơ sở dữ liệu thật.

**Integration test** (kiểm thử tích hợp) kiểm tra nhiều thành phần phối hợp. Với API, bài kiểm thử có thể gửi HTTP request đến route, đi qua xác thực, logic nghiệp vụ và lớp truy cập dữ liệu, rồi kiểm tra status cùng response. Kiểm thử đơn vị thường nhanh và khoanh vùng nguyên nhân dễ hơn; kiểm thử tích hợp xác nhận các phần kết nối đúng nhưng cần chuẩn bị môi trường và dữ liệu.

| Loại kiểm thử | Phạm vi | Ví dụ với API | Điều cần lưu ý |
|---|---|---|---|
| Kiểm thử đơn vị | Một hàm hoặc thành phần | Hàm tính tổng giỏ hàng | Thay thế phụ thuộc ngoài nếu cần |
| Kiểm thử tích hợp | Nhiều thành phần phối hợp | Gửi request tạo đơn và kiểm tra bản ghi | Dùng cấu hình dữ liệu kiểm thử riêng |

### 5.2. Kiểm tra đầu vào và trường hợp lỗi
**Input validation** (kiểm tra đầu vào) xác nhận dữ liệu có đúng kiểu, định dạng, giới hạn và quy tắc nghiệp vụ không. Ví dụ minh họa: API tạo bài viết yêu cầu tiêu đề không rỗng, nội dung là chuỗi và người gửi có quyền tạo bài. Kiểm tra cần được thực hiện trên server vì client có thể bị bỏ qua hoặc bị thay đổi.

Không chỉ kiểm tra đầu vào hợp lệ. Hãy nghĩ đến thiếu trường, trường thừa, kiểu sai, giá trị ngoài giới hạn, định danh không tồn tại, người dùng không có quyền, dữ liệu trùng và lỗi phụ thuộc như cơ sở dữ liệu mất kết nối. Với từng trường hợp, xác định API phải từ chối ra sao và trạng thái dữ liệu có được giữ nguyên không.

### 5.3. Phản hồi lỗi nhất quán
Một **error response** (phản hồi lỗi) nên có cấu trúc ổn định để frontend có thể xử lý mà không phải đoán. Các trường có thể gồm mã lỗi máy đọc được, thông báo ngắn cho người dùng và chi tiết trường không hợp lệ khi phù hợp. Mã HTTP cần phản ánh loại kết quả: dữ liệu không hợp lệ, chưa xác thực, không đủ quyền, không tìm thấy tài nguyên hoặc lỗi nội bộ là các tình huống khác nhau.

Ví dụ minh họa, API có thể trả JSON dạng `{"error":{"code":"VALIDATION_ERROR","message":"Dữ liệu không hợp lệ","details":{"email":"Email không đúng định dạng"}}}` cùng status phù hợp. Với lỗi nội bộ, phản hồi công khai nên nói yêu cầu chưa xử lý được và đưa mã tương quan; không gửi stack trace, truy vấn SQL hay thông tin cấu hình cho client.

### 5.4. Log có ngữ cảnh và an toàn
**Logging** (ghi log) là lưu sự kiện để theo dõi và điều tra. Log hữu ích thường có thời điểm, mức độ, tên thao tác, kết quả, định danh yêu cầu và thông tin lỗi đã được làm sạch. **Context** (ngữ cảnh) giúp hiểu log thuộc yêu cầu nào và xảy ra tại bước nào; một request ID có thể được truyền qua các thành phần để nối các dòng log liên quan.

Không ghi mật khẩu, token, cookie phiên, khóa bí mật hoặc toàn bộ dữ liệu cá nhân nhạy cảm. Log cần đủ để tìm sự cố nhưng phải giới hạn dữ liệu, quyền truy cập và thời gian lưu theo chính sách của ứng dụng. Hãy tránh ghi nội dung đầu vào nguyên vẹn nếu nó có thể chứa bí mật.

### 5.5. Luồng xử lý một yêu cầu lỗi

```mermaid
flowchart TD
A["Nhận yêu cầu"] --> B["Kiểm tra đầu vào và quyền"]
B --> C["Thực hiện nghiệp vụ"]
C --> D["Trả kết quả thành công"]
B --> E["Tạo phản hồi lỗi phù hợp"]
C --> F["Ghi log có ngữ cảnh"]
E --> G["Trả lỗi an toàn cho client"]
F --> G
```

## 6. Giải thích chi tiết
Kiểm thử có giá trị khi nêu rõ điều kiện đầu vào, hành động và kết quả kỳ vọng. Một tên kiểm thử như “email thiếu ký tự @ bị từ chối” thường dễ hiểu hơn “test email”. Khi kiểm tra API, hãy xét cả status, cấu trúc JSON và tác động dữ liệu. Nếu request bị từ chối, chẳng hạn, không nên tạo bản ghi dở dang.

**Test case** (ca kiểm thử) nên bao phủ đường đi bình thường và các ranh giới. Với trường số lượng từ 1 đến 20, có thể kiểm tra giá trị hợp lệ, nhỏ hơn giới hạn, lớn hơn giới hạn, chuỗi thay vì số và trường bị thiếu. Các con số chỉ là ví dụ minh họa cho quy tắc giả định của API, không phải chuẩn chung.

> [!TIP] Bắt đầu nhỏ
> Viết kiểm thử cho một quy tắc có thể quan sát được, như “thiếu tiêu đề thì trả lỗi validation”. Sau đó thêm kiểm thử tích hợp để xác nhận route thật trả đúng status và cấu trúc.

Phân biệt lỗi do người gọi với lỗi nội bộ giúp chọn phản hồi phù hợp. Dữ liệu không hợp lệ không nên được ghi log như sự cố nghiêm trọng mỗi lần xảy ra, nhưng có thể cần thống kê hoặc theo dõi ở mức phù hợp. Ngược lại, lỗi không dự kiến trong xử lý nội bộ cần được ghi lại để điều tra. Dù vậy, đừng để log tự động biến thành nơi lưu dữ liệu nhạy cảm.

> [!WARNING] Giữ bí mật
> Không gửi stack trace, token hay mật khẩu trong response hoặc log. Hãy dùng mã lỗi và request ID để người dùng báo sự cố, còn nhóm phát triển tra cứu log được bảo vệ.

Khi lỗi khó tái hiện, cần ghi nhận điều kiện chứ không chỉ ghi “API hỏng”. Lưu endpoint và phương thức, loại dữ liệu đầu vào đã được ẩn hoặc rút gọn, trạng thái xác thực/phân quyền, môi trường, thời điểm, phiên bản ứng dụng nếu có, bước thao tác và kết quả quan sát. Tạo lại trên dữ liệu kiểm thử, không thử bằng bí mật hoặc dữ liệu thật không cần thiết. Nếu chưa chắc nguyên nhân, thay đổi từng điều kiện một để khoanh vùng.

## 7. Ví dụ minh họa
Giả sử một ứng dụng có API tạo công việc, nhưng người dùng báo rằng đôi khi API trả lỗi khi gửi tiêu đề trống.

1. **Ghi nhận cách tái hiện.** Xác định endpoint, phương thức, trạng thái đăng nhập và request tối thiểu có tiêu đề rỗng. Dùng dữ liệu kiểm thử, bỏ token khỏi bản ghi chia sẻ. Việc này giúp người khác gửi lại cùng tình huống.
2. **Đặt kỳ vọng.** Tiêu đề rỗng phải bị từ chối trước khi ghi dữ liệu. Chọn status lỗi đầu vào, mã lỗi ổn định như `VALIDATION_ERROR`, thông báo dễ hiểu và chi tiết chỉ rõ trường `title`.
3. **Thêm unit test.** Kiểm tra hàm xác thực từ chối chuỗi rỗng, đồng thời chấp nhận một tiêu đề hợp lệ. Tách phép kiểm tra này giúp biết quy tắc nghiệp vụ có đúng không.
4. **Thêm integration test.** Gửi request qua route thật với tiêu đề rỗng; kiểm tra status, JSON có cấu trúc dự kiến và không có công việc mới được lưu. Điều này xác nhận route đã nối đúng bộ xác thực và xử lý dữ liệu.
5. **Ghi log an toàn.** Ghi mức độ phù hợp, thao tác tạo công việc, request ID, mã lỗi và kết quả từ chối. Không cần ghi token hoặc toàn bộ request để nhận ra sự kiện.
6. **Tìm nguyên nhân.** Nếu unit test qua nhưng integration test sai, kiểm tra thứ tự middleware, cách đọc JSON và ánh xạ lỗi thành response. So sánh log theo request ID để biết lỗi dừng ở bước nào.

## 8. Thực hành
Tự thiết kế kiểm thử cho API `POST /tasks` nhận `title` và tạo công việc. Quy tắc giả định: `title` phải là chuỗi không rỗng; người gọi cần đăng nhập. Hãy ghi kết quả mong đợi cho tiêu đề hợp lệ, tiêu đề rỗng, thiếu xác thực và lỗi lưu dữ liệu.

- [ ] Viết hai ca unit test cho hàm kiểm tra tiêu đề.
- [ ] Viết ít nhất ba ca integration test, gồm một ca thành công và hai ca lỗi.
- [ ] Chọn cấu trúc JSON ổn định cho lỗi validation và lỗi nội bộ.
- [ ] Liệt kê ngữ cảnh log cần có và dữ liệu cần loại bỏ.
- [ ] Mô tả cách tái hiện lỗi mà không chia sẻ token.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Unit test: tiêu đề như `"Mua sách"` được chấp nhận; chuỗi rỗng bị từ chối. Integration test: yêu cầu hợp lệ khi đã đăng nhập trả kết quả tạo thành công; tiêu đề rỗng trả lỗi validation và không tạo dữ liệu; không có thông tin xác thực trả lỗi xác thực. Nếu lưu dữ liệu thất bại, API trả lỗi nội bộ với thông báo chung và mã tương quan. Log có request ID, thao tác, mã lỗi và trạng thái; loại token, cookie và nội dung bí mật. Để tái hiện, dùng môi trường kiểm thử, request đã loại thông tin xác thực thật, cùng các bước và dữ liệu giả lập.

</details>

## 9. Những lỗi thường gặp
- **Nhầm kiểm thử đơn vị với kiểm thử tích hợp** — đơn vị khoanh vùng một phần nhỏ; tích hợp xác nhận nhiều thành phần phối hợp qua ranh giới thực.
- **Nhầm kiểm tra giao diện với kiểm tra đầu vào phía server** — client giúp người dùng nhập thuận tiện, server vẫn phải xác thực vì request có thể gửi trực tiếp.
- **Nhầm log chi tiết với log hữu ích** — ghi thật nhiều có thể làm lộ bí mật; log tốt chứa ngữ cảnh cần thiết và dữ liệu đã giới hạn.
- **Nhầm thông báo lỗi công khai với thông tin điều tra nội bộ** — client cần thông báo an toàn, nhóm phát triển dùng log bảo vệ và mã tương quan để tra cứu.

## 10. Giải thích bằng lời của bạn
1. Kiểm thử đơn vị và kiểm thử tích hợp khác nhau ở phạm vi nào?
2. Vì sao API cần kiểm tra dữ liệu ở phía server dù frontend đã kiểm tra?
3. Một phản hồi lỗi nhất quán giúp frontend xử lý ra sao?
4. Bạn sẽ lưu ngữ cảnh nào để tái hiện lỗi mà không ghi bí mật?

## 11. Câu hỏi ôn tập

### Câu 1
Kiểm thử đơn vị phù hợp nhất để kiểm tra điều gì?

A. Một hàm xác thực tiêu đề với các đầu vào đã chọn  
B. Toàn bộ hệ thống đăng nhập, cơ sở dữ liệu và API trên môi trường thật  
C. Khả năng phục hồi của nhiều máy chủ khi tăng tải  
D. Việc người dùng có hiểu bố cục trang chủ hay không  

**Đáp án:** A. **Giải thích:** Kiểm thử đơn vị tập trung vào một hàm hoặc thành phần; các lựa chọn còn lại thuộc phạm vi rộng hoặc không phải kiểm tra đơn vị.

### Câu 2
Kiểm thử tích hợp cho API chủ yếu xác nhận điều gì?

A. Màu sắc nút gửi trên mọi kích thước màn hình  
B. Các thành phần như route, xử lý nghiệp vụ và lưu dữ liệu phối hợp đúng  
C. Một biểu thức điều kiện luôn trả cùng kết quả trong bộ nhớ  
D. Người dùng có nhớ tên mọi trường dữ liệu hay không  

**Đáp án:** B. **Giải thích:** Kiểm thử tích hợp kiểm tra sự phối hợp giữa nhiều thành phần; các lựa chọn khác không xác nhận luồng API và dữ liệu.

### Câu 3
Một API gặp lỗi nội bộ không dự kiến. Cách phản hồi nào phù hợp nhất?

A. Trả stack trace đầy đủ để người gọi tự tìm lỗi  
B. Trả thông báo chung, mã tương quan và ghi log nội bộ an toàn  
C. Trả mật khẩu cấu hình để nhóm phát triển kiểm tra  
D. Trả thành công để tránh làm frontend hiển thị cảnh báo  

**Đáp án:** B. **Giải thích:** Phản hồi cần an toàn và có mã hỗ trợ tra cứu; stack trace và bí mật không được gửi cho client, còn giả báo thành công che giấu lỗi.

### Câu 4
Những nội dung nào có thể giúp log gắn kết các sự kiện của một yêu cầu mà không ghi bí mật? (chọn nhiều)

A. Mật khẩu người dùng gửi trong request  
B. Request ID được tạo hoặc truyền an toàn  
C. Token truy cập nguyên vẹn  
D. Tên thao tác và mã lỗi đã làm sạch  

**Đáp án:** B, D. **Giải thích:** Request ID và thông tin thao tác, mã lỗi tạo ngữ cảnh hữu ích; mật khẩu và token là bí mật cần loại khỏi log.

### Câu 5
Đúng hay sai: Nếu frontend đã kiểm tra dữ liệu, backend có thể bỏ kiểm tra đầu vào của API.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Client có thể bị bỏ qua hoặc bị sửa đổi, nên server vẫn phải xác thực dữ liệu và quyền trước khi xử lý.

### Câu 6
Giả sử API tạo công việc thỉnh thoảng trả lỗi và nhóm chưa biết nguyên nhân. Nêu các bước giúp một người khác tái hiện và khoanh vùng sự cố an toàn.

**Đáp án:** Ghi endpoint, phương thức, bước thao tác, trạng thái xác thực, dữ liệu kiểm thử đã loại bí mật và kết quả quan sát. Tái hiện trong môi trường kiểm thử, dùng request ID để nối log, rồi thay đổi từng điều kiện để xác định bước gây lỗi.

## 12. Tóm tắt kiến thức
- Kiểm thử đơn vị kiểm tra phần nhỏ; kiểm thử tích hợp xác nhận nhiều thành phần phối hợp qua API.
- Kiểm thử cả đầu vào hợp lệ, không hợp lệ, ranh giới và lỗi phụ thuộc.
- Phản hồi lỗi nhất quán cần mã máy đọc được, thông báo an toàn và chi tiết phù hợp.
- Log có ngữ cảnh hỗ trợ điều tra; tuyệt đối không ghi mật khẩu, token hoặc khóa bí mật.
- Muốn tái hiện lỗi, mô tả điều kiện và bước rõ ràng, dùng dữ liệu kiểm thử và khoanh vùng có hệ thống.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Tên tài liệu hoặc khái niệm chuẩn nên đọc thêm: Unit Testing, Integration Testing, HTTP Semantics, OWASP Logging Cheat Sheet

## 14. Bài học tiếp theo
Tiếp tục với [Triển khai và dự án tích hợp](./05-trien-khai-va-du-an-tich-hop.md) để đưa API, dữ liệu và các biện pháp vận hành vào một dự án hoàn chỉnh.
