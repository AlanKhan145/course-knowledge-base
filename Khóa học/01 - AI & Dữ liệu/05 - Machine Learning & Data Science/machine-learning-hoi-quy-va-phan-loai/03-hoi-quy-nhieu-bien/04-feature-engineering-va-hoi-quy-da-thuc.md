---
id: "ml-sml--13"
title: "Feature engineering và hồi quy đa thức"
description: "Tạo và chuẩn hóa đặc trưng biến đổi để hồi quy tuyến tính mô tả được quan hệ phi tuyến trong dữ liệu."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "feature-engineering", "hoi-quy-da-thuc"]
objectives:
  - "Giải thích cách tạo đặc trưng mới từ đặc trưng hiện có và khi nào cần biến đổi chúng."
  - "So sánh đặc trưng bậc hai, bậc ba và căn bậc hai qua biểu thức và dạng quan hệ phù hợp."
  - "Vận dụng PolynomialFeatures, StandardScaler và SGDRegressor trong một quy trình hồi quy."
  - "Giải thích vì sao cần chuẩn hóa đặc trưng sau khi mở rộng chúng."
prerequisites:
  - "Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate"
assessment: true
---

# Feature engineering và hồi quy đa thức
> [!SUMMARY] Tóm tắt nhanh
> Hồi quy tuyến tính có thể học các đường cong nếu ta biến đổi đầu vào thành những đặc trưng phù hợp. Bài này trình bày cách tạo đặc trưng, mở rộng đa thức và chuẩn hóa chúng để huấn luyện ổn định.
> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan
Ở các bài trước, ta dùng nhiều đặc trưng để dự đoán đầu ra và dùng gradient descent để điều chỉnh trọng số. Một mô hình tuyến tính theo đầu vào gốc có thể chưa mô tả tốt quan hệ cong, dù dữ liệu có xu hướng rõ ràng. **Feature engineering** (tạo đặc trưng) giúp ta biểu diễn lại đầu vào bằng các phép biến đổi có ích. Sau đó, một mô hình tuyến tính theo các đặc trưng mới có thể tạo ra đường dự đoán phi tuyến theo đầu vào ban đầu.

## 2. Mục tiêu học tập
- [ ] Giải thích cách tạo đặc trưng mới từ đặc trưng hiện có và khi nào cần biến đổi chúng.
- [ ] So sánh đặc trưng bậc hai, bậc ba và căn bậc hai qua biểu thức và dạng quan hệ phù hợp.
- [ ] Vận dụng PolynomialFeatures, StandardScaler và SGDRegressor trong một quy trình hồi quy.
- [ ] Giải thích vì sao cần chuẩn hóa đặc trưng sau khi mở rộng chúng.

## 3. Kiến thức cần chuẩn bị
Bài này tiếp nối [Chuẩn hóa đặc trưng, kiểm tra hội tụ và chọn learning rate](./03-chuan-hoa-dac-trung-kiem-tra-hoi-tu-va-chon.md). Cần nhớ rằng mô hình hồi quy tuyến tính dự đoán bằng tổng có trọng số của các đặc trưng, chẳng hạn $f_{\mathbf{w},b}(\mathbf{x})=\mathbf{w}\cdot\mathbf{x}+b$. Gradient descent cập nhật trọng số dựa trên gradient của hàm chi phí. Chuẩn hóa đưa các đặc trưng về thang đo gần nhau để việc tối ưu dễ ổn định hơn.

## 4. Thử đoán trước
1. Nếu dữ liệu giá trị nhà tăng nhanh hơn khi diện tích lớn lên, đường thẳng có thể bỏ sót điều gì?
2. Có thể giữ mô hình tuyến tính nhưng biểu diễn được quan hệ cong bằng cách nào?
3. Vì sao tạo thêm bình phương của một đặc trưng lại có thể khiến chuẩn hóa càng cần thiết?

## 5. Kiến thức cốt lõi

### 5.1. Tạo đặc trưng mới từ dữ liệu cũ
**Feature engineering** là chọn, biến đổi hoặc kết hợp các biến đầu vào để mô hình dễ nhận ra cấu trúc liên quan đến đầu ra. Ta không nhất thiết phải thu thập thêm dữ liệu. Từ đặc trưng diện tích $x$, ta có thể tạo $x^2$; từ hai đặc trưng diện tích $x_1$ và số phòng $x_2$, có thể tạo tích $x_1x_2$ nếu tương tác giữa chúng có ý nghĩa.

