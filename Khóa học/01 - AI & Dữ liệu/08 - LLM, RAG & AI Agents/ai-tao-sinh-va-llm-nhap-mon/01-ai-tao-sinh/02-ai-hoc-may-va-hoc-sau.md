---
id: "genai--02"
title: "AI, học máy và học sâu"
description: "Phân biệt được AI, học máy và học sâu, giải thích cách máy học từ dữ liệu và chọn hướng tiếp cận phù hợp cho một bài toán đơn giản."
order: 2
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "hoc-may", "hoc-sau", "mang-no-ron"]
objectives:
  - "Phân biệt trí tuệ nhân tạo, học máy và học sâu cùng quan hệ bao hàm giữa chúng"
  - "So sánh cách con người học với cách máy học qua một ví dụ cụ thể"
  - "Giải thích cách một mạng nơ-ron nhiều lớp xử lý thông tin"
  - "Vận dụng để chọn giữa luật viết tay, học máy và học sâu cho một bài toán"
prerequisites:
  - "Bài trước: AI tạo sinh là gì và tác động của nó"
assessment: true
---

# AI, học máy và học sâu

> [!SUMMARY] Tóm tắt nhanh
> AI là mục tiêu làm cho máy xử lý được những việc cần trí thông minh. Học máy là cách đạt mục tiêu đó bằng việc học từ dữ liệu, còn học sâu là học máy dùng mạng nơ-ron nhiều lớp, nền tảng của AI tạo sinh ngày nay.

## 1. Tổng quan

Ba cụm từ "trí tuệ nhân tạo", "học máy" và "học sâu" thường bị dùng thay cho nhau, dù chúng không cùng một nghĩa. Nhầm lẫn này khiến ta khó hiểu một sản phẩm thật sự làm gì, cần bao nhiêu dữ liệu và có thể sai ở đâu. Bài này tách ba khái niệm, so sánh cách máy học với cách con người học, rồi nhìn vào bên trong mạng nơ-ron ở mức trực giác. Đây là nền móng trước khi khóa học bàn đến nguyên tắc dùng AI tạo sinh, mô hình ngôn ngữ lớn và Transformer.

## 2. Mục tiêu học tập

- [ ] Phân biệt trí tuệ nhân tạo, học máy và học sâu cùng quan hệ bao hàm giữa chúng.
- [ ] So sánh cách con người học với cách máy học qua một ví dụ cụ thể.
- [ ] Giải thích cách một mạng nơ-ron nhiều lớp xử lý thông tin.
- [ ] Vận dụng để chọn giữa luật viết tay, học máy và học sâu cho một bài toán.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước bài [AI tạo sinh là gì và tác động của nó](./01-ai-tao-sinh-la-gi-va-tac-dong-cua-no.md).

Hai ý cần nhớ:

- **AI tạo sinh** là loại AI tạo ra nội dung mới, ví dụ văn bản, hình ảnh hoặc mã lập trình.
- **Dữ liệu** là tập hợp các ví dụ mà máy có thể đọc được, chẳng hạn ảnh, câu văn hay các dòng trong bảng tính.

## 4. Thử đoán trước

Trả lời trong đầu trước khi đọc tiếp.

1. Một chương trình chỉ gồm các câu lệnh "nếu thế này thì làm thế kia" có được gọi là AI không?
2. Một đứa trẻ cần xem bao nhiêu quả táo để nhận ra táo? Máy thì sao?
3. Chữ "sâu" trong "học sâu" chỉ điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Trí tuệ nhân tạo

**Artificial Intelligence** (AI, trí tuệ nhân tạo) là việc phát triển những máy móc có khả năng thực hiện các nhiệm vụ đòi hỏi trí thông minh của con người. Mục tiêu của lĩnh vực này là mô phỏng trí thông minh giống con người vào máy móc.

Ba ứng dụng tiêu biểu:

| Lĩnh vực | Nhiệm vụ | Đầu vào | Đầu ra |
|---|---|---|---|
| Y khoa | Chẩn đoán bệnh từ ảnh X-quang | Ảnh chụp | Gợi ý về bệnh |
| Tài chính | Dự đoán giá bất động sản | Diện tích, vị trí, số phòng | Một mức giá |
| Phát hiện gian lận | Phát hiện gian lận thẻ tín dụng | Thông tin giao dịch | Đáng ngờ hoặc bình thường |

Cả ba đều là việc mà trước đây cần một người có kinh nghiệm: bác sĩ, người định giá, chuyên viên kiểm soát rủi ro.

