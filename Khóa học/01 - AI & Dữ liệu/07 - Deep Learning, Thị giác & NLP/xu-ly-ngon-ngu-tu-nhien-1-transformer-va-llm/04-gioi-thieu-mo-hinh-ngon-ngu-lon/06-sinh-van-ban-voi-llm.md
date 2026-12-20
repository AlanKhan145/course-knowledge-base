---
id: "nlp-1--24"
title: "Sinh văn bản với LLM: max_new_tokens, temperature và top_p"
description: "Giải thích và vận dụng các tham số sinh để điều chỉnh độ dài, tính ngẫu nhiên và phạm vi lựa chọn token của LLM."
order: 6
duration: 28
difficulty: beginner
language: vi
tags: ["xu-ly-ngon-ngu-tu-nhien", "transformer", "llm", "sinh-van-ban"]
objectives:
  - "Giải thích quy trình chuyển hội thoại thành token và sinh phản hồi."
  - "Tính giới hạn tổng token từ đầu vào và max_new_tokens, đồng thời nêu giới hạn ngữ cảnh."
  - "So sánh tác động của do_sample, temperature và top_p lên lựa chọn token."
  - "Vận dụng bộ tham số phù hợp cho FAQ, ý tưởng quảng cáo và tóm tắt hợp đồng."
prerequisites:
  - "Khung ra quyết định để chọn LLM"
assessment: true
---

# Sinh văn bản với LLM: max_new_tokens, temperature và top_p
> [!SUMMARY] Tóm tắt nhanh
> Bài này chỉ ra cách LLM chuyển lời nhắc thành token rồi lần lượt dự đoán token tiếp theo. Bạn sẽ học cách giới hạn độ dài và điều chỉnh lấy mẫu để cân bằng tính ổn định với sự đa dạng.

## 1. Tổng quan
Sau khi chọn mô hình, bước tiếp theo là quyết định cách mô hình tạo câu trả lời. Cùng một mô hình có thể trả lời ngắn hay dài, ổn định hay đa dạng tùy tham số sinh. Bài này nối tiếp [Khung ra quyết định để chọn LLM](./05-khung-ra-quyet-dinh-chon-llm.md), chuyển từ việc chọn mô hình sang điều khiển lúc mô hình chạy. Các tham số không đảm bảo câu trả lời đúng sự thật; chúng chủ yếu ảnh hưởng cách chọn token và giới hạn số token được tạo.

## 2. Mục tiêu học tập
- [ ] Giải thích quy trình chuyển hội thoại thành token và sinh phản hồi.
- [ ] Tính giới hạn tổng token từ đầu vào và `max_new_tokens`, đồng thời nêu giới hạn ngữ cảnh.
- [ ] So sánh tác động của `do_sample`, `temperature` và `top_p` lên lựa chọn token.
- [ ] Vận dụng bộ tham số phù hợp cho FAQ, ý tưởng quảng cáo và tóm tắt hợp đồng.

## 3. Kiến thức cần chuẩn bị
Nên biết các mẫu hội thoại và định dạng lời nhắc được trình bày trong [Khung ra quyết định để chọn LLM](./05-khung-ra-quyet-dinh-chon-llm.md). Nhớ rằng tokenizer chia văn bản thành token, còn mô hình sinh theo từng bước bằng cách dự đoán token kế tiếp. Token không nhất thiết tương ứng với một từ hoàn chỉnh.

## 4. Thử đoán trước
1. Nếu đầu vào có 75 token và cho phép sinh thêm tối đa 10 token, tổng dài nhất là bao nhiêu?
2. `temperature` cao làm phân phối lựa chọn token nhọn hơn hay phẳng hơn?
3. Vì sao đặt giới hạn đầu ra lớn không có nghĩa mô hình luôn dùng hết giới hạn đó?

## 5. Kiến thức cốt lõi

### 5.1. Từ hội thoại đến phản hồi
Để chạy TinyLLaMA, cần tải mô hình về thiết bị. Mô hình này nhẹ, không yêu cầu giấy phép và có thể chạy trên CPU nếu không có GPU. Chạy lần đầu cần cài thư viện cần thiết và tải mô hình; khả năng chạy được không đồng nghĩa tốc độ sẽ giống nhau trên mọi thiết bị.

