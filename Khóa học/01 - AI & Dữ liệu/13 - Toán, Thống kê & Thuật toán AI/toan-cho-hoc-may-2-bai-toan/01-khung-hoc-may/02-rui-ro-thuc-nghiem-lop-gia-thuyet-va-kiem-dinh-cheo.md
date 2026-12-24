---
id: "toan-hoc-may-2--02"
title: "Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo"
description: "Giải thích cách biểu diễn chất lượng dự đoán bằng rủi ro thực nghiệm, chọn lớp hàm và đánh giá khả năng khái quát hóa bằng kiểm định chéo."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["machine-learning", "empirical-risk", "cross-validation"]
objectives:
  - "Giải thích vai trò của lớp giả thuyết và hàm mất mát trong học có giám sát."
  - "Tính rủi ro thực nghiệm từ các dự đoán và giá trị mục tiêu."
  - "So sánh huấn luyện, dự đoán và lựa chọn siêu tham số."
  - "Mô tả cách kiểm định chéo hỗ trợ đánh giá mô hình trên dữ liệu chưa thấy."
prerequisites:
  - "Dữ liệu, mô hình và ý nghĩa của việc học"
assessment: true
---

# Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo
> [!SUMMARY] Tóm tắt nhanh
> Bài này xây dựng cách đo lỗi trên dữ liệu huấn luyện và giải thích vì sao mô hình cần được đánh giá trên dữ liệu chưa dùng để khớp tham số. Ta cũng phân biệt lớp hàm, mất mát, tham số và siêu tham số để thiết kế phép so sánh đáng tin cậy.

## 1. Tổng quan
Một mô hình có thể khớp tốt các ví dụ đã thấy nhưng dự đoán kém cho ví dụ mới. Để nói chính xác “khớp tốt”, ta cần chọn các hàm dự đoán được phép dùng và một thước đo lỗi. Rủi ro thực nghiệm là trung bình mất mát trên tập huấn luyện; nó giúp đặt việc học thành bài toán tối ưu. Kiểm định chéo cung cấp cách ước lượng hiệu năng ngoài mẫu và hỗ trợ chọn cấu hình, nội dung nối tiếp từ bài “Dữ liệu, mô hình và ý nghĩa của việc học”.

## 2. Mục tiêu học tập
- [ ] Giải thích vai trò của lớp giả thuyết và hàm mất mát trong học có giám sát.
- [ ] Tính rủi ro thực nghiệm từ các dự đoán và giá trị mục tiêu.
- [ ] So sánh huấn luyện, dự đoán và lựa chọn siêu tham số.
- [ ] Mô tả cách kiểm định chéo hỗ trợ đánh giá mô hình trên dữ liệu chưa thấy.

## 3. Kiến thức cần chuẩn bị
Nên đọc “Dữ liệu, mô hình và ý nghĩa của việc học” tại [đây](./01-du-lieu-mo-hinh-va-y-nghia-cua-viec-hoc.md). Cần nhớ rằng một ví dụ có véc-tơ đặc trưng $x$ và nhãn $y$, còn bộ dự đoán biến đầu vào thành đầu ra. Trong hồi quy, nhãn thường là số thực.

## 4. Thử đoán trước
1. Nếu một mô hình có lỗi huấn luyện rất thấp, điều đó có đảm bảo lỗi trên dữ liệu mới cũng thấp không?
2. Vì sao hai mô hình có thể cần so sánh bằng cùng một hàm mất mát?
3. Kiểm định chéo đang thay thế việc huấn luyện hay mô phỏng việc đánh giá trên dữ liệu mới?

## 5. Kiến thức cốt lõi

### 5.1. Ba giai đoạn của một quy trình học
**Prediction** (dự đoán) dùng mô hình đã cố định để xử lý đầu vào chưa thấy. **Training** (huấn luyện) điều chỉnh tham số dựa trên dữ liệu huấn luyện. **Hyperparameter tuning** (điều chỉnh siêu tham số) chọn cấu trúc hoặc thiết lập cấp cao, chẳng hạn số thành phần của mô hình.

Với mô hình xác suất, giai đoạn dự đoán thường được gọi là **inference** (suy luận). Tên gọi “suy luận” đôi khi cũng được dùng cho việc ước lượng tham số; vì vậy nên nói rõ đang chỉ thao tác nào. Tham số thường được tối ưu trực tiếp, còn siêu tham số thường được chọn qua tìm kiếm hoặc so sánh cấu hình. Ranh giới này có phần quy ước.

