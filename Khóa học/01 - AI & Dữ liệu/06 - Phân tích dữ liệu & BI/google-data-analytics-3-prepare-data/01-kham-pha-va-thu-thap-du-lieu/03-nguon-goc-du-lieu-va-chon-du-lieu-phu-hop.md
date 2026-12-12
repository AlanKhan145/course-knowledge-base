---
id: "gda-prepare--03"
title: "Nguồn gốc dữ liệu và cách chọn dữ liệu phù hợp với nhu cầu"
description: "Bạn sẽ phân biệt các nguồn dữ liệu và chọn dữ liệu, mẫu, thời điểm cùng cách thu thập phù hợp với câu hỏi phân tích."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "nguon-du-lieu", "chon-du-lieu"]
objectives:
  - "Giải thích và phân biệt dữ liệu bên thứ nhất, bên thứ hai và bên thứ ba."
  - "Đánh giá dữ liệu theo độ chính xác, sự thiên vị và tính đáng tin cậy."
  - "Phân biệt tập hợp với mẫu và chọn lượng dữ liệu phù hợp với mục tiêu."
  - "Vận dụng câu hỏi phân tích để chọn loại dữ liệu, khung thời gian và phương pháp thu thập."
prerequisites:
  - "Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu"
assessment: true
---

# Nguồn gốc dữ liệu và cách chọn dữ liệu phù hợp với nhu cầu

> [!SUMMARY] Tóm tắt nhanh
> Biết dữ liệu đến từ đâu giúp bạn đánh giá chất lượng và giới hạn của nó. Bài này hướng dẫn chọn đúng dữ liệu, phạm vi, thời gian và cách thu thập để trả lời câu hỏi phân tích.

## 1. Tổng quan

Sau khi xác định dữ liệu được tạo ra và thu thập thế nào, bước tiếp theo là xem ai đã thu thập dữ liệu và dữ liệu có phù hợp với câu hỏi hay không. Một tập dữ liệu lớn vẫn có thể không hữu ích nếu nó đo sai điều cần biết. Bạn cũng cần quyết định nên xem toàn bộ tập hợp hay một mẫu, dùng dữ liệu lịch sử hay thu thập mới. Những quyết định này giúp phân tích tập trung và có cơ sở hơn.

## 2. Mục tiêu học tập

- [ ] Giải thích và phân biệt dữ liệu bên thứ nhất, bên thứ hai và bên thứ ba.
- [ ] Đánh giá dữ liệu theo độ chính xác, sự thiên vị và tính đáng tin cậy.
- [ ] Phân biệt tập hợp với mẫu và chọn lượng dữ liệu phù hợp với mục tiêu.
- [ ] Vận dụng câu hỏi phân tích để chọn loại dữ liệu, khung thời gian và phương pháp thu thập.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu](./02-du-lieu-duoc-tao-ra-va-cach-thu-thap.md). Bài đó giúp phân biệt dữ liệu được tạo tự động, quan sát hoặc thu thập trực tiếp. Hai điều cần nhớ: câu hỏi phân tích xác định loại thông tin cần có; dữ liệu chỉ có giá trị khi đo đúng đối tượng và khoảng thời gian liên quan.

## 4. Thử đoán trước

1. Vì sao dữ liệu do chính tổ chức thu thập thường được ưu tiên?
2. Nếu không thể khảo sát mọi xe trong thành phố, bạn có thể làm gì?
3. Khi cần trả lời ngay, nên bắt đầu bằng dữ liệu lịch sử hay chờ thu thập dữ liệu mới?

## 5. Kiến thức cốt lõi

### 5.1. Ai thu thập dữ liệu?

**First-party data** (dữ liệu bên thứ nhất) do cá nhân hoặc nhóm sử dụng nguồn lực của mình trực tiếp thu thập. Tổ chức thường ưu tiên loại này vì họ hiểu rõ cách dữ liệu được tạo ra, đối tượng nào được đo và quy trình ghi nhận ra sao.

