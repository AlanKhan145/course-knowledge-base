---
id: "mathai--03"
title: "Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes"
description: "Giải thích xác suất có điều kiện, tính xác suất qua nhiều bước và cập nhật niềm tin bằng công thức Bayes."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["xác-suất", "xác-suất-có-điều-kiện", "bayes"]
objectives:
  - "Giải thích xác suất có điều kiện và diễn giải đúng ký hiệu P(A|B)."
  - "Vận dụng quy tắc nhân để tính xác suất giao của các sự kiện."
  - "Tính xác suất toàn phần từ các trường hợp phân hoạch và áp dụng công thức Bayes."
  - "Phân biệt sự kiện xung khắc với sự kiện đối lập qua ví dụ."
prerequisites:
  - "Bài trước: Phép toán tập hợp của sự kiện, độc lập, xung khắc và sự kiện bù"
assessment: true
---

# Xác suất có điều kiện, quy tắc nhân, xác suất toàn phần và Bayes

> [!SUMMARY] Tóm tắt nhanh
> Xác suất có điều kiện trả lời câu hỏi khi đã biết một sự kiện xảy ra; quy tắc nhân, xác suất toàn phần và Bayes giúp ghép hoặc đảo chiều các thông tin xác suất.

## 1. Tổng quan

Trong nhiều tình huống, ta không còn xét toàn bộ khả năng ban đầu mà chỉ xét các khả năng phù hợp với thông tin mới. Chẳng hạn, biết một kết quả gieo xúc xắc là số chẵn thì không gian khả năng chỉ còn ba mặt. Bài này nối các phép toán sự kiện đã học với những phép tính xác suất có điều kiện và nhiều giai đoạn. Các công thức này là nền tảng để đọc dữ liệu phân nhóm, đánh giá tín hiệu và hiểu cách niềm tin thay đổi khi có bằng chứng.

## 2. Mục tiêu học tập

- [ ] Giải thích xác suất có điều kiện và diễn giải đúng ký hiệu $P(A\mid B)$.
- [ ] Vận dụng quy tắc nhân để tính xác suất giao của các sự kiện.
- [ ] Tính xác suất toàn phần từ các trường hợp phân hoạch và áp dụng công thức Bayes.
- [ ] Phân biệt sự kiện xung khắc với sự kiện đối lập qua ví dụ.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Phép toán tập hợp của sự kiện, độc lập, xung khắc và sự kiện bù](./02-phep-toan-tap-hop-cua-su-kien-doc-lap-xung-khac-va.md). Hai ý cần nhớ: $A\cap B$ nghĩa là cả $A$ lẫn $B$ xảy ra; $A\cup B$ nghĩa là ít nhất một trong hai xảy ra. Hai sự kiện xung khắc không thể xảy ra cùng lúc, còn hai sự kiện đối lập vừa xung khắc vừa bao phủ toàn bộ khả năng.

## 4. Thử đoán trước

1. Một lần gieo xúc xắc cho kết quả chẵn. Trong các mặt còn lại, có bao nhiêu mặt chia hết cho 3?
2. Nếu biết một người được chọn là độc thân, mẫu số của xác suất “là nam” nên là tổng số người hay số người độc thân?
3. Khi biết kết quả quan sát, vì sao xác suất của nguyên nhân có thể khác xác suất của kết quả khi biết nguyên nhân?

## 5. Kiến thức cốt lõi

### 5.1. Xung khắc và đối lập

Hai sự kiện $A$ và $B$ **xung khắc** (mutually exclusive) nếu chúng không thể cùng xảy ra: $A\cap B=\varnothing$, nên $P(A\cap B)=0$. Ví dụ, trong cùng một kỳ giải, “phe người thắng” và “phe sói thắng” là hai kết quả loại trừ nhau nếu chỉ có đúng một phe chiến thắng.

Hai sự kiện **đối lập/bù** có quan hệ mạnh hơn. Sự kiện bù của $A$, ký hiệu $\bar A$, là “$A$ không xảy ra”; ta có $P(A\cap\bar A)=0$ và $P(A\cup\bar A)=1$. Vì vậy mọi cặp đối lập đều xung khắc, nhưng hai sự kiện xung khắc chưa chắc đối lập: có thể còn khả năng thứ ba.

