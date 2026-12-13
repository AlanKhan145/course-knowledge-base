---
id: "gda-process--10"
title: "Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch"
description: "Giải thích cách nhận diện dữ liệu bẩn, lợi ích của dữ liệu sạch và vai trò của các bên trong quy trình làm sạch."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lam-sach-du-lieu", "bang-tinh"]
objectives:
  - "Giải thích dữ liệu bẩn và dữ liệu sạch bằng các tiêu chí cụ thể."
  - "So sánh tác động của dữ liệu bẩn và lợi ích của dữ liệu sạch đối với phân tích."
  - "Liệt kê các nguyên nhân phổ biến làm dữ liệu kém chất lượng."
  - "Mô tả vai trò của nhà phân tích, kỹ sư dữ liệu và chuyên gia kho dữ liệu trong việc duy trì dữ liệu sạch."
prerequisites:
  - "Ôn tập Module 1: thuật ngữ và đề kiểm tra"
assessment: true
---

# Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch

> [!SUMMARY] Tóm tắt nhanh
> Dữ liệu bẩn có thể khiến phân tích sai, chậm hoặc không dùng được. Hiểu thế nào là dữ liệu sạch và ai chịu trách nhiệm ở từng khâu giúp bạn bắt đầu quy trình làm sạch có mục đích.

## 1. Tổng quan

Dữ liệu thường được tạo ra từ nhiều người, quy trình và hệ thống, nên sai sót hoặc khác biệt định dạng có thể tích tụ. Khi dữ liệu không đầy đủ, không chính xác hoặc không liên quan, kết quả phân tích khó đáng tin cậy. Trong Module 2, bài này đặt nền tảng về lý do cần làm sạch, trước khi đi sâu vào từng lỗi và thao tác trên bảng tính. Làm sạch tốt giúp dự án trôi chảy hơn, nhưng không có nghĩa là phải thay đổi dữ liệu chỉ để nó trông gọn gàng.

## 2. Mục tiêu học tập

- [ ] Giải thích dữ liệu bẩn và dữ liệu sạch bằng các tiêu chí cụ thể.
- [ ] So sánh tác động của dữ liệu bẩn và lợi ích của dữ liệu sạch đối với phân tích.
- [ ] Liệt kê các nguyên nhân phổ biến làm dữ liệu kém chất lượng.
- [ ] Mô tả vai trò của nhà phân tích, kỹ sư dữ liệu và chuyên gia kho dữ liệu.

## 3. Kiến thức cần chuẩn bị

Bạn vừa hoàn thành [Ôn tập Module 1: thuật ngữ và đề kiểm tra](../01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/09-on-tap-module-1.md). Hãy nhớ rằng phân tích bắt đầu từ câu hỏi cần trả lời và dữ liệu được chuẩn bị cho mục tiêu đó. Hai ý cần giữ lại là **tính toàn vẹn dữ liệu** (mức độ dữ liệu được duy trì chính xác và nhất quán) và tính phù hợp: một trường có thể đúng nhưng vẫn không cần thiết cho câu hỏi đang phân tích.

## 4. Thử đoán trước

1. Nếu cùng một khách hàng xuất hiện hai lần do lỗi nhập liệu, tổng số khách hàng có thể bị ảnh hưởng ra sao?
2. Một ô trống có luôn là dữ liệu sai không? Vì sao?
3. Ai có thể tham gia giữ dữ liệu sạch ngoài nhà phân tích?

## 5. Kiến thức cốt lõi

### 5.1. Dữ liệu bẩn và dữ liệu sạch

**Dirty data** (dữ liệu bẩn) là dữ liệu không hoàn chỉnh, không chính xác hoặc không liên quan đến mục tiêu phân tích. Dữ liệu bẩn thường có sai sót, bản ghi lặp, ô trống hoặc cách ghi không nhất quán. Một lỗi nhỏ có thể khiến phép đếm, phép gộp hoặc kết luận bị lệch.

**Clean data** (dữ liệu sạch) là dữ liệu đầy đủ, chính xác và phù hợp với mục tiêu. “Đầy đủ” không nhất thiết có nghĩa mọi ô đều phải có giá trị: đôi khi trường đó không áp dụng hoặc được phép để trống. Điều quan trọng là trạng thái dữ liệu phải được hiểu và xử lý đúng với mục tiêu.

