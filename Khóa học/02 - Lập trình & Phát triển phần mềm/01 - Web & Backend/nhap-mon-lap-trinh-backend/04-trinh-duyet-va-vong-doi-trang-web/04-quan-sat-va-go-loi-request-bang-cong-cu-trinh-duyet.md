---
id: "backend--27"
title: "Quan sát và gỡ lỗi request bằng công cụ trình duyệt"
description: "Bạn sẽ dùng Developer Tools để đọc request và response, tái hiện lỗi API, khoanh vùng nguyên nhân và báo lỗi với đủ dữ liệu."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "http", "debugging"]
objectives:
  - "Giải thích vai trò của Network trong Developer Tools khi kiểm tra giao tiếp giữa trình duyệt và server."
  - "Liệt kê và đọc URL, method, headers, payload, response, mã trạng thái và thời gian tải của một request."
  - "Vận dụng quy trình tái hiện lỗi API và phân biệt dấu hiệu lỗi phía client với lỗi phía server."
  - "Ghi lại thông tin cần thiết để báo cáo một lỗi request có thể kiểm tra lại."
prerequisites:
  - "Rendering, bảo mật trình duyệt và vai trò với lập trình web"
assessment: true
---

# Quan sát và gỡ lỗi request bằng công cụ trình duyệt
> [!SUMMARY] Tóm tắt nhanh
> Network trong Developer Tools cho thấy trình duyệt đã gửi gì và server trả về gì. Biết đọc các trường này giúp bạn khoanh vùng lỗi API thay vì đoán mò từ giao diện.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một trang web có thể hiển thị lỗi dù giao diện vẫn tải được: dữ liệu API có thể thiếu, request bị từ chối hoặc server gặp sự cố. Developer Tools (công cụ dành cho nhà phát triển tích hợp trong trình duyệt) cho phép quan sát các trao đổi mạng phát sinh khi tải và sử dụng trang. Bài này tập trung vào Network, nơi bạn xem URL, phương thức, headers, dữ liệu gửi đi, phản hồi, mã trạng thái và thời gian tải. Đây là kỹ năng nối kiến thức HTTP với công việc gỡ lỗi backend và web.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của Network trong Developer Tools khi kiểm tra giao tiếp giữa trình duyệt và server.
- [ ] Liệt kê và đọc URL, method, headers, payload, response, mã trạng thái và thời gian tải của một request.
- [ ] Vận dụng quy trình tái hiện lỗi API và phân biệt dấu hiệu lỗi phía client với lỗi phía server.
- [ ] Ghi lại thông tin cần thiết để báo cáo một lỗi request có thể kiểm tra lại.

## 3. Kiến thức cần chuẩn bị
Đọc [Rendering, bảo mật trình duyệt và vai trò với lập trình web](./03-rendering-bao-mat-trinh-duyet-va-vai-tro-voi-lap.md). Cần nhớ rằng trình duyệt tải HTML, CSS, JavaScript và có thể gửi thêm request API; server phản hồi bằng dữ liệu cùng metadata HTTP. Một mã trạng thái mô tả kết quả xử lý request, nhưng chỉ đọc mã đó thường chưa đủ để kết luận nguyên nhân.

## 4. Thử đoán trước
1. Nếu giao diện báo “Không tải được danh sách”, bạn sẽ xem mục nào để biết request thực sự đã được gửi?
2. Một request trả về 401 và một request trả về 500 gợi ý hai nhóm nguyên nhân nào?
3. Vì sao chỉ chụp ảnh thông báo lỗi thường chưa đủ để người khác tái hiện lỗi?

## 5. Kiến thức cốt lõi

### 5.1. Mở Network và bắt đúng request
Developer Tools có thể mở từ menu trình duyệt hoặc phím tắt tùy hệ điều hành và trình duyệt. Chọn tab Network (Mạng), sau đó tải lại trang hoặc thực hiện lại thao tác gây lỗi. Danh sách sẽ ghi các request phát sinh. Có thể lọc theo loại tài nguyên hoặc tìm theo tên/đường dẫn; request API thường có loại Fetch/XHR, nhưng cách phân loại hiển thị tùy trình duyệt.

