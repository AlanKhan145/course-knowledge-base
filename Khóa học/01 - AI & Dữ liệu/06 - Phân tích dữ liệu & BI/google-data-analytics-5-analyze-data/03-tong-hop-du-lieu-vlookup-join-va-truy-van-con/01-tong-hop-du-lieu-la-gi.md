---
id: "gda-analyze--18"
title: "Tổng hợp dữ liệu là gì: mục đích, quy trình và ứng dụng"
description: "Giải thích mục đích và quy trình tổng hợp dữ liệu, đồng thời vận dụng vào các tình huống thực tế."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tong-hop-du-lieu", "truy-van-con"]
objectives:
  - "Giải thích được tổng hợp dữ liệu và mục đích của quá trình này."
  - "Liệt kê và mô tả các bước tổng hợp dữ liệu."
  - "Phân biệt dữ liệu chi tiết với tập dữ liệu tóm tắt."
  - "Vận dụng quy trình tổng hợp vào tình huống marketing hoặc du lịch."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Tổng hợp dữ liệu là gì: mục đích, quy trình và ứng dụng

> [!SUMMARY] Tóm tắt nhanh
> Tổng hợp dữ liệu gom dữ liệu liên quan từ nhiều nguồn, kết hợp và tóm tắt chúng để làm rõ xu hướng, so sánh và thông tin hữu ích. Bài này trình bày quy trình tổng hợp và cách quá trình ấy hỗ trợ phân tích trong marketing, giáo dục và du lịch.

## 1. Tổng quan

Một bảng dữ liệu riêng lẻ thường chỉ cho thấy một phần của vấn đề. Khi cần so sánh kết quả giữa nhiều nhóm hoặc nhiều nguồn, nhà phân tích phải thu thập các mảnh dữ liệu phù hợp rồi kết hợp chúng thành một tập dữ liệu có ý nghĩa. Quá trình đó gọi là tổng hợp dữ liệu. Trong Module 3, đây là nền tảng để hiểu vì sao cần ghép dữ liệu trước khi học các cách tra cứu và kết hợp cụ thể như VLOOKUP, JOIN và truy vấn con. Mục tiêu không chỉ là gom thật nhiều dữ liệu, mà là tạo ra thông tin có thể dùng để trả lời câu hỏi phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích được tổng hợp dữ liệu và mục đích của quá trình này.
- [ ] Liệt kê và mô tả các bước tổng hợp dữ liệu.
- [ ] Phân biệt dữ liệu chi tiết với tập dữ liệu tóm tắt.
- [ ] Vận dụng quy trình tổng hợp vào tình huống marketing hoặc du lịch.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/10-on-tap-module-2.md). Hai ý cần nhớ là dữ liệu có thể đến từ nhiều nguồn và cần được chuẩn bị có tổ chức trước khi phân tích; khi kết hợp dữ liệu, các phần phải có mối liên hệ phù hợp với câu hỏi đang đặt ra.

## 4. Thử đoán trước

1. Vì sao một nhóm dữ liệu riêng lẻ có thể chưa đủ để so sánh kết quả giữa nhiều nhóm?
2. Nếu có dữ liệu từng học sinh, ta cần làm gì để tính tỷ lệ tốt nghiệp chung?
3. Trong ví dụ bộ xếp hình, bước nào tương ứng với việc kết hợp dữ liệu?

## 5. Kiến thức cốt lõi

### 5.1. Tổng hợp dữ liệu là gì?

**Data aggregation** (tổng hợp dữ liệu) là quá trình thu thập và kết hợp dữ liệu từ nhiều nguồn để tạo thành một tập hợp dữ liệu tóm tắt duy nhất. Kết quả có thể là bảng đã ghép các trường liên quan, hoặc những con số tóm lược như tổng, trung bình, giá trị nhỏ nhất và giá trị lớn nhất.

Tổng hợp không có nghĩa là xóa bỏ mọi chi tiết. Dữ liệu chi tiết vẫn có thể được giữ lại; phần tóm tắt được tạo ra nhằm giúp người phân tích nhìn thấy bức tranh chung nhanh hơn.

### 5.2. Mục đích của việc tổng hợp

Tổng hợp giúp xác định xu hướng, so sánh các nhóm hoặc thời điểm, và khám phá thông tin chi tiết hơn. Một số thống kê thường dùng là:

| Thống kê | Câu hỏi có thể trả lời |
|---|---|
| Trung bình | Một giá trị điển hình xấp xỉ là bao nhiêu? |
| Giá trị nhỏ nhất | Mức thấp nhất quan sát được là bao nhiêu? |
| Giá trị lớn nhất | Mức cao nhất quan sát được là bao nhiêu? |
| Tổng | Toàn bộ các giá trị cộng lại bằng bao nhiêu? |

