---
id: "gda-prepare--21"
title: "Siêu dữ liệu và ba loại siêu dữ liệu"
description: "Giải thích siêu dữ liệu, phân biệt ba loại chính và vận dụng chúng để hiểu cách dữ liệu được mô tả, tổ chức và quản lý."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "sieu-du-lieu", "co-so-du-lieu"]
objectives:
  - "Giải thích siêu dữ liệu và phân biệt siêu dữ liệu với dữ liệu được mô tả."
  - "So sánh siêu dữ liệu mô tả, cấu trúc và quản trị qua chức năng và ví dụ."
  - "Liệt kê các yếu tố siêu dữ liệu thường gặp trong nhiều loại tài sản số."
  - "Phân loại ví dụ siêu dữ liệu theo mục đích sử dụng."
prerequisites:
  - "Chuẩn hóa dữ liệu, SQL và các loại khóa"
assessment: true
---

# Siêu dữ liệu và ba loại siêu dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Siêu dữ liệu giúp ta hiểu một tập dữ liệu nói về gì, được tổ chức ra sao và có những đặc điểm quản lý kỹ thuật nào. Phân loại đúng siêu dữ liệu giúp tìm, diễn giải và sử dụng dữ liệu phù hợp.

## 1. Tổng quan

Sau khi tìm hiểu cơ sở dữ liệu quan hệ, chuẩn hóa và khóa, bước tiếp theo là hiểu thông tin đi kèm với dữ liệu. Một bảng có thể chứa hàng nghìn giá trị, nhưng nếu không biết cột nào biểu thị gì, dữ liệu được sắp xếp thế nào hoặc ai được phép truy cập, ta khó phân tích chính xác. Những thông tin mô tả và quản lý đó được gọi là siêu dữ liệu. Bài này tập trung vào định nghĩa, các yếu tố thường gặp và ba loại siêu dữ liệu: mô tả, cấu trúc và quản trị. Đây là nền tảng để học tiếp về lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích siêu dữ liệu và phân biệt siêu dữ liệu với dữ liệu được mô tả.
- [ ] So sánh siêu dữ liệu mô tả, cấu trúc và quản trị qua chức năng và ví dụ.
- [ ] Liệt kê các yếu tố siêu dữ liệu thường gặp trong nhiều loại tài sản số.
- [ ] Phân loại ví dụ siêu dữ liệu theo mục đích sử dụng.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Chuẩn hóa dữ liệu, SQL và các loại khóa](./02-chuan-hoa-sql-va-cac-loai-khoa.md). Hãy nhớ rằng cơ sở dữ liệu có thể gồm nhiều bảng liên kết với nhau; mỗi bảng có trường (cột) và hồ sơ dữ liệu (hàng). Khóa giúp nhận diện hồ sơ dữ liệu hoặc nối các bảng, còn siêu dữ liệu giúp giải thích dữ liệu và cách tổ chức nó.

## 4. Thử đoán trước

1. Trong một bức ảnh, ngày chụp có phải chính là nội dung hình ảnh không?
2. Thông tin “chương 2 gồm các trang 15–28” mô tả cuốn sách hay cách sách được tổ chức?
3. Mã ISBN, định dạng tệp và quyền truy cập có cùng một mục đích không?

## 5. Kiến thức cốt lõi

### 5.1. Siêu dữ liệu là dữ liệu về dữ liệu

**Metadata** (siêu dữ liệu) là thông tin mô tả một đối tượng dữ liệu, chẳng hạn ảnh, email, sách, trang web hay bảng tính. Siêu dữ liệu không phải nội dung chính mà ta muốn phân tích. Nó cung cấp ngữ cảnh để nhận biết, tìm kiếm và diễn giải nội dung đó.

Ví dụ, các điểm ảnh tạo nên nội dung hình chụp; loại tệp, thời gian chụp, vị trí địa lý và thiết bị chụp là siêu dữ liệu của ảnh. Với email, phần nội dung thư là dữ liệu chính; chủ đề, người gửi, người nhận, thời gian gửi và thời gian thư được giao là siêu dữ liệu.

