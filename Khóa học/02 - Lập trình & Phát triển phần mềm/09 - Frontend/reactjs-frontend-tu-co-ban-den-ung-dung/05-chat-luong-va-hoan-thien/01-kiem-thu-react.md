---
id: "react--20"
title: "Kiểm thử React"
description: "Bạn sẽ viết kiểm thử component và tương tác để xác nhận ứng dụng React đáp ứng đúng hành vi mong đợi."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "kiem-thu", "vitest"]
objectives:
  - "Giải thích mục đích của kiểm thử component và kiểm thử theo hành vi người dùng."
  - "So sánh cách dùng Testing Library với Vitest hoặc Jest trong một dự án React."
  - "Vận dụng truy vấn giao diện và tương tác để kiểm tra biểu mẫu cùng trạng thái loading và lỗi."
  - "Mock API để kiểm thử các nhánh dữ liệu mà không phụ thuộc dịch vụ thật."
prerequisites:
  - "Ôn tập: Điều hướng, dữ liệu và trạng thái"
assessment: true
---

# Kiểm thử React
> [!SUMMARY] Tóm tắt nhanh
> Kiểm thử giúp xác nhận giao diện React phản hồi đúng khi người dùng nhập liệu, bấm nút và chờ dữ liệu. Bài này tập trung vào hành vi có thể quan sát được, nhờ đó kiểm thử hữu ích ngay cả khi cấu trúc component thay đổi.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một ứng dụng có thể hiển thị đúng ở lần mở đầu nhưng vẫn lỗi khi gửi biểu mẫu, tải dữ liệu hoặc gặp phản hồi thất bại. Kiểm thử biến các kỳ vọng đó thành những bước có thể chạy lại. Trong module Chất lượng và hoàn thiện, kiểm thử là cách phát hiện lỗi hành vi trước khi người dùng gặp phải. Ta sẽ viết kiểm thử cho component React và tương tác người dùng bằng Testing Library kết hợp Vitest hoặc Jest.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích của kiểm thử component và kiểm thử theo hành vi người dùng.
- [ ] So sánh cách dùng Testing Library với Vitest hoặc Jest trong một dự án React.
- [ ] Vận dụng truy vấn giao diện và tương tác để kiểm tra biểu mẫu cùng trạng thái loading và lỗi.
- [ ] Mock API để kiểm thử các nhánh dữ liệu mà không phụ thuộc dịch vụ thật.

## 3. Kiến thức cần chuẩn bị

Nên biết component, props, state, sự kiện và cách gọi API. Bạn có thể ôn lại [Ôn tập: Điều hướng, dữ liệu và trạng thái](../04-dieu-huong-du-lieu-va-trang-thai/05-on-tap-dieu-huong-du-lieu-va-trang-thai.md).

Hai ý cần nhớ: state làm giao diện đổi theo dữ liệu; người dùng tương tác với giao diện hiển thị, không trực tiếp thao tác với biến state trong mã.

## 4. Thử đoán trước

1. Nếu người dùng bấm “Lưu” khi ô email còn trống, bạn muốn kiểm tra điều gì?
2. Một kiểm thử nên tìm nút qua tên hiển thị hay qua tên biến trong component?
3. Khi API thất bại, giao diện cần cho người dùng biết điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Kiểm thử component trả lời câu hỏi nào?

**Component test** (kiểm thử component) kiểm tra một phần giao diện trong môi trường kiểm thử: nó nhận dữ liệu, hiển thị nội dung và phản hồi tương tác ra sao. Thay vì chỉ xác nhận component được tạo, kiểm thử nên xác nhận kết quả có ý nghĩa: tiêu đề xuất hiện, thông báo lỗi được đọc thấy, hoặc thao tác lưu gọi hành vi phù hợp.

**User behavior testing** (kiểm thử theo hành vi người dùng) mô phỏng những việc người dùng có thể làm, rồi quan sát điều họ nhìn thấy. Cách này gần với mục tiêu sản phẩm hơn việc kiểm tra state nội bộ hay tên hàm xử lý.

### 5.2. Testing Library và bộ chạy kiểm thử

