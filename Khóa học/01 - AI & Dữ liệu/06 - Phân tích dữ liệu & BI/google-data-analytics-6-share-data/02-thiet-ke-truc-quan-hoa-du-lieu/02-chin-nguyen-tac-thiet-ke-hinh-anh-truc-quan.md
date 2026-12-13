---
id: "gda-share--09"
title: "Chín nguyên tắc thiết kế cho hình ảnh trực quan"
description: "Giải thích và vận dụng chín nguyên tắc thiết kế để tạo biểu đồ cân đối, dễ đọc và hướng sự chú ý đúng chỗ."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "thiet-ke-bieu-do", "truc-quan-hoa"]
objectives:
  - "Liệt kê và giải thích chín nguyên tắc thiết kế hình ảnh trực quan."
  - "So sánh đa dạng với thống nhất, và phân biệt nhấn mạnh với tỷ lệ."
  - "Phân tích cách các nguyên tắc ảnh hưởng đến sự chú ý và khả năng đọc biểu đồ."
  - "Vận dụng các nguyên tắc để đề xuất chỉnh sửa cho một bảng điều khiển."
prerequisites:
  - "Yếu tố nghệ thuật trong trực quan hóa: đường nét, hình dạng, màu sắc, không gian và chuyển động"
assessment: true
---

# Chín nguyên tắc thiết kế cho hình ảnh trực quan

> [!SUMMARY] Tóm tắt nhanh
> Chín nguyên tắc thiết kế giúp tổ chức yếu tố thị giác để người xem nhận ra trọng tâm, so sánh dữ liệu và theo dõi thông tin dễ dàng. Bài này biến các nguyên tắc thành những câu hỏi cụ thể bạn có thể dùng khi rà soát biểu đồ.

## 1. Tổng quan

Một biểu đồ có dữ liệu đúng vẫn có thể khó hiểu nếu các yếu tố thị giác cạnh tranh hoặc không có thứ tự rõ ràng. Các nguyên tắc thiết kế giúp nhà phân tích quyết định cách đặt trọng tâm, lặp màu, sắp xếp biểu đồ và tạo dòng đọc. Chúng không phải công thức cứng; mục tiêu là hỗ trợ thông điệp và nhu cầu của người xem. Bài này nối các yếu tố nghệ thuật trong trực quan hóa với việc lựa chọn biểu đồ và tư duy hướng khán giả ở nội dung tiếp theo.

## 2. Mục tiêu học tập

- [ ] Liệt kê và giải thích chín nguyên tắc thiết kế hình ảnh trực quan.
- [ ] So sánh đa dạng với thống nhất, và phân biệt nhấn mạnh với tỷ lệ.
- [ ] Phân tích cách các nguyên tắc ảnh hưởng đến sự chú ý và khả năng đọc biểu đồ.
- [ ] Vận dụng các nguyên tắc để đề xuất chỉnh sửa cho một bảng điều khiển.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Yếu tố nghệ thuật trong trực quan hóa: đường nét, hình dạng, màu sắc, không gian và chuyển động](./01-yeu-to-nghe-thuat-duong-net-hinh-dang-mau-sac-khong-gian-chuyen-dong.md). Màu sắc, kích thước, hình dạng và không gian là những thành phần mà các nguyên tắc trong bài này tổ chức thành một thiết kế có chủ đích. Cũng cần nhớ rằng biểu đồ phải giúp khán giả so sánh đúng dữ liệu, chứ không chỉ trông bắt mắt.

## 4. Thử đoán trước

1. Một bảng điều khiển có một biểu đồ lớn hơn hẳn các biểu đồ còn lại. Điều đó có thể truyền đạt điều gì?
2. Nếu mỗi biểu đồ dùng một bảng màu hoàn toàn khác, điều gì có thể khiến người xem bối rối?
3. Đường trung bình chạy dọc biểu đồ theo thời gian có thể ảnh hưởng thế nào đến hướng nhìn?