**Second-party data** (dữ liệu bên thứ hai) là dữ liệu một nhóm khác thu thập trực tiếp từ nhóm đối tượng cụ thể rồi chia sẻ hoặc bán lại cho bên sử dụng. Chẳng hạn, một tổ chức thực hiện nghiên cứu giao thông rồi bán dữ liệu nghiên cứu đó. Trong ví dụ khác, công ty thẻ tín dụng thu thập dữ liệu khách hàng của mình và bán dữ liệu cho cửa hàng tạp hóa; với cửa hàng, đây là dữ liệu bên thứ hai.

**Third-party data** (dữ liệu bên thứ ba) được mua hoặc cung cấp bởi một bên không trực tiếp thu thập dữ liệu đó. Dữ liệu thường được tổng hợp từ nhiều nguồn bên ngoài. Vì đường đi và cách kết hợp dữ liệu có thể phức tạp, người phân tích cần kiểm tra kỹ độ chính xác và độ đáng tin cậy.

| Loại dữ liệu | Ai trực tiếp thu thập? | Điểm cần nhớ |
|---|---|---|
| Bên thứ nhất | Chính cá nhân hoặc tổ chức sử dụng | Biết rõ quy trình và xuất xứ |
| Bên thứ hai | Một nhóm khác thu thập từ đối tượng của họ | Được chia sẻ hoặc bán lại cho bên sử dụng |
| Bên thứ ba | Nhà cung cấp không trực tiếp thu thập | Có thể kết hợp nhiều nguồn, cần thẩm định |

### 5.2. Kiểm tra chất lượng và mức liên quan

Trước khi chọn dữ liệu, hãy xem xét **độ chính xác** (mức dữ liệu phản ánh đúng sự việc), **sự thiên vị** (một khuynh hướng làm kết quả nghiêng về một nhóm hoặc kết luận nhất định) và **tính đáng tin cậy** (mức có thể tin vào quy trình, nguồn và kết quả). Đây là các câu hỏi kiểm tra ban đầu; đánh giá thiên lệch sâu hơn sẽ được học ở Module 2.

Dữ liệu cần liên quan trực tiếp đến vấn đề cần giải quyết. Nếu câu hỏi là vì sao giao thông ùn tắc vào một số thời điểm, lưu lượng xe theo tuyến và theo giờ có ích hơn dữ liệu tài chính chung của thành phố. Tránh đưa vào phân tích các trường dữ liệu chỉ vì chúng có sẵn.

### 5.3. Tập hợp, mẫu và lượng dữ liệu

**Population** (tập hợp) là toàn bộ các giá trị hoặc đối tượng thuộc phạm vi nghiên cứu. Ví dụ: nếu nghiên cứu xe cộ trong một thành phố, tập hợp có thể là tất cả xe cộ trong phạm vi đó.

**Sample** (mẫu) là một phần được lấy từ tập hợp để đại diện cho tập hợp. Mẫu giúp giảm khối lượng công việc khi không thể thu thập dữ liệu của mọi đối tượng. Có thể chọn mẫu ngẫu nhiên, hoặc chọn có chủ đích theo một điểm hay khu vực cụ thể trong phạm vi phân tích. Cách chọn phụ thuộc câu hỏi; mẫu chỉ đại diện tốt khi phương pháp chọn phù hợp với điều cần kết luận.

### 5.4. Chọn loại dữ liệu và khung thời gian

Loại dữ liệu phải khớp với mục tiêu. Muốn tìm ngày có lưu lượng giao thông cao, cần dữ liệu lưu lượng gắn với ngày tháng. Muốn phân tích xu hướng, cần dữ liệu chuỗi thời gian có mốc thời gian để so sánh các kỳ và nhận ra thay đổi.

**Khung thời gian** là khoảng thời gian dữ liệu cần bao phủ hoặc khoảng thời gian bạn sẽ thu thập dữ liệu mới. Nếu cần câu trả lời ngay, dữ liệu lịch sử sẵn có thường là điểm bắt đầu hợp lý. Nếu cần hiểu xu hướng dài hạn hoặc dữ liệu lịch sử không đủ, có thể phải thu thập dữ liệu trong một khoảng thời gian xác định.

