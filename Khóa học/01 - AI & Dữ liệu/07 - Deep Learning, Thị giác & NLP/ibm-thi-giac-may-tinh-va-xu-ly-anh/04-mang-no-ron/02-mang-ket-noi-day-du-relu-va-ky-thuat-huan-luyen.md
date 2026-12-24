---
id: "ibm-cv--21"
title: "Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện"
description: "Giải thích cách thiết kế mạng kết nối đầy đủ, dùng ReLU và các kỹ thuật giúp huấn luyện mạng ổn định, hạn chế quá khớp."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["thi-giac-may-tinh", "mang-no-ron", "relu", "phan-loai-anh"]
objectives:
  - "Giải thích cấu trúc lớp ẩn, lớp đầu ra và kích thước các vector trong mạng kết nối đầy đủ."
  - "So sánh cách dùng sigmoid, Softmax và ReLU trong mạng phân loại."
  - "Giải thích vanishing gradient và nêu công dụng của dropout, batch normalization, skip connections."
  - "Vận dụng tập validation để chọn kiến trúc mạng phù hợp."
prerequisites:
  - "Mạng nơ-ron xấp xỉ hàm quyết định"
assessment: true
---

# Mạng kết nối đầy đủ, ReLU và kỹ thuật huấn luyện
> [!SUMMARY] Tóm tắt nhanh
> Bài này đi từ cấu trúc mạng kết nối đầy đủ đến ReLU và một số kỹ thuật giúp mạng sâu học hiệu quả hơn. Bạn sẽ biết cách đọc kích thước các lớp, chọn đầu ra cho phân loại nhiều lớp và đánh giá kiến trúc bằng dữ liệu validation.

## 1. Tổng quan
Ở bài [Mạng nơ-ron xấp xỉ hàm quyết định](./01-mang-no-ron-xap-xi-ham-quyet-dinh.md), ta đã thấy mạng nơ-ron có thể học ranh giới phân loại phức tạp. Bài này tập trung vào cách xếp các lớp và nơ-ron thành một mạng kết nối đầy đủ, cùng các lựa chọn kích hoạt và kỹ thuật huấn luyện. Những ý này là bước đệm trước khi chuyển sang CNN, vốn tận dụng cấu trúc không gian của ảnh thay vì nối mọi pixel vào mọi nơ-ron. Thiết kế mạng thường cần thử nghiệm có kiểm soát, vì thêm độ sâu không tự động bảo đảm kết quả tốt hơn.

## 2. Mục tiêu học tập
- [ ] Giải thích cấu trúc lớp ẩn, lớp đầu ra và kích thước các vector trong mạng kết nối đầy đủ.
- [ ] So sánh cách dùng sigmoid, Softmax và ReLU trong mạng phân loại.
- [ ] Giải thích vanishing gradient và nêu công dụng của dropout, batch normalization, skip connections.
- [ ] Vận dụng tập validation để chọn kiến trúc mạng phù hợp.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Mạng nơ-ron xấp xỉ hàm quyết định](./01-mang-no-ron-xap-xi-ham-quyet-dinh). Cần nhớ rằng mỗi lớp biến đầu vào thành một biểu diễn mới bằng trọng số, độ lệch và hàm kích hoạt; các trọng số là tham số được học. Với mạng kết nối đầy đủ, mỗi nơ-ron ở lớp sau nhận đầu ra từ tất cả nơ-ron ở lớp trước.

## 4. Thử đoán trước
1. Nếu bài toán có năm lớp, lớp đầu ra cần bao nhiêu nơ-ron?
2. Mạng có nhiều lớp ẩn hơn có luôn cho kết quả tốt hơn không?
3. Vì sao một gradient rất nhỏ khiến lớp gần đầu vào học chậm?

## 5. Kiến thức cốt lõi

