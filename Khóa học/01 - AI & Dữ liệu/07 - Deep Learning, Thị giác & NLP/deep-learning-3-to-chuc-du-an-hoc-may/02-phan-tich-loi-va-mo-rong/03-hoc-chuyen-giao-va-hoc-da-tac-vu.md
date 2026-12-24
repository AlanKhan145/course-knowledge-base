---
id: "dl3--07"
title: "Học chuyển giao và học đa tác vụ"
description: "Sau bài này bạn biết chọn giữa học chuyển giao và học đa tác vụ, thiết kế lớp đầu ra và hàm mất mát phù hợp cho từng cách."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "transfer-learning", "multi-task-learning", "fine-tuning"]
objectives:
  - "Giải thích các bước của học chuyển giao và chọn phần mạng cần huấn luyện lại theo lượng dữ liệu"
  - "Vận dụng các điều kiện để đánh giá khi nào học chuyển giao hoặc học đa tác vụ có ích"
  - "Tính hàm mất mát đa tác vụ, kể cả khi một số nhãn bị thiếu"
  - "So sánh học chuyển giao, học đa tác vụ và phân loại bằng softmax"
prerequisites:
  - "Bài trước: Khi train và dev/test khác phân phối"
assessment: true
---

# Học chuyển giao và học đa tác vụ

> [!SUMMARY] Tóm tắt nhanh
> Khi một bài toán có ít dữ liệu, bạn có thể mượn kiến thức từ bài toán khác (học chuyển giao) hoặc cho một mạng học nhiều việc cùng lúc (học đa tác vụ). Bài này chỉ ra cách làm và điều kiện để mỗi cách thực sự có ích.

## 1. Tổng quan

Huấn luyện một mạng nơ-ron sâu từ đầu thường cần rất nhiều dữ liệu có nhãn. Nhiều dự án không có được lượng đó cho đúng bài toán của mình, nhưng lại có dữ liệu dồi dào cho một bài toán gần giống. Học chuyển giao và học đa tác vụ là hai cách để các bài toán chia sẻ với nhau những gì mạng học được. Trong module về phân tích lỗi và mở rộng dữ liệu, đây là bước tiếp theo: ngoài việc thu thêm dữ liệu cho chính bài toán, bạn còn có thể tận dụng dữ liệu của bài toán khác.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước của học chuyển giao và chọn phần mạng cần huấn luyện lại theo lượng dữ liệu.
- [ ] Vận dụng các điều kiện để đánh giá khi nào học chuyển giao hoặc học đa tác vụ có ích.
- [ ] Tính hàm mất mát đa tác vụ, kể cả khi một số nhãn bị thiếu.
- [ ] So sánh học chuyển giao, học đa tác vụ và phân loại bằng softmax.

## 3. Kiến thức cần chuẩn bị

Nên học trước bài [Khi train và dev/test khác phân phối](./02-khi-train-va-dev-test-khac-phan-phoi.md).

Hai điều cần nhớ:

- Mạng nơ-ron học đặc trưng theo tầng. Với ảnh, các lớp đầu thường bắt cạnh, màu, đường cong. Các lớp sau ghép chúng thành bộ phận và vật thể.
- Phân loại nhị phân dùng đầu ra sigmoid $\hat{y}$ và **logistic loss** (hàm mất mát logistic): $-y\log\hat{y} - (1-y)\log(1-\hat{y})$.

## 4. Thử đoán trước

1. Bạn chỉ có vài trăm ảnh X-quang có nhãn. Một mạng đã học nhận diện mèo, chó, xe hơi có giúp được gì không?
2. Một ảnh đường phố vừa có ô tô vừa có biển báo dừng. Đầu ra softmax có diễn đạt được điều đó không?
3. Một ảnh đã được gán nhãn "có người đi bộ" nhưng chưa ai kiểm tra đèn giao thông. Bạn có phải bỏ ảnh này không?

## 5. Kiến thức cốt lõi

### 5.1. Học chuyển giao là gì

**Transfer learning** (học chuyển giao) là dùng kiến thức đã học từ nhiệm vụ A để làm nhiệm vụ B. Quá trình này diễn ra tuần tự: học A trước, rồi mới chuyển sang B.

