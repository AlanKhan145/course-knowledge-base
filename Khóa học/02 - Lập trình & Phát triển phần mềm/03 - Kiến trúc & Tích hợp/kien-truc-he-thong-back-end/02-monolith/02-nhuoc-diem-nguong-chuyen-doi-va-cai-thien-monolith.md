---
id: "kientruc-backend--06"
title: "Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith"
description: "Nhận diện chi phí của monolith khi hệ thống lớn lên, đánh giá ngưỡng cần thay đổi và chọn cách cải thiện phù hợp."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["backend", "kien-truc", "monolith", "mo-rong"]
objectives:
  - "Giải thích các nhược điểm vận hành và phát triển thường gặp của monolith lớn."
  - "So sánh monolith với microservices theo mức độ triển khai, mở rộng và chi phí vận hành."
  - "Nhận diện dấu hiệu cho thấy monolith cần được cải thiện hoặc tách dần."
  - "Vận dụng mô-đun hóa để đề xuất cách giảm phụ thuộc trong monolith."
prerequisites:
  - "Monolith là gì, đặc điểm và ưu điểm"
assessment: true
---

# Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith

> [!SUMMARY] Tóm tắt nhanh
> Monolith giúp bắt đầu nhanh, nhưng khi codebase, số nhóm phát triển và tải tăng, các phần phụ thuộc nhau có thể làm chậm thay đổi và vận hành. Bài này giúp phân biệt dấu hiệu cần cải thiện với lý do chưa đủ để chuyển sang microservices.

## 1. Tổng quan

Monolith thường là lựa chọn thực dụng khi sản phẩm còn nhỏ, nghiệp vụ chưa ổn định và đội ngũ muốn đưa tính năng ra sớm. Cùng một đơn vị triển khai giúp luồng gọi nội bộ và vận hành ban đầu đơn giản. Khi ứng dụng lớn dần, cấu trúc code, pipeline, dữ liệu và cách phối hợp nhóm có thể trở thành lực cản. Ta cần nhìn vào vấn đề cụ thể để quyết định giữ nguyên, mô-đun hóa hay tách một phần; không có ngưỡng kích thước duy nhất áp dụng cho mọi hệ thống.

## 2. Mục tiêu học tập

- [ ] Giải thích các nhược điểm vận hành và phát triển thường gặp của monolith lớn.
- [ ] So sánh monolith với microservices theo mức độ triển khai, mở rộng và chi phí vận hành.
- [ ] Nhận diện dấu hiệu cho thấy monolith cần được cải thiện hoặc tách dần.
- [ ] Vận dụng mô-đun hóa để đề xuất cách giảm phụ thuộc trong monolith.

## 3. Kiến thức cần chuẩn bị

Đọc [Monolith là gì, đặc điểm và ưu điểm](./01-monolith-la-gi-dac-diem-va-uu-diem.md). Cần nhớ rằng monolith là một ứng dụng thống nhất, thường được triển khai như một đơn vị; các chức năng bên trong vẫn có thể được chia thành module. Cũng cần phân biệt cấu trúc code với cách đóng gói và triển khai: code có module rõ ràng vẫn có thể nằm trong một ứng dụng duy nhất.

## 4. Thử đoán trước

1. Nếu chỉ chức năng tìm kiếm bị tải cao, vì sao tăng thêm instance monolith có thể chưa phải cách dùng tài nguyên hiệu quả?
2. Một nhóm gặp build lâu và deploy chậm; dấu hiệu đó tự nó có đủ để kết luận cần microservices không?
3. Mô-đun hóa có thể giảm loại phụ thuộc nào dù ứng dụng vẫn triển khai chung?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao ưu điểm ban đầu có thể đảo chiều

Ở giai đoạn đầu, ít chức năng và ít người cùng sửa khiến ứng dụng nguyên khối dễ hiểu, dễ chạy thử và ít phần hạ tầng phải quản lý. Điều đó phù hợp với MVP (sản phẩm khả dụng tối thiểu), startup mới bắt đầu, công cụ nội bộ hoặc ứng dụng CRUD (tạo, đọc, cập nhật, xóa) vừa và nhỏ.

