---
id: "ibm-keras--01"
title: "Deep Learning là gì và nơ-ron sinh học"
description: "Giải thích Deep Learning, nhận diện ứng dụng tiêu biểu và mô tả cách nơ-ron sinh học truyền tín hiệu để hiểu trực giác về mạng nơ-ron nhân tạo."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "neural-networks", "biology"]
objectives:
  - "Giải thích Deep Learning là gì và vì sao mạng nơ-ron là nền tảng của lĩnh vực này."
  - "Nêu các ứng dụng tiêu biểu của Deep Learning trong hình ảnh, âm thanh, ngôn ngữ và tự động hóa."
  - "Mô tả vai trò của soma, dendrite, axon và synapse trong quá trình truyền tín hiệu."
  - "So sánh trực giác giữa nơ-ron sinh học và nơ-ron nhân tạo, bao gồm vai trò của trọng số."
prerequisites:
  - "Khuyến nghị biết Python cơ bản và đại số, đạo hàm phổ thông"
assessment: true
---

# Deep Learning là gì và nơ-ron sinh học
> [!SUMMARY] Tóm tắt nhanh
> Deep Learning giúp máy học các mẫu phức tạp từ dữ liệu, từ ảnh và âm thanh đến ngôn ngữ. Hình dung đường đi của tín hiệu trong nơ-ron sinh học tạo trực giác ban đầu cho mạng nơ-ron nhân tạo.

## 1. Tổng quan
Deep Learning đã giúp giải quyết nhiều nhiệm vụ từng được xem là khó hoặc gần như bất khả thi với các cách lập trình thông thường. Nó là một lĩnh vực nổi bật trong Data Science vì có thể học biểu diễn hữu ích từ lượng lớn dữ liệu và hỗ trợ nhiều loại ứng dụng. Mạng nơ-ron là nền tảng thường dùng để xây dựng mô hình học sâu. Bài này mở đầu khóa bằng các ứng dụng và một phép so sánh trực giác với nơ-ron sinh học; các phép tính của nơ-ron nhân tạo sẽ được trình bày ở [Nơ-ron nhân tạo và lan truyền tiến](./02-no-ron-nhan-tao-va-lan-truyen-tien.md).

## 2. Mục tiêu học tập
- [ ] Giải thích Deep Learning là gì và vì sao mạng nơ-ron là nền tảng của lĩnh vực này.
- [ ] Nêu các ứng dụng tiêu biểu trong hình ảnh, âm thanh, ngôn ngữ và tự động hóa.
- [ ] Mô tả vai trò của soma, dendrite, axon và synapse trong việc truyền tín hiệu.
- [ ] So sánh trực giác giữa nơ-ron sinh học và nơ-ron nhân tạo, bao gồm trọng số.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Biết Python cơ bản và đại số, đạo hàm phổ thông sẽ giúp bạn thuận lợi hơn ở các phần sau, nhưng bài này giải thích đủ để học độc lập. Hai ý cần nhớ: dữ liệu là các quan sát mà mô hình nhận vào; một mô hình học máy tìm cách ánh xạ dữ liệu đầu vào thành kết quả. Chẳng hạn, đầu vào có thể là ảnh, còn kết quả là nhãn “mèo” hoặc “không phải mèo”.

## 4. Thử đoán trước
1. Vì sao một hệ thống nhận diện ảnh có thể cần học mẫu thay vì chỉ dùng một danh sách quy tắc viết tay?
2. Bộ phận nào của nơ-ron sinh học nhận tín hiệu, và bộ phận nào truyền tín hiệu đi?
3. Khi một kết nối synapse mạnh hơn, điều đó có thể gợi ý gì về việc học?

## 5. Kiến thức cốt lõi

### 5.1. Deep Learning và mạng nơ-ron
**Deep Learning** (học sâu) là nhánh của học máy sử dụng mạng nơ-ron có nhiều lớp để học các mẫu và biểu diễn từ dữ liệu. “Sâu” nói đến nhiều tầng xử lý nối tiếp, không có nghĩa là máy suy nghĩ giống con người. Các tầng biến đổi đầu vào dần dần: với ảnh, một tầng có thể phản ứng với các nét đơn giản, còn tầng khác kết hợp chúng thành bộ phận hoặc cấu trúc lớn hơn.

