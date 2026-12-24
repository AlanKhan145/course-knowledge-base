---
id: "ursa--17"
title: "Thiết kế đánh giá có thể tái lập"
description: "Thiết kế giao thức độc lập để so sánh hệ tác tử nghiên cứu qua chất lượng, chi phí và độ trễ với biến thiên được kiểm soát."
order: 5
duration: 30
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "evaluation", "reproducibility"]
objectives:
  - "Giải thích các thành phần của một giao thức đánh giá hệ tác tử có thể tái lập."
  - "So sánh baseline với hệ đa tác tử trên cùng tập nhiệm vụ và điều kiện."
  - "Liệt kê cấu hình, lần chạy và chi phí cần ghi để diễn giải kết quả."
  - "Vận dụng quy trình đánh giá để lập kế hoạch so sánh một workflow nghiên cứu."
prerequisites:
  - "An toàn và quản trị khi triển khai"
assessment: true
---

# Thiết kế đánh giá có thể tái lập

> [!SUMMARY] Tóm tắt nhanh
> Bài này hướng dẫn biến một lần trình diễn hệ tác tử thành một giao thức đánh giá độc lập, có thể chạy lại và kiểm tra. Ta cần đo chất lượng cùng chi phí, độ trễ, ghi cấu hình và báo cáo giới hạn để người khác hiểu kết quả đến từ đâu.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một workflow có thể tạo ra kết quả ấn tượng trong một lần chạy nhưng điều đó chưa đủ để kết luận nó tốt hơn cách làm khác. LLM có thể thay đổi câu trả lời giữa các lần chạy, còn công cụ, dữ liệu và cấu hình cũng ảnh hưởng đến đầu ra. Vì vậy, đánh giá cần một kế hoạch nêu rõ nhiệm vụ, đối chứng, phép đo và điều kiện chạy trước khi xem kết quả. Bài này nối các ví dụ tối ưu và mô hình thay thế với kỹ năng thiết kế bằng chứng có thể kiểm tra độc lập.

## 2. Mục tiêu học tập

- [ ] Giải thích các thành phần của một giao thức đánh giá hệ tác tử có thể tái lập.
- [ ] So sánh baseline với hệ đa tác tử trên cùng tập nhiệm vụ và điều kiện.
- [ ] Liệt kê cấu hình, lần chạy và chi phí cần ghi để diễn giải kết quả.
- [ ] Vận dụng quy trình đánh giá để lập kế hoạch so sánh một workflow nghiên cứu.

## 3. Kiến thức cần chuẩn bị

Bài trước là [An toàn và quản trị khi triển khai](./04-an-toan-va-quan-tri-khi-trien-khai.md). Hãy nhớ rằng nhật ký hành động cần đủ để truy ra tác tử đã làm gì, dùng công cụ nào và dữ liệu nào đã tác động đến kết quả.

Hai khái niệm cần nhớ: **baseline** (mốc đối chứng) là phương pháp so sánh được xác định rõ; **metric** (chỉ số đánh giá) là cách lượng hóa một khía cạnh kết quả. Một chỉ số không đại diện cho mọi mục tiêu: điểm dự đoán, độ bao phủ bất định và thời gian hoàn thành trả lời các câu hỏi khác nhau.

## 4. Thử đoán trước

1. Nếu một workflow đa tác tử đạt điểm cao trong một lần chạy, còn thiếu bằng chứng nào để so sánh công bằng?
2. Vì sao cần chạy lại cùng nhiệm vụ nhiều lần?
3. Nếu chất lượng tăng nhưng chi phí cũng tăng, cần báo cáo điều gì để người đọc đánh giá trade-off?

## 5. Kiến thức cốt lõi

### 5.1. Giao thức độc lập là gì?

**Evaluation protocol** (giao thức đánh giá) là bản mô tả có thể thực thi về cách chọn nhiệm vụ, cấu hình hệ thống, chạy thử, chấm kết quả và tổng hợp số đo. Giao thức độc lập nghĩa là người đánh giá có thể áp dụng nó mà không phải dựa vào lời giải thích ngầm của nhóm xây dựng hệ thống. Nó không đảm bảo mọi môi trường đều cho kết quả giống hệt; nó giúp khác biệt có thể truy nguyên.

Cần chốt trước các câu hỏi: hệ thống được so sánh trên nhiệm vụ nào, với baseline nào, dùng tiêu chí thành công nào, có bao nhiêu lần chạy, ghi nhận tài nguyên nào, và cách xử lý lỗi ra sao. Nếu chọn metric sau khi xem kết quả, người đánh giá có thể vô tình ưu tiên thước đo có lợi.

