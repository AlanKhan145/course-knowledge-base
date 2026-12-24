---
id: "gan--08"
title: "Ôn tập: DCGAN và WGAN"
description: "Sau bài này, người học giải thích được kiến trúc DCGAN, so sánh GAN với WGAN và nhận diện vai trò của gradient penalty."
order: 4
duration: 28
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "dcgan", "wgan"]
objectives:
  - "Giải thích vai trò của các lớp tích chập trong DCGAN."
  - "So sánh mục tiêu và tín hiệu huấn luyện của GAN, WGAN và WGAN-GP."
  - "Liệt kê các bước chính để xây dựng và huấn luyện DCGAN."
  - "Vận dụng thuật ngữ để phân tích mode collapse, vanishing gradients và ràng buộc Lipschitz."
prerequisites:
  - "WGAN-GP: phạt gradient thay cho cắt trọng số"
assessment: true
---

# Ôn tập: DCGAN và WGAN
> [!SUMMARY] Tóm tắt nhanh
> Bài ôn tập hệ thống hóa cách DCGAN dùng tích chập để sinh ảnh và cách WGAN thay đổi tín hiệu đánh giá nhằm hỗ trợ huấn luyện. Phần câu hỏi giúp bạn kiểm tra hiểu biết về critic, khoảng cách Wasserstein, clipping và gradient penalty.

## 1. Tổng quan

Module này đi từ DCGAN đến WGAN và WGAN-GP. DCGAN điều chỉnh kiến trúc GAN cho dữ liệu ảnh bằng các lớp tích chập. WGAN giữ bài toán sinh ảnh đối kháng nhưng thay cách đo chênh lệch giữa phân phối ảnh thật và ảnh sinh. WGAN-GP cải thiện cách áp đặt điều kiện Lipschitz so với cắt trọng số.

Bài này gom các ý thành một chuỗi: dữ liệu ảnh đi vào quy trình huấn luyện, Generator sinh ảnh từ nhiễu, còn Discriminator hoặc Critic cung cấp tín hiệu học. Khi làm câu hỏi, hãy phân biệt kiến trúc mạng với hàm mục tiêu: thay loss không đồng nghĩa đổi toàn bộ Generator.

> [!NOTE] Hiệu chỉnh
> WGAN không đo trực tiếp “chất lượng ảnh” và loss giảm không đảm bảo ảnh nhìn đẹp hơn trong mọi trường hợp. Critic không phải bộ phân loại xác suất thực/giả như Discriminator GAN chuẩn; nó cho điểm thực và giả để ước lượng mục tiêu Wasserstein. WGAN thay JS divergence trong cách diễn đạt mục tiêu GAN cổ điển, nhưng không thể kết luận mọi lần dùng JS đều tất yếu gây gradient biến mất. Gradient penalty thường áp dụng lên nội suy giữa mẫu thật và giả; nó phạt độ lệch của chuẩn gradient khỏi 1, không bảo đảm toàn cục rằng mọi điểm đều thỏa điều kiện Lipschitz.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao tích chập phù hợp với ảnh hơn lớp kết nối đầy đủ trong nhiều thiết kế DCGAN.
- [ ] So sánh đầu ra của Discriminator và Critic cùng vai trò của chúng.
- [ ] Mô tả các bước chuẩn bị dữ liệu, xây dựng mạng, huấn luyện và quan sát DCGAN.
- [ ] Phân biệt weight clipping với gradient penalty trong WGAN.

## 3. Kiến thức cần chuẩn bị

Ôn lại [DCGAN: GAN với mạng tích chập](./01-dcgan-gan-voi-mang-tich-chap.md) và [WGAN và khoảng cách Wasserstein](./02-wgan-va-khoang-cach-wasserstein.md). Bài gần nhất là [WGAN-GP: phạt gradient thay cho cắt trọng số](./03-wgan-gp-phat-gradient-thay-cho-cat-trong-so.md).

