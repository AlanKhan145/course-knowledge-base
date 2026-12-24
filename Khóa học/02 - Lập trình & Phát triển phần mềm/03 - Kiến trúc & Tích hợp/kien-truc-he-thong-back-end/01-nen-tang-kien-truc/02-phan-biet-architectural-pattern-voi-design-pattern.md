---
id: "kientruc-backend--02"
title: "Phân biệt architectural pattern với design pattern và lợi ích"
description: "Bạn sẽ phân biệt pattern ở cấp hệ thống với pattern ở cấp code, giải thích lợi ích và nhận diện phạm vi áp dụng phù hợp."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "architectural-pattern", "design-pattern"]
objectives:
  - "Giải thích sự khác nhau về phạm vi giữa architectural pattern và design pattern."
  - "Liệt kê lợi ích và giới hạn của việc dùng architectural pattern."
  - "Phân loại các vấn đề kiến trúc về trách nhiệm, giao tiếp, mở rộng, thay đổi và chịu lỗi."
  - "Vận dụng một pattern phù hợp vào tình huống back-end giả định."
prerequisites:
  - "Khái niệm architectural pattern và vai trò trong hệ thống"
assessment: true
---

# Phân biệt architectural pattern với design pattern và lợi ích

> [!SUMMARY] Tóm tắt nhanh
> Bài này phân biệt quyết định về cấu trúc toàn hệ thống với quyết định tổ chức code chi tiết. Hiểu đúng phạm vi giúp nhóm chọn cách giải quyết có chủ đích, thay vì áp dụng một pattern nổi tiếng vào mọi dự án.

## 1. Tổng quan

Một hệ thống back-end cần quyết định cả cách chia các phần lớn lẫn cách tổ chức code bên trong từng phần. Hai loại quyết định này thường bị gọi chung là “pattern”, dù chúng giải quyết vấn đề ở quy mô khác nhau. Bài này nối tiếp phần nhập môn về architectural pattern, tập trung phân biệt nó với design pattern và xem xét lợi ích thực tế. Các bài tiếp theo sẽ đi sâu vào cách chọn pattern theo bối cảnh.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau về phạm vi giữa architectural pattern và design pattern.
- [ ] Liệt kê lợi ích và giới hạn của việc dùng architectural pattern.
- [ ] Phân loại các vấn đề kiến trúc về trách nhiệm, giao tiếp, mở rộng, thay đổi và chịu lỗi.
- [ ] Vận dụng một pattern phù hợp vào tình huống back-end giả định.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Khái niệm architectural pattern và vai trò trong hệ thống](./01-khai-niem-architectural-pattern-va-vai-tro-trong-he.md).

Cần nhớ hai ý: pattern là cách giải quyết có thể tái sử dụng cho một nhóm vấn đề tương tự; kiến trúc quan tâm đến các quyết định có ảnh hưởng lớn đến cấu trúc và cách các phần phối hợp.

## 4. Thử đoán trước

1. Nếu chọn microservices, đó là quyết định về class hay về cách chia hệ thống?
2. Nếu một class tạo đối tượng theo một quy tắc nhất định, quyết định đó thường thuộc cấp nào?
3. Pattern có thể tái sử dụng, vậy có nên dùng cùng một pattern cho mọi dự án không?

## 5. Kiến thức cốt lõi

### 5.1. Hai pattern, hai phạm vi

**Architectural pattern** (mẫu kiến trúc) mô tả cấu trúc ở cấp toàn hệ thống hoặc cấp rất cao. Nó giúp xác định các khối lớn, ranh giới trách nhiệm và cách chúng tương tác. Monolith, microservices, layered architecture (kiến trúc phân tầng) và event-driven architecture (kiến trúc hướng sự kiện) là các ví dụ.

**Design pattern** (mẫu thiết kế) thường xử lý vấn đề nhỏ hơn trong code: class, object hoặc một module nhỏ. Singleton, Factory, Observer và Strategy là các ví dụ. Chúng giúp tổ chức cách tạo đối tượng, thông báo thay đổi hay lựa chọn hành vi bên trong một phần của hệ thống.

