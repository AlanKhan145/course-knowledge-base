---
id: "flutter-dart--16"
title: "Biểu mẫu và tương tác người dùng"
description: "Tạo biểu mẫu Flutter có nhập liệu, lựa chọn, kiểm tra hợp lệ và xử lý gửi dữ liệu rõ ràng."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["flutter", "dart", "forms", "user-input"]
objectives:
  - "Giải thích vai trò của TextField, controller, Form và validator trong biểu mẫu."
  - "Vận dụng bàn phím, focus và điều khiển nhập liệu phù hợp với từng trường."
  - "Tạo lựa chọn bằng checkbox và kiểm tra dữ liệu trước khi gửi biểu mẫu."
  - "Xử lý gửi biểu mẫu hợp lệ và hiển thị lỗi để người dùng sửa."
prerequisites:
  - "Điều hướng và truyền dữ liệu giữa màn hình"
assessment: true
---

# Biểu mẫu và tương tác người dùng

> [!SUMMARY] Tóm tắt nhanh
> Biểu mẫu giúp ứng dụng thu thập dữ liệu có cấu trúc và phản hồi ngay khi dữ liệu chưa hợp lệ. Nắm được cách nhập, kiểm tra và gửi dữ liệu giúp giảm lỗi và làm rõ bước tiếp theo cho người dùng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ứng dụng di động thường cần nhận tên, email, mật khẩu, lựa chọn hoặc sự đồng ý từ người dùng. Nếu chỉ đặt các ô nhập cạnh nhau, ứng dụng vẫn cần một cách gom dữ liệu, báo lỗi và quyết định khi nào được tiếp tục. Flutter cung cấp các widget và cơ chế để xây dựng luồng đó ngay trong giao diện. Bài này nối tiếp nội dung điều hướng: sau khi người dùng nhập dữ liệu, ứng dụng có thể kiểm tra rồi chuyển sang màn hình tiếp theo với dữ liệu phù hợp.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của TextField, controller, Form và validator trong biểu mẫu.
- [ ] Vận dụng bàn phím, focus và điều khiển nhập liệu phù hợp với từng trường.
- [ ] Tạo lựa chọn bằng checkbox và kiểm tra dữ liệu trước khi gửi biểu mẫu.
- [ ] Xử lý gửi biểu mẫu hợp lệ và hiển thị lỗi để người dùng sửa.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Điều hướng và truyền dữ liệu giữa màn hình](./04-dieu-huong-va-truyen-du-lieu-giua-man-hinh.md), nhất là cách một màn hình nhận dữ liệu từ màn hình khác.

Hai khái niệm cần nhớ: widget mô tả một phần giao diện; trạng thái là dữ liệu có thể thay đổi và khiến giao diện được dựng lại. Dữ liệu đang gõ vào ô nhập thường thay đổi liên tục, nên cần chọn cách đọc và quản lý nó phù hợp.

## 4. Thử đoán trước

1. Vì sao nút gửi biểu mẫu không nên xử lý dữ liệu trước khi kiểm tra?
2. Khi nào cần controller thay vì chỉ đọc dữ liệu lúc gửi?
3. Nếu người dùng chưa đánh dấu checkbox “Tôi đồng ý”, biểu mẫu nên phản hồi thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Ô nhập văn bản và controller

**TextField** (ô nhập văn bản) nhận nội dung do người dùng gõ. Có thể đặt nhãn, gợi ý, kiểu bàn phím và giới hạn cách nhập. **TextEditingController** (bộ điều khiển văn bản) cho phép đọc hoặc thay đổi nội dung của TextField, cũng như theo dõi thay đổi khi cần.

Nếu chỉ cần đọc giá trị khi gửi, có thể dùng callback `onSaved` của `TextFormField` hoặc cập nhật một biến trạng thái qua `onChanged`. Controller hữu ích khi cần đọc ngay, đặt giá trị ban đầu, xóa nội dung hoặc đồng bộ nhiều hành động. Controller được tạo trong `State` và phải được giải phóng bằng `dispose`.

