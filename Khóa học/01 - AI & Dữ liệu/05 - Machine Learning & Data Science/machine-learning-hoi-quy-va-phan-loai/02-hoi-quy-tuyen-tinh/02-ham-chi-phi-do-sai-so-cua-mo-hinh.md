---
id: "ml-sml--05"
title: "Hàm chi phí: đo sai số của mô hình"
description: "Giải thích và tính hàm chi phí bình phương trung bình để đánh giá hồi quy tuyến tính và so sánh các lựa chọn tham số."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "ham-chi-phi", "sai-so"]
objectives:
  - "Giải thích mục tiêu chọn tham số w và b trong hồi quy tuyến tính."
  - "Phân biệt sai số của một mẫu với hàm chi phí của cả tập huấn luyện."
  - "Tính hàm chi phí bình phương cho một tập dữ liệu nhỏ."
  - "Giải thích vai trò của hệ số 1/2 và giới hạn của hàm chi phí."
prerequisites:
  - "Mô hình hồi quy tuyến tính và ký hiệu"
assessment: true
---

# Hàm chi phí: đo sai số của mô hình
> [!SUMMARY] Tóm tắt nhanh
> Hàm chi phí gộp sai số dự đoán của nhiều mẫu thành một con số để đánh giá lựa chọn tham số. Bài này giúp bạn tính và diễn giải hàm chi phí bình phương trong hồi quy tuyến tính.

## 1. Tổng quan
Ở bài [Mô hình hồi quy tuyến tính và ký hiệu](./01-mo-hinh-hoi-quy-tuyen-tinh-va-ky-hieu.md), ta biểu diễn dự đoán bằng $f_{w,b}(x)=wx+b$. Một đường thẳng có thể gần một số điểm dữ liệu nhưng xa những điểm khác, nên cần cách đánh giá tổng thể thay vì nhìn riêng một dự đoán. Hàm chi phí cung cấp thước đo đó và cho biết các tham số $w,b$ đang khớp dữ liệu đến mức nào. Đây là bước chuẩn bị để học cách trực quan hóa chi phí rồi tìm tham số tốt hơn bằng gradient descent.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu chọn tham số $w$ và $b$ trong hồi quy tuyến tính.
- [ ] Phân biệt sai số của một mẫu với hàm chi phí của cả tập huấn luyện.
- [ ] Tính hàm chi phí bình phương cho một tập dữ liệu nhỏ.
- [ ] Giải thích vai trò của hệ số $1/2$ và giới hạn của hàm chi phí.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ mô hình một đặc trưng có dạng $f_{w,b}(x)=wx+b$: $x$ là đầu vào, $f_{w,b}(x)$ là giá trị dự đoán, còn $w$ và $b$ là tham số điều khiển độ dốc và giao điểm của đường thẳng. Nếu cần ôn ký hiệu, đọc [Mô hình hồi quy tuyến tính và ký hiệu](./01-mo-hinh-hoi-quy-tuyen-tinh-va-ky-hieu.md). Bài này dùng phép trừ, bình phương và trung bình số học.

## 4. Thử đoán trước
1. Nếu dự đoán cao hơn giá trị thật, $y-f(x)$ mang dấu gì?
2. Vì sao cộng các sai số có dấu có thể che khuất dự đoán sai?
3. Nếu mọi dự đoán đều giống nhau nhưng số mẫu tăng gấp đôi, tổng bình phương sai số và trung bình bình phương sai số thay đổi ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu chọn tham số
Hồi quy tuyến tính tìm các giá trị $w$ và $b$ để đường thẳng từ hàm $f_{w,b}$ phù hợp tốt với dữ liệu huấn luyện. “Phù hợp” nghĩa là các giá trị dự đoán nằm gần các giá trị thực tế theo một tiêu chí định lượng. Hàm chi phí biến mức độ gần xa thành một con số, nhờ vậy ta có thể so sánh hai cặp tham số.

### 5.2. Sai số của một mẫu
Với mẫu thứ $i$, giá trị thật là $y^{(i)}$ và dự đoán là $f_{w,b}(x^{(i)})$. Sai số có hướng được định nghĩa là

$$e^{(i)}=y^{(i)}-f_{w,b}(x^{(i)}).$$

