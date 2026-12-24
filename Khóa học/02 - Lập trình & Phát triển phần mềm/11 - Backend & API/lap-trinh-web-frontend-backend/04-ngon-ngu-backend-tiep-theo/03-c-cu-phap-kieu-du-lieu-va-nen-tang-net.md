---
id: "webdev--25"
title: "C#: cú pháp, kiểu dữ liệu và nền tảng .NET"
description: "Nhận diện C# và .NET, đọc cú pháp cơ bản, chọn kiểu dữ liệu phù hợp và hiểu nơi C# được dùng trong phát triển web."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "csharp", "dotnet", "kieu-du-lieu"]
objectives:
  - "Giải thích được C# là gì và phân biệt vai trò của C# với .NET."
  - "Nhận diện được biến, kiểu dữ liệu, biểu thức và câu lệnh cơ bản trong C#."
  - "Mô tả được garbage collection, type safety và các lĩnh vực ứng dụng của C#."
  - "Vận dụng kiểu dữ liệu và cấu trúc cú pháp cơ bản để mô hình hóa dữ liệu đơn giản."
prerequisites:
  - "Java: cấu trúc chương trình và phát triển backend"
assessment: true
---

# C#: cú pháp, kiểu dữ liệu và nền tảng .NET
> [!SUMMARY] Tóm tắt nhanh
> Bài này giới thiệu C#, cách biểu diễn dữ liệu và vai trò của .NET trong một ứng dụng. Nắm được các khái niệm này giúp bạn đọc mã máy chủ C# và chuẩn bị cho phần hướng đối tượng.

## 1. Tổng quan
C# là ngôn ngữ lập trình hiện đại do Microsoft phát triển, thường dùng để xây ứng dụng trên nền tảng .NET. Cú pháp của nó có cấu trúc rõ, khai báo kiểu dữ liệu tường minh và hỗ trợ nhiều phong cách lập trình, trong đó hướng đối tượng là trọng tâm. C# có thể làm backend web, ứng dụng Windows, trò chơi và ứng dụng di động. Trong khóa học, bài này nối tiếp Java bằng cách tập trung vào cú pháp và kiểu dữ liệu; bài sau sẽ đi sâu hơn vào lớp, đối tượng và ứng dụng máy chủ.

## 2. Mục tiêu học tập
- [ ] Giải thích được C# là gì và phân biệt vai trò của C# với .NET.
- [ ] Nhận diện được biến, kiểu dữ liệu, biểu thức và câu lệnh cơ bản trong C#.
- [ ] Mô tả được garbage collection, type safety và các lĩnh vực ứng dụng của C#.
- [ ] Vận dụng kiểu dữ liệu và cấu trúc cú pháp cơ bản để mô hình hóa dữ liệu đơn giản.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ cấu trúc chương trình và cách một backend xử lý yêu cầu từ [Java: cấu trúc chương trình và phát triển backend](./02-java-cau-truc-chuong-trinh-va-phat-trien-backend.md). Những khái niệm hữu ích là biến (tên gắn với dữ liệu có thể dùng trong chương trình) và kiểu dữ liệu (quy định loại giá trị cùng các phép toán hợp lệ). C# có nhiều điểm quen thuộc nếu bạn đã thấy Java: dấu ngoặc nhọn tạo khối lệnh, dấu chấm phẩy kết thúc câu lệnh và kiểu dữ liệu thường được khai báo rõ.

## 4. Thử đoán trước
1. Vì sao biến lưu số lượng đơn hàng nên có kiểu số nguyên thay vì kiểu chuỗi?
2. Nếu C# chạy trên .NET, .NET có phải là tên khác của ngôn ngữ C# không?
3. Garbage collection có nghĩa là mọi tài nguyên của ứng dụng tự được đóng ngay khi không dùng nữa không?

## 5. Kiến thức cốt lõi

