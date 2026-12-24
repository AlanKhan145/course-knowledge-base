---
id: "rl1--02"
title: "Các thành phần: tác nhân, môi trường, chính sách, phần thưởng"
description: "Sau bài này, bạn chỉ ra được các thành phần của một bài toán học tăng cường và tự tính được cách cập nhật giá trị trạng thái trong cờ ca-rô 3x3."
order: 2
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "agent-environment", "value-function", "tic-tac-toe"]
objectives:
  - "Liệt kê và giải thích vai trò của tác nhân, môi trường, trạng thái, chính sách, tín hiệu thưởng, hàm giá trị và mô hình"
  - "Phân biệt phần thưởng với giá trị, và học tăng cường với học có giám sát, học không giám sát, phương pháp tiến hóa"
  - "Vận dụng công thức cập nhật giá trị để tính tay quá trình học trong cờ ca-rô 3x3"
prerequisites:
  - "Bài trước: Học tăng cường là gì và vì sao cần"
assessment: true
---

# Các thành phần: tác nhân, môi trường, chính sách, phần thưởng

> [!SUMMARY] Tóm tắt nhanh
> Muốn giải một bài toán bằng học tăng cường, trước hết phải gọi đúng tên các mảnh của nó: ai ra quyết định, quan sát gì, được thưởng khi nào và đánh giá lợi ích lâu dài ra sao. Bài này định nghĩa các mảnh đó và ráp chúng lại trong một trò chơi cờ ca-rô.

## 1. Tổng quan

Con người học rất nhiều điều bằng cách làm rồi xem chuyện gì xảy ra. **Reinforcement learning** (RL, học tăng cường) biến cách học đó thành một phương pháp tính toán, nhằm hiểu và tự động hóa việc học hướng đến mục tiêu và ra quyết định. Bài này tách một bài toán RL thành các thành phần cụ thể. Đây là bộ từ vựng cho toàn khóa, từ bandit đến quy hoạch động.

## 2. Mục tiêu học tập

- [ ] Liệt kê và giải thích vai trò của tác nhân, môi trường, trạng thái, chính sách, tín hiệu thưởng, hàm giá trị và mô hình.
- [ ] Phân biệt phần thưởng với giá trị, và học tăng cường với học có giám sát, học không giám sát, phương pháp tiến hóa.
- [ ] Vận dụng công thức cập nhật giá trị để tính tay quá trình học trong cờ ca-rô 3x3.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Học tăng cường là gì và vì sao cần](./01-hoc-tang-cuong-la-gi-va-vi-sao-can.md). Hai điều cần nhớ:

- **Học từ tương tác** là thu nhận kiến thức, kỹ năng hoặc thay đổi hành vi qua việc trực tiếp tác động lên môi trường, không cần ai dạy trực tiếp.
- RL học cách gán tình huống với hành động sao cho tín hiệu thưởng dạng số là lớn nhất.

## 4. Thử đoán trước

1. Một nước cờ không ăn được quân nào có thể vẫn là nước rất tốt không? Vì sao?
2. Nếu một người máy luôn chọn việc nó đang cho là tốt nhất, nó có thể bỏ lỡ điều gì?
3. Để học chơi ca-rô, bạn cần biết trước cách đối thủ suy nghĩ không?

## 5. Kiến thức cốt lõi

### 5.1. Học từ tương tác

Một đứa trẻ chơi đùa, vung tay, nhìn quanh. Không ai giảng bài, nhưng qua cảm giác và vận động, trẻ dần hiểu thế giới. Khi học lái xe hay trò chuyện, bạn cũng để ý môi trường phản ứng ra sao với việc mình làm, rồi điều chỉnh hành vi để tác động lên điều xảy ra tiếp theo.

Tương tác cho ta nhiều thông tin: hành động nào gây ra kết quả gì, mỗi quyết định kéo theo hậu quả gì, và làm thế nào để đạt mục tiêu. Đó là nguồn hiểu biết lớn về môi trường và về chính mình, tích lũy suốt đời.

