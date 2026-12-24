---
id: "kientruc-backend--24"
title: "Ôn tập: Nguyên tắc cloud-native"
description: "Hệ thống hóa Twelve-Factor và cách đóng gói, cấu hình, vận hành dịch vụ back-end để dễ triển khai và mở rộng."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "cloud-native", "twelve-factor"]
objectives:
  - "Giải thích mục tiêu của Twelve-Factor và vai trò của từng nhóm nguyên tắc."
  - "Phân biệt các khái niệm dễ nhầm như build, release, run và config."
  - "Phân tích một dịch vụ back-end theo các nguyên tắc cloud-native."
  - "Đề xuất thay đổi giúp dịch vụ dễ triển khai, vận hành và mở rộng."
prerequisites:
  - "Đóng gói và triển khai dịch vụ back-end"
assessment: true
---

# Ôn tập: Nguyên tắc cloud-native
> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối Twelve-Factor với đóng gói và triển khai dịch vụ back-end. Bạn sẽ dùng các nguyên tắc để nhận ra điểm yếu trong cấu hình, trạng thái, log và quy trình phát hành.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.
Module này trình bày Twelve-Factor như một phương pháp tổ chức ứng dụng dịch vụ hiện đại, phù hợp với web app, back-end, SaaS và hệ thống cloud-native. Mục tiêu thực tế là làm cho ứng dụng dễ triển khai, bảo trì, mở rộng và giảm khác biệt giữa môi trường phát triển với production.

Mười hai yếu tố bao trùm vòng đời ứng dụng: quản lý code và dependency; đưa cấu hình ra khỏi mã; kết nối dịch vụ phụ trợ; tách build, release, run; chạy tiến trình stateless; bind cổng; mở rộng qua nhiều process; khởi động và dừng an toàn; giữ các môi trường gần nhau; xuất log thành luồng; và chạy tác vụ quản trị độc lập. Đóng gói bằng container có thể hỗ trợ một số yếu tố, nhưng bản thân container không tự bảo đảm ứng dụng tuân thủ chúng.

Bài ôn giúp bạn nối các ý thành một cách phân tích thống nhất. Twelve-Factor hữu ích cho API, SaaS, microservices, hệ thống CI/CD và cả monolith hiện đại. Với script dùng một lần hoặc ứng dụng desktop offline, nhiều yếu tố có thể ít cần thiết hơn; tư duy rõ ràng về cấu hình và dependency vẫn có ích.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).
- [ ] Giải thích được mục đích của Twelve-Factor và nêu đủ 12 yếu tố.
- [ ] Phân biệt được config, backing service, build/release/run và log.
- [ ] Nhận diện rủi ro của trạng thái lưu cục bộ và khác biệt môi trường.
- [ ] Đề xuất được các thay đổi cloud-native phù hợp cho một dịch vụ back-end.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.
- [Mười hai yếu tố của ứng dụng Twelve-Factor](./01-muoi-hai-yeu-to-cua-ung-dung-twelve-factor.md)
- [Lợi ích, áp dụng và kiểm tra nguyên tắc Twelve-Factor](./02-loi-ich-ap-dung-va-kiem-tra-nguyen-tac-twelve-factor.md)
- [Đóng gói và triển khai dịch vụ back-end](./03-dong-goi-va-trien-khai-dich-vu-back-end.md)

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.
```mermaid
flowchart LR
A["Codebase và dependency"] --> B["Build, release, run"]
B --> C["Cấu hình môi trường"]
C --> D["Backing services"]
D --> E["Process stateless"]
E --> F["Port binding và concurrency"]
F --> G["Disposability"]
G --> H["Dev/prod parity"]
H --> I["Logs và admin processes"]
```