**Testing Library** cung cấp công cụ dựng component, tìm phần tử và mô phỏng tương tác theo góc nhìn giao diện. **Vitest** và **Jest** là các bộ chạy kiểm thử: chúng thu thập và chạy các test, cung cấp hàm kiểm tra kết quả như `expect`, cùng cơ chế mock. Dự án chọn một bộ chạy phù hợp cấu hình của mình; không cần dùng đồng thời cả hai.

Ví dụ một test thường có ba phần: chuẩn bị component, thực hiện tương tác, rồi xác nhận giao diện hoặc kết quả. Các tên hàm cụ thể như `render`, `screen`, `userEvent` thường đến từ Testing Library; `test` và `expect` thường do bộ chạy cung cấp.

### 5.3. Truy vấn giao diện theo ngữ nghĩa

**Query** (truy vấn) tìm phần tử trong giao diện đã kết xuất. Ưu tiên cách người dùng hoặc công nghệ hỗ trợ nhận diện: vai trò và tên truy cập, nhãn biểu mẫu, văn bản hiển thị. Chẳng hạn, tìm nút theo vai trò “button” và tên “Gửi” thể hiện rõ mục tiêu kiểm thử.

Tránh dựa vào selector CSS mong manh, thứ tự phần tử, hoặc class nội bộ nếu đó không phải điều người dùng quan tâm. Tránh truy cập state hay gọi trực tiếp hàm nội bộ để ép component đi tới kết quả. Khi truy vấn ngữ nghĩa không tìm thấy phần tử, đó có thể là dấu hiệu giao diện thiếu nhãn hoặc vai trò rõ ràng.

### 5.4. Kiểm tra tương tác và trạng thái

**User interaction** (tương tác người dùng) gồm nhập văn bản, chọn tùy chọn, bấm nút và gửi biểu mẫu. Kiểm thử nên thực hiện thao tác như người dùng, rồi quan sát thay đổi: thông báo xác thực xuất hiện, nút bị khóa trong lúc gửi, hoặc nội dung kết quả thay thế trạng thái đang tải.

Ứng dụng gọi API thường có ít nhất các trạng thái đang tải, thành công và lỗi. Kiểm thử riêng từng nhánh giúp bảo đảm không chỉ trường hợp thuận lợi hoạt động. Với biểu mẫu, hãy kiểm tra giá trị đầu vào, xác thực, việc gửi và phản hồi sau gửi.

### 5.5. Mock API

**Mock** (giả lập) thay một phụ thuộc thật bằng hành vi được kiểm soát trong kiểm thử. Mock API có thể trả về dữ liệu thành công hoặc từ chối, giúp test tái lập mà không cần mạng hay máy chủ thật. Điều này hữu ích để kiểm tra cả trạng thái lỗi, vốn khó chủ động tạo nếu dựa vào dịch vụ bên ngoài.

Mock cần giữ sát hợp đồng mà component sử dụng: cấu trúc dữ liệu, kiểu lỗi và cách hàm bất đồng bộ hoàn tất. Nếu mock khác thực tế, test có thể xanh trong khi tích hợp thật vẫn sai.

| Cách kiểm tra | Tập trung vào | Ví dụ |
|---|---|---|
| Theo hành vi | Điều người dùng nhìn thấy và làm được | Nhập email, gửi biểu mẫu, thấy xác nhận |
| Chi tiết triển khai | Cấu trúc bên trong component | State có giá trị cụ thể, hàm nội bộ được gọi |
| Với API thật | Tích hợp mạng và dịch vụ | Phụ thuộc máy chủ và kết nối |
| Với API mock | Nhánh giao diện có thể kiểm soát | Cố định phản hồi thành công hoặc lỗi |

## 6. Giải thích chi tiết

Một test tốt mô tả một kỳ vọng cụ thể. Ví dụ: “khi gửi biểu mẫu không hợp lệ, người dùng thấy thông báo và không gửi yêu cầu”. Kỳ vọng này có thể được xác nhận qua giao diện và hành vi, không cần biết state tên gì hoặc component chia thành bao nhiêu hàm.

