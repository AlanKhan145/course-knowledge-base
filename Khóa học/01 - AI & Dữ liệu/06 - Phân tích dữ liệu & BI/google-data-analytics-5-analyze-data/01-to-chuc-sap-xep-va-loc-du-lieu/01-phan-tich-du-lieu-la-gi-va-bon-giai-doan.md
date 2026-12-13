---
id: "gda-analyze--01"
title: "Phân tích dữ liệu là gì và bốn giai đoạn của quá trình phân tích"
description: "Giải thích mục tiêu phân tích dữ liệu và vận dụng bốn giai đoạn để đi từ dữ liệu đến một quyết định có căn cứ."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "quy-trinh-phan-tich"]
objectives:
  - "Giải thích phân tích dữ liệu là gì và nêu hai mục tiêu chính."
  - "Liệt kê và phân biệt bốn giai đoạn chính của quá trình phân tích."
  - "Vận dụng bốn giai đoạn vào tình huống chọn quà cưới trong ngân sách."
  - "Nêu vai trò và giới hạn của dữ liệu khi hỗ trợ quyết định."
prerequisites:
  - "Khuyến nghị đã học Khóa 1 đến Khóa 4 hoặc biết sáu bước phân tích dữ liệu và làm sạch dữ liệu cơ bản"
assessment: true
---

# Phân tích dữ liệu là gì và bốn giai đoạn của quá trình phân tích

> [!SUMMARY] Tóm tắt nhanh
> Phân tích dữ liệu giúp ta hiểu ý nghĩa dữ liệu, nhận diện xu hướng và mối quan hệ để trả lời câu hỏi. Bài này trình bày bốn giai đoạn từ tổ chức dữ liệu đến chuyển đổi dữ liệu thành thông tin hỗ trợ quyết định.

## 1. Tổng quan

Dữ liệu thường được thu thập trước khi ta biết rõ nó có thể trả lời câu hỏi nào. Nhà phân tích cần xem xét dữ liệu theo những cách phù hợp để rút ra giá trị thay vì chỉ nhìn các con số rời rạc. Bài mở đầu Module Tổ chức, sắp xếp và lọc dữ liệu, đặt nền tảng cho các kỹ thuật bảng tính và SQL ở những bài tiếp theo. Mạch ví dụ xuyên suốt là chọn quà cưới cho Zara từ danh sách quà trên trang web.

## 2. Mục tiêu học tập

- [ ] Giải thích phân tích dữ liệu là gì và nêu hai mục tiêu chính.
- [ ] Liệt kê và phân biệt bốn giai đoạn chính của quá trình phân tích.
- [ ] Vận dụng bốn giai đoạn vào tình huống chọn quà cưới trong ngân sách.
- [ ] Nêu vai trò và giới hạn của dữ liệu khi hỗ trợ quyết định.

## 3. Kiến thức cần chuẩn bị

Đây là bài đầu khóa nên không có bài trước để liên kết. Khuyến nghị người học đã học Khóa 1 đến Khóa 4 của chứng chỉ, biết sáu bước Ask–Act và cách làm sạch dữ liệu cơ bản bằng bảng tính và SQL. Tuy vậy, các ý cần thiết sẽ được nhắc lại để bạn có thể học độc lập.

Hai điều cần nhớ: một câu hỏi rõ ràng giúp xác định loại dữ liệu cần xem; dữ liệu cần được kiểm tra và sắp xếp trước khi rút ra kết luận.

## 4. Thử đoán trước

1. Có danh sách quà cưới dài, bạn sẽ làm gì trước khi chọn món?
2. Vì sao món rẻ nhất chưa chắc là món quà phù hợp nhất?
3. Khi nào ý kiến của người khác có thể giúp quyết định tốt hơn?

## 5. Kiến thức cốt lõi

### 5.1. Phân tích dữ liệu là quá trình tìm ý nghĩa

**Data analysis** (phân tích dữ liệu) là quá trình hiểu ý nghĩa của dữ liệu đã thu thập. Nhà phân tích tiếp cận dữ liệu theo những cách khác nhau để khai thác giá trị từ đó: có thể sắp xếp, lọc, so sánh hoặc tìm mối liên hệ phù hợp với câu hỏi.

Phân tích không chỉ là mở một bảng và đọc các ô. Ta cần biết đang tìm câu trả lời cho điều gì, kiểm tra dữ liệu liên quan, rồi giải thích kết quả sao cho có thể sử dụng được.

