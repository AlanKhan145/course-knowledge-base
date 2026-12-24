---
id: "toan-hoc-may--28"
title: "Thực hành xác suất có điều kiện và mô phỏng"
description: "Lập bảng biến cố, cập nhật xác suất bằng Bayes và dùng mô phỏng để ước lượng, kiểm tra kỳ vọng, phương sai cùng độ bất định."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["xac-suat", "bayes", "mo-phong", "phan-phoi"]
objectives:
  - "Lập bảng biến cố cho một tình huống phân loại và tính xác suất tiên nghiệm, hậu nghiệm bằng Bayes."
  - "Phân biệt độc lập với loại trừ lẫn nhau bằng định nghĩa và ví dụ."
  - "Ước lượng kỳ vọng và phương sai từ mẫu mô phỏng."
  - "Kiểm tra mật độ chuẩn hóa và diễn giải độ bất định của ước lượng."
prerequisites:
  - "Họ mũ, phân phối liên hợp và phép biến đổi biến ngẫu nhiên"
assessment: true
---

# Thực hành xác suất có điều kiện và mô phỏng
> [!SUMMARY] Tóm tắt nhanh
> Bài này biến các quy tắc xác suất thành quy trình tính tay và mô phỏng có thể kiểm tra. Bạn sẽ thấy một xác suất sau khi quan sát dữ liệu khác với xác suất ban đầu như thế nào, và vì sao kết quả mô phỏng luôn có dao động.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Trong học máy, ta thường phải suy luận nhãn hoặc trạng thái chưa biết từ một dấu hiệu quan sát được. Xác suất tiên nghiệm mô tả niềm tin trước khi thấy dấu hiệu; xác suất hậu nghiệm mô tả niềm tin sau khi đã thấy dấu hiệu. Bảng biến cố giúp giữ rõ mẫu số và tránh đảo chiều điều kiện. Mô phỏng bổ sung một cách kiểm tra trực quan cho kỳ vọng, phương sai và các phép tính xác suất, nhưng kết quả hữu hạn không phải giá trị chính xác tuyệt đối.

## 2. Mục tiêu học tập
- [ ] Lập bảng biến cố cho một tình huống phân loại và tính xác suất tiên nghiệm, hậu nghiệm bằng Bayes.
- [ ] Phân biệt độc lập với loại trừ lẫn nhau bằng định nghĩa và ví dụ.
- [ ] Ước lượng kỳ vọng và phương sai từ mẫu mô phỏng.
- [ ] Kiểm tra mật độ chuẩn hóa và diễn giải độ bất định của ước lượng.

## 3. Kiến thức cần chuẩn bị
Nên nhớ quy tắc tích $P(A\cap B)=P(A\mid B)P(B)$ và quy tắc tổng xác suất. Bài trước, [Họ mũ, phân phối liên hợp và phép biến đổi biến ngẫu nhiên](./04-ho-mu-phan-phoi-lien-hop-va-phep-bien-doi-bien-ngau.md), đã giới thiệu phân phối liên hợp và điều kiện; ở đây ta dùng chúng trong quy trình thực hành.

## 4. Thử đoán trước
1. Nếu một dấu hiệu thường gặp ở nhóm dương tính, điều đó có đủ để kết luận người có dấu hiệu chắc chắn dương tính không?
2. Hai biến cố không thể xảy ra đồng thời có thể độc lập không?
3. Nếu tăng số lần mô phỏng, kết quả mẫu có nhất thiết trùng chính xác kỳ vọng lý thuyết không?

## 5. Kiến thức cốt lõi

### 5.1. Bảng biến cố cho phân loại
**Joint probability** (xác suất liên hợp) ghi xác suất đồng thời của hai biến cố. **Marginal probability** (xác suất biên) cộng các ô theo hàng hoặc cột. **Conditional probability** (xác suất có điều kiện) lấy xác suất giao chia cho xác suất điều kiện:

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)},\quad P(B)>0.$$

