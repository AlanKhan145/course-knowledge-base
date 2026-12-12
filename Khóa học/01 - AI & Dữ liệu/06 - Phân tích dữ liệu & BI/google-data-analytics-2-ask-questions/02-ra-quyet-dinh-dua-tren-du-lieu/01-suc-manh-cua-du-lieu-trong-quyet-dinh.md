---
id: "gda-ask--07"
title: "Sức mạnh của dữ liệu: quyết định lớn nhỏ, định lượng, định tính và chỉ số"
description: "Giải thích cách dữ liệu hỗ trợ quyết định, phân biệt hai loại phân tích và chọn chỉ số phù hợp để đánh giá kết quả."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ra-quyet-dinh", "chi-so"]
objectives:
  - "Giải thích cách dữ liệu hỗ trợ quyết định cá nhân và tổ chức ở quy mô lớn, nhỏ."
  - "So sánh phân tích định lượng và định tính, đồng thời chọn cách dùng phù hợp với câu hỏi."
  - "Mô tả vai trò của chỉ số và nhà phân tích trong việc theo dõi hiệu suất."
  - "Vận dụng tư duy toán học và kết hợp hai loại dữ liệu để đề xuất quyết định."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# Sức mạnh của dữ liệu: quyết định lớn nhỏ, định lượng, định tính và chỉ số

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu giúp chúng ta đưa ra quyết định có căn cứ trong công việc lẫn đời sống. Bài này phân biệt dữ liệu định lượng, định tính, giới thiệu chỉ số và cho thấy vì sao nên kết hợp nhiều góc nhìn.

## 1. Tổng quan

Mỗi ngày, ta quyết định từ việc mua món hàng nào đến cách một doanh nghiệp phân bổ ngân sách. Dữ liệu có thể giúp làm rõ lựa chọn, nhưng chỉ hữu ích khi được đặt đúng câu hỏi và diễn giải trong bối cảnh. Để hiểu một vấn đề, nhà phân tích có thể đo lường bằng số, tìm hiểu trải nghiệm bằng lời kể, hoặc kết hợp cả hai. Bài học này mở đầu Module 2 bằng những khái niệm nền tảng; các bài tiếp theo sẽ phân biệt sâu hơn giữa quyết định dựa trên dữ liệu và quyết định lấy cảm hứng từ dữ liệu, rồi đi vào công cụ và chỉ số.

## 2. Mục tiêu học tập

- [ ] Giải thích cách dữ liệu hỗ trợ quyết định cá nhân và tổ chức ở quy mô lớn, nhỏ.
- [ ] So sánh phân tích định lượng và định tính, đồng thời chọn cách dùng phù hợp với câu hỏi.
- [ ] Mô tả vai trò của chỉ số và nhà phân tích trong việc theo dõi hiệu suất.
- [ ] Vận dụng tư duy toán học và kết hợp hai loại dữ liệu để đề xuất quyết định.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-dat-cau-hoi-hieu-qua/06-on-tap-module-1.md). Điểm cần nhớ là phân tích bắt đầu bằng việc xác định vấn đề và đặt câu hỏi rõ ràng; một câu hỏi tốt giúp biết cần thu thập dữ liệu nào. Dữ liệu luôn cần bối cảnh: một con số riêng lẻ hiếm khi đủ để giải thích điều gì đang xảy ra.

## 4. Thử đoán trước

1. Một ứng dụng ngân sách cho biết bạn chi nhiều hơn tháng trước. Chỉ con số đó đã đủ để quyết định cắt khoản chi nào chưa?
2. Nếu khách hàng chấm dịch vụ thấp, dữ liệu nào giúp biết lý do đằng sau điểm số?
3. Một chiến dịch có nhiều lượt nhấp nhưng ít đơn hàng: bạn sẽ xem chỉ số nào tiếp theo?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu hỗ trợ quyết định lớn và nhỏ

**Data-driven decision-making** (ra quyết định dựa trên dữ liệu) là sử dụng dữ liệu liên quan để định hướng lựa chọn, thay vì chỉ dựa vào phỏng đoán. Dữ liệu có thể làm rõ quy mô vấn đề, cho thấy xu hướng và giúp kiểm tra kết quả sau khi hành động. Nó không tự quyết định thay con người; người ra quyết định vẫn cần xét mục tiêu, rủi ro và hoàn cảnh.

