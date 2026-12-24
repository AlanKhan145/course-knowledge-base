---
id: "flutter-dart--07"
title: "Điều kiện, vòng lặp và hàm trong Dart"
description: "Bạn sẽ vận dụng điều kiện và vòng lặp, khai báo hàm có kiểu rõ ràng, chọn loại tham số phù hợp và tách logic thành các phần nhỏ dễ đọc."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "dieu-kien", "ham"]
objectives:
  - "Giải thích cách if, switch, for và while điều khiển luồng thực thi trong Dart."
  - "So sánh tham số vị trí, tham số đặt tên và giá trị mặc định."
  - "Viết hàm có kiểu trả về và arrow function phù hợp."
  - "Vận dụng phạm vi biến để tách logic thành các hàm nhỏ, dễ kiểm tra."
prerequisites:
  - "Ôn tập: Nền tảng Flutter và Dart"
assessment: true
---

# Điều kiện, vòng lặp và hàm trong Dart
> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn điều khiển luồng chương trình và gom thao tác thành hàm có trách nhiệm rõ ràng. Đây là nền tảng để xử lý dữ liệu trong ứng dụng Flutter trước khi học cấu trúc List, Map và class.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một ứng dụng thường phải quyết định hiển thị hoặc xử lý điều gì tùy theo dữ liệu hiện có. Chương trình cũng cần lặp qua nhiều phần tử và tránh viết đi viết lại cùng một thao tác. Dart cung cấp câu lệnh điều kiện, vòng lặp và hàm để giải quyết những việc đó. Bài này nối phần Dart căn bản với phần mô hình dữ liệu, nơi các cấu trúc dữ liệu sẽ được xử lý bằng chính những công cụ ở đây.

## 2. Mục tiêu học tập
- [ ] Giải thích cách if, switch, for và while điều khiển luồng thực thi trong Dart.
- [ ] So sánh tham số vị trí, tham số đặt tên và giá trị mặc định.
- [ ] Viết hàm có kiểu trả về và arrow function phù hợp.
- [ ] Vận dụng phạm vi biến để tách logic thành các hàm nhỏ, dễ kiểm tra.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Ôn tập: Nền tảng Flutter và Dart](../01-nen-tang-flutter-dart/06-on-tap-nen-tang-flutter-va-dart.md). Hãy nhớ biến giữ một giá trị có tên, biểu thức tạo ra giá trị, còn kiểu dữ liệu cho biết loại giá trị mà biến hoặc hàm làm việc. Ví dụ, biểu thức `count > 0` cho kết quả `bool`, tức `true` hoặc `false`.

## 4. Thử đoán trước
1. Nếu cần thực hiện thao tác đúng năm lần, vòng lặp nào giúp kiểm soát số lượt rõ nhất?
2. Một hàm nhận tên sản phẩm và một cờ tùy chọn, cách gọi nào dễ đọc hơn: truyền cả hai theo vị trí hay đặt tên cho cờ?
3. Điều gì xảy ra nếu biến được khai báo bên trong một cặp ngoặc nhọn rồi được dùng bên ngoài?

## 5. Kiến thức cốt lõi

### 5.1. Rẽ nhánh với if và switch
**Điều kiện** (condition) là biểu thức cho biết một nhánh có được chạy hay không. Trong Dart, điều kiện của `if` phải là giá trị `bool`; không thể dùng trực tiếp một số như trong một số ngôn ngữ khác.

```dart
final int stock = 3;
if (stock > 0) {
  print('Còn hàng');
} else {
  print('Hết hàng');
}
```

Dùng `else if` khi có nhiều khoảng hoặc trạng thái cần xét theo thứ tự. Nhánh đầu tiên đúng sẽ chạy, các nhánh sau được bỏ qua. Dùng `switch` khi một biểu thức được đối chiếu với nhiều giá trị cụ thể, chẳng hạn trạng thái đơn hàng. Dart hiện đại cho phép `switch` dưới dạng câu lệnh và biểu thức; ví dụ dưới dùng biểu thức để tạo giá trị.

```dart
final String status = 'shipping';
final String label = switch (status) {
  'new' => 'Mới tạo',
  'shipping' => 'Đang giao',
  'done' => 'Hoàn tất',
  _ => 'Không xác định',
};
```

