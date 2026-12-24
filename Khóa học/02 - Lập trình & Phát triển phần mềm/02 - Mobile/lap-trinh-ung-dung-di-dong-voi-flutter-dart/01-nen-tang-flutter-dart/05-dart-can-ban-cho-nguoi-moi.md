---
id: "flutter-dart--05"
title: "Dart căn bản cho người mới"
description: "Nhận biết và vận dụng các kiểu dữ liệu, biến, toán tử, null safety và cách đọc lỗi cơ bản trong Dart."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "bien-va-kieu-du-lieu", "null-safety"]
objectives:
  - "Giải thích sự khác nhau giữa var, final và const trong Dart."
  - "Nhận diện kiểu dữ liệu cơ bản và vận dụng suy luận kiểu, toán tử, nội suy chuỗi."
  - "Phân biệt giá trị nullable và non-nullable, chọn cách xử lý hoặc ép kiểu phù hợp."
  - "Áp dụng quy ước đặt tên và đọc thông báo lỗi biên dịch để tìm vị trí cần sửa."
prerequisites:
  - "Bắt đầu dự án Flutter và công cụ phát triển"
assessment: true
---

# Dart căn bản cho người mới
> [!SUMMARY] Tóm tắt nhanh
> Bài này giới thiệu những mảnh ghép Dart cần dùng khi bắt đầu viết ứng dụng Flutter: biến, kiểu dữ liệu, toán tử và cách xử lý giá trị có thể vắng mặt. Nắm các quy tắc này giúp bạn diễn đạt ý định rõ ràng và phát hiện lỗi sớm.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Flutter là framework giao diện, còn Dart là ngôn ngữ bạn dùng để viết logic và mô tả giao diện. Vì vậy, trước khi ghép các widget thành màn hình, bạn cần biết cách lưu dữ liệu, biểu diễn kiểu dữ liệu và tính toán giá trị. Bài này tạo nền tảng cho các chủ đề điều kiện, vòng lặp, hàm và mô hình dữ liệu ở phần tiếp theo của khóa học. Ví dụ xuyên suốt là ứng dụng theo dõi danh sách việc cần làm.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa `var`, `final` và `const` trong Dart.
- [ ] Nhận diện kiểu dữ liệu cơ bản và vận dụng suy luận kiểu, toán tử, nội suy chuỗi.
- [ ] Phân biệt giá trị nullable và non-nullable, chọn cách xử lý hoặc ép kiểu phù hợp.
- [ ] Áp dụng quy ước đặt tên và đọc thông báo lỗi biên dịch để tìm vị trí cần sửa.

## 3. Kiến thức cần chuẩn bị

Bạn nên biết mở dự án và chạy ứng dụng theo hướng dẫn trong [Bắt đầu dự án Flutter và công cụ phát triển](./04-bat-dau-du-an-flutter-va-cong-cu-phat-trien.md). Không cần biết trước Dart: các đoạn mã dưới đây có thể đọc riêng, và bạn có thể thử chúng trong một tệp Dart của dự án. Hãy nhớ rằng Flutter và Dart phối hợp với nhau: Flutter cung cấp framework, Dart cung cấp cú pháp và kiểu dữ liệu để viết chương trình.

## 4. Thử đoán trước

1. Nếu giá trị của biến không cần thay đổi sau khi tạo, nên cân nhắc khai báo nào?
2. Một biến lưu tên người dùng có thể chưa được nhập thì kiểu `String` đã đủ chưa?
3. Vì sao thông báo lỗi thường chỉ ra một dòng và một cột trong mã?

## 5. Kiến thức cốt lõi

### 5.1. Biến và kiểu dữ liệu

**Biến** (variable) là tên gắn với một giá trị để chương trình có thể sử dụng. Dart có các kiểu thường gặp như `int` cho số nguyên, `double` cho số thập phân, `num` cho cả hai nhóm số, `String` cho văn bản và `bool` cho đúng/sai.

```dart
int soViec = 3;
double tienDo = 0.5;
String tenDanhSach = 'Việc hôm nay';
bool daHoanTat = false;
```

