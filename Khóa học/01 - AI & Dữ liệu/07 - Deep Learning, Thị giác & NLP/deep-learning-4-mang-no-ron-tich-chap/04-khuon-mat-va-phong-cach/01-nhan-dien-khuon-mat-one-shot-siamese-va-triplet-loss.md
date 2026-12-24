---
id: "dl4--18"
title: "Nhận diện khuôn mặt: one-shot, Siamese và triplet loss"
description: "Sau bài này, bạn thiết kế được một hệ thống nhận diện khuôn mặt chỉ cần một ảnh mỗi người, dùng mạng Siamese với triplet loss hoặc phân loại nhị phân."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "face-recognition", "siamese-network", "triplet-loss"]
objectives:
  - "Phân biệt bài toán xác minh khuôn mặt và nhận diện khuôn mặt, kể cả yêu cầu độ chính xác của chúng"
  - "Giải thích vì sao bộ phân loại softmax không hợp với one-shot learning và hàm khoảng cách giải quyết điều đó ra sao"
  - "Vận dụng công thức triplet loss để tính mất mát và chọn triplet có ích cho việc học"
  - "So sánh cách huấn luyện bằng triplet loss với cách phân loại nhị phân trên cặp ảnh"
prerequisites:
  - "Bài trước: Ôn tập: Phát hiện và phân đoạn đối tượng"
assessment: true
---

# Nhận diện khuôn mặt: one-shot, Siamese và triplet loss

> [!SUMMARY] Tóm tắt nhanh
> Hệ thống nhận diện khuôn mặt thường chỉ có một ảnh của mỗi người. Thay vì dạy mạng phân loại từng người, ta dạy mạng biến mỗi khuôn mặt thành một vector để so khoảng cách.

## 1. Tổng quan

Giả sử một công ty muốn nhân viên bước qua cửa mà không cần quẹt thẻ. Camera phải biết người đứng trước nó là ai, trong khi hồ sơ mỗi người chỉ có đúng một ảnh. Một mạng phân loại thông thường không làm tốt việc này. Bài này vẫn dùng ConvNet, nhưng thay đổi câu hỏi đặt cho mạng: từ "đây là ai" thành "hai ảnh này khác nhau đến mức nào".

## 2. Mục tiêu học tập

- [ ] Phân biệt bài toán xác minh và nhận diện khuôn mặt, kể cả yêu cầu độ chính xác.
- [ ] Giải thích vì sao softmax không hợp với one-shot learning và hàm khoảng cách giải quyết ra sao.
- [ ] Tính được triplet loss và chọn được triplet có ích cho việc học.
- [ ] So sánh triplet loss với cách phân loại nhị phân trên cặp ảnh.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Phát hiện và phân đoạn đối tượng](../03-phat-hien-doi-tuong/06-on-tap-phat-hien-va-phan-doan-doi-tuong.md).

Hai điều cần nhớ:

- Một ConvNet gồm các lớp tích chập, pooling và fully connected. Vector ở một lớp sâu là bản tóm tắt đặc trưng của ảnh đầu vào.
- **Transfer learning** (học chuyển giao) là dùng lại mạng đã huấn luyện sẵn cho bài toán của mình.

## 4. Thử đoán trước

1. Một hệ thống đúng 99% khi so ảnh với một người. Nếu phải so với 100 người, khả năng nhầm có còn khoảng 1% không?
2. Công ty tuyển thêm một nhân viên. Mạng softmax nhận diện nhân viên cần thay đổi gì?
3. Một mạng cho mọi khuôn mặt cùng một vector. Ảnh cùng người khi đó rất gần nhau, vậy mạng này có tốt không?

## 5. Kiến thức cốt lõi

### 5.1. Xác minh, nhận diện và phát hiện sự sống

**Face verification** (xác minh khuôn mặt) và **face recognition** (nhận diện khuôn mặt) là hai bài toán khác nhau.

| Tiêu chí | Xác minh | Nhận diện |
|---|---|---|
| Đầu vào | Một ảnh và một tên hoặc ID | Một ảnh và cơ sở dữ liệu nhiều người |
| Câu hỏi | Có đúng là người này không? | Đây là ai trong cơ sở dữ liệu? |
| Kiểu so sánh | Một đối một (one-to-one) | Một đối nhiều (one-to-many) |
| Độ khó | Thấp hơn | Cao hơn |