Cách này có thể giúp mô hình cho B học nhanh hơn và chính xác hơn. Nó đặc biệt có giá trị khi B có ít dữ liệu, không đủ để huấn luyện từ đầu.

Hai ví dụ điển hình:

| | Ảnh thường sang X-quang | Giọng nói sang từ khóa kích hoạt |
|---|---|---|
| Nhiệm vụ A | Nhận diện ảnh mèo, chó, xe hơi và nhiều vật khác | Nhận diện giọng nói, học từ 10.000 giờ âm thanh (số theo tài liệu khóa học) |
| Nhiệm vụ B | Chẩn đoán từ ảnh X-quang | Phát hiện cụm như "OK Google", "Hey Siri" |
| Thay đổi ở mạng | Bỏ lớp đầu ra cũ, thêm lớp chẩn đoán | Thay lớp đầu ra bằng lớp phát hiện từ khóa |
| Dữ liệu huấn luyện lại | Ảnh X-quang | Tập từ khóa nhỏ hơn nhiều |

### 5.2. Hai bước: pre-training và fine-tuning

**Bước 1, pre-training** (huấn luyện trước): huấn luyện toàn bộ mạng trên một tập lớn của nhiệm vụ A, ví dụ hàng triệu ảnh hoặc hàng nghìn giờ âm thanh. Mạng học được các đặc trưng của loại dữ liệu đó.

**Bước 2, fine-tuning** (tinh chỉnh): bỏ lớp đầu ra cũ cùng trọng số của nó. Thêm lớp đầu ra mới phù hợp với B, có trọng số khởi tạo ngẫu nhiên. Sau đó huấn luyện tiếp bằng dữ liệu của B.

```mermaid
flowchart LR
    A["Dữ liệu lớn của nhiệm vụ A"] --> B["Pre-training toàn mạng"]
    B --> C["Bỏ lớp đầu ra cũ"]
    C --> D["Thêm lớp đầu ra mới"]
    D --> E{"Dữ liệu B nhiều hay ít"}
    E -->|"Ít"| F["Chỉ huấn luyện lớp cuối"]
    E -->|"Nhiều"| G["Huấn luyện lại toàn mạng"]
```

- Dữ liệu B ít: giữ nguyên (đóng băng) các lớp cũ, chỉ học $W^{[L]}, b^{[L]}$ của lớp mới.
- Dữ liệu B nhiều: huấn luyện lại toàn bộ mạng, với các lớp cũ bắt đầu từ trọng số đã học ở A.

### 5.3. Học đa tác vụ là gì

**Multi-task learning** (học đa tác vụ, còn gọi là học đa nhiệm) là cho một mạng học nhiều nhiệm vụ **cùng một lúc**. Các nhiệm vụ dùng chung phần lớn mạng, nên việc học nhiệm vụ này có thể hỗ trợ nhiệm vụ kia.

Ví dụ: xe tự hành cần biết trong ảnh có người đi bộ, xe khác, biển báo dừng và đèn giao thông hay không. Một ảnh có thể chứa nhiều thứ cùng lúc. Vì vậy mỗi ảnh có một vector nhãn thay vì một nhãn duy nhất:

$$y^{(i)} = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 0 \end{bmatrix}$$

Vector này nghĩa là: có người đi bộ, không có xe, có biển báo dừng, không có đèn giao thông.

Xếp $m$ vector nhãn thành cột, ta được ma trận $Y$ có hình $(4, m)$. Ở phân loại nhị phân, $Y$ chỉ có hình $(1, m)$. Đầu vào vẫn là ảnh $x$, còn đầu ra $\hat{y}$ có 4 giá trị. Mỗi giá trị đi qua một sigmoid riêng và trả lời một câu hỏi có hoặc không.

### 5.4. Hàm mất mát đa tác vụ

Hàm chi phí cộng mất mát của cả 4 nhãn, rồi lấy trung bình trên $m$ mẫu:

$$J = \frac{1}{m}\sum_{i=1}^{m}\sum_{j=1}^{4}\mathcal{L}\left(\hat{y}_j^{(i)}, y_j^{(i)}\right)$$

với logistic loss cho từng nhãn:

$$\mathcal{L}\left(\hat{y}_j^{(i)}, y_j^{(i)}\right) = -y_j^{(i)}\log\hat{y}_j^{(i)} - \left(1-y_j^{(i)}\right)\log\left(1-\hat{y}_j^{(i)}\right)$$