Có hai nhóm công cụ phối hợp. Testing Library giúp dựng giao diện, truy vấn phần tử và tương tác. Vitest hoặc Jest điều phối test, cung cấp assertion và khả năng thay thế phụ thuộc. Cấu hình cụ thể tùy dự án, nhưng nguyên tắc viết test theo hành vi không đổi.

> [!TIP] Ưu tiên ngữ nghĩa
> Truy vấn nút bằng tên hiển thị hoặc biểu mẫu bằng nhãn. Điều này làm test dễ đọc và khuyến khích giao diện có thể tiếp cận được.

Đối với tác vụ bất đồng bộ, giao diện có thể cập nhật sau khi lời hứa hoàn tất. Hãy chờ điều kiện cần kiểm tra thay vì giả định cập nhật xảy ra đồng bộ. Kiểm thử trạng thái loading cũng cần kiểm soát thời điểm phản hồi: giữ lời hứa chưa hoàn tất để xác nhận trạng thái đang tải, rồi hoàn tất nó để kiểm tra kết quả tiếp theo.

> [!WARNING] Tránh test mong manh
> Nếu test phụ thuộc class CSS, số lần render hoặc tên state, một thay đổi cấu trúc không ảnh hưởng người dùng vẫn có thể làm test hỏng. Hãy hỏi liệu kỳ vọng đó có thể quan sát từ giao diện hay không.

Một test không thay thế mọi kiểu kiểm tra. Component test phù hợp cho tương tác và nhánh giao diện. Nó không chứng minh máy chủ thật hoạt động, cũng không bảo đảm toàn bộ luồng nhiều trang hoàn chỉnh. Mock API làm cho test tập trung và ổn định, nhưng cần có kiểm tra tích hợp riêng ở nơi phù hợp để phát hiện lệch hợp đồng.

Số lượng test không tự nói lên chất lượng. Một test có thể chạy thành công nhưng xác nhận điều không quan trọng. Hãy ưu tiên các đường đi người dùng có thể thực hiện và tình huống dễ gây lỗi: dữ liệu thiếu, gửi lặp, chờ lâu hoặc phản hồi thất bại. Mỗi test nên có tên diễn đạt điều kiện và kết quả, để khi thất bại ta biết cần xem lại hành vi nào.

## 7. Ví dụ minh họa

Giả sử có biểu mẫu đăng ký nhận tin với ô email và nút “Đăng ký”. Component kiểm tra email, gọi hàm `subscribe`, rồi hiển thị trạng thái đang gửi, thông báo thành công hoặc lỗi.

Các bước thiết kế test:

1. **Xác định hành vi.** Khi email hợp lệ được gửi và API thành công, người dùng thấy thông báo xác nhận. Đây là mục tiêu, không phải việc state nội bộ mang tên gì.
2. **Dựng component và mock phụ thuộc.** Cung cấp hàm `subscribe` giả lập để kiểm soát kết quả. Không gọi dịch vụ thật.
3. **Tìm phần tử qua giao diện.** Tìm ô nhập bằng nhãn “Email” và nút bằng tên “Đăng ký”. Nếu không tìm được bằng nhãn, cần xem giao diện đã gắn nhãn truy cập chưa.
4. **Tạo tương tác.** Nhập địa chỉ email hợp lệ rồi bấm nút. Dùng công cụ tương tác của Testing Library thay vì sửa trực tiếp giá trị state.
5. **Chờ và xác nhận.** Khi lời gọi bất đồng bộ hoàn tất, kiểm tra thông báo xác nhận xuất hiện. Có thể có test riêng để giữ lời gọi chưa hoàn tất và xác nhận chỉ báo đang gửi hiển thị.
6. **Kiểm tra nhánh lỗi.** Cho mock từ chối, gửi biểu mẫu, rồi xác nhận có thông báo dễ hiểu và người dùng vẫn có thể thử lại.

Lý do tách nhánh là mỗi test trả lời một câu hỏi rõ ràng. Test thành công không đảm bảo lỗi được trình bày; test lỗi không đảm bảo biểu mẫu hợp lệ gửi đúng. Một test khác nên gửi giá trị rỗng và xác nhận lỗi xác thực, đồng thời đảm bảo không gọi API.

