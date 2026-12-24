---
id: "flutter-dart--09"
title: "Null safety, ngoại lệ và Future"
description: "Nhận diện giá trị có thể null, xử lý ngoại lệ và viết luồng bất đồng bộ an toàn bằng Future, async và await."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "null-safety", "future"]
objectives:
  - "Giải thích kiểu nullable và phân biệt các toán tử ?, ??, ! trong Dart."
  - "Vận dụng try-catch-finally và throw để xử lý ngoại lệ phù hợp."
  - "Mô tả Future và viết hàm async-await có xử lý kết quả lỗi."
  - "Phân tích một luồng bất đồng bộ và chọn cách xử lý lỗi an toàn."
prerequisites:
  - "List, Map, class và mô hình dữ liệu"
assessment: true
---

# Null safety, ngoại lệ và Future

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn biểu diễn rõ dữ liệu có thể vắng mặt, phản ứng khi thao tác thất bại và chờ công việc bất đồng bộ mà không làm ứng dụng xử lý sai luồng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Khi ứng dụng nhận hồ sơ người dùng, một số trường như ảnh đại diện có thể chưa tồn tại. Khi đọc dữ liệu hoặc thực hiện thao tác, lỗi cũng có thể xảy ra; còn yêu cầu mạng thường chưa hoàn tất ngay lúc hàm được gọi. Dart cung cấp null safety để phân biệt dữ liệu bắt buộc và dữ liệu tùy chọn, ngoại lệ để biểu diễn lỗi, cùng Future cho kết quả sẽ có trong tương lai. Đây là bước nối từ mô hình dữ liệu của bài [List, Map, class và mô hình dữ liệu](./02-list-map-class-va-mo-hinh-du-lieu.md) sang cách tổ chức ứng dụng ở bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích kiểu nullable và phân biệt các toán tử `?`, `??`, `!` trong Dart.
- [ ] Vận dụng `try-catch-finally` và `throw` để xử lý ngoại lệ phù hợp.
- [ ] Mô tả `Future` và viết hàm `async-await` có xử lý kết quả lỗi.
- [ ] Phân tích một luồng bất đồng bộ và chọn cách xử lý lỗi an toàn.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ cách khai báo biến, gọi hàm và tạo class. Bài trước giới thiệu `List`, `Map` và mô hình dữ liệu; bài này dùng các kiểu đó trong tình huống dữ liệu có thể thiếu hoặc chưa tải xong. Dart kiểm tra kiểu tĩnh, nên khai báo kiểu giúp phát hiện nhiều cách dùng không hợp lệ trước khi chạy.

## 4. Thử đoán trước

1. Nếu `String` không cho phép null, khai báo nào thể hiện tên có thể chưa biết?
2. Nếu thao tác đọc dữ liệu thất bại, có nên trả về một chuỗi giả làm dữ liệu không?
3. Khi hàm trả về `Future`, việc gọi hàm có đồng nghĩa kết quả đã sẵn sàng không?

## 5. Kiến thức cốt lõi

### 5.1. Kiểu nullable và null safety

**Null safety** (an toàn null) là cơ chế kiểu của Dart giúp phân biệt giá trị chắc chắn tồn tại với giá trị có thể vắng mặt. Kiểu `String` là không nullable: biến phải chứa chuỗi. Kiểu `String?` là nullable: biến có thể chứa chuỗi hoặc `null`.

```dart
String displayName = 'Lan';
String? nickname;

void greet(String? name) {
  print(name ?? 'Bạn');
}
```

Với `nickname`, Dart yêu cầu kiểm tra trước khi gọi thao tác chỉ dành cho chuỗi. Một trường tùy chọn trong mô hình có thể khai báo `String? avatarUrl`; trường bắt buộc như mã định danh thường dùng kiểu không nullable và được khởi tạo đúng quy tắc.

### 5.2. Dùng `?`, `??` và `!` đúng chỗ

Các ký hiệu trông gần nhau nhưng nhiệm vụ khác nhau.

| Cách viết | Ý nghĩa | Ví dụ phù hợp |
|---|---|---|
| `value?` trong truy cập chuỗi thao tác như `user?.name` | Chỉ truy cập tiếp nếu đối tượng khác null; nếu null, biểu thức trả null | `final name = user?.name;` |
| `a ?? b` | Dùng `b` khi `a` là null | `final label = nickname ?? 'Khách';` |
| `value!` | Khẳng định với Dart rằng giá trị không null; nếu thực tế null, lỗi xảy ra khi chạy | Chỉ dùng sau khi đã bảo đảm bất biến đó |

