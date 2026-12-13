---
id: "gda-share--04"
title: "Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm"
description: "Chọn biểu đồ cột, đường, tròn hoặc bản đồ phù hợp và nhận ra cách thiết kế có thể làm sai lệch thông điệp."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "bieu-do", "truc-quan-hoa"]
objectives:
  - "Giải thích mục đích và cách đọc bốn dạng biểu đồ nền tảng."
  - "So sánh biểu đồ cột, đường, tròn và bản đồ theo kiểu dữ liệu."
  - "Nhận diện hai cách trình bày có thể gây hiểu nhầm."
  - "Vận dụng nguyên tắc trung thực để đề xuất cách sửa biểu đồ."
prerequisites:
  - "Dấu hiệu (marks), kênh (channels) và thuộc tính tiền chú ý"
assessment: true
---

# Bốn dạng biểu đồ nền tảng và những trực quan hóa gây hiểu nhầm
> [!SUMMARY] Tóm tắt nhanh
> Biểu đồ cột, đường, tròn và bản đồ trả lời những câu hỏi khác nhau. Chọn đúng dạng và giữ tỷ lệ trung thực giúp người xem hiểu dữ liệu mà không bị dẫn dắt sai.

## 1. Tổng quan
Một hình ảnh trực quan có thể kết nối thông tin với hình ảnh, giúp truyền đạt nhanh và rõ. Nhưng biểu đồ thiết kế thiếu cẩn trọng cũng có thể làm người xem hiểu sai mức độ hoặc mối quan hệ trong dữ liệu. Bài này nối tiếp việc nhận biết dấu hiệu và kênh bằng cách tập trung vào bốn dạng biểu đồ nền tảng. Bạn sẽ học cách chọn dạng phù hợp và kiểm tra xem cách thể hiện có trung thực hay không.

## 2. Mục tiêu học tập
- [ ] Giải thích mục đích và cách đọc bốn dạng biểu đồ nền tảng.
- [ ] So sánh biểu đồ cột, đường, tròn và bản đồ theo kiểu dữ liệu.
- [ ] Nhận diện hai cách trình bày có thể gây hiểu nhầm.
- [ ] Vận dụng nguyên tắc trung thực để đề xuất cách sửa biểu đồ.

## 3. Kiến thức cần chuẩn bị
Bạn có thể xem lại [Dấu hiệu (marks), kênh (channels) và thuộc tính tiền chú ý](./03-dau-hieu-kenh-va-thuoc-tinh-tien-chu-y.md). Hãy nhớ rằng dấu hiệu là hình dạng được vẽ, còn kênh là thuộc tính như vị trí, chiều dài hoặc màu sắc mà ta dùng để mã hóa dữ liệu. Một biểu đồ tốt giúp người xem so sánh đúng điều họ cần biết.

## 4. Thử đoán trước
1. Nếu muốn so sánh động lực ở nhiều thời điểm trong ngày, bạn sẽ chọn biểu đồ nào?
2. Nếu muốn cho thấy xu hướng phổ biến của chó và mèo thay đổi theo năm, dạng nào phù hợp?
3. Vì sao một biểu đồ cột có thể làm chênh lệch nhỏ trông rất lớn?

## 5. Kiến thức cốt lõi

### 5.1. Biểu đồ cột: so sánh độ lớn
**Bar graph** (biểu đồ cột) dùng chiều dài hoặc chiều cao các cột để so sánh hai hay nhiều giá trị. Trục x nằm ngang và thường biểu diễn danh mục, khoảng thời gian hoặc biến. Trục y nằm dọc, mang thang giá trị của biến được đo. Người xem so sánh các cột nhờ sự tương phản về kích thước.

Ví dụ trong tài liệu khóa học là mức độ động lực trong suốt một ngày làm việc. Các mốc trên trục x có thể là đầu, giữa và cuối ngày; trục y thể hiện mức động lực. Cột thấp hơn vào đầu ngày và cao hơn vào cuối ngày gợi ra xu hướng động lực thấp đầu ngày, cao cuối ngày.

