---
id: "gda-ask--10"
title: "Báo cáo và bảng điều khiển: ưu điểm, nhược điểm và bảng tổng hợp"
description: "Phân biệt báo cáo, bảng điều khiển và bảng tổng hợp để chọn cách trình bày dữ liệu phù hợp với nhu cầu ra quyết định."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bao-cao", "dashboard"]
objectives:
  - "Giải thích sự khác nhau giữa báo cáo và bảng điều khiển."
  - "So sánh ưu điểm và hạn chế của báo cáo với bảng điều khiển."
  - "Mô tả các thao tác bảng tổng hợp hỗ trợ tóm tắt dữ liệu."
  - "Vận dụng tiêu chí về thời điểm, tương tác và người dùng để chọn cách trình bày."
prerequisites:
  - "Dữ liệu định lượng, dữ liệu định tính và sức mạnh khi kết hợp"
assessment: true
---

# Báo cáo và bảng điều khiển: ưu điểm, nhược điểm và bảng tổng hợp

> [!SUMMARY] Tóm tắt nhanh
> Báo cáo phù hợp để phân phối định kỳ một góc nhìn ổn định về dữ liệu; bảng điều khiển phù hợp để theo dõi chỉ số thường xuyên và tương tác với dữ liệu đang cập nhật. Bảng tổng hợp giúp biến dữ liệu chi tiết thành các nhóm và phép tóm tắt dễ đọc hơn.

## 1. Tổng quan

Sau khi có dữ liệu định lượng và định tính, người phân tích cần trình bày kết quả theo cách người khác có thể sử dụng. Một bảng số liệu dài có thể đúng nhưng khó trả lời câu hỏi kinh doanh nếu người đọc không tìm được xu hướng cần thiết. Báo cáo và bảng điều khiển là hai cách trình bày thường gặp, mỗi cách phù hợp với nhịp sử dụng khác nhau. Bài này nối tiếp [Dữ liệu định lượng, dữ liệu định tính và sức mạnh khi kết hợp](./03-du-lieu-dinh-luong-va-dinh-tinh.md) và chuẩn bị cho việc học chỉ số cùng công cụ trình bày.

## 2. Mục tiêu học tập

- [ ] Giải thích sự khác nhau giữa báo cáo và bảng điều khiển.
- [ ] So sánh ưu điểm và hạn chế của báo cáo với bảng điều khiển.
- [ ] Mô tả các thao tác bảng tổng hợp hỗ trợ tóm tắt dữ liệu.
- [ ] Vận dụng tiêu chí về thời điểm, tương tác và người dùng để chọn cách trình bày.

## 3. Kiến thức cần chuẩn bị

Nên nhớ rằng dữ liệu định lượng thể hiện số lượng hoặc phép đo, còn dữ liệu định tính mô tả đặc điểm hay trải nghiệm. Bài trước, [Dữ liệu định lượng, dữ liệu định tính và sức mạnh khi kết hợp](./03-du-lieu-dinh-luong-va-dinh-tinh.md), nhấn mạnh việc kết hợp hai loại dữ liệu để hiểu cả quy mô lẫn bối cảnh. Khi trình bày, hãy bắt đầu từ câu hỏi người đọc cần trả lời và thời điểm họ cần câu trả lời đó.

## 4. Thử đoán trước

1. Nếu quản lý muốn nhận cùng một bản tổng kết doanh số vào cuối mỗi tháng, bạn sẽ chọn báo cáo hay bảng điều khiển? Vì sao?
2. Nếu nhóm vận hành cần kiểm tra tình hình bán hàng trong ngày và lọc theo khu vực, công cụ nào phù hợp hơn?
3. Một bảng tổng hợp có thể làm gì với các dòng giao dịch chi tiết?

## 5. Kiến thức cốt lõi

### 5.1. Hai cách trình bày, hai nhịp sử dụng

**Report** (báo cáo) là tập hợp dữ liệu tĩnh được cung cấp định kỳ cho các bên liên quan. “Tĩnh” ở đây nghĩa là một phiên bản được chốt tại một thời điểm hoặc kỳ báo cáo; nó không tự phản ánh mọi thay đổi ngay khi dữ liệu mới phát sinh. Ví dụ minh họa: báo cáo doanh số hàng tháng của một công ty tài chính được gửi sau khi kết thúc tháng.

