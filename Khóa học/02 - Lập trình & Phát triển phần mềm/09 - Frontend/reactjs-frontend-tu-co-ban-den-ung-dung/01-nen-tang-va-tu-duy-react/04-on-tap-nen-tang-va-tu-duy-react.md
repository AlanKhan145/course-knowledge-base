---
id: "react--04"
title: "Ôn tập: Nền tảng và tư duy React"
description: "Ôn lại vai trò, cách hoạt động và tư duy khai báo của React để giải thích lựa chọn công cụ cho giao diện web."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "tu-duy-react", "javascript"]
objectives:
  - "Giải thích React là gì và cách React cập nhật giao diện khi dữ liệu thay đổi."
  - "So sánh cách tổ chức cập nhật giao diện bằng JavaScript thuần và React."
  - "Liệt kê lợi ích và giới hạn của React trong ứng dụng có nhiều tương tác."
  - "Vận dụng kiến thức nền tảng để phân tích tình huống giao diện dạng tab."
prerequisites:
  - "Bài trước: Ôn tập JavaScript hiện đại cho React"
assessment: true
---

# Ôn tập: Nền tảng và tư duy React

> [!SUMMARY] Tóm tắt nhanh
> Bài này hệ thống lại React, cách giao diện phản ánh dữ liệu và khác biệt giữa React với JavaScript thuần. Nắm chắc các ý đó giúp bạn chọn cách tổ chức phù hợp trước khi học JSX và state.

## 1. Tổng quan

Module này giới thiệu React như một thư viện JavaScript để xây dựng giao diện người dùng trên web và ứng dụng native. Bạn đã tìm hiểu vì sao giao diện hiện đại cần phản hồi nhanh, cách JavaScript trong trình duyệt cập nhật nội dung mà không tải lại toàn bộ trang, và những khó khăn khi tự quản lý nhiều thay đổi bằng JavaScript thuần.

Bài ôn tập gom các ý thành một bản đồ dễ tra cứu, làm rõ những cặp khái niệm dễ nhầm và kiểm tra khả năng áp dụng. Trọng tâm không phải ghi nhớ khẩu hiệu “React nhanh hơn”, mà là hiểu React giúp tổ chức giao diện thay đổi theo dữ liệu như thế nào. Tốc độ và cảm giác mượt còn phụ thuộc cách xây dựng ứng dụng, dữ liệu, thiết bị và nhiều yếu tố khác.

## 2. Mục tiêu học tập

- [ ] Giải thích React là gì và vai trò của JavaScript chạy trong trình duyệt.
- [ ] So sánh cập nhật giao diện thủ công với cách tiếp cận khai báo của React.
- [ ] Nhận diện các lợi ích và đánh đổi khi ứng dụng có nhiều thành phần, tương tác.
- [ ] Phân tích ví dụ giao diện tab và chọn cách tổ chức phù hợp.

## 3. Kiến thức cần chuẩn bị

