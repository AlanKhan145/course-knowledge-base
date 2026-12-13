---
id: "gda-share--20"
title: "Nguyên tắc thiết kế và các lỗi cần tránh khi trực quan hóa dữ liệu"
description: "Vận dụng nguyên tắc thiết kế để tạo biểu đồ rõ ràng, trung thực và tránh các lỗi làm sai lệch cách đọc dữ liệu."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tableau", "thiet-ke-bieu-do"]
objectives:
  - "Giải thích sáu nguyên tắc thiết kế trực quan hóa dữ liệu."
  - "Nhận diện bảy lỗi phổ biến và nêu cách hạn chế tác hại."
  - "So sánh hậu quả của nhãn, màu sắc và tính năng tương tác được dùng quá mức."
  - "Vận dụng một danh sách kiểm tra để chỉnh sửa biểu đồ cho đúng khán giả."
prerequisites:
  - "Quy tắc 5 giây và bảng màu phân kỳ trong Tableau"
assessment: true
---

# Nguyên tắc thiết kế và các lỗi cần tránh khi trực quan hóa dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Một biểu đồ tốt giúp người xem nhận ra thông điệp nhanh, đọc đúng dữ liệu và không bị phân tán bởi chi tiết thừa. Bài này hệ thống sáu nguyên tắc thiết kế và bảy lỗi thường gặp để bạn kiểm tra biểu đồ trước khi chia sẻ.

## 1. Tổng quan

Trong Tableau, thêm nhãn, màu, trục, bộ lọc hay tương tác thường rất dễ, nhưng mỗi yếu tố mới đều có thể làm biểu đồ khó đọc hơn. Một hình ảnh trực quan chỉ hữu ích khi người xem hiểu được điều gì đang được so sánh và dữ liệu nói lên điều gì. Bài này nối tiếp việc áp dụng quy tắc 5 giây và bảng màu phân kỳ, chuyển trọng tâm sang chất lượng thiết kế và tính trung thực. Bạn sẽ học cách nhận ra khi nào cần giản lược và khi nào một lựa chọn thiết kế có nguy cơ bóp méo kết luận.

## 2. Mục tiêu học tập

- [ ] Giải thích sáu nguyên tắc thiết kế trực quan hóa dữ liệu.
- [ ] Nhận diện bảy lỗi phổ biến và nêu cách tránh.
- [ ] Phân tích ảnh hưởng của nhãn, phông chữ và tính năng tương tác đến độ rõ ràng.
- [ ] Dùng danh sách kiểm tra để cải thiện một biểu đồ cụ thể.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Quy tắc 5 giây và bảng màu phân kỳ trong Tableau](./05-quy-tac-5-giay-va-bang-mau-phan-ky-trong-tableau.md). Hai ý cần nhớ là người xem nên nắm thông điệp chính trong vài giây đầu, và màu sắc cần có chủ đích thay vì chỉ dùng để trang trí. Đồng thời, mọi biểu đồ đều cần thể hiện đúng dữ liệu và đúng phạm vi mà tiêu đề hàm ý.

## 4. Thử đoán trước

1. Khi nào thêm nhãn dữ liệu khiến biểu đồ khó đọc hơn?
2. Trục tung bắt đầu ở một giá trị khác không có luôn làm biểu đồ sai lệch không?
3. Một bảng điều khiển có nhiều bộ lọc và hiệu ứng tương tác có mặc nhiên dễ hiểu hơn không?

## 5. Kiến thức cốt lõi

### 5.1. Sáu nguyên tắc thiết kế

**Tối ưu tỷ lệ dữ liệu–mực** (data-ink ratio) là tập trung phần hiển thị vào dữ liệu có ích, giảm đường viền, lưới, nhãn lặp và trang trí không giúp đọc biểu đồ. Mục tiêu không phải xóa sạch mọi yếu tố phụ: trục và chú giải vẫn cần khi chúng giúp người xem hiểu dữ liệu.

| Nguyên tắc | Câu hỏi tự kiểm tra |
|---|---|
| Chọn trực quan phù hợp | Dạng biểu đồ này có dễ hiểu với khán giả và phù hợp câu hỏi không? |
| Tối ưu dữ liệu–mực | Yếu tố nào không giúp đọc hoặc so sánh dữ liệu? |
| Dùng định hướng hiệu quả | Văn bản có dễ đọc không; đổi hướng nhãn có giúp không? |
| Dùng màu có ý nghĩa | Màu có nhất quán, dễ phân biệt và phù hợp với người xem không? |
| Giới hạn số yếu tố | Có quá nhiều đường, lát, nhãn hoặc nhóm khiến việc so sánh khó không? |
| Tránh gây hiểu lầm | Trục, phạm vi và cách tổng hợp có thể khiến người xem kết luận sai không? |

