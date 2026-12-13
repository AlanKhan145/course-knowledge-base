---
id: "gda-rprog--03"
title: "Lập trình là gì: cú pháp, lợi ích và các ngôn ngữ theo lĩnh vực"
description: "Giải thích cách chương trình hướng dẫn máy tính, nhận biết vai trò của cú pháp và chọn ngôn ngữ phù hợp với lĩnh vực."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lap-trinh", "ngon-ngu-lap-trinh"]
objectives:
  - "Giải thích lập trình và cú pháp bằng ví dụ gần gũi."
  - "So sánh mục đích của SQL với ngôn ngữ lập trình đa dụng."
  - "Liệt kê ngôn ngữ thường dùng theo lĩnh vực và nhận diện tài nguyên học."
  - "Vận dụng các mẹo thực hành để chọn hướng học lập trình phù hợp."
prerequisites:
  - "Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R"
assessment: true
---

# Lập trình là gì: cú pháp, lợi ích và các ngôn ngữ theo lĩnh vực

> [!SUMMARY] Tóm tắt nhanh
> Lập trình là viết chỉ dẫn để máy tính thực hiện công việc; cú pháp giúp chỉ dẫn có cấu trúc mà máy hiểu được. Biết các ngôn ngữ phục vụ lĩnh vực nào sẽ giúp bạn chọn công cụ học phù hợp, trong khóa này là R cho phân tích dữ liệu.

## 1. Tổng quan

Trong phân tích dữ liệu, một công việc thường gồm nhiều bước: lấy dữ liệu, kiểm tra, làm sạch, phân tích và trình bày kết quả. Làm bằng mã giúp ghi lại các bước để máy tính thực hiện nhất quán. Bài này nằm sau lần đầu làm quen với dữ liệu Palmer Penguins và biểu đồ phân tán, đồng thời chuẩn bị cho phần so sánh bảng tính, SQL và R. Bạn sẽ hiểu lập trình và cú pháp ở mức nền tảng, sau đó nhìn tổng quan những ngôn ngữ thường gặp ở nhiều lĩnh vực.

## 2. Mục tiêu học tập

- [ ] Giải thích lập trình và cú pháp bằng ví dụ gần gũi.
- [ ] So sánh mục đích của SQL với ngôn ngữ lập trình đa dụng.
- [ ] Liệt kê ngôn ngữ thường dùng theo lĩnh vực và nhận diện tài nguyên học.
- [ ] Vận dụng các mẹo thực hành để chọn hướng học lập trình phù hợp.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Bộ dữ liệu Palmer Penguins và biểu đồ phân tán đầu tiên bằng R](./02-bo-du-lieu-palmer-penguins-va-bieu-do-phan-tan-dau-tien.md). Bạn đã thấy mã có thể yêu cầu máy tính tạo một biểu đồ từ dữ liệu. Hãy nhớ rằng dữ liệu cần được tổ chức và kiểm tra trước khi rút ra kết luận; mã là cách mô tả những thao tác đó thành các bước có thể thực hiện lại.

## 4. Thử đoán trước

1. Nếu một dấu ngoặc bị thiếu trong chỉ dẫn, máy tính có thể hiểu được ý định của người viết không?
2. Công việc cần truy vấn một cơ sở dữ liệu và công việc cần xây dựng ứng dụng có nhất thiết dùng cùng một loại ngôn ngữ không?
3. Nếu bạn thay đổi quy tắc dọn dữ liệu, lợi ích nào có thể có khi các bước được viết thành mã?

## 5. Kiến thức cốt lõi

### 5.1. Lập trình là viết chỉ dẫn

**Programming** (lập trình) là việc viết chỉ dẫn cho máy tính thực hiện một hay nhiều hành động. Con người nêu yêu cầu bằng một ngôn ngữ máy tính có thể xử lý; chương trình diễn đạt yêu cầu thành những bước cụ thể. Nói ngắn gọn, lập trình là viết chỉ dẫn cho máy tính bằng một ngôn ngữ cụ thể.

Giả sử bạn muốn tính tổng doanh thu theo tháng. Thay vì cộng từng dòng bằng tay, bạn có thể mô tả các bước: đọc bảng, xác định cột ngày và doanh thu, nhóm theo tháng, cộng doanh thu từng nhóm. Khi quy trình được mã hóa, máy tính có thể lặp lại các bước đó trên dữ liệu phù hợp.

### 5.2. Cú pháp giúp máy hiểu chỉ dẫn

