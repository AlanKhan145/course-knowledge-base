---
id: "dl5--18"
title: "Tổng kết chuỗi Deep Learning và lộ trình tiếp theo"
description: "Sau bài này bạn nối được kiến thức của năm khóa thành một bản đồ, chọn kiến trúc theo bài toán và lập được kế hoạch cho một dự án cá nhân."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "transformer", "model-selection", "project-planning", "learning-roadmap"]
objectives:
  - "Liệt kê được nội dung chính của năm khóa và mối liên hệ giữa chúng"
  - "So sánh và chọn được kiến trúc mạng phù hợp với dạng dữ liệu và yêu cầu của bài toán"
  - "Lập được kế hoạch dự án cá nhân gồm thước đo, tập dữ liệu, baseline và vòng phân tích lỗi"
  - "Phân biệt được fine-tuning, RAG và mô hình sinh để chọn chủ đề học tiếp"
prerequisites:
  - "Bài trước: Thực hành Hugging Face: nhận diện thực thể và hỏi đáp"
assessment: true
---

# Tổng kết chuỗi Deep Learning và lộ trình tiếp theo

> [!SUMMARY] Tóm tắt nhanh
> Bạn đã học nhiều kiến trúc và kỹ thuật, nhưng khi gặp bài toán mới thì câu hỏi là nên bắt đầu từ đâu. Bài này gom kiến thức thành một bản đồ, đưa ra cách chọn mô hình, cách lập dự án và hướng học tiếp.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Chuỗi Deep Learning gồm năm khóa, đi từ một nơ-ron đơn lẻ đến Transformer. Học từng phần thì dễ thấy rời rạc: chỗ này là dropout, chỗ kia là beam search, chỗ khác là self-attention. Bài này nằm gần cuối module Transformer, ngay trước phần ôn tập. Nhiệm vụ của nó là trả lời ba câu hỏi: các mảnh ghép nối với nhau ra sao, gặp bài toán thật thì chọn gì, và học gì tiếp.

## 2. Mục tiêu học tập

- [ ] Liệt kê được nội dung chính của năm khóa và mối liên hệ giữa chúng.
- [ ] So sánh và chọn được kiến trúc mạng phù hợp với dạng dữ liệu và yêu cầu của bài toán.
- [ ] Lập được kế hoạch dự án cá nhân gồm thước đo, tập dữ liệu, baseline và vòng phân tích lỗi.
- [ ] Phân biệt được fine-tuning, RAG và mô hình sinh để chọn chủ đề học tiếp.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Thực hành Hugging Face: nhận diện thực thể và hỏi đáp](./03-thuc-hanh-hugging-face-nhan-dien-thuc-the-va-hoi-dap.md).

Hai khái niệm cần nhớ:

- **Self-attention** (tự chú ý): mỗi vị trí trong chuỗi nhìn vào mọi vị trí khác để tạo biểu diễn theo ngữ cảnh.
- **Transfer learning** (học chuyển giao): lấy mô hình đã huấn luyện trên dữ liệu lớn rồi điều chỉnh cho bài toán của mình.

## 4. Thử đoán trước

1. Bạn có vài trăm ảnh sản phẩm đã gán nhãn. Bạn sẽ huấn luyện mạng từ đầu hay làm cách khác?
2. Mô hình đạt kết quả rất tốt trên tập huấn luyện nhưng kém trên tập dev. Đổi sang kiến trúc lớn hơn có phải bước đầu tiên nên làm không?
3. Một chatbot cần trả lời theo quy định nội bộ được sửa hằng tuần. Có nên huấn luyện lại mô hình mỗi tuần không?

## 5. Kiến thức cốt lõi

### 5.1. Năm khóa, năm câu hỏi

Cách nhớ dễ nhất là gắn mỗi khóa với một câu hỏi mà nó trả lời.

