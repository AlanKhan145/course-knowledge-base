---
id: "flutter-dart--23"
title: "Kiểm thử ứng dụng Flutter"
description: "Bạn sẽ phân biệt và viết được kiểm thử Dart, giao diện Flutter và luồng người dùng, đồng thời đọc lỗi để sửa đúng nguyên nhân."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "kiem-thu", "chat-luong"]
objectives:
  - "Giải thích vai trò của kiểm thử đơn vị, kiểm thử widget và kiểm thử tích hợp."
  - "So sánh phạm vi và cách dùng ba cấp độ kiểm thử trong Flutter."
  - "Vận dụng mock để cô lập phụ thuộc và tổ chức các tệp kiểm thử."
  - "Đọc kết quả thất bại để xác định nguyên nhân và hướng sửa phù hợp."
prerequisites:
  - "Ôn tập: Trạng thái và dữ liệu"
assessment: true
---

# Kiểm thử ứng dụng Flutter

> [!SUMMARY] Tóm tắt nhanh
> Kiểm thử giúp phát hiện hành vi sai trước khi người dùng gặp phải, từ phép tính Dart nhỏ đến luồng thao tác hoàn chỉnh. Bài này hướng dẫn chọn đúng cấp độ kiểm thử, cô lập phụ thuộc và lần theo thông báo thất bại.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một ứng dụng có thể biên dịch thành công nhưng vẫn tính sai dữ liệu, hiển thị trạng thái không phù hợp hoặc khiến người dùng mắc kẹt giữa các màn hình. Kiểm thử biến kỳ vọng về hành vi thành các bước có thể chạy lại. Flutter hỗ trợ kiểm thử logic Dart, giao diện widget và các luồng tích hợp có mức độ bao phủ khác nhau. Bài này thuộc phần hoàn thiện ứng dụng, sau khi bạn đã học trạng thái và dữ liệu, và trước phần tích hợp thiết bị.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của kiểm thử đơn vị, kiểm thử widget và kiểm thử tích hợp.
- [ ] So sánh phạm vi và cách dùng ba cấp độ kiểm thử trong Flutter.
- [ ] Vận dụng mock để cô lập phụ thuộc và tổ chức các tệp kiểm thử.
- [ ] Đọc kết quả thất bại để xác định nguyên nhân và hướng sửa phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Ôn tập: Trạng thái và dữ liệu](../04-trang-thai-va-du-lieu/05-on-tap-trang-thai-va-du-lieu.md). Hai ý cần nhớ là hàm nên có đầu vào và kết quả rõ ràng, còn giao diện thường thay đổi theo trạng thái dữ liệu. Những đặc điểm này giúp ta xác định điều gì cần kiểm tra và ở lớp nào.

## 4. Thử đoán trước

1. Nếu một hàm tính tổng tiền sai khi có giảm giá, cần kiểm thử cả ứng dụng hay có thể kiểm tra riêng logic?
2. Làm sao kiểm tra rằng sau khi nhấn nút, màn hình hiện thông báo thành công?
3. Nếu API thật chập chờn, kiểm thử có nên phụ thuộc vào kết nối mạng đó không?

## 5. Kiến thức cốt lõi

### 5.1. Ba cấp độ kiểm thử

**Unit test** (kiểm thử đơn vị) kiểm tra một đơn vị logic nhỏ, chẳng hạn hàm hoặc lớp Dart. **Widget test** (kiểm thử widget) dựng widget trong môi trường kiểm thử Flutter để xác nhận giao diện và tương tác. **Integration test** (kiểm thử tích hợp) chạy ứng dụng hoặc phần lớn ứng dụng để kiểm tra nhiều thành phần phối hợp trong một luồng người dùng.

| Cấp độ | Phạm vi | Ví dụ phù hợp | Đặc điểm |
|---|---|---|---|
| Unit test | Hàm hoặc lớp riêng | Tính tổng sau giảm giá | Nhanh, dễ cô lập logic |
| Widget test | Một widget hoặc màn hình | Nhập nội dung rồi bấm lưu | Kiểm tra render và tương tác |
| Integration test | Luồng qua nhiều thành phần | Mở danh sách, thêm mục, xác nhận mục xuất hiện | Gần hành vi sử dụng thật hơn, cần nhiều thiết lập hơn |