### 5.2. Tập nhiệm vụ và baseline

**Task set** (tập nhiệm vụ) nên đại diện cho phạm vi tuyên bố. Nếu tuyên bố workflow giúp nghiên cứu khoa học, chỉ thử một câu hỏi dễ sẽ không đủ. Có thể gồm nhiệm vụ tìm tài liệu, phân tích dữ liệu, tạo mã, chạy mô phỏng và tổng hợp kết quả. Mỗi nhiệm vụ cần đầu vào, điều kiện hoàn thành và tiêu chí chấm rõ.

Baseline phải giải quyết đúng cùng nhiệm vụ và nhận cùng dữ liệu đầu vào. Tùy câu hỏi, baseline có thể là một LLM đơn, một tác tử thực thi không có lập kế hoạch, hoặc quy trình tối ưu chuẩn. Đối chứng không phải vật trang trí: nó cho biết lợi ích có đến từ phối hợp nhiều tác tử hay chỉ từ mô hình mạnh hơn, công cụ khác hoặc ngân sách lớn hơn.

### 5.3. Lặp lại và đo nhiều chiều

**Repeated trials** (các lần chạy lặp) giúp quan sát độ biến thiên do lấy mẫu của mô hình, trạng thái công cụ hoặc thứ tự xử lý. Báo cáo một lần chạy có thể che khuất lần thất bại hoặc làm nổi bật may mắn. Số lần chạy và cách chọn nhiệm vụ nên được quy định trước; khi nguồn lực hạn chế, ghi rõ giới hạn thay vì ngụ ý đã bao quát.

Đo ít nhất chất lượng, chi phí và độ trễ. Chất lượng có thể gồm tỷ lệ hoàn thành, tính đúng của kết quả hoặc độ bao phủ của khoảng bất định, tùy nhiệm vụ. Chi phí có thể gồm lượt gọi mô hình, token, thời gian máy hoặc chi phí công cụ. Độ trễ là thời gian từ lúc bắt đầu đến lúc có kết quả, cần định nghĩa rõ có tính thời gian chờ công cụ hay không. Các chiều này có thể xung đột: hệ thống chính xác hơn nhưng chậm hoặc tốn kém hơn.

| Thành phần | Câu hỏi cần trả lời | Ví dụ cách ghi |
|---|---|---|
| Chất lượng | Kết quả có đạt tiêu chí không? | Điểm trên tập kiểm tra, đánh giá đạt/không đạt |
| Chi phí | Cần bao nhiêu tài nguyên? | Lượt gọi, token hoặc mức dùng công cụ |
| Độ trễ | Mất bao lâu để hoàn tất? | Thời gian đầu-cuối theo định nghĩa giao thức |
| Độ biến thiên | Kết quả ổn định đến đâu? | Phân bố qua các lần chạy |

### 5.4. Ghi cấu hình để tái lập

**Configuration record** (bản ghi cấu hình) cần nhận diện mô hình và phiên bản, tham số sinh, prompt hoặc phiên bản prompt, công cụ và phiên bản thư viện, dữ liệu cùng cách chia tập, giới hạn tài nguyên, môi trường chạy và ngày thực hiện. Với hệ đa tác tử, còn cần lưu vai trò tác tử, quy tắc chuyển giao, số bước tối đa và cách xử lý khi tác tử lỗi.

Sơ đồ dưới đây thể hiện luồng đánh giá. Các kết quả phải đi cùng cấu hình và nhật ký để người khác có thể lần theo.

```mermaid
flowchart LR
A["Tập nhiệm vụ"] --> B["Baseline và hệ cần đánh giá"]
B --> C["Chạy lặp có cấu hình"]
C --> D["Chấm chất lượng"]
C --> E["Đo chi phí và độ trễ"]
D --> F["Tổng hợp và giới hạn"]
E --> F
```

## 6. Giải thích chi tiết

### Kiểm soát biến thiên

**Variance control** (kiểm soát biến thiên) không có nghĩa ép mọi lần chạy ra cùng câu trả lời. Thay vào đó, ta cố định các điều kiện không phải đối tượng nghiên cứu: dữ liệu, prompt, ngân sách, công cụ, cách chấm và phiên bản phần mềm. Nếu muốn nghiên cứu ảnh hưởng của một yếu tố như số tác tử, chỉ thay đổi yếu tố đó giữa các nhóm và giữ phần còn lại tương đương.

