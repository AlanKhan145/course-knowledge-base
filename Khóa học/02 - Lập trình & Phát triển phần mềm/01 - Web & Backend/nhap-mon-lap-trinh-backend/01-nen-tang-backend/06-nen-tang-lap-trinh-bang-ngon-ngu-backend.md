---
id: "backend--06"
title: "Nền tảng lập trình bằng ngôn ngữ backend"
description: "Chọn ngôn ngữ backend phù hợp và vận dụng các cấu trúc lập trình cơ bản để viết chương trình nhỏ có kiểm tra dữ liệu và xử lý lỗi."
order: 6
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "lap-trinh", "javascript", "nodejs"]
objectives:
  - "So sánh các lựa chọn ngôn ngữ backend theo lộ trình học và hệ sinh thái."
  - "Giải thích và vận dụng biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp, hàm và cấu trúc dữ liệu."
  - "Viết chương trình JavaScript nhỏ có kiểm tra dữ liệu và xử lý lỗi."
  - "Đọc phần mô tả API để tìm cách dùng một hàm hoặc thư viện."
prerequisites:
  - "Công việc backend, nguyên tắc thiết kế và công nghệ phổ biến"
assessment: true
---

# Nền tảng lập trình bằng ngôn ngữ backend

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp bạn chọn một ngôn ngữ để bắt đầu và hiểu những cấu trúc chung dùng để viết chương trình backend. Nắm được chúng sẽ giúp bạn đọc code, kiểm tra dữ liệu và triển khai quy tắc nghiệp vụ trước khi học framework.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Backend có thể được viết bằng nhiều ngôn ngữ, nhưng chương trình nào cũng cần biểu diễn dữ liệu, ra quyết định và thực hiện công việc theo một trình tự. Vì thế, người mới không cần học nhiều ngôn ngữ cùng lúc; hãy chọn một ngôn ngữ phù hợp với mục tiêu rồi luyện các khái niệm có thể chuyển đổi sang ngôn ngữ khác. Bài này dùng JavaScript chạy trên Node.js làm ví dụ, từ biến và hàm đến cấu trúc dữ liệu, lỗi và tài liệu API. Đây là nền tảng để sau này xây API, áp dụng quy tắc nghiệp vụ và kết nối cơ sở dữ liệu.

## 2. Mục tiêu học tập

- [ ] So sánh các lựa chọn ngôn ngữ backend theo lộ trình học và hệ sinh thái.
- [ ] Giải thích và vận dụng biến, kiểu dữ liệu, toán tử, điều kiện, vòng lặp, hàm và cấu trúc dữ liệu.
- [ ] Viết chương trình JavaScript nhỏ có kiểm tra dữ liệu và xử lý lỗi.
- [ ] Đọc phần mô tả API để tìm cách dùng một hàm hoặc thư viện.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Công việc backend, nguyên tắc thiết kế và công nghệ phổ biến](./05-cong-viec-backend-nguyen-tac-thiet-ke-va-cong-nghe.md). Bài đó đặt ngôn ngữ và framework vào bức tranh công việc backend; bài này tập trung vào cách chương trình được viết.

Hai ý cần nhớ: backend xử lý quy tắc nghiệp vụ phía máy chủ, và dữ liệu từ client cần được kiểm tra trước khi tin dùng. Cú pháp của mỗi ngôn ngữ khác nhau, nhưng hai trách nhiệm này vẫn còn nguyên.

## 4. Thử đoán trước

1. Nếu hai ngôn ngữ đều có thể xây API, điều gì ngoài cú pháp có thể ảnh hưởng đến lựa chọn của bạn?
2. Một biến chứa số lượng sản phẩm nên được kiểm tra điều gì trước khi dùng để tính tiền?
3. Khi một hàm nhận dữ liệu không hợp lệ, chương trình nên im lặng tiếp tục hay báo lỗi rõ ràng?

