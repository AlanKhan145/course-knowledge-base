---
id: "react--01"
title: "React là gì, cách hoạt động và giá trị trong phát triển giao diện"
description: "Giải thích React là gì, cách dữ liệu dẫn đến cập nhật giao diện và khi nào React giúp xây dựng ứng dụng web dễ bảo trì hơn."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "giao-dien", "javascript"]
objectives:
  - "Giải thích React là gì và mục tiêu của thư viện trong phát triển giao diện."
  - "Mô tả cách dữ liệu thay đổi dẫn đến giao diện được cập nhật mà không tải lại toàn bộ trang."
  - "So sánh vai trò của React với JavaScript thuần trong ứng dụng có nhiều thành phần."
  - "Vận dụng tư duy giao diện phản ánh dữ liệu để phân tích một tình huống tương tác."
prerequisites:
  - "Khuyến nghị biết Kiến thức HTML và CSS cơ bản; đã làm quen biến, kiểu dữ liệu, điều kiện, vòng lặp, hàm và mảng trong JavaScript."
assessment: true
---

# React là gì, cách hoạt động và giá trị trong phát triển giao diện

> [!SUMMARY] Tóm tắt nhanh
> React giúp tổ chức giao diện thành những phần có thể tái sử dụng và cập nhật theo dữ liệu. Hiểu được mối quan hệ này giúp bạn biết React giải quyết vấn đề gì trước khi học cú pháp và công cụ.

## 1. Tổng quan

Một trang web hiện đại có thể thay đổi nội dung khi người dùng tìm kiếm, chọn tab, thêm sản phẩm vào giỏ hoặc nhận dữ liệu mới. Nếu mỗi thay đổi đều phải tải lại toàn bộ trang, trải nghiệm sẽ bị ngắt quãng. React là thư viện JavaScript hỗ trợ xây dựng giao diện web và ứng dụng native, với mục tiêu tạo UI hiện đại, linh hoạt và hiệu quả. Đây là bài mở đầu của khóa ReactJS: Từ nền tảng đến ứng dụng frontend; các bài sau sẽ đi vào JavaScript hiện đại, JSX, component và cách xây ứng dụng.

## 2. Mục tiêu học tập

- [ ] Giải thích React là gì và mục tiêu của thư viện trong phát triển giao diện.
- [ ] Mô tả cách dữ liệu thay đổi dẫn đến giao diện được cập nhật mà không tải lại toàn bộ trang.
- [ ] So sánh vai trò của React với JavaScript thuần trong ứng dụng có nhiều thành phần.
- [ ] Vận dụng tư duy giao diện phản ánh dữ liệu để phân tích một tình huống tương tác.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Nên biết Kiến thức HTML và CSS cơ bản; đã làm quen biến, kiểu dữ liệu, điều kiện, vòng lặp, hàm và mảng trong JavaScript. Bài vẫn giải thích đủ để bạn đọc độc lập.

Hai điều cần nhớ: HTML mô tả cấu trúc nội dung, còn CSS định dạng cách nội dung hiển thị. JavaScript có thể đọc và thay đổi nội dung trang sau khi trang đã tải.

## 4. Thử đoán trước

1. Khi chọn một tab khác, có nhất thiết phải tải lại toàn bộ trang không?
2. Nếu JavaScript có thể thay đổi nội dung trang, React bổ sung giá trị gì?
3. Khi dữ liệu phim vừa nhận được, phần nào của giao diện cần thay đổi?

## 5. Kiến thức cốt lõi

### 5.1. React là gì?

**React** là thư viện JavaScript dùng để xây dựng giao diện người dùng (UI) cho web và ứng dụng native. Thư viện cung cấp cách tổ chức và kết xuất giao diện dựa trên dữ liệu. React không phải ngôn ngữ lập trình mới: khi viết ứng dụng React, ta vẫn sử dụng JavaScript cùng các công cụ và quy ước của React.

