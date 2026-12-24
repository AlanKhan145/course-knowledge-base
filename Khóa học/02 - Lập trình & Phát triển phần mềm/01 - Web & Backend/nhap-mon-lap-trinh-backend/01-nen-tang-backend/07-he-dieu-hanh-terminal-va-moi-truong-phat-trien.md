---
id: "backend--07"
title: "Hệ điều hành, terminal và môi trường phát triển"
description: "Giải thích cách hệ điều hành quản lý chương trình và cách dùng terminal để chuẩn bị, chạy, quan sát ứng dụng backend."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["backend", "he-dieu-hanh", "terminal", "moi-truong-phat-trien"]
objectives:
  - "Giải thích vai trò của tiến trình, bộ nhớ, tệp, thư mục, quyền truy cập, biến môi trường và cổng mạng."
  - "Phân biệt môi trường phát triển với môi trường chạy dịch vụ."
  - "Vận dụng terminal để điều hướng, chạy chương trình, cài thư viện và đọc log."
  - "Nhận diện rủi ro cơ bản khi cấu hình quyền và biến môi trường."
prerequisites:
  - "Nền tảng lập trình bằng ngôn ngữ backend"
assessment: true
---

# Hệ điều hành, terminal và môi trường phát triển

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích những khái niệm của hệ điều hành mà ứng dụng backend dựa vào, cùng cách dùng terminal để làm việc với chúng. Nắm được chúng giúp bạn chạy chương trình, tìm lỗi và chuẩn bị cấu hình dịch vụ có kiểm soát.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Backend không chạy trong khoảng trống: nó là chương trình được hệ điều hành khởi chạy, cấp tài nguyên và kết nối với các tệp hoặc mạng. Khi ứng dụng không chạy, không tìm thấy cấu hình hay không thể mở cổng, nguyên nhân có thể nằm ở môi trường vận hành chứ không chỉ ở logic code. Terminal là cách gõ lệnh để yêu cầu hệ điều hành thực hiện việc như chuyển thư mục, chạy chương trình hoặc xem thông tin. Bài này nối nền tảng lập trình với các chủ đề Internet và Web sắp học, nhưng tập trung vào máy tính nơi bạn phát triển và chạy backend.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của tiến trình, bộ nhớ, tệp, thư mục, quyền truy cập, biến môi trường và cổng mạng.
- [ ] Phân biệt môi trường phát triển với môi trường chạy dịch vụ.
- [ ] Vận dụng terminal để điều hướng, chạy chương trình, cài thư viện và đọc log.
- [ ] Nhận diện rủi ro cơ bản khi cấu hình quyền và biến môi trường.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Nền tảng lập trình bằng ngôn ngữ backend](./06-nen-tang-lap-trinh-bang-ngon-ngu-backend.md). Bạn nên nhớ chương trình gồm mã lệnh và dữ liệu, còn thư viện cung cấp chức năng có thể dùng lại. Bài này không yêu cầu thuộc lệnh của một hệ điều hành cụ thể; các ví dụ lệnh dùng cú pháp shell phổ biến, có thể khác đôi chút giữa Bash, PowerShell và môi trường khác.

## 4. Thử đoán trước

1. Khi chạy một chương trình, điều gì khiến nó trở thành một tiến trình?
2. Nếu hai ứng dụng cùng muốn lắng nghe một cổng, điều gì có thể xảy ra?
3. Vì sao mật khẩu cơ sở dữ liệu không nên ghi thẳng vào mã nguồn?

## 5. Kiến thức cốt lõi

### 5.1. Hệ điều hành và tiến trình

**Operating system** (hệ điều hành) quản lý phần cứng và cung cấp dịch vụ nền tảng cho chương trình: tạo tiến trình, quản lý bộ nhớ, đọc ghi tệp, kiểm tra quyền và hỗ trợ giao tiếp mạng. Windows, Linux và macOS là các hệ điều hành thường gặp khi phát triển backend.

