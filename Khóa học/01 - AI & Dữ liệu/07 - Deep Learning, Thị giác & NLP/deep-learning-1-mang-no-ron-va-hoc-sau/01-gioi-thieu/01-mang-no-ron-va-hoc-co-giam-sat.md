---
id: "dl1--01"
title: "Mạng nơ-ron và học có giám sát"
description: "Sau bài này bạn giải thích được mạng nơ-ron là gì, nó học từ cặp đầu vào và đầu ra ra sao, và chọn được loại mạng phù hợp với từng loại dữ liệu."
order: 1
duration: 35
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "hoc-co-giam-sat", "relu"]
objectives:
  - "Giải thích được mạng nơ-ron, học sâu và vai trò của hàm ReLU"
  - "Tính được đầu ra của một mạng nơ-ron nhỏ và mô tả vòng lặp huấn luyện"
  - "Xác định được đầu vào x và đầu ra y của các ứng dụng học có giám sát"
  - "So sánh được các loại mạng nơ-ron và hai loại dữ liệu có cấu trúc, phi cấu trúc"
prerequisites:
  - "Khuyến nghị biết Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông"
assessment: true
---

# Mạng nơ-ron và học có giám sát

> [!SUMMARY] Tóm tắt nhanh
> Mạng nơ-ron học cách biến đầu vào thành đầu ra từ các ví dụ có sẵn đáp án. Hiểu ý này giúp bạn nhận ra bài toán nào dùng được học sâu và nên chọn loại mạng nào.

## 1. Tổng quan

Nhận diện khuôn mặt, dịch máy và gợi ý quảng cáo trông rất khác nhau, nhưng thường cùng dựa trên một công cụ là mạng nơ-ron. Phần lớn giá trị kinh tế mà mạng nơ-ron tạo ra hiện nay đến từ **supervised learning** (học có giám sát). Câu hỏi cần trả lời là: mạng nơ-ron gồm những gì, và nó học bằng cách nào? Đây là bài mở đầu khóa, dựng bức tranh chung trước khi đi vào công thức chi tiết ở các bài sau.

## 2. Mục tiêu học tập

- [ ] Giải thích được mạng nơ-ron, học sâu và vai trò của hàm ReLU.
- [ ] Tính được đầu ra của một mạng nơ-ron nhỏ và mô tả vòng lặp huấn luyện.
- [ ] Xác định được đầu vào $x$ và đầu ra $y$ của các ứng dụng học có giám sát.
- [ ] So sánh được các loại mạng nơ-ron và hai loại dữ liệu có cấu trúc, phi cấu trúc.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa nên không có bài trước. Bạn nên biết Python, NumPy cơ bản, đại số tuyến tính và đạo hàm phổ thông. Bài vẫn giải thích đủ để bạn học độc lập.

Hai khái niệm cần nhớ:

- **Hàm số**: một quy tắc nhận đầu vào và trả ra đầu ra, ví dụ $f(x) = 2x + 1$.
- **Đạo hàm**: cho biết khi đầu vào thay đổi một chút thì đầu ra tăng hay giảm, nhanh hay chậm.

## 4. Thử đoán trước

Trả lời nhanh trong đầu trước khi đọc tiếp.

1. Muốn máy đoán giá nhà, bạn cần đưa cho nó những ví dụ gồm thông tin gì?
2. Giá nhà dự đoán bằng một đường thẳng theo diện tích có thể ra số âm. Bạn sẽ chặn điều đó bằng cách nào?
3. Ảnh chụp và bảng Excel khác nhau ở điểm nào khi máy tính đọc chúng?

## 5. Kiến thức cốt lõi

### 5.1. Học máy, học sâu và mạng nơ-ron

**Machine Learning** (học máy) là cách làm cho máy tính rút ra quy luật từ dữ liệu thay vì được lập trình từng quy tắc. **Deep Learning** (học sâu) là một nhánh của học máy, chuyên huấn luyện **Artificial Neural Network** (ANN, mạng nơ-ron nhân tạo). Chữ "sâu" chỉ việc mạng có nhiều **layer** (lớp) nối tiếp nhau.

Mạng nơ-ron lấy cảm hứng từ não bộ. Nó có thể học ra những mối quan hệ phức tạp giữa **input** (đầu vào) và **output** (đầu ra).

