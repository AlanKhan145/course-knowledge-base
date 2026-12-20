---
id: "nlp-1--13"
title: "Xây dựng chỉ mục tìm kiếm ngữ nghĩa bằng Sentence Transformer"
description: "Bạn sẽ xây dựng chỉ mục vector từ các bản tóm tắt và truy xuất bài báo theo ý nghĩa của câu hỏi tự nhiên."
order: 7
duration: 30
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "sentence-transformer", "semantic-search"]
objectives:
  - "Giải thích cách Sentence Transformer biểu diễn câu thành vector để tìm kiếm ngữ nghĩa."
  - "Mô tả quy trình tạo chỉ mục, nhúng truy vấn, tính cosine similarity và lấy top-k."
  - "Vận dụng mã Python để xây dựng hàm tìm kiếm trên các bản tóm tắt bài báo."
  - "Phân biệt tìm kiếm từ khóa với tìm kiếm ngữ nghĩa và nêu giới hạn của mỗi cách."
prerequisites:
  - "Masked language modeling: BERT điền từ bị che"
assessment: true
---

# Xây dựng chỉ mục tìm kiếm ngữ nghĩa bằng Sentence Transformer

> [!SUMMARY] Tóm tắt nhanh
> Bài này biến các bản tóm tắt thành vector để tìm bài báo phù hợp với ý nghĩa truy vấn tự nhiên. Chỉ mục được tạo một lần, sau đó mỗi truy vấn được nhúng và so sánh để lấy các kết quả gần nhất.

## 1. Tổng quan

Tìm kiếm truyền thống thường dựa vào việc tài liệu có chứa đúng từ khóa người dùng gõ hay không. Cách đó bỏ lỡ những bài dùng từ khác nhưng nói cùng một chủ đề. **Semantic search** (tìm kiếm ngữ nghĩa) biểu diễn truy vấn và tài liệu trong cùng không gian vector, rồi xếp hạng theo độ gần. Bài này nối kiến thức về embedding và cosine trong [Masked language modeling: BERT điền từ bị che](./06-masked-language-modeling-thuc-hanh.md) với một ứng dụng tra cứu cụ thể. Ta sẽ làm trên tập Multi-news gồm bài báo và bản tóm tắt tương ứng.

## 2. Mục tiêu học tập

- [ ] Giải thích cách Sentence Transformer biểu diễn câu thành vector để tìm kiếm ngữ nghĩa.
- [ ] Mô tả quy trình tạo chỉ mục, nhúng truy vấn, tính cosine similarity và lấy top-k.
- [ ] Vận dụng mã Python để xây dựng hàm tìm kiếm trên các bản tóm tắt bài báo.
- [ ] Phân biệt tìm kiếm từ khóa với tìm kiếm ngữ nghĩa và nêu giới hạn của mỗi cách.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Masked language modeling: BERT điền từ bị che](./06-masked-language-modeling-thuc-hanh.md). Hãy nhớ rằng embedding là một biểu diễn số cho văn bản, còn cosine similarity so sánh hướng của hai vector. Khác với biểu diễn theo từng token trong nhiều mô hình encoder, Sentence Transformer được thiết kế để tạo một vector câu dùng so sánh toàn câu.

## 4. Thử đoán trước

1. Vì sao truy vấn “xe điện” có thể tìm được bài chỉ nói “ô tô chạy pin”?
2. Bước nào cần làm lại mỗi khi có truy vấn mới: nhúng toàn bộ kho hay chỉ nhúng câu hỏi?
3. Điểm cosine cao có bảo đảm bài viết trả về hoàn toàn đúng nhu cầu không?

## 5. Kiến thức cốt lõi

### 5.1. Từ khóa và ý nghĩa

Trong **keyword-based search** (tìm kiếm dựa trên từ khóa), hệ thống dò từ hoặc cụm từ xuất hiện trong tài liệu. Đây là cách dễ hiểu và có thể hữu ích khi người dùng biết chính xác tên riêng hay thuật ngữ. Nhưng “xe điện” có thể không khớp tài liệu viết “ô tô chạy pin”. Tìm kiếm ngữ nghĩa dùng vector để nhận ra hai cách diễn đạt gần nhau, dù chúng không trùng mặt chữ.

