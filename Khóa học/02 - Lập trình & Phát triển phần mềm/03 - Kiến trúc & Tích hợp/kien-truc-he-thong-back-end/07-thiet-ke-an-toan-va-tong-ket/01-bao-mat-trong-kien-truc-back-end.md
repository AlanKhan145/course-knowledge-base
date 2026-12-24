---
id: "kientruc-backend--25"
title: "Bảo mật trong kiến trúc back-end"
description: "Thiết kế lớp bảo vệ cho API và dịch vụ back-end bằng xác thực, phân quyền, quản lý secret, kiểm tra đầu vào và ghi nhận hoạt động."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "bao-mat", "api"]
objectives:
  - "Giải thích sự khác nhau giữa xác thực và phân quyền theo vai trò hoặc quyền hạn."
  - "Liệt kê cách bảo vệ secret, dữ liệu truyền và đầu vào của API."
  - "So sánh giới hạn tốc độ và audit log trong việc giảm thiểu, điều tra rủi ro."
  - "Vận dụng nguyên tắc đặc quyền tối thiểu để thiết kế quyền giữa các dịch vụ."
prerequisites:
  - "Ôn tập: Nguyên tắc cloud-native"
assessment: true
---

# Bảo mật trong kiến trúc back-end
> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách xếp nhiều lớp bảo vệ quanh API, dữ liệu và giao tiếp giữa dịch vụ. Thiết kế đúng giúp giảm cơ hội truy cập trái phép và giới hạn thiệt hại khi một lớp bị vượt qua.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một hệ thống back-end thường nhận yêu cầu từ người dùng, gọi các dịch vụ nội bộ và xử lý dữ liệu có giá trị. Chỉ cần một điểm yếu như kiểm tra quyền thiếu hoặc secret bị lộ, kẻ tấn công có thể đọc hay sửa dữ liệu ngoài ý muốn. Vì vậy, bảo mật cần được xem là thuộc tính kiến trúc xuyên suốt các ranh giới, thay vì chỉ là một lớp ở cửa vào. Bài này nối các nguyên tắc cloud-native với việc hoàn thiện thiết kế hệ thống trước khi đi sâu vào dữ liệu phân tán.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa xác thực và phân quyền theo vai trò hoặc quyền hạn.
- [ ] Liệt kê cách bảo vệ secret, dữ liệu truyền và đầu vào của API.
- [ ] So sánh giới hạn tốc độ và audit log trong việc giảm thiểu, điều tra rủi ro.
- [ ] Vận dụng nguyên tắc đặc quyền tối thiểu để thiết kế quyền giữa các dịch vụ.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Nguyên tắc cloud-native](../06-cloud-native-va-trien-khai/04-on-tap-nguyen-tac-cloud-native.md). Cần nhớ rằng dịch vụ có thể được triển khai nhiều bản sao và cấu hình nên tách khỏi mã nguồn. API là ranh giới nhận dữ liệu từ bên ngoài, do đó mọi dữ liệu gửi tới phải được xem là chưa đáng tin cho tới khi kiểm tra.

## 4. Thử đoán trước
1. Người dùng đã đăng nhập có đồng nghĩa họ được phép xem mọi đơn hàng không?
2. Nếu một dịch vụ nội bộ bị chiếm quyền, quyền hạn nhỏ có thể hạn chế thiệt hại thế nào?
3. Vì sao mã hóa đường truyền không thay thế cho kiểm tra quyền?

## 5. Kiến thức cốt lõi

### 5.1. Xác thực và phân quyền
**Authentication** (xác thực) trả lời “bạn là ai?” bằng cách kiểm tra thông tin đăng nhập hoặc danh tính của một dịch vụ. **Authorization** (phân quyền) trả lời “bạn được làm gì?” sau khi danh tính đã được xác định. Đăng nhập thành công không tự động cho phép mọi thao tác.

Có thể phân quyền theo **role-based access control** (RBAC, kiểm soát truy cập dựa trên vai trò): gán người dùng vào các vai trò như người mua, nhân viên hỗ trợ, quản trị viên; mỗi vai trò được gắn tập thao tác phù hợp. Cách này dễ quản lý khi chính sách tương đối ổn định. Một lựa chọn khác là **permission-based access control** (phân quyền theo quyền hạn): gán các quyền cụ thể như `order:read` hoặc `refund:approve`, rồi kiểm tra quyền cần thiết cho từng thao tác. Cách này linh hoạt hơn khi vai trò không mô tả đủ khác biệt. Có thể kết hợp hai cách: vai trò cấp một nhóm quyền, còn quyền cụ thể được kiểm tra tại điểm xử lý.

