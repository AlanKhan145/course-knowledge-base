---
id: "star-shooter--11"
title: "Hoàn thiện hình ảnh và hiệu ứng hậu kỳ"
description: "Bạn sẽ chọn, cấu hình và kiểm tra hiệu ứng hậu kỳ để làm hình ảnh game bắn phi thuyền rõ nét, nhất quán và có chủ đích."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["unity", "csharp", "do-hoa-2d", "hieu-ung-hau-ky"]
objectives:
  - "Giải thích hậu kỳ tác động thế nào lên hình ảnh sau khi cảnh game được dựng."
  - "So sánh hình ảnh gốc với hình ảnh đã áp dụng hiệu ứng hậu kỳ."
  - "Vận dụng quy trình chọn, cấu hình và kiểm tra hiệu ứng trong một cảnh 2D."
  - "Nhận diện giới hạn và lỗi thường gặp khi hoàn thiện hình ảnh."
prerequisites:
  - "Ôn tập: Xây dựng gameplay"
assessment: true
---

# Hoàn thiện hình ảnh và hiệu ứng hậu kỳ
> [!SUMMARY] Tóm tắt nhanh
> Hậu kỳ giúp thống nhất màu sắc và nhấn mạnh những khoảnh khắc quan trọng sau khi cảnh đã được dựng. Bài này hướng dẫn bạn thêm hiệu ứng vừa đủ để game bắn phi thuyền dễ đọc và có cảm giác hoàn thiện hơn.

## 1. Tổng quan
Sau khi gameplay hoạt động, hình ảnh vẫn có thể trông rời rạc: nền, phi thuyền, đạn và vụ nổ chưa cùng một phong cách. **Post-processing** (xử lý hậu kỳ) là nhóm thao tác áp dụng lên hình ảnh đã được camera ghi nhận để điều chỉnh diện mạo cuối cùng. Trong khóa học, đây là bước hoàn thiện phần nhìn trước khi chuyển sang tài nguyên nghe nhìn và phản hồi gameplay. Hậu kỳ có thể làm trò chơi trông chuyên nghiệp hơn và đưa chất lượng cảm nhận gần với game thương mại, nhưng hiệu ứng không thay thế được bố cục, tài nguyên rõ ràng hay gameplay tốt.

## 2. Mục tiêu học tập
- [ ] Giải thích hậu kỳ tác động thế nào lên hình ảnh sau khi cảnh game được dựng.
- [ ] So sánh hình ảnh gốc với hình ảnh đã áp dụng hiệu ứng hậu kỳ.
- [ ] Vận dụng quy trình chọn, cấu hình và kiểm tra hiệu ứng trong một cảnh 2D.
- [ ] Nhận diện giới hạn và lỗi thường gặp khi hoàn thiện hình ảnh.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Ôn tập: Xây dựng gameplay](../02-xay-dung-gameplay/06-on-tap-xay-dung-gameplay.md). Bạn cần nhớ camera hiển thị thế giới game lên màn hình, còn sprite là hình ảnh 2D gắn với các đối tượng như tàu, đạn và thiên thạch. Hậu kỳ nằm sau bước dựng cảnh: nó điều chỉnh hình ảnh đầu ra, không tự tạo ra hành vi va chạm hay luật chơi.

## 4. Thử đoán trước
1. Nếu làm toàn màn hình sáng và mờ hơn, người chơi có chắc nhận ra viên đạn đang bay tới không?
2. Hiệu ứng hậu kỳ có thể sửa một sprite bị vẽ sai hình dạng không?
3. Bạn sẽ so sánh hiệu ứng bằng cách nào để biết nó thực sự giúp cảnh chơi?

## 5. Kiến thức cốt lõi

### 5.1. Hậu kỳ ở đâu trong quy trình hiển thị
Camera thu nhận các đối tượng đã được sắp xếp và vẽ trong cảnh. Sau đó, một hoặc nhiều hiệu ứng có thể biến đổi màu sắc, độ sáng, độ tương phản hoặc vùng sáng của hình ảnh cuối. Tùy phiên bản Unity và cách cấu hình dự án, công cụ và tên mục cài đặt có thể khác nhau; vì vậy hãy hiểu mục đích của hiệu ứng thay vì ghi nhớ một vị trí menu cố định.

