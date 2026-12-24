---
id: "gan--07"
title: "WGAN-GP: phạt gradient thay cho cắt trọng số"
description: "Giải thích cách WGAN-GP dùng gradient penalty để ràng buộc critic ổn định hơn, đồng thời vận dụng hàm mất mát và tham số cơ bản khi huấn luyện."
order: 3
duration: 30
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "wgan-gp", "gradient-penalty"]
objectives:
  - "Giải thích vì sao weight clipping có thể làm WGAN huấn luyện kém ổn định."
  - "Mô tả cách tính gradient penalty trên mẫu nội suy giữa ảnh thật và ảnh giả."
  - "So sánh hàm mất mát WGAN-GP với cách dùng weight clipping trong WGAN."
  - "Vận dụng các thành phần loss và tham số cơ bản để phân tích một tình huống huấn luyện."
prerequisites:
  - "WGAN và khoảng cách Wasserstein"
assessment: true
---

# WGAN-GP: phạt gradient thay cho cắt trọng số
> [!SUMMARY] Tóm tắt nhanh
> WGAN-GP thay việc cắt trọng số critic bằng một khoản phạt khiến độ lớn gradient đầu vào gần 1 trên các điểm nội suy giữa ảnh thật và ảnh sinh. Cách này áp đặt ràng buộc Lipschitz mềm hơn, thường giúp huấn luyện ổn định và giữ critic đủ năng lực biểu diễn.

## 1. Tổng quan
WGAN dùng critic để đo chênh lệch điểm trung bình giữa ảnh thật và ảnh giả, nhưng critic cần thỏa ràng buộc Lipschitz để phép xấp xỉ Wasserstein có ý nghĩa. WGAN ban đầu áp đặt gần đúng điều kiện đó bằng cách cắt trọng số sau mỗi lần cập nhật. Cắt quá mạnh có thể làm critic yếu, còn cắt không phù hợp có thể dẫn đến hành vi và gradient không mong muốn. WGAN-GP thay cách cắt bằng một khoản phạt trực tiếp lên gradient của critic, nên đây là bước tiếp theo sau [WGAN và khoảng cách Wasserstein](./02-wgan-va-khoang-cach-wasserstein.md).

## 2. Mục tiêu học tập
- [ ] Giải thích vì sao weight clipping có thể làm WGAN huấn luyện kém ổn định.
- [ ] Mô tả cách tính gradient penalty trên mẫu nội suy giữa ảnh thật và ảnh giả.
- [ ] So sánh hàm mất mát WGAN-GP với cách dùng weight clipping trong WGAN.
- [ ] Vận dụng các thành phần loss và tham số cơ bản để phân tích một tình huống huấn luyện.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ rằng critic của WGAN xuất điểm số chứ không phải xác suất, và mục tiêu của nó là tăng chênh lệch điểm trung bình giữa ảnh thật với ảnh giả. Generator cố giảm chênh lệch ấy bằng cách làm ảnh sinh giống phân phối ảnh thật hơn. Bài trước, [WGAN và khoảng cách Wasserstein](./02-wgan-va-khoang-cach-wasserstein.md), cũng giới thiệu ràng buộc Lipschitz và weight clipping.

Hai ý cần nhớ:

- $P_R$ là phân phối dữ liệu ảnh thật; $P_G$ là phân phối do generator tạo ra.
- Gradient cho biết đầu ra thay đổi thế nào khi đầu vào thay đổi. Gradient gần 0 cho tín hiệu yếu; gradient có độ lớn quá lớn có thể gây cập nhật bất ổn.

## 4. Thử đoán trước
1. Vì sao giới hạn mọi trọng số của critic vào một khoảng hẹp có thể làm critic khó biểu diễn?
2. Nếu muốn độ lớn gradient của critic gần 1, nên đo gradient theo trọng số hay theo ảnh đầu vào?
3. Vì sao WGAN-GP lấy mẫu ở giữa ảnh thật và ảnh giả thay vì chỉ kiểm tra hai đầu?

## 5. Kiến thức cốt lõi

### 5.1. Mục tiêu của critic và generator
WGAN đánh giá sự khác biệt giữa hai phân phối qua chênh lệch kỳ vọng điểm do critic đưa ra. Critic cố tối đa hóa đại lượng này: ảnh thật được chấm điểm cao hơn ảnh giả. Generator cố tối thiểu hóa chênh lệch, tức tạo ảnh khiến critic khó phân biệt bằng điểm số. Đây là mục tiêu tối ưu đối kháng; nó không đồng nghĩa với việc mỗi ảnh riêng lẻ được so sánh theo từng pixel.

