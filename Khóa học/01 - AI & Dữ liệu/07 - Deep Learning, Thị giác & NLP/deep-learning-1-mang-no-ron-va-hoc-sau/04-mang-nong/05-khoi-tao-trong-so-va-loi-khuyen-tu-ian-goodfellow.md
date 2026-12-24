---
id: "dl1--16"
title: "Khởi tạo trọng số và lời khuyên từ Ian Goodfellow"
description: "Sau bài này, người học khởi tạo đúng trọng số cho mạng nơ-ron, giải thích được tính đối xứng và nắm các lời khuyên học AI của Ian Goodfellow."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "mang-no-ron", "khoi-tao-trong-so", "pha-vo-doi-xung", "gan"]
objectives:
  - "Giải thích vì sao khởi tạo mọi trọng số bằng 0 làm các đơn vị ẩn học giống hệt nhau"
  - "Vận dụng NumPy để khởi tạo trọng số ngẫu nhiên nhỏ và bias bằng 0 với đúng kích thước"
  - "So sánh cách khởi tạo nhân 0.01, Xavier và He, rồi chọn cách phù hợp"
  - "Liệt kê các ý chính về GAN, bảo mật học máy và lời khuyên của Ian Goodfellow"
prerequisites:
  - "Bài trước: Gradient descent cho mạng một lớp ẩn"
assessment: true
---

# Khởi tạo trọng số và lời khuyên từ Ian Goodfellow

> [!SUMMARY] Tóm tắt nhanh
> Trọng số khởi tạo sai có thể khiến mạng nơ-ron học rất chậm hoặc nhiều đơn vị ẩn chỉ làm cùng một việc. Bài này chỉ ra cách khởi tạo đúng, kèm những kinh nghiệm của Ian Goodfellow cho người mới học AI.

## 1. Tổng quan

Bạn đã có công thức lan truyền tiến, lan truyền ngược và quy tắc cập nhật tham số cho mạng một lớp ẩn. Còn một câu hỏi: trước bước lặp đầu tiên, trọng số $W$ và **bias** (giá trị bù) $b$ nên bằng bao nhiêu? Gradient descent chỉ chỉnh dần từ điểm xuất phát, nên điểm xuất phát tồi có thể làm cả quá trình huấn luyện thất bại. Bài này khép lại phần kiến thức mới về mạng một lớp ẩn, trước khi bạn ôn tập và chuyển sang mạng sâu.

## 2. Mục tiêu học tập

- [ ] Giải thích được vì sao khởi tạo toàn số 0 gây ra tính đối xứng.
- [ ] Viết được mã NumPy khởi tạo tham số đúng kích thước.
- [ ] So sánh được hệ số 0.01, Xavier và He.
- [ ] Nêu được các ý chính trong cuộc trò chuyện với Ian Goodfellow.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Gradient descent cho mạng một lớp ẩn](./04-gradient-descent-cho-mang-mot-lop-an.md) nếu các ký hiệu dưới đây còn lạ.

- Lan truyền tiến: $Z^{[1]} = W^{[1]}X + b^{[1]}$, $A^{[1]} = g(Z^{[1]})$, $Z^{[2]} = W^{[2]}A^{[1]} + b^{[2]}$, $A^{[2]} = \sigma(Z^{[2]})$.
- Cập nhật tham số: $W := W - \alpha \, dW$. Nếu hai trọng số bắt đầu bằng nhau và luôn nhận gradient bằng nhau thì chúng mãi bằng nhau.

## 4. Thử đoán trước

1. Hồi quy logistic khởi tạo $w = 0$ có học được không?
2. Một lớp ẩn có 100 đơn vị, tất cả xuất phát với cùng bộ trọng số. Sau 1.000 bước, lớp này học được bao nhiêu đặc trưng khác nhau?
3. Nếu cần số ngẫu nhiên, trọng số lớn hay nhỏ thì tốt hơn?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao cần quan tâm đến khởi tạo

Khi xây mạng nơ-ron, bạn phải gán giá trị ban đầu cho mọi $W$ và $b$. Gán không đúng cách, mạng có thể không học được hoặc học rất chậm.

Với **logistic regression** (hồi quy logistic), khởi tạo trọng số bằng 0 vẫn hoạt động tốt. Mô hình chỉ có một đơn vị, và gradient của mỗi trọng số phụ thuộc vào đặc trưng đầu vào tương ứng, nên các trọng số tự tách nhau ra. Mạng có lớp ẩn thì khác: khởi tạo tất cả trọng số bằng 0 khiến nó không hoạt động hiệu quả.

