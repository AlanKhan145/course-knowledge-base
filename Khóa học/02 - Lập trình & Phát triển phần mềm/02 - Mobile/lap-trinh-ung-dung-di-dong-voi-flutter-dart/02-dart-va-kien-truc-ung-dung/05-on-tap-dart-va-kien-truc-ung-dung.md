---
id: "flutter-dart--11"
title: "Ôn tập: Dart và kiến trúc ứng dụng"
description: "Hệ thống hóa cú pháp Dart và cách tổ chức mã để bạn giải thích, lựa chọn và vận dụng chúng trong ứng dụng Flutter nhỏ."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "on-tap", "kien-truc-ung-dung"]
objectives:
  - "Giải thích vai trò của điều kiện, vòng lặp và hàm trong luồng xử lý Dart."
  - "So sánh List, Set, Map và vận dụng class, enum để mô hình hóa dữ liệu."
  - "Chọn cách xử lý giá trị nullable, ngoại lệ và Future phù hợp."
  - "Liệt kê các nguyên tắc tổ chức thư mục, package và mã nguồn dễ đọc."
prerequisites:
  - "Tổ chức ứng dụng và package"
assessment: true
---

# Ôn tập: Dart và kiến trúc ứng dụng
> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các cấu trúc Dart với cách tổ chức mã ứng dụng, giúp bạn chọn đúng công cụ khi dữ liệu, luồng xử lý hoặc lỗi phát sinh. Nắm được các mối liên hệ này giúp mã dễ đọc và dễ mở rộng trước khi chuyển sang xây dựng giao diện Flutter.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module bắt đầu từ điều kiện, vòng lặp và hàm, rồi mở rộng sang cấu trúc dữ liệu, mô hình đối tượng, null safety, ngoại lệ và tác vụ bất đồng bộ. Phần cuối chuyển từ một đoạn mã đơn lẻ sang cấu trúc dự án và package.

Khi làm ứng dụng, những phần này phối hợp với nhau. Chẳng hạn, một hàm có thể duyệt danh sách mô hình, kiểm tra một thuộc tính nullable, rồi chờ dữ liệu bất đồng bộ trước khi trả kết quả. Bài ôn giúp bạn nhận ra nên đặt mỗi trách nhiệm ở đâu và tránh nhầm các khái niệm gần nhau. Đây là nền tảng để học cây widget và vòng đời màn hình ở phần tiếp theo.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích cách dùng `if`, `switch`, `for`, `while` và hàm để điều khiển luồng chương trình.
- [ ] Chọn giữa `List`, `Set`, `Map`, `class` và `enum` theo nhu cầu dữ liệu.
- [ ] Viết cách truy cập an toàn giá trị nullable và xử lý kết quả `Future` hoặc ngoại lệ.
- [ ] Phác thảo cấu trúc dự án có thư mục, import/export và package phù hợp.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại các bài trong module:

- [Điều kiện, vòng lặp và hàm trong Dart](./01-dieu-kien-vong-lap-va-ham-trong-dart.md)
- [List, Map, class và mô hình dữ liệu](./02-list-map-class-va-mo-hinh-du-lieu.md)
- [Null safety, ngoại lệ và Future](./03-null-safety-ngoai-le-va-future.md)
- [Tổ chức ứng dụng và package](./04-to-chuc-ung-dung-va-package.md)

