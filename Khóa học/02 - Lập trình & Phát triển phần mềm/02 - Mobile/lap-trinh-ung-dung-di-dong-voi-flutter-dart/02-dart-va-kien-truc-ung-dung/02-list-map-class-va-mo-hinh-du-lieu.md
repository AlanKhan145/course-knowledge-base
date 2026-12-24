---
id: "flutter-dart--08"
title: "List, Map, class và mô hình dữ liệu"
description: "Tạo và duyệt collection, định nghĩa class và chuyển JSON thành đối tượng Dart."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "collections", "data-model"]
objectives:
  - "Phân biệt và vận dụng List, Set, và Map để lưu trữ dữ liệu."
  - "Khai báo class với thuộc tính, constructor và phương thức phù hợp."
  - "Giải thích vai trò của enum và tổ chức các model dữ liệu."
  - "Chuyển JSON thành đối tượng Dart và tạo JSON từ đối tượng."
prerequisites:
  - "Điều kiện, vòng lặp và hàm trong Dart"
assessment: true
---

# List, Map, class và mô hình dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chọn cấu trúc lưu dữ liệu phù hợp, mô tả dữ liệu bằng class và chuyển dữ liệu trao đổi thành đối tượng Dart để ứng dụng dễ xử lý.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ứng dụng di động thường làm việc với nhiều dữ liệu: danh sách công việc, thông tin người dùng, lựa chọn bộ lọc hoặc dữ liệu nhận từ máy chủ. Nếu biểu diễn mọi thứ bằng biến rời rạc, chương trình nhanh chóng khó đọc và khó sửa. Dart cung cấp các collection như List, Set và Map để nhóm giá trị, cùng class để mô tả một loại đối tượng có cấu trúc. Bài này nối tiếp việc dùng biến, điều kiện, vòng lặp và hàm, đồng thời chuẩn bị cho các bài về null safety, Future và xử lý dữ liệu mạng.

## 2. Mục tiêu học tập

- [ ] Phân biệt và vận dụng List, Set, và Map để lưu trữ dữ liệu.
- [ ] Khai báo class với thuộc tính, constructor và phương thức phù hợp.
- [ ] Giải thích vai trò của enum và tổ chức các model dữ liệu.
- [ ] Chuyển JSON thành đối tượng Dart và tạo JSON từ đối tượng.

## 3. Kiến thức cần chuẩn bị

Đọc [Điều kiện, vòng lặp và hàm trong Dart](./01-dieu-kien-vong-lap-va-ham-trong-dart.md) để ôn cách khai báo biến, gọi hàm và dùng vòng lặp. Hai ý cần nhớ: biến có kiểu giúp Dart kiểm tra loại giá trị; vòng lặp có thể xử lý từng phần tử của một collection.

## 4. Thử đoán trước

1. Nếu danh sách mã màu có thể bị nhập trùng, cấu trúc nào giúp loại trùng tự nhiên?
2. Khi lấy dữ liệu người dùng từ máy chủ, vì sao nên chuyển Map thành một class thay vì truyền Map khắp ứng dụng?
3. Một thuộc tính như trạng thái đơn hàng có nên là chuỗi tùy ý không?

## 5. Kiến thức cốt lõi

### 5.1. List: danh sách có thứ tự

**List** (danh sách) lưu nhiều phần tử theo vị trí. Các phần tử có thể trùng nhau. Chỉ số bắt đầu từ `0`, nên phần tử đầu tiên là `items[0]`. Khai báo kiểu phần tử giúp giới hạn dữ liệu hợp lệ:

```dart
final List<String> tasks = [''Đọc'', ''Ôn tập''];
tasks.add(''Thực hành'');
final firstTask = tasks[0];
```

`add` thêm phần tử vào cuối; có thể duyệt bằng vòng lặp `for (final task in tasks)`. List có độ dài `tasks.length`. Truy cập chỉ số không tồn tại gây lỗi khi chạy, vì vậy hãy kiểm tra độ dài nếu vị trí đến từ đầu vào bên ngoài.

### 5.2. Set và Map: duy nhất hoặc tra theo khóa

