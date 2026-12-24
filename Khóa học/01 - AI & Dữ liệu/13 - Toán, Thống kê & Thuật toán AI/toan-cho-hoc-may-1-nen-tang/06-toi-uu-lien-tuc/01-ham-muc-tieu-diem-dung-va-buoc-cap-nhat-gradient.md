---
id: "toan-hoc-may--30"
title: "Hàm mục tiêu, điểm dừng và bước cập nhật gradient descent"
description: "Giải thích cách mô hình hóa mục tiêu tối ưu, nhận biết điểm dừng và thực hiện một bước giảm gradient."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["toi-uu", "gradient-descent", "dao-ham", "ham-muc-tieu"]
objectives:
  - "Giải thích vai trò của hàm mục tiêu và phân biệt tối ưu không ràng buộc với tối ưu có ràng buộc."
  - "Tính đạo hàm hoặc gradient và tìm các điểm dừng của một hàm khả vi."
  - "Phân loại điểm dừng bằng đạo hàm bậc hai trong trường hợp một biến."
  - "Vận dụng quy tắc cập nhật gradient descent cho một bước tính tay."
prerequisites:
  - "Ôn tập: Xác suất và phân phối"
assessment: true
---

# Hàm mục tiêu, điểm dừng và bước cập nhật gradient descent

> [!SUMMARY] Tóm tắt nhanh
> Tối ưu hóa biến một bài toán học thành việc tìm tham số làm cho một hàm mục tiêu nhỏ nhất. Gradient descent dùng hướng ngược gradient để cập nhật tham số từng bước, nhưng điểm dừng tìm được chưa chắc là cực tiểu toàn cục.

## 1. Tổng quan

Khi huấn luyện mô hình, ta thường cần chọn tham số sao cho dự đoán phù hợp với dữ liệu theo một tiêu chí đã định. Tiêu chí đó được viết thành hàm mục tiêu, và việc tìm tham số tốt trở thành một bài toán tối ưu hóa. Bài này đặt nền tảng cho Module 6: ta đọc hình dạng của hàm, nhận biết điểm dừng, rồi tính một bước cập nhật giảm gradient. Các bài tiếp theo sẽ xét ảnh hưởng của kích thước bước, hội tụ và những biến thể của thuật toán.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của hàm mục tiêu và phân biệt tối ưu không ràng buộc với tối ưu có ràng buộc.
- [ ] Tính đạo hàm hoặc gradient và tìm các điểm dừng của một hàm khả vi.
- [ ] Phân loại điểm dừng bằng đạo hàm bậc hai trong trường hợp một biến.
- [ ] Vận dụng quy tắc cập nhật gradient descent cho một bước tính tay.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Xác suất và phân phối](../05-xac-suat-va-phan-phoi/06-on-tap-xac-suat-va-phan-phoi.md). Ở đây ta chỉ cần nhớ rằng một mô hình có thể được mô tả bằng tham số, và hàm số gán một giá trị cho mỗi lựa chọn tham số. Đạo hàm cho biết tốc độ thay đổi cục bộ của hàm một biến; gradient gom các đạo hàm riêng thành một véc-tơ chỉ hướng tăng nhanh nhất tại điểm đang xét.

## 4. Thử đoán trước

1. Nếu đạo hàm tại một điểm bằng không, điểm đó chắc chắn là cực tiểu không?
2. Khi đạo hàm dương, muốn làm giá trị hàm giảm thì nên dịch chuyển biến theo chiều nào?
3. Vì sao hai lần chạy bắt đầu ở hai nơi khác nhau có thể đi đến hai điểm dừng khác nhau?

## 5. Kiến thức cốt lõi

### 5.1. Hàm mục tiêu và bài toán tối ưu

**Objective function** (hàm mục tiêu) là hàm số đo mức độ tốt hoặc xấu của một lựa chọn. Trong học máy, lựa chọn thường là véc-tơ tham số $\theta$; ta viết hàm mục tiêu là $J(\theta)$. Quy ước phổ biến là tìm giá trị nhỏ nhất: $\theta^* = \arg\min_\theta J(\theta)$. Nếu một tiêu chí được diễn đạt như “điểm thưởng càng cao càng tốt”, ta có thể tối đa hóa nó hoặc đổi dấu để đưa về bài toán tối thiểu hóa.

Một bài toán **unconstrained optimization** (tối ưu không ràng buộc) cho phép tham số chạy trên toàn miền thích hợp, chẳng hạn mọi số thực. **Constrained optimization** (tối ưu có ràng buộc) giới hạn lựa chọn bằng điều kiện như $\theta_1+\theta_2=1$ hoặc $\theta_i\geq 0$. Bài này tập trung vào trường hợp không ràng buộc; ràng buộc được học riêng ở bài sau.

