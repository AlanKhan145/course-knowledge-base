---
id: "ds-ml--14"
title: "Dự báo chuỗi thời gian"
description: "Giải thích dữ liệu chuỗi thời gian và so sánh hai cách tạo dự báo nhiều bước để chọn quy trình phù hợp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "chuoi-thoi-gian", "du-bao"]
objectives:
  - "Giải thích chuỗi thời gian và đặc điểm thứ tự thời gian của dữ liệu."
  - "Mô tả cách tạo đặc trưng và nhãn cho bài toán dự báo."
  - "So sánh dự báo nhiều bước đệ quy với dự báo trực tiếp."
  - "Vận dụng quy trình chia dữ liệu theo thời gian để lập kế hoạch dự báo."
prerequisites:
  - "Học không giám sát và xử lý văn bản"
assessment: true
---

# Dự báo chuỗi thời gian
> [!SUMMARY] Tóm tắt nhanh
> Bài học giới thiệu dữ liệu chuỗi thời gian và hai cách dự báo nhiều bước: đệ quy và trực tiếp. Hiểu sự khác nhau giúp ta lập dự báo phù hợp mà không vô tình dùng thông tin tương lai.

## 1. Tổng quan
Nhiều dữ liệu được ghi nhận theo thời gian: doanh số mỗi ngày, nhiệt độ mỗi giờ hoặc số lượt truy cập mỗi tuần. Khi thứ tự và khoảng cách thời gian có ý nghĩa, ta cần xét chúng như một chuỗi thay vì xáo trộn tùy ý. Dự báo chuỗi thời gian dùng các quan sát đã có để ước lượng giá trị ở thời điểm sau. Bài này thuộc nhóm thuật toán tiêu biểu, nối tiếp các phương pháp học không giám sát và xử lý văn bản bằng một kiểu bài toán có cấu trúc thời gian riêng.

## 2. Mục tiêu học tập
- [ ] Giải thích chuỗi thời gian và đặc điểm thứ tự thời gian của dữ liệu.
- [ ] Mô tả cách tạo đặc trưng và nhãn cho bài toán dự báo.
- [ ] So sánh dự báo nhiều bước đệ quy với dự báo trực tiếp.
- [ ] Vận dụng quy trình chia dữ liệu theo thời gian để lập kế hoạch dự báo.

## 3. Kiến thức cần chuẩn bị
Bài trước là [Học không giám sát và xử lý văn bản](./02-hoc-khong-giam-sat-va-xu-ly-van-ban.md). Bạn nên nhớ mô hình học từ các mẫu và đặc trưng, còn nhãn là điều cần dự đoán trong học có giám sát. Với dữ liệu thời gian, vị trí của mỗi quan sát cũng mang thông tin: giá trị hôm qua có thể giúp dự đoán hôm nay.

## 4. Thử đoán trước
1. Vì sao không nên xáo trộn ngẫu nhiên các ngày trước khi đánh giá dự báo ngày mai?
2. Nếu cần dự báo ba ngày tới, điều gì xảy ra khi dự báo ngày thứ hai dùng dự báo của ngày thứ nhất?
3. Hai mô hình cho từng mốc tương lai có thể có lợi thế gì so với một mô hình lặp lại?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu chuỗi thời gian
**Time series data** (dữ liệu chuỗi thời gian) là các quan sát được sắp theo thời điểm. Một chuỗi thường có thời điểm đo và giá trị đo, chẳng hạn ngày cùng số đơn hàng. Khoảng cách giữa các mốc có thể đều (mỗi ngày) hoặc không đều (các lần phát sinh giao dịch). Trước khi mô hình hóa, cần hiểu tần suất, đơn vị đo, mốc thiếu và liệu thời gian có được ghi đúng.

Dự báo thường dùng một phần quá khứ để ước lượng tương lai. Ta có thể mô tả bài toán bằng cửa sổ trễ: từ những giá trị gần đây $y_{t-2}, y_{t-1}, y_t$ dự đoán $y_{t+1}$. Đây là bài toán hồi quy nếu giá trị đích là số liên tục. Các đặc trưng bổ sung như thứ trong tuần hoặc ngày lễ có thể hữu ích nếu chúng được biết tại thời điểm dự báo.

### 5.2. Từ một bước đến nhiều bước
**Time series forecasting** (dự báo chuỗi thời gian) là ước lượng một hoặc nhiều giá trị tương lai dựa trên dữ liệu sẵn có. Dự báo một bước chỉ nhắm mốc kế tiếp. Dự báo nhiều bước cần tạo một dãy tương lai, ví dụ từ hôm nay dự báo ba ngày kế tiếp. Hai chiến lược trong bài là đệ quy và trực tiếp.

