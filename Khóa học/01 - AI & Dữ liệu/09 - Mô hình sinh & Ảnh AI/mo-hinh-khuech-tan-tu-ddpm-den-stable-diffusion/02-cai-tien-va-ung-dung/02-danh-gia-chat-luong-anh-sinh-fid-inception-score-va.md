---
id: "diff--08"
title: "Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy"
description: "Bạn sẽ giải thích các thước đo chất lượng ảnh sinh, đọc kết quả FID và Inception Score, đồng thời mô tả nén tiến dần và nội suy trong DDPM."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "danh-gia-anh", "noi-suy"]
objectives:
  - "Giải thích FID và Inception Score, cùng giới hạn của từng thước đo."
  - "So sánh chất lượng mẫu, likelihood và codelength trong đánh giá mô hình."
  - "Mô tả cách khuếch tán hỗ trợ nén mất mát tiến dần và sinh tiến dần."
  - "Vận dụng quy trình nội suy latent để tạo ảnh chuyển tiếp."
prerequisites:
  - "Mạng khử nhiễu và mã hóa bước thời gian"
assessment: true
---

# Đánh giá chất lượng ảnh sinh: FID, Inception Score và nội suy

> [!SUMMARY] Tóm tắt nhanh
> Một mô hình sinh có thể tạo ảnh đẹp nhưng vẫn bỏ sót nhiều kiểu dữ liệu, hoặc có likelihood tốt mà ảnh nhìn chưa tốt. Bài này giúp bạn đọc các phép đo cùng giới hạn của chúng, rồi nối cách đánh giá với nén tiến dần và nội suy ảnh trong DDPM.

## 1. Tổng quan

Khi đánh giá ảnh sinh, một con số đơn lẻ hiếm khi nói hết chất lượng. FID so sánh phân bố đặc trưng giữa ảnh thật và ảnh sinh; Inception Score xem ảnh có dễ nhận diện và có đa dạng lớp hay không. Bên cạnh các thước đo mẫu, DDPM còn được nghiên cứu qua likelihood, độ dài mã hóa và cách ảnh thay đổi trong quá trình khử nhiễu. Bài này nằm sau phần mạng khử nhiễu và trước khi chuyển sang khuếch tán trong không gian ẩn.

## 2. Mục tiêu học tập

- [ ] Giải thích FID và Inception Score, cùng giới hạn của từng thước đo.
- [ ] So sánh chất lượng mẫu, likelihood và codelength trong đánh giá mô hình.
- [ ] Mô tả cách khuếch tán hỗ trợ nén mất mát tiến dần và sinh tiến dần.
- [ ] Vận dụng quy trình nội suy latent để tạo ảnh chuyển tiếp.

## 3. Kiến thức cần chuẩn bị

Đọc [Mạng khử nhiễu và mã hóa bước thời gian](./01-mang-khu-nhieu-va-ma-hoa-buoc-thoi-gian.md). Cần nhớ rằng DDPM học quá trình ngược để dự đoán nhiễu hoặc đại lượng tương đương, và mỗi bước thời gian có mức nhiễu riêng. Ta cũng cần phân biệt ảnh thật trong tập dữ liệu với ảnh được mô hình lấy mẫu.

## 4. Thử đoán trước

1. Vì sao FID thấp thường được xem là tốt hơn?
2. Một mô hình có thể tạo ảnh trông đẹp nhưng độ dài mã hóa còn kém không?
3. Nếu tăng mức nhiễu khi nội suy hai ảnh, chuyển tiếp sẽ giữ chi tiết hay biến thiên thô hơn?

## 5. Kiến thức cốt lõi

### 5.1. FID và Inception Score nhìn vào điều gì?

**Fréchet Inception Distance** (FID, khoảng cách Fréchet giữa đặc trưng Inception) trích đặc trưng từ ảnh thật và ảnh sinh bằng mạng Inception, rồi khớp mỗi nhóm đặc trưng bằng phân bố Gaussian. FID kết hợp độ lệch trung bình và hiệp phương sai giữa hai phân bố. Giá trị thấp hơn thường biểu thị tập ảnh sinh gần tập ảnh thật hơn trong không gian đặc trưng đó. Kết quả phụ thuộc tập tham chiếu, tiền xử lý, số ảnh và cách trích đặc trưng.

