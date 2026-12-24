---
id: "ursa--13"
title: "Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế"
description: "Giải thích cách URSA tối ưu hàm nhiều cực trị và xây dựng, so sánh mô hình thay thế bằng workflow nhiều tác tử."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["llm-agents", "multi-agent", "bayesian-optimization", "surrogate-models"]
objectives:
  - "Giải thích quy trình tối ưu Bayesian trên hàm nhiều cực trị và vai trò của mô hình thay thế."
  - "Mô tả cách tác tử lập kế hoạch chia nhỏ workflow huấn luyện và đánh giá mô hình."
  - "So sánh Gaussian process và Bayesian neural network theo độ khớp và độ bất định."
  - "Vận dụng quy trình đánh giá trên tập kiểm tra để thiết kế một thực nghiệm có thể rà soát."
prerequisites:
  - "Ôn tập: Kiến trúc và các tác tử URSA"
assessment: true
---

# Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế

> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày hai minh họa URSA: tối ưu một hàm nhiều cực trị bằng Bayesian optimization và xây dựng mô hình thay thế cho mô phỏng tốn kém. Ta sẽ thấy vì sao phải chia workflow thành bước nhỏ, và cần đánh giá cả dự đoán lẫn độ bất định.

## 1. Tổng quan

Khi một hàm có nhiều cực trị hoặc mỗi lần mô phỏng mất nhiều tài nguyên, thử mọi đầu vào thường không thực tế. Tối ưu Bayesian dùng kết quả đã quan sát để chọn điểm tiếp theo có ích, còn mô hình thay thế học gần đúng quan hệ giữa đầu vào và đầu ra. URSA minh họa cách tác tử thực thi tự viết và chạy mã cho bài toán nhỏ, rồi phối hợp tác tử lập kế hoạch và thực thi cho workflow mô hình hóa phức tạp hơn. Bài này mở đầu Module 3, tập trung vào thiết kế thực nghiệm và cách đọc kết quả, trước khi bài tiếp theo xét tối ưu thiết kế có mô phỏng vật lý.

## 2. Mục tiêu học tập

- [ ] Giải thích quy trình tối ưu Bayesian trên hàm nhiều cực trị và vai trò của mô hình thay thế.
- [ ] Mô tả cách tác tử lập kế hoạch chia nhỏ workflow huấn luyện và đánh giá mô hình.
- [ ] So sánh Gaussian process và Bayesian neural network theo độ khớp và độ bất định.
- [ ] Vận dụng quy trình đánh giá trên tập kiểm tra để thiết kế một thực nghiệm có thể rà soát.

## 3. Kiến thức cần chuẩn bị

Bài trước là [Ôn tập: Kiến trúc và các tác tử URSA](../02-kien-truc-ursa/08-on-tap-kien-truc-va-cac-tac-tu-ursa.md). Cần nhớ rằng tác tử lập kế hoạch chia mục tiêu thành bước, còn tác tử thực thi dùng công cụ và workspace để thực hiện chúng. Một mô hình thay thế là mô hình gần đúng được huấn luyện từ các lần đánh giá của hệ thống gốc; tập kiểm tra là phần dữ liệu giữ lại để đo khả năng dự đoán trên dữ liệu chưa dùng khi khớp mô hình.

## 4. Thử đoán trước

1. Vì sao chọn điểm tiếp theo dựa trên các lần đánh giá trước có thể tiết kiệm lượt gọi hàm?
2. Nếu mô hình dự đoán đúng trung bình nhưng độ bất định sai, đánh giá chỉ bằng R-squared có đủ không?
3. Workflow nhiều tác tử nên làm gì trước khi chạy thư viện mô hình?

## 5. Kiến thức cốt lõi

### 5.1. Tối ưu hàm nhiều cực trị