Khi dùng `var`, Dart suy luận kiểu từ giá trị khởi tạo. `var soViec = 3;` được suy luận là `int`; sau đó không thể gán chuỗi vào biến này. Suy luận kiểu giảm phần khai báo lặp lại nhưng không có nghĩa là biến đó nhận mọi kiểu tùy ý.

| Cách khai báo | Ý nghĩa | Ví dụ phù hợp |
|---|---|---|
| `var` | Kiểu được suy luận; có thể gán lại giá trị cùng kiểu | `var dem = 0;` |
| `final` | Chỉ gán một lần; giá trị có thể được xác định khi chương trình chạy | `final taoLuc = DateTime.now();` |
| `const` | Hằng số phải biết tại thời điểm biên dịch | `const gioiHan = 20;` |

`final` và `const` đều ngăn việc gán lại biến, nhưng không đồng nghĩa. Chẳng hạn thời điểm hiện tại chỉ biết khi chương trình chạy nên có thể gán cho `final`, không thể dùng làm giá trị `const`.

### 5.2. Toán tử và nội suy chuỗi

**Toán tử** (operator) tạo ra giá trị mới từ một hoặc nhiều giá trị. Dart có phép số học như `+`, `-`, `*`, `/`, phép so sánh như `==`, `>`, và toán tử logic `&&`, `||`, `!`. Phép `/` cho kết quả số thập phân; khi cần chia lấy phần nguyên, dùng `~/`.

```dart
int viecDaXong = 2;
int tongViec = 5;
bool conViec = viecDaXong < tongViec;
int viecConLai = tongViec - viecDaXong;
String thongBao = 'Còn $viecConLai việc';
```

**Nội suy chuỗi** (string interpolation) chèn giá trị vào chuỗi bằng `$tenBien`. Với biểu thức dài hơn, đặt biểu thức trong `${...}`, ví dụ `'Tổng: ${2 + 3}'`. Cách này thường dễ đọc hơn việc nối nhiều chuỗi bằng `+`.

### 5.3. Null safety và kiểu nullable

**Null safety** (an toàn với giá trị rỗng) giúp phân biệt biến chắc chắn có giá trị với biến có thể chưa có. Mặc định, `String ten = 'An';` không nhận `null`. Muốn biểu diễn việc chưa có tên, khai báo `String? ten;`. Dấu `?` ở đây cho biết kiểu nullable.

Muốn dùng một giá trị nullable, hãy kiểm tra hoặc cung cấp phương án dự phòng. `ten ?? 'Khách'` chọn `'Khách'` nếu `ten` là `null`. `ten?.length` chỉ đọc độ dài khi `ten` có giá trị. Dấu `!` khẳng định với trình biên dịch rằng giá trị không null, nhưng nếu khẳng định sai, chương trình có thể lỗi khi chạy.

### 5.4. Ép kiểu và kiểm tra kiểu

**Ép kiểu** (type casting) chuyển hoặc khẳng định cách nhìn một giá trị. Dùng `is` để kiểm tra kiểu trước khi xử lý. Toán tử `as` khẳng định giá trị thuộc kiểu đích và có thể gây lỗi khi chạy nếu khẳng định sai. `as?` là cách ép kiểu có thể thất bại an toàn, trả về `null`.

Với dữ liệu đầu vào dạng chuỗi, một số phương thức chuyển đổi như `int.tryParse('12')` trả về `int?`: chuỗi hợp lệ cho số thì có kết quả, chuỗi không hợp lệ thì trả `null`. Đây là lựa chọn dễ xử lý hơn khi đầu vào chưa đáng tin.

### 5.5. Đặt tên và lần theo lỗi

Tên biến nên mô tả vai trò, chẳng hạn `soViecDaHoanTat`; tên kiểu và lớp thường viết `PascalCase`, còn biến và hàm viết `lowerCamelCase`. Hằng số Dart thường dùng `lowerCamelCase` như `const gioiHanViec = 20;`. Tên rõ nghĩa giúp bạn đọc lại mã và tìm lỗi nhanh hơn.