## 5. Kiến thức cốt lõi

### 5.1. Chọn ngôn ngữ theo lộ trình

**Programming language** (ngôn ngữ lập trình) là cách con người mô tả các bước để máy tính thực hiện. JavaScript với Node.js, Java, C# và PHP đều có thể dùng ở backend. JavaScript cho phép dùng cùng một ngôn ngữ ở trình duyệt và máy chủ; Java có hệ sinh thái lâu đời cho ứng dụng máy chủ; C# thường đi cùng nền tảng .NET; PHP được dùng rộng rãi để phát triển web. Đây là định hướng khái quát, không phải bảng xếp hạng.

Khi chọn, cân nhắc mục tiêu dự án, tài liệu và cộng đồng có thể tiếp cận, môi trường bạn có thể cài, và việc muốn theo học framework nào. Hãy chọn một đường đi để thực hành liên tục. Các nền tảng như điều kiện, hàm và cấu trúc dữ liệu sẽ giúp chuyển sang ngôn ngữ khác dễ hơn.

| Lựa chọn | Hướng học thường gặp | Điểm cần cân nhắc |
|---|---|---|
| JavaScript với Node.js | JavaScript, runtime Node.js, framework web | Có thể dùng JavaScript phía trình duyệt và máy chủ |
| Java | Java, nền tảng máy chủ, framework Java | Cần học cú pháp và hệ sinh thái Java |
| C# | C#, .NET, framework web | Đi cùng hệ sinh thái .NET |
| PHP | PHP và framework web PHP | Tập trung vào ngôn ngữ thường gặp trong phát triển web |

### 5.2. Môi trường và chương trình đầu tiên

**Runtime** (môi trường thực thi) là phần mềm chạy chương trình. Node.js cho phép chạy JavaScript bên ngoài trình duyệt. Cài Node.js từ nguồn phân phối phù hợp với hệ điều hành, mở terminal, rồi kiểm tra bằng `node --version`. Kết quả phiên bản xác nhận lệnh chạy được; con số cụ thể phụ thuộc bản cài.

Tạo tệp `hello.js` với nội dung:

```javascript
console.log("Xin chào, backend!");
```

Trong terminal, chuyển đến thư mục chứa tệp và chạy `node hello.js`. `console.log` ghi thông tin ra terminal, hữu ích khi học và gỡ lỗi ban đầu. Với Java, C# hay PHP, quy trình cài và lệnh chạy khác nhau; hãy làm theo tài liệu cài đặt chính thức của ngôn ngữ đã chọn.

### 5.3. Biến, kiểu dữ liệu và toán tử

**Variable** (biến) là tên gắn với một giá trị để chương trình dùng lại. JavaScript có `const` cho tên không gán lại và `let` cho tên có thể gán lại. Ưu tiên `const` khi không cần gán lại để thể hiện ý định.

**Data type** (kiểu dữ liệu) mô tả dạng giá trị. Ví dụ thường gặp: `string` (chuỗi văn bản), `number` (số), `boolean` (đúng/sai), `null` (cố ý không có giá trị) và `undefined` (chưa được gán giá trị). Mảng lưu một dãy giá trị; object gom các thuộc tính có tên.

```javascript
const productName = "Sổ tay";
let quantity = 2;
const unitPrice = 50000;
const inStock = true;
const total = quantity * unitPrice;
```

**Operator** (toán tử) tạo phép tính hoặc phép so sánh. `+`, `-`, `*`, `/` dùng cho số; `===`, `>`, `<` so sánh; `&&` có nghĩa “và”, `||` có nghĩa “hoặc”, `!` phủ định. Ví dụ tính tay: hai sản phẩm, mỗi sản phẩm 50.000, có tổng là $2 \times 50.000 = 100.000$.

### 5.4. Điều kiện và vòng lặp

