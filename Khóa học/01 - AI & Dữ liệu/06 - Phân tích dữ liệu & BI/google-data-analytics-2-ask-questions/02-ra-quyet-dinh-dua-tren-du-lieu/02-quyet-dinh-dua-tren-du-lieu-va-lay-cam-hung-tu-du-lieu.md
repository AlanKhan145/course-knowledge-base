---
id: "gda-ask--08"
title: "Quyết định dựa trên dữ liệu và quyết định lấy cảm hứng từ dữ liệu"
description: "Phân biệt hai cách ra quyết định, nhận diện giới hạn của dữ liệu và vận dụng chúng vào tình huống kinh doanh."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ra-quyet-dinh", "du-lieu"]
objectives:
  - "Giải thích vai trò của dữ liệu và phân tích dữ liệu trong quyết định kinh doanh."
  - "So sánh quyết định dựa trên dữ liệu với quyết định lấy cảm hứng từ dữ liệu."
  - "Nhận diện giới hạn về độ đầy đủ, chất lượng, cách đo và thiên kiến của dữ liệu."
  - "Vận dụng hai cách tiếp cận để đề xuất bước cải thiện phù hợp trong tình huống cụ thể."
prerequisites:
  - "Sức mạnh của dữ liệu: quyết định lớn nhỏ, định lượng, định tính và chỉ số"
assessment: true
---

# Quyết định dựa trên dữ liệu và quyết định lấy cảm hứng từ dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu giúp tổ chức đưa ra quyết định có căn cứ, nhưng dữ liệu sẵn có không phải lúc nào cũng đầy đủ hoặc phản ánh hết trải nghiệm con người. Bài này phân biệt việc để dữ liệu định hướng quyết định với việc dùng dữ liệu làm điểm khởi đầu cho một đánh giá rộng hơn.

## 1. Tổng quan
Doanh nghiệp thường phải chọn giữa nhiều phương án, từ thay đổi một trang web đến cải thiện quy trình phục vụ khách hàng. Dữ liệu có thể làm rõ điều gì đang xảy ra và phương án nào đạt kết quả đo được. Tuy nhiên, chỉ nhìn vào con số có thể bỏ qua bối cảnh, trải nghiệm và những yếu tố khó đo. Bài này tiếp nối bài [Sức mạnh của dữ liệu: quyết định lớn nhỏ, định lượng, định tính và chỉ số](./01-suc-manh-cua-du-lieu-trong-quyet-dinh.md), rồi chuẩn bị cho việc kết hợp dữ liệu định lượng và định tính ở bài kế tiếp.

## 2. Mục tiêu học tập
- [ ] Giải thích dữ liệu, phân tích dữ liệu và vai trò của chúng trong quyết định.
- [ ] So sánh quyết định dựa trên dữ liệu và quyết định lấy cảm hứng từ dữ liệu.
- [ ] Nêu các giới hạn và nguy cơ khi phụ thuộc vào dữ liệu.
- [ ] Phân tích ví dụ và chọn cách tiếp cận phù hợp với mục tiêu.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ các phân biệt ở bài [Sức mạnh của dữ liệu: quyết định lớn nhỏ, định lượng, định tính và chỉ số](./01-suc-manh-cua-du-lieu-trong-quyet-dinh.md). **Dữ liệu (data)** là tập hợp các sự kiện; **phân tích dữ liệu (data analysis)** là quá trình xem xét dữ liệu để tìm mẫu hình và hiểu biết có ý nghĩa. Phân tích cung cấp thông tin để con người giải quyết vấn đề và đưa ra quyết định thông minh hơn.

## 4. Thử đoán trước
1. Nếu thử nghiệm cho thấy một thiết kế web bán được nhiều sản phẩm hơn, doanh nghiệp đã có đủ căn cứ để triển khai chưa?
2. Vì sao điểm hài lòng cao vẫn có thể che khuất vấn đề trong trải nghiệm khách hàng?
3. Khi một hệ thống đo lường không ghi lại được trải nghiệm quan trọng, nhà phân tích nên làm gì?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu biến sự kiện thành thông tin hữu ích
Dữ liệu là sự kiện được thu thập. Khi phân tích, ta tìm các mẫu hình, so sánh và mối liên hệ để thu được hiểu biết có thể hướng dẫn hành động. Vai trò nhà phân tích là cung cấp thông tin cho doanh nghiệp để giải quyết vấn đề và quyết định; điều đó đòi hỏi học các loại dữ liệu và cách xử lý chúng.

