---
id: "cpp--06"
title: "Compiler, IDE và thao tác terminal cơ bản"
description: "Phân biệt compiler, IDE và terminal, rồi chọn cách phù hợp để biên dịch, chạy và kiểm tra chương trình C++."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["c++", "lap-trinh", "compiler", "terminal"]
objectives:
  - "Giải thích vai trò của compiler, IDE và terminal trong quy trình làm chương trình C++."
  - "So sánh GNU Compiler và Visual Studio ở mức công cụ và môi trường phát triển."
  - "Liệt kê các thao tác terminal cơ bản phục vụ việc biên dịch, chạy và kiểm tra lỗi."
  - "Vận dụng terminal để xác định thư mục làm việc và thực hiện lệnh phù hợp."
prerequisites:
  - "Chuẩn bị editor và trình biên dịch cho dự án C++"
assessment: true
---

# Compiler, IDE và thao tác terminal cơ bản

> [!SUMMARY] Tóm tắt nhanh
> Compiler biến mã nguồn C++ thành chương trình có thể chạy; IDE gom nhiều công cụ phát triển vào một nơi, còn terminal cho phép điều khiển chúng bằng lệnh. Hiểu vai trò từng phần giúp bạn chọn cách làm việc và đọc lỗi chính xác hơn.

## 1. Tổng quan

Sau khi đã chuẩn bị editor và trình biên dịch cho dự án C++, bước kế tiếp là hiểu cách các công cụ này phối hợp. Một editor giúp viết mã, nhưng tự nó không nhất thiết biên dịch được chương trình. Bạn có thể làm việc qua IDE hoặc mở terminal để gọi trình biên dịch và chạy chương trình. Bài này tập trung vào cách phân biệt các thành phần đó; bài sau sẽ đi sâu vào tệp nguồn, tệp thực thi và lệnh biên dịch cụ thể.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của compiler, IDE và terminal trong quy trình làm chương trình C++.
- [ ] So sánh GNU Compiler và Visual Studio ở mức công cụ và môi trường phát triển.
- [ ] Liệt kê các thao tác terminal cơ bản phục vụ việc biên dịch, chạy và kiểm tra lỗi.
- [ ] Vận dụng terminal để xác định thư mục làm việc và thực hiện lệnh phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Chuẩn bị editor và trình biên dịch cho dự án C++](./01-chuan-bi-editor-va-trinh-bien-dich-cho-du-an-c.md). Hai ý cần nhớ: mã nguồn là văn bản chứa chỉ dẫn C++; trình biên dịch là công cụ chuyển mã đó thành dạng chương trình phù hợp với hệ thống.

## 4. Thử đoán trước

1. Nếu editor có nút “Run”, điều đó có nghĩa editor chính là compiler không?
2. Terminal có thể giúp phát hiện lỗi ở những thời điểm nào?
3. GNU Compiler và Visual Studio có cùng loại vai trò không?

## 5. Kiến thức cốt lõi

### 5.1. Compiler làm gì?

**Compiler** (trình biên dịch) đọc mã nguồn, kiểm tra nhiều quy tắc của ngôn ngữ và tạo ra kết quả biên dịch. Nếu mã sai cú pháp hoặc không thỏa yêu cầu của compiler, công cụ báo lỗi để người viết sửa. Nếu biên dịch thành công, chương trình có thể được chạy theo cách phù hợp với hệ điều hành.

Compiler không thay người viết quyết định chương trình cần làm gì. Nó cũng không đảm bảo chương trình đúng về ý nghĩa: một chương trình có thể biên dịch thành công nhưng tính sai do thuật toán sai. Vì vậy, ta cần cả việc đọc thông báo lỗi lẫn kiểm tra hành vi chương trình.

### 5.2. GNU Compiler và Visual Studio

**GNU Compiler Collection (GCC)** là bộ trình biên dịch miễn phí, thường được gọi ngắn là GNU Compiler. Nó có thể được cài đặt trên hầu hết các hệ thống máy tính, tùy hệ điều hành và cách cài đặt. GCC hỗ trợ C và C++ cùng một số ngôn ngữ khác.