Đọc lại [React là gì, cách hoạt động và giá trị trong phát triển giao diện](./01-react-la-gi-cach-hoat-dong-va-gia-tri-trong-phat.md) để nhớ mục tiêu của thư viện. Sau đó xem [React và JavaScript thuần: cấu trúc, cập nhật DOM và khả năng bảo trì](./02-react-va-javascript-thuan-cau-truc-cap-nhat-dom-va.md) để đối chiếu cách cập nhật giao diện. Bài ôn cũng kế thừa kiến thức từ [Ôn tập JavaScript hiện đại cho React](./03-on-tap-javascript-hien-dai-cho-react.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["JavaScript trong trình duyệt"] --> B["Dữ liệu thay đổi"]
B --> C["Giao diện cần cập nhật"]
C --> D["JavaScript thuần: thao tác thủ công"]
C --> E["React: mô hình khai báo"]
D --> F["Nhiều bước cần đồng bộ"]
E --> G["Tổ chức UI theo dữ liệu"]
F --> H["Khó mở rộng và bảo trì"]
G --> I["Ứng dụng tương tác"]
```

JavaScript trong trình duyệt có thể đọc và thay đổi nội dung trang sau khi trang đã tải. Khi dữ liệu đổi, giao diện cần được đồng bộ với dữ liệu đó. Với JavaScript thuần, người viết thường tự gắn sự kiện, tìm phần tử, sửa lớp và tạo nội dung. React cung cấp mô hình khai báo để mô tả giao diện theo trạng thái dữ liệu, nhờ đó giảm việc tự phối hợp nhiều thao tác rời rạc. React không làm cho mọi ứng dụng tự động nhanh hoặc không lỗi; cấu trúc và cách viết vẫn quan trọng.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **React** (thư viện React) | Thư viện JavaScript để xây dựng giao diện người dùng trên web và ứng dụng native. | Dùng React để tạo màn hình có các tab nội dung. |
| **UI** (giao diện người dùng) | Phần người dùng nhìn thấy và tương tác trong ứng dụng. | Nút tab, tiêu đề và danh sách phim. |
| **JavaScript** (ngôn ngữ JavaScript) | Ngôn ngữ chạy trong trình duyệt, có thể xử lý tương tác và thao tác nội dung trang. | Xử lý khi người dùng nhấn một nút. |
| **Vanilla JS** (JavaScript thuần) | JavaScript được dùng trực tiếp, không dựa vào thư viện giao diện như React. | Gắn sự kiện click rồi tự cập nhật phần tử HTML. |
| **Declarative** (khai báo) | Cách mô tả giao diện mong muốn theo dữ liệu hoặc trạng thái, để thư viện xử lý việc cập nhật tương ứng. | Mô tả nội dung tab đang chọn theo giá trị hiện tại. |
| **DOM** (mô hình đối tượng tài liệu) | Cấu trúc các phần tử của trang mà JavaScript có thể đọc và thao tác. | Tìm phần tử danh sách để thay nội dung. |
| **Event** (sự kiện) | Tín hiệu về một tương tác hoặc điều gì xảy ra trong trang. | Sự kiện click phát sinh khi nhấn tab. |
| **CodeSandbox** (môi trường lập trình trực tuyến CodeSandbox) | Môi trường trên trình duyệt để thử nghiệm và chỉnh sửa mã mà không cần cài đặt phần mềm cho ví dụ. | Mở ứng dụng demo tab và sửa mã. |

## 6. Ví dụ minh họa

### Câu khó: phân biệt thao tác và kết quả mong muốn

Ở câu 5, lựa chọn đúng nói rằng JavaScript thuần đòi hỏi nhiều bước thủ công. Hãy xét giao diện tab: khi nhấn một tab, mã có thể phải gỡ lớp `active` khỏi các nút, thêm lớp đó vào nút được chọn, lấy dữ liệu tương ứng, tạo chuỗi HTML rồi gắn vào danh sách. Đó là mô tả các bước phải làm.

Phương án cho rằng JavaScript thuần không thể xây dựng giao diện là sai: nó làm được, nhưng có thể rườm rà khi nhiều phần cần cập nhật. Phương án khẳng định chỉ cần đổi dữ liệu là mọi phần tử tự đồng bộ cũng không mô tả JavaScript thuần nếu chưa có mã điều khiển việc cập nhật.

### Câu khó: nhận diện hành vi khi chọn tab

Ở câu 6, tab “Movies” được chọn thì ứng dụng có thể gửi yêu cầu lấy dữ liệu phim trong nền và cập nhật nội dung mà không tải lại toàn bộ trang. Điều này mô tả khả năng của ứng dụng web tương tác; không có nghĩa React tự cung cấp dữ liệu phim hoặc tự biến mọi điều hướng thành tải tức thì. Yêu cầu dữ liệu và cách xử lý nó vẫn cần được lập trình.

### Câu khó: chọn công cụ theo mức độ phức tạp

Ở câu 7, một ứng dụng có nhiều tab và nội dung thường hợp với cách tổ chức có quy tắc hơn vì mỗi lần thêm tab, giải pháp thủ công có thể đòi hỏi sửa nhiều nơi. Không nên kết luận JavaScript thuần luôn sai: ví dụ nhỏ vẫn có thể dùng cách đó. Điểm cần cân nhắc là số lượng tương tác, mức độ phối hợp giữa các phần và khả năng bảo trì.

## 7. Những lỗi thường gặp

- **React và JavaScript:** React dựa trên JavaScript; đây không phải hai ngôn ngữ đối lập. React cung cấp cách tổ chức giao diện, còn JavaScript là nền tảng để viết hành vi.
- **Có thể làm và dễ bảo trì:** JavaScript thuần có thể tạo giao diện tương tác, nhưng khi ứng dụng phức tạp, nhiều thao tác thủ công làm tăng gánh nặng đồng bộ và bảo trì.
- **Khai báo và mệnh lệnh:** Tư duy khai báo tập trung vào giao diện mong muốn theo dữ liệu. Tư duy thủ công thường nêu từng bước thay đổi phần tử.
- **Cập nhật không tải lại và dữ liệu có sẵn:** Trang không tải lại toàn bộ không đồng nghĩa dữ liệu đã có sẵn. Ứng dụng có thể cần gửi yêu cầu trong nền.
- **Mượt mà và luôn nhanh:** React hỗ trợ xây dựng trải nghiệm phản hồi tốt, nhưng hiệu năng còn phụ thuộc nhiều yếu tố; không nên xem đó là bảo đảm tự động.
- **Ứng dụng web và native:** React được dùng để xây dựng UI web và ứng dụng native; cần phân biệt nền tảng triển khai khi nói về một sản phẩm cụ thể.

## 8. Câu hỏi ôn tập

### Câu 1

React được mô tả phù hợp nhất như thế nào?

A. Một thư viện JavaScript để xây dựng giao diện người dùng trên web và ứng dụng native  
B. Một ngôn ngữ thay thế HTML, CSS và JavaScript trong mọi ứng dụng  
C. Một dịch vụ lưu trữ dữ liệu phim và hình ảnh cho trình duyệt  
D. Một trình duyệt chuyên dùng để chạy các ứng dụng nhiều trang  

**Đáp án:** A. **Giải thích:** React là thư viện JavaScript tập trung vào giao diện người dùng; nó không thay thế toàn bộ các công nghệ web hoặc đóng vai trò dịch vụ lưu trữ.

### Câu 2

Điều gì thường xảy ra trong một ứng dụng React khi dữ liệu đổi?

A. Trình duyệt luôn phải tải lại toàn bộ trang từ máy chủ  
B. Giao diện có thể được cập nhật theo dữ liệu mà không tải lại toàn bộ trang  
C. Mọi dữ liệu cũ trong ứng dụng tự động bị xóa  
D. JavaScript ngừng chạy cho đến khi người dùng tải trang lại  

**Đáp án:** B. **Giải thích:** JavaScript chạy trong trình duyệt có thể cập nhật giao diện sau khi trang đã tải. Không có yêu cầu mặc định phải tải lại toàn bộ trang.

### Câu 3

Chọn những nhận định đúng về JavaScript thuần trong ứng dụng có nhiều tương tác (chọn nhiều).

A. Có thể xử lý sự kiện và thay đổi nội dung giao diện  
B. Không thể tạo giao diện có các tab  
C. Có thể cần nhiều bước cập nhật thủ công  
D. Luôn dễ mở rộng hơn React khi số thành phần tăng  

**Đáp án:** A, C. **Giải thích:** JavaScript thuần làm được giao diện tương tác, nhưng người viết tự quản lý nhiều bước. Nó không mặc nhiên không thể tạo tab hoặc luôn dễ mở rộng.

### Câu 4

Đúng hay sai: JavaScript chạy trong trình duyệt có thể đọc và thao tác nội dung trang sau khi trang đã tải.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** JavaScript trong trình duyệt có thể tương tác với nội dung trang, chẳng hạn phản hồi sự kiện và cập nhật phần tử.

### Câu 5

Điểm nào mô tả đúng cách cập nhật tab trong ví dụ JavaScript thuần?

A. Thay toàn bộ máy chủ mỗi khi người dùng chọn tab  
B. Chờ người dùng tải lại trang rồi trình duyệt tự chọn nội dung  
C. Chỉ đổi màu nền trang và giữ nguyên nội dung danh sách  
D. Gắn sự kiện, đổi lớp đang chọn, lấy nội dung và cập nhật danh sách  

**Đáp án:** D. **Giải thích:** Mã JavaScript thuần trong ví dụ tự phối hợp các bước phản hồi click và cập nhật giao diện. Các phương án khác không mô tả luồng đó.

### Câu 6

Giả sử người dùng nhấn tab “Movies” trong ứng dụng có thể lấy dữ liệu phim ở nền. Kết quả nào phù hợp với trải nghiệm được mô tả?

A. Ứng dụng buộc đóng tab trình duyệt rồi mở một cửa sổ khác  
B. Toàn bộ trang phải tải lại trước khi có thể đổi nội dung  
C. Ứng dụng có thể yêu cầu dữ liệu phim và cập nhật nội dung mà không tải lại toàn trang  
D. React tự tạo dữ liệu phim mà không cần ứng dụng xử lý  

**Đáp án:** C. **Giải thích:** Ứng dụng có thể lấy dữ liệu ở nền rồi cập nhật giao diện. React không tự tạo dữ liệu nghiệp vụ.

### Câu 7

Giả sử nhóm phát triển dự kiến thêm nhiều tab, mỗi tab có danh sách nội dung riêng. Lý do nào ủng hộ việc cân nhắc React?

A. React loại bỏ nhu cầu viết mọi mã JavaScript trong ứng dụng  
B. Mô hình của React giúp tổ chức giao diện phức tạp và mở rộng mã dễ hơn  
C. React bảo đảm mọi yêu cầu dữ liệu luôn hoàn tất tức thì  
D. JavaScript thuần không thể phản hồi sự kiện click  

**Đáp án:** B. **Giải thích:** React cung cấp mô hình tổ chức giao diện, hữu ích khi có nhiều phần cần phối hợp. Nó không xóa bỏ JavaScript, bảo đảm tốc độ tuyệt đối hay giới hạn khả năng của JavaScript thuần.

### Câu 8

Trong ví dụ ứng dụng JavaScript thuần, tệp nào thường chứa phần tử HTML nền tảng?

A. `index.js`  
B. `content.js`  
C. `style.js`  
D. `index.html`  

**Đáp án:** D. **Giải thích:** `index.html` chứa cấu trúc HTML nền tảng; `index.js` điều khiển hành vi, xử lý sự kiện và cập nhật giao diện.

### Câu 9

Trong ví dụ ứng dụng JavaScript thuần, vai trò chính của `index.js` là gì?

A. Điều khiển hành vi, xử lý sự kiện và cập nhật giao diện  
B. Chỉ lưu nội dung tĩnh của mọi trang trong ứng dụng  
C. Cung cấp môi trường trực tuyến để chỉnh sửa dự án  
D. Thay thế trình duyệt và hiển thị HTML  

**Đáp án:** A. **Giải thích:** Mã JavaScript được đặt trong `index.js` để gắn sự kiện và thực hiện cập nhật giao diện theo tương tác.

### Câu 10

Đúng hay sai: Khi thêm tab vào ví dụ JavaScript thuần, có thể phải chỉnh sửa nhiều phần khác nhau của mã.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ví dụ yêu cầu quản lý nút, dữ liệu và nội dung hiển thị; thêm tab có thể kéo theo thay đổi ở nhiều nơi.

### Câu 11

CodeSandbox được dùng làm gì trong các ví dụ thực hành được mô tả?

A. Một thư viện tự động chuyển JavaScript thuần thành React  
B. Môi trường lập trình trực tuyến để thử và sửa mã mà không cần cài đặt phần mềm  
C. Một máy chủ chuyên cung cấp dữ liệu phim cho ứng dụng  
D. Một công cụ chỉ dùng để tải lại trang web  

**Đáp án:** B. **Giải thích:** CodeSandbox là môi trường lập trình trực tuyến thuận tiện để mở demo và chỉnh sửa mã.

### Câu 12

Nêu hai bước cần thực hiện khi người dùng chọn một nút tab trong ví dụ JavaScript thuần.

**Đáp án:** Gỡ lớp `active` khỏi các nút cũ và thêm lớp đó vào nút được chọn; sau đó lấy nội dung tương ứng để cập nhật danh sách. Có thể nêu việc gắn sự kiện click như một bước liên quan.

### Câu 13

Đúng hay sai: Mô hình khai báo của React tập trung mô tả giao diện mong muốn thay vì yêu cầu người viết tự thực hiện mọi thao tác DOM rời rạc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cách tiếp cận khai báo giúp mô tả giao diện theo dữ liệu hoặc trạng thái; thư viện xử lý việc cập nhật tương ứng.

### Câu 14

Vì sao không nên kết luận rằng JavaScript thuần luôn là lựa chọn tệ?

**Đáp án:** JavaScript thuần vẫn có thể xây dựng giao diện và xử lý tương tác. Khó khăn tăng lên khi ứng dụng phức tạp, có nhiều thành phần và phải phối hợp nhiều thay đổi thủ công.

## 9. Tóm tắt kiến thức

- React là thư viện JavaScript để xây dựng giao diện người dùng trên web và ứng dụng native.
- JavaScript chạy trong trình duyệt có thể phản hồi tương tác và thay đổi nội dung trang sau khi tải.
- JavaScript thuần làm được giao diện tương tác nhưng thường đòi hỏi tự quản lý nhiều bước cập nhật.
- React cung cấp mô hình khai báo giúp tổ chức giao diện theo dữ liệu và hỗ trợ khả năng mở rộng.
- Giao diện tab minh họa việc đồng bộ trạng thái nút, dữ liệu và nội dung danh sách.
- Trải nghiệm mượt không phải bảo đảm tự động; cần xem xét cách xây dựng và bối cảnh ứng dụng.

## 10. Bài học tiếp theo

Tiếp tục với [JSX, useState, kết xuất danh sách và tư duy khai báo](../02-khoi-tao-va-cau-truc-ung-dung/01-jsx-usestate-ket-xuat-danh-sach-va-tu-duy-khai-bao.md) để bắt đầu mô tả giao diện React và cập nhật giao diện dựa trên state.
