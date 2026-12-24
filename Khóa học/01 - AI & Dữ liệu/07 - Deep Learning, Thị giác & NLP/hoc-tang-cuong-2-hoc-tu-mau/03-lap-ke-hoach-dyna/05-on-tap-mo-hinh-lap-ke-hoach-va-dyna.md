---
id: "rl2--15"
title: "Ôn tập: Mô hình, lập kế hoạch và Dyna"
description: "Sau bài này, bạn hệ thống lại được các khái niệm về mô hình, lập kế hoạch và Dyna, và vận dụng chúng để giải câu hỏi tình huống và tính toán."
order: 5
duration: 35
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "planning", "dyna-q", "on-tap"]
objectives:
  - "So sánh mô hình mẫu với mô hình phân phối, học tập với lập kế hoạch"
  - "Giải thích vai trò của từng bước trong vòng lặp Dyna-Q"
  - "Tính được một cập nhật Q của Dyna-Q và Dyna-Q+"
  - "Phân tích hậu quả của mô hình sai trong một tình huống cụ thể"
prerequisites:
  - "Bài trước: Thực hành: Sarsa, Q-learning và Dyna-Q trên gridworld"
assessment: true
---

# Ôn tập: Mô hình, lập kế hoạch và Dyna

> [!SUMMARY] Tóm tắt nhanh
> Bài này gom lại các ý chính của module: mô hình là gì, lập kế hoạch dùng mô hình ra sao, Dyna-Q kết hợp học và lập kế hoạch thế nào, và phải làm gì khi mô hình sai. Phần cuối là bộ câu hỏi có đáp án để bạn tự kiểm tra.

## 1. Tổng quan

Ở hai module trước, tác nhân học hoàn toàn từ trải nghiệm thật bằng Monte Carlo và TD. Module này thêm một nguồn trải nghiệm thứ hai là **mô hình** của môi trường. Nhờ mô hình, tác nhân có thể "tưởng tượng" điều sẽ xảy ra và cải thiện chính sách mà không cần hành động thật.

Mạch kiến thức gồm bốn bước:

1. Phân biệt các loại mô hình.
2. Dùng mô hình để lập kế hoạch, với cùng kiểu cập nhật giá trị như khi học.
3. Ghép học trực tiếp, học mô hình và lập kế hoạch thành kiến trúc Dyna.
4. Xử lý trường hợp mô hình thiếu hoặc lỗi thời bằng Dyna-Q+.

Hãy tự trả lời từng câu hỏi trước khi xem đáp án. Câu nào sai thì quay lại bảng thuật ngữ và phần lỗi thường gặp.

## 2. Mục tiêu học tập

- [ ] So sánh được mô hình mẫu với mô hình phân phối, học tập với lập kế hoạch.
- [ ] Giải thích được từng bước trong vòng lặp Dyna-Q.
- [ ] Tính được một cập nhật Q của Dyna-Q và Dyna-Q+.
- [ ] Phân tích được hậu quả khi mô hình sai.

## 3. Kiến thức cần chuẩn bị

Bạn nên học xong các bài sau:

- [Mô hình là gì: mô hình mẫu và mô hình phân phối](./01-mo-hinh-la-gi-mo-hinh-mau-va-mo-hinh-phan-phoi.md)
- [Lập kế hoạch và kiến trúc Dyna](./02-lap-ke-hoach-va-kien-truc-dyna.md)
- [Khi mô hình sai: Dyna-Q+](./03-khi-mo-hinh-sai-dyna-q.md)
- [Thực hành: Sarsa, Q-learning và Dyna-Q trên gridworld](./04-thuc-hanh-sarsa-q-learning-va-dyna-q-tren-gridworld.md)

Ngoài ra, bạn cần nhớ cập nhật Q-learning, chính sách ε-greedy và ý tưởng sao lưu giá trị.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
    P["Chính sách và hàm giá trị"] -->|"hành động"| E["Môi trường"]
    E --> X["Trải nghiệm thật"]
    X -->|"học trực tiếp"| P
    X -->|"học mô hình"| M["Mô hình"]
    M --> S["Kiểm soát tìm kiếm"]
    S --> Y["Trải nghiệm mô phỏng"]
    Y -->|"lập kế hoạch"| P
    B["Phần thưởng khám phá của Dyna-Q+"] --> Y
