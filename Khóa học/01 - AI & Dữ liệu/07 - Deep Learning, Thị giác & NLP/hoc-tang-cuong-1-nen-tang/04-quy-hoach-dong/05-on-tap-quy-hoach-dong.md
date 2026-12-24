---
id: "rl1--17"
title: "Ôn tập: Quy hoạch động"
description: "Hệ thống lại đánh giá chính sách, lặp chính sách, lặp giá trị và lặp chính sách tổng quát, rồi tự kiểm tra bằng bộ câu hỏi có giải thích."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "dynamic-programming", "policy-iteration", "value-iteration", "on-tap"]
objectives:
  - "Phân biệt bài toán dự đoán và điều khiển, nêu được thuật toán quy hoạch động dùng cho từng bài toán"
  - "So sánh lặp chính sách, lặp giá trị, lặp chính sách tổng quát và quy hoạch động không đồng bộ"
  - "Vận dụng cập nhật Bellman để tính tay giá trị trạng thái và giá trị hành động trên MDP nhỏ"
  - "Giải thích vì sao cải thiện chính sách tham lam không làm chính sách kém đi"
prerequisites:
  - "Bài trước: Thực hành: bandit và quy hoạch động bằng Python"
assessment: true
---

# Ôn tập: Quy hoạch động

> [!SUMMARY] Tóm tắt nhanh
> Quy hoạch động dùng mô hình của MDP và phương trình Bellman để đánh giá rồi cải thiện chính sách. Đây là khung tư duy cho phần lớn thuật toán học tăng cường về sau.

## 1. Tổng quan