**Dashboard** (bảng điều khiển) theo dõi dữ liệu trực tiếp hoặc được cập nhật liên tục, tùy cách kết nối và cấu hình. Ví dụ minh họa: bảng điều khiển hiển thị doanh số bán hàng theo thời gian thực để nhóm theo dõi diễn biến trong ngày. Bảng điều khiển thường cho phép tương tác, chẳng hạn lọc theo thời gian hoặc khu vực.

| Khía cạnh | Báo cáo | Bảng điều khiển |
|---|---|---|
| Nhịp cập nhật | Theo lịch, thường theo kỳ | Liên tục hoặc thường xuyên |
| Trọng tâm | Tóm tắt một kỳ hoặc góc nhìn đã chốt | Theo dõi trạng thái và biến động |
| Cách sử dụng | Đọc và tham khảo kết quả được phân phối | Khám phá, lọc và theo dõi chỉ số |
| Điểm cần lưu ý | Có thể không phản ánh thay đổi mới | Có thể quá tải hoặc cần bảo trì hệ thống |

### 5.2. Ưu điểm và hạn chế của báo cáo

Báo cáo đem lại cái nhìn tổng quan về dữ liệu lịch sử. Người đọc có thể so sánh các kỳ, chẳng hạn doanh số từng tháng, mà không cần liên tục mở công cụ để tìm từng con số. Tính định kỳ là điểm mạnh: báo cáo có thể được thiết kế và gửi theo lịch hàng tuần hoặc hàng tháng. Báo cáo thường dễ thiết kế, dễ tham khảo và thường phản ánh dữ liệu đã được làm sạch, nhờ đó người đọc có một bản trình bày tương đối nhất quán.

Báo cáo vẫn cần được bảo trì thường xuyên để nội dung, quy tắc tính và dữ liệu đầu vào luôn chính xác. Vì báo cáo không hiển thị dữ liệu động, con số trong bản đã phát hành có thể không còn là trạng thái hiện tại. Báo cáo thường ít tương tác và không cập nhật tức thời; cách trình bày cũng có thể kém trực quan nếu chỉ gồm nhiều bảng số.

### 5.3. Ưu điểm và hạn chế của bảng điều khiển

Bảng điều khiển giúp theo dõi dữ liệu động và truy cập thông tin được cập nhật liên tục. Bộ lọc cho phép người dùng tương tác với dữ liệu, ví dụ chuyển từ toàn công ty sang một khu vực. Khi nhiều bên liên quan cần xem thông tin thường xuyên, một bảng điều khiển dùng chung có thể tiết kiệm thời gian so với việc tạo nhiều báo cáo riêng. Giao diện thường được thiết kế trực quan, sinh động, để người xem nhận ra trạng thái và biến động nhanh hơn.

Đổi lại, bảng điều khiển đòi hỏi nhiều thời gian và công sức để thiết kế ban đầu. Hiệu quả phụ thuộc vào tần suất sử dụng: nếu nhu cầu xem hiếm khi xảy ra, công sức xây dựng và duy trì có thể không đáng. Bảng điều khiển cũng cần bảo trì; khi cơ sở dữ liệu hoặc kết nối gặp sự cố, hệ thống cần được khắc phục mới hoạt động đúng. Cuối cùng, nhồi quá nhiều biểu đồ, bộ lọc và con số sẽ khiến người dùng choáng ngợp thay vì giúp họ ra quyết định.

### 5.4. Bảng tổng hợp biến dữ liệu chi tiết thành thông tin

**Pivot table** (bảng tổng hợp) là công cụ tóm tắt dữ liệu trong quá trình xử lý. Nó có thể sắp xếp và tái tổ chức dữ liệu, nhóm các dòng theo một trường, đếm số dòng dữ liệu, tính tổng hoặc tính trung bình. Bảng tổng hợp cũng hỗ trợ chuyển đổi cột thành hàng và ngược lại, giúp thử các cách nhìn khác nhau mà không phải viết lại dữ liệu gốc.

Ví dụ minh họa: từ các dòng giao dịch có ngày, khu vực, sản phẩm và doanh thu, có thể nhóm theo khu vực rồi tính tổng doanh thu. Kết quả cho thấy mức tổng quát theo khu vực thay vì buộc người đọc rà từng giao dịch. Bảng tổng hợp là phương pháp xử lý và tóm tắt; nó không tự quyết định liệu kết quả nên được phát hành dưới dạng báo cáo hay đưa lên bảng điều khiển.

