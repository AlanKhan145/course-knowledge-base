---
id: "react--09"
title: "Ôn tập: Khởi tạo và cấu trúc ứng dụng"
description: "Hệ thống hóa cách khởi tạo dự án React, cấu trúc tệp, JSX, trạng thái và tư duy khai báo để tự tin bắt đầu một ứng dụng nhỏ."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "vite", "jsx", "on-tap"]
objectives:
  - "Giải thích vai trò của các tệp chính và cách React hiển thị giao diện trong root."
  - "So sánh CodeSandbox với dự án React chạy cục bộ bằng Vite."
  - "Mô tả cách JSX, useState và map phối hợp để tạo giao diện động."
  - "Phân biệt tư duy khai báo với cách cập nhật DOM tường minh và vận dụng khi đọc mã."
prerequisites:
  - "Bài trước: Component, props và luồng dữ liệu"
assessment: true
---

# Ôn tập: Khởi tạo và cấu trúc ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các mảnh từ cấu trúc dự án đến cách React cập nhật giao diện theo trạng thái. Nắm được luồng đó giúp bạn bắt đầu, đọc và sửa một ứng dụng nhỏ mà không phải tự cập nhật từng nút DOM.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module đã đi từ JSX, trạng thái và kết xuất danh sách đến cách tạo dự án, ôn JavaScript, rồi tổ chức giao diện bằng component và props. Bài ôn tập gom các ý đó thành một luồng: chuẩn bị môi trường, xác định điểm gắn ứng dụng, mô tả giao diện, rồi để dữ liệu quyết định phần nào đang hiển thị.

Bạn có thể chọn môi trường trực tuyến để bắt đầu nhanh hoặc cài dự án cục bộ để tùy chỉnh sâu. Dù chọn cách nào, những nguyên tắc React cơ bản vẫn giống nhau: giao diện được mô tả bằng JSX, trạng thái biểu diễn điều đang xảy ra, và React cập nhật phần giao diện cần thiết khi trạng thái đổi.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vai trò của `index.html`, `index.js` và `App.js` trong cấu trúc được giới thiệu.
- [ ] So sánh CodeSandbox và Vite theo cài đặt, tốc độ bắt đầu, khả năng tùy chỉnh và editor.
- [ ] Trình bày cách `useState` và `.map()` tạo giao diện động từ dữ liệu.
- [ ] Nhận diện khi nào mã đang mô tả kết quả (khai báo) và khi nào đang chỉ dẫn từng bước (tường minh).

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

- [Bài JSX, useState, kết xuất danh sách và tư duy khai báo](./01-jsx-usestate-ket-xuat-danh-sach-va-tu-duy-khai-bao.md): xem lại cách biểu diễn giao diện và danh sách.
- [Bài Tạo và chạy dự án React với CodeSandbox hoặc Vite](./02-tao-va-chay-du-an-react-voi-codesandbox-hoac-vite.md): xem lại lựa chọn môi trường và lệnh chạy.
- [Bài Ôn tập JavaScript cơ bản và chuẩn bị môi trường thực hành](./03-on-tap-javascript-co-ban-va-chuan-bi-moi-truong.md): ôn biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp, hàm, mảng và tương tác DOM.
- [Component, props và luồng dữ liệu](./04-component-props-va-luong-du-lieu.md): bài học ngay trước bài ôn này.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
  A["Môi trường"] --> B["Cấu trúc tệp"]
  B --> C["Điểm root"]
  C --> D["App và JSX"]
  D --> E["State"]
  E --> F["Danh sách map"]
  F --> G["Giao diện cập nhật"]
  H["Component và props"] --> D
  I["Tư duy khai báo"] --> G
