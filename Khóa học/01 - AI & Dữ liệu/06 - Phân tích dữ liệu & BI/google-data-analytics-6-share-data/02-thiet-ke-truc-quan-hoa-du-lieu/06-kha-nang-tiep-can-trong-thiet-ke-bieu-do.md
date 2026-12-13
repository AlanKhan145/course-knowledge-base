---
id: "gda-share--13"
title: "Khả năng tiếp cận trong thiết kế biểu đồ"
description: "Sau bài này, người học có thể nhận diện rào cản tiếp cận và thiết kế biểu đồ kèm phương án thay thế để nhiều người hiểu dữ liệu hơn."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "thiet-ke-bieu-do", "kha-nang-tiep-can"]
objectives:
  - "Giải thích vì sao khả năng tiếp cận cần được tính đến khi thiết kế biểu đồ."
  - "Liệt kê các cách giảm phụ thuộc vào màu sắc và hình ảnh."
  - "So sánh biểu đồ khó tiếp cận với phiên bản có nhãn, tương phản và phương án văn bản."
  - "Vận dụng checklist để đề xuất cải tiến cho một biểu đồ."
prerequisites:
  - "Tiêu đề, phụ đề, nhãn và chú thích: làm biểu đồ có ý nghĩa"
assessment: true
---

# Khả năng tiếp cận trong thiết kế biểu đồ

> [!SUMMARY] Tóm tắt nhanh
> Khả năng tiếp cận giúp người xem có những cách cảm nhận và xử lý thông tin khác nhau vẫn hiểu được thông điệp dữ liệu. Bài học trình bày các cách thiết kế biểu đồ và cung cấp phương án văn bản để giảm rào cản.

## 1. Tổng quan

Một biểu đồ chỉ hữu ích khi người xem có thể nhận ra điều nó muốn truyền đạt. Nhưng không phải ai cũng nhìn màu sắc, chữ nhỏ, hình dạng hoặc bố cục theo cùng một cách; một số người dùng công nghệ hỗ trợ hoặc cần thông tin dưới dạng văn bản. Theo tài liệu khóa học của Google, hơn một tỷ người trên thế giới có khuyết tật; đây là con số được nêu trong tài liệu khóa học và có thể đã cũ. Vì vậy, khả năng tiếp cận nên được tính đến ngay từ lúc thiết kế, thay vì thêm một phương án bổ sung vào cuối. Bài này tiếp nối cách dùng tiêu đề, nhãn và chú thích trong [Tiêu đề, phụ đề, nhãn và chú thích: làm biểu đồ có ý nghĩa](./05-tieu-de-phu-de-nhan-va-chu-thich.md), rồi tập trung vào cách để nhiều người tiếp nhận được cùng thông tin.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao khả năng tiếp cận cần được tính đến khi thiết kế biểu đồ.
- [ ] Liệt kê các cách giảm phụ thuộc vào màu sắc và hình ảnh.
- [ ] So sánh biểu đồ khó tiếp cận với phiên bản có nhãn, tương phản và phương án văn bản.
- [ ] Vận dụng checklist để đề xuất cải tiến cho một biểu đồ.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm cách tiêu đề, phụ đề, nhãn và chú thích giúp người xem đọc biểu đồ; xem lại [Tiêu đề, phụ đề, nhãn và chú thích: làm biểu đồ có ý nghĩa](./05-tieu-de-phu-de-nhan-va-chu-thich.md).

Hai ý cần nhớ:

- **Nhãn dữ liệu** cho biết một điểm, đường hoặc cột đại diện cho giá trị hay nhóm nào.
- **Chú giải** giải thích quy ước của màu sắc hoặc ký hiệu. Nếu chú giải khó tìm hoặc khó hiểu, người xem có thể không biết cần liên hệ màu nào với nhóm nào.

## 4. Thử đoán trước

1. Nếu một biểu đồ chỉ dùng màu đỏ và xanh để phân biệt hai nhóm, người không phân biệt được hai màu này sẽ gặp khó khăn gì?
2. Nhãn đặt ngay cạnh đường dữ liệu có thể giúp gì so với một chú giải ở xa?
3. Ngoài biểu đồ, bạn có thể cung cấp thông tin theo cách nào để người dùng công nghệ hỗ trợ vẫn tiếp cận được?

## 5. Kiến thức cốt lõi

### 5.1. Khả năng tiếp cận đặt người xem ở trung tâm