**Syntax** (cú pháp) là các quy tắc về cách sắp xếp từ và ký hiệu trong một ngôn ngữ lập trình. Cú pháp giống như quy tắc ngữ pháp: nó cho biết thành phần nào đứng ở đâu, dấu ngoặc nào cần đi cùng nhau và cách viết một lệnh hợp lệ. Cú pháp giúp máy tính hiểu và thực hiện chỉ dẫn.

Mỗi ngôn ngữ có quy tắc riêng. Máy tính không tự suy đoán ý định khi câu lệnh sai cú pháp. Lỗi nhỏ như thiếu dấu ngoặc hoặc viết sai tên hàm có thể khiến lệnh không chạy. Vì vậy, cú pháp chính xác giúp chương trình diễn đạt rõ ràng từng bước.

### 5.3. SQL và ngôn ngữ lập trình đa dụng

**SQL** (Structured Query Language, ngôn ngữ truy vấn có cấu trúc) được dùng để giao tiếp với cơ sở dữ liệu, chẳng hạn yêu cầu chọn bản ghi, lọc hàng hoặc tổng hợp dữ liệu. Ngôn ngữ lập trình đa dụng có thể dùng để xây dựng ứng dụng và định nghĩa hàm, quy trình từ đầu. Hai nhóm công cụ có mục đích khác nhau nhưng có thể cùng xuất hiện trong một công việc dữ liệu; SQL cũng là một ngôn ngữ dùng để diễn đạt chỉ dẫn cho hệ thống cơ sở dữ liệu.

| Nhu cầu | Công cụ thường gặp | Vai trò chính |
|---|---|---|
| Truy xuất và thao tác dữ liệu trong cơ sở dữ liệu | SQL | Gửi truy vấn tới cơ sở dữ liệu |
| Phân tích, tự động hóa hoặc xây dựng ứng dụng | R, Python và ngôn ngữ đa dụng khác | Viết quy trình, hàm hoặc ứng dụng |
| Tạo cấu trúc và giao diện trang web | HTML5, CSS | Mô tả cấu trúc và cách trình bày trang |

### 5.4. Ngôn ngữ thường dùng theo lĩnh vực

Một ngôn ngữ có thể dùng trong nhiều tình huống. Bảng dưới đây nêu các ví dụ phổ biến để định hướng ban đầu, không phải danh sách đầy đủ hay quy tắc bắt buộc.

| Lĩnh vực | Ngôn ngữ hoặc nền tảng | Ví dụ mục đích |
|---|---|---|
| Phân tích dữ liệu | R, Python, Kaggle | R mạnh về thống kê và trực quan hóa; Python đa mục đích, có thể xây dựng công cụ phân tích; Kaggle là nền tảng dữ liệu và cuộc thi |
| Thiết kế web | HTML5, CSS | HTML5 tạo cấu trúc trang; CSS định dạng giao diện |
| Ứng dụng di động | Swift, Java, C# | Swift thường dùng cho iOS; Java cho Android; C# có thể dùng với .NET và Xamarin |
| Ứng dụng web | Java, Python, Ruby, PHP | Java thường dùng cho ứng dụng doanh nghiệp; Ruby có Ruby on Rails; Python đa năng; PHP linh hoạt |
| Trò chơi | C#, C++ | C# được dùng trong nhiều trò chơi; C++ có thể dùng để phát triển game console |

### 5.5. Lợi ích khi dùng mã

Ngôn ngữ lập trình là cầu nối giao tiếp giữa con người và máy tính. Khi quy trình được viết ra thành các lệnh rõ ràng, người khác có thể xem chính xác dữ liệu được xử lý như thế nào.

- **Rõ ràng:** phân tích được chia thành các bước, giúp người đọc kiểm tra cách đi từ dữ liệu đến kết quả.
- **Tiết kiệm thời gian:** các việc lặp lại như dọn dữ liệu có thể được máy thực hiện nhanh và nhất quán.
- **Tái tạo và chia sẻ:** có thể chạy lại cùng quy trình, chia sẻ mã cho cộng sự và kiểm tra kết quả.
- **Cập nhật thuận tiện:** khi phát hiện lỗi hoặc yêu cầu thay đổi, bạn sửa mã rồi thực hiện lại các bước.
- **Tái sử dụng:** một đoạn mã có thể dùng lại cho mục đích khác sau khi điều chỉnh đầu vào hoặc quy tắc.

### 5.6. Chọn ngôn ngữ và tài nguyên học

Hướng học nên bắt đầu từ mục tiêu. Nếu bạn muốn phân tích dữ liệu bằng thống kê và trực quan hóa, khóa này tập trung vào R. Python cũng là lựa chọn đa năng để phân tích và xây dựng công cụ. Nếu hướng đến web, ứng dụng di động hay trò chơi, các lựa chọn trong bảng lĩnh vực giúp bạn xác định điểm khởi đầu.

