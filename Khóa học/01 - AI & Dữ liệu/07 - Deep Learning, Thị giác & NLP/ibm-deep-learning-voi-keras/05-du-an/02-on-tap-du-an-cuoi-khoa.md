---
id: "ibm-keras--20"
title: "Ôn tập: Dự án cuối khóa"
description: "Hệ thống hóa quy trình phân loại và chú thích ảnh, đồng thời tự đánh giá lựa chọn mô hình và chất lượng kết quả."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "computer-vision", "image-captioning"]
objectives:
  - "Giải thích vai trò của transfer learning trong phân loại ảnh."
  - "So sánh đầu ra phân loại ảnh với chú thích ảnh."
  - "Liệt kê cách đánh giá và lỗi cần soát trong hai phần dự án."
  - "Vận dụng kiến thức để lập mẫu báo cáo dự án có thể kiểm tra lại."
prerequisites:
  - "Dự án cuối: phân loại và chú thích ảnh"
assessment: true
---

# Ôn tập: Dự án cuối khóa

> [!SUMMARY] Tóm tắt nhanh
> Dự án kết hợp phân loại ảnh bằng transfer learning với Keras và tạo chú thích bằng mô hình thị giác-ngôn ngữ huấn luyện sẵn. Bài ôn tập giúp bạn chọn đúng cách đánh giá, nhận ra lỗi và trình bày kết quả có trách nhiệm.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module cuối khóa đưa các kiến thức về mô hình học sâu vào một dự án thị giác máy tính có hai phần. Phần thứ nhất nhận ảnh và dự đoán nhãn lớp, chẳng hạn bê tông nứt hay không nứt, hoặc ảnh mèo hay chó. Phần thứ hai nhận ảnh và sinh một câu mô tả nội dung, chẳng hạn dùng mô hình BLIP đã huấn luyện sẵn từ Hugging Face. Hai phần cùng làm việc với ảnh nhưng trả lời hai câu hỏi khác nhau: “Ảnh thuộc lớp nào?” và “Ảnh có thể được mô tả ra sao?”.

Trong phần phân loại, **transfer learning** (học chuyển giao) tận dụng biểu diễn đã học từ một mô hình được huấn luyện trước, rồi điều chỉnh mô hình cho nhiệm vụ và dữ liệu mới. Cách này hữu ích khi ta muốn xây dựng bộ phân loại chuyên biệt mà không phải bắt đầu mọi trọng số từ đầu. Với Keras, người học tổ chức dữ liệu, tạo mô hình, huấn luyện hoặc tinh chỉnh, rồi đánh giá trên dữ liệu phù hợp.

Trong phần chú thích, mô hình thị giác-ngôn ngữ kết hợp thông tin hình ảnh với khả năng tạo văn bản để sinh mô tả. BLIP là một ví dụ về mô hình huấn luyện sẵn. Dự án tập trung vào quy trình sử dụng và kiểm tra đầu ra, không yêu cầu tự huấn luyện BLIP.