Học sâu nổi bật ở ba điểm:

- Tự học **feature** (đặc trưng) từ dữ liệu, người làm không phải tự viết quy tắc trích xuất.
- Xử lý tốt hình ảnh, âm thanh và văn bản.
- Đạt kết quả vượt trội trong nhiều bài toán trí tuệ nhân tạo phức tạp.

Ví dụ minh họa: để nhận ra con mèo trong ảnh, cách làm thủ công phải tự định nghĩa thế nào là tai, ria, mắt. Với học sâu, bạn đưa nhiều ảnh đã gắn nhãn và mạng tự tìm các dấu hiệu hữu ích.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng mạng nơ-ron mô phỏng cách hoạt động của não bộ. Nói chính xác hơn, nó chỉ lấy cảm hứng từ não. Một nơ-ron nhân tạo là một phép tính toán học đơn giản, khác xa nơ-ron sinh học.

### 5.2. Một nơ-ron đơn lẻ

Mô hình đơn giản nhất chỉ có một nơ-ron. Nó làm ba việc: nhận đầu vào $x$, áp dụng một phép tính, rồi xuất đầu ra $y$. Dạng cổ điển của mô hình này được gọi là **perceptron**.

Phép tính gồm hai bước. Đầu tiên nhân đầu vào với **weight** (trọng số) $w$ và cộng **bias** (hệ số chặn) $b$. Sau đó đưa kết quả qua một **activation function** (hàm kích hoạt) $g$:

$$\hat{y} = g(wx + b)$$

Ký hiệu $\hat{y}$ là giá trị mạng dự đoán, còn $y$ là đáp án đúng. Perceptron nguyên bản dùng hàm bước, chỉ trả ra một trong hai giá trị. Mạng hiện đại dùng các hàm mượt hơn hoặc ReLU.

### 5.3. Hàm ReLU

**ReLU** (Rectified Linear Unit, đơn vị tuyến tính chỉnh lưu) là một hàm kích hoạt rất phổ biến:

$$\text{ReLU}(z) = \max(z, 0)$$

Giá trị âm bị đưa về 0, giá trị dương được giữ nguyên. Ví dụ tính tay: $\text{ReLU}(-3) = 0$ và $\text{ReLU}(5) = 5$.

Người ta chuộng ReLU ở lớp ẩn vì hai lý do:

- Mạng thường học nhanh hơn so với khi dùng **sigmoid** hoặc **tanh**.
- Giảm vấn đề **vanishing gradient** (đạo hàm tiêu biến). Đây là khi tín hiệu dùng để sửa trọng số nhỏ dần, khiến mạng học rất chậm.

Sigmoid và tanh gần như đi ngang khi đầu vào rất lớn hoặc rất nhỏ, nên đạo hàm gần bằng 0. ReLU có đạo hàm bằng 1 trên toàn bộ phía dương.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng ReLU tránh được vanishing gradient. Thực tế ReLU chỉ giảm bớt vấn đề này. Ở phía âm đạo hàm bằng 0, nên một nơ-ron luôn nhận giá trị âm sẽ ngừng học.

### 5.4. Ghép thành mạng nhiều lớp

**Deep Neural Network** (DNN, mạng nơ-ron sâu) xếp nhiều nơ-ron thành các lớp:

| Lớp | Nhiệm vụ | Hàm kích hoạt thường gặp |
|---|---|---|
| **Input layer** (lớp đầu vào) | Nhận dữ liệu | Không có |
| **Hidden layer** (lớp ẩn) | Mỗi nơ-ron xử lý một phần thông tin | ReLU hoặc hàm phi tuyến khác |
| **Output layer** (lớp đầu ra) | Trả kết quả cuối cùng | Tùy bài toán, ví dụ sigmoid hoặc softmax |

**Sigmoid** cho ra số từ 0 đến 1, hợp với câu hỏi có hoặc không. **Softmax** chia xác suất cho nhiều nhóm, hợp với việc chọn một trong nhiều loại.

Trong mạng kết nối dày đặc, mỗi nơ-ron của một lớp nhận tín hiệu từ mọi nơ-ron của lớp trước. Nhờ đó mạng có sức biểu diễn lớn.

