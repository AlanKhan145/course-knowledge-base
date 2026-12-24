---
id: "backend--24"
title: "Trình duyệt, HTML, CSS và JavaScript"
description: "Giải thích được trình duyệt xử lý HTML, CSS và JavaScript như thế nào để tạo giao diện web có thể đọc và tương tác."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "trinh-duyet", "html-css-javascript"]
objectives:
  - "Giải thích được trình duyệt là gì và nêu các công việc chính của trình duyệt."
  - "So sánh được vai trò của HTML, CSS và JavaScript trong một trang web."
  - "Mô tả được vai trò của rendering engine và JavaScript engine."
  - "Liệt kê được một số tính năng và cơ chế bảo vệ cơ bản của trình duyệt."
prerequisites:
  - "Ôn tập: Domain, DNS và hosting"
assessment: true
---

# Trình duyệt, HTML, CSS và JavaScript
> [!SUMMARY] Tóm tắt nhanh
> Trình duyệt nhận tài nguyên web rồi phân tích, trình bày và chạy mã để biến chúng thành trang mà người dùng có thể sử dụng. Hiểu vai trò của HTML, CSS và JavaScript giúp bạn nối kiến thức web với cách giao diện hoạt động ở phía người dùng.

## 1. Tổng quan
Khi nhập địa chỉ một website, bạn nhìn thấy chữ, hình ảnh, nút và biểu mẫu thay vì một tập tin mã thô. Phần mềm đứng giữa người dùng và các tài nguyên web đó là trình duyệt. Bài này giới thiệu trình duyệt, ba thành phần web cốt lõi và một số bộ phận, tính năng liên quan. Bài học tiếp theo đi sâu hơn vào luồng request, dựng trang và thực thi mã.

## 2. Mục tiêu học tập
- [ ] Giải thích được trình duyệt là gì và nêu các công việc chính của trình duyệt.
- [ ] So sánh được vai trò của HTML, CSS và JavaScript trong một trang web.
- [ ] Mô tả được vai trò của rendering engine và JavaScript engine.
- [ ] Liệt kê được một số tính năng và cơ chế bảo vệ cơ bản của trình duyệt.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Ôn tập: Domain, DNS và hosting](../03-dia-chi-va-ha-tang-web/08-on-tap-domain-dns-va-hosting.md). Hai ý cần nhớ là domain giúp người dùng định danh dịch vụ bằng tên dễ đọc, còn hosting là nơi lưu trữ hoặc chạy tài nguyên, dịch vụ của website. Trình duyệt là chương trình trên thiết bị người dùng dùng để truy cập các tài nguyên ấy.

## 4. Thử đoán trước
1. Nếu máy chủ gửi HTML nhưng không gửi CSS, bạn nghĩ trang sẽ khác thế nào?
2. Nút mở menu cần phần nào để biết cấu trúc, phần nào để phản hồi khi bấm?
3. Vì sao trình duyệt phải có cơ chế giới hạn mã từ một trang web?

## 5. Kiến thức cốt lõi

### 5.1. Trình duyệt là phần mềm truy cập web
**Web browser** (trình duyệt web) là phần mềm dùng để truy cập, đọc, xử lý và hiển thị nội dung trên web. Google Chrome, Microsoft Edge, Mozilla Firefox, Safari và Opera là những ví dụ phổ biến. Khi mở website, đọc tin, xem video, đăng nhập hoặc tìm kiếm thông tin, bạn đang dùng trình duyệt để truy cập nội dung đó.

Trình duyệt không chỉ “mở website”. Nó gửi **request** (yêu cầu) tới **server** (máy chủ), nhận dữ liệu trả về, đọc HTML, áp dụng CSS, chạy JavaScript và hiển thị nội dung. Nó còn giúp người dùng điều hướng, lưu trang, mở nhiều tab và hạn chế một số rủi ro bảo mật. Có thể xem trình duyệt là cầu nối giữa người dùng và web.

