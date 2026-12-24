---
id: "dl3--01"
title: "Chiến lược học máy và tính trực giao"
description: "Sau bài này, bạn biết chẩn đoán một hệ thống học máy đang yếu ở khâu nào và chọn đúng nhóm biện pháp để cải thiện khâu đó."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "truc-giao-hoa", "chan-doan-mo-hinh"]
objectives:
  - "Giải thích chiến lược học máy là gì và vì sao chọn sai hướng cải thiện gây tốn thời gian"
  - "Giải thích tính trực giao qua ví dụ núm chỉnh TV và bộ điều khiển xe hơi"
  - "Liệt kê bốn mức hiệu suất cần đạt và biện pháp tương ứng với từng mức"
  - "Vận dụng chẩn đoán theo thứ tự để chọn hướng cải thiện cho một tình huống cụ thể"
prerequisites:
  - "Khuyến nghị biết Python, NumPy cơ bản và đại số tuyến tính, đạo hàm phổ thông"
assessment: true
---

# Chiến lược học máy và tính trực giao

> [!SUMMARY] Tóm tắt nhanh
> Khi mô hình chưa đủ tốt, bạn thường có rất nhiều ý tưởng nhưng không đủ thời gian để thử hết. Bài này giúp bạn xác định khâu đang yếu, rồi chỉnh đúng "núm" dành cho khâu đó.

## 1. Tổng quan

Xây được một mô hình chạy được mới là bước đầu. Phần khó hơn là làm cho nó đủ tốt để dùng thật, khi có hàng chục hướng cải thiện đều nghe hợp lý. **Machine learning strategy** (chiến lược học máy) là cách phân tích để quyết định nên làm gì tiếp theo. Bài mở đầu khóa này giới thiệu nguyên tắc nền tảng cho việc đó: **orthogonalization** (trực giao hóa). Các bài sau sẽ dùng lại nguyên tắc này khi bàn về chỉ số đánh giá, phân tích lỗi và dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích chiến lược học máy là gì và vì sao chọn sai hướng cải thiện gây tốn thời gian.
- [ ] Giải thích tính trực giao qua ví dụ núm chỉnh TV và bộ điều khiển xe hơi.
- [ ] Liệt kê bốn mức hiệu suất cần đạt và biện pháp tương ứng với từng mức.
- [ ] Vận dụng chẩn đoán theo thứ tự để chọn hướng cải thiện cho một tình huống cụ thể.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa nên không có bài trước. Bạn nên biết Python, NumPy cơ bản, đại số tuyến tính và đạo hàm phổ thông, nhưng bài giải thích đủ để bạn học độc lập.

Hai điều cần nhớ:

- Dữ liệu thường được chia thành ba phần. **Training set** (tập huấn luyện) để mô hình học tham số. **Dev set** (tập phát triển) để so sánh các phương án và chọn siêu tham số. **Test set** (tập kiểm tra) để đánh giá lần cuối.
- **Overfitting** (quá khớp) là khi mô hình làm tốt trên dữ liệu đã dùng để học nhưng kém hẳn trên dữ liệu mới.

## 4. Thử đoán trước

1. Bộ phân loại ảnh mèo đạt độ chính xác 90% nhưng ứng dụng cần cao hơn. Bạn sẽ thu thập thêm ảnh ngay, hay cần biết thêm điều gì trước?
2. Vì sao lái xe bằng vô lăng và chân ga riêng biệt lại dễ hơn lái bằng một cần gạt điều khiển cả hai?
3. Mô hình làm rất tốt trên tập huấn luyện nhưng kém trên tập phát triển. Dùng mạng lớn hơn có phải là việc nên làm đầu tiên không?

## 5. Kiến thức cốt lõi

### 5.1. Chiến lược học máy là gì

Chiến lược học máy là phương pháp phân tích để xác định hướng đi tốt nhất khi cải thiện một hệ thống. Nó phục vụ ba việc:

- Chọn những cách tiếp cận có khả năng mang lại lợi ích lớn.
- Tránh tốn thời gian vào những cách không giúp gì.
- Định hướng quy trình phát triển để đạt kết quả tốt với chi phí thấp.

Giả sử bạn đang làm hệ thống nhận diện mèo. Sau một thời gian, độ chính xác đạt 90%, nhưng ứng dụng đòi hỏi cao hơn. Các ý tưởng có thể chia thành ba nhóm.

| Nhóm ý tưởng | Việc cụ thể |
|---|---|
| Thêm dữ liệu | Tăng số ảnh huấn luyện; bổ sung mèo ở nhiều tư thế; mở rộng **negative examples** (mẫu âm, tức ảnh không có mèo) để mô hình phân biệt mèo với vật khác |
| Điều chỉnh cách huấn luyện | Tăng số epoch để mô hình hội tụ tốt hơn; thử **Adam**, **RMSprop** hoặc **SGD** có momentum |
| Thay đổi mạng và siêu tham số | Dùng mạng lớn hơn hoặc nhỏ hơn tùy độ phức tạp bài toán; thêm **dropout** hoặc **L2 regularization**; đổi số đơn vị ẩn, hàm kích hoạt (ReLU, tanh), batch size |

Vấn đề không phải là thiếu ý tưởng, mà là có quá nhiều. Theo tài liệu khóa học, có trường hợp một nhóm dành 6 tháng thu thập dữ liệu mới mà độ chính xác chỉ tăng 0,5%. Chiến lược tốt giúp bạn kiểm tra nhanh ý tưởng nào đáng thử, loại sớm hướng ít tiềm năng và dồn sức vào hướng triển vọng.

### 5.2. Trực giao hóa

Một hệ thống học máy có rất nhiều thứ để chỉnh, trong đó có nhiều **hyperparameters** (siêu tham số). Người làm học máy hiệu quả thường biết rõ: muốn đạt tác dụng nào thì chỉnh thứ gì.

Trực giao hóa là tổ chức các điều khiển sao cho mỗi điều khiển chủ yếu tác động đến một mục tiêu, ít làm xáo trộn mục tiêu khác. Chữ "trực giao" gợi đến hai trục vuông góc: đi dọc theo trục này thì tọa độ trên trục kia không đổi.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học dịch "orthogonalization" là "chính quy hóa". Thuật ngữ đúng là **trực giao hóa**. "Chính quy hóa" là **regularization**, tức nhóm kỹ thuật giảm quá khớp như L2 hay dropout. Đây là hai khái niệm khác nhau.

### 5.3. Hai ví dụ đời thường

**Chiếc TV cũ.** TV đời cũ có nhiều núm: chỉnh chiều cao hình, độ rộng, độ méo hình thang, dịch hình sang trái hoặc phải, và xoay hình. Kỹ sư thiết kế để mỗi núm chỉ đổi một yếu tố. Nếu một núm vừa đổi chiều cao, vừa đổi độ rộng, vừa xoay hình, bạn gần như không thể căn được khung hình vừa ý.

**Chiếc xe hơi.** Xe có ba bộ điều khiển chính:

| Bộ điều khiển | Tác dụng |
|---|---|
| Vô lăng | Hướng đi, rẽ trái hoặc phải |
| Chân ga | Tăng tốc |
| Phanh | Giảm tốc |

Tài xế dễ hiểu và dễ điều khiển vì mỗi bộ phận có việc riêng. Nếu thay bằng một cần gạt trộn cả góc lái lẫn tốc độ, việc lái xe khó hơn rất nhiều.

### 5.4. Bốn mức cần đạt và các "núm" tương ứng

Một hệ thống học máy tốt cần lần lượt làm tốt ở bốn nơi: tập huấn luyện, tập phát triển, tập kiểm tra và thế giới thực. Mỗi nơi có nhóm biện pháp riêng.

