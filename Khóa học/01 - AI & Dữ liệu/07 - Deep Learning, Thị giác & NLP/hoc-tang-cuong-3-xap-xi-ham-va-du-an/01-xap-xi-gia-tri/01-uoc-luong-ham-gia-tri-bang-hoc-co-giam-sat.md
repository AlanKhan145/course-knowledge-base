---
id: "rl3--01"
title: "Ước lượng hàm giá trị bằng học có giám sát"
description: "Giải thích cách thay bảng giá trị bằng hàm có tham số, tạo mục tiêu học từ dữ liệu RL và cập nhật xấp xỉ bằng gradient descent."
order: 1
duration: 25
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "value-prediction", "supervised-learning"]
objectives:
  - "Giải thích vì sao bảng giá trị không phù hợp với không gian trạng thái lớn hoặc liên tục."
  - "So sánh học có giám sát với dự đoán giá trị trong Monte Carlo và TD."
  - "Diễn giải công thức cập nhật gradient descent cho hàm giá trị."
  - "Phân biệt tổng quát hóa và khả năng phân biệt trong một ví dụ RL."
prerequisites:
  - "Khuyến nghị biết Học tăng cường 1 và 2, đại số tuyến tính, đạo hàm và NumPy"
assessment: true
---

# Ước lượng hàm giá trị bằng học có giám sát
> [!SUMMARY] Tóm tắt nhanh
> Bài học chỉ ra cách học một hàm có tham số để ước lượng giá trị trạng thái thay cho việc lưu từng giá trị trong bảng. Ta cũng xem mục tiêu huấn luyện đến từ đâu và vì sao dữ liệu RL khiến bài toán khác với học có giám sát thông thường.

## 1. Tổng quan
Trong học tăng cường, giá trị trạng thái biểu thị mức hồi báo kỳ vọng khi tác tử tiếp tục hành động theo một chính sách. Với ít trạng thái rời rạc, ta có thể lưu một con số cho từng trạng thái; nhưng cách đó nhanh chóng bất khả thi khi trạng thái liên tục hoặc được mô tả bằng ảnh. Xấp xỉ hàm thay bảng bằng một hàm gọn hơn, được điều chỉnh qua các ví dụ mà tác tử thu thập. Đây là nền tảng cho các bài sau về mục tiêu dự đoán on-policy, TD, đặc trưng tuyến tính và mạng nơ-ron.

## 2. Mục tiêu học tập
- [ ] Giải thích vì sao bảng giá trị không phù hợp với không gian trạng thái lớn hoặc liên tục.
- [ ] So sánh học có giám sát với dự đoán giá trị trong Monte Carlo và TD.
- [ ] Diễn giải công thức cập nhật gradient descent cho hàm giá trị.
- [ ] Phân biệt tổng quát hóa và khả năng phân biệt trong một ví dụ RL.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết Học tăng cường 1 và 2, đại số tuyến tính, đạo hàm và NumPy; tuy vậy, các ý chính được giải thích đủ để học độc lập. Hai khái niệm cần nhớ là chính sách $\pi$, quy tắc chọn hành động, và hồi báo, tổng phần thưởng tương lai có thể chiết khấu. Giá trị trạng thái $v_\pi(s)$ là kỳ vọng hồi báo bắt đầu từ trạng thái $s$ khi theo chính sách $\pi$.

## 4. Thử đoán trước
1. Nếu một robot nhận ảnh camera làm trạng thái, có thể lập bảng cho mọi ảnh có thể có không? Vì sao?
2. Khi một trạng thái chưa từng gặp có đặc trưng gần giống trạng thái đã học, hàm xấp xỉ có thể giúp gì?
3. Monte Carlo và TD khác nhau thế nào về thời điểm tạo mục tiêu huấn luyện?

## 5. Kiến thức cốt lõi

### 5.1. Bảng giá trị: rõ ràng nhưng không mở rộng tốt
Một **bảng giá trị** (value table) lưu một mục cho mỗi trạng thái, hoặc cho mỗi cặp trạng thái-hành động nếu cần ước lượng giá trị hành động. Cách này dễ hiểu: tra trạng thái là nhận được con số tương ứng. Bảng phù hợp khi số trạng thái và số hành động đều nhỏ.

