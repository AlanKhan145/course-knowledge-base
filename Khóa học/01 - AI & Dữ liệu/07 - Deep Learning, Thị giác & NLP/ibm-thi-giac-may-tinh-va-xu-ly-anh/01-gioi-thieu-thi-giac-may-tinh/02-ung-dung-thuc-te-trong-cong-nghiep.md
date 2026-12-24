---
id: "ibm-cv--02"
title: "Ứng dụng thực tế trong công nghiệp"
description: "Nhận diện các cách thị giác máy tính hỗ trợ tìm kiếm video, kiểm tra kết cấu và xử lý yêu cầu bảo hiểm."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "cong-nghiep", "bao-tri", "bao-hiem"]
objectives:
  - "Giải thích cách gắn thẻ hình ảnh giúp tìm cảnh trong các đoạn ghi hình."
  - "Mô tả quy trình phân tích ảnh để phát hiện và phân cấp rỉ sét."
  - "So sánh vai trò của bản đồ nhiệt và phân loại ảnh trong kiểm tra hư hại."
  - "Vận dụng các nguyên tắc trên để phác thảo một quy trình hỗ trợ xử lý ảnh tổn thất bảo hiểm."
prerequisites:
  - "Thị giác máy tính là gì và vì sao quan trọng"
assessment: true
---

# Ứng dụng thực tế trong công nghiệp
> [!SUMMARY] Tóm tắt nhanh
> Bài học cho thấy thị giác máy tính biến ảnh và video thành thông tin có thể tìm kiếm, kiểm tra và ưu tiên xử lý. Hiểu quy trình và giới hạn của các ứng dụng giúp ta chọn đúng công cụ cho từng vấn đề công nghiệp.

## 1. Tổng quan
Trong công nghiệp, ảnh thường được tạo ra nhiều hơn khả năng con người xem xét thủ công: camera giám sát ghi liên tục, còn nhân viên bảo trì chụp nhiều góc của kết cấu. Thị giác máy tính có thể gắn nhãn cảnh, nhận diện vùng vật liệu, phân loại hư hại và trình bày kết quả trực quan. Các hệ thống này giúp người làm việc tìm thông tin nhanh hơn, nhưng không tự thay thế mọi quyết định chuyên môn. Bài này nối khái niệm nhập môn với các tình huống thực tế; phần sau của khóa sẽ học các kỹ thuật xử lý ảnh và mô hình cụ thể.

## 2. Mục tiêu học tập
- [ ] Giải thích cách gắn thẻ hình ảnh giúp tìm cảnh trong các đoạn ghi hình.
- [ ] Mô tả quy trình phân tích ảnh để phát hiện và phân cấp rỉ sét.
- [ ] So sánh vai trò của bản đồ nhiệt và phân loại ảnh trong kiểm tra hư hại.
- [ ] Vận dụng các nguyên tắc trên để phác thảo một quy trình hỗ trợ xử lý ảnh tổn thất bảo hiểm.

## 3. Kiến thức cần chuẩn bị
Bạn nên đọc [Thị giác máy tính là gì và vì sao quan trọng](./01-thi-giac-may-tinh-la-gi-va-vi-sao-quan-trong.md). Hai ý cần nhớ là máy tính xử lý dữ liệu hình ảnh để đưa ra dự đoán, và kết quả phụ thuộc vào dữ liệu đầu vào cũng như cách xác định mục tiêu. Ở đây, mục tiêu có thể là tìm một cảnh có xe, khoanh vùng rỉ sét, hoặc phân loại ảnh thiệt hại.

## 4. Thử đoán trước
1. Nếu muốn tìm một chiếc xe van màu xanh trong nhiều giờ ghi hình, thông tin nào giúp thu hẹp việc tìm kiếm?
2. Vì sao ảnh chụp kết cấu từ nhiều góc có ích hơn chỉ một ảnh?
3. Bản đồ màu có thể giúp người kiểm tra hiểu kết quả phân tích như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Tìm kiếm video bằng thẻ nội dung
Khi cần tìm cảnh cụ thể trong phim hoặc video cá nhân, người xem thường phải tua đi tua lại. Cách này chậm, nhất là khi video dài và không có dấu mốc. Một hệ thống thị giác máy tính có thể phân tích từng khung hình hoặc đoạn video rồi gắn **tag** (thẻ từ khóa) theo đối tượng xuất hiện, chẳng hạn “xe”, “người” hoặc “động vật”. Người dùng có thể tìm theo thẻ để đi tới các đoạn liên quan thay vì dò toàn bộ bằng mắt.

