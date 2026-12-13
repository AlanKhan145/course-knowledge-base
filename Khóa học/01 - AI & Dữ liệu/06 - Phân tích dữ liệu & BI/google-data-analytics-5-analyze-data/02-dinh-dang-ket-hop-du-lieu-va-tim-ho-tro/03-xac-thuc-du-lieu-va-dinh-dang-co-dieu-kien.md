---
id: "gda-analyze--10"
title: "Xác thực dữ liệu và định dạng có điều kiện trong bảng tính"
description: "Giải thích cách giới hạn dữ liệu nhập vào, theo dõi trạng thái bằng danh sách và hộp kiểm, đồng thời làm nổi bật thông tin quan trọng bằng màu sắc."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "xac-thuc-du-lieu", "dinh-dang-co-dieu-kien"]
objectives:
  - "Giải thích cách xác thực dữ liệu kiểm soát giá trị được nhập vào bảng tính."
  - "So sánh danh sách thả xuống, hộp kiểm và bảo vệ dữ liệu hoặc công thức."
  - "Vận dụng quy tắc định dạng có điều kiện để làm nổi bật trạng thái và hạn chót."
  - "Phân biệt kiểm soát dữ liệu đầu vào với cách trình bày dữ liệu."
prerequisites:
  - "Chuyển đổi chuỗi thành ngày, số, phần trăm và kết hợp cột trong bảng tính"
assessment: true
---

# Xác thực dữ liệu và định dạng có điều kiện trong bảng tính

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn kiểm soát dữ liệu được nhập và làm nổi bật thông tin cần chú ý trong bảng tính. Hai cách làm này giúp nhóm giảm lỗi, theo dõi tiến độ và đọc bảng nhanh hơn.

## 1. Tổng quan

Một bảng theo dõi công việc có thể được nhiều người cập nhật, vì vậy trạng thái dễ bị nhập thành nhiều cách viết khác nhau. Ngày hạn chót cũng có thể bị gõ thành văn bản hoặc nhập sai. Xác thực dữ liệu giúp đặt giới hạn cho đầu vào; định dạng có điều kiện giúp nhận ra một số giá trị bằng quy tắc hiển thị. Bài này nối tiếp việc chuyển đổi kiểu dữ liệu trong bảng tính và chuẩn bị cho các bài chuyển đổi dữ liệu bằng SQL.

## 2. Mục tiêu học tập

- [ ] Giải thích cách xác thực dữ liệu kiểm soát giá trị được nhập vào bảng tính.
- [ ] So sánh danh sách thả xuống, hộp kiểm và bảo vệ dữ liệu hoặc công thức.
- [ ] Vận dụng quy tắc định dạng có điều kiện để làm nổi bật trạng thái và hạn chót.
- [ ] Phân biệt kiểm soát dữ liệu đầu vào với cách trình bày dữ liệu.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Chuyển đổi chuỗi thành ngày, số, phần trăm và kết hợp cột trong bảng tính](./02-chuyen-doi-chuoi-ngay-so-phan-tram-va-ket-hop-cot.md). Hai ý cần nhớ: định dạng hiển thị không phải lúc nào cũng biến văn bản thành kiểu ngày hoặc số thật; và một cột có quy ước thống nhất sẽ dễ lọc, tính toán, kiểm tra hơn.

## 4. Thử đoán trước

1. Nếu một cột trạng thái nhận dữ liệu tùy ý, vấn đề gì có thể xảy ra khi tổng hợp?
2. Màu ô có tự ngăn người dùng nhập sai ngày không?
3. Khi một công thức quan trọng bị nhiều người sửa, có cách nào giảm nguy cơ hỏng công thức?

## 5. Kiến thức cốt lõi

### 5.1. Xác thực dữ liệu kiểm soát đầu vào

**Data validation** (xác thực dữ liệu) là chức năng đặt quy tắc cho những gì có thể hoặc không thể nhập vào ô. Quy tắc có thể giới hạn giá trị theo kiểu dữ liệu hoặc cung cấp lựa chọn có sẵn. Khi giá trị không hợp lệ được nhập, bảng tính có thể từ chối giá trị đó nếu bật chế độ từ chối đầu vào không hợp lệ.

Xác thực hữu ích khi nhiều người cùng cập nhật biểu mẫu, danh sách công việc hoặc bảng kế hoạch. Nó giảm những lỗi phải làm sạch về sau, nhưng không đảm bảo toàn bộ bảng đúng về ý nghĩa: một ngày hợp lệ vẫn có thể là ngày không phù hợp với nghiệp vụ.

### 5.2. Danh sách thả xuống và hộp kiểm

