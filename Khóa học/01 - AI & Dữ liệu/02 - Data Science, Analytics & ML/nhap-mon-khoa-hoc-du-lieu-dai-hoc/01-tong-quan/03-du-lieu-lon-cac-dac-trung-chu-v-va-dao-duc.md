---
id: "nmkhdl--03"
title: "Dữ liệu lớn: các đặc trưng chữ V và đạo đức"
description: "Giải thích các đặc trưng chữ V của dữ liệu lớn, nhận diện thách thức xử lý và cân nhắc đạo đức khi sử dụng dữ liệu."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "du-lieu-lon", "dao-duc-du-lieu", "chat-luong-du-lieu"]
objectives:
  - "Giải thích khái niệm dữ liệu lớn và vai trò của các đặc trưng chữ V."
  - "So sánh mười đặc trưng chữ V và liên hệ chúng với các thách thức xử lý dữ liệu."
  - "Mô tả các bước tiền xử lý cơ bản để cải thiện tính hợp lệ của dữ liệu."
  - "Nhận diện rủi ro đạo đức về riêng tư, bảo mật, thương mại, quyền lực, sự thật và công bằng xã hội."
prerequisites:
  - "Hướng tìm kiếm tri thức và hướng tạo sản phẩm"
assessment: true
---

# Dữ liệu lớn: các đặc trưng chữ V và đạo đức

> [!SUMMARY] Tóm tắt nhanh
> Bài này giải thích vì sao dữ liệu lớn khó thu thập, kết hợp và diễn giải, đồng thời chỉ ra cách cân nhắc độ tin cậy, giá trị và tác động đạo đức khi sử dụng dữ liệu.

## 1. Tổng quan

Một dự án dữ liệu có thể bắt đầu từ câu hỏi nghiên cứu hoặc nhu cầu tạo sản phẩm, nhưng dữ liệu thực tế thường lớn, liên tục thay đổi và đến từ nhiều nguồn. Những đặc điểm đó ảnh hưởng đến cách lưu trữ, xử lý, tích hợp và diễn giải kết quả. Các chữ V là một khung để gọi tên những khía cạnh khác nhau của vấn đề. Bài này nối phần tổng quan khoa học dữ liệu với các bài tiếp theo về thu thập, tích hợp, làm sạch và phân tích dữ liệu.

## 2. Mục tiêu học tập

- [ ] Giải thích khái niệm dữ liệu lớn và vai trò của các đặc trưng chữ V.
- [ ] So sánh mười đặc trưng chữ V và liên hệ chúng với các thách thức xử lý dữ liệu.
- [ ] Mô tả các bước tiền xử lý cơ bản để cải thiện tính hợp lệ của dữ liệu.
- [ ] Nhận diện rủi ro đạo đức về riêng tư, bảo mật, thương mại, quyền lực, sự thật và công bằng xã hội.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Hướng tìm kiếm tri thức và hướng tạo sản phẩm](./02-huong-tim-kiem-tri-thuc-va-huong-tao-san-pham.md). Hãy nhớ rằng dữ liệu chỉ hữu ích khi được đặt trong câu hỏi hoặc mục tiêu cụ thể; một bảng dữ liệu không tự giải thích ý nghĩa của nó. Phân biệt được một bản ghi với một thuộc tính cũng giúp hiểu vì sao số chiều lớn làm phân tích khó hơn.

## 4. Thử đoán trước

1. Một ứng dụng nhận sự kiện liên tục nhưng lưu chúng thành nhiều định dạng. Có những khía cạnh nào khiến việc xử lý khó?
2. Nếu dữ liệu có vẻ chính xác nhưng không đại diện cho một nhóm người, vấn đề nằm ở độ tin cậy, tính hợp lệ hay công bằng?
3. Nếu hai đại lượng cùng tăng, điều đó có đủ để kết luận đại lượng này gây ra đại lượng kia không?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu lớn là gì?

**Big Data** (dữ liệu lớn) là khối lượng dữ liệu đáng kể được tạo ra với tốc độ nhanh, có nhiều loại và thường đến từ nhiều nguồn. Dữ liệu lớn quan trọng vì có thể chứa thông tin hoặc mối liên hệ khó nhìn thấy trong từng bản ghi riêng lẻ. Kích thước lớn không tự tạo ra giá trị: cần câu hỏi phù hợp, dữ liệu đủ tin cậy và cách phân tích thích hợp.

