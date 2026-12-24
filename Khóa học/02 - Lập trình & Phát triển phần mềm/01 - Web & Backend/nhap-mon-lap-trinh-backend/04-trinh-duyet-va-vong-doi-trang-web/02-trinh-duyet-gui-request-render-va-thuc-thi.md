---
id: "backend--25"
title: "Trình duyệt gửi request, render và thực thi JavaScript"
description: "Mô tả được cách trình duyệt phân giải địa chỉ, gửi request, dựng giao diện và chạy JavaScript để tạo trang tương tác."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["backend", "web", "browser", "rendering"]
objectives:
  - "Giải thích được các bước từ lúc nhập URL đến khi trang được hiển thị."
  - "Phân biệt được rendering engine với JavaScript engine và nêu ví dụ phổ biến."
  - "Mô tả được cách trình duyệt tải tài nguyên bổ sung và cập nhật giao diện."
  - "Vận dụng mô hình vòng đời trang để phân tích một tình huống tải trang đơn giản."
prerequisites:
  - "Trình duyệt, HTML, CSS và JavaScript"
assessment: true
---

# Trình duyệt gửi request, render và thực thi JavaScript

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích hành trình từ URL đến trang web đang hiển thị và phản hồi thao tác. Hiểu hành trình đó giúp bạn nối kiến thức HTTP với những gì người dùng nhìn thấy trên trình duyệt.

## 1. Tổng quan

Khi bạn nhập địa chỉ website, trình duyệt không chỉ mở một tệp duy nhất mà phối hợp nhiều bước mạng và xử lý nội dung. Nó phân tích URL, tìm máy chủ, gửi request rồi nhận HTML và các tài nguyên liên quan. Sau đó, các bộ phận trong trình duyệt dựng giao diện và thực thi JavaScript để trang có thể phản hồi thao tác. Bài này nối kiến thức về HTML, CSS và JavaScript với vòng đời tải trang; bài tiếp theo sẽ đi sâu vào rendering và bảo mật.

## 2. Mục tiêu học tập

- [ ] Giải thích được các bước từ lúc nhập URL đến khi trang được hiển thị.
- [ ] Phân biệt được rendering engine với JavaScript engine và nêu ví dụ phổ biến.
- [ ] Mô tả được cách trình duyệt tải tài nguyên bổ sung và cập nhật giao diện.
- [ ] Vận dụng mô hình vòng đời trang để phân tích một tình huống tải trang đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Trình duyệt, HTML, CSS và JavaScript](./01-trinh-duyet-html-css-va-javascript.md), đặc biệt là vai trò của từng loại nội dung: HTML mô tả cấu trúc, CSS quy định cách trình bày và JavaScript xử lý hành vi. Hai khái niệm cần nhớ là request (yêu cầu) do client gửi và response (phản hồi) do server trả về. DNS giúp tìm địa chỉ IP tương ứng với tên miền khi cần.

## 4. Thử đoán trước

1. Khi nhập `example.com`, trình duyệt cần biết những phần nào của địa chỉ?
2. Nếu HTML tham chiếu một tệp CSS ngoài, trình duyệt lấy tệp đó bằng cách nào?
3. Bộ phận nào thường xử lý việc bật menu sau một lần nhấp chuột?

## 5. Kiến thức cốt lõi

### 5.1. Từ URL đến kết nối

**URL** (địa chỉ tài nguyên) cho trình duyệt biết cách truy cập một tài nguyên. Khi nhập `example.com`, trình duyệt phân tích giao thức `https`, domain `example.com`, path (đường dẫn) nếu có và query (tham số truy vấn) nếu có. Trong địa chỉ ví dụ này không có path cụ thể hay query.

Nếu chưa biết IP của domain, trình duyệt dùng **DNS** (hệ thống phân giải tên miền) để tra cứu. Khi có IP, nó có thể thiết lập kết nối mạng đến server. Với HTTPS, quá trình kết nối còn thiết lập bảo mật, xác minh chứng chỉ số và mã hóa dữ liệu truyền đi.

### 5.2. Request, response và tài nguyên

Trình duyệt gửi **HTTP request** (yêu cầu HTTP) để xin trang chủ hoặc một tài nguyên cụ thể. Server trả **HTTP response** (phản hồi HTTP), có thể chứa HTML, CSS, JavaScript, ảnh, font, JSON, video hoặc loại tệp khác. Một trang thường cần nhiều request: HTML có thể tham chiếu CSS, script, ảnh và font ở địa chỉ khác.

