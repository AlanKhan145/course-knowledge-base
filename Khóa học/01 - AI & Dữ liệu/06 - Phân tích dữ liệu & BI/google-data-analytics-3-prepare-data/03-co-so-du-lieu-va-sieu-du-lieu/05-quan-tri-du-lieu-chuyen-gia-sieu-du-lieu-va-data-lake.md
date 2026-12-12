---
id: "gda-prepare--23"
title: "Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake"
description: "Giải thích cách quản trị và siêu dữ liệu giúp tổ chức tìm, đánh giá, kết nối và sử dụng dữ liệu trong nhiều hệ thống."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "quan-tri-du-lieu", "metadata"]
objectives:
  - "Giải thích chức năng của siêu dữ liệu và vai trò của siêu dữ liệu trong khám phá dữ liệu."
  - "Mô tả quản trị dữ liệu và các trách nhiệm của chuyên gia siêu dữ liệu."
  - "Phân biệt các hệ thống lưu trữ và giải thích vai trò của data lake."
  - "Vận dụng siêu dữ liệu để đánh giá và chuẩn hóa dữ liệu từ nhiều nguồn."
prerequisites:
  - "Lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu"
assessment: true
---

# Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake

> [!SUMMARY] Tóm tắt nhanh
> Khi dữ liệu nằm rải rác trong nhiều hệ thống, tổ chức có thể không biết mình có gì, khó tìm hoặc thiếu tin tưởng vào dữ liệu. Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake phối hợp để dữ liệu được mô tả, quản lý và kết nối có trách nhiệm.

## 1. Tổng quan

Các tổ chức thường lưu dữ liệu trong nhiều hệ thống, từ máy chủ truyền thống đến dịch vụ đám mây và dữ liệu do đối tác cung cấp. Mỗi hệ thống có quy tắc, cấu trúc và yêu cầu riêng, khiến việc tìm và kết hợp dữ liệu trở nên khó khăn. Siêu dữ liệu cung cấp thông tin chuẩn hóa về dữ liệu và cách dữ liệu liên hệ với nhau. Bài này nối tiếp [Lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu](./04-loi-ich-sieu-du-lieu-va-kho-luu-tru.md), đồng thời chuẩn bị cho việc nhận diện nguồn dữ liệu ở bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích chức năng của siêu dữ liệu và vai trò của siêu dữ liệu trong khám phá dữ liệu.
- [ ] Mô tả quản trị dữ liệu và các trách nhiệm của chuyên gia siêu dữ liệu.
- [ ] Phân biệt các hệ thống lưu trữ và giải thích vai trò của data lake.
- [ ] Vận dụng siêu dữ liệu để đánh giá và chuẩn hóa dữ liệu từ nhiều nguồn.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ các lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu trong [Lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu](./04-loi-ich-sieu-du-lieu-va-kho-luu-tru.md). Siêu dữ liệu mô tả dữ liệu; chẳng hạn, tên trường, ý nghĩa của cột, định dạng hoặc nguồn tạo ra tập dữ liệu. Một kho lưu trữ siêu dữ liệu tập trung giúp tìm những mô tả đó ở một nơi.

## 4. Thử đoán trước

1. Vì sao một công ty có nhiều dữ liệu vẫn có thể không sử dụng được dữ liệu đó?
2. Khi hợp nhất dữ liệu của công ty với dữ liệu của đối tác, có nên ghi đè siêu dữ liệu của đối tác?
3. Data lake giải quyết vấn đề gì, và siêu dữ liệu giúp ích ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao dữ liệu khó sử dụng

Một tổ chức có thể không khai thác dữ liệu của mình vì ba lý do: không biết mình có dữ liệu gì, không tìm thấy dữ liệu, hoặc không tin dữ liệu. Ở công ty lớn, dữ liệu thường trải qua nhiều quy trình và hệ thống. Kết hợp dữ liệu từ những nơi đó khó vì cách tổ chức và quy tắc không giống nhau.

Ví dụ, hệ thống bán hàng có thể lưu ngày theo định dạng này, còn hệ thống kho dùng định dạng khác. Nếu không biết định nghĩa trường và cách liên kết hàng dữ liệu, việc ghép dữ liệu dễ tạo kết quả sai.

### 5.2. Hệ thống lưu trữ và thông tin tập trung

