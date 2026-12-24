---
id: "star-shooter--10"
title: "Ôn tập: Xây dựng gameplay"
description: "Hệ thống hóa va chạm, điều khiển, power-up và cách mở rộng gameplay để người học giải thích, phân tích tình huống và chọn cách triển khai phù hợp."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "gameplay", "power-up"]
objectives:
  - "Giải thích vai trò của phát hiện và xử lý va chạm trong vòng chơi."
  - "Phân biệt đầu vào người chơi với hành động được thực hiện trong game."
  - "So sánh Triple Shot, Laser và Shield theo tác động gameplay."
  - "Vận dụng kiến thức module để phân tích tình huống và đề xuất power-up mới."
prerequisites:
  - "Tổ chức trạng thái chơi, điểm số và giao diện"
assessment: true
---

# Ôn tập: Xây dựng gameplay

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối va chạm, điều khiển người chơi, power-up và ý tưởng mở rộng thành một vòng gameplay có phản hồi rõ ràng.
> Ôn lại các khái niệm giúp bạn kiểm tra xem hành động của người chơi có tạo kết quả dễ hiểu và nhất quán hay không.

## 1. Tổng quan

Module Xây dựng gameplay đưa các thành phần cơ bản thành một trò chơi có thể tương tác. Tàu di chuyển và bắn theo điều khiển; đạn, tàu và vật thể có thể va chạm; các vật phẩm tăng sức mạnh làm thay đổi cách chơi. Người làm game cần phối hợp những phần này thay vì xem chúng như các tính năng rời rạc.

Bài ôn tập giúp bạn hệ thống lại quan hệ giữa hành động và phản hồi. Chẳng hạn, khi người chơi bắn trúng vật thể, hệ thống cần nhận ra va chạm rồi xử lý kết quả phù hợp. Khi nhặt một power-up, hiệu ứng nên khớp với loại vật phẩm và có thể nhận biết được. Cuối bài có câu hỏi trắc nghiệm, đúng sai, tình huống và tự luận để bạn tự kiểm tra khả năng vận dụng.

## 2. Mục tiêu học tập

- [ ] Giải thích được phát hiện va chạm khác với xử lý va chạm như thế nào.
- [ ] Mô tả được luồng từ điều khiển của người chơi đến hành động trong game.
- [ ] So sánh được tác động của Triple Shot, Laser và Shield.
- [ ] Đề xuất được một power-up mới và nêu cách kiểm tra tác động của nó.

## 3. Kiến thức cần chuẩn bị

Nếu cần xem lại cách các vật thể tương tác, hãy đọc [Phát hiện và xử lý va chạm giữa tàu, đạn và vật thể](./01-phat-hien-va-xu-ly-va-cham-giua-tau-dan-va-vat-the.md). Phần đầu vào và hành động nằm trong [Nhận điều khiển người chơi và thực hiện hành động trong game](./02-nhan-dieu-khien-nguoi-choi-va-thuc-hien-hanh-dong.md). Bạn cũng có thể xem [Power-up và ý tưởng mở rộng cơ chế gameplay](./04-power-up-va-y-tuong-mo-rong-co-che-gameplay.md) để ôn cách tạo hiệu ứng mới.