Nếu $e^{(i)}>0$, mô hình dự đoán thấp hơn thực tế; nếu âm, mô hình dự đoán cao hơn. Độ lớn cho biết khoảng cách theo đơn vị của đầu ra. Ký hiệu $y$ đôi khi được viết hoa $Y$ trong ghi chép, nhưng ở đây dùng $y$ nhất quán.

### 5.3. Từ sai số đến hàm chi phí
**Cost function** (hàm chi phí) đo mức sai khác giữa dự đoán và giá trị thật. Với hồi quy tuyến tính, ta bình phương từng sai số, cộng chúng trên $m$ mẫu rồi chia cho $2m$:

$$J(w,b)=\frac{1}{2m}\sum_{i=1}^{m}\left(f_{w,b}(x^{(i)})-y^{(i)}\right)^2.$$

Trong đó, $J(w,b)$ là chi phí ứng với một cặp tham số; $m$ là số mẫu huấn luyện; $x^{(i)}$ là đầu vào của mẫu thứ $i$; $f_{w,b}(x^{(i)})$ là dự đoán và $y^{(i)}$ là giá trị thực tế. Đổi thứ tự trong hiệu không làm thay đổi bình phương: $(f-y)^2=(y-f)^2$.

### 5.4. Vì sao bình phương và lấy trung bình?
Bình phương khiến sai số âm và dương không triệt tiêu nhau, đồng thời phạt sai số lớn mạnh hơn sai số nhỏ. Chia cho $m$ tạo mức bình quân trên mỗi mẫu, giúp độ lớn không tự tăng chỉ vì tập có thêm mẫu tương tự. Hệ số $1/2$ là quy ước thuận tiện: khi lấy đạo hàm, nó triệt tiêu hệ số $2$ do phép bình phương tạo ra.

| Đại lượng | Tính trên | Ý nghĩa |
|---|---|---|
| Sai số $e^{(i)}$ | Một mẫu | Hướng và độ lệch của một dự đoán |
| Bình phương sai số | Một mẫu | Độ lệch không dấu, phạt mạnh sai số lớn |
| Tổng bình phương | Cả tập | Gộp sai số bình phương của $m$ mẫu |
| $J(w,b)$ | Cả tập, chia $2m$ | Chi phí bình quân theo quy ước hồi quy tuyến tính |

### 5.5. Quy trình tính

```mermaid
flowchart LR
A["Chọn w và b"] --> B["Dự đoán từng mẫu"]
B --> C["Tính sai số từng mẫu"]
C --> D["Bình phương sai số"]
D --> E["Cộng và chia 2m"]
E --> F["Nhận J w b"]
```

Để so sánh hai mô hình, dùng cùng tập dữ liệu và cùng cách tính. Chi phí nhỏ hơn nghĩa là tổng bình phương sai số đã chuẩn hóa nhỏ hơn trên các mẫu được đánh giá. Nó chưa tự khẳng định mô hình sẽ dự đoán tốt trên dữ liệu mới.

## 6. Giải thích chi tiết
Một đường thẳng thường không đi qua tất cả điểm dữ liệu. Hàm chi phí trả lời câu hỏi: “Với đường thẳng hiện tại, mức lệch tổng thể là bao nhiêu?” Khi thay đổi $w$ hoặc $b$, các dự đoán thay đổi, kéo theo từng sai số và cuối cùng là $J(w,b)$. Vì vậy, đánh giá mô hình và cải thiện mô hình liên hệ trực tiếp: ta có thể tìm cách chọn tham số làm chi phí giảm.

> [!TIP] Đọc dấu sai số
> Xác định trước quy ước $e=y-f(x)$. Sai số dương nghĩa là dự đoán thấp; sai số âm nghĩa là dự đoán cao. Sau đó nhớ rằng khi tính chi phí, dấu bị loại bởi phép bình phương.

Hàm bình phương nhạy với điểm có sai số lớn. Nếu một mẫu lệch nhiều, bình phương của nó có thể đóng góp đáng kể vào tổng. Điều này hữu ích khi muốn phạt mạnh dự đoán lệch xa, nhưng cũng khiến một điểm ngoại lệ ảnh hưởng đáng kể. Chi phí thấp có thể che việc một vài mẫu sai rất nhiều nếu phần còn lại được dự đoán sát.

> [!WARNING] Đừng đọc quá mức
> $J(w,b)$ là thước đo trên dữ liệu dùng để tính nó. Chi phí thấp trên tập huấn luyện không bảo đảm khái quát tốt trên dữ liệu chưa thấy; việc đánh giá tổng quát hóa và overfitting được học ở phần sau.