### 5.2. Học máy

**Machine Learning** (ML, học máy) là quá trình dạy máy học hỏi để đưa ra dự đoán hoặc quyết định mà không cần lập trình cụ thể cho từng trường hợp.

Khác biệt nằm ở chỗ ai viết ra quy luật:

- Lập trình truyền thống: con người viết luật, máy áp dụng luật lên dữ liệu để ra kết quả.
- Học máy: con người đưa dữ liệu (thường kèm kết quả đúng), thuật toán tìm ra quy luật. Quy luật đã học được gọi là **model** (mô hình).

```mermaid
flowchart LR
    A["Dữ liệu huấn luyện"] --> B["Thuật toán học"]
    B --> C["Mô hình"]
    D["Dữ liệu mới"] --> C
    C --> E["Dự đoán hoặc quyết định"]
```

Sơ đồ có hai giai đoạn. **Training** (huấn luyện) là lúc tạo ra mô hình từ dữ liệu. **Inference** (suy luận) là lúc dùng mô hình đó cho dữ liệu nó chưa gặp.

### 5.3. Con người học và máy học

Một đứa trẻ học nhận ra quả táo qua nhiều ví dụ: quả này tròn, màu đỏ, người lớn gọi là táo. Khi gặp một quả mới, trẻ dùng những đặc tính đã học để nhận ra nó.

Máy cũng học từ ví dụ, nhưng theo cách khác. Nó được cung cấp rất nhiều dữ liệu huấn luyện, có thể tới hàng triệu hình ảnh. Máy phân tích dữ liệu, nhận diện các đặc điểm chung và học từ đó.

| Tiêu chí | Con người | Máy |
|---|---|---|
| Lượng ví dụ cần có | Thường chỉ cần ít | Cần nhiều hơn hẳn để đạt độ chính xác tốt |
| Công cụ xử lý | Bộ não và trải nghiệm sống | Sức mạnh tính toán lớn để xử lý dữ liệu và tối ưu mô hình |
| Cách rút ra quy luật | Quan sát, hỏi, liên hệ điều đã biết | Thuật toán xác định mẫu lặp lại rồi dự đoán |

**Pattern** (mẫu) là một quy luật lặp lại trong dữ liệu, ví dụ "phần lớn ảnh có nhãn táo chứa một khối gần tròn".

### 5.4. Học sâu

**Deep Learning** (DL, học sâu) là một dạng học máy, dựa trên ý tưởng lấy từ tế bào thần kinh trong não người. Nó dùng **neural network** (mạng nơ-ron): nhiều nút tính toán xếp thành nhiều lớp liên kết với nhau. Mỗi lớp xử lý thông tin, học một phần quy luật rồi truyền kết quả sang lớp tiếp theo.

```mermaid
flowchart LR
    A["Lớp đầu vào nhận điểm ảnh"] --> B["Lớp ẩn 1 thấy cạnh và màu"]
    B --> C["Lớp ẩn 2 thấy đường cong"]
    C --> D["Lớp ẩn 3 thấy hình quả"]
    D --> E["Lớp đầu ra chọn táo hay không"]
```

Cách chia việc giữa các lớp trong sơ đồ chỉ là hình ảnh trực giác. Không ai lập trình rằng lớp nào phải tìm cạnh. Mạng tự điều chỉnh trong lúc huấn luyện, và đặc điểm mỗi lớp học được thường không gọn gàng như vậy. Chữ "sâu" chỉ việc mạng có nhiều lớp.

Người ta dùng học sâu vì hai lý do:

- Độ chính xác cao hơn, đặc biệt với dữ liệu phức tạp như ảnh, âm thanh, văn bản.
- Phân tích được sâu hơn, nhờ nhiều lớp xử lý thông tin chồng lên nhau.

### 5.5. Quan hệ giữa các khái niệm

Ba khái niệm lồng vào nhau: học sâu nằm trong học máy, học máy nằm trong AI. Phần lớn hệ thống AI tạo sinh hiện nay, gồm cả mô hình ngôn ngữ lớn, được xây bằng học sâu.

```mermaid
flowchart TD
    A["Trí tuệ nhân tạo"] --> B["Học máy"]
    A --> C["Cách khác như luật viết tay và thuật toán tìm kiếm"]
    B --> D["Học sâu"]
    B --> E["Phương pháp khác như cây quyết định và hồi quy tuyến tính"]
    D --> F["Phần lớn AI tạo sinh hiện nay"]
```