### 5.2. Biểu đồ đường: theo dõi thay đổi
**Line graph** (biểu đồ đường) nối các giá trị theo một thứ tự, thường là thời gian, để cho thấy sự thay đổi. Dạng này phù hợp khi câu hỏi là xu hướng tăng, giảm hay ổn định qua các khoảng thời gian, hoặc khi cần đặt biến động cạnh một yếu tố khác.

Ví dụ, có thể so sánh độ phổ biến của mèo và chó theo thời gian. Mỗi loài có một đường riêng; dùng màu khác nhau giúp nhận ra đường nào thuộc loài nào và so sánh mức độ phổ biến qua các mốc.

### 5.3. Biểu đồ tròn: phần trong một tổng thể
**Pie chart** (biểu đồ tròn) chia một hình tròn thành các phần để biểu diễn tỷ lệ của từng phần so với tổng thể. Dạng này hữu ích khi các phần có ý nghĩa cộng lại thành toàn bộ và muốn thấy phần nào chiếm ưu thế.

Ví dụ, biểu đồ về hoạt động trong một ngày có thể cho thấy phần lớn thời gian dành cho công việc, phần còn lại dành cho những hoạt động khác. Các lát phải nhất quán với tỷ trọng thực tế của tổng thời gian; nếu không, hình tròn sẽ kể sai câu chuyện.

### 5.4. Bản đồ: đặt dữ liệu vào địa lý
**Map** (bản đồ) tổ chức dữ liệu theo vị trí địa lý để người xem nhận biết mô hình theo vùng. Biên giới rõ ràng và màu sắc có thể giúp phân biệt các quốc gia hoặc khu vực.

Ví dụ, khảo sát mức độ hạnh phúc của người dân ở các quốc gia châu Âu có thể được thể hiện trên bản đồ. Người xem dễ thấy kết quả gắn với quốc gia nào. Cần có chú giải rõ để màu sắc mang ý nghĩa nhất quán.

### 5.5. Chọn dạng biểu đồ theo câu hỏi

| Dạng biểu đồ | Câu hỏi phù hợp | Điều cần kiểm tra |
|---|---|---|
| Cột | Giá trị nào lớn hơn hoặc nhỏ hơn? | Trục giá trị, thứ tự danh mục |
| Đường | Giá trị thay đổi thế nào theo thời gian? | Thứ tự thời gian, nhãn từng đường |
| Tròn | Mỗi phần chiếm bao nhiêu trong tổng thể? | Các phần có tạo thành một tổng thể không |
| Bản đồ | Dữ liệu khác nhau ra sao theo địa điểm? | Vị trí và ý nghĩa màu trong chú giải |

```mermaid
flowchart TD
 A["So sánh giá trị"] --> B["Cột"]
 A --> C["Theo dõi theo thời gian"]
 C --> D["Đường"]
 A --> E["Tỷ lệ trong tổng thể"]
 E --> F["Tròn"]
 A --> G["Khác biệt theo địa lý"]
 G --> H["Bản đồ"]
```

### 5.6. Lợi ích đi cùng trách nhiệm
Trực quan hóa kết nối hình ảnh với thông tin, truyền tải nhanh và rõ. Tuy nhiên, nếu trục, tỷ lệ hoặc hình dạng không phù hợp, người xem có thể hiểu sai tầm quan trọng của dữ liệu. Mục tiêu không chỉ là làm biểu đồ bắt mắt; biểu đồ phải giữ đúng quan hệ và độ lớn mà dữ liệu thể hiện.

## 6. Giải thích chi tiết

### So sánh thay đổi nhỏ bằng biểu đồ cột
Thanh cột thường được đọc bằng cách so sánh chiều dài tính từ đường nền. Vì vậy, nếu trục y bắt đầu ở một giá trị khác 0, phần chiều cao nhìn thấy có thể phóng đại chênh lệch. Điều này không có nghĩa mọi biểu đồ đều phải dùng cùng một thang đo; điều quan trọng là thang đo phải được ghi rõ và phù hợp với cách so sánh.

