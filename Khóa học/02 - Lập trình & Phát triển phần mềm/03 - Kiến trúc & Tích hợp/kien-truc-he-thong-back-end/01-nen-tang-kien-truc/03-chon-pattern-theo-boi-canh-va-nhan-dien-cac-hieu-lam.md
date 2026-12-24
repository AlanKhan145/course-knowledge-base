---
id: "kientruc-backend--03"
title: "Chọn pattern theo bối cảnh và nhận diện các hiểu lầm"
description: "Bạn sẽ so sánh các architectural pattern phổ biến và chọn hướng tổ chức phù hợp với quy mô, đội ngũ, yêu cầu vận hành và nghiệp vụ."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "architectural-pattern", "ra-quyet-dinh"]
objectives:
  - "Giải thích vì sao không có architectural pattern tốt nhất cho mọi hệ thống."
  - "So sánh Layered, Client-Server, Monolithic, Microservices và Event-Driven Architecture ở mức tổng quan."
  - "Liệt kê các yếu tố bối cảnh và yêu cầu phi chức năng ảnh hưởng đến lựa chọn kiến trúc."
  - "Nhận diện và sửa các hiểu lầm phổ biến về architectural pattern."
prerequisites:
  - "Phân biệt architectural pattern với design pattern và lợi ích"
assessment: true
---

# Chọn pattern theo bối cảnh và nhận diện các hiểu lầm

> [!SUMMARY] Tóm tắt nhanh
> Không có pattern tốt nhất cho mọi hệ thống; lựa chọn cần cân bằng nhu cầu, năng lực đội ngũ và chi phí vận hành. Bài học giúp bạn đọc các pattern phổ biến ở mức tổng quan và tránh biến chúng thành công thức cứng nhắc.

## 1. Tổng quan

Khi bắt đầu một hệ thống back-end, nhóm cần quyết định cách chia trách nhiệm, cách các phần giao tiếp và cách hệ thống có thể thay đổi theo thời gian. Mỗi **architectural pattern** (mẫu kiến trúc) giải quyết một nhóm vấn đề bằng một cách tổ chức nhất định, đồng thời tạo ra những chi phí và giới hạn riêng. Vì vậy, chọn pattern là quyết định theo bối cảnh chứ không phải cuộc thi xem kiến trúc nào hiện đại hơn. Bài này nối tiếp bài “Phân biệt architectural pattern với design pattern và lợi ích”, trước khi khóa học đi sâu vào monolith, microservices và các hướng kiến trúc khác.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao không có architectural pattern tốt nhất cho mọi hệ thống.
- [ ] So sánh Layered, Client-Server, Monolithic, Microservices và Event-Driven Architecture ở mức tổng quan.
- [ ] Liệt kê các yếu tố bối cảnh và yêu cầu phi chức năng ảnh hưởng đến lựa chọn kiến trúc.
- [ ] Nhận diện và sửa các hiểu lầm phổ biến về architectural pattern.

## 3. Kiến thức cần chuẩn bị

Đọc [Phân biệt architectural pattern với design pattern và lợi ích](./02-phan-biet-architectural-pattern-voi-design-pattern.md). Cần nhớ rằng pattern là mẫu tổ chức và giải pháp có thể tái sử dụng, không phải một đoạn code bắt buộc sao chép. Một quyết định kiến trúc thường tác động đến nhiều thành phần và cách chúng cộng tác.

## 4. Thử đoán trước

1. Một ứng dụng mới có ít người dùng và đội ngũ nhỏ có nên bắt đầu bằng nhiều service độc lập không?
2. Nếu một chức năng khó sửa và lỗi lan sang chức năng khác, chỉ đổi pattern có chắc chắn giải quyết được vấn đề không?
3. Yêu cầu nào có thể khiến giao tiếp qua sự kiện hữu ích hơn lời gọi đồng bộ?

## 5. Kiến thức cốt lõi

### 5.1. Pattern là lựa chọn có đánh đổi

Pattern đơn giản thường dễ triển khai và bảo trì lúc đầu. Cấu trúc phức tạp hơn có thể hỗ trợ mở rộng hoặc phân chia trách nhiệm tốt hơn, nhưng cần thêm thiết kế, kiểm thử, triển khai và vận hành. “Scale tốt hơn” cũng phải gắn với một nhu cầu cụ thể: mở rộng tải, đội ngũ, hay khả năng thay đổi. Thêm thành phần khi chưa cần đến có thể khiến nhóm chậm hơn mà không tạo lợi ích tương xứng.