## 8. Thực hành

Tạo component danh sách công việc có ô nhập tiêu đề và nút “Thêm”. Khi tiêu đề rỗng, giao diện hiện lỗi; khi hợp lệ, công việc mới xuất hiện. Mở rộng component để tải danh sách ban đầu từ API mock, có trạng thái đang tải và lỗi.

- [ ] Viết test xác nhận nhãn ô nhập và tên nút có thể truy vấn theo ngữ nghĩa.
- [ ] Nhập tiêu đề rỗng, gửi và xác nhận lỗi; bảo đảm API thêm công việc chưa được gọi.
- [ ] Nhập tiêu đề hợp lệ, gửi và xác nhận công việc xuất hiện.
- [ ] Mock API tải danh sách đang chờ để kiểm tra trạng thái loading.
- [ ] Mock phản hồi thất bại và xác nhận có thông báo lỗi.
- [ ] Đặt tên test theo hành vi, không theo chi tiết state hoặc hàm nội bộ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải có thể chia thành bốn test: xác thực tiêu đề rỗng; thêm công việc hợp lệ; hiển thị trạng thái đang tải khi mock chưa hoàn tất; và hiển thị lỗi khi mock tải dữ liệu bị từ chối. Mỗi test dựng component, truy vấn ô nhập và nút bằng nhãn hoặc tên, thao tác qua Testing Library rồi xác nhận giao diện. Trong test tiêu đề rỗng, kiểm tra mock thêm công việc chưa được gọi. Không cần kiểm tra tên biến state hoặc cấu trúc DOM không liên quan đến hành vi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm kiểm thử hành vi với kiểm thử chi tiết triển khai** — hành vi kiểm tra điều người dùng quan sát; chi tiết triển khai kiểm tra state, selector hoặc hàm nội bộ.
- **Nhầm Testing Library với bộ chạy test** — Testing Library hỗ trợ dựng và tương tác với UI; Vitest hoặc Jest chạy test và cung cấp assertion.
- **Nhầm mock API với kiểm tra tích hợp thật** — mock kiểm soát phản hồi để kiểm tra nhánh giao diện; nó không xác nhận máy chủ thật hoạt động.
- **Nhầm test thành công với bao phủ trạng thái** — phản hồi tốt không kiểm tra được loading, lỗi hoặc xác thực đầu vào.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao test nên mô phỏng việc người dùng làm và quan sát giao diện.
2. Hãy nêu vai trò khác nhau của Testing Library và Vitest hoặc Jest.
3. Hãy mô tả cách mock API giúp kiểm tra trạng thái lỗi có thể lặp lại.
4. Hãy viết ví dụ về một truy vấn giao diện ít phụ thuộc cấu trúc component.

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của Testing Library trong kiểm thử React là gì?

A. Tạo và quản lý máy chủ API thật cho ứng dụng  
B. Dựng giao diện, truy vấn phần tử và mô phỏng tương tác  
C. Thay thế JSX bằng cú pháp kiểm thử riêng  
D. Tự động xác nhận mọi component đều tối ưu hiệu năng  

**Đáp án:** B. **Giải thích:** Testing Library hỗ trợ làm việc với giao diện đã kết xuất theo góc nhìn người dùng; các lựa chọn còn lại không phải vai trò chính của thư viện.

### Câu 2

Cách nào phù hợp nhất để kiểm tra người dùng có thể gửi biểu mẫu đăng ký?

A. Đọc trực tiếp state email trong component sau khi render  
B. Gọi hàm xử lý submit nội bộ bằng tên hàm  
C. Nhập vào ô có nhãn, bấm nút gửi và quan sát phản hồi  
D. So sánh toàn bộ chuỗi HTML với một bản lưu cố định  

**Đáp án:** C. **Giải thích:** C mô phỏng thao tác và kiểm tra kết quả quan sát được. Các cách còn lại phụ thuộc chi tiết triển khai hoặc cấu trúc HTML.

### Câu 3

Trong một dự án React, Vitest hoặc Jest thường đảm nhiệm việc gì?

