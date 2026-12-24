---
id: "dl4--12"
title: "Định vị đối tượng và phát hiện mốc"
description: "Sau bài này bạn thiết kế được vector đầu ra và hàm mất mát cho bài toán phân loại có định vị và phát hiện mốc."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "cnn", "object-localization", "landmark-detection"]
objectives:
  - "Phân biệt phân loại ảnh, phân loại có định vị và phát hiện đối tượng"
  - "Viết được vector nhãn y cho ảnh có đối tượng và ảnh không có đối tượng"
  - "Tính được hàm mất mát của bài toán phân loại có định vị"
  - "Xác định số đơn vị đầu ra và yêu cầu gán nhãn của mạng phát hiện mốc"
prerequisites:
  - "Bài trước: Ôn tập: Kiến trúc CNN"
assessment: true
---

# Định vị đối tượng và phát hiện mốc

> [!SUMMARY] Tóm tắt nhanh
> Mạng tích chập không chỉ trả lời "ảnh có gì" mà còn trả lời "nó nằm ở đâu" bằng cách xuất thêm các con số tọa độ. Đây là nền móng để xây hệ thống phát hiện đối tượng và hiệu ứng khuôn mặt.

## 1. Tổng quan

Các mạng bạn đã học chủ yếu nhận một ảnh và trả về một nhãn. Nhiều ứng dụng cần hơn thế: xe tự lái phải biết người đi bộ đứng ở đâu, ứng dụng làm đẹp phải biết khóe mắt nằm ở điểm ảnh nào. **Computer vision** (thị giác máy tính) giải các bài toán này bằng một ý đơn giản: cho mạng xuất thêm số thực biểu diễn vị trí. Bài này mở đầu phần phát hiện và phân đoạn đối tượng, bắt đầu từ trường hợp dễ nhất là mỗi ảnh có tối đa một đối tượng chính.

## 2. Mục tiêu học tập

- [ ] Phân biệt phân loại ảnh, phân loại có định vị và phát hiện đối tượng.
- [ ] Viết được vector nhãn $y$ cho ảnh có đối tượng và ảnh không có đối tượng.
- [ ] Tính được hàm mất mát của bài toán phân loại có định vị.
- [ ] Xác định số đơn vị đầu ra và yêu cầu gán nhãn của mạng phát hiện mốc.

## 3. Kiến thức cần chuẩn bị

Xem lại bài [Ôn tập: Kiến trúc CNN](../02-kien-truc/06-on-tap-kien-truc-cnn.md) nếu cần. Hai điều nên nhớ:

- **ConvNet** (mạng nơ-ron tích chập) biến ảnh thành các đặc trưng, rồi các lớp cuối biến đặc trưng thành đầu ra.
- Đầu ra phân loại nhiều lớp thường dùng **softmax**; đầu ra có/không thường dùng **sigmoid**.

## 4. Thử đoán trước

1. Muốn mạng chỉ ra chiếc xe nằm ở đâu, bạn sẽ cho nó xuất thêm những con số nào?
2. Ảnh chỉ có mặt đường trống. Tọa độ hộp đúng của ảnh đó là bao nhiêu?
3. Để mô tả một nụ cười, một hình chữ nhật quanh miệng có đủ không?

## 5. Kiến thức cốt lõi

### 5.1. Ba bài toán dễ lẫn

**Image classification** (phân loại ảnh): thuật toán nhìn ảnh và cho biết đó là đối tượng gì. Ảnh có một chiếc xe thì mô hình trả về nhãn "car".

**Classification with localization** (phân loại có định vị): ngoài nhãn, mô hình còn vẽ **bounding box** (hộp giới hạn) quanh đối tượng, chẳng hạn một hộp đỏ quanh chiếc xe.

**Object detection** (phát hiện đối tượng): ảnh có thể chứa nhiều đối tượng, mô hình phải tìm hết và vẽ hộp cho từng cái. Đây là lĩnh vực đang phát triển mạnh. Xe tự lái là ví dụ điển hình: cần thấy cùng lúc người đi bộ, xe hơi, xe máy, biển báo giao thông.

