---
id: "flutter-dart--24"
title: "Quyền thiết bị và tích hợp nền tảng"
description: "Giải thích cách cấu hình và xin quyền camera, vị trí, thông báo, đồng thời chọn plugin hoặc platform channel phù hợp."
order: 2
duration: 28
difficulty: beginner
language: vi
tags: ["flutter", "dart", "device-permissions", "platform-integration"]
objectives:
  - "Giải thích vòng đời quyền thiết bị và cách xử lý khi người dùng từ chối."
  - "So sánh cấu hình quyền trên Android và iOS cho camera, vị trí và thông báo."
  - "Vận dụng plugin để yêu cầu quyền và xử lý các trạng thái kết quả."
  - "Nhận biết khi nào cần dùng platform channel thay cho plugin."
prerequisites:
  - "Kiểm thử ứng dụng Flutter"
assessment: true
---

# Quyền thiết bị và tích hợp nền tảng
> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách ứng dụng Flutter xin quyền truy cập camera, vị trí và thông báo trên Android, iOS. Bạn sẽ biết cấu hình quyền, xử lý lời từ chối và chọn plugin hay platform channel.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một ứng dụng chỉ nên truy cập camera, vị trí hoặc gửi thông báo khi tính năng cần đến chúng. Hệ điều hành kiểm soát quyền, còn ứng dụng phải khai báo mục đích và phản hồi phù hợp với quyết định của người dùng. Trong Flutter, plugin thường cung cấp giao diện Dart thống nhất để gọi chức năng nền tảng. Bài này nối tiếp [Kiểm thử ứng dụng Flutter](./01-kiem-thu-ung-dung-flutter.md), tập trung vào ranh giới giữa mã Flutter và Android/iOS.

## 2. Mục tiêu học tập
- [ ] Giải thích vòng đời quyền thiết bị và cách xử lý khi người dùng từ chối.
- [ ] So sánh cấu hình quyền trên Android và iOS cho camera, vị trí và thông báo.
- [ ] Vận dụng plugin để yêu cầu quyền và xử lý các trạng thái kết quả.
- [ ] Nhận biết khi nào cần dùng platform channel thay cho plugin.

## 3. Kiến thức cần chuẩn bị
Nên biết widget, `async`/`await`, `Future` và cách ứng dụng gọi dịch vụ ngoài. [Kiểm thử ứng dụng Flutter](./01-kiem-thu-ung-dung-flutter.md) giúp bạn quen với kiểm tra nhiều trạng thái, chẳng hạn cấp quyền, từ chối và lỗi thiết bị. Hãy nhớ rằng quyền là quyết định của hệ điều hành; việc khai báo trong dự án không đồng nghĩa người dùng đã cấp quyền.

## 4. Thử đoán trước
1. Nếu ứng dụng đã khai báo quyền camera nhưng người dùng chưa đồng ý, ứng dụng có thể chụp ảnh không?
2. Khi người dùng từ chối vị trí, màn hình nên hiển thị lỗi hay vẫn cho dùng phần còn lại?
3. Khi nào plugin không đủ và cần viết mã Android hoặc iOS riêng?

## 5. Kiến thức cốt lõi

### 5.1. Quyền thiết bị là thỏa thuận với hệ điều hành
**Permission** (quyền truy cập) là sự cho phép ở cấp hệ điều hành để ứng dụng dùng một tài nguyên nhạy cảm. Camera có thể thu hình ảnh, vị trí có thể tiết lộ nơi ở hoặc di chuyển, thông báo có thể làm gián đoạn người dùng. Vì vậy, ứng dụng cần khai báo quyền đúng nền tảng, giải thích lợi ích đúng lúc và xin quyền trước khi thực hiện tính năng.

**Runtime permission** (quyền lúc chạy) là quyền được hỏi trong quá trình sử dụng ứng dụng, thường qua hộp thoại của hệ điều hành. Một quyền có thể đang được cấp, bị từ chối, bị từ chối vĩnh viễn hoặc chưa được hỏi. Tên và hành vi chính xác phụ thuộc phiên bản hệ điều hành.

