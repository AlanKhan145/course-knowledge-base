---
id: "kientruc-backend--23"
title: "Đóng gói và triển khai dịch vụ back-end"
description: "Bạn sẽ đóng gói dịch vụ Java, tổ chức cấu hình triển khai và thiết kế pipeline có kiểm tra sức khỏe cùng phương án rollback."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "docker", "trien-khai"]
objectives:
  - "Giải thích vai trò của image, container và các giai đoạn build, release, run."
  - "Vận dụng Dockerfile nhiều giai đoạn để đóng gói ứng dụng Java."
  - "Phân biệt cấu hình theo môi trường với secret và nêu cách quản lý an toàn."
  - "Mô tả pipeline triển khai có kiểm thử, health check, rollback và mở rộng ngang."
prerequisites:
  - "Lợi ích, áp dụng và kiểm tra nguyên tắc Twelve-Factor"
assessment: true
---

# Đóng gói và triển khai dịch vụ back-end
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ cách biến mã nguồn thành một đơn vị chạy nhất quán, rồi đưa đơn vị đó qua các môi trường bằng quy trình có kiểm tra và đường lui. Cách làm này nối nguyên tắc Twelve-Factor với triển khai back-end Java trong thực tế.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ứng dụng chạy được trên máy lập trình viên chưa chắc chạy ổn trên máy chủ, vì môi trường, thư viện và cấu hình có thể khác nhau. Đóng gói ứng dụng thành image giúp mô tả phần mềm cùng runtime cần thiết, còn triển khai là đưa phiên bản đã đóng gói vào môi trường thực thi. Bài này tiếp nối các nguyên tắc Twelve-Factor như dependency tường minh, cấu hình tách khỏi mã, tiến trình stateless và khả năng khởi động, dừng an toàn. Trọng tâm là các quyết định thực tế quanh Java service, pipeline và vận hành nhiều instance.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của image, container và các giai đoạn build, release, run.
- [ ] Vận dụng Dockerfile nhiều giai đoạn để đóng gói ứng dụng Java.
- [ ] Phân biệt cấu hình theo môi trường với secret và nêu cách quản lý an toàn.
- [ ] Mô tả pipeline triển khai có kiểm thử, health check, rollback và mở rộng ngang.

## 3. Kiến thức cần chuẩn bị
Đọc [Lợi ích, áp dụng và kiểm tra nguyên tắc Twelve-Factor](./02-loi-ich-ap-dung-va-kiem-tra-nguyen-tac-twelve-factor.md) để ôn cách tách cấu hình, khai báo dependency và giữ tiến trình không lưu trạng thái cục bộ lâu dài.

Hai khái niệm cần nhớ: **artifact** (sản phẩm build có thể phát hành, chẳng hạn file JAR) được tạo từ mã và dependency; **runtime** (môi trường chạy) cung cấp JVM cùng tài nguyên cho ứng dụng. Image thường chứa runtime và artifact để tạo container, nhưng cấu hình triển khai như địa chỉ dịch vụ bên ngoài được cung cấp riêng.

## 4. Thử đoán trước
1. Nếu cùng một image được dùng ở staging và production, phần nào cần thay đổi khi database khác nhau?
2. Container đang chạy nhưng ứng dụng chưa kết nối được database, kiểm tra nào nên quyết định có nhận lưu lượng hay không?
3. Nếu bản phát hành mới gây lỗi, điều gì cần được giữ lại để quay về phiên bản cũ?

## 5. Kiến thức cốt lõi

### 5.1. Image và container
**Container image** (ảnh container) là gói bất biến gồm filesystem, ứng dụng và metadata để runtime khởi chạy. **Container** (phiên bản thực thi của image) là một tiến trình được cô lập theo cơ chế của nền tảng. Có thể tạo nhiều container từ cùng image; mỗi container có trạng thái chạy riêng, còn image nên được gắn định danh phiên bản rõ ràng.

Không nên nhầm image với máy ảo đầy đủ. Container thường dùng chung kernel của máy chủ, vì vậy image Java cần chứa JRE phù hợp nhưng không chứa một hệ điều hành máy ảo riêng. Lưu trữ dữ liệu lâu dài nên đặt ở database hoặc dịch vụ lưu trữ bên ngoài, không dựa vào filesystem có thể bị thay khi container được tạo lại.

