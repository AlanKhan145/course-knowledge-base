---
id: "react--24"
title: "Ôn tập: Chất lượng và hoàn thiện"
description: "Hệ thống hóa cách kiểm thử, cải thiện khả năng truy cập, tối ưu hiệu năng và triển khai ứng dụng React."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "kiem-thu", "accessibility", "hieu-nang"]
objectives:
  - "Giải thích các khái niệm cốt lõi về kiểm thử, khả năng truy cập, hiệu năng và triển khai."
  - "So sánh kiểm thử theo hành vi với kiểm thử phụ thuộc chi tiết triển khai."
  - "Nhận diện cách xử lý phù hợp cho lỗi, tải dữ liệu, điều hướng và giao diện thích ứng."
  - "Vận dụng quy trình kiểm tra ứng dụng trước và sau khi triển khai."
prerequisites:
  - "Build và triển khai ứng dụng"
assessment: true
---

# Ôn tập: Chất lượng và hoàn thiện

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các kỹ thuật kiểm thử, khả năng truy cập, hiệu năng và triển khai thành một quy trình hoàn thiện ứng dụng React. Nắm được các mối liên hệ này giúp bạn tìm lỗi sớm và kiểm tra trải nghiệm thực tế trước khi bàn giao.

## 1. Tổng quan

Module này tập trung vào chất lượng của ứng dụng sau khi các tính năng chính đã hoạt động. Bạn học cách kiểm tra component qua hành vi người dùng, xây dựng giao diện dùng được bằng bàn phím và trên nhiều kích thước màn hình, đo trước khi tối ưu, xử lý lỗi có chủ đích, rồi tạo bản production và triển khai.

Các chủ đề liên quan chặt chẽ với nhau. Một biểu mẫu có thể hiển thị đúng nhưng vẫn khó dùng nếu thiếu label hoặc thông báo lỗi không rõ. Một route có thể chạy trong môi trường phát triển nhưng trả về lỗi khi người dùng tải trực tiếp đường dẫn đó trên hosting tĩnh. Bài ôn này giúp bạn kiểm tra các tình huống đó bằng khái niệm và quyết định cụ thể.

## 2. Mục tiêu học tập