### 5.2. Form và validator

**Form** (biểu mẫu) gom các trường nhập có liên quan dưới một `GlobalKey<FormState>`. **validator** (hàm kiểm tra hợp lệ) nhận giá trị của trường và trả về `null` nếu hợp lệ, hoặc một chuỗi lỗi nếu chưa hợp lệ. `TextFormField` kết hợp trường nhập với cơ chế của Form.

Khi gọi `formKey.currentState!.validate()`, Flutter chạy validator của các trường trong Form. Các trường không hợp lệ hiện thông báo lỗi tương ứng. Chỉ khi kết quả là `true` mới nên xử lý gửi. Validator thường kiểm tra điều kiện cục bộ như không để trống hoặc có định dạng cơ bản; nó không thay thế việc xác thực an toàn ở máy chủ.

### 5.3. Bàn phím và focus

**keyboard type** (kiểu bàn phím) gợi ý bố cục bàn phím phù hợp, chẳng hạn `TextInputType.emailAddress` cho email hoặc `TextInputType.number` cho dữ liệu số. Đây là gợi ý nhập liệu, không phải bảo đảm rằng giá trị người dùng nhập đã hợp lệ.

**focus** (tiêu điểm nhập) cho biết trường nào đang nhận thao tác gõ. `FocusNode` có thể chủ động chuyển focus, còn `FocusScope.of(context).unfocus()` thường được dùng để ẩn bàn phím khi gửi biểu mẫu. `textInputAction` có thể đổi nhãn nút trên bàn phím, ví dụ thành “Tiếp” hoặc “Xong”; khi chọn hành động, ứng dụng có thể chuyển focus sang trường kế tiếp.

### 5.4. Checkbox và lựa chọn

**Checkbox** (ô đánh dấu) biểu diễn một lựa chọn bật hoặc tắt, như đồng ý điều khoản. Checkbox không tự giữ trạng thái ứng dụng: widget nhận giá trị `value` và gọi `onChanged` khi người dùng tương tác; ứng dụng cập nhật trạng thái rồi dựng lại giao diện.

Với dữ liệu lựa chọn loại trừ nhau, chẳng hạn chọn một phương thức liên hệ trong nhiều phương thức, dùng radio hoặc dropdown phù hợp hơn checkbox. Checkbox phù hợp khi từng lựa chọn độc lập và có thể chọn nhiều mục.

### 5.5. Luồng xử lý biểu mẫu

```mermaid
flowchart TD
  A["Người dùng nhập dữ liệu"] --> B["Chọn lựa chọn nếu cần"]
  B --> C["Nhấn nút gửi"]
  C --> D["Chạy validator"]
  D --> E["Có lỗi thì hiển thị lỗi"]
  D --> F["Hợp lệ thì xử lý dữ liệu"]
  F --> G["Phản hồi hoặc điều hướng"]
```

Luồng này tách rõ việc thu thập dữ liệu khỏi quyết định gửi. Lỗi được trình bày sát trường nhập để người dùng biết cần sửa gì.

## 6. Giải thích chi tiết

Một biểu mẫu có thể chứa tên, email và checkbox đồng ý. Trước khi gửi, cần phân biệt ba việc: lấy giá trị, kiểm tra giá trị, và thực hiện hành động. Nếu trộn tất cả trong callback nút bấm, logic dễ khó đọc; tách validator theo trường giúp quy tắc gắn với nơi nhập dữ liệu.

Với dữ liệu văn bản, có thể chọn `TextEditingController` hoặc lưu giá trị vào biến thông qua `onChanged` / `onSaved`. Controller cho phép đọc nội dung ở nhiều thời điểm nhưng phải quản lý vòng đời. Với một biểu mẫu đơn giản chỉ xử lý khi gửi, callback lưu giá trị có thể tránh phải quản lý nhiều controller.