Chọn trực quan phù hợp không có nghĩa lúc nào cũng chọn biểu đồ phức tạp. Một bảng đơn giản có thể tốt hơn khi người xem cần tra giá trị chính xác; biểu đồ có thể phù hợp hơn khi cần nhận ra xu hướng hoặc so sánh. Định hướng hiệu quả gồm bố trí và xoay văn bản để nhãn không chồng lên nhau, nhưng không nên buộc người xem nghiêng đầu để đọc.

### 5.2. Giới hạn độ phức tạp

Quá nhiều nhãn làm biểu đồ bận rộn, chiếm nhiều không gian và khiến chữ không thể hiển thị rõ. Trộn nhiều phông chữ trên các nhãn còn làm mắt người xem phải liên tục thích nghi. Dữ liệu tốt vẫn có thể bị làm hỏng bởi cách trình bày kém hiệu quả.

Một hướng dẫn thực hành được nêu trong tài liệu khóa học là tối đa năm đường trên biểu đồ đường và không quá bảy phần trong biểu đồ tròn. Đây là ví dụ để nhắc người thiết kế giới hạn số yếu tố, không phải luật cứng áp dụng cho mọi tình huống. Khi có nhiều chuỗi, hãy cân nhắc lọc, chia biểu đồ hoặc dùng dạng thể hiện khác; luôn cho người xem biết họ đang nhìn phần nào của dữ liệu.

### 5.3. Bảy lỗi cần tránh

| Lỗi | Hậu quả | Cách tránh |
|---|---|---|
| Cắt trục y | Chênh lệch có thể trông lớn hơn thực tế, nhất là khi so sánh độ dài cột. | Với biểu đồ cột, thường bắt đầu trục từ 0; nếu dùng phạm vi hẹp cho mục đích hợp lý, ghi rõ và giúp người xem thấy mốc trục. |
| Trục y kép không có nhãn rõ | Người đọc nhầm chuỗi nào gắn với thang đo nào hoặc so sánh trực tiếp hai thang khác đơn vị. | Gắn nhãn từng trục và chuỗi; giải thích đơn vị, kiểm tra xem hai thang có làm gợi ra quan hệ giả không. |
| Chỉ giới hạn dữ liệu để xác nhận phân tích | Phần dữ liệu trái với giả thuyết bị bỏ đi, khiến kết luận thiên lệch. | Nêu tiêu chí chọn phạm vi, xem xét toàn bộ khoảng thời gian/nhóm liên quan và công khai phần bị loại. |
| Nhóm dữ liệu sai | Cách chia nhóm có thể che xu hướng hoặc tạo ranh giới gây hiểu nhầm. | Chọn khoảng nhóm có lý do, áp dụng nhất quán và so sánh với một cách nhóm hợp lý khác. |
| Biểu đồ phần–tổng không cộng 100% | Các phần không thể hiện đúng một tổng thể hoặc dữ liệu bị thiếu/trùng. | Kiểm tra mẫu số, nhóm loại trừ và phép tính; chỉ dùng phần–tổng khi các phần tạo thành một tổng thể xác định. |
| Biểu đồ tích lũy che xu hướng | Tổng cộng dồn lấn át diễn biến riêng của từng nhóm. | Dùng biểu đồ đường riêng, biểu đồ nhỏ nhiều ô hoặc dạng khác khi cần xem xu hướng từng nhóm. |
| Làm mượt xu hướng sai | Đường mượt có thể che dao động thật hoặc gợi ra giá trị chưa được quan sát. | Giữ các điểm dữ liệu; nếu thêm đường làm mượt, phân biệt rõ nó với số đo thực và giải thích cách tính. |

### 5.4. Tương tác phải phục vụ thông điệp

Trực quan hóa tương tác có thể hữu ích cho cả khán giả lẫn nhà phân tích: lọc theo thời gian, chọn nhóm hoặc rê chuột xem chi tiết có thể hỗ trợ khám phá dữ liệu. Nhưng càng nhiều công cụ và tính năng, càng cần kiểm tra chất lượng và độ rõ của thông điệp. Nếu người xem phải đoán bộ lọc nào đang bật hoặc bấm nhiều lần mới hiểu điều chính, câu chuyện của dữ liệu dễ bị mất.