**Multimodal function** (hàm nhiều cực trị) có nhiều vùng cực tiểu hoặc cực đại cục bộ. Kết quả của thuật toán tìm kiếm cục bộ có thể phụ thuộc điểm khởi đầu. Six-hump camel là hàm kiểm thử phổ biến cho các kỹ thuật tối ưu toàn cục. Trong minh họa, URSA được yêu cầu viết mã tối ưu hàm này, bắt đầu bằng đánh giá hàm tại 10 vị trí, sau đó dùng Bayesian optimization để dựng mô hình thay thế và tuần tự chọn điểm cho tới khi tối ưu.

**Bayesian optimization** (tối ưu Bayesian) kết hợp một mô hình xác suất về hàm chưa biết với quy tắc chọn điểm tiếp theo. Mỗi điểm mới vừa có thể cải thiện giá trị tốt nhất, vừa có thể giảm bất định ở vùng chưa rõ. Sau khi đánh giá điểm đó trên hàm thật, mô hình được cập nhật. Vì vậy, phương pháp đặc biệt hữu ích khi mỗi đánh giá đắt, chứ không phải vì nó luôn tìm được nghiệm toàn cục.

### 5.2. Mô hình thay thế và đánh giá

**Surrogate model** (mô hình thay thế) dự đoán đầu ra của mô phỏng từ các đầu vào. Thí nghiệm URSA dùng 484 lần đánh giá của mô phỏng bức xạ-thủy động lực học Helios. Mục tiêu là dự đoán log cơ số 10 của neutron yield từ năm tham số hình học. Hai mô hình xác suất được khớp trên tập huấn luyện: Gaussian process với gpytorch và Bayesian neural network với numpyro.

Đánh giá có hai mặt. R-squared trên tập kiểm tra tóm tắt mức độ giải thích biến thiên dự đoán; coverage kiểm tra xem khoảng dự đoán có chứa giá trị quan sát với tần suất tương thích với mức xác suất dự định hay không. Biểu đồ giúp phát hiện mẫu sai lệch mà một con số có thể che khuất. Không có một chỉ số nào tự nó chứng minh mô hình đáng tin trong mọi vùng đầu vào.

| Khía cạnh | Gaussian process | Bayesian neural network |
|---|---|---|
| Biểu diễn | Phân bố hàm dựa trên hiệp phương sai giữa điểm | Phân bố dự đoán qua bất định tham số hoặc suy luận gần đúng |
| Đầu vào bài URSA | Năm tham số hình học | Cùng dữ liệu và mục tiêu |
| Đánh giá | Độ khớp và coverage trên tập kiểm tra | Độ khớp và coverage trên tập kiểm tra |
| Câu hỏi cần hỏi | Bất định có phản ánh vùng dữ liệu thưa không? | Suy luận bất định có được kiểm tra thực nghiệm không? |

### 5.3. Chia nhỏ workflow

Tác tử lập kế hoạch tạo kế hoạch từng bước; một tác tử lập kế hoạch khác phân rã từng bước thành tiểu bước; các tiểu bước lần lượt được chuyển cho tác tử thực thi. Kế hoạch tổng quát có bảy pha: thiết lập môi trường và xác nhận dữ liệu, tiền xử lý, khớp Gaussian process, khớp Bayesian neural network, đánh giá năng lực dự đoán, đánh giá định lượng bất định, và tổng hợp kết quả. Cách chia nhỏ khiến lỗi dễ định vị hơn và mỗi đầu ra có thể kiểm tra trước khi bước sau dùng đến.

```mermaid
flowchart TD
A["Kiểm tra dữ liệu và môi trường"] --> B["Tiền xử lý"]
B --> C["Khớp hai mô hình"]
C --> D["So sánh dự đoán"]
D --> E["Đánh giá coverage"]
E --> F["Tổng hợp kết quả"]
```

## 6. Giải thích chi tiết

