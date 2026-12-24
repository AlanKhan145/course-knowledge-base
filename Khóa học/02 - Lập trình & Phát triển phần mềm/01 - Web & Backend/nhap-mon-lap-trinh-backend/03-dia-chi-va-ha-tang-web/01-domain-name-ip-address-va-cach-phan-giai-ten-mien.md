---
id: "backend--16"
title: "Domain name, IP address và cách phân giải tên miền"
description: "Giải thích được domain name, IP address và cách DNS giúp trình duyệt tìm máy chủ của website."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "domain", "dns"]
objectives:
  - "Giải thích được domain name và lý do website thường dùng tên miền."
  - "So sánh được domain name với IP address và URL."
  - "Nhận diện được second-level domain và top-level domain trong tên miền phổ biến."
  - "Mô tả được các bước cơ bản từ nhập tên miền đến kết nối máy chủ."
prerequisites:
  - "Ôn tập: Internet, Web và HTTP"
assessment: true
---

# Domain name, IP address và cách phân giải tên miền
> [!SUMMARY] Tóm tắt nhanh
> Domain name là tên dễ nhớ dành cho con người, còn IP address giúp các thiết bị định vị và giao tiếp trên mạng. DNS tra cứu tên miền để trình duyệt có thông tin cần thiết trước khi kết nối tới máy chủ.

## 1. Tổng quan
Khi mở một website, bạn thường nhập một tên như `example.com` thay vì một dãy số. Tên dễ nhớ này không tự truyền dữ liệu đến website; phía sau nó là các địa chỉ và bước tra cứu của hệ thống mạng. Bài này làm rõ mối quan hệ giữa tên miền, địa chỉ IP và DNS ở mức nhập môn. Đây là nền tảng để hiểu registrar, URL, hosting và các bài DNS chuyên sâu tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích được domain name và lý do website thường dùng tên miền.
- [ ] So sánh được domain name với IP address và URL.
- [ ] Nhận diện được second-level domain và top-level domain trong tên miền phổ biến.
- [ ] Mô tả được các bước cơ bản từ nhập tên miền đến kết nối máy chủ.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Ôn tập: Internet, Web và HTTP](../02-internet-va-web/07-on-tap-internet-web-va-http.md). Hãy nhớ rằng trình duyệt gửi request qua mạng đến một máy chủ, rồi nhận response. Cũng cần phân biệt Internet là hạ tầng kết nối các thiết bị, còn Web là một dịch vụ chạy trên hạ tầng đó.

## 4. Thử đoán trước
1. Vì sao người dùng thường nhớ `google.com` dễ hơn một địa chỉ gồm nhiều chữ số?
2. Khi nhập tên miền, trình duyệt dựa vào thông tin nào để kết nối tới máy chủ?
3. Trong `example.com`, phần nào là TLD?

## 5. Kiến thức cốt lõi

### 5.1. Domain name là tên dễ đọc
**Domain name** (tên miền) là tên Internet ở dạng chữ, được dùng để người dùng dễ đọc, nhớ và sử dụng. Ví dụ phổ biến là `google.com`, `youtube.com`, `facebook.com` và `openai.com`. Tên miền đại diện cho một điểm đến trên mạng, nhưng bản thân chuỗi chữ không phải địa chỉ kỹ thuật mà các thiết bị dùng để gửi gói tin.

Có thể hình dung con người thích nhớ tên, trong khi thiết bị cần thông tin định vị theo quy tắc mạng. Tên miền tạo ra lớp dễ dùng ở phía người dùng. Nó cũng giúp website có tên nhất quán để giao tiếp, giới thiệu thương hiệu và quản lý việc truy cập.

### 5.2. IP address là địa chỉ mạng
**IP address** (địa chỉ IP) là địa chỉ mạng dùng để định vị thiết bị hoặc giao diện mạng trong quá trình giao tiếp. Ví dụ dạng IPv4 có thể viết như `142.250.190.14`. Máy tính trên Internet sử dụng địa chỉ IP để chuyển dữ liệu đến đúng đích ở từng chặng mạng.

