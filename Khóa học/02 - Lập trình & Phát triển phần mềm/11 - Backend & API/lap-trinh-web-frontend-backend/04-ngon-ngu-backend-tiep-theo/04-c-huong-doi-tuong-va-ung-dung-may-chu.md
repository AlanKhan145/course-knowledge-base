---
id: "webdev--26"
title: "C#: hướng đối tượng và ứng dụng máy chủ"
description: "Giải thích class, object và vận dụng C# hướng đối tượng để tổ chức logic backend."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "csharp", "huong-doi-tuong", "dotnet"]
objectives:
  - "Giải thích quan hệ giữa class, object, thuộc tính, phương thức và constructor."
  - "Vận dụng đóng gói và kiểu dữ liệu để mô hình hóa thực thể backend."
  - "Mô tả cách object phối hợp trong ứng dụng máy chủ ASP.NET."
  - "So sánh điểm mạnh, giới hạn và hướng ứng dụng của C#."
prerequisites:
  - "C#: cú pháp, kiểu dữ liệu và nền tảng .NET"
assessment: true
---

# C#: hướng đối tượng và ứng dụng máy chủ

> [!SUMMARY] Tóm tắt nhanh
> Class và object giúp C# biểu diễn dữ liệu cùng quy tắc nghiệp vụ bằng các phần có trách nhiệm rõ ràng. Cách tổ chức này là nền tảng để backend xử lý yêu cầu web và phát triển phần mềm lớn hơn.

## 1. Tổng quan

C# là ngôn ngữ hiện đại, hướng đối tượng do Microsoft phát triển trong hệ sinh thái .NET. Bài trước giới thiệu cú pháp, kiểu dữ liệu và nền tảng .NET; bài này tập trung vào cách gom dữ liệu và hành vi thành đối tượng. Đây là bước chuyển từ chương trình nhỏ sang phần mềm có nhiều thành phần phối hợp. Với web backend, class mô tả nghiệp vụ, còn ASP.NET cung cấp nền tảng để nhận yêu cầu và trả phản hồi.

## 2. Mục tiêu học tập

- [ ] Giải thích quan hệ giữa class, object, thuộc tính, phương thức và constructor.
- [ ] Vận dụng đóng gói và kiểu dữ liệu để mô hình hóa thực thể backend.
- [ ] Mô tả cách object phối hợp trong ứng dụng máy chủ ASP.NET.
- [ ] So sánh điểm mạnh, giới hạn và hướng ứng dụng của C#.

## 3. Kiến thức cần chuẩn bị

