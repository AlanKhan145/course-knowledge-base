---
id: "kientruc-backend--26"
title: "Dữ liệu và nhất quán trong hệ thống phân tán"
description: "Sau bài này, bạn có thể chọn quyền sở hữu dữ liệu theo dịch vụ và thiết kế giao dịch, nhất quán, migration cùng phương án sao lưu phù hợp."
order: 2
duration: 28
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "du-lieu", "he-thong-phan-tan"]
objectives:
  - "Giải thích quyền sở hữu dữ liệu theo dịch vụ và lý do tránh chia sẻ schema tùy tiện."
  - "So sánh giao dịch cục bộ, eventual consistency và saga trong xử lý nghiệp vụ phân tán."
  - "Vận dụng khóa lạc quan và migration tương thích ngược khi nhiều phiên bản dịch vụ cùng hoạt động."
  - "Liệt kê các bước cần có trong chiến lược sao lưu và khôi phục."
prerequisites:
  - "Bảo mật trong kiến trúc back-end"
assessment: true
---

# Dữ liệu và nhất quán trong hệ thống phân tán

> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp bạn quyết định dịch vụ nào sở hữu dữ liệu và cách giữ nghiệp vụ đúng khi một thao tác đi qua nhiều thành phần. Những quyết định này ảnh hưởng trực tiếp đến khả năng thay đổi, phục hồi và vận hành hệ thống.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Khi hệ thống back-end có nhiều dịch vụ, một nghiệp vụ có thể đọc hoặc cập nhật dữ liệu ở nhiều nơi. Nếu các dịch vụ cùng sửa một cấu trúc dữ liệu, thay đổi nhỏ có thể gây lỗi dây chuyền và làm mờ trách nhiệm. Nếu mỗi dịch vụ có kho riêng, một giao dịch xuyên dịch vụ lại không thể dựa đơn giản vào một giao dịch cơ sở dữ liệu duy nhất. Bài này nối các quyết định về ranh giới dịch vụ với thiết kế dữ liệu, nhất quán, thay đổi schema và phục hồi sau sự cố.

## 2. Mục tiêu học tập

- [ ] Giải thích quyền sở hữu dữ liệu theo dịch vụ và lý do tránh chia sẻ schema tùy tiện.
- [ ] So sánh giao dịch cục bộ, eventual consistency và saga trong xử lý nghiệp vụ phân tán.
- [ ] Vận dụng khóa lạc quan và migration tương thích ngược khi nhiều phiên bản dịch vụ cùng hoạt động.
- [ ] Liệt kê các bước cần có trong chiến lược sao lưu và khôi phục.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Bảo mật trong kiến trúc back-end](./01-bao-mat-trong-kien-truc-back-end.md). Hai khái niệm cần nhớ:

- **Schema** (lược đồ) mô tả cấu trúc dữ liệu như bảng, cột, kiểu dữ liệu và ràng buộc.
- **Transaction** (giao dịch) gom một hoặc nhiều thao tác dữ liệu thành một đơn vị có quy tắc thành công hoặc thất bại. Trong một cơ sở dữ liệu, giao dịch thường giúp giữ các bất biến khi cập nhật nhiều bản ghi liên quan.

## 4. Thử đoán trước

1. Nếu hai dịch vụ cùng ghi vào một bảng đơn hàng, ai chịu trách nhiệm khi cấu trúc bảng thay đổi?
2. Nếu thanh toán đã thành công nhưng cập nhật kho hàng thất bại, có thể dùng một giao dịch SQL đơn lẻ để hoàn tác mọi thứ không?
3. Làm sao triển khai cột mới khi phiên bản ứng dụng cũ vẫn đang chạy?

## 5. Kiến thức cốt lõi

### 5.1. Dịch vụ sở hữu dữ liệu của mình

**Data ownership** (quyền sở hữu dữ liệu) nghĩa là một dịch vụ chịu trách nhiệm về mô hình dữ liệu và các thao tác ghi cho một miền nghiệp vụ. Ví dụ, dịch vụ Đơn hàng quản lý trạng thái đơn; dịch vụ Kho quản lý số lượng tồn. Dịch vụ khác cần dữ liệu thì gọi API hoặc nhận sự kiện được công bố, thay vì tự ý sửa bảng của dịch vụ chủ quản.