Một dịch vụ có thể thay đổi hạ tầng hoặc sử dụng nhiều máy chủ, nên không nên coi một IP ghi nhớ được là danh tính cố định của cả website. Người dùng vẫn cần một tên dễ nhớ; hệ thống mạng cần địa chỉ IP để định tuyến dữ liệu.

### 5.3. Vì sao dùng tên miền
Nếu chỉ truy cập bằng IP, người dùng phải ghi nhớ các dãy số, phân biệt nhiều website và cập nhật khi địa chỉ thay đổi. Chẳng hạn tên `shopabc.com` dễ nhận ra hơn `192.0.2.25`. Tên miền giúp địa chỉ kỹ thuật trở nên thân thiện, hỗ trợ thương hiệu và giúp việc sử dụng website thuận tiện hơn.

Tên miền cũng có lợi ở góc độ quản lý: chủ sở hữu có thể cấu hình tên để hướng tới hạ tầng phù hợp mà không bắt người dùng học địa chỉ mới. Tuy nhiên, tên miền không bảo đảm website luôn hoạt động, an toàn hay đáng tin. Nó chỉ là một phần của cách truy cập.

### 5.4. Cấu trúc tên miền cơ bản
Trong `example.com`, phần `example` là **second-level domain** (tên miền cấp hai), thường là phần tên chính được cá nhân hoặc tổ chức lựa chọn. Nó có thể đại diện cho thương hiệu, công ty, dự án, sản phẩm hoặc tên cá nhân. Trong `google.com`, phần `google` là second-level domain; trong `github.com`, phần đó là `github`.

Phần `.com` là **top-level domain**, viết tắt TLD (tên miền cấp cao nhất). Một số TLD thường gặp là `.com`, `.org`, `.net`, `.edu`, `.gov` và `.vn`. `.com` thường được dùng cho mục đích thương mại hoặc phổ biến nói chung; `.org` hay gắn với tổ chức; `.edu` liên quan giáo dục; `.gov` liên quan cơ quan chính phủ; `.vn` là TLD quốc gia của Việt Nam. Trong thực tế hiện đại, cách dùng không phải lúc nào cũng bị bó buộc cứng theo ý nghĩa gợi liên tưởng; mục đích và chiến lược thương hiệu cũng ảnh hưởng lựa chọn.

| Tên miền | Second-level domain | TLD hoặc phần đuôi dễ nhận ra |
|---|---|---|
| `google.com` | `google` | `.com` |
| `wikipedia.org` | `wikipedia` | `.org` |
| `moet.gov.vn` | `moet` trong cách nhìn đơn giản | `.vn`, với `.gov` ở phần cấp dưới |

`moet.gov.vn` cho thấy tên miền thực tế có thể gồm nhiều nhãn phân tách bằng dấu chấm. Không phải cứ phần đứng ngay trước TLD quốc gia là second-level domain theo nghĩa đăng ký; cách phân cấp và chính sách đăng ký có thể phức tạp hơn. Ở mức này, hãy nhận diện tên chính và phần đuôi, đồng thời tránh coi mọi tên miền chỉ có đúng hai phần.

### 5.5. DNS nối tên với địa chỉ IP
**DNS (Domain Name System)** (hệ thống tên miền) là hệ thống tra cứu tên miền và thông tin liên quan, trong đó có địa chỉ IP. Khi người dùng nhập `example.com`, hệ thống có thể hỏi DNS để tìm địa chỉ phù hợp. Sau đó trình duyệt hoặc hệ điều hành dùng kết quả tra cứu để thiết lập kết nối mạng tới máy chủ.

```mermaid
flowchart LR
A["Người dùng nhập tên miền"] --> B["Hệ thống tra cứu DNS"]
B --> C["Nhận địa chỉ IP phù hợp"]
C --> D["Trình duyệt kết nối máy chủ"]
D --> E["Máy chủ trả dữ liệu"]
E --> F["Trình duyệt hiển thị website"]
```