Một công ty có thể bắt đầu với hệ thống lưu trữ truyền thống, sau đó mở rộng sang lưu trữ đám mây khi lượng dữ liệu tăng. Công ty cũng có thể sử dụng dữ liệu từ tổ chức đối tác thứ hai hoặc thứ ba. Mỗi hệ thống có cách lưu, tiêu chuẩn và yêu cầu riêng.

Siêu dữ liệu (**metadata**, siêu dữ liệu) có thể được lưu ở một vị trí trung tâm để cung cấp mô tả chuẩn hóa: tập dữ liệu ở hệ thống nào, vị trí cụ thể của nó và dữ liệu kết nối với nhau như thế nào. Đây là lớp thông tin giúp người dùng định hướng giữa các nguồn, chứ không nhất thiết là nơi lưu mọi dữ liệu gốc.

### 5.3. Quản trị dữ liệu

**Data governance** (quản trị dữ liệu) là quy trình quản lý chính thức các tài sản dữ liệu của tổ chức. Quy trình này tạo khả năng kiểm soát tốt hơn đối với dữ liệu và cách dữ liệu được sử dụng.

Quản trị dữ liệu hỗ trợ giải quyết các vấn đề về bảo mật và quyền riêng tư, tính toàn vẹn và khả năng sử dụng, cũng như luồng dữ liệu đi vào, đi ra và di chuyển nội bộ. Nó bao gồm tiêu chuẩn thuật ngữ và quy trình, đồng thời xác định vai trò và trách nhiệm của những người làm việc với siêu dữ liệu. Vì vậy, quản trị không chỉ là lập một bảng quy ước; tổ chức cần người chịu trách nhiệm duy trì và áp dụng quy ước đó.

### 5.4. Chuyên gia siêu dữ liệu

**Metadata specialist** (chuyên gia siêu dữ liệu) tổ chức và duy trì dữ liệu của công ty, hướng đến chất lượng cao và khả năng sử dụng đáng tin cậy. Công việc có thể gồm tạo thông tin nhận dạng và phát hiện siêu dữ liệu cơ bản; mô tả các tập dữ liệu hoạt động cùng nhau ra sao; giải thích các loại tài nguyên dữ liệu; và thiết lập tiêu chuẩn cùng mô hình tổ chức dữ liệu.

Những nhiệm vụ này giúp người phân tích hiểu các hàng, cột biểu thị điều gì, dữ liệu đến từ đâu và có thể kết hợp với nguồn nào. Siêu dữ liệu là bản tóm tắt của một tập hợp thông tin phức tạp, giúp tiếp cận tập dữ liệu nhanh và dễ hiểu hơn.

### 5.5. Siêu dữ liệu trong khám phá và data lake

Khám phá dữ liệu là lúc người phân tích xác định tài nguyên nào có thể giúp giải quyết vấn đề và dữ liệu nào còn thiếu. Siêu dữ liệu hỗ trợ việc khám phá, giao tiếp giữa các nhóm và truy cập dữ liệu bằng mô tả rõ ràng.

**Data lake** (hồ dữ liệu) là tập hợp các nguồn dữ liệu cần cho phân tích được đưa về một nơi. Trong bối cảnh đó, siêu dữ liệu có thể giúp nhận ra nguồn nào chồng lấn, thông tin nào là độc nhất trong từng tập dữ liệu và cấu trúc cơ bản nào cần dùng cho dự án quan trọng.

| Thành phần | Vai trò chính | Câu hỏi được trả lời |
|---|---|---|
| Hệ thống lưu trữ | Lưu dữ liệu theo quy tắc riêng | Dữ liệu đang nằm ở đâu? |
| Siêu dữ liệu tập trung | Mô tả nguồn, cấu trúc và mối liên hệ | Dữ liệu này là gì và kết nối ra sao? |
| Quản trị dữ liệu | Đặt trách nhiệm, tiêu chuẩn và kiểm soát | Ai quản lý, dùng dữ liệu theo quy tắc nào? |
| Data lake | Tập hợp nguồn dữ liệu phục vụ phân tích tại một nơi | Có thể tiếp cận những nguồn nào cho phân tích? |

## 6. Giải thích chi tiết

Siêu dữ liệu có nhiều chức năng liên quan nhau. Nó tạo một nguồn thông tin chính xác duy nhất về tài sản dữ liệu; hỗ trợ tính nhất quán và đồng nhất; đồng thời giúp dữ liệu được mô tả chính xác, cụ thể, liên quan và kịp thời. Khi mô tả được quản lý tốt, người dùng dễ truy cập và sử dụng dữ liệu hơn, còn quy trình làm việc có thể được tiêu chuẩn hóa.