## 6. Giải thích chi tiết

### Vì sao không viết luật cho mọi thứ

Thử viết luật nhận ra quả táo: "tròn và đỏ". Táo xanh bị loại, còn quả cà chua lại được nhận là táo. Bạn thêm luật về cuống, rồi về độ bóng, và ngoại lệ cứ nối nhau. Khi quy luật khó diễn đạt thành lời nhưng ví dụ thì nhiều, để máy tự học là lựa chọn hợp lý hơn.

Ngược lại, nếu quy luật rõ ràng và cố định, ví dụ "đơn hàng từ một mức tiền nhất định thì miễn phí giao hàng", một câu lệnh điều kiện là đủ.

### Một nơ-ron nhân tạo tính gì

Một nơ-ron nhân tạo nhân mỗi đầu vào với một **weight** (trọng số), cộng lại, thêm một hệ số chệch gọi là **bias**, rồi đưa qua một **activation function** (hàm kích hoạt).

Ví dụ minh họa: $x_1 = 0.9$ là độ tròn, $x_2 = 0.8$ là độ đỏ, trọng số lần lượt là $0.6$ và $0.4$, bias là $-0.5$.

$$z = 0.6 \times 0.9 + 0.4 \times 0.8 - 0.5 = 0.36$$

Một hàm kích hoạt phổ biến là ReLU, tính $\max(0, z)$, nên đầu ra là $0.36$ (tính tay). Với quả táo xanh có độ đỏ $0.1$, kết quả chỉ còn $0.08$. Trọng số cho biết đặc điểm nào ảnh hưởng nhiều, và huấn luyện chính là quá trình chỉnh các trọng số cùng bias. Mạng thật có rất nhiều nơ-ron như vậy nối với nhau, nên cần nhiều phép tính.

### Máy "học" bằng cách nào

Vòng lặp cơ bản gồm: dự đoán, đo độ sai, chỉnh tham số để bớt sai, rồi lặp lại. Đoạn mã dưới đây học một tham số duy nhất là giá trên mỗi mét vuông, với dữ liệu giả định.

```python
areas = [50, 80, 100]      # diện tích, mét vuông
prices = [2.0, 3.2, 4.0]   # giá, tỷ đồng

w = 0.0                    # giá mỗi mét vuông, ban đầu chưa biết
learning_rate = 0.00005

for step in range(100):
    gradient = 0.0
    for x, y in zip(areas, prices):
        error = w * x - y
        gradient += 2 * error * x
    gradient /= len(areas)
    w -= learning_rate * gradient

print("Giá mỗi mét vuông:", w)
print("Dự đoán cho 70 mét vuông:", w * 70)
```

Không dòng nào ghi sẵn đáp số. Giá trị `w` tiến dần về $0.04$ tỷ đồng vì đó là con số khớp với cả ba ví dụ. Cách chỉnh tham số theo hướng làm giảm sai số này gọi là **gradient descent** (hạ gradient).

> [!TIP] Cách nhớ nhanh
> Hỏi ba câu theo thứ tự. Hệ thống có làm việc cần trí thông minh không? Nếu có, đó là AI. Nó có học quy luật từ dữ liệu không? Nếu có, đó là học máy. Nó có dùng mạng nơ-ron nhiều lớp không? Nếu có, đó là học sâu.

### Giới hạn cần biết

Máy chỉ học từ những gì dữ liệu thể hiện. Nếu mọi ảnh táo trong tập huấn luyện đều là táo đỏ chụp trên bàn gỗ, mô hình có thể trượt khi gặp táo xanh trên cây. Nó cũng có thể học nhầm "mặt bàn gỗ" là dấu hiệu của táo.

> [!WARNING] Dự đoán không chắc chắn
> Đầu ra của mô hình là ước lượng dựa trên mẫu đã học, không phải sự thật được bảo đảm. Với việc hệ trọng như chẩn đoán từ ảnh X-quang, kết quả của mô hình nên được bác sĩ kiểm tra lại.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu nêu học sâu giúp tăng độ chính xác và máy có thể cần hàng triệu hình ảnh. Cả hai không đúng cho mọi trường hợp. Với dữ liệu dạng bảng hoặc tập dữ liệu nhỏ, phương pháp đơn giản hơn thường cho kết quả ngang hoặc tốt hơn. Khi tinh chỉnh một mô hình đã huấn luyện sẵn, số ảnh cần thêm có thể ít hơn rất nhiều.