Khi sản phẩm thành công, chức năng, request, người phát triển và yêu cầu vận hành đều tăng. Codebase phình to; module phụ thuộc lẫn nhau; người mới khó lần theo luồng xử lý. Một thay đổi ở đơn hàng có thể ảnh hưởng tồn kho hoặc thanh toán nếu các phần chia sẻ dữ liệu và gọi nhau không có ranh giới rõ. Tốc độ ban đầu không tự đảm bảo khả năng bảo trì lâu dài.

### 5.2. Các chi phí thường gặp

- **Khả năng bảo trì (maintainability):** code khó đọc, phụ thuộc chéo làm tăng vùng ảnh hưởng của sửa đổi. Lỗi ở một phần có thể tác động phần khác.
- **Tính tự chủ nhóm (team autonomy):** nhiều nhóm cùng chạm một codebase dễ phát sinh xung đột mã, phải phối hợp lịch và trách nhiệm có thể mờ. Ranh giới module kém làm tình trạng nặng hơn.
- **Pipeline build/test/deploy:** build và kiểm thử có thể lâu dần. Dù chỉnh một endpoint hay một trường dữ liệu nhỏ, thay đổi vẫn có thể phải qua pipeline rộng và triển khai lại toàn ứng dụng.
- **Mở rộng tài nguyên (scaling):** nếu chỉ tìm kiếm, thanh toán hoặc sản phẩm chịu tải cao, monolith thường phải nhân bản cả ứng dụng. Các instance chạy sau bộ cân bằng tải (load balancer) giúp tăng năng lực tổng thể, nhưng cũng nhân các phần ít cần thiết và không cho scale độc lập từng chức năng.
- **Cơ sở dữ liệu chung:** lúc đầu dùng chung database đơn giản hóa giao dịch và vận hành. Khi tải tăng hoặc miền nghiệp vụ khác nhau, nó có thể thành điểm nghẽn, khó tối ưu riêng, khó mở rộng độc lập và làm việc tách hệ thống phức tạp hơn.
- **Khó đổi công nghệ:** ứng dụng lớn thường gắn với một stack chính. Nâng cấp framework hoặc ngôn ngữ có thể tốn công; chọn công nghệ khác cho từng bài toán con cũng khó hơn.
- **Triển khai phạm vi rộng:** sửa lỗi nhỏ, chỉnh endpoint hoặc thêm trường dữ liệu vẫn có thể đòi hỏi build lại, chạy kiểm thử phạm vi rộng và redeploy toàn ứng dụng.

### 5.3. Chọn hướng theo dấu hiệu và chi phí

| Dấu hiệu quan sát được | Hướng xem xét đầu tiên | Vì sao |
|---|---|---|
| Code rối, phụ thuộc chéo nhưng tải và triển khai vẫn chấp nhận được | Mô-đun hóa monolith | Làm rõ trách nhiệm, giảm phụ thuộc mà chưa thêm hệ thống phân tán |
| Build/test chậm | Rà pipeline, phạm vi kiểm thử và cấu trúc module | Có thể giảm thời gian phản hồi mà chưa cần tách dịch vụ |
| Nhiều nhóm giẫm chân nhau | Xác định chủ sở hữu và ranh giới module | Làm rõ trách nhiệm trước khi tạo ranh giới triển khai |
| Một chức năng thường xuyên cần scale riêng | Cân nhắc tách phần đó sau khi xác định ranh giới nghiệp vụ | Cho phép scale riêng, đổi lại phải vận hành giao tiếp và dữ liệu phân tán |
| Nâng cấp stack toàn hệ thống trở thành lực cản | Đánh giá theo từng phần và lộ trình thay đổi | Tránh một lần thay thế lớn, giảm phạm vi rủi ro |

Dấu hiệu là dữ kiện để điều tra, không phải công thức tự động. Một monolith lớn nhưng module rõ và pipeline ổn vẫn có thể hoạt động tốt; một ứng dụng nhỏ nhưng phụ thuộc rối cũng có thể khó sửa.

### 5.4. So sánh mô hình triển khai

