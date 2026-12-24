---
id: "ibm-keras--18"
title: "Ôn tập: Các mô hình học sâu"
description: "Hệ thống hóa cách các mô hình học sâu xử lý ảnh, chuỗi và biểu diễn dữ liệu, đồng thời tự kiểm tra khả năng lựa chọn mô hình phù hợp."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "cnn", "transformer"]
objectives:
  - "Giải thích cách mạng sâu học đặc trưng theo tầng và nêu các yếu tố thúc đẩy học sâu."
  - "So sánh CNN, RNN, Transformer và autoencoder theo dữ liệu cùng mục tiêu."
  - "Mô tả vai trò của attention, trạng thái ẩn, bottleneck và pooling."
  - "Vận dụng transfer learning với tiền xử lý phù hợp và chiến lược đóng băng hoặc fine-tune."
prerequisites:
  - "Dùng mô hình huấn luyện sẵn"
assessment: true
---

# Ôn tập: Các mô hình học sâu

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các họ mô hình đã học với loại dữ liệu và mục tiêu mà chúng phù hợp. Nhờ đó, bạn có thể giải thích lựa chọn kiến trúc thay vì chỉ nhớ tên lớp Keras.

## 1. Tổng quan

Module này đi từ cấu trúc mạng nông và mạng sâu đến những kiến trúc chuyên biệt. Mạng sâu xếp nhiều tầng để tạo biểu diễn ngày càng trừu tượng. CNN tận dụng cấu trúc không gian của ảnh; RNN và LSTM xử lý chuỗi theo thứ tự; Transformer dùng attention để kết hợp thông tin giữa các vị trí. Autoencoder học cách nén rồi tái tạo dữ liệu. Transfer learning tái sử dụng mô hình đã huấn luyện cho nhiệm vụ mới.

Các kiến trúc không phải những lựa chọn loại trừ nhau trong mọi tình huống. Chúng là công cụ có thiên hướng khác nhau. Chọn mô hình cần bắt đầu từ dạng dữ liệu, mục tiêu, lượng dữ liệu có nhãn và tài nguyên tính toán. Bài ôn tập này hệ thống hóa quan hệ đó, nhắc lại thuật ngữ và đưa ra câu hỏi để kiểm tra mức độ hiểu.

## 2. Mục tiêu học tập

- [ ] Giải thích được mạng sâu học đặc trưng theo tầng và vì sao dữ liệu, tính toán, thuật toán góp phần thúc đẩy học sâu.
- [ ] So sánh cách CNN, RNN/LSTM và Transformer khai thác cấu trúc dữ liệu.
- [ ] Mô tả luồng mã hóa, nút thắt và giải mã của autoencoder cùng một số ứng dụng.
- [ ] Chọn được cách dùng mô hình huấn luyện sẵn, gồm tiền xử lý, đóng băng và fine-tune.

## 3. Kiến thức cần chuẩn bị

