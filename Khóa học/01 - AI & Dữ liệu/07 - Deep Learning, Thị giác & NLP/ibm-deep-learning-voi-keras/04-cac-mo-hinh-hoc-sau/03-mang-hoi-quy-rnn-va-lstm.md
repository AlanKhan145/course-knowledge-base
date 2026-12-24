---
id: "ibm-keras--14"
title: "Mạng hồi quy (RNN) và LSTM"
description: "Giải thích cách RNN xử lý dữ liệu chuỗi, vì sao phụ thuộc xa khó học và LSTM giúp lưu thông tin hữu ích lâu hơn."
order: 3
duration: 28
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "rnn", "lstm"]
objectives:
  - "Giải thích dữ liệu chuỗi và vai trò của trạng thái ẩn trong RNN."
  - "Mô tả cách RNN xử lý chuỗi theo từng bước thời gian."
  - "Phân tích vấn đề phụ thuộc xa và so sánh RNN thường với LSTM."
  - "Vận dụng kiến thức để chọn mô hình cho một bài toán chuỗi đơn giản."
prerequisites:
  - "Mạng tích chập (CNN) với Keras"
assessment: true
---

# Mạng hồi quy (RNN) và LSTM

> [!SUMMARY] Tóm tắt nhanh
> RNN xử lý dữ liệu theo thứ tự và mang thông tin giữa các bước bằng trạng thái ẩn. LSTM bổ sung các cổng để duy trì hoặc loại bỏ thông tin, giúp xử lý quan hệ xa tốt hơn trong chuỗi.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ảnh thường được xử lý như một cấu trúc không gian, còn văn bản, âm thanh và chuỗi cảm biến có thứ tự thời gian. Với những dữ liệu này, ý nghĩa của một phần tử có thể phụ thuộc vào những gì xuất hiện trước đó. Mạng hồi quy (RNN) được thiết kế để đọc chuỗi tuần tự và truyền thông tin từ bước này sang bước kế tiếp. Bài này nối tiếp phần CNN bằng một kiểu mô hình phù hợp với dữ liệu có thứ tự, đồng thời giới thiệu LSTM để khắc phục một hạn chế quan trọng của RNN.

## 2. Mục tiêu học tập

- [ ] Giải thích dữ liệu chuỗi và vai trò của trạng thái ẩn trong RNN.
- [ ] Mô tả cách RNN xử lý chuỗi theo từng bước thời gian.
- [ ] Phân tích vấn đề phụ thuộc xa và so sánh RNN thường với LSTM.
- [ ] Vận dụng kiến thức để chọn mô hình cho một bài toán chuỗi đơn giản.

## 3. Kiến thức cần chuẩn bị

Đọc [Mạng tích chập (CNN) với Keras](./02-mang-tich-chap-cnn-voi-keras.md) để nhớ rằng CNN khai thác cấu trúc không gian và các mẫu cục bộ. Hai ý cần nhớ: mô hình nhận dữ liệu đầu vào, biến đổi qua các phép tính có tham số; và trong học có giám sát, tham số được điều chỉnh để dự đoán phù hợp với mục tiêu. Với RNN, điểm khác biệt là thứ tự các phần tử đầu vào mang ý nghĩa.

## 4. Thử đoán trước

1. Vì sao đảo thứ tự từ trong một câu có thể làm thay đổi ý nghĩa?
2. Nếu RNN chỉ nhìn một phần tử tại mỗi bước, nó làm sao sử dụng thông tin đã đọc?
3. Điều gì có thể xảy ra nếu thông tin cần thiết xuất hiện từ rất lâu trước bước dự đoán?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu chuỗi có thứ tự

**Sequence data** (dữ liệu chuỗi) là dữ liệu gồm các phần tử được sắp xếp theo thứ tự. Một câu là chuỗi từ hoặc token; bản ghi nhiệt độ theo thời gian là chuỗi số; âm thanh số hóa là chuỗi mẫu tín hiệu. Thứ tự không phải chi tiết trang trí: “chó đuổi mèo” và “mèo đuổi chó” chứa cùng từ nhưng quan hệ khác nhau.

Một chuỗi thường có độ dài thay đổi. Khi đưa vào mô hình theo lô, hệ thống có thể cần đệm các chuỗi ngắn cho cùng độ dài và đánh dấu phần đệm để mô hình không coi chúng là dữ liệu thật. Đây là vấn đề biểu diễn đầu vào; nó không làm mất đi yêu cầu giữ đúng thứ tự.