**Khả năng tiếp cận (accessibility)** trong thiết kế biểu đồ là việc giảm rào cản để người có những khả năng cảm nhận khác nhau có thể tiếp nhận và hiểu thông tin. Điều đó cũng thường làm biểu đồ dễ đọc hơn với tất cả người xem: người xem trên màn hình nhỏ, người đang vội, hay người chưa quen với chủ đề.

Thiết kế lấy khán giả làm trung tâm bắt đầu bằng câu hỏi: ai sẽ dùng biểu đồ, họ có thể gặp rào cản gì, và cần cách nào khác để truy cập cùng thông tin? Câu trả lời nên ảnh hưởng đến lựa chọn màu, cỡ chữ, nhãn, mô tả và dữ liệu đi kèm từ đầu.

### 5.2. Dùng nhãn trực tiếp và cung cấp văn bản thay thế

**Nhãn trực tiếp (direct labeling)** đặt tên nhóm hoặc giá trị ngay cạnh điểm dữ liệu tương ứng. Cách này giảm việc người xem phải dò qua lại giữa biểu đồ và chú giải. Nó đặc biệt hữu ích khi có ít đường hoặc nhóm; nếu biểu đồ quá dày, nhãn trực tiếp có thể chồng lấn, nên cần chọn lọc hoặc kết hợp bảng dữ liệu.

**Văn bản thay thế (alternative text, alt text)** là mô tả bằng chữ cho hình ảnh hoặc biểu đồ để người dùng trình đọc màn hình có thể tiếp cận nội dung không phải văn bản. Mô tả nên nêu loại biểu đồ, điều nó so sánh và thông điệp chính; nếu cần, cung cấp dữ liệu chi tiết ở dạng văn bản riêng. Alt text không nhất thiết phải chép mọi điểm dữ liệu khi có bảng dữ liệu đi kèm.

### 5.3. Cung cấp dữ liệu dưới dạng văn bản

Cung cấp dữ liệu trong Sheets hoặc Excel tạo thêm một cách truy cập và phân tích bên cạnh hình ảnh. Bảng nên có tên cột rõ ràng, dữ liệu có cấu trúc và thứ tự hợp lý để người dùng có thể đọc, lọc hoặc xử lý bằng công cụ phù hợp. Bảng dữ liệu không tự thay thế biểu đồ cho mọi người; hai dạng bổ sung cho nhau.

### 5.4. Làm rõ tiền cảnh và nền, mã hóa nhiều cách

**Độ tương phản (contrast)** là mức khác biệt dễ nhận thấy giữa tiền cảnh, chẳng hạn chữ hoặc đường dữ liệu, và nền phía sau. Tương phản rõ giúp nội dung quan trọng dễ phân biệt hơn, nhất là với người có thị lực hạn chế. Tránh đặt chữ mảnh màu nhạt trên nền gần giống màu chữ.

Không dùng màu sắc làm tín hiệu duy nhất. Hãy phối hợp màu với **hình dạng (shape)**, kiểu đường hoặc **họa tiết (pattern)** để nhóm dữ liệu còn phân biệt được khi màu không được cảm nhận chính xác hoặc khi in đơn sắc.

### 5.5. Giữ biểu đồ đơn giản và có trọng tâm

Quá nhiều chi tiết, nhãn, đường lưới hay màu cạnh tranh khiến người xem khó tìm thông điệp chính. Tối giản không có nghĩa là xóa mất ngữ cảnh cần thiết: giữ tiêu đề, đơn vị, nhãn và các chi tiết giúp diễn giải; bỏ phần trang trí hoặc lặp lại không phục vụ mục tiêu.

| Vấn đề | Cách khắc phục |
|---|---|
| Chú giải mơ hồ hoặc nằm xa dữ liệu | Gắn nhãn trực tiếp khi phù hợp, hoặc làm chú giải rõ và đặt gần biểu đồ |
| Chỉ dùng màu để phân biệt nhóm | Kết hợp màu với hình dạng, kiểu đường hoặc họa tiết |
| Chữ và đường khó tách khỏi nền | Tăng độ tương phản giữa tiền cảnh và nền |
| Biểu đồ nhiều chi tiết cạnh tranh | Loại bỏ yếu tố không phục vụ câu hỏi hoặc thông điệp |
| Nội dung chỉ tồn tại dưới dạng hình | Thêm alt text và dữ liệu có cấu trúc trong Sheets hoặc Excel |

### 5.6. Quy trình rà soát nhanh

```mermaid
flowchart LR
    A["Xác định người xem"] --> B["Chọn cách mã hóa"]
    B --> C["Kiểm tra nhãn và tương phản"]
    C --> D["Thêm mô tả và dữ liệu văn bản"]
    D --> E["Rà soát độ rõ"]
```

