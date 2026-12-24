---
id: "rl3--02"
title: "Mục tiêu dự đoán on-policy: sai số giá trị"
description: "Giải thích MSVE, phân phối trọng số trạng thái và cách Gradient Monte Carlo giảm sai số dự đoán giá trị."
order: 2
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "value-prediction"]
objectives:
  - "Giải thích MSVE và vai trò của phân phối trọng số trạng thái."
  - "Diễn giải gradient và quy tắc cập nhật Gradient Descent."
  - "So sánh mục tiêu tối ưu toàn cục với cập nhật dựa trên mẫu."
  - "Mô tả các bước của Gradient Monte Carlo để đánh giá chính sách."
prerequisites:
  - "Ước lượng hàm giá trị bằng học có giám sát"
assessment: true
---

# Mục tiêu dự đoán on-policy: sai số giá trị

> [!SUMMARY] Tóm tắt nhanh
> Bài này xác định thế nào là dự đoán giá trị tốt khi không thể khớp chính xác ở mọi trạng thái. MSVE cho phép đặt mức quan tâm vào từng trạng thái, còn Gradient Monte Carlo dùng giá trị trả về mẫu để điều chỉnh mô hình.

## 1. Tổng quan

Ở bài [Ước lượng hàm giá trị bằng học có giám sát](./01-uoc-luong-ham-gia-tri-bang-hoc-co-giam-sat.md), ta xem giá trị trạng thái như nhãn cần dự đoán. Nhưng một mô hình có ít tham số thường không thể khớp hoàn toàn hàm giá trị thật trên toàn bộ trạng thái. Vì vậy cần một thước đo sai số và một cách tối ưu hóa có xét trạng thái nào quan trọng hơn. Bài này tập trung vào **Mean Squared Value Error** (MSVE, sai số giá trị bình phương trung bình) và cách Gradient Monte Carlo giảm sai số đó trong dự đoán on-policy.

## 2. Mục tiêu học tập

- [ ] Giải thích MSVE và vai trò của phân phối trọng số trạng thái.
- [ ] Diễn giải gradient và quy tắc cập nhật Gradient Descent.
- [ ] So sánh mục tiêu tối ưu toàn cục với cập nhật dựa trên mẫu.
- [ ] Mô tả các bước của Gradient Monte Carlo để đánh giá chính sách.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ước lượng hàm giá trị bằng học có giám sát](./01-uoc-luong-ham-gia-tri-bang-hoc-co-giam-sat.md). Cần nhớ rằng chính sách $\pi$ quy định cách tác nhân chọn hành động, và $v_\pi(s)$ là kỳ vọng tổng phần thưởng chiết khấu khi bắt đầu ở trạng thái $s$ rồi làm theo chính sách đó.

Mô hình xấp xỉ có dạng $\hat v(s,w)$: đầu vào là trạng thái, $w$ là vector trọng số, đầu ra là một số thực. Với mô hình tuyến tính, chẳng hạn, $\hat v(s,w)=w^\top x(s)$, trong đó $x(s)$ là vector đặc trưng của trạng thái.

## 4. Thử đoán trước

1. Nếu mô hình cải thiện dự đoán ở trạng thái thường gặp nhưng làm xấu dự đoán ở trạng thái hiếm, kết quả tổng thể có nhất thiết tốt hơn không?
2. Gradient chỉ hướng làm hàm tăng; muốn giảm hàm mất mát thì cập nhật theo hướng nào?
3. Vì sao một lần ghé trạng thái không cho ta biết chính xác $v_\pi(s)$?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu lý tưởng và giới hạn của xấp xỉ

Trong trường hợp lý tưởng, ta có nhiều cặp dữ liệu $(s,v_\pi(s))$. Ta tìm một hàm tham số hóa để đầu ra $\hat v(s,w)$ gần với giá trị thật ở mỗi trạng thái. Điều chỉnh $w$ chính là điều chỉnh dự đoán trên các trạng thái.

Không nên kỳ vọng khớp hoàn toàn. Dữ liệu có bất định vì một trạng thái có thể dẫn đến nhiều kết quả tương lai; hơn nữa, mô hình có số tham số hữu hạn và cấu trúc riêng. Một mô hình tuyến tính có thể không biểu diễn được mọi hình dạng của hàm giá trị. Khi một trọng số ảnh hưởng đến nhiều trạng thái, cải thiện một nơi đôi khi làm nơi khác kém đi.

