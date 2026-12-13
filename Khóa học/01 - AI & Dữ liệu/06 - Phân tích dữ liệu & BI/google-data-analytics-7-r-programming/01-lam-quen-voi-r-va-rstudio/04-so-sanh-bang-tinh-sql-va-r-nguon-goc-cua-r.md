---
id: "gda-rprog--04"
title: "So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R"
description: "So sánh bảng tính, SQL và R để chọn công cụ phù hợp, đồng thời giải thích nguồn gốc, đặc điểm và lợi ích của R."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "r", "sql"]
objectives:
  - "So sánh điểm chung, ưu điểm và giới hạn của bảng tính, SQL và R."
  - "Mô tả nguồn dữ liệu, nơi lưu trữ và khả năng trực quan hóa của từng công cụ."
  - "Giải thích nguồn gốc, đặc điểm và lợi ích của R trong phân tích dữ liệu."
  - "Chọn công cụ phù hợp cho một tình huống phân tích cơ bản."
prerequisites:
  - "Lập trình là gì: cú pháp, lợi ích và các ngôn ngữ theo lĩnh vực"
assessment: true
---

# So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R

> [!SUMMARY] Tóm tắt nhanh
> Bảng tính, SQL và R đều giúp phân tích dữ liệu nhưng phù hợp với những phần việc và quy mô khác nhau. Hiểu nguồn gốc, đặc điểm của R giúp bạn biết vì sao công cụ này hữu ích và cần chuẩn bị gì để bắt đầu.

## 1. Tổng quan

Trong công việc phân tích, hiếm khi chỉ có một công cụ làm mọi việc tốt nhất. Bảng tính quen thuộc với thao tác theo hàng và cột, SQL làm việc trực tiếp với cơ sở dữ liệu, còn R cung cấp một ngôn ngữ lập trình linh hoạt cho phân tích và trực quan hóa. Bài này nối phần khái niệm lập trình với phần làm quen RStudio. Bạn sẽ so sánh ba công cụ, sau đó tìm hiểu nguồn gốc và thế mạnh của R.

## 2. Mục tiêu học tập

- [ ] So sánh điểm chung, ưu điểm và giới hạn của bảng tính, SQL và R.
- [ ] Mô tả nguồn dữ liệu, nơi lưu trữ và khả năng trực quan hóa của từng công cụ.
- [ ] Giải thích nguồn gốc, đặc điểm và lợi ích của R trong phân tích dữ liệu.
- [ ] Chọn công cụ phù hợp cho một tình huống phân tích cơ bản.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Lập trình là gì: cú pháp, lợi ích và các ngôn ngữ theo lĩnh vực](./03-lap-trinh-cu-phap-va-ngon-ngu-theo-linh-vuc.md). Hai ý cần nhớ: một ngôn ngữ lập trình cho phép diễn đạt các bước xử lý bằng cú pháp cụ thể; phân tích thường bắt đầu từ câu hỏi cần trả lời, rồi mới chọn cách làm và công cụ.

## 4. Thử đoán trước

1. Nếu cần lọc nhanh vài hàng trong tệp nhỏ, bạn sẽ chọn bảng tính, SQL hay R? Vì sao?
2. SQL lưu trữ dữ liệu như thế nào? R có tự nó là cơ sở dữ liệu không?
3. Vì sao học R có thể giúp một nhà phân tích lặp lại công việc của mình?

## 5. Kiến thức cốt lõi

### 5.1. Ba công cụ và phần việc của chúng

**Bảng tính** (**spreadsheet**, chương trình tổ chức dữ liệu bằng hàng và cột) cho phép phân tích, thao tác bằng công thức, hàm và tính năng tích hợp. Dữ liệu có thể được nhập thủ công hoặc đưa vào từ nguồn bên ngoài. Ưu điểm nổi bật là có nhiều công cụ trực quan hóa thuận tiện.

**SQL** (ngôn ngữ truy vấn có cấu trúc) là ngôn ngữ dùng để giao tiếp với cơ sở dữ liệu và phân tích dữ liệu. Nhà phân tích có thể truy cập cơ sở dữ liệu bên ngoài, lọc các hàng cần thiết và tổ chức lại dữ liệu để hỗ trợ phân tích.

