---
id: "genai--01"
title: "AI tạo sinh là gì và tác động của nó"
description: "Sau bài này, người học giải thích được AI tạo sinh là gì, nêu được tác động của nó theo ngành và nhận ra các rủi ro cần kiểm soát khi sử dụng."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "ung-dung-ai", "dao-duc-ai"]
objectives:
  - "Giải thích AI tạo sinh bằng lời của mình và so sánh nó với AI thông thường"
  - "Liệt kê các loại nội dung và ví dụ công cụ AI tạo sinh tương ứng"
  - "Phân tích lợi ích của AI tạo sinh với cá nhân, tổ chức và một số ngành"
  - "Nhận diện các rủi ro chính và đề xuất cách kiểm tra trong một tình huống cụ thể"
prerequisites:
  - "Khuyến nghị biết dùng máy tính thành thạo và biết sơ về lập trình"
assessment: true
---

# AI tạo sinh là gì và tác động của nó

> [!SUMMARY] Tóm tắt nhanh
> AI tạo sinh là loại AI làm ra nội dung mới như văn bản, hình ảnh hay mã nguồn. Hiểu nó làm được gì và sai ở đâu giúp bạn dùng nó để tăng năng suất mà không tự tạo rủi ro.

## 1. Tổng quan

Viết một email, vẽ một hình minh họa hay viết một đoạn mã từng là việc bạn phải tự làm từ trang trắng. Nay bạn có thể mô tả yêu cầu bằng tiếng Việt hoặc tiếng Anh và nhận về một bản nháp. Công nghệ đứng sau việc đó gọi là AI tạo sinh. Đây là bài mở đầu của khóa, trả lời ba câu hỏi: nó là gì, nó tác động đến công việc ra sao và cần cẩn thận điều gì. Các bài sau sẽ đi vào cách nó hoạt động, các thuật ngữ cốt lõi và cách đưa nó vào ứng dụng.

## 2. Mục tiêu học tập

- [ ] Giải thích AI tạo sinh bằng lời của mình và so sánh nó với AI thông thường.
- [ ] Liệt kê các loại nội dung và ví dụ công cụ AI tạo sinh tương ứng.
- [ ] Phân tích lợi ích của AI tạo sinh với cá nhân, tổ chức và một số ngành.
- [ ] Nhận diện các rủi ro chính và đề xuất cách kiểm tra trong một tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu tiên của khóa. Bạn nên dùng máy tính thành thạo và biết sơ về lập trình, nhưng bài giải thích đủ để bạn học độc lập.

Hai khái niệm nên nắm trước:

- **Dữ liệu**: những thứ máy tính lưu và xử lý được, ví dụ văn bản, ảnh, bản ghi âm.
- **Mô hình**: phần chương trình đã học ra quy luật từ dữ liệu, nhận đầu vào và trả đầu ra.

## 4. Thử đoán trước

1. Bộ lọc thư rác trong hộp thư của bạn có phải là AI tạo sinh không?
2. Khi một chatbot viết cho bạn một bài thơ, nó chép từ đâu đó hay tự tạo ra?
3. Một câu trả lời trôi chảy, tự tin của AI có chắc là đúng không?

## 5. Kiến thức cốt lõi

### 5.1. Tên gọi và định nghĩa

**Generative AI** (AI tạo sinh) ghép từ hai phần:

- **Generative** (tạo sinh): khả năng sinh ra cái mới.
- **Artificial Intelligence**, viết tắt **AI** (trí tuệ nhân tạo): ngành làm cho máy tính thực hiện những việc thường cần đến trí tuệ con người.

AI tạo sinh là một bước mở rộng khả năng của AI. Mục tiêu của nó là dùng AI để tạo ra thứ gì đó mới. Nó mô phỏng một phần cách con người suy nghĩ và sáng tạo, nhờ đó làm được cả những tác vụ phức tạp như soạn thảo, tóm tắt, thiết kế hay lập trình.

### 5.2. Năm loại nội dung thường gặp