| Khía cạnh | Monolith | Microservices |
|---|---|---|
| Đơn vị triển khai | Một ứng dụng/đơn vị chính | Nhiều dịch vụ có thể triển khai độc lập |
| Quan hệ giữa phần | Thường gọi nội bộ, dễ chia sẻ nhưng dễ gắn chặt | Giao tiếp qua ranh giới dịch vụ, cần xử lý lỗi mạng và hợp đồng |
| Mở rộng | Có thể chạy nhiều instance, thường mở rộng cả ứng dụng | Có thể mở rộng dịch vụ nóng riêng |
| Khởi đầu và vận hành | Ít overhead hạ tầng, dễ bắt đầu | Tăng độ phức tạp vận hành, quan sát và phối hợp |
| Phù hợp thường gặp | Sản phẩm nhỏ, đội nhỏ, nghiệp vụ còn đổi | Một số bối cảnh lớn cần phát triển hoặc scale độc lập |

Microservices không mặc nhiên chuyên nghiệp hơn. Chúng có thể phù hợp khi nhu cầu độc lập thực sự đáng giá chi phí vận hành bổ sung. Chủ đề này sẽ được phân tích sâu ở module về kiến trúc dịch vụ.

### 5.5. Cải thiện trước khi tách

**Mô-đun hóa (modularization)** là tổ chức lại bên trong ứng dụng thành các module hoặc lát cắt dọc (vertical slices) có trách nhiệm rõ. Một module có thể gom xử lý, dữ liệu truy cập và giao diện nội bộ của một miền nghiệp vụ; các module trao đổi qua API nội bộ có quy ước, thay vì tùy tiện truy cập chi tiết của nhau.

Kết quả vẫn có thể là một ứng dụng triển khai chính. Cách làm này tăng khả năng bảo trì, giảm phụ thuộc lộn xộn và phần nào tăng tính tự chủ nhóm. Nó không tự tạo khả năng scale module riêng hay deploy độc lập; muốn có các đặc tính đó thường phải tách ranh giới triển khai và chấp nhận thêm chi phí.

### 5.6. Sơ đồ quyết định

```mermaid
flowchart TD
A["Monolith đang gặp trở ngại"] --> B["Xác định điểm nghẽn cụ thể"]
B --> C["Rối code hoặc phụ thuộc chéo"]
C --> D["Mô-đun hóa và làm rõ ranh giới"]
B --> E["Cần scale một phần độc lập"]
E --> F["Đánh giá tách phần theo miền nghiệp vụ"]
B --> G["Chưa có điểm nghẽn rõ"]
G --> H["Tiếp tục monolith và theo dõi"]
```

## 6. Giải thích chi tiết

### 6.1. Ngưỡng chuyển đổi là ngưỡng của vấn đề

Không có một con số về số dòng code, số người hay lượng request mà cứ vượt qua là phải tách monolith. “Ngưỡng” hữu ích hơn khi hiểu là lúc chi phí hiện tại lặp lại và ảnh hưởng rõ tới mục tiêu: nhóm thường xuyên chờ pipeline, phát hành bị trì hoãn vì phối hợp, hoặc tài nguyên tăng chủ yếu do một chức năng nóng nhưng cả ứng dụng phải nhân bản.

Hãy xác định triệu chứng, tần suất, tác động và nguyên nhân trước. Nếu build chậm vì test tích hợp quá rộng, tối ưu chiến lược kiểm thử có thể trực tiếp giải quyết. Nếu nhóm xung đột do nhiều module ghi chung dữ liệu và gọi xuyên lớp, làm rõ quyền sở hữu có thể hiệu quả hơn việc lập tức tạo dịch vụ mới.

> [!TIP] Bắt đầu từ điểm nghẽn
> Ghi lại một thay đổi gần đây bị chậm: vướng ở code, kiểm thử, phối hợp, dữ liệu hay triển khai. Chọn biện pháp nhắm đúng nguyên nhân rồi đánh giá lại.

### 6.2. Scale cả khối và scale từng phần

Giả sử ứng dụng có giao diện cửa hàng, xác thực, giỏ hàng, đơn hàng, thanh toán và tồn kho. Nếu tìm kiếm cần thêm năng lực, chạy nhiều instance giống nhau phía sau load balancer có thể giúp nhận thêm request. Nhưng mỗi instance vẫn chứa các chức năng khác; ta chưa thể chỉ tăng riêng tìm kiếm theo cách triển khai đó.

