---
id: "mathai--25"
title: "Kiểm định trung bình với phương sai đã biết hoặc chưa biết"
description: "Bạn sẽ chọn và thực hiện kiểm định Z hoặc t cho trung bình, rồi diễn giải p-value và kết luận đúng giới hạn."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "kiểm-định", "trung-bình"]
objectives:
  - "Giải thích giả thuyết, mức ý nghĩa và p-value trong kiểm định trung bình."
  - "So sánh điều kiện dùng kiểm định Z và kiểm định t một mẫu."
  - "Vận dụng thống kê kiểm định để đưa ra kết luận có điều kiện."
  - "Nhận diện các giới hạn và lỗi diễn giải thường gặp."
prerequisites:
  - "Ôn tập: Bài toán xác suất và thống kê"
assessment: true
---

# Kiểm định trung bình với phương sai đã biết hoặc chưa biết

> [!SUMMARY] Tóm tắt nhanh
> Bài học giúp chọn kiểm định Z hay t để đánh giá một trung bình tổng thể từ mẫu. Việc chọn đúng phân phối và diễn giải kết quả thận trọng giúp tránh kết luận quá mức từ dữ liệu.

## 1. Tổng quan

Trong khoa học dữ liệu, ta thường muốn biết trung bình của một đại lượng có bằng một giá trị chuẩn hay không: chẳng hạn thời gian xử lý trung bình có đạt mục tiêu hay không. Ta không quan sát toàn bộ tổng thể, nên dùng một mẫu và lượng hóa mức độ bất thường của kết quả nếu giả thuyết ban đầu đúng. Bài này nối các khái niệm suy luận thống kê với thao tác kiểm định cụ thể. Trọng tâm là kiểm định một trung bình, không phải so sánh hai nhóm; nội dung so sánh hai nhóm sẽ có ở bài tiếp theo.

## 2. Mục tiêu học tập

- [ ] Giải thích giả thuyết, mức ý nghĩa và p-value trong kiểm định trung bình.
- [ ] So sánh điều kiện dùng kiểm định Z và kiểm định t một mẫu.
- [ ] Vận dụng thống kê kiểm định để đưa ra kết luận có điều kiện.
- [ ] Nhận diện các giới hạn và lỗi diễn giải thường gặp.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Ôn tập: Bài toán xác suất và thống kê](../05-thuc-hanh-phan-phoi-va-lien-he/04-on-tap-bai-toan-xac-suat-va-thong-ke.md). Hai ý cần nhớ: trung bình mẫu $\bar{x}$ ước lượng trung bình tổng thể $\mu$; sai số chuẩn mô tả độ dao động của ước lượng giữa các mẫu. Khi độ lệch chuẩn tổng thể $\sigma$ đã biết, sai số chuẩn của trung bình là $\sigma/\sqrt{n}$; nếu chưa biết, ta thường thay bằng độ lệch chuẩn mẫu $s$.

## 4. Thử đoán trước

1. Nếu độ lệch chuẩn tổng thể chưa biết, vì sao dùng $s$ khiến ta phải tính thêm bất định?
2. p-value nhỏ có chứng minh giả thuyết đối đúng không?
3. Với cùng dữ liệu và mức ý nghĩa, kết quả “không bác bỏ” có đồng nghĩa hai giá trị bằng nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Đặt câu hỏi thành giả thuyết

Gọi $\mu$ là trung bình tổng thể. **Null hypothesis** (giả thuyết không, $H_0$) thường biểu diễn trạng thái chuẩn hoặc không có thay đổi, ví dụ $H_0:\mu=\mu_0$. **Alternative hypothesis** (đối thuyết, $H_1$) là điều ta tìm bằng chứng để ủng hộ. Nếu chỉ quan tâm trung bình khác chuẩn, $H_1:\mu\ne\mu_0$ là kiểm định hai phía. Nếu câu hỏi chỉ là tăng, dùng $H_1:\mu>\mu_0$; nếu chỉ giảm, dùng $H_1:\mu<\mu_0$. Hướng kiểm định phải xác định trước khi xem kết quả.