Giả sử một bộ phân loại sàng lọc một nhãn hiếm. Bảng dưới là ví dụ minh họa bằng xác suất giả định, không phải số liệu thực nghiệm:

| Trạng thái thật | Dự đoán dương | Dự đoán âm | Tổng |
|---|---:|---:|---:|
| Có nhãn | 0.08 | 0.02 | 0.10 |
| Không nhãn | 0.18 | 0.72 | 0.90 |
| Tổng | 0.26 | 0.74 | 1.00 |

Xác suất tiên nghiệm có nhãn là $0.10$. Sau khi biết dự đoán dương, xác suất hậu nghiệm có nhãn là $0.08/0.26\approx0.308$ (tính tay). Cột dương có cả dự đoán đúng lẫn dương tính giả; vì thế không thể đọc xác suất hậu nghiệm trực tiếp từ độ nhạy.

### 5.2. Bayes và chiều điều kiện
**Bayes’ theorem** (định lý Bayes) đổi chiều điều kiện:

$$P(H\mid D)=\frac{P(D\mid H)P(H)}{P(D)}.$$

Ở đây $H$ là giả thuyết, $D$ là dữ liệu quan sát. Mẫu số có thể tính bằng tổng xác suất: $P(D)=\sum_hP(D\mid H=h)P(H=h)$. Tiên nghiệm $P(H)$, khả năng dữ liệu khi giả thuyết đúng $P(D\mid H)$, và hậu nghiệm $P(H\mid D)$ là ba đại lượng khác nhau.

### 5.3. Độc lập và loại trừ lẫn nhau
Hai biến cố $A,B$ độc lập nếu $P(A\cap B)=P(A)P(B)$; biết một biến cố xảy ra không làm đổi xác suất biến cố kia. Chúng loại trừ lẫn nhau nếu $P(A\cap B)=0$. Hai biến cố loại trừ lẫn nhau có xác suất dương thì không độc lập: tích xác suất dương, trong khi giao bằng không. Độc lập không có nghĩa là không thể cùng xảy ra.

### 5.4. Kỳ vọng, phương sai và mô phỏng
**Monte Carlo simulation** (mô phỏng Monte Carlo) tạo nhiều mẫu ngẫu nhiên từ một quy trình hoặc phân phối. Với các giá trị mô phỏng $x_1,\ldots,x_N$, trung bình mẫu $\bar{x}=N^{-1}\sum_i x_i$ ước lượng kỳ vọng. Phương sai thực nghiệm $N^{-1}\sum_i(x_i-\bar{x})^2$ mô tả độ phân tán; chia cho $N-1$ thường dùng cho ước lượng phương sai tổng thể không chệch. Khi mô phỏng một biến cố chỉ báo $I_i\in\{0,1\}$, tỷ lệ trung bình ước lượng xác suất biến cố.

### 5.5. Mật độ và chuẩn hóa
**Probability density function** (hàm mật độ xác suất) $f(x)$ phải không âm và tích phân trên toàn miền bằng $1$. Mật độ tại một điểm không phải xác suất tại điểm đó; xác suất của một khoảng là diện tích dưới đường mật độ trên khoảng. Vì vậy, mật độ có thể lớn hơn $1$ nếu miền tập trung đủ hẹp, miễn tổng diện tích vẫn bằng $1$.

## 6. Giải thích chi tiết
Quy trình bảng biến cố bắt đầu bằng cách xác định hai câu hỏi nhị phân rõ ràng: trạng thái thật là gì và hệ thống dự đoán gì. Mỗi ô là giao của một trạng thái hàng và một trạng thái cột. Cộng theo hàng hoặc cột để lấy tỷ lệ biên; chia một ô cho tổng của nhóm điều kiện để lấy xác suất có điều kiện. Đây cũng là cách đọc ma trận nhầm lẫn theo xác suất, miễn mẫu số được nói rõ.