### 5.5. Chọn cách thu thập

Cuối cùng, quyết định tự thu thập dữ liệu hay nhận, xin quyền truy cập hoặc mua từ bên khác. Quyết định cần cân nhắc mục tiêu, độ sẵn có, thời gian và mức kiểm soát mong muốn. Với lượng dữ liệu, một mẫu ngẫu nhiên từ dữ liệu hiện có có thể phù hợp cho một số dự án; dự án khác cần thu thập có chọn lọc theo tiêu chí cụ thể. Không có một cỡ mẫu hay phương pháp duy nhất phù hợp cho mọi câu hỏi.

## 6. Giải thích chi tiết

Quy trình chọn dữ liệu nên bắt đầu từ vấn đề kinh doanh hoặc câu hỏi phân tích, rồi mới tìm dữ liệu. Nếu bắt đầu bằng một tập dữ liệu hấp dẫn nhưng không xác định điều cần trả lời, bạn dễ bị phân tâm bởi thông tin không liên quan. Hãy viết câu hỏi thành những đại lượng có thể quan sát: đối tượng nào, chỉ số nào, ở đâu và trong khoảng thời gian nào.

Sau đó, kiểm tra dữ liệu có đo đúng các đại lượng đó không. Chẳng hạn, số lượt xe đi qua một điểm không tự động cho biết toàn bộ tình trạng giao thông của thành phố. Nó có thể hữu ích cho điểm đó, nhưng cần thêm điểm đo hoặc mẫu phù hợp nếu muốn khái quát rộng hơn.

> [!TIP] Mẹo
> Trước khi tải hoặc mua dữ liệu, hãy viết một câu: “Tôi cần dữ liệu về ___ để trả lời ___ trong phạm vi ___.” Nếu không điền được các chỗ này, hãy làm rõ câu hỏi trước.

Xem xét xuất xứ không thay thế việc kiểm tra chất lượng. Dữ liệu bên thứ nhất vẫn có thể thiếu, ghi sai hoặc chỉ phản ánh một nhóm khách hàng. Ngược lại, dữ liệu từ bên ngoài vẫn có thể hữu ích nếu phương pháp thu thập rõ ràng và phù hợp. Tên loại dữ liệu nói về quan hệ giữa người thu thập và người sử dụng; nó không tự bảo đảm dữ liệu tốt.

> [!WARNING] Cẩn trọng
> Đừng mặc định một mẫu nhỏ hoặc mẫu thuận tiện đại diện cho mọi người. Nếu mẫu chỉ gồm người đi qua một nút giao vào giờ cao điểm, kết quả có thể không mô tả giờ thấp điểm hay các khu vực khác.

Khung thời gian cũng ảnh hưởng đến kết luận. Một lát cắt tại một thời điểm có thể trả lời câu hỏi tức thời, nhưng không cho biết xu hướng. Dữ liệu lịch sử tiết kiệm thời gian khi cần câu trả lời nhanh, song cần kiểm tra xem kỳ dữ liệu có đủ mới và có cùng cách đo với nhu cầu hiện tại không. Nếu cần kết luận về thay đổi dài hạn, hãy xác định trước khoảng theo dõi và tần suất ghi nhận.

## 7. Ví dụ minh họa

Giả sử một nhóm quy hoạch muốn biết giờ nào một tuyến đường thường đông nhất và liệu tình trạng có thay đổi theo mùa hay không.