### 5.2. MSVE và phân phối trọng số

MSVE đo bình phương sai khác giữa giá trị thật và ước lượng, lấy trung bình theo phân phối $\mu$:

$$
\overline{VE}(w)=\sum_{s\in\mathcal S}\mu(s)\left(v_\pi(s)-\hat v(s,w)\right)^2.
$$

Ở đây $\mathcal S$ là tập trạng thái; $\mu(s)\ge 0$ và tổng các trọng số bằng 1 nếu xem $\mu$ là phân phối xác suất. $\mu(s)$ biểu thị mức độ quan tâm dành cho trạng thái $s$. Trạng thái được chính sách ghé thăm thường xuyên hơn thường nhận trọng số cao hơn trong mục tiêu on-policy. Khi đó sai số ở trạng thái thường gặp ảnh hưởng nhiều hơn đến MSVE.

| Thành phần | Ý nghĩa | Tác động |
|---|---|---|
| $v_\pi(s)$ | Giá trị thật dưới chính sách $\pi$ | Mục tiêu cần dự đoán |
| $\hat v(s,w)$ | Giá trị mô hình ước lượng | Thay đổi khi điều chỉnh $w$ |
| $\mu(s)$ | Mức quan tâm/trọng số của trạng thái | Quyết định sai số nào đóng góp nhiều |
| Bình phương sai số | $(v_\pi(s)-\hat v(s,w))^2$ | Phạt sai lệch lớn mạnh hơn |

Mục tiêu của xấp xỉ hàm là chọn $w$ để MSVE nhỏ nhất theo phân phối đã chọn, chứ không hứa mọi trạng thái đều chính xác như nhau.

### 5.3. Gradient và Gradient Descent

**Gradient** (vector gradient) của hàm theo $w$ gồm các đạo hàm riêng theo từng thành phần trọng số. Với hàm mất mát $J(w)$, $\nabla J(w)$ cho biết hướng tăng nhanh nhất của $J$ tại vị trí hiện tại. Dấu và độ lớn của mỗi thành phần mô tả ảnh hưởng cục bộ khi thay đổi trọng số tương ứng.

**Gradient Descent** (hạ gradient) là chiến lược tổng quát để tối thiểu hóa một hàm mục tiêu. Vì gradient chỉ hướng tăng, ta đi ngược hướng đó:

$$
w_{t+1}=w_t-\alpha\nabla J(w_t),
$$

trong đó $\alpha>0$ là tốc độ học. Bước quá lớn có thể vượt qua vùng tốt hoặc gây dao động; bước quá nhỏ khiến quá trình cập nhật chậm. Gradient chỉ là thông tin cục bộ, nên không bảo đảm tìm được cực tiểu toàn cục với mọi hàm.

### 5.4. Cập nhật từ một mẫu và Gradient Monte Carlo

Nếu biết giá trị thật, đạo hàm của nửa bình phương sai số tại trạng thái $S_t$ cho cập nhật:

$$
w_{t+1}=w_t+\alpha\left[v_\pi(S_t)-\hat v(S_t,w_t)\right]\nabla_w\hat v(S_t,w_t).
$$

Trong thực tế $v_\pi(S_t)$ chưa biết. Với episode hoàn chỉnh, có thể dùng tổng phần thưởng chiết khấu $G_t$ làm mục tiêu mẫu. **Gradient Monte Carlo** (Monte Carlo theo gradient) cập nhật:

$$
w\leftarrow w+\alpha\left[G_t-\hat v(S_t,w)\right]\nabla_w\hat v(S_t,w).
$$

Giá trị trả về có dạng $G_t=R_{t+1}+\gamma R_{t+2}+\gamma^2R_{t+3}+\cdots+\gamma^{T-t-1}R_T$ nếu episode kết thúc ở $T$. Công thức đệ quy tương đương là $G_t=R_{t+1}+\gamma G_{t+1}$ với $G_T=0$. Chú ý chỉ số phần thưởng: sau trạng thái $S_t$ là phần thưởng $R_{t+1}$.

