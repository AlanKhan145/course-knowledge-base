---
id: "cpp--05"
title: "Chuẩn bị editor và trình biên dịch cho dự án C++"
description: "Chọn editor và trình biên dịch phù hợp, hiểu vai trò của chúng, và chuẩn bị mã nguồn C++ ở dạng văn bản thuần túy."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "editor", "compiler"]
objectives:
  - "Giải thích được vai trò của editor và trình biên dịch trong quy trình tạo chương trình C++."
  - "Phân biệt được văn bản thuần túy với tài liệu có định dạng trình bày."
  - "So sánh được editor đơn giản và editor có hỗ trợ lập trình theo nhu cầu dự án."
  - "Liệt kê được các tiêu chí cơ bản để chuẩn bị công cụ cho một dự án C++."
prerequisites:
  - "Ôn tập: Nền tảng và bối cảnh"
assessment: true
---

# Chuẩn bị editor và trình biên dịch cho dự án C++

> [!SUMMARY] Tóm tắt nhanh
> Editor giúp bạn viết và lưu mã nguồn; trình biên dịch biến mã C++ thành chương trình có thể chạy. Chọn đúng công cụ và lưu đúng dạng văn bản giúp tránh lỗi khó nhận ra ngay từ đầu.

## 1. Tổng quan

Một chương trình C++ bắt đầu từ nội dung mà con người viết, nhưng máy tính cần một quy trình chuyển nội dung đó thành thứ có thể thực thi. Vì vậy, trước khi viết chương trình đầu tiên, ta cần một trình soạn thảo phù hợp và một trình biên dịch C++ có thể dùng trên hệ điều hành đang làm việc. Bài này tập trung vào cách chọn và chuẩn bị hai công cụ đó, chưa đi sâu vào lệnh terminal hay cấu trúc chương trình. Đây là bước mở đầu của module Công cụ và chương trình đầu tiên, nối kiến thức nền tảng với thực hành C++.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của editor và trình biên dịch trong quy trình tạo chương trình C++.
- [ ] Phân biệt được văn bản thuần túy với tài liệu có định dạng trình bày.
- [ ] So sánh được editor đơn giản và editor có hỗ trợ lập trình theo nhu cầu dự án.
- [ ] Liệt kê được các tiêu chí cơ bản để chuẩn bị công cụ cho một dự án C++.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập: Nền tảng và bối cảnh](../01-nen-tang-va-boi-canh/04-on-tap-nen-tang-va-boi-canh.md). Hai ý cần nhớ là mã nguồn là chỉ dẫn do con người viết, còn máy tính thực thi chương trình sau khi các chỉ dẫn được chuyển thành dạng phù hợp. Bạn chưa cần biết cú pháp C++ để hiểu vai trò của các công cụ trong bài này.

## 4. Thử đoán trước

1. Nếu viết mã trong một tài liệu có chữ in đậm, cỡ chữ và bố cục trang, điều gì có thể xảy ra khi lưu thành tệp mã nguồn?
2. Editor có tự biến nội dung đang gõ thành chương trình chạy được không?
3. Có phải editor càng nhiều tính năng thì càng bắt buộc phải dùng cho người mới?

## 5. Kiến thức cốt lõi

### 5.1. Hai điều kiện công cụ cơ bản

Để lập trình bằng một ngôn ngữ biên dịch như C hoặc C++, cần có **trình soạn thảo (editor)** để tạo và sửa mã nguồn, cùng **trình biên dịch (compiler)** để xử lý mã đó. Đây là hai vai trò, không nhất thiết là hai ứng dụng riêng: một môi trường phát triển tích hợp có thể gói editor, trình biên dịch và nhiều tiện ích trong cùng giao diện.

Tên ngôn ngữ cần khớp với công cụ. Trình biên dịch C xử lý chương trình C; dự án C++ cần trình biên dịch hỗ trợ C++. Dù ghi chú nhập môn thường nêu điều kiện cho C, nguyên tắc về editor và mã nguồn văn bản cũng áp dụng cho C++.

### 5.2. Mã nguồn cần là văn bản thuần túy

**Văn bản thuần túy (plain text)** lưu các ký tự nội dung mà không kèm thông tin trình bày như phông chữ, cỡ chữ hay màu sắc. Tệp mã nguồn C++ thường dùng phần mở rộng `.cpp`; ví dụ `main.cpp`. Tên phần mở rộng giúp người và công cụ nhận biết loại tệp, nhưng bản thân nó không biến nội dung thành C++ hợp lệ.