### 5.2. Tính đối xứng

Giả sử hai đơn vị ẩn trong cùng một lớp có trọng số vào và trọng số ra giống hệt nhau. Chúng nhận cùng đầu vào, tính ra cùng kết quả, rồi nhận cùng gradient. Sau khi cập nhật, chúng vẫn giống nhau, và điều này lặp lại ở mọi bước.

Hiện tượng đó gọi là **symmetry** (tính đối xứng). Hậu quả:

- Mọi đơn vị ẩn trong lớp tính toán như nhau, mạng không có sự đa dạng.
- Dù cập nhật nhiều lần, mạng vẫn không học được các đặc trưng khác nhau.
- Có nhiều đơn vị ẩn trở nên vô nghĩa, vì chúng chỉ tương đương một đơn vị được sao chép.

```mermaid
flowchart TD
  A["Hai đơn vị ẩn có trọng số giống nhau"] --> B["Đầu ra a1 bằng a2"]
  B --> C["Gradient của hai đơn vị bằng nhau"]
  C --> D["Cập nhật giống nhau"]
  D --> A
  E["Khởi tạo ngẫu nhiên"] --> F["Phá vỡ đối xứng"]
  F --> G["Mỗi đơn vị học một đặc trưng riêng"]
```

### 5.3. Khởi tạo ngẫu nhiên với giá trị nhỏ

Cách xử lý là **random initialization** (khởi tạo ngẫu nhiên): cho mỗi đơn vị một điểm xuất phát khác nhau để **symmetry breaking** (phá vỡ đối xứng).

```python
import numpy as np

W1 = np.random.randn(2, 2) * 0.01
b1 = np.zeros((2, 1))
W2 = np.random.randn(1, 2) * 0.01
b2 = np.zeros((1, 1))
```

- `np.random.randn(2, 2)` sinh ma trận $2 \times 2$ từ **phân phối Gaussian** chuẩn, trung bình 0 và độ lệch chuẩn 1.
- Nhân với 0.01 để giá trị nhỏ, giúp gradient descent hoạt động tốt.
- Bias khởi tạo bằng 0 được, vì $W$ ngẫu nhiên đã đủ để các đơn vị khác nhau.

Tổng quát, $W^{[l]}$ có kích thước $(n^{[l]}, n^{[l-1]})$ và $b^{[l]}$ có kích thước $(n^{[l]}, 1)$, trong đó $n^{[l]}$ là số đơn vị của lớp $l$.

### 5.4. Chọn độ lớn: 0.01, Xavier hay He

Với mạng đơn giản, nông, nhân 0.01 là đủ. Với mạng sâu, tín hiệu đi qua nhiều lớp nên hệ số cố định dễ làm nó co dần hoặc phình dần. Khi đó ta chỉnh độ lớn theo số đầu vào $n^{[l-1]}$ của mỗi lớp.

| Cách khởi tạo | Hệ số nhân với `randn` | Thường dùng khi |
|---|---|---|
| Hệ số nhỏ cố định | $0.01$ | Mạng nông, đơn giản |
| **Xavier initialization** (khởi tạo Xavier) | $\sqrt{1 / n^{[l-1]}}$ | Mạng sâu dùng tanh |
| **He initialization** (khởi tạo He) | $\sqrt{2 / n^{[l-1]}}$ | Mạng sâu dùng ReLU |

Công thức Xavier trong bảng là dạng rút gọn phổ biến. Một dạng khác dùng cả số đầu vào và đầu ra: $\sqrt{2 / (n^{[l-1]} + n^{[l]})}$. He có thêm thừa số 2 vì ReLU đưa phần đầu vào âm về 0, làm mất bớt tín hiệu.

### 5.5. Ian Goodfellow và con đường đến GAN

Ian Goodfellow nghiên cứu **generative models** (mô hình sinh), tức mô hình học cách tạo ra dữ liệu mới giống dữ liệu thật, trong thời gian dài. Trước khi phát minh ra GAN, anh làm việc với **Boltzmann machines** (máy Boltzmann) và **sparse coding** (mã hóa thưa), rồi nhận ra các phương pháp này có nhiều hạn chế.