**Set** (tập hợp) lưu các phần tử không trùng nhau. Dùng Set khi tính duy nhất là điều quan trọng, chẳng hạn tập nhãn đã chọn. **Map** (ánh xạ) lưu cặp khóa–giá trị; khóa dùng để tra giá trị tương ứng. Khóa không lặp, còn giá trị có thể trùng. Ví dụ, Map có thể ánh xạ mã sản phẩm sang tên.

```dart
final Set<String> selectedTags = {''flutter'', ''dart'', ''dart''};
final Map<String, String> names = {
  ''p01'': ''Sổ tay'',
  ''p02'': ''Bút'',
};
final productName = names[''p01''];
```

| Cấu trúc | Cách truy cập | Phần tử trùng | Ví dụ phù hợp |
|---|---|---|---|
| List | Chỉ số vị trí | Có thể có | Danh sách việc cần làm |
| Set | Kiểm tra thành viên | Không lưu trùng | Nhãn được chọn |
| Map | Khóa | Khóa không trùng | Mã mặt hàng và tên |

### 5.3. Tạo, duyệt và biến đổi collection

Các collection literal dùng dấu `[]` cho List, `{}` với phần tử cho Set, và `{khóa: giá trị}` cho Map. Khi tạo Set rỗng hoặc Map rỗng, ghi rõ kiểu để Dart phân biệt:

```dart
final Set<int> ids = <int>{};
final Map<String, int> counts = <String, int>{};
```

Duyệt List hoặc Set bằng `for-in`. Duyệt Map qua `entries` để nhận cả khóa và giá trị:

```dart
for (final entry in counts.entries) {
  print(''${entry.key}: ${entry.value}'');
}
```

Có thể dùng `map` để biến đổi phần tử và `where` để lọc. Kết quả `map` là iterable; gọi `.toList()` nếu cần một List cụ thể. Hãy chọn cách viết dễ đọc, đặc biệt khi mỗi bước có điều kiện hoặc xử lý riêng.

### 5.4. Class, thuộc tính, constructor và phương thức

**Class** (lớp) định nghĩa cấu trúc và hành vi chung; một **object** (đối tượng) là một giá trị được tạo từ class đó. Thuộc tính mô tả dữ liệu, constructor khởi tạo đối tượng, còn phương thức là hàm gắn với đối tượng.

```dart
class Task {
  final String id;
  String title;
  bool isDone;

  Task({
    required this.id,
    required this.title,
    this.isDone = false,
  });

  void markDone() {
    isDone = true;
  }
}
```

`final` có nghĩa thuộc tính chỉ được gán một lần. Ở ví dụ này, mã định danh không đổi sau khi tạo, còn tiêu đề và trạng thái có thể cập nhật. `required` buộc bên gọi cung cấp đối số có tên. Giá trị mặc định `false` làm cho trạng thái ban đầu rõ ràng.

### 5.5. Enum và mô hình dữ liệu

**Enum** (kiểu liệt kê) biểu diễn một tập lựa chọn có tên và hữu hạn. Thay vì gõ chuỗi `"pending"` ở nhiều nơi, ta có thể khai báo `enum OrderStatus { pending, shipped, delivered }`. Khi dùng enum, trình biên dịch hỗ trợ kiểm tra các nhánh xử lý và giảm lỗi chính tả. **Model** (mô hình dữ liệu) là class đại diện cho một khái niệm trong ứng dụng, như Task, User hoặc Product.

```dart
enum OrderStatus { pending, shipped, delivered }

class Order {
  final String id;
  final OrderStatus status;

  const Order({required this.id, required this.status});
}
```

Mỗi model nên tập trung mô tả một khái niệm và các thao tác chuyển đổi liên quan. Trong dự án, có thể đặt model trong thư mục `models` hoặc `data/models`; hãy chọn một quy ước nhất quán. Tránh biến một class thành nơi chứa dữ liệu không liên quan.

### 5.6. JSON và đối tượng Dart

**JSON** (JavaScript Object Notation, định dạng văn bản trao đổi dữ liệu) thường biểu diễn object bằng cặp khóa–giá trị và danh sách bằng mảng. Sau khi giải mã JSON, Dart thường có `Map<String, dynamic>` hoặc `List<dynamic>`. `dynamic` cho phép giá trị có nhiều kiểu, nên cần chuyển đổi có chủ đích trước khi ứng dụng sử dụng dữ liệu.