| Khía cạnh | Tìm theo từ khóa | Tìm theo ngữ nghĩa |
|---|---|---|
| Cơ sở so khớp | Từ xuất hiện trong văn bản | Độ gần giữa vector câu và vector tài liệu |
| Truy vấn “xe điện” | Có thể bỏ qua bài chỉ viết “ô tô chạy pin” | Có thể xếp bài đó gần nếu mô hình hiểu tương đương |
| Điểm mạnh | Dễ kiểm soát cụm từ chính xác | Tìm được cách diễn đạt khác nhau |
| Giới hạn | Nhạy với từ đồng nghĩa và cách viết | Có thể hiểu sai, phụ thuộc mô hình và ngôn ngữ |

### 5.2. Sentence Transformer và chỉ mục

**Sentence Transformer** (mô hình biến đổi câu thành vector) tạo một vector duy nhất cho cả câu hoặc đoạn văn ngắn. Mô hình được huấn luyện để các câu có ý nghĩa gần nhau có biểu diễn phù hợp cho việc so sánh độ giống nhau. Có thể dùng mô hình có sẵn, thường nhẹ và hiệu quả cho truy vấn, không cần tự huấn luyện lại trong ví dụ này. Tùy mục tiêu, ta có thể đổi mô hình.

**Embedding** (vector nhúng) của mỗi bản tóm tắt được tính trước và lưu thành **chỉ mục tìm kiếm**. Theo thí nghiệm trong khóa, mỗi vector có 384 chiều; lựa chọn mô hình quyết định kích thước này. Với 2000 bản tóm tắt, ma trận có dạng `[2000, 384]`, tức 2000 × 384 = 768.000 giá trị. Đây là phép tính từ kích thước của thí nghiệm trong khóa; kích thước vector và chi phí thực tế tùy mô hình, phiên bản thư viện và phần cứng.

### 5.3. Hai pha của hệ thống

Pha dựng chỉ mục chạy khi chuẩn bị kho dữ liệu hoặc cập nhật tài liệu. Pha truy vấn chạy mỗi lần người dùng đặt câu hỏi; chỉ cần nhúng câu hỏi rồi so với các vector đã có.

```mermaid
flowchart TD
A["Bài báo và tóm tắt"] --> B["Chọn mẫu và nạp DataFrame"]
B --> C["Nhúng tóm tắt một lần"]
C --> D["Lưu ma trận chỉ mục"]
E["Truy vấn tự nhiên"] --> F["Nhúng truy vấn"]
F --> G["Cosine với từng vector"]
D --> G
G --> H["Lấy top-k và trả bài báo"]
```

### 5.4. Xếp hạng bằng cosine và top-k

**Cosine similarity** (độ tương đồng cosine) đo mức gần nhau về hướng của hai vector. Giá trị cao hơn biểu thị hai biểu diễn gần hơn theo thước đo này; nó không phải xác suất bài viết đúng. Với một truy vấn và 2000 vector tài liệu, hệ thống tạo 2000 điểm cosine. **top-k** là k kết quả có điểm cao nhất. `torch.topk` trả về cả điểm và vị trí trong ma trận, từ đó tra lại bài tương ứng trong DataFrame ban đầu.

## 6. Giải thích chi tiết

### Dữ liệu và khâu tiền xử lý

Multi-news trong ví dụ có các bài báo thuộc nhiều chủ đề và bản tóm tắt tương ứng. Ta tải dữ liệu, nạp vào **pandas DataFrame** (bảng dữ liệu dạng cột trong Python), rồi chọn 2000 mẫu để thử cho nhẹ và nhanh. Tóm tắt thường ngắn hơn toàn bài, nên là đầu vào tiện để dựng chỉ mục; khi trả kết quả, vẫn có thể lấy toàn văn bài báo bằng chỉ số hàng tương ứng.

### Đọc quy trình truy vấn

Truy vấn mẫu là “Tin tức về công nghệ và trí tuệ nhân tạo”. Dùng cùng mô hình để tạo vector truy vấn, tính cosine với từng vector bài báo, rồi gọi `torch.topk` lấy top 3. Vị trí kết quả dùng để lấy bài báo tương ứng từ DataFrame. Trong thí nghiệm của khóa, các bài trả về đều liên quan đến công nghệ. Đây là minh họa đạt mục tiêu truy vấn ngữ nghĩa, không phải cam kết mọi truy vấn đều đúng.

