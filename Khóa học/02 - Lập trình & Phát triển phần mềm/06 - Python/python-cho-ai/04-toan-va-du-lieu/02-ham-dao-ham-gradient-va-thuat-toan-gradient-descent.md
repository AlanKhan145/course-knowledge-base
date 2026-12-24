---
id: "pyai--20"
title: "Hàm, đạo hàm, gradient và thuật toán gradient descent"
description: "Giải thích đạo hàm và gradient, rồi tự tính một bước gradient descent để hiểu cách mô hình giảm sai số."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "giải-tích", "tối-ưu"]
objectives:
  - "Giải thích hàm mục tiêu, đạo hàm và gradient bằng ví dụ cụ thể."
  - "So sánh đạo hàm theo một biến với gradient theo nhiều biến."
  - "Tính một bước cập nhật gradient descent và nhận biết ảnh hưởng của tốc độ học."
  - "Viết hàm Python tính loss và cập nhật tham số trong mô hình tuyến tính đơn giản."
prerequisites:
  - "Vector, ma trận, hệ phương trình, trị riêng, hiệp phương sai và PCA"
assessment: true
---

# Hàm, đạo hàm, gradient và thuật toán gradient descent

> [!SUMMARY] Tóm tắt nhanh
> Bài học giải thích cách biểu diễn sai số của mô hình bằng một hàm và dùng đạo hàm để tìm hướng làm sai số giảm. Ý tưởng này là nền tảng để huấn luyện nhiều mô hình học máy.

## 1. Tổng quan

Một mô hình học máy nhận dữ liệu đầu vào, tạo dự đoán rồi so sánh dự đoán với kết quả mong muốn. Ta cần một con số để mô tả mức độ sai, và cần cách điều chỉnh tham số để con số đó nhỏ đi. Hàm mô tả sai số cung cấp mục tiêu; đạo hàm và gradient cho biết chiều thay đổi của mục tiêu khi tham số thay đổi. Bài này nối đại số tuyến tính trong [Vector, ma trận, hệ phương trình, trị riêng, hiệp phương sai và PCA](./01-vector-ma-tran-he-phuong-trinh-tri-rieng-hiep.md) với quá trình tối ưu mô hình, trước khi khóa học chuyển sang thống kê.

## 2. Mục tiêu học tập

- [ ] Giải thích hàm mục tiêu, đạo hàm và gradient bằng ví dụ cụ thể.
- [ ] So sánh đạo hàm theo một biến với gradient theo nhiều biến.
- [ ] Tính một bước cập nhật gradient descent và nhận biết ảnh hưởng của tốc độ học.
- [ ] Viết hàm Python tính loss và cập nhật tham số trong mô hình tuyến tính đơn giản.

## 3. Kiến thức cần chuẩn bị

Nên nhớ vector là danh sách có thứ tự các giá trị; ma trận là bảng giá trị có hàng và cột. Phép nhân ma trận kết hợp dữ liệu với tham số để tạo đầu ra, còn chuyển vị đổi hàng thành cột. Ma trận nghịch đảo có thể dùng giải hệ tuyến tính khi ma trận vuông khả nghịch. Tích vô hướng của hai vector cùng kích thước cho ra một số; tích chiếu biểu diễn thành phần theo một hướng. Tích có hướng tạo vector vuông góc với hai vector đầu vào trong không gian ba chiều, với chiều xác định theo quy tắc bàn tay phải.

Các trị riêng và vector riêng mô tả những hướng đặc biệt của phép biến đổi tuyến tính. Ma trận hiệp phương sai tóm tắt mức độ hai biến cùng thay đổi; PCA tìm các hướng có biến thiên lớn để biểu diễn dữ liệu gọn hơn. Những kiến thức này giúp hiểu vì sao mô hình có nhiều tham số thường được gom thành vector.

## 4. Thử đoán trước

1. Nếu dự đoán lệch khỏi giá trị thật, ta nên tăng hay giảm hàm sai số?
2. Với hàm hình parabol, đạo hàm âm ở bên trái điểm thấp nhất có ý nghĩa gì?
3. Nếu tốc độ học quá lớn, tham số có chắc chắn tiến gần điểm tối ưu không?

## 5. Kiến thức cốt lõi

### 5.1. Hàm và hàm mục tiêu