```mermaid
flowchart LR
A["Quan sát quá khứ"] --> B["Tạo đặc trưng trễ"]
B --> C["Huấn luyện mô hình"]
C --> D["Dự báo một hoặc nhiều mốc"]
```

### 5.3. Dự báo nhiều bước đệ quy
**Recursive multi-step forecasting** (dự báo nhiều bước đệ quy) huấn luyện một mô hình dự báo một bước. Khi cần đi xa hơn, mô hình dùng dự báo vừa tạo như một đầu vào cho lần tiếp theo. Quy trình có dạng: quan sát quá khứ → dự báo ngày kế → ghép dự báo vào cửa sổ → dự báo ngày tiếp nữa.

Cách này tái sử dụng một mô hình và thường đơn giản khi cần nhiều mốc. Tuy nhiên, sai số ở bước đầu có thể truyền sang các bước sau. Mô hình cũng phải xử lý đầu vào dự báo do chính nó tạo ra, có thể khác với dữ liệu quan sát dùng lúc huấn luyện.

### 5.4. Dự báo nhiều bước trực tiếp
**Direct multi-step forecasting** (dự báo nhiều bước trực tiếp) tạo dự báo cho các mốc tương lai mà không lấy dự báo ở mốc trước làm đầu vào của mô hình kế tiếp. Một cách phổ biến là huấn luyện một mô hình riêng cho từng chân trời: một mô hình cho ngày kế, một mô hình cho ngày thứ hai, và tiếp tục như vậy. Cũng có thể huấn luyện một mô hình xuất đồng thời nhiều giá trị.

Chiến lược này tránh chuỗi lan truyền dự báo đệ quy, nhưng cần quản lý nhiều đầu ra hoặc nhiều mô hình. Mỗi chân trời có thể có sai số và đặc điểm khác nhau. Không có chiến lược nào luôn tốt hơn; lựa chọn phụ thuộc khoảng dự báo, dữ liệu và năng lực triển khai.

| Khía cạnh | Đệ quy | Trực tiếp |
|---|---|---|
| Cách tạo nhiều mốc | Dùng dự báo trước làm đầu vào tiếp | Dự báo các mốc riêng hoặc đồng thời |
| Số mô hình | Thường một mô hình một bước | Có thể nhiều mô hình hoặc một mô hình nhiều đầu ra |
| Điểm cần chú ý | Sai số có thể tích lũy | Nhiều đầu ra cần huấn luyện và bảo trì |
| Khi cân nhắc | Muốn quy trình gọn, dự báo tuần tự | Muốn tránh phụ thuộc đầu vào dự báo của bước trước |

## 6. Giải thích chi tiết
Để huấn luyện, ta biến chuỗi thành các cặp đầu vào và đích. Nếu dùng ba giá trị gần nhất, một hàng đặc trưng có thể gồm ba ngày trước, còn nhãn là ngày kế tiếp. Cửa sổ trượt qua chuỗi để tạo nhiều mẫu. Với dự báo trực tiếp đến nhiều chân trời, nhãn có thể là một vector gồm nhiều ngày sau; hoặc mỗi chân trời có nhãn riêng.

Chia dữ liệu cần tôn trọng thời gian. Huấn luyện trên giai đoạn cũ, kiểm tra trên giai đoạn mới mô phỏng tốt hơn việc dự đoán tương lai. Chia ngẫu nhiên có thể đặt quan sát tương lai vào tập huấn luyện trong khi quá khứ nằm ở tập kiểm tra, tạo đánh giá quá lạc quan. Mọi phép biến đổi cần được khớp trên phần huấn luyện, rồi áp dụng cho phần kiểm tra.

> [!WARNING] Rò rỉ tương lai
> Không dùng giá trị thật của ngày mai làm đặc trưng khi dự báo hôm nay. Dữ liệu có sẵn phải đúng với thời điểm ra quyết định.

> [!TIP] Chọn chân trời
> Xác định trước cần dự báo bao xa và dự báo được cập nhật lúc nào. Chiến lược tốt cho ngày kế tiếp chưa chắc phù hợp khi cần một dãy dài.

> [!NOTE] Mốc thời gian
> Nếu tần suất không đều hoặc có khoảng trống, hãy xử lý rõ ý nghĩa của khoảng thiếu trước khi tạo cửa sổ. Điền giá trị tùy tiện có thể làm sai quan hệ giữa các bước.

Một đường cơ sở đơn giản là dùng giá trị gần nhất làm dự báo kế tiếp. Đây không phải yêu cầu bắt buộc, nhưng giúp kiểm tra mô hình phức tạp có thực sự cải thiện hay không. Khi đánh giá, tính sai số trên từng chân trời cũng hữu ích: sai số trung bình của toàn dãy có thể che khuất việc mô hình chỉ yếu ở các mốc xa.

