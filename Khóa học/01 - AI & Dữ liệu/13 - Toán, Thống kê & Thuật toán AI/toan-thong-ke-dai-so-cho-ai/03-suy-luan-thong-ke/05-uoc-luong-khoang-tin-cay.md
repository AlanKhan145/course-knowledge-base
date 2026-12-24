---
id: "mathai--15"
title: "Ước lượng khoảng tin cậy"
description: "Xây dựng và diễn giải khoảng tin cậy cho trung bình hoặc tỷ lệ, đồng thời đánh giá ảnh hưởng của cỡ mẫu và mức tin cậy."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["xac-suat", "thong-ke", "uoc-luong", "khoang-tin-cay"]
objectives:
  - "Giải thích ý nghĩa của khoảng tin cậy và cách diễn giải đúng."
  - "Vận dụng công thức để xây dựng khoảng tin cậy cho trung bình hoặc tỷ lệ."
  - "So sánh ảnh hưởng của mức tin cậy và cỡ mẫu đến độ rộng khoảng."
  - "Nhận diện các giả định và giới hạn khi dùng khoảng tin cậy."
prerequisites:
  - "Phương sai chưa biết và kiểm định t"
assessment: true
---

# Ước lượng khoảng tin cậy
> [!SUMMARY] Tóm tắt nhanh
> Khoảng tin cậy dùng dữ liệu mẫu để tạo một khoảng ước lượng cho tham số tổng thể, kèm mức tin cậy của phương pháp. Bài này giúp bạn tính khoảng cho trung bình và tỷ lệ, rồi diễn giải mà không nhầm mức tin cậy với xác suất hậu nghiệm.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Trong thực tế, ta hiếm khi đo được toàn bộ tổng thể; một mẫu thường chỉ cho một ước lượng điểm như trung bình mẫu hoặc tỷ lệ mẫu. Ước lượng điểm gọn nhưng không thể hiện mức biến động do lấy mẫu. Khoảng tin cậy bổ sung thông tin đó bằng cách đưa ra một khoảng hợp lý theo một quy trình có độ bao phủ đã định. Đây là phần tiếp nối tự nhiên từ kiểm định t: cùng dùng phân phối lấy mẫu, nhưng hướng tới mô tả độ bất định của tham số.

## 2. Mục tiêu học tập
- [ ] Giải thích ý nghĩa của khoảng tin cậy và cách diễn giải đúng.
- [ ] Vận dụng công thức để xây dựng khoảng tin cậy cho trung bình hoặc tỷ lệ.
- [ ] So sánh ảnh hưởng của mức tin cậy và cỡ mẫu đến độ rộng khoảng.
- [ ] Nhận diện các giả định và giới hạn khi dùng khoảng tin cậy.

## 3. Kiến thức cần chuẩn bị
Ôn [Phương sai chưa biết và kiểm định t](./04-phuong-sai-chua-biet-va-kiem-dinh-t.md). Cần nhớ trung bình mẫu $\bar{x}$, độ lệch chuẩn mẫu $s$, sai số chuẩn và phân phối chuẩn. Sai số chuẩn mô tả độ dao động của một thống kê mẫu giữa các lần lấy mẫu; nó không phải độ lệch chuẩn của từng quan sát.

## 4. Thử đoán trước
1. Nếu giữ nguyên dữ liệu mà tăng mức tin cậy, khoảng thường rộng hơn hay hẹp hơn?
2. Nếu tăng cỡ mẫu lên gấp bốn, sai số chuẩn của trung bình thay đổi thế nào?
3. Câu “tham số có 95% xác suất nằm trong khoảng vừa tính” có luôn là diễn giải đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Từ ước lượng điểm đến khoảng
**Confidence interval** (khoảng tin cậy) là khoảng được tạo bởi một quy tắc lấy mẫu nhằm bao phủ tham số tổng thể trong một tỷ lệ xác định của các mẫu lặp lại. Dạng tổng quát là ước lượng điểm cộng trừ biên sai số:

$$\text{ước lượng} \pm \text{giá trị tới hạn}\times\text{sai số chuẩn}.$$

Giá trị tới hạn phụ thuộc mức tin cậy và phân phối lấy mẫu. Biên sai số là nửa độ rộng khoảng. Mức tin cậy phổ biến gồm 90%, 95% và 99%; lựa chọn cao hơn thường đòi hỏi khoảng rộng hơn nếu cỡ mẫu không đổi.

### 5.2. Khoảng cho trung bình
Khi độ lệch chuẩn tổng thể $\sigma$ đã biết và điều kiện mô hình phù hợp, khoảng cho trung bình tổng thể $\mu$ là

$$\bar{x}\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt{n}}.$$

