---
id: "nmkhdl--02"
title: "Hướng tìm kiếm tri thức và hướng tạo sản phẩm"
description: "Phân biệt quy trình tìm tri thức với quy trình tạo sản phẩm dữ liệu, và chọn cách phù hợp cho một bài toán cụ thể."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "quy-trinh-du-lieu", "hoc-may", "he-goi-y"]
objectives:
  - "Giải thích các bước của hướng tìm kiếm tri thức và hướng tạo sản phẩm."
  - "So sánh mục tiêu, đầu ra và điểm kết thúc của hai hướng làm việc."
  - "Phân biệt mô tả, phân nhóm, hệ gợi ý và dự đoán qua ví dụ."
  - "Vận dụng quy trình phù hợp để phác thảo một giải pháp dữ liệu."
prerequisites:
  - "Khoa học dữ liệu là gì và các bước của dự án"
assessment: true
---

# Hướng tìm kiếm tri thức và hướng tạo sản phẩm

> [!SUMMARY] Tóm tắt nhanh
> Một dự án dữ liệu có thể tập trung tìm ra hiểu biết từ dữ liệu hoặc xây dựng một chức năng được dùng lặp lại trong sản phẩm. Phân biệt hai hướng giúp chọn đúng quy trình, đầu ra và cách đánh giá.

## 1. Tổng quan

Sau khi hiểu khoa học dữ liệu và các bước chung của một dự án, ta cần thấy rằng các dự án không cùng nhắm đến một loại kết quả. Có dự án chủ yếu tìm lời giải cho câu hỏi như khách hàng thường rời bỏ ở thời điểm nào; có dự án đưa mô hình vào dịch vụ để dự đoán cho từng trường hợp mới. Hướng thứ nhất nhấn mạnh khám phá tri thức và hỗ trợ quyết định, còn hướng thứ hai nhấn mạnh việc tạo ra sản phẩm hoặc quy trình vận hành được. Cả hai đều cần hiểu bài toán, dữ liệu và đánh giá kết quả; khác biệt nằm ở trọng tâm và tiêu chí hoàn tất.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước của hướng tìm kiếm tri thức và hướng tạo sản phẩm.
- [ ] So sánh mục tiêu, đầu ra và điểm kết thúc của hai hướng làm việc.
- [ ] Phân biệt mô tả, phân nhóm, hệ gợi ý và dự đoán qua ví dụ.
- [ ] Vận dụng quy trình phù hợp để phác thảo một giải pháp dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bài trước: [Khoa học dữ liệu là gì và các bước của dự án](./01-khoa-hoc-du-lieu-la-gi-va-cac-buoc-cua-du-an.md).

Bạn nên nhớ cách một dự án bắt đầu từ câu hỏi hoặc nhu cầu, rồi làm việc với dữ liệu để tạo kết quả có ích. Phần này tiếp nối [Khoa học dữ liệu là gì và các bước của dự án](./01-khoa-hoc-du-lieu-la-gi-va-cac-buoc-cua-du-an).

Hai khái niệm cần nhớ: dữ liệu thô thường phải được kiểm tra, làm sạch và chuyển đổi trước khi phân tích; kết quả phân tích chỉ hữu ích khi gắn với một quyết định hoặc nhu cầu cụ thể.

## 4. Thử đoán trước

1. Nếu nhóm phân tích chỉ cần tìm nguyên nhân doanh thu giảm, có nhất thiết phải đưa mô hình lên hệ thống trực tuyến không?
2. Một mô hình dự đoán tốt nhưng không có cách sử dụng trong công việc hằng ngày đã là sản phẩm hoàn chỉnh chưa?
3. Vì sao thời gian chuẩn bị dữ liệu có thể chiếm phần lớn công sức của dự án?

## 5. Kiến thức cốt lõi

### 5.1. Hướng tìm kiếm tri thức

