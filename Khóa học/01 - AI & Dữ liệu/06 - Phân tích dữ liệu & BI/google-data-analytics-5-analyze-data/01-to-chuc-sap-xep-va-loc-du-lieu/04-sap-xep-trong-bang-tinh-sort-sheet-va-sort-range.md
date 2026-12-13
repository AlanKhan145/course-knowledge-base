---
id: "gda-analyze--04"
title: "Sắp xếp trong bảng tính: Sort sheet và Sort range"
description: "Phân biệt và vận dụng Sort sheet với Sort range để sắp xếp dữ liệu mà không làm sai lệch mối liên hệ giữa các cột."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "sap-xep-du-lieu"]
objectives:
  - "Giải thích cách sắp xếp tạo trật tự và hỗ trợ khám phá mẫu trong dữ liệu."
  - "So sánh Sort sheet với Sort range về phạm vi và tác động lên các hàng."
  - "Liệt kê các cách sắp xếp tăng dần, giảm dần và theo màu."
  - "Vận dụng thao tác sắp xếp phù hợp cho bảng dữ liệu phim."
prerequisites:
  - "Sắp xếp, lọc và bảng chéo: khái niệm và lợi ích"
assessment: true
---

# Sắp xếp trong bảng tính: Sort sheet và Sort range

> [!SUMMARY] Tóm tắt nhanh
> Sắp xếp làm dữ liệu dễ đọc và giúp phát hiện mẫu, nhưng chọn sai phạm vi có thể tách các giá trị vốn thuộc cùng một bản ghi. Bài này phân biệt thao tác sắp xếp cả bảng với sắp xếp một phạm vi.

## 1. Tổng quan

Trong bảng tính, mỗi hàng thường mô tả một đối tượng, còn mỗi cột mô tả một thuộc tính của đối tượng đó. Chẳng hạn, một hàng phim có thể chứa tên phim ở cột A và ngày phát hành ở cột B. Khi sắp xếp theo một cột, điều quan trọng là các giá trị cùng hàng có tiếp tục đi cùng nhau hay không. Bài này tập trung vào hai lệnh trong menu Data: Sort sheet và Sort range. Đây là bước thực hành tiếp theo sau khi đã hiểu khái niệm và lợi ích của sắp xếp, lọc và bảng chéo.

## 2. Mục tiêu học tập

- [ ] Giải thích cách sắp xếp tạo trật tự và hỗ trợ khám phá mẫu trong dữ liệu.
- [ ] So sánh Sort sheet với Sort range về phạm vi và tác động lên các hàng.
- [ ] Liệt kê các cách sắp xếp tăng dần, giảm dần và theo màu.
- [ ] Vận dụng thao tác sắp xếp phù hợp cho bảng dữ liệu phim.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Sắp xếp, lọc và bảng chéo: khái niệm và lợi ích](./03-sap-xep-loc-va-bang-cheo-khai-niem.md). Hãy nhớ rằng một bảng có cấu trúc gồm các hàng bản ghi và các cột trường; các ô trên cùng một hàng thường cùng mô tả một đối tượng. Khi sắp xếp, cần biết mình muốn thay đổi thứ tự của những gì và bảo toàn những mối liên hệ nào.

## 4. Thử đoán trước

1. Nếu sắp xếp ngày phát hành của phim từ cũ đến mới, tên phim có nên di chuyển cùng ngày không?
2. Nếu chỉ sắp xếp riêng cột tên phim, điều gì có thể xảy ra với ngày phát hành nằm bên cạnh?
3. Khi nào bạn muốn xem phim mới nhất trước?

## 5. Kiến thức cốt lõi

### 5.1. Sắp xếp tạo trật tự để đọc dữ liệu

**Sort** (sắp xếp) là tổ chức lại thứ tự các giá trị theo một tiêu chí. Có thể xếp chữ cái từ A đến Z, số từ nhỏ đến lớn, hoặc ngày từ cũ đến mới. Một số bảng tính còn cho phép sắp xếp dựa trên màu ô đã tô.

Thứ tự nhất quán giúp quan sát dữ liệu dễ hơn. Bạn có thể nhận ra giá trị cao thấp, xem mục nào đứng đầu hoặc tìm những nhóm có đặc điểm tương tự. Sắp xếp cũng có thể gợi ý mẫu và mối quan hệ ẩn để tiếp tục kiểm tra. Nó cải thiện khả năng phân tích, đồng thời giúp người làm việc với dữ liệu tự tin và sáng tạo hơn khi đặt câu hỏi.

