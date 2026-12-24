---
id: "nmkhdl--26"
title: "Dữ liệu lớn và tính khả mở"
description: "Giải thích đặc trưng dữ liệu lớn và vận dụng nguyên tắc khả mở trong lưu trữ, tích hợp, xử lý và phân tích."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "du-lieu-lon", "kha-mo", "phan-tich-du-lieu"]
objectives:
  - "Giải thích dữ liệu lớn và năm đặc trưng 5V bằng ví dụ."
  - "Phân biệt bốn tầng công nghệ dữ liệu lớn và các khía cạnh khả mở."
  - "So sánh xử lý phân tán truyền thống với kiến trúc hiện đại."
  - "Vận dụng giảm dữ liệu hoặc song song hóa cho bài toán lớn."
prerequisites:
  - "Ôn tập: Học máy"
assessment: true
---

# Dữ liệu lớn và tính khả mở

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu lớn đặt ra thách thức về lưu trữ, tích hợp, xử lý và phân tích khi quy mô hoặc độ phức tạp vượt khả năng nền tảng truyền thống. Hiểu tính khả mở giúp hệ thống đáp ứng nhu cầu tăng lên và tránh nhầm dữ liệu nhiều với dữ liệu có ích.

## 1. Tổng quan

Dữ liệu thường được ví như một nguồn tài nguyên dầu mỏ mới: nó có thể tạo giá trị khi được thu thập, xử lý và sử dụng đúng cách. Tuy nhiên, dữ liệu không tự động có ích; quy mô lớn cũng kéo theo thách thức về chi phí, chất lượng và quyền riêng tư. Bài này nối kiến thức học máy với nền tảng xử lý dữ liệu lớn. Trọng tâm là cách hệ thống tiếp tục hoạt động khi dữ liệu, tốc độ cập nhật hoặc số người dùng tăng.

## 2. Mục tiêu học tập

- [ ] Giải thích dữ liệu lớn và năm đặc trưng 5V bằng ví dụ.
- [ ] Phân biệt bốn tầng công nghệ dữ liệu lớn và các khía cạnh khả mở.
- [ ] So sánh xử lý phân tán truyền thống với kiến trúc hiện đại.
- [ ] Vận dụng giảm dữ liệu hoặc song song hóa cho bài toán lớn.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Học máy](../06-hoc-may/03-on-tap-hoc-may.md). Hãy nhớ rằng mô hình học máy nhận dữ liệu đầu vào, tìm quy luật và tạo dự đoán; chất lượng dữ liệu ảnh hưởng đến kết quả. Bài này mở rộng góc nhìn từ một mô hình sang toàn bộ hệ thống lưu trữ, tích hợp và xử lý.

Hai khái niệm cần nhớ: dữ liệu có thể ở dạng bảng, văn bản, ảnh hoặc luồng sự kiện; thuật toán có thể phải quét dữ liệu nhiều lần, nên giới hạn bộ nhớ và tốc độ đọc ghi rất quan trọng.

## 4. Thử đoán trước

1. Một bảng nhỏ nhưng được cập nhật liên tục có thể gặp thách thức nào của dữ liệu lớn?
2. Nếu thêm máy chủ giúp hệ thống xử lý thêm dữ liệu, thuộc tính đó gần với khái niệm nào?
3. Vì sao tăng số đặc trưng mà số mẫu giữ nguyên có thể làm việc học khó hơn?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu lớn và năm đặc trưng

**Big data** (dữ liệu lớn) là dữ liệu quá lớn hoặc quá phức tạp để nền tảng truyền thống xử lý hiệu quả. Không có ngưỡng kích thước duy nhất áp dụng cho mọi hệ thống. Một tập dữ liệu có thể là thách thức vì dung lượng, tốc độ phát sinh, kiểu dữ liệu hoặc yêu cầu phân tích; năng lực phần cứng và mục tiêu cũng ảnh hưởng.

Năm đặc trưng thường được gọi là **5V**:

| Đặc trưng | Nghĩa | Câu hỏi thực tế |
|---|---|---|
| **Volume** (khối lượng) | Lượng dữ liệu rất lớn | Lưu trữ và đọc hết dữ liệu có khả thi không? |
| **Velocity** (tốc độ) | Tốc độ dữ liệu được tạo và phân tích | Có cần phản hồi khi dữ liệu vừa đến không? |
| **Variety** (đa dạng) | Nhiều loại dữ liệu, kể cả phi cấu trúc | Bảng, văn bản và ảnh được tích hợp thế nào? |
| **Veracity** (độ tin cậy) | Chất lượng và độ chính xác của dữ liệu | Có bản ghi sai, thiếu hoặc trùng không? |
| **Value** (giá trị) | Giá trị kinh tế hoặc xã hội tiềm năng | Phân tích có hỗ trợ quyết định hữu ích không? |

Năm đặc trưng bổ sung cho nhau. Dữ liệu nhiều nhưng sai lệch có thể dẫn đến kết luận kém; dữ liệu cập nhật nhanh nhưng không gắn với quyết định có thể chỉ làm tăng chi phí.

### 5.2. Bốn tầng công nghệ dữ liệu lớn

Có thể nhìn hệ thống theo bốn tầng. Đây là cách phân loại vai trò; một sản phẩm có thể đảm nhiệm nhiều vai trò.

| Tầng | Vai trò | Công nghệ hoặc hoạt động |
|---|---|---|
| Quản lý dữ liệu | Lưu trữ, quản trị và cung cấp dữ liệu | Trung tâm dữ liệu, đám mây, NoSQL, DBMS, lưu trữ mở rộng |
| Nền tảng dữ liệu lớn | Môi trường xử lý dữ liệu quy mô lớn | Hadoop, công cụ lập trình, xử lý song song |
| Phân tích dữ liệu lớn | Tìm mẫu và trả lời câu hỏi | Khoa học dữ liệu, học máy, kho dữ liệu, truy vấn hiệu quả |
| Ứng dụng dữ liệu lớn | Đưa kết quả vào công việc và quyết định | Báo cáo, BI, tìm kiếm văn bản, đặt câu hỏi đúng |

**DBMS** là hệ quản trị cơ sở dữ liệu; **NoSQL** chỉ nhóm cơ sở dữ liệu không chỉ dựa vào mô hình quan hệ truyền thống. **BI** là trí tuệ kinh doanh, thường chỉ công cụ và quy trình theo dõi, phân tích thông tin để hỗ trợ quyết định. Tầng ứng dụng bắt đầu từ câu hỏi cần biết để hành động. Câu hỏi rõ giúp tránh thu thập và xử lý dữ liệu không cần thiết.

### 5.3. Khả mở trong quản lý dữ liệu

**Scalability** (tính khả mở) là khả năng hệ thống đáp ứng lượng công việc tăng lên bằng cách bổ sung hoặc tổ chức lại tài nguyên. Trong quản lý dữ liệu, khả mở thể hiện qua các khía cạnh:

- **Accessibility** (khả năng truy cập): đọc và ghi dữ liệu hiệu quả, tức hiệu năng vào ra (I/O).
- **Transparency** (tính trong suốt): người dùng truy cập dữ liệu mà không cần biết dữ liệu nằm ở thiết bị hay máy chủ nào.
- **Availability** (tính sẵn sàng): dịch vụ tiếp tục phục vụ khi thành phần gặp lỗi; hệ thống hỗ trợ tăng người dùng và xử lý hỏng hóc.
- Khả năng quản lý lượng dữ liệu lớn không ngừng tăng theo thời gian.

Những thuộc tính này liên quan nhưng không đồng nghĩa. Giao diện che giấu vị trí lưu trữ không đảm bảo dữ liệu luôn sẵn sàng khi máy chủ hỏng.

### 5.4. Khả mở trong tích hợp dữ liệu

Tích hợp cần xử lý nhiều định dạng và dữ liệu từ mô hình, lược đồ khác nhau. Chẳng hạn, một nguồn ghi thời điểm theo múi giờ địa phương, nguồn khác dùng thời gian chuẩn; nếu không thống nhất quy ước, phép nối có thể ghép nhầm sự kiện. Khả mở không chỉ là nhập thêm tệp mà còn phải bảo toàn ý nghĩa khi tiếp nhận nguồn mới.