### 5.2. Chọn Z hay t

**Z-test** (kiểm định Z) dùng độ lệch chuẩn tổng thể đã biết và thống kê chuẩn hóa $Z=(\bar{x}-\mu_0)/(\sigma/\sqrt{n})$. **One-sample t-test** (kiểm định t một mẫu) dùng khi $\sigma$ chưa biết, thay nó bằng $s$: $t=(\bar{x}-\mu_0)/(s/\sqrt{n})$. Khi đó thống kê tuân theo phân phối t với $n-1$ bậc tự do nếu giả định mẫu độc lập từ tổng thể chuẩn; với mẫu lớn, phương pháp thường bền hơn trước sai lệch vừa phải nhờ xấp xỉ chuẩn, nhưng ngoại lệ mạnh vẫn đáng ngại.

| Tình huống | Thống kê | Phân phối tham chiếu | Ghi nhớ |
|---|---|---|---|
| Biết $\sigma$ | $(\bar{x}-\mu_0)/(\sigma/\sqrt n)$ | Chuẩn tắc Z | Dùng $\sigma$ tổng thể |
| Không biết $\sigma$ | $(\bar{x}-\mu_0)/(s/\sqrt n)$ | t với $n-1$ bậc tự do | Ước lượng độ lệch chuẩn từ mẫu |

### 5.3. Quy trình suy luận

**Significance level** (mức ý nghĩa, $\alpha$) là ngưỡng sai lầm loại I ta chấp nhận khi thiết kế kiểm định. Tính thống kê kiểm định rồi tìm **p-value** (giá trị p): xác suất, giả sử $H_0$ đúng, quan sát kết quả ít nhất cực đoan như dữ liệu theo hướng đã chọn. Bác bỏ $H_0$ khi p-value không vượt quá $\alpha$; nếu lớn hơn, kết luận là chưa đủ bằng chứng để bác bỏ. p-value không phải xác suất $H_0$ đúng.

```mermaid
flowchart LR
A["Xác định câu hỏi và H₁"] --> B["Chọn Z hoặc t"]
B --> C["Tính thống kê"]
C --> D["Tìm p-value"]
D --> E["So với α và diễn giải"]
```

### 5.4. Điều kiện và ý nghĩa

Mẫu cần được thu thập hợp lý, các quan sát độc lập và đại lượng định lượng. Với mẫu nhỏ, phân phối tổng thể gần chuẩn và không có ngoại lệ nghiêm trọng là điều kiện quan trọng cho kiểm định t. Kiểm định đánh giá bằng chứng về trung bình, không xác nhận nguyên nhân, cũng không cho biết mức khác biệt có ý nghĩa thực tế hay không.

## 6. Giải thích chi tiết

Khi $H_0$ đúng, $\bar{x}$ vẫn dao động do lấy mẫu. Ta đo khoảng cách giữa trung bình mẫu và giá trị giả định bằng đơn vị sai số chuẩn. Trị tuyệt đối càng lớn thì kết quả càng khó gặp nếu $H_0$ đúng. Kiểm định hai phía tính cả hai đuôi phân phối; kiểm định một phía chỉ xét đuôi theo hướng đã định.

> [!TIP] Chọn hướng trước
> Hãy viết câu hỏi bằng lời trước khi tính. “Có thay đổi không?” dẫn tới hai phía; “có tăng không?” dẫn tới phía phải nếu hướng tăng đã được xác định trước.

> [!WARNING] Không chứng minh bằng p
> p-value lớn không chứng minh trung bình bằng $\mu_0$. Có thể mẫu chưa đủ thông tin để phát hiện khác biệt. Muốn đánh giá độ lớn và độ chính xác, hãy xem thêm khoảng tin cậy và bối cảnh ứng dụng.

> [!NOTE] Giới hạn trích đoạn
> Các bài tập được trích kèm chủ yếu nói về xác suất, biến ngẫu nhiên và phân phối thông dụng; chúng không cung cấp ví dụ kiểm định trung bình hoặc dữ kiện để tính p-value. Vì vậy bài này dùng kiến thức chuẩn về kiểm định một mẫu và không gán các bài tập xác suất đó thành kết quả kiểm định.

