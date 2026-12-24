---
id: "webdev--31"
title: "Cài đặt môi trường và công cụ phát triển"
description: "Bạn sẽ biết cách chọn và cài công cụ phù hợp, chạy một chương trình nhỏ, quản lý dự án, dependency, biến môi trường và gỡ lỗi cơ bản."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "cong-cu", "moi-truong-phat-trien"]
objectives:
  - "Giải thích vai trò của trình soạn thảo, terminal, runtime hoặc SDK và debugger."
  - "Liệt kê các bước chuẩn bị và xác nhận môi trường cho một ngôn ngữ đã chọn."
  - "Vận dụng terminal để điều hướng thư mục và chạy chương trình nhỏ."
  - "Phân biệt dependency với biến môi trường và mô tả cách gỡ lỗi cơ bản."
prerequisites:
  - "Rust: ownership, xử lý lỗi và ứng dụng backend"
assessment: true
---

# Cài đặt môi trường và công cụ phát triển

> [!SUMMARY] Tóm tắt nhanh
> Môi trường phát triển gồm trình soạn thảo, terminal, runtime hoặc SDK cùng các công cụ hỗ trợ chạy và kiểm tra chương trình. Nắm quy trình cài đặt và xác nhận từng phần giúp bạn bắt đầu dự án có thể lặp lại, dễ tìm lỗi và sẵn sàng cộng tác.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Sau khi học Java, C#, PHP và Rust, bạn đã gặp các cách tổ chức và chạy chương trình khác nhau. Trước khi làm ứng dụng backend, cần chuẩn bị máy để viết mã, gọi công cụ dòng lệnh và chạy đúng bộ công cụ của ngôn ngữ đã chọn. Cấu hình không chỉ là cài một ứng dụng: dự án còn cần thư mục rõ ràng, thư viện phụ thuộc và cách cung cấp thiết lập khi chạy. Bài này giúp bạn biến máy tính thành môi trường có thể dùng nhất quán; Git và cộng tác mã nguồn sẽ được học ở bài kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của trình soạn thảo, terminal, runtime hoặc SDK và debugger.
- [ ] Liệt kê các bước chuẩn bị và xác nhận môi trường cho một ngôn ngữ đã chọn.
- [ ] Vận dụng terminal để điều hướng thư mục và chạy chương trình nhỏ.
- [ ] Phân biệt dependency với biến môi trường và mô tả cách gỡ lỗi cơ bản.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ các ý trong [Rust: ownership, xử lý lỗi và ứng dụng backend](./08-rust-ownership-xu-ly-loi-va-ung-dung-backend.md): mã nguồn cần được công cụ phù hợp biên dịch hoặc thực thi; lỗi có thể xuất hiện trước khi chạy hoặc trong lúc chạy; và một dịch vụ backend thường cần cấu hình theo môi trường. Những khái niệm này cũng áp dụng khi chọn Java, C#, PHP hoặc một ngôn ngữ khác.

## 4. Thử đoán trước

1. Vì sao cài trình soạn thảo chưa chắc đã đủ để chạy chương trình?
2. Nếu chương trình cần một thư viện ngoài, thông tin nào giúp người khác cài đúng thư viện đó?
3. Khi chương trình không thấy cấu hình bí mật, bạn sẽ kiểm tra mã nguồn hay cách khởi chạy trước?

## 5. Kiến thức cốt lõi

### 5.1. Các thành phần của môi trường

**Development environment** (môi trường phát triển) là tập hợp công cụ và cấu hình giúp viết, chạy, kiểm tra và sửa chương trình. Các thành phần thường gặp:

- **Code editor** (trình soạn thảo mã) dùng để tạo và sửa tệp. Một số trình soạn thảo có tô màu cú pháp, gợi ý và tích hợp công cụ mở rộng.
- **Terminal** (cửa sổ dòng lệnh) nhận lệnh để đi tới thư mục, chạy chương trình hoặc công cụ dự án. Các lệnh cụ thể có thể khác theo hệ điều hành.
- **Runtime** (môi trường thực thi) cung cấp khả năng chạy chương trình; **SDK** (bộ công cụ phát triển phần mềm) thường bao gồm trình biên dịch và công cụ cần để xây dựng phần mềm.
- **Package manager** (trình quản lý gói) giúp khai báo, tải và quản lý thư viện mà dự án sử dụng.
- **Debugger** (công cụ gỡ lỗi) cho phép dừng chương trình tại điểm chọn, xem giá trị và đi từng bước qua mã.

