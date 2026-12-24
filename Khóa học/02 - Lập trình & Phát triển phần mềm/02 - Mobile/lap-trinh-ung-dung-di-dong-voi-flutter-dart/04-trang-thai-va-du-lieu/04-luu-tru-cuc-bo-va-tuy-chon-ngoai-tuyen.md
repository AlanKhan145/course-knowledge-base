---
id: "flutter-dart--21"
title: "Lưu trữ cục bộ và tùy chọn ngoại tuyến"
description: "Bạn sẽ chọn cách lưu dữ liệu phù hợp, tạo bộ nhớ đệm và xử lý thay đổi khi thiết bị mất kết nối."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "local-storage", "offline-first"]
objectives:
  - "Giải thích sự khác nhau giữa tùy chọn, dữ liệu có cấu trúc và bộ nhớ đệm cục bộ."
  - "So sánh shared_preferences với cơ sở dữ liệu cục bộ theo loại dữ liệu và nhu cầu truy vấn."
  - "Mô tả quy trình đọc dữ liệu khi ngoại tuyến và đồng bộ khi có kết nối."
  - "Vận dụng chính sách lưu và đồng bộ đơn giản cho một màn hình Flutter."
prerequisites:
  - "Tải dữ liệu và phản hồi giao diện"
assessment: true
---

# Lưu trữ cục bộ và tùy chọn ngoại tuyến

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu lưu trên thiết bị giúp ứng dụng nhớ lựa chọn, mở nội dung đã xem và tiếp tục làm việc khi mạng gián đoạn. Bài này giúp bạn chọn đúng nơi lưu và xác định cách cập nhật dữ liệu giữa thiết bị với máy chủ.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Các bài về API và phản hồi giao diện tập trung vào dữ liệu đi qua mạng và trạng thái màn hình trong lúc tải. Nhưng một ứng dụng thực tế cũng cần nhớ thiết lập, hiển thị nội dung gần nhất khi không có mạng, và giữ lại thay đổi người dùng để gửi sau. Lưu trữ cục bộ giải quyết phần dữ liệu nằm trên thiết bị; nó không tự động làm dữ liệu chính xác hay đồng bộ với máy chủ. Bạn cần quyết định dữ liệu nào được lưu, thời hạn của nó và cách xử lý khi bản trên máy chủ khác bản trên thiết bị.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa tùy chọn, dữ liệu có cấu trúc và bộ nhớ đệm cục bộ.
- [ ] So sánh shared_preferences với cơ sở dữ liệu cục bộ theo loại dữ liệu và nhu cầu truy vấn.
- [ ] Mô tả quy trình đọc dữ liệu khi ngoại tuyến và đồng bộ khi có kết nối.
- [ ] Vận dụng chính sách lưu và đồng bộ đơn giản cho một màn hình Flutter.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Tải dữ liệu và phản hồi giao diện](./03-tai-du-lieu-va-phan-hoi-giao-dien.md), đặc biệt là trạng thái đang tải, thành công và lỗi. Hai ý cần nhớ: thao tác đọc ghi thiết bị thường bất đồng bộ, và dữ liệu nhận được từ API cần được chuyển thành mô hình phù hợp trước khi giao diện dùng.

## 4. Thử đoán trước

1. Thiết lập bật giao diện tối nên được lưu như một danh sách bản ghi hay một giá trị đơn giản?
2. Nếu ứng dụng hiển thị danh sách đã tải lần trước khi mất mạng, dữ liệu đó có chắc là mới nhất không?
3. Người dùng sửa một ghi chú khi ngoại tuyến; ứng dụng nên báo gì trước khi máy chủ nhận thay đổi?

## 5. Kiến thức cốt lõi

### 5.1. Chọn kiểu lưu theo hình dạng dữ liệu

**Local storage** (lưu trữ cục bộ) là cách giữ dữ liệu trong vùng lưu trữ của ứng dụng trên thiết bị. Có thể phân thành ba nhu cầu.

- **Preferences** (tùy chọn) là các giá trị nhỏ như bật thông báo, ngôn ngữ, hoặc chế độ hiển thị.
- Dữ liệu có cấu trúc gồm nhiều mục có quan hệ, cần tìm kiếm, lọc hoặc cập nhật từng bản ghi, chẳng hạn danh sách ghi chú.
- **Cache** (bộ nhớ đệm) là bản sao tạm của dữ liệu lấy từ nơi khác, thường để lần mở sau nhanh hơn hoặc có nội dung khi ngoại tuyến.