Sở hữu không nhất thiết có nghĩa mỗi dịch vụ phải dùng một máy chủ vật lý riêng. Điều cốt lõi là ranh giới ghi và quyền thay đổi schema rõ ràng. Cơ sở dữ liệu dùng chung hạ tầng vẫn có thể tách schema và quyền truy cập, nhưng cần tránh tạo đường tắt khiến dịch vụ ngoài chủ sở hữu ghi trực tiếp.

### 5.2. Vì sao tránh chia sẻ schema tùy tiện

Khi nhiều dịch vụ phụ thuộc vào cùng bảng hoặc schema, một lần đổi tên cột có thể buộc tất cả triển khai đồng thời. Các nhóm khó phát hành độc lập, truy vấn nội bộ trở thành hợp đồng ngầm, và lỗi dữ liệu khó truy ra dịch vụ chịu trách nhiệm. Chia sẻ schema cũng dễ khiến ranh giới dịch vụ chỉ tồn tại trên sơ đồ mà không tồn tại trong vận hành.

Có thể chia sẻ dữ liệu qua API truy vấn, bản sao đọc, hoặc sự kiện. Mỗi cách đánh đổi độ trễ, độ mới và mức phụ thuộc. Không có lựa chọn miễn phí: API tạo phụ thuộc lúc chạy; bản sao có thể trễ; sự kiện đòi hỏi xử lý lặp và thứ tự phù hợp.

### 5.3. Giao dịch cục bộ và nhất quán cuối cùng

**Local transaction** (giao dịch cục bộ) là giao dịch chỉ cập nhật dữ liệu do một dịch vụ quản lý trong một kho dữ liệu. Chẳng hạn, dịch vụ Đơn hàng ghi đơn mới và các dòng hàng trong cùng giao dịch SQL. Điều này phù hợp để bảo vệ bất biến bên trong một ranh giới dữ liệu.

**Eventual consistency** (nhất quán cuối cùng) mô tả trạng thái mà các bản sao hoặc dịch vụ có thể tạm thời khác nhau, nhưng nếu cập nhật được truyền và xử lý thành công, chúng sẽ hội tụ. Ví dụ, sau khi đơn được tạo, dịch vụ Báo cáo có thể nhận sự kiện sau đó và cập nhật bản chiếu đọc. Người dùng có thể thấy đơn ngay trong trang đơn hàng nhưng chưa thấy trong báo cáo tổng hợp.

### 5.4. Saga cho nghiệp vụ nhiều dịch vụ

**Saga** (chuỗi giao dịch nghiệp vụ) chia một nghiệp vụ lớn thành các giao dịch cục bộ theo từng dịch vụ. Mỗi bước thành công có thể phát lệnh tiếp theo; nếu bước sau không thể hoàn tất, hệ thống chạy hành động bù để đưa nghiệp vụ về trạng thái chấp nhận được. Hành động bù không phải lúc nào cũng xóa lịch sử; ví dụ hoàn tiền là thao tác nghiệp vụ mới, không làm như thể thanh toán chưa từng xảy ra.

Có hai cách điều phối thường gặp: một bộ điều phối giữ tiến trình và gọi từng bước; hoặc dịch vụ phát sự kiện để bước kế tiếp phản ứng. Dù chọn cách nào, cần định nghĩa trạng thái, thời hạn, thử lại, xử lý thông điệp trùng và hành động bù. Saga không tạo ra một giao dịch ACID tức thời xuyên mọi dịch vụ.

### 5.5. Khóa lạc quan

**Optimistic locking** (khóa lạc quan) phát hiện xung đột khi ghi thay vì khóa bản ghi trong suốt thời gian người dùng chỉnh sửa. Mỗi bản ghi có số phiên bản hoặc dấu thời gian. Cập nhật chỉ thành công nếu phiên bản hiện tại vẫn bằng phiên bản đã đọc; nếu người khác cập nhật trước, thao tác bị từ chối để đọc lại hoặc xử lý xung đột.

Ví dụ SQL khái quát: cập nhật đơn với điều kiện `id = ? AND version = ?`, đồng thời tăng `version`. Nếu số hàng bị cập nhật bằng không, phiên bản đã đổi hoặc bản ghi không tồn tại. Cần phân biệt hai trường hợp nếu nghiệp vụ cần thông báo chính xác.

### 5.6. Migration tương thích ngược

**Backward-compatible migration** (migration tương thích ngược) cho phép phiên bản ứng dụng cũ tiếp tục hoạt động trong khi schema đang thay đổi. Một quy trình an toàn thường có ba pha: mở rộng schema, chuyển ứng dụng và dữ liệu, rồi mới thu hẹp schema. Ví dụ, thêm cột mới có giá trị mặc định hoặc cho phép rỗng; triển khai ứng dụng đọc/ghi có kiểm soát cả cấu trúc cũ và mới; chuyển dữ liệu; cuối cùng mới bỏ cột cũ sau khi mọi phiên bản không còn dùng.

