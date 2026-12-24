---
id: "webdev--23"
title: "Java: cú pháp, kiểu dữ liệu và lớp đối tượng"
description: "Giải thích đặc điểm, cú pháp nền tảng, kiểu dữ liệu và cách mô hình hóa dữ liệu bằng lớp, đối tượng Java."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "java", "kieu-du-lieu", "huong-doi-tuong"]
objectives:
  - "Giải thích Java, JVM và ý nghĩa của write once, run anywhere."
  - "So sánh kiểu nguyên thủy với kiểu tham chiếu và chọn kiểu phù hợp cho dữ liệu."
  - "Vận dụng cú pháp khai báo biến, điều kiện, vòng lặp và phương thức Java."
  - "Mô tả quan hệ giữa lớp, đối tượng, thuộc tính và phương thức qua ví dụ."
prerequisites:
  - "Ôn tập: Backend và ngôn ngữ lập trình"
assessment: true
---

# Java: cú pháp, kiểu dữ liệu và lớp đối tượng

> [!SUMMARY] Tóm tắt nhanh
> Java giúp xây dựng chương trình có cấu trúc, dễ mở rộng cho backend và nhiều loại hệ thống. Bài này giới thiệu JVM, kiểu dữ liệu, cú pháp căn bản và cách dùng lớp để biểu diễn đối tượng trong chương trình.

## 1. Tổng quan

Java là ngôn ngữ lập trình bậc cao, hướng đối tượng, được dùng trong phần mềm doanh nghiệp, ứng dụng Android và backend. Với người học web, Java mở rộng lựa chọn phía máy chủ bên cạnh JavaScript, Go, Python và Ruby đã gặp. Bài này tập trung vào cách Java biểu diễn dữ liệu và tổ chức mã; bài kế tiếp sẽ đi sâu cấu trúc chương trình và phát triển backend. Nắm được các khái niệm này giúp bạn đọc mã Java và xây nền trước khi học framework.

## 2. Mục tiêu học tập

- [ ] Giải thích Java, JVM và ý nghĩa của write once, run anywhere.
- [ ] So sánh kiểu nguyên thủy với kiểu tham chiếu và chọn kiểu phù hợp cho dữ liệu.
- [ ] Vận dụng cú pháp khai báo biến, điều kiện, vòng lặp và phương thức Java.
- [ ] Mô tả quan hệ giữa lớp, đối tượng, thuộc tính và phương thức qua ví dụ.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Backend và ngôn ngữ lập trình](../03-tu-duy-backend-va-ngon-ngu/11-on-tap-backend-va-ngon-ngu-lap-trinh.md). Cần nhớ backend nhận yêu cầu, xử lý logic và trao đổi dữ liệu với frontend; ngôn ngữ lập trình cung cấp cú pháp và quy tắc để diễn đạt logic ấy. Nếu từng dùng biến, hàm hoặc đối tượng trong JavaScript, bạn đã có điểm tựa để so sánh, dù cú pháp Java chặt chẽ hơn.

## 4. Thử đoán trước

1. Vì sao cùng một chương trình Java có thể chạy trên Windows và Linux?
2. Khi lưu số lượng sản phẩm và tên sản phẩm, liệu nên dùng cùng một kiểu dữ liệu?
3. Một lớp `Product` khác với một đối tượng sản phẩm cụ thể như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Java và môi trường thực thi

**Java** là ngôn ngữ bậc cao (**high-level language**), tức cú pháp cho phép người viết tập trung vào logic thay vì thao tác trực tiếp với phần cứng. Mã có thể dễ đọc, bảo trì và mở rộng hơn khi dự án lớn. Java cũng là ngôn ngữ **object-oriented** (hướng đối tượng): chương trình thường tổ chức quanh lớp, đối tượng, thuộc tính và phương thức.

