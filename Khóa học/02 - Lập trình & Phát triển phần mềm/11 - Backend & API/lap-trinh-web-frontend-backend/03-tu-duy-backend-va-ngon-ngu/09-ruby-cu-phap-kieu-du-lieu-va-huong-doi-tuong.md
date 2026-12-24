---
id: "webdev--20"
title: "Ruby: cú pháp, kiểu dữ liệu và hướng đối tượng"
description: "Bạn sẽ giải thích đặc điểm Ruby, dùng biến và kiểu dữ liệu cơ bản, đồng thời mô tả cách class và object tổ chức dữ liệu cùng hành vi."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "ruby", "kieu-du-lieu", "huong-doi-tuong"]
objectives:
  - "Giải thích Ruby là gì, đặc điểm nổi bật và các ứng dụng thường gặp."
  - "Vận dụng IRB, biến, chuỗi nội suy, phép toán và method trong ví dụ nhỏ."
  - "Phân biệt Array, Hash và các phạm vi biến thường dùng trong Ruby."
  - "Mô tả quan hệ giữa class, object, instance variable, initialize và attr_accessor."
prerequisites:
  - "Python: hàm, cấu trúc dữ liệu và ứng dụng backend"
assessment: true
---

# Ruby: cú pháp, kiểu dữ liệu và hướng đối tượng

> [!SUMMARY] Tóm tắt nhanh
> Bài học giới thiệu cú pháp Ruby, các kiểu dữ liệu và cách tổ chức chương trình bằng class cùng object. Nắm các nền tảng này giúp bạn đọc mã Ruby và hiểu vì sao ngôn ngữ này thường được dùng để làm web, script và bản mẫu sản phẩm.

## 1. Tổng quan

Trong backend, ngôn ngữ lập trình giúp máy chủ xử lý dữ liệu và thực hiện quy tắc của ứng dụng. Ruby là một lựa chọn có cú pháp dễ đọc, hướng đối tượng mạnh và hỗ trợ nhiều cách tổ chức mã. Ngôn ngữ này nổi tiếng trong phát triển web nhờ Ruby on Rails, đồng thời phù hợp với script và bản mẫu thử nghiệm. Bài này đặt nền tảng về cú pháp và dữ liệu; bài tiếp theo sẽ đi sâu hơn vào hàm, cấu trúc chương trình và ứng dụng web.

## 2. Mục tiêu học tập

- [ ] Giải thích Ruby là gì, đặc điểm nổi bật và các ứng dụng thường gặp.
- [ ] Vận dụng IRB, biến, chuỗi nội suy, phép toán và method trong ví dụ nhỏ.
- [ ] Phân biệt Array, Hash và các phạm vi biến thường dùng trong Ruby.
- [ ] Mô tả quan hệ giữa class, object, instance variable, initialize và attr_accessor.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Python: hàm, cấu trúc dữ liệu và ứng dụng backend](./08-python-ham-cau-truc-du-lieu-va-ung-dung-backend.md). Các ý hữu ích để nhớ lại là biến dùng lưu giá trị để tái sử dụng, còn cấu trúc dữ liệu giúp gom nhiều giá trị có liên quan. Ruby có cách viết khác Python, nhưng những mục đích này vẫn quen thuộc.

## 4. Thử đoán trước

1. Nếu chuỗi có thể gọi method, điều đó gợi ý gì về cách Ruby xem dữ liệu?
2. Khi cần lưu tên tổ chức và quốc gia theo từng nhãn, Array hay Hash phù hợp hơn?
3. Lệnh nào trong Ruby tạo một instance từ class?

## 5. Kiến thức cốt lõi

### 5.1. Ruby và thế mạnh của ngôn ngữ

**Ruby** là ngôn ngữ lập trình bậc cao, tức là người viết có thể tập trung vào logic bài toán thay vì nhiều chi tiết máy móc cấp thấp. Ruby nổi tiếng nhờ cú pháp thanh lịch, dễ đọc và dễ viết. Mục tiêu thực tế là giúp code ngắn gọn hơn, dễ học, dễ bảo trì và hỗ trợ năng suất lập trình.

Ruby thường được mô tả là thân thiện với nhà phát triển, coi trọng trải nghiệm viết code và sự hài lòng của người lập trình. Đây là một triết lý thiết kế, không phải cam kết rằng mọi chương trình Ruby luôn ngắn hoặc mọi dự án đều hoàn thành nhanh. Cách tổ chức tốt và kiểm tra cẩn thận vẫn cần thiết.

