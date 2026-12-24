---
id: "ibm-cv--23"
title: "Kiến trúc CNN nổi tiếng và học chuyển tiếp"
description: "Giải thích điểm khác nhau giữa LeNet-5, AlexNet, VGGNet và ResNet, rồi vận dụng học chuyển tiếp để phân loại ảnh mới."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "cnn", "hoc-chuyen-tiep", "phan-loai-anh"]
objectives:
  - "Liệt kê và giải thích đặc điểm chính của LeNet-5, AlexNet, VGGNet và ResNet."
  - "So sánh cách các kiến trúc CNN xử lý độ sâu, kernel và gradient."
  - "Mô tả quy trình thay đầu phân loại để thực hiện học chuyển tiếp."
  - "Chọn cách dùng bộ trích đặc trưng phù hợp với dữ liệu và bài toán mới."
prerequisites:
  - "Bài trước: Mạng tích chập (CNN)"
assessment: true
---

# Kiến trúc CNN nổi tiếng và học chuyển tiếp
> [!SUMMARY] Tóm tắt nhanh
> Bài học so sánh bốn kiến trúc CNN tiêu biểu và giải thích cách tái sử dụng mô hình đã huấn luyện. Đây là cách thực tế để bắt đầu một bộ phân loại mới khi dữ liệu có nhãn còn hạn chế.

## 1. Tổng quan
Một CNN thường gồm nhiều lớp tích chập và phân loại, nhưng cách sắp xếp các lớp quyết định khả năng học, chi phí tính toán và độ khó huấn luyện. LeNet-5 đặt nền tảng cho nhận dạng chữ số; AlexNet đưa CNN trở lại vị trí nổi bật; VGGNet khai thác các lớp 3×3 xếp chồng; ResNet dùng nối tắt để hỗ trợ mạng sâu. Sau khi hiểu các lựa chọn ấy, ta có thể dùng học chuyển tiếp để tận dụng đặc trưng đã học thay vì bắt đầu từ đầu.

## 2. Mục tiêu học tập
- [ ] Liệt kê và giải thích đặc điểm chính của LeNet-5, AlexNet, VGGNet và ResNet.
- [ ] So sánh cách các kiến trúc CNN xử lý độ sâu, kernel và gradient.
- [ ] Mô tả quy trình thay đầu phân loại để thực hiện học chuyển tiếp.
- [ ] Chọn cách dùng bộ trích đặc trưng phù hợp với dữ liệu và bài toán mới.

## 3. Kiến thức cần chuẩn bị
Đọc [Mạng tích chập (CNN)](./03-mang-tich-chap-cnn.md) để nhớ rằng kernel phát hiện mẫu cục bộ, pooling giảm kích thước không gian, còn lớp kết nối đầy đủ thường tạo dự đoán cuối. Hai ý cần giữ: **receptive field** (vùng tiếp nhận) là vùng ảnh đầu vào ảnh hưởng tới một giá trị đặc trưng; **gradient** cho biết trọng số cần thay đổi thế nào để giảm hàm mất mát.

## 4. Thử đoán trước
1. Vì sao xếp nhiều kernel nhỏ có thể thay cho một kernel lớn?
2. Nếu lớp cuối của mô hình có 1.000 đầu ra nhưng bài toán mới chỉ có 4 lớp, cần đổi phần nào?
3. Nối tắt trong ResNet giúp ích gì khi mạng có nhiều lớp?

## 5. Kiến thức cốt lõi

### 5.1. LeNet-5: CNN cho chữ số
LeNet-5 là một kiến trúc CNN tiên phong do Yann LeCun và cộng sự đề xuất; công trình liên quan đến nhận dạng chữ viết tay bắt đầu từ năm 1989. Ứng dụng quen thuộc là phân loại chữ số trên MNIST. Mạng nhận ảnh xám, trích đặc trưng bằng các lớp tích chập và pooling, rồi đưa đặc trưng qua các lớp kết nối đầy đủ.

Với ảnh 32×32 và tích chập hợp lệ (không đệm), kernel 5×5, stride 1 tạo kích thước $(32-5)/1+1=28$, tức 28×28. Pooling giảm còn 14×14. Một lượt tích chập và pooling tiếp theo tiếp tục giảm kích thước. Cuối mạng, các giá trị được làm phẳng; phần kết nối đầy đủ thường được mô tả với 120 rồi 84 đơn vị trước đầu ra. Tài liệu lịch sử có biến thể chi tiết khác nhau; sơ đồ này nêu cấu trúc khái quát. Mạng gốc dùng các hàm kích hoạt kiểu sigmoid/tanh, khác với phần lớn CNN hiện đại thường dùng ReLU.