```mermaid
flowchart LR
A["Người dùng mở tính năng"] --> B["Kiểm tra trạng thái quyền"]
B --> C["Đã cấp: tiếp tục"]
B --> D["Chưa cấp: giải thích và xin quyền"]
D --> E["Được cấp: tiếp tục"]
D --> F["Từ chối: cung cấp lựa chọn thay thế"]
```

### 5.2. Khai báo Android và iOS
Trên Android, quyền được khai báo trong manifest của ứng dụng. Một số quyền nhạy cảm còn cần yêu cầu lúc chạy; quyền thông báo cũng có thể chịu quy tắc riêng theo phiên bản Android. Trên iOS, các mục mô tả quyền thường đặt trong `Info.plist`. Thiếu lời giải thích phù hợp có thể khiến hệ thống không cho dùng chức năng hoặc từ chối yêu cầu.

| Tính năng | Android | iOS |
|---|---|---|
| Camera | Khai báo quyền camera trong manifest; xin quyền lúc chạy khi nền tảng yêu cầu | Thêm mô tả mục đích camera trong `Info.plist`, rồi yêu cầu quyền |
| Vị trí | Khai báo quyền vị trí phù hợp với mức sử dụng; nền tảng có thể hỏi khi chạy | Thêm mô tả mục đích vị trí; chọn phạm vi phù hợp như khi dùng ứng dụng |
| Thông báo | Khai báo và xin quyền theo yêu cầu phiên bản Android | Yêu cầu người dùng cho phép thông báo qua API phù hợp |

Tên khóa cấu hình và yêu cầu cụ thể có thể thay đổi theo phiên bản hệ điều hành hoặc plugin. Hãy làm theo hướng dẫn của phiên bản plugin đang cài, không sao chép cấu hình cũ một cách máy móc.

### 5.3. Xin quyền đúng thời điểm
**Just-in-time permission** (xin quyền đúng lúc cần) nghĩa là chỉ hỏi khi người dùng bắt đầu tính năng cần quyền. Ví dụ, khi nhấn “Quét mã”, ứng dụng mới giải thích cần camera. Cách này giúp người dùng hiểu lý do và tránh yêu cầu quyền không liên quan ngay lúc khởi động.

Một plugin quyền hoặc plugin tính năng thường cung cấp phương thức kiểm tra, yêu cầu quyền và đọc trạng thái. Tên API khác nhau giữa các plugin. Mẫu logic Dart dưới đây minh họa trình tự, không phụ thuộc một package cụ thể:

```dart
Future<void> openCameraFeature() async {
  final status = await cameraPermissionStatus();
  if (status.isGranted) {
    await startCamera();
    return;
  }

  final result = await requestCameraPermission();
  if (result.isGranted) {
    await startCamera();
  } else {
    showCameraUnavailableMessage();
  }
}
```

### 5.4. Từ chối quyền không phải lỗi bất ngờ
Ứng dụng cần phân biệt từ chối tạm thời, từ chối lặp lại hoặc trạng thái không thể hỏi tiếp, và quyền đã cấp. Không được giả định rằng gọi hàm yêu cầu sẽ luôn mở hộp thoại. Khi không thể hỏi lại, có thể hướng dẫn người dùng tự thay đổi quyền trong phần cài đặt hệ thống, nhưng chỉ mở trang cài đặt sau hành động rõ ràng của họ.

Thiết kế một đường đi thay thế. Người dùng từ chối camera vẫn có thể nhập nội dung thủ công; người từ chối vị trí có thể chọn địa điểm; người tắt thông báo vẫn sử dụng ứng dụng và xem cập nhật khi mở lại. Không lặp hộp thoại liên tục và không khóa toàn bộ ứng dụng nếu tính năng đó không thiết yếu.

### 5.5. Plugin và platform channel
**Plugin** (gói tích hợp nền tảng) đóng gói mã Dart cùng phần Android/iOS cần thiết, giúp dùng một API quen thuộc từ Flutter. Ưu tiên plugin được duy trì, hỗ trợ nền tảng mục tiêu và có hướng dẫn cấu hình rõ ràng.