### 5.2. Điểm dừng và loại cực trị

Với hàm khả vi một biến $\ell(x)$, điểm dừng là điểm mà $\ell'(x)=0$. Trong nhiều chiều, điều kiện tương ứng là $\nabla J(\theta)=\mathbf{0}$. Điểm dừng có thể là cực tiểu, cực đại hoặc điểm yên ngựa; vì thế điều kiện gradient bằng không chỉ là ứng viên, không phải chứng nhận cực tiểu.

Trong một biến, nếu $\ell''(x_0)>0$ tại điểm dừng thì đồ thị cong lên tại đó và $x_0$ là cực tiểu địa phương. Nếu $\ell''(x_0)<0$, đó là cực đại địa phương. Khi đạo hàm bậc hai bằng không, phép kiểm tra này chưa kết luận được.

### 5.3. Từ gradient đến bước cập nhật

**Gradient descent** (giảm gradient) bắt đầu từ một điểm hiện tại rồi dịch chuyển ngược chiều gradient. Với tham số véc-tơ $\theta_t$ và kích thước bước $\eta>0$, quy tắc là
$$
\theta_{t+1}=\theta_t-\eta\nabla J(\theta_t).
$$
Dấu trừ xuất hiện vì gradient chỉ hướng hàm tăng nhanh nhất. Trong một biến, công thức là $x_{t+1}=x_t-\eta\ell'(x_t)$. Đây là quy tắc lặp; một bước chỉ cần tính gradient tại vị trí hiện tại rồi áp dụng công thức.

| Khái niệm | Điều kiện hoặc vai trò | Điều cần nhớ |
|---|---|---|
| Điểm dừng | Đạo hàm hoặc gradient bằng không | Chưa xác định loại điểm |
| Cực tiểu địa phương | Giá trị nhỏ nhất trong một vùng lân cận | Có thể không phải nhỏ nhất toàn miền |
| Cực tiểu toàn cục | Giá trị nhỏ nhất trên toàn miền khả thi | Mục tiêu tối ưu lý tưởng |
| Gradient descent | Cập nhật ngược gradient | Kết quả phụ thuộc điểm bắt đầu và bước đi |

Sơ đồ quy trình một bước:

```mermaid
flowchart LR
A["Chọn tham số hiện tại"] --> B["Tính gradient tại điểm đó"]
B --> C["Nhân gradient với kích thước bước"]
C --> D["Trừ phần dịch chuyển khỏi tham số"]
D --> E["Đánh giá hàm tại điểm mới"]
```

### 5.4. Nhiều đáy và vai trò điểm bắt đầu

Một hàm có thể có nhiều vùng trũng. Gradient cục bộ cho biết nên đi lên hay xuống gần vị trí hiện tại, nhưng không chỉ ra đáy sâu nhất ở xa. Vì vậy, thuật toán có thể tìm một cực tiểu địa phương tùy điểm bắt đầu. Với bài toán lồi, cấu trúc hàm giúp bảo đảm mỗi cực tiểu địa phương cũng là cực tiểu toàn cục; tính lồi sẽ được trình bày sau trong khóa.

## 6. Giải thích chi tiết

Hãy hình dung hàm mục tiêu như độ cao của địa hình, còn tham số là vị trí của ta. Gradient là hướng dốc lên nhanh nhất tại vị trí hiện thời. Muốn xuống dốc thì đi theo hướng ngược lại. Trong không gian nhiều chiều, hướng này là véc-tơ, nên cập nhật điều chỉnh nhiều tọa độ cùng lúc; mỗi tọa độ đổi theo đạo hàm riêng tương ứng.

**Stationary point** (điểm dừng) là một khái niệm về độ dốc, không phải về chất lượng tối ưu. Đồ thị có thể phẳng ở đỉnh đồi hoặc ở một điểm yên ngựa. Kiểm tra đạo hàm bậc hai giúp phân loại trong trường hợp một biến, còn nhiều chiều cần xét độ cong theo nhiều hướng. Không nên kết luận “đã tìm thấy nghiệm tốt nhất” chỉ từ điều kiện gradient bằng không.

> [!TIP] Mẹo
> Trước khi cập nhật, hãy kiểm tra dấu đạo hàm. Nếu đạo hàm dương, đi sang trái một lượng nhỏ thường làm hàm giảm; nếu âm, đi sang phải thường làm hàm giảm.

> [!WARNING] Cảnh báo
> Công thức cập nhật có dấu trừ nhưng không bảo đảm mọi bước đều làm hàm giảm. Nếu kích thước bước quá lớn, thuật toán có thể vượt qua vùng thấp và làm giá trị hàm tăng. Bài về kích thước bước sẽ phân tích điều này.