Khi cân nhắc, hãy nhìn vào quy mô dự án, số lượng người dùng và xu hướng tăng trưởng, quy mô đội ngũ, yêu cầu uptime (thời gian hệ thống sẵn sàng), ngân sách, tốc độ phát triển và độ phức tạp nghiệp vụ. Các yếu tố này không cho ra đáp án máy móc; chúng giúp nêu rõ điều gì cần tối ưu và điều gì có thể chấp nhận.

### 5.2. Một số pattern thường gặp

| Pattern | Cách tổ chức hoặc giao tiếp | Điểm phù hợp | Chi phí hoặc giới hạn đáng lưu ý |
|---|---|---|---|
| **Layered Architecture** (kiến trúc phân tầng) | Tách presentation, business logic và data access | Ứng dụng doanh nghiệp cần ranh giới trách nhiệm dễ hiểu | Quy tắc tầng có thể bị phá vỡ; thêm tầng không tự làm nghiệp vụ tốt hơn |
| **Client-Server** (máy khách-máy chủ) | Client gửi yêu cầu, server xử lý và trả kết quả | Nền tảng của nhiều hệ thống web | Client phụ thuộc vào khả năng phục vụ và giao thức của server |
| **Monolithic Architecture** (kiến trúc nguyên khối) | Toàn hệ thống chạy trong một ứng dụng | Khởi đầu đơn giản, dễ phát triển và triển khai | Khi lớn lên có thể khó mở rộng từng phần hoặc tách module |
| **Microservices** (kiến trúc vi dịch vụ) | Nhiều service tương đối độc lập | Hệ thống lớn cần mở rộng từng phần hoặc chia việc giữa các team | Vận hành, theo dõi và gỡ lỗi phân tán phức tạp hơn, tăng chi phí kiến trúc |
| **Event-Driven Architecture** (kiến trúc hướng sự kiện) | Thành phần phát và xử lý sự kiện | Tác vụ bất đồng bộ, phản ứng theo sự kiện, cần tách lỏng | Luồng xử lý khó lần theo; phải xử lý giao nhận và trạng thái không đồng bộ |

Các pattern ở bảng thuộc những góc nhìn có thể kết hợp. Chẳng hạn một ứng dụng monolith có thể được tổ chức theo tầng và cung cấp giao diện client-server. Event-driven mô tả cách các thành phần phối hợp, không bắt buộc toàn hệ thống phải chia thành microservices.

### 5.3. Chọn theo yêu cầu và ràng buộc

**Yêu cầu phi chức năng** (non-functional requirements) mô tả các thuộc tính như hiệu năng, tính sẵn sàng, bảo mật, khả năng mở rộng và khả năng bảo trì. Chúng gắn chặt với kiến trúc vì quyết định về ranh giới, giao tiếp và triển khai có thể hỗ trợ một thuộc tính nhưng làm thuộc tính khác tốn kém hơn.

Ví dụ, nếu một phần tải tăng độc lập và nhóm có năng lực vận hành nhiều service, microservices có thể cho phép scale từng phần. Nếu nhóm nhỏ cần đưa sản phẩm ra nhanh, một monolith có ranh giới module rõ có thể giảm gánh nặng phối hợp. Nếu gửi email sau khi tạo đơn không cần hoàn thành trong cùng phản hồi của người dùng, sự kiện có thể tách tác vụ đó khỏi luồng chính.

### 5.4. Khi nào cần xem lại kiến trúc

Nên cân nhắc kiến trúc ngay từ lúc thiết kế: hệ thống được tổ chức ra sao, có cần chia tầng, tách service hay giao tiếp bất đồng bộ. Khi hệ thống lớn lên, các dấu hiệu như khó sửa, khó kiểm thử, khó mở rộng, khó chia việc hoặc lỗi lan rộng cho thấy cần xem lại cấu trúc. Đây là tín hiệu để điều tra nguyên nhân; không phải bằng chứng rằng một pattern cụ thể chắc chắn là thuốc chữa.

