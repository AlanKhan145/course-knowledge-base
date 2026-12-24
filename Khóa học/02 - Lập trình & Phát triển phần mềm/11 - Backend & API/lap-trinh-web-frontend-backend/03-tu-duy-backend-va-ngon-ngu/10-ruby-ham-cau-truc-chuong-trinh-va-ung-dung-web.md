---
id: "webdev--21"
title: "Ruby: hàm, cấu trúc chương trình và ứng dụng web"
description: "Bạn sẽ biết cách tổ chức chương trình Ruby bằng method, block, module và thư viện, rồi liên hệ chúng với ứng dụng web."
order: 10
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "ruby", "web-development", "program-structure"]
objectives:
  - "Giải thích cách dùng điều kiện, vòng lặp, range và block trong Ruby."
  - "So sánh method, block, module và composition khi tổ chức mã."
  - "Vận dụng regular expression và symbol trong các tình huống xử lý dữ liệu đơn giản."
  - "Mô tả vai trò của gems, Gemfile và Ruby on Rails trong phát triển web."
prerequisites:
  - "Ruby: cú pháp, kiểu dữ liệu và hướng đối tượng"
assessment: true
---

# Ruby: hàm, cấu trúc chương trình và ứng dụng web

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối cú pháp Ruby với cách chia chương trình thành các phần có thể đọc, tái sử dụng và mở rộng. Đây là nền tảng để hiểu cách Ruby được dùng trong web, đặc biệt với Ruby on Rails.

## 1. Tổng quan

Ở bài [Ruby: cú pháp, kiểu dữ liệu và hướng đối tượng](./09-ruby-cu-phap-kieu-du-lieu-va-huong-doi-tuong.md), bạn đã làm quen với các thành phần cơ bản của ngôn ngữ và object. Bài này tập trung vào cách điều khiển luồng chạy, lặp qua dữ liệu và tổ chức hành vi trong method, block, module. Những cấu trúc đó giúp một chương trình nhỏ phát triển thành ứng dụng có nhiều trách nhiệm mà vẫn dễ theo dõi. Cuối bài, ta liên hệ Ruby với thư viện gems và phát triển web bằng Ruby on Rails.

## 2. Mục tiêu học tập

- [ ] Giải thích cách dùng điều kiện, vòng lặp, range và block trong Ruby.
- [ ] So sánh method, block, module và composition khi tổ chức mã.
- [ ] Vận dụng regular expression và symbol trong các tình huống xử lý dữ liệu đơn giản.
- [ ] Mô tả vai trò của gems, Gemfile và Ruby on Rails trong phát triển web.

## 3. Kiến thức cần chuẩn bị

Đọc [Ruby: cú pháp, kiểu dữ liệu và hướng đối tượng](./09-ruby-cu-phap-kieu-du-lieu-va-huong-doi-tuong.md) trước. Hai ý cần nhớ là method đóng gói một hành động có tên, còn class mô tả cách tạo object. Ruby cũng có array để giữ danh sách và hash để ghép key với value; symbol thường được dùng làm key vì gọn và tự nhiên khi biểu diễn thông tin có nhãn.

## 4. Thử đoán trước

1. Khi cần chạy cùng một hành động cho từng phần tử của danh sách, bạn sẽ phải tự quản lý vị trí phần tử không?
2. `(1..4)` và `(1...4)` khác nhau ở điểm nào?
3. Nếu hai lớp có thể dùng chung một nhóm hành vi nhưng không phải quan hệ cha-con, cấu trúc nào có thể giúp tái sử dụng?

## 5. Kiến thức cốt lõi

### 5.1. Điều kiện chọn nhánh

Ruby có `if`, `elsif`, `else` và `unless`. `if` chạy nhánh khi điều kiện đúng; `elsif` thử điều kiện tiếp theo nếu các nhánh trước không khớp; `else` xử lý trường hợp còn lại. `unless` diễn đạt nhánh chạy khi điều kiện không đúng, nên có thể làm câu lệnh dễ đọc hơn nếu dùng vừa phải.