## 5. Kiến thức cốt lõi

### 5.1. Chín nguyên tắc thiết kế

**Balance** (cân bằng) là cách phân bố các yếu tố chính như màu sắc và hình dạng để thiết kế không bị dồn sức nặng thị giác vào một phía. Cân bằng không đòi hỏi đối xứng hoàn toàn. Trong biểu đồ cột, giá trị khác nhau khiến các cột có chiều cao khác nhau; vẫn có thể tạo cảm giác cân bằng bằng màu sắc đồng nhất, độ rộng cột và khoảng cách đều đặn.

**Emphasis** (nhấn mạnh) tạo một điểm trọng tâm để người xem biết nên chú ý vào đâu. Có thể dùng màu tương phản hoặc kích thước lớn hơn. Ví dụ, trên heatmap (biểu đồ nhiệt), màu nổi bật có thể làm rõ những khu vực có mức độ quan tâm cao nhất.

**Movement** (chuyển động) nói đến đường đi của mắt qua hình ảnh hoặc chuyển động thực tế, chẳng hạn hoạt ảnh. Đường trung bình trong biểu đồ kết hợp có thể dẫn mắt từ trái sang phải, giúp người xem theo dõi xu hướng cùng dữ liệu chính.

**Pattern** (mẫu hình) dùng hình dạng hoặc màu sắc lặp theo quy luật để thể hiện sự tương đồng giữa các tập dữ liệu. Trong biểu đồ cột xếp chồng, màu nhất quán cho từng thể loại giúp so sánh doanh số sách theo thể loại giữa các cột.

**Repetition** (lặp lại) dùng lại các yếu tố như biểu đồ, hình dạng hoặc màu sắc để tăng tính hiệu quả và dễ hiểu. Chẳng hạn, lặp cùng màu cho từng tập dữ liệu trong các biểu đồ doanh số sách giúp người xem nhận diện chúng nhanh hơn.

**Proportion** (tỷ lệ) dùng kích thước tương đối để làm nổi bật dữ liệu quan trọng hơn so với phần còn lại. Trong bảng điều khiển, một biểu đồ lớn hơn có thể thu hút chú ý nhiều hơn.

**Rhythm** (nhịp điệu) tạo cảm giác chuyển động hoặc dòng chảy trong hình ảnh thông qua cách sắp xếp các yếu tố. Nếu bố cục thiếu nhịp điệu, hãy xem lại thứ tự và khoảng cách để mắt có thể đi theo một trình tự dễ hiểu.

**Variety** (đa dạng) tạo sự hứng thú bằng cách kết hợp kiểu biểu đồ, màu sắc hoặc hình dạng khác nhau. Nhưng quá nhiều biến thể làm người xem phải giải mã lại quy ước ở từng phần và có thể gây rối mắt.

**Unity** (thống nhất) giúp các thành phần gắn kết và được tổ chức tốt. Khi thiết kế rời rạc, khác biệt thiếu chủ đích hoặc có quá nhiều yếu tố, người xem dễ nhầm lẫn và quá tải thông tin.

| Nguyên tắc | Ý nghĩa | Ví dụ |
|---|---|---|
| Cân bằng (Balance) | Phân bố yếu tố thị giác để tránh một phần lấn át | Cột có chiều cao khác nhau nhưng cùng màu, độ rộng và khoảng cách đều |
| Nhấn mạnh (Emphasis) | Tạo điểm tập trung | Heatmap dùng màu nổi bật cho vùng quan tâm cao nhất |
| Chuyển động (Movement) | Dẫn hướng mắt hoặc tạo chuyển động thực | Đường trung bình dẫn mắt từ trái sang phải |
| Mẫu hình (Pattern) | Dùng hình dạng hoặc màu lặp để biểu hiện tương đồng | Cột xếp chồng dùng màu nhất quán để so sánh doanh số sách theo thể loại |
| Lặp lại (Repetition) | Lặp yếu tố để tăng nhận diện và dễ hiểu | Lặp màu để biểu thị các tập dữ liệu riêng biệt |
| Tỷ lệ (Proportion) | Dùng kích thước tương đối để biểu thị mức ưu tiên | Biểu đồ lớn hơn trong bảng điều khiển thu hút chú ý |
| Nhịp điệu (Rhythm) | Tạo dòng chảy qua cách sắp xếp | Sắp xếp lại các yếu tố khi mắt không biết nên đọc tiếp ở đâu |
| Đa dạng (Variety) | Tạo hứng thú bằng biến đổi có kiểm soát | Dùng vài kiểu biểu đồ phù hợp với các câu hỏi khác nhau |
| Thống nhất (Unity) | Giữ thiết kế gắn kết, có tổ chức | Dùng chung ngôn ngữ màu và bố cục xuyên suốt bảng điều khiển |