Dữ liệu hiện diện trong nhiều hoạt động thường ngày. Chẳng hạn, khi tìm “nhà hàng gần tôi” rồi sắp xếp kết quả theo đánh giá, bạn đang dùng dữ liệu đánh giá để chọn nơi có vẻ phù hợp. Doanh nghiệp cũng thường xuyên dùng dữ liệu để cải thiện quyết định.

Tài liệu khóa học của Google nêu rằng 90% dữ liệu thế giới được tạo ra trong vài năm trước thời điểm tài liệu được biên soạn. Đây là con số có mốc thời gian trong tài liệu khóa học, không nên hiểu như số liệu cập nhật hiện nay. Lượng dữ liệu tăng có thể giúp giải quyết những vấn đề lớn hơn, nhưng chỉ khi thu thập có trách nhiệm và chuyển dữ liệu thành kiến thức có ích.

### 5.2. Hai cách để đưa ra quyết định
**Ra quyết định dựa trên dữ liệu (data-driven decision-making)** là sử dụng sự kiện và thông tin thực tế để định hướng chiến lược kinh doanh. Người ra quyết định xác định mục tiêu, thu thập dữ liệu liên quan, phân tích kết quả rồi chọn phương án có bằng chứng ủng hộ.

**Ra quyết định lấy cảm hứng từ dữ liệu (data-inspired decision-making)** cũng dùng dữ liệu, đồng thời mở rộng đánh giá sang những ý tưởng và yếu tố khác. Người ra quyết định có thể so sánh với các khái niệm liên quan, cân nhắc cảm nhận và trải nghiệm, cũng như phẩm chất khó đo lường. Dữ liệu tạo điểm tựa để suy nghĩ rộng hơn, thay vì tự nó quyết định toàn bộ câu trả lời.

| Khía cạnh | Dựa trên dữ liệu | Lấy cảm hứng từ dữ liệu |
|---|---|---|
| Câu hỏi trọng tâm | Phương án nào được dữ liệu đo lường ủng hộ? | Dữ liệu gợi ý điều gì và còn yếu tố nào cần cân nhắc? |
| Vai trò của con số | Là căn cứ chính để chọn phương án | Là một phần của đánh giá rộng hơn |
| Bằng chứng bổ sung | Có thể tập trung vào chỉ số và phép so sánh | Có thể thêm trải nghiệm, phỏng vấn và bối cảnh |
| Lưu ý | Phụ thuộc vào dữ liệu có sẵn và cách đo | Vẫn cần kiểm tra bằng chứng, tránh quyết định tùy tiện |

### 5.3. Dữ liệu có giới hạn
Nhà phân tích có thể không được truy cập toàn bộ dữ liệu cần thiết. Các chương trình hoặc nhóm khác nhau cũng có thể đo cùng một khái niệm theo cách khác nhau, khiến kết quả khó so sánh. Quyết định dựa trên dữ liệu bị giới hạn bởi số lượng và chất lượng dữ liệu sẵn có. Nếu dữ liệu đủ và đáng tin, cách tiếp cận này có thể cải thiện đáng kể quyết định. Nếu dữ liệu thiếu hoặc thiên lệch, nó có thể dẫn người ra quyết định tới kết luận sai.

### 5.4. Khi chỉ nhìn vào dữ liệu chưa đủ
Phụ thuộc hoàn toàn vào dữ liệu có thể khiến tổ chức quá coi trọng quá khứ, bỏ qua hiểu biết định tính hoặc không nhận ra thiên lệch từ khâu thu thập và phân tích. Dữ liệu lịch sử hữu ích để hiểu điều đã xảy ra, nhưng không bảo đảm tương lai giống hệt. Một chỉ số có thể cho biết mức độ xảy ra, trong khi lời kể của người dùng giúp giải thích nguyên nhân hoặc tác động.

## 6. Giải thích chi tiết

### 6.1. Khi nào chọn hướng dựa trên dữ liệu?
Cách tiếp cận dựa trên dữ liệu phù hợp khi mục tiêu có thể diễn đạt rõ, có chỉ số liên quan và các phương án có thể so sánh công bằng. Ví dụ, nếu muốn biết giao diện nào tạo ra nhiều đơn hàng hơn, ta có thể thử nghiệm hai phiên bản và đo lượng đơn hàng trong cùng điều kiện. Cần xem xét cách phân bổ người dùng, thời gian thử, các yếu tố khác có thể ảnh hưởng, và liệu chỉ số bán hàng có phản ánh mục tiêu thực sự hay không.

