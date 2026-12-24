---
id: "mathai--26"
title: "Kiểm định tỷ lệ và so sánh hai nhóm"
description: "Lập giả thuyết, chọn kiểm định tỷ lệ phù hợp và báo cáo chênh lệch giữa hai nhóm cùng độ bất định."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["xác-suất", "thống-kê", "kiểm-định", "tỷ-lệ"]
objectives:
  - "Giải thích tỷ lệ mẫu, sai số chuẩn và khoảng tin cậy cho tỷ lệ."
  - "Lập giả thuyết cho một tỷ lệ và chênh lệch giữa hai tỷ lệ."
  - "Chọn kiểm định phù hợp sau khi kiểm tra tính độc lập và điều kiện xấp xỉ."
  - "Báo cáo ước lượng chênh lệch cùng độ bất định và giới hạn diễn giải."
prerequisites:
  - "Kiểm định trung bình với phương sai đã biết hoặc chưa biết"
assessment: true
---

# Kiểm định tỷ lệ và so sánh hai nhóm

> [!SUMMARY] Tóm tắt nhanh
> Bài này giúp chuyển số đếm thành tỷ lệ, kiểm định một tỷ lệ hoặc so sánh tỷ lệ ở hai nhóm. Kết quả cần đi cùng ước lượng và khoảng bất định để tránh diễn giải quá mức.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Nhiều kết quả trong khoa học dữ liệu là nhị phân: người dùng có nhấp hay không, sản phẩm đạt hay không, hồ sơ được duyệt hay không. Khi đó, ta thường quan tâm đến tỷ lệ thành công trong tổng số quan sát. Một tỷ lệ mẫu có dao động do lấy mẫu, vì vậy cần phân biệt chênh lệch quan sát được với bằng chứng về chênh lệch trong quần thể. Bài này nối quy trình kiểm định đã học với dữ liệu dạng đếm, đồng thời nhấn mạnh cách báo cáo độ bất định.

## 2. Mục tiêu học tập

- [ ] Giải thích tỷ lệ mẫu, sai số chuẩn và khoảng tin cậy cho tỷ lệ.
- [ ] Lập giả thuyết cho một tỷ lệ và chênh lệch giữa hai tỷ lệ.
- [ ] Chọn kiểm định phù hợp sau khi kiểm tra tính độc lập và điều kiện xấp xỉ.
- [ ] Báo cáo ước lượng chênh lệch cùng độ bất định và giới hạn diễn giải.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Kiểm định trung bình với phương sai đã biết hoặc chưa biết](./01-kiem-dinh-trung-binh-voi-phuong-sai-da-biet-hoac.md). Cần nhớ rằng giả thuyết không mô tả một giá trị chuẩn để so sánh, còn đối thuyết diễn đạt câu hỏi nghiên cứu. Mức ý nghĩa được chọn trước; giá trị p nhỏ không đo độ lớn hay tầm quan trọng của hiệu ứng.

## 4. Thử đoán trước

1. Nếu 18 trong 30 hồ sơ được duyệt, tỷ lệ mẫu là bao nhiêu?
2. Khi so sánh hai nhóm, tại sao không thể chỉ nhìn hai tỷ lệ mà bỏ qua cỡ mẫu?
3. Nếu cùng một người được đo trước và sau, có phải hai nhóm độc lập không?

## 5. Kiến thức cốt lõi

### 5.1. Từ số đếm đến tỷ lệ

Với $x$ lần thành công trong $n$ phép thử, tỷ lệ mẫu là $\hat p=x/n$. Ví dụ minh họa: 18 hồ sơ được duyệt trong 30 hồ sơ cho $\hat p=0.60$, tức 60%. Tỷ lệ này mô tả mẫu đang có, không khẳng định tỷ lệ toàn bộ quần thể đúng bằng 60%.

