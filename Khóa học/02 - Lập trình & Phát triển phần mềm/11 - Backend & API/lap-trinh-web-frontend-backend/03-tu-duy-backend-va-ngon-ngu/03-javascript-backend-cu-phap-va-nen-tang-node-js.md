---
id: "webdev--14"
title: "JavaScript backend: cú pháp và nền tảng Node.js"
description: "Giải thích vai trò và đặc điểm của JavaScript, phân biệt môi trường trình duyệt với Node.js, đồng thời vận dụng cú pháp nền tảng để đọc và viết ví dụ backend đơn giản."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "javascript", "node-js"]
objectives:
  - "Giải thích JavaScript là gì, vai trò của nó trong web và ý nghĩa của ngôn ngữ bậc cao."
  - "So sánh môi trường chạy JavaScript trong trình duyệt và trên máy chủ với Node.js."
  - "Liệt kê các phong cách lập trình và tình huống frontend, backend JavaScript thường xử lý."
  - "Vận dụng biến, vòng lặp, object, class và hàm mảng để đọc hoặc viết ví dụ JavaScript cơ bản."
prerequisites:
  - "Ngôn ngữ backend, runtime và cách chọn công nghệ"
assessment: true
---

# JavaScript backend: cú pháp và nền tảng Node.js

> [!SUMMARY] Tóm tắt nhanh
> JavaScript có thể xử lý tương tác trong trình duyệt và logic phía máy chủ khi chạy trong Node.js. Hiểu phần dùng chung và giới hạn của từng môi trường giúp bạn chuyển từ kiến thức frontend sang backend có cơ sở.

## 1. Tổng quan

HTML, CSS và JavaScript đảm nhiệm những vai trò khác nhau khi xây dựng web: HTML tổ chức nội dung, CSS định dạng giao diện, còn JavaScript tạo hành vi và xử lý logic. JavaScript thường được thấy trong trình duyệt, nhưng cũng có thể chạy phía máy chủ nhờ Node.js. Vì vậy, đây là ngôn ngữ thuận tiện để học cách hai phía của ứng dụng phối hợp. Bài này tập trung vào nền tảng JavaScript và môi trường chạy; bài tiếp theo đi sâu vào bất đồng bộ, module và ứng dụng web.

## 2. Mục tiêu học tập

- [ ] Giải thích JavaScript là gì, vai trò của nó trong web và ý nghĩa của ngôn ngữ bậc cao.
- [ ] So sánh môi trường chạy JavaScript trong trình duyệt và trên máy chủ với Node.js.
- [ ] Liệt kê các phong cách lập trình và tình huống frontend, backend JavaScript thường xử lý.
- [ ] Vận dụng biến, vòng lặp, object, class và hàm mảng để đọc hoặc viết ví dụ JavaScript cơ bản.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ mối quan hệ giữa frontend, backend và **runtime** (môi trường thực thi): mã nguồn cần một môi trường phù hợp để chạy. Đọc lại [Ngôn ngữ backend, runtime và cách chọn công nghệ](./02-ngon-ngu-backend-runtime-va-cach-chon-cong-nghe.md) nếu cần củng cố khái niệm này.

JavaScript đã xuất hiện ở phía trình duyệt trong quá trình học giao diện. Ở đây, ta giữ nguyên ngôn ngữ nhưng đổi môi trường chạy để tìm hiểu cách nó phục vụ backend.

## 4. Thử đoán trước

1. Một nút bấm đổi dòng chữ trên trang và một máy chủ trả về dữ liệu: việc nào chạy trong trình duyệt, việc nào có thể chạy trong Node.js?
2. Vì sao dùng chung JavaScript ở hai phía không có nghĩa mọi API đều dùng được ở cả hai nơi?
3. Nếu cần nhân đôi từng số trong một danh sách, phong cách viết nào giúp biến đổi trực tiếp từng phần tử?

## 5. Kiến thức cốt lõi

### 5.1. JavaScript và vai trò trong web

**JavaScript** là ngôn ngữ lập trình bậc cao phổ biến trong phát triển web. Nó dùng để tạo tương tác, nội dung động, xử lý logic phía trình duyệt, giao tiếp với server, và xử lý phía backend thông qua Node.js. Chẳng hạn, HTML tạo nút đăng nhập, CSS làm nút dễ nhìn, còn JavaScript phản ứng khi người dùng bấm nút.