### 5.2. Vì sao weight clipping có giới hạn
**Weight clipping** (cắt trọng số) ép từng tham số của critic vào khoảng hữu hạn sau bước cập nhật. Mục đích là hạn chế độ biến thiên của critic để gần với điều kiện 1-Lipschitz. Tuy nhiên, ràng buộc từng trọng số không trực tiếp bảo đảm gradient đầu vào có độ lớn phù hợp tại mọi vị trí.

Clipping quá chặt có thể làm critic thiếu năng lực biểu diễn, khiến điểm số không phản ánh tốt khác biệt giữa hai phân phối. Nếu chọn khoảng clipping không phù hợp, quá trình tối ưu có thể kém hiệu quả và thiếu ổn định. Hệ quả có thể là gradient của critic theo đầu vào quá nhỏ hoặc quá lớn. Gradient tiêu biến là độ lớn tiến gần 0; gradient bùng nổ là độ lớn tăng quá lớn. Hai hiện tượng này đều gây khó cho cập nhật, nhưng không phải cùng một điều.

### 5.3. Gradient penalty hoạt động thế nào
**Gradient penalty** (khoản phạt gradient, viết tắt GP) đánh giá gradient của critic theo đầu vào ảnh. WGAN-GP tạo các mẫu nội suy giữa ảnh thật $x_r$ và ảnh giả $x_g$:

$$\hat{x}=\epsilon x_r+(1-\epsilon)x_g, \quad \epsilon\sim U(0,1)$$

Tại mỗi mẫu nội suy $\hat{x}$, ta đo norm L2 của gradient đầu ra critic theo đầu vào. Khoản phạt kéo norm này về gần 1. Ký hiệu $\lambda$ là hệ số điều chỉnh mức phạt; bài báo *Improved Training of Wasserstein GANs* dùng $\lambda=10$ trong các thí nghiệm được nêu. Mục đích không phải ép mọi gradient ở mọi điểm trong không gian ảnh bằng 1, mà áp dụng phạt tại các mẫu nội suy được lấy giữa hai phân phối.

### 5.4. Hàm mất mát WGAN-GP
Nếu viết theo cách critic được tối đa hóa, mục tiêu gồm chênh lệch điểm thật/giả trừ khoản phạt:

$$J_D=\mathbb{E}_{x_r\sim P_R}[D(x_r)]-\mathbb{E}_{x_g\sim P_G}[D(x_g)]-\lambda\mathbb{E}_{\hat{x}}\left[(\|\nabla_{\hat{x}}D(\hat{x})\|_2-1)^2\right]$$

Trong mã huấn luyện dùng tối ưu hóa giảm loss, người viết thường đổi dấu thành dạng tương đương:

$$L_D=\mathbb{E}_{x_g\sim P_G}[D(x_g)]-\mathbb{E}_{x_r\sim P_R}[D(x_r)]+\lambda\mathbb{E}_{\hat{x}}\left[(\|\nabla_{\hat{x}}D(\hat{x})\|_2-1)^2\right]$$

Ở đây $D$ là critic. Thành phần đầu là loss critic, thể hiện chênh lệch điểm; thành phần sau là GP, phạt độ lệch khỏi norm 1. Generator thường tối thiểu hóa $L_G=-\mathbb{E}_{x_g\sim P_G}[D(x_g)]$. Vì quy ước dấu có thể đổi theo cách viết mục tiêu tối đa hóa hay loss tối thiểu hóa, cần đọc công thức cùng quy ước cập nhật.

### 5.5. So sánh hai cách ràng buộc

| Khía cạnh | WGAN với clipping | WGAN-GP |
|---|---|---|
| Cách áp đặt | Cắt từng trọng số critic vào khoảng đặt trước | Phạt norm gradient critic theo ảnh đầu vào |
| Nơi áp dụng | Trên tham số mạng | Trên mẫu nội suy giữa ảnh thật và ảnh giả |
| Rủi ro chính | Clipping quá chặt làm critic kém năng lực | GP thêm thành phần loss và cần tính gradient bậc cao khi cập nhật |
| Tác động mong muốn | Gần đúng ràng buộc Lipschitz bằng giới hạn trọng số | Giữ norm gradient gần 1 tại các điểm được lấy mẫu |
| Kết quả kỳ vọng | Có thể kém hiệu quả, thiếu ổn định | Thường ổn định hơn trên nhiều cấu hình GAN |