### 5.2. Ba cách hiểu cụm từ học tăng cường

| Khía cạnh | Học tăng cường là gì |
|---|---|
| Một vấn đề | Làm sao để một tác nhân học cách hành động nhằm tối đa hóa phần thưởng từ môi trường |
| Một lớp phương pháp | Các phương pháp và thuật toán giúp tác nhân học qua thử nghiệm và cải thiện hành động theo thời gian |
| Một lĩnh vực nghiên cứu | Ngành nghiên cứu vấn đề trên và các phương pháp giải nó |

Vấn đề RL có hai đặc điểm chính:

- **Trial-and-error search** (tìm kiếm thử và sai): không ai chỉ hành động nào tốt nhất, người học phải tự thử.
- **Delayed reward** (phần thưởng trì hoãn): hành động không chỉ ảnh hưởng phần thưởng ngay lúc đó mà còn ảnh hưởng tình huống kế tiếp và các phần thưởng sau. Kết quả thường chỉ lộ ra sau một chuỗi hành động.

### 5.3. Vòng lặp tác nhân và môi trường

**Agent** (tác nhân) là bên học và ra quyết định. **Environment** (môi trường) là phần còn lại mà tác nhân tương tác, thường không chắc chắn. Tại mỗi bước, tác nhân nhận **state** (trạng thái) $S_t$, là tín hiệu cho biết "môi trường hiện đang thế nào". Nó chọn **action** (hành động) $A_t$. Môi trường đổi sang trạng thái $S_{t+1}$ và gửi **reward** (phần thưởng) $R_{t+1}$.

```mermaid
flowchart LR
    A["Tác nhân"] -->|"Hành động"| E["Môi trường"]
    E -->|"Trạng thái mới"| A
    E -->|"Phần thưởng"| A
```

Ba điều tối thiểu tác nhân phải có là **sensation** (cảm nhận được trạng thái), **action** (làm được gì đó làm thay đổi trạng thái) và **goal** (mục tiêu gắn với môi trường). **Markov decision process** (MDP, quá trình quyết định Markov) là khung toán học gói ba yếu tố này, mô tả sự tương tác giữa tác nhân và môi trường qua trạng thái, hành động và phần thưởng. Khung này nhằm giữ lại những đặc điểm thiết yếu của bài toán trí tuệ nhân tạo. Bạn sẽ học kỹ MDP ở module sau.

### 5.4. Bốn thành phần bên trong

| Thành phần | Câu hỏi nó trả lời | Ví dụ với robot nhặt rác |
|---|---|---|
| Chính sách | Ở trạng thái này thì làm gì? | Pin yếu thì về trạm sạc |
| Tín hiệu thưởng | Ngay lúc này tốt hay xấu? | Cộng điểm khi nhặt được rác |
| Hàm giá trị | Về lâu dài tốt đến đâu? | Phòng nhiều rác, gần trạm sạc có giá trị cao |
| Mô hình | Nếu làm thế thì chuyện gì xảy ra? | Đoán pin còn bao nhiêu sau khi sang phòng bên |

**Policy** (chính sách) là cách hành xử của tác nhân tại một thời điểm, tức ánh xạ từ trạng thái cảm nhận được sang hành động. Nó có thể là một hàm đơn giản, một bảng tra cứu, hoặc một phép tính phức tạp như quy trình tìm kiếm. Trong tâm lý học, nó gần với tập quy tắc liên kết kích thích và phản ứng. Chính sách cũng có thể ngẫu nhiên, ký hiệu $\pi(a \mid s)$ là xác suất chọn hành động $a$ ở trạng thái $s$.