### 5.2. Tách build, release và run
**Build** biến mã nguồn thành artifact và image. **Release** gắn image đã build với cấu hình của môi trường để tạo phiên bản triển khai. **Run** khởi động phiên bản đó thành các tiến trình phục vụ yêu cầu. Tách ba việc giúp tránh việc biên dịch khác nhau ở mỗi máy chủ và cho phép xác định chính xác image nào đang chạy.

Một nguyên tắc hữu ích là build một lần, phát hành cùng image qua các môi trường. Không nhúng mật khẩu hoặc địa chỉ production vào image. Mỗi môi trường cấp cấu hình thích hợp khi chạy, nhưng logic ứng dụng vẫn như nhau.

### 5.3. Dockerfile nhiều giai đoạn cho Java
**Multi-stage build** (build nhiều giai đoạn) dùng một giai đoạn có công cụ build, rồi chỉ chép kết quả cần thiết sang giai đoạn chạy. Nhờ vậy image runtime không phải mang theo Maven, mã nguồn và cache build. Ví dụ dưới đây giả định dự án Maven tạo `target/app.jar`:

```dockerfile
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml .
COPY src ./src
RUN mvn -B -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app
RUN useradd --system --uid 10001 appuser
COPY --from=build /workspace/target/app.jar /app/app.jar
USER 10001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
```

Giai đoạn đầu dùng JDK và Maven để đóng gói; giai đoạn cuối chỉ dùng JRE và JAR. Chạy tiến trình bằng người dùng không phải root giảm quyền nếu ứng dụng bị khai thác. `EXPOSE` mô tả cổng dự kiến trong image, không tự mở cổng máy chủ. Ở dự án thật, cần chọn tag image nền phù hợp chính sách cập nhật, kiểm soát dependency và tận dụng cache build; tránh tag `latest` không xác định phiên bản khi cần tái lập.

### 5.4. Cấu hình môi trường và secret
**Configuration** (cấu hình) là giá trị thay đổi theo nơi chạy, như cổng, chế độ log, hoặc URL database. **Secret** (bí mật) là thông tin cần hạn chế truy cập, như mật khẩu, API key và khóa ký. Biến môi trường là cách phổ biến để ứng dụng nhận cấu hình, nhưng secret có thể được cấp qua secret manager hoặc cơ chế secret của nền tảng. Không commit secret vào Git, không đưa vào Dockerfile hay lớp image, cũng không in chúng ra log.

Ứng dụng Spring Boot có thể đọc biến môi trường như `SPRING_DATASOURCE_URL` và `SPRING_DATASOURCE_PASSWORD`; nền tảng cấp giá trị khi chạy. Việc tách cấu hình không đồng nghĩa mọi giá trị đều an toàn: quyền đọc secret cần giới hạn theo dịch vụ và môi trường. Có thể xoay vòng credential theo quy trình, đồng thời tránh ghi secret trong thông báo lỗi.

### 5.5. Pipeline phát hành
**Continuous integration/continuous delivery (CI/CD)** là quy trình tự động tích hợp, kiểm tra và đưa phần mềm đến môi trường phát hành. Một pipeline hợp lý tạo artifact/image, chạy kiểm tra, lưu image theo định danh bất biến, rồi triển khai chính image đó. Các bước cần phản hồi rõ: nếu build hoặc kiểm thử thất bại thì phiên bản không được chuyển sang bước phát hành.

```mermaid
flowchart LR
A["Mã nguồn"] --> B["Build image"]
B --> C["Kiểm thử"]
C --> D["Phát hành image"]
D --> E["Triển khai môi trường"]
E --> F["Health check"]
F --> G["Theo dõi hoặc rollback"]
```

**Health check** (kiểm tra sức khỏe) giúp nền tảng phân biệt tiến trình đã khởi động, sẵn sàng nhận lưu lượng và còn sống. Liveness có thể phát hiện tiến trình mắc kẹt cần khởi động lại; readiness cho biết instance có nên nhận request chưa. Không nên dùng kiểm tra quá nông chỉ xác nhận cổng mở, cũng không nên buộc mọi health check phụ thuộc sâu vào tất cả dịch vụ ngoài nếu điều đó gây khởi động lại dây chuyền.