```mermaid
flowchart TD
    A["Khớp tốt tập huấn luyện?"] -->|"Chưa"| B["Mạng lớn hơn hoặc tối ưu tốt hơn"]
    A -->|"Rồi"| C["Tốt trên tập dev?"]
    C -->|"Chưa"| D["Chính quy hóa hoặc thêm dữ liệu huấn luyện"]
    C -->|"Rồi"| E["Tốt trên tập test?"]
    E -->|"Chưa"| F["Mở rộng tập dev"]
    E -->|"Rồi"| G["Tốt trong thực tế?"]
    G -->|"Chưa"| H["Xem lại dữ liệu dev, test và hàm mất mát"]
    G -->|"Rồi"| I["Đạt yêu cầu"]
```

| Mức | Dấu hiệu có vấn đề | Biện pháp chính |
|---|---|---|
| Tập huấn luyện | Chưa đạt mức chấp nhận được | Tăng kích thước mạng; dùng thuật toán tối ưu tốt hơn như Adam |
| Tập phát triển | Tốt trên train, kém trên dev | Chính quy hóa (L1, L2, dropout, data augmentation); thêm dữ liệu huấn luyện |
| Tập kiểm tra | Tốt trên dev, kém trên test | Mở rộng tập dev để đại diện tốt hơn |
| Thế giới thực | Tốt trên test, người dùng vẫn không hài lòng | Xem lại hàm mất mát, cách đo và phân phối dữ liệu; thu thập dữ liệu thực tế |

**Data augmentation** (tăng cường dữ liệu) là tạo thêm mẫu huấn luyện bằng các biến đổi giữ nguyên nhãn, chẳng hạn lật ngang hoặc cắt nhẹ ảnh mèo.

## 6. Giải thích chi tiết

### 6.1. Vì sao phải đi theo thứ tự

Bốn mức trên là một chuỗi điều kiện. Nếu mô hình chưa khớp được dữ liệu nó đã thấy, bạn khó mong nó làm tốt trên dữ liệu chưa thấy. Vì vậy hãy giải quyết tập huấn luyện trước, rồi mới đến dev, test và thực tế.

"Mức chấp nhận được" trên tập huấn luyện tùy từng bài toán. Với một số việc, nó nghĩa là gần bằng khả năng của con người. Bài So với hiệu suất cấp độ con người sẽ bàn kỹ cách đặt mốc này.

### 6.2. Từ triệu chứng đến nguyên nhân

Kém trên tập huấn luyện thường gọi là **bias** cao (độ chệch cao). Khoảng cách lớn giữa train và dev, khi hai tập cùng phân phối, thường là **variance** cao (phương sai cao), tức quá khớp. Nếu hai tập khác phân phối, khoảng cách đó còn có thể do chính sự khác biệt dữ liệu. Trường hợp này được học riêng ở bài Khi train và dev/test khác phân phối.

Khi mô hình tốt trên dev nhưng kém trên test, khả năng cao là bạn đã quá khớp vào tập dev. Bạn chọn siêu tham số nhiều lần dựa trên dev, nên dần chọn trúng những phương án hợp riêng với các mẫu trong đó. Tập dev lớn hơn làm cho việc "gặp may" như vậy khó xảy ra hơn.

Khi mô hình tốt trên test nhưng kém ngoài thực tế, có hai nghi phạm. Một là **cost function** (hàm mất mát) hoặc chỉ số đánh giá không phản ánh đúng điều người dùng cần. Hai là dữ liệu dùng để huấn luyện và đánh giá không giống dữ liệu thật.

> [!WARNING] Đừng chỉ huấn luyện lại
> Nếu tập dev và test không giống dữ liệu thực tế, việc huấn luyện lại là chưa đủ. Bạn cần đưa dữ liệu thực tế vào dev và test, nếu không điểm số vẫn đo sai mục tiêu.