**JVM** (**Java Virtual Machine**, máy ảo Java) là môi trường chạy mã Java. Trình biên dịch Java chuyển mã nguồn thành **bytecode** (mã trung gian); JVM trên từng hệ điều hành thực thi bytecode đó. Ý tưởng **write once, run anywhere** (viết một lần, chạy ở nhiều nơi) nghĩa là có thể dùng cùng bytecode trên Windows, macOS hoặc Linux nếu nền tảng có JVM tương thích. Điều này không có nghĩa mọi chương trình tự động chạy được ở mọi nơi: chương trình vẫn có thể phụ thuộc hệ điều hành, cấu hình hoặc thư viện bên ngoài.

```mermaid
flowchart LR
    A["Mã nguồn Java"] --> B["Trình biên dịch"]
    B --> C["Bytecode"]
    C --> D["JVM trên Windows"]
    C --> E["JVM trên macOS"]
    C --> F["JVM trên Linux"]
```

### 5.2. Đặc điểm và nơi Java được dùng

Java có quản lý bộ nhớ tự động (**automatic memory management**). Lập trình viên không phải tự cấp phát và giải phóng mọi vùng nhớ thủ công; JVM hỗ trợ dọn những đối tượng không còn được chương trình sử dụng. Việc này giảm một số lỗi quản lý bộ nhớ và giúp tập trung vào logic nghiệp vụ, nhưng không thay thế việc thiết kế tài nguyên hợp lý.

Thư viện chuẩn (**standard library**) của Java có sẵn công cụ xử lý chuỗi, tệp, collection, thời gian, mạng và lập trình đồng thời. Hệ sinh thái còn có framework, IDE, tài liệu và cộng đồng lớn. Java được đánh giá cao về tính ổn định và bảo mật, nên thường xuất hiện trong hệ thống doanh nghiệp, ngân hàng, phần mềm nội bộ, backend, REST API, microservices và xử lý nghiệp vụ quy mô tổ chức. Java cũng từng là một trong các ngôn ngữ chính cho Android; hiện Kotlin được dùng rộng rãi, nhưng Java vẫn là nền tảng hữu ích để học và duy trì ứng dụng.

| Đặc điểm | Ý nghĩa thực tế | Giới hạn cần nhớ |
|---|---|---|
| Bậc cao, cấu trúc rõ | Dễ đọc, bảo trì, học bài bản | Cú pháp có thể dài hơn ngôn ngữ động |
| JVM và bytecode | Hỗ trợ triển khai trên nhiều nền tảng | Cần môi trường JVM tương thích |
| Quản lý bộ nhớ tự động | Giảm thao tác và một số lỗi bộ nhớ | Không tự giải quyết mọi vấn đề tài nguyên |
| Thư viện và hệ sinh thái lớn | Tái sử dụng công cụ, chuẩn hóa dự án | Cần chọn thư viện phù hợp và an toàn |

### 5.3. Cú pháp, biến và kiểu dữ liệu

Java yêu cầu khai báo kiểu cho biến. Câu lệnh thường kết thúc bằng dấu chấm phẩy; khối lệnh được bao bởi `{}`. Tên biến thường bắt đầu bằng chữ thường theo kiểu camelCase. Ví dụ: `int quantity = 3;` khai báo biến `quantity` kiểu số nguyên và gán giá trị 3.

Các kiểu nguyên thủy (**primitive types**) chứa giá trị đơn giản như số nguyên, số thực, ký tự hoặc đúng/sai. Một số kiểu thường gặp: `int` cho số nguyên; `long` cho số nguyên có miền biểu diễn lớn hơn; `double` cho số thực; `boolean` cho đúng/sai; `char` cho một ký tự. `String` dùng cho văn bản nhưng là kiểu tham chiếu (**reference type**), không phải kiểu nguyên thủy. Mảng và đối tượng lớp tự định nghĩa cũng là kiểu tham chiếu.

```java
int quantity = 3;
double price = 12.5;
boolean available = true;
String productName = "Sổ tay";

if (available && quantity > 0) {
    System.out.println(productName);
}
```

Điều kiện `if` thực hiện khối lệnh khi biểu thức boolean đúng. Vòng lặp `for` hoặc `while` dùng khi cần lặp thao tác; cần có điều kiện kết thúc để tránh lặp vô hạn. Phương thức (**method**) gom thao tác có tên, có thể nhận tham số và trả kết quả. Khai báo kiểu rõ ràng giúp trình biên dịch phát hiện nhiều lỗi trước khi chạy, nhưng người viết phải chọn kiểu và chuyển đổi kiểu có chủ ý.