An ninh và quyền riêng tư cần được xét ngay trong thiết kế. Dữ liệu có thể chứa thông tin cá nhân hoặc nhạy cảm. Quyền truy cập, cách bảo vệ trường nhạy cảm và giới hạn mục đích sử dụng cần phù hợp. Tích hợp rộng hơn không có nghĩa là mọi người đều được xem mọi dữ liệu.

### 5.5. Khả mở trong xử lý và phân tích

Dữ liệu lớn có thể là khối lượng rất lớn hoặc luồng dữ liệu liên tục. Các phương pháp song song, phân tán truyền thống như OpenMP và MPI chia việc tính toán cho nhiều luồng hoặc máy. Chúng có thể phức tạp, khó học, khó mở rộng đến một số quy mô, chịu lỗi kém nếu ứng dụng tự xử lý hỏng hóc và cần hạ tầng đắt đỏ.

Kiến trúc hiện đại đưa ra các mô hình khác. **Mini-batch** (xử lý theo lô nhỏ) gom dữ liệu thành nhóm nhỏ để xử lý lặp lại thay vì chờ toàn bộ tập dữ liệu. Apache Spark hỗ trợ cách tiếp cận này. Apache Flink là nền tảng xử lý phân tán thường được dùng cho luồng dữ liệu. Lựa chọn phụ thuộc vào độ trễ, trạng thái tính toán, khả năng chịu lỗi và năng lực vận hành; tên công cụ không tự đảm bảo hệ thống phù hợp.

Với giải thuật phân tích, có hai hướng chính. Hướng thứ nhất giảm dữ liệu để thuật toán truyền thống vừa sức: **sub-sampling** (lấy mẫu con) chọn một phần quan sát; **PCA** (phân tích thành phần chính) biến các biến tương quan thành ít trục hơn; **feature extraction** (trích xuất đặc trưng) tạo biểu diễn mới, còn **feature selection** (chọn đặc trưng) giữ lại một số biến đầu vào. Hướng thứ hai song song hóa thuật toán: K-NN có thể được tổ chức theo MapReduce, còn SVM có thể mở rộng bằng cách chia để trị. Cần kiểm tra tính đúng đắn và chất lượng sau biến đổi.

### 5.6. Sự bùng nổ số chiều

**Curse of dimensionality** (lời nguyền số chiều) mô tả khó khăn phát sinh khi số chiều dữ liệu tăng. Trong không gian nhiều chiều, dữ liệu trở nên thưa; để bao phủ các vùng tương tự như trong không gian ít chiều, thường cần nhiều mẫu hơn. Nhưng số mẫu thực tế có thể cố định. Khi đó, mô hình khó tìm đủ ví dụ gần nhau hoặc quy luật ổn định, khiến khả năng khái quát và độ chính xác có thể giảm.

Không phải cứ thêm một biến là độ chính xác lập tức giảm. Biến mới có thể mang tín hiệu hữu ích. Vấn đề là số mẫu, mức nhiễu, tương quan giữa biến và độ phức tạp mô hình có đủ để học từ số chiều đó hay không.

## 6. Giải thích chi tiết

Khả mở thường được đánh giá qua việc hệ thống đáp ứng khi tải tăng, chứ không chỉ bằng dung lượng tối đa. Thiết kế có thể tăng lưu trữ nhưng vẫn nghẽn ở tốc độ đọc, mạng, tích hợp lược đồ hoặc năng lực truy vấn. Vì vậy cần tìm điểm nghẽn của công việc cụ thể. Nếu bài toán đọc dữ liệu nhiều lần, I/O có thể quan trọng hơn tốc độ ghi.

Có thể mở rộng theo chiều dọc bằng cách tăng tài nguyên của một máy, hoặc theo chiều ngang bằng cách bổ sung máy và phân chia công việc. Hướng ngang thường tạo cơ hội xử lý quy mô lớn hơn, nhưng hệ thống phải giải quyết phân vùng dữ liệu, giao tiếp giữa máy và lỗi thành phần. Đây là đánh đổi kiến trúc; không có hướng nào luôn tốt hơn.