Nhánh `_` là nhánh mặc định. Trong `switch` dạng câu lệnh, mỗi nhánh thường kết thúc bằng `break`, `return` hoặc một cách kết thúc hợp lệ khác; không nên dựa vào việc rơi xuyên từ nhánh này sang nhánh kế tiếp. Dùng `if` cho điều kiện có phép so sánh hoặc kết hợp logic; dùng `switch` khi các trường hợp là những giá trị rời rạc.

### 5.2. Lặp với for và while
**Vòng lặp** (loop) chạy một khối lệnh nhiều lần. `for` phù hợp khi biết cách duyệt hoặc có bộ đếm; `while` phù hợp khi chỉ biết điều kiện dừng.

```dart
for (var page = 1; page <= 3; page++) {
  print('Trang $page');
}

var remaining = 2;
while (remaining > 0) {
  print('Còn $remaining lượt');
  remaining--;
}
```

Trong `for`, ba phần thường là khởi tạo, điều kiện tiếp tục và bước cập nhật. Trong `while`, bạn phải tự cập nhật trạng thái để điều kiện cuối cùng sai. Có thể dùng `break` để thoát sớm, hoặc `continue` để bỏ phần còn lại của lượt hiện tại và đi lượt tiếp theo. Chỉ dùng chúng khi chúng làm luồng xử lý dễ hiểu hơn.

| Cấu trúc | Dùng khi | Cần để ý |
|---|---|---|
| `if` / `else if` | Điều kiện là biểu thức logic hoặc khoảng giá trị | Thứ tự nhánh có thể ảnh hưởng kết quả |
| `switch` | So khớp nhiều giá trị cụ thể | Bao quát trường hợp mặc định |
| `for` | Số lượt hoặc cách duyệt đã rõ | Cập nhật bộ đếm đúng hướng |
| `while` | Lặp đến khi một điều kiện thay đổi | Tránh vòng lặp không bao giờ kết thúc |

### 5.3. Hàm, kiểu trả về và tham số
**Hàm** (function) là khối mã có tên, có thể nhận dữ liệu đầu vào và trả lại kết quả. Kiểu đứng trước tên hàm là kiểu trả về. `void` nghĩa là hàm không trả giá trị để biểu thức gọi hàm sử dụng.

```dart
int totalPrice(int unitPrice, int quantity) {
  return unitPrice * quantity;
}

void showMessage(String message) {
  print(message);
}
```

Hai tham số của `totalPrice` là tham số vị trí: vị trí trong lời gọi quyết định dữ liệu nào vào biến nào. Tham số đặt tên nằm trong `{}` và được gọi bằng tên, giúp lời gọi tự mô tả hơn. Mặc định tham số đặt tên là tùy chọn và có thể đánh dấu `required` nếu bắt buộc.

```dart
String greeting(String name, {String prefix = 'Xin chào'}) {
  return '$prefix, $name';
}

final text = greeting('Linh', prefix: 'Chào bạn');
```

Tham số vị trí tùy chọn đặt trong `[]` và có thể có giá trị mặc định. Giá trị mặc định được dùng nếu người gọi bỏ qua tham số đó.

```dart
int addTax(int price, [int ratePercent = 10]) {
  return price + (price * ratePercent ~/ 100);
}
```

Phép `~/` chia lấy phần nguyên. Khi muốn đầu vào tùy chọn mà lời gọi cần rõ nghĩa, tham số đặt tên thường dễ đọc. Với cặp dữ liệu ngắn, cố định, tham số vị trí thường gọn.

### 5.4. Arrow function và phạm vi biến
**Arrow function** (hàm mũi tên) là cách viết gọn cho hàm chỉ có một biểu thức. Mũi tên `=>` trả về giá trị của biểu thức đó, nên không viết thêm `return` hay dấu chấm phẩy bên trong thân hàm.

```dart
int doubleValue(int value) => value * 2;
bool isAvailable(int stock) => stock > 0;
```

