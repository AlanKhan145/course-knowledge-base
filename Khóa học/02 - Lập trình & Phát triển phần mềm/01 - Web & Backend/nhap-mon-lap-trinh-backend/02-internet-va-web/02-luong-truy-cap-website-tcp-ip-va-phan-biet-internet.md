---
id: "backend--10"
title: "Luồng truy cập website, TCP/IP và phân biệt Internet với Web"
description: "Giải thích hành trình request và response qua Internet, vai trò của TCP/IP, DNS, router, ISP và sự khác nhau giữa Internet với Web."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "internet", "tcp-ip"]
objectives:
  - "Giải thích Internet là mạng kết nối nhiều mạng và dữ liệu được truyền qua các điểm trung gian."
  - "Liệt kê các bước chính khi trình duyệt truy cập một website."
  - "So sánh Internet với Web và nêu vai trò của TCP/IP, DNS, router, ISP."
  - "Vận dụng mô hình luồng mạng để mô tả một tình huống truy cập hoặc gửi tin nhắn."
prerequisites:
  - "Bài trước: Internet là gì và các thành phần mạng cơ bản"
assessment: true
---

# Luồng truy cập website, TCP/IP và phân biệt Internet với Web

> [!SUMMARY] Tóm tắt nhanh
> Bài này mô tả dữ liệu đi từ thiết bị của bạn đến máy chủ và quay về như thế nào. Hiểu được hành trình đó giúp phân biệt hạ tầng Internet với dịch vụ Web, đồng thời đặt nền cho việc học HTTP.

## 1. Tổng quan

Khi nhập tên một website, trình duyệt cần tìm máy chủ, gửi yêu cầu qua nhiều mạng và nhận dữ liệu để hiển thị. Internet là hệ thống kết nối các mạng độc lập trên toàn cầu, còn Web chỉ là một trong nhiều dịch vụ sử dụng hệ thống đó. Các giao thức chung giúp thiết bị khác nhau trao đổi dữ liệu; router và ISP giúp dữ liệu đi qua các mạng. Đây là bước nối giữa kiến thức mạng cơ bản và bài HTTP tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích Internet là mạng kết nối nhiều mạng và dữ liệu được truyền qua các điểm trung gian.
- [ ] Liệt kê các bước chính khi trình duyệt truy cập một website.
- [ ] So sánh Internet với Web và nêu vai trò của TCP/IP, DNS, router, ISP.
- [ ] Vận dụng mô hình luồng mạng để mô tả một tình huống truy cập hoặc gửi tin nhắn.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Internet là gì và các thành phần mạng cơ bản](./01-internet-la-gi-va-cac-thanh-phan-mang-co-ban.md). Hai ý cần nhớ: thiết bị và máy chủ cần địa chỉ mạng để gửi nhận dữ liệu; router chuyển tiếp dữ liệu giữa các mạng. Tên miền dễ nhớ cho con người, còn IP giúp xác định đích ở mức mạng.

## 4. Thử đoán trước

1. Vì sao trình duyệt cần hỏi DNS trước khi gửi yêu cầu đến một tên miền?
2. Nếu kết nối Wi-Fi vẫn hiện nhưng router mất đường ra Internet, bạn có truy cập website bên ngoài được không?
3. Email và game online có phải là Web không?

## 5. Kiến thức cốt lõi

### 5.1. Internet là mạng của nhiều mạng

**Internet** là hạ tầng toàn cầu liên kết mạng gia đình, công ty, trường học, nhà cung cấp dịch vụ và trung tâm dữ liệu. Nó không phải một mạng duy nhất do một máy tính hay tổ chức điều khiển toàn bộ. Nhiều mạng độc lập cùng kết nối và trao đổi dữ liệu.

Internet có tính **decentralized** (phi tập trung): không có một điểm điều khiển duy nhất. Nhiều tổ chức, nhà mạng và trung tâm dữ liệu cùng tham gia. Có thể có nhiều tuyến truyền dữ liệu; cấu trúc đó hỗ trợ mở rộng và giảm phụ thuộc vào một điểm lỗi, dù không bảo đảm Internet không bao giờ gián đoạn.

Tính **dynamic** (tính động) thể hiện ở việc thiết bị tham gia thay đổi, dữ liệu được gửi theo nhu cầu, và tuyến đường có thể thay đổi theo tình trạng mạng. Nhờ Internet, một thiết bị ở Việt Nam có thể giao tiếp với máy chủ ở Mỹ, Nhật, châu Âu hoặc nơi khác.