```mermaid
flowchart LR
A["Ảnh thật x_r"] --> C["Nội suy x_hat"]
B["Ảnh giả x_g"] --> C
C --> D["Tính gradient critic"]
D --> E["Phạt norm lệch khỏi 1"]
E --> F["Cập nhật critic và generator"]
```

### 5.6. Tham số và năng lực mô hình
Theo tài liệu khóa học, hệ số phạt $\lambda=10$ và learning rate được ghi là $0.0001$. Các giá trị này là điểm tham chiếu trong thiết lập được mô tả, không phải công thức đảm bảo tốt cho mọi dữ liệu, kiến trúc hay phần cứng. $\beta_1$ và $\beta_2$ là các hệ số của thuật toán tối ưu (thường là Adam), điều khiển mức ảnh hưởng của trung bình động gradient và bình phương gradient. Cần chọn chúng phù hợp với cấu hình huấn luyện thay vì xem chúng như thành phần của công thức GP.

Chất lượng kết quả còn phụ thuộc vào năng lực kiến trúc, dữ liệu, cách cập nhật critic và generator, cùng siêu tham số. WGAN có cấu trúc hoặc năng lực hạn chế có thể không tạo ảnh chất lượng cao. WGAN-GP cải thiện cách ràng buộc critic và thường giúp mô hình biểu diễn, học ổn định hơn; bản thân GP không thể bù cho dữ liệu hay kiến trúc không phù hợp.

## 6. Giải thích chi tiết

### Vì sao phạt gradient thay vì cắt tham số?
Trọng số là các núm bên trong mạng, còn ràng buộc Lipschitz nói về mức thay đổi đầu ra khi đầu vào thay đổi. Cắt núm không đo trực tiếp mức thay đổi đó: nhiều trọng số nhỏ vẫn có thể kết hợp thành hàm có độ dốc không phù hợp, và một mạng bị bó quá chặt có thể mất khả năng chấm điểm hữu ích. GP đặt khoản phạt lên đại lượng gần trực tiếp hơn với điều kiện cần kiểm soát: norm gradient của critic theo ảnh.

**L2 norm** (chuẩn L2) gộp độ lớn các thành phần gradient thành một con số không âm. Nếu norm tại điểm nội suy là 0.4, độ lệch khỏi 1 là 0.6 và bình phương độ lệch là 0.36 (tính tay). Nếu norm là 1.2, độ lệch là 0.2 và bình phương là 0.04 (tính tay). Khoản phạt lớn hơn ở trường hợp thứ nhất; tuy nhiên, mức đóng góp cuối còn được nhân với $\lambda$ và lấy trung bình trên các mẫu nội suy.

> [!TIP] Mẹo đọc công thức
> Tách loss thành hai phần: critic muốn điểm thật trừ điểm giả lớn; GP muốn norm gradient gần 1. Dấu của toàn bộ biểu thức có thể đảo khi chuyển từ mục tiêu tối đa sang loss cần tối thiểu.

> [!WARNING] Giới hạn của GP
> GP là một ràng buộc mềm được lấy mẫu trên các đoạn nối ảnh thật với ảnh giả. Nó không chứng minh critic 1-Lipschitz trên toàn bộ không gian đầu vào và không bảo đảm ảnh sinh luôn đẹp hoặc đa dạng.

WGAN-GP được đề xuất trong bài *Improved Training of Wasserstein GANs* của Gulrajani và cộng sự. Phương pháp này thay clipping để tránh một số hành vi không mong muốn của WGAN tiêu chuẩn và được báo cáo là huấn luyện ổn định trên nhiều loại GAN. “Ổn định hơn” không có nghĩa mọi cấu hình đều hội tụ; vẫn cần theo dõi loss, gradient, mẫu ảnh và độ đa dạng.

## 7. Ví dụ minh họa
Giả sử một nhóm đang huấn luyện mô hình sinh ảnh đồ vật. Critic cho điểm ảnh thật trung bình cao hơn ảnh giả, nhưng sau vài cập nhật clipping chặt, critic trả về điểm số gần nhau cho nhiều ảnh và generator gần như không nhận tín hiệu phân biệt.