Ruby được dùng trong phát triển web, viết script, làm prototype (bản mẫu), xây ứng dụng thử nghiệm và học tư duy hướng đối tượng. Với web, Ruby có thể làm website, web app, dịch vụ backend, API và hệ thống quản trị.

### 5.2. Nhiều phong cách lập trình

**Paradigm** (mô hình lập trình) là cách tiếp cận để tổ chức lời giải. Ruby hỗ trợ hướng đối tượng, lập trình thủ tục và một phần phong cách hàm. Vì vậy, người viết có thể chọn cách phù hợp: gom dữ liệu và hành vi vào object, viết các bước xử lý tuần tự, hoặc kết hợp các phép biến đổi dữ liệu. Ruby đặc biệt nổi bật ở hướng đối tượng, nhưng không chỉ có một phong cách duy nhất.

Gần như mọi giá trị trong Ruby đều là object: số, chuỗi và cả class. Do đó ta thường gửi yêu cầu hành động cho object bằng cách gọi method trên nó. Chẳng hạn, chuỗi nhận yêu cầu lấy độ dài; số cũng có các hành vi riêng. Cách nhìn này làm cách viết nhất quán và giúp gắn dữ liệu với hành vi.

### 5.3. IRB, biểu thức và biến

**IRB** (Interactive Ruby) là môi trường tương tác cho phép nhập lệnh và xem kết quả ngay. Đây là nơi tiện để thử một biểu thức nhỏ mà chưa cần tạo tệp chương trình. `puts` in nội dung ra màn hình:

```ruby
puts "Hello World"
3 + 2
3 * 2
3 ** 2
Math.sqrt(9)
```

Ruby có thể được dùng như máy tính bỏ túi: phép cộng, nhân, lũy thừa và căn bậc hai đều có thể thử trực tiếp. `**` là phép lũy thừa, còn `Math.sqrt` gọi method căn bậc hai của module `Math`.

**Biến** là tên gắn với giá trị để chương trình có thể dùng lại. Ví dụ sau tính bình phương hai cạnh rồi lấy căn tổng bình phương:

```ruby
a = 3 ** 2
b = 4 ** 2
Math.sqrt(a + b)
```

Tính tay, `a` là 9, `b` là 16 và căn bậc hai của tổng là 5. Gán biến giúp tách các bước, đặt tên cho dữ liệu trung gian và làm biểu thức dễ đọc hơn.

### 5.4. Chuỗi và method

**String** (chuỗi) biểu diễn văn bản. Ruby hỗ trợ **string interpolation** (nội suy chuỗi): đặt biểu thức trong `#{...}` để đưa giá trị vào chuỗi.

```ruby
name = "Matz"
puts "Hello, #{name}"
```

Ngoài nội suy, chuỗi cũng có thể được nối và gọi method. Ví dụ `"hello".length` yêu cầu chuỗi trả về độ dài; `"hello".reverse!` đảo nội dung chuỗi tại chỗ. Dấu `!` trong tên method là quy ước thường dùng để báo rằng method có thể thay đổi object hoặc có hành vi mạnh hơn phiên bản không có dấu này; cần xem ý nghĩa cụ thể của method.

**Method** là hành vi được gọi trên object. Ví dụ `Math.sqrt(9)`, `"hello".length` và `foo.reverse!` đều cho thấy method được gọi qua một đối tượng hoặc bộ nhận. Trong ví dụ cuối, `foo` phải được định nghĩa trước khi gọi.

### 5.5. Array và Hash

**Array** (mảng) lưu một danh sách phần tử theo thứ tự. Ruby cho phép một mảng chứa nhiều kiểu dữ liệu và chứa mảng lồng bên trong:

```ruby
new_array = []
bar = [10, 3.14, "hex", ["I'm", "a", "nested", "array"]]
bar[0]
bar[-1]
bar[2..-1]
```

Chỉ số `0` lấy phần tử đầu tiên; chỉ số âm đếm từ cuối, nên `-1` là phần tử cuối. Range `2..-1` chọn từ phần tử chỉ số 2 đến cuối. Mảng rỗng `[]` hữu ích khi cần bắt đầu một danh sách chưa có phần tử.