**Process** (tiến trình) là một lần chạy của chương trình, có trạng thái và tài nguyên riêng do hệ điều hành quản lý. Tệp mã nguồn là thứ được lưu trên đĩa; khi chạy, chương trình trở thành tiến trình. Có thể chạy nhiều tiến trình cùng lúc, chẳng hạn một backend, một cơ sở dữ liệu cục bộ và một trình soạn thảo.

### 5.2. Bộ nhớ, tệp và thư mục

**Memory** (bộ nhớ) là vùng làm việc mà tiến trình dùng khi chạy, bao gồm dữ liệu tạm và trạng thái cần truy cập nhanh. Khi tiến trình kết thúc, dữ liệu chỉ có trong bộ nhớ thường mất; muốn giữ lâu dài cần ghi ra tệp hoặc hệ thống lưu trữ. Bộ nhớ không đồng nghĩa với dung lượng ổ đĩa.

**File** (tệp) lưu nội dung như mã nguồn, cấu hình hoặc log. **Directory** (thư mục) sắp xếp tệp và thư mục con thành cây. Đường dẫn cho biết vị trí của một mục; đường dẫn tương đối được tính từ thư mục hiện tại, còn đường dẫn tuyệt đối chỉ rõ vị trí từ gốc hệ thống tệp.

### 5.3. Quyền truy cập

**File permissions** (quyền truy cập tệp) quy định ai có thể đọc, ghi hoặc thực thi một tệp hay thư mục. Quyền thường thuộc về chủ sở hữu, nhóm và những người dùng khác, dù cách biểu diễn cụ thể tùy hệ điều hành. Chương trình cần đọc tệp cấu hình thì phải có quyền đọc; tiến trình cần ghi log vào thư mục thì cần quyền ghi phù hợp. Cấp quyền quá rộng có thể khiến người hoặc tiến trình không cần thiết sửa hay đọc dữ liệu nhạy cảm.

### 5.4. Biến môi trường và cổng mạng

**Environment variable** (biến môi trường) là giá trị cấu hình được cung cấp cho tiến trình khi chạy, chẳng hạn chế độ chạy, địa chỉ dịch vụ hoặc thông tin xác thực. Tên và cách thiết lập khác nhau theo shell, nhưng ứng dụng thường đọc các giá trị này từ môi trường của chính tiến trình. Không đưa secret thật vào kho mã nguồn; hãy giới hạn người được xem cấu hình và dùng cơ chế quản lý bí mật phù hợp khi triển khai.

**Port** (cổng mạng) là số định danh một điểm giao tiếp mạng trên một máy. Địa chỉ máy và cổng kết hợp giúp hệ điều hành chuyển kết nối đến đúng dịch vụ đang lắng nghe. Cổng không phải thư mục hay một tiến trình, nhưng tiến trình dịch vụ thường yêu cầu hệ điều hành cho phép lắng nghe trên một cổng. Nếu cổng đã được tiến trình khác sử dụng, dịch vụ mới có thể không khởi động được.

### 5.5. Terminal và môi trường backend

**Terminal** (cửa sổ dòng lệnh) cho phép nhập lệnh vào **shell** (chương trình nhận và diễn giải lệnh). Có thể dùng terminal để xem vị trí hiện tại, chuyển thư mục, chạy chương trình, cài thư viện theo hướng dẫn dự án và đọc log. **Log** (nhật ký) là thông tin do ứng dụng hoặc môi trường ghi lại về sự kiện và lỗi; nó hỗ trợ chẩn đoán nhưng có thể chứa dữ liệu nhạy cảm, nên không nên chia sẻ tùy tiện.

**Development environment** (môi trường phát triển) là nơi lập trình viên sửa mã, cài công cụ, chạy thử và gỡ lỗi. **Runtime environment** (môi trường chạy) là nơi tiến trình ứng dụng thực sự phục vụ người dùng hoặc hệ thống khác. Hai môi trường có thể khác nhau về cấu hình, quyền, dữ liệu, hệ điều hành và cách khởi chạy. Vì vậy, chương trình chạy được trên máy cá nhân chưa đảm bảo sẽ chạy được ở nơi triển khai.

