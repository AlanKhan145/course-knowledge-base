---
id: "gda-prepare--08"
title: "Dữ liệu rộng, dữ liệu dài và chuyển đổi dữ liệu"
description: "Phân biệt dữ liệu rộng và dài, chọn cấu trúc phù hợp, và giải thích các thao tác chuyển đổi dữ liệu thường gặp."
order: 8
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "cau-truc-du-lieu", "chuyen-doi-du-lieu"]
objectives:
  - "Giải thích đặc điểm của dữ liệu rộng và dữ liệu dài."
  - "So sánh ưu điểm và trường hợp sử dụng của hai cấu trúc."
  - "Liệt kê các thao tác chuyển đổi dữ liệu và mục đích của chúng."
  - "Vận dụng để chọn cấu trúc, chuyển đổi dữ liệu theo nhu cầu phân tích."
prerequisites:
  - "Dữ liệu dạng bảng, bản ghi, trường và bảng tính"
assessment: true
---

# Dữ liệu rộng, dữ liệu dài và chuyển đổi dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu rộng gom thông tin của mỗi đối tượng vào một hàng; dữ liệu dài dùng nhiều hàng để ghi các quan sát hoặc giai đoạn của đối tượng. Chọn đúng cấu trúc và chuyển đổi có chủ đích giúp dữ liệu dễ so sánh, phân tích và trao đổi giữa các công cụ.

## 1. Tổng quan

Sau khi nhận diện hàng, cột, bản ghi và trường, bước tiếp theo là xem dữ liệu đang được tổ chức theo chiều nào. Một bảng có thể lưu mỗi đối tượng trên một hàng hoặc lặp lại đối tượng qua nhiều hàng theo thời gian hay loại quan sát. Không có cấu trúc nào tốt nhất cho mọi việc: lựa chọn phụ thuộc vào câu hỏi phân tích và công cụ sẽ sử dụng. Bài này tiếp nối nội dung về bảng tính, bản ghi và trường; các kỹ thuật làm sạch sâu sẽ được học ở phần sau của khóa.

## 2. Mục tiêu học tập

- [ ] Giải thích đặc điểm của dữ liệu rộng và dữ liệu dài.
- [ ] So sánh ưu điểm và trường hợp sử dụng của hai cấu trúc.
- [ ] Liệt kê các thao tác chuyển đổi dữ liệu và mục đích của chúng.
- [ ] Chọn cấu trúc và đề xuất chuyển đổi phù hợp với yêu cầu phân tích.

## 3. Kiến thức cần chuẩn bị

Xem lại [Dữ liệu dạng bảng, bản ghi, trường và bảng tính](./07-du-lieu-dang-bang-ban-ghi-truong.md). Một hàng thường mô tả một bản ghi; một cột chứa các giá trị của một trường. Khi đọc cấu trúc, hãy hỏi: mỗi hàng đại diện cho đối tượng hay cho một lần quan sát của đối tượng? Câu trả lời giúp phân biệt dữ liệu rộng với dữ liệu dài.

## 4. Thử đoán trước

1. Nếu mỗi ngân hàng có một hàng và mỗi năm có một cột lãi suất, bảng thuộc dạng nào?
2. Nếu muốn thêm một năm mới, cấu trúc nào thường cần thêm cột?
3. Thay đổi tên cột để thống nhất có phải là chuyển đổi dữ liệu không?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu rộng

**Wide data** (dữ liệu rộng) đặt mỗi đối tượng dữ liệu trên một hàng duy nhất. Các cột chứa các giá trị hoặc biến khác nhau của đối tượng đó. Chẳng hạn, trong bảng thông tin nhân viên, mỗi người có một hàng; mã nhân viên, phòng ban và mức lương là các cột.

Cấu trúc này tập trung thông tin về một đối tượng, nên dễ nhìn và so sánh các đặc điểm giữa những đối tượng. Nó phù hợp khi chỉ có một vài biến số và không cần theo dõi biến số qua nhiều thời điểm hoặc giai đoạn.

### 5.2. Dữ liệu dài

**Long data** (dữ liệu dài) dùng nhiều hàng cho một đối tượng. Mỗi hàng là một điểm thời gian hoặc một quan sát; đối tượng xuất hiện lặp lại, mỗi lần tương ứng với một giai đoạn, chẳng hạn một năm dữ liệu.

Dạng này thích hợp khi theo dõi nhiều biến thay đổi theo thời gian. Khi cần thêm biến mới, thường chỉ cần thêm một cột chứa giá trị của biến đó thay vì tạo thêm nhiều cột theo từng giai đoạn. Nó cũng thường thuận tiện cho phân tích thống kê nâng cao và đồ thị phức tạp.