**Neural network** (mạng nơ-ron) là mô hình gồm các đơn vị tính toán nhân tạo được nối với nhau. Trong học sâu, dữ liệu đi qua các đơn vị và lớp để tạo dự đoán; quá trình học điều chỉnh các tham số kết nối sao cho dự đoán phù hợp hơn với ví dụ huấn luyện. Chi tiết về phép tính và cách dữ liệu đi qua mạng sẽ được học ở bài kế tiếp.

### 5.2. Vì sao Deep Learning được quan tâm?
Nhiều dự án trước đây khó thực hiện nay đã thành hiện thực nhờ tiến bộ về dữ liệu, phần cứng và thuật toán. Deep Learning cũng đang dẫn dắt nhiều hướng trong Data Science, đặc biệt ở các nhiệm vụ mà dữ liệu thô phức tạp như ảnh, âm thanh hoặc văn bản. Tuy nhiên, “đang dẫn dắt” không có nghĩa là phù hợp với mọi bài toán: mô hình cần dữ liệu thích hợp, tài nguyên tính toán và cách đánh giá đúng mục tiêu.

### 5.3. Một số ứng dụng tiêu biểu
- **Convolutional neural network (CNN)** (mạng nơ-ron tích chập) có thể học đặc trưng không gian trong ảnh, ví dụ biến ảnh đen trắng thành ảnh được tô màu.
- **Recurrent neural network (RNN)** (mạng nơ-ron hồi quy) từng được dùng cho dữ liệu tuần tự, chẳng hạn sinh chữ viết tay theo chuỗi nét.
- Đồng bộ khẩu hình với âm thanh, còn gọi là **speech enactment** trong ghi chú khóa học, là hướng tạo hoặc điều chỉnh chuyển động miệng khớp với lời nói.
- Các ứng dụng khác gồm dịch máy từ nội dung trong ảnh, thêm âm thanh cho phim câm, phân loại ảnh, phát hiện đối tượng, xe tự lái, chatbot và tạo ảnh từ văn bản (**text-to-image**).

Danh sách này cho thấy Deep Learning không chỉ phân loại. Mô hình có thể nhận biết, dự đoán, tạo nội dung hoặc kết hợp nhiều loại dữ liệu. Các kiến trúc cụ thể như CNN, RNN, LSTM và Transformer sẽ có bài riêng trong khóa.

### 5.4. Nơ-ron sinh học
**Neuron** (nơ-ron) là tế bào thần kinh chuyên tiếp nhận và truyền tín hiệu. **Soma** (thân nơ-ron) chứa nhân tế bào và là nơi các tín hiệu được kết hợp. **Dendrite** (sợi nhánh) nhận tín hiệu từ các nơ-ron khác. **Axon** (sợi trục) dẫn tín hiệu đi khỏi thân tế bào. **Synapse** (khớp thần kinh) là vùng kết nối để tín hiệu ảnh hưởng đến nơ-ron kế tiếp.

Có thể hình dung đường đi cơ bản như sau:

```mermaid
flowchart LR
A["Dendrite nhận tín hiệu"] --> B["Soma kết hợp tín hiệu"]
B --> C["Axon truyền tín hiệu"]
C --> D["Synapse tác động nơ-ron kế tiếp"]
```

### 5.5. Tín hiệu và học tập
Dendrite nhận các tín hiệu từ những nơ-ron khác. Soma kết hợp các tín hiệu này; nếu nơ-ron phát tín hiệu, axon truyền tín hiệu đến các synapse. Tại đó, tín hiệu có thể ảnh hưởng đến nơ-ron kế tiếp. Đây là sơ đồ đơn giản hóa để nắm luồng thông tin, không phải mô tả đầy đủ mọi cơ chế điện hóa của não.

Khi một đường dẫn thần kinh được kích hoạt lặp lại, các synapse liên quan có thể mạnh lên. Trực giác này giúp giải thích vì sao kết nối giữa tế bào thần kinh có liên quan đến học tập. Dù vậy, học của não và tối ưu tham số trong mạng nhân tạo là hai quá trình khác nhau; sự tương đồng ở đây chỉ ở mức gợi ý.

### 5.6. Nơ-ron nhân tạo và phép so sánh
**Artificial neuron** (nơ-ron nhân tạo) là đơn vị tính toán trong mạng. Nó nhận các giá trị đầu vào, kết hợp chúng bằng các tham số, rồi tạo đầu ra. Ta có thể so sánh đầu vào với tín hiệu đến dendrite, phép kết hợp với soma, đầu ra với tín hiệu được truyền qua axon, và trọng số kết nối với độ mạnh tương đối của synapse.