Quy trình này nhắc ta xem khả năng tiếp cận như một phần của thiết kế: bắt đầu từ người xem, chọn cách biểu diễn, sau đó kiểm tra cả biểu đồ lẫn phương án thay thế.

## 6. Giải thích chi tiết

Khả năng tiếp cận không phải một bộ trang trí thêm vào biểu đồ. Mỗi lựa chọn thiết kế có thể tạo ra một phụ thuộc: nếu chỉ dựa vào màu, người xem buộc phải phân biệt màu; nếu ý nghĩa chỉ thể hiện qua hình ảnh, người xem cần nhìn được hình hoặc có công cụ đọc được nội dung đó. Nhiều cách mã hóa và một bản dữ liệu văn bản giúp giảm các phụ thuộc đơn lẻ.

Nhãn trực tiếp hữu ích khi có thể đặt cạnh dữ liệu mà không làm rối biểu đồ. Với nhiều chuỗi dữ liệu giao nhau, việc gắn tất cả nhãn có thể gây chồng lấp; khi đó hãy gắn nhãn cho phần quan trọng, cải thiện chú giải, hoặc thêm bảng dữ liệu rõ ràng. Mục tiêu là giảm công sức giải mã nhưng vẫn giữ biểu đồ đọc được.

Alt text cần truyền đạt chức năng và ý nghĩa, không chỉ nói “hình biểu đồ”. Chẳng hạn, có thể mô tả rằng biểu đồ so sánh lượng đơn hàng theo tháng và tháng cuối kỳ cao hơn tháng đầu. Nếu các giá trị chính xác quan trọng, hãy cung cấp bảng dữ liệu thay vì nhồi toàn bộ số vào một mô tả ngắn.

> [!TIP] Mẹo
> Thử đọc biểu đồ khi che phần chú giải: nếu không thể biết đường nào thuộc nhóm nào, hãy cân nhắc nhãn trực tiếp hoặc một cách mã hóa bổ sung.

> [!WARNING] Cảnh báo
> Tăng độ tương phản không có nghĩa là dùng màu chói hoặc làm mọi yếu tố đậm như nhau. Hãy làm nổi phần cần đọc, đồng thời giữ chữ và các yếu tố phụ đủ rõ.

> [!NOTE] Ghi chú
> Tài liệu khóa học nêu rằng hơn một tỷ người trên thế giới có khuyết tật. Đây là thông tin được tài liệu khóa học đưa ra, không phải số liệu cập nhật được kiểm chứng trong bài này.

Một bảng Sheets hoặc Excel chỉ hữu ích khi cấu trúc của nó có thể đọc được: mỗi cột cần tên, các giá trị cần được gắn đúng hàng, và đơn vị cần rõ. Đồng thời, biểu đồ vẫn có vai trò giúp nhận ra xu hướng nhanh. Cung cấp cả hai dạng cho phép người dùng chọn cách làm việc phù hợp.

Cuối cùng, tính đơn giản phụ thuộc vào mục đích. Nếu biểu đồ cần cho thấy xu hướng chính, một loạt đường lưới dày và nhiều chú thích phụ có thể gây nhiễu. Nếu người xem cần so sánh chính xác, các nhãn giá trị hoặc bảng đi kèm có thể cần thiết. Hãy giữ nội dung thiết yếu và bỏ phần làm tăng tải nhận thức mà không giúp trả lời câu hỏi.

## 7. Ví dụ minh họa

Giả sử một nhóm theo dõi số yêu cầu hỗ trợ được xử lý và còn tồn theo từng tháng. Phiên bản đầu dùng hai đường màu đỏ và xanh, có chú giải ở dưới biểu đồ, nền xám và nhiều nhãn nhỏ. Biểu đồ không có mô tả, cũng không có bảng dữ liệu.

Cải thiện từng bước:

1. **Xác định vấn đề đọc:** Người xem phải nhớ màu nào là “đã xử lý” rồi dò chú giải. Người không phân biệt được hai màu có thể không xác định được đường nào tương ứng nhóm nào.
2. **Gắn nhãn gần dữ liệu:** Thêm nhãn “Đã xử lý” và “Còn tồn” ở cuối mỗi đường. Lý do: giảm việc dò qua lại giữa chú giải và dữ liệu.
3. **Dùng nhiều dấu hiệu:** Giữ màu nhưng cho một đường nét liền, đường kia nét đứt. Lý do: hai nhóm vẫn khác nhau khi màu không đủ hữu ích.
4. **Tăng độ rõ:** Dùng nền sáng, chữ và đường có độ tương phản rõ. Bỏ nhãn lặp lại và đường lưới không cần thiết, giữ tiêu đề, đơn vị tháng và các dấu mốc giúp đọc giá trị.
5. **Thêm phương án văn bản:** Viết alt text mô tả biểu đồ so sánh hai loại yêu cầu theo tháng và nêu xu hướng chính quan sát được trong dữ liệu thực tế. Cung cấp Sheets hoặc Excel có cột tháng, số yêu cầu đã xử lý và số còn tồn. Không đưa ra số cụ thể khi không có dữ liệu.

Phiên bản sau cho phép người xem nhận diện nhóm trực tiếp, phân biệt đường bằng nhiều tín hiệu và truy cập dữ liệu ngoài biểu đồ. Nếu đường giao nhau khiến nhãn chồng lấp, có thể đặt nhãn ở cuối đường hoặc thêm chú giải rõ ràng, thay vì cố dán nhãn vào mọi điểm.

## 8. Thực hành

**Đề bài:** Giả sử bạn nhận được biểu đồ cột so sánh mức độ hoàn thành nhiệm vụ của ba nhóm. Ba nhóm chỉ được phân biệt bằng ba màu; chữ màu nhạt trên nền trắng; chú giải đặt xa biểu đồ; có nhiều đường lưới và hình trang trí. Người xem cũng cần có thể truy cập dữ liệu ngoài biểu đồ.

Hãy ghi đề xuất sửa biểu đồ. Dùng checklist sau:

- [ ] Nêu ít nhất một cách giảm phụ thuộc vào chú giải màu.
- [ ] Đề xuất cách phân biệt nhóm bằng dấu hiệu ngoài màu sắc.
- [ ] Nêu cách cải thiện độ tương phản tiền cảnh và nền.
- [ ] Chỉ ra chi tiết nào có thể bỏ để biểu đồ đơn giản hơn.
- [ ] Đề xuất nội dung alt text và dạng dữ liệu văn bản đi kèm.
- [ ] Giải thích vì sao nên cân nhắc các thay đổi này từ đầu theo nhu cầu khán giả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể gắn nhãn tên nhóm gần các cột, nếu cách bố trí không gây chồng lấp; nếu không, đặt chú giải rõ ràng sát biểu đồ. Kết hợp màu với họa tiết hoặc ký hiệu khác nhau. Dùng chữ và cột dễ phân biệt với nền trắng. Bỏ đường lưới và hình trang trí không hỗ trợ so sánh. Alt text nên nêu biểu đồ so sánh mức hoàn thành giữa ba nhóm và tóm tắt kết quả nổi bật sau khi xem dữ liệu; kèm Sheets hoặc Excel có cột tên nhóm và giá trị. Các lựa chọn này nên được tính đến khi thiết kế để phương án tiếp cận phù hợp với biểu đồ ngay từ đầu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm chú giải với nhãn trực tiếp** — chú giải giải thích quy ước chung, còn nhãn trực tiếp đặt tên ngay cạnh đường, cột hoặc điểm dữ liệu.
- **Nhầm có màu khác nhau với đã dễ tiếp cận** — màu sắc cần được hỗ trợ bằng hình dạng, kiểu đường hoặc họa tiết.
- **Nhầm alt text với việc chép toàn bộ bảng số** — mô tả thay thế truyền đạt loại biểu đồ và thông điệp; bảng dữ liệu riêng phục vụ tra cứu giá trị.
- **Nhầm đơn giản với lược bỏ ngữ cảnh** — bỏ chi tiết thừa nhưng giữ tiêu đề, đơn vị và nhãn cần để hiểu dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Vì sao khả năng tiếp cận nên được xem xét từ đầu quá trình thiết kế?
2. Nhãn trực tiếp giúp giảm một rào cản nào khi đọc biểu đồ?
3. Bạn sẽ kết hợp màu với những tín hiệu nào khác?
4. Một phương án văn bản tốt cho biểu đồ của bạn cần bao gồm điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của khả năng tiếp cận trong thiết kế biểu đồ là gì?

A. Giúp nhiều người với cách tiếp nhận khác nhau hiểu được thông tin  
B. Làm tất cả biểu đồ có cùng màu sắc  
C. Thay dữ liệu bằng mô tả dài  
D. Loại bỏ mọi hình ảnh khỏi báo cáo  