Một hồi quy tuyến tính theo các đặc trưng đã biến đổi vẫn có dạng cộng có trọng số:

$$f(x)=w_0+w_1x+w_2x^2$$

Mô hình tuyến tính theo tham số $w_i$, nhưng đường biểu diễn theo $x$ là đường cong. Đây là khác biệt quan trọng: “tuyến tính” ở đây nói về cách trọng số đi vào công thức.

### 5.2. Đặc trưng bậc hai, bậc ba và căn bậc hai
Với đầu vào $x$, đặc trưng bậc hai là $x^2$; bậc ba là $x^3$. Bậc hai có thể biểu diễn độ cong dạng parabol, còn bậc ba linh hoạt hơn và có thể đổi chiều cong. Đặc trưng căn bậc hai là $\sqrt{x}$, thường tăng nhanh lúc đầu rồi tăng chậm dần khi $x$ không âm.

| Biến đổi | Biểu thức | Dạng quan hệ có thể biểu diễn | Lưu ý |
|---|---|---|---|
| Bậc hai | $x^2$ | Độ cong dạng parabol | Tăng rất nhanh khi độ lớn $x$ lớn |
| Bậc ba | $x^3$ | Độ cong linh hoạt hơn, có thể đổi chiều | Dễ tạo giá trị rất lớn ngoài vùng dữ liệu |
| Căn bậc hai | $\sqrt{x}$ | Tăng nhưng chậm dần | Trong miền số thực cần $x\geq 0$ |

Các phép biến đổi không phải quy tắc tự động bảo đảm dự đoán tốt. Ta chọn chúng dựa trên hiểu biết về dữ liệu, rồi đánh giá khả năng dự đoán trên dữ liệu chưa dùng để huấn luyện.

### 5.3. Hồi quy đa thức
**Polynomial regression** (hồi quy đa thức) tạo các lũy thừa và có thể cả tích chéo của đặc trưng, sau đó khớp hồi quy tuyến tính trên bộ đặc trưng mở rộng. Với một biến, đa thức bậc ba có dạng $f(x)=w_0+w_1x+w_2x^2+w_3x^3$. Với nhiều biến, số tổ hợp có thể tăng nhanh khi tăng bậc.

Quy trình tổng quát:

```mermaid
flowchart LR
A["Đặc trưng gốc"] --> B["Tạo đặc trưng biến đổi"]
B --> C["Chuẩn hóa đặc trưng"]
C --> D["Huấn luyện hồi quy"]
D --> E["Dự đoán và đánh giá"]
```

### 5.4. Công cụ scikit-learn
**scikit-learn** là thư viện Python cung cấp các công cụ học máy. `PolynomialFeatures` sinh lũy thừa và tổ hợp đa thức; `StandardScaler` chuẩn hóa từng cột đặc trưng; `SGDRegressor` huấn luyện hồi quy bằng stochastic gradient descent. Các thành phần này xử lý những việc khác nhau: mở rộng biểu diễn, đổi thang đo, rồi học trọng số.

## 6. Giải thích chi tiết

### Vì sao đặc trưng biến đổi giúp ích?
Giả sử đầu ra phụ thuộc gần với bình phương của đầu vào. Một mô hình chỉ có $x$ phải cố tìm một đường thẳng phù hợp với xu hướng cong và thường để lại sai số có hệ thống. Khi bổ sung $x^2$, mô hình có thể phối hợp $x$ và $x^2$ để uốn đường dự đoán. Việc tạo $x^2$ không tự “học” quan hệ; nó cung cấp một biểu diễn mà quá trình học trọng số có thể sử dụng.

Ta cũng có thể tạo căn bậc hai khi một biến không âm có tác động mạnh ở vùng nhỏ rồi bão hòa dần. Chẳng hạn, lợi ích của việc tăng diện tích từ nhỏ lên vừa có thể lớn hơn lợi ích tăng từ lớn lên rất lớn. Đây chỉ là tình huống minh họa, không phải khẳng định về một bộ dữ liệu cụ thể.

