---
id: "ursa--14"
title: "Tối ưu thiết kế có mô phỏng vật lý và phối hợp tác tử"
description: "Giải thích cách URSA phối hợp tác tử với mô phỏng Helios để tìm thiết kế ICF hiệu năng cao và so sánh với Bayesian optimization."
order: 2
duration: 30
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "physics-simulation", "optimization"]
objectives:
  - "Giải thích được vai trò của tác tử lập giả thuyết và tác tử thực thi trong tối ưu thiết kế ICF."
  - "Mô tả được vòng lặp đề xuất, mô phỏng, đánh giá và cập nhật thiết kế bằng Helios."
  - "So sánh được kết quả tìm kiếm của URSA với Bayesian optimization theo số lượt đánh giá được báo cáo."
  - "Nhận diện được giới hạn khi diễn giải hiệu năng và khả năng tái lập của một tìm kiếm có mô phỏng."
prerequisites:
  - "Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế"
assessment: true
---

# Tối ưu thiết kế có mô phỏng vật lý và phối hợp tác tử
> [!SUMMARY] Tóm tắt nhanh
> URSA dùng một tác tử để lập quy trình và một tác tử để đề xuất thiết kế, gọi mô phỏng vật lý rồi cải thiện qua phản hồi. Ví dụ ICF cho thấy cách phối hợp này có thể tìm vùng thiết kế tốt với ít lượt đánh giá, nhưng kết quả vẫn phụ thuộc mô hình, miền tìm kiếm và cách so sánh.

## 1. Tổng quan

Tối ưu một thiết kế vật lý thường đòi hỏi mỗi phương án phải được đánh giá bằng mô phỏng tốn công, trong khi không gian tham số có thể rất rộng. Với thí nghiệm nhiệt hạch giam giữ quán tính, một thiết kế mục tiêu có nhiều lớp vật liệu và kết quả quan tâm là sản lượng neutron mô phỏng. Bài này tập trung vào minh họa URSA kết hợp suy luận của LLM với mã thủy động lực học bức xạ Helios. Đây là phần tiếp nối thực nghiệm tối ưu hàm và mô hình thay thế, đồng thời chuẩn bị cho việc bàn về giới hạn và tác động của URSA.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của tác tử lập giả thuyết và tác tử thực thi trong tối ưu thiết kế ICF.
- [ ] Mô tả được vòng lặp đề xuất, mô phỏng, đánh giá và cập nhật thiết kế bằng Helios.
- [ ] So sánh được kết quả tìm kiếm của URSA với Bayesian optimization theo số lượt đánh giá được báo cáo.
- [ ] Nhận diện được giới hạn khi diễn giải hiệu năng và khả năng tái lập của một tìm kiếm có mô phỏng.

## 3. Kiến thức cần chuẩn bị

Nên xem lại [Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế](./01-thuc-nghiem-toi-uu-ham-va-xay-dung-mo-hinh-thay-the.md), nhất là ý tưởng hàm mục tiêu, đánh giá tốn kém và mô hình thay thế. Hai khái niệm cần nhớ: một lượt đánh giá là một lần chạy hàm hoặc mô phỏng cho một cấu hình; cực đại hóa nghĩa là tìm cấu hình làm chỉ số mục tiêu lớn nhất trong miền cho phép. Trong tối ưu vật lý, “tốt nhất đã thấy” chỉ nói về các cấu hình đã chạy, không chứng minh tối ưu toàn cục.

## 4. Thử đoán trước

1. Vì sao không nên chọn thiết kế chỉ dựa trên lời giải thích nghe có vẻ hợp lý của LLM?
2. Nếu một thiết kế cho sản lượng bằng không, lượt chạy đó có vô ích không?
3. Điều gì khiến phép so sánh giữa hai phương pháp tìm kiếm trở nên công bằng?

## 5. Kiến thức cốt lõi

### 5.1. Bài toán thiết kế ICF