**GAN** (Generative Adversarial Network, mạng đối sinh) gồm hai mạng thi đấu với nhau: mạng sinh tạo dữ liệu giả, mạng phân biệt cố nhận ra đâu là thật, đâu là giả. Ý tưởng này bật ra khi Ian tranh luận với bạn bè ở quán bar. Anh về nhà lúc nửa đêm, lập trình phiên bản đầu tiên ngay đêm đó, và nó chạy được ngay mà không cần tinh chỉnh nhiều.

Một trải nghiệm cá nhân cũng ảnh hưởng đến anh. Ian từng bị đau đầu nghiêm trọng và bác sĩ nghi anh bị xuất huyết não. Trong lúc chờ kết quả chụp MRI, anh nhận ra đam mê lớn nhất của mình là AI. Sự kiện này củng cố cam kết của anh với nghiên cứu.

Các ứng dụng của GAN được nhắc đến:

- **Semi-supervised learning** (học bán giám sát): học từ ít dữ liệu có nhãn kèm nhiều dữ liệu không nhãn.
- Tạo dữ liệu huấn luyện cho các mô hình AI khác.
- Mô phỏng thí nghiệm khoa học, tạo dữ liệu giả lập để nghiên cứu.

Thách thức lớn là làm cho việc huấn luyện GAN ổn định. Theo Ian, học sâu cũng từng gặp vấn đề tương tự khoảng 10 năm trước đó. Nếu cải thiện được độ ổn định, GAN sẽ tiếp tục thống trị; nếu không, các mô hình sinh khác có thể thay thế.

### 5.6. Lời khuyên và bảo mật học máy

Trọng tâm của lĩnh vực đã đổi theo thời gian, tính từ thời điểm phỏng vấn:

| Thời điểm | Mối quan tâm chính |
|---|---|
| Khoảng 10 năm trước đó | Làm sao để AI hoạt động được |
| Khoảng 5 năm trước đó | AI đã xử lý được hình ảnh và âm thanh phức tạp |
| Lúc phỏng vấn | Rất nhiều hướng: học tăng cường, học không giám sát, AI công bằng và không thiên vị, tác động xã hội |

Lời khuyên cho người mới:

- Không nhất thiết phải có bằng tiến sĩ để làm AI.
- Tạo dự án mã nguồn mở trên GitHub để được chú ý.
- Viết bài nghiên cứu và đăng trên arXiv.
- Áp dụng AI vào lĩnh vực mình thích; ví dụ thích sinh học thì làm mô hình nhận diện chim.
- Quan trọng nhất: học lý thuyết song song với thực hành.

Ian cũng quan tâm đến **machine learning security** (bảo mật học máy). Học máy đối mặt với những vấn đề tương tự bảo mật ứng dụng (kẻ tấn công thay đổi mã) và bảo mật mạng (giả mạo danh tính). Một khái niệm tiêu biểu là **adversarial examples** (mẫu đối kháng): đầu vào giả được tạo ra để đánh lừa mô hình. Bảo mật nên được tích hợp ngay từ đầu, thay vì vá sau.

## 6. Giải thích chi tiết

### Toàn số 0 gây ra điều gì

Với tanh hoặc ReLU (quy ước $\text{ReLU}(0) = 0$), khi mọi $W$ và $b$ bằng 0 thì $A^{[1]} = 0$. Vì vậy $dW^{[2]} = 0$. Sai số truyền ngược về lớp ẩn phải nhân với $W^{[2]} = 0$ nên $dW^{[1]} = 0$. Chỉ $b^{[2]}$ thay đổi.

Với sigmoid ở lớp ẩn, $A^{[1]} = 0.5$ nên trọng số có thể thay đổi, nhưng các đơn vị ẩn vẫn thay đổi giống hệt nhau. Gốc rễ của vấn đề là **giống nhau**, không riêng số 0. Khởi tạo mọi trọng số bằng 0.5 cũng bị đối xứng.

> [!WARNING] Cẩn thận với hằng số
> Đừng thay `np.zeros` bằng `np.ones` hay một hằng số khác cho $W$. Mọi đơn vị trong lớp vẫn là bản sao của nhau.

### Vì sao trọng số không nên lớn

Trọng số lớn làm $|z|$ lớn. Với tanh và sigmoid, $|z|$ lớn rơi vào vùng **saturation** (bão hòa), nơi đường cong gần như nằm ngang. Đạo hàm gần 0 nên gradient nhỏ và mạng học chậm.