Đây là hạn chế về tính linh hoạt, không phải “không scale được”. Scale nhiều instance có thể là giải pháp đơn giản và đủ tốt. Tách riêng chỉ đáng cân nhắc khi nhu cầu scale riêng ổn định và lợi ích vượt chi phí duy trì giao tiếp, dữ liệu, giám sát và triển khai độc lập.

### 6.3. Database chung và ranh giới nghiệp vụ

Một database chung có thể giúp nhiều chức năng cùng dùng giao dịch nhất quán, thuận tiện trong giai đoạn đầu. Nhưng nếu module nào cũng đọc ghi bảng của module khác, việc đổi schema trở nên rủi ro và khó biết ai chịu trách nhiệm dữ liệu. Tải của một loại truy vấn cũng có thể ảnh hưởng các miền khác.

Bước cải thiện là làm rõ module nào sở hữu dữ liệu và quy định cách truy cập. Mô-đun hóa có thể làm ranh giới code tốt hơn dù database vẫn chung. Khi cần tách dịch vụ, dữ liệu là phần phải thiết kế cẩn thận; không nên giả định chỉ chia code là đã xong.

> [!WARNING] Đừng tách theo tên gọi
> Chia ứng dụng thành nhiều tiến trình mà vẫn chia sẻ bảng tùy tiện và phụ thuộc vòng có thể chuyển sự rối rắm sang mạng. Ranh giới nghiệp vụ và trách nhiệm dữ liệu cần rõ trước khi tách.

### 6.4. Nhận diện hiểu lầm

Monolith không phải kiến trúc lỗi thời và cũng không đồng nghĩa với code tệ. Đây là cách tổ chức triển khai; một ứng dụng nguyên khối vẫn có thể được thiết kế sạch và có module rõ. Monolith cũng không tuyệt đối không scale: có thể chạy nhiều instance, chỉ là thường không scale từng chức năng độc lập bằng mô hình dịch vụ tách rời.

Ngược lại, dùng microservices không tự làm hệ thống tốt hơn. Với dự án nhỏ hoặc trung bình, chi phí xây dựng, triển khai và vận hành nhiều dịch vụ có thể vượt lợi ích. Lựa chọn phụ thuộc quy mô và độ phức tạp thực tế của hệ thống, nhóm, nhu cầu scale và mức chi phí vận hành chấp nhận được.

## 7. Ví dụ minh họa

Giả sử một đội nhỏ xây website bán hàng trong một ứng dụng duy nhất. Ứng dụng chứa giao diện, xác thực, giỏ hàng, đơn hàng, thanh toán và tồn kho.

1. **Lúc đầu**, một nhóm sửa nhiều chức năng trong cùng codebase. Một lần build và deploy phục vụ cả ứng dụng; ít hạ tầng giúp kiểm chứng sản phẩm nhanh.
2. **Khi chức năng tăng**, nhóm nhận thấy logic đơn hàng truy cập trực tiếp bảng tồn kho, còn thanh toán gọi ngược vào đơn hàng. Sửa một luồng có thể ảnh hưởng luồng kia. Đây là dấu hiệu phụ thuộc chéo và trách nhiệm dữ liệu mờ.
3. **Nhóm mô-đun hóa**, tạo ranh giới rõ cho đơn hàng, tồn kho và thanh toán; các phần gọi qua giao diện nội bộ đã thống nhất, dữ liệu module có chủ sở hữu. Ứng dụng vẫn là một deliverable chính, nhưng sửa đổi dễ khoanh vùng hơn.
4. **Nếu tải tìm kiếm tăng riêng**, nhóm trước hết xác nhận nhu cầu và tác động của việc nhân cả ứng dụng. Nếu thực sự cần scale tìm kiếm độc lập, họ đánh giá tách phần tìm kiếm thành dịch vụ với ranh giới dữ liệu và giao tiếp rõ. Lợi ích là scale riêng; chi phí mới gồm vận hành và xử lý lỗi giao tiếp qua mạng.
5. **Nếu chưa có nhu cầu độc lập**, giữ monolith đã mô-đun hóa là hợp lý. Không cần tách chỉ vì hệ thống đã lớn hơn trước.

