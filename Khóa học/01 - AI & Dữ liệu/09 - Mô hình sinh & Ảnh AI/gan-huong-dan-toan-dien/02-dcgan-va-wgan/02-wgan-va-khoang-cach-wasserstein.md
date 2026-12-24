---
id: "gan--06"
title: "WGAN và khoảng cách Wasserstein"
description: "Giải thích cách WGAN dùng khoảng cách Wasserstein và critic để cải thiện tín hiệu huấn luyện, đồng thời nhận diện giới hạn của weight clipping."
order: 2
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "wasserstein", "wgan"]
objectives:
  - "Giải thích mục tiêu phân phối và trực giác của khoảng cách Wasserstein."
  - "So sánh hàm mục tiêu GAN truyền thống với WGAN và vai trò của critic."
  - "Mô tả ràng buộc Lipschitz và cách weight clipping được dùng trong WGAN."
  - "Phân tích lợi ích và giới hạn của WGAN khi huấn luyện mô hình sinh."
prerequisites:
  - "DCGAN: GAN với mạng tích chập"
assessment: true
---

# WGAN và khoảng cách Wasserstein
> [!SUMMARY] Tóm tắt nhanh
> WGAN thay cách đo sự khác nhau giữa ảnh thật và ảnh sinh bằng khoảng cách Wasserstein, giúp tín hiệu học hữu ích hơn trong nhiều tình huống GAN truyền thống gặp khó. Bài này giải thích trực giác đó, vai trò của critic và vì sao weight clipping có thể gây giới hạn.

## 1. Tổng quan
GAN truyền thống có thể huấn luyện chập chờn: loss khó diễn giải, generator đôi khi chỉ tạo vài kiểu ảnh, hoặc nhận gradient quá yếu khi discriminator quá giỏi. WGAN, được giới thiệu năm 2017, thay đổi cách đánh giá chênh lệch giữa phân phối ảnh sinh và ảnh thật. Ý tưởng này nối tiếp phần kiến trúc tích chập trong [DCGAN: GAN với mạng tích chập](./01-dcgan-gan-voi-mang-tich-chap.md), nhưng trọng tâm ở đây là hàm mục tiêu và tín hiệu tối ưu. WGAN cải thiện độ ổn định trong nhiều trường hợp, song không bảo đảm mọi lần huấn luyện đều hội tụ hay ảnh luôn đẹp.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu phân phối và trực giác của khoảng cách Wasserstein.
- [ ] So sánh hàm mục tiêu GAN truyền thống với WGAN và vai trò của critic.
- [ ] Mô tả ràng buộc Lipschitz và cách weight clipping được dùng trong WGAN.
- [ ] Phân tích lợi ích và giới hạn của WGAN khi huấn luyện mô hình sinh.

## 3. Kiến thức cần chuẩn bị
Bạn nên nắm ý tưởng generator tạo ảnh từ vector nhiễu và discriminator phân biệt ảnh thật với ảnh giả trong [DCGAN: GAN với mạng tích chập](./01-dcgan-gan-voi-mang-tich-chap.md). Hai khái niệm cần nhớ:

- **Phân phối xác suất** mô tả mức độ thường gặp của các loại mẫu. $P_G$ là phân phối ảnh do generator tạo ra; $P_R$ là phân phối ảnh thật từ dữ liệu huấn luyện.
- **Gradient** là tín hiệu cho biết tham số cần thay đổi theo hướng nào để làm giảm mục tiêu. Nếu tín hiệu quá nhỏ, generator gần như không biết phải cải thiện ra sao.

## 4. Thử đoán trước
1. Nếu ảnh giả rất khác ảnh thật, một thước đo hữu ích nên cho generator tín hiệu như thế nào?
2. Vì sao discriminator dự đoán gần như hoàn hảo đôi khi lại khiến generator khó học?
3. “Critic” khác discriminator ở điểm nào nếu cả hai đều nhận ảnh làm đầu vào?