**Phạm vi biến** (scope) là vùng mã có thể truy cập một tên biến. Biến khai báo trong thân hàm hoặc cặp ngoặc nhọn thường chỉ dùng được trong vùng đó. Tham số cũng thuộc phạm vi của hàm nhận nó. Hãy đặt biến ở phạm vi hẹp nhất đủ dùng; điều này giảm việc vô tình sửa hoặc đọc nhầm dữ liệu.

### 5.5. Tách logic thành hàm nhỏ
Một hàm nên giải quyết một việc có thể mô tả bằng một câu ngắn. Nếu hàm vừa kiểm tra điều kiện, vừa tính toán, vừa trình bày nhiều kiểu thông báo, hãy cân nhắc tách các bước. Hàm nhỏ đặt tên tốt giúp người đọc hiểu ý định mà không phải lần theo từng dòng. Việc tách hàm cũng giúp tái sử dụng và kiểm tra từng phần riêng, nhưng không cần tạo hàm cho mỗi dòng đơn giản.

## 6. Giải thích chi tiết
Điều kiện và vòng lặp cùng điều khiển luồng, nhưng trả lời hai câu hỏi khác nhau. Điều kiện chọn một nhánh cho lần thực thi hiện tại. Vòng lặp quyết định có tiếp tục lặp lại khối mã hay không. Khi lồng nhiều điều kiện và vòng lặp, hãy giữ mỗi khối ngắn và dùng tên biến diễn đạt vai trò, chẳng hạn `attemptsLeft` thay vì `x`.

Với `for`, kiểm tra điểm bắt đầu, điều kiện dừng và bước cập nhật. Nếu bộ đếm tăng nhưng điều kiện yêu cầu nó giảm, vòng lặp có thể không kết thúc. Với `while`, hãy tìm dòng làm thay đổi biến trong điều kiện. Nếu không có đường nào thay đổi nó, chương trình có thể lặp mãi.

> [!WARNING] Tránh lặp vô hạn
> Trước khi dùng `while`, xác định rõ điều gì làm điều kiện sai. Nếu dữ liệu không đảm bảo điều đó xảy ra, hãy thiết kế thêm cách thoát phù hợp.

Chọn kiểu trả về cụ thể như `int`, `String` hoặc `bool` giúp ý định hàm rõ ràng. `void` dành cho thao tác có tác dụng phụ như in thông báo hoặc cập nhật một đối tượng, khi không cần kết quả trả về. Không nên khai báo `void` rồi mong hàm cung cấp một giá trị cho phép tính tiếp theo.

Dart phân biệt tham số vị trí và tham số đặt tên bằng cú pháp lời gọi. Với `calculate(120, 2)`, người đọc phải nhớ ý nghĩa thứ tự. Với `calculate(price: 120, quantity: 2)`, tên giúp nhận ra vai trò. Trong khai báo, tham số đặt tên nằm trong `{}`; tham số vị trí tùy chọn nằm trong `[]`. Giá trị mặc định phải là giá trị có thể xác định khi khai báo, không phải dữ liệu phát sinh tùy ý mỗi lần gọi.

> [!TIP] Chọn tên tham số
> Dùng tham số đặt tên khi tham số có ý nghĩa cấu hình hoặc có thể bị nhầm với tham số khác. Tên tốt làm lời gọi hàm gần với một câu mô tả thao tác.

Arrow function tiện với phép biến đổi ngắn, nhưng thân hàm nhiều bước nên dùng dạng khối. Tương tự, tách hàm cải thiện khả năng đọc khi mỗi phần có nhiệm vụ rõ. Tách quá vụn khiến người đọc phải nhảy qua nhiều tên hàm mới theo được một thao tác. Cân bằng bằng cách đặt ranh giới theo trách nhiệm, không theo số dòng.

## 7. Ví dụ minh họa
Giả sử màn hình giỏ hàng cần tính số tiền phải trả cho một mặt hàng. Ứng dụng nhận đơn giá, số lượng và mức thuế tùy chọn; nếu số lượng không hợp lệ thì không tính tổng.

Bước 1: tạo hàm kiểm tra số lượng để nêu rõ điều kiện hợp lệ. Hàm trả `bool`, vì câu hỏi chỉ có hai kết quả đúng hoặc sai.

Bước 2: tạo hàm tính tiền với hai tham số vị trí bắt buộc và tham số đặt tên cho phần trăm thuế. Mức mặc định giúp nơi gọi không cần nhắc lại cấu hình phổ biến.

