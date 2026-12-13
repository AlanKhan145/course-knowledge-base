---
id: "gda-share--06"
title: "Chọn biểu đồ theo kiểu dữ liệu: năm mối quan hệ dữ liệu và cây quyết định"
description: "Phân loại câu hỏi dữ liệu và vận dụng cây quyết định để chọn biểu đồ phù hợp, đồng thời nhận biết giới hạn của từng lựa chọn."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "chon-bieu-do", "truc-quan-hoa"]
objectives:
  - "Giải thích năm kiểu mối quan hệ dữ liệu thường gặp và dạng biểu đồ phù hợp."
  - "So sánh công dụng của sáu dạng biểu đồ trong bài."
  - "Vận dụng cây quyết định tham khảo để chọn biểu đồ theo kiểu dữ liệu và câu hỏi."
  - "Nhận biết giới hạn của biểu đồ cột, đường, tròn, phân tán và nhiệt."
prerequisites:
  - "Biểu đồ biến động theo thời gian, histogram và thanh xếp hạng; tương quan không phải nguyên nhân"
assessment: true
---

# Chọn biểu đồ theo kiểu dữ liệu: năm mối quan hệ dữ liệu và cây quyết định

> [!SUMMARY] Tóm tắt nhanh
> Chọn biểu đồ bắt đầu từ câu hỏi bạn muốn trả lời và kiểu quan hệ giữa các giá trị. Bài này hệ thống năm kiểu quan hệ dữ liệu và một cây quyết định tham khảo để bạn chọn biểu đồ có lý do, thay vì chọn theo sở thích.

## 1. Tổng quan

Một biểu đồ có thể đẹp nhưng vẫn không giúp người xem hiểu dữ liệu nếu nó không phù hợp với câu hỏi. Chẳng hạn, muốn theo dõi doanh thu qua các tháng thì cần thấy trật tự thời gian; muốn xem tỷ trọng từng nhóm trong tổng số thì cần thể hiện các phần của tổng thể. Bài trước, [Biểu đồ biến động theo thời gian, histogram và thanh xếp hạng; tương quan không phải nguyên nhân](./05-bieu-do-theo-thoi-gian-histogram-xep-hang-tuong-quan-va-nguyen-nhan.md), đã giới thiệu một số dạng biểu đồ cơ bản. Bài này mở rộng bằng cách phân loại mối quan hệ dữ liệu và thực hành chọn biểu đồ theo kiểu dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích năm kiểu mối quan hệ dữ liệu thường gặp và dạng biểu đồ phù hợp.
- [ ] So sánh công dụng của sáu dạng biểu đồ trong bài.
- [ ] Vận dụng cây quyết định tham khảo để chọn biểu đồ theo kiểu dữ liệu và câu hỏi.
- [ ] Nhận biết giới hạn của biểu đồ cột, đường, tròn, phân tán và nhiệt.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Biểu đồ biến động theo thời gian, histogram và thanh xếp hạng; tương quan không phải nguyên nhân](./05-bieu-do-theo-thoi-gian-histogram-xep-hang-tuong-quan-va-nguyen-nhan.md). Hai điều cần nhớ: dữ liệu phân loại là các nhóm như loại sản phẩm; dữ liệu số là các giá trị đo được như số đơn hàng. Cũng cần phân biệt dữ liệu theo thời gian với dữ liệu chỉ có các nhóm độc lập: thứ tự thời gian có ý nghĩa và thường nên được giữ nguyên trên biểu đồ.

## 4. Thử đoán trước

1. Nếu muốn so sánh thị phần của vài nhóm trong một tổng thể, biểu đồ nào có thể phù hợp?
2. Khi muốn xem hai biến số có xu hướng thay đổi cùng nhau không, bạn sẽ chọn dạng nào?
3. Nếu dữ liệu có một biến số liên tục, bạn muốn xem điều gì trước khi chọn biểu đồ?

## 5. Kiến thức cốt lõi

### 5.1. Sáu dạng biểu đồ và việc chúng làm tốt

**Biểu đồ đường** (**line chart**) nối các điểm theo một trật tự, thường là thời gian. Nó giúp theo dõi thay đổi trong khoảng ngắn hoặc dài, đồng thời so sánh diễn biến của nhiều nhóm trong cùng khoảng thời gian. Nếu thay đổi nhỏ, đường thường giúp nhận ra xu hướng rõ hơn cột.

