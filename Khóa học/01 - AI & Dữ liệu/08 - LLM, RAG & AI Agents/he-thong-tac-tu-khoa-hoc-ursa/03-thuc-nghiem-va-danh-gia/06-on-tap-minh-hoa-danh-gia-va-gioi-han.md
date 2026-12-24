---
id: "ursa--18"
title: "Ôn tập: Minh họa, đánh giá và giới hạn"
description: "Hệ thống hóa các thí nghiệm URSA, phân biệt cách đánh giá và vận dụng nguyên tắc tái lập, an toàn vào thiết kế quy trình nghiên cứu."
order: 6
duration: 30
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "scientific-workflow", "evaluation"]
objectives:
  - "Giải thích được vai trò của lập kế hoạch, thực thi và phân rã nhiệm vụ trong các ví dụ URSA."
  - "So sánh được tối ưu hàm, mô hình thay thế và tối ưu thiết kế có mô phỏng."
  - "Phân biệt được năng lực dự đoán, độ phù hợp và độ tin cậy của bất định."
  - "Vận dụng được nguyên tắc tái lập, ghi vết và giám sát con người khi đánh giá hệ tác tử."
prerequisites:
  - "Thiết kế đánh giá có thể tái lập"
assessment: true
---

# Ôn tập: Minh họa, đánh giá và giới hạn

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các minh họa tối ưu hóa với cách đánh giá, tái lập và kiểm soát rủi ro. Mục tiêu là biết kết quả nào được hỗ trợ bởi phép đo, kết quả nào còn phụ thuộc giả định, và cần lưu gì để con người kiểm tra lại.

## 1. Tổng quan

Module này đi từ các thí nghiệm tối ưu hàm và mô hình thay thế đến bài toán thiết kế có mô phỏng vật lý, rồi xét giới hạn, an toàn và đánh giá có thể tái lập. Các ví dụ cho thấy URSA có thể dùng linh hoạt: một tác tử thực thi giải việc nhỏ, hoặc tác tử lập kế hoạch phân rã bài toán thành các bước và bước con để phối hợp với tác tử thực thi.

Ôn tập không chỉ nhớ tên công cụ. Khi một hệ thống báo “đã tìm được thiết kế tốt”, cần hỏi nó đã thử những điểm nào, mục tiêu được tính ra sao, mô hình bất định được kiểm tra thế nào, và có thể tái tạo kết quả bằng mã cùng dữ liệu đã lưu không. Tác tử có thể tăng tốc công việc, nhưng kết quả khoa học vẫn cần kiểm chứng.

## 2. Mục tiêu học tập

- [ ] Giải thích cách URSA xử lý một hàm tối ưu đa cực trị và vẽ tiến trình hội tụ.
- [ ] Mô tả quy trình xây dựng, so sánh hai mô hình thay thế trên tập huấn luyện và kiểm tra.
- [ ] Phân tích khác biệt giữa tìm kiếm có thông tin từ tài liệu và tối ưu Bayes dựa trên dữ liệu.
- [ ] Nêu giới hạn của quy trình dài, yêu cầu ghi vết độc lập và các hướng nghiên cứu tiếp theo.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế](./01-thuc-nghiem-toi-uu-ham-va-xay-dung-mo-hinh-thay-the.md), [Tối ưu thiết kế có mô phỏng vật lý và phối hợp tác tử](./02-toi-uu-thiet-ke-co-mo-phong-vat-ly-va-phoi-hop-tac.md), [Thảo luận, giới hạn, tác động và kết luận của URSA](./03-thao-luan-gioi-han-tac-dong-va-ket-luan-cua-ursa.md), [An toàn và quản trị khi triển khai](./04-an-toan-va-quan-tri-khi-trien-khai.md), và bài trước [Thiết kế đánh giá có thể tái lập](./05-thiet-ke-danh-gia-co-the-tai-lap.md). Module nền tảng về hệ đa tác tử cung cấp khái niệm tác tử, phối hợp và đánh giá; ở đây ta dùng chúng để đọc các kết quả thực nghiệm.

## 4. Bản đồ kiến thức của module

```mermaid
flowchart LR
A["Nhiệm vụ khoa học"] --> B["Lập kế hoạch và phân rã"]
B --> C["Tác tử thực thi và công cụ"]
C --> D["Mô hình hoặc mô phỏng"]
D --> E["Đánh giá dự đoán và bất định"]
E --> F["Ghi vết và tái lập"]
F --> G["Giám sát và quản trị"]
```

