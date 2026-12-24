---
id: "rl2--09"
title: "Expected Sarsa"
description: "Sau bài này bạn tính được cập nhật Expected Sarsa và giải thích được vì sao nó ít nhiễu hơn Sarsa."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "temporal-difference", "expected-sarsa", "control"]
objectives:
  - "Vận dụng công thức Expected Sarsa để tính tay một bước cập nhật với chính sách epsilon-greedy"
  - "So sánh Sarsa, Expected Sarsa và Q-learning qua mục tiêu cập nhật và phương sai"
  - "Giải thích vì sao Expected Sarsa chịu được kích thước bước lớn tốt hơn Sarsa"
  - "Đánh giá chi phí tính toán của Expected Sarsa khi số hành động tăng"
prerequisites:
  - "Bài trước: Q-learning: điều khiển off-policy"
assessment: true
---

# Expected Sarsa

> [!SUMMARY] Tóm tắt nhanh
> Sarsa đánh giá trạng thái kế tiếp qua một hành động được bốc ngẫu nhiên, nên mục tiêu cập nhật bị nhiễu. Expected Sarsa lấy trung bình theo xác suất của mọi hành động, nhờ đó giảm phương sai và đổi lại tốn thêm tính toán.

## 1. Tổng quan

Trong học sai khác thời gian, tác nhân sửa ước lượng $Q(S,A)$ ngay sau mỗi bước, dựa trên phần thưởng vừa nhận và ước lượng ở trạng thái kế tiếp. Sarsa dùng đúng hành động sẽ làm tiếp theo, còn Q-learning dùng hành động có giá trị lớn nhất. **Expected Sarsa** (Sarsa kỳ vọng) chọn cách thứ ba: tính giá trị kỳ vọng của trạng thái kế tiếp theo chính sách. Đây là thuật toán điều khiển TD cuối cùng của phần học sai khác thời gian, và nó nối Sarsa với Q-learning trong cùng một công thức.

## 2. Mục tiêu học tập

- [ ] Tính tay được một bước cập nhật Expected Sarsa với chính sách epsilon-greedy.
- [ ] So sánh được Sarsa, Expected Sarsa và Q-learning qua mục tiêu cập nhật và phương sai.
- [ ] Giải thích được vì sao Expected Sarsa chịu được kích thước bước lớn tốt hơn Sarsa.
- [ ] Đánh giá được chi phí tính toán khi số hành động tăng.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong [Q-learning: điều khiển off-policy](./03-q-learning-dieu-khien-off-policy.md). Cần nhớ hai điều:

- **Sai số TD** là khoảng chênh giữa mục tiêu cập nhật và ước lượng hiện tại. Tác nhân dịch ước lượng một phần $\alpha$ của khoảng chênh đó.
- **Chính sách epsilon-greedy**: với xác suất $1-\varepsilon$ chọn hành động tốt nhất, với xác suất $\varepsilon$ chọn ngẫu nhiên đều trong tất cả hành động, kể cả hành động tốt nhất.

## 4. Thử đoán trước

1. Nếu bạn biết chắc xác suất mình sẽ chọn từng hành động ở trạng thái kế tiếp, có cần chờ bốc thử một hành động rồi mới cập nhật không?
2. Hai lần đi qua cùng một trạng thái, nhận cùng phần thưởng, đến cùng nơi. Vì sao Sarsa vẫn có thể cập nhật theo hai hướng ngược nhau?
3. Nếu môi trường có hàng nghìn hành động, việc lấy trung bình trên tất cả sẽ gây ra chuyện gì?

## 5. Kiến thức cốt lõi

### 5.1. Expected Sarsa là gì

Expected Sarsa là một phương pháp học tăng cường để cập nhật **action value** (giá trị hành động) khi môi trường không chắc chắn và tác nhân phải học từ trải nghiệm. Nó cải tiến Sarsa ở đúng một điểm: thay giá trị của **một** hành động kế tiếp được chọn bằng **giá trị kỳ vọng** trên tất cả hành động kế tiếp.