> [!TIP] Phản hồi đúng chỗ
> Thông báo lỗi nên cụ thể và đặt cạnh trường liên quan, chẳng hạn “Email không được để trống”. Khi có lỗi, giữ lại dữ liệu đã nhập để người dùng chỉ sửa phần cần thiết.

Bàn phím phù hợp giúp nhập thuận tiện hơn nhưng không kiểm tra dữ liệu thay cho ứng dụng. Người dùng có thể dán văn bản, dùng bàn phím khác hoặc gửi dữ liệu từ môi trường không chuẩn. Vì vậy, validator vẫn cần kiểm tra giá trị thực tế. Những quy tắc phụ thuộc máy chủ, như tài khoản đã tồn tại hay chưa, cần được xác nhận ở bước xử lý dữ liệu và phản hồi lỗi rõ ràng.

> [!WARNING] Không tin dữ liệu đầu vào
> Việc một trường có bàn phím số hoặc email không chứng minh giá trị hợp lệ. Hãy kiểm tra dữ liệu trước khi dùng, và không xem kiểm tra ở giao diện là biện pháp bảo vệ duy nhất.

Focus ảnh hưởng trực tiếp đến trải nghiệm: sau khi điền email, bàn phím có thể đưa người dùng sang trường tiếp theo; sau khi gửi, ẩn bàn phím để làm rõ kết quả. Tuy nhiên, đừng chuyển focus bất ngờ khi người dùng vẫn đang sửa trường hiện tại.

Checkbox có trạng thái có thể là `bool?`, đặc biệt nếu cần biểu diễn trạng thái chưa xác định. Với yêu cầu đồng ý bắt buộc, ứng dụng có thể lưu boolean riêng rồi kiểm tra khi gửi, hoặc hiển thị lỗi gần checkbox. Không nên coi việc bấm nút gửi là đồng nghĩa với đồng ý.

## 7. Ví dụ minh họa

Giả sử màn hình đăng ký cần email và xác nhận người dùng đã đồng ý điều khoản. Ta dùng Form để kiểm tra email không rỗng, checkbox có trạng thái riêng, rồi chỉ xử lý khi cả hai điều kiện đạt.

1. Tạo `GlobalKey<FormState>` trong `State` để gọi validate.
2. Dùng `TextFormField` với bàn phím email và validator trả lỗi nếu nội dung rỗng.
3. Tạo checkbox được điều khiển bởi biến `_accepted`; cập nhật biến trong `setState`.
4. Trong nút gửi, gọi `validate()`. Nếu email hợp lệ nhưng checkbox chưa được chọn, hiện thông báo. Nếu cả hai đúng, mới tiếp tục xử lý.
5. Khi widget bị hủy, giải phóng `FocusNode` nếu đã tạo. Ví dụ dưới đây không dùng controller nên không cần giải phóng controller.

```dart
class SignupForm extends StatefulWidget {
  const SignupForm({super.key});

  @override
  State<SignupForm> createState() => _SignupFormState();
}

class _SignupFormState extends State<SignupForm> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  bool _accepted = false;

  @override
  void dispose() {
    _emailController.dispose();
    super.dispose();
  }

  void _submit() {
    FocusScope.of(context).unfocus();
    final valid = _formKey.currentState!.validate();

    if (!valid || !_accepted) {
      if (!_accepted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Bạn cần đồng ý điều khoản.')),
        );
      }
      return;
    }

    final email = _emailController.text.trim();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Đã nhận đăng ký cho $email')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Form(
      key: _formKey,
      child: Column(
        children: [
          TextFormField(
            controller: _emailController,
            keyboardType: TextInputType.emailAddress,
            textInputAction: TextInputAction.done,
            decoration: const InputDecoration(labelText: 'Email'),
            validator: (value) {
              if (value == null || value.trim().isEmpty) {
                return 'Hãy nhập email.';
              }
              if (!value.contains('@')) {
                return 'Email cần có ký tự @.';
              }
              return null;
            },
          ),
          CheckboxListTile(
            value: _accepted,
            onChanged: (value) {
              setState(() => _accepted = value ?? false);
            },
            title: const Text('Tôi đồng ý điều khoản'),
            controlAffinity: ListTileControlAffinity.leading,
          ),
          ElevatedButton(
            onPressed: _submit,
            child: const Text('Đăng ký'),
          ),
        ],
      ),
    );
  }
}
```