Khi biên dịch báo lỗi, hãy đọc vị trí trước, rồi đọc nội dung: lỗi ở đâu, Dart mong kiểu gì, chương trình đang cung cấp gì. Sau đó kiểm tra dòng được nêu và một vài dòng lân cận. Một dấu `;`, dấu ngoặc hoặc kiểu nullable sai có thể khiến thông báo xuất hiện ở vị trí kế tiếp.

```mermaid
flowchart TD
  A["Đọc vị trí lỗi"] --> B["Đọc kiểu mong đợi"]
  B --> C["Đối chiếu giá trị thực tế"]
  C --> D["Sửa một nguyên nhân"]
  D --> E["Biên dịch lại"]
```

## 6. Giải thích chi tiết

Khai báo kiểu tường minh hữu ích khi người đọc cần biết rõ dữ liệu được mong đợi, ví dụ `int soLuong`. `var` gọn hơn với giá trị hiển nhiên. Hãy ưu tiên sự dễ hiểu: `var tong = 10;` đã rõ kiểu, còn kiểu trả về từ biểu thức phức tạp có thể cần khai báo tường minh để tránh nhầm.

`final` phù hợp với giá trị chỉ xác định một lần trong thời gian chạy, như thời điểm tạo tác vụ. `const` phù hợp với giá trị cố định biết trước khi chạy, như nhãn hoặc giới hạn mặc định. Dùng `const` không làm mọi đối tượng có thể thay đổi bên trong tự động bất biến; nó biểu thị hằng số ở biểu thức được khai báo.

> [!TIP] Chọn khai báo
> Nếu giá trị cần cập nhật, dùng khai báo biến có thể gán lại. Nếu chỉ gán một lần, cân nhắc `final`. Nếu giá trị cố định tại thời điểm biên dịch, dùng `const`.

Null safety không loại bỏ mọi lỗi liên quan dữ liệu thiếu. Nó buộc mã phải thể hiện rõ trường hợp đó. Ví dụ, tên tùy chọn có thể vắng mặt, nhưng tổng số việc cần hoàn thành thường nên luôn là một số. Chọn `String?` chỉ khi `null` có ý nghĩa trong mô hình của bạn; đừng thêm `?` cho mọi biến để né lỗi.

> [!WARNING] Dùng dấu chấm than
> Toán tử `!` không kiểm tra dữ liệu cho bạn. Chỉ dùng khi đã có căn cứ chắc chắn giá trị khác `null`; nếu không, ưu tiên kiểm tra, `??` hoặc xử lý nhánh phù hợp.

Ép kiểu và chuyển đổi dữ liệu cũng khác nhau. `as` nói rằng giá trị vốn đã thuộc kiểu tương thích; `int.tryParse` thực sự diễn giải chuỗi thành số và cho phép thất bại. Với dữ liệu người dùng hoặc dữ liệu bên ngoài, kiểm tra và chuyển đổi có kiểm soát thường an toàn hơn một khẳng định kiểu.

## 7. Ví dụ minh họa

Giả sử màn hình việc cần làm nhận tổng số việc và số việc đã hoàn tất. Tên danh sách có thể chưa được đặt. Ta muốn hiển thị một câu trạng thái dễ hiểu.

```dart
void main() {
  const tongViec = 5;
  final viecDaXong = 2;
  String? tenDanhSach;

  final viecConLai = tongViec - viecDaXong;
  final tenHienThi = tenDanhSach ?? 'Danh sách của tôi';
  final thongBao = '$tenHienThi còn $viecConLai việc';

  print(thongBao);
}
```

1. `tongViec` là `const` vì số 5 cố định ngay trong mã.
2. `viecDaXong` là `final` vì chỉ cần gán một lần trong ví dụ.
3. `tenDanhSach` là `String?` vì ban đầu có thể chưa có tên.
4. Toán tử trừ tính số việc còn lại; `??` chọn tên dự phòng khi thiếu tên.
5. Nội suy chuỗi kết hợp các giá trị thành thông báo mà không cần nối chuỗi thủ công.

