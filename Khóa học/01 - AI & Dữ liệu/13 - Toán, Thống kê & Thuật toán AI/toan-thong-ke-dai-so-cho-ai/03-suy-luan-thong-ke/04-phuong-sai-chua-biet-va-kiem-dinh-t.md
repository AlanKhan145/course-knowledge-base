---
id: "mathai--14"
title: "Phương sai chưa biết và kiểm định t"
description: "Giải thích vì sao dùng phân phối t khi phương sai tổng thể chưa biết và vận dụng kiểm định t một mẫu để đánh giá trung bình."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["xac-suat", "thong-ke", "kiem-dinh-t", "suy-luan"]
objectives:
  - "Giải thích vai trò của độ lệch chuẩn mẫu và phân phối t khi phương sai tổng thể chưa biết."
  - "So sánh kiểm định t với kiểm định Z theo thông tin về độ lệch chuẩn tổng thể."
  - "Liệt kê các giả định và giới hạn cơ bản của kiểm định t một mẫu."
  - "Vận dụng thống kê t, bậc tự do và quy tắc quyết định để kết luận kiểm định."
prerequisites:
  - "Quy trình kiểm định, miền bác bỏ và kiểm định Z"
assessment: true
---

# Phương sai chưa biết và kiểm định t
> [!SUMMARY] Tóm tắt nhanh
> Khi độ lệch chuẩn của tổng thể chưa biết, ta thay bằng độ lệch chuẩn mẫu và dùng phân phối t để phản ánh thêm bất định do ước lượng. Bài này chỉ cách lập thống kê t, chọn bậc tự do và diễn giải quyết định kiểm định.

## 1. Tổng quan
Ở bài [Quy trình kiểm định, miền bác bỏ và kiểm định Z](./03-quy-trinh-kiem-dinh-mien-bac-bo-va-kiem-dinh-z.md), ta đã chuẩn hóa trung bình mẫu bằng độ lệch chuẩn tổng thể đã biết. Trong thực tế, độ lệch chuẩn tổng thể thường chưa được cung cấp; dữ liệu mẫu phải giúp ta ước lượng cả trung tâm lẫn độ phân tán. Việc thay độ lệch chuẩn tổng thể bằng độ lệch chuẩn mẫu làm tăng bất định, nên phân phối chuẩn chuẩn hóa Z không còn là lựa chọn chính xác trong mẫu nhỏ. Kiểm định t xử lý tình huống đó và là một công cụ nền tảng của suy luận thống kê.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của độ lệch chuẩn mẫu và phân phối t khi phương sai tổng thể chưa biết.
- [ ] So sánh kiểm định t với kiểm định Z theo thông tin về độ lệch chuẩn tổng thể.
- [ ] Liệt kê các giả định và giới hạn cơ bản của kiểm định t một mẫu.
- [ ] Vận dụng thống kê t, bậc tự do và quy tắc quyết định để kết luận kiểm định.

## 3. Kiến thức cần chuẩn bị
Bạn nên nắm quy trình kiểm định, giả thuyết không $H_0$, đối thuyết $H_1$, mức ý nghĩa và thống kê Z trong [Quy trình kiểm định, miền bác bỏ và kiểm định Z](./03-quy-trinh-kiem-dinh-mien-bac-bo-va-kiem-dinh-z.md). Hai khái niệm cần nhớ: trung bình mẫu là $\bar{x}$; sai số chuẩn mô tả độ biến động của trung bình mẫu qua các lần lấy mẫu. Độ lệch chuẩn tổng thể thường ký hiệu $sigma$, còn độ lệch chuẩn mẫu ký hiệu $s$.

## 4. Thử đoán trước
1. Nếu ta không biết $sigma$ mà chỉ có một mẫu, đại lượng nào có thể thay nó trong mẫu số?
2. Vì sao dùng phân phối có đuôi dày hơn có thể thận trọng hơn khi mẫu nhỏ?
3. Nếu thống kê kiểm định rơi vào miền bác bỏ, ta kết luận gì về $H_0$?

## 5. Kiến thức cốt lõi

### 5.1. Từ Z đến t
Với kiểm định trung bình một mẫu và độ lệch chuẩn tổng thể đã biết, thống kê Z có dạng $(\bar{x}-\mu_0)/(\sigma/\sqrt{n})$. Khi $σ$ chưa biết, ta ước lượng bằng $s$ và dùng thống kê t:

$$t = \frac{\bar{x}-\mu_0}{s/\sqrt{n}}$$

Trong đó $μ_0$ là trung bình được nêu trong $H_0$, $n$ là cỡ mẫu, còn $s/\sqrt{n}$ là sai số chuẩn ước lượng. Tử số đo khoảng cách giữa trung bình quan sát và giá trị giả thuyết; mẫu số đo khoảng cách đó theo đơn vị sai số chuẩn.

### 5.2. Phân phối t và bậc tự do
**Phân phối t** (Student) là họ phân phối đối xứng quanh 0, có đuôi dày hơn phân phối chuẩn khi số bậc tự do thấp. Với kiểm định t một mẫu, bậc tự do là $df=n-1$. Khi $df$ tăng, phân phối t tiến gần phân phối chuẩn. Đuôi dày hơn thể hiện sự bất định thêm vì $s$ cũng được ước lượng từ dữ liệu.

### 5.3. Quy trình ra quyết định
**Kiểm định t một mẫu** dùng để kiểm tra giả thuyết về trung bình tổng thể khi phương sai tổng thể chưa biết. Ta chọn dạng đối thuyết (hai phía, phía trái hoặc phía phải), mức ý nghĩa $α$, rồi tính $t$ và tra phân phối t với $df=n-1$. Có thể so sánh với giá trị tới hạn hoặc dùng p-value. Nếu thống kê nằm trong miền bác bỏ (tương đương p-value không lớn hơn $α$), bác bỏ $H_0$; nếu không, chưa đủ bằng chứng để bác bỏ $H_0$.

```mermaid
flowchart TD
A["Đặt H0 và H1"] --> B["Chọn mức ý nghĩa và phía kiểm định"]
B --> C["Tính t và df bằng n trừ 1"]
C --> D["So sánh với miền bác bỏ hoặc p-value"]
D --> E["Bác bỏ hoặc chưa đủ bằng chứng bác bỏ H0"]
```

### 5.4. So sánh Z và t
| Tình huống | Thống kê | Phân phối tham chiếu | Ghi chú |
|---|---|---|---|
| $σ$ đã biết | $Z=(\bar{x}-\mu_0)/(\sigma/\sqrt{n})$ | Chuẩn tắc | Sai số chuẩn dùng $σ$ |
| $σ$ chưa biết | $t=(\bar{x}-\mu_0)/(s/\sqrt{n})$ | t với $n-1$ bậc tự do | Phù hợp khi ước lượng độ phân tán từ mẫu |

## 6. Giải thích chi tiết
Nếu mẫu được lấy độc lập từ tổng thể chuẩn, thống kê t có phân phối t chính xác dưới $H_0$. Với mẫu lớn, kiểm định t thường vẫn hữu ích khi dữ liệu không quá lệch và không có ngoại lệ chi phối, nhờ tính ổn định của trung bình mẫu. Tuy nhiên, mẫu lớn không tự sửa được mọi vấn đề: dữ liệu phụ thuộc, lấy mẫu thiên lệch hoặc ngoại lệ cực đoan vẫn có thể làm kết luận sai lệch.

> [!TIP] Đọc mẫu số
> $s/\sqrt{n}$ là ước lượng độ dao động của trung bình mẫu, không phải độ lệch chuẩn của từng quan sát. Khi $n$ tăng, sai số chuẩn thường giảm nếu độ phân tán dữ liệu tương tự.

> [!WARNING] Không chứng minh H0
> Không bác bỏ $H_0$ không có nghĩa là đã chứng minh $H_0$ đúng. Kết quả chỉ nói rằng mẫu chưa cung cấp đủ bằng chứng chống lại giả thuyết ở mức ý nghĩa đã chọn.

> [!NOTE] Lực kiểm định
> Mức ý nghĩa $α$ là xác suất sai lầm loại I theo quy tắc kiểm định. Lực kiểm định là $1-\beta$, với $β$ là xác suất sai lầm loại II trong một tình huống đối thuyết cụ thể. Các khái niệm này giúp hiểu cái giá của quyết định, nhưng không thay đổi công thức thống kê t.

