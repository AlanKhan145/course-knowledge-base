---
id: "mathai--13"
title: "Quy trình kiểm định, miền bác bỏ và kiểm định Z"
description: "Vận dụng quy trình kiểm định và kiểm định Z để đưa ra kết luận có căn cứ về một trung bình tổng thể."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "kiểm-định", "kiểm-định-z"]
objectives:
  - "Giải thích các bước của một kiểm định giả thuyết và ý nghĩa của kết luận không đủ cơ sở bác bỏ giả thuyết không."
  - "Phân biệt kiểm định một phía và hai phía, đồng thời xác định miền bác bỏ từ đối thuyết và mức ý nghĩa."
  - "Vận dụng thống kê kiểm định Z trong trường hợp các điều kiện áp dụng phù hợp."
  - "Diễn giải kết quả kiểm định trong ngữ cảnh mà không khẳng định giả thuyết không là đúng."
prerequisites:
  - "Sai lầm loại I, loại II, mức ý nghĩa và lực kiểm định"
assessment: true
---

# Quy trình kiểm định, miền bác bỏ và kiểm định Z

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày cách biến một câu hỏi thực tế thành giả thuyết, thống kê kiểm định và quyết định có kiểm soát sai lầm. Bạn sẽ hiểu miền bác bỏ và cách dùng Z trong trường hợp trung bình với độ lệch chuẩn tổng thể đã biết.

## 1. Tổng quan

Kiểm định giả thuyết giúp đánh giá liệu dữ liệu mẫu có đủ bất thường để nghi ngờ một nhận định ban đầu về tổng thể hay không. Bài này nối các khái niệm giả thuyết, sai lầm loại I và mức ý nghĩa với một quy trình ra quyết định cụ thể. Trọng tâm là chọn đúng hướng kiểm định và hiểu miền bác bỏ. Kiểm định Z là một trường hợp chuẩn, trước khi bài “Phương sai chưa biết và kiểm định t” mở rộng sang tình huống thường gặp hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích quy trình kiểm định và cách diễn đạt kết luận.
- [ ] Phân biệt kiểm định một phía, hai phía và xác định miền bác bỏ.
- [ ] Vận dụng thống kê kiểm định Z khi điều kiện phù hợp.
- [ ] Diễn giải kết quả mà không tuyên bố đã chứng minh $H_0$ đúng.

## 3. Kiến thức cần chuẩn bị

Ôn [Sai lầm loại I, loại II, mức ý nghĩa và lực kiểm định](./02-sai-lam-loai-i-loai-ii-muc-y-nghia-va-luc-kiem-dinh.md). Cần nhớ $H_0$ là giả thuyết không, còn $H_1$ hay $H_A$ là đối thuyết. Mức ý nghĩa $\alpha$ là xác suất bác bỏ $H_0$ khi $H_0$ đúng, theo thiết kế kiểm định.

## 4. Thử đoán trước

1. Nếu đối thuyết nói trung bình lớn hơn một giá trị, vùng bằng chứng mạnh nằm ở phía nào?
2. Khi không bác bỏ $H_0$, ta có thể kết luận $H_0$ chắc chắn đúng không?
3. Vì sao một chênh lệch mẫu nhỏ vẫn có thể đáng chú ý nếu sai số chuẩn nhỏ?

## 5. Kiến thức cốt lõi

### 5.1. Từ câu hỏi đến giả thuyết

Trước khi xem dữ liệu, xác định đại lượng tổng thể và phát biểu giả thuyết. Ký hiệu $\mu$ thường chỉ trung bình tổng thể, $\mu_0$ là giá trị được nêu trong $H_0$. Đối thuyết phải phản ánh câu hỏi cần kiểm tra.