Một thiết kế so sánh tốt dùng cùng tập nhiệm vụ cho baseline và hệ mới. Nếu có nhiều mức cấu hình, ghi rõ mỗi mức được chạy bao nhiêu lần. Với kết quả ngẫu nhiên, báo cáo phân bố hoặc khoảng tin cậy thích hợp, không chỉ chọn kết quả tốt nhất. Cách tổng hợp phải phù hợp với metric và kích thước mẫu; không dùng ngôn ngữ chắc chắn hơn mức bằng chứng.

> [!TIP] Mẹo
> Hãy viết trước một bảng “cố định / thay đổi”. Ví dụ, khi so sánh có và không có Planning Agent, cố định mô hình nền, dữ liệu, công cụ và ngân sách; yếu tố thay đổi là sự hiện diện của bước lập kế hoạch.

### Phân biệt tái lập và lặp lại

**Reproducibility** (khả năng tái lập) thường nói đến việc người khác có thể dùng mô tả, dữ liệu và mã để tái tạo quy trình hoặc kết quả tương đương. **Repeatability** (khả năng lặp lại) nhấn mạnh cùng thiết lập được chạy lại trong điều kiện tương tự. Với LLM và dịch vụ bên ngoài, đầu ra từng ký tự có thể không giống nhau dù quy trình được mô tả đầy đủ. Vì vậy, mục tiêu thực tế thường là tái tạo phương pháp và đặc tính kết quả trong sai khác đã nêu.

Đánh giá độc lập cũng cần tách người xây dựng workflow khỏi người chấm khi có thể. Người chấm nên dùng tiêu chí định trước, và nếu đánh giá định tính thì mô tả quy tắc chấm cùng cách xử lý bất đồng. Nhật ký độc lập với nội dung tự báo cáo của LLM đặc biệt hữu ích: ghi thời điểm, lời gọi công cụ, đầu vào/đầu ra và mã trạng thái ở lớp điều phối.

> [!WARNING] Cảnh báo
> Một workflow dài có thể tạo ra nhiều đầu ra thuyết phục nhưng chứa lỗi sớm. Nếu chỉ chấm bản tổng kết cuối, lỗi trung gian có thể bị che khuất. Lưu lại bước thực hiện và kiểm tra các điểm quan trọng giúp xác định nguồn sai lệch.

### Báo cáo giới hạn

Báo cáo cần nêu phạm vi nhiệm vụ, số lần chạy, dữ liệu được dùng, điều kiện chưa kiểm soát, lỗi hoặc lần chạy bị loại, và khả năng khái quát sang lĩnh vực khác. Một hệ thống làm tốt trên mô phỏng cụ thể chưa chắc hoạt động tương tự với thiết bị, dữ liệu hoặc miền khoa học khác. Kết quả so sánh cũng phụ thuộc lựa chọn baseline và ngân sách.

Trong ví dụ tối ưu ICF của URSA, hệ thống được so với Bayesian optimization (BO) trong các thiết lập khác nhau; số lần đánh giá và cách khởi tạo ảnh hưởng đến tốc độ đạt thiết kế tốt. Ý nghĩa phương pháp luận là cần ghi rõ ngân sách đánh giá và cách khởi tạo của từng đối chứng. Không nên diễn giải “ít lần hơn” thành “tốt hơn trong mọi bài toán” nếu chỉ khảo sát một miền thiết kế.

## 7. Ví dụ minh họa

Giả sử một nhóm muốn biết workflow gồm Planning Agent và Execution Agent có giúp xây dựng mô hình thay thế tốt hơn một LLM đơn hay không. Nhóm có dữ liệu mô phỏng gồm các tham số hình học và log neutron yield; mục tiêu là dự đoán đầu ra trên dữ liệu chưa dùng để huấn luyện.

