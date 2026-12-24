---
id: "rl1--06"
title: "Quá trình quyết định Markov và mục tiêu học tăng cường"
description: "Sau bài này, người học mô tả được một bài toán quyết định dưới dạng MDP, tính được lợi tức theo tập và đánh giá được cách thiết kế phần thưởng."
order: 1
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "markov-decision-process", "reward-design", "return"]
objectives:
  - "Giải thích được các thành phần của MDP và ý nghĩa của hàm động lực p(s', r | s, a)"
  - "So sánh được bài toán k-armed bandit với MDP và chọn mô hình phù hợp cho một tình huống"
  - "Tính được lợi tức của một tập từ chuỗi phần thưởng"
  - "Đánh giá được một cách mã hóa mục tiêu thành phần thưởng và chỉ ra rủi ro của nó"
prerequisites:
  - "Bài trước: Ôn tập: Giới thiệu và bandit"
assessment: true
---

# Quá trình quyết định Markov và mục tiêu học tăng cường

> [!SUMMARY] Tóm tắt nhanh
> Nhiều quyết định không chỉ mang lại phần thưởng ngay mà còn đổi tình huống tiếp theo. Quá trình quyết định Markov mô tả điều đó, còn phần thưởng và lợi tức cho tác nhân biết phải tối đa hóa cái gì.

## 1. Tổng quan

Trong bài toán k-armed bandit, tác nhân gặp đi gặp lại cùng một tình huống và chỉ cần tìm hành động tốt nhất. Thực tế thường khác: mỗi hành động đẩy ta sang một tình huống mới, và tình huống đó quyết định ta còn nhận được gì. **Markov Decision Process** (MDP, quá trình quyết định Markov) là mô hình toán học cho việc ra quyết định tuần tự trong điều kiện không chắc chắn. Bài này dựng khung MDP, sau đó trả lời câu hỏi mục tiêu của tác nhân được viết ra bằng con số như thế nào. Đây là nền cho hàm giá trị, phương trình Bellman và quy hoạch động ở các phần sau của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích được các thành phần của MDP và ý nghĩa của hàm động lực $p(s', r \mid s, a)$.
- [ ] So sánh được k-armed bandit với MDP và chọn mô hình phù hợp cho một tình huống.
- [ ] Tính được lợi tức của một tập từ chuỗi phần thưởng.
- [ ] Đánh giá được một cách mã hóa mục tiêu thành phần thưởng và chỉ ra rủi ro của nó.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Ôn tập: Giới thiệu và bandit](../01-gioi-thieu-va-bandit/05-on-tap-gioi-thieu-va-bandit.md).

Hai điều cần nhớ:

- **Tác nhân** chọn hành động, **môi trường** trả về phần thưởng. Trong bandit, hành động không làm thay đổi tình huống của lượt sau.
- **Kỳ vọng** là trung bình có trọng số theo xác suất. Nhận 10 điểm với xác suất 0,5 và 0 điểm với xác suất 0,5 thì kỳ vọng là 5 điểm.

## 4. Thử đoán trước

1. Một con thỏ thấy cà rốt ở bên phải và bông cải ở bên trái. Cà rốt ngon hơn nhưng nằm cạnh một con hổ. Thỏ cần biết những gì để chọn đúng?
2. Robot được thưởng 1 điểm khi ra khỏi mê cung, ngoài ra không được gì. Nó có lý do nào để đi nhanh không?
3. Nếu muốn máy chơi cờ giỏi, có nên thưởng cho nó mỗi lần ăn được quân của đối thủ?

## 5. Kiến thức cốt lõi

### 5.1. Khi nào bandit không còn đủ

**k-armed bandit** phù hợp khi:

- Tác nhân đối mặt với cùng một tình huống nhiều lần.
- Hành động tốt nhất luôn là một, không đổi theo tình huống.
- Hành động chỉ ảnh hưởng đến phần thưởng ngay lúc đó, không ảnh hưởng đến tương lai.

Nó không phù hợp khi các tình huống khác nhau đòi hỏi phản ứng khác nhau, hoặc khi hành động hiện tại làm thay đổi lượng phần thưởng có thể nhận về sau. Những bài toán như vậy cần MDP, vì MDP xét cả hành động hiện tại lẫn các trạng thái tương lai.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Điều kiện dùng bandit không phải là "hành động luôn tối ưu". Ý đúng là hành động tối ưu giữ nguyên qua các lượt, và hành động không ảnh hưởng đến trạng thái tương lai.