**Function** (hàm) ánh xạ đầu vào sang đầu ra. Chẳng hạn, hàm tuyến tính $f(x)=wx+b$ nhận đặc trưng $x$, nhân với trọng số $w$ rồi cộng độ lệch $b$. Trong học máy, $w$ và $b$ là tham số cần học.

**Loss function** (hàm mất mát) đo sai số của dự đoán. Với một giá trị thật $y$ và dự đoán $\hat{y}$, bình phương sai số là $(\hat{y}-y)^2$. Với nhiều điểm dữ liệu, ta thường lấy trung bình các bình phương sai số, gọi là mean squared error. Mục tiêu huấn luyện là tìm tham số khiến loss nhỏ.

### 5.2. Đạo hàm cho biết độ dốc

**Derivative** (đạo hàm) đo tốc độ thay đổi tức thời của hàm theo một biến. Với $f(w)=w^2$, đạo hàm là $f'(w)=2w$. Tại $w=3$, đạo hàm bằng 6: nếu tăng $w$ một lượng nhỏ, giá trị hàm có xu hướng tăng khoảng sáu lần lượng tăng đó. Tại $w=-3$, đạo hàm bằng -6, nên tăng nhẹ $w$ làm hàm giảm.

Đạo hàm bằng 0 là điểm dừng, nhưng không phải lúc nào cũng là điểm thấp nhất toàn cục. Có thể là cực đại hoặc điểm yên ngựa trong không gian nhiều chiều.

### 5.3. Gradient trong nhiều chiều

**Gradient** (gradient, hay vector gradient) là vector gồm đạo hàm riêng theo từng tham số. Nếu loss phụ thuộc $w$ và $b$, gradient có dạng $(\partial L/\partial w, \partial L/\partial b)$. Nó chỉ hướng tăng nhanh nhất của loss tại vị trí hiện tại. Vì vậy, muốn giảm loss, ta đi theo hướng ngược gradient.

### 5.4. Gradient descent

**Gradient descent** (hạ gradient) lặp lại ba việc: tính gradient, dịch tham số theo hướng ngược gradient, rồi tính lại loss. Công thức cập nhật là $\theta_{mới}=\theta_{cũ}-\eta\nabla L(\theta_{cũ})$, trong đó $\theta$ gom các tham số và $\eta$ là tốc độ học.

| Khái niệm | Vai trò | Câu hỏi trả lời |
|---|---|---|
| Hàm mất mát | Đo mức sai | Mô hình sai bao nhiêu? |
| Đạo hàm/gradient | Đo độ dốc | Tham số thay đổi thì loss đổi theo hướng nào? |
| Tốc độ học | Quyết định độ dài bước | Mỗi lần cập nhật đi bao xa? |
| Gradient descent | Cập nhật lặp | Làm sao giảm loss qua nhiều bước? |

### 5.5. Quy trình tối ưu

```mermaid
flowchart TD
  A["Chọn tham số ban đầu"] --> B["Tính dự đoán và loss"]
  B --> C["Tính gradient"]
  C --> D["Cập nhật ngược gradient"]
  D --> E["Kiểm tra loss và điều kiện dừng"]
  E --> B
  E --> F["Dùng tham số đã học"]
```

Trong thực tế, dữ liệu có thể được chia thành lô nhỏ để tính gradient. Các cách tính theo toàn bộ dữ liệu hoặc theo mẫu/lô có ưu và nhược điểm khác nhau; chi tiết triển khai sẽ phụ thuộc mô hình.

## 6. Giải thích chi tiết

Hãy hình dung loss là độ cao trên một địa hình. Mỗi vị trí tương ứng với một bộ tham số. Gradient cho biết dốc lên mạnh nhất, nên bước ngược gradient giống bước xuống dốc. Nếu địa hình có nhiều hõm, điểm bắt đầu và hình dạng loss có thể khiến thuật toán dừng ở một điểm thấp cục bộ. Với hàm lồi như bình phương sai số của mô hình tuyến tính, việc tìm cực tiểu thường dễ phân tích hơn.

Tốc độ học quá nhỏ khiến mỗi bước thay đổi ít và cần nhiều vòng lặp. Quá lớn có thể vượt qua đáy, dao động hoặc làm loss tăng. Tham số khác thang đo cũng có thể khiến tối ưu khó khăn; chuẩn hóa đặc trưng thường giúp các chiều có độ lớn gần nhau hơn.

