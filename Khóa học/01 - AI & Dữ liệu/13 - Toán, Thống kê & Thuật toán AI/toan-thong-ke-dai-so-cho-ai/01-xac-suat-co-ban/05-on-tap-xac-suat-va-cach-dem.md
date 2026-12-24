---
id: "mathai--05"
title: "Ôn tập: Xác suất và cách đếm"
description: "Bạn sẽ hệ thống hóa khái niệm xác suất, phân biệt quan hệ giữa các sự kiện và giải bài toán đếm, xác suất cơ bản."
order: 5
duration: 30
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "cách-đếm", "sự-kiện"]
objectives:
  - "Giải thích phép thử, kết cục, sự kiện và không gian mẫu bằng ví dụ."
  - "So sánh sự kiện độc lập, xung khắc và đối lập."
  - "Vận dụng quy tắc cộng, xác suất có điều kiện và quy tắc đếm để giải bài tập."
  - "Kiểm tra giả định đồng khả năng trước khi dùng tỷ số số kết cục."
prerequisites:
  - "Quy tắc đếm và tổ hợp cho bài toán xác suất"
assessment: true
---

# Ôn tập: Xác suất và cách đếm
> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập nối cách mô tả phép thử và sự kiện với các phép toán xác suất, xác suất có điều kiện và phép đếm. Khi phân biệt đúng cấu trúc của bài toán, ta tránh đếm trùng và chọn đúng công thức.

## 1. Tổng quan

Module này bắt đầu từ việc mô tả một phép thử: điều gì được thực hiện, những kết quả nào có thể xảy ra và ta quan tâm đến sự kiện nào. Sau đó, ta dùng phép hợp, giao và phần bù để biểu diễn quan hệ giữa các sự kiện. Xác suất có điều kiện cho biết xác suất của một sự kiện khi thông tin về sự kiện khác đã được biết. Cuối module, các quy tắc đếm giúp tính số kết cục mà không cần liệt kê từng trường hợp.

Bài này giúp bạn gom các ý đó thành một quy trình giải: xác định phép thử và không gian mẫu; biểu diễn sự kiện; kiểm tra độc lập, xung khắc hay đối lập; rồi chọn công thức phù hợp. Xác suất bằng tỷ số số kết cục thuận lợi trên tổng số kết cục chỉ dùng được khi các kết cục trong không gian mẫu là đồng khả năng.

## 2. Mục tiêu học tập