Tài liệu soạn thảo có định dạng phong phú có thể chứa dữ liệu trình bày hoặc ký tự đặc biệt ngoài phần bạn nhìn thấy. Mã nguồn cần được lưu như văn bản thuần túy để compiler đọc nội dung đúng như dự kiến. Một editor lập trình vẫn có thể tô màu cú pháp trên màn hình; màu sắc đó là cách hiển thị, không được chèn vào nội dung tệp như định dạng tài liệu.

### 5.3. Editor đơn giản và editor hỗ trợ lập trình

Ghi chú nhập môn đề xuất dùng editor đơn giản, chẳng hạn Notepad, vì dễ tiếp cận và lưu được văn bản thuần túy. Đây là một lựa chọn hợp lý để sửa một tệp ngắn hoặc làm quen với khái niệm mã nguồn. Tuy nhiên, Notepad không tự cung cấp toàn bộ tiện ích thường cần trong dự án C++.

Editor chuyên cho lập trình thường có tô màu cú pháp, thụt lề, tìm kiếm trong nhiều tệp, cảnh báo lỗi hoặc tích hợp thao tác build. Những tính năng ấy hỗ trợ người viết, nhưng không thay cho compiler và cũng không bảo đảm chương trình đúng. Người mới có thể bắt đầu bằng editor đơn giản; khi dự án có nhiều tệp, editor có hỗ trợ lập trình thường giúp điều hướng và phát hiện lỗi thuận tiện hơn.

| Tiêu chí | Editor văn bản đơn giản | Editor hỗ trợ lập trình |
|---|---|---|
| Viết và lưu văn bản thuần túy | Có | Có |
| Tô màu cú pháp, hỗ trợ thụt lề | Thường ít hoặc không có | Thường có |
| Tìm kiếm và điều hướng nhiều tệp | Cơ bản | Thường thuận tiện hơn |
| Thay thế compiler | Không | Không |
| Phù hợp | Tệp nhỏ, làm quen, chỉnh sửa nhanh | Dự án nhiều tệp, cần công cụ hỗ trợ |

### 5.4. Vai trò của compiler trong quy trình

**Biên dịch (compilation)** là quá trình compiler kiểm tra và chuyển mã nguồn C++ qua các bước cần thiết để tạo chương trình có thể thực thi trên môi trường đích. Compiler có thể báo lỗi nếu mã sai cú pháp hoặc không thể xử lý theo quy tắc ngôn ngữ. Thông báo lỗi là phản hồi để sửa mã, không phải bằng chứng rằng editor đã hỏng.

```mermaid
flowchart LR
    A["Mã C++ dạng văn bản"] --> B["Editor để viết và lưu"]
    B --> C["Compiler để kiểm tra và biên dịch"]
    C --> D["Chương trình có thể thực thi"]
```

### 5.5. Chọn công cụ theo dự án

Khi chuẩn bị máy để học C++, hãy xác định hệ điều hành, chọn một compiler C++ phù hợp, rồi chọn editor có thể lưu tệp plain text. Sau đó cần biết cách editor và compiler tìm thấy tệp của nhau; thao tác cụ thể sẽ được thực hành ở các bài tiếp theo. Với dự án dùng thư viện hoặc công cụ build, phiên bản và cấu hình compiler cũng có thể quan trọng, nhưng chưa cần cấu hình phức tạp ở bước làm quen.

## 6. Giải thích chi tiết

Editor và compiler giải quyết hai phần khác nhau. Editor là nơi bạn tạo nội dung; compiler đọc nội dung và tạo ra kết quả biên dịch. Có thể hình dung editor như giấy viết chỉ dẫn, còn compiler như người kiểm tra và chuyển chỉ dẫn ấy thành dạng máy có thể sử dụng. Nếu tệp bị lưu sai định dạng, compiler có thể không đọc được đúng mã dù nội dung trông có vẻ bình thường trên màn hình.

Vì sao không nên viết mã trong trình soạn thảo tài liệu thông minh? Những công cụ đó thường bổ sung ký tự định dạng, tự sửa dấu câu hoặc thay đổi dấu nháy. Một số ký tự nhìn gần giống nhau nhưng khác mã ký tự; cú pháp C++ có thể yêu cầu dấu nháy thẳng hoặc dấu gạch ngang thông thường. Lỗi kiểu này gây nhầm lẫn vì mắt người khó phân biệt. Dùng editor văn bản thuần túy giảm nguy cơ, còn editor lập trình cung cấp thêm tiện ích mà vẫn lưu nội dung mã dưới dạng văn bản.