Toán tử `!` không kiểm tra an toàn thay bạn. Nó chỉ tắt cảnh báo tại vị trí đó. Thường nên dùng kiểm tra `if (value != null)` hoặc chọn giá trị mặc định với `??`.

### 5.3. Ngoại lệ và vùng xử lý lỗi

**Exception** (ngoại lệ) là tín hiệu cho biết thao tác không thể hoàn tất theo đường đi bình thường. `try` bao quanh đoạn có thể thất bại; `catch` nhận ngoại lệ để ghi nhận hoặc chuyển thành phản hồi phù hợp; `finally` chạy sau đó dù thành công hay có ngoại lệ, thường dùng để dọn tài nguyên.

```dart
try {
  final count = int.parse('không phải số');
  print(count);
} on FormatException {
  print('Giá trị không đúng định dạng số');
} catch (error) {
  print('Lỗi khác: $error');
} finally {
  print('Kết thúc thao tác');
}
```

`on` chọn loại ngoại lệ cụ thể; `catch` bắt đối tượng lỗi và có thể kèm stack trace. Bắt loại cụ thể giúp không che khuất lỗi không liên quan.

### 5.4. Ném ngoại lệ có chủ đích

Dùng `throw` khi hàm không thể tiếp tục hợp lệ và muốn báo cho bên gọi xử lý. Có thể ném một `Exception` có thông điệp rõ ràng.

```dart
int ageFromInput(String input) {
  final age = int.tryParse(input);
  if (age == null || age < 0) {
    throw FormatException('Tuổi phải là số không âm');
  }
  return age;
}
```

Không nên dùng ngoại lệ để thay thế mọi nhánh điều kiện thông thường. Nếu giá trị thiếu là tình huống dự kiến, kiểu nullable hoặc kết quả biểu diễn rõ ràng thường dễ hiểu hơn.

### 5.5. Future, async và await

**Future** (kết quả trong tương lai) đại diện cho một giá trị hoặc lỗi sẽ hoàn tất sau này. Ví dụ, thao tác đọc tệp hoặc gọi dịch vụ mạng có thể cần chờ. Hàm trả `Future<T>` sẽ hoàn tất với giá trị kiểu `T`, hoặc thất bại bằng ngoại lệ.

**async** đánh dấu hàm bất đồng bộ; **await** chờ một Future bên trong hàm async. Chờ bằng `await` làm phần tiếp theo của hàm chạy sau khi Future hoàn tất, trong khi môi trường ứng dụng vẫn có thể xử lý công việc khác. `await` không biến tác vụ mạng thành đồng bộ toàn ứng dụng.

```mermaid
flowchart TD
    A["Gọi hàm async"] --> B["Nhận Future"]
    B --> C["await chờ hoàn tất"]
    C --> D["Thành công: nhận giá trị"]
    C --> E["Thất bại: nhận ngoại lệ"]
```

### 5.6. Xử lý kết quả lỗi

Một Future có thể hoàn tất thành công hoặc lỗi. Khi dùng `await`, đặt thao tác trong `try-catch` để xử lý ngoại lệ. Chuyển lỗi kỹ thuật thành trạng thái hoặc thông báo phù hợp ở đúng tầng; không giả vờ rằng dữ liệu đã tải thành công.

## 6. Giải thích chi tiết

Nullable hữu ích khi sự vắng mặt là một phần hợp lệ của mô hình. Ví dụ, người dùng mới có thể chưa đặt ảnh. Nếu trường đó là `String?`, người đọc mã biết phải xử lý trường hợp thiếu. Ngược lại, nếu mọi nơi đều dùng nullable cho dữ liệu bắt buộc, mã sẽ phải kiểm tra dư thừa và lỗi dữ liệu dễ bị bỏ qua.

> [!TIP] Ưu tiên kiểm tra rõ
> Dùng `if (value != null)` khi cần nhiều bước xử lý sau kiểm tra. Dùng `??` khi chỉ cần giá trị thay thế ngắn gọn. Cả hai thường dễ rà soát hơn `!`.

Ngoại lệ phù hợp khi một thao tác không thể cung cấp kết quả bình thường, chẳng hạn chuỗi nhập không thể chuyển thành số trong hàm yêu cầu số hợp lệ. `try-catch` nên đặt ở nơi có đủ ngữ cảnh để quyết định: thử lại, hiển thị lỗi, hoặc truyền lỗi lên tầng gọi. Bắt mọi lỗi rồi bỏ qua khiến ứng dụng tưởng rằng thao tác đã thành công.

> [!WARNING] Đừng nuốt lỗi
> Một `catch` rỗng che mất nguyên nhân thất bại. Nếu không thể khắc phục tại chỗ, hãy truyền lỗi tiếp hoặc trả một kết quả lỗi có ý nghĩa.