Một quy trình kiểm định đầy đủ gồm thành lập cặp $H_0,H_1$ và chọn thống kê phù hợp; trong bài này, thống kê t gắn với trung bình mẫu khi $σ$ chưa biết. Tiếp đó phải chọn trước mức ý nghĩa và hướng kiểm định, rồi mới quan sát kết quả. Không nên chọn một phía sau khi đã nhìn thấy dữ liệu chỉ để làm p-value nhỏ hơn.

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích muốn kiểm tra thời gian xử lý trung bình của một quy trình có bằng $\mu_0$ phút hay không. Họ lấy mẫu ngẫu nhiên gồm $n=10$ lần xử lý, đo được trung bình $\bar{x}=52$ phút và độ lệch chuẩn mẫu $s=4$ phút. Các số này là dữ liệu giả định của ví dụ, không phải số liệu thực nghiệm. Kiểm tra hai phía ở mức ý nghĩa $0.05$; giả sử thời gian độc lập và tổng thể gần chuẩn.

1. Đặt $H_0:\mu=\mu_0=50$ và $H_1:\mu\ne50$. Hai phía phù hợp vì câu hỏi là có khác hay không.
2. Phương sai tổng thể chưa biết, nên dùng t. Sai số chuẩn là $4/\sqrt{10}\approx1.265$ phút (tính tay).
3. Thống kê là $t=(52-50)/(4/\sqrt{10})\approx1.58$ (tính tay); bậc tự do $df=10-1=9$.
4. Với kiểm định hai phía, giá trị tới hạn ở mức $0.05$ và $df=9$ xấp xỉ $2.262$. Vì $|1.58|<2.262$, chưa bác bỏ $H_0$.

Kết luận: mẫu này chưa cho đủ bằng chứng ở mức ý nghĩa đã chọn để nói trung bình khác 50 phút. Điều đó không chứng minh thời gian trung bình đúng bằng 50 phút; mẫu nhỏ có thể chưa đủ lực phát hiện khác biệt.

## 8. Thực hành
Giả sử đo độ dài của một loại chi tiết trong mẫu ngẫu nhiên gồm $n=16$ chi tiết. Trung bình mẫu là $\bar{x}=21$ mm và độ lệch chuẩn mẫu là $s=4$ mm. Kiểm tra hai phía giả thuyết trung bình tổng thể bằng 20 mm, với mức ý nghĩa $0.05$. Giả định các phép đo độc lập và tổng thể chuẩn.

- [ ] Viết $H_0$ và $H_1$.
- [ ] Tính sai số chuẩn và thống kê t.
- [ ] Xác định bậc tự do.
- [ ] Dùng giá trị tới hạn hai phía xấp xỉ $2.131$ để đưa ra kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$H_0:\mu=20$, $H_1:\mu\ne20$. Sai số chuẩn $s/\sqrt{n}=4/4=1$ mm nên $t=(21-20)/1=1$ và $df=15$. Do $|1|<2.131$, chưa bác bỏ $H_0$ ở mức ý nghĩa $0.05$. Mẫu chưa đủ bằng chứng cho thấy trung bình khác 20 mm.

</details>

## 9. Những lỗi thường gặp
- **Nhầm $s$ với sai số chuẩn** — $s$ đo độ phân tán của quan sát; sai số chuẩn của trung bình là $s/\sqrt{n}$.
- **Nhầm t với Z** — khi $σ$ chưa biết và được thay bằng $s$, dùng t với bậc tự do thích hợp.
- **Nhầm chưa bác bỏ với chấp nhận chắc chắn** — kết quả không bác bỏ chỉ cho thấy bằng chứng hiện có chưa đủ.
- **Nhầm ý nghĩa thống kê với ý nghĩa thực tiễn** — một kết quả vượt ngưỡng thống kê chưa tự cho biết mức khác biệt có quan trọng trong ứng dụng hay không.

## 10. Giải thích bằng lời của bạn
1. Vì sao việc thay $σ$ bằng $s$ làm nảy sinh thêm bất định?
2. Phân phối t khác phân phối chuẩn tắc ra sao khi bậc tự do thấp?
3. Bậc tự do $n-1$ đại diện cho điều gì trong kiểm định t một mẫu?
4. Hãy diễn đạt bằng lời kết luận “chưa bác bỏ $H_0$” mà không khẳng định $H_0$ chắc chắn đúng.

## 11. Câu hỏi ôn tập

### Câu 1
Khi kiểm định trung bình một mẫu và phương sai tổng thể chưa biết, thống kê phù hợp là gì?

A. $t=(\bar{x}-\mu_0)/(s/\sqrt{n})$  
B. $Z=(\bar{x}-\mu_0)/s$  
C. $t=(\bar{x}-\mu_0)/(s/n)$  
D. $Z=(\bar{x}-\mu_0)/(\sigma\sqrt{n})$  