Điểm khác với **softmax regression** (hồi quy softmax): softmax gán cho mỗi ảnh đúng một lớp, các xác suất cộng lại bằng 1. Học đa tác vụ cho phép một ảnh mang nhiều nhãn, và các xác suất độc lập, không cần cộng bằng 1.

### 5.5. So sánh hai cách

| Tiêu chí | Học chuyển giao | Học đa tác vụ |
|---|---|---|
| Mục tiêu | Dùng kiến thức từ A cho B | Một mô hình làm nhiều việc cùng lúc |
| Thứ tự học | Tuần tự, A trước rồi B | Đồng thời |
| Quan hệ giữa các nhiệm vụ | B kế thừa từ A | Các đầu ra riêng, dùng chung đặc trưng |
| Yêu cầu dữ liệu | A có nhiều dữ liệu hơn B | Mỗi nhiệm vụ có lượng dữ liệu đáng kể, thường tương đương nhau |
| Dùng khi | Nhiệm vụ mới có ít dữ liệu | Cần làm nhiều nhiệm vụ liên quan |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu viết rằng các nhiệm vụ trong học đa tác vụ có thể độc lập, miễn là chung một mô hình. Nói chính xác hơn: mỗi nhiệm vụ có đầu ra và nhãn riêng, nhưng chúng cần liên quan, tức là hưởng lợi từ cùng những đặc trưng. Gộp các nhiệm vụ không liên quan thường không giúp gì.

## 6. Giải thích chi tiết

### 6.1. Vì sao chuyển giao được

Một ảnh X-quang rất khác ảnh con mèo. Tuy vậy cả hai đều là ảnh, đều có cạnh, đường cong, vùng sáng tối và hình khối. Mạng đã học tốt những thứ này trên hàng triệu ảnh thì không phải học lại từ con số không trên vài trăm ảnh X-quang. Phần dữ liệu ít ỏi của B chỉ cần dùng để học cách kết hợp các đặc trưng có sẵn.

Cùng lý do đó, mô hình nhận diện giọng nói đã biết nhiều về âm thanh của tiếng người, nên nó là điểm xuất phát tốt cho việc phát hiện từ khóa kích hoạt. Một tình huống phổ biến khác: lấy mô hình đã huấn luyện trên ImageNet để nhận diện ảnh y tế với tập dữ liệu nhỏ hơn.

### 6.2. Khi nào học chuyển giao có ích

Ba điều kiện nên cùng thỏa:

1. A và B có cùng kiểu đầu vào, ví dụ ảnh với ảnh, âm thanh với âm thanh.
2. A có nhiều dữ liệu hơn B đáng kể.
3. Đặc trưng cấp thấp học từ A có thể giúp cho B.

Ngược lại, cách này kém hiệu quả khi A có ít dữ liệu hơn B, hoặc hai nhiệm vụ quá khác nhau, ví dụ học trên văn bản rồi đem sang nhận diện ảnh.

> [!WARNING] Cẩn thận chiều chuyển giao
> Giả sử bạn có 100 ảnh mèo chó và 10.000 ảnh X-quang, còn mục tiêu là chẩn đoán X-quang. Chuyển giao từ mèo chó sang hầu như không đáng công. Một ảnh đúng bài toán đích có giá trị hơn nhiều so với một ảnh của bài toán khác.

Khi điều kiện phù hợp, lợi ích gồm độ chính xác cao hơn, tốn ít tài nguyên huấn luyện hơn và phát triển mô hình nhanh hơn. Cách làm này được dùng nhiều trong thị giác máy tính, xử lý ngôn ngữ tự nhiên, nhận diện giọng nói và y tế.

> [!TIP] Mẹo chọn độ sâu
> Hai mức "chỉ lớp cuối" và "toàn mạng" là hai đầu mút. Khi dữ liệu B ở mức vừa phải, bạn có thể huấn luyện lại vài lớp cuối, hoặc thay lớp đầu ra bằng vài lớp mới. Hãy chọn theo sai số trên tập dev.

### 6.3. Vì sao học đa tác vụ có ích