### 5.2. Ba loại siêu dữ liệu

Ba loại thường dùng được phân biệt theo câu hỏi mà chúng trả lời:

| Loại siêu dữ liệu | Câu hỏi chính | Ví dụ |
|---|---|---|
| **Descriptive metadata** (siêu dữ liệu mô tả) | Đây là dữ liệu gì, nhận ra hoặc tìm lại bằng cách nào? | Tiêu đề, tác giả, ISBN của sách; ID học sinh |
| **Structural metadata** (siêu dữ liệu cấu trúc) | Các phần dữ liệu được tổ chức và liên hệ với nhau ra sao? | Trang được chia thành chương; quan hệ giữa các bảng hoặc vị trí dữ liệu |
| **Administrative metadata** (siêu dữ liệu quản trị) | Tài sản số được tạo, duy trì, kiểm soát hoặc xử lý kỹ thuật thế nào? | Loại tệp, thời điểm tạo/sửa, quyền truy cập |

Tên loại cho biết trọng tâm, nhưng một trường thông tin cụ thể có thể phục vụ nhiều mục đích trong các hệ thống khác nhau. Hãy căn cứ vào câu hỏi mà thông tin đó trả lời.

### 5.3. Nhìn một đối tượng qua siêu dữ liệu

Giả sử một cuốn sách có tiêu đề, tác giả, ISBN, số chương, mục lục, nhà xuất bản và số trang. Tiêu đề, tác giả và ISBN giúp nhận diện cuốn sách; thứ tự chương và mục lục cho biết cấu trúc; thông tin về xuất bản hoặc tệp sách điện tử hỗ trợ quản lý tài sản. Có thể hình dung:

```mermaid
flowchart TD
    A["Đối tượng dữ liệu"] --> B["Mô tả: nhận diện và tìm kiếm"]
    A --> C["Cấu trúc: tổ chức và quan hệ"]
    A --> D["Quản trị: kỹ thuật và kiểm soát"]
```

### 5.4. Các yếu tố siêu dữ liệu thường gặp

Một hồ sơ siêu dữ liệu có thể bao gồm nhiều trường:

- **Loại tệp hoặc tài liệu:** tệp thuộc định dạng hay loại nào?
- **Ngày, giờ và người tạo:** được tạo khi nào, bởi ai; lần sửa đổi cuối diễn ra lúc nào?
- **Người sửa đổi lần cuối:** ai đã thay đổi tài sản và khi nào?
- **Tiêu đề và mô tả:** đối tượng tên gì, chứa nội dung gì?
- **Định vị địa lý:** ảnh hoặc hồ sơ dữ liệu được tạo ở đâu?
- **Thẻ và danh mục:** nên lập chỉ mục và xếp vào nhóm nào?
- **Quyền truy cập:** tập dữ liệu công khai hay cần quyền đặc biệt?

Không phải đối tượng nào cũng có tất cả các trường này. Chẳng hạn, ảnh có thể có vị trí chụp nhưng một bảng tổng hợp không có; tài liệu có thể có số trang và bình luận.

### 5.5. Ví dụ trên nhiều loại tài sản

- **Hình ảnh:** tên tệp, ngày và giờ, vị trí, loại thiết bị, loại tệp.
- **Email:** chủ đề, người gửi, người nhận, thời gian gửi và giao thư. Một số siêu dữ liệu ít hiển thị hơn có thể gồm ID tin nhắn hoặc địa chỉ IP.
- **Bảng tính và tài liệu:** tiêu đề, tác giả, ngày tạo, số trang và bình luận.
- **Trang web:** tiêu đề, mô tả, thẻ và danh mục.
- **Sách và sách nói:** tiêu đề, tác giả, mục lục, thông tin nhà xuất bản; sách nói còn có thể ghi người kể chuyện.

## 6. Giải thích chi tiết