**Reward signal** (tín hiệu thưởng) xác định mục tiêu của bài toán. Mỗi bước, môi trường gửi cho tác nhân một con số. Mục tiêu duy nhất của tác nhân là tối đa hóa tổng thưởng trong dài hạn. Trong sinh học, có thể ví thưởng cao như niềm vui, thưởng thấp như nỗi đau. Thưởng là cơ sở chính để sửa chính sách: hành động được chọn mà nhận thưởng thấp thì lần sau có thể đổi. Thưởng có thể ngẫu nhiên, phụ thuộc trạng thái và hành động.

**Value function** (hàm giá trị) cho biết điều gì tốt trong dài hạn. Giá trị của một trạng thái là tổng thưởng mà tác nhân kỳ vọng tích lũy được từ trạng thái đó trở đi.

**Model of the environment** (mô hình môi trường) mô phỏng môi trường, hoặc cho phép suy luận môi trường sẽ phản ứng ra sao, ví dụ đoán trạng thái và phần thưởng tiếp theo. Mô hình được dùng để **planning** (lập kế hoạch): cân nhắc các tình huống tương lai trước khi thực sự trải qua chúng. Mô hình không bắt buộc phải có.

Trạng thái nối các thành phần lại: nó là đầu vào của chính sách và hàm giá trị, đồng thời là đầu vào và đầu ra của mô hình.

## 6. Giải thích chi tiết

### 6.1. Thưởng khác giá trị

Thưởng nói về sức hấp dẫn tức thời. Giá trị nói về sức hấp dẫn lâu dài. Một trạng thái có thể luôn cho thưởng thấp nhưng giá trị cao, vì sau nó thường là các trạng thái thưởng cao. Nếu thưởng giống niềm vui hay nỗi đau trước mắt, thì giá trị giống sự đánh giá chín chắn, nhìn xa hơn về việc đang ở trong tình huống đó.

Khi ra quyết định, ta chọn theo giá trị. Nhưng thưởng được môi trường đưa trực tiếp, còn giá trị phải ước lượng từ kinh nghiệm. Vì vậy, cách ước lượng **value** (giá trị) là chìa khóa của hầu hết phương pháp RL.

> [!TIP] Mẹo phân biệt nhanh
> Hỏi: "Con số này do môi trường trả về ngay, hay do tác nhân dự đoán cho cả tương lai?" Trả về ngay là thưởng. Dự đoán dài hạn là giá trị.

### 6.2. Khi nào một bài toán hợp với RL

Ba điều kiện tiên quyết là có quan hệ **cause and effect** (nguyên nhân và hậu quả), có **uncertainty** (sự không chắc chắn) và **nondeterminism** (tính không xác định), và có mục tiêu rõ ràng. Trong các bài toán như vậy, tác nhân phải tính đến hậu quả lâu dài, theo dõi môi trường liên tục, đánh giá được mình đang tiến gần mục tiêu hay không, và giỏi dần nhờ kinh nghiệm.

Một số ví dụ:

- Kỳ thủ cờ vua đi một nước dựa trên cả việc tính trước lẫn phán đoán trực giác.
- Bộ điều khiển nhà máy lọc dầu chỉnh tham số để cân đối năng suất và chi phí.
- Linh dương con học đứng và chạy chỉ vài phút sau khi sinh.
- Robot di động quyết định đi tìm rác tiếp hay về trạm sạc, dựa trên mức pin.
- Phil chuẩn bị bữa sáng qua nhiều hành động nối nhau, vừa làm vừa điều chỉnh để đạt mục tiêu dinh dưỡng.

### 6.3. So với các cách học khác

| Cách học | Dữ liệu và phản hồi | Điều cần đạt |
|---|---|---|
| **Supervised learning** (học có giám sát) | Ví dụ có nhãn, được chỉ hành động đúng | Dự đoán đúng nhãn |
| **Unsupervised learning** (học không giám sát) | Dữ liệu không nhãn | Tìm cấu trúc ẩn |
| Học tăng cường | Kinh nghiệm do tương tác, chỉ có thưởng | Tối đa hóa tổng thưởng |