### 5.2. CNN trở lại với AlexNet
CNN từng mất ưu thế khi các phương pháp thủ công kết hợp bộ phân loại, trong đó có **SVM** (máy vectơ hỗ trợ), được dùng rộng rãi. ImageNet trở thành một **benchmark** (bộ chuẩn so sánh) quy mô lớn cho phân loại ảnh. Tài liệu khóa học nêu các phương pháp dựa trên đặc trưng như SIFT/HOG đạt khoảng 51% trước năm 2012 và AlexNet đạt 63,3% năm 2012. Các con số phụ thuộc cách tính, bộ chia dữ liệu và chỉ số; không nên coi chúng là phép so sánh hoàn toàn ngang nhau nếu thiếu mô tả giao thức.

AlexNet là mạng lớn với nhiều tham số, nổi bật trong cuộc thi ImageNet năm 2012. Lớp tích chập đầu dùng kernel 11×11 để nhìn vùng ảnh rộng hơn ngay từ đầu. Thiết kế gốc có nhiều bộ lọc ở lớp đầu (thường được mô tả là 96, chia theo cấu hình GPU), không phải 25 kênh. Quy mô lớn giúp học biểu diễn mạnh nhưng đòi hỏi dữ liệu, bộ nhớ và tính toán đáng kể.

### 5.3. VGGNet: xếp chồng kernel 3×3
VGG-16 và VGG-19 lần lượt có 16 và 19 lớp có trọng số theo cách đếm phổ biến. So với AlexNet, VGG sâu hơn và dùng cấu trúc lặp lại dễ nhận ra: nhiều tích chập 3×3, thường xen kẽ pooling. Xếp hai kernel 3×3 có thể tạo vùng ảnh ảnh hưởng tương đương một kernel 5×5; xếp ba kernel 3×3 tương đương vùng 7×7, nếu stride và cách đệm được chọn phù hợp.

Với cùng số kênh vào và ra, một kernel 5×5 có 25 trọng số cho mỗi cặp kênh, còn hai lớp 3×3 có tổng 18, chưa tính khác biệt do lớp trung gian. Thêm lớp phi tuyến giữa các phép tích chập còn làm biểu diễn linh hoạt hơn. Tuy nhiên, VGG vẫn có thể rất tốn tham số, nhất là các lớp kết nối đầy đủ. Vì thế không nên nói VGG luôn giảm tổng tham số hoặc luôn huấn luyện nhanh hơn; lợi ích chủ yếu là kernel nhỏ và thiết kế sâu, đều đặn.

### 5.4. ResNet và nối tắt
Khi mạng sâu, gradient truyền ngược qua nhiều lớp có thể nhỏ dần, gây **vanishing gradient** (gradient tiêu biến) và làm các lớp đầu khó cập nhật. **Residual learning** (học phần dư) cho phép một khối học phần thay đổi bổ sung thay vì phải học toàn bộ ánh xạ từ đầu. **Skip connection** (nối tắt) đưa đầu vào khối đi thẳng tới phép cộng với đầu ra của các lớp bên trong. Nhờ đường truyền trực tiếp này, thông tin và gradient có thể đi qua khối thuận lợi hơn.

ResNet-32 là ví dụ mạng 32 lớp được dùng trong bối cảnh nghiên cứu học phần dư; bài báo “Deep Residual Learning for Image Recognition” cũng giới thiệu các mạng rất sâu. Số lớp một mình không đảm bảo kết quả tốt: dữ liệu, cách huấn luyện và thiết kế cụ thể đều quan trọng.

### 5.5. So sánh nhanh
| Kiến trúc | Ý tưởng nổi bật | Điểm mạnh | Hạn chế cần nhớ |
|---|---|---|---|
| LeNet-5 | CNN gọn cho chữ số xám | Dễ hình dung luồng tích chập, pooling, phân loại | Không đại diện cho quy mô ảnh và dữ liệu hiện đại |
| AlexNet | CNN lớn, kernel đầu 11×11 | Đánh dấu bước trở lại nổi bật của CNN năm 2012 | Nhiều tham số, cần tài nguyên và dữ liệu |
| VGGNet | Tích chập sâu với kernel 3×3 | Cấu trúc đều, vùng tiếp nhận tăng qua các lớp | Có thể rất tốn bộ nhớ và tham số |
| ResNet | Khối phần dư và nối tắt | Hỗ trợ huấn luyện mạng sâu | Cấu trúc khối và chiều tensor cần khớp |