### 5.3. Dựng giao diện

**Rendering engine** (bộ máy hiển thị) của trình duyệt đọc HTML và CSS, tạo cấu trúc biểu diễn tài liệu, tính kích thước và vị trí các phần tử, rồi vẽ nội dung lên màn hình. Khi nội dung hoặc style thay đổi, nó có thể cập nhật lại giao diện. Trình duyệt cũng tiếp tục gửi request để lấy tài nguyên được tham chiếu trong HTML, chẳng hạn CSS ngoài, JavaScript ngoài, ảnh hoặc font.

Các engine phổ biến gồm **Blink** trong Google Chrome, Microsoft Edge hiện đại và một số trình duyệt dựa trên Chromium; **Gecko** trong Mozilla Firefox; và **WebKit** gắn với Safari. Engine ảnh hưởng đến cách website hiển thị, hiệu năng hiển thị, độ tương thích tiêu chuẩn web và cảm giác mượt mà. Vì vậy cùng website đôi khi hiển thị hơi khác giữa các trình duyệt.

### 5.4. Thực thi JavaScript

**JavaScript engine** (bộ máy JavaScript) đọc, biên dịch và thực thi mã JavaScript. Nó chạy script, xử lý sự kiện như click, nhập liệu hoặc cuộn trang, thay đổi nội dung, tương tác với DOM (mô hình đối tượng tài liệu), gọi API từ phía client và hỗ trợ web app hiện đại. Rendering engine tập trung dựng và vẽ giao diện; JavaScript engine xử lý logic tương tác. Hai phần có thể phối hợp khi script thay đổi nội dung cần hiển thị.

Ví dụ khi người dùng nhấn “Mở menu”: HTML định nghĩa nút và menu, CSS định nghĩa giao diện, còn JavaScript xử lý hành vi click. JavaScript engine thực thi đoạn mã để đổi trạng thái menu; trình duyệt sau đó cập nhật phần hiển thị.

### 5.5. Sơ đồ tổng quát

```mermaid
flowchart TD
 A["Nhập URL"] --> B["Phân tích URL"]
 B --> C["Tra DNS khi cần"]
 C --> D["Kết nối đến server"]
 D --> E["Gửi HTTP request"]
 E --> F["Nhận HTTP response"]
 F --> G["Đọc HTML và tải tài nguyên"]
 G --> H["Dựng và vẽ giao diện"]
 H --> I["Thực thi JavaScript và cập nhật"]
```

## 6. Giải thích chi tiết

Luồng trong sơ đồ là cách nhìn tổng quát, không phải mọi thao tác đều xảy ra lần lượt và chỉ một lần. DNS chỉ cần tra cứu khi trình duyệt chưa biết địa chỉ IP; cơ chế lưu thông tin đã tra cứu có thể giúp những lần sau tránh lặp lại bước này. Khi server gửi HTML, trình duyệt bắt đầu phân tích tài liệu và phát hiện tài nguyên bổ sung. Việc lấy CSS, script, ảnh hay font thường phát sinh thêm request. Vì vậy “tải trang” là quá trình phối hợp nhiều phản hồi, không chỉ nhận HTML.

| Thành phần | Trách nhiệm chính | Ví dụ |
|---|---|---|
| Rendering engine | Phân tích HTML/CSS, tính bố cục, vẽ và cập nhật giao diện | Blink, Gecko, WebKit |
| JavaScript engine | Đọc, biên dịch, chạy JavaScript và xử lý logic tương tác | Xử lý click để đổi trạng thái menu |

Rendering engine thường phải biết cấu trúc và style để xác định phần tử nằm ở đâu, kích thước ra sao. JavaScript có thể yêu cầu thay đổi DOM sau một sự kiện; thay đổi đó có thể khiến trình duyệt tính toán và vẽ lại một phần giao diện. Do đó ranh giới trách nhiệm giúp hiểu vai trò, nhưng trong trải nghiệm thực tế hai engine phối hợp chứ không làm việc hoàn toàn tách biệt.

> [!TIP] Theo dấu tài nguyên
> Khi một trang thiếu ảnh hoặc font, hãy nhớ kiểm tra xem HTML có tham chiếu đến tài nguyên đó không và request tương ứng có nhận được response hay không. Một lỗi hiển thị có thể bắt đầu từ bước lấy tài nguyên trước khi liên quan đến cách vẽ.

