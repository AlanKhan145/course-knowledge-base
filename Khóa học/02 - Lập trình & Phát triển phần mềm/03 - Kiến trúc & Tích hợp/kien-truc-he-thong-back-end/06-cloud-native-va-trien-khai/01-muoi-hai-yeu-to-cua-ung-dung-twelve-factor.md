---
id: "kientruc-backend--21"
title: "Mười hai yếu tố của ứng dụng Twelve-Factor"
description: "Giải thích và vận dụng 12 yếu tố để thiết kế ứng dụng back-end dễ triển khai, bảo trì và mở rộng trên cloud."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "cloud-native", "twelve-factor"]
objectives:
  - "Giải thích mục tiêu và bối cảnh sử dụng phương pháp Twelve-Factor."
  - "Liệt kê và mô tả vai trò của 12 yếu tố trong ứng dụng back-end."
  - "So sánh các yếu tố dễ nhầm lẫn như config với code và build với release."
  - "Vận dụng các yếu tố để phân tích một dịch vụ web cụ thể."
prerequisites:
  - "Ôn tập: Giao tiếp nội bộ và vận hành dịch vụ"
assessment: true
---

# Mười hai yếu tố của ứng dụng Twelve-Factor
> [!SUMMARY] Tóm tắt nhanh
> Twelve-Factor là bộ nguyên tắc giúp ứng dụng dịch vụ giữ cấu hình, phụ thuộc và cách vận hành rõ ràng khi đi qua nhiều môi trường. Nắm được 12 yếu tố giúp bạn nhận diện vấn đề trước khi triển khai và mở rộng hệ thống.

## 1. Tổng quan
Ứng dụng back-end thường bắt đầu đơn giản, rồi dần gặp khó khi triển khai ở nhiều môi trường, thêm thư viện, tăng tải và cần truy vết lỗi. Twelve-Factor App đưa ra 12 nguyên tắc thực hành cho web app, dịch vụ back-end, SaaS và hệ thống cloud-native. Các nguyên tắc tập trung vào cách tổ chức mã, cấu hình, tiến trình và vận hành, chứ không bắt buộc một ngôn ngữ hay nền tảng cụ thể. Bài này giới thiệu từng yếu tố; bài “Lợi ích, áp dụng và kiểm tra nguyên tắc Twelve-Factor” sẽ đi sâu hơn vào cách đánh giá mức độ áp dụng.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu và bối cảnh sử dụng phương pháp Twelve-Factor.
- [ ] Liệt kê và mô tả vai trò của 12 yếu tố trong ứng dụng back-end.
- [ ] So sánh các yếu tố dễ nhầm lẫn như config với code và build với release.
- [ ] Vận dụng các yếu tố để phân tích một dịch vụ web cụ thể.

## 3. Kiến thức cần chuẩn bị
Nên đọc [Ôn tập: Giao tiếp nội bộ và vận hành dịch vụ](../05-van-hanh-va-giao-tiep-noi-bo/04-on-tap-giao-tiep-noi-bo-va-van-hanh-dich-vu.md). Hai khái niệm cần nhớ: một **môi trường triển khai** là tập hợp cấu hình và tài nguyên nơi ứng dụng chạy; **scale ngang** là tăng số tiến trình hoặc instance để chia tải, thay vì chỉ tăng tài nguyên cho một máy.

## 4. Thử đoán trước
1. Nếu cùng một ứng dụng cần chạy ở dev và production, phần nào nên thay đổi: mã nguồn hay cấu hình?
2. Vì sao lưu session trong RAM của một instance có thể gây lỗi khi tăng số instance?
3. Khi một ứng dụng dừng, điều gì nên xảy ra với request đang xử lý và kết nối đang mở?

## 5. Kiến thức cốt lõi

### 5.1. Twelve-Factor App là gì?
**Twelve-Factor App** (ứng dụng theo mười hai yếu tố) là phương pháp xây dựng ứng dụng dịch vụ hiện đại, đặc biệt hữu ích với web applications, backend services, SaaS applications và cloud-native systems. Mục tiêu là làm cho ứng dụng dễ triển khai, bảo trì, mở rộng, giảm khác biệt giữa dev và production, và phù hợp với nền tảng cloud hiện đại.