Không phải lỗi nào cũng cần kiểm tra ở cả ba lớp. Một hàm thuần Dart có thể được xác minh trực tiếp; một luồng chỉ lộ lỗi khi điều hướng và lưu dữ liệu cùng hoạt động thì cần kiểm thử tích hợp.

### 5.2. Kiểm tra logic Dart

Một kiểm thử tốt nêu rõ điều kiện, hành động và kết quả mong đợi. Với thư viện `flutter_test`, các hàm `group` và `test` giúp gom trường hợp; `expect` so sánh kết quả thực tế với matcher như `equals`.

```dart
import 'package:flutter_test/flutter_test.dart';

double totalAfterDiscount(double total, double discount) {
  return total - discount;
}

void main() {
  group('totalAfterDiscount', () {
    test('trừ khoản giảm khỏi tổng', () {
      expect(totalAfterDiscount(100, 15), equals(85));
    });
  });
}
```

Phép tính $100 - 15 = 85$ là tính tay để minh họa kỳ vọng. Trong dự án thực tế, cần xét các trường hợp biên có ý nghĩa như mức giảm bằng không hoặc dữ liệu không hợp lệ, dựa trên quy tắc của ứng dụng.

### 5.3. Kiểm tra giao diện widget

Widget test dùng `testWidgets` cùng `WidgetTester`. Có thể dựng widget với `pumpWidget`, tìm phần tử bằng `find.text` hoặc `find.byKey`, mô phỏng thao tác bằng `tap` và cập nhật khung hình bằng `pump` hoặc `pumpAndSettle`. Sau đó dùng `expect` để xác nhận giao diện.

Ví dụ, với nút lưu, hãy kiểm tra trạng thái ban đầu, nhấn nút, rồi kiểm tra phản hồi hiển thị. Tách phần dựng giao diện khỏi phụ thuộc dữ liệu thật sẽ giúp kiểm thử ổn định và tập trung đúng hành vi.

### 5.4. Kiểm tra luồng tích hợp

Kiểm thử tích hợp phù hợp khi muốn quan sát nhiều phần cùng phối hợp: người dùng mở màn hình, nhập dữ liệu, gửi biểu mẫu và thấy kết quả. Tệp thường nằm trong thư mục `integration_test/`; dự án cần khai báo phụ thuộc kiểm thử tương ứng. Chạy thử trên thiết bị hoặc trình mô phỏng giúp phát hiện vấn đề mà một widget riêng lẻ không thể bộc lộ, chẳng hạn cấu hình điều hướng hoặc tương tác giữa các lớp.

### 5.5. Mock và ranh giới phụ thuộc

**Mock** (đối tượng giả lập) là một thay thế kiểm soát được cho phụ thuộc như kho dữ liệu hoặc dịch vụ mạng. Trong một unit test, ta có thể dùng fake repository trả về dữ liệu định trước để kiểm tra bộ điều khiển mà không gọi máy chủ thật. Mock cũng có thể giúp xác nhận một phương thức được gọi với đối số mong đợi.

```dart
abstract class TaskRepository {
  Future<List<String>> loadTasks();
}

class FakeTaskRepository implements TaskRepository {
  @override
  Future<List<String>> loadTasks() async => ['Đọc tài liệu'];
}
```

Đây là fake tối giản, không dùng thư viện mock. Trong kiểm thử, truyền `FakeTaskRepository` vào lớp cần kiểm tra. Nhờ vậy kết quả không phụ thuộc mạng, tài khoản hay trạng thái máy chủ. Mock không thay thế kiểm thử tích hợp hoàn toàn: luồng cần xác minh kết nối giữa các thành phần vẫn phải được thử với cấu hình phù hợp.

### 5.6. Tổ chức và chạy test

