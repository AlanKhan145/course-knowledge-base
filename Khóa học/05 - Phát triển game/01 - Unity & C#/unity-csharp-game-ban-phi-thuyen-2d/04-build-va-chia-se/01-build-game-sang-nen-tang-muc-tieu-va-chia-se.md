---
id: "star-shooter--15"
title: "Build game sang nền tảng mục tiêu và chia sẻ"
description: "Bạn sẽ chọn nền tảng đích, cấu hình bản build, kiểm tra gói game và chia sẻ để người khác có thể chạy thử."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["unity", "csharp", "build-game", "chia-se"]
objectives:
  - "Giải thích được vai trò của nền tảng đích và cấu hình build."
  - "So sánh được quy trình build desktop và build cho nền tảng khác."
  - "Vận dụng được checklist để tạo và kiểm tra bản build."
  - "Liệt kê được cách đóng gói và chia sẻ game có tài nguyên hợp lệ."
prerequisites:
  - "Bài trước: Ôn tập: Hoàn thiện và kiểm thử"
assessment: true
---

# Build game sang nền tảng mục tiêu và chia sẻ
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn đưa dự án Unity từ trạng thái chạy trong Editor thành một bản game có thể mở trên nền tảng đã chọn. Build đúng cấu hình và kiểm tra gói trước khi gửi giúp người nhận chơi được, đồng thời tránh chia sẻ nhầm tệp hoặc tài nguyên không có quyền sử dụng.

## 1. Tổng quan
Trong Unity Editor, bạn có thể chạy game bằng Play Mode, nhưng người nhận thường cần một bản chạy độc lập phù hợp với máy hoặc thiết bị của họ. Quá trình tạo bản đó gọi là build: Unity biên dịch mã, gom cảnh và tài nguyên cần thiết, rồi xuất gói theo nền tảng đích. Đây là phần kết thúc Module 4, nối việc hoàn thiện và kiểm thử với việc đưa game bắn phi thuyền 2D đến tay người khác. Mục tiêu không phải hỗ trợ mọi thiết bị ngay lập tức, mà là chọn một đích cụ thể, tạo bản phù hợp và chia sẻ rõ cách sử dụng.

## 2. Mục tiêu học tập
- [ ] Giải thích được vai trò của nền tảng đích và cấu hình build.
- [ ] So sánh được quy trình build desktop và build cho nền tảng khác.
- [ ] Vận dụng được checklist để tạo và kiểm tra bản build.
- [ ] Liệt kê được cách đóng gói và chia sẻ game có tài nguyên hợp lệ.

## 3. Kiến thức cần chuẩn bị
Đọc [Ôn tập: Hoàn thiện và kiểm thử](../03-hoan-thien-va-kiem-thu/04-on-tap-hoan-thien-va-kiem-thu.md) để nhớ cách kiểm tra gameplay và sửa lỗi trước khi phát hành bản thử. Cần phân biệt **Editor** (môi trường chỉnh sửa dự án) với **build** (bản game được xuất để chạy ngoài Editor). Bạn cũng nên biết dự án có các scene cần thiết và đã lưu thay đổi trước khi bắt đầu.

## 4. Thử đoán trước
1. Vì sao bản chạy được trong Play Mode chưa chắc chạy được trên máy người nhận?
2. Nếu người nhận dùng hệ điều hành khác, có thể gửi nguyên gói build hiện tại không?
3. Sau khi Unity báo build thành công, còn cần kiểm tra điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Chọn nền tảng đích
**Target platform** (nền tảng đích) là loại thiết bị hoặc hệ điều hành mà bản game hướng tới, chẳng hạn Windows, macOS, Android hay iOS. Mỗi nền tảng có yêu cầu riêng về kiến trúc, cách khởi chạy, quyền truy cập và đôi khi cả bộ công cụ bổ sung. Chọn đích trước khi build giúp bạn biết cần cài module hỗ trợ nào trong Unity Hub và cần thử trên thiết bị nào.

Một dự án có thể nhắm tới nhiều nền tảng, nhưng mỗi bản build là một đầu ra riêng. Bản Windows thường có tệp chạy cùng thư mục dữ liệu; bản Android thường là gói cài đặt; iOS có bước tích hợp với công cụ và quy trình phát triển của Apple. Tên và định dạng cụ thể có thể thay đổi theo phiên bản Unity và cấu hình dự án.

### 5.2. Các bước từ dự án đến gói game
**Build settings** (thiết lập build) là nơi chọn nền tảng và xác định scene nào được đưa vào bản game. Trong các phiên bản Unity hiện đại, khu vực này có thể được gọi là Build Profiles; cách bố trí giao diện thay đổi theo phiên bản. Hãy tìm chức năng quản lý build tương ứng thay vì phụ thuộc tuyệt đối vào tên nút.

