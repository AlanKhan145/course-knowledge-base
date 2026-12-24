---
id: "webdev--15"
title: "JavaScript backend: bất đồng bộ, module và ứng dụng web"
description: "Giải thích cách JavaScript xử lý công việc bất đồng bộ, chia mã bằng module và kết hợp Node.js với thư viện web để xây dựng backend."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "javascript", "nodejs"]
objectives:
  - "Giải thích Promise và async/await trong các thao tác chờ dữ liệu."
  - "So sánh module CommonJS và ES module, đồng thời tổ chức mã thành các phần có trách nhiệm rõ ràng."
  - "Mô tả luồng từ yêu cầu HTTP qua route, logic nghiệp vụ và dữ liệu đến phản hồi JSON."
  - "Phân biệt JavaScript, Node.js, thư viện frontend và framework backend khi chọn công cụ."
prerequisites:
  - "JavaScript backend: cú pháp và nền tảng Node.js"
assessment: true
---

# JavaScript backend: bất đồng bộ, module và ứng dụng web

> [!SUMMARY] Tóm tắt nhanh
> Backend thường phải chờ cơ sở dữ liệu hoặc dịch vụ khác. Promise, async/await và module giúp JavaScript xử lý việc chờ mà vẫn tổ chức ứng dụng thành những phần dễ hiểu.

## 1. Tổng quan

JavaScript có thể chạy trong trình duyệt để tạo tương tác và chạy phía máy chủ bằng Node.js để xây dựng backend. Sau khi nắm cú pháp và môi trường Node.js, bước tiếp theo là hiểu cách một máy chủ tiếp nhận yêu cầu, chờ dữ liệu, áp dụng logic nghiệp vụ và trả kết quả. Bài này tập trung vào bất đồng bộ, cách chia mã và vai trò của thư viện hoặc framework trong ứng dụng web. Đây là nền để học sâu API, cơ sở dữ liệu, bảo mật và vận hành ở các bài sau.

## 2. Mục tiêu học tập

- [ ] Giải thích Promise và async/await trong các thao tác chờ dữ liệu.
- [ ] So sánh module CommonJS và ES module, đồng thời tổ chức mã thành các phần có trách nhiệm rõ ràng.
- [ ] Mô tả luồng từ yêu cầu HTTP qua route, logic nghiệp vụ và dữ liệu đến phản hồi JSON.
- [ ] Phân biệt JavaScript, Node.js, thư viện frontend và framework backend khi chọn công cụ.

## 3. Kiến thức cần chuẩn bị

Đọc [JavaScript backend: cú pháp và nền tảng Node.js](./03-javascript-backend-cu-phap-va-nen-tang-node-js.md). Cần nhớ JavaScript là ngôn ngữ; Node.js là môi trường chạy JavaScript phía máy chủ. Biến, kiểu dữ liệu, điều kiện, vòng lặp và hàm là các viên gạch dùng để viết logic backend.

## 4. Thử đoán trước

1. Khi máy chủ đang chờ cơ sở dữ liệu, vì sao không nên để toàn bộ chương trình đứng im?
2. Nếu route, tính giá và kết nối cơ sở dữ liệu nằm trong một tệp lớn, điều gì sẽ khó hơn khi sửa?
3. Node.js có phải là framework tương tự Express không?

## 5. Kiến thức cốt lõi

### 5.1. Công việc bất đồng bộ

**Asynchronous operation** (thao tác bất đồng bộ) là công việc có thể hoàn tất sau, chẳng hạn đọc tệp, truy vấn cơ sở dữ liệu, gọi API hoặc xử lý thanh toán. Nếu máy chủ phục vụ nhiều yêu cầu mà đồng bộ chờ từng việc, các yêu cầu khác có thể phải đợi lâu. Node.js thường giao phần chờ I/O cho hệ thống và tiếp tục xử lý công việc khác; khi có kết quả, chương trình tiếp tục theo luồng đã đăng ký. Điều này không làm cho mọi phép tính nặng tự động nhanh hơn.