Với Java, C# và Rust, người học thường cần bộ công cụ phát triển tương ứng; PHP cần trình thông dịch PHP để chạy mã phía máy chủ. Trình soạn thảo hỗ trợ các ngôn ngữ này nhưng không thay thế runtime hay SDK.

### 5.2. Quy trình cài đặt có thể kiểm chứng

Chọn một ngôn ngữ cho bài tập hiện tại, sau đó làm theo chuỗi dưới đây. Hãy dùng hướng dẫn cài đặt chính thức của ngôn ngữ và hệ điều hành mình đang dùng, vì tên gói, cách cấu hình đường dẫn lệnh và phiên bản hỗ trợ có thể đổi.

```mermaid
flowchart TD
    A["Chọn ngôn ngữ và dự án"] --> B["Cài runtime hoặc SDK"]
    B --> C["Xác nhận lệnh trong terminal"]
    C --> D["Tạo thư mục và tệp thử"]
    D --> E["Chạy chương trình"]
    E --> F["Thêm dependency khi cần"]
    F --> G["Kiểm tra cấu hình và gỡ lỗi"]
```

Cài xong, mở terminal mới và gọi lệnh xem phiên bản mà công cụ cung cấp. Nếu terminal báo không nhận diện lệnh, có thể công cụ chưa được cài, đường dẫn thực thi chưa nằm trong cấu hình hệ thống, hoặc cửa sổ terminal chưa nạp cấu hình mới. Chỉ chuyển sang tạo dự án khi đã xác nhận công cụ phù hợp có thể được gọi.

### 5.3. Thư mục dự án, dependency và cấu hình

**Project directory** (thư mục dự án) là nơi chứa mã nguồn và tệp cần thiết cho một ứng dụng. Tách từng dự án vào thư mục riêng giúp lệnh chạy đúng vị trí, hạn chế trộn tệp và dễ mở dự án bằng trình soạn thảo. Mỗi ngôn ngữ có quy ước riêng, nhưng một dự án thường có tệp mã nguồn, tệp mô tả cấu hình hoặc dependency, và đôi khi có thư mục kiểm thử.

**Dependency** (thư viện phụ thuộc) là mã hoặc gói mà ứng dụng cần để cung cấp chức năng. Tệp khai báo dependency giúp công cụ dự án biết cần những gì; khi có tệp khóa phiên bản, nó có thể giúp tái tạo tập gói nhất quán hơn. Không nên tự chép thư viện vào nhiều vị trí nếu trình quản lý gói đã có cơ chế quản lý.

**Environment variable** (biến môi trường) là giá trị cấu hình được truyền vào tiến trình từ môi trường chạy. Có thể dùng cho cổng dịch vụ hoặc thông tin kết nối, để cùng mã nguồn chạy với các thiết lập khác nhau. Tên và cách đọc biến môi trường phụ thuộc ngôn ngữ và framework.

| Thành phần | Câu hỏi nó trả lời | Ví dụ vai trò |
|---|---|---|
| Runtime hoặc SDK | Máy cần gì để chạy hoặc xây dựng mã? | Thực thi chương trình, biên dịch |
| Dependency | Dự án cần thêm thư viện nào? | Mã hỗ trợ chức năng cụ thể |
| Biến môi trường | Lần chạy này dùng cấu hình nào? | Cổng hoặc thông tin kết nối |
| Debugger | Chương trình đang đi qua nhánh nào? | Dừng tại điểm đặt trước |

## 6. Giải thích chi tiết

Việc cài đặt nên bắt đầu từ nhu cầu của dự án, không phải từ số lượng công cụ. Nếu đang học Rust, hãy cài bộ công cụ Rust; nếu đang theo Java, hãy chuẩn bị bộ phát triển Java. Công cụ mở rộng trong trình soạn thảo có thể thêm gợi ý hoặc nút chạy, nhưng lệnh chạy thật vẫn dựa trên công cụ của ngôn ngữ. Tách hai vai trò này giúp khoanh vùng sự cố: trình soạn thảo không tô màu thì có thể là vấn đề hỗ trợ ngôn ngữ; terminal không chạy được chương trình thì kiểm tra bộ công cụ và đường dẫn trước.