Thách thức có thể đến từ việc dữ liệu hình thành liên tục, vượt khả năng của hệ thống truyền thống, trộn lẫn văn bản, hình ảnh, video và bảng, hoặc có nhiều thuộc tính cần xem xét. Một bộ dữ liệu lớn cũng có thể chứa mối tương quan phức tạp; tìm thấy tương quan chưa có nghĩa là hiểu nguyên nhân.

### 5.2. Mười đặc trưng chữ V

Không có một danh sách chữ V duy nhất được mọi tổ chức dùng giống hệt nhau. Trong khung của bài này, mười chữ V mô tả các góc nhìn bổ sung:

| Đặc trưng | Câu hỏi cần đặt ra | Ví dụ ngắn |
|---|---|---|
| **Volume** (khối lượng) | Có bao nhiêu dữ liệu cần lưu và xử lý? | Nhiều bản ghi giao dịch |
| **Velocity** (tốc độ) | Dữ liệu sinh ra, cập nhật và cần xử lý nhanh đến đâu? | Sự kiện được gửi liên tục |
| **Variety** (đa dạng) | Có những loại và định dạng nào? | Bảng, văn bản, ảnh, video |
| **Veracity** (độ tin cậy) | Dữ liệu phản ánh thực tế đáng tin đến mức nào? | Nguồn có thể chứa thông tin sai |
| **Value** (giá trị) | Phân tích đem lại ích lợi gì? | Phát hiện điểm nghẽn dịch vụ |
| **Validity** (tính hợp lệ) | Dữ liệu có đáp ứng quy tắc và mục đích phân tích không? | Ngày tháng đúng miền giá trị |
| **Variability** (biến động) | Tốc độ, phân phối hoặc cấu trúc có thay đổi theo thời gian không? | Nguồn cập nhật theo nhịp khác nhau |
| **Venue** (nền tảng/địa điểm nguồn) | Dữ liệu nằm ở những nền tảng, hệ thống nào? | Ứng dụng, thiết bị, kho dữ liệu |
| **Vocabulary** (từ vựng/ngữ nghĩa) | Mô hình và ý nghĩa trường dữ liệu được mô tả ra sao? | “Khách hàng hoạt động” có định nghĩa rõ |
| **Vagueness** (mơ hồ) | Khái niệm, công cụ hoặc kết quả có thể bị hiểu khác nhau không? | Nhầm tương quan với nhân quả |

**Venue** được dùng ở đây để nhấn mạnh sự phân tán trên nhiều nền tảng. Nó không chỉ là số loại dữ liệu; đó là khía cạnh của Variety. **Vocabulary** là các mô hình dữ liệu và ngữ nghĩa giúp mô tả cấu trúc, ý nghĩa. Hiểu ngữ nghĩa thường cần kiến thức chuyên ngành; học về mô hình và trí tuệ nhân tạo có thể giúp ở một số bối cảnh, nhưng không phải điều kiện bắt buộc cho mọi bộ dữ liệu.

### 5.3. Năm đặc trưng thường gặp nhất

Nhiều cách trình bày nhấn mạnh năm chữ V: Volume, Velocity, Variety, Veracity và Value. Volume là khối lượng; Velocity là tốc độ tạo và làm mới; Variety là loại dữ liệu; Veracity là mức đáng tin; Value là ích lợi sau phân tích. Danh sách mười chữ V mở rộng khung này bằng Validity, Variability, Venue, Vocabulary và Vagueness.

Trong tài liệu khóa học có nhận định rằng hơn 90% dữ liệu từ trước đến nay được tạo ra trong hai năm gần đây. Đây là con số gắn với tài liệu khóa học, không nên xem là định luật cố định: cách đo “dữ liệu”, phạm vi và thời điểm có thể làm nhận định thay đổi. Ý cần giữ là lượng dữ liệu số tăng nhanh, khiến lưu trữ và phân tích trở thành thách thức.

### 5.4. Từ đặc trưng đến thách thức