```mermaid
flowchart LR
A["Sprite và cảnh"] --> B["Camera dựng hình"]
B --> C["Hiệu ứng hậu kỳ"]
C --> D["Hình ảnh trên màn hình"]
```

### 5.2. Hậu kỳ và tài nguyên gốc
Một hiệu ứng có thể làm màu xanh của nền sâu hơn, làm ánh sáng quanh vụ nổ nổi bật hơn hoặc tạo cảm giác hình ảnh dịu hơn. Nó tác động lên kết quả camera ghi nhận, trong khi chỉnh sprite thay đổi chính tài nguyên hoặc cách đối tượng được vẽ. Nếu tàu có đường viền khó nhìn, trước hết kiểm tra kích thước, màu, độ tương phản với nền và vị trí; thêm hiệu ứng toàn màn hình có thể khiến vấn đề nặng hơn.

| Cách chỉnh | Tác động chính | Dùng khi | Giới hạn |
|---|---|---|---|
| Chỉnh sprite hoặc màu đối tượng | Thay đổi một tài nguyên hay đối tượng cụ thể | Tàu hoặc đạn cần rõ hơn | Cần chỉnh từng tài nguyên liên quan |
| Chỉnh ánh sáng trong cảnh | Tác động lên vùng hoặc đối tượng được chiếu sáng | Muốn tạo vùng sáng có vị trí | Cần cấu hình phù hợp với pipeline và kiểu sprite |
| Hậu kỳ toàn khung hình | Thay đổi diện mạo hình ảnh camera | Muốn thống nhất màu hoặc nhấn không khí | Có thể làm mọi đối tượng, kể cả giao diện, khó đọc |

### 5.3. Chọn hiệu ứng theo mục đích
**Color grading** (điều chỉnh tông màu) thay đổi cảm giác màu tổng thể. **Bloom** (quầng sáng) làm vùng sáng lan nhẹ sang vùng lân cận, phù hợp để nhấn tia năng lượng hoặc vụ nổ. **Vignette** (tối viền) làm rìa khung hình tối hơn để hướng mắt về giữa. **Depth of field** (độ sâu trường ảnh) làm một số vùng mờ dựa trên khoảng cách; với game nhìn từ trên xuống, hiệu ứng này thường không cần thiết nếu mọi đối tượng đều phải rõ.

Chỉ chọn hiệu ứng khi bạn có mục đích thị giác cụ thể. Ví dụ, nếu muốn người chơi tập trung vào tâm cảnh, tối viền nhẹ có thể hỗ trợ. Nếu muốn đạn phát sáng nổi bật, quầng sáng có thể giúp, nhưng đạn vẫn cần hình dạng và màu phân biệt được khi hiệu ứng bị tắt.

### 5.4. Kiểm tra khả năng đọc hình ảnh
Hình ảnh đẹp cần đồng thời truyền tải thông tin. Trong game bắn phi thuyền, người chơi phải phân biệt tàu của mình, địch, đạn, vật cản và giao diện trong thời gian ngắn. Hậu kỳ làm tăng độ tương phản ở vùng này có thể giảm độ tương phản ở vùng khác. Hãy kiểm tra khi cảnh có nhiều đối tượng, không chỉ lúc màn hình gần trống.

## 6. Giải thích chi tiết
Hậu kỳ thường hữu ích khi các thành phần đã tương đối hoàn chỉnh nhưng thiếu sự thống nhất. Chẳng hạn nền xanh tím, tàu có màu ấm và vụ nổ trắng chói có thể tạo cảm giác mỗi tài nguyên đến từ một trò chơi khác nhau. Một lớp điều chỉnh màu nhẹ có thể đưa chúng về cùng bảng màu. Đây là bước tinh chỉnh; nếu sprite mờ, độ phân giải không phù hợp hoặc bố cục lộn xộn, hãy sửa nguyên nhân gốc trước.

