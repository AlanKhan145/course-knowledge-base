---
id: "gan--16"
title: "StyleGAN và các phiên bản"
description: "Giải thích cách StyleGAN điều khiển phong cách qua không gian ẩn, phân biệt ba phiên bản và chọn phiên bản phù hợp với mục tiêu."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "stylegan", "tao-anh"]
objectives:
  - "Giải thích vai trò của không gian W, điều kiện hóa phong cách và nhiễu trong StyleGAN."
  - "So sánh các cải tiến chính của StyleGAN, StyleGAN2 và StyleGAN3."
  - "Phân tích cách các tầng ảnh hưởng đến đặc điểm thô và chi tiết của ảnh sinh."
  - "Vận dụng kiến thức để chọn phiên bản phù hợp với một mục tiêu tạo ảnh."
prerequisites:
  - "ProGAN và không gian ẩn"
assessment: true
---

# StyleGAN và các phiên bản

> [!SUMMARY] Tóm tắt nhanh
> StyleGAN biến véc-tơ ngẫu nhiên thành các tín hiệu phong cách có thể điều khiển ở nhiều tầng của bộ sinh. Bài này giải thích cơ chế đó và vì sao StyleGAN2, StyleGAN3 lần lượt cải thiện chất lượng ảnh và tính ổn định khi dịch chuyển.

## 1. Tổng quan

ProGAN cho thấy có thể tăng dần độ phân giải trong lúc huấn luyện để tạo ảnh lớn ổn định hơn. StyleGAN phát triển hướng này bằng cách thay đổi cách bộ sinh nhận thông tin từ không gian ẩn: mạng tạo ra mã phong cách rồi đưa ảnh hưởng của mã đó vào các tầng. Nhờ vậy, những đặc điểm như bố cục khuôn mặt, tóc hay kết cấu có thể được điều khiển ở các mức khác nhau. StyleGAN2 và StyleGAN3 sửa những hạn chế của phiên bản đầu, với trọng tâm lần lượt là chất lượng ảnh và hành vi của cấu trúc ảnh khi dịch chuyển.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của không gian W, điều kiện hóa phong cách và nhiễu trong StyleGAN.
- [ ] So sánh các cải tiến chính của StyleGAN, StyleGAN2 và StyleGAN3.
- [ ] Phân tích cách các tầng ảnh hưởng đến đặc điểm thô và chi tiết của ảnh sinh.
- [ ] Vận dụng kiến thức để chọn phiên bản phù hợp với một mục tiêu tạo ảnh.

## 3. Kiến thức cần chuẩn bị

Đọc [ProGAN và không gian ẩn](./03-progan-va-khong-gian-an.md) trước để nhớ ý tưởng tăng dần độ phân giải và vai trò của không gian ẩn. Hai khái niệm cần nhớ: bộ sinh chuyển mã ẩn thành ảnh; các tầng đầu thường tạo cấu trúc lớn, còn các tầng sau bổ sung chi tiết nhỏ.

## 4. Thử đoán trước

1. Vì sao đưa mã phong cách vào nhiều tầng có thể hữu ích hơn việc chỉ đưa véc-tơ ngẫu nhiên vào đầu mạng?
2. Nhiễu ngẫu nhiên có thể thay đổi tóc con hoặc lỗ chân lông mà không nhất thiết đổi hình dạng khuôn mặt không?
3. Nếu chi tiết ảnh rung hoặc trượt khi dịch chuyển ảnh, phiên bản nào có thể nhắm tới vấn đề đó?

## 5. Kiến thức cốt lõi

### 5.1. Ý tưởng phong cách

StyleGAN (**Style-Based Generator Architecture for Generative Adversarial Networks**, kiến trúc bộ sinh dựa trên phong cách cho GAN) được công bố năm 2018 bởi T. Karras và các nhà nghiên cứu NVIDIA. Kiến trúc dựa trên ProGAN và mượn cảm hứng từ **style transfer** (chuyển phong cách), nhưng không phải chỉ là một thuật toán chuyển phong cách. Mục tiêu là sinh ảnh mới, đồng thời cho phép mã ẩn tác động có tổ chức hơn lên từng mức đặc trưng.

