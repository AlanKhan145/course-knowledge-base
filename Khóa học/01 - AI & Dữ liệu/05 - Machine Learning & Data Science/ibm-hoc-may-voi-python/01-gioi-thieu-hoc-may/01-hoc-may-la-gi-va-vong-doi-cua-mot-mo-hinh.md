---
id: "ibm-ml--01"
title: "Học máy là gì và vòng đời của một mô hình"
description: "Giải thích học máy, phân biệt các cách học và kỹ thuật phổ biến, đồng thời vận dụng vòng đời mô hình vào một tình huống thực tế."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "ai", "vong-doi-mo-hinh", "du-lieu"]
objectives:
  - "Giải thích mối quan hệ giữa AI, học máy và học sâu bằng ví dụ."
  - "So sánh các kiểu học máy và nhận diện kỹ thuật phù hợp với đầu ra cần dự đoán."
  - "Liệt kê các bước chính trong vòng đời mô hình và vai trò của ETL."
  - "Vận dụng vòng đời lặp để đề xuất cách cải thiện một mô hình."
prerequisites:
  - "Khuyến nghị biết Python cơ bản cùng đại số và xác suất phổ thông"
assessment: true
---

# Học máy là gì và vòng đời của một mô hình
> [!SUMMARY] Tóm tắt nhanh
> Học máy giúp máy tính rút ra mẫu từ dữ liệu để dự đoán hoặc hỗ trợ quyết định. Bài này giới thiệu các dạng bài toán thường gặp và cách đưa một mô hình từ lúc xác định vấn đề đến triển khai, theo dõi và cải tiến.

## 1. Tổng quan
Máy tính có thể xử lý dữ liệu rất nhanh, nhưng để giải quyết vấn đề thực tế ta vẫn phải xác định rõ cần biết điều gì và dữ liệu nào có ích. **Artificial intelligence (AI)** (trí tuệ nhân tạo) là lĩnh vực rộng nhằm tạo ra hệ thống thực hiện những nhiệm vụ thường cần khả năng nhận thức của con người. **Machine learning (ML)** (học máy) là một nhánh của AI: thay vì viết sẵn mọi quy tắc, ta để thuật toán học quan hệ từ dữ liệu. Bài mở đầu này giúp bạn có bản đồ khái niệm trước khi học công cụ, hồi quy, các thuật toán có giám sát và không giám sát, rồi đánh giá mô hình ở những bài sau.

## 2. Mục tiêu học tập
- [ ] Giải thích mối quan hệ giữa AI, học máy và học sâu bằng ví dụ.
- [ ] So sánh các kiểu học máy và nhận diện kỹ thuật phù hợp với đầu ra cần dự đoán.
- [ ] Liệt kê các bước chính trong vòng đời mô hình và vai trò của ETL.
- [ ] Vận dụng vòng đời lặp để đề xuất cách cải thiện một mô hình.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết Python cơ bản cùng đại số và xác suất phổ thông, nhưng các khái niệm dưới đây được giải thích đủ để bạn học độc lập. Hai ý cần nhớ: dữ liệu là các quan sát được ghi lại; đặc trưng là thuộc tính dùng để mô tả mỗi quan sát, chẳng hạn kích thước hoặc màu sắc của một vật.

## 4. Thử đoán trước
1. Nếu muốn dự đoán giá nhà bằng một con số, đầu ra thuộc loại nào?
2. Một thuật toán có thể học để phân loại ảnh chó mèo mà không cần ta viết quy tắc nhận diện từng bộ phận không?
3. Sau khi mô hình được đưa vào ứng dụng, công việc đã kết thúc chưa?

## 5. Kiến thức cốt lõi

### 5.1. AI, học máy và học sâu
AI bao gồm nhiều hướng như thị giác máy tính, xử lý ngôn ngữ tự nhiên, AI sinh tạo, học máy và học sâu. **Deep learning (DL)** (học sâu) là một nhánh của học máy dùng mạng nơ-ron nhiều lớp. Trong nhiều bài toán, mạng có thể tự học biểu diễn đặc trưng hữu ích từ lượng dữ liệu lớn, phi cấu trúc và phức tạp như ảnh, âm thanh hoặc văn bản. Học máy truyền thống thường cần người phát triển quyết định cách biểu diễn dữ liệu và thực hiện **feature engineering** (kỹ thuật tạo, chọn hoặc biến đổi đặc trưng).

