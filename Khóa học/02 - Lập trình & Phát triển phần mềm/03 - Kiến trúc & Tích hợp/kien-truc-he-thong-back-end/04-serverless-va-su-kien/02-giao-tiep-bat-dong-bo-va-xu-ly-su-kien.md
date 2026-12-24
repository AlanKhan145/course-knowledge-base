---
id: "kientruc-backend--15"
title: "Giao tiếp bất đồng bộ và xử lý sự kiện"
description: "Giải thích cách thiết kế luồng sự kiện tin cậy, phân biệt queue với pub/sub và vận dụng các mẫu xử lý trong quy trình tạo đơn, cập nhật tồn kho."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "serverless", "event-driven"]
objectives:
  - "Giải thích vai trò của producer, broker và consumer trong giao tiếp bất đồng bộ."
  - "So sánh queue với pub/sub và chọn mô hình phù hợp với yêu cầu nhận sự kiện."
  - "Vận dụng idempotency, retry, dead-letter queue, thứ tự sự kiện và transactional outbox."
  - "Phác thảo luồng tạo đơn và cập nhật tồn kho bằng sự kiện cùng Java."
prerequisites:
  - "Serverless, cơ chế, nền tảng và trường hợp sử dụng"
assessment: true
---

# Giao tiếp bất đồng bộ và xử lý sự kiện
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách các thành phần trao đổi qua thông điệp và xử lý sự kiện mà không cần chờ nhau trực tiếp. Thiết kế đúng giúp giảm phụ thuộc thời gian giữa dịch vụ, đồng thời kiểm soát được giao hàng lặp, lỗi tạm thời và thứ tự xử lý.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài [Serverless, cơ chế, nền tảng và trường hợp sử dụng](./01-serverless-co-che-nen-tang-va-truong-hop-su-dung.md), ta đã thấy hàm có thể được kích hoạt bởi request, bản ghi, lịch chạy hoặc message. Bài này đi sâu vào phần giao tiếp: ai phát thông điệp, ai chuyển tiếp và ai xử lý. Giao tiếp bất đồng bộ giúp một thành phần gửi công việc rồi tiếp tục, thay vì giữ kết nối chờ thành phần khác trả lời. Đổi lại, hệ thống phải xử lý khả năng thông điệp đến trễ, lặp, sai thứ tự hoặc không thể xử lý.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của producer, broker và consumer trong giao tiếp bất đồng bộ.
- [ ] So sánh queue với pub/sub và chọn mô hình phù hợp với yêu cầu nhận sự kiện.
- [ ] Vận dụng idempotency, retry, dead-letter queue, thứ tự sự kiện và transactional outbox.
- [ ] Phác thảo luồng tạo đơn và cập nhật tồn kho bằng sự kiện cùng Java.

## 3. Kiến thức cần chuẩn bị

Nên học trước [Serverless, cơ chế, nền tảng và trường hợp sử dụng](./01-serverless-co-che-nen-tang-va-truong-hop-su-dung.md). Cần nhớ rằng một sự kiện mô tả điều đã xảy ra, còn một lệnh yêu cầu ai đó làm việc; serverless thường kích hoạt hàm khi có thông điệp. **Bất đồng bộ** nghĩa là bên gửi không cần chờ bên nhận hoàn tất ngay trong cùng một lời gọi.

## 4. Thử đoán trước

1. Nếu hệ thống tạo đơn phải chờ dịch vụ email phản hồi, lỗi email có thể ảnh hưởng thế nào đến trải nghiệm đặt hàng?
2. Nếu một thông điệp được giao hai lần, consumer nên làm gì để không trừ tồn kho hai lần?
3. Khi có nhiều bộ phận cần biết đơn đã tạo, queue hay pub/sub có vẻ phù hợp hơn?

## 5. Kiến thức cốt lõi

### 5.1. Producer, broker và consumer

**Producer** (bên phát) tạo thông điệp từ một hành động hoặc sự kiện trong nghiệp vụ. **Broker** (môi giới thông điệp) nhận, lưu tạm hoặc định tuyến thông điệp đến nơi nhận. **Consumer** (bên tiêu thụ) đọc thông điệp và thực hiện công việc. Một ứng dụng có thể vừa là producer vừa là consumer.