Bật ghi log trước khi thao tác nếu cần giữ request qua lần điều hướng; một số trình duyệt cung cấp tùy chọn Preserve log. Hãy xóa danh sách cũ hoặc ghi nhận thời điểm bắt đầu để không nhầm request cũ với request vừa tái hiện. Chọn đúng dòng request dựa trên đường dẫn, thời điểm và thao tác vừa làm.

### 5.2. Đọc request và response
**Request** (yêu cầu HTTP) là thông điệp trình duyệt gửi tới server. **Response** (phản hồi HTTP) là thông điệp server trả lại. Với một request được chọn, thường cần kiểm tra:

| Trường | Ý nghĩa khi gỡ lỗi |
|---|---|
| URL | Địa chỉ đích, gồm domain, path và có thể có query parameter |
| Method | Hành động HTTP như GET để đọc hoặc POST để gửi dữ liệu tạo mới |
| Headers | Metadata như Content-Type, Accept, Cookie hoặc thông tin xác thực; giá trị nhạy cảm cần che khi chia sẻ |
| Payload | Dữ liệu gửi trong phần thân request, thường có ở POST, PUT hoặc PATCH |
| Status code | Kết quả HTTP mà server hoặc tầng trung gian trả về |
| Response | Nội dung phản hồi, có thể là JSON, văn bản, HTML hoặc dữ liệu khác |
| Timing | Các giai đoạn và thời lượng mạng được trình duyệt ghi nhận cho request |

Tên tab chi tiết có thể khác nhau. “Payload” có thể được gọi là Request Payload hoặc Form Data; response và headers cũng có vùng xem riêng. Query parameter nằm trong URL, không nhất thiết nằm trong payload. Với GET, thường không có phần thân request, nhưng URL vẫn có thể chứa tiêu chí lọc.

### 5.3. Hiểu mã trạng thái trong bối cảnh
**HTTP status code** (mã trạng thái HTTP) là con số trong response. Nhóm 2xx thường biểu thị xử lý thành công; 3xx liên quan chuyển hướng; 4xx cho biết request có vấn đề hoặc không được phép xử lý theo ngữ cảnh; 5xx báo lỗi khi server hoặc thành phần phía server xử lý. Ví dụ, 400 có thể là dữ liệu không hợp lệ, 401 là chưa xác thực phù hợp, 403 là bị từ chối quyền, 404 là không tìm thấy tài nguyên, 500 là lỗi nội bộ. Đây là dấu hiệu, không phải lời giải đầy đủ: cần đọc response và đối chiếu request.

### 5.4. Nhìn thời gian tải như một manh mối
**Timing** (thông tin thời gian) giúp nhận biết request mất thời gian ở khâu nào, chẳng hạn chờ phản hồi hoặc tải phần thân. Thời gian có thể bị ảnh hưởng bởi mạng, kích thước dữ liệu, xử lý server, cache và điều kiện thiết bị. Một request lâu không tự chứng minh backend chậm; cần so sánh lần tái hiện, request liên quan và thông tin phía server nếu có.

### 5.5. Luồng quan sát request

```mermaid
flowchart LR
A["Thao tác gây lỗi"] --> B["Network ghi request"]
B --> C["Đọc URL method headers payload"]
C --> D["Đọc status response timing"]
D --> E["Khoanh vùng và ghi báo cáo"]
```

## 6. Giải thích chi tiết

### 6.1. Tái hiện lỗi có kiểm soát
**Tái hiện lỗi** (reproduce an issue) là thực hiện lại chuỗi thao tác để quan sát cùng biểu hiện. Ghi rõ trang đang mở, thao tác, dữ liệu đầu vào và điều kiện liên quan như đã đăng nhập hay chưa. Làm một thay đổi mỗi lần: ví dụ thử lại với cùng dữ liệu trước, sau đó mới đổi bộ lọc. Nhờ vậy bạn biết thay đổi nào làm kết quả khác đi.