### 5.3. So sánh nhanh

| Khía cạnh | Dữ liệu rộng | Dữ liệu dài |
|---|---|---|
| Ý nghĩa một hàng | Một đối tượng | Một quan sát hoặc giai đoạn của đối tượng |
| Đối tượng xuất hiện | Một hàng duy nhất | Có thể xuất hiện ở nhiều hàng |
| Hình dung đơn giản | Mỗi biến/giá trị có cột riêng | Các quan sát được xếp xuống dưới nhau |
| Hợp với | So sánh vài biến giữa các đối tượng | Theo dõi nhiều biến, thời điểm; phân tích phức tạp |
| Thêm thời điểm | Có thể cần thêm cột | Thường thêm hàng |
| Thêm biến | Có thể làm bảng rộng thêm | Thường thêm một cột biến |

### 5.4. Chuyển đổi dữ liệu

**Data transformation** (chuyển đổi dữ liệu) là quá trình thay đổi định dạng, cấu trúc hoặc giá trị dữ liệu. Mục tiêu là làm dữ liệu thích hợp hơn với phân tích, cách lưu trữ hoặc hệ thống nhận dữ liệu. Chuyển đổi không đồng nghĩa với việc thay đổi tùy tiện ý nghĩa của dữ liệu.

Các thao tác thường gặp gồm:

- Thêm, sao chép hoặc nhân bản dữ liệu khi cần tạo trường dẫn xuất hay bản làm việc.
- Xóa trường hoặc bản ghi không cần thiết cho mục tiêu đã xác định.
- Chuẩn hóa tên biến để thống nhất, dễ hiểu và dễ dùng.
- Đổi tên, di chuyển hoặc kết hợp các cột.
- Ghép nối hai tập dữ liệu với nhau khi cấu trúc và khóa ghép phù hợp.
- Lưu tệp sang định dạng khác, chẳng hạn xuất bảng tính thành `.csv`.

### 5.5. Vì sao cần chuyển đổi?

Chuyển đổi giúp tổ chức dữ liệu hợp lý và dễ sử dụng; làm cho các hệ thống hoặc ứng dụng khác nhau có thể dùng chung dữ liệu; và hỗ trợ di chuyển dữ liệu giữa các hệ thống. Khi hai tập dữ liệu được đưa về định dạng tương thích, việc ghép chúng cũng thuận lợi hơn. Có thể bổ sung chi tiết để dữ liệu hiển thị đầy đủ, dễ hiểu hơn, hoặc chuẩn hóa cách biểu diễn để so sánh các giá trị theo tiêu chí tương đương.

### 5.6. Chọn cấu trúc theo nhiệm vụ

Dữ liệu rộng thường được ưu tiên để tạo bảng hoặc biểu đồ với một vài biến cho mỗi đối tượng, bao gồm biểu đồ đường đơn giản dùng các cột thời điểm. Dữ liệu dài thường được ưu tiên khi lưu nhiều biến của mỗi đối tượng qua nhiều thời điểm, hoặc khi cần phân tích thống kê nâng cao và tạo đồ thị phức tạp. Ví dụ, 60 năm lãi suất của nhiều ngân hàng là trường hợp có nhiều thời điểm; cách lưu dài có thể giữ năm và lãi suất thành giá trị theo từng hàng.

## 6. Giải thích chi tiết

Chọn cấu trúc bắt đầu từ câu hỏi. Nếu cần nhìn hồ sơ từng đối tượng cạnh nhau, dạng rộng thường trực quan. Nếu cần mô tả diễn biến theo thời gian, dạng dài thường thể hiện rõ quan hệ giữa đối tượng, thời điểm và giá trị. Hai cấu trúc có thể chứa cùng thông tin; khác biệt nằm ở cách biểu diễn và mức thuận tiện cho thao tác tiếp theo.

Chuyển đổi thường là một phần của chuẩn bị dữ liệu. Trước khi xóa hàng, đổi tên hay ghép bảng, cần biết nội dung mỗi trường, phạm vi bản ghi và mục tiêu sử dụng. Ví dụ, xóa một cột không dùng cho biểu đồ có thể hợp lý trong bản phân tích, nhưng xóa khỏi dữ liệu lưu trữ gốc có thể làm mất thông tin cần cho mục đích khác.

> [!TIP] Chọn theo câu hỏi
> Hãy viết rõ đơn vị của mỗi hàng trước khi chọn cấu trúc: “một khách hàng”, “một khách hàng trong một tháng” hay “một giao dịch”. Câu mô tả này giúp phát hiện bảng đang rộng hay dài và tránh đếm sai.