Hãy hình dung một trang gồm thanh điều hướng, danh sách phim, ô tìm kiếm và thẻ phim. Thay vì xem cả trang như một khối duy nhất, ta có thể chia nó thành các phần giao diện có nhiệm vụ rõ ràng. Cách chia này tạo nền tảng để tái sử dụng, cập nhật và mở rộng ứng dụng.

### 5.2. Giao diện phản ánh dữ liệu

Một **giao diện người dùng** là phần mà người dùng nhìn thấy và thao tác. Trong ứng dụng có tương tác, nội dung giao diện thường phụ thuộc vào dữ liệu hiện tại. Ví dụ, danh sách phim đang hiển thị phụ thuộc vào tab được chọn và kết quả tìm kiếm.

Với cách tiếp cận khai báo, lập trình viên mô tả giao diện nên trông như thế nào khi có một trạng thái dữ liệu nhất định. Khi dữ liệu đổi, React kết xuất lại phần giao diện liên quan để phản ánh trạng thái mới. React không nhất thiết xóa và dựng lại toàn bộ trang cho mỗi thay đổi.

### 5.3. Luồng tương tác cơ bản

**DOM** (mô hình đối tượng tài liệu) là cấu trúc biểu diễn nội dung trang mà trình duyệt có thể thao tác. JavaScript chạy trong trình duyệt có thể đọc và thay đổi DOM sau khi trang tải. React sử dụng JavaScript để cập nhật giao diện dựa trên dữ liệu mà ứng dụng đang quản lý.

```mermaid
flowchart LR
A["Người dùng chọn tab"] --> B["Ứng dụng yêu cầu dữ liệu"]
B --> C["Dữ liệu phim cập nhật"]
C --> D["React kết xuất giao diện"]
D --> E["Trình duyệt hiển thị nội dung mới"]
```

Yêu cầu dữ liệu có thể diễn ra trong nền, chẳng hạn ứng dụng gửi yêu cầu tới máy chủ. React không tự cung cấp dữ liệu phim hay tự gọi API; ứng dụng phối hợp với JavaScript hoặc thư viện khác để lấy dữ liệu. Khi dữ liệu đã sẵn sàng, giao diện có thể cập nhật mà không tải lại toàn bộ tài liệu HTML.

### 5.4. Giá trị và giới hạn

| Khía cạnh | JavaScript thuần | React |
|---|---|---|
| Cập nhật giao diện | Lập trình viên tự viết các thao tác DOM | Mô tả giao diện theo dữ liệu và để React quản lý kết xuất |
| Tổ chức mã | Có thể tự xây cấu trúc, quy ước | Khuyến khích chia giao diện thành phần có trách nhiệm rõ |
| Ứng dụng nhiều tương tác | Dễ phát sinh thao tác thủ công rải rác | Có mô hình thống nhất để theo dõi dữ liệu và giao diện |
| Tải lại trang | Có thể cập nhật từng phần hoặc tải lại | Có thể cập nhật giao diện mà không tải lại toàn bộ trang |
| Phạm vi | Ngôn ngữ và API trình duyệt | Thư viện tập trung vào giao diện |

Netflix là ví dụ ứng dụng điển hình được tài liệu khóa học nhắc tới khi nói về trải nghiệm điều hướng mượt mà. Một ứng dụng web dùng React có thể phản hồi nhanh và chuyển cảnh tự nhiên, tạo cảm giác gần với ứng dụng di động. Tuy vậy, React không tự bảo đảm mọi trang đều nhanh hoặc mượt: chất lượng còn tùy cách xây dựng, dữ liệu, mạng, trình duyệt và các lựa chọn triển khai.

## 6. Giải thích chi tiết

### Tại sao tránh tải lại toàn bộ trang?

