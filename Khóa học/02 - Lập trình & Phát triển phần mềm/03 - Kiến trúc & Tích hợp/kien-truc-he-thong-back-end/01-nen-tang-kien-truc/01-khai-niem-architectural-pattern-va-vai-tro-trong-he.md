---
id: "kientruc-backend--01"
title: "Khái niệm architectural pattern và vai trò trong hệ thống"
description: "Giải thích architectural pattern, nhận diện vấn đề nó xử lý và liên hệ yêu cầu hệ thống với rủi ro kỹ thuật, rủi ro kinh doanh."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "architectural-pattern", "nen-tang"]
objectives:
  - "Giải thích architectural pattern là gì và phân biệt nó với một đoạn code mẫu."
  - "Liệt kê các vấn đề hệ thống mà architectural pattern có thể hỗ trợ giải quyết."
  - "Phân tích mối liên hệ giữa yêu cầu hệ thống, cấu trúc phần mềm, rủi ro kỹ thuật và rủi ro kinh doanh."
  - "Vận dụng một tình huống để nêu lý do chọn hoặc chưa chọn một hướng kiến trúc."
prerequisites:
  - "Khuyến nghị biết Nắm lập trình hướng đối tượng, HTTP cơ bản, cơ sở dữ liệu quan hệ và Git"
assessment: true
---

# Khái niệm architectural pattern và vai trò trong hệ thống
> [!SUMMARY] Tóm tắt nhanh
> Architectural pattern là khuôn tổ chức hệ thống được đúc kết để xử lý những vấn đề thiết kế thường lặp lại. Chọn khuôn phù hợp giúp biến yêu cầu về hiệu năng, độ sẵn sàng và khả năng thay đổi thành cấu trúc rõ ràng, qua đó kiểm soát rủi ro kỹ thuật lẫn kinh doanh.

## 1. Tổng quan

Khi phần mềm chỉ cần chạy một luồng đơn giản, ta có thể tập trung vào từng chức năng. Khi hệ thống lớn lên, nhiều người cùng phát triển và yêu cầu vận hành tăng, cách chia thành phần bắt đầu ảnh hưởng trực tiếp đến tốc độ sửa đổi, khả năng chịu lỗi và chi phí. **Architectural pattern** (mẫu kiến trúc) là cách tổ chức hệ thống đã được đúc kết qua thực tế để giải quyết những vấn đề thường gặp. Đây là bài mở đầu khóa học; các bài sau sẽ đi sâu vào monolith, microservices, serverless, sự kiện và những lựa chọn khác.

## 2. Mục tiêu học tập

- [ ] Giải thích architectural pattern là gì và phân biệt nó với một đoạn code mẫu.
- [ ] Liệt kê các vấn đề hệ thống mà architectural pattern có thể hỗ trợ giải quyết.
- [ ] Phân tích mối liên hệ giữa yêu cầu hệ thống, cấu trúc phần mềm, rủi ro kỹ thuật và rủi ro kinh doanh.
- [ ] Vận dụng một tình huống để nêu lý do chọn hoặc chưa chọn một hướng kiến trúc.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa. Bạn nên biết lập trình hướng đối tượng, HTTP cơ bản, cơ sở dữ liệu quan hệ và Git; tuy vậy, bài giải thích đủ để học độc lập.

Hai ý cần nhớ: một hệ thống back-end nhận yêu cầu, xử lý quy tắc nghiệp vụ và đọc hoặc ghi dữ liệu; cấu trúc phần mềm là cách các phần được chia trách nhiệm và kết nối với nhau.

## 4. Thử đoán trước

1. Nếu một ứng dụng chạy đúng hôm nay nhưng sửa chức năng nhỏ lại làm hỏng nhiều nơi, vấn đề có thể nằm ở đâu?
2. Mẫu kiến trúc có phải là một bộ mã có thể sao chép vào mọi dự án không?
3. Tách một thành phần thành dịch vụ riêng có tự động làm hệ thống sẵn sàng cao hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Mẫu kiến trúc là gì?

Trong quá trình xây dựng phần mềm, nhiều đội gặp lại những bài toán tương tự: hệ thống phản hồi chậm, khó mở rộng, khó bảo trì, khó chia trách nhiệm hoặc dễ sập khi một phần gặp lỗi. Architectural pattern là mẫu giải pháp ở cấp tổ chức hệ thống, hình thành từ kinh nghiệm thực tế để xử lý những vấn đề lặp lại đó.