Bước 3: dùng `if` để chọn xử lý hợp lệ. Hàm kiểm tra không cần biết cách hiển thị thông báo trên giao diện.

```dart
bool hasValidQuantity(int quantity) => quantity > 0;

int calculateTotal(
  int unitPrice,
  int quantity, {
  int taxPercent = 0,
}) {
  final subtotal = unitPrice * quantity;
  return subtotal + (subtotal * taxPercent ~/ 100);
}

void printTotal(int unitPrice, int quantity) {
  if (hasValidQuantity(quantity)) {
    final total = calculateTotal(
      unitPrice,
      quantity,
      taxPercent: 10,
    );
    print('Tổng tiền: $total');
  } else {
    print('Số lượng phải lớn hơn 0');
  }
}
```

Phạm vi của `subtotal` chỉ nằm trong `calculateTotal`; `total` chỉ nằm trong nhánh `if`. Điều này hợp lý vì mỗi giá trị chỉ cần ở bước tạo ra nó. Khi tính tay với đơn giá 100, số lượng 2 và thuế 10%, tạm tính là 200, phần thuế lấy nguyên là 20, tổng là 220. Con số này chỉ minh họa phép tính, không phải số liệu đo đạc.

## 8. Thực hành
Viết chương trình Dart mô phỏng kiểm tra số phút còn lại của một lượt tải. Chương trình cần một hàm nhận số phút và trả về nhãn: số dương là “Còn thời gian”, bằng không là “Vừa hết”, số âm là “Dữ liệu không hợp lệ”. Dùng một tham số đặt tên tùy chọn để thêm tiền tố vào nhãn, mặc định là chuỗi rỗng. Viết thêm vòng `for` in nhãn cho ba giá trị do bạn chọn. Tách phần phân loại thành hàm riêng.

- [ ] Hàm phân loại có kiểu trả về `String`.
- [ ] Hàm dùng `if` hoặc `else if` để xét ba trường hợp.
- [ ] Lời gọi thể hiện tham số đặt tên và có thể bỏ qua tiền tố.
- [ ] Vòng lặp có điểm dừng rõ ràng và không lặp vô hạn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```dart
String timeLabel(int minutes, {String prefix = ''}) {
  String label;
  if (minutes > 0) {
    label = 'Còn thời gian';
  } else if (minutes == 0) {
    label = 'Vừa hết';
  } else {
    label = 'Dữ liệu không hợp lệ';
  }
  return '$prefix$label';
}

void main() {
  for (var minutes = 1; minutes >= -1; minutes--) {
    print(timeLabel(minutes, prefix: 'Tải: '));
  }
}
```

Biến `label` được gán ở mọi nhánh trước khi trả về. Bộ đếm bắt đầu từ 1, giảm mỗi lượt và dừng khi nhỏ hơn -1, do đó ba giá trị được xét.

</details>

## 9. Những lỗi thường gặp
- **Nhầm điều kiện `if` với giá trị bất kỳ** — Dart yêu cầu biểu thức điều kiện có kiểu `bool`; hãy viết phép so sánh rõ như `stock > 0`.
- **Nhầm `while` với vòng lặp tự dừng** — `while` chỉ kiểm tra điều kiện; mã của bạn phải làm điều kiện thay đổi hoặc có cách thoát.
- **Nhầm tham số đặt tên với tham số vị trí** — tham số đặt tên được ghi rõ trong lời gọi và nằm trong `{}` ở khai báo; tham số vị trí dựa vào thứ tự.
- **Nhầm arrow function với cú pháp thay thế cho mọi hàm** — `=>` hợp với một biểu thức; nhiều bước xử lý nên dùng thân hàm dạng khối.

## 10. Giải thích bằng lời của bạn
1. Khi nào bạn sẽ chọn `switch` thay vì nhiều nhánh `if`?
2. Hãy giải thích bằng lời ba phần thường có trong vòng `for`.
3. Nêu khác biệt giữa tham số vị trí và tham số đặt tên trong khai báo lẫn lời gọi.
4. Chọn một thao tác thường gặp trong ứng dụng và mô tả cách chia thành hai hàm nhỏ có trách nhiệm riêng.