### 5.6. Học chuyển tiếp
**Transfer learning** (học chuyển tiếp) là dùng một mô hình đã huấn luyện (**pre-trained model**) cho nhiệm vụ mới. Thay vì học mọi bộ lọc từ đầu, ta giữ CNN làm **feature extractor** (bộ trích đặc trưng), thay đầu phân loại cũ bằng đầu mới có số đầu ra bằng số lớp cần dự đoán, rồi huấn luyện đầu mới trên dữ liệu của mình.

Nếu lớp kết nối đầy đủ cuối của bộ trích đặc trưng có $d$ đơn vị và bài toán mới có $k$ lớp, lớp tuyến tính mới có ma trận trọng số kích thước $k×d$ và $k$ độ lệch. Softmax biến các điểm số thành phân phối xác suất. Với dữ liệu ít, có thể đóng băng phần CNN và thử một SVM trên vector đặc trưng thay cho Softmax. Lựa chọn này vẫn cần kiểm tra bằng tập xác thực.

```python
import torch.nn as nn

feature_dim = 512
num_classes = 4

classifier = nn.Linear(feature_dim, num_classes)


for parameter in backbone.parameters():
    parameter.requires_grad = False

model = nn.Sequential(backbone, classifier)
```

Trong thực tế, `backbone` phải được khởi tạo và cấu hình để trả về vector có đúng `feature_dim` chiều; kích thước đầu vào ảnh cũng phải phù hợp với mô hình. TensorFlow, PyTorch và Keras đều hỗ trợ quy trình tương tự.

```mermaid
flowchart LR
A["Ảnh mới"] --> B["CNN đã huấn luyện"]
B --> C["Vector đặc trưng"]
C --> D["Đầu phân loại mới"]
D --> E["Nhãn của bài toán mới"]
```

## 6. Giải thích chi tiết
Một CNN đã học từ ảnh tự nhiên thường có thể nhận ra cạnh, góc, vùng màu và kết cấu ở các lớp đầu. Lớp sâu hơn kết hợp các mẫu ấy thành bộ phận hoặc hình dạng phức tạp. Vì vậy, bài toán mới như phân loại loại lá hoặc lỗi bề mặt có thể dùng lại một phần biểu diễn, dù nhãn hoàn toàn khác. Đây là lý do học chuyển tiếp hữu ích khi bộ dữ liệu nhỏ.

Quy trình thường bắt đầu bằng việc giữ cố định các lớp tích chập và huấn luyện đầu mới. Nếu có thêm dữ liệu và đầu mới chưa đủ, có thể mở khóa một số lớp cuối của CNN để tinh chỉnh với tốc độ học nhỏ. Khi miền ảnh mới rất khác ảnh dùng để huấn luyện ban đầu, đặc trưng cũ có thể kém phù hợp; cần so sánh các cấu hình trên tập xác thực. Tách ảnh theo đối tượng, người chụp hoặc phiên chụp trước khi huấn luyện cũng giúp hạn chế rò rỉ dữ liệu.

> [!TIP] Bắt đầu gọn
> Đóng băng CNN trước, huấn luyện đầu mới và đo trên tập xác thực. Chỉ mở khóa thêm lớp khi có lý do và dữ liệu đủ để kiểm tra.

> [!WARNING] Khớp tiền xử lý
> Dùng cùng quy ước kích thước, thứ tự kênh, chuẩn hóa và kiểu đầu vào mà mô hình đã được huấn luyện. Sai tiền xử lý có thể làm dự đoán giảm chất lượng dù mã chạy bình thường.

> [!NOTE] Softmax và SVM
> Softmax thường được dùng như đầu phân loại học bằng gradient. SVM là lựa chọn khác trên vector đặc trưng, không phải một lớp Softmax khác tên.

Không có kiến trúc thắng trong mọi bài toán. LeNet-5 phù hợp để học nguyên lý; VGG dễ đọc nhưng nặng; ResNet cung cấp đường nối cho mạng sâu; mô hình kiểu AlexNet cho thấy lợi ích của CNN lớn khi có dữ liệu và tài nguyên. Khi so sánh trên MNIST, Fashion-MNIST, CIFAR-10 hoặc ImageNet, cần giữ cùng cách chia dữ liệu và cách đo. Các bộ dữ liệu có độ khó, kích thước ảnh và số lớp khác nhau nên điểm số không thể đối chiếu trực tiếp.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn phân loại ảnh lá thành bốn loại nhưng chỉ có một tập ảnh gán nhãn nhỏ. Nhóm đã có một CNN huấn luyện trước trên ảnh tự nhiên.