**Inertial confinement fusion (ICF)** là nhiệt hạch giam giữ quán tính: năng lượng laser làm nóng và nén nhiên liệu trong thời gian ngắn. Trong ví dụ, mục tiêu là thiết kế capsule hai vỏ cho thí nghiệm ICF, dùng cấu hình **direct drive** (truyền động trực tiếp) tại cơ sở laser NIF. Xung laser được nêu là 1,8 MJ trong 2 ns. Mục tiêu có năm lớp: ablator nhôm ở ngoài, lớp đệm foam, tamper berili, vỏ trong chromium và nhiên liệu DT.

Chỉ từ tên vật liệu chưa thể suy ra thiết kế tối ưu. Hình học và thông số từng lớp ảnh hưởng tương tác vật lý; do vậy cần mô hình đánh giá thay vì phỏng đoán đơn thuần. Chỉ số mục tiêu được diễn đạt dưới dạng log10 sản lượng neutron. Yêu cầu đặt ra là vượt ngưỡng log10 yield 17.

### 5.2. Hai vai trò tác tử và công cụ vật lý

**Hypothesizer agent** (tác tử hình thành giả thuyết) nhận bài báo nền về thiết kế double-shell ICF và vật lý liên quan, rồi lập workflow và thiết kế ban đầu. **Execution agent** (tác tử thực thi) nhận kế hoạch, đề xuất một hay nhiều cấu hình cụ thể và gọi **Helios**, mã 1D radiation-hydrodynamics (thủy động lực học bức xạ một chiều), để tính sản lượng neutron mô phỏng.

Phân vai giúp tách việc định hướng quy trình khỏi việc thực hiện các phép đánh giá nối tiếp. Tuy nhiên, hai tác tử không thay thế kiểm chứng khoa học: đầu ra vẫn là dự đoán trong khuôn khổ Helios và các giả định đầu vào.

```mermaid
flowchart LR
A["Bài báo và yêu cầu ICF"] --> B["Tác tử lập giả thuyết"]
B --> C["Kế hoạch và thiết kế ban đầu"]
C --> D["Tác tử thực thi"]
D --> E["Chạy mô phỏng Helios"]
E --> F["Sản lượng neutron"]
F --> D
D --> G["Chọn thiết kế tốt nhất đã đánh giá"]
```

### 5.3. Vòng lặp tìm kiếm

Tác tử thực thi được yêu cầu chạy Helios trên thiết kế có thể đạt yield cao, sau đó tiếp tục với yêu cầu tìm thiết kế có yield cao hơn. Lời nhắc tiếp tục được lặp mười lần. Sau mỗi lần, tác tử xem kết quả mô phỏng và lý giải cách điều chỉnh tiếp theo. Thiết kế cuối cùng được chọn là phương án có hiệu năng cao nhất trong các phương án đã đánh giá.

Cách này tương tự một vòng tối ưu hộp đen: hệ thống gửi tham số, nhận giá trị mục tiêu, rồi quyết định điểm tiếp theo. Điểm khác là LLM có thể sử dụng tri thức khoa học đã học, văn liệu bên ngoài được cung cấp và suy luận để đề xuất vùng cần khảo sát. Điều đó có thể hữu ích khi các quy tắc vật lý và thiết kế không được biểu diễn gọn thành một công thức tối ưu hóa.

### 5.4. Mô hình thay thế và bất định

Trong một phần minh họa liên quan, URSA dựng **surrogate model** (mô hình thay thế) từ kết quả Helios: Gaussian process (quá trình Gaussian) và Bayesian neural network (mạng nơ-ron Bayes) dùng để dự đoán log neutron yield. Các đồ thị được tạo trong workflow thể hiện dự đoán và bất định. Mô hình thay thế giúp ước lượng xu hướng mà không cần chạy mô phỏng cho mọi điểm, nhưng dự đoán có thể kém tin cậy ở vùng ít dữ liệu. Bất định nên được xem như tín hiệu để cân nhắc đánh giá thêm, không phải bảo đảm rằng mô hình đã bao phủ mọi khả năng.

