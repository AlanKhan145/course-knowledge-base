---
id: "react--02"
title: "React và JavaScript thuần: cấu trúc, cập nhật DOM và khả năng bảo trì"
description: "So sánh cách JavaScript thuần và React xây dựng giao diện tương tác, từ cấu trúc mã đến cập nhật DOM và bảo trì."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "javascript", "dom"]
objectives:
  - "Giải thích những khó khăn thường gặp khi xây dựng giao diện phức tạp bằng JavaScript thuần."
  - "So sánh cách JavaScript thuần và React quản lý trạng thái giao diện và cập nhật DOM."
  - "Mô tả cấu trúc và luồng xử lý của ứng dụng tab JavaScript thuần."
  - "Vận dụng tiêu chí cấu trúc và khả năng bảo trì để chọn cách triển khai phù hợp."
prerequisites:
  - "React là gì, cách hoạt động và giá trị trong phát triển giao diện"
assessment: true
---

# React và JavaScript thuần: cấu trúc, cập nhật DOM và khả năng bảo trì
> [!SUMMARY] Tóm tắt nhanh
> Bài này đối chiếu cách xây dựng cùng một giao diện tab bằng JavaScript thuần và React. Qua đó, bạn thấy rõ việc mô tả giao diện theo trạng thái giúp giảm các bước cập nhật thủ công và hỗ trợ bảo trì khi ứng dụng lớn lên.

## 1. Tổng quan
JavaScript thuần, hay vanilla JavaScript, là JavaScript được dùng trực tiếp mà không dựa vào thư viện giao diện như React. Với một trang nhỏ, cách này có thể gọn và đủ dùng. Khi giao diện có nhiều tương tác, lập trình viên phải tự nối sự kiện, dữ liệu và các thay đổi trên DOM; chỉ cần bỏ sót một bước, giao diện có thể không còn khớp với dữ liệu. React đưa ra cách tư duy khai báo: xác định giao diện cần có dựa trên trạng thái hiện tại. Bài này nối tiếp phần giới thiệu React và chuẩn bị cho bài ôn tập JavaScript hiện đại, chưa đi sâu vào JSX hay hook.

## 2. Mục tiêu học tập
- [ ] Giải thích những khó khăn thường gặp khi xây dựng giao diện phức tạp bằng JavaScript thuần.
- [ ] So sánh cách JavaScript thuần và React quản lý trạng thái giao diện và cập nhật DOM.
- [ ] Mô tả cấu trúc và luồng xử lý của ứng dụng tab JavaScript thuần.
- [ ] Vận dụng tiêu chí cấu trúc và khả năng bảo trì để chọn cách triển khai phù hợp.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [React là gì, cách hoạt động và giá trị trong phát triển giao diện](./01-react-la-gi-cach-hoat-dong-va-gia-tri-trong-phat.md). Hai khái niệm cần nhớ là DOM, tức mô hình các phần tử HTML mà trình duyệt hiển thị, và trạng thái, tức dữ liệu quyết định giao diện đang ở tình huống nào. Bài vẫn giải thích lại đủ để bạn học độc lập.

## 4. Thử đoán trước
1. Nếu nhấn một tab, những phần nào của giao diện cần thay đổi?
2. Vì sao thêm một tab mới có thể buộc người viết JavaScript thuần sửa ở nhiều nơi?
3. React có nghĩa là trình duyệt không còn dùng DOM hay không?

## 5. Kiến thức cốt lõi

### 5.1. JavaScript thuần và điểm khó khi ứng dụng lớn
JavaScript thuần không phải lúc nào cũng là lựa chọn tốt nhất. Một trang tĩnh hoặc tương tác đơn giản thường không cần thêm thư viện. Nhưng ứng dụng phức tạp đòi hỏi nhiều bước thủ công: tìm phần tử, đăng ký sự kiện, quyết định dữ liệu cần hiển thị, thay đổi nội dung và điều chỉnh trạng thái trực quan như tab đang được chọn.

Các bước này tạo ra nhiều chỗ phải giữ đồng bộ. Ví dụ, nội dung có thể chuyển sang tab “Tin tức” trong khi lớp `active` vẫn còn trên tab “Tổng quan”. Đây không phải giới hạn của bản thân JavaScript; đó là gánh nặng quản lý cập nhật mà người viết tự chịu khi cách tổ chức chưa kiểm soát tốt.

### 5.2. Cách React thay đổi cách nghĩ
React khuyến khích **declarative** (khai báo): mô tả giao diện nên trông thế nào với dữ liệu hiện tại, thay vì tự ra lệnh từng thao tác DOM. Nếu trạng thái cho biết tab “Tin tức” đang được chọn, giao diện được tạo từ trạng thái đó sẽ đánh dấu đúng nút và hiển thị đúng nội dung.

