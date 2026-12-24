---
id: "ml-sml--03"
title: "Ôn tập: Giới thiệu học máy"
description: "Hệ thống hóa các khái niệm học máy cơ bản và vận dụng chúng để phân biệt bài toán có giám sát, không giám sát, hồi quy và phân loại."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "phan-loai", "on-tap"]
objectives:
  - "Giải thích học máy và vai trò của nó trong trí tuệ nhân tạo."
  - "So sánh học có giám sát với học không giám sát qua dữ liệu và mục tiêu."
  - "Phân biệt hồi quy, phân loại và các dạng bài toán không giám sát."
  - "Vận dụng các khái niệm để nhận diện loại bài toán trong tình huống thực tế."
prerequisites:
  - "Học có giám sát và học không giám sát"
assessment: true
---

# Ôn tập: Giới thiệu học máy
> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại cách máy học từ dữ liệu, sự khác nhau giữa dữ liệu có nhãn và không nhãn, cùng các dạng bài toán cơ bản. Nắm được các phân biệt này giúp chọn đúng cách mô tả vấn đề trước khi học thuật toán.

## 1. Tổng quan

Module mở đầu bằng câu hỏi học máy là gì và vì sao ta dùng nó. Nhiều công việc quen thuộc đã tận dụng học máy: xếp hạng trang web khi tìm kiếm, nhận diện hình ảnh và gợi ý gắn thẻ, đề xuất phim, chuyển giọng nói thành văn bản, lọc thư rác, hỗ trợ bác sĩ đọc ảnh y tế và hỗ trợ giám sát bằng thị giác máy tính.

Một số việc có thể giải bằng quy tắc được viết rõ. Chẳng hạn, tìm đường ngắn nhất giữa hai điểm có thể được mô tả bằng thuật toán. Nhưng tìm kiếm web, nhận diện giọng nói, chẩn đoán từ ảnh X-quang hay điều khiển xe tự lái khó được bao quát bằng một danh sách quy tắc thủ công. Học máy cho phép hệ thống rút ra cách dự đoán từ dữ liệu và kinh nghiệm.

Tiếp đó, module phân biệt học có giám sát và không giám sát. Trong học có giám sát, mỗi ví dụ huấn luyện có đầu vào và đầu ra mong muốn. Trong học không giám sát, dữ liệu không kèm đáp án; thuật toán tìm cấu trúc đáng chú ý. Hồi quy và phân loại là hai dạng phổ biến của học có giám sát. Bài ôn này giúp kiểm tra xem bạn có chọn được đúng loại bài toán và giải thích được lý do hay không.

## 2. Mục tiêu học tập

- [ ] Giải thích học máy là gì và nêu được ví dụ ứng dụng.
- [ ] So sánh học có giám sát và học không giám sát.
- [ ] Phân biệt hồi quy với phân loại, đồng thời kể tên các dạng không giám sát.
- [ ] Xác định loại bài toán từ mô tả dữ liệu và đầu ra cần dự đoán.

## 3. Kiến thức cần chuẩn bị