| Đặc trưng | Khó khăn tiêu biểu |
|---|---|
| Volume | Lưu trữ và xử lý khối lượng vượt năng lực hệ thống thông thường; EDA và trực quan hóa cần cách làm phù hợp quy mô. |
| Velocity | Chọn lọc, tiền xử lý và tích hợp phải theo kịp luồng dữ liệu nhanh. |
| Variety | Cấu trúc dữ liệu không đồng nhất làm tăng công việc chuyển đổi và kết hợp. |
| Veracity | Cần kiểm tra nguồn, sai lệch và độ chính xác; thông tin trên Internet không mặc nhiên đúng. |
| Value | Phải xác định phân tích phục vụ quyết định hoặc nhu cầu nào. |
| Validity | Kiểm tra quy tắc, phạm vi và mức phù hợp với mục đích. |
| Variability | Cấu trúc, phân phối và nhịp làm mới thay đổi khiến tích hợp, đồng bộ khó hơn. |
| Venue | Dữ liệu ở nhiều nền tảng cần kết nối và phối hợp. |
| Vocabulary | Tên trường giống nhau có thể mang nghĩa khác; cần mô hình và định nghĩa chung. |
| Vagueness | Người dùng có thể hiểu sai kết quả nếu khái niệm hoặc cách diễn giải không rõ. |

Dữ liệu có cấu trúc thường được tổ chức thành hàng và cột, như bộ dữ liệu giao dịch từ hệ thống xử lý giao dịch trực tuyến (OLTP). Dữ liệu phi cấu trúc có thể là văn bản, hình ảnh, thẻ, liên kết, lượt thích hoặc tín hiệu cảm xúc; một số loại như nhật ký sự kiện có cấu trúc bán phần. Không phải mọi nội dung trong danh sách đều có cùng định dạng.

### 5.5. Tiền xử lý và tính hợp lệ

**Data preprocessing** (tiền xử lý dữ liệu) là các thao tác chuẩn bị dữ liệu trước khi phân tích hoặc tích hợp, tùy quy trình. Có thể kiểm tra độ chính xác và độ tin cậy, xác định giá trị thiếu hoặc bất thường, kiểm tra khả năng liên kết với nguồn khác, rồi sửa, loại bỏ hoặc giữ lại nhiễu có lý do. Ngoại lai không mặc nhiên là lỗi: đôi khi nó là sự kiện hiếm nhưng thật.

## 6. Giải thích chi tiết

Volume thường là đặc trưng dễ nhận ra nhất: dữ liệu nhiều khiến lưu trữ, truy vấn và phân tích tốn nguồn lực. Khám phá dữ liệu (EDA) và trực quan hóa vẫn hữu ích, nhưng không thể đơn giản vẽ mọi bản ghi lên một biểu đồ. Có thể cần lấy mẫu, tổng hợp hoặc chia nhỏ dữ liệu, đồng thời ghi rõ những gì đã làm vì mỗi lựa chọn có thể che khuất nhóm nhỏ.

Velocity không chỉ là “máy chạy nhanh”. Một nguồn có thể phát sinh dữ liệu liên tục, nguồn khác cập nhật theo đợt. Hệ thống phải quyết định dữ liệu nào cần xử lý ngay, dữ liệu nào có thể chờ, và làm sao ghép các bản ghi đến muộn. Tốc độ dữ liệu tăng có thể kéo theo tăng khối lượng tích lũy, nhưng không phải quan hệ số học cố định trong mọi hệ thống.

Variety và Venue thường đi cùng nhau nhưng không đồng nghĩa. Variety hỏi dữ liệu thuộc dạng nào; Venue hỏi dữ liệu đến từ nền tảng nào. Hai nguồn khác nhau có thể cùng chứa bảng giao dịch, trong khi một nền tảng có thể cung cấp bảng, văn bản và ảnh. Variability lại nhấn mạnh sự thay đổi theo thời gian, gồm cấu trúc đổi hoặc tốc độ làm mới khác nhau.

Veracity và Validity cũng cần tách biệt. Veracity liên quan việc dữ liệu có đáng tin, phản ánh thực tế hay bị sai lệch. Validity hỏi dữ liệu có hợp quy tắc và phù hợp mục tiêu cụ thể hay không. Một ngày sinh có thể được nhập đúng như người dùng khai báo nhưng vẫn không hợp lệ nếu nằm ngoài miền tuổi được chấp nhận cho phân tích. Ngược lại, dữ liệu đúng định dạng vẫn có thể không đáng tin.