**Biểu đồ cột** (**column chart**) dùng chiều cao hoặc chiều dài cột để mã hóa giá trị. Nó thích hợp để so sánh hai hay nhiều giá trị, đặc biệt khi cần đối chiếu các danh mục hoặc xếp hạng. Khi dữ liệu thời gian có thay đổi lớn hoặc biến động rõ, cột có thể làm các mức chênh lệch nổi bật.

**Biểu đồ nhiệt** (**heatmap**) dùng màu sắc để so sánh danh mục hoặc các ô dữ liệu. Nó thường biểu diễn quan hệ giữa hai biến theo dạng lưới. Khi có nhiều điểm, cách nhóm giá trị bằng màu có thể giảm tình trạng điểm chồng lấp, nhưng cần chú giải màu dễ đọc.

**Biểu đồ tròn** (**pie chart**) chia một hình tròn thành các phần, mỗi phần biểu thị tỷ lệ của một nhóm trong tổng thể. Nó phù hợp nhất khi câu hỏi thực sự là “mỗi phần chiếm bao nhiêu trong tổng?”.

**Biểu đồ phân tán** (**scatterplot**) đặt các quan sát trên hệ trục để thể hiện mối quan hệ giữa hai biến. Thường mỗi điểm ứng với một quan sát; có thể mã hóa thêm biến khác bằng thuộc tính như màu hoặc kích thước, nhưng thêm quá nhiều sẽ khó đọc.

**Biểu đồ phân bố** (**distribution graph**) cho thấy các kết quả trong bộ dữ liệu phân tán như thế nào. Nó giúp nhìn ra cụm, độ trải rộng, hình dạng phân bố và giá trị khác biệt. Histogram và đồ thị mật độ là hai ví dụ được dùng khi xem phân bố một biến số.

### 5.2. Năm kiểu quan hệ dữ liệu

| Kiểu quan hệ | Câu hỏi thường gặp | Dạng biểu đồ gợi ý |
|---|---|---|
| **Sự thay đổi** (**change**) | Giá trị thay đổi thế nào theo thời gian? | Đường hoặc cột |
| **Nhóm** (**clustering**) | Các kết quả tạo thành cụm nào? | Biểu đồ phân bố |
| **Mối quan hệ tỷ lệ** (**relativity**) | Mỗi phần chiếm tỷ lệ nào so với tổng thể hoặc đối tượng khác? | Biểu đồ tròn thường gặp với phần của một tổng thể |
| **Xếp hạng** (**ranking**) | Nhóm nào đứng cao hay thấp trên thang đo? | Biểu đồ cột |
| **Mối tương quan** (**correlation**) | Hai hay nhiều yếu tố có liên hệ ra sao? | Biểu đồ phân tán |

### 5.3. Cây quyết định tham khảo

Cây dưới đây là nguyên tắc tham khảo, không phải luật cứng. Nhiều câu hỏi có thể dẫn tới hơn một dạng biểu đồ; hãy xét kiểu dữ liệu, số lượng nhóm, đối tượng xem và thông điệp cần truyền đạt.

```mermaid
flowchart TD
    A["Bắt đầu: xác định câu hỏi"] --> B["Chỉ có một biến số liệu?"]
    B -->|"Có"| C["Histogram hoặc đồ thị mật độ"]
    B -->|"Không"| D["Có nhiều bộ dữ liệu?"]
    D -->|"Có"| E["Đường nếu so sánh theo thời gian; tròn nếu là phần của tổng"]
    D -->|"Không"| F["Đo thay đổi theo thời gian?"]
    F -->|"Có"| G["Đường thường đủ; cột khi chênh lệch rõ"]
    F -->|"Không"| H["Cần thể hiện quan hệ giữa dữ liệu?"]
    H -->|"Có"| I["Phân tán; nhiệt khi nhiều điểm chồng lấp"]
```

### 5.4. Chọn theo kiểu dữ liệu trước, rồi kiểm tra mục đích

Với một biến số liệu liên tục, histogram chia giá trị thành các khoảng để cho thấy số quan sát trong từng khoảng. Đồ thị mật độ có mục đích tương tự nhưng thể hiện đường phân bố mượt hơn. Nếu dữ liệu là các nhóm phân loại, biểu đồ cột thường phù hợp hơn để so sánh nhóm.