| Khái niệm | Vai trò | Ví dụ trong dự án backend |
|---|---|---|
| Tiến trình | Một lần chạy chương trình | Máy chủ API đang hoạt động |
| Bộ nhớ | Lưu dữ liệu tạm khi chạy | Đối tượng request đang được xử lý |
| Tệp và thư mục | Lưu và tổ chức nội dung | Mã nguồn và thư mục log |
| Biến môi trường | Cung cấp cấu hình cho tiến trình | Chế độ chạy hoặc khóa kết nối |
| Cổng mạng | Điểm dịch vụ nhận kết nối | Cổng mà API lắng nghe |

## 6. Giải thích chi tiết

Khi gõ lệnh chạy backend, shell tìm chương trình cần gọi và yêu cầu hệ điều hành khởi tạo tiến trình. Tiến trình chạy trong một thư mục làm việc, nhận cấu hình từ môi trường của nó, dùng bộ nhớ trong lúc xử lý, và có thể đọc hoặc ghi tệp nếu quyền cho phép. Nếu là máy chủ API, nó có thể mở một cổng để chờ request. Khi có lỗi, thông báo trên terminal hoặc log là bằng chứng ban đầu để tìm nguyên nhân.

Các thao tác terminal thường theo chuỗi: xác định thư mục hiện tại, chuyển tới thư mục dự án, cài dependencies theo hướng dẫn, chạy chương trình và quan sát log. Cú pháp lệnh không hoàn toàn đồng nhất. Chẳng hạn lệnh xem thư mục và thiết lập biến môi trường khác nhau giữa Bash và PowerShell; hãy theo tài liệu của dự án và shell đang dùng, thay vì sao chép máy móc.

> [!TIP] Làm từng bước
> Khi lệnh thất bại, đọc cả dòng lệnh và thông báo lỗi. Kiểm tra thư mục hiện tại, tên tệp, quyền, cấu hình và cổng trước khi sửa code.

> [!WARNING] Giữ kín secret
> Log và lịch sử terminal có thể lưu lại dữ liệu đã nhập. Tránh gõ mật khẩu thật trực tiếp vào lệnh, đưa secret vào mã nguồn hoặc dán log chứa token lên nơi công khai.

Một ứng dụng cần nhiều loại tài nguyên nhưng không sở hữu tất cả vô điều kiện. Hệ điều hành phân xử tài nguyên, còn quyền và cấu hình quyết định tiến trình có thể làm gì. Bởi vậy, chạy mọi thứ với quyền cao nhất không phải cách sửa lỗi an toàn: quyền nên đủ cho nhiệm vụ, nhưng không rộng hơn mức cần thiết.

> [!NOTE] Cổng và kết nối
> Một cổng đang mở không tự chứng minh API hoạt động đúng. Dịch vụ phải thực sự lắng nghe, xử lý request và có cấu hình phù hợp; tìm hiểu chi tiết request-response ở các bài về HTTP.

## 7. Ví dụ minh họa

Giả sử bạn vừa tải một dự án API về máy và muốn chạy thử. Mục tiêu là khởi động tiến trình backend mà không nhầm cấu hình hay thư mục.

1. Mở terminal tại thư mục dự án hoặc dùng lệnh điều hướng đến đó. Lý do: các đường dẫn tương đối trong lệnh và cấu hình thường được tính từ thư mục hiện tại.
2. Xem hướng dẫn dự án để biết runtime và lệnh cài thư viện. Cài dependencies bằng công cụ mà dự án quy định; không cài ngẫu nhiên một phiên bản khác vì thư viện là một phần môi trường chạy.
3. Thiết lập cấu hình cần thiết trong môi trường cục bộ. Không đặt mật khẩu dùng thật trong tệp được commit. Lý do: người có quyền đọc kho mã nguồn có thể nhìn thấy nội dung đó.
4. Chạy lệnh khởi động trong terminal. Nếu ứng dụng báo không thể bind cổng, kiểm tra cổng đó có bị tiến trình khác sử dụng hay không, rồi dùng cấu hình cổng được dự án hỗ trợ.
5. Đọc log khởi động. Xác nhận tiến trình đã sẵn sàng và ghi nhận lỗi cụ thể nếu có; không suy luận rằng chỉ vì terminal còn mở thì dịch vụ đã hoạt động.

