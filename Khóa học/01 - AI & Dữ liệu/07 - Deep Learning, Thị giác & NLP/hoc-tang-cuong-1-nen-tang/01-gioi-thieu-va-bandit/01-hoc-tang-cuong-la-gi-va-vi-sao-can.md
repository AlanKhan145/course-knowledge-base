---
id: "rl1--01"
title: "Học tăng cường là gì và vì sao cần"
description: "Giải thích được học tăng cường là gì, khác các kiểu học máy khác ra sao và khi nào nên hoặc không nên dùng."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["reinforcement-learning", "hoc-tang-cuong", "nhap-mon", "tac-tu-moi-truong"]
objectives:
  - "Giải thích học tăng cường và vòng tương tác giữa tác tử với môi trường"
  - "So sánh học tăng cường với lập trình truyền thống, học có giám sát và học không giám sát"
  - "Liệt kê các ưu điểm, nhược điểm và ứng dụng tiêu biểu của học tăng cường"
  - "Vận dụng các khái niệm tác tử, hành động, phần thưởng để mô tả một bài toán thực tế"
prerequisites:
  - "Khuyến nghị biết Python cơ bản, xác suất và kỳ vọng phổ thông"
assessment: true
---

# Học tăng cường là gì và vì sao cần

> [!SUMMARY] Tóm tắt nhanh
> Học tăng cường giúp một hệ thống tự học cách hành động bằng thử và sai, dựa trên phần thưởng. Cách này hữu ích khi ta biết mình muốn kết quả gì nhưng khó viết sẵn từng bước để đạt được nó.

## 1. Tổng quan

Giả sử bạn cần một robot đi quanh phòng thí nghiệm để nhặt lon nước rỗng. Bạn có thể lập trình chi tiết mọi tình huống, hoặc để robot tự thử và chấm điểm theo số lon nó nhặt được. Cách thứ hai là ý tưởng của **Reinforcement Learning** (học tăng cường, viết tắt RL). Đây là bài mở đầu khóa, trả lời ba câu hỏi: RL là gì, nó khác gì các cách làm quen thuộc, và giới hạn của nó ở đâu.

## 2. Mục tiêu học tập

- [ ] Giải thích được học tăng cường và vòng tương tác giữa tác tử với môi trường.
- [ ] So sánh được RL với lập trình truyền thống, học có giám sát và học không giám sát.
- [ ] Liệt kê được ưu điểm, nhược điểm và ứng dụng tiêu biểu của RL.
- [ ] Mô tả được một bài toán thực tế bằng tác tử, môi trường, hành động và phần thưởng.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu của khóa nên không cần học bài nào trước. Bạn nên biết Python cơ bản, xác suất và kỳ vọng phổ thông, nhưng bài này vẫn đủ để đọc độc lập.

Hai khái niệm cần nhớ:

- **Trung bình cộng**: tổng các kết quả chia cho số lần thử.
- **Kỳ vọng**: giá trị trung bình ta mong nhận được về lâu dài khi kết quả có tính ngẫu nhiên.

## 4. Thử đoán trước

1. Một robot không có bản đồ phòng thì làm sao biết nên đi đâu để nhặt được nhiều lon?
2. Được báo "làm tốt" khác gì với được chỉ tận tay cách làm đúng?
3. Nếu đã biết một chỗ có lon, robot có nên đi thử chỗ khác không?

## 5. Kiến thức cốt lõi

### 5.1. Hai cách làm một robot nhặt lon

Theo cách **lập trình truyền thống**, người kỹ sư phải tự giải quyết từng phần:

- **Nhận diện**: dùng camera hoặc cảm biến để phân biệt lon rỗng, chướng ngại vật và con người.
- **Bản đồ và định vị**: xây dựng bản đồ phòng thí nghiệm rồi xác định vị trí robot trong đó.
- **Điều khiển servo**: điều chỉnh góc và tốc độ của các động cơ servo để di chuyển và nhặt lon chính xác.

Theo cách học tăng cường, ta đặt phần thưởng bằng số lon robot thu được. Robot bắt đầu như một tác tử đơn giản, chưa biết gì, rồi học từ con số không qua thử và sai. Nó không bắt buộc phải có bản đồ cụ thể của phòng và có thể cải thiện dần theo thời gian.