Với mẫu nhỏ, một ngoại lệ có thể kéo trung bình và $s$ lên đáng kể. Cũng cần phân biệt ý nghĩa thống kê với ý nghĩa thực tiễn: sai khác rất nhỏ có thể cho p-value thấp khi dữ liệu đủ chính xác, nhưng không nhất thiết đáng hành động. Khi báo cáo, nêu giả thuyết, loại kiểm định, thống kê hoặc p-value, mức ý nghĩa và kết luận theo ngữ cảnh.

## 7. Ví dụ minh họa

Giả sử một quy trình có thời gian xử lý trung bình chuẩn $\mu_0=50$ giây. Lấy mẫu độc lập gồm $n=25$ lượt, được $\bar{x}=53$ giây và $s=10$ giây. Độ lệch chuẩn tổng thể không biết; kiểm tra ở mức $\alpha=0.05$ xem trung bình có khác 50 giây không.

1. Đặt $H_0:\mu=50$, $H_1:\mu\ne50$. Đây là hai phía vì câu hỏi không chỉ định hướng.
2. Dùng kiểm định t một mẫu; bậc tự do $25-1=24$.
3. Sai số chuẩn tính tay là $10/\sqrt{25}=2$ giây; thống kê $t=(53-50)/2=1.5$.
4. Với 24 bậc tự do và kiểm định hai phía, p-value xấp xỉ 0.147. Vì lớn hơn 0.05, chưa đủ bằng chứng bác bỏ $H_0$.

Kết luận này không khẳng định thời gian trung bình đúng bằng 50 giây. Nó chỉ nói mẫu chưa cho bằng chứng đủ mạnh về khác biệt theo ngưỡng đã đặt.

## 8. Thực hành

Giả sử cảm biến có mức trung bình chuẩn 100 đơn vị. Một mẫu độc lập gồm 16 phép đo có trung bình 104 và độ lệch chuẩn mẫu 8; giả sử phân phối tổng thể gần chuẩn. Ở mức ý nghĩa 0.05, kiểm tra xem trung bình có lớn hơn 100 không.

- [ ] Viết $H_0$ và $H_1$.
- [ ] Chọn kiểm định Z hay t và nêu bậc tự do nếu cần.
- [ ] Tính sai số chuẩn và thống kê kiểm định.
- [ ] Kết luận bằng lời, không khẳng định $H_0$ đã được chứng minh.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$H_0:\mu=100$, $H_1:\mu>100$. Chưa biết $\sigma$ nên dùng t một mẫu, $df=15$. Sai số chuẩn tính tay $8/\sqrt{16}=2$; $t=(104-100)/2=2$. p-value một phía xấp xỉ 0.032. Vì nhỏ hơn 0.05, bác bỏ $H_0$; dữ liệu ủng hộ trung bình lớn hơn 100 dưới các giả định đã nêu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm không bác bỏ với chấp nhận chắc chắn** — kết quả chỉ cho biết bằng chứng chưa đủ để bác bỏ.
- **Nhầm p-value với xác suất giả thuyết không đúng** — p-value được tính khi giả sử $H_0$ đúng.
- **Nhầm Z với t** — quyết định dựa chủ yếu vào việc biết hay chưa biết $\sigma$, không chỉ dựa vào cỡ mẫu.
- **Nhầm có ý nghĩa thống kê với quan trọng thực tế** — cần xét độ lớn chênh lệch và hậu quả ứng dụng.

## 10. Giải thích bằng lời của bạn

1. Vì sao thay $\sigma$ bằng $s$ làm ta dùng phân phối t?
2. Em sẽ chọn kiểm định một phía hay hai phía trong một câu hỏi cụ thể nào?
3. p-value cho biết điều gì khi $H_0$ được giả sử đúng?
4. Vì sao “chưa đủ bằng chứng” không đồng nghĩa “hai trung bình bằng nhau”?

## 11. Câu hỏi ôn tập

### Câu 1

Khi độ lệch chuẩn tổng thể đã biết, kiểm định nào thường phù hợp để kiểm tra một trung bình?