**Đáp án:** A. **Giải thích:** Khả năng tiếp cận giảm rào cản để người xem hiểu dữ liệu. Các lựa chọn khác nhầm lẫn giữa một kỹ thuật đơn lẻ và mục tiêu thiết kế.

### Câu 2

Cách nào giúp người xem biết một đường biểu diễn nhóm nào mà không phải liên tục dò chú giải?

A. Thêm nhiều màu gần giống nhau  
B. Gắn nhãn tên nhóm gần đường dữ liệu  
C. Đặt chú giải ở cuối tài liệu  
D. Bỏ tiêu đề biểu đồ  

**Đáp án:** B. **Giải thích:** Nhãn trực tiếp đặt thông tin ngay cạnh dữ liệu. Các lựa chọn còn lại không làm rõ mối liên hệ hoặc làm mất ngữ cảnh.

### Câu 3

Một biểu đồ chỉ dùng màu sắc để phân biệt các nhóm. (Chọn nhiều) Những cải tiến nào phù hợp?

A. Thêm hình dạng hoặc kiểu đường khác nhau  
B. Làm nền và dữ liệu có màu gần như nhau  
C. Cung cấp dữ liệu có cấu trúc trong Sheets hoặc Excel  
D. Xóa tên các nhóm  

**Đáp án:** A, C. **Giải thích:** Hình dạng và kiểu đường tạo dấu hiệu ngoài màu; bảng dữ liệu tạo phương án văn bản. B làm giảm độ rõ, còn D làm mất thông tin.

### Câu 4

Vì sao nên cung cấp dữ liệu biểu đồ trong Sheets hoặc Excel?

A. Vì bảng tính thay thế được mọi mô tả biểu đồ  
B. Vì khi có bảng thì không cần nhãn trục  
C. Vì bảng tính giúp người dùng truy cập và phân tích dữ liệu mà không phụ thuộc riêng vào hình  
D. Vì nó khiến người xem luôn hiểu xu hướng ngay lập tức  

**Đáp án:** C. **Giải thích:** Dữ liệu dạng văn bản bổ sung một cách truy cập và phân tích. Nó không thay thế mọi phần giải thích hay bảo đảm mọi người tự hiểu xu hướng.

### Câu 5

Đúng hay sai: Nếu một biểu đồ dùng màu có độ tương phản cao thì không cần dùng hình dạng hoặc họa tiết để phân biệt nhóm.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không nên dựa chỉ vào màu sắc. Hình dạng, kiểu đường hoặc họa tiết cung cấp thêm dấu hiệu phân biệt.

### Câu 6

Một biểu đồ có chữ nhạt trên nền gần cùng màu và nhiều chi tiết trang trí. Hướng xử lý nào hợp lý nhất?

A. Thêm thêm màu để mọi phần đều nổi bật  
B. Tăng độ tương phản và bỏ chi tiết không phục vụ thông điệp  
C. Thu nhỏ chữ để nhường chỗ cho trang trí  
D. Chuyển chú giải sang trang khác  

**Đáp án:** B. **Giải thích:** Tách tiền cảnh khỏi nền giúp đọc rõ hơn; loại chi tiết thừa giúp tìm thông điệp chính. Các phương án khác không giải quyết rào cản hoặc làm biểu đồ khó đọc hơn.

### Câu 7

Nêu hai cách giúp người khiếm thị tiếp cận thông tin trong biểu đồ và giải thích ngắn gọn tác dụng của mỗi cách.

**Đáp án:** Có thể cung cấp alt text để trình đọc màn hình truyền đạt loại biểu đồ và thông điệp chính. Có thể kèm dữ liệu có cấu trúc trong Sheets hoặc Excel để người dùng truy cập và phân tích các giá trị mà không phụ thuộc vào hình ảnh.

## 12. Tóm tắt kiến thức

- Thiết kế lấy khán giả làm trung tâm và tính khả năng tiếp cận ngay từ đầu.
- Gắn nhãn trực tiếp khi phù hợp để giảm việc dò chú giải.
- Cung cấp alt text và dữ liệu dạng văn bản trong Sheets hoặc Excel.
- Dùng độ tương phản rõ giữa tiền cảnh và nền; không mã hóa nhóm chỉ bằng màu.
- Giữ biểu đồ đơn giản nhưng bảo toàn tiêu đề, đơn vị và thông tin cần để hiểu dữ liệu.

## 13. Tài liệu tham khảo

1. Ghi chú học tập của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization (ghi chú tiếng Việt).
2. [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./07-on-tap-module-2.md) để củng cố các nguyên tắc thiết kế và tự kiểm tra mức độ nắm bài.
