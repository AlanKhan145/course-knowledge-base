---
id: "gda-analyze--34"
title: "Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra"
description: "Giải thích mục tiêu, lợi ích và cách áp dụng quy trình xác thực để phát hiện dữ liệu sai trước khi phân tích và báo cáo."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "xac-thuc-du-lieu", "chat-luong-du-lieu"]
objectives:
  - "Giải thích mục tiêu và lợi ích của quy trình xác thực dữ liệu."
  - "Mô tả cách xác thực lặp lại trong các giai đoạn thu thập và phân tích."
  - "Vận dụng công thức kiểm tra số lượng nhân đơn giá và nhận diện dòng cần rà soát."
  - "Phân biệt kiểm tra dữ liệu với xử lý lỗi chia cho số không."
prerequisites:
  - "Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY"
assessment: true
---

# Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra

> [!SUMMARY] Tóm tắt nhanh
> Xác thực dữ liệu giúp kiểm tra dữ liệu có đúng định dạng, hợp lệ và nhất quán với quy tắc nghiệp vụ hay không. Kiểm tra sớm, lặp lại định kỳ sẽ giảm công sửa lỗi và giúp báo cáo đáng tin cậy hơn.

## 1. Tổng quan

Khi dữ liệu được nhập thủ công hoặc ghép từ nhiều hệ thống, một giá trị sai có thể lọt vào bảng mà không ai nhận ra ngay. **Data validation** (xác thực dữ liệu) là quá trình áp dụng quy tắc để ngăn dữ liệu không hợp lệ đi vào hoặc để phát hiện dữ liệu cần rà soát. Đây là phần nối tiếp các phép tính SQL và cách tránh lỗi chia cho không trong [Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY](./02-vi-du-tui-bo-chia-cho-khong-dat-ten-cot-group-by-order-by.md). Xác thực không chỉ diễn ra một lần: ta kiểm tra khi thu thập, khi chuẩn bị dữ liệu và trước khi dùng kết quả cho báo cáo.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu và lợi ích của quy trình xác thực dữ liệu.
- [ ] Mô tả cách xác thực lặp lại trong các giai đoạn thu thập và phân tích.
- [ ] Vận dụng công thức kiểm tra số lượng nhân đơn giá và nhận diện dòng cần rà soát.
- [ ] Phân biệt kiểm tra dữ liệu với xử lý lỗi chia cho số không.

## 3. Kiến thức cần chuẩn bị

Nên biết các phép tính cơ bản trong SQL, bí danh cột, `GROUP BY`, `ORDER BY` và cách dùng `CASE WHEN` để tránh phép chia không an toàn. Bài trước, [Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY](./02-vi-du-tui-bo-chia-cho-khong-dat-ten-cot-group-by-order-by.md), cung cấp bối cảnh cho các phép kiểm tra trong bài này.

Hai ý cần nhớ:

- Quy tắc kiểm tra phải gắn với ý nghĩa của cột và mục tiêu kinh doanh. Một giá trị khác thường chưa chắc đã sai.
- Phát hiện lỗi và sửa lỗi là hai việc khác nhau. Kết quả kiểm tra thường chỉ ra dòng cần điều tra, không tự chứng minh giá trị thay thế nào là đúng.

## 4. Thử đoán trước

1. Nếu số lượng nhân đơn giá không bằng giá mua, ta có thể kết luận ngay giá mua sai không?
2. Vì sao nên kiểm tra dữ liệu cả khi nhập lẫn trước khi lập báo cáo?
3. Danh sách thả xuống có thể giảm loại lỗi nào, và loại lỗi nào vẫn cần kiểm tra riêng?

## 5. Kiến thức cốt lõi

### 5.1. Xác thực là kiểm tra theo quy tắc

Xác thực dữ liệu là việc so sánh dữ liệu với các quy tắc đã xác định. Quy tắc có thể kiểm tra định dạng, phạm vi giá trị, sự đầy đủ hoặc mối quan hệ giữa các cột. Chẳng hạn, ngày giao dịch cần là ngày hợp lệ; số lượng thường phải lớn hơn không; tổng tiền có thể cần khớp với số lượng nhân đơn giá.