### 5.2. Sort sheet sắp xếp cả bảng

**Sort sheet** (sắp xếp cả trang tính/bảng) thay đổi thứ tự các hàng dựa trên một cột. Các giá trị trong cùng hàng di chuyển cùng nhau, nên mối quan hệ giữa các cột được giữ nguyên.

Ví dụ, chọn cột B có tên “Release Date”, sau đó vào Data > Sort sheet > Sort sheet by column B (A to Z). Hàng phim được xếp theo ngày phát hành từ cũ đến mới; tên phim ở cột A vẫn đi cùng ngày tương ứng. Chọn Z to A thì ngày mới hơn được đưa lên trước.

### 5.3. Sort range chỉ tác động lên phạm vi chọn

**Sort range** (sắp xếp phạm vi) sắp xếp các ô trong phạm vi được chọn. Nếu phạm vi chỉ gồm một cột, các giá trị trong cột đó đổi thứ tự riêng, còn dữ liệu ở các cột không được chọn không đi theo. Kết quả có thể làm các giá trị trên cùng hàng không còn thuộc cùng bản ghi.

Ví dụ, chọn cột A “Movie Title”, rồi vào Data > Sort range > Sort range by column A (A to Z). Tiêu đề phim được xếp chữ cái, nhưng ngày phát hành ở cột B đứng yên. Cột A khi đó không còn khớp với cột B ban đầu.

### 5.4. So sánh hai lệnh

| Thao tác | Phạm vi thay đổi | Các giá trị cùng hàng | Dùng khi |
|---|---|---|---|
| Sort sheet | Toàn bộ bảng theo một cột | Di chuyển cùng nhau, giữ quan hệ | Sắp xếp bản ghi theo ngày, tên hoặc số |
| Sort range | Chỉ phạm vi đã chọn | Dữ liệu ngoài phạm vi không đi theo | Cần sắp xếp độc lập một vùng, khi không cần giữ liên kết với cột khác |

Luồng quyết định:

```mermaid
flowchart TD
    A["Chọn tiêu chí sắp xếp"] --> B["Các cột cùng hàng có liên quan không"]
    B --> C["Có: chọn Sort sheet"]
    B --> D["Không: cân nhắc Sort range"]
    C --> E["Kiểm tra thứ tự và hàng dữ liệu"]
    D --> F["Kiểm tra phạm vi bị thay đổi"]
```

### 5.5. Tăng dần, giảm dần và sắp xếp theo màu

Với chữ, A to Z thường xếp theo thứ tự chữ cái; với ngày, thứ tự này biểu hiện ngày cũ đến mới. Z to A đảo chiều: chữ từ cuối về đầu hoặc ngày mới đến cũ. Với số, tăng dần thường là thấp đến cao và giảm dần là cao đến thấp. Nếu bảng tính hỗ trợ, màu sắc của ô cũng có thể làm tiêu chí sắp xếp, chẳng hạn gom các ô cùng màu gần nhau. Hãy xem trước dữ liệu và kiểm tra kết quả theo đúng loại giá trị.

## 6. Giải thích chi tiết

Điểm mấu chốt không phải là tên cột mà là đơn vị dữ liệu cần di chuyển. Nếu mỗi hàng là một bộ thông tin liên quan, hãy để toàn bộ hàng đi cùng nhau. Sort sheet phù hợp với trường hợp này: đổi thứ tự bản ghi nhưng không đổi mối ghép giữa các trường. Sort range có tác động hẹp hơn. Nếu chỉ chọn một cột trong bảng có nhiều cột liên quan, những giá trị còn lại không tự động được ghép lại theo thứ tự mới.

> [!TIP] Chọn phạm vi
> Trước khi bấm sắp xếp, tự hỏi: “Tôi muốn đổi thứ tự bản ghi hay chỉ đổi thứ tự danh sách ô độc lập?” Nếu câu trả lời là bản ghi, hãy sắp xếp cả bảng.

Một số bảng tính có thể nhận diện vùng dữ liệu liền kề hoặc cung cấp hộp thoại cho phép mở rộng vùng chọn. Tuy vậy, đừng dựa vào phỏng đoán của giao diện. Kiểm tra phạm vi hiển thị và xem thử vài hàng sau khi thao tác. Với bảng có tiêu đề, đảm bảo hàng tiêu đề không bị trộn vào dữ liệu.