### 5.1. Đọc cấu trúc mạng kết nối đầy đủ
**Mạng kết nối đầy đủ** (fully connected neural network) gồm các lớp mà mọi nơ-ron của một lớp nối với mọi nơ-ron ở lớp kế tiếp. Sơ đồ thường chỉ vẽ các lớp và số nơ-ron, không vẽ từng **trọng số** (learnable parameters), vì số đường nối có thể lớn và làm hình rối. Ví dụ, một lớp ẩn có bốn nơ-ron và lớp đầu ra có một nơ-ron. Số nơ-ron của lớp cho biết số chiều đầu ra lớp đó.

```mermaid
flowchart LR
  A["Đầu vào 4 chiều"] --> B["Lớp ẩn 3 nơ-ron"]
  B --> C["Lớp ẩn 2 nơ-ron"]
  C --> D["Đầu ra theo số lớp"]
```

### 5.2. Kích thước dữ liệu qua từng lớp
Mỗi nơ-ron ở lớp kế tiếp có một trọng số cho mỗi đầu vào, cùng một độ lệch. Vì vậy, nếu đầu vào có bốn chiều và lớp thứ nhất có ba nơ-ron, mỗi nơ-ron nhận bốn giá trị; đầu ra lớp thứ nhất là vector ba chiều. Lớp thứ hai có hai nơ-ron nên mỗi nơ-ron nhận ba giá trị, và đầu ra là vector hai chiều. Có thể viết phép biến đổi lớp dưới dạng $z = Wx + b$: kích thước của $W$ phải khớp với chiều đầu vào và số nơ-ron đầu ra.

### 5.3. Đầu ra cho phân loại nhiều lớp
**Phân loại nhiều lớp** (multiclass classification) cần một nơ-ron đầu ra cho mỗi lớp. Với năm lớp, lớp cuối có năm nơ-ron. Các nơ-ron tạo ra điểm số; **Softmax** chuyển các điểm số thành phân phối xác suất, trong đó các xác suất không âm và tổng bằng một. Mô hình thường dự đoán lớp có xác suất cao nhất. Chẳng hạn, nếu nơ-ron thứ hai có xác suất lớn nhất thì nhãn dự đoán là lớp thứ hai. Đây là cách diễn giải đầu ra xác suất, không phải bảo đảm rằng dự đoán đúng.

### 5.4. Độ sâu và rủi ro quá khớp
**Lớp ẩn** (hidden layer) nằm giữa đầu vào và đầu ra. Mạng có nhiều hơn một lớp ẩn thường được gọi là **mạng nơ-ron sâu** (deep neural network). Ta có thể tăng số lớp ẩn hoặc số nơ-ron trong mỗi lớp để mạng học biểu diễn phong phú hơn. Tuy vậy, số tham số tăng cũng có thể khiến mạng ghi nhớ đặc điểm riêng của dữ liệu huấn luyện, tức **quá khớp** (overfitting), và tổng quát kém trên ảnh mới.

### 5.5. ReLU trong các lớp ẩn
**ReLU** (Rectified Linear Unit, đơn vị tuyến tính chỉnh lưu) được định nghĩa là $\operatorname{ReLU}(x)=0$ nếu $x\leq 0$, và $\operatorname{ReLU}(x)=x$ nếu $x>0$. Do đó, tính tay: nếu $z=5$ thì ReLU$(z)=5$; nếu $z=-2$ thì ReLU$(z)=0$. ReLU thường được dùng làm hàm kích hoạt ở lớp ẩn. Lớp đầu ra dùng cách phù hợp với nhiệm vụ, chẳng hạn Softmax cho phân loại nhiều lớp; không nên áp ReLU vào đầu ra xác suất Softmax.

| Hàm | Vai trò thường gặp | Đặc điểm cần nhớ |
|---|---|---|
| Sigmoid | Đầu ra nhị phân hoặc cổng trong một số kiến trúc | Đưa giá trị về khoảng 0 đến 1; dễ bão hòa |
| ReLU | Lớp ẩn | Giữ số dương, đưa số không dương về 0 |
| Softmax | Đầu ra nhiều lớp | Chuẩn hóa điểm số thành phân phối xác suất |