### 5.2. Gói dữ liệu, địa chỉ và định tuyến

Dữ liệu lớn thường được chia thành **packet** (gói dữ liệu) nhỏ khi truyền. Cách này cho phép truyền linh hoạt, có thể chuyển tiếp qua những tuyến khác nhau và hỗ trợ phát hiện lỗi. Ở đầu nhận, các phần được sắp xếp, ghép lại để tạo dữ liệu hoàn chỉnh. Chi tiết xử lý còn tùy giao thức; không phải mọi dữ liệu đều được truyền theo cùng một cách.

**IP address** (địa chỉ IP) cho biết đích mạng để dữ liệu có thể được chuyển đến đúng nơi. Thiết bị gửi và nhận cần thông tin địa chỉ phù hợp. Nếu không có địa chỉ đích, router không thể định tuyến gói tin chính xác.

**Router** (bộ định tuyến) kết nối các mạng và chuyển tiếp gói dữ liệu. Mỗi router xem thông tin đích rồi chọn bước tiếp theo theo bảng định tuyến của nó. Vì vậy dữ liệu thường đi qua nhiều router thay vì một sợi dây trực tiếp từ máy bạn đến máy chủ.

**ISP** (nhà cung cấp dịch vụ Internet) kết nối mạng gia đình hoặc công ty với mạng Internet rộng hơn. Một hành trình thường đi từ thiết bị, router nội bộ, ISP, qua các router trên đường truyền, đến mạng của máy chủ.

### 5.3. TCP/IP tạo chuẩn giao tiếp chung

**TCP/IP** là bộ giao thức nền tảng giúp các máy và mạng khác nhau trao đổi dữ liệu theo những quy tắc tương thích. Nếu mỗi hãng dùng một kiểu giao tiếp riêng, việc kết nối toàn cầu sẽ rất khó. IP hỗ trợ chuyển gói đến địa chỉ đích; TCP là một giao thức truyền tải có cơ chế hỗ trợ dữ liệu đến đúng thứ tự và xử lý mất mát trong những trường hợp phù hợp. Không phải mọi ứng dụng Internet đều dùng TCP; có giao thức truyền tải khác. Điều cốt lõi ở đây là các chuẩn chung giúp nhiều hệ thống phối hợp.

### 5.4. DNS đổi tên dễ nhớ thành địa chỉ IP

**DNS** (hệ thống phân giải tên miền) giúp tìm địa chỉ IP tương ứng với tên miền. Người dùng có thể gõ `facebook.com`, `google.com` hoặc `github.com` thay vì ghi nhớ chuỗi địa chỉ số. Thiết bị hỏi hệ thống DNS; câu trả lời có thể được lưu tạm và có thể chứa một hay nhiều địa chỉ tùy cấu hình dịch vụ.

Tên miền không phải địa chỉ mạng thật của máy chủ. Nó là tên dễ nhớ được phân giải thành thông tin địa chỉ. Ví dụ minh họa trong tài liệu khóa học dùng `www.example.com` và địa chỉ `93.184.216.34`; đây là ví dụ minh họa, không nên mặc định địa chỉ đó luôn là câu trả lời hiện tại cho tên miền.

### 5.5. Từ yêu cầu đến website hiển thị

**Request** (yêu cầu) là thông tin ứng dụng gửi đến dịch vụ; **response** (phản hồi) là dữ liệu dịch vụ trả về. Bài HTTP kế tiếp sẽ phân tích cấu trúc và quy tắc của chúng. Ở mức tổng quan, luồng truy cập có thể hình dung như sau:

```mermaid
flowchart LR
A["Người dùng nhập tên miền"] --> B["DNS tìm địa chỉ IP"]
B --> C["Thiết bị gửi request"]
C --> D["Router và ISP chuyển tiếp"]
D --> E["Server xử lý và tạo response"]
E --> F["Trình duyệt nhận và hiển thị"]
```

Trình duyệt nhận nội dung rồi dựng giao diện, hiển thị chữ và hình ảnh, đồng thời chạy script khi có. Một lần mở trang có thể phát sinh thêm yêu cầu đến máy chủ khác cho hình ảnh, video hay mã chương trình; sơ đồ trên là luồng khái quát.

### 5.6. Internet không đồng nghĩa với Web