Nếu các quan sát độc lập và tỷ lệ quần thể là $p$, sai số chuẩn gần đúng của tỷ lệ mẫu là $\sqrt{p(1-p)/n}$. Vì $p$ chưa biết, khi mô tả dữ liệu thường thay bằng $\hat p$. Khoảng tin cậy gần đúng 95% có dạng $\hat p\pm1.96\sqrt{\hat p(1-\hat p)/n}$. Đây là xấp xỉ; khi mẫu nhỏ hoặc tỷ lệ gần 0 hay 1, nên dùng phương pháp khoảng phù hợp hơn như Wilson hoặc phương pháp chính xác nhị thức.

### 5.2. Kiểm định một tỷ lệ

Câu hỏi “tỷ lệ có bằng mức chuẩn $p_0$ không?” được viết $H_0:p=p_0$ và $H_1:p\ne p_0$. Nếu chỉ quan tâm tăng, đối thuyết là $H_1:p>p_0$; nếu chỉ quan tâm giảm, là $H_1:p<p_0$. Hướng kiểm định phải được quyết định từ câu hỏi trước khi xem kết quả.

Dưới giả thuyết không, thống kê chuẩn hóa xấp xỉ là $z=(\hat p-p_0)/\sqrt{p_0(1-p_0)/n}$. Mẫu số dùng $p_0$ vì phân phối được tính trong điều kiện giả thuyết không đúng. Có thể lấy giá trị p từ phân phối chuẩn, hoặc dùng kiểm định nhị thức chính xác khi xấp xỉ chuẩn không đáng tin.

### 5.3. So sánh hai nhóm

Gọi $x_1,n_1$ và $x_2,n_2$ lần lượt là số thành công và tổng số ở hai nhóm. Tỷ lệ mẫu là $\hat p_1=x_1/n_1$, $\hat p_2=x_2/n_2$; hiệu ước lượng $\hat p_1-\hat p_2$ cho biết nhóm 1 cao hơn hay thấp hơn nhóm 2 bao nhiêu điểm tỷ lệ. Giả thuyết hai phía thường là $H_0:p_1=p_2$ và $H_1:p_1\ne p_2$.

Khi kiểm định giả thuyết bằng nhau, ước lượng gộp là $\hat p=(x_1+x_2)/(n_1+n_2)$, và sai số chuẩn dưới $H_0$ là $\sqrt{\hat p(1-\hat p)(1/n_1+1/n_2)}$. Khi lập khoảng tin cậy cho hiệu tỷ lệ, dùng sai số chuẩn không gộp: $\sqrt{\hat p_1(1-\hat p_1)/n_1+\hat p_2(1-\hat p_2)/n_2}$. Kiểm định và ước lượng có mục đích khác nhau nên cách tính sai số chuẩn cũng khác.

| Câu hỏi | Đại lượng | Cách tiếp cận thường dùng |
|---|---|---|
| Một tỷ lệ so với mức chuẩn | $p-p_0$ | Kiểm định z một tỷ lệ hoặc nhị thức chính xác |
| Hai nhóm độc lập | $p_1-p_2$ | Kiểm định z hai tỷ lệ, khoảng tin cậy hiệu tỷ lệ |
| Hai lần đo trên cùng đối tượng | Tỷ lệ cặp bất đồng | McNemar hoặc phân tích cặp phù hợp |

### 5.4. Chọn phép kiểm định

```mermaid
flowchart TD
A["Kết quả nhị phân"] --> B["Một mẫu so mức chuẩn"]
A --> C["Hai nhóm"]
C --> D["Đối tượng độc lập"]
C --> E["Đo cặp trên cùng đối tượng"]
B --> F["Kiểm định một tỷ lệ"]
D --> G["Kiểm định hai tỷ lệ"]
E --> H["Phân tích dữ liệu ghép cặp"]
```

Một quan sát chỉ nên thuộc một nhóm trong phép so sánh hai nhóm độc lập. Nếu một người xuất hiện ở cả hai thời điểm, kết quả có tương quan theo cặp; dùng công thức độc lập sẽ đánh giá sai độ bất định. Với hai nhóm độc lập, xấp xỉ chuẩn thường cần số thành công và thất bại kỳ vọng đủ lớn trong từng nhóm; quy tắc thực hành hay dùng là mỗi số ít nhất 5 hoặc 10, nhưng đây là hướng dẫn chứ không phải định luật. Nếu số đếm thưa, cân nhắc Fisher exact cho bảng 2×2.