### 6.3. Khi một núm chỉnh hai thứ

**Early stopping** (dừng sớm) là ngừng huấn luyện khi kết quả trên tập dev bắt đầu xấu đi. Nó tác động cùng lúc lên hai mục tiêu: dừng càng sớm thì mô hình càng khớp tập huấn luyện kém hơn, đồng thời khả năng tổng quát hóa trên dev cũng thay đổi. Bạn khó chỉnh riêng từng mục tiêu, nên đây là một núm kém trực giao.

Điều đó không có nghĩa dừng sớm là sai. Nó vẫn là kỹ thuật được dùng rộng rãi. Chỉ là khi đang cần chẩn đoán rõ ràng, L2 hoặc thêm dữ liệu thường giúp bạn suy luận dễ hơn.

> [!NOTE] Trực giao không tuyệt đối
> Trong học máy, hiếm có biện pháp nào chỉ tác động đúng một chỗ. Chẳng hạn L2 quá mạnh cũng làm mô hình khớp tập huấn luyện kém đi. Sau mỗi thay đổi, hãy đo lại cả train và dev.

### 6.4. Chiến lược trong thời đại học sâu

Cách tối ưu mô hình đã thay đổi đáng kể so với các thế hệ thuật toán trước, vì mô hình học sâu có khả năng và yêu cầu khác. Ví dụ, với mạng nơ-ron, bạn thường có thể giảm bias bằng mạng lớn hơn, kèm chính quy hóa phù hợp, mà không làm variance tăng nhiều. Bạn cũng thường có thể giảm variance bằng thêm dữ liệu mà ít ảnh hưởng đến bias. Cái giá là thời gian tính toán và công thu thập dữ liệu.

Hiểu đúng chiến lược giúp bạn nâng hiệu quả phát triển, tối ưu hệ thống nhanh hơn với ít tài nguyên hơn, và ra quyết định có cơ sở thay vì thử ngẫu nhiên.

> [!TIP] Một câu hỏi trước
> Trước khi bắt tay vào một ý tưởng, hãy tự hỏi: "Việc này nhằm sửa mức nào trong bốn mức?". Nếu không trả lời được, bạn chưa nên đầu tư nhiều thời gian cho nó.

Lợi ích tổng hợp của trực giao hóa gồm ba điểm: tách rõ các điều khiển, dễ xác định và sửa lỗi, và cải thiện mô hình một cách có hệ thống.

## 7. Ví dụ minh họa

Ví dụ minh họa: nhóm của bạn làm bộ nhận diện mèo cho một ứng dụng điện thoại. Các con số dưới đây là giả định để luyện tập. Mục tiêu là sai số khoảng 5% ở mọi mức.

**Vòng 1.** Sai số train là 15%, sai số dev là 16%.

- Chẩn đoán: train còn xa mục tiêu 5%, còn khoảng cách train và dev chỉ là 1 điểm phần trăm.
- Hành động: thử mạng lớn hơn, dùng Adam, huấn luyện lâu hơn.
- Lý do: việc cần sửa là khả năng khớp dữ liệu. Thu thập thêm ảnh lúc này khó giúp vì mô hình còn chưa học tốt số ảnh đang có.

**Vòng 2.** Sai số train là 4%, sai số dev là 12%.

- Chẩn đoán: train đã đạt, khoảng cách tính tay là $12\% - 4\% = 8$ điểm phần trăm. Hai tập được giả định cùng phân phối, nên đây là quá khớp.
- Hành động: thử L2, dropout, data augmentation hoặc thu thập thêm ảnh huấn luyện.
- Lý do: các biện pháp này nhắm vào khả năng tổng quát hóa.

**Vòng 3.** Sai số train là 4%, dev là 5%, test là 9%.