JavaScript có thể kiểm tra dữ liệu biểu mẫu, mở menu, tải nội dung mà không tải lại cả trang, gọi API lấy danh sách sản phẩm và cập nhật giỏ hàng. Nó là trung tâm của phần lớn logic web hiện đại, nhưng không thay thế HTML hay CSS: ba công nghệ bổ trợ nhau.

| Công nghệ | Vai trò thường gặp | Ví dụ |
|---|---|---|
| HTML | Cấu trúc và nội dung | Tạo nút, tiêu đề, biểu mẫu |
| CSS | Trình bày giao diện | Màu, khoảng cách, bố cục |
| JavaScript | Hành vi và logic | Xử lý click, kiểm tra dữ liệu, gọi API |

### 5.2. Ngôn ngữ bậc cao, linh hoạt và hệ sinh thái

Ngôn ngữ bậc cao gần với cách con người diễn đạt ý tưởng hơn mã máy. JavaScript dễ đọc và viết hơn mã máy, không yêu cầu người mới quản lý nhiều chi tiết phần cứng, nên họ có thể tập trung vào logic nghiệp vụ. Điều này hỗ trợ viết và thử nghiệm logic nhanh, dù vẫn cần hiểu môi trường và hành vi của chương trình.

**Versatile** (linh hoạt, đa dụng) nghĩa là có thể dùng trong nhiều tình huống. JavaScript phục vụ frontend, backend, full-stack, script tự động hóa, xử lý realtime, ứng dụng web phức tạp và công cụ dòng lệnh với Node.js. Hệ sinh thái của nó gồm thư viện, framework, công cụ build, package manager, cộng đồng và tài liệu phong phú. Những nguồn lực này có thể giúp tìm giải pháp và làm dự án nhanh hơn; chúng không tự đảm bảo mã nguồn đúng hay an toàn.

### 5.3. Hai môi trường chạy

**Client-side** (phía người dùng) thường là trình duyệt. JavaScript ở đây có thể tìm và sửa phần tử HTML, cập nhật giao diện, xử lý click hoặc submit, gọi API và hiển thị nội dung động. Ví dụ sau đăng ký sự kiện click cho phần tử có id `btn`:

```javascript
document.getElementById("btn").addEventListener("click", function () {
  alert("Bạn vừa bấm nút");
});
```

**Server-side** (phía máy chủ) là phần xử lý trên server. **Node.js** là môi trường chạy JavaScript ngoài trình duyệt; nó cung cấp khả năng xây web server, tạo API, xử lý file và kết nối database. Đoạn ví dụ HTTP cơ bản:

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from Node.js");
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
```

Ở đây, `require` nạp module HTTP của Node.js, hàm tạo server nhận yêu cầu và phản hồi bằng chuỗi, rồi server lắng nghe cổng 3000. Đây là minh họa tối giản, chưa xử lý định tuyến hay lỗi.

```mermaid
flowchart LR
  A["Trình duyệt"] --> B["JavaScript client-side"]
  B --> C["Gọi API"]
  C --> D["Node.js server-side"]
  D --> E["Phản hồi dữ liệu"]
  E --> A
```

### 5.4. Cú pháp và phong cách lập trình

JavaScript hỗ trợ nhiều cách tổ chức chương trình. Với **lập trình thủ tục**, ta mô tả lần lượt các bước qua biến, điều kiện, vòng lặp và lời gọi hàm. Ví dụ tính tổng các số từ 1 đến 5:

```javascript
let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}
console.log(total);
```

Tính tay, tổng bằng 15. `let` cho phép cập nhật `total`; mỗi vòng lặp cộng giá trị `i` vào tổng.

Với **lập trình hướng đối tượng**, object và class gom dữ liệu cùng hành vi liên quan. **Class** (lớp) là khuôn để tạo object:

```javascript
class User {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    console.log("Xin chào " + this.name);
  }
}

