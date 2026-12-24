---
id: "react--06"
title: "Tạo và chạy dự án React với CodeSandbox hoặc Vite"
description: "Bạn sẽ tạo, chạy và chọn môi trường phù hợp để bắt đầu một dự án React bằng CodeSandbox hoặc Vite."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["reactjs", "frontend", "vite", "codesandbox"]
objectives:
  - "Giải thích vai trò của CodeSandbox và Vite khi khởi tạo dự án React."
  - "So sánh môi trường trực tuyến và dự án cục bộ theo cài đặt, tốc độ bắt đầu và mức tùy chỉnh."
  - "Liệt kê và vận dụng các lệnh cơ bản để tạo, cài đặt và chạy dự án Vite."
  - "Chọn môi trường phù hợp với điều kiện học tập và nhu cầu phát triển."
prerequisites:
  - "JSX, useState, kết xuất danh sách và tư duy khai báo"
assessment: true
---

# Tạo và chạy dự án React với CodeSandbox hoặc Vite
> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn chọn môi trường trực tuyến hoặc cục bộ, rồi đưa một dự án React đến trạng thái chạy được. Biết quy trình giúp bạn tập trung vào giao diện thay vì mắc kẹt ở bước thiết lập.

## 1. Tổng quan
Ở bài [JSX, useState, kết xuất danh sách và tư duy khai báo](./01-jsx-usestate-ket-xuat-danh-sach-va-tu-duy-khai-bao.md), bạn đã làm quen với cách viết giao diện React. Bây giờ ta cần một nơi để lưu mã, cài thư viện và xem ứng dụng hoạt động. Có thể bắt đầu ngay trên trình duyệt bằng CodeSandbox hoặc tạo dự án trên máy bằng Vite. Hai cách đều phục vụ việc phát triển React nhưng khác nhau về cài đặt, khả năng tùy chỉnh và mức kiểm soát. Bài này giúp bạn chọn cách phù hợp và biết chuỗi thao tác tối thiểu.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của CodeSandbox và Vite khi khởi tạo dự án React.
- [ ] So sánh môi trường trực tuyến và dự án cục bộ theo cài đặt, tốc độ bắt đầu và mức tùy chỉnh.
- [ ] Liệt kê và vận dụng các lệnh cơ bản để tạo, cài đặt và chạy dự án Vite.
- [ ] Chọn môi trường phù hợp với điều kiện học tập và nhu cầu phát triển.

## 3. Kiến thức cần chuẩn bị
Bạn nên biết JSX, state và cách React kết xuất danh sách từ bài trước. Nhớ rằng mã React cần được một môi trường phát triển đóng gói và phục vụ cho trình duyệt; trình duyệt không tự chạy trực tiếp mọi cấu trúc JavaScript của dự án. **Dependency** (thư viện phụ thuộc) là gói mã mà dự án cần để hoạt động, chẳng hạn React.

## 4. Thử đoán trước
1. Nếu máy tính không cho cài phần mềm, bạn có thể bắt đầu viết React bằng cách nào?
2. Lệnh nào thường dùng để khởi chạy máy chủ phát triển của dự án Vite?
3. Lưu mã trong dự án cục bộ có thể giúp giao diện đang mở thay đổi ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Môi trường trực tuyến CodeSandbox
**CodeSandbox** là môi trường phát triển chạy trong trình duyệt. Bạn truy cập `react.new` để mở một React workspace (không gian dự án React), rồi viết và chạy mã trực tiếp trên web. Cách này không yêu cầu cài Node.js hay trình soạn thảo trên máy trước khi bắt đầu.

CodeSandbox phù hợp với người mới muốn thử JSX và component nhanh, hoặc khi máy tính bị giới hạn cài phần mềm, như máy ở công ty hay thư viện. Đổi lại, mức tùy chỉnh có thể bị giới hạn bởi môi trường trực tuyến và những gì môi trường đó cung cấp.

### 5.2. Dự án cục bộ với Vite
Dự án cục bộ nằm trong thư mục trên máy của bạn. Bạn dùng một trình soạn thảo như VS Code để sửa tệp, và cài **Node.js** để chạy các công cụ JavaScript. **Vite** là công cụ tạo và phục vụ ứng dụng trong quá trình phát triển; tài liệu khóa học gợi ý Vite thay vì Create React App, một lựa chọn cũ hơn.