**Drop-down list** (danh sách thả xuống) cho phép chọn trong tập giá trị định trước. Trong bảng tiến độ nhóm, cột trạng thái có thể dùng ba mục **Not Yet Started** (Chưa bắt đầu), **In Progress** (Đang tiến hành) và **Ready** (Sẵn sàng). Khi mọi người chọn từ cùng một danh sách, dữ liệu nhất quán hơn và ít cần sửa cách viết khác nhau.

**Custom checkbox** (hộp kiểm tùy chỉnh) dùng để ghi nhận trạng thái dạng đánh dấu. Ví dụ, chọn ô trong cột “Đánh giá” để theo dõi việc đã được phê duyệt hay chưa. Có thể gắn hai nhãn “Đã phê duyệt” và “Chưa phê duyệt” cho trạng thái này. Hộp kiểm phù hợp với câu hỏi có hai trạng thái; danh sách thả xuống phù hợp hơn nếu có nhiều lựa chọn.

### 5.3. Bảo vệ cấu trúc và công thức

Bảo vệ dữ liệu có cấu trúc và công thức giúp tránh việc người dùng vô tình thay đổi vùng quan trọng khi làm việc nhóm. Kết hợp bảo vệ vùng với xác thực, trong đó từ chối đầu vào không hợp lệ, có thể giúp công thức tiếp tục hoạt động khi có người nhập sai dữ liệu. Phân quyền sửa vùng phù hợp cũng giảm rủi ro sửa nhầm.

### 5.4. Định dạng có điều kiện làm nổi bật dữ liệu

**Conditional formatting** (định dạng có điều kiện) tự áp dụng kiểu hiển thị khi ô thỏa một quy tắc. Nó có thể làm nổi bật ô trống cần bổ sung, hoặc dùng màu để người đọc nhận ra trạng thái quan trọng trong bảng lịch trình có nhiều công việc.

| Công cụ | Tác dụng chính | Ví dụ |
|---|---|---|
| Xác thực dữ liệu | Hướng dẫn hoặc giới hạn đầu vào | Chọn ngày hợp lệ, chọn trạng thái từ danh sách |
| Định dạng có điều kiện | Làm nổi bật giá trị theo quy tắc | Tô màu trạng thái hoặc hạn chót |
| Bảo vệ vùng | Hạn chế sửa vùng cấu trúc | Giữ công thức không bị ghi đè |

### 5.5. Luồng dùng kết hợp

```mermaid
flowchart LR
A["Đặt quy tắc đầu vào"] --> B["Nhập dữ liệu thống nhất"]
B --> C["Áp dụng quy tắc hiển thị"]
C --> D["Nhận ra việc cần chú ý"]
D --> E["Kiểm tra và cập nhật"]
```

## 6. Giải thích chi tiết

Xác thực dữ liệu và định dạng có điều kiện giải quyết hai vấn đề khác nhau. Xác thực tác động đến thao tác nhập: chẳng hạn chỉ chấp nhận ngày hoặc buộc chọn một trạng thái. Định dạng có điều kiện tác động đến cách nhìn: ô có thể đổi màu khi giá trị khớp điều kiện. Tô màu một ô sai không sửa được giá trị, cũng không ngăn giá trị ấy xuất hiện.

Trong bảng lịch trình, định dạng có điều kiện giúp nổi bật thông tin thiếu. Khi đã xác định ô trống nào cần dữ liệu, màu sắc làm vùng đó dễ thấy để nhóm bổ sung. Với cột trạng thái, có thể đặt quy tắc văn bản chính xác để trạng thái tương ứng hiện màu đỏ, vàng hoặc xanh lá cây.

> [!TIP] Chọn quy tắc rõ
> Dùng cùng một bộ nhãn ở danh sách thả xuống và quy tắc định dạng. Quy tắc “Text is exactly” chỉ khớp chính xác với nội dung được khai báo, nên khác dấu cách hay cách viết cũng có thể khiến màu không xuất hiện.

Một ví dụ khác là cột ngày “Review By This Date” (Đánh giá trước ngày này). Xác thực với tiêu chí Date giúp kiểm tra đầu vào là ngày hợp lệ. Sau đó, quy tắc “Date is after” so sánh ngày trong ô với ngày hôm nay và tô cam các ngày ở phía sau hôm nay. Đây là cách làm nổi bật hạn chót sắp tới để người xem tham khảo.

> [!WARNING] Màu không phải kiểm tra
> Màu sắc không thay thế việc kiểm tra dữ liệu. Quy tắc có thể chưa bao phủ các trường hợp ngoại lệ, và ngày hợp lệ vẫn có thể được nhập nhầm. Hãy rà soát các giá trị và quy tắc khi bảng thay đổi.