### 5.2. Hai mục tiêu chính

Phân tích dữ liệu hướng tới hai mục tiêu gắn bó với nhau:

- Nhận diện xu hướng và mối quan hệ trong dữ liệu.
- Trả lời chính xác những câu hỏi đã đặt ra.

Một xu hướng cho thấy một đặc điểm thay đổi theo thời gian hoặc theo nhóm. Một mối quan hệ cho thấy các yếu tố có thể liên quan với nhau. Nhận ra mối liên hệ chưa tự động chứng minh yếu tố này gây ra yếu tố kia; cần tránh kết luận vượt quá những gì dữ liệu cho phép.

### 5.3. Bốn giai đoạn chính

Quá trình phân tích trong bài này gồm tổ chức dữ liệu; định dạng và điều chỉnh dữ liệu; lấy ý kiến từ người khác; và chuyển đổi dữ liệu. Có thể hình dung đây là một chuỗi công việc, nhưng trong thực tế nhà phân tích có thể quay lại bước trước nếu phát hiện vấn đề.

```mermaid
flowchart LR
    A["Tổ chức dữ liệu"] --> B["Định dạng và điều chỉnh"]
    B --> C["Lấy ý kiến từ người khác"]
    C --> D["Chuyển đổi dữ liệu thành thông tin"]
    D --> E["Quyết định có căn cứ"]
```

| Giai đoạn | Việc chính | Câu hỏi tự kiểm tra |
|---|---|---|
| Tổ chức dữ liệu | Sắp xếp và cấu trúc dữ liệu để dễ quản lý, truy cập | Dữ liệu có dễ tìm và đọc không? |
| Định dạng và điều chỉnh dữ liệu | Làm sạch, chuẩn hóa hoặc thay đổi cấu trúc cho phù hợp mục tiêu | Dữ liệu đã ở dạng dùng được chưa? |
| Lấy ý kiến từ người khác | Thu thập thông tin hoặc góc nhìn của người liên quan | Còn thông tin nào người khác biết mà dữ liệu chưa thể hiện? |
| Chuyển đổi dữ liệu | Phân tích và xác định mối quan hệ quan trọng để hỗ trợ quyết định | Kết quả gợi ý hành động nào? |

### 5.4. Dữ liệu như một lăng kính

Dữ liệu Google được ví như một lăng kính nhìn vào sự tò mò của con người. Cách ví von này nhấn mạnh rằng dữ liệu có thể giúp ta quan sát những điều đang diễn ra và tìm hiểu câu hỏi mình quan tâm.

Dữ liệu cũng đại diện cho những gì đang diễn ra trên thế giới. Do đó, dữ liệu và thông tin chi tiết được đánh giá cao; chúng có thể phản ánh một doanh nghiệp hoặc ngành công nghiệp. Nhà quảng cáo cũng coi dữ liệu có giá trị. Giá trị này không có nghĩa là mọi bộ dữ liệu đều đầy đủ hay tự giải thích được. Cần hiểu bối cảnh và giới hạn trước khi sử dụng.

## 6. Giải thích chi tiết

### Từ dữ liệu thô đến quyết định

Bốn giai đoạn có chức năng khác nhau. Tổ chức làm cho dữ liệu dễ quản lý và truy cập. Định dạng và điều chỉnh giúp dữ liệu phù hợp với câu hỏi, chẳng hạn chuẩn hóa cách ghi giá hoặc loại bỏ thông tin không liên quan. Lấy ý kiến bổ sung góc nhìn của những người có thông tin liên quan. Cuối cùng, chuyển đổi dữ liệu là phân tích để xác định mối quan hệ quan trọng và dùng kết quả khi ra quyết định.

Các giai đoạn này không nên bị xem như thao tác máy móc. Nếu việc định dạng làm mất thông tin cần thiết, kết luận sau đó có thể sai. Nếu người được hỏi không biết sở thích của Zara, ý kiến của họ có thể không hữu ích. Nhà phân tích cần xem xét nguồn thông tin và mức độ phù hợp của nó.

> [!TIP] Mẹo
> Trước khi thao tác với dữ liệu, hãy viết câu hỏi quyết định thành một câu cụ thể. Ví dụ: “Món quà nào nằm trong ngân sách, Zara sẽ thích và chưa được mua?” Câu hỏi này giúp biết cần kiểm tra giá, sở thích và trạng thái mua.