### 5.5. Chọn theo nhu cầu người xem

```mermaid
flowchart TD
    A["Người xem cần gì"] --> B["Một kết quả định kỳ đã chốt"]
    A --> C["Theo dõi thường xuyên và lọc dữ liệu"]
    B --> D["Chọn báo cáo"]
    C --> E["Chọn bảng điều khiển"]
    D --> F["Dùng bảng tổng hợp để tóm tắt khi cần"]
    E --> F
```

Trước khi chọn, hãy xác định người xem, thời điểm họ cần thông tin, mức độ tương tác cần thiết và khả năng duy trì công cụ. Thường không có một định dạng tốt nhất cho mọi tình huống. Một tổ chức có thể dùng báo cáo cho cuộc họp định kỳ và bảng điều khiển cho hoạt động hằng ngày.

## 6. Giải thích chi tiết

Cốt lõi của lựa chọn là khoảng cách giữa nhịp dữ liệu thay đổi và nhịp người dùng cần ra quyết định. Nếu người đọc cần một bản tổng kết có phạm vi rõ, phát hành theo lịch và có thể lưu lại để tham khảo, báo cáo thường đáp ứng tốt. Nếu người dùng cần quan sát trạng thái mới nhất, kiểm tra biến động và tự chọn lát cắt dữ liệu, bảng điều khiển thường hữu ích hơn.

Tính “trực tiếp” của bảng điều khiển không đồng nghĩa dữ liệu luôn chính xác tuyệt đối hoặc không có độ trễ. Cần hiểu dữ liệu được cập nhật từ đâu, vào lúc nào và có kiểm tra chất lượng hay chưa. Tương tự, một báo cáo tĩnh không nhất thiết là lỗi thời: nó có thể là bản chốt chính thức cho kỳ đã hoàn tất. Điều quan trọng là ghi rõ kỳ dữ liệu và thời điểm cập nhật để người đọc không nhầm số lịch sử với trạng thái hiện tại.

Bảng tổng hợp giúp tổ chức dữ liệu nhanh, nhưng kết quả phụ thuộc vào cách chọn trường để nhóm và phép tính. Tính trung bình có thể che khuất khác biệt giữa các nhóm; tổng số có thể không phù hợp nếu quy mô nhóm rất khác nhau. Người phân tích cần hiểu ý nghĩa của từng cột và mục tiêu câu hỏi trước khi tóm tắt.

> [!TIP] Mẹo
> Trước khi tạo biểu đồ, hãy viết một câu: “Người đọc cần biết điều gì và cần biết vào lúc nào?” Câu trả lời thường giúp chọn báo cáo hay bảng điều khiển rõ hơn.

> [!WARNING] Cảnh báo
> Bảng điều khiển có nhiều màu sắc và bộ lọc không tự động trở nên hữu ích. Nếu người xem không biết cần nhìn chỉ số nào, quá nhiều thành phần sẽ làm chậm quyết định.

> [!NOTE] Ghi chú
> Báo cáo dễ tham khảo và thường dựa trên dữ liệu đã làm sạch, nhưng điều đó không thay thế việc kiểm tra định nghĩa chỉ số, phạm vi dữ liệu và thời điểm cập nhật.

## 7. Ví dụ minh họa

Giả sử một chuỗi cửa hàng muốn theo dõi doanh số theo khu vực. Ban lãnh đạo cần bản tổng kết mỗi tháng, còn quản lý vận hành muốn theo dõi doanh số trong ngày. Nhóm phân tích có dữ liệu giao dịch gồm ngày, khu vực, cửa hàng và doanh thu.