Khi hệ thống lớn dần, cấu hình có thể rải trong mã, môi trường phát triển khác xa production, người mới khó dựng dự án, log khó theo dõi và deploy dễ lỗi. Phụ thuộc không được kiểm soát còn khiến hai máy chạy cùng mã nhưng kết quả khác nhau. Twelve-Factor đặt ra quy tắc chung để xử lý các điểm này, nhất là trong dự án có CI/CD và nhiều môi trường dev, staging, production.

### 5.2. Mã nguồn, phụ thuộc và cấu hình
**Codebase** (kho mã nguồn) là yếu tố đầu tiên: một ứng dụng có một codebase được quản lý bằng version control như Git, rồi triển khai nhiều lần ra dev, staging hoặc production. Nhờ vậy, các môi trường dùng cùng lịch sử và nền mã, tránh các bản code rời rạc khó biết khác nhau ở đâu.

**Dependencies** (các phụ thuộc) cần được khai báo và cô lập rõ. Python thường dùng `requirements.txt` hoặc `pyproject.toml`, Node.js dùng `package.json`, Java dùng Maven hoặc Gradle. Không nên dựa vào thư viện “đã cài sẵn trên máy”. Khai báo tường minh giúp thành viên khác và quy trình CI dựng môi trường lặp lại được.

**Config** (cấu hình) gồm database URL, API key, secret key, port và chế độ debug. Không hardcode chúng vào mã nguồn. Có thể đưa cấu hình vào environment variables, secret manager hoặc cấu hình của môi trường triển khai. Như vậy, cùng một artifact có thể kết nối tới tài nguyên khác nhau mà không phải sửa code.

### 5.3. Tài nguyên phụ trợ và vòng đời phát hành
**Backing services** (dịch vụ phụ trợ) như database, Redis, message queue, dịch vụ email và object storage nên được xem là tài nguyên gắn ngoài. Ứng dụng kết nối tới chúng qua cấu hình, không phụ thuộc cứng vào một instance cụ thể. Chẳng hạn có thể đổi PostgreSQL local sang PostgreSQL cloud hoặc Redis local sang managed Redis mà không sửa logic nghiệp vụ, nếu giao thức và hành vi cần thiết tương thích.

**Build, release, run** (tạo bản dựng, tạo bản phát hành, chạy) là ba giai đoạn tách biệt. Build cài dependency, biên dịch và tạo artifact. Release gắn artifact với cấu hình của môi trường để tạo bản có thể triển khai. Run khởi chạy ứng dụng từ bản release. Ranh giới rõ giúp giảm thao tác thủ công và hỗ trợ rollback về bản release trước.

### 5.4. Tiến trình, cổng và khả năng mở rộng
**Processes** (tiến trình) nên là stateless (không giữ trạng thái lâu dài tại tiến trình). Không nên cất session quan trọng trong RAM của một instance hoặc dựa vào file cục bộ để giữ dữ liệu cần tồn tại. Hãy lưu trạng thái vào database, Redis hoặc object storage. Khi đó, request tiếp theo có thể được xử lý bởi instance khác.

**Port binding** (gắn cổng) nghĩa là ứng dụng tự cung cấp dịch vụ bằng cách lắng nghe trên một port, ví dụ backend ở `:8000` hoặc web service ở `:3000`. Nó không nên cần một web server bên ngoài được gắn chặt mới hoạt động. Điều này phù hợp với cách đóng gói và định tuyến của container, cloud platform.

**Concurrency** (đồng thời) khuyến khích mở rộng bằng cách thêm process theo loại tải. Có thể thêm API server để nhận nhiều request, thêm worker để xử lý queue, hoặc tách process web và background job. Scale out hiệu quả đòi hỏi trạng thái không bị khóa trong một instance và các tác vụ được phân công an toàn.

### 5.5. Khởi động, môi trường, log và tác vụ quản trị
**Disposability** (khả năng khởi động và dừng linh hoạt) yêu cầu ứng dụng khởi động nhanh, dừng gọn và xử lý shutdown an toàn. Khi nhận tín hiệu dừng, ứng dụng nên hoàn tất request đang xử lý nếu có thể, đóng kết nối và ghi log cần thiết. Điều này quan trọng với Docker, Kubernetes và cơ chế auto-scaling, nơi tiến trình có thể được thay thế.