**Promise** (đối tượng hứa hẹn kết quả) biểu diễn kết quả chưa có ngay: nó có thể hoàn thành, bị từ chối hoặc vẫn đang chờ. `async/await` cho phép viết luồng chờ theo cách dễ đọc hơn. Hàm khai báo `async` luôn trả về Promise; `await` chỉ dùng trong ngữ cảnh async phù hợp và chờ Promise trước khi lấy kết quả.

### 5.2. Module giúp chia chương trình

**Module** (mô-đun) là đơn vị mã có thể xuất phần cần dùng và nhập phần từ nơi khác. Tách hàm tính tổng tiền, kiểm tra tài khoản, route và cấu hình giúp mỗi phần tập trung vào một trách nhiệm. Cần đặt tên rõ ràng, chia hàm hợp lý và tránh dồn logic vào một nơi.

| Cách tổ chức | Cú pháp thường gặp | Nhận diện |
|---|---|---|
| CommonJS | `require` và `module.exports` | Mẫu module truyền thống phổ biến trong Node.js |
| ES module | `import` và `export` | Cú pháp module chuẩn của JavaScript |

Hai hệ module có cách cấu hình và quy tắc tương thích khác nhau. Trong một dự án, hãy theo cấu hình mà dự án đang dùng thay vì trộn cú pháp tùy tiện.

### 5.3. Từ yêu cầu đến phản hồi

**Route** (định tuyến) nối phương thức và đường dẫn HTTP với hàm xử lý. **API** (giao diện lập trình ứng dụng) cho phép các phần mềm trao đổi dữ liệu; API đăng nhập, sản phẩm, đơn hàng và người dùng đều là ví dụ. Phản hồi JSON thường chứa dữ liệu có cấu trúc để frontend đọc.

```mermaid
flowchart LR
 A["Yêu cầu từ trình duyệt"] --> B["Route API"]
 B --> C["Logic nghiệp vụ"]
 C --> D["Cơ sở dữ liệu hoặc dịch vụ"]
 D --> E["Phản hồi JSON"]
```

Logic nghiệp vụ có thể kiểm tra tài khoản, tính tổng tiền, xử lý thanh toán, kiểm tra quyền hoặc lưu dữ liệu. Backend có thể làm việc với MongoDB, PostgreSQL, MySQL và Redis; mỗi hệ thống lưu trữ có cách dùng riêng. Bài này chỉ xác định vị trí của chúng trong luồng ứng dụng, chưa đi sâu thiết kế và truy vấn dữ liệu.

### 5.4. JavaScript trong hệ sinh thái web

JavaScript linh hoạt, có cộng đồng lớn và nhiều tài liệu, công cụ, thư viện. Một ngôn ngữ có thể phục vụ cả frontend lẫn backend, nên người học web có thể đi theo hướng full-stack. Ngôn ngữ này phù hợp với giao diện tương tác và ứng dụng web hiện đại; quy mô dự án không tự quyết định rằng JavaScript chỉ hợp dự án nhỏ.

React là thư viện xây giao diện theo component, có hệ sinh thái lớn. Angular là framework frontend có cấu trúc rõ, thường được chọn cho ứng dụng lớn. Vue là framework tiến bộ (progressive framework), có cú pháp thân thiện và dùng được trong dự án nhỏ hoặc vừa. Node.js không phải framework; đó là môi trường chạy JavaScript ở phía máy chủ. Express là một framework web có thể dùng trên Node.js.

### 5.5. Nền tảng cần tích lũy

Trước khi dựa nhiều vào framework, hãy chắc biến và phạm vi hoạt động (`let`, `const`, `var`), kiểu dữ liệu `string`, `number`, `boolean`, `null`, `undefined`, `object`, `array`, vòng `for` và `while`, cách lặp mảng, hàm thường, arrow function, tham số và giá trị trả về. Prototype giúp hiểu sâu cách JavaScript tổ chức hành vi và kế thừa. Promise, module và bất đồng bộ đặc biệt quan trọng khi làm backend; DOM manipulation (thao tác DOM) chủ yếu cần khi điều khiển giao diện HTML ở frontend.