### 5.2. RNN đọc chuỗi từng bước

**Recurrent neural network** (mạng nơ-ron hồi quy, RNN) xử lý đầu vào $x_t$ ở bước thời gian $t$ cùng thông tin mang từ bước trước. Thông tin này được biểu diễn trong **hidden state** (trạng thái ẩn) $h_t$. Một dạng công thức đơn giản là:

$$h_t = \phi(W_x x_t + W_h h_{t-1} + b)$$

Ở đây $W_x$ và $W_h$ là các ma trận trọng số được dùng lặp lại ở mọi bước, $b$ là độ lệch và $\phi$ là hàm kích hoạt. Trạng thái mới gộp ảnh hưởng của đầu vào hiện tại và trạng thái trước. Mô hình có thể tạo dự đoán ở từng bước hoặc dùng trạng thái cuối để dự đoán cho cả chuỗi.

```mermaid
flowchart LR
A["Đầu vào x1"] --> B["RNN bước 1"]
B --> C["Trạng thái h1"]
C --> D["RNN bước 2"]
E["Đầu vào x2"] --> D
D --> F["Trạng thái h2"]
F --> G["RNN bước tiếp"]
```

Sơ đồ trải RNN theo thời gian để dễ quan sát. Trên thực tế, các bước dùng chung một bộ trọng số; trạng thái ẩn là đường truyền thông tin giữa các bước, không phải một mô hình hoàn toàn mới ở mỗi thời điểm.

### 5.3. Phụ thuộc gần và phụ thuộc xa

**Temporal dependency** (phụ thuộc theo thời gian) là quan hệ giữa các phần tử ở những vị trí khác nhau. Phụ thuộc gần xảy ra khi dự đoán chịu ảnh hưởng của phần tử vừa xuất hiện. Phụ thuộc xa xảy ra khi một phần tử cần thiết nằm cách dự đoán nhiều bước.

Giả sử một đoạn văn mở đầu bằng “Lan không thích cà phê” rồi sau đó có câu hỏi về sở thích đồ uống của Lan. Mô hình cần giữ được thông tin phủ định, dù giữa hai ý có thể có nhiều từ. Trong RNN thường, trạng thái ẩn phải liên tục tổng hợp thông tin; chi tiết cũ có thể bị làm mờ hoặc khó truyền tới cuối chuỗi.

### 5.4. Vì sao RNN khó học quan hệ xa

Khi huấn luyện RNN qua nhiều bước, **backpropagation through time** (lan truyền ngược qua thời gian) truyền tín hiệu lỗi ngược qua chuỗi. Tương tự mạng sâu, phép nhân lặp lại có thể làm gradient nhỏ dần hoặc lớn dần. Khi gradient nhỏ, các bước xa nhận tín hiệu học yếu; mô hình khó điều chỉnh để nhớ một sự kiện cũ. Đây là một dạng của vấn đề tiêu biến gradient, đã gặp trong nền tảng học sâu.

Không phải mọi RNN đều thất bại với mọi chuỗi dài. Hạn chế rõ nhất khi nhiệm vụ thực sự cần thông tin xa và cách biểu diễn trạng thái không giữ được nó. LSTM giảm khó khăn bằng đường cập nhật bộ nhớ có điều khiển, nhưng không bảo đảm giải quyết mọi vấn đề về dữ liệu, huấn luyện hay kiến trúc.

### 5.5. LSTM và các cổng bộ nhớ

**Long short-term memory** (bộ nhớ dài-ngắn hạn, LSTM) là một biến thể RNN có trạng thái tế bào $c_t$ bên cạnh trạng thái ẩn $h_t$. Các cổng học được quyết định thông tin nào nên quên, thông tin nào nên ghi và phần nào được đưa ra ngoài.

- **Forget gate** (cổng quên) điều chỉnh phần thông tin cũ được giữ lại.
- **Input gate** (cổng đầu vào) điều chỉnh thông tin mới được ghi vào bộ nhớ.
- **Output gate** (cổng đầu ra) điều chỉnh phần bộ nhớ dùng để tạo trạng thái ẩn hiện tại.