Dù dùng cách nào, quyền truy cập tài nguyên cần xét cả đối tượng. Có quyền đọc đơn hàng không có nghĩa người dùng được đọc đơn hàng của người khác. API phải kiểm tra chủ sở hữu hoặc phạm vi dữ liệu, không chỉ kiểm tra người gọi có vai trò chung.

### 5.2. Bảo vệ secret và đường truyền
**Secret** (bí mật xác thực) gồm mật khẩu cơ sở dữ liệu, khóa API, khóa ký token và chứng thư. Không ghi chúng vào mã nguồn, kho Git, ảnh container hay log. Nên lấy secret từ kho quản lý bí mật hoặc cơ chế cấu hình được bảo vệ, giới hạn ai và dịch vụ nào có thể đọc, đồng thời có quy trình thay thế khi bị lộ. Môi trường phát triển và sản xuất cần tách secret.

**Transport Layer Security** (TLS, bảo mật tầng truyền tải) mã hóa và xác thực kết nối khi dữ liệu đi qua mạng. Dùng HTTPS cho kết nối từ client đến API; trong hệ thống nội bộ, cân nhắc TLS giữa dịch vụ khi rủi ro và yêu cầu vận hành phù hợp. TLS bảo vệ dữ liệu trên đường truyền, nhưng không tự ngăn ứng dụng đã được cấp quyền đọc dữ liệu hoặc xử lý đầu vào độc hại.

### 5.3. Kiểm tra đầu vào, giới hạn tốc độ và audit log
**Input validation** (kiểm tra đầu vào) xác nhận dữ liệu đúng kiểu, định dạng, độ dài, miền giá trị và ngữ cảnh nghiệp vụ trước khi xử lý. Ví dụ, mã đơn hàng phải đúng cấu trúc, số lượng phải dương, trạng thái cập nhật phải thuộc tập cho phép. Dùng truy vấn tham số hóa để tránh ghép chuỗi SQL từ dữ liệu người dùng; mã hóa đầu ra phù hợp ngữ cảnh để giảm nguy cơ chèn mã vào trang web. Kiểm tra đầu vào không thay thế phân quyền.

**Rate limiting** (giới hạn tốc độ) giới hạn số yêu cầu trong một khoảng thời gian theo danh tính, IP, tài khoản hoặc khóa API. Nó giúp giảm lạm dụng, dò mật khẩu và cạn tài nguyên, nhưng cần cân nhắc client dùng chung IP và các luồng hợp lệ có tải cao. **Audit log** (nhật ký kiểm toán) ghi lại sự kiện quan trọng như đăng nhập thất bại, thay đổi quyền, truy cập dữ liệu nhạy cảm hoặc thao tác quản trị. Log nên đủ ngữ cảnh để điều tra nhưng không chứa mật khẩu, token hay dữ liệu nhạy cảm không cần thiết.

### 5.4. Quyền giữa các dịch vụ
**Service-to-service authorization** (phân quyền giữa dịch vụ) xác định dịch vụ gọi là ai và dịch vụ đó được thực hiện thao tác nào. Không nên mặc định mọi kết nối trong mạng nội bộ đều đáng tin. Dùng danh tính dịch vụ có thể xác minh, giới hạn quyền theo mục đích và kiểm tra quyền ở dịch vụ nhận. **Least privilege** (đặc quyền tối thiểu) nghĩa là mỗi người dùng hoặc dịch vụ chỉ có quyền tối thiểu cần cho nhiệm vụ, trong phạm vi và thời gian cần thiết.

```mermaid
flowchart LR
A["Client"] --> B["API Gateway"]
B --> C["Xác thực danh tính"]
C --> D["Kiểm tra quyền và đầu vào"]
D --> E["Dịch vụ nghiệp vụ"]
E --> F["Dịch vụ dữ liệu"]
D --> G["Audit log"]
```

Luồng này là mô hình khái quát. Gateway có thể hỗ trợ xác thực và giới hạn tốc độ, nhưng dịch vụ nghiệp vụ vẫn cần bảo vệ thao tác và dữ liệu thuộc trách nhiệm của nó. Ghi log cần tránh làm lộ thông tin xác thực.

### 5.5. Rủi ro thường gặp trong API
Các lỗi đáng chú ý gồm bỏ kiểm tra quyền trên từng tài nguyên, tin dữ liệu client gửi lên, để lộ token hoặc thông tin cá nhân trong phản hồi và log, cho phép gọi endpoint quản trị từ bối cảnh không phù hợp, và cấu hình CORS quá rộng. Rủi ro còn đến từ thiếu giới hạn tốc độ, lỗi trả về tiết lộ chi tiết nội bộ, hoặc dịch vụ nội bộ chấp nhận mọi lời gọi mà không xác minh danh tính. Bảo vệ API cần phối hợp xác thực, phân quyền, kiểm tra dữ liệu, giới hạn tài nguyên và giám sát.

