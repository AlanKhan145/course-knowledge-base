---
id: "flutter-dart--26"
title: "Build, cấu hình và phát hành ứng dụng"
description: "Bạn sẽ biết cách tách cấu hình, tạo và ký bản release, kiểm tra ứng dụng trên thiết bị rồi chuẩn bị phát hành lên cửa hàng."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "build", "release", "phat-hanh"]
objectives:
  - "Giải thích được cách tách cấu hình môi trường và bảo vệ secret trong ứng dụng Flutter."
  - "So sánh được các bước build release cho Android và iOS."
  - "Liệt kê được yêu cầu ký, kiểm tra thiết bị và metadata trước khi phát hành."
  - "Vận dụng được checklist để chuẩn bị một bản phát hành an toàn."
prerequisites:
  - "Gỡ lỗi, hiệu năng và khả năng tiếp cận"
assessment: true
---

# Build, cấu hình và phát hành ứng dụng
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn đưa dự án Flutter từ mã nguồn sang gói cài đặt release có cấu hình và chữ ký phù hợp. Quy trình kiểm tra trước phát hành giúp giảm lỗi cấu hình, rò rỉ thông tin và sự cố khi người dùng cài ứng dụng.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Trong quá trình phát triển, ứng dụng thường chạy với cấu hình thử nghiệm, còn người dùng cần một bản phát hành kết nối đúng dịch vụ thật và có thể phân phối an toàn. Build release vì vậy không chỉ là chạy một lệnh tạo tệp; nhóm phát triển còn phải quản lý cấu hình, ký gói, kiểm tra trên thiết bị và chuẩn bị thông tin cửa hàng. Flutter dùng chung phần lớn mã Dart, nhưng Android và iOS có quy trình đóng gói và ký riêng. Bài này nằm sau phần gỡ lỗi, hiệu năng và khả năng tiếp cận, trước đồ án ứng dụng hoàn chỉnh.

## 2. Mục tiêu học tập
- [ ] Giải thích được cách tách cấu hình môi trường và bảo vệ secret trong ứng dụng Flutter.
- [ ] So sánh được các bước build release cho Android và iOS.
- [ ] Liệt kê được yêu cầu ký, kiểm tra thiết bị và metadata trước khi phát hành.
- [ ] Vận dụng được checklist để chuẩn bị một bản phát hành an toàn.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Gỡ lỗi, hiệu năng và khả năng tiếp cận](./03-go-loi-hieu-nang-va-kha-nang-tiep-can.md). Cần nhớ rằng mã nguồn có thể chạy được trong chế độ debug nhưng chưa chắc đã sẵn sàng phân phối; đồng thời cấu hình nền tảng như quyền truy cập có thể ảnh hưởng hành vi ứng dụng.

## 4. Thử đoán trước
1. Nếu ứng dụng có URL API thử nghiệm và URL API thật, nên chọn URL nào khi build bản phát hành?
2. Vì sao một khóa bí mật nhúng trong ứng dụng vẫn có thể bị lấy ra?
3. Tạo được gói cài đặt có đồng nghĩa ứng dụng đã sẵn sàng đưa lên cửa hàng không?

## 5. Kiến thức cốt lõi

### 5.1. Cấu hình theo môi trường
**Environment configuration** (cấu hình môi trường) là tập giá trị thay đổi theo nơi ứng dụng chạy, chẳng hạn URL dịch vụ, tên hiển thị hoặc cờ bật tính năng. Có thể tổ chức các entry point Dart riêng như `lib/main_dev.dart` và `lib/main_prod.dart`, hoặc truyền giá trị lúc build bằng `--dart-define`. Mục tiêu là khiến lựa chọn môi trường rõ ràng và có thể lặp lại.

```bash
flutter build appbundle --release --dart-define=API_BASE_URL=API_THU_NGHIEM
```