Bài liền trước là [Tổ chức trạng thái chơi, điểm số và giao diện](./05-to-chuc-trang-thai-choi-diem-so-va-giao-dien.md). Kiến thức về trạng thái và giao diện hữu ích khi bạn cần biểu diễn kết quả của một va chạm hay hiệu ứng tăng sức mạnh.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Điều khiển người chơi"] --> B["Di chuyển và bắn"]
B --> C["Tàu, đạn, vật thể"]
C --> D["Phát hiện va chạm"]
D --> E["Xử lý kết quả"]
A --> F["Nhặt power-up"]
F --> G["Triple Shot, Laser, Shield"]
G --> H["Thử nghiệm cơ chế mới"]
E --> H
```

Điều khiển đưa ý định của người chơi vào trò chơi, ví dụ di chuyển hoặc bắn. Các hành động tạo ra tương tác giữa tàu, đạn và vật thể, vì vậy hệ thống va chạm cần nhận diện khi chúng chạm nhau. Phát hiện va chạm chỉ xác định sự kiện; phần xử lý quyết định chuyện gì xảy ra sau đó. Power-up thay đổi khả năng của người chơi, còn thử nghiệm cơ chế mới giúp bạn tìm cách làm vòng chơi phong phú hơn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Collision** (va chạm) | Sự kiện hai đối tượng trong game chạm hoặc tương tác theo điều kiện va chạm đã thiết lập. | Đạn chạm vật thể. |
| **Phát hiện va chạm** | Xác định rằng tàu, đạn hoặc vật thể vừa chạm nhau. | Hệ thống nhận ra đạn đã gặp mục tiêu. |
| **Xử lý va chạm** | Thực hiện kết quả gameplay sau khi va chạm được phát hiện. | Làm viên đạn biến mất hoặc cập nhật trạng thái mục tiêu. |
| **Điều khiển người chơi** | Nhận đầu vào để người chơi di chuyển nhân vật, bắn đạn hoặc kích hoạt hành động. | Nhấn nút bắn để yêu cầu tàu bắn. |
| **Power-up** (vật phẩm tăng sức mạnh) | Vật phẩm làm thay đổi hoặc tăng khả năng của người chơi trong gameplay. | Nhặt Shield để có lá chắn bảo vệ. |
| **Triple Shot** (bắn ba viên) | Kiểu power-up cho phép bắn ba viên đạn cùng lúc. | Một lần bắn tạo ba hướng đạn. |
| **Laser** (tia laser) | Kiểu power-up sử dụng tia laser mạnh để tấn công. | Người chơi kích hoạt tia laser thay cho cách bắn thường. |
| **Shield** (lá chắn) | Kiểu power-up tạo lá chắn bảo vệ người chơi. | Va chạm nguy hiểm được lá chắn đỡ theo luật game. |
| **Cơ chế gameplay** | Quy tắc và tương tác quyết định người chơi làm gì và trò chơi phản hồi ra sao. | Một vật phẩm mới đổi cách né hoặc tấn công. |

## 6. Ví dụ minh họa

**Câu khó: phân biệt phát hiện và xử lý va chạm.** Khi đạn chạm vật thể, bước phát hiện ghi nhận rằng hai đối tượng đã tương tác. Sau đó, bước xử lý áp dụng quy tắc của trò chơi, chẳng hạn loại bỏ đạn, làm vật thể biến mất hoặc cập nhật điểm. Chọn “đạn chạm vật thể” làm kết quả xử lý là chưa chính xác: đó là sự kiện được phát hiện, còn kết quả xảy ra sau sự kiện mới là xử lý.

**Câu khó: phân loại một power-up theo tác động.** Triple Shot thay đổi kiểu bắn thành ba viên cùng lúc; Laser là tia laser mạnh; Shield bảo vệ người chơi. Nếu tình huống mô tả “nhặt vật phẩm rồi có lá chắn”, phương án Triple Shot sai vì nó thay đổi kiểu tấn công, còn Laser sai vì nó cũng là phương thức tấn công.

**Câu khó: nối đầu vào với hành động.** Giả sử người chơi nhấn nút bắn. Đây là đầu vào; tàu thực hiện bắn đạn là hành động trong game. Nếu trò chơi nhận nút bấm nhưng không tạo ra hành động, luồng điều khiển chưa hoàn tất. Khi phân tích lỗi, hãy kiểm tra riêng việc nhận đầu vào và việc thực hiện hành động để khoanh vùng nguyên nhân.

## 7. Những lỗi thường gặp

- **Phát hiện va chạm** và **xử lý va chạm** không cùng một việc. Phát hiện trả lời “đối tượng đã chạm chưa?”, xử lý trả lời “khi chạm thì game làm gì?”.
- **Đầu vào** và **hành động** cũng khác nhau. Nhấn nút là tín hiệu điều khiển; di chuyển hoặc bắn là kết quả được thực hiện trong game.
- **Triple Shot**, **Laser** và **Shield** không thể dùng thay tên cho nhau. Hai loại đầu tập trung vào tấn công theo cách khác nhau; Shield tập trung bảo vệ.
- Một power-up mới không tự động làm game tốt hơn. Cần xác định nó thay đổi lựa chọn nào của người chơi và thử xem tương tác có dễ hiểu, có làm mất cân bằng cảm nhận hay không.
- Đừng gộp mọi kết quả vào một phản hồi chung. Nếu người chơi nhặt vật phẩm mà không nhận ra hiệu ứng, họ khó hiểu hành động của mình đã có tác dụng.

## 8. Câu hỏi ôn tập

### Câu 1

Trong game bắn phi thuyền, hệ thống va chạm có vai trò chính nào?

A. Nhận biết khi tàu, đạn hoặc vật thể chạm nhau và cho phép xử lý sự kiện đó.  
B. Tự tạo toàn bộ hình ảnh nền và âm thanh của màn chơi.  
C. Thay thế mọi thao tác điều khiển do người chơi nhập vào.  
D. Chỉ lưu lại tên các power-up trong dự án.  

**Đáp án:** A. **Giải thích:** Va chạm liên quan đến việc phát hiện tương tác giữa các đối tượng và xử lý kết quả. Các lựa chọn còn lại mô tả việc không thuộc vai trò của hệ thống va chạm.

### Câu 2

Đúng hay sai: Phát hiện va chạm và xử lý va chạm là hai bước có thể phân biệt trong gameplay.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phát hiện xác định sự kiện chạm; xử lý áp dụng kết quả gameplay sau sự kiện đó.

### Câu 3

Tín hiệu nào là đầu vào của người chơi, còn hành động tương ứng là gì?

A. Vật thể chạm đạn; hệ thống nhận diện va chạm.  
B. Nhấn nút bắn; tàu thực hiện bắn đạn.  
C. Nhặt Shield; lá chắn bảo vệ người chơi.  
D. Tạo vật phẩm; người chơi thiết kế màn chơi.  

**Đáp án:** B. **Giải thích:** Nhấn nút là đầu vào, còn bắn đạn là hành động trong game. C mô tả một vật phẩm và hiệu ứng, không phải cặp đầu vào/hành động.

### Câu 4

Power-up nào được mô tả là bắn ba viên đạn cùng lúc?

A. Laser  
B. Shield  
C. Triple Shot  
D. Phát hiện va chạm  

**Đáp án:** C. **Giải thích:** Triple Shot tạo kiểu bắn ba viên cùng lúc. Laser là tia tấn công mạnh, Shield là lá chắn.

### Câu 5

Đúng hay sai: Shield là power-up có mục đích bảo vệ người chơi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Shield có nghĩa là lá chắn bảo vệ người chơi; nó không phải kiểu bắn ba viên hay tia laser.

### Câu 6

Giả sử tàu bắn một viên đạn và đạn chạm vật thể. Phần nào ghi nhận hai đối tượng đã chạm nhau?

A. Hệ thống điểm số  
B. Phần tạo power-up  
C. Giao diện hiển thị  
D. Phần phát hiện va chạm  

**Đáp án:** D. **Giải thích:** Phát hiện va chạm xác định sự kiện chạm. Việc cập nhật trạng thái hoặc phản hồi sau đó thuộc phần xử lý.

### Câu 7

Sau khi hệ thống xác định đạn đã chạm vật thể, việc nào thuộc xử lý va chạm?

A. Nhận ra người chơi đang giữ nút di chuyển.  
B. Áp dụng kết quả gameplay, chẳng hạn làm đạn hoặc vật thể biến mất theo luật game.  
C. Đổi tên một power-up trong danh sách dự án.  
D. Di chuyển tàu chỉ vì người chơi nhấn nút trái.  

**Đáp án:** B. **Giải thích:** Xử lý va chạm quyết định kết quả sau sự kiện chạm. A và D liên quan đến điều khiển; C không phải kết quả va chạm.

### Câu 8

Power-up nào được mô tả là sử dụng tia laser mạnh?

A. Laser  
B. Shield  
C. Triple Shot  
D. Điều khiển người chơi  

**Đáp án:** A. **Giải thích:** Laser là tia laser mạnh. Shield bảo vệ, Triple Shot bắn ba viên cùng lúc, còn điều khiển người chơi là một nhóm chức năng khác.

### Câu 9

Cặp nào ghép đúng tên power-up với tác động?

A. Shield — bắn ba viên đạn cùng lúc.  
B. Laser — lá chắn bảo vệ người chơi.  
C. Triple Shot — bắn ba viên đạn cùng lúc.  
D. Triple Shot — phát hiện vật thể chạm tàu.  

**Đáp án:** C. **Giải thích:** Triple Shot thay đổi kiểu bắn thành ba viên cùng lúc. A và B tráo tác động; D gán cho power-up một việc thuộc hệ thống va chạm.

### Câu 10

Giả sử người chơi nhấn nút di chuyển nhưng tàu không đổi vị trí. Hướng phân tích nào tách được hai phần của luồng điều khiển?

A. Kiểm tra riêng việc nhận đầu vào và việc thực hiện hành động di chuyển.  
B. Thay Shield bằng Triple Shot rồi kết luận lỗi đã hết.  
C. Chỉ kiểm tra va chạm giữa đạn và vật thể.  
D. Xóa mọi vật thể để bỏ qua đầu vào.  

**Đáp án:** A. **Giải thích:** Cần xác định game có nhận tín hiệu hay không và sau đó có thực hiện di chuyển hay không. Các lựa chọn khác không kiểm tra đúng luồng gây lỗi.

### Câu 11

Câu nào mô tả hợp lý việc sáng tạo thêm tính năng gameplay?

A. Chỉ đổi tên vật phẩm, không cần xác định tác động.  
B. Tự thiết kế power-up mới, thử cơ chế riêng và quan sát cách nó làm thay đổi trải nghiệm.  
C. Xóa điều khiển để mọi vật thể tự di chuyển.  
D. Dùng một hiệu ứng giống nhau cho mọi va chạm và vật phẩm.  

**Đáp án:** B. **Giải thích:** Mở rộng gameplay bao gồm thiết kế power-up và thử nghiệm cơ chế mới để làm trò chơi thú vị hơn. Đổi tên mà không có tác động không tạo ra cơ chế mới.

### Câu 12

Chọn nhiều đáp án đúng: Ba power-up nào thuộc nhóm được nêu cho game bắn phi thuyền?

A. Triple Shot  
B. Laser  
C. Shield  
D. Bộ điều khiển bàn phím  

**Đáp án:** A, B, C. **Giải thích:** Triple Shot, Laser và Shield là các loại power-up. Bộ điều khiển bàn phím là phương tiện nhập điều khiển, không phải power-up.

### Câu 13

Đúng hay sai: Người làm game có thể tự thiết kế power-up mới và thử nghiệm cơ chế gameplay riêng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Việc sáng tạo power-up và thử cơ chế riêng là cách mở rộng gameplay đã nêu trong module.

### Câu 14

Giả sử bạn muốn tạo một power-up mới. Hãy nêu hai điều cần xác định trước khi thử nghiệm nó trong game.

**Đáp án:** Cần xác định power-up thay đổi khả năng hoặc lựa chọn nào của người chơi, và người chơi sẽ nhận biết hiệu ứng đó ra sao. Sau đó thử trong vòng chơi để xem nó tương tác hợp lý với điều khiển và va chạm hay không.

## 9. Tóm tắt kiến thức

- Va chạm bao gồm phát hiện sự kiện chạm và xử lý kết quả gameplay.
- Người chơi đưa đầu vào; trò chơi chuyển đầu vào thành hành động như di chuyển hoặc bắn.
- Triple Shot bắn ba viên đạn cùng lúc, Laser là tia tấn công mạnh, còn Shield bảo vệ người chơi.
- Power-up thay đổi khả năng hoặc lựa chọn trong vòng chơi.
- Có thể tự thiết kế power-up và thử nghiệm cơ chế gameplay riêng.
- Khi phân tích lỗi, tách từng bước nhận điều khiển, thực hiện hành động, phát hiện va chạm và xử lý kết quả.

## 10. Bài học tiếp theo

Tiếp tục với [Hoàn thiện hình ảnh và hiệu ứng hậu kỳ](../03-hoan-thien-va-kiem-thu/01-hoan-thien-hinh-anh-va-hieu-ung-hau-ky.md) để làm phản hồi trong game rõ ràng hơn qua hình ảnh và hiệu ứng.