**Dev/prod parity** (mức tương đồng giữa phát triển và production) hướng tới giảm khoảng cách về cấu hình, database, dependency và cách chạy giữa dev, staging, production. Môi trường càng gần nhau, kiểm thử càng phản ánh thực tế và càng giảm lỗi chỉ xuất hiện trên production. Không có nghĩa mọi môi trường phải dùng cùng dữ liệu hay bí mật.

**Logs** (nhật ký) nên được xem là luồng sự kiện. Ứng dụng ghi ra stdout/stderr; nền tảng bên ngoài thu thập, lưu trữ và phân tích. Ví dụ hệ sinh thái có Docker logs, ELK stack, Grafana Loki hoặc CloudWatch. Cách này tránh để từng ứng dụng tự xoay vòng và quản lý log file phức tạp.

**Admin processes** (tiến trình quản trị) là các tác vụ một lần như migrate database, seed dữ liệu, chạy script bảo trì hoặc sửa dữ liệu tạm thời. Chúng nên dùng cùng codebase và môi trường như ứng dụng chính, nhưng chạy độc lập, để cách xử lý nhất quán và có thể kiểm soát.

| Yếu tố | Câu hỏi thiết kế | Ví dụ thực hành |
|---|---|---|
| Codebase, Dependencies, Config | Mã, thư viện và cấu hình có rõ ràng không? | Git, manifest dependency, biến môi trường |
| Backing services, Build/Release/Run | Tài nguyên và phát hành có tách bạch không? | URL dịch vụ qua config, artifact bất biến |
| Processes, Port binding, Concurrency | Tiến trình có thể chạy và tăng số lượng không? | Lưu session ngoài, lắng nghe port, thêm worker |
| Disposability, Dev/prod parity | Thay thế và kiểm thử môi trường có an toàn không? | Shutdown gọn, staging gần production |
| Logs, Admin processes | Vận hành và tác vụ một lần có theo dõi được không? | stdout/stderr, lệnh migration độc lập |

## 6. Giải thích chi tiết
Mười hai yếu tố liên kết với nhau. Config tách khỏi code giúp một codebase đi qua nhiều môi trường. Dependencies được khai báo giúp build đáng tin cậy. Build/release/run rõ ràng tạo ra artifact có thể triển khai nhất quán. Khi tiến trình stateless, việc thêm instance hoặc thay thế instance dễ hơn; backing services giữ dữ liệu cần tồn tại bên ngoài vòng đời tiến trình.

Twelve-Factor là phương pháp, không phải danh sách công nghệ bắt buộc. Dùng container không tự động làm ứng dụng tuân thủ; một container vẫn có thể hardcode secret hoặc giữ session trong RAM. Tương tự, dùng Kubernetes không tự động bảo đảm log dễ tìm hay tác vụ migration an toàn. Mỗi yếu tố cần được kiểm tra theo cách ứng dụng thực sự được xây dựng và vận hành.

> [!TIP] Tách cấu hình
> Hãy hỏi: nếu đổi database hoặc API key giữa staging và production, có cần sửa và build lại mã nguồn không? Nếu có, hãy xem lại ranh giới giữa code, config và secret.

> [!WARNING] Stateless có giới hạn
> Stateless không có nghĩa ứng dụng không dùng trạng thái. Nó có nghĩa trạng thái cần tồn tại lâu dài không bị giữ riêng trong RAM hay ổ đĩa tạm của một process. Database, Redis và object storage vẫn có trạng thái, nhưng là tài nguyên được quản lý ngoài vòng đời process.

> [!NOTE] Tương đồng không tuyệt đối
> Dev và production nên gần nhau về cách chạy, dependency và loại dịch vụ, nhưng dữ liệu, quyền truy cập và secret cần được phân tách phù hợp. Mục tiêu là giảm sai khác gây lỗi, không chia sẻ bí mật production tùy tiện.

## 7. Ví dụ minh họa
Giả sử nhóm phát triển một dịch vụ đặt hàng bằng Java và Spring Boot. Dịch vụ chạy local, staging và production; nó dùng PostgreSQL, Redis, queue để gửi email sau khi đặt hàng.