| Loại nội dung | Ví dụ yêu cầu | Ví dụ công cụ |
|---|---|---|
| Văn bản | Viết email xin dời lịch họp | **ChatGPT** |
| Hình ảnh | Vẽ một chú mèo dễ thương đội mũ len | **DALL-E** |
| Mã nguồn | Viết hàm kiểm tra định dạng số điện thoại | **GitHub Copilot** |
| Âm thanh | Tạo đoạn nhạc nền nhẹ nhàng | Công cụ sinh nhạc và giọng nói |
| Video | Tạo cảnh hoạt hình ngắn từ mô tả | Công cụ sinh video |

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> DALL-E là ví dụ tại thời điểm tài liệu. OpenAI sau đó đã chuyển sang các mô hình tạo ảnh đời mới, nên tên công cụ bạn gặp có thể khác. Ý chính không đổi: mô tả bằng chữ, nhận về hình ảnh.

### 5.3. Khác gì so với AI thông thường?

Nhiều hệ thống AI quen thuộc làm nhiệm vụ **phân loại** hoặc **dự đoán**: thư này có phải thư rác không, giá nhà khoảng bao nhiêu. Đầu ra là một nhãn hoặc một con số. AI tạo sinh trả về một nội dung mới, chẳng hạn cả một lá thư.

| Tiêu chí | AI phân loại, dự đoán | AI tạo sinh |
|---|---|---|
| Câu hỏi điển hình | Đây là gì? Sẽ ra sao? | Hãy làm cho tôi một thứ |
| Đầu ra | Nhãn, điểm số, con số | Văn bản, ảnh, âm thanh, video, mã |
| Ví dụ với email | Đánh dấu thư rác | Soạn thư trả lời |
| Cách kiểm tra | So với đáp án đúng đã biết | Thường có nhiều đáp án chấp nhận được, cần người đánh giá |

AI tạo sinh cũng khác công cụ tìm kiếm. Tìm kiếm đưa cho bạn tài liệu đã có sẵn. AI tạo sinh dựng nên nội dung mới từ những quy luật đã học, thay vì mở một tệp có sẵn ra đưa cho bạn.

### 5.4. Tạo mới bằng cách nào? Một ví dụ tính tay

Giả sử một mô hình tí hon chỉ được học ba câu: "tôi thích cà phê", "tôi thích trà", "bạn thích cà phê". Nó ghi lại sau mỗi tiếng thường là tiếng nào.

- Câu bắt đầu bằng "tôi" với xác suất $2/3$, bằng "bạn" với xác suất $1/3$.
- Sau "thích" là "cà" với xác suất $2/3$, là "trà" với xác suất $1/3$.

Khi sinh câu, mô hình chọn từng tiếng theo các xác suất đó. Nó có thể viết ra "bạn thích trà", một câu không hề có trong dữ liệu. Vì "bạn" luôn đi với "thích", và "trà" luôn kết thúc câu, xác suất của câu này (tính tay) là:

$$P = \frac{1}{3} \times 1 \times \frac{1}{3} \times 1 = \frac{1}{9}$$

Đoạn mã sau làm đúng việc đó. Mỗi lần chạy có thể cho một câu khác.

```python
import random

cau_mau = ["tôi thích cà phê", "tôi thích trà", "bạn thích cà phê"]

tiep_theo = {}
for cau in cau_mau:
    tu = ["<đầu>"] + cau.split() + ["<cuối>"]
    for truoc, sau in zip(tu, tu[1:]):
        tiep_theo.setdefault(truoc, []).append(sau)

hien_tai = "<đầu>"
ket_qua = []
while True:
    hien_tai = random.choice(tiep_theo[hien_tai])
    if hien_tai == "<cuối>":
        break
    ket_qua.append(hien_tai)

print(" ".join(ket_qua))
```

Mô hình thật phức tạp hơn rất nhiều và xét cả ngữ cảnh dài, không chỉ tiếng đứng ngay trước. Tuy vậy, ví dụ cho thấy trực giác chính: học quy luật từ dữ liệu, rồi dùng quy luật để sinh nội dung.

### 5.5. Tác động: năng suất, chi phí, giá trị

**Nâng cao năng suất** diễn ra ở hai cấp:

- Tổ chức: tự động hóa quy trình, tối ưu hóa luồng công việc. Giả sử một phòng chăm sóc khách hàng để AI soạn sẵn câu trả lời, nhân viên chỉ duyệt và chỉnh.
- Cá nhân: hỗ trợ viết nội dung, thiết kế, phân tích. Ví dụ, bạn nhờ AI lập dàn ý báo cáo trước khi viết.

**Tiết kiệm chi phí và gia tăng giá trị** gồm ba hướng:

- Cắt giảm nguồn lực dành cho việc lặp đi lặp lại.
- Tạo ra sản phẩm chất lượng nhanh hơn.
- Xây dựng thương hiệu sáng tạo, khác biệt.

### 5.6. Ứng dụng theo ngành

| Ngành | AI tạo sinh hỗ trợ | Con người vẫn phải làm |
|---|---|---|
| Công nghệ thông tin | Lập trình, kiểm thử tự động | Xem lại mã, chịu trách nhiệm khi phát hành |
| Giải trí | Sinh nội dung phim hoạt hình, nhạc nền | Định hướng nghệ thuật, kiểm tra bản quyền |
| Giáo dục | Tạo bài học tương tác, tài liệu học tập | Kiểm tra kiến thức và độ phù hợp |
| Tài chính | Phân tích dữ liệu, dự báo thị trường | Đối chiếu số liệu, quyết định và chịu rủi ro |
| Y tế | Hỗ trợ chẩn đoán, mô phỏng quá trình điều trị | Bác sĩ đưa ra kết luận |

Chữ "hỗ trợ" rất quan trọng, nhất là ở y tế và tài chính. Trong thực tế, các bài toán dự báo và chẩn đoán thường kết hợp AI tạo sinh với các mô hình dự đoán chuyên biệt.

## 6. Giải thích chi tiết

### Năm việc cần quan tâm khi ứng dụng

```mermaid
flowchart TD
    A["Ứng dụng AI tạo sinh"] --> B["Hiểu khái niệm cốt lõi"]
    A --> C["Viết prompt tốt"]
    A --> D["Kiểm soát giới hạn và đạo đức"]
    A --> E["Tận dụng để đổi mới"]
    B --> F["Khả năng, giới hạn, công cụ và nền tảng"]
    E --> G["Gia tăng giá trị kinh doanh"]
```

**Hiểu khái niệm cốt lõi.** Bạn cần biết mô hình làm được gì, không làm được gì, và hiện có những mô hình, công cụ, nền tảng phổ biến nào. Nếu không, bạn dễ giao cho nó việc không hợp, ví dụ hỏi giá hàng tồn kho hôm nay khi nó không được nối với dữ liệu kho.

**Prompt engineering** (kỹ thuật viết yêu cầu cho AI). **Prompt** là nội dung bạn đưa vào để mô hình xử lý. Câu "viết email" cho kết quả chung chung. Câu "viết email xin dời họp sang chiều thứ Sáu, gửi đối tác, giọng lịch sự, dưới 100 từ" cho kết quả sát hơn nhiều. Thói quen tốt là nêu rõ mục đích, người đọc, ngữ cảnh, định dạng mong muốn, rồi đọc kết quả và chỉnh dần.

> [!TIP] Mẹo nhỏ
> Hãy coi kết quả đầu tiên là bản nháp. Nói rõ chỗ chưa đạt, ví dụ "ngắn hơn" hoặc "bỏ thuật ngữ", thường hiệu quả hơn viết lại yêu cầu từ đầu.

**Giới hạn và đạo đức.** Có các vấn đề chính sau:

- **Bias** (thiên lệch): dữ liệu huấn luyện lệch thì đầu ra có thể lệch, ví dụ mặc định một nghề chỉ dành cho một giới.
- **Quyền riêng tư và bảo mật**: thông tin khách hàng, mật khẩu, mã nguồn nội bộ dán vào công cụ công cộng có thể rời khỏi tầm kiểm soát của bạn.
- **Bản quyền**: nội dung sinh ra có thể giống tác phẩm đã có, và quyền sử dụng tùy điều khoản công cụ cùng luật áp dụng.
- **Deepfake**: ảnh, giọng nói hoặc video giả mạo người thật bằng AI. Người dùng có trách nhiệm không tạo và không lan truyền để lừa dối hay gây hại.
- **Hallucination** (ảo giác): mô hình đưa ra thông tin sai hoặc tự bịa nhưng viết rất thuyết phục.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu gộp deepfake và hallucination vào mục "cần tránh". Hai thứ khác nhau. Deepfake là việc con người có thể chọn không làm. Hallucination là lỗi của mô hình, không thể tắt hẳn bằng ý chí người dùng, nên phải giảm thiểu và kiểm chứng.

