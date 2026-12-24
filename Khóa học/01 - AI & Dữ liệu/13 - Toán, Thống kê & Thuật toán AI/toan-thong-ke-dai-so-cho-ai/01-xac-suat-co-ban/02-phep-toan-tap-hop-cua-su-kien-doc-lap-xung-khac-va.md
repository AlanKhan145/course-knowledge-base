---
id: "mathai--02"
title: "Phép toán tập hợp của sự kiện, độc lập, xung khắc và sự kiện bù"
description: "Bạn sẽ biểu diễn phép kết hợp sự kiện, phân biệt độc lập với xung khắc và tính xác suất bằng các quy tắc cơ bản."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["xac-suat", "su-kien", "doc-lap", "tap-hop"]
objectives:
  - "Giải thích hợp, giao, biến cố bù và quan hệ kéo theo giữa các sự kiện."
  - "Phân biệt sự kiện độc lập với sự kiện xung khắc bằng định nghĩa và ví dụ."
  - "Vận dụng quy tắc cộng và quy tắc nhân cho các sự kiện phù hợp."
  - "Tính số phần tử giao từ thông tin về hai tập và hợp của chúng."
prerequisites:
  - "Bài trước: Phép thử, không gian mẫu và cách mô tả sự kiện"
assessment: true
---

# Phép toán tập hợp của sự kiện, độc lập, xung khắc và sự kiện bù

> [!SUMMARY] Tóm tắt nhanh
> Học cách ghép các sự kiện bằng hợp, giao và phần bù, rồi phân biệt hai quan hệ thường bị nhầm là độc lập và xung khắc. Những phép toán này giúp tính xác suất đúng khi nhiều điều kiện có thể cùng xảy ra.

## 1. Tổng quan

Sau khi mô tả kết quả có thể có và một sự kiện bằng tập hợp, ta cần biết cách kết hợp các sự kiện. Chẳng hạn, hệ thống có thể cảnh báo khi xảy ra A hoặc B, hoặc cần xác suất A và B cùng xảy ra. Bài này giới thiệu các phép toán tập hợp, quan hệ kéo theo, độc lập, xung khắc và sự kiện bù. Xác suất có điều kiện và các quy tắc Bayes sẽ được học trong bài Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes.

## 2. Mục tiêu học tập

- [ ] Giải thích hợp, giao, biến cố bù và quan hệ kéo theo giữa các sự kiện.
- [ ] Phân biệt sự kiện độc lập với sự kiện xung khắc bằng định nghĩa và ví dụ.
- [ ] Vận dụng quy tắc cộng và quy tắc nhân cho các sự kiện phù hợp.
- [ ] Tính số phần tử giao từ thông tin về hai tập và hợp của chúng.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Phép thử, không gian mẫu và cách mô tả sự kiện](./01-phep-thu-khong-gian-mau-va-cach-mo-ta-su-kien.md). Một sự kiện là tập các kết quả của phép thử; xác suất $P(A)$ đo khả năng sự kiện $A$ xảy ra và nằm trong khoảng từ $0$ đến $1$. Sự kiện bất khả, ký hiệu $\varnothing$, không thể xảy ra; sự kiện sơ cấp là sự kiện không thể phân chia thành các kết quả nhỏ hơn trong cách mô hình hóa đang dùng.

## 4. Thử đoán trước

1. Nếu A hoặc B có thể cùng xảy ra, cộng $P(A)$ và $P(B)$ có đếm trùng điều gì?
2. Hai sự kiện không thể cùng xảy ra có thể độc lập không?
3. Biết A chắc chắn kéo theo B, xác suất A có thể lớn hơn xác suất B không?

## 5. Kiến thức cốt lõi

### 5.1. Hợp và giao

**Union** (hợp) của A và B, viết $A \cup B$, là sự kiện ít nhất một trong hai xảy ra: A xảy ra, B xảy ra, hoặc cả hai cùng xảy ra. **Intersection** (giao) $A \cap B$ là sự kiện cả A lẫn B đều xảy ra. Trong một số ghi chép, hợp và giao lần lượt được viết tương đương như phép cộng và phép nhân tập hợp, nhưng ký hiệu chuẩn là $\cup$ và $\cap$; phép cộng số học không đồng nghĩa với hợp.

Quy tắc cộng tổng quát là:

$$P(A \cup B)=P(A)+P(B)-P(A \cap B).$$

