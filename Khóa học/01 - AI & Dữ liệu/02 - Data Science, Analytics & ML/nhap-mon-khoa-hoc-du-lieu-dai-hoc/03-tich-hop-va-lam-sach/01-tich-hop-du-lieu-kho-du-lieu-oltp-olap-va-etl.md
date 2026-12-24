---
id: "nmkhdl--10"
title: "Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL"
description: "Giải thích cách hợp nhất dữ liệu từ nhiều nguồn, phân biệt OLTP với OLAP và mô tả cách ETL đưa dữ liệu vào kho dữ liệu."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "tich-hop-du-lieu", "kho-du-lieu", "etl"]
objectives:
  - "Giải thích nhu cầu, định nghĩa và các khó khăn của tích hợp dữ liệu."
  - "So sánh lập trình ad-hoc, kho dữ liệu và tích hợp ảo."
  - "Phân biệt OLTP, OLAP và giải thích ba bước của ETL."
  - "Vận dụng các tiêu chí quản lý ETL để phác thảo một quy trình nạp dữ liệu."
prerequisites:
  - "Ôn tập: Thu thập dữ liệu"
assessment: true
---

# Tích hợp dữ liệu: kho dữ liệu, OLTP, OLAP và ETL

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu nằm rải rác trong các hệ thống thường khác định dạng, lược đồ và quy tắc. Bài này trình bày cách tích hợp chúng vào kho dữ liệu qua ETL, đồng thời giúp phân biệt hệ thống giao dịch OLTP với phân tích OLAP.

## 1. Tổng quan

Một tổ chức có thể lưu đơn hàng, khách hàng và sản phẩm ở nhiều cơ sở dữ liệu, phần mềm nội dung hoặc tệp riêng. Tên trường và quy tắc giữa các nguồn không nhất thiết giống nhau, nên một câu hỏi tưởng đơn giản như “doanh thu theo tháng” có thể đòi hỏi ghép và chuẩn hóa dữ liệu trước. Tích hợp dữ liệu tạo một cách truy cập thống nhất, còn kho dữ liệu là một hướng lưu bản sao đã tổ chức để phân tích. Bài này nối tiếp [Ôn tập: Thu thập dữ liệu](../02-thu-thap-du-lieu/05-on-tap-thu-thap-du-lieu.md) và tập trung vào nơi dữ liệu được kết hợp, luồng ETL cùng các đánh đổi khi vận hành.

## 2. Mục tiêu học tập

- [ ] Giải thích nhu cầu, định nghĩa và các khó khăn của tích hợp dữ liệu.
- [ ] So sánh lập trình ad-hoc, kho dữ liệu và tích hợp ảo.
- [ ] Phân biệt OLTP, OLAP và giải thích ba bước của ETL.
- [ ] Vận dụng các tiêu chí quản lý ETL để phác thảo một quy trình nạp dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Ôn tập: Thu thập dữ liệu](../02-thu-thap-du-lieu/05-on-tap-thu-thap-du-lieu.md), nhắc cách nhận diện nguồn và thu thập dữ liệu. Hai khái niệm cần nhớ: một **cơ sở dữ liệu** lưu dữ liệu có tổ chức để truy vấn; một **lược đồ** mô tả cấu trúc như bảng, cột, kiểu dữ liệu và quan hệ. Chẳng hạn, hai bảng có thể cùng nói về khách hàng nhưng một bảng dùng `customer_id`, bảng kia dùng `ma_khach`.

## 4. Thử đoán trước

1. Nếu hệ thống bán hàng đang xử lý đơn liên tục, có nên chạy truy vấn tổng hợp nặng trực tiếp trên đó không? Vì sao?
2. Hai nguồn cùng lưu ngày mua nhưng một nguồn dùng ngày giờ, nguồn kia dùng chuỗi ngày tháng. Muốn phân tích chung cần xử lý điều gì?
3. Khi dữ liệu ở nguồn thay đổi, kho dữ liệu có nhất thiết cập nhật ngay tức thì không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần tích hợp dữ liệu?

Nguồn dữ liệu đa dạng làm việc quản lý khó hơn. Định dạng không đồng nhất khiến việc ghép dữ liệu phức tạp; tên gọi và quy chuẩn khác nhau có thể tồn tại ngay cả khi dữ liệu mô tả cùng một mô hình. Tích hợp dữ liệu (**data integration**) là quá trình cung cấp truy cập đồng bộ tới một tập hợp nguồn dữ liệu tự trị và không đồng nhất, để việc truy xuất và quản lý thông tin đơn giản hơn.