### 5.2. Vì sao trình duyệt cần đọc và dựng tài nguyên
Máy chủ có thể trả về HTML, CSS, JavaScript, ảnh, font hoặc JSON. Các dữ liệu này không tự biến thành một giao diện trực quan. Trình duyệt đọc cấu trúc và quy tắc, tải tài nguyên cần thiết rồi dựng chữ, nút bấm, ảnh, menu, biểu mẫu, animation và các tương tác.

Nếu không có trình duyệt, HTML vẫn chỉ là văn bản mô tả cấu trúc, CSS là các quy tắc định dạng, còn JavaScript là mã lệnh. Người dùng khó tương tác với website và không có cách hiển thị quen thuộc mà trình duyệt cung cấp.

### 5.3. HTML mô tả cấu trúc
**HTML** (HyperText Markup Language, ngôn ngữ đánh dấu siêu văn bản) mô tả cấu trúc và nội dung trang. Nó chỉ ra phần nào là tiêu đề, đoạn văn, ảnh, liên kết, bảng, biểu mẫu hay nút. Trình duyệt đọc HTML để nhận biết các phần tử, vị trí quan hệ giữa chúng và cấu trúc tổng thể của tài liệu.

Có thể hình dung HTML là bộ xương hoặc khung nội dung. HTML không quyết định toàn bộ diện mạo cuối cùng: cùng một cấu trúc có thể được trình bày theo nhiều cách bằng CSS.

### 5.4. CSS điều khiển cách trình bày
**CSS** (Cascading Style Sheets, bảng định kiểu xếp tầng) mô tả giao diện. Quy tắc CSS có thể đặt màu sắc, font chữ, kích thước, khoảng cách, bố cục, vị trí và hiệu ứng. Trình duyệt áp dụng CSS lên các phần tử HTML để trang dễ đọc, dễ dùng và thích ứng với nhiều kích thước màn hình.

Nói ngắn gọn: HTML xác định nội dung và cấu trúc; CSS quyết định nội dung ấy được trình bày ra sao. CSS có thể hỗ trợ bố cục co giãn, nhưng nhà phát triển vẫn cần thiết kế và kiểm tra cách trang hoạt động trên các màn hình khác nhau.

### 5.5. JavaScript tạo hành vi
**JavaScript** là ngôn ngữ lập trình thường được trình duyệt thực thi để tạo hành vi và tương tác cho trang. Nó có thể mở menu khi bấm nút, kiểm tra dữ liệu biểu mẫu, cập nhật nội dung, tạo hiệu ứng tương tác hoặc tải dữ liệu mà không cần tải lại toàn bộ trang. Nó cũng xử lý logic chạy ở phía trình duyệt.

HTML là khung nội dung, CSS là hình thức và bố cục, JavaScript là hành vi cùng logic tương tác. Một trang đơn giản có thể hiển thị nội dung mà không cần JavaScript; các chức năng động thường cần mã này.

| Thành phần | Vai trò chính | Ví dụ |
|---|---|---|
| HTML | Cấu trúc và nội dung | Tiêu đề, đoạn văn, nút |
| CSS | Cách trình bày | Màu, khoảng cách, bố cục |
| JavaScript | Hành vi và tương tác | Mở menu, kiểm tra biểu mẫu |

### 5.6. Engine dựng trang và chạy mã
**Rendering engine** (bộ máy dựng trang) phân tích tài liệu và kiểu trình bày để tạo ra nội dung hiển thị trên màn hình. **JavaScript engine** (bộ máy JavaScript) phân tích và thực thi mã JavaScript. Chúng phối hợp với các phần khác của trình duyệt; cách tổ chức nội bộ thay đổi theo trình duyệt.

```mermaid
flowchart LR
A["Tài nguyên web"] --> B["HTML và cấu trúc"]
A --> C["CSS và kiểu trình bày"]
A --> D["JavaScript và hành vi"]
B --> E["Rendering engine"]
C --> E
D --> F["JavaScript engine"]
E --> G["Trang hiển thị"]
F --> G
```