Thông thường, tệp unit và widget test đặt trong thư mục `test/`, tên kết thúc bằng `_test.dart`, phản ánh cấu trúc mã trong `lib/`. Ví dụ, `lib/cart/total.dart` có thể đi cùng `test/cart/total_test.dart`. Tệp tích hợp đặt trong `integration_test/`. Cách sắp xếp nhất quán giúp tìm test gần phần mã cần kiểm tra.

Chạy `flutter test` để thực thi test trong `test/`. Khi cần, chạy một tệp cụ thể bằng cách truyền đường dẫn tệp cho lệnh. Kiểm thử tích hợp có quy trình chạy riêng tùy thiết lập dự án và thiết bị. Sau khi sửa lỗi, hãy chạy lại test liên quan; trước khi hoàn tất thay đổi lớn, chạy bộ test phù hợp để phát hiện hồi quy.

## 6. Giải thích chi tiết

Kiểm thử không chứng minh ứng dụng không thể có lỗi. Nó kiểm tra các hành vi đã được mô tả, trên những điều kiện cụ thể. Nếu quy tắc nghiệp vụ chưa rõ, test có thể đóng băng một giả định sai. Vì vậy, trước khi viết test, xác định đầu vào, kết quả mong đợi và trường hợp cần bảo vệ.

Một cách chọn cấp độ là bắt đầu ở phạm vi nhỏ nhất có thể tái hiện hành vi. Logic tính toán thường nên có unit test vì chạy nhanh và chỉ ra lỗi sát vị trí. Widget test phù hợp với trạng thái hiển thị, điều khiển và phản hồi của giao diện. Integration test dùng khi rủi ro nằm ở sự phối hợp của nhiều lớp. Các cấp độ bổ sung cho nhau.

> [!TIP] Chọn phạm vi
> Nếu test cần khởi động nhiều màn hình chỉ để kiểm tra một phép tính, hãy tách phép tính thành hàm hoặc lớp có thể kiểm tra độc lập. Giữ integration test cho hành vi thực sự đi qua nhiều thành phần.

Khi test thất bại, đừng vội sửa dòng cuối cùng được nhắc tới. Đọc tên test để biết kỳ vọng, đọc phần expected và actual để thấy chênh lệch, rồi xem stack trace để tìm vị trí phát sinh. Nếu lỗi là timeout hoặc phần tử không được tìm thấy, kiểm tra bước dựng widget và thời điểm cập nhật khung hình. Nếu test đợi dữ liệu giả nhưng nhận dữ liệu rỗng, kiểm tra fake hoặc stub đã được truyền vào đúng đối tượng chưa.

> [!WARNING] Kết quả mong đợi
> Đừng sửa kỳ vọng của test chỉ để làm cho test xanh. Trước hết xác nhận hành vi mong muốn theo yêu cầu ứng dụng; nếu mã hiện tại sai thì sửa mã, nếu test mô tả sai quy tắc thì sửa test và nêu rõ lý do.

Test có thể mong manh nếu phụ thuộc vào chi tiết trình bày không quan trọng, chẳng hạn cấu trúc widget sâu thay đổi nhưng hành vi vẫn đúng. Ưu tiên kiểm tra văn bản, trạng thái, callback hoặc khóa kiểm thử ổn định. Đồng thời tránh mock mọi thứ: nếu lớp nào cũng bị thay thế, test có thể không còn xác nhận sự phối hợp thật giữa các phần.

## 7. Ví dụ minh họa

Giả sử ứng dụng danh sách việc cần làm cho phép thêm một mục. Ta muốn kiểm tra rằng giao diện nhận dữ liệu và hiển thị mục mới, nhưng không muốn test phụ thuộc vào API thật.

