---
id: "webdev--02"
title: "HTML, CSS và JavaScript cùng tạo nên trang web"
description: "Giải thích được vai trò riêng và cách phối hợp của HTML, CSS, JavaScript để tạo trang web có cấu trúc, giao diện và tương tác."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["frontend", "html", "css", "javascript"]
objectives:
  - "Giải thích vai trò của HTML, CSS và JavaScript trong trình duyệt."
  - "So sánh phần cấu trúc, cách trình bày và hành vi của một trang web."
  - "Mô tả cách ba công nghệ phối hợp trong một form đăng nhập."
  - "Vận dụng ví dụ nhỏ để nhận diện nhiệm vụ phù hợp cho từng công nghệ."
prerequisites:
  - "Frontend là gì và giao diện web phục vụ người dùng"
assessment: true
---

# HTML, CSS và JavaScript cùng tạo nên trang web
> [!SUMMARY] Tóm tắt nhanh
> HTML tổ chức nội dung, CSS quyết định cách nội dung được trình bày, còn JavaScript tạo hành vi và tương tác. Hiểu ranh giới và cách phối hợp của ba công nghệ giúp bạn đọc, xây dựng và sửa giao diện có chủ đích.

## 1. Tổng quan
Một trang web người dùng nhìn thấy thường gồm nội dung, cách trình bày và phản hồi trước thao tác. Ba công nghệ frontend cơ bản đảm nhiệm các phần việc đó theo những cách khác nhau. Bài này nối tiếp bài [Frontend là gì và giao diện web phục vụ người dùng](./01-frontend-la-gi-va-giao-dien-web-phuc-vu-nguoi-dung.md), nơi bạn đã làm quen với frontend. Đây là bản đồ khái niệm trước khi khóa học đi sâu vào cú pháp HTML, CSS và JavaScript ở module tiếp theo.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của HTML, CSS và JavaScript trong trình duyệt.
- [ ] So sánh phần cấu trúc, cách trình bày và hành vi của một trang web.
- [ ] Mô tả cách ba công nghệ phối hợp trong một form đăng nhập.
- [ ] Vận dụng ví dụ nhỏ để nhận diện nhiệm vụ phù hợp cho từng công nghệ.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Frontend là gì và giao diện web phục vụ người dùng](./01-frontend-la-gi-va-giao-dien-web-phuc-vu-nguoi-dung.md) trước. Hai ý cần nhớ: frontend là phần giao diện và trải nghiệm chạy trong trình duyệt; trình duyệt đọc tài liệu và hiển thị nội dung để người dùng tương tác.

## 4. Thử đoán trước
1. Nếu một trang có nút nhưng bấm vào không có phản hồi, phần nào có thể đang thiếu?
2. Đổi màu chữ có cần sửa nội dung HTML không?
3. Việc kiểm tra ô email để trống thuộc về cấu trúc, trình bày hay hành vi?

## 5. Kiến thức cốt lõi

### 5.1. HTML tạo cấu trúc và nội dung
**HTML** (HyperText Markup Language, ngôn ngữ đánh dấu siêu văn bản) mô tả cấu trúc nội dung của trang. Nó giúp trình duyệt nhận ra phần nào là tiêu đề, đoạn văn, hình ảnh, liên kết, nút, danh sách hay biểu mẫu nhập dữ liệu. Có thể hình dung HTML như bộ khung nhà: bộ khung xác định các phần và quan hệ giữa chúng, nhưng chưa quyết định màu sơn hay cách trang trí.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Trang web đầu tiên</title>
  </head>
  <body>
    <h1>Xin chào</h1>
    <p>Đây là một đoạn văn bản.</p>
    <button>Nhấn vào đây</button>
  </body>
</html>
```

Trong ví dụ, `<h1>` đánh dấu tiêu đề chính, `<p>` là đoạn văn và `<button>` là nút. HTML không chỉ là chữ hiện trên màn hình; tên phần tử truyền đạt cho trình duyệt loại nội dung và vai trò của nó. Thiếu cấu trúc HTML, trình duyệt không có cách rõ ràng để phân biệt tiêu đề với đoạn văn, ảnh với nút, hoặc gom dữ liệu người dùng vào form.

### 5.2. CSS định hình giao diện
**CSS** (Cascading Style Sheets, bảng định kiểu xếp tầng) mô tả cách trình bày và hiển thị trang. CSS có thể đặt màu chữ, màu nền, cỡ chữ, khoảng cách, vị trí, bố cục, viền, bóng đổ và hiệu ứng chuyển động cơ bản. Nếu HTML là bộ khung thì CSS giống lớp sơn, phần trang trí và cách sắp xếp đồ đạc.

```css
h1 {
  color: blue;
  font-size: 32px;
}