## 6. Giải thích chi tiết

Khi truy vấn dữ liệu, kết quả không nhất thiết sẵn sàng ngay. Một Promise cho phép mô tả phần việc tiếp tục sau khi truy vấn hoàn thành. Với `await`, mã gần với trình tự đọc tự nhiên: lấy dữ liệu, rồi tạo phản hồi. Tuy nhiên, chờ không đồng nghĩa với bỏ qua lỗi. Promise bị từ chối cần được bắt và chuyển thành phản hồi phù hợp; chi tiết thiết kế xử lý lỗi sẽ được học sâu hơn ở phần kiểm thử và vận hành.

> [!TIP] Tách trách nhiệm
> Để route nhận yêu cầu và gọi hàm nghiệp vụ; để hàm nghiệp vụ kiểm tra quy tắc; để lớp dữ liệu làm việc với kho lưu trữ. Cách chia này giúp tìm vị trí cần sửa nhanh hơn.

**Event loop** (vòng lặp sự kiện) là cơ chế phối hợp việc chạy mã JavaScript với các tác vụ bất đồng bộ. JavaScript không chuyển mọi phép tính sang chạy song song. Một vòng lặp lớn hoặc phép tính nặng đồng bộ vẫn có thể giữ luồng thực thi và làm chậm việc phục vụ yêu cầu khác. Bất đồng bộ hữu ích nhất khi có thời gian chờ I/O.

> [!WARNING] Không nuốt lỗi
> Nếu chỉ chờ dữ liệu mà không xử lý trường hợp truy vấn thất bại, máy chủ có thể trả kết quả không đúng hoặc tạo lỗi khó truy vết. Dùng `try/catch` quanh thao tác `await` khi cần xử lý lỗi tại chỗ.

Mã frontend có thể nghe sự kiện click, tìm phần tử và đổi màu chữ. Đó là tương tác trong trình duyệt, không phải công việc của Node.js. Backend thì nhận yêu cầu qua route, áp dụng quy tắc rồi trả dữ liệu. Cùng một ngôn ngữ không có nghĩa là cùng môi trường chạy hoặc cùng API sẵn có.

JavaScript linh hoạt nên cũng dễ trở nên lộn xộn nếu tên biến mơ hồ, hàm quá nhiều trách nhiệm hoặc mọi logic nằm trong một tệp. Học nền tảng trước khi đi sâu vào React, Angular, Vue hay framework backend giúp hiểu công cụ đang làm gì. Hỗ trợ nhiều phong cách lập trình và hệ sinh thái lớn là lợi thế, nhưng không thay cho thiết kế rõ ràng.

## 7. Ví dụ minh họa

Giả sử cửa hàng trực tuyến cần API trả lời lời chào và kiểm tra đơn hàng trước khi lưu. Ví dụ ngắn dưới đây dùng Express để khai báo route; dữ liệu đơn hàng chỉ được minh họa bằng một hàm giả lập bất đồng bộ.

```javascript
const express = require("express");
const app = express();

async function getOrderTotal(orderId) {
  const order = await findOrder(orderId);
  return order.items.reduce((sum, item) => sum + item.price, 0);
}

app.get("/api/hello", (req, res) => {
  res.json({ message: "Xin chào từ server JavaScript" });
});

app.get("/api/orders/:id/total", async (req, res) => {
  const total = await getOrderTotal(req.params.id);
  res.json({ total });
});

app.listen(3000, () => {
  console.log("Server chạy ở cổng 3000");
});
```

