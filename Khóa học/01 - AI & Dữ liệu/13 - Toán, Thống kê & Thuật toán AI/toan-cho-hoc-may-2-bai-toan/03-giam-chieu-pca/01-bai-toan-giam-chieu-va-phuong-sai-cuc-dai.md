---
id: "toan-hoc-may-2--11"
title: "Bài toán giảm chiều và phương sai cực đại"
description: "Giải thích vì sao cần giảm chiều và thiết lập cách biểu diễn dữ liệu bằng một không gian con giữ lại nhiều biến thiên nhất."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "pca", "giam-chieu", "dai-so-tuyen-tinh"]
objectives:
  - "Giải thích động cơ giảm chiều và khái niệm cấu trúc nội tại thấp chiều."
  - "Mô tả phép mã hóa và tái tạo dữ liệu bằng một cơ sở trực chuẩn."
  - "So sánh số chiều gốc, số chiều mã và không gian con biểu diễn."
  - "Vận dụng phương sai để giải thích tiêu chí giữ thông tin của PCA."
prerequisites:
  - "Ôn tập: Hồi quy tuyến tính"
assessment: true
---

# Bài toán giảm chiều và phương sai cực đại

> [!SUMMARY] Tóm tắt nhanh
> Bài này đặt bài toán nén dữ liệu bằng một không gian con có ít chiều hơn, đồng thời giữ lại phần biến thiên quan trọng. Đây là nền tảng để hiểu vì sao PCA chọn các hướng có phương sai lớn.

## 1. Tổng quan

Ảnh, văn bản hoặc dữ liệu cảm biến có thể được mô tả bằng rất nhiều tọa độ, nhưng nhiều tọa độ lặp lại thông tin hoặc cùng thay đổi theo một cấu trúc chung. Làm việc trực tiếp với biểu diễn lớn khiến việc lưu trữ, trực quan hóa và diễn giải trở nên khó khăn. Giảm chiều tìm một biểu diễn gọn hơn để tiện phân tích mà cố gắng không làm mất nhiều thông tin. Trong module này, ta bắt đầu bằng bài toán và tiêu chí phương sai; bài tiếp theo sẽ phát triển góc nhìn phép chiếu và cách tìm không gian thành phần chính.

## 2. Mục tiêu học tập

- [ ] Giải thích động cơ giảm chiều và khái niệm cấu trúc nội tại thấp chiều.
- [ ] Mô tả phép mã hóa và tái tạo dữ liệu bằng một cơ sở trực chuẩn.
- [ ] So sánh số chiều gốc, số chiều mã và không gian con biểu diễn.
- [ ] Vận dụng phương sai để giải thích tiêu chí giữ thông tin của PCA.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Hồi quy tuyến tính](../02-hoi-quy-tuyen-tinh/05-on-tap-hoi-quy-tuyen-tinh.md). Cần nhớ véc-tơ có thể được viết theo tọa độ trong một cơ sở, và một ma trận có thể biến đổi véc-tơ. Ta cũng dùng khái niệm phương sai: nó đo mức độ dữ liệu phân tán quanh trung bình.

## 4. Thử đoán trước

1. Nếu hai tọa độ của dữ liệu gần như luôn tăng giảm cùng nhau, ta có thể lưu chúng độc lập mà không dư thừa không?
2. Khi buộc chỉ giữ một hướng trong mặt phẳng, nên ưu tiên hướng dữ liệu trải rộng hay hướng dữ liệu co cụm?
3. Nếu bỏ một chiều, phép tái tạo có nhất thiết giống hoàn toàn dữ liệu ban đầu không?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao giảm chiều?

**Dimensionality reduction** (giảm chiều) là tìm cách biểu diễn dữ liệu bằng ít tọa độ hơn. Một ảnh màu kích thước $640\times480$ có hơn một triệu giá trị màu nếu xem mỗi điểm ảnh có ba kênh là một tọa độ. Dữ liệu loại này khó vẽ trong không gian gốc, tốn bộ nhớ, và khó nhận ra cấu trúc bằng mắt.