```mermaid
flowchart LR
    X1["Diện tích"] --> H1["Nơ-ron ẩn 1"]
    X1 --> H2["Nơ-ron ẩn 2"]
    X2["Số phòng ngủ"] --> H1
    X2 --> H2
    H1 --> Y["Giá dự đoán"]
    H2 --> Y
```

### 5.5. Mạng học từ dữ liệu ra sao

Học có giám sát nghĩa là mỗi ví dụ huấn luyện gồm đầu vào $x$ kèm đáp án mong muốn $y$. Mục tiêu là học một hàm ánh xạ từ $x$ sang $y$, để dự đoán được cho đầu vào mới. Quá trình huấn luyện là một vòng lặp:

```mermaid
flowchart TD
    A["Dữ liệu x và y"] --> B["Lan truyền xuôi"]
    B --> C["Tính mức sai lệch"]
    C --> D["Lan truyền ngược"]
    D --> E["Cập nhật trọng số"]
    E --> B
```

1. **Forward propagation** (lan truyền xuôi): tín hiệu đi từ đầu vào qua các lớp ẩn đến đầu ra. Mỗi nơ-ron tính giá trị dựa trên trọng số và hàm kích hoạt.
2. **Loss function** (hàm mất mát): so sánh dự đoán $\hat{y}$ với đáp án $y$ để đo mức sai.
3. **Backpropagation** (lan truyền ngược): tính xem mỗi trọng số góp phần vào lỗi như thế nào.
4. **Gradient descent** (hạ theo độ dốc): chỉnh trọng số theo hướng làm lỗi giảm.

Vòng lặp chạy đến khi mô hình đạt kết quả mong muốn. Có hai nhóm cải tiến hay dùng. **Optimizer** (bộ tối ưu) như Adam, RMSprop giúp quá trình học nhanh hơn. **Regularization** (điều chuẩn) như L1, L2 hạn chế **overfitting** (quá khớp), tức mô hình thuộc lòng dữ liệu huấn luyện nhưng đoán kém trên dữ liệu mới.

### 5.6. Học có giám sát đang tạo giá trị ở đâu

| Ứng dụng | Đầu vào $x$ | Đầu ra $y$ | Loại mạng thường dùng |
|---|---|---|---|
| Bất động sản | Diện tích, số phòng ngủ | Giá nhà | Mạng tiêu chuẩn |
| Quảng cáo trực tuyến | Thông tin quảng cáo và người dùng | Có nhấp chuột hay không | Mạng tiêu chuẩn |
| Gắn thẻ ảnh | Ảnh | Một trong hơn 1000 danh mục | CNN |
| Nhận dạng giọng nói | Đoạn âm thanh | Văn bản phiên âm | RNN |
| Dịch máy | Câu tiếng Anh | Câu tiếng Trung | RNN |
| Xe tự hành | Ảnh và dữ liệu radar | Vị trí các xe khác | Kiến trúc phức hợp |

Theo tài liệu khóa học, quảng cáo trực tuyến là ứng dụng mang lại lợi nhuận cao nhất của học sâu. Hệ thống dự đoán khả năng người dùng nhấp vào quảng cáo, từ đó chọn quảng cáo phù hợp và tăng doanh thu. Với xe tự hành, việc biết vị trí các phương tiện khác là một thành phần quan trọng của hệ thống điều khiển.

### 5.7. Các loại mạng nơ-ron

- **Mạng tiêu chuẩn**: các lớp kết nối dày đặc như ở trên, dùng cho bất động sản, quảng cáo.
- **CNN** (Convolutional Neural Network, mạng nơ-ron tích chập): chuyên xử lý ảnh và **computer vision** (thị giác máy tính).
- **RNN** (Recurrent Neural Network, mạng nơ-ron hồi quy): xử lý dữ liệu dạng chuỗi theo thời gian như âm thanh, ngôn ngữ.
- **Kiến trúc phức hợp**: ghép nhiều loại mạng. Xe tự hành có thể dùng CNN cho ảnh và một thành phần khác cho dữ liệu radar.

### 5.8. Dữ liệu có cấu trúc và phi cấu trúc

| Tiêu chí | **Structured data** (có cấu trúc) | **Unstructured data** (phi cấu trúc) |
|---|---|---|
| Hình thức | Bảng, cơ sở dữ liệu, cột có nghĩa rõ ràng | Ảnh, âm thanh, video, văn bản |
| Ví dụ | Diện tích nhà, tuổi người dùng, đặc điểm quảng cáo | Ảnh vật thể, giọng nói, đoạn văn |
| Bài toán | Đoán giá nhà, đề xuất sản phẩm | Nhận dạng vật thể, phiên âm, phân tích ngôn ngữ |