Ví dụ minh họa: một nghiên cứu nêu chiều cao trung bình của một quần thể là 175 cm. Nếu muốn biết liệu mức trung bình có khác 175 cm hay không, đặt $H_0: \mu=175$ và $H_1: \mu\ne175$. Mẫu gồm 50 người có trung bình 172 cm; riêng chênh lệch này chưa đủ để kết luận nghiên cứu sai, vì cần biết độ biến động và sai số chuẩn.

Ví dụ minh họa: một công ty công bố lương trung bình là 10 triệu đồng mỗi tháng. Nếu câu hỏi là liệu mức trung bình thực tế thấp hơn con số đó, đặt $H_0: \mu=10$ và $H_1: \mu<10$, đơn vị triệu đồng mỗi tháng. Kết quả mẫu thấp hơn không tự nó chứng minh công ty thiếu minh bạch; kiểm định chỉ đánh giá bằng chứng thống kê cho phát biểu về trung bình.

### 5.2. Hướng kiểm định

| Dạng câu hỏi | Giả thuyết không | Đối thuyết | Kiểu kiểm định |
|---|---|---|---|
| Trung bình lớn hơn $\mu_0$? | $\mu\le\mu_0$ (thường tính tại biên $\mu=\mu_0$) | $\mu>\mu_0$ | Một phía phải |
| Trung bình nhỏ hơn $\mu_0$? | $\mu\ge\mu_0$ (thường tính tại biên $\mu=\mu_0$) | $\mu<\mu_0$ | Một phía trái |
| Trung bình khác $\mu_0$? | $\mu=\mu_0$ | $\mu\ne\mu_0$ | Hai phía |

Dấu trong đối thuyết quyết định hướng tìm bằng chứng. Không chọn phía sau khi đã nhìn thấy mẫu, vì cách đó làm sai mức ý nghĩa dự kiến.

### 5.3. Quy trình kiểm định

**Hypothesis testing procedure** (quy trình kiểm định giả thuyết) gồm các bước: xác định câu hỏi và đại lượng; phát biểu $H_0,H_1$; chọn $\alpha$; kiểm tra điều kiện và chọn thống kê kiểm định; xác định miền bác bỏ hoặc tính giá trị $p$; rồi kết luận trong ngữ cảnh.

```mermaid
flowchart TD
A["Câu hỏi và đại lượng"] --> B["H0 và H1"]
B --> C["Chọn alpha và kiểm tra điều kiện"]
C --> D["Tính thống kê kiểm định"]
D --> E["So với miền bác bỏ"]
E --> F["Kết luận trong ngữ cảnh"]
```

**Rejection region** (miền bác bỏ) là tập giá trị của thống kê kiểm định khiến ta bác bỏ $H_0$. Miền này được đặt sao cho, khi $H_0$ đúng, xác suất rơi vào đó bằng hoặc không vượt quá $\alpha$.

### 5.4. Vì sao không nói “chấp nhận $H_0”

Kiểm định tìm xem dữ liệu có đủ bằng chứng chống lại $H_0$ hay không. Nếu chưa đủ, có thể do $H_0$ phù hợp, hoặc mẫu quá nhỏ hay nhiễu quá lớn. Vì vậy kết luận chuẩn là “không đủ cơ sở để bác bỏ $H_0$”, không phải “đã chứng minh $H_0$ đúng”.

Có thể hình dung việc này như nguyên tắc suy đoán vô tội: $H_0$ là bị cáo vô tội, $H_1$ là có tội. Không đủ bằng chứng để kết tội không chứng minh tuyệt đối rằng người đó vô tội; đó là giới hạn của bằng chứng và quy tắc quyết định. Tương tự, nếu $H_0$ nói số cá thể của một loài bằng 0 và $H_1$ nói khác 0, không bác bỏ $H_0$ không xác nhận tuyệt chủng.

### 5.5. Kiểm định Z

**Z-test** (kiểm định Z) chuẩn hóa độ lệch giữa trung bình mẫu $\bar{x}$ và giá trị giả định $\mu_0$ bằng sai số chuẩn. Khi độ lệch chuẩn tổng thể $\sigma$ đã biết, thống kê là