> [!TIP] Mẹo
> Kiểm tra dấu gradient trước khi cập nhật. Gradient dương thì phép trừ làm tham số giảm; gradient âm thì phép trừ làm tham số tăng.

> [!WARNING] Cảnh báo
> Loss giảm ở vài bước đầu không chứng minh mô hình sẽ tổng quát tốt trên dữ liệu mới. Cần tách dữ liệu đánh giá và theo dõi vấn đề quá khớp ở các bài ứng dụng sau.

Một dự án học máy nhập môn có thể dự đoán giá nhà từ diện tích, số phòng hoặc mức độ tội phạm khu vực. Những yếu tố này có thể liên hệ với giá, nhưng dữ liệu không tự chứng minh quan hệ nhân quả. Với nhiều đặc trưng, dự đoán tuyến tính có dạng tích vô hướng giữa vector đặc trưng và vector trọng số, cộng bias. Các ý về vector, ma trận và hệ tuyến tính giúp viết phép tính đó; PCA và hiệp phương sai có thể hỗ trợ khám phá cấu trúc đặc trưng, nhưng không thay thế việc xác định mục tiêu dự đoán.

> [!NOTE] Ghi chú
> Tích vô hướng, tích chiếu và tích có hướng là các phép toán vector khác nhau. Gradient descent dùng gradient của hàm mục tiêu; không nên nhầm nó với tích có hướng, vốn tạo vector vuông góc trong không gian ba chiều.

## 7. Ví dụ minh họa

Giả sử ta muốn tối thiểu hóa $L(w)=(w-4)^2$. Đây là ví dụ tính tay, không phải kết quả thí nghiệm. Đạo hàm là $L'(w)=2(w-4)$. Chọn ban đầu $w=1$ và tốc độ học $\eta=0.1$.

1. Tính gradient tại $w=1$: $2(1-4)=-6$.
2. Cập nhật: $w_{mới}=1-0.1(-6)=1.6$.
3. Tính loss cũ: $(1-4)^2=9$. Loss mới là $(1.6-4)^2=5.76$.
4. Loss giảm, nên bước này đi đúng hướng. Gradient còn âm tại $1.6$, vì vậy bước kế tiếp tiếp tục tăng $w$.

Mã dưới đây minh họa nguyên tắc trên cho một biến:

```python
def loss(w):
    return (w - 4) ** 2

def gradient(w):
    return 2 * (w - 4)

w = 1.0
learning_rate = 0.1

for _ in range(5):
    w = w - learning_rate * gradient(w)

print(w, loss(w))
```

Vòng lặp dùng đạo hàm của đúng hàm loss. Số bước lặp là lựa chọn minh họa trong mã; không hàm ý thời gian chạy hay chất lượng mô hình thực tế.

## 8. Thực hành

Tự làm: với $L(w)=(w-2)^2$, bắt đầu $w=0$ và dùng tốc độ học $0.25$. Tính gradient, tham số mới và loss trước/sau một bước.

- [ ] Viết đạo hàm của $L(w)$.
- [ ] Thay $w=0$ để tính gradient.
- [ ] Áp dụng công thức cập nhật.
- [ ] So sánh hai giá trị loss và giải thích chiều thay đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đạo hàm là $2(w-2)$. Tại $w=0$, gradient bằng -4. Tham số mới là $0-0.25(-4)=1$. Loss ban đầu là $4$; loss mới là $(1-2)^2=1$. Loss giảm vì bước cập nhật đi ngược chiều gradient âm.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hàm mất mát với đạo hàm** — loss đo sai số, còn đạo hàm mô tả độ dốc của loss.
- **Nhầm gradient với hướng giảm** — gradient chỉ hướng tăng nhanh nhất; hướng giảm là gradient có dấu ngược.
- **Nhầm tốc độ học với số vòng lặp** — tốc độ học quyết định độ dài mỗi bước, còn số vòng lặp quyết định số lần cập nhật.
- **Nhầm điểm dừng với cực tiểu toàn cục** — gradient bằng 0 chỉ cho biết không còn độ dốc bậc nhất tại điểm đó.

## 10. Giải thích bằng lời của bạn

1. Hàm mất mát giúp mô hình học được điều gì?
2. Đạo hàm âm có thể khiến tham số được cập nhật theo chiều nào?
3. Vì sao phải chọn tốc độ học cẩn thận?
4. Hãy mô tả một vòng gradient descent bằng ba hành động.

## 11. Câu hỏi ôn tập