Ví dụ ứng dụng đặt vé máy bay cũng có thể đặt user, chuyến bay, billing và UI trong một deliverable chạy thống nhất. Khi cần scale, nhiều instance giống nhau có thể chạy sau load balancer. Dù vậy, mỗi instance vẫn mang các chức năng trong ứng dụng; đó là scale toàn khối chứ không phải scale riêng billing hay flight.

## 8. Thực hành

**Đề bài:** Giả sử một công cụ nội bộ có một ứng dụng gồm quản lý người dùng, báo cáo và nhập dữ liệu. Đội phát triển nhỏ nhưng build/test đang chậm, hai module đọc ghi bảng của nhau, còn tải báo cáo chỉ tăng vào một số thời điểm. Hãy chọn một hướng cải thiện ban đầu và nêu một điều kiện khiến bạn cân nhắc tách riêng chức năng.

- [ ] Nêu ít nhất hai vấn đề riêng biệt trong tình huống.
- [ ] Đề xuất một biện pháp có thể làm khi vẫn giữ một đơn vị triển khai.
- [ ] Nêu lợi ích và giới hạn của biện pháp.
- [ ] Đưa ra điều kiện cụ thể để xem xét tách báo cáo.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

Có thể bắt đầu bằng việc xác định chủ sở hữu dữ liệu và mô-đun hóa người dùng, báo cáo, nhập liệu để giảm truy cập bảng chéo. Đồng thời rà phạm vi pipeline và các kiểm thử chậm. Cách này giữ một đơn vị triển khai, giảm phụ thuộc và có thể cải thiện phản hồi; nó không cho scale báo cáo độc lập. Nếu tải báo cáo thường xuyên làm ảnh hưởng các chức năng khác và lợi ích scale riêng lớn hơn chi phí vận hành dịch vụ, đội có thể đánh giá tách báo cáo theo ranh giới dữ liệu rõ ràng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm monolith với code tệ** — monolith mô tả ứng dụng và cách triển khai; code bên trong vẫn có thể sạch, dễ bảo trì.
- **Nhầm scale được với scale linh hoạt** — chạy nhiều instance giúp tăng năng lực cả ứng dụng, nhưng không đồng nghĩa tăng riêng một module.
- **Nhầm dấu hiệu với quyết định** — build chậm là lý do điều tra pipeline và phụ thuộc, chưa tự động chứng minh cần microservices.
- **Nhầm mô-đun hóa với tách dịch vụ** — module rõ có thể vẫn cùng build và deploy trong một ứng dụng.

## 10. Giải thích bằng lời của bạn

1. Vì sao một thay đổi nhỏ trong monolith lớn vẫn có thể qua pipeline rộng?
2. Hãy mô tả khác biệt giữa chạy nhiều instance monolith và scale riêng một dịch vụ.
3. Mô-đun hóa giảm khó khăn gì, và giới hạn nào vẫn còn?
4. Nêu một dấu hiệu thực tế cho thấy tổ chức nên đánh giá thay đổi kiến trúc.

## 11. Câu hỏi ôn tập

### Câu 1

Một nhóm có ứng dụng monolith nhỏ, nghiệp vụ còn thay đổi và đội phát triển ít người. Nhận định nào hợp lý nhất?

A. Nên chuyển toàn bộ sang microservices để tránh mọi lần sửa code  
B. Có thể giữ monolith vì đơn giản hóa phát triển ban đầu  
C. Cần tách dịch vụ trước khi có dữ liệu về điểm nghẽn  
D. Monolith không thể chạy nhiều instance  

**Đáp án:** B. **Giải thích:** Monolith thường phù hợp khi sản phẩm và đội còn nhỏ; A và C giả định việc tách luôn có lợi, còn D sai vì monolith có thể chạy nhiều instance.

### Câu 2

Nếu chỉ tìm kiếm chịu tải cao trong monolith, điều gì thường xảy ra khi tăng năng lực bằng cách thêm instance?