Trong ví dụ six-hump camel, tác tử thực thi dùng mô hình OpenAI o3-mini để tạo một script Python. Script định nghĩa đúng hàm, dùng `gp_minimize` trong gói scikit-optimize để thực hiện Bayesian optimization và tạo biểu đồ hội tụ. Theo tài liệu khóa học, việc viết mã, chạy, đánh giá và vẽ biểu đồ mất vài phút, không có phản hồi của con người; mã được lưu trong workspace cục bộ để tái sử dụng hoặc mở rộng. Đây là mô tả của lần chạy cụ thể, không phải cam kết thời gian cho máy hay phiên bản thư viện khác. Kết quả hội tụ tới nghiệm tối ưu toàn cục đã biết.

Ở ví dụ mô hình thay thế, yêu cầu bắt đầu bằng tìm `finished_cases.csv` trong workspace và kiểm tra cột gần tên `logYield`. Sau đó nạp dữ liệu, chia tập huấn luyện/kiểm tra, trực quan hóa dữ liệu huấn luyện để phân tích khám phá dữ liệu (EDA), huấn luyện GP và Bayesian neural network, trực quan hóa độ khớp, tính R-squared trên tập kiểm tra, so sánh hai mô hình, rồi đánh giá coverage và trực quan hóa bất định. Thí nghiệm yêu cầu hai mô hình dùng cùng dữ liệu để so sánh có ý nghĩa.

Một workflow tốt ghi rõ điều kiện đầu vào và đầu ra từng pha. Chẳng hạn, bước tiền xử lý cần xác nhận cột mục tiêu, kiểu dữ liệu và cách xử lý giá trị thiếu. Bước đánh giá phải giữ tập kiểm tra ngoài quá trình huấn luyện và lựa chọn mô hình. Nếu lặp đi lặp lại việc điều chỉnh theo kết quả trên tập kiểm tra, tập đó không còn là phép đo độc lập.

> [!TIP] Đọc coverage
> Coverage chỉ có ý nghĩa cùng mức xác suất dự đoán và cách tạo khoảng dự đoán. Hãy xem biểu đồ theo vùng đầu vào hoặc theo độ rộng khoảng, thay vì chỉ báo cáo một tỷ lệ gộp.

> [!WARNING] Tránh kết luận quá mức
> Mô hình thay thế chỉ được kiểm tra trên dữ liệu đã lấy mẫu. Độ khớp tốt toàn cục không đảm bảo dự đoán đáng tin ở vùng hình học chưa được mô phỏng.

> [!NOTE] Kết quả phụ thuộc môi trường
> Thời gian chạy, khả năng hội tụ và kết quả số có thể thay đổi theo dữ liệu, phần cứng, phiên bản thư viện, thiết lập tối ưu và cách chia tập. Không suy ra điểm số cụ thể khi chưa có kết quả chạy tương ứng.

## 7. Ví dụ minh họa

Giả sử một nhóm cần dự đoán neutron yield từ năm tham số hình học nhưng việc gọi mô phỏng Helios tốn kém. Họ có 484 lần đánh giá đã lưu.

1. **Xác nhận dữ liệu:** tìm `finished_cases.csv`, kiểm tra cột `logYield` và năm biến đầu vào. Lý do: sai tên cột hoặc lẫn biến mục tiêu sẽ khiến toàn bộ mô hình trả lời một câu hỏi khác.
2. **Tách dữ liệu:** chia thành tập huấn luyện và kiểm tra, đồng thời lưu cách chia. Lý do: hai mô hình phải được đánh giá trên các quan sát chưa dùng để khớp.
3. **Khám phá:** vẽ phân bố và quan hệ giữa các biến trong tập huấn luyện. Lý do: nhận ra miền dữ liệu, độ lệch và vùng thưa trước khi diễn giải kết quả.
4. **Khớp hai mô hình:** huấn luyện GP bằng gpytorch và Bayesian neural network bằng numpyro. Lý do: giữ cùng đầu vào và mục tiêu để phép so sánh tập trung vào phương pháp.
5. **Đánh giá:** vẽ dự đoán so với quan sát, tính R-squared và kiểm tra coverage trên tập kiểm tra. Lý do: độ khớp và chất lượng bất định là hai tiêu chí riêng.
6. **Báo cáo:** nêu rõ dữ liệu, cách chia, thiết lập, biểu đồ và giới hạn. Không tuyên bố mô hình nào thắng nếu kết quả thực tế chưa được tính.