**Conditional** (câu lệnh điều kiện) chọn nhánh dựa trên biểu thức đúng hoặc sai. **Loop** (vòng lặp) chạy một khối lệnh nhiều lần, thường dùng khi xử lý từng phần tử trong danh sách.

```javascript
const stock = 5;
const requested = 2;

if (requested > 0 && requested <= stock) {
  console.log("Có thể đặt hàng");
} else {
  console.log("Số lượng không hợp lệ hoặc không đủ hàng");
}

const products = ["Sổ tay", "Bút"];
for (const product of products) {
  console.log(product);
}
```

Điều kiện kiểm tra số lượng dương và không vượt tồn kho. Vòng `for...of` lần lượt lấy từng tên sản phẩm. Khi viết vòng lặp, hãy xác định điều kiện dừng; vòng lặp không dừng có thể làm chương trình mắc kẹt.

### 5.5. Hàm và cấu trúc dữ liệu

**Function** (hàm) là khối lệnh có tên hoặc biểu thức có thể gọi lại, thường nhận đầu vào và trả kết quả. Hàm giúp gom một việc có ý nghĩa vào một nơi, chẳng hạn kiểm tra số lượng đặt hàng.

**Data structure** (cấu trúc dữ liệu) là cách tổ chức giá trị để truy cập và xử lý. Mảng phù hợp với danh sách có thứ tự; object phù hợp với một thực thể gồm các trường liên quan.

```javascript
function calculateTotal(quantity, unitPrice) {
  return quantity * unitPrice;
}

const order = {
  product: "Sổ tay",
  quantity: 2,
  unitPrice: 50000
};

const total = calculateTotal(order.quantity, order.unitPrice);
```

### 5.6. Lỗi và tài liệu API

**Error handling** (xử lý lỗi) là cách chương trình nhận biết và phản hồi khi thao tác không thể hoàn thành. **API documentation** (tài liệu API) mô tả cách dùng một hàm, thư viện hoặc dịch vụ: đầu vào, đầu ra, lỗi và ví dụ. Khi đọc, hãy tìm tên thao tác, kiểu tham số, giá trị trả về, điều kiện lỗi và phiên bản áp dụng.

```javascript
function calculateTotal(quantity, unitPrice) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Số lượng phải là số nguyên dương");
  }
  if (unitPrice < 0) {
    throw new Error("Đơn giá không được âm");
  }
  return quantity * unitPrice;
}

try {
  const total = calculateTotal(2, 50000);
  console.log(total);
} catch (error) {
  console.error(error.message);
}
```

Validation (kiểm tra dữ liệu) cần diễn ra trước khi dùng dữ liệu. `throw` báo tình huống không hợp lệ; `try...catch` cho phép nơi gọi xử lý lỗi. Trong backend thực tế, nơi nhận request còn cần chuyển lỗi thành phản hồi phù hợp, thay vì để lộ chi tiết nội bộ.

## 6. Giải thích chi tiết

Ngôn ngữ chỉ là một phần của lựa chọn. Backend còn cần runtime hoặc nền tảng chạy, thư viện, framework, công cụ kiểm thử và cách triển khai. Người mới thường tiến nhanh hơn nếu chọn một hệ sinh thái, làm được chương trình nhỏ, rồi mới thêm framework. Chuyển ngôn ngữ quá sớm khiến bạn phải phân biệt nhiều cú pháp trước khi hiểu rõ vấn đề chung.

Các cấu trúc cơ bản nối với nhau thành logic nghiệp vụ. Một hàm nhận số lượng, điều kiện xác nhận số lượng hợp lệ, toán tử tính tổng, và cấu trúc dữ liệu chứa thông tin đơn hàng. Khi chương trình lớn dần, các phần này có thể được tách thành module và lớp theo trách nhiệm, như đã gặp trong luồng xử lý backend.

> [!TIP] Học có mục tiêu
> Với mỗi khái niệm, hãy sửa ví dụ thành một quy tắc gần với ứng dụng bạn định xây, rồi tự giải thích vì sao điều kiện hoặc kiểu dữ liệu đó phù hợp.