`finally` hữu ích cho việc luôn cần hoàn tất, như đóng một tài nguyên đã mở. Nó không thay cho xử lý lỗi và không nên chứa logic phụ thuộc vào việc phần `try` đã thành công. Với các API bất đồng bộ, `try-catch` bao quanh `await` bắt được lỗi Future đó; chỉ bắt lỗi khi biết cần làm gì với nó.

Future không phải là dữ liệu đã có. Kiểu trả về `Future<List<String>>` nói rằng danh sách sẽ có sau. Một hàm `async` có thể trả trực tiếp giá trị tương thích với kiểu kết quả; Dart đóng gói nó thành Future. Nếu Future lỗi, `await` ném lỗi tại điểm chờ để `catch` có thể xử lý.

> [!NOTE] Chọn đúng tầng
> Hàm truy cập dữ liệu có thể ném lỗi kỹ thuật. Tầng điều phối ứng dụng thường chuyển lỗi đó thành trạng thái mà giao diện có thể trình bày. Chi tiết xây dựng giao diện tải và lỗi sẽ được học ở các bài về trạng thái và dữ liệu.

## 7. Ví dụ minh họa

Giả sử ứng dụng cần tải tên hiển thị của một hồ sơ. API trả về `String?` vì hồ sơ có thể chưa có tên; thao tác tải cũng có thể thất bại. Ta dùng Future để biểu diễn việc chờ, `await` để lấy kết quả, `??` để chọn tên mặc định và `try-catch` để phân biệt lỗi tải.

```dart
Future<String?> loadDisplayName() async {
  // Giả lập kết quả có thể thiếu; hàm thật có thể đọc từ dịch vụ.
  return null;
}

Future<void> showProfileName() async {
  try {
    final name = await loadDisplayName();
    final label = name ?? 'Người dùng mới';
    print(label);
  } on Exception catch (error) {
    print('Không tải được hồ sơ: $error');
  }
}
```

Các bước:

1. `loadDisplayName` trả `Future<String?>`: khi hoàn tất, kết quả có thể là chuỗi hoặc null.
2. `await` chờ kết quả của Future tại điểm cần dùng.
3. `??` thay null bằng nhãn mặc định. Trường hợp thiếu tên được xem là dữ liệu hợp lệ.
4. Nếu Future hoàn tất bằng lỗi, luồng nhảy tới `catch`; thông báo lỗi khác với nhãn mặc định vì tải thất bại không đồng nghĩa hồ sơ không có tên.

## 8. Thực hành

Viết hàm `formatNickname(String? nickname)` trả về biệt danh nếu có, nếu không trả về `Khách`. Viết thêm hàm `loadCount()` trả `Future<int>` và một hàm async gọi nó, in số đếm khi thành công, bắt `Exception` và in thông báo dễ hiểu khi thất bại. Không dùng `!`.

- [ ] Khai báo tham số nullable.
- [ ] Dùng `??` để chọn giá trị thay thế.
- [ ] Dùng `async` và `await` với Future.
- [ ] Xử lý lỗi bằng `try-catch`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```dart
String formatNickname(String? nickname) {
  return nickname ?? 'Khách';
}

Future<int> loadCount() async {
  return 0;
}

Future<void> printCount() async {
  try {
    final count = await loadCount();
    print('Số mục: $count');
  } on Exception catch (error) {
    print('Không tải được số mục: $error');
  }
}
```

Trong ứng dụng thật, `loadCount` có thể gọi nguồn dữ liệu và ném lỗi. Giá trị trả về trong ví dụ chỉ giúp minh họa kiểu Future.
</details>

## 9. Những lỗi thường gặp

- **Nhầm `String?` với `String`** — `String?` chấp nhận null; `String` thì không. Kiểm tra hoặc cung cấp mặc định trước khi dùng giá trị nullable.
- **Nhầm `!` với kiểm tra null** — `!` khẳng định, không kiểm tra. Nếu chưa bảo đảm giá trị tồn tại, có thể phát sinh lỗi lúc chạy.
- **Nhầm null với lỗi tải** — null có thể là kết quả hợp lệ; ngoại lệ cho biết thao tác không hoàn tất bình thường.
- **Nhầm gọi Future với nhận kết quả** — gọi hàm bất đồng bộ tạo Future; cần `await` hoặc xử lý Future để dùng kết quả.

## 10. Giải thích bằng lời của bạn

1. Viết một câu phân biệt kiểu nullable và không nullable.
2. Nêu khi nào `??` làm mã dễ hiểu hơn `!`.
3. Mô tả vai trò riêng của `try`, `catch` và `finally`.
4. Giải thích Future và điểm mà lỗi của Future được xử lý khi dùng `await`.

