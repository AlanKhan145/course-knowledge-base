---
id: "toan-hoc-may-2--05"
title: "Ôn tập: Khi mô hình gặp dữ liệu"
description: "Hệ thống hóa cách biểu diễn dữ liệu, huấn luyện và đánh giá mô hình, đồng thời phân biệt các cách suy luận xác suất."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["machine-learning", "du-lieu", "danh-gia-mo-hinh"]
objectives:
  - "Giải thích mối liên hệ giữa dữ liệu, mô hình và học."
  - "So sánh rủi ro thực nghiệm, rủi ro kỳ vọng và các cách đánh giá tổng quát hóa."
  - "Phân biệt ước lượng hợp lý cực đại, MAP và suy luận Bayes."
  - "Vận dụng sơ đồ xác suất và nhận diện quá khớp, thiếu khớp trong tình huống đơn giản."
prerequisites:
  - "Quy trình thực nghiệm học máy"
assessment: true
---

# Ôn tập: Khi mô hình gặp dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối dữ liệu, mô hình, mục tiêu tối ưu và đánh giá thành một quy trình thống nhất. Nắm được các mối nối đó giúp ta chọn cách học phù hợp và tránh nhầm việc khớp dữ liệu huấn luyện với khả năng dự đoán dữ liệu mới.

## 1. Tổng quan

Module này bắt đầu từ câu hỏi dữ liệu là gì và mô hình học điều gì, sau đó đưa vào rủi ro thực nghiệm, lớp giả thuyết, ước lượng tham số, mô hình xác suất, lựa chọn mô hình và quy trình thực nghiệm. Bài ôn tập gom các ý ấy thành một bản đồ để bạn tự kiểm tra trước khi chuyển sang hồi quy tuyến tính.

Có ba câu hỏi cần giữ tách biệt: dữ liệu được biểu diễn thế nào; mô hình nào được phép dùng và được khớp ra sao; kết quả có khả năng dự đoán tốt trên dữ liệu chưa thấy hay không. Một mô hình có thể tối ưu rất tốt trên tập huấn luyện mà vẫn dự đoán kém ngoài tập đó.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của đặc trưng, nhãn, lớp giả thuyết và hàm mất mát.
- [ ] So sánh rủi ro thực nghiệm với rủi ro kỳ vọng và nêu cách kiểm định chéo ước lượng khả năng tổng quát hóa.
- [ ] Phân biệt MLE, MAP và suy luận Bayes theo đầu ra mà mỗi phương pháp cung cấp.
- [ ] Nhận diện quá khớp, thiếu khớp và tác dụng của chính quy hóa trong tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Ôn lại [Dữ liệu, mô hình và ý nghĩa của việc học](./01-du-lieu-mo-hinh-va-y-nghia-cua-viec-hoc.md), [Rủi ro thực nghiệm, lớp giả thuyết và kiểm định chéo](./02-rui-ro-thuc-nghiem-lop-gia-thuyet-va-kiem-dinh-cheo.md), và [Ước lượng tham số, mô hình xác suất và lựa chọn mô hình](./03-uoc-luong-tham-so-mo-hinh-xac-suat-va-lua-chon-mo.md). Bài gần nhất là [Quy trình thực nghiệm học máy](./04-quy-trinh-thuc-nghiem-hoc-may.md).

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
  A["Dữ liệu: đặc trưng và nhãn"] --> B["Lớp giả thuyết"]
  B --> C["Hàm mất mát"]
  C --> D["Rủi ro thực nghiệm"]
  D --> E["Chính quy hóa"]
  E --> F["Ước lượng tham số"]
  F --> G["Đánh giá tổng quát hóa"]
  G --> H["Chọn mô hình"]
  I["Mô hình xác suất"] --> F