1. **Xác định hành vi.** Người dùng nhập “Đọc tài liệu”, nhấn nút thêm và nhìn thấy nội dung đó trong danh sách. Đây là kỳ vọng của luồng.
2. **Kiểm tra logic riêng.** Nếu lớp xử lý chuẩn hóa văn bản hoặc từ chối nội dung rỗng, viết unit test cho quy tắc đó. Như vậy lỗi quy tắc được phát hiện mà không cần dựng giao diện.
3. **Kiểm tra widget.** Dựng màn hình với repository giả, nhập văn bản vào trường, nhấn nút rồi xác nhận danh sách có phần tử. Dùng `pumpAndSettle` khi giao diện cần hoàn tất cập nhật bất đồng bộ trước khi kiểm tra.
4. **Kiểm tra tích hợp khi cần.** Nếu cần xác nhận điều hướng, kho dữ liệu và màn hình cùng hoạt động, viết một integration test chạy toàn luồng với môi trường kiểm soát được.
5. **Đọc thất bại.** Nếu test báo không tìm thấy “Đọc tài liệu”, kiểm tra trước xem thao tác nhập và nhấn đã xảy ra chưa, sau đó xác nhận dữ liệu giả có trả mục đó và widget đã được dựng lại chưa.

Cách chia này cho biết mỗi test trả lời câu hỏi gì: logic có đúng không, giao diện phản hồi đúng không, và các phần phối hợp thành công không.

## 8. Thực hành

Tạo kiểm thử cho chức năng tính tổng giỏ hàng có hàm nhận danh sách giá và trả tổng. Sau đó phác thảo test widget cho nút “Xóa giỏ” và mô tả một luồng tích hợp từ màn hình giỏ hàng đến trạng thái rỗng. Không cần cài thư viện mock; có thể dùng fake tự viết.

- [ ] Viết ít nhất một unit test cho danh sách có hai mức giá.
- [ ] Nêu một trường hợp biên có ý nghĩa theo quy tắc giỏ hàng bạn chọn.
- [ ] Mô tả thao tác và điều cần quan sát trong widget test.
- [ ] Nêu phụ thuộc nào sẽ được thay bằng fake trong luồng tích hợp.
- [ ] Ghi lại cách bạn sẽ lần theo lỗi nếu kỳ vọng và thực tế khác nhau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm là viết hàm cộng giá rồi kiểm tra danh sách `[20, 35]` cho kết quả `55`, tính tay. Trường hợp biên có thể là danh sách rỗng cho tổng bằng không, nếu đó là quy tắc được chọn. Widget test dựng màn hình với fake cart, nhấn “Xóa giỏ” và xác nhận trạng thái rỗng xuất hiện. Luồng tích hợp có thể bắt đầu ở màn hình giỏ, xóa mục và kiểm tra danh sách trống; fake repository giúp dữ liệu xác định. Khi thất bại, đối chiếu tên test, expected, actual, rồi stack trace và trạng thái fake.

</details>

## 9. Những lỗi thường gặp

- **Nhầm unit test với widget test** — unit test tập trung vào logic đơn vị; widget test cần dựng và tương tác với widget.
- **Nhầm fake với dữ liệu thật** — fake trả hành vi kiểm soát được; nó không xác nhận máy chủ hoặc thiết bị thật.
- **Nhầm test xanh với bảo đảm không có lỗi** — test chỉ xác nhận những hành vi và điều kiện đã được kiểm tra.
- **Nhầm expected với actual** — expected là điều test mong muốn, actual là kết quả mã thực sự tạo ra; so sánh hai phần để định hướng sửa.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả điểm khác nhau giữa unit test, widget test và integration test bằng một ví dụ ứng dụng.
2. Vì sao một fake repository có thể làm test ổn định hơn khi dịch vụ mạng không sẵn sàng?
3. Khi test báo kết quả thực tế khác kỳ vọng, bạn sẽ đọc những phần nào trước?
4. Nêu tình huống mà kiểm thử tích hợp có ích hơn kiểm tra một widget riêng lẻ.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn nên chọn cấp độ nào để kiểm tra riêng hàm Dart tính tổng sau giảm giá?

A. Unit test  
B. Widget test  
C. Integration test  
D. Kiểm tra thủ công trên thiết bị  