## 6. Giải thích chi tiết

### Trung thực trước khi trang trí

Một lựa chọn thiết kế có thể thay đổi điều người xem chú ý. Chẳng hạn, cắt trục tung trong biểu đồ cột làm phần chênh lệch trông ấn tượng hơn vì các cột không còn bắt đầu cùng một mốc. Tuy nhiên, không phải mọi trục y bắt đầu khác không đều sai: trong biểu đồ đường, phạm vi hẹp đôi khi giúp thấy biến động nhỏ. Khi dùng cách đó, cần ghi rõ thang đo và tránh khiến người xem hiểu nhầm mức thay đổi tuyệt đối.

Tương tự, trục y kép có thể hữu ích khi hai đại lượng khác đơn vị cần được quan sát cùng thời gian. Nhưng hai đường có vẻ giao nhau hay đi cùng nhau không chứng minh một đại lượng gây ra đại lượng kia; thang trái và phải có thể được điều chỉnh độc lập. Hãy ghi tên đơn vị cạnh mỗi trục, cân nhắc dùng hai biểu đồ xếp cạnh nhau, và chỉ giữ trục kép khi nó giúp trả lời câu hỏi cụ thể.

> [!WARNING] Coi chừng thiên lệch
> Chỉ chọn giai đoạn hoặc nhóm ủng hộ kết luận sẽ làm biểu đồ có vẻ thuyết phục nhưng thiếu công bằng. Hãy xác định phạm vi trước khi diễn giải, nêu tiêu chí lọc và kiểm tra phần dữ liệu không khớp giả thuyết.

### Nhóm và tổng thể cần có ý nghĩa

Nhóm dữ liệu làm dữ liệu dễ đọc hơn khi quy tắc tạo nhóm phù hợp. Nếu khoảng nhóm thay đổi tùy tiện, giá trị rơi hai bên ranh giới có thể làm phân bố trông khác đi. Với biểu đồ phần–tổng, mỗi phần cần thuộc cùng một tổng thể, cùng kỳ và không chồng lặp. Nếu các danh mục không bao phủ đủ tổng thể, không nên trình bày chúng như thể cộng lại thành 100%.

Biểu đồ tích lũy thường phù hợp để thấy tổng cộng dồn, nhưng đường của tổng có thể che chuyển động của từng nhóm. Hãy xác định người xem cần biết tổng hay cần so sánh từng thành phần. Làm mượt cũng cần thận trọng: đường cong tạo ra hình ảnh liền mạch, nhưng điểm giữa các lần đo không nhất thiết đã được quan sát.

> [!TIP] Kiểm tra độ rõ
> Ẩn thử đường lưới, nhãn lặp và màu trang trí. Nếu biểu đồ dễ đọc hơn mà vẫn giữ đủ ngữ cảnh, hãy bỏ chúng. Sau đó xem lại trên kích thước màn hình thực tế để phát hiện chữ nhỏ hoặc nhãn chồng lấn.

### Màu sắc và khả năng đọc

Dùng màu nhất quán để một danh mục không đổi màu giữa các biểu đồ liên quan. Không dựa riêng vào màu để phân biệt nhóm: có thể thêm nhãn, kiểu đường hoặc hình dạng để nhiều người đọc được. Trong Tableau, việc thêm màu cho từng thành phần rất nhanh, nhưng mỗi màu mới cũng tăng gánh nặng chú giải. Chỉ dùng màu nhấn cho điểm cần chú ý; phần còn lại nên giữ tiết chế.

## 7. Ví dụ minh họa

Giả sử bạn xây dựng biểu đồ Tableau về doanh số giả định của ba khu vực qua các tháng. Mục tiêu là cho quản lý biết khu vực nào tăng hoặc giảm, không phải chứng minh sẵn rằng một khu vực luôn dẫn đầu.

