---
id: "gda-foundations--10"
title: "Tư duy phân tích và năm khía cạnh chính"
description: "Giải thích tư duy phân tích và vận dụng năm khía cạnh để tiếp cận vấn đề dữ liệu có tổ chức."
order: 10
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "tu-duy-phan-tich", "ky-nang-phan-tich"]
objectives:
  - "Giải thích tư duy phân tích và phân biệt nó với các loại tư duy liên quan."
  - "Liệt kê và mô tả năm khía cạnh chính của kỹ năng phân tích."
  - "Phân biệt tương quan với quan hệ nhân quả và vận dụng vào ví dụ."
  - "Kết hợp tư duy tổng thể, chú ý chi tiết và chiến lược khi giải quyết vấn đề."
prerequisites:
  - "Năm khía cạnh của kỹ năng phân tích"
assessment: true
---

# Tư duy phân tích và năm khía cạnh chính
> [!SUMMARY] Tóm tắt nhanh
> Tư duy phân tích giúp biến một vấn đề thành các bước có thể khảo sát bằng dữ liệu. Bài học này kết nối năm khía cạnh của kỹ năng phân tích với cách giữ mục tiêu, đọc mối quan hệ và cân bằng giữa toàn cảnh với chi tiết.

## 1. Tổng quan
Tư duy thường vận hành như bản năng thứ hai: ta có thể phản ứng hoặc đưa ra nhận định một cách tự động. Trong công việc dữ liệu, phản ứng nhanh đôi khi hữu ích nhưng chưa đủ để giải quyết vấn đề phức tạp. Người phân tích cần xác định và mô tả vấn đề, rồi xem xét dữ liệu theo trình tự có tổ chức. Năm khía cạnh chính cung cấp những góc nhìn bổ trợ để việc phân tích đi đúng hướng và tạo ra kết quả có ích.

## 2. Mục tiêu học tập
- [ ] Giải thích tư duy phân tích và phân biệt nó với các loại tư duy liên quan.
- [ ] Liệt kê và mô tả năm khía cạnh chính của kỹ năng phân tích.
- [ ] Phân biệt tương quan với quan hệ nhân quả và vận dụng vào ví dụ.
- [ ] Kết hợp tư duy tổng thể, chú ý chi tiết và chiến lược khi giải quyết vấn đề.

## 3. Kiến thức cần chuẩn bị
Đọc lại [Năm khía cạnh của kỹ năng phân tích](./09-nam-khia-canh-cua-ky-nang-phan-tich.md). Hãy nhớ rằng phân tích dữ liệu bắt đầu từ câu hỏi hoặc vấn đề cần giải quyết; dữ liệu là căn cứ để tìm hiểu, chứ không tự nói thay cho mục tiêu.

Một **insight** (nhận định có ý nghĩa từ dữ liệu) chỉ hữu ích khi gắn với bối cảnh và có thể giúp người ra quyết định hiểu tình hình. Bài này tập trung vào cách tư duy giúp ta tìm insight, chưa đi sâu vào kỹ thuật xử lý dữ liệu.

## 4. Thử đoán trước
1. Nếu hai chỉ số thay đổi cùng lúc, ta có thể kết luận chỉ số này gây ra chỉ số kia không?
2. Vì sao cần một kế hoạch trước khi bắt đầu xem xét dữ liệu?
3. Khi một biểu đồ cho thấy xu hướng chung, vì sao vẫn cần kiểm tra từng chi tiết?

## 5. Kiến thức cốt lõi

### 5.1. Tư duy phân tích là làm việc có trình tự
Tư duy phân tích là cách xác định và định nghĩa một vấn đề, sau đó giải quyết vấn đề bằng cách sử dụng dữ liệu một cách có tổ chức, từng bước một. Thay vì nhảy ngay tới kết luận, ta làm rõ điều cần biết, tìm thông tin phù hợp, xem xét bằng chứng và đánh giá kết quả.

