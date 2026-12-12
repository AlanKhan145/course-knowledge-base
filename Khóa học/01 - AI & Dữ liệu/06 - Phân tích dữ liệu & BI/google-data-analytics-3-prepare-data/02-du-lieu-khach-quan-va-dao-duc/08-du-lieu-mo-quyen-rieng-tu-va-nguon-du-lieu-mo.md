---
id: "gda-prepare--17"
title: "Dữ liệu mở, dữ liệu bên thứ ba, PII và các nguồn dữ liệu mở"
description: "Phân biệt dữ liệu mở, dữ liệu bên thứ ba và PII, đồng thời đánh giá cách tìm và sử dụng nguồn dữ liệu công khai có trách nhiệm."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "du-lieu-mo", "quyen-rieng-tu"]
objectives:
  - "Giải thích tiêu chuẩn, lợi ích và trách nhiệm khi sử dụng dữ liệu mở."
  - "Phân biệt dữ liệu bên thứ ba với thông tin nhận dạng cá nhân (PII)."
  - "Đánh giá rủi ro quyền riêng tư trước khi kết hợp hoặc công khai dữ liệu."
  - "Liệt kê đặc điểm của năm nguồn tìm kiếm và truy cập dữ liệu mở được giới thiệu."
prerequisites:
  - "Dữ liệu mở: khái niệm, tiêu chuẩn, lợi ích và thách thức"
assessment: true
---

# Dữ liệu mở, dữ liệu bên thứ ba, PII và các nguồn dữ liệu mở

> [!SUMMARY] Tóm tắt nhanh
> Bài học nối các tiêu chuẩn dữ liệu mở với trách nhiệm bảo vệ quyền riêng tư, nhất là khi dữ liệu có liên quan đến cá nhân. Bạn cũng sẽ nhận biết dữ liệu bên thứ ba và chọn nơi phù hợp để tìm bộ dữ liệu công khai.

## 1. Tổng quan

Dữ liệu mở có thể giúp công chúng kiểm tra hoạt động của tổ chức, hỗ trợ nghiên cứu và cải thiện quyết định. Tuy vậy, công khai dữ liệu không có nghĩa là mọi thông tin đều an toàn để chia sẻ. Dữ liệu từ bên thứ ba, đặc biệt khi gắn với thông tin nhận dạng cá nhân, có thể tạo rủi ro cho người được mô tả. Bài này tiếp nối bài [Dữ liệu mở: khái niệm, tiêu chuẩn, lợi ích và thách thức](./07-du-lieu-mo-khai-niem-tieu-chuan-va-thach-thuc.md), chuyển trọng tâm sang quyền riêng tư, trách nhiệm sử dụng và các nguồn dữ liệu mở.

## 2. Mục tiêu học tập

- [ ] Giải thích tiêu chuẩn, lợi ích và trách nhiệm khi sử dụng dữ liệu mở.
- [ ] Phân biệt dữ liệu bên thứ ba với thông tin nhận dạng cá nhân (PII).
- [ ] Đánh giá rủi ro quyền riêng tư trước khi kết hợp hoặc công khai dữ liệu.
- [ ] Liệt kê đặc điểm của năm nguồn tìm kiếm và truy cập dữ liệu mở được giới thiệu.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại bài [Dữ liệu mở: khái niệm, tiêu chuẩn, lợi ích và thách thức](./07-du-lieu-mo-khai-niem-tieu-chuan-va-thach-thuc.md). Hai ý cần nhớ là dữ liệu mở cho phép công chúng truy cập và tái sử dụng theo điều khoản mở; dữ liệu đáng tin cậy vẫn cần được đánh giá về nguồn gốc, chất lượng và mục đích sử dụng. Quyền truy cập rộng rãi không tự động xóa bỏ nghĩa vụ bảo vệ quyền riêng tư.

## 4. Thử đoán trước

1. Một tập dữ liệu có thể tải miễn phí nhưng cấm tái phân phối. Tập đó đã đáp ứng đầy đủ tinh thần dữ liệu mở chưa?
2. Nếu một công ty quảng cáo thu thập hành vi duyệt web của bạn, dữ liệu đó có thể là dữ liệu bên thứ ba không?
3. Vì sao một bảng không chứa tên vẫn có thể khiến một người bị nhận diện?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu mở gắn với đạo đức và trách nhiệm