Cụm "nhận diện khuôn mặt" còn được dùng để gọi chung cả lĩnh vực. Trong bảng trên, nó mang nghĩa hẹp là bài toán một đối nhiều.

Một hệ thống thực tế còn cần **liveness detection** (phát hiện sự sống): kiểm tra trước camera là người thật, không phải ảnh in hay video phát lại. Phần này có thể làm bằng **supervised learning** (học có giám sát), ví dụ huấn luyện bộ phân loại trên các mẫu "người thật" và "giả mạo". Nhận ra đúng khuôn mặt mà bỏ qua bước này thì một tấm ảnh cũng có thể mở được cửa.

### 5.2. One-shot learning và giới hạn của softmax

**One-shot learning** (học từ một ví dụ) yêu cầu nhận ra một người chỉ từ một ảnh đã lưu. Học sâu truyền thống gặp khó ở đây vì cần nhiều dữ liệu, và một ảnh không đủ để tổng quát hóa sang góc chụp, ánh sáng hay biểu cảm khác.

Cách làm quen thuộc là ConvNet kết hợp **softmax**. Nếu có 4 người, lớp softmax có 4 đầu ra. Cách này có hai hạn chế:

- Mỗi người chỉ có vài ảnh nên mạng khó đạt độ chính xác cao.
- Thêm người thứ 5 phải thêm một đầu ra và huấn luyện lại mô hình, tốn thời gian và tài nguyên.

### 5.3. Học một hàm đo độ khác nhau

Thay vì phân loại, ta học một **similarity function** (hàm tương đồng) $d(x_1, x_2)$ nhận vào hai ảnh:

- Hai ảnh cùng một người: $d$ nhỏ.
- Hai ảnh khác người: $d$ lớn.

Tuy tên là "tương đồng", $d$ thực chất là một khoảng cách: càng nhỏ càng giống. Với một ngưỡng $\tau$, nếu $d < \tau$ thì kết luận cùng người, nếu $d > \tau$ thì khác người.

Để nhận diện, ta so ảnh mới với từng ảnh trong cơ sở dữ liệu, lấy người có $d$ nhỏ nhất và chỉ chấp nhận khi giá trị đó dưới $\tau$. Cách này có ba lợi ích:

- Chỉ cần một ảnh cho mỗi người.
- Thêm người mới chỉ cần lưu ảnh, không cập nhật mô hình.
- Số người mở rộng được mà không tăng chi phí huấn luyện. Chi phí so khớp và nguy cơ nhầm thì vẫn tăng theo số người.

### 5.4. Mạng Siamese

**Siamese network** (mạng song sinh) là cách hiện thực hàm $d$. Ảnh $x_1$ đi qua các lớp tích chập, pooling và fully connected để ra một vector, ví dụ 128 số. Ta không đưa vector này vào softmax. Ta gọi nó là $f(x_1)$, tức **encoding** hay **embedding** (vector mã hóa) của ảnh.

Ảnh $x_2$ đi qua đúng mạng đó, cùng kiến trúc và cùng trọng số, để ra $f(x_2)$. Khoảng cách là:

$$d(x_1, x_2) = \lVert f(x_1) - f(x_2) \rVert_2^2$$

Đây là bình phương độ dài của vector hiệu, dạng thường dùng khi huấn luyện.

```mermaid
flowchart LR
    X1["Ảnh x1"] --> N1["ConvNet với tham số W"]
    X2["Ảnh x2"] --> N2["ConvNet cùng tham số W"]
    N1 --> F1["Vector f của x1"]
    N2 --> F2["Vector f của x2"]
    F1 --> D["Khoảng cách d"]
    F2 --> D
    D --> T["So với ngưỡng"]
```

Sơ đồ vẽ hai nhánh cho dễ nhìn. Thực chất chỉ có một bộ tham số được dùng hai lần. Mục tiêu huấn luyện là chỉnh bộ tham số đó bằng **backpropagation** (lan truyền ngược) sao cho ảnh $x^{(i)}, x^{(j)}$ cùng người có $d$ nhỏ, khác người có $d$ lớn. Muốn vậy cần một **loss function** (hàm mất mát) phù hợp.

### 5.5. Triplet loss

**Triplet loss** nhìn ba ảnh một lúc:

