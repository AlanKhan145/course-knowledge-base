---
id: "react--23"
title: "Build và triển khai ứng dụng"
description: "Sau bài này, người học có thể tạo bản build production, cấu hình môi trường, triển khai ứng dụng React và kiểm tra các luồng chính."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "build", "deployment"]
objectives:
  - "Giải thích sự khác nhau giữa máy chủ phát triển và bản build production."
  - "Vận dụng biến môi trường và cấu hình fallback cho định tuyến phía client."
  - "Liệt kê các bước triển khai ứng dụng React lên dịch vụ hosting tĩnh."
  - "Kiểm tra các luồng chính sau khi triển khai và nhận diện lỗi cấu hình phổ biến."
prerequisites:
  - "Tối ưu hiệu năng và xử lý lỗi"
assessment: true
---

# Build và triển khai ứng dụng
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chuyển ứng dụng React từ môi trường phát triển thành các tệp tĩnh sẵn sàng phục vụ người dùng. Bạn sẽ cấu hình môi trường, xử lý đường dẫn và kiểm tra ứng dụng sau khi đưa lên hosting.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Trong lúc phát triển, công cụ thường tự làm mới trang, hiển thị cảnh báo và hỗ trợ gỡ lỗi. Người dùng cuối cần một phiên bản đã được đóng gói, tải hiệu quả và không phụ thuộc máy phát triển của bạn. Quá trình tạo phiên bản đó gọi là build production. Bài này nối tiếp việc cải thiện hiệu năng và xử lý lỗi, rồi đưa ứng dụng lên hosting tĩnh. Triển khai chưa kết thúc khi có một địa chỉ truy cập; các luồng chính cũng cần được kiểm tra trên môi trường thật.

## 2. Mục tiêu học tập
- [ ] Giải thích sự khác nhau giữa máy chủ phát triển và bản build production.
- [ ] Vận dụng biến môi trường và cấu hình fallback cho định tuyến phía client.
- [ ] Liệt kê các bước triển khai ứng dụng React lên dịch vụ hosting tĩnh.
- [ ] Kiểm tra các luồng chính sau khi triển khai và nhận diện lỗi cấu hình phổ biến.

## 3. Kiến thức cần chuẩn bị
Đọc [Tối ưu hiệu năng và xử lý lỗi](./03-toi-uu-hieu-nang-va-xu-ly-loi.md). Bạn nên biết component React nhận dữ liệu qua props, trạng thái có thể thay đổi theo tương tác, và ứng dụng nhiều trang thường dùng React Router để chọn giao diện theo URL. Cũng cần phân biệt mã chạy trong trình duyệt với cấu hình máy chủ: biến môi trường được đưa vào lúc build thường trở thành một phần của mã phía trình duyệt.

## 4. Thử đoán trước
1. Vì sao bản chạy bằng máy chủ phát triển không nên được xem là bản phát hành cuối?
2. Khi tải trực tiếp một URL con như `/products/42`, vì sao hosting có thể trả lỗi dù điều hướng từ trang chủ vẫn chạy?
3. Nếu đổi địa chỉ API, có phải lúc nào cũng chỉ cần sửa cấu hình trên hosting mà không build lại?

## 5. Kiến thức cốt lõi

### 5.1. Build production là gì?
**Build production** (bản dựng dùng cho môi trường thật) là tập hợp tài nguyên được công cụ dự án biên dịch và đóng gói để trình duyệt tải. Với dự án Vite, lệnh thường dùng là `npm run build`; lệnh chính xác phụ thuộc vào script trong `package.json`. Kết quả thường nằm trong thư mục `dist`. Không chỉnh sửa trực tiếp các tệp trong thư mục này như thể đó là mã nguồn; hãy sửa mã nguồn rồi build lại.

Máy chủ phát triển phục vụ việc viết và gỡ lỗi. Bản production được tạo trước, sau đó hosting phục vụ các tệp đầu ra. Việc build có thể phát hiện lỗi cú pháp hoặc lỗi biên dịch, nhưng không chứng minh mọi luồng nghiệp vụ đều đúng.

### 5.2. Biến môi trường và cấu hình
**Environment variable** (biến môi trường) giúp chọn giá trị cấu hình theo môi trường, chẳng hạn địa chỉ API cho phát triển và production. Trong Vite, biến dành cho mã phía trình duyệt thường có tiền tố `VITE_` và được đọc qua `import.meta.env`. Ví dụ:

```js
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
```

Cấu hình này thường được thay thế trong lúc build. Vì vậy, nếu thay giá trị sau đó, bạn có thể cần build lại và triển khai bản mới. Mọi giá trị được đưa vào bundle trình duyệt đều có thể bị người dùng xem; không đặt khóa bí mật, mật khẩu hay thông tin xác thực máy chủ ở đó.