### 5.7. Sao lưu và khôi phục

**Backup and restore** (sao lưu và khôi phục) là khả năng tạo bản sao dữ liệu và đưa hệ thống về trạng thái hoạt động sau lỗi hoặc mất dữ liệu. Sao lưu chỉ có giá trị thực tế khi có thể khôi phục được. Kế hoạch cần xác định dữ liệu nào được bảo vệ, tần suất và nơi lưu bản sao, quyền truy cập, cách kiểm tra tính toàn vẹn, trình tự khôi phục dịch vụ và cách xác nhận dữ liệu sau phục hồi. Mục tiêu thời gian khôi phục và mức mất dữ liệu chấp nhận được phải được thống nhất theo yêu cầu nghiệp vụ.

| Cách tiếp cận | Phạm vi đảm bảo | Đánh đổi chính |
|---|---|---|
| Giao dịch cục bộ | Nhiều thao tác trong một kho của dịch vụ | Không bao trùm các dịch vụ khác |
| Nhất quán cuối cùng | Các bản sao hội tụ sau xử lý | Có khoảng thời gian dữ liệu khác nhau |
| Saga | Chuỗi bước nghiệp vụ qua nhiều dịch vụ | Cần trạng thái, thử lại và hành động bù |
| Khóa lạc quan | Phát hiện cập nhật cạnh tranh | Có thể phải yêu cầu đọc và thử lại |

```mermaid
flowchart LR
    A["Dịch vụ Đơn hàng ghi đơn"] --> B["Giao dịch cục bộ hoàn tất"]
    B --> C["Phát sự kiện đơn đã tạo"]
    C --> D["Dịch vụ Kho xử lý giữ hàng"]
    D --> E["Dịch vụ Thanh toán xử lý"]
    E --> F["Saga hoàn tất hoặc chạy bù"]
```

## 6. Giải thích chi tiết

Quyền sở hữu dữ liệu là cách giới hạn ai có thể thay đổi sự thật nghiệp vụ. Dịch vụ Kho có thể công bố API `availableQuantity` hoặc sự kiện tồn kho; dịch vụ Đơn hàng không nên tự giảm số lượng trong bảng kho. Nếu nó làm vậy, logic giữ hàng, kiểm tra giới hạn và ghi lịch sử bị phân tán. Khi cần đọc nhanh, một bản chiếu dữ liệu riêng có thể hữu ích, nhưng nó là dữ liệu dẫn xuất và phải có cơ chế cập nhật lại.

> [!TIP] Chọn theo bất biến
> Hãy nêu bất biến trước khi chọn công nghệ. “Không bán vượt số hàng giữ được” có thể cần một thao tác giữ hàng có kiểm soát trong dịch vụ Kho; “báo cáo sẽ cập nhật sau” có thể chấp nhận nhất quán cuối cùng.

Giao dịch cục bộ mạnh ở phạm vi hẹp. Nếu nghiệp vụ chỉ cập nhật một kho, dùng giao dịch của kho đó để bảo vệ các bản ghi liên quan. Khi nghiệp vụ đi qua nhiều dịch vụ độc lập, gọi từng cơ sở dữ liệu trong cùng một request không biến chúng thành một giao dịch nguyên tử. Một dịch vụ có thể thành công trong khi dịch vụ khác hết thời gian chờ; kết quả của lần gọi không rõ cũng không đồng nghĩa thao tác kia đã thất bại.

Saga xử lý điều này bằng trạng thái tiến trình. Mỗi bước nên có mã nghiệp vụ để nhận diện, hỗ trợ chống xử lý trùng, và ghi nhận kết quả bền vững. Hành động bù phải phản ánh nghiệp vụ: hủy giữ hàng, hoàn tiền, hoặc đánh dấu cần xử lý thủ công. Có nghiệp vụ không thể bù hoàn toàn; lúc đó cần trạng thái chờ, đối soát hoặc can thiệp vận hành.

> [!WARNING] Đừng xem thử lại là an toàn
> Gửi lại một lệnh thanh toán có thể tạo tác động lặp nếu dịch vụ nhận lệnh đã xử lý nhưng phản hồi bị mất. Dùng mã yêu cầu ổn định, xử lý idempotent và lưu trạng thái kết quả để lần gửi lại không tạo giao dịch mới.