**Weight** (trọng số) là tham số biểu thị mức ảnh hưởng của một đầu vào đến phép tính của nơ-ron nhân tạo. Trọng số lớn hơn về độ lớn thường làm đầu vào tương ứng có ảnh hưởng mạnh hơn, nhưng ảnh hưởng còn phụ thuộc dấu và cách tính. Đây không phải synapse sinh học theo nghĩa đen; mạng nhân tạo là mô hình toán học lấy cảm hứng một phần từ hệ thần kinh.

| Khía cạnh | Nơ-ron sinh học | Nơ-ron nhân tạo |
|---|---|---|
| Nhận tín hiệu | Dendrite | Giá trị đầu vào |
| Kết hợp | Soma xử lý các tín hiệu | Phép tính trên đầu vào và trọng số |
| Truyền ra | Axon đưa tín hiệu đến synapse | Giá trị đầu ra chuyển sang đơn vị khác |
| Mức ảnh hưởng | Độ mạnh của synapse | Trọng số được học hoặc khởi tạo |
| Bản chất | Tế bào sống, cơ chế sinh học phong phú | Đơn vị tính toán trừu tượng |

## 6. Giải thích chi tiết
Vì sao mạng nhiều lớp hữu ích? Dữ liệu thực tế thường không được mô tả bằng một quy tắc đơn giản. Trong ảnh, cùng một vật thể có thể xuất hiện ở nhiều góc, kích thước hoặc ánh sáng. Thay vì viết quy tắc riêng cho mọi trường hợp, mạng có thể điều chỉnh tham số dựa trên ví dụ để học các mẫu có ích. Nhiều lớp cho phép mô hình kết hợp những mẫu đơn giản thành biểu diễn phức tạp hơn. Điều đó không bảo đảm mô hình luôn đúng: dữ liệu đại diện kém, nhãn sai hoặc mục tiêu đánh giá không phù hợp vẫn có thể làm kết quả yếu.

Mạng nơ-ron làm nền tảng cho Deep Learning vì các đơn vị tính toán có thể được ghép thành nhiều tầng và huấn luyện đồng thời. Tên “nơ-ron” gợi liên tưởng tới sinh học, nhưng không nên suy ra rằng một đơn vị nhân tạo hoạt động như một tế bào thật. Tế bào thần kinh có động lực học, hóa học và cấu trúc phức tạp hơn nhiều so với một phép tính số.

> [!TIP] Tạo trực giác
> Khi đọc sơ đồ một mạng, hãy lần theo hướng dữ liệu: đầu vào đi vào đâu, được biến đổi ở đâu, rồi đầu ra có ý nghĩa gì. Cách nhìn này hữu ích trước khi học công thức.

Ứng dụng được chọn tùy cấu trúc dữ liệu và mục tiêu. CNN phù hợp với nhiều tác vụ ảnh; RNN xử lý dữ liệu có thứ tự theo thời gian hoặc vị trí; mô hình ngôn ngữ có thể hỗ trợ chatbot hay tạo ảnh từ mô tả. Đây là liên hệ khái quát, không phải quy tắc rằng chỉ một kiến trúc mới giải được một nhiệm vụ. Kiến trúc và công cụ thay đổi theo bài toán, dữ liệu và cách triển khai.

> [!WARNING] Tránh nhân hóa
> Mạng nơ-ron không “hiểu” hoặc “nhớ” theo cùng nghĩa với con người chỉ vì tên gọi giống sinh học. Hãy mô tả nó bằng dữ liệu, phép biến đổi và tham số khi phân tích hành vi.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn phân loại ảnh có chứa mèo hay không. Họ có nhiều ảnh đã được gắn nhãn và muốn mô hình học từ ví dụ.

