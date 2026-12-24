---
id: "mathai--11"
title: "Giả thuyết thống kê, giả thuyết không và đối thuyết"
description: "Phát biểu giả thuyết không và đối thuyết phù hợp với câu hỏi dữ liệu, đồng thời nhận biết vai trò của phân phối trong suy luận."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["thống-kê", "kiểm-định", "giả-thuyết", "phân-phối"]
objectives:
  - "Giải thích giả thuyết thống kê, giả thuyết không và đối thuyết."
  - "So sánh giả thuyết một phía và hai phía qua câu hỏi nghiên cứu."
  - "Liệt kê vai trò của phân phối chuẩn, giới hạn trung tâm và phân phối đồng thời trong suy luận."
  - "Vận dụng quy tắc phát biểu giả thuyết vào một tình huống cụ thể."
prerequisites:
  - "Bài trước: Ôn tập: Biến ngẫu nhiên và phân phối"
assessment: true
---

# Giả thuyết thống kê, giả thuyết không và đối thuyết

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp chuyển một câu hỏi về dữ liệu thành các phát biểu có thể kiểm định. Ta phân biệt giả thuyết không với đối thuyết và xem phân phối xác suất cung cấp nền tảng nào cho quyết định sau đó.

## 1. Tổng quan

Khi một nhóm sản phẩm có vẻ nhẹ hơn mức công bố, ta cần phân biệt tín hiệu thật với dao động do lấy mẫu. Kiểm định thống kê bắt đầu bằng cách mô tả điều đang được giả định về tổng thể và điều dữ liệu có thể cung cấp bằng chứng ủng hộ. Hai phát biểu trung tâm là giả thuyết không và đối thuyết. Bài này nằm ở đầu phần suy luận, trước khi học sai lầm, mức ý nghĩa và cách tính thống kê kiểm định.

## 2. Mục tiêu học tập

- [ ] Giải thích giả thuyết thống kê, giả thuyết không và đối thuyết.
- [ ] So sánh giả thuyết một phía và hai phía qua câu hỏi nghiên cứu.
- [ ] Liệt kê vai trò của phân phối chuẩn, giới hạn trung tâm và phân phối đồng thời trong suy luận.
- [ ] Vận dụng quy tắc phát biểu giả thuyết vào một tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Biến ngẫu nhiên và phân phối](../02-bien-ngau-nhien-va-phan-phoi/05-on-tap-bien-ngau-nhien-va-phan-phoi.md). Hai ý cần nhớ: tham số như trung bình tổng thể $\mu$ mô tả tổng thể, còn thống kê mẫu như trung bình mẫu $\bar X$ được tính từ dữ liệu quan sát; phân phối lấy mẫu mô tả cách thống kê mẫu biến thiên qua các mẫu có thể có.

## 4. Thử đoán trước

1. Nếu muốn kiểm tra một dây chuyền có làm sản phẩm nhẹ hơn quy định không, dấu của đối thuyết nên theo hướng nào?
2. Vì sao không thể kết luận một giả thuyết là đúng chỉ vì mẫu hiện tại phù hợp với nó?
3. Phân phối chuẩn có thể giúp mô tả điều gì về trung bình mẫu?

## 5. Kiến thức cốt lõi

### 5.1. Phát biểu thống kê về tổng thể

**Statistical hypothesis** (giả thuyết thống kê) là một phát biểu có thể kiểm tra bằng dữ liệu về phân phối hoặc tham số của tổng thể. Ví dụ, giả sử nhà sản xuất công bố khối lượng trung bình của một loại gói là $\mu=500$ gram. Một mẫu không thể cho biết chính xác mọi gói trong tổng thể, nhưng có thể giúp đánh giá phát biểu về trung bình đó.

Giả thuyết nói về tổng thể, không phải chỉ mô tả mẫu đã thấy. Vì vậy, “trung bình của 20 gói trong mẫu là 497 gram” là kết quả mẫu; “trung bình khối lượng của toàn bộ gói sản phẩm là 500 gram” là phát biểu về tham số tổng thể.

