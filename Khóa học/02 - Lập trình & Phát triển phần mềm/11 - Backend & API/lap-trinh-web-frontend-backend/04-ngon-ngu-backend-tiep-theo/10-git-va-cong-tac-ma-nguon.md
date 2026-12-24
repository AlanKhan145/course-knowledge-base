---
id: "webdev--32"
title: "Git và cộng tác mã nguồn"
description: "Nắm cách Git lưu lịch sử mã nguồn, làm việc với nhánh và hợp nhất thay đổi an toàn cho dự án frontend/backend."
order: 10
duration: 30
difficulty: beginner
language: vi
tags: ["frontend", "backend", "git", "cong-tac"]
objectives:
  - "Giải thích được repository, commit và vai trò của Git trong dự án web."
  - "So sánh được branch và merge, đồng thời mô tả cách xử lý xung đột."
  - "Vận dụng được .gitignore để loại tệp không nên theo dõi."
  - "Thực hiện được quy trình theo dõi mã frontend/backend an toàn."
prerequisites:
  - "Cài đặt môi trường và công cụ phát triển"
assessment: true
---

# Git và cộng tác mã nguồn
> [!SUMMARY] Tóm tắt nhanh
> Git lưu lịch sử thay đổi của dự án để bạn có thể xem lại, thử nghiệm và phối hợp với người khác. Hiểu repository, commit, branch và merge giúp bảo vệ mã frontend lẫn backend khi phát triển chung.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Một dự án web thường có nhiều tệp và thay đổi liên tục: giao diện được chỉnh sửa, API được bổ sung, lỗi được sửa. Nếu chỉ lưu nhiều bản sao thư mục, rất khó biết thay đổi nào đến từ đâu và khôi phục phiên bản tốt. Git ghi nhận lịch sử dự án theo các mốc có ý nghĩa, đồng thời cho phép mỗi người làm việc trên nhánh riêng. Bài này nối tiếp việc chuẩn bị công cụ phát triển và tạo nền tảng cho các dự án backend, API và triển khai ở phần sau.

## 2. Mục tiêu học tập
- [ ] Giải thích được repository, commit và vai trò của Git trong dự án web.
- [ ] So sánh được branch và merge, đồng thời mô tả cách xử lý xung đột.
- [ ] Vận dụng được .gitignore để loại tệp không nên theo dõi.
- [ ] Thực hiện được quy trình theo dõi mã frontend/backend an toàn.

## 3. Kiến thức cần chuẩn bị
Bạn nên xem lại [Cài đặt môi trường và công cụ phát triển](./09-cai-dat-moi-truong-va-cong-cu-phat-trien.md). Hãy nhớ rằng dự án là tập hợp tệp mã, cấu hình và tài liệu; trình soạn thảo giúp bạn thay đổi những tệp đó. Git theo dõi các thay đổi trong dự án, không thay thế trình soạn thảo hay môi trường chạy ứng dụng.

## 4. Thử đoán trước
1. Nếu sửa nhầm một tệp, lịch sử Git có thể giúp ích thế nào?
2. Vì sao hai người nên làm trên hai nhánh khác nhau?
3. Tệp chứa mật khẩu kết nối cơ sở dữ liệu có nên được đưa vào lịch sử chung không?

## 5. Kiến thức cốt lõi

### 5.1. Git và repository
**Git** là hệ thống quản lý phiên bản phân tán: nó ghi nhận các mốc thay đổi của tệp và cho phép nhiều bản sao làm việc độc lập rồi trao đổi lịch sử. **Repository** (kho mã nguồn) là dự án được Git quản lý, bao gồm các tệp và dữ liệu lịch sử. Thư mục `.git` bên trong repository lưu thông tin quản lý của Git; thông thường không chỉnh sửa trực tiếp thư mục này.

Trong dự án web, repository có thể chứa giao diện frontend, mã backend, cấu hình và tài liệu. Git theo dõi nội dung tệp đã được đưa vào quản lý, chứ không tự động hiểu ý nghĩa nghiệp vụ của từng dòng mã.

