---
id: "mathai--08"
title: "Định lý giới hạn trung tâm và phân phối đồng thời"
description: "Giải thích định lý giới hạn trung tâm, mô tả phân phối của nhiều biến và chọn các mô hình xác suất cơ bản theo câu hỏi dữ liệu."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["xac-suat", "thong-ke", "phan-phoi", "bien-ngau-nhien"]
objectives:
  - "Giải thích trực giác và điều kiện cơ bản của định lý giới hạn trung tâm."
  - "Mô tả phân phối đồng thời, phân phối biên và sự phụ thuộc giữa hai biến."
  - "So sánh phân phối đều, Bernoulli, nhị thức, Poisson và mũ theo đại lượng được mô hình hóa."
  - "Vận dụng quy tắc chọn phân phối và xấp xỉ Poisson trong tình huống đơn giản."
prerequisites:
  - "Phân phối rời rạc và liên tục thường gặp"
assessment: true
---

# Định lý giới hạn trung tâm và phân phối đồng thời

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối hình dạng phân phối của dữ liệu với câu hỏi ta đặt ra: một biến, nhiều biến hay trung bình của nhiều quan sát. Bạn sẽ nhận biết khi nào dùng các phân phối cơ bản và vì sao trung bình mẫu thường gần phân phối chuẩn.

## 1. Tổng quan

Ở bài [Phân phối rời rạc và liên tục thường gặp](./02-phan-phoi-roi-rac-va-lien-tuc-thuong-gap.md), ta đã xem từng biến ngẫu nhiên và các dạng phân phối riêng lẻ. Trong dữ liệu thực tế, ta thường vừa quan sát nhiều đại lượng cùng lúc, vừa tính trung bình từ nhiều phép đo. Phân phối đồng thời mô tả các đại lượng cùng nhau, còn định lý giới hạn trung tâm giải thích hình dạng gần chuẩn của trung bình khi số quan sát tăng. Các phân phối đều, Bernoulli, nhị thức, Poisson và mũ cung cấp những mô hình phù hợp cho các kiểu câu hỏi khác nhau.

## 2. Mục tiêu học tập

- [ ] Giải thích trực giác và điều kiện cơ bản của định lý giới hạn trung tâm.
- [ ] Mô tả phân phối đồng thời, phân phối biên và sự phụ thuộc giữa hai biến.
- [ ] So sánh phân phối đều, Bernoulli, nhị thức, Poisson và mũ theo đại lượng được mô hình hóa.
- [ ] Vận dụng quy tắc chọn phân phối và xấp xỉ Poisson trong tình huống đơn giản.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ biến ngẫu nhiên gán một giá trị số cho kết quả ngẫu nhiên; kỳ vọng là giá trị trung bình dài hạn, còn phương sai mô tả độ phân tán quanh kỳ vọng. Với biến liên tục, xác suất của một khoảng được tính bằng diện tích dưới mật độ xác suất. Các ý này được nhắc lại trong [Phân phối rời rạc và liên tục thường gặp](./02-phan-phoi-roi-rac-va-lien-tuc-thuong-gap.md).

## 4. Thử đoán trước

1. Nếu lấy trung bình của nhiều phép đo độc lập, hình dạng phân phối của trung bình có xu hướng thay đổi ra sao?
2. Số lần một sự kiện xảy ra trong một khoảng thời gian khác gì thời gian chờ đến sự kiện kế tiếp?
3. Biết riêng phân phối của hai biến có đủ để tính xác suất chúng cùng vượt ngưỡng không?

## 5. Kiến thức cốt lõi

### 5.1. Định lý giới hạn trung tâm

**Định lý giới hạn trung tâm** (**central limit theorem**, CLT) nói rằng nếu cộng hoặc lấy trung bình nhiều biến ngẫu nhiên độc lập, cùng phân phối, có kỳ vọng và phương sai hữu hạn, thì phân phối của tổng đã chuẩn hóa hoặc trung bình mẫu sẽ tiến gần phân phối chuẩn khi cỡ mẫu đủ lớn. Điều này có thể đúng ngay cả khi dữ liệu ban đầu không có dạng chuông.