| Nhu cầu | Cách lưu thường dùng | Ví dụ | Điểm cần nhớ |
|---|---|---|---|
| Giá trị thiết lập nhỏ | `shared_preferences` | Chế độ tối | Không phải kho dữ liệu cho truy vấn phức tạp |
| Nhiều bản ghi có cấu trúc | Cơ sở dữ liệu cục bộ | Ghi chú, công việc | Có thể truy vấn và cập nhật từng bản ghi |
| Bản sao dữ liệu tải từ mạng | Cache cục bộ | Danh sách bài viết gần nhất | Cần chính sách hết hạn hoặc làm mới |

### 5.2. Dùng shared_preferences cho thiết lập

`shared_preferences` là package Flutter phổ biến để đọc và ghi các giá trị tùy chọn đơn giản theo khóa. Nó phù hợp với kiểu như `bool`, `int`, `double`, `String` hoặc danh sách chuỗi, tùy API của phiên bản package. Ví dụ, khóa `dark_mode` có thể lưu lựa chọn giao diện tối. Đọc và ghi là thao tác bất đồng bộ; ứng dụng cần chờ thao tác hoàn tất khi giá trị đó quan trọng.

Không nên biến preferences thành cơ sở dữ liệu bằng cách gom nhiều đối tượng JSON lớn vào một chuỗi. Việc tìm, sửa một mục, xử lý dữ liệu đồng thời và nâng cấp cấu trúc sẽ khó kiểm soát. Preferences cũng không phải nơi lưu mật khẩu hay khóa bí mật; dữ liệu nhạy cảm cần cơ chế lưu an toàn phù hợp với nền tảng.

### 5.3. Cơ sở dữ liệu cục bộ cho dữ liệu có cấu trúc

Cơ sở dữ liệu lưu các bản ghi theo cấu trúc. Ứng dụng có thể lấy một nhóm bản ghi theo điều kiện, thay đổi một bản ghi mà không ghi lại toàn bộ danh sách, và tổ chức quan hệ khi cần. Trong Flutter, bạn có thể chọn package cơ sở dữ liệu phù hợp với dự án; lựa chọn cụ thể phụ thuộc mô hình dữ liệu, nền tảng và nhu cầu truy vấn.

Một mô hình ghi chú có thể gồm mã định danh, tiêu đề, nội dung và thời điểm cập nhật. Khi thay đổi lược đồ, chẳng hạn thêm trường, cần có cách nâng cấp dữ liệu cũ hoặc đặt giá trị mặc định. Với thao tác liên quan nhiều bản ghi, giao dịch giúp tránh trạng thái chỉ cập nhật được một nửa.

### 5.4. Bộ nhớ đệm và vòng đời dữ liệu

**Data life cycle** (vòng đời dữ liệu) có thể được hình dung là tải, lưu, đọc lại, làm mới và xóa. Cache cần trả lời: lưu dữ liệu nào, dùng lại trong trường hợp nào, khi nào làm mới, và khi nào xóa. Không có một thời hạn đúng cho mọi ứng dụng. Danh sách ít thay đổi có thể được dùng lại lâu hơn dữ liệu cần chính xác ngay.

```mermaid
flowchart LR
  A["Mở màn hình"] --> B["Đọc cache"]
  B --> C["Hiển thị dữ liệu đã lưu"]
  C --> D["Tải bản mới nếu có mạng"]
  D --> E["Ghi cache và cập nhật giao diện"]
```

Hiển thị cache trước giúp màn hình có nội dung sớm, nhưng giao diện nên phân biệt dữ liệu đang làm mới với lỗi tải mới. Nếu không có cache và mạng lỗi, hãy báo trạng thái rỗng hoặc lỗi có thể hiểu được, không giả vờ rằng danh sách là mới nhất.

### 5.5. Tùy chọn ngoại tuyến và đồng bộ