Các hàm tính trung bình, tổng, giá trị lớn nhất và giá trị nhỏ nhất thường hỗ trợ việc tạo thống kê tóm tắt. Chọn thống kê nào phụ thuộc vào câu hỏi: tổng phù hợp với quy mô cộng dồn, còn trung bình phù hợp khi muốn xem mức điển hình. Một con số tóm tắt không tự giải thích nguyên nhân, vì vậy cần diễn giải trong bối cảnh dữ liệu.

### 5.3. Quy trình tổng hợp dữ liệu

Có thể hình dung quy trình qua bốn bước chính:

```mermaid
flowchart TD
    A["Xác định dữ liệu cần thiết"] --> B["Tìm nguồn liên quan"]
    B --> C["Thu thập dữ liệu về một nơi"]
    C --> D["Kết hợp và tóm tắt dữ liệu"]
    D --> E["Phân tích tập dữ liệu"]
```

Trước tiên, xác định câu hỏi và dữ liệu cần có. Tiếp theo, tìm các dữ liệu liên quan từ những nguồn khác nhau, rồi thu thập các mảnh dữ liệu về một nơi. Sau đó kết hợp chúng thành tập hợp có ý nghĩa hoặc thống kê tóm tắt. Cuối cùng, dùng tập dữ liệu đã tổng hợp để tìm xu hướng, so sánh và khám phá thông tin.

### 5.4. Ví dụ về tổng hợp

Dải Ngân Hà là một ví dụ dễ hình dung: đó là tập hợp gồm các ngôi sao, bụi và khí. Trong phân tích dữ liệu, có thể tổng hợp thông tin từng học sinh để tính tỷ lệ tốt nghiệp trung học chung. Dữ liệu riêng lẻ của từng học sinh được kết hợp thành một kết quả cấp trường, khu vực hoặc toàn bộ tập đang nghiên cứu, tùy phạm vi câu hỏi.

### 5.5. Truy vấn con trong bức tranh chung

**Subquery** (truy vấn con) là một truy vấn được lồng bên trong truy vấn khác. Truy vấn con có thể giúp tổ chức một phép tính hoặc lựa chọn dữ liệu trung gian, từ đó hỗ trợ tổng hợp dữ liệu hiệu quả hơn. Đây là một trong các kỹ thuật sẽ được học ở phần sau của Module 3; ở bài này chỉ cần hiểu vai trò khái quát của nó, chưa cần viết cú pháp.

## 6. Giải thích chi tiết

Tổng hợp giúp thông tin vốn khó nhận ra khi nhìn từng phần trở nên rõ hơn. Chẳng hạn, khi mỗi chiến dịch quảng cáo có một bảng kết quả riêng, khó so sánh hiệu quả giữa các chiến dịch hoặc theo thời gian. Đưa dữ liệu liên quan vào một cấu trúc thống nhất cho phép so sánh cùng một thước đo giữa các chiến dịch. Tương tự, dữ liệu từng học sinh giúp giữ mức chi tiết, trong khi tỷ lệ tốt nghiệp chung tạo một góc nhìn tóm tắt.

Một quy trình tốt bắt đầu từ câu hỏi, không phải từ việc gom mọi thứ có thể tìm thấy. Nếu câu hỏi là hiệu quả chiến dịch theo nhóm khách hàng, cần dữ liệu chiến dịch và thông tin nhóm khách hàng tương ứng. Nếu câu hỏi là so sánh giá du lịch giữa các đối thủ, cần thống nhất loại dịch vụ và thời điểm quan sát để phép so sánh có ý nghĩa.

> [!TIP] Mẹo
> Trước khi tổng hợp, viết câu hỏi phân tích thành một câu cụ thể. Sau đó xác định đơn vị cần so sánh, chẳng hạn chiến dịch, nhóm khách hàng, học sinh hoặc đối thủ.

> [!WARNING] Cảnh báo
> Một tập dữ liệu tóm tắt có thể che khuất khác biệt giữa các nhóm. Nếu chỉ xem trung bình chung, các nhóm có kết quả rất khác nhau vẫn có thể bị gộp vào cùng một con số. Hãy giữ dữ liệu chi tiết và kiểm tra nhóm phù hợp khi cần.

> [!NOTE] Ghi chú
> Thu thập, kết hợp, tóm tắt và phân tích là các hoạt động liên quan nhưng không đồng nhất. Thu thập đưa các mảnh dữ liệu về một nơi; kết hợp tạo quan hệ giữa chúng; tóm tắt rút ra các chỉ số; phân tích dùng kết quả để trả lời câu hỏi.