Giả sử hai giá trị là 50 và 55. Nếu trục bắt đầu từ 0, chiều cao cột là 50 và 55; cột thứ hai cao hơn 10% so với cột thứ nhất. Nếu trục bắt đầu từ 45, hai cột chỉ cao 5 và 10 đơn vị trong phần được vẽ. Cột thứ hai lúc này trông cao gấp đôi, dù giá trị thực chỉ nhỉnh hơn 10%.

> [!WARNING] Cẩn trọng với trục
> Trục y không bắt đầu từ 0 có thể khiến chênh lệch trông lớn hơn thực tế. Khi dùng thang bị cắt, cần nêu rõ điểm bắt đầu và cân nhắc liệu dạng biểu đồ khác có thể trình bày trung thực hơn.

### Kiểm tra biểu đồ tròn
Một biểu đồ tròn chỉ hợp lý khi lát cắt biểu diễn các phần của cùng một tổng thể. Một số câu trả lời khảo sát có thể cho phép người tham gia chọn nhiều mục; khi đó các lựa chọn không nhất thiết cộng thành 100%. Không nên vẽ chúng thành các lát như thể chúng là các phần loại trừ lẫn nhau của một chiếc bánh.

Ví dụ về topping pizza trong tài liệu khóa học cho thấy lỗi: các phần vượt quá 100% nhưng lại có kích thước bằng nhau dù giá trị không bằng nhau. Cả hai đặc điểm đều làm sai lệch thông tin. Nếu muốn so sánh số lượt chọn từng topping, biểu đồ cột thường thể hiện rõ từng giá trị hơn.

> [!TIP] Kiểm tra trước khi vẽ
> Hỏi dữ liệu có phải một tổng thể được chia thành các phần hay không. Nếu không, hãy chọn cách so sánh khác thay vì ép dữ liệu vào biểu đồ tròn.

### Giữ thông điệp trung thực
Tránh thủ thuật làm lệch tỷ lệ hoặc khiến hình ảnh gợi ra điều dữ liệu không hỗ trợ. Tuân thủ quy tắc chuẩn trong phân tích dữ liệu, ghi nhãn dễ hiểu và chọn hình thức phù hợp với câu hỏi. Hãy tự hỏi: người xem có thể đọc đúng độ lớn, xu hướng, tỷ trọng hoặc địa điểm từ biểu đồ này không?

## 7. Ví dụ minh họa
Giả sử nhóm nhân sự ghi lại mức động lực tại ba thời điểm trong ngày, trên thang giả định từ 0 đến 10: đầu ngày là 4, giữa ngày là 6, cuối ngày là 8. Đây là số liệu giả định chỉ dùng để minh họa.

1. Xác định câu hỏi: động lực thay đổi thế nào trong ngày?
2. Chọn biểu đồ: biểu đồ đường phù hợp để nhấn mạnh trình tự thời gian; biểu đồ cột cũng có thể so sánh ba thời điểm riêng biệt.
3. Đặt trục: trục x là đầu, giữa, cuối ngày; trục y là mức động lực từ 0 đến 10.
4. Đọc kết quả: mức đo tăng từ 4 lên 6 rồi 8, nên có thể mô tả là tăng qua ba thời điểm.
5. Kiểm tra cách trình bày: nếu dùng cột, giữ đường nền 0 để chiều cao không phóng đại. Nếu dùng đường, giữ thứ tự thời gian và ghi nhãn rõ.

Lý do chọn dạng biểu đồ phụ thuộc thông điệp: muốn so sánh từng thời điểm thì dùng cột; muốn nhấn mạnh diễn tiến thì dùng đường. Cả hai đều cần phản ánh đúng thang đo.

## 8. Thực hành
Một khảo sát giả định ghi lại cách người tham gia chọn topping pizza. Người trả lời có thể chọn nhiều topping. Một biểu đồ tròn đang vẽ các lựa chọn thành những lát bằng nhau, dù số lượt chọn khác nhau; các tỷ lệ khi cộng lại vượt quá 100%.

