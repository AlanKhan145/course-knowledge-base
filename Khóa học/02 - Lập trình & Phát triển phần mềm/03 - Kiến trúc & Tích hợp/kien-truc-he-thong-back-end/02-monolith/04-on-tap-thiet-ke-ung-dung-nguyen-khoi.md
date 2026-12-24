---
id: "kientruc-backend--08"
title: "Ôn tập: Thiết kế ứng dụng nguyên khối"
description: "Hệ thống hóa cách monolith được tổ chức, điểm mạnh và giới hạn, đồng thời vận dụng tiêu chí chọn kiến trúc qua câu hỏi ôn tập."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "monolith", "on-tap"]
objectives:
  - "Giải thích đặc điểm triển khai và luồng xử lý của monolith."
  - "So sánh lợi ích, giới hạn và khả năng mở rộng của monolith với microservices."
  - "Nhận diện tình huống phù hợp để chọn hoặc cải thiện monolith."
  - "Vận dụng thuật ngữ của module để phân tích các quyết định thiết kế."
prerequisites:
  - "Modular monolith với Java và Spring Boot"
assessment: true
---

# Ôn tập: Thiết kế ứng dụng nguyên khối

> [!SUMMARY] Tóm tắt nhanh
> Monolith giúp đội ngũ xây và đưa ứng dụng nhỏ, nghiệp vụ còn thay đổi vào sử dụng với ít hạ tầng phân tán. Bài ôn tập này giúp nhận ra lúc nào sự đơn giản đó có lợi, lúc nào các ranh giới và quy trình triển khai bắt đầu cản trở.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module này đi từ khái niệm ứng dụng nguyên khối đến đặc điểm triển khai, luồng request, ưu điểm và giới hạn khi quy mô tăng. Sau đó, module trình bày cách tổ chức monolith thành các module rõ ràng với Java và Spring Boot.

Điểm cốt lõi cần nhớ là monolith mô tả cách ứng dụng được tổ chức và triển khai, chứ không tự nói lên chất lượng mã nguồn. Một ứng dụng có thể là một đơn vị deploy nhưng vẫn có ranh giới module tốt. Ngược lại, nhiều service riêng cũng không tự động giải quyết được vấn đề thiết kế.

Bài ôn tập nối các ý thành một cách ra quyết định: xem quy mô nghiệp vụ, đội ngũ, nhu cầu mở rộng và khả năng vận hành. Người học sẽ ôn thuật ngữ, đọc sơ đồ luồng tổng quát và thực hành chọn phương án qua các tình huống.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích monolith qua đơn vị triển khai, tiến trình và dữ liệu thường dùng chung.
- [ ] So sánh ưu điểm ban đầu với các chi phí phát sinh khi ứng dụng lớn dần.
- [ ] Phân biệt monolith, modular monolith và microservices ở mức tổ chức triển khai.
- [ ] Chọn hướng cải thiện phù hợp khi có dấu hiệu nghẽn về bảo trì, đội ngũ hoặc mở rộng.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Nên xem lại [Monolith là gì, đặc điểm và ưu điểm](./01-monolith-la-gi-dac-diem-va-uu-diem.md) để nắm khái niệm và lợi ích nền tảng, cùng [Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith](./02-nhuoc-diem-nguong-chuyen-doi-va-cai-thien-monolith.md) để nhận diện các dấu hiệu cần thay đổi. Bài gần nhất là [Modular monolith với Java và Spring Boot](./03-modular-monolith-voi-java-va-spring-boot.md), tập trung vào cách tạo ranh giới bên trong một ứng dụng vẫn triển khai chung.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
    A["Một ứng dụng"] --> B["Một đơn vị triển khai"]
    A --> C["Module cùng tiến trình"]
    C --> D["Lời gọi nội bộ"]
    C --> E["Database thường dùng chung"]
    B --> F["Build và deploy toàn khối"]
    D --> G["Khởi đầu đơn giản"]
    E --> H["Có thể thành điểm nghẽn"]
    F --> I["Chi phí tăng khi lớn"]
    I --> J["Mô-đun hóa hoặc tách dần"]