- Chẩn đoán: dev đạt nhưng test kém, nhiều khả năng đã quá khớp vào tập dev.
- Hành động: lấy thêm dữ liệu cùng phân phối để mở rộng tập dev, rồi chọn lại mô hình.
- Lý do: tập dev hiện tại không còn là thước đo đáng tin.

**Vòng 4.** Dev và test đều đạt, nhưng người dùng phàn nàn rằng ảnh họ chụp bị nhận sai.

- Chẩn đoán: ảnh người dùng có thể mờ hoặc thiếu sáng, trong khi ảnh dev và test lại rõ nét.
- Hành động: thu thập ảnh thực tế, đưa vào dev và test, bổ sung cho huấn luyện; kiểm tra xem chỉ số và hàm mất mát có phạt đúng loại lỗi người dùng quan tâm không.
- Lý do: điểm số chỉ có ý nghĩa khi đo trên đúng thứ bạn cần làm tốt.

## 8. Thực hành

**Đề bài.** Viết hàm Python `chan_doan` nhận sai số train, dev, test (dạng số thập phân), sai số mục tiêu và khoảng chênh tối đa chấp nhận được. Hàm trả về tên khâu cần xử lý đầu tiên và gợi ý một biện pháp. Giả sử các tập có cùng phân phối. Sau đó thử hàm với bộ số: train 0.03, dev 0.11, test 0.12, mục tiêu 0.05, khoảng chênh 0.02.

- [ ] Kiểm tra tập huấn luyện trước tiên.
- [ ] Chỉ xét dev khi train đã đạt.
- [ ] Chỉ xét test khi dev đã ổn so với train.
- [ ] Nhắc rằng vẫn phải kiểm tra trên dữ liệu thực tế khi cả ba đều ổn.
- [ ] Tự dự đoán kết quả trước khi chạy.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

```python
def chan_doan(train, dev, test, muc_tieu, chenh_toi_da):
    if train > muc_tieu:
        return "train: thử mạng lớn hơn hoặc thuật toán tối ưu tốt hơn"
    if dev - train > chenh_toi_da:
        return "dev: thử chính quy hóa hoặc thêm dữ liệu huấn luyện"
    if test - dev > chenh_toi_da:
        return "test: mở rộng tập dev"
    return "ổn trên ba tập: kiểm tra tiếp trên dữ liệu thực tế"


ket_qua = chan_doan(0.03, 0.11, 0.12, muc_tieu=0.05, chenh_toi_da=0.02)
print(ket_qua)
```

Với bộ số đã cho, train 0.03 không vượt mục tiêu 0.05. Khoảng chênh dev và train tính tay là 0.08, lớn hơn 0.02, nên hàm dừng ở khâu dev. Đây chỉ là quy tắc đơn giản để luyện tư duy. Dự án thật cần xem thêm mốc sai số của con người và sự khác biệt phân phối.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trực giao hóa với chính quy hóa** — trực giao hóa là nguyên tắc tổ chức các điều khiển; chính quy hóa là một nhóm kỹ thuật cụ thể để giảm quá khớp.
- **Nhầm mô hình khớp kém với mô hình quá khớp** — nhìn sai số train trước. Train còn cao là khớp kém; train thấp mà dev cao mới nghĩ đến quá khớp.
- **Nhầm quá khớp tập dev với quá khớp tập huấn luyện** — nếu khoảng cách nằm giữa train và dev, xử lý ở dữ liệu huấn luyện và chính quy hóa; nếu nằm giữa dev và test, xem lại tập dev.
- **Nhầm điểm test cao với sản phẩm tốt** — test chỉ đại diện cho dữ liệu và chỉ số bạn đã chọn. Cần đối chiếu với phản hồi và dữ liệu thực tế.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân, không nhìn lại bài:

1. Chiến lược học máy giúp ích gì so với việc thử lần lượt mọi ý tưởng?
2. Giải thích tính trực giao cho một người chưa học lập trình, dùng ví dụ TV hoặc xe hơi.
3. Kể bốn mức hiệu suất theo thứ tự và một biện pháp cho mỗi mức.
4. Vì sao dừng sớm khiến việc chẩn đoán khó hơn?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của chiến lược học máy là gì?