Với con thỏ trong cánh đồng, cà rốt cho +10 và bông cải cho +3. Cách nhìn kiểu bandit chỉ so phần thưởng ngay, nên thỏ chọn cà rốt và không nghĩ đến con hổ. Cách nhìn kiểu MDP hỏi thêm: ăn xong thỏ đang đứng ở đâu? Đi về phía cà rốt được thưởng lớn nhưng bước sau có thể gặp hổ. Đi về phía bông cải được ít hơn nhưng thỏ an toàn.

| Tiêu chí | k-armed bandit | MDP |
|---|---|---|
| Trạng thái | Một tình huống lặp lại | Nhiều trạng thái, thay đổi theo thời gian |
| Hành động tốt nhất | Giống nhau ở mọi lượt | Tùy trạng thái |
| Ảnh hưởng của hành động | Chỉ phần thưởng ngay | Phần thưởng ngay và trạng thái kế tiếp |
| Con thỏ | Chọn cà rốt vì +10 lớn hơn +3 | Cân cả nguy cơ gặp hổ sau đó |

### 5.2. Khung tác nhân và môi trường

MDP là một khung đơn giản cho bài toán học từ tương tác để đạt một mục tiêu.

- **Agent** (tác nhân): thực thể học và ra quyết định, có thể là người hoặc máy.
- **Environment** (môi trường): thứ tác nhân tương tác với, gồm mọi thứ bên ngoài tác nhân.

Tác nhân chọn hành động dựa trên trạng thái hiện tại. Môi trường phản hồi bằng một tình huống mới và một **reward** (phần thưởng), là con số mà tác nhân cố tối đa hóa theo thời gian.

```mermaid
flowchart LR
    A["Tác nhân"] -->|"Hành động A_t"| E["Môi trường"]
    E -->|"Trạng thái S_t+1"| A
    E -->|"Phần thưởng R_t+1"| A
```

Một MDP gồm bốn thành phần chính:

- Tập trạng thái $\mathcal{S}$.
- Tập hành động $\mathcal{A}(s)$ cho từng trạng thái $s$.
- Hàm chuyển tiếp, cho biết trạng thái có thể đổi ra sao.
- Phần thưởng, lấy giá trị trong một tập số thực $\mathcal{R}$.

### 5.3. Tương tác theo từng bước thời gian

Thời gian được chia thành các bước $t = 0, 1, 2, 3, \dots$ Tại mỗi bước:

1. Tác nhân nhận một biểu diễn của trạng thái môi trường $S_t \in \mathcal{S}$.
2. Tác nhân chọn hành động $A_t \in \mathcal{A}(S_t)$.
3. Môi trường trả về phần thưởng $R_{t+1} \in \mathcal{R}$ và chuyển sang trạng thái $S_{t+1}$.

Nối các bước lại được một **trajectory** (quỹ đạo, chuỗi tương tác):

$$S_0, A_0, R_1, S_1, A_1, R_2, S_2, A_2, R_3, \dots$$

Phần thưởng mang chỉ số $t+1$ vì nó đến cùng trạng thái mới, sau khi hành động $A_t$ đã được thực hiện.

### 5.4. Động lực của môi trường

**Dynamics** (động lực) của MDP được xác định bởi một hàm xác suất bốn đối số:

$$p(s', r \mid s, a) = \Pr\{S_t = s', R_t = r \mid S_{t-1} = s, A_{t-1} = a\}$$

Đọc là: đang ở $s$ và làm $a$, xác suất để sang $s'$ và nhận thưởng $r$ là bao nhiêu. Với mỗi cặp $(s, a)$, tổng xác suất trên mọi $s'$ và $r$ bằng 1.

Xác suất của $S_t$ và $R_t$ chỉ phụ thuộc vào trạng thái và hành động ngay trước đó, là $S_{t-1}$ và $A_{t-1}$. Toàn bộ lịch sử xa hơn không cần đến. Đây là **Markov property** (tính chất Markov).

Từ hàm này suy ra được xác suất chuyển trạng thái:

$$p(s' \mid s, a) = \sum_{r \in \mathcal{R}} p(s', r \mid s, a)$$

và phần thưởng kỳ vọng của một cặp trạng thái, hành động:

$$r(s, a) = \mathbb{E}[R_t \mid S_{t-1} = s, A_{t-1} = a] = \sum_{r \in \mathcal{R}} r \sum_{s' \in \mathcal{S}} p(s', r \mid s, a)$$

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Phần được dự đoán là trạng thái và phần thưởng tiếp theo, không phải "trạng thái và hành động". Hành động do tác nhân chọn, còn động lực mô tả cách môi trường phản ứng.

### 5.5. Phần thưởng và lợi tức

**Phần thưởng** là một tín hiệu đặc biệt truyền từ môi trường đến tác nhân. Ký hiệu $R_t$ là phần thưởng nhận tại thời điểm $t$.

| Nhiệm vụ | Phần thưởng |
|---|---|
| Robot học đi | Thưởng cho mỗi bước tiến |
| Robot thoát mê cung | −1 cho mỗi bước trước khi thoát |
| Robot nhặt lon nước ngọt | +1 cho mỗi lon nhặt được, hầu hết thời gian là 0 |
| Robot va chạm | Phần thưởng âm khi va vào vật |
| Tác nhân chơi cờ | +1 thắng, −1 thua, 0 hòa và mọi thế cờ chưa kết thúc |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Với robot thoát mê cung, phần thưởng mỗi bước trước khi thoát là −1, không phải +1. Nếu mỗi bước được +1, robot sẽ có lợi khi đi lòng vòng càng lâu càng tốt.

Mục tiêu của tác nhân không phải phần thưởng của riêng bước này, mà là tổng phần thưởng cả hiện tại lẫn tương lai. Tổng đó gọi là **return** (lợi tức). Nếu tương tác kết thúc ở thời điểm $T$, lợi tức từ thời điểm $t$ là:

$$G_t = R_{t+1} + R_{t+2} + R_{t+3} + \dots + R_T$$

Công thức này dùng cho bài toán chia được thành các đoạn có điểm kết thúc. Vì môi trường có ngẫu nhiên, $G_t$ là một đại lượng ngẫu nhiên. Tác nhân tối đa hóa **lợi tức kỳ vọng** $\mathbb{E}[G_t]$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> $G_t$ là tổng các phần thưởng thực sự nhận được sau thời điểm $t$, chưa phải giá trị kỳ vọng. Kỳ vọng được lấy trên $G_t$. Điều kiện để dùng công thức tổng này là có bước kết thúc $T$, không phải chỉ vì bài toán "rời rạc".

### 5.6. Tập và trạng thái kết thúc

**Episode** (tập) là một đoạn tương tác tách biệt, từ lúc bắt đầu đến **terminal state** (trạng thái kết thúc). Các tập bắt đầu độc lập với nhau: kết quả tập trước không quyết định điểm khởi đầu của tập sau. Khi một tập kết thúc, tác nhân được đặt lại về trạng thái bắt đầu.

Cờ vua là ví dụ rõ. Mỗi ván là một tập, quân cờ được xếp lại như ban đầu. Trạng thái kết thúc là chiếu hết, hòa hoặc một bên xin thua.

## 6. Giải thích chi tiết

### Trạng thái cần chứa gì

Tính chất Markov là yêu cầu đối với **trạng thái**: nó phải gói đủ thông tin từ quá khứ có ích cho việc dự đoán tương lai. Ví dụ minh họa: trong trò hứng bóng, chỉ biết vị trí quả bóng thì chưa đoán được nó đang bay lên hay rơi xuống. Thêm vận tốc vào trạng thái thì dự đoán được.

> [!TIP] Mẹo
> Khi mô hình hóa, hãy tự hỏi: hai lịch sử khác nhau dẫn đến cùng một trạng thái thì tương lai có phân bố giống nhau không? Nếu không, trạng thái đang thiếu thông tin.

### Ba cách làm ra một cỗ máy thông minh

Một câu nói quen thuộc: cho một người con cá, họ ăn được một ngày. Vế tiếp theo được George Carlin đùa lại: dạy họ câu cá, họ sẽ ngồi trên thuyền uống bia cả ngày. Có thể mượn hình ảnh này, thêm vế thứ ba, để so sánh ba cách tiếp cận.

