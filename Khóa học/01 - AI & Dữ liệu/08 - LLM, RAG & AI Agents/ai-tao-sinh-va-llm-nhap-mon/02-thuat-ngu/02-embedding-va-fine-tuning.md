---
id: "genai--06"
title: "Embedding và fine-tuning"
description: "Sau bài này bạn giải thích được embedding giúp LLM xử lý ngữ nghĩa ra sao và chọn được kiểu fine-tuning phù hợp cho một nhiệm vụ cụ thể."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "embedding", "fine-tuning", "token"]
objectives:
  - "Giải thích được embedding là gì và vì sao máy tính cần nó để xử lý văn bản"
  - "Mô tả được các bước từ câu chữ đến token, embedding và từ được sinh tiếp theo"
  - "So sánh được self-supervised fine-tuning, supervised fine-tuning và reinforcement learning"
  - "Vận dụng được độ tương đồng cosine và tiêu chí chọn kiểu fine-tuning vào tình huống nhỏ"
prerequisites:
  - "Bài trước: Mô hình ngôn ngữ lớn và kỹ năng viết prompt"
assessment: true
---

# Embedding và fine-tuning

> [!SUMMARY] Tóm tắt nhanh
> Máy tính chỉ tính toán trên con số, nên văn bản phải được đổi thành các dãy số mang thông tin về nghĩa, gọi là embedding. Khi một mô hình có sẵn chưa làm tốt việc của bạn, fine-tuning là cách huấn luyện thêm để nó chuyên hơn.

## 1. Tổng quan

Bạn gõ một câu tiếng Việt và mô hình ngôn ngữ lớn trả lời trôi chảy. Bên trong, mô hình không đọc chữ như con người mà chỉ làm phép tính trên các con số. Bài này trả lời hai câu hỏi: chữ biến thành số như thế nào, và làm sao chỉnh một mô hình đa năng cho hợp một việc cụ thể. Đây là hai thuật ngữ bạn sẽ gặp lại khi học về Transformer và khi xây ứng dụng hỏi đáp tài liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích được embedding là gì và vì sao máy tính cần nó để xử lý văn bản.
- [ ] Mô tả được các bước từ câu chữ đến token, embedding và từ được sinh tiếp theo.
- [ ] So sánh được self-supervised fine-tuning, supervised fine-tuning và reinforcement learning.
- [ ] Vận dụng được độ tương đồng cosine và tiêu chí chọn kiểu fine-tuning vào tình huống nhỏ.

## 3. Kiến thức cần chuẩn bị

Bạn nên học bài [Mô hình ngôn ngữ lớn và kỹ năng viết prompt](./01-mo-hinh-ngon-ngu-lon-va-ky-nang-viet-prompt.md) trước. Hai ý cần nhớ:

- **Mô hình ngôn ngữ lớn** (LLM) sinh văn bản bằng cách dự đoán dần phần tiếp theo, dựa trên những gì đã có.
- **Prompt** là phần đầu vào bạn đưa cho mô hình. Viết prompt tốt thay đổi cách mô hình trả lời, nhưng không thay đổi bản thân mô hình.

## 4. Thử đoán trước

1. Máy tính làm cách nào để biết "chó" gần nghĩa với "mèo" hơn là với "xe tải"?
2. Từ "kem" trong "kem ngon" và trong "kem đã tan chảy" có nên được biểu diễn giống hệt nhau không?
3. Muốn một mô hình trả lời đúng giọng điệu của công ty bạn, có cần huấn luyện một mô hình mới từ đầu không?

## 5. Kiến thức cốt lõi

### 5.1. Embedding là gì

**Embedding** (biểu diễn nhúng) là một dạng đại diện bằng số của văn bản. Mỗi đơn vị văn bản được gán một **vector**, tức một dãy số có thứ tự. Nhờ đổi từ ngữ thành con số, máy tính xử lý thông tin dễ dàng hơn.

LLM không thực sự "hiểu" văn bản theo cách con người hiểu. Nó không nhận trực tiếp nghĩa hay ngữ cảnh mà chỉ nhận con số. Vì vậy, muốn mô hình xử lý được nghĩa thì nghĩa phải được mã hóa vào chính các con số đó. Đây là vai trò của embedding: chuyển ngữ nghĩa thành số, giảm mơ hồ và giúp nhận diện ngữ cảnh tốt hơn.