> [!WARNING] Đừng đồng nhất
> JavaScript engine không phải toàn bộ trình duyệt và cũng không tự chịu trách nhiệm vẽ giao diện. Tương tự, rendering engine không thay thế server: server cung cấp dữ liệu, còn trình duyệt xử lý và trình bày dữ liệu đó.

Các engine khác nhau có thể xử lý chi tiết hoặc hỗ trợ tiêu chuẩn ở mức khác nhau, nên giao diện có thể lệch nhẹ. Điều này không có nghĩa trình duyệt nhất thiết phải dùng engine khác nhau ở mọi phiên bản, hoặc rằng một engine luôn nhanh hơn. Hiệu năng còn phụ thuộc vào trang, tài nguyên, thiết bị và các yếu tố triển khai.

## 7. Ví dụ minh họa

Giả sử bạn nhập `example.com` để mở trang có tiêu đề, ảnh, stylesheet ngoài và nút “Mở menu”. Ta lần theo các bước:

1. Trình duyệt phân tích giao thức HTTPS và domain `example.com`; nếu địa chỉ có path hoặc query, nó cũng nhận diện các phần đó.
2. Nếu chưa biết IP, trình duyệt tra DNS. Sau đó nó kết nối tới server; với HTTPS, chứng chỉ được xác minh và dữ liệu được bảo vệ bằng mã hóa.
3. Trình duyệt gửi request xin trang. Server response có thể chứa HTML. Khi phân tích HTML, trình duyệt thấy stylesheet và ảnh nên gửi thêm request để lấy chúng.
4. Rendering engine đọc HTML/CSS, xác định vị trí tiêu đề, ảnh và nút, rồi vẽ giao diện. Người dùng nhìn thấy nội dung, hình ảnh, nút và menu.
5. Khi nhấn nút, JavaScript engine chạy logic sự kiện để mở menu. Trạng thái tài liệu thay đổi, và trình duyệt cập nhật giao diện tương ứng.

Lý do chia thành các bước là để khoanh vùng vấn đề: chưa kết nối được thì xem phần địa chỉ và mạng; thiếu tài nguyên thì xem request; bố cục sai thì xem HTML/CSS và cách engine hiển thị; nút không phản hồi thì xem JavaScript và sự kiện.

## 8. Thực hành

Giả sử một trang có HTML, tệp CSS ngoài, tệp JavaScript ngoài, ảnh và nút mở menu. Hãy viết lại hành trình từ lúc người dùng nhập URL đến khi menu hiện ra. Với mỗi bước, ghi thành phần trình duyệt hoặc phía server tham gia.

- [ ] Nêu lúc nào cần tra DNS và DNS cung cấp thông tin gì.
- [ ] Nêu request chính và các request bổ sung có thể xuất hiện.
- [ ] Phân biệt nhiệm vụ rendering engine và JavaScript engine.
- [ ] Giải thích vì sao thao tác click có thể làm giao diện thay đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trình duyệt phân tích URL, tra DNS nếu chưa biết IP rồi kết nối đến server; với HTTPS, kết nối bảo mật được thiết lập và chứng chỉ được xác minh. Nó gửi request lấy trang, nhận HTML và phân tích các tham chiếu để gửi thêm request lấy CSS, JavaScript và ảnh. Rendering engine dùng HTML/CSS để tính bố cục và vẽ trang. Khi người dùng click nút, JavaScript engine thực thi logic sự kiện, thay đổi trạng thái tài liệu; trình duyệt cập nhật phần giao diện của menu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm URL với IP** — URL là địa chỉ tài nguyên người dùng nhập; DNS có thể giúp tìm IP của domain để kết nối.
- **Nhầm response HTML với toàn bộ trang** — HTML có thể dẫn tới request riêng cho CSS, script, ảnh và font.
- **Nhầm rendering engine với JavaScript engine** — một bên dựng và vẽ giao diện, bên kia thực thi mã JavaScript; chúng phối hợp khi trang thay đổi.
- **Nhầm HTTPS chỉ là tên giao thức** — HTTPS còn liên quan đến kết nối bảo mật, xác minh chứng chỉ và mã hóa dữ liệu truyền đi.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả hành trình từ URL đến khi trình duyệt vẽ trang.
2. Hãy giải thích vì sao một trang có thể tạo nhiều request.
3. Hãy nêu điểm khác nhau giữa rendering engine và JavaScript engine.
4. Hãy kể một ví dụ về JavaScript làm giao diện thay đổi sau thao tác của người dùng.