| Tiêu chí | Lập trình truyền thống | Học tăng cường |
|---|---|---|
| Con người cung cấp | Quy tắc từng bước | Mục tiêu dưới dạng phần thưởng |
| Bản đồ phòng | Cần xây dựng trước | Không bắt buộc |
| Khi phòng thay đổi | Thường phải sửa bản đồ hoặc quy tắc | Có thể học lại từ tương tác mới |
| Cái giá phải trả | Công thiết kế chi tiết | Nhiều thời gian thử nghiệm |

"Không cần bản đồ" không có nghĩa là robot không cần cảm biến. Nó vẫn phải quan sát được xung quanh. Điểm khác là ta không phải vẽ sẵn mô hình của căn phòng.

### 5.2. Định nghĩa học tăng cường

**Học tăng cường** là một lĩnh vực của học máy, trong đó **agent** (tác tử, còn gọi là tác nhân) học cách hành động trong **environment** (môi trường) để tối đa hóa phần thưởng. Tác tử tương tác với môi trường và nhận phản hồi dưới dạng thưởng hoặc phạt. Phạt có thể hiểu đơn giản là phần thưởng âm.

Mục tiêu là tổng phần thưởng về lâu dài, không chỉ phần thưởng ngay trước mắt. Robot có thể chịu đi một đoạn dài không có lon nếu cuối đoạn đó là chỗ có rất nhiều lon.

### 5.3. Sáu thành phần cơ bản

| Thành phần | Ý nghĩa | Với robot nhặt lon |
|---|---|---|
| **Agent** (tác tử) | Đối tượng thực hiện hành động | Bộ điều khiển của robot |
| **Environment** (môi trường) | Không gian tác tử hoạt động và tương tác | Phòng thí nghiệm, lon, người |
| **Action** (hành động) | Những việc tác tử có thể làm | Tiến, rẽ, nhặt |
| **Reward** (phần thưởng) | Phản hồi từ môi trường sau mỗi hành động | Số lon vừa nhặt được |
| **Policy** (chính sách) | Chiến lược chọn hành động theo trạng thái hiện tại | Thấy lon phía trước thì tiến tới |
| **Value** (giá trị) | Lợi ích kỳ vọng về dài hạn của một trạng thái hoặc hành động | Số lon mong thu được nếu đi vào hành lang |

**Trạng thái** là thông tin mô tả tình huống hiện tại mà tác tử dùng để quyết định. Phần thưởng cho biết điều gì tốt ngay lúc này. Giá trị cho biết điều gì tốt về lâu dài.

### 5.4. Vòng lặp hoạt động của tác tử

1. **Khởi tạo**: tác tử bắt đầu ở một trạng thái ban đầu.
2. **Chọn hành động**: dựa vào chính sách, tác tử chọn một hành động.
3. **Thực hiện**: tác tử hành động và môi trường chuyển sang trạng thái mới.
4. **Nhận phần thưởng**: môi trường trả về phần thưởng ứng với việc vừa làm.
5. **Cập nhật chính sách**: tác tử dùng phần thưởng để điều chỉnh cách chọn hành động sau này.

```mermaid
flowchart TD
    A["Khởi tạo trạng thái ban đầu"] --> B["Chọn hành động theo chính sách"]
    B --> C["Thực hiện hành động"]
    C --> D["Môi trường đổi trạng thái"]
    D --> E["Nhận phần thưởng"]
    E --> F["Cập nhật chính sách"]
    F --> B
```

### 5.5. So với học có giám sát và không giám sát

**Supervised learning** (học có giám sát) dùng dữ liệu đã gán nhãn để đào tạo mô hình. Nó giả định người học được xem các ví dụ kèm đáp án đúng. **Unsupervised learning** (học không giám sát) phân tích dữ liệu không nhãn để tìm cấu trúc ẩn, chẳng hạn gom các ảnh giống nhau thành nhóm.

| Tiêu chí | Có giám sát | Không giám sát | Tăng cường |
|---|---|---|---|
| Dữ liệu | Ví dụ có nhãn | Dữ liệu không nhãn | Kinh nghiệm từ tương tác |
| Phản hồi | Đáp án đúng | Không có đáp án | Phần thưởng |
| Mục tiêu | Dự đoán đúng nhãn | Tìm cấu trúc ẩn | Tối đa hóa phần thưởng dài hạn |

