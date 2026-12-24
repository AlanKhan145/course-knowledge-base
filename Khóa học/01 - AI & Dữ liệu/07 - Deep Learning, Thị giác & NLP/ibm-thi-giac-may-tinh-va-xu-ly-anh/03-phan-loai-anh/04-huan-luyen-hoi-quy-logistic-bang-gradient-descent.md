---
id: "ibm-cv--14"
title: "Huấn luyện hồi quy logistic bằng gradient descent"
description: "Giải thích cách dùng cross entropy và gradient descent để học tham số phân loại ảnh, theo dõi quá trình hội tụ và chọn tốc độ học."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phan-loai-anh", "hoi-quy-logistic", "gradient-descent"]
objectives:
  - "Phân biệt hàm mất mát 0/1 với hàm chi phí trung bình và cross entropy."
  - "Giải thích vai trò của trọng số, bias và đường biên quyết định trong hồi quy logistic."
  - "Vận dụng công thức gradient descent để xác định hướng cập nhật tham số."
  - "Đọc learning curve để nhận biết ảnh hưởng của tốc độ học và tình trạng hội tụ."
prerequisites:
  - "Bộ phân loại tuyến tính và hàm sigmoid"
assessment: true
---

# Huấn luyện hồi quy logistic bằng gradient descent
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách biến dự đoán xác suất thành mục tiêu tối ưu, rồi điều chỉnh tham số để bộ phân loại học từ ảnh có nhãn. Cross entropy tạo tín hiệu khả vi để gradient descent giảm lỗi qua từng vòng.

## 1. Tổng quan
Ở bài trước, ta đã có bộ phân loại tuyến tính tạo điểm số từ đặc trưng ảnh và dùng sigmoid để chuyển điểm số thành xác suất. Nhưng chọn trọng số và bias như thế nào để mô hình phân loại ảnh mới tốt hơn? Ta cần một hàm đo mức sai và một quy tắc cập nhật tham số. Bài này nối mô hình hồi quy logistic với quá trình huấn luyện có giám sát. Sau đó, bài Mini-batch gradient descent và overfitting sẽ mở rộng cách cập nhật trên các nhóm dữ liệu và bàn về khả năng khái quát hóa.

## 2. Mục tiêu học tập
- [ ] Phân biệt hàm mất mát 0/1 với hàm chi phí trung bình và cross entropy.
- [ ] Giải thích vai trò của trọng số, bias và đường biên quyết định trong hồi quy logistic.
- [ ] Vận dụng công thức gradient descent để xác định hướng cập nhật tham số.
- [ ] Đọc learning curve để nhận biết ảnh hưởng của tốc độ học và tình trạng hội tụ.

## 3. Kiến thức cần chuẩn bị
Ôn lại [Bộ phân loại tuyến tính và hàm sigmoid](./03-bo-phan-loai-tuyen-tinh-va-ham-sigmoid.md). Với mỗi ảnh, mô hình lấy vector đặc trưng $x$, tính $z=w\cdot x+b$, rồi đưa qua sigmoid để nhận xác suất dự đoán $\hat{y}$. Nhãn nhị phân thường được mã hóa là $y=0$ hoặc $y=1$. Trọng số $w$ quyết định mức ảnh hưởng của từng đặc trưng; bias $b$ dịch ngưỡng quyết định.

## 4. Thử đoán trước
1. Nếu mô hình dự đoán xác suất 0,51 cho lớp đúng, liệu mức sai có nên được xem giống dự đoán 0,99 không?
2. Khi đạo hàm theo một tham số là số dương, cập nhật gradient descent làm tham số tăng hay giảm?
3. Nếu chi phí dao động lên xuống mạnh qua các vòng, tốc độ học có thể đang gặp vấn đề gì?

## 5. Kiến thức cốt lõi