### 5.5. So sánh với Bayesian optimization

**Bayesian optimization** (tối ưu Bayes) là phương pháp tuần tự dùng mô hình xác suất và quy tắc chọn điểm để cân bằng khai thác vùng tốt với khảo sát vùng chưa rõ. Tài liệu so sánh URSA với hai cách khởi tạo: 50 điểm ngẫu nhiên phủ không gian; và các lần chạy với 10 điểm ban đầu, được lặp lại bốn lần vì hiệu năng dự kiến biến động lớn giữa các trường hợp.

| Cách tìm kiếm | Mốc được báo cáo để đạt hiệu năng tương đương | Tổng lượt đánh giá |
|---|---:|---:|
| URSA | Thiết kế gần tối ưu trong dưới 10 lượt đánh giá | Dưới 10 |
| Bayesian optimization, 50 điểm khởi tạo | Cần thêm 18 lượt chạy | 65 |
| Bayesian optimization, 10 điểm khởi tạo | Phương án tốt nhất cần thêm 37 lượt chạy | 47 |

Các con số trên là số của tài liệu khóa học. Chúng mô tả thiết lập và kết quả cụ thể, không phải quy luật rằng URSA luôn thắng. Một lượt mô phỏng cũng có thể có chi phí khác nhau tùy cấu hình, và tổng số lượt không tự phản ánh thời gian hay nguồn lực.

## 6. Giải thích chi tiết

### Vì sao tác tử có thể tìm nhanh?

Tối ưu ngẫu nhiên hoặc tối ưu Bayes chủ yếu dựa vào dữ liệu đánh giá và giả định của thuật toán. Tác tử LLM có thể bắt đầu với kiến thức đã học về ICF và thông tin trong bài báo được đưa vào prompt. Nhờ đó, các đề xuất đầu tiên có thể tránh một số vùng thiết kế vô lý. Trong ví dụ, điểm đầu tiên nằm ở góc trên bên phải của cả ba phép chiếu không gian thiết kế và cho yield bằng không; các bước tiếp theo nhanh chóng chuyển sang vùng hiệu năng cao. Đồ thị hiệu năng và running maximum (giá trị cực đại tích lũy) cho thấy tiến bộ nhanh tới gần ngưỡng 10^17 được nêu.

Điều này không có nghĩa tác tử hiểu đầy đủ vật lý. Nó có thể tạo ra đề xuất có vẻ hợp lý nhưng sai đơn vị, vượt miền hợp lệ hoặc khiến mô phỏng lỗi. Chính mô phỏng mới cung cấp phản hồi định lượng trong workflow. Tác tử cần diễn giải phản hồi, còn người nghiên cứu phải kiểm tra giả định, giới hạn và tính hợp lệ.

> [!TIP] Đọc đường hội tụ
> Running maximum ghi lại kết quả tốt nhất tính đến mỗi lượt. Nếu đường này phẳng, các lượt mới chưa cải thiện kỷ lục; điều đó không chứng minh đã tìm thấy cực đại toàn cục.

### Cách hiểu phép so sánh

Với cấu hình ninit = 50, Bayesian optimization cần 18 lượt bổ sung, tổng cộng 65, để đạt hiệu năng tương đương với thiết kế URSA tìm được trong dưới 10 lượt. Với ninit = 10, phương án tốt nhất cần 37 lượt bổ sung, tổng 47. Bốn lần lặp ở điều kiện 10 điểm khởi tạo phản ánh biến thiên kỳ vọng lớn giữa các trường hợp. Đây là bằng chứng cho thấy hiệu quả lượt đánh giá trong thiết lập được báo cáo, chứ không phải một so sánh phổ quát.