Đọc lại [C#: cú pháp, kiểu dữ liệu và nền tảng .NET](./03-c-cu-phap-kieu-du-lieu-va-nen-tang-net.md). Hãy nhớ biến có kiểu, điều kiện và vòng lặp điều khiển luồng, còn hàm nhận dữ liệu và có thể trả kết quả. Trong C#, hàm thường nằm trong class và gọi là **method** (phương thức).

## 4. Thử đoán trước

1. Nếu class là khuôn mô tả sản phẩm, object là gì?
2. Vì sao không nên để mọi phần máy chủ sửa trực tiếp dữ liệu đơn hàng?
3. Method tính tổng tiền nên nhận gì và trả kiểu nào?

## 5. Kiến thức cốt lõi

### 5.1. Class và object

**Object-oriented programming, OOP** (lập trình hướng đối tượng) tổ chức chương trình quanh các đối tượng chứa dữ liệu và hành vi liên quan. **Class** (lớp) là khuôn định nghĩa đối tượng, quy định dữ liệu nào được lưu và hành động nào có thể thực hiện. **Object** (đối tượng) là thực thể tạo từ class và có trạng thái cụ thể.

Ví dụ, class `Product` mô tả một sản phẩm nói chung. Hai object cùng loại có thể có tên và giá khác nhau. Dữ liệu thường biểu diễn bằng **property** (thuộc tính), hành vi bằng method.

### 5.2. Constructor và đóng gói

**Constructor** (hàm khởi tạo) chạy khi tạo object để thiết lập trạng thái ban đầu. **Encapsulation** (đóng gói) giới hạn cách bên ngoài đọc hay sửa trạng thái, giúp object tự bảo vệ quy tắc. `public` cho phép truy cập từ nơi phù hợp; `private` giữ thành viên bên trong class.

Thay vì cho phép gán số lượng hàng tùy ý, class có thể cung cấp method kiểm tra số lượng trước khi cập nhật. Như vậy, dữ liệu sai quy tắc khó lọt vào trạng thái của object.

### 5.3. Cấu trúc C# hỗ trợ mô hình

Các kiểu thường gặp gồm `int`, `float`, `double`, `char`, `bool`, `string`. Kiểu dữ liệu là nền tảng để xử lý thông tin, vì nó giới hạn loại giá trị có thể truyền hoặc trả về. Điều kiện `if`, `else if`, `else`, `switch` giúp phân nhánh; vòng lặp `for`, `while`, `do while`, `foreach` lặp qua dữ liệu hoặc tự động hóa thao tác. Method có tham số, giá trị trả về và giúp chia chương trình thành phần nhỏ dễ quản lý.

| Khái niệm | Vai trò | Ví dụ cửa hàng |
|---|---|---|
| Class | Khuôn dữ liệu và hành vi | `Order` mô tả đơn hàng |
| Object | Thực thể có trạng thái riêng | Một đơn cụ thể |
| Property | Dữ liệu của object | Mã đơn |
| Method | Hành vi | Tính tổng |
| Constructor | Khởi tạo | Tạo đơn với mã ban đầu |

### 5.4. Ứng dụng máy chủ

Backend nhận yêu cầu, kiểm tra dữ liệu, áp dụng quy tắc nghiệp vụ và tạo phản hồi. Class giúp chia trách nhiệm: class đơn hàng biểu diễn dữ liệu; thành phần nghiệp vụ xử lý thao tác. Trong ứng dụng ASP.NET, thành phần web nhận yêu cầu rồi gọi logic tương ứng.

```mermaid
flowchart LR
    A["Yêu cầu web"] --> B["Thành phần ASP.NET"]
    B --> C["Logic nghiệp vụ"]
    C --> D["Object đơn hàng"]
    D --> E["Phản hồi"]
```

C# còn dùng cho ứng dụng Windows, game với Unity, ứng dụng di động và phần mềm doanh nghiệp. .NET có hệ sinh thái thư viện, framework và công cụ phục vụ những hướng phát triển đó.

### 5.5. Điểm mạnh, giới hạn và lộ trình

C# hiện đại, rõ ràng, dễ tổ chức và phù hợp phần mềm quy mô lớn. **Type safety** (an toàn kiểu) hạn chế một số lỗi dùng sai kiểu. **Garbage collection** (thu gom rác) quản lý việc giải phóng nhiều vùng nhớ không còn được dùng, giảm gánh nặng quản lý bộ nhớ thủ công. Hệ sinh thái .NET mạnh, ứng dụng đa dạng.

Người mới có thể thấy C# nghiêm ngặt và cần học theo cấu trúc. Một số đoạn mã dài hơn Python; ai chưa quen class, object có thể mất thời gian đầu làm quen OOP. Lộ trình cơ bản: cú pháp, biến và kiểu, điều kiện, vòng lặp, method, class và object. Sau đó có thể học OOP nâng cao, collections, xử lý ngoại lệ, thao tác tệp, ASP.NET, database hoặc Unity.

## 6. Giải thích chi tiết

Class là bản mô tả quy tắc, không phải dữ liệu cụ thể. Một class đơn hàng có thể định nghĩa mã, các mặt hàng và cách tính tổng. Mỗi object giữ trạng thái của một đơn. Khi có nhiều đơn, chương trình tạo nhiều object theo cùng định nghĩa thay vì tạo những biến rời rạc không có cấu trúc chung.

Method đặt hành vi gần dữ liệu liên quan. Nếu công thức tính tiền nằm rải rác, các phần chương trình có thể cho kết quả khác nhau sau một lần thay đổi. Đưa quy tắc vào đúng class hoặc thành phần nghiệp vụ giúp dễ tìm, dễ sửa và dễ kiểm tra. Nhưng không nên nhét mọi trách nhiệm vào một class khổng lồ. Mỗi class nên có mục đích dễ diễn đạt, còn trách nhiệm khác được chia cho thành phần khác.

C# thường khai báo kiểu tường minh hơn Python. Điều đó cần thêm cấu trúc khi viết, nhưng người đọc nhận ra đầu vào và đầu ra: method nhận `int quantity`, trả `decimal`. Kiểu giúp trình biên dịch phát hiện một số lỗi sớm. Dù vậy, giá trị đúng kiểu vẫn có thể sai nghiệp vụ; số lượng kiểu `int` vẫn có thể âm.

> [!TIP] Đặt tên rõ
> Tên class thường là danh từ như `Order`, tên method là động từ như `CalculateTotal`. Tên dễ hiểu giúp người đọc nhận ra vai trò trước khi đi sâu vào thân mã.

> [!WARNING] Kiểm tra quy tắc
> Type safety không tự kiểm tra mọi điều kiện nghiệp vụ. Hãy kiểm tra dữ liệu ở ranh giới phù hợp và đưa ra lỗi rõ nếu giá trị không hợp lệ.

> [!NOTE] Giới hạn thu gom rác
> Garbage collection thu hồi bộ nhớ được quản lý khi không còn tham chiếu thích hợp. Nó không thay thế việc đóng tường minh một số tài nguyên như luồng tệp hoặc kết nối nếu API yêu cầu.

## 7. Ví dụ minh họa

Giả sử máy chủ cửa hàng cần lưu sản phẩm và tính giá trị theo số lượng. Class sau kiểm tra giá và số lượng không âm:

```csharp
public class Product
{
    public string Name { get; }
    public decimal UnitPrice { get; }

    public Product(string name, decimal unitPrice)
    {
        if (unitPrice < 0)
            throw new ArgumentOutOfRangeException(nameof(unitPrice));

        Name = name;
        UnitPrice = unitPrice;
    }

    public decimal CalculateTotal(int quantity)
    {
        if (quantity < 0)
            throw new ArgumentOutOfRangeException(nameof(quantity));

        return UnitPrice * quantity;
    }
}
```

Đầu tiên, `Product` là class; `Name` và `UnitPrice` là property. Dạng `get` không kèm `set` cho phép đọc từ bên ngoài nhưng chỉ gán trong constructor. Tiếp theo, constructor nhận tên và giá, từ chối giá âm theo quy tắc ví dụ. Method `CalculateTotal` nhận số lượng, kiểm tra giá trị rồi trả tích đơn giá với số lượng.

Giả sử object có tên `"Sổ tay"`, giá 12 và số lượng 3. Tính tay: $12 \times 3 = 36$. Kết quả là 36 đơn vị tiền theo đơn vị của giá. Ứng dụng thực tế cần xác định tiền tệ, cách làm tròn và giảm giá; ví dụ này chỉ minh họa cấu trúc class và method.

## 8. Thực hành

Tạo class `Book` cho một cuốn sách. Class có tên và số trang; constructor nhận hai giá trị. Method `IsLongBook` trả `true` nếu số trang lớn hơn 300. Số trang âm phải bị từ chối.

- [ ] Chọn kiểu phù hợp cho tên, số trang và kết quả.
- [ ] Tạo property chỉ đọc từ bên ngoài.
- [ ] Kiểm tra số trang lúc khởi tạo.
- [ ] Giải thích vì sao điều kiện được đặt trong method.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```csharp
public class Book
{
    public string Title { get; }
    public int PageCount { get; }

    public Book(string title, int pageCount)
    {
        if (pageCount < 0)
            throw new ArgumentOutOfRangeException(nameof(pageCount));

        Title = title;
        PageCount = pageCount;
    }

    public bool IsLongBook()
    {
        return PageCount > 300;
    }
}
```

`string` phù hợp với tên, `int` với số trang, `bool` với kết quả đúng hoặc sai. Constructor chặn trạng thái không hợp lệ lúc tạo object. Method dùng trạng thái của object để trả lời câu hỏi về cuốn sách.

</details>

## 9. Những lỗi thường gặp

- **Nhầm class với object** — class là khuôn, object là thực thể cụ thể theo khuôn.
- **Nhầm property với method** — property biểu diễn dữ liệu; method thực hiện hành động, có thể nhận tham số và trả kết quả.
- **Nhầm type safety với kiểm tra nghiệp vụ** — kiểu ngăn một số giá trị sai loại, nhưng không tự chặn số âm.
- **Nhầm garbage collection với tự đóng mọi tài nguyên** — bộ thu gom rác không thay thế việc giải phóng tường minh một số tài nguyên.

## 10. Giải thích bằng lời của bạn

1. Giải thích class và object bằng một ví dụ trong ứng dụng web.
2. Nêu quy tắc nghiệp vụ constructor hoặc method có thể bảo vệ.
3. Mô tả luồng từ yêu cầu web đến logic nghiệp vụ trong ASP.NET.
4. Kể một ưu điểm và một giới hạn của C# với người mới.

## 11. Câu hỏi ôn tập

### Câu 1

Trong C#, class có vai trò nào?

A. Khuôn mô tả dữ liệu và hành vi cho object  
B. Giá trị số được lưu trong biến  
C. Yêu cầu HTTP do trình duyệt gửi  
D. Vòng lặp tự chạy qua danh sách  

**Đáp án:** A. **Giải thích:** Class định nghĩa cấu trúc, hành vi; object được tạo theo class. Các lựa chọn khác không phải class.

### Câu 2

Điều nào mô tả đúng object của class `Product`?

A. Cú pháp chọn nhánh điều kiện  
B. Thực thể có trạng thái riêng theo mô tả class  
C. Toàn bộ hệ sinh thái .NET  
D. Kiểu dữ liệu chỉ dùng cho ký tự  

**Đáp án:** B. **Giải thích:** Object được tạo từ class và giữ giá trị thuộc tính cụ thể. Những phương án còn lại mô tả khái niệm khác.

### Câu 3

Điều nào phù hợp để biểu diễn hành vi tính tiền của `Product`?

A. Property `Name` kiểu `string`  
B. Property `UnitPrice` kiểu `decimal`  
C. Method `CalculateTotal` nhận lượng và trả tổng  
D. Constructor nhận tên và đơn giá  

**Đáp án:** C. **Giải thích:** Tính tiền là hành động nên phù hợp với method. Tên và giá là dữ liệu; constructor khởi tạo object.

### Câu 4

Đóng gói có ích gì trong class đơn hàng?

A. Cho mọi nơi sửa trạng thái tùy ý  
B. Bỏ mọi kiểm tra kiểu dữ liệu  
C. Bắt buộc method trả về chuỗi  
D. Giới hạn truy cập trạng thái để bảo vệ quy tắc  

**Đáp án:** D. **Giải thích:** Đóng gói kiểm soát cách bên ngoài đọc hoặc đổi trạng thái. Nó không loại bỏ kiểm tra kiểu hay áp đặt kiểu trả về.

### Câu 5

Dùng `foreach` với danh sách đơn hàng có ý nghĩa gì?

A. Duyệt và xử lý lần lượt các phần tử  
B. Tự xác thực quyền người dùng  
C. Tạo database mà không cần cấu hình  
D. Thay thế class mô tả đơn hàng  

**Đáp án:** A. **Giải thích:** `foreach` duyệt phần tử trong tập hợp. Nó không tự thực hiện xác thực, lưu trữ hoặc mô hình hóa.

### Câu 6

(chọn nhiều) Nhận định nào đúng về C# và hướng ứng dụng?

A. C# chỉ dùng viết HTML tĩnh  
B. Type safety hạn chế một số lỗi dùng sai kiểu  
C. C# có thể dùng với ASP.NET làm backend web  
D. C# chỉ chạy được khi không dùng object  

**Đáp án:** B, C. **Giải thích:** An toàn kiểu hạn chế một số lỗi, ASP.NET hỗ trợ phát triển web backend. C# còn có các hướng ứng dụng khác.

### Câu 7

Đúng hay sai: Garbage collection khiến lập trình viên không bao giờ cần giải phóng tài nguyên tường minh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Bộ thu gom rác quản lý bộ nhớ được quản lý, nhưng một số luồng tệp hoặc kết nối cần được đóng theo API.

### Câu 8

Vì sao class và object hữu ích khi xây backend web bằng C#?

**Đáp án:** Class gom dữ liệu và hành vi liên quan thành mô hình có quy tắc, còn object giữ trạng thái của từng thực thể. Nhờ đó backend chia trách nhiệm và xử lý nghiệp vụ nhất quán hơn.

## 12. Tóm tắt kiến thức

- Class là khuôn; object là thực thể theo khuôn, có trạng thái và hành vi.
- Property là dữ liệu, method là hành vi, constructor khởi tạo trạng thái.
- Đóng gói bảo vệ quy tắc; kiểu dữ liệu và kiểm tra nghiệp vụ bổ trợ nhau.
- C# rõ ràng, an toàn kiểu, có garbage collection và hệ sinh thái .NET; người học cần làm quen cấu trúc và OOP.
- C# dùng cho ASP.NET, Windows, Unity, ứng dụng di động và phần mềm doanh nghiệp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- C# Language Reference
- ASP.NET Core Fundamentals
- Object-oriented programming
- .NET garbage collection

## 14. Bài học tiếp theo

Tiếp tục với [PHP: cú pháp, biến và xử lý phía máy chủ](./05-php-cu-phap-bien-va-xu-ly-phia-may-chu.md) để so sánh cách một ngôn ngữ backend khác xử lý dữ liệu phía máy chủ.