Nếu mỗi quan sát có kỳ vọng $\mu$ và độ lệch chuẩn $\sigma$, trung bình của $n$ quan sát có kỳ vọng $\mu$ và độ lệch chuẩn $\sigma/\sqrt{n}$. Độ lệch chuẩn của trung bình được gọi là sai số chuẩn; bài sau sẽ tập trung vào cách dùng nó.

### 5.2. Phân phối đồng thời

**Phân phối đồng thời** (joint distribution) mô tả xác suất của các giá trị của hai hay nhiều biến cùng lúc. Với hai biến rời rạc $X,Y$, ta viết $P(X=x,Y=y)$. Cộng xác suất đồng thời theo mọi giá trị của $Y$ cho ta **phân phối biên** (marginal distribution) của $X$.

Hai biến có thể độc lập hoặc phụ thuộc. Nếu độc lập thì $P(X=x,Y=y)=P(X=x)P(Y=y)$; nếu không, phân phối của biến này cung cấp thông tin về biến kia. Biết hai phân phối biên riêng lẻ không cho biết đầy đủ mối liên hệ đó.

### 5.3. Một số phân phối cơ bản

**Phân phối đều** (**uniform distribution**) gán xác suất cân bằng cho các kết quả trong một tập hữu hạn, hoặc mật độ không đổi trên một khoảng liên tục. **Phân phối Bernoulli** (**Bernoulli distribution**) mô tả một phép thử có hai kết quả, thường mã hóa thành thành công $1$ với xác suất $p$ và thất bại $0$ với xác suất $1-p$.

**Phân phối nhị thức** (**binomial distribution**) mô tả số lần thành công trong $n$ phép thử Bernoulli độc lập, mỗi lần có cùng xác suất thành công $p$. Nếu $X$ là số thành công thì $X$ nhận giá trị từ $0$ đến $n$.

**Phân phối Poisson** (**Poisson distribution**) mô tả số lần sự kiện xảy ra trong một khoảng thời gian, vùng hoặc đơn vị cơ hội xác định, khi các sự kiện xảy ra độc lập với tốc độ trung bình ổn định $\lambda$. Kỳ vọng và phương sai đều bằng $\lambda$.

**Phân phối mũ** (**exponential distribution**) mô tả thời gian chờ liên tục giữa các sự kiện trong một quá trình Poisson. Tham số $\lambda$ biểu thị số sự kiện trung bình trong một đơn vị thời gian; thời gian chờ trung bình là $1/\lambda$.

| Phân phối | Câu hỏi điển hình | Kiểu kết quả |
|---|---|---|
| Đều | Kết quả cân bằng trong tập hoặc khoảng nào? | Rời rạc hoặc liên tục |
| Bernoulli | Một phép thử thành công hay thất bại? | 0 hoặc 1 |
| Nhị thức | Có bao nhiêu thành công trong $n$ phép thử? | Số nguyên từ 0 đến $n$ |
| Poisson | Có bao nhiêu sự kiện trong một khoảng? | Số nguyên không âm |
| Mũ | Chờ bao lâu đến sự kiện kế tiếp? | Thời gian liên tục không âm |

### 5.4. Nhị thức và Poisson

Nhị thức đếm thành công trong số phép thử cố định. Poisson đếm số sự kiện trong một khoảng đã định, thường không bắt đầu từ số lần thử cố định. Khi $n$ lớn và $p$ nhỏ, nhị thức có thể được xấp xỉ bằng Poisson với $\lambda=np$. Ghi chú nêu các quy tắc kinh nghiệm: $n>20$ và $p<0{,}05$, hoặc $n>100$ và $p<0{,}10$. Đây là tiêu chí gần đúng, không phải bảo đảm chính xác; độ phù hợp còn tùy sai số chấp nhận được.