**Web** (World Wide Web, hệ thống trang web) là dịch vụ chạy trên Internet, thường được truy cập bằng trình duyệt. Internet là hạ tầng kết nối gồm mạng, thiết bị, router, ISP và các giao thức như TCP/IP. Có thể hình dung Internet như đường sá và mạng lưới vận chuyển, còn Web là một dịch vụ dùng hạ tầng đó.

| Khía cạnh | Internet | Web |
|---|---|---|
| Bản chất | Hạ tầng kết nối nhiều mạng | Dịch vụ gồm website và trang web |
| Thành phần hoặc cách dùng | Thiết bị, mạng, router, ISP, giao thức | Trình duyệt trao đổi nội dung với dịch vụ web |
| Ví dụ | Kết nối giữa máy và trung tâm dữ liệu | Mở trang web và xem nội dung |
| Dịch vụ khác | Nền tảng cho nhiều dịch vụ | Một dịch vụ chạy trên Internet |

Email, game online, gọi video, truyền file và cloud services cũng có thể dùng Internet; chúng không mặc nhiên là Web. Wi-Fi là công nghệ kết nối không dây cục bộ, không phải Internet. Bạn có thể kết nối Wi-Fi với router nhưng vẫn không truy cập được Internet nếu router chưa có đường ra ngoài.

## 6. Giải thích chi tiết

### 6.1. Hành trình có nhiều chặng

Khi mở `www.example.com`, trình duyệt biết tên dịch vụ bạn muốn dùng nhưng ban đầu cần tìm địa chỉ đích phù hợp. Thiết bị gửi truy vấn DNS; sau khi có câu trả lời, nó có thể gửi dữ liệu về phía địa chỉ IP. Dữ liệu đi qua router nội bộ, ISP và các router trung gian đến mạng chứa máy chủ. Máy chủ nhận yêu cầu, xử lý nội dung cần thiết và tạo phản hồi. Phản hồi quay lại qua mạng, router và ISP; trình duyệt dùng dữ liệu đó để hiển thị trang.

Các gói có thể đi qua nhiều nút mạng. Không nên hình dung mọi gói luôn dùng đúng một tuyến cố định hoặc phản hồi nhất thiết đi ngược lại chính xác từng router đã qua; việc chuyển tiếp phụ thuộc mạng và định tuyến tại thời điểm đó.

> [!TIP] Mẹo ghi nhớ
> Hãy nhớ chuỗi: tên miền → DNS → IP → router/ISP → máy chủ → phản hồi → trình duyệt. Chuỗi này giúp xác định thành phần liên quan khi một bước gặp sự cố.

### 6.2. Vì sao Internet có thể mở rộng

Internet là **global communication** (giao tiếp toàn cầu): thiết bị ở xa nhau vẫn có thể trao đổi qua nhiều mạng. Chuẩn TCP/IP cho phép hệ thống khác nhau phối hợp thay vì phải cùng một hãng hay kiểu thiết bị. Cấu trúc phi tập trung và nhiều tuyến có thể giúp mạng linh hoạt, dễ mở rộng và tránh phụ thuộc hoàn toàn vào một điểm duy nhất. Tuy vậy, lỗi ở một mạng, tuyến hoặc dịch vụ quan trọng vẫn có thể làm một phần kết nối bị ảnh hưởng.

> [!WARNING] Cảnh báo
> Có Wi-Fi chỉ cho biết thiết bị đang nối không dây với điểm truy cập. Nó không chứng minh rằng ISP hoặc đường Internet phía ngoài đang hoạt động.

> [!NOTE] Ghi chú
> DNS giải quyết tên thành địa chỉ, còn router chuyển tiếp gói tin dựa trên địa chỉ và thông tin định tuyến. Hai thành phần này làm việc ở vai trò khác nhau.

### 6.3. Cùng hạ tầng, nhiều ứng dụng

Khi gửi tin nhắn chat, bạn nhập nội dung, ứng dụng gửi dữ liệu đến máy chủ; máy chủ xác định người nhận, có thể lưu hoặc chuyển tiếp tin nhắn, rồi thiết bị người nhận nhận dữ liệu qua Internet. Trường hợp này dùng Internet nhưng không nhất thiết là Web. Khi mở một trang video, trình duyệt dùng Web để lấy giao diện; nội dung video, hình ảnh và script cũng được tải qua các kết nối mạng. Internet cung cấp môi trường truyền thông, còn ứng dụng quy định dữ liệu có ý nghĩa gì.

## 7. Ví dụ minh họa

Giả sử bạn ở Hà Nội và mở một website đặt máy chủ tại Mỹ. Có thể lần theo các bước như sau:

1. Bạn nhập tên miền vào trình duyệt. Tên này dễ nhớ nhưng chưa tự cho biết máy chủ đang ở IP nào.
2. Thiết bị hỏi DNS để phân giải tên miền. DNS trả thông tin IP phù hợp; DNS giúp người dùng không phải nhớ địa chỉ số của từng máy chủ.
3. Thiết bị gửi request đến đích qua router Wi-Fi. Router chuyển gói đến ISP, là cầu nối từ mạng địa phương ra Internet.
4. Các router trung gian chuyển tiếp gói đến mạng chứa server. Mỗi router chọn bước tiếp theo dựa trên địa chỉ đích và thông tin định tuyến.
5. Server nhận request, xử lý và tạo response. Chẳng hạn, nó có thể trả nội dung trang được yêu cầu.
6. Response quay lại thiết bị qua mạng. Trình duyệt nhận dữ liệu, dựng giao diện, hiển thị chữ và hình ảnh, rồi chạy script nếu trang có.

Khoảng cách địa lý không ngăn việc truy cập vì mạng kết nối các khu vực bằng nhiều tuyến và thiết bị trung gian. Tuy nhiên, tốc độ và độ sẵn sàng phụ thuộc nhiều yếu tố; không thể kết luận rằng mọi website luôn hiện gần như tức thì.

## 8. Thực hành

**Đề bài:** Giả sử bạn mở `youtube.com`, sau đó gửi tin nhắn cho một người bạn trong ứng dụng chat. Hãy tự mô tả vai trò DNS, IP, router, ISP, server và trình duyệt trong lần mở website; sau đó chỉ ra điểm khác nhau giữa hai hoạt động.

- [ ] Nêu được vì sao cần DNS trước khi liên hệ với server.
- [ ] Mô tả được request đi qua router/ISP và server trả response.
- [ ] Nêu được trình duyệt làm gì với dữ liệu nhận về.
- [ ] Giải thích được vì sao chat dùng Internet nhưng không nhất thiết là Web.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Khi nhập `youtube.com`, DNS giúp thiết bị tìm địa chỉ IP phù hợp. Thiết bị gửi request qua router và ISP; các router tiếp tục chuyển tiếp dữ liệu đến mạng máy chủ. Server xử lý yêu cầu rồi gửi response, và trình duyệt nhận dữ liệu để hiển thị giao diện, video, hình ảnh và script. Với tin nhắn chat, ứng dụng gửi nội dung đến server; server xác định người nhận, lưu hoặc chuyển tiếp dữ liệu để thiết bị người nhận nhận được. Cả hai đều dùng Internet, nhưng mở website thuộc dịch vụ Web còn chat có thể là dịch vụ ứng dụng riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Internet với Web** — Internet là hạ tầng kết nối; Web là một dịch vụ chạy trên hạ tầng đó.
- **Nhầm tên miền với IP** — tên miền dễ đọc cho người, còn IP dùng để xác định đích mạng; DNS hỗ trợ phân giải.
- **Nhầm Wi-Fi với Internet** — Wi-Fi nối không dây trong phạm vi cục bộ; đường Internet phía ngoài vẫn có thể mất.
- **Nhầm truy cập website với kết nối một bước** — dữ liệu thường qua mạng nội bộ, router, ISP và nhiều mạng trung gian trước khi tới server.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích Internet là “mạng của các mạng” bằng một ví dụ gần gũi.
2. Hãy mô tả hành trình của request từ lúc nhập tên miền đến khi trình duyệt hiển thị nội dung.
3. Hãy nêu vai trò khác nhau của DNS và router.
4. Hãy giải thích vì sao email, game online hoặc chat có thể dùng Internet mà không phải Web.

## 11. Câu hỏi ôn tập

### Câu 1

Điều nào mô tả đúng nhất Internet?

A. Một máy chủ trung tâm lưu toàn bộ website trên thế giới  
B. Một mạng duy nhất do một tổ chức điều khiển mọi thiết bị  
C. Hệ thống kết nối nhiều mạng và thiết bị trên phạm vi toàn cầu  
D. Một ứng dụng trình duyệt dùng để mở trang web  

**Đáp án:** C. **Giải thích:** Internet liên kết nhiều mạng độc lập. A và B mô tả sai cấu trúc phân tán; D là ứng dụng phía người dùng, không phải Internet.

### Câu 2

Khi người dùng nhập tên miền, DNS chủ yếu giúp việc gì?