Ý tưởng trực giác: hãy coi mỗi vector là tọa độ của một điểm trên bản đồ. Những từ hay xuất hiện trong hoàn cảnh giống nhau sẽ nằm gần nhau. "Chó" và "mèo" ở gần nhau, còn "xe tải" ở khá xa. Bản đồ thật không chỉ có hai chiều mà thường có hàng trăm đến hàng nghìn chiều, và từng chiều hiếm khi mang một ý nghĩa dễ gọi tên.

### 5.2. Đo độ gần nhau của hai vector

Cách phổ biến là **cosine similarity** (độ tương đồng cosine), đo xem hai vector có chỉ về cùng một hướng hay không:

$$\cos(a,b)=\frac{a\cdot b}{\lVert a\rVert\,\lVert b\rVert}$$

Trong đó $a\cdot b$ là tổng các tích từng cặp phần tử, còn $\lVert a\rVert$ là độ dài của vector. Kết quả càng gần 1 thì hai hướng càng giống nhau.

Ví dụ minh họa: giả sử ta tự đặt ba vector hai chiều (không lấy từ mô hình thật) là chó = (4, 3), mèo = (3, 4), xe tải = (4, -3). Cả ba đều có độ dài 5. Tính tay:

| Cặp từ | Tích vô hướng | Cosine | Nhận xét |
|---|---|---|---|
| chó và mèo | $4\cdot3+3\cdot4=24$ | $24/25=0{,}96$ | rất gần |
| chó và xe tải | $4\cdot4+3\cdot(-3)=7$ | $7/25=0{,}28$ | xa hơn nhiều |

Đoạn mã sau làm lại phép tính đó:

```python
import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    return dot / (norm_a * norm_b)

cho = [4, 3]
meo = [3, 4]
xe_tai = [4, -3]

print(cosine(cho, meo))
print(cosine(cho, xe_tai))
```

### 5.3. Từ câu chữ đến embedding

Quá trình gồm hai bước chính.

**Bước 1: chia văn bản thành token.** **Token** là đơn vị nhỏ mà mô hình xử lý: có thể là một từ, một phần của từ hoặc một dấu câu. Ví dụ minh họa: câu "Tôi ăn kem" có thể được tách thành "Tôi", "ăn", "kem". Câu tiếng Anh cùng nghĩa "I eat ice cream" có thể được tách thành "I", "eat", "ice", "cream". Cách tách thật tùy vào bộ tách token của từng mô hình, và một từ tiếng Việt có thể bị chia thành nhiều mảnh.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng "Tôi ăn kem" trở thành các token "I, eat, ice, cream". Thực ra tách token không dịch ngôn ngữ. Token của câu tiếng Việt được cắt từ chính câu tiếng Việt đó.

**Bước 2: dùng mạng nơ-ron, thường là transformer, để tạo embedding.** Mỗi token được tra ra một vector ban đầu. Các tầng của mạng sau đó điều chỉnh vector theo những token xung quanh. Mạng đã được huấn luyện trên lượng văn bản rất lớn (theo tài liệu khóa học là hàng triệu từ và token), nhờ vậy embedding phản ánh khá tốt cách ngôn ngữ được dùng.

### 5.4. Ngữ cảnh và mối quan hệ giữa các từ

Embedding tốt không chỉ đại diện cho nghĩa của từ mà còn cho ngữ cảnh và quan hệ giữa các từ. So sánh hai cụm "kem ngon" và "kem đã tan chảy". Cả hai đều có từ "kem", nhưng một cụm khen hương vị, cụm kia tả trạng thái của que kem. Trong transformer, vector của "kem" sau khi qua các tầng sẽ khác nhau ở hai cụm. Loại biểu diễn này gọi là **contextual embedding** (embedding theo ngữ cảnh).

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói hai cụm trên đều "có từ ngon". Từ chung của hai cụm là "kem". Điểm cần thấy là cùng một từ "kem" mang sắc thái khác nhau tùy ngữ cảnh.

### 5.5. LLM dùng embedding để viết văn bản

LLM viết từng token một, theo vòng lặp sau:

```mermaid
flowchart LR
    A["Văn bản hiện có"] --> B["Tách thành token"]
    B --> C["Embedding của từng token"]
    C --> D["Transformer trộn ngữ cảnh"]
    D --> E["Chấm điểm mọi token trong từ vựng"]
    E --> F["Chọn token tiếp theo"]
    F --> A
```