**Knowledge discovery** (tìm kiếm tri thức) là hướng làm việc dùng dữ liệu để nhận ra mẫu, kiểm tra giả thuyết và cung cấp căn cứ cho quyết định. Quy trình thường đi từ thu thập dữ liệu, xử lý, trực quan hóa và hiểu dữ liệu, đến phân tích, kiểm định giả thuyết hoặc dùng học máy, rồi đưa kết quả vào quyết định chính sách hay chiến lược kinh doanh.

Trực quan hóa giúp phát hiện xu hướng, điểm bất thường hoặc câu hỏi cần kiểm tra tiếp. Phân tích và mô hình hóa có thể kiểm tra những giả thuyết đó. Đầu ra thường là kết luận, báo cáo, hiểu biết mới hoặc khuyến nghị; không nhất thiết là một phần mềm chạy liên tục.

```mermaid
flowchart LR
A["Thu thập dữ liệu"] --> B["Xử lý dữ liệu"]
B --> C["Trực quan hóa và hiểu"]
C --> D["Phân tích và kiểm định"]
D --> E["Ra quyết định"]
```

Theo tài liệu khóa học, khoảng 70–90% thời gian trong hướng này dành cho thu thập, xử lý và trực quan hóa dữ liệu. Đây là con số mô tả trong tài liệu khóa học, không phải định luật áp dụng cho mọi dự án. Tỷ lệ thực tế thay đổi theo chất lượng dữ liệu, quy mô và yêu cầu.

### 5.2. Hướng tạo sản phẩm

**Product-oriented data science** (khoa học dữ liệu hướng tạo sản phẩm) bắt đầu từ nhu cầu kinh doanh và hướng tới chức năng có thể sử dụng trong thực tế. Quy trình thường gồm: hiểu bài toán kinh doanh (**business understanding**), chọn cách phân tích (**analytic approach**), xác định yêu cầu dữ liệu (**data requirements**), thu thập (**data collection**), tìm hiểu dữ liệu (**data understanding**), chuẩn bị dữ liệu (**data preparation**), mô hình hóa (**modeling**), đánh giá (**evaluation**), triển khai (**deployment**) và thu nhận phản hồi (**feedback**).

Các bước không phải lúc nào cũng diễn ra một chiều. Chẳng hạn, khi đánh giá thấy dữ liệu hiện có không đủ đại diện, nhóm có thể quay lại xác định yêu cầu hoặc bổ sung nguồn thu thập. Sau triển khai, phản hồi giúp điều chỉnh mô hình, giao diện hoặc cả cách xác định bài toán.

### 5.3. Hai hướng khác nhau ở trọng tâm

| Khía cạnh | Tìm kiếm tri thức | Tạo sản phẩm |
|---|---|---|
| Câu hỏi dẫn đường | Dữ liệu cho biết điều gì? | Chức năng nào giải quyết nhu cầu? |
| Kết quả chính | Hiểu biết, kết luận, căn cứ quyết định | Mô hình hoặc chức năng được tích hợp và sử dụng |
| Điểm nhấn | Khám phá, giải thích, kiểm định | Độ phù hợp, vận hành, đánh giá và phản hồi |
| Khi nào dừng | Khi có đủ căn cứ trả lời câu hỏi | Khi giải pháp được triển khai và có thể cải tiến |

Hai hướng có thể cùng xuất hiện trong một dự án. Khám phá ban đầu có thể giúp xác định chức năng; sản phẩm sau khi triển khai lại tạo dữ liệu mới để tiếp tục tìm hiểu.

### 5.4. Nguồn dữ liệu và việc có thể làm

Dữ liệu có thể đến từ mạng xã hội như Facebook và Twitter, tin nhắn di động như SMS hoặc ứng dụng nhắn tin, website và dịch vụ trực tuyến, cũng như thiết bị Internet vạn vật (**Internet of Things**, IoT) và cảm biến. Nguồn phù hợp phụ thuộc vào câu hỏi, quyền truy cập và mục đích sử dụng.