- [ ] Giải thích kiểm thử theo hành vi người dùng và cách mock API.
- [ ] Phân biệt các thực hành về khả năng truy cập và giao diện thích ứng.
- [ ] Nhận diện khi nào cần đo, tối ưu, chia nhỏ mã hoặc dùng Error Boundary.
- [ ] Liệt kê các bước cần kiểm tra trước và sau khi triển khai production.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Kiểm thử React](./01-kiem-thu-react.md), đặc biệt là kiểm tra tương tác và trạng thái giao diện. Xem [Khả năng truy cập và giao diện thích ứng](./02-kha-nang-truy-cap-va-giao-dien-thich-ung.md) để nhớ các yêu cầu về bàn phím, focus và bố cục. Bài trước là [Build và triển khai ứng dụng](./04-build-va-trien-khai-ung-dung.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Kiểm thử theo hành vi"] --> B["Phát hiện lỗi giao diện"]
B --> C["Khả năng truy cập"]
C --> D["Trải nghiệm thích ứng"]
D --> E["Đo hiệu năng"]
E --> F["Tối ưu có chủ đích"]
F --> G["Build production"]
G --> H["Triển khai và kiểm tra"]
B --> I["Xử lý lỗi hữu ích"]
I --> H
```

Kiểm thử bắt đầu từ điều người dùng nhìn thấy và thao tác, chẳng hạn nhập biểu mẫu hoặc gặp trạng thái tải. Khả năng truy cập làm cho những thao tác đó khả dụng với nhiều cách tương tác, trong đó có bàn phím. Hiệu năng cần được đo trước để biết vấn đề nằm ở đâu, rồi mới chọn cách tối ưu. Cuối cùng, build và cấu hình hosting phải hỗ trợ đúng các luồng ứng dụng, kể cả điều hướng phía client.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Testing Library** (thư viện kiểm thử) | Công cụ viết kiểm thử component và tương tác theo cách gần với trải nghiệm người dùng. | Tìm nút theo tên hiển thị rồi nhấn nút. |
| **Vitest / Jest** (công cụ chạy kiểm thử) | Môi trường chạy và tổ chức kiểm thử JavaScript; có thể kết hợp với Testing Library. | Chạy bộ kiểm thử component trong dự án. |
| **Mock API** (mô phỏng API) | Thay phản hồi mạng thật bằng phản hồi kiểm soát được trong kiểm thử. | Cho API giả lập trả về lỗi để kiểm tra thông báo lỗi. |
| **Implementation detail** (chi tiết triển khai) | Cấu trúc nội bộ không trực tiếp thể hiện điều người dùng trải nghiệm. | Kiểm thử phụ thuộc tên state nội bộ dễ hỏng khi đổi cách viết component. |
| **Semantic HTML** (HTML ngữ nghĩa) | Chọn phần tử HTML theo ý nghĩa và vai trò của nội dung hoặc thao tác. | Dùng button cho hành động thay vì một div có sự kiện click. |
| **Label** (nhãn biểu mẫu) | Văn bản gắn với trường nhập, giúp người dùng nhận biết trường đó và hỗ trợ công nghệ trợ giúp. | Label “Email” được liên kết với ô nhập email. |
| **Keyboard control** (điều khiển bằng bàn phím) | Khả năng thao tác chức năng giao diện bằng bàn phím. | Dùng Tab để chuyển đến nút và Enter để kích hoạt. |
| **Focus** (tiêu điểm) | Phần tử hiện đang nhận thao tác bàn phím; dấu focus rõ giúp người dùng biết vị trí. | Viền nhìn thấy quanh liên kết đang được chọn. |
| **Contrast** (độ tương phản) | Mức khác biệt thị giác giữa chữ hoặc thành phần giao diện với nền, cần được kiểm tra để dễ nhận biết. | Kiểm tra chữ trên nền màu nhạt có đủ dễ đọc không. |
| **Responsive layout** (bố cục đáp ứng) | Bố cục điều chỉnh theo kích thước màn hình và không gian hiển thị. | Danh sách chuyển từ nhiều cột sang một cột trên màn hình hẹp. |
| **Unnecessary render** (kết xuất thừa) | Component kết xuất lại dù không cần thiết cho cập nhật đang diễn ra. | Một nhánh giao diện độc lập bị render lại khi state không liên quan đổi. |
| **Memoization** (ghi nhớ kết quả) | Kỹ thuật tái sử dụng giá trị hoặc kết quả tính toán khi các đầu vào liên quan không đổi; cần dùng có chủ đích. | Chỉ ghi nhớ phép tính đắt sau khi đo thấy nó gây vấn đề. |
| **Code splitting** (chia nhỏ mã) | Chia mã thành các phần có thể tải riêng thay vì đưa mọi phần vào cùng một gói ban đầu. | Tách phần trang quản trị khỏi phần người dùng chưa cần tải ngay. |
| **Lazy loading route** (tải lười route) | Chỉ tải mã của một route khi route đó cần được mở. | Tải trang báo cáo khi người dùng điều hướng tới trang đó. |
| **Error Boundary** (ranh giới lỗi) | Component React bắt lỗi khi render ở cây con để hiển thị giao diện dự phòng phù hợp. | Thay vùng nội dung bị lỗi bằng thông báo và lựa chọn quay lại. |
| **Production build** (bản build production) | Phiên bản ứng dụng được biên dịch và chuẩn bị để triển khai thực tế. | Tạo bản build tối ưu bằng công cụ của dự án. |
| **Environment variable** (biến môi trường) | Giá trị cấu hình được cung cấp theo môi trường chạy hoặc build. | Cấu hình địa chỉ API cho môi trường triển khai. |
| **Client-side routing fallback** (fallback định tuyến phía client) | Cấu hình hosting để các URL route của ứng dụng trả về trang gốc, cho phép router phía client xử lý. | Tải trực tiếp /products/42 vẫn mở ứng dụng thay vì trả về trang không tìm thấy của máy chủ. |
| **Static hosting** (hosting tĩnh) | Dịch vụ phục vụ các tệp đã build như HTML, CSS và JavaScript. | Triển khai thư mục build lên dịch vụ hosting tĩnh. |

## 6. Ví dụ minh họa

**Câu 2** kiểm tra nguyên tắc kiểm thử theo hành vi. Nếu component có state tên `isSubmitting`, việc khẳng định trực tiếp state này kiểm tra cách cài đặt chứ chưa chắc chứng minh người dùng thấy điều gì. Kiểm thử tốt hơn mô phỏng gửi biểu mẫu và xác nhận nút hoặc thông báo tải xuất hiện. Vì vậy chọn B; các lựa chọn khác khuyến khích kiểm thử chi tiết nội bộ hoặc bỏ qua trạng thái tải.

**Câu 8** phân biệt Error Boundary với xử lý lỗi API. Error Boundary phù hợp để dự phòng khi lỗi phát sinh trong quá trình render ở cây con. Lỗi mạng thường cần được bắt trong luồng gọi API và hiển thị trạng thái lỗi cụ thể. Vì vậy đáp án C mô tả đúng phạm vi; các phương án còn lại gán cho Error Boundary việc nó không đảm nhiệm.

**Câu 10** nhắc rằng SPA có thể điều hướng nội bộ nhưng vẫn thất bại khi tải trực tiếp một URL con. Trình duyệt gửi yêu cầu URL đó tới hosting; nếu hosting không trả về trang gốc của ứng dụng, router chưa có cơ hội chạy. Do đó cần fallback phù hợp, không phải chỉ đổi liên kết trong React hay build lại nhiều lần.

## 7. Những lỗi thường gặp

- **Kiểm thử theo hành vi** và kiểm thử chi tiết triển khai không giống nhau. Kiểm thử theo hành vi ưu tiên vai trò, tên hiển thị, thao tác và kết quả người dùng quan sát được.
- **Mock API** giúp kiểm soát phản hồi trong kiểm thử; nó không thay cho việc xử lý trạng thái tải, thành công và lỗi trong ứng dụng.
- **HTML ngữ nghĩa** không đồng nghĩa với giao diện đẹp. Phần tử đúng vai trò giúp công nghệ trợ giúp và bàn phím hiểu được chức năng.
- **Có thể tab tới phần tử** chưa đủ nếu focus không nhìn thấy hoặc thứ tự focus khó hiểu.
- **Responsive** không chỉ là thu nhỏ mọi thứ. Bố cục, nội dung và cách điều khiển cần tiếp tục dùng được trên không gian hẹp.
- **Memoization** không tự động làm ứng dụng nhanh hơn. Nó thêm độ phức tạp và có ích khi phép đo cho thấy việc tính toán hoặc render lặp lại là vấn đề.
- **Error Boundary** không bắt mọi lỗi ở mọi nơi. Lỗi trong sự kiện hoặc yêu cầu bất đồng bộ cần được xử lý ở luồng tương ứng.
- **Build thành công** chưa chứng minh triển khai hoàn chỉnh. Cần kiểm tra cấu hình môi trường, fallback route và các luồng chính sau khi đưa lên hosting.

## 8. Câu hỏi ôn tập

### Câu 1

Khi kiểm thử một biểu mẫu React bằng Testing Library, cách nào tập trung nhất vào trải nghiệm người dùng?

A. Kiểm tra tên biến state được component dùng để lưu dữ liệu.  
B. Mô phỏng nhập dữ liệu, gửi biểu mẫu và kiểm tra phản hồi hiển thị.  
C. So sánh toàn bộ cấu trúc DOM nội bộ sau mỗi lần render.  
D. Kiểm tra component có đúng số hook như dự kiến hay không.  

**Đáp án:** B. **Giải thích:** B kiểm tra hành động và kết quả người dùng quan sát được. A, C và D phụ thuộc chi tiết triển khai, nên có thể hỏng khi cấu trúc nội bộ đổi dù hành vi vẫn đúng.

### Câu 2

Một kiểm thử component nên tránh phụ thuộc vào chi tiết triển khai vì lý do nào?

A. Chi tiết nội bộ luôn làm ứng dụng chạy chậm hơn.  
B. Testing Library không cho phép đọc nội dung DOM.  
C. Chi tiết nội bộ có thể đổi mà hành vi người dùng vẫn giữ nguyên.  
D. Mock API chỉ hoạt động khi không có state trong component.  

**Đáp án:** C. **Giải thích:** Mục tiêu là xác nhận hành vi có ý nghĩa với người dùng. A, B và D đều không phải lý do đúng; công cụ vẫn hỗ trợ kiểm tra giao diện và mô phỏng dữ liệu.

### Câu 3

Một bộ kiểm thử cần kiểm tra cả trạng thái loading và lỗi mà không phụ thuộc dịch vụ mạng thật. Nên làm gì?

A. Mock API để tạo phản hồi phù hợp cho từng tình huống.  
B. Xóa trạng thái loading để kiểm thử đơn giản hơn.  
C. Dùng API thật và chờ phản hồi ngoài mạng.  
D. Chỉ kiểm tra trạng thái thành công của component.  

**Đáp án:** A. **Giải thích:** Mock API cho phép kiểm soát dữ liệu và lỗi để kiểm tra các trạng thái. B bỏ mất hành vi cần kiểm tra, C làm kiểm thử phụ thuộc mạng, D không bao phủ loading và lỗi.

### Câu 4

Đâu là lựa chọn phù hợp để tạo điều khiển hành động có ý nghĩa ngữ nghĩa?

A. Một đoạn văn có sự kiện click và con trỏ tùy chỉnh.  
B. Một div có tabIndex nhưng không khai báo vai trò.  
C. Một span được tô màu như nút nhưng không hỗ trợ bàn phím.  
D. Phần tử button có tên dễ hiểu và hành vi bàn phím phù hợp.  

**Đáp án:** D. **Giải thích:** button đã có vai trò và hành vi điều khiển chuẩn. Các phần tử còn lại phải tự bổ sung nhiều hành vi, dễ thiếu hỗ trợ bàn phím hoặc ý nghĩa ngữ nghĩa.

### Câu 5

Đúng hay sai: Một giao diện có thể dùng được bằng chuột thì mặc nhiên đã hỗ trợ điều khiển bằng bàn phím.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chuột và bàn phím là các cách tương tác khác nhau. Cần kiểm tra khả năng đi tới và kích hoạt điều khiển bằng bàn phím, đồng thời bảo đảm focus nhìn thấy rõ.

### Câu 6

Giả sử biểu mẫu có ô nhập email nhưng chỉ có placeholder “Email” bên trong ô. Cải thiện nào trực tiếp giúp người dùng nhận biết trường và công nghệ trợ giúp đọc được tên trường?

A. Tăng chiều cao của ô nhập trên mọi màn hình.  
B. Thêm label được liên kết với ô nhập email.  
C. Chuyển ô nhập thành một phần tử div có màu nền.  
D. Ẩn placeholder ngay khi trang vừa tải.  

**Đáp án:** B. **Giải thích:** Label gắn với trường cung cấp tên rõ ràng và quan hệ ngữ nghĩa. Kích thước, đổi thành div hoặc xóa placeholder không tạo được quan hệ label.

### Câu 7

Muốn biết có cần tối ưu hiệu năng hay không, bước nào nên làm trước?

A. Đo và tìm khu vực gây vấn đề.  
B. Bọc mọi component bằng memoization.  
C. Tách mọi tệp thành route tải lười.  
D. Xóa toàn bộ thông báo lỗi để giảm kết xuất.  

**Đáp án:** A. **Giải thích:** Đo trước giúp xác định vấn đề thực tế và chọn giải pháp phù hợp. B và C áp dụng kỹ thuật một cách máy móc; D làm giảm chất lượng sản phẩm chứ không chẩn đoán hiệu năng.

### Câu 8

Phát biểu nào mô tả đúng Error Boundary trong React?

A. Nó tự động xử lý mọi lỗi mạng trong mọi sự kiện.  
B. Nó thay thế bước kiểm thử component sau khi build.  
C. Nó có thể hiển thị giao diện dự phòng khi cây con gặp lỗi lúc render.  
D. Nó bảo đảm ứng dụng không bao giờ gặp lỗi ở production.  

**Đáp án:** C. **Giải thích:** Error Boundary giúp cô lập một số lỗi render ở cây con và hiển thị fallback. Lỗi mạng và lỗi trong event handler cần xử lý riêng; Error Boundary cũng không loại bỏ mọi lỗi.

### Câu 9

Khi nào code splitting và lazy loading route có thể hữu ích?

A. Khi muốn mọi mã của ứng dụng tải trước mọi trang.  
B. Khi cần chia mã và trì hoãn phần route chưa cần dùng.  
C. Khi muốn bỏ cấu hình biến môi trường khỏi dự án.  
D. Khi cần thay thế HTML ngữ nghĩa bằng JavaScript.  

**Đáp án:** B. **Giải thích:** Chia nhỏ mã có thể tránh tải sớm phần chưa cần, chẳng hạn mã của route khác. Các lựa chọn còn lại không mô tả mục tiêu của kỹ thuật này.

### Câu 10

Giả sử ứng dụng React có route /catalog/item-1. Điều gì cần cấu hình để người dùng tải trực tiếp URL này trên hosting tĩnh?

A. Hosting luôn trả về một tệp JSON cho mọi URL con.  
B. Router phải được xóa khỏi ứng dụng trước khi build.  
C. Liên kết nội bộ phải đổi thành nút submit của biểu mẫu.  
D. Hosting cần fallback về trang gốc để router phía client xử lý URL.  

**Đáp án:** D. **Giải thích:** Yêu cầu URL con đến hosting trước khi JavaScript chạy. Fallback trả trang gốc giúp ứng dụng khởi động và router xử lý đường dẫn; các cách khác không giải quyết yêu cầu đó.

### Câu 11

Đúng hay sai: Sau khi triển khai một production build, cần kiểm tra các luồng chính và cấu hình môi trường trong môi trường đã triển khai.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Build thành công chỉ xác nhận bước tạo gói hoàn tất. Cần kiểm tra cấu hình và các luồng thực tế sau triển khai để phát hiện lỗi môi trường hoặc routing.

### Câu 12

Nêu hai việc cần kiểm tra để một giao diện thích ứng vẫn dễ sử dụng trên màn hình hẹp.

**Đáp án:** Có thể kiểm tra bố cục có điều chỉnh hợp lý hay không và các điều khiển, nội dung có còn đọc được, thao tác được hay không. Cũng nên kiểm tra focus, nhãn và thông báo lỗi trong bố cục đó.

### Câu 13

Giả sử người dùng gửi biểu mẫu nhưng API trả về lỗi. Nêu cách kiểm thử tình huống này và một yêu cầu về giao diện thông báo lỗi.

**Đáp án:** Mock API để trả về lỗi, mô phỏng người dùng gửi biểu mẫu rồi xác nhận trạng thái lỗi xuất hiện. Thông báo nên hữu ích, dễ nhận biết và gắn với tình huống hoặc trường liên quan.

### Câu 14

Đúng hay sai: Nếu thấy component render nhiều lần, luôn nên thêm memoization trước khi đo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Render nhiều lần chưa đủ chứng minh có vấn đề hiệu năng. Nên đo, nhận diện render thừa và chỉ dùng memoization khi nó giải quyết vấn đề đáng kể.

## 9. Tóm tắt kiến thức

- Kiểm thử component bằng Testing Library cùng Vitest hoặc Jest nên mô phỏng hành vi người dùng.
- Mock API giúp kiểm soát tình huống thành công, loading và lỗi; tránh gắn kiểm thử vào chi tiết nội bộ.
- HTML ngữ nghĩa, label, bàn phím, focus rõ, thông báo lỗi phù hợp và tương phản hỗ trợ khả năng truy cập.
- Giao diện đáp ứng cần giữ nội dung và thao tác dễ dùng ở các kích thước màn hình khác nhau.
- Hãy đo trước khi tối ưu; dùng memoization, chia nhỏ mã và tải lười route có chủ đích.
- Error Boundary cung cấp dự phòng cho lỗi render ở cây con; lỗi API cần được xử lý trong luồng dữ liệu.
- Tạo production build, cấu hình biến môi trường, fallback route trên hosting tĩnh và kiểm tra các luồng chính sau triển khai.

## 10. Bài học tiếp theo

Đây là bài cuối khóa. Bước tiếp theo gợi ý là xây dựng một ứng dụng React hoàn chỉnh có nhiều trang, dữ liệu từ API và bộ kiểm thử.