Người đi bộ, xe, biển báo và đèn giao thông đều xuất hiện trong ảnh đường phố. Một mạng chung học các đặc trưng nền một lần, rồi cả bốn đầu ra cùng dùng. Nếu các nhiệm vụ liên quan, kết quả có thể tốt hơn so với huấn luyện bốn mạng riêng.

Nó còn dùng được dữ liệu **thiếu nhãn**. Nếu một ảnh chưa được gán nhãn đèn giao thông, bạn vẫn giữ ảnh đó. Khi tính mất mát, chỉ cộng những cặp $(i, j)$ có nhãn và bỏ qua phần còn lại.

```python
import numpy as np

def multitask_cost(Y_hat, Y):
    # Y_hat, Y có hình (số nhiệm vụ, m). Nhãn thiếu trong Y là np.nan
    mask = ~np.isnan(Y)
    Y_filled = np.where(mask, Y, 0)
    P = np.clip(Y_hat, 1e-12, 1 - 1e-12)
    losses = -(Y_filled * np.log(P) + (1 - Y_filled) * np.log(1 - P))
    return np.sum(losses * mask) / Y.shape[1]

Y = np.array([[1.0], [np.nan], [1.0], [np.nan]])
Y_hat = np.array([[0.9], [0.2], [0.8], [0.1]])
cost = multitask_cost(Y_hat, Y)
```

Giá trị 0 điền vào chỗ thiếu chỉ để phép tính không ra `nan`. Mặt nạ `mask` loại hẳn các ô đó khỏi tổng.

### 6.4. Khi nào nên dùng học đa tác vụ

- Các nhiệm vụ được lợi từ đặc trưng cấp thấp chung, như các vật thể trên đường phố.
- Lượng dữ liệu của mỗi nhiệm vụ tương đương nhau. Giả sử có 100 nhiệm vụ, mỗi nhiệm vụ 1.000 mẫu. Nếu chỉ học riêng, một nhiệm vụ có 1.000 mẫu. Học chung, nó được hỗ trợ thêm bởi 99.000 mẫu của các nhiệm vụ khác (tính tay). Đây là kinh nghiệm thường dùng, không phải luật cứng.
- Bạn đủ tài nguyên để huấn luyện một mạng lớn. Mạng quá nhỏ phải chia sức cho nhiều việc, nên có thể kém hơn các mạng huấn luyện riêng.

### 6.5. Cách nào phổ biến hơn

Trong thực tế, học chuyển giao được dùng rộng rãi hơn, vì tình huống "ít dữ liệu nhưng có sẵn mô hình liên quan" rất hay gặp. Học đa tác vụ ít phổ biến hơn, do hiếm khi có nhiều nhiệm vụ đủ liên quan và đủ dữ liệu để huấn luyện cùng nhau. Một nơi thường gặp nó là **object detection** (phát hiện vật thể), khi hệ thống phải nhận ra nhiều loại vật trong cùng một ảnh.

## 7. Ví dụ minh họa

**Tình huống.** Giả sử một nhóm cần xây mô hình xác định ảnh X-quang có dấu hiệu bất thường hay không. Họ có 500 ảnh có nhãn, cùng một mạng đã huấn luyện trên tập ảnh đời thường rất lớn.

**Bước 1: kiểm tra điều kiện.** Đầu vào của hai nhiệm vụ đều là ảnh. Nhiệm vụ A nhiều dữ liệu hơn B rất nhiều. Đặc trưng cạnh và hình khối có khả năng hữu ích. Cả ba điều kiện đều ổn, nên thử học chuyển giao.

**Bước 2: sửa mạng.** Bỏ lớp đầu ra phân loại mèo, chó, xe. Thêm một nơ-ron sigmoid với trọng số ngẫu nhiên, vì câu hỏi mới là có hoặc không. Lớp cũ không dùng lại được do nó trả lời một câu hỏi khác.

**Bước 3: chọn phần huấn luyện.** 500 ảnh là ít. Nhóm đóng băng các lớp cũ và chỉ học lớp cuối, để tránh mạng nhiều tham số khớp quá mức vào tập nhỏ.

**Bước 4: đánh giá và điều chỉnh.** Đo trên tập dev gồm ảnh X-quang. Nếu sai số trên train còn cao, thử mở thêm vài lớp cuối. Nếu sau này có nhiều ảnh hơn, có thể huấn luyện lại toàn mạng.