### 5.3. Hosting tĩnh và fallback định tuyến
**Static hosting** (hosting tĩnh) phục vụ HTML, CSS, JavaScript và tài nguyên tĩnh. React chạy trong trình duyệt để dựng giao diện. Với **client-side routing** (định tuyến phía client), ứng dụng có thể đổi nội dung khi URL đổi mà không tải toàn bộ trang.

Khi người dùng mở trực tiếp `/products/42`, máy chủ hosting vẫn nhận yêu cầu URL đó. Nếu máy chủ không có tệp tương ứng và không cấu hình **fallback** (đường lui) về `index.html`, nó có thể trả 404 trước khi React được chạy. Cần thiết lập quy tắc để các đường dẫn ứng dụng được trả về entry HTML; tài nguyên tĩnh thật sự vẫn phải được phục vụ đúng.

```mermaid
flowchart TD
  A["Mã nguồn React"] --> B["Build production"]
  B --> C["Tệp tĩnh đầu ra"]
  C --> D["Hosting phục vụ index.html"]
  D --> E["React Router chọn giao diện"]
```

### 5.4. Các bước triển khai
Quy trình tổng quát là: cài đặt phụ thuộc theo hướng dẫn dự án, cấu hình biến môi trường, chạy build, xem lại thư mục đầu ra, rồi tải hoặc kết nối thư mục đó với dịch vụ hosting tĩnh. Tên thao tác cụ thể khác nhau giữa các nhà cung cấp, nhưng cần xác định đúng thư mục publish (thường là `dist` với Vite) và cấu hình fallback.

| Khía cạnh | Máy chủ phát triển | Bản production trên hosting |
|---|---|---|
| Mục đích | Viết mã, gỡ lỗi, làm mới nhanh | Phục vụ người dùng cuối |
| Tài nguyên | Công cụ biến đổi mã khi chạy | Tệp đã được build |
| Cấu hình | Thường dùng giá trị phát triển | Giá trị được chọn lúc build hoặc theo cách hosting hỗ trợ |
| Đường dẫn con | Công cụ có thể tự xử lý | Cần fallback phù hợp với router |

### 5.5. Kiểm tra sau triển khai
Kiểm tra trang chủ, tải lại trang ở một đường dẫn con, điều hướng giữa các trang, gửi biểu mẫu hoặc thực hiện thao tác cốt lõi, và quan sát yêu cầu API trong trình duyệt. Xem cả console lẫn tab Network để tìm lỗi JavaScript, tài nguyên 404, lỗi CORS hoặc API trỏ nhầm môi trường. Nếu dự án có đăng nhập, kiểm tra trạng thái chưa đăng nhập và sau đăng nhập theo cách an toàn.

## 6. Giải thích chi tiết
Build và triển khai là hai bước liên quan nhưng khác nhau. Build tạo ra đầu ra; triển khai đưa đầu ra lên nơi có thể truy cập. Nếu build thành công nhưng hosting trỏ đến nhầm thư mục, người dùng vẫn không thấy ứng dụng. Tương tự, nếu trang chủ mở được nhưng fallback sai, tải URL con trực tiếp vẫn thất bại.

Cấu hình cũng có vòng đời. Với Vite, các biến được dùng trong mã trình duyệt được đóng gói khi build. Hãy kiểm tra tên biến, tiền tố cần thiết và giá trị trong môi trường tạo build. Không suy luận rằng hosting sẽ tự thay thế mọi biến đã nằm trong bundle sau khi tải tệp lên.

> [!TIP] Kiểm tra đầu ra
> Sau khi build, xem danh sách tệp trong thư mục đầu ra và thử phục vụ chính thư mục đó theo hướng dẫn của dự án. Cách này giúp phát hiện lỗi đường dẫn tài nguyên trước khi tải lên hosting.

> [!WARNING] Không đưa bí mật
> Biến có tiền tố công khai như `VITE_` được đưa đến trình duyệt. Người dùng có thể đọc chúng từ mã tải về, nên chỉ dùng cho cấu hình không bí mật như địa chỉ API công khai.

Fallback không có nghĩa là mọi URL đều nên trả trang React trong mọi tình huống. Quy tắc hosting cần giữ khả năng tìm thấy tệp tĩnh thực sự và chỉ chuyển các đường dẫn ứng dụng phù hợp về `index.html`. Nếu ứng dụng được đặt dưới một thư mục con, cấu hình base path của công cụ build và đường dẫn router cũng cần khớp với nơi triển khai.