A. Thử mọi ý tưởng cải thiện theo thứ tự ngẫu nhiên để không bỏ sót hướng nào  
B. Chọn hướng cải thiện triển vọng nhất để tránh lãng phí công sức  
C. Luôn ưu tiên thu thập thêm dữ liệu trước khi xem xét bất kỳ thay đổi nào khác  
D. Luôn chọn mạng lớn nhất mà phần cứng hiện có cho phép huấn luyện được  

**Đáp án:** B. **Giải thích:** Chiến lược học máy là phân tích để chọn việc đáng làm nhất. A tốn thời gian vì không có ưu tiên. C và D áp một biện pháp cố định mà không chẩn đoán vấn đề đang nằm ở đâu.

### Câu 2

Trong phép so sánh với chiếc TV cũ, đặc điểm nào thể hiện tính trực giao?

A. TV có càng nhiều núm thì chất lượng hình ảnh hiển thị càng cao  
B. Một núm tổng chỉnh cùng lúc chiều cao, độ rộng và góc xoay  
C. Mỗi núm chỉ làm thay đổi một đặc điểm của khung hình  
D. Mọi núm đều được nhà sản xuất khóa lại sau khi xuất xưởng  

**Đáp án:** C. **Giải thích:** Trực giao nghĩa là mỗi điều khiển tác động đến một yếu tố. A nói về số lượng núm, không nói về sự độc lập. B là điều ngược lại với trực giao. D không liên quan đến cách các núm tác động.

### Câu 3

Một mô hình chưa đạt mức chấp nhận được ngay trên tập huấn luyện. Những biện pháp nào phù hợp để thử trước? (chọn nhiều)

A. Tăng kích thước mạng nơ-ron  
B. Mở rộng tập phát triển  
C. Dùng thuật toán tối ưu tốt hơn, chẳng hạn Adam  
D. Tăng mạnh hệ số L2 và tỉ lệ dropout  

**Đáp án:** A, C. **Giải thích:** Cả hai giúp mô hình khớp dữ liệu huấn luyện tốt hơn. B chỉ thay đổi thước đo trên dev, không giúp mô hình học. D tăng ràng buộc nên thường làm việc khớp tập huấn luyện khó hơn.

### Câu 4

Giả sử một nhóm có sai số train thấp đúng như mong muốn, nhưng sai số dev cao hơn nhiều. Hai tập có cùng phân phối. Hướng xử lý nào hợp lý nhất?

A. Tăng thêm số lớp để mô hình khớp tập huấn luyện sát hơn nữa  
B. Mở rộng tập kiểm tra rồi công bố lại kết quả trên tập đó  
C. Bỏ toàn bộ chính quy hóa đang dùng và huấn luyện thêm nhiều epoch  
D. Thêm chính quy hóa hoặc thu thập thêm dữ liệu huấn luyện  

**Đáp án:** D. **Giải thích:** Triệu chứng này là quá khớp, nên cần biện pháp giúp tổng quát hóa. A và C thường làm quá khớp nặng hơn. B không thay đổi mô hình và không giải quyết khoảng cách giữa train và dev.

### Câu 5

Đúng hay sai: Dừng sớm là một điều khiển trực giao tốt vì nó chỉ ảnh hưởng đến kết quả trên tập phát triển, không ảnh hưởng đến mức độ khớp tập huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Dừng sớm làm thay đổi cả mức độ khớp tập huấn luyện lẫn khả năng tổng quát hóa trên tập phát triển, nên nó kém trực giao. Kỹ thuật này vẫn dùng được, nhưng khó chỉnh riêng từng mục tiêu.

### Câu 6

