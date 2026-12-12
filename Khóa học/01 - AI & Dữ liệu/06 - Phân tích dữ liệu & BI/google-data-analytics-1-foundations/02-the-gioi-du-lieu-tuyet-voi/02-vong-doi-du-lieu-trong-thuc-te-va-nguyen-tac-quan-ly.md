---
id: "gda-foundations--14"
title: "Vòng đời dữ liệu trong thực tế và nguyên tắc quản lý dữ liệu"
description: "So sánh các mô hình vòng đời dữ liệu và vận dụng nguyên tắc quản lý chính xác, an toàn, sẵn có."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "vong-doi-du-lieu", "quan-ly-du-lieu"]
objectives:
  - "So sánh mô hình vòng đời dữ liệu ở các tổ chức."
  - "Giải thích các giai đoạn và hoạt động bổ trợ trong quản lý dữ liệu."
  - "Vận dụng nguyên tắc chính xác, an toàn và sẵn có."
  - "Nhận diện thứ tự giai đoạn và thuật ngữ cơ sở dữ liệu."
prerequisites:
  - "Các giai đoạn của vòng đời dữ liệu"
assessment: true
---

# Vòng đời dữ liệu trong thực tế và nguyên tắc quản lý dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Các tổ chức có thể chia vòng đời dữ liệu khác nhau tùy nhu cầu. So sánh các mô hình giúp nhận ra công việc cần làm ở từng giai đoạn và quản lý dữ liệu có trách nhiệm.

## 1. Tổng quan

Bài trước giới thiệu khung khái quát về vòng đời dữ liệu. Trong thực tế, cơ quan khảo sát địa chất, tổ chức tài chính và nhóm nghiên cứu có thể gọi tên hoặc chia giai đoạn khác nhau. Sự khác biệt phản ánh mục tiêu vận hành, không nhất thiết là mâu thuẫn. Bài này so sánh các mô hình và đi sâu vào nguyên tắc quản lý dữ liệu.

## 2. Mục tiêu học tập

- [ ] So sánh mô hình vòng đời dữ liệu ở các tổ chức.
- [ ] Giải thích các giai đoạn và hoạt động bổ trợ trong quản lý dữ liệu.
- [ ] Vận dụng nguyên tắc chính xác, an toàn và sẵn có.
- [ ] Nhận diện thứ tự giai đoạn và thuật ngữ cơ sở dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đọc [Các giai đoạn của vòng đời dữ liệu](./01-cac-giai-doan-cua-vong-doi-du-lieu.md). Nhớ rằng dữ liệu thường được lên kế hoạch, thu thập hoặc tạo ra, quản lý, phân tích, lưu trữ và cuối cùng được xử lý khi không còn cần thiết. Tên và ranh giới giai đoạn có thể thay đổi.

**Database** (cơ sở dữ liệu) là hệ thống có tổ chức để lưu trữ và quản lý dữ liệu. **Data ecosystem** (hệ sinh thái dữ liệu) rộng hơn, gồm con người, quy trình, công cụ và hệ thống liên quan đến dữ liệu.

## 4. Thử đoán trước

1. Vì sao tổ chức tài chính có thể có bước thanh lọc dữ liệu?
2. Lưu trữ và sao lưu có cùng ý nghĩa không?
3. Khi nhóm xác định dữ liệu cần thiết và người chịu trách nhiệm, ở giai đoạn nào họ làm việc?

## 5. Kiến thức cốt lõi

### 5.1. Mô hình thay đổi theo nhu cầu

**Data life cycle** (vòng đời dữ liệu) mô tả hành trình dữ liệu từ lúc được dự kiến hoặc tạo ra đến khi sử dụng, bảo quản và xử lý cuối vòng đời.