| Tiêu chí | Architectural pattern | Design pattern |
|---|---|---|
| Phạm vi | Toàn hệ thống hoặc khối lớn | Class, object, module nhỏ |
| Câu hỏi chính | Chia hệ thống và phối hợp các phần ra sao? | Tổ chức code để giải quyết vấn đề cục bộ thế nào? |
| Ví dụ | Monolith, microservices, layered architecture, event-driven | Singleton, Factory, Observer, Strategy |
| Tác động | Ảnh hưởng ranh giới, luồng giao tiếp, vận hành | Ảnh hưởng cấu trúc code trong một vùng |

Hai cấp có thể cùng tồn tại. Một ứng dụng phân tầng vẫn có thể dùng Factory trong tầng nghiệp vụ; dùng design pattern không tự biến ứng dụng thành kiến trúc khác.

### 5.2. Tái sử dụng không có nghĩa là sao chép máy móc

**Reusable solution** (giải pháp có thể tái sử dụng) nghĩa là một pattern không chỉ dùng cho một dự án. Có thể áp dụng lại ở nhiều hệ thống có đặc điểm bài toán tương tự. Chẳng hạn, nhiều hệ thống doanh nghiệp cần phân tách trách nhiệm, nên layered architecture có thể là một lựa chọn phù hợp.

Tuy nhiên, “tái sử dụng” không có nghĩa là thấy pattern phổ biến thì mặc định chọn, không xét bối cảnh, hoặc áp dụng y hệt cho mọi dự án. Cần hiểu bài toán và giới hạn hệ thống trước khi chọn.

### 5.3. Năm nhóm câu hỏi kiến trúc

Architectural pattern thường giúp nhóm suy nghĩ về các vấn đề lớn:

1. **Chia trách nhiệm:** phần nào xử lý giao diện hoặc đầu vào, phần nào thực hiện nghiệp vụ, phần nào truy cập dữ liệu?
2. **Giao tiếp:** các phần gọi hàm trực tiếp, gọi qua API, phát event hay trao đổi qua message queue?
3. **Mở rộng:** cần mở rộng toàn hệ thống hay từng phần? Phần nào có thể tách riêng, phần nào có nguy cơ thành điểm nghẽn?
4. **Thay đổi:** hệ thống có thường xuyên cần đổi database, thêm client app hoặc thêm service không? Cấu trúc nào giúp thay đổi thuận lợi?
5. **Chịu lỗi:** lỗi một phần có làm cả hệ thống ngừng hoạt động không? Có thể cô lập lỗi hoặc có cơ chế dự phòng không?

Pattern định hướng cách đặt câu hỏi và tổ chức giải pháp; nó không tự động trả lời mọi chi tiết triển khai.

### 5.4. Các lợi ích chính

Cấu trúc rõ giúp nhóm biết phần nào làm gì, dữ liệu đi theo luồng nào và trách nhiệm nằm ở đâu. Khi dự án lớn lên, điều này hỗ trợ bảo trì: dễ tìm vùng cần sửa, thêm tính năng và hạn chế thay đổi lan sang phần không liên quan.

Pattern chung còn tạo ngôn ngữ trao đổi trong nhóm. Chẳng hạn, thành viên có thể thống nhất rằng service nằm ở tầng nghiệp vụ, logic cần tách khỏi controller, hoặc một module nên độc lập như một service. Hệ thống dùng pattern phù hợp cũng có thể thuận lợi hơn khi thêm tính năng, thêm module, chia nhỏ phần nặng hay mở rộng theo nhu cầu.

Cuối cùng, quyết định kiến trúc có chủ đích giúp giảm rủi ro kỹ thuật, vận hành, bảo trì và mở rộng sai hướng. Đây là lợi ích kỳ vọng từ cấu trúc phù hợp, không phải cam kết rằng mọi lỗi hoặc rủi ro sẽ biến mất.