Một quy tắc tốt nói rõ điều gì được chấp nhận và điều gì cần xem xét. Quy tắc phải phù hợp với cách doanh nghiệp ghi nhận dữ liệu, nếu không nó sẽ gắn nhãn nhầm các trường hợp hợp lệ là lỗi.

### 5.2. Ngăn lỗi lúc nhập và phát hiện lỗi sau đó

Trong Google Sheets hoặc Excel, xác thực có thể giới hạn đầu vào bằng danh sách thả xuống. Người nhập chỉ chọn một giá trị trong danh sách như trạng thái đơn hàng đã được thống nhất. Công thức xác thực cũng có thể kiểm tra ngày tháng, địa chỉ email, số điện thoại hoặc mã sản phẩm.

Cách ngăn lỗi ở đầu vào giúp hạn chế sai sót do nhập tay. Nhưng danh sách cho phép không đảm bảo mọi thông tin đều đúng: người nhập vẫn có thể chọn nhầm một giá trị hợp lệ về hình thức nhưng sai với giao dịch thực tế. Vì vậy cần thêm các bước kiểm tra khác.

### 5.3. Quy trình xác thực lặp lại

Quy trình nên được lặp lại ở nhiều thời điểm. Một hệ thống quản lý cơ sở dữ liệu, bảng tính hoặc quy trình tự động có thể thực hiện các kiểm tra phù hợp. Với dữ liệu lớn, kiểm tra có hệ thống càng quan trọng vì lỗi nhỏ có thể ảnh hưởng nhiều dòng và khó tìm bằng mắt.

```mermaid
flowchart LR
    A["Nhập hoặc nhận dữ liệu"] --> B["Áp dụng quy tắc đầu vào"]
    B --> C["Kiểm tra sau khi tập hợp"]
    C --> D["Rà soát ngoại lệ"]
    D --> E["Dùng cho phân tích và báo cáo"]
    E --> F["Kiểm tra lại khi quy trình thay đổi"]
    F --> B
```

Việc lặp lại không có nghĩa là chạy máy móc cùng một kiểm tra bất kể hoàn cảnh. Khi quy trình kinh doanh thay đổi hoặc dữ liệu đến từ nguồn mới, quy tắc và cách kiểm tra cần được xem xét lại.

### 5.4. Dữ liệu tốt phục vụ quyết định

Dữ liệu có ích khi liên quan đến chỉ số và mục tiêu cụ thể của doanh nghiệp. Dữ liệu tốt giúp các bộ phận trao đổi trên cùng một cơ sở, hỗ trợ nhà quản lý và lãnh đạo đưa ra quyết định chính xác, kịp thời hơn. Chất lượng quan trọng hơn việc chỉ thu thập thật nhiều dữ liệu: một tập dữ liệu lớn nhưng sai hoặc không liên quan có thể dẫn đến kết luận yếu.

Xác thực cũng tăng tính minh bạch. Khi quy tắc rõ ràng và kết quả có thể kiểm tra lại, người khác có thể hiểu vì sao một dòng bị đánh dấu và đánh giá cách xử lý.

## 6. Giải thích chi tiết

### Kiểm tra đầu vào và kiểm tra sau khi thu thập

Kiểm tra đầu vào phù hợp với lỗi có thể ngăn ngay, ví dụ chọn trạng thái từ danh sách hoặc giới hạn một ô chỉ nhận ngày hợp lệ. Kiểm tra sau khi tập hợp dữ liệu phù hợp với các quan hệ phức tạp hơn, ví dụ đối chiếu giá trị mua với số lượng và đơn giá, tìm giá trị trùng lặp, hoặc nhận diện ngày không hợp lệ.

Các cột ngày tháng và số điện thoại cần được xem xét về định dạng. Mã sản phẩm có thể cần khớp với danh mục hợp lệ. Giá trị ngoại lệ hoặc trùng lặp cũng cần được tìm kiếm, nhưng ngoại lệ không đồng nghĩa với lỗi. Một sự kiện đặc biệt có thể tạo ra doanh số cao bất thường mà vẫn đúng. Xác thực giúp phân loại các trường hợp ấy để xử lý đúng cách.

> [!TIP] Mẹo
> Viết quy tắc bằng câu dễ kiểm tra, chẳng hạn “mỗi dòng bán hàng có số lượng dương” hoặc “giá mua bằng số lượng nhân đơn giá”. Sau đó xác định rõ ai sẽ xem xét các dòng không đạt.