## 6. Giải thích chi tiết
Bảo mật hiệu quả thường dùng nhiều lớp. Nếu token bị đánh cắp, kiểm tra quyền ở tài nguyên vẫn có thể chặn truy cập vượt phạm vi. Nếu một dịch vụ bị xâm nhập, quyền nhỏ của tài khoản dịch vụ có thể ngăn nó đọc toàn bộ cơ sở dữ liệu. Nếu API bị gọi dồn dập, giới hạn tốc độ có thể bảo vệ năng lực xử lý. Không lớp nào đảm bảo an toàn tuyệt đối, nhưng các lớp độc lập làm giảm khả năng một lỗi đơn lẻ dẫn tới sự cố lớn.

Thiết kế quyền nên bám sát hành động nghiệp vụ. Một vai trò “nhân viên” có thể bao gồm nhiều nhiệm vụ; tách quyền như xem đơn, cập nhật địa chỉ, hoàn tiền giúp giảm cấp quyền quá rộng. Chính sách phải được kiểm tra nhất quán ở nơi thực hiện hành động. Ẩn nút trên giao diện chỉ cải thiện trải nghiệm, không phải kiểm soát truy cập vì client có thể tự gọi API.

> [!TIP] Kiểm tra theo tài nguyên
> Với mỗi endpoint, viết rõ danh tính nào được phép thực hiện hành động nào trên loại tài nguyên nào. Sau đó kiểm tra cả trường hợp tài nguyên thuộc người gọi và thuộc người khác.

Mã hóa đường truyền không bảo vệ dữ liệu sau khi tới điểm cuối. Tương tự, mã hóa dữ liệu lưu trữ không sửa được lỗi phân quyền. Secret cũng cần được quản lý như tài sản có vòng đời: cấp phát, phân phối, sử dụng, thu hồi hoặc thay thế. Không đưa secret vào thông báo lỗi để hỗ trợ gỡ lỗi.

> [!WARNING] Token trong log
> Token có thể cho phép người khác mạo danh chủ thể. Hãy lọc hoặc che dữ liệu xác thực trước khi ghi log, và giới hạn quyền truy cập cũng như thời gian lưu log theo nhu cầu vận hành.

Giới hạn tốc độ cần đặt theo rủi ro của endpoint. Đăng nhập, gửi mã xác nhận và thao tác tốn tài nguyên thường cần kiểm soát chặt hơn truy vấn thông tin công khai. Nếu chỉ giới hạn theo IP, nhiều người dùng sau cùng một mạng có thể ảnh hưởng lẫn nhau; nếu chỉ theo tài khoản, người chưa đăng nhập có thể né giới hạn. Có thể phối hợp nhiều khóa giới hạn và theo dõi phản hồi để điều chỉnh chính sách.

Audit log phục vụ điều tra và truy vết, còn log vận hành thông thường giúp chẩn đoán lỗi. Hai loại có thể dùng chung hạ tầng, nhưng sự kiện kiểm toán cần tính toàn vẹn, quyền truy cập chặt và nội dung có cấu trúc. Không ghi toàn bộ payload một cách máy móc; hãy chọn sự kiện, mã định danh và kết quả cần thiết để trả lời ai đã làm gì, vào lúc nào và với đối tượng nào.

## 7. Ví dụ minh họa
Giả sử một nền tảng bán hàng có API xem đơn hàng và dịch vụ thanh toán nội bộ. Người mua A đã đăng nhập nhưng gửi mã đơn hàng của người mua B.

1. API xác thực token để biết yêu cầu thuộc về người mua A. Đây mới là xác nhận danh tính.
2. API kiểm tra quyền `order:read` và kiểm tra chủ sở hữu đơn hàng. Vì đơn hàng thuộc B, yêu cầu bị từ chối dù A có quyền xem đơn của chính mình.
3. API kiểm tra định dạng mã đơn hàng và không ghép trực tiếp giá trị đó vào câu SQL. Điều này giảm lỗi dữ liệu và rủi ro chèn lệnh.
4. Gateway áp dụng giới hạn tốc độ để giảm dò tìm mã đơn hàng hàng loạt. Chính sách nên tính tới cả tài khoản và nguồn gọi.
5. Dịch vụ đơn hàng gọi dịch vụ thanh toán bằng danh tính dịch vụ. Quyền chỉ cho phép truy vấn trạng thái thanh toán cần thiết, không cho phép dịch vụ đơn hàng hoàn tiền.
6. Hệ thống ghi sự kiện truy cập bị từ chối với định danh yêu cầu và mã tài nguyên phù hợp. Log không ghi token hoặc thông tin thanh toán đầy đủ.

