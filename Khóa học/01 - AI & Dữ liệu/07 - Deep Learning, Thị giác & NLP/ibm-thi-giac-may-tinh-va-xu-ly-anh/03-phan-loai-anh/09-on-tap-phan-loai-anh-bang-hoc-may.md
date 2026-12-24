---
id: "ibm-cv--19"
title: "Ôn tập: Phân loại ảnh bằng học máy"
description: "Hệ thống hóa quy trình phân loại ảnh, so sánh các bộ phân loại và vận dụng kiến thức để chọn mô hình phù hợp."
order: 9
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "phan-loai-anh", "hoc-may", "hog"]
objectives:
  - "Giải thích được cách biểu diễn ảnh, nhãn và đặc trưng trong bài toán phân loại."
  - "So sánh KNN, hồi quy logistic, Softmax và SVM theo cách dự đoán."
  - "Phân biệt tập huấn luyện, xác thực và kiểm tra khi đánh giá mô hình."
  - "Vận dụng kiến thức để chọn đặc trưng, mô hình và điều chỉnh tham số phù hợp."
prerequisites:
  - "Đặc trưng ảnh: histogram màu và HOG"
assessment: true
---

# Ôn tập: Phân loại ảnh bằng học máy
> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập kết nối dữ liệu ảnh, đặc trưng, thuật toán phân loại và đánh giá mô hình. Qua câu hỏi và ví dụ, bạn sẽ luyện cách chọn phương pháp và nhận ra các lỗi thường gặp.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module này bắt đầu từ bài toán gán ảnh vào lớp, rồi lần lượt xét KNN, bộ phân loại tuyến tính, hồi quy logistic, tối ưu bằng gradient descent, mini-batch, Softmax, SVM và đặc trưng ảnh. Mục tiêu không phải ghi nhớ riêng lẻ công thức mà hiểu luồng xử lý: biểu diễn ảnh thành dữ liệu số, học cách phân biệt lớp, rồi kiểm tra khả năng dự đoán trên ảnh chưa gặp.

Chẳng hạn, một hệ thống phân biệt ảnh mèo và chó cần ảnh đầu vào $X$ cùng nhãn $Y$. Mô hình học từ các cặp đó và tạo dự đoán $\hat{y}$ cho ảnh mới. Dữ liệu thực tế gây khó vì góc nhìn, ánh sáng, biến dạng, che khuất hoặc phông nền có thể thay đổi. Đặc trưng như histogram màu và HOG giúp mô tả ảnh theo cách hữu ích hơn pixel thô.

## 2. Mục tiêu học tập — danh sách `- [ ]` (3–4 mục).