### 5.1. Tham số tạo ra dự đoán và đường biên
Với một ảnh đã biến thành vector đặc trưng $x$, hồi quy logistic tính $z=w\cdot x+b$, sau đó $\hat{y}=\sigma(z)=1/(1+e^{-z})$. $w$ là vector trọng số và $b$ là bias (hệ số điều chỉnh). Mỗi cặp $w,b$ tạo ra một cách chia không gian đặc trưng khác nhau. Đường biên thường là nơi $\hat{y}=0,5$, tương đương $z=0$; thay đổi tham số có thể làm đường biên dịch chuyển hoặc đổi hướng, từ đó thay đổi nhãn dự đoán.

### 5.2. Loss đo một mẫu, cost gom nhiều mẫu
**Loss function** (hàm mất mát) đo sai lệch của dự đoán trên một mẫu. Một cách đơn giản là **0/1 loss**: dự đoán đúng thì loss bằng 0, dự đoán sai thì bằng 1. **Cost function** (hàm chi phí) tổng hợp loss trên tập có $m$ mẫu. Nếu lấy trung bình:

$$J(w,b)=\frac{1}{m}\sum_{i=1}^{m}L(\hat{y}^{(i)},y^{(i)}).$$

Với loss 0/1, nếu sai 3 ảnh thì cost là $3/m$; sai 1 ảnh thì $1/m$; đúng toàn bộ thì 0. Cách ghi cost bằng số lỗi thô là tổng loss, không phải trung bình. Dù dùng tổng hay trung bình, cost vẫn phụ thuộc bộ tham số $w,b$; trung bình thường thuận tiện hơn khi so sánh tập dữ liệu có số mẫu khác nhau.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi cost bằng 3 và 1 trong các ví dụ. Với công thức lấy trung bình ở trên, cost đúng là $3/m$ và $1/m$; các số 3 và 1 chỉ đúng khi cost là tổng loss.

### 5.3. Cross entropy cho xác suất nhị phân
0/1 loss chỉ nhìn nhãn cuối cùng đúng hay sai. Nó không phân biệt dự đoán đúng với độ tin cậy cao hay thấp, và là hàm rời rạc, không trơn nên không cung cấp đạo hàm hữu ích cho gradient descent. Ta dùng **cross entropy loss** (mất mát entropy chéo) cho dự đoán xác suất:

$$L(y,\hat{y})=-[y\log(\hat{y})+(1-y)\log(1-\hat{y})].$$

Nếu $y=1$, công thức rút thành $-\log(\hat{y})$: xác suất đúng càng gần 1 thì loss càng nhỏ, còn dự đoán xác suất thấp thì loss lớn. Nếu $y=0$, loss là $-\log(1-\hat{y})$, phạt mạnh khi mô hình đặt xác suất cao cho lớp 1. Hàm này liên tục và có thể đạo hàm, nhờ vậy ta biết nên đổi tham số theo hướng nào.

### 5.4. Gradient descent cập nhật ngược chiều dốc
**Gradient descent** (hạ dốc) là phương pháp lặp để giảm cost. Gradient là vector chứa đạo hàm của cost theo từng tham số. Với mỗi tham số, quy tắc cập nhật là:

$$w\leftarrow w-\eta\frac{\partial J}{\partial w},\qquad b\leftarrow b-\eta\frac{\partial J}{\partial b}.$$

Ở đây $\eta$ là **learning rate** (tốc độ học). Đạo hàm dương nghĩa là tăng tham số sẽ làm cost tăng cục bộ, nên bước cập nhật giảm nó. Đạo hàm âm thì bước cập nhật tăng tham số. Khi có nhiều thành phần trong $w$, toàn bộ thành phần đều được cập nhật theo gradient tương ứng.

### 5.5. Chọn tốc độ học và đọc learning curve
Tốc độ học quá nhỏ khiến mỗi bước ngắn và quá trình giảm cost chậm. Tốc độ quá lớn có thể vượt qua vùng cost thấp, gây dao động hoặc không hội tụ. Giá trị phù hợp thường làm cost giảm đều và ổn định. Cần thử các giá trị khác nhau và theo dõi kết quả; khi đánh giá lựa chọn mô hình, dùng tập validation (tập kiểm định) riêng thay vì tập kiểm tra cuối cùng.