Sơ đồ cho thấy DNS là bước tra cứu trong hành trình, không phải nơi lưu toàn bộ website. Sau khi có thông tin địa chỉ, trình duyệt vẫn cần kết nối và gửi request; máy chủ xử lý rồi trả response như đã học về HTTP.

### 5.6. Domain name không đồng nghĩa với URL
**URL (Uniform Resource Locator)** (địa chỉ định vị tài nguyên) có thể chứa giao thức, tên miền, đường dẫn và thông tin khác. Ví dụ một URL có thể trỏ tới một trang cụ thể trong website, còn domain name là phần tên miền như `example.com`. Vì vậy hai khái niệm liên quan nhưng không thể thay thế cho nhau. Bài tiếp theo sẽ đi sâu hơn vào URL và registrar.

## 6. Giải thích chi tiết
Hãy hình dung tên miền như tên cửa hàng, IP như địa chỉ kỹ thuật hoặc tọa độ giúp tìm tới nơi đó, còn DNS như danh bạ tra cứu. Bạn thường nói “đến cửa hàng X” thay vì đọc tọa độ. Tương tự, người dùng nhập tên miền, còn thiết bị cần thông tin IP để giao tiếp qua mạng.

Quy trình có thể gồm nhiều lớp lưu đệm và nhiều máy chủ DNS; vì vậy không nhất thiết mỗi lần truy cập đều thực hiện cùng một chuỗi hỏi đáp từ đầu. Một kết quả tra cứu còn có thể thay đổi theo cấu hình, vị trí, thời điểm hoặc hạ tầng dịch vụ. Ở bài này, mô hình “hỏi DNS rồi nhận IP” là mô hình cơ bản để nắm nguyên lý; bài về phân cấp DNS sẽ trình bày sâu hơn.

> [!TIP] Mẹo ghi nhớ
> Tên miền dành cho con người dễ gọi; IP phục vụ việc định vị và giao tiếp mạng; DNS giúp tra cứu thông tin từ tên miền.

> [!WARNING] Giới hạn của phép ví
> DNS giống danh bạ ở ý tưởng tra cứu, nhưng không phải một cuốn danh bạ tĩnh duy nhất. Hệ thống DNS phân tán, có bộ nhớ đệm và có nhiều loại dữ liệu, nên kết quả và đường tra cứu phụ thuộc cấu hình.

Một website cũng không nhất thiết chỉ có một IP. Dịch vụ lớn có thể phân phối lưu lượng qua nhiều máy chủ; một IP có thể phục vụ nhiều website. Do đó, quan hệ giữa domain và IP không phải lúc nào cũng là một-một cố định. Khi gõ tên miền, trình duyệt còn dựa vào URL và giao thức để biết cần truy cập tài nguyên nào, rồi mới gửi request.

> [!NOTE] Về đuôi tên miền
> Các TLD gợi ý mục đích hoặc phạm vi, nhưng cách sử dụng thực tế có thể linh hoạt. Không nên kết luận một website là tổ chức giáo dục hay cơ quan chính phủ chỉ dựa trên đuôi tên miền trong ví dụ.

## 7. Ví dụ minh họa
Giả sử bạn muốn mở trang của một dự án và nhập `openai.com` vào thanh địa chỉ. Luồng cơ bản diễn ra như sau:

1. Trình duyệt đọc tên miền trong địa chỉ bạn nhập. Bạn chỉ cần nhớ tên dễ đọc thay vì một dãy IP.
2. Hệ thống tra cứu DNS để tìm thông tin địa chỉ IP phù hợp với tên đó. Kết quả có thể được lấy từ bộ nhớ đệm hoặc từ máy chủ DNS theo cấu hình.
3. Trình duyệt dùng thông tin địa chỉ để kết nối tới máy chủ. Domain name đã giúp chọn điểm đến, còn giao tiếp mạng dùng địa chỉ IP.
4. Trình duyệt gửi request; máy chủ trả response chứa dữ liệu website. Trình duyệt xử lý dữ liệu và hiển thị trang.