**Command line** (dòng lệnh) hữu ích vì cho biết chính xác lệnh nào đã chạy trong thư mục nào. Thao tác cơ bản gồm xem thư mục hiện tại, liệt kê tệp, chuyển thư mục, rồi gọi công cụ. Tên lệnh như `pwd`, `ls` hoặc `cd` phổ biến trong một số shell; Windows PowerShell có lệnh tương đương và hỗ trợ nhiều bí danh. Đọc thông báo lỗi đầy đủ thường cho biết lệnh không tồn tại, đang ở sai thư mục, hoặc chương trình không tìm thấy tệp.

> [!TIP] Đi từng bước
> Sau mỗi lần cài một thành phần, chạy lệnh xác nhận hoặc chương trình tối thiểu trước khi cài tiếp phần khác. Khi có lỗi, bạn sẽ biết thay đổi gần nhất nằm ở đâu.

**Environment configuration** (cấu hình môi trường) tách giá trị thay đổi theo nơi chạy khỏi logic chương trình. Chẳng hạn, ứng dụng có thể đọc cổng từ biến môi trường thay vì cố định trong mã. Cấu hình như mật khẩu hay khóa truy cập cần được giữ bí mật; không đưa chúng vào mã nguồn hoặc tệp được chia sẻ công khai. Khi phát triển cục bộ, hãy dùng cách lưu cấu hình được dự án hướng dẫn và kiểm tra quyền truy cập phù hợp.

> [!WARNING] Giữ bí mật
> Không ghi mật khẩu cơ sở dữ liệu, khóa API hoặc thông tin xác thực vào mã mẫu, ảnh chụp màn hình hay kho mã dùng chung. Nếu nghi ngờ đã để lộ, hãy thu hồi hoặc thay thông tin đó theo quy trình của dịch vụ.

**Debugging** (gỡ lỗi) là quá trình tìm nguyên nhân khiến chương trình cho kết quả sai hoặc không chạy. Bắt đầu bằng cách tái hiện lỗi, đọc thông báo, xác định tệp và dòng liên quan. Nếu chưa rõ luồng dữ liệu, đặt breakpoint (điểm dừng), chạy lại, quan sát giá trị biến và bước qua từng lệnh. Sau đó sửa nguyên nhân, chạy lại tình huống gây lỗi và thử một tình huống bình thường. Debugger hỗ trợ quan sát trạng thái, nhưng không tự quyết định logic mong muốn là gì.

> [!NOTE] Khác biệt phiên bản
> Lệnh tạo dự án, tên tệp và cách cấu hình debugger khác nhau theo ngôn ngữ, hệ điều hành, phiên bản và công cụ. Dùng hướng dẫn phù hợp với stack đang học; các bước khái niệm trong bài vẫn giữ nguyên.

## 7. Ví dụ minh họa

Giả sử bạn muốn tạo chương trình backend nhỏ bằng Rust để xác nhận máy đã sẵn sàng.

1. Tạo một thư mục riêng cho dự án và mở terminal tại thư mục đó. Làm vậy để các lệnh tiếp theo tác động lên đúng dự án.
2. Cài bộ công cụ Rust theo hướng dẫn phù hợp với hệ điều hành. Mở terminal mới và gọi lệnh kiểm tra phiên bản của trình biên dịch. Nếu lệnh không được nhận diện, kiểm tra cài đặt và đường dẫn thực thi trước.
3. Tạo một dự án tối thiểu bằng công cụ dự án Rust, rồi mở thư mục đó trong trình soạn thảo. Cấu trúc do công cụ tạo ra giúp bạn có điểm bắt đầu nhất quán.
4. Chạy dự án bằng lệnh của công cụ Rust. Nếu biên dịch thành công, môi trường đã xử lý được mã nguồn cơ bản; thông báo lỗi sẽ giúp phân biệt lỗi cú pháp với lỗi cấu hình.
5. Chưa thêm dependency nếu chương trình chưa cần thư viện ngoài. Khi cần, khai báo gói bằng trình quản lý gói của dự án để danh sách phụ thuộc được ghi nhận.
6. Nếu chương trình cần cổng hoặc cấu hình kết nối, đọc giá trị từ biến môi trường. Đặt breakpoint ở đoạn đọc cấu hình để xem chương trình nhận được giá trị nào, nhưng không hiển thị bí mật trong log.

