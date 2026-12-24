---
id: "ibm-cv--15"
title: "Mini-batch gradient descent và overfitting"
description: "Giải thích cách chia dữ liệu để cập nhật mô hình và nhận biết, hạn chế hiện tượng quá khớp."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "hoc-may", "gradient-descent", "overfitting"]
objectives:
  - "Giải thích epoch, iteration và batch size bằng ví dụ."
  - "So sánh Batch Gradient Descent, Mini-Batch Gradient Descent và SGD."
  - "Tính số iteration trong một epoch từ số mẫu và batch size."
  - "Nhận biết dấu hiệu overfitting qua kết quả training và validation."
prerequisites:
  - "Huấn luyện hồi quy logistic bằng gradient descent"
assessment: true
---

# Mini-batch gradient descent và overfitting
> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích cách chia dữ liệu huấn luyện thành các nhóm nhỏ để cập nhật tham số hiệu quả, đồng thời chỉ ra cách nhận biết mô hình đang quá khớp. Hai ý này giúp bạn tổ chức quá trình huấn luyện và đánh giá mô hình trên dữ liệu chưa dùng để học.

## 1. Tổng quan
Ở bài [Huấn luyện hồi quy logistic bằng gradient descent](./04-huan-luyen-hoi-quy-logistic-bang-gradient-descent.md), bạn đã thấy mô hình điều chỉnh tham số dựa trên hàm mất mát. Khi tập ảnh lớn, dùng toàn bộ tập để tính mỗi lần cập nhật có thể tốn kém. **Mini-Batch Gradient Descent** (hạ gradient theo lô nhỏ) dùng một phần dữ liệu cho mỗi lần cập nhật, tạo sự cân bằng giữa lượng tính toán và thông tin nhận được. Sau nhiều vòng huấn luyện, ta còn cần kiểm tra liệu mô hình có học quy luật chung hay chỉ ghi nhớ dữ liệu huấn luyện.

## 2. Mục tiêu học tập
- [ ] Giải thích epoch, iteration và batch size bằng ví dụ.
- [ ] So sánh Batch Gradient Descent, Mini-Batch Gradient Descent và SGD.
- [ ] Tính số iteration trong một epoch từ số mẫu và batch size.
- [ ] Nhận biết dấu hiệu overfitting qua kết quả training và validation.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ gradient descent cập nhật tham số theo hướng làm giảm hàm mất mát. Một mẫu thường gồm đầu vào (chẳng hạn ảnh đã biểu diễn thành các giá trị số) và nhãn. Tập huấn luyện dùng để điều chỉnh tham số; tập validation dùng để theo dõi khả năng hoạt động trên dữ liệu không tham gia cập nhật.

## 4. Thử đoán trước
1. Nếu mỗi lần cập nhật chỉ dùng một phần dữ liệu, một lượt đi qua hết tập huấn luyện có thể có bao nhiêu lần cập nhật?
2. Nếu kết quả trên training vẫn cao nhưng trên validation đi xuống, bạn nghi ngờ điều gì?
3. Với sáu mẫu và batch size bằng ba, cần bao nhiêu iteration trong một epoch?

## 5. Kiến thức cốt lõi

### 5.1. Ba đơn vị cần phân biệt
**Epoch** (epoch, một lượt quét dữ liệu) là một lần mô hình đã đi qua toàn bộ tập huấn luyện. **Iteration** (lần lặp cập nhật) là một lần tính toán dựa trên batch và cập nhật tham số. **Batch size** (kích thước lô) là số mẫu trong một batch. Mini-batch là nhóm mẫu được chọn để dùng trong một iteration.

Một epoch không đồng nghĩa với một iteration. Điều đó chỉ đúng trong Batch Gradient Descent, khi một batch chứa toàn bộ tập dữ liệu. Trong mini-batch, một epoch thường gồm nhiều iteration.