### 5.6. Validation và các kỹ thuật huấn luyện
**Tập validation** (dữ liệu kiểm định) giúp so sánh các kiến trúc A, B, C trong quá trình lựa chọn. Ta chọn cấu hình có hiệu suất validation tốt nhất trong điều kiện đánh giá nhất quán, thay vì chọn theo độ chính xác huấn luyện. Mạng sâu có thể biểu diễn mạnh hơn nhưng thường khó huấn luyện hơn.

Ba kỹ thuật thường gặp là **dropout** (tắt ngẫu nhiên một số nơ-ron khi huấn luyện), **batch normalization** (chuẩn hóa các giá trị trung gian theo mini-batch để giúp quá trình học ổn định hơn) và **skip connections** (kết nối tắt qua một hay nhiều lớp, giúp truyền thông tin và gradient trong mạng sâu). Chúng hỗ trợ huấn luyện hoặc hạn chế quá khớp, nhưng không thay thế việc đánh giá bằng dữ liệu phù hợp.

## 6. Giải thích chi tiết

### Từ sigmoid đến ReLU
Khi truyền ngược, gradient của các lớp được nhân liên tiếp theo quy tắc dây chuyền. Nếu nhiều hệ số nhỏ hơn một được nhân qua nhiều lớp, độ lớn gradient có thể giảm dần. Đây là **vanishing gradient** (mất gradient): các lớp gần đầu vào nhận tín hiệu cập nhật rất nhỏ, nên học chậm hoặc gần như không học được. Sigmoid dễ gặp vấn đề này khi đầu vào nằm ở vùng bão hòa, nơi độ dốc gần bằng không. ReLU có độ dốc bằng một ở phía dương, nên thường giảm bớt tình trạng gradient suy giảm trên các đường truyền đó. Tuy nhiên, ReLU có thể khiến một nơ-ron luôn cho đầu ra 0 nếu nó liên tục nhận đầu vào âm; đây là một giới hạn cần theo dõi.

> [!NOTE] Mạng sâu
> Nhiều lớp cung cấp khả năng tạo biểu diễn theo tầng, nhưng độ sâu không tự động làm mô hình tốt hơn. Kết quả còn phụ thuộc dữ liệu, kiến trúc, cách khởi tạo và quá trình tối ưu.

### Chống quá khớp và ổn định học
Dropout ngẫu nhiên bỏ qua một phần nơ-ron ở mỗi lượt huấn luyện, buộc mạng không phụ thuộc quá mức vào một đường truyền đơn lẻ. Khi suy luận, dropout thường được tắt và cách tính được điều chỉnh theo quy ước của thư viện. Batch normalization đưa các giá trị trung gian về thang đo thuận lợi hơn trong mini-batch, hỗ trợ ổn định quá trình cập nhật; hiệu quả cụ thể phụ thuộc kích thước batch và chế độ huấn luyện. Skip connections cho phép lớp sâu hơn nhận thêm tín hiệu từ lớp trước đó, nhờ vậy đường truyền thông tin và gradient có thể dễ đi qua mạng sâu.

> [!TIP] Chọn kiến trúc
> So sánh một số cấu hình trên cùng cách chia dữ liệu và cùng chỉ số validation. Chẳng hạn, nếu C tốt hơn A và B trên validation, C là lựa chọn hợp lý hơn trong các cấu hình đã thử; đừng dùng tập kiểm tra cuối cùng để liên tục tinh chỉnh.

### Đầu vào ảnh và quan hệ với SVM
Mạng kết nối đầy đủ có thể nhận ảnh thô sau khi ảnh được biến thành vector, hoặc nhận đặc trưng đã trích như HOG. Tuy nhiên, khi trải phẳng ảnh, vị trí không gian của pixel không còn được biểu diễn trực tiếp như một cấu trúc lưới. CNN sẽ xử lý điểm hạn chế này ở bài tiếp theo.