Lý do phân chia các bước là mỗi thành phần có vai trò riêng: tên miền giúp con người gọi điểm đến, DNS tra cứu, IP hỗ trợ định vị, còn HTTP vận chuyển request và response giữa trình duyệt với máy chủ ứng dụng.

## 8. Thực hành
**Đề bài:** Giả sử một cửa hàng trực tuyến đang giới thiệu địa chỉ `shopabc.com`, và người học thấy một địa chỉ IP `192.0.2.25` trong tài liệu vận hành. Hãy viết vài câu giải thích vì sao cửa hàng dùng tên miền, phần nào là second-level domain và TLD, cùng các bước cơ bản khi khách nhập tên miền để mở website.

- [ ] Nêu được khác biệt giữa tên dễ nhớ và địa chỉ IP.
- [ ] Xác định `shopabc` và `.com` trong tên miền.
- [ ] Mô tả DNS tra cứu trước khi trình duyệt kết nối máy chủ.
- [ ] Nêu được máy chủ trả dữ liệu để trình duyệt hiển thị website.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

`shopabc.com` là tên dễ nhớ để khách truy cập và nhận diện cửa hàng; `192.0.2.25` là một địa chỉ IP dạng IPv4 dùng trong giao tiếp mạng. Trong `shopabc.com`, `shopabc` là second-level domain và `.com` là TLD. Khi khách nhập tên miền, hệ thống tra cứu DNS để có thông tin IP phù hợp, trình duyệt kết nối tới máy chủ, gửi request, nhận response rồi hiển thị website.

</details>

## 9. Những lỗi thường gặp
- **Nhầm domain name với IP address** — tên miền là tên dễ đọc; IP là địa chỉ mạng phục vụ việc định vị và giao tiếp.
- **Nhầm DNS với máy chủ website** — DNS tra cứu dữ liệu tên miền; máy chủ website xử lý request và trả nội dung.
- **Nhầm TLD với toàn bộ phần đuôi của mọi tên miền** — `moet.gov.vn` có nhiều nhãn; cấu trúc đăng ký có thể nhiều cấp.
- **Nhầm domain name với URL** — tên miền là một thành phần thường có trong URL; URL có thể chỉ rõ giao thức và tài nguyên cụ thể.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích domain name là gì bằng một ví dụ đời thường.
2. Vì sao trình duyệt cần thông tin IP dù người dùng nhập tên miền?
3. Hãy phân tích các phần của `wikipedia.org`.
4. Hãy mô tả ngắn gọn luồng từ nhập tên miền đến lúc website hiện ra.

## 11. Câu hỏi ôn tập

### Câu 1
Domain name chủ yếu giúp giải quyết khó khăn nào khi người dùng truy cập website?

A. Giúp người dùng nhớ tên dễ đọc thay vì ghi nhớ địa chỉ số khó phân biệt  
B. Mã hóa mọi dữ liệu website trước khi gửi qua mạng  
C. Thay thế hoàn toàn máy chủ lưu trữ nội dung của website  
D. Ngăn địa chỉ IP của máy chủ thay đổi trong tương lai  

**Đáp án:** A. **Giải thích:** Tên miền tạo cách gọi dễ nhớ cho con người. Mã hóa, lưu trữ website và giữ IP cố định là chức năng khác hoặc không được tên miền bảo đảm.

### Câu 2
Trong `example.com`, phần nào là top-level domain?

A. `example`  
B. `com`  
C. Toàn bộ `example.com`  
D. Phần giao thức đứng trước tên miền  

**Đáp án:** B. **Giải thích:** `.com` là TLD trong ví dụ này. `example` là second-level domain; toàn bộ chuỗi là tên miền, còn giao thức thuộc cấu trúc URL.

### Câu 3
Vai trò cơ bản của DNS khi người dùng nhập tên miền là gì?