Chia cho $m$ tạo trung bình bình phương sai số. Công thức trong bài còn chia thêm cho $2$. Vì thế $J$ bằng một nửa trung bình bình phương sai số, chứ không phải căn bậc hai của nó. $J$ không âm và bằng không khi mọi dự đoán trùng giá trị thật trên các mẫu đang xét. Khi so sánh cùng quy ước, hệ số $1/2$ không làm đổi tham số nào cho chi phí nhỏ nhất; nó chỉ đổi thang đo.

> [!NOTE] Đơn vị chi phí
> Nếu đầu ra đo bằng một đơn vị nào đó, bình phương sai số có đơn vị bình phương. Do đó $J$ cũng mang đơn vị bình phương; không nên diễn giải nó như một sai số điển hình theo đơn vị ban đầu.

## 7. Ví dụ minh họa
Giả sử một mô hình dự đoán giá trị đầu ra cho ba căn nhà bằng đường thẳng hiện tại. Các giá trị thật là $3, 5, 7$ và dự đoán lần lượt là $2, 5, 9$. Đây là số minh họa tính tay, không phải số liệu thực tế.

1. Tính sai số theo $e=y-f(x)$: $3-2=1$, $5-5=0$, $7-9=-2$. Dự đoán thứ ba cao hơn thực tế vì sai số âm.
2. Bình phương: $1^2=1$, $0^2=0$, $(-2)^2=4$. Sau bước này, hướng sai không còn ảnh hưởng.
3. Cộng: $1+0+4=5$. Đây là tổng bình phương sai số.
4. Có $m=3$ mẫu, nên
   $$J(w,b)=\frac{5}{2\cdot3}=\frac{5}{6}.$$

Nếu chỉ cộng sai số có dấu, tổng sẽ là $-1$, một con số không thể hiện rõ độ lệch đã có. Phép bình phương tránh sự triệt tiêu đó. Một mô hình khác chỉ có thể được kết luận tốt hơn theo tiêu chí này sau khi tính $J$ trên cùng ba mẫu.

## 8. Thực hành
Một mô hình có giá trị thật $4, 6, 8$ và dự đoán $5, 4, 8$. Tính sai số theo $e=y-f(x)$, bình phương từng sai số, tổng bình phương và $J$.

- [ ] Ghi sai số có dấu cho từng mẫu.
- [ ] Bình phương từng sai số và cộng chúng.
- [ ] Chia tổng cho $2m$ với $m=3$.
- [ ] Nêu mẫu nào có dự đoán cao hơn thực tế.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Sai số lần lượt là $4-5=-1$, $6-4=2$, $8-8=0$. Bình phương được $1,4,0$, tổng bằng $5$. Vì $m=3$, $J=5/(2\cdot3)=5/6$. Mẫu thứ nhất có dự đoán cao hơn thực tế do sai số âm.

</details>

## 9. Những lỗi thường gặp
- **Nhầm sai số với chi phí** — sai số thuộc một mẫu và có dấu; chi phí gộp bình phương sai số trên cả tập.
- **Nhầm tổng với trung bình** — tổng thường tăng khi có thêm mẫu; công thức $J$ chia cho $2m$.
- **Nhầm $1/2$ với $1/m$** — $1/m$ lấy trung bình; $1/2$ là hệ số quy ước hỗ trợ đạo hàm.
- **Nhầm chi phí nhỏ với mô hình hoàn hảo** — chi phí nhỏ chỉ nói về mức khớp theo tiêu chí và dữ liệu đang xét.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả mục tiêu khi chọn $w$ và $b$.
2. Hãy giải thích vì sao sai số có thể âm nhưng chi phí bình phương không âm.
3. Hãy viết lại công thức $J(w,b)$ và giải thích từng ký hiệu.
4. Hãy nêu một giới hạn của việc chỉ dựa vào chi phí huấn luyện.

## 11. Câu hỏi ôn tập

### Câu 1
Trong hồi quy tuyến tính, mục tiêu khi lựa chọn $w$ và $b$ là gì?