Lớp ẩn có thể học các biến đổi phi tuyến từ dữ liệu. Có thể so sánh vai trò ở mức trực giác với kernel của SVM, vốn cho phép bộ phân loại tuyến tính tạo ranh giới phi tuyến trong không gian đặc trưng. Nhưng lớp ẩn không phải kernel theo nghĩa kỹ thuật: mạng học biểu diễn và trọng số bằng tối ưu hóa, còn kernel SVM dùng hàm kernel để tính quan hệ trong không gian đặc trưng.

Huấn luyện mạng vẫn dựa trên tối ưu hóa hàm mất mát, tương tự tinh thần học của hồi quy logistic và Softmax. Tuy nhiên, bề mặt hàm mất mát của mạng nhiều lớp có thể phức tạp, với nhiều tham số tương tác; vì thế tìm cấu hình và tối ưu hiệu quả cần thử nghiệm. Thực hành nâng cao có thể mở rộng gradient descent và khảo sát thêm kỹ thuật chống quá khớp.

> [!WARNING] Validation bị rò rỉ
> Nếu dùng thông tin từ validation để cập nhật trực tiếp trọng số như dữ liệu huấn luyện, phép so sánh kiến trúc sẽ mất ý nghĩa. Hãy giữ validation cho lựa chọn mô hình và dành dữ liệu kiểm tra cuối cho đánh giá sau cùng.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn phân loại ảnh thành ba loại biển báo. Ảnh được chuyển thành vector đầu vào bốn chiều để minh họa kích thước, không đại diện cho cách tiền xử lý ảnh thực tế bắt buộc.

1. Nhóm chọn lớp ẩn thứ nhất có ba nơ-ron. Mỗi nơ-ron nhận bốn đầu vào, nên phép biến đổi tạo vector ba chiều.
2. Nhóm thêm lớp ẩn thứ hai có hai nơ-ron. Mỗi nơ-ron nhận ba giá trị, đầu ra là vector hai chiều. ReLU ở các lớp ẩn giữ các giá trị dương và đưa giá trị không dương về 0.
3. Vì có ba loại biển báo, lớp cuối có ba nơ-ron. Softmax chuyển ba điểm số thành xác suất; nơ-ron có xác suất cao nhất quyết định nhãn dự đoán.
4. Nhóm thử các cấu hình A, B, C và so sánh trên cùng tập validation. Nếu C cho kết quả tốt nhất, nhóm chọn C trong số cấu hình đã thử, rồi đánh giá cuối cùng trên tập kiểm tra riêng.
5. Nếu khoảng cách hiệu suất giữa huấn luyện và validation lớn, nhóm xem xét quá khớp. Dropout có thể giúp giảm phụ thuộc vào nơ-ron cụ thể; batch normalization hỗ trợ ổn định các giá trị trung gian; skip connections có ích khi mạng rất sâu.

Lý do giữ bước đánh giá riêng là để lựa chọn kiến trúc không vô tình “học thuộc” tập kiểm tra. Đây là quy trình ra quyết định, không phải bảo đảm cấu hình C sẽ tốt trên mọi bộ ảnh.

## 8. Thực hành
Một bộ phân loại nhận vector đầu vào sáu chiều, có lớp ẩn thứ nhất bốn nơ-ron, lớp ẩn thứ hai ba nơ-ron và phân loại bốn lớp. Hãy tự ghi kích thước đầu ra mỗi lớp, số đầu vào mỗi nơ-ron, vai trò hàm kích hoạt, và cách chọn giữa ba kiến trúc A, B, C.