**Inception Score** (IS, điểm Inception) dùng phân bố lớp dự đoán của bộ phân loại Inception. Một ảnh rõ ràng thường cho phân bố lớp có entropy thấp; toàn bộ tập ảnh đa dạng sẽ có phân bố lớp biên có entropy cao. Công thức thường dùng là $IS = \exp(\mathbb{E}_x[ D_{KL}(p(y|x) \Vert p(y)) ])$. Điểm cao không đảm bảo ảnh giống tập dữ liệu thực: bộ phân loại có thể thiên lệch, và IS không so sánh trực tiếp với ảnh thật.

| Thước đo | So sánh gì | Cách đọc thường dùng | Giới hạn chính |
|---|---|---|---|
| FID | Đặc trưng ảnh sinh và ảnh tham chiếu | Thấp hơn thường tốt hơn | Nhạy với tập tham chiếu, tiền xử lý và số mẫu |
| IS | Độ chắc chắn lớp từng ảnh và đa dạng lớp toàn tập | Cao hơn thường tốt hơn | Không đối chiếu trực tiếp với ảnh thật; phụ thuộc bộ phân loại |
| Negative log likelihood / codelength | Xác suất dữ liệu dưới mô hình và chi phí mã hóa | Thấp hơn thường có lợi | Không đồng nghĩa trực tiếp với ảnh nhìn đẹp |

### 5.2. Kết quả thí nghiệm phải đọc cùng bối cảnh

Trong thí nghiệm DDPM trên CIFAR-10, FID vô điều kiện là 3,17 khi so với tập huấn luyện và 5,24 khi so với tập kiểm tra; tác giả cho biết mức 3,17 tốt hơn phần lớn mô hình trong tài liệu lúc đó, kể cả nhiều mô hình có điều kiện theo lớp. Đây là kết quả cụ thể trong thiết lập ấy, không phải ngưỡng phổ quát. Trên LSUN, hình ảnh nhà thờ có FID 7,89 và phòng ngủ có FID 4,90. Bảng kết quả còn báo cáo IS và negative log likelihood, nhưng đoạn kết quả này không cung cấp giá trị IS cụ thể.

Các thí nghiệm dùng $T=1000$. Phương sai tiến tăng tuyến tính từ $\beta_1=10^{-4}$ đến $\beta_T=0.02$. Các giá trị nhỏ so với ảnh được chuẩn hóa trong $[-1,1]$ giúp quá trình thuận và ngược có dạng gần tương thích, đồng thời làm tín hiệu còn lại ở $x_T$ nhỏ; KL giữa $q(x_T|x_0)$ và chuẩn tắc được báo cáo xấp xỉ $10^{-5}$ bit mỗi chiều. Mạng dùng U-Net kiểu PixelCNN++ không che, group normalization, chia sẻ tham số qua thời gian và mã hóa vị trí hình sin kiểu Transformer; self-attention được dùng ở độ phân giải đặc trưng $16\times16$.

### 5.3. Chất lượng mẫu, likelihood và mục tiêu huấn luyện

Kết quả cho thấy tối ưu cận biến phân thật có thể cho codelength tốt hơn, như kỳ vọng, trong khi mục tiêu đơn giản hóa lại cho chất lượng mẫu tốt nhất. Dự đoán trung bình ngược chỉ hoạt động tốt khi huấn luyện bằng cận biến phân thật thay vì MSE không trọng số. Học phương sai ngược bằng ma trận đường chéo có tham số gây huấn luyện bất ổn và mẫu kém hơn phương sai cố định. Dự đoán nhiễu hoạt động gần tương đương dự đoán trung bình khi dùng cận biến phân với phương sai cố định, nhưng tốt hơn rõ khi dùng mục tiêu đơn giản hóa.

### 5.4. Codelength và nén tiến dần

**Codelength** (độ dài mã hóa) là số bit cần để mã hóa dữ liệu lossless theo mô hình. Trên CIFAR-10, khoảng cách codelength huấn luyện và kiểm tra tối đa là 0,03 bit mỗi chiều, tương tự khoảng cách của một số mô hình likelihood khác và là dấu hiệu không overfit đáng kể. Tuy vậy, codelength lossless chưa cạnh tranh với các mô hình sinh likelihood khác, dù tốt hơn các ước lượng lớn được báo cáo cho một số mô hình năng lượng và score matching với annealed importance sampling.