Khi số trạng thái tăng, bảng cần nhiều bộ nhớ, dữ liệu và thời gian để điền chính xác. Tệ hơn, những trạng thái mới thường xuất hiện trong RL. Với biến liên tục hay cảm nhận phức tạp như hình ảnh, hầu hết trạng thái cụ thể chưa từng được trải nghiệm; mỗi ảnh khác một chút lại có thể đòi một ô riêng.

### 5.2. Thay bảng bằng hàm có tham số
**Xấp xỉ hàm** (function approximation) dùng một hàm nhận trạng thái và trả về số thực, với tham số có thể điều chỉnh. Ký hiệu thường dùng là $\hat v(s,w)$, trong đó $w=(w_1,\ldots,w_n)^T$ là vector trọng số. Hàm gần đúng giá trị thật $v_\pi(s)$ thay vì lưu mọi giá trị riêng lẻ. Một hàm có thể chỉ cần ít tham số, nhưng thay đổi một trọng số có thể ảnh hưởng ước lượng ở nhiều trạng thái.

```mermaid
flowchart LR
A["Tương tác theo chính sách"] --> B["Ví dụ trạng thái và mục tiêu"]
B --> C["Cập nhật trọng số w"]
C --> D["Hàm giá trị xấp xỉ"]
D --> E["Ước lượng cho trạng thái mới"]
```

### 5.3. Liên hệ với học có giám sát
**Học có giám sát** (supervised learning) học ánh xạ từ đầu vào sang mục tiêu dựa trên các cặp ví dụ. Trong dự đoán giá trị, trạng thái là đầu vào và mục tiêu là một ước lượng giá trị. Có thể xem các ví dụ dạng $S_t \mapsto V_t$ như dữ liệu huấn luyện. Với giá trị hành động, đầu vào là $(S_t,A_t)$ và mục tiêu là $Q_t$.

Tuy nhiên RL không đơn giản là một tập dữ liệu cố định. Tác tử tương tác với môi trường và liên tục sinh dữ liệu; trạng thái có thể tương quan theo thời gian. Hơn nữa, chính sách thay đổi có thể làm phân phối trạng thái đổi theo. Một số phương pháp học máy vốn thiết kế cho dữ liệu cố định vì vậy không thích nghi tốt nếu dùng nguyên xi.

### 5.4. Monte Carlo và TD tạo mục tiêu khác nhau
Với **Monte Carlo** (MC), sau khi có hồi báo của một lượt trải nghiệm, ta dùng hồi báo đó làm mục tiêu cho các trạng thái đã đi qua. Các ví dụ gần dạng học có giám sát với nhãn được tính từ kết quả quan sát trọn lượt. Mục tiêu vẫn có nhiễu vì mỗi lượt có thể cho hồi báo khác nhau.

**Sai phân thời gian** (temporal difference, TD) cập nhật sớm bằng mục tiêu dự báo một bước, chẳng hạn $R_{t+1}+\gamma\hat v(S_{t+1},w)$. Đây là bootstrapping: mục tiêu có dùng ước lượng hiện tại. Khi ước lượng đổi, mục tiêu cũng đổi; khác với nhãn cố định trong thiết lập giám sát cổ điển. **TD(0)** dùng mục tiêu một bước, còn **TD(\lambda)** pha trộn ảnh hưởng của dự báo nhiều bước đến hồi báo đầy đủ thông qua hệ số $\lambda$. Phương pháp động (DP) cũng đánh giá giá trị bằng kỳ vọng theo chính sách, thường giả định có mô hình chuyển trạng thái và phần thưởng.

| Cách tạo mục tiêu | Dữ liệu/mục tiêu | Điểm cần lưu ý |
|---|---|---|
| Monte Carlo | Hồi báo từ lượt trải nghiệm | Đợi kết quả lượt; mục tiêu không bootstrap |
| TD(0) | Phần thưởng kế tiếp cộng giá trị dự báo trạng thái sau | Cập nhật sớm; mục tiêu đổi theo ước lượng |
| TD(\lambda) | Kết hợp ảnh hưởng nhiều bước | $\lambda$ điều chỉnh mức pha trộn |
| DP | Kỳ vọng theo chính sách | Cần phép tính kỳ vọng, thường cần mô hình |