**R** là ngôn ngữ lập trình đa năng, phổ biến trong phân tích thống kê và dữ liệu. R dùng để tổ chức, sửa đổi, làm sạch khung dữ liệu, thực hiện phân tích và tạo biểu đồ. Dữ liệu có thể đi kèm môi trường R hoặc được nhập từ máy tính và nguồn bên ngoài.

### 5.2. Điểm chung và cách lọc

Cả ba công cụ đều có thể giúp chọn một phần dữ liệu theo điều kiện. Trong bảng tính, người dùng bật bộ lọc từ menu. Trong SQL, điều kiện thường được viết trong truy vấn `SELECT-FROM-WHERE`. Trong R, có thể dùng hàm `filter()` (thường từ gói dplyr). Cả ba cũng hỗ trợ hàm: hàm xuất hiện trong công thức bảng tính, trong truy vấn SQL, hoặc trong đoạn mã phân tích của R.

Cả R và bảng tính đều cho phép thao tác dữ liệu bằng công thức hoặc hàm và đều có khả năng trực quan hóa. R và SQL đều hỗ trợ truy vấn, lọc, tổ chức dữ liệu phức tạp và làm việc với bộ dữ liệu lớn thông qua các công cụ hiệu quả.

### 5.3. Bảng so sánh

| Khía cạnh | Bảng tính | SQL | R |
|---|---|---|---|
| Cách lọc | Tính năng bộ lọc trong menu | Truy vấn `SELECT-FROM-WHERE` | Hàm `filter()` |
| Dùng hàm | Trong công thức | Trong truy vấn | Trong mã phân tích |
| Ưu điểm chính | Nhiều công cụ và tính năng trực quan hóa | Thao tác và tổ chức lại dữ liệu theo nhu cầu | Ngôn ngữ dễ tiếp cận để tổ chức, sửa đổi, làm sạch khung dữ liệu và tạo trực quan sâu sắc |
| Quy mô phù hợp theo tài liệu khóa học | Bộ dữ liệu nhỏ | Bộ dữ liệu lớn | Bộ dữ liệu lớn |
| Nguồn dữ liệu | Nhập thủ công hoặc từ nguồn ngoài | Truy cập từ cơ sở dữ liệu bên ngoài | Dữ liệu đi kèm khi cài R; nhập từ máy tính hoặc nguồn ngoài |
| Nơi lưu dữ liệu | Tệp trên máy tính | Các bảng trong cơ sở dữ liệu được truy cập | Tệp R trên máy tính có thể chứa mã và đối tượng dữ liệu; dữ liệu cũng có thể đọc từ tệp nguồn |
| Trực quan hóa | Có sẵn công cụ | Thường cần công cụ bổ sung như DBMS hoặc BI | Có thể tạo biểu đồ trong R |

### 5.4. R bắt nguồn từ đâu?

R phát triển từ ngôn ngữ S do John Chambers và cộng sự phát triển từ thập niên 1970. Ross Ihaka và Robert Gentleman phát triển R tại Đại học Auckland vào thập niên 1990. Tên R gắn với chữ cái đầu của Ross và Robert, đồng thời là cách chơi chữ với tên S.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tên tác giả thứ nhất được ghi đúng là Ross Ihaka, không phải Ross Oaxaca.

### 5.5. Đặc điểm và lợi ích của R

R lấy dữ liệu làm trung tâm nên thuận tiện cho việc phân tích và xử lý dữ liệu. Đây là phần mềm mã nguồn mở, miễn phí và có thể được sửa đổi. Các gói bổ sung mở rộng khả năng giải quyết những vấn đề cụ thể; cộng đồng R mạnh, thường chia sẻ tài nguyên và hỗ trợ người mới học.

R hỗ trợ tái tạo phân tích: bạn có thể lưu các bước dưới dạng mã và chia sẻ chúng để người khác xem hoặc chạy lại. R cũng hỗ trợ xử lý bộ dữ liệu lớn một cách hiệu quả, và tạo nhiều dạng biểu đồ có chiều sâu. Học R có thể giúp bạn nổi bật hơn trong công việc và là kỹ năng hữu ích suốt sự nghiệp phân tích dữ liệu.

### 5.6. R và RStudio