**Analytical thinking** (tư duy phân tích) không đồng nghĩa với việc chỉ tính toán. Nó đòi hỏi đặt câu hỏi rõ, chọn dữ liệu phù hợp và diễn giải kết quả trong bối cảnh. Trong phân tích dữ liệu, giải pháp thường không nằm ngay trước mắt; người phân tích cần suy nghĩ cẩn thận để tìm ra hướng đi.

### 5.2. Bốn loại tư duy bổ trợ
Các kiểu tư duy khác nhau giúp xử lý những phần khác nhau của một vấn đề:

| Loại tư duy | Ý nghĩa | Đóng góp khi phân tích |
|---|---|---|
| **Creative thinking** (tư duy sáng tạo) | Phát triển ý tưởng mới | Gợi ra câu trả lời hoặc cách tiếp cận mới, đôi khi bất ngờ |
| **Critical thinking** (tư duy phản biện) | Phân tích và đánh giá các quan điểm khác nhau | Giúp tìm câu hỏi đúng và kiểm tra lập luận |
| **Abstract thinking** (tư duy trừu tượng) | Xử lý khái niệm không cụ thể | Giúp suy nghĩ về khái niệm, mô hình hoặc khả năng chưa hiện rõ |
| Tư duy phân tích | Tiếp cận vấn đề có tổ chức | Chia vấn đề thành bước và sử dụng dữ liệu để tìm lời giải |

Các loại tư duy này có thể phối hợp. Sáng tạo giúp mở rộng lựa chọn; phản biện giúp sàng lọc lựa chọn; tư duy phân tích giúp kiểm tra chúng bằng một quy trình có căn cứ.

### 5.3. Năm khía cạnh chính
Năm khía cạnh dưới đây không phải năm bước cứng nhắc. Chúng là các góc nhìn có thể dùng xuyên suốt một dự án.

| Khía cạnh | Nghĩa | Câu hỏi tự kiểm tra |
|---|---|---|
| **Visualization** (trực quan hóa) | Dùng hình ảnh như biểu đồ hoặc bản đồ để diễn đạt thông tin | Hình ảnh nào giúp người xem hiểu thông tin nhanh hơn? |
| **Strategy** (chiến lược) | Lập kế hoạch để đạt mục tiêu | Mục tiêu là gì, cần dữ liệu nào và sẽ thực hiện ra sao? |
| **Problem-orientation** (định hướng vấn đề) | Tập trung xác định, mô tả và giải quyết vấn đề | Việc đang làm có còn phục vụ vấn đề chính không? |
| **Correlation** (tương quan) | Xem xét mối quan hệ giữa các yếu tố | Các yếu tố thay đổi cùng nhau như thế nào? |
| **Big-picture and detail-oriented thinking** (tư duy tổng thể và chú ý chi tiết) | Cân bằng việc nhìn bức tranh hoàn chỉnh với việc nắm từng khía cạnh | Xu hướng chung có phù hợp với dữ liệu chi tiết không? |

### 5.4. Trực quan hóa giúp truyền đạt thông tin
**Data visualization** (trực quan hóa dữ liệu) biểu diễn thông tin bằng hình ảnh, chẳng hạn đồ thị hoặc bản đồ. Hình ảnh phù hợp có thể giúp người xem nắm ý nhanh và giúp nhà phân tích giải thích kết quả rõ hơn. Một biểu đồ không thay thế việc kiểm tra dữ liệu: cách chọn loại biểu đồ và cách đặt nhãn có thể ảnh hưởng đến điều người xem hiểu.

### 5.5. Chiến lược giữ phân tích tập trung
Một chiến lược là kế hoạch nối mục tiêu với dữ liệu và cách thực hiện. Nó giúp duy trì sự chú ý, đi đúng hướng và xác định dữ liệu nào có giá trị cho câu hỏi đang xét. Khi mục tiêu rõ, nhóm có thể ưu tiên thu thập hoặc kiểm tra dữ liệu liên quan, từ đó cải thiện chất lượng dữ liệu dùng trong phân tích.

“Cải thiện chất lượng dữ liệu” ở đây không có nghĩa là thu thập càng nhiều càng tốt. Dữ liệu cần phù hợp, đáng tin cậy và đủ để trả lời câu hỏi. Nếu mục tiêu mơ hồ, nhóm dễ mất thời gian vào thông tin không giúp ra quyết định.