Trong môi trường nhiều hệ thống, “một nguồn thông tin duy nhất” nên hiểu là điểm tra cứu chuẩn cho thông tin mô tả, không nhất thiết là chỉ có một hệ thống lưu dữ liệu. Dữ liệu vẫn có thể phân tán; danh mục siêu dữ liệu giúp người dùng biết vị trí và cách diễn giải các tập dữ liệu khác nhau.

> [!TIP] Kiểm tra trước khi ghép
> Trước khi kết hợp hai tập dữ liệu, hãy xem định nghĩa trường, đơn vị đo, thời điểm cập nhật, nguồn gốc và quy tắc định danh. Các mô tả này giúp phát hiện khác biệt trước khi tạo bảng kết hợp.

Quản trị dữ liệu giúp duy trì độ tin cậy bằng cách xác định ai có trách nhiệm, dữ liệu được dùng ra sao và cách bảo vệ dữ liệu. Nó đặc biệt hữu ích khi dữ liệu có thông tin nhạy cảm, được chia sẻ với đối tác hoặc cần lưu chuyển giữa các bộ phận. Tuy nhiên, có quy trình quản trị không tự động làm dữ liệu chính xác: tổ chức vẫn cần kiểm tra chất lượng, cập nhật mô tả và xử lý lỗi.

> [!WARNING] Không ghi đè mô tả
> Khi nhận dữ liệu bên ngoài, không nên thay thế siêu dữ liệu của bên cung cấp bằng siêu dữ liệu nội bộ hoặc sửa mô tả nội bộ chỉ để bắt chước bên ngoài. Hãy giữ được ngữ cảnh của từng bên, đánh giá chất lượng và độ tin cậy, rồi dùng tiêu chuẩn đã thống nhất để chuẩn hóa các tập dữ liệu cần kết hợp.

Data lake giúp tập hợp nhiều nguồn để phân tích, nhưng việc đặt dữ liệu cùng một nơi không tự làm dữ liệu đồng nhất hoặc dễ tìm. Nếu thiếu siêu dữ liệu, người dùng vẫn có thể không biết tập nào phù hợp, trường nào tương đương, hoặc dữ liệu có chồng lấn hay không. Siêu dữ liệu biến một kho lớn thành các nguồn có thể hiểu và lựa chọn.

> [!NOTE] Tính độc nhất
> Một tập dữ liệu có thể chứa thông tin trùng với nguồn khác, nhưng cũng có trường hoặc góc nhìn riêng. Xác định cả phần chồng lấn lẫn phần độc nhất giúp chọn dữ liệu phù hợp và tránh bỏ qua thông tin có giá trị.

## 7. Ví dụ minh họa

Giả sử một tổ chức phi lợi nhuận quốc tế muốn ghép dữ liệu chương trình của mình với dữ liệu do một đối tác cung cấp.

1. **Định vị nguồn:** Tra cứu siêu dữ liệu tập trung để biết dữ liệu nội bộ và dữ liệu đối tác nằm ở đâu, ai quản lý chúng.
2. **Hiểu cấu trúc:** Đọc mô tả cột, định nghĩa, đơn vị và cách mỗi tập dữ liệu được tạo. Điều này tránh nhầm hai trường có tên giống nhau nhưng ý nghĩa khác.
3. **Đánh giá dữ liệu đối tác:** Dùng siêu dữ liệu để xem nguồn, thời điểm cập nhật, phạm vi và cách thu thập nhằm cân nhắc chất lượng, độ tin cậy và mức phù hợp.
4. **Tìm phần trùng và phần riêng:** Xác định hàng dữ liệu hoặc trường chồng lấn, rồi ghi nhận thông tin chỉ có ở một nguồn.
5. **Chuẩn hóa để kết hợp:** Áp dụng các định nghĩa và quy tắc chung cho những trường cần so sánh. Không xóa siêu dữ liệu của đối tác, cũng không sửa siêu dữ liệu nội bộ cho giống hình thức bên ngoài; giữ xuất xứ để người dùng hiểu ngữ cảnh.

Cách làm này hỗ trợ kết hợp nhất quán mà vẫn giữ dấu vết thông tin về từng nguồn.

## 8. Thực hành