**RStudio** là một môi trường làm việc phổ biến dùng với R. R là ngôn ngữ và môi trường tính toán; RStudio là phần mềm giúp viết, chạy và quản lý mã R thuận tiện hơn. Cài đặt R cơ bản trước khi cài RStudio. Bài tiếp theo, [RStudio: bốn khung làm việc và khi nào nên dùng](./05-rstudio-bon-khung-lam-viec-va-khi-nao-nen-dung.md), sẽ giải thích cách dùng các khung trong môi trường này.

## 6. Giải thích chi tiết

### Chọn công cụ theo câu hỏi và quy mô

Bảng tính phù hợp khi dữ liệu không quá lớn, cần xem nhanh, nhập thủ công hoặc làm một biểu đồ cơ bản. SQL thích hợp khi dữ liệu nằm trong cơ sở dữ liệu và cần lấy đúng phần cần phân tích. R phù hợp khi cần thực hiện nhiều bước xử lý, phân tích thống kê, tạo biểu đồ, hoặc lưu quy trình để chạy lại.

Mô tả quy mô phù hợp trong bảng là hướng dẫn tổng quát của tài liệu khóa học, không phải giới hạn kỹ thuật cứng. Tệp bảng tính cũng có giới hạn về kích thước và hiệu năng, nhưng hệ thống và phiên bản khác nhau có thể có giới hạn khác nhau. R có thể xử lý dữ liệu lớn, song dữ liệu quá lớn so với bộ nhớ hoặc cách làm không hiệu quả vẫn gây chậm. SQL thường tận dụng hạ tầng cơ sở dữ liệu để truy vấn dữ liệu lớn; nhà phân tích có thể dùng SQL và R cùng nhau.

> [!TIP] Kết hợp công cụ
> Giả sử doanh nghiệp lưu hàng triệu giao dịch trong cơ sở dữ liệu. Bạn có thể dùng SQL để lấy dữ liệu giao dịch của khoảng thời gian cần thiết, rồi dùng R để làm sạch, phân tích và trực quan hóa phần dữ liệu đó.

### Dữ liệu ở đâu?

Bảng tính thường lưu nội dung trong một tệp như tệp bảng tính trên máy. SQL là ngôn ngữ để yêu cầu dữ liệu từ cơ sở dữ liệu; bản thân SQL không phải một tệp dữ liệu. R cũng không đồng nghĩa với một tệp đơn lẻ: mã R thường được lưu trong tệp mã `.R`, còn dữ liệu có thể ở trong đối tượng R đang làm việc hoặc được đọc từ tệp riêng. Vì vậy, cách nói “tệp R” trong so sánh nên hiểu là tệp làm việc hoặc mã R trên máy, chứ không phải nơi duy nhất mà dữ liệu R có thể tồn tại.

> [!WARNING] SQL và biểu đồ
> SQL chủ yếu truy vấn và biến đổi dữ liệu. Một số hệ quản trị cơ sở dữ liệu (DBMS) có giao diện hoặc khả năng hiển thị kết quả, nhưng việc tạo biểu đồ phục vụ phân tích thường dùng thêm công cụ thông minh doanh nghiệp (BI) hoặc một công cụ như R.

### Vì sao khả năng tái tạo quan trọng?

Nếu một báo cáo được tạo bằng thao tác thủ công, người làm có thể quên một bước hoặc khó nhớ chính xác đã lọc dữ liệu ra sao. Khi quy trình được viết thành mã R, các bước có thể được lưu, kiểm tra và chạy lại khi dữ liệu cập nhật. Khả năng này không tự bảo đảm kết quả đúng: cần kiểm tra mã, dữ liệu đầu vào và giả định phân tích.

RStudio là môi trường phổ biến để làm việc với R, nhưng không thay thế R. Cài R trước giúp máy có thành phần cần thiết để chạy mã; sau đó RStudio cung cấp giao diện làm việc thuận tiện hơn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có tệp dữ liệu bán hàng nhỏ và muốn biết những giao dịch nào có trạng thái “Đã hoàn tất”, rồi trình bày doanh thu theo tháng.