Ví dụ, dịch vụ đơn hàng phát sự kiện OrderCreated; broker chuyển sự kiện; dịch vụ kho nhận và cập nhật lượng hàng. Broker giúp tách thời điểm chạy và địa chỉ trực tiếp giữa hai dịch vụ. Nó không tự đảm bảo nghiệp vụ đúng: consumer vẫn phải xác thực dữ liệu, xử lý lỗi và ghi nhận kết quả.

### 5.2. Queue và pub/sub

**Queue** (hàng đợi) thường phân phối mỗi thông điệp cho một consumer trong nhóm cạnh tranh, phù hợp khi một công việc cần được một worker xử lý. **Publish/subscribe (pub/sub)** (phát/đăng ký) cho phép nhiều subscriber độc lập nhận cùng một sự kiện, phù hợp khi nhiều bộ phận cùng phản ứng.

| Tiêu chí | Queue | Pub/sub |
|---|---|---|
| Mục đích | Chia việc cho worker | Phát sự kiện đến nhiều subscriber |
| Nhận thông điệp | Thường một consumer trong nhóm xử lý mỗi bản giao | Mỗi subscriber có thể nhận bản riêng |
| Ví dụ | Tạo hóa đơn một lần | Kho, phân tích và thông báo cùng biết đơn mới |
| Điều cần cấu hình | Số worker, xác nhận, retry | Subscription, lọc và chính sách lưu/giao |

Tên gọi và chi tiết giao nhận phụ thuộc broker; một hệ thống pub/sub cũng có thể lưu sự kiện như hàng đợi riêng cho từng subscription.

### 5.3. Giao nhận ít nhất một lần và idempotency

Nhiều broker có thể giao lại thông điệp nếu consumer xử lý xong nhưng chưa xác nhận, hoặc kết nối bị ngắt. Vì vậy, thiết kế phổ biến là **at-least-once delivery** (giao ít nhất một lần): thông điệp không bị bỏ qua âm thầm, nhưng có thể lặp.

**Idempotency** (tính lũy đẳng) là tính chất xử lý một yêu cầu một lần hay nhiều lần vẫn cho cùng kết quả nghiệp vụ. Consumer có thể dùng event ID làm khóa duy nhất, lưu dấu đã xử lý trong cùng giao dịch với thay đổi nghiệp vụ. Chỉ lưu dấu sau khi cập nhật thành công; nếu đánh dấu trước rồi tiến trình chết, sự kiện có thể mất tác dụng.

### 5.4. Retry, dead-letter queue và thứ tự

**Retry** (thử lại) phù hợp với lỗi tạm thời như timeout. Nên giới hạn số lần, giãn cách giữa lần thử và tránh retry liên tục gây quá tải. Lỗi dữ liệu không hợp lệ thường không tự hết khi thử lại.

**Dead-letter queue (DLQ)** (hàng đợi thư chết) giữ các thông điệp đã vượt chính sách thử lại hoặc không thể xử lý để kiểm tra, sửa nguyên nhân và phát lại có kiểm soát. DLQ cần theo dõi; nó không phải nơi để quên lỗi.

Thứ tự có thể được đảm bảo trong phạm vi partition, khóa hoặc một queue cụ thể, nhưng không mặc định đúng trên toàn hệ thống. Nếu đơn hàng cùng mã cần xử lý theo thứ tự, dùng order ID làm partition key, giới hạn consumer đồng thời cho cùng khóa, và kiểm tra version hoặc số thứ tự ở consumer.

### 5.5. Transactional outbox

**Transactional outbox** (hộp thư đi giao dịch) giải quyết tình huống cơ sở dữ liệu đã ghi đơn nhưng việc gửi sự kiện thất bại. Trong cùng giao dịch DB, ứng dụng ghi đơn và một hàng outbox. Tiến trình riêng đọc outbox, phát sự kiện lên broker rồi đánh dấu đã gửi. Nếu phát lại, consumer vẫn cần idempotency.

Mẫu này tránh việc phải ghi DB và gửi broker như hai thao tác nguyên tử riêng biệt. Nó không tạo giao dịch phân tán giữa DB và broker; nó biến việc gửi thành công việc có thể tiếp tục và thử lại.

### 5.6. Sự kiện nghiệp vụ và hợp đồng thông điệp