Điều này giúp mã dễ mở rộng hơn trong giao diện phức tạp, nhưng không làm mọi ứng dụng tự động tối ưu hay không có lỗi. React vẫn dùng DOM của trình duyệt; thư viện giúp tổ chức việc cập nhật. Cách viết hiệu quả đến từ việc giữ dữ liệu và giao diện có quan hệ rõ ràng, cùng cấu trúc phù hợp.

### 5.3. So sánh cấu trúc và cập nhật
| Khía cạnh | JavaScript thuần | React |
|---|---|---|
| Tệp thường gặp trong demo | `index.html` chứa cấu trúc; `index.js` điều khiển | Thành phần giao diện và logic thường được tổ chức quanh component |
| Khi người dùng nhấn tab | Xử lý sự kiện rồi cập nhật lớp, dữ liệu, nội dung DOM | Cập nhật trạng thái; giao diện được kết xuất theo trạng thái |
| Thêm tab | Có thể phải sửa nút, dữ liệu, ánh xạ và xử lý | Có thể bổ sung dữ liệu để component kết xuất danh sách, tùy thiết kế |
| Mức kiểm soát | Tường minh, trực tiếp | Khai báo, có quy ước của thư viện |
| Phù hợp | Trang nhỏ hoặc thao tác DOM đơn giản | Giao diện nhiều trạng thái và tương tác cần tổ chức lâu dài |

### 5.4. Luồng xử lý của demo tab
Hai demo có giao diện giống nhau: gồm các tab, nhấn tab nào thì nội dung tương ứng hiện ra. Một bản viết bằng React, bản còn lại bằng JavaScript thuần. Tài liệu khóa học mô tả chúng được xây dựng trong CodeSandbox, môi trường lập trình trực tuyến có thể dùng để thử nhanh mà không cần cài phần mềm. Người học có thể mở bằng trình duyệt, tương tác và sửa mã. Nếu bản JavaScript thuần không hiện nội dung, thao tác làm mới giao diện có thể giúp hiển thị lại.

Trong bản thuần, `index.html` cung cấp các phần tử HTML nền tảng; `index.js` gắn hành vi. Khi nhấn nút, mã xóa lớp `active` khỏi mọi nút, thêm lớp này vào nút vừa chọn, lấy nội dung tương ứng từ mảng `content` lồng nhau, tạo chuỗi HTML có các thẻ `<li>` rồi gắn chuỗi vào `<ul>` bên dưới tab.

```mermaid
flowchart TD
 A["Nhấn nút tab"] --> B["Cập nhật lớp active"]
 B --> C["Đọc nội dung theo tab"]
 C --> D["Tạo danh sách HTML"]
 D --> E["Gắn nội dung vào ul"]
```

### 5.5. Khả năng bảo trì
Ví dụ tab nhìn đơn giản nhưng vẫn cần nhiều dòng mã và nhiều bước theo đúng thứ tự. Quên xóa lớp cũ, chọn sai vị trí trong mảng lồng nhau hoặc gắn nội dung nhầm `<ul>` đều có thể gây lỗi. Khi thêm tab mới, có thể phải chỉnh nhiều phần khác nhau. React có thể gom cách hiển thị và dữ liệu vào cấu trúc có thể tái sử dụng, nhưng chất lượng bảo trì vẫn phụ thuộc vào cách thiết kế component và dữ liệu.

## 6. Giải thích chi tiết
Hãy xem cập nhật giao diện như việc giữ ba điều khớp nhau: tab được chọn, lớp đánh dấu và danh sách nội dung. Với JavaScript thuần, mỗi lần tương tác, mã thường phải chủ động cập nhật từng điều. Khi số trạng thái tăng lên, số mối liên hệ cần nhớ cũng tăng. Một lỗi ở bất kỳ bước nào có thể tạo ra giao diện mâu thuẫn.

React chuyển trọng tâm sang trạng thái. Người viết cập nhật dữ liệu biểu diễn tab đang chọn; React kết xuất lại phần giao diện liên quan để phản ánh dữ liệu đó. Bạn không cần tự viết từng thao tác thêm hoặc xóa lớp cho ví dụ cơ bản, dù vẫn cần hiểu DOM để gỡ lỗi và làm việc với nền tảng web.

> [!TIP] Theo dõi một trạng thái
> Khi xem một giao diện tương tác, hãy hỏi: dữ liệu nào quyết định nó đang ở trạng thái này? Nếu trả lời được câu đó, bạn dễ tìm ra nơi cần cập nhật và nơi cần kết xuất.