### 5.2. Giả thuyết không và đối thuyết

**Null hypothesis** (giả thuyết không, ký hiệu $H_0$) thường biểu diễn trạng thái chuẩn, không có thay đổi hoặc một giá trị tham số làm mốc. **Alternative hypothesis** (đối thuyết, ký hiệu $H_1$ hoặc $H_a$) biểu diễn hướng khác mà câu hỏi nghiên cứu muốn tìm bằng chứng.

Nếu kiểm tra việc đóng gói có làm giảm khối lượng trung bình dưới mức 500 gram hay không, có thể đặt $H_0: \mu=500$ và $H_1: \mu<500$. Dữ liệu được đánh giá xem có khó xảy ra nếu giả sử $H_0$ đúng hay không. Kết luận kiểm định thường là bác bỏ hoặc chưa đủ bằng chứng để bác bỏ $H_0$; không nên diễn đạt là đã chứng minh $H_0$ đúng.

### 5.3. Chọn hướng đối thuyết

| Câu hỏi nghiên cứu | Đối thuyết | Ý nghĩa |
|---|---|---|
| Có khác mức mốc không? | $H_1: \mu\ne\mu_0$ | Hai phía, xét cả tăng và giảm |
| Có lớn hơn mức mốc không? | $H_1: \mu>\mu_0$ | Một phía phải |
| Có nhỏ hơn mức mốc không? | $H_1: \mu<\mu_0$ | Một phía trái |

Hướng phải xuất phát từ câu hỏi được đặt ra trước khi xem kết quả. Nếu mục tiêu là tìm bất kỳ thay đổi nào, chỉ chọn một phía sau khi thấy dữ liệu sẽ làm câu hỏi bị đổi theo kết quả.

### 5.4. Phân phối làm nền cho kiểm định

**Normal distribution** (phân phối chuẩn, còn gọi là phân phối Gaussian) được mô tả bằng kỳ vọng và phương sai. Quy tắc $3\sigma$ nói rằng nếu $X$ có phân phối chuẩn thì xác suất gần như toàn bộ nằm trong khoảng $(\mu-3\sigma,\mu+3\sigma)$; đây là phát biểu xác suất, không có nghĩa mọi giá trị đều bị giới hạn cứng trong khoảng.

Nếu $X\sim B(n,p)$ là biến nhị thức, khi $n$ lớn và đồng thời $np\ge5$, $n(1-p)\ge5$ (một quy tắc gần đúng khác được dùng là $np(1-p)\ge20$), có thể xấp xỉ bằng phân phối chuẩn có kỳ vọng $np$ và phương sai $np(1-p)$: $X\approx N(np,np(1-p))$. Đây là xấp xỉ, không phải đồng nhất thức.

**Central limit theorem** (định lý giới hạn trung tâm, CLT) cho biết với mẫu đủ lớn, phân phối của trung bình mẫu có xu hướng chuẩn dưới các điều kiện thích hợp, dù phân phối tổng thể ban đầu không chuẩn. Quy tắc thực hành $n\ge30$ thường được dùng như mốc định hướng, không phải bảo đảm cho mọi phân phối hay mọi dữ liệu. CLT nói về phân phối lấy mẫu của trung bình, chứ không nói rằng trung bình của một mẫu riêng lẻ chắc chắn bằng trung bình tổng thể.

### 5.5. Hai biến và phân phối đồng thời

**Joint distribution** (phân phối đồng thời) mô tả hai hay nhiều biến cùng biến thiên. Với hai biến liên tục $X,Y$, **joint probability density function** (hàm mật độ xác suất đồng thời, joint PDF) mô tả mật độ chung; xác suất trên một miền được tính bằng tích phân mật độ trên miền đó. **Joint cumulative distribution function** (hàm phân phối tích lũy đồng thời, joint CDF) được định nghĩa $F_{X,Y}(x,y)=P(X\le x,Y\le y)$.