| Bối cảnh | Các giai đoạn | Điểm nhấn |
|---|---|---|
| U.S. Fish and Wildlife Service | Lập kế hoạch, thu thập, duy trì, truy cập, đánh giá, lưu trữ | Truy cập và đánh giá riêng |
| USGS, Cục Khảo sát Địa chất Hoa Kỳ | Lập kế hoạch, thu nhận, xử lý, phân tích, bảo tồn, xuất bản/chia sẻ | Có chia sẻ và hoạt động bổ trợ |
| Tổ chức tài chính | Thu nhận, thẩm định, biến đổi, sử dụng, báo cáo, lưu trữ, thanh lọc | Thẩm định và thanh lọc rõ ràng |
| Nghiên cứu của Đại học Harvard | Tạo sinh, thu thập, xử lý, lưu trữ, quản lý, phân tích, trực quan hóa, diễn giải | Tách các bước tạo hiểu biết |

### 5.2. U.S. Fish and Wildlife Service

Mô hình có sáu giai đoạn:

1. **Plan** (lập kế hoạch): xác định mục tiêu, nhu cầu dữ liệu và trách nhiệm.
2. **Acquire** (thu thập): lấy hoặc tạo dữ liệu cần thiết.
3. **Maintain** (duy trì): tổ chức, cập nhật và bảo vệ dữ liệu.
4. **Access** (truy cập): giúp người có quyền tìm và sử dụng dữ liệu.
5. **Evaluate** (đánh giá): xem xét chất lượng, mức hữu ích và tình trạng dữ liệu.
6. **Archive** (lưu trữ): bảo quản dữ liệu cần giữ nhưng không dùng thường xuyên.

Mô hình làm rõ vai trò của việc duy trì và truy cập trước khi đánh giá, rồi dùng kết quả đánh giá để cân nhắc lưu trữ.

### 5.3. USGS và hoạt động bổ trợ

USGS nêu lập kế hoạch, thu nhận, xử lý, phân tích, bảo tồn và xuất bản/chia sẻ. Dữ liệu thu nhận có thể cần xử lý để chuẩn hóa; phân tích tạo kết quả; bảo tồn giữ dữ liệu có giá trị lâu dài; chia sẻ giúp người khác tiếp cận theo quy định.

Các hoạt động bổ trợ diễn ra xuyên suốt:

- **Documentation and metadata** (tài liệu hóa và siêu dữ liệu): mô tả cách tạo dữ liệu, ý nghĩa trường, đơn vị đo và điều kiện sử dụng.
- **Quality management** (quản lý chất lượng): kiểm tra tính đầy đủ, nhất quán và phù hợp.
- **Backup and security** (sao lưu và bảo mật): tạo bản dự phòng, hạn chế truy cập trái phép.

### 5.4. Tổ chức tài chính

Mô hình gồm thu nhận (**Acquire**), thẩm định (**Qualify**), biến đổi (**Transform**), sử dụng (**Use**), báo cáo (**Report**), lưu trữ (**Archive**) và thanh lọc (**Purge**).

Thẩm định kiểm tra dữ liệu có đáp ứng điều kiện sử dụng hay không. Biến đổi đưa dữ liệu về dạng phù hợp. Báo cáo trình bày kết quả. Thanh lọc là loại bỏ dữ liệu theo quy định lưu giữ và quy trình được phê duyệt khi không còn cần thiết. Thanh lọc khác lưu trữ: một bên loại bỏ, một bên giữ lại.

### 5.5. Nghiên cứu của Đại học Harvard

Mô hình gồm tạo sinh (**Generation**), thu thập (**Collection**), xử lý (**Processing**), lưu trữ (**Storage**), quản lý (**Management**), phân tích (**Analysis**), trực quan hóa (**Visualization**) và diễn giải (**Interpretation**).

Tạo sinh là tạo ra dữ liệu; thu thập là tập hợp dữ liệu. Phân tích tìm kết quả, trực quan hóa biểu diễn kết quả, còn diễn giải đặt kết quả vào bối cảnh. Các bước có thể lặp lại nếu phát hiện cần xử lý thêm.

### 5.6. Nguyên tắc quản lý dữ liệu

Quản lý dữ liệu sao cho **chính xác**, **an toàn** và **sẵn có** để đáp ứng nhu cầu tổ chức.