Sau triển khai, hãy kiểm tra bằng trình duyệt như người dùng thật: mở trang mới, tải lại URL sâu, theo dõi tương tác và xem phản hồi mạng. Khi gặp lỗi, xác định nó thuộc nhóm nào: bản build, cấu hình hosting, đường dẫn tài nguyên, biến môi trường hay API. Phân loại này giúp sửa đúng lớp thay vì thay đổi ngẫu nhiên trong component.

## 7. Ví dụ minh họa
Giả sử một nhóm phát triển ứng dụng danh mục có trang `/products` và trang chi tiết `/products/42`. Ứng dụng dùng Vite, React Router và gọi API.

1. **Chọn cấu hình API.** Nhóm tạo giá trị `VITE_API_BASE_URL` cho môi trường production. Lý do: bundle cần biết nơi gọi dữ liệu khi chạy trên hosting. Giá trị này không chứa thông tin bí mật.
2. **Tạo bản build.** Nhóm chạy `npm run build`. Nếu lệnh thành công, họ kiểm tra thư mục `dist` để xác nhận đầu ra được tạo. Nếu có lỗi build, sửa mã nguồn hoặc cấu hình rồi chạy lại.
3. **Thiết lập hosting.** Nhóm đặt thư mục publish là `dist` và thêm fallback cho các URL do React Router xử lý về `index.html`. Lý do: hosting tĩnh không tự biết `/products/42` là route của ứng dụng.
4. **Kiểm tra luồng.** Mở trang chủ, vào danh mục, mở chi tiết, tải lại trực tiếp `/products/42`, rồi thử thao tác gọi API. Nhóm kiểm tra console và Network để xác nhận tài nguyên tải được và API phản hồi phù hợp.
5. **Sửa theo bằng chứng.** Nếu trang chi tiết lỗi 404 khi tải lại nhưng điều hướng nội bộ được, kiểm tra fallback. Nếu API gọi nhầm địa chỉ, kiểm tra giá trị đã dùng lúc build và tạo bản build mới sau khi sửa.

## 8. Thực hành
Tạo kế hoạch triển khai cho ứng dụng React nhỏ có trang danh sách và trang chi tiết dùng React Router. Ghi các lệnh hoặc cấu hình phù hợp với dự án của bạn.

- [ ] Xác định script build và thư mục đầu ra trong `package.json`.
- [ ] Chọn một biến môi trường công khai cho địa chỉ API; xác nhận không đưa bí mật vào bundle.
- [ ] Mô tả quy tắc fallback để URL chi tiết tải trực tiếp được.
- [ ] Viết danh sách ít nhất bốn kiểm tra sau triển khai, gồm tải lại URL con và một thao tác dữ liệu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý: dùng script build của dự án, với Vite thường là `npm run build`, rồi publish thư mục `dist`. Cấu hình `VITE_API_BASE_URL` trước lúc build. Thiết lập hosting trả `index.html` cho route ứng dụng chưa có tệp tương ứng. Sau triển khai, mở trang chủ, tải lại danh sách, tải lại URL chi tiết, thực hiện thao tác gọi API và xem console cùng Network. Không đưa khóa bí mật vào biến `VITE_`.

</details>

## 9. Những lỗi thường gặp
- **Nhầm máy chủ phát triển với hosting production** — máy chủ phát triển hỗ trợ viết mã; hosting production phục vụ đầu ra đã build.
- **Nhầm build thành triển khai** — build chỉ tạo tệp; cần đưa đúng thư mục đầu ra lên dịch vụ hosting.
- **Nhầm route phía client với đường dẫn tệp trên máy chủ** — React Router xử lý sau khi HTML tải; hosting cần fallback cho URL sâu.
- **Nhầm biến môi trường với bí mật an toàn** — biến được đóng gói vào trình duyệt có thể bị xem; không lưu thông tin xác thực riêng tư ở đó.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả đường đi từ mã nguồn React đến giao diện người dùng trên hosting.
2. Vì sao URL con cần fallback khi ứng dụng dùng định tuyến phía client?
3. Hãy giải thích thời điểm biến môi trường của Vite được đưa vào mã trình duyệt và nêu một giới hạn bảo mật.
4. Bạn sẽ kiểm tra những gì để biết ứng dụng đã triển khai đúng các luồng chính?

## 11. Câu hỏi ôn tập

### Câu 1
Mục đích chính của build production là gì?

A. Tạo ra các tài nguyên đã đóng gói để hosting phục vụ người dùng  
B. Tự động kiểm thử mọi luồng nghiệp vụ của ứng dụng  
C. Lưu toàn bộ dữ liệu ứng dụng vào cơ sở dữ liệu của trình duyệt  
D. Thay thế việc cấu hình dịch vụ hosting và tên miền  