1. **Nêu câu hỏi:** xác định lưu lượng theo giờ trên tuyến đường, đồng thời so sánh qua các giai đoạn. Lý do: câu hỏi đòi hỏi cả chỉ số lưu lượng và mốc thời gian.
2. **Chọn loại dữ liệu:** dùng số lượt xe gắn với ngày, giờ và vị trí đo. Dữ liệu tài chính không trả lời trực tiếp câu hỏi này.
3. **Chọn nguồn:** nếu thành phố đã có cảm biến, dữ liệu do cơ quan tự thu thập là dữ liệu bên thứ nhất. Nếu một viện nghiên cứu thu thập dữ liệu giao thông rồi bán cho nhóm, đó là dữ liệu bên thứ hai. Nếu một nhà cung cấp tổng hợp nhiều bộ dữ liệu mà không tự đo, đó là dữ liệu bên thứ ba.
4. **Thẩm định:** hỏi dữ liệu được ghi nhận thế nào, cảm biến có hoạt động đều không, phạm vi có thiếu đoạn đường nào không, và quy trình có đáng tin cậy không. Không chọn nguồn chỉ vì có nhiều dòng dữ liệu.
5. **Chọn lượng dữ liệu:** nếu dữ liệu cảm biến bao phủ toàn tuyến và toàn kỳ quan tâm, có thể dùng toàn bộ. Nếu không thể đo mọi vị trí, chọn mẫu vị trí hoặc thời điểm có lý do rõ ràng; mẫu ngẫu nhiên có thể phù hợp khi muốn đại diện rộng, còn chọn điểm cụ thể phù hợp khi chỉ nghiên cứu điểm đó.
6. **Chọn khung thời gian và cách làm:** dùng dữ liệu lịch sử để trả lời nhanh nếu nó bao phủ các kỳ cần so sánh. Nếu thiếu dữ liệu theo mùa, lên kế hoạch thu thập mới trong khoảng thời gian đủ cho mục tiêu dài hạn.

Kết quả của bước chọn dữ liệu là một phạm vi có thể giải thích được: dữ liệu nào cần, lấy từ đâu, bao phủ ai hoặc khu vực nào, và trong thời gian nào.

## 8. Thực hành

Một cửa hàng muốn tìm ngày trong tuần có lượng khách đông nhất để sắp lịch nhân viên. Cửa hàng có dữ liệu lượt giao dịch theo ngày trong hệ thống bán hàng; một công ty thẻ tín dụng chào bán dữ liệu khách hàng; một nhà cung cấp khác bán bộ dữ liệu tổng hợp từ nhiều nguồn. Hãy chọn loại dữ liệu, phạm vi và cách tiếp cận. Sau đó tự kiểm tra:

- [ ] Tôi đã xác định chỉ số và mốc thời gian cần có chưa?
- [ ] Tôi đã chọn nguồn có dữ liệu liên quan trực tiếp chưa?
- [ ] Tôi đã phân biệt đúng dữ liệu bên thứ nhất, thứ hai và thứ ba chưa?
- [ ] Tôi đã quyết định dùng toàn bộ dữ liệu sẵn có hay mẫu, và nêu lý do chưa?
- [ ] Tôi đã kiểm tra độ chính xác, sự thiên vị và tính đáng tin cậy chưa?

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bắt đầu với dữ liệu giao dịch theo ngày mà cửa hàng tự thu thập: đây là dữ liệu bên thứ nhất và gắn trực tiếp với mục tiêu tìm ngày đông khách. Chọn khoảng thời gian đủ để so sánh các ngày trong tuần, kiểm tra giao dịch bị thiếu hoặc ghi nhận không nhất quán. Nếu dữ liệu bao phủ toàn bộ giao dịch trong kỳ phù hợp, có thể dùng toàn bộ thay vì mua thêm dữ liệu khách hàng. Dữ liệu công ty thẻ tín dụng là bên thứ hai đối với cửa hàng nếu công ty thu thập trực tiếp từ đối tượng của mình rồi bán lại; dữ liệu nhà cung cấp tổng hợp mà nhà cung cấp không tự thu thập là bên thứ ba. Hai bộ dữ liệu sau không cần thiết nếu không giúp trả lời câu hỏi tốt hơn.

</details>

## 9. Những lỗi thường gặp