```ruby
if score >= 80
  puts "Đạt tốt"
elsif score >= 50
  puts "Đạt"
else
  puts "Cần học thêm"
end

puts "Đang mở đăng ký" unless registration_closed
```

Ruby cho phép đặt điều kiện sau một câu lệnh để viết gọn: `puts "I'm true today" if condition`. Cách này phù hợp với hành động ngắn; nếu có nhiều nhánh hoặc nhiều dòng, dạng khối thường rõ hơn.

### 5.2. Vòng lặp và range

`while` lặp khi điều kiện còn đúng; `until` lặp cho đến khi điều kiện đúng; `for` duyệt các phần tử trong một tập hợp. Range biểu diễn một khoảng giá trị: `0..5` chứa cả hai đầu, còn `0...5` không chứa giá trị cuối. Range cũng dùng được với ký tự như `'a'..'e'`, thường gặp trong lặp, cắt mảng hoặc kiểm tra phạm vi.

```ruby
i = 0
while i < 5
  print "#{i}, "
  i += 1
end

fruits = ["táo", "lê"]
for fruit in fruits
  puts fruit
end
```

### 5.3. Block và iterator

**Block** (khối lệnh) là đoạn mã được truyền vào method để method gọi hoặc áp dụng nó. **Iterator** (cấu trúc duyệt) là cách làm việc lần lượt với các phần tử; `each` là iterator quen thuộc. Trong `fruits.each do |fruit| ... end`, phần giữa `do` và `end` là block, còn mỗi phần tử được gán lần lượt vào `fruit`.

```ruby
fruits.each do |fruit|
  puts "I like #{fruit}"
end
```

Block làm cho vòng lặp tự nhiên hơn, giảm việc tự giữ index và giúp ý định của đoạn mã dễ thấy. Khi tự viết method nhận block, Ruby có thể gọi block bằng `yield`; nhờ vậy method định nghĩa quy trình chung còn block cung cấp hành động cụ thể.

### 5.4. So sánh object và tái sử dụng hành vi

**Comparable** là module hỗ trợ so sánh object. Một lớp có thể `include Comparable` rồi định nghĩa toán tử `<=>` để chỉ ra thứ tự chính. Sau đó các phép so sánh và sắp xếp liên quan có thể dựa trên quy tắc đó. Ví dụ lớp `Person` có `name` và `age` có thể định nghĩa thứ tự theo tuổi, rồi gọi `sort` trên danh sách người.

**Module** (mô-đun) gom phương thức và hằng số có thể tái sử dụng. `include` đưa hành vi module vào cách dùng của instance; `extend` có thể thêm hành vi vào chính object hoặc lớp tùy cách gọi. Cách ghép hành vi này là **composition** (kết hợp thành phần): lớp dùng những khả năng cần thiết thay vì buộc mọi quan hệ phải là kế thừa.

| Cách tổ chức | Ý tưởng | Khi hữu ích |
|---|---|---|
| Kế thừa | Lớp con chuyên biệt từ lớp cha | Có quan hệ “là một” rõ ràng |
| Module và composition | Ghép hành vi dùng chung vào lớp | Nhiều lớp cần cùng khả năng nhưng không cùng một nhánh phân loại |

### 5.5. Regular expression

**Regular expression** (biểu thức chính quy) mô tả một mẫu văn bản để tìm hoặc kiểm tra chuỗi. Ruby viết mẫu giữa dấu `/`. Ví dụ `/.+\.rb$/` kiểm tra chuỗi có phần tên trước và kết thúc bằng `.rb`; `=~` dùng để so khớp mẫu.

```ruby
if filename =~ /.+\.rb$/
  puts "This is a Ruby file."
else
  puts "This isn't a Ruby file."
end
```

Mẫu này hữu ích để tìm kiếm văn bản, kiểm tra định dạng đơn giản, hoặc xử lý tên file và log. Nó không tự chứng minh dữ liệu hợp lệ về mặt nghiệp vụ: một chuỗi có vẻ giống email chẳng hạn vẫn cần quy tắc xác minh phù hợp với ứng dụng.