Tên các tài nguyên được gợi ý gồm The R Project và R Tutorials cho R; Python Tutorial và Coding Club cho Python; Kaggle với các mục Datasets, Competitions và Learn; HTML Tutorial và Cheat Sheet cho HTML5; CSS Cheat Sheet và Tutorials cho CSS; Swift.org và Developer Site cho Swift; Android Studio và Java Tutorial cho Java trên Android; Microsoft Learning Materials cho C#; Java Tutorials cho Java; Ruby Documentation cho Ruby; PHP Documentation cho PHP; Microsoft Resources và Tutorials cho phát triển trò chơi. Đây là tên tài nguyên để bạn tra cứu, không phải bảo đảm về nội dung hay tình trạng hiện tại của từng trang.

## 6. Giải thích chi tiết

Lập trình hữu ích khi công việc có thể mô tả thành các bước cụ thể. Máy tính làm tốt việc lặp lại thao tác, nhưng chất lượng kết quả phụ thuộc vào cách con người đặt yêu cầu và kiểm tra đầu ra. Một quy trình tự động hóa sai vẫn có thể tạo ra kết quả sai nhanh chóng. Vì vậy, mục tiêu không phải chỉ là viết được mã chạy, mà còn là diễn đạt đúng quy tắc phân tích.

Cú pháp là điều kiện để câu lệnh được hiểu, còn logic là ý nghĩa của các bước. Một chương trình có thể đúng cú pháp nhưng vẫn tính sai nếu người viết chọn nhầm cột hoặc lọc sai nhóm. Khi gặp lỗi, hãy đọc thông báo, xem đoạn lệnh gần nơi báo lỗi, rồi kiểm tra lại cấu trúc và ý định từng bước.

> [!TIP] Mẹo thực hành
> Hãy bắt đầu từ một việc nhỏ có đầu vào và đầu ra rõ ràng. Chẳng hạn, xác định bạn muốn giữ những hàng nào trước khi viết lệnh lọc. Sau đó thử trên một tập dữ liệu quen thuộc và kiểm tra kết quả.

> [!WARNING] Cảnh báo
> Mã chạy thành công không đồng nghĩa với phân tích đúng. Hãy kiểm tra dữ liệu đầu vào, quy tắc xử lý và kết quả đầu ra, nhất là khi thay đổi mã để áp dụng cho mục đích khác.

Nguyên tắc lập trình thường chuyển đổi được giữa các ngôn ngữ: chia công việc thành các bước, đặt tên dễ hiểu, kiểm tra đầu ra và sửa lỗi có hệ thống. Tuy nhiên, cú pháp và công cụ cụ thể không tự động chuyển đổi. Biết R sẽ giúp bạn hiểu nhiều ý tưởng chung, nhưng khi học Python hay JavaScript, bạn vẫn cần học cách viết lệnh theo quy tắc của ngôn ngữ đó.

Tài nguyên tham khảo có nhiều dạng. Tutorial thường hướng dẫn theo trình tự; cheat sheet tóm tắt cú pháp hay dùng; tài liệu chính thức mô tả ngôn ngữ hoặc công cụ; nền tảng như Kaggle cung cấp dữ liệu, cuộc thi và mục học. Hãy chọn tài nguyên phù hợp với việc bạn đang làm, thay vì cố đọc tất cả cùng lúc.

## 7. Ví dụ minh họa

Giả sử nhóm phân tích nhận một bảng doanh thu có ngày bán và số tiền. Nhóm cần lập báo cáo tổng doanh thu theo tháng và cập nhật báo cáo mỗi khi có dữ liệu mới.

**Bước 1: Mô tả mục tiêu.** Đầu ra cần có tổng doanh thu theo tháng. Việc này làm rõ máy tính phải tạo ra gì.

**Bước 2: Chia việc thành các bước.** Đọc bảng, kiểm tra ngày và số tiền, xác định tháng từ ngày, cộng tiền theo tháng. Các bước tường minh giúp người khác hiểu và rà soát quy trình.

**Bước 3: Chọn công cụ theo dữ liệu và môi trường.** Nếu dữ liệu nằm trong cơ sở dữ liệu, SQL có thể truy vấn và tổng hợp dữ liệu tại đó. Nếu cần tạo một quy trình phân tích rộng hơn, R có thể đọc dữ liệu và thực hiện các bước phân tích. Hai công cụ có thể phối hợp; lựa chọn phụ thuộc vào nơi lưu dữ liệu và yêu cầu công việc.