Tuy vậy, số tọa độ lớn không đồng nghĩa với số hướng biến thiên độc lập cũng lớn. Dữ liệu có thể **overcomplete** (dư thừa biểu diễn): nhiều chiều có thể được giải thích bằng tổ hợp của chiều khác. Các chiều tương quan thường cùng biến đổi, khiến dữ liệu tập trung gần một không gian con thấp chiều. Giảm chiều khai thác cấu trúc đó như một cách nén, tương tự mục tiêu chung của JPEG với ảnh hoặc MP3 với âm thanh: lưu một biểu diễn gọn hơn với tổn thất có kiểm soát.

### 5.2. PCA và dữ liệu tập trung quanh một không gian con

**Principal component analysis**, viết tắt **PCA** (phân tích thành phần chính), là phương pháp giảm chiều tuyến tính. Phương pháp này được Pearson đề xuất năm 1901 và Hotelling năm 1933; hơn một thế kỷ sau, nó vẫn phổ biến trong nén dữ liệu và trực quan hóa. PCA cũng giúp nhận diện mẫu đơn giản, nhân tố tiềm ẩn và cấu trúc trong dữ liệu nhiều chiều. Trong xử lý tín hiệu, PCA còn được gọi là **Karhunen–Loève transform** (biến đổi Karhunen–Loève).

Giả sử dữ liệu hai chiều nằm thành một dải hẹp nghiêng. Dữ liệu không nằm chính xác trên một đường thẳng, nhưng biến thiên vuông góc với dải nhỏ. Ta có thể xấp xỉ mỗi điểm bằng vị trí của nó trên đường đại diện, gần như không mất mát. Khi đó hai tọa độ gốc được thay bằng một tọa độ dọc theo đường.

### 5.3. Mã hóa trong không gian thấp chiều

Gọi dữ liệu đã được định tâm là $x_n\in\mathbb{R}^D$, trong đó $n=1,\ldots,N$. Định tâm nghĩa là trung bình dữ liệu bằng véc-tơ không. Ta muốn tìm không gian con $U\subseteq\mathbb{R}^D$ có số chiều $M<D$.

Chọn các véc-tơ cơ sở $b_1,\ldots,b_M$ và ghép chúng thành ma trận $B=[b_1,\ldots,b_M]\in\mathbb{R}^{D\times M}$. Các cột của $B$ được giả sử trực chuẩn: $b_i^\top b_j=0$ khi $i\ne j$ và $b_i^\top b_i=1$. Mã của điểm $x_n$ là $z_n=B^\top x_n\in\mathbb{R}^M$. Mã chỉ giữ tọa độ của điểm theo những hướng đã chọn.

Tái tạo điểm trong không gian gốc bằng $\tilde{x}_n=Bz_n=BB^\top x_n$. Vì các cột trực chuẩn, $BB^\top$ là phép chiếu lên không gian con do chúng sinh ra. Bản tái tạo vẫn có $D$ tọa độ để so sánh với dữ liệu cũ, nhưng chỉ có $M$ bậc tự do.

### 5.4. Ví dụ về tọa độ và số chiều

Trong $\mathbb{R}^2$, véc-tơ $[5,3]^\top$ được viết là $5e_1+3e_2$, với $e_1=[1,0]^\top$ và $e_2=[0,1]^\top$. Nếu chỉ xét các véc-tơ dạng $[0,z]^\top$, ta chỉ cần lưu số $z$. Tập này là $\operatorname{span}(e_2)$, có một véc-tơ cơ sở nên có số chiều một, dù mỗi véc-tơ vẫn được viết bằng hai tọa độ trong không gian gốc.

| Khái niệm | Ký hiệu hoặc không gian | Vai trò |
|---|---|---|
| Dữ liệu gốc | $x_n\in\mathbb{R}^D$ | Điểm ban đầu |
| Mã thấp chiều | $z_n=B^\top x_n\in\mathbb{R}^M$ | Tọa độ được lưu |
| Không gian biểu diễn | $U=\operatorname{span}(b_1,\ldots,b_M)$ | Tập các điểm tái tạo |
| Điểm tái tạo | $\tilde{x}_n=Bz_n\in\mathbb{R}^D$ | Xấp xỉ trong không gian gốc |