Sơ đồ đi từ đầu vào có thể tái tạo đến cách ứng dụng chạy và được vận hành. Code cùng dependency được quản lý rõ giúp tạo artifact nhất quán; release ghép artifact với cấu hình môi trường. Dịch vụ phụ trợ được coi là tài nguyên gắn ngoài, còn process stateless có thể nhân bản để tăng năng lực. Log và tác vụ quản trị cũng cần cách chạy rõ ràng, độc lập với một máy cụ thể.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Twelve-Factor App** (ứng dụng mười hai yếu tố) | Phương pháp gồm 12 nguyên tắc để xây dựng ứng dụng dịch vụ dễ triển khai, bảo trì và mở rộng. | Áp dụng cho API SaaS. |
| **Codebase** (cơ sở mã) | Một codebase được quản lý phiên bản có thể tạo nhiều lần triển khai. | Một repo đưa ra dev, staging và production. |
| **Dependencies** (phụ thuộc) | Thư viện và package được khai báo, cô lập rõ ràng thay vì dựa vào máy đã cài sẵn. | Java khai báo qua Maven hoặc Gradle. |
| **Config** (cấu hình) | Giá trị thay đổi theo môi trường được đưa ra ngoài mã nguồn. | Đọc database URL từ cấu hình triển khai. |
| **Backing Services** (dịch vụ phụ trợ) | Database, Redis, queue, email hay object storage được xem là tài nguyên gắn ngoài mà ứng dụng kết nối tới. | Thay Redis local bằng managed Redis qua cấu hình kết nối. |
| **Build, Release, Run** (xây dựng, phát hành, chạy) | Ba giai đoạn riêng: tạo artifact; ghép artifact với config; thực thi ứng dụng. | Tạo image, cấu hình bản phát hành, rồi khởi chạy. |
| **Processes** (tiến trình) | Ứng dụng chạy bằng process stateless; trạng thái dài hạn nằm ở dịch vụ bên ngoài. | Lưu session trong Redis. |
| **Port Binding** (gắn cổng) | Ứng dụng tự cung cấp dịch vụ bằng cách lắng nghe trên một cổng. | API lắng nghe cổng 8000. |
| **Concurrency** (đồng thời) | Tăng năng lực bằng cách thêm process hoặc instance theo loại công việc. | Tăng worker xử lý queue. |
| **Disposability** (khả năng thay thế nhanh) | Process khởi động nhanh và dừng gọn, xử lý shutdown an toàn. | Hoàn tất request đang chạy rồi đóng kết nối. |
| **Dev/Prod Parity** (tương đồng phát triển và production) | Giảm khoảng cách giữa môi trường dev, staging và production về cách chạy, cấu hình và dependency. | Dùng cùng phiên bản dependency giữa các môi trường. |
| **Logs** (nhật ký) | Log là luồng sự kiện để nền tảng bên ngoài thu thập, lưu và phân tích. | Ghi ra stdout để hệ thống log tập trung nhận. |
| **Admin Processes** (tiến trình quản trị) | Tác vụ như migration hoặc seed chạy độc lập, dùng cùng codebase và môi trường với ứng dụng. | Chạy lệnh migration riêng trước khi mở phiên bản mới. |
| **CI/CD** (tích hợp và phân phối liên tục) | Quy trình tự động hóa kiểm tra và đưa thay đổi qua các bước phát hành. | Pipeline dựng artifact và triển khai qua môi trường. |
| **Cloud-native** (thiết kế phù hợp nền tảng đám mây) | Cách tổ chức ứng dụng để tận dụng triển khai, mở rộng và vận hành linh hoạt trên nền tảng cloud. | API có cấu hình ngoài và nhiều instance stateless. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu câu về session trong RAM:** Nếu mỗi instance API giữ session trong bộ nhớ riêng, request kế tiếp có thể được điều phối sang instance khác và không thấy session đó. Do vậy, lựa chọn đúng là đưa trạng thái cần chia sẻ vào database hoặc Redis. Chỉ tăng số instance không giải quyết được vấn đề; nó làm khả năng request tới instance khác rõ hơn.