### 5.4. Lớp và đối tượng

**Class** (lớp) là khuôn mô tả dữ liệu và hành vi; **object** (đối tượng) là một thực thể được tạo theo khuôn đó. **Attribute** (thuộc tính) lưu trạng thái, còn phương thức định nghĩa hành vi. Chẳng hạn lớp `Product` mô tả tên và giá; một đối tượng có tên “Sổ tay” và giá 12.5 là một sản phẩm cụ thể.

```java
class Product {
    String name;
    double price;

    Product(String name, double price) {
        this.name = name;
        this.price = price;
    }

    double priceAfterDiscount(double discount) {
        return price - discount;
    }
}
```

Hàm có cùng tên lớp `Product` là **constructor** (hàm khởi tạo), chạy khi tạo đối tượng để gán trạng thái ban đầu. `this.name` chỉ thuộc tính của đối tượng hiện tại, phân biệt với tham số cùng tên. Các lớp giúp chia phần mềm thành thành phần dễ quản lý và tái sử dụng, hữu ích khi nhiều module cùng xử lý một khái niệm nghiệp vụ.

## 6. Giải thích chi tiết

Java phù hợp với người mới muốn học bài bản vì các khái niệm biến, kiểu dữ liệu, hàm, lớp và cấu trúc chương trình được thể hiện rõ. Tính chặt chẽ có thể làm người mới phải viết nhiều khai báo hơn, nhưng đổi lại nhiều sai lệch kiểu được phát hiện sớm. Những nền tảng tiếp theo nên học gồm Java Basics, Data Types and Structures, Functions, Data Structures & Algorithms, OOP và Classes. Các chủ đề này tạo đường đi từ cú pháp đến cấu trúc dữ liệu, giải thuật và thiết kế chương trình.

> [!TIP] Chọn kiểu
> Chọn kiểu theo ý nghĩa dữ liệu: số lượng thường là số nguyên, trạng thái là `boolean`, văn bản là `String`. Kiểu đúng giúp điều kiện và phép toán dễ hiểu hơn.

> [!WARNING] Giới hạn tự động
> JVM hỗ trợ thu hồi bộ nhớ của đối tượng không còn được tham chiếu, nhưng không đảm bảo mọi tài nguyên được đóng đúng lúc. Với tệp hoặc kết nối mạng, chương trình vẫn cần quản lý vòng đời tài nguyên theo cách phù hợp.

> [!NOTE] Hiệu năng và bảo mật
> Java có hiệu năng khá tốt và nhiều cơ chế hỗ trợ xây dựng hệ thống an toàn, nhưng không có ngôn ngữ nào tự bảo đảm ứng dụng an toàn. Cấu hình, thư viện và cách viết mã vẫn quyết định chất lượng thực tế.

Khi chọn Java cho backend, hãy cân nhắc quy mô hệ thống, kỹ năng nhóm, yêu cầu vận hành và framework. Java được dùng nhiều nhờ độ trưởng thành, khả năng mở rộng, tài liệu, công cụ, cộng đồng và sự hiện diện trong trường đại học, lộ trình enterprise developer lẫn phỏng vấn kỹ thuật. Đây là lợi thế của hệ sinh thái; không phải bằng chứng rằng Java luôn là lựa chọn tốt nhất cho mọi dự án.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn biểu diễn một sản phẩm để backend tính giá sau giảm. Ta cần lưu tên, giá và hành vi tính giá.

Bước 1: Chọn lớp `Product` vì mọi sản phẩm đều có thể chia sẻ cấu trúc tên và giá. Bước 2: Khai báo `name` là `String`, `price` là `double`, bởi tên là văn bản còn giá có thể có phần thập phân trong ví dụ đơn giản. Bước 3: Dùng constructor nhận hai giá trị và gán vào `this.name`, `this.price`, để mỗi đối tượng có trạng thái ban đầu rõ ràng. Bước 4: Tạo một đối tượng rồi gọi phương thức giảm giá:

```java
Product notebook = new Product("Sổ tay", 12.5);
double finalPrice = notebook.priceAfterDiscount(2.0);
```

Tính tay, giá sau giảm là 12.5 trừ 2.0, bằng 10.5. Biến `notebook` tham chiếu đến một đối tượng cụ thể; `Product` là khuôn lớp; `priceAfterDiscount` là hành vi có thể gọi trên đối tượng. Trong hệ thống tiền tệ thực tế, cần chọn cách biểu diễn tiền chính xác hơn thay vì tùy tiện dùng số thực nhị phân.

## 8. Thực hành

Tạo lớp `Task` cho một việc cần làm. Lớp có thuộc tính `title` kiểu `String` và `done` kiểu `boolean`, constructor gán hai giá trị, cùng phương thức `markDone()` cập nhật trạng thái hoàn thành.

- [ ] Khai báo hai thuộc tính với kiểu phù hợp.
- [ ] Viết constructor dùng `this` để gán tham số vào thuộc tính.
- [ ] Viết `markDone()` đặt `done` thành `true`.
- [ ] Tạo một đối tượng minh họa có tiêu đề “Đọc Java” và trạng thái ban đầu chưa hoàn thành.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```java
class Task {
    String title;
    boolean done;

    Task(String title, boolean done) {
        this.title = title;
        this.done = done;
    }

    void markDone() {
        done = true;
    }
}

Task task = new Task("Đọc Java", false);
```

`Task` là lớp mô tả công việc; `task` là một đối tượng. `markDone()` thay đổi trạng thái của đối tượng đang gọi phương thức.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Java với JavaScript** — đây là hai ngôn ngữ khác nhau, có cú pháp và môi trường thực thi riêng; tên gần giống không khiến mã của ngôn ngữ này chạy trực tiếp trong ngôn ngữ kia.
- **Nhầm JVM với trình biên dịch** — trình biên dịch tạo bytecode từ mã nguồn; JVM thực thi bytecode trên môi trường tương ứng.
- **Nhầm lớp với đối tượng** — lớp là khuôn, đối tượng là thực thể có trạng thái cụ thể được tạo từ khuôn đó.
- **Nhầm quản lý bộ nhớ tự động với không cần quản lý tài nguyên** — bộ thu gom bộ nhớ không thay thế việc đóng tệp, kết nối hoặc quản lý tài nguyên ngoài bộ nhớ.

## 10. Giải thích bằng lời của bạn

1. Hãy diễn đạt bằng lời bạn hiểu thế nào là JVM và bytecode.
2. Vì sao Java có thể chạy trên nhiều hệ điều hành khi có JVM tương thích?
3. Hãy mô tả một ví dụ về kiểu nguyên thủy và một kiểu tham chiếu.
4. Dùng một tình huống đời thường để phân biệt lớp, thuộc tính, phương thức và đối tượng.

## 11. Câu hỏi ôn tập

### Câu 1

Java được xếp vào loại ngôn ngữ nào?

A. Ngôn ngữ bậc cao và hướng đối tượng  
B. Ngôn ngữ đánh dấu để mô tả trang web  
C. Ngôn ngữ chỉ dùng để truy vấn cơ sở dữ liệu  
D. Ngôn ngữ máy phụ thuộc trực tiếp một bộ xử lý  

**Đáp án:** A. **Giải thích:** Java là ngôn ngữ bậc cao, hướng đối tượng; các lựa chọn còn lại mô tả loại công nghệ khác.

### Câu 2

Thành phần nào thực thi bytecode Java trên hệ điều hành?

A. Trình soạn thảo mã nguồn  
B. JVM tương thích với nền tảng  
C. Bộ chọn CSS của trình duyệt  
D. Hệ quản trị cơ sở dữ liệu  

**Đáp án:** B. **Giải thích:** JVM là môi trường thực thi bytecode. Trình soạn thảo hỗ trợ viết mã nhưng không thay thế JVM.

### Câu 3

Ý nào mô tả đúng write once, run anywhere?