## 8. Thực hành

Tạo một hàm `main` mô tả một danh sách mua sắm. Khai báo số mặt hàng cố định, số mặt hàng đã mua, tên cửa hàng có thể chưa biết; tính số mặt hàng còn lại và tạo thông báo có tên dự phòng. Dùng `final` hoặc `const` phù hợp, rồi thử thay tên thành một chuỗi thật.

- [ ] Dùng kiểu số nguyên cho các số đếm.
- [ ] Dùng `String?` cho tên có thể vắng mặt.
- [ ] Dùng `??` để chọn tên mặc định.
- [ ] Dùng nội suy chuỗi để tạo thông báo.
- [ ] Đọc và sửa lỗi biên dịch nếu cố gán chuỗi vào biến số nguyên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```dart
void main() {
  const tongMatHang = 8;
  final daMua = 3;
  String? tenCuaHang;

  final conLai = tongMatHang - daMua;
  final tenHienThi = tenCuaHang ?? 'Cửa hàng quen';
  final thongBao = '$tenHienThi: còn $conLai mặt hàng';
  print(thongBao);
}
```

Tổng số mặt hàng được biết cố định trong mã nên dùng `const`; số đã mua chỉ gán một lần nên dùng `final`. Tên cửa hàng nullable phản ánh khả năng chưa có dữ liệu.
</details>

## 9. Những lỗi thường gặp

- **Nhầm `final` với `const`** — cả hai đều không cho gán lại, nhưng `const` cần giá trị biết tại thời điểm biên dịch; `final` có thể nhận giá trị lúc chạy.
- **Nhầm suy luận kiểu với kiểu động** — `var x = 1` vẫn có kiểu được suy luận là `int`, không cho gán tùy tiện giá trị thuộc kiểu khác.
- **Nhầm nullable với chuỗi rỗng** — `null` biểu thị không có giá trị; `''` là một chuỗi có độ dài bằng không.
- **Nhầm `as` với chuyển đổi an toàn** — `as` khẳng định kiểu và có thể lỗi lúc chạy; hãy kiểm tra hoặc dùng phương thức chuyển đổi có xử lý thất bại.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích sự khác nhau giữa `var`, `final` và `const` bằng ví dụ của riêng bạn.
2. Mô tả cách Dart suy luận kiểu và một giới hạn của suy luận đó.
3. Nêu tình huống nên dùng kiểu nullable, cùng một cách cung cấp giá trị dự phòng.
4. Khi gặp lỗi biên dịch, bạn sẽ đọc vị trí và nội dung lỗi theo thứ tự nào?

## 11. Câu hỏi ôn tập

### Câu 1

Khai báo nào phù hợp với một giá trị chỉ được gán một lần và chỉ xác định khi chương trình chạy?

A. `final taoLuc = DateTime.now();`  
B. `const taoLuc = DateTime.now();`  
C. `String? taoLuc = null;`  
D. `var taoLuc;`  

**Đáp án:** A. **Giải thích:** `final` được gán một lần và có thể nhận giá trị lúc chạy. `DateTime.now()` không phải hằng biểu thức thời điểm biên dịch nên không phù hợp với `const`.

### Câu 2

Trong khai báo `var dem = 4;`, Dart suy luận kiểu ban đầu của `dem` là gì?

A. `String`  
B. `int`  
C. `bool`  
D. `dynamic`  

**Đáp án:** B. **Giải thích:** Giá trị khởi tạo `4` là số nguyên nên Dart suy luận `dem` là `int`; `var` không tự biến biến thành kiểu tùy ý.

### Câu 3

Biến `ghiChu` có thể chưa có nội dung. Khai báo nào thể hiện rõ điều đó?

A. `String ghiChu = '';`  
B. `final ghiChu = '';`  
C. `String? ghiChu;`  
D. `const ghiChu = null;`  

**Đáp án:** C. **Giải thích:** `String?` là kiểu chuỗi nullable và cho phép giá trị `null`. Chuỗi rỗng vẫn là một chuỗi, còn `const null` không thể hiện kiểu chuỗi nullable cần thiết.