Một công ty có hệ thống bán hàng truyền thống, kho dữ liệu trên đám mây và bảng dữ liệu do đối tác gửi. Hãy lập kế hoạch ngắn để giúp nhóm phân tích tìm và kết hợp dữ liệu cho dự án theo dõi hoạt động.

- [ ] Ghi ba thông tin siêu dữ liệu cần tra cứu cho mỗi tập dữ liệu.
- [ ] Nêu hai trách nhiệm thuộc quản trị dữ liệu.
- [ ] Mô tả cách nhận biết trường trùng lặp và thông tin độc nhất.
- [ ] Nêu cách đánh giá dữ liệu đối tác và chuẩn hóa trường cần kết hợp.
- [ ] Giải thích vì sao gom dữ liệu vào data lake chưa đủ để bảo đảm dữ liệu dễ dùng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch hợp lý là tra vị trí, người quản lý, định nghĩa trường, nguồn gốc và thời điểm cập nhật của từng tập. Quản trị dữ liệu cần quy định trách nhiệm truy cập, bảo vệ quyền riêng tư và duy trì chất lượng, tính toàn vẹn. So sánh định nghĩa và khóa nhận dạng để phát hiện phần chồng lấn; ghi lại các trường chỉ xuất hiện ở từng nguồn. Dùng siêu dữ liệu đánh giá nguồn và độ tin cậy của dữ liệu đối tác, sau đó áp dụng tiêu chuẩn chung cho trường cần so sánh mà vẫn giữ mô tả xuất xứ. Data lake tập hợp nguồn, còn siêu dữ liệu giúp tìm, hiểu và lựa chọn nguồn đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm siêu dữ liệu với dữ liệu gốc** — siêu dữ liệu mô tả dữ liệu, chẳng hạn ý nghĩa trường và nguồn; nó không thay thế các hàng dữ liệu phân tích.
- **Nhầm data lake với danh mục dữ liệu** — data lake tập hợp nguồn dữ liệu; siêu dữ liệu mô tả và giúp tìm các nguồn đó.
- **Nhầm quản trị dữ liệu với chuẩn hóa tên gọi** — quản trị còn quy định trách nhiệm, quyền riêng tư, bảo mật và cách quản lý tài sản dữ liệu.
- **Nhầm chuẩn hóa với ghi đè xuất xứ** — có thể áp dụng quy ước chung để kết hợp, đồng thời giữ thông tin về nguồn và ngữ cảnh ban đầu.

## 10. Giải thích bằng lời của bạn

1. Vì sao một công ty lớn có thể không biết hoặc không tin dữ liệu đang có?
2. Siêu dữ liệu tập trung giúp nối các hệ thống lưu trữ khác nhau như thế nào?
3. Chuyên gia siêu dữ liệu thực hiện những nhiệm vụ gì để giúp dữ liệu dễ dùng?
4. Vì sao data lake cần siêu dữ liệu khi tổ chức chuẩn bị phân tích nhiều nguồn?

## 11. Câu hỏi ôn tập

### Câu 1

Một công ty không dùng được dữ liệu dù có nhiều hệ thống lưu trữ. Nguyên nhân nào phù hợp nhất?

A. Công ty có quá nhiều cột trong mọi bảng.  
B. Công ty không biết dữ liệu nào tồn tại, khó tìm hoặc thiếu tin tưởng vào dữ liệu.  
C. Mọi dữ liệu đều được lưu tại một vị trí duy nhất.  
D. Siêu dữ liệu luôn làm dữ liệu mất tính nhất quán.  

**Đáp án:** B. **Giải thích:** Không biết có dữ liệu gì, không thể tìm thấy và không tin dữ liệu là các nguyên nhân phổ biến. A không nhất thiết đúng; C không phải vấn đề được mô tả; D sai vì siêu dữ liệu được dùng để hỗ trợ tính nhất quán.

### Câu 2

Vai trò phù hợp nhất của vị trí lưu siêu dữ liệu tập trung là gì?

A. Chứa bản sao duy nhất của mọi dữ liệu gốc.  
B. Xóa khác biệt giữa các hệ thống tự động.  
C. Mô tả tập dữ liệu ở đâu và chúng kết nối với nhau ra sao.  
D. Thay thế mọi quy trình quản lý dữ liệu.  