Ta trừ phần giao vì nó đã được tính một lần trong $P(A)$ và một lần trong $P(B)$. Nếu A và B xung khắc, giao rỗng nên xác suất hợp chỉ là tổng hai xác suất.

### 5.2. Kéo theo, phần bù và các loại sự kiện

**Subset** (quan hệ bao hàm) $A \subseteq B$ nghĩa là mỗi kết quả thuộc A cũng thuộc B; nói cách khác, A xảy ra thì B xảy ra. Vì vậy $P(A) \leq P(B)$. **Complement** (sự kiện bù) của A, ký hiệu $A^c$, gồm mọi kết quả trong không gian mẫu mà A không xảy ra. A và $A^c$ xung khắc, đồng thời hợp của chúng là toàn bộ không gian mẫu $\Omega$, do đó $P(A^c)=1-P(A)$.

Sự kiện ngẫu nhiên có thể xảy ra hoặc không, thường đặt tên A, B, C hoặc $A_1,A_2$. Sự kiện bất khả không thể xảy ra và có xác suất $0$. Sự kiện sơ cấp không thể phân chia thêm trong mô hình. Ví dụ, trong một lần tung xúc xắc, “ra mặt 4” là một sự kiện sơ cấp nếu các mặt là kết quả cơ bản.

### 5.3. Độc lập và xung khắc

**Independent events** (sự kiện độc lập) A và B thỏa mãn:

$$P(A \cap B)=P(A)P(B).$$

Việc biết A xảy ra không làm thay đổi khả năng B xảy ra. **Mutually exclusive events** (sự kiện xung khắc) không thể cùng xảy ra, tức $A \cap B=\varnothing$. Đây là quan hệ về khả năng đồng thời, không phải quan hệ về việc thông tin của sự kiện này có ảnh hưởng đến sự kiện kia.

| Quan hệ | Điều kiện | Hệ quả chính |
|---|---|---|
| Độc lập | $P(A \cap B)=P(A)P(B)$ | Có thể cùng xảy ra |
| Xung khắc | $A \cap B=\varnothing$ | Không thể cùng xảy ra |
| Kéo theo | $A \subseteq B$ | $P(A)\leq P(B)$ |
| Bù nhau | $B=A^c$ | Xung khắc và hợp bằng $\Omega$ |

### 5.4. Sơ đồ lựa chọn phép tính

```mermaid
flowchart TD
A["Câu hỏi về A và B"] --> B["Ít nhất một xảy ra"]
A --> C["Cả hai xảy ra"]
A --> D["A không xảy ra"]
B --> E["Tính P A hợp B"]
C --> F["Kiểm tra độc lập rồi dùng quy tắc nhân"]
D --> G["Tính 1 trừ P A"]
```

## 6. Giải thích chi tiết

Hãy hình dung mỗi sự kiện là một vùng trong không gian kết quả. Hợp phủ vùng A, vùng B và phần chồng nhau; giao chỉ là vùng chồng nhau. Khi hai vùng không chồng, chúng xung khắc. Khi chúng chồng, hợp không thể tính bằng tổng xác suất đơn giản nếu không trừ giao.

Giả sử tung một con xúc xắc cân bằng một lần. Gọi A là “ra số chẵn” và B là “ra số lớn hơn 3”. Theo tính tay, $A=\{2,4,6\}$, $B=\{4,5,6\}$, và $A\cap B=\{4,6\}$. Khi đó $P(A)=3/6$, $P(B)=3/6$, $P(A\cap B)=2/6$; quy tắc cộng cho $P(A\cup B)=4/6$. Hai sự kiện không xung khắc vì có thể cùng xảy ra.

> [!TIP] Mẹo đếm
> Với tập hữu hạn, hãy liệt kê vùng giao trước. Dùng $|A\cup B|=|A|+|B|-|A\cap B|$ để tránh đếm các phần tử chung hai lần.

Độc lập cần được kiểm tra bằng xác suất giao, không thể kết luận chỉ từ tên gọi hay trực giác. Trong ví dụ xúc xắc vừa rồi, $P(A)P(B)=1/4$ còn $P(A\cap B)=1/3$, nên A và B không độc lập. Nếu tung đồng xu và đổ xúc xắc trong hai phép thử độc lập, A là đồng xu ra ngửa, B là xúc xắc ra mặt 6; khi các kết quả cơ bản đều khả năng như nhau, xác suất giao là $1/4\times1/6=1/24$, nên hai sự kiện độc lập.