Tổng hợp cũng có giới hạn. Nếu các nguồn dùng định nghĩa khác nhau, phạm vi thời gian khác nhau hoặc đơn vị đo không tương thích, phép gộp có thể tạo ra kết quả gây hiểu lầm. Vì vậy, cần kiểm tra xem dữ liệu có thật sự liên quan và có thể so sánh được hay không. Các bài tiếp theo sẽ đi vào cách kết hợp dữ liệu cụ thể bằng VLOOKUP và JOIN, cũng như xử lý truy vấn bằng subquery.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn biết tỷ lệ tốt nghiệp trung học chung từ dữ liệu của từng học sinh ở nhiều lớp.

1. **Xác định dữ liệu cần thiết:** cần biết mỗi học sinh có tốt nghiệp hay chưa và thuộc phạm vi nào, chẳng hạn một trường trong một năm học.
2. **Tìm dữ liệu liên quan:** lấy các bảng có thông tin học sinh và trạng thái tốt nghiệp. Chỉ chọn những trường liên quan đến câu hỏi.
3. **Thu thập dữ liệu:** đưa các mảnh dữ liệu về một nơi. Đây giống như gom các mảnh xếp hình rơi vãi vào đúng hộp trước khi lắp.
4. **Kết hợp và tóm tắt:** đảm bảo mỗi học sinh được tính đúng một lần trong phạm vi đang xét, rồi tính tỷ lệ tốt nghiệp chung từ các kết quả cá nhân. Tập hợp đã hoàn chỉnh giống như bức tranh ghép từ các mảnh phù hợp.
5. **Phân tích:** xem tỷ lệ chung trả lời câu hỏi nào, rồi cân nhắc so sánh giữa các nhóm nếu cần tìm khác biệt.

Lý do đi theo thứ tự này là mỗi bước giải quyết một vấn đề riêng: chọn đúng dữ liệu, gom đủ phần, tạo tập hợp nhất quán, rồi mới diễn giải. Con số chung hữu ích để nhìn toàn cảnh; dữ liệu từng học sinh vẫn cần thiết nếu muốn tìm hiểu sâu hơn các nhóm.

## 8. Thực hành

Một nhóm du lịch muốn so sánh giá vé máy bay, phòng khách sạn và loại xe thuê giữa các đối thủ để điều chỉnh giá cạnh tranh hơn. Hãy phác thảo cách tổng hợp dữ liệu trước khi đưa ra quyết định.

- [ ] Nêu rõ câu hỏi phân tích và đơn vị so sánh.
- [ ] Liệt kê các dữ liệu cần thu thập từ những nguồn liên quan.
- [ ] Mô tả cách đưa các mảnh dữ liệu về một nơi và kết hợp chúng.
- [ ] Nêu ít nhất một cách tóm tắt và một giới hạn cần kiểm tra.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đặt câu hỏi: giá của các dịch vụ tương đương giữa những đối thủ thay đổi ra sao trong cùng một khoảng thời gian? Thu thập giá vé máy bay, phòng khách sạn và loại xe thuê, kèm thông tin đối thủ, loại dịch vụ và thời điểm quan sát. Đưa dữ liệu về một bảng thống nhất, ghép các dòng theo dịch vụ và đối thủ, rồi tính trung bình, giá nhỏ nhất hoặc giá lớn nhất theo nhóm phù hợp. Trước khi so sánh, cần kiểm tra dịch vụ có cùng điều kiện và đơn vị hay không; giá khác thời điểm hoặc khác loại phòng có thể không so sánh trực tiếp được. Kết quả có thể giúp doanh nghiệp cân nhắc điều chỉnh giá.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thu thập với tổng hợp** — thu thập đưa dữ liệu về một nơi; tổng hợp còn kết hợp và thường tạo ra tập dữ liệu tóm tắt.
- **Nhầm tập tóm tắt với dữ liệu chi tiết** — tỷ lệ chung cho thấy toàn cảnh, còn dữ liệu từng học sinh cho phép kiểm tra từng trường hợp hoặc nhóm.
- **Nhầm có nhiều dữ liệu với có dữ liệu phù hợp** — chỉ đưa vào dữ liệu liên quan đến câu hỏi và có thể so sánh.
- **Nhầm thống kê tóm tắt với kết luận cuối cùng** — trung bình, tổng, nhỏ nhất hoặc lớn nhất là thông tin hữu ích, nhưng cần diễn giải theo bối cảnh.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích tổng hợp dữ liệu bằng một ví dụ không dùng trong bài.
2. Vì sao việc xác định dữ liệu cần thiết nên diễn ra trước khi thu thập?
3. Khi nào một con số trung bình có thể che khuất khác biệt quan trọng?
4. Hãy mô tả cách quy trình tổng hợp hỗ trợ quyết định trong marketing hoặc du lịch.

## 11. Câu hỏi ôn tập

### Câu 1

Tổng hợp dữ liệu là quá trình nào?