Ở đây $n$ là cỡ mẫu, $\alpha=1-C$ với $C$ là mức tin cậy, và $z_{1-\alpha/2}$ là phân vị chuẩn. Trong ứng dụng, $\sigma$ thường chưa biết. Khi dữ liệu độc lập và điều kiện phân phối phù hợp, thay bằng $s$ và dùng phân phối t với $n-1$ bậc tự do:

$$\bar{x}\pm t_{1-\alpha/2,n-1}\frac{s}{\sqrt{n}}.$$

Đó là khoảng t một mẫu. Với mẫu nhỏ, cần đặc biệt chú ý dữ liệu không có ngoại lệ nghiêm trọng và phân phối tổng thể gần chuẩn; mẫu lớn thường giảm nhạy cảm nhờ định lý giới hạn trung tâm, nhưng không sửa được thiên lệch chọn mẫu.

### 5.3. Khoảng cho tỷ lệ
Với mẫu gồm $n$ quan sát nhị phân, nếu $x$ quan sát có đặc điểm cần quan tâm thì tỷ lệ mẫu là $\hat{p}=x/n$. Công thức xấp xỉ thường dùng là

$$\hat{p}\pm z_{1-\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}}.$$

Công thức Wald này cần xấp xỉ chuẩn đủ tốt; quy tắc thực hành là số thành công và số không thành công kỳ vọng đủ lớn (thường ít nhất 5). Khi mẫu nhỏ hoặc tỷ lệ gần 0 hay 1, nên dùng phương pháp khoảng phù hợp hơn như Wilson thay vì tin máy móc vào công thức trên.

### 5.4. Mức tin cậy, cỡ mẫu và độ rộng
| Thay đổi | Tác động thường thấy | Lý do |
|---|---|---|
| Tăng mức tin cậy | Khoảng rộng hơn | Giá trị tới hạn lớn hơn |
| Tăng cỡ mẫu | Khoảng hẹp hơn | Sai số chuẩn giảm, thường theo $1/\sqrt{n}$ |
| Tăng độ phân tán | Khoảng rộng hơn | Sai số chuẩn tăng |
| Dùng mẫu thiên lệch | Khoảng có thể sai vị trí | Công thức không loại bỏ sai lệch chọn mẫu |

```mermaid
flowchart LR
A["Chọn mẫu"] --> B["Tính thống kê"]
B --> C["Tính sai số chuẩn"]
C --> D["Chọn giá trị tới hạn"]
D --> E["Lập khoảng và diễn giải"]
```

### 5.5. Ý nghĩa của mức tin cậy
Mức 95% mô tả độ bao phủ dài hạn của quy trình: nếu lặp lại việc lấy mẫu và dựng khoảng theo cùng cách rất nhiều lần, khoảng 95% trong số đó sẽ chứa tham số cố định. Sau khi đã quan sát mẫu và tính một khoảng cụ thể, trong cách diễn giải tần suất cổ điển, tham số không còn ngẫu nhiên; khoảng đã tính hoặc chứa nó hoặc không. Vì vậy, không nên nói tham số cố định có 95% xác suất nằm trong khoảng cụ thể vừa thu được.

## 6. Giải thích chi tiết
Hãy hình dung tham số tổng thể là một giá trị cố định nhưng chưa biết, còn mẫu là thứ thay đổi giữa các lần khảo sát. Mỗi mẫu tạo ra một ước lượng và một khoảng khác nhau. Mức tin cậy nói về tỷ lệ các khoảng của quy trình có thể bắt trúng tham số qua nhiều lần lặp, chứ không chấm điểm xác suất cho tham số sau khi đã có dữ liệu.

> [!TIP] Đọc độ rộng
> Độ rộng toàn khoảng bằng hai lần biên sai số. Khi cần khoảng hẹp hơn, tăng cỡ mẫu thường có ích; chỉ tăng mức tin cậy sẽ làm khoảng rộng hơn.

> [!WARNING] Mẫu thiên lệch
> Khoảng hẹp không đảm bảo kết quả gần sự thật nếu cách tuyển mẫu loại trừ có hệ thống một nhóm người hoặc quan sát. Sai số lấy mẫu và sai lệch thu thập dữ liệu là hai vấn đề khác nhau.

> [!NOTE] Điều kiện mô hình
> Công thức t dựa trên các quan sát độc lập và mô hình phù hợp. Với dữ liệu phụ thuộc theo cụm hoặc chuỗi thời gian, dùng công thức độc lập thông thường có thể đánh giá sai độ bất định.

Nếu muốn giảm một nửa sai số chuẩn, cần tăng cỡ mẫu khoảng bốn lần, vì sai số chuẩn tỉ lệ nghịch với căn bậc hai của $n$. Đây là quan hệ xấp xỉ; với khoảng t, giá trị tới hạn cũng thay đổi nhẹ theo bậc tự do. Mức tin cậy và cỡ mẫu là lựa chọn thiết kế: nên chọn trước dựa trên độ chính xác cần thiết và nguồn lực, không nên nhìn kết quả rồi tùy tiện đổi mức tin cậy.