**Platform channel** (kênh giao tiếp nền tảng) là cơ chế để mã Dart gửi thông điệp tới mã native Android hoặc iOS và nhận kết quả. Dùng khi cần API nền tảng chưa được plugin hiện có hỗ trợ, tích hợp một SDK riêng, hoặc điều khiển hành vi đặc thù mà plugin không phơi bày. Đây là trách nhiệm bổ sung: phải xử lý kiểu dữ liệu, lỗi, vòng đời, và kiểm thử riêng trên nền tảng.

| Lựa chọn | Phù hợp khi | Cần lưu ý |
|---|---|---|
| Plugin có sẵn | Tính năng phổ biến như camera, vị trí, thông báo | Kiểm tra cấu hình, phiên bản và quyền nền tảng |
| Platform channel | API native đặc thù chưa có plugin phù hợp | Cần mã Dart và mã native, cùng quy ước trao đổi rõ |
| Mã native trực tiếp | Tính năng thuộc ứng dụng Android/iOS ngoài phần Flutter | Khó chia sẻ hành vi giữa hai nền tảng |

## 6. Giải thích chi tiết

### Camera
Camera cần được xin khi người dùng chọn chức năng chụp hoặc quét. Ngoài quyền, ứng dụng còn phải xử lý thiết bị không có camera khả dụng, lỗi khởi tạo và người dùng rời màn hình. Tránh mở camera trước khi kiểm tra quyền. Khi từ chối, giữ giao diện ổn định và chỉ giải thích tính năng nào bị giới hạn.

### Vị trí
**Location permission** (quyền vị trí) có thể giới hạn theo thời điểm và độ chính xác. Nếu chỉ cần vị trí khi người dùng đang dùng màn hình, không yêu cầu quyền chạy nền. Thu thập ít dữ liệu nhất đủ cho tính năng và giải thích rõ ứng dụng sẽ dùng vị trí để làm gì. Không coi vị trí cuối cùng đọc được là vị trí hiện tại nếu dữ liệu có thể cũ.

### Thông báo
Quyền thông báo khác với quyền camera ở chỗ ứng dụng có thể hoạt động tốt dù người dùng không cho gửi thông báo. Hãy xin quyền khi người dùng bật nhắc việc hoặc theo dõi cập nhật, thay vì hỏi ngay khi mở ứng dụng. Việc được cấp quyền gửi thông báo cũng không đảm bảo người dùng sẽ nhìn thấy từng thông báo; cài đặt thiết bị, chế độ tập trung và cấu hình kênh thông báo có thể ảnh hưởng.

> [!TIP] Giải thích trước
> Trước hộp thoại hệ thống, nói ngắn gọn tính năng nào cần quyền và điều gì xảy ra nếu người dùng bỏ qua. Lời giải thích phải khớp với hành vi thật của ứng dụng.

> [!WARNING] Không giả định quyền
> Mỗi lần vào tính năng, hãy dựa trên trạng thái quyền hiện tại. Người dùng có thể đổi quyền trong cài đặt sau lần sử dụng trước.

> [!NOTE] Kiểm thử nền tảng
> Kiểm tra ít nhất nhánh đã cấp và bị từ chối trên thiết bị hoặc trình giả lập phù hợp. API quyền và hộp thoại có thể khác giữa Android và iOS, cũng như giữa các phiên bản hệ điều hành.

Một nguyên tắc hữu ích là tách ba việc: kiểm tra quyền, thực hiện tác vụ và trình bày trạng thái. Nhờ vậy, giao diện không nhầm lỗi quyền với lỗi camera, lỗi mạng hoặc lỗi dữ liệu. Kết quả của plugin có thể là trạng thái quyền, còn tác vụ vẫn có thể thất bại sau khi quyền được cấp.

## 7. Ví dụ minh họa
Giả sử ứng dụng ghi chú có chức năng đính kèm ảnh chụp. Người dùng từ chối camera lần đầu, nhưng vẫn muốn ghi chú bằng văn bản.