Một **parser** (trình phân tích cú pháp) có thể chuyển tin nhắn hội thoại thành định dạng chuẩn của mô hình, áp dụng mẫu hội thoại rồi mã hóa thành token. Quy trình là: truy vấn đầu vào → token hóa → mô hình → dự đoán token tiếp theo → phản hồi. Mô hình thường tạo câu mạch lạc về ngôn ngữ, nhưng vẫn có thể **hallucinate** (tạo thông tin sai hoặc không có căn cứ). Mạch lạc không đồng nghĩa chính xác.

```mermaid
flowchart LR
A["Tin nhắn hội thoại"] --> B["Parser và mẫu hội thoại"]
B --> C["Token hóa"]
C --> D["Mô hình dự đoán token kế tiếp"]
D --> E["Phản hồi được giải mã"]
```

### 5.2. Giới hạn độ dài bằng max_new_tokens
`max_new_tokens` giới hạn số token mới được phép sinh, không tính token đầu vào. Do đó, tổng độ dài xử lý xấp xỉ số token đầu vào cộng số token mới. Ví dụ tính tay: đầu vào có 75 token, `max_new_tokens=10`; tối đa tổng cộng là 75 + 10 = 85 token. Mô hình dừng khi sinh đủ 10 token mới, hoặc có thể dừng sớm nếu phát ra token kết thúc.

**Context window** (cửa sổ ngữ cảnh) là lượng token đầu vào và đầu ra mà mô hình có thể xử lý trong một lần. Theo tài liệu khóa học, TinyLLaMA có giới hạn ngữ cảnh 2048 token; đây là con số gắn với mô hình được nêu trong khóa và khả năng thực tế còn phụ thuộc cách triển khai. Tổng đầu vào và đầu ra không được vượt ngưỡng. Đầu vào quá dài có thể bị từ chối, bị cắt hoặc làm phản hồi sai, thiếu rõ ràng tùy cách hệ thống xử lý.

### 5.3. Xác định và lấy mẫu
Ở chế độ xác định, cùng đầu vào và cùng thiết lập có thể cho cùng đầu ra. Khi bật `do_sample=True`, mô hình lấy mẫu từ phân phối xác suất của token, nên cùng truy vấn có thể cho nhiều câu trả lời khác nhau. Lấy mẫu tạo đa dạng nhưng không tự làm nội dung đúng hơn.

### 5.4. Temperature làm thay đổi phân phối
**Temperature** (nhiệt độ) điều chỉnh độ nhọn của phân phối xác suất trước khi lấy mẫu. Về trực giác, nhiệt độ thấp làm token có điểm cao càng chiếm ưu thế; nhiệt độ cao làm chênh lệch giữa các lựa chọn bớt mạnh. Trong ví dụ nguồn, nhiệt độ 1,0 là mức cơ sở; 0,1 được mô tả là ổn định hơn, còn giá trị cao hơn như 1,0 cho lựa chọn đa dạng hơn. Không nên hiểu nhiệt độ thấp là bảo đảm chính xác.

Ví dụ tính tay với ba điểm số `[2, 1, 0]`, sau softmax ở nhiệt độ 1, xác suất xấp xỉ `[0,665; 0,245; 0,090]`. Chia điểm cho nhiệt độ 0,5 được `[4, 2, 0]`, phân phối thành `[0,867; 0,117; 0,016]`, nhọn hơn. Chia cho nhiệt độ 2 được `[1; 0,5; 0]`, phân phối `[0,506; 0,307; 0,186]`, phẳng hơn. Các xác suất làm tròn cộng xấp xỉ 1.

### 5.5. Top_p giới hạn vùng lựa chọn
**Top-p** (lấy mẫu hạt nhân) giữ tập token có xác suất cao nhất sao cho tổng xác suất tích lũy đạt ngưỡng `p`, rồi chuẩn hóa lại xác suất trong tập giữ lại. Với xác suất `[0,5; 0,3; 0,1; 0,06; 0,04]` và `top_p=0,8`, hai token đầu đạt tổng 0,8; sau chuẩn hóa chúng có xác suất 0,625 và 0,375. Với `top_p=0,95`, cần giữ bốn token đầu vì ba token chỉ đạt 0,9, còn bốn token đạt 0,96. `top_p=1,0` cho phép toàn bộ phân phối. `top_p=0,1` tập trung vào vùng xác suất đầu; trường hợp này thường chỉ giữ token đứng đầu nếu token đó đã vượt ngưỡng.