Siêu dữ liệu có ích vì dữ liệu hiếm khi tự giải thích. Một cột có giá trị “1”, “2” và “3” không cho biết đó là mã khu vực, mức độ ưu tiên hay số lần mua. Mô tả trường, cách mã hóa và quan hệ với các trường khác có thể cung cấp ngữ cảnh cần thiết. Khi làm việc với cơ sở dữ liệu, nhà phân tích dựa vào siêu dữ liệu để hiểu nội dung bảng, xác định nơi cần tìm và tránh đưa ra quyết định từ cách hiểu sai.

Ba loại siêu dữ liệu thường phối hợp với nhau. Mô tả giúp tìm đúng đối tượng; cấu trúc cho biết các thành phần kết nối ra sao; quản trị hỗ trợ vận hành và kiểm soát. Ví dụ, trong một thư viện số, tiêu đề sách giúp tra cứu, mục lục cho thấy thứ tự nội dung, còn định dạng tệp và quyền truy cập cho biết cách lưu trữ hoặc sử dụng bản điện tử.

> [!TIP] Mẹo phân loại
> Hỏi thông tin đang giúp nhận diện đối tượng, chỉ ra cách các phần liên kết, hay hỗ trợ quản lý kỹ thuật. Câu trả lời thường lần lượt là mô tả, cấu trúc hoặc quản trị.

Siêu dữ liệu cấu trúc cũng có thể cho biết một mẩu dữ liệu xuất hiện ở đâu và nằm trong bao nhiêu tập hợp. Nếu công ty có nhiều cơ sở dữ liệu ở nhiều phòng ban, bản mô tả vị trí lưu trữ giúp hiểu mẩu dữ liệu được phân bố hoặc liên kết ra sao. Đây là thông tin cấu trúc vì nó nói về vị trí và quan hệ của dữ liệu trong hệ thống.

> [!WARNING] Không suy đoán từ tên trường
> Một ID có thể là khóa dùng trong cơ sở dữ liệu, nhưng khi ID được gán để phân biệt từng học sinh, chức năng của nó là nhận diện hồ sơ dữ liệu. Vì vậy, ID học sinh là ví dụ siêu dữ liệu mô tả trong tình huống này. Hãy phân loại theo vai trò, không chỉ theo việc nó trông giống mã kỹ thuật.

Siêu dữ liệu có giới hạn. Nó có thể thiếu, lỗi thời hoặc không thống nhất giữa các phòng ban. Vị trí trong ảnh có thể không được ghi; tên tác giả có thể nhập theo nhiều cách; quyền truy cập có thể thay đổi nhưng thông tin chưa cập nhật. Do đó, siêu dữ liệu hỗ trợ giải thích và ra quyết định, nhưng người phân tích vẫn cần kiểm tra tính đầy đủ, thời điểm cập nhật và định nghĩa các trường.

## 7. Ví dụ minh họa

Giả sử một trường trung học lưu danh sách học sinh trong cơ sở dữ liệu. Mỗi học sinh có số ID riêng; hệ thống lưu các lớp học, môn học và bảng điểm. Nhân viên cũng cần biết ai được xem dữ liệu.

1. **Phân loại số ID:** ID phân biệt một học sinh với các học sinh khác. Nó giúp nhận diện hồ sơ dữ liệu về sau, nên trong tình huống này là siêu dữ liệu mô tả.
2. **Phân loại thông tin liên kết:** quan hệ cho biết học sinh nào đăng ký lớp nào và bảng điểm thuộc môn học nào. Đây là siêu dữ liệu cấu trúc vì mô tả cách các phần dữ liệu kết nối.
3. **Phân loại quyền:** quy tắc cho biết nhân viên nào được xem hoặc sửa hồ sơ. Đây là siêu dữ liệu quản trị vì liên quan đến kiểm soát tài sản dữ liệu.
4. **Dùng chúng cùng nhau:** ID giúp tìm hồ sơ; quan hệ bảng giúp ghép thông tin lớp và điểm; quyền truy cập giúp sử dụng hồ sơ theo vai trò được cấp. Mỗi loại trả lời một câu hỏi khác nhau.