Quy trình:

```text
Khởi tạo w tùy ý và chọn α > 0
Lặp qua các episode:
    Sinh episode theo chính sách π đến khi kết thúc
    Tính G_t cho từng thời điểm t
    Với từng trạng thái S_t trong episode:
        w ← w + α [G_t − v̂(S_t, w)] ∇_w v̂(S_t, w)
```

Phương pháp này là on-policy khi episode dùng chính sách $\pi$ đang được đánh giá. Nó cần episode kết thúc để có giá trị trả về đầy đủ, nên không phù hợp trực tiếp với nhiệm vụ liên tục không có điểm kết thúc tự nhiên.

### 5.5. Bức tranh tổng thể

```mermaid
flowchart LR
A["Chính sách π sinh episode"] --> B["Quan sát trạng thái và phần thưởng"]
B --> C["Tính giá trị trả về G_t"]
C --> D["So sánh G_t với v̂"]
D --> E["Cập nhật trọng số w"]
E --> F["Dự đoán giá trị tốt hơn theo μ"]
```

Dữ liệu đi qua một vòng phản hồi: chính sách tạo trạng thái, episode tạo mục tiêu mẫu, sai số tạo cập nhật, và trọng số mới cải thiện dự đoán theo phân phối quan tâm.

## 6. Giải thích chi tiết

MSVE là mục tiêu trên cả phân phối trạng thái, còn một cập nhật thực tế thường chỉ dùng trạng thái vừa quan sát. Nếu episode được sinh theo $\pi$, các trạng thái xuất hiện trong dữ liệu phản ánh phân phối mà chính sách tạo ra. Lấy mẫu nhiều episode sẽ giúp các cập nhật ngẫu nhiên hướng tới mục tiêu trung bình có trọng số, thay vì tối ưu riêng từng trạng thái.

> [!TIP] Đọc công thức
> Ngoặc vuông $G_t-\hat v(S_t,w)$ là sai số dự đoán. Gradient $\nabla_w\hat v$ cho biết thay đổi trọng số nào làm đầu ra thay đổi. Nhân hai phần này tạo hướng sửa dự đoán.

> [!WARNING] Mục tiêu mẫu
> $G_t$ là một mẫu của lợi tức tương lai, không phải giá trị kỳ vọng chính xác. Một episode có thể cho mục tiêu nhiễu; nhiều episode dưới cùng chính sách giúp trung bình hóa biến động.

> [!NOTE] Phạm vi tối ưu
> Nếu $\mu$ thay đổi, mục tiêu tối ưu cũng thay đổi. Mô hình tốt theo phân phối trạng thái được ghé thăm có thể không tốt cho trạng thái hiếm hoặc không được chính sách ghé thăm.

Với xấp xỉ tuyến tính $\hat v(s,w)=w^\top x(s)$, gradient theo $w$ là $x(s)$. Vì thế cập nhật trở thành $w\leftarrow w+\alpha[G_t-w^\top x(S_t)]x(S_t)$. Một đặc trưng lớn làm cập nhật ở thành phần tương ứng mạnh hơn. Với mô hình phi tuyến, gradient được tính qua các phép toán của mô hình, nhưng ý tưởng sai số nhân với độ nhạy đầu ra vẫn giữ nguyên.

## 7. Ví dụ minh họa

Giả sử một robot đi theo chính sách cố định giữa hai loại trạng thái. Để minh họa phép tính, xét hai trạng thái $s_a,s_b$ có trọng số $\mu(s_a)=0.75$ và $\mu(s_b)=0.25$. Giá trị thật lần lượt là 4 và 2; mô hình hiện tại dự đoán 3 và 4. Đây là số tính tay để minh họa.

1. Sai số tại $s_a$ là $4-3=1$, bình phương bằng 1.
2. Sai số tại $s_b$ là $2-4=-2$, bình phương bằng 4.
3. MSVE bằng $0.75(1)+0.25(4)=1.75$.

Nếu chỉ nhìn trạng thái $s_b$, dự đoán sai nhiều hơn. Nhưng trạng thái $s_a$ có trọng số lớn hơn; cả hai vẫn đóng góp vào mục tiêu. Trọng số không xóa sai số ở trạng thái hiếm, mà xác định mức ưu tiên tương đối.