Bài học trực tiếp trước đó là [Tổ chức ứng dụng và package](./04-to-chuc-ung-dung-va-package.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Điều kiện và vòng lặp"] --> B["Hàm và phạm vi"]
 B --> C["List Set Map"]
 C --> D["Class enum và JSON"]
 D --> E["Null safety và ngoại lệ"]
 E --> F["Future async await"]
 F --> G["Tổ chức thư mục và package"]
```

Điều kiện và vòng lặp quyết định đoạn mã nào chạy và lặp qua dữ liệu ra sao. Hàm gom một nhiệm vụ thành đơn vị có đầu vào, kết quả và phạm vi biến rõ ràng. Cấu trúc như `List`, `Set` và `Map` lưu dữ liệu; class và enum mô tả ý nghĩa của dữ liệu đó. Null safety, ngoại lệ và `Future` giúp biểu đạt tình huống thiếu dữ liệu, thất bại hoặc chờ kết quả. Cuối cùng, thư mục và package giữ các phần mã có trách nhiệm liên quan ở vị trí dễ tìm.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **if** (điều kiện) | Chọn nhánh chạy dựa trên biểu thức đúng hoặc sai. | `if (total > 0) { ... }` |
| **switch** (chọn nhánh theo giá trị) | So khớp một giá trị với các trường hợp xác định. | Dùng để xử lý từng trạng thái đơn hàng. |
| **for** (vòng lặp đếm hoặc duyệt) | Lặp với cấu trúc thường phù hợp khi duyệt phần tử hoặc số lần xác định. | `for (final item in items) { ... }` |
| **while** (vòng lặp theo điều kiện) | Lặp chừng nào điều kiện còn đúng. | Tiếp tục khi còn phần tử cần xử lý. |
| **return type** (kiểu trả về) | Kiểu kết quả mà hàm hứa trả về. | `int countItems() => 0;` |
| **positional parameter** (tham số vị trí) | Đối số được truyền theo thứ tự trong khai báo hàm. | `sum(2, 3)` |
| **named parameter** (tham số đặt tên) | Đối số được gọi bằng tên, giúp lời gọi dễ hiểu. | `greet(name: 'An')` |
| **default value** (giá trị mặc định) | Giá trị dùng khi tham số tùy chọn không được truyền. | `bool active = true` |
| **arrow function** (hàm mũi tên) | Cú pháp rút gọn cho hàm có một biểu thức. | `int square(int n) => n * n;` |
| **scope** (phạm vi biến) | Khu vực mã mà một biến có thể được truy cập. | Biến cục bộ chỉ dùng trong hàm khai báo nó. |
| **List** (danh sách) | Tập hợp có thứ tự, cho phép truy cập theo chỉ số. | `['sách', 'bút']` |
| **Set** (tập hợp) | Tập hợp không giữ các phần tử trùng nhau. | `{ 'đỏ', 'xanh' }` |
| **Map** (ánh xạ) | Tập hợp cặp khóa và giá trị. | `{ 'name': 'An' }` |
| **class** (lớp) | Khuôn mô tả dữ liệu và hành vi của đối tượng. | `class Task { ... }` |
| **constructor** (hàm khởi tạo) | Cách tạo đối tượng và gán dữ liệu ban đầu. | `Task(this.title)` |
| **property** (thuộc tính) | Dữ liệu gắn với một đối tượng. | `task.title` |
| **method** (phương thức) | Hàm thuộc về một lớp hoặc đối tượng. | `task.complete()` |
| **enum** (kiểu liệt kê) | Tập hợp các giá trị trạng thái được đặt tên. | `TaskStatus.pending` |
| **model** (mô hình dữ liệu) | Cấu trúc biểu diễn dữ liệu của một khái niệm trong ứng dụng. | `Task` biểu diễn một việc cần làm. |
| **JSON** (định dạng dữ liệu) | Cách biểu diễn dữ liệu dạng văn bản theo cặp khóa-giá trị và danh sách, thường dùng khi trao đổi dữ liệu. | `{"title":"Đọc"}` |
| **nullable type** (kiểu có thể null) | Kiểu cho phép biến nhận giá trị `null`, thường được viết với `?`. | `String? note` |
| **null-aware operator** (toán tử nhận biết null) | Toán tử `?` cho phép truy cập có điều kiện và `??` cung cấp giá trị thay thế khi vế trái là null. | `note ?? 'Chưa có'` |
| **null assertion operator** (toán tử khẳng định không null) | `!` khẳng định giá trị không null tại thời điểm dùng; dùng sai có thể gây lỗi khi chạy. | `note!` chỉ khi đã bảo đảm có giá trị. |
| **exception** (ngoại lệ) | Tín hiệu cho biết thao tác gặp tình huống lỗi cần xử lý. | Bắt lỗi đọc dữ liệu bằng `try-catch`. |
| **try-catch-finally** (bắt và dọn dẹp lỗi) | `try` chạy thao tác, `catch` xử lý lỗi, `finally` chạy phần dọn dẹp dù thành công hay thất bại. | Đóng tài nguyên trong `finally`. |
| **Future** (kết quả trong tương lai) | Đại diện cho kết quả sẽ có sau của một tác vụ bất đồng bộ. | Hàm tải dữ liệu trả `Future<String>`. |
| **async-await** (cú pháp chờ bất đồng bộ) | Cách viết để chờ `Future` trong hàm `async` mà luồng mã dễ theo dõi. | `final data = await loadData();` |
| **import/export** (nhập/xuất thư viện) | `import` đưa khai báo từ thư viện khác vào tệp; `export` cung cấp lại khai báo cho nơi nhập thư viện đó. | Một tệp gom có thể export các model. |
| **pubspec.yaml** (tệp cấu hình dự án Dart/Flutter) | Tệp khai báo thông tin dự án và các dependency, bao gồm package sử dụng. | Khai báo package trong phần dependencies. |
| **package** (gói mã) | Đơn vị mã có thể được dự án sử dụng như dependency. | Thêm package cần thiết vào cấu hình. |
| **version constraint** (ràng buộc phiên bản) | Quy tắc giới hạn các phiên bản dependency được chấp nhận. | Chọn khoảng phiên bản tương thích. |
| **feature-based structure** (cấu trúc theo tính năng) | Tổ chức thư mục quanh từng tính năng của ứng dụng. | `features/tasks/` chứa phần liên quan việc cần làm. |
| **layer-based structure** (cấu trúc theo lớp trách nhiệm) | Tổ chức mã theo vai trò như model, giao diện hoặc dịch vụ. | Các model được đặt cùng khu vực. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 5** kiểm tra việc phân biệt “có thể null” với khẳng định “chắc chắn không null”. `String?` cho phép giá trị `null`; `??` tạo phương án thay thế nếu thiếu giá trị. `!` không kiểm tra an toàn mà yêu cầu Dart xem giá trị là không null, nên nếu giả định sai thì có thể phát sinh lỗi khi chạy. Vì vậy đáp án đúng là C; A nhầm `!` với thay thế, B nhầm `??` với ép kiểu, D đảo ngược ý nghĩa kiểu nullable.

**Câu 7** hỏi về `Future` và `await`. Một tác vụ có kết quả chưa sẵn sàng có thể biểu diễn bằng `Future<T>`. Trong hàm `async`, `await` chờ kết quả để mã phía sau sử dụng; nó không biến tác vụ thành đồng bộ theo nghĩa toàn ứng dụng. Vì thế B là lựa chọn phù hợp. Các phương án còn lại nhầm `Future` với kiểu danh sách, cho rằng `await` bỏ qua lỗi, hoặc đặt `await` như một vòng lặp.

**Câu 10** yêu cầu chọn cách gom dữ liệu theo khóa. `Map` phù hợp khi mỗi giá trị cần được tra bằng khóa, chẳng hạn mã mục việc ánh xạ đến đối tượng. `List` có thứ tự và chỉ số; `Set` loại phần tử trùng; `class` mô tả một đối tượng chứ không tự nó là bộ tra cứu. Do đó D đúng.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **List** và **Set**: cả hai chứa nhiều phần tử, nhưng `List` giữ thứ tự và cho phép phần tử trùng; `Set` hữu ích khi cần tập giá trị không trùng.
- **Map** và **class**: `Map` tra giá trị qua khóa; `class` mô tả thuộc tính, phương thức và cách khởi tạo một loại đối tượng.
- Tham số vị trí và tham số đặt tên: tham số vị trí phụ thuộc thứ tự; tham số đặt tên làm rõ ý nghĩa đối số ở chỗ gọi. Giá trị mặc định chỉ có tác dụng khi tham số tùy chọn bị bỏ qua.
- `?`, `??` và `!`: `?` khai báo kiểu nullable hoặc truy cập có điều kiện; `??` chọn giá trị dự phòng; `!` khẳng định không null và cần có lý do chắc chắn.
- `try-catch` và `finally`: `catch` xử lý ngoại lệ; `finally` phục vụ việc luôn cần thực hiện như dọn dẹp. Ném ngoại lệ chuyển tình huống lỗi cho nơi gọi xử lý phù hợp.
- `async-await` và vòng lặp: `await` chờ một `Future`; `for` hoặc `while` lặp qua công việc. Hai công cụ giải quyết vấn đề khác nhau.
- Tổ chức theo tính năng và theo lớp: cách thứ nhất gom các phần của một tính năng; cách thứ hai gom các phần cùng trách nhiệm. Chọn cách nhất quán, tránh chia tệp quá nhỏ làm khó lần theo luồng xử lý.
- `import` và `export`: nhập để dùng khai báo; xuất để thư viện hiện tại cung cấp khai báo cho nơi khác. Package cần được khai báo và ràng buộc phiên bản có chủ đích trong `pubspec.yaml`.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tính toán, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Cấu trúc nào phù hợp để chọn một nhánh dựa trên điều kiện đúng hoặc sai?

A. `if`  
B. `List`  
C. `Future`  
D. `import`  

**Đáp án:** A. **Giải thích:** `if` rẽ nhánh theo điều kiện; các lựa chọn khác lần lượt là cấu trúc dữ liệu, kết quả bất đồng bộ và khai báo nhập thư viện.

### Câu 2

Trong một hàm Dart, tham số nào được truyền bằng tên khi gọi hàm?

A. Tham số vị trí, vì thứ tự đối số thay đổi ý nghĩa  
B. Tham số đặt tên, vì lời gọi ghi rõ tên tham số  
C. Giá trị trả về, vì luôn được truyền cùng lời gọi  
D. Biến trong phạm vi cục bộ, vì dùng được ở mọi hàm  

**Đáp án:** B. **Giải thích:** Tham số đặt tên được gọi bằng tên; tham số vị trí dựa vào thứ tự, giá trị trả về là kết quả, còn biến cục bộ bị giới hạn phạm vi.

### Câu 3

Cấu trúc nào giữ thứ tự phần tử và cho phép truy cập bằng chỉ số?

A. `Set`  
B. `Map`  
C. `List`  
D. `enum`  

**Đáp án:** C. **Giải thích:** `List` có thứ tự và chỉ số; `Set` là tập hợp, `Map` tra theo khóa, còn `enum` biểu diễn các lựa chọn có tên.

### Câu 4

Giả sử cần đảm bảo danh sách mã nhãn không chứa giá trị trùng lặp. Cấu trúc nào phù hợp nhất?

A. `Map`, vì mỗi mã cần một giá trị đi kèm  
B. `List`, vì mọi phần tử luôn tự loại trùng  
C. `class`, vì lớp không chứa dữ liệu lặp  
D. `Set`, vì tập hợp không giữ các phần tử trùng nhau  

**Đáp án:** D. **Giải thích:** `Set` phù hợp với tập giá trị không trùng; `List` có thể chứa phần tử lặp, `Map` cần cặp khóa-giá trị và `class` không tự áp đặt tính duy nhất.

### Câu 5

Khai báo `String? note` có nghĩa gì?

A. `note` luôn là một chuỗi rỗng  
B. `note` chỉ nhận được giá trị số  
C. `note` có thể chứa chuỗi hoặc `null`  
D. Dart tự ném ngoại lệ mỗi lần đọc `note`  

**Đáp án:** C. **Giải thích:** Dấu `?` cho phép giá trị null; nó không khởi tạo chuỗi rỗng, đổi kiểu sang số hay tự ném lỗi khi đọc.

### Câu 6

Toán tử nào cung cấp giá trị thay thế khi biểu thức bên trái là `null`?

A. `??`  
B. `!`  
C. `=>`  
D. `await`  

**Đáp án:** A. **Giải thích:** `??` chọn vế phải khi vế trái là null; `!` khẳng định không null, `=>` viết hàm rút gọn, còn `await` chờ `Future`.

### Câu 7

`Future<T>` biểu diễn điều gì?

A. Danh sách luôn chứa đúng kiểu `T`  
B. Kết quả kiểu `T` sẽ có sau của một tác vụ bất đồng bộ  
C. Một lớp chỉ dùng để khai báo giao diện  
D. Một vòng lặp chờ đến khi điều kiện sai  

**Đáp án:** B. **Giải thích:** `Future<T>` đại diện kết quả bất đồng bộ sẽ có; nó không phải danh sách, giao diện hay vòng lặp.

### Câu 8

Giả sử một hàm cần tải dữ liệu rồi chuyển lỗi về nơi gọi xử lý. Cách nào phù hợp?

A. Đổi `Future` thành `Set` để lỗi tự biến mất  
B. Dùng `finally` để thay cho mọi kết quả dữ liệu  
C. Bỏ qua `await` và giả định dữ liệu đã sẵn sàng  
D. Dùng hàm `async`, `await` kết quả và xử lý lỗi bằng `try-catch` hoặc để nơi gọi tiếp nhận lỗi  

**Đáp án:** D. **Giải thích:** `async-await` biểu đạt việc chờ tác vụ; `try-catch` xử lý lỗi tại chỗ, hoặc lỗi có thể được truyền lên nơi gọi. Các phương án khác không xử lý bất đồng bộ hay lỗi đúng cách.

### Câu 9

Phát biểu nào đúng về `finally`?

A. Chỉ chạy khi khối `try` ném ngoại lệ  
B. Là nơi định nghĩa kiểu trả về của hàm  
C. Chạy để thực hiện phần dọn dẹp dù thao tác thành công hay có lỗi  
D. Tự chuyển mọi ngoại lệ thành giá trị null  

**Đáp án:** C. **Giải thích:** `finally` dùng cho công việc cần thực hiện sau khối try dù có lỗi hay không; nó không khai báo kiểu trả về hoặc tự đổi ngoại lệ thành null.

### Câu 10

Giả sử cần tra nhanh đối tượng việc cần làm bằng mã định danh. Cấu trúc nào trực tiếp phù hợp để ánh xạ mã tới đối tượng?

A. `List`, vì chỉ số luôn là mã định danh  
B. `Map`, vì nó lưu cặp khóa và giá trị  
C. `Set`, vì mọi phần tử có khóa riêng  
D. `enum`, vì mỗi đối tượng là một trạng thái  

**Đáp án:** B. **Giải thích:** `Map` ánh xạ khóa tới giá trị; các cấu trúc còn lại không trực tiếp biểu diễn quan hệ tra cứu mã-đối tượng như yêu cầu.

### Câu 11

Trong một mô hình, thành phần nào mô tả một hành động thuộc về đối tượng?

A. Thuộc tính  
B. Ràng buộc phiên bản  
C. Tham số vị trí  
D. Phương thức  

**Đáp án:** D. **Giải thích:** Phương thức là hành vi của lớp hoặc đối tượng; thuộc tính lưu dữ liệu, ràng buộc phiên bản áp dụng cho dependency, còn tham số vị trí thuộc lời gọi hàm.

### Câu 12

Giả sử dự án cần thêm một package. Tệp nào là nơi khai báo dependency của dự án?

A. `pubspec.yaml`  
B. Tệp model JSON  
C. Tệp `enum`  
D. Tệp chứa `finally`  

**Đáp án:** A. **Giải thích:** `pubspec.yaml` khai báo dependency và ràng buộc phiên bản; các lựa chọn còn lại không phải tệp cấu hình package.

### Câu 13

Đúng hay sai: `!` là lựa chọn an toàn tương đương `??` vì cả hai đều cung cấp giá trị thay thế khi gặp `null`.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `??` chọn giá trị thay thế; `!` khẳng định giá trị không null và có thể gây lỗi khi khẳng định sai.

### Câu 14

Đúng hay sai: `export` có thể cung cấp lại khai báo từ thư viện khác cho nơi nhập thư viện hiện tại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `export` làm khai báo được cung cấp qua thư viện hiện tại; `import` dùng để đưa khai báo vào tệp.

### Câu 15

Nêu khác biệt chính giữa tổ chức thư mục theo tính năng và theo lớp trách nhiệm.

**Đáp án:** Tổ chức theo tính năng gom mã quanh từng phần chức năng của ứng dụng. Tổ chức theo lớp trách nhiệm gom mã cùng vai trò, chẳng hạn model hoặc dịch vụ.

### Câu 16

Một hàm có thể trả về kết quả chưa sẵn sàng ngay. Nêu cách biểu diễn kiểu kết quả và cách chờ kết quả trong hàm bất đồng bộ.

**Đáp án:** Dùng `Future<T>` để biểu diễn kết quả sẽ có sau. Trong hàm `async`, dùng `await` để chờ kết quả.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Dùng điều kiện để chọn nhánh, vòng lặp để lặp, hàm để gom logic; chọn tham số theo cách gọi rõ ràng và giữ phạm vi biến hợp lý.
- Chọn `List` cho dữ liệu có thứ tự, `Set` cho giá trị không trùng và `Map` cho quan hệ khóa-giá trị.
- Dùng class, constructor, thuộc tính, phương thức và enum để biểu diễn dữ liệu cùng trạng thái có ý nghĩa.
- Dữ liệu JSON cần được chuyển đổi sang model phù hợp trước khi phần còn lại của ứng dụng làm việc với nó.
- Phân biệt kiểu nullable, truy cập có điều kiện, giá trị thay thế và khẳng định không null; dùng ngoại lệ để biểu đạt lỗi.
- Dùng `Future`, `async` và `await` cho công việc bất đồng bộ; xử lý lỗi bằng `try-catch` và dọn dẹp khi cần bằng `finally`.
- Tổ chức mã nhất quán, khai báo package và ràng buộc phiên bản trong `pubspec.yaml`, đồng thời chia nhỏ phần dễ đọc và bảo trì.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là xây dựng và phát hành một ứng dụng Flutter hoàn chỉnh theo nhu cầu thực tế).

Tiếp theo, học [Widget, cây giao diện và vòng đời màn hình](../03-giao-dien-va-tuong-tac/01-widget-cay-giao-dien-va-vong-doi-man-hinh.md) để bắt đầu biến logic và mô hình dữ liệu thành giao diện Flutter.