```mermaid
flowchart LR
A["Chọn nền tảng"] --> B["Kiểm tra scene"]
B --> C["Cấu hình Player"]
C --> D["Build"]
D --> E["Chạy thử gói"]
E --> F["Đóng gói và chia sẻ"]
```

Scene mở đầu hoặc scene gameplay cần có trong danh sách scene được build. Nếu scene không nằm trong danh sách, nó có thể không xuất hiện trong bản cuối dù vẫn chạy trong Editor. Cấu hình Player bao gồm thông tin như tên sản phẩm, biểu tượng, độ phân giải hoặc thiết lập nền tảng phù hợp. Sau đó chọn thư mục đầu ra riêng, tạo build, rồi mở chính bản vừa xuất để kiểm tra.

### 5.3. Desktop và thiết bị di động

| Khía cạnh | Desktop | Thiết bị di động |
|---|---|---|
| Điều khiển | Bàn phím, chuột hoặc tay cầm | Cảm ứng hoặc tay cầm hỗ trợ |
| Kiểm tra quan trọng | Mở tệp chạy, kích thước cửa sổ, phím thoát | Cài gói, hướng màn hình, vùng chạm, hiệu năng |
| Đầu ra thường gặp | Thư mục ứng dụng và dữ liệu đi kèm | Gói cài đặt theo nền tảng |
| Điều kiện chia sẻ | Người nhận dùng hệ điều hành tương thích | Cần thiết bị phù hợp và có thể cần bước cài đặt |

Bảng này chỉ mô tả khác biệt tổng quát. Cấu hình thật tùy phiên bản Unity, hệ điều hành và gói build. Với game bắn phi thuyền, nếu chuyển từ bàn phím sang cảm ứng, đừng mặc định rằng nút bấm cũ vẫn thuận tiện; cần kiểm tra điều khiển trên thiết bị đích.

### 5.4. Chia sẻ một cách có trách nhiệm
**Distribution** (phân phối) là đưa bản build đến người thử hoặc người chơi qua một kênh phù hợp. Có thể gửi thư mục đã nén, dùng nơi lưu trữ mà người nhận truy cập được, hoặc đăng lên nền tảng phân phối mà bạn có quyền sử dụng. Kèm theo hướng dẫn ngắn: nền tảng yêu cầu, cách mở, phím điều khiển và cách báo lỗi.

Chỉ đưa vào game tên, hình ảnh, âm thanh và mã mà bạn tự tạo hoặc được phép sử dụng. Với game trong khóa này, dùng tên game, hình và âm thanh nguyên bản; không sao chép tài nguyên từ game gốc. Hãy giữ bản dự án riêng để tiếp tục chỉnh sửa và chỉ gửi gói build cần thiết cho người nhận.

## 6. Giải thích chi tiết
Build không phải thao tác “lưu thành game” đơn giản. Unity cần xác định scene bắt đầu, mã và tài nguyên nào cần đóng gói, rồi tạo cấu trúc phù hợp với nền tảng. Vì vậy, lỗi có thể xuất hiện dù cảnh đang chạy tốt trong Editor: scene chưa được đưa vào build, tham chiếu tài nguyên bị thiếu, hoặc thiết lập nền tảng không tương thích. Kiểm tra bản xuất độc lập là cách phát hiện những khác biệt đó.

Nên bắt đầu với một nền tảng mà bạn có thể kiểm tra trực tiếp. Nếu nhóm người thử dùng Windows, build Windows thường là lựa chọn dễ đánh giá. Nếu mục tiêu là điện thoại, cần kiểm tra cài đặt và thao tác chạm trên thiết bị tương thích. Một bản build cho nền tảng này không tự trở thành bản cho nền tảng khác chỉ bằng cách đổi tên tệp.

> [!TIP] Kiểm tra gọn
> Trước khi build, lưu scene và dự án; sau khi build, chạy gói từ thư mục đầu ra như một người nhận mới. Thử bắt đầu màn chơi, di chuyển tàu, bắn, nhận sát thương hoặc kết thúc ván nếu các cơ chế đó có trong game.

Thư mục đầu ra cần được giữ nguyên cấu trúc nếu ứng dụng phụ thuộc vào thư mục dữ liệu đi kèm. Đừng chỉ gửi tệp thực thi desktop mà bỏ phần dữ liệu cần thiết. Nén cả thư mục hoàn chỉnh, rồi giải nén vào vị trí khác để xác nhận gói vẫn mở được. Nếu người nhận cần cài đặt, ghi rõ các bước và yêu cầu nền tảng.