**Open data** (dữ liệu mở) trong phân tích dữ liệu là dữ liệu được cung cấp để mọi người có thể truy cập, sử dụng và chia sẻ miễn phí theo điều khoản sử dụng mở. Đây cũng là một phần của đạo đức dữ liệu: tổ chức cung cấp dữ liệu cần có trách nhiệm với công chúng và đồng thời tôn trọng quyền riêng tư.

Dữ liệu mở không chỉ là một nút tải xuống. Người dùng cần biết dữ liệu được cấp phép ra sao, phạm vi sử dụng nào được cho phép và liệu việc công khai có thể gây hại cho cá nhân hay không.

### 5.2. Ba tiêu chuẩn của dữ liệu mở

Một bộ dữ liệu mở cần đáp ứng ba điểm sau:

1. **Có sẵn và có thể truy cập:** dữ liệu được cung cấp cho công chúng dưới dạng tập dữ liệu hoàn chỉnh, có thể truy cập được.
2. **Điều khoản sử dụng mở:** người dùng có thể tái sử dụng và phân phối lại mà không gặp rào cản không phù hợp.
3. **Cho phép tham gia chung:** bất kỳ ai cũng có quyền sử dụng, tái sử dụng và phân phối lại, không phân biệt lĩnh vực, cá nhân hay nhóm.

Vì thế, chỉ công khai một bản tóm tắt hoặc đặt điều kiện loại trừ một nhóm người dùng có thể không đáp ứng các tiêu chuẩn này.

### 5.3. Công khai đến đâu là phù hợp?

Cuộc tranh luận về dữ liệu mở xoay quanh việc loại dữ liệu nào nên được chia sẻ và lợi ích công chúng nhận được từ việc đó. Dữ liệu về hoạt động của tổ chức có thể giúp tăng minh bạch và trách nhiệm giải trình. Ngược lại, dữ liệu nhạy cảm cần được bảo vệ để tránh xâm phạm quyền riêng tư.

| Cân nhắc | Có thể ủng hộ công khai | Cần thận trọng |
|---|---|---|
| Mục đích | Tăng minh bạch, hỗ trợ nghiên cứu và quyết định | Có thể gây tổn hại hoặc tiết lộ đời tư |
| Nội dung | Thông tin tổng hợp về hoạt động hay xu hướng | PII hoặc tổ hợp chi tiết có thể nhận diện người |
| Quyết định | Cân nhắc lợi ích công cộng và cách truy cập | Giảm thiểu rủi ro lộ thông tin nhạy cảm |

Không có một câu trả lời tự động chỉ dựa vào việc dữ liệu đã có trên mạng. Cần cân nhắc nội dung, cách kết hợp và hậu quả đối với người liên quan.

### 5.4. Lợi ích và trách nhiệm khi dùng dữ liệu mở

Các cơ sở dữ liệu mở đáng tin cậy có thể được sử dụng và chia sẻ rộng rãi. Điều này hỗ trợ hợp tác khoa học và giúp tiến bộ nghiên cứu nhanh hơn. Khi kết hợp dữ liệu mở với những bộ dữ liệu khác, nhà phân tích có thể tạo thêm giá trị cho phân tích và quyết định.

Khả năng kết hợp cũng làm tăng trách nhiệm. Những trường dữ liệu tưởng như vô danh, khi ghép với dữ liệu khác, có thể làm lộ danh tính hoặc hoàn cảnh của một người. Với dữ liệu liên quan đến cá nhân, cần cân bằng lợi ích công cộng với bảo mật thông tin cá nhân và giảm thiểu rủi ro trước khi công khai hay chia sẻ.

### 5.5. Dữ liệu bên thứ ba và PII