Nhu cầu tăng lên khi cần truy vấn nhiều nguồn riêng biệt, số lượng nguồn lớn, hoặc các nguồn phát triển độc lập. Nguồn có thể là cơ sở dữ liệu, hệ quản trị nội dung hay tệp trong thư mục; chúng cũng có thể thuộc các tổ chức con với quyền quản trị khác nhau. Tích hợp nhằm kết hợp nguồn thành góc nhìn thống nhất, chuẩn hóa dữ liệu về mô hình chung và hỗ trợ tìm kiếm, truy xuất, phân tích.

Một cổng truy cập chung giúp tái sử dụng thông tin. Kết hợp dữ liệu có thể hỗ trợ quyết định, cải thiện trải nghiệm khách hàng, tăng sức cạnh tranh, thông suốt luồng công việc, nâng năng suất và xây dựng mô hình dự báo hoặc dự toán. Đây là khả năng tạo điều kiện, không phải bảo đảm tự động đạt được các kết quả đó.

### 5.2. Vì sao tích hợp khó?

Khó khăn có thể đến từ hệ thống, logic dữ liệu và xã hội hoặc quản trị. Ở tầng hệ thống, các nguồn chạy trên nền tảng và chuẩn khác nhau, có thể phân tán; truy vấn qua nhiều hệ thống cũng đòi hỏi phối hợp. Ở tầng logic, lược đồ khác nhau và cùng một khái niệm có thể được biểu diễn khác nhau: “giá” có thể là giá trước hoặc sau giảm, ngày có thể mang múi giờ khác nhau.

Ở tầng quản trị, nhóm tích hợp cần được phép tiếp cận nguồn. Truy vấn và tải dữ liệu có thể tạo thêm tải cho hệ thống của tổ chức sở hữu nguồn. An ninh, bảo mật và quyền sử dụng vì vậy là phần của thiết kế, không phải việc xử lý sau cùng.

Tính không đồng nhất xuất hiện ở nhiều lớp: phần cứng và hệ điều hành; phần mềm quản trị dữ liệu; mô hình và lược đồ; phần mềm trung gian (**middleware**); giao diện người dùng; và ràng buộc nghiệp vụ. Dù người dùng nhìn thấy cùng một màn hình, quy tắc phía sau như cách tính đơn hợp lệ vẫn có thể khác.

### 5.3. Ba hướng tiếp cận

| Hướng tiếp cận | Dữ liệu nằm ở đâu? | Đặc điểm và đánh đổi |
|---|---|---|
| **Ad-hoc programming** (lập trình riêng theo nhu cầu) | Tùy cách từng giải pháp truy cập nguồn | Làm riêng cho một yêu cầu, không theo chuẩn chung; khó tổng quát hóa và tái sử dụng khi nhu cầu đổi. |
| **Data warehouse** (kho dữ liệu) | Được nạp vào một cơ sở dữ liệu vật lý tập trung | Truy vấn phân tích chạy trên kho; cần xây dựng luồng nạp, lưu thêm bản dữ liệu và duy trì cập nhật. |
| **Virtual integration** (tích hợp ảo) | Vẫn ở các nguồn ban đầu | Hợp nhất truy cập khi xử lý truy vấn; tránh phải gom toàn bộ dữ liệu trước nhưng truy vấn phụ thuộc khả năng sẵn có và tốc độ của nguồn. |

Lập trình ad-hoc có thể phù hợp với tác vụ đơn lẻ, nhưng mỗi yêu cầu lại dễ thành một mảnh nối riêng. Kho dữ liệu đầu tư vào chuẩn hóa và lưu trữ dùng chung. Tích hợp ảo đặt trọng tâm vào lớp truy cập, trong đó dữ liệu được lấy từ nguồn khi cần. Bài tiếp theo sẽ đi sâu vào tích hợp ảo, wrapper và Apache NiFi.

### 5.4. OLTP, ETL và OLAP trong hướng kho dữ liệu