**Hash** (bảng băm) lưu dữ liệu theo cặp khóa–giá trị, tương tự dictionary. Khóa giúp tìm giá trị theo ý nghĩa thay vì nhớ vị trí:

```ruby
another_hash = { organization: "NASA", country: "USA" }
another_hash[:organization]
```

Trong cú pháp trên, `organization:` là dạng viết tắt của một khóa Symbol. Khóa Hash cũng có thể là chuỗi hoặc kiểu khác. Array hợp với danh sách theo thứ tự; Hash hợp với các trường có tên như tổ chức và quốc gia.

| Nhu cầu | Array | Hash |
|---|---|---|
| Cách xác định phần tử | Chỉ số | Khóa |
| Ví dụ | Danh sách tên | Tên tổ chức và quốc gia |
| Dữ liệu lồng | Có thể chứa Array khác | Giá trị có thể là cấu trúc khác |

### 5.6. Class, object và phạm vi biến

**Class** (lớp) mô tả một kiểu object cùng dữ liệu và hành vi mà object đó có. **Object** (đối tượng) là một thực thể cụ thể được tạo từ class. Trong Ruby, `.new` tạo instance (thể hiện) và `initialize` chạy khi instance mới được khởi tạo.

```ruby
class Greet
  attr_accessor :name

  def initialize(name)
    @name = name
  end

  def say_hello
    "Hello, #{@name}"
  end

  def say_goodbye
    "Goodbye, #{@name}"
  end
end

person = Greet.new("Matz")
person.say_hello
```

`@name` là **instance variable** (biến thể hiện), gắn với từng object. `attr_accessor :name` tạo getter và setter để đọc, gán thuộc tính `name`; vì vậy `person.name` có thể đọc và `person.name = "An"` có thể gán. Các method `say_hello` và `say_goodbye` là hành vi của object.

Ruby có bốn phạm vi biến thường gặp: **global variable** (biến toàn cục) bắt đầu bằng `$`; **class variable** (biến lớp) bắt đầu bằng `@@`; biến thể hiện bắt đầu bằng `@`; **local variable** (biến cục bộ) không có tiền tố đặc biệt và thường chỉ dùng trong method hoặc block. Phạm vi xác định nơi biến có thể được truy cập. Biến toàn cục dễ tạo phụ thuộc rộng; class variable có ngữ nghĩa chia sẻ trong quan hệ lớp/kế thừa phức tạp hơn. Với người mới, nên ưu tiên biến cục bộ và biến thể hiện khi thích hợp.

### 5.7. Ruby trong phát triển sản phẩm

Ruby nổi tiếng một phần nhờ **Ruby on Rails** (thường gọi là Rails), một framework cho phát triển ứng dụng web. Rails cung cấp cấu trúc và quy ước giúp tổ chức dự án rõ ràng, giảm lượng mã cần tự viết cho nhiều tác vụ phổ biến và hỗ trợ phát triển nhanh. Framework không thay thế việc hiểu cú pháp hay thiết kế dữ liệu.

Ruby cũng phù hợp để thử ý tưởng, làm demo, prototype, MVP (sản phẩm khả dụng tối thiểu) và kiểm tra hướng phát triển ban đầu. Ngoài web, script Ruby có thể xử lý file, tự động hóa thao tác, hỗ trợ quản trị hệ thống hoặc làm công cụ nhỏ cho quy trình build.

## 6. Giải thích chi tiết

Ruby tạo cảm giác nhất quán vì nhiều thao tác được biểu diễn thành method trên object. Điều này giúp người đọc nhận ra dữ liệu nào đang nhận hành động. Chẳng hạn, `"hello".length` đặt chuỗi trước, hành vi sau. Khi chương trình lớn dần, class giúp nhóm những dữ liệu và method thường đi cùng nhau, như tên người dùng và hành vi chào hỏi.

Tuy vậy, “cú pháp dễ đọc” không có nghĩa là có thể bỏ qua phạm vi biến hay cấu trúc dữ liệu. Chọn nhầm Array thay vì Hash có thể làm mã phải dựa vào vị trí khó nhớ. Dùng biến toàn cục tùy tiện cũng làm nhiều phần chương trình phụ thuộc lẫn nhau. Hãy chọn cấu trúc dựa trên cách cần tìm dữ liệu và giới hạn phạm vi tên biến.