$$Z=\frac{\bar{x}-\mu_0}{\sigma/\sqrt{n}}.$$

Dưới $H_0$, $Z$ có phân phối chuẩn chuẩn hóa nếu tổng thể chuẩn; với mẫu đủ lớn, xấp xỉ chuẩn thường có thể dùng nhờ định lý giới hạn trung tâm, với điều kiện lấy mẫu phù hợp và không có vấn đề nghiêm trọng như lệch cực đoan hoặc quan sát phụ thuộc. Kiểm định Z cũng thường dùng cho tỷ lệ trong thiết lập thích hợp, nhưng bài này tập trung vào trung bình.

Với kiểm định hai phía, bác bỏ khi $|Z|$ vượt ngưỡng chuẩn tương ứng với hai đuôi tổng cộng $\alpha$. Với một phía phải, chỉ đuôi phải là miền bác bỏ; một phía trái dùng đuôi trái. Tương đương, có thể so giá trị $p$ với $\alpha$.

## 6. Giải thích chi tiết

**Principle of small probability** (nguyên lý xác suất nhỏ) nói rằng một kết quả có xác suất rất thấp dưới giả định đang xét thường được xem là bằng chứng chống lại giả định đó. Trong kiểm định, ta tạm giả sử $H_0$ đúng, rồi hỏi: kết quả quan sát được có nằm trong vùng hiếm đã định trước không? Nếu có, bác bỏ $H_0$ theo quy tắc. Đây gần với **proof by contradiction** (chứng minh phản chứng): giả sử mệnh đề cần kiểm tra không đúng, rồi xem hệ quả có mâu thuẫn với dữ liệu hay không. Kiểm định thống kê không phải chứng minh toán học tuyệt đối, vì dữ liệu ngẫu nhiên và quyết định luôn có thể sai.

> [!TIP] Chọn hướng trước
> Viết đối thuyết từ câu hỏi trước khi phân tích mẫu. Dấu $>$, $<$ hay $\ne$ cho biết đuôi nào thuộc miền bác bỏ.

> [!WARNING] Không bác bỏ
> Giá trị $p$ lớn hơn $\alpha$ chỉ cho biết bằng chứng chưa đủ theo ngưỡng đã chọn. Nó không phải xác suất $H_0$ đúng.

> [!NOTE] Điều kiện Z
> Nếu $\sigma$ chưa biết và phải ước lượng từ mẫu, thống kê Z trên không còn là lựa chọn mặc định. Kiểm định t sẽ xử lý trường hợp độ lệch chuẩn tổng thể chưa biết.

Giá trị $p$ là xác suất, giả sử $H_0$ đúng, thu được thống kê ít nhất cực đoan như quan sát theo hướng đối thuyết. Nó không đo xác suất giả thuyết đúng, cũng không đo độ lớn hay tầm quan trọng thực tế của hiệu ứng. Một kết quả có ý nghĩa thống kê vẫn cần diễn giải theo đơn vị đo và bối cảnh.

## 7. Ví dụ minh họa

Giả sử một cơ sở đóng gói muốn kiểm tra khối lượng trung bình của sản phẩm có khác mức chuẩn $\mu_0=500$ g không. Mẫu ngẫu nhiên có $n=36$, trung bình $\bar{x}=503$ g; biết độ lệch chuẩn tổng thể $\sigma=12$ g. Dùng mức ý nghĩa $\alpha=0.05$. Các số trong ví dụ là giả định để tính tay.

1. Vì câu hỏi là “khác”, đặt $H_0: \mu=500$ và $H_1: \mu\ne500$. Đây là kiểm định hai phía.
2. Sai số chuẩn là $12/\sqrt{36}=2$ g. Do đó $Z=(503-500)/2=1.5$.
3. Với kiểm định hai phía ở mức $0.05$, ngưỡng chuẩn xấp xỉ $1.96$. Miền bác bỏ là $Z<-1.96$ hoặc $Z>1.96$.
4. Vì $1.5$ không thuộc miền bác bỏ, không đủ cơ sở bác bỏ $H_0$ ở mức ý nghĩa đã chọn.