### 5.5. Poisson và mũ

Hai phân phối liên kết nhưng trả lời khác câu hỏi. Poisson đếm số lần xảy ra trong khoảng; mũ đo thời gian chờ đến lần kế tiếp. Nếu tốc độ trung bình là $\lambda$ sự kiện mỗi đơn vị thời gian, số sự kiện trong khoảng dài $t$ có trung bình $\lambda t$, còn thời gian chờ tuân theo phân phối mũ tham số $\lambda$ trong mô hình Poisson tiêu chuẩn.

## 6. Giải thích chi tiết

CLT không nói rằng mọi dữ liệu đều tự biến thành chuẩn. Nó nói về phân phối của tổng hoặc trung bình qua nhiều lần lấy mẫu. Mỗi mẫu tạo ra một trung bình; nếu lặp lại quy trình, các trung bình đó tạo thành một phân phối lấy mẫu. Khi số quan sát trong mỗi mẫu tăng, phân phối này thường bớt lệch và gần dạng chuẩn hơn. Tốc độ hội tụ phụ thuộc vào hình dạng phân phối ban đầu; dữ liệu lệch mạnh hoặc có đuôi dài có thể cần mẫu lớn hơn.

> [!WARNING] Điều kiện CLT
> Các quan sát cần độc lập hoặc phụ thuộc đủ yếu, và phương sai phải hữu hạn trong phiên bản cơ bản. Một mẫu lớn không sửa được thiên lệch do chọn mẫu sai hoặc dữ liệu bị thu thập lệch hệ thống.

Phân phối đồng thời quan trọng khi các biến có liên hệ. Giả sử một hệ thống ghi thời gian truy cập và dung lượng yêu cầu. Nếu yêu cầu lớn thường đi kèm thời gian xử lý dài, hai biến phụ thuộc. Phân tích từng biến riêng có thể bỏ lỡ xác suất xuất hiện đồng thời của yêu cầu lớn và thời gian dài.

> [!TIP] Chọn mô hình
> Hãy xác định đại lượng cần trả lời trước: kết quả nhị phân, số thành công, số sự kiện, hay thời gian chờ. Tiếp đó kiểm tra phép thử có cố định hay không, xác suất có ổn định không, và các lần thử có độc lập không.

Phân phối Poisson thường dùng cho số tai nạn xe cộ trong một khu vực và khoảng thời gian xác định, nếu mô hình giả định tốc độ ổn định. Ví dụ này không khẳng định dữ liệu tai nạn thực tế luôn thỏa giả định. Tương tự, phân phối nhị thức phù hợp với số lần thành công qua các lượt thử độc lập. Ví dụ xúc xắc cần gọi đúng kết quả: xúc xắc có mặt được chọn, còn “mặt ngửa” thường mô tả đồng xu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ví dụ “số lần tung xúc xắc được mặt ngửa” bị lẫn giữa xúc xắc và đồng xu. Nhị thức có thể mô tả số lần đồng xu ra mặt ngửa qua số lượt tung cố định; với xúc xắc, hãy nói số lần ra một mặt hoặc một nhóm mặt đã chọn.

## 7. Ví dụ minh họa

Giả sử một phép thử có xác suất thành công $p=0{,}02$ và được lặp độc lập $n=150$ lần. Ta muốn ước lượng xác suất có đúng 2 lần thành công.

1. Đại lượng cần đếm là số thành công trong số lượt cố định, nên mô hình trực tiếp là nhị thức.
2. Tính tay, $np=150\times0{,}02=3$. Vì $n>100$ và $p<0{,}10$, quy tắc kinh nghiệm trong tài liệu khóa học cho phép xem xét xấp xỉ Poisson với $\lambda=3$.
3. Theo Poisson, xác suất đúng 2 sự kiện là $P(X=2)=e^{-3}3^2/2!$. Giá trị này xấp xỉ $0{,}224$, tính tay.
4. Đây là xấp xỉ; nếu cần độ chính xác cao, ta tính xác suất nhị thức trực tiếp hoặc đánh giá sai số giữa hai mô hình.