Một hàm tổng quát hóa gom các thao tác này lại: nhận truy vấn tự nhiên, nhúng truy vấn, tính điểm và trả danh sách gồm điểm, chỉ số, văn bản. Khi truy vấn đổi, vector tài liệu không cần tính lại nếu kho và mô hình chưa đổi. Nếu thêm hoặc sửa tài liệu, cần tạo embedding tương ứng để chỉ mục phản ánh nội dung mới.

> [!NOTE] Giới hạn ngôn ngữ
> Nếu mô hình chỉ được huấn luyện trên tiếng Anh và tài liệu là bài báo tiếng Anh, nên truy vấn bằng tiếng Anh hoặc chọn mô hình đa ngôn ngữ. Truy vấn tiếng Việt trên mô hình tiếng Anh thường cho kết quả kém vì hai ngôn ngữ có thể không được ánh xạ tốt vào cùng không gian biểu diễn.

> [!WARNING] Kho dữ liệu lớn
> Ví dụ so sánh truy vấn với từng bài phù hợp để học và thử nghiệm. Với kho lớn, dùng cơ sở dữ liệu vector như FAISS hoặc Weaviate, hay chỉ mục xấp xỉ, thay vì tính cosine tuần tự với mọi bài ở mỗi truy vấn.

### Lựa chọn mô hình và giới hạn

Mã dưới đây dùng `all-MiniLM-L6-v2` làm ví dụ mô hình 384 chiều. Chạy lần đầu cần cài thư viện Sentence Transformers và PyTorch, đồng thời tải mô hình về. Mã không cần huấn luyện lại mô hình. Điểm số thay đổi theo mô hình, dữ liệu và cách diễn đạt; một bài có điểm cao vẫn cần được kiểm tra theo mục đích ứng dụng. Tìm kiếm ngữ nghĩa thường vượt trội hơn dò từ khóa khi từ ngữ khác nhau nhưng nghĩa gần, song chưa hoàn hảo và không thay thế đánh giá chất lượng.

> [!TIP] Kiểm tra dữ liệu
> Giữ thứ tự hàng của tóm tắt và DataFrame đồng nhất. Nếu lọc hoặc sắp xếp một bảng mà không cập nhật ánh xạ chỉ số, hệ thống có thể trả đúng vector nhưng gắn nhầm bài báo.

## 7. Ví dụ minh họa

Giả sử có ba bản tóm tắt: “xe điện dùng pin”, “trận bóng cuối tuần” và “ô tô chạy bằng pin”. Người dùng nhập “xe điện”. Bước một, mô hình tạo vector cho ba bản tóm tắt; bước hai, mô hình tạo vector truy vấn; bước ba, tính cosine giữa truy vấn và từng vector; bước bốn, sắp xếp điểm giảm dần và lấy bài cao nhất. Bài “ô tô chạy bằng pin” có thể đứng cao dù không chứa chính xác cụm “xe điện”, vì biểu diễn ngữ nghĩa có thể đặt hai cách nói gần nhau. Cuối cùng, dùng chỉ số để lấy bản tóm tắt hoặc bài báo tương ứng từ DataFrame. Đây là khả năng mong đợi của phương pháp, không phải kết quả số đo được báo cáo cho ví dụ giả định.

Để thấy phép tính, xét truy vấn vector `q = (1, 0.5)` và ba vector bài `(1, 0)`, `(0, 1)`, `(1, 1)`. Độ dài truy vấn là căn 1,25, xấp xỉ 1,118. Tích vô hướng lần lượt là 1, 0,5 và 1,5; độ dài ba vector bài lần lượt là 1, 1 và xấp xỉ 1,414. Vì cosine bằng tích vô hướng chia tích độ dài, ba điểm xấp xỉ 0,894; 0,447; 0,949. Do đó top-2 là `(1, 1)` trước, rồi `(1, 0)`. Đây là ví dụ tính tay minh họa cách xếp hạng.

## 8. Thực hành

Dưới đây là mã tạo embedding cho 2000 tóm tắt, tìm top-k và lấy nội dung từ DataFrame. Giả sử DataFrame `df` đã được nạp, có cột `summary` và cột `article`; ta chọn cùng 2000 hàng cho cả hai cột.