| Khóa | Câu hỏi trả lời | Ý chính cần giữ |
|---|---|---|
| Neural Networks and Deep Learning | Mạng nơ-ron học bằng cách nào | Lan truyền xuôi, hàm mất mát, lan truyền ngược, gradient descent, vector hóa |
| Improving Deep Neural Networks | Làm sao huấn luyện cho tốt | Regularization, chuẩn hóa đầu vào, khởi tạo trọng số, mini-batch, Adam, batch norm, chỉnh siêu tham số |
| Structuring Machine Learning Projects | Nên cải thiện cái gì trước | Thước đo đơn, tập train, dev, test, phân tích lỗi, lệch phân phối dữ liệu |
| Convolutional Neural Networks | Xử lý ảnh ra sao | Tích chập, chia sẻ tham số, ResNet, phát hiện vật thể, transfer learning |
| Sequence Models | Xử lý chuỗi ra sao | RNN, GRU, LSTM, word embeddings, seq2seq, attention, Transformer |

Hai khóa về huấn luyện và tổ chức dự án không gắn với loại dữ liệu nào. Chúng dùng được cho mọi mô hình, kể cả Transformer.

### 5.2. Bản đồ kiến thức

Mọi mô hình trong chuỗi khóa đều chạy cùng một vòng lặp: tính đầu ra, đo sai số, tính gradient, cập nhật tham số. Ở lớp thứ $l$ của mạng kết nối đầy đủ:

$$Z^{[l]} = W^{[l]} A^{[l-1]} + b^{[l]}, \quad A^{[l]} = g^{[l]}(Z^{[l]})$$

CNN, RNN và Transformer khác nhau chủ yếu ở cách kết nối và chia sẻ tham số.

```mermaid
flowchart TD
    A["Nền tảng: mạng nơ-ron và lan truyền ngược"] --> B["Kỹ thuật huấn luyện"]
    A --> C["Chiến lược dự án"]
    B --> D["Dữ liệu ảnh: CNN"]
    B --> E["Dữ liệu chuỗi: RNN, GRU, LSTM"]
    E --> F["Attention trong seq2seq"]
    F --> G["Transformer"]
    D --> H["Transfer learning"]
    G --> H
    C --> H
```

Mạch chuỗi có logic rõ. RNN đọc từng bước và khó giữ thông tin ở xa vì **vanishing gradient** (tiêu biến gradient). GRU và LSTM thêm cổng để giảm vấn đề đó, nhưng vẫn tính tuần tự. Attention cho bộ giải mã nhìn lại mọi vị trí của câu nguồn. Transformer đi thêm một bước: bỏ hẳn hồi quy, chỉ dùng attention cùng mạng truyền thẳng, nên tính được song song trên cả câu.

### 5.3. Chọn kiến trúc theo bài toán

Bắt đầu từ hình dạng của đầu vào và đầu ra, không bắt đầu từ tên mô hình đang được nhắc nhiều.

| Bài toán | Điểm khởi đầu hợp lý | Lý do |
|---|---|---|
| Dữ liệu bảng, các cột đặc trưng rời | Mô hình tuyến tính, cây quyết định tăng cường, hoặc mạng kết nối đầy đủ nhỏ | Không có cấu trúc không gian hay thứ tự để khai thác |
| Phân loại ảnh | CNN đã huấn luyện sẵn | Đặc trưng cạnh, họa tiết chuyển giao tốt |
| Phát hiện vật thể, phân vùng ảnh | Mô hình kiểu YOLO cho hộp bao, U-Net cho phân vùng | Đầu ra gắn với vị trí trong ảnh |
| Phân loại văn bản, nhận diện thực thể | Encoder đã huấn luyện sẵn như BERT, DistilBERT | Cần ngữ cảnh ở cả hai phía của từ |
| Sinh văn bản, hội thoại | Decoder kiểu GPT | Sinh từng token dựa trên phần đã có |
| Dịch, tóm tắt | Encoder-decoder như T5 | Đọc hết đầu vào rồi sinh chuỗi có độ dài khác |
| Chuỗi tín hiệu nhỏ, chạy trên thiết bị yếu, xử lý theo dòng | GRU hoặc LSTM nhỏ, CNN một chiều | Ít bộ nhớ, nhận dữ liệu đến đâu xử lý đến đó |