> [!TIP] Chọn biến đổi
> Bắt đầu với biến đổi có lý do từ cấu trúc bài toán. Vẽ dữ liệu và xem sai số theo đầu vào để nhận biết xu hướng cong, nhưng hãy dùng tập đánh giá riêng để so sánh mô hình.

### Vì sao cần chuẩn hóa sau khi mở rộng?
Nếu $x$ có giá trị lớn, $x^2$ và $x^3$ có thể lớn hơn nhiều lần so với $x$. Khi các đặc trưng lệch thang đo, gradient descent có thể phải điều chỉnh theo các hướng có độ cong khác nhau rõ rệt. Điều này làm việc chọn learning rate khó hơn và có thể khiến hội tụ chậm hoặc dao động. Chuẩn hóa thường biến mỗi đặc trưng thành giá trị quanh trung bình 0 với độ lệch chuẩn 1, dựa trên thống kê của dữ liệu huấn luyện.

Thứ tự đúng là tạo các cột biến đổi rồi chuẩn hóa chúng. Khi dự đoán dữ liệu mới, phải dùng chính các tham số trung bình và độ lệch chuẩn đã học từ tập huấn luyện, không tính lại trên dữ liệu mới. Trong đánh giá thực tế, việc ước lượng scaler trên toàn bộ dữ liệu trước khi tách tập có thể làm rò rỉ thông tin.

> [!WARNING] Cẩn thận bậc cao
> Đa thức bậc cao có thể khớp sát dữ liệu huấn luyện nhưng dao động mạnh hoặc dự đoán vô lý ngoài vùng quan sát. Hãy so sánh trên dữ liệu giữ lại và ưu tiên độ phức tạp vừa đủ.

### Ví dụ mã
Đoạn mã dưới đây tạo đa thức bậc hai, chuẩn hóa và khớp hồi quy. Dữ liệu `X_train` và `y_train` phải được cung cấp từ bài toán; đoạn mã không giả định kết quả huấn luyện.

```python
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import SGDRegressor

poly = PolynomialFeatures(degree=2, include_bias=False)
X_poly = poly.fit_transform(X_train)

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_poly)

model = SGDRegressor(max_iter=1000, tol=1e-3, random_state=0)
model.fit(X_scaled, y_train)
```

Ở đây `include_bias=False` tránh tạo thêm cột toàn số 1, vì mô hình có hệ số chặn riêng. Với dữ liệu mới `X_new`, cần gọi `poly.transform(X_new)` rồi `scaler.transform(...)`, sau đó `model.predict(...)`. Không gọi `fit_transform` trên dữ liệu mới, vì như vậy sẽ tạo cách biến đổi hoặc thang đo không nhất quán.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn dự đoán thời gian hoàn thành công việc từ lượng công việc $x$, và đồ thị cho thấy thời gian tăng nhanh hơn ở vùng giá trị lớn. Ta thử mô hình đa thức bậc hai.

1. Giữ cột gốc $x$ để mô hình vẫn có thể học phần xu hướng tuyến tính.
2. Tạo thêm $x^2$. Bộ đặc trưng trở thành $(x,x^2)$.
3. Khớp $f(x)=w_0+w_1x+w_2x^2$. Hệ số $w_2$ cho phép đường dự đoán cong; dấu và độ lớn của nó do dữ liệu huấn luyện quyết định.
4. Chuẩn hóa cả hai cột dựa trên tập huấn luyện. Điều này giúp SGD làm việc với thang đo dễ quản lý hơn.
5. So sánh sai số trên dữ liệu chưa dùng để khớp. Nếu mô hình bậc hai không cải thiện hoặc tổng quát hóa kém, quay lại mô hình đơn giản hơn hoặc xem xét biến đổi khác.

Giá trị của ví dụ này nằm ở quy trình: biểu diễn, chuẩn hóa, khớp và đánh giá. Không thể kết luận bậc hai luôn tốt hơn chỉ vì nó linh hoạt hơn.

## 8. Thực hành
Giả sử bạn có một đặc trưng không âm `distance` và muốn thử dự đoán một đại lượng liên tục. Hãy viết các bước tạo đặc trưng bậc hai và căn bậc hai, chuẩn hóa tập huấn luyện, huấn luyện `SGDRegressor`, rồi biến đổi nhất quán dữ liệu mới.