- [ ] Nêu số chiều đầu ra của hai lớp ẩn.
- [ ] Nêu số đầu vào mỗi nơ-ron ở từng lớp ẩn.
- [ ] Chọn kích hoạt hợp lý cho lớp ẩn và lớp đầu ra.
- [ ] Nêu cách dùng validation và một kỹ thuật có thể thử khi thấy quá khớp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Lớp ẩn thứ nhất có đầu ra bốn chiều; mỗi nơ-ron nhận sáu đầu vào.
- Lớp ẩn thứ hai có đầu ra ba chiều; mỗi nơ-ron nhận bốn đầu vào.
- Lớp đầu ra có bốn nơ-ron, mỗi nơ-ron nhận ba giá trị. Có thể dùng ReLU ở lớp ẩn và Softmax ở đầu ra.
- So sánh A, B, C trên cùng tập validation và chọn cấu hình có kết quả validation tốt nhất. Nếu có dấu hiệu quá khớp, thử dropout rồi đánh giá lại.

</details>

## 9. Những lỗi thường gặp
- **Nhầm số nơ-ron với số chiều đầu vào** — số nơ-ron quyết định số chiều đầu ra của lớp; số nơ-ron lớp trước quyết định số giá trị mỗi nơ-ron hiện tại nhận.
- **Nhầm điểm số với xác suất** — điểm số thô chưa nhất thiết là xác suất; Softmax mới biến điểm số nhiều lớp thành phân phối xác suất.
- **Nhầm ReLU với Softmax** — ReLU thường dùng ở lớp ẩn; Softmax thường dùng để biểu diễn đầu ra phân loại nhiều lớp.
- **Nhầm mạng sâu hơn với mạng tốt hơn** — độ sâu tăng năng lực biểu diễn nhưng cũng tăng độ khó huấn luyện và nguy cơ quá khớp.

## 10. Giải thích bằng lời của bạn
Hãy tự viết câu trả lời ngắn cho các gợi ý sau:
1. Mạng kết nối đầy đủ có nghĩa gì giữa hai lớp liền kề?
2. Vì sao số nơ-ron đầu ra bằng số lớp trong phân loại nhiều lớp?
3. Vanishing gradient ảnh hưởng thế nào đến các lớp đầu mạng?
4. Dropout, batch normalization và skip connections hỗ trợ huấn luyện theo những cách nào?

## 11. Câu hỏi ôn tập

### Câu 1
Một lớp ẩn có ba nơ-ron thì đầu ra lớp này có dạng nào?

A. Vector ba chiều  
B. Một số vô hướng  
C. Vector bằng chiều của ảnh gốc  
D. Vector có chiều bằng số lớp đầu ra  

**Đáp án:** A. **Giải thích:** Mỗi nơ-ron tạo một giá trị, nên lớp có ba nơ-ron tạo vector ba chiều.

### Câu 2
Một mạng phân loại năm lớp bằng Softmax cần bao nhiêu nơ-ron ở lớp đầu ra?

A. Một nơ-ron cho mọi lớp  
B. Năm nơ-ron, mỗi nơ-ron ứng với một lớp  
C. Một nơ-ron cho mỗi lớp ẩn  
D. Số nơ-ron bằng số đặc trưng đầu vào  

**Đáp án:** B. **Giải thích:** Đầu ra nhiều lớp có một điểm số cho mỗi lớp trước khi Softmax chuyển chúng thành xác suất.

### Câu 3
Đặc điểm nào mô tả đúng ReLU?

A. Biến mọi đầu vào thành xác suất có tổng bằng một  
B. Đưa mọi giá trị dương về 0  
C. Giữ đầu vào dương và đưa đầu vào không dương về 0  
D. Chỉ dùng để chọn nhãn có xác suất lớn nhất  

**Đáp án:** C. **Giải thích:** ReLU$(x)=x$ khi $x>0$ và bằng 0 khi $x\leq0$.

### Câu 4
Kỹ thuật nào tạm thời loại bỏ ngẫu nhiên một số nơ-ron trong lúc huấn luyện để giảm quá khớp? (chọn một)

A. Softmax  
B. Batch normalization  
C. Skip connection  
D. Dropout  