Đây là điểm khởi đầu, không phải luật. Vision Transformer cũng xử lý ảnh, và mô hình đơn giản đôi khi thắng mô hình lớn.

### 5.4. Kế hoạch dự án cá nhân

Một dự án nhỏ làm trọn vẹn dạy được nhiều hơn nhiều dự án dở dang. Đi theo sáu bước:

1. **Phát biểu bài toán** bằng một câu: đầu vào là gì, đầu ra là gì, ai dùng.
2. **Chọn thước đo** trước khi huấn luyện. Dùng một thước đo chính để so sánh, kèm ràng buộc như thời gian phản hồi.
3. **Chuẩn bị dữ liệu** và chia train, dev, test. Tập dev và test phải giống dữ liệu sẽ gặp khi dùng thật.
4. **Dựng baseline** (mốc so sánh): một cách làm đơn giản nhất chạy được từ đầu đến cuối.
5. **Lặp**: huấn luyện, xem bias và variance, đọc các mẫu sai, sửa đúng chỗ.
6. **Đóng gói và ghi lại**: viết mô tả dữ liệu, kết quả, giới hạn đã biết.

Baseline đầu tiên có thể không cần học sâu. Đoạn mã sau đo mốc "luôn đoán lớp đông nhất" trên một bộ nhãn giả định:

```python
from collections import Counter

train_labels = ["khen", "chê", "khen", "khen", "chê", "khen"]
dev_labels = ["khen", "chê", "chê", "khen", "khen"]

majority = Counter(train_labels).most_common(1)[0][0]
correct = sum(label == majority for label in dev_labels)

print("Lớp đoán:", majority)
print("Accuracy trên dev:", correct / len(dev_labels))
```

Mô hình nào không vượt được mốc này thì chưa học được điều gì có ích theo thước đo đó.

### 5.5. Ba hướng học tiếp

- **Fine-tuning** (tinh chỉnh): tiếp tục huấn luyện một mô hình có sẵn trên dữ liệu của bạn, tức là thay đổi trọng số.
- **RAG** (Retrieval-Augmented Generation, sinh văn bản có truy xuất): tìm các đoạn tài liệu liên quan đến câu hỏi, đưa vào ngữ cảnh, rồi để mô hình trả lời dựa trên đó. Trọng số không đổi.
- **Generative models** (mô hình sinh): học phân phối của dữ liệu để tạo mẫu mới. Ví dụ gồm mô hình ngôn ngữ tự hồi quy, VAE, GAN và diffusion.

## 6. Giải thích chi tiết

### 6.1. Vì sao Transformer không thay thế tất cả

Transformer tính song song được khi huấn luyện và khi mã hóa một câu đã có sẵn. Khi sinh văn bản, decoder vẫn phải tạo lần lượt từng token. Self-attention so sánh mọi cặp vị trí, nên chi phí cơ bản tăng theo bình phương độ dài chuỗi. Chuỗi dài gấp đôi thì số cặp điểm attention gấp khoảng bốn.

Transformer cũng ít có giả định sẵn về cấu trúc dữ liệu hơn CNN. CNN mặc định rằng các điểm ảnh gần nhau liên quan với nhau. Với dữ liệu ít và không có mô hình huấn luyện trước, giả định sẵn như vậy là lợi thế.

> [!WARNING] Cảnh báo
> Đừng chọn kiến trúc lớn nhất khi chưa có baseline. Nếu lỗi đến từ nhãn sai hoặc tập dev lệch với thực tế, mô hình lớn hơn chỉ làm bạn mất thêm thời gian.

### 6.2. Đọc bias và variance trước khi sửa

Gọi sai số mức con người (hoặc mức tốt nhất ước lượng được) là mốc. Khoảng cách từ mốc đến sai số train là **avoidable bias** (độ chệch tránh được). Khoảng cách từ sai số train đến sai số dev là **variance** (phương sai).