- [ ] Nêu bộ đặc trưng sau khi thêm `distance**2` và `sqrt(distance)`.
- [ ] Giải thích vì sao cần chuẩn hóa sau khi tạo các đặc trưng.
- [ ] Viết thứ tự các lời gọi `fit_transform` và `transform` cho tập huấn luyện và dữ liệu mới.
- [ ] Nêu một cách kiểm tra xem đặc trưng mới có giúp mô hình tổng quát hóa hay không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể tạo hai cột mới từ `distance`: bình phương và căn bậc hai, rồi ghép chúng với cột gốc. Dùng `PolynomialFeatures` cho phần đa thức, hoặc tự tạo cột căn bậc hai bằng phép biến đổi phù hợp; sau đó fit `StandardScaler` trên đặc trưng huấn luyện đã mở rộng và huấn luyện `SGDRegressor`. Với dữ liệu mới, dùng cùng phép tạo đặc trưng, gọi `scaler.transform`, rồi `model.predict`. So sánh mô hình có đặc trưng mới với mô hình cơ sở trên cùng tập validation hoặc test; không fit scaler trên tập này.

</details>

## 9. Những lỗi thường gặp
- **Nhầm mô hình tuyến tính với đường thẳng theo đầu vào** — mô hình vẫn tuyến tính theo trọng số dù có $x^2$ hoặc $x^3$ và vì vậy đường dự đoán theo $x$ có thể cong.
- **Nhầm tạo đặc trưng với chuẩn hóa** — tạo đặc trưng đổi biểu diễn; chuẩn hóa đổi thang đo, không tự tạo quan hệ mới.
- **Nhầm thứ tự biến đổi khi dự đoán** — dữ liệu mới phải đi qua cùng bộ tạo đặc trưng và scaler đã fit trên dữ liệu huấn luyện.
- **Nhầm bậc cao với chất lượng cao** — đa thức phức tạp có thể quá khớp và dự đoán kém ngoài vùng quan sát.

## 10. Giải thích bằng lời của bạn
1. Vì sao thêm $x^2$ có thể giúp mô hình tuyến tính mô tả một xu hướng cong?
2. Khi nào căn bậc hai là một biến đổi đáng cân nhắc, và miền giá trị nào cần lưu ý?
3. Hãy mô tả thứ tự tạo đặc trưng, chuẩn hóa và huấn luyện.
4. Vì sao cần giữ nguyên cách biến đổi từ dữ liệu huấn luyện khi xử lý dữ liệu mới?

## 11. Câu hỏi ôn tập

### Câu 1
Một mô hình hồi quy dùng $x$ và $x^2$. Phát biểu nào đúng?

A. Mô hình phi tuyến theo trọng số nên không thể dùng hồi quy tuyến tính.  
B. Mô hình tuyến tính theo trọng số nhưng có thể cong theo $x$.  
C. Mô hình chỉ tạo được đường thẳng vì vẫn dùng hồi quy.  
D. Mô hình không cần dữ liệu để xác định độ cong.  

**Đáp án:** B. **Giải thích:** Trọng số xuất hiện tuyến tính trong công thức, còn $x^2$ cho phép đường dự đoán cong.

### Câu 2
Thành phần nào trong scikit-learn thường dùng để sinh các đặc trưng đa thức?

A. `PolynomialFeatures`  
B. `StandardScaler`  
C. `SGDRegressor`  
D. `train_test_split`  

**Đáp án:** A. **Giải thích:** `PolynomialFeatures` mở rộng đầu vào bằng lũy thừa và các tổ hợp đa thức.

### Câu 3
Vì sao thường chuẩn hóa sau khi tạo thêm $x^2$ và $x^3$?

A. Để xóa quan hệ cong khỏi dữ liệu.  
B. Để bảo đảm mô hình không có sai số huấn luyện.  
C. Để đưa các cột có thang đo khác nhau về mức phù hợp hơn cho tối ưu.  
D. Để tự động chọn bậc đa thức tốt nhất.  

**Đáp án:** C. **Giải thích:** Các lũy thừa có thể có độ lớn rất khác nhau; chuẩn hóa hỗ trợ quá trình tối ưu nhưng không bảo đảm mô hình đúng hay tự chọn bậc.