DDPM có thể xem là bộ nén mất mát tốt nhờ thiên hướng quy nạp. Trong phân rã rate-distortion, $L_1+\cdots+L_T$ đóng vai trò rate, còn $L_0$ là distortion. Mô hình CIFAR-10 có mẫu tốt nhất đạt rate 1,78 bit/chiều và distortion 1,97 bit/chiều; RMSE tương ứng là 0,95 trên thang 0–255. Hơn nửa codelength lossless mô tả những sai khác khó nhận thấy bằng mắt.

Trong mã tiến dần, bộ gửi lấy $x_T$ rồi lần lượt gửi $x_{T-1},\ldots,x_0$ bằng các phân phối có điều kiện. Bộ nhận làm đúng thứ tự ngược mã hóa: nhận $x_T$, rồi từng trạng thái tiếp theo cho đến $x_0$. Một thủ tục như minimal random coding có thể truyền mẫu $x\sim q(x)$ với số bit kỳ vọng xấp xỉ $D_{KL}(q(x)\Vert p(x))$, khi bên nhận đã biết $p$. Ở mỗi thời điểm, trạng thái $x_t$ cung cấp thông tin một phần; ước lượng ảnh gốc từ dự đoán nhiễu là
$$\hat{x}_0 = \frac{x_t-\sqrt{1-\bar{\alpha}_t}\,\epsilon_\theta(x_t,t)}{\sqrt{\bar{\alpha}_t}}.$$
Rate là số bit tích lũy đã nhận; distortion là RMSE giữa $x_0$ và $\hat{x}_0$. Distortion giảm mạnh ở vùng rate thấp, cho thấy nhiều bit sau cùng dành cho sai khác khó thấy. Có thể lấy mẫu ngẫu nhiên từ $p(x_0|x_t)$ để tái tạo, nhưng cách đó làm đánh giá distortion khó hơn.

### 5.5. Sinh tiến dần và liên hệ với mô hình tự hồi quy

**Progressive generation** (sinh tiến dần) lấy mẫu quá trình ngược từ bit ngẫu nhiên và theo dõi ước lượng ảnh $\hat{x}_0$ qua thời gian. Nét lớn xuất hiện trước, chi tiết nhỏ xuất hiện sau. Khi giữ cố định latent $x_t$ rồi lấy mẫu nhiều lần từ $p(x_0|x_t)$, ở $t$ nhỏ gần như mọi thứ trừ chi tiết tinh được giữ lại; ở $t$ lớn thường chỉ còn đặc điểm quy mô lớn. Các latent giống nhau có thể tạo ảnh có thuộc tính cấp cao chung, như trong các mẫu CelebA-HQ.

Cận biến phân có thể viết thành KL giữa phân phối cuối với prior, tổng các KL từng bước ngược, cộng entropy của dữ liệu. Nếu thay khuếch tán bằng quá trình che lần lượt từng tọa độ, đặt $T$ bằng số chiều dữ liệu, prior là ảnh trắng và bộ giải mã đủ linh hoạt, việc học mỗi bước tương đương dự đoán tọa độ kế tiếp từ các tọa độ chưa bị che. Đó chính là mô hình tự hồi quy. Gaussian diffusion có thể được hiểu như mô hình tự hồi quy với thứ tự bit tổng quát, không biểu diễn đơn giản bằng cách hoán vị tọa độ. Gaussian noise có thể hợp với ảnh tự nhiên hơn masking noise. $T$ không buộc bằng số chiều ảnh: có thể ngắn để lấy mẫu nhanh hoặc dài để tăng khả năng biểu diễn.

### 5.6. Nội suy trong latent

**Interpolation** (nội suy) tạo chuyển tiếp bằng cách mã hóa hai ảnh thành latent nhiễu ở cùng thời điểm $t$, trộn tuyến tính $x_t^{(\lambda)}=(1-\lambda)x_t^{(a)}+\lambda x_t^{(b)}$, rồi giải mã qua quá trình ngược. Cần cố định nhiễu ngẫu nhiên khi tạo các latent cho những giá trị $\lambda$ để đường chuyển tiếp không bị nhiễu bởi các lần mã hóa khác nhau. Bộ giải mã cũng loại bớt hiện tượng méo do phép trộn trực tiếp trong ảnh.