## 6. Giải thích chi tiết

Có thể hình dung architectural pattern như bản thiết kế tổng thể của một ngôi nhà. Khi xây nhà, người thiết kế không chỉ chọn gạch, xi măng hay màu sơn; họ còn tính số tầng, vị trí phòng, đường điện nước, lối thoát hiểm và kết cấu chịu lực. Trong phần mềm, code giống vật liệu, còn pattern kiến trúc giúp định hình cách các phần lớn được bố trí và phối hợp.

Một nhà hàng cũng có thể tổ chức bếp tập trung, quầy phục vụ, nơi nhận đơn và khu giao hàng. Mô hình kinh doanh khác nhau có thể cần cách tổ chức khác nhau. Tương tự, ứng dụng nhỏ có thể gom phần triển khai đơn giản; hệ thống lớn có thể cần chia nhiều service. Quy mô một mình chưa đủ để quyết định: còn phải xem trách nhiệm, luồng giao tiếp, mức thay đổi và yêu cầu chịu lỗi.

> [!TIP] Mẹo
> Khi nghe tên một pattern, hãy hỏi: “Nó quyết định ranh giới và phối hợp giữa những khối lớn nào?” Nếu câu trả lời chỉ xoay quanh cách tạo một object hoặc bố trí vài class, nhiều khả năng bạn đang nói về design pattern.

Pattern hữu ích vì tạo điểm khởi đầu và ngôn ngữ chung, nhưng nó cũng đặt ra chi phí và giới hạn. Ví dụ, chia hệ thống thành nhiều service có thể làm rõ ranh giới, nhưng kéo theo giao tiếp qua mạng và vận hành nhiều thành phần. Bài này chỉ nhấn mạnh rằng lựa chọn phải dựa trên bài toán; các kiến trúc cụ thể sẽ được học ở những module sau.

> [!WARNING] Cảnh báo
> Pattern không phải công thức bảo đảm hệ thống tốt. Nếu ranh giới trách nhiệm sai hoặc nhóm không có nhu cầu tương ứng, một cấu trúc “đúng tên” vẫn có thể làm việc phát triển và vận hành khó hơn.

Một pattern tốt cần hỗ trợ thay đổi có khả năng xảy ra, nhưng không nên thiết kế quá mức cho mọi tình huống tưởng tượng. Nếu có thể đổi database, thêm client hoặc cô lập phần lỗi là yêu cầu thực tế, hãy xem cấu trúc hỗ trợ những việc đó ra sao. Nếu chưa có nhu cầu, hãy ghi nhận giả định thay vì dựng thêm khối phức tạp không cần thiết.

## 7. Ví dụ minh họa

**Giả sử** một nhóm xây dựng hệ thống đặt món cho một nhà hàng. Ban đầu, khách đặt món qua một ứng dụng, nhân viên bếp cập nhật trạng thái và nhân viên giao hàng theo dõi đơn.

1. Nhóm xác định các trách nhiệm lớn: nhận yêu cầu, xử lý quy tắc đặt món, lưu dữ liệu. Đây là câu hỏi về cấu trúc toàn hệ thống.
2. Nhóm chọn cách tổ chức theo tầng để tách giao diện/API, nghiệp vụ và truy cập dữ liệu. Đây là lựa chọn architectural pattern vì nó định hình các khối lớn và luồng đi qua chúng.
3. Trong phần nghiệp vụ, nhóm cần tạo nhiều loại thông báo đơn hàng theo trạng thái. Họ có thể dùng Factory để gom cách tạo đối tượng thông báo. Đây là design pattern ở phạm vi code nhỏ.
4. Nhóm kiểm tra cách các phần giao tiếp. Nếu hiện tại gọi trực tiếp trong một ứng dụng, không cần đưa message queue vào chỉ vì đó là lựa chọn phổ biến. Nếu sau này có nhu cầu xử lý sự kiện bất đồng bộ, họ đánh giá lại.
5. Nhóm xem xét mở rộng và chịu lỗi: phần nào có thể thành điểm nghẽn, lỗi ở đâu có thể ảnh hưởng toàn hệ thống, và có cần tách phần nào không?