> [!WARNING] Kiểm tra đầu vào
> Dữ liệu từ trình duyệt hoặc ứng dụng di động có thể thiếu, sai kiểu hoặc bị thay đổi. Kiểm tra ở giao diện giúp người dùng, nhưng backend vẫn phải tự kiểm tra trước khi lưu hoặc tính toán.

> [!NOTE] Giới hạn ví dụ
> Ví dụ tính tổng chưa xử lý tiền tệ với độ chính xác thập phân, giảm giá, thuế hay đồng thời cập nhật tồn kho. Ứng dụng thật cần thiết kế các trường hợp đó riêng, không nên coi đoạn mã ngắn là quy trình đặt hàng hoàn chỉnh.

Đọc tài liệu API là kỹ năng làm việc, không phải ghi nhớ toàn bộ thư viện. Hãy xác định chính xác hàm cần dùng, đọc kiểu dữ liệu đầu vào và kết quả, sau đó kiểm tra ví dụ với phiên bản đang dùng. Nếu tài liệu nêu khả năng phát sinh lỗi, hãy quyết định nơi chương trình bắt lỗi và cách báo cho người gọi.

## 7. Ví dụ minh họa

Giả sử một cửa hàng cần tính tiền cho một mặt hàng và từ chối số lượng không hợp lệ. Ta triển khai hàm JavaScript như sau:

```javascript
function quoteOrder(quantity, unitPrice, stock) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Số lượng phải là số nguyên dương");
  }
  if (quantity > stock) {
    throw new Error("Không đủ hàng");
  }
  if (unitPrice < 0) {
    throw new Error("Đơn giá không hợp lệ");
  }
  return quantity * unitPrice;
}

try {
  const total = quoteOrder(2, 50000, 5);
  console.log(`Tổng tiền: ${total}`);
} catch (error) {
  console.error(`Không thể tạo báo giá: ${error.message}`);
}
```

1. Hàm nhận ba đầu vào: số lượng, đơn giá và tồn kho. Tách đầu vào rõ giúp người đọc hiểu dữ liệu cần thiết.
2. Các điều kiện loại số lượng không nguyên, không dương và vượt tồn kho. Chúng được kiểm tra trước phép tính.
3. Sau khi hợp lệ, toán tử nhân tính tổng. Với số trong ví dụ, kết quả tính tay là 100.000.
4. Khối `try...catch` cho phép chương trình báo lý do khi đầu vào vi phạm quy tắc, thay vì kết thúc mà không có thông tin hữu ích.

Trong API thật, giá trị `quantity` phải được đọc và kiểm tra từ request; không nên mặc định rằng người dùng đã nhập đúng chỉ vì form có giới hạn.

## 8. Thực hành

Viết chương trình JavaScript chạy bằng Node.js để tính tiền cho danh sách hàng. Dùng mảng các object, mỗi object có `name`, `quantity` và `unitPrice`. Chương trình cần từ chối số lượng không phải số nguyên dương, dùng hàm tính tiền cho từng mặt hàng và in tên cùng thành tiền. Có thể dùng dữ liệu tự chọn; không cần cài thư viện ngoài.

- [ ] Tạo tệp và chạy được bằng Node.js.
- [ ] Khai báo dữ liệu bằng `const` khi không cần gán lại.
- [ ] Dùng hàm nhận số lượng và đơn giá, trả về thành tiền.
- [ ] Dùng vòng lặp duyệt mảng và điều kiện kiểm tra dữ liệu.
- [ ] Bắt lỗi hoặc báo dữ liệu không hợp lệ rõ ràng.
- [ ] Đọc tài liệu về `Array` hoặc `Number.isInteger` để xác nhận cách dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```javascript
function lineTotal(quantity, unitPrice) {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Số lượng phải là số nguyên dương");
  }
  if (unitPrice < 0) {
    throw new Error("Đơn giá không được âm");
  }
  return quantity * unitPrice;
}

const items = [
  { name: "Sổ tay", quantity: 2, unitPrice: 50000 },
  { name: "Bút", quantity: 3, unitPrice: 10000 }
];

for (const item of items) {
  try {
    const total = lineTotal(item.quantity, item.unitPrice);
    console.log(`${item.name}: ${total}`);
  } catch (error) {
    console.error(`${item.name}: ${error.message}`);
  }
}
```