### 6.2. Khi nào mở rộng thành quyết định lấy cảm hứng từ dữ liệu?
Khi quyết định liên quan đến trải nghiệm, sự tin cậy, khả năng tiếp cận hoặc chất lượng khó quy thành một con số, hãy dùng dữ liệu như điểm khởi đầu. Đọc phản hồi, trao đổi với người trực tiếp thực hiện công việc và đặt kết quả vào bối cảnh. Ý kiến không tự động đúng hơn dữ liệu; chúng cần được xem xét có hệ thống, đối chiếu với bằng chứng và lưu ý ai chưa được lắng nghe.

> [!TIP] Ghép số với lý do
> Chỉ số định lượng cho biết mức độ hoặc xu hướng. Câu trả lời mở và phỏng vấn thường giúp tìm hiểu vì sao xu hướng đó xuất hiện. Hãy xác định câu hỏi cần trả lời trước khi chọn cách thu thập.

> [!WARNING] Coi chừng thiên lệch
> Một tập dữ liệu lớn vẫn có thể không đại diện cho tất cả mọi người. Kiểm tra ai được ghi nhận, ai vắng mặt, cách đo có nhất quán không và quy trình phân tích có thể ưu tiên nhóm nào.

### 6.3. Thu thập có trách nhiệm, không chỉ thu thập nhiều
Nhiều dữ liệu không đồng nghĩa với hiểu biết tốt. Trước khi thu thập, cần biết dữ liệu nào thực sự cần thiết, mục đích sử dụng là gì và cách bảo vệ người cung cấp dữ liệu. Sau đó kiểm tra chất lượng, định nghĩa chỉ số và giới hạn tiếp cận. Chuyển dữ liệu thành kiến thức đòi hỏi đặt câu hỏi đúng, phân tích cẩn thận và trình bày giới hạn rõ ràng.

Tại Google, các ví dụ trong tài liệu khóa học gồm dùng dữ liệu để giảm năng lượng tiêu thụ ở trung tâm dữ liệu; phân tích dữ liệu với trí tuệ nhân tạo được nêu là giúp giảm hơn 40% năng lượng. Tài liệu cũng nêu việc phân tích dữ liệu đơn xin việc, phỏng vấn và quy trình định hướng nhân viên mới để cải thiện tuyển dụng và định hướng. Những ví dụ này cho thấy dữ liệu có thể hỗ trợ cả vận hành lẫn quy trình nhân sự; chúng không có nghĩa rằng một chỉ số đơn lẻ đủ để quyết định mọi thay đổi.

> [!NOTE] Con số có thời điểm
> Mức hơn 40% và con số 90% được nêu theo tài liệu khóa học của Google. Hãy hiểu đây là số liệu được tài liệu dẫn lại, có thể đã cũ, không phải khẳng định về mức hiện tại.

## 7. Ví dụ minh họa
Một cửa hàng trực tuyến cân nhắc thay giao diện trang bán widget. Nhóm tin rằng thiết kế mới sẽ giúp nhiều khách mua hàng hơn.

1. **Nêu quyết định cần đưa ra.** Chọn giữ trang cũ hay triển khai trang mới. Mục tiêu là cải thiện doanh số bán widget.
2. **Thiết kế phép so sánh.** Trong hai tuần, một nửa khách truy cập được đưa tới trang cũ, nửa còn lại tới trang mới. Cách chia nhóm cần tránh để một phiên bản chỉ nhận một loại khách khác biệt rõ rệt.
3. **Thu thập dữ liệu.** Ghi lại lượng khách truy cập và số widget bán được ở mỗi phiên bản. Chỉ biết số lượng bán mà không biết lượng khách có thể gây so sánh sai.
4. **Phân tích kết quả.** So sánh kết quả bán hàng trong hai nhóm và kiểm tra liệu cách đo có nhất quán. A/B testing là ví dụ đơn giản về việc thu thập dữ liệu để định hướng quyết định.
5. **Đưa ra quyết định có điều kiện.** Nếu trang mới hoạt động tốt hơn theo mục tiêu doanh số, doanh nghiệp có căn cứ để tự tin triển khai. Trước khi áp dụng rộng, vẫn nên kiểm tra các giới hạn như thời gian thử ngắn, nhóm khách chưa đại diện hoặc tác động tới trải nghiệm khác.

