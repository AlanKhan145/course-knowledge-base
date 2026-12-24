---
id: "kientruc-backend--04"
title: "Ôn tập: Nền tảng kiến trúc phần mềm"
description: "Hệ thống hóa thuật ngữ kiến trúc nền tảng và vận dụng chúng để chọn hướng thiết kế phù hợp."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "architectural-patterns", "on-tap"]
objectives:
  - "Giải thích vai trò của mẫu kiến trúc và phân biệt với mẫu thiết kế."
  - "So sánh các mẫu kiến trúc phổ biến cùng những đánh đổi."
  - "Liệt kê bối cảnh ảnh hưởng đến lựa chọn kiến trúc."
  - "Phân tích tình huống và giải thích lựa chọn phù hợp."
prerequisites:
  - "Chọn pattern theo bối cảnh và nhận diện các hiểu lầm"
assessment: true
---

# Ôn tập: Nền tảng kiến trúc phần mềm

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống hóa mẫu kiến trúc, lợi ích, giới hạn và cách chọn theo bối cảnh. Nắm được các đánh đổi giúp tổ chức hệ thống để đáp ứng yêu cầu kỹ thuật và mục tiêu kinh doanh.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module giới thiệu **architectural pattern** (mẫu kiến trúc): cách tổ chức các thành phần lớn của phần mềm để xử lý những vấn đề thiết kế lặp lại. Đây là kinh nghiệm có thể tái sử dụng, không phải đoạn mã cài sẵn. Mẫu kiến trúc định hướng cách chia trách nhiệm, luồng giao tiếp, đường đi của dữ liệu và cách hệ thống thay đổi.

Phần mềm không chỉ cần chạy đúng hôm nay. Hệ thống còn cần ổn định, dễ sửa, kiểm thử, mở rộng và vận hành. Cấu trúc kém có thể làm thay đổi nhỏ gây lỗi lan rộng, làm chậm tính năng hoặc tăng chi phí. Rủi ro kỹ thuật vì thế có thể trở thành rủi ro kinh doanh.

Bài ôn kết nối các ý: hiểu vấn đề, xét bối cảnh, rồi chọn mẫu với đánh đổi chấp nhận được. Không có mẫu tốt nhất cho mọi dự án.

## 2. Mục tiêu học tập — danh sách - [ ] … (3–4 mục).