### 5.5. Tối ưu sai số có trọng số
Một cách đánh giá hàm là sai số bình phương trung bình gốc (RMSE) giữa dự đoán và giá trị mục tiêu trên các trạng thái, có thể tính trung bình theo phân phối trạng thái quan tâm. Trạng thái quan trọng hơn có thể nhận trọng số lớn hơn. Mục tiêu là tìm $w$ làm sai số nhỏ, không nhất thiết làm mọi trạng thái khớp hoàn toàn: một cập nhật có thể cải thiện nhóm trạng thái này nhưng làm nhóm khác kém đi.

Với hàm phức tạp như mạng nơ-ron, tối ưu có thể chỉ đạt cực tiểu cục bộ; quá trình cũng có thể phân kỳ khiến sai số tăng không giới hạn. Vì thế, khả năng biểu diễn tốt không tự đảm bảo quá trình học ổn định.

### 5.6. Gradient descent cập nhật từng bước
**Gradient descent** (hạ gradient) điều chỉnh trọng số theo hướng làm giảm sai số. Với một ví dụ $(S_t,v_\pi(S_t))$, cập nhật bán gradient một bước là:

$$w_{t+1}=w_t+\alpha\big(v_\pi(S_t)-\hat v(S_t,w_t)\big)\nabla_w\hat v(S_t,w_t).$$

Ở đây $\alpha$ là hệ số bước; $\nabla_w\hat v$ là vector đạo hàm riêng theo các trọng số. Phần trong ngoặc là sai số mục tiêu trừ dự đoán. Nếu dự đoán thấp hơn mục tiêu, cập nhật thường đẩy dự đoán lên; nếu cao hơn, đẩy xuống. Trong RL, mục tiêu có thể là hồi báo MC hoặc mục tiêu TD, nên không phải lúc nào cũng là giá trị thật đã biết.

Cập nhật nhỏ giúp cân bằng sai số giữa nhiều trạng thái, tránh một ví dụ làm thay đổi quá mạnh các dự đoán liên quan. Hệ số bước thường cần được chọn cẩn thận; trong một số thiết lập hội tụ, điều kiện chuẩn là giảm dần phù hợp theo thời gian. Không có bảo đảm chung rằng cứ giảm $\alpha$ là mọi kiến trúc và mục tiêu RL sẽ hội tụ.

### 5.7. Hàm tuyến tính và đặc trưng
Một **phương pháp tuyến tính** biểu diễn $\hat v(s,w)=w^T x(s)$, với $x(s)$ là vector đặc trưng trạng thái. Chẳng hạn đặc trưng có thể chỉ báo robot đang gần lon, cảm biến báo vật cản, hoặc vị trí nằm trong một vùng. Chất lượng đặc trưng ảnh hưởng mạnh đến chất lượng xấp xỉ: nếu bỏ mất việc có tường chắn, hai tình huống quan trọng có thể bị xem như nhau.

Coarse coding có thể dùng các vùng tròn chồng lấp: một trạng thái kích hoạt một số đặc trưng vùng, trạng thái gần đó có thể dùng chung vài trọng số. Vùng quá nhỏ hoặc quá xa khiến trạng thái không kích hoạt vùng nào; vùng quá dày ở khu vực khác khiến một số trạng thái được biểu diễn hoặc cập nhật nhiều hơn. Có thể đổi kích thước và số vùng, tăng độ phân giải ở chỗ cần thiết, hoặc dùng hình elip/hình chữ nhật, kể cả miền nhiều chiều. Tile coding dùng các ô vuông/lưới chồng lệch; mỗi trạng thái kích hoạt ô tương ứng trong từng lưới, nhờ vậy đặc trưng được xác định gọn. Một trạng thái không nằm trong ô của lưới cụ thể sẽ không kích hoạt đặc trưng từ lưới đó.

### 5.8. Tổng quát hóa và phân biệt
**Tổng quát hóa** (generalization) là áp dụng điều đã học từ tình huống này sang tình huống khác. Người học lái xe có thể mang kỹ năng sang xe hoặc thời tiết khác; trong RL, robot nhặt lon có thể gặp nhiều vị trí mà thời gian đi tới lon gần nhất tương tự. Chia sẻ đặc trưng giúp học nhanh hơn và giảm nhu cầu trải nghiệm mọi trạng thái.