Học có giám sát giống như có giáo viên chỉ ra câu trả lời đúng. Phần thưởng giống như có người nói hành vi vừa rồi tốt đến đâu, nhưng không chỉ cách làm. Phần thưởng cung cấp thông tin về các hành động gần đây, còn tác tử phải tự tìm xem làm gì sẽ tốt hơn.

Ba hướng này có thể hỗ trợ nhau. Học không giám sát có thể giúp xây dựng **representation** (biểu diễn), tức cách mô tả dữ liệu gọn và có ý nghĩa hơn. Biểu diễn tốt giúp cải thiện cả học có giám sát lẫn RL.

## 6. Giải thích chi tiết

### 6.1. Vì sao cần học tăng cường

- **Tự học**: tác tử học từ kinh nghiệm của chính nó, không cần bộ dữ liệu huấn luyện có nhãn chuẩn bị trước.
- **Thích ứng**: tác tử điều chỉnh hành động khi môi trường hoặc mục tiêu thay đổi. Nó tiếp thu kinh nghiệm mới nhất và nhanh chóng áp dụng.
- **Học từ sai lầm**: mỗi kết quả kém giúp tác tử tinh chỉnh hiểu biết của mình.
- **Cân bằng khám phá và khai thác**: **exploration** (khám phá) là thử điều chưa rõ. **Exploitation** (khai thác) là dùng điều đang cho là tốt nhất.
- **Không cần kiến thức trước**: tác tử có thể bắt đầu học mà không có mô hình chính xác của môi trường.

Điểm cốt lõi đáng chú ý là học trong một thế giới không ngừng biến đổi. Giả sử người ta dời thùng lon sang góc khác. Một chương trình cố định vẫn đi tới góc cũ. Một tác tử còn đang học sẽ thấy phần thưởng ở đó giảm và đi tìm chỗ mới.

> [!NOTE] Điều kiện thích nghi
> Khả năng thích nghi chỉ có khi tác tử tiếp tục cập nhật và vẫn còn khám phá. Nếu ta ngừng việc học sau khi huấn luyện, chính sách sẽ không tự đổi theo môi trường.

### 6.2. Những giới hạn cần biết

- **Thời gian học dài**: có thể cần rất nhiều lần thử mới đạt hiệu suất tốt.
- **Khó thiết kế phần thưởng**: phần thưởng phức tạp hoặc mơ hồ dễ dẫn tác tử đi sai hướng.
- **Bùng nổ trạng thái**: môi trường phức tạp có số trạng thái rất lớn. Ví dụ minh họa: một lưới có 20 ô, mỗi ô có lon hoặc không, đã cho $2^{20} = 1\,048\,576$ cách sắp xếp (tính tay), chưa kể vị trí robot.
- **Chưa ổn định**: quá trình học có thể dao động và sinh ra hành vi không mong muốn.

> [!WARNING] Phần thưởng sai
> Tác tử tối đa hóa đúng thứ bạn chấm điểm, không phải thứ bạn nghĩ trong đầu. Nếu thưởng cho mỗi lần nhặt, robot có thể học cách thả lon xuống rồi nhặt lại.

### 6.3. RL làm được gì và chưa làm tốt điều gì

Một số thành tựu nổi bật:

- **Lái trực thăng bay lật ngược**, với khả năng điều khiển mà theo tài liệu khóa học là tốt hơn bất kỳ con người nào.
- **Chơi cờ vây**, đánh bại những kỳ thủ hàng đầu thế giới. Hệ thống nổi tiếng là AlphaGo, kết hợp RL với mạng nơ-ron, tìm kiếm và dữ liệu ván cờ của con người.
- **Lập lịch thang máy**, giúp thang máy vận hành hiệu quả hơn.

Lợi ích thực tế gồm tiết kiệm chi phí và bảo đảm an toàn khi để máy làm việc trong tình huống nguy hiểm. Các công ty tìm kiếm, nhà bán lẻ trực tuyến và nhà sản xuất phần cứng cũng áp dụng RL để vận hành hiệu quả hơn.