Việc giải phương trình đạo hàm bằng tay khả thi với một số hàm đơn giản, nhưng mô hình thực tế thường có nhiều tham số và không có nghiệm đóng dễ tính. Khi đó ta bắt đầu từ một giá trị ban đầu, lặp việc tính gradient và cập nhật. Điểm bắt đầu quan trọng nếu hàm có nhiều vùng trũng. Bài này giới thiệu cơ chế của một bước, chưa đặt ra quy tắc chọn kích thước bước hay tiêu chuẩn dừng thực hành.

Một ví dụ hàm đa thức minh họa vì sao phải phân loại điểm dừng là $\ell(x)=x^4+7x^3+5x^2-17x+3$. Đạo hàm là $\ell'(x)=4x^3+21x^2+10x-17$, nên các nghiệm của phương trình này là các điểm dừng. Đạo hàm bậc hai là $\ell''(x)=12x^2+42x+10$. Theo các giá trị gần đúng nêu trong tài liệu khóa học, điểm dừng nằm quanh $x=-4.5$, $x=-1.4$ và $x=0.7$; hai điểm ngoài là cực tiểu, điểm ở giữa là cực đại. Đây là các giá trị gần đúng để đọc hình dạng hàm, không phải kết quả nghiệm chính xác.

## 7. Ví dụ minh họa

Giả sử một mô hình có một tham số $x$ và hàm mất mát $J(x)=(x-3)^2$. Ta muốn thực hiện đúng một bước giảm gradient từ $x_0=0$, với kích thước bước $\eta=0.1$.

1. Đạo hàm là $J'(x)=2(x-3)$, vì đạo hàm của bình phương sai lệch bằng hai lần sai lệch.
2. Tại $x_0=0$, ta có $J'(0)=2(0-3)=-6$. Dấu âm cho biết hàm đang giảm nếu dịch chuyển sang phải.
3. Áp dụng cập nhật: $x_1=0-0.1(-6)=0.6$.
4. Kiểm tra: $J(0)=9$, còn $J(0.6)=5.76$. Giá trị đã giảm, phù hợp với hướng cập nhật.

Tính tay cho thấy một bước đưa tham số gần điểm cực tiểu $x=3$, nhưng chưa đến đích. Nếu chọn bước khác, điểm mới cũng khác; độ lớn bước và hành vi qua nhiều vòng lặp thuộc nội dung tiếp theo.

## 8. Thực hành

Cho $J(x)=(x+2)^2$ và điểm hiện tại $x_0=1$. Hãy tự làm:

- [ ] Tính $J'(x)$.
- [ ] Tính gradient tại $x_0$ và nêu dấu của nó.
- [ ] Với $\eta=0.2$, tính $x_1$ theo quy tắc gradient descent.
- [ ] So sánh $J(x_0)$ và $J(x_1)$, rồi giải thích chiều dịch chuyển.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $J'(x)=2(x+2)$, nên $J'(1)=6$. Cập nhật cho $x_1=1-0.2(6)=-0.2$. Tính tay, $J(1)=9$ và $J(-0.2)=3.24$, nên giá trị giảm; đạo hàm dương đã khiến ta dịch chuyển sang trái, về phía cực tiểu $x=-2$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm dừng với cực tiểu** — điểm dừng chỉ có gradient bằng không; hãy xét độ cong hoặc cấu trúc toàn cục.
- **Nhầm gradient với hướng giảm** — gradient chỉ hướng tăng nhanh nhất; muốn giảm thì dùng dấu trừ.
- **Nhầm cực tiểu địa phương với cực tiểu toàn cục** — một điểm có thể thấp nhất quanh nó nhưng vẫn cao hơn một đáy khác.
- **Nhầm một bước cập nhật với nghiệm cuối** — cập nhật chỉ tạo điểm kế tiếp; thường cần lặp và theo dõi tiến triển.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả hàm mục tiêu bằng một ví dụ về lựa chọn tham số trong mô hình.
2. Vì sao gradient chỉ cho biết hướng cục bộ?
3. Hãy giải thích bằng lời dấu trừ trong công thức cập nhật.
4. Điều kiện nào giúp phân biệt cực tiểu và cực đại của một điểm dừng trong một biến?

## 11. Câu hỏi ôn tập

### Câu 1

Trong bài toán tối ưu hóa học máy, hàm mục tiêu thường dùng để làm gì?

A. Đo mức độ tốt hoặc xấu của một lựa chọn tham số  
B. Liệt kê mọi dữ liệu đầu vào theo thứ tự  
C. Chỉ định số chiều của không gian véc-tơ  
D. Thay thế hoàn toàn bước huấn luyện mô hình  

**Đáp án:** A. **Giải thích:** Hàm mục tiêu gán một giá trị cho lựa chọn tham số để ta tìm giá trị nhỏ nhất hoặc lớn nhất; các lựa chọn khác không mô tả vai trò đó.