Giá trị minh họa `API_THU_NGHIEM` cần được thay bằng cấu hình phù hợp khi build; đây là cấu hình công khai, không phải secret. Giá trị có thể đọc trong Dart bằng `String.fromEnvironment('API_BASE_URL')`; hãy cung cấp giá trị khi build vì nó được cố định vào ứng dụng.

### 5.2. Secret và giới hạn bảo vệ phía ứng dụng
**Secret** (thông tin bí mật) gồm khóa riêng, mật khẩu, token quản trị hoặc thông tin cho phép quyền truy cập nhạy cảm. Không commit chúng vào kho mã nguồn, không đặt trong tệp cấu hình công khai rồi cho rằng tệp đó được bảo mật, và không nhúng khóa có quyền cao vào ứng dụng di động. Người dùng kiểm soát thiết bị có thể phân tích gói ứng dụng; làm rối mã chỉ tăng công sức chứ không biến dữ liệu nhúng thành bí mật.

Thông tin cấu hình công khai như URL API có thể nằm trong ứng dụng. Quyền truy cập nhạy cảm nên được kiểm soát ở máy chủ: ứng dụng gửi yêu cầu bằng cơ chế xác thực người dùng, còn máy chủ kiểm tra quyền và giữ khóa có đặc quyền. Tệp ký và mật khẩu kho khóa cần được bảo vệ riêng trong hệ thống build, không đưa vào Git.

### 5.3. Chế độ build và loại gói
**Build mode** (chế độ build) quyết định cách Flutter biên dịch ứng dụng. Debug phục vụ phát triển; profile hỗ trợ đo hiệu năng; release dùng để phân phối và tối ưu cho vận hành. Android thường phân phối bằng APK để cài trực tiếp hoặc AAB để tải lên Google Play. iOS tạo archive/IPA thông qua công cụ Apple và phân phối theo quy trình của Apple.

| Nền tảng | Lệnh hoặc bước chính | Kết quả thường dùng | Điều kiện nền tảng |
|---|---|---|---|
| Android | `flutter build appbundle --release` | AAB cho Google Play; APK khi cần cài trực tiếp | Có cấu hình ký release |
| iOS | `flutter build ipa --release` hoặc archive trong Xcode | IPA/đối tượng archive để phân phối | macOS, Xcode và hồ sơ ký phù hợp |

### 5.4. Ký ứng dụng
**Code signing** (ký mã ứng dụng) gắn bản build với danh tính nhà phát hành và giúp nền tảng xác minh gói. Android release thường cần khóa upload hoặc khóa ký được cấu hình trong Gradle; cần sao lưu an toàn và hạn chế quyền truy cập. iOS cần chứng chỉ, hồ sơ cấp phép (provisioning profile) và cấu hình nhóm ứng dụng phù hợp. Chi tiết thao tác phụ thuộc phiên bản công cụ và loại tài khoản phân phối.

### 5.5. Kiểm tra và phát hành
Sau khi build, cài gói release lên thiết bị hoặc kênh kiểm thử phù hợp. Kiểm tra luồng đăng nhập, mạng, quyền thiết bị, thông báo lỗi, khởi động nguội, biểu tượng, tên ứng dụng và hành vi khi mất mạng. **Metadata** (siêu dữ liệu cửa hàng) có thể gồm tên, mô tả, ảnh chụp màn hình, phân loại, thông tin quyền riêng tư và nội dung khai báo. Chuẩn bị metadata chính xác, rà soát chính sách cửa hàng, tải gói lên, kiểm tra bản xem trước/kênh thử nghiệm rồi mới gửi xét duyệt hoặc phát hành.

```mermaid
flowchart LR
A["Chọn môi trường"] --> B["Build release"]
B --> C["Ký gói"]
C --> D["Kiểm tra thiết bị"]
D --> E["Chuẩn bị metadata"]
E --> F["Tải lên và phát hành"]
```

