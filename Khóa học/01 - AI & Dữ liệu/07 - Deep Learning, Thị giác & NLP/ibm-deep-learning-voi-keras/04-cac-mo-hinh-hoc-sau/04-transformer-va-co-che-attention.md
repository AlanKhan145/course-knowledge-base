---
id: "ibm-keras--15"
title: "Transformer và cơ chế attention"
description: "Giải thích attention, cấu trúc Transformer và cách dựng một khối nhỏ bằng Keras để xử lý chuỗi."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "transformer", "attention"]
objectives:
  - "Giải thích cách self-attention tạo quan hệ giữa các vị trí trong chuỗi."
  - "So sánh multi-head attention, positional encoding, encoder và decoder."
  - "Nêu lý do Transformer có thể xử lý chuỗi song song hơn RNN và giới hạn của cách này."
  - "Vận dụng lớp MultiHeadAttention để dựng một khối Transformer nhỏ với Keras."
prerequisites:
  - "Mạng hồi quy (RNN) và LSTM"
assessment: true
---

# Transformer và cơ chế attention

> [!SUMMARY] Tóm tắt nhanh
> Transformer dùng attention để các vị trí trong chuỗi trao đổi thông tin trực tiếp, thay vì phải truyền trạng thái lần lượt qua từng bước như RNN. Bài này giải thích thành phần chính và cách ráp một khối nhỏ bằng Keras.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

RNN và LSTM xử lý chuỗi theo thứ tự, nên thông tin ở hai vị trí xa nhau phải đi qua nhiều bước trung gian. Transformer đưa ra một cách khác: mỗi vị trí có thể chú ý trực tiếp đến những vị trí liên quan trong cùng chuỗi. Cơ chế này gọi là attention, còn kiến trúc thường dùng nó làm trung tâm là Transformer. Sau bài về RNN và LSTM, ta sẽ thấy rõ cách mô hình chuỗi thay đổi, trước khi chuyển sang Autoencoder.

## 2. Mục tiêu học tập

- [ ] Giải thích cách self-attention tạo quan hệ giữa các vị trí trong chuỗi.
- [ ] So sánh multi-head attention, positional encoding, encoder và decoder.
- [ ] Nêu lý do Transformer có thể xử lý chuỗi song song hơn RNN và giới hạn của cách này.
- [ ] Vận dụng lớp MultiHeadAttention để dựng một khối Transformer nhỏ với Keras.

## 3. Kiến thức cần chuẩn bị

Đọc [Mạng hồi quy (RNN) và LSTM](./03-mang-hoi-quy-rnn-va-lstm.md) để nhớ rằng RNN cập nhật trạng thái theo từng bước thời gian, còn LSTM có các cổng giúp giữ hoặc quên thông tin. Hai ý cần nhớ thêm: đầu vào thường được biểu diễn thành các vector số; và mô hình học bằng cách điều chỉnh trọng số để tạo biểu diễn hữu ích cho nhiệm vụ.

## 4. Thử đoán trước

1. Nếu một từ ở đầu câu cần liên hệ với từ cuối câu, RNN và attention khác nhau thế nào?
2. Nếu bỏ thông tin vị trí, mô hình có biết thứ tự từ không?
3. Vì sao một mô hình có thể cần nhiều đầu attention thay vì một đầu duy nhất?

## 5. Kiến thức cốt lõi

### 5.1. Attention nhìn vào đâu?

**Attention** (cơ chế chú ý) là cách mô hình gán mức độ quan trọng cho các thông tin đầu vào khi tạo biểu diễn mới. Với câu “Con mèo đuổi quả bóng vì nó lăn”, để hiểu “nó” có thể cần nhìn tới “quả bóng” và động từ “lăn”. Attention cho phép biểu diễn của một vị trí kết hợp thông tin từ nhiều vị trí khác, thay vì chỉ dựa vào trạng thái ngay trước đó.