Trong thí nghiệm CelebA-HQ kích thước $256\times256$ với $t=500$, tái tạo có chất lượng cao và chuyển tiếp hợp lý về dáng, màu da, tóc, biểu cảm và nền, nhưng không chuyển đổi tốt kính mắt. Khi tăng $t$, nội suy thô và đa dạng hơn; ở $t=1000$ có thể tạo mẫu mới.

## 6. Giải thích chi tiết

FID là khoảng cách giữa hai đám mây đặc trưng, không phải phép đo “đẹp” tuyệt đối. Hai hệ thống chỉ nên so sánh khi dùng cùng tập tham chiếu, cách resize, bộ trích đặc trưng và quy trình lấy mẫu. Tương tự, IS ưu tiên ảnh mà bộ phân loại nhận diện tự tin và tập ảnh phủ nhiều lớp; nó có thể bỏ qua chi tiết thị giác hoặc lỗi không được bộ phân loại quan tâm.

> [!WARNING] So sánh công bằng
> Không đối chiếu trực tiếp FID tính với tập huấn luyện với FID tính trên tập kiểm tra. Luôn nêu rõ tập tham chiếu và thiết lập đánh giá.

Likelihood và chất lượng tri giác trả lời hai câu khác nhau. Codelength thấp cho biết mô hình mã hóa dữ liệu hiệu quả, còn FID đo độ gần của phân bố đặc trưng ảnh. Vì vậy, mô hình có thể có mã hóa lossless chưa cạnh tranh nhưng vẫn sinh ảnh trông tốt. Rate-distortion cho phép nhìn rõ đánh đổi: thông tin cấu trúc hữu ích xuất hiện sớm, còn bit bổ sung có thể mô tả sai khác rất nhỏ.

> [!TIP] Đọc đường cong
> Trên biểu đồ rate-distortion, xem distortion giảm bao nhiêu khi rate tăng. Đường cong giảm nhanh lúc đầu cho thấy ít bit ban đầu đã khôi phục phần lớn cấu trúc ảnh.

Nội suy không phải lúc nào cũng giữ được từng thuộc tính. Mức $t$ quyết định lượng thông tin bị làm mờ trước khi trộn: $t$ thấp giữ nhiều chi tiết nguồn; $t$ cao cho phép thay đổi lớn hơn nhưng có thể làm mất thuộc tính riêng. Nhiễu cố định giúp quan sát tác động của $\lambda$ một cách nhất quán.

## 7. Ví dụ minh họa

Giả sử nhóm nghiên cứu có hai mô hình sinh CIFAR-10 và muốn chọn mô hình để trình diễn.

1. Nhóm tạo tập ảnh bằng cùng quy trình lấy mẫu, cùng số lượng mẫu và cùng tiền xử lý. Lý do: khác biệt quy trình có thể làm điểm số không còn so sánh được.
2. Nhóm tính FID với một tập tham chiếu được chỉ rõ. Nếu mô hình A thấp hơn mô hình B, A gần phân bố đặc trưng tham chiếu hơn trong thiết lập này, chứ chưa chắc mọi ảnh của A đẹp hơn.
3. Nhóm xem IS bổ sung. IS cao gợi ý ảnh dễ phân loại và tập đa dạng theo các lớp mà Inception nhận diện; nó không thay được việc đối chiếu với ảnh thật.
4. Nhóm kiểm tra ví dụ trực quan và codelength riêng. Lý do: điểm mẫu, likelihood và khả năng mã hóa đo các khía cạnh khác nhau.
5. Nếu mục tiêu là tạo chuyển tiếp giữa hai khuôn mặt, nhóm mã hóa cả hai ở cùng $t$, cố định nhiễu, trộn latent theo các mức $\lambda$ và chạy quá trình ngược. Tăng $t$ nếu muốn thay đổi thuộc tính rộng hơn, nhưng chấp nhận mất chi tiết nguồn.

## 8. Thực hành