| Tiêu chí | Dữ liệu bẩn | Dữ liệu sạch |
|---|---|---|
| Mức độ đầy đủ | Thiếu trường cần thiết hoặc thiếu thông tin không được giải thích | Có đủ thông tin cần cho mục tiêu, hoặc phần thiếu được nhận diện rõ |
| Độ chính xác | Có giá trị nhập sai hoặc không phản ánh thực tế | Giá trị đã được kiểm tra theo quy tắc và bằng chứng phù hợp |
| Tính nhất quán | Cùng một ý được ghi theo nhiều cách | Quy ước ghi được áp dụng nhất quán |
| Tính liên quan | Có thông tin không phục vụ câu hỏi | Trường dữ liệu phù hợp với phân tích |
| Tác động | Phân tích khó hoặc không thể sử dụng đáng tin | Dễ phân tích hơn, hỗ trợ nhận diện mẫu và quyết định tốt hơn |

### 5.2. Vì sao dữ liệu kém chất lượng đáng quan tâm

Theo một ước tính do IBM nêu, dữ liệu kém chất lượng gây tổn thất 3,1 nghìn tỷ đô la mỗi năm tại Mỹ. Đây là con số được trích dẫn trong tài liệu khóa học, không phải phép đo cho mọi tổ chức hay mọi năm. Với từng dự án, tác động có thể nhỏ như mất thời gian sửa báo cáo hoặc lớn hơn như quyết định kinh doanh sai.

Lỗi nhỏ có thể lan rộng. Nếu một danh mục bị nhập sai, tổng doanh thu theo danh mục có thể sai; nếu một khách hàng bị đếm lặp, quy mô khách hàng có thể bị thổi phồng. Kết quả vì vậy không được đảm bảo chính xác chỉ vì công thức tính đúng.

### 5.3. Dữ liệu bẩn hình thành như thế nào

Nguyên nhân chính thường là lỗi con người, dù lỗi có thể phát sinh trong quy trình hoặc hệ thống chứ không chỉ do một cá nhân. Những trường hợp thường gặp gồm nhập sai dữ liệu, định dạng không đồng nhất, trường dữ liệu trống và bản ghi trùng lặp. Dữ liệu bên ngoài thường khó xử lý hơn vì các tổ chức có thể dùng quy ước, cấu trúc và định dạng khác nhau.

### 5.4. Làm sạch hỗ trợ dự án và công cụ

Dữ liệu sạch giúp dự án diễn ra trôi chảy hơn: nhà phân tích dành ít thời gian truy tìm lỗi lặp lại và có thể tập trung vào câu hỏi. Dữ liệu sạch cũng giúp nhận diện mẫu và hỗ trợ ra quyết định phù hợp hơn.

SQL (ngôn ngữ truy vấn có cấu trúc) có thể lọc, biến đổi và tổng hợp dữ liệu, nhưng câu lệnh chạy đúng cú pháp không bảo đảm dữ liệu đầu vào đúng. SQL hữu ích hơn khi các vấn đề chất lượng đã được phát hiện và xử lý; công cụ không tự làm cho dữ liệu sai trở thành đúng.

### 5.5. Ai tham gia làm sạch và duy trì dữ liệu

| Vai trò | Đóng góp thường gặp |
|---|---|
| Nhà phân tích dữ liệu | Kiểm tra dữ liệu phù hợp câu hỏi, phát hiện bất thường và làm sạch phần dữ liệu mình sử dụng |
| Kỹ sư dữ liệu | Chuyển đổi, duy trì và kiểm tra luồng dữ liệu giữa các hệ thống |
| Chuyên gia kho dữ liệu | Lưu trữ, tổ chức dữ liệu hiệu quả và hỗ trợ bảo đảm an toàn |
| Người tạo dữ liệu | Nhập và ghi nhận dữ liệu theo quy ước để hạn chế lỗi ngay từ đầu |

Dữ liệu nội bộ có thể cần ít bước làm sạch hơn nếu đã được kiểm tra kỹ, nhưng vẫn cần xác minh trước khi phân tích. Trách nhiệm chất lượng dữ liệu được chia sẻ qua các khâu; không nên mặc định rằng một vai trò có thể sửa mọi vấn đề.

## 6. Giải thích chi tiết

