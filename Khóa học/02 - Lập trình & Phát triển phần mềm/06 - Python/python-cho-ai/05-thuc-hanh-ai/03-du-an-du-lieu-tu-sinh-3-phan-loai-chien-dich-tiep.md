---
id: "pyai--27"
title: "Dự án dữ liệu tự sinh 3: phân loại chiến dịch tiếp thị"
description: "Tạo dữ liệu khách hàng có thể tái lập, xây dựng bộ phân loại phản hồi và đọc kết quả bằng precision, recall cùng ma trận nhầm lẫn."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "phân-loại", "dữ-liệu-tự-sinh"]
objectives:
  - "Giải thích cách sinh đặc trưng khách hàng và nhãn phản hồi có kiểm soát."
  - "Vận dụng làm sạch, mã hóa dữ liệu và chia tập đúng quy trình."
  - "So sánh đường cơ sở phân loại qua ma trận nhầm lẫn, precision và recall."
  - "Nhận diện mất cân bằng lớp và nguy cơ rò rỉ dữ liệu."
prerequisites:
  - "Dự án dữ liệu tự sinh 2: dự đoán giá nhà"
assessment: true
---

# Dự án dữ liệu tự sinh 3: phân loại chiến dịch tiếp thị

> [!SUMMARY] Tóm tắt nhanh
> Bài này xây dựng một quy trình nhỏ để dự đoán khách hàng có phản hồi chiến dịch tiếp thị hay không. Ta học cách tạo dữ liệu thử nghiệm, đánh giá nhiều loại lỗi và tránh kết luận quá mức từ dữ liệu mô phỏng.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một chiến dịch tiếp thị thường gửi thông điệp đến nhiều khách hàng, nhưng không phải ai cũng phản hồi. Phân loại giúp ước lượng nhóm nào có khả năng phản hồi để hỗ trợ ưu tiên phân tích, chứ không tự quyết định thay doanh nghiệp. Bài này tiếp nối dự án dự đoán giá nhà: thay vì dự đoán một con số liên tục, ta dự đoán một nhãn như “có phản hồi” hoặc “không phản hồi”. Dữ liệu được sinh bằng Python để thực hành quy trình; kết quả mô hình trên dữ liệu tự tạo không chứng minh hiệu quả trong thực tế.

## 2. Mục tiêu học tập

- [ ] Giải thích cách sinh đặc trưng khách hàng và nhãn phản hồi có kiểm soát.
- [ ] Vận dụng làm sạch, mã hóa dữ liệu và chia tập đúng quy trình.
- [ ] So sánh đường cơ sở phân loại qua ma trận nhầm lẫn, precision và recall.
- [ ] Nhận diện mất cân bằng lớp và nguy cơ rò rỉ dữ liệu.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Dự án dữ liệu tự sinh 2: dự đoán giá nhà](./02-du-an-du-lieu-tu-sinh-2-du-doan-gia-nha.md). Cần nhớ DataFrame chứa các hàng quan sát và cột đặc trưng; mô hình học từ đặc trưng đầu vào để dự đoán mục tiêu. Trong bài này, mục tiêu là nhãn phân loại, không phải giá trị số liên tục.

## 4. Thử đoán trước

1. Nếu mô hình dự đoán tất cả khách hàng đều không phản hồi, khi nào độ chính xác vẫn có thể trông cao?
2. Vì sao không nên dùng kết quả phản hồi để làm đặc trưng dự đoán phản hồi?
3. Khi cần tìm phần lớn khách hàng sẽ phản hồi, nên xem precision hay recall?

## 5. Kiến thức cốt lõi

### 5.1. Sinh đặc trưng và nhãn

**Feature** (đặc trưng) là thông tin đầu vào như số lần mua gần đây, số ngày từ lần tương tác trước, kênh liên hệ hoặc nhóm khách hàng. **Label** (nhãn) là kết quả cần dự đoán, ở đây có thể mã hóa “có phản hồi” thành 1 và “không phản hồi” thành 0.

Dữ liệu tự sinh nên có quy tắc dễ hiểu: chẳng hạn, trong mô phỏng, tương tác gần đây và số lần mua có thể làm xác suất phản hồi tăng. Có thể thêm nhiễu ngẫu nhiên để nhãn không được xác định hoàn toàn bởi một quy tắc đơn giản. Đây là lựa chọn thiết kế dữ liệu, không phải quy luật thị trường.

### 5.2. Làm sạch và mã hóa