Một bộ đánh giá báo cáo FID 3,17 so với tập huấn luyện và 5,24 so với tập kiểm tra cho cùng mô hình CIFAR-10. Hãy viết ba câu: giải thích cách đọc hai số, nêu vì sao không so sánh chúng như thể cùng điều kiện, và đề xuất một thước đo bổ sung cùng một cách kiểm tra định tính.

- [ ] Xác định ý nghĩa của FID thấp.
- [ ] Nêu sự khác nhau giữa hai tập tham chiếu.
- [ ] Giải thích vai trò bổ sung của IS hoặc codelength.
- [ ] Nêu một kiểm tra bằng cách xem ảnh mẫu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

FID 3,17 và 5,24 là kết quả trên hai tập tham chiếu khác nhau; trong thiết lập tương ứng, thấp hơn thường tốt hơn. Không nên diễn giải chênh lệch như một phép so sánh cùng điều kiện vì tập huấn luyện và kiểm tra có thể khác phân bố mẫu. Có thể báo cáo IS để xem độ chắc chắn phân lớp và đa dạng lớp, hoặc codelength để xem hiệu quả mã hóa. Cuối cùng, xem lưới ảnh mẫu để phát hiện lỗi mà thước đo đặc trưng bỏ qua.

</details>

## 9. Những lỗi thường gặp

- **Nhầm FID với điểm chất lượng tuyệt đối** — FID là khoảng cách giữa đặc trưng của hai tập ảnh, phụ thuộc quy trình và tập tham chiếu.
- **Nhầm IS cao với độ phủ dữ liệu đầy đủ** — IS xem dự đoán lớp, không trực tiếp so sánh với ảnh thật.
- **Nhầm likelihood tốt với ảnh nhìn tốt** — khả năng mã hóa và chất lượng tri giác có liên quan nhưng không đồng nhất.
- **Nhầm nội suy latent với trộn pixel** — latent bị nhiễu được trộn rồi giải mã, nên mô hình có thể loại artifacts và tạo chuyển tiếp có cấu trúc.

## 10. Giải thích bằng lời của bạn

1. FID so sánh hai nhóm ảnh bằng cách nào?
2. Vì sao IS không đủ để kết luận ảnh sinh giống ảnh thật?
3. Rate và distortion lần lượt biểu thị điều gì trong mã tiến dần?
4. Mức $t$ và nhiễu cố định ảnh hưởng thế nào đến nội suy?

## 11. Câu hỏi ôn tập

### Câu 1

Trong đánh giá ảnh sinh, FID thấp hơn thường gợi ý điều gì?

A. Đặc trưng ảnh sinh gần phân bố ảnh tham chiếu hơn  
B. Mô hình có tốc độ lấy mẫu nhanh hơn trong mọi phần cứng  
C. Từng ảnh sinh đều được người xem đánh giá là hoàn hảo  
D. Likelihood của mô hình chắc chắn tốt hơn mọi mô hình khác  

**Đáp án:** A. **Giải thích:** FID đo khoảng cách giữa phân bố đặc trưng; nó không trực tiếp đo tốc độ, sự hoàn hảo từng ảnh hay likelihood.

### Câu 2

Inception Score kết hợp hai dấu hiệu nào?

A. RMSE từng ảnh và số bit mã hóa toàn tập  
B. Dự đoán lớp rõ ràng cho từng ảnh và phân bố lớp đa dạng toàn tập  
C. Khoảng cách pixel và số bước khuếch tán  
D. Độ tương đồng giữa ảnh huấn luyện và ảnh kiểm tra  

**Đáp án:** B. **Giải thích:** IS tăng khi dự đoán lớp từng ảnh tự tin và phân bố lớp biên đa dạng; nó không dùng các cặp đo còn lại.

### Câu 3

Trong báo cáo CIFAR-10, FID 3,17 và 5,24 tương ứng với điều gì?

A. Hai lần chạy trên cùng tập kiểm tra với hai seed  
B. Tập huấn luyện và tập kiểm tra làm tập tham chiếu  
C. Ảnh nhà thờ và ảnh phòng ngủ  
D. Mô hình có điều kiện và mô hình khuếch tán tiềm ẩn  

**Đáp án:** B. **Giải thích:** 3,17 được tính so với tập huấn luyện, còn 5,24 so với tập kiểm tra.

### Câu 4