## 5. Kiến thức cốt lõi

### 5.1. Từ hai phân phối đến một thước đo
Mục tiêu của GAN là làm $P_G$ gần $P_R$. Chẳng hạn, nếu dữ liệu có nhiều giống chó, phân phối thật chứa sự đa dạng đó; generator chỉ sinh một giống thì phân phối sinh chưa bao phủ dữ liệu. Để học, ta cần một đại lượng biểu diễn độ khác nhau giữa hai phân phối.

Các thước đo thường gặp gồm **Kullback–Leibler divergence** (độ phân kỳ KL), **Jensen–Shannon divergence** (độ phân kỳ JS) và khoảng cách Wasserstein. GAN cổ điển thường dùng mục tiêu liên quan tới JS. Khi hai phân phối nằm trên những vùng ít hoặc không chồng lấp, tín hiệu dựa trên JS có thể không thay đổi hữu ích theo vị trí của mẫu giả; discriminator dễ phân loại đúng và gradient truyền về generator yếu.

### 5.2. Trực giác khoảng cách Wasserstein
**Wasserstein distance** (khoảng cách Wasserstein), còn gọi là **Earth mover’s distance** (khoảng cách vận chuyển đất), đo “công sức” cần để biến đổi phân phối này thành phân phối kia. Hãy tưởng tượng phân phối là những đống đất: cần chuyển bao nhiêu khối lượng, đi bao xa, để đống đất ban đầu khớp với hình dạng đích. Đây là trực giác, không phải cách triển khai thực tế bằng xe chở đất.

**Wasserstein loss** (hàm mất mát Wasserstein) dùng để ước lượng khoảng cách này trong WGAN. Nếu các mẫu giả còn xa vùng mẫu thật, một critic được ràng buộc phù hợp có thể đưa ra điểm số thay đổi theo mức độ “xa gần”, tạo tín hiệu có ích hơn việc chỉ báo thật hay giả.

### 5.3. Discriminator trở thành critic
Trong WGAN, mạng đánh giá được gọi là **critic** (mạng chấm điểm). Nó không nhất thiết xuất xác suất từ 0 đến 1. Thay vào đó, nó gán điểm cho đầu vào. Critic muốn làm chênh lệch điểm trung bình giữa ảnh thật và ảnh sinh lớn; generator muốn làm chênh lệch đó nhỏ đi.

Có thể viết dạng mục tiêu lý tưởng:

$$W(P_R,P_G) = \sup_{\|f\|_L \leq 1} \left(\mathbb{E}_{x\sim P_R}[f(x)]-\mathbb{E}_{\tilde{x}\sim P_G}[f(\tilde{x})]\right)$$

Trong đó $f$ là critic và điều kiện Lipschitz giới hạn mức độ thay đổi của nó. Thực tế dùng critic dạng mạng nơ-ron để xấp xỉ hàm phù hợp, không giải trực tiếp bài toán tối ưu trên mọi hàm.

### 5.4. Ràng buộc Lipschitz và weight clipping
**Ràng buộc Lipschitz** (ràng buộc Lipschitz) yêu cầu đầu ra của critic không thay đổi quá nhanh khi đầu vào thay đổi. Với điều kiện 1-Lipschitz, chênh lệch đầu ra bị chặn bởi khoảng cách giữa đầu vào. Điều kiện này là phần cốt yếu để cách diễn giải khoảng cách Wasserstein có cơ sở.

WGAN ban đầu dùng **weight clipping** (cắt trọng số): sau mỗi lần cập nhật critic, ép các trọng số vào một khoảng nhỏ, thường ký hiệu $[-c,c]$. Việc này là một cách đơn giản để hạn chế critic, nhưng chỉ là biện pháp gần đúng cho ràng buộc Lipschitz; clipping không bảo đảm trực tiếp mọi gradient đầu vào đều thỏa điều kiện mong muốn.

### 5.5. Quy trình tối ưu