Tài liệu còn lặp lại trường hợp ở hình diễn tiến bằng cặp mô hình o4-mini cho tác tử lập giả thuyết và o3 cho tác tử thực thi. Thử nghiệm được làm hai lần; lần thứ hai thêm một câu khuyến khích sáng tạo và được ghi nhãn “o3 - Creativity Prompt”. Đây là một biến thể của prompt, không nên gộp với kết quả của cặp o3-mini/o1 trước đó. Nguồn trích không cung cấp đầy đủ con số cho từng biến thể ở đoạn này, nên không thể kết luận riêng câu khuyến khích sáng tạo đã cải thiện bao nhiêu.

> [!WARNING] Đừng khái quát quá
> So sánh phụ thuộc miền tìm kiếm, mô hình LLM, prompt, phiên bản Helios, điều kiện khởi tạo và tiêu chí dừng. Muốn kết luận mạnh hơn cần lặp lại có kiểm soát, báo cáo biến thiên và giữ ngân sách đánh giá tương đương.

### Phân biệt thiết kế tốt với bằng chứng tốt

Một thiết kế có yield cao trong mô phỏng là kết quả đáng kiểm tra, không tự động là thiết kế thực nghiệm khả thi. Cần xem cấu hình có thỏa ràng buộc hình học và vật liệu không, đầu vào có đúng đơn vị không, và mô phỏng có hoạt động trong miền hiệu lực hay không. Bài này cũng không cung cấp dữ liệu thực nghiệm để xác nhận rằng thiết kế mô phỏng sẽ tạo ra yield tương tự trong thiết bị thật.

## 7. Ví dụ minh họa

Giả sử nhóm nghiên cứu muốn tìm cấu hình năm lớp cho capsule direct-drive với xung NIF đã nêu. Họ dùng yield log10 làm mục tiêu.

1. **Lập kế hoạch:** tác tử lập giả thuyết đọc tài liệu double-shell và nêu rõ vật liệu năm lớp, miền tham số cần thử cùng cách đánh giá. Lý do: tác tử thực thi cần một cấu trúc bài toán rõ để tránh tự đoán thiếu ràng buộc.
2. **Đánh giá ban đầu:** tác tử thực thi chuyển cấu hình thành đầu vào Helios. Một phương án đầu tiên cho yield bằng không. Lý do: kết quả thấp vẫn cho biết vùng đó không hữu ích theo mục tiêu, miễn đầu vào hợp lệ và mô phỏng chạy đúng.
3. **Cập nhật:** tác tử xem đầu ra rồi đề xuất thay đổi thông số có lý do vật lý, sau đó chạy lại Helios. Lý do: vòng lặp dùng phản hồi để chuyển vùng tìm kiếm, không chỉ lặp nguyên thiết kế.
4. **Theo dõi:** ghi lại mọi cấu hình, đầu ra, lỗi và running maximum. Lý do: lưu lịch sử cho phép truy nguyên vì sao thiết kế cuối được chọn.
5. **Chọn phương án:** lấy thiết kế có yield cao nhất trong những lượt hợp lệ và kiểm tra lại ràng buộc. Lý do: “tốt nhất đã thử” là kết luận phù hợp; không gọi đó là tối ưu toàn cục nếu chưa có chứng minh.

## 8. Thực hành

Tự thiết kế một workflow tối ưu cho bài toán capsule giả định. Không cần biết thông số vật lý cụ thể. Viết ra mục tiêu, vai trò tác tử, dữ liệu mỗi lượt và quy tắc dừng.