Ví dụ thực tế được nêu trong khóa học là công ty bảo vệ tìm nghi phạm trong chiếc xe van màu xanh giữa hàng giờ cảnh quay giám sát. Thẻ “xe” có thể lọc ra cảnh có phương tiện; màu xanh và các đặc điểm khác có thể giúp thu hẹp thêm. Thẻ là gợi ý tìm kiếm, không phải bằng chứng chắc chắn rằng đúng chiếc xe hay đúng người cần tìm.

### 5.2. Kiểm tra tháp điện và kết cấu kim loại
Tháp điện và kết cấu kim loại cần được kiểm tra định kỳ để phát hiện rỉ sét hoặc lỗi cấu trúc. Leo lên kiểm tra thủ công tốn thời gian, chi phí và có nguy cơ mất an toàn. Bay drone quanh dây điện cũng có thể không an toàn. Một phương án được mô tả là người đứng dưới đất chụp ảnh độ phân giải cao từ nhiều góc, sau đó dùng phần mềm phân tích ảnh.

Quy trình có thể chia thành các bước sau:

1. **Chụp ảnh:** lấy nhiều góc nhìn để tăng khả năng quan sát các mặt và vị trí khác nhau.
2. **Chia vùng:** cắt ảnh thành các ô nhỏ theo dạng lưới. Mỗi vùng nhỏ dễ đưa vào bộ phân loại hơn; việc chia vùng cũng cho phép gắn kết quả với vị trí tương đối trong ảnh.
3. **Phân loại vật liệu:** tạo bộ phân loại để phân biệt vật liệu kim loại, vật liệu khác và vùng chưa xác định. Bộ này giúp tìm khu vực có kết cấu kim loại cần kiểm tra.
4. **Phân loại rỉ sét:** dùng tiêu chí kỹ thuật để xếp mức độ rỉ từ cấp 1, rỉ nhẹ, đến cấp 6, rỉ nặng và nghiêm trọng. Các mức ở giữa biểu thị cấp độ tăng dần theo quy ước đã chọn.
5. **Phân tích tự động:** đưa từng ảnh hoặc vùng ảnh qua bộ phân loại rỉ sét để xác định vùng nào bị rỉ và mức nghiêm trọng.

Theo tài liệu khóa học, quy trình kiểu này có thể hỗ trợ phân tích hàng ngàn hoặc hàng triệu bức ảnh, và giúp công ty bảo hiểm tiết kiệm hàng triệu USD. Đây là các quy mô và lợi ích được nêu trong tài liệu khóa học, không phải cam kết rằng mọi hệ thống đều đạt kết quả đó.

### 5.3. Bản đồ hóa và cảnh báo trực quan
**Heatmap** (bản đồ nhiệt) dùng màu sắc để hiển thị nơi hệ thống phát hiện vấn đề trên ảnh. Trong kiểm tra kết cấu, vùng nghi rỉ có thể được tô màu để người xem nhanh chóng nhận ra vị trí và mức độ lan rộng. Bản đồ nhiệt không nhất thiết là ảnh nhiệt từ cảm biến; trong ví dụ này, nó là cách trực quan hóa kết quả phân tích ảnh.

| Công cụ | Trả lời câu hỏi | Ví dụ trong kiểm tra kết cấu |
|---|---|---|
| Phân loại ảnh | Ảnh hoặc vùng này thuộc lớp nào? | Kim loại, vật liệu khác, chưa xác định; hoặc cấp rỉ |
| Bản đồ nhiệt | Vấn đề nằm ở đâu và trải rộng thế nào? | Tô màu các vùng bị nghi rỉ trên ảnh |