### 5.6. Rollback và mở rộng ngang
**Rollback** (quay lui) đưa hệ thống về phiên bản phát hành trước khi phiên bản mới gây sự cố. Muốn rollback đáng tin cậy, cần giữ image cũ, biết cấu hình gắn với release, theo dõi sức khỏe và có cách chuyển lưu lượng lại. Thay đổi schema database cần tương thích giữa phiên bản cũ và mới; nếu migration phá tương thích, chỉ đổi image có thể không đủ để khôi phục.

**Horizontal scaling** (mở rộng ngang) tăng số instance thay vì chỉ tăng tài nguyên cho một instance. Nó phù hợp khi có thể phân phối request qua nhiều tiến trình và trạng thái không bị giữ riêng trong RAM hay filesystem của một instance. Cần cân nhắc giới hạn database, hàng đợi, chi phí vận hành và khả năng chống xử lý trùng lặp ở worker.

## 6. Giải thích chi tiết
Đóng gói giải quyết vấn đề “máy này chạy, máy kia lỗi” bằng cách chuẩn hóa ứng dụng và runtime. Nó không đóng gói mọi thứ của hệ thống: database, message broker, DNS, quyền truy cập và cấu hình vẫn là phần phụ thuộc phải được khai báo, cấp phát và vận hành. Container giúp tạo đơn vị triển khai nhất quán, nhưng không tự làm ứng dụng stateless hay bảo mật.

Pipeline nên kiểm tra càng sớm càng tốt. Build xác nhận mã có thể biên dịch và dependency giải được; kiểm thử tự động kiểm tra hành vi; kiểm tra image có thể xác nhận gói phát hành theo chính sách nội bộ. Sau triển khai, readiness có thể giữ instance mới khỏi luồng request cho tới khi khởi tạo hoàn tất. Liveness nên kiểm tra khả năng tiến trình tiếp tục hoạt động, tránh coi việc database tạm thời chậm là lý do luôn khởi động lại app.

> [!TIP] Gắn định danh
> Gắn image bằng phiên bản phát hành hoặc digest bất biến. Ghi nhận image và cấu hình của từng release để biết chính xác phiên bản nào cần triển khai lại khi rollback.

Rollback có giới hạn. Nếu bản mới đã ghi dữ liệu theo định dạng mà bản cũ không hiểu, quay lại code có thể làm lỗi nặng hơn. Thiết kế migration theo hướng tương thích trong giai đoạn chuyển đổi: mở rộng schema trước, triển khai code tương thích, rồi mới dọn phần cũ khi không còn phiên bản cần nó. Đây là lựa chọn thiết kế, không phải bảo đảm tự động của Docker.

> [!WARNING] Không đặt secret
> Secret trong image có thể bị lộ qua registry, cache build hoặc người có quyền tải image. Hãy cấp secret khi chạy, giới hạn quyền truy cập và không đưa giá trị bí mật vào log hay metadata release.

**Orchestration** (điều phối container) hữu ích khi cần quản lý nhiều instance và máy chủ: lập lịch, thay instance lỗi, phân phối lưu lượng, cập nhật dần và cấp tài nguyên theo khai báo. Một ứng dụng nhỏ, ít thay đổi, có thể được chạy bằng nền tảng đơn giản hơn; orchestration bổ sung mô hình vận hành, cấu hình và yêu cầu kỹ năng. Nên cân nhắc khi tự quản lý vòng đời nhiều container trở nên khó, hoặc cần tính sẵn sàng và mở rộng có điều phối. Dù có orchestration, vẫn cần thiết kế health check, giới hạn tài nguyên, logging, bảo mật và quy trình rollback.

## 7. Ví dụ minh họa
Giả sử nhóm xây dựng API đơn hàng bằng Java Spring Boot. Staging và production dùng database riêng, đồng thời nhóm muốn giảm nguy cơ phát hành lỗi.