## 7. Ví dụ minh họa
Giả sử một cửa hàng có số đơn hàng mỗi ngày và muốn dự báo ba ngày kế tiếp. Ta ký hiệu số đơn hàng là $y_t$.

1. **Sắp xếp dữ liệu:** đảm bảo mỗi giá trị gắn với đúng ngày, theo thứ tự tăng dần.
2. **Tạo đầu vào:** chọn cửa sổ ba ngày, gồm $y_{t-2}, y_{t-1}, y_t$. Nhãn huấn luyện một bước là $y_{t+1}$.
3. **Tạo tập kiểm tra:** giữ phần ngày gần hiện tại hơn làm kiểm tra, không trộn ngẫu nhiên các ngày.
4. **Cách đệ quy:** dự báo $y_{t+1}$, rồi dùng giá trị dự báo đó cùng hai giá trị cuối của cửa sổ để dự báo $y_{t+2}$. Lặp lại để nhận $y_{t+3}$. Nếu sai số ở bước đầu lớn, nó ảnh hưởng đầu vào bước sau.
5. **Cách trực tiếp:** huấn luyện đầu ra cho từng chân trời, hoặc một mô hình dự báo cả ba giá trị từ cửa sổ ban đầu. Các dự báo không phụ thuộc vào dự báo vừa tạo, nhưng cần dữ liệu và cấu hình đầu ra phù hợp.
6. **So sánh:** đánh giá từng chân trời trên cùng khoảng kiểm tra. Chọn cách có sai số phù hợp với nhu cầu vận hành, đồng thời cân nhắc độ phức tạp và khả năng cập nhật.

Không thể kết luận cách nào tốt hơn chỉ từ việc xem tên chiến lược. Cần đánh giá trên dữ liệu quá khứ được giữ lại, theo đúng cách hệ thống sẽ được dùng.

## 8. Thực hành
Một thư viện ghi số lượt mượn sách mỗi ngày. Hãy lập kế hoạch dự báo bốn ngày tiếp theo bằng cả chiến lược đệ quy và trực tiếp. Không cần dùng thư viện hay tính sai số.

- [ ] Nêu rõ giá trị nào là đặc trưng và giá trị nào là nhãn cho dự báo một bước.
- [ ] Mô tả cách đệ quy tạo ra dự báo ngày thứ hai đến ngày thứ tư.
- [ ] Mô tả cách trực tiếp tạo dự báo cho bốn ngày.
- [ ] Nêu một nguy cơ rò rỉ dữ liệu và cách chia tập theo thời gian.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đặc trưng có thể là các giá trị mượn trong cửa sổ gần nhất; nhãn một bước là số lượt mượn ngày kế tiếp. Với đệ quy, dự báo ngày đầu tiên được đưa vào cửa sổ để dự báo ngày tiếp theo, rồi lặp đến ngày thứ tư. Với trực tiếp, huấn luyện đầu ra cho từng chân trời hoặc một vector bốn giá trị từ cửa sổ ban đầu. Chia các ngày đầu làm huấn luyện và các ngày sau làm kiểm tra; không dùng lượt mượn thực tế trong tương lai làm đặc trưng cho thời điểm dự báo.

</details>

## 9. Những lỗi thường gặp
- **Nhầm chuỗi thời gian với bảng có hàng độc lập** — thứ tự thời gian có ý nghĩa, nên không xáo trộn tùy tiện trước khi chia tập.
- **Nhầm dự báo nhiều bước đệ quy với dự báo trực tiếp** — đệ quy dùng dự báo trước làm đầu vào; trực tiếp tạo các mốc mà không dựa vào dự báo trung gian.
- **Nhầm ngày dự báo với cửa sổ đầu vào** — cửa sổ chứa quá khứ đã biết, còn nhãn nằm sau cửa sổ.
- **Nhầm dữ liệu tương lai với đặc trưng hợp lệ** — chỉ dùng thông tin có thể biết tại thời điểm dự báo.

## 10. Giải thích bằng lời của bạn
1. Viết một định nghĩa ngắn cho dữ liệu chuỗi thời gian và nêu một ví dụ.
2. Giải thích bằng lời cách cửa sổ trễ tạo thành mẫu huấn luyện.
3. So sánh điều được dùng làm đầu vào ở bước tiếp theo của chiến lược đệ quy và trực tiếp.
4. Nêu cách bạn sẽ chia dữ liệu để kiểm tra dự báo tương lai.

## 11. Câu hỏi ôn tập
### Câu 1
Dữ liệu nào là ví dụ rõ nhất về chuỗi thời gian?

A. Danh sách tên sản phẩm được sắp theo bảng chữ cái  
B. Số đơn hàng được ghi nhận mỗi ngày theo ngày phát sinh  
C. Bảng màu sắc của các mặt hàng trong kho  
D. Danh sách nhãn sản phẩm không có mốc đo  