**Bước 4: Viết và kiểm tra chỉ dẫn.** Khi viết mã R, người học phải tuân thủ cú pháp R. Trước khi dùng báo cáo, cần xác nhận ngày được đọc đúng, các dòng được gán đúng tháng và tổng được tính trên đúng cột. Đây là kiểm tra logic và dữ liệu, không chỉ kiểm tra cú pháp.

**Bước 5: Tái sử dụng.** Khi đến kỳ cập nhật, nhóm thay tệp đầu vào hoặc điều chỉnh quy tắc nếu yêu cầu thay đổi, rồi chạy lại quy trình. Mã giúp tiết kiệm thời gian, lưu lại cách xử lý và chia sẻ được với đồng nghiệp.

Ví dụ này cũng cho thấy vì sao nên chọn ngôn ngữ theo mục tiêu. R phù hợp với trọng tâm phân tích dữ liệu của khóa học; Python có thể phục vụ phân tích và xây dựng công cụ; SQL giải quyết phần giao tiếp với cơ sở dữ liệu. Không có một lựa chọn duy nhất thích hợp cho mọi bước.

## 8. Thực hành

**Đề bài:** Một nhóm muốn xây dựng trang web giới thiệu sản phẩm, làm ứng dụng di động cho iOS và Android, đồng thời phân tích dữ liệu bán hàng. Dựa trên bảng lĩnh vực, hãy ghép công cụ với nhu cầu và nêu hai lợi ích của việc viết quy trình phân tích thành mã.

- [ ] Chọn ngôn ngữ hoặc nền tảng cho cấu trúc và giao diện trang web.
- [ ] Chọn ngôn ngữ phù hợp cho ứng dụng iOS và Android.
- [ ] Chọn ngôn ngữ phù hợp với phân tích dữ liệu trong khóa này.
- [ ] Nêu hai lợi ích cụ thể của mã đối với quy trình phân tích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Trang web có thể dùng HTML5 cho cấu trúc và CSS cho giao diện. Swift thường dùng cho iOS; Java là một lựa chọn cho ứng dụng Android. Với phân tích dữ liệu trong khóa, chọn R. Viết mã giúp các bước dọn và phân tích dữ liệu rõ ràng, có thể chạy lại để tái tạo kết quả, chia sẻ và sửa nhanh khi cần.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cú pháp với logic** — cú pháp quyết định câu lệnh có được viết đúng quy tắc để máy hiểu không; logic quyết định các bước có giải quyết đúng bài toán không.
- **Nhầm SQL với ngôn ngữ đa dụng** — SQL tập trung giao tiếp với cơ sở dữ liệu; ngôn ngữ đa dụng có thể tạo ứng dụng và hàm. Chúng có thể phối hợp trong cùng quy trình.
- **Nhầm ngôn ngữ theo lĩnh vực là giới hạn tuyệt đối** — một ngôn ngữ có thể dùng ở nhiều nơi; bảng chỉ gợi ý những mục đích thường gặp.
- **Nhầm mã chạy được với kết quả đúng** — chương trình cần được kiểm tra dữ liệu, quy tắc và đầu ra, không chỉ kiểm tra việc chạy không báo lỗi.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân bằng câu của mình:

1. Lập trình là gì, và chỉ dẫn được diễn đạt bằng cách nào?
2. Cú pháp có vai trò gì? Nêu một ví dụ về lỗi cú pháp bạn có thể gặp.
3. SQL thường dùng cho việc gì, và ngôn ngữ đa dụng có thể làm thêm những việc nào?
4. Bạn chọn lĩnh vực nào để học trước, và tài nguyên hoặc công cụ nào trong bài phù hợp với mục tiêu đó?

## 11. Câu hỏi ôn tập

### Câu 1

Lập trình được hiểu chính xác nhất là gì?

A. Viết chỉ dẫn cho máy tính thực hiện hành động  
B. Chỉ lưu dữ liệu vào một bảng  
C. Chỉ thiết kế giao diện cho trang web  
D. Chỉ sửa lỗi trong cơ sở dữ liệu  

**Đáp án:** A. **Giải thích:** Lập trình là viết chỉ dẫn cho máy tính thực hiện công việc. Các lựa chọn B, C và D chỉ mô tả một số hoạt động hẹp, không phải định nghĩa lập trình.

### Câu 2

Cú pháp trong lập trình có vai trò nào?