### 5.2. So sánh các cách cập nhật
| Phương pháp | Số mẫu dùng trong một iteration | Số iteration mỗi epoch | Đặc điểm |
|---|---:|---:|---|
| Batch Gradient Descent | Toàn bộ tập huấn luyện | 1 | Mỗi cập nhật tính trên toàn bộ dữ liệu; có thể tốn bộ nhớ và chi phí khi tập lớn. |
| Mini-Batch Gradient Descent | Một nhóm nhỏ | Nhiều hơn 1 | Cập nhật thường xuyên hơn, mỗi lần chỉ xử lý một phần dữ liệu. |
| Stochastic Gradient Descent (SGD, hạ gradient ngẫu nhiên) | 1 mẫu | Bằng số mẫu | Là trường hợp đặc biệt của mini-batch với batch size bằng 1. |

### 5.3. Tính số iteration
Nếu chia đều dữ liệu, công thức là $\text{số iteration mỗi epoch} = \text{số mẫu} / \text{batch size}$. Nếu phép chia không hết, cần một batch cuối nhỏ hơn hoặc một quy ước loại bỏ phần dư; vì vậy số iteration thực tế thường là phép làm tròn lên khi vẫn giữ mẫu dư.

Ví dụ tính tay với sáu mẫu: batch size 1 tạo sáu iteration; batch size 2 tạo ba; batch size 3 tạo hai. Đổi batch size làm thay đổi số lần cập nhật trong một epoch, không làm thay đổi định nghĩa epoch.

### 5.4. Lộ trình dữ liệu trong một epoch
```mermaid
flowchart LR
A["Tập huấn luyện"] --> B["Chia thành mini-batch"]
B --> C["Tính loss trên batch"]
C --> D["Cập nhật tham số"]
D --> E["Batch kế tiếp"]
E --> F["Hoàn tất epoch"]
```

### 5.5. Loss của batch và chi phí toàn cục
Trong mỗi iteration, mô hình tính **loss** (hàm mất mát) trên mini-batch rồi dùng kết quả đó để cập nhật tham số. Vì batch chỉ chứa một phần dữ liệu, loss này là ước lượng nhiễu của chi phí trên toàn tập: batch khác nhau có thể cho giá trị và hướng cập nhật khác nhau. Khi kết thúc epoch, có thể đánh giá độ chính xác trên tập validation để theo dõi chất lượng mô hình.

## 6. Giải thích chi tiết
Mini-batch giảm lượng dữ liệu cần xử lý trong một lần tính toán so với Batch Gradient Descent. Nhờ vậy, mô hình có thể cập nhật nhiều lần trong một epoch mà không cần tính gradient trên toàn bộ tập ở từng lần. Đổi lại, mỗi cập nhật dựa trên một phần dữ liệu nên dao động hơn so với cập nhật từ toàn bộ tập. Batch size nhỏ tạo nhiều iteration; batch size lớn tạo ít iteration hơn nhưng mỗi lần cần xử lý nhiều mẫu hơn.

Với sáu mẫu, batch size 2 chia thành (1, 2), (3, 4), (5, 6). Một epoch có ba iteration. Epoch kế tiếp lại quét sáu mẫu và cũng có ba iteration nếu cách chia không đổi. Với batch size 3, nhóm là (1, 2, 3) rồi (4, 5, 6), vậy một epoch có hai iteration. Với batch size 1, mỗi iteration chỉ nhận một mẫu nên có sáu iteration. Các số này là phép tính trực tiếp từ ví dụ.

> [!TIP] Theo dõi theo epoch
> Ghi nhận loss hoặc accuracy validation sau mỗi epoch giúp so sánh các vòng huấn luyện trên cùng một tập kiểm tra. Đừng nhầm số lần cập nhật với số epoch.