Một sự kiện nên có ID duy nhất, tên loại sự kiện, thời điểm xảy ra, khóa nghiệp vụ, phiên bản schema và dữ liệu cần thiết cho consumer. Không nên đưa bí mật hoặc toàn bộ bản ghi nhạy cảm vào payload. Consumer cần có chiến lược tương thích khi trường mới được thêm hoặc phiên bản cũ còn đang được xử lý.

Tên OrderCreated diễn đạt một sự kiện đã xảy ra; CreateOrder là lệnh yêu cầu tạo đơn. Phân biệt hai loại giúp không biến kênh sự kiện thành API mệnh lệnh khó quản lý.

## 6. Giải thích chi tiết

Khi producer và consumer chạy độc lập, broker hấp thụ chênh lệch tốc độ. Nếu dịch vụ kho tạm thời chậm, thông điệp có thể đợi trong queue thay vì buộc dịch vụ đơn hàng giữ kết nối. Nhưng hàng đợi hữu hạn, vì vậy cần quan sát độ dài backlog, tuổi thông điệp cũ nhất, tỷ lệ lỗi và DLQ. Một consumer chậm kéo dài sẽ làm thời gian hoàn tất nghiệp vụ tăng.

> [!TIP] Chọn khóa phân vùng
> Dùng khóa nghiệp vụ như orderId khi các sự kiện của cùng đơn phải giữ thứ tự tương đối. Khóa quá tập trung có thể tạo nút nghẽn; khóa quá phân tán có thể làm mất thứ tự cần thiết.

> [!WARNING] Retry có giới hạn
> Retry vô hạn có thể khiến thông điệp lỗi chiếm tài nguyên và che khuất sự cố. Phân biệt lỗi tạm thời với lỗi vĩnh viễn, đặt giới hạn, rồi chuyển thông điệp cần điều tra sang DLQ.

**Acknowledgement** (xác nhận đã xử lý) nên được gửi sau khi consumer hoàn tất thay đổi bền vững. Nếu xác nhận trước khi ghi DB, tiến trình có thể mất dữ liệu sau khi broker loại thông điệp. Nếu ghi DB xong nhưng chưa xác nhận, broker có thể giao lại; đó là lý do cần idempotency.

Không nên giả định “exactly once” ở toàn bộ luồng nghiệp vụ chỉ vì broker có tùy chọn giao nhận đặc biệt. Cơ sở dữ liệu, broker và dịch vụ ngoài có thể không cùng một giao dịch. Thực tế thường đạt kết quả nghiệp vụ một lần bằng giao nhận có thể lặp, khóa idempotency, ràng buộc duy nhất và xử lý an toàn.

Trong Java, có thể biểu diễn payload bằng record. Đoạn mã sau chỉ minh họa hợp đồng dữ liệu, không phụ thuộc SDK broker cụ thể:

```java
import java.time.Instant;
import java.util.UUID;

record OrderCreated(
    UUID eventId,
    String orderId,
    long version,
    Instant occurredAt
) {}
```

Consumer nhận eventId, kiểm tra dấu đã xử lý và cập nhật kho trong cùng transaction. Cú pháp lưu trữ cụ thể tùy framework và database; nguyên tắc quan trọng là dấu xử lý và thay đổi nghiệp vụ phải cùng commit.

## 7. Ví dụ minh họa

Giả sử cửa hàng trực tuyến tạo đơn và cập nhật tồn kho bất đồng bộ.

1. API nhận yêu cầu, kiểm tra dữ liệu và tạo orderId. Dịch vụ đơn hàng ghi đơn trạng thái PENDING cùng bản ghi OrderCreated vào outbox trong một giao dịch DB. Như vậy, không có trạng thái đơn đã lưu nhưng sự kiện chưa từng được ghi nhận để gửi.
2. Một relay đọc outbox và phát sự kiện vào broker. Nếu broker tạm lỗi, relay thử lại; nếu tiến trình dừng sau khi broker nhận nhưng trước khi đánh dấu outbox đã gửi, sự kiện có thể được phát lần nữa.
3. Dịch vụ kho tiêu thụ OrderCreated. Nó mở giao dịch, kiểm tra eventId đã xử lý chưa, rồi trừ hoặc giữ hàng và lưu dấu eventId. Nếu eventId đã tồn tại, consumer không trừ lần nữa mà xác nhận thông điệp.
4. Khi cập nhật thành công, consumer xác nhận broker. Nếu lỗi tạm thời xảy ra, broker có thể giao lại theo chính sách retry. Nếu dữ liệu sai hoặc đã vượt giới hạn thử lại, thông điệp vào DLQ để điều tra.
5. Dịch vụ đơn hàng nhận một sự kiện kết quả như InventoryReserved hoặc InventoryRejected và đổi trạng thái đơn. Email và phân tích có thể nhận OrderCreated qua các subscription riêng, không làm dịch vụ kho phải biết địa chỉ của chúng.

