---
id: "gda-process--02"
title: "Sao chép, chuyển và thao tác dữ liệu: các mối đe dọa với tính toàn vẹn"
description: "Giải thích cách sao chép, chuyển và thao tác dữ liệu có thể làm giảm tính toàn vẹn, đồng thời biết kiểm tra và xử lý các hạn chế trước phân tích."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tinh-toan-ven", "quan-ly-du-lieu"]
objectives:
  - "Giải thích sao chép, chuyển và thao tác dữ liệu, đồng thời phân biệt các rủi ro của từng quá trình."
  - "Liệt kê các kiểm tra cần thực hiện để đánh giá tính toàn vẹn và mức độ phù hợp của dữ liệu."
  - "Nhận diện dữ liệu chưa sạch, trùng lặp và thiếu dữ liệu, rồi đề xuất bước xử lý phù hợp."
  - "Vận dụng quy trình kiểm tra đơn giản trước khi đưa dữ liệu vào phân tích."
prerequisites:
  - "Làm sạch dữ liệu và tính toàn vẹn của dữ liệu"
assessment: true
---

# Sao chép, chuyển và thao tác dữ liệu: các mối đe dọa với tính toàn vẹn

> [!SUMMARY] Tóm tắt nhanh
> Sao chép, chuyển và thao tác giúp dữ liệu sẵn sàng để phân tích, nhưng mỗi bước đều có thể làm dữ liệu thiếu, lệch hoặc không nhất quán. Bài này hướng dẫn cách nhận diện rủi ro, kiểm tra dữ liệu và chọn cách xử lý phù hợp với câu hỏi kinh doanh.

## 1. Tổng quan

Dữ liệu thường đi qua nhiều nơi và được nhiều người sử dụng trước khi phân tích. Trong quá trình đó, dữ liệu có thể được sao chép sang kho khác, chuyển giữa thiết bị hoặc biến đổi để dễ đọc hơn. Những thao tác này hữu ích, nhưng nếu bản sao không được cập nhật, quá trình chuyển bị ngắt hoặc phép biến đổi sai, kết quả phân tích có thể không còn đáng tin. Bài học nối tiếp [Làm sạch dữ liệu và tính toàn vẹn của dữ liệu](./01-lam-sach-du-lieu-va-tinh-toan-ven.md) và tập trung vào những rủi ro phát sinh khi dữ liệu được di chuyển và sử dụng.

## 2. Mục tiêu học tập

- [ ] Giải thích sao chép, chuyển và thao tác dữ liệu, đồng thời phân biệt các rủi ro của từng quá trình.
- [ ] Liệt kê các kiểm tra cần thực hiện để đánh giá tính toàn vẹn và mức độ phù hợp của dữ liệu.
- [ ] Nhận diện dữ liệu chưa sạch, trùng lặp và thiếu dữ liệu, rồi đề xuất bước xử lý phù hợp.
- [ ] Vận dụng quy trình kiểm tra đơn giản trước khi đưa dữ liệu vào phân tích.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Làm sạch dữ liệu và tính toàn vẹn của dữ liệu](./01-lam-sach-du-lieu-va-tinh-toan-ven.md), giới thiệu vì sao dữ liệu cần chính xác và đáng tin cậy. Hãy nhớ rằng dữ liệu cần được đánh giá theo mục đích sử dụng: một bảng có thể đúng về mặt định dạng nhưng vẫn không chứa thông tin cần thiết để trả lời câu hỏi kinh doanh. Trong bài này, **tính toàn vẹn dữ liệu** là độ chính xác, tính đầy đủ, nhất quán và độ tin cậy của dữ liệu trong suốt vòng đời của nó.

## 4. Thử đoán trước

1. Nếu hai nhóm dùng hai bản sao được cập nhật vào những ngày khác nhau, điều gì có thể xảy ra với kết quả của họ?
2. Tệp được chuyển giữa hai máy tính bị gián đoạn thì nên kiểm tra điều gì trước?
3. Nếu một khách hàng xuất hiện hai lần, phép tính tổng số khách có thể bị ảnh hưởng thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Sao chép dữ liệu