A. Kiểm định Z một mẫu  
B. Kiểm định t ghép cặp  
C. Kiểm định chi bình phương  
D. Hồi quy logistic  

**Đáp án:** A. **Giải thích:** Z dùng $\sigma$ tổng thể đã biết; các lựa chọn còn lại không phải kiểm định một trung bình theo điều kiện này.

### Câu 2

Khi $\sigma$ chưa biết và mẫu độc lập đến từ tổng thể gần chuẩn, công thức nào phù hợp?

A. $(\bar{x}-\mu_0)/n$  
B. $(\bar{x}-\mu_0)/(s/\sqrt n)$  
C. $(\bar{x}-\mu_0)/s^2$  
D. $(\bar{x}-\mu_0)/(\sigma n)$  

**Đáp án:** B. **Giải thích:** Sai số chuẩn ước lượng là $s/\sqrt n$; công thức đó tạo thống kê t.

### Câu 3

Một kiểm định hai phía có p-value lớn hơn $\alpha$. Kết luận phù hợp nhất là gì?

A. $H_0$ chắc chắn đúng  
B. $H_1$ đã được chứng minh  
C. Chưa đủ bằng chứng để bác bỏ $H_0$  
D. Mẫu chắc chắn bị lấy sai  

**Đáp án:** C. **Giải thích:** So sánh này dẫn tới chưa bác bỏ $H_0$, không chứng minh giả thuyết nào.

### Câu 4

Trong kiểm định t một mẫu, bậc tự do thường là bao nhiêu?

A. $n+1$  
B. $2n$  
C. $n$  
D. $n-1$  

**Đáp án:** D. **Giải thích:** Ước lượng trung bình từ mẫu làm mất một bậc tự do.

### Câu 5

Chọn các phát biểu đúng về kiểm định trung bình (chọn nhiều).

A. Hướng kiểm định nên xác định trước khi xem dữ liệu.  
B. p-value là xác suất $H_0$ đúng.  
C. Mẫu độc lập là một giả định quan trọng.  
D. Ý nghĩa thống kê luôn đồng nghĩa với giá trị thực tiễn lớn.  

**Đáp án:** A, C. **Giải thích:** Hướng cần định trước và tính độc lập thường cần thiết; p-value không phải xác suất giả thuyết, còn ý nghĩa thực tế cần đánh giá riêng.

### Câu 6

Đúng hay sai: nếu p-value lớn hơn mức ý nghĩa thì dữ liệu chứng minh trung bình tổng thể bằng giá trị giả định.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không bác bỏ chỉ biểu thị bằng chứng chưa đủ, không chứng minh đẳng thức.

### Câu 7

Nêu ngắn gọn cách chọn kiểm định khi kiểm tra một trung bình tổng thể.

**Đáp án:** Nếu độ lệch chuẩn tổng thể đã biết, dùng kiểm định Z. Nếu chưa biết và ước lượng bằng độ lệch chuẩn mẫu, dùng kiểm định t với $n-1$ bậc tự do, đồng thời kiểm tra các giả định về mẫu và phân phối.

## 12. Tóm tắt kiến thức

- Viết $H_0$, $H_1$ và chọn hướng kiểm định trước khi xem kết quả.
- Dùng Z khi biết độ lệch chuẩn tổng thể; dùng t khi phải ước lượng nó bằng $s$.
- p-value đo mức độ cực đoan của dữ liệu trong giả định $H_0$ đúng.
- p-value không vượt mức ý nghĩa thì chưa đủ bằng chứng bác bỏ $H_0$.
- Xem xét độc lập, dạng phân phối, ngoại lệ và ý nghĩa thực tiễn khi diễn giải.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Kiểm định giả thuyết một mẫu
- Phân phối chuẩn và phân phối Student t

## 14. Bài học tiếp theo

Học [Kiểm định tỷ lệ và so sánh hai nhóm](./02-kiem-dinh-ty-le-va-so-sanh-hai-nhom.md) để mở rộng suy luận từ một trung bình sang tỷ lệ và khác biệt giữa các nhóm.