### 5.7. Từ địa chỉ đến nội dung hiển thị
Khi người dùng nhập URL, trình duyệt trước hết phân tích địa chỉ để biết cần truy cập tài nguyên nào. Nếu cần, nó tìm địa chỉ máy chủ qua DNS, rồi gửi request qua mạng. Máy chủ trả response có thể chứa HTML hoặc dữ liệu khác. Trình duyệt đọc HTML, tìm các tài nguyên được tham chiếu như CSS, JavaScript, ảnh và font, rồi có thể gửi thêm request để lấy chúng.

Sau đó trình duyệt phân tích cấu trúc và kiểu trình bày, dựng các phần tử để hiển thị, đồng thời thực thi JavaScript khi phù hợp. Mã JavaScript có thể cập nhật nội dung hoặc yêu cầu thêm dữ liệu. Vì vậy trang có thể tiếp tục thay đổi sau lần hiển thị ban đầu. Mỗi bước có thể bị ảnh hưởng bởi mạng, lỗi server, tài nguyên thiếu hoặc mã phía trình duyệt.
### 5.7. Tính năng và bảo vệ cơ bản
Tab cho phép mở nhiều trang trong một cửa sổ. Bookmark (dấu trang) lưu lối tắt đến trang để quay lại. Extension (tiện ích mở rộng) bổ sung chức năng cho trình duyệt; nên cài từ nơi đáng tin cậy và xem xét quyền mà tiện ích yêu cầu.

**Sandboxing** (cơ chế cô lập) giới hạn môi trường hoặc quyền của nội dung web để mã từ một trang khó tác động tùy tiện đến phần khác của thiết bị. **HTTPS enforcement** (thực thi hoặc ưu tiên kết nối HTTPS) là cách trình duyệt cảnh báo, nâng cấp hoặc áp dụng chính sách nhằm khuyến khích kết nối được bảo vệ khi có thể. Cách triển khai cụ thể phụ thuộc trình duyệt và cấu hình. HTTPS bảo vệ dữ liệu khi truyền giữa các bên, nhưng không tự chứng minh website là đáng tin hoặc an toàn tuyệt đối.

## 6. Giải thích chi tiết

> [!NOTE] Luồng tổng quát
> Nhập URL → phân giải tên máy chủ khi cần → gửi request → nhận response và tài nguyên → phân tích HTML, CSS → dựng giao diện → chạy JavaScript và cập nhật khi có tương tác. Đây là mô hình dễ nhớ; trình duyệt có thể xử lý một số việc song song hoặc lặp lại.

Một trang web là kết quả phối hợp của nhiều tài nguyên. HTML cho biết “có gì”, CSS cho biết “trông ra sao”, còn JavaScript cho biết “có thể làm gì khi có sự kiện”. Trình duyệt có thể nhận các tài nguyên này qua mạng hoặc lấy từ bộ nhớ đệm, rồi phân tích và dựng chúng. Mô tả này là bức tranh tổng quát; thứ tự xử lý cụ thể có thể phức tạp hơn và sẽ được trình bày ở bài kế tiếp.

> [!TIP] Mẹo ghi nhớ
> Hãy hỏi ba câu: phần tử nào tồn tại (HTML), nó được trình bày thế nào (CSS), và điều gì xảy ra khi người dùng thao tác (JavaScript).

Vai trò của trình duyệt quan trọng với lập trình backend vì backend thường trả HTML hoặc dữ liệu như JSON, còn trình duyệt là một môi trường mà người dùng nhìn thấy và tương tác với kết quả. Nếu biểu mẫu gửi dữ liệu không đúng, hoặc giao diện không cập nhật như mong muốn, cần phân biệt lỗi ở mã phía trình duyệt với lỗi ở server.

> [!WARNING] Giới hạn bảo vệ
> Sandboxing và HTTPS giúp giảm một số rủi ro, nhưng không thay thế việc viết mã an toàn, cập nhật trình duyệt, kiểm tra quyền tiện ích và xác thực dữ liệu ở server.

## 7. Ví dụ minh họa
Giả sử bạn làm trang danh sách sách với tiêu đề “Sách đang bán”, một ảnh bìa và nút “Thêm vào giỏ”. Xét từng bước:

1. HTML tạo tiêu đề, ảnh, thông tin sách và nút. Trình duyệt biết đây là những phần tử nào và chúng nằm trong cấu trúc ra sao.
2. CSS đặt ảnh bìa có kích thước phù hợp, tạo khoảng cách giữa các phần và làm nút dễ nhận biết. HTML vẫn cung cấp nội dung; CSS thay đổi cách nhìn.
3. JavaScript gắn hành vi cho nút. Khi người dùng bấm, mã có thể cập nhật số lượng trên biểu tượng giỏ hoặc gửi request để thêm sách.
4. Rendering engine dựng phần nhìn, còn JavaScript engine thực thi mã tương tác. Trình duyệt tiếp tục hiển thị kết quả để người dùng phản hồi.

Lý do tách vai trò là mỗi loại mã giải quyết một vấn đề rõ ràng. Nếu ảnh không có trong cấu trúc thì CSS không thể tự tạo đúng nội dung ảnh; nếu nút nhìn đẹp nhưng chưa có hành vi thì bấm vào không tự thêm sách.

## 8. Thực hành
Tạo bản phác thảo bằng chữ cho một trang đăng nhập gồm tiêu đề, hai trường nhập và nút gửi. Chưa cần viết mã. Ghi phần nào thuộc HTML, phần nào có thể định dạng bằng CSS, và hành vi nào cần JavaScript.

- [ ] Liệt kê các phần tử HTML của trang.
- [ ] Nêu ít nhất ba quy tắc CSS phù hợp.
- [ ] Mô tả hai hành vi JavaScript có thể có.
- [ ] Nêu một việc trình duyệt làm để hiển thị trang.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách trả lời: HTML gồm tiêu đề, nhãn, hai trường nhập và nút gửi. CSS có thể đặt font, khoảng cách và chiều rộng biểu mẫu. JavaScript có thể kiểm tra trường bắt buộc và thông báo khi gửi. Trình duyệt phân tích HTML, áp dụng CSS, chạy mã JavaScript nếu có và dựng nội dung lên màn hình.

</details>

## 9. Những lỗi thường gặp
- **Nhầm trình duyệt với server** — trình duyệt chạy ở phía người dùng để truy cập và hiển thị; server cung cấp tài nguyên hoặc xử lý yêu cầu.
- **Nhầm HTML với CSS** — HTML mô tả cấu trúc và nội dung, CSS mô tả cách trình bày.
- **Nhầm JavaScript với HTML** — JavaScript là ngôn ngữ lập trình tạo hành vi; HTML là ngôn ngữ đánh dấu cấu trúc.
- **Cho rằng HTTPS làm website an toàn tuyệt đối** — HTTPS bảo vệ kết nối, nhưng không bảo đảm nội dung hoặc chủ thể website đáng tin.

## 10. Giải thích bằng lời của bạn
1. Trình duyệt là gì và vì sao nó là cầu nối giữa người dùng với web?
2. HTML, CSS và JavaScript khác nhau thế nào trong một trang?
3. Rendering engine và JavaScript engine đảm nhiệm công việc gì?
4. Tab, bookmark, extension, sandboxing và HTTPS enforcement hỗ trợ người dùng ra sao?

## 11. Câu hỏi ôn tập
### Câu 1
Trình duyệt web là gì?

A. Phần mềm truy cập, đọc, xử lý và hiển thị nội dung web  
B. Máy chủ chuyên lưu mọi website cho người dùng  
C. Ngôn ngữ dùng để tạo cấu trúc trang web  
D. Dịch vụ ánh xạ mọi domain thành địa chỉ IP  

**Đáp án:** A. **Giải thích:** Trình duyệt là phần mềm phía người dùng dùng để truy cập và hiển thị web. Máy chủ cung cấp hoặc xử lý tài nguyên; HTML là ngôn ngữ đánh dấu; DNS hỗ trợ phân giải tên miền.

### Câu 2
Thành phần nào mô tả cấu trúc như tiêu đề, đoạn văn, ảnh và biểu mẫu?

A. CSS, vì nó xác định màu và bố cục của từng phần  
B. HTML, vì nó đánh dấu nội dung và cấu trúc tài liệu  
C. JavaScript, vì nó xử lý logic tương tác  
D. Bookmark, vì nó lưu đường dẫn đến trang  