> [!WARNING] Cảnh báo sử dụng
> Văn phong tự tin không phải bằng chứng. Với số liệu, trích dẫn, tư vấn sức khỏe, pháp lý hay tài chính, hãy đối chiếu với nguồn đáng tin trước khi dùng.

**Tận dụng AI để đổi mới.** Lợi ích không chỉ là làm việc cũ nhanh hơn. Bạn có thể cải thiện quy trình, tạo sản phẩm mới, hoặc tích hợp AI vào chức năng chuyên môn như bán hàng, hỗ trợ khách hàng để tăng giá trị kinh doanh.

### Hiểu đúng hai chữ "tạo mới" và "suy nghĩ"

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Nói AI tạo sinh "không lấy từ tài liệu có sẵn" cần hiểu đúng mức. Mô hình thường sinh nội dung mới, nhưng nó học từ dữ liệu có sẵn và đôi khi lặp lại gần nguyên văn một số đoạn. Một số sản phẩm còn tìm tài liệu rồi đưa vào để mô hình trả lời. Tương tự, "mô phỏng tư duy" không có nghĩa là mô hình hiểu và suy nghĩ y như con người.

Vì vậy, AI tạo sinh hợp nhất với việc mà bạn kiểm tra được kết quả: bản nháp, gợi ý ý tưởng, tóm tắt tài liệu bạn đã có, đoạn mã có kiểm thử. Nó kém phù hợp khi một câu sai gây hậu quả lớn mà không ai rà lại.

## 7. Ví dụ minh họa

Giả sử chị Lan phụ trách một cửa hàng bán đồ gốm và cần gửi email báo khách rằng đơn hàng sẽ giao trễ. Chị muốn dùng ChatGPT.

**Bước 1. Xác định việc cần làm.** Đây là việc tạo văn bản mới, người đọc kiểm tra được dễ dàng. Lý do: hợp với AI tạo sinh.

**Bước 2. Lọc thông tin nhạy cảm.** Chị không dán tên, số điện thoại, địa chỉ của khách. Chị viết "quý khách" và điền tên sau. Lý do: bảo vệ quyền riêng tư.

**Bước 3. Viết prompt rõ ràng.**

```text
Viết email báo khách rằng đơn gốm sẽ giao trễ 3 ngày do men cần nung lại.
Giọng chân thành, không đổ lỗi, dưới 120 từ.
Đề nghị hai lựa chọn: chờ hàng hoặc hoàn tiền.
```

Lý do: có đủ mục đích, nguyên nhân, giọng văn, độ dài và nội dung bắt buộc.

**Bước 4. Kiểm tra bản nháp.** Chị rà xem số ngày trễ có đúng không và AI có tự thêm lời hứa nào không, chẳng hạn tặng mã giảm giá mà cửa hàng không có. Lý do: mô hình có thể bịa chi tiết nghe hợp lý.

**Bước 5. Chỉnh và gửi.** Chị sửa cho đúng giọng cửa hàng rồi tự bấm gửi. Lý do: người gửi chịu trách nhiệm về nội dung, không phải công cụ.

## 8. Thực hành

**Đề bài.** Giả sử một trung tâm dạy tiếng Anh muốn làm bốn việc:

1. Soạn bài đọc ngắn theo từng trình độ.
2. Dự đoán học viên nào có khả năng nghỉ học.
3. Tạo hình minh họa cho bộ thẻ từ vựng.
4. Tạo video dùng khuôn mặt và giọng nói giả của một người nổi tiếng để quảng cáo khi chưa xin phép.

Với mỗi việc, hãy cho biết nó có phải bài toán tạo sinh không, có nên làm không, và cần kiểm tra gì.

- [ ] Phân loại được từng việc là tạo sinh hay dự đoán.
- [ ] Nêu ít nhất một rủi ro cho mỗi việc.
- [ ] Đề xuất người hoặc cách kiểm tra đầu ra.
- [ ] Chỉ ra việc không nên làm và giải thích lý do.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. **Tạo sinh, nên làm.** Rủi ro là sai ngữ pháp, sai trình độ, nội dung thiên lệch. Giáo viên duyệt trước khi phát cho học viên.
2. **Dự đoán, không phải tạo nội dung mới.** Có thể làm bằng mô hình dự đoán. Rủi ro là lộ dữ liệu học viên và đánh giá thiên lệch. Cần giới hạn người xem dữ liệu, và chỉ dùng kết quả để hỗ trợ học viên, không để tự động loại ai.
3. **Tạo sinh, nên làm.** Rủi ro là hình không khớp từ, hoặc giống tác phẩm có bản quyền. Rà từng thẻ và đọc điều khoản sử dụng của công cụ.
4. **Tạo sinh, không nên làm.** Đây là deepfake mạo danh người thật, gây hiểu lầm cho người xem và có thể vi phạm pháp luật. Thay bằng nhân vật hư cấu, ghi rõ là do AI tạo.