Mảng giữ danh sách; mỗi object gom trường của một mặt hàng. Hàm kiểm tra dữ liệu trước phép nhân, còn vòng lặp xử lý từng mặt hàng độc lập.

</details>

## 9. Những lỗi thường gặp

- **Nhầm ngôn ngữ với framework** — JavaScript, Java, C# và PHP là ngôn ngữ; Express.js, Spring Boot hay Laravel là framework trong hệ sinh thái tương ứng.
- **Nhầm `=` với `===`** — `=` gán giá trị; `===` so sánh nghiêm ngặt. Dùng sai có thể khiến điều kiện không kiểm tra điều bạn dự định.
- **Nhầm có kiểm tra ở giao diện với đã an toàn** — client có thể gửi dữ liệu tùy ý; backend cần xác thực lại trước khi xử lý.
- **Nhầm bắt lỗi là sửa được lỗi** — `catch` giúp phản hồi hoặc phục hồi có chủ đích, nhưng không tự làm dữ liệu sai trở thành đúng.

## 10. Giải thích bằng lời của bạn

1. Vì sao bạn chọn một ngôn ngữ backend để bắt đầu, và tiêu chí nào ảnh hưởng đến lựa chọn đó?
2. Hãy mô tả bằng lời luồng dữ liệu từ biến đầu vào qua điều kiện đến kết quả của một hàm.
3. Khi nào nên dùng mảng, khi nào nên dùng object trong chương trình quản lý đơn hàng?
4. Nếu hàm có thể báo lỗi, người gọi nên quyết định điều gì và tài liệu API giúp ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

JavaScript chạy phía máy chủ thường cần thành phần nào?

A. Runtime như Node.js  
B. Trình duyệt luôn mở sẵn  
C. Máy chủ cơ sở dữ liệu thay cho runtime  
D. Framework giao diện thay cho runtime  

**Đáp án:** A. **Giải thích:** Node.js là runtime để chạy JavaScript ngoài trình duyệt. Trình duyệt không bắt buộc, cơ sở dữ liệu và framework giao diện không thay vai trò runtime.

### Câu 2

Trong JavaScript, cách khai báo nào phù hợp khi tên biến không cần gán lại?

A. Dùng `var` cho mọi trường hợp  
B. Dùng `const` để thể hiện không gán lại tên biến  
C. Dùng `let` vì nó tự kiểm tra dữ liệu  
D. Bỏ khai báo để runtime tự chọn kiểu  

**Đáp án:** B. **Giải thích:** `const` ngăn gán lại biến và thể hiện ý định. `let` dành cho trường hợp cần gán lại; `var` không mang lợi ích tự kiểm tra kiểu, còn bỏ khai báo là cách viết không an toàn.

### Câu 3

Một danh sách sản phẩm có thứ tự và số lượng phần tử thay đổi. Cấu trúc nào phù hợp để duyệt lần lượt?

A. Một chuỗi ghép tên bằng dấu phẩy  
B. Một biến riêng cho từng sản phẩm  
C. Một mảng chứa các phần tử sản phẩm  
D. Một boolean cho toàn bộ danh sách  

**Đáp án:** C. **Giải thích:** Mảng biểu diễn dãy phần tử và có thể duyệt bằng vòng lặp. Chuỗi ghép khó thao tác theo từng phần tử; các biến riêng khó mở rộng; boolean chỉ có hai trạng thái.