```

Chính sách sinh ra hành động, môi trường trả về trải nghiệm thật. Trải nghiệm này được dùng hai lần: cập nhật giá trị trực tiếp và dạy cho mô hình. Kiểm soát tìm kiếm chọn cặp trạng thái-hành động để hỏi mô hình, tạo ra trải nghiệm mô phỏng cho bước lập kế hoạch. Dyna-Q+ chỉ thêm một phần thưởng nhỏ vào trải nghiệm mô phỏng để tác nhân chịu quay lại những chỗ lâu chưa thử.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Model-based** (dựa trên mô hình) | Phương pháp cần mô hình môi trường và dựa vào lập kế hoạch | Quy hoạch động |
| **Model-free** (không dùng mô hình) | Phương pháp học thẳng từ trải nghiệm, không cần mô hình | Monte Carlo, TD, Q-learning |
| **Model** (mô hình) | Bất cứ thứ gì giúp tác nhân dự đoán môi trường phản ứng ra sao trước một hành động, gồm trạng thái kế tiếp và phần thưởng | Bảng ghi "ở A đi phải thì đến B, thưởng 0" |
| **Stochastic model** (mô hình ngẫu nhiên) | Mô hình mà một cặp trạng thái-hành động có thể dẫn đến nhiều kết quả, mỗi kết quả có một xác suất | Robot đi thẳng nhưng đôi khi trượt |
| **Distribution model** (mô hình phân phối) | Cho biết mọi kết quả có thể và xác suất của từng kết quả | Đồng xu cân đối: ngửa 50%, sấp 50% |
| **Sample model** (mô hình mẫu) | Mỗi lần truy vấn trả về một kết quả, chọn ngẫu nhiên theo đúng xác suất | Một lần tung trả về "ngửa" |
| **Planning** (lập kế hoạch) | Dùng mô hình để tạo ra hoặc cải thiện chính sách | Cập nhật Q từ chuyển đổi mô phỏng |
| **State-space planning** (lập kế hoạch trong không gian trạng thái) | Tìm chính sách hoặc đường đi tốt qua các trạng thái, dùng hàm giá trị | Quy hoạch động, Dyna-Q |
| **Plan-space planning** (lập kế hoạch trong không gian kế hoạch) | Tìm kiếm trên các kế hoạch, mỗi toán tử biến một kế hoạch thành kế hoạch khác | Sửa dần một lịch công việc |
| **Partial-order planning** (lập kế hoạch thứ tự một phần) | Không bắt mọi bước phải có thứ tự xác định; khó áp dụng cho quyết định tuần tự ngẫu nhiên | Đi tất trái hay tất phải trước đều được |
| **Heuristic search** (tìm kiếm heuristic) | Dùng mô hình nhìn trước các nhánh từ trạng thái hiện tại để chọn hành động | Xét vài nước đi tiếp theo trên bàn cờ |
| **Dynamic programming** (quy hoạch động) | Quét qua không gian trạng thái, dùng phân phối chuyển đổi để tính giá trị sao lưu | Value iteration |
| **Backed-up value** (giá trị sao lưu) | Giá trị tính từ phần thưởng và giá trị trạng thái sau, làm mục tiêu cập nhật | $R + \gamma \max_a Q(S', a)$ |
| **Real experience** (trải nghiệm thật) | Dữ liệu do môi trường tạo ra | Robot va vào tường thật |
| **Simulated experience** (trải nghiệm mô phỏng) | Dữ liệu do mô hình tạo ra | Robot "nhớ lại" lần va tường |
| **Direct RL** (học tăng cường trực tiếp) | Cải thiện giá trị và chính sách thẳng từ trải nghiệm thật | Q-learning |
| **Model learning** (học mô hình) | Cải thiện mô hình từ trải nghiệm thật; cùng lập kế hoạch tạo thành đường học gián tiếp | Ghi $R, S'$ vào Model |
| **Q-planning** (lập kế hoạch kiểu Q) | Lấy ngẫu nhiên $S, A$, hỏi mô hình mẫu, rồi cập nhật Q-learning một bước | Bước lập kế hoạch của Dyna-Q |
| **Dyna** (kiến trúc Dyna) | Kiến trúc kết hợp hành động, học trực tiếp, học mô hình và lập kế hoạch | Dyna-Q là một bản đơn giản |
| **Dyna-Q** | Dyna dùng Q-learning một bước và mô hình dạng bảng | $n$ cập nhật mô phỏng sau mỗi bước thật |
| **Search control** (kiểm soát tìm kiếm) | Cách chọn trạng thái và hành động để lập kế hoạch | Chọn ngẫu nhiên cặp đã gặp |
| **Inaccurate model** (mô hình không chính xác) | Chuyển đổi trong mô hình thiếu hoặc khác với thực tế | Cửa đã đóng nhưng mô hình ghi còn mở |
| **Exploration bonus** (phần thưởng khám phá) | Phần thưởng cộng thêm cho cặp lâu chưa thử, bằng $\kappa\sqrt{\tau}$ | $\tau$ là số bước từ lần thử gần nhất |
| **Dyna-Q+** | Dyna-Q có thêm phần thưởng khám phá khi lập kế hoạch | Tìm ra lối tắt mới mở |

Ba bảng phụ dưới đây giúp nhớ nhanh các điểm so sánh.

**Model-based và model-free.** Cả hai đều dùng hàm giá trị, đều nhìn đến trạng thái tiếp theo, tính giá trị sao lưu và lấy nó làm mục tiêu cập nhật. Khác nhau ở chỗ một bên dựa vào mô hình để lập kế hoạch, bên kia dựa vào kết quả thật để học.

**Hai loại mô hình.**

| Tiêu chí | Mô hình mẫu | Mô hình phân phối |
|---|---|---|
| Đầu ra cho một cặp trạng thái-hành động | Một chuyển đổi | Mọi chuyển đổi kèm xác suất |
| Đầu ra cho một chính sách | Một tập (episode) cụ thể | Mọi tập có thể và xác suất của chúng |
| Kỳ vọng | Xấp xỉ bằng trung bình nhiều mẫu | Tính chính xác bằng tổng có trọng số |
| Chi phí | Thường ít bộ nhớ và tính toán hơn | Nhiều thông tin hơn nhưng khó xây dựng |

Với 12 con xúc xắc, mô hình mẫu chỉ cần sinh 12 số ngẫu nhiên từ 1 đến 6. Mô hình phân phối liệt kê đầy đủ phải xét $6^{12}$ kết quả, hơn 2 tỷ.

**Học trực tiếp và gián tiếp.** Đường gián tiếp (học mô hình rồi lập kế hoạch) tận dụng tốt lượng trải nghiệm ít ỏi, đạt chính sách tốt với ít tương tác hơn. Đường trực tiếp đơn giản hơn và không chịu sai lệch do cách thiết kế mô hình.

### Vòng lặp Dyna-Q

Khởi tạo $Q(s,a)$ và $Model(s,a)$, sau đó lặp:

1. $S \leftarrow$ trạng thái hiện tại (chưa kết thúc).
2. Chọn $A$ theo ε-greedy dựa trên $Q$.
3. Thực hiện $A$, quan sát $R$ và $S'$.
4. Học trực tiếp: $Q(S,A) \leftarrow Q(S,A) + \alpha [R + \gamma \max_a Q(S',a) - Q(S,A)]$.
5. Học mô hình: $Model(S,A) \leftarrow R, S'$, với giả định môi trường xác định.
6. Lập kế hoạch, lặp $n$ lần: chọn ngẫu nhiên một trạng thái đã gặp $S$ và một hành động $A$ đã thử ở đó, lấy $R, S'$ từ mô hình, rồi áp dụng lại công thức ở bước 4.

Giả sử một chú thỏ ở ô A đi phải thì đến ô B, thưởng 0. Ở B, đi phải thì vẫn ở B với thưởng 1, đi trái thì về A với thưởng 0. Vì môi trường xác định, mỗi chuyển đổi chỉ cần thấy một lần là mô hình ghi đúng.

### Khi mô hình sai

Mô hình có thể sai vì ba lý do: môi trường ngẫu nhiên mà số mẫu còn ít, xấp xỉ hàm tổng quát hóa không hoàn hảo, hoặc môi trường đã thay đổi mà tác nhân chưa thấy. Với Dyna-Q dạng bảng, còn có trường hợp mô hình chưa đầy đủ vì nhiều cặp chưa từng được thử. Khi đó Dyna-Q chỉ lập kế hoạch trên các cặp đã gặp.

Dyna-Q+ cộng thêm $\kappa\sqrt{\tau}$ vào phần thưởng trong lúc lập kế hoạch. $\kappa$ là hằng số nhỏ, $\tau$ là số bước thật kể từ lần cuối thử cặp đó.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Phần thưởng khám phá chuẩn của Dyna-Q+ là $\kappa\sqrt{\tau}$, không phải $\kappa \times \tau$.
> Mô hình sai thì việc lập kế hoạch **dễ** cho ra chính sách không tối ưu, không phải "khó" cho ra.
> Mã giả Dyna-Q cần có hệ số chiết khấu $\gamma$ trước $\max_a Q(S',a)$.
> Mô hình không thể luôn chính xác tuyệt đối. Mục tiêu thực tế là phát hiện và sửa sai kịp thời.

## 6. Ví dụ minh họa

### Giải mẫu Câu 13: cập nhật Dyna-Q+

Dữ kiện: $Q(S,A) = 1{,}0$; mô hình trả về $R = 0$; $\max_a Q(S',a) = 1{,}0$; $\kappa = 0{,}01$; $\tau = 400$; $\alpha = 0{,}5$; $\gamma = 0{,}9$. Các số dưới đây được tính tay.

1. Phần thưởng khám phá: $0{,}01 \times \sqrt{400} = 0{,}2$.
2. Mục tiêu: $0 + 0{,}2 + 0{,}9 \times 1{,}0 = 1{,}1$.
3. Sai số TD: $1{,}1 - 1{,}0 = 0{,}1$.
4. Giá trị mới: $1{,}0 + 0{,}5 \times 0{,}1 = 1{,}05$.

Loại phương án sai: 0,95 là kết quả khi quên phần thưởng khám phá. 2,95 đến từ việc dùng $\kappa\tau$ thay cho $\kappa\sqrt{\tau}$. 1,10 là mục tiêu cập nhật, chưa nhân với $\alpha$.

### Giải mẫu Câu 12: mô hình lạc quan và bi quan

Cách nghĩ là hỏi: tác nhân có đi đến chỗ mô hình sai hay không?

- Đường cũ bị chặn: mô hình vẫn hứa đi qua được, tức là **lạc quan**. Tác nhân đi theo, đâm vào tường, mô hình được sửa.
- Lối tắt mới mở: mô hình vẫn ghi là tường, tức là **bi quan** so với thực tế. Chính sách hiện tại không dẫn tới đó, nên tác nhân hiếm khi có dữ liệu để sửa.

Vì vậy lỗi bi quan khó phát hiện hơn. Phương án nói lập kế hoạch nhiều hơn sẽ tìm ra lối tắt là sai, vì lập kế hoạch chỉ xử lý lại những gì mô hình đã ghi.

### Giải mẫu Câu 10: vì sao nhiều cập nhật không có tác dụng

Ví dụ minh họa: hành lang A, B, C, đích G, chỉ bước vào G mới được thưởng 1. Mọi giá trị khởi tạo bằng 0. Sau tập đầu, chỉ cặp (C, đi phải) có giá trị khác 0.

- Nếu lập kế hoạch chọn (A, đi phải): mục tiêu là $0 + \gamma \times 0 = 0$, sai số TD bằng 0, không có gì đổi.
- Nếu chọn (B, đi phải): mục tiêu là $\gamma \max_a Q(C,a) > 0$, giá trị của B được cập nhật.

Chọn ngẫu nhiên vì thế lãng phí nhiều lượt. Chọn thứ tự tốt hơn, chẳng hạn lan ngược từ đích, sẽ đỡ tốn hơn nhiều. Trong môi trường càng lớn, vấn đề này càng rõ.

## 7. Những lỗi thường gặp

- **Mô hình ngẫu nhiên và mô hình mẫu.** "Ngẫu nhiên" nói về môi trường được mô tả có nhiều kết quả. "Mẫu" nói về cách mô hình trả lời: mỗi lần một kết quả.
- **Học và lập kế hoạch.** Công thức cập nhật có thể giống hệt nhau. Khác nhau ở nguồn trải nghiệm: thật hay mô phỏng.
- **Q-learning và Q-planning.** Q-learning dùng chuyển đổi từ môi trường. Q-planning dùng chuyển đổi từ mô hình.
- **Học mô hình và học trực tiếp.** Học mô hình sửa $Model$. Học trực tiếp sửa $Q$. Cả hai cùng dùng một chuyển đổi thật.
- **Số bước lập kế hoạch $n$ và số bước thật.** $n$ là số cập nhật mô phỏng sau mỗi bước thật. Tăng $n$ tốn thêm tính toán, không tốn thêm tương tác.
- **Nghĩ rằng $n$ lớn luôn tốt.** Khi mô hình đúng, $n$ lớn thường giúp học nhanh hơn theo số bước thật. Khi mô hình sai, lập kế hoạch nhiều có thể củng cố chính sách sai.
- **$\tau$ và thời gian tổng.** $\tau$ tính riêng cho từng cặp và trở về 0 khi cặp đó được thử thật. Dùng cặp đó trong lập kế hoạch không đặt lại $\tau$.

> [!TIP] Mẹo nhận diện
> Gặp một cập nhật Q, hãy hỏi: chuyển đổi này đến từ đâu? Từ môi trường là học trực tiếp, từ mô hình là lập kế hoạch.

## 8. Câu hỏi ôn tập

### Câu 1

Phương pháp nào sau đây là model-free?

A. Value iteration với xác suất chuyển đổi đã biết  
B. Q-learning cập nhật từ tương tác thật  
C. Policy evaluation bằng quy hoạch động  
D. Q-planning lấy chuyển đổi từ mô hình mẫu  

**Đáp án:** B. **Giải thích:** Q-learning học thẳng từ chuyển đổi thật, không cần mô hình. A và C cần phân phối chuyển đổi. D lấy dữ liệu từ mô hình nên là phương pháp dựa trên mô hình.

### Câu 2

Đúng hay sai: Chỉ với một lần truy vấn, mô hình mẫu cho biết xác suất của mọi chuyển đổi có thể xảy ra.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một lần truy vấn mô hình mẫu chỉ trả về một chuyển đổi. Cung cấp mọi khả năng kèm xác suất là việc của mô hình phân phối.

### Câu 3

Một tác nhân dùng cùng một công thức cập nhật Q cho cả học và lập kế hoạch. Điểm khác nhau cốt lõi giữa hai quá trình là gì?

A. Lập kế hoạch dùng hàm giá trị, còn học tập thì không dùng  
B. Học tập dùng sao lưu, còn lập kế hoạch thì không sao lưu  
C. Nguồn trải nghiệm: môi trường thật hay mô hình  
D. Lập kế hoạch chỉ chạy được sau khi việc học đã kết thúc hẳn  

**Đáp án:** C. **Giải thích:** Học dùng trải nghiệm thật, lập kế hoạch dùng trải nghiệm mô phỏng. A và B sai vì cả hai đều ước lượng hàm giá trị bằng sao lưu. D sai vì hai quá trình có thể chạy xen kẽ, như trong Dyna.

### Câu 4

Phát biểu nào mô tả đúng lập kế hoạch trong không gian kế hoạch (plan-space planning)?

A. Quét mọi trạng thái và cập nhật giá trị của từng trạng thái  
B. Lấy mẫu trạng thái rồi cập nhật giá trị hành động tại đó  
C. Đi qua các trạng thái và chọn hành động có giá trị cao nhất  
D. Dùng toán tử biến một kế hoạch thành kế hoạch khác  

**Đáp án:** D. **Giải thích:** Plan-space planning tìm kiếm ngay trên tập các kế hoạch. A, B và C đều làm việc trên trạng thái và hàm giá trị, tức là state-space planning.

### Câu 5

Những tình huống nào có thể khiến mô hình không chính xác? (chọn nhiều)

A. Môi trường ngẫu nhiên nhưng mới quan sát được rất ít mẫu  
B. Môi trường đã thay đổi mà tác nhân chưa thấy hành vi mới  
C. Môi trường xác định, không đổi, chuyển đổi đã thử được ghi đúng  
D. Bộ xấp xỉ hàm dùng làm mô hình tổng quát hóa chưa tốt  

**Đáp án:** A, B, D. **Giải thích:** Thiếu mẫu, môi trường đổi và tổng quát hóa kém đều làm dự đoán lệch thực tế. C mô tả trường hợp các chuyển đổi đã ghi vẫn đúng.

### Câu 6

Trong một bước lập kế hoạch của Dyna-Q: $Q(S,A) = 0{,}2$; mô hình trả về $R = 1$ và $S'$ có $\max_a Q(S',a) = 2{,}0$. Với $\alpha = 0{,}5$ và $\gamma = 0{,}9$, giá trị mới của $Q(S,A)$ là bao nhiêu?

A. 1,3  
B. 1,6  
C. 1,5  
D. 2,8  

**Đáp án:** C. **Giải thích:** Mục tiêu là $1 + 0{,}9 \times 2 = 2{,}8$, giá trị mới là $0{,}2 + 0{,}5 \times (2{,}8 - 0{,}2) = 1{,}5$. A thiếu giá trị cũ 0,2. B không trừ giá trị cũ trong sai số TD. D là mục tiêu cập nhật.

### Câu 7

Đúng hay sai: Dyna-Q với số bước lập kế hoạch $n = 0$ cập nhật Q giống hệt Q-learning một bước.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khi $n = 0$, chỉ còn cập nhật trực tiếp từ chuyển đổi thật. Mô hình vẫn được ghi nhưng không được dùng để thay đổi Q.

### Câu 8

Một tác nhân Dyna-Q đi 20 bước thật với $n = 10$. Sau mỗi bước thật, nó làm đủ một cập nhật trực tiếp và $n$ cập nhật lập kế hoạch. Tổng số lần áp dụng công thức cập nhật Q là bao nhiêu?

A. 200  
B. 220  
C. 210  
D. 30  

**Đáp án:** B. **Giải thích:** Mỗi bước thật có $1 + 10 = 11$ cập nhật, tổng là $20 \times 11 = 220$. A bỏ quên cập nhật trực tiếp. C chỉ tính thêm 10 cập nhật trực tiếp. D cộng 20 với 10 thay vì nhân theo từng bước.

### Câu 9

Trong Dyna-Q, kiểm soát tìm kiếm (search control) đảm nhiệm việc gì?

A. Chọn hành động thật tiếp theo theo chính sách ε-greedy  
B. Ghi phần thưởng và trạng thái kế tiếp vào mô hình  
C. Tính sai số TD và điều chỉnh giá trị của cặp vừa thử  
D. Chọn cặp trạng thái-hành động để lập kế hoạch  

**Đáp án:** D. **Giải thích:** Kiểm soát tìm kiếm quyết định hỏi mô hình về đâu; bản cơ bản chọn ngẫu nhiên trong các cặp đã gặp. A là bước hành động, B là học mô hình, C là phép cập nhật giá trị.

### Câu 10

Một robot Dyna-Q vừa xong tập đầu tiên trong mê cung. Mọi giá trị Q khởi tạo bằng 0 và chỉ khi vào đích mới được thưởng 1. Vì sao nhiều cập nhật lập kế hoạch chọn ngẫu nhiên lúc này không làm Q thay đổi?

A. Phần thưởng và giá trị trạng thái kế tiếp đều bằng 0 nên sai số TD bằng 0  
B. Mô hình chỉ lưu chuyển đổi cuối cùng dẫn vào đích nên không hỏi được cặp khác  
C. Lập kế hoạch chỉ được phép sửa Q sau khi tác nhân hoàn thành ít nhất hai tập  
D. Hệ số học tự giảm về 0 đối với mọi chuyển đổi được lấy ra từ mô hình  

**Đáp án:** A. **Giải thích:** Với phần lớn cặp, mục tiêu và giá trị hiện tại đều bằng 0. B sai vì mô hình lưu mọi cặp đã thử. C và D không phải quy tắc của Dyna-Q.

### Câu 11

Những phát biểu nào đúng về Dyna-Q? (chọn nhiều)

A. Bắt buộc biết trước toàn bộ xác suất chuyển đổi của môi trường  
B. Tích hợp hành động, học trực tiếp, học mô hình và lập kế hoạch  
C. Dùng trải nghiệm thật để cải thiện cả mô hình lẫn giá trị  
D. Lập kế hoạch bằng cách quét mọi cặp, kể cả cặp chưa từng thử  

**Đáp án:** B, C. **Giải thích:** A sai vì Dyna-Q tự học mô hình từ trải nghiệm. D sai vì Dyna-Q cơ bản chỉ lấy mẫu các cặp đã gặp, không quét toàn bộ.

### Câu 12

Giả sử một robot giao hàng dùng Dyna-Q đã quen một đường đi trong kho. Sau đó một lối tắt mới được mở, còn đường cũ vẫn đi được. Điều gì dễ xảy ra nhất?

A. Robot nhận ra ngay vì mô hình tự cập nhật khi kho thay đổi  
B. Robot sẽ tìm ra lối tắt nếu chỉ cần tăng số bước lập kế hoạch  
C. Robot đâm vào tường trên đường cũ rồi buộc phải đổi đường  
D. Robot tiếp tục đi đường cũ và có thể lâu mới phát hiện lối tắt  

**Đáp án:** D. **Giải thích:** Mô hình bi quan về lối tắt và chính sách không dẫn robot đến đó; chỉ có khám phá ngẫu nhiên mới phát hiện được. A sai vì mô hình chỉ đổi khi có trải nghiệm thật. B sai vì lập kế hoạch không tạo ra thông tin mới. C sai vì đường cũ vẫn thông.

### Câu 13

Trong bước lập kế hoạch của Dyna-Q+: $Q(S,A) = 1{,}0$; mô hình trả về $R = 0$ và $\max_a Q(S',a) = 1{,}0$. Cho $\kappa = 0{,}01$, $\tau = 400$, $\alpha = 0{,}5$, $\gamma = 0{,}9$. Phần thưởng khám phá là $\kappa\sqrt{\tau}$. Giá trị mới của $Q(S,A)$ là bao nhiêu?

A. 1,05  
B. 0,95  
C. 1,10  
D. 2,95  

**Đáp án:** A. **Giải thích:** Phần thưởng khám phá là 0,2, mục tiêu là 1,1, giá trị mới là $1{,}0 + 0{,}5 \times 0{,}1 = 1{,}05$. B quên phần thưởng khám phá. C là mục tiêu cập nhật. D dùng $\kappa\tau$.

### Câu 14

Đúng hay sai: Trong Dyna-Q+, nếu $\tau$ tăng gấp 4 lần thì phần thưởng khám phá $\kappa\sqrt{\tau}$ cũng tăng gấp 4 lần.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** $\sqrt{4\tau} = 2\sqrt{\tau}$, nên phần thưởng chỉ tăng gấp 2.

### Câu 15

Nêu một lợi thế của phương pháp gián tiếp (học mô hình rồi lập kế hoạch) và một lợi thế của học tăng cường trực tiếp.

**Đáp án:** Phương pháp gián tiếp tận dụng tốt hơn lượng trải nghiệm hạn chế, đạt chính sách tốt với ít tương tác hơn. Học trực tiếp đơn giản hơn và không bị ảnh hưởng bởi sai lệch trong thiết kế mô hình.

### Câu 16

Vì sao lập kế hoạch bằng những bước cập nhật nhỏ lại phù hợp với tác nhân đang hoạt động trực tuyến và bài toán lớn?

**Đáp án:** Mỗi bước nhỏ tốn ít tính toán, nên có thể ngắt hoặc chuyển hướng bất cứ lúc nào mà không phí nhiều công. Tài nguyên còn lại được chia cho việc ra quyết định và học mô hình.

## 9. Tóm tắt kiến thức

- Mô hình dự đoán trạng thái kế tiếp và phần thưởng. Mô hình phân phối cho mọi khả năng, mô hình mẫu cho một kết quả mỗi lần.
- Lập kế hoạch dùng trải nghiệm mô phỏng để cải thiện chính sách, thường qua cùng phép sao lưu giá trị như khi học.
- Dyna-Q gồm hành động, học trực tiếp, học mô hình và $n$ bước lập kế hoạch.
- Lập kế hoạch giúp học nhanh hơn theo số tương tác thật, đổi lại tốn thêm tính toán.
- Mô hình có thể thiếu, sai do ít mẫu hay tổng quát hóa kém, hoặc lỗi thời khi môi trường đổi.
- Lỗi lạc quan thường tự lộ ra khi tác nhân đi thử. Lỗi bi quan khó phát hiện hơn.
- Dyna-Q+ thưởng thêm $\kappa\sqrt{\tau}$ khi lập kế hoạch để tác nhân quay lại thử những cặp lâu chưa gặp.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa Học tăng cường 2: Học từ mẫu. Bước tiếp theo gợi ý là Học tăng cường 3: xấp xỉ hàm và policy gradient, nơi bảng giá trị được thay bằng hàm có tham số để xử lý không gian trạng thái lớn.
