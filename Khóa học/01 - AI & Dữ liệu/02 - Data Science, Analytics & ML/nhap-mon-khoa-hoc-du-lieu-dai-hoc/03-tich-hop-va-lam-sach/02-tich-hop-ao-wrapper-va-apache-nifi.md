---
id: "nmkhdl--11"
title: "Tích hợp ảo, wrapper và Apache NiFi"
description: "Giải thích cách tích hợp ảo truy vấn nhiều nguồn, vai trò của wrapper và cách Apache NiFi tổ chức luồng dữ liệu để người học chọn được cách tiếp cận phù hợp."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "tich-hop-du-lieu", "apache-nifi", "dataflow"]
objectives:
  - "Giải thích quy trình truy vấn trong tích hợp ảo và vai trò của lược đồ trung gian, lược đồ địa phương."
  - "Phân tích các thách thức về nguồn, mạng, tối ưu hóa và tính nhất quán trong tích hợp ảo."
  - "Mô tả vai trò của wrapper, danh mục nguồn dữ liệu, workflow và web service."
  - "Nhận diện các thành phần, đặc trưng và tình huống sử dụng cơ bản của Apache NiFi."
prerequisites:
  - "Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL"
assessment: true
---

# Tích hợp ảo, wrapper và Apache NiFi

> [!SUMMARY] Tóm tắt nhanh
> Tích hợp ảo cung cấp một lối truy vấn chung trong khi dữ liệu vẫn ở nguồn gốc; wrapper giúp chuyển đổi khác biệt giữa các nguồn. Apache NiFi hỗ trợ mô hình hóa và vận hành luồng dữ liệu giữa các hệ thống.

## 1. Tổng quan

Sau khi tìm hiểu kho dữ liệu và ETL trong [Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL](./01-tich-hop-du-lieu-kho-du-lieu-oltp-olap-va-etl.md), ta xét một cách khác: truy vấn dữ liệu tại chỗ thay vì luôn sao chép về kho. Cách này giảm nhu cầu lưu bản sao tập trung nhưng đòi hỏi phối hợp lược đồ, truy vấn và nhiều nguồn qua mạng. Wrapper che bớt khác biệt về giao thức và định dạng. Với luồng dữ liệu cần tự động di chuyển, Apache NiFi cung cấp các thành phần trực quan để kết nối, điều phối và theo dõi xử lý.

## 2. Mục tiêu học tập

- [ ] Giải thích quy trình truy vấn trong tích hợp ảo và vai trò của lược đồ trung gian, lược đồ địa phương.
- [ ] Phân tích các thách thức về nguồn, mạng, tối ưu hóa và tính nhất quán trong tích hợp ảo.
- [ ] Mô tả vai trò của wrapper, danh mục nguồn dữ liệu, workflow và web service.
- [ ] Nhận diện các thành phần, đặc trưng và tình huống sử dụng cơ bản của Apache NiFi.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL](./01-tich-hop-du-lieu-kho-du-lieu-oltp-olap-va-etl.md), phân biệt tích hợp bằng cách nạp dữ liệu vào kho với các cách truy cập nguồn. Cần nhớ **lược đồ** mô tả cấu trúc và ý nghĩa trường dữ liệu; **truy vấn** là yêu cầu chọn hoặc kết hợp dữ liệu theo điều kiện. Một nguồn có thể là cơ sở dữ liệu, dịch vụ web hay tệp.

## 4. Thử đoán trước

1. Nếu dữ liệu không được sao chép về nơi trung tâm, truy vấn kết hợp nhiều nguồn sẽ chạy ở đâu?
2. Điều gì có thể xảy ra nếu một nguồn đổi định dạng nhưng lớp tích hợp không được cập nhật?
3. Khi cần chuyển tệp từ hệ thống A sang B liên tục, công cụ luồng dữ liệu cần quản lý những gì ngoài nội dung tệp?

## 5. Kiến thức cốt lõi