Khóa lạc quan phù hợp khi xung đột không xảy ra liên tục và việc từ chối để thử lại là chấp nhận được. Nó tránh giữ khóa lâu trong lúc người dùng suy nghĩ. Tuy nhiên, nếu cùng một bản ghi bị cập nhật liên tục, nhiều lần thử lại làm tăng tải và trải nghiệm kém; khi đó cần xem lại cách chia nhỏ dữ liệu hoặc tuần tự hóa lệnh.

Migration tương thích ngược quan trọng vì triển khai thường không thay tất cả instance cùng một lúc. Thêm cấu trúc trước giúp ứng dụng mới chạy trên schema đã mở rộng trong lúc ứng dụng cũ còn tồn tại. Xóa hoặc đổi nghĩa trường quá sớm có thể làm phiên bản cũ lỗi. Migration dữ liệu lớn cũng cần kế hoạch tiến độ, khả năng tiếp tục sau lỗi và cách quan sát kết quả.

> [!NOTE] Khôi phục là một quy trình
> Sao lưu không chứng minh được khả năng phục hồi. Hãy diễn tập khôi phục trong môi trường phù hợp, kiểm tra ứng dụng đọc được dữ liệu và đối chiếu các bất biến nghiệp vụ sau khi mở lại dịch vụ.

Chiến lược sao lưu nên cân nhắc cả dữ liệu chính, cấu hình cần thiết để khởi động, khóa mã hóa và phụ thuộc vận hành. Bản sao lưu phải được bảo vệ quyền truy cập và tránh bị xóa cùng sự cố làm hỏng hệ thống chính. Trình tự khôi phục cần chỉ rõ nguồn dữ liệu nào là chuẩn, xử lý sự kiện còn tồn, và khi nào cho phép ghi trở lại để tránh ghi đè dữ liệu vừa khôi phục.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có dịch vụ Đơn hàng, Kho và Thanh toán. Khách đặt một đơn gồm một mặt hàng. Mục tiêu là không xác nhận đơn khi chưa giữ được hàng và thanh toán chưa có kết quả phù hợp.

1. Dịch vụ Đơn hàng tạo đơn ở trạng thái `PENDING` bằng giao dịch cục bộ. Lý do: đơn và dòng hàng thuộc cùng ranh giới dữ liệu.
2. Dịch vụ Đơn hàng phát yêu cầu giữ hàng với mã đơn ổn định. Dịch vụ Kho tự kiểm tra tồn và ghi kết quả bằng giao dịch cục bộ của mình. Lý do: chỉ Kho sở hữu số lượng tồn.
3. Nếu Kho từ chối giữ hàng, saga chuyển đơn sang trạng thái không thể tiếp tục, chẳng hạn `REJECTED`. Nếu giữ thành công, saga yêu cầu Thanh toán xử lý.
4. Nếu Thanh toán thành công, Đơn hàng chuyển sang `CONFIRMED`. Nếu thất bại, saga yêu cầu Kho hủy giữ hàng và đánh dấu đơn `PAYMENT_FAILED`. Đây là hành động bù, không phải rollback một giao dịch toàn cục.
5. Nếu phản hồi giữ hàng bị mất, saga gửi lại cùng mã yêu cầu. Kho trả kết quả đã lưu thay vì giữ hàng lần nữa. Điều này cần thiết vì timeout không cho biết thao tác đã chạy hay chưa.
6. Khi nhân viên chỉnh sửa ghi chú đơn, API gửi kèm phiên bản đã đọc. Nếu phiên bản không còn khớp, dịch vụ từ chối cập nhật và yêu cầu tải lại để không ghi đè thay đổi của người khác.

Khi thêm trường `deliveryNote`, nhóm triển khai migration theo pha: thêm cột cho phép rỗng; phát hành phiên bản ứng dụng mới biết đọc và ghi trường; chuyển đổi dữ liệu nếu cần; xác nhận phiên bản cũ đã ngừng dùng; sau đó mới bỏ cấu trúc cũ nếu có. Cuối cùng, nhóm thử khôi phục bản sao lưu và kiểm tra trạng thái đơn, giữ hàng, thanh toán có thể đối soát được.

## 8. Thực hành

Một hệ thống đặt vé có dịch vụ Đặt chỗ, Chỗ ngồi và Thanh toán. Hãy phác thảo cách tạo đặt chỗ an toàn khi mỗi dịch vụ sở hữu dữ liệu riêng. Viết ra giấy hoặc ghi chú của bạn:

- [ ] Xác định dịch vụ nào sở hữu trạng thái đặt chỗ, trạng thái ghế và giao dịch thanh toán.
- [ ] Nêu phần nào có thể dùng giao dịch cục bộ.
- [ ] Mô tả tối thiểu ba bước saga và một hành động bù.
- [ ] Chỉ ra cách xử lý thông điệp gửi lại hoặc phản hồi bị mất.
- [ ] Nêu kế hoạch migration tương thích ngược cho trường `seatLabel`.
- [ ] Nêu một bước kiểm tra sau khi khôi phục dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dịch vụ Đặt chỗ sở hữu đặt chỗ, Chỗ ngồi sở hữu trạng thái giữ hoặc bán ghế, còn Thanh toán sở hữu kết quả giao dịch. Mỗi dịch vụ dùng giao dịch cục bộ để thay đổi dữ liệu của mình. Saga tạo đặt chỗ chờ, yêu cầu giữ ghế, rồi yêu cầu thanh toán; khi thanh toán thất bại, hành động bù là giải phóng ghế và đánh dấu đặt chỗ thất bại. Mỗi lệnh có mã ổn định để xử lý idempotent. Migration thêm `seatLabel` theo cách ứng dụng cũ vẫn chạy, triển khai phiên bản đọc/ghi phù hợp, rồi mới thu hẹp cấu trúc cũ. Sau khôi phục, đối chiếu các ghế đang bán với đặt chỗ và giao dịch thanh toán trước khi cho phép luồng ghi hoạt động.

</details>

## 9. Những lỗi thường gặp

- **Nhầm sở hữu dữ liệu với nơi đặt máy chủ** — quyền sở hữu nói về trách nhiệm mô hình và ghi dữ liệu; các dịch vụ vẫn có thể dùng chung hạ tầng vật lý nếu ranh giới được bảo vệ.
- **Nhầm nhất quán cuối cùng với dữ liệu sai** — dữ liệu có thể tạm lệch nhưng phải có đường truyền, thử lại và điều kiện hội tụ rõ.
- **Nhầm saga với rollback ACID** — saga dùng các giao dịch riêng và hành động bù; trạng thái trung gian có thể được nhìn thấy.
- **Nhầm sao lưu thành khôi phục** — có bản sao mà chưa thử phục hồi thì chưa biết hệ thống có thể trở lại hoạt động hay không.

## 10. Giải thích bằng lời của bạn

1. Vì sao dịch vụ ngoài không nên cập nhật trực tiếp schema do dịch vụ khác sở hữu?
2. Hãy giải thích bằng ví dụ một giao dịch cục bộ và một chuỗi saga.
3. Khóa lạc quan phát hiện xung đột cập nhật bằng cách nào?
4. Vì sao cần triển khai migration theo các pha tương thích ngược?

## 11. Câu hỏi ôn tập

### Câu 1

Trong kiến trúc có dịch vụ Đơn hàng và Kho, lựa chọn nào thể hiện quyền sở hữu dữ liệu rõ nhất?

A. Đơn hàng tự cập nhật bảng tồn kho để giảm số lần gọi dịch vụ.  
B. Kho quản lý thao tác ghi tồn kho và cung cấp giao diện để dịch vụ khác yêu cầu giữ hàng.  
C. Cả hai dịch vụ cùng ghi mọi bảng để tránh tạo API.  
D. Dịch vụ báo cáo quyết định số lượng tồn vì nó đọc dữ liệu nhanh nhất.  

**Đáp án:** B. **Giải thích:** Kho chịu trách nhiệm thay đổi trạng thái tồn kho. Đơn hàng có thể yêu cầu giữ hàng qua giao diện; ghi trực tiếp từ dịch vụ khác làm mờ ranh giới.

### Câu 2

Điều gì mô tả đúng nhất giao dịch cục bộ trong hệ thống nhiều dịch vụ?

A. Một giao dịch SQL tự động khóa dữ liệu trên mọi dịch vụ.  
B. Giao dịch chỉ bảo vệ các thao tác trong phạm vi một kho do dịch vụ quản lý.  
C. Giao dịch cục bộ luôn đảm bảo mọi sự kiện đã đến người tiêu thụ.  
D. Giao dịch cục bộ thay thế việc xử lý lỗi giữa các dịch vụ.  

**Đáp án:** B. **Giải thích:** Giao dịch cục bộ bao trùm các thao tác trong một kho hoặc ranh giới giao dịch của dịch vụ. Nó không tự tạo tính nguyên tử xuyên các dịch vụ.