Ví dụ “Ronaldo vô địch World Cup với Bồ Đào Nha” và “Messi vô địch World Cup với Argentina” là xung khắc trong cùng một kỳ World Cup, vì chỉ có một đội vô địch. Chúng không phải hai sự kiện đối lập: cả hai đều có thể không xảy ra. “Messi vô địch World Cup” và “Messi không vô địch World Cup” mới là một cặp đối lập.

### 5.2. Định lý cộng xác suất

Với hai sự kiện bất kỳ:

$$P(A\cup B)=P(A)+P(B)-P(A\cap B).$$

Phần giao bị trừ đi vì nếu cộng riêng $P(A)$ và $P(B)$ thì các kết quả thuộc cả hai bị đếm hai lần. Nếu $A$ và $B$ xung khắc, $P(A\cap B)=0$, nên công thức rút gọn thành $P(A\cup B)=P(A)+P(B)$.

### 5.3. Xác suất có điều kiện

**Conditional probability** (xác suất có điều kiện) $P(A\mid B)$ là xác suất $A$ xảy ra khi đã biết $B$ xảy ra. Với $P(B)>0$:

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}.$$

Thông tin $B$ làm thay đổi tập kết quả đang xét. Ví dụ minh họa: gieo một xúc xắc cân bằng. Gọi $A$ là “ra mặt chia hết cho 3” và $B$ là “ra mặt chẵn”. Khi biết mặt chẵn, các khả năng là $\{2,4,6\}$; chỉ có mặt 6 thuộc $A$. Do đó $P(A\mid B)=1/3$ (tính tay).

### 5.4. Quy tắc nhân

Từ định nghĩa xác suất có điều kiện, ta suy ra **quy tắc nhân**:

$$P(A\cap B)=P(B)P(A\mid B)=P(A)P(B\mid A).$$

Nó hữu ích khi một kết quả gồm nhiều bước. Với ba sự kiện, chẳng hạn:

$$P(A\cap B\cap C)=P(A)P(B\mid A)P(C\mid A\cap B).$$

Nếu $A$ và $B$ độc lập, việc biết $A$ không đổi xác suất của $B$, nên $P(B\mid A)=P(B)$ và quy tắc nhân trở thành $P(A\cap B)=P(A)P(B)$. Không được tự dùng dạng rút gọn này nếu chưa có độc lập.

### 5.5. Xác suất toàn phần và Bayes

Giả sử các sự kiện $B_1,\ldots,B_k$ chia toàn bộ không gian mẫu thành các nhóm rời nhau, tức mỗi kết quả thuộc đúng một nhóm. Khi đó:

$$P(A)=\sum_{i=1}^{k}P(A\mid B_i)P(B_i).$$

Đây là **law of total probability** (định luật xác suất toàn phần): tính xác suất $A$ bằng cách cộng xác suất $A$ trong từng nhóm, có trọng số theo xác suất của nhóm đó.

**Bayes’ theorem** (định lý Bayes) đảo chiều điều kiện:

$$P(B_j\mid A)=\frac{P(A\mid B_j)P(B_j)}{P(A)}.$$

Mẫu số thường được tính bằng xác suất toàn phần. Sơ đồ luồng tính:

```mermaid
flowchart LR
    A["Chia trường hợp B_i"] --> B["Tính P(A|B_i)P(B_i)"]
    B --> C["Cộng thành P(A)"]
    C --> D["Dùng Bayes để tính P(B_j|A)"]
```

## 6. Giải thích chi tiết

Điều kiện hóa giống như phóng to vào một vùng của không gian mẫu. Khi biết $B$, các kết quả ngoài $B$ không còn được xét; các xác suất bên trong vùng đó được chuẩn hóa để tổng bằng 1. Vì thế thứ tự điều kiện quan trọng: $P(A\mid B)$ hỏi xác suất $A$ trong nhóm $B$, trong khi $P(B\mid A)$ hỏi xác suất $B$ trong nhóm $A$.

Bayes đặc biệt hữu ích khi ta biết “nếu nguyên nhân là nhóm này, khả năng quan sát bằng bao nhiêu” nhưng lại cần hỏi “sau khi quan sát, khả năng nguyên nhân thuộc nhóm này là bao nhiêu”. Phải cân nhắc cả độ thường gặp ban đầu $P(B_j)$ lẫn mức phù hợp của bằng chứng $P(A\mid B_j)$.