> [!WARNING] Đừng khái quát quá mức
> Không phải dự án nào cũng cần React. Với trang ít tương tác, JavaScript thuần có thể ít cấu hình và dễ đọc hơn. Khi nhiều phần giao diện cùng phụ thuộc vào trạng thái, lợi ích tổ chức của React thường rõ hơn.

> [!NOTE] Giới hạn của demo
> So sánh tab giúp thấy khác biệt trong cấu trúc, không chứng minh một cách tiếp cận luôn nhanh hơn. Hiệu năng phụ thuộc cách triển khai, dữ liệu, trình duyệt và nhiều yếu tố khác.

## 7. Ví dụ minh họa
Giả sử một trang có ba tab “Tổng quan”, “Bình luận” và “Tài liệu”. Mỗi tab hiển thị một danh sách.

1. **Tổ chức HTML:** tạo các nút tab và vùng `<ul>` dành cho nội dung. Trong JavaScript thuần, đây là phần nền tảng trong `index.html`.
2. **Tổ chức dữ liệu:** đặt danh sách theo từng tab trong mảng, chẳng hạn mỗi vị trí ứng với một tab. Nếu dùng mảng lồng nhau, cần giữ đúng quan hệ giữa chỉ số nút và chỉ số nội dung.
3. **Gắn sự kiện:** mỗi nút nhận sự kiện `click`. Khi nhấn “Bình luận”, mã xác định tab đó được chọn.
4. **Đồng bộ giao diện:** xóa `active` khỏi các nút, thêm vào nút “Bình luận”, tạo các `<li>` từ danh sách tương ứng rồi gắn vào `<ul>`.
5. **Xem xét bảo trì:** thêm tab “Câu hỏi” có thể cần thêm nút, thêm danh sách, kiểm tra chỉ số và bảo đảm sự kiện cập nhật đúng vùng. Nếu các quan hệ được biểu diễn bằng dữ liệu và component trong React, có thể giảm việc sửa lặp, tùy cách thiết kế.

Lý do cần nhìn cả năm bước là giao diện không chỉ là nội dung. Trạng thái chọn tab, kiểu đánh dấu và dữ liệu hiển thị phải nhất quán.

## 8. Thực hành
Tự phác thảo cách làm ứng dụng tab “Món ăn”, “Đồ uống” bằng JavaScript thuần. Không cần chạy mã; hãy ghi ra cấu trúc và thứ tự xử lý.

- [ ] Nêu vai trò của `index.html` và `index.js`.
- [ ] Liệt kê dữ liệu cần lưu cho hai tab.
- [ ] Mô tả việc xử lý khi nhấn một tab, bao gồm lớp `active` và nội dung `<ul>`.
- [ ] Ghi hai chỗ có thể phải sửa khi thêm tab thứ ba.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

`index.html` chứa hai nút và vùng danh sách; `index.js` chứa mảng dữ liệu và xử lý sự kiện. Khi nhấn nút, xác định tab, bỏ `active` khỏi các nút, thêm `active` cho nút đó, lấy danh sách tương ứng, tạo các `<li>` và gắn vào `<ul>`. Khi thêm tab thứ ba, cần thêm nút cùng dữ liệu; cũng cần bảo đảm ánh xạ giữa nút, dữ liệu và vùng hiển thị vẫn đúng.
</details>

## 9. Những lỗi thường gặp
- **Nhầm JavaScript thuần với cách làm lỗi thời** — đây vẫn là nền tảng web hữu ích; độ phù hợp phụ thuộc độ phức tạp và nhu cầu tổ chức.
- **Nhầm React với việc không cập nhật DOM** — React giúp mô tả và quản lý cập nhật, còn trình duyệt vẫn hiển thị DOM.
- **Nhầm thêm thư viện với tự động dễ bảo trì** — cấu trúc component và dữ liệu rõ ràng mới giúp mã dễ theo dõi.
- **Nhầm giao diện giống nhau với mã giống nhau** — hai demo tab cho kết quả tương tự nhưng khác cách tổ chức và cập nhật.

## 10. Giải thích bằng lời của bạn
1. Khi nào JavaScript thuần là lựa chọn hợp lý cho một giao diện?
2. Vì sao giao diện phức tạp có thể khó bảo trì nếu cập nhật DOM thủ công?
3. React thay đổi cách nghĩ về cập nhật giao diện ra sao?
4. Khi thêm tab vào demo thuần, những quan hệ nào cần kiểm tra lại?

## 11. Câu hỏi ôn tập