Sau khi mở Network, tái hiện thao tác. Chọn request gần đúng thời điểm lỗi, kiểm tra URL và method trước để chắc đó là API dự kiến. Sau đó đọc headers và payload để xác nhận trình duyệt gửi đúng dữ liệu, rồi xem status, response và timing. Nếu không thấy request, lỗi có thể xảy ra trước khi request được gửi, chẳng hạn sự kiện giao diện không chạy hoặc JavaScript gặp lỗi; hãy kiểm tra Console và thao tác đầu vào.

> [!TIP] Lọc request
> Thử lọc Fetch/XHR hoặc tìm một phần path API. Xóa bộ lọc trước khi kết luận rằng request không tồn tại.

### 6.2. Phân biệt lỗi client và server
**Client** (phía trình duyệt/ứng dụng gửi request) có thể gửi URL sai, method không khớp, thiếu header, payload sai định dạng hoặc thông tin đăng nhập không hợp lệ. Những tình huống này thường liên quan 4xx, nhưng 4xx cũng có thể phản ánh quy tắc nghiệp vụ được server áp dụng đúng. Lỗi phía server thường có thể biểu hiện bằng 5xx, nhưng request sai đôi khi làm lộ lỗi xử lý server; cần xem nội dung phản hồi và log backend để xác định.

Nếu status là 2xx nhưng giao diện vẫn sai, request có thể thành công ở tầng HTTP nhưng nội dung không đúng mong đợi, hoặc JavaScript xử lý response sai. Nếu không có response rõ ràng, có thể là lỗi mạng, bị chặn bởi chính sách trình duyệt, DNS/TLS hoặc kết nối bị ngắt. Network giúp khoanh vùng, không thể thay log server hay kiểm thử hợp đồng API.

> [!WARNING] Che dữ liệu nhạy cảm
> Trước khi gửi ảnh chụp hoặc nội dung request, hãy che Cookie, token, mật khẩu, email cá nhân và dữ liệu khách hàng. Không chia sẻ thông tin xác thực để chứng minh lỗi.

### 6.3. Đọc timing và giới hạn suy luận
Một request có thời gian tổng dài có thể do chờ kết nối, chờ server, truyền dữ liệu lớn hoặc nhiều yếu tố kết hợp. Hãy xem các pha mà trình duyệt cung cấp và so với request tương tự. Mốc “waiting” thường bao gồm thời gian chờ phản hồi sau khi gửi; nó không nhất thiết chỉ là thời gian CPU xử lý backend. Cache có thể khiến lần sau nhanh hơn, còn mạng không ổn định tạo biến động. Ghi lại điều kiện đo thay vì đưa ra kết luận tuyệt đối từ một lần quan sát.

### 6.4. Báo lỗi đủ dữ liệu
Một báo cáo hữu ích nên cho người khác biết cách gặp lỗi và bằng chứng quan sát được. Ghi trang hoặc màn hình, các bước tái hiện, kết quả mong đợi và kết quả thực tế, thời điểm, môi trường/trình duyệt, URL và method, status, phần response liên quan đã loại bỏ dữ liệu nhạy cảm, cùng thông tin timing nếu vấn đề là chậm. Nếu lỗi chỉ xảy ra với tài khoản hoặc dữ liệu cụ thể, mô tả điều kiện bằng dữ liệu giả hoặc mã tham chiếu an toàn; không gửi bí mật hay dữ liệu cá nhân không cần thiết.

## 7. Ví dụ minh họa
Giả sử Mai mở trang quản lý đơn hàng, chọn trạng thái “Đang giao” rồi thấy thông báo không tải được danh sách. Mai cần kiểm tra xem client gửi sai hay API gặp lỗi.