1. Nhóm khai báo dependency trong Maven và tạo Dockerfile nhiều giai đoạn. Giai đoạn build đóng gói JAR; image chạy chỉ giữ JRE, JAR và người dùng không phải root. Lý do: giảm thành phần không cần thiết trong môi trường chạy và làm build có thể lặp lại.
2. Pipeline build image với định danh release, chạy kiểm thử rồi lưu image. Không nhúng URL database hay mật khẩu vào image để có thể dùng cùng image ở hai môi trường.
3. Khi triển khai staging, nền tảng cấp URL database staging và secret tương ứng. Sau khi kiểm tra hành vi, cùng image được đưa đến production với cấu hình production riêng.
4. Instance mới báo readiness sau khi khởi động và sẵn sàng nhận request. Nếu kiểm tra không đạt, pipeline dừng bước chuyển lưu lượng; nhóm xem log và trạng thái thay vì coi việc container tạo thành công là đủ.
5. Nếu phát hành mới lỗi, nhóm triển khai lại image trước đó. Trước đó cần xác nhận thay đổi schema tương thích; nếu migration không tương thích, rollback ứng dụng đơn thuần chưa chắc khôi phục dịch vụ.
6. Khi cần thêm năng lực xử lý, nhóm tăng số instance sau bộ cân bằng tải. Họ kiểm tra database có chịu được số kết nối tăng và bảo đảm session không lưu trong bộ nhớ riêng của một instance.

## 8. Thực hành
Một dịch vụ Java dùng Spring Boot cần chạy ở staging và production. Hãy phác thảo quy trình từ mã nguồn đến phát hành, nêu cấu hình và secret, health check, điều kiện rollback, và lý do có hoặc chưa cần orchestration.

- [ ] Chỉ ra nội dung thuộc image và nội dung được cấp khi chạy.
- [ ] Nêu ít nhất ba bước pipeline theo thứ tự.
- [ ] Phân biệt readiness với liveness trong tình huống triển khai.
- [ ] Nêu một điều kiện cần kiểm tra trước khi rollback.
- [ ] Giải thích một điều kiện khiến mở rộng ngang có ích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý: build JAR trong giai đoạn Maven/JDK, chép JAR sang image runtime JRE và chạy bằng người dùng không phải root. Pipeline build image định danh rõ, chạy kiểm thử, phát hành image rồi triển khai staging trước production. URL database và mật khẩu được cấp từ cấu hình và secret manager khi chạy, không đưa vào image. Readiness quyết định instance đã nhận request được chưa; liveness phát hiện tiến trình không còn hoạt động bình thường. Nếu health check sau phát hành thất bại, chuyển lại image trước đó sau khi xác nhận migration còn tương thích. Orchestration đáng cân nhắc nếu phải quản lý nhiều instance, thay instance lỗi hoặc cập nhật dần; mở rộng ngang hiệu quả khi request có thể phân phối và trạng thái dùng chung được lưu ngoài tiến trình.

</details>

## 9. Những lỗi thường gặp
- **Nhầm image với container** — image là khuôn gói bất biến; container là tiến trình được tạo từ image.
- **Nhầm cấu hình với secret** — cả hai có thể thay theo môi trường, nhưng secret cần giới hạn quyền và tránh lộ trong log hoặc image.
- **Nhầm container khởi động với dịch vụ sẵn sàng** — tiến trình có thể chạy nhưng chưa phục vụ được; readiness giúp điều khiển nhận lưu lượng.
- **Nhầm rollback với khôi phục toàn hệ thống** — quay lại image không tự hoàn tác dữ liệu hoặc migration đã ghi.

## 10. Giải thích bằng lời của bạn
1. Vì sao dùng cùng image qua staging và production giúp giảm sai lệch?
2. Dockerfile nhiều giai đoạn tách những công việc nào, và điều đó có ích ra sao?
3. Readiness và liveness trả lời hai câu hỏi vận hành nào?
4. Điều kiện nào khiến bạn chọn mở rộng ngang hoặc dùng orchestration?

## 11. Câu hỏi ôn tập

### Câu 1
Vai trò chính của giai đoạn build trong quy trình triển khai dịch vụ Java là gì?

A. Tạo artifact hoặc image từ mã nguồn và dependency đã khai báo.  
B. Thay mọi secret bằng giá trị mặc định để image tự chạy.  
C. Chọn máy chủ production sẽ nhận từng request.  
D. Giữ dữ liệu nghiệp vụ bên trong filesystem của container.  

**Đáp án:** A. **Giải thích:** Build tạo sản phẩm có thể phát hành; các lựa chọn khác thuộc cấu hình, định tuyến hoặc lưu trữ trạng thái.