A. Chỉ module tìm kiếm được nhân bản  
B. Các chức năng ít tải tự động dừng  
C. Thường phải nhân bản toàn bộ ứng dụng  
D. Database chung không còn cần thiết  

**Đáp án:** C. **Giải thích:** Các instance thường chứa cả ứng dụng; A mô tả scale độc lập, còn B và D không suy ra từ việc thêm instance.

### Câu 3

Đội có code rối và phụ thuộc chéo nhưng không có yêu cầu scale độc lập. Hướng đầu tiên nào phù hợp?

A. Mô-đun hóa và làm rõ giao diện, trách nhiệm dữ liệu  
B. Tách mọi module thành dịch vụ ngay lập tức  
C. Đổi ngôn ngữ toàn hệ thống  
D. Nhân thêm instance để sửa phụ thuộc  

**Đáp án:** A. **Giải thích:** Mô-đun hóa nhắm trực tiếp vào cấu trúc code; B và C tạo phạm vi thay đổi lớn không có căn cứ, còn D chỉ tăng năng lực chạy.

### Câu 4

Chọn nhiều nhận định đúng về hạn chế của monolith lớn.

A. Pipeline có thể chậm vì build và test phạm vi rộng  
B. Database chung luôn làm mọi truy vấn nhanh hơn  
C. Nhiều nhóm cùng sửa codebase có thể cần phối hợp nhiều hơn  
D. Nâng cấp stack chính có thể tốn thời gian  

**Đáp án:** A, C, D. **Giải thích:** A, C và D là các chi phí có thể xuất hiện khi hệ thống lớn; B sai vì database chung có thể thành điểm nghẽn và cần tối ưu.

### Câu 5

Đúng hay sai: Monolith đồng nghĩa với hệ thống không thể scale bằng cách chạy nhiều instance.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Monolith có thể chạy nhiều instance sau load balancer; hạn chế là thường phải scale cả ứng dụng thay vì riêng chức năng nóng.

### Câu 6

Một nhóm muốn microservices chỉ vì cho rằng dự án chuyên nghiệp phải có nhiều dịch vụ. Đánh giá nào đúng nhất?

A. Đúng, số dịch vụ thể hiện độ trưởng thành kiến trúc  
B. Đúng, vì monolith không bảo trì được  
C. Sai, vì microservices luôn đắt và không nên dùng  
D. Sai, cần đánh giá nhu cầu độc lập cùng chi phí vận hành  

**Đáp án:** D. **Giải thích:** Kiến trúc cần phù hợp bối cảnh; A và B là khẳng định tuyệt đối sai, C cũng tuyệt đối hóa theo chiều ngược lại.

### Câu 7

Vì sao mô-đun hóa monolith có thể hữu ích trước khi tách dịch vụ?

**Đáp án:** Mô-đun hóa làm rõ trách nhiệm và giảm phụ thuộc giữa các phần trong khi vẫn giữ một đơn vị triển khai. Nó giúp bảo trì tốt hơn, nhưng chưa tạo khả năng triển khai hay scale từng module độc lập.

## 12. Tóm tắt kiến thức

- Monolith phù hợp với nhiều sản phẩm nhỏ, đội nhỏ và giai đoạn cần kiểm chứng nhanh; nó không phải kiến trúc lỗi thời hay đồng nghĩa với code kém.
- Khi hệ thống lớn lên, code khó bảo trì, nhóm kém tự chủ, pipeline chậm, scale toàn khối, database chung và stack cố định có thể trở thành lực cản.
- Chạy nhiều instance vẫn scale được monolith, nhưng thường không scale riêng chức năng nóng.
- Mô-đun hóa giữ đơn vị triển khai chung nhưng làm rõ ranh giới và giảm phụ thuộc.
- Chỉ cân nhắc tách dần khi điểm nghẽn cụ thể và lợi ích độc lập xứng đáng với chi phí vận hành phân tán.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Kiến trúc hệ thống back-end.
- Monolithic Architecture
- Modular Monolith
- Microservices Architecture

## 14. Bài học tiếp theo

Học tiếp [Modular monolith với Java và Spring Boot](./03-modular-monolith-voi-java-va-spring-boot.md) để xem cách áp dụng ranh giới module trong một ứng dụng back-end cụ thể.