### Dùng công nghệ tự động có giám sát

Google Sheets, Excel và các hệ thống cơ sở dữ liệu có thể hỗ trợ xác thực. Tự động hóa giúp chạy lại kiểm tra trên nhiều dòng nhanh hơn. AI hoặc máy học cũng có thể hỗ trợ phát hiện mẫu bất thường, nhưng một cảnh báo bất thường chưa phải kết luận dữ liệu sai. Người phân tích cần hiểu quy tắc, kiểm tra ngữ cảnh và quyết định cách xử lý.

> [!WARNING] Cảnh báo
> Không tự động xóa hoặc sửa mọi dòng bị đánh dấu. Nếu một ngoại lệ hợp lệ bị loại bỏ, kết quả phân tích có thể mất thông tin quan trọng.

### Tránh để lỗi phép tính làm gián đoạn kết quả

Trong bảng tính, `IFERROR` có thể trả về một giá trị thay thế khi công thức phát sinh lỗi, chẳng hạn khi chia cho số không. Trong SQL, `CASE WHEN` có thể kiểm tra mẫu số trước khi chia. Cách này tránh làm gián đoạn báo cáo, nhưng không thay thế việc xác định vì sao mẫu số bằng không hoặc giá trị đó có ý nghĩa nghiệp vụ gì.

Ví dụ, doanh thu trên mỗi đơn vị sẽ không xác định nếu số lượng bằng không. Có thể trả về `NULL` hoặc nhãn phù hợp để biểu thị chưa tính được, thay vì bịa ra một con số. Quy tắc xử lý cần nhất quán với mục đích báo cáo.

### Kiểm tra định kỳ và giảm rủi ro

Các kiểm tra cần được chạy định kỳ, nhất là khi quy trình kinh doanh thay đổi hoặc dữ liệu đến từ nhiều nguồn. Nếu dữ liệu được dùng trong báo cáo tài chính, phân tích hiệu quả hay quyết định vận hành, các bước kiểm tra giúp giảm rủi ro sai sót lan truyền. Một bảng tính được kiểm tra sạch ở tháng trước vẫn có thể chứa lỗi mới ở tháng này.

## 7. Ví dụ minh họa

Một cửa hàng bán lẻ nội thất muốn kiểm tra giá mua của từng món hàng. Quy tắc nghiệp vụ là giá mua bằng số lượng nhân đơn giá. Bảng nhỏ sau có số liệu minh họa:

| Mã đơn | Số lượng | Đơn giá | Giá mua đã ghi |
|---|---:|---:|---:|
| DH-101 | 2 | 1500000 | 3000000 |
| DH-102 | 3 | 800000 | 2400000 |
| DH-103 | 2 | 1250000 | 2000000 |

Giả sử các cột nằm lần lượt ở A đến D, hàng tiêu đề ở hàng 1 và dữ liệu bắt đầu từ hàng 2. Công thức tại E2 là:

`=IF(B2*C2<>D2, "Error", "Correct")`

Công thức dùng tham chiếu ô: `B2` là số lượng, `C2` là đơn giá, `D2` là giá mua. Không viết tên cột có khoảng trắng trực tiếp vào công thức. Kéo công thức xuống các hàng còn lại, ta nhận được:

| Mã đơn | Phép tính số lượng × đơn giá | Giá mua đã ghi | Kết quả |
|---|---:|---:|---|
| DH-101 | 3000000 | 3000000 | Correct |
| DH-102 | 2400000 | 2400000 | Correct |
| DH-103 | 2500000 | 2000000 | Error |

Cách đọc kết quả:

1. Với DH-101, `2 × 1500000 = 3000000`, bằng giá mua đã ghi nên công thức trả `Correct`.
2. Với DH-102, `3 × 800000 = 2400000`, cũng khớp.
3. Với DH-103, `2 × 1250000 = 2500000`, khác giá mua `2000000`, nên công thức trả `Error`.
4. Dòng DH-103 cần được đối chiếu với hóa đơn hoặc hệ thống bán hàng. Chưa thể biết số lượng, đơn giá hay giá mua đã ghi là trường sai chỉ từ phép so sánh.