```mermaid
flowchart LR
A["Lấy ảnh thật"] --> C["Critic chấm điểm"]
B["Sinh ảnh giả"] --> C
C --> D["Tối đa chênh lệch điểm"]
D --> E["Cắt trọng số critic"]
E --> F["Generator giảm chênh lệch"]
F --> B
```

Critic thường được cập nhật nhiều lần trong khi generator cập nhật ít lần hơn, để critic theo kịp việc đánh giá phân phối đang thay đổi. Một dạng loss thực hành cho critic là $L_C=\mathbb{E}[C(\tilde{x})]-\mathbb{E}[C(x)]$; tối thiểu hóa biểu thức này tương đương đẩy điểm ảnh thật lên và điểm ảnh giả xuống. Generator tối thiểu hóa $L_G=-\mathbb{E}[C(G(z))]$, tức tìm ảnh được critic chấm cao. Dấu có thể đổi tùy quy ước phần mềm, nên cần đọc đúng định nghĩa loss.

### 5.6. So sánh GAN truyền thống và WGAN

| Khía cạnh | GAN truyền thống | WGAN |
|---|---|---|
| Mạng đánh giá | Discriminator thường dự đoán xác suất thật/giả | Critic trả điểm số thực |
| Mục tiêu | Tối ưu trò chơi phân loại đối kháng, thường liên hệ JS | Ước lượng khoảng cách Wasserstein qua chênh lệch điểm kỳ vọng |
| Tín hiệu học | Có thể yếu khi phân phối ít chồng lấp | Thường hữu ích hơn khi critic và ràng buộc được thiết lập tốt |
| Diễn giải loss | Không nhất thiết phản ánh chất lượng ảnh theo cách đơn giản | Có thể theo dõi xu hướng khoảng cách ước lượng, nhưng không phải thước đo chất lượng tuyệt đối |
| Ràng buộc | Không dùng clipping kiểu WGAN gốc | WGAN gốc dùng weight clipping để áp đặt gần đúng giới hạn critic |

## 6. Giải thích chi tiết

### Vì sao có thể giảm vanishing gradients?
**Vanishing gradients** (gradient tiêu biến) là tình trạng gradient truyền tới generator quá nhỏ để cập nhật hiệu quả. Trong GAN cổ điển, nếu discriminator quá giỏi, đầu ra phân loại có thể bão hòa; generator nhận ít thông tin về cách dịch chuyển mẫu giả để tiến gần dữ liệu thật. Khoảng cách Wasserstein được xây dựng để có thể thay đổi liên tục hơn theo vị trí các phân phối, kể cả khi chúng chưa chồng lấp, miễn critic được học và ràng buộc thích hợp. Vì vậy WGAN thường giảm vấn đề này; không nên hiểu là gradient luôn lớn hoặc không bao giờ tiêu biến.

### Vì sao có thể giảm mode collapse?
**Mode collapse** (sụp đổ mode) xảy ra khi generator chỉ tạo một nhóm mẫu nhỏ, dù dữ liệu có nhiều kiểu. Ví dụ, tập huấn luyện có mười giống chó nhưng generator chủ yếu tạo một hoặc hai giống. Trong một kịch bản khác, mô hình chỉ phát ra chữ số 1 và 8 dù dữ liệu gồm nhiều chữ số. Khi critic học được cách đánh giá phân phối ổn định hơn và không mắc kẹt ở một vùng tối ưu, nó có thể chấm thấp các kiểu ảnh generator lặp lại; generator khi đó có động lực thử vùng khác. WGAN giúp giảm nguy cơ, nhưng không đảm bảo loại bỏ collapse: kiến trúc, dữ liệu và tối ưu vẫn quan trọng.

> [!TIP] Đọc loss có điều kiện
> Loss WGAN thường có quan hệ có ý nghĩa hơn với khoảng cách phân phối ước lượng so với loss GAN cổ điển. Hãy theo dõi xu hướng loss cùng ảnh mẫu và độ đa dạng; đừng xem một con số riêng lẻ là điểm chất lượng phổ quát.