Tính tay với tanh, đạo hàm là $1 - \tanh^2(z)$. Tại $z = 0.02$, đạo hàm xấp xỉ 0.9996. Tại $z = 4$, nó chỉ còn khoảng 0.0013.

> [!TIP] Nhỏ vừa đủ
> Nhỏ không có nghĩa là càng gần 0 càng tốt. Trong mạng sâu, trọng số quá nhỏ làm tín hiệu và gradient yếu dần qua từng lớp. Đó là lý do Xavier và He tính hệ số theo số đơn vị.

### Giới hạn của khởi tạo

Khởi tạo tốt chỉ cho một điểm xuất phát hợp lý. Nó không sửa được learning rate sai, dữ liệu chưa chuẩn hóa hay kiến trúc không phù hợp. Số 0.01 cũng là giá trị theo thói quen, không phải hằng số tối ưu cho mọi bài toán.

> [!NOTE] Nhìn lại dự báo
> Nhận định GAN sẽ thống trị hay bị thay thế phản ánh góc nhìn tại thời điểm phỏng vấn. Về sau, các mô hình khuếch tán trở thành hướng rất phổ biến trong sinh ảnh. GAN vẫn là một ý tưởng quan trọng nên nắm.

## 7. Ví dụ minh họa

Ví dụ minh họa: mạng có 2 đầu vào, 2 đơn vị ẩn dùng tanh, 1 đầu ra sigmoid. Mọi trọng số bằng 0.5, mọi bias bằng 0. Một mẫu $x = (1, 2)$, nhãn $y = 1$, $\alpha = 1$. Các số dưới đây là tính tay, làm tròn.

**Bước 1: lan truyền tiến.** Mỗi đơn vị ẩn có $z = 0.5 \cdot 1 + 0.5 \cdot 2 = 1.5$, nên $a_1 = a_2 = \tanh(1.5) \approx 0.905$. Đầu ra có $z^{[2]} \approx 0.905$ và $a^{[2]} \approx 0.712$. Hai đơn vị ẩn giống nhau vì cùng trọng số, cùng đầu vào.

**Bước 2: lan truyền ngược ở đầu ra.** $dz^{[2]} = a^{[2]} - y \approx -0.288$. Mỗi trọng số ra nhận $dW^{[2]} \approx -0.288 \cdot 0.905 \approx -0.261$.

**Bước 3: lan truyền ngược ở lớp ẩn.** Mỗi đơn vị có $dz^{[1]} = 0.5 \cdot (-0.288) \cdot (1 - 0.905^2) \approx -0.026$. Gradient của mỗi hàng trong $W^{[1]}$ là $(-0.026, -0.052)$.

**Bước 4: cập nhật.** Cả hai hàng của $W^{[1]}$ thành khoảng $(0.526, 0.552)$. Cả hai trọng số ra thành khoảng $0.761$.

**Kết luận.** Hai **cột** của $W^{[1]}$ đã khác nhau vì hai đầu vào khác nhau. Nhưng hai **hàng**, tức hai đơn vị ẩn, vẫn trùng khít. Bước tiếp theo lặp lại đúng tình trạng này, nên mạng chỉ có sức biểu diễn như một đơn vị ẩn.

## 8. Thực hành

**Đề bài.** Viết hàm `initialize_parameters(n_x, n_h, n_y)` cho mạng một lớp ẩn. Thử với $n_x = 3$, $n_h = 4$, $n_y = 1$.

- [ ] Trọng số lấy ngẫu nhiên từ phân phối chuẩn, nhân 0.01.
- [ ] Bias bằng 0.
- [ ] Kiểm tra kích thước của cả bốn tham số bằng `assert`.
- [ ] Kiểm tra các hàng của $W^{[1]}$ không trùng nhau.
- [ ] Tự trả lời: nếu lớp ẩn dùng ReLU trong một mạng sâu, bạn đổi hệ số thành gì?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
import numpy as np

def initialize_parameters(n_x, n_h, n_y):
    W1 = np.random.randn(n_h, n_x) * 0.01
    b1 = np.zeros((n_h, 1))
    W2 = np.random.randn(n_y, n_h) * 0.01
    b2 = np.zeros((n_y, 1))
    return W1, b1, W2, b2

W1, b1, W2, b2 = initialize_parameters(3, 4, 1)