Đây là ví dụ xác thực giúp phát hiện sai lệch giữa số lượng và giá trị mua, từ đó hỗ trợ kiểm soát hiệu quả bán hàng. Nó không tự sửa dữ liệu. Nếu giá trị mua đúng có thể bao gồm chiết khấu hoặc thuế chưa thể hiện trong bảng, quy tắc cần bổ sung các yếu tố đó.

## 8. Thực hành

Một cửa hàng ghi lại số lượng, đơn giá và tổng tiền cho ba dòng hàng. Quy tắc hiện tại là tổng tiền bằng số lượng nhân đơn giá.

| Mã dòng | Số lượng | Đơn giá | Tổng tiền đã ghi |
|---|---:|---:|---:|
| SP-21 | 4 | 25000 | 100000 |
| SP-22 | 1 | 175000 | 175000 |
| SP-23 | 3 | 40000 | 100000 |

Tự làm trước khi xem lời giải:

- [ ] Giả sử số lượng ở B, đơn giá ở C, tổng tiền ở D; viết công thức kiểm tra tại E2 bằng tham chiếu ô.
- [ ] Tính tổng tiền kỳ vọng cho từng dòng.
- [ ] Chỉ ra dòng nào cần rà soát.
- [ ] Nêu một lý do khiến dòng bị đánh dấu vẫn có thể không phải lỗi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tại E2 nhập `=IF(B2*C2<>D2, "Error", "Correct")` rồi sao chép xuống:

- SP-21: `4 × 25000 = 100000`, khớp, kết quả `Correct`.
- SP-22: `1 × 175000 = 175000`, khớp, kết quả `Correct`.
- SP-23: `3 × 40000 = 120000`, khác `100000`, kết quả `Error`.

SP-23 cần được kiểm tra với chứng từ hoặc quy tắc nghiệp vụ. Chẳng hạn, tổng tiền có thể đã trừ chiết khấu; nếu vậy, quy tắc đối chiếu cần tính đến chiết khấu thay vì xem ngay là lỗi.

</details>

## 9. Những lỗi thường gặp

- **Nhầm giá trị ngoại lệ với giá trị sai** — ngoại lệ là dấu hiệu cần xem xét; xác minh ngữ cảnh trước khi sửa hoặc loại bỏ.
- **Nhầm xác thực với làm sạch dữ liệu** — xác thực phát hiện hoặc ngăn giá trị không phù hợp; làm sạch còn bao gồm điều tra và sửa dữ liệu.
- **Nhầm danh sách thả xuống với bảo đảm dữ liệu đúng** — danh sách giới hạn lựa chọn, nhưng người dùng vẫn có thể chọn nhầm một mục hợp lệ.
- **Nhầm xử lý lỗi chia cho số không với xác thực toàn bộ dữ liệu** — `IFERROR` hoặc `CASE WHEN` quản lý một tình huống phép tính; chúng không kiểm tra mọi quy tắc về định dạng, trùng lặp hay nghiệp vụ.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho bốn gợi ý sau:

1. Xác thực dữ liệu là gì và thường kiểm tra điều gì?
2. Vì sao cần xác thực dữ liệu nhiều lần trong một dự án?
3. Một danh sách thả xuống giúp ích ra sao, và giới hạn của nó là gì?
4. Khi công thức đối chiếu trả `Error`, bạn cần làm gì trước khi sửa dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của xác thực dữ liệu là gì?

A. Tăng số lượng dòng trong bảng  
B. Ngăn hoặc phát hiện dữ liệu không phù hợp với quy tắc  
C. Thay thế mọi phép phân tích bằng tự động hóa  
D. Đảm bảo mọi giá trị ngoại lệ đều bị xóa  

**Đáp án:** B. **Giải thích:** Xác thực áp dụng quy tắc để hạn chế hoặc phát hiện dữ liệu cần xem xét. Nó không làm tăng dữ liệu, thay thế phân tích hay yêu cầu xóa mọi ngoại lệ.

### Câu 2

Tính năng nào phù hợp để hạn chế nhập trạng thái đơn hàng ngoài danh sách được chấp nhận?

A. Sắp xếp giảm dần  
B. Tạo biểu đồ  
C. Danh sách thả xuống có xác thực  
D. Tạo bản sao của bảng  