Điều kiện `contains('@')` chỉ là kiểm tra đơn giản để minh họa, không xác nhận email tồn tại hay đáp ứng mọi quy tắc định dạng. Thông báo SnackBar cho checkbox giúp ví dụ ngắn gọn; trong ứng dụng thực tế, có thể đặt thông báo gần checkbox để dễ nhận biết hơn.

## 8. Thực hành

Tạo một biểu mẫu đặt lịch gồm tên, email, lựa chọn “Nhận nhắc lịch” và nút gửi. Tên và email không được để trống; email cần có ký tự `@`. Khi gửi hợp lệ, hiển thị thông báo đã nhận yêu cầu.

- [ ] Dùng `Form` và `GlobalKey<FormState>`.
- [ ] Dùng `TextFormField` cho tên và email.
- [ ] Chọn kiểu bàn phím phù hợp cho email.
- [ ] Thêm checkbox có trạng thái được cập nhật bằng `setState`.
- [ ] Chỉ xử lý gửi sau khi validator thành công.
- [ ] Giải phóng mọi controller đã tạo trong `dispose`.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Tạo hai `TextEditingController` trong `State` và gọi `dispose` cho cả hai. Bọc hai `TextFormField` cùng checkbox trong `Form`; validator của tên kiểm tra chuỗi sau `trim()` không rỗng, validator của email kiểm tra không rỗng và có `@`. Dùng `CheckboxListTile` với biến boolean `_remind`, cập nhật biến trong `setState`. Trong callback gửi, gọi `validate()`; nếu hợp lệ, ẩn bàn phím bằng `unfocus()` và hiển thị SnackBar xác nhận đã nhận yêu cầu. Checkbox nhắc lịch là lựa chọn tùy chọn nên không cần chặn gửi khi chưa chọn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểu bàn phím với kiểm tra dữ liệu** — bàn phím chỉ gợi ý cách nhập; validator vẫn phải kiểm tra giá trị.
- **Nhầm controller với Form** — controller quản lý nội dung một trường; Form gom trạng thái kiểm tra của nhiều trường.
- **Nhầm checkbox với lựa chọn loại trừ nhau** — checkbox độc lập, radio hoặc dropdown phù hợp hơn khi chỉ được chọn một mục.
- **Nhầm validate thành gửi dữ liệu** — validate chỉ kiểm tra và hiển thị lỗi; gửi là bước tiếp theo sau khi dữ liệu hợp lệ.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả vai trò của `TextEditingController` bằng một ví dụ.
2. Vì sao `Form` cần `GlobalKey<FormState>`?
3. Khi nào nên dùng checkbox, khi nào nên dùng radio hoặc dropdown?
4. Nêu thứ tự từ lúc nhấn gửi đến lúc ứng dụng xử lý dữ liệu hợp lệ.

## 11. Câu hỏi ôn tập

### Câu 1

Widget nào thường dùng để gom nhiều trường nhập và chạy kiểm tra hợp lệ?

A. `Form`  
B. `Scaffold`  
C. `FocusScope`  
D. `Checkbox`  

**Đáp án:** A. **Giải thích:** `Form` gom các trường biểu mẫu và cho phép gọi validate; các lựa chọn còn lại phục vụ bố cục, focus hoặc lựa chọn dạng đánh dấu.

### Câu 2

`TextEditingController` thường hữu ích nhất khi nào?