1. **Xác định hai nhu cầu.** Ban lãnh đạo cần số liệu lịch sử theo tháng; quản lý vận hành cần tình hình đang diễn ra. Hai nhóm có nhịp sử dụng khác nhau.
2. **Tóm tắt dữ liệu.** Dùng bảng tổng hợp để nhóm giao dịch theo tháng và khu vực, rồi tính tổng doanh thu. Lý do: dữ liệu chi tiết được chuyển thành các nhóm dễ so sánh.
3. **Chuẩn bị báo cáo định kỳ.** Phát hành bản tổng kết tháng sau khi kỳ kết thúc. Bản này cho cái nhìn tổng quan và có thể lưu làm tham chiếu, nhưng cần bảo trì để công thức và dữ liệu chính xác.
4. **Chuẩn bị bảng điều khiển vận hành.** Hiển thị doanh số được cập nhật thường xuyên, kèm bộ lọc theo khu vực hoặc cửa hàng. Lý do: người dùng cần kiểm tra và tương tác liên tục.
5. **Giới hạn phạm vi.** Chỉ đưa các chỉ số và bộ lọc phục vụ câu hỏi. Nhóm cần duy trì kết nối dữ liệu và hướng dẫn người xem cách hiểu thời điểm cập nhật.

Kết quả là hai đầu ra phục vụ hai quyết định khác nhau; bảng tổng hợp hỗ trợ chuẩn bị số liệu, còn báo cáo và bảng điều khiển là cách phân phối thông tin.

## 8. Thực hành

Một trung tâm hỗ trợ khách hàng ghi nhận từng yêu cầu với ngày nhận, loại yêu cầu, nhóm xử lý và thời gian xử lý. Trưởng nhóm muốn nhận tổng kết hàng tuần. Điều phối viên cần theo dõi số yêu cầu mới và lọc theo nhóm trong ngày.

Hãy tự đề xuất cách trình bày và cách tóm tắt dữ liệu. Dùng checklist sau:

- [ ] Chỉ ra nhu cầu nào phù hợp với báo cáo, nhu cầu nào phù hợp với bảng điều khiển.
- [ ] Nêu hai trường có thể dùng để nhóm trong bảng tổng hợp.
- [ ] Chọn một phép tính phù hợp: đếm, tổng hoặc trung bình; giải thích vì sao.
- [ ] Nêu một rủi ro bảo trì hoặc quá tải và cách hạn chế.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Báo cáo hàng tuần phù hợp với trưởng nhóm vì cần bản tóm tắt theo kỳ. Bảng điều khiển phù hợp với điều phối viên vì cần theo dõi trong ngày và lọc theo nhóm xử lý. Bảng tổng hợp có thể nhóm theo loại yêu cầu hoặc nhóm xử lý; phép đếm số yêu cầu theo nhóm giúp thấy khối lượng. Nếu cần xem thời gian xử lý, có thể tính trung bình nhưng nên diễn giải rõ đây là trung bình của những dòng dữ liệu nào. Cần kiểm tra kết nối và thời điểm cập nhật của bảng điều khiển, đồng thời chỉ giữ các chỉ số và bộ lọc phục vụ công việc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm báo cáo với bảng điều khiển** — báo cáo thường phân phối theo kỳ và phản ánh một phiên bản dữ liệu; bảng điều khiển thường hỗ trợ theo dõi thường xuyên và tương tác.
- **Nhầm dữ liệu tĩnh với dữ liệu sai** — báo cáo tĩnh có thể là bản chốt đúng cho kỳ đã qua; hãy xem kỳ dữ liệu và thời điểm phát hành.
- **Nhầm bảng tổng hợp với đầu ra trình bày** — bảng tổng hợp là cách tóm tắt, nhóm và tính toán dữ liệu; kết quả có thể được dùng trong báo cáo hoặc bảng điều khiển.
- **Nhầm nhiều thông tin với nhiều giá trị** — thêm biểu đồ không đảm bảo tăng hiểu biết; chỉ giữ những gì giúp người xem trả lời câu hỏi.

## 10. Giải thích bằng lời của bạn

Hãy viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Báo cáo khác bảng điều khiển ở nhịp cập nhật và cách sử dụng như thế nào?
2. Khi nào việc gửi báo cáo định kỳ tiết kiệm công sức cho người đọc?
3. Bảng tổng hợp có thể thực hiện những thao tác nào với dữ liệu?
4. Bạn sẽ kiểm tra điều gì để tránh bảng điều khiển gây quá tải hoặc trình bày dữ liệu cũ?

## 11. Câu hỏi ôn tập

### Câu 1

Một nhóm cần bản tổng kết doanh số đã chốt vào cuối mỗi tháng. Hình thức nào phù hợp nhất?

A. Báo cáo định kỳ  
B. Bảng điều khiển trực tiếp  
C. Danh sách giao dịch chưa nhóm  
D. Bộ lọc tương tác độc lập  