**Learning curve** (đường học) vẽ cost theo vòng lặp huấn luyện. Đường giảm chậm gợi ý tốc độ học nhỏ; đường dao động gợi ý tốc độ học lớn hoặc cập nhật chưa ổn định; đường giảm rồi gần như phẳng có thể cho thấy mô hình đã hội tụ. Đường cong là công cụ chẩn đoán tiến trình, không tự nó chứng minh mô hình sẽ phân loại tốt ảnh chưa thấy.

| Khía cạnh | 0/1 loss | Cross entropy |
|---|---|---|
| Đo lường | Đúng hoặc sai sau ngưỡng | Mức phù hợp của xác suất với nhãn |
| Đạo hàm | Rời rạc, không trơn | Liên tục trong miền xác suất hợp lệ |
| Vai trò | Dễ diễn giải số lỗi | Tạo tín hiệu tối ưu bằng gradient |
| Ví dụ | Hai dự đoán cùng sai có loss 1 | Sai với xác suất rất tự tin bị phạt lớn hơn |

Quy trình huấn luyện có thể hình dung như sau:

```mermaid
flowchart LR
A["Ảnh và nhãn"] --> B["Đặc trưng x"]
B --> C["Tính z = w·x + b"]
C --> D["Sigmoid thành xác suất"]
D --> E["Tính cross entropy và cost"]
E --> F["Gradient cập nhật w, b"]
F --> C
```

## 6. Giải thích chi tiết
Gradient descent không tìm đường biên bằng cách thử ngẫu nhiên mọi giá trị $w,b$. Nó dùng độ dốc của cost để chọn hướng đi có khả năng làm cost giảm tại vị trí hiện tại. Có thể hình dung cost như một bề mặt hình chảo úp: tham số là vị trí trên bề mặt, còn gradient chỉ hướng cost tăng nhanh nhất. Đi ngược gradient là trượt xuống vùng thấp hơn. Hình dung này hữu ích, nhưng bề mặt thực tế có thể phức tạp hơn một chiếc chảo hoàn hảo; một bước chỉ đảm bảo hướng giảm cục bộ khi bước đủ nhỏ và phép tính phù hợp.

Khi tính gradient trên cả tập dữ liệu, mỗi mẫu đóng góp một phần vào đạo hàm. Các mẫu có đặc trưng khác nhau có thể kéo tham số theo những hướng khác nhau; phép trung bình tạo ra một cập nhật chung. Do đó cost thấp hơn là mục tiêu tối ưu hóa, còn chất lượng phân loại trên ảnh mới vẫn cần được đánh giá riêng. Mô hình có thể khớp tập huấn luyện tốt nhưng tổng quát hóa kém; vấn đề này sẽ được xét kỹ hơn trong bài tiếp theo.

> [!TIP] Theo dõi cost
> Ghi lại cost theo vòng lặp trên tập huấn luyện để quan sát xu hướng. Nếu đường cong bất thường, kiểm tra tốc độ học, dữ liệu và phép tính gradient trước khi kết luận mô hình không thể học.

> [!WARNING] Validation và test
> Dùng validation để chọn tốc độ học hoặc cấu hình. Tập test nên được giữ lại để đánh giá cuối cùng; dùng nó lặp đi lặp lại trong lựa chọn sẽ khiến đánh giá không còn độc lập.

Trong các ví dụ khái niệm, người ta có thể vẽ cost theo $b$ khi giữ $w$ cố định: chẳng hạn $b=1$ làm sai 3 điểm, $b=2$ làm sai 2 điểm, còn $b=3$ phân loại đúng hết. Khi ấy cost giảm theo những con số lỗi đã nêu nếu đang dùng tổng loss 0/1. Nếu dùng cost trung bình, các giá trị là $3/m$, $2/m$ và 0. Đây là lát cắt một chiều của bài toán; khi đồng thời học nhiều thành phần của $w$ và $b$, cost là bề mặt nhiều chiều.

## 7. Ví dụ minh họa
Giả sử ta phân loại ảnh có hay không có vật thể, và nhãn ảnh đang xét là $y=1$. Mô hình hiện tại dự đoán $\hat{y}=0,8$. Với cross entropy, loss là $-\log(0,8)$, xấp xỉ 0,223 tính tay. Nếu dự đoán $0,2$ cho cùng nhãn, loss là $-\log(0,2)$, xấp xỉ 1,609 tính tay: mô hình vừa sai hướng vừa khá tự tin nên bị phạt nhiều hơn.