> [!WARNING] Tránh lệch bản ghi
> Sắp xếp riêng một cột tên phim trong khi để nguyên cột ngày phát hành sẽ ghép sai tên với ngày. Nếu điều này xảy ra, hoàn tác ngay nếu có thể; nếu tiếp tục chỉnh sửa, hãy khôi phục từ bản sao hoặc lịch sử phiên bản.

Sắp xếp không tự chứng minh quan hệ nhân quả hay ý nghĩa của một mẫu. Nó chỉ sắp xếp dữ liệu theo tiêu chí đã chọn. Một bảng được xếp theo ngày có thể giúp nhìn xu hướng, nhưng vẫn cần câu hỏi phân tích và kiểm tra dữ liệu phù hợp.

> [!NOTE] Tên lệnh
> Trong giao diện nêu ở đây, các đường dẫn là Data > Sort sheet và Data > Sort range. Tên và vị trí lệnh có thể khác nhẹ theo ứng dụng hoặc phiên bản.

## 7. Ví dụ minh họa

Giả sử bảng có dữ liệu:

| Movie Title | Release Date |
|---|---|
| Mây Trắng | 2022-08-10 |
| Bến Cũ | 2019-03-21 |
| Ngày Mới | 2021-11-05 |

**Mục tiêu:** xếp phim theo ngày phát hành từ cũ đến mới.

1. Chọn cột B “Release Date” bằng cách nhấp vào tiêu đề cột B.
2. Mở Data > Sort sheet > Sort sheet by column B (A to Z).
3. Kiểm tra kết quả: Bến Cũ (2019-03-21), Ngày Mới (2021-11-05), Mây Trắng (2022-08-10).
4. Xác nhận tên phim vẫn nằm trên cùng hàng với ngày phát hành của nó.

Đây là kết quả đúng vì ta muốn xếp các bản ghi phim. Nếu chọn riêng cột A rồi dùng Sort range A to Z, tên phim có thể thành Bến Cũ, Mây Trắng, Ngày Mới trong khi ngày vẫn ở thứ tự ban đầu 2022, 2019, 2021. Khi ấy các cặp tên-ngày bị sai. Chỉ dùng cách thứ hai nếu phạm vi thật sự là danh sách độc lập, không liên kết với dữ liệu bên cạnh.

## 8. Thực hành

Bảng có ba cột:

| Movie Title | Release Date | Genre |
|---|---|---|
| Mây Trắng | 2022-08-10 | Chính kịch |
| Bến Cũ | 2019-03-21 | Tâm lý |
| Ngày Mới | 2021-11-05 | Hài |

**Đề bài:** Bạn cần đưa phim mới phát hành lên đầu, đồng thời giữ đúng tên, ngày và thể loại của từng phim.

- [ ] Chọn lệnh phù hợp: Sort sheet hay Sort range.
- [ ] Xác định cột tiêu chí và chiều sắp xếp.
- [ ] Nêu thứ tự phim sau khi sắp xếp.
- [ ] Giải thích vì sao hai cột còn lại phải di chuyển cùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng Sort sheet theo cột Release Date theo chiều giảm dần (Z to A). Thứ tự là Mây Trắng (2022-08-10), Ngày Mới (2021-11-05), Bến Cũ (2019-03-21). Tên phim và thể loại phải di chuyển cùng ngày vì chúng là các thuộc tính của cùng một bản ghi phim.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Sort sheet với Sort range** — Sort sheet sắp xếp cả bảng theo một cột; Sort range chỉ thay đổi vùng đã chọn.
- **Nhầm xếp cột với xếp bản ghi** — Nếu hàng có nhiều trường liên quan, cần giữ chúng di chuyển cùng nhau.
- **Nhầm A to Z luôn là chữ cái** — Với ngày, A to Z có thể biểu hiện cũ đến mới; hãy hiểu theo kiểu dữ liệu.
- **Quên kiểm tra tiêu đề và kết quả** — Xác nhận tiêu đề không bị xếp lẫn và một vài bản ghi vẫn ghép đúng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau:

1. Sắp xếp giúp việc phân tích dữ liệu như thế nào?
2. Sort sheet làm gì với các giá trị cùng hàng?
3. Vì sao Sort range có thể làm sai cặp tên phim và ngày phát hành?
4. Khi nào bạn chọn chiều A to Z, khi nào chọn Z to A?

## 11. Câu hỏi ôn tập

### Câu 1

Bạn muốn sắp xếp phim theo ngày phát hành và giữ tên phim đi cùng ngày. Nên chọn cách nào?