**Đáp án:** C. **Giải thích:** Siêu dữ liệu tập trung cung cấp mô tả chuẩn hóa về vị trí và mối liên hệ của dữ liệu. Nó không nhất thiết lưu mọi dữ liệu gốc; cũng không tự xóa khác biệt hay thay thế quản trị.

### Câu 3

Một tổ chức phi lợi nhuận quốc tế muốn hợp nhất dữ liệu bên thứ ba với dữ liệu của mình. Hành động nào nên thực hiện? (Chọn nhiều)

A. Thay thế siêu dữ liệu của dữ liệu đến bằng siêu dữ liệu của công ty.  
B. Dùng siêu dữ liệu để đánh giá chất lượng và độ tin cậy của dữ liệu bên thứ ba.  
C. Sửa siêu dữ liệu nội bộ để phản ánh sát hơn siêu dữ liệu đến.  
D. Dùng siêu dữ liệu để chuẩn hóa các tập dữ liệu cần kết hợp.  

**Đáp án:** B, D. **Giải thích:** Siêu dữ liệu hỗ trợ đánh giá nguồn bên ngoài và chuẩn hóa các tập dữ liệu. A và C làm mất hoặc bóp méo ngữ cảnh của một trong hai nguồn thay vì quản lý khác biệt có chủ đích.

### Câu 4

Data _____ là quy trình các chuyên gia dữ liệu dùng để bảo đảm quản lý chính thức tài sản dữ liệu của tổ chức.

A. thu thập (sourcing)  
B. tổ chức (organization)  
C. lưu trữ (storage)  
D. quản trị (governance)  

**Đáp án:** D. **Giải thích:** Quản trị dữ liệu là quy trình quản lý chính thức tài sản dữ liệu. Thu thập, tổ chức và lưu trữ có thể là hoạt động trong hệ sinh thái dữ liệu, nhưng không diễn đạt khái niệm này.

### Câu 5

Data lake có thể hữu ích vì lý do nào?

A. Tập hợp các nguồn dữ liệu cần cho phân tích vào một nơi.  
B. Bảo đảm mọi nguồn đều có cùng cấu trúc.  
C. Loại bỏ nhu cầu mô tả dữ liệu.  
D. Tự xác nhận độ tin cậy của mọi nguồn.  

**Đáp án:** A. **Giải thích:** Data lake tập hợp các nguồn cần cho phân tích. Việc tập hợp không tự đồng nhất cấu trúc, thay thế siêu dữ liệu hay xác nhận độ tin cậy.

### Câu 6

Chuyên gia siêu dữ liệu có thể mô tả cách các tập dữ liệu hoạt động cùng nhau và thiết lập tiêu chuẩn tổ chức dữ liệu. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là các nhiệm vụ của chuyên gia siêu dữ liệu, bên cạnh tạo thông tin nhận dạng, giải thích tài nguyên dữ liệu và duy trì tổ chức dữ liệu.

### Câu 7

Nêu hai cách siêu dữ liệu giúp ích trong quá trình khám phá một dự án phân tích.

**Đáp án:** Siêu dữ liệu giúp xác định tài nguyên hiện có và những gì còn thiếu để giải quyết vấn đề. Nó cũng cung cấp cách truy cập đơn giản, dễ hiểu và hỗ trợ giao tiếp về tập dữ liệu.

## 12. Tóm tắt kiến thức

- Dữ liệu phân tán qua nhiều quy trình, hệ thống và đối tác khiến tổ chức khó biết, tìm và tin dữ liệu.
- Siêu dữ liệu tập trung mô tả vị trí, cấu trúc và mối liên hệ của tập dữ liệu; nó hỗ trợ tính nhất quán và khả năng sử dụng.
- Quản trị dữ liệu là quy trình quản lý chính thức tài sản dữ liệu, gồm tiêu chuẩn, trách nhiệm, bảo mật, quyền riêng tư và tính toàn vẹn.
- Chuyên gia siêu dữ liệu tổ chức, duy trì và mô tả dữ liệu cũng như cách các nguồn phối hợp.
- Data lake tập hợp nguồn dữ liệu cho phân tích; siêu dữ liệu giúp nhận ra phần chồng lấn, phần độc nhất và cấu trúc cần thiết.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV](./06-du-lieu-noi-bo-du-lieu-ben-ngoai-va-tep-csv.md) để phân biệt nguồn dữ liệu và hiểu các dạng tệp thường dùng khi chuẩn bị dữ liệu.