**Overfitting** (quá khớp) xảy ra khi mô hình học quá sát dữ liệu training, kể cả chi tiết riêng hoặc nhiễu, nên tổng quát hóa kém trên dữ liệu mới. Dấu hiệu được nêu ở đây là sau nhiều epoch, accuracy validation giảm trong khi accuracy training vẫn cao. Validation không dùng để cập nhật tham số trong quy trình thông thường; nó đóng vai trò theo dõi. Khi thấy khoảng cách này xuất hiện, có thể cần dừng sớm hơn hoặc điều chỉnh mô hình và quy trình huấn luyện. Việc validation giảm không tự nó chứng minh nguyên nhân duy nhất là overfitting, nhưng đó là tín hiệu cần xem xét.

> [!WARNING] Đừng chỉ nhìn training
> Accuracy training cao cho biết mô hình làm tốt trên dữ liệu đã học. Nó không đảm bảo mô hình nhận diện tốt ảnh mới. Luôn đối chiếu với validation.

## 7. Ví dụ minh họa
Giả sử bạn có sáu ảnh huấn luyện để phân loại hai loại vật thể. Ta chỉ xét cách chia batch, không giả định accuracy hay thời gian chạy nào.

1. Chọn batch size bằng 2. Mỗi iteration nhận hai ảnh, tính loss của nhóm đó và cập nhật tham số.
2. Sau nhóm ảnh 1–2, chuyển sang ảnh 3–4; sau đó là ảnh 5–6. Đã xử lý đủ sáu ảnh, vì vậy epoch hoàn tất.
3. Đếm ba nhóm, suy ra ba iteration trong epoch. Epoch tiếp theo lại có ba nhóm tương tự.
4. Nếu thay batch size thành 3, chỉ còn hai nhóm, nên có hai iteration mỗi epoch. Nếu batch size là 1, có sáu iteration.
5. Sau khi epoch kết thúc, theo dõi accuracy validation. Nếu qua nhiều epoch accuracy training vẫn cao nhưng accuracy validation giảm, đó là dấu hiệu mô hình có thể đang quá khớp.

Lý do cần xem validation là mục tiêu cuối cùng không chỉ là xử lý đúng những ảnh đã dùng để học mà còn là dự đoán hợp lý trên ảnh mới.

## 8. Thực hành
Một tập có sáu mẫu. Hãy tự chia batch và trả lời:

- [ ] Với batch size 2, liệt kê các nhóm và số iteration trong một epoch.
- [ ] Với batch size 3, xác định số iteration.
- [ ] Nêu điều có thể suy ra nếu accuracy training cao nhưng accuracy validation giảm sau nhiều epoch.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Batch size 2 tạo các nhóm (1, 2), (3, 4), (5, 6), nên có ba iteration. Batch size 3 tạo (1, 2) không đúng; các nhóm chính xác là (1, 2, 3) và (4, 5, 6), nên có hai iteration. Accuracy training cao cùng accuracy validation giảm là dấu hiệu có thể bị overfitting và tổng quát hóa kém.

</details>

## 9. Những lỗi thường gặp
- **Nhầm epoch với iteration** — epoch là lượt quét toàn bộ dữ liệu; iteration là một lần cập nhật trên một batch.
- **Nhầm batch size với số iteration** — batch size đếm mẫu mỗi batch; số iteration phụ thuộc cả số mẫu và batch size.
- **Nhầm SGD với một thuật toán hoàn toàn tách biệt** — ở cách phân loại này, SGD là mini-batch có batch size bằng 1.
- **Nhầm accuracy training cao với khả năng tổng quát hóa tốt** — cần xem validation và dữ liệu mới.

## 10. Giải thích bằng lời của bạn
Hãy tự viết bốn câu vào ghi chú cá nhân:
1. Epoch là gì và nó khác iteration ở điểm nào?
2. Batch size ảnh hưởng ra sao đến số iteration?
3. Vì sao loss tính trên mini-batch có thể dao động?
4. Dấu hiệu nào gợi ý mô hình đang overfitting?

## 11. Câu hỏi ôn tập

### Câu 1
Một iteration trong Mini-Batch Gradient Descent thường dùng dữ liệu nào?