Nếu $X$ và $Y$ độc lập thì xác suất đồng thời tách thành tích xác suất riêng, và với biến liên tục, mật độ đồng thời tách thành tích hai mật độ biên. **Covariance** (hiệp phương sai) đo xu hướng hai biến cùng tăng hoặc biến thiên ngược chiều: $\operatorname{Cov}(X,Y)=E[(X-E[X])(Y-E[Y])]$. Những ý này hữu ích khi câu hỏi kiểm định liên quan nhiều biến hoặc so sánh nhóm; bài hiện tại chỉ đặt nền tảng, chưa hướng dẫn kiểm định cụ thể.

```mermaid
flowchart LR
A["Câu hỏi nghiên cứu"] --> B["Phát biểu H₀"]
A --> C["Phát biểu H₁"]
B --> D["Thu thập mẫu"]
C --> D
D --> E["Đánh giá bằng phân phối"]
```

## 6. Giải thích chi tiết

Trong kiểm định, $H_0$ là mốc để tính xem kết quả mẫu có bất thường đến mức nào nếu mốc ấy đúng. Ta cần một mô hình xác suất để mô tả biến thiên do lấy mẫu. Phân phối chuẩn và CLT có thể giúp mô hình hóa thống kê mẫu; phân phối nhị thức có thể được xấp xỉ chuẩn khi điều kiện phù hợp. Các giả định này cần được xem xét trước khi dùng một phép kiểm định cụ thể.

Một kiểm định không trả lời trực tiếp câu hỏi “$H_0$ có đúng tuyệt đối không?”. Nó đánh giá mức độ tương thích của dữ liệu với $H_0$ theo quy tắc đã chọn. Phần tiếp theo sẽ phân biệt rủi ro bác bỏ nhầm với việc bỏ lỡ một hiệu ứng.

> [!TIP] Mẹo
> Viết câu hỏi bằng lời trước, rồi chuyển nó thành ký hiệu. “Khác” thường dẫn tới $\ne$; “tăng” dẫn tới $>$; “giảm” dẫn tới $<$.

> [!WARNING] Cảnh báo
> Không chọn hướng một phía chỉ vì mẫu quan sát được đang tăng hoặc giảm. Hướng kiểm định phải gắn với câu hỏi nghiên cứu đã xác định trước.

> [!NOTE] Ghi nhớ
> Quy tắc $n\ge30$ là hướng dẫn thường gặp cho CLT, không phải định luật đảm bảo xấp xỉ tốt trong mọi trường hợp. Dữ liệu phụ thuộc mạnh, ngoại lệ cực đoan hoặc cách lấy mẫu không phù hợp có thể làm suy luận sai lệch.

## 7. Ví dụ minh họa

Giả sử một cơ sở muốn kiểm tra máy rót có khiến lượng nước trung bình trong chai thấp hơn mức đặt 500 ml hay không. Ta lấy mẫu chai và đo thể tích.

1. **Xác định tổng thể và tham số.** Tổng thể là các chai do máy rót trong điều kiện cần đánh giá; tham số là trung bình tổng thể $\mu$.
2. **Viết câu hỏi thành đối thuyết.** Cụm “thấp hơn” cho $H_1: \mu<500$.
3. **Đặt mốc so sánh.** Chọn $H_0: \mu=500$ làm trạng thái tham chiếu.
4. **Chưa kết luận từ trung bình mẫu.** Nếu mẫu có trung bình thấp hơn 500 ml, đó mới là dấu hiệu; cần xem độ biến thiên và phân phối lấy mẫu để đánh giá xem mức thấp ấy có thể do ngẫu nhiên hay không.