### 5.1. C# và .NET là hai vai trò khác nhau
**C#** (đọc là “C sharp”) là ngôn ngữ dùng để viết mã. **.NET** là nền tảng gồm môi trường chạy, thư viện và công cụ hỗ trợ xây dựng, chạy ứng dụng. Một dự án C# có thể dùng thư viện .NET để làm việc với văn bản, tệp, mạng hoặc dữ liệu. .NET cũng hỗ trợ những ngôn ngữ khác, vì vậy không nên đồng nhất ngôn ngữ với nền tảng.

Luồng đơn giản: mã C# được trình biên dịch chuyển thành dạng trung gian; môi trường chạy .NET thực thi chương trình và cung cấp dịch vụ nền tảng. Khi làm web, ASP.NET Core cung cấp thành phần xây ứng dụng web và API trên nền .NET.

### 5.2. C# có cấu trúc rõ và hỗ trợ hướng đối tượng
**Object-oriented programming** (lập trình hướng đối tượng) tổ chức chương trình quanh các kiểu, lớp và đối tượng. Một lớp có thể mô tả dữ liệu cùng thao tác liên quan. Các khái niệm như **class** (lớp), **object** (đối tượng), **property** (thuộc tính) và **method** (phương thức) sẽ được học sâu ở bài kế tiếp.

C# thường được mô tả là kết hợp sức mạnh và khả năng tổ chức của C++ với sự dễ tiếp cận gắn với Visual Basic. Đây là cách mô tả định hướng thiết kế, không có nghĩa C# là phép trộn trực tiếp hai ngôn ngữ. C# hiện đại cũng hỗ trợ những cách viết khác ngoài hướng đối tượng.

### 5.3. Biến, kiểu dữ liệu và biểu thức
Một khai báo biến thường có dạng `kiểu tên = giá_trị;`. Ví dụ: `int soLuong = 3;`. `int` dùng cho số nguyên; `double` cho số thực; `decimal` thường phù hợp với số tiền cần biểu diễn thập phân; `bool` cho đúng/sai; `char` cho một ký tự; `string` cho văn bản. C# phân biệt chữ hoa và chữ thường, nên `soLuong` và `soluong` là hai tên khác nhau.

**Type safety** (an toàn kiểu) nghĩa là trình biên dịch và môi trường chạy kiểm soát việc dùng giá trị theo kiểu của nó. Nếu `soLuong` là `int`, phép gán chuỗi như `soLuong = "ba";` không hợp lệ. Kiểm tra kiểu giúp bắt nhiều lỗi sớm và làm ý định của mã dễ hiểu hơn, dù không thể ngăn mọi lỗi logic.

**Expression** (biểu thức) tạo ra một giá trị, chẳng hạn `soLuong * 2`. **Statement** (câu lệnh) yêu cầu chương trình thực hiện hành động, chẳng hạn khai báo hoặc gán biến. Các câu điều kiện `if`, vòng lặp `for` và `while`, cùng hàm/phương thức là các phần tiếp theo của nền tảng C#.

### 5.4. Quản lý bộ nhớ và hệ sinh thái
**Garbage collection** (thu gom rác) là cơ chế .NET tự thu hồi bộ nhớ của một số đối tượng không còn được chương trình tham chiếu. Nhờ vậy, người viết C# ít phải tự giải phóng bộ nhớ thông thường như trong một số ngôn ngữ mức thấp. Cơ chế này giảm một nhóm lỗi bộ nhớ, nhưng không quyết định chính xác thời điểm thu hồi và không thay thế việc đóng tệp, kết nối hay tài nguyên hệ điều hành đúng cách.

**.NET ecosystem** (hệ sinh thái .NET) gồm thư viện, framework, công cụ phát triển, trình gỡ lỗi và tài liệu. Điều này giúp C# dùng được cho nhiều loại sản phẩm và thuận tiện tổ chức dự án chuyên nghiệp. Công cụ tốt hỗ trợ tìm lỗi và quản lý mã; chúng không tự bảo đảm ứng dụng đúng.

| Khái niệm | Vai trò | Ví dụ |
|---|---|---|
| C# | Ngôn ngữ viết logic và khai báo kiểu | `int donHang = 3;` |
| .NET | Nền tảng chạy, thư viện và công cụ | Thư viện xử lý chuỗi |
| ASP.NET Core | Khung xây ứng dụng web trên .NET | Web API nhận yêu cầu |
| Garbage collection | Thu hồi bộ nhớ đối tượng không còn dùng | Đối tượng không còn đường tham chiếu |