| Cách tiếp cận | Hình ảnh | Ý tưởng | Hạn chế |
|---|---|---|---|
| AI truyền thống | Cho người ta con cá | Lập trình sẵn hành vi mong muốn | Gặp vấn đề mới thì không thích ứng, cần lập trình viên viết thêm |
| Học từ ví dụ | Dạy người ta câu cá | Đưa ví dụ huấn luyện, máy tự tạo ra chương trình khớp ví dụ | Hoàn cảnh đổi, như hôm không đi câu được, thì cần ví dụ mới |
| Học tăng cường | Làm cho người ta thích ăn cá | Chỉ mã hóa mục tiêu, máy tự tìm chiến lược | Cần mục tiêu viết đúng và cần tương tác để học |

Câu gốc của vế thứ ba là "Give a man a taste for fish and he'll figure out how to fish even if the details change". Ý là khi người đó thật sự muốn có cá, không đi câu được thì họ vẫn tìm cách khác, chẳng hạn ra siêu thị mua.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Hình ảnh "học từ ví dụ" mô tả đúng **supervised learning** (học có giám sát). **Unsupervised learning** (học không giám sát) không được cho ví dụ về đáp án mong muốn, mà đi tìm cấu trúc trong dữ liệu.

### Giả thuyết phần thưởng

**Reward hypothesis** (giả thuyết phần thưởng) phát biểu: mọi điều ta hiểu là mục tiêu và mục đích đều có thể coi là việc tối đa hóa giá trị kỳ vọng của tổng tích lũy một tín hiệu vô hướng nhận được, gọi là phần thưởng.

### Hai cách mã hóa mục tiêu

| Cách mã hóa | Quy tắc | Vấn đề |
|---|---|---|
| Thưởng khi đạt mục tiêu | +1 khi tới đích, 0 ở mọi lúc khác | Không thúc tác nhân đến đích sớm |
| Phạt theo bước | −1 mỗi bước khi chưa đạt mục tiêu | Trục trặc nếu có xác suất, dù nhỏ, bị kẹt mãi không tới đích |

Với cách thứ nhất, nếu chỉ cộng các phần thưởng, đi 5 bước hay 500 bước đều cho lợi tức 1. Hệ số chiết khấu, được trình bày ở bài kế tiếp, là một cách làm phần thưởng đến sớm đáng giá hơn.

Với cách thứ hai, đi nhanh có lợi rõ ràng. Nhưng nếu bị kẹt, tổng các số −1 giảm mãi không dừng. Chỉ cần xác suất kẹt lớn hơn 0 thì lợi tức kỳ vọng là âm vô cùng. Khi mọi chính sách đều có rủi ro này, tác nhân không còn so sánh được chúng với nhau.

### Phần thưởng nói "cái gì", không nói "làm thế nào"

Phần thưởng là cách người thiết kế nói với robot điều mình muốn đạt được, không phải cách đạt được điều đó. Nó phải chỉ đúng mục tiêu và đủ rõ để tác nhân tối ưu được. Nó không phải nơi nhét kiến thức có sẵn về cách làm.

Tác nhân chơi cờ chỉ nên được thưởng khi thắng. Nếu thưởng cho việc ăn quân hay kiểm soát trung tâm, nó có thể học cách ăn thật nhiều quân rồi vẫn thua.

> [!WARNING] Cảnh báo
> Tác nhân tối ưu đúng con số bạn đưa, không phải ý định trong đầu bạn. Phần thưởng phụ đặt tùy tiện có thể tạo ra hành vi đạt điểm cao nhưng hỏng mục tiêu chính.

### Đừng coi giả thuyết là chân lý tuyệt đối

Giả thuyết phần thưởng là điểm xuất phát hữu ích, nên dùng linh hoạt. Hãy xem xét cả những hành vi không nhằm tối đa hóa phần thưởng. Cũng nên suy ngẫm về con người: mục tiêu của ta thường thay đổi, nhiều thứ cùng quan trọng và khó quy về một con số, có lúc ta chọn theo nguyên tắc dù được ít hơn.

## 7. Ví dụ minh họa

**Con thỏ tính lợi tức.** Giả sử cánh đồng được mô hình hóa như sau; các xác suất và mức phạt do ví dụ đặt ra.

- Ở trạng thái "xuất phát", thỏ chọn "phải" (cà rốt) hoặc "trái" (bông cải).
- Chọn "trái": nhận +3, tập kết thúc.
- Chọn "phải": nhận +10, sang trạng thái "gần hổ".
- Từ "gần hổ", thỏ chạy về. Xác suất 0,8 bị hổ vồ, nhận −20. Xác suất 0,2 thoát, nhận 0. Sau đó tập kết thúc.