### Giới hạn của weight clipping
Clipping trọng số quá chặt có thể làm critic yếu, khó mô tả hàm phức tạp. Clipping quá rộng lại có thể không kiểm soát critic tốt như mong muốn. Nó cũng hoạt động như một dạng regularization, làm giảm năng lực biểu diễn và khiến mô hình khó tạo ranh giới phức tạp quanh nhiều mode. Do đó WGAN vẫn có thể sinh ảnh kém hoặc không hội tụ, đặc biệt khi siêu tham số $c$ chưa phù hợp.

> [!WARNING] Không đọc loss đơn độc
> Giá trị loss có thể hữu ích để theo dõi tiến trình, nhưng không đồng nghĩa trực tiếp rằng ảnh nhìn đẹp hơn. So sánh mẫu sinh, độ đa dạng, cấu hình huấn luyện và xu hướng loss cùng nhau.

WGAN khác GAN truyền thống chủ yếu ở cách tính loss và cách ràng buộc mạng đánh giá; generator vẫn có thể giữ cấu trúc tương tự. Tuy nhiên, khẳng định “chỉ đổi loss là ảnh chắc chắn đẹp hơn” quá mạnh. Một ghi nhận trong tài liệu khóa học nói rằng khi không dùng Batch Normalization và số bộ lọc được giữ cố định, GAN truyền thống cho kết quả kém hơn đáng kể trong thiết lập được mô tả; đó không phải quy luật áp dụng cho mọi kiến trúc hay dữ liệu.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> WGAN không trực tiếp bảo đảm loss giảm đồng nghĩa ảnh đẹp hơn, cũng không bảo đảm giải quyết hoàn toàn mode collapse hay gradient tiêu biến. Loss chủ yếu là ước lượng khoảng cách theo critic; kết quả phụ thuộc cách huấn luyện và điều kiện Lipschitz. Weight clipping chỉ áp đặt gần đúng điều kiện này và có thể làm giảm năng lực mô hình.

## 7. Ví dụ minh họa
Giả sử generator được huấn luyện trên ảnh chó thuộc nhiều giống nhưng cứ sinh một giống duy nhất. Ta phân tích cách WGAN có thể giúp, theo từng bước:

1. **Nhìn vào phân phối:** $P_R$ bao gồm nhiều giống, còn $P_G$ tập trung vào một giống. Dù ảnh của giống đó trông rõ nét, phân phối sinh vẫn chưa gần phân phối thật.
2. **Critic chấm điểm:** Critic xem ảnh thật và ảnh giả, rồi được tối ưu để chênh lệch điểm trung bình giữa hai nhóm rõ nhất trong giới hạn Lipschitz.
3. **Generator nhận tín hiệu:** Generator điều chỉnh tham số để tăng điểm ảnh giả. Nếu critic phân biệt được các mẫu lặp lại với những vùng dữ liệu chưa được bao phủ, tín hiệu có thể thúc đẩy generator tạo biến thể mới.
4. **Kiểm tra kết quả:** Ta xem nhiều ảnh sinh để đánh giá độ đa dạng, đồng thời theo dõi loss. Nếu ảnh vẫn lặp lại, cần xem lại clipping, kiến trúc, dữ liệu và lịch cập nhật; WGAN không tự động sửa mọi nguyên nhân.

Ví dụ tính tay để hiểu Earth mover: giả sử khối lượng xác suất 1 nằm tại điểm 0 ở phân phối A và tại điểm 3 ở phân phối B trên một trục. Cần chuyển toàn bộ khối lượng đi quãng đường 3, nên công vận chuyển là $1\times3=3$. Đây chỉ là ví dụ một chiều đơn giản, không phải phép tính loss của mạng ảnh.

