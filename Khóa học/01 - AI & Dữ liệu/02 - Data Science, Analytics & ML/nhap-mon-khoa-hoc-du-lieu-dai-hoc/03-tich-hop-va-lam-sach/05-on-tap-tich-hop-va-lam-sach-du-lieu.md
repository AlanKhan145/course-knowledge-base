---
id: "nmkhdl--14"
title: "Ôn tập: Tích hợp và làm sạch dữ liệu"
description: "Hệ thống hóa cách tích hợp, đánh giá chất lượng, làm sạch và biến đổi dữ liệu để chọn được quy trình phù hợp."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "tich-hop-du-lieu", "lam-sach-du-lieu", "chat-luong-du-lieu"]
objectives:
  - "Giải thích được các hướng tích hợp dữ liệu và điểm khác nhau giữa kho dữ liệu với tích hợp ảo."
  - "Phân loại được vấn đề chất lượng dữ liệu và lựa chọn cách xử lý thiếu, nhiễu, không nhất quán."
  - "So sánh được các phép biến đổi, chuẩn hóa và giảm dữ liệu thường gặp."
  - "Vận dụng được quy trình ETL và các tiêu chí đánh giá kết quả tiền xử lý."
prerequisites:
  - "Làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu"
assessment: true
---

# Ôn tập: Tích hợp và làm sạch dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về hợp nhất nguồn, ETL và chất lượng dữ liệu thành một quy trình có thể áp dụng. Dữ liệu chỉ hỗ trợ phân tích đáng tin cậy khi nguồn, định nghĩa, định dạng và cách xử lý được kiểm soát.

## 1. Tổng quan

Module này bắt đầu từ tình huống dữ liệu nằm rải rác trong nhiều hệ thống: mỗi nơi có thể dùng lược đồ, tên trường, định dạng, đơn vị và quy tắc nghiệp vụ khác nhau. **Data integration** (tích hợp dữ liệu) kết hợp các nguồn tự trị, không đồng nhất để truy xuất thông tin nhất quán. Việc này hữu ích khi cần truy vấn nhiều nguồn, quản lý nhiều hệ thống độc lập hoặc kết hợp thông tin để hỗ trợ quyết định và xây dựng phân tích.

Hai hướng phổ biến là nạp dữ liệu vào **data warehouse** (kho dữ liệu) qua ETL, hoặc giữ dữ liệu tại nguồn và truy vấn qua một lược đồ trung gian bằng **virtual integration** (tích hợp ảo). Module cũng giới thiệu wrapper, danh mục nguồn, lược đồ trung gian và phân rã truy vấn; Apache NiFi minh họa cách tổ chức luồng dữ liệu.

Sau khi đưa dữ liệu về cùng một ngữ cảnh, cần **data preprocessing** (tiền xử lý dữ liệu): kiểm tra chất lượng, xử lý thiếu và nhiễu, giải quyết không nhất quán, biến đổi, chuẩn hóa hoặc giảm dữ liệu. Bài ôn tập giúp chọn đúng khái niệm và cách xử lý dựa trên loại vấn đề, thay vì áp dụng một phép biến đổi cho mọi tình huống.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa kho dữ liệu, tích hợp ảo và tích hợp riêng lẻ theo yêu cầu.
- [ ] Nhận diện các mức vấn đề chất lượng dữ liệu và các chiều chất lượng cơ bản.
- [ ] Chọn cách xử lý phù hợp cho dữ liệu thiếu, nhiễu, không nhất quán và dư thừa.
- [ ] Phân biệt ETL, chuẩn hóa, kết tập, kỹ nghệ đặc trưng và giảm dữ liệu.

## 3. Kiến thức cần chuẩn bị