button {
  background-color: green;
  color: white;
  padding: 10px 16px;
  border: none;
}
```

Quy tắc đầu làm tiêu đề xanh và cỡ chữ 32 pixel; quy tắc sau tạo nút nền xanh lá, chữ trắng, có khoảng đệm và không có viền mặc định. Con số ở đây là giá trị trong ví dụ mã, không phải quy chuẩn bắt buộc. Không có CSS, trang vẫn có thể hiển thị bằng cách trình duyệt mặc định, nhưng thường thô hơn, kém thẩm mỹ, khó dùng và thiếu cảm giác chuyên nghiệp.

### 5.3. JavaScript tạo hành vi
**JavaScript** là ngôn ngữ lập trình giúp trang web phản hồi và thay đổi theo tình huống. JavaScript có thể phản hồi khi người dùng bấm nút, kiểm tra dữ liệu nhập vào form, cập nhật nội dung mà không tải lại toàn bộ trang, gọi API tới backend, cập nhật giao diện theo dữ liệu mới, và thực hiện logic hoặc hiệu ứng trên giao diện.

```javascript
const button = document.querySelector("button");

button.addEventListener("click", function () {
  alert("Bạn vừa bấm nút!");
});
```

Đoạn mã tìm một nút trong tài liệu, đăng ký lắng nghe sự kiện `click`, rồi hiện thông báo khi người dùng bấm nút. Nó giả định trang đã có nút để tìm. Đây là tương tác cơ bản: hành vi xảy ra do thao tác của người dùng.

### 5.4. Ba vai trò bổ sung cho nhau
| Công nghệ | Câu hỏi chính | Ví dụ nhiệm vụ |
|---|---|---|
| HTML | Trang có những phần nội dung nào? | Tạo ô email, ô mật khẩu, nút đăng nhập |
| CSS | Các phần trông như thế nào? | Căn giữa form, chỉnh màu nút, tạo khoảng cách |
| JavaScript | Trang phản ứng ra sao? | Kiểm tra dữ liệu, báo lỗi, gửi dữ liệu lên backend |

Có thể nhớ bằng hình ảnh: HTML là xương, CSS là da và quần áo, JavaScript là cử động và phản ứng. Đây là cách ví von để nhớ nhiệm vụ; một trang thực tế được trình duyệt xử lý theo cấu trúc tài liệu, quy tắc kiểu và mã chương trình.

```mermaid
flowchart LR
  A["HTML: cấu trúc"] --> D["Trang web"]
  B["CSS: trình bày"] --> D
  C["JavaScript: hành vi"] --> D
  D --> E["Người dùng tương tác"]