### 5.2. Commit: một mốc có ý nghĩa
**Commit** (lần ghi nhận) lưu trạng thái các thay đổi đã chọn tại một thời điểm. Mỗi commit có định danh, thông tin người tạo, thời điểm và thông điệp mô tả. Có thể xem lịch sử để hiểu thay đổi nào đã xảy ra hoặc quay lại trạng thái phù hợp.

Một thông điệp tốt mô tả việc đã làm, chẳng hạn `Thêm kiểm tra dữ liệu biểu mẫu đăng ký`. Nên chia thay đổi thành các commit nhỏ, tập trung vào một mục đích. Việc này giúp người đọc xem lại dễ hơn và giảm phạm vi cần tìm khi có lỗi.

### 5.3. Vùng làm việc và staging
Git thường phân biệt tệp đang chỉnh sửa, thay đổi đã chọn để chuẩn bị ghi nhận, và lịch sử commit. Vùng chuẩn bị commit thường gọi là **staging area** (vùng dàn dựng). Trước khi commit, kiểm tra nội dung thay đổi và chỉ đưa vào staging những phần liên quan.

```text
Tệp đang sửa → Chọn thay đổi vào staging → Commit tạo mốc lịch sử
```

Ví dụ, bạn sửa giao diện trang đăng ký và đồng thời vô tình thay đổi tệp cấu hình riêng. Xem lại thay đổi trước khi staging giúp tránh đưa cấu hình cá nhân vào commit.

### 5.4. Branch: nhánh phát triển độc lập
**Branch** (nhánh) là một dòng phát triển độc lập trong lịch sử Git. Nhánh mặc định thường chứa phiên bản chính; tên nhánh cụ thể tùy quy ước của dự án. Tạo nhánh cho một công việc như `feature/signup-form` giúp bạn thử nghiệm mà chưa tác động trực tiếp đến nhánh chính.

Nhánh không phải bản sao đầy đủ được tạo bằng cách nhân đôi mọi tệp thủ công. Git quản lý các mốc và quan hệ giữa chúng, giúp chuyển đổi công việc và tích hợp thay đổi có kiểm soát.

### 5.5. Merge và xung đột
**Merge** (hợp nhất) đưa các thay đổi từ một nhánh vào nhánh đang làm việc. Khi các nhánh thay đổi những phần khác nhau, Git thường có thể kết hợp tự động. Nếu cùng chỉnh sửa một đoạn theo cách không thể xác định kết quả mong muốn, xảy ra **merge conflict** (xung đột hợp nhất).

| Khái niệm | Vai trò | Ví dụ trong dự án web |
|---|---|---|
| Branch | Tách luồng công việc | Nhánh sửa giao diện đăng nhập |
| Merge | Kết hợp thay đổi | Đưa nhánh giao diện vào nhánh tích hợp |
| Conflict | Báo nơi cần người quyết định | Hai nhánh sửa cùng dòng cấu hình route |

Khi có xung đột, mở tệp được báo, đọc các phần thay đổi, giữ hoặc kết hợp nội dung đúng với yêu cầu. Sau đó xóa dấu phân cách xung đột do Git chèn, chạy kiểm tra phù hợp, rồi đánh dấu đã xử lý và hoàn tất merge theo quy trình dự án.

### 5.6. .gitignore
Tệp **.gitignore** liệt kê đường dẫn hoặc mẫu tệp Git nên bỏ qua khi chưa được theo dõi. Dự án web thường bỏ qua thư mục phụ thuộc được tạo tự động, tệp build, log, tệp môi trường riêng và thông tin bí mật. Quy tắc bỏ qua không tự ngừng theo dõi tệp đã được commit trước đó; trường hợp ấy cần xử lý riêng và thận trọng.

Ví dụ nội dung có thể gồm `node_modules/`, `dist/`, `.env` hoặc `*.log`, tùy công nghệ và cấu trúc dự án. Không đưa tệp bí mật vào repository ngay từ đầu; nếu bí mật đã bị công bố, xóa tệp khỏi nhánh hiện tại thôi chưa đủ để làm bí mật an toàn, cần thay thông tin xác thực và xử lý lịch sử theo quy trình bảo mật.