## 8. Thực hành

Một thư viện lưu sách điện tử. Hãy phân loại từng thông tin sau vào mô tả, cấu trúc hoặc quản trị: (a) tiêu đề và tác giả; (b) thứ tự các chương; (c) định dạng tệp; (d) ISBN; (e) quyền tải xuống; (f) danh sách vị trí lưu bản sách trong các bộ sưu tập. Ghi thêm câu hỏi mà mỗi loại siêu dữ liệu trả lời.

- [ ] Xác định thông tin nào giúp nhận diện cuốn sách.
- [ ] Tìm thông tin mô tả cách nội dung hoặc vị trí được tổ chức.
- [ ] Tìm thông tin phục vụ quản lý kỹ thuật hoặc quyền sử dụng.
- [ ] Giải thích lý do cho ít nhất hai lựa chọn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

(a) Tiêu đề và tác giả: mô tả, vì giúp nhận diện sách. (b) Thứ tự chương: cấu trúc, vì cho biết các phần được sắp xếp thế nào. (c) Định dạng tệp: quản trị, vì là đặc điểm kỹ thuật của tài sản số. (d) ISBN: mô tả, vì là mã nhận diện sách. (e) Quyền tải xuống: quản trị, vì quy định cách truy cập và sử dụng. (f) Các vị trí lưu trong bộ sưu tập: cấu trúc, vì mô tả nơi dữ liệu nằm và quan hệ với các tập hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm siêu dữ liệu với nội dung dữ liệu** — ngày chụp mô tả bức ảnh; nó không phải cảnh vật trong ảnh.
- **Nhầm mô tả với cấu trúc** — ISBN nhận diện sách; mục lục cho biết các phần được sắp xếp ra sao.
- **Nhầm cấu trúc với quản trị** — quan hệ giữa bảng là cấu trúc; định dạng tệp hoặc quyền truy cập thường là quản trị.
- **Cho rằng mọi siêu dữ liệu đều hiển thị** — email có thể có ID tin nhắn hoặc địa chỉ IP bên cạnh chủ đề và người gửi.

## 10. Giải thích bằng lời của bạn

1. Hãy định nghĩa siêu dữ liệu bằng một ví dụ từ ảnh hoặc email.
2. Vì sao siêu dữ liệu được gọi là dữ liệu về dữ liệu?
3. Hãy phân biệt ba loại siêu dữ liệu bằng ba câu hỏi tương ứng.
4. Chọn một tài liệu số bạn thường dùng và nêu những trường siêu dữ liệu có thể giúp tìm, sắp xếp và quản lý tài liệu đó.

## 11. Câu hỏi ôn tập

### Câu 1

Thông tin nào là siêu dữ liệu của một bức ảnh chụp bằng smartphone?

A. Vật thể xuất hiện trong ảnh  
B. Ngày giờ và thiết bị chụp  
C. Màu sắc của cảnh vật  
D. Cảm xúc của người xem ảnh  

**Đáp án:** B. **Giải thích:** Ngày giờ và thiết bị mô tả bối cảnh tạo ra tệp ảnh. Vật thể, màu sắc và cảm xúc liên quan đến nội dung hoặc cách người xem diễn giải, không phải các trường siêu dữ liệu được nêu ở đây.

### Câu 2

Loại siêu dữ liệu nào giúp xác định lại một cuốn sách bằng tiêu đề, tác giả và ISBN?

A. Cấu trúc  
B. Quản trị  
C. Mô tả  
D. Đại diện  

**Đáp án:** C. **Giải thích:** Siêu dữ liệu mô tả giúp nhận diện và tìm lại dữ liệu. Cấu trúc nói về tổ chức, quản trị nói về kiểm soát hoặc đặc điểm kỹ thuật; “đại diện” không thuộc ba loại đang học.