1. **Xác định khán giả và câu hỏi.** Người xem cần so sánh xu hướng theo thời gian. Biểu đồ đường có ba chuỗi là lựa chọn dễ đọc; bảng số có thể bổ sung nếu cần tra giá trị chính xác.
2. **Kiểm tra phạm vi.** Hiển thị đủ các tháng trong giai đoạn phân tích. Không bỏ tháng giảm chỉ vì chúng làm yếu kết luận mong muốn.
3. **Giảm phần thừa.** Loại bỏ nhãn trên mọi điểm nếu chúng chồng lấn; giữ nhãn cuối đường hoặc chú giải rõ ràng. Dùng cùng một phông chữ và lưới nhẹ.
4. **Chọn màu và hướng.** Dùng ba màu phân biệt được, nhất quán với chú giải. Đặt tên chuỗi gần cuối đường nếu đủ chỗ; nếu không, giữ chú giải và tránh xoay nhãn quá khó đọc.
5. **Kiểm tra tính trung thực.** Ghi đơn vị, xem trục thời gian có liên tục không, và không dùng đường mượt thay thế các điểm thật. Nếu trục tung bị thu hẹp để thấy biến động, ghi mốc và đọc thử xem nó có phóng đại cảm nhận không.
6. **Đánh giá tương tác.** Nếu thêm bộ lọc khu vực, đặt trạng thái ban đầu dễ hiểu và xác nhận người xem vẫn nhận ra thông điệp chính khi chưa thao tác.

Kết quả tốt không nhất thiết chứa mọi con số. Nó cho người xem thấy xu hướng cần thiết, giữ đủ ngữ cảnh và không che giấu lựa chọn lọc hay thang đo.

## 8. Thực hành

Bạn có một biểu đồ cột về bốn nhóm sản phẩm. Nhãn giá trị đặt trên từng cột bị chồng lấn; trục y bắt đầu cao hơn 0; màu sắc được chọn ngẫu nhiên; và tiêu đề chỉ ghi “Kết quả”. Hãy ghi lại ít nhất bốn chỉnh sửa trước khi xem lời giải.

- [ ] Viết câu hỏi mà biểu đồ cần trả lời và xác định khán giả.
- [ ] Đánh giá trục y và nguy cơ phóng đại chênh lệch.
- [ ] Đề xuất cách giảm nhãn và dùng màu có chủ đích.
- [ ] Viết tiêu đề nêu rõ chỉ số, nhóm hoặc thời gian liên quan.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể đổi tiêu đề thành “So sánh giá trị giữa bốn nhóm sản phẩm” nếu đó đúng là mục tiêu và dữ liệu; thêm đơn vị hoặc thời kỳ khi có thông tin. Với cột, bắt đầu trục y từ 0 để độ dài phản ánh chênh lệch một cách trực quan. Bỏ nhãn lặp trên từng cột hoặc chỉ giữ nhãn cần thiết, đồng thời bảo đảm giá trị vẫn có thể được tra cứu. Dùng màu trung tính cho các cột và một màu nhấn nếu cần làm nổi bật một nhóm theo tiêu chí đã nêu. Cuối cùng kiểm tra biểu đồ ở kích thước trình chiếu thực tế.

</details>

## 9. Những lỗi thường gặp

- **Nhầm giới hạn số yếu tố với luật cứng** — tối đa năm đường hoặc bảy phần là ví dụ hướng dẫn; số phù hợp tùy dữ liệu, mục tiêu và khả năng đọc.
- **Nhầm trục y khác 0 với lỗi trong mọi trường hợp** — xem loại biểu đồ, mục đích và cách ghi thang; cột thường cần mốc 0 để so sánh độ dài.
- **Nhầm tương tác với tính rõ ràng** — bộ lọc chỉ hữu ích nếu trạng thái và kết quả dễ hiểu, đồng thời thông điệp chính vẫn hiện ra.
- **Nhầm đường xu hướng mượt với dữ liệu quan sát** — đường mượt là phép biểu diễn/ước lượng, không phải các điểm đo bổ sung.

## 10. Giải thích bằng lời của bạn

1. Vì sao một biểu đồ nhiều nhãn có thể làm giảm khả năng hiểu dữ liệu?
2. Bạn sẽ chọn màu như thế nào để vừa nhất quán vừa dễ phân biệt?
3. Trong tình huống nào trục y kép có thể gây hiểu lầm, và bạn sẽ hạn chế điều đó ra sao?
4. Bạn sẽ kiểm tra điều gì trước khi chia sẻ một biểu đồ tương tác?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của việc tối ưu tỷ lệ dữ liệu–mực là gì?

A. Làm mọi biểu đồ chỉ còn dữ liệu, không có trục hay chú giải  
B. Tập trung vào thông tin cần thiết và giảm yếu tố thừa  
C. Thêm nhiều màu để phân biệt mọi điểm  
D. Thay biểu đồ bằng bảng trong mọi tình huống  