1. Khi người dùng nhấn “Chụp ảnh”, ứng dụng kiểm tra trạng thái camera. Lý do: quyền có thể đã thay đổi trong phần cài đặt.
2. Nếu chưa cấp, ứng dụng giải thích ảnh sẽ được đính kèm vào ghi chú rồi mới gọi yêu cầu quyền. Lý do: người dùng hiểu yêu cầu gắn với hành động họ vừa chọn.
3. Nếu được cấp, ứng dụng khởi tạo camera. Nếu khởi tạo thất bại, hiển thị lỗi tác vụ riêng, không gọi đó là lỗi quyền.
4. Nếu bị từ chối, ứng dụng giữ nguyên ghi chú và cho tiếp tục nhập văn bản. Có thể đưa lựa chọn “Chọn ảnh có sẵn” nếu tính năng đó được hỗ trợ.
5. Nếu hệ điều hành không cho hỏi lại, giải thích cách bật quyền trong cài đặt và chỉ mở cài đặt khi người dùng chọn nút tương ứng.

Luồng này tôn trọng quyết định người dùng và cô lập vấn đề vào đúng tính năng.

## 8. Thực hành
Tự thiết kế luồng xin quyền vị trí cho màn hình hiển thị địa điểm gần người dùng. Chưa cần cài plugin cụ thể; hãy viết các trạng thái và phản hồi giao diện.

- [ ] Nêu thời điểm phù hợp để giải thích và xin quyền.
- [ ] Ghi phản hồi khi quyền đã cấp.
- [ ] Ghi phản hồi khi người dùng từ chối.
- [ ] Ghi đường đi thay thế để tìm địa điểm thủ công.
- [ ] Nêu cấu hình cần kiểm tra trên Android và iOS.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Khi người dùng chọn “Tìm gần tôi”, giải thích rằng ứng dụng dùng vị trí để sắp xếp địa điểm gần nhất, sau đó kiểm tra và yêu cầu quyền bằng plugin phù hợp. Nếu được cấp, đọc vị trí rồi tải hoặc lọc địa điểm; nếu lỗi đọc vị trí, báo lỗi riêng và cho thử lại. Nếu bị từ chối, giữ màn hình hoạt động và cho nhập tên khu vực. Android cần khai báo quyền vị trí thích hợp trong manifest và tuân thủ yêu cầu lúc chạy; iOS cần mô tả mục đích trong `Info.plist` và chọn phạm vi phù hợp. Tên cấu hình cụ thể cần khớp phiên bản plugin và hệ điều hành.

</details>

## 9. Những lỗi thường gặp
- **Nhầm khai báo với cấp quyền** — cấu hình manifest hoặc `Info.plist` cho phép hệ điều hành biết mục đích; người dùng vẫn có thể phải đồng ý riêng.
- **Nhầm từ chối quyền với lỗi tác vụ** — nếu quyền được cấp nhưng camera không mở, kiểm tra lỗi khởi tạo hoặc thiết bị.
- **Nhầm plugin với API Flutter lõi** — plugin có thể thêm mã native và yêu cầu cấu hình riêng cho từng nền tảng.
- **Nhầm platform channel với giải pháp mặc định** — chỉ tự làm kênh khi plugin không đáp ứng nhu cầu; nếu không sẽ phải tự duy trì phần native.

## 10. Giải thích bằng lời của bạn
1. Vì sao ứng dụng nên xin quyền đúng lúc người dùng cần tính năng?
2. Bạn sẽ thiết kế lựa chọn thay thế nào khi người dùng từ chối vị trí?
3. Android và iOS khai báo mục đích quyền ở đâu, theo cách khái quát?
4. Một tình huống nào khiến bạn cân nhắc platform channel?

## 11. Câu hỏi ôn tập

### Câu 1
Ứng dụng cần mở camera sau khi người dùng nhấn nút chụp. Việc nào nên làm trước khi khởi tạo camera?

A. Kiểm tra trạng thái quyền và xin quyền nếu cần  
B. Khởi tạo camera rồi mới kiểm tra quyền  
C. Xin quyền vị trí để xác nhận thiết bị  
D. Yêu cầu người dùng khởi động lại ứng dụng  

**Đáp án:** A. **Giải thích:** Cần kiểm tra quyền hiện tại trước khi dùng camera. Các lựa chọn khác không giải quyết đúng yêu cầu quyền camera.

### Câu 2
Cách nào mô tả đúng vai trò của khai báo quyền trong cấu hình nền tảng?