### 5.2. Nhìn nguyên tắc như một hệ thống

Các nguyên tắc thường tác động cùng lúc. Lặp lại màu tạo mẫu hình dễ nhận diện; cân bằng bố cục giúp điểm nhấn không làm phần còn lại biến mất; thống nhất giữ các phần đa dạng trong cùng một hệ thống. Sơ đồ dưới đây minh họa một chu trình rà soát đơn giản.

```mermaid
flowchart LR
A["Xác định thông điệp"] --> B["Chọn điểm nhấn"]
B --> C["Tổ chức bố cục"]
C --> D["Lặp quy ước cần thiết"]
D --> E["Rà soát đa dạng và thống nhất"]
E --> F["Kiểm tra dòng đọc"]
```

## 6. Giải thích chi tiết

### Cân bằng không có nghĩa mọi thứ phải giống nhau

Dữ liệu thường khác nhau, nên các cột có thể cao thấp khác nhau. Cân bằng nói về cảm giác phân bố và tổ chức tổng thể, không phải làm cho mọi giá trị bằng nhau. Nếu một màu chói, một nhãn quá lớn hoặc một cụm biểu đồ dồn vào góc, chúng có thể hút mắt ngoài ý muốn. Dùng màu nhất quán, kích thước hợp lý và khoảng cách đều giúp người xem tập trung vào khác biệt dữ liệu thay vì bất ổn trong bố cục.

### Nhấn mạnh và tỷ lệ có liên quan nhưng khác nhau

Nhấn mạnh là mục tiêu: chỉ ra điều gì cần được chú ý. Tỷ lệ là một trong các cách làm: thay đổi kích thước tương đối để tạo ưu tiên thị giác. Màu tương phản cũng có thể tạo nhấn mạnh mà không phóng to biểu đồ. Hãy chọn cách phù hợp với ý nghĩa dữ liệu; đừng làm lớn một biểu đồ chỉ vì muốn trang trí.

### Dòng mắt và dòng bố cục

Movement và Rhythm cùng liên quan đến cách mắt đi qua hình ảnh. Movement mô tả hướng hoặc sự di chuyển mà thiết kế gợi ra; rhythm chú trọng nhịp và trình tự được tạo bởi các yếu tố lặp hoặc khoảng cách. Đường trung bình có thể gợi hướng trái sang phải trong chuỗi thời gian, còn việc sắp xếp các biểu đồ theo câu hỏi có thể tạo nhịp đọc từ tổng quan đến chi tiết. Hoạt ảnh là chuyển động thực tế, nhưng chỉ nên dùng khi chuyển động giúp hiểu thay đổi hoặc trình tự.

> [!TIP] Rà soát nhanh
> Che phần chữ giải thích và nhìn bố cục trong vài giây. Nếu mắt bị kéo đến yếu tố phụ trước khi nhận ra thông điệp, hãy điều chỉnh nhấn mạnh, kích thước hoặc vị trí.

### Đa dạng trong một hệ thống thống nhất