1. **Xác định đầu vào và đầu ra.** Đầu vào là ảnh; đầu ra là một trong hai nhãn. Việc xác định rõ giúp tránh nhầm phân loại với tạo ảnh.
2. **Chọn cách biểu diễn phù hợp.** Ảnh gồm nhiều điểm ảnh có quan hệ vị trí. Một mạng phù hợp cho ảnh có thể học các mẫu từ những vùng lân cận thay vì chỉ xem các giá trị như một danh sách rời rạc.
3. **Học các mẫu.** Trong mạng nhiều lớp, các phép biến đổi ban đầu có thể phản ứng với cạnh hoặc nét; các tầng sau kết hợp chúng thành hình dạng lớn hơn. Đây là trực giác, không khẳng định mỗi tầng học đúng một loại đặc trưng cố định.
4. **Tạo dự đoán.** Mô hình đưa ra nhãn dựa trên các mẫu đã học. Trọng số kết nối quyết định mức đóng góp của tín hiệu đầu vào trong các phép tính.
5. **Kiểm tra giới hạn.** Nếu ảnh mới khác xa ví dụ đã dùng, chẳng hạn góc chụp hoặc điều kiện sáng khác, dự đoán có thể sai. Cần đánh giá bằng dữ liệu phù hợp trước khi sử dụng thực tế.

Phép so sánh sinh học giúp nhớ luồng: tín hiệu nhận vào, được kết hợp, rồi truyền tiếp. Nó không giải thích đầy đủ cách mô hình học; phần đó cần hiểu hàm mất mát và thuật toán tối ưu ở các bài sau.

## 8. Thực hành
**Bài tự làm:** Một ứng dụng cần nhận diện đối tượng trong ảnh và chatbot trả lời câu hỏi bằng văn bản. Hãy ghi loại dữ liệu đầu vào, kết quả đầu ra, một lý do mạng nơ-ron có thể hữu ích, rồi vẽ luồng truyền tín hiệu của nơ-ron sinh học bằng bốn nhãn.

- [ ] Nêu đúng đầu vào và đầu ra cho cả hai ứng dụng.
- [ ] Phân biệt nhiệm vụ nhận diện đối tượng với nhiệm vụ tạo câu trả lời.
- [ ] Sắp đúng thứ tự dendrite, soma, axon và synapse.
- [ ] Giải thích vì sao trọng số chỉ tương tự một phần với độ mạnh synapse.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Ứng dụng ảnh nhận ảnh làm đầu vào và trả nhãn hoặc vị trí đối tượng; chatbot nhận văn bản và tạo câu trả lời. Mạng nơ-ron hữu ích vì có thể học mẫu phức tạp từ ví dụ. Luồng sinh học là dendrite nhận tín hiệu, soma kết hợp, axon truyền đi và synapse tác động đến nơ-ron kế tiếp. Trọng số là tham số toán học điều chỉnh ảnh hưởng của đầu vào, không phải cấu trúc synapse sống.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Deep Learning với mọi loại học máy** — Deep Learning là một nhánh dùng mạng nơ-ron nhiều lớp; không phải mọi mô hình học máy đều là mạng sâu.
- **Nhầm nơ-ron nhân tạo với tế bào thần kinh** — nơ-ron nhân tạo là đơn vị tính toán trừu tượng; phép so sánh với soma hay synapse chỉ giúp tạo trực giác.
- **Nhầm trọng số với tín hiệu đầu vào** — đầu vào là giá trị được nhận, còn trọng số là tham số định mức ảnh hưởng của giá trị đó trong phép tính.
- **Nhầm học sâu luôn tốt hơn cách khác** — hiệu quả phụ thuộc bài toán, dữ liệu, tài nguyên và cách đánh giá; độ phức tạp cao không tự bảo đảm kết quả tốt.

## 10. Giải thích bằng lời của bạn
Hãy viết câu trả lời ngắn cho bốn gợi ý sau vào ghi chú cá nhân:
1. Deep Learning học gì từ dữ liệu, và mạng nơ-ron nhiều lớp đóng vai trò nào?
2. Kể tên hai ứng dụng thuộc hai loại dữ liệu khác nhau và mô tả đầu vào, đầu ra của chúng.
3. Nơ-ron sinh học truyền tín hiệu qua những bộ phận nào, theo thứ tự ra sao?
4. Trọng số gợi nhớ đến đặc điểm nào của synapse, và vì sao hai thứ không đồng nhất?

## 11. Câu hỏi ôn tập

### Câu 1
Deep Learning thường được nhận diện qua đặc điểm nào?

A. Dùng mạng nơ-ron nhiều lớp để học mẫu từ dữ liệu  
B. Chỉ áp dụng các quy tắc do con người viết cho từng trường hợp  
C. Luôn cần dữ liệu ảnh và không xử lý được văn bản  
D. Mô phỏng đầy đủ mọi cơ chế của não người  

**Đáp án:** A. **Giải thích:** Deep Learning thường dùng mạng nơ-ron nhiều lớp; nó không chỉ dựa vào quy tắc viết tay, không giới hạn ở ảnh và không mô phỏng đầy đủ bộ não.