**OLTP** (Online Transaction Processing, xử lý giao dịch trực tuyến) phục vụ hoạt động giao dịch thường ngày, chú trọng hiệu suất và tính sẵn có. Ví dụ là ghi nhận đơn mới hoặc cập nhật trạng thái thanh toán. **OLAP** (Online Analytical Processing, xử lý phân tích trực tuyến) hỗ trợ phân tích dữ liệu trong kho để khai thác thông tin và hỗ trợ quyết định; câu hỏi thường tổng hợp qua nhiều bản ghi, khoảng thời gian hoặc nhóm.

Kho dữ liệu thường nhận dữ liệu từ các nguồn OLTP. **ETL** (Extract, Transform, Load: trích xuất, biến đổi, nạp) là luồng công việc đưa dữ liệu về kho: lấy từ các nguồn, xử lý thành dạng phù hợp rồi nạp vào nơi lưu trữ. **Business Intelligence** (BI, trí tuệ kinh doanh) là các công nghệ và phương pháp phân tích dữ liệu nhằm hỗ trợ quyết định kinh doanh; OLAP trên kho là một phần trong bức tranh đó.

```mermaid
flowchart LR
A["Nguồn OLTP"] --> B["Extract"]
C["Nguồn tệp và hệ thống khác"] --> B
B --> D["Transform"]
D --> E["Load vào kho dữ liệu"]
E --> F["Phân tích OLAP và BI"]
```

### 5.5. Ba bước ETL

- **Extract** (trích xuất): thu thập dữ liệu hiệu quả từ các nguồn khác nhau. Cần xác định nguồn, phạm vi và thời điểm lấy.
- **Transform** (biến đổi): tính toán, làm sạch và chuyển dữ liệu về quy ước phù hợp. Ví dụ, ánh xạ tên cột khác nhau, thống nhất kiểu ngày và kiểm tra giá trị hợp lệ.
- **Load** (nạp): đưa dữ liệu đã biến đổi vào kho dữ liệu. Cách nạp cần tránh tạo bản ghi trùng hoặc để báo cáo đọc trạng thái nửa chừng.

ETL có vai trò quan trọng vì có thể loại bỏ lỗi, sửa dữ liệu, thống kê và đo độ tin cậy, nhận diện đặc trưng luồng giao dịch, chuẩn hóa dữ liệu từ nhiều nguồn, cấu trúc lại theo yêu cầu của công cụ BI và tạo nền tảng cho phân tích. Theo tài liệu khóa học, thực thi ETL chiếm khoảng 70–80% công việc của dự án BI (DI hay DW được nêu cùng ngữ cảnh). Đây là ước lượng trong tài liệu khóa học, không phải tỷ lệ cố định cho mọi dự án.

### 5.6. Công cụ thu thập vào kho

Có thể dùng script Linux shell, Perl hoặc Python; `sqlldr` kết hợp SQL; chương trình viết bằng Java, C# hoặc C; công cụ ETL tự xây dựng (**in-house built ETL tool**) hoặc công cụ ETL thương mại có sẵn (**off-the-shelf ETL tool**). Chọn công cụ cần dựa trên nguồn, kỹ năng đội ngũ, yêu cầu vận hành và khả năng bảo trì. Công cụ tự xây có thể sát nhu cầu nhưng tổ chức phải chịu trách nhiệm duy trì; công cụ thương mại có sẵn giảm phần phải tự phát triển nhưng vẫn cần cấu hình, kiểm soát và tích hợp.

## 6. Giải thích chi tiết

Một kho dữ liệu dùng chung là hệ thống lưu trữ tập trung phục vụ nhiều người dùng. Nguồn độc lập được trích xuất, biến đổi rồi nạp vào kho; người phân tích chạy truy vấn OLAP trên dữ liệu đã được tổ chức. Tách luồng phân tích khỏi hệ thống giao dịch giúp tránh để truy vấn tổng hợp cạnh tranh trực tiếp với thao tác thường ngày, nhưng đổi lại tổ chức phải vận hành pipeline và chấp nhận độ trễ cập nhật theo lịch hoặc cơ chế nạp đã chọn.

Theo tài liệu khóa học, 70–80% công việc dự án BI có thể dành cho thực thi ETL. Con số này nhấn mạnh rằng kết nối nguồn chỉ là phần đầu: làm cho dữ liệu nhất quán, kiểm tra được và nạp tin cậy thường tốn nhiều công sức. ETL cũng tạo giá trị dữ liệu bằng cách sửa lỗi, đo độ tin cậy, chuẩn hóa và sắp xếp dữ liệu theo nhu cầu phân tích.