Khi có nhiều bộ dữ liệu, biểu đồ đường có thể kết nối các chuỗi để theo dõi thay đổi theo thời gian. Biểu đồ tròn lại có mục đích khác: chia một tổng thể thành các phần. Vì vậy “nhiều bộ dữ liệu” chưa đủ để quyết định; cần xác định xem câu hỏi là so sánh chuỗi hay xem tỷ lệ thành phần.

## 6. Giải thích chi tiết

### 6.1. Thay đổi nhỏ hay lớn

Khi biến thiên nhỏ, biểu đồ đường thường giúp mắt theo dõi hướng đi và nhận ra thay đổi liên tục. Cột vẫn có thể dùng để so sánh các thời điểm, nhưng các cột sát nhau tạo cảm giác các mốc rời rạc. Khi biến động lớn hoặc các mức chênh lệch là trọng tâm, biểu đồ cột làm độ cao khác nhau dễ thấy. Dù chọn loại nào, hãy ghi nhãn trục và mốc thời gian rõ ràng.

> [!TIP] Chọn theo câu hỏi
> Hãy viết câu hỏi thành một câu cụ thể trước: “Giá trị thay đổi ra sao theo tháng?” gợi ý biểu đồ đường; “Nhóm nào có giá trị cao nhất?” gợi ý biểu đồ cột.

### 6.2. Nhóm và phân bố

Nhóm dữ liệu có thể hình thành khi nhiều kết quả gần nhau hoặc tách biệt. Biểu đồ phân bố giúp nhận ra các vùng tập trung và mức độ phân tán. Histogram thuận tiện khi cần đếm quan sát theo khoảng; đồ thị mật độ giúp xem hình dạng tổng quát mượt hơn. Đường mật độ là một cách làm mượt biểu diễn, nên không nên hiểu rằng nó cho số đếm chính xác của từng khoảng.

### 6.3. Tỷ lệ và xếp hạng không giống nhau

Biểu đồ tròn trả lời câu hỏi về thành phần của một tổng thể. Nếu người xem cần so sánh nhiều nhóm gần bằng nhau, việc so góc có thể khó; biểu đồ cột thường giúp so sánh vị trí hoặc chiều dài dễ hơn. Xếp hạng là thứ tự theo một thang đo thành tích hay trạng thái. Sắp cột theo giá trị giúp thứ tự cao thấp dễ nhận ra.

> [!WARNING] Tránh lạm dụng
> Không dùng biểu đồ tròn chỉ vì dữ liệu có phần trăm. Các tỷ lệ cần thuộc cùng một tổng thể và có ý nghĩa cộng thành tổng; nếu muốn so sánh giá trị độc lập giữa nhiều nhóm, hãy cân nhắc biểu đồ cột.

### 6.4. Tương quan và giới hạn của heatmap

Biểu đồ phân tán cho thấy các cặp giá trị và hình dạng liên hệ giữa hai biến. Nó có thể gợi ý mối tương quan, nhưng bản thân tương quan không chứng minh một biến gây ra biến kia. Nếu số điểm quá nhiều và chồng lên nhau, heatmap có thể gom mật độ thành các ô màu; người đọc cần thang màu và nhãn trục để diễn giải đúng. Heatmap thường dùng để chỉ ra quan hệ giữa hai biến, nhưng không tự giải thích nguyên nhân của quan hệ đó.

> [!NOTE] Cây chỉ để gợi ý
> Các nhánh của cây rút gọn nhiều lựa chọn thành vài câu hỏi. Trong thực tế, hãy kiểm tra loại biến, số chuỗi, mức chồng lấp và khả năng đọc trước khi chốt biểu đồ.

## 7. Ví dụ minh họa

Giả sử một cửa hàng theo dõi số đơn hàng theo tháng của ba nhóm sản phẩm. Đây là số liệu giả định để minh họa cách chọn, không phải thống kê thực tế.