A. Quyết định ngôn ngữ nào phổ biến nhất  
B. Quy định cách sắp xếp từ và ký hiệu để máy hiểu chỉ dẫn  
C. Tự bảo đảm kết quả phân tích chính xác  
D. Thay thế việc kiểm tra dữ liệu đầu vào  

**Đáp án:** B. **Giải thích:** Cú pháp là quy tắc cấu trúc của câu lệnh. Cú pháp đúng không tự bảo đảm logic hay dữ liệu đúng, nên A, C và D không chính xác.

### Câu 3

Công cụ nào thường được dùng để giao tiếp với cơ sở dữ liệu?

A. CSS  
B. Swift  
C. SQL  
D. HTML5  

**Đáp án:** C. **Giải thích:** SQL dùng để gửi truy vấn và thao tác với dữ liệu trong cơ sở dữ liệu. CSS trình bày giao diện, HTML5 tạo cấu trúc trang, còn Swift thường dùng phát triển ứng dụng iOS.

### Câu 4

Cặp ghép nào phù hợp với thiết kế web?

A. Swift cho cấu trúc, Java cho màu sắc  
B. SQL cho cấu trúc, R cho giao diện  
C. C++ cho cấu trúc, PHP cho màu sắc  
D. HTML5 cho cấu trúc, CSS cho giao diện  

**Đáp án:** D. **Giải thích:** HTML5 mô tả cấu trúc trang, còn CSS điều khiển cách trình bày giao diện. Các cặp còn lại ghép công cụ không đúng vai trò nêu trong bài.

### Câu 5

Chọn tất cả nhận định đúng về lĩnh vực và công cụ (chọn nhiều).

A. Swift thường dùng cho ứng dụng iOS.  
B. CSS thường dùng để truy vấn cơ sở dữ liệu.  
C. Ruby có thể dùng với Ruby on Rails để phát triển ứng dụng web.  
D. R là trọng tâm phân tích dữ liệu của khóa học này.  

**Đáp án:** A, C, D. **Giải thích:** Swift thường dùng cho iOS; Ruby có thể kết hợp với Ruby on Rails; khóa học tập trung vào R. CSS dùng định dạng giao diện, không phải truy vấn cơ sở dữ liệu.

### Câu 6

Mã chạy không báo lỗi thì chắc chắn kết quả phân tích đúng (đúng/sai)?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Chương trình có thể chạy nhưng dùng sai dữ liệu hoặc sai quy tắc. Cần kiểm tra đầu vào, logic xử lý và đầu ra.

### Câu 7

Nêu hai lợi ích của việc viết các bước phân tích thành mã.

**Đáp án:** Mã làm rõ từng bước xử lý và giúp chạy lại quy trình để tái tạo kết quả. Ngoài ra, mã có thể được chia sẻ, cập nhật và tái sử dụng khi phù hợp.

### Câu 8

Một người mới muốn học R để phân tích dữ liệu nên áp dụng những cách học nào trong bài?

**Đáp án:** Người học có thể bắt đầu bằng một dự án thực tế nhỏ, chọn tài nguyên như The R Project hoặc R Tutorials, và dùng cheat sheet để tra cú pháp. Nên lưu mã mẫu trên đám mây để dễ truy cập và tái sử dụng.

## 12. Tóm tắt kiến thức

- Lập trình là viết chỉ dẫn bằng một ngôn ngữ cụ thể để máy tính thực hiện hành động.
- Cú pháp quy định cách sắp xếp từ và ký hiệu; câu lệnh đúng cú pháp vẫn cần logic đúng.
- SQL giao tiếp với cơ sở dữ liệu; ngôn ngữ đa dụng có thể xây dựng ứng dụng, hàm và quy trình.
- R, Python, JavaScript, HTML5, CSS, Swift, Java, C#, Ruby, PHP và C++ xuất hiện trong các lĩnh vực khác nhau.
- Mã giúp quy trình rõ ràng, tiết kiệm thời gian, tái tạo, chia sẻ, cập nhật và tái sử dụng.
- Học qua dự án thực tế, ghi chú bằng cheat sheet và lưu mã mẫu trên đám mây; nguyên tắc chung có thể chuyển giữa ngôn ngữ, cú pháp cụ thể thì cần học riêng.

## 13. Tài liệu tham khảo

- Tài liệu học của khóa Google Data Analytics Certificate — Khóa 7: Data Analysis with R Programming.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [So sánh bảng tính, SQL và R; nguồn gốc và đặc điểm của R](./04-so-sanh-bang-tinh-sql-va-r-nguon-goc-cua-r.md) để đặt R bên cạnh những công cụ phân tích quen thuộc và hiểu thêm bối cảnh ra đời của ngôn ngữ này.