| Dấu hiệu | Hướng xử lý |
|---|---|
| Sai số train cao hơn mốc nhiều | Mô hình lớn hơn, huấn luyện lâu hơn, tối ưu tốt hơn, đổi kiến trúc |
| Sai số dev cao hơn train nhiều | Thêm dữ liệu, data augmentation, regularization, đơn giản hóa mô hình |
| Dev tốt nhưng dùng thật kém | Xem lại dữ liệu dev và test, thu thập mẫu giống thực tế |

Bảng này giả định train và dev cùng phân phối. Nếu khác phân phối, hãy tách thêm một tập **train-dev** lấy từ phân phối của train. Nhờ đó bạn phân biệt được lỗi do variance với lỗi do lệch dữ liệu.

### 6.3. Fine-tuning hay RAG

Hai kỹ thuật giải quyết hai thiếu hụt khác nhau.

| Tiêu chí | Fine-tuning | RAG |
|---|---|---|
| Thay đổi gì | Trọng số mô hình | Ngữ cảnh đưa vào mô hình |
| Hợp khi | Cần một kiểu hành vi, định dạng, hoặc tác vụ ổn định | Cần kiến thức riêng, hay thay đổi, cần chỉ ra đoạn đã dùng |
| Cập nhật kiến thức | Huấn luyện lại | Sửa kho tài liệu và chỉ mục |
| Rủi ro chính | Overfitting, quên bớt khả năng cũ | Truy xuất sai đoạn, câu trả lời không bám tài liệu |

Hai cách có thể dùng cùng nhau. Trước cả hai, hãy thử viết yêu cầu (prompt) rõ ràng kèm vài ví dụ, vì đây là cách rẻ nhất để biết mô hình có sẵn làm được đến đâu.

> [!NOTE] Giới hạn của RAG
> RAG không đảm bảo câu trả lời đúng. Cần đánh giá riêng hai khâu: đoạn được tìm có chứa thông tin cần thiết không, và câu trả lời có đúng với đoạn đó không.

### 6.4. Trách nhiệm khi làm dự án

Word embeddings có thể mang theo thiên lệch trong dữ liệu, và mô hình huấn luyện trước cũng vậy. Khi dự án ảnh hưởng đến con người, hãy đo lỗi theo từng nhóm người dùng, không chỉ đo trung bình. Kiểm tra giấy phép của dữ liệu và mô hình trước khi dùng. Không đưa dữ liệu cá nhân vào tập huấn luyện nếu chưa được phép.

> [!TIP] Mẹo
> Giữ một bảng ghi thí nghiệm: ngày, thay đổi, thước đo trên dev, nhận xét. Mỗi lần chỉ đổi một thứ thì mới biết thay đổi nào có tác dụng.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn tự động phân loại phản hồi tiếng Việt thành ba nhóm: giao hàng, chất lượng, thanh toán. Cửa hàng có vài nghìn phản hồi đã gán nhãn.

**Bước 1. Phát biểu bài toán.** Đầu vào là một đoạn văn, đầu ra là một trong ba nhãn. Đây là kiểu nhiều-vào-một. Lý do cần làm bước này: nó loại ngay các kiến trúc sinh chuỗi.

**Bước 2. Chọn thước đo.** Nhóm thanh toán ít mẫu nhất nhưng quan trọng. Chọn macro F1, tức trung bình F1 của ba nhóm. Lý do: accuracy có thể cao dù mô hình bỏ sót gần hết nhóm ít mẫu.

**Bước 3. Chia dữ liệu.** Lấy dev và test từ phản hồi gần đây, loại các bản trùng lặp giữa các tập. Lý do: dữ liệu gần đây giống thực tế sắp gặp, còn bản trùng làm điểm số đẹp giả.

**Bước 4. Dựng baseline.** Đếm từ rồi dùng logistic regression. Lý do: chạy nhanh và cho biết bài toán khó đến đâu.

**Bước 5. Thử mô hình huấn luyện trước.** Fine-tuning một encoder có hỗ trợ tiếng Việt. Lý do: vài nghìn mẫu là quá ít để huấn luyện Transformer từ đầu.