1. Xác định câu hỏi: cửa hàng muốn biết số đơn của từng nhóm thay đổi theo tháng ra sao.
2. Nhận diện dữ liệu: tháng có thứ tự thời gian; số đơn là biến số; mỗi nhóm sản phẩm là một chuỗi dữ liệu.
3. Chọn biểu đồ: dùng biểu đồ đường với trục ngang là tháng và trục dọc là số đơn. Mỗi nhóm có một đường để so sánh diễn biến trong cùng khoảng thời gian.
4. Kiểm tra độ phù hợp: nếu thay đổi nhỏ, đường giúp nhìn xu hướng tinh tế. Nếu mục tiêu chuyển thành so sánh tổng số đơn giữa các nhóm trong một tháng cụ thể, có thể dùng biểu đồ cột.
5. Tránh kết luận quá mức: nếu hai đường cùng tăng, điều đó cho thấy chúng thay đổi cùng chiều trong các tháng quan sát; chưa đủ để kết luận một nhóm gây ra thay đổi ở nhóm kia.

## 8. Thực hành

Một nhóm vận hành ghi nhận thời gian giao hàng của nhiều đơn và muốn trả lời hai câu hỏi: thời gian thường tập trung ở khoảng nào, và hai yếu tố “quãng đường” với “thời gian giao” có liên hệ ra sao. Hãy chọn biểu đồ cho từng câu hỏi, nêu loại dữ liệu cần có và lý do.

- [ ] Với câu hỏi thứ nhất, xác định đây là một biến số liệu hay nhiều biến.
- [ ] Chọn biểu đồ để xem phân bố của thời gian giao hàng.
- [ ] Với câu hỏi thứ hai, chọn biểu đồ thể hiện cặp giá trị.
- [ ] Nêu giới hạn của kết luận khi thấy hai biến có liên hệ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Câu hỏi thứ nhất có một biến số liệu là thời gian giao hàng. Histogram có thể chia thời gian thành các khoảng và cho thấy số đơn trong mỗi khoảng; đồ thị mật độ là lựa chọn khác nếu muốn nhìn hình dạng phân bố mượt hơn. Câu hỏi thứ hai liên quan hai biến số liệu: quãng đường và thời gian giao. Biểu đồ phân tán cho thấy mỗi đơn như một cặp giá trị. Nếu các điểm tạo thành xu hướng, có thể mô tả mối tương quan, nhưng không thể chỉ từ biểu đồ kết luận quãng đường là nguyên nhân duy nhất làm thời gian tăng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm biểu đồ đường với biểu đồ cột cho mọi loại thay đổi** — Đường phù hợp để theo dõi xu hướng liên tục theo thời gian, nhất là thay đổi nhỏ; cột tiện so sánh mốc rời rạc hoặc nhấn mạnh chênh lệch lớn.
- **Nhầm nhóm với xếp hạng** — Nhóm nói về các kết quả gần nhau hay tách biệt trong phân bố; xếp hạng sắp danh mục theo mức đo.
- **Nhầm tỷ lệ với so sánh giá trị** — Tròn thể hiện các phần của cùng tổng thể; cột thường phù hợp khi so các giá trị độc lập.
- **Nhầm tương quan với nguyên nhân** — Phân tán cho thấy hai biến liên hệ ra sao; biểu đồ không chứng minh quan hệ nhân quả.

## 10. Giải thích bằng lời của bạn

1. Khi nào bạn sẽ chọn biểu đồ đường thay vì biểu đồ cột?
2. Histogram và đồ thị mật độ cùng giúp trả lời câu hỏi nào, và chúng khác nhau ra sao?
3. Vì sao biểu đồ tròn cần biểu diễn các phần của một tổng thể?
4. Heatmap có ích thế nào khi nhiều điểm dữ liệu chồng lấp, và người xem cần gì để đọc nó?

## 11. Câu hỏi ôn tập

### Câu 1

Muốn theo dõi biến động nhỏ của một giá trị qua các tháng, lựa chọn nào thường phù hợp?

A. Biểu đồ tròn  
B. Biểu đồ nhiệt  
C. Biểu đồ đường  
D. Histogram  

**Đáp án:** C. **Giải thích:** Biểu đồ đường giúp theo dõi xu hướng theo thời gian và thường làm biến động nhỏ dễ nhận ra. Biểu đồ tròn thể hiện phần của tổng thể; heatmap mã hóa ô bằng màu; histogram thể hiện phân bố một biến số.

### Câu 2

Dạng biểu đồ nào thường phù hợp nhất để xếp hạng các danh mục theo giá trị?