### Khi nào chọn học sâu

Học sâu đáng cân nhắc khi dữ liệu phức tạp, có nhiều dữ liệu hoặc có mô hình huấn luyện sẵn phù hợp, và đủ tài nguyên tính toán. Cái giá phải trả là chi phí cao hơn và khó giải thích vì sao mô hình ra một quyết định. Nếu một mô hình đơn giản đã đáp ứng yêu cầu, hãy dùng nó.

## 7. Ví dụ minh họa

Giả sử một ngân hàng muốn phát hiện gian lận thẻ tín dụng. Ban đầu họ dùng luật: chặn mọi giao dịch có số tiền lớn bất thường. Khách mua đồ đắt tiền bị chặn oan, còn kẻ gian chia nhỏ số tiền thì lọt qua.

**Bước 1. Xác định đầu ra.** Mỗi giao dịch được xếp là "đáng ngờ" hoặc "bình thường". Lý do: đầu ra rõ ràng thì mới biết cần thu thập gì và đo đúng sai thế nào.

**Bước 2. Thu thập dữ liệu có nhãn.** Lấy các giao dịch cũ đã được xác minh, kèm số tiền, giờ giao dịch, địa điểm, loại cửa hàng. Lý do: mô hình cần ví dụ của cả hai loại để tìm ra điểm khác nhau.

**Bước 3. Chọn phương pháp.** Dữ liệu ở dạng bảng, nên bắt đầu bằng một mô hình học máy đơn giản như cây quyết định. Lý do: dễ huấn luyện, dễ giải thích, và làm mốc để so sánh nếu sau này thử học sâu.

**Bước 4. Kiểm tra trên dữ liệu chưa dùng để học.** Lý do: điều cần biết là mô hình xử lý giao dịch mới ra sao, không phải nó nhớ giao dịch cũ tốt đến đâu.

**Bước 5. Đọc kết quả cẩn thận.** Giả sử trong 1.000 giao dịch kiểm tra có 10 giao dịch gian lận. Một mô hình luôn trả lời "bình thường" vẫn đúng 990 trên 1.000, tức 99% (tính tay), nhưng không bắt được vụ nào. Lý do phải xét thêm: khi một loại rất hiếm, cần đếm số vụ gian lận bắt được và số khách bị chặn oan.

**Bước 6. Triển khai có người giám sát.** Giao dịch đáng ngờ được xác minh với khách, và kết quả xác minh trở thành dữ liệu mới. Lý do: thủ đoạn gian lận thay đổi theo thời gian, mô hình cần được cập nhật.

## 8. Thực hành

Giả sử bạn tư vấn cho một công ty có bốn nhu cầu. Với mỗi nhu cầu, chọn một trong ba hướng (luật viết tay, học máy đơn giản, học sâu) và viết một câu giải thích.

1. Tính phụ cấp làm thêm giờ theo công thức cố định trong quy chế công ty.
2. Dự đoán giá căn hộ từ bảng gồm diện tích, quận, số phòng và giá đã bán.
3. Nhận ra vết nứt trên sản phẩm gốm qua ảnh chụp ở dây chuyền.
4. Chuyển lời nói trong cuộc gọi của khách thành văn bản.

- [ ] Đã xác định đầu vào và đầu ra của từng nhu cầu.
- [ ] Đã kiểm tra xem quy luật có viết được rõ ràng thành lời không.
- [ ] Đã chọn hướng tiếp cận và ghi lý do cho cả bốn.
- [ ] Đã nêu dữ liệu cần thu thập cho những nhu cầu dùng học máy hoặc học sâu.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. **Luật viết tay.** Công thức đã có sẵn và phải áp dụng chính xác, không có gì cần học từ dữ liệu.
2. **Học máy đơn giản**, ví dụ hồi quy hoặc cây quyết định. Dữ liệu dạng bảng có giá thực tế làm đáp án để học.
3. **Học sâu.** Ảnh là dữ liệu phức tạp, hình dạng vết nứt khó mô tả bằng luật. Cần ảnh sản phẩm lỗi và không lỗi đã gắn nhãn, có thể tận dụng mô hình huấn luyện sẵn.
4. **Học sâu.** Âm thanh rất đa dạng về giọng nói và tiếng ồn. Cần các đoạn ghi âm kèm văn bản đúng, hoặc dùng một mô hình nhận dạng giọng nói có sẵn rồi kiểm tra trên cuộc gọi của công ty.