**Khả năng phân biệt** (discrimination) là gán giá trị khác nhau khi tình huống cần phản ứng khác nhau. Robot thấy lon cách 3 feet sau bức tường cần đánh giá khác với lon cách 3 feet có đường đi thông thoáng. Bảng phân biệt từng trạng thái hoàn hảo nhưng không tổng quát hóa: các ô độc lập. Ở cực đối lập, một mô hình coi mọi trạng thái giống nhau tổng quát hóa tối đa nhưng chỉ học một giá trị trung bình, không phân biệt được tình huống. Xấp xỉ hữu ích cần cân bằng: chia sẻ giữa trạng thái tương tự và giữ khác biệt quan trọng khi có đủ dữ liệu.

### 5.9. Mở rộng sang giá trị hành động
Hàm có tham số cũng có thể ước lượng $\hat q(s,a,w)$ thay cho $\hat v(s,w)$. Với mục tiêu $Q_t$ cho cặp $(S_t,A_t)$, cập nhật có dạng:

$$w_{t+1}=w_t+\alpha\big(Q_t-\hat q(S_t,A_t,w_t)\big)\nabla_w\hat q(S_t,A_t,w_t).$$

Gradient-descent Sarsa($\lambda$) dùng sai số $\delta_t=R_{t+1}+\gamma\hat q(S_{t+1},A_{t+1},w_t)-\hat q(S_t,A_t,w_t)$ và vết dấu $e_t=\gamma\lambda e_{t-1}+\nabla_w\hat q(S_t,A_t,w_t)$, với $e_0=0$. Sau đó cập nhật $w\leftarrow w+\alpha\delta_t e_t$. Với đặc trưng rời rạc, vết dấu tích lũy có thể cộng thêm một vào thành phần hoạt động hoặc dùng vết thay thế đặt thành một. Bài về điều khiển sẽ phát triển thuật toán này chi tiết hơn.

## 6. Giải thích chi tiết
Một mô hình giá trị thường được gọi là hàm học máy có giám sát vì đầu vào và mục tiêu có hình thức như cặp dữ liệu. Nhưng cách tạo nhãn quyết định bản chất cập nhật. Monte Carlo tạo mục tiêu từ hồi báo quan sát được; TD tạo mục tiêu phụ thuộc vào dự đoán trước đó. TD tiết kiệm chờ đợi lượt kết thúc, song việc nhãn thay đổi làm nảy sinh bài toán ổn định.

RL có thể làm trực tuyến, nhận dữ liệu trong lúc tương tác, hoặc ngoại tuyến, học từ tập dữ liệu cố định thu thập sẵn. Trong trường hợp trực tuyến, phân phối dữ liệu và chính sách có thể đổi. Do đó, phương pháp phù hợp cần xử lý cập nhật liên tục và, nếu dùng bootstrapping, chịu được mục tiêu chuyển động. Không phải mọi thuật toán giám sát đều đáp ứng hai điều kiện này.

> [!TIP] Đọc cập nhật
> Hãy xác định ba phần: mục tiêu, dự đoán hiện tại và gradient. Sai số quyết định chiều sửa; gradient chỉ ra trọng số nào ảnh hưởng đến dự đoán.

> [!WARNING] Chia sẻ trọng số
> Một trọng số có thể ảnh hưởng nhiều trạng thái. Cập nhật tốt cho trạng thái vừa thấy vẫn có thể làm dự đoán ở trạng thái khác xấu đi, nhất là khi đặc trưng không phản ánh đúng khác biệt quan trọng.

> [!NOTE] Phạm vi hội tụ
> Công thức gradient descent là quy tắc cập nhật, không phải bảo đảm hội tụ cho mọi hàm xấp xỉ, phân phối dữ liệu và mục tiêu TD.

## 7. Ví dụ minh họa
Giả sử robot thu gom lon nhận hai đặc trưng nhị phân: $x_1=1$ nếu lon ở gần và $x_2=1$ nếu đường đi thông thoáng. Dùng mô hình tuyến tính $\hat v=w_1x_1+w_2x_2$. Xét trạng thái có lon gần nhưng bị tường chắn, nên $x=(1,0)$; giả sử mục tiêu giá trị MC của lượt này là $V=4$, trọng số hiện tại $w=(1,1)^T$, và hệ số bước $\alpha=0.1$. Đây là số tính tay để minh họa.