- **Nhầm bên thứ hai với bên thứ ba** — bên thứ hai được một nhóm khác trực tiếp thu thập rồi bán hoặc chia sẻ; bên thứ ba thường do nhà cung cấp không trực tiếp thu thập, có thể tổng hợp từ nhiều nguồn.
- **Nhầm tập hợp với mẫu** — tập hợp là toàn bộ phạm vi nghiên cứu; mẫu chỉ là một phần được chọn từ đó.
- **Nhầm dữ liệu sẵn có với dữ liệu phù hợp** — có sẵn không có nghĩa là đo đúng câu hỏi, phạm vi hoặc thời gian.
- **Nhầm nhiều dữ liệu với dữ liệu đáng tin** — số lượng lớn không tự chứng minh độ chính xác, tính đại diện hay độ tin cậy.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời cho bốn gợi ý sau vào ghi chú cá nhân:

1. Dữ liệu bên thứ nhất, bên thứ hai và bên thứ ba khác nhau ở điểm nào?
2. Vì sao nhà phân tích cần xác định câu hỏi trước khi chọn dữ liệu?
3. Khi nào nên dùng tập hợp, khi nào có thể dùng mẫu?
4. Khung thời gian ảnh hưởng thế nào đến việc chọn dữ liệu lịch sử hay thu thập mới?

## 11. Câu hỏi ôn tập

### Câu 1

Loại dữ liệu nào thường được ưu tiên vì người sử dụng biết nó được thu thập trong tổ chức của mình?

A. Dữ liệu bên thứ ba  
B. Dữ liệu bên thứ hai  
C. Dữ liệu bên thứ nhất  
D. Dữ liệu tổng hợp  

**Đáp án:** C. **Giải thích:** Dữ liệu bên thứ nhất do chính cá nhân hoặc tổ chức sử dụng thu thập nên họ thường hiểu rõ xuất xứ. A là dữ liệu từ nhà cung cấp không trực tiếp thu thập; B do nhóm khác thu thập rồi bán hoặc chia sẻ; D mô tả cách tổng hợp chứ không xác định quan hệ bên thứ nhất.

### Câu 2

Một chuỗi cửa hàng tạp hóa mua dữ liệu khách hàng từ công ty thẻ tín dụng. Công ty thẻ tín dụng đã thu thập dữ liệu trực tiếp từ khách hàng của mình. Cửa hàng dùng dữ liệu để xác định khách hàng trung thành và gửi ưu đãi. Cửa hàng đang dùng loại dữ liệu nào?

A. Dữ liệu bên thứ nhất  
B. Dữ liệu bên thứ hai  
C. Dữ liệu bên thứ ba  
D. Dữ liệu nội bộ  

**Đáp án:** B. **Giải thích:** Công ty thẻ tín dụng là bên trực tiếp thu thập, sau đó bán dữ liệu cho cửa hàng; với cửa hàng, đó là dữ liệu bên thứ hai. A sẽ là dữ liệu do cửa hàng tự thu thập. C thường do bên cung cấp không trực tiếp thu thập, có thể tổng hợp nhiều nguồn. D nói dữ liệu nội bộ của cửa hàng, không phù hợp tình huống mua từ công ty khác.

### Câu 3

Thuật ngữ nào chỉ toàn bộ các giá trị hoặc đối tượng có thể có trong phạm vi một nghiên cứu?

A. Mẫu  
B. Đại diện  
C. Nguồn  
D. Tập hợp  

**Đáp án:** D. **Giải thích:** Tập hợp là toàn bộ phạm vi được nghiên cứu, chẳng hạn tất cả xe cộ trong một thành phố. Mẫu là một phần của tập hợp; đại diện là tính chất mong muốn của mẫu; nguồn là nơi dữ liệu xuất phát.

### Câu 4

Một nhóm muốn tìm ngày có lưu lượng giao thông cao nhất. Loại dữ liệu nào phù hợp trực tiếp nhất?

A. Số lượt xe gắn với ngày đo  
B. Ngân sách bảo trì đường  
C. Danh sách nhân viên thành phố  
D. Tổng doanh thu của doanh nghiệp địa phương  

