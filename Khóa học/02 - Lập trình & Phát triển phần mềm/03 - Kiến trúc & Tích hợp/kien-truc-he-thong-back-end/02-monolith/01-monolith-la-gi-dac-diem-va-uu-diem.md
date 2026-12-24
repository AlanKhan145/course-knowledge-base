---
id: "kientruc-backend--05"
title: "Monolith là gì, đặc điểm và ưu điểm"
description: "Giải thích cấu trúc monolith, nhận diện cách ứng dụng vận hành và đánh giá khi nào mô hình này phù hợp."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "monolith", "thiet-ke-ung-dung"]
objectives:
  - "Giải thích được monolith và các đặc điểm triển khai cốt lõi."
  - "Mô tả được luồng xử lý request và dữ liệu trong ứng dụng monolith."
  - "So sánh được monolith với microservices ở mức tổ chức và triển khai."
  - "Vận dụng được ưu điểm của monolith để chọn mô hình cho ứng dụng nhỏ và vừa."
prerequisites:
  - "Ôn tập: Nền tảng kiến trúc phần mềm"
assessment: true
---

# Monolith là gì, đặc điểm và ưu điểm

> [!SUMMARY] Tóm tắt nhanh
> Monolith gom nhiều chức năng back-end vào một ứng dụng được xây dựng và triển khai như một đơn vị. Cách này thường giúp đội nhỏ phát triển, kiểm thử và vận hành lúc đầu đơn giản hơn, dù vẫn cần tổ chức code để hệ thống không trở nên rối khi lớn dần.

## 1. Tổng quan

Một ứng dụng bán hàng có thể cần đăng nhập, quản lý sản phẩm, giỏ hàng, thanh toán và giao hàng. Có nhiều cách chia các chức năng ấy thành phần mềm; một cách phổ biến là đặt chúng trong cùng một ứng dụng. Cách tổ chức đó được gọi là monolith, hay ứng dụng nguyên khối. Bài này giới thiệu định nghĩa, luồng hoạt động, đặc điểm triển khai và các ưu điểm của monolith; bài tiếp theo sẽ đi sâu vào hạn chế, ngưỡng chuyển đổi và cách cải thiện.

## 2. Mục tiêu học tập

- [ ] Giải thích được monolith và các đặc điểm triển khai cốt lõi.
- [ ] Mô tả được luồng xử lý request và dữ liệu trong ứng dụng monolith.
- [ ] So sánh được monolith với microservices ở mức tổ chức và triển khai.
- [ ] Vận dụng được ưu điểm của monolith để chọn mô hình cho ứng dụng nhỏ và vừa.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Ôn tập: Nền tảng kiến trúc phần mềm](../01-nen-tang-kien-truc/04-on-tap-nen-tang-kien-truc-phan-mem.md). Hai ý cần nhớ là kiến trúc mô tả cách các phần của hệ thống được tổ chức và tương tác; còn quyết định kiến trúc cần cân nhắc bối cảnh, quy mô và năng lực đội ngũ. Trong ứng dụng back-end, request thường đi qua phần định tuyến, logic nghiệp vụ rồi đến nơi lưu dữ liệu.

## 4. Thử đoán trước

1. Nếu chỉ sửa quy tắc tính phí giao hàng, phần nào của ứng dụng monolith thường phải được build và triển khai?
2. Vì sao một lời gọi giữa hai module trong cùng tiến trình có thể đơn giản hơn gọi qua mạng?
3. Một đội nhỏ đang làm MVP có nhất thiết phải tách mỗi chức năng thành một service không?

## 5. Kiến thức cốt lõi

### 5.1. Monolith là gì?

**Monolithic application** (ứng dụng nguyên khối, thường gọi ngắn là monolith) là ứng dụng được xây dựng như một khối thống nhất. Các thành phần có thể được chia thành module và lớp bên trong, nhưng toàn bộ thường chạy như một ứng dụng hoặc service và được đóng gói, triển khai cùng nhau. Nhiều hệ thống monolith cũng dùng chung một cơ sở dữ liệu cho các chức năng chính.

Có thể hình dung như một cửa hàng có quầy bán hàng, kho, kế toán, chăm sóc khách hàng và quản lý hóa đơn trong cùng một tòa nhà, cùng quy trình vận hành. Mỗi bộ phận có nhiệm vụ riêng, nhưng tổ chức vận hành chung có thể khiến thay đổi ở một phần ảnh hưởng đến phần khác. Tương tự, giao diện API, logic nghiệp vụ, truy cập dữ liệu và các module chức năng có thể cùng nằm trong một khối triển khai.