```mermaid
flowchart TD
    A["Bối cảnh dự án"] --> B["Nhu cầu và ràng buộc"]
    B --> C["So sánh đánh đổi của pattern"]
    C --> D["Chọn cấu trúc vừa đủ"]
    D --> E["Quan sát khi hệ thống thay đổi"]
    E --> B
```

## 6. Giải thích chi tiết

Một quyết định hợp lý bắt đầu từ vấn đề cần giải quyết. Nếu mục tiêu là tổ chức code dễ hiểu, chia tầng có thể giúp phân biệt giao diện, nghiệp vụ và truy cập dữ liệu. Nếu mục tiêu là phục vụ một lượng yêu cầu tăng ở một chức năng riêng, cần kiểm tra liệu tách service có thật sự cần thiết và đội ngũ có thể vận hành nó hay không. Nếu mục tiêu là xử lý việc nền mà không kéo dài phản hồi, giao tiếp bất đồng bộ có thể phù hợp, nhưng đổi lại việc theo dõi trạng thái và lỗi phức tạp hơn.

Pattern cũng không thay thế thiết kế nghiệp vụ. Chia một ứng dụng thành nhiều service nhưng ranh giới nghiệp vụ kém vẫn tạo ra phụ thuộc khó quản lý. Tương tự, một sơ đồ đẹp không đảm bảo code tuân thủ ranh giới đã định. Kiến trúc tác động trực tiếp đến tốc độ phát triển, độ ổn định, chi phí vận hành, khả năng mở rộng và rủi ro kinh doanh; vì thế cần xem cả cấu trúc thực tế lẫn cách nhóm làm việc.

> [!TIP] Mẹo chọn
> Viết ra vấn đề, ràng buộc, phương án đơn giản nhất đáp ứng được, rồi nêu chi phí của phương án đó. Chỉ thêm độ phức tạp khi có nhu cầu cụ thể và khả năng vận hành tương ứng.

> [!WARNING] Cảnh báo
> Tách service làm tăng giao tiếp qua mạng, cấu hình triển khai và điểm cần quan sát. Nếu đội ngũ chưa có nhu cầu scale độc lập hoặc phân chia trách nhiệm rõ, phần chi phí này có thể lấn át lợi ích.

> [!NOTE] Ghi chú
> Architectural pattern là template thiết kế hệ thống ở mức tổ chức, không phải code mẫu. Pattern đã được dùng để giải quyết vấn đề phổ biến, nhưng vẫn cần điều chỉnh cho thực tế dự án.

## 7. Ví dụ minh họa

Giả sử một nhóm nhỏ xây dựng hệ thống quản lý đơn hàng nội bộ. Hiện nhóm cần phát triển chức năng tạo đơn, tra cứu và cập nhật trạng thái; mỗi phần chưa có tải riêng biệt được xác định.

1. **Xác định bối cảnh:** nhóm nhỏ, nghiệp vụ còn đang thay đổi, ngân sách và thời gian phát triển cần được kiểm soát. Không có yêu cầu scale từng chức năng được nêu.
2. **Nêu nhu cầu:** code cần dễ hiểu, kiểm thử và sửa khi quy tắc đơn hàng thay đổi. Luồng tạo đơn cần phản hồi trực tiếp cho người dùng.
3. **Chọn cấu trúc ban đầu:** dùng một ứng dụng monolith, tổ chức theo tầng presentation, business logic và data access. Cách này giữ triển khai đơn giản, đồng thời tạo vị trí rõ ràng cho từng trách nhiệm.
4. **Kiểm tra tác vụ nền:** nếu sau này gửi email xác nhận không cần nằm trong phản hồi tạo đơn, nhóm có thể phát sự kiện để xử lý bất đồng bộ. Đây là bổ sung theo nhu cầu cụ thể, không đồng nghĩa phải chuyển toàn hệ thống sang microservices.
5. **Đánh giá lại bằng dấu hiệu thực tế:** nếu một phần có tải khác biệt, ranh giới nghiệp vụ ổn định và nhóm có năng lực vận hành độc lập, hãy cân nhắc tách phần đó. Nếu chỉ gặp khó sửa do module phụ thuộc lẫn nhau, trước hết cải thiện ranh giới trong ứng dụng hiện tại.