1. Mai mở Network, xóa các dòng cũ, bật giữ log nếu trang có thể điều hướng, rồi tải lại danh sách bằng đúng thao tác ban đầu. Lý do: chỉ quan sát request phát sinh từ lần tái hiện này.
2. Mai lọc Fetch/XHR và chọn request có path liên quan đơn hàng. Mai xác nhận URL trỏ đúng endpoint danh sách và method là GET. Lý do: một request ảnh hoặc CSS gần cùng thời điểm không giải thích lỗi dữ liệu.
3. Mai xem query parameter và headers. Bộ lọc trạng thái nằm trong URL; không có payload là bình thường với request này. Mai kiểm tra response có mã 401, rồi đọc nội dung phản hồi báo phiên đăng nhập không còn hợp lệ. Lý do: 401 hướng đến xác thực, không phải bằng chứng server hỏng.
4. Mai ghi các bước, thời điểm, URL đã bỏ thông tin riêng tư, method, status, thông điệp response đã che dữ liệu nhạy cảm và kết quả mong đợi. Mai không đính kèm Cookie hay token. Người phụ trách có thể kiểm tra phiên đăng nhập và logic xử lý 401 ở client.

Nếu thay vào đó status là 500, Mai vẫn ghi đủ request và response, nhưng cần backend đối chiếu log cùng thời điểm. Mã 500 cho biết lỗi xử lý phía server được báo ra ngoài; nó chưa chỉ ra dòng code hay nguyên nhân gốc.

## 8. Thực hành
Đề bài: trên một ứng dụng web bạn được phép kiểm tra, mở danh sách sản phẩm và thử lọc theo từ khóa. Quan sát request tương ứng bằng Developer Tools. Không gửi thông tin đăng nhập hay dữ liệu riêng tư cho người khác.

- [ ] Mở Network trước khi thực hiện thao tác lọc.
- [ ] Tìm request Fetch/XHR liên quan, ghi URL, method và query hoặc payload nếu có.
- [ ] Ghi status code, một phần response phù hợp và thông tin timing được hiển thị.
- [ ] Viết kết quả mong đợi, kết quả thực tế và các bước tái hiện.
- [ ] Nêu một giả thuyết phía client hoặc server, đồng thời ghi rõ bằng chứng nào còn thiếu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Một câu trả lời đạt yêu cầu nêu được request đúng endpoint, method, dữ liệu lọc nằm ở URL hay payload, status và nội dung response. Ví dụ nếu request trả về 2xx nhưng danh sách rỗng, cần đối chiếu từ khóa đã gửi và dữ liệu trả về trước khi kết luận lỗi giao diện. Nếu có 4xx hoặc 5xx, hãy ghi nguyên văn status cùng phần thông báo đã loại bỏ thông tin nhạy cảm; không suy ra nguyên nhân gốc chỉ từ mã trạng thái. Báo cáo phải đủ thao tác để người khác thử lại.
</details>

## 9. Những lỗi thường gặp
- **Nhầm 4xx với lỗi server** — 4xx thường chỉ request hoặc quyền truy cập không phù hợp theo ngữ cảnh; hãy kiểm tra payload, xác thực, quyền và response.
- **Nhầm 5xx là nguyên nhân gốc** — 5xx là dấu hiệu lỗi xử lý phía server; cần log và bối cảnh để tìm nguyên nhân cụ thể.
- **Nhầm request chậm với backend chậm** — timing gồm nhiều pha mạng và truyền dữ liệu; đối chiếu các pha và log server.
- **Nhầm ảnh chụp lỗi với báo cáo tái hiện được** — ảnh không cho biết đầy đủ thao tác, URL, method và dữ liệu; ghi các trường cần thiết bằng văn bản.

## 10. Giải thích bằng lời của bạn
1. Network giúp người làm web quan sát điều gì giữa trình duyệt và server?
2. URL, method, headers và payload lần lượt cho biết những gì?
3. Vì sao mã trạng thái là manh mối chứ chưa phải kết luận cuối cùng?
4. Bạn sẽ ghi gì trong một báo cáo lỗi API và cần che những thông tin nào?

## 11. Câu hỏi ôn tập
### Câu 1
Bạn muốn xem các API được gọi khi nhấn nút tải danh sách. Nên bắt đầu ở đâu?

A. Network trong Developer Tools  
B. Bookmarks của trình duyệt  
C. Trình quản lý tải xuống  
D. Trang cài đặt phông chữ  