Từ dữ liệu, nhóm có thể trực quan hóa để nhìn rõ đặc điểm; phân khúc khách hàng theo hành vi hoặc sở thích; xây dựng hệ gợi ý dựa trên lịch sử; hoặc dự đoán xu hướng hay giá trị tương lai. Không phải cứ có dữ liệu là nên dùng mô hình phức tạp: đôi khi một bảng tổng hợp hoặc biểu đồ trả lời câu hỏi tốt hơn.

### 5.5. Mô tả và phân nhóm

**Data description** (mô tả dữ liệu) tóm tắt dữ liệu và chỉ ra đặc tính chính để người đọc dễ hiểu. Phân tích dữ liệu thăm dò (**exploratory data analysis**, EDA) có thể xem trung bình, độ lệch chuẩn, trung vị và mode (giá trị xuất hiện nhiều nhất), kết hợp biểu đồ và đồ thị. Mỗi số đo nhìn một khía cạnh khác nhau; chẳng hạn trung vị ít bị kéo bởi một giá trị cực lớn hơn trung bình.

**Clustering** (phân nhóm dữ liệu) gom các bản ghi có thuộc tính tương tự vào cùng cụm. Đây là cách học không giám sát (**unsupervised learning**), vì thuật toán không cần nhãn đúng có sẵn cho từng bản ghi. Mục tiêu có thể là phát hiện các nhóm hành vi và từ đó học ra đặc tính hữu ích mới. Cụm là kết quả dựa trên thuộc tính và cách đo tương đồng đã chọn; không tự động chứng minh rằng các nhóm có ý nghĩa cố định ngoài đời.

### 5.6. Hệ gợi ý, luật kết hợp và dự đoán

**Recommendation system** (hệ gợi ý) đưa ra đề xuất dựa trên dữ liệu lịch sử và sở thích cá nhân. Một cách tiếp cận là **association rule** (luật kết hợp): tìm những liên hệ thường gặp giữa các bản ghi, ví dụ các sản phẩm thường được mua cùng nhau. Khai thác luật kết hợp thường thuộc học không giám sát, vì ta tìm mẫu đồng xuất hiện thay vì dự đoán một nhãn mục tiêu đã biết. Mối liên hệ không tự chứng minh quan hệ nhân quả.

**Prediction** (dự đoán) là ước lượng giá trị của một thuộc tính dựa trên dữ liệu đã có. Ta dùng tri thức rút ra từ các bản ghi hiện có để ước lượng thuộc tính cho bản ghi mới hoặc trường hợp chưa biết. Học có giám sát (**supervised learning**) thường được dùng khi có dữ liệu đã biết kết quả để học cách dự đoán. Ví dụ, nếu có nhãn “có rời bỏ” hoặc “không rời bỏ”, mô hình có thể học để dự đoán nhãn cho khách hàng mới. Dự đoán không đồng nghĩa với biết chắc tương lai.

## 6. Giải thích chi tiết

Hướng tìm kiếm tri thức phù hợp khi câu hỏi còn mở và cần hiểu điều gì đang xảy ra. Nhóm có thể bắt đầu bằng mô tả, nhìn phân phối và mối liên hệ, rồi mới đặt giả thuyết. Nếu mục tiêu là ra quyết định, kết quả cần thể hiện mức độ bất định và giới hạn dữ liệu, thay vì biến tương quan thành lời khẳng định nguyên nhân.

Hướng tạo sản phẩm phù hợp khi có nhu cầu lặp lại trong quy trình, như xếp hạng đề xuất hoặc dự đoán nguy cơ cho từng hồ sơ. Khi đó, độ chính xác của mô hình chỉ là một phần. Còn cần xem dữ liệu có sẵn đúng lúc không, kết quả có thể tích hợp không, ai chịu trách nhiệm xử lý khi hệ thống sai, và phản hồi sẽ được dùng ra sao.