A. Xóa các dữ liệu không giống nhau để bảng ngắn hơn  
B. Thu thập và kết hợp dữ liệu từ nhiều nguồn thành tập hợp tóm tắt có ý nghĩa  
C. Chuyển mọi dữ liệu thành biểu đồ  
D. Lưu dữ liệu mà không phân tích  

**Đáp án:** B. **Giải thích:** Tổng hợp thu thập và kết hợp dữ liệu để tạo tập hợp tóm tắt. A, C và D không mô tả đầy đủ quá trình này.

### Câu 2

Mục tiêu nào phù hợp với việc tổng hợp dữ liệu?

A. Làm cho mọi nhóm có cùng kết quả  
B. Loại bỏ nhu cầu đặt câu hỏi phân tích  
C. Ngăn người khác xem dữ liệu chi tiết  
D. Xác định xu hướng và so sánh các nhóm  

**Đáp án:** D. **Giải thích:** Tổng hợp giúp thấy xu hướng, so sánh và khám phá thông tin. Nó không làm các nhóm có cùng kết quả hay thay thế câu hỏi phân tích.

### Câu 3

Một nhà phân tích muốn biết giá trị lớn nhất trong một nhóm. Thống kê nào phù hợp nhất?

A. Giá trị lớn nhất  
B. Giá trị trung bình  
C. Tổng  
D. Giá trị nhỏ nhất  

**Đáp án:** A. **Giải thích:** Giá trị lớn nhất trực tiếp trả lời mức cao nhất. Các lựa chọn còn lại lần lượt cho biết mức điển hình, tổng cộng hoặc mức thấp nhất.

### Câu 4

Chọn nhiều: Những hoạt động nào có thể thuộc quy trình tổng hợp dữ liệu?

A. Xác định dữ liệu cần thiết  
B. Tìm dữ liệu liên quan từ nhiều nguồn  
C. Thu thập các mảnh dữ liệu về một nơi  
D. Bỏ qua việc phân tích sau khi đã thu thập  

**Đáp án:** A, B, C. **Giải thích:** Xác định nhu cầu, tìm nguồn và thu thập là các bước trong quy trình. D sai vì dữ liệu đã tổng hợp được dùng để phân tích.

### Câu 5

Truy vấn con là một truy vấn lồng bên trong truy vấn khác và có thể hỗ trợ tổng hợp dữ liệu hiệu quả hơn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Truy vấn con được đặt bên trong một truy vấn khác và có thể hỗ trợ xử lý dữ liệu trung gian cho việc tổng hợp.

### Câu 6

Một doanh nghiệp muốn so sánh giá vé máy bay, phòng khách sạn và xe thuê giữa các đối thủ để điều chỉnh giá. Vì sao họ cần tổng hợp dữ liệu?

A. Để mọi đối thủ có cùng mức giá  
B. Để không cần quan tâm dịch vụ đang so sánh  
C. Để kết hợp dữ liệu dịch vụ và đối thủ, từ đó so sánh có căn cứ  
D. Để chỉ giữ lại một mức giá bất kỳ  

**Đáp án:** C. **Giải thích:** Tổng hợp dữ liệu liên quan giúp doanh nghiệp so sánh giá các dịch vụ giữa đối thủ và cân nhắc điều chỉnh giá cạnh tranh. Các lựa chọn khác không tạo ra phép so sánh đáng tin cậy.

### Câu 7

Hãy nêu các bước chính để đi từ dữ liệu riêng lẻ đến một kết quả tóm tắt có thể phân tích.

**Đáp án:** Trước hết xác định dữ liệu cần thiết và tìm nguồn liên quan. Sau đó thu thập các mảnh dữ liệu về một nơi, kết hợp và tóm tắt chúng, rồi dùng tập dữ liệu đó để phân tích xu hướng hoặc so sánh.

## 12. Tóm tắt kiến thức

- Tổng hợp dữ liệu thu thập và kết hợp dữ liệu từ nhiều nguồn thành tập hợp tóm tắt có ý nghĩa.
- Quá trình này giúp xác định xu hướng, so sánh và khám phá thông tin chi tiết.
- Các thống kê thường dùng gồm trung bình, tổng, giá trị nhỏ nhất và giá trị lớn nhất.
- Quy trình đi từ xác định dữ liệu cần thiết, tìm nguồn, thu thập, kết hợp và tóm tắt đến phân tích.
- Marketing có thể tổng hợp kết quả chiến dịch; du lịch có thể tổng hợp giá dịch vụ giữa các đối thủ.
- Truy vấn con là truy vấn lồng trong truy vấn khác và có thể hỗ trợ tổng hợp hiệu quả hơn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu](./02-vlookup-cu-phap-va-chuan-bi-du-lieu.md)

Bài tiếp theo sẽ chỉ cách tra cứu và đưa thông tin liên quan từ một bảng vào bảng khác bằng VLOOKUP.