### 5.4. Đánh giá thiệt hại bảo hiểm
Sau tai nạn hoặc thiên tai, công ty bảo hiểm cần đánh giá mức độ thiệt hại. Nhân viên có thể khó phân loại nhất quán khi phải xem nhiều ảnh hoặc khi dấu hiệu hư hại nhỏ. Hệ thống thị giác máy tính có thể phát hiện vùng hư hỏng nhẹ, chẳng hạn vết lõm do mưa đá, rồi phân loại ảnh tổn thất để hỗ trợ đánh giá nhanh và nhất quán hơn. Lợi ích dự kiến là giảm thời gian xử lý yêu cầu bồi thường và chi phí vận hành.

Quy trình tổng quát có thể hình dung như sau:

```mermaid
flowchart LR
A["Ảnh hoặc video"] --> B["Chọn khung hình và vùng ảnh"]
B --> C["Nhận diện đối tượng hoặc hư hại"]
C --> D["Gắn thẻ hoặc phân cấp"]
D --> E["Hiển thị để tìm kiếm và rà soát"]
```

## 6. Giải thích chi tiết
Các ví dụ trên có cấu trúc chung: đầu vào là ảnh hoặc video, hệ thống tìm đặc điểm liên quan đến mục tiêu, sau đó xuất thông tin để con người hành động. Điểm khác nhau nằm ở đầu ra. Tìm kiếm video cần thẻ có thể truy vấn; kiểm tra kết cấu cần vị trí và cấp độ rỉ; xử lý bảo hiểm cần phân loại tổn thất và vùng hư hại.

Chia ảnh thành ô lưới làm cho phân tích cục bộ rõ ràng hơn. Chẳng hạn, thay vì gán một nhãn duy nhất cho cả ảnh tháp, hệ thống có thể đánh giá từng vùng và giữ tọa độ của vùng đó. Tuy nhiên, kích thước ô tạo ra đánh đổi: ô quá lớn có thể trộn vùng rỉ với vùng không rỉ; ô quá nhỏ có thể tách một vết rỉ thành nhiều mảnh hoặc làm mất ngữ cảnh. Ảnh nhiều góc giúp giảm điểm mù, nhưng không đảm bảo đã nhìn thấy mọi bề mặt.

Phân cấp rỉ từ 1 đến 6 chỉ hữu ích khi định nghĩa từng cấp rõ ràng và nhất quán. Nếu người gán nhãn không thống nhất, mô hình sẽ học các nhãn lẫn lộn. Hơn nữa, màu nâu trong ảnh có thể do bụi, bóng hoặc ánh sáng chứ không phải rỉ. Vì vậy, cần kiểm tra chất lượng ảnh, điều kiện chụp và tiêu chí kỹ thuật.

> [!TIP] Rà soát theo vị trí
> Khi xem kết quả, hãy đối chiếu vùng được đánh dấu với ảnh gốc và vị trí trên kết cấu. Điều này giúp người kiểm tra phát hiện vùng bị bỏ sót hoặc đánh dấu nhầm.

> [!WARNING] Cần kiểm chứng
> Nhãn tự động có thể sai do góc chụp, ánh sáng, vật cản hoặc dữ liệu huấn luyện không đại diện. Với kết cấu quan trọng hay quyết định bồi thường, kết quả nên hỗ trợ quy trình rà soát chuyên môn thay vì tự động quyết định mọi trường hợp.

> [!NOTE] Phân biệt đầu ra
> Thẻ video giúp tìm cảnh; cấp độ rỉ mô tả mức độ; bản đồ nhiệt chỉ ra vị trí. Một hệ thống có thể kết hợp cả ba, nhưng chúng không thay thế cho nhau.

## 7. Ví dụ minh họa
Giả sử đội bảo trì nhận được ảnh độ phân giải cao của một tháp kim loại và muốn sàng lọc vùng nghi rỉ.