Sau khi trộn ngữ cảnh, mô hình có một vector tóm lại tình huống hiện tại. Nó so vector này với đại diện của các token trong từ vựng, đổi điểm số thành xác suất rồi chọn một token. Token vừa chọn được nối vào văn bản và vòng lặp chạy tiếp.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học mô tả mô hình "tìm các embedding gần nhất với thông tin hiện tại". Đó là cách nói rút gọn. Token được chọn từ phân bố xác suất do cả mạng tính ra, không phải chỉ tìm từ có embedding gần nhất với từ đang xét.

### 5.6. Fine-tuning là gì

**Fine-tuning** (tinh chỉnh) là quá trình điều chỉnh một mô hình đã được huấn luyện trước, thường là **foundation model** (mô hình nền tảng), để nó làm một nhiệm vụ cụ thể hơn. Lợi ích chính là đạt kết quả tốt hơn trên một miền dữ liệu tập trung, chẳng hạn hồ sơ bảo hành của một hãng hay văn phong của một tòa soạn.

Có ba cách tiếp cận cần biết:

| Cách | Dữ liệu cung cấp | Mô hình học bằng cách | Hợp khi |
|---|---|---|---|
| **Self-supervised fine-tuning** (tự giám sát) | Khối lượng lớn văn bản thuộc miền của bạn, không cần gắn nhãn tay | Dự đoán phần bị che hoặc phần tiếp theo | Cần mô hình quen thuật ngữ và cách viết của miền |
| **Supervised fine-tuning** (có giám sát) | Cặp đầu vào và đầu ra mong muốn, gắn nhãn chi tiết | Tạo đầu ra khớp với đáp án mẫu | Nhiệm vụ rõ ràng, có ví dụ đúng |
| **Reinforcement learning** (học tăng cường) | Phản hồi chấm điểm cho đầu ra | Tăng khả năng sinh đầu ra điểm cao, giảm đầu ra điểm thấp | Khó viết đáp án mẫu nhưng đánh giá được hay dở |

## 6. Giải thích chi tiết

### Vì sao không dùng luôn mã số cho từng từ?

Giả sử ta đánh số "chó" là 1, "xe tải" là 2, "mèo" là 3. Các số này chỉ là nhãn: 1 gần 2 hơn 3 không có nghĩa là chó giống xe tải. Vector nhiều chiều được học từ dữ liệu cho phép khoảng cách và hướng mang thông tin. Đó là lý do embedding còn được dùng để tìm kiếm theo nghĩa: câu hỏi "làm sao lấy lại mật khẩu" có thể tìm ra tài liệu "hướng dẫn đặt lại thông tin đăng nhập" dù hai câu dùng từ khác nhau.

> [!WARNING] Cảnh báo
> Hai vector gần nhau nghĩa là hai đoạn văn liên quan theo cách mô hình đã học, không có nghĩa chúng đúng hay đồng ý với nhau. "Tôi thích kem" và "Tôi không thích kem" có thể vẫn nằm khá gần vì cùng chủ đề. Hãy thử trên dữ liệu thật trước khi tin vào một ngưỡng tương đồng.

### Mô hình học được embedding từ đâu?

Embedding không do người viết tay. Trong quá trình huấn luyện, mô hình liên tục đoán token, so với token thật rồi chỉnh các tham số, gồm cả các vector embedding. Lặp lại trên lượng văn bản khổng lồ, mô hình dần nắm được nghĩa, ngữ cảnh và quan hệ giữa các từ, từ đó sinh văn bản hợp lý. Hợp lý không đồng nghĩa với đúng sự thật, nên thông tin quan trọng vẫn cần được kiểm tra.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói mô hình học từ "hàng triệu tỷ embeddings". Nói chính xác hơn, mô hình học từ một lượng token văn bản rất lớn. Embedding là thứ được học ra và tính ra trong quá trình đó, không phải kho dữ liệu đầu vào.

### Fine-tuning không phải là gì?

- **Không phải tạo mô hình từ đầu.** Bạn bắt đầu từ mô hình đã biết ngôn ngữ và chỉ chỉnh tiếp.
- **Không phải không cần dữ liệu.** Vẫn cần dữ liệu phù hợp. Dữ liệu sai hoặc lệch sẽ được mô hình học theo.
- **Không có một công thức chung.** Mỗi nhiệm vụ, tập dữ liệu và trường hợp sử dụng đều khác nhau.

### Vì sao phải lặp lại nhiều vòng?