1. Nhóm duy trì một codebase trong Git. Các nhánh và bản phát hành được quản lý, nhưng không tạo repo riêng chỉ để chạy production.
2. Khai báo thư viện trong Maven. Máy mới có thể dựng ứng dụng từ manifest thay vì phụ thuộc vào cài đặt thủ công.
3. Đưa URL PostgreSQL, Redis, queue, port và chế độ debug vào cấu hình môi trường. Bí mật được cấp từ secret manager, không commit vào repo.
4. Ứng dụng nhận địa chỉ tài nguyên qua cấu hình. Local có thể trỏ tới PostgreSQL local, production tới PostgreSQL cloud; logic đặt hàng không cần đổi chỉ vì vị trí dịch vụ đổi.
5. Pipeline tạo artifact ở bước build. Bước release ghép artifact với cấu hình tương ứng; bước run khởi chạy bản release. Rollback chọn lại release đã biết thay vì chỉnh tay mã trên máy chủ.
6. Session và trạng thái đơn hàng không nằm trong RAM của API process. Trạng thái bền vững ở database; dữ liệu tạm phù hợp có thể ở Redis. API có thể scale bằng instance bổ sung.
7. API lắng nghe port được cấu hình, worker queue chạy thành process riêng. Khi dừng, mỗi process xử lý tín hiệu, hoàn tất việc đang làm khi có thể rồi đóng kết nối.
8. Ứng dụng ghi log ra stdout/stderr; nền tảng gom log. Migration chạy như tiến trình quản trị độc lập, dùng cùng phiên bản code và cấu hình kết nối đã kiểm soát.

Kết quả là nhóm có một cách vận hành nhất quán hơn giữa môi trường, đồng thời mỗi yếu tố vẫn cần được kiểm tra riêng: ví dụ tăng instance API không giải quyết được nếu worker xử lý trùng message mà không có cơ chế an toàn.

## 8. Thực hành
**Đề bài:** Giả sử dịch vụ đặt lịch đang lưu session trong RAM của một máy, ghi log vào file riêng trên máy đó, và hardcode URL database trong mã. Hãy đề xuất thay đổi theo ít nhất ba yếu tố Twelve-Factor, đồng thời nêu rủi ro còn cần xử lý.

- [ ] Chỉ ra yếu tố liên quan đến cấu hình database.
- [ ] Chỉ ra yếu tố liên quan đến session và mở rộng instance.
- [ ] Đề xuất cách xuất và thu thập log.
- [ ] Nêu ít nhất một giới hạn hoặc việc cần kiểm tra thêm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Chuyển URL database sang cấu hình môi trường hoặc secret manager phù hợp, tương ứng với Config. Lưu session ở kho dùng chung như Redis hoặc thiết kế xác thực không phụ thuộc session cục bộ, tương ứng với Processes; cần xem xét TTL, lỗi kho session và bảo vệ dữ liệu. Ghi log ra stdout/stderr để nền tảng thu thập, tương ứng với Logs. Khi scale nhiều instance, cần kiểm tra thêm khả năng xử lý request đồng thời và việc đóng kết nối khi shutdown.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Config với Dependencies** — Config thay đổi theo môi trường như URL database; Dependencies là thư viện ứng dụng cần và được khai báo trong manifest.
- **Nhầm Build với Release** — Build tạo artifact; Release gắn artifact với cấu hình để có bản triển khai cụ thể.
- **Nhầm stateless với không có dữ liệu** — Ứng dụng vẫn lưu dữ liệu, nhưng trạng thái quan trọng không phụ thuộc vào RAM hay file tạm của một process.
- **Nhầm port binding với API Gateway** — Port binding là cách process tự lắng nghe cổng; API Gateway là thành phần định tuyến hoặc áp chính sách ở ranh giới hệ thống.

## 10. Giải thích bằng lời của bạn
1. Vì sao một codebase có thể được triển khai thành nhiều lần phát hành?
2. Hãy giải thích bằng ví dụ cách cấu hình ngoài mã giúp đổi môi trường.
3. Điều gì khiến một process stateless dễ scale ngang hơn?
4. Bạn sẽ mô tả ranh giới giữa build, release và run như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của phương pháp Twelve-Factor App là gì?

A. Chuẩn hóa một ngôn ngữ lập trình cho mọi dịch vụ  
B. Giúp ứng dụng dịch vụ dễ triển khai, bảo trì và mở rộng qua các môi trường  
C. Thay thế hoàn toàn cơ sở dữ liệu bằng message queue  
D. Buộc mọi ứng dụng chạy trên cùng một nhà cung cấp cloud  