Một tác vụ ít bước như tối ưu hàm có thể giao trực tiếp cho tác tử thực thi. Bài toán mô hình hóa dữ liệu cần lập kế hoạch, xử lý dữ liệu, huấn luyện và đánh giá theo từng giai đoạn. Với thiết kế ICF, tác tử đề xuất hình học, gọi mô phỏng Helios rồi dùng kết quả để chọn lượt tiếp theo. Dù workflow khác nhau, phép đo, nhật ký thao tác và kiểm chứng con người vẫn là phần cần thiết.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **multi-modal test function** (hàm kiểm thử đa cực trị) | Hàm có nhiều vùng cực trị cục bộ, thích hợp để minh họa việc tìm cực trị toàn cục. | Hàm six-hump camel có nhiều vùng hấp dẫn đối với thuật toán tìm kiếm. |
| **Bayesian optimization** (tối ưu Bayes) | Phương pháp tối ưu tuần tự dùng mô hình xác suất và tiêu chí chọn điểm để cân bằng khai thác vùng tốt với khảo sát vùng chưa rõ. | Dùng các lần đánh giá trước để chọn điểm tiếp theo cần thử. |
| **surrogate model** (mô hình thay thế) | Mô hình rẻ hơn mô phỏng hoặc phép đo gốc, dùng để dự đoán đầu ra và thường cả độ bất định. | Gaussian process xấp xỉ đầu ra Helios theo tham số hình học. |
| **Gaussian process** (quá trình Gaussian) | Mô hình xác suất trên hàm, tạo dự đoán cùng phân bố bất định dựa trên dữ liệu huấn luyện và giả định mô hình. | So sánh dự đoán logYield với giá trị trong tập kiểm tra. |
| **Bayesian neural network** (mạng nơ-ron Bayes) | Mạng nơ-ron biểu diễn bất định bằng phân bố trên tham số hoặc dự đoán thay vì chỉ một bộ trọng số cố định. | Huấn luyện trên cùng dữ liệu để so sánh với Gaussian process. |
| **exploratory data analysis, EDA** (phân tích dữ liệu khám phá) | Khảo sát trực quan và thống kê dữ liệu để hiểu phân phối, quan hệ và vấn đề chất lượng trước khi mô hình hóa. | Vẽ dữ liệu huấn luyện trước khi khớp mô hình. |
| **R-squared** (hệ số xác định) | Thước đo mức độ biến thiên của mục tiêu được mô hình giải thích trên tập đánh giá; phải đọc cùng cách chia dữ liệu và bối cảnh. | Tính trên tập kiểm tra để so năng lực dự đoán của hai mô hình. |
| **coverage** (độ bao phủ) | Tỷ lệ giá trị thật nằm trong khoảng dự đoán ở mức danh định; cần xét cùng độ rộng khoảng và cách hiệu chuẩn. | Kiểm tra các khoảng bất định có bao trùm logYield thật không. |
| **uncertainty quantification** (định lượng bất định) | Ước lượng và đánh giá mức không chắc chắn của dự đoán, không chỉ dự đoán điểm. | Đối chiếu coverage của Gaussian process và mạng nơ-ron Bayes. |
| **data preprocessing** (tiền xử lý dữ liệu) | Các bước kiểm tra, làm sạch, chuẩn hóa hoặc chuyển đổi dữ liệu trước khi huấn luyện. | Nhận diện đúng cột mục tiêu logYield dù mô tả ban đầu ghi gần giống. |
| **decomposition** (phân rã nhiệm vụ) | Chia vấn đề phức tạp thành các phần nhỏ, có thứ tự và đầu ra kiểm tra được. | Tách workflow thành chuẩn bị môi trường, tiền xử lý, huấn luyện, đánh giá và tổng kết. |
| **reproducibility** (khả năng tái lập) | Khả năng để người khác chạy lại quy trình với dữ liệu, mã, cấu hình và môi trường được ghi rõ, rồi đối chiếu kết quả. | Lưu script sinh ra trong workspace cùng thông tin lần chạy. |
| **hallucination** (nội dung bịa hoặc sai do mô hình tạo) | Đầu ra nghe có vẻ hợp lý nhưng không được dữ liệu hay bằng chứng hỗ trợ. | Một kết luận sai ở bước đầu có thể làm sai các bước sau. |
| **dual-use** (lưỡng dụng) | Khả năng một năng lực có thể phục vụ mục đích có lợi hoặc bị dùng cho mục đích gây hại. | Tự động hóa thiết kế khoa học cần giám sát và rào chắn. |
| **formal methods** (phương pháp hình thức) | Kỹ thuật dùng đặc tả và lập luận toán học để kiểm tra thuộc tính của hệ thống hoặc chương trình. | Có thể kết hợp kiểm chứng hình thức với tác tử để tăng độ tin cậy. |