Nếu người dùng đang xem danh sách phim rồi chọn tab “Movies”, ứng dụng có thể giữ nguyên khung trang, gửi yêu cầu lấy danh sách phù hợp trong nền và chỉ cập nhật vùng danh sách khi dữ liệu đến. Người dùng không phải chờ trang cũ biến mất rồi tải lại toàn bộ nội dung từ máy chủ. Điều đó thường giúp thao tác liền mạch hơn, nhưng dữ liệu vẫn cần được tải qua mạng nếu chưa có sẵn.

> [!TIP] Theo dõi dữ liệu
> Khi phân tích một giao diện tương tác, hãy hỏi: dữ liệu nào thay đổi, vùng nào cần phản ánh thay đổi đó, và người dùng cần thấy trạng thái nào trong lúc chờ?

### React không thay thế JavaScript

JavaScript thuần có thể làm mọi thao tác mà React làm được: lắng nghe sự kiện, gửi yêu cầu dữ liệu và sửa DOM. React không biến việc đó thành điều bất khả thi nếu không có thư viện; nó đưa ra cách tổ chức có hệ thống hơn. Với ứng dụng nhỏ, một vài thao tác trực tiếp có thể dễ hiểu. Khi có nhiều thành phần, trạng thái và tương tác liên kết, việc tự cập nhật DOM ở nhiều nơi trở nên rườm rà, dễ lỗi và khó bảo trì.

**Khả năng bảo trì** là mức độ dễ hiểu, sửa đổi và mở rộng mã mà không làm hỏng những phần khác. Nếu cùng một dữ liệu xuất hiện ở nhiều nơi, lập trình viên cần bảo đảm các nơi đó cập nhật đồng bộ. Mô hình React giúp liên kết dữ liệu với kết quả giao diện, nhưng không loại bỏ nhu cầu đặt tên rõ, chia phần hợp lý và kiểm soát luồng dữ liệu.

> [!WARNING] Không có bảo đảm tự động
> Dùng React không đồng nghĩa ứng dụng tự nhanh, không lỗi hoặc phù hợp mọi quy mô. React là công cụ cho giao diện; kiến trúc, dữ liệu, kiểm thử và cách xử lý tình huống vẫn là trách nhiệm của người phát triển.

Một giới hạn khác là React tập trung vào lớp giao diện. Điều hướng nhiều trang, giao tiếp với API, quản lý trạng thái dùng chung và kiểm thử cần được học thêm. Những nội dung đó có vị trí riêng ở các module tiếp theo, nên bài này chỉ cần nắm mô hình chung: sự kiện làm dữ liệu thay đổi, rồi giao diện phản ánh dữ liệu mới.

## 7. Ví dụ minh họa

Giả sử một trang xem phim có tab “Movies” và “Series”. Khi người dùng nhấp “Movies”, ta muốn danh sách phim hiện ra mà khung tiêu đề và thanh điều hướng vẫn giữ nguyên.

1. **Xác định sự kiện:** người dùng nhấp vào tab “Movies”. Sự kiện cho ứng dụng biết lựa chọn đã thay đổi.
2. **Xác định dữ liệu cần có:** ứng dụng cần danh sách phim. Nếu danh sách chưa có, ứng dụng gửi yêu cầu dữ liệu trong nền.
3. **Cập nhật dữ liệu ứng dụng:** khi kết quả trả về, ứng dụng lưu danh sách phim làm dữ liệu hiện tại. Nếu yêu cầu thất bại, ứng dụng cũng cần có cách thể hiện lỗi; xử lý chi tiết sẽ học ở bài gọi API.
4. **Kết xuất giao diện:** React sử dụng dữ liệu hiện tại để hiển thị các phim và đánh dấu tab đang chọn.
5. **Quan sát kết quả:** vùng danh sách đổi nội dung, còn toàn bộ trang không cần tải lại.

Lý do dùng React ở đây là quan hệ giữa lựa chọn, dữ liệu và giao diện được tổ chức thành một luồng dễ theo dõi. React không tự đoán tab nào được chọn hay tự tìm phim; lập trình viên định nghĩa dữ liệu và giao diện cần hiển thị.