Ví dụ, với ảnh chân dung, cấu trúc thô có thể quyết định vị trí và hình dạng đầu; tầng trung gian ảnh hưởng tóc, râu hoặc biểu cảm; tầng cao hơn tạo kết cấu da và chi tiết nhỏ. Đây là xu hướng, không phải quy tắc cứng áp dụng giống nhau cho mọi mô hình.

### 5.2. Từ Z sang W

Ở GAN thông thường, véc-tơ ẩn $z$ thường đi trực tiếp vào bộ sinh. StyleGAN dùng **mapping network** (mạng ánh xạ) để chuyển $z$ thành véc-tơ trong không gian trung gian $w$. Mạng ánh xạ học cách biến phân phối đầu vào thành biểu diễn thuận lợi hơn cho việc điều khiển ảnh.

Sau đó, $w$ ảnh hưởng tới các tầng của bộ sinh thông qua **Adaptive Instance Normalization (AdaIN, chuẩn hóa thể hiện thích nghi)**. AdaIN điều chỉnh thống kê đặc trưng của một tầng theo tín hiệu phong cách. Trực giác, mã phong cách giống như các nút điều khiển: nó có thể làm một tầng nghiêng về tóc xoăn, ánh sáng mềm hoặc kết cấu nhất định, tùy những gì mạng đã học.

```mermaid
flowchart LR
A["Mã ngẫu nhiên z"] --> B["Mạng ánh xạ"]
B --> C["Mã phong cách w"]
C --> D["Điều kiện hóa các tầng"]
E["Nhiễu ngẫu nhiên"] --> D
D --> F["Ảnh được sinh"]
```

Mô hình còn dùng **learned constant** (hằng số được học) làm đầu vào khởi đầu cho bộ sinh. Vì thế, ảnh không đơn giản được tạo bằng cách đưa W vào mạng rồi nhận ảnh; W điều khiển các tầng đang biến đổi biểu diễn khởi đầu.

### 5.3. Phong cách và nhiễu

StyleGAN bổ sung nhiễu Gaussian (**Gaussian noise**, nhiễu phân phối chuẩn) tại các tầng tích chập. Nhiễu giúp mạng tạo biến thiên ngẫu nhiên ở các chi tiết không cần bị khóa bởi cấu trúc chính, chẳng hạn khác biệt nhỏ về tóc con hoặc bề mặt. Nó không phải nhiễu gây hỏng ảnh; mạng học cách sử dụng tín hiệu này để tạo chi tiết hợp lý.

Có thể điều chỉnh mã phong cách để thay đổi những thuộc tính đã học, nhưng không nên hiểu rằng người dùng có thể trực tiếp đặt chính xác mọi yếu tố như hướng nhìn hay chuyển động chỉ bằng một tham số. Mức kiểm soát phụ thuộc dữ liệu, mô hình và cách thao tác mã ẩn.

### 5.4. Ba thế hệ

| Phiên bản | Trọng tâm | Cách hiểu thực tế |
|---|---|---|
| StyleGAN | Đưa phong cách vào nhiều tầng bằng không gian W và AdaIN; thêm nhiễu ở các tầng | Tạo ảnh chân thực và có cấu trúc điều khiển nhiều mức |
| StyleGAN2 | Phân tích và cải thiện chất lượng ảnh; thiết kế lại cách điều chế đặc trưng | Giảm một số hiện tượng giả và cải thiện độ nhất quán thị giác |
| StyleGAN3 | Thiết kế bộ sinh theo hướng không bí danh (alias-free) | Nhắm tới việc giữ hành vi hình học ổn định hơn khi dịch chuyển hoặc biến đổi ảnh |

StyleGAN2 thay AdaIN bằng thiết kế điều chế và chuẩn hóa trọng số theo cách khác, nhằm xử lý một số vấn đề về chất lượng. StyleGAN3 tập trung vào tín hiệu và tính tương đương khi biến đổi, để cấu trúc ảnh không bị dính cứng vào lưới điểm ảnh gây ra hiện tượng trượt hoặc rung khi dịch chuyển.

## 6. Giải thích chi tiết

### 6.1. Vì sao cần không gian W?