### 5.5. Những hướng ứng dụng thường gặp
C# được dùng cho ứng dụng Windows như phần mềm desktop, công cụ quản lý và ứng dụng nội bộ; cho web bằng ASP.NET Core để xây website, web app, REST API và dịch vụ backend; và cho game bằng Unity, nơi mã có thể điều khiển gameplay, nhân vật hoặc vật thể 2D/3D. C# cũng có thể dùng làm ứng dụng di động đa nền tảng. Xamarin là công nghệ di động từng được dùng trong hệ sinh thái C#; hiện Microsoft đã kết thúc hỗ trợ Xamarin, còn .NET MAUI là hướng nền tảng liên quan cho ứng dụng đa nền tảng mới.

Sự đa dạng này khiến C# hữu ích trong phần mềm doanh nghiệp, desktop, web, game và mobile. Người học có thể bắt đầu bằng biến và kiểu dữ liệu, rồi học điều kiện, vòng lặp, hàm/phương thức, cuối cùng là lớp và đối tượng.

## 6. Giải thích chi tiết
Khi nhận dữ liệu từ trình duyệt, backend phải diễn giải dữ liệu ấy trước khi tính toán. Chẳng hạn số lượng sản phẩm là dữ liệu đếm nên kiểu số nguyên diễn đạt đúng hơn văn bản. Kiểu phù hợp giúp phép cộng, so sánh và kiểm tra đầu vào có ý nghĩa. Tuy nhiên, dữ liệu người dùng gửi lên vẫn cần được xác thực; khai báo một biến là `int` không tự làm cho mọi đầu vào mạng trở nên hợp lệ.

Tính rõ ràng của kiểu tĩnh cũng có đánh đổi: người mới cần học cách phân biệt kiểu, và đôi khi cần chuyển đổi dữ liệu có chủ đích. Đổi từ chuỗi sang số có thể thất bại nếu chuỗi không biểu diễn số. Vì vậy, chương trình thực tế cần xử lý trường hợp dữ liệu sai thay vì giả định mọi giá trị đều đúng.

C# có nhiều tiện ích cú pháp, nhưng bài này chỉ dùng dạng tường minh để làm rõ kiểu và giá trị. Từ khóa `var` có thể để trình biên dịch suy ra kiểu từ giá trị khởi tạo, nhưng biến vẫn có kiểu xác định; `var` không biến C# thành ngôn ngữ không có kiểu.

> [!TIP] Chọn kiểu theo ý nghĩa
> Hãy tự hỏi dữ liệu là số đếm, số đo, đúng/sai hay văn bản. Chọn kiểu theo ý nghĩa của dữ liệu giúp mã dễ đọc và giảm phép toán vô tình.

> [!WARNING] Thu gom không thay thế dọn dẹp
> Garbage collection quản lý bộ nhớ đối tượng. Với tệp hoặc kết nối cơ sở dữ liệu, chương trình vẫn cần giải phóng tài nguyên đúng cách, thường qua cơ chế `using` và các kiểu hỗ trợ `IDisposable`.

> [!NOTE] Xamarin và .NET MAUI
> Xamarin là tên công nghệ trong tài liệu nền tảng cũ. Hỗ trợ Xamarin đã kết thúc; khi tìm hiểu ứng dụng di động C# hiện nay, hãy phân biệt Xamarin với .NET MAUI.

## 7. Ví dụ minh họa
Giả sử một dịch vụ bán vé cần lưu số vé, giá mỗi vé và trạng thái còn nhận đơn. Ta có thể khai báo:

```csharp
int soVe = 2;
decimal giaVe = 125000m;
bool conNhanDon = true;
string tenSuKien = "Đêm nhạc";
decimal tongTien = soVe * giaVe;
```