### 5.6. Gems và ứng dụng web

**Gem** là gói thư viện trong hệ sinh thái Ruby. **Gemfile** liệt kê các package mà dự án cần để công cụ quản lý dependency (phụ thuộc) có thể cài đặt và giữ chúng theo dự án. Dự án có thể tách thư viện dùng khi phát triển khỏi những thư viện cần trong production (môi trường phục vụ người dùng).

Ruby là ngôn ngữ bậc cao, hướng đối tượng, nổi bật bởi cú pháp dễ đọc và tập trung vào trải nghiệm lập trình viên. Ruby hỗ trợ scripting, prototype và web development. Ruby on Rails là framework web nổi tiếng gắn với Ruby, giúp tổ chức ứng dụng web và phát triển nhanh. Ruby phù hợp với người mới muốn học ngôn ngữ dễ đọc, người muốn hiểu OOP rõ hơn, làm web nhanh hoặc thử prototype, và người coi trọng trải nghiệm viết mã. Học Ruby cũng mở rộng cách nhìn về object, method, module, composition và thiết kế chương trình dễ mở rộng, kể cả khi sau này bạn không dùng Ruby hằng ngày.

```mermaid
flowchart LR
  A["Yêu cầu web"] --> B["Ứng dụng Ruby"]
  B --> C["Method và module"]
  B --> D["Gems trong Gemfile"]
  C --> E["Xử lý và phản hồi"]
  D --> E
```

## 6. Giải thích chi tiết

Một chương trình thường nhận dữ liệu, chọn cách xử lý rồi trả kết quả. Điều kiện quyết định nhánh nào chạy; vòng lặp áp dụng thao tác nhiều lần; method đặt tên cho một trách nhiệm; block cho phép truyền phần thao tác thay đổi vào một quy trình chung. Chẳng hạn, method có thể duyệt danh sách đơn hàng, còn block quyết định ta in tên hay tính tổng cho từng đơn.

Khi dùng range, cần để ý đầu cuối. `1..3` tương ứng các giá trị 1, 2, 3; `1...3` chỉ gồm 1, 2. Đây là khác biệt nhỏ nhưng dễ gây lệch khi cắt mảng hoặc tạo chỉ số. Với `while`, phải cập nhật trạng thái trong thân vòng lặp để điều kiện có thể đổi; nếu không, vòng lặp có thể chạy mãi.

> [!TIP] Chọn cách viết
> Dùng `each` khi mục đích là xử lý từng phần tử. Dùng vòng `while` khi điều kiện lặp phụ thuộc trạng thái cần cập nhật, chẳng hạn chờ đến khi một điều kiện đạt.

Module hỗ trợ chia hành vi theo năng lực. Ví dụ minh họa: một lớp báo cáo và một lớp xuất dữ liệu đều cần định dạng ngày. Có thể đặt hành vi định dạng trong module dùng chung thay vì làm một lớp kế thừa từ lớp kia chỉ để lấy một method. Kế thừa vẫn hữu ích khi quan hệ cha-con có ý nghĩa; composition thường linh hoạt hơn khi chỉ muốn ghép các khả năng độc lập.

> [!WARNING] Kiểm tra dữ liệu
> Regular expression chỉ kiểm tra mẫu ký tự. Khi dữ liệu đi vào backend, ứng dụng vẫn cần kiểm tra quy tắc nghiệp vụ, xử lý lỗi và bảo vệ dữ liệu ở đúng lớp. Một mẫu khớp không đồng nghĩa yêu cầu đã hợp lệ.

Gem giúp dự án dùng lại thư viện, nhưng thêm dependency cũng làm tăng những thành phần cần quản lý. Gemfile làm rõ dự án phụ thuộc gì và có thể phân biệt gói phục vụ phát triển với gói chạy production. Cấu trúc cụ thể của một ứng dụng Rails còn có nhiều phần khác; bài này chỉ xây nền về Ruby, chưa đi sâu vào route, database hay xác thực, vốn được học ở các bài sau của khóa.

