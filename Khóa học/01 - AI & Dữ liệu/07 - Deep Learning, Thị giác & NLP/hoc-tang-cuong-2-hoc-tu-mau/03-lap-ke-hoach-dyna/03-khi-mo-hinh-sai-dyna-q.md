---
id: "rl2--13"
title: "Khi mô hình sai: Dyna-Q+"
description: "Sau bài này, bạn giải thích được vì sao mô hình sai làm hỏng việc lập kế hoạch và vận dụng được phần thưởng khám phá của Dyna-Q+."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "dyna", "planning", "exploration"]
objectives:
  - "Giải thích hai nguyên nhân khiến mô hình không chính xác và tác động của chúng lên việc lập kế hoạch"
  - "So sánh cách Dyna-Q và Dyna-Q+ phản ứng khi môi trường thay đổi"
  - "Vận dụng công thức phần thưởng khám phá để tính một bước cập nhật lập kế hoạch"
prerequisites:
  - "Bài trước: Lập kế hoạch và kiến trúc Dyna"
assessment: true
---

# Khi mô hình sai: Dyna-Q+

> [!SUMMARY] Tóm tắt nhanh
> Tác nhân lập kế hoạch bằng mô hình, nên mô hình thiếu hoặc lỗi thời sẽ kéo giá trị và chính sách đi sai. Dyna-Q+ khuyến khích thử lại những hành động đã lâu chưa thử để phát hiện thay đổi của môi trường.

## 1. Tổng quan

Dyna-Q vừa học từ trải nghiệm thật, vừa học thêm từ trải nghiệm do mô hình mô phỏng lại. Cách này tiết kiệm tương tác, nhưng ngầm giả định rằng mô hình nói đúng. Thực tế, mô hình có thể còn thiếu dữ liệu, hoặc đã cũ vì môi trường đổi khác. Bài này xét hai tình huống đó và giới thiệu **Dyna-Q+**, một mở rộng nhỏ của Dyna-Q dành cho môi trường thay đổi. Đây là phần nối tiếp kiến trúc Dyna, trước khi bạn thực hành trên gridworld.

## 2. Mục tiêu học tập

- [ ] Giải thích hai nguyên nhân khiến mô hình không chính xác và tác động của chúng lên việc lập kế hoạch
- [ ] So sánh cách Dyna-Q và Dyna-Q+ phản ứng khi môi trường thay đổi
- [ ] Vận dụng công thức phần thưởng khám phá để tính một bước cập nhật lập kế hoạch

## 3. Kiến thức cần chuẩn bị

Bài trước: [Lập kế hoạch và kiến trúc Dyna](./02-lap-ke-hoach-va-kien-truc-dyna.md).

Hai khái niệm cần nhớ:

- **Mô hình** là thứ tác nhân dùng để dự đoán môi trường. Cho trạng thái $S$ và hành động $A$, nó trả về phần thưởng $R$ và trạng thái kế tiếp $S'$.
- **Lập kế hoạch** trong Dyna-Q là cập nhật $Q$ theo quy tắc Q-learning, nhưng dùng chuyển tiếp lấy từ mô hình thay vì từ môi trường.

## 4. Thử đoán trước

1. Một người máy tìm đường đã thuộc lối đi tốt. Nếu có một lối tắt vừa mở ra ở chỗ trước đây là tường, làm sao nó biết được?
2. Nếu tác nhân mới thử đúng một hành động, việc lập kế hoạch 50 bước sẽ cập nhật những gì?
3. Một hành động đã rất lâu chưa thử có đáng được thử lại hơn một hành động vừa thử xong không? Vì sao?

## 5. Kiến thức cốt lõi

### 5.1. Thế nào là mô hình không chính xác

**Inaccurate model** (mô hình không chính xác) là mô hình lưu các chuyển tiếp khác với những gì thực sự xảy ra trong môi trường. Có hai nguyên nhân.