1. **Xác định đầu ra:** bài toán có bốn lớp, nên đầu phân loại cần bốn điểm số, không phải số lớp của nhiệm vụ ban đầu.
2. **Giữ CNN:** bỏ đầu phân loại cũ, giữ phần trích đặc trưng. Nếu vector cuối có 512 chiều, mỗi ảnh mới trở thành vector 512 giá trị.
3. **Thay đầu:** nối lớp tuyến tính 512→4 rồi dùng Softmax khi cần diễn giải đầu ra như xác suất.
4. **Huấn luyện:** cập nhật lớp mới trước; theo dõi hiệu quả trên tập xác thực độc lập. Nếu đặc trưng chưa đủ, thử mở khóa một số lớp cuối và tinh chỉnh cẩn thận.
5. **Đánh giá:** kiểm tra từng lớp và các ảnh nhầm lẫn. Một điểm tổng hợp có thể che giấu việc một loại lá ít gặp bị nhận diện kém.

Lý do bắt đầu bằng CNN đóng băng là dữ liệu ít khiến việc cập nhật hàng triệu trọng số dễ quá khớp. Đây là lựa chọn khởi đầu, không phải cam kết rằng mô hình sẽ tốt nếu miền ảnh mới khác xa dữ liệu ban đầu.

## 8. Thực hành
Một bộ phân loại cần nhận diện ba loại sản phẩm. CNN có sẵn trả về vector đặc trưng 256 chiều. Hãy ghi ra số đầu vào và đầu ra của lớp mới, rồi nêu quy trình huấn luyện ban đầu và một điều cần kiểm tra ở tiền xử lý.

- [ ] Ghi số chiều đầu vào và số lớp đầu ra.
- [ ] Nêu phần nào được đóng băng lúc đầu.
- [ ] Nêu tập dữ liệu dùng để theo dõi khả năng tổng quát hóa.
- [ ] Ghi một thuộc tính tiền xử lý phải khớp mô hình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Lớp mới nhận vector 256 chiều và xuất ba điểm số, tức có cấu hình 256→3. Trước tiên đóng băng CNN, huấn luyện đầu phân loại trên ảnh huấn luyện có nhãn rồi theo dõi trên tập xác thực tách riêng. Cần khớp kích thước ảnh, thứ tự kênh và chuẩn hóa với cấu hình mô hình.

</details>

## 9. Những lỗi thường gặp
- **Nhầm vùng tiếp nhận với kích thước kernel:** vùng tiếp nhận là tổng vùng ảnh có ảnh hưởng sau nhiều lớp; nó có thể lớn hơn kernel của từng lớp.
- **Nhầm “VGG giảm tham số” với “VGG luôn nhẹ”:** kernel nhỏ có thể giảm số trọng số so với một kernel lớn tương đương, nhưng toàn mạng sâu vẫn có thể rất nặng.
- **Nhầm nối tắt là bỏ qua học:** khối ResNet vẫn học phép biến đổi; đường tắt tạo thêm lối truyền đầu vào và gradient.
- **Nhầm thay đầu phân loại là huấn luyện toàn bộ CNN:** có thể chỉ huấn luyện đầu mới; tinh chỉnh CNN là bước tùy chọn.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả luồng xử lý ảnh của LeNet-5 bằng lời của bạn.
2. Vì sao các lớp 3×3 xếp chồng có ích trong VGGNet?
3. Nối tắt trong ResNet giải quyết khó khăn huấn luyện nào?
4. Hãy mô tả cách biến CNN có sẵn thành bộ phân loại cho số lớp mới.

## 11. Câu hỏi ôn tập

### Câu 1
Với ảnh đầu vào 32×32, kernel 5×5, stride 1 và không padding, đầu ra tích chập có kích thước nào?

A. 28×28  
B. 27×27  
C. 30×30  
D. 32×32  

**Đáp án:** A. **Giải thích:** Kích thước mỗi chiều là $(32-5)/1+1=28$; padding hoặc stride khác có thể cho kết quả khác.

### Câu 2
Đặc điểm nào gắn với AlexNet trong cuộc thi ImageNet năm 2012?

A. Dùng nối tắt để tạo ResNet-32.  
B. Dùng tích chập đầu kernel 11×11 trong một CNN lớn.  
C. Chỉ xử lý ảnh chữ số xám bằng mạng nhỏ.  
D. Thay toàn bộ tích chập bằng SVM.  

**Đáp án:** B. **Giải thích:** AlexNet có kernel lớn ở lớp đầu và mô hình quy mô lớn; nối tắt là đặc trưng của ResNet.