## 8. Thực hành

Thiết kế workflow cho một hàm hộp đen hai biến có nhiều cực trị. Chưa cần chạy mã; hãy nộp danh sách các bước, tiêu chí dừng và kế hoạch kiểm tra kết quả.

- [ ] Nêu cách lấy các đánh giá khởi đầu và lưu chúng.
- [ ] Mô tả cách mô hình thay thế chọn điểm tiếp theo.
- [ ] Nêu điều kiện dừng có thể kiểm tra được.
- [ ] Nêu biểu đồ hoặc phép kiểm tra để phát hiện hội tụ giả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bắt đầu với các điểm khởi tạo phủ miền đầu vào và ghi lại đầu vào, đầu ra, cấu hình. Khớp mô hình xác suất rồi chọn điểm tiếp theo theo quy tắc tối ưu Bayesian; đánh giá điểm ấy bằng hàm hộp đen và cập nhật mô hình. Dừng khi hết ngân sách đánh giá đã định hoặc cải thiện tốt nhất nhỏ hơn ngưỡng đã đặt qua số vòng liên tiếp đã định. Vẽ giá trị tốt nhất theo số lần đánh giá và kiểm tra các điểm đã lấy mẫu trên miền; hội tụ của biểu đồ không chứng minh chắc chắn đã tìm thấy cực trị toàn cục.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mô hình thay thế với mô phỏng gốc** — mô hình thay thế dự đoán gần đúng; chỉ mô phỏng gốc tạo ra đánh giá tham chiếu trong thí nghiệm.
- **Nhầm R-squared với coverage** — R-squared đo độ khớp của dự đoán điểm; coverage xem khoảng dự đoán có bao phủ quan sát hay không.
- **Nhầm chia workflow với chia dữ liệu** — phân rã tác vụ giúp tổ chức công việc; chia dữ liệu tạo tập huấn luyện và kiểm tra để đánh giá.
- **Nhầm hội tụ quan sát được với bảo đảm tối ưu toàn cục** — biểu đồ hội tụ là bằng chứng thực nghiệm hữu ích, không phải chứng minh tổng quát.

## 10. Giải thích bằng lời của bạn

1. Vì sao tối ưu Bayesian thường phù hợp khi đánh giá hàm tốn kém?
2. Mô hình thay thế khác mô phỏng gốc ở điểm nào?
3. Tại sao phải đánh giá riêng độ khớp và độ bất định?
4. Bảy pha của workflow giúp phát hiện lỗi và diễn giải kết quả ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong minh họa tối ưu six-hump camel, bước khởi đầu được yêu cầu là gì?

A. Đánh giá hàm tại 10 vị trí  
B. Huấn luyện mạng nơ-ron trên tập kiểm tra  
C. Tính coverage của mô phỏng Helios  
D. Chọn nghiệm từ một lần lấy mẫu duy nhất  

**Đáp án:** A. **Giải thích:** Bài toán yêu cầu bắt đầu bằng 10 lượt đánh giá, sau đó mới dùng Bayesian optimization; các lựa chọn còn lại thuộc việc khác hoặc sai quy trình.

### Câu 2

Công cụ nào được script URSA dùng trong minh họa tối ưu hàm?

A. numpyro để chạy tìm kiếm lưới  
B. `gp_minimize` của scikit-optimize  
C. gpytorch để tính coverage  
D. Helios để tối ưu hàm camel  

**Đáp án:** B. **Giải thích:** Script dùng `gp_minimize` thuộc scikit-optimize; gpytorch và numpyro được nêu ở thí nghiệm mô hình thay thế.