Luồng này chấp nhận trạng thái trung gian PENDING. Nó không hứa mọi bước thành công đồng thời; nó làm mỗi bước có thể tiếp tục và cho phép nghiệp vụ xử lý kết quả thất bại.

## 8. Thực hành

Thiết kế luồng cho một đơn có hai sản phẩm. Viết ngắn cách producer, broker và consumer phối hợp; chọn queue hay pub/sub cho cập nhật kho, email và phân tích; nêu cách chống trừ tồn kho lặp và xử lý lỗi không hồi phục.

- [ ] Chọn sự kiện, event ID và khóa phân vùng.
- [ ] Chỉ rõ nơi ghi outbox và điều kiện đánh dấu đã xử lý.
- [ ] Mô tả retry có giới hạn cùng vai trò DLQ.
- [ ] Nêu cách giữ thứ tự sự kiện của cùng một đơn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dịch vụ đơn hàng ghi đơn và OrderCreated vào outbox trong một transaction, dùng eventId duy nhất và orderId làm khóa phân vùng. Broker phân phối sự kiện đến subscription của kho, email và phân tích; trong subscription kho, queue giao công việc cho worker. Consumer kho kiểm tra eventId, cập nhật cả hai mặt hàng và lưu dấu trong cùng transaction. Lỗi tạm thời được retry có giới hạn; lỗi không thể xử lý chuyển DLQ và được cảnh báo để điều tra. Sự kiện theo cùng orderId được xử lý tuần tự hoặc kiểm tra version để bỏ qua dữ liệu cũ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm queue với pub/sub** — queue thường chia một công việc cho worker; pub/sub phát bản sự kiện cho nhiều subscription.
- **Nhầm retry với sửa lỗi** — retry chỉ giúp lỗi tạm thời; payload sai cần điều tra hoặc sửa dữ liệu.
- **Nhầm giao ít nhất một lần với chỉ xử lý một lần** — consumer phải chịu được thông điệp lặp.
- **Nhầm thứ tự trong một phân vùng với thứ tự toàn cục** — chỉ dựa vào phạm vi bảo đảm của broker và thiết kế consumer.

## 10. Giải thích bằng lời của bạn

1. Producer, broker và consumer đảm nhiệm những việc gì trong một luồng sự kiện?
2. Vì sao một queue phù hợp cho worker nhưng pub/sub hữu ích khi nhiều dịch vụ cùng quan tâm?
3. Idempotency, retry và DLQ xử lý ba vấn đề khác nhau nào?
4. Outbox giúp tránh rủi ro nào khi tạo đơn và phát sự kiện?

## 11. Câu hỏi ôn tập

### Câu 1

Trong luồng tạo đơn, thành phần nào thường nhận và định tuyến thông điệp từ producer đến consumer?

A. Broker  
B. Consumer  
C. Cơ sở dữ liệu chỉ đọc  
D. Bộ cân bằng tải phía trình duyệt  

**Đáp án:** A. **Giải thích:** Broker nhận và định tuyến thông điệp. Consumer xử lý; các thành phần còn lại không nhất thiết đảm nhận chức năng môi giới thông điệp.

### Câu 2

Một nhóm worker cần chia nhau xử lý từng tác vụ tạo hóa đơn. Mô hình nào thường phù hợp?

A. Mỗi worker tự gọi mọi dịch vụ khác  
B. Queue với nhóm consumer cạnh tranh  
C. Pub/sub bắt buộc gửi đến mọi worker  
D. Đồng bộ hóa bằng lịch chạy định kỳ  

**Đáp án:** B. **Giải thích:** Queue phù hợp để chia công việc cho worker, sao cho một consumer trong nhóm xử lý mỗi bản giao.