Trước đây máy tính xử lý dữ liệu phi cấu trúc khá kém, và học sâu đã cải thiện đáng kể khả năng này. Những thành công như nhận ra mèo trong ảnh dễ gây ấn tượng với truyền thông. Tuy vậy, dữ liệu có cấu trúc cũng tạo ra giá trị rất lớn qua quảng cáo, đề xuất sản phẩm và khai thác cơ sở dữ liệu.

## 6. Giải thích chi tiết

### Vì sao cần hàm phi tuyến

Giả sử bỏ hàm kích hoạt, mỗi lớp chỉ còn phép nhân và cộng. Ghép hai lớp như vậy được $w_2(w_1x + b_1) + b_2$, vẫn là một đường thẳng theo $x$. Thêm bao nhiêu lớp cũng không vẽ được đường cong. Hàm phi tuyến như ReLU cho phép mạng ghép nhiều đoạn gấp khúc thành hình dạng phức tạp.

### Nhiều lớp hơn có luôn tốt hơn không

Thêm lớp ẩn làm mạng biểu diễn được nhiều quan hệ hơn. Đổi lại, mạng cần nhiều dữ liệu và tính toán hơn, và dễ quá khớp nếu dữ liệu ít.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng càng nhiều lớp ẩn thì mạng càng mạnh. Điều này chỉ đúng về khả năng biểu diễn. Mạng sâu hơn không bảo đảm dự đoán tốt hơn trên dữ liệu mới, và có thể khó huấn luyện hơn.

### Điểm mạnh và điểm yếu

| Điểm mạnh | Điểm yếu |
|---|---|
| Tự trích xuất đặc trưng | Cần nhiều dữ liệu huấn luyện |
| Học được từ ảnh, âm thanh, video, văn bản | Đòi hỏi tính toán lớn, thường cần GPU hoặc TPU |
| Tổng quát hóa tốt nếu huấn luyện đúng cách | Dễ quá khớp nếu không xử lý tốt |

Khi có đủ dữ liệu, mạng nơ-ron có thể học những quan hệ rất phức tạp giữa $x$ và $y$. Điều kiện "đủ dữ liệu" rất quan trọng. Giả sử bạn chỉ có vài chục dòng trong một bảng tính, một mô hình đơn giản thường là lựa chọn hợp lý hơn.

### Vì sao gần đây mới bùng nổ

Ý tưởng mạng nơ-ron đã có từ lâu. Ba yếu tố giúp nó phát triển mạnh gần đây là **big data** (dữ liệu lớn), sức mạnh tính toán nhờ GPU và các cải tiến thuật toán. Bài kế tiếp phân tích kỹ từng yếu tố.

### Ứng dụng rộng đến đâu

| Lĩnh vực | Ví dụ |
|---|---|
| Trợ lý và tự động hóa | Siri, Google Assistant, chatbot như ChatGPT, Bard (nay là Gemini) |
| Thị giác máy tính | Face ID, camera thông minh, phát hiện vật thể cho xe tự lái và giám sát an ninh |
| Xử lý ngôn ngữ tự nhiên (NLP) | Google Translate, DeepL, phân tích cảm xúc, chatbot |
| Y tế | Chẩn đoán từ ảnh X-quang, MRI; dự đoán bệnh từ dữ liệu bệnh nhân |
| Tài chính và kinh doanh | Dự đoán giá cổ phiếu, quản lý rủi ro, phát hiện gian lận |
| Sáng tạo nội dung | Tạo nhạc, vẽ tranh, viết văn bản, chỉnh sửa ảnh, video và deepfake |

> [!WARNING] Cảnh báo
> Có ứng dụng không có nghĩa là kết quả luôn đáng tin. Giá cổ phiếu rất khó dự đoán. Chẩn đoán y tế cần chuyên gia kiểm tra. Deepfake có thể bị dùng để mạo danh người khác.

> [!TIP] Mẹo
> Gặp một bài toán mới, hãy viết ra hai dòng: "x là gì" và "y là gì". Nếu bạn thu thập được nhiều cặp như vậy, đó là ứng viên cho học có giám sát.