### 5.6. Định hướng vấn đề ngăn dự án đi chệch hướng
Định hướng vấn đề nghĩa là xác định, mô tả và giải quyết vấn đề, đồng thời giữ vấn đề đó ở vị trí trung tâm trong dự án. Nhà phân tích có thể phát hiện nhiều chủ đề thú vị, nhưng cần quay lại câu hỏi chính để quyết định điều gì nên được ưu tiên.

Ví dụ, nếu mục tiêu là duy trì hàng tồn kho, việc phân tích nên tập trung vào tình trạng hàng và những thông tin liên quan đến khả năng duy trì nguồn hàng. Chuyển sang bàn về chiến lược khác mà không gắn với vấn đề tồn kho sẽ làm loãng mục tiêu.

### 5.7. Tương quan không chứng minh nguyên nhân
**Correlation** (tương quan) là mối quan hệ giữa các yếu tố, chẳng hạn hai yếu tố thay đổi cùng nhau. Tương quan có thể gợi ý một câu hỏi cần khảo sát, nhưng không tự chứng minh yếu tố này gây ra yếu tố kia.

Ví dụ, tóc dài hơn có thể đi cùng lượng dầu gội sử dụng nhiều hơn. Mối liên hệ có thể hợp lý, nhưng muốn nói tóc dài gây ra mức dùng dầu gội cao hơn, cần xem xét thêm cách sử dụng, số người trong hộ gia đình, loại tóc và các yếu tố khác. Tương tự, mùa mưa và doanh số bán ô có thể có liên hệ theo thời gian; riêng việc hai điều cùng xuất hiện không đủ để chứng minh mưa là nguyên nhân duy nhất làm doanh số tăng.

### 5.8. Nhìn toàn cảnh và kiểm tra chi tiết
**Big-picture thinking** (tư duy tổng thể) xem xét bức tranh hoàn chỉnh: mục tiêu, bối cảnh và các phần có liên quan. **Detail-oriented thinking** (tư duy chú ý chi tiết) xem xét từng khía cạnh cụ thể như định nghĩa chỉ số, phạm vi dữ liệu hoặc ngoại lệ.

Chỉ nhìn toàn cảnh có thể bỏ lỡ lỗi hoặc khác biệt quan trọng. Chỉ nhìn chi tiết có thể khiến ta không nhận ra kết quả có ý nghĩa gì đối với vấn đề lớn hơn. Người phân tích cần chuyển qua lại giữa hai góc nhìn.

### 5.9. Năm khía cạnh phối hợp
```mermaid
flowchart TD
A["Xác định vấn đề"] --> B["Lập chiến lược"]
B --> C["Kiểm tra dữ liệu và chi tiết"]
C --> D["Tìm mối quan hệ"]
D --> E["Trực quan hóa kết quả"]
E --> F["Đối chiếu với bức tranh tổng thể"]
F --> A
```
Sơ đồ thể hiện một vòng suy nghĩ có thể lặp lại. Trực quan hóa và tìm mối quan hệ không thay thế bước xác định vấn đề; kết quả mới có thể khiến ta quay lại điều chỉnh câu hỏi hoặc kế hoạch.

## 6. Giải thích chi tiết
Một phân tích có ích cần bắt đầu bằng mục tiêu đủ cụ thể. Mục tiêu giúp chọn dữ liệu cần thiết và tránh việc thu thập thông tin không phục vụ quyết định. Chiến lược cũng cần linh hoạt: nếu dữ liệu không đủ hoặc câu hỏi ban đầu chưa rõ, ta có thể điều chỉnh kế hoạch, nhưng nên nêu được lý do.

Trực quan hóa hữu ích khi cần nhận ra xu hướng hoặc truyền đạt thông tin cho người khác. Tuy nhiên, hình ảnh có thể gây hiểu nhầm nếu thang đo, nhãn, khoảng thời gian hoặc nhóm so sánh không rõ. Luôn kiểm tra các chi tiết đó trước khi đưa ra kết luận.