Nếu cần ôn lại khái niệm nền tảng và ứng dụng, xem [Học máy là gì và được dùng ở đâu](./01-hoc-may-la-gi-va-duoc-dung-o-dau.md). Để xem kỹ hơn cách dữ liệu có nhãn khác dữ liệu không nhãn, đọc [Học có giám sát và học không giám sát](./02-hoc-co-giam-sat-va-hoc-khong-giam-sat.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
A["Học máy"] --> B["Học từ dữ liệu"]
B --> C["Có giám sát: cặp x và y"]
B --> D["Không giám sát: dữ liệu không nhãn"]
C --> E["Hồi quy: dự đoán con số"]
C --> F["Phân loại: dự đoán danh mục"]
D --> G["Phân cụm"]
D --> H["Giảm chiều, phát hiện bất thường"]
D --> I["Ước lượng mật độ, mô hình sinh"]
```

Học máy là một nhánh của trí tuệ nhân tạo, tập trung vào việc để máy cải thiện hành vi dựa trên dữ liệu thay vì phải mô tả tường tận mọi quy tắc. Trong học có giám sát, thuật toán quan sát các cặp đầu vào $x$ và nhãn đầu ra $y$, rồi dùng đầu vào mới để dự đoán $y$. Đầu ra là một giá trị liên tục thì thường là hồi quy; đầu ra thuộc một nhóm nhãn thì là phân loại. Dữ liệu không nhãn dẫn đến các bài toán như phân cụm, giảm chiều, phát hiện bất thường và ước lượng mật độ; mô hình sinh cũng có thể học cấu trúc dữ liệu để tạo dữ liệu mới.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Machine learning** (học máy) | Nhánh nghiên cứu giúp máy tính học từ dữ liệu mà không cần lập trình rõ từng hành động. | Bộ lọc thư rác học từ email được gắn nhãn. |
| **Artificial intelligence, AI** (trí tuệ nhân tạo) | Lĩnh vực rộng hơn về xây dựng hệ thống thực hiện các nhiệm vụ thường cần trí tuệ. Học máy là một nhánh của AI. | Hệ thống tìm đường có thể dùng thuật toán được lập trình rõ. |
| **Artificial general intelligence, AGI** (trí tuệ nhân tạo tổng quát) | Mục tiêu xây dựng máy có khả năng làm mọi nhiệm vụ trí tuệ mà con người có thể thực hiện. | Đây là mục tiêu rộng, không phải một thuật toán cụ thể trong module. |
| **Supervised learning** (học có giám sát) | Học từ ví dụ gồm đầu vào $x$ và đầu ra đúng $y$; sau đó dự đoán đầu ra cho đầu vào mới. | Email và nhãn “spam/không spam”. |
| **Unsupervised learning** (học không giám sát) | Học từ dữ liệu không có nhãn đầu ra, nhằm tìm cấu trúc hoặc quy luật đáng chú ý. | Nhóm các hồ sơ có đặc điểm tương tự. |
| **Regression** (hồi quy) | Bài toán có giám sát dự đoán một con số, thường là giá trị liên tục. | Ước lượng giá nhà từ diện tích. |
| **Classification** (phân loại) | Bài toán có giám sát dự đoán một danh mục hoặc nhãn. | Gán nhãn khối u là lành tính hoặc ác tính. |
| **Clustering** (phân cụm) | Nhóm các điểm dữ liệu không nhãn sao cho điểm trong cùng nhóm có đặc điểm tương đồng. | Gom bài báo có nội dung gần nhau. |
| **Dimensionality reduction** (giảm chiều dữ liệu) | Giảm số biến biểu diễn dữ liệu trong khi giữ lại các đặc điểm quan trọng. | Tạo biểu diễn gọn hơn từ nhiều phép đo. |
| **Anomaly detection** (phát hiện bất thường) | Tìm điểm dữ liệu khác biệt đáng kể so với phần còn lại. | Đánh dấu một giao dịch có kiểu khác thường để xem xét. |
| **Density estimation** (ước lượng mật độ) | Ước lượng cách dữ liệu phân bố trong không gian, thường để biết vùng nào có nhiều điểm. | Ước lượng vùng tập trung của các quan sát. |
| **Generative adversarial network, GAN** (mạng nơ-ron đối kháng) | Mô hình gồm mạng sinh tạo dữ liệu và mạng phân biệt đánh giá dữ liệu thật hay giả. | Mạng sinh tạo mẫu, mạng phân biệt nhận diện mẫu giả. |
| **Training example** (ví dụ huấn luyện) | Một trường hợp dữ liệu dùng để học; trong học có giám sát gồm đầu vào và nhãn tương ứng. | Một bản ghi email cùng nhãn spam. |
| **Label** (nhãn) | Đầu ra đúng gắn với một đầu vào trong dữ liệu có giám sát. | Nhãn 0 là lành tính, 1 là ác tính trong ví dụ khối u. |
| **Input, output** (đầu vào, đầu ra) | $x$ là thông tin đưa vào mô hình; $y$ là kết quả mong muốn hoặc cần dự đoán. | Âm thanh là đầu vào, văn bản nhận dạng là đầu ra. |

## 6. Ví dụ minh họa

**Câu mẫu 1: phân biệt hồi quy và phân loại.** Nếu mục tiêu là ước lượng giá bán của một căn nhà từ diện tích, đầu ra là một con số nên đó là hồi quy. Nếu mục tiêu là gán khối u vào nhãn lành tính hoặc ác tính, đầu ra là một trong các danh mục nên đó là phân loại. Không nên chọn dựa vào việc đầu vào có phải con số hay không: loại bài toán được quyết định chủ yếu bởi dạng đầu ra cần dự đoán.

**Câu mẫu 2: nhận diện học không giám sát.** Một dịch vụ có tập bài báo nhưng không có nhãn chủ đề, và muốn gom bài tương tự thành nhóm. Đây là phân cụm, thuộc học không giám sát. Phân loại không phù hợp vì đề bài không cung cấp nhãn chủ đề đúng để học; hồi quy cũng không phù hợp vì không cần dự đoán một con số.

**Câu mẫu 3: đọc tình huống chơi cờ.** Nếu chương trình cờ caro chỉ chơi 10 ván, nó có ít tình huống để rút kinh nghiệm; cho chơi 10,000 ván tạo cơ hội quan sát nhiều tình huống hơn và hình thành chiến thuật phong phú hơn. Ý chính là kinh nghiệm dữ liệu có thể giúp cải thiện khả năng học, không phải bảo đảm rằng mỗi chương trình sẽ luôn chơi tốt hơn bất kể chất lượng dữ liệu hay cách học.

## 7. Những lỗi thường gặp

- **Học máy và AI:** AI là lĩnh vực rộng; học máy là một nhánh. Không phải mọi hệ thống AI đều nhất thiết học từ dữ liệu.
- **Có giám sát và không giám sát:** Có giám sát có nhãn $y$ cho ví dụ huấn luyện. Không giám sát không có đáp án đúng gắn sẵn cho từng đầu vào.
- **Hồi quy và phân loại:** Hồi quy dự đoán con số; phân loại dự đoán danh mục. Việc mã hóa nhãn thành 0 và 1 không biến phân loại thành hồi quy.
- **Phân loại và phân cụm:** Phân loại học từ nhãn đã biết; phân cụm tìm nhóm khi chưa có nhãn.
- **Đầu vào và đầu ra:** Kích thước khối u hoặc diện tích nhà có thể là đầu vào; lành/ác hoặc giá nhà là đầu ra tùy câu hỏi.
- **Tìm cấu trúc và chẩn đoán:** Với dữ liệu khối u không có nhãn, bài toán không giám sát có thể tìm cấu trúc; nó không thể được mô tả là học chẩn đoán lành/ác nếu chưa có nhãn đó.

## 8. Câu hỏi ôn tập

### Câu 1

Hai dạng bài toán phổ biến của học có giám sát là gì?

A. Hồi quy và phân loại  
B. Phân cụm và giảm chiều  
C. Phát hiện bất thường và ước lượng mật độ  
D. Mô hình hóa phân phối và phân cụm  

**Đáp án:** A. **Giải thích:** Hồi quy và phân loại dùng ví dụ có nhãn để dự đoán đầu ra. Các lựa chọn còn lại nêu các dạng thường được đặt trong học không giám sát.

### Câu 2

Một nhóm muốn chia các bài báo không có nhãn chủ đề thành những nhóm có nội dung tương tự. Họ đang làm dạng bài toán nào?

A. Hồi quy  
B. Phân loại  
C. Phân cụm  
D. Chuyển giọng nói thành văn bản  

**Đáp án:** C. **Giải thích:** Phân cụm tạo nhóm từ mức độ tương đồng mà không cần nhãn chủ đề đã biết. Hồi quy dự đoán số, phân loại cần nhãn mục tiêu, còn chuyển giọng nói thành văn bản không mô tả yêu cầu này.

### Câu 3

Đúng hay sai: Học có giám sát dùng các ví dụ gồm đầu vào và nhãn đầu ra đúng để học cách dự đoán.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cặp đầu vào $x$ và nhãn $y$ cung cấp tín hiệu giám sát trong quá trình học.

### Câu 4

Một mô hình dùng diện tích và vị trí để ước lượng giá nhà. Loại đầu ra nào khiến đây là hồi quy?

A. Tên khu vực của căn nhà  
B. Một mức giá bằng số  
C. Nhãn “nên mua” hoặc “không nên mua”  
D. Nhóm nhà tương tự được tìm tự động  

**Đáp án:** B. **Giải thích:** Giá là đại lượng số cần ước lượng. Tên khu vực và nhãn mua/không mua là danh mục; nhóm tương tự là mục tiêu phân cụm.

### Câu 5

Đúng hay sai: Học không giám sát yêu cầu có sẵn nhãn đúng cho từng ví dụ để thuật toán đối chiếu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Học không giám sát làm việc với dữ liệu không có nhãn đầu ra được cung cấp sẵn.

### Câu 6

Một hệ thống nhận email và dự đoán email đó là spam hay không spam bằng cách học từ email đã gắn nhãn. Đây là bài toán nào?

A. Ước lượng mật độ  
B. Hồi quy  
C. Phân cụm  
D. Phân loại có giám sát  

**Đáp án:** D. **Giải thích:** Hai nhãn spam và không spam là các danh mục, và ví dụ huấn luyện đã có nhãn. Vì vậy đây là phân loại có giám sát.

### Câu 7

Đúng hay sai: Trong ví dụ chẩn đoán khối u, mã 0 và 1 có thể biểu diễn hai nhãn lành tính và ác tính.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mã số chỉ là cách biểu diễn danh mục. Mục tiêu vẫn là phân loại nhãn, không phải ước lượng một giá trị liên tục.

### Câu 8

Điều gì mô tả đúng hơn tác động của việc cho chương trình cờ caro Arthur Samuel chơi nhiều ván hơn?

A. Nhiều ván làm mọi quyết định trở thành quy tắc được lập trình thủ công  
B. Ít ván luôn đủ để học hết mọi chiến thuật  
C. Nhiều trải nghiệm hơn có thể giúp chương trình học từ nhiều tình huống và phát triển chiến thuật tốt hơn  
D. Số ván chỉ có ý nghĩa với bài toán hồi quy  

**Đáp án:** C. **Giải thích:** 10,000 ván cung cấp nhiều trải nghiệm hơn 10 ván, hỗ trợ việc học các tình huống và chiến thuật. Số ván không tự biến việc học thành lập trình quy tắc và không chỉ áp dụng cho hồi quy.

### Câu 9

Một nhà nghiên cứu có dữ liệu hoạt động gen của nhiều người nhưng chưa có nhãn nhóm. Cô muốn tìm nhóm người có kiểu biểu hiện gen tương tự. Dạng bài toán phù hợp là gì?

A. Phân cụm không giám sát  
B. Hồi quy có giám sát  
C. Phân loại có giám sát  
D. Nhận dạng giọng nói  

**Đáp án:** A. **Giải thích:** Mục tiêu là gom những cá nhân tương đồng khi chưa có nhãn nhóm. Đây là phân cụm không giám sát.

### Câu 10

Đúng hay sai: Giảm chiều dữ liệu nhằm giảm số biến biểu diễn nhưng vẫn cố giữ các đặc điểm quan trọng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Giảm chiều tạo biểu diễn gọn hơn mà vẫn bảo toàn thông tin quan trọng nhất có thể.

### Câu 11

Một hệ thống phân tích đầu vào gồm kích thước khối u và tuổi bệnh nhân để chia khối u thành lành tính hoặc ác tính. Vai trò nào phù hợp với nhãn lành/ác?

A. Đặc trưng đầu vào  
B. Nhãn đầu ra  
C. Ví dụ không nhãn  
D. Cụm được tạo mà không cần mục tiêu  

**Đáp án:** B. **Giải thích:** Lành tính hoặc ác tính là kết quả cần dự đoán, tức nhãn đầu ra. Kích thước và tuổi là đầu vào trong mô tả này.

### Câu 12

Kể tên hai thành phần của mạng nơ-ron đối kháng và nêu vai trò của mỗi thành phần.

**Đáp án:** Mạng sinh tạo dữ liệu mới; mạng phân biệt cố nhận diện dữ liệu thật và dữ liệu giả.

### Câu 13

Nêu hai ứng dụng học máy trong đời sống và mô tả ngắn gọn đầu vào hoặc kết quả của một ứng dụng.

**Đáp án:** Ví dụ gồm xếp hạng trang web, gợi ý phim, nhận diện ảnh, chuyển giọng nói thành văn bản và lọc thư rác. Trong lọc thư rác, email là đầu vào và nhãn spam/không spam là kết quả.

### Câu 14

Vì sao học máy hữu ích cho các nhiệm vụ như nhận diện giọng nói hoặc chẩn đoán từ ảnh X-quang?

**Đáp án:** Những nhiệm vụ này khó bao quát bằng các quy tắc thủ công rõ ràng. Học máy có thể học quan hệ và mẫu từ dữ liệu để hỗ trợ dự đoán.

## 9. Tóm tắt kiến thức

- Học máy giúp máy tính học từ dữ liệu thay vì phải lập trình rõ mọi quy tắc.
- AI là lĩnh vực rộng hơn; AGI là mục tiêu tạo máy có thể làm mọi nhiệm vụ trí tuệ con người làm được.
- Học có giám sát dùng cặp đầu vào và nhãn đúng; học không giám sát tìm cấu trúc trong dữ liệu không nhãn.
- Hồi quy dự đoán con số, còn phân loại dự đoán danh mục.
- Phân cụm, giảm chiều, phát hiện bất thường và ước lượng mật độ là các dạng bài toán không giám sát.
- Ứng dụng trải từ tìm kiếm, ảnh, giọng nói, phim và thư điện tử đến y tế và công nghiệp.

## 10. Bài học tiếp theo

Tiếp tục với [Mô hình hồi quy tuyến tính và ký hiệu](../02-hoi-quy-tuyen-tinh/01-mo-hinh-hoi-quy-tuyen-tinh-va-ky-hieu.md) để bắt đầu mô tả hồi quy bằng mô hình và ký hiệu toán học.