RL được coi là một kiểu học riêng, song song với hai kiểu kia. Nó không cần người giám sát đưa mẫu đúng, cũng không cần mô hình đầy đủ của môi trường. Nó xét trọn vấn đề: một tác nhân có mục tiêu, hành động theo thời gian và làm thay đổi môi trường. Học có giám sát thường chỉ lo một mảnh, ít bàn chuyện dự đoán sẽ được dùng để quyết định thế nào. RL được xem là lĩnh vực đầu tiên giải quyết nghiêm túc các vấn đề tính toán khi học từ tương tác để đạt mục tiêu dài hạn.

### 6.4. Khám phá và khai thác

**Exploitation** (khai thác) là ưu tiên hành động đã biết là cho thưởng cao. **Exploration** (khám phá) là thử hành động khác để tìm khả năng tốt hơn. Chỉ khai thác thì có thể kẹt ở lựa chọn tầm thường. Chỉ khám phá thì không hưởng được điều đã học. Vấn đề này được nghiên cứu rất nhiều nhưng chưa có lời giải hoàn hảo cho trường hợp tổng quát.

> [!WARNING] Đừng bỏ hẳn khám phá
> Một ước lượng thấp có thể chỉ do mới thử ít lần và gặp xui. Nếu không bao giờ thử lại, tác nhân không có cơ hội sửa đánh giá sai đó.

### 6.5. RL liên hệ với ngành khác

- **Tâm lý học và khoa học thần kinh:** một số thuật toán RL lấy cảm hứng từ cách sinh vật học. Ngược lại, RL giúp xây mô hình về việc học ở động vật và hệ thống thưởng trong não.
- **Thống kê, tối ưu hóa và điều khiển:** RL góp phần đối phó với **curse of dimensionality** (lời nguyền chiều), tức số trạng thái tăng rất nhanh khi thêm biến.
- **Trí tuệ nhân tạo:** RL thể hiện xu hướng quay lại các nguyên tắc chung, thay vì dựa vào mẹo riêng cho từng việc.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Lời nguyền chiều chưa được RL giải quyết triệt để. Các kỹ thuật như xấp xỉ hàm chỉ giúp giảm nhẹ nó trong nhiều bài toán.

### 6.6. Hàm giá trị và phương pháp tiến hóa

**Evolutionary methods** (phương pháp tiến hóa) tìm trực tiếp trong không gian chính sách. Mỗi chính sách được cho chạy trọn vẹn, rồi chỉ kết quả cuối được dùng để chọn lọc. RL dùng hàm giá trị nên khai thác được thông tin từng bước: trạng thái nào đã đi qua, nước nào dẫn đến đâu.

## 7. Ví dụ minh họa

### 7.1. Cờ ca-rô 3x3

Hai người lần lượt đánh X và O trên bảng 3x3. Ai có ba dấu thẳng hàng (ngang, dọc, chéo) thì thắng. Bảng đầy mà không ai thắng là hòa. Giả định đối thủ chơi không hoàn hảo, và hòa xấu như thua. Mục tiêu là một người chơi phát hiện được sai lầm của đối thủ để thắng nhiều nhất.

Ta cầm X. Lập bảng $V(s)$ cho mọi trạng thái:

- Trạng thái có ba X thẳng hàng: $V = 1$.
- Trạng thái có ba O thẳng hàng hoặc hòa: $V = 0$.
- Mọi trạng thái còn lại: khởi tạo $0{,}5$, nghĩa là chưa biết.

Mỗi lượt, máy thường đi **greedy** (tham lam): chọn nước dẫn tới trạng thái có giá trị lớn nhất. Thỉnh thoảng nó thăm dò: chọn ngẫu nhiên trong các nước còn lại.

Sau một nước tham lam, giá trị trạng thái trước được kéo về phía giá trị trạng thái sau:

$$V(S_t) \leftarrow V(S_t) + \alpha \left[ V(S_{t+1}) - V(S_t) \right]$$