Ở chiều ngược lại, RL chưa phải lúc nào cũng là cách tốt nhất để khiến robot làm việc có ích. Robot thật thử chậm, dễ hỏng và có thể gây nguy hiểm. Với việc đã có quy tắc rõ ràng, lập trình trực tiếp thường đơn giản hơn. Trò chơi điện tử cũng từng là thách thức đối với tác tử **Q-learning**, một thuật toán RL học giá trị của hành động.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Ý "tác tử Q-learning khó chơi trò chơi điện tử giỏi hơn con người" không còn đúng nếu hiểu chung. Deep Q-network, tức Q-learning kết hợp mạng nơ-ron sâu, đã vượt người chơi ở nhiều trò Atari, dù vẫn kém ở một số trò khác.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Học tăng cường không ra đời vào những năm 2000. Nền tảng của nó có từ thập niên 1950 với quy hoạch động của Bellman. Lĩnh vực hiện đại định hình trong thập niên 1980, với học sai biệt thời gian và Q-learning.

> [!TIP] Khi nào dùng
> Hãy cân nhắc RL khi bài toán cần một chuỗi quyết định, đo được kết quả bằng phần thưởng và có nơi để thử nhiều lần an toàn, chẳng hạn trình mô phỏng. Nếu đã có sẵn đáp án đúng cho từng đầu vào, học có giám sát thường phù hợp hơn.

## 7. Ví dụ minh họa

Ví dụ minh họa: robot chọn giữa hành lang A và phòng nghỉ B. Mỗi chuyến, phần thưởng là số lon nhặt được. Robot ước lượng giá trị mỗi nơi bằng trung bình các chuyến đã đến đó. Các con số dưới đây là giả định và được tính tay.

| Chuyến | Lựa chọn | Số lon | Giá trị A | Giá trị B |
|---|---|---|---|---|
| 1 | Thử A | 1 | 1 | chưa biết |
| 2 | Thử B | 0 | 1 | 0 |
| 3 | Khai thác A | 2 | 1,5 | 0 |
| 4 | Khám phá B | 4 | 1,5 | 2 |
| 5 | Khai thác B | 3 | 1,5 | 2,33 |

Lý do của từng bước:

1. **Chuyến 1 và 2**: robot chưa biết gì nên thử mỗi nơi một lần.
2. **Chuyến 3**: A đang có giá trị cao hơn nên robot chọn A. Trung bình của A là $(1+2)/2 = 1{,}5$.
3. **Chuyến 4**: robot cố ý thử lại B, vì một lần đi tay trắng chưa đủ kết luận. Trung bình của B là $(0+4)/2 = 2$.
4. **Chuyến 5**: B vượt A nên robot chuyển sang B. Trung bình mới là $(0+4+3)/3 \approx 2{,}33$.

Nếu robot chỉ khai thác sau chuyến 2, nó sẽ ở lại A chừng nào giá trị của A còn lớn hơn 0 và không bao giờ biết B có thể tốt hơn. Việc đổi từ A sang B chính là cập nhật chính sách từ phần thưởng.

Phép cập nhật trên viết bằng Python như sau:

```python
rewards = {"A": [], "B": []}
trips = [("A", 1), ("B", 0), ("A", 2), ("B", 4), ("B", 3)]

for place, cans in trips:
    rewards[place].append(cans)
    values = {
        name: sum(history) / len(history)
        for name, history in rewards.items()
        if history
    }
    print(place, cans, values)
```

## 8. Thực hành

**Đề bài.** Giả sử một tòa nhà muốn dùng RL để quyết định thang máy đang rảnh nên đỗ ở đâu. Phần thưởng mỗi lượt là số âm của số giây người gọi phải chờ. Đỗ ở tầng trệt cho các phần thưởng $-40, -20, -30$. Đỗ ở tầng giữa cho $-15, -25$.