Nên ôn [Mạng nông và mạng sâu](./01-mang-nong-va-mang-sau.md), [Mạng tích chập (CNN) với Keras](./02-mang-tich-chap-cnn-voi-keras.md), [Mạng hồi quy (RNN) và LSTM](./03-mang-hoi-quy-rnn-va-lstm.md), [Transformer và cơ chế attention](./04-transformer-va-co-che-attention.md), [Autoencoder](./05-autoencoder.md) và [Dùng mô hình huấn luyện sẵn](./06-dung-mo-hinh-huan-luyen-san.md). Phần kiến thức nền về lan truyền tiến, hàm kích hoạt và huấn luyện Keras cũng hữu ích khi giải thích cách các mô hình học tham số.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Mạng sâu"] --> B["Đặc trưng theo tầng"]
B --> C["CNN: cấu trúc ảnh"]
B --> D["RNN và LSTM: chuỗi"]
B --> E["Transformer: attention"]
B --> F["Autoencoder: nén và tái tạo"]
C --> G["Mô hình huấn luyện sẵn"]
E --> G
F --> H["Chọn kiến trúc theo mục tiêu"]
G --> H
D --> H
```

Mạng sâu là nền chung: các tầng đầu có thể nhận ra mẫu đơn giản, còn những tầng tiếp theo kết hợp chúng thành mẫu phức tạp hơn. CNN đưa thiên hướng xử lý lân cận không gian vào kiến trúc ảnh. RNN/LSTM và Transformer cùng xử lý chuỗi nhưng tạo và truyền thông tin theo cách khác nhau. Autoencoder được tổ chức quanh việc nén và tái tạo, nên có thể học biểu diễn mà không cần nhãn phân loại. Mô hình huấn luyện sẵn giúp tận dụng đặc trưng đã học, đặc biệt khi dữ liệu cho nhiệm vụ mới còn hạn chế.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **shallow neural network** (mạng nơ-ron nông) | Mạng có ít tầng ẩn hơn mạng sâu; vẫn có thể học quan hệ phi tuyến nhưng biểu diễn thường ít tầng biến đổi. | Một mạng phân loại với một tầng ẩn. |
| **deep neural network** (mạng nơ-ron sâu) | Mạng có nhiều tầng học liên tiếp, có thể tạo đặc trưng phân cấp từ đầu vào. | Các tầng biến cạnh và vùng ảnh thành đặc trưng hữu ích cho phân loại. |
| **convolution** (tích chập) | Phép áp dụng một bộ lọc lên các vùng cục bộ của dữ liệu để tạo đặc trưng. | Bộ lọc phản hồi với cạnh trong ảnh. |
| **filter/kernel** (bộ lọc/nhân) | Ma trận trọng số nhỏ được trượt qua đầu vào trong phép tích chập. | Một nhân học mẫu đường viền. |
| **stride** (bước trượt) | Số vị trí mà bộ lọc dịch chuyển mỗi lần trên từng chiều. | Stride lớn hơn làm lưới đầu ra thưa hơn. |
| **padding** (đệm) | Thêm giá trị, thường là số không, quanh biên đầu vào để kiểm soát kích thước đầu ra và cách xử lý biên. | Padding giữ kích thước không gian khi cấu hình phù hợp. |
| **pooling** (gộp) | Tóm tắt các giá trị trong vùng nhỏ để giảm kích thước biểu diễn không gian. | Max pooling lấy giá trị lớn nhất trong mỗi vùng. |
| **fully connected layer** (tầng kết nối đầy đủ) | Tầng mà mỗi đơn vị đầu ra kết nối với mọi giá trị đầu vào của tầng đó. | Đầu phân loại sau các tầng tích chập. |
| **recurrent neural network, RNN** (mạng nơ-ron hồi quy) | Mạng xử lý chuỗi theo bước và mang trạng thái từ bước trước sang bước sau. | Đọc lần lượt các từ trong câu. |
| **hidden state** (trạng thái ẩn) | Biểu diễn nội bộ được cập nhật qua các bước chuỗi để mang thông tin quá khứ. | Trạng thái sau từ hiện tại tóm tắt ngữ cảnh đã đọc. |
| **long short-term memory, LSTM** (bộ nhớ ngắn-dài hạn) | Một dạng RNN có cơ chế cổng giúp điều tiết thông tin được giữ, cập nhật hoặc loại bỏ. | Dùng cho chuỗi có quan hệ phụ thuộc xa. |
| **self-attention** (tự chú ý) | Cơ chế để mỗi vị trí trong một chuỗi tính mức liên quan với các vị trí khác trong cùng chuỗi. | Một từ tham chiếu đến từ bổ nghĩa ở xa. |
| **multi-head attention** (chú ý nhiều đầu) | Nhiều phép attention chạy song song để học các kiểu quan hệ khác nhau. | Các đầu có thể tập trung vào những quan hệ vị trí khác nhau. |
| **positional encoding** (mã hóa vị trí) | Thông tin được thêm vào biểu diễn để Transformer biết thứ tự vị trí trong chuỗi. | Phân biệt hai từ giống nhau nhưng ở vị trí khác. |
| **encoder** (bộ mã hóa) | Thành phần biến đầu vào thành biểu diễn có ngữ cảnh. | Encoder Transformer đọc chuỗi đầu vào. |
| **decoder** (bộ giải mã) | Thành phần tạo đầu ra từ biểu diễn đã mã hóa, thường theo từng bước trong tác vụ sinh chuỗi. | Decoder tạo phần dịch từ biểu diễn câu nguồn. |
| **autoencoder** (mạng tự mã hóa) | Mạng học mã hóa đầu vào thành biểu diễn nén rồi giải mã để tái tạo đầu vào. | Tái tạo ảnh chữ số từ mã ẩn. |
| **encoder** (bộ mã hóa trong autoencoder) | Phần ánh xạ dữ liệu vào sang biểu diễn gọn hơn. | Mã hóa ảnh thành vector tiềm ẩn. |
| **bottleneck** (nút thắt) | Biểu diễn trung gian bị giới hạn dung lượng, buộc mô hình giữ thông tin quan trọng cho tái tạo. | Vector ngắn hơn biểu diễn đầu vào. |
| **decoder** (bộ giải mã trong autoencoder) | Phần biến mã nén thành đầu ra tái tạo có dạng gần với đầu vào. | Dựng lại ảnh từ vector tiềm ẩn. |
| **transfer learning** (học chuyển giao) | Tái sử dụng kiến thức hoặc trọng số đã học cho một nhiệm vụ liên quan mới. | Dùng VGG16 làm nền cho phân loại ảnh mới. |
| **pretrained model** (mô hình huấn luyện sẵn) | Mô hình đã được huấn luyện trước, thường trên một tập dữ liệu khác, có thể dùng làm nền. | VGG16 hoặc ResNet50 từ `keras.applications`. |
| **freeze layers** (đóng băng các tầng) | Ngăn cập nhật trọng số của một số tầng trong giai đoạn huấn luyện mới. | Giữ phần nền cố định khi huấn luyện đầu phân loại mới. |
| **fine-tuning** (tinh chỉnh) | Tiếp tục huấn luyện một phần hoặc toàn bộ mô hình đã huấn luyện sẵn để thích nghi với nhiệm vụ mới. | Mở một số tầng cuối và huấn luyện với dữ liệu mới. |

Mạng sâu có thể học đặc trưng theo tầng vì đầu ra của tầng trước trở thành đầu vào cho tầng sau. CNN thích hợp với ảnh nhờ bộ lọc cục bộ và chia sẻ trọng số. Trong CNN phân loại ảnh MNIST bằng Keras, các tầng tích chập và pooling thường trích xuất đặc trưng trước khi tầng kết nối đầy đủ tạo dự đoán lớp.

RNN duy trì trạng thái qua các bước, nhưng thông tin từ quá khứ xa có thể khó truyền hiệu quả khi chuỗi dài. LSTM dùng cổng để kiểm soát luồng thông tin. Transformer dựa vào self-attention, thường kết hợp multi-head attention và positional encoding. Vì có thể tính quan hệ giữa nhiều vị trí mà không phải tuần tự truyền một trạng thái qua mọi bước, Transformer thuận lợi cho tính toán song song và có thể thay thế RNN trong nhiều tác vụ chuỗi.

Autoencoder gồm encoder, bottleneck và decoder. Nó có thể hỗ trợ giảm chiều, khử nhiễu hoặc phát hiện bất thường. Transfer learning bắt đầu từ trọng số có sẵn; cần dùng tiền xử lý tương thích với mô hình nền ở cả huấn luyện lẫn suy luận. Đóng băng phù hợp khi muốn giữ đặc trưng nền; fine-tune mở một phần trọng số để thích nghi thêm.

## 6. Ví dụ minh họa

**Câu khó: chọn kiến trúc cho chuỗi dài.** Nếu bài toán cần kết hợp tín hiệu ở nhiều vị trí trong câu, Transformer là lựa chọn hợp lý để thử vì self-attention liên hệ trực tiếp giữa các vị trí. RNN cũng được thiết kế cho chuỗi, nên không thể loại bỏ chỉ vì dữ liệu có thứ tự. Tuy vậy, một mạng CNN ảnh không phải lựa chọn tự nhiên cho câu chữ nếu chưa thiết kế cách biểu diễn chuỗi và mục tiêu phù hợp. Positional encoding cần thiết vì attention tự thân không cung cấp thứ tự vị trí.

**Câu khó: phân biệt giảm chiều và phân loại.** Autoencoder học tái tạo đầu vào thông qua bottleneck. Vì mã ở bottleneck gọn, nó có thể được dùng như biểu diễn giảm chiều. Nhưng không nên kết luận rằng mọi autoencoder tự động là bộ phân loại: mục tiêu tái tạo khác mục tiêu dự đoán nhãn. Nếu cần phân loại ảnh, CNN có thể học đặc trưng để dự đoán lớp; nếu cần phát hiện ảnh khác thường, sai số tái tạo của autoencoder có thể là một tín hiệu cần xem xét.

**Câu khó: chọn chiến lược transfer learning.** Giả sử bộ phân loại ảnh mới có ít dữ liệu gán nhãn. Bắt đầu bằng VGG16 hoặc ResNet50 làm mô hình nền, áp dụng đúng quy trình tiền xử lý mà kiến trúc yêu cầu, rồi đóng băng phần nền và huấn luyện đầu phân loại mới. Nếu biểu diễn chưa thích nghi đủ, có thể mở một số tầng cuối để fine-tune. Cách dùng sai tiền xử lý khiến đầu vào không còn đúng dạng mà mô hình nền được thiết kế để nhận; mở quá nhiều tầng ngay từ đầu cũng làm tăng số trọng số cần điều chỉnh.

## 7. Những lỗi thường gặp

- **Nông và sâu:** số tầng sâu hơn không tự động đảm bảo kết quả tốt hơn. Mạng sâu có khả năng biểu diễn phân cấp, nhưng cần dữ liệu, tính toán và thuật toán huấn luyện thích hợp. Ba yếu tố này cùng góp phần làm học sâu bùng nổ.
- **Tích chập và pooling:** tích chập học hoặc áp dụng bộ lọc để phát hiện mẫu cục bộ; pooling tóm tắt vùng và giảm kích thước. Chúng không phải cùng một phép biến đổi.
- **Stride và padding:** stride quyết định bước dịch bộ lọc; padding quyết định cách thêm biên. Cả hai ảnh hưởng kích thước đầu ra theo những cách khác nhau.
- **RNN và LSTM:** LSTM là một dạng RNN có cơ chế cổng, không phải một họ hoàn toàn tách biệt. LSTM giúp xử lý phụ thuộc xa nhưng không làm mọi vấn đề chuỗi biến mất.
- **Attention và thứ tự:** self-attention kết hợp thông tin giữa vị trí, nhưng Transformer vẫn cần thông tin vị trí để phân biệt thứ tự chuỗi.
- **Encoder và decoder:** đây là tên vai trò của thành phần kiến trúc. Trong autoencoder, decoder tái tạo đầu vào; trong mô hình sinh chuỗi, decoder có thể tạo chuỗi đầu ra.
- **Đóng băng và fine-tune:** đóng băng giữ trọng số nền cố định; fine-tune cập nhật một phần hoặc toàn bộ trọng số đã có. Huấn luyện đầu phân loại mới trong khi nền đóng băng là trích xuất đặc trưng, chưa phải fine-tune nền.
- **Mô hình nền và tiền xử lý:** tên mô hình có sẵn không đảm bảo đầu vào nào cũng dùng được. Kích thước và tiền xử lý phải phù hợp với mô hình cụ thể.

## 8. Câu hỏi ôn tập

### Câu 1

Điều gì mô tả đúng nhất khác biệt giữa mạng nông và mạng sâu?

A. Mạng sâu thường có nhiều tầng biến đổi để học biểu diễn theo tầng.  
B. Mạng nông chỉ xử lý dữ liệu ảnh, còn mạng sâu chỉ xử lý văn bản.  
C. Mạng sâu không cần dữ liệu huấn luyện nếu có nhiều tầng.  
D. Mạng nông luôn có nhiều tham số hơn mạng sâu.  

**Đáp án:** A. **Giải thích:** Nhiều tầng cho phép biểu diễn phân cấp. Số tầng không quyết định loại dữ liệu (B), không loại bỏ nhu cầu dữ liệu (C), và không bảo đảm số tham số nhiều hay ít (D).

### Câu 2

Những yếu tố nào góp phần thúc đẩy học sâu bùng nổ? (chọn nhiều)

A. Dữ liệu sẵn có hơn cho huấn luyện.  
B. Mọi bài toán đều có một bộ dữ liệu hoàn hảo.  
C. Năng lực tính toán được cải thiện.  
D. Các thuật toán và phương pháp huấn luyện tiến bộ.  

**Đáp án:** A, C, D. **Giải thích:** Dữ liệu, tính toán và thuật toán là ba yếu tố bổ trợ. Không thể giả định mọi bài toán đều có dữ liệu hoàn hảo.

### Câu 3

Trong CNN phân loại ảnh, vai trò chính của bộ lọc tích chập là gì?

A. Xáo trộn nhãn để mô hình ít ghi nhớ dữ liệu.  
B. Quét vùng cục bộ để tạo đặc trưng như cạnh hoặc mẫu.  
C. Thay thế hoàn toàn bước đánh giá mô hình.  
D. Biến mọi ảnh đầu vào thành một chuỗi văn bản.  

**Đáp án:** B. **Giải thích:** Bộ lọc hoạt động trên các vùng cục bộ để tạo bản đồ đặc trưng. Các lựa chọn còn lại không phải chức năng của tích chập.

### Câu 4

Stride và padding khác nhau thế nào trong tích chập?

A. Stride thêm biên; padding là số bộ lọc trong một tầng.  
B. Cả hai đều chỉ điều chỉnh giá trị trọng số của bộ lọc.  
C. Stride là bước dịch bộ lọc; padding thêm giá trị quanh biên đầu vào.  
D. Stride là hàm kích hoạt; padding là trạng thái ẩn.  

**Đáp án:** C. **Giải thích:** Stride điều khiển khoảng dịch, padding điều khiển phần biên bổ sung. Hai khái niệm không phải trọng số hay các thành phần RNN.

### Câu 5

Đúng hay sai: Pooling thường tóm tắt các vùng nhỏ để giảm kích thước không gian của biểu diễn.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Pooling tóm tắt giá trị trong vùng, chẳng hạn lấy cực đại, và thường làm biểu diễn không gian nhỏ hơn.

### Câu 6

Giả sử một hệ thống đọc từng từ và cập nhật trạng thái sau mỗi từ. Thành phần kiến trúc nào khớp nhất với mô tả?

A. Bộ lọc CNN quét các điểm ảnh.  
B. Bottleneck của autoencoder.  
C. Fully connected layer không có trạng thái qua thời gian.  
D. RNN dùng trạng thái ẩn truyền thông tin giữa các bước.  

**Đáp án:** D. **Giải thích:** RNN cập nhật trạng thái theo bước chuỗi. CNN ảnh, bottleneck và tầng kết nối đầy đủ không mô tả cơ chế này.

### Câu 7

Đặc điểm nào gắn với LSTM?

A. Nó dùng cổng để điều tiết thông tin được giữ hoặc cập nhật.  
B. Nó loại bỏ hoàn toàn nhu cầu sắp thứ tự dữ liệu chuỗi.  
C. Nó chỉ gồm phép pooling trên ảnh.  
D. Nó chỉ học cách tái tạo đầu vào qua bottleneck.  

**Đáp án:** A. **Giải thích:** Cơ chế cổng là điểm đặc trưng của LSTM và hỗ trợ quản lý phụ thuộc theo thời gian. Các phương án khác mô tả sai hoặc thuộc kiến trúc khác.

### Câu 8

Vì sao Transformer cần positional encoding khi dùng self-attention?

A. Để thay mọi trọng số đã học bằng số không.  
B. Để cung cấp thông tin vị trí và thứ tự cho biểu diễn chuỗi.  
C. Để biến decoder thành một bộ lọc ảnh.  
D. Để đảm bảo mọi token có mức attention giống nhau.  

**Đáp án:** B. **Giải thích:** Positional encoding đưa thông tin vị trí vào biểu diễn. Nó không xóa trọng số, không đổi loại kiến trúc và không buộc attention đồng đều.

### Câu 9

Multi-head attention cho phép mô hình làm gì?

A. Chỉ xem token đầu tiên của chuỗi.  
B. Thay encoder và decoder bằng một bộ pooling duy nhất.  
C. Tính nhiều phép attention song song để nắm các kiểu quan hệ khác nhau.  
D. Bỏ qua hoàn toàn dữ liệu đầu vào sau khi khởi tạo.  

**Đáp án:** C. **Giải thích:** Nhiều đầu attention có thể học những quan hệ khác nhau giữa vị trí. Ba lựa chọn còn lại không phản ánh vai trò đó.

### Câu 10

Thành phần nào của autoencoder tạo biểu diễn gọn ở giữa encoder và decoder?

A. Bộ lọc phân loại.  
B. Trạng thái ẩn của RNN ở bước cuối.  
C. Positional encoding.  
D. Bottleneck.  

**Đáp án:** D. **Giải thích:** Bottleneck giới hạn dung lượng biểu diễn trung gian. Các thành phần khác thuộc hoặc có vai trò khác.

### Câu 11

Autoencoder có thể được dùng cho mục tiêu nào? (chọn nhiều)

A. Giảm chiều biểu diễn.  
B. Khử nhiễu bằng cách học tái tạo dữ liệu sạch.  
C. Phát hiện bất thường qua mức độ tái tạo kém.  
D. Bảo đảm gán nhãn đúng cho mọi mẫu mà không cần mục tiêu phân loại.  

**Đáp án:** A, B, C. **Giải thích:** Mã nén, tái tạo dữ liệu và sai số tái tạo có thể hỗ trợ ba mục tiêu đầu. Autoencoder không bảo đảm phân loại chính xác nếu không được thiết kế và huấn luyện cho mục tiêu đó.

### Câu 12

Giả sử nhóm có ít ảnh gán nhãn và muốn dùng ResNet50 làm nền trong Keras. Bước khởi đầu nào hợp lý?

A. Bỏ tiền xử lý vì trọng số đã học được mọi định dạng ảnh.  
B. Đóng băng phần nền, thêm đầu ra phù hợp và dùng tiền xử lý tương thích.  
C. Khởi tạo lại toàn bộ trọng số rồi gọi đó là transfer learning.  
D. Chỉ dùng decoder của autoencoder để tạo nhãn phân loại.  

**Đáp án:** B. **Giải thích:** Transfer learning tái sử dụng trọng số nền; đóng băng và huấn luyện đầu mới là điểm bắt đầu hợp lý. Tiền xử lý phải khớp mô hình. Khởi tạo lại trọng số bỏ mất lợi ích chuyển giao.

### Câu 13

Đúng hay sai: Fine-tune nghĩa là tiếp tục cập nhật một phần hoặc toàn bộ trọng số mô hình đã huấn luyện sẵn để thích nghi với nhiệm vụ mới.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Fine-tune cho phép cập nhật trọng số nền. Nếu toàn bộ nền vẫn đóng băng và chỉ huấn luyện đầu phân loại, đó là trích xuất đặc trưng.

### Câu 14

Nêu một điểm khác nhau giữa RNN/LSTM và Transformer khi xử lý chuỗi.

**Đáp án:** RNN/LSTM truyền trạng thái qua các bước theo thứ tự; Transformer dùng attention để kết hợp thông tin giữa các vị trí và dùng thông tin vị trí để giữ thứ tự chuỗi.

### Câu 15

Nêu hai điều cần kiểm tra khi dùng mô hình huấn luyện sẵn cho dữ liệu ảnh mới.

**Đáp án:** Kiểm tra tiền xử lý và kích thước/định dạng đầu vào phù hợp với mô hình nền. Đồng thời quyết định phần nào đóng băng và phần nào cần fine-tune dựa trên nhiệm vụ.

## 9. Tóm tắt kiến thức

- Mạng sâu tạo biểu diễn qua nhiều tầng; dữ liệu, tính toán và thuật toán cùng hỗ trợ sự phát triển của học sâu.
- CNN khai thác mẫu cục bộ trong ảnh qua tích chập, đồng thời dùng stride, padding và pooling để điều khiển biểu diễn.
- RNN mang trạng thái qua chuỗi; LSTM dùng cổng để quản lý thông tin và hỗ trợ phụ thuộc xa.
- Transformer phối hợp self-attention, nhiều đầu attention và thông tin vị trí; encoder và decoder đảm nhiệm các vai trò khác nhau.
- Autoencoder nén rồi tái tạo, có thể hỗ trợ giảm chiều, khử nhiễu và phát hiện bất thường.
- Transfer learning tận dụng mô hình nền như VGG16 hoặc ResNet50; tiền xử lý phải phù hợp, còn đóng băng và fine-tune là hai chiến lược khác nhau.

## 10. Bài học tiếp theo

Tiếp tục với [Dự án cuối: phân loại và chú thích ảnh](../05-du-an/01-du-an-cuoi-phan-loai-va-chu-thich-anh.md), nơi bạn vận dụng kiến thức về mô hình ảnh để xây dựng một quy trình dự án hoàn chỉnh.