**Đáp án:** A. **Giải thích:** Sai số chuẩn ước lượng là $s/\sqrt{n}$ và tham chiếu phân phối t; B và C chuẩn hóa sai, D cần $σ$ và cũng sai công thức.

### Câu 2
Trong kiểm định t một mẫu, bậc tự do thường là bao nhiêu?

A. $n$  
B. $n-1$  
C. $n+1$  
D. $\sqrt{n}$  

**Đáp án:** B. **Giải thích:** Ước lượng trung bình mẫu làm mất một bậc tự do, nên $df=n-1$.

### Câu 3
Khi bậc tự do tăng, phân phối t có xu hướng nào?

A. Trở nên lệch hẳn sang phải  
B. Mất tính đối xứng quanh 0  
C. Tiến gần phân phối chuẩn tắc  
D. Có đuôi dày lên không giới hạn  

**Đáp án:** C. **Giải thích:** Với bậc tự do lớn, phần bất định do ước lượng độ lệch chuẩn giảm và t tiến gần chuẩn tắc.

### Câu 4
Chọn các nhận định đúng (chọn nhiều).

A. Mẫu nhỏ thường đòi hỏi chú ý hơn đến giả định về dạng phân phối.  
B. Không bác bỏ $H_0$ chứng minh giả thuyết ấy đúng.  
C. Dữ liệu phụ thuộc có thể làm suy yếu kết luận từ kiểm định t một mẫu.  
D. $s$ là sai số chuẩn của trung bình mẫu.  

**Đáp án:** A, C. **Giải thích:** Mẫu nhỏ nhạy với lệch và ngoại lệ, còn phụ thuộc vi phạm giả định lấy mẫu độc lập. Không bác bỏ không chứng minh $H_0$; $s$ là độ lệch chuẩn mẫu, sai số chuẩn là $s/\sqrt{n}$.

### Câu 5
Đúng hay sai: Nếu p-value lớn hơn mức ý nghĩa, ta chưa có đủ bằng chứng để bác bỏ giả thuyết không theo quy tắc đã chọn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi p-value lớn hơn mức ý nghĩa, kết quả không nằm trong miền bác bỏ tương ứng; điều này không chứng minh $H_0$ đúng.

### Câu 6
Giả sử một mẫu độc lập có $n=25$, $\bar{x}=12$, $s=5$ và giá trị giả thuyết $μ_0=10$. Thống kê t và bậc tự do là gì?

A. $t=2$, $df=24$  
B. $t=10$, $df=25$  
C. $t=1$, $df=24$  
D. $t=2$, $df=25$  

**Đáp án:** A. **Giải thích:** Sai số chuẩn là $5/\sqrt{25}=1$, do đó $t=(12-10)/1=2$; bậc tự do là $25-1=24$.

### Câu 7
Vì sao kiểm định t thường phù hợp hơn kiểm định Z khi độ lệch chuẩn tổng thể chưa biết?

**Đáp án:** Vì thống kê t dùng độ lệch chuẩn mẫu để ước lượng độ lệch chuẩn tổng thể và phân phối t phản ánh thêm bất định do ước lượng đó. Khi cỡ mẫu tăng, phân phối t tiến gần phân phối chuẩn tắc.

## 12. Tóm tắt kiến thức
- Khi độ lệch chuẩn tổng thể chưa biết, kiểm định trung bình một mẫu thường dùng thống kê $t=(\bar{x}-\mu_0)/(s/\sqrt{n})$.
- Phân phối t đối xứng, có đuôi dày hơn chuẩn tắc ở bậc tự do thấp và tiến gần chuẩn khi bậc tự do tăng.
- Với một mẫu, bậc tự do là $n-1$.
- Kiểm định cần giả định lấy mẫu độc lập; mẫu nhỏ cần đặc biệt chú ý tính gần chuẩn và ngoại lệ.
- Chưa bác bỏ $H_0$ nghĩa là chưa đủ bằng chứng chống lại nó theo quy tắc đã chọn, không phải chứng minh nó đúng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Phân phối Student t và kiểm định t một mẫu.

## 14. Bài học tiếp theo
Học [Ước lượng khoảng tin cậy](./05-uoc-luong-khoang-tin-cay.md) để dùng cùng tư duy suy luận trong việc biểu diễn một khoảng giá trị hợp lý cho tham số tổng thể.