> [!TIP] Bắt đầu từ tải
> Mô tả dữ liệu và truy vấn trước khi chọn nền tảng: dữ liệu đến nhanh đến đâu, đọc hay ghi nhiều hơn, cần phản hồi khi nào, và kết quả nào có giá trị?

Giảm dữ liệu cũng có giá phải trả. Lấy mẫu con có thể bỏ sót nhóm hiếm; PCA tạo biểu diễn gọn nhưng các trục mới thường khó diễn giải; chọn đặc trưng có thể loại bỏ tín hiệu yếu nhưng quan trọng. Sau bước giảm, cần kiểm tra dữ liệu còn trả lời được câu hỏi ban đầu không.

> [!WARNING] Bảo toàn ý nghĩa
> Giảm kích thước, gộp định dạng hoặc phân tán phép tính không tự sửa dữ liệu sai. Hãy kiểm tra chất lượng, tính đại diện và quyền riêng tư trước khi tin vào kết quả.

Khả năng chịu lỗi cần được phân biệt với khả năng mở rộng. Hệ thống có thể tăng thông lượng khi thêm tài nguyên nhưng vẫn mất dịch vụ khi một nút hỏng. Ngược lại, hệ thống phục hồi lỗi tốt chưa chắc xử lý được lượng dữ liệu tăng nhanh. Kiến trúc cần xét riêng cả hai yêu cầu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn phân tích lượt xem sản phẩm, đơn hàng và phản hồi văn bản để tìm mặt hàng thường được quan tâm trước khi mua.

1. **Xác định thách thức:** lượt xem và đơn hàng có thể tạo khối lượng lớn; sự kiện đến liên tục tạo yêu cầu về Velocity; phản hồi là văn bản còn đơn hàng ở dạng bảng, nên Variety cũng xuất hiện. Bản ghi trùng hoặc thời điểm sai ảnh hưởng Veracity.
2. **Chọn tầng:** dữ liệu được lưu trong DBMS hoặc kho lưu trữ mở rộng thuộc tầng quản lý. Hadoop có thể cung cấp môi trường xử lý phân tán. Tầng phân tích tạo truy vấn hoặc mô hình, còn báo cáo cho nhóm vận hành thuộc tầng ứng dụng.
3. **Đánh giá khả mở:** kiểm tra truy vấn đọc dữ liệu hiệu quả (Accessibility), người phân tích truy cập mà không cần biết máy lưu cụ thể (Transparency), và dịch vụ tiếp tục khi một thành phần lỗi (Availability).
4. **Tích hợp có kiểm soát:** thống nhất mã sản phẩm và quy ước thời gian giữa nguồn đơn hàng và lượt xem. Giới hạn quyền truy cập vào thông tin cá nhân trong hồ sơ khách hàng.
5. **Giảm tải hợp lý:** khi thử mô hình trên dữ liệu khổng lồ, có thể lấy mẫu con hoặc chọn đặc trưng. Nếu số đặc trưng tăng mà số mẫu không tăng, cần xét lời nguyền số chiều thay vì cho rằng thêm biến luôn giúp mô hình.
6. **Đặt câu hỏi có giá trị:** nhóm có thể hỏi liệu lượt xem có giúp dự đoán nhu cầu tồn kho hay không. Giá trị nằm ở quyết định tốt hơn, không nằm riêng ở khối lượng dữ liệu.

## 8. Thực hành

Một thư viện số lưu lượt tìm kiếm, đánh giá sách và câu hỏi tự do của người đọc. Lượt tìm kiếm đến liên tục; đánh giá ở dạng bảng, câu hỏi ở dạng văn bản. Hãy lập phương án gồm hai đặc trưng 5V nổi bật, một lựa chọn cho mỗi tầng công nghệ, hai yêu cầu khả mở, một rủi ro quyền riêng tư và một cách giảm tải cho mô hình.