**Bước 6. Phân tích lỗi.** Giả sử ước lượng sai số mức con người là 5%, sai số train là 6% và sai số dev là 15%. Tính tay: avoidable bias là $6\% - 5\% = 1\%$, variance là $15\% - 6\% = 9\%$. Vậy nên tập trung giảm variance: thêm dữ liệu, tăng regularization, hoặc đóng băng bớt lớp của encoder.

**Bước 7. Đọc mẫu sai.** Giả sử đọc 100 mẫu sai và thấy 40 mẫu nói về cả giao hàng lẫn chất lượng. Vấn đề nằm ở cách định nghĩa nhãn. Cho phép nhiều nhãn hoặc viết lại quy tắc gán nhãn sẽ có ích hơn đổi mô hình.

## 8. Thực hành

**Đề bài.** Giả sử một thư viện trường muốn có trợ lý trả lời câu hỏi của sinh viên về nội quy mượn sách. Nội quy là một tập tài liệu vài chục trang, được sửa vài lần mỗi học kỳ. Câu trả lời phải chỉ ra được điều khoản đã dùng. Hãy viết kế hoạch dự án một trang.

- [ ] Phát biểu đầu vào, đầu ra và người dùng.
- [ ] Chọn hướng tiếp cận: fine-tuning, RAG, hay huấn luyện từ đầu, kèm lý do.
- [ ] Chọn ít nhất hai thước đo, tách riêng khâu tìm tài liệu và khâu trả lời.
- [ ] Mô tả cách tạo tập câu hỏi dev và test.
- [ ] Đề xuất một baseline đơn giản.
- [ ] Nêu cách xử lý khi tài liệu không có câu trả lời.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Bài toán.** Đầu vào là câu hỏi của sinh viên. Đầu ra là câu trả lời ngắn kèm số điều khoản.

**Hướng tiếp cận.** Chọn RAG. Nội quy thay đổi nhiều lần và cần dẫn điều khoản. Với RAG chỉ cần cập nhật kho tài liệu. Huấn luyện từ đầu không khả thi vì dữ liệu quá ít.

**Thước đo.** Khâu tìm: tỷ lệ câu hỏi mà điều khoản đúng nằm trong số ít đoạn được lấy ra. Khâu trả lời: tỷ lệ câu trả lời đúng và bám đúng điều khoản, chấm bởi người theo một bảng tiêu chí.

**Dữ liệu đánh giá.** Gom câu hỏi sinh viên thường hỏi, bỏ thông tin cá nhân, ghi đáp án và điều khoản đúng cho từng câu. Chia thành dev để chỉnh hệ thống và test để đánh giá cuối. Thêm cả câu hỏi mà nội quy không đề cập.

**Baseline.** Tìm theo từ khóa rồi hiển thị nguyên đoạn khớp nhất, chưa cần mô hình sinh.

**Không có câu trả lời.** Trợ lý nói rõ là chưa tìm thấy quy định và chuyển sinh viên đến thủ thư. Đo riêng tỷ lệ trợ lý bịa câu trả lời cho nhóm câu hỏi này.

</details>

## 9. Những lỗi thường gặp

- **Nhầm fine-tuning với RAG** — fine-tuning đổi trọng số; RAG giữ trọng số và đưa thêm tài liệu vào ngữ cảnh.
- **Nhầm tập dev với tập test** — dev dùng để so sánh và chỉnh mô hình; test chỉ dùng để đánh giá cuối. Chỉnh theo test thì điểm test không còn khách quan.
- **Nhầm bias cao với variance cao** — so sai số train với mốc để thấy bias; so sai số dev với sai số train để thấy variance.
- **Nhầm song song khi huấn luyện với song song khi sinh** — huấn luyện Transformer xử lý cả chuỗi đích nhờ mặt nạ; lúc sinh, token sau vẫn phải chờ token trước.

## 10. Giải thích bằng lời của bạn

Viết câu trả lời vào ghi chú cá nhân:

1. Nếu chỉ được giữ một ý từ mỗi khóa trong năm khóa, bạn giữ ý nào và vì sao?
2. Vì sao đi từ RNN đến Transformer là một chuỗi giải quyết vấn đề, chứ không chỉ là thay mô hình này bằng mô hình khác?
3. Với một bài toán bạn quan tâm, đầu vào, đầu ra, thước đo và baseline là gì?
4. Trong fine-tuning, RAG và mô hình sinh, bạn học cái nào trước, và dự án nhỏ nào giúp kiểm tra hiểu biết đó?

## 11. Câu hỏi ôn tập

### Câu 1

Giả sử một nhóm có vài trăm ảnh lá cây đã gán nhãn và muốn phân loại bệnh. Điểm khởi đầu nào hợp lý nhất?

A. Huấn luyện một CNN rất sâu từ trọng số ngẫu nhiên  
B. Tinh chỉnh một CNN đã huấn luyện trên tập ảnh lớn  
C. Trải ảnh thành vector rồi dùng mạng kết nối đầy đủ sâu  
D. Đọc ảnh theo từng hàng điểm ảnh bằng một mạng LSTM  

**Đáp án:** B. **Giải thích:** Với ít dữ liệu, transfer learning tận dụng được đặc trưng ảnh đã học sẵn nên B đúng. A dễ overfitting vì thiếu dữ liệu. C bỏ mất cấu trúc không gian và có rất nhiều tham số. D ép ảnh thành chuỗi một cách không cần thiết và cũng phải học từ đầu.

### Câu 2

Những nhận định nào đúng về RAG và fine-tuning? (chọn nhiều)

A. RAG đưa đoạn tài liệu tìm được vào ngữ cảnh của mô hình  
B. RAG bắt buộc cập nhật trọng số mỗi khi tài liệu được sửa  
C. Fine-tuning tiếp tục huấn luyện và làm thay đổi trọng số  
D. Fine-tuning đảm bảo mô hình không còn trả lời sai sự thật  

**Đáp án:** A, C. **Giải thích:** A mô tả đúng cơ chế của RAG, C mô tả đúng fine-tuning. B sai vì khi tài liệu đổi, RAG chỉ cần cập nhật kho và chỉ mục. D sai vì không kỹ thuật nào trong hai cách đảm bảo mô hình luôn đúng.

### Câu 3

Đúng hay sai: Vì Transformer tính toán song song, khi dịch một câu thực tế, decoder sinh tất cả token của câu dịch cùng một lúc trong một lượt, giống cách decoder sinh kiểu tự hồi quy không cần dùng các token đã sinh trước đó.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Decoder tự hồi quy sinh lần lượt từng token và dùng các token trước làm đầu vào cho bước sau. Tính song song áp dụng cho việc mã hóa câu nguồn và cho huấn luyện, khi chuỗi đích đã có sẵn và được che bằng mặt nạ.

### Câu 4

Giả sử một mô hình có sai số mức con người ước lượng là 2%, sai số train là 11% và sai số dev là 12%, train và dev cùng phân phối. Nên ưu tiên việc gì?

A. Tăng mạnh regularization để thu hẹp khoảng cách train và dev  
B. Thu thập thêm thật nhiều mẫu cho tập test trước khi làm tiếp  
C. Giảm kích thước mô hình để hạn chế việc học thuộc dữ liệu  
D. Giảm avoidable bias, chẳng hạn dùng mô hình đủ lớn hơn  

**Đáp án:** D. **Giải thích:** Avoidable bias là 9 điểm phần trăm, còn variance chỉ 1 điểm phần trăm, nên D đúng. A và C nhắm vào variance và có thể làm bias tăng. B không làm mô hình học tốt hơn.

### Câu 5

Bài toán nhận diện thực thể cần gán nhãn cho từng từ dựa trên ngữ cảnh cả trước và sau. Lựa chọn khởi đầu nào phù hợp nhất?

A. Một encoder huấn luyện sẵn kiểu BERT  
B. Một decoder một chiều chỉ nhìn các từ đứng trước  
C. Một CNN phân loại ảnh đã huấn luyện trên ảnh tự nhiên  
D. Một mô hình đếm từ cho ra một nhãn chung cho cả câu  