> [!TIP] Mẹo
> Hãy lần theo một trường từ nguồn đến báo cáo: trường lấy ở đâu, được đổi kiểu hay quy tắc nào, và cuối cùng được nạp vào đâu. Cách này làm rõ cả ba bước ETL.

Các tiêu chí cần xem xét khi thu thập dữ liệu vào kho gồm:

| Tiêu chí | Câu hỏi kiểm tra |
|---|---|
| **Manageability** (khả năng quản lý) | Có thể theo dõi và điều hành quy trình cùng tài nguyên không? |
| **Maintainability** (khả năng bảo trì) | Có thể sửa, cập nhật khi hệ thống hay yêu cầu đổi không? |
| **Transparency** (tính trong suốt) | Có nhìn thấy trạng thái và các bước xử lý để kiểm tra không? |
| **Scalability** (tính khả mở) | Quy trình có mở rộng khi lượng dữ liệu hoặc số nguồn tăng không? |
| **Flexibility** (khả năng linh hoạt) | Có thích ứng được với yêu cầu hoặc nguồn dữ liệu mới không? |
| **Complexity** (tính phức tạp) | Việc triển khai và quản lý có quá phức tạp so với năng lực vận hành không? |
| **Auditing** (khả năng kiểm toán) | Có theo dõi được thay đổi dữ liệu và lịch sử xử lý không? |
| **Job Restartability** (khả năng chạy lại công việc) | Khi lỗi, có thể khôi phục và tiếp tục từ điểm phù hợp không? |
| **Testing** (khả năng kiểm thử) | Có kiểm thử và xác thực được quy trình, kết quả không? |

Các tiêu chí này áp dụng cho quản lý kho dữ liệu nói chung và quy trình ETL nói riêng. Chúng liên quan nhưng không đồng nghĩa: trong suốt giúp nhìn thấy quy trình, kiểm toán giúp truy dấu thay đổi; chạy lại giúp phục hồi sau gián đoạn, còn kiểm thử giúp phát hiện lỗi trước hoặc sau khi triển khai.

> [!WARNING] Cảnh báo
> Nạp được dữ liệu không đồng nghĩa dữ liệu đã đúng. Nếu hai hệ thống dùng định nghĩa khác nhau cho cùng một trường, phép nối thành công vẫn có thể tạo báo cáo sai.

Hướng kho dữ liệu có những giới hạn. Dữ liệu cần được làm sạch và đưa về chuẩn chung. Lưu thêm một bản tập trung làm tăng nhu cầu lưu trữ và chi phí. Dữ liệu thường được cập nhật định kỳ nên báo cáo có thể không phản ánh thay đổi mới nhất. Nguồn độc lập có thể đổi cấu trúc, làm hỏng quy trình phụ thuộc vào cấu trúc cũ; ETL cũng có chi phí đáng kể để làm sạch, tổ chức và lưu trữ. Bởi vậy, lựa chọn kho dữ liệu cần cân nhắc nhu cầu phân tích, độ trễ chấp nhận được, quyền truy cập, tải lên nguồn và năng lực vận hành.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có đơn hàng trong hệ thống giao dịch, thông tin sản phẩm trong một cơ sở dữ liệu khác và bảng mục tiêu bán hàng trong tệp. Cửa hàng muốn xem tổng doanh thu theo tháng và nhóm sản phẩm.

1. **Extract:** lấy các trường mã đơn, mã sản phẩm, số lượng, giá và ngày giao dịch từ hệ thống đơn hàng; lấy tên nhóm từ cơ sở dữ liệu sản phẩm; lấy mục tiêu từ tệp. Lý do: báo cáo cần cả giao dịch thực tế lẫn nhãn nhóm và mục tiêu.
2. **Transform:** ánh xạ `product_code` và `ma_sp` về một mã sản phẩm chuẩn; đổi ngày về cùng kiểu; tính doanh thu từng dòng bằng số lượng nhân giá; kiểm tra mã nào không tìm được sản phẩm. Lý do: tên cột và kiểu dữ liệu không thống nhất có thể ngăn phép ghép hoặc làm phép tổng hợp sai.
3. **Load:** nạp các dòng đã chuẩn hóa và bảng nhóm vào kho dữ liệu, kèm thông tin thời điểm nạp để có thể kiểm tra. Lý do: kho cung cấp nơi dùng chung cho truy vấn phân tích.
4. **Phân tích:** OLAP tổng hợp doanh thu theo tháng và nhóm, rồi so sánh với mục tiêu. Hệ thống OLTP vẫn tập trung tiếp nhận và cập nhật giao dịch; truy vấn tổng hợp chạy trên kho.