Các bước huấn luyện:
1. Từ ảnh, tạo vector đặc trưng $x$; tính $z=w\cdot x+b$.
2. Dùng sigmoid để tính xác suất $\hat{y}$, rồi đối chiếu với nhãn $y=1$ bằng cross entropy.
3. Tính gradient của cost trên các mẫu huấn luyện. Nếu gradient theo một trọng số dương, cập nhật trọng số ấy theo hướng giảm.
4. Nhân gradient với tốc độ học rồi trừ khỏi tham số. Lặp lại; cost được ghi theo từng vòng để quan sát đường học.
5. Kiểm tra lựa chọn tốc độ học trên validation, sau đó dùng cấu hình đã chọn để đánh giá ảnh chưa dùng trong huấn luyện.

Điểm cốt lõi là mô hình không chỉ nhận tín hiệu “sai”. Cross entropy cho biết dự đoán sai tự tin đến đâu, nhờ đó đạo hàm có thể hướng dẫn thay đổi tham số.

## 8. Thực hành
Một bộ phân loại đang dùng cost trung bình với loss 0/1 trên $m=10$ ảnh. Hãy tự làm: (a) tính cost khi sai 3 ảnh, sai 1 ảnh và đúng hết; (b) nêu hướng thay đổi một tham số nếu đạo hàm cost theo tham số đó bằng số âm; (c) mô tả dấu hiệu trên learning curve khi tốc độ học quá lớn.

- [ ] Phân biệt tổng loss với cost trung bình.
- [ ] Dùng quy tắc trừ đạo hàm để xác định hướng cập nhật.
- [ ] Nối dao động của cost với tốc độ học có thể quá lớn.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

(a) Cost lần lượt là $3/10=0,3$, $1/10=0,1$ và 0. (b) Vì cập nhật là tham số trừ tốc độ học nhân đạo hàm, đạo hàm âm làm tham số tăng. (c) Cost có thể dao động và không giảm đều do bước cập nhật vượt qua vùng thấp.
</details>

## 9. Những lỗi thường gặp
- **Nhầm loss với cost** — loss đo một mẫu; cost gom loss của nhiều mẫu, thường lấy trung bình.
- **Nhầm tổng lỗi với cost trung bình** — ba lỗi có tổng loss bằng 3 nhưng cost trung bình là $3/m$.
- **Nhầm xác suất với nhãn dự đoán** — $\hat{y}$ là xác suất; nhãn 0/1 chỉ có sau khi áp ngưỡng quyết định.
- **Nhầm giảm training cost với tổng quát hóa tốt** — cost trên tập huấn luyện không thay thế đánh giá trên dữ liệu giữ riêng.

## 10. Giải thích bằng lời của bạn
Hãy tự viết ngắn gọn câu trả lời cho bốn gợi ý sau:
1. Vì sao 0/1 loss khó dùng để cập nhật tham số bằng gradient descent?
2. Cross entropy phân biệt dự đoán xác suất đúng và sai như thế nào?
3. Tốc độ học xuất hiện ở đâu trong công thức cập nhật và ảnh hưởng ra sao?
4. Learning curve cho biết điều gì, và điều gì nó không thể kết luận một mình?

## 11. Câu hỏi ôn tập

### Câu 1
Trong hồi quy logistic nhị phân, sigmoid nhận đầu vào nào?

A. Nhãn thật của toàn bộ tập dữ liệu  
B. Tổng $w\cdot x+b$ của một mẫu  
C. Cost sau khi lấy trung bình  
D. Tốc độ học nhân số mẫu  

**Đáp án:** B. **Giải thích:** Sigmoid biến điểm số tuyến tính $z=w\cdot x+b$ thành xác suất; các đại lượng còn lại không phải đầu vào trực tiếp của sigmoid.

### Câu 2
Một tập có $m$ mẫu, trong đó mô hình sai 2 mẫu. Với cost trung bình và loss 0/1, công thức nào đúng?

