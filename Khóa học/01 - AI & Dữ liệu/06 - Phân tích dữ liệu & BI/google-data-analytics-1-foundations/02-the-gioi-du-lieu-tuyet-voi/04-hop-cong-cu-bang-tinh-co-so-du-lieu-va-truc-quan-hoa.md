---
id: "gda-foundations--16"
title: "Hộp công cụ: bảng tính, cơ sở dữ liệu với SQL và trực quan hóa"
description: "Phân biệt bảng tính, cơ sở dữ liệu, SQL và trực quan hóa để chọn công cụ phù hợp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bang-tinh", "sql", "truc-quan-hoa"]
objectives:
  - "Giải thích vai trò của bảng tính, cơ sở dữ liệu, SQL và trực quan hóa."
  - "Phân biệt công thức với hàm và mô tả cách dữ liệu được tổ chức."
  - "So sánh cách truy cập, quy mô, nhập liệu, cộng tác và kiểm soát giữa bảng tính với cơ sở dữ liệu."
  - "Vận dụng tiêu chí phù hợp để chọn công cụ cho nhiệm vụ phân tích."
prerequisites:
  - "Quy trình phân tích dữ liệu: từ Ask đến Act"
assessment: true
---

# Hộp công cụ: bảng tính, cơ sở dữ liệu với SQL và trực quan hóa

> [!SUMMARY] Tóm tắt nhanh
> Bảng tính, cơ sở dữ liệu và công cụ trực quan hóa đảm nhiệm những phần việc khác nhau. Hiểu vai trò và giới hạn của từng công cụ giúp xử lý dữ liệu có tổ chức, truy xuất đúng thông tin và truyền đạt kết quả dễ hiểu.

## 1. Tổng quan

Sau khi xác định câu hỏi và đi qua quy trình phân tích dữ liệu từ Ask đến Act, nhà phân tích cần chọn cách làm việc với dữ liệu. Ba nhóm công cụ phổ biến là bảng tính, ngôn ngữ truy vấn và công cụ trực quan hóa. Bảng tính thuận tiện để lưu trữ, sắp xếp và tính toán trên dữ liệu dạng bảng. Cơ sở dữ liệu tổ chức thông tin theo quy tắc; SQL giúp truy xuất và xử lý dữ liệu ở đó. Công cụ trực quan hóa chuyển kết quả thành biểu đồ, bản đồ hoặc hình ảnh để người khác nắm bắt thông tin.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của bảng tính, cơ sở dữ liệu, SQL và trực quan hóa.
- [ ] Phân biệt công thức với hàm và mô tả cách dữ liệu được tổ chức.
- [ ] So sánh cách truy cập, quy mô, nhập liệu, cộng tác và kiểm soát giữa bảng tính với cơ sở dữ liệu.
- [ ] Vận dụng tiêu chí phù hợp để chọn công cụ cho nhiệm vụ phân tích.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Quy trình phân tích dữ liệu: từ Ask đến Act](./03-quy-trinh-phan-tich-du-lieu-tu-ask-den-act.md). Công cụ phục vụ câu hỏi kinh doanh, chứ không thay thế việc xác định câu hỏi. Dữ liệu cần được cấu trúc tốt mới có giá trị; phân tích thường cần cả thao tác với dữ liệu lẫn cách truyền đạt kết quả.

## 4. Thử đoán trước

1. Nếu cần cộng nhanh doanh thu trong một bảng nhỏ, bạn sẽ bắt đầu với bảng tính hay cơ sở dữ liệu?
2. Công thức và hàm trong bảng tính có phải là cùng một thứ không?
3. Vì sao biểu đồ đôi khi truyền đạt kết quả nhanh hơn một danh sách số?

## 5. Kiến thức cốt lõi

### 5.1. Bốn thành phần trong hộp công cụ

**Spreadsheet** (bảng tính) là trang tính kỹ thuật số dùng để lưu trữ, tổ chức và sắp xếp dữ liệu. Microsoft Excel là phần mềm bảng tính phổ biến; Google Sheets là giải pháp dựa trên đám mây, thuận tiện khi làm việc nhóm.

**Database** (cơ sở dữ liệu) là tập hợp dữ liệu được lưu trữ và tổ chức trong hệ thống máy tính. **Query language** (ngôn ngữ truy vấn) cho phép truy xuất và xử lý dữ liệu từ cơ sở dữ liệu. **SQL** (Structured Query Language, ngôn ngữ truy vấn có cấu trúc) là một ngôn ngữ truy vấn phổ biến.

**Data visualization** (trực quan hóa dữ liệu) là cách biểu diễn thông tin dưới dạng hình ảnh. Tableau là công cụ phân tích và tạo trực quan mạnh mẽ; Looker hỗ trợ tạo báo cáo chi tiết.

### 5.2. Bảng tính, công thức và hàm