### Câu 2

Với hàm khả vi một biến, điều kiện nào xác định một điểm dừng?

A. Hàm có giá trị dương  
B. Đạo hàm tại điểm đó bằng không  
C. Đạo hàm bậc hai luôn dương  
D. Điểm đó là đầu mút miền xác định  

**Đáp án:** B. **Giải thích:** Điểm dừng thỏa $\ell'(x)=0$; đạo hàm bậc hai dùng để phân loại một số điểm dừng.

### Câu 3

Khi gradient tại tham số hiện tại khác không, gradient chỉ hướng nào?

A. Hướng làm hàm giảm nhanh nhất  
B. Hướng vuông góc với mọi hướng thay đổi  
C. Hướng làm hàm tăng nhanh nhất tại điểm hiện tại  
D. Hướng đến cực tiểu toàn cục trong mọi trường hợp  

**Đáp án:** C. **Giải thích:** Gradient là hướng tăng nhanh nhất cục bộ; hướng ngược lại thường được dùng để giảm hàm.

### Câu 4

Với cập nhật $\theta_{t+1}=\theta_t-\eta\nabla J(\theta_t)$, điều gì xảy ra nếu gradient bằng véc-tơ không?

A. Tham số mới bằng tham số hiện tại  
B. Tham số mới luôn bằng véc-tơ không  
C. Hàm mục tiêu chắc chắn đạt cực tiểu toàn cục  
D. Kích thước bước tự động trở thành âm  

**Đáp án:** A. **Giải thích:** Phần bị trừ bằng không nên cập nhật không đổi tham số; điều đó không chứng minh điểm đang xét là cực tiểu toàn cục.

### Câu 5

Đúng hay sai: Mọi điểm dừng của một hàm khả vi đều là cực tiểu toàn cục.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm dừng có thể là cực đại hoặc điểm yên ngựa, và cực tiểu địa phương cũng chưa chắc toàn cục.

### Câu 6

Những phát biểu nào đúng về tối ưu không ràng buộc và gradient descent? (chọn nhiều)

A. Tối ưu không ràng buộc cho phép tham số chạy tự do trong miền xác định  
B. Gradient chỉ cho biết thông tin về độ dốc tại vị trí đang xét  
C. Gradient descent luôn tìm cùng một điểm bất kể điểm bắt đầu  
D. Điểm dừng trong nhiều chiều thỏa gradient bằng véc-tơ không  

**Đáp án:** A, B, D. **Giải thích:** A và B mô tả miền và tính cục bộ; D là điều kiện điểm dừng. C sai vì điểm bắt đầu có thể ảnh hưởng kết quả khi có nhiều vùng trũng.

### Câu 7

Với $J(x)=(x-3)^2$, đạo hàm tại $x=0$ bằng bao nhiêu?

A. $-3$  
B. $0$  
C. $3$  
D. $-6$  

**Đáp án:** D. **Giải thích:** $J'(x)=2(x-3)$, nên $J'(0)=2(0-3)=-6$.

### Câu 8

Vì sao gradient descent thường phải bắt đầu từ một giá trị ban đầu và cập nhật lặp?

**Đáp án:** Nhiều hàm mục tiêu thực tế không có nghiệm giải tích dễ tính, nên ta bắt đầu ở một tham số rồi dùng gradient để tạo các điểm kế tiếp. Điểm bắt đầu có thể ảnh hưởng đến vùng trũng mà thuật toán tìm được.

## 12. Tóm tắt kiến thức

- Hàm mục tiêu đo chất lượng của lựa chọn tham số; tối ưu thường tìm giá trị nhỏ nhất.
- Điểm dừng là nơi đạo hàm hoặc gradient bằng không, nhưng có thể là cực tiểu, cực đại hoặc điểm yên ngựa.
- Đạo hàm bậc hai dương tại điểm dừng một biến cho cực tiểu địa phương; âm cho cực đại địa phương.
- Gradient chỉ hướng tăng nhanh nhất cục bộ, nên giảm gradient dùng hướng ngược lại.
- Một bước cập nhật tạo tham số tiếp theo; điểm đầu và kích thước bước ảnh hưởng quá trình.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Toán cho học máy I: Nền tảng
- Continuous Optimization
- Gradient descent
- Đạo hàm bậc hai và phân loại điểm dừng

## 14. Bài học tiếp theo

Học [Kích thước bước, hội tụ và các biến thể giảm gradient](./02-kich-thuoc-buoc-hoi-tu-va-cac-bien-the-giam-gradient.md) để hiểu cách chọn độ lớn cập nhật và vì sao các bước lặp có thể hội tụ hoặc dao động.