**Tính tay hàm mất mát đa tác vụ.** Quay lại ví dụ xe tự hành, với một ảnh có $y = [1, 0, 1, 0]$ và dự đoán $\hat{y} = [0{,}9;\ 0{,}2;\ 0{,}8;\ 0{,}1]$. Ở đây $\log$ là logarit tự nhiên.

| Nhãn | $y$ | $\hat{y}$ | Mất mát |
|---|---|---|---|
| Người đi bộ | 1 | 0,9 | $-\log 0{,}9 \approx 0{,}105$ |
| Xe | 0 | 0,2 | $-\log 0{,}8 \approx 0{,}223$ |
| Biển báo dừng | 1 | 0,8 | $-\log 0{,}8 \approx 0{,}223$ |
| Đèn giao thông | 0 | 0,1 | $-\log 0{,}9 \approx 0{,}105$ |

Tổng mất mát của ảnh này khoảng $0{,}657$. Nếu nhãn "xe" và "đèn giao thông" bị thiếu, chỉ cộng hai hàng còn lại, được khoảng $0{,}329$.

## 8. Thực hành

**Đề bài.**

a) Giả sử bạn có hai ảnh đường phố và bốn nhãn theo thứ tự: người đi bộ, xe, biển báo dừng, đèn giao thông. Dấu "?" là nhãn thiếu.

| Ảnh | Nhãn thật | Dự đoán |
|---|---|---|
| 1 | 0, 1, ?, 1 | 0,2; 0,8; 0,6; 0,5 |
| 2 | 1, 1, 0, ? | 0,5; 0,9; 0,1; 0,7 |

Cho biết hình của $Y$ và tính $J$ (dùng logarit tự nhiên).

b) Giả sử một xưởng có 100 ảnh linh kiện được gán nhãn lỗi hoặc không lỗi, cùng một mạng đã pre-training trên tập ảnh lớn. Bạn sẽ sửa và huấn luyện mạng thế nào?

- [ ] Viết được hình của ma trận $Y$.
- [ ] Chỉ cộng mất mát ở các ô có nhãn.
- [ ] Chia tổng cho số ảnh $m$.
- [ ] Nêu được lớp nào bị thay và phần nào được huấn luyện.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**a)** Có 4 nhiệm vụ và 2 mẫu nên $Y$ có hình $(4, 2)$.

Ảnh 1, bỏ nhãn thứ ba:

$$-\log 0{,}8 - \log 0{,}8 - \log 0{,}5 \approx 0{,}223 + 0{,}223 + 0{,}693 = 1{,}139$$

Ảnh 2, bỏ nhãn thứ tư:

$$-\log 0{,}5 - \log 0{,}9 - \log 0{,}9 \approx 0{,}693 + 0{,}105 + 0{,}105 = 0{,}903$$

Vậy $J \approx (1{,}139 + 0{,}903)/2 \approx 1{,}02$.

**b)** Bỏ lớp đầu ra cũ, thêm một nơ-ron sigmoid khởi tạo ngẫu nhiên. Vì chỉ có 100 ảnh, đóng băng các lớp còn lại và chỉ huấn luyện lớp mới. Đánh giá trên tập dev gồm ảnh linh kiện, rồi mới cân nhắc mở thêm lớp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm học đa tác vụ với softmax** — softmax chọn đúng một lớp cho mỗi ảnh. Đa tác vụ dùng một sigmoid cho mỗi nhãn và cho phép nhiều nhãn cùng đúng.
- **Nhầm học chuyển giao với học đa tác vụ** — chuyển giao học A rồi mới học B, và thường chỉ quan tâm kết quả trên B. Đa tác vụ học các nhiệm vụ cùng lúc và quan tâm kết quả của tất cả.
- **Nhầm nhãn thiếu với nhãn 0** — "chưa kiểm tra đèn giao thông" không có nghĩa là "không có đèn". Điền 0 vào chỗ thiếu rồi tính mất mát sẽ dạy mạng điều sai.
- **Nhầm cùng kiểu đầu vào với đủ điều kiện chuyển giao** — cùng là ảnh vẫn chưa đủ. Cần xét cả việc A có nhiều dữ liệu hơn B và đặc trưng của A có giúp được B hay không.

## 10. Giải thích bằng lời của bạn