Lựa chọn thực tế còn phụ thuộc ngân sách, lượng dữ liệu và mức sai sót chấp nhận được. Nếu bạn chọn khác nhưng lý do bám sát các yếu tố này, hãy thử cả hai và so sánh trên dữ liệu kiểm tra.

</details>

## 9. Những lỗi thường gặp

- **Nhầm AI với học máy** — AI là mục tiêu rộng, học máy là một cách đạt mục tiêu đó. Một hệ thống chỉ dùng luật viết tay vẫn có thể được xếp vào AI, nhưng nó không học từ dữ liệu.
- **Nhầm học máy với học sâu** — Mọi mô hình học sâu đều là học máy, chiều ngược lại thì không. Cây quyết định là học máy nhưng không phải học sâu.
- **Nhầm mạng nơ-ron với bộ não thật** — Mạng nơ-ron chỉ lấy cảm hứng từ tế bào thần kinh. Bản chất của nó là rất nhiều phép tính với các trọng số, không chứng tỏ máy suy nghĩ như người.
- **Nhầm huấn luyện với sử dụng mô hình** — Huấn luyện là lúc chỉnh tham số. Suy luận là lúc dùng tham số đã có để trả kết quả, và thông thường việc này không làm mô hình học thêm.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, không nhìn lại bài.

1. Giải thích cho một người bạn sự khác nhau giữa AI, học máy và học sâu bằng một ví dụ đời thường.
2. Kể lại cách một đứa trẻ và một cái máy học nhận ra quả táo, chỉ ra hai điểm khác nhau.
3. Vì sao mạng nơ-ron cần nhiều lớp, và mỗi lớp làm gì?
4. Nêu một công việc bạn biết không nên dùng học sâu, và lý do.

## 11. Câu hỏi ôn tập

### Câu 1

Mô tả nào nói đúng nhất về học máy?

A. Con người viết sẵn luật cho từng trường hợp để máy làm theo  
B. Máy học quy luật từ dữ liệu để dự đoán hoặc quyết định  
C. Máy lưu lại mọi ví dụ và chỉ trả lời được khi gặp đúng ví dụ đó  
D. Máy chạy một công thức cố định với tốc độ nhanh hơn con người  

**Đáp án:** B. **Giải thích:** Học máy rút ra quy luật từ dữ liệu rồi áp dụng cho trường hợp mới. A và D là lập trình theo luật có sẵn. C mô tả việc ghi nhớ, không xử lý được dữ liệu chưa gặp.

### Câu 2

Quan hệ nào giữa trí tuệ nhân tạo (AI), học máy (ML) và học sâu (DL) là đúng?

A. AI là một nhánh của ML, còn ML là một nhánh của DL  
B. AI, ML và DL là ba lĩnh vực tách biệt, không giao nhau  
C. DL là một phần của ML, và ML là một phần của AI  
D. ML và DL là hai tên gọi khác nhau của cùng một phương pháp  

**Đáp án:** C. **Giải thích:** Ba khái niệm lồng vào nhau, AI rộng nhất và DL hẹp nhất. A đảo ngược thứ tự. B bỏ qua quan hệ bao hàm. D sai vì ML còn gồm nhiều phương pháp không dùng mạng nơ-ron nhiều lớp.

### Câu 3

Giả sử một phòng khám muốn xây hệ thống gợi ý bệnh từ ảnh X-quang và có kho ảnh đã được bác sĩ gắn nhãn. Hướng tiếp cận nào phù hợp nhất để thử?

A. Viết luật so sánh độ sáng của từng điểm ảnh với một ngưỡng cố định  
B. Lưu toàn bộ ảnh cũ rồi chỉ trả kết quả khi ảnh mới trùng khớp hoàn toàn  
C. Dùng một công thức tính tuổi trung bình của những người đã chụp ảnh  
D. Dùng mạng nơ-ron nhiều lớp học từ các ảnh đã gắn nhãn  

**Đáp án:** D. **Giải thích:** Ảnh là dữ liệu phức tạp và đã có nhãn, phù hợp với học sâu. A quá thô vì dấu hiệu bệnh không nằm ở độ sáng từng điểm riêng lẻ. B không xử lý được ảnh mới. C không dùng nội dung ảnh.

### Câu 4

So với cách một đứa trẻ học nhận ra đồ vật, những đặc điểm nào thường đúng với học máy? (chọn nhiều)