- **Anchor** (A): ảnh làm mốc.
- **Positive** (P): ảnh khác của cùng người với A.
- **Negative** (N): ảnh của người khác.

Ta muốn A gần P hơn A gần N, và hơn một khoảng an toàn $\alpha$ gọi là **margin** (biên):

$$\lVert f(A) - f(P) \rVert_2^2 + \alpha \le \lVert f(A) - f(N) \rVert_2^2$$

Từ đó, mất mát của một bộ ba là:

$$\mathcal{L}(A,P,N) = \max\left(\lVert f(A) - f(P) \rVert_2^2 - \lVert f(A) - f(N) \rVert_2^2 + \alpha,\ 0\right)$$

Hàm chi phí trên $m$ bộ ba là $J = \sum_{i=1}^{m} \mathcal{L}(A^{(i)}, P^{(i)}, N^{(i)})$, được tối ưu bằng **gradient descent**. Khi điều kiện đã thỏa, mất mát bằng 0 và bộ ba đó không đẩy tham số đi đâu nữa. Khi chưa thỏa, gradient kéo P lại gần A và đẩy N ra xa.

### 5.6. Phương án khác: phân loại nhị phân

Ta cũng có thể coi đây là **binary classification** (phân loại nhị phân): đầu vào là một cặp ảnh, nhãn là 1 nếu cùng người và 0 nếu khác người. Hai nhánh Siamese tính hai embedding (128 chiều hoặc hơn), rồi đưa vào một đơn vị **logistic regression** (hồi quy logistic):

$$\hat{y} = \sigma\left(\sum_{k=1}^{128} w_k \, \phi_k + b\right)$$

Ở đây $\sigma$ là hàm sigmoid, còn $\phi_k$ là đặc trưng so sánh ở chiều thứ $k$. Có hai cách tính thường gặp:

| Cách tính | Công thức $\phi_k$ | Ý nghĩa |
|---|---|---|
| Hiệu trị tuyệt đối | $\vert f(x^{(i)})_k - f(x^{(j)})_k \vert$ | Hai vector lệch bao nhiêu ở từng chiều |
| Chi-bình phương | $\dfrac{(f(x^{(i)})_k - f(x^{(j)})_k)^2}{f(x^{(i)})_k + f(x^{(j)})_k}$ | Độ lệch được chia theo độ lớn của hai giá trị |

Mạng Siamese và đơn vị logistic được huấn luyện cùng nhau bằng lan truyền ngược, với hàm mất mát cross-entropy như hồi quy logistic thường gặp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Đặc trưng đưa vào sigmoid không phải một tổng trơn các hiệu trị tuyệt đối. Mỗi chiều có trọng số $w_k$ riêng và có thêm bias $b$, tất cả đều được học. Công thức chi-bình phương cũng tính theo từng chiều, và chỉ an toàn khi mẫu số dương.

## 6. Giải thích chi tiết

### Vì sao nhận diện khó hơn xác minh nhiều

Giả sử bộ xác minh đúng 99%, và 1% sai là khả năng nhận nhầm một người lạ thành người trong hồ sơ. Khi so với 100 hồ sơ, mỗi lần so là một cơ hội nhầm. Nếu xem các lần so độc lập với nhau (tính tay, giả định đơn giản hóa):

- Với tỷ lệ nhầm 1%: xác suất có ít nhất một lần nhầm là $1 - 0{,}99^{100} \approx 63\%$.
- Với tỷ lệ nhầm 0,1%: xác suất đó là $1 - 0{,}999^{100} \approx 9{,}5\%$.

Vì thế, theo tài liệu khóa học, muốn nhận diện tốt thì khối xác minh cần đạt ít nhất 99,9% hoặc cao hơn, và cơ sở dữ liệu càng lớn thì yêu cầu càng cao. Lộ trình hợp lý là làm hệ thống xác minh trước, đo độ chính xác, đủ cao rồi mới mở rộng sang nhận diện.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Câu "với 100 người, lỗi cao hơn gấp 100 lần" chỉ là ước lượng thô. Số lần nhầm kỳ vọng tăng khoảng 100 lần, còn xác suất nhầm ít nhất một lần không thể vượt 100%. Con số thực tế còn phụ thuộc dữ liệu và ngưỡng $\tau$.

### Vì sao cần margin