Mỗi bước xử lý một loại rủi ro riêng. Nếu chỉ dựa vào việc người mua đã đăng nhập, quyền truy cập chéo tài khoản vẫn có thể xảy ra.

## 8. Thực hành
Thiết kế bảo vệ cho endpoint `GET /orders/{id}` và endpoint `POST /orders/{id}/refund` trong một dịch vụ bán hàng. Nêu danh tính cần kiểm tra, quyền cần có, kiểm tra đầu vào, giới hạn tốc độ phù hợp, secret hoặc giao tiếp dịch vụ liên quan và sự kiện nên ghi audit log.

- [ ] Phân biệt xác thực với phân quyền cho cả hai endpoint.
- [ ] Nêu cách kiểm tra quyền trên đơn hàng cụ thể.
- [ ] Chọn ít nhất một kiểm tra đầu vào cho mỗi endpoint.
- [ ] Xác định cách dịch vụ gọi thanh toán theo đặc quyền tối thiểu.
- [ ] Nêu dữ liệu audit log cần có và dữ liệu cần tránh ghi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với cả hai endpoint, xác thực người dùng bằng danh tính hợp lệ trước. Endpoint xem đơn cần quyền đọc đơn và kiểm tra người dùng là chủ đơn hoặc có quyền hỗ trợ phù hợp. Endpoint hoàn tiền cần quyền hoàn tiền riêng, kiểm tra mã đơn hợp lệ, trạng thái đơn và điều kiện nghiệp vụ trước khi gọi dịch vụ thanh toán. Giới hạn tốc độ đăng nhập và hoàn tiền theo tài khoản cùng nguồn gọi để hạn chế lạm dụng. Dịch vụ đơn hàng dùng danh tính dịch vụ chỉ có quyền yêu cầu hoàn tiền khi nghiệp vụ đã cho phép; secret kết nối được lấy từ cơ chế quản lý bí mật, không lưu trong mã. Audit log ghi chủ thể, hành động, đối tượng, thời điểm, kết quả và mã yêu cầu; không ghi token hay dữ liệu thanh toán nhạy cảm.

</details>

## 9. Những lỗi thường gặp
- **Nhầm xác thực với phân quyền** — xác thực xác định danh tính; phân quyền quyết định thao tác và tài nguyên được phép.
- **Nhầm TLS với bảo vệ toàn diện** — TLS bảo vệ kết nối, không sửa lỗi quyền, lỗi ứng dụng hoặc dữ liệu đã lộ ở điểm cuối.
- **Nhầm ẩn chức năng với chặn truy cập** — giao diện có thể ẩn nút, nhưng API vẫn phải kiểm tra quyền mỗi lần gọi.
- **Nhầm log càng nhiều càng tốt** — log quá mức có thể làm lộ secret; chỉ ghi sự kiện cần cho vận hành và kiểm toán.

## 10. Giải thích bằng lời của bạn
1. Xác thực và phân quyền khác nhau ở câu hỏi mà mỗi bước trả lời như thế nào?
2. Vì sao người dùng có quyền đọc đơn hàng vẫn cần kiểm tra chủ sở hữu?
3. Một secret nên đi từ nơi lưu trữ đến dịch vụ sử dụng ra sao để giảm nguy cơ lộ?
4. Đặc quyền tối thiểu giới hạn thiệt hại thế nào khi một dịch vụ bị xâm nhập?

## 11. Câu hỏi ôn tập

### Câu 1
Xác thực trong API chủ yếu trả lời câu hỏi nào?

A. Danh tính nào đang gửi yêu cầu?  
B. Dữ liệu cần lưu ở bảng nào?  
C. Yêu cầu nên được thử lại mấy lần?  
D. Dịch vụ nào có độ trễ thấp nhất?  

**Đáp án:** A. **Giải thích:** Xác thực xác định danh tính. Các lựa chọn còn lại liên quan đến lưu trữ, khả năng chịu lỗi hoặc hiệu năng.

### Câu 2
Một người mua đã đăng nhập và có quyền đọc đơn hàng. API cần làm gì trước khi trả đơn hàng theo mã?

A. Tin rằng đăng nhập đủ để cho phép đọc mọi đơn.  
B. Kiểm tra quyền trên đơn hàng cụ thể, gồm chủ sở hữu hoặc phạm vi được ủy quyền.  
C. Chỉ ẩn mã đơn hàng khỏi giao diện.  
D. Chuyển yêu cầu qua TLS lần nữa rồi bỏ qua kiểm tra quyền.  