Khi nhận diện mối quan hệ, hãy phân biệt điều dữ liệu trực tiếp cho biết với điều mình suy ra. Nếu một món quà còn trong danh sách, đó là thông tin về trạng thái mua; chưa chắc điều đó chứng minh Zara thích món quà ấy. Có thể cần thêm bối cảnh hoặc ý kiến từ người hiểu sở thích của Zara.

> [!WARNING] Cảnh báo
> Đừng coi một dấu hiệu đơn lẻ là đủ để quyết định. Giá dưới ngân sách không đồng nghĩa món quà phù hợp, và món chưa ai mua không tự động có nghĩa Zara mong muốn món đó.

Mục tiêu không phải tạo ra một kết quả có vẻ chính xác bằng mọi giá. Mục tiêu là trả lời đúng câu hỏi đã đặt ra, đồng thời nói rõ căn cứ. Nếu dữ liệu thiếu, mơ hồ hoặc chưa cập nhật, hãy ghi nhận giới hạn đó và tìm thông tin bổ sung.

> [!NOTE] Ghi chú
> Ý kiến người khác là một nguồn thông tin bổ sung. Hãy dùng nó cùng dữ liệu liên quan và cân nhắc xem người đưa ý kiến có hiểu tình huống hay không.

### Vì sao dữ liệu có giá trị

Dữ liệu đại diện cho những gì đang diễn ra trên thế giới và có thể phản ánh doanh nghiệp hoặc ngành công nghiệp. Khi được phân tích đúng cách, dữ liệu giúp con người trả lời câu hỏi và đưa ra quyết định có căn cứ. Nhà quảng cáo đánh giá cao dữ liệu cùng những thông tin chi tiết rút ra từ dữ liệu vì chúng có thể cho thấy đặc điểm của doanh nghiệp hay ngành họ quan tâm.

Giá trị dữ liệu phụ thuộc vào câu hỏi, chất lượng và bối cảnh sử dụng. Một danh sách quà có thể hỗ trợ chọn món nhưng không thay thế hoàn toàn hiểu biết về sở thích cá nhân. Vì thế, phân tích cần kết hợp dữ liệu phù hợp với phán đoán thận trọng.

## 7. Ví dụ minh họa

Tình huống: bạn muốn mua quà cưới cho Zara. Trang web có danh sách các món quà, giá và trạng thái món nào đã được người khác mua. Ngân sách của bạn là 60 đô la. Mục tiêu là chọn món phù hợp với ngân sách, Zara thích và chưa ai mua.

1. **Tổ chức dữ liệu.** Mở danh sách quà và xem các thông tin được trình bày ra sao. Sắp xếp hoặc nhóm lại nếu danh sách khó theo dõi. Lý do: khi giá, tên món và trạng thái mua dễ tìm, ta giảm nguy cơ bỏ sót thông tin.
2. **Định dạng và điều chỉnh dữ liệu.** Lọc các món có giá không quá 60 đô la và sắp xếp giá từ thấp đến cao. Lý do: ngân sách là một điều kiện rõ ràng, còn sắp xếp giúp so sánh các lựa chọn còn lại. Mức 60 đô la là dữ kiện của tình huống này.
3. **Lấy ý kiến từ người khác.** Xem món nào đã được người khác mua; nếu cần, hỏi người hiểu sở thích của Zara về những món còn lại. Lý do: trạng thái mua giúp tránh trùng quà, còn góc nhìn của người liên quan có thể làm rõ sở thích mà danh sách không thể hiện.
4. **Chuyển đổi dữ liệu.** Kết hợp các điều kiện: trong ngân sách, Zara có thể thích, chưa ai mua. Chọn món phù hợp nhất trong số các lựa chọn. Lý do: đây là lúc biến thông tin đã sắp xếp và kiểm tra thành quyết định.

Kết quả là một món quà có ý nghĩa hơn và giảm nguy cơ trùng lặp. Nếu không có món nào thỏa mãn mọi điều kiện, bạn cần xem lại lựa chọn hoặc tìm thêm thông tin thay vì giả vờ rằng có một đáp án hoàn hảo.

## 8. Thực hành