**Offline-first** (ưu tiên ngoại tuyến) là cách thiết kế trong đó ứng dụng có thể đọc dữ liệu đã lưu và có thể ghi thay đổi cục bộ khi mạng không sẵn. Khi kết nối trở lại, ứng dụng đồng bộ các thay đổi với máy chủ. Khả năng ngoại tuyến cần được thiết kế theo từng tính năng: có tính năng chỉ đọc được bản cũ, có tính năng cho phép chỉnh sửa và gửi sau.

Một cách đơn giản là ghi thay đổi vào cơ sở dữ liệu cục bộ cùng trạng thái chờ đồng bộ. Khi có kết nối, gửi các thay đổi theo thứ tự phù hợp; nếu máy chủ xác nhận, đánh dấu đã đồng bộ. Khi gửi thất bại, giữ lại thay đổi và thử lại sau, tránh xóa dữ liệu của người dùng. Cần cân nhắc trường hợp gửi lại cùng một thay đổi nhiều lần và xung đột do thiết bị khác cũng sửa dữ liệu. Chính sách có thể là ưu tiên bản mới hơn, yêu cầu người dùng chọn, hoặc lưu lịch sử; không có quy tắc chung phù hợp mọi sản phẩm.

## 6. Giải thích chi tiết

Lưu cục bộ và lưu trên máy chủ có vai trò khác nhau. Thiết bị giúp phản hồi nhanh và làm việc khi mất mạng, nhưng có thể bị xóa dữ liệu khi người dùng gỡ ứng dụng, dọn dữ liệu hoặc đổi thiết bị. Máy chủ hỗ trợ chia sẻ giữa thiết bị và tài khoản, nhưng cần mạng và có độ trễ. Vì vậy, trước khi lưu một loại dữ liệu, hãy xác định ai là nơi giữ bản chính và bản cục bộ là dữ liệu chính hay chỉ là bản sao.

Với thiết lập giao diện, thiết bị thường là nơi phù hợp để giữ lựa chọn. Với dữ liệu người dùng cần đồng bộ nhiều thiết bị, máy chủ thường là bản chính và thiết bị giữ bản sao làm việc. Với cache, dữ liệu cũ có thể chấp nhận được trong một khoảng thời gian, nhưng ứng dụng phải cho người dùng biết nó có thể chưa cập nhật.

> [!TIP] Đọc trước, làm mới sau
> Nếu có cache hợp lệ, hiển thị cache trước rồi tải bản mới. Khi tải thành công, cập nhật cache và giao diện cùng một mô hình dữ liệu.

> [!WARNING] Không lưu bí mật
> `shared_preferences` không phải kho lưu trữ bí mật. Tránh ghi mật khẩu, token truy cập hoặc dữ liệu nhạy cảm vào đó; chọn giải pháp lưu an toàn và xem xét vòng đời của thông tin xác thực.

> [!NOTE] Xử lý xung đột
> Mất mạng không phải lỗi duy nhất. Hai bản sửa khác nhau có thể cùng tồn tại. Hãy định nghĩa cách giải quyết xung đột trước khi cho phép chỉnh sửa ngoại tuyến trên nhiều thiết bị.

Khi xây dựng đồng bộ, nên giữ các trạng thái dễ giải thích: đã lưu trên thiết bị, đang chờ gửi, đã đồng bộ, hoặc cần xử lý lỗi. Tránh cho giao diện báo “đã lưu” theo nghĩa máy chủ đã nhận nếu mới chỉ ghi cục bộ. Một thông báo chính xác có thể nói thay đổi đã được lưu trên thiết bị và sẽ gửi khi có mạng.

## 7. Ví dụ minh họa

Giả sử ứng dụng đọc sách có thiết lập giao diện tối và danh sách bài đã mở gần đây. Người dùng bật giao diện tối, mở một bài khi đang trực tuyến, sau đó đi vào vùng mất mạng và mở lại ứng dụng.

1. Lưu giá trị `dark_mode` như một tùy chọn đơn giản. Nó chỉ biểu diễn một lựa chọn, nên không cần truy vấn bản ghi.
2. Lưu thông tin các bài gần đây trong cơ sở dữ liệu cục bộ, vì đây là danh sách có nhiều mục và có thể cần sắp xếp hoặc cập nhật từng mục.
3. Khi vào màn hình, đọc dữ liệu cục bộ trước để hiển thị nội dung đã có. Ghi nhận rõ rằng đó là dữ liệu gần nhất trên thiết bị.
4. Nếu mạng khả dụng, tải danh sách mới, cập nhật cơ sở dữ liệu, rồi làm mới giao diện. Nếu mạng không khả dụng, giữ nội dung cũ và cho phép mở bài đã lưu.
5. Nếu người dùng đánh dấu bài đã đọc ngoại tuyến, lưu thay đổi cục bộ với trạng thái chờ đồng bộ. Khi có mạng, gửi trạng thái này lên máy chủ; chỉ sau khi máy chủ xác nhận mới đánh dấu đã đồng bộ.