Trực giác của các cổng giống một cuốn sổ có chọn lọc: không chép nguyên mọi thứ, mà giữ manh mối có ích, cập nhật khi có dữ kiện mới và chỉ đưa ra phần phù hợp với bước hiện tại. Các cổng thường dùng giá trị trong khoảng từ 0 đến 1 để điều tiết mức đóng góp. Vì các quyết định được học từ dữ liệu, LSTM không có sẵn hiểu biết ngôn ngữ hay ngữ cảnh.

| Đặc điểm | RNN thường | LSTM |
|---|---|---|
| Thông tin trạng thái | Chủ yếu qua trạng thái ẩn | Có trạng thái ẩn và trạng thái tế bào |
| Cách cập nhật | Gộp đầu vào hiện tại với trạng thái trước | Dùng cổng quên, đầu vào và đầu ra |
| Quan hệ xa | Có thể khó duy trì khi chuỗi dài | Có cơ chế giữ thông tin có chọn lọc tốt hơn |
| Độ phức tạp | Cấu trúc đơn giản hơn | Nhiều phép tính và tham số hơn |

### 5.6. Ứng dụng chuỗi

RNN và LSTM có thể dùng cho phân loại cảm xúc văn bản, gán nhãn từng từ, dự đoán giá trị tiếp theo trong chuỗi cảm biến, hoặc nhận dạng thành phần trong tín hiệu âm thanh. Cách dùng phụ thuộc vào vị trí cần dự đoán: một nhãn cho toàn chuỗi, một nhãn cho từng bước, hay giá trị tương lai.

Đây là các mô hình tuần tự, nên các bước thường phụ thuộc nhau khi tính toán. Với một số ứng dụng hiện đại, Transformer và attention là lựa chọn quan trọng khác để mô hình hóa quan hệ giữa các vị trí. Phần tiếp theo sẽ đi sâu vào hướng đó.

## 6. Giải thích chi tiết

RNN có thể hình dung như người đọc một câu từ trái sang phải, sau mỗi từ cập nhật ghi nhớ. Nếu đầu vào tại thời điểm $t$ là vector biểu diễn từ hiện tại, trạng thái $h_t$ chứa một bản tóm tắt có điều kiện của những gì mô hình đã đọc đến lúc ấy. “Tóm tắt” ở đây là phép biến đổi số học đã học, không phải bản tóm tắt bằng ngôn ngữ tự nhiên.

Khi trạng thái truyền qua nhiều bước, thông tin cũ phải đi qua nhiều lần biến đổi. Nếu tín hiệu gradient bị nhân với các giá trị nhỏ liên tiếp, ảnh hưởng của những bước đầu giảm mạnh. LSTM tạo một tuyến bộ nhớ riêng và cổng giúp điều tiết cập nhật. Cơ chế này hỗ trợ duy trì thông tin, nhưng không có nghĩa mọi chi tiết đều được nhớ nguyên vẹn.

> [!TIP] Theo dõi thứ tự
> Khi chọn mô hình, hãy hỏi: nếu hoán đổi vị trí hai phần tử đầu vào, ý nghĩa hoặc mục tiêu có đổi không? Nếu có, cấu trúc chuỗi có thể cần được mô hình hóa.

> [!WARNING] RNN không phải ký ức vô hạn
> Trạng thái ẩn có kích thước hữu hạn. RNN và LSTM đều phải nén lịch sử vào trạng thái, nên thông tin không liên quan hoặc quá khó học vẫn có thể mất.

> [!NOTE] Đầu ra tùy nhiệm vụ
> Phân loại cả câu thường dùng biểu diễn ở cuối chuỗi hoặc một cách gộp trạng thái. Gán nhãn từng bước cần đầu ra tương ứng ở nhiều vị trí. Không nên mặc định mọi bài toán chuỗi chỉ có một đầu ra.

LSTM phù hợp khi cần cơ chế tuần tự và việc giữ một số manh mối qua nhiều bước là quan trọng. Tuy nhiên, chuỗi rất dài, dữ liệu ít, nhiễu lớn hoặc mục tiêu không thực sự phụ thuộc thứ tự có thể khiến việc dùng LSTM không đem lại lợi ích tương xứng. Mô hình phải được chọn theo cấu trúc nhiệm vụ và dữ liệu, không chỉ theo tên kiến trúc.

## 7. Ví dụ minh họa

Giả sử một hệ thống nhận câu “Bộ phim không hề nhàm chán” và cần phân loại cảm xúc cả câu.