### 5.1. Tích hợp ảo và hai loại lược đồ

**Tích hợp ảo** (virtual data integration) tạo một góc nhìn chung để người dùng truy vấn, trong khi dữ liệu vẫn nằm tại nguồn gốc. Lược đồ người dùng nhìn thấy gọi là **lược đồ trung gian** (mediated schema). Mỗi nguồn có cấu trúc riêng, gọi là **lược đồ địa phương** (local schema).

Khi nhận truy vấn trên lược đồ trung gian, hệ thống xác định nguồn có dữ liệu liên quan, gửi truy vấn phù hợp tới nguồn, rồi kết hợp kết quả nếu cần. Việc viết lại truy vấn chung thành các truy vấn con trên lược đồ địa phương gọi là **phân rã truy vấn** (reformulation).

```mermaid
flowchart LR
    U["Truy vấn lược đồ trung gian"] --> M["Mediator phân rã truy vấn"]
    M --> S1["Nguồn A lược đồ địa phương"]
    M --> S2["Nguồn B lược đồ địa phương"]
    S1 --> R["Kết hợp kết quả"]
    S2 --> R
    R --> U2["Kết quả chung"]
```

### 5.2. Wrapper và danh mục nguồn

**Wrapper** (bộ bao nguồn) là chương trình được xây dựng để biến đổi dữ liệu hoặc yêu cầu từ nguồn sang định dạng mà mediator chấp nhận. Nó xử lý việc các nguồn cung cấp dữ liệu theo chuẩn khác nhau, chẳng hạn một nguồn trả JSON, nguồn khác cho phép SQL hoặc xuất CSV. Wrapper có thể được cài tại nguồn hoặc tại mediator. Nếu nguồn thay đổi cấu trúc hay giao thức, wrapper tương ứng có thể cần sửa.

**Danh mục nguồn dữ liệu** (data source catalog) lưu metadata để hệ thống biết nên truy vấn đâu và bằng cách nào. Metadata có thể mô tả nội dung (chẳng hạn sách hay xe mới), khả năng xử lý (ví dụ hỗ trợ SQL), mức đầy đủ (có tất cả sách hay chỉ một phần), tính chất vật lý và kết nối mạng, thống kê dữ liệu kiểu RDBMS, độ tin cậy, nguồn sao lưu (mirror source) và tần suất cập nhật.

### 5.3. Workflow và web service

**Tích hợp theo ứng dụng** (integration-by-application) tổ chức công việc thành chuỗi bước; mỗi bước do một ứng dụng, dịch vụ hoặc người dùng thực hiện. Hệ **workflow** (luồng công việc) giúp mô hình hóa, thực thi và bảo trì chuỗi đó. Cách đơn giản là viết Bash, Ruby, Python hoặc SQL procedure để nối các hệ thống. Tuy nhiên, khi số bước, nguồn và người phụ trách tăng, mã ad-hoc trở nên khó mở rộng và quản lý. Tích hợp hiệu quả vì vậy là một bài toán thực tế phức tạp.

**Web service** (dịch vụ web) cho phép các chương trình khác ngôn ngữ tương tác qua giao thức HTTP và định dạng dựa trên XML trong mô hình được mô tả ở đây. Đây là một cách chuẩn hóa giao tiếp dịch vụ; nó không tự giải quyết khác biệt ngữ nghĩa của dữ liệu.

### 5.4. Dataflow và Apache NiFi

**Apache NiFi** là công cụ tự động hóa việc di chuyển và quản lý dữ liệu giữa các hệ thống. Một **dataflow** (luồng dữ liệu) là dữ liệu được chuyển từ A sang B. Dữ liệu có thể là bất kỳ chuỗi byte nào: log, nội dung HTTP, XML, CSV, ảnh hoặc video.

NiFi dựa trên **Flow Based Programming (FBP)**, tức lập trình theo luồng: các khối xử lý độc lập nhận dữ liệu, thực hiện thao tác rồi chuyển tiếp. Tên thành phần NiFi tương ứng với thuật ngữ FBP như sau:

| Thuật ngữ FBP | Thuật ngữ NiFi | Vai trò |
|---|---|---|
| Information Packet | FlowFile | Đối tượng dữ liệu được vận chuyển |
| Black Box | FlowFileProcessor | Xử lý, định tuyến hoặc kết nối với hệ thống khác |
| Bounded Buffer | Connection | Hàng đợi nối các processor |
| Scheduler | FlowController | Quản lý kết nối và điều phối luồng tới processor |
| Subnet | Process Group | Nhóm processor và kết nối, có cổng nhận/gửi dữ liệu |

### 5.5. Những thách thức NiFi nhắm tới

Ở lớp dữ liệu, luồng phải xử lý chuẩn, định dạng, giao thức, độ đáng tin cậy (veracity), tính hợp lệ (validity), lược đồ và cách chia hoặc đóng gói dữ liệu. Ở lớp hạ tầng, hệ thống cần xét giao nhận “exactly once” (đúng một lần), bảo mật, quản lý thông tin xác thực và mạng. Ở lớp con người, yêu cầu tuân thủ, phụ thuộc vào một cá nhân hay nhóm cụ thể, người tiêu thụ dữ liệu thay đổi và yêu cầu thay đổi đều ảnh hưởng vận hành.

Các đặc trưng cốt lõi được nhấn mạnh gồm bảo đảm vận chuyển, hàng đợi ưu tiên, quản lý chất lượng dịch vụ (QoS), cân bằng độ trễ với thông lượng, khả năng chịu mất mát, truy xuất nguồn gốc dữ liệu (data provenance), hỗ trợ mô hình push và pull, ghi nhật ký chi tiết để khôi phục, giao diện trực quan, flow template, bảo mật tích hợp có thể cắm thêm và hỗ trợ nhiều người thuê, thiết kế mở rộng và triển khai cụm.

## 6. Giải thích chi tiết

### 6.1. Đánh đổi của truy vấn ảo

Tích hợp ảo tránh duy trì bản sao tập trung, nhưng mỗi truy vấn phụ thuộc vào trạng thái hiện thời của nguồn và kết nối. Nguồn có thể chậm, không phản hồi, trả dữ liệu cũ hoặc đã bị gỡ. Truyền thông mạng có thể trễ, mất dữ liệu hoặc thiếu tin cậy. Vì vậy, kết quả tổng hợp có thể không đầy đủ hoặc không đồng nhất về thời điểm.

Bộ tối ưu phải chọn nguồn phù hợp, quyết định thứ tự gọi nguồn và phân rã truy vấn thành phần nhỏ. Khi thông tin thống kê hoặc trạng thái nguồn ít được cập nhật, ước lượng chi phí trở nên khó. Chi phí mạng cũng quan trọng: gửi một truy vấn rộng rồi truyền nhiều dữ liệu về có thể tốn hơn lọc tại nguồn. Khả năng xử lý truy vấn ở đích và mô hình chi phí của nguồn cần được biết để tối ưu tốt.

> [!TIP] Mẹo
> Hỏi ba điều trước khi chọn tích hợp ảo: nguồn có sẵn sàng khi truy vấn không, người dùng có chấp nhận độ trễ không, và nguồn có thể thực hiện bộ lọc cần thiết không?

Bộ nhớ đệm (cache) có thể giảm truy vấn lặp và độ trễ, nhưng tạo ra đánh đổi về độ mới. Cần quy định dữ liệu nào được lưu, trong bao lâu, khi nào làm mới và cách nhận biết dữ liệu lỗi thời. Không có chiến lược cache phù hợp cho mọi nguồn.