> [!TIP] Mẹo
> Trước khi mở bảng dữ liệu, hãy viết một câu mô tả vấn đề và một câu mô tả quyết định mà phân tích cần hỗ trợ. Hai câu này giúp giữ chiến lược gắn với nhu cầu thực tế.

Tương quan là điểm khởi đầu cho việc đặt câu hỏi, không phải lời giải thích nhân quả. Có thể có yếu tố thứ ba ảnh hưởng đến cả hai chỉ số, hoặc mối liên hệ chỉ xuất hiện trong một khoảng thời gian hay nhóm cụ thể. Cần thêm bằng chứng và thiết kế phân tích phù hợp trước khi khẳng định nguyên nhân.

> [!WARNING] Cảnh báo
> Đừng viết “A gây ra B” chỉ vì biểu đồ cho thấy A và B cùng tăng hoặc giảm. Hãy phân biệt điều dữ liệu quan sát được với lời giải thích mà ta đang giả thuyết.

Tư duy sáng tạo và phản biện cũng có giới hạn nếu dùng riêng lẻ. Ý tưởng mới chưa chắc đúng; một lập luận nghe hợp lý vẫn cần được kiểm tra. Tư duy phân tích kết hợp chúng với dữ liệu và sự chú ý đến vấn đề, song kết luận vẫn phụ thuộc vào chất lượng, phạm vi và cách thu thập dữ liệu.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn duy trì hàng tồn kho để khách có thể mua được sản phẩm cần thiết. Nhóm nhận thấy có những thời điểm một số mặt hàng không còn sẵn trên kệ.

1. **Giữ vấn đề làm trọng tâm.** Mô tả câu hỏi là: điều gì cần được xem xét để duy trì hàng tồn kho? Nhóm không chuyển ngay sang các chủ đề khác như quảng bá sản phẩm vì chúng chưa trực tiếp trả lời câu hỏi.
2. **Lập chiến lược.** Xác định mục tiêu, chọn thông tin liên quan đến tình trạng hàng và thống nhất cách kiểm tra. Kế hoạch giúp mọi người tập trung và hạn chế dùng dữ liệu không có giá trị cho vấn đề.
3. **Xem toàn cảnh rồi kiểm tra chi tiết.** Nhìn tình hình chung của hàng tồn kho, sau đó xem từng mặt hàng và thời điểm. Nếu chỉ nhìn con số tổng, nhóm có thể bỏ qua một mặt hàng cụ thể thường xuyên thiếu.
4. **Xem xét mối quan hệ.** Nếu một chỉ số thay đổi cùng lúc với tình trạng thiếu hàng, ghi nhận đó là tương quan cần tìm hiểu. Không kết luận ngay rằng chỉ số kia là nguyên nhân; cần xét các giải thích khác.
5. **Trực quan hóa và giải thích.** Dùng biểu đồ phù hợp để trình bày xu hướng theo thời gian hoặc theo mặt hàng. Nhãn rõ và phạm vi dễ hiểu giúp người ra quyết định nắm kết quả nhanh hơn.
6. **Quay lại mục tiêu.** Kiểm tra xem phát hiện có giúp nhóm hiểu vấn đề hàng tồn kho và lựa chọn hành động hay không. Nếu không, cần điều chỉnh câu hỏi hoặc dữ liệu cần xem xét.

## 8. Thực hành
Một nhóm thư viện muốn hiểu vì sao một số đầu sách thường không có sẵn khi bạn đọc tìm mượn. Nhóm có dữ liệu về thời điểm mượn, đầu sách và các lần đầu sách có sẵn. Hãy lập cách tiếp cận ngắn, không cần tính toán.