```

## 6. Giải thích chi tiết
Tách vai trò giúp bạn biết nên sửa ở đâu. Muốn đổi nội dung tiêu đề hoặc thêm trường email, sửa cấu trúc HTML. Muốn nút rộng hơn hay form dễ đọc hơn, điều chỉnh CSS. Muốn nút thực hiện việc gì khi được bấm hoặc kiểm tra dữ liệu, cần JavaScript. Trong sản phẩm thật, các phần này phối hợp liên tục, nhưng phân biệt nhiệm vụ giúp mã dễ đọc và ít sửa nhầm.

Lấy form đăng nhập làm ví dụ. HTML tạo trường nhập email, trường mật khẩu và nút đăng nhập. CSS căn giữa form, đặt màu nút, tạo khoảng cách hợp lý và giúp các thành phần dễ nhìn. JavaScript có thể kiểm tra email có rỗng không, kiểm tra mật khẩu có đủ độ dài không, gửi dữ liệu lên backend và hiển thị thông báo lỗi hoặc thành công. Khi gửi dữ liệu, frontend xử lý thao tác và hiển thị phản hồi; backend mới là nơi nhận yêu cầu và có thể kiểm tra theo quy tắc của ứng dụng.

> [!TIP] Mẹo phân loại
> Hãy hỏi: “Tôi muốn thêm một phần nội dung, đổi vẻ ngoài, hay tạo phản hồi?” Ba câu trả lời lần lượt gợi ý HTML, CSS và JavaScript.

> [!WARNING] Kiểm tra ở trình duyệt
> Kiểm tra biểu mẫu bằng JavaScript trên trình duyệt giúp phản hồi nhanh và thân thiện, nhưng không đủ để bảo vệ dữ liệu. Người dùng có thể bỏ qua hoặc thay đổi mã phía trình duyệt; backend vẫn cần kiểm tra dữ liệu khi nhận yêu cầu.

HTML và CSS có thể tạo trang nội dung vẫn dùng được mà không cần JavaScript. Tuy nhiên, nhiều website hiện đại sẽ bị hạn chế đáng kể về tương tác nếu thiếu JavaScript. Ngược lại, JavaScript không thay thế được cấu trúc nội dung tốt: nút vẫn cần được khai báo, và kiểu dáng vẫn cần có quy tắc trình bày. Mỗi công nghệ có giới hạn và nhiệm vụ riêng.

## 7. Ví dụ minh họa
Giả sử bạn làm form đăng nhập cho một trang học trực tuyến. Hãy chia việc thành ba bước để tránh dồn mọi thứ vào một công nghệ.

1. **Tạo phần tử bằng HTML.** Đặt tiêu đề “Đăng nhập”, một trường email, một trường mật khẩu và một nút. Lý do: trình duyệt cần biết mỗi nội dung là gì và người dùng cần nhập ở đâu.
2. **Tạo cách trình bày bằng CSS.** Căn form ở giữa vùng nội dung, thêm khoảng cách giữa các trường, dùng màu nền dễ phân biệt cho nút. Lý do: nội dung có cấu trúc rồi mới định hình vẻ ngoài và bố cục.
3. **Thêm hành vi bằng JavaScript.** Khi bấm nút, kiểm tra email có rỗng không và mật khẩu có đạt độ dài tối thiểu mà ứng dụng yêu cầu không. Nếu không hợp lệ, hiển thị thông báo; nếu hợp lệ, gửi dữ liệu đến backend và hiển thị kết quả trả về. Lý do: thao tác bấm và phản hồi phụ thuộc dữ liệu là hành vi.

Nếu trường email bị thiếu hoàn toàn, sửa HTML. Nếu trường có nhưng khó nhìn, sửa CSS. Nếu nút hiện ra nhưng không kiểm tra hay gửi gì, xem lại JavaScript và kết nối backend. Cách chẩn đoán này giúp thu hẹp nơi cần sửa.

## 8. Thực hành
Tự phác thảo một thẻ giới thiệu khóa học có tiêu đề, đoạn mô tả và nút “Xem khóa học”. Ghi rõ phần nào thuộc HTML, CSS và JavaScript; sau đó viết một đoạn mã JavaScript ngắn để nút hiện thông báo khi được bấm.

- [ ] Xác định tiêu đề, mô tả và nút cần có.
- [ ] Liệt kê hai thay đổi trình bày phù hợp cho CSS.
- [ ] Nêu hành vi JavaScript khi người dùng bấm nút.
- [ ] Viết mã tìm nút và lắng nghe sự kiện `click`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

HTML cần chứa tiêu đề, đoạn mô tả và nút. CSS có thể đặt cỡ chữ tiêu đề, màu nền nút và khoảng cách giữa các phần. JavaScript đăng ký sự kiện click để hiển thị thông báo.

```javascript
const button = document.querySelector("button");