Mức hiệu ứng cần phục vụ mục đích. Quầng sáng quá mạnh có thể làm hai viên đạn gần nhau nhập thành một mảng sáng. Tối viền quá rõ có thể che vật thể ở rìa. Làm mờ toàn cảnh có thể khiến người chơi không xác định được đâu là vật thể nguy hiểm. Mỗi hiệu ứng nên được bật riêng để bạn nhận ra nó đóng góp điều gì.

> [!TIP] So sánh có kiểm soát
> Chụp hoặc quan sát cùng một cảnh ở cùng thời điểm, cùng kích thước cửa sổ và cùng trạng thái chơi. Bật rồi tắt một hiệu ứng mỗi lần; như vậy bạn sẽ nhận ra thay đổi đến từ đâu.

Hậu kỳ không phải lúc nào cũng chỉ là trang trí. Một thay đổi màu có thể làm tín hiệu gameplay rõ hơn, ví dụ phân biệt vùng nguy hiểm bằng màu nóng. Tuy nhiên, màu sắc không nên là dấu hiệu duy nhất nếu người chơi có thể gặp khó khăn khi phân biệt màu. Hình dạng, chuyển động hoặc biểu tượng cũng nên truyền cùng thông tin. Phần thiết kế phản hồi gameplay sẽ được mở rộng trong bài tiếp theo.

> [!WARNING] Ưu tiên độ rõ
> Nếu hiệu ứng làm khó phân biệt tàu, đạn, địch hoặc chữ giao diện, hãy giảm cường độ hoặc bỏ hiệu ứng. Cảm giác điện ảnh không bù được việc người chơi không đọc được tình huống.

Một số hiệu ứng cần pipeline dựng hình hoặc cấu hình camera tương thích. Nếu không thấy hiệu ứng, kiểm tra pipeline của dự án, thành phần xử lý hậu kỳ, camera đang dùng và phạm vi áp dụng. Tên gói, thành phần và giao diện cấu hình thay đổi theo phiên bản Unity. Không nên thêm đồng thời nhiều gói hậu kỳ chỉ vì một hiệu ứng chưa xuất hiện; hãy xác định đúng đường dựng hình đang dùng trước.

## 7. Ví dụ minh họa
Giả sử cảnh bắn phi thuyền có nền không gian tối, tàu người chơi màu xanh, địch màu đỏ và đạn trắng. Vụ nổ hiện lên nhưng không nổi bật; bạn muốn tăng cảm giác năng lượng mà vẫn nhận ra đạn.

1. Chạy cảnh và quan sát một tình huống có tàu, địch, đạn và vụ nổ. Ghi nhận điểm cần cải thiện: vụ nổ chưa được nhấn mạnh, còn đạn đã đủ rõ.
2. Chọn một hiệu ứng có mục đích gần nhất, chẳng hạn quầng sáng nhẹ cho vùng vụ nổ. Không bắt đầu bằng cách tăng sáng toàn khung hình vì điều đó cũng tác động lên đạn và nền.
3. Bật hiệu ứng với cường độ thấp, rồi quan sát lúc vụ nổ xuất hiện cùng lúc với các viên đạn. Nếu chúng hòa vào nhau, giảm cường độ hoặc giới hạn vùng sáng bằng cách chỉnh tài nguyên và cách tạo vụ nổ.
4. Tắt hiệu ứng để so sánh cùng tình huống. Giữ cấu hình chỉ khi vụ nổ dễ nhận ra hơn mà tàu, địch và đạn vẫn phân biệt được.

Lý do của quy trình này là mỗi thay đổi có thể kiểm chứng được. Bạn đang đánh giá khả năng đọc cảnh, không chỉ hỏi hình ảnh có sáng hoặc bắt mắt hơn hay không.

## 8. Thực hành
Tạo một phiên bản hoàn thiện cho một cảnh gameplay hiện có. Không cần tạo cơ chế mới. Mục tiêu là thử một hướng hậu kỳ và quyết định có giữ lại hay không.