Lý do chọn Poisson là số lượt lớn và xác suất mỗi lượt nhỏ, trong khi số lần thành công kỳ vọng vừa bằng $np$. Nếu các lượt không độc lập hoặc xác suất thay đổi theo lượt, lập luận này không còn phù hợp.

## 8. Thực hành

Giả sử một bộ phận ghi nhận số lỗi phát sinh trong mỗi giờ. Hãy trả lời: (a) nên dùng phân phối nào để mô tả số lỗi trong một giờ nếu tốc độ trung bình ổn định; (b) phân phối nào mô tả thời gian chờ đến lỗi kế tiếp trong mô hình đó; (c) nếu lấy nhiều mẫu độc lập rồi tính số lỗi trung bình mỗi giờ, CLT nói gì về phân phối của các trung bình khi cỡ mẫu tăng?

- [ ] Tôi phân biệt được số lỗi với thời gian chờ.
- [ ] Tôi nêu được điều kiện quan trọng của mô hình.
- [ ] Tôi giải thích CLT áp dụng lên các trung bình mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

(a) Poisson mô tả số lỗi trong một giờ, với giả định tốc độ ổn định và sự kiện độc lập. (b) Mũ mô tả thời gian chờ giữa các lỗi trong mô hình Poisson tiêu chuẩn. (c) Phân phối của trung bình số lỗi qua nhiều mẫu có xu hướng gần chuẩn khi cỡ mẫu tăng, nếu các điều kiện CLT được đáp ứng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Bernoulli với nhị thức** — Bernoulli là một phép thử hai kết quả; nhị thức đếm số thành công qua nhiều phép thử Bernoulli.
- **Nhầm Poisson với mũ** — Poisson đếm số sự kiện; mũ đo thời gian chờ giữa các sự kiện.
- **Nhầm CLT với dữ liệu gốc có phân phối chuẩn** — CLT nói về phân phối của tổng hoặc trung bình qua lấy mẫu.
- **Nhầm độc lập với không tương quan** — độc lập kéo theo không tương quan khi các mômen tồn tại, nhưng không tương quan nói chung chưa đủ để kết luận độc lập.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả CLT bằng ví dụ về việc lặp lại quy trình lấy trung bình.
2. Hãy phân biệt phân phối biên và phân phối đồng thời.
3. Khi nào bạn chọn nhị thức, và điều kiện nào khiến Poisson trở thành xấp xỉ hữu ích?
4. Hãy giải thích bằng một câu vì sao Poisson và mũ có liên quan nhưng không thay thế cho nhau.

## 11. Câu hỏi ôn tập

### Câu 1

Định lý giới hạn trung tâm mô tả điều gì khi ta lấy trung bình nhiều quan sát độc lập cùng phân phối?

A. Phân phối của dữ liệu gốc luôn trở thành phân phối đều.  
B. Phân phối của trung bình mẫu tiến gần phân phối chuẩn khi cỡ mẫu tăng.  
C. Mọi quan sát trong mẫu trở nên độc lập sau khi lấy trung bình.  
D. Kỳ vọng của tổng luôn bằng không bất kể dữ liệu.  

**Đáp án:** B. **Giải thích:** CLT nói về phân phối của tổng hoặc trung bình đã chuẩn hóa, không buộc dữ liệu gốc thành đều hay thay đổi kỳ vọng tùy ý.

### Câu 2

Một nhóm thực hiện số lượt thử cố định, mỗi lượt có hai kết quả và xác suất thành công không đổi. Phân phối nào mô tả số lượt thành công?