assert W1.shape == (4, 3)
assert b1.shape == (4, 1)
assert W2.shape == (1, 4)
assert b2.shape == (1, 1)
assert np.unique(W1, axis=0).shape[0] == 4
```

`randn` nhận các chiều là những đối số rời, còn `zeros` nhận một tuple. `np.unique(..., axis=0)` giữ lại các hàng khác nhau, nên đủ 4 hàng nghĩa là không đơn vị nào trùng đơn vị nào.

Với ReLU trong mạng sâu, dùng He: thay 0.01 bằng `np.sqrt(2 / n_prev)`, trong đó `n_prev` là số đơn vị của lớp đứng trước.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bias bằng 0 với trọng số bằng 0** — bias bằng 0 an toàn khi $W$ ngẫu nhiên; toàn bộ $W$ bằng 0 mới gây đối xứng.
- **Nhầm `randn` với `rand`** — `randn` lấy từ phân phối chuẩn, có cả số âm và dương; `rand` lấy đều trong khoảng từ 0 đến 1, chỉ cho số không âm.
- **Nhầm Xavier với He** — Xavier thường đi với tanh, He thường đi với ReLU.
- **Nhầm hồi quy logistic với mạng có lớp ẩn** — khởi tạo 0 dùng được cho mô hình đầu, không dùng được cho lớp ẩn có nhiều đơn vị.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Giải thích tính đối xứng cho một người bạn bằng hình ảnh một nhóm làm việc.
2. Vì sao hồi quy logistic khởi tạo bằng 0 được còn mạng có lớp ẩn thì không?
3. Trọng số quá lớn làm việc học chậm đi qua những mắt xích nào?
4. Bạn sẽ áp dụng AI vào lĩnh vực yêu thích nào, và dự án mã nguồn mở đầu tiên là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Một mạng một lớp ẩn được khởi tạo với mọi trọng số và bias bằng 0. Vấn đề cốt lõi với các đơn vị ẩn là gì?

A. Chúng cho đầu ra quá lớn nên hàm chi phí luôn tăng sau mỗi bước  
B. Chúng luôn đối xứng nên không học được các đặc trưng khác nhau  
C. Chúng bị bão hòa ngay từ đầu vì giá trị z có trị tuyệt đối rất lớn  
D. Chúng cần learning rate lớn hơn thì mới bắt đầu tách khỏi nhau  

**Đáp án:** B. **Giải thích:** các đơn vị giống nhau nhận gradient giống nhau nên mãi trùng nhau. A sai vì đầu ra không hề lớn. C sai vì z bằng 0. D sai vì learning rate không làm hai gradient bằng nhau trở nên khác nhau.

### Câu 2

Đoạn mã nào khởi tạo đúng trọng số cho lớp ẩn có 5 đơn vị nhận 3 đặc trưng đầu vào?

A. `W1 = np.random.randn(3, 5) * 0.01`  
B. `W1 = np.zeros((5, 3)) * 0.01`  
C. `W1 = np.random.randn(5, 3) * 0.01`  
D. `W1 = np.ones((5, 3)) * 0.01`  

**Đáp án:** C. **Giải thích:** kích thước phải là (số đơn vị lớp hiện tại, số đơn vị lớp trước), tức (5, 3), và giá trị phải ngẫu nhiên. A đảo ngược kích thước. B cho toàn số 0. D cho mọi phần tử bằng nhau nên vẫn đối xứng.

### Câu 3

Những phát biểu nào đúng về khởi tạo tham số? (chọn nhiều)

A. Hồi quy logistic có thể khởi tạo trọng số bằng 0 mà vẫn học được  
B. Mọi trọng số của một lớp ẩn nên bằng cùng một hằng số khác 0  
C. Bias có thể bằng 0 khi trọng số đã được khởi tạo ngẫu nhiên  
D. Trọng số lớn có thể đẩy tanh vào vùng bão hòa và làm học chậm  

**Đáp án:** A, C, D. **Giải thích:** A, C và D mô tả đúng hành vi của gradient descent. B sai vì cùng một hằng số, dù khác 0, vẫn khiến các đơn vị ẩn giống hệt nhau.

### Câu 4

Đúng hay sai: trọng số ban đầu càng lớn thì mạng dùng tanh học càng nhanh, vì gradient tỉ lệ thuận với độ lớn của trọng số.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** trọng số lớn làm trị tuyệt đối của z lớn, tanh bão hòa, đạo hàm gần 0 nên việc học thường chậm đi.

### Câu 5

Một lớp dùng ReLU trong mạng sâu nhận đầu vào từ lớp trước có 200 đơn vị. Theo khởi tạo He, hệ số nhân với `np.random.randn` là bao nhiêu?

A. 0.005  
B. Xấp xỉ 0.071  
C. 0.01  
D. 0.1  

**Đáp án:** D. **Giải thích:** hệ số He là căn bậc hai của 2 chia 200, tức căn của 0.01, bằng 0.1. A là 1 chia 200 và không lấy căn. B là căn của 1 chia 200, ứng với dạng Xavier. C là 2 chia 200 nhưng quên lấy căn.

### Câu 6

Phát biểu nào mô tả đúng mẫu đối kháng (adversarial example)?

A. Đầu vào được cố ý tạo ra để khiến mô hình học máy đưa ra kết quả sai  
B. Dữ liệu huấn luyện bị thiếu nhãn nên mô hình phải tự suy đoán nhãn khi học  
C. Mẫu dữ liệu được giữ riêng để so sánh hai mô hình sau khi huấn luyện xong  
D. Dữ liệu được sinh thêm nhằm giúp mô hình tổng quát tốt hơn trên mẫu mới  

**Đáp án:** A. **Giải thích:** mẫu đối kháng nhằm đánh lừa mô hình, là một vấn đề bảo mật. B nói về dữ liệu không nhãn, C nói về tập kiểm tra, D nói về việc bổ sung dữ liệu huấn luyện.

### Câu 7

Giả sử bạn An yêu thích sinh học, mới học AI và chưa có bằng tiến sĩ. Kế hoạch nào khớp nhất với lời khuyên của Ian Goodfellow?

A. Hoãn mọi dự án cho đến khi được nhận vào chương trình tiến sĩ về học máy  
B. Chỉ đọc lý thuyết thật kỹ trong nhiều năm rồi mới bắt đầu viết dòng mã đầu tiên  
C. Vừa học lý thuyết, vừa làm dự án nhận diện chim và công bố mã trên GitHub  
D. Chỉ chạy lại mã có sẵn của người khác và bỏ qua phần toán đằng sau mô hình  

**Đáp án:** C. **Giải thích:** lời khuyên là học lý thuyết song song thực hành, áp dụng vào lĩnh vực yêu thích và chia sẻ dự án mã nguồn mở. A sai vì bằng tiến sĩ không bắt buộc. B thiếu thực hành. D thiếu lý thuyết.

### Câu 8

Tự luận ngắn: vì sao khởi tạo ngẫu nhiên phá vỡ được tính đối xứng, và vì sao giá trị ngẫu nhiên nên nhỏ?

**Đáp án:** Trọng số ngẫu nhiên khiến mỗi đơn vị ẩn tính một đầu ra khác nhau và nhận gradient khác nhau, nhờ đó chúng học các đặc trưng riêng. Giá trị nhỏ giữ z gần 0, nơi tanh và sigmoid còn dốc, nên gradient không bị triệt tiêu do bão hòa.

## 12. Tóm tắt kiến thức

- Khởi tạo mọi $W$ bằng 0 hoặc cùng một hằng số làm các đơn vị ẩn đối xứng; hồi quy logistic thì khởi tạo 0 vẫn được.
- Khởi tạo $W$ ngẫu nhiên nhỏ, ví dụ `randn` nhân 0.01; bias có thể bằng 0.
- Trọng số lớn gây bão hòa và học chậm; mạng sâu nên dùng Xavier cho tanh, He cho ReLU.
- GAN ra đời từ một cuộc tranh luận; ổn định hóa việc huấn luyện là thách thức lớn của nó.
- Người mới không cần bằng tiến sĩ: học lý thuyết song song thực hành, làm dự án mở, viết bài.
- Bảo mật học máy, gồm mẫu đối kháng, cần được tính đến ngay từ đầu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 1: Mạng nơ-ron và học sâu.
- Nên tự đọc thêm: "Understanding the difficulty of training deep feedforward neural networks" (Glorot và Bengio); "Delving Deep into Rectifiers" (He và cộng sự); "Generative Adversarial Nets" (Goodfellow và cộng sự); sách "Deep Learning" (Goodfellow, Bengio, Courville).

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Mạng nơ-ron một lớp ẩn](./06-on-tap-mang-no-ron-mot-lop-an.md). Bài này giúp bạn ghép biểu diễn mạng, hàm kích hoạt, gradient descent và khởi tạo thành một quy trình hoàn chỉnh trước khi sang mạng sâu.