> [!WARNING] Đừng nhầm lẫn
> Nếu A và B đều có xác suất dương và xung khắc, thì $P(A\cap B)=0$ nhưng $P(A)P(B)>0$. Vì vậy chúng không độc lập. Trường hợp một sự kiện có xác suất 0 là ngoại lệ toán học.

Các câu hỏi như “thắng Poker” và “thắng phỏm” không đủ dữ kiện để phán định độc lập: cần mô tả phép thử và cơ chế kết quả, rồi kiểm tra quy tắc tích. Tương tự, “bạn đẹp trai” và “bạn có người yêu” không thể đánh giá độc lập chỉ từ hai nhãn; hơn nữa cách định nghĩa và dữ liệu cần được làm rõ. Không nên suy ra quan hệ xác suất từ định kiến.

**Sự kiện bù** thường hữu ích khi tính trực tiếp một sự kiện khó nhưng phần không xảy ra dễ mô tả. Nếu A là “có ít nhất một cảnh báo”, phần bù là “không có cảnh báo nào”; xác suất A bằng một trừ xác suất phần bù. Công thức này không yêu cầu A có xác suất đều hay các kết quả sơ cấp đồng khả năng.

## 7. Ví dụ minh họa

Giả sử một lớp có 40 học sinh; 20 em biết chơi LoL, 15 em biết chơi CSGO, và 30 em biết chơi ít nhất một trong hai trò. Hỏi có bao nhiêu em biết chơi cả hai?

Gọi A là nhóm biết chơi LoL, B là nhóm biết chơi CSGO. “Ít nhất một” là hợp $A\cup B$. Thay số vào công thức đếm hợp:

$$|A\cap B|=|A|+|B|-|A\cup B|=20+15-30=5.$$

Vậy có 5 học sinh biết chơi cả hai trò (tính tay). Số học sinh 40 không làm thay đổi phép trừ giao; nó cho biết tổng quy mô lớp và giúp thấy rằng 10 em không biết chơi trò nào trong hai trò, vì $40-30=10$ (tính tay). Không thể coi hai nhóm độc lập chỉ dựa trên ba con số này; độc lập là điều kiện xác suất cần kiểm tra riêng.

## 8. Thực hành

Giả sử trong một nhóm 30 người, 18 người dùng ứng dụng A, 12 người dùng ứng dụng B, và 24 người dùng ít nhất một ứng dụng. Tính số người dùng cả hai và số người không dùng ứng dụng nào trong hai ứng dụng.

- [ ] Gọi rõ hai tập sự kiện hoặc nhóm.
- [ ] Dùng công thức hợp để tìm giao.
- [ ] Dùng phần bù trong tổng số 30 để tìm số không thuộc hợp.
- [ ] Nêu vì sao không thể từ số người dùng riêng lẻ kết luận độc lập.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Giao có $18+12-24=6$ người (tính tay). Không dùng ứng dụng nào có $30-24=6$ người (tính tay). Hai số về kích thước tập chưa đủ để khẳng định độc lập; cần so sánh xác suất giao với tích xác suất riêng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm hợp với giao** — “A hoặc B” là hợp, “A và B” là giao.
- **Nhầm độc lập với xung khắc** — độc lập kiểm tra tích xác suất; xung khắc nghĩa là giao rỗng.
- **Cộng xác suất mà quên trừ giao** — quy tắc cộng tổng quát trừ phần bị đếm hai lần.
- **Nhầm phần bù với phủ định tùy ý** — phần bù gồm đúng các kết quả trong không gian mẫu không thuộc A.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả hợp và giao bằng một tình huống hai điều kiện có thể cùng xảy ra.
2. Hãy giải thích tại sao quy tắc cộng phải trừ phần giao.
3. Hãy nêu cách kiểm tra độc lập và một lý do khiến xung khắc khác độc lập.
4. Hãy viết một tình huống mà tính xác suất phần bù đơn giản hơn tính trực tiếp.

## 11. Câu hỏi ôn tập

### Câu 1

Sự kiện $A\cup B$ có nghĩa gì?

A. A và B đều phải xảy ra  
B. Ít nhất một trong A hoặc B xảy ra  
C. A xảy ra nhưng B không xảy ra  
D. A và B không thể cùng xảy ra  