### 5.2. Đơn vị triển khai và codebase

Đặc điểm cốt lõi của monolith là **single deployable unit** (một đơn vị có thể triển khai). Ứng dụng thường được build thành một artifact, tức gói phần mềm có thể đưa lên môi trường chạy: chẳng hạn một file JAR, WAR hoặc package ứng dụng hoàn chỉnh. Khi triển khai, đội ngũ đưa cả ứng dụng lên thay vì cập nhật độc lập một module như ở kiến trúc microservices.

Các module người dùng, thanh toán, đơn hàng và tồn kho có thể có package, thư mục hoặc lớp riêng trong cùng codebase (kho mã nguồn). Chúng có thể được phân tầng logic rõ ràng; tuy vậy, nếu cùng được build và chạy trong một tiến trình, chúng vẫn thuộc cùng đơn vị triển khai. Vì thế, “có chia module” không tự động có nghĩa là “đã tách thành service”.

### 5.3. Luồng request trong monolith

Khi client gửi request, ứng dụng định tuyến request đến chức năng phù hợp. Logic nghiệp vụ được xử lý bên trong ứng dụng, sau đó ứng dụng đọc hoặc ghi cơ sở dữ liệu chung rồi trả response về client. Phần lớn lời gọi nội bộ có thể là local call (lời gọi cục bộ) giữa các thành phần trong cùng tiến trình, thay vì đi qua mạng giữa các service.

```mermaid
flowchart LR
    A["Client gửi request"] --> B["Ứng dụng định tuyến"]
    B --> C["Module nghiệp vụ"]
    C --> D["Truy cập dữ liệu"]
    D --> E["Cơ sở dữ liệu chung"]
    E --> F["Ứng dụng trả response"]
```

Ít network hop (chặng mạng) và round-trip (lượt đi-về qua mạng) hơn có thể làm tương tác nội bộ đơn giản và hiệu quả. Điều này không đồng nghĩa mọi thao tác đều nhanh hoặc miễn phí: truy vấn dữ liệu nặng, xử lý nghiệp vụ tốn tài nguyên và thiết kế code kém vẫn có thể gây chậm.

### 5.4. Đặc điểm dữ liệu và thay đổi

Một cơ sở dữ liệu chung thường giúp các chức năng truy vấn dữ liệu và phối hợp giao dịch thuận tiện trong giai đoạn đầu. Khi nhiều logic và dữ liệu chính nằm trong cùng ứng dụng, **ACID transaction** (giao dịch đáp ứng tính nguyên tử, nhất quán, cô lập và bền vững) thường dễ thực hiện hơn so với phối hợp giao dịch qua nhiều service. Tuy nhiên, một database dùng chung cũng có thể thành điểm nghẽn khi hệ thống tăng trưởng hoặc nhiều phần phụ thuộc vào cùng cấu trúc dữ liệu.

Vì ứng dụng được phát hành như một khối, một thay đổi nhỏ như sửa API hoặc quy tắc nghiệp vụ thường kéo theo build lại, kiểm thử và deploy lại toàn ứng dụng. Điều đó không nhất thiết có nghĩa mọi dòng code đều thay đổi; đây là hệ quả của cách đóng gói và phát hành chung.

### 5.5. Monolith và microservices ở mức cơ bản

**Microservices** (kiến trúc vi dịch vụ) chia hệ thống thành các service có thể triển khai riêng và thường giao tiếp qua mạng. Bảng dưới đây so sánh cách tổ chức và vận hành ở mức khái quát.

| Khía cạnh | Monolith | Microservices |
|---|---|---|
| Đơn vị triển khai | Thường một ứng dụng được phát hành cùng nhau | Nhiều service có thể phát hành riêng |
| Gọi nội bộ | Thường là lời gọi trong tiến trình | Thường có giao tiếp qua mạng |
| Codebase | Có thể một codebase chung | Có thể nhiều codebase hoặc nhiều phần độc lập |
| Dữ liệu | Thường có database chung | Thường cần xác định ranh giới dữ liệu giữa service |
| Công việc ban đầu | Ít hạ tầng phân tán phải dựng | Cần xử lý thêm giao tiếp và vận hành phân tán |

Bảng này mô tả xu hướng phổ biến, không phải quy tắc bắt buộc cho mọi hệ thống. Một monolith vẫn có thể được tổ chức tốt thành module; microservices cũng không tự động giải quyết mọi vấn đề thiết kế.

## 6. Giải thích chi tiết