- [ ] Giải thích phép thử, kết cục, sự kiện và không gian mẫu bằng ví dụ.
- [ ] So sánh sự kiện độc lập, xung khắc và đối lập.
- [ ] Vận dụng quy tắc cộng, xác suất có điều kiện và quy tắc đếm để giải bài tập.
- [ ] Kiểm tra giả định đồng khả năng trước khi dùng tỷ số số kết cục.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Phép thử, không gian mẫu và cách mô tả sự kiện](./01-phep-thu-khong-gian-mau-va-cach-mo-ta-su-kien.md) để ôn ký hiệu và cách xác định kết cục. [Phép toán tập hợp của sự kiện, độc lập, xung khắc và sự kiện bù](./02-phep-toan-tap-hop-cua-su-kien-doc-lap-xung-khac-va.md) nhắc lại các quan hệ quan trọng. [Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes](./03-xac-suat-co-dieu-kien-quy-tac-nhan-xac-suat-toan.md) giúp bạn đọc xác suất khi có thông tin. Bài liền trước là [Quy tắc đếm và tổ hợp cho bài toán xác suất](./04-quy-tac-dem-va-to-hop-cho-bai-toan-xac-suat.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Phép thử"] --> B["Kết cục"]
B --> C["Không gian mẫu"]
C --> D["Sự kiện"]
D --> E["Hợp giao và bù"]
D --> F["Độc lập và xung khắc"]
D --> G["Xác suất có điều kiện"]
C --> H["Quy tắc đếm"]
H --> I["Xác suất"]
E --> I
F --> I
G --> I
```

Phép thử tạo ra một kết cục; tập hợp mọi kết cục có thể xảy ra là không gian mẫu. Sự kiện là tập con của không gian mẫu, nên ta có thể dùng phép hợp, giao và bù để mô tả quan hệ giữa các sự kiện. Độc lập và xung khắc là hai quan hệ khác nhau: độc lập nói về ảnh hưởng xác suất, còn xung khắc nói hai sự kiện không thể cùng xảy ra. Khi có thông tin mới, xác suất có điều kiện cập nhật không gian đang xét. Quy tắc đếm hỗ trợ tính tổng số kết cục và số kết cục thuận lợi.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Experiment** (phép thử) | Thực hiện một quy trình hoặc nhóm điều kiện để quan sát kết quả. | Tung một con xúc xắc. |
| **Outcome** (kết cục) | Một kết quả cụ thể của phép thử. | Mặt 4 xuất hiện. |
| **Event** (sự kiện) | Tập hợp một hay nhiều kết cục mà ta quan tâm. | Ra mặt chẵn. |
| **Sample space** (không gian mẫu) | Tập hợp tất cả kết cục có thể xảy ra của phép thử, ký hiệu thường dùng là $\Omega$. | Với xúc xắc chuẩn, $\Omega=\{1,2,3,4,5,6\}$. |
| Sự kiện tất yếu | Sự kiện chắc chắn xảy ra, tương ứng với toàn bộ không gian mẫu $\Omega$. | Kết quả xúc xắc là một số từ 1 đến 6. |
| Sự kiện bất khả | Sự kiện không thể xảy ra, ký hiệu $\varnothing$. | Xúc xắc chuẩn ra mặt 8. |
| Sự kiện ngẫu nhiên | Sự kiện có thể xảy ra hoặc không xảy ra. | Xúc xắc ra số lớn hơn 4. |
| Sự kiện sơ cấp | Sự kiện gồm một kết cục đơn lẻ, không thể chia nhỏ thành các kết cục khác trong mô hình. | Ra đúng mặt 2. |
| **Union** (hợp) | $A\cup B$ xảy ra khi ít nhất một trong hai sự kiện xảy ra. | Ra số chẵn hoặc số lớn hơn 4. |
| **Intersection** (giao) | $A\cap B$ xảy ra khi cả hai sự kiện cùng xảy ra. | Vừa chẵn vừa lớn hơn 4. |
| **Subset** (tập con, quan hệ kéo theo) | $A\subseteq B$ nghĩa là mỗi khi $A$ xảy ra thì $B$ cũng xảy ra. | Ra mặt 6 kéo theo ra số chẵn. |
| **Independent events** (sự kiện độc lập) | Việc biết sự kiện kia xảy ra không làm đổi xác suất; $P(A\cap B)=P(A)P(B)$. | Tung đồng xu và xúc xắc công bằng trong hai phép thử riêng. |
| **Mutually exclusive** (sự kiện xung khắc) | Hai sự kiện không thể cùng xảy ra; $A\cap B=\varnothing$. | Một lượt tung xúc xắc, “ra 1” và “ra 6”. |
| **Complementary event** (sự kiện đối lập/bù) | $\bar A$ gồm mọi kết cục không thuộc $A$; $A\cap\bar A=\varnothing$ và $A\cup\bar A=\Omega$. | “Ra số chẵn” và “ra số lẻ”. |
| **Conditional probability** (xác suất có điều kiện) | $P(A\mid B)$ là xác suất của $A$ khi đã biết $B$ xảy ra; nếu $P(B)>0$, bằng $P(A\cap B)/P(B)$. | Biết xúc xắc ra số chẵn, xét xác suất ra số chia hết cho 3. |
| Quy tắc cộng xác suất | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$; nếu xung khắc thì giao bằng 0. | Cộng xác suất ra chẵn và ra lớn hơn 4, rồi trừ phần giao. |
| Quy tắc đếm | Quy tắc cộng dùng cho các nhánh loại trừ nhau; quy tắc nhân dùng cho các bước liên tiếp. | Hai lựa chọn áo và ba lựa chọn quần tạo $2\times3$ bộ. |

Với xúc xắc chuẩn, đặt $A$ là ra mặt chẵn và $B$ là ra mặt chia hết cho 3. Khi đã biết $A$, các khả năng còn lại là $\{2,4,6\}$; trong đó chỉ có 6 thuộc $B$. Vì thế $P(B\mid A)=1/3$. Đây là xác suất có điều kiện, không phải xác suất giao ban đầu.

## 6. Ví dụ minh họa

### Ví dụ 1: Hợp của hai sự kiện

Giả sử một lớp có 40 học sinh, 20 em biết chơi trò X, 15 em biết chơi trò Y, và 30 em biết ít nhất một trò. Gọi hai nhóm tương ứng là $A$ và $B$. Theo công thức hợp:

$$P(A\text{ theo số lượng})+P(B\text{ theo số lượng})-|A\cap B|=|A\cup B|.$$

Do đó số học sinh biết cả hai trò là $20+15-30=5$ (tính tay). Không thể cộng 20 và 15 rồi kết luận có 35 em khác nhau, vì nhóm giao bị đếm hai lần. Cũng không lấy 30 trừ 20, vì cách đó chỉ cho số em biết Y nhưng chưa tách phần giao.

### Ví dụ 2: Điều kiện làm đổi không gian đang xét

Giả sử biết một con xúc xắc ra mặt chẵn. Không gian có điều kiện chỉ còn $\{2,4,6\}$, chứ không còn cả sáu mặt. Trong số đó, chỉ mặt 6 chia hết cho 3, nên xác suất là $1/3$. Chia số kết cục thuận lợi cho 6 sẽ cho $1/6$, nhưng đó là xác suất không điều kiện và trả lời một câu hỏi khác.

### Ví dụ 3: Độc lập không đồng nghĩa xung khắc

Giả sử tung đồng xu và xúc xắc trong hai phép thử riêng. Sự kiện đồng xu ngửa có xác suất $1/2$, sự kiện xúc xắc ra 6 có xác suất $1/6$, và xác suất cùng xảy ra là $1/12=(1/2)(1/6)$; vậy hai sự kiện độc lập. Chúng không xung khắc vì vẫn có kết cục cả hai cùng xảy ra. Hai sự kiện xung khắc có giao rỗng; nếu cả hai có xác suất dương thì chúng không độc lập.

## 7. Những lỗi thường gặp

- **Độc lập và xung khắc:** độc lập nghĩa là xác suất đồng thời bằng tích xác suất riêng; xung khắc nghĩa là không thể cùng xảy ra. Đừng dùng hai từ như đồng nghĩa.
- **Xung khắc và đối lập:** hai sự kiện đối lập vừa xung khắc vừa bao phủ toàn bộ không gian mẫu. Hai sự kiện xung khắc bất kỳ không nhất thiết bao phủ mọi khả năng.
- **Hợp và giao:** hợp là “A hoặc B hoặc cả hai”; giao là “A và B cùng lúc”.
- **Xác suất có điều kiện và xác suất giao:** $P(A\mid B)$ xét trong phạm vi B; $P(A\cap B)$ xét phần cùng xảy ra trên toàn bộ không gian mẫu.
- **Đếm phần giao:** khi cộng số phần tử hai nhóm để tính hợp, phải trừ phần giao một lần.
- **Tỷ số đếm và xác suất:** số kết cục thuận lợi chia tổng số kết cục chỉ cho xác suất khi các kết cục đồng khả năng.
- **Ngôn ngữ đời thường:** hai sự kiện có vẻ liên quan không tự động chứng minh quan hệ xác suất. Cần định nghĩa phép thử, mô hình và xác suất tương ứng trước khi kết luận.

## 8. Câu hỏi ôn tập

### Câu 1

Một lần tung xúc xắc chuẩn được xem là gì?

A. Một phép thử  
B. Một không gian mẫu  
C. Một xác suất có điều kiện  
D. Một sự kiện đối lập  

**Đáp án:** A. **Giải thích:** Hành động tung và quan sát kết quả là phép thử; các lựa chọn còn lại là tập kết quả hoặc quan hệ xác suất.

### Câu 2

Với một lần tung xúc xắc chuẩn, tập $\{2,4,6\}$ biểu diễn sự kiện nào?

A. Ra số nguyên tố  
B. Ra số chẵn  
C. Ra số nhỏ hơn 2  
D. Ra số chia hết cho 3  

**Đáp án:** B. **Giải thích:** Các mặt 2, 4, 6 là đúng các kết cục chẵn.

### Câu 3

Đúng hay sai: nếu $A\subseteq B$ thì mỗi lần A xảy ra, B cũng xảy ra.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây chính là ý nghĩa của quan hệ tập con giữa hai sự kiện.

### Câu 4

Nếu $P(A)=0.4$, $P(B)=0.5$ và $P(A\cap B)=0.2$, thì $P(A\cup B)$ bằng bao nhiêu?

A. 0.9  
B. 0.2  
C. 0.7  
D. 0.1  

**Đáp án:** C. **Giải thích:** Áp dụng quy tắc cộng: $0.4+0.5-0.2=0.7$.

### Câu 5

Đúng hay sai: hai sự kiện xung khắc có giao bằng không, nên nếu mỗi sự kiện có xác suất dương thì chúng độc lập.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Với xác suất dương, tích xác suất riêng dương nhưng xác suất giao bằng không, trái điều kiện độc lập.

### Câu 6

Một con xúc xắc chuẩn đã cho kết quả chẵn. Xác suất kết quả đó chia hết cho 3 là bao nhiêu?

A. $1/6$  
B. $1/2$  
C. $2/3$  
D. $1/3$  

**Đáp án:** D. **Giải thích:** Trong ba khả năng chẵn 2, 4, 6 chỉ có 6 chia hết cho 3; $1/6$ dùng mẫu số toàn bộ xúc xắc thay vì điều kiện đã cho.

### Câu 7

Trong một nhóm, 20 người thuộc nhóm A, 15 người thuộc nhóm B, và 30 người thuộc ít nhất một trong hai nhóm. Có bao nhiêu người thuộc cả A và B?

A. 5  
B. 10  
C. 15  
D. 35  

**Đáp án:** A. **Giải thích:** Theo công thức hợp, giao có kích thước $20+15-30=5$; 35 là tổng chưa loại phần đếm trùng.

### Câu 8

Một con xúc xắc được tung một lần. A là sự kiện “ra số chẵn”, B là “ra số chia hết cho 3”. Giao $A\cap B$ gồm kết cục nào?

A. $\{2,4\}$  
B. $\{6\}$  
C. $\{3,5\}$  
D. $\{2,3,4,6\}$  

**Đáp án:** B. **Giải thích:** Chỉ mặt 6 vừa chẵn vừa chia hết cho 3.

### Câu 9

Đúng hay sai: hai sự kiện đối lập luôn xung khắc và hợp của chúng là toàn bộ không gian mẫu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sự kiện và phần bù không thể cùng xảy ra, đồng thời bao phủ mọi kết cục.

### Câu 10

Giả sử một cửa hàng cho khách chọn một trong hai kiểu hộp và một trong ba màu nhãn. Nếu mỗi lựa chọn kiểu hộp đều ghép được với mọi màu nhãn, có bao nhiêu phương án?

A. 5  
B. 6  
C. 3  
D. 2  

**Đáp án:** B. **Giải thích:** Hai bước lựa chọn kết hợp độc lập về khả năng ghép, nên quy tắc nhân cho $2\times3=6$ phương án.

### Câu 11

Một lần tung đồng xu và một lần tung xúc xắc được thực hiện riêng. A là “đồng xu ngửa”, B là “xúc xắc ra 6”. (chọn nhiều) Chọn các phát biểu đúng.

A. A và B có thể cùng xảy ra.  
B. A và B xung khắc.  
C. Xác suất đồng thời bằng tích xác suất riêng trong mô hình công bằng.  
D. Biết A xảy ra làm xúc xắc chắc chắn ra 6.  

**Đáp án:** A, C. **Giải thích:** Hai kết quả có thể cùng xuất hiện và hai phép thử riêng độc lập; chúng không xung khắc, và A không quyết định kết quả xúc xắc.

### Câu 12

Nêu khác biệt giữa sự kiện xung khắc và sự kiện đối lập.

**Đáp án:** Hai sự kiện xung khắc không thể cùng xảy ra. Hai sự kiện đối lập còn bao phủ toàn bộ không gian mẫu, nên một trong hai nhất định xảy ra.

### Câu 13

Khi nào có thể tính xác suất bằng số kết cục thuận lợi chia cho tổng số kết cục?

**Đáp án:** Khi không gian mẫu hữu hạn và các kết cục là đồng khả năng. Nếu các kết cục có xác suất khác nhau thì phải cộng xác suất của các kết cục thuận lợi thay vì chỉ đếm.

### Câu 14

Một người nói “hai sự kiện có liên quan trong đời sống nên chắc chắn độc lập”. Hãy chỉ ra vấn đề trong lập luận.

**Đáp án:** Lập luận nhầm nghĩa của độc lập. Cần kiểm tra $P(A\cap B)=P(A)P(B)$ hoặc xem xác suất của một sự kiện có đổi khi biết sự kiện kia hay không; cảm giác liên quan không đủ để kết luận.

## 9. Tóm tắt kiến thức

- Phép thử tạo ra kết cục; không gian mẫu chứa mọi kết cục có thể; sự kiện là một tập con của không gian mẫu.
- Hợp là xảy ra ít nhất một sự kiện, giao là cùng xảy ra, còn phần bù là không xảy ra sự kiện đã xét.
- Xung khắc nghĩa là giao rỗng; đối lập là xung khắc và hợp bằng toàn bộ không gian mẫu.
- Độc lập được nhận biết qua $P(A\cap B)=P(A)P(B)$, không phải qua việc hai sự kiện có vẻ tách biệt.
- Xác suất có điều kiện thu hẹp phạm vi vào sự kiện đã biết; quy tắc cộng cần trừ phần giao.
- Dùng tỷ số đếm để tính xác suất khi các kết cục đồng khả năng; dùng quy tắc cộng hoặc nhân để đếm theo cấu trúc bài toán.

## 10. Bài học tiếp theo

[Biến ngẫu nhiên, bảng phân phối và các đặc trưng mô tả](../02-bien-ngau-nhien-va-phan-phoi/01-bien-ngau-nhien-bang-phan-phoi-va-cac-dac-trung-mo.md) chuyển từ sự kiện sang đại lượng số gắn với kết quả của phép thử.