Trong ví dụ trên, $P(\text{có nhãn})=0.10$ là tiên nghiệm. Xác suất dự đoán dương khi có nhãn là $0.08/0.10=0.8$, còn xác suất có nhãn khi dự đoán dương là $0.08/0.26$. Chúng trả lời câu hỏi khác nhau: một là tỷ lệ phát hiện trong nhóm thật sự có nhãn, hai là độ tin cậy của dự đoán dương. Bayes giải thích sự khác biệt này bằng cách kết hợp tỷ lệ nền với chất lượng dấu hiệu.

> [!TIP] Theo dõi mẫu số
> Trước khi chia, hãy đọc thành lời phần sau dấu gạch đứng. Với $P(A\mid B)$, mẫu số là toàn bộ trường hợp $B$, không phải toàn bộ trường hợp $A$.

Mô phỏng hữu ích khi tích phân hoặc tổng chính xác khó tính, hoặc khi cần kiểm tra một kết quả bằng cách tái tạo quy trình. Ta lấy mẫu theo mô hình đã chọn, tính đại lượng trên mỗi mẫu, rồi tổng hợp. Theo luật số lớn, trung bình mẫu có xu hướng gần kỳ vọng khi số mẫu tăng dưới các điều kiện phù hợp. Tuy nhiên, một lần chạy cụ thể vẫn dao động; tăng số mẫu thường giảm sai số ngẫu nhiên, không sửa được mô hình sai hay cách lấy mẫu lệch.

Một cách hình dung độ bất định là độ lệch chuẩn của trung bình mẫu. Nếu các mẫu độc lập, cùng phân phối và có phương sai hữu hạn $\sigma^2$, sai số chuẩn của trung bình xấp xỉ $\sigma/\sqrt{N}$. Đây là độ dao động của ước lượng giữa các lần lấy mẫu, không phải độ lệch chuẩn của từng quan sát. Khoảng tin cậy hay khoảng dự báo cần được diễn giải theo cách xây dựng cụ thể; không nên gắn nhãn “chắc chắn” cho một con số mô phỏng đơn lẻ.

> [!WARNING] Mô hình và mẫu
> Mô phỏng chỉ phản ánh quy tắc sinh mẫu bạn cài đặt. Kết quả ổn định không chứng minh giả định ban đầu đúng, và các mẫu phụ thuộc nhau không thể mặc nhiên được xem như số mẫu độc lập tương đương.

Để kiểm tra chuẩn hóa mật độ, có thể tích phân giải tích nếu biết công thức, hoặc xấp xỉ diện tích bằng quy tắc số trên lưới đủ mịn. Trên miền hữu hạn, cần kiểm tra cả phần đuôi ngoài miền; diện tích lưới bằng một nhưng bỏ sót đuôi vẫn chưa xác nhận mật độ trên toàn trục đã chuẩn hóa. Với phân phối rời rạc, thay tích phân bằng tổng các khối xác suất.

## 7. Ví dụ minh họa
Giả sử một bộ phân loại hoạt động trên quần thể giả định có $10\%$ trường hợp mang nhãn cần tìm. Bộ phân loại dự đoán dương ở $80\%$ trường hợp có nhãn và ở $20\%$ trường hợp không nhãn. Tính xác suất có nhãn khi dự đoán dương.

1. Gọi $H$ là “có nhãn”, $D$ là “dự đoán dương”. Ta có $P(H)=0.10$, $P(D\mid H)=0.80$ và $P(D\mid H^c)=0.20$.
2. Tính xác suất dương tổng: $P(D)=0.80(0.10)+0.20(0.90)=0.26$.
3. Áp dụng Bayes: $P(H\mid D)=0.80(0.10)/0.26\approx0.308$ (tính tay).

Dù bộ phân loại phát hiện phần lớn trường hợp có nhãn, trong nhóm dự đoán dương chỉ khoảng $0.308$ là có nhãn theo các giả định này. Tỷ lệ nền thấp khiến dự đoán dương tính giả đóng góp nhiều vào nhóm dương.