Trước khi tự động hóa, nhóm nên thử trường hợp mã sản phẩm thiếu, ngày không hợp lệ và quy trình bị ngắt. Kết quả đó giúp quyết định cách ghi lỗi, kiểm thử và chạy lại mà không nhân đôi dữ liệu.

## 8. Thực hành

Một đơn vị có dữ liệu giao dịch đăng ký dịch vụ trong cơ sở dữ liệu A, thông tin khách hàng trong cơ sở dữ liệu B và danh mục dịch vụ trong tệp. Hãy phác thảo cách đưa dữ liệu vào kho để phân tích số đăng ký theo tháng và dịch vụ.

- [ ] Nêu vì sao đây là nhu cầu tích hợp dữ liệu.
- [ ] Ghi rõ dữ liệu nào được trích xuất từ từng nguồn.
- [ ] Nêu ít nhất hai phép biến đổi để thống nhất dữ liệu.
- [ ] Mô tả bước nạp và một truy vấn OLAP có thể thực hiện.
- [ ] Chọn hai tiêu chí vận hành ETL và giải thích cách kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có nhiều nguồn độc lập, nên cần hợp nhất mã khách hàng, dịch vụ và ngày đăng ký. Trích xuất giao dịch từ A, thông tin khách hàng từ B và danh mục dịch vụ từ tệp. Biến đổi mã về quy ước chung, chuẩn hóa kiểu ngày và kiểm tra bản ghi không khớp danh mục. Nạp dữ liệu đã kiểm tra vào kho, rồi dùng OLAP tổng hợp số đăng ký theo tháng và dịch vụ. Có thể chọn khả năng kiểm toán để lưu vết lần nạp và khả năng chạy lại để tiếp tục sau lỗi mà không tạo bản ghi trùng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm OLTP với OLAP** — OLTP phục vụ giao dịch và tính sẵn có; OLAP tập trung truy vấn phân tích, tổng hợp.
- **Nhầm ETL với kho dữ liệu** — ETL là quy trình trích xuất, biến đổi, nạp; kho dữ liệu là nơi lưu trữ tập trung nhận dữ liệu.
- **Nhầm tích hợp ảo với nạp vào kho** — tích hợp ảo truy cập nguồn khi truy vấn; kho lưu một bản vật lý đã nạp.
- **Nhầm chuẩn hóa kỹ thuật với thống nhất ý nghĩa** — đổi tên cột chưa đủ nếu các nguồn định nghĩa “doanh thu” hoặc “khách hàng hoạt động” khác nhau.

## 10. Giải thích bằng lời của bạn

1. Vì sao một tổ chức cần tích hợp dữ liệu từ các nguồn tự trị?
2. Bạn sẽ giải thích khác biệt giữa kho dữ liệu và tích hợp ảo như thế nào?
3. Hãy mô tả một ví dụ cho từng bước Extract, Transform và Load.
4. Tiêu chí nào giúp quy trình ETL phục hồi khi có lỗi, và tiêu chí nào giúp truy dấu thay đổi?

## 11. Câu hỏi ôn tập

### Câu 1

Tích hợp dữ liệu được hiểu phù hợp nhất là gì?

A. Sao chép mọi dữ liệu vào một tệp duy nhất mà không xét cấu trúc.  
B. Cung cấp truy cập đồng bộ tới các nguồn tự trị, không đồng nhất để đơn giản hóa truy xuất.  
C. Chỉ làm sạch dữ liệu sau khi đã huấn luyện mô hình dự báo.  
D. Thay thế mọi hệ thống giao dịch bằng một giao diện báo cáo.  

**Đáp án:** B. **Giải thích:** Tích hợp hướng tới truy cập thống nhất trên các nguồn khác nhau; không nhất thiết sao chép mọi thứ hoặc thay thế hệ thống nguồn.

### Câu 2