Lý do chọn ban đầu không phải monolith luôn tốt hơn, mà là phương án này đáp ứng nhu cầu hiện tại với ít gánh nặng hơn. Khi yêu cầu thay đổi, lựa chọn cũng cần được xem lại.

## 8. Thực hành

Một nhóm ba người đang xây dựng cổng đặt lịch cho một phòng khám. Dự án cần ra phiên bản đầu để kiểm chứng quy trình; chưa có yêu cầu phục vụ tải lớn. Nhóm muốn gửi thông báo nhắc lịch sau khi đặt thành công. Hãy đề xuất cách tổ chức ban đầu, nêu lý do, đánh đổi và điều kiện khiến bạn đánh giá lại lựa chọn.

- [ ] Nêu ít nhất ba yếu tố bối cảnh có ảnh hưởng.
- [ ] Chọn một pattern hoặc tổ hợp pattern cho phiên bản đầu.
- [ ] Chỉ ra cách xử lý thông báo và lý do chọn giao tiếp đó.
- [ ] Nêu ít nhất hai tín hiệu khiến nhóm cần xem lại kiến trúc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lựa chọn hợp lý là monolith có cấu trúc phân tầng: nhóm nhỏ cần triển khai nhanh, nghiệp vụ đang được kiểm chứng và chưa có yêu cầu scale độc lập. Luồng đặt lịch có thể trả kết quả đồng bộ; thông báo nhắc lịch có thể được đưa vào xử lý bất đồng bộ nếu việc gửi không cần hoàn tất trước phản hồi. Đổi lại, nhóm phải theo dõi trạng thái gửi và xử lý lỗi của tác vụ nền. Nên xem lại khi tải hoặc yêu cầu uptime thay đổi đáng kể, module khó sửa hoặc chia việc, hay một chức năng cần mở rộng độc lập.

</details>

## 9. Những lỗi thường gặp

- **Nhầm “đơn giản” với “không có kiến trúc”** — mọi code đều nằm trong một cách tổ chức nào đó; cấu trúc rõ ràng có thể vẫn đơn giản.
- **Nhầm microservices với lựa chọn hiện đại mặc định** — chỉ dùng khi lợi ích về độc lập, scale hoặc phân chia team đáng giá hơn chi phí vận hành.
- **Nhầm sơ đồ đẹp với kiến trúc tốt** — kiến trúc còn ảnh hưởng đến tốc độ phát triển, ổn định, chi phí và rủi ro; cần kiểm tra trong cách hệ thống được xây dựng.
- **Nhầm pattern với công thức cứng nhắc** — pattern là mẫu tham khảo, cần điều chỉnh theo ràng buộc và tình hình dự án.

## 10. Giải thích bằng lời của bạn

1. Vì sao không có architectural pattern tốt nhất cho mọi trường hợp?
2. Hãy giải thích sự đánh đổi giữa một cấu trúc đơn giản và một cấu trúc phức tạp hơn.
3. Khi nào giao tiếp qua sự kiện có thể giúp tách lỏng các thành phần?
4. Nêu một dấu hiệu hệ thống lớn lên khiến bạn muốn xem lại kiến trúc, và giải thích vì sao dấu hiệu đó chưa tự chỉ ra pattern cần chọn.

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao không có architectural pattern tốt nhất cho mọi hệ thống?

A. Vì mỗi pattern chỉ được dùng trong một ngôn ngữ lập trình cụ thể  
B. Vì pattern không ảnh hưởng đến cách tổ chức hoặc vận hành hệ thống  
C. Vì mỗi pattern có đánh đổi và mức phù hợp phụ thuộc bối cảnh  
D. Vì chỉ hệ thống lớn mới có thể sử dụng pattern  

**Đáp án:** C. **Giải thích:** Quy mô, đội ngũ, yêu cầu và ngân sách khác nhau làm thay đổi mức phù hợp; pattern luôn có ưu điểm và chi phí.

### Câu 2

Đặc điểm nào phù hợp nhất với Layered Architecture?

A. Tổ chức các phần như presentation, business logic và data access  
B. Tách toàn bộ chức năng thành các tiến trình độc lập qua mạng  
C. Phát sự kiện cho mọi yêu cầu và không dùng phản hồi đồng bộ  
D. Chỉ mô tả client gửi yêu cầu và server trả kết quả  