**Đáp án:** B. **Giải thích:** Hợp bao gồm kết quả thuộc A hoặc B hoặc cả hai; A chỉ mô tả giao, C là một phần riêng của A, D là xung khắc.

### Câu 2

Sự kiện $A^c$ biểu diễn điều gì?

A. A xảy ra đồng thời với mọi sự kiện khác  
B. A và phần bù cùng xảy ra  
C. Các kết quả trong không gian mẫu mà A không xảy ra  
D. Một sự kiện luôn có xác suất bằng 0  

**Đáp án:** C. **Giải thích:** Phần bù chứa các kết quả của không gian mẫu không thuộc A; A và phần bù xung khắc, còn xác suất sự kiện bất khả bằng 0.

### Câu 3

Nếu $A\subseteq B$, kết luận nào đúng?

A. $P(A)\leq P(B)$  
B. $P(A)>P(B)$  
C. A và B chắc chắn xung khắc  
D. B chắc chắn là phần bù của A  

**Đáp án:** A. **Giải thích:** Mọi kết quả của A nằm trong B nên B có xác suất ít nhất bằng A; bao hàm không hàm ý xung khắc hay bù nhau.

### Câu 4

Giả sử $P(A)=0.4$, $P(B)=0.5$ và $P(A\cap B)=0.2$. Quan hệ nào được xác nhận?

A. A và B xung khắc  
B. A kéo theo B  
C. B là phần bù của A  
D. A và B độc lập  

**Đáp án:** D. **Giải thích:** Tích hai xác suất riêng là $0.4\times0.5=0.2$, bằng xác suất giao; giao khác 0 nên không xung khắc, và số liệu không xác nhận bao hàm hay bù.

### Câu 5

(chọn nhiều) Hai sự kiện A và B xung khắc có những tính chất nào?

A. $A\cap B=\varnothing$  
B. Chúng không thể cùng xảy ra  
C. $P(A\cap B)=P(A)P(B)$ trong mọi trường hợp  
D. $P(A\cup B)=P(A)+P(B)$  

**Đáp án:** A, B, D. **Giải thích:** Giao rỗng nghĩa là không thể đồng thời xảy ra và quy tắc cộng rút gọn thành tổng; công thức độc lập ở C không đúng trong mọi trường hợp.

### Câu 6

Đúng hay sai: Nếu A và B xung khắc, đồng thời cả hai có xác suất dương, thì A và B độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Giao có xác suất 0, còn tích hai xác suất dương lớn hơn 0, nên điều kiện độc lập không thỏa.

### Câu 7

Một lớp có 40 học sinh; 20 em biết chơi LoL, 15 em biết chơi CSGO và 30 em biết chơi ít nhất một trong hai trò. Có bao nhiêu em biết chơi cả hai?

**Đáp án:** Có 5 học sinh biết chơi cả hai trò. Vì số học sinh trong hợp bằng tổng hai nhóm trừ số thuộc giao, nên giao có $20+15-30=5$ em (tính tay).

### Câu 8

Nêu một cách kiểm tra hai sự kiện độc lập và giải thích khác biệt giữa độc lập với xung khắc.

**Đáp án:** Kiểm tra xem $P(A\cap B)=P(A)P(B)$ có đúng hay không. Độc lập nói rằng việc xảy ra cùng nhau tuân theo tích xác suất riêng, còn xung khắc nói rằng chúng không thể cùng xảy ra.

## 12. Tóm tắt kiến thức

- Hợp $A\cup B$ là ít nhất một sự kiện xảy ra; giao $A\cap B$ là cả hai cùng xảy ra.
- Quy tắc cộng tổng quát là $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.
- Phần bù có xác suất $P(A^c)=1-P(A)$; bao hàm $A\subseteq B$ kéo theo $P(A)\leq P(B)$.
- Độc lập thỏa $P(A\cap B)=P(A)P(B)$; xung khắc có giao rỗng.
- Hai sự kiện xung khắc có xác suất dương không độc lập.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Set operations in probability; independent events; mutually exclusive events.

## 14. Bài học tiếp theo

Học [Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes](./03-xac-suat-co-dieu-kien-quy-tac-nhan-xac-suat-toan.md) để mô tả xác suất khi đã biết một sự kiện xảy ra và cập nhật nhận định theo thông tin mới.