**Đáp án:** B. **Giải thích:** Quyền cần được áp dụng tới tài nguyên cụ thể. Đăng nhập, ẩn giao diện hay mã hóa đường truyền không thay thế kiểm tra này.

### Câu 3
Cách nào phù hợp nhất để bảo vệ khóa API của dịch vụ?

A. Đặt khóa trong mã nguồn để mọi bản triển khai dùng chung.  
B. Ghi khóa vào log lúc khởi động để dễ chẩn đoán.  
C. Lưu khóa trong cơ chế quản lý secret, giới hạn quyền đọc và có cách thu hồi hoặc thay thế.  
D. Gửi khóa cho mọi dịch vụ nội bộ vì mạng nội bộ đáng tin.  

**Đáp án:** C. **Giải thích:** Secret cần được phân phối có kiểm soát và có quy trình xử lý khi cần thu hồi. Các cách còn lại làm tăng khả năng lộ hoặc mở rộng quyền không cần thiết.

### Câu 4
TLS có tác dụng chính nào khi client gọi API?

A. Tự quyết định client được xem tài nguyên nào.  
B. Ngăn mọi mã độc chạy trong ứng dụng back-end.  
C. Xác nhận người dùng đã có vai trò quản trị viên.  
D. Bảo vệ tính bí mật và toàn vẹn của dữ liệu trên kết nối, đồng thời hỗ trợ xác thực đầu cuối theo cấu hình.  

**Đáp án:** D. **Giải thích:** TLS bảo vệ kết nối; nó không cấp quyền nghiệp vụ hay loại bỏ lỗi ứng dụng.

### Câu 5
Một dịch vụ đơn hàng cần hỏi dịch vụ thanh toán về trạng thái giao dịch. Chọn các thiết kế phù hợp với đặc quyền tối thiểu (chọn nhiều).

A. Cấp quyền chỉ đọc trạng thái thanh toán cần thiết.  
B. Dùng một tài khoản quản trị dùng chung cho mọi dịch vụ.  
C. Xác minh danh tính dịch vụ gọi tại dịch vụ nhận.  
D. Cấp quyền quản lý toàn bộ dữ liệu thanh toán để tránh phải sửa quyền sau này.  

**Đáp án:** A, C. **Giải thích:** Quyền giới hạn theo mục đích và xác minh bên gọi thu hẹp bề mặt rủi ro. Tài khoản quản trị dùng chung và quyền toàn diện vượt quá nhu cầu.

### Câu 6
Đúng hay sai: Khi API dùng HTTPS, không cần kiểm tra đầu vào hoặc phân quyền vì kết nối đã được mã hóa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** HTTPS bảo vệ dữ liệu khi truyền, nhưng API vẫn phải kiểm tra dữ liệu và quyền trên thao tác, tài nguyên.

### Câu 7
Vì sao audit log hữu ích khi điều tra sự cố, và cần tránh ghi loại dữ liệu nào?

**Đáp án:** Audit log giúp truy vết chủ thể, hành động, đối tượng và kết quả để tái dựng sự kiện. Cần tránh ghi token, mật khẩu và dữ liệu nhạy cảm không cần thiết vì log cũng có thể bị truy cập trái phép.

## 12. Tóm tắt kiến thức
- Xác thực xác định danh tính; phân quyền quyết định quyền thao tác trên tài nguyên cụ thể.
- RBAC gom quyền theo vai trò, còn quyền hạn cụ thể cho phép kiểm soát chi tiết; có thể kết hợp hai cách.
- Secret cần được lưu và phân phối có kiểm soát; TLS bảo vệ dữ liệu trên đường truyền.
- Kiểm tra đầu vào, giới hạn tốc độ và audit log xử lý các rủi ro khác nhau và cần phối hợp.
- Xác minh dịch vụ gọi và áp dụng đặc quyền tối thiểu giúp giới hạn thiệt hại khi một thành phần gặp sự cố.

## 13. Tài liệu tham khảo
- Khóa học Kiến trúc hệ thống back-end.
- OWASP Application Security Verification Standard.
- OWASP API Security Top 10.
- NIST Digital Identity Guidelines.

## 14. Bài học tiếp theo
Đọc [Dữ liệu và nhất quán trong hệ thống phân tán](./02-du-lieu-va-nhat-quan-trong-he-thong-phan-tan.md) để hiểu cách lựa chọn mô hình dữ liệu và xử lý nhất quán giữa các thành phần phân tán.