### Vì sao monolith dễ bắt đầu?

Khi code ở cùng một nơi, lập trình viên có thể lần theo luồng từ request đến nghiệp vụ và dữ liệu mà không phải chuyển qua nhiều repository hay hệ thống đang chạy. Chạy ứng dụng local thường ít bước hơn vì không cần dựng nhiều service phụ thuộc. Đội ngũ cũng chưa phải giải quyết hàng loạt vấn đề giao tiếp phân tán ngay từ ngày đầu, như lỗi mạng giữa service, cấu hình gọi service hay tương thích hợp đồng API giữa các nhóm.

Điều đó làm monolith phù hợp với ứng dụng nhỏ và vừa khi chức năng chưa quá nhiều, đội phát triển chưa đông, lưu lượng chưa cao và yêu cầu mở rộng chưa phức tạp. Team nhỏ, startup giai đoạn đầu, MVP (sản phẩm khả dụng tối thiểu) hoặc proof of concept (bản thử nghiệm ý tưởng) thường có thể ưu tiên hoàn thiện một luồng nghiệp vụ trong một ứng dụng.

### Ưu điểm trong phát triển, kiểm thử và debug

Trong phát triển, một codebase giúp tìm luồng xử lý và thay đổi nhiều phần liên quan trong cùng một nơi. Khi debug (gỡ lỗi), request thường đi trong một ứng dụng nên có ít lời gọi mạng giữa service cần lần theo. Đây là lý do debug monolith thường dễ hơn hệ thống phân tán, dù lỗi trong code hoặc dữ liệu vẫn có thể khó tìm.

Kiểm thử ban đầu cũng thuận tiện hơn: chủ yếu cần kiểm thử một ứng dụng, ít phải dựng các service phụ thuộc và ít phải phối hợp contract (hợp đồng giao tiếp) giữa nhiều service. Trong triển khai, một quy trình chính có thể gồm build một lần, deploy một khối và theo dõi một ứng dụng chính. Những điểm này giảm overhead (công việc phụ trợ) ban đầu, nhưng không thay thế nhu cầu kiểm thử chất lượng hay theo dõi vận hành.

> [!TIP] Mẹo
> Khi đánh giá một kiến trúc, hãy hỏi “đội ngũ cần vận hành bao nhiêu đơn vị độc lập?” và “một thay đổi có phải phối hợp nhiều service không?”. Câu trả lời giúp nhìn rõ chi phí thực tế hơn chỉ nhìn vào tên kiến trúc.

### Lợi thế giao dịch và giới hạn khi lớn lên

Nếu đơn hàng và thanh toán được xử lý trong một ứng dụng và cùng một cơ sở dữ liệu, có thể dùng một giao dịch để cập nhật các dữ liệu liên quan. Tính nhất quán này dễ đạt hơn so với việc phối hợp cập nhật trên nhiều service độc lập. Tương tự, lời gọi nội bộ không cần round-trip qua mạng nên thường ít chặng giao tiếp hơn.

Nhưng monolith không đồng nghĩa với code luôn đơn giản. Khi chức năng, lập trình viên hoặc tải hệ thống tăng, module có thể phụ thuộc chằng chịt, một thay đổi có thể tác động rộng và database chung trở thành nơi tranh chấp. Việc phải triển khai cả ứng dụng cho một thay đổi nhỏ cũng có thể làm tăng rủi ro phát hành hoặc khiến nhóm phải phối hợp lịch. Các giới hạn và cách cải thiện sẽ được học ở bài kế tiếp.

> [!WARNING] Lưu ý
> “Một đơn vị triển khai” không có nghĩa mọi phần phải nằm trong một file hay một lớp. Monolith vẫn có thể được chia module, package và layer rõ ràng. Ranh giới triển khai mới là điểm phân biệt chính ở đây.

## 7. Ví dụ minh họa

Giả sử một nhóm nhỏ xây ứng dụng bán hàng với đăng nhập, sản phẩm, giỏ hàng, thanh toán và giao hàng.

1. Nhóm tạo một ứng dụng back-end có module riêng cho từng chức năng. Lý do: code vẫn ở cùng codebase nhưng nhiệm vụ từng phần có thể phân biệt để dễ tìm và chỉnh sửa.
2. Client gửi request tạo đơn. Ứng dụng định tuyến request đến module đơn hàng, module kiểm tra nghiệp vụ rồi gọi phần thanh toán và truy cập dữ liệu cần thiết.
3. Các module dùng chung hạ tầng dữ liệu chính. Một thao tác lưu đơn và trạng thái thanh toán có thể được xử lý bằng giao dịch trong cùng cơ sở dữ liệu, nếu thiết kế nghiệp vụ và schema cho phép.
4. Nhóm đóng gói ứng dụng thành một artifact và deploy. Nếu sau đó sửa quy tắc tính phí giao hàng, nhóm thường build, kiểm thử và triển khai lại cả ứng dụng, dù chỉ module giao hàng thay đổi.