Có thể hình dung quan hệ bao hàm như sau: AI rộng hơn ML; ML rộng hơn DL. Không phải mọi hệ thống AI đều học máy, và không phải mọi mô hình học máy đều là học sâu.

### 5.2. Máy học từ dữ liệu như thế nào
**Model** (mô hình) là một cách biểu diễn quan hệ mà thuật toán tìm được trong dữ liệu. Khi huấn luyện, thuật toán điều chỉnh mô hình dựa trên các ví dụ để giảm sai lệch giữa dự đoán và điều mong muốn. Sau đó, mô hình nhận dữ liệu mới và tạo dự đoán hoặc hỗ trợ quyết định. “Không cần chỉ dẫn rõ ràng” không có nghĩa là con người không làm gì: con người vẫn chọn vấn đề, dữ liệu, cách đánh giá và giới hạn sử dụng. Mô hình cũng không tự hiểu như con người; nó khai thác mẫu theo cách thuật toán cho phép.

### 5.3. Các kiểu học máy
**Supervised learning** (học có giám sát) dùng dữ liệu có nhãn, tức mỗi ví dụ đã có câu trả lời mục tiêu. Mô hình học từ cặp đặc trưng và nhãn để dự đoán nhãn cho ví dụ mới. **Classification** (phân loại) dự đoán một lớp đã định, còn **regression** (hồi quy) dự đoán giá trị số liên tục.

**Unsupervised learning** (học không giám sát) làm việc với dữ liệu chưa có nhãn mục tiêu và tìm cấu trúc, chẳng hạn nhóm các quan sát tương đồng bằng **clustering** (phân cụm). **Semi-supervised learning** (học bán giám sát) kết hợp một phần nhỏ dữ liệu có nhãn với nhiều dữ liệu chưa nhãn; thuật toán có thể khai thác hoặc gán nhãn tạm để tiếp tục học. **Reinforcement learning** (học tăng cường) cho một tác nhân tương tác với môi trường, nhận phản hồi hoặc phần thưởng và học cách chọn hành động.

| Kiểu học | Dữ liệu hoặc phản hồi chính | Mục đích điển hình |
|---|---|---|
| Có giám sát | Ví dụ có nhãn | Dự đoán lớp hoặc giá trị |
| Không giám sát | Không có nhãn mục tiêu | Tìm nhóm hoặc cấu trúc |
| Bán giám sát | Ít nhãn, nhiều dữ liệu chưa nhãn | Tận dụng cả hai loại dữ liệu |
| Tăng cường | Phản hồi từ môi trường | Học chuỗi hành động phù hợp |

Việc chọn kiểu học phụ thuộc vào vấn đề, dạng dữ liệu, tài nguyên sẵn có và đầu ra mong muốn.

### 5.4. Một số kỹ thuật và đầu ra
Ngoài phân loại, hồi quy và phân cụm, học máy có thể dùng cho **anomaly detection** (phát hiện bất thường), như tìm giao dịch thẻ có dấu hiệu gian lận; **sequence mining** (khai phá chuỗi), như dự đoán sự kiện tiếp theo trong hành vi người dùng trên web; **dimensionality reduction** (giảm chiều dữ liệu), nhằm giảm số đặc trưng cần thiết; và **recommendation systems** (hệ thống gợi ý), nhằm đề xuất sách hoặc phim theo sở thích cá nhân. Đây là các mục tiêu hoặc họ kỹ thuật; cách triển khai cụ thể còn phụ thuộc dữ liệu và yêu cầu.