## 8. Thực hành

**Đề bài:** Mô tả cách một danh sách sản phẩm thay đổi khi người dùng chọn bộ lọc “Chỉ còn hàng”. Chưa cần viết mã. Viết 4–6 câu, chỉ rõ sự kiện, dữ liệu, phần giao diện đổi và vai trò của React.

- [ ] Nêu được hành động của người dùng.
- [ ] Nêu dữ liệu nào cần thay đổi hoặc được lọc.
- [ ] Nêu vùng giao diện phản ánh dữ liệu mới.
- [ ] Giải thích được vì sao không nhất thiết tải lại toàn bộ trang.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Người dùng bật bộ lọc “Chỉ còn hàng”. Ứng dụng cập nhật điều kiện lọc và chỉ giữ lại sản phẩm có số lượng khả dụng. React kết xuất danh sách theo dữ liệu đã lọc, đồng thời giao diện có thể giữ nguyên tiêu đề và thanh điều hướng. Ứng dụng không nhất thiết tải lại toàn bộ trang; nếu cần dữ liệu mới từ máy chủ thì yêu cầu có thể chạy trong nền.

</details>

## 9. Những lỗi thường gặp

- **Nhầm React với JavaScript** — JavaScript là ngôn ngữ; React là thư viện JavaScript tập trung vào xây dựng giao diện.
- **Nhầm cập nhật giao diện với tải lại trang** — thay đổi một vùng nội dung không đồng nghĩa nạp lại toàn bộ tài liệu.
- **Nhầm React tự lấy dữ liệu với ứng dụng lấy dữ liệu** — ứng dụng hoặc thư viện khác gửi yêu cầu; React kết xuất giao diện theo dữ liệu.
- **Nhầm dùng React là chắc chắn mượt** — trải nghiệm còn phụ thuộc cách tổ chức mã, dữ liệu, mạng và trình duyệt.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. React là gì, và nó tập trung giải quyết phần nào của ứng dụng?
2. Hãy mô tả bằng lời luồng từ một lần nhấp của người dùng đến giao diện mới.
3. Vì sao JavaScript thuần có thể làm được nhưng ứng dụng phức tạp vẫn hưởng lợi từ React?
4. Nêu một điều React không tự làm thay cho ứng dụng.

## 11. Câu hỏi ôn tập

### Câu 1

React được mô tả chính xác nhất như thế nào?

A. Một thư viện JavaScript để xây dựng giao diện người dùng  
B. Một ngôn ngữ thay thế HTML, CSS và JavaScript  
C. Một máy chủ chuyên lưu dữ liệu cho ứng dụng web  
D. Một trình duyệt có khả năng chạy ứng dụng native  

**Đáp án:** A. **Giải thích:** React là thư viện JavaScript tập trung vào giao diện. Nó không thay thế các ngôn ngữ nền tảng, không phải máy chủ lưu dữ liệu và cũng không phải trình duyệt.

### Câu 2

Khi người dùng chọn tab “Movies”, cách xử lý nào phù hợp với mô hình React?

A. Bắt buộc tải lại toàn bộ trang trước khi đổi nội dung  
B. Cập nhật dữ liệu cần thiết rồi kết xuất giao diện theo dữ liệu đó  
C. Xóa toàn bộ ứng dụng và yêu cầu người dùng mở lại trình duyệt  
D. Đổi màu tab nhưng không thay đổi danh sách nội dung  

**Đáp án:** B. **Giải thích:** Ứng dụng cập nhật dữ liệu cần thiết, rồi React kết xuất giao diện tương ứng. Tải lại toàn trang không bắt buộc; chỉ đổi màu mà không đổi danh sách thì chưa đáp ứng lựa chọn tab.

### Câu 3

Phát biểu nào đúng về JavaScript thuần và React?