> [!WARNING] Bản chưa kiểm tra
> Thông báo build thành công chỉ xác nhận Unity đã tạo đầu ra, không chứng minh game chạy đúng trên máy khác. Hãy thử chính bản xuất và ghi lại nền tảng, cấu hình điều khiển cùng lỗi còn biết trước khi chia sẻ.

**Build target** (mục tiêu build) cũng ảnh hưởng tới cách xử lý đầu vào, tỉ lệ màn hình và hiệu năng. Build desktop có thể dùng bàn phím, còn điện thoại cần vùng chạm đủ rõ và giao diện không bị che bởi mép màn hình. Nếu chưa tối ưu cho một thiết bị, hãy mô tả bản đó là bản thử nghiệm và giới hạn kỳ vọng của người nhận.

## 7. Ví dụ minh họa
Giả sử Linh muốn gửi game bắn phi thuyền cho một người bạn dùng máy Windows để nhận góp ý về độ khó.

1. Linh mở dự án và lưu scene gameplay cùng scene mở đầu. Lý do: thay đổi chưa lưu sẽ không được phản ánh đúng trong đầu ra.
2. Linh vào khu vực quản lý build, chọn Windows làm nền tảng đích và kiểm tra danh sách scene. Lý do: nền tảng phải phù hợp máy người nhận, còn scene mở đầu phải có trong bản build.
3. Linh kiểm tra tên game, điều khiển và các tài nguyên tự tạo, rồi chọn một thư mục đầu ra mới. Lý do: thư mục riêng tránh nhầm với bản cũ và giúp nhận biết nội dung cần gửi.
4. Linh tạo build, mở thư mục kết quả và chạy game ngoài Editor. Linh thử khởi động, di chuyển, bắn và chơi đến trạng thái kết thúc. Lý do: đây là trải nghiệm gần với người nhận hơn Play Mode.
5. Linh nén toàn bộ thư mục cần thiết, giải nén một bản sao và mở lại. Linh gửi kèm nền tảng yêu cầu, phím điều khiển và lưu ý đây là bản thử. Lý do: người bạn biết cách chạy và có thể gửi phản hồi cụ thể.

Nếu Linh muốn gửi cho người dùng Android, cần chọn Android, đảm bảo Unity có module tương ứng, kiểm tra input cảm ứng và build gói Android riêng. Gửi gói Windows cho điện thoại sẽ không đáp ứng mục tiêu chỉ vì nội dung gameplay giống nhau.

## 8. Thực hành
Tạo một bản build thử của game cho một nền tảng bạn có thể kiểm tra. Nếu chưa có thiết bị hoặc module của nền tảng khác, chọn nền tảng hiện có và ghi rõ giới hạn đó.

- [ ] Lưu dự án và xác nhận scene mở đầu cùng scene gameplay nằm trong danh sách build.
- [ ] Chọn nền tảng đích phù hợp với máy hoặc thiết bị thử.
- [ ] Kiểm tra tên game, điều khiển và tài nguyên hình ảnh, âm thanh bạn có quyền dùng.
- [ ] Build vào thư mục đầu ra riêng và mở bản xuất ngoài Editor.
- [ ] Thử một vòng chơi, ghi chú lỗi quan sát được và sửa lỗi rõ ràng nếu có.
- [ ] Đóng gói đủ thành phần cần thiết, kèm hướng dẫn chạy và yêu cầu nền tảng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kết quả đạt yêu cầu là bản build mở được trên nền tảng đã chọn, scene đầu tiên hiển thị đúng, các hành động chính của tàu hoạt động và gói chia sẻ có đủ tệp cần thiết. Nếu không thể chạy trên thiết bị đích, hãy xác nhận build hoàn tất, kiểm tra cấu trúc gói và ghi rõ việc thử nghiệm thực tế còn thiếu.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Play Mode với build** — Play Mode chạy bên trong Editor; build là đầu ra cần thử độc lập.
- **Nhầm chọn nền tảng với tạo nhiều bản tự động** — mỗi nền tảng cần cấu hình và build phù hợp riêng.
- **Nhầm build thành công với game đã kiểm thử** — phải mở và chơi thử gói xuất ra.
- **Nhầm tệp chạy với toàn bộ gói desktop** — có thể cần giữ thư mục dữ liệu cạnh tệp chạy.

## 10. Giải thích bằng lời của bạn
1. Hãy tự viết vì sao cần chọn nền tảng trước khi build.
2. Hãy mô tả một khác biệt giữa thử game trong Editor và thử bản build.
3. Hãy nêu các bước kiểm tra tối thiểu trước khi gửi game cho bạn bè.
4. Hãy giải thích cách bạn đảm bảo tên, hình và âm thanh trong game được phép chia sẻ.

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của việc chọn nền tảng đích trước khi build là gì?