Lợi ích thực tế gồm theo dõi tiến độ rõ hơn, bảo vệ bảng tính khỏi hư hỏng khi nhóm lớn cùng làm, và tùy chỉnh bảng theo nhu cầu. Dù vậy, quá nhiều màu làm bảng khó đọc. Chỉ nên dùng màu cho thông tin cần ưu tiên; ghi nhãn dễ hiểu và bảo đảm người dùng biết ý nghĩa của từng trạng thái.

## 7. Ví dụ minh họa

Giả sử nhóm có bảng công việc với các cột “Tên việc”, “Trạng thái” và “Review By This Date”. Mục tiêu là giảm nhập sai, thấy ngay tiến độ và chú ý hạn chót.

1. Chọn các ô cần dùng trong cột Trạng thái và tạo danh sách thả xuống gồm Not Yet Started, In Progress, Ready. Ba lựa chọn dùng thống nhất, lần lượt mang nghĩa Chưa bắt đầu, Đang tiến hành, Sẵn sàng.
2. Chọn cột Trạng thái, mở Format > Conditional formatting. Dùng Select range để xác định các hàng cần áp dụng.
3. Trong “Format cells if...”, chọn “Text is exactly”. Tạo ba quy tắc: Not Yet Started tô đỏ; In Progress tô vàng; Ready tô xanh lá cây. Khi ô khớp chính xác một nhãn, màu tương ứng xuất hiện.
4. Với cột Review By This Date, đặt xác thực dữ liệu có tiêu chí Date. Việc này yêu cầu đầu vào là ngày hợp lệ.
5. Chọn phạm vi ngày, thêm quy tắc “Date is after” ngày hôm nay và chọn màu cam. Các ngày sau hôm nay được tô cam để dễ nhận ra.
6. Kiểm tra thử từng trạng thái, một giá trị không nằm trong danh sách và một ngày. Xác nhận danh sách giới hạn đầu vào, còn các màu phản ánh đúng quy tắc.

## 8. Thực hành

Bạn có bảng theo dõi gồm cột “Công việc”, “Trạng thái”, “Đánh giá” và “Review By This Date”. Hãy thiết kế các quy tắc để nhóm nhập nhất quán và dễ tìm việc cần xem lại.

- [ ] Tạo danh sách trạng thái với Not Yet Started, In Progress, Ready.
- [ ] Chọn cách dùng hộp kiểm hoặc hai nhãn Đã phê duyệt/Chưa phê duyệt cho cột Đánh giá.
- [ ] Mô tả ba quy tắc màu trạng thái theo thứ tự đỏ, vàng, xanh lá cây.
- [ ] Đặt xác thực ngày và quy tắc tô cam cho ngày sau hôm nay.
- [ ] Nêu một việc cần kiểm tra ngoài màu sắc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Danh sách trạng thái gồm đúng ba nhãn nêu trên. Với Đánh giá, hộp kiểm phù hợp nếu nhóm cần đánh dấu hai trạng thái; có thể dùng nhãn Đã phê duyệt và Chưa phê duyệt để người đọc hiểu trạng thái. Quy tắc “Text is exactly” lần lượt tô đỏ Not Yet Started, vàng In Progress và xanh lá cây Ready. Cột ngày dùng tiêu chí Date, sau đó áp dụng “Date is after” ngày hôm nay với màu cam. Cuối cùng, kiểm tra ngày có hợp lý với công việc và các nhãn có được dùng nhất quán hay không, vì màu không xác minh ý nghĩa dữ liệu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm xác thực với định dạng có điều kiện** — xác thực hướng dẫn hoặc giới hạn đầu vào; định dạng chỉ thay đổi cách hiển thị theo quy tắc.
- **Nhầm màu sắc với sửa dữ liệu** — màu làm vấn đề dễ thấy, nhưng không tự bổ sung ô trống hay biến văn bản thành ngày.
- **Nhầm hộp kiểm với danh sách nhiều lựa chọn** — hộp kiểm phù hợp trạng thái hai nhánh; danh sách thả xuống phù hợp tập lựa chọn như ba trạng thái công việc.
- **Nhầm ngày sau hôm nay với ngày trước hoặc đúng hôm nay** — “Date is after” chỉ khớp ngày lớn hơn ngày hôm nay; hãy chọn quy tắc khác nếu muốn bao gồm ngày hôm nay hoặc hạn đã qua.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích xác thực dữ liệu làm gì bằng ví dụ một cột trong bảng tính.
2. Khi nào bạn sẽ chọn hộp kiểm, khi nào chọn danh sách thả xuống?
3. Hãy mô tả cách quy tắc “Text is exactly” phối hợp với nhãn trạng thái.
4. Vì sao màu cam cho ngày sau hôm nay vẫn cần được kiểm tra cùng dữ liệu thật?