Tự làm trước khi xem lời giải:
- [ ] Nêu vì sao biểu đồ tròn không phù hợp với dữ liệu này.
- [ ] Đề xuất một dạng biểu đồ thay thế.
- [ ] Viết một điều cần kiểm tra để tránh làm người xem hiểu sai.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Vì người tham gia được chọn nhiều topping, các lựa chọn không phải những phần loại trừ nhau của một tổng thể. Tổng tỷ lệ có thể vượt 100%, nên biểu đồ tròn gây ấn tượng sai rằng các lát chia thành toàn bộ. Dùng biểu đồ cột để so sánh số lượt chọn từng topping và vẽ chiều cao theo đúng giá trị; ghi rõ đơn vị hoặc mẫu số của tỷ lệ nếu dùng tỷ lệ.
</details>

## 9. Những lỗi thường gặp
- **Nhầm biểu đồ cột với biểu đồ đường** — cột phù hợp để so sánh các giá trị theo danh mục; đường nhấn mạnh diễn tiến có thứ tự, thường là thời gian.
- **Nhầm biểu đồ tròn với biểu đồ so sánh mọi lựa chọn** — tròn dành cho các phần tạo thành tổng thể; các lựa chọn nhiều đáp án nên được so sánh bằng dạng khác.
- **Nhầm độ cao nhìn thấy với giá trị thực** — trục cắt có thể phóng đại chênh lệch; đọc điểm bắt đầu và thang đo.
- **Nhầm màu sắc trên bản đồ với ý nghĩa tự hiển thị** — màu cần chú giải để người đọc biết nó biểu diễn giá trị nào.

## 10. Giải thích bằng lời của bạn
1. Vì sao biểu đồ cột giúp so sánh độ lớn?
2. Khi nào biểu đồ đường giúp ích hơn biểu đồ cột?
3. Điều kiện nào khiến biểu đồ tròn có ý nghĩa?
4. Một trục y bắt đầu trên 0 có thể tác động đến cách người xem hiểu biểu đồ thế nào?

## 11. Câu hỏi ôn tập

### Câu 1
Dạng biểu đồ nào thường phù hợp nhất để so sánh mức động lực ở các thời điểm trong ngày?

A. Biểu đồ cột  
B. Biểu đồ tròn  
C. Bản đồ  
D. Sơ đồ mạng  

**Đáp án:** A. **Giải thích:** Cột giúp so sánh độ lớn giữa các thời điểm; tròn biểu diễn phần của tổng thể, bản đồ gắn dữ liệu với địa lý, còn sơ đồ mạng không phải lựa chọn nêu cho nhiệm vụ này.

### Câu 2
Muốn theo dõi độ phổ biến của mèo và chó qua các mốc thời gian, nên chọn dạng nào?

A. Biểu đồ tròn  
B. Biểu đồ đường  
C. Bản đồ  
D. Biểu đồ cột xếp chồng  

**Đáp án:** B. **Giải thích:** Đường biểu diễn sự thay đổi theo thời gian và có thể dùng màu khác nhau cho từng loài. Tròn không thể hiện diễn tiến; bản đồ dành cho vị trí; cột xếp chồng không phải lựa chọn trực tiếp nhất cho xu hướng hai đường.

### Câu 3
Điều gì là điều kiện quan trọng để biểu đồ tròn diễn giải đúng tỷ lệ?

A. Tất cả phần phải có giá trị bằng nhau.  
B. Mỗi phần phải thuộc một quốc gia.  
C. Các phần phải biểu diễn tỷ lệ trong cùng một tổng thể.  
D. Trục y phải bắt đầu từ 0.  

**Đáp án:** C. **Giải thích:** Biểu đồ tròn mô tả các phần của một tổng thể chung. Giá trị các phần không cần bằng nhau; bản đồ và trục y không phải điều kiện của biểu đồ tròn.

### Câu 4
Giả sử có hai giá trị 50 và 55. Nếu biểu đồ cột bắt đầu trục y ở 45, hai cột nhìn thấy cao lần lượt 5 và 10 đơn vị. Nhận định nào đúng?