Lộ trình tiếp tục trong Ruby có thể đi từ nền tảng và cách chạy chương trình, qua biến và kiểu dữ liệu như number, string, boolean, array, hash, symbol; tiếp đến điều kiện, vòng lặp, each, method và cuối cùng là class, object, `initialize`, `attr_accessor` cùng instance variable. Các nội dung cơ bản đầu tiên đã được đặt ở bài trước; bài này mở rộng phần điều khiển và tổ chức ứng dụng.

## 7. Ví dụ minh họa

Giả sử một trang web cần tạo danh sách tên trái cây được trình bày bằng chữ hoa, nhưng chỉ lấy các tên bắt đầu bằng chữ “t”. Ta có thể dùng block để duyệt, điều kiện để lọc và method chuỗi để chuyển chữ:

```ruby
fruits = ["táo", "lê", "thanh long"]
selected = []

fruits.each do |fruit|
  if fruit.start_with?("t")
    selected << fruit.upcase
  end
end

puts selected
```

Bước 1, `fruits` lưu dữ liệu đầu vào. Bước 2, `each` gọi block một lần cho từng phần tử và đặt giá trị hiện tại vào `fruit`, nên không cần tự tăng index. Bước 3, `start_with?` kiểm tra điều kiện; chỉ phần tử phù hợp được thêm vào `selected`. Bước 4, `upcase` tạo dạng chữ hoa. Một ứng dụng web có thể áp dụng kiểu xử lý này trước khi đưa dữ liệu đã chọn vào phản hồi, nhưng việc lưu và gửi phản hồi thật còn phụ thuộc framework và thiết kế API.

## 8. Thực hành

Viết đoạn Ruby duyệt một array `files = ["app.rb", "notes.txt", "server.rb"]`, dùng regular expression để chọn tên kết thúc bằng `.rb`, rồi lưu các tên phù hợp vào array mới. Sau đó viết một method nhận array và block để in từng tên với tiền tố `Ruby file: `.

- [ ] Dùng `each` để duyệt danh sách, không tự quản lý index.
- [ ] Dùng regular expression kiểm tra phần mở rộng `.rb`.
- [ ] Đưa tên phù hợp vào array mới.
- [ ] Tạo method nhận block và dùng `yield` để gọi block cho mỗi tên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```ruby
files = ["app.rb", "notes.txt", "server.rb"]
ruby_files = []

files.each do |file|
  ruby_files << file if file =~ /\.rb$/
end

def visit_files(files)
  files.each do |file|
    yield file
  end
end

visit_files(ruby_files) do |file|
  puts "Ruby file: #{file}"
end
```

Regex `/\.rb$/` yêu cầu chuỗi kết thúc bằng `.rb`. Method `visit_files` giữ quy trình duyệt; block do nơi gọi cung cấp quyết định hiển thị từng tên.
</details>

## 9. Những lỗi thường gặp

- **Nhầm `..` với `...`** — `..` bao gồm giá trị cuối, còn `...` loại giá trị cuối.
- **Nhầm block với method** — method có tên và được định nghĩa riêng; block là đoạn mã truyền vào method khi gọi.
- **Nhầm `include` với kế thừa** — module cung cấp hành vi để ghép vào lớp; kế thừa biểu diễn quan hệ chuyên biệt giữa các lớp.
- **Nhầm khớp regex với dữ liệu hợp lệ** — regex nhận diện mẫu chuỗi, còn tính hợp lệ còn phụ thuộc quy tắc ứng dụng.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích lúc nào bạn chọn `if` nhiều nhánh thay vì điều kiện viết cuối câu lệnh.
2. Vì sao `each` thường giảm thao tác hơn vòng lặp tự quản lý index?
3. Hãy mô tả khác biệt giữa dùng module và kế thừa trong một ví dụ của bạn.
4. Gemfile giúp người phát triển quản lý thư viện của một dự án như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Ruby, range nào không bao gồm giá trị cuối?

A. `2..6`  
B. `2...6`  
C. `(2, 6)`  
D. `[2..6]`  