Nếu chỉ yêu cầu $d(A,P) \le d(A,N)$, mạng có một lối gian lận: cho mọi ảnh cùng một vector. Khi đó cả hai khoảng cách bằng 0 và điều kiện vẫn đúng. Margin $\alpha > 0$ chặn lối này, vì lúc đó mất mát bằng $\alpha$ chứ không bằng 0. Margin cũng buộc cặp cùng người và cặp khác người tách nhau rõ ràng.

### Chọn triplet khó

Nếu chọn ngẫu nhiên, A và N thường khác nhau rất rõ. Điều kiện được thỏa ngay, mất mát bằng 0, mạng gần như không học. Ta cần **hard triplet** (bộ ba khó): các bộ mà $d(A,P)$ gần bằng $d(A,N)$. Mạng phải thật sự làm việc để đẩy $d(A,N)$ xa hơn $d(A,P)$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Điều kiện "khó" áp dụng cho cả bộ ba A, P, N. Chỉ chọn riêng A và P thì chưa đủ, vì việc chọn N mới quyết định $d(A,N)$. Triplet loss cũng so sánh bộ ba ảnh, không phải từng cặp độc lập.

> [!TIP] Mẹo chọn triplet
> Embedding thay đổi trong lúc huấn luyện, nên bộ ba khó ở đầu có thể trở nên dễ về sau. Vì vậy người ta thường chọn lại triplet định kỳ, hoặc chọn ngay trong từng mini-batch.

### Dữ liệu và chi phí

Muốn tạo cặp A, P thì mỗi người trong tập huấn luyện phải có nhiều ảnh. Ví dụ trong tài liệu khóa học: 10.000 ảnh của 1.000 người, trung bình khoảng 10 ảnh mỗi người. Nếu mỗi người chỉ có một ảnh thì không huấn luyện theo cách này được. Sau khi huấn luyện xong, mạng mới áp dụng cho one-shot: người mới, chưa từng có trong tập huấn luyện, chỉ cần một ảnh.

Triplet loss mạnh nhưng cần rất nhiều bộ ba, quy trình phức tạp và tốn tính toán. Theo tài liệu khóa học, các hệ thống thương mại thường huấn luyện trên hàng triệu ảnh, một số hơn 100 triệu. Vì vậy, tải mô hình đã huấn luyện sẵn thường thực tế hơn huấn luyện từ đầu.

> [!WARNING] Dữ liệu khuôn mặt nhạy cảm
> Ảnh và embedding khuôn mặt là dữ liệu sinh trắc học. Khi làm hệ thống thật, cần có sự đồng ý của người dùng, bảo vệ nơi lưu trữ và tuân thủ quy định tại nơi triển khai.

### Tính trước embedding

Cơ sở dữ liệu lớn mà mỗi lần kiểm tra lại chạy mạng cho mọi ảnh thì rất chậm. Giải pháp là tính sẵn embedding của từng ảnh đã lưu. Khi có ảnh mới, chỉ chạy mạng một lần cho ảnh đó rồi so vector với các vector đã lưu. Với hàng nghìn nhân viên, lượng tính toán giảm rất nhiều. Cách này dùng được cho mạng huấn luyện bằng triplet loss lẫn mạng có đầu ra logistic. Khi đổi mô hình, phải tính lại toàn bộ vector đã lưu.

### Nên chọn cách nào

| Tiêu chí | Triplet loss | Siamese với logistic |
|---|---|---|
| Mẫu huấn luyện | Bộ ba A, P, N | Cặp ảnh và nhãn 0 hoặc 1 |
| Đầu ra khi dùng | Khoảng cách, so với $\tau$ | Xác suất cùng người |
| Triển khai | Phức tạp hơn, cần chọn triplet khó | Đơn giản hơn |
| Chất lượng | Mạnh | Có thể hoạt động tốt |

Cả hai đều dạy mạng cách so sánh khuôn mặt thay vì ghi nhớ từng người, nên đều phục vụ được one-shot learning.

## 7. Ví dụ minh họa

Ví dụ minh họa: để tính tay, embedding chỉ có 3 chiều, và $\alpha = 0{,}2$.

**Bước 1: một bộ ba dễ.** Cho $f(A) = (0{,}6;\ 0{,}8;\ 0)$, $f(P) = (0{,}8;\ 0{,}6;\ 0)$, $f(N) = (0;\ 0{,}6;\ 0{,}8)$.