**Đáp án:** B. **Giải thích:** Các quan sát gắn với thời điểm và thứ tự ngày có ý nghĩa. Những lựa chọn khác không mô tả phép đo theo thời gian.

### Câu 2
Trong dự báo nhiều bước đệ quy, mô hình tạo dự báo ngày thứ hai bằng cách nào?

A. Dùng dự báo ngày thứ nhất làm một phần đầu vào  
B. Xáo trộn toàn bộ chuỗi rồi lấy trung bình  
C. Bỏ cửa sổ quá khứ sau khi dự báo ngày đầu  
D. Chỉ dùng nhãn thật của ngày cuối tập kiểm tra  

**Đáp án:** A. **Giải thích:** Chiến lược đệ quy đưa dự báo vừa tạo vào cửa sổ cho bước tiếp theo. Các lựa chọn còn lại không phải cơ chế đệ quy và có thể gây sai lệch.

### Câu 3
Đặc điểm nào mô tả đúng dự báo trực tiếp nhiều bước?

A. Luôn cần lấy dự báo bước trước làm đầu vào bước sau  
B. Chỉ dùng được khi chuỗi có đúng một quan sát  
C. Có thể dùng mô hình riêng theo chân trời hoặc đầu ra nhiều giá trị  
D. Không cần tách dữ liệu huấn luyện và kiểm tra  

**Đáp án:** C. **Giải thích:** Trực tiếp có thể dùng mô hình theo từng chân trời hoặc mô hình nhiều đầu ra. Nó vẫn cần đánh giá và không bắt buộc dùng dự báo trung gian.

### Câu 4
Chọn các hành động phù hợp để đánh giá dự báo tương lai (chọn nhiều).

A. Giữ dữ liệu kiểm tra ở giai đoạn sau dữ liệu huấn luyện  
B. Đưa giá trị thật trong tương lai vào đặc trưng để mô hình dễ học  
C. Xáo trộn mọi thời điểm rồi chia ngẫu nhiên mặc định  
D. Đánh giá sai số riêng theo từng chân trời dự báo  

**Đáp án:** A, D. **Giải thích:** Chia theo thứ tự thời gian và xem sai số theo chân trời phản ánh đúng mục tiêu dự báo. B gây rò rỉ, còn C có thể làm thông tin tương lai lọt vào huấn luyện.

### Câu 5
Đúng hay sai: Một dự báo đệ quy sai ở bước đầu có thể ảnh hưởng đến các dự báo ở bước sau.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dự báo trước được dùng làm đầu vào cho bước tiếp theo nên sai số có thể lan truyền.

### Câu 6
Một nhóm cần dự báo nhiều ngày tiếp theo. Vì sao nhóm có thể cân nhắc chiến lược trực tiếp?

A. Chiến lược này luôn đảm bảo sai số bằng không  
B. Nó không dùng dự báo mốc trước làm đầu vào cho mốc sau  
C. Nó loại bỏ nhu cầu dữ liệu lịch sử  
D. Nó khiến mọi chân trời có cùng đặc điểm  

**Đáp án:** B. **Giải thích:** Dự báo trực tiếp tránh phụ thuộc tuần tự vào dự báo trung gian. Điều đó không đảm bảo chính xác tuyệt đối và vẫn cần lịch sử để học.

### Câu 7
Vì sao chia ngẫu nhiên có thể gây đánh giá quá lạc quan cho bài toán dự báo chuỗi thời gian? **Đáp án:** Chia ngẫu nhiên có thể đưa các quan sát tương lai vào tập huấn luyện trong khi quá khứ nằm ở tập kiểm tra. Khi đó phép đánh giá không còn mô phỏng đúng việc chỉ biết quá khứ để dự báo tương lai.

## 12. Tóm tắt kiến thức
- Chuỗi thời gian là các quan sát có thứ tự thời gian mang ý nghĩa.
- Dự báo dùng dữ liệu đã biết để ước lượng một hoặc nhiều mốc tương lai.
- Chiến lược đệ quy lặp mô hình một bước và có thể tích lũy sai số.
- Chiến lược trực tiếp dự báo các chân trời không dựa vào dự báo trung gian, nhưng cần quản lý đầu ra hoặc mô hình.
- Chia tập theo thời gian và tránh rò rỉ tương lai để đánh giá sát cách sử dụng thực tế.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa: Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Khái niệm nên tự đọc thêm: cửa sổ trượt, chân trời dự báo, đánh giá chuỗi thời gian, rò rỉ dữ liệu.

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Các thuật toán tiêu biểu](./04-on-tap-cac-thuat-toan-tieu-bieu.md) để hệ thống lại các nhóm thuật toán đã học trong module.