## 6. Giải thích chi tiết

Kiểm tra thiết kế trước khi tính. Tính độc lập có thể bị vi phạm nếu lấy nhiều quan sát từ cùng một người, cùng hộ gia đình, lớp học hoặc cụm. Khi đó, cỡ mẫu danh nghĩa có thể lớn hơn lượng thông tin độc lập thực sự. Cũng cần xác định rõ mẫu số: “tỷ lệ được duyệt” có thể là số được duyệt trên tổng hồ sơ hợp lệ, chứ không nhất thiết trên mọi lượt truy cập.

> [!TIP] Đọc sai số chuẩn
> Sai số chuẩn phản ánh độ dao động của ước lượng qua các mẫu lặp lại trong mô hình lấy mẫu. Nó giảm khi cỡ mẫu tăng, nhưng không sửa được thiên lệch do cách thu thập dữ liệu.

> [!WARNING] Không suy nhân quả
> Chênh lệch tỷ lệ giữa hai nhóm quan sát không tự chứng minh nhóm gây ra kết quả. Khác biệt nền, cách chọn mẫu và thời điểm đo có thể giải thích một phần chênh lệch.

> [!NOTE] Báo cáo đủ ý
> Nêu tỷ lệ từng nhóm, hiệu tỷ lệ theo điểm phần trăm, khoảng tin cậy và phép kiểm định. Giá trị p không thay thế kích thước hiệu ứng; khoảng tin cậy cũng phụ thuộc giả định và thiết kế.

Khi báo cáo hiệu, thống nhất thứ tự phép trừ. Nếu định nghĩa nhóm A trừ nhóm B, hiệu âm nghĩa là tỷ lệ nhóm A thấp hơn. Một hiệu 0.04 tương ứng 4 điểm phần trăm, không phải “tăng 4%” theo nghĩa tương đối. Với tỷ lệ nền nhỏ, phần trăm tương đối có thể khác nhiều, nên nếu nêu cần định nghĩa rõ.

## 7. Ví dụ minh họa

Giả sử một nhóm A có 48 lượt hoàn tất trong 80 người được mời, còn nhóm B có 36 lượt hoàn tất trong 75 người. Ta muốn kiểm tra xem tỷ lệ hoàn tất có khác nhau không. Đây là minh họa tính tay, không phải số liệu nghiên cứu.

Bước 1: tính tỷ lệ mẫu: $\hat p_A=48/80=0.60$ và $\hat p_B=36/75=0.48$. Hiệu ước lượng A trừ B là $0.12$, tức 12 điểm phần trăm.

Bước 2: đặt $H_0:p_A=p_B$ và $H_1:p_A\ne p_B$. Giả sử mỗi người chỉ đóng góp một kết quả và hai nhóm được lấy độc lập. Số thành công/thất bại là 48/32 ở A và 36/39 ở B, đủ lớn để phép xấp xỉ chuẩn thông thường có thể dùng.

Bước 3: tỷ lệ gộp dưới $H_0$ là $84/155\approx0.542$. Sai số chuẩn gộp xấp xỉ $\sqrt{0.542(1-0.542)(1/80+1/75)}\approx0.079$. Do đó $z\approx0.12/0.079=1.52$, giá trị p hai phía xấp xỉ 0.13. Với mức ý nghĩa 0.05, chưa đủ bằng chứng để bác bỏ $H_0$.

Bước 4: khoảng tin cậy gần đúng 95% cho hiệu dùng sai số chuẩn không gộp, khoảng $\sqrt{0.60(0.40)/80+0.48(0.52)/75}\approx0.079$. Khoảng là $0.12\pm1.96(0.079)$, xấp xỉ từ -0.035 đến 0.275. Khoảng chứa 0, phù hợp với kết luận kiểm định. Kết quả không chứng minh hai tỷ lệ bằng nhau; dữ liệu còn tương thích với một số chênh lệch âm hoặc dương.