A. Một mini-batch để tính loss và cập nhật tham số  
B. Toàn bộ dữ liệu validation để đổi nhãn  
C. Chỉ các tham số hiện tại mà không cần mẫu  
D. Một epoch hoàn chỉnh, luôn chỉ có một lần cập nhật  

**Đáp án:** A. **Giải thích:** iteration dùng một batch để tính toán và cập nhật; toàn bộ tập chỉ được dùng trong Batch Gradient Descent.

### Câu 2
Một epoch được hiểu chính xác nhất là gì?

A. Một mẫu được mô hình dự đoán một lần  
B. Một lượt quét toàn bộ tập huấn luyện  
C. Một lần tính accuracy trên tập validation  
D. Số mẫu chứa trong một mini-batch  

**Đáp án:** B. **Giải thích:** epoch là lượt đi qua toàn bộ dữ liệu huấn luyện, có thể gồm nhiều iteration.

### Câu 3
Một tập có 6 mẫu, batch size là 3 và dữ liệu được chia đều. Có bao nhiêu iteration trong một epoch?

A. 1  
B. 3  
C. 2  
D. 6  

**Đáp án:** C. **Giải thích:** Có 6/3 = 2 batch, nên có hai iteration.

### Câu 4
Điều nào đúng về SGD trong cách phân loại các phương pháp cập nhật này?

A. Mỗi iteration dùng toàn bộ dữ liệu  
B. Mỗi iteration dùng hai mẫu trở lên  
C. Một epoch luôn chỉ có một iteration  
D. Mỗi iteration dùng một mẫu, tức batch size bằng 1  

**Đáp án:** D. **Giải thích:** SGD là trường hợp đặc biệt của mini-batch với một mẫu trong mỗi iteration.

### Câu 5
Chọn tất cả phát biểu đúng về batch size và số iteration (chọn nhiều).

A. Batch size là số mẫu trong một mini-batch.  
B. Với cùng số mẫu và chia đều, tăng batch size thường làm giảm số iteration mỗi epoch.  
C. Epoch chỉ có thể gồm một iteration.  
D. Batch size bằng 1 tương ứng với SGD.  

**Đáp án:** A, B, D. **Giải thích:** A là định nghĩa, B và D phù hợp với phép chia và trường hợp SGD; C sai vì mini-batch thường có nhiều iteration.

### Câu 6
Đúng hay sai: Batch Gradient Descent dùng toàn bộ tập huấn luyện để cập nhật tham số, vì vậy một epoch tương ứng một iteration.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trong Batch Gradient Descent, một lần cập nhật dùng toàn bộ tập, nên một lượt quét tạo một iteration.

### Câu 7
Giả sử sau nhiều epoch, accuracy training vẫn cao nhưng accuracy validation giảm. Mô hình có thể đang gặp vấn đề gì, và hệ quả là gì?

**Đáp án:** Mô hình có thể bị overfitting: nó khớp quá sát dữ liệu huấn luyện và tổng quát hóa kém trên dữ liệu mới.

## 12. Tóm tắt kiến thức
- Epoch là một lượt quét toàn bộ dữ liệu huấn luyện; iteration là một lần cập nhật tham số.
- Batch size cho biết số mẫu trong mỗi batch.
- Số iteration mỗi epoch bằng số mẫu chia batch size khi chia đều; nếu có phần dư, batch cuối có thể nhỏ hơn.
- Batch Gradient Descent dùng toàn bộ dữ liệu; Mini-Batch dùng một phần; SGD dùng một mẫu mỗi iteration.
- Loss trên batch chỉ phản ánh một phần dữ liệu và có thể dao động.
- Accuracy training cao nhưng validation giảm sau nhiều epoch là dấu hiệu cảnh báo overfitting.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM), Coursera.
- Gradient Descent
- Overfitting và khả năng tổng quát hóa

## 14. Bài học tiếp theo
Học tiếp [Softmax và phân loại nhiều lớp](./06-softmax-va-phan-loai-nhieu-lop.md) để mở rộng cách mô hình đưa ra dự đoán từ hai lớp sang nhiều lớp.