**Đáp án:** A. **Giải thích:** Network ghi các request và response; các mục còn lại không dùng để quan sát trao đổi API.

### Câu 2
Trong request GET lấy bài viết, query `?category=web` nằm ở đâu?

A. Trong status code của response  
B. Trong URL của request  
C. Trong response body mặc định  
D. Trong thời gian tải của request  

**Đáp án:** B. **Giải thích:** Query parameter là phần của URL; status, response body và timing là thông tin khác.

### Câu 3
(chọn nhiều) Khi báo lỗi request API cho nhóm phát triển, nên ghi những thông tin nào?

A. Các bước tái hiện và kết quả mong đợi/thực tế  
B. Token xác thực đầy đủ để người nhận đăng nhập thử  
C. URL, method, status và phần response đã làm sạch dữ liệu nhạy cảm  
D. Môi trường và thời điểm xảy ra nếu có liên quan  

**Đáp án:** A, C, D. **Giải thích:** Các thông tin này giúp kiểm tra và tái hiện. Token là bí mật, cần che hoặc không gửi.

### Câu 4
Đúng hay sai: một response 500 đủ để xác định chính xác nguyên nhân gốc nằm ở câu lệnh database nào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** 500 báo lỗi xử lý phía server nhưng không chỉ rõ nguyên nhân hay vị trí code; cần thêm log và ngữ cảnh.

### Câu 5
Một API trả 401 khi người dùng mở trang cần đăng nhập. Dấu hiệu này thường gợi ý điều gì?

A. Trình duyệt đã vẽ sai màu nút  
B. Tệp ảnh có kích thước quá lớn  
C. Request không có hoặc có thông tin xác thực không được chấp nhận  
D. DNS đã trả về địa chỉ IP sai trong mọi trường hợp  

**Đáp án:** C. **Giải thích:** 401 liên quan xác thực. Các lựa chọn khác không được suy ra từ mã trạng thái này.

### Câu 6
Một request mất nhiều thời gian trong Network. Kết luận nào hợp lý nhất?

A. Backend chắc chắn đang chạy vòng lặp vô hạn  
B. Cần xem các pha timing và điều kiện mạng trước khi quy nguyên nhân  
C. Payload chắc chắn chứa dữ liệu sai  
D. Trình duyệt luôn báo thời gian xử lý server chính xác tuyệt đối  

**Đáp án:** B. **Giải thích:** Timing có thể phản ánh nhiều pha và điều kiện; một lần đo không chứng minh backend là nguyên nhân.

### Câu 7
Nêu các dữ liệu cốt lõi cần có để đồng đội kiểm tra một lỗi API có thể tái hiện. **Đáp án:** Ghi các bước tái hiện, kết quả mong đợi và thực tế, URL, method, status, response liên quan đã che dữ liệu nhạy cảm, cùng môi trường và thời điểm nếu hữu ích. Nếu lỗi liên quan độ trễ, bổ sung thông tin timing.

## 12. Tóm tắt kiến thức
- Network trong Developer Tools ghi lại request và response phát sinh khi tải trang hoặc thao tác.
- Đọc URL, method, headers và payload để xác nhận trình duyệt đã gửi đúng yêu cầu.
- Đọc status và response để hiểu kết quả; mã trạng thái là dấu hiệu cần đặt trong ngữ cảnh.
- Timing giúp khoanh vùng độ trễ nhưng không tự chứng minh backend là nguyên nhân.
- Báo lỗi tốt gồm các bước tái hiện và dữ liệu kỹ thuật cần thiết, đã che thông tin nhạy cảm.

## 13. Tài liệu tham khảo
- Nhập môn lập trình Backend và nền tảng Web
- HTTP Semantics
- Chrome DevTools Network reference
- MDN: Network request methods in the Web APIs

## 14. Bài học tiếp theo
Học [Ôn tập: Trình duyệt và vòng đời trang web](./05-on-tap-trinh-duyet-va-vong-doi-trang-web.md) để hệ thống lại luồng trình duyệt, rendering, bảo mật và cách quan sát request.