A. $2m$  
B. $m/2$  
C. $2/m$  
D. $1-2/m$  

**Đáp án:** C. **Giải thích:** Tổng loss là 2 và lấy trung bình trên $m$ mẫu cho $2/m$.

### Câu 3
Đạo hàm của cost theo tham số $b$ tại vị trí hiện tại là số dương. Gradient descent sẽ làm gì với $b$?

A. Giảm $b$ một lượng phụ thuộc tốc độ học và đạo hàm  
B. Tăng $b$ bằng đúng một đơn vị bất kể tốc độ học  
C. Giữ nguyên $b$ vì đạo hàm không phải cost  
D. Đổi dấu nhãn trước khi cập nhật  

**Đáp án:** A. **Giải thích:** Quy tắc $b\leftarrow b-\eta\,\partial J/\partial b$ làm $b$ giảm khi đạo hàm dương và $\eta$ dương.

### Câu 4
Tốc độ học quá lớn có thể gây ra những biểu hiện nào? (chọn nhiều)

A. Cost nhất thiết bằng 0 ngay sau một bước  
B. Mọi dự đoán đều thành xác suất 0,5  
C. Đường học có thể dao động thay vì giảm ổn định  
D. Quá trình có thể không hội tụ do bước cập nhật quá xa  

**Đáp án:** C, D. **Giải thích:** Bước quá lớn có thể vượt qua vùng cost thấp, gây dao động hoặc không hội tụ; nó không đảm bảo cost bằng 0 hay xác suất cố định.

### Câu 5
Đúng hay sai: Cross entropy có thể phạt mạnh một dự đoán tự tin nhưng đặt xác suất thấp cho nhãn đúng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Với nhãn 1, xác suất dự đoán càng gần 0 thì $-\log(\hat{y})$ càng lớn; trường hợp nhãn 0 cũng có tính chất đối xứng.

### Câu 6
Nếu cost giảm rất chậm qua nhiều vòng lặp, một khả năng cần kiểm tra là gì?

A. Tốc độ học quá lớn làm đường cong dao động  
B. Tốc độ học quá nhỏ khiến bước cập nhật ngắn  
C. Nhãn nhị phân có nhiều hơn hai lớp  
D. Sigmoid đã biến đặc trưng thành ảnh màu  

**Đáp án:** B. **Giải thích:** Tốc độ học nhỏ thường làm cập nhật ngắn và quá trình giảm cost chậm; đây là dấu hiệu để kiểm tra, không phải kết luận duy nhất.

### Câu 7
Vì sao cross entropy thích hợp để tối ưu hồi quy logistic hơn 0/1 loss? Trả lời ngắn.

**Đáp án:** Cross entropy đánh giá xác suất dự đoán, phạt mạnh dự đoán sai nhưng tự tin, và có dạng liên tục khả vi để gradient descent dùng đạo hàm cập nhật tham số. 0/1 loss chỉ đổi giữa đúng và sai, không tạo tín hiệu trơn hữu ích.

## 12. Tóm tắt kiến thức
- $w$ và $b$ xác định điểm số, xác suất dự đoán và đường biên quyết định.
- Loss đo một mẫu; cost tổng hợp nhiều mẫu, thường bằng trung bình loss.
- Cross entropy cung cấp tín hiệu khả vi và phản ánh độ tự tin của xác suất dự đoán.
- Gradient descent cập nhật tham số ngược chiều gradient; tốc độ học quyết định độ dài bước.
- Learning curve giúp theo dõi tốc độ giảm cost và dấu hiệu hội tụ, nhưng không thay cho đánh giá trên dữ liệu giữ riêng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa *Introduction to Computer Vision and Image Processing* (IBM).
- Logistic Regression và Binary Cross-Entropy.
- Gradient Descent và Learning Curves.

## 14. Bài học tiếp theo
Tiếp tục với [Mini-batch gradient descent và overfitting](./05-mini-batch-gradient-descent-va-overfitting.md) để tìm hiểu cách cập nhật theo từng nhóm ảnh và cách nhận biết khi mô hình học thuộc dữ liệu huấn luyện.