Trong hướng kho dữ liệu, vai trò phù hợp của OLTP là gì?

A. Lưu báo cáo tổng hợp nhiều năm để người phân tích truy vấn.  
B. Điều phối biến đổi dữ liệu và kiểm toán từng lần chạy ETL.  
C. Phục vụ xử lý giao dịch trực tuyến, chú trọng hiệu suất và tính sẵn có.  
D. Truy cập đồng thời mọi tệp mà không cần chuẩn hóa lược đồ.  

**Đáp án:** C. **Giải thích:** OLTP phục vụ giao dịch thường ngày; phân tích trên kho thường gắn với OLAP.

### Câu 3

Theo tài liệu khóa học, thực thi ETL chiếm khoảng bao nhiêu phần trăm công việc của dự án BI?

A. 70–80%.  
B. 10–20%.  
C. 30–40%.  
D. 90–100%.  

**Đáp án:** A. **Giải thích:** Tài liệu khóa học nêu ước lượng 70–80%; con số không phải quy luật cố định cho mọi dự án.

### Câu 4

Đâu là thứ tự đúng của ETL?

A. Load, Extract, Transform.  
B. Transform, Load, Extract.  
C. Extract, Load, Transform.  
D. Extract, Transform, Load.  

**Đáp án:** D. **Giải thích:** ETL lần lượt là trích xuất, biến đổi rồi nạp.

### Câu 5

(chọn nhiều) Những hoạt động nào thuộc vai trò thường thấy của ETL khi chuẩn bị dữ liệu cho BI?

A. Chuẩn hóa dữ liệu từ nhiều nguồn về quy ước chung.  
B. Đảm bảo mọi dự báo tạo ra đều chính xác.  
C. Kiểm tra, sửa lỗi và đánh giá độ tin cậy dữ liệu.  
D. Cấu trúc lại dữ liệu để công cụ BI có thể phân tích.  

**Đáp án:** A, C, D. **Giải thích:** ETL có thể chuẩn hóa, xử lý lỗi, đánh giá dữ liệu và tổ chức cho BI; nó không bảo đảm mọi dự báo chính xác.

### Câu 6

Đúng hay sai: Trong tích hợp ảo, dữ liệu vẫn ở các nguồn ban đầu và được truy cập khi xử lý truy vấn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là đặc điểm của tích hợp ảo; kho dữ liệu thì nạp dữ liệu vào nơi lưu trữ vật lý tập trung.

### Câu 7

Giả sử một nguồn đổi tên cột sau khi quy trình ETL đã được triển khai. Hãy nêu một rủi ro và một tiêu chí kho dữ liệu hoặc ETL giúp phát hiện hay xử lý rủi ro đó.

**Đáp án:** Việc đổi tên có thể làm bước trích xuất hoặc biến đổi không tìm thấy trường và khiến dữ liệu bị thiếu. Kiểm thử có thể xác thực cấu trúc đầu vào, còn tính trong suốt giúp theo dõi trạng thái chạy để phát hiện lỗi.

## 12. Tóm tắt kiến thức

- Tích hợp dữ liệu thống nhất cách truy cập các nguồn đa dạng, khác chuẩn và tự trị.
- Ba hướng tiếp cận gồm lập trình ad-hoc, kho dữ liệu vật lý và tích hợp ảo truy cập dữ liệu tại nguồn.
- OLTP phục vụ giao dịch; OLAP phân tích dữ liệu, thường trên kho dữ liệu.
- ETL gồm Extract, Transform, Load; luồng này chuẩn hóa, kiểm tra và nạp dữ liệu cho BI.
- Kho dữ liệu cần được đánh giá về quản lý, bảo trì, trong suốt, khả mở, linh hoạt, phức tạp, kiểm toán, chạy lại và kiểm thử.
- Kho dữ liệu tạo nơi phân tích dùng chung nhưng phát sinh chi phí lưu trữ, cập nhật và duy trì ETL.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Khái niệm Data Warehouse, OLTP, OLAP, ETL và Business Intelligence.

## 14. Bài học tiếp theo

[Tích hợp ảo, wrapper và Apache NiFi](./02-tich-hop-ao-wrapper-va-apache-nifi.md) sẽ giúp tìm hiểu sâu cách truy cập nguồn mà không cần tập trung toàn bộ dữ liệu vào kho.