- [ ] Chạy cảnh và liệt kê những đối tượng người chơi phải nhận diện nhanh.
- [ ] Chọn một vấn đề thị giác cụ thể, như màu tổng thể chưa thống nhất hoặc vụ nổ chưa nổi bật.
- [ ] Chọn một hiệu ứng phù hợp với vấn đề đó và chỉ bật hiệu ứng ấy trước.
- [ ] So sánh lúc bật và tắt trong cùng tình huống chơi.
- [ ] Kiểm tra chữ giao diện, tàu, đạn, địch và vật cản ở giữa lẫn rìa màn hình.
- [ ] Ghi lại quyết định: giữ, giảm cường độ hay bỏ hiệu ứng, kèm lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý là giữ hiệu ứng điều chỉnh tông màu ở mức nhẹ nếu nó làm nền và sprite có cảm giác thống nhất mà vẫn giữ tương phản của tàu, địch và đạn. Nếu vấn đề là vụ nổ thiếu điểm nhấn, có thể thử quầng sáng riêng cho vụ nổ; nếu quầng sáng khiến đạn trắng bị lẫn, giảm mức hiệu ứng hoặc chỉnh tài nguyên vụ nổ thay vì tăng sáng toàn cảnh. Quyết định cuối cùng cần dựa trên cảnh đang chơi và khả năng đọc đối tượng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm hậu kỳ với sửa sprite** — hậu kỳ tác động lên hình ảnh camera; sprite là tài nguyên cụ thể. Hãy sửa sprite khi hình dáng hoặc chi tiết của riêng nó sai.
- **Nhầm sáng hơn với rõ hơn** — tăng sáng có thể làm vùng sáng mất chi tiết. Kiểm tra khả năng phân biệt đối tượng thay vì chỉ nhìn độ rực.
- **Nhầm hiệu ứng đẹp với hiệu ứng phù hợp** — một hiệu ứng có thể hợp ảnh tĩnh nhưng gây rối trong lúc chơi. Quan sát cả tình huống có nhiều chuyển động.
- **Nhầm lỗi cấu hình với hiệu ứng không hỗ trợ** — khi không thấy kết quả, kiểm tra pipeline, camera và phạm vi áp dụng trước khi kết luận.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả hậu kỳ diễn ra ở giai đoạn nào trong việc đưa hình ảnh lên màn hình.
2. Hãy nêu một trường hợp nên chỉnh sprite thay vì áp dụng hiệu ứng toàn cảnh.
3. Hãy giải thích vì sao quầng sáng quá mạnh có thể gây khó khăn trong game bắn phi thuyền.
4. Hãy viết quy trình ngắn để đánh giá một hiệu ứng có nên được giữ lại không.

## 11. Câu hỏi ôn tập

### Câu 1
Hậu kỳ thường tác động lên phần nào của quy trình hiển thị?

A. Hình ảnh camera đã dựng trước khi xuất hiện trên màn hình  
B. Luật tính sát thương của từng viên đạn  
C. Tốc độ sinh kẻ địch của bộ quản lý gameplay  
D. Dữ liệu điều khiển bàn phím trước khi trò chơi đọc  

**Đáp án:** A. **Giải thích:** Hậu kỳ biến đổi diện mạo hình ảnh đầu ra; các lựa chọn còn lại thuộc logic gameplay hoặc điều khiển.

### Câu 2
Trong game bắn phi thuyền, bạn muốn nhấn mạnh vụ nổ nhưng không muốn toàn bộ cảnh sáng lên. Hướng thử nào phù hợp nhất?

A. Tăng sáng mọi sprite trong dự án cùng lúc  
B. Thử quầng sáng nhẹ tập trung ở vùng vụ nổ  
C. Làm mờ toàn bộ hình ảnh của camera  
D. Tối viền mạnh để che mọi chi tiết ở rìa  

**Đáp án:** B. **Giải thích:** Quầng sáng có thể nhấn vùng sáng của vụ nổ; các phương án khác tác động rộng hoặc làm giảm khả năng đọc cảnh.

### Câu 3
Khi sprite phi thuyền bị vẽ sai hình dạng, lựa chọn nào xử lý trực tiếp nguyên nhân nhất?