```dart
import ''dart:convert'';

class Product {
  final String id;
  final String name;

  const Product({required this.id, required this.name});

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json[''id''] as String,
      name: json[''name''] as String,
    );
  }

  Map<String, dynamic> toJson() => {
        ''id'': id,
        ''name'': name,
      };
}

final decoded = jsonDecode(''{"id":"p01","name":"Sổ tay"}'')
    as Map<String, dynamic>;
final product = Product.fromJson(decoded);
final encoded = jsonEncode(product.toJson());
```

`fromJson` nhận Map và tạo model; `toJson` trả Map có thể mã hóa. Hàm `jsonDecode` và `jsonEncode` nằm trong thư viện `dart:convert`. Khi JSON chứa danh sách, cần chuyển từng phần tử thành model; với dữ liệu lồng nhau, chuyển đổi từng Map con tương ứng.

## 6. Giải thích chi tiết

Chọn collection theo cách bạn cần dùng dữ liệu. List phù hợp khi thứ tự hiển thị quan trọng hoặc cần truy cập theo vị trí. Set phù hợp khi cần loại trùng hoặc kiểm tra một giá trị có thuộc tập hay không. Map phù hợp khi đã có khóa để tra cứu theo ý nghĩa, chẳng hạn `productId` sang Product. Không nên chọn Map chỉ vì nó có thể chứa nhiều giá trị: nếu không có khóa tự nhiên, List thường diễn đạt rõ hơn.

Collection có kiểu phần tử giúp phát hiện lỗi sớm. `List<String>` không chấp nhận số nguyên; `Map<String, int>` cho biết khóa là chuỗi và giá trị là số nguyên. `final` trên collection ngăn gán lại biến sang collection khác, nhưng không tự làm nội dung collection bất biến: vẫn có thể gọi `add` trên một List khai báo `final`. Khi cần tránh sửa đổi, hãy thiết kế quyền truy cập phù hợp thay vì hiểu nhầm `final`.

> [!TIP] Chọn cấu trúc
> Hãy tự hỏi: có cần thứ tự không, phần tử có được trùng không, và có khóa để tra cứu không? Ba câu này thường thu hẹp lựa chọn còn List, Set hoặc Map.

Class gom dữ liệu liên quan và đặt hành vi gần dữ liệu. Một đối tượng `Task` rõ nghĩa hơn một Map tùy ý vì tên thuộc tính và kiểu dữ liệu được tập trung trong một định nghĩa. Constructor có thể yêu cầu các giá trị thiết yếu, còn giá trị mặc định phù hợp với trường tùy chọn. Chọn `final` cho thuộc tính không nên thay đổi giúp ý định được thể hiện ngay trong mã.

> [!WARNING] Tin dữ liệu ngoài
> JSON có thể thiếu khóa, sai kiểu hoặc chứa giá trị bất ngờ. Ép kiểu bằng `as String` sẽ phát sinh lỗi nếu dữ liệu không khớp. Ở ứng dụng thực tế, cần xác thực hoặc xử lý trường hợp thiếu/sai kiểu; phần null safety và ngoại lệ sẽ học sâu hơn ở bài kế tiếp.

Enum phù hợp với trạng thái hữu hạn, nhưng không thay thế chuỗi tự do như tên hiển thị do người dùng nhập. Khi chuyển enum từ JSON, cần quy định cách ánh xạ chuỗi sang giá trị enum và cách xử lý giá trị chưa biết. Đừng giả định mọi dữ liệu từ máy chủ luôn hợp lệ.

JSON là định dạng trao đổi, không phải kiểu dữ liệu Dart. Ta giải mã văn bản thành cấu trúc Map/List, rồi ánh xạ thành model để phần còn lại của ứng dụng làm việc với kiểu rõ ràng. Chiều ngược lại, model tạo Map qua `toJson`, sau đó `jsonEncode` tạo văn bản JSON. Giữ chuyển đổi ở gần model giúp logic giao diện không phải truy cập các khóa chuỗi rải rác.

## 7. Ví dụ minh họa