Lần fine-tuning đầu hiếm khi là lần cuối. Bạn huấn luyện, đánh giá trên các ví dụ mô hình chưa thấy, xem lỗi rơi vào đâu rồi điều chỉnh: bổ sung hoặc làm sạch dữ liệu, đổi cách huấn luyện, đôi khi đổi cả cấu hình mô hình.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học nói fine-tuning yêu cầu "lặp lại và thay đổi kiến trúc". Lặp lại là đúng, nhưng thay đổi kiến trúc không bắt buộc. Phần lớn trường hợp giữ nguyên kiến trúc và chỉ cập nhật trọng số. Một số kỹ thuật gắn thêm thành phần nhỏ, chẳng hạn bộ chuyển đổi (adapter) như LoRA.

### Khi nào nên fine-tuning?

Hãy thử viết prompt rõ ràng kèm vài ví dụ trước, vì cách này rẻ và sửa nhanh. Fine-tuning đáng cân nhắc khi mô hình vẫn không giữ được định dạng, giọng điệu hoặc cách phân loại bạn cần, và bạn có đủ ví dụ chất lượng. Nếu vấn đề là mô hình thiếu thông tin hay thay đổi, như bảng giá hay quy định nội bộ, thì đưa tài liệu liên quan vào prompt thường hợp hơn là huấn luyện lại.

> [!TIP] Mẹo
> Trước khi fine-tuning, hãy để riêng một bộ câu kiểm tra và ghi lại kết quả của mô hình gốc trên bộ đó. Không có mốc so sánh thì bạn không biết việc tinh chỉnh giúp hay làm hại.

## 7. Ví dụ minh họa

**Tình huống.** Giả sử một cửa hàng đồ gia dụng nhận nhiều tin nhắn của khách và muốn tự động xếp mỗi tin vào một trong ba nhóm: bảo hành, giao hàng, đổi trả. Mô hình có sẵn hay nhầm giữa bảo hành và đổi trả vì cửa hàng có quy ước riêng.

**Bước 1: thử prompt trước.** Viết định nghĩa ba nhóm và kèm vài ví dụ trong prompt. Lý do: nếu cách này đủ tốt thì không cần tốn công huấn luyện.

**Bước 2: lập bộ kiểm tra.** Lấy một phần tin nhắn thật, đã bỏ thông tin cá nhân, gắn đúng nhóm và không dùng để huấn luyện. Lý do: cần đo trên dữ liệu mô hình chưa thấy.

**Bước 3: chọn kiểu fine-tuning.** Nhiệm vụ có đầu vào và đáp án đúng rõ ràng, nên chọn supervised fine-tuning. Mỗi ví dụ là một cặp:

```json
{"input": "Nồi cơm mua tuần trước bị chập điện, shop sửa giúp mình", "output": "bảo hành"}
{"input": "Mình nhận nhầm màu, muốn lấy cái màu trắng", "output": "đổi trả"}
{"input": "Đơn của mình sao chưa thấy tới", "output": "giao hàng"}
```

**Bước 4: huấn luyện rồi so với mốc ban đầu.** Chạy mô hình đã tinh chỉnh trên đúng bộ kiểm tra ở bước 2. Lý do: cùng một thước đo thì mới so sánh công bằng.

**Bước 5: đọc lỗi và lặp lại.** Nếu tin nhắn "hàng giao tới bị vỡ" hay bị xếp sai, hãy thống nhất quy ước cho trường hợp này, bổ sung ví dụ rồi huấn luyện lại. Lý do: nhiều lỗi đến từ nhãn không nhất quán chứ không phải từ mô hình.

## 8. Thực hành

**Đề bài.**

Phần A. Một hệ thống tìm tài liệu biểu diễn câu hỏi bằng vector $q=(1,2,2)$. Tài liệu X có vector $x=(2,2,1)$, tài liệu Y có vector $y=(2,-2,1)$. Đây là số tự đặt để luyện tập. Hãy tính cosine similarity của câu hỏi với từng tài liệu và chọn tài liệu nên trả về.

Phần B. Chọn kiểu fine-tuning cho mỗi trường hợp và nêu lý do:

1. Có rất nhiều văn bản kỹ thuật chưa gắn nhãn, muốn mô hình quen thuật ngữ trong ngành.
2. Có các cặp câu hỏi và câu trả lời chuẩn do nhân viên soạn.
3. Không soạn sẵn được đáp án mẫu, nhưng người dùng chấm được câu trả lời nào tốt hơn.

- [ ] Tính độ dài của ba vector.
- [ ] Tính hai tích vô hướng và hai giá trị cosine.
- [ ] Chọn tài liệu có cosine cao hơn.
- [ ] Ghép mỗi trường hợp ở phần B với một kiểu fine-tuning kèm một câu lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Phần A.** Cả ba vector đều có độ dài $\sqrt{9}=3$.