Đọc từng bước:
1. `soVe` là `int` vì số vé được đếm bằng số nguyên.
2. `giaVe` dùng `decimal`; hậu tố `m` cho biết hằng số được tạo theo kiểu decimal.
3. `conNhanDon` là `bool` vì chỉ biểu diễn hai trạng thái đúng hoặc sai.
4. `tenSuKien` là `string` vì tên là văn bản.
5. `tongTien` là phép nhân hai giá trị decimal và được gán vào biến decimal.

Tính tay: $2 \times 125000 = 250000$, nên tổng tiền là 250000 theo đơn vị tiền mà ứng dụng quy ước. Đoạn mã chỉ minh họa khai báo và phép tính; ứng dụng thật còn phải kiểm tra số lượng, giá và dữ liệu đầu vào.

## 8. Thực hành
Tạo đoạn mã C# cho một đơn hàng có tên mặt hàng, số lượng, đơn giá và trạng thái đã thanh toán. Tính thành tiền bằng số lượng nhân đơn giá. Chọn kiểu dữ liệu hợp lý và ghi một câu giải thích cho từng lựa chọn.

- [ ] Có một biến văn bản chứa tên mặt hàng.
- [ ] Có một biến số nguyên chứa số lượng.
- [ ] Có một biến decimal chứa đơn giá và có hậu tố `m` ở giá trị khởi tạo.
- [ ] Có một biến bool chứa trạng thái thanh toán.
- [ ] Tính thành tiền mà không trộn chuỗi với số.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```csharp
string tenMatHang = "Sổ tay";
int soLuong = 4;
decimal donGia = 32000m;
bool daThanhToan = false;
decimal thanhTien = soLuong * donGia;
```

Tên mặt hàng là văn bản, số lượng là số đếm nguyên, đơn giá và thành tiền dùng decimal, còn trạng thái thanh toán là đúng/sai. `daThanhToan` hiện là `false` để biểu diễn đơn chưa thanh toán; đây là giá trị ví dụ.

</details>

## 9. Những lỗi thường gặp
- **Nhầm C# với .NET** — C# là ngôn ngữ; .NET là nền tảng chạy và thư viện mà C# thường dùng.
- **Nhầm khai báo kiểu với xác thực dữ liệu** — `int` giới hạn kiểu giá trị trong chương trình, nhưng dữ liệu gửi từ người dùng vẫn cần kiểm tra.
- **Nhầm garbage collection với tự đóng mọi tài nguyên** — bộ nhớ đối tượng và tệp/kết nối cần cách quản lý khác nhau.
- **Nhầm Xamarin với lựa chọn đang được hỗ trợ** — Xamarin là công nghệ cũ đã hết hỗ trợ; .NET MAUI là nền tảng hiện hành liên quan trong hệ sinh thái .NET.

## 10. Giải thích bằng lời của bạn
1. C# là gì, và .NET cung cấp những gì cho chương trình C#?
2. Vì sao kiểu dữ liệu có thể giúp phát hiện lỗi sớm nhưng không thay thế xác thực đầu vào?
3. Garbage collection giải quyết việc gì, và loại tài nguyên nào vẫn cần được đóng rõ ràng?
4. Kể tên ba lĩnh vực có thể dùng C# và nói một ví dụ ứng dụng ở mỗi lĩnh vực.

## 11. Câu hỏi ôn tập

### Câu 1
C# là gì?

A. Một ngôn ngữ lập trình hiện đại do Microsoft phát triển  
B. Một hệ quản trị cơ sở dữ liệu dành riêng cho website  
C. Một trình duyệt chuyên chạy mã nguồn C#  
D. Một giao thức truyền dữ liệu thay thế HTTP  

**Đáp án:** A. **Giải thích:** C# là ngôn ngữ lập trình; .NET là nền tảng thường dùng cùng C#.

### Câu 2
Trong khai báo `int soLuong = 3;`, vai trò của `int` là gì?

A. Tên phương thức sẽ chạy khi chương trình khởi động  
B. Kiểu dữ liệu số nguyên của biến `soLuong`  
C. Tên của nền tảng thực thi chương trình  
D. Giá trị văn bản được lưu trong biến  