**Bước 1. Nhìn phần thưởng ngay.** Phải được 10, trái được 3. Nếu dừng ở đây, thỏ chọn phải.

**Bước 2. Liệt kê các quỹ đạo của "phải".** Lợi tức là $10 + (-20) = -10$ nếu bị vồ, và $10 + 0 = 10$ nếu thoát.

**Bước 3. Lấy kỳ vọng.** Vì kết quả ngẫu nhiên, ta lấy trung bình theo xác suất (tính tay):

$$\mathbb{E}[G_0 \mid \text{phải}] = 0{,}8 \times (-10) + 0{,}2 \times 10 = -6$$

Còn $\mathbb{E}[G_0 \mid \text{trái}] = 3$. Thỏ nên chọn trái.

**Bước 4. Kiểm tra độ nhạy.** Gọi $q$ là xác suất bị vồ. Lợi tức kỳ vọng của "phải" là $10 - 20q$. Nó bằng 3 khi $q = 0{,}35$. Hổ càng ít nguy hiểm hơn ngưỡng này thì cà rốt càng đáng lấy. MDP không bảo thỏ luôn phải cẩn thận, mà bảo thỏ cân cả hậu quả.

Đoạn mã sau viết động lực thành một bảng và tính lại hai lợi tức kỳ vọng:

```python
p = {
    # (trạng thái, hành động) -> danh sách (xác suất, trạng thái kế, phần thưởng)
    ("xuat_phat", "trai"): [(1.0, "ket_thuc", 3)],
    ("xuat_phat", "phai"): [(1.0, "gan_ho", 10)],
    ("gan_ho", "chay_ve"): [(0.8, "ket_thuc", -20), (0.2, "ket_thuc", 0)],
}

def loi_tuc_ky_vong(s, a):
    tong = 0.0
    for xac_suat, s_ke, r in p[(s, a)]:
        tuong_lai = 0.0
        if s_ke == "gan_ho":
            tuong_lai = loi_tuc_ky_vong(s_ke, "chay_ve")
        tong += xac_suat * (r + tuong_lai)
    return tong

for a in ["trai", "phai"]:
    print(a, loi_tuc_ky_vong("xuat_phat", a))
```

## 8. Thực hành

**Đề bài.** Giả sử một robot đi trong hành lang, cửa ra cách điểm xuất phát 3 ô. Mỗi tập kết thúc khi robot ra khỏi cửa. Không dùng chiết khấu.