### 5.2. Lớp giả thuyết
**Hypothesis class** (lớp giả thuyết) là tập các hàm mà thuật toán được phép chọn làm bộ dự đoán. Với $N$ ví dụ có nhãn $(x_n,y_n)$, ta tìm hàm $f(x,\theta)$ sao cho $f(x_n,\theta)$ gần $y_n$.

Một lựa chọn trong hồi quy là các hàm affine. Thêm đặc trưng hằng $x^{(0)}=1$ vào véc-tơ đầu vào, ta viết gọn $f(x,\theta)=\theta^\top x$; tương đương với $\theta_0+\sum_{d=1}^{D}\theta_dx^{(d)}$. Mô hình tuyến tính theo đặc trưng gốc có thể không diễn tả được mọi quan hệ phi tuyến. Có thể mở rộng biểu diễn bằng đặc trưng phi tuyến hoặc dùng lớp hàm phi tuyến; đổi lại việc tìm mô hình tốt có thể phức tạp hơn.

### 5.3. Hàm mất mát và rủi ro thực nghiệm
**Loss function** (hàm mất mát) $\ell(y,\hat y)$ gán một số không âm cho sai khác giữa nhãn thật và dự đoán. **Empirical risk** (rủi ro thực nghiệm) là trung bình mất mát trên $N$ ví dụ:

$$R_{\mathrm{emp}}(f,X,y)=\frac{1}{N}\sum_{n=1}^{N}\ell(y_n,\hat y_n),\qquad \hat y_n=f(x_n,\theta).$$

Nguyên tắc **empirical risk minimization** (tối thiểu hóa rủi ro thực nghiệm, ERM) chọn tham số làm đại lượng này nhỏ. Cách đo lỗi phụ thuộc bài toán: với hồi quy, bình phương sai số là một lựa chọn quen thuộc. Ký hiệu $X$ thường gom các hàng đầu vào và $y$ gom các nhãn.

Giả định thường gặp là các cặp $(x_n,y_n)$ độc lập và cùng phân phối (**independent and identically distributed**, i.i.d.). Khi đó, trung bình mẫu có thể đại diện cho trung bình trong quần thể tốt hơn so với dữ liệu phụ thuộc có hệ thống. Trong dữ liệu chuỗi thời gian hay dữ liệu theo nhóm, giả định i.i.d. có thể không phù hợp; cách chia dữ liệu cần tôn trọng cấu trúc đó.

### 5.4. Khái quát hóa và lựa chọn mô hình
Mục tiêu cuối là hiệu năng trên dữ liệu tương lai, chứ không chỉ khớp tập huấn luyện. **Cross-validation** (kiểm định chéo) chia dữ liệu thành các phần, lần lượt giữ một phần để đánh giá và dùng phần còn lại để huấn luyện. Trung bình các kết quả đánh giá giúp so sánh cấu hình khi dữ liệu hữu hạn.

**Model selection** (lựa chọn mô hình) là chọn giữa các cấu trúc hoặc siêu tham số. Nếu dùng chính dữ liệu kiểm tra cuối cùng để liên tục chọn cấu hình, kết quả cuối có thể bị lạc quan. **Nested cross-validation** (kiểm định chéo lồng nhau) dùng vòng trong để chọn cấu hình và vòng ngoài để ước lượng hiệu năng của quy trình lựa chọn.

| Thành phần | Câu hỏi trả lời | Ví dụ |
|---|---|---|
| Lớp giả thuyết | Cho phép dạng hàm nào? | Hàm affine |
| Hàm mất mát | Một dự đoán sai bao nhiêu? | Bình phương sai số |
| Tham số | Hàm cụ thể nào trong lớp? | Hệ số $\theta$ |
| Siêu tham số | Chọn cấu hình nào? | Bậc đa thức |
| Kiểm định chéo | Cấu hình có ổn trên phần dữ liệu giữ lại? | Các lượt chia train/validation |

## 6. Giải thích chi tiết
ERM biến việc học thành một bài toán tối ưu có thể giải bằng phương pháp số. Nhiều thuật toán cập nhật tham số theo hướng làm giảm mục tiêu, thường dựa vào gradient. Tuy nhiên, mục tiêu huấn luyện chỉ phản ánh dữ liệu đã quan sát. Một lớp hàm quá linh hoạt có thể bám cả nhiễu; một lớp quá hạn chế có thể bỏ lỡ cấu trúc thật.