Không gian Z là nơi lấy mẫu ngẫu nhiên ban đầu. Nếu phân phối của nó không thuận tiện cho điều khiển trực tiếp, việc tạo mã W giúp bộ sinh nhận biểu diễn phù hợp hơn. W không đảm bảo mọi hướng trong không gian đều tương ứng với một thuộc tính có tên rõ ràng. Tuy vậy, phân tách ảnh hưởng theo tầng giúp thử thay đổi phong cách ở phạm vi thô hoặc mịn.

**Style mixing** (trộn phong cách) là kỹ thuật huấn luyện có thể đưa mã phong cách khác nhau vào các tầng khác nhau. Chẳng hạn, một mã ảnh hưởng tầng thô còn mã khác ảnh hưởng tầng chi tiết. Mục tiêu là hạn chế việc các tầng phụ thuộc quá chặt vào cùng một mã và khuyến khích tính linh hoạt. Đây là cơ chế huấn luyện, không đồng nghĩa mọi ảnh đầu ra tự động chỉnh sửa hoàn hảo.

> [!TIP] Đọc theo tầng
> Khi thử nghiệm, hãy thay đổi phong cách ở nhóm tầng thô trước để quan sát bố cục, rồi mới xem nhóm tầng chi tiết. Cách này giúp tách thay đổi cấu trúc khỏi thay đổi kết cấu.

### 6.2. Chất lượng ảnh không chỉ là độ phân giải

Ảnh có nhiều điểm ảnh hơn chưa chắc trông thật hơn. Chất lượng còn gồm cấu trúc hợp lý, chi tiết tự nhiên, ít dấu vết giả và sự ổn định khi biến đổi. Vì vậy, cải tiến của StyleGAN2 không nên tóm gọn là tăng độ phân giải. StyleGAN3 cũng không đơn giản là phiên bản tạo ảnh lớn hơn; đóng góp nổi bật của nó là thiết kế alias-free, nhắm tới tính ổn định khi dịch chuyển và biến đổi.

**Aliasing** (lỗi lấy mẫu) xảy ra khi tín hiệu biến đổi liên tục được biểu diễn trên lưới điểm ảnh hữu hạn mà không xử lý thích hợp. Trong mạng sinh, các bước lấy mẫu và tích chập có thể làm đặc trưng gắn với vị trí lưới. Khi đối tượng dịch chuyển, chi tiết có thể rung, biến dạng hoặc trượt không tự nhiên. StyleGAN3 thiết kế lại các thành phần liên quan để giảm hiện tượng đó.

> [!WARNING] Đừng suy rộng lời quảng bá
> Nhận xét “zoom vào gần như hoàn hảo” không phải bảo đảm chung cho mọi ảnh, dữ liệu hay cấu hình. Đánh giá cần dựa trên mô hình cụ thể và điều kiện sử dụng.

### 6.3. Khi nào dùng phiên bản nào?

Nếu mục tiêu là hiểu ý tưởng điều khiển phong cách, StyleGAN đầu tiên là điểm xuất phát dễ theo dõi. Nếu cần tạo ảnh chất lượng cao và tận dụng cải tiến kiến trúc, StyleGAN2 đáng cân nhắc. Nếu ứng dụng cần dịch chuyển hoặc biến đổi nội suy mượt, StyleGAN3 phù hợp để khảo sát.

Lựa chọn còn phụ thuộc dữ liệu huấn luyện, độ phân giải, tài nguyên tính toán, mã triển khai và yêu cầu bản quyền. Một kiến trúc tốt không tự khắc phục dữ liệu kém, thiết lập sai hoặc đánh giá thiếu phù hợp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> AdaIN là cơ chế điều kiện hóa phong cách, không phải thuật toán điều chỉnh độ phân giải. StyleGAN ánh xạ Z sang W bằng mapping network; StyleGAN3 tập trung vào thiết kế alias-free và tính ổn định khi biến đổi, chứ không đơn thuần tạo ảnh độ phân giải cao hơn hoặc bảo đảm chi tiết hoàn hảo.

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu muốn tạo chân dung, sau đó thay đổi kiểu tóc mà giữ bố cục khuôn mặt tương đối ổn định.