Ví dụ thứ hai: một trung tâm hỗ trợ muốn cải thiện trải nghiệm khách hàng. Trung tâm thu thập điểm **CSAT (customer satisfaction score, điểm hài lòng khách hàng)** theo thang từ 1 đến 10, cùng mô tả định tính của khách hàng về trải nghiệm. Quản lý xem các điểm số, đọc từng mô tả và phỏng vấn nhân viên hỗ trợ. Sau đó, họ xác định điều cần cải thiện nhất để nâng sự hài lòng. Quyết định này lấy cảm hứng từ dữ liệu: CSAT là căn cứ quan trọng, còn lời khách hàng và góc nhìn của nhân viên định hình cách hành động.

## 8. Thực hành
**Tình huống:** Một thư viện muốn tăng số lượt gia hạn sách đúng hạn. Họ có thống kê gia hạn theo ngày và phản hồi tự do của bạn đọc. Hãy lập đề xuất ngắn.

- [ ] Viết rõ quyết định cần đưa ra và mục tiêu cần cải thiện.
- [ ] Chọn ít nhất một chỉ số định lượng phù hợp.
- [ ] Nêu dữ liệu định tính hoặc góc nhìn bổ sung cần xem xét.
- [ ] Ghi một giới hạn hoặc nguy cơ thiên lệch có thể ảnh hưởng kết luận.
- [ ] Kết luận bạn đang dùng hướng dựa trên dữ liệu hay lấy cảm hứng từ dữ liệu, và vì sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đo tỷ lệ gia hạn đúng hạn trong một khoảng thời gian xác định và so sánh theo nhóm hoặc thời điểm. Đọc phản hồi để biết bạn đọc gặp trở ngại gì, chẳng hạn không nhận được nhắc hạn hoặc không hiểu cách gia hạn; cần xác minh bằng dữ liệu thay vì mặc định. Kiểm tra xem hệ thống có ghi nhận đầy đủ gia hạn trực tuyến lẫn tại quầy không. Vì trải nghiệm và nguyên nhân khó khăn cũng quan trọng, đề xuất nên lấy cảm hứng từ dữ liệu: kết hợp chỉ số với phản hồi trước khi chọn giải pháp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm dữ liệu với phân tích dữ liệu** — dữ liệu là tập hợp sự kiện; phân tích là quá trình tìm mẫu hình và hiểu biết từ chúng.
- **Nhầm quyết định dựa trên dữ liệu với quyết định lấy cảm hứng từ dữ liệu** — cách thứ nhất để bằng chứng đo lường định hướng lựa chọn; cách thứ hai dùng dữ liệu cùng bối cảnh và yếu tố khó đo.
- **Nhầm nhiều dữ liệu với dữ liệu tốt** — số lượng không khắc phục được dữ liệu thiếu, đo không nhất quán hoặc thiên lệch.
- **Nhầm tương quan quan sát được với lời giải thích đầy đủ** — chỉ số có thể cho thấy điều gì thay đổi mà chưa giải thích vì sao.

## 10. Giải thích bằng lời của bạn
Hãy tự viết vài câu trả lời cho các gợi ý sau vào ghi chú cá nhân:
1. Dữ liệu là gì, và phân tích dữ liệu làm gì với dữ liệu đó?
2. Khác biệt cốt lõi giữa hai cách ra quyết định là gì?
3. Một giới hạn của dữ liệu có thể làm thay đổi quyết định như thế nào?
4. Trong tình huống nào bạn sẽ bổ sung phỏng vấn hoặc phản hồi định tính?

## 11. Câu hỏi ôn tập

### Câu 1
Cách mô tả nào phù hợp nhất với dữ liệu?

A. Một tập hợp các sự kiện  
B. Một kết luận đã được kiểm chứng  
C. Một chiến lược kinh doanh hoàn chỉnh  
D. Một dự đoán chắc chắn về tương lai  

**Đáp án:** A. **Giải thích:** Dữ liệu là tập hợp các sự kiện; kết luận và chiến lược hình thành qua diễn giải, phân tích và quyết định.

### Câu 2
Phân tích dữ liệu chủ yếu giúp làm gì?