A. Chạy test và cung cấp assertion cùng khả năng mock  
B. Thiết kế bố cục responsive cho trình duyệt  
C. Thay thế component bằng ảnh chụp giao diện  
D. Đảm bảo API bên ngoài không bao giờ trả lỗi  

**Đáp án:** A. **Giải thích:** Đây là các bộ chạy kiểm thử thường cung cấp môi trường thực thi, assertion và mock; chúng không làm các nhiệm vụ còn lại.

### Câu 4

Bạn muốn kiểm tra biểu mẫu không gửi yêu cầu khi email rỗng. Những xác nhận nào phù hợp? (chọn nhiều)

A. Có thông báo xác thực mà người dùng nhìn thấy  
B. Hàm gửi API chưa được gọi  
C. Component dùng đúng tên biến state đã chọn  
D. Nút có đúng class CSS nội bộ  

**Đáp án:** A, B. **Giải thích:** Thông báo và việc không gửi yêu cầu thể hiện hành vi mong muốn. Tên state và class CSS không cần thiết cho kỳ vọng này.

### Câu 5

Đúng hay sai: Mock API cho phép kiểm tra phản hồi thành công và thất bại có thể lặp lại mà không phụ thuộc máy chủ thật.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mock kiểm soát kết quả của phụ thuộc trong test, nên có thể chủ động kiểm tra nhiều nhánh. Nó không thay thế việc kiểm tra tích hợp với máy chủ thật.

### Câu 6

Cách truy vấn nào thường ít phụ thuộc chi tiết triển khai và gần với người dùng hơn?

A. Tìm phần tử theo class CSS do component tự đặt  
B. Lấy phần tử thứ hai trong một danh sách DOM  
C. Tìm nút theo vai trò và tên hiển thị “Lưu”  
D. Đọc thuộc tính state qua tham chiếu component  

**Đáp án:** C. **Giải thích:** Vai trò và tên hiển thị phản ánh cách người dùng nhận biết nút. Class, thứ tự DOM và state nội bộ có thể đổi mà hành vi không đổi.

### Câu 7

Khi kiểm tra component tải dữ liệu bất đồng bộ, vì sao nên có test riêng cho trạng thái loading và lỗi?

**Đáp án:** Vì giao diện có thể phản hồi đúng khi tải thành công nhưng vẫn để người dùng chờ vô hạn hoặc không báo lỗi khi yêu cầu thất bại. Test từng trạng thái xác nhận các nhánh quan trọng đều có phản hồi phù hợp.

### Câu 8

Một test đang kiểm tra chính xác tên state và gọi trực tiếp hàm nội bộ. Có thể sửa test theo hướng nào để giảm phụ thuộc chi tiết triển khai?

**Đáp án:** Thực hiện thao tác mà người dùng có thể làm, chẳng hạn nhập dữ liệu và bấm nút, rồi truy vấn giao diện để xác nhận kết quả. Như vậy test tập trung vào hành vi quan sát được thay vì cách component tổ chức bên trong.

## 12. Tóm tắt kiến thức

- Component test kiểm tra giao diện và hành vi của một phần ứng dụng trong môi trường kiểm thử.
- Testing Library hỗ trợ dựng, truy vấn và tương tác; Vitest hoặc Jest điều phối việc chạy test.
- Truy vấn theo vai trò, tên hiển thị và nhãn thường bền vững hơn selector nội bộ.
- Kiểm tra riêng biểu mẫu, loading, thành công và lỗi giúp xác nhận các nhánh hành vi.
- Mock API tạo phản hồi kiểm soát được, nhưng không thay thế kiểm tra tích hợp với dịch vụ thật.

## 13. Tài liệu tham khảo

- ReactJS: Từ nền tảng đến ứng dụng frontend
- Testing Library
- Vitest
- Jest
- Kiểm thử theo hành vi người dùng

## 14. Bài học tiếp theo

Tiếp tục với [Khả năng truy cập và giao diện thích ứng](./02-kha-nang-truy-cap-va-giao-dien-thich-ung.md) để xây dựng giao diện dễ sử dụng với nhiều người và trên nhiều kích thước màn hình.