## 6. Ví dụ minh họa

**Câu 5** khó vì R-squared và coverage trả lời hai câu hỏi khác nhau. Nếu mô hình dự đoán điểm gần giá trị thật, R-squared có thể phản ánh năng lực dự đoán; nhưng điều đó chưa chứng minh khoảng bất định đáng tin. Coverage kiểm tra tần suất giá trị thật nằm trong khoảng dự đoán, song khoảng quá rộng có thể bao phủ tốt mà ít hữu ích. Vì vậy phải báo cáo cả hai, xem trực quan và nêu rõ tập kiểm tra.

**Câu 8** yêu cầu phân biệt cách tìm kiếm. Trong thí nghiệm ICF, URSA dùng thông tin từ tài liệu và hiểu biết được mã hóa trong LLM để đề xuất thiết kế, sau đó gọi Helios đánh giá. Tối ưu Bayes là đối chứng dựa trên các lần đánh giá và mô hình dữ liệu. Không nên suy ra mọi bài toán sẽ có cùng ưu thế: kết quả được mô tả thuộc cấu hình và bài toán cụ thể.

**Câu 10** kiểm tra tư duy về tính tái lập. Một biểu đồ hội tụ đẹp chưa đủ nếu không biết mã nào chạy, dữ liệu nào được dùng, cấu hình nào áp dụng và điểm nào do mô phỏng trả về. Ghi nhật ký độc lập với lời tự thuật của LLM giúp người đánh giá phân biệt hành động thật với phần giải thích được tạo ra.

## 7. Những lỗi thường gặp

- **Phân rã nhiệm vụ** không đồng nghĩa cứ tạo thêm nhiều tác tử là tốt hơn. Phân rã hữu ích khi mỗi bước có đầu vào, đầu ra và tiêu chí kiểm tra rõ.
- **Mô hình thay thế** không phải mô phỏng gốc. Nó xấp xỉ đầu ra để giảm chi phí, nên cần đánh giá sai số và bất định trên dữ liệu phù hợp.
- **R-squared** không thay thế **coverage**. Một thước đo nhắm vào độ phù hợp dự đoán, thước kia vào mức bao phủ của khoảng bất định.
- **Hội tụ** không tự chứng minh tìm được cực trị toàn cục. Cần mô tả miền tìm kiếm, ngân sách đánh giá và điều kiện dừng.
- **Kết quả tốt trong một lần chạy** không chứng minh độ tin cậy tổng quát. Mô hình nền, prompt, dữ liệu, thư viện và phần cứng có thể ảnh hưởng.
- **Lời tổng kết của tác tử** không thay nhật ký thực thi độc lập. Hallucination trong chuỗi dài có thể khó phát hiện và lan xuống các kết quả sau.
- **Thông tin từ tài liệu** có thể định hướng tìm kiếm, nhưng không thay phép mô phỏng hoặc kiểm tra vật lý.
- **Khả năng khoa học mạnh** cũng có mặt lưỡng dụng; triển khai cần giám sát, guardrail và quản trị phù hợp.

## 8. Câu hỏi ôn tập

### Câu 1

Trong minh họa six-hump camel, tác tử thực thi được yêu cầu làm gì sau khi đánh giá hàm tại 10 vị trí?

A. Xây dựng mô hình thay thế bằng tối ưu Bayes và chọn điểm tuần tự đến khi tối ưu.  
B. Chỉ vẽ bề mặt hàm từ một lưới cố định rồi dừng.  
C. Thay hàm bằng một mạng nơ-ron Bayes và đánh giá coverage.  
D. Chạy mô phỏng Helios trên từng điểm hình học.  

**Đáp án:** A. **Giải thích:** Quy trình dùng tối ưu Bayes để xây mô hình thay thế và chọn điểm tuần tự; các lựa chọn khác thuộc tác vụ khác hoặc bỏ mất bước tối ưu.