- [ ] Nêu đầu vào cần thiết cho Helios và mục tiêu cần cực đại hóa.
- [ ] Mô tả ít nhất ba bước trong vòng đề xuất, mô phỏng, phản hồi.
- [ ] Ghi cách xử lý một đầu vào không hợp lệ hoặc một kết quả yield bằng không.
- [ ] Nêu một cách so sánh công bằng với Bayesian optimization.
- [ ] Phân biệt kết luận “tốt nhất đã đánh giá” với “tối ưu toàn cục”.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một workflow có thể để tác tử lập giả thuyết xác định biến thiết kế, miền hợp lệ, mục tiêu yield và các kiểm tra đầu vào. Tác tử thực thi tạo cấu hình, xác thực đơn vị và ràng buộc, chạy Helios rồi lưu cấu hình cùng kết quả. Nếu mô phỏng báo lỗi, ghi trạng thái lỗi và sửa đầu vào trước khi xem đó là một phép đánh giá; nếu mô phỏng hợp lệ nhưng yield bằng không, giữ kết quả và dùng nó để tránh vùng kém. Sau mỗi lượt, tác tử đề xuất cấu hình mới có giải thích. Dừng khi hết ngân sách đánh giá đã định hoặc không còn cải thiện theo tiêu chí đặt trước. So sánh với Bayesian optimization trên cùng miền, mục tiêu và ngân sách; lặp nhiều lần để quan sát biến thiên. Chỉ báo cáo cấu hình tốt nhất đã chạy, trừ khi có bằng chứng toán học cho tối ưu toàn cục.

</details>

## 9. Những lỗi thường gặp

- **Nhầm yield bằng không với lượt chạy vô ích** — nếu đầu vào hợp lệ, nó là bằng chứng về một vùng thiết kế kém; nếu mô phỏng lỗi, đó là lỗi kỹ thuật cần tách riêng.
- **Nhầm hội tụ nhanh với tối ưu toàn cục** — running maximum chỉ cho biết kỷ lục trong các lượt đã chạy.
- **Nhầm ít lượt hơn với chi phí thấp hơn trong mọi trường hợp** — mỗi lượt có thể khác về thời gian, tài nguyên và độ phức tạp.
- **Nhầm kết quả của một cấu hình model/prompt với năng lực cố định của URSA** — đổi mô hình hoặc prompt có thể đổi hành vi và kết quả.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả bằng lời bạn hiểu thế nào là một lượt đánh giá thiết kế.
2. Vì sao tác tử lập giả thuyết và tác tử thực thi có thể được giao vai trò riêng?
3. Khi nhìn thấy đường running maximum tăng nhanh, bạn có thể kết luận điều gì và chưa thể kết luận điều gì?
4. Bạn sẽ cần ghi lại những gì để người khác tái lập phép so sánh?

## 11. Câu hỏi ôn tập

### Câu 1

Trong workflow tối ưu ICF của URSA, vai trò chính của tác tử lập giả thuyết là gì?

A. Lập kế hoạch nghiên cứu và thiết kế ban đầu dựa trên tài liệu, vật lý liên quan.  
B. Thay Helios bằng một phép đo thực nghiệm trên thiết bị NIF.  
C. Chỉ lưu giá trị yield cao nhất mà không đề xuất workflow.  
D. Tạo ngẫu nhiên mọi thiết kế mà không xét thông tin đã cung cấp.  

**Đáp án:** A. **Giải thích:** Tác tử lập giả thuyết xây workflow và khởi tạo phương án; Helios thực hiện mô phỏng, còn các lựa chọn khác mô tả sai vai trò.

### Câu 2

Trong ví dụ ICF, công cụ nào được tác tử thực thi dùng để đánh giá thiết kế?

A. Một bảng tính chỉ chứa điểm số benchmark.  
B. Helios, mã thủy động lực học bức xạ một chiều.  
C. Một bộ phân loại văn bản của bài báo.  
D. Một thiết bị đo yield được nêu là đã chế tạo.  

**Đáp án:** B. **Giải thích:** Helios được dùng để mô phỏng và ước lượng yield; ví dụ không nói đến bảng tính, bộ phân loại hay phép đo thiết bị thật.

### Câu 3

Mục tiêu yield trong yêu cầu thiết kế được diễn đạt như thế nào?

A. Tối thiểu hóa log10 yield xuống dưới 17.  
B. Tối đa hóa số lượt mô phỏng, không xét yield.  
C. Tìm thiết kế có log10 yield lớn hơn 17.  
D. Giữ yield bằng không để ổn định mô phỏng.  