- [ ] Nêu hai đặc trưng 5V và giải thích bằng tình huống thư viện.
- [ ] Gắn một công nghệ hoặc hoạt động vào mỗi tầng.
- [ ] Phân biệt yêu cầu truy cập với yêu cầu sẵn sàng.
- [ ] Đề xuất cách giảm dữ liệu hoặc số đặc trưng và nêu giới hạn.
- [ ] Nêu cách bảo vệ thông tin người đọc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể chọn Velocity vì lượt tìm kiếm đến liên tục và Variety vì đánh giá dạng bảng còn câu hỏi là văn bản. Tầng quản lý có thể dùng DBMS hoặc lưu trữ mở rộng; nền tảng có thể là Hadoop; tầng phân tích có thể dùng truy vấn và học máy; tầng ứng dụng có thể là báo cáo nhu cầu tìm kiếm. Accessibility yêu cầu truy vấn đọc dữ liệu hiệu quả, còn Availability yêu cầu dịch vụ tiếp tục phục vụ khi thành phần lỗi. Lấy mẫu con giảm lượng dữ liệu thử nghiệm nhưng có nguy cơ bỏ sót sách hiếm được hỏi; chọn đặc trưng là hướng khác nếu số biến lớn. Hệ thống nên giới hạn quyền xem thông tin định danh và chỉ dùng dữ liệu cho mục tiêu đã xác định.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu lớn với dữ liệu chỉ có dung lượng lớn** — tốc độ, độ đa dạng, độ tin cậy và giá trị cũng ảnh hưởng.
- **Nhầm Transparency với Availability** — che giấu vị trí lưu trữ không có nghĩa dịch vụ luôn sẵn sàng khi xảy ra lỗi.
- **Nhầm giảm dữ liệu với xóa ngẫu nhiên** — lấy mẫu, PCA, trích xuất và chọn đặc trưng có cơ chế khác nhau, mỗi cách có thể làm mất thông tin.
- **Nhầm song song hóa với khả năng chịu lỗi** — chia việc cho nhiều máy có thể tăng năng lực nhưng cần thiết kế phục hồi riêng.

## 10. Giải thích bằng lời của bạn

1. Dữ liệu lớn là gì, và tại sao không thể chỉ định nghĩa bằng ngưỡng dung lượng?
2. Dùng ví dụ của bạn để giải thích ít nhất ba đặc trưng trong 5V.
3. Bốn tầng công nghệ liên hệ thế nào từ lưu trữ đến quyết định?
4. Lời nguyền số chiều ảnh hưởng ra sao khi số biến tăng còn số mẫu giữ nguyên?

## 11. Câu hỏi ôn tập

### Câu 1

Định nghĩa nào phù hợp nhất với dữ liệu lớn?

A. Dữ liệu có nhiều cột hơn hàng và luôn được lưu trong bảng quan hệ.  
B. Dữ liệu quá lớn hoặc phức tạp để nền tảng truyền thống xử lý hiệu quả.  
C. Mọi dữ liệu được tạo ra bởi máy tính trong một ngày làm việc.  
D. Dữ liệu có giá trị kinh tế cao dù chưa cần lưu trữ hay phân tích.  

**Đáp án:** B. **Giải thích:** Dữ liệu lớn được nhận diện qua thách thức về quy mô hoặc độ phức tạp so với năng lực nền tảng truyền thống; nó không bị giới hạn ở bảng hay khoảng thời gian cụ thể.

### Câu 2

Một hệ thống tiếp nhận nhật ký sự kiện liên tục và phân tích gần thời điểm phát sinh. Đặc trưng 5V nào nổi bật nhất?

A. Veracity, vì mọi sự kiện chắc chắn đều chính xác.  
B. Value, vì nhật ký luôn tạo ra lợi ích kinh tế trực tiếp.  
C. Variety, vì mọi luồng đều chứa nhiều loại tệp.  
D. Velocity, vì dữ liệu phát sinh và cần được phân tích nhanh.  

**Đáp án:** D. **Giải thích:** Velocity nói về tốc độ tạo và phân tích dữ liệu; các đặc trưng khác có thể liên quan nhưng không được khẳng định trong tình huống.

### Câu 3

Thành phần nào thuộc tầng ứng dụng dữ liệu lớn?

A. Báo cáo hỗ trợ nhóm vận hành đưa ra quyết định.  
B. Lưu trữ mở rộng đặt trên hạ tầng đám mây.  
C. Hệ thống phân tán điều phối công việc tính toán.  
D. Quy trình làm sạch và biến đổi dữ liệu đầu vào.  