**Third-party data** (dữ liệu bên thứ ba) là dữ liệu được thu thập bởi một thực thể không có mối quan hệ trực tiếp với cá nhân mà dữ liệu mô tả. Ví dụ, một công ty quảng cáo có thể thu thập hành vi người dùng trên nhiều trang web để lập hồ sơ đối tượng. Mục tiêu có thể là hiểu người dùng và nhắm mục tiêu quảng cáo.

**Personally identifiable information (PII)** (thông tin nhận dạng cá nhân) là thông tin có thể nhận diện một cá nhân, trực tiếp hoặc trong một số trường hợp khi kết hợp với thông tin khác. Ví dụ gồm địa chỉ, thông tin thẻ tín dụng, số an sinh xã hội và hồ sơ y tế. PII cần được bảo vệ nghiêm ngặt để tránh rủi ro cho cá nhân.

Hai khái niệm này trả lời hai câu hỏi khác nhau: “Ai thu thập dữ liệu?” và “Dữ liệu có thể nhận diện cá nhân không?”. Một bộ dữ liệu bên thứ ba có thể chứa PII, nhưng không phải mọi dữ liệu bên thứ ba đều có PII; tương tự, PII có thể được một tổ chức có quan hệ trực tiếp thu thập.

### 5.6. Năm nguồn dữ liệu mở

Các nguồn dưới đây có phạm vi và cách tìm kiếm khác nhau. Mô tả nêu đúng chức năng được giới thiệu, không thay thế việc kiểm tra giấy phép, chất lượng và thời điểm cập nhật của từng bộ dữ liệu.

- **Data.gov:** một trong những nguồn dữ liệu toàn diện nhất của Hoa Kỳ; cung cấp dữ liệu và công cụ cho nghiên cứu, phát triển ứng dụng web và di động, cũng như thiết kế trực quan hóa dữ liệu.
- **U.S. Census Bureau:** nguồn thông tin nhân khẩu học từ chính quyền liên bang, tiểu bang và địa phương, cùng thông tin từ các thực thể thương mại tại Hoa Kỳ.
- **Open Data Network:** nền tảng tìm kiếm dữ liệu với bộ lọc nâng cao; bao quát tài chính, an toàn công cộng, cơ sở hạ tầng, nhà ở và phát triển.
- **Google Cloud Public Datasets:** chương trình cung cấp quyền truy cập vào nhiều bộ dữ liệu công khai đã được nạp sẵn vào BigQuery.
- **Dataset Search:** công cụ tìm kiếm chuyên biệt giúp tìm các bộ dữ liệu khác nhau.

### 5.7. Quy trình cân nhắc trước khi chia sẻ

```mermaid
flowchart TD
    A["Xác định mục đích sử dụng"] --> B["Kiểm tra điều khoản mở"]
    B --> C["Tìm PII và chi tiết nhạy cảm"]
    C --> D["Đánh giá khả năng kết hợp dữ liệu"]
    D --> E["Cân bằng lợi ích và rủi ro"]
    E --> F["Chia sẻ với biện pháp phù hợp"]
```

Quy trình này nhắc người phân tích xem xét cả quyền sử dụng lẫn ảnh hưởng tới người được mô tả. Nếu phát hiện PII hoặc nguy cơ tái nhận diện, cần hạn chế truy cập, loại bỏ hoặc giảm độ chi tiết phù hợp, hay không công khai dữ liệu đó.

## 6. Giải thích chi tiết

Một tổ chức có thể muốn công khai dữ liệu để cộng đồng nghiên cứu và đánh giá hoạt động của mình. Lợi ích này chỉ có ý nghĩa khi công chúng có thể truy cập dữ liệu đủ đầy và sử dụng theo điều khoản rõ ràng. Dữ liệu không có điều khoản tái sử dụng có thể gây nhầm lẫn: tải được không đồng nghĩa được phép chia sẻ lại.

Quyền riêng tư đặt ra giới hạn đạo đức đối với công khai. PII như địa chỉ hoặc thông tin thẻ tín dụng có thể gây tổn thất nếu bị lộ. Hồ sơ y tế và số định danh nhạy cảm cũng cần được bảo vệ nghiêm ngặt. Kể cả khi các trường nhận diện trực tiếp được bỏ đi, ghép dữ liệu vẫn có thể làm người nào đó trở nên dễ nhận ra. Do đó, cân nhắc dữ liệu ở dạng riêng lẻ thôi là chưa đủ.