1. **Biểu diễn chuỗi:** câu được tách thành các token theo thứ tự. Mỗi token được chuyển thành một vector đầu vào $x_t$.
2. **Đọc tuần tự:** RNN đọc lần lượt “Bộ”, “phim”, “không”, “hề”, “nhàm”, “chán”. Sau mỗi token, nó cập nhật trạng thái ẩn.
3. **Giữ manh mối:** từ “nhàm chán” gợi sắc thái tiêu cực nếu đứng riêng, nhưng “không hề” đảo chiều ý. Mô hình cần kết hợp những phần cách nhau trong chuỗi.
4. **Tạo dự đoán:** trạng thái cuối có thể được đưa qua một lớp phân loại để dự đoán nhãn cho toàn câu. LSTM có thể học cách giữ tín hiệu phủ định hữu ích qua các bước, nhưng kết quả còn phụ thuộc dữ liệu và cách huấn luyện.

Ví dụ cho thấy vì sao xử lý từng từ độc lập sẽ thiếu ngữ cảnh: ý nghĩa của từ sau có thể phụ thuộc vào từ trước, và ngược lại, cụm từ trước có thể làm thay đổi cách hiểu phần sau.

## 8. Thực hành

**Đề bài:** Một cảm biến gửi chuỗi trạng thái “bình thường”, “bình thường”, “rung”, “bình thường”. Hệ thống cần dự đoán ở mỗi bước trạng thái hiện tại có báo hiệu bất thường hay không. Hãy mô tả cách RNN xử lý đầu vào, trạng thái ẩn truyền thông tin ra sao, và vì sao nhiệm vụ này khác phân loại cả chuỗi thành một nhãn.

- [ ] Nêu rõ thứ tự các trạng thái được giữ nguyên.
- [ ] Giải thích trạng thái ẩn sau mỗi bước.
- [ ] Xác định đầu ra cần có ở từng bước.
- [ ] Nêu một giới hạn nếu dấu hiệu bất thường xuất hiện từ rất xa trước đó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>
<p>RNN nhận từng trạng thái cảm biến theo đúng thứ tự và cập nhật trạng thái ẩn từ đầu vào hiện tại cùng trạng thái ẩn trước. Vì cần dự đoán cho mỗi bước, mô hình tạo đầu ra ở từng vị trí thay vì chỉ dùng trạng thái cuối cho một nhãn chung. Nếu quan hệ cần thiết trải qua nhiều bước, RNN thường có thể khó duy trì tín hiệu do thông tin bị làm mờ và gradient tiêu biến; LSTM có cơ chế cổng để điều tiết việc lưu thông tin.</p>
</details>

## 9. Những lỗi thường gặp

- **Nhầm RNN với mạng có vòng lặp thời gian vô hạn** — RNN được tính trên chuỗi có các bước cụ thể; trạng thái truyền từ bước trước sang bước sau.
- **Nhầm trạng thái ẩn với bản sao đầy đủ của lịch sử** — trạng thái là biểu diễn hữu hạn được cập nhật, nên thông tin có thể bị lược bỏ.
- **Nhầm LSTM với giải pháp nhớ hoàn hảo** — cổng giúp kiểm soát thông tin, nhưng không bảo đảm nhớ mọi quan hệ xa.
- **Nhầm mọi bài toán chuỗi với phân loại toàn chuỗi** — có bài cần một nhãn chung, có bài cần nhãn hoặc dự đoán ở từng bước.

## 10. Giải thích bằng lời của bạn

1. Vì sao thứ tự là đặc điểm quan trọng của dữ liệu chuỗi?
2. Trạng thái ẩn làm nhiệm vụ gì khi RNN đọc lần lượt các phần tử?
3. Phụ thuộc xa gây khó khăn gì cho RNN thường?
4. Hãy giải thích vai trò của các cổng LSTM bằng một phép so sánh đời thường.

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào khiến một bài toán phù hợp để xem xét mô hình chuỗi?

A. Thứ tự các phần tử có thể ảnh hưởng đến ý nghĩa hoặc dự đoán  
B. Mọi đầu vào đều là ảnh màu có cùng kích thước  
C. Dữ liệu luôn được chia thành đúng hai lớp  
D. Mỗi mẫu chỉ chứa một giá trị không liên quan lịch sử  

**Đáp án:** A. **Giải thích:** thứ tự có ý nghĩa là dấu hiệu cốt lõi của dữ liệu chuỗi; các lựa chọn còn lại không mô tả phụ thuộc theo thứ tự.

### Câu 2