## 6. Giải thích chi tiết
Tách môi trường giảm khả năng bản thử nghiệm vô tình gọi dịch vụ thật hoặc bản thật gọi nhầm máy chủ thử nghiệm. Nên đặt tên cấu hình dễ nhận ra, ghi lại lệnh build dùng trong nhóm và kiểm tra giá trị cấu hình ở đầu quy trình. Cờ tính năng cũng cần được dùng có chủ đích: ẩn một nút trên giao diện không thay thế việc kiểm soát quyền ở máy chủ.

Một secret được truyền bằng `--dart-define` vẫn có thể nằm trong nội dung ứng dụng sau khi biên dịch. Cách truyền này hữu ích cho cấu hình không bí mật, không phải kho lưu trữ khóa bí mật. Nếu lộ khóa, cần thu hồi hoặc xoay vòng ở hệ thống cấp khóa; xóa khỏi mã nguồn hiện tại không loại bỏ bản sao trong lịch sử Git hay gói đã phát hành.

> [!WARNING] Bảo vệ khóa ký
> Mất khóa hoặc để lộ mật khẩu ký có thể làm gián đoạn cập nhật hoặc tạo rủi ro giả mạo bản build. Lưu trữ bản sao theo quy trình an toàn của nhóm, hạn chế người truy cập và không gửi khóa qua kênh công khai.

Android và iOS khác nhau ở hệ sinh thái đóng gói, công cụ ký và cách phân phối. Android có thể build trên nhiều hệ điều hành được Flutter hỗ trợ; build iOS cần macOS cùng Xcode. Cả hai đều cần xem lại định danh ứng dụng, phiên bản, quyền nền tảng và cấu hình release trước khi gửi.

> [!TIP] Kiểm tra bản thật
> Cài đúng artifact release trên thiết bị thật hoặc kênh kiểm thử. Một số lỗi chỉ xuất hiện khi bật tối ưu, dùng cấu hình thật, hoặc chạy với quyền và kết nối của thiết bị người dùng.

Phát hành cửa hàng còn có bước khai báo. Mô tả và ảnh phải khớp với ứng dụng; câu trả lời về dữ liệu và quyền riêng tư phải phản ánh cách ứng dụng thực sự thu thập, dùng và chia sẻ dữ liệu. Quy trình xét duyệt có thể yêu cầu sửa gói hoặc metadata, vì vậy cần giữ khả năng tạo lại bản build từ cùng mã nguồn và cấu hình đã kiểm soát.

## 7. Ví dụ minh họa
Giả sử nhóm xây ứng dụng ghi chú có môi trường thử nghiệm và môi trường thật. Nhóm muốn tránh gửi người kiểm thử tới dữ liệu thật, đồng thời chuẩn bị một bản Android cho cửa hàng.

1. Tạo cấu hình riêng cho URL API thử nghiệm và thật. URL là cấu hình công khai, không phải secret.
2. Khi kiểm thử, build bằng giá trị thử nghiệm. Trước phát hành, dùng lệnh release và giá trị API thật đã được nhóm duyệt.
3. Đảm bảo không đưa token quản trị vào Dart, `--dart-define` hay tệp cấu hình trong gói. Máy chủ xác thực người dùng và kiểm tra quyền.
4. Cấu hình khóa ký release theo hướng dẫn Android của dự án. Lưu khóa và mật khẩu ngoài kho mã nguồn, giới hạn quyền truy cập.
5. Tạo AAB, cài bản release qua kênh phù hợp để thử đăng nhập, tạo ghi chú, đồng bộ và trạng thái mạng.
6. Chuẩn bị tên, mô tả, ảnh chụp, khai báo quyền riêng tư và các nội dung cửa hàng. Đối chiếu chúng với chức năng thực tế rồi tải bản lên kênh thử nghiệm trước khi phát hành.