A. Làm đường thẳng phù hợp với các điểm dữ liệu huấn luyện theo tiêu chí sai số.  
B. Buộc đường thẳng đi qua mọi điểm, kể cả khi dữ liệu không cho phép.  
C. Làm cho số mẫu huấn luyện giảm xuống trong khi giữ nguyên đầu ra.  
D. Chọn tham số chỉ dựa vào đơn vị đo của biến đầu vào.  

**Đáp án:** A. **Giải thích:** Ta chọn tham số để dự đoán gần các giá trị thật; không nhất thiết có đường thẳng đi qua mọi điểm.

### Câu 2
Với quy ước $e=y-f(x)$, điều gì đúng khi sai số của một mẫu âm?

A. Dự đoán thấp hơn giá trị thật.  
B. Dự đoán cao hơn giá trị thật.  
C. Dự đoán bằng giá trị thật.  
D. Không thể so sánh dự đoán với giá trị thật.  

**Đáp án:** B. **Giải thích:** $y-f(x)<0$ nghĩa là $f(x)>y$, tức dự đoán cao hơn thực tế.

### Câu 3
Trong công thức chi phí bình phương, tác dụng của phép bình phương là gì?

A. Loại bỏ mọi ảnh hưởng của các mẫu có sai số lớn.  
B. Đưa sai số về cùng đơn vị với đầu vào.  
C. Tránh sai số dương và âm triệt tiêu, đồng thời phạt mạnh độ lệch lớn.  
D. Bảo đảm mô hình dự đoán chính xác trên dữ liệu mới.  

**Đáp án:** C. **Giải thích:** Bình phương làm các đóng góp không âm và khiến sai số lớn tăng ảnh hưởng; nó không bảo đảm khái quát hóa.

### Câu 4
Chọn nhiều: Phát biểu nào đúng về công thức $J(w,b)=\frac{1}{2m}\sum_{i=1}^{m}(f_{w,b}(x^{(i)})-y^{(i)})^2$?

A. $m$ là số đặc trưng của mô hình.  
B. $f_{w,b}(x^{(i)})$ là giá trị dự đoán cho mẫu thứ $i$.  
C. $y^{(i)}$ là giá trị thực tế của mẫu thứ $i$.  
D. $J(w,b)$ phụ thuộc vào lựa chọn tham số $w,b$.  

**Đáp án:** B, C, D. **Giải thích:** $m$ đếm số mẫu; các ký hiệu còn lại được mô tả đúng trong B, C và D.

### Câu 5
Đúng hay sai: Hệ số $1/2$ trong công thức làm cho chi phí bằng căn bậc hai của trung bình bình phương sai số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hệ số $1/2$ chỉ nhân với trung bình bình phương sai số; công thức không lấy căn bậc hai.

### Câu 6
Một tập có $m=2$ mẫu với sai số lần lượt là $1$ và $-3$. Giá trị $J$ theo công thức trong bài là bao nhiêu?

A. $5/2$  
B. $10$  
C. $5$  
D. $4$  

**Đáp án:** A. **Giải thích:** Bình phương sai số được $1$ và $9$, tổng là $10$; chia cho $2m=4$ được $10/4=5/2$.

### Câu 7
Vì sao chi phí thấp trên tập huấn luyện chưa đủ để khẳng định mô hình dự đoán tốt trên dữ liệu mới?

**Đáp án:** Chi phí chỉ đo sai số trên các mẫu được dùng để tính nó. Mô hình có thể khớp tốt tập huấn luyện nhưng dự đoán kém trên dữ liệu chưa thấy.

## 12. Tóm tắt kiến thức
- Sai số một mẫu theo quy ước là giá trị thật trừ giá trị dự đoán.
- Hàm chi phí gộp sai số bình phương của tất cả mẫu huấn luyện.
- Công thức hồi quy tuyến tính chia tổng bình phương cho $2m$.
- Bình phương tránh triệt tiêu dấu và phạt sai số lớn; hệ số $1/2$ thuận tiện khi đạo hàm.
- Chi phí đánh giá mức khớp trên dữ liệu đang xét, không tự bảo đảm dự đoán tốt trên dữ liệu mới.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Supervised Machine Learning: Regression and Classification (DeepLearning.AI, Stanford Online)
- Mean Squared Error

## 14. Bài học tiếp theo
Tiếp tục với [Trực quan hóa hàm chi phí](./03-truc-quan-hoa-ham-chi-phi.md) để quan sát cách chi phí thay đổi khi ta đổi tham số của đường thẳng.