- Chính xác: phản ánh đúng đối tượng hoặc sự kiện, có thể kiểm tra nguồn gốc.
- An toàn: chỉ người được phép truy cập hoặc thay đổi; có biện pháp phòng mất mát và lộ lọt.
- Sẵn có: người dùng có thẩm quyền tìm và truy cập được khi cần.

Cần cân bằng các nguyên tắc. Mở rộng quyền truy cập giúp dữ liệu dễ dùng hơn nhưng phải bảo vệ thông tin nhạy cảm. Bản sao lưu cũng cần được quản lý để biết phiên bản nào có thể khôi phục.

### 5.7. Khung tổng hợp

Sơ đồ sau là khung suy nghĩ tổng hợp, không phải mô hình chính thức của riêng tổ chức nào. Tài liệu hóa, quản lý chất lượng, sao lưu và bảo mật diễn ra ở nhiều giai đoạn.

```mermaid
flowchart LR
A["Lập kế hoạch"] --> B["Thu thập hoặc tạo"]
B --> C["Duy trì và xử lý"]
C --> D["Truy cập và sử dụng"]
D --> E["Đánh giá và chia sẻ"]
E --> F["Lưu trữ hoặc thanh lọc"]
```

## 6. Giải thích chi tiết

So sánh mô hình giúp nhận ra những quyết định quản lý thường bị ẩn sau tên gọi. Thẩm định trong tài chính nhấn mạnh kiểm tra trước khi dùng. Xuất bản/chia sẻ trong mô hình USGS nhấn mạnh người ngoài nhóm tạo dữ liệu cũng có thể là người dùng. Diễn giải trong mô hình nghiên cứu nhắc rằng con số cần được đặt trong bối cảnh.

**Planning** (lập kế hoạch) trả lời: cần loại dữ liệu nào, thu thập vì mục đích gì, ai chịu trách nhiệm, lưu ở đâu và bảo vệ bằng cách nào. Làm rõ sớm giúp tránh thu thập dư thừa hoặc tạo dữ liệu không dùng được.

> [!TIP] Mẹo  
> Với tên giai đoạn mới, hãy hỏi dữ liệu đang được tạo, kiểm tra, biến đổi, sử dụng, chia sẻ, bảo quản hay loại bỏ. Công việc thực tế giúp phân biệt mô hình tốt hơn việc học thuộc tên.

Lưu trữ dài hạn không thay thế sao lưu. Lưu trữ giữ dữ liệu để tra cứu về sau; sao lưu tạo bản dùng để khôi phục sau khi dữ liệu hiện hành bị mất hoặc hỏng. Tương tự, lưu trữ không đồng nghĩa thanh lọc.

> [!WARNING] Cảnh báo  
> “Sẵn có” không có nghĩa mọi người đều được quyền truy cập. Dữ liệu cần đến đúng người, đúng mục đích và trong phạm vi được phép.

Vòng đời cũng không nhất thiết đi thẳng một chiều. Nếu đánh giá phát hiện lỗi, nhóm quay lại xử lý; nếu người nhận thiếu mô tả, nhóm có thể bổ sung siêu dữ liệu. Các mô hình là bản đồ tổ chức công việc, không bảo đảm mỗi dự án đi qua từng bước đúng một lần.

## 7. Ví dụ minh họa

Giả sử một cơ quan bảo tồn theo dõi chất lượng nước tại nhiều điểm khảo sát.

1. **Lập kế hoạch:** xác định chỉ số cần đo, thời điểm, nhóm phụ trách và cách bảo vệ vị trí nhạy cảm. Thống nhất trước giúp dữ liệu so sánh được.
2. **Thu thập:** ghi kết quả đo, thời gian và mã điểm khảo sát. Thông tin bối cảnh giúp hiểu mỗi giá trị đại diện cho điều gì.
3. **Duy trì và xử lý:** kiểm tra đơn vị, chuẩn hóa tên cột và ghi lại chỉnh sửa. Tính nhất quán giảm nguy cơ kết hợp nhầm.
4. **Truy cập, phân tích và đánh giá:** cấp quyền cho nhà phân tích, tính xu hướng, rồi kiểm tra giá trị bất thường với người khảo sát. Kết quả cần được rà soát trước khi chia sẻ.
5. **Chia sẻ và lưu trữ:** công bố bảng đã rà soát cùng mô tả phương pháp; giữ phiên bản và tài liệu để tái sử dụng.
6. **Bảo vệ xuyên suốt:** sao lưu, giới hạn quyền sửa và lưu lịch sử thay đổi để hỗ trợ khôi phục và truy nguyên sai lệch.