**Mẫu câu về build, release, run:** Build tạo artifact từ mã và dependency. Release kết hợp artifact với cấu hình của môi trường cụ thể; run khởi chạy phiên bản đó. Gộp cấu hình production vào bước build sẽ làm artifact gắn cứng với môi trường và khiến việc promote cùng một artifact qua môi trường kém nhất quán.

**Mẫu câu về log:** Ứng dụng nên ghi sự kiện ra stdout/stderr để nền tảng thu nhận. Ghi log vào file cục bộ khiến việc tổng hợp log qua nhiều instance khó hơn và file có thể mất khi instance bị thay thế. Hệ thống như Docker logs, ELK, Grafana Loki hoặc CloudWatch có thể đảm nhiệm thu thập và phân tích.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Config và code:** quy tắc xử lý thuộc code; database URL, API key, secret, port và chế độ debug là cấu hình theo môi trường. Không commit secret vào mã. Secret manager là một cách cung cấp bí mật; biến môi trường cũng là một cơ chế cấu hình, không phải toàn bộ Twelve-Factor.
- **Build, release và run:** build tạo artifact; release gắn cấu hình; run thực thi. Tách bước giúp quy trình dễ hiểu và hỗ trợ rollback có kiểm soát.
- **Process và backing service:** process là nơi thực thi ứng dụng; database, Redis và object storage giữ dữ liệu hoặc cung cấp khả năng bên ngoài. Stateless không có nghĩa là ứng dụng không có dữ liệu, mà là không dựa vào bộ nhớ cục bộ của process để giữ trạng thái lâu dài.
- **Port binding và API Gateway:** port binding là cách ứng dụng lắng nghe và cung cấp dịch vụ; gateway là thành phần tiếp nhận, định tuyến hoặc áp chính sách ở ranh giới hệ thống. Hai vai trò có thể cùng tồn tại.
- **Concurrency và disposability:** concurrency nói về mở rộng bằng process; disposability nói về khởi động, dừng và thay thế process an toàn. Thêm replica không thay thế xử lý shutdown đúng.
- **Log và lưu trữ log:** ứng dụng phát log thành luồng; nền tảng vận hành chịu trách nhiệm thu thập, lưu trữ và phân tích. Ghi stdout không đồng nghĩa log đã được lưu trữ bền vững.
- **Container và Twelve-Factor:** container hỗ trợ đóng gói và triển khai nhất quán, nhưng ứng dụng trong container vẫn có thể hardcode secret, giữ session trong RAM hoặc trộn build với run.
- **Cloud-only và microservices-only:** Twelve-Factor đặc biệt phù hợp với cloud nhưng không chỉ dành cho cloud; monolith hiện đại cũng áp dụng được. Đây là phương pháp tổng thể, không chỉ là cách đặt biến môi trường.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tính toán, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Twelve-Factor App là gì?

A. Một phương pháp gồm các nguyên tắc tổ chức ứng dụng dịch vụ hiện đại.  
B. Một nền tảng cloud cung cấp máy chủ cho mọi loại ứng dụng.  
C. Một giao thức để các microservices trao đổi dữ liệu.  
D. Một công cụ đóng gói thay thế cho hệ thống quản lý phiên bản.  

**Đáp án:** A. **Giải thích:** Đây là phương pháp xây dựng ứng dụng dịch vụ dễ triển khai, bảo trì và mở rộng; các lựa chọn còn lại nhầm nó với nền tảng, giao thức hoặc công cụ.

### Câu 2

Vì sao database URL và API key không nên hardcode trong mã nguồn?

A. Vì khi đó ứng dụng không thể biên dịch thành artifact.  
B. Vì giá trị cần thay đổi theo môi trường và secret cần được quản lý riêng.  
C. Vì mọi cấu hình đều phải nằm trong cơ sở dữ liệu nghiệp vụ.  
D. Vì ứng dụng cloud không được phép kết nối tới database.  