Giả sử ứng dụng ghi lại các việc cần làm và nhận một việc mới ở dạng JSON `{"id":"t02","title":"Nộp bài"}`. Ta muốn lưu danh sách việc, đánh dấu việc hoàn tất, đồng thời không lưu trùng nhãn. Các bước:

1. Dùng `Task` làm model với `id`, `title`, `isDone`; `id` là `final` vì mã định danh không đổi.
2. Dùng `List<Task>` để giữ thứ tự việc hiển thị.
3. Dùng `Set<String>` để tập hợp nhãn duy nhất.
4. Tạo factory `fromJson` để biến Map giải mã thành `Task`; dùng phương thức `markDone` để cập nhật trạng thái.

```dart
import ''dart:convert'';

class Task {
  final String id;
  final String title;
  bool isDone;

  Task({required this.id, required this.title, this.isDone = false});

  void markDone() => isDone = true;

  factory Task.fromJson(Map<String, dynamic> json) => Task(
        id: json[''id''] as String,
        title: json[''title''] as String,
      );
}

final List<Task> tasks = [];
final Set<String> tags = {''học'', ''flutter'', ''học''};
final taskJson = jsonDecode(''{"id":"t02","title":"Nộp bài"}'')
    as Map<String, dynamic>;
tasks.add(Task.fromJson(taskJson));
tasks.first.markDone();
```

Kết quả tính tay về cấu trúc: `tasks` có thứ tự và chứa đối tượng Task; `tags` chỉ lưu một lần nhãn `"học"`. Model cho phép gọi `markDone()` thay vì sửa một khóa chuỗi như `task[''isDone'']`, nên thao tác có tên rõ ràng hơn.

## 8. Thực hành

Tạo model `Book` có `id`, `title` và `isRead`. Viết constructor, phương thức `markRead`, factory `fromJson`, rồi tạo một List sách và Set nhãn. Tạo một Map tra mã sách sang tiêu đề. Dùng JSON minh họa `{"id":"b01","title":"Dart căn bản"}`.

- [ ] Khai báo `Book` với kiểu thuộc tính cụ thể.
- [ ] Đặt giá trị mặc định `false` cho `isRead`.
- [ ] Viết `markRead()` để đổi trạng thái.
- [ ] Chuyển JSON thành Map rồi thành `Book`.
- [ ] Thêm sách vào List, nhãn vào Set và một cặp khóa–giá trị vào Map.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```dart
import ''dart:convert'';

class Book {
  final String id;
  final String title;
  bool isRead;

  Book({required this.id, required this.title, this.isRead = false});

  void markRead() => isRead = true;

  factory Book.fromJson(Map<String, dynamic> json) => Book(
        id: json[''id''] as String,
        title: json[''title''] as String,
      );
}

final books = <Book>[];
final labels = <String>{''dart'', ''tự học''};
final titlesById = <String, String>{''b01'': ''Dart căn bản''};
final data = jsonDecode(''{"id":"b01","title":"Dart căn bản"}'')
    as Map<String, dynamic>;
books.add(Book.fromJson(data));
books.first.markRead();
```

List giữ các đối tượng sách, Set giữ nhãn không trùng, Map ánh xạ mã sang tiêu đề. Factory chuyển Map đã giải mã thành một `Book`.

</details>

## 9. Những lỗi thường gặp

- **Nhầm List với Set** — List giữ thứ tự và cho phép phần tử trùng; Set không lưu phần tử trùng.
- **Nhầm khóa Map với chỉ số List** — Map tra bằng khóa có ý nghĩa; List tra bằng vị trí nguyên bắt đầu từ `0`.
- **Nhầm `final` với bất biến** — `final` ngăn gán lại biến, nhưng collection vẫn có thể thay đổi nội dung.
- **Nhầm JSON với model Dart** — JSON là văn bản trao đổi; cần giải mã và ánh xạ sang class để có kiểu dữ liệu rõ ràng.

## 10. Giải thích bằng lời của bạn

1. Khi nào bạn chọn List thay vì Set?
2. Map giúp tra cứu dữ liệu như thế nào?
3. Constructor và phương thức của một class có nhiệm vụ khác nhau ra sao?
4. Vì sao ứng dụng thường chuyển JSON thành model Dart trước khi dùng dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