A. Biểu đồ cột  
B. Biểu đồ tròn  
C. Đồ thị mật độ  
D. Biểu đồ phân tán  

**Đáp án:** A. **Giải thích:** Cột giúp đối chiếu chiều dài hoặc chiều cao và sắp các nhóm theo thứ tự. Tròn dành cho thành phần tổng thể; mật độ cho phân bố; phân tán cho quan hệ giữa các biến.

### Câu 3

Khi chỉ có một biến số liệu liên tục và muốn xem các quan sát phân bố theo khoảng, nên bắt đầu với dạng nào?

A. Biểu đồ đường  
B. Biểu đồ tròn  
C. Biểu đồ phân tán  
D. Histogram  

**Đáp án:** D. **Giải thích:** Histogram nhóm biến liên tục thành các khoảng để thể hiện số quan sát. Các lựa chọn khác thường trả lời câu hỏi khác: xu hướng thời gian, tỷ lệ thành phần hoặc quan hệ hai biến.

### Câu 4

Bạn có dữ liệu của nhiều đơn hàng với quãng đường và thời gian giao. Muốn xem mối quan hệ giữa hai biến và cân nhắc rằng có thể có rất nhiều điểm. Chọn các phương án phù hợp (chọn nhiều).

A. Dùng biểu đồ phân tán để thể hiện từng cặp giá trị.  
B. Dùng biểu đồ tròn để chia các đơn thành phần của một tổng.  
C. Cân nhắc heatmap nếu nhiều điểm bị chồng lấp.  
D. Dùng histogram đơn lẻ để kết luận quan hệ giữa hai biến.  

**Đáp án:** A, C. **Giải thích:** Phân tán thể hiện các cặp giá trị; heatmap có thể giúp khi quá nhiều điểm chồng nhau. Biểu đồ tròn không thể hiện cặp biến, còn histogram đơn biến không cho biết mối quan hệ giữa cả hai biến.

### Câu 5

Đúng hay sai: Chỉ từ một biểu đồ phân tán cho thấy hai biến tăng cùng nhau, có thể kết luận một biến gây ra biến kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Biểu đồ có thể cho thấy tương quan, nhưng tương quan không chứng minh quan hệ nhân quả. Cần thêm thiết kế phân tích và bằng chứng phù hợp.

### Câu 6

Khi nào biểu đồ tròn là một lựa chọn phù hợp?

A. Khi muốn xem phân bố của một biến liên tục theo khoảng.  
B. Khi muốn thể hiện các phần thuộc cùng một tổng thể.  
C. Khi muốn theo dõi biến động theo thời gian.  
D. Khi muốn thấy quan hệ giữa hai biến số.  

**Đáp án:** B. **Giải thích:** Biểu đồ tròn chia tổng thể thành các phần. Histogram hoặc mật độ phù hợp với phân bố; đường phù hợp với xu hướng thời gian; phân tán phù hợp với hai biến.

### Câu 7

Nêu cách chọn biểu đồ cho một biến số liệu liên tục và cho hai biến số cần so sánh mối quan hệ.

**Đáp án:** Với một biến số liệu liên tục, có thể dùng histogram hoặc đồ thị mật độ để xem phân bố. Với hai biến cần xem mối quan hệ, biểu đồ phân tán thường phù hợp; nếu quá nhiều điểm chồng lấp, có thể cân nhắc heatmap.

## 12. Tóm tắt kiến thức

- Sáu dạng được nhắc đến là biểu đồ đường, cột, nhiệt, tròn, phân tán và phân bố.
- Năm kiểu quan hệ gồm thay đổi, nhóm, tỷ lệ, xếp hạng và tương quan; mỗi kiểu gợi ý một dạng biểu đồ khác nhau.
- Histogram và đồ thị mật độ giúp xem phân bố một biến số; cột thường phù hợp với nhóm phân loại.
- Đường thường thể hiện thay đổi nhỏ theo thời gian; cột có ích khi chênh lệch hoặc biến động rõ.
- Cây quyết định là điểm bắt đầu. Hãy xác nhận câu hỏi, kiểu biến và khả năng đọc trước khi chọn biểu đồ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./07-on-tap-module-1.md) để hệ thống thuật ngữ và tự kiểm tra khả năng chọn biểu đồ trước khi chuyển sang thiết kế trực quan hóa.