A. JavaScript thuần không thể thay đổi DOM sau khi trang tải  
B. React loại bỏ hoàn toàn việc cần viết JavaScript  
C. JavaScript thuần có thể làm được, còn React cung cấp cách tổ chức giao diện theo dữ liệu  
D. React chỉ dùng được khi ứng dụng không có tương tác  

**Đáp án:** C. **Giải thích:** JavaScript có thể thao tác DOM; React cung cấp một mô hình tổ chức và kết xuất nhất quán hơn khi giao diện có nhiều tương tác.

### Câu 4

Điều gì có thể làm trải nghiệm web dùng React có cảm giác mượt và gần ứng dụng di động?

A. Mọi yêu cầu mạng đều biến mất khi dùng React  
B. Trình duyệt không còn phải hiển thị HTML  
C. React tự chọn nội dung đúng mà không cần dữ liệu  
D. Ứng dụng có thể cập nhật giao diện mà không tải lại toàn bộ trang  

**Đáp án:** D. **Giải thích:** Việc giữ khung trang và cập nhật vùng nội dung cần thiết có thể tạo phản hồi liền mạch. React không xóa nhu cầu mạng, HTML hay dữ liệu.

### Câu 5

Những phát biểu nào đúng về vai trò của React? (chọn nhiều)

A. React giúp giao diện phản ánh dữ liệu hiện tại  
B. React tự bảo đảm ứng dụng không bao giờ có lỗi  
C. React có thể dùng để xây dựng giao diện web và ứng dụng native  
D. React tự cung cấp mọi dữ liệu phim mà ứng dụng cần  

**Đáp án:** A, C. **Giải thích:** React hỗ trợ kết xuất giao diện theo dữ liệu và được dùng cho giao diện web lẫn native. Nó không bảo đảm không có lỗi và không tự cung cấp dữ liệu miền nghiệp vụ.

### Câu 6

Đúng hay sai: JavaScript thuần có thể cập nhật giao diện, nhưng khi ứng dụng có nhiều thành phần và tương tác, việc cập nhật thủ công có thể rườm rà và khó bảo trì.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** JavaScript thuần có thể thao tác DOM. Khi số lượng vùng cần đồng bộ tăng, nhiều thao tác thủ công dễ trở nên khó quản lý.

### Câu 7

Vì sao một nhóm phát triển có thể chọn React cho ứng dụng có nhiều khu vực giao diện cùng thay đổi theo dữ liệu?

**Đáp án:** React giúp nhóm tổ chức giao diện theo dữ liệu và cập nhật các vùng cần thiết khi dữ liệu đổi. Cách tổ chức nhất quán có thể giảm thao tác DOM thủ công rải rác, nhờ đó mã dễ theo dõi và mở rộng hơn.

## 12. Tóm tắt kiến thức

- React là thư viện JavaScript tập trung vào xây dựng giao diện người dùng cho web và ứng dụng native.
- Giao diện có thể được mô tả theo dữ liệu; khi dữ liệu thay đổi, React kết xuất giao diện phản ánh trạng thái mới.
- Ứng dụng có thể lấy dữ liệu trong nền và cập nhật vùng cần thiết mà không tải lại toàn bộ trang.
- JavaScript thuần có thể tạo giao diện tương tác, nhưng nhiều thao tác DOM thủ công dễ khó bảo trì khi ứng dụng lớn.
- React hỗ trợ trải nghiệm phản hồi nhanh, nhưng không tự bảo đảm hiệu năng, dữ liệu đúng hay ứng dụng không lỗi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: ReactJS: Từ nền tảng đến ứng dụng frontend
- React, UI và mô hình đối tượng tài liệu (DOM)

## 14. Bài học tiếp theo

[React và JavaScript thuần: cấu trúc, cập nhật DOM và khả năng bảo trì](./02-react-va-javascript-thuan-cau-truc-cap-nhat-dom-va.md) sẽ giúp bạn so sánh cụ thể hơn cách tổ chức mã và cập nhật DOM giữa hai hướng tiếp cận.