A. Sort sheet theo cột ngày  
B. Sort range chỉ trên cột ngày  
C. Xóa cột tên trước khi sắp xếp  
D. Sắp xếp từng ô theo cách thủ công  

**Đáp án:** A. **Giải thích:** Sort sheet đổi thứ tự cả hàng theo cột ngày. B chỉ đổi riêng phạm vi ngày; C làm mất dữ liệu cần thiết; D dễ tạo sai lệch và không cần thiết.

### Câu 2

Bạn dùng Sort range chỉ trên cột Movie Title. Điều gì có khả năng xảy ra?

A. Toàn bộ hàng được xếp cùng tiêu đề  
B. Cột ngày cũng tự động đổi thứ tự  
C. Tên phim đổi vị trí nhưng ngày ở cột không chọn có thể đứng yên  
D. Bảng tự tạo một bản sao an toàn  

**Đáp án:** C. **Giải thích:** Sort range chỉ sắp xếp vùng đã chọn, nên cột ngoài vùng có thể không đi theo. A và B mô tả việc giữ hàng; D không phải tác dụng của lệnh.

### Câu 3

Trong bảng tính, sắp xếp ngày từ cũ đến mới thường tương ứng với lựa chọn nào?

A. Z to A  
B. A to Z  
C. Sắp xếp theo màu  
D. Không thể sắp xếp ngày  

**Đáp án:** B. **Giải thích:** A to Z là chiều tăng dần; với ngày, đó thường là từ ngày cũ đến ngày mới. A đảo chiều, C dùng màu, D sai vì ngày có thể được sắp xếp.

### Câu 4

Ý nghĩa chính của Sort sheet là gì?

A. Chỉ xếp lại một cột, để các cột khác đứng yên  
B. Xóa các hàng trùng lặp  
C. Chuyển ngày thành văn bản  
D. Sắp xếp toàn bộ bảng theo một cột và giữ các giá trị cùng hàng  

**Đáp án:** D. **Giải thích:** Sort sheet di chuyển hàng theo tiêu chí cột, giữ mối quan hệ giữa các trường. A là rủi ro của việc chỉ chọn một cột bằng Sort range; B và C là thao tác khác.

### Câu 5

Bạn cần sắp xếp một danh sách mã độc lập trong một vùng riêng, không liên kết với dữ liệu ở cột khác. (Chọn nhiều)

A. Có thể chọn Sort range cho vùng danh sách  
B. Bắt buộc phải sắp xếp toàn bộ trang tính  
C. Cần xác nhận vùng chọn chỉ chứa dữ liệu muốn đổi thứ tự  
D. Dùng Sort range sẽ luôn xáo trộn mọi cột trong bảng  

**Đáp án:** A, C. **Giải thích:** Sort range phù hợp với phạm vi độc lập, nhưng cần kiểm tra vùng được chọn. B không bắt buộc; D sai vì thao tác chỉ tác động phạm vi chọn.

### Câu 6

Sort sheet giữ các giá trị cùng một hàng đi với nhau khi sắp xếp theo một cột.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sort sheet sắp xếp cả bảng theo cột được chọn nên các giá trị của bản ghi di chuyển cùng hàng.

### Câu 7

Nêu một tình huống nên dùng Sort range và một rủi ro cần kiểm tra.

**Đáp án:** Có thể dùng Sort range để sắp xếp một danh sách độc lập không cần giữ liên kết với cột khác. Nếu vùng chọn chỉ gồm một cột trong bảng nhiều trường, các giá trị ở cột không chọn có thể không đi theo và làm sai mối ghép.

## 12. Tóm tắt kiến thức

- Sắp xếp tạo trật tự, hỗ trợ đọc dữ liệu và tìm mẫu để phân tích tiếp.
- Sort sheet sắp xếp cả bảng theo một cột; các giá trị trên cùng hàng vẫn đi cùng nhau.
- Sort range chỉ sắp xếp phạm vi được chọn; dữ liệu ngoài phạm vi có thể không đi theo.
- A to Z thường là tăng dần; Z to A thường là giảm dần, cần diễn giải theo kiểu dữ liệu.
- Trước và sau thao tác, kiểm tra tiêu đề, phạm vi và các cặp giá trị có liên quan.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Hàm SORT và sắp xếp theo nhiều điều kiện](./05-ham-sort-va-sap-xep-nhieu-dieu-kien.md) để tìm hiểu cách tạo thứ tự bằng công thức và kết hợp nhiều tiêu chí.