Đa dạng có ích khi các câu hỏi dữ liệu khác nhau cần hình thức thể hiện khác nhau. Tuy vậy, mỗi biểu đồ vẫn nên tuân theo quy ước chung về màu, kiểu chữ, khoảng cách và nhãn. Thống nhất không có nghĩa mọi biểu đồ phải giống hệt nhau; nó nghĩa là các lựa chọn khác nhau vẫn có quan hệ và dễ hiểu như một tổng thể. Ngược lại, lặp lại không nên trở thành máy móc nếu làm các khác biệt quan trọng khó nhận ra.

> [!WARNING] Tránh lạm dụng
> Màu tương phản, kích thước lớn và hoạt ảnh đều có thể thu hút chú ý. Dùng quá nhiều điểm nhấn cùng lúc sẽ khiến không còn điểm nào thực sự nổi bật và làm người xem khó theo dõi.

### Giới hạn của nguyên tắc

Nguyên tắc thiết kế không thay thế việc chọn biểu đồ đúng, kiểm tra dữ liệu hay ghi nhãn rõ ràng. Một bố cục thống nhất vẫn có thể truyền đạt sai nếu biểu đồ không phù hợp với câu hỏi. Một heatmap nổi bật cũng không giúp ích nếu người xem không hiểu màu thể hiện đại lượng nào. Hãy kiểm tra cả tính đúng đắn, khả năng đọc và mức phù hợp với khán giả.

## 7. Ví dụ minh họa

Giả sử nhóm bán sách chuẩn bị bảng điều khiển để theo dõi doanh số theo thể loại qua các kỳ báo cáo. Bảng điều khiển gồm một biểu đồ cột xếp chồng, một biểu đồ xu hướng và một heatmap để rà soát khu vực cần chú ý. Đây là tình huống giả định, không phải số liệu thực.

1. **Xác định trọng tâm.** Người xem cần nhận ra thể loại nào đóng góp đáng kể và khu vực nào cần xem xét. Dùng nhấn mạnh có chọn lọc cho thông tin cần hành động, thay vì tô nổi mọi yếu tố.
2. **Tạo quy ước dễ nhận ra.** Gán một màu nhất quán cho mỗi thể loại trong các cột xếp chồng. Đây là lặp lại; khi màu và vị trí thành phần lặp theo quy luật, chúng tạo mẫu hình giúp so sánh.
3. **Giữ biểu đồ cột cân đối.** Các cột có chiều cao khác nhau vì dữ liệu khác nhau. Giữ độ rộng cột và khoảng cách đều, dùng cùng bảng màu để bố cục không lệch trọng tâm.
4. **Dẫn dòng nhìn.** Đặt biểu đồ xu hướng theo trình tự thời gian và dùng đường trung bình nếu nó giúp theo dõi hướng biến động. Mắt có thể đi từ trái sang phải, tức movement; sắp xếp tổng quan trước rồi đến chi tiết tạo nhịp điệu.
5. **Phân cấp kích thước.** Nếu biểu đồ tổng quan trả lời câu hỏi chính, cho nó diện tích lớn hơn biểu đồ phụ. Đây là dùng tỷ lệ để hỗ trợ nhấn mạnh, không phải bằng chứng rằng giá trị bên trong lớn hơn.
6. **Rà soát toàn thể.** Có thể dùng ba kiểu biểu đồ khác nhau vì chúng trả lời các câu hỏi khác nhau. Giữ màu, nhãn và khoảng cách nhất quán để có đa dạng mà vẫn thống nhất. Bỏ biến thể trang trí không phục vụ việc đọc.

## 8. Thực hành

Bạn đang thiết kế bảng điều khiển về doanh số sách theo thể loại. Bản phác thảo có cột với màu thay đổi ngẫu nhiên ở mỗi kỳ, các cột độ rộng khác nhau, một biểu đồ phụ lớn nhất dù không trả lời câu hỏi chính, và ba kiểu chữ khác nhau. Hãy đề xuất chỉnh sửa dựa trên ít nhất năm nguyên tắc.