Kết luận: mẫu này chưa cung cấp bằng chứng đủ mạnh rằng khối lượng trung bình khác 500 g. Không thể từ đó khẳng định trung bình chắc chắn bằng 500 g.

## 8. Thực hành

Giả sử một nhóm kiểm soát chất lượng muốn biết thời lượng trung bình của một quy trình có thấp hơn 40 phút không. Họ lấy mẫu ngẫu nhiên $n=25$, thu được $\bar{x}=38$ phút; độ lệch chuẩn tổng thể đã biết là $\sigma=5$ phút. Dùng $\alpha=0.05$. Hãy nêu giả thuyết, tính $Z$, xác định hướng miền bác bỏ và kết luận. Dùng ngưỡng một phía trái $-1.645$.

- [ ] Viết $H_0$ và $H_1$.
- [ ] Tính sai số chuẩn và $Z$.
- [ ] So sánh với ngưỡng đã cho, rồi viết kết luận đúng ngữ cảnh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$H_0: \mu=40$ phút (hoặc $\mu\ge40$); $H_1: \mu<40$. Sai số chuẩn là $5/\sqrt{25}=1$ phút, nên $Z=(38-40)/1=-2$. Miền bác bỏ phía trái là $Z<-1.645$. Vì $-2<-1.645$, bác bỏ $H_0$ ở mức $0.05$; dữ liệu cung cấp bằng chứng rằng thời lượng trung bình thấp hơn 40 phút.

</details>

## 9. Những lỗi thường gặp

- **Nhầm không bác bỏ với chấp nhận** — kết quả chỉ nói bằng chứng chưa đủ để bác bỏ $H_0$.
- **Nhầm hướng kiểm định với dấu của chênh lệch mẫu** — hướng phải đến từ câu hỏi và đối thuyết, không chọn theo kết quả thuận mắt.
- **Nhầm giá trị $p$ với xác suất $H_0$ đúng** — giá trị $p$ được tính dưới giả định $H_0$ đúng.
- **Nhầm độ lệch chuẩn với sai số chuẩn** — sai số chuẩn của trung bình là $\sigma/\sqrt n$, phản ánh độ biến thiên của trung bình mẫu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả các bước chính của một kiểm định giả thuyết.
2. Vì sao đối thuyết quyết định miền bác bỏ?
3. Hãy giải thích bằng lời vì sao không bác bỏ $H_0$ không chứng minh $H_0$ đúng.
4. Trong công thức Z, sai số chuẩn giúp so sánh độ lệch mẫu với điều gì?

## 11. Câu hỏi ôn tập

### Câu 1

Một câu hỏi nghiên cứu muốn kiểm tra trung bình tổng thể có khác $\mu_0$ hay không. Đối thuyết phù hợp là gì?

A. $H_1: \mu=\mu_0$  
B. $H_1: \mu\ne\mu_0$  
C. $H_1: \mu>\mu_0$  
D. $H_1: \mu<\mu_0$  

**Đáp án:** B. **Giải thích:** “Khác” bao gồm cả lớn hơn và nhỏ hơn, nên đối thuyết dùng $\ne$; các lựa chọn một phía không thể hiện cả hai hướng.

### Câu 2

Với đối thuyết $H_1: \mu>\mu_0$, miền bác bỏ của kiểm định một phía nằm ở đâu?

A. Đuôi trái của phân phối thống kê kiểm định.  
B. Hai đuôi với tổng xác suất bằng $\alpha$.  
C. Đuôi phải của phân phối thống kê kiểm định.  
D. Tại mọi giá trị đúng bằng trung bình mẫu.  