Lý do chọn tầng là vì trách nhiệm cần được phân định trong tình huống này. Factory giải quyết vấn đề tạo đối tượng cục bộ; nó không thay thế lựa chọn kiến trúc tổng thể.

## 8. Thực hành

**Đề bài:** Một back-end quản lý thư viện cần nhận yêu cầu từ ứng dụng web, kiểm tra quy tắc mượn sách và lưu thông tin mượn trả. Hãy đề xuất một cách tổ chức ở cấp hệ thống và một design pattern có thể hữu ích trong một phần code. Nêu rõ phạm vi của từng lựa chọn.

- [ ] Nêu các trách nhiệm lớn của hệ thống.
- [ ] Chọn một architectural pattern và giải thích lý do.
- [ ] Chọn một design pattern cho một vấn đề code cụ thể.
- [ ] Chỉ ra ít nhất một câu hỏi về giao tiếp, thay đổi, mở rộng hoặc chịu lỗi cần đánh giá.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể tổ chức ứng dụng theo layered architecture để tách nhận yêu cầu, xử lý quy tắc mượn trả và truy cập dữ liệu. Đây là lựa chọn cấp hệ thống vì nó đặt ranh giới giữa các khối trách nhiệm. Trong tầng nghiệp vụ, Factory có thể giúp tạo đối tượng thông báo theo loại sự kiện mượn hoặc trả; đây là lựa chọn cấp code. Nhóm vẫn cần đánh giá cách các tầng gọi nhau và liệu thay đổi database có được cô lập khỏi quy tắc nghiệp vụ hay không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm architectural pattern với design pattern** — architectural pattern định hình các khối và quan hệ lớn; design pattern giải quyết vấn đề tổ chức code cục bộ.
- **Nhầm reusable với dùng giống hệt** — có thể tái áp dụng khi bài toán tương tự, nhưng phải xét bối cảnh và giới hạn.
- **Nhầm pattern với bảo đảm chất lượng** — pattern hỗ trợ cấu trúc và trao đổi; kết quả còn phụ thuộc cách áp dụng và yêu cầu thực tế.
- **Nhầm thêm nhiều service với dễ mở rộng** — chia nhỏ chỉ hữu ích khi phù hợp; cần xem giao tiếp, điểm nghẽn và khả năng vận hành.

## 10. Giải thích bằng lời của bạn

1. Architectural pattern khác design pattern ở phạm vi và loại quyết định nào?
2. Vì sao một pattern có thể tái sử dụng nhưng không nên áp dụng máy móc?
3. Nêu ba lợi ích của cấu trúc kiến trúc rõ ràng đối với nhóm phát triển.
4. Chọn một hệ thống bạn biết và mô tả một câu hỏi về giao tiếp hoặc chịu lỗi mà nhóm nên đặt ra.

## 11. Câu hỏi ôn tập

### Câu 1

Lựa chọn nào thường thuộc phạm vi architectural pattern?

A. Quyết định cách các khối lớn của back-end được chia và tương tác  
B. Quyết định tên biến trong một hàm xử lý  
C. Quyết định cách tạo một object trong module  
D. Quyết định thứ tự các câu lệnh trong một class  

**Đáp án:** A. **Giải thích:** Architectural pattern quan tâm cấu trúc cấp hệ thống; các lựa chọn còn lại là chi tiết code cục bộ.

### Câu 2

Factory thường được dùng ở cấp nào?

A. Cấp toàn hệ thống để chọn monolith hay microservices  
B. Cấp code để tổ chức việc tạo object  
C. Cấp vận hành để cô lập lỗi giữa các máy chủ  
D. Cấp tích hợp để thay mọi API bằng event  

