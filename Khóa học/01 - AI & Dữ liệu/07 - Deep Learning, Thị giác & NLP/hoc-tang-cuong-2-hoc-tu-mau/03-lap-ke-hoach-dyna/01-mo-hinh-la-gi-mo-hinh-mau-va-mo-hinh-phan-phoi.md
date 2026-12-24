---
id: "rl2--11"
title: "Mô hình là gì: mô hình mẫu và mô hình phân phối"
description: "Sau bài này bạn phân biệt được mô hình mẫu với mô hình phân phối và giải thích được cách dùng mô hình để lập kế hoạch."
order: 1
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "monte-carlo", "model-based", "planning", "dyna-q"]
objectives:
  - "So sánh phương pháp model-based với model-free qua yêu cầu về mô hình, nguồn kinh nghiệm và cách cập nhật"
  - "Phân biệt mô hình mẫu với mô hình phân phối bằng ví dụ tung đồng xu và gieo xúc xắc"
  - "Vận dụng mô hình để thực hiện một bước lập kế hoạch bằng Q-learning"
  - "Giải thích vai trò của kinh nghiệm thực trong Dyna-Q và hậu quả khi mô hình sai"
prerequisites:
  - "Bài trước: Ôn tập: Học sai khác thời gian"
assessment: true
---

# Mô hình là gì: mô hình mẫu và mô hình phân phối

> [!SUMMARY] Tóm tắt nhanh
> Mô hình là thứ giúp tác nhân đoán môi trường sẽ phản ứng ra sao trước khi hành động thật. Nhờ đó tác nhân có thể luyện trên kinh nghiệm mô phỏng và cần ít tương tác thật hơn.

## 1. Tổng quan

Monte Carlo và TD học từ những gì thực sự xảy ra khi tác nhân tương tác với môi trường. Quy hoạch động thì tính toán trên hiểu biết đầy đủ về môi trường mà không cần thử. Khi mỗi lần thử thật đều tốn kém, ta muốn kết hợp hai hướng: học từ trải nghiệm thật, đồng thời "tưởng tượng" thêm trải nghiệm. Bài này mở đầu phần lập kế hoạch bằng câu hỏi nền tảng: mô hình là gì, có những loại nào và dùng ra sao.

## 2. Mục tiêu học tập

- [ ] So sánh phương pháp model-based với model-free qua yêu cầu về mô hình, nguồn kinh nghiệm và cách cập nhật.
- [ ] Phân biệt mô hình mẫu với mô hình phân phối bằng ví dụ tung đồng xu và gieo xúc xắc.
- [ ] Vận dụng mô hình để thực hiện một bước lập kế hoạch bằng Q-learning.
- [ ] Giải thích vai trò của kinh nghiệm thực trong Dyna-Q và hậu quả khi mô hình sai.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Học sai khác thời gian](../02-temporal-difference/05-on-tap-hoc-sai-khac-thoi-gian.md). Hai khái niệm cần nhớ:

- **Cập nhật Q-learning:** $Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma \max_a Q(S',a) - Q(S,A)]$.
- **Chính sách ε-greedy:** phần lớn thời gian chọn hành động có $Q$ cao nhất, với xác suất $\varepsilon$ thì chọn ngẫu nhiên.

## 4. Thử đoán trước

1. Bạn muốn biết tổng điểm khi gieo 12 con xúc xắc. Viết chương trình "gieo thử" và lập bảng xác suất của mọi kết quả, cách nào dễ hơn?
2. Một người chơi cờ nghĩ trước vài nước trong đầu. Việc đó có làm bàn cờ thật thay đổi không, và nó giúp gì?
3. Nếu hiểu biết trong đầu bạn về môi trường bị sai, kế hoạch dựng trên đó sẽ ra sao?

## 5. Kiến thức cốt lõi

### 5.1. Model-based và model-free

Khi ra quyết định, có lúc ta phản ứng ngay theo thói quen, không cần nghĩ nhiều. Có lúc ta tưởng tượng nhiều kịch bản dựa trên hiểu biết về thế giới, rồi dùng kết quả đó để chọn hành động. Hai kiểu này tương ứng với hai nhóm phương pháp.

**Model-based** (dựa trên mô hình) cần có mô hình của môi trường và dựa chủ yếu vào **planning** (lập kế hoạch). Ví dụ là **dynamic programming** (quy hoạch động), dùng mô hình đầy đủ để tính hành động tối ưu, và **heuristic search** (tìm kiếm heuristic), nhìn trước các diễn biến theo mô hình để chọn hành động.

**Model-free** (không dùng mô hình) dựa chủ yếu vào **learning** (học từ kinh nghiệm), không cần đoán trước trạng thái nào sẽ đến. Đây là các phương pháp dựa trên mẫu như Monte Carlo, vốn đợi hết episode rồi tính theo kết quả thực, và TD, vốn cập nhật sau từng bước.

| Tiêu chí | Model-based | Model-free |
|---|---|---|
| Mô hình môi trường | Bắt buộc có (cho trước hoặc học được) | Không cần |
| Cơ chế chính | Lập kế hoạch | Học từ kinh nghiệm thực |
| Nhìn về tương lai | Dự đoán các bước sắp tới bằng mô hình | Chờ xem điều gì thực sự xảy ra |
| Ví dụ | Quy hoạch động, tìm kiếm heuristic | Monte Carlo, TD |

Hai nhóm vẫn chung một cái lõi:

- Đều dùng hàm giá trị để cải thiện chính sách.
- Đều xét điều xảy ra tiếp theo (trạng thái kế, dù là đoán ra hay quan sát được).
- Đều tính **backed-up value** (giá trị sao lưu) từ phần thưởng và giá trị của các trạng thái kế tiếp.
- Đều dùng giá trị đó làm mục tiêu để cập nhật hàm giá trị xấp xỉ.

### 5.2. Mô hình môi trường

**Model** (mô hình) của môi trường là bất cứ thứ gì giúp tác nhân dự đoán môi trường sẽ phản ứng thế nào trước hành động của mình. Nói cách khác, mô hình lưu trữ kiến thức về **dynamics** (động lực) của hệ thống.

Đầu vào là trạng thái $s$ và hành động $a$. Đầu ra là dự đoán về trạng thái kế tiếp $s'$ và phần thưởng $r$ đi kèm. Nhờ đó tác nhân biết trước hậu quả có thể có mà không phải thực hiện hành động.

Môi trường thường **stochastic** (ngẫu nhiên): cùng một $(s,a)$ có thể dẫn tới nhiều cặp trạng thái và phần thưởng, mỗi cặp có một xác suất. Một **stochastic model** (mô hình ngẫu nhiên) phản ánh đúng điều này.

### 5.3. Mô hình mẫu và mô hình phân phối

Có hai cách mô hình trả lời câu hỏi "chuyện gì sẽ xảy ra":

- **Sample model** (mô hình mẫu, hay mô hình lấy mẫu) trả về **một** kết quả cụ thể, được rút ngẫu nhiên theo đúng xác suất nền.
- **Distribution model** (mô hình phân phối) trả về **tất cả** kết quả có thể kèm xác suất, tức $p(s', r \mid s, a)$.

Với đồng xu cân đối, mô hình mẫu sinh ra một chuỗi ngẫu nhiên, chẳng hạn sấp, ngửa, ngửa, sấp. Mô hình phân phối cho biết thẳng: mặt ngửa 50%, mặt sấp 50%.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu xếp "mô hình ngẫu nhiên" ngang hàng với mô hình phân phối và mô hình mẫu. Thật ra "ngẫu nhiên" là tính chất của môi trường được mô hình hóa. "Phân phối" và "mẫu" là hai cách biểu diễn, và cả hai đều dùng được cho môi trường ngẫu nhiên.

### 5.4. Mô hình cung cấp trải nghiệm mô phỏng

Công dụng chính của mô hình là tạo **simulated experience** (trải nghiệm mô phỏng).

| Điểm xuất phát | Mô hình mẫu tạo ra | Mô hình phân phối tạo ra |
|---|---|---|
| Một trạng thái và một hành động | Một chuyển tiếp có thể xảy ra | Mọi chuyển tiếp, có trọng số theo xác suất |
| Một trạng thái và một chính sách | Một episode cụ thể | Mọi episode có thể, kèm xác suất của từng episode |

### 5.5. Lập kế hoạch

**Planning** (lập kế hoạch) là quá trình dùng mô hình để tạo ra hoặc cải thiện chính sách.

```mermaid
flowchart LR
    M["Mô hình"] --> P["Lập kế hoạch"] --> C["Chính sách"]
```

Có các hướng sau:

- **State-space planning** (lập kế hoạch trong không gian trạng thái): tìm chính sách hoặc đường đi tối ưu qua các trạng thái. Hành động chuyển trạng thái này sang trạng thái khác, và hàm giá trị được tính trên trạng thái.
- **Plan-space planning** (lập kế hoạch trong không gian kế hoạch): mỗi phép biến đổi sửa một kế hoạch thành kế hoạch khác.
- **Partial-order planning** (lập kế hoạch thứ tự một phần): chưa cần chốt thứ tự của mọi bước. Cách này phổ biến trong trí tuệ nhân tạo nhưng khó áp dụng cho bài toán quyết định tuần tự ngẫu nhiên.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu liệt kê ba hướng ngang hàng. Theo cách phân loại của Sutton và Barto, partial-order planning là một dạng của plan-space planning.

Khóa học đi theo state-space planning. Mọi phương pháp thuộc nhóm này có chung cấu trúc, giống cấu trúc của các phương pháp học:

```mermaid
flowchart LR
    A["Mô hình"] --> B["Trải nghiệm mô phỏng"]
    B --> C["Cập nhật sao lưu"]
    C --> D["Hàm giá trị"]
    D --> E["Chính sách"]
```

Câu "có chung cấu trúc" khẳng định hai điều. Một là các phương pháp này đều tính hàm giá trị như bước trung gian để cải thiện chính sách. Hai là hàm giá trị được tính bằng các phép cập nhật, hay sao lưu, trên trải nghiệm mô phỏng.

Quy hoạch động khớp với khuôn này: nó quét qua không gian trạng thái, ở mỗi trạng thái sinh ra phân phối các chuyển tiếp có thể, rồi dùng phân phối đó tính giá trị sao lưu và cập nhật giá trị của trạng thái.

## 6. Giải thích chi tiết

### Chọn loại mô hình nào

Xét 12 con xúc xắc. Mô hình mẫu chỉ cần sinh 12 số ngẫu nhiên từ 1 đến 6. Nó không phải tính xác suất đồng thời của cả bộ. Mô hình phân phối phải xét mọi bộ kết quả và gán xác suất cho từng bộ:

| Số con xúc xắc | 1 | 2 | 3 | 4 | 12 |
|---|---|---|---|---|---|
| Số bộ kết quả có thứ tự | 6 | 36 | 216 | 1.296 | hơn 2 tỷ |

Đoạn mã dưới đây cho thấy sự khác nhau:

```python
import random
from itertools import product

def sample_model(n_dice):
    return sum(random.randint(1, 6) for _ in range(n_dice))

def distribution_model(n_dice):
    probs = {}
    p = (1 / 6) ** n_dice
    for faces in product(range(1, 7), repeat=n_dice):
        total = sum(faces)
        probs[total] = probs.get(total, 0.0) + p
    return probs

print(sample_model(12))
print(distribution_model(2)[7])
```

Hàm phân phối viết theo kiểu liệt kê này chạy tốt với 2 con, nhưng số vòng lặp tăng theo $6^n$. Với tổng xúc xắc vẫn có cách tính gọn hơn, còn trong môi trường phức tạp, việc viết ra đúng mọi xác suất thường rất khó.

| Tiêu chí | Mô hình mẫu | Mô hình phân phối |
|---|---|---|
| Tính toán và bộ nhớ | Thường ít hơn | Thường nhiều hơn |
| Độ khó xây dựng | Dễ hơn | Khó xác định chính xác |
| Giá trị kỳ vọng | Ước lượng bằng trung bình nhiều mẫu | Tính đúng bằng tổng có trọng số |
| Rủi ro, xác suất biến cố | Chỉ ước lượng được | Tính trực tiếp, linh hoạt |

"Đúng" ở đây là đúng theo mô hình. Nếu các xác suất trong mô hình sai, kết quả vẫn sai.

### Lập kế hoạch và học tập

Cả hai đều ước lượng hàm giá trị bằng cập nhật sao lưu. Khác biệt nằm ở nguồn dữ liệu: lập kế hoạch dùng trải nghiệm mô phỏng do mô hình tạo ra, còn học tập dùng trải nghiệm thực do môi trường tạo ra.

Vì các phương pháp học chỉ cần trải nghiệm làm đầu vào, trong nhiều trường hợp ta lấy luôn một thuật toán học làm bước cập nhật cốt lõi của lập kế hoạch. **Random-sample one-step tabular Q-planning** (lập kế hoạch một bước, lấy mẫu ngẫu nhiên, bằng Q-learning dạng bảng) làm đúng như vậy. Lặp các bước sau:

1. Chọn ngẫu nhiên một trạng thái $S \in \mathcal{S}$ và một hành động $A \in \mathcal{A}(S)$.
2. Gửi $S, A$ cho mô hình mẫu, nhận phần thưởng $R$ và trạng thái kế tiếp $S'$.
3. Cập nhật $Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma \max_a Q(S',a) - Q(S,A)]$.

Làm từng bước nhỏ có lợi: có thể ngắt hoặc chuyển hướng lập kế hoạch bất cứ lúc nào mà không phí nhiều tính toán. Điều này quan trọng với bài toán lớn, không giải chính xác được.

> [!TIP] Mẹo
> Để nhận ra một cập nhật là học hay lập kế hoạch, hãy hỏi: bộ $(S, A, R, S')$ này đến từ đâu? Từ môi trường là học, từ mô hình là lập kế hoạch.

### Khi vừa tương tác vừa lập kế hoạch

Nếu tác nhân lập kế hoạch trực tuyến, nhiều vấn đề xuất hiện. Thông tin mới có thể làm mô hình thay đổi, và kéo theo kế hoạch. Việc lập kế hoạch nên được tập trung vào trạng thái hoặc quyết định hiện tại, hoặc những gì sắp đến. Ra quyết định và học mô hình đều tốn tính toán, nên phải chia sẻ tài nguyên.

**Dyna-Q** là một kiến trúc đơn giản gộp các chức năng chính của tác nhân lập kế hoạch trực tuyến: lập kế hoạch, hành động, học mô hình và học trực tiếp. Mỗi chức năng ở dạng rất đơn giản, gần như tầm thường. Về khái niệm, chúng diễn ra liên tục và đồng thời.

Kinh nghiệm thực có hai vai trò:

- **Model learning** (học mô hình): làm mô hình khớp hơn với môi trường thật.
- **Direct reinforcement learning** (học tăng cường trực tiếp): cải thiện hàm giá trị và chính sách ngay từ kinh nghiệm.

```mermaid
flowchart TD
    V["Giá trị và chính sách"] -->|"Hành động"| E["Kinh nghiệm thực"]
    E -->|"Học trực tiếp"| V
    E -->|"Học mô hình"| M["Mô hình"]
    M -->|"Lập kế hoạch"| V
```

Trong vòng học trực tiếp, tác nhân hành động, thu kinh nghiệm, cập nhật giá trị, rồi dùng giá trị mới để cải thiện chính sách. Đường đi qua mô hình gọi là học gián tiếp. Một mô hình đủ chính xác giúp đường này hiệu quả, vì nó giả lập được tương tác.

| Cách học | Lợi thế | Đánh đổi |
|---|---|---|
| Gián tiếp, qua mô hình | Tận dụng tốt lượng kinh nghiệm ít, đạt chính sách tốt với ít tương tác | Phức tạp hơn, chịu ảnh hưởng của mô hình sai |
| Trực tiếp | Đơn giản hơn, không bị thiên kiến từ thiết kế mô hình | Thường cần nhiều tương tác hơn |

Thuật toán Dyna-Q dạng bảng, giả định môi trường **deterministic** (tất định), bắt đầu bằng việc khởi tạo $Q(s,a)$ và $Model(s,a)$ cho mọi $s$, $a$, rồi lặp mãi:

1. $S \leftarrow$ trạng thái hiện tại (không phải trạng thái kết thúc).
2. $A \leftarrow \varepsilon\text{-greedy}(S, Q)$.
3. Thực hiện $A$, quan sát $R$ và $S'$.
4. Học trực tiếp: $Q(S,A) \leftarrow Q(S,A) + \alpha\,[R + \gamma \max_a Q(S',a) - Q(S,A)]$.
5. Học mô hình: $Model(S,A) \leftarrow R, S'$.
6. Lập kế hoạch, lặp $n$ lần: chọn ngẫu nhiên một trạng thái $S$ đã từng quan sát; chọn ngẫu nhiên một hành động $A$ đã từng làm tại $S$; lấy $R, S' \leftarrow Model(S,A)$; cập nhật $Q(S,A)$ bằng công thức ở bước 4.

Bước 6 dùng biến tạm, không làm đổi vị trí thật của tác nhân trong môi trường.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Mã giả Dyna-Q trong tài liệu thiếu hệ số chiết khấu $\gamma$ trước $\max_a Q(S',a)$. Công thức ở trên là dạng tổng quát; bỏ $\gamma$ chỉ tương đương khi $\gamma = 1$.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu ghi mô phỏng trải nghiệm giúp "cải thiện hiệu suất của mô hình mẫu". Trải nghiệm mô phỏng cải thiện hàm giá trị và chính sách của tác nhân, qua đó giảm số tương tác thật. Mô hình chỉ được cải thiện bằng kinh nghiệm thực.

### Mô hình có thể sai

Mô hình không phải lúc nào cũng đúng. Ba lý do thường gặp:

- Môi trường ngẫu nhiên mà mới quan sát được ít mẫu.
- Mô hình học bằng **function approximation** (xấp xỉ hàm) và tổng quát hóa chưa tốt.
- Môi trường đã thay đổi, còn hành vi mới chưa được quan sát.

Khi mô hình sai, lập kế hoạch dễ cho ra chính sách không tối ưu. Đôi khi chính điều đó giúp phát hiện lỗi. Nếu mô hình **lạc quan**, tức đoán phần thưởng cao hơn hoặc chuyển tiếp tốt hơn thực tế, tác nhân sẽ đi thử, thấy kết quả không như hứa hẹn và sửa mô hình.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu ghi mô hình không chính xác khiến "khó có khả năng tính toán một chính sách không tối ưu". Ý đúng là ngược lại: mô hình sai **dễ** khiến lập kế hoạch tính ra chính sách không tối ưu.

> [!WARNING] Cảnh báo
> Lỗi theo hướng bi quan khó tự lộ ra hơn. Nếu mô hình bảo một con đường rất tệ trong khi nó đã trở nên tốt, tác nhân có thể ít khi đi thử và không biết mình sai.

## 7. Ví dụ minh họa

Ví dụ minh họa: một robot ở trạng thái $s$ chọn hành động "đi tắt". Lấy $\gamma = 0{,}9$. Mô hình cho biết:

| Kết quả | Xác suất | Phần thưởng | $\max_a Q(s',a)$ | Mục tiêu cập nhật |
|---|---|---|---|---|
| Đến hành lang | 0,7 | 1 | 5 | 5,5 |
| Kẹt ở bậc thềm | 0,3 | −2 | 0 | −2 |

**Bước 1: tính mục tiêu của từng kết quả.** Công thức là $r + \gamma \max_a Q(s',a)$. Hành lang: $1 + 0{,}9 \times 5 = 5{,}5$. Bậc thềm: $-2 + 0 = -2$.

**Bước 2: dùng mô hình phân phối.** Vì biết mọi xác suất, ta lấy kỳ vọng ngay (tính tay): $0{,}7 \times 5{,}5 + 0{,}3 \times (-2) = 3{,}25$. Ta cũng biết rủi ro bị kẹt là 30%.

**Bước 3: dùng mô hình mẫu.** Mỗi lần hỏi chỉ được một kết quả. Giả sử năm lần lấy mẫu cho: hành lang, bậc thềm, hành lang, bậc thềm, hành lang. Trung bình mục tiêu là $(3 \times 5{,}5 + 2 \times (-2)) / 5 = 2{,}5$. Số này lệch khỏi 3,25 vì ít mẫu nên bậc thềm xuất hiện với tỷ lệ 40% thay vì 30%.

**Bước 4: cập nhật dần.** Với $\alpha = 0{,}5$ và $Q = 0$ ban đầu, mẫu đầu cho $Q = 0 + 0{,}5 \times (5{,}5 - 0) = 2{,}75$. Mẫu thứ hai cho $Q = 2{,}75 + 0{,}5 \times (-2 - 2{,}75) = 0{,}375$. Giá trị dao động mạnh vì bước học lớn. Muốn ước lượng ổn định quanh kỳ vọng, cần nhiều mẫu và giảm dần $\alpha$.

## 8. Thực hành

Một hành động dẫn đến trạng thái kết thúc với ba khả năng: phần thưởng 4 (xác suất 0,5), phần thưởng 0 (xác suất 0,3), phần thưởng −5 (xác suất 0,2).

- [ ] Tính phần thưởng kỳ vọng và xác suất bị phạt bằng mô hình phân phối.
- [ ] Bốn mẫu thu được là 4, 4, 0, −5. Ước lượng lại hai đại lượng trên.
- [ ] Viết hàm Python làm mô hình mẫu cho hành động này.
- [ ] Ở một cặp $(S,A)$ khác, $Q(S,A) = 2$, $R = 1$, $\max_a Q(S',a) = 3$, $\alpha = 0{,}1$, $\gamma = 0{,}9$. Thực hiện một bước Q-planning.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Kỳ vọng: $0{,}5 \times 4 + 0{,}3 \times 0 + 0{,}2 \times (-5) = 1$. Xác suất bị phạt là 0,2.

Từ bốn mẫu: trung bình là $(4 + 4 + 0 - 5)/4 = 0{,}75$, tần suất bị phạt là $1/4 = 0{,}25$. Đây chỉ là ước lượng, lấy bộ mẫu khác sẽ ra số khác.

Mô hình mẫu:

```python
import random

def sample_reward():
    rewards = [4, 0, -5]
    probs = [0.5, 0.3, 0.2]
    return random.choices(rewards, weights=probs, k=1)[0]

print(sample_reward())
```

Q-planning: mục tiêu là $1 + 0{,}9 \times 3 = 3{,}7$, nên $Q(S,A) = 2 + 0{,}1 \times (3{,}7 - 2) = 2{,}17$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mô hình mẫu với dữ liệu đã thu thập** — mô hình mẫu là bộ sinh, có thể được hỏi nhiều lần. Một tập chuyển tiếp chỉ là các kết quả đã xảy ra, dù ta có thể dùng nó để dựng mô hình.
- **Nhầm mô hình mẫu với mô hình tất định** — mô hình mẫu có thể trả kết quả khác nhau cho cùng $(s,a)$. Mô hình tất định luôn trả một kết quả.
- **Nhầm lập kế hoạch với học trực tiếp** — công thức cập nhật có thể giống hệt nhau. Hãy xét trải nghiệm đến từ mô hình hay từ môi trường.
- **Nhầm nhiều bước mô phỏng với mô hình đúng hơn** — lập kế hoạch nhiều hơn chỉ khai thác kỹ mô hình đang có. Muốn mô hình đúng hơn phải có kinh nghiệm thực.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân câu trả lời cho các gợi ý sau:

1. Mô hình của môi trường là gì, nhận đầu vào nào và trả ra gì?
2. Khi nào bạn chọn mô hình mẫu thay vì mô hình phân phối? Cho một ví dụ của riêng bạn.
3. Lập kế hoạch và học tập giống, khác nhau ở đâu?
4. Vì sao mô hình lạc quan sai thường dễ bị phát hiện hơn mô hình bi quan sai?

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào phân biệt phương pháp model-based với phương pháp model-free?

A. Model-based dùng hàm giá trị, còn model-free không dùng hàm giá trị nào  
B. Model-based dùng mô hình môi trường để dự đoán và lập kế hoạch  
C. Model-based đợi hết episode mới cập nhật, còn model-free cập nhật từng bước  
D. Model-based học từ trải nghiệm thực, còn model-free học từ trải nghiệm mô phỏng  

**Đáp án:** B. **Giải thích:** B nêu đúng khác biệt cốt lõi. A sai vì cả hai đều có thể dùng hàm giá trị. C sai vì thời điểm cập nhật không quyết định việc có mô hình hay không. D gán ngược vai trò: trải nghiệm mô phỏng đến từ mô hình.

### Câu 2

Giả sử một chương trình được hỏi về kết quả tung một đồng xu cân đối và mỗi lần chỉ trả về "sấp" hoặc "ngửa", chọn ngẫu nhiên với xác suất bằng nhau. Chương trình này là gì?

A. Mô hình phân phối, vì xác suất hai mặt đã được cài sẵn bên trong chương trình  
B. Mô hình tất định, vì mỗi lần được hỏi chương trình chỉ đưa ra đúng một kết quả  
C. Mô hình mẫu, vì nó sinh một kết quả theo xác suất nền  
D. Phương pháp model-free, vì nó không đưa ra bảng xác suất cho người dùng xem  

**Đáp án:** C. **Giải thích:** mô hình mẫu trả về từng kết quả được rút theo xác suất. A sai vì mô hình phân phối phải cung cấp mọi kết quả kèm xác suất. B sai vì kết quả thay đổi giữa các lần hỏi. D sai vì chương trình đang mô hình hóa môi trường.

### Câu 3

Những nhận định nào đúng khi so sánh mô hình mẫu và mô hình phân phối? (chọn nhiều)

A. Mô hình phân phối cho phép tính kỳ vọng bằng tổng có trọng số xác suất  
B. Mô hình mẫu luôn cho giá trị kỳ vọng chính xác chỉ sau một lần lấy mẫu  
C. Mô hình mẫu thường cần ít bộ nhớ hơn khi số kết quả có thể rất lớn  
D. Mô hình phân phối thường dễ xây dựng hơn khi môi trường rất phức tạp  

**Đáp án:** A, C. **Giải thích:** mô hình phân phối giữ đủ xác suất nên tính được kỳ vọng, còn mô hình mẫu chỉ cần cách sinh ra kết quả. B sai vì một mẫu chỉ là một kết quả ngẫu nhiên. D sai vì xác định đủ và đúng mọi xác suất thường khó hơn.

### Câu 4

Đúng hay sai: Mô hình mà tác nhân học được từ tương tác luôn phản ánh chính xác môi trường hiện tại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** mô hình có thể sai do quan sát quá ít mẫu, do xấp xỉ hàm tổng quát hóa không hoàn hảo, hoặc do môi trường đã thay đổi mà tác nhân chưa quan sát được.

### Câu 5

Phát biểu "mọi phương pháp lập kế hoạch trong không gian trạng thái có chung một cấu trúc, giống các phương pháp học" nói lên điều gì?

A. Chúng đều tìm kiếm trực tiếp trong tập các kế hoạch và không cần hàm giá trị  
B. Chúng đều phải quét toàn bộ không gian trạng thái trước mỗi lần cập nhật  
C. Chúng đều cần mô hình phân phối đầy đủ thì mới thực hiện được cập nhật  
D. Chúng đều tính hàm giá trị bằng sao lưu để cải thiện chính sách  

**Đáp án:** D. **Giải thích:** hàm giá trị là bước trung gian, được cập nhật bằng sao lưu trên trải nghiệm mô phỏng. A mô tả hướng lập kế hoạch trong không gian kế hoạch. B chỉ đúng với một số cách làm như quét của quy hoạch động. C sai vì mô hình mẫu cũng dùng được.

### Câu 6

Trong Dyna-Q, kinh nghiệm thực được sử dụng như thế nào?

A. Vừa cải thiện mô hình, vừa cập nhật trực tiếp giá trị và chính sách  
B. Chỉ dùng để xây mô hình, còn giá trị được cập nhật hoàn toàn bằng mô phỏng  
C. Chỉ dùng để cập nhật giá trị, còn mô hình phải được cho sẵn từ trước  
D. Chỉ dùng để khởi tạo bảng giá trị ở đầu quá trình rồi không dùng lại  

**Đáp án:** A. **Giải thích:** đó là hai vai trò học mô hình và học trực tiếp. B bỏ mất học trực tiếp. C sai vì Dyna-Q học mô hình từ kinh nghiệm. D sai vì tác nhân liên tục thu thập và dùng kinh nghiệm mới.

### Câu 7

Một bước lập kế hoạch có $Q(S,A) = 1$, mô hình trả về $R = 2$ và $S'$ với $\max_a Q(S',a) = 4$. Lấy $\alpha = 0{,}5$ và $\gamma = 0{,}9$. Giá trị mới của $Q(S,A)$ là bao nhiêu?

A. 5,6  
B. 3,5  
C. 3,3  
D. 2,8  

**Đáp án:** C. **Giải thích:** mục tiêu là $2 + 0{,}9 \times 4 = 5{,}6$, nên giá trị mới là $1 + 0{,}5 \times (5{,}6 - 1) = 3{,}3$. A là mục tiêu chứ chưa phải giá trị sau cập nhật. B là kết quả khi bỏ quên $\gamma$. D là kết quả khi lấy một nửa mục tiêu mà không tính giá trị cũ.

### Câu 8

Câu hỏi tự luận: vì sao việc lập kế hoạch ra một chính sách không tối ưu đôi khi lại giúp phát hiện lỗi của mô hình?

**Đáp án:** Khi mô hình lạc quan, chính sách lập ra sẽ dẫn tác nhân đến nơi được hứa hẹn là tốt, và kinh nghiệm thực tại đó cho thấy phần thưởng hoặc chuyển tiếp kém hơn dự đoán. Tác nhân dùng kinh nghiệm này để sửa mô hình; ngược lại, lỗi bi quan có thể không lộ ra vì tác nhân tránh nơi đó.

## 12. Tóm tắt kiến thức

- Mô hình lưu kiến thức về động lực môi trường: từ trạng thái và hành động, nó dự đoán trạng thái kế tiếp và phần thưởng.
- Mô hình mẫu trả một kết quả theo xác suất; mô hình phân phối trả mọi kết quả kèm xác suất.
- Mô hình mẫu thường gọn hơn; mô hình phân phối nhiều thông tin hơn nhưng khó xây chính xác.
- Lập kế hoạch và học tập đều cập nhật hàm giá trị bằng sao lưu, khác ở trải nghiệm mô phỏng hay thực.
- Dyna-Q kết hợp hành động, học trực tiếp, học mô hình và lập kế hoạch.
- Mô hình có thể sai, khiến chính sách lập ra không tối ưu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 2: Học từ mẫu.
- Nên tự đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, phần Planning and Learning with Tabular Methods; các khái niệm Dyna architecture, sample backup và expected update.

## 14. Bài học tiếp theo

Tiếp tục với [Lập kế hoạch và kiến trúc Dyna](./02-lap-ke-hoach-va-kien-truc-dyna.md) để thấy các bước lập kế hoạch xen kẽ với tương tác thật giúp tác nhân học nhanh hơn như thế nào.