Giả sử bạn có danh sách quà cưới của Zara, ngân sách 60 đô la, giá của từng món và trạng thái món đã được mua hay chưa. Bạn chưa biết sở thích của Zara ngoài những gì danh sách thể hiện.

Hãy viết ngắn gọn cách bạn xử lý tình huống theo bốn giai đoạn. Nêu rõ điều nào có thể xác định từ dữ liệu và điều nào cần hỏi thêm.

- [ ] Nêu cách tổ chức danh sách để dễ truy cập.
- [ ] Nêu điều kiện lọc và cách sắp xếp giá.
- [ ] Nêu thông tin hoặc ý kiến cần thu thập thêm.
- [ ] Mô tả cách chọn món và giới hạn của kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trước tiên, sắp xếp danh sách sao cho dễ xem tên món, giá và trạng thái mua. Lọc các món giá không quá 60 đô la, rồi sắp xếp giá từ thấp đến cao. Loại các món đã được mua để tránh trùng lặp. Vì danh sách không cho biết đầy đủ sở thích của Zara, hãy hỏi người hiểu sở thích của bạn ấy hoặc chọn trong các món có căn cứ phù hợp. Cuối cùng, chọn món vừa ngân sách, chưa được mua và có lý do hợp lý để tin rằng Zara sẽ thích; không khẳng định chắc chắn sở thích nếu chưa có thông tin đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tổ chức với định dạng dữ liệu** — tổ chức giúp dữ liệu dễ quản lý và truy cập; định dạng, điều chỉnh làm dữ liệu sạch hoặc phù hợp mục tiêu.
- **Nhầm lấy ý kiến với chuyển đổi dữ liệu** — lấy ý kiến bổ sung thông tin từ người khác; chuyển đổi phân tích dữ liệu để xác định mối quan hệ và hỗ trợ quyết định.
- **Nhầm lọc theo ngân sách với chọn được món phù hợp** — lọc chỉ loại món vượt 60 đô la; còn phải xét sở thích và trạng thái đã mua.
- **Nhầm mối quan hệ với quan hệ nhân quả** — dữ liệu cho thấy các yếu tố cùng xuất hiện chưa đủ để kết luận yếu tố này gây ra yếu tố kia.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau:

1. Phân tích dữ liệu là gì, diễn đạt bằng lời của bạn?
2. Hai mục tiêu chính của phân tích dữ liệu là gì?
3. Bốn giai đoạn khác nhau thế nào, và mỗi giai đoạn giúp việc gì?
4. Trong tình huống chọn quà cho Zara, dữ liệu hỗ trợ quyết định ra sao và còn thiếu thông tin gì?

## 11. Câu hỏi ôn tập

### Câu 1

Phân tích dữ liệu là quá trình nào?

A. Chỉ lưu dữ liệu vào một nơi cố định  
B. Hiểu ý nghĩa dữ liệu đã thu thập và khai thác giá trị từ dữ liệu  
C. Thay mọi dữ liệu bằng biểu đồ  
D. Chọn một kết quả trước rồi tìm dữ liệu ủng hộ  

**Đáp án:** B. **Giải thích:** Phân tích nhằm hiểu ý nghĩa dữ liệu và tìm giá trị bằng cách tiếp cận phù hợp. A chỉ nói về lưu trữ; C là một cách trình bày có thể có; D dẫn đến thiên kiến thay vì trả lời câu hỏi chính xác.

### Câu 2

Hai mục tiêu chính của phân tích dữ liệu là gì?

A. Tạo thêm dữ liệu và xóa dữ liệu cũ  
B. Tăng số lượng bảng và giảm số cột  
C. Nhận diện xu hướng, mối quan hệ và trả lời chính xác câu hỏi  
D. Đưa ra quyết định nhanh nhất mà không cần kiểm tra  

**Đáp án:** C. **Giải thích:** Phân tích hướng tới nhận diện xu hướng, mối quan hệ và trả lời câu hỏi đã đặt ra. A, B không phải mục tiêu cốt lõi; D bỏ qua độ chính xác.

### Câu 3

Việc sắp xếp danh sách quà để dễ tìm tên, giá và trạng thái mua thuộc giai đoạn nào?

A. Tổ chức dữ liệu  
B. Lấy ý kiến từ người khác  
C. Chuyển đổi dữ liệu  
D. Đưa ra quyết định cuối cùng  