### Câu 3

Khi nào nhất quán cuối cùng là lựa chọn phù hợp?

A. Khi mọi người đọc mọi dữ liệu phải thấy thay đổi ngay lập tức.  
B. Khi dữ liệu tạm lệch được chấp nhận và có cơ chế để các bản sao hội tụ.  
C. Khi không cần lưu sự kiện hay thử lại thao tác thất bại.  
D. Khi dịch vụ đọc được phép sửa trực tiếp bảng của dịch vụ ghi.  

**Đáp án:** B. **Giải thích:** Nhất quán cuối cùng chấp nhận khoảng trễ nhưng cần đường truyền và xử lý bảo đảm hội tụ. Nó không phù hợp nếu yêu cầu nghiệp vụ đòi đọc thấy ngay.

### Câu 4

Saga là cách xử lý nghiệp vụ nhiều dịch vụ như thế nào? (chọn nhiều)

A. Chia nghiệp vụ thành các giao dịch cục bộ có trạng thái.  
B. Khi cần, thực hiện hành động bù phản ánh nghiệp vụ.  
C. Đảm bảo không có trạng thái trung gian nào được quan sát.  
D. Thường cần nghĩ đến thử lại và xử lý lệnh trùng.  

**Đáp án:** A, B, D. **Giải thích:** Saga phối hợp các giao dịch riêng, có thể dùng hành động bù và phải chịu lỗi giao tiếp. Nó không bảo đảm tính nguyên tử tức thời như một giao dịch toàn cục.

### Câu 5

Đúng hay sai: Với khóa lạc quan, cập nhật có thể được chấp nhận chỉ khi phiên bản bản ghi chưa thay đổi kể từ lần đọc của người cập nhật.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khóa lạc quan so sánh phiên bản khi ghi. Nếu phiên bản đã thay đổi, cập nhật bị từ chối để tránh ghi đè âm thầm.

### Câu 6

Vì sao nên triển khai migration tương thích ngược theo pha mở rộng, chuyển đổi rồi thu hẹp?

A. Để ứng dụng cũ và mới có thể cùng chạy trong thời gian triển khai.  
B. Để tránh phải kiểm tra dữ liệu sau khi triển khai.  
C. Để bảo đảm mọi thay đổi schema đều có thể rollback bằng một lệnh.  
D. Để phiên bản ứng dụng mới không cần biết schema đang sử dụng.  

**Đáp án:** A. **Giải thích:** Triển khai phân tán thường có thời gian các phiên bản cùng hoạt động. Mở rộng trước và thu hẹp sau giúp tránh làm hỏng phiên bản còn dùng cấu trúc cũ.

### Câu 7

Một nhóm có bản sao lưu cơ sở dữ liệu nhưng chưa từng khôi phục thử. Họ có thể kết luận điều gì?

**Đáp án:** Chưa thể kết luận hệ thống phục hồi được. Nhóm cần thử khôi phục, xác nhận ứng dụng đọc được dữ liệu và kiểm tra các bất biến nghiệp vụ trước khi coi bản sao lưu là phương án phục hồi đáng tin cậy.

## 12. Tóm tắt kiến thức

- Mỗi dịch vụ nên sở hữu mô hình và thao tác ghi cho dữ liệu thuộc miền nghiệp vụ của mình.
- Giao dịch cục bộ giữ bất biến trong một ranh giới dữ liệu; saga phối hợp nghiệp vụ qua nhiều dịch vụ.
- Nhất quán cuối cùng cho phép dữ liệu tạm thời lệch, với điều kiện có đường hội tụ và xử lý lỗi.
- Khóa lạc quan phát hiện cập nhật cạnh tranh bằng phiên bản; migration tương thích ngược hỗ trợ triển khai nhiều phiên bản.
- Sao lưu chỉ hữu ích khi có quy trình khôi phục đã kiểm tra và có bước xác nhận dữ liệu.

## 13. Tài liệu tham khảo

- Khóa Kiến trúc hệ thống back-end.
- Domain-Driven Design
- Designing Data-Intensive Applications
- Saga pattern
- Database migration patterns
- Optimistic concurrency control
- Backup and recovery

## 14. Bài học tiếp theo

Tiếp tục với [Thiết kế kiến trúc qua yêu cầu và ADR](./03-thiet-ke-kien-truc-qua-yeu-cau-va-adr.md) để thực hành biến yêu cầu hệ thống thành quyết định kiến trúc có thể giải thích và xem xét lại.