Bảng tính thường trình bày dữ liệu theo hàng và cột. Người dùng có thể nhập liệu thủ công, sắp xếp bảng và dùng công thức để tính toán. **Formula** (công thức) là tập hợp hướng dẫn thực hiện một phép tính cụ thể trên dữ liệu bảng tính. Công thức có thể cộng, trừ, nhân, chia, tính trung bình, tra cứu một giá trị hoặc trả về tổng các giá trị thỏa mãn quy tắc.

**Function** (hàm) là lệnh có sẵn để tự động thực hiện một quy trình hoặc nhiệm vụ cụ thể. Nói ngắn gọn, công thức là chỉ dẫn tính toán; hàm là thao tác đã được phần mềm định nghĩa và có thể được gọi trong công thức.

### 5.3. Cơ sở dữ liệu, SQL và cấu trúc

Cơ sở dữ liệu không chỉ là một bảng tính lớn. Nó có thể tổ chức dữ liệu bằng các quy tắc và mối quan hệ giữa nhiều bảng hoặc nhóm thông tin. **DBMS** (Database Management System, hệ thống quản lý cơ sở dữ liệu) là phần mềm quản lý việc lưu trữ, truy cập và kiểm soát dữ liệu.

SQL được sử dụng rộng rãi vì dễ học và sử dụng, tương thích với nhiều loại cơ sở dữ liệu và có nhiều khả năng thao tác. SQL có thể dùng để chọn/truy xuất, chèn, xóa hoặc cập nhật dữ liệu. Trong phân tích, câu truy vấn giúp lấy phần dữ liệu cần thiết từ kho dữ liệu lớn.

### 5.4. So sánh nhanh

| Khía cạnh | Bảng tính | Cơ sở dữ liệu |
|---|---|---|
| Cách truy cập | Qua ứng dụng như Excel hoặc Google Sheets | Qua ngôn ngữ truy vấn và công cụ kết nối |
| Cách tổ chức | Hàng và cột trong trang tính | Quy tắc, cấu trúc và mối quan hệ giữa dữ liệu |
| Quy mô thường gặp | Thuận tiện với lượng dữ liệu giới hạn | Có thể xử lý lượng dữ liệu rất lớn |
| Nhập liệu | Có thể nhập thủ công linh hoạt | Thường áp dụng quy tắc chặt chẽ để dữ liệu nhất quán |
| Người dùng | Thường phù hợp thao tác cá nhân; ứng dụng đám mây có thể cộng tác | Hỗ trợ nhiều người truy cập cùng lúc theo quyền |
| Kiểm soát | Người dùng trực tiếp kiểm soát nội dung bảng | DBMS quản lý dữ liệu và quyền truy cập |

### 5.5. Từ dữ liệu đến thông điệp

Dữ liệu cần được cấu trúc tốt để mang lại giá trị cao nhất. Sau khi chọn lọc và tính toán, nhà phân tích có thể dùng biểu đồ, bản đồ hoặc hình ảnh khác để trình bày. Trực quan hóa quan trọng vì hình ảnh thường giúp người xem hiểu thông tin dễ hơn văn bản hoặc một dãy số, đồng thời truyền đạt kết quả hiệu quả và hấp dẫn.

```mermaid
flowchart LR
  A["Dữ liệu có cấu trúc"] --> B["Bảng tính hoặc cơ sở dữ liệu"]
  B --> C["Công thức hoặc SQL"]
  C --> D["Kết quả phân tích"]
  D --> E["Biểu đồ hoặc báo cáo"]
```

## 6. Giải thích chi tiết

Không có công cụ nào luôn là lựa chọn tốt nhất. Bảng tính phù hợp khi dữ liệu có quy mô vừa phải, cần kiểm tra nhanh hoặc cộng tác trên bảng dễ đọc. Cơ sở dữ liệu phù hợp khi thông tin lớn, được dùng thường xuyên bởi nhiều người, cần quy tắc nhất quán hoặc có quan hệ giữa nhiều loại dữ liệu. Trực quan hóa thường xuất hiện sau khi dữ liệu đã được chuẩn bị đủ tốt để trình bày.

> [!TIP] Mẹo  
> Hãy bắt đầu bằng câu hỏi: “Tôi cần làm gì với dữ liệu?” Nếu cần tính nhanh vài cột, bảng tính là điểm khởi đầu hợp lý. Nếu cần truy vấn trên kho dữ liệu lớn, hãy cân nhắc SQL. Nếu cần cho người khác thấy xu hướng hoặc so sánh, hãy cân nhắc biểu đồ.

SQL có thể chọn, chèn, xóa và cập nhật dữ liệu. Những thao tác thay đổi dữ liệu cần được thực hiện cẩn thận theo quyền và quy trình của tổ chức. Trong nhiều nhiệm vụ phân tích, chỉ cần truy xuất dữ liệu để đọc và tổng hợp.