Nó không hứa rằng mọi vấn đề sẽ biến mất. Một mẫu thường có ưu điểm, giới hạn và điều kiện áp dụng riêng. Giá trị của nó là cho đội ngũ một điểm khởi đầu có lý do, thay vì nghĩ lại toàn bộ cấu trúc từ đầu.

Có thể hình dung pattern như bản mẫu thiết kế nhà. Quán cà phê nhỏ và tòa nhà văn phòng lớn không nhất thiết dùng cùng kiểu khung. Tương tự, một ứng dụng nhỏ, một hệ thống tải cao hay một sản phẩm có nhiều nhóm phát triển có thể cần cách tổ chức khác nhau.

### 5.2. Từ yêu cầu đến cấu trúc và rủi ro

Yêu cầu hệ thống cho biết điều gì quan trọng: xử lý nhiều yêu cầu, hoạt động ổn định, dễ thay đổi hay ra tính năng đều đặn. Cấu trúc phần mềm quyết định các thành phần được chia và phối hợp ra sao để đáp ứng những yêu cầu ấy. Nếu cấu trúc không phù hợp, rủi ro kỹ thuật có thể chuyển thành rủi ro kinh doanh.

| Yêu cầu | Câu hỏi về cấu trúc | Rủi ro nếu xử lý kém |
|---|---|---|
| Hiệu năng | Thành phần nào nghẽn, có thể tách tải không? | Người dùng chờ lâu, chức năng không đáp ứng nhu cầu |
| Tính sẵn sàng | Lỗi một phần có lan rộng không, phục hồi thế nào? | Gián đoạn dịch vụ và giao dịch |
| Khả năng thay đổi | Trách nhiệm có ranh giới rõ không? | Ra tính năng chậm, sửa nơi này hỏng nơi khác |
| Mở rộng đội ngũ | Nhóm có thể làm việc với ranh giới ổn định không? | Phụ thuộc chằng chịt, khó phối hợp và bảo trì |

Sơ đồ sau mô tả chuỗi suy nghĩ, không phải quy trình cứng:

```mermaid
flowchart LR
A["Yêu cầu hệ thống"] --> B["Lựa chọn cấu trúc"]
B --> C["Cách thành phần phối hợp"]
C --> D["Rủi ro kỹ thuật"]
D --> E["Kết quả kinh doanh"]
```

### 5.3. Những vấn đề thường được cân nhắc

**Performance limitations** (giới hạn hiệu năng) thể hiện qua phản hồi chậm, xử lý được ít yêu cầu, nghẽn cổ chai hoặc một module bị quá tải. Một cấu trúc phù hợp có thể tách xử lý nặng, chia tải, giảm phụ thuộc chặt và cho phép mở rộng riêng từng phần. Chẳng hạn, monolith lớn có thể khó mở rộng riêng một thành phần; microservices có thể tách dịch vụ nặng để mở rộng độc lập, nhưng phải trả thêm chi phí giao tiếp và vận hành.

**High availability** (tính sẵn sàng cao) là khả năng dịch vụ tiếp tục phục vụ hoặc phục hồi nhanh khi một thành phần gặp sự cố. Thanh toán, ngân hàng, bán hàng quy mô lớn, nền tảng cloud và dịch vụ doanh nghiệp thường quan tâm nhiều đến downtime. Kiến trúc có thể giảm điểm lỗi đơn lẻ, cô lập lỗi, thay thế thành phần hỏng và hỗ trợ phục hồi. Event-driven hoặc microservices có thể hỗ trợ cô lập trong một số tình huống; layered monolith đơn giản có thể dễ kiểm soát hơn ở hệ thống nhỏ. Tên pattern tự nó không bảo đảm sẵn sàng cao.

**Business risk minimization** (giảm thiểu rủi ro kinh doanh) gồm giảm khả năng tính năng ra chậm, hệ thống quá khó sửa, chi phí vận hành tăng, khó tìm người bảo trì, phụ thuộc quá nhiều vào một phần hoặc lỗi kỹ thuật ảnh hưởng doanh thu. Cấu trúc rõ ràng giúp nhóm phân chia công việc, dự đoán thay đổi tốt hơn và giảm nguy cơ thiết kế sai ngay từ đầu. Vì thế, kiến trúc vừa là quyết định kỹ thuật vừa tác động đến hoạt động kinh doanh.