- [ ] Xác định tác tử, môi trường, hành động, trạng thái và phần thưởng.
- [ ] Tính giá trị ước lượng của hai lựa chọn bằng trung bình cộng.
- [ ] Chọn hành động nếu chỉ khai thác.
- [ ] Nêu một lý do vẫn nên thỉnh thoảng khám phá.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Tác tử là bộ điều phối thang máy. Môi trường là tòa nhà, thang máy và người sử dụng.
- Hành động là chọn đỗ ở tầng trệt hoặc tầng giữa. Trạng thái có thể gồm thời điểm trong ngày và vị trí hiện tại của thang. Phần thưởng là số giây chờ mang dấu âm.
- Tầng trệt: $(-40-20-30)/3 = -30$. Tầng giữa: $(-15-25)/2 = -20$.
- Chỉ khai thác thì chọn tầng giữa, vì $-20$ lớn hơn $-30$, tức chờ ít hơn.
- Vẫn nên khám phá vì số lần thử còn ít và nhu cầu đi lại thay đổi theo giờ. Giờ đến làm, tầng trệt có thể lại là lựa chọn tốt hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm phần thưởng với đáp án đúng** — phần thưởng chỉ đánh giá hành động đã làm, không cho biết hành động nào tốt nhất.
- **Nhầm phần thưởng với giá trị** — phần thưởng là phản hồi tức thời, giá trị là lợi ích kỳ vọng về dài hạn.
- **Nhầm "không cần dữ liệu có sẵn" với "không cần dữ liệu"** — RL vẫn cần rất nhiều kinh nghiệm, do tác tử tự tạo ra khi tương tác.
- **Nhầm môi trường thay đổi trạng thái với thay đổi quy luật** — trạng thái đổi sau mỗi hành động là bình thường, còn dời nguồn lon sang chỗ khác là quy luật đã khác.

## 10. Giải thích bằng lời của bạn

Viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Học tăng cường là gì, nói sao cho một người chưa học máy học hiểu được?
2. Phần thưởng khác nhãn trong học có giám sát ở điểm nào?
3. Vì sao chỉ khai thác có thể khiến tác tử bỏ lỡ lựa chọn tốt?
4. Một công việc quanh bạn có hợp với RL không, và phần thưởng sẽ là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Phản hồi mà tác tử nhận được trong học tăng cường khác nhãn trong học có giám sát ở điểm nào?

A. Phản hồi luôn chỉ rõ hành động đúng cho từng trạng thái mà tác tử gặp  
B. Phản hồi đánh giá hành vi đã làm nhưng không chỉ cách làm đúng  
C. Phản hồi chỉ xuất hiện trước khi tác tử bắt đầu tương tác với môi trường  
D. Phản hồi dùng để gom các trạng thái giống nhau thành từng nhóm riêng  

**Đáp án:** B. **Giải thích:** Phần thưởng cho biết kết quả tốt đến đâu. A mô tả nhãn trong học có giám sát. C sai vì phần thưởng đến trong lúc tương tác. D là công việc gom cụm của học không giám sát.

### Câu 2

Giả sử một công ty muốn robot kho hàng học đường đi mà chưa có mô hình chính xác của kho. Nhận định nào đúng về cách dùng học tăng cường?

A. Robot phải được vẽ sẵn bản đồ đầy đủ thì mới có thể bắt đầu quá trình học  
B. Robot không cần cảm biến vì phần thưởng đã mô tả toàn bộ nhà kho  
C. Robot có thể bắt đầu học từ tương tác và phần thưởng nhận được  
D. Robot sẽ đạt đường đi tối ưu ngay sau lần thử đầu tiên trong kho  

**Đáp án:** C. **Giải thích:** RL không bắt buộc có mô hình chính xác của môi trường. A đặt ra điều kiện không cần thiết. B sai vì robot vẫn phải quan sát trạng thái. D sai vì học thường cần nhiều lần thử.

### Câu 3

Trong học tăng cường, chính sách (policy) là gì?

A. Chiến lược chọn hành động dựa trên trạng thái hiện tại  
B. Phản hồi bằng số mà môi trường trả về sau mỗi hành động  
C. Lợi ích kỳ vọng về dài hạn của một trạng thái hoặc hành động  
D. Không gian mà tác tử hoạt động và tương tác trong suốt quá trình học  

**Đáp án:** A. **Giải thích:** Chính sách quy định tác tử làm gì ở mỗi trạng thái. B là phần thưởng. C là giá trị. D là môi trường.

### Câu 4

Những điều nào là khó khăn của học tăng cường? (chọn nhiều)