```

Ta bắt đầu bằng cách biến mỗi ví dụ thành véc-tơ đặc trưng và, trong học có giám sát, ghép với nhãn. Lớp giả thuyết giới hạn những hàm dự đoán ta sẽ cân nhắc. Hàm mất mát biến sai số thành con số để tối ưu; chính quy hóa khuyến khích nghiệm bớt phức tạp. Cuối cùng, kiểm định chéo và lựa chọn mô hình giúp ước lượng khả năng hoạt động trên dữ liệu mới. Mô hình xác suất diễn tả bất định bằng phân phối, thay vì chỉ một đầu ra cố định.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **feature** (đặc trưng), **attribute** (thuộc tính), **covariate** (biến đồng biến) | Đại lượng mô tả một ví dụ; các cột đầu vào được mã hóa số để đưa vào mô hình. | Tuổi hoặc tọa độ đã mã hóa. |
| **example** (ví dụ), **data point** (điểm dữ liệu) | Một quan sát, thường được biểu diễn bằng véc-tơ $x_n$ gồm $D$ đặc trưng. | Một hồ sơ ứng viên. |
| **label** (nhãn), **target** (đích), **response variable** (biến đáp ứng), **annotation** (chú giải) | Kết quả gắn với ví dụ mà mô hình có nhiệm vụ dự đoán. | Mức lương gắn với hồ sơ. |
| **feature map** (ánh xạ đặc trưng) | Phép biến đổi đầu vào thành biểu diễn mới, có thể chứa tổ hợp phi tuyến. | Đưa $x$ thành $(x,x^2)$. |
| **kernel** (hạt nhân) | Hàm biểu diễn tích vô hướng trong không gian đặc trưng mà không nhất thiết tạo tường minh véc-tơ mới. | So sánh hai đầu vào qua độ tương tự. |
| **predictor** (bộ dự đoán) | Hàm nhận đầu vào và trả về dự đoán, hoặc phân phối dự đoán nếu là mô hình xác suất. | $f(x)=\theta^\top x+\theta_0$. |
| **empirical risk** (rủi ro thực nghiệm) | Trung bình hàm mất mát trên tập dữ liệu hữu hạn đã quan sát. | Trung bình bình phương sai số trên tập huấn luyện. |
| **expected risk** (rủi ro kỳ vọng, rủi ro quần thể) | Kỳ vọng mất mát theo phân phối dữ liệu chưa biết; mục tiêu lý tưởng cho dự đoán mới. | $\mathbb{E}_{x,y}[\ell(y,f(x))]$. |
| **loss function** (hàm mất mát) | Hàm đo mức sai của một dự đoán so với nhãn thật. | Mất mát bình phương $(y-\hat y)^2$. |
| **overfitting** (quá khớp) | Mô hình khớp quá sát dữ liệu huấn luyện, kể cả nhiễu, nên tổng quát hóa kém. | Rủi ro huấn luyện thấp nhưng rủi ro kiểm tra cao. |
| **regularization** (chính quy hóa), **regularizer** (hạng chính quy), **regularization parameter** (tham số chính quy hóa), **penalty term** (hạng phạt) | Thêm hạng phạt để hạn chế nghiệm phức tạp hoặc tham số quá lớn; tham số điều khiển mức đánh đổi. | Phạt độ lớn của véc-tơ tham số. |
| **cross-validation** (kiểm định chéo), **validation set** (tập xác thực) | Chia dữ liệu thành các phần, luân phiên giữ một phần để đánh giá và lấy trung bình kết quả. | Trong kiểm định chéo $K$ phần, mỗi lượt dùng một phần xác thực. |
| **nested cross-validation** (kiểm định chéo lồng nhau) | Dùng vòng trong chọn siêu tham số và vòng ngoài đánh giá quy trình chọn đó. | So sánh cấu hình chính quy hóa mà vẫn giữ đánh giá ngoài. |
| **maximum likelihood estimation, MLE** (ước lượng hợp lý cực đại) | Chọn tham số làm dữ liệu quan sát có likelihood lớn nhất, tương đương cực tiểu hóa negative log-likelihood. | Với nhiễu Gaussian phương sai cố định, khớp tuyến tính dẫn tới bình phương sai số. |
| **prior** (tiên nghiệm), **likelihood** (hợp lý), **posterior** (hậu nghiệm) | Lần lượt là phân phối tham số trước dữ liệu, mô hình dữ liệu theo tham số, và phân phối tham số sau khi cập nhật bằng dữ liệu. | Bayes kết hợp prior và likelihood thành posterior. |
| **maximum a posteriori estimation, MAP** (ước lượng hậu nghiệm cực đại) | Chọn một giá trị tham số có mật độ hậu nghiệm lớn nhất; kết hợp độ phù hợp dữ liệu và prior. | Prior Gaussian quanh 0 có thể làm tham số bớt lớn. |
| **Bayesian inference** (suy luận Bayes) | Tính phân phối hậu nghiệm và dùng toàn bộ phân phối để truyền bất định sang dự đoán. | Dự đoán bằng tích phân theo các giá trị tham số khả dĩ. |
| **latent variable** (biến ẩn) | Biến chưa quan sát, mô tả cấu trúc hoặc cơ chế sinh dữ liệu nhưng không phải tham số tường minh của mô hình. | Thành phần hỗn hợp chưa biết của một quan sát. |
| **generative process** (quá trình sinh dữ liệu) | Mô tả xác suất theo đó biến và quan sát được tạo ra. | Chọn xác suất ngửa rồi sinh kết quả tung đồng xu. |
| **directed graphical model**, **Bayesian network** (mô hình đồ thị có hướng, mạng Bayes) | Đồ thị nút-biến và mũi tên-phụ thuộc có điều kiện; phân phối chung phân tích thành tích các phân phối theo nút và cha. | $p(a,b)=p(a)p(b\mid a)$. |
| **graphical model** (mô hình đồ thị xác suất) | Biểu diễn cấu trúc phân rã của phân phối chung, giúp nhìn quan hệ phụ thuộc và độc lập có điều kiện. | Đồ thị làm rõ biến nào là cha của biến khác. |
| **plate** (khung lặp), **hyperprior** (siêu tiên nghiệm) | Plate biểu thị cấu trúc lặp; hyperprior là phân phối đặt lên tham số của một prior. | Nhiều quan sát dùng chung một xác suất Bernoulli có prior Beta. |
| **d-separation** (tách d) | Tiêu chuẩn đọc trên đồ thị có hướng để xác định khi nào mọi đường nối giữa hai tập nút bị chặn bởi tập điều kiện. | Nếu mọi đường bị chặn, hai tập độc lập có điều kiện. |
| **underfitting** (thiếu khớp) | Lớp mô hình quá hạn chế để nắm được cấu trúc dữ liệu, nên sai số còn cao cả khi tối ưu. | Dùng đường thẳng cho quan hệ cong rõ rệt. |
| **model selection** (lựa chọn mô hình) | Chọn cấu trúc hoặc siêu tham số của mô hình dựa trên hiệu năng đánh giá phù hợp. | Chọn mức phức tạp bằng dữ liệu xác thực. |

## 6. Ví dụ minh họa

### Câu 3: Vì sao phép biến đổi kiểu số chưa chắc là biểu diễn tốt?

Giả sử một bộ dữ liệu lưu hạng bằng cử nhân, thạc sĩ, tiến sĩ lần lượt thành $1,2,3$. Mã hóa này ngầm áp đặt thứ tự và khoảng cách số. Nếu mô hình dùng khoảng cách, nó có thể coi khoảng cách giữa hai mức liên tiếp là bằng nhau. Điều đó chỉ hợp lý nếu kiến thức miền ủng hộ cách mã hóa này. Tương tự, mã bưu chính là chuỗi nhưng có thể cần chuyển thành thông tin vùng; tên riêng thường nên bỏ nếu chỉ là định danh và còn liên quan đến riêng tư.

### Câu 8: Vì sao MLE Gaussian dẫn tới bình phương sai số?

Với dự đoán trung bình $f(x_n)$ và nhiễu Gaussian độc lập có phương sai cố định, negative log-likelihood của mỗi nhãn bằng một hằng số cộng với $(y_n-f(x_n))^2$ nhân một hệ số dương. Cộng qua các ví dụ không đổi điểm tối thiểu nếu bỏ hằng số và hệ số dương. Vì vậy, tối đa likelihood tương đương tối thiểu tổng bình phương sai số trong trường hợp này. Không thể kết luận như vậy cho mọi phân phối nhiễu.

### Câu 10: Tại sao giữ tập kiểm tra cuối cùng?

Nếu ta xem kết quả kiểm tra rồi liên tục đổi mô hình để cải thiện con số ấy, lựa chọn đã gián tiếp dùng thông tin từ tập kiểm tra. Khi đó nó không còn là đánh giá độc lập đáng tin cậy. Tập xác thực hoặc kiểm định chéo phục vụ chọn cấu hình; tập kiểm tra cuối cùng chỉ nên dùng sau khi quyết định đã cố định.

## 7. Những lỗi thường gặp

- **Rủi ro thực nghiệm** đo trên mẫu hữu hạn; **rủi ro kỳ vọng** lấy trung bình theo phân phối dữ liệu. Hai đại lượng có thể chênh lệch, nhất là khi mô hình quá linh hoạt.
- **Tham số** được tối ưu bên trong một cấu trúc đã chọn; **siêu tham số** điều khiển cấu trúc hoặc mức chính quy hóa và thường được chọn qua đánh giá ngoài.
- **MLE** trả về ước lượng điểm chỉ dựa vào likelihood; **MAP** cũng trả về điểm nhưng thêm prior; **suy luận Bayes** giữ phân phối hậu nghiệm và tích phân khi dự đoán.
- **Tập xác thực** hỗ trợ lựa chọn; **tập kiểm tra** đánh giá cuối. Dùng kiểm tra để lặp lại lựa chọn gây rò rỉ thông tin.
- **Quá khớp** là quá linh hoạt so với dữ liệu hữu ích; **thiếu khớp** là lớp mô hình không đủ biểu đạt. Tăng độ phức tạp không luôn cải thiện dự đoán mới.
- Mô hình đồ thị diễn tả phân rã xác suất; mũi tên tự nó không chứng minh quan hệ nhân quả.

## 8. Câu hỏi ôn tập

### Câu 1

Trong học có giám sát, một nhãn $y_n$ có vai trò nào?

A. Kết quả cần dự đoán gắn với ví dụ $x_n$  
B. Siêu tham số quyết định số đặc trưng đầu vào  
C. Tập hợp tất cả hàm dự đoán được phép dùng  
D. Phân phối của các tham số trước khi thấy dữ liệu  

**Đáp án:** A. **Giải thích:** Nhãn là đích hoặc kết quả đi kèm ví dụ. Các lựa chọn khác lần lượt mô tả mục tiêu dự đoán, lớp giả thuyết và prior.

### Câu 2

Đúng hay sai: Rủi ro thực nghiệm trên tập huấn luyện luôn bằng rủi ro kỳ vọng trên phân phối dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Rủi ro thực nghiệm là trung bình trên mẫu hữu hạn; rủi ro kỳ vọng lấy trung bình theo phân phối. Mẫu hữu hạn có thể không đại diện hoàn hảo.

### Câu 3

Giả sử một mô hình dự đoán tốt trên các ví dụ huấn luyện nhưng kém trên dữ liệu mới. Chẩn đoán nào phù hợp nhất?

A. Thiếu khớp vì lớp hàm chắc chắn quá đơn giản  
B. Quá khớp vì mô hình có thể đã học cả nhiễu của tập huấn luyện  
C. Dữ liệu có nhãn nên không thể đánh giá tổng quát hóa  
D. Suy luận Bayes vì luôn làm tăng sai số kiểm tra  

**Đáp án:** B. **Giải thích:** Khoảng cách lớn giữa hiệu năng huấn luyện và dữ liệu mới là dấu hiệu quá khớp. Các lựa chọn khác không suy ra từ tình huống.

### Câu 4

Với nhiễu Gaussian độc lập và phương sai cố định trong hồi quy tuyến tính, cực tiểu negative log-likelihood tương đương với việc nào?

A. Tối đa hóa độ lớn các tham số  
B. Tối thiểu hóa số lượng đặc trưng bằng không điều kiện  
C. Tối thiểu hóa tổng bình phương sai số dự đoán  
D. Tối đa hóa rủi ro trên dữ liệu kiểm tra  

**Đáp án:** C. **Giải thích:** Các hạng còn phụ thuộc tham số trong negative log-likelihood là bình phương phần dư nhân hệ số dương; hằng số không ảnh hưởng nghiệm tối ưu.

### Câu 5

Chọn tất cả phát biểu đúng về kiểm định chéo $K$ phần. (chọn nhiều)

A. Mỗi lượt giữ một phần làm tập xác thực và dùng các phần còn lại để huấn luyện  
B. Kết quả thường được tổng hợp qua các lượt đánh giá  
C. Quy trình luôn chỉ cần huấn luyện mô hình đúng một lần  
D. Chi phí tính toán có thể tăng vì mô hình được huấn luyện qua nhiều lượt  

**Đáp án:** A, B, D. **Giải thích:** Các phần lần lượt làm xác thực, kết quả được tổng hợp, và cần nhiều lần huấn luyện. Vì vậy C sai.

### Câu 6

Đúng hay sai: Thêm hạng phạt tham số vào mục tiêu có thể làm nghiệm bớt cực đoan và giảm nguy cơ quá khớp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Chính quy hóa đánh đổi độ khớp huấn luyện với độ phức tạp hoặc độ lớn nghiệm. Nó không bảo đảm luôn cải thiện mọi bài toán, nhưng mục đích là hạn chế nghiệm quá linh hoạt.

### Câu 7

Khác biệt cốt lõi giữa MAP và suy luận Bayes đầy đủ là gì?

A. MAP không dùng dữ liệu quan sát  
B. MAP tìm một điểm cực đại hậu nghiệm, còn suy luận Bayes giữ phân phối hậu nghiệm  
C. Suy luận Bayes chỉ dùng một tham số tốt nhất  
D. MAP luôn không có prior  

**Đáp án:** B. **Giải thích:** MAP là ước lượng điểm dựa trên posterior. Suy luận Bayes giữ posterior và có thể truyền bất định sang dự đoán.

### Câu 8

Giả sử một nhóm thử nhiều mức chính quy hóa và muốn ước lượng hiệu năng của toàn bộ quy trình chọn mức. Cách nào phù hợp nhất?

A. Dùng lại tập huấn luyện làm kết quả cuối cùng  
B. Chọn mức theo tập kiểm tra rồi báo chính kết quả ấy  
C. Bỏ qua đánh giá vì chính quy hóa đã ngăn mọi lỗi  
D. Dùng kiểm định chéo lồng nhau với vòng trong chọn và vòng ngoài đánh giá  

**Đáp án:** D. **Giải thích:** Vòng trong chọn siêu tham số; vòng ngoài đánh giá quy trình chọn. Dùng kiểm tra lặp đi lặp lại để chọn sẽ làm đánh giá bị lạc quan.

### Câu 9

Đúng hay sai: Trong mạng Bayes, phân phối chung có thể được viết thành tích các phân phối có điều kiện, mỗi phân phối điều kiện hóa theo cha của nút tương ứng.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là quy tắc phân rã theo cấu trúc đồ thị có hướng. Đồ thị biểu diễn phụ thuộc xác suất, không tự động khẳng định nhân quả.

### Câu 10

Giả sử các kết quả tung đồng xu độc lập khi biết xác suất ngửa $\mu$. Cách biểu diễn nào phù hợp?

A. Mỗi kết quả phải có một xác suất ngửa riêng, không liên hệ  
B. Phân phối chung là tổng các xác suất riêng  
C. Phân phối chung phân tích thành tích các phân phối Bernoulli theo từng kết quả  
D. Không thể mô tả bằng biến ngẫu nhiên  

**Đáp án:** C. **Giải thích:** Tính độc lập cho phép phân phối chung phân tích thành tích các phân phối của từng quan sát, cùng dùng tham số $\mu$.

### Câu 11

Chọn tất cả mô tả đúng về biến ẩn. (chọn nhiều)

A. Biến ẩn chưa được quan sát trực tiếp  
B. Biến ẩn nhất thiết là siêu tham số điều khiển lớp mô hình  
C. Có thể giúp biểu diễn cấu trúc sinh dữ liệu  
D. Trong mô hình có biến ẩn, likelihood dữ liệu thường cần lấy tổng hoặc tích phân qua biến ẩn  

**Đáp án:** A, C, D. **Giải thích:** Biến ẩn chưa quan sát, có thể mô tả cấu trúc, và thường được khử bằng lấy tổng hoặc tích phân khi lập likelihood. Nó không đồng nghĩa với siêu tham số.

### Câu 12

Một lớp chỉ gồm đường thẳng được dùng cho dữ liệu có quan hệ cong rõ rệt. Tình trạng nào có khả năng xảy ra?

A. Quá khớp do quá nhiều bậc tự do  
B. Thiếu khớp do lớp giả thuyết quá hạn chế  
C. Không thể tối ưu vì hàm mất mát không tồn tại  
D. Kiểm định chéo tự biến đường thẳng thành hàm phi tuyến  

**Đáp án:** B. **Giải thích:** Lớp mô hình không đủ linh hoạt để mô tả quan hệ cong nên có thể thiếu khớp. Đánh giá không tự thay đổi lớp giả thuyết.

### Câu 13

Nêu ngắn gọn ba giai đoạn thường gặp trong một thuật toán học máy.

**Đáp án:** Dự đoán hoặc suy luận; huấn luyện hoặc ước lượng tham số; tinh chỉnh siêu tham số hoặc lựa chọn mô hình.

### Câu 14

Vì sao một cột dữ liệu dạng số vẫn cần được xem xét về đơn vị, thang đo và ý nghĩa miền?

**Đáp án:** Cùng một con số có thể mang đơn vị hoặc ý nghĩa khác nhau, và mã hóa có thể áp đặt thứ tự hay khoảng cách không phù hợp. Biểu diễn cần phản ánh cấu trúc dữ liệu và mục tiêu dự đoán.

## 9. Tóm tắt kiến thức

- Dữ liệu có giám sát gồm ví dụ được biểu diễn bằng đặc trưng và nhãn cần dự đoán.
- Lớp giả thuyết xác định các predictor có thể chọn; hàm mất mát đo sai số trên từng ví dụ.
- Rủi ro thực nghiệm là đại lượng tính trên mẫu; rủi ro kỳ vọng mô tả hiệu năng theo phân phối dữ liệu.
- Chính quy hóa hạn chế nghiệm phức tạp; kiểm định chéo giúp đánh giá tổng quát hóa và lựa chọn cấu hình.
- MLE tối ưu likelihood, MAP thêm prior để tìm một điểm, còn suy luận Bayes giữ phân phối hậu nghiệm.
- Biến ẩn và đồ thị xác suất biểu diễn cấu trúc sinh dữ liệu, phụ thuộc và độc lập có điều kiện.
- Lựa chọn mô hình cần tách dữ liệu dùng chọn cấu hình khỏi dữ liệu đánh giá cuối cùng.

## 10. Bài học tiếp theo

Tiếp tục với [Bài toán hồi quy và ước lượng hợp lý cực đại](../02-hoi-quy-tuyen-tinh/01-bai-toan-hoi-quy-va-uoc-luong-hop-ly-cuc-dai.md), nơi ta áp dụng các ý về predictor, loss và likelihood vào hồi quy tuyến tính.