### 5.4. Pattern là khuôn tổ chức, không phải code

Pattern không phải một file code có thể sao chép rồi chạy. Nó mô tả cách sắp xếp thành phần, trách nhiệm, luồng dữ liệu, cách các phần giao tiếp, cách cô lập lỗi và hướng mở rộng.

Ví dụ, một mẫu có thể định hướng hệ thống thành tầng giao diện, tầng nghiệp vụ và tầng dữ liệu. Cách hiện thực cụ thể thay đổi theo ngôn ngữ, framework, loại dự án và quy mô. Đó là một **template tư duy**: cung cấp khung sườn để ra quyết định, không thay thế quyết định triển khai.

Các pattern phổ biến sẽ được học tiếp gồm **Layered Architecture** (kiến trúc phân lớp), **Client-Server** (máy khách–máy chủ), **Microservices** (kiến trúc vi dịch vụ), **Event-Driven** (kiến trúc hướng sự kiện), **Monolith** (kiến trúc nguyên khối), **CQRS** (tách mô hình đọc và ghi) và **Hexagonal Architecture** (kiến trúc lục giác).

## 6. Giải thích chi tiết

Một pattern giúp đội ngũ tái sử dụng kinh nghiệm đã được áp dụng nhiều lần. Nhờ khuôn chung, các thành viên có thể trao đổi bằng cùng một ngôn ngữ, ra quyết định nhanh hơn và nhận biết trước một số ưu nhược điểm. Điều đó giảm rủi ro thiết kế, nhưng không loại bỏ việc cần hiểu yêu cầu cụ thể.

Khi đánh giá cấu trúc, hãy nối yêu cầu với hệ quả. Nếu cần mở rộng một tác vụ nặng riêng, hãy hỏi liệu ranh giới thành phần cho phép làm việc đó không. Nếu cần giảm downtime, hãy hỏi một lỗi có thể lan đến đâu và việc thay thế, phục hồi được tổ chức thế nào. Nếu sản phẩm cần thay đổi thường xuyên, hãy xem nhóm có thể sửa một trách nhiệm mà không kéo theo nhiều phần khác không.

> [!TIP] Mẹo
> Trước khi gọi tên pattern, hãy viết ra điều hệ thống phải làm tốt và rủi ro cần giảm. Câu trả lời đó giúp phân biệt nhu cầu thật với việc chọn kiến trúc theo xu hướng.

> [!WARNING] Cảnh báo
> Tách thành nhiều dịch vụ không tự động làm hệ thống nhanh hay sẵn sàng hơn. Mạng, dữ liệu, triển khai và vận hành giữa các dịch vụ cũng tạo thêm điểm lỗi và độ phức tạp.

> [!NOTE] Ghi nhớ
> Với hệ thống nhỏ, cấu trúc đơn giản như layered monolith có thể dễ kiểm soát hơn. Với một thành phần nặng cần mở rộng riêng, hướng tách dịch vụ có thể đáng cân nhắc. Quy mô không phải yếu tố duy nhất; yêu cầu và năng lực vận hành cũng quan trọng.

## 7. Ví dụ minh họa

Giả sử một nhóm xây nền tảng bán hàng. Ban đầu, một ứng dụng xử lý trang sản phẩm, giỏ hàng và thanh toán. Sau đó, xử lý thanh toán bắt đầu tiêu tốn nhiều tài nguyên, trong khi nhóm vẫn cần phát hành thay đổi cho các chức năng khác.

1. **Nêu yêu cầu:** thanh toán cần xử lý ổn định; một đợt tải cao ở thanh toán không nên làm mọi chức năng cùng chậm.
2. **Xác định cấu trúc hiện tại:** nếu mọi chức năng nằm trong một monolith, nhóm có thể khó mở rộng riêng phần thanh toán.
3. **Nêu rủi ro:** nghẽn ở một module có thể ảnh hưởng trải nghiệm mua hàng và doanh thu; thay đổi liên tục ở cùng cấu trúc cũng có thể làm việc phát hành chậm.
4. **Đánh giá hướng giải quyết:** có thể cải thiện ranh giới module trước. Nếu nhu cầu mở rộng độc lập vẫn rõ và nhóm vận hành được giao tiếp giữa dịch vụ, có thể xem xét tách thanh toán thành service.
5. **Cân nhắc giới hạn:** service riêng tạo thêm giao tiếp qua mạng và quy trình vận hành. Vì vậy quyết định dựa trên yêu cầu, chứ không phải vì microservices luôn tốt hơn.