Cân bằng độ khớp và độ đơn giản thường được thực hiện bằng **regularization** (chính quy hóa), tức thêm chi phí cho mô hình phức tạp, hoặc bằng prior trong mô hình xác suất. Đây là một dạng suy luận hướng tới lời giải thích tốt nhất, thường gọi là **abduction** (suy luận quy nạp về lời giải thích tốt nhất). Nó không đồng nhất với suy diễn logic hay quy nạp thống kê thông thường.

> [!TIP] Đọc đúng thước đo
> Trước khi so sánh hai mô hình, hãy kiểm tra chúng được đánh giá trên cùng dữ liệu và cùng hàm mất mát. Một con số mất mát thấp hơn chỉ có ý nghĩa trong ngữ cảnh đó.

Kiểm định chéo không tạo thêm dữ liệu độc lập. Nó tái sử dụng dữ liệu qua nhiều lượt chia, nên mỗi lượt có thể cho kết quả khác nhau. Với dữ liệu có thứ tự thời gian, chia ngẫu nhiên có thể để thông tin tương lai lọt vào tập huấn luyện; nên dùng cách chia theo thời gian. Với các quan sát cùng một người hoặc thiết bị, cần giữ nhóm đó trong cùng một phần.

> [!WARNING] Rò rỉ thông tin
> Mọi bước học từ dữ liệu, như chuẩn hóa đặc trưng hoặc chọn đặc trưng, phải được thực hiện riêng bên trong từng lượt huấn luyện. Nếu tính trước trên toàn bộ dữ liệu, phần giữ lại đã ảnh hưởng gián tiếp đến mô hình.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn dự đoán mức tiêu thụ điện từ nhiệt độ ngoài trời. Họ có bốn ví dụ huấn luyện và chọn mất mát bình phương sai số. Một mô hình cho dự đoán lần lượt lệch so với nhãn thật các lượng $1, -1, 2, 0$.

1. Bình phương từng sai số: $1,1,4,0$.
2. Cộng lại được $6$.
3. Chia cho bốn ví dụ, rủi ro thực nghiệm là $6/4=1.5$ (tính tay).

Con số này mô tả độ khớp trên bốn ví dụ, không đảm bảo dự đoán tốt cho ngày mới. Nhóm có thể so sánh lớp hàm affine với một lớp phi tuyến bằng kiểm định chéo, giữ nguyên phép đo mất mát. Sau khi chọn cấu hình trong dữ liệu phát triển, họ đánh giá một lần trên tập kiểm tra cuối cùng chưa dùng để lựa chọn.

## 8. Thực hành
Bài tự làm: Với ba ví dụ có sai số dự đoán $2, -1, 1$, hãy tính rủi ro thực nghiệm dùng mất mát bình phương sai số. Sau đó nêu một lý do khiến kết quả huấn luyện không đủ để kết luận mô hình khái quát hóa tốt.

- [ ] Bình phương từng sai số.
- [ ] Tính trung bình ba giá trị.
- [ ] Nêu một giới hạn của kết quả trên dữ liệu huấn luyện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
Bình phương được $4,1,1$, trung bình là $6/3=2$ (tính tay). Đây chỉ là rủi ro trên các ví dụ đã dùng để khớp mô hình; dữ liệu mới có thể khác hoặc mô hình có thể đã khớp quá mức.
</details>

## 9. Những lỗi thường gặp
- **Nhầm rủi ro thực nghiệm với rủi ro trên quần thể** — một đại lượng tính từ mẫu quan sát, đại lượng kia liên quan phân phối dữ liệu.
- **Nhầm tham số với siêu tham số** — hệ số được tối ưu trong một cấu hình; cấu hình như bậc đa thức được chọn ở tầng cao hơn.
- **Nhầm dự đoán với huấn luyện** — dự đoán áp dụng mô hình đã cố định; huấn luyện thay đổi tham số.
- **Nhầm kiểm định chéo với tập kiểm tra độc lập** — kiểm định chéo tái sử dụng các phần dữ liệu; tập kiểm tra cuối nên được giữ riêng cho đánh giá sau lựa chọn.

## 10. Giải thích bằng lời của bạn
1. Vì sao lớp giả thuyết cần được xác định trước khi tối ưu?
2. Hàm mất mát biến sai số dự đoán thành con số như thế nào?
3. Rủi ro thực nghiệm cho biết điều gì và không cho biết điều gì?
4. Vì sao cần lồng kiểm định chéo khi lựa chọn cấu hình?

## 11. Câu hỏi ôn tập

### Câu 1
Lớp giả thuyết trong học có giám sát là gì?