## 8. Thực hành

Giả sử nhóm X có 25 kết quả thành công trong 50 quan sát, nhóm Y có 18 thành công trong 45 quan sát. Hãy nêu tỷ lệ hai nhóm, hiệu X trừ Y, giả thuyết hai phía, kiểm tra nhanh điều kiện đếm và mô tả cách báo cáo kết quả mà không tuyên bố nhân quả.

- [ ] Tính $\hat p_X$ và $\hat p_Y$.
- [ ] Tính hiệu tỷ lệ theo điểm phần trăm.
- [ ] Nêu giả định độc lập cần kiểm tra.
- [ ] Nêu rõ cần khoảng bất định bên cạnh kiểm định.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$\hat p_X=25/50=0.50$, $\hat p_Y=18/45=0.40$, nên hiệu X trừ Y là 0.10 hay 10 điểm phần trăm. Đặt $H_0:p_X=p_Y$ và $H_1:p_X\ne p_Y$. Các số thành công và thất bại là 25/25 và 18/27, đều đủ lớn cho xấp xỉ chuẩn thực hành. Cần xác nhận mỗi quan sát độc lập giữa người với người và giữa nhóm. Báo cáo tỷ lệ, hiệu 10 điểm phần trăm, khoảng tin cậy và kết quả kiểm định; đây là liên hệ giữa nhóm trong dữ liệu, chưa chứng minh tác động nhân quả.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tỷ lệ mẫu với tỷ lệ quần thể** — tỷ lệ mẫu là ước lượng có dao động, không phải giá trị chắc chắn của quần thể.
- **Nhầm điểm phần trăm với phần trăm tương đối** — hiệu 0.10 là 10 điểm phần trăm; mức tăng tương đối cần chia cho tỷ lệ ban đầu.
- **Nhầm kiểm định độc lập với kiểm định cặp** — hai nhóm người khác nhau có thể độc lập; đo lặp trên cùng người tạo thành cặp.
- **Nhầm không bác bỏ với chứng minh bằng nhau** — thiếu bằng chứng về khác biệt không đồng nghĩa đã chứng minh hiệu bằng 0.

## 10. Giải thích bằng lời của bạn

1. Vì sao một tỷ lệ mẫu thay đổi giữa các mẫu khác nhau?
2. Tại sao kiểm định hai tỷ lệ dưới giả thuyết bằng nhau dùng tỷ lệ gộp?
3. Khi nào phải xem dữ liệu là ghép cặp thay vì độc lập?
4. Một báo cáo tốt nên trình bày gì ngoài giá trị p?

## 11. Câu hỏi ôn tập

### Câu 1

Trong 40 hồ sơ, có 10 hồ sơ được duyệt. Tỷ lệ mẫu bằng bao nhiêu?

A. 0.10  
B. 0.25  
C. 0.40  
D. 4.00  

**Đáp án:** B. **Giải thích:** Tỷ lệ là số thành công chia tổng số, $10/40=0.25$.

### Câu 2

Khi kiểm định $H_0:p=p_0$ cho một tỷ lệ, sai số chuẩn trong thống kê z thường được tính theo biểu thức nào?

A. $\sqrt{\hat p(1-\hat p)/n}$ vì mọi kiểm định đều dùng tỷ lệ mẫu  
B. $\sqrt{p_0(1-p_0)/n}$ vì phân phối được xét dưới giả thuyết không  
C. $\sqrt{n p_0(1-p_0)}$ vì số đếm luôn là đơn vị chuẩn hóa  
D. $\sqrt{p_0/n}$ vì tỷ lệ thất bại không liên quan đến dao động  

**Đáp án:** B. **Giải thích:** Dưới $H_0$, phương sai nhị thức dùng $p_0$; các lựa chọn khác bỏ hoặc đổi sai thành phần.

### Câu 3

Giả sử một người dùng được đo tỷ lệ hoàn tất trước và sau khi thay đổi quy trình. Cách phân loại thiết kế nào phù hợp nhất?