A. Tìm địa chỉ IP phù hợp với tên miền để thiết bị liên hệ đích  
B. Chuyển tiếp từng gói qua router trên toàn bộ hành trình mạng  
C. Dựng giao diện và hiển thị trang trong cửa sổ trình duyệt  
D. Lưu toàn bộ nội dung website vào máy tính của người dùng  

**Đáp án:** A. **Giải thích:** DNS hỗ trợ phân giải tên miền thành thông tin địa chỉ. B là vai trò của định tuyến/chuyển tiếp; C thuộc trình duyệt; D không phải chức năng DNS.

### Câu 3

Đúng hay sai: Wi-Fi đang kết nối nghĩa là thiết bị chắc chắn có thể truy cập Internet.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Wi-Fi chỉ thể hiện kết nối không dây cục bộ; router hoặc đường kết nối ISP có thể chưa truy cập được Internet.

### Câu 4

Những nhận định nào đúng về việc truyền dữ liệu trên Internet? (chọn nhiều)

A. Router có thể chuyển tiếp gói dựa trên thông tin địa chỉ đích.  
B. Mọi gói dữ liệu luôn đi qua một tuyến cố định duy nhất.  
C. Dữ liệu lớn thường được chia thành các gói nhỏ khi truyền.  
D. Internet chỉ có thể mở rộng nếu mọi mạng do một máy tính trung tâm quản lý.  

**Đáp án:** A, C. **Giải thích:** Router chuyển tiếp gói dựa trên địa chỉ và dữ liệu thường được chia thành gói. Tuyến có thể thay đổi; Internet không có một máy tính trung tâm điều khiển toàn bộ.

### Câu 5

Vai trò nào phù hợp nhất với ISP?

A. Lưu các bản ghi tên miền và trả lời mọi truy vấn trình duyệt  
B. Kết nối mạng gia đình hoặc công ty với Internet rộng hơn  
C. Render HTML, CSS và JavaScript thành giao diện trang web  
D. Chọn địa chỉ IP cho mọi thiết bị trên toàn cầu  

**Đáp án:** B. **Giải thích:** ISP cung cấp kết nối từ mạng địa phương ra Internet. DNS xử lý phân giải tên miền; trình duyệt render giao diện; ISP không cấp IP cho mọi thiết bị toàn cầu.

### Câu 6

Điểm khác nhau chính giữa Internet và Web là gì?

A. Internet là tên khác của Wi-Fi, còn Web là router không dây  
B. Web kết nối mọi mạng, còn Internet chỉ gồm các trang HTML  
C. Internet chỉ phục vụ email, còn Web chỉ phục vụ video  
D. Internet là hạ tầng liên mạng, còn Web là dịch vụ website chạy trên đó  

**Đáp án:** D. **Giải thích:** Web là một dịch vụ sử dụng Internet. A nhầm Wi-Fi với Internet; B đảo ngược khái niệm; C giới hạn sai phạm vi của cả hai.

### Câu 7

Giả sử một ứng dụng chat gửi tin nhắn qua server cho người nhận. Hãy nêu vai trò của Internet trong tình huống này và giải thích vì sao hoạt động đó không nhất thiết là Web.

**Đáp án:** Internet cung cấp hạ tầng để dữ liệu đi từ thiết bị gửi đến server rồi đến thiết bị nhận qua các mạng và router. Ứng dụng chat có thể là dịch vụ riêng, không phải hệ thống website được truy cập bằng trình duyệt, nên dùng Internet không đồng nghĩa với dùng Web.

## 12. Tóm tắt kiến thức

- Internet là mạng của nhiều mạng, có tính toàn cầu, động và phi tập trung.
- Dữ liệu thường được chia thành gói nhỏ; IP xác định đích và router chuyển tiếp gói qua các mạng.
- DNS giúp tìm địa chỉ IP tương ứng với tên miền; ISP kết nối mạng địa phương ra Internet.
- TCP/IP cung cấp quy tắc chung để nhiều thiết bị và mạng trao đổi dữ liệu.
- Web là một dịch vụ trên Internet; email, chat, game, gọi video và truyền file cũng có thể dùng Internet.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Tên khái niệm nên tự đọc thêm: Internet Protocol, Transmission Control Protocol, Domain Name System, IP routing, World Wide Web.

## 14. Bài học tiếp theo

Tiếp tục với [HTTP là gì và mô hình request-response](./03-http-la-gi-va-mo-hinh-request-response.md) để tìm hiểu quy tắc trao đổi request và response giữa trình duyệt với server.