### 5.5. Phương sai như lượng biến thiên cần giữ

Với dữ liệu đã định tâm, ma trận hiệp phương sai mẫu theo quy ước chia cho $N$ là $S=\frac{1}{N}\sum_{n=1}^N x_nx_n^\top$. Ma trận này mô tả mức độ biến thiên trên từng hướng và quan hệ biến thiên giữa các tọa độ. Một hướng có phương sai lớn là hướng mà điểm dữ liệu phân tán nhiều; giữ hướng ấy thường giữ lại nhiều biến thiên hơn.

PCA chọn một không gian con thấp chiều để dữ liệu chiếu lên đó có tổng phương sai lớn nhất. Đây là một tiêu chí giữ thông tin, không phải cam kết giữ mọi thông tin hữu ích cho mọi nhiệm vụ. Cách nhìn tương đương qua sai số tái tạo sẽ được phát triển ở bài tiếp theo.

### 5.6. Luồng biểu diễn

```mermaid
flowchart LR
A["Dữ liệu gốc x trong R mũ D"] --> B["Chiếu bằng B chuyển vị"]
B --> C["Mã z trong R mũ M"]
C --> D["Tái tạo bằng B"]
D --> E["Xấp xỉ x trong không gian gốc"]
```

## 6. Giải thích chi tiết

Khi các chiều tương quan, một tọa độ có thể dự đoán một phần tọa độ khác. Ví dụ minh họa: một thiết bị đo nhiệt độ ở nhiều vị trí gần nhau có thể cho các tín hiệu cùng tăng giảm; lưu tất cả tín hiệu đầy đủ có thể chứa phần dư thừa. Không gian con thấp chiều mô tả các mẫu biến đổi chung, còn mã $z_n$ ghi vị trí của quan sát trong không gian đó.

Trực chuẩn hóa giúp phép mã hóa và tái tạo gọn: $B^\top B=I_M$, nên tọa độ mã được lấy bằng tích vô hướng với từng hướng cơ sở. Tái tạo $BB^\top x$ là phép chiếu trực giao. Nếu $x$ nằm đúng trong $U$, phép chiếu khôi phục chính xác; nếu không, phần vuông góc với $U$ bị bỏ đi.

> [!TIP] Mẹo
> Hãy phân biệt số chiều không gian chứa dữ liệu với số chiều của không gian con mà ta dùng để mô tả dữ liệu. Một điểm trong $\mathbb{R}^D$ có thể được xấp xỉ bằng chỉ $M$ hệ số.

> [!WARNING] Giới hạn
> Phương sai lớn đo biến thiên, không tự động đo mức độ liên quan đến nhãn hay mục tiêu dự đoán. Một chiều biến thiên nhỏ vẫn có thể quan trọng cho phân loại hoặc phát hiện bất thường.

> [!NOTE] Quy ước
> Ở đây dữ liệu được giả sử đã định tâm và ma trận hiệp phương sai dùng mẫu số $N$. Một số quy ước thống kê dùng $N-1$; điều đó đổi hệ số quy mô nhưng không đổi các hướng riêng của ma trận.

## 7. Ví dụ minh họa

Giả sử một bộ dữ liệu có hai đặc trưng đã định tâm là mức hoạt động buổi sáng và buổi chiều. Các điểm tạo thành một dải hẹp nghiêng: khi đặc trưng thứ nhất cao hơn trung bình, đặc trưng thứ hai thường cũng cao hơn.