Quyết định lớn có thể liên quan đến chiến lược kinh doanh, phân tích thị trường, chính sách công hoặc chương trình xã hội. Chẳng hạn, một tổ chức có thể xem dữ liệu nhu cầu theo khu vực trước khi chọn nơi triển khai dịch vụ. Quyết định nhỏ thường gần với sinh hoạt hằng ngày: dùng ứng dụng lập ngân sách để điều chỉnh chi tiêu, hoặc theo dõi hoạt động thể chất để cân nhắc thói quen tập luyện. Trong mua sắm và chăm sóc sức khỏe, dữ liệu cũng có thể giúp so sánh lựa chọn, nhưng cần hiểu giới hạn và chất lượng của thông tin đó.

### 5.2. Hai cách nhìn dữ liệu

**Quantitative analysis** (phân tích định lượng) làm việc với dữ liệu số và thường dùng phép tính hoặc phương pháp thống kê để đo lường, so sánh và nhận diện mẫu. Khảo sát có câu trả lời theo thang điểm, thí nghiệm và khai thác dữ liệu có thể tạo ra dữ liệu định lượng.

**Qualitative analysis** (phân tích định tính) tìm hiểu dữ liệu phi số như lời nói, văn bản, quan sát và trải nghiệm. Nhà phân tích có thể nhóm câu trả lời thành chủ đề để hiểu động cơ, thái độ hoặc cảm xúc. Phỏng vấn, nhóm tập trung và quan sát là các kỹ thuật thường dùng.

| Khía cạnh | Định lượng | Định tính |
|---|---|---|
| Dạng dữ liệu | Số, phép đo, số đếm | Lời nói, văn bản, hành vi quan sát |
| Câu hỏi thường gặp | Bao nhiêu, thường xuyên thế nào, thay đổi ra sao? | Vì sao, trải nghiệm thế nào, điều gì có ý nghĩa? |
| Kết quả | Mức độ, chênh lệch, mẫu và xu hướng | Chủ đề, động cơ, bối cảnh và cách diễn giải |
| Công cụ, kỹ thuật | Khảo sát có cấu trúc, thí nghiệm, khai thác dữ liệu | Phỏng vấn, nhóm tập trung, quan sát |

Hai cách tiếp cận bổ sung cho nhau. Số liệu có thể cho biết mức hài lòng giảm, còn ý kiến khách hàng giúp giải thích nguyên nhân. Ngược lại, phỏng vấn một số người gợi ra vấn đề cần kiểm tra trên tập dữ liệu rộng hơn.

### 5.3. Chọn cách phân tích theo câu hỏi

Phân tích định lượng phù hợp khi cần đo chính xác, so sánh nhóm, nhận biết xu hướng trong lượng dữ liệu lớn hoặc thực hiện suy diễn thống kê. Ví dụ, nghiên cứu phân khúc thị trường có thể so sánh đặc điểm mua hàng giữa các nhóm; dự báo tài chính và đánh giá rủi ro có thể dựa vào các biến số và mô hình.

Phân tích định tính phù hợp khi muốn hiểu động cơ, thái độ, cảm xúc hoặc hiện tượng xã hội phức tạp. Phản hồi khách hàng có thể được đọc để tìm chủ đề lặp lại; phỏng vấn nhân viên có thể giúp khám phá sự hài lòng và mức độ gắn bó. Lời kể sâu sắc không tự động đại diện cho toàn bộ khách hàng hay nhân viên, vì vậy không nên suy rộng quá mức.

### 5.4. Chỉ số và công việc của nhà phân tích

**Metric** (chỉ số) là một phép đo định lượng dùng để đánh giá hiệu suất, hiệu quả hoặc mức độ thành công. **Key performance indicator (KPI)** (chỉ số hiệu suất chính) là chỉ số quan trọng gắn trực tiếp với mục tiêu. **Return on investment (ROI)** (tỷ suất lợi nhuận đầu tư) giúp đánh giá lợi ích so với khoản đầu tư. Tỷ lệ tương tác là một ví dụ khác, thường dùng để theo dõi phản hồi của người xem hoặc khách hàng.

Chỉ số có thể đóng vai trò như điểm chuẩn: so sánh với mục tiêu, giai đoạn trước hoặc nhóm tương đồng để xem hiệu suất đang ở đâu. Nhà phân tích thu thập, kiểm tra, diễn giải và trình bày chỉ số. Họ có thể theo dõi hiệu quả kinh doanh hoặc phân tích chiến dịch tiếp thị để cung cấp bằng chứng cho quyết định. Một chỉ số duy nhất hiếm khi kể đủ câu chuyện: lượt nhấp cao chẳng hạn chưa khẳng định chiến dịch đem lại doanh thu hay lợi ích.

### 5.5. Tư duy toán học và phương pháp hỗn hợp