## 11. Câu hỏi ôn tập

### Câu 1

Chức năng nào đặt giới hạn cho những gì người dùng có thể nhập vào một ô?

A. Xác thực dữ liệu  
B. Định dạng có điều kiện  
C. Sắp xếp dữ liệu  
D. Bảo vệ trang tính  

**Đáp án:** A. **Giải thích:** Xác thực dữ liệu đặt quy tắc đầu vào. Định dạng có điều kiện chỉ đổi hiển thị; sắp xếp đổi thứ tự; bảo vệ trang tính hạn chế sửa vùng.

### Câu 2

Nhóm muốn mọi người chọn một trong ba trạng thái công việc đã định nghĩa. Công cụ nào phù hợp nhất?

A. Hộp kiểm  
B. Danh sách thả xuống  
C. Tô màu thủ công  
D. Định dạng ngày  

**Đáp án:** B. **Giải thích:** Danh sách thả xuống cung cấp tập lựa chọn định trước. Hộp kiểm phù hợp trạng thái đánh dấu đơn giản; hai cách còn lại không chuẩn hóa lựa chọn.

### Câu 3

Quy tắc màu cần khớp chính xác nhãn Ready. Chọn điều kiện nào?

A. Date is after  
B. Is empty  
C. Text is exactly  
D. Greater than  

**Đáp án:** C. **Giải thích:** “Text is exactly” so khớp chuỗi chính xác. Các lựa chọn khác lần lượt kiểm tra ngày, ô trống hoặc giá trị lớn hơn.

### Câu 4

Với quy tắc trạng thái nêu trong ví dụ, màu nào gắn với In Progress?

A. Đỏ  
B. Cam  
C. Xanh lá cây  
D. Vàng  

**Đáp án:** D. **Giải thích:** In Progress được tô vàng. Đỏ dành cho Not Yet Started; xanh lá cây dành cho Ready; cam dành cho ngày sau hôm nay.

### Câu 5

(chọn nhiều) Những phát biểu nào mô tả đúng lợi ích của xác thực dữ liệu?

A. Giảm cách nhập trạng thái không thống nhất.  
B. Tự xác nhận rằng mọi ngày đều hợp lý về nghiệp vụ.  
C. Có thể giúp theo dõi tiến độ công việc.  
D. Có thể giúp bảo vệ cấu trúc bảng khi làm việc nhóm.  

**Đáp án:** A, C, D. **Giải thích:** Quy tắc đầu vào giảm biến thể không mong muốn, hỗ trợ theo dõi và bảo vệ cấu trúc khi phối hợp. Ngày đúng kiểu vẫn có thể không hợp lý về nghiệp vụ.

### Câu 6

Đúng hay sai: Định dạng có điều kiện tô màu ô sai sẽ tự sửa giá trị sai đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Định dạng có điều kiện chỉ làm nổi bật giá trị theo quy tắc. Người dùng vẫn cần sửa hoặc xác minh dữ liệu.

### Câu 7

Bạn cần kiểm soát cột ngày Review By This Date và làm nổi bật ngày sau hôm nay. Hãy nêu hai bước phù hợp và giải thích vai trò của mỗi bước.

**Đáp án:** Đặt xác thực dữ liệu với tiêu chí Date để giới hạn đầu vào là ngày hợp lệ, rồi dùng định dạng có điều kiện “Date is after” ngày hôm nay với màu cam để làm nổi bật các ngày tương lai. Bước đầu kiểm soát dữ liệu nhập; bước sau giúp người xem nhận ra hạn chót.

## 12. Tóm tắt kiến thức

- Xác thực dữ liệu kiểm soát giá trị được nhập, giảm lỗi và công việc làm sạch.
- Danh sách thả xuống phù hợp tập lựa chọn định trước; hộp kiểm hữu ích cho trạng thái đánh dấu.
- Bảo vệ vùng và công thức giúp tránh sửa nhầm khi nhiều người cùng làm việc.
- Định dạng có điều kiện làm nổi bật ô trống, trạng thái và hạn chót theo quy tắc.
- Màu sắc giúp đọc nhanh nhưng không thay thế việc kiểm tra tính đúng đắn của dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST](./04-chuyen-doi-du-lieu-bang-sql-cast-va-safe-cast.md) để học cách chuyển kiểu dữ liệu trong truy vấn SQL và xử lý an toàn giá trị không chuyển đổi được.