> [!WARNING] Ghép cần kiểm tra
> Ghép nối chỉ đáng tin khi các trường dùng để nối có ý nghĩa tương ứng và định dạng tương thích. Nếu mã đối tượng bị viết khác nhau, dữ liệu có thể không khớp hoặc bị ghép sai; hãy kiểm tra số hàng và các trường khóa sau khi ghép.

> [!NOTE] Tên cột rõ ràng
> Chuẩn hóa tên biến không chỉ là làm đẹp. Tên nhất quán giúp người đọc hiểu trường, giảm nhầm lẫn khi viết công thức và giúp hệ thống nhận dữ liệu đúng.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn theo dõi lãi suất của các ngân hàng qua nhiều năm. Một bảng rộng có thể để mỗi ngân hàng ở một hàng, còn mỗi năm là một cột: `ngan_hang`, `2022`, `2023`, `2024`. Cách này giúp nhìn nhanh vài năm của từng ngân hàng và có thể thuận tiện cho biểu đồ đường đơn giản.

Nếu cần phân tích chuỗi dài nhiều năm, hoặc thêm nhiều biến như loại lãi suất và khu vực, có thể chuyển sang dạng dài với các cột `ngan_hang`, `nam`, `loai_lai_suat`, `gia_tri`. Mỗi hàng ghi một ngân hàng ở một năm và một loại lãi suất.

Các bước suy nghĩ:

1. Xác định hàng hiện tại là gì: trong bảng rộng, một hàng là một ngân hàng; trong bảng dài, một hàng là một quan sát ngân hàng–năm–loại lãi suất.
2. Xác định nhiệm vụ: so sánh hồ sơ đơn giản hay phân tích biến động qua thời gian và nhiều biến.
3. Chọn cấu trúc theo công cụ và câu hỏi, không chỉ theo số cột nhìn thấy.
4. Nếu chuyển đổi, giữ bản gốc, kiểm tra kiểu dữ liệu của năm và giá trị, rồi đối chiếu số quan sát trước và sau. (Ở đây “giữ bản gốc” là biện pháp thực hành để có thể kiểm tra lại.)

Việc lưu 60 năm lãi suất cho các ngân hàng là ví dụ về dữ liệu nhiều thời điểm, thường phù hợp với dữ liệu dài. Nếu cần xuất tệp cho hệ thống khác, có thể lưu bảng đã chuẩn hóa dưới dạng `.csv`, rồi xác nhận dấu phân cách, tên cột và số hàng sau khi xuất.

## 8. Thực hành

Một nhóm có dữ liệu doanh số mỗi cửa hàng theo từng tháng, đồng thời cần so sánh doanh số với lượng khách. Hãy mô tả một cách tổ chức rộng và một cách tổ chức dài, rồi đề xuất cấu trúc cho phân tích nhiều tháng.

- [ ] Ghi rõ mỗi hàng đại diện cho gì trong từng cấu trúc.
- [ ] Liệt kê các cột cần có ở dạng rộng.
- [ ] Liệt kê các cột cần có ở dạng dài.
- [ ] Chọn cấu trúc và nêu lý do.
- [ ] Nêu một kiểm tra cần làm nếu ghép dữ liệu cửa hàng với bảng thông tin cửa hàng.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dạng rộng có thể dùng một hàng cho mỗi cửa hàng và các cột `doanh_so_thang_1`, `khach_thang_1`, `doanh_so_thang_2`, `khach_thang_2`… Dạng dài dùng các cột `cua_hang`, `thang`, `doanh_so`, `luot_khach`; mỗi hàng là một cửa hàng trong một tháng. Với phân tích nhiều tháng, dạng dài thường thuận tiện hơn vì mỗi tháng thêm hàng, còn hai biến đo lường nằm ở các cột nhất quán. Khi ghép thông tin cửa hàng, kiểm tra mã cửa hàng có cùng định dạng, duy nhất ở bảng thông tin và khớp với bảng doanh số.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu rộng với nhiều biến** — dữ liệu rộng nói về cách bố trí: một đối tượng trên một hàng; số cột nhiều hay ít không tự quyết định dạng.
- **Nhầm dữ liệu dài với dữ liệu nhiều đối tượng** — cùng một đối tượng có thể lặp lại qua nhiều hàng, mỗi hàng là một quan sát hoặc giai đoạn.
- **Nhầm thêm thời điểm với thêm biến** — trong dạng rộng, thời điểm mới thường thành cột; trong dạng dài, thường thành hàng.
- **Nhầm chuyển đổi với làm sạch hoàn toàn** — chuyển đổi thay đổi định dạng, cấu trúc hoặc giá trị; chất lượng còn cần được kiểm tra theo mục tiêu cụ thể.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả dữ liệu rộng bằng lời và nêu một tình huống phù hợp.
2. Hãy mô tả dữ liệu dài, giải thích vì sao một đối tượng có thể xuất hiện nhiều lần.
3. Nêu ba thao tác chuyển đổi và lợi ích của mỗi thao tác.
4. Nếu có dữ liệu 60 năm lãi suất cho nhiều ngân hàng, bạn chọn cấu trúc nào và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Trong dữ liệu rộng, mỗi hàng thường đại diện cho điều gì?