### Câu 3

Thông tin cho biết các trang sách được sắp xếp thành chương thuộc loại nào?

A. Cấu trúc  
B. Mô tả  
C. Quản trị  
D. Đại diện  

**Đáp án:** A. **Giải thích:** Thứ tự trang và chương cho biết cách các phần liên hệ, tổ chức với nhau. Mô tả nhận diện sách; quản trị hỗ trợ kỹ thuật hoặc kiểm soát; “đại diện” không phải một trong ba loại này.

### Câu 4

Một công ty có nhiều cơ sở dữ liệu ở nhiều phòng ban. Thông tin mô tả số lượng vị trí chứa một mẩu dữ liệu nhất định thuộc loại nào?

A. Mô tả  
B. Quản trị  
C. Đại diện  
D. Cấu trúc  

**Đáp án:** D. **Giải thích:** Thông tin về dữ liệu nằm trong một hay nhiều tập hợp nói về vị trí và quan hệ của dữ liệu trong hệ thống, nên thuộc siêu dữ liệu cấu trúc. Mô tả thiên về nhận diện; quản trị thiên về kỹ thuật và kiểm soát; “đại diện” không thuộc ba loại chính.

### Câu 5

Một trường cấp cho mỗi học sinh số ID riêng để phân biệt các em trong cơ sở dữ liệu. (Chọn nhiều.) Những nhận định nào đúng?

A. ID là siêu dữ liệu mô tả vì giúp nhận diện học sinh.  
B. ID là siêu dữ liệu cấu trúc vì mọi mã đều mô tả quan hệ bảng.  
C. ID có thể giúp tìm hồ sơ của một học sinh cụ thể.  
D. ID là siêu dữ liệu đại diện, một trong ba loại chính.  

**Đáp án:** A, C. **Giải thích:** ID trong tình huống này phân biệt hồ sơ dữ liệu và giúp nhận diện hồ sơ. B không đúng vì mã không tự mô tả quan hệ giữa các phần dữ liệu. D không đúng vì ba loại đang học là mô tả, cấu trúc và quản trị.

### Câu 6

Đúng hay sai: Siêu dữ liệu luôn là nội dung chính mà nhà phân tích muốn tìm hiểu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Siêu dữ liệu là thông tin về dữ liệu, chẳng hạn chủ đề email hoặc ngày chụp ảnh. Nội dung chính có thể là phần thư hoặc hình ảnh.

### Câu 7

Hãy nêu một ví dụ siêu dữ liệu quản trị và giải thích nó hỗ trợ việc gì.

**Đáp án:** Loại tệp là ví dụ siêu dữ liệu quản trị; nó cho biết đặc điểm kỹ thuật của tài sản số và hỗ trợ lựa chọn cách mở hoặc xử lý tệp. Quyền truy cập cũng là ví dụ vì cho biết ai có thể xem hay sử dụng dữ liệu.

## 12. Tóm tắt kiến thức

- Siêu dữ liệu là thông tin mô tả dữ liệu, giúp con người hiểu và sử dụng đối tượng dữ liệu.
- Siêu dữ liệu mô tả hỗ trợ nhận diện và tìm lại dữ liệu, như tiêu đề, tác giả hoặc ISBN.
- Siêu dữ liệu cấu trúc cho biết dữ liệu được tổ chức và liên kết thế nào, như mục lục hoặc vị trí trong tập hợp.
- Siêu dữ liệu quản trị hỗ trợ quản lý đặc điểm kỹ thuật và quyền sử dụng, như loại tệp, thời điểm sửa và quyền truy cập.
- Ảnh, email, tài liệu, trang web, sách và sách nói đều có thể mang nhiều trường siêu dữ liệu, kể cả trường ít hiển thị.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Coursera.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu](./04-loi-ich-sieu-du-lieu-va-kho-luu-tru.md) để tìm hiểu cách siêu dữ liệu hỗ trợ công việc phân tích và được quản lý tập trung.