Trong một lần cập nhật Gradient Monte Carlo, giả sử tại trạng thái $s_a$ mục tiêu mẫu là $G_t=4$, dự đoán là 3, và mô hình tuyến tính có đặc trưng $x(s_a)=[1,2]^\top$. Khi đó gradient theo trọng số là $[1,2]^\top$. Cập nhật là $w\leftarrow w+\alpha(1)[1,2]^\top$: sai số dương làm dự đoán tăng theo hướng đặc trưng. Đây là cập nhật dựa trên một mẫu, không phải bằng chứng rằng giá trị thật chính xác bằng 4.

## 8. Thực hành

Một mô hình dự đoán hai trạng thái. Với $s_1$, giá trị thật là 5 và dự đoán là 4; với $s_2$, giá trị thật là 1 và dự đoán là 3. Phân phối quan tâm là $\mu(s_1)=0.6$, $\mu(s_2)=0.4$.

- [ ] Tính bình phương sai số ở từng trạng thái.
- [ ] Tính MSVE có trọng số.
- [ ] Nêu trạng thái nào đóng góp nhiều hơn vào MSVE và vì sao.
- [ ] Nếu một episode cho $G_t$ lớn hơn dự đoán hiện tại, mô tả chiều cập nhật đầu ra tại trạng thái đó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bình phương sai số lần lượt là $(5-4)^2=1$ và $(1-3)^2=4$. MSVE bằng $0.6(1)+0.4(4)=2.2$. Trạng thái $s_2$ đóng góp $1.6$, nhiều hơn $s_1$ đóng góp $0.6$, vì sai số bình phương ở đó lớn hơn dù trọng số nhỏ hơn. Nếu $G_t$ lớn hơn dự đoán, sai số mẫu dương và cập nhật gradient làm đầu ra tại trạng thái đó tăng cục bộ.

</details>

## 9. Những lỗi thường gặp

- **Nhầm MSVE với sai số ở một trạng thái** — MSVE cộng sai số bình phương trên các trạng thái theo trọng số; một trạng thái chỉ là một phần đóng góp.
- **Nhầm $\mu(s)$ với giá trị trạng thái** — $\mu(s)$ là mức quan tâm hoặc xác suất phân phối, còn $v_\pi(s)$ là kỳ vọng phần thưởng tương lai.
- **Nhầm gradient với hướng giảm** — gradient chỉ hướng tăng cục bộ; muốn giảm hàm mất mát thì trừ gradient.
- **Nhầm $G_t$ với giá trị thật** — $G_t$ là lợi tức quan sát được trong một episode, còn $v_\pi(s)$ là kỳ vọng qua các khả năng tương lai.

## 10. Giải thích bằng lời của bạn

1. Vì sao không nhất thiết có thể khớp hoàn toàn $\hat v$ với $v_\pi$?
2. $\mu(s)$ thay đổi cách đánh giá mô hình như thế nào?
3. Hãy giải thích bằng lời vì sao Gradient Descent trừ gradient.
4. Hãy mô tả một episode tạo ra cập nhật Gradient Monte Carlo ra sao.

## 11. Câu hỏi ôn tập

### Câu 1

MSVE dùng để đo điều gì?

A. Sai số bình phương của dự đoán giá trị, có trọng số theo trạng thái  
B. Số episode cần để chính sách hội tụ  
C. Độ lớn trung bình của phần thưởng tức thời  
D. Xác suất tác nhân chọn hành động tối ưu  

**Đáp án:** A. **Giải thích:** MSVE tổng hợp sai số bình phương giữa $v_\pi$ và $\hat v$ theo $\mu(s)$; các lựa chọn còn lại đo đại lượng khác.

### Câu 2

Ý nghĩa phù hợp nhất của $\mu(s)$ trong MSVE là gì?

A. Giá trị dự đoán của mô hình tại trạng thái $s$  
B. Mức độ quan tâm dành cho trạng thái $s$  
C. Phần thưởng nhận ngay khi vào trạng thái $s$  
D. Đạo hàm của chính sách theo tham số  