- [ ] Giải thích mẫu kiến trúc và phân biệt nó với mẫu thiết kế.
- [ ] So sánh Layered Architecture, Monolithic Architecture, Microservices và Event-Driven Architecture.
- [ ] Liệt kê yếu tố bối cảnh và yêu cầu phi chức năng ảnh hưởng đến lựa chọn.
- [ ] Phân tích tình huống và giải thích lựa chọn phù hợp.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Khái niệm architectural pattern và vai trò trong hệ thống](./01-khai-niem-architectural-pattern-va-vai-tro-trong-he.md), [Phân biệt architectural pattern với design pattern và lợi ích](./02-phan-biet-architectural-pattern-voi-design-pattern.md), và [Chọn pattern theo bối cảnh và nhận diện các hiểu lầm](./03-chon-pattern-theo-boi-canh-va-nhan-dien-cac-hieu-lam.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Yêu cầu và bối cảnh"] --> B["Vấn đề hệ thống"]
B --> C["Mẫu kiến trúc"]
C --> D["Cấu trúc và giao tiếp"]
D --> E["Đánh đổi kỹ thuật"]
E --> F["Rủi ro kinh doanh"]
C --> G["Bảo trì và mở rộng"]
```

Bối cảnh và yêu cầu quyết định vấn đề cần ưu tiên, như hiệu năng hay tính sẵn sàng. Mẫu kiến trúc gợi ý cách sắp xếp thành phần và giao tiếp. Mỗi cách đều có đánh đổi về độ phức tạp, vận hành và mở rộng. Vì thế, lựa chọn kiến trúc ảnh hưởng cả rủi ro kỹ thuật lẫn hoạt động kinh doanh.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột Thuật ngữ | Định nghĩa | Ví dụ ngắn; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Architectural pattern** (mẫu kiến trúc) | Mẫu tổ chức hệ thống đã đúc kết để giải quyết vấn đề lặp lại; là khuôn tư duy, không phải mã chạy sẵn. | Chia ứng dụng thành tầng nghiệp vụ và dữ liệu. |
| **Reusable solution** (giải pháp tái sử dụng) | Cách giải quyết dùng lại được khi bài toán tương tự, cần điều chỉnh theo bối cảnh. | Tổ chức theo tầng trong nhiều ứng dụng. |
| **Design pattern** (mẫu thiết kế) | Mẫu phạm vi nhỏ, thường cấu trúc class, object hoặc module. | Factory tạo đối tượng; Strategy đổi hành vi. |
| **Performance limitations** (giới hạn hiệu năng) | Phản hồi chậm, ít request được xử lý, nghẽn cổ chai hoặc một module quá tải. | Tách phần xử lý nặng để scale riêng. |
| **High availability** (tính sẵn sàng cao) | Duy trì dịch vụ và phục hồi khi thành phần lỗi, nhờ giảm điểm lỗi đơn lẻ hoặc cô lập lỗi. | Dịch vụ thanh toán cần hạn chế gián đoạn. |
| **Business risk** (rủi ro kinh doanh) | Tác động đến hoạt động hoặc doanh thu do khó sửa, ra tính năng chậm, vận hành tốn kém hay lỗi ảnh hưởng dịch vụ. | Phụ thuộc rối làm trì hoãn tính năng. |
| **Layered Architecture** (kiến trúc phân tầng) | Chia ứng dụng thành tầng như presentation, business logic và data access. | Tầng nghiệp vụ gọi tầng dữ liệu. |
| **Client-Server** (khách-chủ) | Client gửi yêu cầu; server xử lý rồi trả kết quả. | Trình duyệt gọi API back-end. |
| **Monolithic Architecture** (kiến trúc nguyên khối) | Chức năng được đóng gói trong ứng dụng lớn; đơn giản để bắt đầu nhưng có thể khó scale riêng khi lớn lên. | Một ứng dụng triển khai chung xử lý đơn hàng. |
| **Microservices** (vi dịch vụ) | Chia hệ thống thành dịch vụ độc lập hơn để phát triển hoặc scale từng phần; tăng độ phức tạp vận hành và gỡ lỗi. | Tách dịch vụ xử lý tải nặng. |
| **Event-Driven Architecture** (kiến trúc hướng sự kiện) | Các phần giao tiếp qua sự kiện, hỗ trợ bất đồng bộ và giảm phụ thuộc trực tiếp. | Một phần phát sự kiện đơn hàng, phần khác nhận xử lý. |
| **Coupling** (mức độ phụ thuộc) | Mức một thành phần phụ thuộc thành phần khác; phụ thuộc chặt khiến đổi thay dễ lan rộng. | Nhiều lời gọi trực tiếp giữa module. |
| **Scalability** (khả năng mở rộng) | Khả năng tăng năng lực khi nhu cầu tăng, toàn hệ thống hoặc từng phần. | Scale riêng phần đang nghẽn. |
| **Non-functional requirements** (yêu cầu phi chức năng) | Thuộc tính như hiệu năng, tính sẵn sàng, bảo mật, mở rộng và bảo trì. | Yêu cầu ít gián đoạn ảnh hưởng thiết kế. |
| **Single point of failure** (điểm lỗi đơn lẻ) | Thành phần khi hỏng có thể làm gián đoạn phần lớn hệ thống vì thiếu phương án thay thế. | Một thành phần duy nhất phục vụ mọi yêu cầu. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 5** phân biệt mẫu kiến trúc với mẫu thiết kế. Xem phạm vi: Layered Architecture chia trách nhiệm cấp ứng dụng, còn Factory hướng dẫn cách tạo object trong code. Vì vậy, gán Factory thành kiến trúc toàn hệ thống là nhầm cấp độ; xem cả hai là mã có thể chép chạy cũng nhầm bản chất.

**Câu 8** nói về nhóm nhỏ, nghiệp vụ chưa phức tạp và chưa cần triển khai riêng từng phần. Monolith thường là khởi đầu hợp lý vì đơn giản hơn. Microservices kéo theo thêm giao tiếp và vận hành. Layered Architecture vẫn có thể nằm bên trong monolith vì một khái niệm nói về đóng gói, khái niệm kia nói về phân chia trách nhiệm.

**Câu 10** kiểm tra tính sẵn sàng. Microservices có thể hỗ trợ cô lập lỗi trong một số thiết kế, nhưng không tự bảo đảm dịch vụ không gián đoạn. Cần xét điểm lỗi đơn lẻ, thay thế và phục hồi. Vì vậy, “chia nhiều service là không downtime” là nhận định sai.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Mẫu kiến trúc và mẫu thiết kế:** mẫu kiến trúc định hình khối lớn; mẫu thiết kế xử lý cấu trúc code nhỏ hơn.
- **Mẫu kiến trúc và code mẫu:** mẫu là cách tổ chức, không phải mã hoàn chỉnh dùng cho mọi framework.
- **Tái sử dụng và dùng máy móc:** chỉ áp dụng lại khi bài toán tương tự, có xét điều kiện cụ thể.
- **Monolith và Layered Architecture:** monolith nói cách đóng gói; layered nói cách chia trách nhiệm. Monolith vẫn có thể chia tầng.
- **Microservices và hiện đại:** có thể scale từng phần nhưng tăng chi phí và độ phức tạp vận hành, debug.
- **Sơ đồ và kiến trúc:** sơ đồ đẹp không tự cải thiện tốc độ phát triển, ổn định hay chi phí.
- **Tính sẵn sàng và số lượng dịch vụ:** nhiều dịch vụ không tự động giảm downtime; cần cô lập lỗi và phục hồi.
- **Chức năng và phi chức năng:** chức năng nói hệ thống làm gì; phi chức năng mô tả thuộc tính như nhanh, sẵn sàng, dễ bảo trì.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Mẫu kiến trúc phần mềm chủ yếu là gì?

A. Mẫu tổ chức hệ thống xử lý vấn đề lặp lại  
B. Thư viện dùng được trong mọi dự án  
C. Bộ kiểm thử tự động cho mọi dịch vụ  
D. Máy chủ xử lý toàn bộ yêu cầu  

**Đáp án:** A. **Giải thích:** Mẫu kiến trúc định hướng tổ chức thành phần ở cấp hệ thống; thư viện, kiểm thử và máy chủ không phải định nghĩa này.

### Câu 2

Vì sao cần quan tâm kiến trúc ngoài việc làm code chạy được?

A. Kiến trúc loại bỏ nhu cầu kiểm thử  
B. Kiến trúc giúp chia trách nhiệm, bảo trì và giảm rủi ro thay đổi  
C. Kiến trúc bảo đảm mọi công nghệ tương thích  
D. Kiến trúc ngăn nghiệp vụ đổi  

**Đáp án:** B. **Giải thích:** Phần mềm còn cần ổn định, dễ sửa, kiểm thử và mở rộng. Kiến trúc không thay thế kiểm thử hay ngăn thay đổi nghiệp vụ.

### Câu 3

Đâu là vấn đề kiến trúc có thể ảnh hưởng đến kinh doanh?

A. Tên biến chưa theo quy ước  
B. Mô tả endpoint ngắn  
C. Phụ thuộc chằng chịt làm sửa hệ thống chậm và trì hoãn tính năng  
D. Một class có ít phương thức  

**Đáp án:** C. **Giải thích:** Khó sửa và chậm ra tính năng có thể tăng chi phí hoặc ảnh hưởng doanh thu; các lựa chọn khác không nêu tác động tương đương.

### Câu 4

Đúng hay sai: Mẫu kiến trúc có thể tái sử dụng nhưng cần điều chỉnh theo bài toán.

A. Đúng  
B. Sai  

**Đáp án:** A. Đúng. **Giải thích:** Tái sử dụng ý tưởng khi bài toán tương tự, không có nghĩa áp dụng y hệt mọi nơi.

### Câu 5

Phát biểu nào phân biệt đúng mẫu kiến trúc và mẫu thiết kế?

A. Mẫu thiết kế tổ chức toàn hệ thống, kiến trúc chỉ đặt tên biến  
B. Cả hai là cấu hình triển khai, không liên quan cấu trúc  
C. Hai loại chỉ khác ngôn ngữ lập trình  
D. Mẫu kiến trúc định hình cấu trúc lớn; mẫu thiết kế xử lý class, object hoặc module nhỏ  

**Đáp án:** D. **Giải thích:** Phạm vi là khác biệt chính. Factory là mẫu thiết kế; Monolith là mẫu kiến trúc.

### Câu 6

Ứng dụng được chia thành presentation, business logic và data access. Đây là gì?

A. Layered Architecture  
B. Event-Driven Architecture  
C. Microservices  
D. Client-Server  

**Đáp án:** A. **Giải thích:** Ba trách nhiệm được chia thành tầng. Client-Server mô tả quan hệ gửi yêu cầu và xử lý, không phải cách chia tầng.

### Câu 7

Giả sử trình duyệt gửi yêu cầu API và back-end xử lý rồi trả kết quả. Mô hình nào được mô tả?

A. Event-Driven Architecture  
B. Client-Server  
C. Strategy  
D. Layered Architecture  

**Đáp án:** B. **Giải thích:** Trình duyệt là client, back-end là server. Phân tầng có thể nằm bên trong back-end nhưng không phải mô tả trực tiếp ở đây.

### Câu 8

Giả sử nhóm nhỏ làm nghiệp vụ chưa phức tạp, chưa cần triển khai riêng từng phần. Hướng nào thường hợp lý để bắt đầu?

A. Tách mọi chức năng thành microservices  
B. Dùng event-driven cho mọi tương tác  
C. Bắt đầu với monolith và tổ chức code rõ ràng  
D. Tạo server riêng cho mỗi endpoint  

**Đáp án:** C. **Giải thích:** Monolith thường đơn giản để bắt đầu. Chia nhỏ sớm tạo thêm vận hành; event-driven nên đáp ứng nhu cầu cụ thể.

### Câu 9

Một thành phần xử lý nặng thường là nghẽn cổ chai. Microservices có thể đem lại lợi ích nào?

A. Xóa nhu cầu quan sát  
B. Bảo đảm mọi yêu cầu tức thời  
C. Loại bỏ mọi phụ thuộc dữ liệu  
D. Tách phần đó để mở rộng độc lập  

**Đáp án:** D. **Giải thích:** Dịch vụ riêng có thể scale độc lập. Điều đó không bảo đảm tức thời hay xóa bỏ mọi phụ thuộc.

### Câu 10

Đúng hay sai: Chuyển sang microservices tự nó bảo đảm hệ thống không downtime.

A. Đúng  
B. Sai  

**Đáp án:** B. Sai. **Giải thích:** Microservices có thể hỗ trợ cô lập lỗi nhưng vẫn có sự cố và điểm lỗi đơn lẻ; tính sẵn sàng còn phụ thuộc dự phòng và phục hồi.

### Câu 11

Hệ thống cần các thành phần phản ứng theo sự kiện, xử lý bất đồng bộ. Mẫu nào có thể phù hợp?

A. Singleton  
B. Layered Architecture vì mọi hệ phân tầng đều bất đồng bộ  
C. Monolith vì mọi nguyên khối đều phát sự kiện  
D. Event-Driven Architecture  

**Đáp án:** D. **Giải thích:** Event-driven tổ chức giao tiếp quanh sự kiện. Các lựa chọn khác không mặc định cung cấp hành vi đó.

### Câu 12

Giả sử đội đang chọn kiến trúc cho hệ thống mới. (Chọn nhiều) Yếu tố nào cần xem xét?

A. Quy mô dự án và độ phức tạp nghiệp vụ  
B. Nhu cầu hiệu năng, tính sẵn sàng và mở rộng  
C. Quy mô đội, ngân sách và tốc độ phát triển  
D. Mức hiện đại của tên pattern  

**Đáp án:** A, B, C. **Giải thích:** Quy mô, nghiệp vụ, yêu cầu phi chức năng và giới hạn đội ngũ, ngân sách đều ảnh hưởng lựa chọn. Tên gọi hiện đại không thay thế phân tích bối cảnh.

### Câu 13

Đúng hay sai: Mẫu tốt luôn là mẫu phức tạp nhất vì có nhiều thành phần hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. Sai. **Giải thích:** Độ phức tạp có thể làm chậm đội ngũ và tăng chi phí. Mẫu tốt phù hợp bài toán và đánh đổi chấp nhận được.

### Câu 14

Nêu ba câu hỏi kiến trúc nên xem xét khi thiết kế back-end.

**Đáp án:** Hệ thống chia trách nhiệm thế nào, các phần giao tiếp ra sao, và lỗi có thể được cô lập hay không. Có thể xét thêm cách mở rộng và thay đổi thành phần.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Mẫu kiến trúc là kinh nghiệm tổ chức hệ thống tái sử dụng được, không phải code hoàn chỉnh.
- Mẫu làm rõ trách nhiệm, giao tiếp, luồng dữ liệu và cách thay đổi.
- Mẫu thiết kế ở phạm vi nhỏ hơn mẫu kiến trúc.
- Kiến trúc ảnh hưởng hiệu năng, sẵn sàng, bảo trì, mở rộng và rủi ro kinh doanh.
- Monolith dễ bắt đầu; microservices scale từng phần nhưng tăng phức tạp vận hành.
- Event-driven hỗ trợ xử lý bất đồng bộ; layered chia trách nhiệm theo tầng.
- Chọn theo quy mô, nghiệp vụ, yêu cầu phi chức năng, đội ngũ và ngân sách.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Thiết kế một hệ thống back-end thực tế, viết ADR, dựng API và triển khai thử nghiệm).

Tiếp theo, học [Monolith là gì, đặc điểm và ưu điểm](../02-monolith/01-monolith-la-gi-dac-diem-va-uu-diem.md) để xem cách ứng dụng nguyên khối được tổ chức và vì sao thường là điểm bắt đầu thực tế.