Kiểm tra giá trị thiếu, kiểu dữ liệu, giá trị ngoài phạm vi hợp lý và nhãn bị viết không nhất quán. Biến số như số ngày có thể giữ dạng số; biến phân loại như kênh “email” hoặc “tin nhắn” cần được **encoding** (mã hóa) thành dạng mô hình xử lý được. One-hot encoding tạo cột chỉ báo cho từng nhóm, tránh áp đặt thứ tự giả giữa các kênh.

### 5.3. Đường cơ sở và đánh giá

**Baseline** (đường cơ sở) là cách dự đoán đơn giản để làm mốc so sánh, ví dụ luôn đoán lớp phổ biến nhất. Một mô hình phức tạp chỉ hữu ích nếu cải thiện đáng kể theo thước đo phù hợp và giữ được kết quả trên dữ liệu chưa dùng để huấn luyện.

| Công cụ | Câu hỏi trả lời | Lưu ý |
|---|---|---|
| Ma trận nhầm lẫn | Dự đoán đúng và sai ở từng lớp ra sao? | Cần biết lớp nào được coi là dương tính |
| Precision | Trong số dự đoán dương tính, bao nhiêu là đúng? | Thấp nghĩa là nhiều cảnh báo nhầm |
| Recall | Trong số dương tính thật, tìm được bao nhiêu? | Thấp nghĩa là bỏ sót nhiều trường hợp |
| Accuracy | Tổng thể dự đoán đúng bao nhiêu? | Có thể gây hiểu nhầm khi lớp lệch |

### 5.4. Quy trình không rò rỉ

**Data leakage** (rò rỉ dữ liệu) xảy ra khi thông tin không nên có tại thời điểm dự đoán lọt vào đặc trưng hoặc quy trình huấn luyện. Chia dữ liệu thành tập huấn luyện và kiểm tra trước khi học các phép biến đổi từ dữ liệu. Với one-hot encoding hoặc điền giá trị thiếu, hãy khớp phép biến đổi trên tập huấn luyện rồi áp dụng sang tập kiểm tra. Nhãn phản hồi sau chiến dịch không thể là đầu vào để dự đoán phản hồi trước chiến dịch.

```mermaid
flowchart LR
A["Sinh đặc trưng và nhãn"] --> B["Kiểm tra và làm sạch"]
B --> C["Chia tập huấn luyện và kiểm tra"]
C --> D["Mã hóa và huấn luyện trên tập huấn luyện"]
D --> E["Dự đoán tập kiểm tra"]
E --> F["Đọc ma trận và thước đo"]
```

## 6. Giải thích chi tiết

Với phân loại nhị phân, ta gọi lớp cần quan tâm là dương tính, ví dụ “có phản hồi”. Dương tính thật là khách có phản hồi và mô hình dự đoán có; dương tính giả là mô hình dự đoán có nhưng thực tế không; âm tính giả là khách có phản hồi nhưng mô hình bỏ sót. Âm tính thật là khách không phản hồi và được dự đoán đúng.

Precision bằng số dương tính thật chia cho tổng số dự đoán dương tính. Recall bằng số dương tính thật chia cho tổng số dương tính thực tế. Nếu nhóm tiếp thị chỉ có nguồn lực liên hệ lại ít khách, precision cao giúp hạn chế liên hệ nhầm. Nếu mục tiêu là không bỏ sót người có khả năng phản hồi, recall có thể quan trọng hơn. Hai mục tiêu này có thể xung đột; cần chọn theo chi phí của từng loại lỗi.

> [!TIP] Chọn thước đo
> Hãy xác định trước hậu quả của dương tính giả và âm tính giả. Sau đó mới chọn thước đo và ngưỡng dự đoán phù hợp.

**Class imbalance** (mất cân bằng lớp) là tình trạng một nhãn xuất hiện nhiều hơn hẳn nhãn kia. Khi phần lớn khách không phản hồi, mô hình luôn đoán “không” có thể đạt accuracy cao nhưng recall của lớp phản hồi bằng không. Vì vậy hãy xem ma trận nhầm lẫn và thước đo riêng theo lớp; accuracy không đủ để đánh giá.

> [!WARNING] Tránh rò rỉ
> Cột được tạo sau chiến dịch, chẳng hạn trạng thái đã nhận ưu đãi, có thể tiết lộ trực tiếp nhãn. Nếu dùng cột đó, điểm đánh giá sẽ không phản ánh dự đoán trước chiến dịch.

Đường cơ sở luôn đoán lớp phổ biến cung cấp mốc tối thiểu, không phải giải pháp kinh doanh mặc định. Khi dữ liệu mô phỏng được tạo từ quy tắc đơn giản, mô hình dễ học lại chính quy tắc ấy. Trong dữ liệu thật, hành vi còn chịu ảnh hưởng của cách lấy mẫu, thời điểm, nội dung chiến dịch và nhiều yếu tố không có trong bảng.