A. Phân phối nhị thức.  
B. Phân phối mũ.  
C. Phân phối đều liên tục.  
D. Phân phối chuẩn tắc.  

**Đáp án:** A. **Giải thích:** Nhị thức đếm số thành công trong số lượt Bernoulli cố định; mũ mô tả thời gian chờ.

### Câu 3

Đại lượng nào thường được mô hình hóa bằng phân phối Poisson?

A. Kết quả thành công hay thất bại của một lượt duy nhất.  
B. Thời gian liên tục đến sự kiện kế tiếp.  
C. Số sự kiện xảy ra trong một khoảng xác định.  
D. Giá trị chắc chắn bằng trung bình tổng thể.  

**Đáp án:** C. **Giải thích:** Poisson dùng cho số lần sự kiện xảy ra trong một khoảng; lựa chọn B gần với phân phối mũ.

### Câu 4

Phát biểu nào về phân phối đồng thời là đúng?

A. Nó chỉ mô tả phân phối của biến có phương sai lớn hơn.  
B. Nó chỉ có nghĩa khi hai biến độc lập.  
C. Nó luôn được xác định duy nhất từ hai phân phối biên.  
D. Nó mô tả xác suất các biến cùng nhận những giá trị cụ thể.  

**Đáp án:** D. **Giải thích:** Phân phối đồng thời giữ thông tin về kết hợp giá trị và sự phụ thuộc; hai phân phối biên riêng lẻ thường không đủ để xác định nó.

### Câu 5

Chọn tất cả phát biểu đúng về các phân phối này (chọn nhiều).

A. Bernoulli mô tả một phép thử có hai kết quả được mã hóa thành 0 và 1.  
B. Phân phối mũ mô tả số lần thành công trong số phép thử cố định.  
C. Poisson có thể xấp xỉ nhị thức khi số phép thử lớn và xác suất thành công nhỏ.  
D. Phân phối đều liên tục có mật độ không đổi trên khoảng hỗ trợ.  

**Đáp án:** A, C, D. **Giải thích:** Mũ mô tả thời gian chờ, còn các mô tả ở A, C và D là phù hợp.

### Câu 6

Đúng hay sai: Nếu hai biến có phân phối biên đã biết thì luôn xác định được xác suất chúng cùng vượt một ngưỡng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Cần biết phân phối đồng thời hoặc cấu trúc phụ thuộc; phân phối biên không đủ trong trường hợp tổng quát.

### Câu 7

Giả sử một quy trình có tốc độ sự kiện ổn định. Hãy nêu đại lượng mà phân phối Poisson mô tả và đại lượng mà phân phối mũ mô tả.

**Đáp án:** Poisson mô tả số sự kiện trong một khoảng thời gian hoặc vùng xác định. Phân phối mũ mô tả thời gian chờ đến sự kiện kế tiếp trong mô hình Poisson tiêu chuẩn.

## 12. Tóm tắt kiến thức

- CLT mô tả xu hướng gần chuẩn của tổng hoặc trung bình mẫu khi cỡ mẫu tăng và điều kiện phù hợp.
- Phân phối đồng thời mô tả các biến cùng nhau; phân phối biên thu được bằng cách gộp các giá trị của biến còn lại.
- Bernoulli mô hình một lần thử; nhị thức đếm thành công trong số lượt cố định.
- Poisson đếm sự kiện trong khoảng; mũ mô tả thời gian chờ giữa các sự kiện.
- Poisson có thể xấp xỉ nhị thức khi số lượt lớn, xác suất nhỏ và $\lambda=np$.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Định lý giới hạn trung tâm; phân phối đồng thời và phân phối biên; phân phối Bernoulli, nhị thức, Poisson và mũ.

## 14. Bài học tiếp theo

Tiếp tục với [Lấy mẫu và sai số chuẩn](./04-lay-mau-va-sai-so-chuan.md) để tính độ biến thiên của các ước lượng từ mẫu và hiểu rõ hơn vai trò của CLT.