### Câu 1
Trong ứng dụng tab JavaScript thuần, sau khi người dùng nhấn một nút, bước nào thuộc luồng cập nhật được mô tả?

A. Xóa lớp `active` khỏi các nút rồi đánh dấu nút được chọn  
B. Tải lại toàn bộ trình duyệt để thay nội dung  
C. Biên dịch tệp HTML thành component React  
D. Xóa mảng dữ liệu sau khi đọc nội dung  

**Đáp án:** A. **Giải thích:** Bước xử lý gồm cập nhật lớp chọn; các lựa chọn còn lại không thuộc luồng demo.

### Câu 2
Điều gì mô tả đúng cách tiếp cận khai báo của React?

A. Tự tạo chuỗi HTML cho mọi phần tử và nối vào cuối trang  
B. Mô tả giao diện dựa trên trạng thái hiện tại của ứng dụng  
C. Chỉ dùng HTML tĩnh và không nhận sự kiện người dùng  
D. Ghi mọi thay đổi vào tệp CSS trước khi trang mở  

**Đáp án:** B. **Giải thích:** Giao diện React phản ánh trạng thái; các đáp án khác không mô tả tư duy khai báo.

### Câu 3
Trong cấu trúc demo JavaScript thuần, tệp nào thường chứa cấu trúc HTML nền tảng?

A. `content.json`  
B. `index.js`  
C. `index.html`  
D. `style.js`  

**Đáp án:** C. **Giải thích:** `index.html` chứa các phần tử nền tảng, còn `index.js` điều khiển hành vi.

### Câu 4
Chọn các việc có thể cần thực hiện khi xử lý cú nhấn tab bằng JavaScript thuần (chọn nhiều).

A. Lấy nội dung tương ứng từ dữ liệu  
B. Thêm lớp `active` cho nút vừa chọn  
C. Gắn chuỗi danh sách vào vùng `<ul>`  
D. Xóa lớp `active` khỏi các nút khác  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn việc đều nằm trong luồng xử lý được mô tả.

### Câu 5
Đúng hay sai: Khi thêm tab mới vào ứng dụng JavaScript thuần, đôi khi phải sửa nhiều phần như nút, dữ liệu và ánh xạ nội dung.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Các phần này phải tiếp tục khớp nhau, nên tab mới có thể kéo theo nhiều sửa đổi.

### Câu 6
Giả sử một trang nhỏ chỉ có một nút bật tắt thông báo, không có nhiều vùng giao diện phụ thuộc lẫn nhau. Nhận định nào hợp lý?

A. Bắt buộc dùng React vì mọi sự kiện cần component  
B. JavaScript thuần có thể là lựa chọn đơn giản và phù hợp  
C. Phải tạo mảng lồng nhau để lưu trạng thái nút  
D. Không thể cập nhật giao diện bằng JavaScript thuần  

**Đáp án:** B. **Giải thích:** Tương tác nhỏ có thể xử lý trực tiếp; không có quy tắc bắt buộc dùng React.

### Câu 7
Vì sao cách tổ chức theo trạng thái của React có thể hỗ trợ bảo trì giao diện nhiều tương tác? **Đáp án:** Khi giao diện được mô tả dựa trên trạng thái, dữ liệu và cách hiển thị có quan hệ rõ ràng hơn. Người phát triển có thể cập nhật trạng thái thay vì tự đồng bộ từng thao tác DOM ở nhiều nơi.

## 12. Tóm tắt kiến thức
- JavaScript thuần phù hợp với nhiều tương tác nhỏ, nhưng ứng dụng phức tạp đòi hỏi tự quản lý nhiều bước cập nhật.
- Demo tab thuần dùng `index.html` cho cấu trúc và `index.js` cho sự kiện, dữ liệu và cập nhật giao diện.
- Luồng tab gồm cập nhật lớp `active`, đọc dữ liệu, tạo `<li>` và gắn vào `<ul>`.
- React khuyến khích mô tả giao diện theo trạng thái để giảm cập nhật DOM thủ công.
- Khả năng bảo trì phụ thuộc cách tổ chức mã; không có lựa chọn nào tốt nhất cho mọi dự án.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa ReactJS: Từ nền tảng đến ứng dụng frontend.
- JavaScript DOM và xử lý sự kiện.
- React: tư duy khai báo và component.

## 14. Bài học tiếp theo
Đọc [Ôn tập JavaScript hiện đại cho React](./03-on-tap-javascript-hien-dai-cho-react.md) để củng cố cú pháp JavaScript thường dùng trước khi bắt đầu xây dựng component và giao diện React.