1. **Chụp nhiều góc:** người chụp đứng dưới đất và ghi lại các mặt nhìn thấy được. Lý do: một góc duy nhất có thể che khuất mặt sau của thanh kim loại.
2. **Chia ảnh thành lưới:** phần mềm tạo các vùng nhỏ. Lý do: có thể đánh giá từng phần thay vì kết luận chung cho toàn ảnh.
3. **Lọc vùng vật liệu:** bộ phân loại gắn nhãn “kim loại”, “vật liệu khác” hoặc “chưa xác định”. Vùng chưa xác định được đưa vào rà soát vì hệ thống chưa đủ căn cứ.
4. **Ước lượng cấp rỉ:** vùng kim loại được đánh giá theo thang 1–6, trong đó cấp 1 là nhẹ và cấp 6 là nặng, nghiêm trọng. Lý do: người phụ trách có thể ưu tiên xem các vùng cấp cao trước.
5. **Hiển thị trên bản đồ nhiệt:** các vùng nghi rỉ được tô màu trên ảnh gốc. Lý do: người kiểm tra nhìn thấy vị trí và phạm vi thay vì chỉ đọc một nhãn tổng quát.
6. **Xác nhận:** chuyên viên đối chiếu với ảnh gốc và tiêu chí kỹ thuật trước khi quyết định bước bảo trì. Lý do: bóng, bẩn hoặc góc chụp có thể gây dự đoán sai.

## 8. Thực hành
Một công ty bảo hiểm nhận ảnh xe sau mưa đá. Hãy phác thảo quy trình dùng thị giác máy tính để hỗ trợ xử lý yêu cầu bồi thường. Nêu đầu vào, vùng cần tìm, loại đầu ra và cách con người kiểm tra kết quả.

- [ ] Nêu cách xác định vùng ảnh có thể chứa vết lõm.
- [ ] Đề xuất nhãn hoặc nhóm mức độ thiệt hại.
- [ ] Mô tả cách hiển thị vị trí hư hại để nhân viên rà soát.
- [ ] Nêu một nguyên nhân khiến dự đoán có thể sai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể chia ảnh xe thành các vùng, dùng bộ phân loại để đánh dấu vùng nghi có vết lõm và phân loại ảnh tổn thất theo nhóm đã định nghĩa. Hiển thị vùng nghi vấn trên ảnh bằng bản đồ màu để nhân viên đối chiếu với ảnh gốc. Ánh sáng phản chiếu, bóng hoặc ảnh mờ có thể khiến hệ thống nhầm dấu hiệu, vì vậy trường hợp quan trọng cần được con người rà soát.

</details>

## 9. Những lỗi thường gặp
- **Nhầm thẻ video với kết luận nhận dạng chắc chắn** — thẻ chỉ giúp tìm cảnh có đặc điểm liên quan; cần xác minh đúng đối tượng.
- **Nhầm bản đồ nhiệt với ảnh nhiệt** — bản đồ nhiệt ở đây trực quan hóa vùng được mô hình đánh dấu, không nhất thiết dùng cảm biến nhiệt.
- **Nhầm cấp rỉ với vị trí rỉ** — cấp độ cho biết mức nghiêm trọng, còn vị trí cần được lưu hoặc hiển thị riêng.
- **Nhầm hỗ trợ tự động với quyết định hoàn toàn tự động** — hệ thống có thể tăng tốc sàng lọc nhưng vẫn cần tiêu chí và rà soát phù hợp.

## 10. Giải thích bằng lời của bạn
1. Vì sao gắn thẻ đối tượng giúp tìm kiếm trong các đoạn ghi hình nhanh hơn?
2. Hãy mô tả các bước từ chụp ảnh kết cấu đến xác định vùng rỉ.
3. Bản đồ nhiệt bổ sung thông tin gì so với nhãn phân loại?
4. Nêu một lý do kết quả phân tích thiệt hại bảo hiểm cần được kiểm tra.

## 11. Câu hỏi ôn tập

### Câu 1

Một công ty bảo vệ cần tìm cảnh có xe van màu xanh trong nhiều giờ video. Cách nào giúp giảm việc tua thủ công?

A. Gắn thẻ cảnh theo đối tượng như xe rồi tìm các đoạn liên quan  
B. Tăng độ phân giải toàn bộ video mà không lập chỉ mục  
C. Chỉ xem các đoạn cuối vì xe thường xuất hiện ở đó  
D. Xóa âm thanh để hình ảnh dễ được lưu trữ hơn  

**Đáp án:** A. **Giải thích:** Thẻ nội dung giúp tìm các cảnh liên quan đến xe; độ phân giải hoặc xóa âm thanh không tạo khả năng tìm theo đối tượng.

### Câu 2

Trong quy trình kiểm tra tháp kim loại, vì sao ảnh thường được chia thành các vùng nhỏ?