## 11. Câu hỏi ôn tập

### Câu 1

Khi trình duyệt chưa biết IP tương ứng với domain trong URL, bước nào giúp tìm thông tin đó?

A. DNS tra cứu domain để tìm IP phù hợp  
B. Rendering engine suy ra IP từ CSS  
C. JavaScript engine hỏi người dùng địa chỉ server  
D. Server tự đọc thanh địa chỉ của trình duyệt  

**Đáp án:** A. **Giải thích:** DNS phân giải domain thành thông tin địa chỉ IP cần thiết; CSS và JavaScript engine không làm nhiệm vụ tra cứu domain.

### Câu 2

Nhiệm vụ chính của rendering engine là gì?

A. Cấp phát domain cho website và lưu cấu hình DNS  
B. Phân tích HTML/CSS, tính bố cục và vẽ giao diện  
C. Xác minh tài khoản người dùng ở database  
D. Gửi email khi server trả về một response  

**Đáp án:** B. **Giải thích:** Rendering engine xử lý cấu trúc và style để bố trí, vẽ và cập nhật giao diện; các phương án khác thuộc việc ngoài trình bày trang.

### Câu 3

Trình duyệt có thể gửi thêm request sau khi nhận HTML trong trường hợp nào?

A. Chỉ khi người dùng đóng tab hiện tại  
B. Khi JavaScript engine không đọc được tên domain  
C. Khi HTML tham chiếu CSS, script, ảnh hoặc font ngoài  
D. Chỉ khi server gửi video thay cho trang chủ  

**Đáp án:** C. **Giải thích:** Tài nguyên được tham chiếu có thể cần request riêng; việc này không chỉ xảy ra với video.

### Câu 4

Vai trò nào thuộc JavaScript engine trong trình duyệt? (chọn nhiều)

A. Xử lý sự kiện click và nhập liệu  
B. Tính địa chỉ IP từ màu nền CSS  
C. Thực thi script có thể thay đổi DOM  
D. Cấp chứng chỉ số cho server website  

**Đáp án:** A, C. **Giải thích:** JavaScript engine chạy logic và xử lý sự kiện, bao gồm tương tác với DOM. DNS và cấp chứng chỉ không phải nhiệm vụ của nó.

### Câu 5

Đúng hay sai: Cùng một website đôi khi có thể hiển thị hơi khác trên các trình duyệt do engine và cách hỗ trợ tiêu chuẩn web khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Rendering engine ảnh hưởng đến cách xử lý và hiển thị; khác biệt nhỏ có thể xuất hiện giữa trình duyệt.

### Câu 6

Engine nào gắn với Mozilla Firefox?

A. Blink  
B. WebKit  
C. Chromium  
D. Gecko  

**Đáp án:** D. **Giải thích:** Gecko là engine của Firefox; Blink được dùng trong Chrome và Edge hiện đại, còn WebKit gắn với Safari.

### Câu 7

Vì sao nhấn nút mở menu có thể làm nội dung trên trang thay đổi?

**Đáp án:** HTML định nghĩa nút và menu, CSS định nghĩa cách trình bày, còn JavaScript có thể xử lý sự kiện click để đổi trạng thái menu. JavaScript engine thực thi logic đó và trình duyệt cập nhật phần giao diện liên quan.

## 12. Tóm tắt kiến thức

- Trình duyệt phân tích URL, tra DNS khi cần, kết nối server rồi gửi HTTP request và nhận response.
- Response có thể chứa nhiều loại dữ liệu; HTML thường dẫn đến request bổ sung cho CSS, JavaScript, ảnh hoặc font.
- Rendering engine phân tích HTML/CSS, tính bố cục, vẽ và cập nhật giao diện.
- Blink, Gecko và WebKit là các rendering engine phổ biến gắn với những trình duyệt khác nhau.
- JavaScript engine thực thi script, xử lý sự kiện và có thể làm thay đổi DOM để trang tương tác.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: URL, DNS, HTTP request và response, DOM, rendering engine, JavaScript engine

## 14. Bài học tiếp theo

Tiếp tục với [Rendering, bảo mật trình duyệt và vai trò với lập trình web](./03-rendering-bao-mat-trinh-duyet-va-vai-tro-voi-lap.md) để hiểu sâu hơn việc dựng trang, các giới hạn bảo mật và ý nghĩa của trình duyệt trong phát triển web.