### 5.7. Quy trình cộng tác cơ bản
Một quy trình đơn giản là cập nhật nhánh nền, tạo nhánh cho một nhiệm vụ, chỉnh sửa và xem lại thay đổi, commit theo từng mục đích, sau đó tích hợp nhánh qua merge hoặc quy trình đánh giá mã của nhóm. Tên nhánh, cách duyệt và cách đồng bộ nhánh nền có thể khác nhau giữa dự án.

```mermaid
flowchart LR
A["Cập nhật nhánh nền"] --> B["Tạo nhánh nhiệm vụ"]
B --> C["Sửa và xem lại"]
C --> D["Commit thay đổi"]
D --> E["Merge sau khi kiểm tra"]
```

### 5.8. Theo dõi cả frontend và backend
Git có thể theo dõi mã giao diện như HTML, CSS, JavaScript và mã máy chủ như Java, C#, PHP hoặc Rust. Một repository chung giúp xem quan hệ giữa các phần; repository tách riêng có thể phù hợp khi nhóm hoặc vòng đời triển khai khác nhau. Dù tổ chức thế nào, cần tránh commit tệp phụ thuộc sinh tự động, dữ liệu cá nhân, khóa truy cập và cấu hình chỉ dùng trên máy cá nhân.

## 6. Giải thích chi tiết
Commit không phải thao tác lưu tệp trong trình soạn thảo. Lưu tệp cập nhật bản làm việc; commit ghi một mốc vào lịch sử Git sau khi bạn chọn thay đổi. Vì vậy, trước mỗi commit hãy xem những tệp nào thay đổi và nội dung nào đang được đưa vào.

Branch giúp giảm va chạm khi cộng tác. Một người có thể chỉnh giao diện, người khác sửa xử lý API; cả hai làm việc tách biệt rồi tích hợp. Tuy vậy, nhánh không tự đảm bảo mã đúng. Thay đổi vẫn cần được đọc, chạy hoặc kiểm tra theo yêu cầu dự án.

> [!TIP] Commit rõ ràng
> Ghi thông điệp bằng động từ cụ thể và phạm vi vừa đủ, chẳng hạn “Sửa căn lề thẻ sản phẩm”. Nếu thay đổi gồm nhiều mục tiêu độc lập, cân nhắc tách thành các commit riêng.

> [!WARNING] Bí mật trong Git
> Không commit mật khẩu, token, khóa riêng hoặc dữ liệu nhạy cảm. `.gitignore` giúp ngăn tệp chưa theo dõi bị thêm nhầm, nhưng không thay thế quản lý bí mật an toàn và không xóa dấu vết của tệp đã commit.

Xung đột không có nghĩa repository bị hỏng. Git chỉ cần người phát triển quyết định kết quả cuối. Đừng chọn toàn bộ một phía theo thói quen: có thể làm mất chức năng đã được nhánh kia thêm. So sánh ý định của hai thay đổi, sửa thành nội dung thống nhất rồi kiểm tra lại.

## 7. Ví dụ minh họa
Giả sử nhóm xây ứng dụng đặt lịch, gồm frontend hiển thị biểu mẫu và backend nhận yêu cầu tạo lịch. Bạn được giao sửa nhãn và kiểm tra dữ liệu ngày giờ.