A. Thay thế mọi phán đoán của con người  
B. Tiết lộ mẫu hình và hiểu biết quan trọng trong dữ liệu  
C. Bảo đảm mọi dự đoán đều đúng  
D. Tạo dữ liệu mà không cần thu thập  

**Đáp án:** B. **Giải thích:** Phân tích giúp tìm mẫu hình và hiểu biết; nó không loại bỏ bất định hoặc thay thế mọi quyết định của con người.

### Câu 3
Vai trò chính của phân tích dữ liệu trong tổ chức là gì?

A. Bảo đảm doanh thu luôn tăng  
B. Loại bỏ mọi bất đồng trong nhóm  
C. Cung cấp thông tin để đưa ra quyết định thông minh hơn  
D. Thay thế việc xác định mục tiêu kinh doanh  

**Đáp án:** C. **Giải thích:** Phân tích cung cấp thông tin hỗ trợ giải quyết vấn đề và quyết định, không bảo đảm kết quả hay thay thế mục tiêu.

### Câu 4
Một người tìm “nhà hàng gần tôi” rồi sắp xếp kết quả theo đánh giá để chọn nơi ăn. Đây là ví dụ về điều gì?

A. Thu thập dữ liệu mà không dùng dữ liệu  
B. Ra quyết định chỉ dựa trên phỏng vấn  
C. Kiểm tra chất lượng dữ liệu nhân sự  
D. Dùng dữ liệu đánh giá để hỗ trợ quyết định  

**Đáp án:** D. **Giải thích:** Người đó dùng đánh giá như một căn cứ để chọn nhà hàng; các lựa chọn khác không mô tả hành động này.

### Câu 5
Ai thường xuyên dùng dữ liệu để đưa ra quyết định tốt hơn?

A. Chỉ các nhà phân tích chuyên nghiệp  
B. Doanh nghiệp  
C. Chỉ cơ quan nghiên cứu  
D. Chỉ người làm công nghệ  

**Đáp án:** B. **Giải thích:** Doanh nghiệp thường dùng dữ liệu trong quyết định; nhà phân tích hỗ trợ quá trình đó nhưng không phải nhóm duy nhất có thể sử dụng dữ liệu.

### Câu 6
(chọn nhiều) Những nguy cơ nào có thể xuất hiện khi hoàn toàn phụ thuộc vào quyết định dựa trên dữ liệu?

A. Quá phụ thuộc vào dữ liệu lịch sử  
B. Bỏ qua hiểu biết định tính  
C. Chắc chắn xóa bỏ mọi thiên kiến  
D. Thiên lệch trong thu thập hoặc phân tích dữ liệu  

**Đáp án:** A, B, D. **Giải thích:** Dữ liệu lịch sử, góc nhìn định tính bị bỏ qua và thiên lệch trong quy trình đều là nguy cơ; dùng dữ liệu không tự động xóa thiên kiến.

### Câu 7
Đúng hay sai: Nếu doanh nghiệp có nhiều dữ liệu, quyết định dựa trên dữ liệu luôn chính xác.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Số lượng lớn không bảo đảm chất lượng hay tính đại diện. Dữ liệu thiếu hoặc thiên lệch vẫn có thể dẫn đến vấn đề.

### Câu 8
Hai chương trình đo cùng một kết quả theo định nghĩa khác nhau. Giới hạn nào cần được xử lý trước khi so sánh?

A. Không có đủ tên gọi cho chương trình  
B. Không thể dùng dữ liệu định lượng trong kinh doanh  
C. Cách đo lường không nhất quán giữa các chương trình  
D. Không có cách nào ghi nhận dữ liệu  

**Đáp án:** C. **Giải thích:** Định nghĩa và cách đo khác nhau làm cho kết quả khó so sánh trực tiếp; cần chuẩn hóa hoặc giải thích khác biệt.

### Câu 9
Trong A/B testing trang bán widget kéo dài hai tuần, mục đích chính của việc đưa một nửa khách vào trang cũ và nửa còn lại vào trang mới là gì?

A. So sánh kết quả bán hàng giữa hai thiết kế trong cùng giai đoạn  
B. Đảm bảo trang mới chắc chắn thắng  
C. Thay dữ liệu khách truy cập bằng ý kiến quản lý  
D. Đo mức hài lòng của nhân viên  

**Đáp án:** A. **Giải thích:** Phân nhóm giúp so sánh hai thiết kế; phép thử không bảo đảm kết quả và mục tiêu được nêu là bán widget.