- [ ] Chỉ ra yếu tố làm bố cục mất cân bằng.
- [ ] Đề xuất cách dùng màu để tạo lặp lại và mẫu hình.
- [ ] Quyết định biểu đồ nào cần nhấn mạnh và giải thích vì sao.
- [ ] Sắp xếp hoặc đổi kích thước biểu đồ để tạo dòng đọc phù hợp.
- [ ] Nêu cách giữ đa dạng nhưng vẫn thống nhất.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể giữ độ rộng và khoảng cách cột đều để cải thiện cân bằng. Gán màu nhất quán cho từng thể loại qua các kỳ để tạo lặp lại và mẫu hình. Dành điểm nhấn cho biểu đồ trả lời câu hỏi chính; giảm kích thước biểu đồ phụ để tỷ lệ phản ánh mức ưu tiên. Xếp biểu đồ theo trình tự tổng quan rồi chi tiết để tạo dòng đọc và nhịp điệu. Có thể giữ nhiều loại biểu đồ nếu chúng phục vụ các câu hỏi riêng, nhưng nên thống nhất kiểu chữ, màu và cách ghi nhãn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cân bằng với đối xứng** — cân bằng là phân bố thị giác hợp lý; các phần không cần giống hệt hoặc có cùng kích thước.
- **Nhầm nhấn mạnh với tỷ lệ** — nhấn mạnh là mục tiêu thu hút chú ý; tỷ lệ là một cách dùng kích thước tương đối để đạt mục tiêu đó.
- **Nhầm đa dạng với thống nhất** — đa dạng cho phép dùng hình thức khác nhau; thống nhất kết nối chúng bằng quy ước chung. Có thể có cả hai cùng lúc.
- **Nhầm movement với rhythm** — movement hướng sự di chuyển của mắt hoặc hoạt ảnh; rhythm tạo cảm giác dòng chảy qua trình tự và sự lặp lại.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích cân bằng bằng một ví dụ không cần đối xứng.
2. Vì sao bảng điều khiển có thể đa dạng mà vẫn thống nhất?
3. Phân biệt nhấn mạnh với tỷ lệ trong thiết kế một biểu đồ.
4. Mô tả cách bạn sẽ tạo dòng đọc cho bảng điều khiển gồm nhiều biểu đồ.

## 11. Câu hỏi ôn tập

### Câu 1

Một biểu đồ cột có giá trị khác nhau nhưng dùng màu đồng nhất, cột cùng độ rộng và khoảng cách đều. Nguyên tắc nào được thể hiện rõ nhất?

A. Cân bằng  
B. Đa dạng  
C. Chuyển động  
D. Tỷ lệ  

**Đáp án:** A. **Giải thích:** Cách tổ chức màu, độ rộng và khoảng cách giữ bố cục ổn định dù giá trị khác nhau. Đa dạng là dùng biến thể có kiểm soát; chuyển động nói về hướng mắt hoặc hoạt ảnh; tỷ lệ dùng kích thước tương đối để tạo ưu tiên.

### Câu 2

Heatmap dùng một màu nổi bật cho vùng có mức độ quan tâm cao nhất. Mục đích chính là gì?

A. Tạo đối xứng cho toàn bộ ô  
B. Tạo điểm nhấn để định hướng chú ý  
C. Làm mọi vùng có cùng mức quan trọng  
D. Tạo nhịp bằng cách đổi màu ngẫu nhiên  

**Đáp án:** B. **Giải thích:** Màu nổi bật giúp nhận diện vùng cần chú ý. Đối xứng không phải mục tiêu của ví dụ; các vùng không nhất thiết quan trọng ngang nhau; đổi màu ngẫu nhiên làm suy yếu mẫu hình và khả năng đọc.

### Câu 3

Một đường trung bình trong biểu đồ theo thời gian có thể hỗ trợ nguyên tắc nào?

A. Thống nhất  
B. Tỷ lệ  
C. Chuyển động  
D. Đa dạng  