Quy trình này xác nhận từng mắt xích: công cụ có thể gọi, dự án có cấu trúc, mã có thể chạy và cấu hình có đường vào rõ ràng.

## 8. Thực hành

**Đề bài:** Chọn Java, C#, PHP hoặc Rust mà bạn đã học. Tạo một thư mục thử nghiệm, xác nhận công cụ cần thiết, chạy chương trình nhỏ, rồi viết vài dòng ghi lại cách dự án nhận dependency và cấu hình môi trường. Không đưa thông tin bí mật vào tệp.

- [ ] Tạo thư mục riêng và mở terminal tại đó.
- [ ] Gọi lệnh kiểm tra phiên bản của runtime hoặc SDK phù hợp.
- [ ] Tạo và chạy chương trình tối thiểu bằng công cụ của ngôn ngữ.
- [ ] Tìm tệp khai báo dependency của dự án hoặc ghi rõ dự án chưa cần dependency.
- [ ] Ghi cách đặt một biến môi trường thử nghiệm và cách chương trình đọc nó.
- [ ] Nếu có lỗi, ghi thông báo chính, vị trí lỗi và bước kiểm tra đã dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kết quả đạt yêu cầu có thư mục riêng, terminal gọi được bộ công cụ đã chọn và chương trình tối thiểu chạy qua công cụ đó. Ghi lại tên tệp quản lý dự án hoặc dependency theo quy ước ngôn ngữ; nếu chưa có thư viện ngoài, nêu rõ điều đó. Với biến môi trường, ghi tên biến thử nghiệm và vị trí đọc trong chương trình, không ghi giá trị nhạy cảm. Nếu lỗi xuất hiện, phân loại nó là lỗi cài đặt, sai thư mục, lỗi mã hay thiếu cấu hình trước khi sửa.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trình soạn thảo với runtime** — trình soạn thảo giúp viết mã; runtime hoặc SDK mới thực thi hay xây dựng chương trình.
- **Nhầm dependency với biến môi trường** — dependency là gói mã mà dự án cần; biến môi trường là giá trị cấu hình của một lần chạy.
- **Nhầm cài xong với xác nhận xong** — cài đặt chưa bảo đảm terminal gọi được công cụ; hãy kiểm tra phiên bản và chạy thử.
- **Nhầm debugger với công cụ sửa mã tự động** — debugger cho thấy trạng thái và luồng thực thi; lập trình viên vẫn phải xác định, sửa nguyên nhân.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích môi trường phát triển gồm những thành phần nào và vai trò mỗi thành phần.
2. Hãy mô tả các bước từ cài runtime hoặc SDK tới chạy một chương trình tối thiểu.
3. Hãy phân biệt dependency với biến môi trường bằng một tình huống cụ thể.
4. Hãy nêu cách bạn dùng terminal và debugger để tìm lỗi khi chương trình không chạy như dự kiến.

## 11. Câu hỏi ôn tập

### Câu 1

Vai trò chính của runtime hoặc SDK trong môi trường phát triển là gì?

A. Cung cấp khả năng chạy hoặc xây dựng chương trình  
B. Lưu mọi mật khẩu của ứng dụng vào mã nguồn  
C. Thay thế hoàn toàn thư mục dự án  
D. Tự quyết định yêu cầu nghiệp vụ của ứng dụng  

**Đáp án:** A. **Giải thích:** Runtime hoặc SDK hỗ trợ thực thi hoặc xây dựng mã. Trình soạn thảo không thay thế vai trò này; thư mục và thông tin xác thực cũng không phải chức năng của bộ công cụ.

### Câu 2

Điều gì nên được kiểm tra khi terminal không nhận diện lệnh của runtime vừa cài?