Lời giải cho thấy pattern là khuôn để sắp xếp trách nhiệm và luồng phối hợp; nó không phải đoạn code có sẵn và cũng không tự bảo đảm kết quả.

## 8. Thực hành

**Đề bài:** Giả sử một ứng dụng quản lý lịch hẹn có trang đặt lịch, quy tắc nghiệp vụ và lưu trữ dữ liệu. Người dùng phản ánh rằng thay đổi quy tắc đặt lịch thường làm lỗi phần khác. Hãy mô tả vấn đề kiến trúc cần xem xét mà không vội chọn một pattern cụ thể.

- [ ] Viết một yêu cầu hệ thống liên quan đến khả năng thay đổi.
- [ ] Nêu cấu trúc hoặc ranh giới trách nhiệm cần khảo sát.
- [ ] Nêu một rủi ro kỹ thuật và hệ quả kinh doanh tương ứng.
- [ ] Giải thích vì sao architectural pattern không phải code mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể nêu yêu cầu: thay đổi quy tắc đặt lịch mà hạn chế ảnh hưởng phần khác. Cần khảo sát liệu giao diện, nghiệp vụ đặt lịch và lưu trữ dữ liệu có trách nhiệm rõ, phụ thuộc có kiểm soát hay không. Rủi ro kỹ thuật là phụ thuộc chằng chịt khiến thay đổi lan rộng; hệ quả kinh doanh là phát hành tính năng chậm hoặc phát sinh lỗi ảnh hưởng người dùng. Pattern định hướng cách tổ chức các phần, còn code cụ thể phụ thuộc ngôn ngữ, framework và dự án.

</details>

## 9. Những lỗi thường gặp

- **Nhầm architectural pattern với code mẫu** — pattern mô tả cách tổ chức và trách nhiệm; code là cách hiện thực trong một công nghệ cụ thể.
- **Nhầm chọn pattern với bảo đảm hiệu năng** — pattern có thể tạo điều kiện chia tải hoặc mở rộng, nhưng kết quả còn phụ thuộc triển khai và điểm nghẽn thực tế.
- **Nhầm nhiều dịch vụ với độ sẵn sàng cao** — dịch vụ tách rời có thể cô lập lỗi, đồng thời tạo thêm điểm lỗi trong giao tiếp và vận hành.
- **Nhầm kiến trúc chỉ là chuyện kỹ thuật** — cấu trúc ảnh hưởng tốc độ ra tính năng, khả năng bảo trì, chi phí vận hành và doanh thu.

## 10. Giải thích bằng lời của bạn

1. Hãy tự định nghĩa architectural pattern trong một hoặc hai câu.
2. Hãy mô tả cách một yêu cầu hệ thống dẫn đến lựa chọn cấu trúc.
3. Hãy nêu một ví dụ rủi ro kỹ thuật có thể tạo ra rủi ro kinh doanh.
4. Hãy giải thích vì sao cùng một pattern có thể được hiện thực bằng code khác nhau.

## 11. Câu hỏi ôn tập

### Câu 1

Architectural pattern là gì?

A. Một mẫu tổ chức hệ thống được đúc kết để xử lý vấn đề thiết kế lặp lại.  
B. Một thư viện bắt buộc phải cài trong mọi ứng dụng back-end.  
C. Một file mã nguồn có thể sao chép để chạy cùng chức năng ở mọi dự án.  
D. Một quy tắc đặt tên biến dùng chung cho cả đội phát triển.  

**Đáp án:** A. **Giải thích:** Pattern mô tả cách tổ chức hệ thống cho những vấn đề thường gặp; nó không phải thư viện, file code dùng chung hay quy tắc đặt tên.

### Câu 2

Vì sao một nhóm có thể dùng architectural pattern làm điểm khởi đầu khi thiết kế?

A. Vì pattern khiến mọi ứng dụng có cùng cấu trúc và công nghệ.  
B. Vì pattern cung cấp kinh nghiệm đã được dùng nhiều lần, cùng ưu và nhược điểm cần cân nhắc.  
C. Vì pattern loại bỏ nhu cầu làm rõ yêu cầu hệ thống.  
D. Vì pattern đảm bảo không có lỗi sau khi triển khai.  