### 5.6. Nhìn nhanh tác động của tham số
| Tham số | Điều khiển điều gì | Hệ quả khi tăng hoặc bật | Lưu ý |
|---|---|---|---|
| `max_new_tokens` | Số token mới tối đa | Cho phép phản hồi dài hơn | Không tính token đầu vào |
| `do_sample` | Cách chọn token | Bật lấy mẫu tạo biến thiên giữa các lần chạy | Tắt lấy mẫu để hướng tới đầu ra xác định |
| `temperature` | Độ nhọn phân phối | Tăng nhiệt độ làm phân phối phẳng hơn | Không đo độ đúng |
| `top_p` | Tập token còn được xét | Tăng ngưỡng thường giữ nhiều lựa chọn hơn | Xác suất được chuẩn hóa lại trong tập giữ |

## 6. Giải thích chi tiết
Khi mô hình sinh, ở mỗi bước nó tính điểm cho các token có thể xuất hiện tiếp theo. Softmax biến các điểm đó thành phân phối xác suất. Lấy token có xác suất cao nhất thường cho đầu ra dễ lặp lại; lấy mẫu cho phép chọn token khác, với cơ hội phụ thuộc xác suất. `temperature` tác động trước khi lấy mẫu, còn `top_p` cắt bớt đuôi phân phối sau khi xếp token theo xác suất. Vì vậy chúng điều khiển hai khía cạnh liên quan nhưng khác nhau.

> [!TIP] Chọn điểm bắt đầu
> Tác vụ cần độ ổn định có thể bắt đầu với `temperature` thấp và `top_p` vừa phải. Tác vụ sáng tạo có thể thử `temperature` cao hơn để câu chữ đa dạng, rồi kiểm tra đầu ra thay vì mặc định rằng đa dạng là tốt.

Theo tài liệu khóa học, một khoảng cân bằng để thử là `temperature` khoảng 0,7–0,9 và `top_p` khoảng 0,8–0,95. Mục tiêu là vẫn có sự đa dạng nhưng hạn chế phản hồi vô nghĩa hoặc kỳ quặc. Đây là điểm khởi đầu, không phải công thức chung; kết quả chịu ảnh hưởng của mô hình, prompt, tokenizer, phiên bản thư viện và phần cứng.

> [!WARNING] Độ đúng
> Tham số sinh không kiểm chứng sự kiện. Với FAQ hay hợp đồng, cung cấp ngữ cảnh đáng tin cậy và rà soát kết quả; đừng xem đầu ra mạch lạc là bằng chứng mô hình đã hiểu đúng.

Một số cài đặt không chấp nhận `temperature=0` khi đang lấy mẫu. Nếu cần đầu ra xác định, hãy tắt `do_sample` thay vì dựa vào giá trị nhiệt độ bằng không. Khi dùng `max_new_tokens`, cũng cần dự trù chỗ trong cửa sổ ngữ cảnh cho cả prompt và phần trả lời dự kiến.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn dùng TinyLLaMA cho ba việc: trả lời FAQ chính xác, nghĩ ý tưởng quảng cáo và tóm tắt hợp đồng. Nhóm chọn tham số theo tính chất từng việc:

1. Với FAQ, ưu tiên ổn định. Dùng `do_sample=False` để hạn chế biến thiên giữa các lần chạy; đặt `max_new_tokens` vừa đủ cho câu trả lời. Nếu có tài liệu FAQ làm ngữ cảnh, tính cả token của tài liệu trong giới hạn cửa sổ.
2. Với ý tưởng quảng cáo, cần nhiều cách diễn đạt. Bật `do_sample=True`, thử `temperature` khoảng 0,8 và `top_p` khoảng 0,9. Đây là các điểm khởi đầu nằm trong khoảng cân bằng được nêu trong khóa; đọc lại để loại ý kỳ quặc.
3. Với tóm tắt hợp đồng, độ dài cần kiểm soát và câu chữ cần thận trọng. Đặt `max_new_tokens` theo độ dài tóm tắt mong muốn, dùng lấy mẫu thấp hoặc tắt lấy mẫu, đồng thời đưa nội dung hợp đồng vào prompt nếu phù hợp giới hạn ngữ cảnh. Kiểm tra thủ công các điều khoản vì tham số không bảo đảm tính chính xác pháp lý.

Trong mã, `apply_chat_template` định dạng hội thoại và trả về token đầu vào. `generate` nhận giới hạn độ dài và tham số lấy mẫu. Khi giải mã, `out[0][ids.shape[1]:]` bỏ phần token đầu vào ở đầu chuỗi kết quả, chỉ giữ token mới mô hình đã sinh.