### Câu 3

Trong thí nghiệm Helios, mục tiêu cần dự đoán là gì?

A. Năm tham số hình học từ logYield  
B. Thời gian chạy của tác tử lập kế hoạch  
C. Log cơ số 10 của neutron yield từ năm tham số hình học  
D. Số lượng điểm tối ưu của hàm camel  

**Đáp án:** C. **Giải thích:** Mục tiêu là log10 neutron yield, còn năm tham số hình học là đầu vào.

### Câu 4

Đúng hay sai: Nhận định sau đúng hay sai: R-squared trên tập kiểm tra tự nó đánh giá đầy đủ chất lượng định lượng bất định của mô hình.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** R-squared đánh giá độ khớp dự đoán; coverage và kiểm tra khoảng dự đoán mới trực tiếp xem xét bất định.

### Câu 5

Trong workflow mô hình thay thế, những việc nào được yêu cầu (chọn nhiều)?

A. Trực quan hóa dữ liệu huấn luyện để EDA  
B. So sánh R-squared của hai mô hình trên tập kiểm tra  
C. Đánh giá coverage và trực quan hóa bất định  
D. Bỏ tập kiểm tra sau khi chia dữ liệu  

**Đáp án:** A, B, C. **Giải thích:** Cả ba việc này đều nằm trong yêu cầu; bỏ tập kiểm tra sẽ loại bỏ phép đánh giá độc lập.

### Câu 6

Vì sao tác tử lập kế hoạch phân rã một workflow phức tạp thành bước và tiểu bước?

A. Để không cần xác nhận dữ liệu đầu vào  
B. Để mọi tác tử chạy đồng thời bất kể phụ thuộc  
C. Để thay thế hoàn toàn phép đo trên tập kiểm tra  
D. Để giao các nhiệm vụ nhỏ, dễ giải quyết và kiểm tra hơn  

**Đáp án:** D. **Giải thích:** Chia nhỏ làm các nhiệm vụ dễ xử lý và giúp tổ chức thực thi tuần tự theo phụ thuộc; nó không loại bỏ kiểm tra dữ liệu hay đánh giá mô hình.

### Câu 7

Nêu ngắn gọn vì sao cần đánh giá cả độ khớp và coverage khi so sánh mô hình thay thế.

**Đáp án:** Độ khớp cho biết dự đoán điểm gần quan sát đến đâu, còn coverage cho biết khoảng dự đoán có bao phủ quan sát với mức phù hợp hay không. Một mô hình có thể dự đoán trung bình tốt nhưng biểu diễn bất định kém.

## 12. Tóm tắt kiến thức

- Tối ưu Bayesian dùng mô hình xác suất và đánh giá tuần tự để chọn điểm có ích trên hàm nhiều cực trị.
- URSA dùng tác tử thực thi, o3-mini và `gp_minimize` để tạo script, chạy và vẽ hội tụ cho six-hump camel.
- Thí nghiệm Helios dùng 484 lượt mô phỏng, năm tham số hình học và mục tiêu log10 neutron yield.
- GP và Bayesian neural network được so sánh bằng trực quan hóa, R-squared và coverage trên tập kiểm tra.
- Phân rã workflow thành các pha giúp tác tử phối hợp, nhưng không thay thế việc kiểm tra dữ liệu và diễn giải giới hạn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Hệ tác tử nghiên cứu khoa học với URSA.
- Bayesian Optimization
- Gaussian Processes for Machine Learning
- Posterior Predictive Checks

## 14. Bài học tiếp theo

[Tối ưu thiết kế có mô phỏng vật lý và phối hợp tác tử](./02-toi-uu-thiet-ke-co-mo-phong-vat-ly-va-phoi-hop-tac.md) sẽ mở rộng từ tối ưu hàm và mô hình thay thế sang thiết kế có mô phỏng vật lý cùng phối hợp tác tử.
