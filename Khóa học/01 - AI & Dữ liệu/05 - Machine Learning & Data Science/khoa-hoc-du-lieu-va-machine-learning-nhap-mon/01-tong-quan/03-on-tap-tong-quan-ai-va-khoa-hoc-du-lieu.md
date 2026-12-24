---
id: "ds-ml--03"
title: "Ôn tập: Tổng quan AI và khoa học dữ liệu"
description: "Hệ thống hóa các khái niệm AI, học máy, học sâu, khoa học dữ liệu và vận dụng chúng để phân loại tình huống."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "tri-tue-nhan-tao", "on-tap"]
objectives:
  - "Giải thích được mối quan hệ giữa AI, học máy và học sâu."
  - "So sánh lập trình theo luật với học máy."
  - "Phân loại kiểu dữ liệu và phương thức học qua ví dụ."
  - "Mô tả vai trò của khoa học dữ liệu trong việc tạo giá trị."
prerequisites:
  - "Dữ liệu, đặc trưng, nhãn và các phương thức học"
assessment: true
---

# Ôn tập: Tổng quan AI và khoa học dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài này kết nối các khái niệm nền tảng từ AI đến khoa học dữ liệu và giúp bạn kiểm tra khả năng nhận diện chúng trong tình huống thực tế. Nắm được ranh giới giữa các lĩnh vực giúp chọn cách giải quyết phù hợp.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module mở đầu bằng trí tuệ nhân tạo, học máy, học sâu và khoa học dữ liệu. Tiếp đó, bạn đã gặp các khái niệm dữ liệu, đặc trưng, nhãn và những cách để máy học từ dữ liệu. Bài ôn này gom chúng thành một bản đồ: lĩnh vực nào bao hàm lĩnh vực nào, dữ liệu đi qua hệ thống ra sao, và khi nào ta nên mô tả một công việc là khoa học dữ liệu.

Mục tiêu không phải gọi tên thuật ngữ cho đúng một cách máy móc. Hãy nhìn vào cách một hệ thống được xây dựng. Nếu con người viết từng luật, đó là lập trình theo luật. Nếu thuật toán tìm quy luật từ ví dụ dữ liệu, đó là học máy. Nếu công việc còn gồm làm sạch, phân tích, trực quan hóa và truyền đạt kết quả, phạm vi rộng hơn học máy và thuộc khoa học dữ liệu.

## 2. Mục tiêu học tập — danh sách mục tiêu.

- [ ] Giải thích được AI, học máy và học sâu khác nhau thế nào.
- [ ] Phân biệt lập trình theo luật với học máy bằng luồng xử lý.
- [ ] Nhận diện dữ liệu số, dữ liệu phân loại và các phương thức học cơ bản.
- [ ] Nêu được những phần việc của khoa học dữ liệu ngoài xây dựng mô hình.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module.