Đây là ví dụ kết hợp công việc từ nhiều mô hình, không phải quy trình bắt buộc của một tổ chức cụ thể.

## 8. Thực hành

Một nhóm cửa hàng phân tích phản hồi khách hàng. Nhóm nhận dữ liệu từ biểu mẫu, kiểm tra trường bắt buộc, chuẩn hóa định dạng ngày, làm báo cáo tháng và lưu dữ liệu theo chính sách. Một số phản hồi đã hết thời hạn lưu giữ cần được xử lý theo quy định.

- [ ] Nêu dữ liệu cần thu và người chịu trách nhiệm.
- [ ] Phân biệt thu nhận, thẩm định và biến đổi.
- [ ] Đề xuất biện pháp đảm bảo chính xác, an toàn và sẵn có.
- [ ] Phân biệt dữ liệu cần lưu trữ với dữ liệu cần thanh lọc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lập kế hoạch xác định loại phản hồi, mục tiêu, người phụ trách và thời hạn lưu. Thu nhận lấy phản hồi từ biểu mẫu; thẩm định kiểm tra trường bắt buộc; biến đổi chuẩn hóa ngày. Phân tích và báo cáo tạo báo cáo tháng. Lưu trữ giữ dữ liệu còn cần tra cứu hoặc tuân thủ; thanh lọc xử lý dữ liệu đã hết hạn theo quy trình được duyệt. Để chính xác, ghi lại quy tắc chuẩn hóa và kiểm tra mẫu; để an toàn, giới hạn quyền xem/sửa; để sẵn có, dùng vị trí và mô tả thống nhất để người được phép tìm thấy dữ liệu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lưu trữ với sao lưu** — lưu trữ giữ để tra cứu dài hạn; sao lưu hỗ trợ khôi phục sau sự cố.
- **Nhầm lưu trữ với thanh lọc** — lưu trữ bảo quản; thanh lọc loại bỏ theo chính sách.
- **Nhầm cơ sở dữ liệu với hệ sinh thái dữ liệu** — cơ sở dữ liệu là một hệ thống lưu trữ; hệ sinh thái gồm người, quy trình, công cụ và hệ thống.
- **Nhầm mô hình vòng đời là quy trình cứng** — tên gọi và thứ tự có thể khác; xét mục tiêu và công việc thực tế.

## 10. Giải thích bằng lời của bạn

1. Vì sao tổ chức có thể dùng mô hình vòng đời khác nhau?
2. “Chính xác, an toàn và sẵn có” nghĩa gì trong tình huống bạn chọn?
3. Khi nào dữ liệu cần lưu trữ, khi nào cần thanh lọc?
4. Vì sao tài liệu hóa, chất lượng, sao lưu và bảo mật cần được chú ý xuyên suốt?

## 11. Câu hỏi ôn tập

### Câu 1

Trong mô hình gồm sáu giai đoạn kết thúc bằng phân tích, lưu trữ và hủy, thứ tự đúng của ba giai đoạn đầu là gì?

A. Quản lý, thu nhận, lập kế hoạch  
B. Quản lý, lập kế hoạch, thu nhận  
C. Lập kế hoạch, quản lý, thu nhận  
D. Lập kế hoạch, thu nhận, quản lý  

**Đáp án:** D. **Giải thích:** Trình tự bắt đầu bằng lập kế hoạch, rồi thu nhận và quản lý. Các phương án khác đặt sai thứ tự một hay nhiều giai đoạn.

### Câu 2