Lý do tách thiết lập, danh sách và thay đổi chờ gửi là mỗi loại cần cách truy cập khác nhau. Thiết lập là giá trị nhỏ; danh sách cần truy vấn; thay đổi chờ gửi cần theo dõi trạng thái đồng bộ.

## 8. Thực hành

Thiết kế lưu trữ cho ứng dụng danh sách việc cần làm. Ứng dụng có thiết lập nhắc nhở, nhiều công việc, và cho phép đánh dấu hoàn thành khi ngoại tuyến.

- [ ] Chọn nơi lưu cho thiết lập nhắc nhở và giải thích lý do.
- [ ] Chọn nơi lưu danh sách công việc.
- [ ] Nêu những trạng thái cần lưu cho một thay đổi chưa gửi được lên máy chủ.
- [ ] Viết quy tắc giao diện khi có dữ liệu cũ nhưng lần tải mới thất bại.
- [ ] Nêu một tình huống xung đột và cách ứng dụng có thể xử lý.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Thiết lập nhắc nhở là giá trị tùy chọn nhỏ, nên lưu bằng `shared_preferences`.
- Công việc là các bản ghi có cấu trúc, nên dùng cơ sở dữ liệu cục bộ.
- Có thể lưu mã công việc, trạng thái hoàn thành mới, thời điểm thay đổi và cờ chờ đồng bộ. Khi máy chủ xác nhận thì bỏ cờ chờ.
- Hiển thị dữ liệu cũ kèm thông tin rằng chưa làm mới được; giữ nội dung để người dùng tiếp tục xem.
- Nếu một thiết bị đánh dấu hoàn thành còn thiết bị khác sửa tiêu đề, ứng dụng có thể hợp nhất theo trường, yêu cầu chọn bản, hoặc báo xung đột tùy quy tắc sản phẩm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm preferences với cơ sở dữ liệu** — preferences hợp với một số giá trị thiết lập nhỏ; dữ liệu nhiều bản ghi cần truy vấn thường phù hợp với cơ sở dữ liệu.
- **Nhầm cache với dữ liệu chắc chắn mới nhất** — cache là bản sao có thể cũ; cần hiển thị và làm mới theo chính sách.
- **Nhầm ghi cục bộ với đồng bộ thành công** — ghi trên thiết bị chỉ xác nhận dữ liệu ở thiết bị; máy chủ có thể chưa nhận.
- **Nhầm có mạng với đồng bộ không lỗi** — kết nối có thể chập chờn hoặc máy chủ từ chối thay đổi; cần giữ dữ liệu chờ và xử lý phản hồi.

## 10. Giải thích bằng lời của bạn

1. Tôi sẽ lưu thiết lập nào bằng `shared_preferences`, và vì sao?
2. Dữ liệu nào trong ứng dụng của tôi cần cơ sở dữ liệu cục bộ?
3. Cache giúp người dùng điều gì, và giới hạn của nó là gì?
4. Ứng dụng sẽ báo trạng thái nào khi thay đổi đã lưu trên thiết bị nhưng chưa đồng bộ?

## 11. Câu hỏi ôn tập

### Câu 1

Thiết lập bật chế độ tối của ứng dụng thường phù hợp với cách lưu nào?

A. Một giá trị preference theo khóa  
B. Một bảng quan hệ có hàng cho từng pixel  
C. Một tệp ảnh để làm nguồn cấu hình  
D. Một yêu cầu API bắt buộc mỗi lần mở màn hình  

**Đáp án:** A. **Giải thích:** Đây là giá trị thiết lập nhỏ; các lựa chọn còn lại không phù hợp với hình dạng và cách sử dụng dữ liệu.

### Câu 2

Khi nào cơ sở dữ liệu cục bộ thường phù hợp hơn `shared_preferences`?