### Câu 4

Bạn muốn chuyển chuỗi nhập vào thành số nguyên và nhận biết trường hợp chuỗi không hợp lệ. Cách nào phù hợp?

A. Dùng `chuoi as int` để Dart tự diễn giải chuỗi.  
B. Gắn `!` vào chuỗi để chuyển thành số.  
C. Dùng `chuoi.length` vì độ dài luôn là số nguyên.  
D. Dùng `int.tryParse(chuoi)` rồi xử lý kết quả có thể là `null`.  

**Đáp án:** D. **Giải thích:** `int.tryParse` thử diễn giải chuỗi thành số nguyên và trả về `null` nếu không thành công. `as` không phân tích nội dung chuỗi, còn `!` chỉ khẳng định không null.

### Câu 5

Bạn muốn tạo chuỗi chứa giá trị biến `conLai`. Cú pháp nào dùng nội suy chuỗi đúng?

A. `'Còn $conLai việc'`  
B. `'Còn #conLai việc'`  
C. `'Còn {conLai} việc'`  
D. `'Còn %conLai việc'`  

**Đáp án:** A. **Giải thích:** Dart dùng dấu `$` trước tên biến trong chuỗi; dấu `${...}` dùng khi cần đưa biểu thức vào chuỗi.

### Câu 6

Trong Dart, cách nào giúp xử lý giá trị nullable mà không khẳng định mù rằng nó khác `null`? (chọn nhiều)

A. Dùng `giaTri ?? macDinh` để cung cấp giá trị dự phòng.  
B. Dùng `giaTri!` dù chưa kiểm tra vì toán tử tự loại bỏ `null` an toàn.  
C. Kiểm tra `giaTri != null` trước khi truy cập giá trị.  
D. Đổi kiểu thành `dynamic` để trình biên dịch tự bỏ qua khả năng `null`.  

**Đáp án:** A, C. **Giải thích:** `??` chọn giá trị dự phòng khi bên trái là `null`, còn phép kiểm tra cho phép xử lý rõ nhánh có giá trị. `!` chỉ khẳng định và có thể gây lỗi lúc chạy; `dynamic` không xử lý sự vắng mặt an toàn.

### Câu 7

Đúng hay sai: Trong Dart, nhận định “Toán tử `!` kiểm tra an toàn rằng giá trị nullable khác `null` trước khi sử dụng” là đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `!` khẳng định với trình biên dịch rằng giá trị khác `null`; nó không tự kiểm tra an toàn. Nếu giá trị thực sự là `null`, chương trình có thể lỗi khi chạy.

### Câu 8

Vì sao nên đọc cả vị trí lẫn nội dung của một lỗi biên dịch Dart?

**Đáp án:** Vị trí giúp xác định dòng cần xem, còn nội dung cho biết kiểu hoặc cú pháp mà Dart mong đợi. Đối chiếu hai thông tin với đoạn mã lân cận giúp tìm nguyên nhân và sửa có chủ đích.
## 12. Tóm tắt kiến thức

- Dart có các kiểu cơ bản như `int`, `double`, `String` và `bool`; `var` cho phép suy luận kiểu từ giá trị ban đầu.
- `final` chỉ gán một lần và có thể xác định lúc chạy; `const` phải là hằng biết lúc biên dịch.
- Toán tử tạo giá trị mới; nội suy `$ten` hoặc `${bieuThuc}` chèn dữ liệu vào chuỗi.
- Kiểu nullable viết với `?`; dùng kiểm tra, `??` hoặc cách xử lý rõ ràng trước khi sử dụng.
- Dùng ép kiểu có chủ đích, tên nhất quán và thông báo biên dịch để tìm lỗi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart
- Dart language tour
- Dart: Variables, built-in types, operators, and type system

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Nền tảng Flutter và Dart](./06-on-tap-nen-tang-flutter-va-dart.md) để củng cố nền tảng trước khi chuyển sang điều kiện, vòng lặp và hàm.