| Bài toán | Số đối tượng | Nhiệm vụ |
|---|---|---|
| Phân loại ảnh | 1 | Xác định đối tượng |
| Phân loại có định vị | 1 | Xác định và vẽ hộp giới hạn |
| Phát hiện đối tượng | Nhiều | Xác định và vẽ hộp cho tất cả đối tượng |

### 5.2. Vector đầu ra khi có định vị

Xét ba loại đối tượng: người đi bộ, xe hơi, xe máy. Mạng xuất một vector 8 thành phần:

$$y = [p_c, b_x, b_y, b_h, b_w, c_1, c_2, c_3]$$

- $p_c$: có đối tượng hay không (1 là có, 0 là không).
- $b_x, b_y$: tọa độ tâm hộp.
- $b_h, b_w$: chiều cao và chiều rộng hộp.
- $c_1, c_2, c_3$: lần lượt là người đi bộ, xe hơi, xe máy.

Theo quy ước thường dùng, góc trên trái của ảnh là $(0, 0)$, góc dưới phải là $(1, 1)$. Trục $x$ hướng sang phải, trục $y$ hướng xuống. Kích thước hộp tính theo tỉ lệ so với ảnh.

Ví dụ $y = [1, 0.5, 0.7, 0.3, 0.4, 0, 1, 0]$ được đọc như sau: có đối tượng; tâm hộp ở $(0.5, 0.7)$; hộp cao bằng 0,3 chiều cao ảnh và rộng bằng 0,4 chiều rộng ảnh; đối tượng là xe hơi.

Khi ảnh **có** đối tượng, nhãn có dạng $[1, b_x, b_y, b_h, b_w, c_1, c_2, c_3]$ và đúng một trong ba giá trị $c$ bằng 1. Khi ảnh **không có** đối tượng, nhãn là $[0, ?, ?, ?, ?, ?, ?, ?]$. Dấu $?$ nghĩa là **don't care** (không quan tâm): không có hộp nào để đúng hay sai.

### 5.3. Hàm mất mát

Cách đơn giản nhất là dùng tổng bình phương sai số. Gọi $\hat{y}$ là dự đoán, $y_1 = p_c$.

Khi $y_1 = 1$, tính trên cả 8 thành phần:

$$L(\hat{y}, y) = \sum_{j=1}^{8} (\hat{y}_j - y_j)^2$$

Khi $y_1 = 0$, chỉ quan tâm sai số của $p_c$:

$$L(\hat{y}, y) = (\hat{y}_1 - y_1)^2$$

Cách tốt hơn trong thực hành là chọn hàm mất mát hợp với từng nhóm đầu ra:

| Nhóm đầu ra | Ý nghĩa | Hàm mất mát thường dùng |
|---|---|---|
| $p_c$ | Có đối tượng không | Logistic regression loss |
| $b_x, b_y, b_h, b_w$ | Vị trí hộp | Bình phương sai số |
| $c_1, c_2, c_3$ | Loại đối tượng | Cross-entropy với softmax |

Ba công thức tương ứng:

$$L_{pc} = -[y_1 \log \hat{y}_1 + (1 - y_1) \log(1 - \hat{y}_1)]$$

$$L_{box} = \sum_{k \in \{b_x, b_y, b_h, b_w\}} (\hat{y}_k - y_k)^2$$

$$L_{class} = -\sum_{j=1}^{3} c_j \log \hat{c}_j$$

Khi $p_c = 1$, mất mát là tổng cả ba phần. Khi $p_c = 0$, chỉ còn $L_{pc}$. Phần $L_{box}$ thường được gọi là **Mean Squared Error** (MSE, sai số bình phương trung bình). Viết dạng tổng như trên hay chia trung bình cho 4 chỉ khác nhau một hệ số.

### 5.4. Phát hiện mốc

**Landmark detection** (phát hiện mốc) dùng mạng nơ-ron để xác định tọa độ các điểm đặc trưng trên ảnh: góc mắt, điểm trên miệng, đường viền khuôn mặt, khớp trên cơ thể.

Hộp giới hạn mô tả vị trí bằng 4 giá trị $b_x, b_y, b_w, b_h$. Nhiều bài toán lại chỉ cần tọa độ $(x, y)$ của vài điểm quan trọng.