**Đáp án:** A. **Giải thích:** Encoder kiểu BERT tạo biểu diễn cho từng token dựa trên ngữ cảnh hai phía. B không thấy phần đứng sau từ đang xét. C được huấn luyện cho loại dữ liệu khác. D không cho nhãn ở mức từng từ.

### Câu 6

Trong một dự án mới, vì sao nên dựng baseline đơn giản trước khi thử mô hình lớn?

A. Vì baseline đơn giản luôn đạt kết quả cao hơn mô hình lớn  
B. Vì có baseline thì không cần chia riêng tập dev và tập test nữa  
C. Vì nó cho mốc so sánh và giúp lộ lỗi trong đường xử lý sớm  
D. Vì mô hình lớn không thể huấn luyện nếu chưa chạy baseline  

**Đáp án:** C. **Giải thích:** Baseline chạy được từ đầu đến cuối giúp phát hiện lỗi dữ liệu và thước đo, đồng thời cho biết mô hình phức tạp cải thiện được bao nhiêu. A không phải quy luật. B sai vì vẫn cần tập đánh giá. D sai vì không có ràng buộc kỹ thuật nào như vậy.

### Câu 7

Câu hỏi tự luận: Hãy giải thích vì sao Transformer khắc phục được hai hạn chế chính của RNN, và nêu một cái giá phải trả.

**Đáp án:** Self-attention nối trực tiếp mọi cặp vị trí nên dễ nắm quan hệ xa hơn, và không cần trạng thái tuần tự nên xử lý được cả câu song song khi mã hóa và huấn luyện. Đổi lại, chi phí attention cơ bản tăng theo bình phương độ dài chuỗi, và mô hình cần positional encoding để biết thứ tự từ.

### Câu 8

Giả sử một bộ phân loại được đánh giá trên 200 mẫu, trong đó 190 mẫu thuộc lớp bình thường và 10 mẫu thuộc lớp lỗi. Mô hình luôn đoán bình thường. Kết quả nào đúng?

A. Accuracy 95% và recall của lớp lỗi là 95%  
B. Accuracy 95% và recall của lớp lỗi là 0%  
C. Accuracy 5% và recall của lớp lỗi là 0%  
D. Accuracy 50% và recall của lớp lỗi là 50%  

**Đáp án:** B. **Giải thích:** Mô hình đúng 190 trên 200 mẫu nên accuracy là 95%. Nó không phát hiện được mẫu nào trong 10 mẫu lỗi nên recall là 0%. A nhầm recall với accuracy. C tính accuracy theo số mẫu lỗi. D giả định mô hình đoán cân bằng, không đúng với đề.

## 12. Tóm tắt kiến thức

- Năm khóa trả lời năm câu hỏi: mạng học thế nào, huấn luyện sao cho tốt, cải thiện gì trước, xử lý ảnh, xử lý chuỗi.
- Mạch chuỗi đi từ RNN qua GRU, LSTM và attention đến Transformer, mỗi bước gỡ một hạn chế.
- Chọn kiến trúc theo dạng đầu vào, đầu ra, lượng dữ liệu và ràng buộc triển khai.
- Dự án tốt bắt đầu bằng thước đo, tập đánh giá sát thực tế và một baseline, rồi lặp theo phân tích lỗi.
- Fine-tuning đổi trọng số, RAG bổ sung ngữ cảnh, mô hình sinh tạo dữ liệu mới.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 5: Mô hình chuỗi.
- Nên tự đọc thêm: sách "Deep Learning" của Goodfellow, Bengio và Courville; bài báo "Attention Is All You Need"; bài báo về BERT; bài báo "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"; khái niệm LoRA, VAE, GAN, diffusion model.

## 14. Bài học tiếp theo

Tiếp theo: [Ôn tập: Transformer](./05-on-tap-transformer.md). Nên làm phần này để củng cố self-attention và kiến trúc Transformer trước khi bước sang fine-tuning hay RAG.