A. Để loại bỏ nhu cầu chụp ảnh nhiều góc  
B. Để đánh giá cục bộ và gắn kết quả với từng vùng ảnh  
C. Để biến mọi vùng ảnh thành dữ liệu video  
D. Để bảo đảm mọi vết rỉ đều được phân loại chính xác  

**Đáp án:** B. **Giải thích:** Chia vùng hỗ trợ phân tích cục bộ và xác định vị trí tương đối; nó không loại bỏ điểm mù hay bảo đảm chính xác tuyệt đối.

### Câu 3

Trong thang rỉ sét từ cấp 1 đến cấp 6, ý nghĩa nào được nêu cho hai đầu thang?

A. Cấp 1 là nghiêm trọng, cấp 6 là nhẹ  
B. Cấp 1 và cấp 6 đều biểu thị vùng chưa xác định  
C. Cấp 1 là nhẹ, cấp 6 là nặng và nghiêm trọng  
D. Cấp 1 là vật liệu khác, cấp 6 là kim loại  

**Đáp án:** C. **Giải thích:** Cấp 1 biểu thị rỉ nhẹ, còn cấp 6 biểu thị rỉ nặng, nghiêm trọng; nhãn vật liệu là một nhiệm vụ phân loại riêng.

### Câu 4

Bản đồ nhiệt giúp người kiểm tra kết cấu làm gì? (chọn nhiều)

A. Nhìn trực quan vùng hư hại được đánh dấu  
B. Thay thế mọi ảnh gốc bằng một điểm số duy nhất  
C. Đánh giá mức độ lan rộng của vấn đề trên ảnh  
D. Chứng minh rằng mọi cảnh báo đều chính xác  

**Đáp án:** A, C. **Giải thích:** Bản đồ nhiệt làm rõ vị trí và phạm vi vùng được đánh dấu; nó không thay ảnh gốc hay chứng minh dự đoán luôn đúng.

### Câu 5

Một hệ thống phân loại ảnh có thể phát hiện vết lõm do mưa đá và hỗ trợ đánh giá yêu cầu bồi thường nhanh, nhất quán hơn. Đúng hay sai: kết quả đó có nghĩa là không cần nhân viên kiểm tra bất kỳ trường hợp nào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phân loại tự động có thể hỗ trợ sàng lọc, nhưng ảnh mờ, ánh sáng và lỗi dự đoán vẫn cần được xem xét phù hợp.

### Câu 6

Giả sử ảnh một kết cấu có vùng nâu sẫm dưới bóng đổ và mô hình đánh dấu vùng đó là rỉ cấp cao. Người kiểm tra nên làm gì trước khi dùng kết quả để quyết định bảo trì?

**Đáp án:** Đối chiếu vùng được đánh dấu với ảnh gốc, các góc chụp khác và tiêu chí kỹ thuật. Bóng đổ có thể làm mô hình nhầm màu với dấu hiệu rỉ.

## 12. Tóm tắt kiến thức
- Gắn thẻ cảnh theo đối tượng giúp tìm nội dung trong các đoạn ghi hình mà không phải tua toàn bộ thủ công.
- Kiểm tra kết cấu có thể gồm chụp nhiều góc, chia ảnh thành lưới, phân loại vật liệu và phân cấp rỉ từ 1 đến 6.
- Bản đồ nhiệt cho biết vùng nghi hư hại và mức độ lan rộng trên ảnh.
- Trong bảo hiểm, phát hiện vùng hư hại như vết lõm do mưa đá có thể hỗ trợ phân loại ảnh tổn thất.
- Chất lượng ảnh, điều kiện chụp và rà soát chuyên môn ảnh hưởng đến độ tin cậy của kết quả.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM), khóa học trên Coursera.
- Phân loại ảnh, gắn nhãn đối tượng và bản đồ nhiệt.

## 14. Bài học tiếp theo
Tiếp tục với [Hướng nghiên cứu mới và cách nghĩ ra ý tưởng ứng dụng](./03-huong-nghien-cuu-moi-va-cach-nghi-ra-y-tuong-ung.md) để học cách nhận diện cơ hội ứng dụng và đặt câu hỏi nghiên cứu phù hợp.