1. Nhóm nhận ra clipping giới hạn trực tiếp trọng số và có thể làm critic thiếu năng lực, chứ không kiểm soát trực tiếp norm gradient theo ảnh.
2. Với mỗi cặp ảnh thật $x_r$ và ảnh sinh $x_g$, nhóm lấy $\epsilon$ trong đoạn từ 0 đến 1 rồi tạo $\hat{x}=\epsilon x_r+(1-\epsilon)x_g$. Mẫu này nằm trên đoạn thẳng giữa hai ảnh trong không gian đầu vào.
3. Nhóm tính $\nabla_{\hat{x}}D(\hat{x})$, lấy norm L2, rồi đưa $(\|\nabla_{\hat{x}}D(\hat{x})\|_2-1)^2$ vào loss critic. Ví dụ, nếu norm tính được là 1.2, bình phương độ lệch bằng 0.04 (tính tay).
4. Nhóm nhân trung bình khoản phạt với $\lambda$, rồi cập nhật critic theo loss có GP. Generator tiếp tục được cập nhật để giảm chênh lệch điểm.
5. Nhóm kiểm tra cả mẫu ảnh và độ đa dạng. Loss ổn định hơn là tín hiệu hữu ích, nhưng không đủ để kết luận ảnh đã đạt chất lượng cao.

## 8. Thực hành
**Đề:** Một cấu hình có $\lambda=10$. Tại một mẫu nội suy, norm gradient critic là 0.5. Hãy tính phần phạt trước khi nhân với $\lambda$, rồi nêu vì sao WGAN-GP đặt khoản phạt này vào loss critic.

- [ ] Tính độ lệch giữa norm và 1.
- [ ] Bình phương độ lệch để có khoản phạt tại mẫu này.
- [ ] Nêu vai trò của khoản phạt trong ràng buộc critic.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Độ lệch là $|0.5-1|=0.5$, nên khoản phạt tại mẫu này trước khi nhân với $\lambda$ là $0.5^2=0.25$ (tính tay). Khi nhân hệ số phạt 10, phần đóng góp là 2.5 (tính tay). GP khuyến khích norm gradient critic gần 1 tại mẫu nội suy, giúp áp đặt ràng buộc Lipschitz mềm hơn cắt trọng số.

</details>

## 9. Những lỗi thường gặp
- **Nhầm gradient tiêu biến với gradient bùng nổ** — tiêu biến có độ lớn gần 0; bùng nổ có độ lớn quá lớn.
- **Nhầm clipping trọng số với phạt gradient đầu vào** — clipping giới hạn tham số; GP đo đạo hàm đầu ra critic theo ảnh.
- **Nhầm norm gần 1 ở mọi điểm với mục tiêu GP** — GP áp phạt trên các mẫu nội suy được lấy mẫu, không bảo đảm điều kiện toàn cục.
- **Nhầm WGAN-GP với bảo đảm chất lượng ảnh** — phương pháp cải thiện ràng buộc và tính ổn định, nhưng chất lượng còn tùy dữ liệu, kiến trúc và cách huấn luyện.

## 10. Giải thích bằng lời của bạn
1. Vì sao cắt trọng số không trực tiếp bảo đảm critic có gradient đầu vào phù hợp?
2. Hãy diễn đạt bằng lời cách tạo một mẫu nội suy giữa ảnh thật và ảnh giả.
3. Trong công thức GP, norm gradient lệch khỏi 1 thì khoản phạt thay đổi ra sao?
4. Vì sao loss ổn định chưa đủ để kết luận ảnh sinh chất lượng cao?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của gradient penalty trong WGAN-GP là gì?

A. Ép generator tạo ảnh có cùng số pixel với ảnh thật  
B. Giữ norm gradient critic theo đầu vào gần 1 tại các mẫu được lấy  
C. Biến điểm critic thành xác suất trong khoảng từ 0 đến 1  
D. Loại bỏ hoàn toàn nhu cầu cập nhật critic  

**Đáp án:** B. **Giải thích:** GP phạt độ lệch norm gradient critic khỏi 1; nó không đổi đầu ra thành xác suất hoặc bỏ cập nhật critic.

### Câu 2

WGAN-GP đo gradient của critic theo đại lượng nào để tính khoản phạt?

A. Theo learning rate của generator  
B. Theo trọng số của lớp cuối cùng  
C. Theo ảnh đầu vào tại mẫu nội suy  
D. Theo số vòng cập nhật critic  