```python
from sentence_transformers import SentenceTransformer, util
import torch

model = SentenceTransformer("all-MiniLM-L6-v2")
summaries = df["summary"].tolist()
articles = df["article"].tolist()
emb = model.encode(summaries, convert_to_tensor=True)

def search(query, k=3):
    q = model.encode(query, convert_to_tensor=True)
    scores = util.cos_sim(q, emb)[0]
    top = torch.topk(scores, k=k)
    return [(score.item(), index.item(), articles[index.item()])
            for score, index in zip(top.values, top.indices)]

results = search("Tin tức về công nghệ và trí tuệ nhân tạo", k=3)
```

Theo cấu hình của thí nghiệm trong khóa, `emb` có hình dạng `[2000, 384]`; con số này phụ thuộc mô hình đã chọn. Tự làm: dùng ba vector 2 chiều trong ví dụ tính tay, xếp hạng các bài theo cosine và nêu hai bài đứng đầu.

- [ ] Tính lại độ dài của truy vấn `(1, 0.5)`.
- [ ] Tính ba tích vô hướng với các vector bài.
- [ ] Chia cho tích độ dài để thu ba cosine.
- [ ] Ghi top-2 theo thứ tự điểm giảm dần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Độ dài truy vấn là căn 1,25 ≈ 1,118. Các tích vô hướng là 1, 0,5 và 1,5; độ dài tài liệu là 1, 1 và căn 2 ≈ 1,414. Cosine xấp xỉ 0,894; 0,447; 0,949. Vì vậy thứ tự top-2 là vector `(1, 1)` rồi `(1, 0)`. Có thể mở rộng ý tưởng bằng dữ liệu riêng, FAISS hoặc Weaviate, rồi tích hợp với chatbot, hệ thống hỗ trợ khách hàng, trợ lý ảo hay RAG.

</details>

## 9. Những lỗi thường gặp

- **Nhầm embedding truy vấn với chỉ mục tài liệu** — truy vấn được mã hóa mỗi lần tìm kiếm; embedding tài liệu có thể tái sử dụng khi kho không đổi.
- **Nhầm điểm cosine với xác suất đúng** — cosine chỉ là thước đo tương đồng theo biểu diễn của mô hình, không bảo đảm tính đúng hoặc phù hợp tuyệt đối.
- **Nhầm chỉ số top-k với mã bài báo** — đó thường là vị trí trong ma trận hiện tại; cần ánh xạ đúng hàng DataFrame.
- **Nhầm tìm kiếm đa ngôn ngữ với mô hình đơn ngữ** — mô hình tiếng Anh có thể không xử lý tốt truy vấn tiếng Việt; cần ngôn ngữ tương thích hoặc mô hình đa ngôn ngữ.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao tìm kiếm ngữ nghĩa có thể tìm “ô tô chạy pin” từ truy vấn “xe điện”.
2. Hãy mô tả hai pha dựng chỉ mục và truy vấn bằng lời của bạn.
3. Hãy giải thích ý nghĩa của một hàng trong ma trận `[2000, 384]`.
4. Hãy nêu một giới hạn của tìm kiếm ngữ nghĩa và cách giảm ảnh hưởng của giới hạn đó.

## 11. Câu hỏi ôn tập

### Câu 1

Sentence Transformer thường tạo biểu diễn nào để so sánh hai câu?

A. Một vector duy nhất cho mỗi câu  
B. Một nhãn chủ đề do người dùng nhập thủ công  
C. Một bản tóm tắt mới thay cho mỗi câu  
D. Một danh sách bài báo đã được xếp hạng sẵn  

**Đáp án:** A. **Giải thích:** Mô hình tạo vector câu để so sánh; các lựa chọn còn lại mô tả nhãn, sinh văn bản hoặc kết quả tìm kiếm chứ không phải biểu diễn đầu ra chính.

### Câu 2

Trong ví dụ dùng 2000 bản tóm tắt và vector 384 chiều, ma trận embedding có dạng nào?

A. `[384, 384]`, vì hai số chiều phải bằng nhau  
B. `[2000, 384]`, một hàng cho mỗi bản tóm tắt  
C. `[2000, 1]`, vì mỗi tài liệu chỉ có một vector  
D. `[384, 2000, 384]`, vì cosine cần ba trục  

**Đáp án:** B. **Giải thích:** Có 2000 vector, mỗi vector 384 thành phần; do đó số hàng là 2000 và số cột là 384.

### Câu 3