Mỗi bước kiểm tra một lớp khác nhau: vị trí tệp, thư viện, cấu hình, quyền sử dụng tài nguyên và trạng thái ứng dụng. Trình tự này giúp khoanh vùng lỗi thay vì thay đổi nhiều thứ cùng lúc.

## 8. Thực hành

Tạo một thư mục thử nghiệm cục bộ, không chứa dữ liệu bí mật. Dùng terminal để đến thư mục đó, tạo một tệp văn bản, xem nội dung hoặc danh sách tệp, rồi chạy một chương trình nhỏ mà bạn đã học. Nếu dự án có hướng dẫn cài thư viện, xác định lệnh cài đặt và ghi lại tên công cụ cần dùng; không cài thư viện không rõ nguồn gốc. Cuối cùng, ghi lại một dòng log hoặc thông báo lỗi có liên quan, đã loại bỏ thông tin riêng tư.

- [ ] Xác định thư mục hiện tại.
- [ ] Chuyển đến thư mục thử nghiệm và xác nhận vị trí.
- [ ] Tạo hoặc nhận diện một tệp, phân biệt nó với thư mục chứa nó.
- [ ] Chạy chương trình và quan sát thông báo trong terminal.
- [ ] Nêu một biến cấu hình có thể cần thiết và giải thích vì sao không commit secret.
- [ ] Nêu điều cần kiểm tra nếu máy chủ không khởi động do cổng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm hợp lệ là dùng lệnh tương ứng của shell để in thư mục hiện tại, điều hướng tới thư mục thử nghiệm, liệt kê tệp, rồi gọi trình chạy phù hợp với ngôn ngữ của chương trình. Tên lệnh cụ thể phụ thuộc hệ điều hành và công cụ đã cài, nên hãy đối chiếu hướng dẫn của dự án. Nếu máy chủ không mở được cổng, kiểm tra cấu hình cổng và xem có dịch vụ khác đang dùng nó. Biến như chế độ chạy có thể không nhạy cảm, còn mật khẩu hoặc token là secret và cần được giữ ngoài mã nguồn được chia sẻ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chương trình với tiến trình** — chương trình là mã hoặc tệp có thể chạy; tiến trình là lần chạy đang được hệ điều hành quản lý.
- **Nhầm bộ nhớ với ổ đĩa** — bộ nhớ phục vụ hoạt động khi chạy; tệp trên ổ đĩa thường tồn tại qua lần khởi động lại.
- **Nhầm cổng với địa chỉ máy** — địa chỉ xác định máy hoặc giao diện mạng, cổng giúp phân biệt dịch vụ trên đó.
- **Nhầm môi trường phát triển với môi trường chạy dịch vụ** — máy phát triển phục vụ việc sửa và thử code; môi trường chạy phục vụ vận hành ứng dụng với cấu hình và quyền riêng.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả đường đi từ lệnh khởi chạy đến khi backend trở thành tiến trình.
2. Hãy giải thích sự khác nhau giữa bộ nhớ và một tệp cấu hình.
3. Hãy nêu quan hệ giữa tiến trình backend, cổng mạng và request đến dịch vụ.
4. Hãy giải thích vì sao cấu hình và quyền ở môi trường phát triển có thể khác môi trường chạy dịch vụ.

## 11. Câu hỏi ôn tập

### Câu 1

Điều gì mô tả đúng nhất về tiến trình?

A. Một lần chạy chương trình được hệ điều hành quản lý  
B. Một thư mục chứa các thư viện của dự án  
C. Một cổng mạng dành riêng cho một API  
D. Một bản sao tệp mã nguồn được lưu trên ổ đĩa  

**Đáp án:** A. **Giải thích:** Tiến trình là một lần chạy chương trình. Thư mục, cổng và tệp mã nguồn là các khái niệm khác.

### Câu 2

Khi một API không khởi động vì cổng cấu hình đã được sử dụng, nhận định nào phù hợp nhất?