### Câu 2
Bộ phận nào của nơ-ron sinh học chủ yếu nhận tín hiệu từ nơ-ron khác?

A. Axon  
B. Dendrite  
C. Soma  
D. Synapse  

**Đáp án:** B. **Giải thích:** Dendrite nhận tín hiệu. Axon truyền tín hiệu đi, soma kết hợp tín hiệu, còn synapse là vùng kết nối ảnh hưởng đến nơ-ron kế tiếp.

### Câu 3
Vai trò phù hợp nhất của trọng số trong nơ-ron nhân tạo là gì?

A. Ghi lại tên của từng lớp trong mạng  
B. Đại diện cho nhãn đúng của một ảnh  
C. Điều chỉnh mức ảnh hưởng của đầu vào trong phép tính  
D. Thay thế dữ liệu đầu vào bằng một từ mô tả  

**Đáp án:** C. **Giải thích:** Trọng số là tham số kiểm soát ảnh hưởng của đầu vào; nó không phải tên lớp, nhãn hay từ mô tả.

### Câu 4
Những ứng dụng nào có thể thuộc Deep Learning? (chọn nhiều)

A. Tô màu ảnh đen trắng bằng mô hình học từ ảnh  
B. Đồng bộ chuyển động khẩu hình với âm thanh  
C. Sinh chuỗi nét chữ viết tay  
D. Phát hiện đối tượng trong ảnh cho xe tự lái  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn đều là ứng dụng tiêu biểu được nêu: xử lý ảnh, đồng bộ âm thanh và khẩu hình, sinh chữ viết tay, và phát hiện đối tượng.

### Câu 5
Đúng hay sai: Trong nơ-ron sinh học, soma kết hợp tín hiệu nhận được trước khi axon truyền tín hiệu đi.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Luồng khái quát là dendrite nhận, soma kết hợp, axon truyền tín hiệu đến synapse.

### Câu 6
Synapse có vai trò nào trong luồng truyền tín hiệu giữa các nơ-ron?

A. Chứa nhân của nơ-ron và kết hợp mọi tín hiệu  
B. Nhận ảnh thô để mô hình phân loại  
C. Dẫn tín hiệu dọc theo chiều dài sợi trục  
D. Là vùng kết nối nơi tín hiệu tác động đến nơ-ron kế tiếp  

**Đáp án:** D. **Giải thích:** Synapse là vùng kết nối với nơ-ron kế tiếp. Soma chứa nhân và kết hợp tín hiệu; axon dẫn tín hiệu; nhận ảnh là khái niệm đầu vào của mô hình nhân tạo.

### Câu 7
Vì sao không nên xem trọng số là synapse sinh học theo nghĩa đen?

**Đáp án:** Trọng số là tham số toán học điều chỉnh mức ảnh hưởng của đầu vào trong một đơn vị tính toán. Synapse là một vùng kết nối sinh học với cơ chế phức tạp hơn, nên hai khái niệm chỉ tương tự ở mức trực giác.

## 12. Tóm tắt kiến thức
- Deep Learning dùng mạng nơ-ron nhiều lớp để học mẫu và biểu diễn từ dữ liệu.
- Ứng dụng có thể gồm tô màu ảnh, đồng bộ khẩu hình với âm thanh, sinh chữ viết tay, dịch máy, phân loại, phát hiện đối tượng, xe tự lái, chatbot và tạo ảnh từ văn bản.
- Dendrite nhận tín hiệu, soma kết hợp, axon truyền tín hiệu và synapse tác động đến nơ-ron tiếp theo.
- Hoạt động lặp lại có thể làm synapse liên quan mạnh hơn, tạo trực giác về vai trò kết nối trong học tập.
- Nơ-ron nhân tạo và trọng số gợi liên tưởng đến nơ-ron sinh học, nhưng chỉ là mô hình tính toán chứ không phải bản sao tế bào sống.

## 13. Tài liệu tham khảo
- Introduction to Deep Learning & Neural Networks with Keras (IBM)
- Artificial Neural Networks
- Synaptic Plasticity

## 14. Bài học tiếp theo
Tiếp tục với [Nơ-ron nhân tạo và lan truyền tiến](./02-no-ron-nhan-tao-va-lan-truyen-tien.md) để thấy tín hiệu đầu vào được kết hợp thành dự đoán như thế nào trong một mạng nhân tạo.