Cấu trúc nào phù hợp nhất để giữ danh sách tên theo thứ tự nhập và vẫn cho phép tên trùng?

A. List<String>  
B. Set<String>  
C. Map<int, String>  
D. enum  

**Đáp án:** A. **Giải thích:** List giữ thứ tự và cho phép phần tử trùng; Set loại trùng, Map cần khóa, còn enum mô tả tập lựa chọn cố định.

### Câu 2

Khi cần ánh xạ mã sách sang tiêu đề để tra theo mã, cấu trúc nào diễn đạt trực tiếp nhất?

A. Set<String>  
B. Map<String, String>  
C. List<String>  
D. bool  

**Đáp án:** B. **Giải thích:** Map biểu diễn cặp khóa–giá trị, ở đây mã sách là khóa và tiêu đề là giá trị.

### Câu 3

Trong class Dart, thành phần nào có nhiệm vụ khởi tạo một đối tượng?

A. Phương thức duyệt  
B. Enum  
C. Constructor  
D. Khóa JSON  

**Đáp án:** C. **Giải thích:** Constructor thiết lập đối tượng khi tạo; phương thức thực hiện hành vi sau đó.

### Câu 4

Một thuộc tính chỉ được gán khi tạo đối tượng và không đổi về sau. Cách khai báo nào phù hợp?

A. `dynamic id;`  
B. `var id;`  
C. `String id;`  
D. `final String id;`  

**Đáp án:** D. **Giải thích:** `final` cho phép gán một lần và ngăn gán lại thuộc tính sau khi đã khởi tạo.

### Câu 5

Bạn cần lưu các nhãn đã chọn, trong đó cùng một nhãn chỉ nên xuất hiện một lần. Chọn các nhận định phù hợp (chọn nhiều).

A. Set phù hợp vì không lưu phần tử trùng.  
B. List tự động loại bỏ mọi phần tử trùng.  
C. Có thể kiểm tra thành viên của Set bằng `contains`.  
D. Map là lựa chọn bắt buộc cho mọi tập nhãn.  

**Đáp án:** A, C. **Giải thích:** Set không giữ phần tử trùng và hỗ trợ kiểm tra thành viên. List vẫn có thể chứa phần tử trùng; Map không bắt buộc khi không cần ánh xạ khóa–giá trị.

### Câu 6

Đúng hay sai: Khai báo một List bằng `final` khiến mọi phần tử trong List tự động không thể thay đổi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `final` ngăn biến tham chiếu được gán sang List khác, nhưng không làm nội dung List bất biến.

### Câu 7

Vì sao nên chuyển Map nhận được sau khi giải mã JSON thành một model Dart trước khi dùng trong nhiều phần của ứng dụng?

**Đáp án:** Model gom dữ liệu liên quan vào một kiểu có cấu trúc rõ ràng, giúp truy cập thuộc tính và hành vi bằng tên thống nhất. Cách này giảm việc dùng khóa chuỗi tùy ý và làm cho nơi chuyển đổi dữ liệu dễ kiểm soát hơn.

## 12. Tóm tắt kiến thức

- List lưu phần tử theo thứ tự và cho phép trùng; Set loại phần tử trùng; Map ánh xạ khóa sang giá trị.
- Collection có kiểu phần tử giúp mã rõ và hạn chế loại dữ liệu sai.
- Class định nghĩa thuộc tính, constructor để khởi tạo và phương thức để mô tả hành vi.
- Enum biểu diễn tập lựa chọn hữu hạn; model đại diện một khái niệm dữ liệu của ứng dụng.
- JSON cần được giải mã thành Map/List rồi ánh xạ thành model; chiều ngược lại dùng `toJson` và `jsonEncode`.

## 13. Tài liệu tham khảo

- Lập trình ứng dụng di động với Flutter và Dart
- Dart Language Tour
- Dart: Convert library
- Dart collections

## 14. Bài học tiếp theo

Tiếp tục với [Null safety, ngoại lệ và Future](./03-null-safety-ngoai-le-va-future.md) để xử lý dữ liệu có thể thiếu, lỗi chuyển đổi và các thao tác bất đồng bộ một cách an toàn.