**Đáp án:** B. **Giải thích:** Đưa config ra ngoài cho phép thay đổi theo môi trường mà không sửa code và tránh gắn bí mật vào mã nguồn.

### Câu 3

Stateless process mang lại lợi ích gì khi mở rộng API?

A. Mỗi process có thể dùng một bản database riêng mà không cần đồng bộ.  
B. Process không cần nhận cấu hình trong lúc chạy.  
C. Request có thể được xử lý bởi instance khác mà không phụ thuộc trạng thái cục bộ.  
D. Mọi lỗi ứng dụng tự được sửa khi thêm process.  

**Đáp án:** C. **Giải thích:** Trạng thái dài hạn được đưa ra dịch vụ bên ngoài nên instance có thể thay thế hoặc nhân bản; điều đó không tự sửa lỗi hay loại bỏ config.

### Câu 4

Vì sao nên tách build, release và run?

A. Để mỗi môi trường phải biên dịch mã theo cách hoàn toàn khác.  
B. Để artifact tự chứa secret của production.  
C. Để tiến trình run thực hiện lại việc cài dependency mỗi lần.  
D. Để phân biệt tạo artifact, gắn cấu hình phát hành và thực thi ứng dụng.  

**Đáp án:** D. **Giải thích:** Tách ba giai đoạn làm rõ trách nhiệm và giảm thao tác thủ công; các lựa chọn khác làm tăng phụ thuộc môi trường hoặc trộn trách nhiệm.

### Câu 5

Theo Twelve-Factor, ứng dụng nên xử lý log theo cách nào?

A. Ghi log ra stdout/stderr để nền tảng bên ngoài thu thập và phân tích.  
B. Chỉ ghi log vào một file cố định trên máy chạy ứng dụng.  
C. Tắt log sau khi triển khai để giảm lượng dữ liệu.  
D. Mỗi instance tự lưu log lâu dài và không chia sẻ với hệ thống khác.  

**Đáp án:** A. **Giải thích:** Ứng dụng phát log thành luồng; công cụ vận hành phụ trách thu thập, lưu trữ và phân tích.

### Câu 6

Dev/prod parity giúp giảm vấn đề nào?

A. Nhu cầu quản lý dependency của dự án.  
B. Lỗi phát sinh do môi trường phát triển và production khác nhau.  
C. Nhu cầu theo dõi log trong production.  
D. Nhu cầu kiểm tra artifact trước khi phát hành.  

**Đáp án:** B. **Giải thích:** Môi trường càng gần nhau thì kiểm thử càng sát cách chạy thực tế; nguyên tắc này không loại bỏ các nhu cầu vận hành khác.

### Câu 7

Ứng dụng khai báo dependency rõ ràng giúp đạt điều gì? (chọn nhiều)

A. Dựng môi trường nhất quán mà không dựa vào package cài sẵn trên máy.  
B. Loại bỏ hoàn toàn nhu cầu cập nhật thư viện.  
C. Làm mọi dependency trở thành dịch vụ mạng bên ngoài.  
D. Giúp thành viên khác biết ứng dụng cần những package nào.  

**Đáp án:** A, D. **Giải thích:** Khai báo dependency hỗ trợ tái tạo môi trường và onboarding; nó không loại bỏ cập nhật hay biến thư viện thành dịch vụ ngoài.

### Câu 8

Giả sử một API chạy trên nhiều instance nhưng lưu session trong RAM của từng instance. Điều chỉnh nào phù hợp nhất?

A. Tăng dung lượng RAM cho một instance và giữ nguyên cách lưu session.  
B. Ghi session vào file cục bộ trên mỗi instance.  
C. Đưa session vào Redis hoặc database dùng chung.  
D. Ghi session vào log để instance khác đọc lại.  