**Đáp án:** B. **Giải thích:** Ba dấu chấm loại giá trị cuối; hai dấu chấm bao gồm giá trị cuối, còn hai dạng kia không phải cú pháp range tương đương.

### Câu 2

Trong `fruits.each do |fruit| ... end`, phần nào là block?

A. Chỉ biến `fruit`  
B. Toàn bộ array `fruits`  
C. Phần lệnh nằm giữa `do` và `end`  
D. Tên method `each` cùng array  

**Đáp án:** C. **Giải thích:** Block là đoạn mã giữa `do` và `end`; `each` là method iterator, còn `fruit` nhận phần tử hiện tại.

### Câu 3

Một lớp muốn sắp xếp các object theo một quy tắc so sánh chính do lớp định nghĩa. Cặp thành phần Ruby nào phù hợp?

A. `include Comparable` và định nghĩa `<=>`  
B. `include Gemfile` và định nghĩa `each`  
C. `extend Range` và định nghĩa `unless`  
D. `include Regexp` và định nghĩa `yield`  

**Đáp án:** A. **Giải thích:** Comparable dựa trên quy tắc `<=>` của lớp để hỗ trợ các phép so sánh và sắp xếp.

### Câu 4

Chọn các nhận định đúng về module và composition trong Ruby (chọn nhiều).

A. Module có thể gom hành vi dùng chung.  
B. Dùng module đồng nghĩa mọi lớp đều trở thành lớp con của module.  
C. `include` có thể đưa hành vi module vào lớp.  
D. Composition chỉ phù hợp khi một lớp chắc chắn là một dạng chuyên biệt của lớp khác.  

**Đáp án:** A, C. **Giải thích:** Module gom và chia sẻ hành vi, `include` đưa hành vi đó vào lớp; đây không phải quan hệ kế thừa lớp cha-con.

### Câu 5

Đúng hay sai: Gemfile có thể liệt kê các thư viện mà một dự án Ruby cần quản lý.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Gemfile khai báo các gem cần thiết cho dự án và hỗ trợ quản lý dependency.

### Câu 6

Mẫu `/\.rb$/` kiểm tra điều gì trong chuỗi tên file?

A. Chuỗi có chữ `rb` ở bất kỳ vị trí nào  
B. Chuỗi bắt đầu bằng dấu chấm  
C. Chuỗi kết thúc bằng `.rb`  
D. Chuỗi chỉ chứa chữ cái `r` và `b`  

**Đáp án:** C. **Giải thích:** `\.` biểu diễn dấu chấm theo nghĩa đen và `$` neo ở cuối chuỗi.

### Câu 7

Vì sao Ruby được dùng trong phát triển web, và Ruby on Rails liên quan thế nào?

**Đáp án:** Ruby có cú pháp dễ đọc, hỗ trợ hướng đối tượng và phù hợp để xây dựng ứng dụng web. Ruby on Rails là framework web nổi tiếng giúp tổ chức và phát triển ứng dụng Ruby nhanh hơn.

## 12. Tóm tắt kiến thức

- Điều kiện Ruby gồm `if`, `elsif`, `else`, `unless`; vòng lặp gồm `while`, `until`, `for` và cách duyệt phổ biến `each`.
- Range `..` gồm đầu cuối, còn `...` loại giá trị cuối; block là đoạn mã truyền vào method iterator.
- Comparable kết hợp với `<=>` để hỗ trợ so sánh object; module và composition giúp ghép hành vi dùng chung.
- Regular expression nhận diện mẫu chuỗi, nhưng không thay thế toàn bộ kiểm tra nghiệp vụ.
- Gems và Gemfile quản lý thư viện theo dự án; Ruby nổi bật trong web nhờ hệ sinh thái có Ruby on Rails.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend.
- Ruby: Methods, Blocks, Modules, Comparable, Regular Expressions, RubyGems và Ruby on Rails.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Backend và ngôn ngữ lập trình](./11-on-tap-backend-va-ngon-ngu-lap-trinh.md) để hệ thống lại các ngôn ngữ và cách tư duy backend đã học trong module.