1. Bắt đầu từ nhánh nền đã cập nhật để có mã mới của nhóm. Lý do: giảm khả năng làm việc trên phiên bản cũ.
2. Tạo nhánh `feature/booking-validation` cho nhiệm vụ. Lý do: thay đổi chưa ảnh hưởng trực tiếp nhánh chính.
3. Sửa thành phần biểu mẫu frontend và hàm kiểm tra dữ liệu backend. Xem lại danh sách tệp thay đổi để phát hiện tệp ngoài phạm vi.
4. Bỏ qua `.env` và thư mục build trong `.gitignore`; xác nhận không có khóa hoặc mật khẩu trong mã. Lý do: cấu hình riêng không nên phát tán cùng mã nguồn.
5. Chọn các thay đổi cần thiết vào staging, rồi tạo commit như `Kiểm tra dữ liệu đặt lịch`. Lý do: mốc lịch sử diễn đạt một mục đích rõ.
6. Khi tích hợp, nếu cùng đoạn kiểm tra ngày giờ đã được nhánh khác sửa, đọc cả hai phiên bản và kết hợp quy tắc đúng. Xóa dấu xung đột, chạy kiểm tra dự án, rồi hoàn tất merge.

Kết quả là nhóm có thể theo dõi ai thay đổi phần nào, xem lại lý do qua lịch sử và tích hợp mã có kiểm soát.

## 8. Thực hành
Tạo một repository thử nghiệm cho ứng dụng danh sách công việc có thư mục frontend và backend. Chưa cần viết ứng dụng hoàn chỉnh; tập trung mô phỏng quy trình Git.

- [ ] Tạo repository và thêm tệp mô tả dự án.
- [ ] Tạo `.gitignore` phù hợp, ít nhất bỏ qua tệp môi trường riêng và log.
- [ ] Tạo nhánh cho việc sửa biểu mẫu frontend.
- [ ] Tạo một commit có thông điệp mô tả rõ thay đổi.
- [ ] Tạo nhánh khác minh họa công việc backend, sau đó hợp nhất các thay đổi.
- [ ] Nếu Git báo xung đột, giải quyết bằng cách đọc và kết hợp nội dung thay vì xóa tùy tiện.
- [ ] Kiểm tra lịch sử và xác nhận không có bí mật hoặc tệp build trong commit.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý là khởi tạo repository, thêm README và `.gitignore`, rồi ghi commit đầu tiên. Tạo nhánh `feature/form` để sửa frontend và nhánh `feature/api-validation` để sửa backend; mỗi nhánh có commit riêng. Trở lại nhánh tích hợp, merge từng nhánh và xử lý xung đột nếu cùng sửa một vùng. Cuối cùng xem lại lịch sử, danh sách tệp và nội dung thay đổi; bảo đảm `.env`, log và tệp build không bị đưa vào commit.

</details>

## 9. Những lỗi thường gặp
- **Nhầm lưu tệp với commit** — lưu tệp chỉ cập nhật bản làm việc; commit mới tạo mốc trong lịch sử Git.
- **Nhầm branch với bản sao dự án độc lập** — branch là luồng lịch sử được quản lý trong repository, không cần nhân bản thư mục thủ công.
- **Nhầm .gitignore có thể xóa tệp khỏi lịch sử** — quy tắc bỏ qua chủ yếu áp dụng với tệp chưa được theo dõi.
- **Nhầm xung đột là lỗi không thể phục hồi** — Git cần người chọn nội dung hợp nhất; sau khi sửa và kiểm tra, có thể tiếp tục quy trình.

## 10. Giải thích bằng lời của bạn
1. Repository lưu những gì, và Git giúp ích gì cho dự án?
2. Vì sao một commit nên tập trung vào thay đổi có cùng mục đích?
3. Branch hỗ trợ cộng tác như thế nào?
4. Khi gặp xung đột hoặc tệp bí mật, bạn sẽ xử lý ra sao?

## 11. Câu hỏi ôn tập

### Câu 1
Git chủ yếu giúp nhóm phát triển làm việc gì?

A. Ghi nhận và xem lại lịch sử thay đổi mã nguồn  
B. Tự động bảo đảm mọi chức năng đều không có lỗi  
C. Thay thế máy chủ chạy ứng dụng web  
D. Thiết kế giao diện trực quan thay cho HTML và CSS  

**Đáp án:** A. **Giải thích:** Git quản lý phiên bản và lịch sử thay đổi; nó không tự kiểm thử hay thay thế môi trường chạy ứng dụng.

### Câu 2
Một commit nên được hiểu như thế nào?