- $d(A,P) = 0{,}04 + 0{,}04 + 0 = 0{,}08$.
- $d(A,N) = 0{,}36 + 0{,}04 + 0{,}64 = 1{,}04$.
- $\mathcal{L} = \max(0{,}08 - 1{,}04 + 0{,}2;\ 0) = 0$.

N đã ở rất xa nên bộ ba này không dạy thêm được gì.

**Bước 2: một bộ ba khó hơn.** Giữ A và P, đổi sang $f(N) = (0{,}6;\ 0{,}64;\ 0{,}48)$.

- $d(A,N) = 0 + 0{,}0256 + 0{,}2304 = 0{,}256$.
- $\mathcal{L} = \max(0{,}08 - 0{,}256 + 0{,}2;\ 0) = 0{,}024$.

A đã gần P hơn N, nhưng khoảng chênh chưa đủ margin. Mất mát dương nên mạng còn phải điều chỉnh.

**Bước 3: nhận diện sau huấn luyện.** Công ty lưu sẵn vector của ba nhân viên: An $(0{,}6;\ 0{,}8;\ 0)$, Bình $(0;\ 0{,}6;\ 0{,}8)$, Chi $(0;\ 0;\ 1)$. Chọn $\tau = 0{,}5$.

| Ảnh ở cửa | Đến An | Đến Bình | Đến Chi | Kết luận |
|---|---|---|---|---|
| $(0{,}8;\ 0{,}6;\ 0)$ | 0,08 | 1,28 | 2,00 | Là An |
| $(1;\ 0;\ 0)$ | 0,80 | 2,00 | 2,00 | Người lạ |

Ở dòng hai, An vẫn là người gần nhất nhưng 0,80 lớn hơn $\tau$, nên cửa không mở. Nếu bỏ ngưỡng, mọi người lạ đều bị gán thành một nhân viên nào đó.

Đoạn mã sau làm lại bước nhận diện:

```python
import numpy as np

database = {
    "An": np.array([0.6, 0.8, 0.0]),
    "Binh": np.array([0.0, 0.6, 0.8]),
    "Chi": np.array([0.0, 0.0, 1.0]),
}

def identify(encoding, database, tau):
    distances = {
        name: np.sum((encoding - stored) ** 2)
        for name, stored in database.items()
    }
    best = min(distances, key=distances.get)
    if distances[best] < tau:
        return best
    return None

print(identify(np.array([0.8, 0.6, 0.0]), database, tau=0.5))
print(identify(np.array([1.0, 0.0, 0.0]), database, tau=0.5))
```

## 8. Thực hành

Cho ba embedding $f_1 = (0{,}2;\ 0{,}5;\ 0{,}9)$, $f_2 = (0{,}3;\ 0{,}5;\ 0{,}6)$, $f_3 = (0{,}5;\ 0{,}1;\ 0{,}8)$. Ảnh 1 và 2 cùng một người, ảnh 3 là người khác.