**Đáp án:** B. **Giải thích:** HTML mô tả cấu trúc và nội dung. CSS trình bày, JavaScript tạo hành vi, còn bookmark lưu lối tắt.

### Câu 3
Thành phần nào thường xử lý việc mở menu khi người dùng bấm nút?

A. HTML, vì bản thân cấu trúc nút luôn thực hiện hành vi mở menu  
B. CSS, vì mọi tương tác đều là quy tắc màu sắc và kích thước  
C. JavaScript, vì mã có thể phản hồi sự kiện bấm và đổi trạng thái menu  
D. Font, vì kiểu chữ quyết định menu có được mở hay không  

**Đáp án:** C. **Giải thích:** JavaScript thường xử lý sự kiện bấm và cập nhật trạng thái. HTML cung cấp phần tử, CSS định dạng; font chỉ ảnh hưởng cách chữ hiển thị.

### Câu 4
Rendering engine làm những công việc nào dưới đây? (chọn nhiều)

A. Phân tích cấu trúc tài liệu để dựng nội dung  
B. Cấp phát domain cho website  
C. Áp dụng thông tin trình bày để tạo phần hiển thị  
D. Lưu mật khẩu người dùng vào database của website  

**Đáp án:** A, C. **Giải thích:** Rendering engine dựng nội dung từ cấu trúc và kiểu trình bày. Cấp domain là việc của dịch vụ đăng ký tên miền; lưu dữ liệu vào database thuộc hệ thống phía server.

### Câu 5
Đúng hay sai: HTTPS khiến mọi website dùng kết nối đó an toàn tuyệt đối và đáng tin.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** HTTPS bảo vệ dữ liệu truyền trên kết nối, nhưng không bảo đảm website không có nội dung độc hại hoặc chủ thể đáng tin.

### Câu 6
Tab, bookmark và extension lần lượt hỗ trợ điều gì?

A. Mở nhiều trang, lưu lối tắt trang, bổ sung chức năng trình duyệt  
B. Lưu lối tắt trang, chạy server, mã hóa mọi dữ liệu database  
C. Tạo bố cục, lưu mật khẩu, phân giải tên miền  
D. Thực thi JavaScript, dựng ảnh, cấp chứng chỉ cho website  

**Đáp án:** A. **Giải thích:** Tab giúp mở nhiều trang, bookmark lưu lối tắt và extension bổ sung chức năng. Các lựa chọn còn lại gán nhầm vai trò.

### Câu 7
Giả sử một trang có tiêu đề và nút nhưng không được trình bày bằng CSS. Hãy nêu vai trò của HTML, CSS và JavaScript trong trang đó.  

**Đáp án:** HTML mô tả tiêu đề và nút trong cấu trúc trang. CSS có thể định dạng màu sắc, kích thước và bố cục, còn JavaScript có thể tạo hành vi khi người dùng bấm nút.

## 12. Tóm tắt kiến thức
- Trình duyệt là phần mềm truy cập, đọc, xử lý và hiển thị nội dung web.
- Trình duyệt gửi request, nhận tài nguyên, dựng nội dung và hỗ trợ điều hướng, tab, bookmark, extension.
- HTML mô tả cấu trúc; CSS định dạng giao diện; JavaScript tạo hành vi và tương tác.
- Rendering engine dựng trang; JavaScript engine thực thi mã JavaScript.
- Sandboxing giới hạn môi trường chạy; HTTPS bảo vệ kết nối nhưng không bảo đảm website an toàn tuyệt đối.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- Danh sách tên tài liệu hoặc khái niệm chuẩn nên tự đọc thêm: HTML, CSS, JavaScript, rendering engine, JavaScript engine, sandboxing, HTTPS

## 14. Bài học tiếp theo
Học tiếp [Trình duyệt gửi request, render và thực thi JavaScript](./02-trinh-duyet-gui-request-render-va-thuc-thi.md) để theo dõi cụ thể hơn cách trình duyệt trao đổi với server và biến tài nguyên nhận được thành trang tương tác.