**Sao chép dữ liệu** là lưu trữ dữ liệu ở nhiều vị trí khác nhau. Việc này có thể hỗ trợ chia sẻ, dự phòng hoặc làm việc trên một bản riêng. Rủi ro xuất hiện khi các bản được tạo ở thời điểm khác nhau hoặc nằm ở nơi khác nhau mà không được đồng bộ. Một người có thể phân tích bản mới, người khác lại dùng bản cũ; hai kết luận khi đó không dựa trên cùng dữ liệu.

### 5.2. Chuyển dữ liệu

**Chuyển dữ liệu** là sao chép dữ liệu từ thiết bị lưu trữ này sang bộ nhớ khác, hoặc từ máy tính này sang máy tính khác. Nếu quá trình chuyển bị gián đoạn, tập dữ liệu nhận được có thể không hoàn chỉnh và không đủ để đáp ứng nhu cầu phân tích. Vì vậy, cần xác nhận tệp đã chuyển xong và nội dung nhận được có vẻ đầy đủ trước khi sử dụng.

### 5.3. Thao tác dữ liệu

**Thao tác dữ liệu** là thay đổi dữ liệu để dữ liệu có tổ chức và dễ đọc hơn. Ví dụ, chuẩn hóa cách ghi ngày tháng hoặc sắp xếp trường theo cấu trúc chung. Thao tác đúng giúp phân tích hiệu quả hơn; thao tác sai có thể đổi nghĩa, làm mất thông tin hoặc gây lỗi trong kết quả. Định dạng nhất quán đặc biệt quan trọng khi gộp dữ liệu từ nhiều quốc gia.

### 5.4. So sánh ba quá trình

| Quá trình | Việc thực hiện | Rủi ro chính | Kiểm tra nên làm |
|---|---|---|---|
| Sao chép | Lưu dữ liệu ở nhiều vị trí | Các bản không đồng bộ | Xác định bản nào mới và dùng bản nào |
| Chuyển | Đưa dữ liệu sang bộ nhớ hoặc máy tính khác | Tập dữ liệu nhận bị thiếu do gián đoạn | Kiểm tra tệp và mức độ đầy đủ |
| Thao tác | Thay đổi để dữ liệu có tổ chức, dễ đọc | Biến đổi sai làm lệch dữ liệu | Đối chiếu trước và sau biến đổi |

### 5.5. Kiểm tra tính toàn vẹn và mức độ phù hợp

Kiểm tra tính toàn vẹn nhằm xác định dữ liệu có lỗi hay chưa hoàn chỉnh hay không. Việc này hỗ trợ tăng độ chính xác của phân tích và quyết định kinh doanh. Đồng thời, dữ liệu phải phù hợp với mục tiêu kinh doanh: nó cần phản ánh đúng thông tin cần thiết để trả lời câu hỏi, nếu không có thể tạo ra sai lệch không mong muốn. Nếu dữ liệu hiện có chưa đáp ứng mục tiêu, hãy tìm nguồn dữ liệu thay thế hoặc dữ liệu bổ sung.

### 5.6. Hạn chế ảnh hưởng phân tích

Dữ liệu chưa được làm sạch có thể chứa lỗi hoặc chưa được chuẩn bị đúng cách; hãy làm sạch trước khi sử dụng. Dữ liệu trùng lặp, chẳng hạn cùng một khách hàng xuất hiện nhiều lần, có thể làm sai lệch các phép đếm hoặc trung bình. Cần xem xét định dạng dữ liệu và điều chỉnh cách tính trung bình để tránh kết quả sai lệch. Dữ liệu thiếu, chẳng hạn chỉ có vài tháng quan sát khi câu hỏi đòi hỏi xu hướng dài hơn, có thể buộc nhà phân tích thay đổi quy trình phân tích.

## 6. Giải thích chi tiết

Các rủi ro này khác nhau về nguyên nhân. Với bản sao, vấn đề là có nhiều phiên bản không đồng nhất. Với chuyển dữ liệu, vấn đề là tệp đích có thể bị thiếu nội dung. Với thao tác dữ liệu, vấn đề là biến đổi hoặc sắp xếp có thể làm thay đổi ý nghĩa. Một quy trình kiểm tra nên hỏi: dữ liệu đến từ đâu, bản nào đang dùng, quá trình chuyển đã hoàn tất chưa, thay đổi nào đã được thực hiện, và dữ liệu có trả lời đúng câu hỏi không?