**Đáp án:** A. **Giải thích:** Tổ chức giúp dữ liệu dễ quản lý và truy cập. B là thu thập góc nhìn; C là phân tích mối quan hệ; D là hành động dựa trên kết quả.

### Câu 4

Trong tình huống ngân sách 60 đô la, thao tác nào phù hợp với giai đoạn định dạng và điều chỉnh dữ liệu?

A. Hỏi một người bạn xem Zara thích gì  
B. Chọn ngay món đắt nhất  
C. Giả định mọi món chưa mua đều được Zara yêu thích  
D. Lọc món giá không quá 60 đô la và sắp xếp từ thấp đến cao  

**Đáp án:** D. **Giải thích:** Lọc theo ngân sách và sắp xếp giá là cách điều chỉnh dữ liệu để phù hợp mục tiêu. A là lấy ý kiến; B và C không kiểm tra đủ điều kiện.

### Câu 5

Chọn tất cả các phát biểu đúng về bốn giai đoạn (chọn nhiều).

A. Tổ chức dữ liệu giúp dễ quản lý và truy cập.  
B. Lấy ý kiến từ người khác có thể bổ sung góc nhìn liên quan.  
C. Chuyển đổi dữ liệu là luôn thay đổi dữ liệu thành một định dạng tệp mới.  
D. Định dạng và điều chỉnh có thể bao gồm làm sạch hoặc chuẩn hóa dữ liệu.  

**Đáp án:** A, B, D. **Giải thích:** A, B và D mô tả đúng chức năng các giai đoạn. C nhầm chuyển đổi dữ liệu trong quá trình phân tích với việc đổi định dạng tệp; trọng tâm là tìm mối quan hệ quan trọng để hỗ trợ quyết định.

### Câu 6

Đúng hay sai: Nếu hai yếu tố có mối quan hệ trong dữ liệu, ta luôn có thể kết luận yếu tố này gây ra yếu tố kia.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mối quan hệ không tự nó chứng minh quan hệ nhân quả. Cần thêm bằng chứng và xem xét bối cảnh trước khi kết luận nguyên nhân.

### Câu 7

Vì sao dữ liệu và thông tin chi tiết có giá trị với doanh nghiệp, ngành công nghiệp và nhà quảng cáo?

**Đáp án:** Dữ liệu đại diện cho những gì đang diễn ra trên thế giới và có thể phản ánh doanh nghiệp hoặc ngành công nghiệp. Thông tin chi tiết rút ra từ dữ liệu giúp trả lời câu hỏi và hỗ trợ quyết định trong bối cảnh mà nhà quảng cáo quan tâm.

### Câu 8

Hãy nêu bốn giai đoạn phân tích và áp dụng mỗi giai đoạn vào việc chọn quà cưới cho Zara với ngân sách 60 đô la.

**Đáp án:** Tổ chức danh sách để dễ xem; lọc món không quá 60 đô la và sắp xếp giá; xem trạng thái món đã mua và hỏi thêm người biết sở thích của Zara; cuối cùng chọn món phù hợp với ngân sách, sở thích và chưa được mua. Cần thừa nhận rằng danh sách một mình có thể chưa đủ để biết chắc sở thích của Zara.

## 12. Tóm tắt kiến thức

- Phân tích dữ liệu là quá trình hiểu ý nghĩa dữ liệu đã thu thập và khai thác giá trị từ dữ liệu.
- Hai mục tiêu là nhận diện xu hướng, mối quan hệ và trả lời chính xác câu hỏi đã đặt ra.
- Bốn giai đoạn gồm tổ chức; định dạng và điều chỉnh; lấy ý kiến từ người khác; chuyển đổi dữ liệu để tìm mối quan hệ quan trọng.
- Dữ liệu đại diện cho những gì đang diễn ra trên thế giới; nó có thể phản ánh doanh nghiệp hoặc ngành công nghiệp và có giá trị với nhà quảng cáo.
- Dữ liệu hỗ trợ quyết định nhưng cần đặt trong bối cảnh, kiểm tra giới hạn và bổ sung góc nhìn khi cần.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 5: Analyze Data to Answer Questions (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Tổ chức dữ liệu: bảng, trường, kiểu dữ liệu và cấu trúc cơ sở dữ liệu](./02-to-chuc-du-lieu-bang-truong-va-kieu-du-lieu.md) để hiểu cách dữ liệu được cấu trúc trước khi sắp xếp, lọc và phân tích.