**Đáp án:** C. **Giải thích:** Bằng chứng cho trung bình lớn hơn nằm ở phía phải; A ứng với phía trái, B là hai phía, còn D không phải định nghĩa miền bác bỏ.

### Câu 3

Khi kiểm định Z một trung bình với $\sigma$ đã biết, mẫu có $n=16$, $\bar{x}=52$, $\mu_0=50$, $\sigma=8$. Giá trị Z bằng bao nhiêu?

A. $1$  
B. $0.25$  
C. $2$  
D. $4$  

**Đáp án:** A. **Giải thích:** Sai số chuẩn là $8/\sqrt{16}=2$, nên $Z=(52-50)/2=1$; các giá trị còn lại không áp dụng đúng công thức.

### Câu 4

Điều kiện nào phù hợp nhất với công thức kiểm định Z một trung bình được nêu trong bài?

A. Độ lệch chuẩn tổng thể chưa biết và mẫu nhỏ.  
B. Không cần xác định đại lượng tổng thể.  
C. Dữ liệu chắc chắn không có biến thiên.  
D. Độ lệch chuẩn tổng thể đã biết, cùng điều kiện phân phối hoặc xấp xỉ chuẩn phù hợp.  

**Đáp án:** D. **Giải thích:** Công thức dùng $\sigma$ tổng thể đã biết; tính hợp lệ còn cần giả định chuẩn hoặc xấp xỉ chuẩn phù hợp. A thường dẫn đến kiểm định t, B và C không phải điều kiện.

### Câu 5

(chọn nhiều) Khi không bác bỏ $H_0$, phát biểu nào có thể chấp nhận được?

A. Bằng chứng hiện có chưa đủ để bác bỏ $H_0$ ở mức ý nghĩa đã chọn.  
B. $H_0$ chắc chắn đúng trong tổng thể.  
C. Kết quả không vượt qua ngưỡng quyết định của kiểm định.  
D. Xác suất $H_0$ đúng bằng giá trị $p$.  

**Đáp án:** A, C. **Giải thích:** A và C diễn đạt đúng quyết định theo kiểm định; B và D khẳng định điều mà kiểm định không suy ra.

### Câu 6

Đúng hay sai: Nếu giá trị $p$ lớn hơn mức ý nghĩa, ta đã chứng minh giả thuyết không đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi $p>\alpha$, ta không bác bỏ $H_0$; điều này không chứng minh $H_0$ đúng hay sai.

### Câu 7

Vì sao kết luận kiểm định thường là “không đủ cơ sở để bác bỏ $H_0$” thay vì “chấp nhận $H_0”?

**Đáp án:** Vì không rơi vào miền bác bỏ chỉ cho thấy dữ liệu chưa cung cấp đủ bằng chứng chống lại $H_0$ theo quy tắc đã chọn. Mẫu có thể chưa đủ mạnh để phát hiện khác biệt, nên không thể khẳng định $H_0$ chắc chắn đúng.

## 12. Tóm tắt kiến thức

- Phát biểu $H_0$ và $H_1$ từ câu hỏi trước khi xem kết quả mẫu.
- Dấu của đối thuyết xác định kiểm định một phía hay hai phía.
- Miền bác bỏ được thiết kế theo mức ý nghĩa $\alpha$.
- Kiểm định Z chuẩn hóa chênh lệch trung bình bằng sai số chuẩn khi $\sigma$ đã biết và điều kiện phù hợp.
- Không bác bỏ $H_0$ không đồng nghĩa chứng minh $H_0$ đúng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Essential Math for Data Science.
- Phân phối chuẩn chuẩn hóa và kiểm định giả thuyết.

## 14. Bài học tiếp theo

Học [Phương sai chưa biết và kiểm định t](./04-phuong-sai-chua-biet-va-kiem-dinh-t.md) để biết cách kiểm định trung bình khi độ lệch chuẩn tổng thể chưa biết.