Trong ứng dụng thật, `findOrder` phải được định nghĩa hoặc nhập từ module dữ liệu; đoạn minh họa giả định hàm đó đã được cung cấp. Từng bước: Express tạo ứng dụng trên Node.js; route `/api/hello` trả JSON; route đơn hàng nhận mã từ đường dẫn; hàm nghiệp vụ chờ lấy đơn rồi cộng giá từng mặt hàng; cuối cùng route trả tổng. Nếu đơn không tồn tại hoặc truy vấn thất bại, cần bổ sung kiểm tra và xử lý lỗi trước khi dùng thực tế. Phép tính tổng là tổng các `price` của `items`, không phụ thuộc kết quả chạy mẫu nào.

Ở frontend, mẫu tương tác khác có thể lấy nút `changeColorBtn`, đăng ký `click` và đặt `text.style.color = "red"` cho đoạn văn `text`. Chuỗi hành động là bắt sự kiện, tìm phần tử, đổi màu chữ. Điều này cho thấy JavaScript còn điều khiển DOM phía trình duyệt, trong khi route và JSON thuộc luồng backend.

## 8. Thực hành

Tự phác thảo ứng dụng API danh sách sản phẩm gồm route xem danh sách, hàm nghiệp vụ kiểm tra dữ liệu và module truy cập cơ sở dữ liệu. Không cần kết nối cơ sở dữ liệu thật.

- [ ] Ghi rõ route nhận yêu cầu nào và trả kiểu dữ liệu gì.
- [ ] Viết một hàm `async` minh họa việc chờ lấy sản phẩm.
- [ ] Chỉ ra phần nào nên xuất từ module dữ liệu.
- [ ] Nêu một lỗi có thể xảy ra khi lấy dữ liệu và cách tránh để lỗi bị bỏ qua.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng route `GET /api/products` gọi hàm nghiệp vụ `listProducts`, hàm này chờ module dữ liệu trả danh sách rồi route phản hồi JSON. Module dữ liệu xuất hàm `findAllProducts`. Nếu kho dữ liệu không phản hồi hoặc phát sinh lỗi, bắt lỗi và trả phản hồi lỗi phù hợp thay vì giả vờ danh sách đã tải thành công.

</details>

## 9. Những lỗi thường gặp

- **Nhầm JavaScript với Node.js** — JavaScript là ngôn ngữ; Node.js là môi trường thực thi phía máy chủ.
- **Nhầm Node.js với framework** — Node.js cung cấp môi trường chạy; Express là framework web dùng trên môi trường đó.
- **Nhầm React, Angular, Vue với ngôn ngữ** — chúng là thư viện hoặc framework xây dựng dựa trên JavaScript, chủ yếu phục vụ frontend.
- **Nhầm bất đồng bộ với chạy song song mọi việc** — bất đồng bộ giúp không chặn chỉ vì chờ I/O; tính toán đồng bộ nặng vẫn có thể chặn luồng.

## 10. Giải thích bằng lời của bạn

1. Hãy tự mô tả Promise bằng một tình huống chờ dữ liệu.
2. Vì sao module giúp chương trình backend dễ bảo trì hơn?
3. Hãy kể luồng từ yêu cầu HTTP đến phản hồi JSON.
4. Bạn muốn theo frontend, backend Node.js hay full-stack, và cần củng cố nền tảng nào trước?

## 11. Câu hỏi ôn tập

### Câu 1

Node.js là gì trong phát triển JavaScript backend?

A. Một cơ sở dữ liệu dạng khóa và giá trị  
B. Một môi trường chạy JavaScript phía máy chủ  
C. Một ngôn ngữ thay thế JavaScript  
D. Một thư viện tạo component giao diện  

**Đáp án:** B. **Giải thích:** Node.js là runtime chạy JavaScript ở server-side; nó không phải ngôn ngữ, cơ sở dữ liệu hay thư viện giao diện.

### Câu 2

Trong một route cần lấy dữ liệu bất đồng bộ, `await` thường được dùng để làm gì?

A. Chuyển hàm JavaScript thành module CommonJS  
B. Tạo một máy chủ HTTP mới trong mỗi lần gọi  
C. Chờ Promise hoàn tất trong hàm async trước khi dùng kết quả  
D. Thay thế toàn bộ bước xử lý lỗi của ứng dụng  