Bài ôn tập nối các quyết định đó thành quy trình hoàn chỉnh: xác định nhiệm vụ, chọn mô hình, đánh giá đúng loại đầu ra, kiểm tra lỗi và viết báo cáo để người khác hiểu cách làm cũng như giới hạn của kết quả.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích vì sao transfer learning phù hợp với bài toán phân loại ảnh bằng Keras.
- [ ] Phân biệt nhãn lớp do bộ phân loại dự đoán với câu mô tả do mô hình chú thích sinh ra.
- [ ] Chọn cách đánh giá và lỗi cần soát tương ứng với từng phần của dự án.
- [ ] Lập dàn ý báo cáo nêu dữ liệu, mô hình, quy trình, đánh giá, lỗi và giới hạn.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Bạn nên nhớ cách xây dựng bộ phân loại và cách hiểu các mô hình thị giác trước khi ôn dự án. Có thể xem lại [Mô hình phân loại với Keras](../03-keras/03-mo-hinh-phan-loai-voi-keras.md), [Mạng tích chập (CNN) với Keras](../04-cac-mo-hinh-hoc-sau/02-mang-tich-chap-cnn-voi-keras.md), và [Dùng mô hình huấn luyện sẵn](../04-cac-mo-hinh-hoc-sau/06-dung-mo-hinh-huan-luyen-san.md). Phần thực hiện dự án nằm trong [Dự án cuối: phân loại và chú thích ảnh](./01-du-an-cuoi-phan-loai-va-chu-thich-anh.md).

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
A["Ảnh và nhãn"] --> B["Phân loại bằng Keras"]
B --> C["Transfer learning"]
C --> D["Đánh giá phân loại"]
A --> E["Mô hình thị giác-ngôn ngữ"]
E --> F["BLIP huấn luyện sẵn"]
F --> G["Chú thích ảnh"]
D --> H["Soát lỗi và báo cáo"]
G --> H
```

Nhánh phân loại bắt đầu từ ảnh cùng nhãn mục tiêu, sau đó dùng Keras và transfer learning để dự đoán lớp. Nhánh chú thích đưa ảnh vào mô hình thị giác-ngôn ngữ huấn luyện sẵn để tạo văn bản mô tả. Kết quả của hai nhánh cần được kiểm tra theo tiêu chí khác nhau vì một bên dự đoán lớp, một bên tạo câu. Cuối cùng, báo cáo gom quy trình, cách đánh giá, lỗi phát hiện được và giới hạn của cả hai phần.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Image classification** (phân loại ảnh) | Nhiệm vụ gán ảnh vào một hoặc nhiều lớp đã định nghĩa trước. | Dự đoán ảnh bê tông thuộc lớp nứt hay không nứt. |
| **Transfer learning** (học chuyển giao) | Dùng kiến thức biểu diễn đã học trước để hỗ trợ một nhiệm vụ mới, thường bằng cách thay hoặc điều chỉnh phần phân loại. | Dùng mô hình ảnh huấn luyện trước rồi tinh chỉnh với ảnh công trình. |
| **Keras** (thư viện xây dựng mô hình học sâu) | Giao diện lập trình để định nghĩa, huấn luyện và đánh giá mô hình học sâu. | Tạo bộ phân loại ảnh với các lớp mô hình và quy trình huấn luyện Keras. |
| **Pretrained model** (mô hình huấn luyện sẵn) | Mô hình đã được huấn luyện trước trên dữ liệu của một nhiệm vụ hoặc mục tiêu học tập. | Dùng mô hình thị giác-ngôn ngữ có sẵn thay vì huấn luyện từ đầu. |
| **Vision-language model** (mô hình thị giác-ngôn ngữ) | Mô hình xử lý thông tin thị giác và ngôn ngữ để liên kết ảnh với văn bản. | BLIP nhận ảnh và tạo một câu chú thích. |
| **Image captioning** (chú thích ảnh) | Tạo câu văn mô tả nội dung nhìn thấy trong ảnh. | Mô tả ảnh có một con chó đang ngồi trên cỏ. |
| **BLIP** | Tên một họ mô hình thị giác-ngôn ngữ có thể dùng cho các tác vụ như chú thích ảnh. | Dùng BLIP của Hugging Face để sinh mô tả từ ảnh đầu vào. |
| **Evaluation** (đánh giá) | Quy trình đối chiếu đầu ra với mục tiêu và tiêu chí phù hợp để hiểu chất lượng mô hình. | Kiểm tra dự đoán lớp trên dữ liệu đánh giá và đọc các trường hợp sai. |
| **Error analysis** (phân tích lỗi) | Xem xét các dự đoán hoặc đầu ra không phù hợp để tìm kiểu lỗi, nguyên nhân khả dĩ và hướng cải thiện. | Kiểm tra ảnh tối, ảnh mờ hoặc chú thích nêu sai đối tượng. |
| **Report** (báo cáo) | Tài liệu ghi lại mục tiêu, dữ liệu, phương pháp, đánh giá, lỗi, kết quả và giới hạn của dự án. | Mô tả bộ ảnh, quy trình Keras, cách kiểm tra BLIP và ví dụ đầu ra. |

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu 2** dễ gây nhầm vì cả hai phần đều nhận ảnh. Hãy nhìn vào dạng đầu ra: bộ phân loại chọn trong tập lớp định trước, còn bộ chú thích sinh văn bản. Vì vậy, khi mục tiêu là “nứt/không nứt”, chọn mô hình phân loại; khi cần một câu mô tả nội dung, chọn mô hình thị giác-ngôn ngữ. Không chọn đáp án coi hai đầu ra là tương đương, vì một câu mô tả không tự động là nhãn lớp có cấu trúc.

**Câu 5** hỏi về kiểm tra chất lượng chú thích. Cách làm hợp lý là xem từng câu có mô tả đúng đối tượng và hành động quan trọng không, có bịa chi tiết hoặc bỏ sót điểm nổi bật không. Không thể lấy độ chính xác phân loại làm tiêu chí duy nhất cho một câu văn sinh tự do: chú thích có thể đúng ý nhưng khác cách diễn đạt, hoặc trôi chảy nhưng sai nội dung. Do đó, phải đánh giá đầu ra theo tiêu chí gắn với nhiệm vụ chú thích và kiểm tra thủ công các trường hợp đáng ngờ.

**Câu 8** kiểm tra vì sao cần phân tích lỗi sau khi đánh giá. Một con số tổng hợp có thể che khuất nhóm ảnh mà mô hình thường nhầm; xem ví dụ sai giúp phát hiện các điều kiện như ảnh mờ hoặc khác biệt dữ liệu. Tuy vậy, không nên khẳng định một nguyên nhân chỉ từ một trường hợp. Báo cáo nên ghi nhận lỗi quan sát được, nêu giả thuyết nguyên nhân một cách thận trọng và đề xuất kiểm tra thêm.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Phân loại ảnh và chú thích ảnh:** phân loại chọn nhãn trong tập lớp; chú thích tạo câu mô tả. Một ảnh có thể được xử lý bởi cả hai, nhưng tiêu chí thành công khác nhau.
- **Huấn luyện từ đầu và transfer learning:** huấn luyện từ đầu khởi tạo mô hình chưa có biểu diễn phù hợp; học chuyển giao tận dụng trọng số hoặc đặc trưng đã học. Transfer learning không có nghĩa là bỏ qua dữ liệu và đánh giá của nhiệm vụ mới.
- **Dùng mô hình huấn luyện sẵn và đảm bảo đúng:** mô hình sẵn giúp bắt đầu nhanh, nhưng đầu ra vẫn có thể sai, thiếu hoặc thiên lệch so với ảnh và mục tiêu cụ thể. Cần kiểm tra trên trường hợp sử dụng thật.
- **Đánh giá và phân tích lỗi:** đánh giá đo hoặc nhận định chất lượng theo tiêu chí; phân tích lỗi đào sâu các trường hợp thất bại để hiểu kiểu nhầm. Hai bước bổ trợ nhau.
- **Chú thích trôi chảy và chú thích chính xác:** câu nghe tự nhiên chưa chắc mô tả đúng ảnh. Hãy xác minh đối tượng, thuộc tính và hành động được nêu.
- **Kết quả và bằng chứng:** một ví dụ đẹp không chứng minh mô hình luôn tốt. Báo cáo cần nói rõ dữ liệu và cách đánh giá, đồng thời đưa ví dụ lỗi hoặc giới hạn.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Trong dự án phân loại ảnh bê tông nứt/không nứt, đầu ra phù hợp nhất của mô hình là gì?

A. Một nhãn lớp dự đoán trong hai lớp đã xác định  
B. Một đoạn giải thích nguyên nhân vật lý của vết nứt  
C. Một câu chuyện về công trình trong ảnh  
D. Một danh sách mọi vật thể có thể tồn tại ngoài khung hình  

**Đáp án:** A. **Giải thích:** Bộ phân loại chọn lớp mục tiêu. Mô hình không tự suy ra nguyên nhân vật lý (B), tạo chuyện (C) hay liệt kê vật thể ngoài ảnh (D).

### Câu 2

Điểm khác nhau chính giữa phân loại ảnh và chú thích ảnh là gì?

A. Phân loại luôn cần văn bản dài, còn chú thích chỉ trả về số lớp  
B. Phân loại dự đoán lớp định trước, còn chú thích sinh câu mô tả ảnh  
C. Hai tác vụ có cùng đầu ra, chỉ khác tên thư viện  
D. Chú thích chỉ dùng được khi ảnh đã có nhãn lớp  

**Đáp án:** B. **Giải thích:** Đầu ra phân loại là lớp trong tập đã định nghĩa, còn chú thích là văn bản. A đảo ngược dạng đầu ra; C và D khẳng định sai về bản chất tác vụ.

### Câu 3

Vì sao transfer learning có thể hữu ích khi tạo bộ phân loại ảnh bằng Keras?

A. Nó đảm bảo mọi ảnh mới được phân loại chính xác  
B. Nó loại bỏ nhu cầu đánh giá mô hình  
C. Nó tận dụng biểu diễn đã học trước để hỗ trợ nhiệm vụ mới  
D. Nó tự biến mọi bài toán thành chú thích ảnh  

**Đáp án:** C. **Giải thích:** Học chuyển giao tận dụng kiến thức biểu diễn đã học để khởi đầu hoặc hỗ trợ nhiệm vụ mới. Nó không bảo đảm chính xác tuyệt đối, không thay đánh giá và không đổi loại nhiệm vụ.

### Câu 4

Giả sử nhóm có bộ ảnh mèo và chó cùng nhãn. Nhóm muốn dùng Keras để xây dựng bộ dự đoán ảnh thuộc lớp nào. Cách tiếp cận nào phù hợp nhất?

A. Dùng BLIP để tạo câu mô tả rồi xem mọi câu là nhãn chuẩn  
B. Bỏ nhãn, chỉ viết báo cáo về số lượng ảnh  
C. Dùng mô hình sinh văn bản và không kiểm tra đầu ra  
D. Dùng quy trình phân loại ảnh, tận dụng transfer learning nếu phù hợp, rồi đánh giá dự đoán  

**Đáp án:** D. **Giải thích:** Mục tiêu là dự đoán một trong các lớp đã gán nhãn, nên quy trình phân loại Keras là phù hợp; transfer learning là lựa chọn có thể dùng và kết quả vẫn cần đánh giá. BLIP nhằm tạo chú thích (A, C), còn chỉ thống kê ảnh không giải quyết mục tiêu (B).

### Câu 5

Khi kiểm tra chú thích do mô hình sinh ra, nhóm nên làm gì? (chọn nhiều)

A. Xem câu có mô tả đúng nội dung quan trọng trong ảnh không  
B. Coi câu văn trôi chảy là bằng chứng chắc chắn rằng nội dung đúng  
C. Kiểm tra xem mô hình có nêu chi tiết không thấy được trong ảnh không  
D. Bỏ qua mọi trường hợp sai nếu mô hình là mô hình huấn luyện sẵn  

**Đáp án:** A, C. **Giải thích:** Cần kiểm tra độ phù hợp với ảnh và chi tiết có thể bị bịa hoặc không được hỗ trợ. Độ trôi chảy không bảo đảm chính xác (B), và mô hình huấn luyện sẵn vẫn có thể sai (D).

### Câu 6

Đúng hay sai: Dùng một mô hình huấn luyện sẵn đồng nghĩa với việc không cần đánh giá trên trường hợp sử dụng của dự án.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trọng số huấn luyện sẵn không bảo đảm mô hình phù hợp với dữ liệu hoặc mục tiêu mới. Vẫn cần đánh giá và kiểm tra lỗi.

### Câu 7

Giả sử một bộ phân loại nhìn chung có vẻ hữu ích nhưng thường nhầm ảnh tối. Việc xem các dự đoán sai đó thuộc bước nào?

A. Thay nhãn lớp bằng câu văn dài hơn  
B. Phân tích lỗi để nhận diện kiểu thất bại và đặt giả thuyết cần kiểm tra  
C. Xóa toàn bộ dữ liệu đánh giá  
D. Kết luận mô hình đã hiểu nguyên nhân vật lý của ảnh  

**Đáp án:** B. **Giải thích:** Phân tích lỗi xem các trường hợp sai để tìm kiểu lỗi và nguyên nhân khả dĩ. Các lựa chọn khác không giải quyết lỗi quan sát được hoặc đưa ra kết luận không có bằng chứng.

### Câu 8

Phần nào nên có trong báo cáo dự án để người đọc hiểu và xem xét kết quả? (chọn nhiều)

A. Mục tiêu và mô tả dữ liệu  
B. Chỉ một ví dụ đầu ra tốt nhất, không nói cách đánh giá  
C. Quy trình mô hình và cách đánh giá phù hợp  
D. Lỗi quan sát được, giới hạn và ví dụ minh họa liên quan  

**Đáp án:** A, C, D. **Giải thích:** Báo cáo cần nêu mục tiêu, dữ liệu, phương pháp, đánh giá, lỗi và giới hạn. Chỉ đưa ví dụ thuận lợi mà giấu quy trình (B) không đủ để hiểu kết quả.

### Câu 9

Đúng hay sai: Một chú thích nghe tự nhiên luôn mô tả chính xác những gì có trong ảnh.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Văn bản có thể trôi chảy nhưng nêu nhầm đối tượng, hành động hoặc chi tiết. Cần đối chiếu nội dung câu với ảnh.

### Câu 10

Giả sử dự án cần tạo một câu mô tả ảnh bằng mô hình huấn luyện sẵn. Phương án nào phù hợp nhất với phạm vi dự án?

A. Dùng BLIP như một ví dụ mô hình thị giác-ngôn ngữ và kiểm tra chú thích sinh ra  
B. Dùng đầu ra phân loại nứt/không nứt làm câu mô tả đầy đủ  
C. Tự khẳng định đã huấn luyện BLIP trên dữ liệu dự án dù không làm việc đó  
D. Bỏ ảnh đầu vào và yêu cầu Keras đoán nội dung  

**Đáp án:** A. **Giải thích:** BLIP là ví dụ mô hình thị giác-ngôn ngữ huấn luyện sẵn có thể dùng để tạo chú thích và cần kiểm tra đầu ra. B nhầm hai tác vụ; C mô tả sai quy trình; D không cung cấp đầu vào thị giác.

### Câu 11

Nêu hai khác biệt giữa phần phân loại ảnh bằng Keras và phần chú thích ảnh bằng mô hình thị giác-ngôn ngữ.

**Đáp án:** Phân loại dự đoán lớp trong tập lớp định trước, còn chú thích sinh câu mô tả. Phân loại thường được đối chiếu với nhãn lớp; chú thích cần kiểm tra câu có phản ánh đúng nội dung ảnh hay không.

### Câu 12

Vì sao báo cáo nên ghi cả lỗi và giới hạn, thay vì chỉ nêu kết quả tốt?

**Đáp án:** Lỗi và giới hạn cho người đọc biết mô hình có thể thất bại ở đâu và kết quả áp dụng đến mức nào. Chúng cũng gợi ý những kiểm tra hoặc cải thiện tiếp theo.

### Câu 13

Nêu một quy trình ngắn để đánh giá và rà soát một bộ phân loại ảnh trong dự án.

**Đáp án:** Xác định dữ liệu đánh giá và nhãn mục tiêu, chạy mô hình trên dữ liệu đó, đối chiếu dự đoán với nhãn, rồi xem các trường hợp sai để ghi nhận kiểu lỗi và giới hạn.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Dự án có hai phần: phân loại ảnh và sinh chú thích ảnh.
- Phân loại ảnh dự đoán một lớp đã định nghĩa, như nứt/không nứt hoặc mèo/chó.
- Transfer learning tận dụng biểu diễn đã học trước để hỗ trợ nhiệm vụ phân loại mới với Keras.
- Mô hình thị giác-ngôn ngữ huấn luyện sẵn như BLIP có thể nhận ảnh và sinh câu mô tả.
- Đánh giá phải phù hợp với đầu ra; câu trôi chảy không tự chứng minh chú thích chính xác.
- Phân tích các trường hợp sai giúp phát hiện kiểu lỗi và hình thành hướng kiểm tra tiếp.
- Báo cáo cần nói rõ mục tiêu, dữ liệu, phương pháp, cách đánh giá, lỗi, ví dụ và giới hạn.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là học chuyên sâu về CNN, RNN và Transformer (Deep Learning Specialization)).

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là học chuyên sâu về CNN, RNN và Transformer trong Deep Learning Specialization, đồng thời tiếp tục thực hành đánh giá mô hình trên dữ liệu phù hợp với từng nhiệm vụ.