Nguồn cũng có thể thiếu dữ liệu, chứa bản ghi trùng hoặc mâu thuẫn. Ví dụ, hai hệ thống có thể ghi hai địa chỉ khác nhau cho cùng khách hàng. Mediator không thể tự biết giá trị nào đúng nếu thiếu quy tắc ưu tiên, thời điểm cập nhật hoặc quy trình giải quyết mâu thuẫn. Danh mục nguồn hỗ trợ quyết định bằng cách cung cấp metadata về độ đầy đủ, tin cậy, tần suất cập nhật và nguồn mirror.

> [!WARNING] Cảnh báo
> “Có một lược đồ chung” không đồng nghĩa mọi nguồn có cùng ý nghĩa dữ liệu. Cột `status` có thể biểu thị trạng thái đơn ở nơi này và trạng thái thanh toán ở nơi khác; wrapper cần ánh xạ đúng ngữ nghĩa, không chỉ đổi tên cột.

### 6.2. NiFi và bảo đảm vận chuyển

Hàng đợi giữa processor giúp hấp thụ chênh lệch tốc độ: bước nhận có thể nhanh hơn bước xử lý tiếp theo. Quản lý QoS bao gồm các lựa chọn như ưu tiên, độ trễ và thông lượng. Data provenance ghi lại nguồn gốc và đường đi của dữ liệu để hỗ trợ kiểm tra. Nhật ký chi tiết hỗ trợ khôi phục sau lỗi.

“Exactly once” là mục tiêu khó trong hệ phân tán. Khi gửi thành công nhưng xác nhận bị mất, bên gửi có thể thử lại và tạo bản sao; nếu không thử lại thì có thể mất dữ liệu. Vì vậy, hệ thống thường cần phối hợp lưu trạng thái, xác nhận, thử lại và xử lý lặp an toàn. Không nên hiểu đặc trưng vận chuyển là bảo đảm tuyệt đối bất kể cấu hình và hệ thống đích.

## 7. Ví dụ minh họa

Giả sử một thư viện muốn trả lời câu hỏi “các đầu sách đang mượn và ngày hẹn trả” từ hai hệ thống: hệ thống quản lý sách có mã sách, còn dịch vụ mượn trả cung cấp mã bản sao cùng ngày hẹn dưới dạng văn bản.

1. Nhóm thiết kế lược đồ trung gian gồm mã sách, tên sách, người mượn và ngày hẹn. Đây là giao diện thống nhất cho người hỏi.
2. Danh mục ghi hệ thống sách hỗ trợ SQL, dịch vụ mượn trả cập nhật thường xuyên, và mỗi nguồn bao phủ loại thông tin nào.
3. Wrapper cho dịch vụ mượn trả chuyển phản hồi sang cấu trúc chung; wrapper cho cơ sở dữ liệu ánh xạ `book_id` về mã sách chuẩn.
4. Mediator phân rã yêu cầu thành truy vấn tìm sách và truy vấn lượt mượn. Nếu cần, nó kết hợp kết quả theo mã đã ánh xạ.
5. Nhóm xác định cách xử lý nếu dịch vụ không phản hồi hoặc trả ngày không hợp lệ. Kết quả khi đó có thể bị trì hoãn hoặc đánh dấu thiếu, thay vì trình bày như dữ liệu đầy đủ.

Nếu đây là luồng đồng bộ tệp mượn trả sang kho phân tích, workflow hoặc NiFi có thể nhận tệp, kiểm tra định dạng, chuyển đổi rồi gửi đi. Hai hướng giải quyết khác nhau: truy vấn ảo hợp nhất lúc người dùng hỏi; dataflow di chuyển dữ liệu qua các bước đã thiết kế.

## 8. Thực hành

Một cửa hàng cần xem danh sách sản phẩm và tồn kho. Danh mục sản phẩm nằm trong cơ sở dữ liệu hỗ trợ SQL; tồn kho đến từ dịch vụ HTTP trả JSON. Hãy phác thảo cách tích hợp ảo, nêu metadata cần lưu và một phương án vận chuyển dữ liệu định kỳ.