## 8. Thực hành
Giả sử một bộ phân loại có tỷ lệ nền $P(H)=0.20$, độ nhạy $P(D\mid H)=0.75$ và tỷ lệ dương giả $P(D\mid H^c)=0.10$. Hãy lập bảng xác suất gồm trạng thái thật và dự đoán, rồi tính $P(H\mid D)$. Sau đó mô phỏng $N=10000$ lần rút độc lập theo đúng các xác suất đã cho và so sánh tỷ lệ hậu nghiệm thực nghiệm với kết quả tính tay.

- [ ] Tạo bốn ô liên hợp sao cho tổng bằng $1$.
- [ ] Tính xác suất dự đoán dương bằng cách cộng hai ô tương ứng.
- [ ] Chia ô “có nhãn và dương” cho tổng cột dương.
- [ ] Ghi nhận rằng tỷ lệ mô phỏng có thể lệch nhẹ do ngẫu nhiên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bảng có các ô: có nhãn và dương $0.20\cdot0.75=0.15$; có nhãn và âm $0.05$; không nhãn và dương $0.80\cdot0.10=0.08$; không nhãn và âm $0.72$. Tổng dương là $0.23$, nên hậu nghiệm là $0.15/0.23\approx0.652$ (tính tay). Mã dưới mô phỏng chỉ để minh họa; kết quả mỗi lần chạy có thể khác.

```python
import numpy as np

rng = np.random.default_rng(7)
N = 10000
has_label = rng.random(N) < 0.20
positive = np.zeros(N, dtype=bool)
positive[has_label] = rng.random(has_label.sum()) < 0.75
positive[~has_label] = rng.random((~has_label).sum()) < 0.10
posterior_estimate = has_label[positive].mean()
print(posterior_estimate)
```

</details>

## 9. Những lỗi thường gặp
- **Nhầm $P(D\mid H)$ với $P(H\mid D)$** — một xác suất điều kiện theo trạng thái thật, xác suất kia theo kết quả dự đoán; dùng Bayes để đổi chiều.
- **Nhầm độc lập với loại trừ lẫn nhau** — độc lập nghĩa là giao bằng tích xác suất; loại trừ lẫn nhau nghĩa là giao bằng không.
- **Nhầm mật độ với xác suất tại điểm** — với biến liên tục, xác suất tại một điểm bằng không; xác suất khoảng là tích phân mật độ.
- **Nhầm ước lượng mô phỏng với giá trị chính xác** — trung bình mẫu có sai số ngẫu nhiên và còn phụ thuộc giả định sinh mẫu.

## 10. Giải thích bằng lời của bạn
1. Bảng biến cố giúp mình xác định mẫu số của xác suất có điều kiện như thế nào?
2. Vì sao xác suất tiên nghiệm ảnh hưởng đến hậu nghiệm dù độ nhạy đã biết?
3. Hãy tự nêu một cặp biến cố độc lập và một cặp loại trừ lẫn nhau.
4. Mình sẽ dùng cách nào để kiểm tra một mật độ hoặc một kết quả mô phỏng?

## 11. Câu hỏi ôn tập

### Câu 1
Trong một bảng biến cố, $P(A\mid B)$ được tính như thế nào khi $P(B)>0$?

A. Lấy $P(A\cap B)$ chia cho $P(B)$  
B. Lấy $P(A)$ chia cho $P(B)$  
C. Cộng $P(A)$ với $P(B)$  
D. Lấy $P(B)$ trừ $P(A\cap B)$  

**Đáp án:** A. **Giải thích:** Xác suất có điều kiện giới hạn không gian vào $B$; xác suất giao được chuẩn hóa bằng xác suất của $B$.

### Câu 2
Một biến cố có xác suất dương. Điều nào đúng nếu biến cố đó độc lập với chính nó?

A. Xác suất của nó phải bằng không  
B. Xác suất của nó phải bằng một  
C. Nó có thể có bất kỳ xác suất nào giữa không và một  
D. Nó không thể xảy ra cùng biến cố đó  

**Đáp án:** B. **Giải thích:** Tính độc lập với chính nó yêu cầu $P(A)=P(A)^2$, nên $P(A)$ chỉ có thể là $0$ hoặc $1$; do xác suất dương nên bằng $1$.