A. Cần nhiều ví dụ hơn để đạt mức chính xác tốt  
B. Không cần dữ liệu vì máy tự suy ra khái niệm từ con số không  
C. Cần sức mạnh tính toán đáng kể, nhất là với mô hình lớn  
D. Luôn hiểu ý nghĩa của đồ vật giống hệt như con người hiểu  

**Đáp án:** A, C. **Giải thích:** Máy thường cần nhiều dữ liệu và tài nguyên tính toán để tìm ra mẫu. B sai vì không có dữ liệu thì không có gì để học. D sai vì máy xác định mẫu bằng thuật toán, không có gì bảo đảm nó hiểu như người.

### Câu 5

Đúng hay sai: Mọi hệ thống trí tuệ nhân tạo đều phải học quy luật từ dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** AI còn gồm các cách làm không học từ dữ liệu, ví dụ hệ thống dựa trên luật viết tay hoặc thuật toán tìm kiếm. Học từ dữ liệu là đặc điểm của học máy.

### Câu 6

Trong một mạng nơ-ron học sâu, thông tin thường được xử lý như thế nào?

A. Đi qua nhiều lớp, mỗi lớp biến đổi rồi truyền sang lớp kế tiếp  
B. Đi vào một lớp duy nhất, lớp này chứa sẵn đáp án cho mọi đầu vào  
C. Được chia đều cho các lớp, mỗi lớp tự đưa ra một đáp án riêng biệt  
D. Được so với danh sách luật do lập trình viên soạn cho từng nơ-ron  

**Đáp án:** A. **Giải thích:** Các lớp liên kết và nối tiếp nhau, đầu ra lớp trước là đầu vào lớp sau. B không phải mạng sâu và không có chuyện chứa sẵn mọi đáp án. C bỏ mất liên kết giữa các lớp. D là hệ thống luật, trong khi trọng số của mạng được học từ dữ liệu.

### Câu 7

Một nơ-ron nhân tạo có hai đầu vào là 2 và 3, trọng số tương ứng là 0,5 và 0,2, bias là -1. Hàm kích hoạt là ReLU, tức lấy giá trị lớn hơn giữa 0 và tổng có trọng số sau khi cộng bias. Đầu ra bằng bao nhiêu?

A. 0  
B. 1,6  
C. 0,6  
D. 2,6  

**Đáp án:** C. **Giải thích:** Tổng là $0.5 \times 2 + 0.2 \times 3 - 1 = 0.6$, số này dương nên ReLU giữ nguyên. A chỉ đúng nếu tổng không dương. B là kết quả khi quên cộng bias. D là kết quả khi cộng 1 thay vì trừ 1.

### Câu 8

Vì sao với bài toán nhận ra quả táo trong ảnh, để máy học từ ví dụ thường hiệu quả hơn viết luật bằng tay?

**Đáp án:** Hình dạng, màu sắc, góc chụp và ánh sáng của táo quá đa dạng nên khó viết luật bao quát hết mọi trường hợp. Học từ nhiều ví dụ giúp máy tự tìm ra các mẫu chung, miễn là dữ liệu đủ đa dạng.

## 12. Tóm tắt kiến thức

- AI là việc phát triển máy móc làm được những nhiệm vụ cần trí thông minh của con người, ví dụ chẩn đoán từ ảnh X-quang, dự đoán giá bất động sản, phát hiện gian lận thẻ.
- Học máy là một phần của AI, trong đó máy học từ dữ liệu để dự đoán hoặc quyết định mà không cần lập trình cụ thể cho từng trường hợp.
- So với con người, máy thường cần nhiều dữ liệu hơn, cần sức mạnh tính toán lớn và dựa vào thuật toán để tìm mẫu.
- Học sâu là một dạng học máy dùng mạng nơ-ron nhiều lớp, mỗi lớp xử lý rồi truyền thông tin đi tiếp.
- Học sâu mạnh với dữ liệu phức tạp, nhưng không phải lúc nào cũng là lựa chọn tốt nhất.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên tự đọc thêm: sách Deep Learning của Goodfellow, Bengio và Courville; các khái niệm supervised learning, neural network, gradient descent, overfitting.

## 14. Bài học tiếp theo

Tiếp tục với [Nguyên tắc để AI tạo sinh hiệu quả và trường hợp ChatGPT](./03-nguyen-tac-de-ai-tao-sinh-hieu-qua-va-truong-hop.md). Khi đã biết máy học từ dữ liệu ra sao, bạn sẽ dễ hiểu hơn điều gì giúp một hệ thống AI tạo sinh cho ra kết quả hữu ích.