> [!TIP] Kiểm tra trước
> Trước khi ghép hai bảng, thống nhất khóa liên kết, định nghĩa trường và thời điểm ghi nhận. Khác biệt nhỏ về mã, đơn vị hoặc múi giờ có thể tạo ra kết quả sai mà không gây lỗi chương trình.

Value không phải thuộc tính tự động có sẵn trong tệp. Giá trị xuất hiện khi phân tích giúp trả lời câu hỏi hoặc hỗ trợ quyết định. Vocabulary giúp các bên hiểu dữ liệu theo cùng ngữ nghĩa, còn Vagueness nhắc rằng kết quả có thể mơ hồ với người không chuyên. Tương quan giữa hai xu hướng không đủ chứng minh quan hệ nhân quả. Cần nói rõ giới hạn và bằng chứng, thay vì chỉ đưa ra con số.

> [!WARNING] Cẩn trọng
> Một bảng dữ liệu sạch về cú pháp vẫn có thể phản ánh thiếu một nhóm người. Chất lượng kỹ thuật không thay thế kiểm tra tính đại diện, quyền riêng tư và tác động xã hội.

Tài liệu khóa học đặt tiền xử lý trước tích hợp. Trong thực hành, trình tự có thể lặp: kiểm tra sơ bộ trước để biết vấn đề, tích hợp, rồi kiểm tra và làm sạch thêm khi thấy bất nhất giữa nguồn. Vì vậy, không nên coi tiền xử lý luôn là một bước duy nhất bất biến.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Nguồn gán Value cho tình huống “quá nhiều dữ liệu” và gọi bước chọn, tiền xử lý, tích hợp là thách thức của Velocity. Về khái niệm, quá nhiều dữ liệu gắn trực tiếp với Volume; chọn, tiền xử lý và tích hợp có thể chịu tác động của Volume lẫn Velocity. Ngoài ra, tiền xử lý có thể diễn ra trước và sau tích hợp, không nhất thiết luôn là bước đầu tiên theo một trình tự cứng.


Các rủi ro đạo đức có nhiều dạng. **Privacy** (riêng tư) bị đe dọa khi dữ liệu được thu thập mà không thông báo rõ hoặc không có sự đồng ý phù hợp. **Security** (bảo mật) liên quan việc ngăn đánh cắp danh tính, thông tin cá nhân và thông tin quan trọng. **Commercial Exploitation** (khai thác thương mại) xuất hiện khi dữ liệu được dùng để nhắm mục tiêu và kiếm lợi mà người dùng không hiểu cách sử dụng. **Issue of Power and Politics** (quyền lực và chính trị) nhắc rằng dữ liệu có thể được dùng để củng cố quan điểm, lý tưởng hoặc tuyên truyền. **Issue of Truth** (sự thật) bao gồm tin đồn, tin giả, tin vịt và thiên lệch do hệ thống gợi ý ảnh hưởng cách thông tin được phân phối. **Issue of Social Justice** (công bằng xã hội) đặt câu hỏi liệu dữ liệu có thiên về một số nhóm, bỏ qua hoặc mô tả sai các nhóm khác trong xã hội số hay không.
## 7. Ví dụ minh họa

Giả sử một đơn vị vận hành dịch vụ muốn tìm hiểu lúc nào người dùng gặp khó khăn khi đặt lịch. Dữ liệu đến từ biểu mẫu giao dịch, nhật ký ứng dụng và phản hồi văn bản.