**Đáp án:** A. **Giải thích:** Báo cáo phù hợp với bản tổng kết theo kỳ; bảng điều khiển thiên về theo dõi thường xuyên, còn danh sách thô và bộ lọc riêng chưa phải bản tổng kết hoàn chỉnh.

### Câu 2

Một quản lý muốn theo dõi dữ liệu bán hàng đang được cập nhật và lọc theo khu vực. Công cụ nào phù hợp nhất?

A. Bản in doanh số quý trước  
B. Báo cáo tháng đã chốt  
C. Bảng điều khiển có bộ lọc  
D. Bảng tổng hợp lưu thành ảnh tĩnh  

**Đáp án:** C. **Giải thích:** Bảng điều khiển có thể hỗ trợ cập nhật thường xuyên và tương tác qua bộ lọc; các lựa chọn còn lại không đáp ứng nhu cầu theo dõi động.

### Câu 3

Thao tác nào sau đây là chức năng của bảng tổng hợp?

A. Tự bảo đảm mọi dữ liệu đầu vào đều chính xác  
B. Nhóm dữ liệu và tính tổng hoặc trung bình  
C. Cập nhật cơ sở dữ liệu khi hệ thống ngừng hoạt động  
D. Tự quyết định chiến lược kinh doanh  

**Đáp án:** B. **Giải thích:** Bảng tổng hợp hỗ trợ nhóm, đếm, tính tổng hoặc trung bình và tái tổ chức dữ liệu; nó không tự xác minh dữ liệu hay đưa ra quyết định kinh doanh.

### Câu 4

(chọn nhiều) Những lợi ích nào có thể là ưu điểm của báo cáo định kỳ?

A. Cung cấp cái nhìn tổng quan về dữ liệu lịch sử  
B. Luôn phản ánh dữ liệu theo thời gian thực  
C. Có thể phát hành theo lịch hằng tuần hoặc hằng tháng  
D. Không bao giờ cần bảo trì  

**Đáp án:** A, C. **Giải thích:** Báo cáo có thể tóm tắt lịch sử và được phát hành theo lịch. Báo cáo không mặc nhiên là thời gian thực và vẫn cần bảo trì để đảm bảo chính xác.

### Câu 5

Đúng hay sai: Bảng điều khiển thường tốn công thiết kế ban đầu và có thể gây quá tải nếu đưa quá nhiều thông tin lên màn hình.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thiết kế ban đầu có thể cần nhiều thời gian và công sức; quá nhiều thông tin khiến người dùng khó tìm điều cần thiết.

### Câu 6

Một bảng tổng hợp hỗ trợ chuyển đổi cột thành hàng và hàng thành cột. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tái tổ chức và xoay chiều cách bố trí là một khả năng của bảng tổng hợp; kết quả giúp xem dữ liệu theo một cấu trúc khác.

### Câu 7

Vì sao một tổ chức có thể dùng cả báo cáo lẫn bảng điều khiển?

**Đáp án:** Báo cáo có thể phục vụ tổng kết lịch sử theo kỳ, còn bảng điều khiển hỗ trợ theo dõi thường xuyên và tương tác. Hai hình thức đáp ứng nhu cầu và thời điểm sử dụng khác nhau.

## 12. Tóm tắt kiến thức

- Báo cáo là tập hợp dữ liệu tĩnh được cung cấp định kỳ, thường hữu ích cho tổng quan và tham khảo lịch sử.
- Báo cáo dễ tham khảo nhưng cần bảo trì và không phản ánh thay đổi tức thời.
- Bảng điều khiển theo dõi dữ liệu động, thường có bộ lọc và giúp nhiều người truy cập thông tin thường xuyên.
- Bảng điều khiển cần đầu tư thiết kế, bảo trì và chọn lọc nội dung để tránh quá tải.
- Bảng tổng hợp sắp xếp, nhóm, đếm, tính tổng, tính trung bình và tái tổ chức hàng, cột.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 2: Ask Questions to Make Data-Driven Decisions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Chỉ số, ROI và công cụ trình bày dữ liệu: bảng tính, Tableau, dựng dashboard](./05-chi-so-roi-va-cong-cu-trinh-bay-du-lieu.md) để học cách chọn chỉ số và công cụ phục vụ việc trình bày kết quả.
