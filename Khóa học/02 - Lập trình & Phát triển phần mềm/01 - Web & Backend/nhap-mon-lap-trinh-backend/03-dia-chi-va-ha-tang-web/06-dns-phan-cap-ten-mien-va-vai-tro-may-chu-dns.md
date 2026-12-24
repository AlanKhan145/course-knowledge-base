---
id: "backend--21"
title: "DNS, phân cấp tên miền và vai trò máy chủ DNS"
description: "Giải thích DNS, cấu trúc phân cấp và cách các máy chủ phối hợp để tra cứu tên miền thành địa chỉ IP."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "dns", "domain"]
objectives:
  - "Giải thích DNS và phân biệt domain name, IP address với DNS."
  - "Mô tả cấu trúc phân cấp của DNS và vai trò từng tầng máy chủ."
  - "Trình bày luồng tra cứu tên miền cơ bản có sự tham gia của resolver và máy chủ DNS."
  - "Vận dụng mô hình DNS để giải thích việc truy cập website bằng tên miền."
prerequisites:
  - "Độ sẵn sàng, triển khai website và chọn hosting"
assessment: true
---

# DNS, phân cấp tên miền và vai trò máy chủ DNS
> [!SUMMARY] Tóm tắt nhanh
> DNS giúp thiết bị tìm địa chỉ IP từ tên miền dễ nhớ. Hệ thống phân cấp và các máy chủ DNS phối hợp để tìm câu trả lời, nhờ đó người dùng truy cập website bằng tên thay vì phải ghi nhớ địa chỉ số.

## 1. Tổng quan
Khi mở một website, người dùng thường nhập tên như `example.com`, còn các thiết bị mạng cần địa chỉ IP để tìm đích giao tiếp. **Domain Name System** (DNS, hệ thống tên miền) giải quyết khoảng cách giữa tên dễ nhớ và địa chỉ kỹ thuật. DNS không phải một máy chủ duy nhất; thông tin được quản lý theo tầng và các máy chủ có vai trò khác nhau. Bài này nối kiến thức về domain, IP và hosting với luồng tra cứu DNS; bài tiếp theo sẽ đi sâu vào truy vấn và các loại bản ghi.

## 2. Mục tiêu học tập
- [ ] Giải thích DNS và phân biệt domain name, IP address với DNS.
- [ ] Mô tả cấu trúc phân cấp của DNS và vai trò từng tầng máy chủ.
- [ ] Trình bày luồng tra cứu tên miền cơ bản có sự tham gia của resolver và máy chủ DNS.
- [ ] Vận dụng mô hình DNS để giải thích việc truy cập website bằng tên miền.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Độ sẵn sàng, triển khai website và chọn hosting](./05-do-san-sang-trien-khai-website-va-chon-hosting.md). Hai ý cần nhớ: domain là tên website dễ đọc; hosting là nơi dịch vụ hoặc nội dung website được vận hành. DNS giúp thiết bị xác định địa chỉ mạng phù hợp khi người dùng dùng domain.

## 4. Thử đoán trước
1. Vì sao trình duyệt không thể chỉ dựa vào tên `example.com` để gửi dữ liệu qua mạng?
2. Máy chủ DNS nào thường nhận câu hỏi đầu tiên từ thiết bị của bạn?
3. Nếu một máy chủ không lưu IP của website, nó vẫn có thể giúp việc tra cứu như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. DNS nối tên dễ nhớ với địa chỉ IP
**DNS** là viết tắt của **Domain Name System** (hệ thống tên miền). Nhiệm vụ thường gặp của DNS là tra cứu tên miền và trả về thông tin địa chỉ để thiết bị có thể kết nối tới đúng đích. Chẳng hạn, người dùng nhập `google.com`; máy cần tìm thông tin IP tương ứng trước khi thiết lập kết nối.

**Domain name** (tên miền) là tên dễ nhớ dành cho con người, như `example.com` hoặc `google.com`. **IP address** (địa chỉ IP) là địa chỉ số dùng để nhận diện thiết bị hoặc điểm cuối trên mạng, ví dụ `192.168.1.10`, `93.184.216.34`, `142.250.190.14` hay `8.8.8.8`. DNS là hệ thống tra cứu ở giữa, không phải một tên miền hay một địa chỉ IP.