**Visual Studio** là một **IDE** (môi trường phát triển tích hợp) phổ biến, có trình biên dịch tích hợp. IDE thường kết hợp editor, điều khiển quá trình build, hiển thị lỗi và công cụ gỡ lỗi trong cùng môi trường. Nói chính xác, Visual Studio là môi trường phát triển; compiler là một trong các thành phần có thể dùng bên trong nó.

| Thành phần | Vai trò chính | Cách thường gặp |
|---|---|---|
| GCC | Bộ công cụ biên dịch | Gọi compiler trực tiếp hoặc được IDE sử dụng |
| Visual Studio | IDE, gồm editor và công cụ phát triển | Mở dự án, build, chạy và gỡ lỗi qua giao diện |
| Terminal | Giao diện nhập lệnh | Gọi compiler, chạy chương trình và xem thông báo |

### 5.3. Terminal là gì?

**Terminal** (cửa sổ dòng lệnh) là giao diện để nhập và thực hiện lệnh trên máy tính. Bạn có thể dùng lệnh để di chuyển giữa thư mục, xem nội dung, gọi compiler hoặc khởi chạy chương trình. Terminal không phải compiler; nó là nơi bạn yêu cầu các chương trình khác thực hiện công việc.

**Shell** (trình thông dịch lệnh) là chương trình nhận lệnh trong terminal và xử lý chúng. Trên các hệ điều hành có thể có nhiều shell khác nhau, nên cú pháp và một số lệnh có thể khác nhau. Các khái niệm thư mục hiện hành và đường dẫn vẫn rất hữu ích dù tên lệnh cụ thể thay đổi.

### 5.4. Quy trình phối hợp

Một quy trình cơ bản có thể được hình dung như sau:

```mermaid
flowchart LR
A["Viết mã trong editor"] --> B["Gọi compiler qua IDE hoặc terminal"]
B --> C["Đọc kết quả và thông báo lỗi"]
C --> D["Sửa mã hoặc chạy chương trình"]
D --> A
```

Bạn có thể bắt đầu từ IDE để thao tác thuận tiện, hoặc từ terminal để thấy rõ lệnh nào được thực hiện. Dù chọn cách nào, compiler vẫn là thành phần thực hiện biên dịch.

### 5.5. Thao tác terminal đầu tiên

Các thao tác thường dùng gồm xem thư mục hiện tại, liệt kê tệp, chuyển thư mục, gọi compiler và chạy chương trình. Tên lệnh có thể khác theo hệ điều hành và shell. Điều quan trọng là biết terminal đang đứng ở đâu: nếu lệnh dùng tên tệp tương đối, nó thường được hiểu dựa trên thư mục hiện hành.

Giả sử dự án nằm trong thư mục `du-an-cpp`, còn tệp mã nguồn ở bên trong. Trước khi gọi compiler, hãy chuyển terminal vào đúng thư mục hoặc cung cấp đường dẫn phù hợp. Bài tiếp theo sẽ trình bày cụ thể hơn cách biên dịch từ terminal.

## 6. Giải thích chi tiết

Terminal hữu ích vì cho phép biên dịch, chạy chương trình và kiểm tra lỗi nhanh bằng lệnh. Khi compiler báo lỗi, bạn có thể xem tên tệp, vị trí và nội dung thông báo ngay trong đầu ra. Lệnh cũng dễ ghi lại để lặp lại thao tác. Trong dự án lớn, build có thể gồm nhiều bước; terminal giúp nhìn thấy các bước đó rõ hơn.

IDE phù hợp khi bạn muốn một nơi thống nhất để sửa mã, quản lý dự án và gỡ lỗi. Tuy nhiên, nút “Build” trong IDE không làm cho compiler biến mất: IDE điều phối compiler và các công cụ liên quan. Biết điều này giúp bạn hiểu vì sao cấu hình compiler, đường dẫn hoặc thư viện sai vẫn có thể gây lỗi dù thao tác qua giao diện.