> [!TIP] Kiểm tra phiên bản
> Khi nhận dữ liệu từ đồng nghiệp, ghi nhận tên bản hoặc thời điểm cập nhật mà nhóm thống nhất sử dụng. Như vậy, khi kết quả khác nhau, nhóm có thể kiểm tra liệu mọi người có dùng cùng một phiên bản hay không.

> [!WARNING] Cẩn trọng với trùng lặp
> Không xóa các dòng chỉ vì chúng trông giống nhau. Trước tiên, xác định đơn vị quan sát và trường định danh. Hai giao dịch giống nhau có thể là hai lần mua thực sự; ngược lại, cùng một khách hàng bị ghi lặp có thể làm sai số khách hàng duy nhất.

> [!NOTE] Chọn xử lý theo mục tiêu
> Dữ liệu thiếu không phải lúc nào cũng có cùng cách xử lý. Nếu thiếu dữ liệu làm mục tiêu không thể trả lời đáng tin cậy, hãy tìm dữ liệu bổ sung hoặc điều chỉnh quy trình phân tích và nêu rõ giới hạn.

Một kiểm tra tốt không chỉ xem dữ liệu có vẻ gọn gàng hay không. Hãy so sánh dữ liệu với mục tiêu kinh doanh, xác định độ bao phủ cần thiết, rồi kiểm tra các trường quan trọng. Việc chuyển mọi ngày tháng về một định dạng chung có thể giúp so sánh dữ liệu quốc tế, nhưng cần chọn định dạng rõ ràng để tránh nhầm ngày với tháng. Giữ lại bản gốc hoặc lưu lại quy tắc biến đổi giúp người khác hiểu được kết quả.

## 7. Ví dụ minh họa

Giả sử một công ty muốn tính số khách hàng đăng ký theo tháng, rồi gộp hồ sơ từ nhiều khu vực.

1. **Xác định câu hỏi.** Công ty cần số khách hàng đăng ký theo tháng, không phải số dòng trong bảng. Vì vậy cần biết mã khách hàng và ngày đăng ký.
2. **Kiểm tra bản sao.** Hai nhóm nhận bảng từ hai thư mục khác nhau. Họ xác định ngày cập nhật và thống nhất bản đang dùng, để tránh phân tích hai phiên bản không đồng bộ.
3. **Kiểm tra chuyển dữ liệu.** Sau khi chép bảng sang kho phân tích, họ xem tệp có mở được và các trường quan trọng có đủ dữ liệu hay không. Nếu tệp bị ngắt giữa chừng, họ chuyển lại trước khi phân tích.
4. **Chuẩn hóa ngày tháng.** Các vùng đang ghi ngày theo định dạng khác nhau. Họ đổi tất cả ngày tháng về cùng một định dạng đã xác định, rồi kiểm tra một số dòng với dữ liệu ban đầu để đảm bảo ngày không bị đảo.
5. **Kiểm tra trùng và thiếu.** Họ dò mã khách hàng lặp. Nếu mục tiêu là đếm khách hàng, một khách bị lặp không nên tự động tính thành hai khách; họ xác minh bản ghi rồi chọn cách tính phù hợp. Nếu chỉ có vài tháng dữ liệu nhưng cần đánh giá cả năm, họ tìm dữ liệu bổ sung hoặc điều chỉnh phạm vi phân tích.

Lý do đi theo thứ tự này là để không biến đổi một tập dữ liệu sai phiên bản hoặc chưa đầy đủ. Kết quả chỉ có ý nghĩa khi dữ liệu vừa toàn vẹn vừa phù hợp với câu hỏi.

## 8. Thực hành

Một bảng có các cột mã khách hàng, quốc gia và ngày đăng ký. Hai nhóm có bản sao khác ngày cập nhật; tệp vừa chuyển sang máy tính phân tích có thể bị thiếu một phần; ngày tháng có nhiều định dạng; và một mã khách hàng xuất hiện hai lần. Hãy viết một kế hoạch kiểm tra trước khi tính số khách hàng đăng ký theo tháng.