A. Cần đổi tên thư mục dự án trước khi chạy lại  
B. Có thể một dịch vụ khác đang lắng nghe trên cổng đó  
C. Bộ nhớ của máy chắc chắn đã hết  
D. Tệp mã nguồn đã bị chuyển thành log  

**Đáp án:** B. **Giải thích:** Nhiều dịch vụ không thể cùng bind một địa chỉ và cổng theo cùng cách. Các lựa chọn còn lại không giải thích trực tiếp lỗi cổng.

### Câu 3

Biến môi trường thường hữu ích trong trường hợp nào?

A. Thay thế mọi quyền truy cập của hệ điều hành  
B. Lưu dữ liệu tạm của mọi tiến trình lên ổ đĩa  
C. Cung cấp cấu hình cho tiến trình khi khởi chạy  
D. Định tuyến request đến đúng controller trong mọi framework  

**Đáp án:** C. **Giải thích:** Tiến trình có thể đọc cấu hình từ môi trường. Biến môi trường không thay quyền hệ điều hành, không tự lưu dữ liệu và không quyết định routing của mọi framework.

### Câu 4

Cách nào giúp chẩn đoán lỗi khởi chạy backend có hệ thống? (chọn nhiều)

A. Kiểm tra thư mục hiện tại và đường dẫn dự án  
B. Cấp mọi quyền cho mọi người dùng trước khi đọc lỗi  
C. Đọc thông báo terminal và log liên quan  
D. Kiểm tra cấu hình, quyền cần thiết và khả năng cổng đang bận  

**Đáp án:** A, C, D. **Giải thích:** Vị trí, log, cấu hình, quyền và cổng là những điểm kiểm tra trực tiếp. Cấp quyền rộng tùy tiện làm tăng rủi ro và không xác định nguyên nhân.

### Câu 5

Đúng hay sai: Nếu ứng dụng chạy được trong môi trường phát triển, ứng dụng chắc chắn chạy được trong môi trường phục vụ người dùng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai môi trường có thể khác cấu hình, quyền, hệ điều hành hoặc dependencies, nên kết quả chạy có thể khác.

### Câu 6

Quyền truy cập tệp có thể kiểm soát những thao tác nào? (chọn nhiều)

A. Đọc nội dung  
B. Ghi hoặc sửa nội dung  
C. Thực thi tệp trong những hệ điều hành hỗ trợ quyền này  
D. Tự động xác thực người dùng của website  

**Đáp án:** A, B, C. **Giải thích:** Quyền tệp kiểm soát thao tác với tệp hoặc thư mục. Xác thực người dùng là chức năng của ứng dụng backend.

### Câu 7

Vì sao cần đọc log khi chạy backend bằng terminal?

**Đáp án:** Log cung cấp thông tin về sự kiện và lỗi trong lúc ứng dụng chạy. Đọc log giúp khoanh vùng vấn đề, nhưng cần loại bỏ secret trước khi chia sẻ.

## 12. Tóm tắt kiến thức

- Hệ điều hành quản lý tiến trình, bộ nhớ, tệp, quyền và tài nguyên mạng.
- Tiến trình là một lần chạy chương trình; bộ nhớ chủ yếu phục vụ dữ liệu khi chạy, còn tệp lưu nội dung lâu dài.
- Terminal nhận lệnh qua shell để điều hướng, chạy chương trình, cài thư viện và quan sát log.
- Biến môi trường cung cấp cấu hình cho tiến trình; secret cần được giữ khỏi mã nguồn và log công khai.
- Cổng giúp định danh dịch vụ mạng trên máy; cổng bận có thể ngăn dịch vụ khởi động.
- Môi trường phát triển và môi trường chạy dịch vụ có thể khác nhau về cấu hình, quyền và dependencies.

## 13. Tài liệu tham khảo

- Nhập môn lập trình Backend và nền tảng Web
- Operating system processes
- File system permissions
- Environment variables
- TCP and port numbers

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Backend và kiến trúc ứng dụng](./08-on-tap-backend-va-kien-truc-ung-dung.md) để củng cố các khái niệm nền tảng trước khi chuyển sang Internet, Web và HTTP.