button.addEventListener("click", function () {
  alert("Bạn muốn xem khóa học này.");
});
```

Mã giả định chỉ có một nút phù hợp trong trang. Nếu trang có nhiều nút, cần chọn nút cụ thể hơn.
</details>

## 9. Những lỗi thường gặp
- **Nhầm HTML với CSS** — HTML khai báo phần tử và ý nghĩa nội dung; CSS điều khiển cách phần tử hiển thị.
- **Nhầm JavaScript với nội dung trang** — JavaScript tạo logic và phản hồi, còn phần tử được khai báo trong HTML.
- **Cho rằng không có CSS thì trang không hiển thị** — trình duyệt vẫn có thể hiển thị HTML với kiểu mặc định, dù giao diện thường thô và khó dùng hơn.
- **Cho rằng kiểm tra ở frontend là đủ** — JavaScript hỗ trợ trải nghiệm, còn backend vẫn phải tự kiểm tra dữ liệu nhận được.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn vào ghi chú cá nhân:
1. HTML giúp trình duyệt và người dùng hiểu nội dung trang như thế nào?
2. CSS có thể thay đổi những đặc điểm nào mà không đổi cấu trúc nội dung?
3. JavaScript làm gì khi người dùng bấm nút?
4. Trong form đăng nhập, vì sao cần cả ba công nghệ và backend?

## 11. Câu hỏi ôn tập

### Câu 1
Công nghệ nào mô tả cấu trúc nội dung của trang web?

A. HTML  
B. CSS  
C. JavaScript  
D. Backend  

**Đáp án:** A. **Giải thích:** HTML đánh dấu tiêu đề, đoạn văn, nút và các nội dung khác. CSS mô tả trình bày, JavaScript tạo hành vi, còn backend xử lý phía máy chủ.

### Câu 2
Muốn đổi màu nền và khoảng đệm của nút mà giữ nguyên nội dung nút, nên chỉnh phần nào?

A. HTML để đổi loại nội dung thành đoạn văn  
B. CSS để đặt màu nền và khoảng đệm  
C. JavaScript để đăng ký sự kiện click mới  
D. Backend để lưu màu sắc của nút  

**Đáp án:** B. **Giải thích:** Màu nền và khoảng đệm là cách trình bày nên thuộc CSS. HTML định nghĩa nút, JavaScript xử lý hành vi và backend không cần thiết cho thay đổi kiểu dáng này.

### Câu 3
JavaScript trong trình duyệt có thể làm việc nào?

A. Đặt tên miền cho trang web  
B. Thay thế toàn bộ phần tử HTML trong mọi trường hợp  
C. Phản hồi khi người dùng bấm nút  
D. Đảm bảo dữ liệu người dùng luôn an toàn ở máy chủ  

**Đáp án:** C. **Giải thích:** JavaScript có thể lắng nghe thao tác và phản hồi. Nó không tự đặt tên miền, không thay thế nhu cầu có cấu trúc HTML, và kiểm tra ở trình duyệt không bảo đảm an toàn phía máy chủ.

### Câu 4

Trong form đăng nhập, những nhiệm vụ nào có thể thuộc JavaScript? (chọn nhiều)

A. Tạo phần tử ô nhập email trong cấu trúc tài liệu  
B. Lắng nghe thao tác bấm nút đăng nhập  
C. Căn giữa form bằng quy tắc bố cục  
D. Kiểm tra email có rỗng không khi người dùng gửi form  

**Đáp án:** B, D. **Giải thích:** JavaScript có thể lắng nghe thao tác và kiểm tra dữ liệu khi người dùng gửi form. Tạo ô nhập là nhiệm vụ cấu trúc của HTML; căn giữa form là nhiệm vụ trình bày của CSS.
### Câu 5
Đúng hay sai: Nếu không có CSS, trình duyệt không thể hiển thị nội dung HTML.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trình duyệt vẫn hiển thị HTML bằng kiểu mặc định; trang thường kém trau chuốt và khó dùng hơn.

### Câu 6
Trong ví dụ JavaScript, `document.querySelector("button")` làm gì?

A. Tạo một nút mới và chèn vào cuối trang  
B. Đăng ký sự kiện click cho mọi phần tử trong trang  
C. Tìm một phần tử nút phù hợp trong tài liệu  
D. Gửi dữ liệu của nút lên backend  

**Đáp án:** C. **Giải thích:** `querySelector` tìm phần tử đầu tiên phù hợp với bộ chọn CSS được truyền vào. Nó không tự tạo nút, đăng ký sự kiện hay gửi dữ liệu.

### Câu 7
Vì sao kiểm tra dữ liệu bằng JavaScript ở form đăng nhập chưa đủ để bảo vệ ứng dụng?

**Đáp án:** Người dùng có thể bỏ qua hoặc thay đổi mã chạy ở trình duyệt. Backend cần kiểm tra lại dữ liệu khi nhận yêu cầu để áp dụng quy tắc của ứng dụng.

## 12. Tóm tắt kiến thức
- HTML mô tả cấu trúc và nội dung như tiêu đề, đoạn văn, hình ảnh, liên kết, nút và form.
- CSS quyết định cách trình bày: màu sắc, chữ, khoảng cách, vị trí, bố cục, viền, bóng và hiệu ứng cơ bản.
- JavaScript tạo logic và tương tác như phản hồi thao tác, kiểm tra dữ liệu, cập nhật nội dung và gọi API.
- Một form đăng nhập cần phối hợp: HTML tạo trường và nút, CSS trình bày, JavaScript xử lý thao tác và trao đổi với backend.
- Kiểm tra ở frontend có ích cho trải nghiệm nhưng backend vẫn phải kiểm tra dữ liệu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: HTML Living Standard; CSS Cascading and Inheritance; JavaScript DOM và Events

## 14. Bài học tiếp theo
Học tiếp [Kết nối frontend với backend và nguyên tắc giao diện cơ bản](./03-ket-noi-frontend-voi-backend-va-nguyen-tac-giao.md) để hiểu dữ liệu đi từ giao diện tới máy chủ như thế nào và cách xây dựng giao diện dễ dùng.