Có thể hình dung DNS như danh bạ, sổ tra cứu địa chỉ hoặc hệ thống chỉ đường trên Internet. Bạn nhớ `youtube.com`, `facebook.com` hay `openai.com`, còn thiết bị cần thông tin mạng để liên lạc.

### 5.2. Vì sao Internet cần DNS
Thiết bị giao tiếp dựa trên thông tin địa chỉ mạng, trong khi con người dễ nhớ tên hơn nhiều dãy số. Nếu không có DNS, người dùng phải ghi nhớ IP mỗi khi truy cập website. Việc đó bất tiện, khó xây dựng thương hiệu bằng một tên dễ nhận biết, và khi IP thay đổi thì người dùng cũng phải cập nhật địa chỉ.

DNS cho phép người dùng tiếp tục dùng tên miền quen thuộc trong khi thông tin kỹ thuật được quản lý ở phía sau. Nó làm Internet thân thiện hơn với con người, giúp tổ chức và quản lý tên miền trên quy mô toàn cầu, đồng thời cung cấp địa chỉ cần thiết để kết nối.

### 5.3. DNS được tổ chức theo tầng
DNS là hệ thống phân cấp, không phải một danh bạ đặt trên một máy chủ duy nhất. Trong một lần tra cứu chưa có dữ liệu lưu tạm, resolver có thể hỏi qua các tầng: root, máy chủ TLD, rồi máy chủ có thẩm quyền của tên miền.

```mermaid
flowchart TD
A["Thiết bị người dùng"] --> B["Local DNS resolver"]
B --> C["Root server"]
C --> D["TLD server"]
D --> E["Authoritative server"]
E --> B
B --> A
```

Sơ đồ cho thấy vai trò chỉ đường và trả kết quả. Trong thực tế, resolver có thể đã có câu trả lời trong bộ nhớ đệm nên không cần hỏi tất cả các tầng mỗi lần.

### 5.4. Root server chỉ đến tầng TLD
**Root server** (máy chủ gốc) ở tầng cao của hệ thống DNS. Nó không nhất thiết lưu IP của mọi website. Vai trò chính của nó là chỉ resolver đến máy chủ TLD quản lý phần đuôi tên miền phù hợp. Ví dụ, khi cần tra cứu tên thuộc `.com`, root server hướng truy vấn tới nơi phụ trách TLD `.com`.

Có thể ví root server như bảng chỉ đường tổng quát: nó không đưa toàn bộ hồ sơ của từng website, mà chỉ giúp tìm đúng khu vực quản lý tiếp theo.

### 5.5. TLD server xác định nơi quản lý tên miền
**Top-Level Domain** (TLD, tên miền cấp cao nhất) là phần cuối của tên miền như `.com`, `.org`, `.net` hoặc `.vn`. **TLD server** (máy chủ TLD) quản lý thông tin về các tên miền thuộc nhóm TLD đó và biết máy chủ có thẩm quyền nào quản lý tên miền cụ thể.

Ví dụ, với `google.com`, máy chủ TLD `.com` có thể chỉ resolver tới authoritative server chịu trách nhiệm cho `google.com`. Nếu root chỉ đến “khu vực `.com`”, TLD server tiếp tục chỉ đến đơn vị quản lý chính xác tên miền.

### 5.6. Authoritative server giữ câu trả lời chính thức
**Authoritative server** (máy chủ DNS có thẩm quyền) lưu các bản ghi DNS chính thức cho một vùng tên miền. Nó có thể trả lời các câu hỏi như `example.com` có thông tin địa chỉ nào. Những loại bản ghi thường gặp gồm A, AAAA, CNAME và MX; cách dùng từng loại sẽ được học ở bài tiếp theo.

Đây là nơi có câu trả lời có thẩm quyền về dữ liệu DNS của tên miền, giống như hồ sơ chính thức trong một hệ thống tra cứu. Nó không đồng nghĩa với máy chủ web: một bên trả lời thông tin DNS, bên kia phục vụ website hoặc ứng dụng.