**Đáp án:** B. **Giải thích:** `int` biểu thị kiểu số nguyên; `soLuong` là tên biến và `3` là giá trị khởi tạo.

### Câu 3
Đặc điểm nào mô tả đúng garbage collection của .NET?

A. Nó tự sửa mọi lỗi logic trong ứng dụng web.  
B. Nó bảo đảm mọi tệp đang mở tự đóng tức thì.  
C. Nó thu hồi bộ nhớ của đối tượng không còn được chương trình sử dụng.  
D. Nó thay trình biên dịch C# trong quá trình xây dựng chương trình.  

**Đáp án:** C. **Giải thích:** Garbage collection quản lý bộ nhớ đối tượng; tài nguyên như tệp vẫn cần được dọn dẹp đúng cách.

### Câu 4
Những phát biểu nào đúng về hệ sinh thái C# và .NET? (chọn nhiều)

A. ASP.NET Core có thể dùng để xây web API.  
B. Unity có thể dùng C# để xử lý logic trò chơi.  
C. .NET chỉ cung cấp thư viện cho ứng dụng Windows desktop.  
D. C# không thể dùng trong ứng dụng máy chủ.  

**Đáp án:** A, B. **Giải thích:** ASP.NET Core hỗ trợ ứng dụng web và API; Unity dùng C# cho logic game. .NET có nhiều loại ứng dụng và C# được dùng rộng rãi ở backend.

### Câu 5
Đúng hay sai: C# là ngôn ngữ hướng đối tượng và cũng thuộc hệ sinh thái .NET.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** C# hỗ trợ lập trình hướng đối tượng và thường được phát triển, chạy trên nền tảng .NET.

### Câu 6
Nếu biến `soVe` được khai báo kiểu `int`, phép gán `soVe = "hai";` có hợp lệ không?

A. Có, vì C# tự đổi mọi chuỗi thành số nguyên.  
B. Có, nếu biến được khai báo ở trong một lớp.  
C. Không, vì chuỗi văn bản không phải giá trị `int`.  
D. Không, vì C# không cho phép biến nhận giá trị mới.  

**Đáp án:** C. **Giải thích:** C# kiểm soát kiểu; cần một phép chuyển đổi hợp lệ và xử lý trường hợp chuỗi không phải số.

### Câu 7
Kể tên các chủ đề nền tảng nên học sau khi làm quen với C# và kiểu dữ liệu. **Đáp án:** Người học nên tiếp tục với câu lệnh điều kiện, vòng lặp, hàm và phương thức, rồi đến lớp và đối tượng. Đây là các bước giúp chuyển từ biểu thức nhỏ sang chương trình có cấu trúc.

## 12. Tóm tắt kiến thức
- C# là ngôn ngữ hiện đại do Microsoft phát triển; .NET cung cấp nền tảng chạy, thư viện và công cụ.
- C# có cú pháp rõ, chú trọng kiểu dữ liệu và hỗ trợ hướng đối tượng cùng nhiều phong cách khác.
- `int`, `decimal`, `bool` và `string` là những kiểu hữu ích cho số đếm, số thập phân, trạng thái và văn bản.
- Type safety giúp kiểm soát cách dùng giá trị; garbage collection hỗ trợ thu hồi bộ nhớ đối tượng không còn dùng.
- C# được dùng cho ứng dụng Windows, web, trò chơi và di động; Xamarin đã hết hỗ trợ và .NET MAUI là lựa chọn liên quan hiện nay.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “Lập trình web từ frontend cơ bản đến backend”.
- Tổng quan ngôn ngữ C#
- Giới thiệu nền tảng .NET
- Kiểu dữ liệu tích hợp trong C#
- Garbage collection trong .NET

## 14. Bài học tiếp theo
Tiếp tục với [C#: hướng đối tượng và ứng dụng máy chủ](./04-c-huong-doi-tuong-va-ung-dung-may-chu.md) để tìm hiểu cách tổ chức dữ liệu và hành vi thành lớp, đối tượng, rồi kết nối kiến thức C# với ứng dụng backend.