**Đáp án:** D. **Giải thích:** Dropout ngẫu nhiên bỏ qua một số nơ-ron trong quá trình huấn luyện, giúp giảm phụ thuộc quá mức vào một nhóm nơ-ron.

### Câu 5
Những phát biểu nào đúng về mạng kết nối đầy đủ? (chọn nhiều)

A. Mỗi nơ-ron ở lớp sau nhận đầu ra từ các nơ-ron ở lớp trước.  
B. Lớp có hai nơ-ron luôn nhận đúng hai giá trị, bất kể lớp trước có kích thước nào.  
C. Mạng có thể nhận vector đặc trưng HOG làm đầu vào.  
D. Thêm lớp hoặc nơ-ron có thể làm tăng nguy cơ quá khớp.  

**Đáp án:** A, C, D. **Giải thích:** Kết nối đầy đủ nối mọi nơ-ron liền kề; đầu vào có thể là đặc trưng đã trích; mô hình lớn hơn có thể quá khớp. Chiều đầu vào phụ thuộc lớp trước, không phụ thuộc số nơ-ron hiện tại.

### Câu 6
Đúng hay sai: Nếu gradient gần bằng 0 ở các lớp đầu mạng, các lớp đó có thể học rất chậm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Gradient rất nhỏ tạo cập nhật nhỏ cho trọng số, thường gắn với vanishing gradient.

### Câu 7
Vì sao Softmax thường được dùng ở lớp đầu ra của phân loại nhiều lớp, còn ReLU thường xuất hiện ở lớp ẩn?

**Đáp án:** Softmax biến các điểm số đầu ra thành phân phối xác suất trên các lớp để chọn lớp có xác suất cao nhất. ReLU tạo phi tuyến trong lớp ẩn bằng cách giữ giá trị dương và chặn giá trị không dương.

### Câu 8
Một mạng có đầu vào bốn chiều, lớp ẩn đầu tiên ba nơ-ron và lớp tiếp theo hai nơ-ron. Mỗi nơ-ron ở lớp thứ hai nhận bao nhiêu giá trị, và đầu ra lớp đó có bao nhiêu chiều?

A. Nhận ba giá trị; đầu ra hai chiều  
B. Nhận bốn giá trị; đầu ra hai chiều  
C. Nhận hai giá trị; đầu ra ba chiều  
D. Nhận ba giá trị; đầu ra ba chiều  

**Đáp án:** A. **Giải thích:** Lớp thứ nhất tạo ba giá trị, nên mỗi nơ-ron lớp thứ hai nhận ba đầu vào; có hai nơ-ron nên vector đầu ra hai chiều.

## 12. Tóm tắt kiến thức
- Số nơ-ron của lớp quyết định số chiều đầu ra; mỗi nơ-ron nhận một đầu vào từ mỗi nơ-ron của lớp trước.
- Phân loại nhiều lớp thường có một nơ-ron đầu ra cho mỗi lớp và dùng Softmax để tạo phân phối xác suất.
- ReLU thường dùng ở lớp ẩn; sigmoid có thể làm gradient nhỏ khi bão hòa, góp phần gây vanishing gradient.
- Dropout, batch normalization và skip connections giải quyết các khía cạnh khác nhau của huấn luyện.
- Dùng validation để chọn kiến trúc; mạng sâu hơn có thể mạnh hơn nhưng khó huấn luyện và dễ quá khớp hơn.

## 13. Tài liệu tham khảo
- Introduction to Computer Vision and Image Processing (IBM), ghi chú học của khóa.
- Mạng nơ-ron truyền thẳng và lan truyền ngược.
- Hàm kích hoạt ReLU, sigmoid và Softmax.
- Dropout, batch normalization và residual connections.

## 14. Bài học tiếp theo
Học [Mạng tích chập (CNN)](./03-mang-tich-chap-cnn.md) để tìm hiểu cách mạng khai thác cấu trúc không gian của ảnh thay vì chỉ xử lý vector đầu vào.