- [Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL](./01-tich-hop-du-lieu-kho-du-lieu-oltp-olap-va-etl.md) giới thiệu kho dữ liệu và luồng ETL.
- [Tích hợp ảo, wrapper và Apache NiFi](./02-tich-hop-ao-wrapper-va-apache-nifi.md) trình bày truy vấn qua nguồn và tổ chức luồng dữ liệu.
- [Tiền xử lý và chất lượng dữ liệu](./03-tien-xu-ly-va-chat-luong-du-lieu.md) giúp ôn các dạng lỗi và thước đo chất lượng.
- [Làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu](./04-lam-sach-bien-doi-chuan-hoa-va-giam-du-lieu.md) là bài liền trước, đi sâu vào các tác vụ xử lý.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nguồn tự trị, không đồng nhất"] --> B["Tích hợp dữ liệu"]
B --> C["Kho dữ liệu và ETL"]
B --> D["Tích hợp ảo, mediator, wrapper"]
C --> E["Tiền xử lý và chất lượng"]
D --> E
E --> F["Làm sạch và giải quyết xung đột"]
F --> G["Biến đổi và chuẩn hóa"]
G --> H["Giảm dữ liệu và phân tích"]
```

Tích hợp giải quyết sự phân tán và khác biệt giữa các nguồn; ETL là cách chuyển dữ liệu vào kho để phân tích tập trung. Tích hợp ảo giữ dữ liệu tại nguồn và điều phối truy vấn khi cần. Dù theo hướng nào, dữ liệu vẫn cần được kiểm tra về độ đầy đủ, hợp lệ, chính xác, nhất quán, toàn vẹn và kịp thời. Làm sạch sửa vấn đề; biến đổi đưa dữ liệu về dạng phù hợp; giảm dữ liệu làm biểu diễn gọn hơn mà vẫn giữ thông tin cần cho phân tích.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Data integration** (tích hợp dữ liệu) | Kết hợp dữ liệu từ nhiều nguồn thành hệ thống nhất quán, hỗ trợ truy cập và quản lý. | Ghép hồ sơ khách hàng với giao dịch từ hai hệ thống. |
| **Ad-hoc programming** (lập trình riêng theo yêu cầu) | Viết giải pháp riêng cho từng nhu cầu, ít tổng quát và khó tái sử dụng. | Một script chỉ ghép hai tệp theo quy tắc cố định. |
| **Data warehouse** (kho dữ liệu) | Cơ sở dữ liệu vật lý tập trung, nhận dữ liệu từ nhiều nguồn để truy vấn và phân tích. | Nạp dữ liệu giao dịch đã biến đổi vào kho báo cáo. |
| **OLTP** (xử lý giao dịch trực tuyến) | Hệ thống tập trung xử lý giao dịch và duy trì dữ liệu sẵn có cho hoạt động thường ngày. | Hệ thống ghi nhận đơn hàng. |
| **ETL** (trích xuất, biến đổi, nạp) | Quy trình lấy dữ liệu từ nguồn, xử lý theo cấu trúc cần thiết rồi đưa vào đích như kho dữ liệu. | Lấy đơn hàng, chuẩn hóa mã rồi nạp vào kho. |
| **OLAP** (xử lý phân tích trực tuyến) | Công nghệ phân tích dữ liệu trong kho để hỗ trợ ra quyết định. | Tổng hợp doanh thu theo thời gian và khu vực. |
| **Virtual integration** (tích hợp ảo) | Giữ dữ liệu tại nguồn, tìm và truy vấn nguồn khi có yêu cầu rồi kết hợp kết quả. | Một truy vấn lấy khách hàng từ hệ A, đơn hàng từ hệ B. |
| **Mediator** (bộ trung gian) | Thành phần cung cấp điểm truy vấn chung và điều phối truy vấn tới các nguồn. | Nhận truy vấn theo lược đồ trung gian. |
| **Mediated schema** (lược đồ trung gian) | Lược đồ chung mà người dùng dùng để biểu đạt truy vấn tới nhiều nguồn. | Trường `customer_id` thống nhất cho nhiều bảng nguồn. |
| **Local schema** (lược đồ địa phương) | Cách tổ chức dữ liệu riêng của từng nguồn. | Một nguồn dùng `cust_id`, nguồn kia dùng `customer_no`. |
| **Wrapper** (bộ bao nguồn) | Chương trình chuyển dữ liệu hoặc truy vấn giữa định dạng của nguồn và định dạng mediator chấp nhận. | Wrapper chuyển kết quả API thành cấu trúc chung. |
| **Reformulation** (phân rã/viết lại truy vấn) | Viết truy vấn trên lược đồ trung gian thành truy vấn con trên các lược đồ địa phương. | Tách yêu cầu khách hàng và đơn hàng gửi tới hai nguồn. |
| **Data source catalog** (danh mục nguồn dữ liệu) | Metadata mô tả nội dung, khả năng truy vấn, độ đầy đủ, kết nối, độ tin cậy và tần suất cập nhật của nguồn. | Catalog cho biết nguồn nào có dữ liệu sách và hỗ trợ SQL. |
| **Data quality** (chất lượng dữ liệu) | Mức dữ liệu đáp ứng yêu cầu về độ chính xác, đầy đủ, nhất quán và kịp thời, cùng các tiêu chí liên quan. | Mã khách hàng hợp lệ, không thiếu và đồng nhất giữa bảng. |
| **Data cleaning** (làm sạch dữ liệu) | Phát hiện và xử lý thiếu, nhiễu, ngoại lệ hoặc không nhất quán. | Chuẩn hóa chính tả tên thành phố. |
| **Data transformation** (biến đổi dữ liệu) | Thay đổi cách biểu diễn để phù hợp mục đích phân tích hoặc hệ thống đích. | Kết tập đơn hàng thành tổng theo tháng. |
| **Normalization** (chuẩn hóa thang đo) | Co kéo giá trị số về phạm vi hoặc thang đo phù hợp. | Đưa hai đặc trưng khác đơn vị về khoảng chung. |
| **Data reduction** (giảm dữ liệu) | Tạo biểu diễn nhỏ hơn về khối lượng nhưng vẫn giữ kết quả phân tích cần thiết. | Chọn tập đặc trưng hữu ích thay vì giữ mọi cột. |
| **Binning** (chia nhóm khoảng) | Sắp xếp giá trị số vào các nhóm khoảng rồi làm mịn bằng trung bình, trung vị hoặc biên nhóm. | Thay giá trị trong nhóm bằng trung vị nhóm. |
| **Dataflow** (luồng dữ liệu) | Chuỗi di chuyển và xử lý dữ liệu từ điểm nguồn tới điểm đích. | Luồng chuyển log từ hệ thống sang kho lưu trữ. |
| **FlowFile** (đối tượng luồng NiFi) | Đơn vị dữ liệu được vận chuyển trong NiFi. | Một tệp CSV đi qua các bước xử lý. |
| **FlowFileProcessor** (bộ xử lý FlowFile) | Thành phần thực hiện thao tác như định tuyến, biến đổi hoặc kết nối hệ thống. | Processor lọc bản ghi không hợp lệ. |
| **Connection** (kết nối NiFi) | Liên kết giữa processor, hoạt động như hàng đợi để chuyển dữ liệu. | Hàng đợi giữa bước đọc tệp và bước ghi đích. |
| **FlowController** (bộ điều khiển luồng) | Quản lý cách các processor được kết nối và cấp luồng cho chúng xử lý. | Điều phối các bước trong dataflow. |
| **Process Group** (nhóm tiến trình) | Nhóm processor và connection, có thể nhận hoặc gửi dữ liệu qua cổng. | Nhóm luồng xử lý dữ liệu bán hàng. |

Các chiều chất lượng cần nhớ gồm **completeness** (đầy đủ), **validity** (hợp lệ theo quy tắc), **accuracy** (phản ánh đúng thực tế), **consistency** (nhất quán giữa nguồn), **integrity** (không vi phạm ràng buộc) và **timeliness** (có sẵn, cập nhật đúng lúc). Vấn đề có thể nằm ở một giá trị, tập giá trị, bản ghi, quan hệ hoặc nhiều quan hệ. Chẳng hạn, một ngày sinh trống là lỗi mức giá trị; hai bản ghi gần trùng là vấn đề mức quan hệ; đơn vị mét và inch không thống nhất giữa hai bảng là vấn đề đa quan hệ.

## 6. Ví dụ minh họa

**Câu ETL và kho dữ liệu:** Nếu hệ thống giao dịch OLTP là nơi ghi đơn hàng, còn kho dữ liệu phục vụ phân tích, dữ liệu cần được trích xuất từ nguồn, biến đổi để thống nhất định dạng rồi nạp vào kho. OLAP là phân tích trên dữ liệu đó. Không chọn OLTP là công nghệ phân tích kho vì trọng tâm của nó là xử lý giao dịch; không gọi việc truy vấn trực tiếp các nguồn là ETL nếu không có bước nạp vào đích.

**Câu xử lý chất lượng:** Giả sử một bảng có tuổi thiếu, tên thành phố viết sai và tuổi 240 dù miền hợp lệ chỉ đến 120. Tuổi thiếu là vấn đề completeness; chính tả sai làm giảm accuracy/consistency; tuổi 240 vi phạm validity hoặc miền xác định. Không nên thay mọi trường hợp bằng trung vị: trung vị có thể hợp cho một thuộc tính số thiếu, nhưng không sửa được lỗi chính tả hay xung đột định danh. Trước khi sửa, cần xác định quy tắc và lưu vết để có thể kiểm tra.

**Câu chọn hướng tích hợp:** Giả sử tổ chức muốn giữ dữ liệu tại các đơn vị và truy vấn theo nhu cầu hiện thời. Tích hợp ảo phù hợp vì dữ liệu nằm tại nguồn, mediator viết lại truy vấn thành truy vấn con, wrapper xử lý khác biệt định dạng. Kho dữ liệu hợp hơn khi cần lưu bản tập trung đã xử lý để phân tích; đổi lại cần chi phí lưu trữ, ETL và cập nhật định kỳ. Lập trình ad-hoc có thể giải quyết nhu cầu nhỏ, nhưng khó mở rộng và bảo trì khi số nguồn hoặc yêu cầu tăng.

## 7. Những lỗi thường gặp

- **Kho dữ liệu và tích hợp ảo:** Kho dữ liệu sao chép/nạp dữ liệu vào nơi tập trung; tích hợp ảo truy vấn tại nguồn. Kho có thể có độ trễ do cập nhật định kỳ; tích hợp ảo chịu ảnh hưởng khả dụng, tốc độ và chất lượng từng nguồn.
- **OLTP và OLAP:** OLTP phục vụ giao dịch vận hành; OLAP phục vụ truy vấn tổng hợp và phân tích. Chúng có mục tiêu tải khác nhau.
- **Thiếu, nhiễu và không nhất quán:** Thiếu là không có giá trị cần thiết; nhiễu là sai lệch hoặc biến động không mong muốn; không nhất quán là biểu diễn/quy tắc không đồng bộ giữa dữ liệu.
- **Validity và accuracy:** Một giá trị có thể đúng cú pháp nhưng sai thực tế. Mã bưu chính đúng khuôn vẫn có thể gắn nhầm địa điểm.
- **Integrity và consistency:** Integrity xét ràng buộc như khóa ngoại; consistency xét sự đồng nhất giữa các hệ thống hoặc biểu diễn.
- **Làm mịn và loại ngoại lệ:** Làm mịn giảm nhiễu; phát hiện ngoại lệ nhận ra điểm bất thường. Không phải ngoại lệ nào cũng là lỗi, nên không tự động xóa nếu chưa hiểu bối cảnh.
- **Chuẩn hóa và giảm dữ liệu:** Chuẩn hóa thay thang đo; giảm dữ liệu giảm kích thước biểu diễn, ví dụ chọn đặc trưng, trích đặc trưng, nén hoặc rời rạc hóa.
- **Kết tập và khái quát hóa:** Kết tập tổng hợp nhiều quan sát; khái quát hóa đưa chi tiết lên mức biểu diễn tổng quát hơn.

## 8. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của ETL trong hướng kho dữ liệu là gì?

A. Lấy dữ liệu từ nguồn, biến đổi phù hợp rồi nạp vào đích.  
B. Chỉ truy vấn trực tiếp từng nguồn mà không lưu kết quả.  
C. Thay thế mọi hệ thống OLTP bằng một công cụ trực quan.  
D. Xóa dữ liệu cũ trước khi xác định cấu trúc kho.  

**Đáp án:** A. **Giải thích:** ETL gồm Extract, Transform, Load. B mô tả gần với truy vấn tích hợp ảo; C và D không phải mục tiêu ETL.

### Câu 2

Điểm khác biệt cốt lõi giữa kho dữ liệu và tích hợp ảo là gì?

A. Kho dữ liệu không thể nhận dữ liệu từ nhiều nguồn.  
B. Tích hợp ảo luôn làm sạch hoàn toàn mọi nguồn trước truy vấn.  
C. Kho nạp dữ liệu vào nơi tập trung; tích hợp ảo truy cập nguồn khi xử lý truy vấn.  
D. Tích hợp ảo chỉ dùng được với một hệ quản trị dữ liệu.  

**Đáp án:** C. **Giải thích:** C nêu đúng vị trí lưu và cách truy cập. A, B, D là khẳng định không đúng về hai hướng này.

### Câu 3

Một hệ thống cần kết hợp dữ liệu từ các nguồn có lược đồ địa phương khác nhau. Thành phần nào mô tả điểm truy vấn chung cho người dùng?

A. Local schema.  
B. Mediated schema.  
C. OLTP.  
D. Binning.  

**Đáp án:** B. **Giải thích:** Mediated schema là lược đồ trung gian. Local schema thuộc từng nguồn; OLTP xử lý giao dịch; binning làm mịn dữ liệu số.

### Câu 4

Đúng hay sai: Wrapper giúp chuyển đổi khác biệt giữa cách nguồn cung cấp dữ liệu và định dạng mediator chấp nhận.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Wrapper thích nghi với chuẩn hoặc định dạng nguồn; khi nguồn thay đổi, wrapper có thể cần bảo trì.

### Câu 5

Giả sử hai nguồn lưu cùng một trường dưới tên `cust-id` và `customer_no`. Việc cần làm trực tiếp nhất khi tích hợp là gì?

A. Xóa một nguồn vì tên trường không giống nhau.  
B. Đổi mọi trường thành kiểu số mà không kiểm tra ý nghĩa.  
C. Chọn một tên tùy ý và bỏ qua ánh xạ nguồn.  
D. Xây dựng ánh xạ trong lược đồ chung và xác minh hai trường cùng ý nghĩa.  

**Đáp án:** D. **Giải thích:** Khác tên cần được ánh xạ sau khi xác nhận ngữ nghĩa. Chỉ đổi kiểu hoặc bỏ nguồn có thể làm mất ý nghĩa hay dữ liệu.

### Câu 6

Chọn các chiều chất lượng dữ liệu (chọn nhiều).

A. Completeness.  
B. Latency.  
C. Accuracy.  
D. Timeliness.  

**Đáp án:** A, C, D. **Giải thích:** Đầy đủ, chính xác và kịp thời là các chiều chất lượng. Latency là thuộc tính hiệu năng/độ trễ của xử lý, không phải một trong các chiều được liệt kê ở đây.

### Câu 7

Đúng hay sai: Một giá trị tuổi nằm trong miền cho phép thì chắc chắn phản ánh đúng tuổi thật của người đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giá trị trong miền có thể hợp lệ về quy tắc nhưng vẫn sai thực tế. Validity và accuracy là hai tiêu chí khác nhau.

### Câu 8

Giả sử một thuộc tính số bị thiếu ở một số bản ghi, còn các giá trị hiện có không lệch bất thường. Cách xử lý nào có thể cân nhắc sau khi xem xét phân bố và ngữ cảnh?

A. Dùng median hoặc mean phù hợp để điền, đồng thời ghi nhận cách xử lý.  
B. Dùng tên thành phố phổ biến nhất cho mọi bản ghi.  
C. Xóa toàn bộ dữ liệu bất kể số bản ghi thiếu.  
D. Đổi thuộc tính số thành văn bản để che giá trị trống.  

**Đáp án:** A. **Giải thích:** Median hoặc mean là cách điền có thể dùng cho thuộc tính số; lựa chọn phụ thuộc phân bố và nhóm. Các cách còn lại không xử lý đúng bản chất vấn đề.

### Câu 9

Phương pháp nào chia dữ liệu số đã sắp xếp thành các nhóm rồi có thể thay giá trị bằng trung vị, trung bình hoặc biên nhóm?

A. Reformulation.  
B. Binning.  
C. Auditing.  
D. Wrapper.  

**Đáp án:** B. **Giải thích:** Binning chia thành nhóm khoảng và hỗ trợ làm mịn. Ba lựa chọn khác thuộc truy vấn, kiểm toán hoặc tích hợp nguồn.

### Câu 10

Chọn các hoạt động có thể thuộc giảm dữ liệu (chọn nhiều).

A. Xóa khóa ngoại vi phạm mà không kiểm tra.  
B. Trích rút đặc trưng, chẳng hạn PCA.  
C. Nén dữ liệu.  
D. Rời rạc hóa giá trị liên tục thành lớp.  

**Đáp án:** B, C, D. **Giải thích:** Trích đặc trưng, nén và rời rạc hóa là các hướng giảm dữ liệu. Xóa khóa ngoại tùy tiện không phải phương pháp giảm dữ liệu có kiểm soát.

### Câu 11

Đúng hay sai: Z-score được tính bằng cách lấy giá trị trừ trung bình rồi chia cho độ lệch chuẩn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Công thức là $Z = (X - \mu) / \sigma$, với $\mu$ là trung bình và $\sigma$ là độ lệch chuẩn.

### Câu 12

Giả sử một tổ chức cần theo dõi dữ liệu đi qua các bước định tuyến và biến đổi trong NiFi. Đối tượng nào là đơn vị dữ liệu vận chuyển?

A. Connection.  
B. FlowController.  
C. Process Group.  
D. FlowFile.  

**Đáp án:** D. **Giải thích:** FlowFile là đối tượng dữ liệu được vận chuyển. Connection là hàng đợi/liên kết; FlowController điều phối; Process Group gom các thành phần.

### Câu 13

Nêu hai thách thức thường gặp của tích hợp ảo và giải thích ngắn gọn.

**Đáp án:** Cần thiết kế lược đồ trung gian để thống nhất nguồn khác nhau và viết lại truy vấn thành truy vấn con. Ngoài ra, truy vấn còn chịu ảnh hưởng của độ tin cậy mạng, độ mới/đầy đủ của nguồn và chi phí truyền thông.

### Câu 14

Vì sao cần đánh giá trên cùng một tập dữ liệu trước và sau khi làm sạch?

**Đáp án:** Dùng cùng tập dữ liệu giúp so sánh thay đổi về chất lượng một cách nhất quán. Cần có tiêu chí rõ ràng để biết thao tác làm sạch và biến đổi có cải thiện dữ liệu hay gây mất thông tin.

### Câu 15

Nêu ba lý do khiến dữ liệu thực tế có thể không đầy đủ, nhiễu hoặc không nhất quán.

**Đáp án:** Có thể do quy trình thu thập thiếu đồng nhất, lỗi con người hoặc thiết bị, lỗi truyền dữ liệu, nguồn dùng quy chuẩn khác nhau, hoặc ràng buộc giữa thuộc tính bị vi phạm.

## 9. Tóm tắt kiến thức

- Tích hợp dữ liệu xử lý khác biệt giữa các nguồn tự trị; hai hướng chính là kho dữ liệu và tích hợp ảo.
- ETL trích xuất, biến đổi, nạp; OLTP phục vụ giao dịch, còn OLAP hỗ trợ phân tích dữ liệu tập trung.
- Mediator, mediated schema, local schema và wrapper giúp truy vấn qua các nguồn có cấu trúc khác nhau.
- Chất lượng dữ liệu có nhiều chiều; một giá trị hợp lệ chưa chắc chính xác, và một quan hệ toàn vẹn chưa chắc nhất quán giữa các nguồn.
- Làm sạch xử lý thiếu, nhiễu, ngoại lệ, dư thừa và mâu thuẫn bằng cách phù hợp với ngữ cảnh.
- Biến đổi gồm làm mịn, kết tập, khái quát hóa, chuẩn hóa và kỹ nghệ đặc trưng; giảm dữ liệu gồm chọn/trích đặc trưng, nén và rời rạc hóa.
- Đánh giá trước và sau trên cùng dữ liệu, với tiêu chí rõ ràng, giúp kiểm tra tác động của tiền xử lý.

## 10. Bài học tiếp theo

Tiếp tục với [EDA và các số đo thống kê mô tả](../04-phan-tich-kham-pha/01-eda-va-cac-so-do-thong-ke-mo-ta.md) để khám phá dữ liệu đã được chuẩn bị và tóm tắt đặc điểm của nó.