### 5.7. Local DNS server nhận việc tra cứu đầu tiên
**Local DNS server** (máy chủ DNS cục bộ), còn gọi là **recursive resolver** (trình phân giải đệ quy) hoặc DNS resolver cục bộ, thường là nơi thiết bị hỏi đầu tiên. Nó có thể do nhà cung cấp Internet, công ty hoặc dịch vụ DNS công cộng vận hành.

Resolver nhận yêu cầu từ thiết bị. Nếu chưa có câu trả lời phù hợp, nó đi hỏi các máy chủ cần thiết, nhận thông tin rồi trả về cho thiết bị. Nó thường lưu tạm kết quả trong **cache** (bộ nhớ đệm) để lần sau trả lời nhanh hơn và giảm việc phải hỏi lại toàn bộ hệ thống.

### 5.8. Bảng phân biệt vai trò
| Thành phần | Vai trò chính | Có nhất thiết giữ IP của mọi website? |
|---|---|---|
| Domain name | Tên dễ nhớ mà người dùng nhập | Không áp dụng |
| IP address | Địa chỉ số để thiết bị giao tiếp | Không áp dụng |
| Local DNS resolver | Nhận yêu cầu, tra cứu thay thiết bị, lưu tạm kết quả | Không |
| Root server | Chỉ đến máy chủ TLD phù hợp | Không |
| TLD server | Chỉ đến authoritative server quản lý tên miền | Không |
| Authoritative server | Trả dữ liệu DNS chính thức của tên miền | Giữ bản ghi của vùng mình quản lý |

## 6. Giải thích chi tiết
Khi người dùng nhập domain, thiết bị thường gửi câu hỏi tới resolver đã cấu hình. Nếu resolver chưa có kết quả trong cache, nó bắt đầu tra cứu. Root server giúp xác định tầng TLD, TLD server giúp xác định authoritative server, rồi authoritative server trả dữ liệu DNS chính thức. Resolver chuyển kết quả về cho thiết bị; thiết bị dùng địa chỉ nhận được để tiếp tục kết nối tới dịch vụ.

Đây là phân công công việc. Root không cần biết IP của mọi website; TLD không cần lưu toàn bộ dữ liệu bản ghi ứng dụng; authoritative server không nhất thiết nhận trực tiếp câu hỏi từ mọi người dùng. Resolver làm vai trò “đi hỏi thay bạn” và thường tái sử dụng câu trả lời đã lưu.

> [!TIP] Mẹo nhớ
> Hãy nhớ chuỗi “resolver hỏi, root chỉ TLD, TLD chỉ authoritative, authoritative trả dữ liệu”. Mỗi tầng thu hẹp phạm vi tra cứu.

> [!WARNING] Cảnh báo
> DNS hỗ trợ tìm thông tin địa chỉ, nhưng không tự tải trang web, không xử lý HTTP và không đảm bảo máy chủ đích đang hoạt động. Có IP rồi, thiết bị vẫn phải kết nối tới dịch vụ web.

> [!NOTE] Giới hạn
> Một tên miền có thể liên quan nhiều bản ghi và một website có thể dùng hạ tầng phức tạp. Vì vậy không nên hiểu DNS luôn là phép đổi một tên thành đúng một IP cố định; bài tiếp theo sẽ xét các loại record và luồng cụ thể hơn.

Bộ nhớ đệm cũng giải thích vì sao không phải mọi lần tra cứu đều quay lại root. Khi resolver còn giữ kết quả hợp lệ, nó có thể trả lời trực tiếp. Khi thông tin DNS được thay đổi, các bản sao lưu tạm ở nhiều resolver có thể khiến thay đổi chưa xuất hiện đồng thời ở mọi nơi; thời điểm cập nhật phụ thuộc cấu hình lưu tạm.

## 7. Ví dụ minh họa
Giả sử bạn nhập `example.com` vào trình duyệt và resolver của mạng chưa lưu thông tin cần thiết.