> [!TIP] Mẹo
> Vẽ cây xác suất khi có nhiều bước. Nhân dọc theo một nhánh để lấy xác suất đồng thời; cộng các nhánh rời nhau để lấy xác suất của nhiều cách dẫn đến cùng kết quả.

> [!WARNING] Cảnh báo
> Mẫu số của $P(A\mid B)$ là $P(B)$, không phải $P(A)$. Chỉ dùng công thức khi $P(B)>0$; điều kiện có xác suất bằng 0 cần được xử lý bằng khung lý thuyết phù hợp hơn.

> [!NOTE] Ghi chú
> “Độc lập” không đồng nghĩa với “xung khắc”. Hai sự kiện xung khắc có xác suất dương thường phụ thuộc nhau: nếu một sự kiện đã xảy ra thì sự kiện kia chắc chắn không xảy ra.

## 7. Ví dụ minh họa

Giả sử một nhóm có 12 người: 5 nam, 7 nữ; có 8 người độc thân; trong đó 3 nam đã kết hôn. Chọn ngẫu nhiên một người và đã biết người đó độc thân. Tìm xác suất người ấy là nam.

**Bước 1.** Có $5-3=2$ nam độc thân. Đây là giao của hai điều kiện “nam” và “độc thân”.

**Bước 2.** Vì đã biết người được chọn độc thân, mẫu số là 8 người độc thân, không phải 12 người trong nhóm.

**Bước 3.** Áp dụng định nghĩa:

$$P(\text{nam}\mid\text{độc thân})=\frac{2}{8}=\frac{1}{4}.$$

Vậy xác suất là $1/4$ (tính tay). Thông tin “độc thân” đã thu hẹp nhóm ứng viên; ta đếm nam trong nhóm thu hẹp đó.

## 8. Thực hành

Một hộp có 10 thẻ, trong đó 4 thẻ xanh; có 3 thẻ mang dấu sao và 2 thẻ vừa xanh vừa mang dấu sao. Rút ngẫu nhiên một thẻ. Gọi $X$ là “thẻ xanh”, $S$ là “thẻ có dấu sao”. Tính $P(X\mid S)$, rồi nêu mẫu số và tử số đã dùng.

- [ ] Xác định số thẻ thuộc điều kiện $S$.
- [ ] Xác định số thẻ đồng thời thuộc $X$ và $S$.
- [ ] Chia số ở bước hai cho số ở bước một.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có 3 thẻ mang dấu sao, trong đó 2 thẻ vừa xanh vừa có dấu sao. Vì điều kiện là $S$, mẫu số là 3; tử số là 2. Do đó $P(X\mid S)=2/3$ (tính tay).

</details>

## 9. Những lỗi thường gặp

- **Nhầm xung khắc với đối lập** — xung khắc chỉ nói không cùng xảy ra; đối lập còn phải bao phủ mọi khả năng.
- **Nhầm $P(A\mid B)$ với $P(B\mid A)$** — điều kiện sau dấu gạch đứng xác định mẫu số và nhóm đang xét.
- **Nhầm quy tắc cộng với quy tắc nhân** — cộng mô tả “A hoặc B”, nhân mô tả “A và B” qua xác suất có điều kiện.
- **Nhầm độc lập với xung khắc** — độc lập nghĩa là một sự kiện không làm đổi xác suất sự kiện kia; xung khắc nghĩa là không thể cùng xảy ra.

## 10. Giải thích bằng lời của bạn

1. Hãy tự diễn giải $P(A\mid B)$ bằng một tình huống đời thường.
2. Vì sao mẫu số của xác suất có điều kiện là xác suất của điều kiện?
3. Hãy nói sự khác nhau giữa hai sự kiện xung khắc và hai sự kiện đối lập.
4. Bayes giúp trả lời dạng câu hỏi nào khi ta đã quan sát một bằng chứng?

## 11. Câu hỏi ôn tập

### Câu 1

Với $P(B)>0$, công thức đúng của xác suất có điều kiện là gì?

A. $P(A\mid B)=P(A\cap B)/P(B)$  
B. $P(A\mid B)=P(A)/P(B\cap A)$  
C. $P(A\mid B)=P(A)+P(B)$  
D. $P(A\mid B)=P(B)/P(A\cap B)$  