1. **Xác định phạm vi.** Chọn các nhiệm vụ dự đoán từ cùng bộ dữ liệu, cố định cách chia train/test. Điều này ngăn một hệ thống được đánh giá trên trường hợp dễ hơn.
2. **Chọn baseline.** Dùng quy trình LLM đơn với cùng quyền truy cập dữ liệu và thư viện. Nếu baseline không được phép dùng công cụ mà hệ đa tác tử được dùng, kết luận chỉ phản ánh khác biệt quyền truy cập, không riêng phối hợp.
3. **Chốt phép đo.** Dùng R-squared trên tập test để đo khả năng dự đoán và coverage để xem khoảng bất định có bao phủ quan sát thực tế như kỳ vọng không. Ghi thêm chi phí gọi mô hình và thời gian đầu-cuối.
4. **Chạy lặp.** Chạy cả hai hệ trên cùng các nhiệm vụ qua nhiều lần, dùng cùng quy tắc dừng. Không chỉ giữ lần tốt nhất; ghi cả thất bại và trường hợp không tạo được mô hình.
5. **Lưu cấu hình.** Ghi tên/phiên bản mô hình, prompt, thư viện, seed nếu có, cách chia dữ liệu, cấu hình công cụ và ngân sách. Lưu đầu ra cùng nhật ký để kiểm tra từng bước.
6. **Diễn giải.** Nếu hệ đa tác tử có R-squared cao hơn nhưng coverage kém hơn hoặc chi phí lớn hơn, không thể gọi nó “tốt hơn” mà không nói rõ ưu tiên. Kết luận nên giới hạn vào dữ liệu và thiết lập đã thử.

## 8. Thực hành

Thiết kế một giao thức để so sánh workflow URSA tìm thiết kế ICF với BO. Hãy viết câu trả lời ngắn cho từng mục:

- [ ] Nêu tập nhiệm vụ và điều kiện để một thiết kế được xem là thành công.
- [ ] Chọn baseline và chỉ ra yếu tố phải giữ tương đương.
- [ ] Chọn chỉ số chất lượng, chi phí và độ trễ.
- [ ] Liệt kê cấu hình và nhật ký cần lưu.
- [ ] Nêu cách lặp và ít nhất hai giới hạn cần báo cáo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một giao thức hợp lý dùng cùng miền tham số, cùng mô phỏng Helios và cùng tiêu chí đầu ra cho URSA và BO. Ghi rõ số lượt đánh giá mô phỏng cho mỗi phương pháp, cách tạo điểm khởi đầu và quy tắc dừng; nếu ngân sách khác nhau, cần báo cáo riêng và không so sánh như điều kiện ngang nhau. Chất lượng có thể đo yield tốt nhất và tiến triển theo số lượt đánh giá; chi phí gồm lượt gọi LLM và mô phỏng; độ trễ là thời gian đầu-cuối. Lặp các cấu hình, lưu mô hình, prompt, phiên bản Helios, tham số, seed nếu khả dụng, nhật ký từng lượt và lỗi. Giới hạn gồm tính đặc thù của mô hình vật lý, miền tìm kiếm, ngân sách và độ nhạy với cấu hình LLM.

</details>

## 9. Những lỗi thường gặp

- **Nhầm một lần chạy với bằng chứng ổn định** — kết quả đơn lẻ không cho thấy độ biến thiên; hãy chạy lặp và báo cáo cách tổng hợp.
- **Nhầm baseline với đối thủ yếu** — baseline cần phù hợp mục tiêu và có quyền truy cập tương đương; nếu không, phép so sánh thiên lệch.
- **Nhầm chất lượng với hiệu quả** — điểm đầu ra không nói lên chi phí hay độ trễ; báo cáo từng chiều.
- **Nhầm tái lập với đầu ra giống hệt** — dịch vụ LLM có thể biến thiên; cần lưu cấu hình và định nghĩa mức tương đương mong đợi.

## 10. Giải thích bằng lời của bạn

1. Một giao thức độc lập cần mô tả những quyết định nào trước khi chạy?
2. Vì sao baseline phải dùng cùng nhiệm vụ và điều kiện tương đương?
3. Hãy giải thích vì sao chất lượng, chi phí và độ trễ cần được xem cùng nhau.
4. Một giới hạn quan trọng trong đánh giá workflow nghiên cứu mà bạn muốn báo cáo là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của giao thức đánh giá độc lập là gì?

A. Cho phép người khác hiểu và thực hiện lại quy trình đánh giá với điều kiện được mô tả.  
B. Đảm bảo mọi lần gọi LLM tạo ra cùng một chuỗi ký tự.  
C. Loại bỏ nhu cầu ghi phiên bản công cụ khi đã lưu prompt.  
D. Chọn metric sau khi biết hệ thống nào đạt kết quả tốt hơn.  

**Đáp án:** A. **Giải thích:** Giao thức mô tả nhiệm vụ, điều kiện, phép đo và cách tổng hợp để người khác kiểm tra hoặc chạy lại.

### Câu 2

Khi so sánh một hệ đa tác tử với baseline, điều gì giúp phép so sánh công bằng hơn?