Cách chọn này hợp lý nếu quy mô còn nhỏ, nhóm muốn giao hàng sớm và chưa cần mở rộng từng chức năng độc lập. Nếu một module sau này cần phát triển hoặc triển khai tách biệt, nhóm có thể đánh giá lại ranh giới; không cần giả định rằng việc tách service là mục tiêu ngay từ đầu.

## 8. Thực hành

Một nhóm đang làm MVP đặt lịch khám. Hệ thống có đăng nhập, lịch hẹn, danh sách bác sĩ và thông báo. Hãy phác thảo một lựa chọn monolith và giải thích lý do.

- [ ] Nêu các module chức năng và đâu là đơn vị triển khai.
- [ ] Mô tả đường đi của request tạo lịch hẹn từ client đến dữ liệu và response.
- [ ] Nêu một lợi thế cho phát triển, kiểm thử hoặc debug.
- [ ] Nêu một hệ quả khi sửa quy tắc lịch hẹn.
- [ ] Giải thích vì sao lựa chọn này có thể phù hợp với MVP.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể tổ chức các module đăng nhập, lịch hẹn, bác sĩ và thông báo trong một ứng dụng back-end, cùng được build và deploy. Request tạo lịch đi qua phần định tuyến đến module lịch hẹn, kiểm tra quy tắc, đọc thông tin bác sĩ và ghi dữ liệu vào database; ứng dụng trả kết quả cho client. Cách này giúp nhóm nhỏ chạy và kiểm thử một ứng dụng, ít phải dựng giao tiếp phân tán. Khi đổi quy tắc lịch, thường phải build, kiểm thử và deploy lại cả ứng dụng. Với MVP, phạm vi chức năng và năng lực vận hành còn gọn nên chưa nhất thiết phải trả chi phí tổ chức nhiều service.

</details>

## 9. Những lỗi thường gặp

- **Nhầm monolith với code không chia module** — monolith nói về ứng dụng được triển khai như một khối; code bên trong vẫn có thể chia package, layer và module.
- **Nhầm một codebase với một đơn vị triển khai** — codebase là nơi tổ chức mã nguồn; đơn vị triển khai là artifact được phát hành. Hai khái niệm thường đi cùng trong monolith nhưng không đồng nghĩa.
- **Nhầm database chung là yêu cầu bắt buộc** — đây là đặc điểm phổ biến, không phải điều kiện định nghĩa duy nhất của monolith.
- **Nhầm monolith luôn dễ vận hành** — ban đầu thường ít overhead hơn, nhưng khi hệ thống lớn lên, phụ thuộc chéo, thay đổi và phát hành chung có thể gây khó khăn.

## 10. Giải thích bằng lời của bạn

1. Monolith là gì, và yếu tố nào giúp nhận diện cách triển khai của nó?
2. Hãy mô tả đường đi của một request từ client đến database rồi quay lại.
3. Vì sao monolith thường thuận tiện cho nhóm nhỏ lúc đầu?
4. Nêu một giới hạn có thể xuất hiện khi ứng dụng monolith lớn dần.

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng nhất monolith?

A. Các chức năng nằm trong một ứng dụng thường được build và deploy như một đơn vị  
B. Mỗi chức năng bắt buộc chạy trên một máy riêng và dùng giao thức riêng  
C. Mỗi module có database riêng, không chia sẻ bất kỳ hạ tầng dữ liệu nào  
D. Mọi logic nghiệp vụ phải được viết trong cùng một lớp duy nhất  

**Đáp án:** A. **Giải thích:** Monolith thường là một ứng dụng và đơn vị triển khai chung. Nó không bắt buộc mỗi chức năng ở máy riêng, cũng không đồng nghĩa chỉ có một lớp hay bắt buộc một cách tổ chức database.

### Câu 2

Trong một ứng dụng monolith, “một đơn vị triển khai” thường có nghĩa gì?

A. Chỉ các file giao diện được phát hành cùng nhau, còn back-end tách riêng  
B. Ứng dụng được đóng gói thành artifact chung và triển khai như một khối  
C. Mỗi module phải được phát hành vào thời điểm khác nhau  
D. Tất cả bảng dữ liệu phải được gộp thành một bảng duy nhất  

