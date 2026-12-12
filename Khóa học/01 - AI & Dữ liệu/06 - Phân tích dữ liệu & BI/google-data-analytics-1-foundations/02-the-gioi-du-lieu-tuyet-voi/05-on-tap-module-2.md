---
id: "gda-foundations--17"
title: "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
description: "Hệ thống hóa vòng đời dữ liệu, quy trình phân tích và công cụ để người học tự kiểm tra khả năng phân biệt và vận dụng các khái niệm."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "vong-doi-du-lieu", "on-tap"]
objectives:
  - "Giải thích các giai đoạn chính của vòng đời dữ liệu và quy trình phân tích dữ liệu."
  - "Phân biệt thuật ngữ về cơ sở dữ liệu, bảng tính và SQL."
  - "Vận dụng khái niệm để xác định giai đoạn hoặc bước phù hợp trong tình huống."
  - "Đánh giá lợi ích của trực quan hóa và chọn cách xử lý dữ liệu phù hợp."
prerequisites:
  - "Hộp công cụ: bảng tính, cơ sở dữ liệu với SQL và trực quan hóa"
assessment: true
---

# Ôn tập Module 2: thuật ngữ và đề kiểm tra
> [!SUMMARY] Tóm tắt nhanh
> Module này nối cách dữ liệu được quản lý trong suốt vòng đời với cách nhà phân tích biến dữ liệu thành hành động. Ôn lại các điểm phân biệt dưới đây giúp bạn chọn đúng việc cần làm trong từng tình huống.

## 1. Tổng quan

Module 2 giới thiệu hai chuỗi công việc có liên quan nhưng không đồng nhất. Vòng đời dữ liệu mô tả các giai đoạn dữ liệu trải qua, từ lập kế hoạch và thu thập đến quản lý, phân tích, lưu trữ lâu dài hoặc hủy. Quy trình phân tích dữ liệu tập trung vào cách nhóm phân tích giải quyết câu hỏi: hỏi, chuẩn bị, xử lý, phân tích, chia sẻ và hành động.

Module cũng giới thiệu hộp công cụ: bảng tính để tổ chức và tính toán trên dữ liệu, cơ sở dữ liệu để lưu trữ và truy vấn dữ liệu, SQL để giao tiếp với cơ sở dữ liệu, và trực quan hóa để truyền đạt mẫu hình. Bài ôn này gom thuật ngữ, chỉ ra các cặp dễ nhầm và cho bạn một đề tự kiểm tra. Khi làm câu hỏi tình huống, hãy xác định việc đang diễn ra chứ đừng chỉ dựa vào danh từ trong đề.

## 2. Mục tiêu học tập

- [ ] Giải thích được mục đích của các giai đoạn vòng đời dữ liệu và các bước phân tích dữ liệu.
- [ ] So sánh được công thức với hàm, cơ sở dữ liệu với truy vấn, và giai đoạn với bước.
- [ ] Vận dụng dấu hiệu trong tình huống để chọn giai đoạn hoặc bước thích hợp.
- [ ] Nêu được lợi ích của trực quan hóa và vai trò của các bên liên quan.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại các nội dung theo thứ tự sau:

- [Các giai đoạn của vòng đời dữ liệu](./01-cac-giai-doan-cua-vong-doi-du-lieu.md)
- [Vòng đời dữ liệu trong thực tế và nguyên tắc quản lý dữ liệu](./02-vong-doi-du-lieu-trong-thuc-te-va-nguyen-tac-quan-ly.md)
- [Quy trình phân tích dữ liệu: từ Ask đến Act](./03-quy-trinh-phan-tich-du-lieu-tu-ask-den-act.md)
- [Hộp công cụ: bảng tính, cơ sở dữ liệu với SQL và trực quan hóa](./04-hop-cong-cu-bang-tinh-co-so-du-lieu-va-truc-quan-hoa.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
 A["Lập kế hoạch (Plan)"] --> B["Thu thập (Capture)"]
 B --> C["Quản lý (Manage)"]
 C --> D["Phân tích (Analyze)"]
 D --> E["Lưu trữ (Archive) hoặc hủy (Destroy)"]
 F["Hỏi (Ask)"] --> G["Chuẩn bị (Prepare)"]
 G --> H["Xử lý (Process)"]
 H --> I["Phân tích (Analyze)"]
 I --> J["Chia sẻ (Share) và hành động (Act)"]
```

Vòng đời cho biết cách tổ chức dữ liệu từ lúc xác định nhu cầu đến lúc dữ liệu không còn cần dùng. Quy trình phân tích bắt đầu từ câu hỏi kinh doanh và kết thúc ở hành động dựa trên kết quả. Hai sơ đồ đều có bước hoặc giai đoạn mang tên Analyze, nhưng chúng mô tả hai góc nhìn khác nhau. Công cụ như bảng tính, cơ sở dữ liệu và ngôn ngữ truy vấn hỗ trợ công việc ở nhiều điểm, chứ không thay thế quy trình. Trực quan hóa thường giúp chia sẻ kết quả rõ ràng hơn với cả người không chuyên kỹ thuật.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Database** (cơ sở dữ liệu) | *“A collection of data stored in a computer system.”* — Tập hợp dữ liệu được lưu trong hệ thống máy tính. | Hồ sơ đơn hàng được lưu để có thể truy vấn. |
| **Formula** (công thức) | *“A set of instructions used to perform a calculation using the data in a spreadsheet.”* — Tập chỉ dẫn dùng dữ liệu trong bảng tính để thực hiện phép tính. | `=A2*B2` tính thành tiền từ số lượng và đơn giá. |
| **Function** (hàm) | *“A preset command that automatically performs a specified process or task using the data in a spreadsheet.”* — Lệnh được định nghĩa sẵn để tự động thực hiện một tác vụ với dữ liệu bảng tính. | `=SUM(B2:B8)` cộng một dải ô. |
| **Query** (truy vấn) | *“A request for data or information from a database.”* — Yêu cầu lấy dữ liệu hoặc thông tin từ cơ sở dữ liệu. | Yêu cầu danh sách đơn hàng trong một khoảng thời gian. |
| **Query Language** (ngôn ngữ truy vấn) | *“A computer programming language used to communicate with a database.”* — Ngôn ngữ lập trình dùng để giao tiếp với cơ sở dữ liệu. | Viết lệnh để lấy các hàng đáp ứng điều kiện. |
| **Stakeholders** (các bên liên quan) | *“People who invest time and resources into a project and are interested in its outcome.”* — Những người dành thời gian hoặc nguồn lực cho dự án và quan tâm đến kết quả. | Nhóm lãnh đạo cần báo cáo để quyết định. |
| **Structured Query Language (SQL)** (Ngôn ngữ truy vấn có cấu trúc) | *“A computer programming language used to communicate with a database.”* — Ngôn ngữ lập trình dùng để giao tiếp với cơ sở dữ liệu; SQL là một ngôn ngữ truy vấn. | Dùng SQL để chọn dữ liệu từ một bảng. |
| **Spreadsheet** (bảng tính) | *“A digital worksheet.”* — Một trang tính điện tử gồm các ô được sắp xếp thành hàng và cột. | Bảng theo dõi lượt sửa chữa theo sản phẩm. |

## 6. Ví dụ minh họa

**Tình huống 1: xác định việc thuộc giai đoạn quản lý.** Giả sử một nhóm đang quyết định ai được quyền truy cập dữ liệu khách hàng, chọn nơi lưu trữ an toàn và quy định cách bảo quản dữ liệu. Đây là **Manage** (quản lý), vì trọng tâm là chăm sóc, bảo vệ và lưu giữ dữ liệu. Dùng dữ liệu để giải quyết vấn đề thuộc công việc phân tích; đó không phải dấu hiệu chính của Manage.

**Tình huống 2: phân biệt lưu trữ với hủy.** Giả sử dữ liệu cũ chưa còn hữu ích cho hoạt động hằng ngày nhưng có thể cần đối chiếu về sau. Lưu trữ (**Archive**) giữ dữ liệu để có thể tham khảo lại; hủy (**Destroy**) loại bỏ dữ liệu không còn cần thiết theo quy trình phù hợp. Phần mềm xóa dữ liệu có thể hỗ trợ hủy dữ liệu trên ổ cứng. Vì vậy, phát biểu rằng Destroy giúp truy cập lại dữ liệu là ngược ý nghĩa.

**Tình huống 3: chọn giữa Plan và Manage.** Giả sử lãnh đạo công ty ở Ai Cập muốn bảo đảm nguồn cung được lấy tại địa phương và giao nhóm dữ liệu điều tra hiệu quả của nhà cung cấp địa phương. Mục tiêu và câu hỏi được xác định trước khi bắt đầu thu thập hoặc phân tích, nên tình huống mô tả **Plan** (lập kế hoạch) trong vòng đời dữ liệu. Từ “hiệu quả” không có nghĩa là nhóm đã ở giai đoạn Analyze: họ mới được giao nhiệm vụ điều tra.

## 7. Những lỗi thường gặp

- **Vòng đời dữ liệu** và **quy trình phân tích dữ liệu**: vòng đời nói về việc quản lý dữ liệu qua thời gian; quy trình phân tích nói về các bước trả lời câu hỏi bằng dữ liệu.
- **Archive** và **Destroy**: Archive giữ dữ liệu để tham khảo lại; Destroy loại bỏ dữ liệu. Không đồng nhất việc lưu trữ với khả năng xóa.
- **Formula** và **Function**: Formula là tập chỉ dẫn cho phép tính; Function là lệnh có sẵn để tự động làm một tác vụ. Một công thức có thể sử dụng hàm.
- **Query** và **Query Language**: Query là yêu cầu dữ liệu; Query Language là ngôn ngữ dùng để gửi yêu cầu đó. SQL là một ngôn ngữ truy vấn.
- **Prepare** và **Process**: Prepare thu thập và tổ chức dữ liệu để sẵn sàng phân tích; Process làm sạch, sửa lỗi và chuyển đổi dữ liệu.
- **Process** và **Analyze**: sửa lỗi và biến đổi dữ liệu là xử lý; tìm xu hướng hoặc rút ra kết quả từ dữ liệu là phân tích.
- **Trực quan hóa** không chỉ là biểu đồ đẹp. Nhãn và mô tả giúp người xem hiểu đúng; bản đồ có thể giúp nhận diện mẫu hình, và cách trình bày tốt giúp chia sẻ dữ liệu phức tạp với người không chuyên.

## 8. Câu hỏi ôn tập

### Câu 1

Những hoạt động nào thuộc giai đoạn Manage của vòng đời dữ liệu? (chọn nhiều)

A. Dùng dữ liệu để giải quyết vấn đề  
B. Chọn công cụ để giữ dữ liệu an toàn  
C. Suy nghĩ về cách chăm sóc dữ liệu  
D. Quyết định nơi lưu dữ liệu  

**Đáp án:** B, C, D. **Giải thích:** Manage bao gồm bảo vệ, chăm sóc và xác định cách lưu dữ liệu. Dùng dữ liệu giải quyết vấn đề là sử dụng dữ liệu trong phân tích hoặc ra quyết định, không phải hoạt động quản lý vòng đời được hỏi ở đây.

### Câu 2

Tính năng bảng tính nào sử dụng một tập chỉ dẫn để thực hiện phép tính như nhân hoặc chia?

A. Hàm (Function)  
B. Định dạng (Format)  
C. Công thức (Formula)  
D. Bộ lọc (Filter)  

**Đáp án:** C. **Giải thích:** Công thức là tập chỉ dẫn thực hiện phép tính với dữ liệu trong bảng tính. Hàm là lệnh cài sẵn; định dạng thay đổi cách hiển thị và bộ lọc chọn các hàng phù hợp.

### Câu 3

Những phát biểu nào mô tả đúng các giai đoạn Archive và Destroy của vòng đời dữ liệu? (chọn nhiều)

A. Có thể dùng phần mềm xóa dữ liệu để hủy dữ liệu trên ổ cứng.  
B. Dữ liệu có thể được lưu trữ ngay cả khi có khả năng cần lại trong tương lai.  
C. Dữ liệu không còn phù hợp với mục tiêu kinh doanh thường được lưu trữ.  
D. Giai đoạn Destroy bảo đảm dữ liệu có thể được truy cập lại khi cần.  

**Đáp án:** A, B, C. **Giải thích:** Phần mềm xóa có thể hỗ trợ Destroy; Archive phù hợp với dữ liệu có thể cần tham khảo lại, kể cả khi không còn phục vụ mục tiêu hiện tại. Destroy nhằm loại bỏ dữ liệu, nên D mô tả sai.

### Câu 4

Những việc nào có thể diễn ra trong bước Ask của quy trình phân tích dữ liệu? (chọn nhiều)

A. Xác định có vấn đề nào cần được khắc phục hay không  
B. Dùng phương pháp Five Whys để truy tìm nguyên nhân  
C. Bảo trì cơ sở dữ liệu đúng cách  
D. Trao đổi với các bên liên quan  

**Đáp án:** A, B, D. **Giải thích:** Ask làm rõ vấn đề, câu hỏi và nhu cầu của các bên liên quan; Five Whys có thể giúp làm rõ nguyên nhân. Bảo trì cơ sở dữ liệu là công việc quản lý dữ liệu, không phải trọng tâm của Ask.

### Câu 5

Điền vào chỗ trống: Trong bước Prepare của quy trình phân tích dữ liệu, dữ liệu được thu thập và _____ để phân tích.

A. lưu trữ  
B. trình bày  
C. sửa đổi  
D. diễn giải  

**Đáp án:** A. **Giải thích:** Trong Prepare, dữ liệu được thu thập và lưu trữ để chuẩn bị cho phân tích. Trình bày kết quả thuộc Share; diễn giải kết quả thuộc Analyze; sửa đổi dữ liệu thường gắn với Process.

### Câu 6

Lãnh đạo một công ty ở Ai Cập muốn bảo đảm mọi nguồn cung đều đến từ địa phương và giao nhóm dữ liệu điều tra hiệu quả của nhà cung cấp địa phương. Tình huống này mô tả giai đoạn nào của vòng đời dữ liệu?

A. Analyze (phân tích)  
B. Plan (lập kế hoạch)  
C. Manage (quản lý)  
D. Destroy (hủy)  

**Đáp án:** B. **Giải thích:** Lãnh đạo đang xác định mục tiêu kinh doanh và yêu cầu một cuộc điều tra. Đó là lập kế hoạch cho công việc với dữ liệu; tình huống chưa nói nhóm đã thu thập hay phân tích dữ liệu.

### Câu 7

Nhà phân tích tại một cửa hàng thiết bị gia dụng sửa lỗi và chuyển đổi dữ liệu sửa chữa sản phẩm để tìm hiểu xu hướng sửa chữa. Bước nào của quy trình phân tích dữ liệu đang được mô tả?

A. Ask (hỏi)  
B. Analyze (phân tích)  
C. Share (chia sẻ)  
D. Process (xử lý)  

**Đáp án:** D. **Giải thích:** Sửa lỗi và chuyển đổi là xử lý dữ liệu để dữ liệu dùng được. Tìm xu hướng sẽ diễn ra trong Analyze sau khi dữ liệu được xử lý.

### Câu 8

Điền vào chỗ trống: Trong bước _____, chuyên gia phân tích dữ liệu dùng các công cụ như ngôn ngữ truy vấn để hỗ trợ quyết định dựa trên thông tin.

A. Act (hành động)  
B. Process (xử lý)  
C. Share (chia sẻ)  
D. Analyze (phân tích)  

**Đáp án:** D. **Giải thích:** Analyze là bước khảo sát dữ liệu để tìm câu trả lời và thông tin hữu ích; ngôn ngữ truy vấn là một công cụ có thể hỗ trợ việc đó. Share truyền đạt kết quả, còn Act dùng kết quả để hành động.

### Câu 9

Đâu là những lợi ích quan trọng của trực quan hóa dữ liệu? (chọn nhiều)

A. Bản đồ giúp nhận diện mẫu hình trong dữ liệu.  
B. Trực quan hóa giúp rút ra thông tin nhanh hơn.  
C. Trực quan hóa không cần nhãn hay mô tả.  
D. Dữ liệu phức tạp có thể được chia sẻ hiệu quả hơn với người không chuyên kỹ thuật.  

**Đáp án:** A, B, D. **Giải thích:** Bản đồ có thể làm rõ mẫu hình không gian, và cách biểu diễn phù hợp giúp người xem nắm thông tin nhanh hơn hoặc chia sẻ dữ liệu phức tạp dễ hơn. Nhãn và mô tả thường cần thiết để tránh hiểu sai, nên C không đúng.

### Câu 10

Điền vào chỗ trống: Một hệ thống đại học tập hợp dữ liệu học tập lịch sử từ cơ sở dữ liệu bên ngoài và hồ sơ đơn ứng tuyển nội bộ. Việc này diễn ra trong giai đoạn _____ của vòng đời dữ liệu.

A. Plan (lập kế hoạch)  
B. Manage (quản lý)  
C. Analyze (phân tích)  
D. Capture (thu thập)  

**Đáp án:** D. **Giải thích:** Tình huống mô tả việc lấy và tập hợp dữ liệu từ các nguồn khác nhau, thuộc Capture. Plan xác định nhu cầu và cách tiếp cận; Analyze sử dụng dữ liệu để tìm câu trả lời.

### Câu 11

Đúng hay sai: Một truy vấn là yêu cầu dữ liệu hoặc thông tin từ cơ sở dữ liệu; SQL là ngôn ngữ có thể dùng để gửi yêu cầu đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Query là yêu cầu lấy dữ liệu hoặc thông tin. SQL là một ngôn ngữ lập trình dùng để giao tiếp với cơ sở dữ liệu và thực hiện truy vấn.

### Câu 12

Trả lời ngắn: Ai được xem là bên liên quan (stakeholder) trong một dự án phân tích dữ liệu?

**Đáp án:** Đó là người dành thời gian hoặc nguồn lực cho dự án và quan tâm đến kết quả của dự án. Ví dụ, nhóm lãnh đạo có thể cần kết quả để đưa ra quyết định.

## 9. Tóm tắt kiến thức

- Vòng đời dữ liệu mô tả cách dữ liệu được lập kế hoạch, thu thập, quản lý, phân tích, lưu trữ hoặc hủy.
- Quy trình phân tích đi từ Ask đến Act, qua chuẩn bị, xử lý, phân tích và chia sẻ.
- Prepare tập hợp, lưu trữ và chuẩn bị dữ liệu; Process sửa lỗi và chuyển đổi dữ liệu.
- Archive giữ dữ liệu để có thể tham khảo về sau; Destroy loại bỏ dữ liệu không còn cần dùng.
- Formula là tập chỉ dẫn tính toán; Function là lệnh có sẵn. Query là yêu cầu, còn SQL là một ngôn ngữ truy vấn.
- Trực quan hóa có thể giúp thấy mẫu hình, rút ra thông tin nhanh và truyền đạt dữ liệu phức tạp; nhãn giúp người xem diễn giải đúng.

## 10. Bài học tiếp theo

Tiếp theo, bạn sẽ học cách làm việc trực tiếp với các ô, hàng, cột và phép tính trong [Cơ bản về bảng tính](../03-thiet-lap-hop-cong-cu-phan-tich-du-lieu/01-co-ban-ve-bang-tinh.md).