| Nguyên nhân | Chuyện gì xảy ra | Ví dụ minh họa |
|---|---|---|
| **Mô hình chưa hoàn chỉnh** | Tác nhân chưa thử mọi hành động ở mọi trạng thái, nên mô hình thiếu các chuyển tiếp đó | Chưa bao giờ rẽ trái ở ngã tư nên không biết bên trái có gì |
| **Mô hình lỗi thời** | Môi trường đổi, cùng $(S, A)$ giờ cho $R$ hoặc $S'$ khác | Con đường quen nay bị rào chắn |

### 5.2. Lập kế hoạch khi mô hình còn thiếu

Lúc bắt đầu, mô hình trống. Nó không trả về được phần thưởng hay trạng thái kế tiếp, nên chưa có gì để lập kế hoạch. Khi tác nhân tương tác, mô hình lưu ngày càng nhiều chuyển tiếp. Chỉ cần đã quan sát được vài chuyển tiếp là có thể mô phỏng lại chúng.

Dyna-Q xử lý sự thiếu hụt bằng một quy tắc đơn giản: chỉ lấy mẫu các cặp trạng thái và hành động **đã từng gặp**. Hệ quả:

- Giai đoạn đầu có ít cặp, nên nhiều bước lập kế hoạch lặp lại trên cùng một chuyển tiếp.
- Khi số cặp tăng, các cập nhật trải đều hơn trên không gian trạng thái và hành động.