**Đáp án:** A. **Giải thích:** Layered Architecture phân chia trách nhiệm theo tầng. Các lựa chọn khác mô tả gần hơn microservices, event-driven và client-server.

### Câu 3

Một nhóm nhỏ chưa có nhu cầu scale từng chức năng độc lập muốn phát triển phiên bản đầu nhanh. Nhận định nào hợp lý nhất?

A. Bắt đầu với nhiều microservices vì dễ vận hành hơn ứng dụng đơn  
B. Cân nhắc monolith có ranh giới module rõ để giảm gánh nặng ban đầu  
C. Dùng event-driven cho toàn bộ luồng vì mọi xử lý nên bất đồng bộ  
D. Trì hoãn mọi quyết định tổ chức cho đến khi hệ thống có tải lớn  

**Đáp án:** B. **Giải thích:** Monolith có thể đơn giản để bắt đầu; ranh giới rõ giúp duy trì tổ chức. Lựa chọn vẫn cần được xem lại khi bối cảnh đổi.

### Câu 4

Lựa chọn nào có thể hỗ trợ scale từng phần và chia team trong hệ thống lớn, nhưng thường làm vận hành và gỡ lỗi phức tạp hơn? (chọn một)

A. Client-Server  
B. Layered Architecture  
C. Monolithic Architecture  
D. Microservices  

**Đáp án:** D. **Giải thích:** Microservices có thể mở rộng từng service và hỗ trợ team làm việc độc lập hơn, đổi lại tăng độ phức tạp vận hành và gỡ lỗi.

### Câu 5

Các đặc điểm nào có thể làm Event-Driven Architecture đáng cân nhắc? (chọn nhiều)

A. Cần xử lý tác vụ bất đồng bộ  
B. Cần phản ứng khi một sự kiện xảy ra  
C. Muốn các thành phần phụ thuộc trực tiếp vào nhau chặt hơn  
D. Cần tách lỏng các thành phần  

**Đáp án:** A, B, D. **Giải thích:** Giao tiếp qua sự kiện phù hợp với xử lý bất đồng bộ, phản ứng theo sự kiện và tách lỏng; phụ thuộc chặt không phải mục tiêu của cách này.

### Câu 6

Đúng hay sai: Architectural pattern là đoạn code mẫu có thể sao chép nguyên xi để giải quyết vấn đề kiến trúc.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Pattern là mẫu tổ chức và giải pháp ở mức kiến trúc, không phải đoạn code cụ thể; cần áp dụng linh hoạt theo dự án.

### Câu 7

Nêu hai dấu hiệu cho thấy nhóm nên xem lại kiến trúc và giải thích vì sao chúng chưa đủ để tự chọn một pattern mới.

**Đáp án:** Khó sửa và lỗi lan rộng là hai dấu hiệu nên điều tra lại kiến trúc. Chúng cho biết có thể tồn tại vấn đề về ranh giới hoặc phụ thuộc, nhưng cần tìm nguyên nhân và xem xét ràng buộc trước khi chọn pattern khác.

## 12. Tóm tắt kiến thức

- Architectural patterns là mẫu giải pháp tái sử dụng cho vấn đề phổ biến trong kiến trúc; chúng không phải code mẫu.
- Pattern có ưu điểm và chi phí; lựa chọn dựa trên quy mô, người dùng, đội ngũ, uptime, ngân sách, tốc độ phát triển và độ phức tạp nghiệp vụ.
- Layered, Client-Server, Monolithic, Microservices và Event-Driven tổ chức hoặc kết nối hệ thống theo những cách khác nhau; có thể kết hợp các góc nhìn.
- Hiệu năng, tính sẵn sàng, bảo mật, khả năng mở rộng và bảo trì là các yêu cầu phi chức năng gắn chặt với kiến trúc.
- Pattern là mẫu tham khảo linh hoạt; kiến trúc tốt là kiến trúc phù hợp với bài toán và năng lực vận hành.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Kiến trúc hệ thống back-end
- Architectural Patterns; Layered Architecture; Client-Server; Monolithic Architecture; Microservices; Event-Driven Architecture

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng kiến trúc phần mềm](./04-on-tap-nen-tang-kien-truc-phan-mem.md) để củng cố các khái niệm nền tảng trước khi đi vào thiết kế ứng dụng nguyên khối.