1. Dự đoán hiện tại là $\hat v=1\cdot1+1\cdot0=1$.
2. Sai số mục tiêu trừ dự đoán là $4-1=3$.
3. Gradient theo $w$ của mô hình tuyến tính là $x=(1,0)^T$.
4. Cập nhật: $w'=w+0.1\cdot3\cdot(1,0)^T=(1.3,1)^T$.

Trọng số đặc trưng “lon gần” tăng vì dự đoán thấp hơn mục tiêu. Trạng thái có đường thông thoáng cũng có $x_1=1$, nên giá trị của nó có thể đổi theo; trạng thái chỉ khác ở $x_2$ không bị tác động bởi bước cập nhật này. Ví dụ cho thấy mô hình chia sẻ trọng số tạo tổng quát hóa, còn lựa chọn đặc trưng quyết định nó phân biệt được những tình huống nào.

## 8. Thực hành
Một robot có mô hình $\hat v(s,w)=w^Tx(s)$. Với $w=(0.5,1)^T$, $x(s)=(1,2)^T$, mục tiêu $V=3.5$ và $\alpha=0.1$, hãy tính dự đoán, sai số và trọng số mới bằng cập nhật gradient descent. Sau đó nêu một điểm mạnh và một rủi ro khi dùng chung trọng số cho trạng thái gần nhau.

- [ ] Tính $\hat v(s,w)$.
- [ ] Tính $V-\hat v(s,w)$.
- [ ] Dùng gradient $x(s)$ để tính $w'$.
- [ ] Nêu tác động có thể xảy ra lên một trạng thái khác dùng chung đặc trưng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dự đoán là $0.5\cdot1+1\cdot2=2.5$; sai số là $3.5-2.5=1$. Vì gradient bằng $x(s)$, trọng số mới là $(0.5,1)^T+0.1\cdot1\cdot(1,2)^T=(0.6,1.2)^T$. Chia sẻ đặc trưng giúp trạng thái tương tự được hưởng lợi từ kinh nghiệm, nhưng cũng có thể làm đổi dự đoán ở trạng thái khác cần giá trị riêng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm bảng với hàm xấp xỉ** — bảng lưu giá trị độc lập theo từng trạng thái; hàm có tham số chia sẻ thông tin qua đặc trưng hoặc cấu trúc mô hình.
- **Nhầm MC với TD** — MC dùng hồi báo quan sát được sau lượt; TD dùng mục tiêu có giá trị dự báo và cập nhật sớm hơn.
- **Nhầm tổng quát hóa với phân biệt** — tổng quát hóa chia sẻ điều học giữa trạng thái tương tự; phân biệt giữ giá trị khác nhau khi tình huống cần hành động khác.
- **Nhầm giảm sai số một ví dụ với giảm mọi sai số** — cập nhật trên một trạng thái có thể làm dự đoán trạng thái khác đổi do trọng số dùng chung.

## 10. Giải thích bằng lời của bạn
1. Vì sao bảng giá trị gặp khó khi trạng thái là ảnh camera?
2. Một cặp trạng thái nào nên chia sẻ đặc trưng, và cặp nào cần phân biệt?
3. Trong công thức cập nhật, sai số và gradient lần lượt cho biết điều gì?
4. Bootstrapping khiến mục tiêu TD khác nhãn cố định của học có giám sát thế nào?

## 11. Câu hỏi ôn tập

### Câu 1
Khi nào bảng giá trị thường là lựa chọn khả thi?

A. Khi số trạng thái và hành động nhỏ, rời rạc  
B. Khi đầu vào là mọi ảnh camera có thể có  
C. Khi trạng thái liên tục và chưa thể liệt kê  
D. Khi cần chia sẻ trọng số giữa các trạng thái gần nhau  

**Đáp án:** A. **Giải thích:** Bảng dễ dùng khi số mục nhỏ; ảnh và biến liên tục làm số mục cần lưu rất lớn.

### Câu 2
Trong xấp xỉ hàm giá trị, $w$ thường là gì?