1. Hai tọa độ có quan hệ nên một phần thông tin bị lặp. Ta đặt $D=2$.
2. Muốn nén xuống một chiều, đặt $M=1$ và chọn một véc-tơ đơn vị $b_1$ theo hướng dọc dải. Ma trận cơ sở là $B=b_1$.
3. Với một quan sát $x$, mã là số duy nhất $z=b_1^\top x$. Đây là vị trí có dấu dọc theo hướng đại diện.
4. Tái tạo là $\tilde{x}=b_1z=b_1b_1^\top x$. Điểm tái tạo nằm trên đường sinh bởi $b_1$.
5. Nếu dải hẹp, khoảng cách từ các quan sát đến đường nhỏ, nên một mã có thể giữ phần lớn biến thiên. PCA tìm hướng sao cho phương sai chiếu lớn nhất; phép chiếu làm rơi biến thiên vuông góc với hướng ấy.

Ở đây không cần giả định hai đặc trưng có cùng đơn vị hoặc cùng độ quan trọng. Trong thực tế, chuẩn hóa thang đo có thể cần thiết, nhưng lựa chọn đó thuộc quy trình xử lý dữ liệu sẽ được xét sau.

## 8. Thực hành

Cho $x=[2,1]^\top$ và cơ sở một chiều $B=b$ với $b=\frac{1}{\sqrt{2}}[1,1]^\top$. Hãy tìm mã $z=b^\top x$ và điểm tái tạo $\tilde{x}=bz$. Sau đó mô tả chiều nào bị mất khi chiếu.

- [ ] Kiểm tra $b^\top b=1$.
- [ ] Tính tích vô hướng để tìm $z$.
- [ ] Nhân $b$ với $z$ để tìm $\tilde{x}$.
- [ ] Nêu ý nghĩa của phần chênh lệch $x-\tilde{x}$.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ta có $b^\top b=(1+1)/2=1$. Mã là $z=3/\sqrt{2}$. Do đó $\tilde{x}=[3/2,3/2]^\top$. Phần chênh lệch là $[1/2,-1/2]^\top$, vuông góc với hướng $[1,1]^\top$; phép chiếu bỏ biến thiên theo hướng này.

</details>

## 9. Những lỗi thường gặp

- **Nhầm số tọa độ với số chiều nội tại** — điểm tái tạo vẫn nằm trong $\mathbb{R}^D$, nhưng có thể chỉ cần $M$ hệ số để biểu diễn.
- **Nhầm mã với điểm tái tạo** — $z$ là véc-tơ tọa độ thấp chiều; $Bz$ là véc-tơ trong không gian gốc.
- **Nhầm phương sai lớn với ý nghĩa dự đoán** — phương sai là tiêu chí không giám sát, không sử dụng nhãn.
- **Nhầm phép chiếu với khôi phục chính xác** — chỉ điểm nằm trong không gian con mới được tái tạo nguyên vẹn.

## 10. Giải thích bằng lời của bạn

1. Vì sao dữ liệu có nhiều tọa độ vẫn có thể có cấu trúc thấp chiều?
2. Bạn sẽ giải thích mã $z=B^\top x$ cho người mới học như thế nào?
3. Vì sao các véc-tơ cơ sở của PCA thường được yêu cầu trực chuẩn?
4. Trong tình huống nào giữ phương sai lớn có thể chưa đủ cho mục tiêu học máy?

## 11. Câu hỏi ôn tập

### Câu 1

Một mục tiêu chính của giảm chiều là gì?

A. Biểu diễn dữ liệu gọn hơn bằng cách khai thác dư thừa  
B. Tạo thêm tọa độ để dữ liệu phân tán rộng hơn  
C. Bảo đảm mọi quan sát được tái tạo chính xác  
D. Thay mọi bài toán học máy bằng hồi quy tuyến tính  

**Đáp án:** A. **Giải thích:** Giảm chiều tìm biểu diễn ít tọa độ hơn và cố giữ thông tin; không bảo đảm tái tạo chính xác.

### Câu 2

Với $B\in\mathbb{R}^{D\times M}$ có các cột trực chuẩn, biểu thức nào là mã của $x\in\mathbb{R}^D$?

A. $Bx\in\mathbb{R}^M$  
B. $B^\top x\in\mathbb{R}^M$  
C. $BB^\top x\in\mathbb{R}^M$  
D. $B^\top Bx\in\mathbb{R}^D$  

**Đáp án:** B. **Giải thích:** $B^\top$ có kích thước $M\times D$, nên mã là $M$ chiều.