Trạng thái ẩn $h_t$ trong RNN thường được cập nhật dựa trên yếu tố nào?

A. Chỉ nhãn cuối cùng của toàn bộ tập dữ liệu  
B. Đầu vào hiện tại và trạng thái ẩn ở bước trước  
C. Chỉ đầu vào đầu tiên, bỏ qua các bước sau  
D. Trọng số mới độc lập được tạo ở mỗi bước  

**Đáp án:** B. **Giải thích:** trạng thái ẩn kết hợp đầu vào hiện tại với trạng thái trước; RNN thường dùng chung trọng số qua các bước.

### Câu 3

Điều gì giải thích một phần vì sao RNN thường khó học phụ thuộc xa?

A. Mô hình không thể nhận đầu vào dạng số  
B. Mỗi bước bắt buộc có một bộ trọng số hoàn toàn riêng  
C. Gradient truyền qua nhiều bước có thể tiêu biến hoặc bùng nổ  
D. Trạng thái ẩn chỉ tồn tại trước bước đầu tiên  

**Đáp án:** C. **Giải thích:** lan truyền ngược qua nhiều bước có thể làm gradient rất nhỏ hoặc lớn, gây khó khăn khi học quan hệ xa.

### Câu 4

LSTM dùng các cổng quên, đầu vào và đầu ra để làm gì? (chọn nhiều)

A. Chọn phần thông tin cũ cần duy trì hoặc giảm bớt  
B. Điều tiết thông tin mới được ghi vào trạng thái tế bào  
C. Bảo đảm mô hình luôn dự đoán đúng với mọi chuỗi dài  
D. Điều tiết phần trạng thái được đưa ra làm biểu diễn hiện tại  

**Đáp án:** A, B, D. **Giải thích:** các cổng lần lượt hỗ trợ điều tiết thông tin cũ, thông tin mới và phần đầu ra; LSTM không bảo đảm dự đoán đúng.

### Câu 5

Đúng hay sai: trạng thái ẩn của RNN là bản sao không mất mát của toàn bộ lịch sử đầu vào.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** trạng thái ẩn là biểu diễn hữu hạn được cập nhật qua các bước, không phải bản sao đầy đủ của lịch sử.

### Câu 6

Một hệ thống cần gán nhãn bất thường cho từng thời điểm trong chuỗi cảm biến. Dạng đầu ra nào phù hợp nhất?

A. Chỉ một nhãn cho toàn bộ chuỗi, bất kể yêu cầu theo bước  
B. Một nhãn ở mỗi bước thời gian tương ứng với đầu vào  
C. Một nhãn chỉ tại bước đầu tiên  
D. Không cần đầu ra vì trạng thái ẩn đã là nhãn  

**Đáp án:** B. **Giải thích:** nhiệm vụ yêu cầu đánh giá từng thời điểm nên cần đầu ra theo từng bước; trạng thái ẩn là biểu diễn chứ không tự động là nhãn.

### Câu 7

Vì sao LSTM có thể hữu ích hơn RNN thường khi nhiệm vụ phụ thuộc vào thông tin xuất hiện từ lâu trước đó?

**Đáp án:** LSTM có trạng thái tế bào và các cổng để điều tiết việc giữ, cập nhật và đưa thông tin ra. Cơ chế này có thể giúp duy trì manh mối qua nhiều bước tốt hơn, dù không bảo đảm nhớ hoàn hảo.

## 12. Tóm tắt kiến thức

- Dữ liệu chuỗi có thứ tự; đổi thứ tự có thể đổi ý nghĩa hoặc mục tiêu dự đoán.
- RNN xử lý tuần tự và dùng trạng thái ẩn để truyền thông tin giữa các bước.
- Phụ thuộc xa khó học một phần do gradient có thể tiêu biến hoặc bùng nổ khi lan truyền qua nhiều bước.
- LSTM có trạng thái tế bào và các cổng giúp điều tiết việc quên, ghi và xuất thông tin.
- Đầu ra của mô hình có thể ở cấp toàn chuỗi hoặc từng bước, tùy nhiệm vụ.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Recurrent Neural Networks
- Long Short-Term Memory
- Backpropagation Through Time

## 14. Bài học tiếp theo

Tiếp tục với [Transformer và cơ chế attention](./04-transformer-va-co-che-attention.md) để tìm hiểu một cách khác nhằm mô hình hóa quan hệ giữa các vị trí trong chuỗi.