A. Khi chỉ lưu một cờ bật tắt đơn giản  
B. Khi lưu nhiều bản ghi cần lọc và cập nhật riêng  
C. Khi cần đổi màu một biểu tượng trong một phiên  
D. Khi muốn giữ một chuỗi ngắn làm nhãn tạm  

**Đáp án:** B. **Giải thích:** Cơ sở dữ liệu hỗ trợ làm việc với tập bản ghi có cấu trúc; các giá trị đơn giản thường không cần đến nó.

### Câu 3

Bộ nhớ đệm của danh sách lấy từ API có ý nghĩa gì?

A. Đảm bảo danh sách luôn là bản mới nhất trên máy chủ  
B. Thay thế hoàn toàn nhu cầu làm mới dữ liệu  
C. Giữ bản sao để dùng lại hoặc hiển thị khi mạng không sẵn  
D. Xác nhận máy chủ đã nhận mọi chỉnh sửa ngoại tuyến  

**Đáp án:** C. **Giải thích:** Cache là bản sao hỗ trợ tốc độ và truy cập ngoại tuyến, nhưng có thể cũ và không xác nhận đồng bộ.

### Câu 4

Giả sử người dùng sửa công việc khi thiết bị ngoại tuyến. Ứng dụng muốn gửi thay đổi sau. Những dữ liệu nào hữu ích để lưu cùng thay đổi? (chọn nhiều)

A. Mã bản ghi cần cập nhật  
B. Nội dung hoặc trạng thái mới  
C. Trạng thái chờ đồng bộ  
D. Mật khẩu người dùng ghi thẳng vào preferences  

**Đáp án:** A, B, C. **Giải thích:** Mã, nội dung thay đổi và trạng thái chờ giúp ứng dụng đồng bộ; mật khẩu không liên quan và không nên lưu bằng preferences.

### Câu 5

Đúng hay sai: Nếu thao tác ghi vào bộ nhớ cục bộ thành công thì máy chủ chắc chắn đã nhận dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ghi cục bộ chỉ xác nhận dữ liệu ở thiết bị; gửi và nhận xác nhận từ máy chủ là bước riêng.

### Câu 6

Điều gì nên xảy ra khi ứng dụng có cache cũ nhưng lần tải mới bị lỗi mạng?

A. Xóa cache ngay để tránh người dùng thấy dữ liệu cũ  
B. Hiển thị cache như dữ liệu chắc chắn mới nhất  
C. Giữ cache và làm rõ rằng chưa làm mới thành công  
D. Báo đã đồng bộ thành công để kết thúc trạng thái tải  

**Đáp án:** C. **Giải thích:** Cache vẫn có ích khi ngoại tuyến, nhưng giao diện cần nói rõ dữ liệu chưa được cập nhật.

### Câu 7

Vì sao cần định nghĩa chính sách xung đột cho chỉnh sửa ngoại tuyến?

**Đáp án:** Vì cùng một dữ liệu có thể bị sửa trên nhiều thiết bị trước khi đồng bộ. Ứng dụng cần quy tắc để hợp nhất, chọn phiên bản, hoặc yêu cầu người dùng giải quyết thay vì âm thầm làm mất một thay đổi.

## 12. Tóm tắt kiến thức

- `shared_preferences` phù hợp với các thiết lập nhỏ, đơn giản; không nên dùng làm kho cho dữ liệu cấu trúc lớn hoặc bí mật.
- Cơ sở dữ liệu cục bộ phù hợp với nhiều bản ghi cần truy vấn, lọc và cập nhật riêng.
- Cache giúp dùng lại dữ liệu và hỗ trợ hiển thị khi mất mạng, nhưng có thể cũ.
- Ứng dụng ngoại tuyến cần lưu thay đổi chờ gửi, phản ánh trạng thái chính xác và xử lý lỗi hoặc xung đột.
- Hãy xác định bản chính, thời điểm làm mới và cách xóa dữ liệu cho từng tính năng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Flutter documentation: Data and backend; `shared_preferences` package documentation; tài liệu cơ sở dữ liệu cục bộ trong Flutter.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Trạng thái và dữ liệu](./05-on-tap-trang-thai-va-du-lieu.md) để kết nối quản lý trạng thái, tải dữ liệu mạng và lưu trữ cục bộ thành một quy trình nhất quán.