> [!TIP] Mẹo
> Trước khi kết hợp hai bộ dữ liệu, hãy hỏi: “Một người có thể bị nhận ra nhờ tổ hợp các trường này không?” Thử xem xét các trường địa điểm, thời gian, nhóm tuổi và đặc điểm hiếm cùng nhau.

Có một đánh đổi thực tế: dữ liệu càng chi tiết thì có thể càng hữu ích cho phân tích, nhưng rủi ro riêng tư cũng có thể tăng. Nhà phân tích cần biết mục đích, người dùng dự kiến, điều khoản sử dụng và mức độ nhạy cảm trước khi quyết định. Nếu có thể đạt mục tiêu bằng dữ liệu tổng hợp hoặc ít chi tiết hơn, đó có thể là lựa chọn giảm rủi ro.

> [!WARNING] Cảnh báo
> “Đã công khai” không có nghĩa là “được phép dùng cho mọi mục đích” hoặc “không còn rủi ro”. Hãy kiểm tra điều khoản và xem xét tác động tới cá nhân trước khi tải, kết hợp hay chia sẻ dữ liệu.

Dữ liệu bên thứ ba cần được xem xét thêm về cách thu thập và mục đích sử dụng. Việc bên thu thập không có quan hệ trực tiếp với cá nhân có thể khiến người dùng khó biết dữ liệu của mình đang được dùng để lập hồ sơ hay nhắm quảng cáo. Khi dùng dữ liệu loại này, cần xác định rõ dữ liệu mô tả ai, có PII hay không và liệu mục đích phân tích có phù hợp.

> [!NOTE] Ghi chú
> Dữ liệu mở có thể hỗ trợ minh bạch và hợp tác khoa học; bảo vệ quyền riêng tư là điều kiện để việc chia sẻ có trách nhiệm, không phải một bước tùy chọn sau phân tích.

Các nguồn dữ liệu cũng khác nhau về chức năng. Data.gov và U.S. Census Bureau tập trung vào dữ liệu Hoa Kỳ nhưng mô tả hai phạm vi khác nhau; Open Data Network giúp tìm theo nhiều chủ đề và bộ lọc; Google Cloud Public Datasets hỗ trợ truy cập bộ dữ liệu đã nạp vào BigQuery; Dataset Search giúp định vị bộ dữ liệu trên nhiều chủ đề. Nguồn nào cũng cần được kiểm tra riêng về giấy phép, phạm vi, đơn vị đo, định nghĩa trường và độ phù hợp với câu hỏi phân tích.

## 7. Ví dụ minh họa

Giả sử một nhóm nghiên cứu muốn khảo sát khả năng tiếp cận phương tiện công cộng ở một thành phố. Nhóm tìm một bảng công khai về vị trí trạm xe và muốn kết hợp với dữ liệu khảo sát của người dân.

1. **Xác định mục đích:** nhóm muốn tìm khu vực có ít điểm dừng để đề xuất cải thiện dịch vụ. Mục tiêu phục vụ quyết định công cộng.
2. **Kiểm tra tính mở:** nhóm đọc điều khoản để biết có thể tái sử dụng và phân phối kết quả hay không. Có thể truy cập miễn phí nhưng vẫn cần hiểu điều kiện tái sử dụng.
3. **Tìm thông tin nhạy cảm:** bảng vị trí trạm không nhất thiết chứa PII. Bảng khảo sát có thể có địa chỉ hoặc thông tin liên hệ, vốn có thể nhận diện người trả lời.
4. **Đánh giá kết hợp:** ghép vị trí chính xác và thời gian đi lại với thông tin khảo sát có thể làm lộ nơi ở hay thói quen của một cá nhân.
5. **Giảm rủi ro:** nhóm loại bỏ thông tin liên hệ, giới hạn độ chi tiết địa điểm hoặc chỉ công bố kết quả tổng hợp nếu phù hợp với mục tiêu.
6. **Quyết định chia sẻ:** nhóm chỉ chia sẻ phần dữ liệu có thể sử dụng theo điều khoản và đã xem xét nguy cơ riêng tư. Lý do là lợi ích phân tích không xóa trách nhiệm bảo vệ người tham gia.