- [ ] Viết vấn đề bằng một câu và nêu mục tiêu phân tích.
- [ ] Nêu một kế hoạch sơ bộ và dữ liệu nào có giá trị cho mục tiêu.
- [ ] Mô tả một cách nhìn toàn cảnh và một chi tiết cần kiểm tra.
- [ ] Đề xuất một hình thức trực quan hóa phù hợp.
- [ ] Viết một mối quan hệ có thể khảo sát và giải thích vì sao chưa thể gọi đó là nguyên nhân.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể mô tả vấn đề là: một số đầu sách không sẵn có khi bạn đọc muốn mượn. Mục tiêu là hiểu tình trạng sẵn có theo đầu sách và thời điểm để hỗ trợ quyết định quản lý. Kế hoạch có thể tổng hợp số lần sẵn có theo đầu sách và thời gian, rồi kiểm tra các trường hợp cụ thể; các trường dữ liệu về mượn, đầu sách và tình trạng sẵn có đều liên quan. Toàn cảnh là xu hướng sẵn có của cả bộ sưu tập; chi tiết là một đầu sách vào một thời điểm cụ thể. Biểu đồ theo thời gian hoặc biểu đồ so sánh theo đầu sách có thể giúp trình bày kết quả. Nếu số lượt mượn cao đi cùng thời gian sẵn có thấp, đó là mối quan hệ cần khảo sát, chưa chứng minh lượt mượn là nguyên nhân duy nhất vì còn có thể có yếu tố khác.

</details>

## 9. Những lỗi thường gặp
- **Nhầm tư duy phân tích với tính toán** — Tính toán có thể là một phần công việc, nhưng tư duy phân tích còn gồm xác định vấn đề, chọn dữ liệu và diễn giải có trình tự.
- **Nhầm tương quan với quan hệ nhân quả** — Hai yếu tố liên hệ hoặc cùng thay đổi chưa đủ chứng minh yếu tố này gây ra yếu tố kia.
- **Nhầm trực quan hóa với bằng chứng tự giải thích** — Biểu đồ giúp truyền đạt nhanh, nhưng cần kiểm tra nhãn, phạm vi, cách so sánh và dữ liệu phía sau.
- **Nhầm nhìn toàn cảnh với bỏ qua chi tiết** — Toàn cảnh định hướng câu hỏi; chi tiết giúp phát hiện khác biệt, ngoại lệ và vấn đề trong dữ liệu.

## 10. Giải thích bằng lời của bạn
1. Tư duy phân tích là gì, và nó giúp giải quyết vấn đề bằng dữ liệu như thế nào?
2. Năm khía cạnh chính bổ trợ nhau ra sao trong một dự án?
3. Hãy tự nêu một ví dụ về tương quan và giải thích vì sao chưa thể kết luận nhân quả.
4. Vì sao người phân tích cần chuyển qua lại giữa bức tranh tổng thể và chi tiết?

## 11. Câu hỏi ôn tập

### Câu 1
Điều nào mô tả đúng nhất tư duy phân tích?

A. Chọn ý tưởng đầu tiên nghe có vẻ hợp lý  
B. Xác định vấn đề và giải quyết bằng dữ liệu theo trình tự có tổ chức  
C. Tập trung tạo biểu đồ trước khi xác định câu hỏi  
D. Thu thập mọi dữ liệu có thể tìm thấy  

**Đáp án:** B. **Giải thích:** Tư duy phân tích xác định và định nghĩa vấn đề rồi dùng dữ liệu có tổ chức, từng bước. A bỏ qua kiểm tra, C đảo thứ tự và D không bảo đảm dữ liệu liên quan.

### Câu 2
Một nhà phân tích dùng biểu đồ để trình bày xu hướng cho nhóm. Khía cạnh nào được thể hiện trực tiếp nhất?

A. Định hướng vấn đề  
B. Tương quan  
C. Chiến lược  
D. Trực quan hóa  

**Đáp án:** D. **Giải thích:** Trực quan hóa dùng hình ảnh như biểu đồ để diễn đạt thông tin. A tập trung vào vấn đề, B xem xét mối quan hệ và C là kế hoạch đạt mục tiêu.

### Câu 3
Vì sao một kế hoạch rõ giúp ích cho phân tích dữ liệu?

A. Giữ sự chú ý vào mục tiêu và giúp chọn dữ liệu có giá trị  
B. Bảo đảm không cần điều chỉnh câu hỏi  
C. Chứng minh mọi mối quan hệ quan sát được là nhân quả  
D. Thay thế việc kiểm tra chất lượng dữ liệu  