### Câu 2
Vì sao dùng Dockerfile nhiều giai đoạn cho dịch vụ Java?

A. Để mọi máy chủ phải cài Maven trước khi chạy container.  
B. Để build bằng môi trường có công cụ rồi chỉ chép phần cần thiết sang image runtime.  
C. Để ghi cấu hình production trực tiếp vào lớp image cuối.  
D. Để thay thế database bằng filesystem của container.  

**Đáp án:** B. **Giải thích:** Multi-stage tách công cụ build khỏi runtime; nó không yêu cầu Maven ở máy chạy và không thay thế dịch vụ dữ liệu.

### Câu 3
Cách nào phù hợp để xử lý mật khẩu database khi cùng một image chạy ở staging và production?

A. Commit mật khẩu staging và production vào cùng file Java.  
B. Đóng gói mật khẩu vào image rồi gắn tag khác nhau.  
C. Cấp secret khi chạy qua cơ chế được kiểm soát quyền truy cập.  
D. In mật khẩu một lần khi khởi động để tiện kiểm tra.  

**Đáp án:** C. **Giải thích:** Secret nên được cấp ngoài image và giới hạn quyền; commit, đóng gói hoặc ghi log đều làm tăng nguy cơ lộ.

### Câu 4
Readiness check chủ yếu giúp nền tảng quyết định điều gì?

A. Có cần biên dịch lại mã nguồn hay không.  
B. Image có được lưu trong registry hay không.  
C. Có nên xóa database sau mỗi lần triển khai hay không.  
D. Instance đã sẵn sàng nhận lưu lượng hay chưa.  

**Đáp án:** D. **Giải thích:** Readiness điều khiển khả năng nhận request; build và lưu image diễn ra ở bước khác, còn xóa database không phải vai trò health check.

### Câu 5
Trước khi rollback một phiên bản ứng dụng có migration database, cần kiểm tra điều gì? (chọn nhiều)

A. Image phiên bản trước vẫn còn và có thể triển khai.  
B. Migration đã chạy có tương thích với phiên bản ứng dụng cũ hay không.  
C. Secret production đã được chép vào Dockerfile cũ.  
D. Image mới có thể bị xóa khỏi registry ngay lập tức.  

**Đáp án:** A, B. **Giải thích:** Cần image cũ và tính tương thích dữ liệu; nhúng secret là không an toàn, còn xóa image mới không giúp rollback.

### Câu 6
Đúng hay sai: Tăng số container luôn làm dịch vụ xử lý nhanh hơn, kể cả khi database đã quá tải.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mở rộng ngang có thể tăng tải lên database và các phụ thuộc; cần đánh giá nút nghẽn và giới hạn trước.

### Câu 7
Giả sử dịch vụ có nhiều instance, cần thay instance lỗi, cập nhật dần và điều phối lưu lượng. Vì sao nhóm có thể chọn orchestration?

**Đáp án:** Orchestration tự động hóa việc lập lịch và quản lý vòng đời nhiều container, hỗ trợ thay instance lỗi và cập nhật có kiểm soát. Nhóm vẫn phải cấu hình health check, bảo mật và rollback phù hợp.

## 12. Tóm tắt kiến thức
- Image đóng gói ứng dụng và runtime; container là tiến trình chạy từ image.
- Dockerfile nhiều giai đoạn cho phép dùng Maven/JDK khi build và giữ image runtime gọn hơn.
- Cấu hình được cấp theo môi trường; secret cần quản lý riêng, không nhúng vào image hoặc log.
- Pipeline nên nối build, kiểm thử, phát hành, triển khai và health check với định danh phiên bản rõ.
- Rollback cần image cũ và tương thích dữ liệu; mở rộng ngang cần trạng thái dùng chung ở ngoài tiến trình.
- Orchestration giúp quản lý nhiều container nhưng làm tăng phần vận hành cần thiết.

## 13. Tài liệu tham khảo
- Kiến trúc hệ thống back-end
- Twelve-Factor App
- Dockerfile reference
- Spring Boot Reference Documentation
- Kubernetes Concepts

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Nguyên tắc cloud-native](./04-on-tap-nguyen-tac-cloud-native.md) để kết nối đóng gói và triển khai với các nguyên tắc cloud-native đã học.