### 5.5. Vòng đời mô hình
**Machine learning model lifecycle** (vòng đời mô hình học máy) gồm các bước liên kết với nhau. **ETL (Extract, Transform, Load)** (trích xuất, biến đổi, nạp dữ liệu) là quy trình đưa dữ liệu từ nguồn vào nơi lưu trữ dùng chung: trích xuất từ hệ thống lưu trữ, dịch vụ web hoặc cảm biến; làm sạch, chuẩn hóa hay định dạng lại; rồi nạp vào kho dữ liệu hoặc hồ dữ liệu. ETL hỗ trợ luồng dữ liệu, còn chuẩn bị dữ liệu cho một bài toán cụ thể có thể tiếp tục ở bước sau.

```mermaid
flowchart LR
A["Xác định vấn đề"] --> B["Thu thập dữ liệu"]
B --> C["Chuẩn bị dữ liệu"]
C --> D["Phát triển và đánh giá"]
D --> E["Triển khai"]
E --> F["Giám sát và phản hồi"]
F --> B
F --> A
```

Các bước chính là xác định vấn đề; thu thập dữ liệu; chuẩn bị dữ liệu; phát triển và đánh giá mô hình; triển khai mô hình. Chúng không nhất thiết diễn ra một lần theo đường thẳng: hiệu suất kém hoặc lỗi có thể khiến nhóm quay lại thu thập dữ liệu, xem lại cách xác định mục tiêu, rồi chuẩn bị, huấn luyện, đánh giá và triển khai lại.

## 6. Giải thích chi tiết

### 6.1. Từ câu hỏi đến dữ liệu phù hợp
Xác định vấn đề nghĩa là mô tả tình huống, mục tiêu và đầu ra mong muốn. “Cải thiện dịch vụ” còn quá mơ hồ; “ước lượng khách hàng nào có khả năng rời dịch vụ để nhóm chăm sóc xem xét” cụ thể hơn. Tiếp đó cần thu thập dữ liệu từ cơ sở dữ liệu, tệp hoặc API, kiểm tra dữ liệu có đầy đủ, đáng tin cậy và đại diện cho những trường hợp sẽ gặp hay không. Dữ liệu thiếu nhóm người dùng quan trọng có thể khiến mô hình học một bức tranh lệch.

**Data preparation** (chuẩn bị dữ liệu) xử lý giá trị thiếu, nhiễu và sai định dạng; chuyển dữ liệu sang dạng thuật toán có thể dùng, chẳng hạn chuẩn hóa số đo hoặc mã hóa loại danh mục; đồng thời tích hợp dữ liệu từ nhiều nguồn và lưu nhất quán. **Training data** (dữ liệu huấn luyện) dùng để học; **test data** (dữ liệu kiểm tra) dùng để ước lượng khả năng dự đoán trên ví dụ chưa dùng trong huấn luyện. Có thể thêm **validation data** (dữ liệu xác thực) để so sánh lựa chọn trong quá trình phát triển.

### 6.2. Phát triển, đánh giá và triển khai
Ở bước phát triển, nhóm chọn và xây dựng mô hình phù hợp. Đánh giá cần dùng chỉ số gắn với mục tiêu: **accuracy** (độ chính xác) là tỷ lệ dự đoán đúng; **recall** (độ nhạy) cho biết mô hình tìm được bao nhiêu trường hợp dương tính thực tế; **specificity** (độ đặc hiệu) cho biết mô hình nhận ra bao nhiêu trường hợp âm tính; **F1-score** (điểm F1) kết hợp precision và recall bằng trung bình điều hòa. Không có một chỉ số tốt nhất cho mọi bài toán. Chẳng hạn bỏ sót bệnh có thể nghiêm trọng hơn báo động nhầm, nên cần cân nhắc độ nhạy cùng hậu quả của từng loại sai.

**Hyperparameter tuning** (tinh chỉnh siêu tham số) là thử các thiết lập do người phát triển chọn để tìm cấu hình phù hợp. Sau khi đánh giá, mô hình đủ đáp ứng yêu cầu có thể được đưa vào **production** (môi trường vận hành thực tế), kết nối với ứng dụng hoặc hệ thống sử dụng. Triển khai không xóa bỏ nhu cầu giám sát: cần theo dõi hiệu suất và thu thập phản hồi để biết khi nào dữ liệu hoặc hành vi thực tế thay đổi.