</details>

## 9. Những lỗi thường gặp

- **Nhầm AI tạo sinh với mọi loại AI** — hãy nhìn đầu ra: nhãn hay con số là phân loại, dự đoán; nội dung mới như thư, ảnh, mã là tạo sinh.
- **Nhầm AI tạo sinh với công cụ tìm kiếm** — tìm kiếm chỉ đến tài liệu có sẵn, còn mô hình tạo sinh viết câu trả lời mới và có thể sai.
- **Nhầm câu trả lời trôi chảy với câu trả lời đúng** — độ mượt của câu chữ không nói gì về tính xác thực, cần đối chiếu.
- **Nhầm "AI hỗ trợ" với "AI quyết định thay"** — chẩn đoán, đầu tư, phát hành mã vẫn cần người có chuyên môn chịu trách nhiệm.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi câu vài dòng:

1. AI tạo sinh là gì, nếu phải giải thích cho một người thân không rành công nghệ?
2. Một việc bạn làm hằng tuần mà AI tạo sinh có thể hỗ trợ là gì, và bạn sẽ kiểm tra kết quả ra sao?
3. Trong các rủi ro đã học, rủi ro nào đáng lo nhất với công việc của bạn, vì sao?
4. "Nội dung được tạo mới" đúng đến mức nào, và giới hạn của cách nói đó là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào đúng nhất về AI tạo sinh?

A. Loại AI chỉ gắn nhãn cho dữ liệu đầu vào theo các nhóm định sẵn  
B. Loại AI có khả năng tạo ra nội dung mới như văn bản, ảnh, mã  
C. Loại công cụ tìm và trả về nguyên vẹn tệp đã lưu trong kho dữ liệu  
D. Loại phần mềm chỉ làm theo các quy tắc nếu và thì do người viết sẵn  

**Đáp án:** B. **Giải thích:** Điểm đặc trưng của AI tạo sinh là sinh ra nội dung mới. A mô tả bài toán phân loại, C mô tả lưu trữ và truy xuất, D mô tả hệ thống dựa trên luật viết tay.

### Câu 2

Công việc nào sau đây là ví dụ rõ nhất của AI tạo sinh?

A. Đánh dấu một email đến là thư rác hoặc thư thường dựa trên nội dung  
B. Ước lượng giá một căn nhà từ diện tích, vị trí và số phòng của nó  
C. Vẽ hình một chú mèo đội mũ len theo mô tả bằng chữ  
D. Sắp xếp danh sách khách hàng theo thứ tự bảng chữ cái của tên  

**Đáp án:** C. **Giải thích:** Vẽ hình theo mô tả là tạo ra nội dung mới. A là phân loại, B là dự đoán một con số, D là thao tác xử lý dữ liệu thông thường.

### Câu 3

Một lập trình viên muốn được gợi ý đoạn mã ngay trong trình soạn thảo. Công cụ nào được thiết kế cho việc này?

A. DALL-E, công cụ tạo hình ảnh từ mô tả bằng chữ  
B. Bộ lọc thư rác được tích hợp sẵn trong hộp thư công việc  
C. Công cụ sinh nhạc nền từ mô tả về phong cách mong muốn  
D. GitHub Copilot, trợ lý lập trình  

**Đáp án:** D. **Giải thích:** GitHub Copilot hỗ trợ tạo mã ngay trong môi trường lập trình. A dùng cho hình ảnh, B phân loại thư, C dùng cho âm thanh.

### Câu 4

Giả sử một chatbot trả lời rằng một cuốn sách có thật chứa một câu trích dẫn, nhưng câu đó hoàn toàn do chatbot bịa ra. Hiện tượng này gọi là gì?

A. Hallucination  
B. Deepfake giả mạo giọng nói và khuôn mặt  
C. Tự động hóa quy trình làm việc  
D. Prompt engineering  