> [!WARNING] Cảnh báo  
> Một bảng tính gọn gàng vẫn có thể chứa dữ liệu thiếu, sai kiểu hoặc không nhất quán. Biểu đồ đẹp không khắc phục được vấn đề chất lượng dữ liệu; hãy kiểm tra cấu trúc và ý nghĩa dữ liệu trước khi diễn giải.

Quy mô không phải tiêu chí duy nhất. Bảng tính có thể cộng tác qua đám mây, còn quyền truy cập cơ sở dữ liệu có thể được phân cấp. Bảng so sánh mô tả xu hướng chung; cách làm cụ thể phụ thuộc ứng dụng, cấu hình và quy tắc tổ chức. Điểm cốt lõi là bảng tính được truy cập qua ứng dụng; cơ sở dữ liệu thường được truy cập theo quy tắc qua DBMS và công cụ truy vấn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng muốn biết doanh thu theo tháng để quyết định cần quảng bá sản phẩm nào.

1. Nếu cửa hàng có bảng nhỏ gồm ngày bán, sản phẩm và doanh thu, mở bằng Excel hoặc Google Sheets để xem và sắp xếp nhanh.
2. Kiểm tra cấu trúc: mỗi cột có một ý nghĩa rõ, mỗi hàng là một giao dịch. Dữ liệu nhất quán giúp phép tính đáng tin hơn.
3. Dùng công thức hoặc hàm để tính tổng doanh thu theo sản phẩm hay tháng. Hàm dựng sẵn hữu ích khi cần lặp lại phép tính quen thuộc.
4. Nếu giao dịch nằm trong cơ sở dữ liệu lớn, dùng SQL để truy xuất các cột và khoảng thời gian phù hợp, thay vì xử lý thủ công toàn bộ dữ liệu.
5. Dùng biểu đồ cột để so sánh doanh thu giữa sản phẩm hoặc biểu đồ đường để thể hiện thay đổi theo tháng. Tableau hoặc Looker có thể hỗ trợ tạo trực quan và báo cáo.

Mỗi công cụ giải quyết một phần việc: bảng tính giúp thao tác trực tiếp, SQL truy vấn dữ liệu có cấu trúc, còn trực quan hóa giúp người ra quyết định nhận ra so sánh và xu hướng.

## 8. Thực hành

Một nhóm nhỏ ghi 40 đơn hàng trong bảng tính. Họ muốn tính doanh thu trung bình, tìm tổng của các đơn thỏa điều kiện, rồi trình bày sản phẩm bán chạy nhất trong cuộc họp. Hãy chọn công cụ và giải thích lựa chọn.

- [ ] Nêu công cụ phù hợp để lưu trữ, sắp xếp bảng đơn hàng.
- [ ] Phân biệt công thức với hàm trong cách tính trung bình.
- [ ] Nêu cách lấy tổng các giá trị đáp ứng quy tắc.
- [ ] Chọn hình thức trực quan phù hợp để so sánh sản phẩm.
- [ ] Cho biết khi nào nhóm có thể cần cơ sở dữ liệu và SQL.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bảng tính phù hợp với bảng nhỏ. Có thể viết công thức hoặc dùng hàm dựng sẵn để tính trung bình; dùng hàm tính tổng có điều kiện để cộng các đơn đáp ứng quy tắc. Biểu đồ cột phù hợp để so sánh sản phẩm. Nếu dữ liệu tăng lớn, cần quy tắc nhất quán hoặc nhiều người truy cập đồng thời, nhóm có thể lưu trong cơ sở dữ liệu và dùng SQL để truy xuất phần cần phân tích.

</details>

## 9. Những lỗi thường gặp

- **Nhầm công thức với hàm** — công thức là chỉ dẫn tính toán; hàm là lệnh dựng sẵn có thể dùng trong công thức.
- **Nhầm cơ sở dữ liệu với bảng tính lớn** — bảng tính thường là lưới hàng cột trong ứng dụng; cơ sở dữ liệu được quản lý theo cấu trúc, quy tắc và quan hệ.
- **Nhầm SQL với cơ sở dữ liệu** — cơ sở dữ liệu chứa dữ liệu; SQL là ngôn ngữ để truy vấn và thao tác dữ liệu đó.
- **Nhầm trực quan hóa với phân tích hoàn chỉnh** — biểu đồ giúp truyền đạt; vẫn cần câu hỏi phù hợp, dữ liệu có chất lượng và diễn giải cẩn thận.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích bảng tính là gì và kể tên hai giải pháp bảng tính phổ biến.
2. Hãy mô tả sự khác nhau giữa công thức và hàm bằng một phép tính bạn biết.
3. Hãy giải thích SQL liên hệ thế nào với cơ sở dữ liệu.
4. Hãy nêu lý do trực quan hóa giúp truyền đạt kết quả phân tích.