> [!TIP] Chọn đầu ra
> Hãy hỏi “mô hình cần trả lời bằng gì?” trước khi chọn kỹ thuật. Một nhãn như “rời dịch vụ/không rời” gợi ý phân loại; một con số như giá nhà gợi ý hồi quy; nhóm khách hàng chưa có nhãn gợi ý phân cụm.

> [!WARNING] Con người vẫn quyết định
> Mô hình chỉ cung cấp dự đoán theo dữ liệu và cách nó được xây dựng. Nếu hệ thống ngân hàng đề nghị từ chối khoản vay, nhân viên cần xem xét lý do và xử lý theo quy trình phù hợp; không nên mặc định mọi dự đoán là quyết định cuối cùng.

### 6.3. Vì sao vòng đời lặp
Mô hình triển khai có thể hoạt động kém, gặp lỗi, hoặc nhận dữ liệu mới khác với dữ liệu lúc huấn luyện. Khi đó, nhóm có thể cải thiện đầu vào, thu thập thêm dữ liệu, hoặc nhận ra mục tiêu ban đầu chưa đúng. Quy trình quay lại bước phù hợp rồi tiếp tục chuẩn bị, huấn luyện, đánh giá và triển khai. Một vòng đời tốt vì thế cần phản hồi từ vận hành, không chỉ một lần tạo mô hình.

## 7. Ví dụ minh họa
Giả sử một phòng xét nghiệm muốn hỗ trợ phân loại mẫu tế bào lành tính hay ác tính. Ác tính có thể lan rộng và xâm lấn mô xung quanh; phát hiện sớm có ý nghĩa quan trọng, nhưng mô hình chỉ hỗ trợ chuyên gia chứ không thay chẩn đoán lâm sàng.

1. **Xác định vấn đề:** đầu ra là một trong hai lớp: lành tính hoặc ác tính. Xác định rõ ai xem dự đoán và sai sót nào cần giảm.
2. **Thu thập dữ liệu:** tập hợp hồ sơ mẫu tế bào đã được đánh giá, với các đặc trưng như độ dày khối và độ đồng nhất kích thước tế bào. Ghi nhãn cần đáng tin cậy và dữ liệu cần đại diện cho trường hợp dự kiến.
3. **Chuẩn bị dữ liệu:** xử lý số đo thiếu hoặc sai định dạng, mã hóa nhãn và đưa đặc trưng về dạng phù hợp. Tách dữ liệu để huấn luyện và kiểm tra công bằng.
4. **Phát triển, đánh giá:** chọn mô hình phân loại, huấn luyện từ mẫu đã gắn nhãn, rồi đánh giá bằng các chỉ số thích hợp. Vì bỏ sót mẫu ác tính có thể gây hậu quả lớn, cần xem độ nhạy cùng các chỉ số khác, không chỉ tỷ lệ đúng chung.
5. **Triển khai, giám sát:** tích hợp dự đoán vào quy trình để chuyên gia xem xét. Thu thập phản hồi và kiểm tra hiệu suất; nếu phát hiện dữ liệu mới hoặc hoạt động kém, quay lại thu thập hoặc xác định lại vấn đề rồi lặp quy trình.

Tương tự, phân loại ảnh chó và mèo có thể học từ ảnh đã gắn nhãn. Trước đây người ta có thể cố viết quy tắc thủ công như xem có tai, đuôi, cánh hay bao nhiêu chân, nhưng các quy tắc đó khó bao quát nhiều góc chụp và hình dạng. Mô hình học máy tìm đặc trưng từ ảnh để suy ra lớp. Các ứng dụng khác gồm gợi ý sản phẩm hoặc nội dung như Amazon và Netflix, dự đoán khả năng vỡ nợ để hỗ trợ xét duyệt khoản vay, và dự đoán khách hàng viễn thông sắp rời dịch vụ. Trợ lý ảo, chatbot, đăng nhập bằng khuôn mặt và chơi cờ cũng là những ứng dụng thường gặp của AI và học máy.