- [ ] Tính $d(x_1, x_2)$ và $d(x_1, x_3)$ bằng bình phương khoảng cách Euclid.
- [ ] Tính triplet loss với A là ảnh 1, P là ảnh 2, N là ảnh 3 và $\alpha = 0{,}2$.
- [ ] Dùng đơn vị logistic với đặc trưng hiệu trị tuyệt đối, $w = (-4;\ -2;\ -3)$, $b = 2$, dự đoán cho cặp ảnh 1 và 2.
- [ ] Giải thích vì sao các trọng số $w_k$ ở đây mang dấu âm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- $d(x_1, x_2) = 0{,}01 + 0 + 0{,}09 = 0{,}10$.
- $d(x_1, x_3) = 0{,}09 + 0{,}16 + 0{,}01 = 0{,}26$.
- $\mathcal{L} = \max(0{,}10 - 0{,}26 + 0{,}2;\ 0) = 0{,}04$. Khoảng chênh mới là 0,16, còn thiếu so với margin.
- Hiệu trị tuyệt đối là $(0{,}1;\ 0;\ 0{,}3)$, nên $z = -0{,}4 + 0 - 0{,}9 + 2 = 0{,}7$ và $\hat{y} = \sigma(0{,}7) \approx 0{,}67$. Với ngưỡng 0,5, kết luận là cùng người.
- Hai vector càng lệch nhau thì khả năng cùng người càng thấp. Trọng số âm làm $z$ giảm khi độ lệch tăng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm xác minh với nhận diện** — xác minh có sẵn tên hoặc ID và chỉ so một lần; nhận diện phải tìm trong nhiều người.
- **Nhầm one-shot learning với huấn luyện mạng bằng một ảnh** — mạng được huấn luyện trước trên rất nhiều ảnh; "một ảnh" là thứ cần lưu cho mỗi người mới.
- **Nhầm hai nhánh Siamese với hai mạng riêng** — hai nhánh dùng chung tham số, nếu không thì hai vector không so được một cách nhất quán.
- **Nhầm chiều của khoảng cách với xác suất** — $d$ nhỏ nghĩa là giống nhau, còn $\hat{y}$ lớn mới nghĩa là cùng người.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Vì sao học một hàm khoảng cách giúp thêm người mới mà không phải huấn luyện lại?
2. Ba ảnh A, P, N đóng vai trò gì, và margin ngăn điều gì?
3. Vì sao triplet chọn ngẫu nhiên thường ít giúp ích?
4. Nếu làm hệ thống chấm công cho một lớp học, bạn tính sẵn những gì và tính gì lúc điểm danh?

## 11. Câu hỏi ôn tập

### Câu 1

Tình huống nào dưới đây là bài toán xác minh khuôn mặt (face verification)?

A. Camera ở sảnh tìm xem khách vừa vào là ai trong danh sách hội viên  
B. Người dùng nhập mã nhân viên, máy kiểm tra ảnh chụp có khớp mã đó không  
C. Phần mềm rà một bức ảnh tập thể để gắn tên từng người theo danh bạ  
D. Máy kiểm tra trước camera là người thật hay chỉ là một tấm ảnh in  

**Đáp án:** B. **Giải thích:** B có sẵn danh tính được khai báo và chỉ so một đối một. A và C phải tìm trong nhiều người nên là nhận diện. D là phát hiện sự sống, không xác định danh tính.

### Câu 2

Giả sử một thư viện dùng ConvNet với lớp softmax, mỗi đầu ra ứng với một độc giả, mỗi người chỉ có một ảnh. Vấn đề chính của thiết kế này là gì?

A. Softmax không nhận được đầu vào là vector đặc trưng do ConvNet tạo ra  
B. Lớp pooling làm mất hết thông tin nên không thể phân biệt hai khuôn mặt  
C. Ít dữ liệu để học, và thêm độc giả mới thì phải đổi đầu ra rồi huấn luyện lại  
D. Softmax chỉ phân biệt được hai lớp nên không dùng được khi có nhiều người  

**Đáp án:** C. **Giải thích:** Một ảnh mỗi người không đủ để tổng quát hóa, và số đầu ra gắn cứng với số người. A sai vì softmax nhận vector đặc trưng là chuyện bình thường. B sai vì pooling không xóa hết thông tin. D sai vì softmax dùng cho nhiều lớp.

### Câu 3

Cho $d(A,P) = 0{,}5$, $d(A,N) = 0{,}6$ và margin $\alpha = 0{,}2$, trong đó $d$ là bình phương khoảng cách giữa hai embedding. Triplet loss của bộ ba này bằng bao nhiêu?

A. 0,1  
B. 0  
C. 0,3  
D. 1,3  

**Đáp án:** A. **Giải thích:** $\max(0{,}5 - 0{,}6 + 0{,}2;\ 0) = 0{,}1$. Đáp án 0 bỏ quên margin. Đáp án 0,3 đảo dấu giữa hai khoảng cách. Đáp án 1,3 cộng cả ba số.

### Câu 4

Khi huấn luyện bằng triplet loss, cách chọn bộ ba nào giúp mạng học được nhiều nhất?

A. Chọn ngẫu nhiên hoàn toàn, để phần lớn ảnh N khác xa ảnh A  
B. Chọn ảnh P là bản sao y hệt của A, để khoảng cách d(A, P) bằng 0  
C. Chọn ảnh N khác A nhiều nhất, để điều kiện margin được thỏa ngay  
D. Chọn các bộ có d(A, P) gần bằng d(A, N), tức là khó tách  