A. Một chính sách chọn hành động ngẫu nhiên  
B. Vector tham số điều chỉnh hàm ước lượng  
C. Phần thưởng của trạng thái kế tiếp  
D. Toàn bộ bảng chuyển trạng thái của môi trường  

**Đáp án:** B. **Giải thích:** Các thành phần của $w$ là trọng số có thể cập nhật để thay đổi dự đoán.

### Câu 3
Điểm nào mô tả đúng khác biệt quan trọng của mục tiêu TD so với nhãn giám sát cố định?

A. TD không cần trạng thái đầu vào  
B. TD luôn chờ hết mọi lượt trước khi học  
C. Mục tiêu TD có thể phụ thuộc vào ước lượng hiện tại  
D. Mục tiêu TD luôn là giá trị chính xác đã biết  

**Đáp án:** C. **Giải thích:** TD bootstrap từ ước lượng trạng thái sau, nên mục tiêu đổi khi ước lượng đổi.

### Câu 4
Trong cập nhật gradient descent cho $\hat v(s,w)$, hệ số $\alpha$ chủ yếu điều khiển điều gì?

A. Số lượng trạng thái trong môi trường  
B. Chính sách nào sinh dữ liệu  
C. Mức chiết khấu phần thưởng tương lai  
D. Độ lớn mỗi bước thay đổi trọng số  

**Đáp án:** D. **Giải thích:** $\alpha$ là hệ số bước; $\gamma$ mới là hệ số chiết khấu.

### Câu 5
Chọn các phát biểu đúng về Monte Carlo và TD (chọn nhiều).

A. Monte Carlo có thể dùng hồi báo của lượt làm mục tiêu  
B. TD(0) không dùng ước lượng của trạng thái kế tiếp  
C. TD dùng bootstrapping nên mục tiêu phụ thuộc ước lượng  
D. DP tính kỳ vọng theo chính sách  

**Đáp án:** A, C, D. **Giải thích:** TD(0) dùng phần thưởng kế tiếp cộng giá trị dự báo trạng thái sau; do đó B sai.

### Câu 6
Đúng hay sai: Phương pháp bảng vừa phân biệt từng trạng thái riêng, vừa tự tổng quát hóa từ trạng thái đã học sang trạng thái gần đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Các ô bảng độc lập, nên bảng phân biệt tốt nhưng không tự chia sẻ giá trị giữa trạng thái.

### Câu 7
Giả sử robot nhìn thấy hai lon cách cùng khoảng cách; một lon bị tường chắn, một lon có đường thông. Vì sao bộ đặc trưng cần ghi nhận tình trạng vật cản?

**Đáp án:** Nếu chỉ mã hóa khoảng cách, hai trạng thái có thể nhận dự đoán giống nhau dù hành động phù hợp khác nhau. Đặc trưng vật cản giúp mô hình phân biệt hai tình huống.

## 12. Tóm tắt kiến thức
- Bảng giá trị dễ hiểu và hợp với không gian nhỏ, nhưng tốn bộ nhớ và khó bao phủ trạng thái liên tục hay cảm nhận phức tạp.
- Hàm có tham số nén biểu diễn và tổng quát hóa; trọng số dùng chung cũng khiến cập nhật ở trạng thái này ảnh hưởng trạng thái khác.
- Monte Carlo tạo mục tiêu từ hồi báo; TD bootstrap bằng dự đoán, còn DP tính kỳ vọng theo chính sách.
- Gradient descent cập nhật trọng số theo sai số và gradient; bước nhỏ giúp kiểm soát thay đổi nhưng không bảo đảm hội tụ phổ quát.
- Đặc trưng quyết định sự cân bằng giữa tổng quát hóa trạng thái tương tự và phân biệt trạng thái khác biệt.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- Reinforcement Learning: An Introduction
- Supervised Learning
- Gradient Descent
- Temporal Difference Learning

## 14. Bài học tiếp theo
[Mục tiêu dự đoán on-policy: sai số giá trị](./02-muc-tieu-du-doan-on-policy-sai-so-gia-tri.md) sẽ làm rõ phân phối trạng thái và cách xác định sai số giá trị phù hợp với chính sách đang đánh giá.