A. Đổi toàn bộ tên thư mục thành tên ngắn  
B. Kiểm tra cài đặt, đường dẫn thực thi và mở terminal mới  
C. Xóa mọi dependency khỏi dự án  
D. Thêm lệnh đó vào mã nguồn ứng dụng  

**Đáp án:** B. **Giải thích:** Công cụ có thể chưa cài đúng hoặc đường dẫn chưa được nạp vào terminal hiện tại. Các lựa chọn khác không xử lý nguyên nhân thường gặp ở môi trường lệnh.

### Câu 3

Dependency trong một dự án là gì?

A. Giá trị bí mật được truyền vào tiến trình khi chạy  
B. Điểm dừng để quan sát biến trong debugger  
C. Thư viện hoặc gói mà dự án cần để cung cấp chức năng  
D. Cửa sổ lệnh dùng để chuyển thư mục  

**Đáp án:** C. **Giải thích:** Dependency là gói mã mà dự án phụ thuộc vào. Biến cấu hình, breakpoint và terminal có vai trò riêng.

### Câu 4

Biến môi trường có thể giúp dự án giải quyết việc gì? (chọn nhiều)

A. Lưu cấu hình thay đổi theo lần chạy hoặc nơi triển khai  
B. Thay thế trình biên dịch của ngôn ngữ  
C. Cung cấp giá trị cấu hình mà không cố định trong logic mã  
D. Tạo breakpoint trong mọi trình soạn thảo  

**Đáp án:** A, C. **Giải thích:** Biến môi trường truyền cấu hình cho tiến trình và giúp tách thiết lập khỏi logic. Nó không thay trình biên dịch và không phải cơ chế đặt breakpoint.

### Câu 5

Đúng hay sai: Cài tiện ích hỗ trợ ngôn ngữ vào trình soạn thảo luôn thay thế được runtime hoặc SDK.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tiện ích có thể hỗ trợ viết mã, nhưng việc thực thi hoặc xây dựng thường vẫn cần runtime hoặc SDK tương ứng.

### Câu 6

Debugger hữu ích nhất khi nào?

A. Khi cần tải dependency mà dự án khai báo  
B. Khi cần biết chương trình đi qua nhánh nào và biến đang có giá trị gì  
C. Khi cần đổi tên thư mục dự án hàng loạt  
D. Khi cần lưu thông tin đăng nhập trong mã nguồn  

**Đáp án:** B. **Giải thích:** Debugger cho phép dừng và quan sát trạng thái chương trình. Quản lý gói, thư mục và bí mật thuộc các việc khác.

### Câu 7

Nêu một quy trình ngắn để xác nhận môi trường phát triển đã sẵn sàng cho một ngôn ngữ bạn chọn. **Đáp án:** Tôi cài runtime hoặc SDK phù hợp, mở terminal mới và xác nhận công cụ gọi được. Sau đó tôi tạo một dự án nhỏ, chạy chương trình tối thiểu và kiểm tra cách dự án khai báo dependency cùng cấu hình cần thiết.

## 12. Tóm tắt kiến thức

- Môi trường phát triển kết hợp trình soạn thảo, terminal, runtime hoặc SDK và công cụ hỗ trợ.
- Cần xác nhận công cụ có thể gọi được và chạy một chương trình tối thiểu sau khi cài.
- Thư mục dự án giúp gom mã và cấu hình; trình quản lý gói theo dõi dependency.
- Biến môi trường cung cấp cấu hình cho tiến trình; thông tin bí mật cần được bảo vệ.
- Debugger giúp quan sát luồng chạy và giá trị biến để tìm nguyên nhân lỗi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Lập trình web từ frontend cơ bản đến backend
- Tài liệu hướng dẫn chính thức về runtime hoặc SDK của ngôn ngữ đã chọn
- Tài liệu terminal và trình quản lý gói của ngôn ngữ đã chọn
- Khái niệm biến môi trường và gỡ lỗi chương trình

## 14. Bài học tiếp theo

Học tiếp [Git và cộng tác mã nguồn](./10-git-va-cong-tac-ma-nguon.md) để theo dõi thay đổi, lưu lịch sử và phối hợp trên dự án đã thiết lập.