```

Môi trường là nơi viết và chạy mã; cấu trúc tệp cho biết điểm bắt đầu và nơi đặt giao diện chính. React gắn vào phần tử root rồi dựng giao diện từ component ứng dụng. JSX mô tả cấu trúc, còn trạng thái cung cấp dữ liệu có thể thay đổi. Khi cần lặp dữ liệu thành các mục, `.map()` tạo ra phần tử tương ứng để React kết xuất.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **root** (điểm gốc của giao diện) | Phần tử HTML mà React dùng làm điểm gắn để quản lý và kết xuất giao diện ứng dụng. Trong cấu trúc được giới thiệu, `index.html` có một `<div id="root">`. | React gắn ứng dụng vào `<div id="root">`. |
| **JSX** (cú pháp mô tả giao diện trong JavaScript) | Cú pháp cho phép viết cấu trúc giống HTML trong mã JavaScript của React; công cụ build chuyển đổi cú pháp này để trình duyệt chạy được. JSX không phải cú pháp JavaScript thuần nếu thiếu bước chuyển đổi phù hợp. | `const title = <h1>Danh mục</h1>;` |
| **build configuration** (cấu hình build) | Cấu hình của công cụ như Babel hoặc Webpack trong cách thiết lập được nêu, giúp chuyển JSX thành mã JavaScript mà trình duyệt xử lý. Các dự án hiện đại có thể dùng công cụ build khác. | Vite cấu hình quy trình phát triển và build dự án. |
| **state** (trạng thái) | Dữ liệu có thể thay đổi và ảnh hưởng đến giao diện. Khi cập nhật state bằng setter tương ứng, React lên lịch kết xuất lại component để phản ánh giá trị mới. | `activeContentIndex` giữ chỉ số tab đang chọn. |
| **useState** (hook quản lý trạng thái) | Hook React trả về giá trị trạng thái hiện tại và hàm cập nhật trạng thái. Tên setter có thể do người viết chọn; trong ví dụ là `setActiveContentIndex`. | `const [activeContentIndex, setActiveContentIndex] = useState(0);` |
| **render** (kết xuất giao diện) | Quá trình React tính cấu trúc giao diện từ component, props và state, rồi đồng bộ thay đổi cần thiết với DOM. | Đổi tab làm phần nội dung được kết xuất lại. |
| **nested array** (mảng lồng nhau) | Mảng mà mỗi phần tử có thể là một mảng khác, hữu ích khi nhóm dữ liệu theo tab hoặc danh mục. | `[['Giới thiệu', 'Cài đặt'], ['Ví dụ']]` |
| **.map()** (phép biến đổi từng phần tử mảng) | Phương thức JavaScript tạo một mảng mới bằng cách gọi hàm cho từng phần tử; trong JSX thường dùng để tạo danh sách phần tử giao diện. | `items.map(item => <li key={item}>{item}</li>)` |
| **declarative programming** (lập trình khai báo) | Cách mô tả giao diện mong muốn dựa trên dữ liệu; React xử lý việc cập nhật DOM cần thiết khi đầu vào thay đổi. | “Tab đang chọn là tab thứ hai” được biểu diễn bởi state. |
| **imperative programming** (lập trình tường minh) | Cách chỉ dẫn từng bước máy tính cần làm, chẳng hạn tìm phần tử, gắn sự kiện, xóa nội dung cũ và chèn nội dung mới vào DOM. | Tự gọi `querySelector` rồi thay `innerHTML`. |
| **CodeSandbox** (môi trường lập trình trực tuyến) | Môi trường trên trình duyệt để viết, chạy và xem kết quả mã; có thể dùng để thực hành mà không cần cài phần mềm cục bộ. | Mở một React workspace để thử component. |
| **Vite** (công cụ tạo và chạy dự án) | Công cụ thường được gợi ý trong lộ trình để khởi tạo và chạy dự án React cục bộ. | `npm create vite@latest` |
| **Node.js** (môi trường chạy JavaScript) | Môi trường cần cài trên máy để sử dụng npm và chạy các công cụ phát triển dự án cục bộ. | Chạy `npm install` trong thư mục dự án. |
| **console** (bảng điều khiển) | Nơi xem thông tin được ghi bằng `console.log()` hoặc thông báo trong lúc phát triển. | Mở Console trong CodeSandbox để xem giá trị biến. |
| **DOM** (mô hình đối tượng tài liệu) | Cấu trúc đối tượng mà trình duyệt tạo từ tài liệu HTML; mã giao diện có thể đọc hoặc thay đổi các phần tử DOM. | Cập nhật `textContent` là thao tác trực tiếp lên DOM. |
| **asset** (tài nguyên dự án) | Tệp đi kèm như ảnh hoặc CSS được ứng dụng sử dụng. | Ảnh sản phẩm đặt trong thư mục tài nguyên. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 3 — chọn nhiều:** Khi cần dựng danh sách cho tab hiện tại, hai lựa chọn đúng là state xác định tab đang hoạt động và `.map()` biến mảng nội dung của tab thành các phần tử `<li>`. Không chọn thao tác DOM thủ công vì cách đó bỏ qua luồng khai báo; cũng không chọn `console.log()` vì nó chỉ ghi thông tin để kiểm tra, không tạo danh sách giao diện.

**Câu 7 — chọn một:** Trong cấu trúc đã học, `index.html` cung cấp phần tử root, `index.js` khởi động React, còn `App.js` chứa logic và giao diện chính. Vì thế phương án nói `App.js` là nơi khởi động trình duyệt là sai; phương án cho rằng React cần sẵn toàn bộ giao diện HTML cũng sai vì React kết xuất UI bên trong root.

**Câu 9 — tình huống:** Nếu người học muốn thử React trên máy không cài phần mềm, CodeSandbox phù hợp vì chạy trong trình duyệt. Vite là lựa chọn cho dự án cục bộ, thường cần Node.js; chọn Vite trong tình huống này sẽ không đáp ứng điều kiện không cài đặt.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **State và biến thường:** biến cục bộ có thể thay đổi trong một lần chạy hàm, nhưng tự gán lại biến không báo cho React cần cập nhật giao diện. Dùng setter của `useState` để cập nhật state.
- **JSX và HTML:** JSX trông gần giống HTML nhưng nằm trong mã JavaScript và được công cụ build xử lý. Không thể giả định rằng trình duyệt đọc JSX trực tiếp như một tệp HTML.
- **Kết xuất React và thao tác DOM trực tiếp:** React nhận mô tả UI rồi đồng bộ DOM. Tự xóa/chèn node bên cạnh React có thể khiến giao diện khó dự đoán.
- **Khai báo và tường minh:** khai báo nói giao diện cần trông thế nào theo dữ liệu; tường minh liệt kê từng lệnh sửa DOM. React khuyến khích cách khai báo cho giao diện.
- **`index.html` và `App.js`:** tệp HTML thường giữ khung tài liệu cùng root; component ứng dụng cung cấp UI bên trong root, không phải toàn bộ trang HTML.
- **CodeSandbox và Vite:** CodeSandbox chạy trực tuyến, nhanh để bắt đầu; Vite thường dùng cho dự án cục bộ, cần Node.js nhưng cho phép kiểm soát môi trường và editor.
- **`npm install` và `npm run dev`:** lệnh đầu cài các gói phụ thuộc của dự án; lệnh sau khởi chạy máy chủ phát triển. Lưu mã thường kích hoạt cập nhật trang trong môi trường phát triển.
- **Mảng dữ liệu và phần tử giao diện:** mảng là dữ liệu; `.map()` tạo kết quả giao diện từ dữ liệu đó. Không cần viết sẵn từng `<li>` nếu nội dung đến từ mảng.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Tệp nào thường cung cấp phần tử `<div id="root">` trong cấu trúc React cơ bản được giới thiệu?

A. `index.html`  
B. `App.js`  
C. `package.json`  
D. `index.js`  

**Đáp án:** A. **Giải thích:** `index.html` có phần tử root; `App.js` chứa giao diện chính, `index.js` khởi động ứng dụng, còn `package.json` mô tả cấu hình và phụ thuộc dự án.

### Câu 2

Trong cấu trúc được giới thiệu, nhiệm vụ chính của `index.js` là gì?

A. Chứa toàn bộ CSS của mọi component.  
B. Khởi động ứng dụng React và gắn nó vào root.  
C. Lưu ảnh và các tài nguyên tĩnh của ứng dụng.  
D. Cung cấp dữ liệu của mọi danh sách dưới dạng HTML.  

**Đáp án:** B. **Giải thích:** `index.js` là điểm khởi động; CSS, asset và dữ liệu có thể nằm ở các tệp khác, còn `index.html` cung cấp phần tử root.

### Câu 3

Giả sử một ứng dụng có nhiều nhóm mục theo tab và cần hiện các mục của tab đang chọn (chọn nhiều). Cách nào phù hợp với cách làm React đã học?

A. Xóa mọi phần tử trong root mỗi lần nhấn tab.  
B. Ghi các mục ra Console rồi để người dùng chọn.  
C. Dùng state giữ tab hiện tại và `.map()` nhóm dữ liệu đó thành `<li>`.  
D. Tạo một tệp HTML riêng cho từng mục trong mảng.  

**Đáp án:** C. **Giải thích:** State xác định nhóm đang chọn, `.map()` biến dữ liệu nhóm thành danh sách giao diện; các phương án khác không kết xuất danh sách theo luồng React.

### Câu 4

Phát biểu nào mô tả đúng nhất JSX?

A. Là một ngôn ngữ đánh dấu độc lập chỉ lưu trong `index.html`.  
B. Là cú pháp JavaScript thuần mà mọi trình duyệt luôn đọc trực tiếp.  
C. Là công cụ thay thế cho Node.js khi chạy dự án.  
D. Là cú pháp cho phép mô tả giao diện giống HTML trong mã JavaScript, được công cụ build xử lý.  

**Đáp án:** D. **Giải thích:** JSX thường được chuyển đổi trong quy trình build; nó không phải cú pháp JavaScript thuần mà trình duyệt mặc nhiên hiểu.

### Câu 5

Đúng hay sai: Khi giá trị `activeContentIndex` được cập nhật bằng hàm setter từ `useState`, React có thể kết xuất lại component để giao diện phản ánh tab mới.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Setter cập nhật state và khiến React lên lịch kết xuất lại; chỉ gán lại một biến thường không tạo cùng tín hiệu cho React.

### Câu 6

Điểm khác nhau chính giữa lập trình khai báo và lập trình tường minh khi cập nhật giao diện là gì?

A. Khai báo mô tả kết quả mong muốn; tường minh chỉ dẫn từng bước thao tác.  
B. Khai báo chỉ dùng được với CSS; tường minh chỉ dùng với HTML.  
C. Khai báo bắt buộc sửa DOM bằng tay; tường minh tự đoán giao diện.  
D. Hai cách giống nhau, chỉ khác tên hàm trong JavaScript.  

**Đáp án:** A. **Giải thích:** React thường dùng cách khai báo; cách tường minh yêu cầu viết các bước như tìm, xóa và chèn node DOM.

### Câu 7

Ghép vai trò nào dưới đây phù hợp với cấu trúc ứng dụng được giới thiệu?

A. `index.html` khởi động React, `index.js` chứa CSS, `App.js` chỉ lưu asset.  
B. `index.html` có root, `index.js` khởi động React, `App.js` chứa logic và UI chính.  
C. `index.html` chứa state, `index.js` tạo danh sách, `App.js` cài Node.js.  
D. `index.html` chứa toàn bộ UI bắt buộc, `index.js` chỉ mở Console, `App.js` là trình duyệt.  

**Đáp án:** B. **Giải thích:** Đây là cách phân vai được giới thiệu; các tệp còn lại trong đáp án không có những nhiệm vụ được gán ở đó.

### Câu 8

Đúng hay sai: Khi dùng React, nhà phát triển phải viết sẵn toàn bộ nội dung giao diện trong HTML và React chỉ đọc lại nội dung đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** React kết xuất UI từ component vào root; không cần viết sẵn toàn bộ giao diện trong tệp HTML.

### Câu 9

Giả sử bạn đang dùng máy không thể cài phần mềm và muốn viết, chạy React ngay trong trình duyệt. Nên bắt đầu bằng cách nào?

A. Tạo dự án Vite cục bộ và bỏ qua bước cài Node.js.  
B. Chỉ mở `index.html` bằng trình duyệt vì JSX tự chạy.  
C. Dùng CodeSandbox để mở React workspace trực tuyến.  
D. Cài editor cục bộ nhưng không cần môi trường chạy JavaScript.  

**Đáp án:** C. **Giải thích:** CodeSandbox cho phép viết và chạy trên trình duyệt mà không cần cài phần mềm; dự án Vite cục bộ cần môi trường Node.js.

### Câu 10

Sau khi tạo một dự án Vite cục bộ, thứ tự thao tác nào hợp lý để cài gói rồi chạy môi trường phát triển?

A. `npm run dev`, sau đó `npm install`, rồi tạo dự án.  
B. Mở Console, chạy `index.html`, rồi cài VS Code bằng npm.  
C. Chạy `npm install` ở thư mục bất kỳ, rồi mở `App.js` bằng trình duyệt.  
D. Vào thư mục dự án, chạy `npm install`, sau đó `npm run dev`.  

**Đáp án:** D. **Giải thích:** Cài phụ thuộc trong thư mục dự án trước, sau đó chạy máy chủ phát triển bằng `npm run dev`.

### Câu 11

Giả sử một người mới muốn tùy chỉnh sâu dự án và dùng editor riêng như VS Code. Phương án nào phù hợp hơn với các lựa chọn đã học?

A. Dự án cục bộ, thường khởi tạo bằng Vite.  
B. Chỉ dùng Console trong CodeSandbox, không mở tệp.  
C. Chỉ dùng một tệp HTML và bỏ qua cấu hình dự án.  
D. Dùng CodeSandbox vì lựa chọn này không thể bị giới hạn tùy chỉnh.  

**Đáp án:** A. **Giải thích:** Dự án cục bộ cho phép tùy chỉnh và dùng editor riêng; CodeSandbox nhanh và tiện nhưng mức tùy chỉnh có giới hạn hơn.

### Câu 12

Trong một workspace CodeSandbox dùng để ôn JavaScript, nơi nào phù hợp để xem kết quả của `console.log()`?

A. Phần tử root trong trang HTML.  
B. Bảng điều khiển Console.  
C. Tệp CSS của dự án.  
D. Danh sách asset của ứng dụng.  

**Đáp án:** B. **Giải thích:** Console hiển thị nội dung ghi bằng `console.log()`; root là nơi React gắn giao diện, CSS định kiểu và asset là tài nguyên.

### Câu 13

Đúng hay sai: `.map()` tạo một mảng mới bằng cách gọi hàm cho từng phần tử, nên có thể dùng để tạo các phần tử `<li>` từ dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `.map()` biến đổi từng phần tử và trả về mảng kết quả, thường được dùng để mô tả danh sách trong JSX.

### Câu 14

Nêu vai trò của `useState` trong ví dụ chọn tab và cách thay đổi tab làm giao diện cập nhật.

**Đáp án:** `useState` giữ chỉ số tab đang chọn và cung cấp setter để cập nhật chỉ số đó. Khi setter được gọi, React kết xuất lại component để hiển thị nội dung ứng với tab mới.

### Câu 15

Nêu hai khác biệt giữa CodeSandbox và dự án React cục bộ.

**Đáp án:** CodeSandbox chạy trong trình duyệt và không cần cài phần mềm để bắt đầu. Dự án cục bộ thường cần Node.js, nhưng cho phép dùng editor riêng và tùy chỉnh sâu hơn.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- `index.html` cung cấp root; `index.js` khởi động React; `App.js` chứa logic và giao diện chính theo cấu trúc được giới thiệu.
- React kết xuất giao diện bên trong root từ component, nên không cần dựng sẵn toàn bộ UI trong HTML.
- JSX cho phép mô tả cấu trúc giống HTML trong JavaScript và cần được quy trình build xử lý.
- State giữ dữ liệu giao diện có thể thay đổi; setter từ `useState` giúp React biết cần cập nhật.
- `.map()` chuyển từng phần tử của mảng thành phần tử giao diện, chẳng hạn các mục `<li>` của tab hiện tại.
- CodeSandbox phù hợp để bắt đầu trực tuyến; Vite phù hợp với dự án cục bộ cần Node.js và mức tùy chỉnh cao hơn.
- Tư duy khai báo mô tả UI mong muốn theo dữ liệu; thao tác tường minh liệt kê từng bước sửa DOM.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Xây dựng một ứng dụng React hoàn chỉnh có nhiều trang, dữ liệu từ API và bộ kiểm thử.).

Tiếp theo, bạn sẽ học [Sự kiện, biểu mẫu và kết xuất giao diện](../03-xay-dung-giao-dien-tuong-tac/01-su-kien-bieu-mau-va-ket-xuat-giao-dien.md), nơi các thao tác của người dùng trở thành đầu vào để giao diện phản hồi.