```python
from transformers import AutoTokenizer, AutoModelForCausalLM

tok = AutoTokenizer.from_pretrained("TinyLlama/TinyLlama-1.1B-Chat-v1.0")
model = AutoModelForCausalLM.from_pretrained("TinyLlama/TinyLlama-1.1B-Chat-v1.0")
messages = [{"role": "user", "content": "Nêu một mẹo học từ vựng."}]
ids = tok.apply_chat_template(
    messages, add_generation_prompt=True, return_tensors="pt"
)
out = model.generate(
    ids, max_new_tokens=100, do_sample=True, temperature=0.8, top_p=0.9
)
answer = tok.decode(out[0][ids.shape[1]:], skip_special_tokens=True)
```

## 8. Thực hành
Giả sử bạn cấu hình TinyLLaMA cho ba nhiệm vụ: FAQ cần câu trả lời ổn định, quảng cáo cần nhiều ý tưởng, và tóm tắt hợp đồng cần giới hạn độ dài. Hãy chọn chế độ lấy mẫu, khoảng `temperature`/`top_p` phù hợp khi có lấy mẫu, và nêu vì sao cần kiểm tra nội dung. Dùng các bước sau:

- [ ] Chọn `do_sample` cho mỗi nhiệm vụ.
- [ ] Chọn mức độ đa dạng cho FAQ và ý tưởng quảng cáo.
- [ ] Nêu vai trò của `max_new_tokens` với bản tóm tắt.
- [ ] Nêu một giới hạn của tham số sinh về độ chính xác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

FAQ: tắt lấy mẫu để ưu tiên ổn định và đặt giới hạn đầu ra đủ cho câu trả lời. Quảng cáo: bật lấy mẫu, có thể thử `temperature` 0,8 và `top_p` 0,9 để có biến thể. Tóm tắt: đặt `max_new_tokens` theo độ dài cần thiết; dùng lấy mẫu thấp hoặc tắt lấy mẫu để câu chữ ít biến thiên. Trong cả ba trường hợp, cần rà soát vì tham số không xác minh sự thật hay điều khoản.
</details>

## 9. Những lỗi thường gặp
- **Nhầm `max_new_tokens` với tổng độ dài** — nó chỉ đếm token mới; tổng còn gồm token đầu vào.
- **Nhầm nhiệt độ thấp với độ chính xác cao** — nhiệt độ chỉ làm phân phối chọn token nhọn hơn, không kiểm chứng nội dung.
- **Nhầm `top_p` với số token cố định** — đây là ngưỡng xác suất tích lũy nên số token được giữ thay đổi theo phân phối.
- **Nhầm bật lấy mẫu với bảo đảm sáng tạo hữu ích** — đầu ra đa dạng hơn nhưng cũng có thể vô nghĩa hoặc sai.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả các bước từ tin nhắn đến văn bản được sinh.
2. Hãy giải thích vì sao phải cộng token đầu vào với token mới khi xét cửa sổ ngữ cảnh.
3. Hãy phân biệt tác dụng của `temperature` và `top_p` bằng một ví dụ.
4. Hãy nêu cách bạn chọn chế độ sinh cho một câu hỏi cần độ ổn định.

## 11. Câu hỏi ôn tập

### Câu 1
Đầu vào có 75 token và `max_new_tokens` bằng 10. Tổng số token tối đa theo phép tính giới hạn là bao nhiêu?

A. 10 token, vì tham số chỉ ra toàn bộ chiều dài chuỗi  
B. 85 token, gồm 75 token đầu vào và tối đa 10 token mới  
C. 75 token, vì token đầu vào không được tính  
D. 2048 token, vì đó là giới hạn ngữ cảnh  

**Đáp án:** B. **Giải thích:** Cộng 75 token đầu vào với tối đa 10 token mới được 85; tham số không thay thế giới hạn ngữ cảnh.

### Câu 2
`temperature` tăng từ 0,5 lên 2 thường làm phân phối xác suất như thế nào?

A. Phẳng hơn, khiến các lựa chọn ít chênh lệch xác suất hơn  
B. Nhọn hơn, vì token đứng đầu nhận thêm xác suất áp đảo  
C. Không đổi, vì nhiệt độ chỉ điều khiển độ dài câu trả lời  
D. Biến mọi token thành xác suất bằng nhau trong mọi trường hợp  