A. Số trạng thái có thể tăng rất lớn trong môi trường phức tạp  
B. Tác tử bắt buộc phải có ví dụ gán nhãn cho mọi trạng thái  
C. Phần thưởng thiết kế chưa tốt có thể dẫn tới hành vi ngoài ý muốn  
D. Tác tử không thể thay đổi cách hành động sau khi nhận phần thưởng  

**Đáp án:** A, C. **Giải thích:** Bùng nổ trạng thái và thiết kế phần thưởng là hai khó khăn điển hình. B sai vì RL học từ tương tác, không cần nhãn cho mọi trạng thái. D sai vì cập nhật chính sách theo phần thưởng là cốt lõi của việc học.

### Câu 5

Đúng hay sai: Khi tác tử nhận phần thưởng cao cho một hành động, phần thưởng đó chứng minh đây là hành động tốt nhất có thể.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phần thưởng chỉ đánh giá hành động đã thử. Một hành động chưa thử vẫn có thể cho kết quả cao hơn, nên tác tử cần khám phá.

### Câu 6

Giả sử một robot được thưởng 1 điểm mỗi lần nhấc một lon lên, và nó học cách thả rồi nhấc lại cùng một lon. Nguyên nhân chính là gì?

A. Robot khám phá quá ít nên chưa biết trong phòng còn những lon khác  
B. Môi trường thay đổi nhanh hơn tốc độ robot cập nhật chính sách của nó  
C. Phòng có quá nhiều trạng thái nên robot không nhận được phần thưởng  
D. Phần thưởng không phản ánh đúng mục tiêu thu gom lon  

**Đáp án:** D. **Giải thích:** Mục tiêu là gom lon nhưng điểm lại chấm cho động tác nhấc, nên robot khai thác kẽ hở này. A và B không tạo ra lợi ích cho việc nhấc lặp lại. C sai vì robot vẫn đang nhận điểm đều đặn.

### Câu 7

Một robot đến cùng một chỗ bốn lần và nhặt được lần lượt 2, 0, 5 và 1 lon. Nếu ước lượng giá trị của chỗ đó bằng trung bình cộng, kết quả là bao nhiêu?

A. 2  
B. 8  
C. 5  
D. 1  

**Đáp án:** A. **Giải thích:** Tổng là 8 lon sau 4 lần, trung bình bằng 2. B là tổng số lon. C là lần nhiều nhất. D là kết quả lần cuối.

### Câu 8

Câu hỏi tự luận: Vì sao một tác tử cần cân bằng giữa khám phá và khai thác?

**Đáp án:** Khai thác giúp tác tử thu phần thưởng từ lựa chọn đang được cho là tốt nhất, còn khám phá giúp phát hiện lựa chọn có thể tốt hơn hoặc nhận ra môi trường đã thay đổi. Chỉ khai thác dễ mắc kẹt ở lựa chọn kém, chỉ khám phá thì không tận dụng được điều đã học.

## 12. Tóm tắt kiến thức

- Học tăng cường là việc tác tử học cách hành động qua tương tác để tối đa hóa phần thưởng dài hạn.
- Các thành phần cơ bản gồm tác tử, môi trường, hành động, phần thưởng, chính sách và giá trị.
- Vòng lặp học là chọn hành động, thực hiện, nhận phần thưởng rồi cập nhật chính sách.
- Phần thưởng đánh giá hành vi, còn nhãn trong học có giám sát chỉ ra đáp án đúng.
- Điểm mạnh là tự học và thích nghi. Điểm yếu là học lâu, khó thiết kế phần thưởng, bùng nổ trạng thái và thiếu ổn định.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Học tăng cường 1: Nền tảng.
- Nên tự đọc thêm: sách Reinforcement Learning: An Introduction của Sutton và Barto, phần giới thiệu; các khái niệm exploration và exploitation, reward design, curse of dimensionality.

## 14. Bài học tiếp theo

[Các thành phần: tác nhân, môi trường, chính sách, phần thưởng](./02-cac-thanh-phan-tac-nhan-moi-truong-chinh-sach-phan.md)

Bài tiếp theo phân tích kỹ từng thành phần, để bạn mô tả một bài toán RL rõ ràng trước khi chọn thuật toán.