**Đáp án:** B. **Giải thích:** $\mu(s)$ quyết định sai số ở trạng thái đó ảnh hưởng bao nhiêu đến mục tiêu.

### Câu 3

Muốn tối thiểu hóa hàm mất mát $J(w)$ bằng Gradient Descent, cập nhật chuẩn là gì?

A. $w_{t+1}=w_t+\alpha\nabla J(w_t)$  
B. $w_{t+1}=\nabla J(w_t)-w_t$  
C. $w_{t+1}=w_t-\alpha\nabla J(w_t)$  
D. $w_{t+1}=w_t+\alpha J(w_t)$  

**Đáp án:** C. **Giải thích:** Gradient chỉ hướng tăng nhanh nhất cục bộ, nên trừ gradient để đi theo hướng giảm.

### Câu 4

Trong dự đoán on-policy, các trạng thái được chính sách ghé thường xuyên hơn thường có ảnh hưởng lớn hơn đến mục tiêu nào?

A. Độ dài đặc trưng của trạng thái  
B. Tổng số hành động có thể chọn  
C. Tốc độ học được lưu trong bộ nhớ  
D. MSVE có phân phối trọng số phù hợp  

**Đáp án:** D. **Giải thích:** Phân phối trạng thái on-policy đặt trọng số lớn hơn cho trạng thái thường xuất hiện, vì vậy sai số tại đó thường đóng góp nhiều hơn.

### Câu 5

Phát biểu nào đúng về Gradient Monte Carlo? (chọn nhiều)

A. Có thể dùng $G_t$ từ episode làm mục tiêu mẫu cho $v_\pi(S_t)$  
B. Cần đạo hàm của đầu ra xấp xỉ theo trọng số để cập nhật gradient  
C. Có thể bỏ qua chính sách tạo dữ liệu vì mọi phân phối trạng thái đều tương đương  
D. Cập nhật có thể viết là $w\leftarrow w+\alpha(G_t-\hat v)\nabla_w\hat v$  

**Đáp án:** A, B, D. **Giải thích:** $G_t$ là mục tiêu mẫu, gradient đầu ra định hướng sửa trọng số, và công thức cập nhật dùng sai số nhân gradient. Phân phối dữ liệu có ý nghĩa vì mục tiêu phụ thuộc chính sách và phân phối trạng thái.

### Câu 6

Đúng hay sai: Gradient của hàm mất mát chỉ hướng tăng cục bộ, nên Gradient Descent cập nhật theo hướng ngược lại.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trừ gradient đưa tham số theo hướng giảm hàm tại vùng lân cận, với bước đủ phù hợp.

### Câu 7

Vì sao không nên kỳ vọng một hàm xấp xỉ giá trị khớp hoàn toàn $v_\pi$ trên mọi trạng thái? Nêu hai lý do.

**Đáp án:** Dữ liệu có bất định vì tương lai từ cùng trạng thái có thể khác nhau, và mô hình có giới hạn biểu diễn do cấu trúc hoặc số lượng tham số hữu hạn. Vì vậy thường phải tối ưu sai số trung bình theo phân phối quan tâm.

## 12. Tóm tắt kiến thức

- MSVE đo sai số giá trị bình phương trung bình theo phân phối trọng số $\mu$.
- $\mu(s)$ biểu thị mức quan tâm; trạng thái được chính sách ghé thường xuyên thường có trọng số lớn hơn.
- Gradient chỉ hướng tăng cục bộ của hàm; Gradient Descent trừ gradient để giảm mục tiêu.
- Gradient Monte Carlo dùng $G_t$ làm mục tiêu mẫu và cập nhật trọng số theo sai số nhân gradient đầu ra.
- Cập nhật on-policy phản ánh chính sách sinh dữ liệu và phân phối trạng thái mà ta muốn dự đoán tốt.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa “Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án”
- Reinforcement Learning: An Introduction
- Mean Squared Value Error
- Gradient Monte Carlo

## 14. Bài học tiếp theo

Tiếp tục với [Mục tiêu của TD và TD tuyến tính](./03-muc-tieu-cua-td-va-td-tuyen-tinh.md) để so sánh mục tiêu Monte Carlo với cập nhật TD dùng bootstrap.