**Đáp án:** B. **Giải thích:** Factory là design pattern giúp tổ chức việc tạo object; nó không quyết định kiến trúc tổng thể.

### Câu 3

Phát biểu nào mô tả đúng ý “reusable solution”?

A. Pattern phải được dùng nguyên xi để giữ tính chuẩn  
B. Pattern chỉ có thể xuất hiện trong dự án đầu tiên  
C. Pattern có thể áp dụng lại khi đặc điểm bài toán tương tự  
D. Pattern phổ biến luôn là lựa chọn ít rủi ro nhất  

**Đáp án:** C. **Giải thích:** Tái sử dụng nghĩa là vận dụng lại cho vấn đề tương tự sau khi xét bối cảnh, không phải sao chép máy móc.

### Câu 4

Pattern phù hợp có thể mang lại lợi ích nào? (chọn nhiều)

A. Tạo ngôn ngữ chung để nhóm trao đổi trách nhiệm  
B. Bảo đảm mọi thay đổi không gây lỗi  
C. Giúp xác định luồng dữ liệu và nơi đặt trách nhiệm  
D. Loại bỏ hoàn toàn nhu cầu đánh giá rủi ro vận hành  

**Đáp án:** A, C. **Giải thích:** Cấu trúc rõ giúp trao đổi và định vị trách nhiệm; pattern không bảo đảm không có lỗi, cũng không xóa nhu cầu quản lý rủi ro.

### Câu 5

Đúng hay sai: Lỗi ở một phần có làm toàn bộ hệ thống ngừng hoạt động hay không là câu hỏi mang tính kiến trúc.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khả năng cô lập lỗi và ảnh hưởng giữa các phần liên quan đến cấu trúc, giao tiếp và chịu lỗi ở cấp hệ thống.

### Câu 6

Một nhóm muốn biết phần nào nhận yêu cầu, phần nào xử lý nghiệp vụ và phần nào truy cập dữ liệu. Nhóm đang xem xét điều gì?

A. Cách đặt tên class và biến  
B. Chia trách nhiệm giữa các phần lớn  
C. Cách nén dữ liệu trong một object  
D. Cách chọn thuật toán sắp xếp danh sách  

**Đáp án:** B. **Giải thích:** Phân định nơi xử lý giao diện, nghiệp vụ và dữ liệu là câu hỏi kiến trúc về chia trách nhiệm.

### Câu 7

Vì sao một pattern không nên được áp dụng máy móc vào mọi dự án?

**Đáp án:** Vì mỗi hệ thống có bài toán, giới hạn và nhu cầu thay đổi khác nhau. Cần hiểu các yếu tố đó rồi mới chọn pattern phù hợp, thay vì chọn chỉ vì pattern nổi tiếng.

## 12. Tóm tắt kiến thức

- Architectural pattern định hình cấu trúc và phối hợp ở cấp toàn hệ thống hoặc khối lớn.
- Design pattern giải quyết vấn đề tổ chức code trong class, object hoặc module nhỏ.
- Reusable nghĩa là có thể vận dụng lại cho bài toán tương tự sau khi xét bối cảnh.
- Pattern phù hợp giúp cấu trúc, bảo trì, trao đổi nhóm, mở rộng và quản lý rủi ro tốt hơn.
- Các câu hỏi kiến trúc thường xoay quanh trách nhiệm, giao tiếp, mở rộng, thay đổi và chịu lỗi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Kiến trúc hệ thống back-end.
- Architectural patterns
- Design patterns

## 14. Bài học tiếp theo

Tiếp theo: [Chọn pattern theo bối cảnh và nhận diện các hiểu lầm](./03-chon-pattern-theo-boi-canh-va-nhan-dien-cac-hieu-lam.md). Bài tiếp theo giúp bạn cân nhắc pattern theo nhu cầu thực tế và tránh những ngộ nhận phổ biến.