### Câu 1

Với $f(w)=w^2$, đạo hàm là gì?

A. $w$  
B. $2w$  
C. $w^2$  
D. $2+w$  

**Đáp án:** B. **Giải thích:** Quy tắc đạo hàm lũy thừa cho $d(w^2)/dw=2w$; các biểu thức còn lại không phải đạo hàm của hàm đã cho.

### Câu 2

Gradient của hàm mục tiêu tại một điểm cho biết điều gì?

A. Số lượng mẫu trong tập dữ liệu  
B. Hướng tăng nhanh nhất cục bộ theo các tham số  
C. Giá trị dự đoán của mô hình  
D. Hướng luôn dẫn tới cực tiểu toàn cục  

**Đáp án:** B. **Giải thích:** Gradient gồm các đạo hàm riêng và chỉ hướng tăng nhanh nhất tại điểm hiện tại; nó không đảm bảo tìm cực tiểu toàn cục.

### Câu 3

Trong cập nhật $\theta_{mới}=\theta_{cũ}-\eta\nabla L$, nếu gradient dương và $\eta$ dương thì tham số thay đổi thế nào?

A. Tăng  
B. Không đổi  
C. Giảm  
D. Thành bình phương của giá trị cũ  

**Đáp án:** C. **Giải thích:** Phép trừ một số dương làm tham số giảm; các lựa chọn khác không theo công thức.

### Câu 4

Chọn nhiều: Đặc điểm nào có thể xảy ra khi chọn tốc độ học?

A. Quá nhỏ làm cập nhật tiến chậm  
B. Quá lớn có thể làm loss dao động hoặc tăng  
C. Nó luôn tự động bằng số lượng đặc trưng  
D. Nó quyết định độ dài bước cập nhật  

**Đáp án:** A, B, D. **Giải thích:** Tốc độ học điều chỉnh bước; giá trị quá nhỏ chậm, quá lớn có thể gây bất ổn. Nó không được xác định tự động bằng số đặc trưng.

### Câu 5

Đúng hay sai: Tích có hướng của hai vector trong không gian ba chiều tạo vector vuông góc với cả hai vector đó.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Theo định nghĩa chuẩn, tích có hướng tạo vector vuông góc với hai vector đầu vào; chiều tuân theo quy tắc bàn tay phải.

### Câu 6

Một ma trận hiệp phương sai thường giúp mô tả điều gì trong dữ liệu?

A. Quan hệ cùng biến thiên giữa các cặp biến  
B. Thứ tự các câu lệnh Python  
C. Độ dài chính xác của mọi vector gradient  
D. Số vòng lặp cần thiết để huấn luyện  

**Đáp án:** A. **Giải thích:** Hiệp phương sai tóm tắt cách các biến cùng thay đổi; các nội dung còn lại không phải ý nghĩa của ma trận này.

### Câu 7

Một mô hình dự đoán giá nhà từ số phòng và đặc trưng khu vực. Nêu vai trò của hàm mất mát và gradient descent trong quá trình huấn luyện.

**Đáp án:** Hàm mất mát đo độ lệch giữa giá dự đoán và giá thật. Gradient descent dùng gradient của hàm mất mát để cập nhật trọng số theo hướng làm loss giảm.

## 12. Tóm tắt kiến thức

- Hàm mất mát biến mức sai của mô hình thành một giá trị cần tối thiểu hóa.
- Đạo hàm đo độ dốc theo một biến; gradient gom đạo hàm theo nhiều tham số.
- Gradient chỉ hướng tăng nhanh nhất, nên cập nhật giảm loss đi theo hướng ngược lại.
- Tốc độ học điều khiển độ dài bước và ảnh hưởng đến độ ổn định của quá trình tối ưu.
- Gradient descent lặp lại việc tính loss, tính gradient và cập nhật tham số.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo.
- Giải tích một biến và đạo hàm riêng.
- Tối ưu hóa số và gradient descent.
- Đại số tuyến tính: vector, tích vô hướng và ma trận hiệp phương sai.

## 14. Bài học tiếp theo

Tiếp tục với [Thống kê mô tả, IQR, Bayes, phân phối, softmax và chuỗi Markov](./03-thong-ke-mo-ta-iqr-bayes-phan-phoi-softmax-va-chuoi.md) để bổ sung cách mô tả dữ liệu và suy luận xác suất cho các bài toán AI.