A. Một đối tượng duy nhất  
B. Một trường dữ liệu  
C. Một định dạng tệp  
D. Một thao tác chuyển đổi  

**Đáp án:** A. **Giải thích:** Dữ liệu rộng tập trung mỗi đối tượng trên một hàng; trường thường được biểu diễn bằng cột.

### Câu 2

Một bảng theo dõi nhiều năm cho mỗi ngân hàng cần phân tích thống kê nâng cao. Cấu trúc nào thường phù hợp hơn?

A. Bỏ cột năm  
B. Dữ liệu dài  
C. Chỉ giữ một ngân hàng  
D. Dữ liệu rộng bắt buộc  

**Đáp án:** B. **Giải thích:** Dữ liệu dài phù hợp với nhiều quan sát qua thời gian và phân tích phức tạp. Các phương án còn lại làm mất hoặc hạn chế dữ liệu mà không giải quyết nhu cầu.

### Câu 3

Thao tác nào là ví dụ chuyển đổi dữ liệu?

A. Chỉ xem bảng mà không sửa  
B. Gửi bảng cho đồng nghiệp  
C. Xuất bảng tính thành tệp `.csv`  
D. Đóng ứng dụng bảng tính  

**Đáp án:** C. **Giải thích:** Lưu dữ liệu sang định dạng tệp khác làm thay đổi định dạng biểu diễn. Các hành động còn lại không tự thay đổi dữ liệu.

### Câu 4

Những lợi ích nào có thể đạt được khi chuyển đổi dữ liệu? (chọn nhiều)

A. Làm dữ liệu tương thích giữa các ứng dụng  
B. Đảm bảo mọi phân tích đều đúng  
C. Hỗ trợ ghép các dữ liệu cùng định dạng  
D. Giúp so sánh theo tiêu chí tương đương  

**Đáp án:** A, C, D. **Giải thích:** Tương thích, ghép dữ liệu và so sánh là các mục đích của chuyển đổi. Chuyển đổi tự nó không đảm bảo mọi phân tích chính xác.

### Câu 5

Đúng hay sai: trong dữ liệu dài, một đối tượng có thể xuất hiện ở nhiều hàng, mỗi hàng ghi một giai đoạn hoặc quan sát.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là đặc trưng của dữ liệu dài. Dạng rộng thường tập trung mỗi đối tượng trên một hàng.

### Câu 6

Muốn so sánh trực quan một vài biến giữa các đối tượng, cấu trúc nào thường thuận tiện?

A. Dữ liệu không có hàng  
B. Dữ liệu dài trong mọi trường hợp  
C. Tệp văn bản không có cột  
D. Dữ liệu rộng  

**Đáp án:** D. **Giải thích:** Dữ liệu rộng đặt các đặc điểm của đối tượng trên cùng hàng, thuận tiện để nhìn và so sánh. Các lựa chọn khác không mô tả cấu trúc phù hợp.

### Câu 7

Nêu ngắn gọn một khác biệt giữa thêm một thời điểm trong dữ liệu rộng và dữ liệu dài.

**Đáp án:** Trong dữ liệu rộng, thời điểm mới thường cần một cột mới. Trong dữ liệu dài, thời điểm mới thường được ghi bằng một hoặc nhiều hàng mới.

## 12. Tóm tắt kiến thức

- Dữ liệu rộng đặt mỗi đối tượng trên một hàng; các cột chứa những giá trị hoặc biến khác nhau.
- Dữ liệu dài có thể lặp lại đối tượng qua nhiều hàng, mỗi hàng ghi một quan sát hoặc giai đoạn.
- Dạng rộng tiện so sánh vài biến giữa các đối tượng; dạng dài phù hợp với nhiều thời điểm và phân tích phức tạp.
- Chuyển đổi dữ liệu là thay đổi định dạng, cấu trúc hoặc giá trị để phục vụ tổ chức, tương thích, di chuyển, ghép, bổ sung chi tiết và so sánh.
- Các thao tác gồm thêm, sao chép, xóa có chủ đích, chuẩn hóa tên, đổi/chuyển/kết hợp cột, ghép tập dữ liệu và xuất định dạng khác như `.csv`.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./09-on-tap-module-1.md) để củng cố các khái niệm về cấu trúc và chuẩn bị dữ liệu trong module.