Khoảng tin cậy cũng không có nghĩa là 95% dữ liệu cá nhân nằm trong khoảng. Nó nói về tham số, chẳng hạn trung bình tổng thể hoặc tỷ lệ tổng thể. Phần lớn quan sát có thể phân tán rộng hơn nhiều so với khoảng cho trung bình.

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích lấy mẫu độc lập về thời gian xử lý đơn hàng, có $n=25$, trung bình mẫu $\bar{x}=12$ phút và độ lệch chuẩn mẫu $s=4$ phút. Ta muốn lập khoảng tin cậy 95% cho trung bình tổng thể. Giả sử dữ liệu đủ phù hợp với mô hình t và không có dấu hiệu lấy mẫu thiên lệch.

1. Vì $\sigma$ chưa biết và mẫu nhỏ, dùng khoảng t với $24$ bậc tự do.
2. Sai số chuẩn là $s/\sqrt{n}=4/5=0.8$ phút (tính tay).
3. Giá trị tới hạn t hai phía 95% với 24 bậc tự do xấp xỉ 2.064.
4. Biên sai số là $2.064\times0.8=1.6512$ phút (tính tay).
5. Khoảng là $12\pm1.6512$, tức xấp xỉ $[10.35,13.65]$ phút (tính tay).

Diễn giải: quy trình t hai phía 95% áp dụng lặp lại sẽ tạo ra các khoảng bao phủ trung bình tổng thể trong khoảng 95% lần. Với mẫu này, khoảng ước lượng là xấp xỉ 10.35 đến 13.65 phút. Không kết luận rằng 95% đơn hàng mất thời gian trong khoảng đó; đây là khoảng cho trung bình.

## 8. Thực hành
Giả sử khảo sát ngẫu nhiên 100 hộ gia đình, có 60 hộ sử dụng một dịch vụ. Hãy lập khoảng tin cậy xấp xỉ 95% cho tỷ lệ hộ sử dụng dịch vụ, dùng công thức chuẩn với $z=1.96$. Sau đó nêu một cách diễn giải đúng.

- [ ] Tính $\hat{p}$.
- [ ] Tính sai số chuẩn xấp xỉ.
- [ ] Tính hai đầu mút.
- [ ] Viết diễn giải về quy trình và tham số.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\hat{p}=60/100=0.60$. Sai số chuẩn là $\sqrt{0.6(0.4)/100}\approx0.049$. Biên sai số là $1.96\times0.049\approx0.096$. Khoảng xấp xỉ $[0.504,0.696]$ (tính tay). Diễn giải: quy trình tạo khoảng này có độ bao phủ dài hạn xấp xỉ 95% đối với tỷ lệ tổng thể, trong điều kiện lấy mẫu và xấp xỉ chuẩn phù hợp.

</details>

## 9. Những lỗi thường gặp
- **Nhầm mức tin cậy với xác suất hậu nghiệm** — mức tin cậy mô tả tỷ lệ bao phủ dài hạn của quy trình, không phải xác suất của tham số cố định sau khi đã thấy khoảng.
- **Nhầm khoảng cho trung bình với khoảng chứa dữ liệu cá nhân** — khoảng trung bình nói về $\mu$, không phải vị trí của đa số quan sát.
- **Nhầm tăng mức tin cậy sẽ làm khoảng hẹp** — giá trị tới hạn tăng nên khoảng thường rộng hơn.
- **Nhầm cỡ mẫu lớn sửa được mọi vấn đề** — mẫu lớn giảm sai số ngẫu nhiên nhưng không sửa thiên lệch hoặc dữ liệu phụ thuộc bị bỏ qua.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích khoảng tin cậy 95% bằng ý tưởng lặp lại việc lấy mẫu.
2. Hãy nêu điểm khác nhau giữa sai số chuẩn và độ lệch chuẩn quan sát.
3. Hãy giải thích vì sao tăng cỡ mẫu làm khoảng thường hẹp lại.
4. Hãy viết một câu diễn giải khoảng tin cậy cho trung bình mà không gán xác suất hậu nghiệm cho tham số.

## 11. Câu hỏi ôn tập

### Câu 1

Trong khoảng t cho trung bình khi phương sai tổng thể chưa biết, đại lượng nào thường thay thế $\sigma$?

A. Trung bình tổng thể $\mu$  
B. Độ lệch chuẩn mẫu $s$  
C. Cỡ mẫu $n$  
D. Tỷ lệ mẫu $\hat{p}$  

**Đáp án:** B. **Giải thích:** $s$ ước lượng độ lệch chuẩn tổng thể chưa biết; các đại lượng còn lại không đo độ phân tán theo cách đó.