**Đáp án:** B. **Giải thích:** Pattern giúp tái sử dụng kinh nghiệm và tạo ngôn ngữ chung, nhưng không áp đặt công nghệ hay thay thế phân tích yêu cầu, cũng không loại bỏ lỗi.

### Câu 3

Một hệ thống monolith lớn khó mở rộng riêng module đang quá tải. Hướng nào có thể cho phép mở rộng thành phần đó độc lập nếu điều kiện phù hợp?

A. Đổi quy tắc đặt tên các lớp trong module.  
B. Chuyển tất cả dữ liệu sang một bảng duy nhất.  
C. Tách module thành dịch vụ có thể mở rộng riêng.  
D. Gộp trách nhiệm module đó với giao diện người dùng.  

**Đáp án:** C. **Giải thích:** Tách dịch vụ có thể cho phép mở rộng riêng thành phần nặng; việc này đi kèm chi phí giao tiếp và vận hành.

### Câu 4

Khi xem xét kiến trúc cho một hệ thống nhỏ, nhận định nào phù hợp?

A. Luôn tách thành microservices để tránh mọi lỗi lan rộng.  
B. Chọn pattern có nhiều thành phần nhất để thuận lợi mở rộng.  
C. Không cần cân nhắc khả năng bảo trì nếu ứng dụng đang chạy.  
D. Một layered monolith đơn giản có thể dễ kiểm soát hơn trong bối cảnh phù hợp.  

**Đáp án:** D. **Giải thích:** Cấu trúc đơn giản có thể phù hợp và dễ kiểm soát ở hệ thống nhỏ; không có pattern nào luôn tối ưu cho mọi bối cảnh.

### Câu 5

Architectural pattern có thể hỗ trợ điều gì? (chọn nhiều)

A. Làm rõ trách nhiệm và cách thành phần phối hợp.  
B. Loại bỏ hoàn toàn nhu cầu kiểm thử phần mềm.  
C. Hỗ trợ cô lập lỗi hoặc mở rộng thành phần trong một số bối cảnh.  
D. Tự động đảm bảo hệ thống đạt mọi yêu cầu hiệu năng.  

**Đáp án:** A, C. **Giải thích:** Pattern định hướng trách nhiệm và phối hợp, có thể hỗ trợ cô lập hoặc mở rộng. Nó không thay thế kiểm thử và không tự đảm bảo hiệu năng.

### Câu 6

Đúng hay sai: Architectural pattern là một mẫu giải pháp ở cấp tổ chức hệ thống, còn code cụ thể có thể thay đổi theo ngôn ngữ, framework, loại dự án và quy mô.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Pattern là khuôn tổ chức và tư duy; mỗi dự án hiện thực khuôn đó bằng code phù hợp với bối cảnh.

### Câu 7

Hãy giải thích ngắn mối liên hệ giữa yêu cầu hệ thống, cấu trúc phần mềm và rủi ro kinh doanh.

**Đáp án:** Yêu cầu hệ thống định hướng cách chia trách nhiệm và kết nối các thành phần. Cấu trúc không phù hợp có thể tạo rủi ro kỹ thuật như nghẽn hoặc phụ thuộc chằng chịt, từ đó gây ra hệ quả kinh doanh như dịch vụ gián đoạn, tính năng ra chậm hoặc chi phí vận hành tăng.

## 12. Tóm tắt kiến thức

- Architectural pattern là mẫu tổ chức hệ thống được đúc kết để giải quyết vấn đề thiết kế thường lặp lại.
- Pattern là khuôn tư duy và sắp xếp thành phần, không phải file code sao chép là chạy.
- Yêu cầu hệ thống dẫn đến lựa chọn cấu trúc; cấu trúc tác động đến rủi ro kỹ thuật và kết quả kinh doanh.
- Pattern có thể hỗ trợ xử lý giới hạn hiệu năng, tính sẵn sàng và khả năng thay đổi, nhưng mỗi pattern có giới hạn.
- Chọn hướng kiến trúc cần xét quy mô, tải, ranh giới trách nhiệm, rủi ro và khả năng vận hành của nhóm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Kiến trúc hệ thống back-end
- Software Architecture: The Hard Parts
- Architectural Patterns

## 14. Bài học tiếp theo

[Phân biệt architectural pattern với design pattern và lợi ích](./02-phan-biet-architectural-pattern-voi-design-pattern.md) sẽ giúp bạn phân biệt hai khái niệm thường bị nhầm và hiểu rõ giá trị của mỗi loại mẫu.