- [ ] Nêu cách chọn bản dữ liệu đang dùng.
- [ ] Nêu kiểm tra để phát hiện việc chuyển không hoàn chỉnh.
- [ ] Nêu cách xử lý khác định dạng ngày tháng.
- [ ] Giải thích cách xác minh bản ghi lặp và ảnh hưởng đến phép đếm.
- [ ] Nêu việc cần làm nếu dữ liệu chỉ bao phủ vài tháng nhưng mục tiêu rộng hơn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thống nhất bản sao theo thời điểm cập nhật và xác nhận mọi người dùng cùng bản. Kiểm tra tệp đã chuyển đầy đủ, có thể mở và có các trường cần thiết. Chuẩn hóa ngày tháng về cùng định dạng rồi đối chiếu với dữ liệu ban đầu. Xác minh bản ghi lặp bằng mã khách hàng và thông tin liên quan; nếu đếm khách hàng, tránh tính một người thành hai chỉ vì có hai dòng. Nếu dữ liệu chỉ có vài tháng, tìm dữ liệu bổ sung hoặc điều chỉnh quy trình và giới hạn câu hỏi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm sao chép với chuyển dữ liệu** — sao chép tạo bản ở nhiều vị trí; chuyển đưa dữ liệu sang bộ nhớ hoặc máy tính khác và có thể bị gián đoạn.
- **Nhầm thao tác với làm cho dữ liệu đúng** — sắp xếp hoặc đổi định dạng chỉ giúp tổ chức; vẫn cần xác minh rằng phép biến đổi không làm sai ý nghĩa.
- **Nhầm số dòng với số khách hàng** — dòng lặp có thể làm tăng số đếm; cần xét mã định danh và mục tiêu phân tích.
- **Nhầm dữ liệu đủ về số lượng với dữ liệu phù hợp** — một bảng lớn vẫn có thể thiếu trường cần thiết hoặc không phản ánh câu hỏi kinh doanh.

## 10. Giải thích bằng lời của bạn

1. Sao chép dữ liệu là gì và vì sao các bản sao có thể không nhất quán?
2. Chuyển dữ liệu bị gián đoạn có thể gây hậu quả gì?
3. Vì sao thao tác dữ liệu có ích nhưng vẫn có thể làm giảm tính toàn vẹn?
4. Nếu dữ liệu không phù hợp với mục tiêu, bạn sẽ kiểm tra hoặc tìm bổ sung điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Điền vào chỗ trống: ______ bao gồm độ chính xác, tính đầy đủ, nhất quán và độ tin cậy của dữ liệu trong suốt vòng đời của nó.

A. Chuyển dữ liệu  
B. Tính toàn vẹn dữ liệu  
C. Thao tác dữ liệu  
D. Sao chép dữ liệu  

**Đáp án:** B. **Giải thích:** Tính toàn vẹn bao quát các thuộc tính nêu trong câu hỏi. Các lựa chọn còn lại là hoạt động thực hiện với dữ liệu.

### Câu 2

Quy trình nào được dùng để sắp xếp dữ liệu có tổ chức và dễ đọc hơn?

A. Đồng nhất dữ liệu  
B. Chuyển dữ liệu  
C. Thao tác dữ liệu  
D. Sao chép dữ liệu  

**Đáp án:** C. **Giải thích:** Thao tác dữ liệu là thay đổi dữ liệu để tổ chức và đọc thuận tiện hơn. Chuyển và sao chép lần lượt đưa dữ liệu sang nơi khác và lưu ở nhiều vị trí.

### Câu 3

Một công ty gộp dữ liệu từ các quốc gia dùng định dạng ngày tháng khác nhau. Hành động nào cải thiện tính nhất quán?

A. Giữ nguyên mọi định dạng  
B. Loại bỏ ngày tháng không quen thuộc  
C. Sắp xếp dữ liệu theo quốc gia  
D. Đổi tất cả ngày tháng về cùng định dạng  

**Đáp án:** D. **Giải thích:** Một định dạng thống nhất giúp so sánh và phân tích ngày tháng nhất quán. Cần kiểm tra để tránh đổi nhầm ngày và tháng.

### Câu 4

Bảng dưới có một hàng tiêu đề và bảy hàng dữ liệu. Nếu tính hàng dữ liệu là các hàng từ trên xuống, không kể tiêu đề, vấn đề nào xuất hiện ở hàng dữ liệu 2 và 7?