const user1 = new User("An");
user1.sayHello();
```

Với **lập trình hàm**, ta có thể biến đổi dữ liệu bằng hàm. Hàm `map` tạo danh sách mới từ các phần tử cũ:

```javascript
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log(doubled);
```

Các phong cách này khiến JavaScript linh hoạt với nhiều kiểu tư duy và dự án. Chọn cách phù hợp giúp mã rõ ràng; một chương trình có thể kết hợp nhiều phong cách.

### 5.5. Frontend, backend và full-stack

Ở frontend, JavaScript tạo tương tác như bấm nút, mở menu, chuyển tab, popup hoặc kéo thả; thao tác DOM để tìm, thêm, xóa phần tử, đổi nội dung hay style; và gọi API. **DOM** (mô hình đối tượng tài liệu) là cách trình duyệt biểu diễn tài liệu HTML để mã có thể thao tác. Ví dụ đổi nội dung tiêu đề:

```javascript
document.getElementById("title").textContent = "Nội dung mới";
```

Một lời gọi API có thể lấy sản phẩm rồi chuyển phản hồi thành JSON:

```javascript
fetch("/api/products")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  });
```

Ở backend, JavaScript có thể tạo server, viết API, xử lý dữ liệu và kết nối database. **Full-stack** (phát triển cả frontend lẫn backend) là làm việc ở cả hai phía. Dùng một ngôn ngữ có thể giảm số ngôn ngữ phải học ban đầu, giúp chuyển từ frontend sang backend, chia sẻ một số logic và làm dự án cá nhân hoặc MVP nhanh. Việc chia sẻ logic tùy thiết kế; hai phía vẫn có môi trường, trách nhiệm và quyền truy cập khác nhau.

## 6. Giải thích chi tiết

JavaScript chạy ở hai nơi nhờ các runtime khác nhau. Trình duyệt cung cấp đối tượng như `document` để thao tác trang; Node.js cung cấp API phía máy chủ như module HTTP và khả năng làm việc với file. Vì vậy, đoạn dùng `document` không thể chạy nguyên trạng trong tiến trình Node.js thông thường, còn mã server không nên được coi là mã giao diện. Ngôn ngữ chung không làm cho API môi trường trở nên giống nhau.

> [!TIP] Chọn đúng môi trường
> Khi gặp một API trong mã, hãy hỏi chương trình đang chạy ở đâu. `document` thường chỉ ra trình duyệt; module `http` của Node.js chỉ ra phía server.

JavaScript hữu ích cho full-stack vì người học chuyển được kiến thức cú pháp như biến, hàm, điều kiện và object. Tuy vậy, hiểu cú pháp chưa đủ để xây dịch vụ thực tế: backend còn cần kiến thức về request, response, dữ liệu, bảo mật và vận hành. Các phần sau của khóa sẽ học riêng những trách nhiệm đó.

> [!WARNING] Không tin dữ liệu đầu vào
> Kiểm tra biểu mẫu trong trình duyệt cải thiện trải nghiệm, nhưng không thay thế kiểm tra ở server. Người dùng có thể bỏ qua giao diện và gửi dữ liệu trực tiếp đến backend.

Hệ sinh thái lớn đem lại nhiều thư viện, framework, công cụ build và package manager. Chúng hỗ trợ tái sử dụng và tổ chức dự án, nhưng người mới nên nắm cú pháp nền tảng trước để hiểu công cụ đang giải quyết vấn đề gì. Mỗi phong cách lập trình cũng có ích riêng: thủ tục dễ theo dõi từng bước, hướng đối tượng gom trạng thái cùng hành vi, còn hàm biến đổi dữ liệu theo cách ngắn gọn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn hiển thị danh sách sản phẩm và trả nội dung phản hồi từ server. Ta tách vấn đề theo môi trường:

1. HTML cung cấp vị trí hiển thị danh sách; CSS định dạng danh sách. JavaScript không cần thay vai trò của hai công nghệ này.
2. JavaScript phía trình duyệt gọi `fetch("/api/products")`. Khi nhận phản hồi, mã chuyển nội dung JSON thành dữ liệu rồi cập nhật giao diện. Mã này cần API của trình duyệt.
3. Node.js phía server nhận yêu cầu, có thể truy cập dữ liệu sản phẩm và tạo phản hồi API. Mã server không thao tác `document` của trang người dùng.
4. Nếu cần nhân đôi giá sản phẩm trong một danh sách giả định, có thể dùng `map`: với `[10, 20]`, phép nhân đôi từng phần tử cho `[20, 40]` (tính tay). Đây là ví dụ về biến đổi dữ liệu, chưa phải quy tắc giá của cửa hàng.

Lý do tách như vậy là trình duyệt đảm nhận trình bày và tương tác cho người dùng, còn server chịu trách nhiệm xử lý phía máy chủ. JavaScript có thể xuất hiện ở cả hai chỗ, nhưng mã phải dùng đúng năng lực của runtime tương ứng.

## 8. Thực hành

Tạo một tệp JavaScript nhỏ để tính tổng các số từ 1 đến 5, tạo một class `User` có thuộc tính `name` và phương thức chào, sau đó dùng `map` nhân đôi danh sách `[1, 2, 3]`. Chưa cần cài framework.

- [ ] Dùng vòng lặp và biến `total` để tính tổng.
- [ ] Tạo object từ class và gọi phương thức chào.
- [ ] Tạo danh sách mới bằng `map`, không sửa danh sách ban đầu.
- [ ] Ghi một câu phân biệt mã thao tác DOM với mã Node.js.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```javascript
let total = 0;
for (let i = 1; i <= 5; i++) {
  total += i;
}