**Đáp án:** C. **Giải thích:** Yêu cầu đặt ngưỡng log10 yield trên 17 và tìm yield cao; các phương án còn lại đảo mục tiêu hoặc bỏ qua nó.

### Câu 4

So sánh Bayesian optimization với URSA được báo cáo như thế nào? (chọn nhiều)

A. ninit = 50 cần 18 lượt bổ sung, tổng 65 lượt để đạt hiệu năng tương đương.  
B. ninit = 10 cần 37 lượt bổ sung, tổng 47 lượt cho phương án tốt nhất.  
C. URSA cần đúng 65 lượt, còn Bayesian optimization cần dưới 10 lượt.  
D. URSA tìm thiết kế gần tối ưu trong dưới 10 lượt đánh giá ở thiết lập được mô tả.  

**Đáp án:** A, B, D. **Giải thích:** Cả hai cấu hình Bayesian optimization và kết quả URSA được nêu như A, B, D; C đảo số lượt.

### Câu 5

Đúng hay sai: Một thiết kế đầu tiên cho yield bằng không chứng minh rằng Helios không thể đánh giá bài toán ICF.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một cấu hình cho yield bằng không có thể là kết quả hợp lệ của mô phỏng và không chứng minh công cụ thất bại trên mọi thiết kế.

### Câu 6

Thử nghiệm biến thể nào được mô tả với cặp mô hình và lời nhắc sáng tạo?

A. Hypothesizer o3-mini, executor o1, không lặp lại.  
B. Hypothesizer o4-mini, executor o3; thực hiện hai lần và lần sau thêm lời nhắc khuyến khích sáng tạo.  
C. Hypothesizer o1, executor o4-mini; thêm 50 điểm khởi tạo.  
D. Hypothesizer o3, executor o3-mini; thay Helios bằng mô hình thay thế.  

**Đáp án:** B. **Giải thích:** Biến thể được nêu dùng o4-mini cho hypothesizer và o3 cho executor, chạy hai lần với câu khuyến khích sáng tạo ở lần thứ hai.

### Câu 7

Vì sao không thể từ số lượt ít hơn trong thiết lập báo cáo kết luận URSA luôn tốt hơn mọi Bayesian optimization?

**Đáp án:** Kết quả phụ thuộc miền tìm kiếm, khởi tạo, mô hình, prompt, ngân sách và cách đo hiệu năng. Số lượt trong một thiết lập cho thấy hiệu quả ở trường hợp đó, không chứng minh ưu thế phổ quát.

## 12. Tóm tắt kiến thức

- URSA phối hợp tác tử lập giả thuyết với tác tử thực thi và công cụ mô phỏng Helios.
- Bài toán ICF xét capsule năm lớp, direct drive, xung 1,8 MJ trong 2 ns và mục tiêu log10 yield vượt 17.
- Vòng lặp đề xuất, chạy mô phỏng và cập nhật đưa tìm kiếm từ một thiết kế không có yield sang vùng hiệu năng cao.
- Gaussian process và Bayesian neural network có thể làm mô hình thay thế kèm dự đoán bất định.
- So sánh số lượt cho thấy URSA nhanh trong thiết lập được báo cáo, nhưng không chứng minh tối ưu toàn cục hay ưu thế phổ quát.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- URSA: The Universal Research and Scientific Agent.
- Bayesian Optimization.
- Inertial Confinement Fusion và radiation hydrodynamics.
- Mô hình thay thế Gaussian process và Bayesian neural network.

## 14. Bài học tiếp theo

Tiếp tục với [Thảo luận, giới hạn, tác động và kết luận của URSA](./03-thao-luan-gioi-han-tac-dong-va-ket-luan-cua-ursa.md) để đặt các minh họa thực nghiệm vào bối cảnh giới hạn, tác động và kết luận tổng thể của hệ thống.