A. Mọi mã Java đều không cần biên dịch  
B. Một chương trình chỉ chạy trên máy viết ra nó  
C. Bytecode có thể chạy trên nhiều nền tảng có JVM phù hợp  
D. JVM loại bỏ mọi khác biệt giữa các hệ điều hành  

**Đáp án:** C. **Giải thích:** Bytecode hỗ trợ tính độc lập nền tảng khi có JVM phù hợp; chương trình vẫn có thể phụ thuộc môi trường.

### Câu 4

Trong đoạn khai báo `boolean available = true;`, đâu là kiểu dữ liệu của `available`?

A. `String`  
B. `double`  
C. `char`  
D. `boolean`  

**Đáp án:** D. **Giải thích:** Từ khóa `boolean` khai báo giá trị đúng hoặc sai.

### Câu 5

Trong Java, chọn tất cả phát biểu đúng về quản lý bộ nhớ và thư viện chuẩn (chọn nhiều).

A. Quản lý bộ nhớ tự động giúp giảm một số lỗi giải phóng bộ nhớ thủ công.  
B. Thư viện chuẩn có công cụ cho chuỗi, tệp, thời gian và mạng.  
C. Có quản lý bộ nhớ tự động nghĩa là không cần đóng kết nối mạng.  
D. Thư viện chuẩn khiến mọi dự án không cần thư viện bổ sung.  

**Đáp án:** A, B. **Giải thích:** Java hỗ trợ thu hồi bộ nhớ và cung cấp nhiều tiện ích chuẩn. Tài nguyên như kết nối vẫn cần quản lý; dự án có thể cần thư viện ngoài.

### Câu 6

Đúng hay sai: `Product` là lớp mô tả khuôn dữ liệu, còn `notebook` có thể là biến tham chiếu đến một đối tượng `Product` cụ thể.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lớp mô tả cấu trúc; đối tượng được tạo theo lớp và biến có thể giữ tham chiếu đến đối tượng đó.

### Câu 7

Giả sử một dịch vụ backend cần đặt tên sản phẩm và đánh dấu sản phẩm còn bán hay không. Nên chọn kiểu nào cho hai giá trị và vì sao?

**Đáp án:** Dùng `String` cho tên sản phẩm và `boolean` cho trạng thái còn bán. Hai kiểu phản ánh đúng văn bản và giá trị đúng/sai, giúp mã dễ đọc và hạn chế dùng sai dữ liệu.

### Câu 8

Nêu hai lý do Java thường được dùng trong hệ thống doanh nghiệp hoặc backend.

**Đáp án:** Java có cấu trúc rõ, hệ sinh thái thư viện và framework lớn, đồng thời phù hợp để tổ chức hệ thống có quy mô tăng dần. JVM cũng hỗ trợ triển khai trên nhiều nền tảng có môi trường tương thích.

## 12. Tóm tắt kiến thức

- Java là ngôn ngữ bậc cao, hướng đối tượng, thường dùng cho ứng dụng doanh nghiệp, Android và backend.
- JVM thực thi bytecode, tạo khả năng chạy trên nhiều nền tảng có JVM tương thích.
- Kiểu dữ liệu khai báo tường minh; kiểu nguyên thủy và kiểu tham chiếu phục vụ các loại giá trị khác nhau.
- Lớp là khuôn gồm thuộc tính và phương thức; đối tượng là thực thể cụ thể được tạo từ lớp.
- Quản lý bộ nhớ tự động và thư viện chuẩn hỗ trợ phát triển, nhưng không thay cho quản lý tài nguyên và thiết kế an toàn.
- Nền tảng tiếp theo gồm cú pháp cơ bản, cấu trúc dữ liệu, hàm, giải thuật và OOP.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Java Language Basics
- Java Virtual Machine
- Object-Oriented Programming

## 14. Bài học tiếp theo

Tiếp tục với [Java: cấu trúc chương trình và phát triển backend](./02-java-cau-truc-chuong-trinh-va-phat-trien-backend.md) để xem cách ghép các thành phần Java thành chương trình và dịch vụ phía máy chủ.