### Câu 3
Mật độ liên tục $f(x)$ không âm và tích phân trên toàn miền bằng $1$. Phát biểu nào phù hợp?

A. Mọi giá trị $f(x)$ đều không vượt quá $1$  
B. $f(x)$ tại một điểm chính là xác suất điểm đó  
C. Mật độ có thể vượt $1$ nếu diện tích toàn phần vẫn bằng $1$  
D. Mọi khoảng có cùng độ dài có xác suất bằng nhau  

**Đáp án:** C. **Giải thích:** Điều kiện chuẩn hóa áp dụng cho tích phân, không áp dụng giới hạn $1$ lên chiều cao mật độ.

### Câu 4
Với $P(H)=0.20$, $P(D\mid H)=0.75$ và $P(D\mid H^c)=0.10$, xác suất hậu nghiệm $P(H\mid D)$ gần giá trị nào?

A. $0.150/0.800\approx0.188$  
B. $0.150/0.230\approx0.652$  
C. $0.750/0.230\approx3.261$  
D. $0.200/0.750\approx0.267$  

**Đáp án:** B. **Giải thích:** Tử số liên hợp là $0.20\cdot0.75=0.15$; mẫu số dương tổng là $0.15+0.80\cdot0.10=0.23$.

### Câu 5
Chọn tất cả phát biểu đúng về mô phỏng (chọn nhiều).

A. Trung bình các chỉ báo $0/1$ ước lượng xác suất biến cố  
B. Tăng số mẫu luôn làm một lần chạy ra đúng chính xác kỳ vọng  
C. Kết quả ổn định chứng minh mô hình sinh mẫu đúng với thực tế  
D. Với mẫu độc lập có phương sai hữu hạn, sai số chuẩn trung bình giảm theo $1/\sqrt{N}$  

**Đáp án:** A, D. **Giải thích:** Tỷ lệ mẫu ước lượng xác suất và sai số chuẩn giảm theo căn bậc hai của cỡ mẫu; mô phỏng hữu hạn vẫn dao động và không xác minh giả định mô hình.

### Câu 6
Đúng hay sai: Hai biến cố loại trừ lẫn nhau và đều có xác suất dương thì độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giao của chúng bằng không, trong khi tích xác suất riêng dương, nên điều kiện độc lập không thỏa.

### Câu 7
Vì sao một dự đoán dương không đồng nghĩa chắc chắn có nhãn, và mô phỏng hậu nghiệm nên được diễn giải ra sao?

**Đáp án:** Dự đoán dương có thể gồm cả trường hợp dương giả, nên xác suất có nhãn sau khi thấy dự đoán dương phụ thuộc vào tỷ lệ nền và các điều kiện phân loại. Tỷ lệ từ mô phỏng là ước lượng có dao động ngẫu nhiên, không phải xác suất chính xác cho lần chạy đó.

## 12. Tóm tắt kiến thức
- Bảng liên hợp cho phép lấy xác suất biên bằng phép cộng và xác suất có điều kiện bằng phép chia đúng mẫu số.
- Bayes kết hợp tiên nghiệm với khả năng dữ liệu để tính hậu nghiệm.
- Độc lập đòi hỏi xác suất giao bằng tích; loại trừ lẫn nhau đòi hỏi xác suất giao bằng không.
- Trung bình mẫu và phương sai mẫu tóm tắt mô phỏng; kết quả hữu hạn có độ bất định.
- Mật độ phải không âm và tích phân bằng một; mật độ không phải xác suất tại điểm.

## 13. Tài liệu tham khảo
- Toán cho học máy I: Nền tảng
- Mathematics for Machine Learning
- Probability Theory: The Logic of Science
- Xác suất có điều kiện, mô phỏng Monte Carlo và luật số lớn

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Xác suất và phân phối](./06-on-tap-xac-suat-va-phan-phoi.md) để hệ thống hóa các quy tắc, phân phối và phép suy luận đã học trong module.