## 11. Câu hỏi ôn tập

### Câu 1

Một trang tính kỹ thuật số dùng để lưu trữ, tổ chức và sắp xếp dữ liệu được gọi là gì?

A. Cơ sở dữ liệu  
B. Báo cáo  
C. Bảng tính  
D. Ngôn ngữ truy vấn  

**Đáp án:** C. **Giải thích:** Bảng tính là trang tính kỹ thuật số để lưu trữ, tổ chức và sắp xếp dữ liệu; cơ sở dữ liệu và ngôn ngữ truy vấn là khái niệm khác, còn báo cáo thường trình bày kết quả.

### Câu 2

Điểm khác nhau cơ bản giữa công thức và hàm trong bảng tính là gì?

A. Công thức là hướng dẫn tính toán; hàm là lệnh có sẵn.  
B. Công thức chỉ dùng để cộng; hàm chỉ dùng để chia.  
C. Công thức là lệnh có sẵn; hàm do người dùng viết từ đầu.  
D. Công thức dùng cho số; hàm chỉ dùng cho văn bản.  

**Đáp án:** A. **Giải thích:** Công thức mô tả phép tính; hàm là lệnh được định nghĩa sẵn. Các lựa chọn còn lại giới hạn sai công dụng hoặc đảo ngược định nghĩa.

### Câu 3

SQL là viết tắt của cụm từ nào?

A. Software Quotient Listing  
B. Structured Query Language  
C. Systematic Quality Level  
D. Searchable Question Lingo  

**Đáp án:** B. **Giải thích:** SQL là Structured Query Language, nghĩa là ngôn ngữ truy vấn có cấu trúc; các cụm còn lại không phải tên của SQL.

### Câu 4

Nhóm công cụ nào chủ yếu dùng để tạo biểu đồ, bản đồ hoặc đồ thị từ dữ liệu?

A. Cơ sở dữ liệu  
B. SQL  
C. Bảng tính  
D. Trực quan hóa dữ liệu  

**Đáp án:** D. **Giải thích:** Công cụ trực quan hóa tạo hình ảnh để trình bày thông tin. Cơ sở dữ liệu lưu trữ, SQL truy vấn, còn bảng tính có thể tạo biểu đồ nhưng không phải tên nhóm công cụ được hỏi.

### Câu 5

Những phát biểu nào mô tả đúng SQL? (chọn nhiều)

A. Có thể dùng để chọn dữ liệu từ cơ sở dữ liệu.  
B. Là phần mềm bảng tính của Microsoft.  
C. Có thể dùng để chèn, xóa hoặc cập nhật dữ liệu.  
D. Là tên gọi khác của biểu đồ dữ liệu.  

**Đáp án:** A, C. **Giải thích:** SQL là ngôn ngữ truy vấn, hỗ trợ truy xuất và thao tác như chèn, xóa, cập nhật. Excel là phần mềm bảng tính; biểu đồ là một hình thức trực quan hóa.

### Câu 6

Cơ sở dữ liệu thường có thể hỗ trợ nhiều người dùng truy cập cùng lúc theo quyền được cấp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cơ sở dữ liệu được quản lý bởi DBMS và có thể hỗ trợ nhiều người dùng đồng thời. Quyền cụ thể tùy thuộc cấu hình và quy tắc tổ chức.

### Câu 7

Một nhóm phân tích nên cân nhắc yếu tố nào khi chọn giữa bảng tính và cơ sở dữ liệu? Trả lời ngắn bằng một đến ba câu.

**Đáp án:** Hãy cân nhắc quy mô dữ liệu, cách tổ chức, nhu cầu nhập liệu nhất quán và số người cần truy cập. Bảng tính thuận tiện với lượng dữ liệu giới hạn và thao tác trực tiếp; cơ sở dữ liệu phù hợp hơn với lượng dữ liệu lớn và nhu cầu quản lý theo quy tắc.

## 12. Tóm tắt kiến thức

- Bảng tính lưu trữ, tổ chức, sắp xếp và tính toán trên dữ liệu dạng hàng cột; Excel và Google Sheets là hai giải pháp phổ biến.
- Công thức là hướng dẫn tính toán; hàm là lệnh dựng sẵn để thực hiện nhiệm vụ.
- Cơ sở dữ liệu lưu trữ dữ liệu có tổ chức; SQL truy xuất và thao tác dữ liệu đó.
- Bảng tính và cơ sở dữ liệu khác nhau về cách truy cập, tổ chức, quy mô, nhập liệu, cộng tác và kiểm soát.
- Trực quan hóa biến thông tin thành hình ảnh để người xem dễ hiểu và tiếp nhận kết quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./05-on-tap-module-2.md) để củng cố các khái niệm trước khi chuyển sang bộ công cụ cụ thể.