### Câu 3
Vì sao VGG xếp chồng kernel 3×3?

A. Để loại bỏ hoàn toàn nhu cầu dùng pooling.  
B. Để bảo đảm mọi lớp đều có cùng số kênh.  
C. Để tăng vùng tiếp nhận qua các lớp với các phép tích chập nhỏ.  
D. Để chuyển ảnh màu thành ảnh xám trước phân loại.  

**Đáp án:** C. **Giải thích:** Nhiều kernel nhỏ xếp chồng có thể tạo vùng tiếp nhận tương đương kernel lớn, đồng thời thêm khả năng phi tuyến.

### Câu 4
Đúng hay sai: Nối tắt của ResNet cho phép thông tin và gradient đi qua một đường ngắn hơn các lớp bên trong khối.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Nối tắt cộng đầu vào với đầu ra nhánh bên trong, giúp tạo đường truyền trực tiếp hơn.

### Câu 5
Khi thay đầu phân loại của CNN có sẵn cho bài toán mới, điều gì đúng? (chọn nhiều)

A. Số đầu ra mới bằng số lớp cần dự đoán.  
B. Vector đặc trưng của CNN có thể cấp làm đầu vào cho bộ phân loại mới.  
C. Bắt buộc phải khởi tạo lại toàn bộ CNN từ đầu.  
D. Có thể đóng băng CNN và chỉ huấn luyện đầu mới lúc đầu.  

**Đáp án:** A, B, D. **Giải thích:** Đầu ra phải khớp số lớp, đặc trưng có thể được tái sử dụng và đóng băng backbone là cách khởi đầu phổ biến; không cần bắt buộc huấn luyện lại từ đầu.

### Câu 6
Giả sử một mô hình kết thúc bằng vector đặc trưng 128 chiều, còn nhiệm vụ mới có năm nhãn. Lớp tuyến tính mới cần ánh xạ nào?

A. 5→128  
B. 128→5  
C. 128→128  
D. 5→5  

**Đáp án:** B. **Giải thích:** Vector đặc trưng 128 chiều là đầu vào, còn năm lớp cần năm điểm số đầu ra.

### Câu 7
SVM có thể được dùng thế nào trong học chuyển tiếp cho bộ dữ liệu nhỏ?

A. Thay các kernel tích chập bằng phép pooling.  
B. Làm hàm kích hoạt cho mọi lớp CNN.  
C. Phân loại vector đặc trưng do CNN đã huấn luyện tạo ra.  
D. Tạo thêm các nhãn huấn luyện chưa có.  

**Đáp án:** C. **Giải thích:** CNN đóng vai trò bộ trích đặc trưng, còn SVM học ranh giới phân loại trên các vector đó.

### Câu 8
Nêu một lý do học chuyển tiếp hữu ích khi dữ liệu gán nhãn cho bài toán mới còn ít.

**Đáp án:** Mô hình đã huấn luyện có thể cung cấp các đặc trưng ảnh hữu ích, nên ta chỉ cần học đầu phân loại mới thay vì học mọi bộ lọc từ đầu. Cách này có thể giảm lượng dữ liệu và công sức cần thiết, nhưng vẫn phải đánh giá trên dữ liệu tách riêng.

## 12. Tóm tắt kiến thức
- LeNet-5 minh họa CNN gọn cho nhận dạng chữ số; cấu trúc thường gồm tích chập, pooling và các lớp kết nối đầy đủ.
- AlexNet đánh dấu sự trở lại nổi bật của CNN trên ImageNet năm 2012; mô hình lớn cần dữ liệu và tài nguyên đáng kể.
- VGG dùng các lớp 3×3 xếp chồng để tăng vùng tiếp nhận và độ sâu, nhưng toàn mạng vẫn có thể nặng.
- ResNet dùng residual learning và skip connection để hỗ trợ truyền gradient trong mạng sâu.
- Học chuyển tiếp giữ lại CNN làm bộ trích đặc trưng, thay đầu phân loại và huấn luyện theo dữ liệu mới.

## 13. Tài liệu tham khảo
- Khóa Introduction to Computer Vision and Image Processing (IBM).
- LeNet-5.
- AlexNet.
- VGGNet.
- Deep Residual Learning for Image Recognition.
- Transfer Learning.

## 14. Bài học tiếp theo
Đọc [Ôn tập: Mạng nơ-ron và CNN cho phân loại ảnh](./05-on-tap-mang-no-ron-va-cnn-cho-phan-loai-anh.md) để củng cố cách CNN học đặc trưng và chuẩn bị chuyển sang phát hiện đối tượng.