**Đáp án:** A. **Giải thích:** Báo cáo và BI đưa kết quả phân tích vào sử dụng. Lưu trữ thuộc quản lý, điều phối tính toán thuộc tầng nền tảng, còn làm sạch thường thuộc quy trình chuẩn bị dữ liệu.

### Câu 4

Một nhóm muốn tiếp nhận dữ liệu bảng lẫn văn bản từ nhiều lược đồ và bảo vệ trường nhạy cảm. Chọn các yêu cầu phù hợp nhất (chọn nhiều).

A. Chuẩn hóa cách hiểu trường dữ liệu và định dạng giữa các nguồn.  
B. Cấp quyền truy cập giống nhau cho mọi người dùng để giảm bước tích hợp.  
C. Xét an ninh và quyền riêng tư ngay trong thiết kế tích hợp.  
D. Loại bỏ kiểm tra chất lượng vì dữ liệu đến từ nhiều nguồn khác nhau.  

**Đáp án:** A, C. **Giải thích:** Tích hợp khả mở cần tiếp nhận nhiều định dạng, mô hình và lược đồ, đồng thời xử lý an ninh và quyền riêng tư. Cấp quyền giống nhau làm tăng rủi ro; bỏ kiểm tra chất lượng không giải quyết khác biệt giữa nguồn.

### Câu 5

Đúng hay sai: Nếu số chiều dữ liệu tăng trong khi số mẫu giữ nguyên, mô hình có thể khó học quy luật ổn định hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Không gian nhiều chiều thường cần nhiều mẫu hơn để được bao phủ; với số mẫu cố định, dữ liệu có thể thưa và khả năng khái quát có thể giảm.

### Câu 6

Hạn chế nào có thể gặp ở phương pháp song song, phân tán truyền thống như OpenMP hoặc MPI?

A. Không thể dùng nhiều luồng hoặc máy cho tính toán.  
B. Chỉ phù hợp với dữ liệu văn bản tự do.  
C. Có thể phức tạp, khó mở rộng và chịu lỗi kém nếu không được thiết kế phù hợp.  
D. Luôn đòi hỏi giảm dữ liệu xuống một mẫu duy nhất.  

**Đáp án:** C. **Giải thích:** Các phương pháp này có thể mạnh nhưng khó học và vận hành; mở rộng và chịu lỗi là thách thức. Những phương án còn lại nêu hạn chế không đúng.

### Câu 7

Nêu ngắn gọn một cách giảm dữ liệu hoặc số đặc trưng, cùng một giới hạn cần cân nhắc.

**Đáp án:** Lấy mẫu con có thể giảm số quan sát cần xử lý, nhưng mẫu chọn ra có thể bỏ sót nhóm hiếm. Cần xem dữ liệu còn đại diện cho câu hỏi phân tích hay không.

## 12. Tóm tắt kiến thức

- Dữ liệu lớn vượt khả năng xử lý hiệu quả của nền tảng truyền thống do khối lượng, tốc độ, đa dạng hoặc độ phức tạp.
- 5V gồm Volume, Velocity, Variety, Veracity và Value; dữ liệu nhiều không đồng nghĩa có giá trị.
- Bốn tầng công nghệ đi từ quản lý dữ liệu, nền tảng, phân tích đến ứng dụng và quyết định.
- Khả mở trong quản lý liên quan đến tăng quy mô, truy cập I/O, tính trong suốt và tính sẵn sàng.
- Tích hợp cần xử lý nhiều định dạng, mô hình, lược đồ, an ninh và quyền riêng tư.
- Có thể giảm dữ liệu, giảm số đặc trưng hoặc song song hóa; lời nguyền số chiều nhắc rằng tăng biến khi mẫu ít có thể làm học khó hơn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu.
- Khái niệm 5V của dữ liệu lớn.
- Apache Hadoop, Apache Spark và Apache Flink.
- Lời nguyền số chiều, phân tích thành phần chính và MapReduce.

## 14. Bài học tiếp theo

Học tiếp [Hadoop và HDFS](./02-hadoop-va-hdfs.md) để tìm hiểu cách nền tảng dữ liệu lớn tổ chức lưu trữ phân tán và hỗ trợ mở rộng.