**Đáp án:** A. **Giải thích:** Điều kiện $B$ là mẫu số; các phương án khác đảo mẫu số hoặc dùng phép cộng không phù hợp.

### Câu 2

Một xúc xắc được biết đã ra mặt chẵn. Xác suất mặt đó chia hết cho 3 là bao nhiêu?

A. $1/2$  
B. $1/3$  
C. $2/3$  
D. $1/6$  

**Đáp án:** B. **Giải thích:** Ba mặt chẵn là 2, 4, 6 và chỉ có 6 chia hết cho 3.

### Câu 3

Hai sự kiện $A$ và $B$ xung khắc. Công thức nào đúng?

A. $P(A\cap B)=1$  
B. $P(A\cup B)=P(A)P(B)$  
C. $P(A\cap B)=0$  
D. $P(A\mid B)=P(A)$ trong mọi trường hợp  

**Đáp án:** C. **Giải thích:** Xung khắc nghĩa là giao rỗng nên xác suất giao bằng 0; điều đó không làm tích xác suất hay độc lập tự động đúng.

### Câu 4

Định luật xác suất toàn phần áp dụng khi các nhóm $B_i$ rời nhau và bao phủ mọi khả năng. Những biểu thức nào tính đúng $P(A)$? (chọn nhiều)

A. Cộng $P(A\mid B_i)P(B_i)$ qua mọi nhóm $i$.  
B. Cộng $P(A\cap B_i)$ qua mọi nhóm $i$.  
C. Chỉ lấy $P(A\mid B_1)$, bất kể nhóm khác.  
D. Lấy tích các xác suất $P(A\mid B_i)$.  

**Đáp án:** A, B. **Giải thích:** A là công thức xác suất toàn phần; B tương đương vì $P(A\cap B_i)=P(A\mid B_i)P(B_i)$. C bỏ các nhóm còn lại và D không phải quy tắc cộng nhánh.

### Câu 5

Đúng hay sai: Nếu hai sự kiện đối lập thì chúng xung khắc và hợp của chúng bao phủ toàn bộ không gian mẫu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Hai sự kiện đối lập là một sự kiện và phần bù của nó, nên giao rỗng và hợp bằng toàn bộ không gian mẫu.

### Câu 6

Một nhóm có 12 người, gồm 5 nam và 7 nữ. Có 8 người độc thân, trong đó 3 nam đã kết hôn. Nếu chọn ngẫu nhiên một người và biết người đó độc thân, xác suất người đó là nam bằng bao nhiêu?

A. $5/12$  
B. $3/8$  
C. $1/4$  
D. $2/5$  

**Đáp án:** C. **Giải thích:** Có 2 nam độc thân trong 8 người độc thân, nên xác suất là $2/8=1/4$.

### Câu 7

Giải thích ngắn gọn vì sao nói chung $P(A\mid B)$ không nhất thiết bằng $P(B\mid A)$.

**Đáp án:** Hai xác suất dùng hai nhóm điều kiện khác nhau: $P(A\mid B)$ xét các kết quả thuộc $B$, còn $P(B\mid A)$ xét các kết quả thuộc $A$. Chúng chỉ bằng nhau trong những trường hợp đặc biệt, không phải mặc nhiên.

## 12. Tóm tắt kiến thức

- Xung khắc nghĩa là không thể đồng thời; đối lập nghĩa là xung khắc và bao phủ toàn bộ khả năng.
- Định lý cộng trừ phần giao để tránh đếm hai lần; với sự kiện xung khắc, xác suất hợp là tổng xác suất.
- Xác suất có điều kiện dùng $P(A\mid B)=P(A\cap B)/P(B)$ khi $P(B)>0$.
- Quy tắc nhân tính xác suất giao bằng xác suất một sự kiện nhân xác suất có điều kiện của sự kiện kia.
- Xác suất toàn phần tổng hợp các nhóm; Bayes đảo chiều điều kiện để cập nhật xác suất nhóm sau khi quan sát.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI.
- Probability and Statistics; Conditional Probability; Bayes’ Theorem.

## 14. Bài học tiếp theo

Tiếp tục với [Quy tắc đếm và tổ hợp cho bài toán xác suất](./04-quy-tac-dem-va-to-hop-cho-bai-toan-xac-suat.md) để tính số kết quả có thể xảy ra và áp dụng các quy tắc xác suất trong bài toán đếm.