Nếu câu hỏi là “máy rót có sai lệch khỏi 500 ml theo bất kỳ hướng nào không?”, đối thuyết sẽ đổi thành $H_1: \mu\ne500$. Dữ liệu và cách tính sau đó phải phù hợp với lựa chọn này.

## 8. Thực hành

Giả sử một nhóm nghiên cứu muốn biết thời gian xử lý trung bình của một quy trình có dài hơn mức chuẩn 12 phút hay không. Hãy xác định tham số, viết $H_0$ và $H_1$, rồi nêu lý do chọn phía kiểm định.

- [ ] Phân biệt tham số tổng thể với thống kê mẫu.
- [ ] Viết $H_0$ làm mốc.
- [ ] Viết $H_1$ theo đúng hướng câu hỏi.
- [ ] Giải thích vì sao kết quả mẫu chưa tự nó chứng minh giả thuyết.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tham số là thời gian xử lý trung bình tổng thể $\mu$. Đặt $H_0: \mu=12$ và $H_1: \mu>12$, vì câu hỏi chỉ quan tâm quy trình có lâu hơn mức chuẩn hay không. Một trung bình mẫu lớn hơn 12 có thể xuất hiện do biến thiên lấy mẫu; cần đánh giá nó bằng phân phối của thống kê mẫu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tham số với thống kê mẫu** — $\mu$ mô tả tổng thể, còn $\bar X$ được tính từ mẫu.
- **Nhầm chưa bác bỏ với chứng minh $H_0$ đúng** — kết quả chỉ cho biết bằng chứng chưa đủ mạnh theo quy tắc kiểm định.
- **Nhầm hai phía với một phía** — “khác” xét hai hướng; “cao hơn” hoặc “thấp hơn” chỉ xét hướng đã nêu.
- **Nhầm CLT với quy tắc cứng $n\ge30$** — mốc này là hướng dẫn, chất lượng xấp xỉ còn tùy điều kiện và dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Giả thuyết thống kê khác một kết quả tính từ mẫu ở điểm nào?
2. Vai trò của $H_0$ trong một phép kiểm định là gì?
3. Hãy tự viết một ví dụ câu hỏi dẫn đến đối thuyết hai phía.
4. CLT giúp ta liên hệ dữ liệu mẫu với phân phối nào?

## 11. Câu hỏi ôn tập

### Câu 1

Giả thuyết thống kê thường phát biểu về đối tượng nào?

A. Một tham số hoặc phân phối của tổng thể  
B. Một ô dữ liệu bất kỳ trong bảng  
C. Kết quả của một phép tính đã hoàn tất  
D. Tên của phương pháp lấy mẫu  

**Đáp án:** A. **Giải thích:** Giả thuyết thống kê là phát biểu có thể kiểm tra về tổng thể; các lựa chọn còn lại không phải phát biểu về tham số hoặc phân phối tổng thể.

### Câu 2

Muốn kiểm tra trung bình có khác 20 hay không, đối thuyết phù hợp là gì?

A. $H_1: \mu=20$  
B. $H_1: \mu\ne20$  
C. $H_1: \mu<20$  
D. $H_1: \mu>20$  

**Đáp án:** B. **Giải thích:** “Khác” bao gồm cả lớn hơn và nhỏ hơn, nên dùng kiểm định hai phía.

### Câu 3

Đúng hay sai: Nếu chưa bác bỏ $H_0$, kiểm định đã chứng minh $H_0$ đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chưa bác bỏ chỉ có nghĩa bằng chứng chưa đủ mạnh theo quy tắc đã chọn, không phải chứng minh tuyệt đối.

### Câu 4

Khi nào xấp xỉ nhị thức bằng chuẩn có thể phù hợp? (chọn nhiều)

A. $np\ge5$ và $n(1-p)\ge5$, với $n$ lớn  
B. Chỉ cần $p=0$ thì xấp xỉ chuẩn luôn phù hợp  
C. $np(1-p)\ge20$ là một quy tắc gần đúng được dùng  
D. Phân phối nhị thức luôn chính xác bằng phân phối chuẩn  