> [!TIP] Thử từng bước
> Dùng IRB để kiểm tra một phép toán hoặc method riêng lẻ. Khi kết quả đã rõ, chuyển phần cần thiết vào tệp và đặt tên biến thể hiện ý nghĩa dữ liệu.

> [!WARNING] Phạm vi chia sẻ
> `@name` thuộc về một instance; `@@name` là biến cấp class và có thể gây bất ngờ trong hệ thống kế thừa. Đừng xem hai loại này như biến cục bộ có thể dùng thay thế cho nhau.

> [!NOTE] Tên có dấu chấm than
> Dấu `!` là một quy ước tên method trong Ruby, không phải toán tử tự động đảo ngược hành vi. Hãy kiểm tra method cụ thể để biết nó có sửa object hay không.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn tạo lời chào có thể tùy chỉnh cho từng người. Ta cần lưu tên, tạo object riêng và gọi hành vi chào.

Bước 1: Định nghĩa class `Greet`. Class là khuôn mô tả dữ liệu và hành vi dùng chung cho các đối tượng lời chào.

Bước 2: Khai báo `attr_accessor :name` để có thể đọc và gán tên qua `name`. Trong `initialize`, tham số `name` được lưu vào `@name`, vì dữ liệu này thuộc về từng instance.

Bước 3: Viết `say_hello` dùng nội suy chuỗi. Khi gọi `Greet.new("Matz")`, Ruby tạo object và chạy `initialize`; gọi `person.say_hello` gửi method cho object đó. Nếu sau đó gán `person.name = "An"`, lời chào tiếp theo dùng tên mới.

Lý do cấu trúc này hữu ích là dữ liệu và hành vi liên quan được đặt cùng nhau. Nếu có một người khác, ta có thể tạo instance khác mà không cần viết lại class.

## 8. Thực hành

Tự viết một chương trình Ruby quản lý một món hàng đơn giản. Tạo class `Product`, lưu `name` và `price` bằng instance variable, dùng `attr_accessor` cho hai thuộc tính, rồi thêm method `label` trả về chuỗi có tên và giá. Tạo một object và gọi method đó.

- [ ] Khai báo class `Product`.
- [ ] Khởi tạo `@name` và `@price` trong `initialize`.
- [ ] Khai báo `attr_accessor` cho thuộc tính cần đọc và gán.
- [ ] Tạo object bằng `.new` và gọi method `label`.
- [ ] Thử dùng IRB kiểm tra `"web".length` và `Math.sqrt(9)`.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```ruby
class Product
  attr_accessor :name, :price

  def initialize(name, price)
    @name = name
    @price = price
  end

  def label
    "#{@name}: #{@price}"
  end
end

item = Product.new("Sổ tay", 25000)
item.label
```

`Product` mô tả dữ liệu và hành vi chung. `Product.new` tạo instance, `initialize` gán giá trị vào biến thể hiện, còn `label` dùng nội suy chuỗi để kết hợp tên và giá.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Array với Hash** — Array tra theo vị trí, còn Hash tra theo khóa có tên.
- **Nhầm class với object** — class là mô tả; object là instance cụ thể tạo bằng `.new`.
- **Nhầm `@name` với `@@name`** — biến thể hiện gắn với instance; biến class bắt đầu bằng hai dấu `@`.
- **Nhầm `puts` với giá trị trả về của biểu thức** — `puts` in ra màn hình; một biểu thức như `Math.sqrt(9)` có thể được IRB hiển thị kết quả trực tiếp.

## 10. Giải thích bằng lời của bạn

1. Ruby là gì và vì sao cú pháp của nó được xem là thân thiện với người viết?
2. Hãy tự giải thích quan hệ giữa class, object và method bằng ví dụ của bạn.
3. Khi nào bạn chọn Array, khi nào bạn chọn Hash?
4. Phân biệt biến cục bộ, biến thể hiện, biến class và biến toàn cục.

## 11. Câu hỏi ôn tập

### Câu 1

Ruby thường được mô tả thế nào?

A. Ngôn ngữ bậc cao, hướng đối tượng, có cú pháp dễ đọc  
B. Công cụ chỉ dùng để tạo kiểu chữ và bố cục trên trang  
C. Hệ quản trị cơ sở dữ liệu chuyên lưu bảng quan hệ  
D. Giao thức truyền dữ liệu giữa trình duyệt và máy chủ  