Lệnh khởi tạo phổ biến là:

```bash
npm create vite@latest
```

Lệnh này khởi chạy trình tạo dự án. Chọn tên dự án, framework React và biến thể phù hợp khi trình tạo hỏi. Sau đó vào thư mục được tạo, cài thư viện và chạy ứng dụng.

### 5.3. So sánh hai lựa chọn

| Tiêu chí | CodeSandbox | Dự án cục bộ với Vite |
|---|---|---|
| Cài đặt | Không cần cài phần mềm trên máy để bắt đầu | Cần cài Node.js |
| Bắt đầu nhanh | Rất nhanh, mở workspace trên web | Mất vài phút để tạo và cài đặt |
| Tùy chỉnh sâu | Có giới hạn theo môi trường | Tùy chỉnh toàn bộ dự án và công cụ |
| Dùng editor riêng | Không cần editor cục bộ | Có thể dùng VS Code hoặc editor khác |
| Nơi làm việc | Trình duyệt | Thư mục trên máy |

Không có lựa chọn duy nhất đúng cho mọi tình huống. Hãy chọn theo quyền cài phần mềm, kết nối mạng, nhu cầu lưu trữ và mức kiểm soát bạn cần.

### 5.4. Chu trình làm việc cục bộ

```mermaid
flowchart LR
A["Tạo dự án bằng Vite"] --> B["Mở thư mục trong VS Code"]
B --> C["Cài thư viện bằng npm install"]
C --> D["Chạy npm run dev"]
D --> E["Sửa mã và lưu"]
E --> F["Trang phát triển cập nhật"]
```

Đây là chu trình lặp: khởi tạo một lần, sau đó sửa và lưu nhiều lần. Vite cung cấp máy chủ phát triển để trình duyệt tải ứng dụng; khi bạn lưu mã, trang thường tự cập nhật để phản ánh thay đổi.

## 6. Giải thích chi tiết

### Vì sao cần cài thư viện?
Sau khi tạo dự án, tệp cấu hình mô tả các gói mà ứng dụng sử dụng. Chạy `npm install` để npm tải và chuẩn bị các dependency của dự án. Lệnh này thường cần thực hiện sau khi tạo dự án lần đầu, hoặc khi dự án được sao chép sang máy mới và chưa có thư mục thư viện cục bộ.

### Các lệnh thường dùng

```bash
npm create vite@latest
cd vite-project
npm install
npm run dev
```

Tên thư mục `vite-project` là tên ví dụ của dự án; nếu bạn đặt tên khác, hãy `cd` vào đúng thư mục đó. `npm run dev` chạy script có tên `dev` được khai báo trong cấu hình dự án. Vite thường in địa chỉ máy chủ phát triển ở terminal; mở địa chỉ đó trong trình duyệt để xem ứng dụng.

> [!TIP] Mẹo
> Chạy lệnh trong terminal tại thư mục dự án. Nếu terminal báo không tìm thấy `package.json`, hãy kiểm tra bạn đã chuyển vào đúng thư mục bằng `cd` chưa.

> [!WARNING] Cảnh báo
> `npm run dev` chỉ khởi chạy máy chủ phục vụ phát triển. Đây không phải lệnh tạo bản build để triển khai ứng dụng lên môi trường thật.

### Tự cập nhật có nghĩa gì?
**Hot reload** (cập nhật nóng) là khả năng công cụ phát triển phản ánh thay đổi mã lên trang khi tệp được lưu. Với React, cơ chế này thường giữ trải nghiệm chỉnh sửa nhanh; trong một số thay đổi, trang có thể tải lại. Tính năng này không có nghĩa ứng dụng đã được lưu lên mạng công khai.

> [!NOTE] Ghi chú
> CodeSandbox cũng có thể tự cập nhật khi bạn sửa mã. Bảng so sánh tập trung vào khác biệt về cài đặt và mức tùy chỉnh; chi tiết giao diện có thể thay đổi theo phiên bản dịch vụ.