A. Một thư mục tạm chứa mọi tệp tải từ Internet  
B. Một mốc ghi nhận các thay đổi đã chọn trong lịch sử  
C. Một nhánh bắt buộc phải dùng cho toàn bộ dự án  
D. Một bản sao dự phòng chỉ lưu ảnh giao diện  

**Đáp án:** B. **Giải thích:** Commit lưu một trạng thái thay đổi có chọn lọc cùng thông tin và thông điệp; các lựa chọn khác mô tả sai chức năng.

### Câu 3
Branch hữu ích nhất trong tình huống nào?

A. Khi muốn xóa vĩnh viễn lịch sử của dự án  
B. Khi cần thay thế repository bằng trình soạn thảo  
C. Khi muốn làm một nhiệm vụ riêng trước khi tích hợp vào nhánh khác  
D. Khi cần đưa mọi tệp môi trường lên kho chung  

**Đáp án:** C. **Giải thích:** Nhánh cô lập luồng phát triển để thay đổi có thể được xem xét trước khi hợp nhất.

### Câu 4
Tệp `.gitignore` thường được dùng để làm gì?

A. Tự sửa mọi xung đột trong mã frontend và backend  
B. Tự động tạo commit sau mỗi lần lưu tệp  
C. Mã hóa nội dung mọi tệp trong repository  
D. Khai báo mẫu tệp hoặc đường dẫn Git nên bỏ qua  

**Đáp án:** D. **Giải thích:** `.gitignore` giúp bỏ qua tệp chưa được theo dõi theo mẫu; nó không tự mã hóa hay giải quyết xung đột.

### Câu 5
Giả sử hai nhánh cùng sửa một dòng xử lý dữ liệu đầu vào. Nhận định nào đúng? (chọn nhiều)

A. Git có thể báo xung đột và cần người quyết định nội dung cuối  
B. Mọi tệp trong repository chắc chắn bị hỏng không thể phục hồi  
C. Có thể đọc hai thay đổi, kết hợp nội dung rồi kiểm tra lại  
D. Nên xóa toàn bộ tệp đang xung đột mà không cần xem nội dung  

**Đáp án:** A, C. **Giải thích:** Xung đột yêu cầu lựa chọn có chủ đích và kiểm tra kết quả; không đồng nghĩa repository hỏng.

### Câu 6
Đúng hay sai: thêm `.env` vào `.gitignore` sẽ tự xóa tệp `.env` đã được commit trước đó khỏi lịch sử.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** `.gitignore` không ngừng theo dõi tệp đã được quản lý; nếu bí mật đã bị commit, cần xử lý riêng và thay thông tin xác thực liên quan.

### Câu 7
Vì sao cần xem lại thay đổi trước khi commit vào repository có cả frontend và backend?

**Đáp án:** Việc xem lại giúp chỉ đưa các tệp liên quan vào commit, phát hiện thay đổi ngoài ý muốn và tránh đưa bí mật hoặc tệp sinh tự động lên lịch sử chung. Đây cũng là cách làm cho mốc commit dễ hiểu khi cộng tác.

## 12. Tóm tắt kiến thức
- Git ghi lịch sử thay đổi; repository là dự án được Git quản lý.
- Commit tạo mốc có thông điệp, branch tách luồng công việc và merge tích hợp thay đổi.
- Xung đột xảy ra khi Git không thể tự quyết định cách kết hợp; người phát triển cần sửa và kiểm tra.
- `.gitignore` giúp bỏ qua tệp chưa theo dõi, nhưng không xóa nội dung đã commit.
- Quy trình an toàn gồm cập nhật nhánh nền, làm việc theo nhiệm vụ, xem lại thay đổi và tránh đưa bí mật vào Git.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Lập trình web từ frontend cơ bản đến backend.
- Pro Git.
- Git Reference: commit, branch, merge và ignore.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Ngôn ngữ backend tiếp theo](./11-on-tap-ngon-ngu-backend-tiep-theo.md) để củng cố các khái niệm và chuẩn bị bước sang API, dữ liệu và vận hành ứng dụng.