1. Thiết bị gửi yêu cầu tra cứu `example.com` tới local DNS resolver. Resolver là nơi nhận câu hỏi đầu tiên, không phải authoritative server mặc định.
2. Resolver hỏi root server để biết máy chủ TLD nào phụ trách phần đuôi `.com`. Root không cần cung cấp IP website.
3. Resolver hỏi TLD server của `.com`. Máy chủ này chỉ resolver tới authoritative server đang quản lý `example.com`.
4. Resolver hỏi authoritative server để lấy bản ghi thích hợp cho tên miền. Máy chủ này trả dữ liệu DNS chính thức của vùng quản lý.
5. Resolver trả kết quả cho thiết bị. Thiết bị dùng địa chỉ đó để kết nối tới máy chủ cung cấp dịch vụ web.

Lý do quá trình được chia tầng là mỗi máy chủ tập trung quản lý một phạm vi. Nếu resolver đã cache kết quả hợp lệ, một phần hoặc toàn bộ bước hỏi các máy chủ bên ngoài có thể được bỏ qua.

## 8. Thực hành
**Đề bài:** Giả sử một máy tính cần truy cập `shop.example.com` và resolver cục bộ chưa có kết quả trong cache. Hãy ghi thứ tự các vai trò DNS được hỏi, nêu việc mỗi vai trò làm và giải thích vì sao resolver có thể trả lời ngay ở lần tra cứu sau.

- [ ] Phân biệt yêu cầu từ thiết bị với dữ liệu chính thức của tên miền.
- [ ] Xếp đúng root, TLD và authoritative theo luồng tra cứu.
- [ ] Nêu vai trò của local resolver và cache.
- [ ] Giải thích vì sao DNS không tự tải nội dung website.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thiết bị hỏi local DNS resolver trước. Khi chưa có cache, resolver hỏi root để tìm TLD phù hợp, hỏi TLD để tìm authoritative server của tên miền, rồi hỏi authoritative server để lấy bản ghi. Resolver trả kết quả về thiết bị và có thể lưu tạm trong cache. Lần sau, nếu kết quả còn dùng được, resolver có thể trả lời mà không hỏi lại toàn bộ các tầng. Thiết bị vẫn cần kết nối tới dịch vụ web sau khi có thông tin địa chỉ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm domain name với IP address** — domain là tên dễ đọc; IP là địa chỉ số phục vụ giao tiếp mạng.
- **Nhầm DNS với một máy chủ duy nhất** — DNS là hệ thống phân cấp gồm nhiều vai trò máy chủ phối hợp.
- **Nhầm root server với nơi giữ IP của mọi website** — root chủ yếu chỉ đến máy chủ TLD phù hợp.
- **Nhầm authoritative server với web server** — authoritative trả dữ liệu DNS chính thức; web server phục vụ nội dung hoặc ứng dụng.

## 10. Giải thích bằng lời của bạn
1. Vì sao DNS cần thiết khi con người dùng tên miền còn thiết bị cần địa chỉ IP?
2. Hãy mô tả vai trò của root server và TLD server bằng một phép so sánh đời thường.
3. Authoritative server khác local DNS resolver ở điểm nào?
4. Vì sao cache giúp giảm số lần tra cứu qua các tầng DNS?

## 11. Câu hỏi ôn tập

### Câu 1
DNS là viết tắt của cụm từ nào?

A. Domain Name System  
B. Data Network Service  
C. Device Name Server  
D. Digital Number Sequence  

**Đáp án:** A. **Giải thích:** DNS là viết tắt của Domain Name System; các cụm còn lại không phải tên chuẩn của hệ thống này.

### Câu 2
Vai trò nào mô tả đúng nhất domain name, IP address và DNS?

A. Domain là địa chỉ số, IP là tên dễ nhớ, DNS lưu trang web.  
B. Domain là tên dễ nhớ, IP là địa chỉ mạng, DNS tra cứu thông tin giữa chúng.  
C. Domain là máy chủ, IP là giao thức web, DNS là tên của nhà cung cấp Internet.  
D. Domain là bản ghi mail, IP là bộ nhớ đệm, DNS là phần mềm trình duyệt.  