1. **Xác định nơi có dữ liệu.** Nếu dữ liệu chỉ nằm trong một tệp nhỏ trên máy, bảng tính có thể mở tệp và bật bộ lọc trạng thái từ menu.
2. **Lọc trong bảng tính.** Chọn “Đã hoàn tất” trong bộ lọc; cách này thuận tiện nếu chỉ cần kiểm tra nhanh và một biểu đồ đơn giản.
3. **Nếu dữ liệu nằm trong cơ sở dữ liệu.** SQL có thể lấy các dòng cần thiết. Ví dụ minh họa về cú pháp:

```sql
SELECT month, revenue
FROM sales
WHERE status = 'Đã hoàn tất';
```

4. **Nếu cần quy trình phân tích lặp lại.** R có thể đọc tệp, làm sạch cột, tóm tắt doanh thu và vẽ biểu đồ. Mã lưu lại các bước để dùng khi có dữ liệu mới. Khi nguồn dữ liệu rất lớn và nằm trong cơ sở dữ liệu, trước tiên có thể truy vấn bằng SQL rồi phân tích kết quả bằng R.
5. **Chọn theo mục tiêu.** Bảng tính giúp xem nhanh; SQL lấy và tổ chức dữ liệu từ cơ sở dữ liệu; R thuận tiện cho phân tích nhiều bước và trực quan hóa linh hoạt. Không có công cụ nào luôn tốt nhất trong mọi tình huống.

## 8. Thực hành

Một nhóm phân tích đang chuẩn bị báo cáo bán hàng. Có một tệp nhỏ do nhân viên nhập tay, một cơ sở dữ liệu giao dịch lớn, và yêu cầu lưu các bước làm sạch để chạy lại hàng tháng. Hãy viết 3–5 câu, chọn công cụ cho từng phần việc và nêu lý do.

- [ ] Nêu công cụ phù hợp để xem nhanh tệp nhỏ và lọc vài dòng.
- [ ] Nêu công cụ phù hợp để lấy dữ liệu từ cơ sở dữ liệu lớn.
- [ ] Nêu công cụ phù hợp để lưu bước phân tích và tạo biểu đồ có thể cập nhật.
- [ ] Giải thích vì sao có thể kết hợp công cụ thay vì chỉ chọn một.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng bảng tính để mở tệp nhỏ, kiểm tra dữ liệu nhập tay và lọc nhanh. Dùng SQL để truy vấn cơ sở dữ liệu lớn, chỉ lấy các giao dịch cần thiết. Dùng R để làm sạch, phân tích và tạo biểu đồ, đồng thời lưu mã để chạy lại hàng tháng. Kết hợp SQL và R giúp truy xuất dữ liệu từ nơi lưu trữ phù hợp rồi thực hiện phân tích có thể tái tạo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm SQL với cơ sở dữ liệu** — SQL là ngôn ngữ giao tiếp với cơ sở dữ liệu; các bảng dữ liệu nằm trong hệ quản trị cơ sở dữ liệu.
- **Nhầm R với RStudio** — R thực hiện mã và phân tích; RStudio là môi trường phổ biến để viết và quản lý mã R.
- **Nhầm “phù hợp dữ liệu lớn” với giới hạn tuyệt đối** — bảng quy mô là hướng dẫn thực tế, còn khả năng xử lý tùy hạ tầng và cách làm.
- **Nhầm R chỉ dùng để vẽ biểu đồ** — R còn tổ chức, sửa đổi, làm sạch và phân tích dữ liệu, đồng thời có thể lưu quy trình để chạy lại.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:

1. Điểm chung quan trọng nhất giữa bảng tính, SQL và R là gì?
2. Một tình huống nào nên dùng SQL trước R?
3. Vì sao mã nguồn mở và các gói bổ sung khiến R linh hoạt?
4. Tái tạo phân tích có ích ra sao khi dữ liệu được cập nhật?

## 11. Câu hỏi ôn tập

### Câu 1

Công cụ nào thường dùng tính năng bộ lọc trong menu để chọn các hàng trong bảng?

A. RStudio  
B. Bảng tính  
C. SQL  
D. DBMS  

**Đáp án:** B. **Giải thích:** Bảng tính thường cung cấp bộ lọc qua menu. SQL lọc bằng truy vấn; R có thể dùng hàm `filter()`; RStudio là môi trường làm việc với R, còn DBMS quản lý cơ sở dữ liệu.

### Câu 2