## 7. Ví dụ minh họa

Giả sử một nhóm tạo dữ liệu mô phỏng gồm các cột `days_since_contact`, `purchases` và `channel`, cùng nhãn `responded`. Ta muốn ước lượng khách có phản hồi trước khi gửi chiến dịch.

1. Xác định `responded` là nhãn; ba cột còn lại là đặc trưng có sẵn trước chiến dịch. Loại bỏ mã kết quả được ghi sau khi chiến dịch kết thúc.
2. Kiểm tra số ngày và số lần mua là số, kiểm tra thiếu dữ liệu, rồi mã hóa `channel` dạng one-hot. Lý do là tên kênh là văn bản và không có thứ tự tự nhiên.
3. Chia tập dữ liệu. Học cách điền thiếu và danh sách cột mã hóa từ tập huấn luyện, rồi áp dụng cùng phép biến đổi lên tập kiểm tra.
4. So sánh mô hình với đường cơ sở luôn chọn nhãn phổ biến nhất. Đọc ma trận nhầm lẫn để biết có bỏ sót người phản hồi không; đọc precision và recall để thấy loại lỗi đang ưu tiên.
5. Nếu lớp phản hồi hiếm, accuracy đơn lẻ có thể đánh lừa. Ghi rõ cách chia tập, lớp dương tính và thước đo báo cáo để người khác hiểu kết quả.

## 8. Thực hành

Tạo một DataFrame mô phỏng với đặc trưng số `days_since_contact`, `purchases`, đặc trưng phân loại `channel` và nhãn `responded`. Không cần đặt mục tiêu điểm số. Hãy viết một quy trình có thể chạy lại và giải thích lựa chọn của mình.

- [ ] Chọn một cách sinh nhãn có liên hệ hợp lý với đặc trưng và thêm yếu tố ngẫu nhiên.
- [ ] Kiểm tra kiểu dữ liệu, giá trị thiếu và số lượng của từng nhãn.
- [ ] Chia dữ liệu trước khi khớp phép mã hóa hoặc điền thiếu.
- [ ] Tạo đường cơ sở dựa trên lớp phổ biến nhất.
- [ ] Lập ma trận nhầm lẫn và tính precision, recall cho lớp phản hồi.
- [ ] Viết hai câu giải thích giới hạn của dữ liệu tự sinh và nguy cơ rò rỉ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải tốt xác định rõ nhãn là `responded`, chỉ dùng đặc trưng có trước chiến dịch, kiểm tra phân bố nhãn rồi chia tập. Mã hóa kênh và điền giá trị thiếu được khớp trên phần huấn luyện, sau đó dùng lại trên phần kiểm tra. So sánh mô hình với dự đoán lớp phổ biến nhất bằng ma trận nhầm lẫn, precision và recall; nếu lớp lệch, không kết luận chỉ từ accuracy. Nhãn sinh theo quy tắc nhân tạo chỉ kiểm tra được mã và cách diễn giải, chưa chứng minh khả năng dự đoán khách hàng thật.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đặc trưng với nhãn** — đặc trưng là đầu vào sẵn có lúc dự đoán; nhãn là kết quả cần ước lượng.
- **Nhầm precision với recall** — precision xét độ tin cậy của dự đoán dương; recall xét mức bao phủ các trường hợp dương thật.
- **Nhầm accuracy cao với mô hình hữu ích** — khi lớp lệch, dự đoán lớp đông có thể đạt accuracy cao mà bỏ sót lớp cần quan tâm.
- **Nhầm mã hóa toàn bộ dữ liệu trước khi chia với quy trình an toàn** — phép biến đổi có thể học thông tin từ tập kiểm tra; chỉ khớp trên tập huấn luyện.

## 10. Giải thích bằng lời của bạn

1. Đặc trưng và nhãn trong bài toán phản hồi chiến dịch khác nhau thế nào?
2. Khi nào nhóm tiếp thị cần ưu tiên precision, khi nào cần ưu tiên recall?
3. Vì sao đường cơ sở luôn đoán lớp phổ biến vẫn hữu ích?
4. Nêu một ví dụ rò rỉ dữ liệu có thể làm đánh giá mô hình sai lệch.

## 11. Câu hỏi ôn tập

### Câu 1

Trong bài toán dự đoán phản hồi trước chiến dịch, đâu là nhãn mục tiêu?

A. Kênh liên hệ được chọn trước chiến dịch  
B. Số ngày từ lần liên hệ gần nhất  
C. Trạng thái khách có phản hồi hay không  
D. Số lần mua trước chiến dịch  