A. Hai mẫu độc lập vì thời điểm đo khác nhau  
B. Một mẫu tỷ lệ so với một mức cố định  
C. Dữ liệu ghép cặp vì cùng người xuất hiện ở hai lần đo  
D. Hai nhóm độc lập nếu số người ở hai thời điểm bằng nhau  

**Đáp án:** C. **Giải thích:** Hai kết quả của cùng người có liên hệ; số lượng bằng nhau không làm chúng độc lập.

### Câu 4

Giả sử kiểm định hai phía cho chênh lệch tỷ lệ cho $p$-value lớn hơn mức ý nghĩa đã chọn. Kết luận nào chính xác nhất?

A. Chưa đủ bằng chứng để bác bỏ giả thuyết không ở mức ý nghĩa đã chọn  
B. Hai tỷ lệ quần thể chắc chắn bằng nhau  
C. Tỷ lệ nhóm có mẫu lớn hơn chắc chắn cao hơn  
D. Giả thuyết không có xác suất đúng bằng giá trị p  

**Đáp án:** A. **Giải thích:** Kết quả không đủ để bác bỏ $H_0$; nó không chứng minh bằng nhau hay gán xác suất cho tính đúng của $H_0$.

### Câu 5

Khi so sánh hai nhóm độc lập, điều kiện số đếm kỳ vọng được kiểm tra nhằm mục đích gì? (chọn nhiều)

A. Đánh giá xem xấp xỉ chuẩn cho kiểm định có đáng tin không  
B. Xác nhận hai nhóm chắc chắn được phân ngẫu nhiên  
C. Phát hiện các ô quá thưa để cân nhắc kiểm định chính xác  
D. Chứng minh rằng mọi quan sát không có sai lệch chọn mẫu  

**Đáp án:** A, C. **Giải thích:** Số đếm kỳ vọng liên quan đến chất lượng xấp xỉ; nó không xác nhận phân nhóm ngẫu nhiên hay loại bỏ thiên lệch.

### Câu 6

Đúng hay sai: Nếu hai nhóm có tỷ lệ mẫu khác nhau, thì khác biệt đó tự chứng minh nhóm gây ra kết quả.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chênh lệch quan sát có thể do yếu tố gây nhiễu hoặc cách chọn mẫu; kiểm định tỷ lệ không tự xác lập nhân quả.

### Câu 7

Vì sao nên báo cáo khoảng tin cậy cho hiệu hai tỷ lệ cùng với giá trị p? **Đáp án:** Khoảng tin cậy cho biết độ lớn chênh lệch nào còn tương thích với dữ liệu và thể hiện độ bất định của ước lượng; giá trị p riêng lẻ không cho biết trực tiếp độ lớn hay ý nghĩa thực tiễn của hiệu ứng.

## 12. Tóm tắt kiến thức

- Tỷ lệ mẫu là số thành công chia tổng quan sát; nó ước lượng tỷ lệ quần thể và có sai số lấy mẫu.
- Lập giả thuyết cho một tỷ lệ bằng cách so với $p_0$; chọn một phía hay hai phía theo câu hỏi đã xác định trước.
- So sánh hai tỷ lệ cần xác định hiệu theo thứ tự rõ ràng và chọn đúng sai số chuẩn cho kiểm định hoặc khoảng tin cậy.
- Kiểm tra độc lập và số đếm kỳ vọng trước khi dùng xấp xỉ chuẩn; dữ liệu cặp hoặc ô thưa cần cách xử lý phù hợp.
- Báo cáo tỷ lệ, hiệu theo điểm phần trăm, khoảng bất định và kết quả kiểm định; không suy nhân quả chỉ từ chênh lệch.

## 13. Tài liệu tham khảo

- Nền tảng Toán và Thống kê cho Khoa học dữ liệu và AI
- Essential Math for Data Science, Machine Learning, Deep Learning
- Kiểm định nhị thức, kiểm định hai tỷ lệ và khoảng tin cậy Wilson

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Thực hành suy luận thống kê](./03-on-tap-thuc-hanh-suy-luan-thong-ke.md) để luyện chọn phép kiểm định và diễn giải kết quả qua nhiều dạng bài.