**Đáp án:** A. **Giải thích:** Số lượt xe kèm ngày tháng cho phép so sánh lưu lượng theo ngày. B, C và D không đo trực tiếp lưu lượng xe.

### Câu 5

Một nhà phân tích cần câu trả lời nhanh. Dữ liệu lịch sử đã có sẵn thường là lựa chọn khởi đầu hợp lý nếu đáp ứng câu hỏi. (Đúng/Sai)

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dữ liệu lịch sử có thể tiết kiệm thời gian khi cần kết quả ngay. Tuy vậy vẫn cần kiểm tra độ mới, phạm vi và cách đo; nếu không phù hợp, có thể phải thu thập mới.

### Câu 6

Một dự án muốn kết luận về lưu lượng xe trên toàn thành phố. Có thể chọn mẫu ngẫu nhiên từ các lượt xe đã ghi nhận, nhưng nhóm chỉ lấy dữ liệu tại một nút giao vào giờ cao điểm. Đánh giá nào phù hợp nhất?

A. Mẫu chắc chắn đại diện vì được ghi nhận bằng cảm biến  
B. Mẫu chỉ phù hợp để mô tả điểm và thời điểm đó, chưa đại diện toàn thành phố  
C. Mẫu là tập hợp vì có nhiều lượt xe  
D. Mẫu đáng tin cậy vì dữ liệu được thu thập tự động  

**Đáp án:** B. **Giải thích:** Phạm vi mẫu chỉ gồm một điểm và giờ cao điểm nên chưa hỗ trợ kết luận cho toàn thành phố. Cảm biến không tự bảo đảm tính đại diện hay độ tin cậy; nhiều lượt đo cũng không biến mẫu thành tập hợp.

### Câu 7

Nêu hai điều cần làm rõ trước khi quyết định tự thu thập dữ liệu hay nhận hoặc mua dữ liệu từ bên khác.

**Đáp án:** Cần xác định dữ liệu nào trả lời trực tiếp câu hỏi và phạm vi hoặc thời gian cần bao phủ. Sau đó cân nhắc nguồn sẵn có, thời gian, khả năng kiểm soát và mức tin cậy của quy trình thu thập.

### Câu 8

Một nhóm đánh giá bộ dữ liệu trước khi dùng. (Chọn nhiều) Những yếu tố nào cần kiểm tra?

A. Độ chính xác  
B. Mức độ liên quan đến câu hỏi  
C. Sự thiên vị  
D. Tính đáng tin cậy  

**Đáp án:** A, B, C, D. **Giải thích:** Cả bốn yếu tố đều quan trọng: dữ liệu cần phản ánh đúng sự việc, liên quan đến mục tiêu, không bị thiên lệch làm méo kết quả và có quy trình đủ đáng tin. Chỉ xem xét một vài yếu tố có thể khiến nhóm bỏ qua hạn chế quan trọng.
## 12. Tóm tắt kiến thức

- Dữ liệu bên thứ nhất do chính người sử dụng thu thập; bên thứ hai do nhóm khác thu thập trực tiếp rồi chia sẻ hoặc bán; bên thứ ba đến từ nhà cung cấp không trực tiếp thu thập.
- Kiểm tra độ chính xác, sự thiên vị, tính đáng tin cậy và mức liên quan trước khi phân tích.
- Tập hợp là toàn bộ phạm vi; mẫu là một phần được chọn để giảm công việc, nhưng cần phù hợp với kết luận mong muốn.
- Chọn loại dữ liệu, mốc thời gian và khung thời gian dựa trên câu hỏi; xu hướng cần dữ liệu chuỗi thời gian.
- Quyết định dùng dữ liệu lịch sử hay thu thập mới, và tự thu thập hay nhận từ bên khác, dựa trên mục tiêu và điều kiện dự án.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc](./04-cac-loai-du-lieu-va-dinh-dang.md) để nhận diện loại dữ liệu phù hợp với phân tích.