### Câu 10
Trong ví dụ trang web bán widget, dữ liệu nào được thu thập để phân tích sau hai tuần?

A. Số giờ làm việc của nhà thiết kế  
B. Số khách truy cập và số widget bán được  
C. Số nhân viên mới được tuyển  
D. Điểm CSAT của khách gọi hỗ trợ  

**Đáp án:** B. **Giải thích:** Phân tích cần dữ liệu khách truy cập và số widget bán để hiểu thiết kế nào đem lại doanh số tốt hơn.

### Câu 11
Một quản lý dùng điểm CSAT, mô tả trải nghiệm của khách và phỏng vấn nhân viên để chọn điều cần cải thiện. Đây là cách tiếp cận nào?

A. Quyết định không dựa trên bằng chứng  
B. Chỉ dùng dữ liệu lịch sử định lượng  
C. Quyết định lấy cảm hứng từ dữ liệu  
D. Chỉ dựa trên một phép đo thử nghiệm A/B  

**Đáp án:** C. **Giải thích:** CSAT là dữ liệu, còn mô tả và phỏng vấn cung cấp góc nhìn bổ sung định hình quyết định.

### Câu 12
CSAT trong ví dụ trung tâm hỗ trợ được chấm theo thang nào?

A. Từ 1 đến 10  
B. Từ 0 đến 100  
C. Chỉ có hai mức đạt và không đạt  
D. Theo số lượng cuộc gọi mỗi ngày  

**Đáp án:** A. **Giải thích:** Ví dụ dùng thang điểm đơn giản từ 1 đến 10, kèm mô tả định tính về trải nghiệm.

### Câu 13
Google dùng phân tích dữ liệu kết hợp trí tuệ nhân tạo để làm gì trong ví dụ về trung tâm dữ liệu?

A. Tăng số đơn xin việc  
B. Tăng điểm CSAT  
C. Rút ngắn thời gian phỏng vấn  
D. Giảm năng lượng tiêu thụ  

**Đáp án:** D. **Giải thích:** Ví dụ nêu việc giảm năng lượng tiêu thụ tại trung tâm dữ liệu; con số hơn 40% được tài liệu khóa học dẫn lại.

### Câu 14
Nêu hai nhóm dữ liệu về tuyển dụng và nhân viên mới được phân tích trong ví dụ của Google.

**Đáp án:** Dữ liệu về đơn xin việc và phỏng vấn, cùng dữ liệu về quy trình định hướng nhân viên mới. Những dữ liệu này được dùng để cải thiện tuyển dụng và định hướng.

### Câu 15
Vì sao cần thu thập dữ liệu có trách nhiệm và chuyển dữ liệu thành kiến thức?

**Đáp án:** Thu thập có trách nhiệm giúp việc sử dụng dữ liệu phù hợp mục đích và cân nhắc tác động. Phân tích và diễn giải dữ liệu thành kiến thức giúp tổ chức tạo giải pháp tốt hơn thay vì chỉ tích lũy con số.

## 12. Tóm tắt kiến thức
- Dữ liệu là tập hợp sự kiện; phân tích tìm mẫu hình và hiểu biết để hỗ trợ quyết định.
- Doanh nghiệp dùng dữ liệu để giải quyết vấn đề, cải thiện hoạt động và lựa chọn phương án.
- Quyết định dựa trên dữ liệu đặt bằng chứng đo lường ở vị trí trung tâm; quyết định lấy cảm hứng từ dữ liệu kết hợp thêm bối cảnh, trải nghiệm và yếu tố khó đo.
- Số lượng, chất lượng, khả năng tiếp cận và tính nhất quán của dữ liệu đều giới hạn kết luận.
- Cần chú ý dữ liệu lịch sử, góc nhìn định tính và thiên lệch trong thu thập, phân tích.
- Thu thập có trách nhiệm và diễn giải cẩn thận giúp biến dữ liệu thành kiến thức có thể hành động.

## 13. Tài liệu tham khảo
- Google Data Analytics — Khóa 2: Ask Questions to Make Data-Driven Decisions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Học [Dữ liệu định lượng, dữ liệu định tính và sức mạnh khi kết hợp](./03-du-lieu-dinh-luong-va-dinh-tinh.md) để hiểu rõ hơn cách ghép số liệu với trải nghiệm và lời giải thích.