## 11. Câu hỏi ôn tập

### Câu 1
Điều kiện dùng trong `if` của Dart cần có kiểu nào?

A. `bool`  
B. `int`  
C. `String`  
D. `double`  

**Đáp án:** A. **Giải thích:** `if` nhận biểu thức đúng hoặc sai kiểu `bool`; số hoặc chuỗi cần được so sánh hay chuyển thành điều kiện logic phù hợp.

### Câu 2
Khi cần đối chiếu một biến trạng thái với nhiều giá trị cụ thể như `new`, `shipping` và `done`, cấu trúc nào thường thể hiện các trường hợp rõ ràng?

A. `while`  
B. `switch`  
C. `for`  
D. `return`  

**Đáp án:** B. **Giải thích:** `switch` gom các trường hợp giá trị rời rạc; vòng lặp dùng để lặp, còn `return` kết thúc hàm và có thể trả kết quả.

### Câu 3
Chọn các nhận định đúng về vòng lặp trong Dart (chọn nhiều).

A. `while` kiểm tra một điều kiện trước mỗi lượt.  
B. `for` không thể dùng bộ đếm.  
C. `break` có thể thoát khỏi vòng lặp gần nhất.  
D. `continue` kết thúc toàn bộ hàm ngay lập tức.  

**Đáp án:** A, C. **Giải thích:** `while` tiếp tục khi điều kiện còn đúng và `break` thoát vòng lặp. `for` thường dùng bộ đếm; `continue` bỏ phần còn lại của lượt hiện tại chứ không kết thúc hàm.

### Câu 4
Một hàm được gọi là `greet('An', prefix: 'Chào')`. Trong khai báo tương ứng, `prefix` thuộc loại tham số nào?

A. Tham số vị trí bắt buộc  
B. Biến toàn cục  
C. Giá trị trả về  
D. Tham số đặt tên  

**Đáp án:** D. **Giải thích:** Cú pháp `prefix: ...` truyền tham số theo tên; tham số vị trí được truyền theo thứ tự mà không ghi tên.

### Câu 5
Đúng hay sai: Arrow function trong Dart chỉ phù hợp khi thân hàm là một biểu thức duy nhất.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dạng `=>` biểu diễn một biểu thức. Với nhiều câu lệnh, nên dùng thân hàm đặt trong `{}`.

### Câu 6
Kết quả nào được trả về từ `int twice(int value) => value * 2;` khi gọi `twice(4)`?

A. `bool` có giá trị `true`  
B. `String` có nội dung `8`  
C. `int` có giá trị `8`  
D. Không có giá trị vì hàm mũi tên là `void`  

**Đáp án:** C. **Giải thích:** Biểu thức `value * 2` trả về số nguyên 8; kiểu trả về của hàm là `int`.

### Câu 7
Giải thích ngắn vì sao nên khai báo một biến trong phạm vi hẹp nhất đủ dùng.

**Đáp án:** Phạm vi hẹp giúp giới hạn nơi có thể đọc hoặc thay đổi biến, giảm nhầm lẫn và làm trách nhiệm của từng khối mã rõ hơn.

## 12. Tóm tắt kiến thức
- `if` chọn nhánh theo điều kiện `bool`; `switch` phù hợp khi so khớp nhiều giá trị cụ thể.
- `for` thường dùng khi cách duyệt rõ; `while` lặp đến khi điều kiện thay đổi.
- Kiểu trả về và kiểu tham số giúp hàm thể hiện dữ liệu vào, dữ liệu ra.
- Tham số vị trí dựa vào thứ tự; tham số đặt tên làm lời gọi dễ đọc, và giá trị mặc định cho phép bỏ qua tùy chọn.
- Arrow function phù hợp với biểu thức ngắn; phạm vi hẹp và hàm nhỏ giúp tổ chức logic dễ hiểu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart.
- Dart Language Tour
- Dart: Functions

## 14. Bài học tiếp theo
Tiếp tục với [List, Map, class và mô hình dữ liệu](./02-list-map-class-va-mo-hinh-du-lieu.md) để áp dụng điều kiện, vòng lặp và hàm lên các tập dữ liệu có cấu trúc.