> [!TIP] Mẹo
> Khi tạo tệp mã, đặt tên rõ ràng và dùng phần mở rộng phù hợp như `.cpp`. Hãy kiểm tra loại tệp thực sự được lưu, nhất là khi hệ thống ẩn phần mở rộng.

> [!WARNING] Cảnh báo
> Tô màu cú pháp chỉ giúp đọc mã. Nó không chứng minh mã biên dịch được, và một editor đẹp không thay thế compiler C++.

> [!NOTE] Ghi chú
> Notepad là ví dụ về editor đơn giản được khuyến khích trong tài liệu nhập môn. Với dự án C++ hiện đại, bạn có thể chọn editor khác nếu nó lưu plain text và phù hợp quy trình làm việc.

Giới hạn của việc chọn công cụ là mọi tiện ích bổ sung cũng có thể làm người mới phân tán khỏi phần cốt lõi. Ở giai đoạn đầu, chỉ cần hiểu nơi viết mã, nơi lưu mã, và công cụ nào chuyển mã thành chương trình. Cài nhiều plugin hay tối ưu giao diện không giúp giải quyết lỗi nếu chưa xác định đúng tệp và compiler.

## 7. Ví dụ minh họa

Giả sử bạn muốn tạo tệp đầu tiên cho một dự án C++ nhỏ trên máy cá nhân.

1. Chọn editor có thể lưu văn bản thuần túy. Notepad là lựa chọn tối giản; editor lập trình cũng được nếu bạn muốn có tô màu và thụt lề.
2. Tạo tệp tên `main.cpp`. Phần mở rộng `.cpp` thể hiện ý định đây là mã C++, còn nội dung tệp vẫn phải là plain text.
3. Chọn compiler C++ phù hợp với hệ điều hành. Nếu chỉ cài compiler C, bạn chưa có công cụ đúng cho dự án C++.
4. Dùng compiler để xử lý tệp. Nếu compiler báo lỗi, đọc thông báo và kiểm tra mã, tên tệp, hoặc cấu hình; đừng giả định editor đã tự tạo chương trình chạy được.

Lý do của trình tự này là mỗi công cụ có trách nhiệm riêng. Chuẩn bị đúng editor giúp mã được lưu đúng dạng; chuẩn bị đúng compiler giúp mã C++ được xử lý theo ngôn ngữ dự án.

## 8. Thực hành

Tự lập kế hoạch công cụ cho một dự án C++ mới. Ghi ra editor bạn sẽ chọn, vì sao nó lưu được plain text, compiler C++ bạn cần tìm cho hệ điều hành của mình, và cách bạn phân biệt chức năng của hai công cụ. Chưa cần cài đặt hay chạy lệnh ở bài này.

- [ ] Nêu được editor sẽ dùng và một lý do lựa chọn.
- [ ] Nêu được vì sao tệp mã phải là plain text.
- [ ] Nêu được compiler cần hỗ trợ C++.
- [ ] Viết một câu mô tả vai trò riêng của editor và compiler.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch đạt yêu cầu có thể chọn Notepad cho sự đơn giản hoặc một editor lập trình để có tô màu và điều hướng. Tệp mã cần được lưu dưới dạng văn bản thuần túy, chẳng hạn với tên `main.cpp`. Compiler phải hỗ trợ C++ trên hệ điều hành đang dùng; editor giúp viết và lưu, còn compiler kiểm tra và chuyển mã để tạo chương trình có thể thực thi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm editor với compiler** — editor viết và lưu mã; compiler xử lý mã để tạo chương trình.
- **Nhầm tài liệu có định dạng với plain text** — tài liệu có thể kèm thông tin trình bày; tệp mã cần lưu nội dung ký tự thuần túy.
- **Nhầm tô màu cú pháp với kiểm tra đúng sai** — màu sắc là hỗ trợ hiển thị; compiler mới kiểm tra và biên dịch.
- **Nhầm compiler C với compiler C++** — dự án cần công cụ hỗ trợ đúng ngôn ngữ, dù hai ngôn ngữ có nhiều điểm liên quan.

## 10. Giải thích bằng lời của bạn

1. Editor làm công việc gì trong quy trình tạo chương trình C++?
2. Vì sao mã nguồn cần được lưu thành văn bản thuần túy?
3. Khi nào editor đơn giản như Notepad là đủ, và khi nào editor hỗ trợ lập trình có ích?
4. Compiler nhận gì và tạo ra kết quả gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong quy trình tạo chương trình C++, công việc chính của editor là gì?

A. Viết và lưu nội dung mã nguồn dưới dạng văn bản.  
B. Chuyển mã nguồn thành chương trình có thể thực thi.  
C. Cài đặt hệ điều hành cần thiết cho dự án.  
D. Bảo đảm mọi lỗi logic được loại bỏ.  