**Đáp án:** B. **Giải thích:** B đúng vì yếu tố hiển thị nên phục vụ việc đọc dữ liệu. A sai vì trục và chú giải có thể cần; C dễ làm biểu đồ rối; D bỏ qua mục đích và khán giả.

### Câu 2

Khi nào biểu đồ cột có trục y bắt đầu cao hơn 0 dễ làm người xem hiểu sai?

A. Khi tiêu đề nêu rõ đơn vị  
B. Khi có chú giải cho màu  
C. Khi các cột được sắp xếp theo giá trị  
D. Khi độ dài cột được dùng để so sánh nhưng phần gốc bị cắt  

**Đáp án:** D. **Giải thích:** D đúng vì cắt gốc có thể phóng đại chênh lệch độ dài. A, B và C không tự khắc phục vấn đề thang đo.

### Câu 3

Cách nào phù hợp nhất khi biểu đồ đường có quá nhiều nhãn bị chồng lấn?

A. Bỏ nhãn lặp, giữ nhãn cần thiết và tăng độ rõ của chú giải  
B. Dùng một phông chữ khác cho từng chuỗi  
C. Thu nhỏ chữ đến mức vừa khít  
D. Thêm màu cho từng nhãn nhưng giữ nguyên toàn bộ  

**Đáp án:** A. **Giải thích:** A giảm nhiễu mà vẫn duy trì khả năng nhận diện. B làm biểu đồ khó đọc hơn; C gây khó đọc; D tăng thêm yếu tố thị giác.

### Câu 4

Chọn tất cả cách giúp hạn chế nguy cơ biểu đồ tương tác làm mất thông điệp chính. (chọn nhiều)

A. Đặt trạng thái bộ lọc ban đầu dễ hiểu  
B. Thêm mọi tính năng có sẵn để người xem tự tìm hiểu  
C. Kiểm tra biểu đồ trước khi người xem thao tác  
D. Giữ tương tác phục vụ câu hỏi phân tích  

**Đáp án:** A, C, D. **Giải thích:** Các cách này giúp thông điệp rõ ngay từ đầu và giữ tính năng có mục đích. B làm tăng độ phức tạp mà không bảo đảm hữu ích.

### Câu 5

Một biểu đồ phần–tổng chỉ nên dùng khi các phần tạo thành một tổng thể xác định và cộng lại thành 100%. Chọn Đúng hoặc Sai.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đúng. Nếu nhóm bị thiếu, trùng hoặc khác mẫu số, hình thức phần–tổng có thể truyền đạt sai ý nghĩa.

### Câu 6

Vì sao đường làm mượt có thể gây hiểu nhầm, và cần trình bày nó thế nào nếu vẫn sử dụng?

**Đáp án:** Đường làm mượt có thể che dao động thật hoặc gợi ý giá trị chưa được quan sát. Nếu sử dụng, cần phân biệt nó với điểm dữ liệu thực và giải thích cách tính.

### Câu 7

Một báo cáo chỉ hiển thị giai đoạn tăng trưởng để củng cố kết luận rằng hiệu quả luôn cải thiện. Nêu lỗi và một cách khắc phục.

**Đáp án:** Đây là lỗi giới hạn dữ liệu theo hướng chỉ xác nhận phân tích. Cần nêu tiêu chí chọn phạm vi, xem xét toàn bộ giai đoạn liên quan và công khai phần dữ liệu bị loại.

## 12. Tóm tắt kiến thức

- Chọn dạng trực quan theo câu hỏi và khán giả; bảng đơn giản đôi khi hiệu quả hơn biểu đồ phức tạp.
- Giảm nhãn, phông chữ, màu và trang trí thừa; văn bản cần dễ đọc và có định hướng hợp lý.
- Giới hạn số yếu tố để người xem so sánh được; các ngưỡng ví dụ không phải luật cứng.
- Kiểm tra trục, phạm vi, quy tắc nhóm, tổng thể và cách làm mượt để tránh gây hiểu lầm.
- Tính năng tương tác hữu ích khi giữ cho thông điệp dữ liệu rõ ràng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Thực hành Tableau (3): biểu đồ phân tán, đường xu hướng và bảng điều khiển đầu tiên](./07-thuc-hanh-tableau-bieu-do-phan-tan-va-bang-dieu-khien-dau-tien.md) để áp dụng các nguyên tắc thiết kế vào một biểu đồ phân tán và bảng điều khiển.