"Kỳ vọng" ở đây là trung bình có trọng số. Mỗi giá trị $Q(S',a')$ được nhân với xác suất $\pi(a' \mid S')$ mà chính sách chọn hành động đó, rồi cộng lại.

### 5.2. Công thức cập nhật

$$Q(S,A) \leftarrow Q(S,A) + \alpha \Big[ R + \gamma \sum_{a'} \pi(a' \mid S')\, Q(S',a') - Q(S,A) \Big]$$

Trong đó:

- $S$ là trạng thái hiện tại, $A$ là hành động hiện tại.
- $R$ là phần thưởng nhận được, $S'$ là trạng thái kế tiếp.
- $\gamma$ là hệ số chiết khấu, $\alpha$ là hệ số học (kích thước bước).
- $\pi(a' \mid S')$ là xác suất chính sách chọn hành động $a'$ tại $S'$.

Phần trong ngoặc vuông là sai số TD. Công thức này bắt nguồn từ **phương trình Bellman** cho giá trị hành động:

$$q_\pi(s,a) = \sum_{s',r} p(s',r \mid s,a) \Big[ r + \gamma \sum_{a'} \pi(a' \mid s')\, q_\pi(s',a') \Big]$$

Phương trình có hai lớp kỳ vọng. Lớp ngoài là môi trường: trạng thái kế tiếp và phần thưởng. Lớp trong là chính sách: hành động kế tiếp. Tác nhân không biết $p$, nên phải lấy mẫu lớp ngoài. Nhưng tác nhân biết rõ $\pi$ của mình, nên Expected Sarsa tính chính xác lớp trong thay vì lấy mẫu.

### 5.3. Một bước của thuật toán

```mermaid
flowchart TD
    A["Đang ở S, chọn A theo chính sách hành vi"] --> B["Thực hiện A, nhận R và S mới"]
    B --> C["Lấy giá trị Q của mọi hành động ở S mới"]
    C --> D["Nhân từng giá trị với xác suất chính sách rồi cộng"]
    D --> E["Mục tiêu bằng R cộng gamma nhân kỳ vọng"]
    E --> F["Cập nhật Q của S và A"]
    F --> G["Chuyển sang S mới và lặp lại"]
    G --> A
```

Việc cập nhật không cần biết hành động kế tiếp $A'$ là gì. Nếu $S'$ là trạng thái kết thúc, kỳ vọng bằng 0 và mục tiêu chỉ còn $R$.

### 5.4. Ba thuật toán, ba cách nhìn trạng thái kế tiếp

| Thuật toán | Mục tiêu cập nhật | Cách dùng trạng thái kế tiếp | Nhiễu do chọn $A'$ |
|---|---|---|---|
| Sarsa | $R + \gamma Q(S',A')$ | Một hành động được lấy mẫu | Có |
| Expected Sarsa | $R + \gamma \sum_{a'} \pi(a' \vert S') Q(S',a')$ | Trung bình theo xác suất của mọi hành động | Không |
| Q-learning | $R + \gamma \max_{a'} Q(S',a')$ | Hành động có giá trị lớn nhất | Không |

### 5.5. Khác biệt so với Sarsa

Sai số TD của Sarsa phụ thuộc vào $A'$ bốc được. Nếu tác nhân đang khám phá và bốc trúng một hành động tệ, mục tiêu tụt xuống, dù $(S,A)$ không hề tệ. Ước lượng có thể bị kéo **sai hướng** chỉ vì may rủi. Sarsa vẫn đúng về trung bình, nhưng phải trông vào nhiều lần cập nhật để các cú lệch bù trừ nhau, và trong lúc đó ước lượng dao động mạnh.

Expected Sarsa tự làm phép trung bình đó ngay trong một lần cập nhật. Mục tiêu không còn phụ thuộc vào lần bốc hành động, nên có phương sai thấp hơn Sarsa. Khi chính sách còn khám phá nhiều và giá trị các hành động chênh nhau lớn, mức giảm này rất đáng kể.

## 6. Giải thích chi tiết

### 6.1. Vì sao kỳ vọng giúp ích

Cả Sarsa và Expected Sarsa đều nhắm tới cùng một giá trị trung bình. Với cùng $S'$, $R$ và bảng $Q$, trung bình mục tiêu của Sarsa trên mọi cách bốc $A'$ đúng bằng mục tiêu của Expected Sarsa. Điểm khác là độ phân tán quanh trung bình đó.

Vì thế Expected Sarsa cho ước lượng ổn định hơn, giúp quá trình hội tụ êm hơn và hiệu suất học tốt hơn. Theo tài liệu khóa học, nó nhanh chóng học được một chính sách tốt.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả mục tiêu của Expected Sarsa là "chính xác" và giữ ước lượng gần giá trị thực. Nói đúng hơn: chỉ phần kỳ vọng theo hành động được tính chính xác. Mục tiêu vẫn ngẫu nhiên theo $R$ và $S'$, và vẫn dựa trên $Q$ đang ước lượng. Nếu $Q$ còn sai thì mục tiêu cũng sai.

> [!NOTE] Trung bình có trọng số
> Cụm "tính trung bình các giá trị hành động" không có nghĩa là cộng rồi chia đều. Trọng số là xác suất $\pi(a' \mid S')$. Chỉ khi chính sách chọn đều mọi hành động thì hai cách mới cho cùng kết quả.

### 6.2. Kích thước bước lớn

Với $\alpha$ lớn, mỗi lần cập nhật đưa $Q(S,A)$ đi gần tới mục tiêu. Nếu mục tiêu nhảy lung tung theo $A'$, ước lượng cũng nhảy theo. Vì vậy Sarsa thường cần $\alpha$ nhỏ để tự làm mượt nhiễu.

Expected Sarsa đã loại nguồn nhiễu này, nên bền bỉ hơn Sarsa khi kích thước bước lớn. Trong môi trường tất định (cùng $S$, $A$ luôn cho cùng $R$, $S'$), mục tiêu của nó không còn chút ngẫu nhiên nào từ việc lấy mẫu, và có thể dùng cả $\alpha = 1$. Mục tiêu vẫn thay đổi khi $Q(S',\cdot)$ được học thêm. Trong môi trường ngẫu nhiên, $\alpha$ quá lớn vẫn làm ước lượng dao động theo $R$ và $S'$.

### 6.3. Cái giá phải trả

Sarsa chỉ tra một ô $Q(S',A')$ để dựng mục tiêu. Expected Sarsa phải duyệt mọi hành động ở $S'$ và cần xác suất của từng hành động, lặp lại **ở mỗi bước thời gian**. Số hành động càng lớn, mỗi bước càng tốn.

> [!TIP] Mẹo tính nhanh
> Với chính sách epsilon-greedy đúng nghĩa ở mục 3, kỳ vọng rút gọn thành $(1-\varepsilon) \max_{a'} Q(S',a') + \varepsilon \cdot \text{mean}_{a'} Q(S',a')$, trong đó mean là trung bình cộng. Công thức vẫn đúng khi nhiều hành động cùng đạt giá trị lớn nhất và chia đều phần xác suất tham lam.

Khi chỉ có vài hành động, phần tính thêm này rất nhỏ. Khi có rất nhiều hành động hoặc hành động liên tục, việc tính tổng trở thành gánh nặng thật sự.

### 6.4. On-policy hay off-policy

Chính sách $\pi$ trong tổng là **chính sách mục tiêu**. Nó không nhất thiết trùng với **chính sách hành vi** $b$ đang sinh dữ liệu.

- Nếu $\pi = b$, Expected Sarsa học on-policy, giống Sarsa.
- Nếu $\pi \neq b$, nó học off-policy. Không cần importance sampling, vì kỳ vọng ở $S'$ được tính trực tiếp theo $\pi$.
- Nếu $\pi$ là chính sách tham lam theo $Q$, tổng rút về $\max_{a'} Q(S',a')$. Đó chính là Q-learning.

> [!WARNING] Đừng lấy nhầm chính sách
> Xác suất đưa vào tổng phải là của chính sách bạn muốn học giá trị. Nếu dùng nhầm chính sách, thuật toán vẫn chạy không báo lỗi nhưng ước lượng giá trị của một chính sách khác.

## 7. Ví dụ minh họa

Giả sử một robot giao hàng vừa thực hiện hành động $A$ ở trạng thái $S$, với $Q(S,A) = 2$. Nó nhận $R = 1$ và đến $S'$. Lấy $\alpha = 0{,}5$, $\gamma = 0{,}9$, $\varepsilon = 0{,}3$. Ở $S'$ có ba hành động: $Q(\text{trái}) = 4$, $Q(\text{thẳng}) = 8$, $Q(\text{dừng}) = 0$. Các số dưới đây đều tính tay.

**Bước 1: tìm xác suất.** Mỗi hành động nhận phần khám phá $0{,}3 / 3 = 0{,}1$. Hành động "thẳng" đang tốt nhất nên nhận thêm $0{,}7$. Xác suất là 0,1 cho trái, 0,8 cho thẳng, 0,1 cho dừng. Tổng bằng 1, đây là phép kiểm tra nên làm.

**Bước 2: tính kỳ vọng.** $0{,}1 \times 4 + 0{,}8 \times 8 + 0{,}1 \times 0 = 6{,}8$.

**Bước 3: dựng mục tiêu.** $1 + 0{,}9 \times 6{,}8 = 7{,}12$.

**Bước 4: cập nhật.** Sai số TD là $7{,}12 - 2 = 5{,}12$. Giá trị mới là $2 + 0{,}5 \times 5{,}12 = 4{,}56$.

Bây giờ xem Sarsa làm gì trong cùng tình huống:

| Hành động $A'$ bốc được | Xác suất | Mục tiêu Sarsa | $Q(S,A)$ mới |
|---|---|---|---|
| thẳng | 0,8 | 8,2 | 5,1 |
| trái | 0,1 | 4,6 | 3,3 |
| dừng | 0,1 | 1,0 | 1,5 |

Sarsa cho ba kết quả khác nhau từ cùng một trải nghiệm. Khi bốc trúng "dừng", $Q(S,A)$ giảm từ 2 xuống 1,5, ngược hướng với 4,56. Trung bình ba kết quả theo xác suất là $0{,}8 \times 5{,}1 + 0{,}1 \times 3{,}3 + 0{,}1 \times 1{,}5 = 4{,}56$, đúng bằng kết quả của Expected Sarsa. Expected Sarsa đi thẳng tới con số đó, không phải chịu dao động.

Q-learning trong tình huống này dùng mục tiêu $1 + 0{,}9 \times 8 = 8{,}2$ và cho $Q(S,A) = 5{,}1$. Nó cao hơn vì không tính tới việc chính sách thỉnh thoảng khám phá.

## 8. Thực hành

**Đề bài.** Giả sử một tác nhân trong lưới ô vuông có $Q(S,A) = 5$, nhận $R = -1$ và đến $S'$. Lấy $\alpha = 0{,}1$, $\gamma = 1$, $\varepsilon = 0{,}2$. Ở $S'$ có bốn hành động: lên 2, xuống 6, trái 4, phải 0.

- [ ] Tính xác suất epsilon-greedy của bốn hành động.
- [ ] Tính giá trị $Q(S,A)$ mới theo Expected Sarsa.
- [ ] Tính giá trị mới theo Sarsa khi $A'$ là "phải", và theo Q-learning.
- [ ] Tính giá trị mới theo Expected Sarsa nếu $S'$ là trạng thái kết thúc.
- [ ] Viết một hàm Python thực hiện một bước cập nhật Expected Sarsa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Xác suất.** Phần khám phá của mỗi hành động là $0{,}2 / 4 = 0{,}05$. "Xuống" là hành động tốt nhất nên có $0{,}8 + 0{,}05 = 0{,}85$. Ba hành động còn lại có 0,05.

**Expected Sarsa.** Kỳ vọng là $0{,}05 \times 2 + 0{,}85 \times 6 + 0{,}05 \times 4 + 0{,}05 \times 0 = 5{,}4$. Mục tiêu là $-1 + 5{,}4 = 4{,}4$. Giá trị mới là $5 + 0{,}1 \times (4{,}4 - 5) = 4{,}94$.

**Sarsa với $A'$ là "phải".** Mục tiêu là $-1 + 0 = -1$. Giá trị mới là $5 + 0{,}1 \times (-6) = 4{,}4$.

**Q-learning.** Mục tiêu là $-1 + 6 = 5$. Sai số bằng 0 nên giá trị vẫn là 5.

**Trạng thái kết thúc.** Mục tiêu chỉ còn $-1$, giá trị mới là 4,4.

**Mã Python.** `Q` là mảng NumPy kiểu số thực, mỗi hàng là một trạng thái. Chính sách mục tiêu ở đây là epsilon-greedy.

```python
import numpy as np

def policy_probs(q_values, epsilon):
    n = len(q_values)
    probs = np.full(n, epsilon / n)
    best = np.flatnonzero(q_values == q_values.max())
    probs[best] += (1 - epsilon) / len(best)
    return probs

def expected_sarsa_update(Q, s, a, r, s_next, done,
                          alpha, gamma, epsilon):
    target = r
    if not done:
        probs = policy_probs(Q[s_next], epsilon)
        target += gamma * np.dot(probs, Q[s_next])
    Q[s, a] += alpha * (target - Q[s, a])

Q = np.array([[5.0, 0.0, 0.0, 0.0],
              [2.0, 6.0, 4.0, 0.0]])
expected_sarsa_update(Q, s=0, a=0, r=-1.0, s_next=1, done=False,
                      alpha=0.1, gamma=1.0, epsilon=0.2)
print(Q[0, 0])
```

</details>

## 9. Những lỗi thường gặp

- **Nhầm kỳ vọng với trung bình cộng** — kỳ vọng nhân mỗi giá trị với xác suất của chính sách. Trung bình cộng chỉ đúng khi chính sách chọn đều.
- **Nhầm Expected Sarsa với Q-learning** — Q-learning lấy giá trị lớn nhất. Expected Sarsa tính cả các hành động khác theo xác suất. Hai cách chỉ trùng nhau khi chính sách mục tiêu là tham lam.
- **Nhầm phương sai thấp với không còn ngẫu nhiên** — Expected Sarsa chỉ bỏ nhiễu do chọn $A'$. Phần thưởng và trạng thái kế tiếp vẫn có thể ngẫu nhiên.
- **Nhầm hành động dùng để cập nhật với hành động sẽ thực hiện** — tổng trên mọi hành động chỉ để dựng mục tiêu. Ở $S'$ tác nhân vẫn chọn đúng một hành động theo chính sách hành vi.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, không nhìn lại công thức:

1. Expected Sarsa khác Sarsa ở chỗ nào, và điều đó đổi gì trong sai số TD?
2. Vì sao một lần bốc trúng hành động khám phá có thể làm Sarsa cập nhật sai hướng?
3. Khi nào Expected Sarsa trở thành Q-learning?
4. Trong bài toán nào bạn sẽ không muốn dùng Expected Sarsa, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong mục tiêu cập nhật, Expected Sarsa thay giá trị $Q(S',A')$ của Sarsa bằng đại lượng nào?

A. Giá trị lớn nhất trong các giá trị hành động ở trạng thái kế tiếp  
B. Tổng giá trị hành động ở trạng thái kế tiếp, có trọng số theo chính sách  
C. Trung bình cộng các giá trị hành động ở trạng thái kế tiếp, bất kể chính sách  
D. Lợi tức thu được từ trạng thái kế tiếp cho đến khi tập kết thúc  

**Đáp án:** B. **Giải thích:** Expected Sarsa tính kỳ vọng theo chính sách nên B đúng. A là mục tiêu của Q-learning. C bỏ qua xác suất chọn hành động. D là cách làm của Monte Carlo.

### Câu 2

Cho $Q(S,A) = 1$, $R = 1$, $\gamma = 0{,}5$, $\alpha = 0{,}5$. Trạng thái kế tiếp có hai hành động với giá trị 2 và 4, được chính sách chọn với xác suất tương ứng 0,25 và 0,75. Giá trị $Q(S,A)$ mới theo Expected Sarsa là bao nhiêu?

A. 2,000  
B. 1,750  
C. 1,875  
D. 2,750  

**Đáp án:** C. **Giải thích:** Kỳ vọng là $0{,}25 \times 2 + 0{,}75 \times 4 = 3{,}5$, mục tiêu là $1 + 0{,}5 \times 3{,}5 = 2{,}75$, giá trị mới là $1 + 0{,}5 \times 1{,}75 = 1{,}875$. A là kết quả khi lấy giá trị lớn nhất. B là kết quả khi lấy trung bình cộng. D là mục tiêu, chưa áp dụng kích thước bước.

### Câu 3

Những nhận định nào đúng về Expected Sarsa so với Sarsa? (chọn nhiều)

A. Mục tiêu cập nhật có phương sai thấp hơn  
B. Mỗi bước tốn ít tính toán hơn vì không cần chọn hành động kế tiếp để cập nhật  
C. Ít nhạy hơn với việc dùng kích thước bước lớn  
D. Cần biết xác suất chính sách chọn từng hành động ở trạng thái kế tiếp  

**Đáp án:** A, C, D. **Giải thích:** Lấy kỳ vọng loại bỏ nhiễu do chọn hành động nên A và C đúng. Tổng có trọng số cần xác suất của chính sách nên D đúng. B sai vì Expected Sarsa phải duyệt mọi hành động, tốn hơn việc tra một giá trị.

### Câu 4

Đúng hay sai: Expected Sarsa loại bỏ toàn bộ sự ngẫu nhiên trong mục tiêu cập nhật, kể cả ngẫu nhiên đến từ phần thưởng và trạng thái kế tiếp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Expected Sarsa chỉ tính kỳ vọng theo hành động kế tiếp. Phần thưởng $R$ và trạng thái $S'$ vẫn được lấy mẫu từ môi trường, nên mục tiêu vẫn có thể thay đổi giữa các lần.

### Câu 5

Nếu chính sách mục tiêu của Expected Sarsa là chính sách tham lam theo $Q$, còn dữ liệu được sinh bởi một chính sách epsilon-greedy, thuật toán trở thành gì?

A. Sarsa, vì dữ liệu vẫn được sinh bởi chính sách có khám phá  
B. TD(0), vì thuật toán chỉ còn ước lượng giá trị trạng thái  
C. Monte Carlo off-policy, vì hai chính sách không còn giống nhau  
D. Q-learning, vì kỳ vọng rút về giá trị hành động lớn nhất  

**Đáp án:** D. **Giải thích:** Chính sách tham lam dồn toàn bộ xác suất vào hành động tốt nhất nên tổng bằng giá trị lớn nhất, D đúng. A sai vì Sarsa dùng hành động được lấy mẫu trong mục tiêu. B sai vì thuật toán vẫn học giá trị hành động. C sai vì vẫn cập nhật từng bước bằng bootstrapping.

### Câu 6

Vì sao Expected Sarsa thường chịu được kích thước bước lớn tốt hơn Sarsa?

A. Mục tiêu không dao động theo hành động kế tiếp được bốc ngẫu nhiên  
B. Thuật toán tự động giảm kích thước bước mỗi khi sai số TD tăng lên quá cao  
C. Thuật toán chỉ cập nhật sau khi tập kết thúc nên nhiễu đã được lấy trung bình  
D. Thuật toán không dùng ước lượng hiện có của trạng thái kế tiếp để dựng mục tiêu  

**Đáp án:** A. **Giải thích:** Với bước lớn, ước lượng bám sát mục tiêu, nên mục tiêu ít nhiễu thì ước lượng ít dao động. B không phải là một phần của thuật toán. C sai vì Expected Sarsa cập nhật từng bước. D sai vì nó vẫn bootstrapping từ $Q(S',\cdot)$.

### Câu 7

Giả sử một nhóm kỹ thuật chuyển bộ điều khiển kho hàng từ 4 hành động lên 10.000 hành động rời rạc và giữ nguyên thuật toán Expected Sarsa. Hệ quả trực tiếp nào dễ thấy nhất ở bước cập nhật?

A. Phương trình Bellman không còn áp dụng được cho giá trị hành động  
B. Chi phí tính mục tiêu tăng vì phải duyệt mọi hành động ở mỗi bước  
C. Mục tiêu cập nhật bắt đầu có cùng phương sai do chọn hành động như Sarsa  
D. Thuật toán buộc phải chờ hết tập mới tính được kỳ vọng của các hành động  

**Đáp án:** B. **Giải thích:** Tổng chạy trên toàn bộ hành động nên chi phí tăng theo số hành động. A sai vì phương trình Bellman vẫn đúng với tập hành động hữu hạn lớn. C sai vì mục tiêu vẫn là kỳ vọng. D sai vì tổng tính được ngay từ bảng giá trị và chính sách.

### Câu 8

Câu tự luận: Vì sao cùng một trải nghiệm có thể khiến Sarsa giảm $Q(S,A)$ trong khi Expected Sarsa lại tăng nó?

**Đáp án:** Sarsa dựng mục tiêu từ một hành động kế tiếp được lấy mẫu, nên khi bốc trúng hành động khám phá có giá trị thấp, mục tiêu có thể thấp hơn $Q(S,A)$ và kéo ước lượng xuống. Expected Sarsa lấy trung bình theo xác suất của mọi hành động, nên hành động kém đó chỉ đóng góp một phần nhỏ và mục tiêu chung vẫn có thể cao hơn $Q(S,A)$.

## 12. Tóm tắt kiến thức

- Expected Sarsa thay giá trị của một hành động kế tiếp bằng giá trị kỳ vọng theo chính sách $\pi$.
- Công thức dựa trên phương trình Bellman cho giá trị hành động: môi trường được lấy mẫu, còn chính sách được tính chính xác.
- So với Sarsa, mục tiêu có phương sai thấp hơn và thuật toán bền hơn khi kích thước bước lớn.
- Cái giá là phải tính tổng trên mọi hành động ở mỗi bước, đáng kể khi số hành động lớn.
- Thuật toán dùng được cả on-policy lẫn off-policy. Khi chính sách mục tiêu là tham lam, nó chính là Q-learning.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: Sutton và Barto, Reinforcement Learning: An Introduction, phần Expected Sarsa trong chương học sai khác thời gian; phương trình Bellman cho $q_\pi$; bài toán Cliff Walking; Double Expected Sarsa.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Học sai khác thời gian](./05-on-tap-hoc-sai-khac-thoi-gian.md). Bạn nên làm bài này để đặt TD(0), Sarsa, Q-learning và Expected Sarsa cạnh nhau, rồi kiểm tra mình chọn đúng mục tiêu cập nhật cho từng tình huống.