## 8. Thực hành
Giả sử một ngân hàng muốn chia khách hàng thành các nhóm có hành vi tương tự để hiểu nhu cầu dịch vụ. Họ chưa có nhãn nhóm nào. Hãy viết vài dòng xác định kiểu học và phác thảo các bước từ mục tiêu đến cải tiến.

- [ ] Nêu đầu ra mong muốn và kiểu học phù hợp.
- [ ] Ghi cách kiểm tra dữ liệu thu thập có đáng tin cậy, đầy đủ và đại diện.
- [ ] Nêu ít nhất hai việc chuẩn bị dữ liệu.
- [ ] Giải thích vì sao cần đánh giá và theo dõi sau triển khai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Vì chưa có nhãn và mục tiêu là tìm nhóm khách hàng tương tự, có thể bắt đầu với học không giám sát và phân cụm. Trước hết mô tả mục tiêu nhóm phục vụ việc hiểu nhu cầu, sau đó thu thập dữ liệu thích hợp và kiểm tra tính đầy đủ, độ tin cậy, tính đại diện. Chuẩn bị dữ liệu bằng cách xử lý thiếu hoặc sai định dạng, mã hóa danh mục và chuẩn hóa số đo nếu cần. Sau khi xây dựng nhóm, đánh giá xem chúng có hữu ích cho mục tiêu nghiệp vụ hay không; triển khai kết quả vào quy trình phù hợp, theo dõi phản hồi và quay lại dữ liệu hoặc mục tiêu nếu kết quả không hữu ích.

</details>

## 9. Những lỗi thường gặp
- **Nhầm AI với học máy** — AI là phạm vi rộng; học máy chỉ là một nhánh, bên cạnh các hướng khác.
- **Nhầm phân loại với hồi quy** — phân loại trả về lớp đã định, còn hồi quy ước lượng giá trị số liên tục.
- **Nhầm phân cụm với phân loại** — phân cụm tìm nhóm khi chưa có nhãn mục tiêu; phân loại học từ ví dụ đã có lớp.
- **Nhầm triển khai với hoàn tất** — mô hình trong môi trường thực tế vẫn cần giám sát, nhận phản hồi và cải tiến.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. AI, học máy và học sâu liên hệ với nhau như thế nào?
2. Dữ liệu có nhãn khác dữ liệu chưa có nhãn ra sao?
3. Làm thế nào phân biệt phân loại, hồi quy và phân cụm qua đầu ra?
4. Vì sao vòng đời mô hình có thể quay lại bước xác định vấn đề hoặc thu thập dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1
Đâu là mô tả đúng về quan hệ giữa AI, học máy và học sâu?

A. AI là một nhánh con của học sâu, còn học máy chỉ dùng cho ảnh.  
B. Học sâu và học máy là hai tên gọi cho cùng một phạm vi.  
C. Học máy là một nhánh của AI, còn học sâu là một nhánh của học máy.  
D. AI chỉ gồm thị giác máy tính và không bao gồm học máy.  

**Đáp án:** C. **Giải thích:** Học máy nằm trong AI, và học sâu là một hướng thuộc học máy; các lựa chọn khác đảo hoặc thu hẹp sai quan hệ.

### Câu 2
Một nhóm muốn dự đoán giá bán của căn nhà bằng một con số. Loại bài toán nào phù hợp nhất?

A. Hồi quy, vì đầu ra là giá trị số liên tục.  
B. Phân cụm, vì mọi căn nhà đều có thể thuộc một nhóm.  
C. Phân loại, vì giá bán luôn là một trong hai nhãn cố định.  
D. Học tăng cường, vì người mua có thể phản hồi về giá.  

**Đáp án:** A. **Giải thích:** Hồi quy dự đoán giá trị liên tục; phân loại dự đoán lớp, còn phân cụm tìm nhóm chưa có nhãn.