**Đáp án:** C. **Giải thích:** Kho trạng thái dùng chung cho phép instance bất kỳ xử lý request. File cục bộ vẫn gắn với một instance, còn log không phải kho session.

### Câu 9

Giả sử dịch vụ email được thay từ một nhà cung cấp sang nhà cung cấp khác. Yếu tố nào nhấn mạnh việc coi dịch vụ đó là tài nguyên gắn ngoài và đổi kết nối qua cấu hình?

A. Codebase.  
B. Backing Services.  
C. Disposability.  
D. Logs.  

**Đáp án:** B. **Giải thích:** Email service là backing service; code nghiệp vụ không nên phụ thuộc cứng vào một instance cụ thể.

### Câu 10

Nhận định sau đúng hay sai: ứng dụng tuân thủ Twelve-Factor phải được triển khai dưới dạng microservices.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Monolith hiện đại cũng có thể áp dụng Twelve-Factor; phương pháp này không bắt buộc kiến trúc microservices.

### Câu 11

Nhận định sau đúng hay sai: ứng dụng nên khởi động nhanh, nhận tín hiệu dừng và kết thúc an toàn để phù hợp với môi trường điều phối.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là disposability, giúp process được thay thế và điều phối an toàn.

### Câu 12

Giả sử pipeline cần đưa cùng một phiên bản ứng dụng qua staging rồi production. Vì sao nên giữ artifact tách khỏi config môi trường?

A. Để không cần kiểm soát phiên bản code.  
B. Để production luôn dùng dependency khác staging.  
C. Để build tự chọn ngẫu nhiên config khi chạy.  
D. Để có thể gắn cấu hình phù hợp ở bước release mà không phải sửa artifact theo môi trường.  

**Đáp án:** D. **Giải thích:** Build tạo artifact; release gắn cấu hình đích. Cách này giảm sai khác do tạo các artifact khác nhau cho từng môi trường.

### Câu 13

Hãy kể tên ba ví dụ về Admin Processes và nêu một nguyên tắc cần giữ khi chạy chúng.

**Đáp án:** Migration database, seed dữ liệu và script bảo trì là các ví dụ. Chúng nên chạy độc lập nhưng dùng cùng codebase và môi trường với ứng dụng chính.

### Câu 14

Nêu hai lý do khiến việc ghi log vào file cục bộ của một instance gây khó khăn khi vận hành hệ thống nhiều instance.

**Đáp án:** Log bị phân tán giữa các máy nên khó tổng hợp và tìm kiếm; file cục bộ có thể mất khi instance bị thay thế. Xuất log thành luồng để nền tảng thu thập giúp tập trung hóa việc xử lý.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.
- Twelve-Factor là phương pháp gồm 12 nguyên tắc cho ứng dụng dịch vụ hiện đại, không chỉ là cách cấu hình biến môi trường.
- Codebase, dependency và config cần được quản lý rõ để môi trường có thể tái tạo và thay đổi độc lập.
- Build tạo artifact, release gắn cấu hình, run thực thi ứng dụng.
- Process stateless kết hợp với backing services giúp scale ngang và thay thế instance dễ hơn.
- Port binding, concurrency và disposability hỗ trợ ứng dụng chạy trong môi trường container và điều phối.
- Dev/prod parity giảm lỗi do môi trường lệch nhau; log nên được phát thành luồng để hệ thống vận hành xử lý.
- Twelve-Factor phù hợp với cloud và microservices nhưng cũng áp dụng được cho monolith; container đơn lẻ không bảo đảm tuân thủ.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Thiết kế một hệ thống back-end thực tế, viết ADR, dựng API và triển khai thử nghiệm).

Tiếp theo, học [Bảo mật trong kiến trúc back-end](../07-thiet-ke-an-toan-va-tong-ket/01-bao-mat-trong-kien-truc-back-end.md) để bổ sung các quyết định bảo vệ hệ thống vào thiết kế tổng thể.