**Mathematical thinking** (tư duy toán học) trong phân tích bao gồm lập luận logic, nhận dạng mẫu và giải quyết vấn đề. Nhà phân tích có thể kiểm tra mối tương quan, đặt câu hỏi liệu có nguyên nhân hay không, và xây dựng mô hình dự đoán. Hai biến cùng thay đổi không đủ chứng minh biến này gây ra biến kia; cần xem xét thiết kế nghiên cứu và những yếu tố khác.

**Mixed-methods approach** (phương pháp hỗn hợp) kết hợp phân tích định lượng và định tính. Trong một dự án tài chính, nhóm có thể theo dõi doanh thu và tăng trưởng, đồng thời phỏng vấn khách hàng về nhận thức thương hiệu. Một cách làm chỉ chú trọng số liệu có thể bỏ qua sự đồng cảm và niềm tin; tích hợp phản hồi định tính giúp hiểu con người gắn với các con số như thế nào.

## 6. Giải thích chi tiết

Dữ liệu làm quyết định tốt hơn khi phép đo phù hợp với mục tiêu. Nếu muốn biết chương trình có tiếp cận nhiều người hay không, số người tham gia là thông tin hữu ích. Nếu muốn biết vì sao một số người bỏ cuộc, cần hỏi về trải nghiệm, rào cản và động cơ. Bắt đầu bằng mục tiêu rồi mới chọn dữ liệu giúp tránh thu thập thật nhiều thứ nhưng không trả lời được câu hỏi.

> [!TIP] Chọn dữ liệu
> Hãy viết câu hỏi bằng một động từ cụ thể: đo lường, so sánh, giải thích hoặc dự đoán. Sau đó chọn loại dữ liệu và cách thu thập có thể trả lời câu hỏi đó.

Khi dùng định lượng, cần chú ý cách đo, phạm vi dữ liệu và khả năng đại diện. Mẫu lớn vẫn có thể cho kết luận lệch nếu chỉ bao gồm một nhóm nhất định. Khi dùng định tính, cần ghi nhận cách chọn người tham gia và tránh biến một ý kiến riêng thành kết luận chung. Phương pháp hỗn hợp giúp đối chiếu hai loại bằng chứng, nhưng cần thời gian và kế hoạch để phân tích chúng nhất quán.

> [!WARNING] Tương quan và nguyên nhân
> Hai chỉ số biến động cùng lúc chưa chứng minh chỉ số này gây ra chỉ số kia. Hãy kiểm tra thời điểm, nhóm so sánh, cách thu thập và các yếu tố khác trước khi kết luận.

Công cụ trực quan hóa phổ biến gồm Tableau, Power BI, Google Data Studio và Excel. Chúng có thể giúp người dùng xem biểu đồ, lọc dữ liệu tương tác và nhận ra mẫu. Tuy vậy, chi phí, độ phức tạp của tính năng nâng cao và khó khăn khi tích hợp dữ liệu là những điểm cần cân nhắc. Công cụ chỉ hỗ trợ trình bày; nó không sửa được dữ liệu kém chất lượng hay câu hỏi chưa rõ. Nội dung về ưu nhược điểm của báo cáo và bảng điều khiển được phát triển riêng trong bài “Báo cáo và bảng điều khiển: ưu điểm, nhược điểm và bảng tổng hợp”.

> [!NOTE] Đọc chỉ số
> Trước khi hành động, xác định chỉ số đang đo điều gì, đơn vị và khoảng thời gian nào, mục tiêu so sánh là gì. Cùng một con số có thể dẫn đến cách hiểu khác nhau nếu thiếu những thông tin này.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn hiểu vì sao một chiến dịch tiếp thị thu hút sự chú ý nhưng chưa đạt mục tiêu bán hàng.

1. **Xác định quyết định:** nhóm cần quyết định có nên tiếp tục chiến dịch hiện tại hay điều chỉnh nội dung. Câu hỏi cụ thể là chiến dịch có đưa khách hàng từ lượt xem đến đơn hàng không, và điều gì cản trở họ?
2. **Chọn dữ liệu định lượng:** theo dõi lượt xem, lượt nhấp, số đơn hàng và doanh thu trong cùng khoảng thời gian. So sánh các chỉ số này với mục tiêu đã đặt và các chiến dịch tương đồng nếu dữ liệu có sẵn. Các số liệu ở đây là loại dữ liệu cần xem, không phải kết quả được giả định.
3. **Đặt giới hạn cho kết luận:** nếu lượt nhấp tăng mà đơn hàng không tăng, chưa thể kết luận nội dung quảng cáo là nguyên nhân. Có thể có vấn đề ở trang thanh toán, giá hoặc thời điểm đo.
4. **Bổ sung dữ liệu định tính:** phỏng vấn hoặc xem phản hồi của khách hàng để hiểu họ kỳ vọng gì, gặp khó khăn ở bước nào và cảm nhận ra sao về thương hiệu.
5. **Đề xuất hành động:** kết hợp chỉ số với chủ đề từ phản hồi để chọn thay đổi có căn cứ, sau đó theo dõi lại các chỉ số phù hợp. Nhà phân tích trình bày cả bằng chứng lẫn giới hạn, giúp nhóm cân nhắc quyết định thay vì chỉ nhìn một con số.