> [!TIP] Mẹo
> Khi gặp lỗi, đọc dòng đầu tiên có tên tệp và vị trí trước, sau đó đọc nội dung. Lỗi xuất hiện sớm trong mã thường kéo theo nhiều thông báo phía sau.

> [!WARNING] Cảnh báo
> Biên dịch thành công không chứng minh chương trình cho kết quả đúng. Compiler kiểm tra quy tắc và tạo chương trình; bạn vẫn cần chạy thử với tình huống phù hợp.

> [!NOTE] Ghi nhớ
> GCC miễn phí và thường có thể cài trên hầu hết hệ thống máy tính. Khả năng cài cụ thể còn phụ thuộc hệ điều hành, gói phân phối và cấu hình máy.

## 7. Ví dụ minh họa

Giả sử Linh viết một chương trình C++ nhỏ trong `main.cpp` và muốn kiểm tra nó từ terminal.

1. Linh mở terminal trong thư mục dự án. Lý do: lệnh dùng tên `main.cpp` sẽ tìm tệp tương đối từ thư mục hiện tại.
2. Linh gọi một compiler C++ đã cài đặt. Terminal chuyển yêu cầu tới shell, shell tìm và chạy compiler.
3. Nếu compiler báo lỗi, Linh đọc vị trí và thông điệp, sửa mã trong editor, rồi biên dịch lại.
4. Nếu biên dịch thành công, Linh chạy chương trình và quan sát hành vi. Nếu kết quả không phù hợp, vấn đề có thể nằm ở logic chứ không phải cú pháp.

Có thể thực hiện chu trình tương tự trong Visual Studio: mở dự án, yêu cầu build, xem lỗi trong IDE rồi chạy chương trình. Hai cách khác nhau ở giao diện và mức độ hiển thị lệnh; vai trò của compiler vẫn giữ nguyên.

## 8. Thực hành

Tạo một thư mục thử nghiệm và một tệp C++ đơn giản. Không cần viết chương trình phức tạp; mục tiêu là xác định vai trò từng công cụ.

- [ ] Mở terminal và xác định thư mục hiện hành.
- [ ] Liệt kê nội dung thư mục, rồi chuyển đến thư mục chứa tệp mã nguồn.
- [ ] Dùng IDE hoặc compiler cài trên máy để yêu cầu biên dịch.
- [ ] Quan sát thông báo nếu có lỗi; sửa lỗi rồi thử lại.
- [ ] Chạy chương trình sau khi biên dịch và ghi lại điều bạn kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải đạt yêu cầu nếu bạn xác nhận terminal đang ở đúng thư mục, gọi được compiler hoặc lệnh build của IDE, đọc được kết quả biên dịch và chạy được chương trình. Nếu terminal không tìm thấy tệp, kiểm tra thư mục hiện hành hoặc đường dẫn. Nếu IDE build lỗi, xem thông báo compiler thay vì chỉ bấm Build nhiều lần.

</details>

## 9. Những lỗi thường gặp

- **Nhầm editor với compiler** — editor dùng để viết và sửa mã; compiler chuyển mã thành kết quả biên dịch.
- **Nhầm IDE với compiler** — IDE điều phối nhiều công cụ; compiler thường là một thành phần trong quy trình đó.
- **Nhầm terminal với shell** — terminal là giao diện cửa sổ; shell là chương trình xử lý lệnh được nhập.
- **Nhầm build thành công với chương trình đúng** — build chỉ cho biết bước biên dịch thành công; hành vi vẫn cần được chạy và kiểm tra.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả compiler làm gì với mã nguồn C++.
2. Hãy nêu một điểm khác nhau giữa GCC và Visual Studio.
3. Hãy giải thích vì sao terminal hữu ích khi biên dịch và kiểm tra lỗi.
4. Hãy kể quy trình bạn sẽ làm khi compiler báo lỗi.

## 11. Câu hỏi ôn tập

### Câu 1

Thành phần nào chịu trách nhiệm chính chuyển mã C++ thành kết quả biên dịch?