### Câu 2

Trong ví dụ six-hump camel, thành phần nào được dùng để thực hiện tối ưu Bayes trong script Python do URSA viết?

A. numpyro  
B. gp_minimize thuộc scikit-optimize  
C. Helios  
D. LangGraph  

**Đáp án:** B. **Giải thích:** Script dùng gp_minimize từ scikit-optimize; numpyro xuất hiện trong ví dụ mạng nơ-ron Bayes, còn Helios là mô phỏng vật lý.

### Câu 3

Trong ví dụ mô hình thay thế, dữ liệu gồm 484 lần đánh giá của Helios. Mục tiêu cần dự đoán là gì?

A. Nhiệt độ của năm lớp vật liệu.  
B. Bán kính sao neutron từ ba bài báo.  
C. Log cơ số 10 của neutron yield từ năm tham số hình học.  
D. Số lần chạy cần để tối ưu Bayes hội tụ.  

**Đáp án:** C. **Giải thích:** Dữ liệu có 484 đánh giá Helios, đầu vào là năm tham số hình học và mục tiêu là log10 neutron yield.

### Câu 4

Workflow mô hình thay thế đã phân rã thành những giai đoạn nào? (chọn nhiều)

A. Thiết lập môi trường và xác nhận dữ liệu.  
B. Tiền xử lý dữ liệu và khớp Gaussian process.  
C. Khớp mạng nơ-ron Bayes, đánh giá năng lực dự đoán và bất định.  
D. Thay Helios bằng khảo sát ý kiến chuyên gia.  

**Đáp án:** A, B, C. **Giải thích:** Các giai đoạn gồm chuẩn bị dữ liệu, khớp hai mô hình, đánh giá dự đoán, coverage và tổng kết; khảo sát ý kiến không thuộc quy trình mô tả.

### Câu 5

Đúng hay sai: Nhận định sau đúng hay sai: R-squared trên tập kiểm tra và coverage của khoảng dự đoán đo cùng một thuộc tính nên chỉ cần báo cáo một trong hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** R-squared đánh giá mức độ phù hợp dự đoán theo biến thiên mục tiêu; coverage đánh giá việc giá trị thật nằm trong khoảng dự đoán. Chúng bổ sung chứ không thay thế nhau.

### Câu 6

Trong prompt xử lý dữ liệu, vì sao tên cột mục tiêu được mô tả mơ hồ là “something like logYield”?

A. Để kiểm tra độ bền của workflow trước sai khác định dạng tên cột.  
B. Để yêu cầu mô hình tự tạo dữ liệu còn thiếu.  
C. Vì dữ liệu không có cột mục tiêu.  
D. Để biến logYield thành biến đầu vào.  

**Đáp án:** A. **Giải thích:** Tên thật là logYield không có khoảng trắng; prompt cố ý không hoàn toàn chính xác để xem workflow có xử lý được vấn đề định dạng không.

### Câu 7

Trong thiết kế ICF, tác tử thực thi nhận nhiệm vụ chính nào sau khi có kế hoạch ban đầu?

A. Viết báo cáo thay cho mô phỏng.  
B. Chọn ngẫu nhiên thiết kế rồi không dùng kết quả.  
C. Chạy Helios trên thiết kế và tiếp tục đề xuất thiết kế có yield cao hơn.  
D. Chỉ tìm kiếm arXiv về sao neutron.  

**Đáp án:** C. **Giải thích:** Tác tử đánh giá thiết kế bằng Helios rồi lặp lại việc đề xuất thiết kế tốt hơn; tìm tài liệu là một năng lực khác.

### Câu 8

Trong so sánh được mô tả, điểm khác biệt cốt lõi nào giữa URSA và tối ưu Bayes truyền thống được nhấn mạnh?

A. URSA không cần đánh giá thiết kế bằng công cụ.  
B. URSA có thể dùng thông tin tài liệu và lập luận của LLM để định hướng đề xuất, còn tối ưu Bayes dùng mô hình học từ các lần đánh giá.  
C. Tối ưu Bayes chỉ dùng được cho dữ liệu văn bản.  
D. URSA luôn chứng minh nghiệm tối ưu toàn cục.  