### Câu 4
Bạn muốn dùng dữ liệu mới sau khi đã fit scaler trên tập huấn luyện. Cách làm nào phù hợp?

A. Fit scaler lại trên dữ liệu mới rồi dự đoán.  
B. Bỏ qua scaler vì dữ liệu mới là độc lập.  
C. Dùng trung bình và độ lệch chuẩn khác để tăng tính linh hoạt.  
D. Áp dụng cùng phép tạo đặc trưng rồi gọi `transform` của scaler đã fit.  

**Đáp án:** D. **Giải thích:** Dữ liệu mới cần cùng biểu diễn và cùng thang đo đã xác lập từ tập huấn luyện.

### Câu 5
Một đặc trưng nhận giá trị âm. Phát biểu nào về căn bậc hai trong số thực là đúng?

A. Căn bậc hai vẫn luôn cho một số thực.  
B. Căn bậc hai của giá trị âm không xác định trong miền số thực.  
C. Căn bậc hai tự động biến giá trị âm thành dương.  
D. Căn bậc hai tương đương với đặc trưng bậc ba.  

**Đáp án:** B. **Giải thích:** Muốn dùng căn bậc hai thực, đầu vào phải không âm hoặc cần có cách xử lý miền phù hợp.

### Câu 6
(chọn nhiều) Những phát biểu nào đúng về hồi quy đa thức?

A. Có thể tạo bậc hai, bậc ba và tích giữa các đặc trưng.  
B. Đa thức bậc cao luôn tổng quát hóa tốt hơn bậc thấp.  
C. Mô hình tuyến tính theo tham số có thể phi tuyến theo đầu vào gốc.  
D. Đặc trưng mới thay thế nhu cầu đánh giá trên dữ liệu chưa huấn luyện.  

**Đáp án:** A, C. **Giải thích:** Mở rộng đa thức có thể tạo lũy thừa và tích chéo; tính tuyến tính theo tham số không đồng nghĩa với đường thẳng theo đầu vào. B và D sai vì độ phức tạp không bảo đảm tổng quát hóa, và vẫn cần đánh giá.

### Câu 7
Đúng hay sai: Nếu gọi `fit_transform` của `StandardScaler` riêng trên tập huấn luyện và tập kiểm tra, hai tập có thể được đưa về các thang đo khác nhau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi lần fit sẽ ước lượng thống kê riêng. Tập kiểm tra cần được transform bằng scaler đã fit trên tập huấn luyện.

### Câu 8
Vì sao một mô hình đa thức bậc cao có thể dự đoán kém ngoài vùng dữ liệu đã quan sát?

**Đáp án:** Đa thức bậc cao có thể uốn để khớp các dao động trong dữ liệu huấn luyện, nhưng các lũy thừa tăng nhanh ngoài vùng quan sát và khiến đường dự đoán dao động hoặc tăng giảm bất thường. Vì vậy cần kiểm tra trên dữ liệu giữ lại và chọn độ phức tạp vừa đủ.

## 12. Tóm tắt kiến thức
- Feature engineering biến đổi hoặc kết hợp đầu vào để biểu diễn cấu trúc hữu ích.
- Hồi quy đa thức dùng các lũy thừa như $x^2$ và $x^3$ nhưng vẫn tuyến tính theo trọng số.
- Căn bậc hai có thể mô tả xu hướng tăng chậm dần và cần đầu vào không âm trong miền số thực.
- Sau khi mở rộng đặc trưng, chuẩn hóa giúp giảm chênh lệch thang đo cho gradient descent.
- Dùng cùng phép biến đổi đã fit khi xử lý dữ liệu mới, rồi đánh giá để phát hiện quá khớp.

## 13. Tài liệu tham khảo
- Supervised Machine Learning: Regression and Classification — DeepLearning.AI, Stanford Online.
- scikit-learn: PolynomialFeatures, StandardScaler và SGDRegressor.
- Hồi quy đa thức và tạo đặc trưng.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Hồi quy nhiều biến](./05-on-tap-hoi-quy-nhieu-bien.md) để hệ thống hóa cách biểu diễn, tối ưu và đánh giá mô hình hồi quy nhiều đặc trưng.