| First | Last | CustID |
|---|---|---|
| Douglas | Pool | 10794 |
| Ronnie | Mazlan | 10351 |
| Tonya | Butcher | 10990 |
| Yanni | Morningside | 10184 |
| Eliza | Fe | 10212 |
| Travis | Tatien | 10746 |
| Ronnie | Mazlan | 10351 |

A. Thiếu dữ liệu  
B. Lỗi hệ thống  
C. Virus dữ liệu  
D. Dữ liệu trùng lặp  

**Đáp án:** D. **Giải thích:** Ronnie Mazlan với CustID 10351 xuất hiện ở cả hàng dữ liệu 2 và 7. Đây là một cặp bản ghi trùng lặp trong bảng.

### Câu 5

Tệp dữ liệu vừa được chuyển sang máy tính mới nhưng quá trình chuyển có thể đã bị gián đoạn. Việc nào nên làm trước khi phân tích?

A. Xác nhận tệp và dữ liệu đã chuyển đầy đủ  
B. Đổi tên mọi cột  
C. Xóa các dòng cuối tệp  
D. Tính trung bình ngay  

**Đáp án:** A. **Giải thích:** Chuyển bị gián đoạn có thể khiến tập dữ liệu không hoàn chỉnh. Cần xác minh độ đầy đủ trước khi phân tích.

### Câu 6

Một khách hàng xuất hiện hai lần trong dữ liệu dùng để tính số khách hàng duy nhất. (Chọn nhiều.) Việc nào phù hợp?

A. Kiểm tra mã định danh và xác minh hai dòng  
B. Cộng cả hai dòng thành hai khách mà không kiểm tra  
C. Xem xét cách tính để tránh làm sai số khách hàng  
D. Xóa mọi dòng có tên giống nhau ngay lập tức  

**Đáp án:** A, C. **Giải thích:** Cần xác minh bản ghi và điều chỉnh phép tính theo đơn vị khách hàng. Tên giống nhau chưa đủ để kết luận trùng, và không nên đếm đôi mà không kiểm tra.

### Câu 7

Dữ liệu chỉ có vài tháng quan sát trong khi câu hỏi cần đánh giá xu hướng cả năm. Hãy nêu hai hướng xử lý phù hợp và giải thích ngắn gọn vì sao không nên kết luận cho cả năm ngay.

**Đáp án:** Có thể tìm dữ liệu bổ sung để bao phủ cả năm hoặc điều chỉnh quy trình và phạm vi phân tích. Vài tháng dữ liệu chưa đủ để hỗ trợ kết luận đáng tin cậy về xu hướng cả năm.

### Câu 8

Đúng hay sai: Dữ liệu được sắp xếp gọn gàng thì chắc chắn đã phù hợp với mục tiêu kinh doanh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tổ chức dữ liệu không đảm bảo dữ liệu phản ánh đúng thông tin cần thiết để trả lời câu hỏi. Cần đánh giá riêng tính toàn vẹn và mức độ phù hợp.

## 12. Tóm tắt kiến thức

- Sao chép dữ liệu lưu dữ liệu ở nhiều vị trí; các bản tạo ở thời điểm khác nhau có thể không đồng bộ.
- Chuyển dữ liệu đưa dữ liệu sang bộ nhớ hoặc máy tính khác; gián đoạn có thể làm tập dữ liệu nhận không hoàn chỉnh.
- Thao tác dữ liệu giúp dữ liệu có tổ chức, dễ đọc, nhưng lỗi biến đổi có thể ảnh hưởng hiệu quả và tính toàn vẹn.
- Kiểm tra dữ liệu đầy đủ, hợp lệ, không lỗi và phù hợp với mục tiêu kinh doanh; tìm nguồn thay thế hoặc dữ liệu bổ sung nếu cần.
- Dữ liệu chưa sạch, trùng lặp và thiếu dữ liệu có thể làm lệch kết quả; chọn cách xử lý theo câu hỏi phân tích.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Dữ liệu không đủ: nhận biết và cách xử lý](./03-du-lieu-khong-du-va-cach-xu-ly.md) để học cách nhận diện mức độ thiếu dữ liệu và chọn hướng xử lý phù hợp.