Khi có truy vấn mới nhưng kho tài liệu và mô hình không đổi, thao tác nào cần thực hiện?

A. Huấn luyện lại mô hình trên toàn bộ bài báo trước mỗi truy vấn  
B. Xóa embedding tài liệu rồi tạo lại toàn bộ chỉ mục  
C. Nhúng truy vấn, tính cosine và chọn top-k  
D. Đổi mọi bản tóm tắt thành từ khóa đơn  

**Đáp án:** C. **Giải thích:** Embedding tài liệu được tái sử dụng; truy vấn mới cần vector truy vấn, điểm cosine và bước xếp hạng.

### Câu 4

Tìm kiếm ngữ nghĩa phụ thuộc vào điều gì? (chọn nhiều)

A. Mô hình có biểu diễn tốt ngôn ngữ của truy vấn và tài liệu  
B. Thứ tự ánh xạ chỉ số giữa embedding và DataFrame được giữ đúng  
C. Điểm cosine luôn là xác suất chính xác của tài liệu  
D. Mọi tài liệu phải chứa nguyên văn toàn bộ truy vấn  

**Đáp án:** A, B. **Giải thích:** Khả năng ngôn ngữ của mô hình và ánh xạ hàng chính xác đều cần thiết. Cosine không phải xác suất, và tìm ngữ nghĩa không đòi hỏi trùng nguyên văn.

### Câu 5

Đúng hay sai: Nếu mô hình chỉ được huấn luyện trên tiếng Anh, truy vấn tiếng Việt trên tập bài báo tiếng Anh thường có thể cho kết quả kém.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mô hình đơn ngữ tiếng Anh có thể không ánh xạ truy vấn tiếng Việt tốt vào cùng không gian với tài liệu; dùng truy vấn tiếng Anh hoặc mô hình đa ngôn ngữ là lựa chọn phù hợp hơn.

### Câu 6

Giả sử một kho có rất nhiều tài liệu và việc so sánh từng vector ở mỗi truy vấn trở nên tốn kém. Nên cân nhắc hướng nào?

A. Chuyển truy vấn thành từ khóa và bỏ embedding trong mọi trường hợp  
B. Chỉ lưu bài báo có đúng nguyên văn câu hỏi  
C. Tăng k cho đến khi tất cả tài liệu được trả về  
D. Dùng cơ sở dữ liệu vector như FAISS hoặc Weaviate hay chỉ mục xấp xỉ  

**Đáp án:** D. **Giải thích:** Với kho lớn, cơ sở dữ liệu vector hoặc chỉ mục xấp xỉ giúp tổ chức truy xuất; ba lựa chọn còn lại không giải quyết bài toán tìm lân cận hiệu quả.

### Câu 7

Vì sao hệ thống dùng chỉ số top-k để lấy bài báo từ DataFrame cần giữ đúng thứ tự hàng?

**Đáp án:** Chỉ số top-k trỏ tới vị trí vector trong ma trận embedding. Nếu thứ tự tài liệu bị thay đổi mà ánh xạ không được cập nhật, hệ thống có thể trả nhầm bài báo dù đã xếp hạng đúng vector.

## 12. Tóm tắt kiến thức

- Multi-news gồm bài báo nhiều chủ đề và bản tóm tắt tương ứng; ví dụ chọn 2000 mẫu và nạp bằng pandas DataFrame.
- Sentence Transformer tạo vector câu; theo thí nghiệm trong khóa, embedding tóm tắt có 384 chiều.
- Tạo chỉ mục trước, sau đó nhúng truy vấn và tính cosine với từng tài liệu để lấy top-k.
- `torch.topk` cho điểm và chỉ số; chỉ số cần ánh xạ đúng về bài báo trong DataFrame.
- Tìm ngữ nghĩa giảm phụ thuộc từ khóa nhưng không hoàn hảo; mô hình, ngôn ngữ và quy mô kho đều ảnh hưởng lựa chọn triển khai.
- Có thể mở rộng sang dữ liệu riêng, FAISS, Weaviate, chatbot, trợ lý ảo và RAG.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Sentence Transformers; cosine similarity; pandas; PyTorch; FAISS; Weaviate; RAG.

## 14. Bài học tiếp theo

Tiếp theo là [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./08-on-tap-module-2.md), giúp hệ thống hóa các kiến thức về BERT, GPT, T5 và thực hành Hugging Face.