Một nhà phân tích cần truy vấn dữ liệu đang lưu trong cơ sở dữ liệu của doanh nghiệp. Ngôn ngữ nào được thiết kế để giao tiếp với cơ sở dữ liệu?

A. SQL  
B. R  
C. Markdown  
D. Công thức bảng tính  

**Đáp án:** A. **Giải thích:** SQL dùng để truy vấn và thao tác dữ liệu trong cơ sở dữ liệu. R có thể phân tích dữ liệu và bảng tính có thể mở tệp, nhưng không thay thế vai trò truy vấn cơ sở dữ liệu của SQL.

### Câu 3

Đặc điểm nào mô tả đúng R? (chọn nhiều)

A. Là mã nguồn mở, miễn phí và có thể sửa đổi.  
B. Chỉ dùng để vẽ biểu đồ, không xử lý dữ liệu.  
C. Có thể mở rộng bằng các gói cho nhiệm vụ cụ thể.  
D. Là một hệ quản trị cơ sở dữ liệu.  

**Đáp án:** A, C. **Giải thích:** R là ngôn ngữ mã nguồn mở và các gói bổ sung giúp giải quyết nhiệm vụ cụ thể. R còn xử lý và phân tích dữ liệu, nên B sai; R không phải DBMS, nên D sai.

### Câu 4

Theo tài liệu khóa học, nhóm công cụ nào được xem là phù hợp với bộ dữ liệu lớn?

A. Chỉ bảng tính  
B. Bảng tính và R  
C. Cả ba như nhau trong mọi trường hợp  
D. SQL và R  

**Đáp án:** D. **Giải thích:** Tài liệu khóa học nêu SQL và R phù hợp với bộ dữ liệu lớn, còn bảng tính thường phù hợp với bộ dữ liệu nhỏ. Đây là hướng dẫn tổng quát chứ không phải giới hạn kỹ thuật tuyệt đối.

### Câu 5

Nhận định sau đúng hay sai? SQL thường cần một công cụ bổ sung, chẳng hạn BI, để tạo trực quan hóa phục vụ phân tích.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** SQL chủ yếu truy vấn và tổ chức dữ liệu. Việc tạo biểu đồ thường dùng DBMS có tính năng hiển thị, công cụ BI hoặc công cụ phân tích khác.

### Câu 6

Ai phát triển R tại Đại học Auckland vào thập niên 1990, và tên R gợi đến điều gì?

**Đáp án:** Ross Ihaka và Robert Gentleman phát triển R tại Đại học Auckland vào thập niên 1990. Tên R lấy từ chữ cái đầu tên của Ross và Robert, đồng thời chơi chữ với ngôn ngữ S.

### Câu 7

Nêu hai lợi ích của việc lưu quy trình phân tích bằng R thay vì chỉ thao tác thủ công.

**Đáp án:** Mã R lưu lại các bước để nhà phân tích kiểm tra và chạy lại khi dữ liệu cập nhật. Mã cũng có thể được chia sẻ, giúp người khác xem cách phân tích được thực hiện.

## 12. Tóm tắt kiến thức

- Bảng tính tổ chức dữ liệu theo hàng và cột, có công thức, hàm và công cụ trực quan hóa; thường phù hợp với bộ dữ liệu nhỏ.
- SQL truy cập, lọc và tổ chức dữ liệu trong cơ sở dữ liệu; tài liệu khóa học xem đây là công cụ phù hợp với bộ dữ liệu lớn.
- R là ngôn ngữ đa năng cho thống kê, xử lý dữ liệu và biểu đồ; có thể lưu quy trình để tái tạo và chia sẻ phân tích.
- R phát triển từ S; Ross Ihaka và Robert Gentleman tạo R tại Đại học Auckland vào thập niên 1990.
- R mã nguồn mở, có gói mở rộng và cộng đồng hỗ trợ; RStudio là môi trường phổ biến dùng với R và cần cài R trước.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 7: Data Analysis with R Programming (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [RStudio: bốn khung làm việc và khi nào nên dùng](./05-rstudio-bon-khung-lam-viec-va-khi-nao-nen-dung.md) để nhận biết các khu vực làm việc và cách chúng hỗ trợ bạn viết, chạy, xem kết quả mã R.