Mã giả dưới đây giả định môi trường **tất định**: cùng $(S, A)$ luôn cho cùng $(R, S')$.

1. Khởi tạo $Q(s,a)$ và $Model(s,a)$ cho mọi $s \in \mathcal{S}$, $a \in \mathcal{A}(s)$.
2. Lặp mãi:
   - (a) $S \leftarrow$ trạng thái hiện tại (chưa kết thúc).
   - (b) $A \leftarrow \varepsilon\text{-greedy}(S, Q)$.
   - (c) Thực hiện $A$, quan sát $R$ và $S'$.
   - (d) $Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma \max_a Q(S',a) - Q(S,A)]$.
   - (e) $Model(S,A) \leftarrow R, S'$.
   - (f) Lặp $n$ lần: chọn ngẫu nhiên một trạng thái $S$ đã gặp và một hành động $A$ đã làm ở $S$; lấy $R, S' \leftarrow Model(S,A)$; cập nhật $Q(S,A)$ như bước (d).

Bước (e) ghi đè dữ liệu cũ. Vì vậy mô hình chỉ được sửa ở cặp nào tác nhân **thực sự thử lại**.

### 5.3. Lập kế hoạch khi môi trường đã đổi

Lập kế hoạch cải thiện chính sách theo dự đoán của mô hình, không theo môi trường thật. Nếu chuyển tiếp trong mô hình đã sai, mỗi cập nhật đẩy $Q$ về phía một thế giới không còn tồn tại. Càng nhiều bước lập kế hoạch, niềm tin sai càng được củng cố và lan sang các trạng thái lân cận.

Hậu quả là chính sách và hàm giá trị kém đi, đồng thời phí thời gian tính toán lẫn tương tác. Mức độ nặng nhẹ tùy thuộc mô hình sai **theo kiểu nào**.

### 5.4. Phần thưởng khám phá và Dyna-Q+

Môi trường có thể đổi ở bất cứ đâu, nên tác nhân cần thỉnh thoảng quay lại những cặp đã lâu chưa thử. Dyna-Q+ làm việc này bằng **exploration bonus** (phần thưởng khám phá). Khi lập kế hoạch, phần thưởng được tính là:

$$r + \kappa\sqrt{\tau}$$

- $r$: phần thưởng mà mô hình lưu cho cặp đang xét.
- $\tau$ (tau): số bước thời gian kể từ lần cuối cặp $(s,a)$ được thử **trong môi trường thật**.
- $\kappa$ (kappa): hằng số dương nhỏ, điều chỉnh độ mạnh của phần thưởng thêm để nó không lấn át phần thưởng thật.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học ghi phần thưởng bổ sung là $\kappa \times \tau$. Công thức chuẩn của Dyna-Q+ theo Sutton và Barto là $\kappa\sqrt{\tau}$, có căn bậc hai. Bài này dùng công thức chuẩn.

Cặp càng lâu không thử thì $\tau$ càng lớn, giá trị của nó trong lúc lập kế hoạch càng được nâng lên. Đến một lúc, chính sách thấy đáng để đi thử. Thử xong, $\tau$ của cặp đó về 0 và mô hình được cập nhật.

```mermaid
flowchart TD
    A["Tương tác thật với môi trường"] --> B["Cập nhật Q, mô hình và thời điểm thử"]
    B --> C["Lấy một cặp từ mô hình"]
    C --> D["Cộng phần thưởng khám phá theo tau"]
    D --> E["Cập nhật Q cho cặp đó"]
    E -->|"Còn bước lập kế hoạch"| C
    E -->|"Đủ n bước"| A
```

Phần lập kế hoạch có thể viết gọn như sau. `Q` là từ điển ánh xạ trạng thái sang một từ điển hành động. `model` ánh xạ $(s,a)$ sang $(r, s')$. `last_tried` lưu thời điểm thử thật gần nhất.

```python
import math
import random

def plan(Q, model, last_tried, now, n, alpha, gamma, kappa):
    pairs = list(model)
    if not pairs:
        return
    for _ in range(n):
        s, a = random.choice(pairs)
        r, s_next = model[(s, a)]
        tau = now - last_tried[(s, a)]
        bonus = kappa * math.sqrt(tau)
        best_next = max(Q[s_next].values())
        target = r + bonus + gamma * best_next
        Q[s][a] += alpha * (target - Q[s][a])
```

Với trạng thái kết thúc, hãy đặt mọi giá trị $Q$ của nó bằng 0. Hàm này chỉ đọc `last_tried`, không sửa: mô phỏng một cặp không phải là thử nó.

Trong vòng lặp đầy đủ, mỗi bước thật diễn ra giống Dyna-Q: chọn hành động $\varepsilon$-greedy, quan sát, cập nhật $Q$ bằng phần thưởng thật, ghi vào mô hình. Khác biệt là ghi thêm thời điểm thử, rồi gọi phần lập kế hoạch có phần thưởng khám phá.

## 6. Giải thích chi tiết

### Hai kiểu sai, hai mức độ khó phát hiện

Giả sử môi trường **xấu đi**: lối đi quen bị chặn. Mô hình lúc này lạc quan quá mức. Tác nhân đi theo chính sách tham lam, đụng vào chỗ bị chặn, thấy kết quả khác dự đoán và ghi đè mô hình. Sai lầm tự lộ ra, dù tìm đường mới vẫn mất thời gian.

Giả sử môi trường **tốt lên**: một lối tắt mở ra. Mô hình vẫn bảo ở đó là tường. Đường cũ vẫn chạy tốt, nên chính sách tham lam không có lý do đụng vào tường. Dyna-Q chỉ phát hiện nếu các bước ngẫu nhiên của $\varepsilon$-greedy tình cờ đưa nó qua đúng chỗ đó, thường cần nhiều hành động khám phá liên tiếp. Xác suất này có thể rất thấp.

### Khám phá hay khai thác

Trong môi trường thay đổi, đánh đổi này không bao giờ kết thúc. **Khai thác** là dựa vào mô hình hiện tại để hành động tốt nhất, với rủi ro mô hình đã cũ. **Khám phá** là thử lại để mô hình khớp với thực tế, với giá là những bước đi có thể kém hơn.

> [!WARNING] Cảnh báo
> Phần thưởng khám phá không miễn phí. Nếu môi trường không đổi, Dyna-Q+ vẫn bỏ công đi thử lại những chỗ đã biết. $\kappa$ quá lớn khiến tác nhân mải đi tìm cái lâu chưa thử. $\kappa$ quá nhỏ thì phải rất lâu nó mới chịu quay lại.

### Kiểm tra độ chính xác của mô hình

Một mô hình đáng tin giúp tác nhân tránh quyết định sai và lập kế hoạch hiệu quả. Không thể bảo đảm mô hình luôn đúng khi môi trường có thể đổi bất cứ lúc nào, nhưng có thể giữ sai lệch ở mức thấp:

- **Kiểm tra định kỳ** các chuyển tiếp và theo dõi biến động của môi trường. Lợi ích là mô hình bám sát thực tế. Hạn chế là tốn tài nguyên, nhất là khi kiểm tra cả những chuyển tiếp ít quan trọng hoặc giá trị thấp.
- **Khuyến khích khám phá lại**, để tác nhân không mắc kẹt với hiểu biết cũ. Cách này giảm rủi ro quyết định sai và giữ độ bao phủ rộng trên các cặp trạng thái và hành động.

Dyna-Q+ thuộc hướng thứ hai. Nó không cần một lịch kiểm tra riêng: việc thử lại được đưa vào chính hàm giá trị.

> [!TIP] Mẹo
> Vì phần thưởng khám phá đi vào $Q$ qua lập kế hoạch, nó lan ngược qua nhiều trạng thái. Tác nhân có thể đi cả một chuỗi nhiều bước để đến thử một chỗ xa đã lâu không ghé. Khám phá ngẫu nhiên từng bước khó làm được điều này.

> [!NOTE] Ghi chú
> Phiên bản đầy đủ của Dyna-Q+ trong sách Sutton và Barto còn cho phép lập kế hoạch với cả hành động **chưa từng thử** ở một trạng thái đã gặp. Mô hình ban đầu coi hành động đó quay lại chính trạng thái ấy với phần thưởng 0. Hàm `plan` ở trên áp dụng được cách này nếu bạn thêm sẵn các mục như vậy vào `model` và `last_tried`.

### So sánh Dyna-Q và Dyna-Q+

| Tiêu chí | Dyna-Q | Dyna-Q+ |
|---|---|---|
| Phần thưởng khi lập kế hoạch | $r$ | $r + \kappa\sqrt{\tau}$ |
| Theo dõi thời điểm thử | Không | Có |
| Trước khi môi trường đổi | Kết quả tương tự nhau | Kết quả tương tự nhau, có tốn thêm chút cho khám phá |
| Sau khi lối tắt mở | Chậm phát hiện, có thể rất lâu không tìm ra | Tìm ra nhanh hơn nhờ thử lại chỗ cũ |

## 7. Ví dụ minh họa

Giả sử người máy giao hàng đứng ở ô $s$ trước một bức tường. Nó có hai lựa chọn: đi đường vòng, hoặc đâm vào phía tường. Cho $\gamma = 0{,}9$, $\alpha = 0{,}5$, $\kappa = 0{,}1$. Giá trị đường vòng là $Q(s, \text{vòng}) = 5$, và giữ nguyên trong ví dụ.

Mô hình ghi rằng đâm vào tường thì $r = 0$ và vẫn ở $s$. Các số dưới đây là tính tay.

**Bước 1: Dyna-Q nghĩ gì.** Giá trị hội tụ của hành động đâm tường là $0 + 0{,}9 \times 5 = 4{,}5$. Nó thấp hơn 5, nên chính sách tham lam luôn đi vòng. Dù tường đã được dỡ, tác nhân không biết.

**Bước 2: Dyna-Q+ tính phần thưởng thêm.** Đã 100 bước chưa thử phía tường, nên phần thưởng thêm là $0{,}1 \times \sqrt{100} = 1$.

**Bước 3: cập nhật lần thứ nhất.** Mục tiêu là $0 + 1 + 0{,}9 \times 5 = 5{,}5$. Giá trị mới là $4{,}5 + 0{,}5 \times (5{,}5 - 4{,}5) = 5{,}0$. Hai hành động đang ngang nhau.

**Bước 4: cập nhật lần thứ hai.** Giả sử cặp này được lấy mẫu lần nữa và $\tau$ vẫn là 100. Mục tiêu vẫn là $5{,}5$, giá trị mới là $5{,}25$. Đâm về phía tường giờ là hành động tham lam.

**Bước 5: thử thật.** Người máy đi về phía đó và phát hiện lối đã thông. Mô hình ghi trạng thái kế tiếp mới, $\tau$ của cặp này về 0. Nếu tường vẫn còn, tác nhân chỉ mất một bước, và phần thưởng thêm phải tích lũy lại từ đầu. Giá trị $Q$ đã bị nâng lên sẽ giảm dần qua các cập nhật sau.

**Vì sao dùng căn bậc hai.** Với $\tau = 10000$, $\kappa\sqrt{\tau} = 10$, còn $\kappa\tau = 1000$. Dạng tuyến tính tăng nhanh đến mức dễ lấn át phần thưởng thật. Căn bậc hai vẫn tăng mãi nhưng chậm dần.

## 8. Thực hành

**Đề bài.** Cho $\kappa = 0{,}2$, $\gamma = 0{,}9$, $\alpha = 0{,}5$. Thời điểm hiện tại là bước 500. Mô hình có hai cặp X và Y. Cả hai đều có $r = 1$, $Q$ hiện tại bằng $2{,}8$, và giá trị lớn nhất ở trạng thái kế tiếp bằng $2$. X được thử thật lần cuối ở bước 100, Y ở bước 496.

- [ ] Tính $\tau$ và phần thưởng thêm của X và Y.
- [ ] Thực hiện một cập nhật lập kế hoạch cho mỗi cặp theo Dyna-Q.
- [ ] Làm lại theo Dyna-Q+.
- [ ] Giải thích vì sao hai cặp giống nhau lại có kết quả khác nhau.
- [ ] Nêu $\tau$ của X ngay sau khi nó được thử thật trở lại.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- **X:** $\tau = 500 - 100 = 400$, phần thưởng thêm $0{,}2 \times 20 = 4$.
- **Y:** $\tau = 500 - 496 = 4$, phần thưởng thêm $0{,}2 \times 2 = 0{,}4$.
- **Dyna-Q:** mục tiêu của cả hai là $1 + 0{,}9 \times 2 = 2{,}8$. Sai số TD bằng 0 nên $Q$ giữ nguyên $2{,}8$.
- **Dyna-Q+ với X:** mục tiêu $1 + 4 + 1{,}8 = 6{,}8$, giá trị mới $2{,}8 + 0{,}5 \times 4 = 4{,}8$.
- **Dyna-Q+ với Y:** mục tiêu $1 + 0{,}4 + 1{,}8 = 3{,}2$, giá trị mới $2{,}8 + 0{,}5 \times 0{,}4 = 3{,}0$.
- **Lý do:** X đã lâu chưa được thử nên thông tin về nó dễ lỗi thời hơn, và được nâng giá trị nhiều hơn.
- **Sau khi thử thật:** $\tau$ của X về 0.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mô hình thiếu với mô hình lỗi thời** — mô hình thiếu chưa có chuyển tiếp nào cho cặp đó; mô hình lỗi thời có chuyển tiếp nhưng nội dung không còn đúng.
- **Nhầm thêm bước lập kế hoạch với sửa được mô hình** — tăng $n$ chỉ khai thác mô hình kỹ hơn; muốn sửa nó phải có trải nghiệm thật.
- **Nhầm lúc mô phỏng với lúc thử thật** — $\tau$ chỉ được đặt lại khi cặp được thực hiện trong môi trường, không phải khi được lấy mẫu trong lập kế hoạch.
- **Nhầm phần thưởng khám phá với phần thưởng của môi trường** — $\kappa\sqrt{\tau}$ do thuật toán tự cộng khi lập kế hoạch; mô hình vẫn lưu $r$ thật.

## 10. Giải thích bằng lời của bạn

1. Mô hình có thể sai theo những cách nào? Lấy một ví dụ từ đời sống cho mỗi cách.
2. Vì sao một lối tắt mới mở khó phát hiện hơn một con đường bị chặn?
3. Vai trò của $\kappa$ và $\tau$ trong Dyna-Q+ là gì?
4. Khi nào bạn sẽ chọn Dyna-Q thay vì Dyna-Q+?

## 11. Câu hỏi ôn tập

### Câu 1

Trong học tăng cường dựa trên mô hình, khi nào một mô hình được gọi là không chính xác?

A. Khi tác nhân dùng mô hình đó để chọn một hành động khám phá thay vì hành động tham lam  
B. Khi chuyển tiếp nó lưu khác với điều thực sự xảy ra trong môi trường  
C. Khi môi trường trả về phần thưởng âm cho một hành động mà tác nhân đã thử nhiều lần  
D. Khi hàm giá trị chưa hội tụ dù mọi chuyển tiếp được lưu đều khớp với môi trường  

**Đáp án:** B. **Giải thích:** Độ chính xác nói về việc dự đoán của mô hình có khớp môi trường hay không. A nói về cách chọn hành động. C là tính chất của phần thưởng. D nói về tiến độ học giá trị, không phải lỗi của mô hình.

### Câu 2

Giả sử robot của công ty Sao Mai dùng Dyna-Q với ε nhỏ và đã thuộc một đường đi tốt. Sau đó một lối tắt mở ra ở chỗ trước đây là tường. Vì sao robot có thể rất lâu mới phát hiện?

A. Vì Dyna-Q ngừng cập nhật giá trị ngay khi tìm được một đường đi đến đích  
B. Vì mô hình tự xóa các chuyển tiếp cũ trước khi robot kịp dùng chúng để lập kế hoạch  
C. Vì chính sách và mô hình cũ không tạo lý do để thử lại phía tường  
D. Vì quy tắc Q-learning không cho phép giá trị của một trạng thái tăng lên sau khi đã ổn định  

**Đáp án:** C. **Giải thích:** Mô hình vẫn ghi đó là tường, nên robot chỉ đến đó nhờ các bước khám phá ngẫu nhiên. A sai vì Dyna-Q vẫn tiếp tục cập nhật. B sai vì mô hình chỉ ghi đè khi cặp được thử lại. D sai vì giá trị Q có thể tăng hoặc giảm.

### Câu 3

Những tình huống nào làm mô hình của tác nhân không chính xác? (chọn nhiều)

A. Tác nhân chưa thử một số hành động nên mô hình thiếu chuyển tiếp của chúng  
B. Tác nhân lập kế hoạch nhiều bước trên các chuyển tiếp vẫn còn đúng  
C. Môi trường thay đổi khiến một hành động dẫn đến trạng thái kế tiếp khác trước  
D. Tác nhân thỉnh thoảng chọn hành động ngẫu nhiên theo chính sách ε-greedy  

**Đáp án:** A, C. **Giải thích:** A là mô hình chưa hoàn chỉnh, C là mô hình lỗi thời. B chỉ dùng mô hình đúng để học. D là khám phá, giúp thu thêm dữ liệu chứ không làm mô hình sai.

### Câu 4

Đúng hay sai: Trong Dyna-Q+, giá trị τ của một cặp trạng thái và hành động được đặt lại về 0 mỗi khi cặp đó được lấy mẫu trong lúc lập kế hoạch.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** τ đo thời gian kể từ lần cuối cặp đó được thử trong môi trường thật. Mô phỏng không mang lại thông tin mới nên không đặt lại τ.

### Câu 5

Một cập nhật lập kế hoạch của Dyna-Q+ có Q(s, a) = 5, phần thưởng trong mô hình r = 2, giá trị Q lớn nhất ở trạng thái kế tiếp là 6, γ = 0,5, α = 0,5, κ = 0,5 và τ = 64. Phần thưởng thêm là κ nhân căn bậc hai của τ. Q(s, a) mới bằng bao nhiêu?

A. 5,0  
B. 9,0  
C. 21,0  
D. 7,0  

**Đáp án:** D. **Giải thích:** Phần thưởng thêm là 0,5 × 8 = 4, mục tiêu là 2 + 4 + 0,5 × 6 = 9, nên Q mới là 5 + 0,5 × (9 − 5) = 7. A là kết quả khi bỏ phần thưởng thêm. B là mục tiêu, chưa áp dụng α. C là kết quả khi dùng κ nhân τ.

### Câu 6

Tác nhân Dyna-Q mới quan sát được đúng một chuyển tiếp và thực hiện 20 bước lập kế hoạch. Điều gì xảy ra?

A. Cả 20 bước đều cập nhật cặp trạng thái và hành động đó  
B. Mô hình tự suy ra chuyển tiếp cho các hành động còn lại rồi chia đều 20 bước  
C. Lập kế hoạch bị bỏ qua cho đến khi mọi cặp trạng thái và hành động đã được thử  
D. Tác nhân thực hiện thêm 20 hành động trong môi trường để thu đủ dữ liệu  

**Đáp án:** A. **Giải thích:** Dyna-Q chỉ lấy mẫu từ các cặp đã gặp, mà hiện chỉ có một. B sai vì mô hình dạng bảng không tự suy đoán. C sai vì chỉ cần có chuyển tiếp là lập kế hoạch được. D sai vì lập kế hoạch không tương tác với môi trường.

### Câu 7

Giả sử công ty Bình Minh điều phối xe trong một nhà kho có lối đi thỉnh thoảng được sắp xếp lại. Nhóm kỹ thuật muốn chuyển từ Dyna-Q sang Dyna-Q+. Nhận định nào hợp lý nhất?

A. Nên đặt κ thật lớn, vì khám phá càng nhiều thì quãng đường của xe luôn càng ngắn  
B. Dyna-Q+ giúp phát hiện thay đổi, đổi lại tốn thêm bước để thử lại chỗ cũ  
C. Dyna-Q+ giúp xe biết trước lối nào sắp mở mà không cần đi thử trong kho  
D. Dyna-Q+ chỉ có ích khi lối đi bị chặn, còn lối mới mở thì không tác động gì  

**Đáp án:** B. **Giải thích:** Phần thưởng khám phá khiến xe quay lại chỗ lâu chưa thử, có lợi khi kho thay đổi nhưng có chi phí. A sai vì κ quá lớn làm xe mải khám phá. C sai vì thay đổi chỉ được biết qua trải nghiệm thật. D sai vì lợi ích rõ nhất là khi có lối mới.

### Câu 8

Câu tự luận ngắn: Vì sao tăng số bước lập kế hoạch có thể làm chính sách tệ hơn khi môi trường vừa thay đổi?

**Đáp án:** Lập kế hoạch cập nhật giá trị theo dự đoán của mô hình, nên khi mô hình đã lỗi thời, nhiều bước hơn sẽ củng cố và lan truyền thông tin sai mạnh hơn. Chỉ trải nghiệm thật mới sửa được các chuyển tiếp đó.

## 12. Tóm tắt kiến thức

- Mô hình không chính xác vì chưa hoàn chỉnh hoặc vì môi trường đã đổi.
- Dyna-Q chỉ lập kế hoạch trên các cặp đã gặp, nên ban đầu lặp lại ít chuyển tiếp, về sau cập nhật trải đều hơn.
- Lập kế hoạch với chuyển tiếp sai có thể làm hàm giá trị và chính sách xấu đi.
- Môi trường tốt lên khó phát hiện, vì chính sách hiện tại không có lý do thử lại.
- Dyna-Q+ cộng $\kappa\sqrt{\tau}$ vào phần thưởng khi lập kế hoạch để thúc đẩy thử lại.
- Phần thưởng khám phá là một đánh đổi: thích nghi tốt hơn, nhưng tốn thêm bước đi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu, phần xử lý mô hình không chính xác.
- Đọc thêm: Sutton và Barto, *Reinforcement Learning: An Introduction*, chương về lập kế hoạch và học với phương pháp dạng bảng; các khái niệm Dyna-Q+, blocking maze, shortcut maze.

## 14. Bài học tiếp theo

[Thực hành: Sarsa, Q-learning và Dyna-Q trên gridworld](./04-thuc-hanh-sarsa-q-learning-va-dyna-q-tren-gridworld.md). Bạn sẽ tự cài đặt và quan sát các thuật toán này hành xử khác nhau ra sao trên cùng một bài toán.