**Đáp án:** B. **Giải thích:** Twelve-Factor là tập nguyên tắc thực hành, không ép ngôn ngữ, cơ sở dữ liệu hay nhà cung cấp cụ thể.

### Câu 2

Một ứng dụng cần khai báo rõ thư viện và package để máy mới dựng được môi trường lặp lại. Yếu tố nào liên quan trực tiếp nhất?

A. Dependencies  
B. Logs  
C. Port binding  
D. Disposability  

**Đáp án:** A. **Giải thích:** Dependencies yêu cầu khai báo và cô lập các thư viện cần thiết thay vì dựa vào cài đặt sẵn trên máy.

### Câu 3

Một nhóm muốn đổi URL database giữa staging và production mà không sửa mã nguồn. Cách nào phù hợp nhất?

A. Đặt URL trong một hằng số rồi sửa trước mỗi lần deploy  
B. Lưu URL cùng mã nghiệp vụ để mọi instance tự đọc  
C. Cung cấp URL qua cấu hình môi trường hoặc secret manager phù hợp  
D. Tạo một codebase riêng cho từng database  

**Đáp án:** C. **Giải thích:** Config tách cấu hình theo môi trường khỏi codebase; cách hardcode hoặc tạo repo riêng làm tăng sai khác và thao tác thủ công.

### Câu 4

Những lựa chọn nào mô tả đúng các yếu tố Twelve-Factor? (chọn nhiều)

A. Log có thể được ghi ra stdout/stderr để hệ thống bên ngoài thu thập  
B. Admin process nên dùng codebase và môi trường nhất quán với ứng dụng chính  
C. Mọi session bắt buộc lưu trong RAM để giảm độ trễ  
D. Một process chỉ được phục vụ trên một máy cố định, không được nhân bản  

**Đáp án:** A, B. **Giải thích:** Logs coi log là luồng sự kiện do nền tảng thu thập; Admin processes chạy độc lập nhưng nhất quán. Session cục bộ và process cố định cản trở scale, thay thế.

### Câu 5

Đúng hay sai: Tách build, release và run giúp phân biệt việc tạo artifact, gắn artifact với cấu hình môi trường và chạy ứng dụng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Build tạo artifact; release ghép artifact với config; run khởi chạy ứng dụng từ bản release.

### Câu 6

Vì sao lưu session trong RAM của một instance có thể gây vấn đề khi tăng số instance?

**Đáp án:** Request tiếp theo có thể được chuyển tới instance khác, nơi không có session trong RAM của instance ban đầu. Đưa trạng thái cần chia sẻ ra kho bên ngoài giúp các instance xử lý nhất quán hơn.

### Câu 7

Hãy nêu một ví dụ về Admin process và giải thích vì sao nên chạy nó độc lập với process phục vụ request.

**Đáp án:** Migration database là một ví dụ. Chạy nó như tiến trình một lần giúp kiểm soát thời điểm và kết quả thay đổi schema mà không trộn công việc quản trị vào vòng đời xử lý request; nó vẫn nên dùng cùng codebase và môi trường với ứng dụng.

## 12. Tóm tắt kiến thức
- Twelve-Factor áp dụng cho web app, backend service, SaaS và hệ thống cloud-native để làm rõ cách xây dựng và vận hành ứng dụng.
- Codebase, Dependencies và Config giúp quản lý mã, thư viện và khác biệt giữa môi trường.
- Backing services cùng Build/Release/Run tách tài nguyên phụ trợ và vòng đời phát hành.
- Processes stateless, Port binding và Concurrency hỗ trợ chạy, thay thế và mở rộng ứng dụng.
- Disposability, Dev/prod parity, Logs và Admin processes giúp vận hành nhất quán, quan sát được và kiểm soát tác vụ một lần.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Kiến trúc hệ thống back-end.
- Twelve-Factor App

## 14. Bài học tiếp theo
[Lợi ích, áp dụng và kiểm tra nguyên tắc Twelve-Factor](./02-loi-ich-ap-dung-va-kiem-tra-nguyen-tac-twelve-factor.md) sẽ giúp bạn đánh giá nguyên tắc nào đã được áp dụng và chọn cải tiến phù hợp cho một dự án thực tế.
