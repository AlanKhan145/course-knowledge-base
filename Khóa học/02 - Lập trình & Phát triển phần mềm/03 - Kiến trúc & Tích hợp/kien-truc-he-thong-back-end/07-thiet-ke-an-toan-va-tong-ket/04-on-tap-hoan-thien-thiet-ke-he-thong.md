---
id: "kientruc-backend--28"
title: "Ôn tập: Hoàn thiện thiết kế hệ thống"
description: "Hệ thống hóa kiến thức bảo mật, dữ liệu phân tán và ra quyết định kiến trúc để đánh giá, cải thiện một thiết kế back-end."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "bao-mat", "he-phan-tan"]
objectives:
  - "Giải thích các nguyên tắc bảo mật và quyền truy cập trong back-end."
  - "So sánh các cách xử lý dữ liệu và nhất quán giữa dịch vụ."
  - "Chuyển yêu cầu hệ thống thành tiêu chí và mô tả quyết định bằng ADR."
  - "Vận dụng kiến thức để nhận xét một thiết kế và chọn cách kiểm chứng phù hợp."
prerequisites:
  - "Thiết kế kiến trúc qua yêu cầu và ADR"
assessment: true
---

# Ôn tập: Hoàn thiện thiết kế hệ thống

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối bảo mật, dữ liệu phân tán và quyết định kiến trúc thành một cách rà soát thiết kế back-end có căn cứ. Các câu hỏi giúp bạn nhận ra đánh đổi và chọn bước kiểm chứng phù hợp.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module cuối khóa đưa thiết kế từ mức chọn mô hình sang mức xem xét các điều kiện để hệ thống hoạt động an toàn và đáng tin cậy. Bạn đã học cách bảo vệ danh tính, dữ liệu và giao tiếp; cách xử lý quyền sở hữu dữ liệu cũng như nhất quán giữa dịch vụ; và cách biến yêu cầu thành quyết định có thể giải thích, kiểm chứng.

Khi rà soát hệ thống, không nên chỉ hỏi “dùng microservices hay monolith?”. Cần hỏi ai được phép làm gì, dữ liệu nào thuộc về dịch vụ nào, điều gì xảy ra khi một bước trong quy trình thất bại, và làm sao biết kiến trúc đáp ứng yêu cầu tải, độ trễ, độ sẵn sàng, bảo mật và chi phí. Bài ôn tập gom các câu hỏi đó thành một bản đồ và một đề kiểm tra.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích xác thực, phân quyền, đặc quyền tối thiểu và các lớp bảo vệ API.
- [ ] Phân biệt giao dịch cục bộ, nhất quán cuối cùng, saga và khóa lạc quan.
- [ ] Liệt kê các nội dung chính của ADR và các cách kiểm chứng thiết kế.
- [ ] Vận dụng các khái niệm để xử lý tình huống bảo mật và dữ liệu phân tán.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Đọc lại các bài trong module để đối chiếu chi tiết:

- [Bảo mật trong kiến trúc back-end](./01-bao-mat-trong-kien-truc-back-end.md)
- [Dữ liệu và nhất quán trong hệ thống phân tán](./02-du-lieu-va-nhat-quan-trong-he-thong-phan-tan.md)
- [Thiết kế kiến trúc qua yêu cầu và ADR](./03-thiet-ke-kien-truc-qua-yeu-cau-va-adr.md)

Bạn nên nắm HTTP, API và cơ sở dữ liệu quan hệ để hiểu các tình huống về xác thực, schema và giao dịch. Bài trước, [Thiết kế kiến trúc qua yêu cầu và ADR](./03-thiet-ke-kien-truc-qua-yeu-cau-va-adr.md), là điểm nối trực tiếp giữa yêu cầu và quyết định thiết kế.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
    A["Yêu cầu tải, độ trễ, sẵn sàng, bảo mật, chi phí"] --> B["Tiêu chí kiến trúc"]
    B --> C["Sơ đồ ngữ cảnh, container, luồng dữ liệu"]
    C --> D["ADR: lựa chọn và đánh đổi"]
    D --> E["Kiểm thử tải hoặc thử nghiệm nhỏ"]
    C --> F["Quyền sở hữu dữ liệu theo service"]
    F --> G["Giao dịch cục bộ, nhất quán cuối cùng, saga"]
    C --> H["Xác thực, phân quyền, bảo vệ API"]
    H --> I["Audit log và đặc quyền tối thiểu"]