A. Khi cần tạo một nút gửi có màu tùy chỉnh.  
B. Khi cần đọc, đặt hoặc xóa nội dung của một ô nhập từ mã.  
C. Khi muốn tự động xác nhận email tồn tại trên máy chủ.  
D. Khi cần thay thế hoàn toàn mọi validator trong biểu mẫu.  

**Đáp án:** B. **Giải thích:** Controller điều khiển nội dung văn bản của trường; nó không xác thực máy chủ hay thay thế Form.

### Câu 3

Hàm `validator` của `TextFormField` nên trả về gì khi dữ liệu hợp lệ?

A. Chuỗi rỗng để báo không có lỗi.  
B. `false` để Form cho phép gửi.  
C. `null` để biểu thị hợp lệ.  
D. Một `FocusNode` để chuyển sang trường kế tiếp.  

**Đáp án:** C. **Giải thích:** Validator trả `null` khi hợp lệ và chuỗi lỗi khi không hợp lệ; các kiểu còn lại không đúng hợp đồng của validator.

### Câu 4

Trường hợp nào phù hợp nhất với checkbox?

A. Người dùng phải chọn đúng một trong ba phương thức giao hàng.  
B. Người dùng cần chọn một mục trong danh sách dài có tìm kiếm.  
C. Ứng dụng cần nhập một chuỗi email.  
D. Người dùng có thể bật hoặc tắt tùy chọn nhận nhắc lịch.  

**Đáp án:** D. **Giải thích:** Checkbox biểu diễn lựa chọn độc lập bật hoặc tắt; email dùng trường văn bản, còn lựa chọn loại trừ nhau hợp với radio hoặc dropdown.

### Câu 5

Khi gửi biểu mẫu, những việc nào là hợp lý? (chọn nhiều)

A. Chạy validator trước khi xử lý dữ liệu.  
B. Dùng kiểu bàn phím để khẳng định mọi giá trị đều đúng.  
C. Hiển thị lỗi tại trường chưa hợp lệ.  
D. Chỉ tiếp tục gửi khi dữ liệu đạt các điều kiện cần thiết.  

**Đáp án:** A, C, D. **Giải thích:** Cần kiểm tra, hiển thị lỗi và chỉ xử lý khi hợp lệ; kiểu bàn phím chỉ là gợi ý nhập liệu.

### Câu 6

Đúng hay sai: Sau khi đặt `keyboardType` thành bàn phím email, ứng dụng không cần kiểm tra nội dung email nữa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bàn phím phù hợp không đảm bảo dữ liệu đúng; validator vẫn cần kiểm tra nội dung thực tế.

### Câu 7

Vì sao ứng dụng nên ẩn bàn phím hoặc chuyển focus hợp lý khi người dùng gửi biểu mẫu? **Đáp án:** Ẩn bàn phím giúp người dùng nhìn rõ phản hồi sau khi gửi. Chuyển focus đúng lúc giúp nhập lần lượt các trường và tránh thao tác thừa.

## 12. Tóm tắt kiến thức

- `TextField` và `TextFormField` nhận dữ liệu văn bản; controller cho phép đọc và điều khiển nội dung.
- `Form` gom trường nhập, còn validator trả `null` khi hợp lệ hoặc chuỗi lỗi khi không hợp lệ.
- Kiểu bàn phím và focus hỗ trợ thao tác thuận tiện nhưng không thay thế kiểm tra dữ liệu.
- Checkbox phù hợp với lựa chọn độc lập; radio hoặc dropdown dùng cho lựa chọn loại trừ nhau.
- Chỉ xử lý gửi sau khi đã kiểm tra hợp lệ và đưa phản hồi rõ ràng cho người dùng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình ứng dụng di động với Flutter và Dart
- Flutter: Form, TextFormField, TextEditingController, FocusNode, Checkbox

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Giao diện và tương tác](./06-on-tap-giao-dien-va-tuong-tac.md) để củng cố cách kết hợp widget, điều hướng và biểu mẫu trong một luồng giao diện.