**Đáp án:** A. **Giải thích:** Editor dùng để viết và lưu mã; chuyển đổi mã là vai trò của compiler, còn editor không thể bảo đảm hết lỗi logic.

### Câu 2

Một tệp mã nguồn C++ cần được lưu theo cách nào để compiler đọc nội dung mã dự kiến?

A. Dưới dạng trang trình bày có phông chữ và màu sắc.  
B. Dưới dạng ảnh chụp màn hình của mã.  
C. Dưới dạng văn bản thuần túy.  
D. Dưới dạng tài liệu có bố cục nhiều cột.  

**Đáp án:** C. **Giải thích:** Plain text lưu ký tự mã mà không kèm định dạng trình bày của tài liệu.

### Câu 3

Điều nào mô tả chính xác nhất vai trò của compiler C++?

A. Tạo màu sắc để phân biệt từ khóa trong editor.  
B. Xử lý mã C++ để tạo chương trình có thể thực thi.  
C. Lưu dự án thành tài liệu có định dạng trang.  
D. Thay thế nhu cầu đặt tên và lưu tệp mã.  

**Đáp án:** B. **Giải thích:** Compiler xử lý mã C++ để tạo chương trình; các lựa chọn còn lại mô tả việc khác hoặc không đúng.

### Câu 4

Với dự án C++ nhỏ, bạn muốn dùng editor đơn giản và ít tính năng hỗ trợ lập trình. (chọn nhiều) Những nhận định nào hợp lý?

A. Notepad có thể dùng để viết và lưu mã dưới dạng văn bản thuần túy.  
B. Editor đơn giản tự biên dịch mã nếu tệp có đuôi `.cpp`.  
C. Bạn vẫn cần compiler hỗ trợ C++ để xử lý mã.  
D. Dùng editor đơn giản khiến mã không còn là C++.  

**Đáp án:** A, C. **Giải thích:** Notepad có thể lưu văn bản và compiler vẫn cần thiết; phần mở rộng không tự biên dịch, còn editor đơn giản không đổi ngôn ngữ của mã.

### Câu 5

Đúng hay sai: Tô màu cú pháp trong editor chứng minh mã C++ đã được compiler biên dịch thành công.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tô màu chỉ là hỗ trợ hiển thị; cần compiler xử lý mã để biết kết quả biên dịch.

### Câu 6

Giả sử một người viết mã trong tài liệu có định dạng và thấy một dấu nháy cong thay cho dấu nháy thẳng. Vì sao cách lưu này có thể gây lỗi?

A. Compiler chỉ chấp nhận tệp được tạo bởi editor trả phí.  
B. Dấu nháy cong luôn được hiểu là chú thích C++.  
C. Tài liệu có định dạng khiến mọi mã đều tự chuyển sang C.  
D. Ký tự đặc biệt hoặc ký tự thay thế có thể không khớp cú pháp cần thiết.  

**Đáp án:** D. **Giải thích:** Ký tự nhìn gần giống nhau có thể khác nhau, khiến compiler không nhận được cú pháp dự kiến.

### Câu 7

Trong dự án C++, hãy nêu ngắn gọn sự khác nhau giữa editor và compiler. **Đáp án:** Editor giúp viết và lưu mã nguồn; compiler đọc và xử lý mã C++ để tạo chương trình có thể thực thi, đồng thời báo lỗi khi không thể biên dịch.

## 12. Tóm tắt kiến thức

- Lập trình C++ cần editor để viết mã và compiler hỗ trợ C++ để xử lý mã.
- Mã nguồn cần được lưu dưới dạng văn bản thuần túy; tài liệu có định dạng có thể thêm ký tự gây nhầm lẫn.
- Notepad là ví dụ editor đơn giản; editor lập trình có thêm tiện ích nhưng không thay thế compiler.
- Tô màu cú pháp hỗ trợ đọc mã, không chứng minh mã đúng hay đã biên dịch thành công.
- Chọn công cụ phù hợp hệ điều hành và quy mô dự án; hiểu đúng vai trò của từng công cụ trước khi cài thêm tiện ích.

## 13. Tài liệu tham khảo

- Lập trình C++ hiện đại từ nền tảng đến thực hành — ghi chú học của khóa.
- C++ Core Guidelines.

## 14. Bài học tiếp theo

[Compiler, IDE và thao tác terminal cơ bản](./02-compiler-ide-va-thao-tac-terminal-co-ban.md) sẽ giúp bạn phân biệt các công cụ và làm quen với cách tương tác qua terminal.