Ở đây $\alpha$ là **step-size parameter** (tham số kích thước bước), điều khiển tốc độ thay đổi. $S_t$ và $S_{t+1}$ là hai trạng thái liên tiếp ngay sau nước đi của ta, tức $S_{t+1}$ đã tính cả nước đáp của đối thủ. Đây là một dạng **temporal difference** (sai khác theo thời gian).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Công thức $V(S) \leftarrow V(S) + \alpha [R + V(S') - V(S)]$ là dạng có phần thưởng riêng. Trong ví dụ này, kết quả thắng thua đã nằm sẵn trong giá trị của trạng thái kết thúc, nên không cộng thêm $R$ để tránh tính hai lần.

### 7.2. Tính tay hai ván

Giả sử $\alpha = 0{,}1$. Máy đi qua trạng thái A, rồi B, rồi thắng ở trạng thái W. Ban đầu $V(A) = V(B) = 0{,}5$ và $V(W) = 1$. Các nước đều là tham lam.

| Bước | Phép tính | Kết quả | Lý do |
|---|---|---|---|
| Ván 1, từ A đến B | $0{,}5 + 0{,}1 \times (0{,}5 - 0{,}5)$ | $V(A) = 0{,}5$ | B chưa có thông tin mới |
| Ván 1, từ B đến W | $0{,}5 + 0{,}1 \times (1 - 0{,}5)$ | $V(B) = 0{,}55$ | B vừa dẫn tới thắng |
| Ván 2, từ A đến B | $0{,}5 + 0{,}1 \times (0{,}55 - 0{,}5)$ | $V(A) = 0{,}505$ | Tin tốt lan ngược về A |
| Ván 2, từ B đến W | $0{,}55 + 0{,}1 \times (1 - 0{,}55)$ | $V(B) = 0{,}595$ | B tiếp tục được củng cố |

Phần thưởng chỉ xuất hiện ở cuối ván, nhưng qua nhiều ván, giá trị lan dần về các nước đầu. Đó là cách xử lý phần thưởng trì hoãn.

Với đối thủ cố định và $\alpha$ giảm dần theo lịch phù hợp, $V(s)$ hội tụ về xác suất thắng thật từ mỗi trạng thái khi chơi tối ưu, và các nước tham lam trở thành nước tối ưu chống lại đối thủ đó. Nếu $\alpha$ không giảm về 0, các giá trị còn dao động, nhưng máy vẫn chơi tốt được khi đối thủ từ từ đổi cách chơi.

### 7.3. Mã giả và cách máy hoạt động

```python
import random

def choose(candidates, V, epsilon):
    best = max(candidates, key=lambda s: V.get(s, 0.5))
    others = [s for s in candidates if s != best]
    if others and random.random() < epsilon:
        return random.choice(others), True   # nước thăm dò
    return best, False                       # nước tham lam

def update(V, state, next_state, alpha):
    old = V.get(state, 0.5)
    V[state] = old + alpha * (V.get(next_state, 0.5) - old)
```

`candidates` là danh sách trạng thái có thể tạo ra bằng một nước đi. `V` là từ điển giá trị, trong đó trạng thái kết thúc được gán sẵn 1 hoặc 0. Máy khởi tạo giá trị, rồi trong mỗi ván lặp lại: chọn nước, quan sát đối thủ đáp, cập nhật nếu nước vừa đi là tham lam. Khi đối thủ kết thúc ván, trạng thái cuối cũng được dùng làm `next_state`.

### 7.4. Giải bằng phương pháp tiến hóa

Ở đây mỗi chính sách là một quy tắc đầy đủ: trạng thái nào thì đi nước nào.

```text
khởi tạo một quần thể chính sách
lặp đến khi đủ tốt hoặc hết thời gian:
    cho mỗi chính sách chơi nhiều ván để ước lượng xác suất thắng
    chọn các chính sách tốt nhất
    lai ghép chúng để tạo chính sách mới
    biến đổi ngẫu nhiên một số chính sách
```

Đột biến giúp dò vùng rộng hơn của không gian chính sách. Quá trình không bảo đảm tìm được chính sách tối ưu. Nó cũng không biết trong một ván thắng, nước nào đã góp công.

## 8. Thực hành

Giả sử máy cầm X đang học với $\alpha = 0{,}5$. Trong một ván, máy đi qua trạng thái P, rồi Q, rồi thua ở trạng thái L. Ban đầu $V(P) = 0{,}6$, $V(Q) = 0{,}8$, $V(L) = 0$. Mọi nước đều tham lam. Ván thứ hai lặp lại đúng đường đi đó.

- [ ] Tính $V(P)$ và $V(Q)$ sau ván thứ nhất, theo đúng thứ tự thời gian.
- [ ] Tính $V(P)$ và $V(Q)$ sau ván thứ hai.
- [ ] Giải thích vì sao $V(P)$ tăng ở ván đầu dù ván đó thua.
- [ ] Chỉ ra trạng thái, hành động và tín hiệu thưởng trong trò chơi này.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ván 1: $V(P) = 0{,}6 + 0{,}5 \times (0{,}8 - 0{,}6) = 0{,}7$. Sau đó $V(Q) = 0{,}8 + 0{,}5 \times (0 - 0{,}8) = 0{,}4$.

Ván 2: $V(P) = 0{,}7 + 0{,}5 \times (0{,}4 - 0{,}7) = 0{,}55$. Sau đó $V(Q) = 0{,}4 + 0{,}5 \times (0 - 0{,}4) = 0{,}2$.

$V(P)$ tăng ở ván đầu vì lúc cập nhật, máy chỉ biết $V(Q) = 0{,}8$, chưa biết Q sẽ dẫn tới thua. Tin xấu lan về P ở ván sau.

Trạng thái là thế cờ trên bảng. Hành động là đặt X vào một ô trống. Tín hiệu thưởng phản ánh kết quả: thắng được 1, thua hoặc hòa được 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần thưởng với giá trị** — thưởng là tín hiệu tức thời từ môi trường, giá trị là ước lượng về tổng thưởng trong tương lai.
- **Nhầm chính sách với hàm giá trị** — chính sách trả lời "làm gì", hàm giá trị trả lời "tốt đến đâu". Có thể suy ra nước tham lam từ giá trị, nhưng hai thứ không phải một.
- **Nhầm mô hình môi trường với mô hình đã huấn luyện nói chung** — trong RL, mô hình là thứ dự đoán môi trường phản ứng ra sao. Bảng $V(s)$ không phải mô hình theo nghĩa này.
- **Nhầm thử và sai với chọn bừa mãi** — RL thử để thu thông tin, rồi dùng thông tin đó để chọn tốt hơn.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân:

1. Chọn một việc hằng ngày và chỉ ra tác nhân, môi trường, trạng thái, hành động, phần thưởng.
2. Kể một tình huống mà phần thưởng trước mắt thấp nhưng giá trị lâu dài cao.
3. Giải thích cho bạn bè vì sao giá trị ở cuối ván cờ có thể lan về nước đi đầu.
4. Nêu một lúc bạn phải chọn giữa cách quen thuộc và cách mới, và bạn đã cân nhắc gì.

## 11. Câu hỏi ôn tập

### Câu 1

Một chương trình học chơi cờ ca-rô 3x3 bằng bảng giá trị. Thay vì đấu với đối thủ ngẫu nhiên cố định, nó tự chơi với chính mình và cả hai bên cùng học. Nhận định nào hợp lý nhất?

A. Nó học đúng chính sách như cũ, vì luật chơi và công thức cập nhật không đổi  
B. Nó có thể học chính sách khác, vì đối thủ giờ thay đổi và mạnh dần lên  
C. Nó không học được gì, vì mỗi ván thắng của bên này là ván thua của bên kia  
D. Nó chắc chắn đạt lối chơi hoàn hảo, vì đối thủ luôn ngang trình với nó  

**Đáp án:** B. **Giải thích:** giá trị học được phản ánh đối thủ đang gặp, nên đối thủ đổi thì chính sách có thể đổi. A bỏ qua vai trò của đối thủ. C sai vì mỗi bên vẫn nhận thông tin từ kết quả ván. D sai vì tự chơi không tự bảo đảm hội tụ tới lối chơi hoàn hảo, chẳng hạn khi có những thế cờ ít được thử.

### Câu 2

Đúng hay sai: Một người chơi ca-rô luôn đi tham lam theo bảng giá trị đang học thì chắc chắn chơi tốt hơn người chơi thỉnh thoảng thăm dò.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** bảng giá trị ban đầu chỉ là ước lượng. Người chơi luôn tham lam có thể bám vào một nước tạm ổn và không bao giờ thử nước tốt hơn, nên về lâu dài có thể chơi kém hơn.

### Câu 3

Giả sử một robot đi qua hành lang không nhặt được rác nào, nhưng hành lang đó thường dẫn tới phòng có rất nhiều rác. Mô tả nào đúng về trạng thái "đang ở hành lang"?

A. Thưởng cao và giá trị cao, vì nó nằm gần nơi có nhiều rác  
B. Thưởng cao nhưng giá trị thấp, vì robot phải tốn pin để đi qua  
C. Thưởng thấp nhưng giá trị cao, vì sau đó thường có nhiều thưởng  
D. Thưởng thấp và giá trị thấp, vì tại đó robot không nhặt được gì  

**Đáp án:** C. **Giải thích:** thưởng đo lợi ích ngay lúc đó, còn giá trị tính cả phần thưởng kỳ vọng phía sau. A và B gán thưởng cao dù không nhặt được rác. D bỏ qua tương lai.

### Câu 4

Những phát biểu nào đúng về các thành phần của học tăng cường? (chọn nhiều)

A. Chính sách ánh xạ trạng thái sang hành động và có thể mang tính ngẫu nhiên  
B. Mọi phương pháp học tăng cường đều bắt buộc phải có mô hình môi trường  
C. Tín hiệu thưởng xác định mục tiêu mà tác nhân cần tối đa hóa về lâu dài  
D. Mô hình môi trường có thể được dùng để lập kế hoạch trước khi hành động  

**Đáp án:** A, C, D. **Giải thích:** A, C, D đúng theo định nghĩa của chính sách, tín hiệu thưởng và mô hình. B sai vì nhiều phương pháp học thẳng từ kinh nghiệm mà không cần mô hình.

### Câu 5

Nhiều thế cờ ca-rô 3x3 đối xứng nhau qua phép xoay hoặc lật. Có thể tận dụng điều này trong bảng giá trị thế nào, lợi ích là gì, và khi đối thủ không chơi đối xứng thì có nên làm vậy không?

**Đáp án:** Có thể cho các thế đối xứng dùng chung một mục trong bảng, nhờ đó tốn ít bộ nhớ hơn và học nhanh hơn vì mỗi ván cập nhật cho cả nhóm. Nếu đối thủ không chơi đối xứng, chẳng hạn chỉ hay sai ở một góc nhất định, thì các thế đối xứng có thể có xác suất thắng khác nhau, nên không nên gộp nếu muốn khai thác điểm yếu đó.

### Câu 6

Trong cờ ca-rô, người chơi A chỉ cập nhật giá trị sau nước tham lam. Người chơi B cập nhật sau mọi nước, kể cả nước thăm dò. Cả hai giảm kích thước bước phù hợp và vẫn tiếp tục thăm dò. Phát biểu nào đúng?

A. A và B hội tụ về cùng một bảng giá trị, vì cùng luật chơi và cùng đối thủ  
B. A học xác suất thắng có tính thăm dò, còn B học xác suất khi chơi tối ưu  
C. A thắng nhiều hơn, vì bảng của A phản ánh đúng cách A thực sự đang chơi  
D. B học giá trị sát với cách chơi thực tế, nên có thể thắng nhiều hơn A  

**Đáp án:** D. **Giải thích:** B ước lượng xác suất thắng khi vẫn còn thăm dò, còn A ước lượng xác suất thắng như thể về sau luôn đi tối ưu. Vì cả hai vẫn thăm dò, bảng của B giúp tránh những thế dễ hỏng khi có một nước ngẫu nhiên. A sai vì hai bảng khác nhau, B đảo ngược hai loại xác suất, C sai vì bảng của A bỏ qua việc thăm dò.

### Câu 7

Khác biệt chính giữa phương pháp dùng hàm giá trị và phương pháp tiến hóa trong bài toán cờ ca-rô là gì?

A. Phương pháp dùng hàm giá trị học được từ từng trạng thái đã đi qua trong ván  
B. Phương pháp tiến hóa học được từ từng nước đi, không cần chờ kết quả ván  
C. Phương pháp dùng hàm giá trị cần biết trước chính xác cách đối thủ đi quân  
D. Phương pháp tiến hóa luôn tìm ra chính sách tối ưu nhờ lai ghép và đột biến  

**Đáp án:** A. **Giải thích:** hàm giá trị cho phép đánh giá và sửa từng trạng thái. Phương pháp tiến hóa chỉ dùng kết quả chung của cả chính sách nên B sai. C sai vì không cần mô hình đối thủ. D sai vì tiến hóa không bảo đảm đạt tối ưu.

### Câu 8

Ngoài cách học bảng giá trị cơ bản, hãy đề xuất ít nhất hai cách cải thiện một người chơi ca-rô học tăng cường và nêu lý do.

**Đáp án:** Có thể khởi tạo giá trị bằng hiểu biết sẵn có (ví dụ thế sắp có ba X được đặt cao hơn) để học nhanh hơn, và gộp các thế đối xứng khi đối thủ cũng cư xử đối xứng để chia sẻ kinh nghiệm. Các hướng khác là giảm dần tỷ lệ thăm dò khi đã đủ kinh nghiệm, học thêm mô hình đối thủ để lập kế hoạch, hoặc dùng xấp xỉ hàm để khái quát giữa các thế cờ giống nhau.

## 12. Tóm tắt kiến thức

- Học tăng cường vừa là một vấn đề, vừa là một lớp phương pháp, vừa là một lĩnh vực nghiên cứu, với hai dấu hiệu là thử và sai cùng phần thưởng trì hoãn.
- Tác nhân cảm nhận trạng thái, chọn hành động, nhận thưởng; MDP là khung toán học cho vòng lặp này.
- Bốn thành phần bên trong là chính sách, tín hiệu thưởng, hàm giá trị và mô hình môi trường (không bắt buộc).
- Thưởng là lợi ích tức thời, giá trị là lợi ích lâu dài; ước lượng giá trị là chìa khóa của hầu hết phương pháp.
- Tác nhân phải cân bằng khai thác điều đã biết và khám phá điều mới.
- Trong cờ ca-rô, cập nhật theo sai khác thời gian đưa thông tin thắng thua lan ngược về các nước đầu, điều mà phương pháp tiến hóa không tận dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Nên đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, chương giới thiệu; các khái niệm temporal-difference learning, exploration-exploitation trade-off, evolutionary methods.

## 14. Bài học tiếp theo

Tiếp tục với [Bài toán k-armed bandit và ước lượng giá trị hành động](./03-bai-toan-k-armed-bandit-va-uoc-luong-gia-tri-hanh.md). Đó là bài toán đơn giản nhất để thấy rõ cách ước lượng giá trị từ phần thưởng và vì sao phải khám phá.

<!-- KIEM-TRA: Các câu ôn tập về tự chơi, đối xứng, chơi tham lam, học từ nước thăm dò và cải tiến khác đã được viết lại cho tự đứng được; đáp án do người biên soạn xác định, riêng câu tự chơi và câu cải tiến là câu hỏi mở. -->