### Chọn cách nào?
Nếu bạn muốn bắt đầu ngay, máy không thể cài công cụ hoặc chỉ cần làm thử một ví dụ nhỏ, CodeSandbox giảm bước thiết lập. Nếu bạn muốn làm quen workflow thực tế, quản lý tệp, cài gói và tùy chỉnh công cụ, dự án cục bộ với Vite phù hợp hơn. Bạn có thể học khái niệm React ở cả hai nơi; sự khác biệt chủ yếu nằm ở môi trường làm việc.

Create React App xuất hiện trong tài liệu khóa học như một công cụ tạo dự án khác nhưng cũ hơn. Với bài thực hành mới, dùng Vite theo gợi ý để theo một quy trình đơn giản và phổ biến trong khóa.

## 7. Ví dụ minh họa
Giả sử Linh đang dùng máy tính ở thư viện, nơi không thể cài Node.js. Linh cần thử một component hiển thị danh sách sách.

1. Linh mở `react.new` để vào React workspace trên CodeSandbox. Lý do: môi trường chạy trong trình duyệt, không cần cài công cụ cục bộ.
2. Linh mở tệp component và viết JSX cho danh sách. Lý do: đây là phần học tập chính, không phụ thuộc việc ứng dụng chạy trên máy cá nhân hay workspace trực tuyến.
3. Linh xem kết quả ngay trong trình duyệt và sửa mã nếu giao diện chưa đúng. Lý do: môi trường trực tuyến hỗ trợ vòng lặp viết, chạy, quan sát.
4. Khi chuyển sang máy riêng, Linh có thể tạo dự án bằng Vite, mở thư mục trong VS Code, chạy `npm install`, rồi `npm run dev`. Lý do: workflow cục bộ cho phép kiểm soát thư mục và công cụ sâu hơn.

Ví dụ này cho thấy CodeSandbox là lựa chọn thuận tiện khi bị giới hạn cài đặt; Vite phù hợp khi muốn làm việc với dự án trên máy.

## 8. Thực hành
Tạo một ứng dụng React tối thiểu theo lựa chọn của bạn. Nếu không thể cài phần mềm, dùng CodeSandbox; nếu có thể làm việc cục bộ, dùng Vite.

- [ ] Mở React workspace bằng `react.new` hoặc chạy `npm create vite@latest` và chọn React.
- [ ] Với Vite, vào thư mục dự án, chạy `npm install`, sau đó `npm run dev`.
- [ ] Tìm component chính và đổi một dòng chữ hiển thị.
- [ ] Lưu thay đổi, quan sát trang và ghi lại bạn dùng môi trường nào cùng lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với CodeSandbox, mở workspace React, sửa dòng JSX trong component và quan sát preview cập nhật. Với Vite, sau khi tạo dự án React, chạy `cd vite-project`, `npm install`, `npm run dev`; mở địa chỉ được in ở terminal, sửa JSX và lưu. Nếu dự án mang tên khác, thay `vite-project` bằng tên thư mục thực tế. Cả hai cách đều hoàn thành khi trang hiển thị nội dung đã sửa.

</details>

## 9. Những lỗi thường gặp
- **Nhầm `npm install` với `npm run dev`** — lệnh đầu chuẩn bị thư viện; lệnh sau chạy máy chủ phát triển.
- **Nhầm Vite với VS Code** — Vite là công cụ dự án và phát triển; VS Code là trình soạn thảo để sửa tệp.
- **Nhầm tự cập nhật với triển khai** — trang cập nhật trong môi trường phát triển không đồng nghĩa ứng dụng đã được phát hành công khai.
- **Nhầm tên thư mục ví dụ với tên bắt buộc** — `vite-project` chỉ dùng minh họa; hãy chuyển vào thư mục dự án bạn thực sự tạo.

## 10. Giải thích bằng lời của bạn
1. CodeSandbox là gì và trong tình huống nào bạn sẽ chọn nó?
2. Vì sao dự án Vite cục bộ cần Node.js?
3. Hãy giải thích sự khác nhau giữa `npm install` và `npm run dev`.
4. Việc trang tự cập nhật khi lưu mã giúp ích gì trong lúc phát triển?

## 11. Câu hỏi ôn tập

### Câu 1
Cách nào cho phép bắt đầu viết và chạy React trực tiếp trên trình duyệt mà không cần cài phần mềm cục bộ?

A. CodeSandbox qua `react.new`  
B. VS Code không cài thêm công cụ  
C. `npm run dev` trên máy chưa có dự án  
D. Trình duyệt mở trực tiếp tệp JSX  