- Một góc mắt: đầu ra gồm 2 số $l_x, l_y$.
- Bốn góc của hai mắt: 8 số, từ $l_{1x}, l_{1y}$ đến $l_{4x}, l_{4y}$.
- Toàn bộ khuôn mặt: thêm các điểm dọc viền mắt, trên miệng (để nhận ra nụ cười), dọc cạnh mũi và viền cằm. Chẳng hạn 64 điểm có thể mô tả hình dạng cả khuôn mặt.

### 5.5. Kiến trúc mạng phát hiện mốc

Đầu vào là ảnh. ConvNet trích xuất đặc trưng, rồi lớp cuối dự đoán hai thứ: ảnh có khuôn mặt hay không (0 hoặc 1) và tọa độ các mốc.

```mermaid
flowchart LR
    A["Ảnh đầu vào"] --> B["ConvNet trích xuất đặc trưng"]
    B --> C["Lớp đầu ra 129 đơn vị"]
    C --> D["1 đơn vị: có khuôn mặt không"]
    C --> E["128 đơn vị: l1x, l1y đến l64x, l64y"]
```

Với 64 điểm, số đầu ra là $1 + 64 \times 2 = 129$.

### 5.6. Dữ liệu huấn luyện

Mỗi mẫu gồm một ảnh và nhãn là tọa độ các mốc do người gán. Yêu cầu bắt buộc: thứ tự mốc phải **nhất quán trên mọi ảnh**. Nếu mốc 1 là góc mắt trái và mốc 2 là góc mắt phải thì ảnh nào cũng phải vậy. Khi có đủ ảnh và nhãn, mạng có thể học cách phát hiện tất cả các điểm.

### 5.7. Ứng dụng

- **Nhận diện cảm xúc:** dựa vào hình dạng miệng để biết người đó có cười không; dùng thêm các đặc điểm khác để suy ra cau mày, ngạc nhiên.
- **AR** (augmented reality, thực tế tăng cường) và hiệu ứng đồ họa: theo tài liệu khóa học, Snapchat, TikTok, Instagram dùng phát hiện mốc để đội vương miện, đeo kính, gắn tai thỏ lên mặt, hoặc biến đổi khuôn mặt theo thời gian thực.
- **Pose detection** (nhận diện tư thế): đặt mốc ở điểm giữa ngực, vai, khuỷu tay, cổ tay, hông, đầu gối, mắt cá. Ví dụ, 32 điểm có thể mô tả tư thế của một người.

## 6. Giải thích chi tiết

### Vì sao mạng xuất được tọa độ

Với mạng nơ-ron, tọa độ cũng chỉ là những số thực cần dự đoán, giống bài toán hồi quy. Phần thân ConvNet có thể giữ nguyên như khi phân loại. Thứ thay đổi là lớp đầu ra, nhãn và hàm mất mát. Vì vậy, muốn mạng học định vị, tập huấn luyện phải có nhãn vị trí, không chỉ nhãn lớp.

### Vì sao bỏ qua các thành phần khi không có đối tượng

Giả sử ảnh chỉ có mặt đường trống mà ta vẫn ép hộp về $(0, 0, 0, 0)$. Mạng sẽ tốn công học một đáp án vô nghĩa, và phần phạt này kéo lệch trọng số dùng chung với ảnh có đối tượng. Bỏ các thành phần đó khỏi mất mát nghĩa là gradient của chúng bằng 0 với mẫu này.

> [!WARNING] Đừng nhân với NaN
> Nếu lưu dấu hỏi bằng NaN, phép nhân NaN với 0 vẫn ra NaN và làm hỏng cả tổng mất mát. Hãy thay NaN bằng một số bất kỳ trước, rồi mới dùng mặt nạ để loại phần đó.

```python
import numpy as np

def localization_loss(Y, Y_hat):
    # Y và Y_hat có hình (8, m), hàng đầu là pc
    mask = (Y[0] == 1)
    Y_safe = np.nan_to_num(Y)
    loss_pc = (Y_hat[0] - Y_safe[0]) ** 2
    loss_rest = np.sum((Y_hat[1:] - Y_safe[1:]) ** 2, axis=0)
    return np.mean(loss_pc + mask * loss_rest)
```