A. Tạo nội dung HTML để trình duyệt hiển thị  
B. Xác thực mật khẩu của người dùng trên website  
C. Tra cứu thông tin như địa chỉ IP gắn với tên miền  
D. Lưu tất cả tệp của website trên một máy chủ duy nhất  

**Đáp án:** C. **Giải thích:** DNS cung cấp khả năng tra cứu tên miền và dữ liệu liên quan. HTML, xác thực và lưu tệp website thuộc các thành phần khác.

### Câu 4
Đúng hay sai: Nhận định sau đúng hay sai: `openai.com` là một URL hoàn chỉnh có giao thức và đường dẫn tài nguyên được chỉ rõ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `openai.com` là tên miền được viết riêng. URL có thể bao gồm giao thức và đường dẫn, nhưng các phần đó không xuất hiện trong chuỗi này.

### Câu 5
Chọn các nhận định đúng về domain name và IP address (chọn nhiều).

A. Domain name thường dễ nhớ hơn một dãy số địa chỉ IP  
B. DNS là máy chủ lưu nội dung mọi website có tên miền  
C. IP address tham gia định vị thiết bị hoặc giao diện mạng  
D. Mỗi tên miền luôn gắn cố định với đúng một IP ở mọi thời điểm  

**Đáp án:** A, C. **Giải thích:** Tên miền thân thiện với người dùng và IP hỗ trợ định vị mạng. DNS không phải nơi lưu toàn bộ website; một tên miền có thể có nhiều địa chỉ hoặc kết quả thay đổi theo cấu hình.

### Câu 6
Trong `moet.gov.vn`, cách hiểu nào phù hợp ở mức nhập môn?

A. `moet` là TLD quốc gia, còn `.vn` là tên thương hiệu  
B. Tên miền chỉ có thể gồm hai phần nên ví dụ này không hợp lệ  
C. `.gov.vn` là địa chỉ IP được viết bằng chữ  
D. Tên miền có nhiều nhãn; `.vn` là TLD quốc gia và `.gov` nằm ở phần cấp dưới  

**Đáp án:** D. **Giải thích:** Tên miền có thể có nhiều nhãn phân cách bằng dấu chấm. `.vn` là TLD quốc gia, còn việc phân cấp và đăng ký có thể phức tạp hơn dạng `example.com`.

### Câu 7
Giả sử khách nhập `shopabc.com` để mở website. Hãy nêu các bước chính từ lúc nhập tên miền đến khi trang được hiển thị.

**Đáp án:** Hệ thống tra cứu DNS để tìm thông tin IP phù hợp với `shopabc.com`; trình duyệt dùng thông tin đó để kết nối tới máy chủ và gửi request. Máy chủ trả response, rồi trình duyệt xử lý dữ liệu để hiển thị website.

## 12. Tóm tắt kiến thức
- Domain name là tên dễ đọc, giúp con người truy cập điểm đến trên Internet thuận tiện hơn.
- IP address là địa chỉ mạng để thiết bị định vị và giao tiếp; domain name không thay thế vai trò kỹ thuật này.
- DNS tra cứu tên miền để cung cấp thông tin liên quan như địa chỉ IP, có thể qua bộ nhớ đệm và nhiều máy chủ.
- Trong `example.com`, `example` là second-level domain và `.com` là TLD; tên miền thực tế có thể gồm nhiều cấp.
- Domain name thường xuất hiện trong URL nhưng không đồng nghĩa với toàn bộ URL.
- Luồng cơ bản gồm nhập tên miền, tra cứu DNS, kết nối máy chủ, nhận dữ liệu và hiển thị website.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- Domain Name System (DNS).
- Internet Protocol (IP).

## 14. Bài học tiếp theo
Tiếp tục với [Registrar, URL và vai trò domain trong website](./02-registrar-url-va-vai-tro-domain-trong-website.md) để hiểu nơi đăng ký tên miền và cách tên miền nằm trong địa chỉ URL.