- [ ] Định nghĩa các trường trong lược đồ trung gian.
- [ ] Nêu vai trò của từng wrapper và truy vấn con cần gửi.
- [ ] Chọn ít nhất ba metadata trong danh mục nguồn giúp chọn nguồn hoặc đánh giá kết quả.
- [ ] Đề xuất một dataflow cho bản sao định kỳ và nêu cách phát hiện lỗi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lược đồ trung gian có thể gồm mã sản phẩm, tên, số lượng tồn và thời điểm cập nhật. Wrapper SQL ánh xạ mã và tên; wrapper HTTP đọc JSON và chuyển số lượng, thời điểm sang kiểu chung. Mediator gửi truy vấn sản phẩm tới cơ sở dữ liệu và yêu cầu tồn kho tới dịch vụ, sau đó ghép theo mã sản phẩm. Metadata hữu ích gồm khả năng truy vấn, tần suất cập nhật, mức đầy đủ, độ tin cậy và kết nối mạng. Với bản sao định kỳ, dataflow nhận phản hồi, kiểm tra cấu trúc, chuẩn hóa trường, ghi nhật ký provenance và chuyển dữ liệu tới đích; lỗi định dạng hoặc kết nối cần được ghi nhận để thử lại hay xử lý riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tích hợp ảo với kho dữ liệu** — tích hợp ảo truy vấn tại nguồn; kho dữ liệu lưu bản sao đã nạp để phân tích.
- **Nhầm wrapper với mediator** — wrapper thích ứng một nguồn; mediator điều phối truy vấn chung và kết hợp kết quả.
- **Nhầm Connection với FlowFile** — FlowFile là đối tượng dữ liệu; Connection là hàng đợi/liên kết giữa các bước.
- **Nhầm HTTP/XML là đủ để thống nhất dữ liệu** — giao thức và định dạng hỗ trợ trao đổi, nhưng ý nghĩa trường vẫn cần ánh xạ.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả một truy vấn đi từ lược đồ trung gian đến các nguồn địa phương rồi trở lại.
2. Vì sao cache vừa có ích vừa có thể làm kết quả kém mới?
3. Hãy giải thích wrapper bằng một ví dụ về khác biệt định dạng hoặc lược đồ.
4. Hãy phân biệt một dataflow NiFi với một truy vấn tích hợp ảo.

## 11. Câu hỏi ôn tập

### Câu 1

Trong tích hợp ảo, dữ liệu thường được xử lý thế nào khi người dùng gửi truy vấn?

A. Sao chép toàn bộ mọi nguồn vào một tệp rồi xóa nguồn gốc.  
B. Tìm nguồn phù hợp, truy vấn tại nguồn và kết hợp kết quả khi cần.  
C. Chỉ truy vấn một kho đã nạp sẵn, không liên hệ nguồn gốc.  
D. Chuyển truy vấn thành biểu đồ trước khi đọc dữ liệu.  

**Đáp án:** B. **Giải thích:** Đây là chu trình truy vấn ảo; các lựa chọn khác mô tả thao tác không phải bản chất của cách tiếp cận này.

### Câu 2

Thành phần nào chuyển đổi dữ liệu từ chuẩn của một nguồn sang dạng mediator chấp nhận?

A. Wrapper.  
B. Connection.  
C. FlowController.  
D. Process Group.  

**Đáp án:** A. **Giải thích:** Wrapper thích ứng giao diện và dữ liệu của nguồn; các thành phần còn lại thuộc cấu trúc điều phối luồng NiFi.

### Câu 3

Trong NiFi, thành phần nào đóng vai trò hàng đợi liên kết các processor?

A. FlowFile.  
B. FlowController.  
C. Connection.  
D. Process Group.  

**Đáp án:** C. **Giải thích:** Connection là liên kết có vai trò hàng đợi; FlowFile là đối tượng dữ liệu được vận chuyển.

### Câu 4