**Đáp án:** B. **Giải thích:** Domain là tên người dùng dễ nhớ, IP là địa chỉ kỹ thuật, DNS giúp tra cứu thông tin cần thiết để kết nối.

### Câu 3
Vai trò chính của root server trong một lần tra cứu chưa có cache là gì?

A. Tải nội dung HTML của website về trình duyệt.  
B. Trả lời thay authoritative server mọi bản ghi của tên miền.  
C. Chỉ resolver tới máy chủ TLD phù hợp với phần đuôi tên miền.  
D. Cấp phát IP riêng cho thiết bị người dùng.  

**Đáp án:** C. **Giải thích:** Root server giúp resolver tìm TLD server phù hợp; nó không tải trang, cấp IP thiết bị hay lưu toàn bộ câu trả lời website.

### Câu 4
TLD server của `.com` có thể giúp resolver như thế nào khi tra cứu `google.com`?

A. Chỉ đến authoritative server quản lý `google.com`.  
B. Trả nội dung trang chủ Google trực tiếp cho trình duyệt.  
C. Xác thực người dùng trước khi họ truy cập website.  
D. Chọn nhà cung cấp Internet cho thiết bị đang truy vấn.  

**Đáp án:** A. **Giải thích:** TLD server biết authoritative server nào phụ trách tên miền trong TLD tương ứng; việc phục vụ trang và xác thực thuộc các hệ thống khác.

### Câu 5
Những mô tả nào đúng về local DNS resolver và authoritative server? (chọn nhiều)

A. Local resolver thường nhận yêu cầu tra cứu đầu tiên từ thiết bị.  
B. Authoritative server giữ dữ liệu DNS chính thức của vùng tên miền mình quản lý.  
C. Local resolver luôn là máy chủ web đang chạy ứng dụng.  
D. Authoritative server có nhiệm vụ chỉ mọi truy vấn Internet tới root.  

**Đáp án:** A, B. **Giải thích:** Resolver nhận và thực hiện tra cứu thay thiết bị, còn authoritative server trả dữ liệu chính thức của vùng quản lý; C và D gán nhầm vai trò.

### Câu 6
Đúng hay sai: Root server nhất thiết phải lưu địa chỉ IP của mọi website trên Internet.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Root server chủ yếu chỉ resolver tới máy chủ TLD phù hợp và không nhất thiết lưu IP của mọi website.

### Câu 7
Vì sao bộ nhớ đệm của local DNS resolver có thể làm lần tra cứu sau không cần hỏi lại toàn bộ các tầng?

**Đáp án:** Resolver có thể lưu tạm kết quả tra cứu còn dùng được và trả kết quả đó cho thiết bị khi nhận yêu cầu tương tự. Nhờ vậy giảm số lần hỏi lại root, TLD và authoritative server.

## 12. Tóm tắt kiến thức
- DNS là viết tắt của Domain Name System, giúp tra cứu thông tin từ tên miền dễ nhớ để thiết bị có thể kết nối bằng địa chỉ mạng.
- Domain name là tên; IP address là địa chỉ số; DNS là hệ thống tra cứu giữa người dùng và thông tin kỹ thuật.
- Root server chỉ đến tầng TLD; TLD server chỉ đến authoritative server phụ trách tên miền.
- Authoritative server giữ dữ liệu DNS chính thức; local resolver nhận yêu cầu đầu tiên, tra cứu và lưu tạm kết quả.
- DNS giúp Internet dễ dùng hơn nhưng không tự tải trang web hay đảm bảo máy chủ đích đang hoạt động.

## 13. Tài liệu tham khảo
1. Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
2. Tên miền và hệ thống DNS.
3. DNS recursive resolver và authoritative name server.

## 14. Bài học tiếp theo
Tiếp tục với [Truy vấn DNS, DNS record và luồng từ domain đến website](./07-truy-van-dns-dns-record-va-luong-tu-domain-den.md) để tìm hiểu cách truy vấn diễn ra và các bản ghi DNS mang thông tin gì.