A. Tự động cấp quyền cho ứng dụng khi cài đặt  
B. Khai báo tài nguyên ứng dụng cần; người dùng vẫn có thể cần đồng ý  
C. Thay thế hoàn toàn việc kiểm tra trạng thái lúc chạy  
D. Cho phép ứng dụng bỏ qua lựa chọn của người dùng  

**Đáp án:** B. **Giải thích:** Khai báo là một phần cấu hình, không phải sự đồng ý của người dùng. Vì vậy vẫn cần xử lý trạng thái quyền.

### Câu 3
Khi người dùng từ chối quyền vị trí, cách xử lý nào phù hợp nhất?

A. Đóng toàn bộ ứng dụng để tránh trạng thái thiếu dữ liệu  
B. Hỏi lại liên tục cho đến khi người dùng chấp nhận  
C. Cho nhập địa điểm thủ công và giải thích giới hạn tính năng  
D. Dùng camera thay thế để suy ra vị trí  

**Đáp án:** C. **Giải thích:** Đường đi thay thế giúp người dùng tiếp tục dùng phần không cần vị trí. Các phương án khác gây gián đoạn hoặc không liên quan.

### Câu 4
Khi nào platform channel là lựa chọn hợp lý? (chọn nhiều)

A. Muốn tạo mọi nút giao diện Flutter  
B. Cần một API native đặc thù chưa có plugin phù hợp  
C. Muốn bỏ qua khai báo quyền trên hệ điều hành  
D. Cần tích hợp SDK nền tảng riêng và plugin hiện có không đáp ứng  

**Đáp án:** B, D. **Giải thích:** Platform channel kết nối mã Dart với API native khi cần tích hợp đặc thù. Nó không thay thế giao diện thông thường hay cơ chế quyền.

### Câu 5
Đúng hay sai: Nếu ứng dụng được cấp quyền thông báo, mọi thông báo gửi đi chắc chắn sẽ xuất hiện ngay trên màn hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Quyền gửi thông báo không bảo đảm người dùng nhìn thấy từng thông báo; cài đặt thiết bị và cấu hình khác có thể ảnh hưởng.

### Câu 6
Giả sử người dùng từ chối camera nhưng vẫn muốn ghi chú văn bản. Ứng dụng nên làm gì?

A. Chặn toàn bộ màn hình ghi chú  
B. Tự gọi yêu cầu quyền ở mỗi lần nhập ký tự  
C. Tiếp tục cho ghi văn bản và giải thích phần đính kèm ảnh bị giới hạn  
D. Báo rằng dữ liệu ghi chú đã mất  

**Đáp án:** C. **Giải thích:** Chỉ tính năng cần camera bị giới hạn; ghi chú văn bản vẫn có thể hoạt động bình thường.

### Câu 7
Nêu hai việc cần làm khi bổ sung quyền camera cho ứng dụng Flutter chạy trên Android và iOS. **Đáp án:** Khai báo quyền và mục đích sử dụng đúng cấu hình của từng nền tảng, sau đó kiểm tra trạng thái và xin quyền lúc chạy khi cần. Ứng dụng cũng cần xử lý nhánh người dùng từ chối.

## 12. Tóm tắt kiến thức
- Quyền thiết bị do hệ điều hành kiểm soát; khai báo không đồng nghĩa đã được cấp.
- Xin quyền đúng lúc, giải thích mục đích cụ thể và tôn trọng quyết định từ chối.
- Android và iOS có cấu hình riêng; luôn đối chiếu với phiên bản hệ điều hành và plugin.
- Plugin giúp dùng API nền tảng qua Dart; platform channel dành cho tích hợp native đặc thù.
- Tách trạng thái quyền khỏi lỗi thực hiện tác vụ để phản hồi chính xác.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart
- Flutter: Platform integration
- Android: Request app permissions
- Apple: Requesting authorization to use protected resources

## 14. Bài học tiếp theo
Tiếp tục với [Gỡ lỗi, hiệu năng và khả năng tiếp cận](./03-go-loi-hieu-nang-va-kha-nang-tiep-can.md) để hoàn thiện cách ứng dụng phản hồi ổn định, dễ dùng trên nhiều thiết bị.