- [AI, học máy, học sâu và khoa học dữ liệu](./01-ai-hoc-may-hoc-sau-va-khoa-hoc-du-lieu.md)
- [Dữ liệu, đặc trưng, nhãn và các phương thức học](./02-du-lieu-dac-trung-nhan-va-cac-phuong-thuc-hoc.md)

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["AI"] --> B["Học máy"]
B --> C["Học sâu"]
D["Dữ liệu"] --> E["Đặc trưng"]
E --> F["Mô hình"]
F --> G["Dự đoán"]
D --> H["Khoa học dữ liệu"]
I["Toán và chuyên ngành"] --> H
```

AI là phạm vi rộng của hệ thống có thể nhận biết, suy luận, ra quyết định hoặc hành động. Học máy là một cách tiếp cận bên trong AI, dùng dữ liệu để tìm quy luật thay vì yêu cầu con người viết mọi quy tắc. Học sâu là một nhánh học máy sử dụng mạng nơ-ron nhiều lớp. Khoa học dữ liệu giao thoa với lập trình, toán và thống kê, cùng kiến thức chuyên ngành; nó sử dụng dữ liệu để hỗ trợ quyết định và tạo giá trị thực tế.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **AI** (trí tuệ nhân tạo) | Lĩnh vực xây dựng hệ thống máy tính mô phỏng một số năng lực thông minh như nhận biết, suy luận, quyết định và phản ứng. | Trợ lý ảo trả lời yêu cầu. |
| **Machine Learning, ML** (học máy) | Nhánh AI dùng thuật toán học quy luật từ dữ liệu để dự đoán, phân loại hoặc hỗ trợ quyết định, không cần viết tường minh từng luật. | Học từ bệnh án để dự đoán nguy cơ. |
| **Deep Learning, DL** (học sâu) | Nhánh ML dùng mạng nơ-ron nhiều lớp để học đặc trưng phức tạp; thường cần nhiều dữ liệu và tài nguyên tính toán, có thể dùng GPU. | Nhận diện vật thể trong ảnh. |
| **Data Science** (khoa học dữ liệu) | Lĩnh vực kết hợp khoa học máy tính, toán học và thống kê, cùng kiến thức chuyên ngành để biến dữ liệu thành hiểu biết và giá trị. | Phân tích dữ liệu bán hàng để hỗ trợ quyết định. |
| **Dataset** (bộ dữ liệu) | Tập hợp các quan sát hoặc bản ghi dùng để phân tích hay huấn luyện. | Bảng thông tin khách hàng. |
| **Feature** (đặc trưng, thuộc tính) | Thông tin đầu vào mô tả một quan sát; nhiều đặc trưng có thể ghép thành vector đặc trưng. | Tuổi và số lần mua. |
| **Numerical** (dữ liệu số) | Dữ liệu biểu diễn đại lượng bằng số; gồm số nguyên và số thực. | Số món hàng; nhiệt độ. |
| **Integer** (số nguyên) | Giá trị số không có phần thập phân. | Số lượng cuộc gọi. |
| **Float** (số thực) | Giá trị số có thể có phần thập phân. | Khối lượng đo được. |
| **Categorical** (dữ liệu phân loại) | Dữ liệu biểu thị nhóm hoặc loại, không nhất thiết là đại lượng đo. | Màu sắc. |
| **Nominal** (danh định) | Nhóm phân loại không có thứ tự tự nhiên. | Quốc gia hoặc màu sắc. |
| **Ordinal** (thứ bậc) | Nhóm phân loại có thứ tự, nhưng khoảng cách giữa các mức không mặc định bằng nhau. | Cỡ áo XS đến XL. |
| **Boolean** (logic hai giá trị) | Giá trị biểu thị một trong hai trạng thái. | Có/không. |
| **Input** (đầu vào) | Dữ liệu được đưa vào một quy trình hoặc mô hình. | Vector đặc trưng của email. |
| **Model** (mô hình) | Cấu trúc được học hoặc thiết kế để biến đầu vào thành đầu ra. | Bộ phân loại thư rác. |
| **Output** (đầu ra) | Kết quả do quy trình hoặc mô hình tạo ra. | Nhãn thư rác hoặc không. |
| **Prediction** (dự đoán) | Đầu ra dự kiến do mô hình tạo cho một trường hợp. | Nhãn ảnh mô hình dự đoán. |
| **Supervised learning** (học có giám sát) | Cách học từ ví dụ có nhãn để dự đoán nhãn hoặc giá trị. | Phân loại email spam. |
| **Classification** (phân loại) | Nhiệm vụ dự đoán một lớp hoặc nhãn rời rạc. | Phân loại ảnh. |
| **Regression** (hồi quy) | Nhiệm vụ dự đoán giá trị số. | Ước lượng điểm số. |
| **Unsupervised learning** (học không giám sát) | Cách tìm cấu trúc trong dữ liệu không có nhãn mục tiêu được cung cấp. | Gom nhóm khách hàng. |
| **Clustering** (phân cụm) | Gom các quan sát tương tự vào nhóm dựa trên dữ liệu. | Phân nhóm theo hành vi. |
| **Association** (luật kết hợp) | Tìm các mục hoặc sự kiện thường xuất hiện cùng nhau. | Các sản phẩm hay được mua cùng. |
| **Recommendation system** (hệ gợi ý) | Hệ thống đề xuất nội dung hoặc lựa chọn dựa trên dữ liệu. | Gợi ý phim. |
| **Reinforcement learning** (học tăng cường) | Cách học trong đó tác nhân chọn hành động, nhận phản hồi từ môi trường và cải thiện hành vi theo mục tiêu. | Tác nhân học chơi trò chơi. |
| **Data visualization** (trực quan hóa dữ liệu) | Trình bày dữ liệu bằng hình ảnh để quan sát mẫu hình và truyền đạt kết quả. | Biểu đồ so sánh nhóm. |
| **Model evaluation** (đánh giá mô hình) | Đo lường chất lượng mô hình theo tiêu chí phù hợp. | Kiểm tra khả năng phát hiện thư rác. |

Trong luồng học máy, dữ liệu đầu vào được biểu diễn bằng các đặc trưng. Thuật toán dùng dữ liệu để tạo hoặc điều chỉnh mô hình; mô hình nhận đầu vào mới rồi đưa ra dự đoán. Nhãn là đáp án đã biết trong dữ liệu huấn luyện có giám sát, còn dự đoán là kết quả mô hình tạo ra; hai thứ này liên quan nhưng không đồng nghĩa.

Dữ liệu số cũng cần được hiểu theo ý nghĩa. Một mã bưu chính có thể gồm chữ số nhưng thường là danh định, vì phép cộng hai mã không có ý nghĩa. Tương tự, thứ tự của nhóm mức độ hài lòng có ý nghĩa, nhưng khoảng cách giữa hai mức liên tiếp không mặc định bằng nhau.

## 6. Ví dụ minh họa

Câu hỏi về hệ thống dự báo nguy cơ bệnh dễ gây nhầm giữa AI, học máy và khoa học dữ liệu. Nếu hệ thống học quy luật từ bệnh án để dự đoán nguy cơ, phần mô hình là học máy, thuộc AI. Nếu nhóm còn thu thập, làm sạch dữ liệu, phân tích, đánh giá và trình bày kết quả cho nhân viên y tế, toàn bộ công việc nằm trong phạm vi khoa học dữ liệu. Chỉ gọi riêng mô hình là khoa học dữ liệu sẽ bỏ qua ranh giới giữa công cụ mô hình và quy trình rộng hơn.

Câu hỏi phân loại dữ liệu cần dựa trên ý nghĩa thay vì hình thức. “XS, S, M, L, XL” là phân loại có thứ bậc vì có thứ tự. “Đỏ, xanh, tím” là danh định vì không có thứ tự tự nhiên. Nếu các mã nhóm được viết thành số, điều đó không tự biến chúng thành đại lượng số có thể cộng trừ.

Với bài toán dự đoán điểm số, đầu ra là một giá trị số nên đó là hồi quy. Nếu đầu ra là nhãn “spam” hoặc “không spam”, đó là phân loại. Loại nhiệm vụ được xác định bởi dạng mục tiêu cần dự đoán, không phải việc dữ liệu đầu vào là văn bản hay con số.

## 7. Những lỗi thường gặp

- **AI và học máy:** AI là phạm vi rộng hơn. Học máy là một nhánh AI; không phải mọi hệ thống AI đều học từ dữ liệu.
- **Học máy và học sâu:** Học sâu nằm trong học máy. Học máy còn có nhiều phương pháp khác.
- **Học máy và khoa học dữ liệu:** Học máy là một nhóm phương pháp. Khoa học dữ liệu còn gồm thu thập, làm sạch, thống kê, trực quan hóa, đánh giá và truyền đạt insight.
- **Lập trình theo luật và học máy:** Luật do con người viết trực tiếp khác với quy luật thuật toán tìm từ ví dụ.
- **Nominal và ordinal:** Danh định không có thứ tự tự nhiên; thứ bậc có thứ tự.
- **Classification và regression:** Phân loại dự đoán nhãn; hồi quy dự đoán giá trị số.
- **Học không giám sát và học tăng cường:** Học không giám sát tìm cấu trúc trong dữ liệu không nhãn mục tiêu. Học tăng cường dựa vào hành động và phản hồi từ môi trường.
- **Đặc trưng và nhãn:** Đặc trưng mô tả đầu vào; nhãn là mục tiêu cần dự đoán trong bài toán có giám sát.

## 8. Câu hỏi ôn tập

### Câu 1

Quan hệ nào mô tả đúng giữa AI, học máy và học sâu?

A. AI nằm trong học sâu, còn học máy độc lập.  
B. Học máy nằm trong AI, học sâu nằm trong học máy.  
C. Học sâu bao gồm AI và mọi phương pháp lập trình.  
D. Ba lĩnh vực có cùng phạm vi nhưng tên gọi khác nhau.  

**Đáp án:** B. **Giải thích:** Học sâu là nhánh của học máy, còn học máy là nhánh của AI; các phương án khác đảo ngược hoặc xóa quan hệ bao hàm.

### Câu 2

Cách nào là lập trình tường minh theo luật?

A. Thu thập ví dụ để thuật toán tự tìm ngưỡng.  
B. Gom khách hàng theo độ tương tự khi chưa có nhãn.  
C. Dùng mạng nơ-ron nhiều lớp học đặc trưng từ ảnh.  
D. Viết luật “nếu nhiệt độ lớn hơn 38°C thì báo sốt”.  

**Đáp án:** D. **Giải thích:** Luật được con người viết trực tiếp. A, B và C mô tả quy trình học từ dữ liệu hoặc tìm cấu trúc dữ liệu.

### Câu 3

Một hệ thống dự đoán nguy cơ bệnh từ bệnh án bằng cách học các ví dụ quá khứ. Mô tả nào phù hợp nhất cho phần dự đoán?

A. Đây là ứng dụng học máy thuộc AI.  
B. Đây là trực quan hóa dữ liệu vì đầu vào là bệnh án.  
C. Đây là học không giám sát vì ứng dụng thuộc y tế.  
D. Đây là lập trình theo luật vì mọi dự đoán đều dùng luật cố định.  

**Đáp án:** A. **Giải thích:** Mô hình học từ ví dụ để dự đoán là học máy. Lĩnh vực ứng dụng không quyết định phương thức học; dữ liệu bệnh án cũng không tự biến dự đoán thành trực quan hóa hay lập trình luật.

### Câu 4

Những hoạt động nào có thể thuộc khoa học dữ liệu ngoài việc xây dựng mô hình? (chọn nhiều)

A. Làm sạch dữ liệu và mô tả dữ liệu bằng thống kê.  
B. Trực quan hóa, đánh giá và trình bày insight.  
C. Kiểm định giả thuyết và khai phá xu hướng.  
D. Chỉ viết luật cố định mà không phân tích dữ liệu.  

**Đáp án:** A, B, C. **Giải thích:** Khoa học dữ liệu gồm chuẩn bị, phân tích, kiểm định, trực quan hóa và truyền đạt kết quả. D không mô tả các hoạt động này.

### Câu 5

Dãy cỡ áo XS, S, M, L, XL là loại dữ liệu nào?

A. Số thực vì mỗi ký hiệu đại diện kích thước.  
B. Boolean vì chỉ có hai trạng thái lớn và nhỏ.  
C. Phân loại có thứ bậc vì các mức có trật tự.  
D. Danh định vì mọi nhãn chữ đều không có thứ tự.  

**Đáp án:** C. **Giải thích:** Cỡ áo có thứ tự từ nhỏ đến lớn nên là ordinal. Nhãn chữ vẫn có thể có thứ bậc; đây không phải dữ liệu số hay Boolean.

### Câu 6

Đâu là ví dụ về dữ liệu danh định?

A. Tên quốc gia của khách hàng.  
B. Mức hài lòng thấp, vừa, cao.  
C. Số phút chờ có phần thập phân.  
D. Số lượng đơn hàng nguyên.  

**Đáp án:** A. **Giải thích:** Tên quốc gia là nhóm không có thứ tự tự nhiên. B có thứ tự; C là số thực và D là số nguyên.

### Câu 7

Mục tiêu là dự đoán nhãn “spam” hoặc “không spam”. Đây là nhiệm vụ nào?

A. Hồi quy vì thư có thể dài ngắn khác nhau.  
B. Phân loại vì đầu ra là một trong các lớp.  
C. Phân cụm vì email được đưa vào nhóm.  
D. Luật kết hợp vì thư có nhiều từ đi cùng nhau.  

**Đáp án:** B. **Giải thích:** Đầu ra là nhãn rời rạc nên đây là phân loại. Độ dài văn bản không quyết định loại nhiệm vụ.

### Câu 8

Một mô hình dự đoán điểm số dưới dạng giá trị số. Nhiệm vụ chính là gì?

A. Phân loại.  
B. Phân cụm.  
C. Hồi quy.  
D. Gợi ý.  

**Đáp án:** C. **Giải thích:** Dự đoán một giá trị số là hồi quy. Phân loại dự đoán nhãn, phân cụm tìm nhóm và gợi ý đề xuất lựa chọn.

### Câu 9

Phát biểu nào đúng về học sâu? (chọn nhiều)

A. Học sâu là nhánh của học máy.  
B. Học sâu thường dùng mạng nơ-ron nhiều lớp.  
C. Học sâu luôn cần ít dữ liệu và ít tính toán.  
D. Học sâu có thể dùng trong nhận diện ảnh và giọng nói.  

**Đáp án:** A, B, D. **Giải thích:** A, B và D mô tả đúng vị trí, cách tiếp cận và ứng dụng. C sai vì học sâu thường cần nhiều dữ liệu và tài nguyên tính toán đáng kể.

### Câu 10

Đúng hay sai: Mọi dự án khoa học dữ liệu đều phải dùng học sâu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khoa học dữ liệu có thể dùng thống kê, trực quan hóa hoặc phương pháp khác; không bắt buộc dùng học sâu.

### Câu 11

Đúng hay sai: Mã quốc gia được ghi bằng chữ số thì luôn là dữ liệu số có thể cộng để tạo ra một quốc gia mới.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mã quốc gia thường là nhãn danh định. Hình thức chữ số không làm phép cộng mã có ý nghĩa.

### Câu 12

Giả sử một cửa hàng muốn nhóm khách hàng theo hành vi mua sắm nhưng chưa có nhãn nhóm. Phương thức nào phù hợp để tìm các nhóm tương tự?

A. Hồi quy có giám sát.  
B. Lập trình luật theo ngưỡng nhiệt độ.  
C. Học tăng cường qua phần thưởng.  
D. Học không giám sát bằng phân cụm.  

**Đáp án:** D. **Giải thích:** Mục tiêu là tìm nhóm tương tự khi chưa có nhãn, phù hợp với phân cụm. Hồi quy dự đoán giá trị số; học tăng cường dựa vào hành động và phản hồi.

### Câu 13

Giả sử một hệ thống gợi ý phim cho người dùng dựa trên dữ liệu tương tác. Nêu vai trò của dữ liệu và phân biệt đầu vào với đầu ra trong tình huống này.

**Đáp án:** Dữ liệu tương tác giúp hệ thống nhận ra sở thích hoặc mẫu lựa chọn. Đầu vào có thể là thông tin tương tác; đầu ra là các phim được đề xuất.

### Câu 14

Nêu ba nhóm kiến thức giao thoa trong khoa học dữ liệu và giải thích ngắn vai trò của kiến thức chuyên ngành.

**Đáp án:** Ba nhóm gồm khoa học máy tính, toán học và thống kê, cùng kiến thức chuyên ngành. Kiến thức chuyên ngành giúp diễn giải dữ liệu trong bối cảnh như y tế, tài chính hoặc giáo dục và xác định kết quả có ý nghĩa thực tế ra sao.

### Câu 15

Đúng hay sai: Trong học có giám sát, đặc trưng là thông tin đầu vào còn nhãn là mục tiêu đã biết trong ví dụ huấn luyện.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đặc trưng mô tả quan sát; nhãn cung cấp mục tiêu để mô hình học dự đoán.

## 9. Tóm tắt kiến thức

- AI là phạm vi rộng; học máy là một nhánh AI, học sâu là một nhánh học máy.
- Học máy học quy luật từ dữ liệu; lập trình theo luật yêu cầu con người viết quy tắc tường minh.
- Khoa học dữ liệu kết hợp khoa học máy tính, toán và thống kê, cùng kiến thức chuyên ngành.
- Khoa học dữ liệu còn gồm thu thập, làm sạch, phân tích, trực quan hóa và trình bày insight.
- Đặc trưng là thông tin đầu vào; nhãn là mục tiêu cần dự đoán trong học có giám sát.
- Phân loại dự đoán lớp, hồi quy dự đoán giá trị số; phân cụm tìm nhóm trong dữ liệu chưa có nhãn.
- Phân loại kiểu dữ liệu theo ý nghĩa, không chỉ theo hình thức biểu diễn.

## 10. Bài học tiếp theo

Tiếp theo, học cách biến dữ liệu thành mô hình và xem mô hình được tối ưu, đánh giá ra sao trong [Huấn luyện mô hình, hàm mất mát và chia tập dữ liệu](../02-hoc-co-giam-sat/01-huan-luyen-mo-hinh-ham-mat-mat-va-chia-tap-du-lieu.md).