> [!TIP] Chọn hàm kích hoạt
> Dùng sigmoid cho $p_c$ và softmax cho ba lớp loại trừ nhau. Tọa độ có thể để đầu ra tuyến tính, hoặc qua sigmoid nếu chắc chắn giá trị nằm trong khoảng từ 0 đến 1.

### Giới hạn

Vector 8 thành phần chỉ chứa được một hộp. Ảnh có hai xe và một người đi bộ thì không có chỗ ghi đủ. Muốn phát hiện nhiều đối tượng cần thêm kỹ thuật khác.

Phát hiện mốc cũng có số điểm cố định, do số đơn vị đầu ra quyết định. Mạng huấn luyện với 64 điểm không tự sinh ra điểm thứ 65. Muốn đổi bộ mốc phải gán nhãn lại và huấn luyện lại lớp đầu ra.

> [!NOTE] Nhãn mốc tốn công
> Mỗi ảnh 64 điểm nghĩa là người gán nhãn phải đặt 64 điểm đúng thứ tự. Nên viết quy định rõ cho từng số mốc, kể cả "trái" là trái của người trong ảnh hay trái của người xem.

## 7. Ví dụ minh họa

Ví dụ minh họa: ảnh rộng 800, cao 600 điểm ảnh, chứa một xe hơi. Nhãn là $y = [1, 0.5, 0.7, 0.3, 0.4, 0, 1, 0]$. Mạng dự đoán $\hat{y} = [0.9, 0.6, 0.6, 0.3, 0.5, 0.1, 0.8, 0.1]$.

**Bước 1: đổi hộp đúng ra điểm ảnh** để kiểm tra nhãn bằng mắt. Tâm là $(0.5 \times 800, 0.7 \times 600) = (400, 420)$. Rộng $0.4 \times 800 = 320$, cao $0.3 \times 600 = 180$. Lấy tâm trừ và cộng một nửa kích thước, hộp đi từ $(240, 330)$ đến $(560, 510)$.

**Bước 2: tính theo tổng bình phương sai số.** Vì $p_c = 1$ nên tính cả 8 thành phần (tính tay):

$$L = 0.01 + 0.01 + 0.01 + 0 + 0.01 + 0.01 + 0.04 + 0.01 = 0.10$$

**Bước 3: tính theo hàm mất mát kết hợp**, dùng logarit tự nhiên. Tách ba phần để mỗi nhóm đầu ra được đo đúng bản chất:

- $L_{pc} = -\log 0.9 \approx 0.105$
- $L_{box} = 0.01 + 0.01 + 0 + 0.01 = 0.03$
- $L_{class} = -\log 0.8 \approx 0.223$

Tổng xấp xỉ $0.358$. Con số này khác 0,10 vì đo bằng thang khác, không có nghĩa mô hình kém đi. Chỉ so sánh mất mát được tính bằng cùng một công thức.

**Bước 4: đổi sang ảnh không có đối tượng.** Nhãn có $p_c = 0$, mạng dự đoán $\hat{p}_c = 0.2$. Theo bình phương sai số, $L = 0.04$. Theo logistic loss, $L = -\log 0.8 \approx 0.223$. Bảy đầu ra còn lại dù là số nào cũng không ảnh hưởng.

## 8. Thực hành

Ảnh rộng 1000, cao 500 điểm ảnh, có một xe máy. Hộp của xe đi từ góc trên trái $(200, 100)$ đến góc dưới phải $(500, 400)$.