1. Nhóm lấy mã ngẫu nhiên $z$ và đưa qua mapping network để nhận $w$. Lý do: W là biểu diễn được học để điều khiển bộ sinh thuận lợi hơn.
2. Nhóm giữ các tầng thô gần như cố định, rồi thay đổi phong cách ở các tầng trung gian. Lý do: tóc và một số đặc điểm trung gian có thể bị ảnh hưởng ở các tầng này, trong khi bố cục thường được định hình sớm hơn.
3. Nhóm cố định tín hiệu nhiễu giữa các lần sinh khi muốn so sánh công bằng. Lý do: nếu nhiễu cũng đổi, chi tiết ngẫu nhiên có thể khiến họ khó biết thay đổi nào đến từ phong cách.
4. Nếu cần kiểm tra hình ảnh khi dịch chuyển, nhóm so sánh StyleGAN2 và StyleGAN3. Lý do: StyleGAN3 nhắm tới ổn định hình học tốt hơn khi biến đổi, không phải chỉ tăng số điểm ảnh.

Kết quả không được đảm bảo là tóc đổi riêng biệt hoàn toàn: các thuộc tính trong mã ẩn có thể liên quan nhau và phụ thuộc dữ liệu huấn luyện.

## 8. Thực hành

**Đề bài:** Viết kế hoạch thử nghiệm tạo chân dung với mục tiêu (a) thay đổi kết cấu nhỏ và (b) dịch chuyển ảnh mà hạn chế hiện tượng chi tiết rung. Nêu phiên bản, thành phần cần giữ cố định và lý do.

- [ ] Chọn phiên bản phù hợp cho từng mục tiêu.
- [ ] Nêu tầng hoặc loại tín hiệu cần quan sát.
- [ ] Giải thích vì sao nên giữ một số đầu vào cố định khi so sánh.
- [ ] Ghi một giới hạn của cách điều khiển bằng mã ẩn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Với kết cấu nhỏ, có thể bắt đầu bằng StyleGAN hoặc StyleGAN2 và quan sát ảnh hưởng của các tầng chi tiết cùng nhiễu. Khi so sánh, nên giữ mã phong cách và nhiễu cố định, chỉ thay một yếu tố mỗi lần. Với mục tiêu dịch chuyển ổn định, nên thử StyleGAN3 vì kiến trúc alias-free nhắm tới hành vi hình học khi biến đổi. Hạn chế là các thuộc tính trong mã ẩn không nhất thiết tách biệt hoàn toàn; thay đổi một hướng có thể đồng thời ảnh hưởng nhiều chi tiết.

</details>

## 9. Những lỗi thường gặp

- **Nhầm AdaIN với điều chỉnh độ phân giải** — AdaIN điều chỉnh đặc trưng theo tín hiệu phong cách; quá trình tăng độ phân giải là cơ chế khác.
- **Nhầm W với ảnh đầu ra** — W là mã phong cách trung gian, còn bộ sinh tiếp tục biến đổi đặc trưng để tạo ảnh.
- **Nhầm nhiễu với lỗi ảnh** — nhiễu được đưa vào có chủ đích để tạo biến thiên chi tiết; mạng học cách sử dụng nó.
- **Nhầm StyleGAN3 với bảo đảm ảnh hoàn hảo** — alias-free nhắm đến ổn định khi biến đổi, không cam kết mọi chi tiết luôn hoàn hảo.

## 10. Giải thích bằng lời của bạn

1. Vì sao StyleGAN tạo W từ Z thay vì chỉ dùng Z làm đầu vào duy nhất?
2. AdaIN làm gì với đặc trưng của một tầng?
3. Nhiễu ngẫu nhiên khác mã phong cách ở vai trò nào?
4. Vấn đề nào khiến thiết kế alias-free của StyleGAN3 hữu ích?

## 11. Câu hỏi ôn tập

### Câu 1

StyleGAN dùng mapping network để làm gì?

A. Chuyển mã Z thành biểu diễn trung gian W  
B. Biến ảnh đầu ra thành nhãn lớp  
C. Tăng số lượng ảnh trong tập huấn luyện  
D. Thay Discriminator bằng bộ phân loại cố định  

**Đáp án:** A. **Giải thích:** Mapping network chuyển Z sang W để điều khiển bộ sinh thuận lợi hơn; các lựa chọn còn lại không mô tả chức năng này.

### Câu 2

Trong StyleGAN, AdaIN chủ yếu có vai trò nào?