## 8. Thực hành
**Đề:** Một nhóm huấn luyện WGAN có loss dao động, ảnh sinh kém đa dạng. Họ tăng độ rộng clipping tùy ý và kết luận rằng WGAN đã thất bại vì loss không giảm đều. Hãy ghi ra ba điều cần kiểm tra trước khi kết luận, trong đó có một điều về critic và một điều về cách đánh giá ảnh.

- [ ] Nêu được vai trò của critic và ràng buộc Lipschitz.
- [ ] Nêu được rủi ro của clipping quá chặt hoặc quá rộng.
- [ ] Kết hợp loss với việc xem mẫu sinh và độ đa dạng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Kiểm tra critic có được tối ưu đủ và điểm số ảnh thật/giả có chênh lệch hợp lý không; đồng thời xem điều kiện Lipschitz được áp đặt như thế nào.
- Kiểm tra clipping có làm critic quá yếu hoặc không kiểm soát đủ hay không; $c$ cần được chọn phù hợp chứ không tăng tùy ý.
- Xem nhiều ảnh sinh để đánh giá chất lượng và mode collapse, không kết luận chỉ từ loss dao động. Cũng cần rà dữ liệu, kiến trúc và lịch cập nhật hai mạng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm critic với discriminator:** Critic WGAN trả điểm số thực để ước lượng chênh lệch phân phối; discriminator thường diễn giải đầu ra như xác suất thật/giả.
- **Nhầm Wasserstein loss với điểm chất lượng ảnh:** Loss phản ánh mục tiêu khoảng cách ước lượng trong thiết lập huấn luyện; ảnh vẫn cần được đánh giá và kiểm tra độ đa dạng.
- **Nhầm clipping với bảo đảm Lipschitz chính xác:** Giới hạn trọng số là cách gần đúng đơn giản, không trực tiếp đảm bảo mọi gradient đầu vào đều bị chặn đúng mức.
- **Nhầm giảm nguy cơ với chữa khỏi:** WGAN có thể giảm mode collapse và gradient tiêu biến, nhưng không loại bỏ chắc chắn mọi thất bại huấn luyện.

## 10. Giải thích bằng lời của bạn
1. Hãy giải thích bằng một ví dụ đời thường vì sao Wasserstein được ví như vận chuyển đất.
2. Hãy mô tả khác biệt giữa điểm critic và xác suất discriminator.
3. Hãy nêu vì sao discriminator quá mạnh có thể làm generator khó học trong GAN cổ điển.
4. Hãy giải thích một giới hạn của weight clipping và cách bạn nhận ra giới hạn đó khi huấn luyện.

## 11. Câu hỏi ôn tập

### Câu 1

WGAN được giới thiệu vào năm nào theo thông tin lịch sử của mô hình?

A. 2014  
B. 2016  
C. 2017  
D. 2019  

**Đáp án:** C. **Giải thích:** WGAN được giới thiệu năm 2017; các mốc còn lại không khớp thông tin lịch sử nêu trong bài.

### Câu 2

Wasserstein distance được gọi là Earth mover’s distance vì trực giác nào?

A. Đo công sức chuyển khối lượng để biến phân phối này thành phân phối khác  
B. Đếm số pixel khác nhau giữa từng cặp ảnh thật và ảnh giả  
C. Đo số lần discriminator đổi nhãn trong mỗi vòng cập nhật  
D. Tính số lớp tích chập mà generator đã sử dụng  

**Đáp án:** A. **Giải thích:** Trực giác là chuyển khối lượng giữa các vị trí với chi phí phụ thuộc quãng đường; các lựa chọn khác không định nghĩa khoảng cách phân phối này.

### Câu 3

Trong WGAN, critic chủ yếu làm gì?

A. Phân loại ảnh thành nhãn lớp cố định  
B. Gán điểm để tạo chênh lệch giữa mẫu thật và mẫu sinh  
C. Nén ảnh thành mã rời rạc  
D. Chọn ngẫu nhiên một giống chó cho generator  