Về kiến trúc, bảng ghép ứng dụng với loại mạng chỉ là điểm xuất phát. Ngày nay kiến trúc Transformer được dùng rất nhiều cho ngôn ngữ và giọng nói, bên cạnh hoặc thay cho RNN.

## 7. Ví dụ minh họa

**Tình huống.** Giả sử bạn muốn đoán giá một căn nhà 80 m², có 3 phòng ngủ. Các trọng số dưới đây do ta tự đặt để dễ tính. Trong thực tế, mạng học ra chúng từ dữ liệu.

**Bước 1: một nơ-ron, chỉ dùng diện tích.** Đặt $\hat{y} = \text{ReLU}(0.05x - 1)$, đơn vị giá là tỷ đồng. Với $x = 80$, kết quả là 3. Với $x = 10$, biểu thức trong ngoặc bằng $-0.5$, ReLU đưa về 0. Nhờ vậy giá dự đoán không bị âm.

**Bước 2: hai nơ-ron ẩn.** Gọi $x_1$ là diện tích, $x_2$ là số phòng ngủ.

- Nơ-ron 1 đại diện cho quy mô: $a_1 = \text{ReLU}(0.05x_1 - 1) = 3$.
- Nơ-ron 2 đại diện cho phần phòng ngủ vượt mức 2: $a_2 = \text{ReLU}(x_2 - 2) = 1$.
- Đầu ra: $\hat{y} = a_1 + 0.5a_2 + 0.2 = 3.7$.

Lớp đầu ra ở đây không dùng thêm hàm kích hoạt vì ta cần một con số bất kỳ. Tên gọi cho từng nơ-ron ẩn chỉ để dễ hình dung. Mạng thật tự quyết định mỗi nơ-ron biểu diễn điều gì.

**Bước 3: đo lỗi.** Giả sử giá thật là 4 tỷ đồng. Dùng bình phương sai số, $L = (\hat{y} - y)^2 = (3.7 - 4)^2 = 0.09$.

**Bước 4: sửa một tham số.** Xét hệ số chặn của lớp đầu ra, đang bằng 0.2. Đạo hàm của lỗi theo nó là $2(\hat{y} - y) = -0.6$. Với **learning rate** (tốc độ học) 0.1, giá trị mới là $0.2 - 0.1 \times (-0.6) = 0.26$.

**Bước 5: kiểm tra.** Dự đoán mới là 3.76, lỗi còn 0.0576 (tính tay). Lỗi đã giảm. Huấn luyện thật cập nhật mọi trọng số cùng lúc và lặp lại nhiều lần trên nhiều căn nhà.

**Viết bằng NumPy.** Mỗi cột của $X$ là một căn nhà. $X$ có hình $(n_x, m)$, với $n_x = 2$ đặc trưng và $m = 2$ mẫu.

```python
import numpy as np

def relu(z):
    return np.maximum(z, 0)

X = np.array([[80, 50],
              [3, 1]])
W1 = np.array([[0.05, 0.0],
               [0.0, 1.0]])
b1 = np.array([[-1.0], [-2.0]])
W2 = np.array([[1.0, 0.5]])
b2 = np.array([[0.2]])

A1 = relu(W1 @ X + b1)
Y_hat = W2 @ A1 + b2
print(Y_hat)
```

Căn thứ nhất cho 3.7 như đã tính. Căn thứ hai cho $a_1 = 1.5$, $a_2 = 0$, nên giá dự đoán là 1.7.

## 8. Thực hành

**Đề bài.** Dùng mạng có $a_1 = \text{ReLU}(0.05x_1 - 1)$, $a_2 = \text{ReLU}(x_2 - 2)$ và $\hat{y} = a_1 + 0.5a_2 + b$, với $b = 0.2$.

- [ ] Tính $\hat{y}$ cho căn nhà 120 m², 4 phòng ngủ.
- [ ] Tính $\hat{y}$ cho căn nhà 15 m², 1 phòng ngủ.
- [ ] Căn 120 m² có giá thật 6 tỷ đồng. Tính bình phương sai số.
- [ ] Cập nhật $b$ một lần với tốc độ học 0.1, rồi tính lại lỗi.
- [ ] Xác định $x$, $y$ và loại dữ liệu cho bài toán lọc thư rác.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