A. Giá trị 55 thực tế gấp đôi 50.  
B. Chênh lệch thực tế là 50%.  
C. Hai giá trị bằng nhau vì chênh lệch chỉ là 5.  
D. Cột thứ hai có thể trông gấp đôi, làm chênh lệch bị phóng đại.  

**Đáp án:** D. **Giải thích:** Phần cột được vẽ cao 5 và 10 nên cột thứ hai trông gấp đôi. Giá trị thực tăng từ 50 lên 55, tức 10%, không phải gấp đôi.

### Câu 5
Một khảo sát cho phép mỗi người chọn nhiều topping pizza. Biểu đồ tròn các lựa chọn có tổng tỷ lệ vượt 100%. Chọn các nhận định đúng (chọn nhiều).

A. Các lựa chọn không nhất thiết là những phần loại trừ nhau của một tổng thể.  
B. Làm các lát bằng nhau sẽ sửa được vấn đề.  
C. Biểu đồ cột có thể so sánh lượt chọn từng topping rõ hơn.  
D. Tổng vượt 100% luôn chứng minh dữ liệu sai.  

**Đáp án:** A, C. **Giải thích:** Câu trả lời nhiều lựa chọn có thể cộng vượt 100% mà không sai, vì người tham gia chọn nhiều mục. Biểu đồ cột thể hiện riêng từng lượt chọn; làm lát bằng nhau càng che mất chênh lệch.

### Câu 6
Một bản đồ dùng màu sắc để phân biệt mức độ hạnh phúc giữa các quốc gia. Cách trình bày nào giúp người đọc hiểu màu?

A. Bỏ chú giải để bản đồ gọn hơn.  
B. Thêm chú giải nêu màu tương ứng với giá trị hoặc mức nào.  
C. Dùng một màu bất kỳ cho mỗi quốc gia.  
D. Đổi bản đồ thành hình tròn.  

**Đáp án:** B. **Giải thích:** Chú giải làm rõ ý nghĩa màu và giúp so sánh nhất quán. Bỏ chú giải hoặc dùng màu tùy tiện khiến người đọc không biết màu biểu diễn gì; hình tròn không gắn dữ liệu với địa lý.

### Câu 7
Một biểu đồ có thể gây hiểu nhầm nếu được thiết kế không đúng cách.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trục bị cắt hoặc tỷ lệ không đúng có thể làm người xem hiểu sai độ lớn và tầm quan trọng của dữ liệu.

### Câu 8
Hãy nêu hai bước kiểm tra để biểu đồ truyền tải thông tin trung thực.

**Đáp án:** Trước hết, kiểm tra dạng biểu đồ có phù hợp với câu hỏi và cấu trúc dữ liệu hay không. Sau đó, kiểm tra thang đo, tỷ lệ, nhãn và chú giải để hình ảnh không phóng đại hoặc che giấu thông tin.

## 12. Tóm tắt kiến thức
- Biểu đồ cột so sánh giá trị bằng chiều dài hoặc chiều cao; trục x thường mang danh mục hoặc thời điểm, trục y mang thang đo.
- Biểu đồ đường cho thấy sự thay đổi theo thời gian; màu khác nhau giúp phân biệt các chuỗi dữ liệu.
- Biểu đồ tròn biểu diễn tỷ lệ của các phần trong một tổng thể; không phù hợp với các lựa chọn chồng lấp.
- Bản đồ tổ chức dữ liệu theo địa lý; màu sắc và biên giới cần được giải thích rõ.
- Trục cột cắt khỏi 0 và lát tròn sai tỷ trọng có thể làm người xem hiểu nhầm.
- Chọn biểu đồ theo câu hỏi và giữ tỷ lệ trung thực để truyền đạt nhanh, rõ.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Biểu đồ biến động theo thời gian, histogram và thanh xếp hạng; tương quan không phải nguyên nhân](./05-bieu-do-theo-thoi-gian-histogram-xep-hang-tuong-quan-va-nguyen-nhan.md) để tìm hiểu thêm các dạng biểu đồ và cách diễn giải mối liên hệ giữa biến.