- [ ] Viết vector nhãn $y$ theo thứ tự $[p_c, b_x, b_y, b_h, b_w, c_1, c_2, c_3]$, với $c_1, c_2, c_3$ là người đi bộ, xe hơi, xe máy.
- [ ] Tính tổng bình phương sai số khi $\hat{y} = [0.8, 0.35, 0.6, 0.5, 0.3, 0.1, 0.1, 0.8]$.
- [ ] Với một ảnh không có đối tượng và $\hat{p}_c = 0.3$, tính mất mát bình phương.
- [ ] Tính số đơn vị đầu ra của mạng tư thế 32 điểm, có thêm một đơn vị báo có người hay không.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Tâm hộp là $(350, 250)$, nên $b_x = 350 / 1000 = 0.35$ và $b_y = 250 / 500 = 0.5$. Cao 300 nên $b_h = 0.6$; rộng 300 nên $b_w = 0.3$. Vậy $y = [1, 0.35, 0.5, 0.6, 0.3, 0, 0, 1]$. Hộp vuông theo điểm ảnh nhưng $b_h \neq b_w$ vì ảnh không vuông.
2. Các bình phương sai số là 0,04; 0; 0,01; 0,01; 0; 0,01; 0,01; 0,04. Tổng bằng 0,12.
3. Chỉ tính $p_c$: $(0.3 - 0)^2 = 0.09$.
4. $1 + 32 \times 2 = 65$ đơn vị.

</details>

## 9. Những lỗi thường gặp

- **Nhầm định vị với phát hiện đối tượng** — định vị xử lý một đối tượng chính; phát hiện phải tìm tất cả đối tượng trong ảnh.
- **Nhầm $p_c$ với $c_1, c_2, c_3$** — $p_c$ trả lời "có đối tượng không", còn các $c$ trả lời "đó là loại nào".
- **Nhầm dấu $?$ với số 0** — số 0 là đáp án mà mạng bị phạt nếu đoán sai; dấu $?$ là không tính vào mất mát.
- **Nhầm hộp giới hạn với mốc** — hộp cho biết vùng chứa đối tượng bằng 4 số; mỗi mốc là một điểm cụ thể bằng 2 số.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Ba bài toán phân loại, định vị và phát hiện khác nhau ở đâu?
2. Từng thành phần của vector $y$ trả lời câu hỏi gì?
3. Vì sao ảnh không có đối tượng chỉ bị tính sai số của $p_c$?
4. Nếu làm hiệu ứng đeo kính, bạn cần những mốc nào và gán nhãn ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một bãi giữ xe chụp mỗi ảnh đúng một phương tiện ở cổng vào và cần biết cả loại xe lẫn vị trí của nó trong ảnh. Bài toán phù hợp nhất là gì?

A. Phân loại ảnh thuần túy, mỗi loại xe là một lớp đầu ra  
B. Phát hiện đối tượng với số hộp không giới hạn trong mỗi ảnh  
C. Phân loại có định vị  
D. Phát hiện mốc, chỉ xuất tọa độ tâm của từng bánh xe  

**Đáp án:** C. **Giải thích:** Mỗi ảnh có một đối tượng, cần nhãn và hộp. A không cho vị trí; B phức tạp hơn mức cần thiết; D không cho loại xe.

### Câu 2

Mạng định vị có đầu ra 8 thành phần, thành phần đầu là $p_c$, dùng mất mát bình phương sai số và bỏ qua các thành phần không xác định. Nhãn có $p_c = 0$, dự đoán là $[0.4, 0.5, 0.5, 0.2, 0.2, 0.3, 0.4, 0.3]$. Mất mát bằng bao nhiêu?

A. 0,16  
B. 0,36  
C. Tổng bình phương của cả tám số trong vector dự đoán  
D. 0,40  

**Đáp án:** A. **Giải thích:** Chỉ tính $(0.4 - 0)^2 = 0.16$. B coi nhãn $p_c$ là 1; C tính cả các thành phần không xác định; D là sai số chưa bình phương.

### Câu 3

Mạng cần báo ảnh có khuôn mặt hay không và xuất tọa độ 64 điểm mốc trên mặt. Lớp đầu ra có bao nhiêu đơn vị?

A. 65  
B. 129  
C. 128  
D. 257  

**Đáp án:** B. **Giải thích:** $1 + 64 \times 2 = 129$. A tính mỗi điểm một đơn vị; C quên đơn vị báo có mặt; D tính mỗi điểm bốn giá trị như một hộp.

### Câu 4

Những phát biểu nào đúng về mạng phát hiện mốc? (chọn nhiều)

A. Mốc số 1 phải chỉ cùng một vị trí trên khuôn mặt ở mọi ảnh  
B. Thứ tự mốc được phép đổi giữa các ảnh vì mạng tự nhận ra từng điểm  
C. Mỗi mốc được biểu diễn bằng hai giá trị tọa độ  
D. Mỗi mốc cần bốn giá trị gồm tọa độ, chiều cao và chiều rộng  