A. Xóa hoàn toàn nhiễu khỏi ảnh  
B. Điều chỉnh đặc trưng theo tín hiệu phong cách  
C. Chọn số lớp của Discriminator  
D. Tự động tăng kích thước dữ liệu đầu vào  

**Đáp án:** B. **Giải thích:** AdaIN điều chỉnh thống kê đặc trưng theo phong cách; nó không làm các nhiệm vụ ở A, C hoặc D.

### Câu 3

Nhiễu Gaussian trong bộ sinh StyleGAN được dùng chủ yếu để làm gì?

A. Thay thế mã ẩn trong mọi tầng  
B. Ép mọi ảnh có cùng kết cấu  
C. Tạo biến thiên ngẫu nhiên cho chi tiết nhỏ  
D. Xác định trực tiếp nhãn của ảnh  

**Đáp án:** C. **Giải thích:** Nhiễu hỗ trợ biến thiên chi tiết như kết cấu nhỏ; nó không thay mã ẩn, ép đồng nhất hoặc gán nhãn.

### Câu 4

Mục tiêu nổi bật của thiết kế alias-free trong StyleGAN3 là gì?

A. Loại bỏ hoàn toàn mapping network  
B. Bảo đảm mọi ảnh đều có độ phân giải cao nhất  
C. Chỉ tạo chuyển động video thay vì ảnh  
D. Giảm vấn đề chi tiết rung hoặc trượt khi biến đổi ảnh  

**Đáp án:** D. **Giải thích:** StyleGAN3 nhắm tới hành vi ổn định hơn khi dịch chuyển và biến đổi; ba lựa chọn kia không phải mục tiêu của thiết kế này.

### Câu 5

Đặc điểm nào sau đây đúng với StyleGAN2? (chọn nhiều)

A. Phân tích và cải thiện chất lượng ảnh so với phiên bản trước  
B. Loại bỏ hoàn toàn bộ sinh GAN  
C. Thiết kế lại cách điều chế đặc trưng, thay cho AdaIN ban đầu  
D. Tập trung chính vào biến đổi alias-free như StyleGAN3  

**Đáp án:** A, C. **Giải thích:** StyleGAN2 tập trung cải thiện chất lượng và thay đổi cách điều chế đặc trưng; B sai vì vẫn là GAN, D mô tả trọng tâm của StyleGAN3.

### Câu 6

Đúng hay sai: StyleGAN3 luôn tạo ảnh có độ phân giải cao hơn StyleGAN2 và chi tiết zoom vào luôn hoàn hảo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trọng tâm của StyleGAN3 là thiết kế alias-free và tính ổn định khi biến đổi; không có bảo đảm chung rằng ảnh luôn có độ phân giải cao hơn hoặc chi tiết hoàn hảo.

### Câu 7

Nêu ngắn gọn sự khác nhau giữa Z, W và nhiễu trong StyleGAN.

**Đáp án:** Z là mã ngẫu nhiên đầu vào, được mapping network chuyển thành W để điều khiển phong cách của các tầng bộ sinh. Nhiễu là tín hiệu ngẫu nhiên bổ sung giúp tạo biến thiên ở chi tiết nhỏ.

## 12. Tóm tắt kiến thức

- StyleGAN phát triển từ ProGAN và dùng mapping network để chuyển Z thành W.
- W tác động tới nhiều tầng thông qua cơ chế điều kiện hóa phong cách như AdaIN.
- Nhiễu Gaussian bổ sung biến thiên cho các chi tiết nhỏ.
- StyleGAN2 cải tiến chất lượng và thiết kế điều chế đặc trưng; StyleGAN3 tập trung alias-free.
- Độ phân giải cao không đồng nghĩa ảnh hoàn hảo; cần xét dữ liệu, cấu hình và mục tiêu ứng dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Complete Guide to GANs*.
- *A Style-Based Generator Architecture for Generative Adversarial Networks*.
- *Analyzing and Improving the Image Quality of StyleGAN*.
- *Alias-Free Generative Adversarial Networks*.

## 14. Bài học tiếp theo

Học [Ôn tập: Siêu phân giải và tạo ảnh chất lượng cao](./05-on-tap-sieu-phan-giai-va-tao-anh-chat-luong-cao.md) để hệ thống lại các hướng cải tiến từ SRGAN, ESRGAN, ProGAN đến StyleGAN.