**Đáp án:** C. **Giải thích:** Gradient được tính theo đầu vào $\hat{x}$; learning rate và số vòng cập nhật không phải biến lấy đạo hàm trong GP.

### Câu 3

Vì sao clipping quá chặt có thể làm critic hoạt động kém?

A. Nó có thể hạn chế năng lực biểu diễn của critic  
B. Nó làm phân phối ảnh thật biến mất khỏi dữ liệu  
C. Nó buộc generator phải dùng chuẩn L2  
D. Nó tự động làm learning rate bằng 0  

**Đáp án:** A. **Giải thích:** Giới hạn trọng số quá chặt có thể khiến critic quá yếu; các lựa chọn còn lại không phải hệ quả trực tiếp của clipping.

### Câu 4

Trong công thức GP, nếu norm gradient tại một mẫu là 1.2, khoản phạt trước hệ số $\lambda$ bằng bao nhiêu?

A. 0.2  
B. 0.12  
C. 1.44  
D. 0.04  

**Đáp án:** D. **Giải thích:** Bình phương độ lệch là $(1.2-1)^2=0.2^2=0.04$ (tính tay).

### Câu 5

Những phát biểu nào đúng về WGAN-GP? (chọn nhiều)

A. Phạt norm gradient critic tại mẫu nội suy giữa ảnh thật và ảnh giả.  
B. Bảo đảm critic 1-Lipschitz ở mọi điểm trong không gian ảnh.  
C. Dùng $\lambda$ để điều chỉnh mức đóng góp của khoản phạt.  
D. Loại bỏ hoàn toàn nhu cầu theo dõi chất lượng và độ đa dạng ảnh.  

**Đáp án:** A, C. **Giải thích:** GP được tính trên mẫu nội suy và được cân bằng bởi $\lambda$; nó không đưa ra bảo đảm toàn cục hay thay thế đánh giá ảnh.

### Câu 6

Đúng hay sai: Gradient bùng nổ là hiện tượng độ lớn gradient tiến gần về 0.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Độ lớn gần 0 là gradient tiêu biến; gradient bùng nổ có độ lớn quá lớn.

### Câu 7

Theo tài liệu khóa học, giá trị $\lambda$ được dùng trong bài báo gốc *Improved Training of Wasserstein GANs* là bao nhiêu?

A. 0.0001  
B. 1  
C. 10  
D. 100  

**Đáp án:** C. **Giải thích:** Tài liệu khóa học nêu $\lambda=10$; $0.0001$ là learning rate được ghi riêng.

### Câu 8

Vì sao WGAN-GP thường được xem là cải tiến so với WGAN dùng weight clipping, và giới hạn nào vẫn còn?

**Đáp án:** WGAN-GP phạt norm gradient critic theo ảnh đầu vào tại mẫu nội suy, nên áp đặt ràng buộc Lipschitz trực tiếp và thường ổn định hơn việc giới hạn từng trọng số. Đây là ràng buộc mềm trên các điểm được lấy mẫu, vì vậy không bảo đảm hội tụ hay chất lượng ảnh trong mọi cấu hình.

## 12. Tóm tắt kiến thức
- WGAN cần ràng buộc Lipschitz cho critic; clipping trọng số là cách gần đúng nhưng có thể hạn chế năng lực và làm huấn luyện kém ổn định.
- WGAN-GP lấy mẫu nội suy giữa phân phối ảnh thật $P_R$ và ảnh sinh $P_G$.
- GP phạt bình phương độ lệch giữa norm gradient critic theo ảnh đầu vào và 1.
- Hàm loss gồm chênh lệch điểm critic và khoản phạt có trọng số $\lambda$; cần nhất quán quy ước dấu.
- Theo tài liệu khóa học, $\lambda=10$ và learning rate $0.0001$; các giá trị này không bảo đảm phù hợp cho mọi thiết lập.
- WGAN-GP thường cải thiện độ ổn định, nhưng không bảo đảm chất lượng ảnh hoặc tính Lipschitz toàn cục.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa *Complete Guide to GANs*.
- *Improved Training of Wasserstein GANs*.
- *Wasserstein GAN*.
- Ràng buộc Lipschitz và định lý Kantorovich–Rubinstein.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: DCGAN và WGAN](./04-on-tap-dcgan-va-wgan.md) để củng cố sự khác biệt giữa DCGAN, WGAN và cách WGAN-GP xử lý ràng buộc critic.