> [!TIP] Bám sát nhu cầu
> Trước khi chọn thuật toán, viết rõ ai sẽ dùng kết quả, họ cần quyết định hay hành động gì, và dữ liệu nào có thể hỗ trợ hành động đó.

> [!WARNING] Không tuyệt đối hóa
> Một mẫu trong dữ liệu lịch sử có thể phản ánh cách thu thập hoặc thiên lệch sẵn có. Hãy kiểm tra chất lượng và bối cảnh trước khi biến kết quả thành chính sách hay tự động hóa.

> [!NOTE] Quy trình lặp lại
> Các quy trình là bản đồ để tổ chức công việc. Khi phát hiện thiếu dữ liệu, sai giả định hoặc phản hồi mới, nhóm có thể quay lại bước trước và cập nhật giải pháp.

Trong ví dụ chứng khoán, hướng tìm tri thức bắt đầu bằng việc lấy giá cổ phiếu và khối lượng giao dịch từ các sàn. Sau đó cần làm sạch dữ liệu, điều chỉnh giá theo chia cổ tức, trực quan hóa giá và khối lượng để xem xu hướng, rồi phân tích, kiểm định giả thuyết hoặc dùng mô hình như hồi quy tuyến tính hay học sâu để dự đoán xu hướng giá tương lai. Kết quả có thể hỗ trợ quyết định mua hoặc bán. Tuy nhiên, dự báo là căn cứ chứ không phải cam kết về diễn biến tương lai; quyết định còn phụ thuộc mục tiêu và rủi ro của người sử dụng.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn giảm tình trạng khách rời trang mà không mua hàng, đồng thời muốn đưa gợi ý sản phẩm phù hợp hơn.

1. **Tách nhu cầu:** câu hỏi “khách rời ở bước nào và có điểm chung gì?” là tìm kiếm tri thức. Chức năng “gợi ý sản phẩm cho lượt truy cập tiếp theo” là hướng tạo sản phẩm.
2. **Xác định dữ liệu:** có thể xem log website, lịch sử đơn hàng và lựa chọn sản phẩm. Cần kiểm tra định danh, thời điểm và ý nghĩa các trường để tránh nối nhầm lượt truy cập với khách hàng.
3. **Khám phá:** mô tả số bước trong hành trình và trực quan hóa tỷ lệ tiếp tục giữa các bước. Phân nhóm hành vi có thể cho thấy những nhóm phiên truy cập tương tự; các cụm cần được diễn giải, không mặc định là nhóm khách hàng thật.
4. **Đề xuất giải pháp:** luật kết hợp có thể tìm sản phẩm hay xuất hiện cùng nhau để hỗ trợ gợi ý. Nếu muốn dự đoán một khách hàng có mua hay không, cần dữ liệu có nhãn kết quả và có thể dùng học có giám sát.
5. **Đánh giá và đưa vào dùng:** kiểm tra mô hình theo tiêu chí phù hợp với nhu cầu, rồi tích hợp chức năng và theo dõi phản hồi. Nếu người dùng thấy đề xuất không hữu ích hoặc dữ liệu thay đổi, cần xem lại cách thu thập, đặc trưng và mô hình.

Lý do chia thành hai hướng là báo cáo về hành trình khách hàng có thể đã trả lời câu hỏi phân tích, trong khi chức năng gợi ý chỉ hoàn tất khi được dùng trong sản phẩm và được cải thiện dựa trên phản hồi.

## 8. Thực hành

Giả sử một thư viện trực tuyến muốn hiểu độc giả thường đọc những thể loại nào cùng nhau, đồng thời tạo khu vực đề xuất sách. Hãy viết một phác thảo ngắn, phân biệt phần tìm tri thức với phần tạo sản phẩm.