class User {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    return "Xin chào " + this.name;
  }
}

const user = new User("An");
const doubled = [1, 2, 3].map(num => num * 2);
console.log(total, user.sayHello(), doubled);
```

Vòng lặp cộng lần lượt từng số; class gom tên và hành vi; `map` tạo mảng mới. Mã thao tác DOM cần trình duyệt, còn Node.js chạy JavaScript phía server với API riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm JavaScript với HTML** — HTML tạo cấu trúc; JavaScript xử lý hành vi và logic.
- **Nhầm Node.js với một ngôn ngữ** — JavaScript là ngôn ngữ; Node.js là runtime cho JavaScript ngoài trình duyệt.
- **Nhầm client-side với server-side** — client-side chạy ở trình duyệt người dùng; server-side chạy trên máy chủ.
- **Nhầm dùng chung ngôn ngữ với dùng chung mọi API** — cú pháp có thể dùng ở hai phía, nhưng `document` và API của Node.js thuộc môi trường khác nhau.

## 10. Giải thích bằng lời của bạn

1. JavaScript bổ sung điều gì cho HTML và CSS?
2. Runtime có vai trò gì khi chạy JavaScript?
3. Vì sao JavaScript phù hợp để học full-stack, và giới hạn của lợi thế đó là gì?
4. Hãy nêu một tình huống phù hợp với lập trình thủ tục, hướng đối tượng hoặc lập trình hàm.

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của JavaScript trong một trang web là gì?

A. Tổ chức cấu trúc nội dung và các vùng biểu mẫu  
B. Quy định màu sắc, khoảng cách và cách dàn trang  
C. Tạo hành vi tương tác và xử lý logic của trang  
D. Lưu trữ lâu dài dữ liệu của mọi người dùng  

**Đáp án:** C. **Giải thích:** JavaScript xử lý hành vi và logic; HTML tổ chức nội dung, CSS trình bày, còn lưu trữ dữ liệu lâu dài cần dịch vụ phù hợp.

### Câu 2

Điều gì mô tả đúng Node.js?

A. Môi trường cho JavaScript chạy ngoài trình duyệt, thường dùng phía server  
B. Một bộ chọn CSS để tạo giao diện tương tác trong HTML  
C. Ngôn ngữ thay thế hoàn toàn JavaScript khi xây dựng web  
D. Một loại database chỉ lưu danh sách sản phẩm của ứng dụng  

**Đáp án:** A. **Giải thích:** Node.js là runtime cho JavaScript ngoài trình duyệt; nó không phải ngôn ngữ, CSS hay database.

### Câu 3

Đoạn mã `numbers.map(num => num * 2)` thực hiện việc gì?

A. Xóa mọi phần tử lẻ khỏi mảng ban đầu  
B. Tạo mảng mới với mỗi giá trị được nhân đôi  
C. Cộng tất cả phần tử rồi trả về một số  
D. Sắp xếp các phần tử theo thứ tự giảm dần  

**Đáp án:** B. **Giải thích:** `map` biến đổi từng phần tử và tạo mảng kết quả; lọc, cộng và sắp xếp là thao tác khác.

### Câu 4

Một lập trình viên dùng class `User` để tạo nhiều người dùng có tên và phương thức chào. Cách tổ chức này minh họa điều gì?

A. Lập trình thủ tục theo từng vòng lặp  
B. Thao tác DOM qua sự kiện click  
C. Lập trình hàm bằng cách lọc một mảng  
D. Lập trình hướng đối tượng với class và object  

**Đáp án:** D. **Giải thích:** Class định nghĩa khuôn tạo object có dữ liệu và hành vi, đây là cách tổ chức hướng đối tượng.

### Câu 5

Chọn tất cả phát biểu đúng về JavaScript và các môi trường chạy (chọn nhiều).

A. JavaScript có thể chạy trong trình duyệt để xử lý sự kiện người dùng.  
B. Dùng JavaScript ở hai phía khiến `document` tự có mặt trong Node.js.  
C. Node.js có thể được dùng để tạo server và API.  
D. JavaScript chỉ thích hợp cho hiệu ứng nhỏ trên website.  

**Đáp án:** A, C. **Giải thích:** Trình duyệt xử lý sự kiện và Node.js có thể tạo server/API. `document` thuộc môi trường trình duyệt, và JavaScript còn dùng cho nhiều việc khác ngoài hiệu ứng.

### Câu 6

Đúng hay sai: Kiểm tra biểu mẫu trong trình duyệt làm cho việc kiểm tra dữ liệu ở server không còn cần thiết.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Người dùng có thể bỏ qua giao diện và gửi yêu cầu trực tiếp, nên server vẫn phải kiểm tra dữ liệu.

### Câu 7

Giả sử một trang cần đổi nội dung tiêu đề khi người dùng bấm nút. Mã JavaScript thao tác `document.getElementById("title")` nên chạy ở đâu?

A. Trong cơ sở dữ liệu vì tiêu đề là dữ liệu dạng chữ  
B. Trong trình duyệt vì mã dùng DOM để sửa tài liệu trang  
C. Trong mọi runtime vì DOM là phần bắt buộc của JavaScript  
D. Chỉ trong package manager để tải nội dung tiêu đề  

**Đáp án:** B. **Giải thích:** `document` và DOM được trình duyệt cung cấp để mã thao tác tài liệu HTML; Node.js thông thường không có DOM trang đó.

### Câu 8

Vì sao JavaScript có thể phù hợp với người muốn học full-stack? **Đáp án:** JavaScript có thể chạy trong trình duyệt để xử lý giao diện và trong Node.js để xây dựng logic phía server. Người học có thể dùng một ngôn ngữ cho cả hai phía, dù vẫn cần tìm hiểu API và trách nhiệm riêng của từng môi trường.

## 12. Tóm tắt kiến thức

- JavaScript tạo tương tác và logic; HTML tổ chức nội dung, CSS trình bày giao diện.
- JavaScript là ngôn ngữ bậc cao và đa dụng, có thể phục vụ frontend, backend, tự động hóa và công cụ dòng lệnh.
- Trình duyệt và Node.js là các môi trường khác nhau, nên API sẵn có cũng khác nhau.
- JavaScript hỗ trợ phong cách thủ tục, hướng đối tượng và lập trình hàm.
- Full-stack dùng JavaScript ở hai phía có thể thuận tiện, nhưng không xóa bỏ khác biệt về trách nhiệm và môi trường.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- JavaScript: kiểu dữ liệu, biến, hàm, class và mảng
- Node.js: runtime, module HTTP và API máy chủ
- DOM và Fetch API

## 14. Bài học tiếp theo

[JavaScript backend: bất đồng bộ, module và ứng dụng web](./04-javascript-backend-bat-dong-bo-module-va-ung-dung.md) sẽ nối nền tảng cú pháp với cách tổ chức mã và xử lý công việc bất đồng bộ trong ứng dụng server.