A. Tăng độ sâu trường ảnh toàn màn hình  
B. Thêm tối viền quanh camera  
C. Chỉnh sprite hoặc cách đối tượng được vẽ  
D. Tăng quầng sáng cho nền không gian  

**Đáp án:** C. **Giải thích:** Lỗi nằm ở tài nguyên hoặc cách vẽ đối tượng, nên cần sửa tại đó; hậu kỳ toàn cảnh không sửa hình dạng sai.

### Câu 4
Trong các lựa chọn sau, hãy chọn nhiều phát biểu đúng về việc đánh giá hậu kỳ (chọn nhiều).

A. Nên so sánh cùng một cảnh khi bật và tắt hiệu ứng  
B. Chỉ cần hiệu ứng bắt mắt là có thể bỏ qua khả năng đọc đạn  
C. Có thể thử từng hiệu ứng riêng để biết tác dụng của nó  
D. Nếu không thấy hiệu ứng, nên thêm nhiều gói hậu kỳ cùng lúc  

**Đáp án:** A, C. **Giải thích:** So sánh có kiểm soát và thử riêng giúp xác định tác dụng. Khả năng đọc gameplay vẫn quan trọng; cần kiểm tra cấu hình trước khi thêm công cụ khác.

### Câu 5
Đúng hay sai: Hậu kỳ có thể làm trò chơi trông hoàn thiện hơn, nhưng không thay thế được sprite rõ ràng và gameplay tốt.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hậu kỳ chỉ điều chỉnh diện mạo hình ảnh đầu ra, không tự khắc phục tài nguyên kém rõ hoặc luật chơi có vấn đề.

### Câu 6
Một hiệu ứng quầng sáng làm vụ nổ nổi bật hơn nhưng khiến đạn trắng hòa vào vùng sáng. Bạn nên làm gì trước?

A. Giữ nguyên vì vụ nổ hiện nổi bật hơn  
B. Tăng thêm độ sáng cho toàn cảnh  
C. Bỏ kiểm tra lúc có nhiều đối tượng  
D. Giảm cường độ hoặc điều chỉnh hiệu ứng và kiểm tra lại  

**Đáp án:** D. **Giải thích:** Cần giữ khả năng phân biệt đạn; giảm cường độ hoặc điều chỉnh cách áp dụng rồi kiểm tra lại trong cùng tình huống.

### Câu 7
Vì sao nên kiểm tra hiệu ứng hậu kỳ trong cảnh có nhiều đối tượng đang chuyển động?

**Đáp án:** Vì hiệu ứng có thể làm các vùng sáng, màu hoặc chi tiết chồng lẫn nhau khi tàu, đạn và vụ nổ cùng xuất hiện. Kiểm tra tình huống dày giúp xác nhận người chơi vẫn đọc được thông tin quan trọng.

## 12. Tóm tắt kiến thức
- Hậu kỳ tác động lên hình ảnh camera đã dựng để điều chỉnh diện mạo cuối cùng.
- Mỗi hiệu ứng cần có mục đích thị giác cụ thể; chọn hiệu ứng phù hợp thay vì thêm hàng loạt.
- Tài nguyên sai hình dáng hoặc khó đọc thường cần được sửa trực tiếp.
- So sánh bật và tắt trong cùng tình huống giúp đánh giá thay đổi có ích hay không.
- Độ rõ của tàu, đạn, địch và giao diện là tiêu chí quan trọng khi hoàn thiện hình ảnh.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Làm game bắn phi thuyền 2D bằng Unity và C#.
- Unity Manual: Post-processing và Render Pipelines.
- Color grading, Bloom, Vignette và Depth of field.

## 14. Bài học tiếp theo
Học [Tạo tài nguyên nghe nhìn nguyên bản và phản hồi gameplay](./02-tao-tai-nguyen-nghe-nhin-nguyen-ban-va-phan-hoi.md) để kết hợp hình ảnh với âm thanh, hiệu ứng tự tạo và phản hồi rõ ràng cho hành động của người chơi.