## 11. Câu hỏi ôn tập

### Câu 1

Kiểu nào cho phép biến `nickname` chứa chuỗi hoặc `null`?

A. `String?`  
B. `String`  
C. `Future<String>`  
D. `List<String>`  

**Đáp án:** A. **Giải thích:** Dấu `?` sau kiểu tạo kiểu nullable; các kiểu còn lại không biểu diễn trực tiếp chuỗi hoặc null như yêu cầu.

### Câu 2

Toán tử `??` làm gì trong biểu thức `nickname ?? 'Khách'`?

A. Ném ngoại lệ nếu `nickname` là null.  
B. Chọn `'Khách'` khi `nickname` là null.  
C. Chuyển `nickname` thành Future.  
D. Khẳng định `nickname` không null.  

**Đáp án:** B. **Giải thích:** `??` dùng vế phải làm giá trị thay thế khi vế trái null; nó không ném lỗi hay khẳng định không null.

### Câu 3

Trong Dart, `value!` có ý nghĩa gì?

A. Trả một giá trị mặc định khi `value` null.  
B. Bắt lỗi phát sinh từ `value`.  
C. Khẳng định `value` không null tại vị trí đó.  
D. Chờ `value` nếu nó là Future.  

**Đáp án:** C. **Giải thích:** `!` báo với hệ thống kiểu rằng giá trị được xem là không null; nếu thực tế null thì có thể lỗi lúc chạy.

### Câu 4

Một hàm `Future<int>` chưa hoàn tất khi được gọi. Cách hiểu nào đúng?

A. Hàm chắc chắn trả về `0` ngay lập tức.  
B. Future chỉ có thể hoàn tất thành công.  
C. Hàm đồng bộ nhưng được đặt tên khác.  
D. Kết quả số hoặc lỗi sẽ có sau khi Future hoàn tất.  

**Đáp án:** D. **Giải thích:** Future đại diện cho kết quả bất đồng bộ trong tương lai, có thể hoàn tất bằng giá trị hoặc lỗi.

### Câu 5

Chọn các phát biểu đúng về `try-catch-finally` trong Dart (chọn nhiều).

A. `catch` có thể nhận ngoại lệ phát sinh trong `try`.  
B. `finally` chỉ chạy khi `try` thành công.  
C. `on FormatException` có thể giới hạn loại lỗi được bắt.  
D. `finally` thường phù hợp để dọn dẹp cần thực hiện sau thao tác.  

**Đáp án:** A, C, D. **Giải thích:** `catch` nhận lỗi, `on` giới hạn loại lỗi và `finally` chạy sau luồng xử lý; `finally` không chỉ chạy khi thành công.

### Câu 6

Đúng hay sai: `await` chỉ dùng bên trong hàm được đánh dấu `async`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trong cách dùng Dart thông thường, `await` nằm trong thân hàm async để chờ Future.

### Câu 7

Giả sử `loadProfile()` trả `Future<String?>`. Nêu cách phân biệt hồ sơ tải thành công nhưng chưa có tên với trường hợp tải thất bại.

**Đáp án:** Dùng `await` trong `try-catch`, rồi kiểm tra kết quả nullable hoặc dùng `??` cho giá trị thiếu. Nếu thao tác Future ném ngoại lệ, xử lý nhánh `catch` như lỗi tải; không xem lỗi đó là tên bị thiếu.

## 12. Tóm tắt kiến thức

- `T?` cho phép giá trị kiểu `T` hoặc null; `T` không nullable yêu cầu giá trị tồn tại.
- `?.` truy cập có điều kiện, `??` chọn mặc định khi null, còn `!` là lời khẳng định có rủi ro lúc chạy.
- `try-catch` xử lý ngoại lệ; `on` lọc loại lỗi và `finally` phục vụ việc luôn cần hoàn tất.
- `throw` báo rằng thao tác không thể tiếp tục theo đường bình thường.
- `Future<T>` biểu diễn giá trị hoặc lỗi sẽ hoàn tất; `async` và `await` giúp viết luồng chờ dễ đọc.
- Lỗi Future được xử lý tại nơi phù hợp bằng `try-catch` quanh `await` hoặc được truyền tiếp cho tầng gọi.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Dart language tour
- Dart asynchronous programming: futures, async, await
- Dart error handling

## 14. Bài học tiếp theo

Học tiếp [Tổ chức ứng dụng và package](./04-to-chuc-ung-dung-va-package.md) để biết cách đặt mã và phụ thuộc vào cấu trúc dễ bảo trì.