### Chất lượng phải xét theo mục tiêu

Một tập dữ liệu không có chất lượng tuyệt đối trong mọi tình huống. Trường ghi chú tự do có thể không cần cho báo cáo doanh thu, nhưng lại hữu ích khi phân tích phản hồi khách hàng. Vì vậy, hãy bắt đầu bằng câu hỏi: dữ liệu nào cần thiết, quy tắc hợp lệ là gì, và thiếu dữ liệu có ý nghĩa ra sao?

“Làm sạch” cũng không đồng nghĩa xóa mọi ô trống hoặc mọi giá trị bất thường. Một giá trị cực lớn có thể là lỗi nhập, nhưng cũng có thể là giao dịch thật. Cần kiểm tra quy tắc, đối chiếu dữ liệu liên quan hoặc hỏi người hiểu quy trình trước khi sửa.

> [!TIP] Mẹo
> Trước khi chỉnh dữ liệu, ghi rõ điều gì khiến bạn nghi ngờ và bằng chứng nào sẽ giúp xác nhận. Cách này tránh biến phỏng đoán thành dữ liệu mới.

### Vì sao lỗi nhỏ trở thành vấn đề lớn

Phân tích thường kết hợp nhiều bước. Một lỗi ban đầu có thể được đưa vào tổng hợp, biểu đồ và báo cáo, khiến người đọc khó nhận ra nguồn sai lệch. Trùng lặp có thể làm số lượng tăng giả tạo; định dạng ngày tháng khác nhau có thể làm một số hàng bị hiểu sai hoặc không được tính.

### Quy trình đặc biệt với dữ liệu bên ngoài

Dữ liệu bên ngoài thường không đồng nhất và khó xử lý vì bên cung cấp có thể dùng tên trường, mã, định dạng ngày hoặc cách biểu diễn danh mục khác nhau. Làm sạch dữ liệu này giúp loại bỏ nhiễu và cải thiện chất lượng trước khi phân tích. Tuy nhiên, “loại bỏ nhiễu” cần có tiêu chí: không xóa những quan sát chỉ vì chúng khác số đông nếu chưa xác minh.

> [!WARNING] Cảnh báo
> Đừng xóa bản ghi trùng chỉ dựa trên việc hai hàng trông giống nhau. Hai giao dịch hợp lệ có thể có cùng ngày và số tiền; cần xác định khóa nhận diện bản ghi và quy tắc nghiệp vụ trước.

### Thói quen làm sạch

Có thể hình dung làm sạch dữ liệu giống như đánh răng: thói quen đều đặn giúp ngăn vấn đề lớn. Nếu bỏ qua, sai sót có thể gây tổn thất tài chính và khiến người quản lý không hài lòng vì báo cáo phải sửa hoặc quyết định dựa trên kết quả sai. Phép so sánh này nhấn mạnh tính phòng ngừa; nó không có nghĩa mọi tập dữ liệu cần cùng một mức xử lý.

## 7. Ví dụ minh họa

Giả sử một cửa hàng nhận bảng bán hàng từ ba chi nhánh và muốn so sánh doanh thu theo sản phẩm. Bảng có các hàng như “Cà phê”, “ca phe”, một hàng thiếu mã sản phẩm, và hai hàng trông giống nhau.

1. **Xác định mục tiêu.** Cần so sánh doanh thu theo sản phẩm, nên tên hoặc mã sản phẩm và số tiền là trường trọng yếu. Các ghi chú không liên quan có thể không cần dùng.
2. **Tìm dấu hiệu chất lượng.** “Cà phê” và “ca phe” có thể là khác biệt định dạng; mã trống là thiếu thông tin; hai hàng giống nhau có thể là trùng lặp hoặc hai giao dịch riêng.
3. **Kiểm tra trước khi sửa.** Đối chiếu danh mục sản phẩm chính thức để xem hai cách ghi có cùng mã không. Kiểm tra mã trống với dữ liệu chi nhánh. Dùng mã giao dịch để xác định hai hàng có phải cùng một giao dịch.
4. **Chọn hành động có căn cứ.** Chuẩn hóa tên theo mã đã xác nhận. Bổ sung mã chỉ khi tìm được bằng chứng; nếu chưa rõ thì đánh dấu cần xác minh. Chỉ loại hàng lặp khi khóa giao dịch xác nhận đó là bản sao.
5. **Đánh giá ảnh hưởng.** Tính lại doanh thu theo sản phẩm và so sánh tổng trước, sau. Ghi nhận các hàng đã sửa, giữ lại hoặc loại bỏ và lý do.