Lý do của từng bước là tách rủi ro: cấu hình kiểm soát đích kết nối, ký xác nhận nguồn gói, kiểm tra release phát hiện khác biệt so với debug, còn metadata giúp cửa hàng và người dùng hiểu đúng ứng dụng.

## 8. Thực hành
Tạo checklist phát hành cho một ứng dụng Flutter mẫu, gồm Android và iOS. Không cần tạo tài khoản cửa hàng hay công bố ứng dụng.

- [ ] Ghi rõ cấu hình thử nghiệm và cấu hình thật, cùng cách chọn từng cấu hình.
- [ ] Đánh dấu dữ liệu nào là công khai và dữ liệu nào tuyệt đối không được nhúng trong ứng dụng.
- [ ] Ghi lệnh build release Android và iOS, cùng yêu cầu công cụ hoặc hệ điều hành.
- [ ] Nêu nơi lưu khóa ký an toàn và ai được phép truy cập.
- [ ] Liệt kê ít nhất bốn kiểm tra trên artifact release và các metadata cần chuẩn bị.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một checklist hợp lý có thể ghi: dùng URL API thử nghiệm khi kiểm thử và URL thật khi phát hành; chỉ đưa URL/cờ tính năng công khai vào cấu hình; giữ token đặc quyền ở máy chủ. Android dùng `flutter build appbundle --release`, iOS dùng `flutter build ipa --release` trên máy Mac có Xcode và cấu hình ký. Khóa ký được lưu trong kho bí mật có giới hạn truy cập, không commit. Cài bản release để thử đăng nhập, luồng chính, mạng, quyền và khởi động; chuẩn bị tên, mô tả, ảnh, phân loại và khai báo quyền riêng tư chính xác.

</details>

## 9. Những lỗi thường gặp
- **Nhầm cấu hình với secret** — URL API thường là cấu hình công khai; khóa riêng hoặc token đặc quyền cần được giữ ngoài ứng dụng.
- **Nhầm debug với release** — debug hỗ trợ phát triển; phải kiểm tra artifact release vì cấu hình và tối ưu khác nhau.
- **Nhầm build thành phát hành** — có tệp AAB/IPA chưa có nghĩa cửa hàng đã nhận, xét duyệt hoặc công bố ứng dụng.
- **Nhầm che giấu với bảo mật** — đổi tên biến hay làm rối mã không bảo vệ được bí mật đã nhúng khỏi người kiểm soát thiết bị.

## 10. Giải thích bằng lời của bạn
1. Vì sao cần tách cấu hình môi trường trước khi phát hành?
2. Vì sao `--dart-define` không phù hợp để cất khóa bí mật?
3. Android và iOS khác nhau ở những yêu cầu build, ký nào?
4. Bạn sẽ kiểm tra điều gì trước khi gửi gói và metadata lên cửa hàng?

## 11. Câu hỏi ôn tập

### Câu 1
Khi cần truyền URL API khác nhau giữa bản thử nghiệm và bản thật, cách nào phù hợp nhất?

A. Tạo cấu hình build riêng và chọn giá trị tương ứng khi build  
B. Sửa URL bằng tay sau khi đã cài ứng dụng lên thiết bị  
C. Dùng cùng URL nhưng đổi tên biểu tượng cho dễ phân biệt  
D. Đặt cả hai URL trong giao diện để người dùng tự chọn  

**Đáp án:** A. **Giải thích:** Cấu hình build tách môi trường rõ ràng và có thể lặp lại; đổi URL sau cài đặt hoặc đưa lựa chọn kỹ thuật cho người dùng không giải quyết quy trình phát hành.

### Câu 2
Điều nào đúng về secret trong ứng dụng di động?

A. Biến private trong Dart khiến khóa không thể bị đọc từ gói  
B. Máy chủ nên giữ khóa có đặc quyền và kiểm tra quyền của yêu cầu  
C. Mã hóa chuỗi trong mã nguồn là đủ để bảo vệ token quản trị  
D. `--dart-define` tự tạo kho bí mật an toàn trong ứng dụng  