Tự viết câu trả lời vào ghi chú cá nhân:

1. Vì sao một mạng học từ ảnh mèo chó lại có thể giúp đọc ảnh X-quang?
2. Lượng dữ liệu của nhiệm vụ mới ảnh hưởng thế nào đến số lớp bạn huấn luyện lại?
3. Đầu ra và hàm mất mát của học đa tác vụ khác softmax ở đâu?
4. Trong công việc hoặc dự án bạn biết, bài toán nào hợp với chuyển giao, bài toán nào hợp với đa tác vụ?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử bạn có một mạng đã huấn luyện trên tập ảnh rất lớn và chỉ có 200 ảnh X-quang có nhãn. Cách bắt đầu nào hợp lý nhất?

A. Giữ nguyên lớp đầu ra cũ và dùng mạng để chẩn đoán ngay, không huấn luyện thêm  
B. Thay lớp đầu ra và chỉ huấn luyện lớp mới  
C. Khởi tạo lại ngẫu nhiên toàn bộ trọng số rồi huấn luyện trên 200 ảnh X-quang  
D. Giữ lớp đầu ra cũ, khởi tạo lại các lớp đầu rồi huấn luyện trên ảnh X-quang  

**Đáp án:** B. **Giải thích:** Dữ liệu đích rất ít nên giữ các đặc trưng đã học và chỉ học lớp đầu ra mới. A sai vì lớp cũ trả lời câu hỏi của nhiệm vụ khác. C bỏ mất toàn bộ kiến thức đã học. D bỏ đặc trưng cấp thấp hữu ích và giữ lại đúng lớp cần thay.

### Câu 2

Tình huống nào có triển vọng nhất để áp dụng học chuyển giao từ nhiệm vụ A sang nhiệm vụ B?

A. A là phân loại văn bản với dữ liệu lớn, B là nhận diện ảnh với dữ liệu nhỏ  
B. A là nhận diện ảnh với dữ liệu nhỏ, B là chẩn đoán ảnh y tế với dữ liệu lớn  
C. A là nhận diện giọng nói dữ liệu lớn, B là phát hiện từ khóa dữ liệu nhỏ  
D. A là nhận diện giọng nói với dữ liệu lớn, B là phân loại ảnh với dữ liệu nhỏ  

**Đáp án:** C. **Giải thích:** C có cùng kiểu đầu vào, A nhiều dữ liệu hơn B và đặc trưng âm thanh dùng lại được. A và D khác kiểu đầu vào. B có nhiệm vụ nguồn ít dữ liệu hơn nhiệm vụ đích, nên chuyển giao ít có ích.

### Câu 3

Một mạng đa tác vụ cần phát hiện 4 loại vật thể trong ảnh, mỗi loại là một nhãn có hoặc không. Tập huấn luyện có $m = 3000$ ảnh. Ma trận nhãn $Y$ xếp mỗi mẫu thành một cột có hình nào?

A. $(1, 3000)$  
B. $(3000, 1)$  
C. $(3000, 3000)$  
D. $(4, 3000)$  

**Đáp án:** D. **Giải thích:** Mỗi cột chứa 4 nhãn của một ảnh và có 3000 cột. A là hình của phân loại nhị phân một nhãn. B là một vector cột chỉ có một giá trị cho mỗi mẫu. C nhầm số nhãn với số mẫu.

### Câu 4

Những điều kiện nào ủng hộ việc dùng học đa tác vụ? (chọn nhiều)

A. Các nhiệm vụ được lợi từ cùng những đặc trưng cấp thấp  
B. Mỗi ảnh chỉ được phép thuộc đúng một lớp trong số các lớp  
C. Đủ tài nguyên để huấn luyện một mạng đủ lớn cho mọi nhiệm vụ  
D. Các nhiệm vụ dùng những kiểu đầu vào hoàn toàn khác nhau và không liên quan  

**Đáp án:** A, C. **Giải thích:** Đặc trưng chung là lý do để chia sẻ mạng, còn mạng đủ lớn giúp các nhiệm vụ không phải tranh giành sức biểu diễn. B mô tả bài toán phân loại một lớp, hợp với softmax. D khiến các nhiệm vụ không hỗ trợ được nhau.

### Câu 5