```

Một monolith thường chứa giao diện, logic nghiệp vụ và truy cập dữ liệu trong cùng ứng dụng. Khi request đến, ứng dụng định tuyến tới phần xử lý, chạy logic, truy cập dữ liệu rồi trả response; nhiều lời gọi nội bộ không cần đi qua mạng.

Đơn vị triển khai chung làm quy trình ban đầu dễ hiểu, nhưng thay đổi cũng thường kéo theo build, test và deploy toàn ứng dụng. Database chung giúp giao dịch thuận tiện lúc đầu, song có thể hạn chế việc tối ưu hoặc mở rộng độc lập theo từng miền.

Mô-đun hóa giữ một ứng dụng triển khai chính nhưng tổ chức bên trong rõ ràng hơn. Nếu nhu cầu độc lập về phát triển hoặc scale trở nên thực sự quan trọng, đội ngũ có thể cân nhắc tách dần theo miền thay vì mặc định chuyển toàn bộ sang microservices.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Monolithic application** (ứng dụng nguyên khối) | Ứng dụng được xây như một khối thống nhất; các thành phần tích hợp và thường chạy như một service. | Đăng nhập, giỏ hàng và thanh toán cùng thuộc một ứng dụng. |
| **Deployment unit** (đơn vị triển khai) | Artifact được build và phát hành như một đơn vị. Đây là đặc điểm triển khai, không phải thước đo chất lượng mã. | Một ứng dụng được đóng gói thành một JAR. |
| **Codebase** (cơ sở mã) | Tập hợp mã nguồn mà đội ngũ cùng phát triển và quản lý. | Các module đơn hàng và tồn kho nằm trong cùng repository. |
| **Artifact** (gói đầu ra) | Gói ứng dụng được tạo ra sau bước build để triển khai. | Một WAR chứa ứng dụng web. |
| **Local call** (lời gọi nội bộ) | Lời gọi giữa các thành phần trong cùng ứng dụng hoặc tiến trình, không phải request qua mạng giữa hai service. | Module đơn hàng gọi logic tồn kho trong ứng dụng. |
| **Database chung** (cơ sở dữ liệu dùng chung) | Một cơ sở dữ liệu được nhiều phần của ứng dụng cùng truy cập. | Module sản phẩm và đơn hàng cùng dùng database chính. |
| **ACID transaction** (giao dịch ACID) | Giao dịch tuân theo tính nguyên tử, nhất quán, cô lập và bền vững; thường dễ phối hợp hơn khi dữ liệu nằm trong cùng ranh giới giao dịch. | Trừ tồn kho và ghi đơn trong một giao dịch phù hợp. |
| **Redeploy** (triển khai lại) | Phát hành lại ứng dụng sau khi build phiên bản mới. Với monolith, thay đổi nhỏ thường vẫn cần triển khai lại khối ứng dụng. | Sửa endpoint rồi phát hành lại ứng dụng. |
| **Microservices** (kiến trúc vi dịch vụ) | Hệ thống gồm nhiều service có thể được phát triển, triển khai và mở rộng độc lập hơn, đổi lại cần vận hành giao tiếp phân tán. | Service thanh toán được phát hành riêng với service catalog. |
| **Modularize the monolith** (mô-đun hóa monolith) | Tổ chức ứng dụng nguyên khối thành các module hoặc lát cắt chức năng có trách nhiệm và phụ thuộc rõ. | Module đơn hàng sở hữu luồng nghiệp vụ đơn hàng. |
| **Vertical slice** (lát cắt chức năng) | Cách chia theo một chức năng xuyên qua các lớp cần thiết, thay vì chỉ gom mọi mã cùng loại kỹ thuật. | Chức năng đặt hàng gồm API, nghiệp vụ và truy cập dữ liệu liên quan. |
| **Load balancer** (bộ cân bằng tải) | Thành phần phân phối request tới nhiều instance của ứng dụng. | Nhiều bản chạy giống nhau phục vụ cùng ứng dụng monolith. |
| **MVP** (sản phẩm khả dụng tối thiểu) | Phiên bản có phạm vi tối thiểu để kiểm chứng nhu cầu hoặc ý tưởng sản phẩm. | Công cụ nội bộ ban đầu hỗ trợ tạo và theo dõi yêu cầu. |
| **Proof of concept** (bản thử nghiệm ý tưởng) | Bản thử nhằm kiểm tra một ý tưởng hoặc khả năng kỹ thuật trước khi đầu tư đầy đủ. | Một ứng dụng nhỏ kiểm tra luồng đặt hàng. |
| **Subdomain** (miền con nghiệp vụ) | Phần nghiệp vụ có phạm vi và khái niệm riêng trong hệ thống. | Thanh toán và quản lý hàng hóa có thể là các miền khác nhau. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu câu về scale (Câu 5):** Cần phân biệt “có scale được” với “scale linh hoạt theo từng phần”. Monolith có thể chạy nhiều instance giống nhau sau bộ cân bằng tải, nên phát biểu rằng monolith chắc chắn không thể scale là sai. Tuy nhiên, nếu chỉ tìm kiếm bị tải cao, cách phổ biến là tăng tài nguyên cho cả ứng dụng; vì vậy phương án nói monolith scale từng module độc lập như service riêng cũng sai.

**Mẫu câu về giao dịch (Câu 8):** ACID không có nghĩa mọi lỗi đều biến mất. Lợi thế đến từ việc logic và dữ liệu chính thường nằm trong cùng ứng dụng và ranh giới giao dịch, giúp phối hợp cập nhật dễ hơn. Loại phương án cho rằng microservices luôn dễ giao dịch hơn hoặc monolith bắt buộc không dùng được giao dịch nhất quán.

**Mẫu câu tình huống (Câu 10):** Với MVP có một đội nhỏ, nhu cầu còn đổi và ít hạ tầng vận hành, chi phí thiết kế phân tán sớm có thể không đem lại lợi ích tương xứng. Chọn monolith có module rõ ràng là hợp lý. Không kết luận rằng microservices luôn chuyên nghiệp hơn; cũng không xem monolith là quyết định vĩnh viễn nếu sau này xuất hiện nhu cầu scale và trách nhiệm độc lập.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Monolith và mã nguồn lộn xộn:** monolith nói về ứng dụng như một khối triển khai; chất lượng tổ chức mã là vấn đề riêng. Có thể xây monolith sạch với module rõ ràng.
- **Một đơn vị deploy và một module:** monolith vẫn có thể gồm nhiều module nội bộ. Mô-đun hóa không tự biến ứng dụng thành microservices.
- **Scale toàn ứng dụng và scale từng phần:** có thể chạy nhiều instance monolith, nhưng thường nhân bản toàn ứng dụng. Service tách riêng có thể được scale độc lập hơn.
- **Giao tiếp nội bộ và giao tiếp phân tán:** lời gọi nội bộ thường tránh network hop; service qua mạng phải tính đến lỗi mạng và hợp đồng giao tiếp.
- **Database chung và giao dịch dễ:** database chung thuận tiện lúc đầu nhưng có thể tạo điểm nghẽn, phụ thuộc dữ liệu và khó mở rộng theo miền.
- **Dấu hiệu cần cải thiện và mệnh lệnh phải tách service:** build lâu, va chạm giữa đội hoặc khó scale là tín hiệu để đánh giá. Có thể mô-đun hóa hoặc tách một phần; không phải lúc nào cũng cần chuyển toàn hệ thống.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Đặc điểm nào mô tả đúng nhất một monolithic application?

A. Các phần thường tích hợp trong một ứng dụng và được triển khai như một đơn vị.  
B. Mỗi chức năng bắt buộc dùng một ngôn ngữ lập trình riêng.  
C. Mọi module luôn chạy trên máy chủ độc lập.  
D. Ứng dụng không thể truy cập database.  

**Đáp án:** A. **Giải thích:** Monolith thường là một ứng dụng và một đơn vị triển khai; các lựa chọn còn lại không phải đặc điểm của nó.

### Câu 2

Sau khi người dùng gửi request vào monolith bán hàng, luồng tổng quát nào hợp lý nhất?

A. Database tự chọn module rồi gửi response trực tiếp tới người dùng.  
B. Ứng dụng định tuyến tới module, xử lý nghiệp vụ, truy cập dữ liệu rồi trả response.  
C. Mọi request bắt buộc đi qua một service bên ngoài.  
D. Module thanh toán tạo một ứng dụng mới cho mỗi request.  

**Đáp án:** B. **Giải thích:** Request đi vào ứng dụng, được chuyển tới phần xử lý, có thể truy cập database chung rồi phản hồi; các lựa chọn khác đảo vai trò hoặc bịa cơ chế.

### Câu 3

Vì sao monolith thường dễ bắt đầu với đội ngũ nhỏ?

A. Nó bảo đảm không có bug sau khi deploy.  
B. Nó không cần thiết kế nghiệp vụ hay dữ liệu.  
C. Mã nguồn tập trung, dễ chạy local và ít hạ tầng giao tiếp phân tán ban đầu.  
D. Mọi chức năng có thể được scale độc lập ngay lập tức.  

**Đáp án:** C. **Giải thích:** Một codebase và ít thành phần phân tán giúp giảm công việc ban đầu; monolith không loại bỏ thiết kế hay lỗi.

### Câu 4

Đội ngũ sửa một rule nghiệp vụ nhỏ trong monolith. Hệ quả triển khai thường gặp là gì?

A. Chỉ module chứa rule được deploy độc lập theo mặc định.  
B. Không cần build lại nếu database dùng chung.  
C. Toàn bộ ứng dụng tự chuyển thành microservices.  
D. Có thể phải build, kiểm thử và triển khai lại ứng dụng như một khối.  

**Đáp án:** D. **Giải thích:** Đơn vị deploy chung khiến thay đổi nhỏ thường đi qua pipeline của toàn ứng dụng; database chung không loại bỏ bước build.

### Câu 5

Đúng hay sai: Monolith không thể mở rộng bằng cách chạy nhiều instance phía sau load balancer.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Monolith có thể chạy nhiều instance giống nhau. Giới hạn thường là khó scale riêng một phần đang nóng.

### Câu 6

Một ứng dụng có module tìm kiếm đang chịu tải cao, nhưng phần khác vẫn nhàn. Hạn chế nào của monolith liên quan trực tiếp nhất?

A. Không thể sửa lỗi trong mã nguồn.  
B. Thường phải scale cả ứng dụng thay vì riêng module tìm kiếm.  
C. Mỗi request luôn phải tạo database mới.  
D. Không thể đặt ứng dụng sau load balancer.  

**Đáp án:** B. **Giải thích:** Monolith có thể nhân nhiều instance, nhưng thường scale toàn khối; các lựa chọn còn lại khẳng định sai.

### Câu 7

Những lợi ích nào thường có ở monolith giai đoạn đầu? (chọn nhiều)

A. Quy trình deploy ban đầu có thể chỉ cần phát hành một đơn vị.  
B. Mọi team luôn làm việc độc lập tuyệt đối.  
C. Nhiều lời gọi nội bộ không cần qua mạng giữa các service.  
D. Không bao giờ cần kiểm thử hồi quy.  

**Đáp án:** A, C. **Giải thích:** Một đơn vị deploy và local call có thể làm quy trình đơn giản, hiệu quả. Monolith không bảo đảm tự chủ tuyệt đối hay loại bỏ kiểm thử.

### Câu 8

Vì sao giao dịch ACID thường dễ phối hợp hơn trong monolith?

A. Vì monolith không lưu dữ liệu bền vững.  
B. Vì mỗi module luôn có một database hoàn toàn độc lập.  
C. Vì dữ liệu và logic chính thường nằm trong cùng ranh giới ứng dụng và giao dịch.  
D. Vì mọi lỗi mạng đều bị loại bỏ khỏi hệ thống.  

**Đáp án:** C. **Giải thích:** Cùng ứng dụng và database thường giúp phối hợp giao dịch thuận tiện hơn. Điều đó không có nghĩa monolith không có lỗi hay luôn tách database.

### Câu 9

Đúng hay sai: Monolith đồng nghĩa với mã nguồn kém chất lượng và không thể tổ chức thành module rõ ràng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Monolith mô tả cách tổ chức triển khai. Bên trong vẫn có thể chia module và duy trì mã nguồn tốt.

### Câu 10

Giả sử một startup có đội nhỏ đang làm MVP, nghiệp vụ còn thay đổi và muốn hạn chế hạ tầng ban đầu. Hướng nào thực dụng nhất?

A. Chọn monolith và tổ chức module rõ để có thể điều chỉnh khi hệ thống phát triển.  
B. Chia mọi chức năng thành service riêng trước khi hiểu ranh giới nghiệp vụ.  
C. Dùng nhiều database độc lập để tránh phải xây API.  
D. Trì hoãn mọi lần phát hành cho đến khi hệ thống đạt quy mô lớn.  

**Đáp án:** A. **Giải thích:** Monolith thường phù hợp khi cần làm nhanh, ít hạ tầng và yêu cầu chưa ổn định; mô-đun hóa giúp quản lý thay đổi.

### Câu 11

Khi monolith lớn dần, những dấu hiệu nào có thể cho thấy cần cải thiện kiến trúc? (chọn nhiều)

A. Build và test kéo dài, thay đổi nhỏ cũng chạy pipeline lớn.  
B. Nhiều team va chạm trên codebase và ranh giới trách nhiệm mờ.  
C. Mọi module đều có thể deploy độc lập mà không phối hợp.  
D. Khó scale phần chịu tải cao riêng biệt.  

**Đáp án:** A, B, D. **Giải thích:** Đây là các dấu hiệu về pipeline, phối hợp đội ngũ và scale. C mô tả khả năng độc lập vốn không phải vấn đề nêu ra.

### Câu 12

Một đội muốn giữ một ứng dụng triển khai chính nhưng giảm phụ thuộc lộn xộn giữa các chức năng. Nên làm gì trước?

A. Tách ngay mọi bảng dữ liệu thành một service riêng.  
B. Mô-đun hóa monolith, chia trách nhiệm và ranh giới bên trong rõ hơn.  
C. Loại bỏ toàn bộ kiểm thử tích hợp.  
D. Đưa logic nghiệp vụ vào bộ cân bằng tải.  

**Đáp án:** B. **Giải thích:** Mô-đun hóa giữ đơn vị triển khai chính nhưng cải thiện tổ chức nội bộ; các lựa chọn khác không xử lý ranh giới module.

### Câu 13

Nêu hai khác biệt ngắn gọn giữa monolith và microservices về triển khai hoặc vận hành.

**Đáp án:** Monolith thường được triển khai như một đơn vị, còn microservices gồm nhiều service có thể deploy độc lập hơn. Microservices linh hoạt hơn khi scale từng phần nhưng làm tăng độ phức tạp vận hành và giao tiếp phân tán.

### Câu 14

Đúng hay sai: Microservices luôn là lựa chọn tốt hơn monolith, kể cả với ứng dụng nhỏ và đội ngũ nhỏ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Kiến trúc phù hợp tùy quy mô, đội ngũ, nhu cầu scale và chi phí vận hành; microservices không mặc định tốt hơn.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Monolith là ứng dụng có các phần tích hợp trong một khối và thường chạy như một service.
- Một đơn vị triển khai chung giúp build, chạy và phát hành ban đầu đơn giản.
- Local call và giao dịch trong cùng ranh giới thường thuận tiện hơn giao tiếp phân tán.
- Khi ứng dụng lớn, codebase, pipeline, database và phối hợp đội ngũ có thể trở thành điểm nghẽn.
- Monolith vẫn có thể scale bằng nhiều instance, nhưng thường khó scale riêng từng chức năng.
- Mô-đun hóa cải thiện ranh giới nội bộ mà vẫn giữ ứng dụng triển khai chung.
- Chọn kiến trúc theo bối cảnh và đánh giá dấu hiệu thực tế; không có lựa chọn tốt nhất cho mọi hệ thống.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Thiết kế một hệ thống back-end thực tế, viết ADR, dựng API và triển khai thử nghiệm).

Tiếp theo, học [Khái niệm microservices, cấu trúc và lợi ích](../03-dich-vu-va-tich-hop/01-khai-niem-microservices-cau-truc-va-loi-ich.md) để tìm hiểu cách chia hệ thống thành các service và những lợi ích, đánh đổi của hướng tiếp cận đó.