Metadata nào hữu ích nhất để biết nguồn có thể thực hiện truy vấn SQL hay không?

A. Tần suất cập nhật của nguồn.  
B. Tên nhóm vận hành nguồn.  
C. Nội dung mô tả dữ liệu.  
D. Khả năng xử lý truy vấn của nguồn.  

**Đáp án:** D. **Giải thích:** Catalog lưu khả năng xử lý, như hỗ trợ SQL; tần suất và nội dung không trả lời trực tiếp khả năng này.

### Câu 5

(chọn nhiều) Những thách thức nào thuộc nhóm hạ tầng của dataflow?

A. Quản lý thông tin xác thực bảo mật.  
B. Khác biệt ý nghĩa của hai trường tên giống nhau.  
C. Mạng và giao nhận dữ liệu.  
D. Yêu cầu tuân thủ của tổ chức.  

**Đáp án:** A, C. **Giải thích:** Bảo mật thông tin xác thực và mạng thuộc hạ tầng; ngữ nghĩa dữ liệu thuộc lớp dữ liệu, còn tuân thủ thuộc lớp con người/tổ chức.

### Câu 6

Đúng hay sai: Khi có lược đồ trung gian, các nguồn địa phương không cần được ánh xạ hoặc phân rã truy vấn nữa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Truy vấn trên lược đồ trung gian vẫn phải được viết lại thành truy vấn con phù hợp lược đồ và khả năng từng nguồn.

### Câu 7

Giả sử hai nguồn trả về địa chỉ khác nhau cho cùng một khách hàng. Nêu hai thông tin trong danh mục nguồn có thể giúp quyết định cách xử lý và giải thích vì sao.

**Đáp án:** Tần suất cập nhật giúp so sánh độ mới; độ tin cậy hoặc mức đầy đủ giúp đánh giá nguồn nào đáng dùng hơn. Cần thêm quy tắc nghiệp vụ để quyết định giá trị cuối cùng vì metadata không tự giải quyết mâu thuẫn.

### Câu 8

Vì sao tích hợp bằng vài script Bash, Ruby, Python hoặc SQL procedure có thể phù hợp lúc đầu nhưng khó quản lý khi hệ thống lớn dần?

**Đáp án:** Script nhỏ có thể nối nhanh một vài bước, nhưng khi nguồn, bước xử lý và phụ thuộc tăng, việc theo dõi lỗi, mở rộng, thay đổi và bảo trì trở nên khó. Workflow giúp mô hình hóa, thực thi và bảo trì chuỗi bước rõ ràng hơn.

## 12. Tóm tắt kiến thức

- Tích hợp ảo giữ dữ liệu tại nguồn; mediator phân rã truy vấn trên lược đồ trung gian thành truy vấn con địa phương.
- Wrapper chuyển dữ liệu hoặc yêu cầu của từng nguồn về dạng mediator chấp nhận và cần bảo trì khi nguồn đổi.
- Danh mục nguồn lưu metadata về nội dung, khả năng xử lý, độ đầy đủ, kết nối, thống kê, độ tin cậy, mirror và tần suất cập nhật.
- Workflow mô hình hóa chuỗi bước tích hợp; web service hỗ trợ chương trình khác ngôn ngữ tương tác qua HTTP và định dạng như XML.
- NiFi tổ chức dataflow bằng FlowFile, processor, connection, FlowController và process group.
- Tối ưu, mạng, dữ liệu thiếu hoặc mâu thuẫn, bảo mật, độ mới và yêu cầu thay đổi đều ảnh hưởng vận hành.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Khái niệm Mediated Schema, Data Source Catalog và Query Reformulation.
- Flow Based Programming và Apache NiFi.

## 14. Bài học tiếp theo

[Tiền xử lý và chất lượng dữ liệu](./03-tien-xu-ly-va-chat-luong-du-lieu.md) sẽ giúp đánh giá và chuẩn bị dữ liệu sau khi đã thu thập hoặc tích hợp.