**Đáp án:** A. **Giải thích:** Chiến lược duy trì sự tập trung, xác định mục tiêu, dữ liệu và cách làm. B, C và D đều gán cho kế hoạch khả năng mà nó không có.

### Câu 4
Một nhóm nhận thấy mùa mưa và doanh số bán ô có mối liên hệ. Kết luận nào hợp lý nhất?

A. Mùa mưa chắc chắn là nguyên nhân duy nhất làm doanh số tăng  
B. Doanh số bán ô làm mùa mưa xuất hiện  
C. Có tương quan đáng để khảo sát thêm, nhưng chưa chứng minh quan hệ nhân quả  
D. Không thể có bất kỳ mối liên hệ nào giữa hai yếu tố  

**Đáp án:** C. **Giải thích:** Tương quan cho biết có mối quan hệ giữa các yếu tố nhưng không tự chứng minh nguyên nhân. A và B khẳng định nhân quả thiếu căn cứ; D phủ nhận quá mức điều quan sát được.

### Câu 5
Những lựa chọn nào thể hiện đúng năm khía cạnh chính? (chọn nhiều)

A. Dùng bản đồ để diễn đạt thông tin  
B. Lập kế hoạch để đạt mục tiêu  
C. Tập trung vào vấn đề cần giải quyết  
D. Coi hai yếu tố cùng thay đổi là bằng chứng chắc chắn về nguyên nhân  

**Đáp án:** A, B, C. **Giải thích:** A là trực quan hóa, B là chiến lược và C là định hướng vấn đề. D nhầm tương quan với quan hệ nhân quả.

### Câu 6
Đúng hay sai: Tương quan giữa hai yếu tố tự nó chứng minh một yếu tố gây ra yếu tố còn lại.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan chỉ mô tả mối quan hệ giữa các yếu tố; để kết luận nhân quả cần thêm bằng chứng và xem xét các giải thích khác.

### Câu 7
Một nhóm chỉ xem chỉ số tổng thể và không kiểm tra từng mặt hàng. Nhóm có thể bỏ lỡ điều gì?

A. Nhu cầu phải có chiến lược  
B. Khả năng dùng dữ liệu  
C. Vai trò của tư duy sáng tạo  
D. Khác biệt hoặc ngoại lệ trong chi tiết  

**Đáp án:** D. **Giải thích:** Chỉ nhìn tổng thể có thể che khuất khác biệt giữa từng mặt hàng hoặc các trường hợp ngoại lệ. A, B và C không phải điều cụ thể bị bỏ lỡ do thiếu kiểm tra chi tiết.

### Câu 8
Nêu ngắn gọn cách tư duy sáng tạo và tư duy phản biện bổ trợ cho tư duy phân tích.

**Đáp án:** Tư duy sáng tạo gợi ra ý tưởng hoặc câu trả lời mới. Tư duy phản biện giúp đánh giá các quan điểm và đặt câu hỏi đúng; tư duy phân tích dùng quy trình có tổ chức và dữ liệu để xem xét lời giải.

## 12. Tóm tắt kiến thức
- Tư duy phân tích xác định vấn đề và giải quyết bằng dữ liệu theo trình tự có tổ chức.
- Tư duy sáng tạo, phản biện và trừu tượng có thể bổ trợ quá trình phân tích.
- Năm khía cạnh chính gồm trực quan hóa, chiến lược, định hướng vấn đề, tương quan, và tư duy tổng thể kết hợp chú ý chi tiết.
- Chiến lược giúp giữ mục tiêu rõ và chọn dữ liệu có giá trị; định hướng vấn đề giúp dự án không đi chệch trọng tâm.
- Tương quan không đồng nghĩa với nhân quả; biểu đồ cần được đọc cùng kiểm tra dữ liệu và bối cảnh.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 1: Foundations: Data, Data, Everywhere (ghi chú tiếng Việt).
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Nguyên nhân gốc rễ, Five Whys và phân tích khoảng trống](./11-nguyen-nhan-goc-re-five-whys-va-phan-tich-khoang-trong.md) để học cách đi sâu từ biểu hiện của vấn đề tới nguyên nhân và khoảng cách cần giải quyết.