### Câu 2

Khi giữ nguyên dữ liệu và tăng mức tin cậy từ 90% lên 99%, điều gì thường xảy ra?

A. Khoảng hẹp hơn do sai số chuẩn nhỏ đi.  
B. Khoảng không đổi vì dữ liệu không đổi.  
C. Khoảng rộng hơn do giá trị tới hạn tăng.  
D. Tham số tổng thể thay đổi theo mức tin cậy.  

**Đáp án:** C. **Giải thích:** Mức tin cậy cao hơn cần giá trị tới hạn lớn hơn, làm biên sai số và khoảng tăng.

### Câu 3

Diễn giải nào phù hợp với mức tin cậy 95% theo cách tiếp cận tần suất?

A. Trong các mẫu lặp lại, khoảng dựng theo quy trình sẽ chứa tham số khoảng 95% lần.  
B. 95% quan sát chắc chắn nằm giữa hai đầu mút của khoảng.  
C. Tham số thay đổi ngẫu nhiên để nằm trong khoảng với xác suất 95%.  
D. Mọi khoảng 95% đều có độ rộng giống nhau.  

**Đáp án:** A. **Giải thích:** Mức tin cậy là đặc tính bao phủ dài hạn của quy trình; nó không mô tả tỷ lệ dữ liệu cá nhân hay sự biến thiên của tham số cố định.

### Câu 4

Giả sử muốn giảm sai số chuẩn của trung bình xuống khoảng một nửa, còn các đặc điểm khác tương tự. Cỡ mẫu cần thay đổi thế nào?

A. Giảm còn một nửa.  
B. Tăng khoảng gấp đôi.  
C. Không cần đổi vì sai số chuẩn độc lập với cỡ mẫu.  
D. Tăng khoảng gấp bốn.  

**Đáp án:** D. **Giải thích:** Sai số chuẩn tỉ lệ với $1/\sqrt{n}$; muốn giảm một nửa thì cần tăng $n$ khoảng bốn lần.

### Câu 5

Với khoảng tin cậy cho tỷ lệ, điều kiện nào hỗ trợ xấp xỉ chuẩn thông thường? (chọn nhiều)

A. Số thành công kỳ vọng đủ lớn.  
B. Số không thành công kỳ vọng đủ lớn.  
C. Tỷ lệ mẫu nhất thiết bằng 0.5.  
D. Mẫu phải bao gồm toàn bộ tổng thể.  

**Đáp án:** A, B. **Giải thích:** Xấp xỉ chuẩn cần đủ thành công và không thành công; tỷ lệ không cần bằng 0.5, và lấy mẫu toàn bộ không phải điều kiện của công thức mẫu.

### Câu 6

Đúng hay sai: Một khoảng tin cậy hẹp chứng minh rằng mẫu không có thiên lệch chọn mẫu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Độ hẹp phản ánh độ bất định lấy mẫu theo mô hình, không loại trừ sai lệch hệ thống trong cách thu thập.

### Câu 7

Giả sử nhóm nghiên cứu báo cáo khoảng tin cậy 95% cho trung bình tổng thể. Vì sao không nên diễn giải rằng “trung bình cố định có 95% xác suất nằm trong khoảng vừa tính”?

**Đáp án:** Theo diễn giải tần suất, tham số tổng thể là cố định còn khoảng thay đổi giữa các mẫu. Mức 95% nói rằng quy trình tạo khoảng bao phủ tham số trong khoảng 95% lần lặp, không phải xác suất hậu nghiệm của tham số trong một khoảng đã quan sát.

## 12. Tóm tắt kiến thức
- Khoảng tin cậy kết hợp ước lượng điểm, giá trị tới hạn và sai số chuẩn.
- Dùng khoảng t cho trung bình khi độ lệch chuẩn tổng thể chưa biết và giả định phù hợp.
- Khoảng tỷ lệ dựa trên $\hat{p}$ và xấp xỉ chuẩn cần số thành công, không thành công đủ lớn.
- Tăng mức tin cậy làm khoảng rộng hơn; tăng cỡ mẫu thường làm sai số chuẩn nhỏ hơn.
- Mức tin cậy là độ bao phủ dài hạn của quy trình, không phải xác suất hậu nghiệm của tham số cố định.
- Mẫu thiên lệch và phụ thuộc có thể làm kết luận sai dù khoảng tính ra hẹp.

## 13. Tài liệu tham khảo
- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- *All of Statistics* — Larry Wasserman
- Khoảng tin cậy tần suất và ước lượng tỷ lệ Wilson

## 14. Bài học tiếp theo
Học tiếp [Ôn tập: Suy luận và kiểm định](./06-on-tap-suy-luan-va-kiem-dinh.md) để kết nối ước lượng khoảng với kiểm định giả thuyết và củng cố cách chọn phương pháp suy luận.