Module này giải quyết hai việc khi bạn đã có **model** (mô hình) của môi trường, tức là biết xác suất $p(s', r \mid s, a)$:

- Đánh giá một chính sách: chính sách này tốt đến mức nào ở từng trạng thái?
- Điều khiển: tìm chính sách tốt nhất.

Công cụ là **Dynamic Programming** (DP, quy hoạch động): biến phương trình Bellman thành phép cập nhật lặp. Bài ôn này gom thuật ngữ, chỉ ra các chỗ dễ nhầm, giải mẫu vài câu khó và cho bạn một đề tự kiểm tra.

## 2. Mục tiêu học tập

- [ ] Phân biệt được dự đoán và điều khiển, chọn đúng thuật toán cho từng việc.
- [ ] So sánh được lặp chính sách, lặp giá trị và lặp chính sách tổng quát.
- [ ] Tính tay được một vài lượt cập nhật Bellman trên MDP nhỏ.
- [ ] Giải thích được định lý cải thiện chính sách và giới hạn của quy hoạch động.

## 3. Kiến thức cần chuẩn bị

Bạn nên nắm MDP, lợi tức có chiết khấu, hàm $v_\pi$, $q_\pi$ và phương trình Bellman. Nếu phần nào còn mờ, hãy xem lại:

- [Đánh giá chính sách (dự đoán)](./01-danh-gia-chinh-sach-du-doan.md)
- [Lặp chính sách (điều khiển)](./02-lap-chinh-sach-dieu-khien.md)
- [Lặp giá trị và lặp chính sách tổng quát](./03-lap-gia-tri-va-lap-chinh-sach-tong-quat.md)
- Bài ngay trước: [Thực hành: bandit và quy hoạch động bằng Python](./04-thuc-hanh-bandit-va-quy-hoach-dong-bang-python.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart TD
    M["Mô hình MDP"] --> B["Phương trình Bellman"]
    B --> E["Đánh giá chính sách"]
    E --> I["Cải thiện tham lam"]
    I --> E
    E --> PI["Lặp chính sách"]
    I --> PI
    B --> VI["Lặp giá trị"]
    PI --> G["Lặp chính sách tổng quát"]
    VI --> G
    G --> A["DP không đồng bộ"]
```

Mô hình MDP cho phép viết ra phương trình Bellman và tính kỳ vọng mà không cần tương tác thử. Đánh giá và cải thiện thay phiên nhau, tạo thành lặp chính sách. Lặp giá trị gộp hai việc vào một phép cập nhật có toán tử max. Cả hai đều là trường hợp của lặp chính sách tổng quát. Cập nhật không đồng bộ thay đổi thứ tự và tần suất cập nhật các trạng thái.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Policy evaluation / prediction** (đánh giá chính sách, dự đoán) | Tính $v_\pi$ cho một chính sách $\pi$ cho trước. Là bước cần thiết đầu tiên. | Robot đi ngẫu nhiên thì mỗi ô đáng giá bao nhiêu? |
| **Control** (điều khiển) | Tìm chính sách tối đa hóa hàm giá trị, tức đạt nhiều phần thưởng nhất. Là mục tiêu cuối cùng. | Tìm cách đi ra khỏi lưới nhanh nhất. |
| **State-value function** (hàm giá trị trạng thái) | $v_\pi(s) = \mathbb{E}_\pi[G_t \mid S_t = s]$, với $G_t = \sum_{k=0}^{\infty} \gamma^k R_{t+k+1}$. | Mỗi bước phạt 1, còn 3 bước đến đích, $\gamma = 1$ thì giá trị là $-3$. |
| **Iterative policy evaluation** (đánh giá chính sách lặp) | Quét các trạng thái, cập nhật theo phương trình Bellman đến khi thay đổi lớn nhất nhỏ hơn ngưỡng $\theta > 0$. | Khởi tạo $V = 0$, quét nhiều lượt. |
| **Greedy policy** (chính sách tham lam) | $\pi'(s) = \arg\max_a q_\pi(s,a)$. | Hai hành động có giá trị 2 và 5 thì chọn hành động giá trị 5. |
| **Policy improvement theorem** (định lý cải thiện chính sách) | Nếu $q_\pi(s, \pi'(s)) \ge v_\pi(s)$ với mọi $s$ thì $v_{\pi'}(s) \ge v_\pi(s)$ với mọi $s$. | Chính sách tham lam theo $v_\pi$ thỏa điều kiện này. |
| **Policy iteration** (lặp chính sách) | Xen kẽ đánh giá và cải thiện đến khi chính sách ổn định. | $\pi_0 \to v_{\pi_0} \to \pi_1 \to \dots \to \pi_* \to v_*$ |
| **Value iteration** (lặp giá trị) | Cập nhật thẳng bằng max theo hành động, cuối cùng rút ra chính sách tham lam. | $V(s)$ nhận giá trị của hành động tốt nhất. |
| **Generalized policy iteration**, GPI (lặp chính sách tổng quát) | Ý tưởng chung: đánh giá và cải thiện xen kẽ ở mức độ tùy chọn, không cần đánh giá xong hẳn. | Quét đánh giá 1 lượt rồi cải thiện ngay. |
| **Synchronous DP** (DP đồng bộ) | Quét có hệ thống toàn bộ không gian trạng thái trong mỗi lần lặp. | Mỗi lượt cập nhật đủ mọi ô. |
| **Asynchronous DP** (DP không đồng bộ) | Cập nhật theo thứ tự linh hoạt, có trạng thái được cập nhật nhiều hơn. | Ưu tiên các ô quanh vị trí tác nhân hay đi qua. |
| **Planning** (lập kế hoạch) | Dùng mô hình để tính hàm giá trị và cải thiện chính sách. | Tính đường đi trên bản đồ trước khi xuất phát. |
| **Curse of dimensionality** (lời nguyền chiều) | Số trạng thái tăng theo cấp số nhân với số biến trạng thái. | 10 biến, mỗi biến 10 mức, cho $10^{10}$ trạng thái. |

Ba công thức cần thuộc. Đánh giá chính sách:

$$v_{k+1}(s) = \sum_a \pi(a \mid s) \sum_{s',r} p(s',r \mid s,a)\,[r + \gamma v_k(s')]$$

Cải thiện chính sách:

$$\pi'(s) = \arg\max_a \sum_{s',r} p(s',r \mid s,a)\,[r + \gamma v_\pi(s')]$$

Lặp giá trị:

$$v_{k+1}(s) = \max_a \sum_{s',r} p(s',r \mid s,a)\,[r + \gamma v_k(s')]$$

Khi viết mã, đặt biến đo thay đổi $\Delta$ về 0 ở đầu **mỗi lượt quét**, và giữ $V$ của trạng thái kết thúc bằng 0. Vì $v_\pi$ là nghiệm của một hệ phương trình tuyến tính (mỗi trạng thái một phương trình), bạn cũng có thể giải trực tiếp bằng đại số tuyến tính. Cách lặp thường tiện hơn khi nhiều trạng thái, dù chỉ đạt đúng $v_\pi$ ở giới hạn.

Về hiệu quả, thời gian DP tìm chính sách tối ưu là đa thức theo số trạng thái $n$ và số hành động $k$, trong khi số chính sách tất định là $k^n$. Thực tế DP thường hội tụ nhanh hơn nhiều so với trường hợp xấu nhất, nhất là khi khởi đầu bằng giá trị hoặc chính sách tốt. DP có thể giải MDP hàng triệu trạng thái (theo tài liệu khóa học), nhưng vẫn khó dùng cho bài toán rất lớn. Nó cũng là nền để hiểu các thuật toán khác: nhiều thuật toán học tăng cường là cách xấp xỉ DP khi không có mô hình.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Độ phức tạp $O(nk)$ không phải chi phí để tìm ra chính sách tối ưu. Một lượt quét lặp giá trị tổng quát tốn cỡ $O(n^2 k)$ và cần nhiều lượt. Ngoài ra, chính DP đồng bộ mới bị buộc phải xử lý mọi trạng thái trong mỗi lượt. DP không đồng bộ được ưa chuộng vì tránh được ràng buộc đó.

## 6. Ví dụ minh họa

### Mẫu 1: tính một giá trị hành động

Lưới 4×4 có hai góc kết thúc (ký hiệu KT), các ô còn lại đánh số 1 đến 14. Mỗi bước nhận $-1$, $\gamma = 1$. Ô 11 nằm ngay trên góc KT dưới bên phải. Cần tính $q_\pi(11, \text{xuống})$.

1. Đi xuống từ ô 11 thì vào trạng thái KT.
2. $q_\pi(s,a)$ là phần thưởng ngay cộng giá trị trạng thái kế: $-1 + v_\pi(\text{KT}) = -1 + 0 = -1$.

Lỗi hay gặp: trả lời 0 vì quên phần thưởng của bước cuối, hoặc lấy $v_\pi(11) = -14$ làm đáp án. $v_\pi(11)$ là trung bình trên cả bốn hành động, còn $q_\pi$ cố định hành động đầu tiên.

### Mẫu 2: giải phương trình Bellman có vòng lặp

Thêm ô 15 dưới ô 13. Từ ô 15, sang trái đến ô 12, lên đến ô 13, sang phải đến ô 14, xuống thì ở lại 15. Giá trị các ô cũ giữ nguyên: $v(12) = -22$, $v(13) = -20$, $v(14) = -14$.

Ẩn số $v(15)$ xuất hiện ở cả hai vế:

$$v(15) = -1 + \tfrac{1}{4}\,[-22 - 20 - 14 + v(15)]$$

Nhân hai vế với 4: $4v = -60 + v$, suy ra $v(15) = -20$ (tính tay). Nếu bỏ hạng tử $v(15)$ bên phải, bạn sẽ ra $-15$, là kết quả sai.

Đoạn mã sau dùng cập nhật lặp để kiểm tra lại cho lưới gốc và ô mới:

```python
moves = [(-1, 0), (1, 0), (0, -1), (0, 1)]
V = [0.0] * 16
extra = 0.0
delta = 1.0
while delta > 1e-6:
    delta = 0.0
    for s in range(1, 15):
        row, col = divmod(s, 4)
        total = 0.0
        for dr, dc in moves:
            r2 = min(max(row + dr, 0), 3)
            c2 = min(max(col + dc, 0), 3)
            total += 0.25 * (-1 + V[4 * r2 + c2])
        delta = max(delta, abs(total - V[s]))
        V[s] = total
    new_extra = -1 + 0.25 * (V[12] + V[13] + V[14] + extra)
    delta = max(delta, abs(new_extra - extra))
    extra = new_extra
print(round(V[11]), round(extra))
```

### Mẫu 3: tham lam một lần chưa chắc đã tối ưu

Ví dụ minh họa, $\gamma = 1$. Ở trạng thái S, hành động a nhận 0 và sang X. Hành động b nhận 1 rồi kết thúc. Ở X có hai hành động đều kết thúc: một nhận $+10$, một nhận $-10$.

Với chính sách ngẫu nhiên đồng đều, $v(X) = 0$. Tại S: $q(S,a) = 0$, $q(S,b) = 1$, nên chính sách tham lam chọn b. Nhưng chính sách tối ưu chọn a rồi lấy $+10$. Vì vậy phải đánh giá lại chính sách mới và cải thiện tiếp. Lượt sau $v(X) = 10$, và S chuyển sang chọn a.

## 7. Những lỗi thường gặp

| Cặp dễ nhầm | Cách phân biệt |
|---|---|
| Dự đoán và điều khiển | Dự đoán giữ nguyên $\pi$ và tính giá trị. Điều khiển thay đổi $\pi$. |
| $v_\pi$ và $q_\pi$ | $v_\pi$ lấy trung bình theo $\pi$. $q_\pi$ cố định hành động đầu, sau đó theo $\pi$. |
| Cập nhật đánh giá và lặp giá trị | Đánh giá lấy tổng có trọng số $\pi(a \mid s)$. Lặp giá trị lấy max. |
| Lặp chính sách và GPI | Lặp chính sách thường đánh giá đến hội tụ rồi mới cải thiện. GPI không đòi hỏi điều đó. |
| Đồng bộ và không đồng bộ | Khác ở thứ tự và tần suất cập nhật, không phải ở công thức Bellman. |
| DP và học từ tương tác | DP cần mô hình và không cần thử sai với môi trường. |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Chính sách tham lam $\pi'$ tốt hơn hẳn $\pi$ ở ít nhất một trạng thái, trừ khi $\pi$ đã **tối ưu**. Với MDP hữu hạn, khi tham lam hóa không còn cải thiện được thì chính sách đạt tối ưu toàn cục, không chỉ tối ưu cục bộ.

> [!WARNING] Cảnh báo
> Khi nhiều hành động cùng đạt max, hãy phá hòa theo một quy tắc cố định. Nếu không, lặp chính sách có thể đổi qua lại giữa các chính sách tốt như nhau và không dừng.

## 8. Câu hỏi ôn tập

### Câu 1

Giả sử một công ty kho vận đã có sẵn quy tắc điều xe và muốn biết mỗi tình huống trong kho mang lại lợi tức kỳ vọng bao nhiêu nếu giữ nguyên quy tắc đó. Đây là bài toán nào?

A. Đánh giá chính sách (dự đoán)  
B. Điều khiển, vì công ty đang quan tâm đến phần thưởng  
C. Lặp giá trị, vì cần tính giá trị của mọi tình huống  
D. Cải thiện chính sách theo hướng tham lam  

**Đáp án:** A. **Giải thích:** Quy tắc được giữ nguyên, chỉ cần tính $v_\pi$. B sai vì điều khiển là đi tìm chính sách tốt hơn. C sai vì lặp giá trị hướng tới giá trị tối ưu, không phải giá trị của quy tắc hiện có. D sai vì không có yêu cầu đổi quy tắc.

### Câu 2

Giá trị của một trạng thái bất kỳ dưới chính sách tối ưu so với giá trị của chính trạng thái đó dưới một chính sách không tối ưu thì thế nào?

A. Luôn lớn hơn hẳn  
B. Lớn hơn hoặc bằng  
C. Luôn nhỏ hơn hẳn  
D. Nhỏ hơn hoặc bằng  

**Đáp án:** B. **Giải thích:** $v_*(s) \ge v_\pi(s)$ với mọi $s$. A sai vì chính sách không tối ưu vẫn có thể đạt giá trị tối ưu ở một số trạng thái. C và D đi ngược định nghĩa tối ưu.

### Câu 3

Đúng hay sai: Chính sách tham lam theo hàm giá trị của chính sách ngẫu nhiên đồng đều được đảm bảo là chính sách tối ưu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một bước cải thiện chỉ đảm bảo không kém đi. Có MDP cần nhiều vòng đánh giá và cải thiện mới đạt tối ưu, dù ở một số bài toán nhỏ một bước đã đủ.

### Câu 4

Đúng hay sai: Nếu $\pi'$ là chính sách tham lam theo $v_\pi$ thì $v_{\pi'}(s) \ge v_\pi(s)$ với mọi trạng thái $s$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tham lam hóa thỏa điều kiện của định lý cải thiện chính sách, nên giá trị mới lớn hơn hoặc bằng giá trị cũ ở mọi trạng thái.

### Câu 5

Phát biểu nào mô tả đúng quan hệ giữa lặp giá trị và lặp chính sách?

A. Lặp chính sách là một trường hợp đặc biệt của lặp giá trị  
B. Lặp giá trị là lặp chính sách có đánh giá chạy đến hội tụ hoàn toàn  
C. Cả hai đều là trường hợp của lặp chính sách tổng quát  
D. Lặp giá trị chỉ đánh giá, còn lặp chính sách chỉ cải thiện  

**Đáp án:** C. **Giải thích:** Cả hai đều kết hợp đánh giá và cải thiện, chỉ khác mức độ đánh giá. A sai vì không có quan hệ bao hàm theo chiều đó. B sai vì lặp giá trị cắt ngắn đánh giá còn một lượt quét. D sai vì mỗi thuật toán đều có cả hai quá trình.

### Câu 6

Những phát biểu nào đúng về thuật toán quy hoạch động? (chọn nhiều)

A. Nó đồng bộ nếu quét có hệ thống toàn bộ không gian trạng thái trong mỗi lần lặp  
B. Nó không đồng bộ nếu không cập nhật tất cả trạng thái trong mỗi lần lặp  
C. Nó không đồng bộ nếu cập nhật một số trạng thái nhiều hơn các trạng thái khác  
D. Nó chỉ được gọi là không đồng bộ khi chạy song song trên nhiều bộ xử lý  

**Đáp án:** A, B, C. **Giải thích:** Phân loại dựa trên thứ tự và tần suất cập nhật. D sai vì thuật toán chạy tuần tự trên một bộ xử lý vẫn có thể không đồng bộ.

### Câu 7

Đúng hay sai: Lặp chính sách và lặp giá trị ở dạng cơ bản, quét lần lượt mọi trạng thái trong mỗi lượt, là các thuật toán đồng bộ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Cả hai quét có hệ thống toàn bộ không gian trạng thái. Việc cập nhật tại chỗ trong một lượt quét không thay đổi điều này.

### Câu 8

Với không gian trạng thái rất lớn, nhận định nào hợp lý nhất?

A. Đồng bộ mở rộng tốt hơn vì mọi trạng thái được cập nhật đều nhau  
B. Không đồng bộ luôn tìm được chính sách tối ưu mà không cần xét mọi trạng thái  
C. Hai cách tốn tài nguyên như nhau vì dùng cùng phương trình Bellman  
D. Không đồng bộ thường mở rộng tốt hơn so với đồng bộ  

**Đáp án:** D. **Giải thích:** Không đồng bộ không phải đợi hết một lượt quét mới có tiến triển và có thể dồn tính toán vào trạng thái quan trọng. A nhầm sự đều đặn với hiệu quả. B sai vì để hội tụ về tối ưu vẫn phải tiếp tục cập nhật mọi trạng thái. C sai vì thứ tự cập nhật ảnh hưởng đến chi phí.

### Câu 9

Vì sao các thuật toán quy hoạch động được coi là phương pháp lập kế hoạch? (chọn nhiều)

A. Chúng học từ tương tác thử và sai với môi trường thật  
B. Chúng tính được các hàm giá trị tối ưu  
C. Chúng phải chờ kết thúc mỗi tập để lấy mẫu lợi tức thực tế  
D. Chúng dùng mô hình của MDP để cải thiện chính sách  

**Đáp án:** B, D. **Giải thích:** Lập kế hoạch là tính toán giá trị và chính sách từ mô hình. A và C mô tả việc học từ kinh nghiệm, DP không cần điều đó.

### Câu 10

Lưới 4×4 có hai góc KT là trạng thái kết thúc. Mỗi bước nhận $-1$, $\gamma = 1$, di chuyển tất định, đi ra ngoài lưới thì đứng yên. Bảng dưới cho số ô và giá trị dưới chính sách ngẫu nhiên đồng đều $\pi$.

| Hàng | Cột 1 | Cột 2 | Cột 3 | Cột 4 |
|---|---|---|---|---|
| 1 | KT: 0 | Ô 1: -14 | Ô 2: -20 | Ô 3: -22 |
| 2 | Ô 4: -14 | Ô 5: -18 | Ô 6: -20 | Ô 7: -20 |
| 3 | Ô 8: -20 | Ô 9: -20 | Ô 10: -18 | Ô 11: -14 |
| 4 | Ô 12: -22 | Ô 13: -20 | Ô 14: -14 | KT: 0 |

$q_\pi(11, \text{xuống})$ bằng bao nhiêu?

A. $-1$  
B. $0$  
C. $-14$  
D. $-15$  

**Đáp án:** A. **Giải thích:** Đi xuống vào KT nên $q_\pi = -1 + 0 = -1$. B bỏ quên phần thưởng. C là $v_\pi(11)$. D cộng $-1$ với giá trị ô 11 như thể đứng yên.

### Câu 11

Một MDP không chiết khấu có mỗi bước nhận $-1$. Trạng thái 15 có bốn hành động tất định: sang trái đến trạng thái 12, lên đến 13, sang phải đến 14, xuống thì ở lại 15. Dưới chính sách ngẫu nhiên đồng đều, $v(12) = -22$, $v(13) = -20$, $v(14) = -14$. $v(15)$ bằng bao nhiêu?

A. $-15$  
B. $-20$  
C. $-19$  
D. $-21$  

**Đáp án:** B. **Giải thích:** $v(15) = -1 + \frac{1}{4}[-56 + v(15)]$, suy ra $3v(15) = -60$ và $v(15) = -20$. A bỏ quên $v(15)$ ở vế phải. C quên phần thưởng $-1$. D không thỏa phương trình.

### Câu 12

MDP có hai trạng thái X, Y và trạng thái kết thúc, $\gamma = 0{,}5$. Ở X, chính sách chọn đều hai hành động: hành động thứ nhất nhận 2 rồi kết thúc, hành động thứ hai nhận 0 rồi sang Y. Ở Y luôn nhận 4 rồi kết thúc. Khởi tạo $V = 0$, cập nhật tại chỗ theo thứ tự X rồi Y. Sau hai lượt quét, $V(X)$ bằng bao nhiêu?

A. $1$  
B. $3$  
C. $2$  
D. $4$  

**Đáp án:** C. **Giải thích:** Lượt 1: $V(X) = 1$, $V(Y) = 4$. Lượt 2: $V(X) = 0{,}5 \cdot 2 + 0{,}5 \cdot (0 + 0{,}5 \cdot 4) = 2$. A là kết quả sau một lượt. B quên chiết khấu. D là $V(Y)$.

### Câu 13

Lặp giá trị với $\gamma = 0{,}9$. Tại trạng thái $s$, hành động trái nhận 1 rồi kết thúc. Hành động phải nhận 0 và sang trạng thái $u$ đang có $V(u) = 5$. Cả hai đều tất định. Giá trị mới của $V(s)$ là bao nhiêu?

A. $1$  
B. $2{,}75$  
C. $5$  
D. $4{,}5$  

**Đáp án:** D. **Giải thích:** $\max(1,\ 0 + 0{,}9 \cdot 5) = 4{,}5$. A chọn theo phần thưởng tức thời. B lấy trung bình như khi đánh giá chính sách ngẫu nhiên. C quên chiết khấu.

### Câu 14

Đúng hay sai: Lặp chính sách tổng quát đòi hỏi bước đánh giá phải hội tụ hoàn toàn trước mỗi lần cải thiện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Ước lượng chỉ cần tiến gần hơn về giá trị của chính sách hiện tại. Cải thiện có thể diễn ra sau vài lượt, một lượt, hoặc chỉ vài cập nhật.

### Câu 15

Tự luận ngắn: Vì sao lặp chính sách trên MDP hữu hạn, với đánh giá chính xác và phá hòa nhất quán, phải dừng ở chính sách tối ưu?

**Đáp án:** Số chính sách tất định là hữu hạn, và mỗi lần chính sách thay đổi thật sự thì giá trị tăng, nên không thể quay lại chính sách cũ. Khi chính sách không đổi nữa, nó tham lam theo chính hàm giá trị của nó, tức thỏa phương trình tối ưu Bellman.

### Câu 16

Tự luận ngắn: Trong đánh giá chính sách lặp, giảm ngưỡng $\theta$ đem lại lợi ích gì và phải trả giá gì?

**Đáp án:** Ước lượng $V$ thường sát $v_\pi$ hơn. Đổi lại cần nhiều lượt quét hơn, và khi nằm trong lặp chính sách thì độ chính xác thêm đó có thể không làm thay đổi chính sách tham lam.

## 9. Tóm tắt kiến thức

- DP cần mô hình MDP và biến phương trình Bellman thành phép cập nhật lặp.
- Đánh giá chính sách tính $v_\pi$. Điều khiển tìm $\pi_*$.
- Tham lam theo $v_\pi$ không làm chính sách kém đi, và chỉ hết cải thiện khi đã tối ưu.
- Lặp chính sách xen kẽ đánh giá và cải thiện. Lặp giá trị gộp chúng bằng toán tử max.
- GPI là khung chung cho mọi mức độ xen kẽ.
- DP không đồng bộ linh hoạt hơn khi không gian trạng thái lớn.
- Giới hạn chính là cần mô hình và lời nguyền chiều.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa Học tăng cường 1: Nền tảng. Bước tiếp theo được gợi ý là Học tăng cường 2: học từ mẫu (Monte Carlo, TD, Q-learning), nơi tác nhân ước lượng giá trị từ kinh nghiệm khi không có mô hình môi trường.

<!-- KIEM-TRA: Câu 10 và 11 được dựng lại trên lưới 4x4 chuẩn vì đề gốc thiếu hình; với dữ kiện này v(15) = -20, không trùng bộ phương án gốc (-21 đến -25) nên đã đổi phương án. Câu 4 có đề gốc lặp một bất đẳng thức, đã hiểu là v_pi' >= v_pi. -->