Trong **self-attention** (chú ý nội tại), truy vấn, khóa và giá trị đều được tạo từ cùng một chuỗi đầu vào. Mỗi vector đầu vào được chiếu qua các phép biến đổi có trọng số thành **query** (truy vấn), **key** (khóa) và **value** (giá trị). Truy vấn của vị trí hiện tại được so khớp với khóa ở mọi vị trí; điểm so khớp quyết định mức thông tin lấy từ value tương ứng.

Công thức scaled dot-product attention là:

$$\mathrm{Attention}(Q,K,V)=\mathrm{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$

$QK^T$ tạo điểm tương đồng giữa truy vấn và khóa. Chia cho căn bậc hai của số chiều khóa $d_k$ giúp độ lớn điểm số ổn định hơn khi số chiều tăng. Softmax đổi điểm thành trọng số; phép nhân với $V$ lấy trung bình có trọng số của thông tin. Trọng số lớn có nghĩa vị trí đó đóng góp nhiều hơn trong đầu ra tại vị trí đang xét.

### 5.2. Nhiều đầu và thông tin vị trí

**Multi-head attention** (attention nhiều đầu) chạy nhiều phép attention song song. Mỗi đầu học phép chiếu riêng, do đó có thể biểu diễn những kiểu quan hệ khác nhau; đầu ra các đầu được ghép lại rồi biến đổi. Không có bảo đảm mỗi đầu sẽ học đúng một vai trò dễ gọi tên, nhưng nhiều đầu tạo thêm khả năng biểu diễn.

Self-attention tự thân không biết thứ tự: nếu hoán đổi các vector đầu vào, quan hệ dựa trên nội dung cũng hoán đổi tương ứng. Vì vậy Transformer cần **positional encoding** (mã hóa vị trí), tức thông tin về vị trí được kết hợp với biểu diễn token. Cách gắn vị trí có thể là cố định hoặc học được. Mục tiêu là giúp mô hình phân biệt “mèo đuổi chó” với “chó đuổi mèo”, dù hai câu có tập từ tương tự.

### 5.3. Encoder, decoder và luồng dữ liệu

**Encoder** (bộ mã hóa) nhận chuỗi đầu vào và tạo biểu diễn ngữ cảnh. Mỗi lớp thường có self-attention và mạng truyền thẳng theo từng vị trí, cùng kết nối tắt và chuẩn hóa. **Decoder** (bộ giải mã) tạo chuỗi đầu ra từng bước hoặc theo cơ chế phù hợp nhiệm vụ. Trong kiến trúc encoder-decoder, decoder có thể dùng self-attention nhân quả để không nhìn token tương lai, rồi dùng attention chéo tới đầu ra encoder.

```mermaid
flowchart TD
A["Token đầu vào"] --> B["Thêm thông tin vị trí"]
B --> C["Encoder: self-attention"]
C --> D["Biểu diễn ngữ cảnh"]
D --> E["Decoder: attention và dự đoán"]
E --> F["Token đầu ra"]
```

Có mô hình chỉ dùng encoder, có mô hình chỉ dùng decoder, và có mô hình dùng cả hai. Đây là các lựa chọn kiến trúc; không phải mọi Transformer đều gồm đủ cả encoder lẫn decoder.

### 5.4. Vì sao Transformer thay thế RNN trong nhiều nhiệm vụ?

RNN cần tính trạng thái bước sau từ trạng thái bước trước, nên việc xử lý chuỗi theo thời gian khó song song hóa. Transformer tính attention trên nhiều vị trí cùng lúc trong một lớp, nên huấn luyện thường tận dụng tính toán song song tốt hơn. Attention cũng tạo đường liên hệ trực tiếp giữa vị trí xa, giúp mô hình học phụ thuộc dài mà không phải chuyển thông tin qua chuỗi trạng thái dài.

Đổi lại, attention đầy đủ thường so sánh mọi cặp vị trí, nên bộ nhớ và phép tính tăng nhanh theo độ dài chuỗi. RNN có thể phù hợp khi dữ liệu đến tuần tự hoặc tài nguyên hạn chế. Transformer cũng không tự hiểu ngữ nghĩa; chất lượng phụ thuộc dữ liệu, mục tiêu huấn luyện và thiết kế.

## 6. Giải thích chi tiết

Hãy hình dung mỗi token như một người trong cuộc họp. Query là câu hỏi người đó đang cần trả lời; key mô tả thông tin mà từng người khác có; value là nội dung họ đóng góp. Mỗi token so query của mình với keys, rồi tổng hợp các values theo trọng số. Đây chỉ là phép so khớp số học được học, không phải mô hình có ý thức hay thật sự “đọc hiểu” như con người.

Trong một lớp multi-head, mỗi đầu nhìn chuỗi qua phép chiếu riêng. Sau đó các đầu được ghép, trộn qua phép biến đổi và chuyển tiếp tới phần tiếp theo. Các lớp thường có kết nối tắt để giữ đường truyền của biểu diễn cũ, và chuẩn hóa để hỗ trợ tối ưu. Một khối nhỏ dưới đây minh họa attention cùng hai thành phần đó; nó chưa phải toàn bộ kiến trúc cho một ứng dụng.

> [!TIP] Mẹo
> Khi lần theo một lớp, hãy hỏi ba điều: vector nào tạo query, các vị trí nào được phép nhìn, và đầu ra attention được cộng hoặc ghép với biểu diễn nào.

> [!WARNING] Cảnh báo
> Nếu dùng attention nhân quả để dự đoán token kế tiếp, phải chặn vị trí tương lai bằng mask. Nếu không, mô hình có thể nhìn đáp án trong lúc huấn luyện và kết quả đánh giá sẽ gây hiểu lầm.

`MultiHeadAttention` trong Keras nhận tensor truy vấn và value/key. Khi gọi cùng tensor làm cả query lẫn value, đây là self-attention. Mã dưới đây giả định tensor đầu vào đã có biểu diễn token kèm thông tin vị trí, với kích thước cuối là `d_model`.

```python
import keras
from keras import layers

inputs = keras.Input(shape=(None, 64))
attention = layers.MultiHeadAttention(
    num_heads=4,
    key_dim=16,
)(inputs, inputs)

x = layers.Add()([inputs, attention])
x = layers.LayerNormalization()(x)
ffn = layers.Dense(128, activation="relu")(x)
ffn = layers.Dense(64)(ffn)
outputs = layers.LayerNormalization()(layers.Add()([x, ffn]))

block = keras.Model(inputs, outputs)
```

Ở đây có bốn đầu và mỗi đầu dùng `key_dim=16`; các số này là lựa chọn cấu hình minh họa, không phải quy tắc bắt buộc hay kết quả thực nghiệm. Hai phép cộng là kết nối tắt. Mạng Dense tạo biến đổi theo từng vị trí. Đoạn mã không có embedding, positional encoding, mask, đầu ra dự đoán hay vòng huấn luyện; muốn chạy cho tác vụ cụ thể cần bổ sung các phần phù hợp.

> [!NOTE] Kích thước đầu ra
> Số chiều cuối của attention thường được điều chỉnh theo kích thước query đầu vào nếu không chỉ định `output_shape`. Vì vậy phép cộng tắt trong ví dụ cần hai nhánh có kích thước tương thích. API có thể khác theo phiên bản Keras đang dùng.

## 7. Ví dụ minh họa

Giả sử một mô hình nhận câu “Lan đặt sách lên bàn vì nó nặng”. Ta muốn biểu diễn từ “nó” sao cho có thông tin hữu ích về đối tượng được nhắc tới.

1. Token hóa câu và đổi mỗi token thành vector; thêm thông tin vị trí để “sách” và “bàn” không bị xem là không có thứ tự.
2. Từ vector của “nó”, lớp tạo query. Từ các vector còn lại, lớp tạo keys và values.
3. Query được so với keys của các từ. Nếu khóa của “sách” phù hợp hơn trong ngữ cảnh, trọng số của value “sách” sẽ cao hơn; mô hình cũng có thể học nhìn những từ khác.
4. Tổng có trọng số tạo biểu diễn mới cho “nó”. Nhiều đầu có thể cùng đóng góp qua các phép chiếu riêng.
5. Encoder lặp lại quá trình qua nhiều lớp. Một decoder hoặc bộ phân loại sau đó có thể dùng biểu diễn này cho nhiệm vụ đầu ra.

Đây là giải thích trực giác, không khẳng định trọng số attention luôn trùng với cách con người xác định đại từ. Mô hình học mẫu từ dữ liệu, còn diễn giải trọng số cần thận trọng.

## 8. Thực hành

Dựng trên giấy một khối Transformer cho chuỗi gồm các token biểu diễn bởi vector 64 chiều. Chưa cần chạy huấn luyện.

- [ ] Ghi đầu vào của self-attention và giải thích vì sao query, key, value cùng xuất phát từ chuỗi đó.
- [ ] Nêu vai trò của thông tin vị trí.
- [ ] Chọn số đầu attention và chiều khóa minh họa; nêu rằng đây là cấu hình lựa chọn.
- [ ] Vẽ nhánh attention, kết nối tắt, chuẩn hóa và mạng Dense theo từng vị trí.
- [ ] Ghi một giới hạn nếu chuỗi dài lên.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một thiết kế minh họa dùng tensor đầu vào có kích thước cuối 64, bốn đầu với `key_dim=16`, self-attention trên tensor đó, rồi cộng tắt và chuẩn hóa. Thêm mạng Dense theo từng vị trí, cộng tắt lần nữa và chuẩn hóa. Thông tin vị trí giúp phân biệt thứ tự token; với chuỗi dài, attention đầy đủ cần so sánh nhiều cặp vị trí nên tốn bộ nhớ và phép tính.

</details>

## 9. Những lỗi thường gặp

- **Nhầm attention với trọng số đầu ra** — attention là phép tạo biểu diễn bằng cách tổng hợp thông tin; nó có thể nằm trong mạng lớn hơn.
- **Nhầm self-attention với attention chéo** — self-attention lấy query, key, value từ cùng chuỗi; attention chéo lấy query từ một chuỗi và key/value từ chuỗi khác.
- **Nhầm attention tự biết thứ tự** — self-attention cần thông tin vị trí để biểu diễn thứ tự chuỗi.
- **Nhầm Transformer luôn nhanh hơn RNN** — Transformer thuận lợi cho song song hóa nhưng chi phí attention đầy đủ tăng mạnh theo độ dài chuỗi.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích self-attention bằng ví dụ một từ cần dựa vào từ khác trong câu.
2. Query, key và value có vai trò khác nhau ra sao?
3. Vì sao Transformer cần mã hóa vị trí?
4. Khi nào cách xử lý tuần tự của RNN có thể vẫn hữu ích?

## 11. Câu hỏi ôn tập

### Câu 1

Self-attention tạo query, key và value từ đâu?

A. Từ cùng một chuỗi đầu vào, qua các phép chiếu học được.  
B. Query từ nhãn, key từ dự đoán và value từ hàm mất mát.  
C. Query từ vị trí cuối, còn key và value luôn từ dữ liệu khác.  
D. Cả ba được gán cố định và không cập nhật khi huấn luyện.  

**Đáp án:** A. **Giải thích:** Self-attention dùng cùng chuỗi làm nguồn cho ba phép chiếu; ba vector đảm nhiệm vai trò khác nhau.

### Câu 2

Trong công thức attention, softmax có vai trò chính nào?

A. Xóa các vector value có chiều lớn.  
B. Biến điểm so khớp thành trọng số để tổng hợp value.  
C. Mã hóa thứ tự token bằng số nguyên.  
D. Thay phép nhân ma trận bằng một vòng lặp RNN.  

**Đáp án:** B. **Giải thích:** Softmax chuẩn hóa điểm so khớp thành trọng số attention; positional encoding đảm nhiệm thông tin vị trí.

### Câu 3

Vì sao Transformer cần thông tin vị trí khi dùng self-attention?

A. Để thay mọi vector đầu vào bằng một vector giống nhau.  
B. Để khóa mọi vị trí sau token đang xét trong mọi tác vụ.  
C. Vì phép self-attention dựa trên nội dung không tự biểu diễn thứ tự chuỗi.  
D. Vì query chỉ có thể lấy từ token đầu tiên.  

**Đáp án:** C. **Giải thích:** Mã hóa vị trí giúp mô hình phân biệt thứ tự; mask nhân quả chỉ cần trong một số tác vụ như dự đoán token kế tiếp.

### Câu 4

Multi-head attention cho phép mô hình làm gì? (chọn nhiều)

A. Bỏ hẳn nhu cầu biểu diễn token đầu vào.  
B. Tự đảm bảo mỗi đầu tương ứng với một quy tắc ngữ pháp rõ ràng.  
C. Học nhiều phép chiếu attention song song rồi kết hợp đầu ra.  
D. Tạo thêm khả năng biểu diễn các quan hệ khác nhau trong chuỗi.  

**Đáp án:** C, D. **Giải thích:** Các đầu có phép chiếu riêng và đầu ra được kết hợp; không có bảo đảm mỗi đầu học một ý nghĩa dễ diễn giải.

### Câu 5

Đúng hay sai: Mọi Transformer đều bắt buộc có cả encoder lẫn decoder.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Có kiến trúc chỉ dùng encoder, chỉ dùng decoder hoặc kết hợp cả hai.

### Câu 6

Điểm khác biệt về xử lý chuỗi giữa Transformer và RNN là gì?

A. Transformer luôn đọc token cuối trước rồi mới quay lại token đầu.  
B. RNN tính mọi trạng thái cùng lúc, còn Transformer chỉ chạy từng bước.  
C. Cả hai bắt buộc dùng cùng một công thức attention và mask.  
D. Transformer có thể tính attention trên nhiều vị trí song song, còn RNN phụ thuộc trạng thái bước trước.  

**Đáp án:** D. **Giải thích:** Phụ thuộc tuần tự của RNN hạn chế song song hóa theo thời gian; Transformer xử lý các vị trí cùng lúc trong lớp attention, dù vẫn có giới hạn tài nguyên.

### Câu 7

Trong một khối Keras có self-attention và kết nối tắt, vì sao cần kiểm tra kích thước hai nhánh trước khi cộng?

**Đáp án:** Hai tensor phải có kích thước tương thích để phép cộng theo phần tử thực hiện được. Nếu số chiều khác nhau, cần cấu hình hoặc chiếu một nhánh để khớp kích thước.

## 12. Tóm tắt kiến thức

- Self-attention so query với key để tạo trọng số, rồi tổng hợp value.
- Multi-head attention kết hợp nhiều phép attention có phép chiếu riêng.
- Positional encoding bổ sung thứ tự mà self-attention không tự có.
- Encoder tạo biểu diễn ngữ cảnh; decoder có thể tạo đầu ra và dùng mask nhân quả.
- Transformer dễ song song hóa hơn RNN trong nhiều thiết lập, nhưng attention đầy đủ tốn tài nguyên khi chuỗi dài.
- `MultiHeadAttention` trong Keras là một thành phần; khối hoàn chỉnh còn cần các phần phù hợp tác vụ.

## 13. Tài liệu tham khảo

- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Attention Is All You Need
- Keras MultiHeadAttention
- Scaled dot-product attention

## 14. Bài học tiếp theo

Tiếp tục với [Autoencoder](./05-autoencoder.md) để tìm hiểu cách mô hình nén biểu diễn đầu vào rồi tái tạo lại.