**Đáp án:** B. **Giải thích:** Workflow URSA kết hợp hiểu biết và thông tin tài liệu với thực thi mô phỏng; mô tả không khẳng định nghiệm toàn cục hay ưu thế phổ quát.

### Câu 9

Đúng hay sai: Nhận định sau đúng hay sai: Hallucination trong workflow dài có thể khó phát hiện và làm mất giá trị của các kết quả downstream.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Sai lệch ở một bước có thể được các bước tiếp theo kế thừa, khiến kết quả cuối trông hợp lý nhưng không còn đáng tin.

### Câu 10

Giả sử một nhóm muốn tái lập kết quả do URSA tạo ra. Họ nên lưu gì để người khác xác định công việc thực sự đã chạy?

A. Chỉ lưu đoạn kết luận tự nhiên của LLM.  
B. Chỉ lưu ảnh biểu đồ cuối cùng.  
C. Mã, dữ liệu và cấu hình cần thiết cùng nhật ký hành động thực thi độc lập.  
D. Chỉ lưu tên mô hình LLM.  

**Đáp án:** C. **Giải thích:** Tái lập cần mã, dữ liệu, cấu hình và dấu vết thực thi để đối chiếu; lời kể hoặc hình ảnh đơn lẻ không đủ.

### Câu 11

Những hướng nghiên cứu tiếp theo nào được nêu cho khung workflow tác tử? (chọn nhiều)

A. Đánh giá mô hình LLM thay thế hoặc kết hợp, kể cả fine-tuning.  
B. Nghiên cứu mức phân rã nhiệm vụ phù hợp.  
C. Xây dựng workflow cộng tác song song để các tác tử đối chiếu kết quả.  
D. Bỏ việc kiểm chứng để tăng tốc mọi workflow.  

**Đáp án:** A, B, C. **Giải thích:** Các hướng nêu gồm thử mô hình khác/hybrid, khảo sát phân rã, cộng tác song song và phân tích nguồn gốc cải thiện; kiểm chứng vẫn là vấn đề cần giải quyết.

### Câu 12

Đúng hay sai: Nhận định sau đúng hay sai: Năng lực tác tử khoa học có thể đem lại lợi ích lớn nhưng cũng tạo rủi ro lưỡng dụng nếu thiếu giám sát và guardrail.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Tự động hóa nghiên cứu có thể hỗ trợ khám phá khoa học nhưng cũng có thể bị lạm dụng, vì vậy cần oversight và biện pháp bảo vệ.

### Câu 13

Nêu ngắn gọn vì sao nên ghi nhật ký hành động độc lập với phần giải thích do LLM tạo ra.

**Đáp án:** Nhật ký độc lập cho phép xác định lệnh, dữ liệu và công cụ nào thực sự được dùng. Nó giúp kiểm tra lại kết quả và phát hiện khi phần tự thuật của mô hình không khớp với thực thi.

### Câu 14

Kể tên hai cách có thể tăng độ tin cậy của kết quả tác tử được nêu trong các hướng tương lai.

**Đáp án:** Có thể fine-tune LLM, tích hợp mô hình AI không dựa trên LLM cho một số tác vụ, hoặc kết hợp phương pháp hình thức để kiểm chứng.

## 9. Tóm tắt kiến thức

- URSA áp dụng workflow linh hoạt từ tác vụ đơn giản đến bài toán nhiều bước.
- Six-hump camel minh họa tối ưu Bayes, chọn điểm tuần tự và theo dõi hội tụ bằng đồ thị.
- Trên dữ liệu Helios, Gaussian process và mạng nơ-ron Bayes được so sánh bằng dự đoán và định lượng bất định.
- Tối ưu thiết kế ICF kết hợp tác tử hình thành giả thuyết, tác tử thực thi và mô phỏng vật lý.
- R-squared và coverage cung cấp thông tin khác nhau; đánh giá cần nói rõ dữ liệu kiểm tra và cách đo.
- Workflow dài dễ khuếch đại hallucination; mã, dữ liệu và nhật ký độc lập hỗ trợ tái lập.
- Năng lực có tiềm năng tăng tốc khoa học nhưng lưỡng dụng, cần nghiên cứu và quản trị an toàn.

## 10. Bài học tiếp theo

Đây là bài cuối của khóa. Bước tiếp theo gợi ý là thiết kế một quy trình tác tử nhỏ có công cụ, tiêu chí đánh giá và bước duyệt của con người.