**Đáp án:** B. **Giải thích:** Ứng dụng thường được build thành một artifact như JAR, WAR hoặc package và deploy chung. Điều này không quyết định cấu trúc bảng dữ liệu hay buộc module phát hành riêng.

### Câu 3

Vì sao lời gọi giữa các module trong cùng tiến trình thường đơn giản hơn lời gọi giữa các service?

A. Vì lời gọi nội bộ loại bỏ hoàn toàn lỗi nghiệp vụ và lỗi dữ liệu  
B. Vì các module không cần tuân theo bất kỳ ranh giới hay quy ước nào  
C. Vì thường không cần gửi request qua mạng giữa hai service  
D. Vì cơ sở dữ liệu tự động xử lý đúng mọi giao dịch  

**Đáp án:** C. **Giải thích:** Lời gọi nội bộ thường tránh network hop và round-trip qua mạng. Nó không loại bỏ lỗi nghiệp vụ, cũng không tự bảo đảm tính đúng đắn của dữ liệu.

### Câu 4

Trong ứng dụng bán hàng monolith, sửa quy tắc thanh toán thường dẫn đến công việc nào?

A. Chỉ khởi động lại database, không cần build lại ứng dụng  
B. Chỉ triển khai module thanh toán độc lập trong mọi trường hợp  
C. Di chuyển toàn bộ dữ liệu sang service mới trước khi sửa code  
D. Build, kiểm thử và thường deploy lại ứng dụng như một khối  

**Đáp án:** D. **Giải thích:** Vì ứng dụng thường được phát hành như một đơn vị, thay đổi nhỏ cũng thường yêu cầu build, kiểm thử và deploy cả ứng dụng.

### Câu 5

Những nhận định nào phù hợp với ưu điểm thường thấy của monolith? (chọn nhiều)

A. Đội nhỏ có thể dễ chạy local và theo dõi một codebase  
B. Giao tiếp nội bộ thường ít chặng mạng hơn giữa nhiều service  
C. Mọi thay đổi luôn có thể triển khai riêng mà không ảnh hưởng ứng dụng  
D. Kiểm thử ban đầu có thể cần ít service phụ thuộc hơn  

**Đáp án:** A, B, D. **Giải thích:** Monolith thường dễ bắt đầu, có giao tiếp nội bộ trong cùng tiến trình và giảm nhu cầu dựng nhiều service phụ thuộc để kiểm thử. Triển khai độc lập từng phần không phải ưu điểm mặc định của monolith.

### Câu 6

Đúng hay sai: Một monolith có thể chia code thành module rõ ràng nhưng vẫn deploy toàn ứng dụng như một đơn vị.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Module hóa là cách tổ chức bên trong; nếu các module vẫn được build và triển khai chung thì ứng dụng vẫn là monolith.

### Câu 7

Vì sao monolith có thể giúp xử lý giao dịch nhất quán dễ hơn so với kiến trúc phân tán?

**Đáp án:** Khi logic và dữ liệu liên quan nằm trong cùng ứng dụng và cơ sở dữ liệu, ứng dụng thường có thể dùng một giao dịch ACID để cập nhật nhiều dữ liệu liên quan. Việc phối hợp nhiều service qua mạng thường đòi hỏi xử lý phức tạp hơn.

## 12. Tóm tắt kiến thức

- Monolith là ứng dụng gồm nhiều chức năng nhưng thường chạy và được triển khai như một khối thống nhất.
- Bên trong monolith vẫn có thể chia module, package và layer; ranh giới triển khai là đặc điểm then chốt.
- Request thường được xử lý nội bộ rồi truy cập database chung; nhiều lời gọi không cần qua mạng giữa service.
- Monolith thường thuận tiện cho phát triển, debug, kiểm thử và triển khai ban đầu, nhất là với đội nhỏ và ứng dụng nhỏ hoặc vừa.
- Một thay đổi nhỏ thường vẫn cần build, kiểm thử và deploy lại cả ứng dụng; database chung và phụ thuộc chéo có thể gây khó khi hệ thống lớn dần.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Kiến trúc hệ thống back-end.
- Monolithic Architecture
- Microservices Architecture
- ACID Transactions

## 14. Bài học tiếp theo

Học tiếp [Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith](./02-nhuoc-diem-nguong-chuyen-doi-va-cai-thien-monolith.md) để nhận biết khi nào cách triển khai chung bắt đầu gây trở ngại và có thể cải thiện ra sao.