### Câu 3
Một bộ dữ liệu gồm nhiều khách hàng nhưng không có nhãn nhóm; mục tiêu là tìm các nhóm có hành vi tương đồng. Cách tiếp cận nào hợp lý nhất?

A. Học có giám sát với hồi quy giá trị khách hàng.  
B. Học không giám sát bằng phân cụm.  
C. Học bán giám sát bằng cách bỏ toàn bộ dữ liệu chưa nhãn.  
D. Học tăng cường bằng cách gán phần thưởng cho từng nhóm trước.  

**Đáp án:** B. **Giải thích:** Phân cụm tìm cấu trúc nhóm trong dữ liệu chưa có nhãn mục tiêu.

### Câu 4
Trong quy trình ETL, bước Transform thường làm việc gì? (chọn nhiều)

A. Làm sạch dữ liệu và xử lý định dạng.  
B. Nạp dữ liệu đã xử lý vào kho tập trung.  
C. Trích xuất dữ liệu từ cảm biến hoặc dịch vụ.  
D. Chuẩn hóa hoặc biến đổi dữ liệu trước khi nạp.  

**Đáp án:** A, D. **Giải thích:** Transform là biến đổi, bao gồm làm sạch và chuẩn hóa; Load là nạp, Extract là trích xuất.

### Câu 5
Đúng hay sai: Sau khi mô hình được triển khai vào production, nhóm phát triển không cần theo dõi hiệu suất hoặc thu thập phản hồi nữa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình có thể gặp dữ liệu mới, lỗi hoặc suy giảm hiệu suất, nên cần giám sát và cải tiến.

### Câu 6
Trong một hệ thống phân loại mẫu tế bào, vì sao không nên chỉ xem accuracy khi đánh giá mô hình?

**Đáp án:** Vì tỷ lệ dự đoán đúng chung có thể che khuất việc mô hình bỏ sót nhiều mẫu ác tính. Cần xem thêm độ nhạy, độ đặc hiệu hoặc F1-score theo mục tiêu và hậu quả của từng loại sai.

### Câu 7
Hãy nêu các bước chính của vòng đời mô hình và giải thích một lý do có thể khiến nhóm quay lại bước thu thập dữ liệu.

**Đáp án:** Các bước chính là xác định vấn đề, thu thập dữ liệu, chuẩn bị dữ liệu, phát triển và đánh giá mô hình, rồi triển khai và giám sát. Nhóm có thể thu thập thêm dữ liệu nếu mô hình hoạt động kém hoặc dữ liệu thực tế mới chưa được đại diện trong tập ban đầu.

## 12. Tóm tắt kiến thức
- AI là lĩnh vực rộng; học máy là một nhánh của AI, học sâu là một hướng thuộc học máy và thường dùng mạng nơ-ron nhiều lớp.
- Học có giám sát dùng nhãn; học không giám sát tìm cấu trúc; học bán giám sát kết hợp dữ liệu có và chưa có nhãn; học tăng cường học từ tương tác và phản hồi.
- Phân loại dự đoán lớp, hồi quy dự đoán số liên tục, phân cụm tìm nhóm; các kỹ thuật khác phục vụ phát hiện bất thường, chuỗi, giảm chiều và gợi ý.
- Vòng đời đi từ xác định vấn đề qua thu thập, chuẩn bị, phát triển và đánh giá đến triển khai, nhưng có tính lặp.
- Chỉ số đánh giá phải phù hợp với mục tiêu; con người vẫn cần giám sát dự đoán và quyết định cách sử dụng.

## 13. Tài liệu tham khảo
- Khóa học Machine Learning with Python (IBM).
- Artificial Intelligence, Machine Learning, and Deep Learning.
- Supervised and Unsupervised Learning.
- Machine Learning Model Lifecycle.

## 14. Bài học tiếp theo
[Công việc của kỹ sư học máy, nhà khoa học dữ liệu và kỹ sư AI](./02-cong-viec-cua-ky-su-hoc-may-nha-khoa-hoc-du-lieu-va.md) sẽ giúp bạn hiểu những vai trò con người đảm nhiệm trong các công việc vừa giới thiệu.