Lý do kết hợp hai cách nhìn là định lượng cho biết mức độ và nơi có thể có vấn đề, còn định tính giúp giải thích trải nghiệm phía sau. Đây cũng là cách biến dữ liệu thành hiểu biết toàn diện hơn cho quyết định lớn hay nhỏ.

## 8. Thực hành

Một trung tâm thể dục nhận thấy số lượt gia hạn thành viên giảm. Hãy tự đề xuất cách tìm hiểu trước khi quyết định thay đổi dịch vụ. Viết câu trả lời ngắn cho các mục sau:

- [ ] Nêu một câu hỏi định lượng và ít nhất hai chỉ số có thể giúp trả lời.
- [ ] Nêu một câu hỏi định tính và cách thu thập ý kiến phù hợp.
- [ ] Giải thích cách hai loại dữ liệu bổ sung cho nhau.
- [ ] Nêu một kết luận vội cần tránh và một yếu tố cần kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể hỏi: “Tỷ lệ gia hạn thay đổi thế nào theo thời gian và theo gói thành viên?” Chỉ số gồm số lượt gia hạn và tỷ lệ gia hạn, với phạm vi thời gian và cách tính được xác định rõ. Câu hỏi định tính có thể là: “Điều gì ảnh hưởng đến quyết định gia hạn của hội viên?” Có thể phỏng vấn hội viên đã gia hạn và chưa gia hạn, hoặc xem phản hồi tự nguyện. Hai nguồn dữ liệu cho biết xu hướng ở nhóm nào và trải nghiệm nào có thể liên quan. Không nên kết luận ngay rằng giá là nguyên nhân; cần kiểm tra lịch tập, thay đổi dịch vụ, cách tính tỷ lệ và đặc điểm người được hỏi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm định lượng với định tính** — định lượng đo bằng số; định tính tìm hiểu ý nghĩa và trải nghiệm qua lời nói, văn bản hoặc quan sát.
- **Nhầm tương quan với nguyên nhân** — hai điều cùng biến động chỉ gợi ý mối liên hệ; cần bằng chứng phù hợp để xác định quan hệ nhân quả.
- **Nhầm KPI với mọi chỉ số** — KPI là chỉ số then chốt gắn với mục tiêu; không phải phép đo nào cũng có mức ưu tiên đó.
- **Nhầm công cụ với kết luận** — Tableau, Power BI, Google Data Studio hay Excel hỗ trợ phân tích và trình bày; người phân tích vẫn phải kiểm tra dữ liệu và diễn giải trong bối cảnh.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vài câu vào ghi chú cá nhân để trả lời:

1. Dữ liệu có thể hỗ trợ một quyết định lớn và một quyết định nhỏ như thế nào?
2. Khi nào bạn chọn phân tích định lượng, khi nào chọn định tính?
3. Một chỉ số tốt cần gắn với điều gì trước khi dùng để đánh giá?
4. Tại sao doanh thu hoặc tăng trưởng nên được xem cùng trải nghiệm khách hàng trong một số dự án?

## 11. Câu hỏi ôn tập

### Câu 1

Phân tích định lượng chủ yếu xử lý loại dữ liệu nào?

A. Số liệu và phép đo  
B. Cảm xúc được diễn giải tự do  
C. Ghi chép quan sát không phân loại  
D. Câu chuyện cá nhân  

**Đáp án:** A. **Giải thích:** Phân tích định lượng dùng số liệu để đo lường và phân tích. B, C và D mô tả dữ liệu phi số thường được khai thác định tính.

### Câu 2

Một nhà phân tích muốn hiểu vì sao nhân viên cảm thấy ít gắn bó với tổ chức. Cách tiếp cận nào phù hợp nhất để khám phá trải nghiệm và động cơ?