- Căn 120 m²: $a_1 = 5$, $a_2 = 2$, nên $\hat{y} = 5 + 1 + 0.2 = 6.2$.
- Căn 15 m²: cả hai biểu thức trong ReLU đều âm, nên $a_1 = a_2 = 0$ và $\hat{y} = 0.2$.
- Lỗi: $(6.2 - 6)^2 = 0.04$.
- Đạo hàm theo $b$ là $2 \times 0.2 = 0.4$. Giá trị mới $b = 0.2 - 0.1 \times 0.4 = 0.16$. Dự đoán mới 6.16, lỗi 0.0256. Dấu đạo hàm dương nên $b$ giảm.
- Lọc thư rác: $x$ là nội dung thư, $y$ là "rác" hoặc "không rác". Nội dung thư là văn bản, thuộc dữ liệu phi cấu trúc.

</details>

## 9. Những lỗi thường gặp

- **Nhầm học sâu với toàn bộ học máy** — học sâu chỉ là một nhánh, dùng mạng nơ-ron nhiều lớp.
- **Nhầm lan truyền ngược với gradient descent** — lan truyền ngược tính đạo hàm, gradient descent dùng đạo hàm đó để cập nhật trọng số.
- **Nhầm dữ liệu có cấu trúc với dữ liệu "quan trọng hơn" hay "kém hơn"** — khác nhau ở hình thức tổ chức, cả hai đều tạo giá trị.
- **Nhầm mạng sâu hơn với mạng tốt hơn** — phải đánh giá trên dữ liệu mà mạng chưa thấy khi huấn luyện.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu, không nhìn lại bài.

1. Một nơ-ron làm gì với đầu vào của nó?
2. Vì sao mạng cần hàm phi tuyến như ReLU?
3. Một vòng huấn luyện gồm những bước nào, mỗi bước để làm gì?
4. Hãy chọn một ứng dụng bạn dùng hằng ngày và chỉ ra $x$, $y$, loại dữ liệu.

## 11. Câu hỏi ôn tập

### Câu 1

Phát biểu nào mô tả đúng quan hệ giữa học sâu và học máy?

A. Học máy là một nhánh của học sâu, chỉ dùng cho dữ liệu dạng bảng  
B. Học sâu là một nhánh của học máy, dùng mạng nơ-ron nhiều lớp  
C. Học sâu và học máy là hai lĩnh vực tách biệt, không dùng chung dữ liệu  
D. Học sâu là học máy trong đó con người viết sẵn mọi quy tắc trích đặc trưng  

**Đáp án:** B. **Giải thích:** Học sâu nằm trong học máy và huấn luyện mạng nơ-ron nhiều lớp. A đảo ngược quan hệ. C sai vì hai khái niệm lồng nhau. D sai vì học sâu tự học đặc trưng từ dữ liệu.

### Câu 2

Một nơ-ron tính $\text{ReLU}(wx + b)$ với $w = 2$, $b = -10$ và $x = 3$. Đầu ra là bao nhiêu?

A. $-4$  
B. $4$  
C. $0$  
D. $6$  

**Đáp án:** C. **Giải thích:** $wx + b = 6 - 10 = -4$, và $\text{ReLU}(-4) = 0$. A quên áp dụng ReLU. B lấy trị tuyệt đối. D bỏ qua hệ số chặn.

### Câu 3

Giả sử một công ty muốn xây hệ thống gắn thẻ tự động cho ảnh sản phẩm. Loại mạng nào là lựa chọn phù hợp nhất để bắt đầu?

A. Mạng nơ-ron tích chập  
B. Mạng nơ-ron hồi quy dành cho chuỗi thời gian  
C. Một nơ-ron đơn lẻ nhận diện tích ảnh làm đầu vào  
D. Mạng tiêu chuẩn chỉ nhận tên tệp và ngày chụp  

**Đáp án:** A. **Giải thích:** CNN được thiết kế cho ảnh. B hợp với dữ liệu chuỗi như âm thanh, ngôn ngữ. C và D không sử dụng nội dung của ảnh nên không thể nhận ra vật thể.

### Câu 4

Trong một vòng huấn luyện, lan truyền ngược có vai trò gì?