**Đáp án:** A. **Giải thích:** Build tạo đầu ra để phục vụ; nó không tự kiểm thử mọi nghiệp vụ hay thay thế hosting.

### Câu 2
Trong dự án Vite, cách đọc biến môi trường phía trình duyệt nào dưới đây phù hợp?

A. `process.env.SECRET_KEY` trong component mà không cần cấu hình  
B. `import.meta.env.VITE_API_BASE_URL` với giá trị cấu hình không bí mật  
C. `window.serverEnvironment.API_URL` do trình duyệt tự cung cấp  
D. `localStorage.VITE_API_BASE_URL` trước khi chạy build  

**Đáp án:** B. **Giải thích:** Vite cung cấp biến phía client qua `import.meta.env`; tiền tố `VITE_` dùng để phơi bày biến cho bundle, nên giá trị không được là bí mật.

### Câu 3
Vì sao hosting tĩnh cần fallback về `index.html` cho ứng dụng dùng React Router?

A. Để trình duyệt tự biên dịch JSX mỗi lần đổi trang  
B. Để biến mọi lỗi API thành phản hồi thành công  
C. Để URL sâu tải entry của ứng dụng rồi router chọn giao diện  
D. Để xóa mọi tệp tĩnh cũ khỏi máy chủ mỗi lần tải lại  

**Đáp án:** C. **Giải thích:** Khi URL sâu được mở trực tiếp, fallback giúp tải ứng dụng; React Router sau đó chọn giao diện tương ứng.

### Câu 4
Khi nào thường cần tạo lại build nếu biến môi trường Vite dùng trong bundle thay đổi?

A. Chỉ sau khi người dùng xóa bộ nhớ đệm trình duyệt  
B. Chỉ khi thay đổi tên component React  
C. Không cần, vì hosting luôn sửa nội dung bundle sau triển khai  
D. Khi giá trị được thay đổi sau build và cần xuất hiện trong bundle mới  

**Đáp án:** D. **Giải thích:** Giá trị client thường được thay thế lúc build; muốn bundle dùng giá trị mới thì cần tạo và triển khai đầu ra mới.

### Câu 5
Sau triển khai, nhóm cần kiểm tra những việc nào? (chọn nhiều)

A. Tải lại trực tiếp một URL con do router quản lý  
B. Xem console và Network khi thực hiện thao tác cốt lõi  
C. Chỉ xác nhận trang chủ mở được rồi kết luận mọi luồng đúng  
D. Kiểm tra API có dùng đúng cấu hình môi trường hay không  

**Đáp án:** A, B, D. **Giải thích:** Cần kiểm tra URL sâu, lỗi trình duyệt và cấu hình API; chỉ mở trang chủ chưa đủ để xác nhận các luồng.

### Câu 6
Đúng hay sai: Mọi biến môi trường được đóng gói vào mã trình duyệt đều có thể xem là bí mật vì người dùng không truy cập được máy chủ build.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã phía trình duyệt được tải về máy người dùng và có thể kiểm tra; không nên nhúng bí mật vào bundle.

### Câu 7
Giả sử trang danh sách mở được khi điều hướng từ trang chủ, nhưng tải lại trực tiếp URL `/products/42` trả 404. Nêu nguyên nhân có khả năng cao và một hướng xử lý.

**Đáp án:** Hosting chưa cấu hình fallback cho route phía client nên máy chủ tìm tệp tương ứng với URL và trả 404 trước khi React chạy. Cấu hình route ứng dụng trả về `index.html`, đồng thời giữ việc phục vụ đúng các tệp tĩnh.

## 12. Tóm tắt kiến thức
- Build production tạo đầu ra tĩnh để triển khai; nó không thay cho kiểm tra nghiệp vụ.
- Cấu hình biến môi trường phải phù hợp với cách công cụ build đưa giá trị vào bundle.
- Biến phía trình duyệt có thể bị xem, nên không đặt thông tin bí mật vào đó.
- Hosting tĩnh cần fallback phù hợp để URL sâu của React Router tải được ứng dụng.
- Sau triển khai, kiểm tra URL, tương tác chính, API, console và tài nguyên mạng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa ReactJS: Từ nền tảng đến ứng dụng frontend
- Vite: Environment Variables and Modes
- Vite: Building for Production
- React Router: Deployment

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Chất lượng và hoàn thiện](./05-on-tap-chat-luong-va-hoan-thien.md) để hệ thống lại kiểm thử, khả năng truy cập, hiệu năng và quy trình triển khai.