- Với X: $q\cdot x = 2+4+2 = 8$, cosine là $8/9 \approx 0{,}89$.
- Với Y: $q\cdot y = 2-4+2 = 0$, cosine là $0$.

Nên trả về tài liệu X vì hướng của nó gần với câu hỏi hơn nhiều.

**Phần B.**

1. Self-supervised fine-tuning: dữ liệu nhiều, chưa có nhãn, mô hình học bằng cách đoán phần bị che hoặc phần tiếp theo.
2. Supervised fine-tuning: đã có sẵn đầu vào và đầu ra mong muốn.
3. Reinforcement learning: tín hiệu học là điểm đánh giá, không phải đáp án mẫu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm token với từ** — token là đơn vị do bộ tách của mô hình quy định, có thể chỉ là một mảnh của từ.
- **Nhầm embedding với mã số định danh** — mã số chỉ để gọi tên token, còn embedding là vector được học, trong đó độ gần nhau phản ánh sự liên quan.
- **Nhầm fine-tuning với viết prompt** — prompt chỉ đổi đầu vào của một lần dùng, fine-tuning cập nhật tham số của mô hình.
- **Nhầm supervised với self-supervised** — supervised cần người chuẩn bị đầu ra đúng cho từng đầu vào, self-supervised lấy đáp án ngay từ chính văn bản.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vài câu cho mỗi gợi ý vào ghi chú cá nhân:

1. Giải thích embedding cho một người bạn không học công nghệ, dùng hình ảnh bản đồ.
2. Kể lại hành trình của câu "Tôi ăn kem" từ lúc gõ vào đến lúc mô hình sinh ra token tiếp theo.
3. Nêu một công việc của bạn mà fine-tuning có thể giúp, và dữ liệu bạn cần có.
4. Nói rõ ba điều fine-tuning không phải, mỗi điều kèm một hiểu lầm cụ thể.

## 11. Câu hỏi ôn tập

### Câu 1

Trong xử lý ngôn ngữ bằng máy, embedding là gì?

A. Một danh sách từ đồng nghĩa do con người soạn sẵn cho từng từ  
B. Một dạng biểu diễn văn bản bằng các vector số  
C. Một bản dịch của văn bản sang tiếng Anh trước khi đưa vào mô hình  
D. Một mã số thứ tự cho biết từ xuất hiện ở vị trí nào trong từ điển  

**Đáp án:** B. **Giải thích:** Embedding đổi văn bản thành vector số để máy tính xử lý được nghĩa và quan hệ. A sai vì embedding được học từ dữ liệu, không phải danh sách soạn tay. C sai vì đây không phải phép dịch. D sai vì mã số thứ tự không mang thông tin về nghĩa.

### Câu 2

Vì sao vector của từ "kem" sau khi qua transformer có thể khác nhau trong "kem ngon" và "kem đã tan chảy"?

A. Vì mô hình gán ngẫu nhiên một vector mới mỗi lần gặp lại cùng một từ  
B. Vì bộ tách token luôn cắt từ "kem" theo hai cách khác nhau ở hai câu  
C. Vì biểu diễn của một token được điều chỉnh theo các token xung quanh  
D. Vì câu dài hơn thì mọi từ trong câu đều được coi là quan trọng hơn  

**Đáp án:** C. **Giải thích:** Các tầng của transformer trộn thông tin ngữ cảnh vào vector của từng token. A sai vì sự khác biệt đến từ ngữ cảnh chứ không ngẫu nhiên. B sai vì sự khác biệt ở đây không đến từ cách tách token: từ "kem" viết giống nhau ở cả hai câu. D sai vì độ dài câu không quyết định tầm quan trọng của từng từ.

### Câu 3

Những phát biểu nào đúng về fine-tuning? (chọn nhiều)

A. Nó bắt đầu từ một mô hình đã được huấn luyện trước  
B. Nó vẫn cần dữ liệu phù hợp với nhiệm vụ muốn cải thiện  
C. Nó xây một mô hình hoàn toàn mới từ các tham số ngẫu nhiên  
D. Nó thường phải lặp lại nhiều vòng đánh giá và điều chỉnh  

**Đáp án:** A, B, D. **Giải thích:** Fine-tuning chỉnh tiếp một mô hình có sẵn, cần dữ liệu và thường phải thử nhiều vòng. C sai vì xây từ tham số ngẫu nhiên là huấn luyện từ đầu, không phải tinh chỉnh.