```

Yêu cầu là điểm xuất phát: tiêu chí cần nói rõ điều gì quan trọng để so sánh phương án. Sơ đồ giúp xác định ranh giới hệ thống, các container và nơi dữ liệu đi qua. ADR ghi lại lựa chọn cùng đánh đổi để nhóm có thể hiểu lý do và xem xét lại khi bối cảnh đổi. Bảo mật và dữ liệu không phải phần phụ của sơ đồ: chúng ảnh hưởng đến ranh giới dịch vụ, luồng gọi và cách xử lý lỗi. Cuối cùng, kiểm thử tải hoặc thử nghiệm nhỏ cung cấp bằng chứng để điều chỉnh thiết kế.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Authentication** (xác thực) | Xác minh người dùng hoặc dịch vụ là ai. | Kiểm tra token trước khi xử lý yêu cầu. |
| **Authorization** (phân quyền) | Xác định chủ thể đã xác thực được phép làm hành động nào trên tài nguyên nào. | Chỉ vai trò quản trị mới được khóa tài khoản. |
| **Role-based access control** (kiểm soát truy cập theo vai trò) | Gán quyền cho vai trò, rồi gán người dùng hoặc dịch vụ vào vai trò phù hợp. | Vai trò hỗ trợ được đọc yêu cầu nhưng không sửa thanh toán. |
| **Permission-based access control** (kiểm soát truy cập theo quyền hạn) | Kiểm tra quyền cụ thể thay vì chỉ dựa vào tên vai trò. | Kiểm tra quyền `invoice:approve` trước khi duyệt hóa đơn. |
| **Secret** (bí mật xác thực) | Giá trị nhạy cảm như khóa API hoặc mật khẩu dùng để xác thực hay bảo vệ hệ thống. | Lấy khóa ký từ kho bí mật lúc chạy, không ghi vào mã nguồn. |
| **Encryption in transit** (mã hóa đường truyền) | Bảo vệ dữ liệu khi truyền giữa client, gateway và dịch vụ. | Dùng TLS cho kết nối API. |
| **Input validation** (kiểm tra đầu vào) | Kiểm tra cấu trúc, kiểu và giới hạn dữ liệu trước khi xử lý. | Từ chối số lượng đơn hàng âm. |
| **Rate limiting** (giới hạn tốc độ) | Giới hạn số yêu cầu trong một khoảng thời gian hoặc theo một khóa nhận diện. | Hạn chế gọi đăng nhập liên tục để giảm lạm dụng. |
| **Audit log** (nhật ký kiểm toán) | Ghi lại sự kiện quan trọng để truy vết ai làm gì và khi nào, với quyền truy cập phù hợp. | Ghi nhận việc thay đổi quyền của tài khoản. |
| **Least privilege** (đặc quyền tối thiểu) | Chỉ cấp quyền vừa đủ cho công việc cần thực hiện. | Dịch vụ báo cáo chỉ có quyền đọc dữ liệu cần thiết. |
| **Service-to-service authorization** (phân quyền giữa dịch vụ) | Kiểm tra quyền của dịch vụ gọi khi dịch vụ này yêu cầu dịch vụ khác thực hiện hành động. | Dịch vụ đơn hàng chỉ được gọi thao tác tạo thanh toán đã cấp quyền. |
| **Data ownership** (quyền sở hữu dữ liệu) | Quy định dịch vụ nào chịu trách nhiệm chính với dữ liệu và thay đổi dữ liệu đó. | Dịch vụ đơn hàng quản lý trạng thái đơn hàng của mình. |
| **Shared schema** (schema dùng chung) | Cấu trúc cơ sở dữ liệu được nhiều dịch vụ cùng phụ thuộc hoặc cùng ghi. | Hai dịch vụ cùng ghi trực tiếp bảng đơn hàng, làm thay đổi khó phối hợp. |
| **Local transaction** (giao dịch cục bộ) | Giao dịch nguyên tử trong phạm vi một cơ sở dữ liệu hoặc ranh giới giao dịch được quản lý. | Cập nhật đơn hàng và các dòng hàng cùng transaction. |
| **Eventual consistency** (nhất quán cuối cùng) | Các bản sao hoặc dịch vụ có thể tạm thời khác nhau nhưng hội tụ nếu cập nhật được truyền và xử lý thành công. | Danh mục hiển thị tồn kho mới sau khi sự kiện cập nhật được xử lý. |
| **Saga** (chuỗi giao dịch phân tán) | Quy trình gồm các giao dịch cục bộ qua nhiều dịch vụ, kèm hành động bù hoặc xử lý thất bại khi cần. | Nếu giữ chỗ hàng thành công nhưng thanh toán thất bại, quy trình hủy giữ chỗ. |
| **Optimistic locking** (khóa lạc quan) | Phát hiện xung đột cập nhật bằng phiên bản hoặc điều kiện kiểm tra thay vì khóa độc quyền kéo dài. | Cập nhật chỉ thành công nếu số phiên bản vẫn là giá trị đã đọc. |
| **Backward-compatible migration** (migration tương thích ngược) | Thay đổi schema theo cách phiên bản ứng dụng cũ vẫn có thể hoạt động trong giai đoạn chuyển đổi. | Thêm cột tùy chọn trước khi ứng dụng mới bắt đầu ghi cột đó. |
| **Backup and recovery** (sao lưu và khôi phục) | Tạo bản sao dữ liệu và có quy trình phục hồi, kiểm tra khả năng dùng lại bản sao. | Khôi phục bản sao trong môi trường kiểm tra để xác nhận quy trình. |
| **Requirements-to-criteria** (chuyển yêu cầu thành tiêu chí) | Diễn đạt yêu cầu thành điều kiện có thể dùng để đánh giá và kiểm chứng thiết kế. | Yêu cầu độ trễ được chuyển thành mục tiêu đo ở luồng API cụ thể. |
| **Context diagram** (sơ đồ ngữ cảnh) | Sơ đồ thể hiện hệ thống và các tác nhân hoặc hệ thống bên ngoài tương tác với nó. | Sơ đồ cho thấy ứng dụng gọi nhà cung cấp thanh toán. |
| **Container diagram** (sơ đồ container) | Sơ đồ mô tả các ứng dụng hoặc dịch vụ chính và quan hệ giao tiếp giữa chúng. | Thể hiện API, cơ sở dữ liệu và bộ xử lý sự kiện. |
| **Data flow** (luồng dữ liệu) | Đường đi và cách dữ liệu được tạo, truyền, xử lý hoặc lưu trữ. | Yêu cầu tạo đơn đi từ client qua API đến dịch vụ đơn hàng. |
| **Architecture Decision Record, ADR** (bản ghi quyết định kiến trúc) | Tài liệu ngắn ghi bối cảnh, lựa chọn, đánh đổi và cách xác nhận quyết định kiến trúc. | ADR giải thích vì sao nhóm chọn giao tiếp bất đồng bộ cho một luồng. |
| **Load testing** (kiểm thử tải) | Đánh giá hành vi hệ thống dưới tải được xác định để kiểm tra yêu cầu và giới hạn. | Đo luồng tạo đơn dưới mức tải mục tiêu của nhóm. |
| **Small experiment** (thử nghiệm nhỏ) | Thử một giả định hoặc rủi ro kiến trúc trong phạm vi giới hạn trước khi cam kết rộng. | Làm thử tích hợp với một broker để kiểm tra khả năng xử lý lại. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Mẫu câu về saga:** Xem câu 7. Hãy theo dõi từng dịch vụ và trạng thái: giữ chỗ hàng là một giao dịch cục bộ; thanh toán là giao dịch khác. Không có một transaction cơ sở dữ liệu duy nhất bao trùm cả hai ranh giới. Vì thế, khi thanh toán thất bại, cần xử lý tiếp như hủy giữ chỗ hoặc đưa quy trình vào trạng thái cần can thiệp; chỉ thử lại mãi không giải quyết được tình huống nghiệp vụ.

**Mẫu câu về ADR:** Xem câu 11. Một ADR tốt làm rõ bối cảnh, lựa chọn, đánh đổi và cách xác nhận. Phương án chỉ ghi tên công nghệ không cho biết vấn đề cần giải quyết; phương án chỉ ghi lợi ích mà bỏ chi phí cũng không đủ để nhóm hiểu quyết định. Kiểm thử tải hoặc thử nghiệm nhỏ biến giả định thành điều có thể quan sát.

**Mẫu câu tình huống về quyền sở hữu dữ liệu:** Xem câu 8. Nhận diện ai là chủ dữ liệu trước, rồi xác định cách dịch vụ khác cần truy cập. Cho mỗi dịch vụ ghi trực tiếp vào schema của dịch vụ kia tạo phụ thuộc chặt và khiến migration khó phối hợp. API hoặc sự kiện do dịch vụ sở hữu dữ liệu công bố giữ quyền thay đổi ở đúng ranh giới; lựa chọn cụ thể tùy yêu cầu đồng bộ và nhất quán.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Xác thực và phân quyền:** xác thực trả lời “bạn là ai?”, phân quyền trả lời “bạn được làm gì?”. Đăng nhập thành công không đồng nghĩa có quyền quản trị.
- **Vai trò và quyền hạn:** vai trò gom quyền theo nhóm công việc; quyền hạn mô tả hành động cụ thể. Vai trò có thể thuận tiện, nhưng không thay thế kiểm tra quyền trên tài nguyên khi cần.
- **Mã hóa đường truyền và bảo vệ secret:** TLS bảo vệ dữ liệu khi truyền, không tự bảo vệ khóa bí mật bị ghi vào log hoặc mã nguồn.
- **Giao dịch cục bộ và giao dịch phân tán:** transaction cục bộ có ranh giới hẹp; quy trình qua nhiều dịch vụ cần phối hợp như saga và xử lý trạng thái lỗi.
- **Nhất quán cuối cùng và lỗi mất dữ liệu:** dữ liệu tạm thời chưa đồng bộ có thể là đặc tính được chấp nhận, nhưng phải có cơ chế truyền, thử lại và xử lý sự kiện lỗi để hội tụ.
- **Khóa lạc quan và khóa độc quyền:** khóa lạc quan phát hiện xung đột khi ghi; nó không bảo đảm mọi lần ghi đều thành công. Ứng dụng cần xử lý xung đột.
- **Quyền sở hữu dữ liệu và schema dùng chung:** cho phép đọc dữ liệu không đồng nghĩa với quyền tùy ý ghi vào schema do dịch vụ khác quản lý.
- **Yêu cầu và lựa chọn công nghệ:** yêu cầu mô tả điều hệ thống cần đạt; công nghệ chỉ là một phương án. Chọn công nghệ trước khi có tiêu chí khiến đánh đổi khó đánh giá.
- **Sơ đồ và bằng chứng:** sơ đồ làm rõ cấu trúc hoặc luồng, nhưng không chứng minh hiệu năng. Cần kiểm thử tải hay thử nghiệm nhỏ để xác nhận giả định.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Một API cần xác định người gọi là ai trước khi quyết định quyền truy cập. Bước nào trực tiếp đáp ứng việc xác định danh tính?

A. Xác thực  
B. Phân quyền  
C. Kiểm tra đầu vào  
D. Ghi nhật ký kiểm toán  

**Đáp án:** A. **Giải thích:** Xác thực xác minh danh tính. Phân quyền quyết định hành động được phép; kiểm tra đầu vào rà soát dữ liệu; audit log ghi nhận sự kiện.

### Câu 2

Giả sử một nhân viên hỗ trợ đã đăng nhập thành công nhưng cần sửa thông tin thanh toán. Cách kiểm tra nào phù hợp nhất?

A. Cho phép mọi người đã đăng nhập sửa vì token hợp lệ.  
B. Kiểm tra vai trò hoặc quyền cụ thể cho hành động sửa thanh toán.  
C. Chỉ kiểm tra dữ liệu có đúng định dạng hay không.  
D. Tăng giới hạn tốc độ cho yêu cầu của nhân viên.  

**Đáp án:** B. **Giải thích:** Danh tính hợp lệ chưa đủ; phải kiểm tra quyền trên hành động. Các lựa chọn khác không xác định quyền sửa dữ liệu nhạy cảm.

### Câu 3

Đâu là cách bảo vệ secret phù hợp trong kiến trúc back-end?

A. Đặt secret trong mã nguồn để mọi môi trường dùng cùng một giá trị.  
B. Trả secret trong phản hồi lỗi để người vận hành dễ chẩn đoán.  
C. Quản lý secret ngoài mã nguồn và chỉ cấp quyền truy cập cần thiết.  
D. Ghi secret vào audit log khi dịch vụ khởi động.  

**Đáp án:** C. **Giải thích:** Secret cần được quản lý an toàn và giới hạn truy cập. Mã nguồn, phản hồi lỗi và log có thể bị lộ hoặc lưu trữ rộng hơn dự kiến.

### Câu 4

Một dịch vụ nội bộ gọi API của dịch vụ thanh toán. Nguyên tắc nào giúp giảm thiệt hại nếu dịch vụ gọi bị xâm nhập?

A. Dùng chung tài khoản quản trị cho mọi dịch vụ để đơn giản hóa vận hành.  
B. Bỏ xác thực nội bộ vì lưu lượng không đi qua Internet công cộng.  
C. Cho dịch vụ gọi quyền ghi vào mọi dữ liệu để tránh lỗi phân quyền.  
D. Xác thực dịch vụ gọi và chỉ cấp quyền cần cho các thao tác được phép.  

**Đáp án:** D. **Giải thích:** Giao tiếp nội bộ vẫn cần được bảo vệ. Quyền riêng cho dịch vụ và đặc quyền tối thiểu giới hạn phạm vi hành động; các phương án kia mở rộng quyền không cần thiết.

### Câu 5

Một API công khai nhận dữ liệu từ client. Những biện pháp nào trực tiếp giảm rủi ro từ yêu cầu lạm dụng hoặc đầu vào độc hại? (chọn nhiều)

A. Kiểm tra cấu trúc và giới hạn đầu vào.  
B. Giới hạn tốc độ yêu cầu.  
C. Tắt audit log để tránh lưu thông tin không cần thiết.  
D. Bỏ mã hóa đường truyền vì payload đã được kiểm tra.  

**Đáp án:** A, B. **Giải thích:** Kiểm tra đầu vào và rate limiting giảm các dạng rủi ro khác nhau. Tắt log làm giảm khả năng truy vết; kiểm tra payload không thay thế mã hóa đường truyền.

### Câu 6

Đúng hay sai: Nếu hai dịch vụ cùng cần dữ liệu, cách an toàn mặc định là cho cả hai cùng ghi trực tiếp vào một schema.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dùng chung schema và quyền ghi tùy tiện tạo phụ thuộc chặt. Nên xác định dịch vụ sở hữu dữ liệu và cung cấp cách truy cập có kiểm soát.

### Câu 7

Giả sử dịch vụ đơn hàng giữ chỗ hàng thành công, nhưng dịch vụ thanh toán báo thất bại. Cách xử lý nào phù hợp với saga?

A. Giữ trạng thái đơn như thể thanh toán thành công để tránh cập nhật thêm.  
B. Xóa toàn bộ cơ sở dữ liệu để đưa hệ thống về trạng thái sạch.  
C. Thực hiện hành động bù như hủy giữ chỗ, đồng thời ghi nhận trạng thái thất bại.  
D. Gộp cơ sở dữ liệu của các dịch vụ để transaction ban đầu tự mở rộng.  

**Đáp án:** C. **Giải thích:** Saga phối hợp giao dịch cục bộ và xử lý lỗi bằng hành động bù hoặc trạng thái phù hợp. Các lựa chọn khác che giấu thất bại, phá hủy dữ liệu hoặc giả định sai rằng transaction tự bao trùm nhiều dịch vụ.

### Câu 8

Giả sử dịch vụ hồ sơ sở hữu dữ liệu địa chỉ, còn dịch vụ giao hàng cần địa chỉ để tạo vận đơn. Cách tổ chức nào giữ ranh giới sở hữu rõ nhất?

A. Dịch vụ giao hàng tự ghi trực tiếp mọi trường vào schema của dịch vụ hồ sơ.  
B. Dịch vụ hồ sơ cung cấp API hoặc sự kiện phù hợp để dịch vụ giao hàng nhận dữ liệu cần thiết.  
C. Cả hai dịch vụ cùng đổi schema theo cách riêng mà không phối hợp.  
D. Sao chép toàn bộ cơ sở dữ liệu hồ sơ vào dịch vụ giao hàng và cho phép ghi hai chiều.  

**Đáp án:** B. **Giải thích:** Dịch vụ sở hữu dữ liệu kiểm soát cách dữ liệu được cung cấp. Ghi trực tiếp hoặc sao chép ghi hai chiều tạo nhiều chủ thể thay đổi cùng dữ liệu và làm tăng phụ thuộc.

### Câu 9

Khi hai yêu cầu cùng đọc một bản ghi và có thể cập nhật chồng lên nhau, khóa lạc quan thường phát hiện xung đột bằng cách nào?

A. So sánh phiên bản hoặc điều kiện cập nhật tại thời điểm ghi.  
B. Giữ khóa độc quyền cho mọi bản ghi suốt toàn bộ phiên người dùng.  
C. Bỏ qua cập nhật đến sau để tránh phải thông báo lỗi.  
D. Chuyển mọi cập nhật thành sự kiện không cần kiểm tra.  

**Đáp án:** A. **Giải thích:** Khóa lạc quan kiểm tra phiên bản hoặc điều kiện khi ghi để phát hiện thay đổi cạnh tranh. Nó không phải khóa độc quyền dài hạn và cũng không cho phép bỏ qua xung đột.

### Câu 10

Đúng hay sai: Migration tương thích ngược cho phép phiên bản ứng dụng cũ tiếp tục hoạt động trong giai đoạn schema đang được chuyển đổi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tương thích ngược giảm rủi ro khi triển khai theo giai đoạn. Thay đổi schema và ứng dụng cần được sắp xếp để phiên bản cũ vẫn dùng được trong khoảng chuyển tiếp.

### Câu 11

Một ADR mô tả quyết định kiến trúc nên bao gồm nội dung nào?

A. Chỉ tên công nghệ được chọn để tránh tranh luận về bối cảnh.  
B. Danh sách tính năng của sản phẩm, không cần nói phương án kiến trúc.  
C. Kết quả triển khai đã hoàn tất, không cần ghi cách xác nhận.  
D. Bối cảnh, lựa chọn, đánh đổi và cách xác nhận thiết kế.  

**Đáp án:** D. **Giải thích:** ADR giúp người đọc hiểu vì sao chọn phương án, chi phí hoặc giới hạn nào được chấp nhận và cách kiểm chứng. Chỉ liệt kê công nghệ hay tính năng không lưu được lập luận kiến trúc.

### Câu 12

Giả sử nhóm nhận yêu cầu “API phải có độ trễ thấp và sẵn sàng cao”. Bước tiếp theo nào giúp đánh giá phương án kiến trúc một cách có căn cứ?

A. Chọn ngay framework phổ biến rồi xem xét yêu cầu sau.  
B. Chuyển yêu cầu thành tiêu chí đánh giá rõ ràng và xác định cách đo hoặc kiểm chứng.  
C. Vẽ sơ đồ container nhưng bỏ qua luồng dữ liệu và điều kiện vận hành.  
D. Ghi “tối ưu hiệu năng” vào ADR mà không mô tả đánh đổi.  

**Đáp án:** B. **Giải thích:** Tiêu chí cụ thể giúp so sánh phương án và định hướng kiểm thử. Các lựa chọn còn lại chưa biến yêu cầu thành điều có thể đánh giá.

### Câu 13

Nêu vai trò khác nhau của sơ đồ ngữ cảnh, sơ đồ container và sơ đồ luồng dữ liệu trong việc thiết kế hệ thống back-end.

**Đáp án:** Sơ đồ ngữ cảnh cho biết hệ thống tương tác với tác nhân và hệ thống ngoài nào; sơ đồ container thể hiện các thành phần ứng dụng chính và quan hệ giữa chúng; sơ đồ luồng dữ liệu theo dõi dữ liệu được tạo, truyền, xử lý hoặc lưu ở đâu.

### Câu 14

Đúng hay sai: Kiểm thử tải hoặc thử nghiệm nhỏ có thể giúp xác nhận một số giả định kiến trúc, nhưng không thay thế việc ghi rõ bối cảnh và đánh đổi trong ADR.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thử nghiệm cung cấp bằng chứng về hành vi hoặc rủi ro cụ thể. ADR vẫn cần ghi lại lý do lựa chọn để bằng chứng được hiểu trong bối cảnh quyết định.

### Câu 15

Nêu hai lý do cần có chiến lược sao lưu và khôi phục, đồng thời cho biết một cách kiểm tra khả năng khôi phục.

**Đáp án:** Sao lưu giúp có bản sao khi dữ liệu bị mất hoặc hỏng; quy trình khôi phục giúp đưa hệ thống về trạng thái sử dụng được. Có thể thực hành khôi phục bản sao trong môi trường kiểm tra và xác nhận dữ liệu cùng dịch vụ hoạt động như dự kiến.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Xác thực danh tính; phân quyền quyết định hành động được phép trên tài nguyên.
- Bảo vệ API bằng nhiều lớp: quản lý secret, mã hóa đường truyền, kiểm tra đầu vào, giới hạn tốc độ và audit log.
- Cấp quyền tối thiểu cho cả người dùng lẫn giao tiếp dịch vụ với dịch vụ.
- Xác định dịch vụ sở hữu dữ liệu; tránh chia sẻ schema và quyền ghi thiếu kiểm soát.
- Giao dịch cục bộ, eventual consistency, saga và khóa lạc quan giải quyết những vấn đề khác nhau; cần chọn theo ranh giới và hành vi lỗi.
- Migration tương thích ngược cùng quy trình sao lưu, khôi phục giúp hệ thống thay đổi và phục hồi có kiểm soát.
- Chuyển yêu cầu thành tiêu chí, vẽ sơ đồ, ghi ADR và kiểm chứng bằng kiểm thử tải hoặc thử nghiệm nhỏ.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là Thiết kế một hệ thống back-end thực tế, viết ADR, dựng API và triển khai thử nghiệm).

Đây là bài cuối khóa. Bước tiếp theo là thiết kế một hệ thống back-end thực tế, viết ADR, dựng API và triển khai thử nghiệm. Hãy bắt đầu từ yêu cầu, xác định ranh giới và dữ liệu, rồi kiểm chứng các giả định quan trọng bằng thử nghiệm phù hợp.