Nhờ vậy, kết quả phản ánh dữ liệu có căn cứ thay vì giả định. Quy trình cũng giúp dự án trôi chảy hơn khi người khác cần rà soát cách xử lý.

## 8. Thực hành

Bạn nhận bảng đăng ký sự kiện gồm các cột `ma_dang_ky`, `email`, `ngay_dang_ky`, `loai_ve`. Có hai hàng cùng email nhưng mã đăng ký khác nhau; một hàng thiếu loại vé; ngày tháng được ghi theo hai kiểu.

Hãy tự trả lời: đâu là dấu hiệu dữ liệu bẩn, đâu là điều cần xác minh trước khi sửa, và ai có thể tham gia xử lý? Dùng checklist:

- [ ] Nêu được ít nhất ba vấn đề chất lượng có thể có.
- [ ] Phân biệt hàng trùng email với bản ghi trùng đăng ký.
- [ ] Đề xuất cách kiểm tra định dạng ngày và loại vé bị thiếu.
- [ ] Nêu vai trò của nhà phân tích và ít nhất một vai trò dữ liệu khác.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Email lặp có thể là cùng người đăng ký nhiều lần hoặc nhiều đăng ký hợp lệ; mã đăng ký khác nhau chưa đủ kết luận trùng.
- Loại vé trống là thiếu dữ liệu cần thiết nếu báo cáo phân tích theo loại vé. Kiểm tra hệ thống đăng ký hoặc hỏi người quản lý sự kiện trước khi điền.
- Hai cách ghi ngày là dấu hiệu định dạng không đồng nhất. Xác định quy ước và kiểm tra ý nghĩa ngày/tháng trước khi chuẩn hóa.
- Nhà phân tích xác định trường cần cho câu hỏi và kiểm tra kết quả. Kỹ sư dữ liệu có thể sửa quy trình nhập hoặc chuyển đổi; người tạo dữ liệu có thể cải thiện cách ghi nhận từ đầu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu sạch với dữ liệu không có ô trống** — ô trống có thể hợp lệ; hãy xét trường đó có cần thiết và lý do thiếu có được hiểu không.
- **Nhầm bản ghi giống nhau với bản ghi trùng** — so sánh khóa nhận diện và quy tắc nghiệp vụ trước khi xóa.
- **Nhầm công cụ chạy đúng với kết quả đúng** — SQL hay bảng tính có thể xử lý chính xác các giá trị sai; cần kiểm tra dữ liệu đầu vào.
- **Nhầm dữ liệu nội bộ với dữ liệu chắc chắn sạch** — kiểm tra kỹ giúp giảm việc phải làm sạch, nhưng vẫn cần xác minh theo mục tiêu.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả dữ liệu bẩn bằng một tình huống cụ thể bạn từng gặp hoặc có thể hình dung.
2. Dữ liệu sạch cần đáp ứng những tiêu chí nào đối với một câu hỏi phân tích?
3. Vì sao một lỗi nhỏ có thể dẫn đến kết luận hoặc quyết định sai?
4. Nhà phân tích, kỹ sư dữ liệu và chuyên gia kho dữ liệu có thể đóng góp khác nhau như thế nào?

## 11. Câu hỏi ôn tập

### Câu 1

Đặc điểm nào mô tả đúng nhất dữ liệu bẩn?

A. Dữ liệu được lưu trong bảng tính thay vì cơ sở dữ liệu  
B. Dữ liệu không hoàn chỉnh, không chính xác hoặc không liên quan  
C. Dữ liệu có nhiều cột hơn mức cần thiết  
D. Dữ liệu được xử lý bằng SQL  

**Đáp án:** B. **Giải thích:** B nêu các vấn đề cốt lõi. A và D chỉ nói về công cụ hoặc nơi lưu; C có thể gây bất tiện nhưng không tự nó chứng minh dữ liệu bẩn.

### Câu 2

Theo ước tính do IBM nêu trong tài liệu khóa học, dữ liệu kém chất lượng gây tổn thất bao nhiêu mỗi năm tại Mỹ?