Trong cận rate-distortion của mô hình CIFAR-10 được nêu, $L_1+\cdots+L_T$ và $L_0$ được diễn giải ra sao?

A. Lần lượt là distortion và entropy của bộ phân loại  
B. Lần lượt là FID và IS  
C. Lần lượt là rate và distortion  
D. Lần lượt là số bước và kích thước batch  

**Đáp án:** C. **Giải thích:** Các KL từ $L_1$ đến $L_T$ là rate, còn $L_0$ là distortion trong cách phân tích này.

### Câu 5

Nhận định sau đúng hay sai: “FID 3,17 so với tập huấn luyện có thể so trực tiếp với FID 5,24 so với tập kiểm tra như hai kết quả cùng điều kiện.”

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Hai điểm dùng tập tham chiếu khác nhau nên không phải phép so sánh cùng điều kiện.

### Câu 6

Để theo dõi tác động của nội suy latent theo $\lambda$ nhất quán, cần làm gì? (chọn nhiều)

A. Dùng cùng thời điểm $t$ cho hai ảnh  
B. Thay nhiễu ngẫu nhiên ở mỗi giá trị $\lambda$  
C. Giữ nhiễu cố định cho các giá trị $\lambda$  
D. Trộn ảnh pixel rồi bỏ qua quá trình ngược  

**Đáp án:** A, C. **Giải thích:** Hai latent cần cùng mức nhiễu và dùng nhiễu cố định để thay đổi quan sát được đến từ phép nội suy. Thay nhiễu hoặc bỏ bộ giải mã làm sai quy trình.

### Câu 7

Nếu tăng $t$ trong nội suy ảnh, xu hướng nào được báo cáo cho CelebA-HQ?

A. Chuyển tiếp thô và đa dạng hơn; ở $t=1000$ có thể thành mẫu mới  
B. Kính mắt luôn được chuyển đổi chính xác hơn  
C. Mọi chi tiết nguồn được giữ nguyên nhiều hơn  
D. FID nhất thiết giảm đến một giá trị cố định  

**Đáp án:** A. **Giải thích:** Nhiễu lớn hơn làm nội suy thô và biến thiên rộng hơn; nguồn không khẳng định kính mắt được xử lý tốt hay FID có xu hướng cố định.

### Câu 8

Vì sao Gaussian diffusion có thể được diễn giải như một mô hình tự hồi quy tổng quát?

**Đáp án:** Nếu dùng quá trình che lần lượt từng tọa độ, mỗi bước học dự đoán tọa độ kế tiếp từ phần còn lại, tương đương tự hồi quy. Gaussian diffusion khái quát ý tưởng thứ tự bit này bằng nhiễu Gaussian thay vì một phép hoán vị tọa độ cố định.

## 12. Tóm tắt kiến thức

- FID so sánh đặc trưng ảnh sinh với ảnh tham chiếu; IS đánh giá độ rõ ràng lớp và đa dạng lớp, mỗi thước đo có giới hạn.
- FID, IS, likelihood và codelength đo các khía cạnh khác nhau; phải nêu tập tham chiếu và quy trình.
- Trong DDPM được mô tả, $T=1000$, phương sai tiến đi từ $10^{-4}$ đến $0.02$, và kiến trúc dùng U-Net cùng self-attention ở đặc trưng $16\times16$.
- Mã tiến dần giải mã từng trạng thái; cấu trúc lớn có thể hiện ra sớm, còn bit sau mô tả chi tiết nhỏ.
- Nội suy trộn latent ở cùng thời điểm rồi giải mã; tăng $t$ thường tạo chuyển tiếp thô và đa dạng hơn.
- Quá trình che tọa độ cho thấy mối liên hệ giữa khuếch tán và mô hình tự hồi quy.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Mô hình khuếch tán: từ DDPM đến Stable Diffusion
- Denoising Diffusion Probabilistic Models
- Fréchet Inception Distance
- Inception Score
- Rate-distortion theory

## 14. Bài học tiếp theo

Tiếp tục với [Stable Diffusion: khuếch tán trong không gian ẩn](./03-stable-diffusion-khuech-tan-trong-khong-gian-an.md) để tìm hiểu cách chuyển quá trình khuếch tán sang biểu diễn gọn hơn.