A. Đưa dữ liệu từ lớp đầu vào qua các lớp ẩn để tạo ra dự đoán  
B. Thu thập thêm ví dụ có gắn nhãn khi mô hình dự đoán sai nhiều  
C. Đổi hàm kích hoạt ở các lớp ẩn cho đến khi lỗi ngừng giảm  
D. Tính đạo hàm của lỗi theo từng trọng số của mạng  

**Đáp án:** D. **Giải thích:** Lan truyền ngược tính đạo hàm để gradient descent biết cách chỉnh trọng số. A mô tả lan truyền xuôi. B là việc thu thập dữ liệu. C không phải một bước của huấn luyện.

### Câu 5

Những bộ dữ liệu nào sau đây là dữ liệu phi cấu trúc? (chọn nhiều)

A. Các đoạn ghi âm cuộc gọi chăm sóc khách hàng  
B. Bảng gồm diện tích, số phòng ngủ và giá của từng căn nhà  
C. Ảnh X-quang chụp tại phòng khám  
D. Nội dung các bài đánh giá do người mua tự viết  

**Đáp án:** A, C, D. **Giải thích:** Âm thanh, ảnh và văn bản tự do không được tổ chức thành các cột có nghĩa rõ ràng. B là bảng với từng cột xác định nên là dữ liệu có cấu trúc.

### Câu 6

Đúng hay sai: Cứ thêm lớp ẩn vào mạng nơ-ron thì độ chính xác trên dữ liệu mới chắc chắn tăng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhiều lớp hơn làm tăng khả năng biểu diễn, nhưng mạng có thể quá khớp khi dữ liệu ít hoặc khó huấn luyện hơn.

### Câu 7

Giả sử bạn xây mô hình dự đoán người dùng có nhấp vào một quảng cáo hay không. Cách xác định $x$ và $y$ nào đúng?

A. $x$ là việc người dùng có nhấp hay không, $y$ là thông tin về quảng cáo  
B. $x$ là doanh thu của cả tháng, $y$ là độ tuổi của từng người dùng  
C. $x$ là thông tin quảng cáo và người dùng, $y$ là có nhấp hay không  
D. $x$ là trọng số của mạng, $y$ là hàm kích hoạt ở lớp đầu ra  

**Đáp án:** C. **Giải thích:** Đầu vào là thông tin có trước khi dự đoán, đầu ra là điều cần đoán. A đảo ngược hai vai trò. B không khớp với bài toán. D nhầm thành phần của mạng với dữ liệu.

### Câu 8

Vì sao một mạng nơ-ron nhiều lớp cần hàm kích hoạt phi tuyến ở các lớp ẩn?

**Đáp án:** Nếu không có hàm phi tuyến, ghép nhiều lớp vẫn chỉ tương đương một phép biến đổi tuyến tính (kể cả hệ số chặn), nên mạng không học được các quan hệ dạng cong hay gấp khúc giữa đầu vào và đầu ra.

## 12. Tóm tắt kiến thức

- Học sâu là nhánh của học máy, dùng mạng nơ-ron nhiều lớp và tự học đặc trưng từ dữ liệu.
- Một nơ-ron tính tổng có trọng số, cộng hệ số chặn rồi áp dụng hàm kích hoạt. ReLU là $\max(z, 0)$.
- Huấn luyện là vòng lặp: lan truyền xuôi, đo lỗi, lan truyền ngược, cập nhật trọng số.
- Học có giám sát học ánh xạ từ $x$ sang $y$ và đang tạo phần lớn giá trị kinh tế của mạng nơ-ron.
- Mạng tiêu chuẩn hợp dữ liệu dạng bảng, CNN hợp ảnh, RNN hợp chuỗi; bài toán phức tạp có thể ghép nhiều loại.
- Dữ liệu lớn, GPU và thuật toán tốt hơn là ba động lực giúp học sâu phát triển mạnh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: sách Deep Learning của Goodfellow, Bengio và Courville; các khái niệm supervised learning, perceptron, activation function, backpropagation.

## 14. Bài học tiếp theo

Học tiếp [Vì sao học sâu bùng nổ và lời khuyên từ người tiên phong](./02-vi-sao-hoc-sau-bung-no-va-loi-khuyen-tu-nguoi-tien.md) để hiểu dữ liệu, tính toán và thuật toán đã thúc đẩy mạng nơ-ron như thế nào.