1. Đường A mất 3 bước, đường B mất 7 bước. Tính $G_0$ của mỗi đường với cách mã hóa "+1 khi ra cửa, 0 ở các bước khác".
2. Tính lại với cách mã hóa "−1 cho mỗi bước, kể cả bước ra cửa".
3. Giả sử đường A có xác suất 0,1 rơi vào hố không thể thoát ra. Lợi tức kỳ vọng theo từng cách mã hóa là bao nhiêu?
4. Giả sử sàn trơn: mỗi lần tiến, robot sang ô kế với xác suất 0,9 và đứng yên với xác suất 0,1, phần thưởng luôn là −1. Viết $p(s', r \mid s, a)$ cho một ô $s$ có ô kế là $s_1$ và tính $r(s, a)$.

Tự kiểm tra:

- [ ] Tôi đã cộng phần thưởng đến hết tập, không chỉ lấy bước cuối.
- [ ] Tôi đã nói rõ cách mã hóa nào phân biệt được đường ngắn và đường dài.
- [ ] Tôi đã xét trường hợp tập không bao giờ kết thúc.
- [ ] Tổng các xác suất trong hàm động lực của tôi bằng 1.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. Cả A và B đều có $G_0 = 1$. Cách mã hóa này không phân biệt đường ngắn với đường dài.
2. Đường A có $G_0 = -3$, đường B có $G_0 = -7$. Đường A tốt hơn.
3. Với cách thưởng khi ra cửa: $0{,}9 \times 1 + 0{,}1 \times 0 = 0{,}9$. Với cách phạt theo bước: khi rơi vào hố, tập không kết thúc và tổng phần thưởng tiến tới âm vô cùng, nên lợi tức kỳ vọng cũng là âm vô cùng. Đường B, nếu chắc chắn ra được, sẽ tốt hơn dù dài hơn.
4. Ta có $p(s_1, -1 \mid s, a) = 0{,}9$ và $p(s, -1 \mid s, a) = 0{,}1$, mọi trường hợp khác bằng 0. Tổng xác suất là 1. Phần thưởng kỳ vọng $r(s, a) = 0{,}9 \times (-1) + 0{,}1 \times (-1) = -1$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần thưởng với lợi tức** — $R_{t+1}$ là con số của một bước. $G_t$ là tổng các phần thưởng từ bước đó đến hết tập.
- **Nhầm tính chất Markov với việc quá khứ không quan trọng** — Quá khứ vẫn quan trọng, nhưng phần có ích của nó phải được gói trong trạng thái hiện tại.
- **Nhầm ranh giới tác nhân và môi trường với ranh giới vật lý** — Động cơ hay cảm biến của robot thường được xếp vào môi trường, vì tác nhân không thể thay đổi chúng tùy ý.
- **Nhầm mục tiêu với cách đạt mục tiêu** — Thắng cờ là mục tiêu. Ăn quân chỉ là một cách có thể dẫn đến thắng, không nên biến thành phần thưởng.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân:

1. Một tình huống trong đời sống của tôi mà hành động hôm nay làm đổi lựa chọn ngày mai là gì? Trạng thái, hành động và phần thưởng ở đó là gì?
2. Tôi giải thích $p(s', r \mid s, a)$ cho người chưa học xác suất như thế nào?
3. Vì sao chỉ nhìn phần thưởng ngay có thể khiến con thỏ chọn sai?
4. Nếu thiết kế phần thưởng cho robot hút bụi, tôi chọn gì, và robot có thể lợi dụng nó ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong một MDP, giá trị $p(s', r \mid s, a)$ cho biết điều gì?

A. Xác suất tác nhân chọn hành động $a$ khi đang ở trạng thái $s$ và muốn đến $s'$  
B. Xác suất sang $s'$ và nhận thưởng $r$, khi đang ở $s$ và thực hiện $a$  
C. Tổng phần thưởng tác nhân sẽ nhận được từ trạng thái $s$ đến trạng thái $s'$  
D. Xác suất trạng thái trước đó là $s$, khi biết hiện tại là $s'$ và phần thưởng là $r$  

**Đáp án:** B. **Giải thích:** Hàm động lực mô tả phản ứng của môi trường trước cặp trạng thái, hành động. A nói về cách chọn hành động, tức chính sách. C nói về lợi tức. D đảo chiều điều kiện.

### Câu 2

Tình huống nào sau đây phù hợp nhất để mô hình hóa bằng k-armed bandit?

A. Điều khiển robot đi qua mê cung, mỗi bước đưa robot đến một vị trí mới  
B. Chơi cờ vua, mỗi nước đi làm thay đổi thế cờ mà người chơi phải xử lý tiếp  
C. Chọn một trong ba tiêu đề cho mỗi lượt khách mới, lựa chọn không ảnh hưởng lượt sau  
D. Quản lý pin cho máy bay không người lái, bay xa lúc này làm còn ít pin về sau  

**Đáp án:** C. **Giải thích:** Tình huống lặp lại và lựa chọn không làm đổi trạng thái tương lai. Ở A, B và D, hành động hiện tại quyết định tình huống tiếp theo nên cần MDP.

### Câu 3

Những phát biểu nào đúng về việc thiết kế phần thưởng? (chọn nhiều)

A. Phần thưởng nên diễn đạt điều ta muốn tác nhân đạt được  
B. Nên thưởng cho mọi bước trung gian mà chuyên gia cho là khôn ngoan  
C. Mục tiêu phụ được thưởng có thể khiến tác nhân bỏ lỡ mục tiêu chính  
D. Phần thưởng phải luôn dương thì tác nhân mới học được cách tránh va chạm  

**Đáp án:** A, C. **Giải thích:** Phần thưởng nói cái gì cần đạt, và thưởng mục tiêu phụ có thể làm lệch hành vi. B đưa kiến thức về cách làm vào phần thưởng. D sai vì phần thưởng âm chính là cách thường dùng để phạt va chạm.

### Câu 4

Đúng hay sai: Trong tập không chiết khấu, thưởng +1 khi tới đích và 0 ở mọi bước khác sẽ khiến tác nhân ưu tiên đường đến đích ngắn hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mọi đường tới được đích đều có lợi tức bằng 1, bất kể số bước. Muốn ưu tiên đường ngắn, có thể phạt theo bước hoặc dùng chiết khấu.

### Câu 5

Một tập kết thúc tại $T = 4$ với $R_1 = 2$, $R_2 = -1$, $R_3 = 0$, $R_4 = 5$. Không dùng chiết khấu. Lợi tức $G_1$ bằng bao nhiêu?

A. 6  
B. 5  
C. −1  
D. 4  

**Đáp án:** D. **Giải thích:** $G_1 = R_2 + R_3 + R_4 = -1 + 0 + 5 = 4$. A là $G_0$. B chỉ lấy phần thưởng cuối. C chỉ lấy $R_2$.

### Câu 6

Nhiệm vụ nào sau đây được chia thành các tập một cách tự nhiên nhất?

A. Chơi nhiều ván cờ, mỗi ván xếp lại quân và kết thúc khi phân định kết quả  
B. Điều chỉnh nhiệt độ một kho lạnh hoạt động liên tục, không có thời điểm dừng  
C. Giữ cân bằng tải cho một hệ thống máy chủ chạy không nghỉ và không đặt lại  
D. Theo dõi và điều tiết mực nước một hồ chứa trong suốt quá trình vận hành lâu dài  

**Đáp án:** A. **Giải thích:** Mỗi ván có trạng thái bắt đầu, trạng thái kết thúc và độc lập với ván khác. B, C và D là tương tác kéo dài, không có điểm kết thúc hay đặt lại tự nhiên.

### Câu 7

Vì sao cách phạt −1 mỗi bước cho đến khi tới đích có thể gây trục trặc nếu tác nhân có khả năng bị kẹt vĩnh viễn?

**Đáp án:** Khi bị kẹt, tập không kết thúc và tổng các phần thưởng −1 tiến tới âm vô cùng. Chỉ cần xác suất kẹt lớn hơn 0 thì lợi tức kỳ vọng cũng là âm vô cùng, nên không thể so sánh hợp lý các chính sách cùng chịu rủi ro này.

### Câu 8

Giả sử một công ty muốn robot giao hàng tự tìm cách tới nơi nhận, kể cả khi lối đi quen bị chặn. Cách làm nào đúng với tinh thần học tăng cường?

A. Lập trình sẵn một tuyến đường cố định và viết thêm mã mỗi khi có lối bị chặn  
B. Mã hóa mục tiêu giao được hàng thành phần thưởng và để robot học từ tương tác  
C. Thu thập các tuyến đường mẫu rồi yêu cầu robot bắt chước đúng từng tuyến một  
D. Gom các bản đồ thành từng nhóm giống nhau để robot biết nơi nào tương tự nơi nào  

**Đáp án:** B. **Giải thích:** Học tăng cường chỉ định mục tiêu và để tác nhân tự tìm chiến lược. A là lập trình hành vi, C là học theo ví dụ có giám sát, D là phân cụm không giám sát và chưa đưa ra hành động nào.

## 12. Tóm tắt kiến thức

- Bandit phù hợp khi tình huống lặp lại. MDP cần khi hành động làm đổi trạng thái và phần thưởng tương lai.
- Tương tác tạo thành chuỗi $S_0, A_0, R_1, S_1, A_1, R_2, \dots$ giữa tác nhân và môi trường.
- Động lực $p(s', r \mid s, a)$ chỉ phụ thuộc trạng thái và hành động ngay trước đó.
- Với nhiệm vụ theo tập, $G_t = R_{t+1} + \dots + R_T$, và tác nhân tối đa hóa $\mathbb{E}[G_t]$.
- Phần thưởng mã hóa điều cần đạt, không phải cách đạt. Mỗi cách mã hóa đều có rủi ro riêng.
- Giả thuyết phần thưởng hữu ích nhưng nên được dùng linh hoạt.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Học tăng cường 1: Nền tảng.
- Nên tự đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, phần về finite Markov decision processes; các khái niệm Markov property, reward hypothesis, reward shaping.

## 14. Bài học tiếp theo

Tiếp theo: [Bài toán theo tập và liên tục, lợi tức có chiết khấu](./02-bai-toan-theo-tap-va-lien-tuc-loi-tuc-co-chiet-khau.md). Bài đó giải quyết trường hợp tương tác không có điểm kết thúc, khi tổng phần thưởng có thể tăng hoặc giảm vô hạn.