Ví dụ này cho thấy cùng một dự án có thể dùng dữ liệu mở lẫn dữ liệu cá nhân. Quyết định có trách nhiệm cần xem cả quyền tái sử dụng lẫn khả năng nhận diện sau khi kết hợp.

## 8. Thực hành

Bạn được giao tìm dữ liệu để phân tích nhu cầu nhà ở tại một khu vực. Hãy chọn một nguồn trong năm nguồn được giới thiệu, nêu điều cần kiểm tra về quyền sử dụng, rồi đánh giá rủi ro nếu ghép bảng tổng hợp khu vực với hồ sơ khảo sát có địa chỉ.

- [ ] Nêu nguồn dữ liệu phù hợp và chức năng của nguồn đó.
- [ ] Nêu điều khoản hoặc tiêu chuẩn mở cần xác minh.
- [ ] Xác định trường nào có thể là PII.
- [ ] Mô tả một rủi ro do kết hợp dữ liệu và một cách giảm rủi ro.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lựa chọn hợp lý là Open Data Network vì có thể tìm dữ liệu về nhà ở bằng bộ lọc. Cần kiểm tra dữ liệu có sẵn đầy đủ, điều khoản có cho phép tái sử dụng và phân phối lại, và quyền truy cập có mở cho mọi người hay không. Địa chỉ trong hồ sơ khảo sát có thể nhận diện người tham gia. Ghép nó với thông tin nhà ở ở khu vực nhỏ có thể làm lộ nơi ở hoặc hoàn cảnh của cá nhân. Có thể loại bỏ địa chỉ, giảm độ chi tiết địa lý hoặc chỉ công bố thống kê tổng hợp; đồng thời giới hạn sử dụng dữ liệu nhạy cảm theo điều khoản phù hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tải miễn phí với quyền tái sử dụng** — cần đọc điều khoản; quyền truy cập miễn phí không tự chứng minh quyền phân phối lại.
- **Nhầm dữ liệu bên thứ ba với PII** — một khái niệm nói về thực thể thu thập, khái niệm kia nói về khả năng nhận diện cá nhân.
- **Nhầm bỏ tên là đã ẩn danh** — các chi tiết khác hoặc việc ghép bộ dữ liệu có thể khiến cá nhân bị nhận diện.
- **Nhầm dữ liệu công khai là dữ liệu không nhạy cảm** — mức độ công khai không thay thế việc đánh giá quyền riêng tư và tác động.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả ba tiêu chuẩn để một bộ dữ liệu được xem là mở.
2. Giải thích vì sao tổ chức cung cấp dữ liệu mở vẫn có trách nhiệm với quyền riêng tư.
3. Tự nêu một ví dụ phân biệt dữ liệu bên thứ ba với PII.
4. Mô tả cách bạn sẽ kiểm tra rủi ro trước khi kết hợp hai bộ dữ liệu.

## 11. Câu hỏi ôn tập

### Câu 1

Điều nào mô tả đúng một tiêu chuẩn của dữ liệu mở?

A. Chỉ cơ quan nhà nước được phép sử dụng  
B. Có thể truy cập và được cung cấp như một tập dữ liệu hoàn chỉnh  
C. Chỉ được xem trực tuyến, không được tái sử dụng  
D. Người dùng phải thuộc một ngành nghề cụ thể  

**Đáp án:** B. **Giải thích:** dữ liệu cần sẵn có và truy cập được dưới dạng tập dữ liệu hoàn chỉnh. A và D giới hạn nhóm người dùng; C phủ nhận tái sử dụng.

### Câu 2

Dữ liệu do công ty quảng cáo thu thập về hành vi duyệt web của người dùng để lập hồ sơ đối tượng được gọi là gì?

A. Dữ liệu bên thứ ba  
B. Siêu dữ liệu  
C. Dữ liệu sơ cấp do người dùng nhập trực tiếp vào nghiên cứu  
D. Dữ liệu đã ẩn danh chắc chắn  