### Câu 3

Consumer kho có thể nhận lại cùng OrderCreated sau khi đã trừ hàng. Cách nào hạn chế trừ hai lần?

A. Tăng số lần retry vô hạn  
B. Xóa event ID khỏi thông điệp  
C. Lưu event ID đã xử lý cùng cập nhật tồn kho trong transaction  
D. Đổi sang gửi email đồng bộ  

**Đáp án:** C. **Giải thích:** Dấu event ID cùng thay đổi nghiệp vụ trong transaction cho phép consumer nhận ra bản giao lặp.

### Câu 4

Khi nào nên dùng dead-letter queue?

A. Để giữ mọi thông điệp thành công lâu dài  
B. Để thay thế hoàn toàn việc theo dõi lỗi  
C. Để tăng thứ tự toàn cục cho mọi sự kiện  
D. Để giữ thông điệp lỗi sau chính sách retry cho việc kiểm tra  

**Đáp án:** D. **Giải thích:** DLQ gom thông điệp không xử lý được sau retry để điều tra và phát lại có kiểm soát.

### Câu 5

Câu nào đúng về transactional outbox?

A. Ghi dữ liệu nghiệp vụ và hàng outbox trong cùng transaction, rồi relay gửi sự kiện  
B. Gửi broker trước, sau đó mới ghi dữ liệu và bỏ qua lỗi DB  
C. Bảo đảm DB và broker luôn cùng một giao dịch nguyên tử  
D. Loại bỏ nhu cầu idempotency ở consumer  

**Đáp án:** A. **Giải thích:** Outbox gắn việc ghi sự kiện cần phát với transaction DB; relay có thể gửi lại nên idempotency vẫn cần thiết.

### Câu 6

(chọn nhiều) Những cách nào hỗ trợ xử lý an toàn sự kiện có thể đến lặp hoặc sai thứ tự?

A. Dùng event ID và lưu dấu đã xử lý  
B. Giả định broker luôn giao chính xác một lần trên mọi hệ thống  
C. Dùng orderId làm khóa phân vùng khi cần thứ tự theo đơn  
D. Xác nhận thông điệp trước khi lưu thay đổi nghiệp vụ  

**Đáp án:** A, C. **Giải thích:** Event ID giúp loại tác dụng lặp; khóa phân vùng có thể duy trì thứ tự trong phạm vi được hỗ trợ. B là giả định không an toàn, còn D có thể làm mất thông điệp nếu ghi DB thất bại.

### Câu 7

Đúng hay sai: Nếu consumer đã ghi thay đổi vào DB nhưng chưa xác nhận broker, thông điệp có thể được giao lại và consumer cần xử lý lặp an toàn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Broker có thể giao lại khi chưa nhận xác nhận; idempotency giúp lần giao lại không lặp tác dụng nghiệp vụ.

### Câu 8

Vì sao giao tiếp bất đồng bộ cần idempotency ngay cả khi broker có cơ chế retry?

**Đáp án:** Retry có thể giao lại thông điệp sau khi consumer đã ghi kết quả nhưng chưa kịp xác nhận. Idempotency giúp lần xử lý lại không nhân đôi tác dụng nghiệp vụ.

## 12. Tóm tắt kiến thức

- Producer phát thông điệp, broker định tuyến hoặc lưu chuyển, consumer xử lý nghiệp vụ.
- Queue thường chia việc giữa worker; pub/sub cho phép nhiều subscriber phản ứng độc lập.
- Giao ít nhất một lần đòi hỏi consumer có idempotency để chịu được bản giao lặp.
- Retry có giới hạn xử lý lỗi tạm thời; DLQ giữ thông điệp cần điều tra.
- Thứ tự cần khóa và phạm vi bảo đảm rõ ràng; outbox giúp ghi nhận bền vững sự kiện cần phát cùng dữ liệu nghiệp vụ.

## 13. Tài liệu tham khảo

- Kiến trúc hệ thống back-end
- Enterprise Integration Patterns
- Transactional Outbox Pattern
- Event-Driven Architecture

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Serverless và kiến trúc hướng sự kiện](./03-on-tap-serverless-va-kien-truc-huong-su-kien.md) để củng cố lựa chọn kiến trúc và cách xử lý sự kiện trong bối cảnh serverless.