**Đáp án:** C. **Giải thích:** Đường trung bình có thể dẫn hướng nhìn từ trái sang phải. Thống nhất là tính gắn kết; tỷ lệ là kích thước tương đối; đa dạng là biến đổi hình thức có kiểm soát.

### Câu 4

Khi dùng màu nhất quán cho từng thể loại sách trong các cột xếp chồng, những nguyên tắc nào được áp dụng? (chọn nhiều)

A. Mẫu hình  
B. Lặp lại  
C. Đa dạng quá mức  
D. Nhấn mạnh bắt buộc  

**Đáp án:** A, B. **Giải thích:** Màu nhất quán tạo mẫu hình để nhận diện tương đồng và lặp lại quy ước màu giữa các phần. Điều này không phải đa dạng quá mức; màu nhất quán cũng không nhất thiết tạo một điểm nhấn riêng.

### Câu 5

Trong bảng điều khiển, làm một biểu đồ lớn hơn các biểu đồ khác có thể thu hút sự chú ý nhờ tỷ lệ. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Kích thước tương đối là một cách thể hiện tỷ lệ và có thể làm biểu đồ được chú ý hơn. Tuy nhiên, kích thước cần phản ánh mức ưu tiên hợp lý.

### Câu 6

Một thiết kế thống nhất có nghĩa là mọi biểu đồ phải cùng một kiểu, không được phép đa dạng. Nhận định này đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Thống nhất nghĩa là các phần gắn kết và có tổ chức, chẳng hạn nhờ quy ước màu và nhãn chung. Các biểu đồ vẫn có thể khác kiểu nếu mỗi kiểu phù hợp với câu hỏi cần trả lời.

### Câu 7

Bạn sẽ phân biệt đa dạng với thống nhất như thế nào khi thiết kế bảng điều khiển?

**Đáp án:** Đa dạng cho phép chọn nhiều kiểu biểu đồ hoặc hình dạng khi chúng phục vụ mục đích khác nhau. Thống nhất giữ các lựa chọn ấy gắn kết bằng quy ước chung như màu sắc, nhãn và bố cục để người xem hiểu chúng thuộc cùng một bảng điều khiển.

### Câu 8

Một bảng điều khiển có bố cục rời rạc và người xem không biết nên nhìn phần nào trước. Hãy nêu hai nguyên tắc có thể dùng để cải thiện và giải thích ngắn gọn.

**Đáp án:** Có thể cải thiện thống nhất bằng cách dùng quy ước màu, nhãn và khoảng cách xuyên suốt; đồng thời tạo nhấn mạnh cho biểu đồ trả lời câu hỏi chính. Sắp xếp các phần theo thứ tự tổng quan đến chi tiết cũng giúp tạo nhịp điệu và dòng nhìn rõ hơn.

## 12. Tóm tắt kiến thức

- Cân bằng tổ chức yếu tố thị giác hợp lý, không đòi hỏi đối xứng.
- Nhấn mạnh hướng sự chú ý; tỷ lệ là một cách dùng kích thước để tạo ưu tiên.
- Movement gợi đường đi của mắt hoặc chuyển động thực; Rhythm tạo cảm giác dòng chảy qua trình tự.
- Pattern và Repetition giúp nhận diện dữ liệu qua quy ước được dùng lại.
- Variety cần được tiết chế; Unity giữ các phần khác nhau gắn kết và dễ hiểu.
- Nguyên tắc thiết kế hỗ trợ biểu đồ đúng và rõ, nhưng không thay thế việc chọn biểu đồ phù hợp hay kiểm tra dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 6: Share Data Through the Art of Visualization.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Chọn biểu đồ theo mục đích, yếu tố thành công và tư duy hướng khán giả](./03-chon-bieu-do-theo-muc-dich-quy-tac-5-giay-va-tu-duy-khan-gia.md) để vận dụng các nguyên tắc thiết kế khi chọn cách thể hiện phù hợp với câu hỏi và người xem.