**Đáp án:** A. **Giải thích:** Unit test tập trung vào logic của hàm; widget test kiểm tra giao diện, còn integration test bao phủ nhiều thành phần.

### Câu 2

Điều gì phù hợp nhất với widget test?

A. Xác nhận máy chủ bên ngoài đang hoạt động ổn định  
B. Kiểm tra văn bản xuất hiện sau khi người dùng nhấn nút trong widget  
C. Đo thời lượng pin của thiết bị thật  
D. Kiểm tra quy trình phát hành lên cửa hàng ứng dụng  

**Đáp án:** B. **Giải thích:** Widget test dựng giao diện và có thể mô phỏng tương tác; các lựa chọn còn lại nằm ngoài phạm vi của một widget test.

### Câu 3

Giả sử một nhóm muốn kiểm tra luồng mở giỏ hàng, xóa sản phẩm và thấy trạng thái rỗng. Cấp độ nào phù hợp nhất để kiểm tra sự phối hợp của các phần trong luồng?

A. Unit test cho phép cộng  
B. Kiểm tra cú pháp Dart  
C. Integration test  
D. Chỉ kiểm tra màu nút  

**Đáp án:** C. **Giải thích:** Integration test xác nhận nhiều thành phần phối hợp qua luồng người dùng; phép cộng riêng không bao phủ luồng này.

### Câu 4

Vì sao dùng fake repository trong một kiểm thử có thể hữu ích? (chọn nhiều)

A. Fake luôn chứng minh API thật trả dữ liệu đúng  
B. Fake cho phép cung cấp dữ liệu định trước  
C. Fake loại bỏ nhu cầu kiểm tra mọi hành vi giao diện  
D. Fake giúp giảm phụ thuộc vào mạng hoặc trạng thái máy chủ  

**Đáp án:** B, D. **Giải thích:** Fake kiểm soát dữ liệu và giảm phụ thuộc môi trường; nó không xác minh API thật và không thay mọi kiểm thử giao diện.

### Câu 5

Đúng hay sai: Khi một test thất bại, expected là kết quả mã đã tạo ra còn actual là kết quả mà test mong đợi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Expected là kết quả mong đợi; actual là kết quả thực tế được quan sát.

### Câu 6

Trong dự án Flutter, thư mục thường dùng để đặt unit test và widget test có tên nào?

A. `assets/`  
B. `build/`  
C. `integration_test/`  
D. `test/`  

**Đáp án:** D. **Giải thích:** Thư mục `test/` thường chứa unit test và widget test; integration test thường được đặt trong `integration_test/`.

### Câu 7

Nêu cách tiếp cận khi một widget test không tìm thấy phần tử mà nó kỳ vọng sau thao tác nhấn nút.

**Đáp án:** Kiểm tra tên test và phần expected/actual để hiểu kỳ vọng, rồi xác nhận widget đã được dựng, thao tác nhấn đã xảy ra và giao diện đã được cập nhật bằng bước pump phù hợp. Sau đó xem stack trace và dữ liệu fake để tìm nguyên nhân.

## 12. Tóm tắt kiến thức

- Unit test kiểm tra logic Dart nhỏ; widget test kiểm tra giao diện và tương tác; integration test kiểm tra luồng qua nhiều thành phần.
- Dùng `group`, `test`, `testWidgets` và `expect` để diễn đạt hành vi mong đợi.
- Mock hoặc fake giúp cô lập phụ thuộc như dịch vụ mạng và kho dữ liệu.
- Đặt test theo cấu trúc dễ tìm, thường dùng `test/` và `integration_test/`.
- Khi thất bại, đối chiếu expected với actual, rồi lần theo stack trace và điều kiện test.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Flutter testing overview.
- `flutter_test` API.
- Integration testing in Flutter.
- Dart testing concepts.

## 14. Bài học tiếp theo

Đọc [Quyền thiết bị và tích hợp nền tảng](./02-quyen-thiet-bi-va-tich-hop-nen-tang.md) để tìm hiểu cách ứng dụng tương tác với khả năng của thiết bị và nền tảng.