Bạn nên nhớ GAN có Generator và Discriminator được huấn luyện đối kháng. Generator nhận nhiễu; nó không cần xem trực tiếp từng ảnh thật trong bước sinh, nhưng học từ gradient của hàm mục tiêu có liên hệ với phản hồi của mạng đối thủ.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Ảnh thật PR"] --> B["DCGAN: tích chập"]
C["Nhiễu z"] --> D["Generator tạo PG"]
D --> E["Discriminator hoặc Critic"]
A --> E
E --> F["Loss GAN hoặc Wasserstein"]
F --> G["Cập nhật mạng"]
G --> D
G --> B
F --> H["WGAN-GP: phạt gradient"]
```

DCGAN tập trung vào cách biểu diễn ảnh bằng mạng tích chập. Generator biến nhiễu thành ảnh giả, còn Discriminator nhận ảnh thật và giả để dự đoán nhãn. WGAN đổi cách tính mục tiêu và dùng Critic để cho điểm thay vì xuất xác suất phân loại. WGAN-GP thêm penalty trên gradient của Critic để thực thi điều kiện Lipschitz thực tế hơn clipping. Các biến thể này vẫn nhằm đưa phân phối ảnh sinh $P_G$ gần phân phối ảnh thật $P_R$.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **DCGAN** (GAN tích chập sâu) | GAN dùng mạng sâu với các lớp tích chập, khai thác cấu trúc không gian của ảnh. DCGAN được công bố năm 2015 bởi Radford, sau GAN gốc công bố năm 2014. | Dùng tích chập để nhận diện nét và vùng ảnh lân cận. |
| **Dense layer** (lớp kết nối đầy đủ) | Lớp mà mỗi nút kết nối với mọi nút ở lớp kế tiếp. GAN gốc thường dùng lớp này trong ví dụ cơ bản. | Làm phẳng ảnh rồi đưa qua lớp dense. |
| **Convolutional layer** (lớp tích chập) | Lớp dùng bộ lọc trượt trên dữ liệu để trích xuất mẫu cục bộ và giữ quan hệ không gian. | Bộ lọc phát hiện cạnh trong các vùng nhỏ. |
| **Generator** (bộ sinh) | Mạng ánh xạ nhiễu thành dữ liệu giả, với mục tiêu tạo mẫu khiến đối thủ khó phân biệt. | $z$ được biến thành ảnh. |
| **Discriminator** (bộ phân biệt) | Mạng GAN chuẩn nhận ảnh và dự đoán mức độ ảnh thuộc lớp thật hay giả, thường bằng đầu ra trong khoảng 0–1. | Đầu ra gần 1 biểu thị dự đoán ảnh thật. |
| **Binary cross-entropy** (entropy chéo nhị phân) | Hàm mất mát cho bài toán hai nhãn, thường dùng cho Discriminator và Generator trong GAN cổ điển. | So sánh nhãn thật/giả với dự đoán. |
| **Batch normalization** (chuẩn hóa theo lô) | Phép chuẩn hóa kích hoạt theo batch, thường dùng trong các kiến trúc DCGAN để hỗ trợ tối ưu. | Có thể đặt giữa lớp tích chập và kích hoạt. |
| **LeakyReLU** (ReLU rò) | Hàm kích hoạt vẫn cho một độ dốc nhỏ ở phía đầu vào âm. | Thường xuất hiện trong Discriminator DCGAN. |
| **Conv2DTranspose** (tích chập chuyển vị) | Lớp thường dùng để tăng kích thước không gian khi sinh ảnh; không phải phép nghịch đảo chính xác của mọi tích chập. | Từ biểu diễn nhỏ tạo bản đồ đặc trưng lớn hơn. |
| **Epoch** (lượt qua dữ liệu) | Một lượt thuật toán đã sử dụng toàn bộ tập huấn luyện theo quy ước của quy trình. | Lưu ảnh mẫu sau mỗi epoch để quan sát. |
| **$P_R$ và $P_G$** (phân phối thật và sinh) | $P_R$ mô tả dữ liệu thật; $P_G$ mô tả mẫu do Generator tạo. GAN tìm cách làm hai phân phối gần nhau. | So sánh tập ảnh huấn luyện với ảnh sinh. |
| **Mode collapse** (sụp đổ chế độ) | Generator chỉ sinh một phần nhỏ các kiểu mẫu, làm giảm đa dạng. | Huấn luyện trên nhiều giống chó nhưng chỉ sinh một vài giống. |
| **Vanishing gradient** (gradient biến mất) | Gradient quá nhỏ khiến cập nhật tham số kém hiệu quả. | Generator học rất chậm khi tín hiệu đối kháng bão hòa. |
| **KL divergence** (độ phân kỳ Kullback–Leibler) | Thước đo bất đối xứng giữa hai phân phối xác suất. | Có thể dùng để mô tả độ khác nhau giữa phân phối. |
| **JS divergence** (độ phân kỳ Jensen–Shannon) | Thước đo đối xứng liên quan đến KL; được kết nối với mục tiêu GAN cổ điển. | Khi hai phân phối rời nhau, tín hiệu tối ưu có thể kém hữu ích. |
| **Wasserstein distance / Earthmover distance** (khoảng cách Wasserstein / khoảng cách chuyển đất) | Trực giác là lượng “đất” cần chuyển và quãng đường cần chuyển để biến phân phối này thành phân phối kia. | Dịch khối lượng xác suất từ vùng này sang vùng khác. |
| **Wasserstein loss** (hàm mục tiêu Wasserstein) | Mục tiêu dựa trên chênh lệch điểm kỳ vọng của Critic trên mẫu thật và mẫu sinh, với điều kiện phù hợp. WGAN xuất hiện năm 2017. | Critic cho điểm trung bình ảnh thật cao hơn ảnh sinh. |
| **Critic** (mạng chấm điểm) | Mạng của WGAN đánh giá mẫu bằng điểm thực liên tục, không phải xác suất nhị phân. | So sánh điểm trung bình thật và giả. |
| **Lipschitz constraint** (ràng buộc Lipschitz) | Điều kiện giới hạn mức thay đổi của hàm theo đầu vào; cần để dùng xấp xỉ dual của Wasserstein một cách hợp lệ. | Tránh Critic thay đổi quá gắt giữa các điểm gần nhau. |
| **Weight clipping** (cắt trọng số) | Giới hạn trọng số Critic vào một khoảng nhỏ nhằm áp đặt gần đúng điều kiện Lipschitz trong WGAN. | Cắt các trọng số vượt ngưỡng đã chọn. |
| **Gradient penalty, GP** (phạt gradient) | Thành phần phạt độ lệch chuẩn gradient của Critic khỏi 1 trên các điểm nội suy giữa mẫu thật và giả. | WGAN-GP dùng hệ số phạt $\lambda=10$ trong bài báo gốc. |
| **Adam** (bộ tối ưu Adam) | Thuật toán tối ưu thích nghi được dùng để cập nhật tham số Generator và Discriminator/Critic. | Mỗi mạng có thể có bước cập nhật riêng. |
| **Gradient tape** (băng ghi gradient) | Cơ chế ghi phép toán để tính gradient trong một số thư viện học sâu. | Dùng tính gradient của loss theo tham số mạng. |
| **Learning rate** (tốc độ học) | Hệ số điều chỉnh độ lớn bước cập nhật tham số. | Tài liệu khóa học nêu $0.0001$ như một giá trị tham số. |
| **$\beta_1, \beta_2$** (hệ số Adam) | Tham số điều khiển trung bình động gradient và bình phương gradient trong Adam. | Chúng cấu hình động lực cập nhật, không phải hệ số GP. |

## 6. Ví dụ minh họa

**Câu khó về Critic:** nếu một mạng WGAN trả về điểm thực và điểm giả, đừng diễn giải chúng như xác suất. Xác suất phải tuân theo cách diễn giải nhãn và thường nằm trong [0, 1]; điểm Critic có thể là giá trị thực không bị ràng buộc như vậy. Điều cần xem là chênh lệch điểm kỳ vọng cùng điều kiện Lipschitz.

**Câu khó về loss giảm:** loss Wasserstein hữu ích để theo dõi tối ưu trong cùng thiết lập, nhưng không phải thước đo trực tiếp độ đẹp. Loại phương án khẳng định loss giảm luôn chứng minh ảnh tốt hơn; giữ phương án nói rằng đây là tín hiệu huấn luyện có ích, cần đánh giá cùng chất lượng và độ đa dạng mẫu.

**Câu khó về GP:** WGAN-GP lấy điểm nội suy giữa mẫu thật và giả rồi phạt $\left(\lVert\nabla_{\hat{x}}D(\hat{x})\rVert_2-1\right)^2$. Vì vậy GP không đơn giản là cắt trọng số hoặc phạt mọi gradient về 0. Giá trị $\lambda=10$ là giá trị nêu trong bài báo gốc; các tham số khác có thể phụ thuộc cấu hình.

## 7. Những lỗi thường gặp

| Dễ nhầm | Phân biệt |
|---|---|
| Dense và convolutional | Dense kết nối rộng giữa các nút; tích chập dùng bộ lọc cục bộ và tận dụng quan hệ không gian. |
| Generator và Discriminator | Generator sinh mẫu từ nhiễu; Discriminator phân loại ảnh thật/giả. Generator học qua tín hiệu gradient đối kháng, không cần trực tiếp nhìn ảnh thật như đầu vào của mình. |
| Discriminator và Critic | Discriminator GAN chuẩn đưa ra xác suất/điểm phân loại; Critic WGAN đưa điểm liên tục để tính chênh lệch. |
| JS và Wasserstein | JS gắn với mục tiêu GAN cổ điển; Wasserstein đo trực giác chi phí vận chuyển khối lượng phân phối. |
| Weight clipping và GP | Clipping giới hạn trọng số; GP phạt chuẩn gradient lệch khỏi 1 tại các điểm nội suy. |
| Đa dạng và độ chân thực | Một ảnh trông thật chưa chứng minh Generator bao phủ nhiều mode; cần chú ý cả đa dạng mẫu. |
| Loss và chất lượng thị giác | Loss giúp theo dõi tối ưu nhưng không thay thế kiểm tra mẫu và đánh giá phù hợp. |
| Gradient biến mất và bùng nổ | Một bên có độ lớn gần 0, bên kia tăng quá lớn; cả hai có thể làm tối ưu khó khăn. |

## 8. Câu hỏi ôn tập

### Câu 1

DCGAN khác với GAN gốc trong lựa chọn kiến trúc nào nổi bật nhất?

A. DCGAN dùng các lớp tích chập để khai thác cấu trúc không gian của ảnh.  
B. DCGAN bỏ Generator và chỉ giữ một mạng phân loại.  
C. DCGAN yêu cầu ảnh thật được đưa trực tiếp vào Generator.  
D. DCGAN thay mọi phép tối ưu bằng phép vận chuyển đất.  

**Đáp án:** A. **Giải thích:** Tích chập khai thác mẫu cục bộ trong ảnh. Các phương án còn lại mô tả sai cấu trúc hoặc nhầm với ý tưởng WGAN.

### Câu 2

DCGAN được công bố năm nào, và GAN gốc được công bố năm nào?

A. DCGAN năm 2014; GAN gốc năm 2015.  
B. Cả hai đều năm 2015.  
C. DCGAN năm 2015; GAN gốc năm 2014.  
D. DCGAN năm 2017; GAN gốc năm 2014.  

**Đáp án:** C. **Giải thích:** DCGAN được công bố năm 2015 bởi Radford; GAN gốc ra đời năm 2014.

### Câu 3

Trong một DCGAN cơ bản, cặp vai trò nào đúng?

A. Generator phân loại ảnh; Discriminator biến nhiễu thành ảnh.  
B. Generator biến nhiễu thành ảnh; Discriminator dự đoán ảnh thật hay giả.  
C. Cả hai mạng chỉ nhận ảnh thật và cùng dự đoán nhãn.  
D. Generator chuẩn hóa dữ liệu; Discriminator tạo batch.  

**Đáp án:** B. **Giải thích:** Generator tạo mẫu giả từ nhiễu; Discriminator nhận ảnh thật và giả để phân biệt.

### Câu 4

Trong thiết lập DCGAN được mô tả, ảnh được chuẩn hóa về khoảng nào?

A. [0, 1] trong mọi trường hợp.  
B. [1, 255] để giữ nguyên cường độ pixel.  
C. [-255, 255] để tăng tương phản.  
D. [-1, 1].  

**Đáp án:** D. **Giải thích:** Quy trình nêu chuẩn hóa pixel về [-1, 1]; cách chuẩn hóa cụ thể còn tùy thiết kế đầu ra mạng.

### Câu 5

Trong quy trình huấn luyện DCGAN (chọn nhiều), những việc nào phù hợp?

A. Tạo batch, trộn dữ liệu và dùng Adam để cập nhật hai mạng.  
B. Dùng gradient tape để tính loss cho Generator và Discriminator.  
C. Lưu hoặc hiển thị ảnh sinh qua các epoch để quan sát tiến triển.  
D. Cung cấp ảnh thật làm đầu vào bắt buộc cho Generator ở mỗi lần sinh.  

**Đáp án:** A, B, C. **Giải thích:** Batch, Adam, gradient tape và quan sát mẫu thuộc quy trình huấn luyện. Generator nhận nhiễu; ảnh thật được dùng cho nhánh Discriminator và loss.

### Câu 6

Đúng hay sai: Discriminator của GAN chuẩn thường phân loại ảnh thành thật hoặc giả, với đầu ra có thể được diễn giải như xác suất.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đó là cách diễn giải phổ biến của Discriminator chuẩn; Critic WGAN thì không có cùng cách diễn giải xác suất.

### Câu 7

Giả sử một Generator được huấn luyện với nhiều giống chó nhưng lặp đi lặp lại ảnh chỉ thuộc một vài giống. Hiện tượng nào phù hợp nhất?

A. Gradient penalty.  
B. Chuẩn hóa theo batch.  
C. Mode collapse.  
D. Weight clipping.  

**Đáp án:** C. **Giải thích:** Generator chỉ bao phủ một phần nhỏ kiểu mẫu là dấu hiệu sụp đổ chế độ, làm giảm tính đa dạng.

### Câu 8

WGAN thay đổi điểm cốt lõi nào so với GAN cổ điển?

A. Bỏ hoàn toàn Generator.  
B. Dùng mục tiêu dựa trên Wasserstein và mạng chấm điểm Critic.  
C. Bắt buộc dùng dense layer cho mọi tầng.  
D. Dùng nhãn lớp chó thay cho ảnh.  

**Đáp án:** B. **Giải thích:** WGAN dựa trên khoảng cách Wasserstein và dùng Critic; nó không bỏ Generator hay áp đặt dense cho mọi tầng.

### Câu 9

Đúng hay sai: Khoảng cách Wasserstein có thể được hình dung như nỗ lực vận chuyển khối lượng xác suất giữa hai phân phối.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Trực giác Earthmover mô tả lượng khối lượng cần chuyển và quãng đường chuyển.

### Câu 10

Trong WGAN, vì sao cần ràng buộc Lipschitz cho Critic?

A. Để bảo đảm mọi đầu ra Critic nằm từ 0 đến 1.  
B. Để biến ảnh giả thành ảnh thật bằng phép nghịch đảo.  
C. Để ép mọi gradient bằng 0.  
D. Để điều kiện cần cho xấp xỉ Wasserstein được thỏa ở mức phù hợp.  

**Đáp án:** D. **Giải thích:** Ràng buộc Lipschitz là điều kiện quan trọng cho cách dùng Critic trong xấp xỉ dual của Wasserstein; nó không biến Critic thành bộ xác suất.

### Câu 11

Điều gì mô tả chính xác weight clipping trong WGAN?

A. Giới hạn giá trị trọng số Critic trong một khoảng nhằm áp đặt gần đúng điều kiện Lipschitz.  
B. Phạt chuẩn gradient tại điểm nội suy sao cho gần 1.  
C. Cắt pixel ảnh giả để chúng không vượt [-1, 1].  
D. Giảm learning rate về 0 sau mỗi batch.  

**Đáp án:** A. **Giải thích:** Weight clipping tác động lên trọng số Critic. Mô tả B là gradient penalty, còn C và D không phải clipping của WGAN.

### Câu 12

Trong WGAN-GP, GP áp dụng lên đại lượng nào?

A. Tổng số lớp tích chập của Generator.  
B. Chuẩn gradient của Critic theo đầu vào nội suy giữa mẫu thật và mẫu giả.  
C. Khoảng cách pixel giữa mọi cặp ảnh trong batch.  
D. Xác suất thật của Discriminator sau sigmoid.  

**Đáp án:** B. **Giải thích:** GP phạt độ lệch của chuẩn gradient Critic khỏi 1 tại các mẫu nội suy; nó không phải loss pixel hay xác suất sigmoid.

### Câu 13

Hệ số phạt $\lambda$ trong công thức WGAN-GP của bài báo gốc có giá trị nào?

A. 0.0001.  
B. 1.  
C. 10.  
D. 2017.  

**Đáp án:** C. **Giải thích:** Giá trị được nêu cho hệ số phạt trong bài báo gốc là $\lambda=10$. Learning rate 0.0001 là tham số khác được tài liệu khóa học nêu.

### Câu 14

Giả sử nhóm học tập thấy Critic phân biệt mẫu rất dễ và Generator gần như không cải thiện. Nhận định nào hợp lý nhất?

A. Gradient biến mất có thể khiến Generator nhận tín hiệu cập nhật quá nhỏ.  
B. Đây chắc chắn là lỗi chuẩn hóa pixel, không thể do tín hiệu gradient.  
C. Đây là bằng chứng mode collapse đã được giải quyết hoàn toàn.  
D. Chỉ cần diễn giải đầu ra Critic như xác suất là đủ.  

**Đáp án:** A. **Giải thích:** Khi đối thủ quá mạnh trong GAN cổ điển, gradient hữu ích cho Generator có thể nhỏ. WGAN được đề xuất để cải thiện tín hiệu tối ưu, nhưng không bảo đảm mọi vấn đề biến mất.

### Câu 15

Đúng hay sai: Nếu loss WGAN giảm thì chắc chắn chất lượng thị giác của ảnh tăng trong mọi lần huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Loss là tín hiệu theo dõi mục tiêu huấn luyện, không phải bảo đảm trực tiếp về độ đẹp hoặc độ đa dạng ảnh.

### Câu 16

Nêu ngắn gọn hai khác biệt giữa weight clipping và gradient penalty.

**Đáp án:** Weight clipping giới hạn trực tiếp trọng số Critic. Gradient penalty thêm hạng phạt độ lệch chuẩn gradient của Critic khỏi 1 trên các điểm nội suy, thường cho huấn luyện ổn định hơn WGAN clipping.

### Câu 17

Liệt kê các bước chính trong một quy trình xây dựng DCGAN.

**Đáp án:** Tải và chuẩn hóa dữ liệu, chia batch và trộn dữ liệu, xây dựng Generator và Discriminator, tính loss rồi cập nhật bằng Adam, sau đó sinh và hiển thị ảnh mẫu qua các epoch.

### Câu 18

Tính tay: nếu điểm trung bình Critic trên ảnh thật là 2.4 và trên ảnh giả là 0.9, chênh lệch “thật trừ giả” bằng bao nhiêu?

**Đáp án:** 1.5. **Giải thích:** Lấy 2.4 trừ 0.9 được 1.5; đây chỉ là phép tính minh họa chênh lệch điểm, không phải bảo đảm ảnh có chất lượng cụ thể.

## 9. Tóm tắt kiến thức

- DCGAN dùng các lớp tích chập để khai thác cấu trúc không gian của ảnh; Generator sinh ảnh từ nhiễu còn Discriminator phân loại thật/giả.
- Quy trình DCGAN thường gồm chuẩn hóa dữ liệu, tạo batch, xây dựng hai mạng, tính loss, tối ưu và quan sát mẫu qua epoch.
- GAN cổ điển gắn với mục tiêu phân loại và JS divergence; WGAN dùng Wasserstein distance cùng Critic chấm điểm.
- Mode collapse làm mẫu kém đa dạng; vanishing gradient làm tín hiệu cập nhật nhỏ.
- Weight clipping giới hạn trọng số Critic nhưng có thể làm tối ưu kém ổn định.
- WGAN-GP phạt chuẩn gradient lệch khỏi 1 trên điểm nội suy; hệ số trong bài báo gốc là $\lambda=10$.
- Loss hỗ trợ theo dõi huấn luyện nhưng không tự nó chứng minh chất lượng ảnh thị giác.

## 10. Bài học tiếp theo

Tiếp tục với [GAN có điều kiện (cGAN)](../03-dich-anh/01-gan-co-dieu-kien-cgan.md) để học cách đưa nhãn hoặc thông tin điều kiện vào quá trình sinh và phân biệt dữ liệu.