**Đáp án:** A. **Giải thích:** Ruby là ngôn ngữ lập trình bậc cao và hướng đối tượng; các lựa chọn khác lần lượt mô tả công nghệ không phải ngôn ngữ Ruby.

### Câu 2

Lệnh nào tạo căn bậc hai của 9 trong Ruby?

A. `9.sqrt`  
B. `Math.sqrt(9)`  
C. `sqrt.Math(9)`  
D. `Math(9).root`  

**Đáp án:** B. **Giải thích:** Ruby cung cấp `sqrt` qua module `Math`, nên gọi `Math.sqrt(9)`.

### Câu 3

Giả sử cần lưu giá trị theo nhãn `organization` và `country`. Cấu trúc nào phù hợp nhất?

A. Chuỗi nối bằng dấu cách  
B. Một số nguyên có hai chữ số  
C. Hash với khóa và giá trị  
D. Array chỉ truy cập bằng vị trí  

**Đáp án:** C. **Giải thích:** Hash lưu cặp khóa–giá trị và phù hợp khi cần tìm dữ liệu theo nhãn.

### Câu 4

Mục nào sau đây đúng về Ruby? (chọn nhiều)

A. Ruby chỉ hỗ trợ lập trình hướng đối tượng  
B. Ruby có thể dùng để viết script xử lý file  
C. Rails là ngôn ngữ thay thế Ruby  
D. Ruby hỗ trợ làm prototype và ứng dụng web  

**Đáp án:** B, D. **Giải thích:** Ruby dùng được cho script, prototype và web. Ruby hỗ trợ nhiều paradigm; Rails là framework cho ứng dụng web, không phải ngôn ngữ thay thế Ruby.

### Câu 5

Đúng hay sai: Trong Ruby, `initialize` được chạy khi tạo instance mới bằng `.new`.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** `.new` tạo instance và quy trình khởi tạo gọi `initialize` để thiết lập dữ liệu ban đầu.

### Câu 6

Trong đoạn `bar = [10, 3.14, "hex", ["a", "b"]]`, biểu thức `bar[-1]` chọn phần tử nào?

A. Phần tử ở chỉ số 0  
B. Phần tử ở chỉ số 2  
C. Toàn bộ mảng `bar`  
D. Mảng lồng `["a", "b"]` ở cuối  

**Đáp án:** D. **Giải thích:** Chỉ số `-1` lấy phần tử cuối cùng; ở đây đó là mảng lồng.

### Câu 7

Nêu sự khác nhau giữa biến thể hiện và biến cục bộ trong Ruby, kèm một tình huống sử dụng phù hợp cho mỗi loại.

**Đáp án:** Biến thể hiện như `@name` lưu dữ liệu gắn với một object và có thể được các method của object sử dụng. Biến cục bộ chỉ dùng trong phạm vi cục bộ như method hoặc block, phù hợp với giá trị trung gian không cần lưu trên object.

## 12. Tóm tắt kiến thức

- Ruby là ngôn ngữ bậc cao, cú pháp dễ đọc, hướng đối tượng mạnh và hỗ trợ nhiều phong cách lập trình.
- IRB cho phép thử lệnh trực tiếp; biến lưu dữ liệu để dùng lại, còn method biểu diễn hành vi trên object.
- Chuỗi Ruby hỗ trợ nội suy bằng `#{...}`; Array lưu danh sách theo chỉ số và Hash lưu cặp khóa–giá trị.
- Class mô tả dữ liệu cùng hành vi; `.new` tạo instance, `initialize` thiết lập dữ liệu và `attr_accessor` tạo getter cùng setter.
- Ruby thường dùng cho web, script và prototype; Ruby on Rails góp phần làm Ruby nổi tiếng trong phát triển ứng dụng web.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Tên tài liệu hoặc khái niệm nên tự đọc thêm: Ruby Language Documentation, Ruby on Rails Guides, Object-Oriented Programming.

## 14. Bài học tiếp theo

Tiếp tục với [Ruby: hàm, cấu trúc chương trình và ứng dụng web](./10-ruby-ham-cau-truc-chuong-trinh-va-ung-dung-web.md) để kết hợp các nền tảng cú pháp và object thành chương trình có cấu trúc, rồi tìm hiểu cách Ruby tham gia xây dựng ứng dụng web.