1. **Xác định các chữ V.** Biểu mẫu có thể có cấu trúc, phản hồi là văn bản nên có Variety. Nhật ký đến liên tục thể hiện Velocity; dữ liệu nằm ở nhiều hệ thống thể hiện Venue. Số bản ghi lớn là Volume.
2. **Làm rõ ý nghĩa.** Trước khi nối bảng, cần biết “thời điểm đặt” là lúc bắt đầu hay hoàn tất. Đây là Vocabulary. Nếu mỗi hệ thống định nghĩa “lỗi” khác nhau, kết quả còn Vagueness.
3. **Kiểm tra dữ liệu.** Kiểm tra trường bắt buộc, định dạng thời gian, khóa liên kết và nguồn. Hợp lệ về định dạng liên quan Validity; mức tin cậy của phản hồi và nhật ký liên quan Veracity.
4. **Xử lý thay đổi.** Nếu ứng dụng đổi tên trường hoặc các nguồn cập nhật theo nhịp khác nhau, đó là Variability và tạo thêm việc tích hợp.
5. **Đánh giá giá trị và đạo đức.** Hỏi liệu phân tích có giúp cải thiện quy trình hay không (Value). Chỉ dùng dữ liệu cần thiết, bảo vệ thông tin cá nhân, và kiểm tra xem nhóm người nào bị thiếu trước khi đưa ra khuyến nghị.

Các bước này cho thấy chữ V là khung đặt câu hỏi, không phải danh sách việc cần làm theo thứ tự cứng.

## 8. Thực hành

Giả sử một nhóm phân tích muốn kết hợp bảng giao dịch, bình luận văn bản và nhật ký sự kiện để tìm nguyên nhân người dùng bỏ dở quy trình. Hãy viết một đoạn ngắn, gọi tên ít nhất sáu đặc trưng chữ V, nêu một thao tác kiểm tra dữ liệu và một rủi ro đạo đức cần quản lý.

- [ ] Nêu ít nhất một đặc trưng liên quan đến quy mô hoặc tốc độ.
- [ ] Phân biệt loại dữ liệu với nền tảng chứa dữ liệu.
- [ ] Đề xuất kiểm tra tính hợp lệ hoặc độ tin cậy.
- [ ] Nêu cách giảm rủi ro riêng tư hoặc bảo mật.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một câu trả lời có thể nêu Volume nếu giao dịch và nhật ký tích lũy nhiều, Velocity nếu sự kiện đến liên tục, Variety vì có bảng và văn bản, Venue vì dữ liệu ở các hệ thống khác nhau, Validity khi kiểm tra khóa và định dạng, Veracity khi đánh giá độ đáng tin của bình luận và log, cùng Value nếu kết quả giúp cải thiện quy trình. Nhóm có thể kiểm tra bản ghi thiếu khóa hoặc thời gian không hợp lệ trước khi ghép. Rủi ro riêng tư giảm bằng cách chỉ dùng trường cần thiết, hạn chế quyền truy cập và tránh đưa thông tin nhận dạng vào báo cáo nếu không cần.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Volume với Value** — Volume là lượng dữ liệu; Value là ích lợi thu được khi dùng dữ liệu.
- **Nhầm Variety với Venue** — Variety nói về dạng dữ liệu; Venue nói về nền tảng hoặc hệ thống lưu trữ, phát sinh dữ liệu.
- **Nhầm Veracity với Validity** — Veracity là độ đáng tin; Validity là mức hợp quy tắc và mục tiêu.
- **Nhầm tương quan với nhân quả** — Hai hiện tượng cùng biến động chưa chứng minh hiện tượng này gây ra hiện tượng kia.

## 10. Giải thích bằng lời của bạn

1. Vì sao khối lượng lớn không tự bảo đảm rằng dữ liệu có giá trị?
2. Hãy mô tả bằng ví dụ sự khác nhau giữa Variety, Venue và Variability.
3. Bạn sẽ kiểm tra gì trước khi tích hợp hai nguồn dữ liệu?
4. Nêu một cách kết quả phân tích có thể gây bất công hoặc xâm phạm riêng tư.

## 11. Câu hỏi ôn tập

### Câu 1

Đặc trưng nào mô tả trực tiếp khối lượng dữ liệu cần lưu trữ và xử lý?

A. Volume  
B. Venue  
C. Validity  
D. Vagueness  

**Đáp án:** A. **Giải thích:** Volume chỉ quy mô dữ liệu; Venue là nơi dữ liệu phân tán, Validity là tính hợp lệ, còn Vagueness là sự mơ hồ.

### Câu 2

Một nhóm cần kết hợp dữ liệu từ ứng dụng, hệ thống giao dịch và nền tảng phản hồi. Đặc trưng nào nhấn mạnh sự phân tán trên các hệ thống đó?