A. 3,1 nghìn tỷ đô la  
B. 3,1 tỷ đô la  
C. 31 nghìn tỷ đô la  
D. 310 tỷ đô la  

**Đáp án:** A. **Giải thích:** A là con số được trích dẫn. B, C và D thay đổi đơn vị hoặc quy mô của ước tính.

### Câu 3

Vai trò nào thường chuyển đổi, duy trì và kiểm tra luồng dữ liệu?

A. Người đọc báo cáo  
B. Chuyên gia kho dữ liệu  
C. Kỹ sư dữ liệu  
D. Khách hàng cuối  

**Đáp án:** C. **Giải thích:** Kỹ sư dữ liệu thường đảm nhiệm chuyển đổi, duy trì và kiểm tra dữ liệu. Chuyên gia kho dữ liệu tập trung vào lưu trữ, tổ chức và an toàn; A và D không mô tả vai trò này.

### Câu 4

Lợi ích nào phù hợp nhất với dữ liệu sạch? (chọn nhiều)

A. Luôn loại bỏ mọi giá trị bất thường  
B. Hỗ trợ nhận diện mẫu  
C. Làm cho mọi quyết định chắc chắn đúng  
D. Giúp phân tích hiệu quả và hỗ trợ quyết định phù hợp hơn  

**Đáp án:** B, D. **Giải thích:** Dữ liệu sạch hỗ trợ phân tích và nhận diện mẫu, từ đó giúp quyết định tốt hơn nhưng không bảo đảm quyết định luôn đúng. A sai vì giá trị bất thường cần được xác minh, không phải luôn xóa.

### Câu 5

Một bảng dữ liệu có thể dùng ngay cho mọi mục tiêu phân tích mà không cần xét mức độ liên quan. (đúng/sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tính phù hợp phụ thuộc mục tiêu. Một trường hữu ích cho câu hỏi này có thể không cần thiết cho câu hỏi khác.

### Câu 6

Vì sao SQL không tự bảo đảm kết quả phân tích chính xác khi dữ liệu đầu vào có lỗi?

A. SQL chỉ dùng để lưu văn bản  
B. SQL không thể tổng hợp dữ liệu  
C. SQL luôn xóa các giá trị trống  
D. Câu lệnh có thể chạy đúng nhưng vẫn xử lý các giá trị sai hoặc trùng  

**Đáp án:** D. **Giải thích:** Công cụ thực hiện phép truy vấn theo dữ liệu hiện có; cú pháp đúng không xác nhận rằng dữ liệu đầu vào đúng. A, B và C mô tả sai khả năng của SQL.

### Câu 7

Nêu hai dấu hiệu của dữ liệu bẩn và một bước nên làm trước khi xóa một hàng có vẻ trùng.

**Đáp án:** Hai dấu hiệu có thể là giá trị nhập sai, định dạng không nhất quán, trường trống hoặc bản ghi lặp. Trước khi xóa, xác định khóa nhận diện và kiểm tra quy tắc nghiệp vụ để biết đó có thật sự là bản sao hay không.

## 12. Tóm tắt kiến thức

- Dữ liệu bẩn không hoàn chỉnh, không chính xác hoặc không liên quan; dữ liệu sạch đầy đủ, chính xác và phù hợp mục tiêu.
- Lỗi nhập, định dạng không đồng nhất, trường trống và trùng lặp là các nguyên nhân phổ biến.
- Dữ liệu bẩn có thể làm phân tích sai hoặc khó sử dụng; lỗi nhỏ có thể lan thành quyết định nghiêm trọng.
- Dữ liệu sạch giúp dự án trôi chảy, hỗ trợ nhận diện mẫu và ra quyết định phù hợp hơn.
- Nhà phân tích, kỹ sư dữ liệu, chuyên gia kho dữ liệu và người tạo dữ liệu cùng góp phần duy trì chất lượng.
- Dữ liệu bên ngoài thường cần quy trình đặc biệt vì không đồng nhất; mọi thao tác sửa hoặc loại bỏ cần có căn cứ.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

[Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ](./02-cac-loi-du-lieu-ban-thuong-gap.md) sẽ giúp bạn phân loại lỗi cụ thể và xác định cách kiểm tra tính hợp lệ trước khi chỉnh sửa.