**Đáp án:** D. **Giải thích:** Bộ ba khó cho mất mát dương và gradient có ích. A và C thường cho mất mát bằng 0. B làm cặp cùng người quá dễ, mạng không học được cách chịu khác biệt về góc chụp hay ánh sáng.

### Câu 5

Những phát biểu nào đúng về hệ thống nhận diện khuôn mặt dùng mạng Siamese? (chọn nhiều)

A. Hai nhánh xử lý hai ảnh dùng chung một bộ tham số  
B. Mỗi người mới thêm vào cơ sở dữ liệu cần thêm một đầu ra ở lớp cuối  
C. Embedding của ảnh đã lưu có thể tính trước để giảm tính toán lúc kiểm tra  
D. Với đầu ra logistic, nhãn 1 nghĩa là hai ảnh thuộc hai người khác nhau  

**Đáp án:** A, C. **Giải thích:** Dùng chung tham số và tính trước embedding đều đúng. B là đặc điểm của cách phân loại softmax. D đảo nhãn, vì 1 nghĩa là cùng một người.

### Câu 6

Đúng hay sai: Có thể huấn luyện mạng từ đầu bằng triplet loss trên tập dữ liệu mà mỗi người chỉ có đúng một ảnh, không tạo thêm biến thể của ảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mỗi bộ ba cần A và P là hai ảnh của cùng một người. One-shot là khả năng khi dùng mạng đã huấn luyện, không phải điều kiện của tập huấn luyện.

### Câu 7

Giả sử một công ty thấy người lạ giơ ảnh in của nhân viên trước camera và mở được cửa. Cần bổ sung thành phần nào?

A. Thêm một đầu ra softmax dành riêng cho từng nhân viên trong công ty  
B. Tăng ngưỡng τ để hệ thống chấp nhận cả những cặp ảnh ít giống hơn  
C. Bộ phát hiện sự sống, phân biệt người thật với ảnh hoặc video giả mạo  
D. Tính trước embedding của mọi nhân viên để việc so khớp diễn ra nhanh hơn  

**Đáp án:** C. **Giải thích:** Ảnh in có thể giống khuôn mặt thật, nên cần liveness detection. A không kiểm tra người thật hay giả. B làm hệ thống dễ dãi hơn. D chỉ cải thiện tốc độ.

### Câu 8

Câu tự luận ngắn: Vì sao triplet loss cần margin $\alpha$ lớn hơn 0?

**Đáp án:** Nếu không có margin, mạng có thể cho mọi ảnh cùng một embedding, khi đó d(A, P) và d(A, N) đều bằng 0 nhưng mất mát vẫn bằng 0. Margin buộc d(A, N) lớn hơn d(A, P) một khoảng rõ ràng, nhờ đó loại lời giải vô dụng này và tách các người khác nhau tốt hơn.

## 12. Tóm tắt kiến thức

- Xác minh là so một đối một, nhận diện là tìm một đối nhiều và đòi hỏi độ chính xác cao hơn nhiều. Liveness detection chống ảnh và video giả.
- One-shot learning được giải bằng cách học hàm khoảng cách $d$ và ngưỡng $\tau$, thay vì softmax theo từng người.
- Mạng Siamese dùng chung tham số để biến mỗi ảnh thành embedding, ví dụ 128 số.
- Triplet loss kéo A gần P, đẩy A xa N thêm một margin $\alpha$. Bộ ba khó mới giúp mạng học.
- Có thể thay bằng phân loại nhị phân trên cặp ảnh, với hiệu trị tuyệt đối hoặc chi-bình phương đưa vào logistic regression.
- Tính trước embedding giúp chạy nhanh. Dùng mô hình đã huấn luyện sẵn giúp tiết kiệm dữ liệu và tài nguyên.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập, phần nhận diện khuôn mặt.
- Nên tự đọc thêm: bài báo FaceNet, bài báo DeepFace, các khái niệm metric learning, contrastive loss, semi-hard negative mining, face anti-spoofing.

## 14. Bài học tiếp theo

Học tiếp [Neural style transfer và điều mạng học được](./02-neural-style-transfer-va-dieu-mang-hoc-duoc.md). Bạn vừa dùng vector ở lớp sâu để so hai khuôn mặt; bài sau xem các lớp của ConvNet học được gì và dùng chúng để tạo ảnh mới.