**Đáp án:** C. **Giải thích:** Danh sách thả xuống giới hạn lựa chọn theo các trạng thái hợp lệ đã định nghĩa. Các lựa chọn còn lại không kiểm soát giá trị nhập.

### Câu 3

Một công thức đối chiếu đánh dấu dòng doanh thu bất thường. Cách xử lý phù hợp nhất là gì?

A. Điều tra dòng đó theo chứng từ và quy tắc nghiệp vụ  
B. Xóa dòng ngay để báo cáo gọn hơn  
C. Thay mọi giá trị bằng trung bình  
D. Đổi tên cột để bỏ cảnh báo  

**Đáp án:** A. **Giải thích:** Cảnh báo cho biết cần rà soát chứ chưa chứng minh dữ liệu sai. Xóa hoặc thay giá trị tùy tiện có thể làm mất thông tin đúng.

### Câu 4

Trong bảng tính, các cột số lượng, đơn giá và giá mua lần lượt ở B, C, D. Công thức nào kiểm tra giá mua có bằng số lượng nhân đơn giá?

A. `=IF(B2+C2=D2, "Error", "Correct")`  
B. `=IF(B2*C2=D2, "Error", "Correct")`  
C. `=IF(B2/C2<>D2, "Correct", "Error")`  
D. `=IF(B2*C2<>D2, "Error", "Correct")`  

**Đáp án:** D. **Giải thích:** Công thức so sánh tích `B2*C2` với `D2`; nếu khác nhau thì trả `Error`, nếu bằng nhau thì trả `Correct`. A dùng phép cộng, B đảo nhãn, C dùng phép chia sai với quy tắc cần kiểm tra.

### Câu 5

Chọn tất cả nội dung đúng về xác thực dữ liệu. (chọn nhiều)

A. Có thể kiểm tra định dạng ngày, số điện thoại hoặc mã sản phẩm.  
B. Có thể hỗ trợ tìm giá trị trùng lặp hoặc ngoại lệ để rà soát.  
C. Mọi giá trị ngoại lệ đều chắc chắn là lỗi.  
D. Các quy tắc nên được xem xét khi quy trình hoặc nguồn dữ liệu thay đổi.  

**Đáp án:** A, B, D. **Giải thích:** Các định dạng, giá trị trùng lặp và ngoại lệ đều có thể được kiểm tra; quy tắc cần cập nhật theo bối cảnh. Ngoại lệ đôi khi là sự kiện hợp lệ nên C sai.

### Câu 6

Xác thực dữ liệu chỉ cần làm một lần trước khi tạo báo cáo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Xác thực cần lặp lại ở nhiều giai đoạn và định kỳ, đặc biệt khi quy trình kinh doanh đổi hoặc dữ liệu đến từ nguồn mới.

### Câu 7

Vì sao dữ liệu chất lượng thường quan trọng hơn việc chỉ thu thập thật nhiều dữ liệu? Trả lời ngắn.

**Đáp án:** Dữ liệu cần liên quan đến mục tiêu và đáng tin cậy để hỗ trợ kết luận. Một lượng dữ liệu lớn nhưng sai hoặc không liên quan vẫn có thể dẫn đến quyết định kém.

## 12. Tóm tắt kiến thức

- Xác thực dùng quy tắc để ngăn hoặc phát hiện dữ liệu sai định dạng, không hợp lệ hay không nhất quán.
- Danh sách thả xuống và công thức xác thực giúp hạn chế lỗi nhập thủ công; chúng không đảm bảo mọi lựa chọn đều đúng với thực tế.
- Cần kiểm tra lặp lại, nhất là khi quy trình kinh doanh thay đổi hoặc dữ liệu đến từ nhiều nguồn.
- Giá trị ngoại lệ cần được điều tra; không nên tự động xóa chỉ vì khác thường.
- Dữ liệu có chất lượng, minh bạch và gắn với mục tiêu giúp báo cáo đáng tin cậy và quyết định tốt hơn.
- `IFERROR` trong bảng tính và `CASE WHEN` trong SQL giúp xử lý lỗi phép tính như chia cho số không, nhưng không thay thế toàn bộ quy trình xác thực.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã](./04-sau-kieu-kiem-tra-xac-thuc-du-lieu.md) để phân loại các quy tắc kiểm tra thành những nhóm cụ thể và áp dụng có hệ thống.