- [ ] Nêu câu hỏi phân tích và người dùng kết quả.
- [ ] Chọn ít nhất hai nguồn dữ liệu có thể phù hợp.
- [ ] Mô tả cách tóm tắt dữ liệu hoặc tìm nhóm/luật kết hợp.
- [ ] Nêu dữ liệu đầu vào và kết quả mong đợi của chức năng gợi ý.
- [ ] Viết một cách đánh giá và một loại phản hồi cần theo dõi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể phân tích lịch sử mượn hoặc xem sách để tìm thể loại và cặp sách thường xuất hiện cùng nhau; trước hết kiểm tra mã sách, thời điểm và dữ liệu thiếu. Đây là phần tìm kiếm tri thức, đầu ra có thể là mô tả hành vi và các luật kết hợp để nhóm thư viện xem xét. Phần tạo sản phẩm dùng lịch sử đọc của người dùng để xếp hạng một số sách gợi ý, sau đó đánh giá bằng tiêu chí phù hợp với mục tiêu dịch vụ và phản hồi của độc giả. Cần lưu ý một sách được xem không có nghĩa là người đọc thích hoặc đã đọc hết sách đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tìm kiếm tri thức với triển khai mô hình** — tìm tri thức có thể kết thúc bằng kết luận hoặc khuyến nghị; triển khai là bước đưa giải pháp vào sử dụng.
- **Nhầm phân nhóm với phân loại có nhãn** — phân nhóm tìm cấu trúc tương đồng không cần nhãn; phân loại học từ các nhãn đã biết.
- **Nhầm luật kết hợp với quan hệ nhân quả** — hai sản phẩm thường được mua cùng nhau không chứng minh một sản phẩm làm phát sinh nhu cầu mua sản phẩm kia.
- **Nhầm dự đoán với sự chắc chắn** — dự đoán ước lượng một giá trị chưa biết dựa trên dữ liệu, nên có sai số và giới hạn.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả bằng lời của bạn đường đi từ dữ liệu thô đến quyết định trong hướng tìm kiếm tri thức.
2. Vì sao một sản phẩm dữ liệu cần đánh giá sau khi triển khai?
3. Hãy nêu điểm khác nhau giữa phân nhóm và dự đoán có giám sát.
4. Hãy giải thích vì sao một luật “mua cùng nhau” chưa chứng minh nguyên nhân.

## 11. Câu hỏi ôn tập

### Câu 1

Trong hướng tìm kiếm tri thức, bước nào thường theo sau việc xử lý dữ liệu để giúp nhận ra xu hướng?

A. Triển khai mô hình vào sản phẩm  
B. Trực quan hóa và hiểu dữ liệu  
C. Thu nhận phản hồi sau triển khai  
D. Chọn giao diện cho người dùng  

**Đáp án:** B. **Giải thích:** Trực quan hóa giúp quan sát xu hướng sau khi dữ liệu được xử lý; các lựa chọn khác thuộc mối quan tâm sản phẩm hoặc không phải bước kế tiếp trong chuỗi này.

### Câu 2

Điều gì mô tả đúng điểm kết thúc thường thấy của hướng tạo sản phẩm?

A. Chỉ cần tạo một biểu đồ dễ đọc cho nhóm phân tích  
B. Có một tập dữ liệu lớn hơn tập dữ liệu ban đầu  
C. Đã tìm được một luật kết hợp giữa hai mặt hàng  
D. Giải pháp được đưa vào dùng và có thể nhận phản hồi để cải tiến  

**Đáp án:** D. **Giải thích:** Hướng sản phẩm cần đưa chức năng vào sử dụng và theo dõi phản hồi; biểu đồ, dữ liệu hay luật có thể là thành phần nhưng chưa đảm bảo đã có sản phẩm.

### Câu 3

Một nhóm muốn khám phá các nhóm bản ghi có thuộc tính tương tự nhưng chưa có nhãn cho từng bản ghi. Cách tiếp cận nào phù hợp nhất?

A. Phân nhóm bằng học không giám sát  
B. Hồi quy có giám sát với nhãn kết quả  
C. Triển khai hệ thống thu thập phản hồi  
D. Dùng trung bình thay cho mọi phân tích  