**Đáp án:** C. **Giải thích:** Nhãn là kết quả cần dự đoán; các thông tin có trước chiến dịch có thể là đặc trưng.

### Câu 2

Nhóm muốn biết trong số khách được mô hình dự đoán sẽ phản hồi, tỷ lệ nào thực sự phản hồi. Nên xem chỉ số nào?

A. Precision  
B. Recall  
C. Accuracy  
D. Số lượng đặc trưng  

**Đáp án:** A. **Giải thích:** Precision đo tỷ lệ dự đoán dương tính đúng trong toàn bộ dự đoán dương tính.

### Câu 3

Vì sao mô hình dự đoán tất cả khách đều không phản hồi có thể có accuracy cao?

A. Vì dự đoán lớp dương luôn được ưu tiên  
B. Vì nhãn phản hồi chắc chắn không có nhiễu  
C. Vì ma trận nhầm lẫn chỉ đếm dự đoán đúng  
D. Vì lớp không phản hồi có thể chiếm phần lớn dữ liệu  

**Đáp án:** D. **Giải thích:** Khi lớp âm chiếm đa số, đoán toàn bộ là âm có thể đúng nhiều trường hợp nhưng bỏ sót lớp dương.

### Câu 4

Chọn các hành động giúp giảm nguy cơ rò rỉ dữ liệu trong quy trình (chọn nhiều).

A. Dùng trạng thái kết quả sau chiến dịch làm đặc trưng trước chiến dịch  
B. Chia tập trước khi khớp phép điền thiếu  
C. Khớp bộ mã hóa trên tập huấn luyện rồi áp dụng lên tập kiểm tra  
D. Tính số liệu toàn bộ dữ liệu rồi dùng để biến đổi tập kiểm tra  

**Đáp án:** B, C. **Giải thích:** Chia trước và chỉ học phép biến đổi trên tập huấn luyện giúp tập kiểm tra không ảnh hưởng quá trình học.

### Câu 5

Đúng hay sai: Mất cân bằng lớp khiến accuracy có thể cao dù mô hình bỏ sót nhiều trường hợp thuộc lớp thiểu số.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lớp đông có thể chi phối accuracy, vì vậy cần xem kết quả theo từng lớp và ma trận nhầm lẫn.

### Câu 6

Một dương tính giả trong phân loại phản hồi chiến dịch có nghĩa là gì?

A. Khách có phản hồi nhưng mô hình dự đoán không phản hồi  
B. Khách không phản hồi nhưng mô hình dự đoán có phản hồi  
C. Khách có phản hồi và mô hình dự đoán đúng  
D. Khách không phản hồi và mô hình dự đoán đúng  

**Đáp án:** B. **Giải thích:** Dương tính giả là dự đoán thuộc lớp dương trong khi thực tế thuộc lớp âm.

### Câu 7

Vì sao kết quả tốt trên dữ liệu tự sinh chưa đủ chứng minh mô hình dùng tốt cho chiến dịch thật?

**Đáp án:** Vì dữ liệu tự sinh phản ánh quy tắc mô phỏng do người tạo đặt ra, không nhất thiết phản ánh hành vi khách hàng thật. Cần dữ liệu phù hợp với bối cảnh triển khai và đánh giá cẩn thận trước khi sử dụng.

## 12. Tóm tắt kiến thức

- Đặc trưng là đầu vào có sẵn; nhãn phản hồi là kết quả cần dự đoán.
- Làm sạch và mã hóa dữ liệu trước khi huấn luyện, nhưng khớp phép biến đổi trên tập huấn luyện.
- Đường cơ sở là mốc so sánh; ma trận nhầm lẫn, precision và recall giúp đọc rõ từng loại lỗi.
- Mất cân bằng lớp làm accuracy dễ gây hiểu nhầm; cần xem hiệu quả trên lớp quan tâm.
- Loại thông tin xuất hiện sau kết quả khỏi đặc trưng và xem dữ liệu tự sinh là công cụ luyện quy trình.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- Phân loại nhị phân, ma trận nhầm lẫn, precision và recall
- Mã hóa biến phân loại và quy trình tiền xử lý dữ liệu
- Rò rỉ dữ liệu trong học máy

## 14. Bài học tiếp theo

Tiếp tục với [Dự án tích hợp: khám phá dữ liệu và báo cáo](./04-du-an-tich-hop-kham-pha-du-lieu-va-bao-cao.md) để kết hợp các kỹ năng xử lý dữ liệu và trình bày kết quả thành một quy trình hoàn chỉnh.