**Đáp án:** A. **Giải thích:** công ty không có quan hệ trực tiếp với cá nhân trong ví dụ và thu thập hành vi để hiểu người dùng, nhắm mục tiêu quảng cáo. Không thể kết luận dữ liệu đã ẩn danh chỉ từ mô tả.

### Câu 3

Tổ chức nên làm gì khi công khai dữ liệu có liên quan đến cá nhân? (chọn nhiều)

A. Cân nhắc quyền riêng tư và mức độ nhạy cảm  
B. Giả định dữ liệu công khai không thể gây hại  
C. Đánh giá nguy cơ lộ thông tin khi ghép dữ liệu  
D. Cân bằng lợi ích công cộng với bảo mật thông tin cá nhân  

**Đáp án:** A, C, D. **Giải thích:** cần đánh giá quyền riêng tư, khả năng kết hợp và cân bằng lợi ích. B bỏ qua nguy cơ dù dữ liệu đã công khai.

### Câu 4

Thông tin nào là ví dụ về PII cần được bảo vệ nghiêm ngặt?

A. Tổng số trạm xe trong một thành phố  
B. Danh sách chủ đề nghiên cứu phổ biến  
C. Số an sinh xã hội của một cá nhân  
D. Tên các loại biểu đồ trong báo cáo  

**Đáp án:** C. **Giải thích:** số an sinh xã hội là thông tin có thể nhận dạng cá nhân và cần bảo vệ. Các lựa chọn còn lại là thông tin tổng hợp hoặc không nhận diện cá nhân trong cách nêu này.

### Câu 5

Dataset Search được mô tả là công cụ nào?

A. Kho lưu hồ sơ y tế cá nhân  
B. Công cụ tìm kiếm chuyên biệt để tìm các bộ dữ liệu  
C. Phần mềm trực quan hóa bắt buộc cho dữ liệu mở  
D. Cơ sở dữ liệu nhân khẩu học riêng của một thành phố  

**Đáp án:** B. **Giải thích:** Dataset Search là công cụ tìm kiếm chuyên biệt giúp định vị các bộ dữ liệu. Các lựa chọn khác không khớp chức năng được mô tả.

### Câu 6

Phát biểu sau đúng hay sai: nếu dữ liệu đã được đăng công khai thì mọi người có thể dùng dữ liệu cho mọi mục đích mà không cần xem điều khoản.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** dữ liệu công khai không tự động cho phép mọi cách sử dụng. Cần kiểm tra điều khoản mở, mục đích và rủi ro quyền riêng tư.

### Câu 7

Nêu ngắn gọn hai lợi ích của dữ liệu mở và một trách nhiệm cần thực hiện khi dữ liệu liên quan đến cá nhân.

**Đáp án:** Dữ liệu mở đáng tin cậy có thể hỗ trợ hợp tác khoa học, đẩy nhanh nghiên cứu và tăng giá trị phân tích khi được kết hợp phù hợp. Khi dữ liệu liên quan đến cá nhân, cần bảo vệ quyền riêng tư và giảm rủi ro lộ thông tin nhạy cảm.

## 12. Tóm tắt kiến thức

- Dữ liệu mở cần sẵn có, có điều khoản sử dụng mở và cho phép mọi người tham gia sử dụng, tái sử dụng, phân phối lại.
- Công khai có thể tăng minh bạch và hỗ trợ nghiên cứu, nhưng không phải dữ liệu nào cũng nên công khai.
- Dữ liệu bên thứ ba nói về bên thu thập; PII nói về khả năng nhận diện cá nhân.
- Kết hợp dữ liệu có thể tạo giá trị phân tích và đồng thời làm tăng nguy cơ lộ danh tính.
- Data.gov, U.S. Census Bureau, Open Data Network, Google Cloud Public Datasets và Dataset Search có chức năng tìm kiếm hoặc cung cấp dữ liệu khác nhau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate (Coursera).
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp theo, học [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./09-on-tap-module-2.md) để củng cố các khái niệm về dữ liệu khách quan, đáng tin và có đạo đức.