A. Xác định đầu ra và yêu cầu tương thích cần hướng tới  
B. Tự động sửa mọi lỗi gameplay còn lại  
C. Xóa các scene không được chọn khỏi dự án  
D. Đảm bảo game chạy trên mọi thiết bị  

**Đáp án:** A. **Giải thích:** Nền tảng đích quyết định loại đầu ra và một số yêu cầu cấu hình; nó không tự sửa gameplay, xóa scene hay tạo tương thích phổ quát.

### Câu 2
Trong Unity, điều nào cần kiểm tra để scene mở đầu xuất hiện trong bản game?

A. Scene có tên ngắn hơn tên dự án  
B. Scene đã được lưu và nằm trong danh sách scene build  
C. Scene chỉ cần được mở trong Editor một lần  
D. Scene có nhiều GameObject hơn scene khác  

**Đáp án:** B. **Giải thích:** Scene cần được lưu và đưa vào danh sách scene được build; việc mở scene hoặc số GameObject không thay thế bước này.

### Câu 3
Giả sử Minh muốn gửi game cho bạn dùng điện thoại Android. Cách nào phù hợp nhất?

A. Gửi thư mục build Windows vì gameplay giống nhau  
B. Đổi đuôi tệp desktop thành định dạng Android  
C. Chọn Android, build gói tương ứng và thử điều khiển trên thiết bị phù hợp  
D. Chỉ gửi ảnh chụp màn hình menu  

**Đáp án:** C. **Giải thích:** Android cần đầu ra tương ứng và kiểm tra thực tế, đặc biệt với điều khiển cảm ứng; đổi tên tệp không chuyển đổi nền tảng.

### Câu 4
Các việc nào nên làm trước khi chia sẻ game desktop? (chọn nhiều)

A. Chạy thử bản xuất ngoài Editor  
B. Chỉ gửi tệp thực thi dù có thư mục dữ liệu đi kèm  
C. Ghi rõ nền tảng và cách điều khiển  
D. Dùng tài nguyên game khác mà không kiểm tra quyền  

**Đáp án:** A, C. **Giải thích:** Chạy thử và cung cấp thông tin sử dụng giúp người nhận mở, đánh giá game. B có thể làm thiếu dữ liệu; D không đảm bảo quyền sử dụng.

### Câu 5
Đúng hay sai: Khi Unity báo build thành công, điều đó chứng minh game đã chạy đúng trên máy của người nhận.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Build thành công chỉ cho biết đầu ra đã được tạo; cần chạy thử trên môi trường phù hợp để phát hiện lỗi.

### Câu 6
Vì sao nên nén và thử mở lại toàn bộ thư mục build desktop trước khi gửi?

A. Để Unity tự tối ưu mã khi người nhận giải nén  
B. Để chắc chắn gói vẫn đủ cấu trúc và thành phần cần thiết  
C. Để chuyển game sang nền tảng khác mà không build lại  
D. Để bỏ qua bước chạy thử trên máy phát triển  

**Đáp án:** B. **Giải thích:** Kiểm tra bản nén giúp phát hiện thiếu tệp hoặc sai cấu trúc. Nó không tối ưu mã, chuyển nền tảng hay thay thế chạy thử.

### Câu 7
Nêu quy trình ngắn để đưa game bắn phi thuyền từ dự án Unity đến một người thử trên nền tảng đã chọn.

**Đáp án:** Lưu dự án, chọn nền tảng và kiểm tra scene cùng cấu hình, tạo build rồi chạy thử đầu ra. Sau đó đóng gói đủ thành phần và gửi kèm hướng dẫn sử dụng cùng yêu cầu nền tảng.

## 12. Tóm tắt kiến thức
- Chọn nền tảng đích dựa trên thiết bị của người sẽ chơi thử.
- Kiểm tra scene, cấu hình Player và tài nguyên trước khi build.
- Mỗi nền tảng có đầu ra, cách điều khiển và bước kiểm tra riêng.
- Chạy thử bản xuất ngoài Editor; build thành công chưa có nghĩa là game đã được xác nhận.
- Chia sẻ đủ gói, hướng dẫn rõ ràng và chỉ dùng tài nguyên có quyền sử dụng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Làm game bắn phi thuyền 2D bằng Unity và C#
- Unity Build Profiles và Build Settings
- Unity Player Settings
- Quy trình build và phân phối game đa nền tảng

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Build và chia sẻ](./02-on-tap-build-va-chia-se.md) để hệ thống hóa quy trình build, kiểm tra và gửi game cho người khác.