**Đáp án:** A, C. **Giải thích:** Đây là các điều kiện gần đúng nêu cho xấp xỉ; nhị thức và chuẩn không đồng nhất.

### Câu 5

Theo quy tắc $3\sigma$ cho biến chuẩn, phát biểu nào phù hợp?

A. Mọi giá trị của biến đều nằm tuyệt đối trong khoảng $\mu\pm3\sigma$  
B. Khoảng $\mu\pm3\sigma$ chứa gần như toàn bộ xác suất  
C. Phương sai của biến luôn bằng $3\sigma$  
D. Biến chuẩn chỉ nhận đúng ba giá trị  

**Đáp án:** B. **Giải thích:** Quy tắc mô tả xác suất gần như toàn bộ, không phải giới hạn cứng của miền giá trị.

### Câu 6

Định lý giới hạn trung tâm mô tả xu hướng nào?

A. Mọi mẫu đều có trung bình đúng bằng trung bình tổng thể  
B. Tổng thể bất kỳ sẽ lập tức trở thành phân phối chuẩn  
C. Phân phối lấy mẫu của trung bình có xu hướng chuẩn khi điều kiện thích hợp và cỡ mẫu đủ lớn  
D. Hai biến bất kỳ trở thành độc lập khi lấy mẫu  

**Đáp án:** C. **Giải thích:** CLT nói về phân phối lấy mẫu của trung bình, không khẳng định mẫu riêng lẻ đúng bằng tổng thể hay biến trở nên độc lập.

### Câu 7

Với biến liên tục $X,Y$, joint CDF $F_{X,Y}(x,y)$ biểu diễn đại lượng nào?

A. $P(X\le x,Y\le y)$  
B. $E[X]+E[Y]$  
C. $\operatorname{Cov}(X,Y)$  
D. $P(X=x,Y=y)$  

**Đáp án:** A. **Giải thích:** CDF đồng thời là xác suất cả hai biến không vượt quá các ngưỡng tương ứng; các lựa chọn khác lần lượt là tổng kỳ vọng, hiệp phương sai và xác suất tại điểm.

### Câu 8

Vì sao hiệp phương sai có thể hữu ích khi nghiên cứu hai biến cùng lúc?

**Đáp án:** Hiệp phương sai mô tả xu hướng hai biến cùng tăng hoặc biến thiên ngược chiều quanh kỳ vọng của chúng. Nó giúp tóm tắt quan hệ tuyến tính đồng biến hoặc nghịch biến, nhưng độ lớn còn phụ thuộc đơn vị đo.

## 12. Tóm tắt kiến thức

- Giả thuyết thống kê là phát biểu kiểm tra được về tổng thể hoặc tham số của tổng thể.
- $H_0$ là mốc tham chiếu; $H_1$ biểu diễn hướng khác mà nghiên cứu muốn tìm bằng chứng.
- Dấu $\ne$, $>$ hoặc $<$ phải phản ánh câu hỏi nghiên cứu và xác định trước khi xem kết quả.
- Phân phối chuẩn, xấp xỉ nhị thức và CLT hỗ trợ mô tả biến thiên lấy mẫu khi điều kiện thích hợp.
- Joint PDF, joint CDF và hiệp phương sai giúp mô tả hai biến cùng biến thiên.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Essential Math for Data Science.
- Giả thuyết thống kê và kiểm định giả thuyết.
- Định lý giới hạn trung tâm và phân phối đồng thời.

## 14. Bài học tiếp theo

Học [Sai lầm loại I, loại II, mức ý nghĩa và lực kiểm định](./02-sai-lam-loai-i-loai-ii-muc-y-nghia-va-luc-kiem-dinh.md) để hiểu hệ quả của quyết định bác bỏ hoặc chưa bác bỏ giả thuyết không.