**Đáp án:** B. **Giải thích:** Bí mật có quyền cao cần ở phía máy chủ; gói ứng dụng có thể bị phân tích, nên private, mã hóa đơn giản hoặc `--dart-define` không tạo biên bảo mật.

### Câu 3
Mục đích chính của code signing là gì?

A. Tự động sửa lỗi giao diện trước khi phát hành  
B. Làm cho gói ứng dụng nhỏ hơn  
C. Gắn gói với danh tính nhà phát hành để nền tảng xác minh  
D. Chuyển ứng dụng từ Android sang iOS  

**Đáp án:** C. **Giải thích:** Chữ ký xác nhận danh tính và tính toàn vẹn theo cơ chế nền tảng; nó không tối ưu giao diện, dung lượng hay chuyển đổi nền tảng.

### Câu 4
Bạn chuẩn bị phát hành Android lên Google Play. Chọn các nhận định phù hợp (chọn nhiều).

A. AAB là một định dạng thường dùng để tải lên Google Play  
B. Tạo được AAB đồng nghĩa ứng dụng đã được cửa hàng xét duyệt  
C. Cần cấu hình ký cho bản release  
D. Metadata có thể bỏ qua vì chỉ nội dung mã nguồn được hiển thị  

**Đáp án:** A, C. **Giải thích:** AAB thường dùng để tải lên Play và bản release cần ký; việc tạo gói không thay thế xét duyệt, còn metadata là phần cần chuẩn bị.

### Câu 5
Đúng hay sai: Một ứng dụng chỉ chạy thử trên debug vẫn có thể được xem là đã kiểm tra đầy đủ bản phát hành.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần kiểm tra artifact release vì cấu hình, tối ưu và ký khác với debug; chạy debug không chứng minh bản phát hành hoạt động đúng.

### Câu 6
Điều kiện phù hợp để build ứng dụng iOS bằng quy trình Flutter thông thường là gì?

A. Máy Windows chỉ có Android SDK  
B. Mọi bản build iOS đều chỉ cần trình duyệt web  
C. Máy Mac có Xcode và cấu hình ký phù hợp  
D. Chỉ cần đổi phần mở rộng APK thành IPA  

**Đáp án:** C. **Giải thích:** Quy trình iOS cần công cụ Apple trên macOS và cấu hình ký/phân phối thích hợp; đổi tên tệp không tạo gói iOS.

### Câu 7
Nêu ngắn gọn các bước chính từ khi có mã nguồn đến khi gửi ứng dụng lên cửa hàng.

**Đáp án:** Chọn cấu hình môi trường, tạo bản release, ký gói, cài và kiểm tra artifact trên thiết bị, chuẩn bị metadata chính xác rồi tải lên kênh phù hợp để kiểm tra và phát hành.

## 12. Tóm tắt kiến thức
- Tách cấu hình thử nghiệm và thật để chọn đúng dịch vụ khi build.
- Không nhúng secret đặc quyền vào ứng dụng; máy chủ giữ khóa và kiểm soát quyền.
- Release cần đóng gói và ký theo quy trình riêng của Android hoặc iOS.
- Kiểm tra artifact release trên thiết bị trước khi phát hành.
- Metadata cửa hàng phải đầy đủ và phản ánh đúng chức năng, quyền và dữ liệu ứng dụng.

## 13. Tài liệu tham khảo
- Lập trình ứng dụng di động với Flutter và Dart.
- Flutter documentation: Build and release an Android app.
- Flutter documentation: Build and release an iOS app.
- Android app signing.
- Apple code signing and provisioning.

## 14. Bài học tiếp theo
Tiếp tục với [Đồ án ứng dụng di động hoàn chỉnh](./05-do-an-ung-dung-di-dong-hoan-chinh.md) để vận dụng quy trình build và phát hành trong một sản phẩm Flutter xuyên suốt.