A. Cho hệ mới ngân sách lớn hơn nhưng chỉ báo cáo điểm chất lượng.  
B. Dùng cùng nhiệm vụ, dữ liệu và điều kiện truy cập công cụ tương đương.  
C. Chọn các nhiệm vụ khác nhau để mỗi hệ làm phần mình mạnh nhất.  
D. Chỉ giữ lần chạy tốt nhất của từng hệ để giảm nhiễu.  

**Đáp án:** B. **Giải thích:** Cùng nhiệm vụ và điều kiện tương đương giúp quy kết khác biệt hợp lý hơn cho phương pháp đang so sánh.

### Câu 3

Một nhóm muốn biết độ biến thiên của hệ LLM qua các lần chạy. Cách nào phù hợp nhất?

A. Chỉ chạy lại khi kết quả đầu tiên thấp hơn mong đợi.  
B. Gộp mọi đầu ra thành một câu trả lời duy nhất rồi chấm.  
C. Quy định trước các lần chạy và báo cáo phân bố kết quả.  
D. Thay dữ liệu và prompt ở mỗi lần để tăng đa dạng.  

**Đáp án:** C. **Giải thích:** Lặp theo kế hoạch và báo cáo phân bố giúp thể hiện biến thiên thay vì chọn lọc kết quả.

### Câu 4

Cần ghi những thông tin nào để người khác hiểu điều kiện chạy hệ tác tử? (chọn nhiều)

A. Phiên bản mô hình, prompt và tham số sinh.  
B. Chỉ câu trả lời cuối cùng vì các bước trung gian không ảnh hưởng.  
C. Công cụ, phiên bản thư viện, dữ liệu và cách chia tập.  
D. Vai trò tác tử, giới hạn bước và cách xử lý lỗi.  

**Đáp án:** A, C, D. **Giải thích:** Cả cấu hình mô hình, dữ liệu/công cụ và thiết kế workflow đều ảnh hưởng kết quả; chỉ lưu câu trả lời cuối không đủ truy nguyên.

### Câu 5

Đúng hay sai: nếu workflow đa tác tử có chất lượng cao hơn trong một lần chạy thì đã đủ chứng minh nó tốt hơn baseline.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một lần chạy không cho biết biến thiên, độ ổn định, chi phí hoặc tính công bằng của điều kiện so sánh.

### Câu 6

Vì sao nên đo đồng thời chất lượng, chi phí và độ trễ của một workflow nghiên cứu?

**Đáp án:** Các chỉ số này phản ánh những khía cạnh khác nhau. Một workflow có thể cải thiện chất lượng nhưng cần nhiều tài nguyên hoặc thời gian hơn, nên báo cáo cả ba giúp người đọc đánh giá trade-off trong phạm vi thử nghiệm.

### Câu 7

Giả sử một hệ tác tử tìm được thiết kế tốt hơn BO trong một miền mô phỏng, nhưng được cấp nhiều lượt mô phỏng hơn. Nêu hai điều cần làm trước khi kết luận hệ tác tử hiệu quả hơn.

**Đáp án:** Cần chạy so sánh với ngân sách đánh giá tương đương hoặc báo cáo kết quả theo từng mức ngân sách. Đồng thời phải ghi cách khởi tạo, cấu hình, số lần lặp và giới hạn về miền mô phỏng để người đọc diễn giải đúng.

## 12. Tóm tắt kiến thức

- Giao thức đánh giá độc lập quy định nhiệm vụ, baseline, điều kiện chạy, phép đo và cách tổng hợp trước khi kết luận.
- Tập nhiệm vụ cần phù hợp với phạm vi tuyên bố; baseline phải dùng điều kiện tương đương.
- Chạy lặp giúp bộc lộ biến thiên; báo cáo chất lượng cùng chi phí và độ trễ.
- Lưu cấu hình mô hình, công cụ, dữ liệu, workflow và nhật ký để truy nguyên.
- Nêu rõ giới hạn, thất bại và ngân sách để tránh khái quát vượt quá bằng chứng.

## 13. Tài liệu tham khảo

- Hệ tác tử nghiên cứu khoa học với URSA
- The Universal Research and Scientific Agent
- Surrogates: Gaussian Process Modeling, Design, and Optimization for the Applied Sciences
- Reproducible Research

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Minh họa, đánh giá và giới hạn](./06-on-tap-minh-hoa-danh-gia-va-gioi-han.md) để củng cố cách kết nối minh họa, đánh giá và giới hạn khi đọc kết quả URSA.