**Đáp án:** A, C. **Giải thích:** Mỗi vị trí trong vector đầu ra gắn với một mốc cố định và mỗi mốc là một điểm $(x, y)$. B làm nhãn mâu thuẫn nhau; D là cách mô tả hộp giới hạn.

### Câu 5

Đúng hay sai: Trong mạng định vị, khi nhãn có $p_c = 0$ thì vẫn phải phạt mạng nếu tọa độ hộp dự đoán khác 0.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không có đối tượng thì không có hộp đúng, các tọa độ là giá trị không quan tâm. Mất mát chỉ tính trên $p_c$.

### Câu 6

Ảnh rộng 400, cao 200 điểm ảnh, gốc tọa độ ở góc trên trái. Hộp chuẩn hóa theo kích thước ảnh có $b_x = 0.25$, $b_y = 0.5$, $b_h = 0.4$, $b_w = 0.5$. Góc trên trái và góc dưới phải của hộp là gì?

A. $(100, 100)$ và $(300, 180)$  
B. $(50, 80)$ và $(150, 120)$  
C. $(60, 0)$ và $(140, 200)$  
D. $(0, 60)$ và $(200, 140)$  

**Đáp án:** D. **Giải thích:** Tâm là $(100, 100)$, rộng 200, cao 80, nên hộp đi từ $(0, 60)$ đến $(200, 140)$. A coi tâm là góc trên trái; B lấy sai kích thước; C đảo thứ tự hai trục.

### Câu 7

Tự luận ngắn: Vì sao vector đầu ra 8 thành phần của phân loại có định vị không đủ cho ảnh đường phố có nhiều xe và người?

**Đáp án:** Vector này chỉ có một bộ $p_c$, hộp và lớp, nên chỉ mô tả được tối đa một đối tượng. Ảnh có nhiều đối tượng cần đầu ra và cách xử lý cho phép trả về nhiều hộp, tức là bài toán phát hiện đối tượng.

### Câu 8

Ba lớp người đi bộ, xe hơi, xe máy loại trừ nhau. Khi ảnh có đối tượng, cách nào phù hợp nhất để huấn luyện ba đầu ra $c_1, c_2, c_3$?

A. Softmax kết hợp cross-entropy  
B. Đầu ra tuyến tính, lấy tổng ba giá trị làm số thứ tự của lớp  
C. Dùng chung một đầu ra với $p_c$ rồi làm tròn về số nguyên gần nhất  
D. Bỏ cả ba đầu ra khỏi mất mát và suy ra lớp từ kích thước hộp  

**Đáp án:** A. **Giải thích:** Softmax cho phân phối xác suất trên các lớp loại trừ nhau và cross-entropy phạt khi xác suất lớp đúng thấp. B và C áp đặt thứ tự số vô nghĩa lên các lớp; D khiến mạng không học được lớp.

## 12. Tóm tắt kiến thức

- Phân loại có định vị xử lý một đối tượng; phát hiện đối tượng tìm tất cả đối tượng trong ảnh.
- Đầu ra định vị gồm $p_c$, hộp $b_x, b_y, b_h, b_w$ và các lớp $c_1, c_2, c_3$.
- Khi $p_c = 0$, chỉ sai số của $p_c$ được tính.
- Có thể dùng bình phương sai số cho mọi đầu ra, hoặc kết hợp logistic loss, bình phương sai số và cross-entropy.
- Phát hiện mốc xuất 2 số cho mỗi điểm; 64 điểm kèm một đơn vị có/không là 129 đầu ra.
- Thứ tự mốc trong nhãn phải nhất quán trên mọi ảnh.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 4: Mạng nơ-ron tích chập.
- Nên tự đọc thêm: object localization, bounding box regression, facial landmark detection, human pose estimation, multi-task learning.

## 14. Bài học tiếp theo

Tiếp theo là [Sliding window và ý tưởng YOLO](./02-sliding-window-va-y-tuong-yolo.md). Bài đó giải quyết giới hạn một hộp mỗi ảnh để tiến tới phát hiện nhiều đối tượng.