### Câu 3

Điểm tái tạo từ mã $z=B^\top x$ được tính thế nào?

A. $B^\top z$  
B. $B+B^\top$  
C. $Bz=BB^\top x$  
D. $B^\top Bz$  

**Đáp án:** C. **Giải thích:** Nhân mã với các véc-tơ cơ sở đưa biểu diễn về không gian gốc.

### Câu 4

Trong PCA, khi chọn một hướng giữ lại, mục tiêu phương sai cực đại có nghĩa gì?

A. Chọn hướng vuông góc với mọi điểm dữ liệu  
B. Chọn hướng có tọa độ trung bình lớn nhất  
C. Chọn hướng có số phần tử bằng không lớn nhất  
D. Chọn hướng mà các hình chiếu phân tán mạnh nhất  

**Đáp án:** D. **Giải thích:** Phương sai lớn biểu thị dữ liệu trải rộng trên hướng đó.

### Câu 5

Chọn nhiều: Những phát biểu nào đúng về mã và tái tạo trong PCA?

A. $z=B^\top x$ là mã thấp chiều  
B. $BB^\top x$ là phép chiếu lên không gian cột của $B$  
C. Nếu $M<D$, mọi điểm đều được tái tạo chính xác  
D. Các cột trực chuẩn thỏa $B^\top B=I_M$  

**Đáp án:** A, B, D. **Giải thích:** Mã là tọa độ trong cơ sở; tích $BB^\top$ chiếu lên không gian con; trực chuẩn cho tích trong bằng ma trận đơn vị. Khi $M<D$, thường có phần bị loại bỏ.

### Câu 6

Đúng hay sai: Một hướng có phương sai lớn nhất thiết là hướng quan trọng nhất để dự đoán nhãn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** PCA không dùng nhãn; biến thiên lớn không đảm bảo liên quan đến mục tiêu dự đoán.

### Câu 7

Trong không gian $\mathbb{R}^2$, vì sao tập các véc-tơ dạng $[0,z]^\top$ có số chiều một?

**Đáp án:** Mọi véc-tơ trong tập đều là bội vô hướng của $e_2=[0,1]^\top$. Vì vậy tập được sinh bởi một véc-tơ cơ sở và có số chiều một.

### Câu 8

Một nhóm lưu dữ liệu $x\in\mathbb{R}^D$ bằng mã $z\in\mathbb{R}^M$, với $M<D$. Hãy nêu một lợi ích và một giới hạn của cách làm này.

**Đáp án:** Mã có ít tọa độ hơn nên biểu diễn gọn và thuận tiện cho trực quan hóa hoặc lưu trữ. Giới hạn là phần dữ liệu ngoài không gian con có thể bị mất, và phương sai giữ lại không nhất thiết là thông tin phù hợp nhất cho mọi nhiệm vụ.

## 12. Tóm tắt kiến thức

- Giảm chiều tìm biểu diễn gọn bằng cách khai thác dư thừa và tương quan.
- PCA là phương pháp giảm chiều tuyến tính, còn được gọi là biến đổi Karhunen–Loève trong xử lý tín hiệu.
- Với cơ sở trực chuẩn $B$, mã là $z=B^\top x$ và điểm tái tạo là $BB^\top x$.
- Số chiều của mã $M$ thấp hơn số chiều gốc $D$, trong khi điểm tái tạo vẫn ở không gian gốc.
- PCA ưu tiên không gian con giữ phương sai lớn; tiêu chí này có giới hạn khi mục tiêu phụ thuộc nhãn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Toán cho học máy II: bốn bài toán trung tâm
- Mathematics for Machine Learning; Principal Component Analysis; phép chiếu trực giao; ma trận hiệp phương sai

## 14. Bài học tiếp theo

[ Góc nhìn phép chiếu và tìm không gian thành phần chính](./02-goc-nhin-phep-chieu-va-tim-khong-gian-thanh-phan.md) trình bày cách nối tiêu chí phương sai với phép chiếu và bài toán tìm các hướng thành phần chính.