**Đáp án:** A. **Giải thích:** Hallucination là khi mô hình đưa ra thông tin sai hoặc bịa đặt một cách thuyết phục. B là nội dung nghe nhìn giả mạo người thật, C là giao việc lặp lại cho máy, D là kỹ thuật viết yêu cầu cho AI.

### Câu 5

Những vấn đề nào cần cân nhắc về giới hạn và đạo đức khi dùng AI tạo sinh? (chọn nhiều)

A. Thiên lệch có trong dữ liệu huấn luyện  
B. Việc prompt nêu rõ định dạng và độ dài của kết quả mong muốn  
C. Quyền riêng tư, bảo mật và bản quyền  
D. Nguy cơ deepfake và thông tin bịa đặt  

**Đáp án:** A, C, D. **Giải thích:** Thiên lệch, riêng tư, bảo mật, bản quyền, deepfake và thông tin bịa đặt đều có thể gây hại. B là một thói quen viết prompt tốt, không phải rủi ro.

### Câu 6

Đúng hay sai: Vì AI tạo sinh tạo ra nội dung mới nên đầu ra của nó chắc chắn không bao giờ trùng với dữ liệu nó đã học.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mô hình thường sinh nội dung mới, nhưng nó học từ dữ liệu có sẵn và đôi khi lặp lại gần nguyên văn một số đoạn. Vì vậy vẫn cần lưu ý về bản quyền và dữ liệu riêng tư.

### Câu 7

Giả sử một phòng khám muốn dùng AI tạo sinh để hỗ trợ chẩn đoán. Cách triển khai nào hợp lý nhất?

A. Để AI gửi thẳng kết luận và đơn thuốc cho bệnh nhân nhằm rút ngắn thời gian chờ  
B. Dán toàn bộ hồ sơ có tên và địa chỉ bệnh nhân vào một chatbot công cộng để hỏi  
C. AI gợi ý khả năng cần xem xét, bác sĩ kiểm tra và kết luận  
D. Chỉ tin kết quả của AI khi câu trả lời được viết dài, chi tiết và giọng chắc chắn  

**Đáp án:** C. **Giải thích:** Trong y tế, AI đóng vai trò hỗ trợ và người có chuyên môn chịu trách nhiệm kết luận. A bỏ khâu kiểm tra, B làm lộ thông tin riêng tư, D lầm văn phong tự tin với độ chính xác.

### Câu 8

Câu hỏi tự luận ngắn: AI tạo sinh giúp nâng cao năng suất của cá nhân và của tổ chức như thế nào? Nêu mỗi cấp một ví dụ.

**Đáp án:** Với cá nhân, AI tạo sinh hỗ trợ viết nội dung, thiết kế và phân tích, ví dụ lập dàn ý cho một báo cáo. Với tổ chức, nó giúp tự động hóa quy trình và tối ưu luồng công việc, ví dụ soạn sẵn câu trả lời khách hàng để nhân viên duyệt.

## 12. Tóm tắt kiến thức

- AI tạo sinh là bước mở rộng của AI, tạo ra văn bản, hình ảnh, mã nguồn, âm thanh và video mới.
- Khác với phân loại hay dự đoán, đầu ra của nó là một nội dung; ChatGPT, DALL-E và GitHub Copilot là các ví dụ.
- Lợi ích gồm tăng năng suất, giảm việc lặp lại, làm sản phẩm nhanh hơn và tạo khác biệt cho thương hiệu.
- Ứng dụng trải rộng ở công nghệ thông tin, giải trí, giáo dục, tài chính và y tế.
- Cần hiểu khả năng và giới hạn, viết prompt rõ, và kiểm soát thiên lệch, riêng tư, bản quyền, deepfake, hallucination.
- Con người vẫn kiểm tra và chịu trách nhiệm về kết quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên tự đọc thêm: khái niệm Generative AI, Large Language Model, prompt engineering, hallucination; tài liệu chính thức của ChatGPT và GitHub Copilot; khung quản lý rủi ro AI của NIST (AI Risk Management Framework).

## 14. Bài học tiếp theo

[AI, học máy và học sâu](./02-ai-hoc-may-va-hoc-sau.md)

Bài tiếp theo đặt AI tạo sinh vào bức tranh chung, giúp bạn hiểu mô hình học từ dữ liệu như thế nào.