Trong giai đoạn nào nhóm dữ liệu quyết định cần loại dữ liệu gì và ai chịu trách nhiệm?

A. Phân tích  
B. Lập kế hoạch  
C. Thu nhận  
D. Quản lý  

**Đáp án:** B. **Giải thích:** Lập kế hoạch xác định nhu cầu dữ liệu và trách nhiệm. Phân tích tìm kết quả; thu nhận đưa dữ liệu vào; quản lý tổ chức và duy trì dữ liệu.

### Câu 3

Nhóm cân nhắc dữ liệu sẽ lưu ở đâu, dùng công cụ nào để bảo vệ và duy trì dữ liệu ra sao. Đây là giai đoạn nào?

A. Phân tích  
B. Thu nhận  
C. Quản lý  
D. Lưu trữ  

**Đáp án:** C. **Giải thích:** Đây là công việc quản lý dữ liệu. Phân tích tìm kết quả; thu nhận lấy dữ liệu; lưu trữ tập trung vào bảo quản lâu dài.

### Câu 4

Thuật ngữ nào chỉ hệ thống máy tính mà tổ chức dùng để lưu trữ dữ liệu có tổ chức?

A. Cơ sở dữ liệu  
B. Bộ nhớ đệm  
C. Danh mục  
D. Hệ sinh thái dữ liệu  

**Đáp án:** A. **Giải thích:** Cơ sở dữ liệu tổ chức và quản lý dữ liệu. Bộ nhớ đệm thường giữ dữ liệu tạm; danh mục liệt kê hoặc mô tả tài nguyên; hệ sinh thái dữ liệu rộng hơn một hệ thống lưu trữ.

### Câu 5

Những hoạt động nào USGS nêu là hoạt động bổ trợ trong vòng đời dữ liệu? (chọn nhiều)

A. Mô tả bằng siêu dữ liệu và tài liệu  
B. Quản lý chất lượng  
C. Sao lưu và bảo mật  
D. Thanh lọc dữ liệu  

**Đáp án:** A, B, C. **Giải thích:** USGS nêu tài liệu hóa và siêu dữ liệu, quản lý chất lượng, sao lưu và bảo mật. Thanh lọc xuất hiện trong mô hình tổ chức tài chính.

### Câu 6

Trong mô hình tổ chức tài chính, thanh lọc dữ liệu có nghĩa là giữ dữ liệu trong kho để tham khảo lâu dài. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thanh lọc là loại bỏ dữ liệu theo chính sách và quy trình. Bảo quản để tham khảo lâu dài là lưu trữ.

### Câu 7

Nêu ngắn gọn vì sao quản lý dữ liệu cần cân bằng tính sẵn có với tính an toàn.

**Đáp án:** Người có thẩm quyền cần dữ liệu để làm việc, nhưng quyền truy cập quá rộng có thể gây lộ thông tin hoặc sửa đổi trái phép. Vì vậy cần cấp quyền theo vai trò và mục đích.

## 12. Tóm tắt kiến thức

- Mô hình vòng đời khác nhau vì nhu cầu và trách nhiệm của tổ chức khác nhau.
- U.S. Fish and Wildlife Service nêu lập kế hoạch, thu thập, duy trì, truy cập, đánh giá và lưu trữ.
- USGS có xử lý, phân tích, bảo tồn, xuất bản/chia sẻ cùng hoạt động tài liệu hóa, chất lượng, sao lưu và bảo mật.
- Mô hình tài chính nêu thẩm định và thanh lọc; mô hình Harvard tách tạo sinh, trực quan hóa và diễn giải.
- Quản lý dữ liệu cần chính xác, an toàn và sẵn có.
- Cơ sở dữ liệu là một phần của hệ sinh thái dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 1: Foundations: Data, Data, Everywhere.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Quy trình phân tích dữ liệu: từ Ask đến Act](./03-quy-trinh-phan-tich-du-lieu-tu-ask-den-act.md) để phân biệt vòng đời quản lý dữ liệu với các bước nhà phân tích dùng để trả lời câu hỏi.