**Đáp án:** A. **Giải thích:** Nhiệt độ cao làm phân phối phẳng hơn; không nhất thiết làm mọi xác suất bằng nhau.

### Câu 3
Tham số nào đặt trần cho số token mới được sinh?

A. `top_p`, vì nó đếm token đầu vào lẫn đầu ra  
B. `do_sample`, vì nó đặt số bước mô hình chạy  
C. `max_new_tokens`, vì nó giới hạn số token đầu ra mới  
D. `temperature`, vì nhiệt độ dừng việc sinh sau một câu  

**Đáp án:** C. **Giải thích:** `max_new_tokens` giới hạn số token mới, còn các tham số khác điều khiển cách chọn token.

### Câu 4
Khi dùng lấy mẫu, `top_p=0,8` với phân phối `[0,5; 0,3; 0,1; 0,06; 0,04]` giữ nhóm nào trước khi chuẩn hóa lại?

A. Một token đầu, vì xác suất lớn nhất luôn là ngưỡng top_p  
B. Ba token đầu, vì phải vượt quá ngưỡng đúng một lần  
C. Cả năm token, vì tổng xác suất luôn bằng 1  
D. Hai token đầu, vì tổng xác suất của chúng vừa đạt 0,8  

**Đáp án:** D. **Giải thích:** Hai token đầu cộng lại bằng 0,8 nên đã đạt ngưỡng; sau đó chuẩn hóa lại thành 0,625 và 0,375.

### Câu 5
Đúng hay sai: Bật `do_sample=True` bảo đảm mọi phản hồi sinh ra đều chính xác hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lấy mẫu tạo biến thiên giữa các lần chạy, không kiểm chứng thông tin hay nâng độ chính xác.

### Câu 6
Những phát biểu nào đúng về sinh văn bản (chọn nhiều)?

A. Parser có thể đưa hội thoại về định dạng chuẩn và mã hóa thành token.  
B. Mô hình thường tạo câu mạch lạc, nhưng vẫn có thể tạo thông tin sai.  
C. `top_p` đặt trực tiếp số token đầu ra tối đa.  
D. Tổng token đầu vào và đầu ra cần nằm trong cửa sổ ngữ cảnh.  

**Đáp án:** A, B, D. **Giải thích:** Parser xử lý định dạng và mã hóa; tính mạch lạc không loại bỏ khả năng sai; tổng đầu vào và đầu ra bị giới hạn bởi ngữ cảnh. `top_p` lọc tập token theo xác suất, không đặt độ dài.

### Câu 7
Giả sử một nhóm muốn tạo nhiều ý tưởng quảng cáo khác nhau bằng LLM. Hãy đề xuất thiết lập sinh ban đầu và giải thích lý do cùng giới hạn của thiết lập đó.

**Đáp án:** Có thể bật `do_sample=True`, thử `temperature` khoảng 0,8 và `top_p` khoảng 0,9 để tạo biến thể. Thiết lập này chỉ điều chỉnh cách chọn token; cần đọc lại vì nó không bảo đảm ý tưởng hữu ích hoặc đúng sự thật.

## 12. Tóm tắt kiến thức
- Parser định dạng hội thoại, tokenizer chuyển văn bản thành token, rồi mô hình lần lượt dự đoán token tiếp theo.
- `max_new_tokens` đếm token mới; tổng độ dài phải xét cả đầu vào và không vượt cửa sổ ngữ cảnh.
- `do_sample=True` cho phép nhiều phản hồi khác nhau; tắt lấy mẫu hướng tới tính xác định.
- Nhiệt độ thấp làm phân phối nhọn hơn, nhiệt độ cao làm phân phối phẳng hơn.
- `top_p` giữ vùng token có xác suất tích lũy đạt ngưỡng, rồi chuẩn hóa lại.
- Tham số sinh điều khiển độ dài và tính đa dạng, không xác minh độ đúng.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Xử lý ngôn ngữ tự nhiên — Khóa 1: Transformer và mô hình ngôn ngữ lớn (ghi chú tiếng Việt).
- Tên nên tự tra cứu thêm: Hugging Face Transformers, `max_new_tokens`, temperature sampling, nucleus sampling, cửa sổ ngữ cảnh.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập Module 4: thuật ngữ và đề kiểm tra](./07-on-tap-module-4.md) để củng cố thuật ngữ và tự kiểm tra cách lựa chọn tham số sinh.