### Câu 4

Đúng hay sai: Mọi lần fine-tuning một mô hình ngôn ngữ đều bắt buộc phải thay đổi kiến trúc của mô hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Nhiều trường hợp giữ nguyên kiến trúc và chỉ cập nhật trọng số. Một số kỹ thuật có gắn thêm thành phần nhỏ, nhưng đó không phải yêu cầu bắt buộc.

### Câu 5

Cho hai vector $a=(3,4)$ và $b=(4,3)$. Cosine similarity của chúng bằng bao nhiêu?

A. 0,96  
B. 0,24  
C. 1,00  
D. 0,48  

**Đáp án:** A. **Giải thích:** Tích vô hướng là $12+12=24$, độ dài mỗi vector là 5, nên cosine là $24/25=0{,}96$. Các giá trị còn lại đến từ việc chia sai hoặc coi hai vector trùng hướng.

### Câu 6

Giả sử một công ty du lịch cho nhân viên chấm điểm cao các câu tư vấn tốt, điểm thấp các câu kém, rồi dùng điểm đó để mô hình điều chỉnh. Đây là cách tiếp cận nào?

A. Self-supervised fine-tuning, vì mô hình tự đoán phần văn bản bị che  
B. Supervised fine-tuning, vì mỗi câu hỏi đều đi kèm đáp án mẫu viết sẵn  
C. Viết prompt, vì chỉ có phần đầu vào của mô hình được thay đổi  
D. Reinforcement learning, vì mô hình học từ điểm phản hồi  

**Đáp án:** D. **Giải thích:** Tín hiệu học ở đây là điểm cho đầu ra mô hình tạo ra. A sai vì không có việc đoán phần bị che. B sai vì không có đáp án mẫu soạn sẵn. C sai vì tham số mô hình được điều chỉnh.

### Câu 7

Khi sinh văn bản, một LLM chọn token tiếp theo như thế nào?

A. Chép lại câu gần giống nhất được lưu nguyên văn trong dữ liệu huấn luyện  
B. Tính xác suất cho các token dựa trên ngữ cảnh rồi chọn một token  
C. Lấy token đứng liền sau từ cuối cùng theo thứ tự trong bảng từ vựng  
D. Viết toàn bộ câu trả lời trong một lần, sau đó mới tách thành token  

**Đáp án:** B. **Giải thích:** Mô hình xử lý ngữ cảnh, chấm điểm các token trong từ vựng, đổi thành xác suất, chọn một token rồi lặp lại. A sai vì mô hình không hoạt động như kho tra câu. C sai vì thứ tự trong bảng từ vựng không quyết định nội dung. D sai vì văn bản được sinh từng token một.

### Câu 8

Vì sao máy tính cần embedding để xử lý văn bản? Trả lời ngắn gọn.

**Đáp án:** Máy tính chỉ tính toán trên con số, nên văn bản phải được chuyển thành số. Embedding làm việc đó sao cho các vector còn mang thông tin về nghĩa, ngữ cảnh và quan hệ giữa các từ, giúp mô hình so sánh và dự đoán tốt hơn.

## 12. Tóm tắt kiến thức

- Embedding là biểu diễn bằng vector số của văn bản; LLM làm việc trên số chứ không trực tiếp trên nghĩa.
- Văn bản được tách thành token, rồi mạng nơ-ron (thường là transformer) tạo và điều chỉnh embedding theo ngữ cảnh.
- Cosine similarity cho biết hai vector có cùng hướng đến mức nào, từ đó ước lượng độ liên quan.
- LLM sinh văn bản từng token bằng cách tính xác suất dựa trên ngữ cảnh.
- Fine-tuning chỉnh một mô hình đã huấn luyện trước cho nhiệm vụ cụ thể, theo hướng tự giám sát, có giám sát hoặc học tăng cường.
- Fine-tuning không phải làm từ đầu, vẫn cần dữ liệu và thường phải lặp nhiều vòng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên tự đọc thêm: tokenization, word2vec, contextual embeddings, cosine similarity, bài báo "Attention Is All You Need", supervised fine-tuning, reinforcement learning from human feedback (RLHF), LoRA, retrieval-augmented generation (RAG).

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập: Thuật ngữ cốt lõi](./03-on-tap-thuat-ngu-cot-loi.md). Bài này giúp bạn nối prompt, LLM, embedding và fine-tuning thành một bức tranh chung trước khi đi sâu vào Transformer.