Một mô hình đạt yêu cầu trên tập phát triển nhưng kém rõ rệt trên tập kiểm tra cùng phân phối. Việc nên làm là gì?

A. Mở rộng tập phát triển để nó đại diện tốt hơn  
B. Chọn siêu tham số trực tiếp trên tập kiểm tra cho đến khi đạt  
C. Tăng kích thước mạng vì mô hình chưa khớp được dữ liệu huấn luyện  
D. Giảm số mẫu trong tập phát triển để mỗi lần đánh giá chạy nhanh hơn  

**Đáp án:** A. **Giải thích:** Khả năng cao mô hình đã quá khớp vào tập dev, nên cần tập dev lớn hơn. B làm tập kiểm tra mất vai trò đánh giá khách quan. C không khớp với triệu chứng vì dev đã đạt. D khiến việc quá khớp vào dev càng dễ xảy ra.

### Câu 7

Câu tự luận ngắn: Giả sử một ứng dụng nhận diện mèo đạt điểm cao trên tập kiểm tra nhưng người dùng vẫn thấy nó nhận sai nhiều. Hãy nêu hai nguyên nhân có thể và cách xử lý.

**Đáp án:** Thứ nhất, dữ liệu huấn luyện và đánh giá có thể khác ảnh người dùng chụp thật, nên cần thu thập dữ liệu thực tế để đưa vào dev, test và huấn luyện lại. Thứ hai, hàm mất mát hoặc chỉ số đánh giá có thể chưa phản ánh đúng yêu cầu, nên cần điều chỉnh cho khớp với loại lỗi người dùng quan tâm.

### Câu 8

Giả sử bạn đang lái một chiếc xe mà một cần gạt duy nhất làm đổi cả góc lái lẫn tốc độ. Khó khăn này tương ứng với tình huống nào trong học máy?

A. Tập huấn luyện quá nhỏ so với số tham số mà mạng đang có  
B. Một siêu tham số chỉ làm giảm khoảng cách giữa sai số train và dev  
C. Một điều chỉnh làm thay đổi cả độ khớp train lẫn khả năng tổng quát hóa  
D. Tập phát triển và tập kiểm tra được lấy từ hai nguồn dữ liệu khác nhau  

**Đáp án:** C. **Giải thích:** Một điều khiển tác động lên hai mục tiêu cùng lúc là thiếu trực giao. A là vấn đề dữ liệu. B mô tả một điều khiển tách bạch, tức điều ngược lại. D là vấn đề phân phối dữ liệu, không phải một điều khiển bị trộn tác dụng.

## 12. Tóm tắt kiến thức

- Chiến lược học máy giúp chọn hướng cải thiện đáng làm, thay vì thử ngẫu nhiên giữa rất nhiều ý tưởng.
- Trực giao hóa là để mỗi điều khiển chủ yếu phục vụ một mục tiêu, giống núm chỉnh TV hay vô lăng và chân ga.
- Kiểm tra theo thứ tự: tập huấn luyện, tập phát triển, tập kiểm tra, rồi thế giới thực.
- Train kém thì xem mạng và thuật toán tối ưu; dev kém thì chính quy hóa hoặc thêm dữ liệu; test kém thì mở rộng dev.
- Kém ngoài thực tế thì xem lại phân phối dữ liệu, hàm mất mát và cách đánh giá.
- Dừng sớm tác động lên cả train lẫn dev, nên khó dùng để chỉnh riêng từng mục tiêu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Nên đọc thêm: Machine Learning Yearning của Andrew Ng; các khái niệm orthogonalization, bias và variance, early stopping.

## 14. Bài học tiếp theo

Tiếp theo là [Đặt mục tiêu: một chỉ số và tập dev, test](./02-dat-muc-tieu-mot-chi-so-va-tap-dev-test.md). Muốn biết một thay đổi có giúp ích hay không, bạn cần một thước đo rõ ràng và tập dev, test được chọn đúng.