**Đáp án:** A. **Giải thích:** CodeSandbox cung cấp React workspace trực tuyến; các lựa chọn còn lại không tự tạo môi trường chạy React như mô tả.

### Câu 2
Điều kiện công cụ nào cần có để làm việc với dự án React cục bộ theo quy trình Vite?

A. Chỉ cần trình duyệt cập nhật mới nhất  
B. Node.js để chạy các công cụ JavaScript  
C. Tài khoản CodeSandbox bắt buộc  
D. Create React App phải cài toàn hệ thống  

**Đáp án:** B. **Giải thích:** Dự án cục bộ dùng Node.js và npm; CodeSandbox không bắt buộc, còn Vite không yêu cầu Create React App.

### Câu 3
Lệnh nào chạy máy chủ phát triển của dự án Vite đã cài dependency?

A. `npm install`  
B. `cd vite-project`  
C. `npm run dev`  
D. `npm create vite@latest`  

**Đáp án:** C. **Giải thích:** Script `dev` khởi động máy chủ phát triển; các lệnh khác lần lượt cài thư viện, đổi thư mục hoặc tạo dự án.

### Câu 4
(chọn nhiều) Những nhận định nào đúng về hai cách tạo dự án React?

A. CodeSandbox giúp bắt đầu mà không cài phần mềm trên máy.  
B. Dự án cục bộ thường cần Node.js.  
C. CodeSandbox luôn cho phép tùy chỉnh sâu hơn dự án cục bộ.  
D. Vite có thể dùng cùng một editor như VS Code.  

**Đáp án:** A, B, D. **Giải thích:** CodeSandbox không cần cài cục bộ; dự án Vite cần Node.js và có thể mở bằng editor riêng. Tùy chỉnh sâu thường linh hoạt hơn ở dự án cục bộ.

### Câu 5
Đúng hay sai: Khi lưu mã trong dự án Vite đang chạy, trang phát triển thường có thể tự cập nhật để phản ánh thay đổi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Vite hỗ trợ cập nhật trong quá trình phát triển khi tệp được lưu, dù một số thay đổi có thể khiến trang tải lại.

### Câu 6
Giả sử máy ở thư viện không cho cài Node.js, lựa chọn nào hợp lý nhất để thử một component React?

A. Cài Vite vào thư mục hệ thống bằng quyền quản trị  
B. Mở tệp JSX trực tiếp như một trang HTML  
C. Dùng CodeSandbox trên trình duyệt  
D. Chạy `npm install` trên máy không có npm  

**Đáp án:** C. **Giải thích:** CodeSandbox chạy trong trình duyệt và phù hợp khi máy bị giới hạn cài đặt; các lựa chọn kia vẫn cần công cụ hoặc không tạo môi trường React đúng cách.

### Câu 7
Hãy nêu ngắn gọn chuỗi thao tác cơ bản để chạy một dự án React cục bộ vừa tạo bằng Vite.

**Đáp án:** Tạo dự án bằng Vite, mở terminal tại thư mục dự án, chạy `npm install` để cài thư viện rồi chạy `npm run dev` để khởi động máy chủ phát triển. Mở địa chỉ được hiển thị để xem ứng dụng.

## 12. Tóm tắt kiến thức
- CodeSandbox cho phép viết và chạy React trong trình duyệt, không cần cài công cụ cục bộ để bắt đầu.
- Vite tạo dự án cục bộ; Node.js và npm phục vụ việc chạy công cụ và cài thư viện.
- Chu trình cơ bản là tạo dự án, vào thư mục, chạy `npm install`, rồi `npm run dev`.
- Khi lưu mã, trang phát triển thường tự cập nhật; điều đó không đồng nghĩa ứng dụng đã triển khai.
- Chọn môi trường theo điều kiện cài đặt và mức tùy chỉnh bạn cần.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa ReactJS: Từ nền tảng đến ứng dụng frontend
- React và JSX
- Vite
- Node.js và npm
- CodeSandbox

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập JavaScript cơ bản và chuẩn bị môi trường thực hành](./03-on-tap-javascript-co-ban-va-chuan-bi-moi-truong.md) để củng cố kiến thức cần dùng trước khi sắp xếp component, props và luồng dữ liệu.