### Câu 4

Chọn nhiều: cách nào giúp hàm tính tiền tránh xử lý dữ liệu sai?

A. Kiểm tra số lượng là số nguyên dương  
B. Tin mọi giá trị do client gửi  
C. Từ chối đơn giá âm  
D. Kiểm tra số lượng không vượt tồn kho  

**Đáp án:** A, C, D. **Giải thích:** Kiểm tra kiểu và giới hạn dữ liệu giúp hàm áp dụng đúng quy tắc. Tin client bỏ qua kiểm tra cần thiết.

### Câu 5

Đúng hay sai: dùng `try...catch` có thể giúp chương trình xử lý một lỗi được ném ra thay vì để lỗi đi qua mà không có phản hồi phù hợp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `try...catch` cho phép nơi gọi nhận lỗi và quyết định cách phản hồi. Nó không tự sửa nguyên nhân lỗi.

### Câu 6

Cặp khái niệm nào phân biệt đúng ngôn ngữ và framework?

A. Node.js là ngôn ngữ, JavaScript là framework  
B. Java là framework, Spring Boot là ngôn ngữ  
C. PHP là runtime, Laravel là kiểu dữ liệu  
D. C# là ngôn ngữ, ASP.NET Core là framework  

**Đáp án:** D. **Giải thích:** C# là ngôn ngữ và ASP.NET Core là framework trong hệ sinh thái .NET. Các phương án khác đảo vai trò hoặc gán sai loại khái niệm.

### Câu 7

Khi đọc tài liệu về một hàm thư viện, hãy kiểm tra những nội dung nào trước khi dùng?

A. Chỉ xem tên hàm rồi đoán các tham số còn lại  
B. Đọc đầu vào, đầu ra, lỗi có thể gặp và phiên bản áp dụng  
C. Chỉ sao chép ví dụ mà không xét dữ liệu của chương trình  
D. Bỏ qua kiểu dữ liệu vì mọi ngôn ngữ chuyển đổi giống nhau  

**Đáp án:** B. **Giải thích:** Đầu vào, kết quả, lỗi và phiên bản quyết định cách tích hợp hàm. Chỉ nhìn tên hoặc sao chép ví dụ có thể dẫn đến dùng sai.

### Câu 8

Vì sao backend cần kiểm tra lại dữ liệu dù giao diện đã kiểm tra trước khi gửi?

**Đáp án:** Backend không thể mặc định dữ liệu từ client là hợp lệ, vì request có thể được gửi bằng cách khác hoặc bị thay đổi. Kiểm tra ở backend giúp áp dụng quy tắc nghiệp vụ trước khi lưu dữ liệu hoặc thực hiện phép tính.

## 12. Tóm tắt kiến thức

- Chọn một ngôn ngữ và hệ sinh thái để thực hành; JavaScript với Node.js, Java, C# và PHP đều là những lộ trình backend có thể cân nhắc.
- Biến, kiểu dữ liệu và toán tử biểu diễn, so sánh và tính toán trên dữ liệu.
- Điều kiện, vòng lặp, hàm, mảng và object kết hợp để mô tả quy tắc nghiệp vụ.
- Kiểm tra đầu vào và xử lý lỗi giúp chương trình phản hồi rõ ràng khi dữ liệu không hợp lệ.
- Tài liệu API giúp hiểu tham số, kết quả, lỗi và cách dùng phù hợp phiên bản.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nhập môn lập trình Backend và nền tảng Web.
- JavaScript Guide và Node.js Documentation.
- Java Language Basics, C# documentation và PHP Manual.

## 14. Bài học tiếp theo

Tiếp tục với [Hệ điều hành, terminal và môi trường phát triển](./07-he-dieu-hanh-terminal-va-moi-truong-phat-trien.md) để hiểu rõ hơn cách dùng công cụ dòng lệnh và tổ chức môi trường chạy chương trình.