Đúng hay sai: Trong học đa tác vụ, mọi ảnh thiếu dù chỉ một nhãn đều bắt buộc phải bị loại khỏi tập huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có thể giữ ảnh và chỉ cộng mất mát trên những nhãn đã có. Các ô thiếu bị bỏ qua khi tính tổng, nên phần nhãn còn lại vẫn giúp mạng học.

### Câu 6

Vì sao bài toán "một ảnh có thể vừa có xe vừa có biển báo dừng" nên dùng các đầu ra sigmoid riêng thay vì một lớp softmax?

A. Vì mỗi nhãn được dự đoán độc lập, nhiều nhãn có thể cùng đúng  
B. Vì softmax chỉ dùng được khi bài toán có đúng hai lớp cần phân biệt  
C. Vì các đầu ra sigmoid luôn cộng lại bằng 1 nên dễ so sánh giữa các nhãn  
D. Vì dùng sigmoid thì mỗi nhãn cần một mạng riêng, không chia sẻ lớp ẩn  

**Đáp án:** A. **Giải thích:** Softmax buộc các xác suất cạnh tranh và cộng bằng 1, hợp với trường hợp mỗi ảnh một lớp. B sai vì softmax dùng cho nhiều lớp. C sai vì tổng sigmoid không bị ràng buộc. D sai vì các sigmoid vẫn dùng chung các lớp ẩn.

### Câu 7

Một ảnh có ba nhãn thật $y = [1, ?, 0]$, trong đó "?" là nhãn thiếu, và dự đoán $\hat{y} = [0{,}5;\ 0{,}9;\ 0{,}5]$. Mất mát logistic cộng trên các nhãn có sẵn, dùng logarit tự nhiên, xấp xỉ bao nhiêu?

A. 0,69  
B. 1,39  
C. 1,49  
D. 3,69  

**Đáp án:** B. **Giải thích:** Chỉ tính nhãn thứ nhất và thứ ba: $-\log 0{,}5 - \log 0{,}5 \approx 1{,}39$. A chỉ tính một nhãn. C coi nhãn thiếu là 1 và cộng thêm $-\log 0{,}9$. D coi nhãn thiếu là 0 và cộng thêm $-\log 0{,}1$.

### Câu 8

Câu tự luận ngắn: Học chuyển giao và học đa tác vụ khác nhau thế nào về thứ tự học và tình huống sử dụng?

**Đáp án:** Học chuyển giao học tuần tự, pre-training trên nhiệm vụ A rồi tinh chỉnh cho nhiệm vụ B, thường dùng khi B có ít dữ liệu còn A có nhiều. Học đa tác vụ huấn luyện một mạng cho nhiều nhiệm vụ liên quan cùng lúc, thường hợp khi các nhiệm vụ có đặc trưng chung và lượng dữ liệu tương đương.

## 12. Tóm tắt kiến thức

- Học chuyển giao: pre-training trên A, thay lớp đầu ra, rồi fine-tuning trên B.
- Dữ liệu B ít thì chỉ huấn luyện lớp cuối; nhiều thì có thể huấn luyện lại toàn mạng.
- Chuyển giao có ích khi A và B cùng kiểu đầu vào, A nhiều dữ liệu hơn và đặc trưng của A giúp được B.
- Học đa tác vụ dùng một mạng cho nhiều nhãn, mỗi nhãn một sigmoid; $Y$ có hình (số nhiệm vụ, $m$).
- Mất mát đa tác vụ cộng trên các nhãn, trung bình trên các mẫu, và bỏ qua được nhãn thiếu.
- Học đa tác vụ cần nhiệm vụ liên quan và mạng đủ lớn; trong thực tế nó ít phổ biến hơn học chuyển giao.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Tự đọc thêm: transfer learning, fine-tuning, multi-task learning, softmax regression, object detection, ImageNet.

## 14. Bài học tiếp theo

Tiếp tục với [Học sâu end-to-end và lời khuyên từ Ruslan Salakhutdinov](./04-hoc-sau-end-to-end-va-loi-khuyen-tu-ruslan.md). Sau khi biết cách chia sẻ kiến thức giữa các nhiệm vụ, bạn sẽ xét tiếp câu hỏi nên để một mạng học thẳng từ đầu vào đến đầu ra hay chia bài toán thành nhiều bước.