**Đáp án:** C. **Giải thích:** `await` chờ Promise trong ngữ cảnh phù hợp; nó không tạo server hoặc tự xử lý mọi lỗi.

### Câu 3

Chọn các nhận định đúng về lợi ích của module trong backend (chọn nhiều).

A. Có thể tách logic nghiệp vụ và truy cập dữ liệu thành phần riêng  
B. Module khiến mọi thao tác cơ sở dữ liệu tự chạy nhanh hơn  
C. Module cho phép xuất và nhập phần mã cần dùng  
D. Module loại bỏ nhu cầu đặt tên biến rõ ràng  

**Đáp án:** A, C. **Giải thích:** Module giúp chia mã và chia sẻ phần được xuất; nó không tự tăng tốc truy vấn hoặc thay thế cách đặt tên tốt.

### Câu 4

Trong một ứng dụng web, route API thường làm nhiệm vụ nào?

A. Nối phương thức và đường dẫn với hàm xử lý yêu cầu  
B. Tạo kiểu chữ và bố cục cho mọi trang HTML  
C. Cài đặt hệ điều hành cho máy chủ  
D. Biến JavaScript thành cơ sở dữ liệu quan hệ  

**Đáp án:** A. **Giải thích:** Route chọn hàm xử lý dựa trên phương thức và đường dẫn; giao diện, hệ điều hành và cơ sở dữ liệu là trách nhiệm khác.

### Câu 5

Đúng hay sai: bất đồng bộ có nghĩa là mọi phép tính nặng trong JavaScript đều chạy song song và không thể làm chậm máy chủ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bất đồng bộ hữu ích khi chờ I/O; phép tính nặng đồng bộ vẫn có thể chặn luồng JavaScript.

### Câu 6

React, Angular và Vue có vai trò gì?

A. Chúng là ba runtime thay thế Node.js ở server  
B. Chúng là ba ngôn ngữ riêng, không dựa trên JavaScript  
C. Chúng đều là hệ quản trị cơ sở dữ liệu cho backend  
D. Chúng là thư viện hoặc framework dùng để xây giao diện frontend  

**Đáp án:** D. **Giải thích:** React là thư viện UI; Angular và Vue là framework frontend. Cả ba dựa trên JavaScript, không phải runtime hay cơ sở dữ liệu.

### Câu 7

Vì sao một backend nên tách route, logic nghiệp vụ và truy cập dữ liệu thành các phần rõ ràng?

**Đáp án:** Việc tách trách nhiệm giúp mỗi phần dễ đọc, sửa và kiểm tra hơn. Khi quy tắc tính giá thay đổi, người phát triển có thể tập trung vào phần nghiệp vụ thay vì dò một tệp chứa mọi thứ.

## 12. Tóm tắt kiến thức

- JavaScript chạy trong trình duyệt và chạy phía máy chủ qua Node.js.
- Promise và async/await biểu diễn, chờ kết quả của công việc bất đồng bộ; cần xử lý trường hợp lỗi.
- Module chia chương trình thành phần có trách nhiệm rõ, với CommonJS hoặc ES module tùy cấu hình.
- Route nhận yêu cầu, logic nghiệp vụ xử lý quy tắc, tầng dữ liệu làm việc với kho lưu trữ và API trả dữ liệu thường ở dạng JSON.
- JavaScript có hệ sinh thái rộng cho frontend và backend; nắm nền tảng trước khi phụ thuộc framework.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Promise, async functions và ES modules trong JavaScript.

## 14. Bài học tiếp theo

Đọc [Go: kiểu dữ liệu, hàm và cấu trúc điều khiển](./05-go-kieu-du-lieu-ham-va-cau-truc-dieu-khien.md) để so sánh cách một ngôn ngữ backend khác biểu diễn dữ liệu và luồng chương trình.