- [ ] Giải thích được dữ liệu ảnh, nhãn lớp và đặc trưng.
- [ ] So sánh KNN, bộ phân loại tuyến tính, Softmax và SVM.
- [ ] Nêu được vai trò của tập huấn luyện, xác thực và kiểm tra.
- [ ] Chọn được hướng xử lý hợp lý trong tình huống phân loại ảnh cơ bản.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Bài toán phân loại ảnh và học có giám sát](./01-bai-toan-phan-loai-anh-va-hoc-co-giam-sat.md), [Phân loại ảnh bằng KNN](./02-phan-loai-anh-bang-knn.md), [Softmax và phân loại nhiều lớp](./06-softmax-va-phan-loai-nhieu-lop.md), [Máy vectơ hỗ trợ cho ảnh](./07-may-vecto-ho-tro-cho-anh.md) và bài trước [Đặc trưng ảnh: histogram màu và HOG](./08-dac-trung-anh-histogram-mau-va-hog.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Ảnh và nhãn"] --> B["Biểu diễn và đặc trưng"]
B --> C["KNN"]
B --> D["Bộ phân loại tuyến tính"]
D --> E["Sigmoid và hồi quy logistic"]
D --> F["Softmax đa lớp"]
D --> G["SVM và kernel"]
E --> H["Tối ưu và đánh giá"]
F --> H
G --> H
```

Ảnh được chuyển thành vector pixel hoặc vector đặc trưng trước khi đưa vào bộ phân loại. KNN dựa vào các mẫu gần nhất, còn mô hình tuyến tính dựa vào điểm số từ trọng số và bias. Sigmoid thường biểu diễn xác suất nhị phân; Softmax tạo phân phối xác suất trên nhiều lớp. SVM tìm ranh giới có biên rộng và có thể dùng kernel để xử lý quan hệ phi tuyến. Tập xác thực hỗ trợ chọn tham số; tập kiểm tra dành cho đánh giá cuối.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Image classification** (phân loại ảnh) | Gán ảnh vào lớp đã biết hoặc ước lượng xác suất ảnh thuộc từng lớp. | Nhận diện mèo hay chó. |
| **Class** (lớp) | Nhãn đại diện cho nội dung hoặc nhóm ảnh. | Mèo, ô tô, tòa nhà. |
| **Supervised learning** (học có giám sát) | Học từ dữ liệu đầu vào đi kèm nhãn đúng. | Ảnh chó có nhãn chó. |
| **Feature extraction** (trích xuất đặc trưng) | Chuyển ảnh thành thông tin gọn, hữu ích cho phân loại. | Tạo vector HOG. |
| **K-Nearest Neighbors, KNN** (K láng giềng gần nhất) | Dự đoán nhãn dựa trên lớp phổ biến trong $k$ mẫu gần nhất. | Trong ba ảnh gần nhất, hai ảnh là mèo thì dự đoán mèo. |
| **Euclidean distance** (khoảng cách Euclid) | Độ dài đoạn thẳng giữa hai vector đặc trưng. | So khoảng cách giữa vector ảnh mới và ảnh đã gán nhãn. |
| **Training set** (tập huấn luyện) | Dữ liệu dùng để khớp mô hình hoặc làm cơ sở dự đoán. | Các ảnh có nhãn đưa vào KNN. |
| **Validation set** (tập xác thực) | Dữ liệu dùng để chọn mô hình hoặc điều chỉnh siêu tham số. | So sánh vài giá trị $k$. |
| **Test set** (tập kiểm tra) | Dữ liệu giữ lại để đánh giá mô hình sau khi lựa chọn. | Đo kết quả cuối trên ảnh chưa dùng chọn tham số. |
| **Accuracy** (độ chính xác) | Tỷ lệ dự đoán đúng trong tổng số mẫu được đánh giá. | Số dự đoán đúng chia tổng mẫu. |
| **Linear classifier** (bộ phân loại tuyến tính) | Tính điểm $z=w\cdot x+b$ rồi dùng ranh giới để phân lớp. | Các điểm ở hai phía của đường quyết định. |
| **Weight** (trọng số) | Tham số biểu thị ảnh hưởng của từng đặc trưng đến điểm số. | Thành phần $w_j$ nhân đặc trưng $x_j$. |
| **Bias** (độ lệch) | Tham số dịch chuyển điểm số hoặc ranh giới quyết định. | $b$ trong $z=w\cdot x+b$. |
| **Decision boundary** (ranh giới quyết định) | Biên phân chia các vùng dự đoán lớp. | Đường $z=0$ trong mặt phẳng hai chiều. |
| **Threshold function** (hàm ngưỡng) | Chuyển điểm số thành nhãn theo một ngưỡng. | $z>0$ cho nhãn 1. |
| **Sigmoid function** (hàm sigmoid) | Ánh xạ điểm số thực vào khoảng từ 0 đến 1. | $\sigma(z)=1/(1+e^{-z})$. |
| **Logistic regression** (hồi quy logistic) | Mô hình nhị phân dùng sigmoid để tạo xác suất lớp. | Xác suất chó lớn hơn ngưỡng thì chọn chó. |
| **Loss function** (hàm mất mát) | Đo sai lệch của dự đoán trên một mẫu hoặc batch. | Cross-entropy phạt dự đoán xác suất sai tự tin. |
| **Cost function** (hàm chi phí) | Tổng hợp mất mát trên nhiều mẫu để đánh giá tham số. | Trung bình loss của tập dữ liệu. |
| **Cross-entropy loss** (mất mát cross-entropy) | Đo chất lượng xác suất dự đoán; xác suất đúng cao cho loss thấp. | Phù hợp huấn luyện logistic regression. |
| **Gradient descent** (hạ dốc) | Cập nhật tham số ngược hướng gradient để giảm chi phí. | $w\leftarrow w-\eta\,\partial Cost/\partial w$. |
| **Learning rate** (tốc độ học) | Mức độ thay đổi tham số ở mỗi lần cập nhật. | Quá lớn có thể làm chi phí dao động. |
| **Learning curve** (đường học) | Đồ thị theo dõi loss hoặc cost qua các vòng huấn luyện. | Cost giảm đều cho thấy quá trình đang tiến triển. |
| **Epoch** (vòng quét dữ liệu) | Một lượt sử dụng toàn bộ dữ liệu huấn luyện. | Với sáu mẫu và batch size hai là ba iteration mỗi epoch. |
| **Iteration** (lần cập nhật) | Một lần cập nhật tham số từ một batch. | Dùng hai mẫu để cập nhật một lần. |
| **Batch size** (kích thước batch) | Số mẫu dùng trong một iteration. | Batch size bằng hai nghĩa là hai mẫu mỗi lần. |
| **Mini-batch gradient descent** (hạ dốc theo mini-batch) | Cập nhật tham số bằng một phần dữ liệu mỗi lần. | Một epoch có nhiều iteration. |
| **Stochastic gradient descent, SGD** (hạ dốc ngẫu nhiên) | Trường hợp batch size bằng một. | Mỗi iteration dùng một ảnh. |
| **Overfitting** (quá khớp) | Mô hình khớp quá sát dữ liệu huấn luyện và tổng quát kém. | Training tốt nhưng validation kém. |
| **Argmax** (chỉ số cực đại) | Trả về vị trí của giá trị lớn nhất trong dãy. | Với $[3,7,10]$, kết quả là chỉ số 2. |
| **Multi-class classification** (phân loại nhiều lớp) | Chọn một lớp trong số từ ba lớp trở lên. | Mèo, chó hoặc cá. |
| **Softmax** (hàm softmax) | Chuyển điểm số các lớp thành xác suất có tổng bằng một. | Lớp có xác suất lớn nhất được chọn. |
| **One-vs-Rest, OvR** (một lớp so với phần còn lại) | Tạo một bộ phân loại cho mỗi lớp đối đầu với tất cả lớp khác. | Bộ phân loại riêng cho mèo. |
| **One-vs-One, OvO** (một lớp so với một lớp) | Tạo bộ phân loại cho từng cặp lớp. | Một bộ phân biệt mèo và chó. |
| **Support Vector Machine, SVM** (máy vectơ hỗ trợ) | Tìm ranh giới phân lớp với biên lớn; có thể dùng kernel. | Phân biệt hai lớp ảnh. |
| **Hyperplane** (siêu phẳng) | Ranh giới tuyến tính; là đường trong 2D và mặt phẳng trong 3D. | Biên giữa hai vùng lớp. |
| **Kernel** (hàm kernel) | Cho phép mô hình xử lý quan hệ trong không gian đặc trưng biến đổi mà không cần dựng tường minh toàn bộ phép ánh xạ. | RBF xử lý ranh giới phi tuyến. |
| **Linear kernel** (kernel tuyến tính) | Kernel tương ứng ranh giới tuyến tính trong không gian đặc trưng. | Dữ liệu gần phân tách bằng đường thẳng. |
| **Polynomial kernel** (kernel đa thức) | Kernel mô tả quan hệ đa thức giữa đặc trưng. | Ranh giới cong hơn tuyến tính. |
| **Radial Basis Function, RBF** (hàm cơ sở xuyên tâm) | Kernel phi tuyến dựa trên mức độ gần nhau giữa các điểm. | Tham số gamma điều chỉnh vùng ảnh hưởng. |
| **Gamma** (tham số gamma) | Trong RBF, điều chỉnh phạm vi ảnh hưởng của từng điểm. | Gamma lớn làm vùng ảnh hưởng hẹp hơn. |
| **Maximum margin** (biên tối đa) | Mục tiêu chọn ranh giới có khoảng cách lớn nhất tới các điểm gần nhất. | SVM chọn đường có khoảng đệm rộng. |
| **Support vector** (vectơ hỗ trợ) | Điểm huấn luyện gần ranh giới nhất, góp phần quyết định vị trí biên. | Mẫu nằm sát hai phía đường phân chia. |
| **Soft margin** (biên mềm) | Cho phép một số điểm vi phạm biên hoặc phân loại sai. | Hữu ích khi dữ liệu nhiễu, chồng lấn. |
| **C** (tham số điều chuẩn) | Điều chỉnh mức phạt lỗi trong SVM biên mềm. | C lớn thường ưu tiên giảm lỗi huấn luyện mạnh hơn. |
| **Image intensity** (cường độ ảnh) | Giá trị sáng tối hoặc màu tại pixel. | Pixel xám có một giá trị cường độ. |
| **Color histogram** (histogram màu) | Đếm tần suất các mức hoặc bin màu trong ảnh. | Ảnh nhiều vùng đỏ có bin đỏ nổi bật. |
| **Grayscale** (ảnh thang độ xám) | Ảnh biểu diễn độ sáng bằng một kênh thay vì ba kênh RGB. | Ảnh xám có một kênh. |
| **Gradient** (gradient ảnh) | Mức thay đổi cường độ theo hướng không gian, thường mô tả biên. | Biên hình vuông có hướng gradient rõ. |
| **Cell** (ô HOG) | Vùng nhỏ dùng để thống kê hướng gradient. | Mỗi ô tạo một histogram hướng. |
| **Block normalization** (chuẩn hóa block) | Chuẩn hóa nhóm cell để giảm ảnh hưởng thay đổi sáng và bóng. | Chuẩn hóa các histogram lân cận. |
| **Histogram of Oriented Gradients, HOG** (histogram gradient có hướng) | Đặc trưng đếm hướng gradient trong các vùng ảnh. | Vector HOG mô tả hình dạng để đưa vào SVM. |
| **SIFT** (biến đổi đặc trưng bất biến tỷ lệ) | Phương pháp đặc trưng cục bộ ảnh, thường tìm điểm nổi bật bền vững. | Có thể dùng tạo mô tả điểm ảnh. |
| **SURF** (đặc trưng mạnh tăng tốc) | Phương pháp trích xuất đặc trưng cục bộ khác. | Dùng mô tả vùng nổi bật trong ảnh. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu về Softmax và hồi quy logistic:** Softmax phù hợp trực tiếp với nhiều lớp, vì tạo xác suất cho tất cả lớp cùng lúc. Logistic regression nhị phân cũng tạo xác suất, nên nhận định “chỉ Logistic Regression cho ra đầu ra xác suất” là sai. Hai phương pháp có liên hệ qua điểm số tuyến tính nhưng không giống nhau về số lớp đầu ra.

**Câu về SVM RBF và gamma:** Nếu kết quả trên training rất cao nhưng validation thấp, có dấu hiệu quá khớp. Gamma lớn khiến vùng ảnh hưởng của từng điểm hẹp, ranh giới dễ uốn theo mẫu huấn luyện. Vì vậy nên thử giảm gamma và so sánh trên validation; giữ test lại cho đánh giá cuối. Tăng gamma thường làm vấn đề quá khớp nặng hơn.

**Câu về KNN:** Tính khoảng cách từ ảnh mới đến các mẫu huấn luyện, sắp xếp tăng dần rồi lấy $k$ láng giềng. Nếu chọn $k=3$ và hai trong ba láng giềng mang nhãn mèo, dự đoán theo bỏ phiếu đa số là mèo. Chỉ dùng một láng giềng dễ nhạy với nhiễu; chọn $k$ bằng validation, không dựa vào test.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Loss** là mất mát của mẫu hoặc batch; **cost** tổng hợp mất mát trên tập mẫu. Không nên xem mọi loss là accuracy.
- **Training**, **validation** và **test** có nhiệm vụ khác nhau. Dùng test liên tục để chọn tham số làm đánh giá cuối kém khách quan.
- **Epoch** là một lượt quét hết training; **iteration** là một lần cập nhật. Với batch nhỏ, một epoch có nhiều iteration.
- **Argmax** trả chỉ số của giá trị lớn nhất, không trả chính giá trị ấy. Softmax trả xác suất; argmax chọn lớp.
- **Histogram màu** ghi tần suất màu nhưng bỏ vị trí pixel. Hai hình khác dạng có thể có histogram tương tự.
- **HOG** mô tả hướng gradient theo vùng, giữ một phần cấu trúc không gian; nó không phải loại kernel SVM.
- **Gamma** điều khiển phạm vi ảnh hưởng của điểm trong RBF; **C** điều khiển mức phạt lỗi trong SVM biên mềm.
- **SVM** có thể mở rộng đa lớp qua OvR hoặc OvO; KNN cũng có thể bỏ phiếu giữa nhiều lớp. Logistic regression nhị phân không tự nhiên trở thành Softmax chỉ bằng đổi ngưỡng.
- **Grayscale** là ảnh một kênh; ảnh RGB thường có ba kênh. Tensor RGB thường có dạng chiều cao × chiều rộng × 3.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu.

### Câu 1

Khi chọn tốc độ học cho gradient descent, cách nào phù hợp để đánh giá lựa chọn?

A. Chọn ngẫu nhiên một giá trị và không kiểm tra lại  
B. Dùng dữ liệu xác thực để so sánh các giá trị  
C. Đặt tốc độ học bằng 1 trong mọi bài toán  
D. Chọn theo số lớp trong tập dữ liệu  

**Đáp án:** B. **Giải thích:** Tập xác thực giúp so sánh hiệu quả các lựa chọn. Tốc độ học không cố định bằng 1; chọn ngẫu nhiên không có đánh giá và số lớp không quyết định trực tiếp giá trị này.

### Câu 2

Loại nào sau đây không phải kernel thường dùng của SVM?

A. Polynomial  
B. Linear  
C. Radial Basis Function  
D. Histogram of Oriented Gradients  

**Đáp án:** D. **Giải thích:** HOG là phương pháp trích xuất đặc trưng ảnh. Linear, Polynomial và RBF là các loại kernel.

### Câu 3

Điểm khác biệt phù hợp giữa hồi quy logistic nhị phân và Softmax là gì?

A. Softmax tạo xác suất cho nhiều lớp cùng lúc  
B. Chỉ hồi quy logistic mới có đầu ra xác suất  
C. Hai phương pháp luôn có cùng số đầu ra  
D. Softmax chỉ dùng để đo khoảng cách giữa ảnh  

**Đáp án:** A. **Giải thích:** Softmax chuẩn hóa điểm số của nhiều lớp thành vector xác suất. Hồi quy logistic nhị phân cũng có đầu ra xác suất, nên B sai; hai phương pháp không luôn có cùng số đầu ra.

### Câu 4

Các cách thường dùng để mở rộng bộ phân loại nhị phân thành nhiều lớp gồm những cách nào? (chọn nhiều)

A. One-vs-Rest  
B. One-vs-One  
C. Chỉ tăng kích thước ảnh  
D. Thay tập xác thực bằng tập kiểm tra  

**Đáp án:** A, B. **Giải thích:** OvR tạo một bộ phân loại cho mỗi lớp so với phần còn lại; OvO tạo bộ phân loại cho từng cặp lớp. Hai lựa chọn kia không phải cách chuyển đổi đa lớp.

### Câu 5

Phương pháp nào có thể xử lý trực tiếp bài toán nhiều lớp bằng cách chọn lớp có điểm số lớn nhất sau khi tính điểm cho từng lớp?

A. Hồi quy logistic nhị phân với một ngưỡng duy nhất  
B. K-means không dùng nhãn  
C. Softmax  
D. Bộ phân loại nhị phân chỉ có một ranh giới  

**Đáp án:** C. **Giải thích:** Softmax tạo xác suất cho các lớp và chọn lớp cao nhất. K-means là thuật toán phân cụm không giám sát; các phương án còn lại mô tả thiết lập nhị phân.

### Câu 6

Ảnh thang độ xám thông thường có bao nhiêu kênh cường độ?

A. Một  
B. Hai  
C. Ba  
D. Bốn  

**Đáp án:** A. **Giải thích:** Mỗi pixel grayscale biểu diễn một giá trị sáng tối. RGB thường có ba kênh.

### Câu 7

Những yếu tố nào có thể làm khó việc phân loại ảnh? (chọn nhiều)

A. Thay đổi ánh sáng  
B. Đối tượng bị che khuất  
C. Thay đổi góc nhìn hoặc tỷ lệ ảnh  
D. Đặt tên tệp ảnh bằng tiếng Anh thay vì tiếng Việt  

**Đáp án:** A, B, C. **Giải thích:** Ánh sáng, che khuất, góc nhìn và tỷ lệ đều làm thay đổi hình ảnh của cùng một đối tượng nên gây khó cho phân loại. Tên tệp không nằm trong dữ liệu điểm ảnh nên không ảnh hưởng.

### Câu 8

Giả sử cần phân biệt ảnh hổ và sư tử, và muốn tìm ranh giới có biên rộng giữa hai lớp. Thuật toán nào hướng trực tiếp tới mục tiêu này?

A. KNN  
B. K-means  
C. SVM  
D. Histogram màu  

**Đáp án:** C. **Giải thích:** SVM tìm siêu phẳng phân chia và tối đa hóa biên. KNN dựa trên láng giềng; K-means phân cụm; histogram là đặc trưng, không phải bộ phân loại.

### Câu 9

Với mảng $Z=[100,50,2]$, argmax trả về gì?

A. Mảng được sắp xếp tăng dần  
B. Giá trị lớn nhất là 100  
C. Chỉ số ứng với giá trị nhỏ nhất  
D. Chỉ số ứng với giá trị lớn nhất, là 0  

**Đáp án:** D. **Giải thích:** Argmax trả về vị trí của phần tử lớn nhất. Đánh chỉ số từ 0, giá trị 100 nằm ở vị trí 0.

### Câu 10

Một SVM dùng kernel RBF đạt kết quả rất tốt trên training nhưng kém trên validation. Hướng điều chỉnh gamma nào nên được thử trước?

A. Tăng gamma để ranh giới bám sát training hơn  
B. Giảm gamma để vùng ảnh hưởng rộng hơn  
C. Tăng batch size vì SVM dùng mini-batch  
D. Thay gamma bằng số lớp của bài toán  

**Đáp án:** B. **Giải thích:** Chênh lệch lớn giữa training và validation gợi ý quá khớp. Giảm gamma làm vùng ảnh hưởng rộng hơn và ranh giới bớt uốn theo từng điểm. SVM không được điều chỉnh gamma bằng batch size hay số lớp.

### Câu 11

Đúng hay sai: Histogram màu mô tả đầy đủ vị trí của từng pixel, nên luôn phân biệt được hình tròn và hình vuông có cùng số lượng pixel đen.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Histogram đếm tần suất màu hoặc cường độ, không giữ vị trí pixel. Hai hình có thể có histogram giống nhau.

### Câu 12

Đúng hay sai: Với sáu mẫu và batch size bằng hai, một epoch có ba iteration nếu mỗi mẫu được dùng đúng một lần trong epoch.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mỗi iteration xử lý hai mẫu; sáu mẫu chia thành ba batch nên có ba lần cập nhật trong một epoch.

### Câu 13

Đúng hay sai: Nếu độ chính xác training cao nhưng validation giảm sau nhiều epoch, mô hình có thể đang quá khớp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là dấu hiệu mô hình ghi nhớ tốt dữ liệu training nhưng tổng quát kém trên dữ liệu khác.

### Câu 14

Hãy nêu luồng xử lý cơ bản để dùng HOG cùng SVM phân loại ảnh.

**Đáp án:** Chuyển ảnh sang grayscale, tính gradient và histogram hướng trong các cell, chuẩn hóa block rồi ghép thành vector HOG. Đưa vector đặc trưng vào SVM để dự đoán lớp.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Phân loại ảnh dùng dữ liệu số $X$ và nhãn $Y$ để dự đoán lớp cho ảnh mới.
- KNN bỏ phiếu từ các láng giềng; chọn $k$ bằng validation và đánh giá cuối bằng test.
- Mô hình tuyến tính tính $z=w\cdot x+b$; sigmoid phục vụ nhị phân, Softmax phục vụ nhiều lớp.
- Gradient descent giảm cost; learning rate quá lớn có thể gây dao động, quá nhỏ khiến học chậm.
- Epoch là lượt quét dữ liệu; iteration là lần cập nhật theo batch; training tốt nhưng validation kém có thể là overfitting.
- SVM tìm biên lớn; kernel RBF hỗ trợ phi tuyến, còn gamma và C ảnh hưởng hình dạng và mức phạt lỗi.
- Histogram màu đếm màu nhưng thiếu vị trí; HOG mô tả hướng gradient theo vùng và có thể kết hợp với SVM.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học sâu hơn về CNN, phát hiện và phân đoạn đối tượng).

Tiếp tục với [Mạng nơ-ron xấp xỉ hàm quyết định](../04-mang-no-ron/01-mang-no-ron-xap-xi-ham-quyet-dinh.md) để tìm hiểu cách mạng nơ-ron học ranh giới phân loại linh hoạt hơn.