**Đáp án:** B. **Giải thích:** Critic chấm điểm và được tối ưu để làm chênh lệch kỳ vọng điểm giữa ảnh thật và ảnh giả lớn; các chức năng còn lại không phải vai trò của critic.

### Câu 4

WGAN gốc dùng weight clipping nhằm mục tiêu nào?

A. Tăng kích thước ảnh đầu ra sau mỗi vòng lặp  
B. Thay dữ liệu thật bằng dữ liệu giả trong critic  
C. Buộc generator chỉ sinh một mode dễ đánh giá  
D. Hạn chế trọng số critic để áp đặt gần đúng ràng buộc 1-Lipschitz  

**Đáp án:** D. **Giải thích:** Clipping giới hạn trọng số critic như một cách gần đúng để kiểm soát điều kiện Lipschitz; nó không thay đổi kích thước ảnh hay dữ liệu.

### Câu 5

Khi xem xét một mô hình chỉ sinh một kiểu ảnh dù tập huấn luyện đa dạng, những phát biểu nào đúng? (chọn nhiều)

A. Đây có thể là mode collapse.  
B. Điều đó chứng minh loss Wasserstein luôn bị tính sai.  
C. WGAN có thể giảm nguy cơ này nhưng không bảo đảm loại bỏ hoàn toàn.  
D. Chỉ cần loss giảm là chắc chắn độ đa dạng đã phục hồi.  

**Đáp án:** A, C. **Giải thích:** Generator chỉ tạo một nhóm mẫu nhỏ là mode collapse, và WGAN có thể giảm nhưng không triệt tiêu chắc chắn vấn đề; loss không phải bằng chứng duy nhất về độ đa dạng.

### Câu 6

Đúng hay sai: Nếu loss WGAN giảm thì chất lượng ảnh chắc chắn tăng trong mọi cấu hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Loss có thể theo dõi khoảng cách ước lượng nhưng không phải thước đo chất lượng tuyệt đối; cần xem ảnh, độ đa dạng và điều kiện huấn luyện.

### Câu 7

Vì sao discriminator quá mạnh có thể khiến generator nhận tín hiệu học yếu trong GAN truyền thống, và WGAN thay đổi điều gì để hỗ trợ việc học?

**Đáp án:** Khi discriminator phân loại ảnh thật và giả gần như hoàn hảo, đầu ra có thể bão hòa khiến gradient truyền về generator rất nhỏ. WGAN dùng critic chấm điểm và tối ưu chênh lệch điểm gắn với khoảng cách Wasserstein dưới ràng buộc Lipschitz, nhờ đó thường cung cấp tín hiệu hữu ích hơn khi hai phân phối còn khác nhau.

## 12. Tóm tắt kiến thức
- WGAN được giới thiệu năm 2017 và thay mục tiêu dựa trên JS bằng cách ước lượng khoảng cách Wasserstein.
- Wasserstein distance có trực giác là công sức vận chuyển khối lượng để biến phân phối sinh $P_G$ thành phân phối thật $P_R$.
- Critic trả điểm số; nó tối đa hóa chênh lệch kỳ vọng điểm thật và giả, còn generator tìm cách giảm chênh lệch.
- Ràng buộc Lipschitz là điều kiện quan trọng; WGAN gốc dùng weight clipping để áp đặt gần đúng.
- WGAN thường ổn định hơn, giảm nguy cơ gradient tiêu biến và mode collapse, nhưng clipping và loss đều có giới hạn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa *Complete Guide to GANs*.
- *Wasserstein GAN*.
- *Improved Training of Wasserstein GANs*.
- Khoảng cách Wasserstein và định lý Kantorovich–Rubinstein.

## 14. Bài học tiếp theo
Tiếp tục với [WGAN-GP: phạt gradient thay cho cắt trọng số](./03-wgan-gp-phat-gradient-thay-cho-cat-trong-so.md) để tìm hiểu cách thay clipping bằng một ràng buộc gradient mềm hơn và xử lý các giới hạn vừa nêu.