A. Chỉ tính tổng số nhân viên  
B. Phỏng vấn nhân viên và phân tích chủ đề  
C. Đo doanh thu hằng tháng  
D. Đếm số phòng ban  

**Đáp án:** B. **Giải thích:** Phỏng vấn có thể làm rõ thái độ và động cơ. Các phép đếm ở A, C, D không trực tiếp giải thích trải nghiệm của nhân viên.

### Câu 3

Điều nào mô tả đúng nhất về KPI?

A. Mọi cột trong bảng dữ liệu  
B. Một lời nhận xét của khách hàng  
C. Chỉ số hiệu suất chính gắn với mục tiêu  
D. Một công cụ trực quan hóa  

**Đáp án:** C. **Giải thích:** KPI là chỉ số then chốt giúp theo dõi tiến triển đối với mục tiêu. A là trường dữ liệu, B là thông tin định tính, D là công cụ.

### Câu 4

Một nhóm muốn vừa đo tăng trưởng doanh thu vừa tìm hiểu cách khách hàng cảm nhận thương hiệu. (chọn nhiều)

A. Chỉ phỏng vấn khách hàng rồi suy ra mức tăng trưởng  
B. Kết hợp chỉ số doanh thu với phỏng vấn khách hàng  
C. Chỉ đếm lượt xem quảng cáo và xem đó là toàn bộ kết quả  
D. Dùng dữ liệu định lượng và định tính để bổ sung lẫn nhau  

**Đáp án:** B, D. **Giải thích:** B và D đều mô tả phương pháp hỗn hợp phù hợp với hai mục tiêu. A không đo trực tiếp tăng trưởng; C bỏ qua kết quả kinh doanh và trải nghiệm.

### Câu 5

Đúng hay sai: Nếu hai chỉ số tăng cùng lúc, điều đó đủ chứng minh chỉ số thứ nhất gây ra chỉ số thứ hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan không tự chứng minh quan hệ nhân quả. Cần xem xét thiết kế nghiên cứu, thời điểm và các yếu tố khác.

### Câu 6

Một cửa hàng muốn dự báo tài chính và đánh giá rủi ro bằng cách so sánh các biến số. Cách phân tích nào phù hợp nhất?

A. Chỉ quan sát hành vi mà không ghi chép  
B. Chỉ thu thập lời khen từ khách hàng  
C. Phân tích chủ đề từ nhóm tập trung  
D. Phân tích định lượng  

**Đáp án:** D. **Giải thích:** Dự báo và đánh giá rủi ro thường cần đo lường các biến số và phân tích mẫu. A, B, C có thể cung cấp bối cảnh nhưng không thay thế phép phân tích định lượng này.

### Câu 7

Nêu ngắn gọn hai bước nhà phân tích nên làm trước khi đề xuất hành động dựa trên một chỉ số hiệu suất.

**Đáp án:** Xác định chỉ số đo gì, khoảng thời gian và mục tiêu so sánh nào đang được dùng; kiểm tra chất lượng và bối cảnh dữ liệu. Sau đó diễn giải chỉ số cùng bằng chứng liên quan và nêu giới hạn trước khi khuyến nghị hành động.

## 12. Tóm tắt kiến thức

- Dữ liệu có thể hỗ trợ quyết định cá nhân và chuyên nghiệp, từ việc quản lý chi tiêu đến chiến lược kinh doanh và chính sách.
- Phân tích định lượng đo lường bằng số; phân tích định tính tìm hiểu động cơ, thái độ, trải nghiệm và bối cảnh.
- Chọn phương pháp theo câu hỏi; kết hợp hai loại dữ liệu khi cần cả quy mô lẫn lời giải thích.
- Chỉ số đo hiệu suất hoặc thành công; KPI là chỉ số then chốt gắn với mục tiêu. Nhà phân tích thu thập, diễn giải và trình bày chúng.
- Tư duy toán học giúp nhận dạng mẫu và xây dựng mô hình, nhưng tương quan chưa đủ để chứng minh nguyên nhân.
- Công cụ trực quan hóa giúp nhìn dữ liệu, song vẫn cần kiểm tra chất lượng, chi phí, độ phức tạp và khả năng tích hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 2: Ask Questions to Make Data-Driven Decisions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Quyết định dựa trên dữ liệu và quyết định lấy cảm hứng từ dữ liệu](./02-quyet-dinh-dua-tren-du-lieu-va-lay-cam-hung-tu-du-lieu.md) sẽ giúp phân biệt mức độ dữ liệu dẫn dắt một lựa chọn với trường hợp dữ liệu khơi gợi hướng suy nghĩ.