**Đáp án:** A. **Giải thích:** Phân nhóm tìm cấu trúc tương đồng mà không cần nhãn; hồi quy cần biến kết quả đã biết và các lựa chọn khác không giải quyết trực tiếp yêu cầu.

### Câu 4

Một cửa hàng thấy hai sản phẩm thường xuất hiện cùng trong đơn hàng. Nhận định nào đúng về luật kết hợp? (chọn nhiều)

A. Đây là bằng chứng chắc chắn sản phẩm thứ nhất gây ra nhu cầu mua sản phẩm thứ hai.  
B. Đây có thể là mẫu đồng xuất hiện để cân nhắc trong hệ gợi ý.  
C. Có thể khai thác mẫu này theo hướng học không giám sát.  
D. Muốn tìm mẫu như vậy bắt buộc phải có nhãn “sẽ mua” cho mọi khách hàng.  

**Đáp án:** B, C. **Giải thích:** Luật kết hợp tìm sự liên hệ giữa các mặt hàng và thường không cần nhãn mục tiêu; đồng xuất hiện không chứng minh nhân quả.

### Câu 5

Đúng hay sai: Hướng tìm kiếm tri thức theo tài liệu khóa học dành khoảng 70–90% thời gian cho thu thập, xử lý và trực quan hóa dữ liệu, và tỷ lệ này là quy luật cố định cho mọi dự án.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khoảng 70–90% là con số được nêu trong tài liệu khóa học, không phải quy luật cố định; thời lượng thay đổi theo dự án.

### Câu 6

Một nhóm cần mô tả nhanh đặc điểm dữ liệu về thời gian chờ. Hãy nêu hai cách mô tả dữ liệu và giải thích ngắn cách chúng bổ sung cho nhau.

**Đáp án:** Có thể tính trung bình và trung vị, rồi xem biểu đồ phân phối. Trung bình tóm tắt mức trung tâm nhưng có thể bị giá trị cực lớn kéo lệch, còn trung vị cho biết điểm giữa và biểu đồ giúp nhìn hình dạng phân phối.

### Câu 7

Trong ví dụ chứng khoán, hãy kể các bước chính từ thu thập đến ra quyết định và nêu một giới hạn khi dùng dự đoán giá.

**Đáp án:** Thu thập giá và khối lượng giao dịch, làm sạch và điều chỉnh giá theo chia cổ tức, trực quan hóa để xem xu hướng, phân tích hoặc dùng mô hình dự đoán rồi cân nhắc quyết định mua bán. Dự đoán có thể sai và không bảo đảm diễn biến tương lai.

## 12. Tóm tắt kiến thức

- Hướng tìm kiếm tri thức đưa dữ liệu qua xử lý, trực quan hóa, phân tích và kiểm định để hỗ trợ quyết định.
- Hướng tạo sản phẩm đi từ nhu cầu kinh doanh đến dữ liệu, mô hình, đánh giá, triển khai và phản hồi.
- Mô tả tóm tắt dữ liệu; phân nhóm gom các bản ghi tương tự mà không cần nhãn.
- Hệ gợi ý có thể dùng luật kết hợp; đồng xuất hiện không đồng nghĩa với nhân quả.
- Dự đoán ước lượng thuộc tính chưa biết từ dữ liệu đã có, thường dựa trên học có giám sát khi có nhãn.

## 13. Tài liệu tham khảo

1. Ghi chú học của khóa Nhập môn khoa học dữ liệu.
2. Knowledge Discovery in Databases; Exploratory Data Analysis; Association Rule Learning.

## 14. Bài học tiếp theo

Tiếp tục với [Dữ liệu lớn: các đặc trưng chữ V và đạo đức](./03-du-lieu-lon-cac-dac-trung-chu-v-va-dao-duc.md) để mở rộng góc nhìn từ quy trình dự án sang đặc điểm và trách nhiệm khi làm việc với dữ liệu lớn.