A. Editor dùng để sửa văn bản nguồn  
B. Compiler đọc và biên dịch mã nguồn  
C. Terminal hiển thị dấu nhắc lệnh  
D. Thư mục chứa các tệp dự án  

**Đáp án:** B. **Giải thích:** Compiler thực hiện biên dịch; editor, terminal và thư mục có vai trò khác.

### Câu 2

Mô tả nào phù hợp nhất với GNU Compiler Collection?

A. Một hệ điều hành chuyên dùng cho C++  
B. Một terminal có giao diện đồ họa để chạy chương trình  
C. Một bộ trình biên dịch miễn phí, có thể cài trên nhiều hệ thống  
D. Một định dạng tệp thực thi dùng chung cho mọi máy  

**Đáp án:** C. **Giải thích:** GCC là bộ trình biên dịch miễn phí và thường cài được trên hầu hết hệ thống, tùy môi trường.

### Câu 3

Visual Studio được mô tả chính xác nhất như thế nào?

A. Một IDE phổ biến có trình biên dịch tích hợp  
B. Một ngôn ngữ lập trình thay thế C++  
C. Một lệnh shell chỉ dùng để liệt kê tệp  
D. Một compiler không có editor hay công cụ nào khác  

**Đáp án:** A. **Giải thích:** Visual Studio là IDE, tích hợp compiler cùng những công cụ phát triển khác.

### Câu 4

Terminal hữu ích cho việc nào sau đây? (chọn nhiều)

A. Tự bảo đảm thuật toán luôn đúng  
B. Thay thế hoàn toàn mọi compiler  
C. Chạy chương trình bằng lệnh  
D. Biên dịch và xem thông báo lỗi  

**Đáp án:** C, D. **Giải thích:** Terminal cho phép gọi lệnh chạy chương trình, compiler và xem đầu ra hoặc lỗi.

### Câu 5

Đúng hay sai: Một chương trình biên dịch thành công chắc chắn có logic đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Compiler có thể chấp nhận chương trình có lỗi logic; cần chạy và kiểm tra hành vi.

### Câu 6

Nếu terminal báo không tìm thấy `main.cpp`, việc nào nên kiểm tra trước?

A. Đổi tên compiler thành tên tệp nguồn  
B. Cài lại IDE dù chưa xem thư mục  
C. Xóa terminal rồi tạo lại dự án  
D. Thư mục hiện hành hoặc đường dẫn đến tệp  

**Đáp án:** D. **Giải thích:** Tên tệp tương đối được tìm từ thư mục hiện hành; cần xác nhận vị trí hoặc dùng đường dẫn đúng.

### Câu 7

Vì sao người học C++ nên biết cả cách thao tác qua IDE lẫn terminal? **Đáp án:** IDE giúp gom các công cụ phát triển vào một môi trường, còn terminal cho phép gọi lệnh trực tiếp và quan sát quá trình biên dịch, chạy cũng như thông báo lỗi. Hiểu cả hai giúp người học linh hoạt khi làm dự án và xử lý sự cố.

## 12. Tóm tắt kiến thức

- Compiler biên dịch mã nguồn; biên dịch thành công không bảo đảm logic đúng.
- GCC là bộ trình biên dịch miễn phí, thường cài được trên hầu hết hệ thống máy tính.
- Visual Studio là IDE phổ biến có compiler tích hợp.
- Terminal là giao diện nhập lệnh để biên dịch, chạy chương trình và kiểm tra lỗi.
- Thư mục hiện hành ảnh hưởng đến cách lệnh tìm tệp theo đường dẫn tương đối.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình C++ hiện đại từ nền tảng đến thực hành
- Khái niệm compiler, IDE, terminal và shell

## 14. Bài học tiếp theo

Tiếp tục với [Tệp nguồn, tệp thực thi và lệnh biên dịch từ terminal](./03-tep-nguon-tep-thuc-thi-va-lenh-bien-dich-tu-terminal.md) để tìm hiểu rõ hơn các tệp xuất hiện trong quá trình build và cách gọi lệnh biên dịch.