A. Tập các hàm được phép làm bộ dự đoán  
B. Tập các nhãn thật thu thập từ mọi quần thể  
C. Quy tắc chia dữ liệu thành các phần bằng nhau  
D. Giá trị mất mát nhỏ nhất được báo cáo  

**Đáp án:** A. **Giải thích:** Lớp giả thuyết xác định các dạng hàm mà thuật toán được phép chọn; các lựa chọn khác mô tả nhãn, thủ tục đánh giá hoặc một kết quả.

### Câu 2
Với $N$ ví dụ huấn luyện, rủi ro thực nghiệm được tính thế nào?

A. Lấy giá trị dự đoán lớn nhất  
B. Cộng các mất mát rồi chia cho $N$  
C. Chỉ tính mất mát của ví dụ cuối  
D. Chia số tham số cho số ví dụ  

**Đáp án:** B. **Giải thích:** Rủi ro thực nghiệm là trung bình mất mát trên các ví dụ huấn luyện.

### Câu 3
Trong học máy, “inference” có thể được dùng để chỉ điều gì?

A. Chỉ chuẩn hóa dữ liệu trước huấn luyện  
B. Chỉ chọn lớp giả thuyết  
C. Dự đoán từ mô hình xác suất đã khớp  
D. Chỉ đo số lượng đặc trưng  

**Đáp án:** C. **Giải thích:** Với mô hình xác suất, dự đoán thường gọi là suy luận, dù thuật ngữ đôi khi cũng chỉ ước lượng tham số.

### Câu 4
Giả sử cần so sánh nhiều siêu tham số và ước lượng hiệu năng của quy trình chọn mô hình. Cách nào phù hợp nhất?

A. Báo cáo mất mát huấn luyện thấp nhất  
B. Chọn cấu hình bằng tập kiểm tra cuối  
C. Bỏ qua mọi phần dữ liệu giữ lại  
D. Dùng kiểm định chéo lồng nhau  

**Đáp án:** D. **Giải thích:** Vòng trong chọn cấu hình, vòng ngoài ước lượng hiệu năng của quy trình lựa chọn.

### Câu 5
Khi chuẩn hóa đặc trưng trước kiểm định chéo, cách làm nào đúng? (chọn nhiều)

A. Tính tham số chuẩn hóa từ toàn bộ dữ liệu một lần  
B. Tính tham số chuẩn hóa trên phần huấn luyện của từng lượt  
C. Áp dụng phép chuẩn hóa đó lên phần giữ lại tương ứng  
D. Dùng nhãn của phần giữ lại để chọn trung bình  

**Đáp án:** B, C. **Giải thích:** Biến đổi được học chỉ từ phần huấn luyện rồi áp dụng lên phần giữ lại, tránh rò rỉ thông tin.

### Câu 6
Đúng hay sai: Rủi ro thực nghiệm thấp tự nó đảm bảo mô hình có lỗi thấp trên dữ liệu tương lai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Rủi ro thực nghiệm chỉ đo trên mẫu huấn luyện; khả năng khái quát hóa cần được đánh giá riêng.

### Câu 7
Vì sao một mô hình có thể đạt rủi ro thực nghiệm thấp nhưng dự đoán kém trên dữ liệu mới?

**Đáp án:** Mô hình có thể quá linh hoạt và khớp cả nhiễu đặc thù của tập huấn luyện. Dữ liệu mới có thể khác mẫu đã quan sát, nên độ khớp trong mẫu không bảo đảm khả năng khái quát hóa.

## 12. Tóm tắt kiến thức
- Lớp giả thuyết xác định các hàm được phép chọn làm bộ dự đoán.
- Hàm mất mát đo lỗi của từng dự đoán; rủi ro thực nghiệm là trung bình các mất mát.
- ERM tìm tham số giảm rủi ro thực nghiệm, nhưng không tự bảo đảm hiệu năng ngoài mẫu.
- Kiểm định chéo giúp so sánh cấu hình; kiểm định chéo lồng nhau tách lựa chọn khỏi ước lượng hiệu năng.
- Regularization và prior giúp cân bằng độ khớp với độ phức tạp.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa “Toán cho học máy II: bốn bài toán trung tâm”.
- Mathematics for Machine Learning, Phần II, chương 8 đến 12.

## 14. Bài học tiếp theo
Đọc [Ước lượng tham số, mô hình xác suất và lựa chọn mô hình](./03-uoc-luong-tham-so-mo-hinh-xac-suat-va-lua-chon-mo.md) để tìm hiểu cách mô hình xác suất mô tả bất định và cách ước lượng tham số bằng khả năng cực đại.