A. Variety  
B. Venue  
C. Value  
D. Veracity  

**Đáp án:** B. **Giải thích:** Venue tập trung vào các nền tảng và hệ thống khác nhau; Variety nói về các loại dữ liệu.

### Câu 3

Dữ liệu có định dạng đúng nhưng được thu thập từ nguồn thường xuyên sai lệch. Nhận định nào phù hợp nhất?

A. Dữ liệu chắc chắn có Value cao vì định dạng đúng.  
B. Đây chỉ là vấn đề Venue vì dữ liệu nằm trên Internet.  
C. Validity về định dạng không bảo đảm Veracity của nguồn.  
D. Variety tự động loại bỏ sai lệch của nguồn.  

**Đáp án:** C. **Giải thích:** Hợp lệ về hình thức không chứng minh nguồn đáng tin hay phản ánh thực tế.

### Câu 4

Việc các nguồn cập nhật với tốc độ khác nhau và thay đổi cấu trúc theo thời gian liên quan đến đặc trưng nào?

A. Value  
B. Vocabulary  
C. Volume  
D. Variability  

**Đáp án:** D. **Giải thích:** Variability bao gồm biến động cấu trúc và nhịp làm mới; các đặc trưng còn lại nói về ích lợi, ngữ nghĩa và khối lượng.

### Câu 5

(chọn nhiều) Nhóm phân tích dữ liệu lớn nên cân nhắc những việc nào?

A. Kiểm tra chất lượng và độ tin cậy của nguồn dữ liệu.  
B. Cho rằng mọi thông tin trực tuyến đều đúng nếu có nhiều lượt chia sẻ.  
C. Xem xét nguy cơ lộ dữ liệu cá nhân và giới hạn truy cập.  
D. Kiểm tra nhóm nào có thể bị thiếu hoặc chịu bất lợi trong kết quả.  

**Đáp án:** A, C, D. **Giải thích:** Cần kiểm tra nguồn, bảo vệ thông tin và xem xét công bằng; độ phổ biến không chứng minh thông tin đúng.

### Câu 6

Đúng hay sai: Nếu hai đại lượng trong dữ liệu lớn cùng tăng, điều đó đủ chứng minh đại lượng thứ nhất gây ra đại lượng thứ hai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tương quan không tự chứng minh quan hệ nhân quả; có thể có yếu tố khác hoặc xu hướng chung.

### Câu 7

Giả sử một dịch vụ muốn dùng phản hồi khách hàng để cải thiện quy trình. Nêu hai rủi ro đạo đức cần cân nhắc và một biện pháp phù hợp cho mỗi rủi ro.

**Đáp án:** Dịch vụ cần bảo vệ riêng tư bằng cách chỉ thu thập thông tin cần thiết và hạn chế quyền truy cập. Dịch vụ cũng cần kiểm tra thiên lệch trong phản hồi để tránh bỏ qua nhóm người ít có khả năng gửi ý kiến.

## 12. Tóm tắt kiến thức

- Dữ liệu lớn được tạo ra nhanh, có khối lượng đáng kể, đa dạng và thường đến từ nhiều nguồn.
- Mười chữ V giúp đặt câu hỏi về quy mô, tốc độ, loại dữ liệu, độ tin cậy, giá trị, tính hợp lệ, biến động, nền tảng, ngữ nghĩa và sự mơ hồ.
- Tiền xử lý hỗ trợ kiểm tra chất lượng, khả năng liên kết và dữ liệu bất thường; quy trình có thể lặp lại quanh bước tích hợp.
- Giá trị cần gắn với mục tiêu; tương quan không đủ để kết luận nhân quả.
- Đạo đức dữ liệu bao gồm riêng tư, bảo mật, khai thác thương mại, quyền lực và chính trị, sự thật, và công bằng xã hội.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Khái niệm Big Data và các đặc trưng chữ V
- Khái niệm tương quan và quan hệ nhân quả
- Nguyên tắc đạo đức dữ liệu

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Tổng quan khoa học dữ liệu](./04-on-tap-tong-quan-khoa-hoc-du-lieu.md) để hệ thống lại các khái niệm nền tảng trước khi chuyển sang thu thập dữ liệu.
