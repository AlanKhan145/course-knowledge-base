---
id: "pyai--15"
title: "Bài toán churn: khái niệm rời bỏ khách hàng và mục tiêu phân tích"
description: "Giải thích churn, xác định mục tiêu phân tích và mô tả cách biến dữ liệu khách hàng thành bài toán có thể khảo sát."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "churn", "phân-tích-dữ-liệu"]
objectives:
  - "Giải thích churn và phân biệt rời bỏ với giảm tương tác."
  - "Liệt kê các thành phần của một bài toán phân tích churn."
  - "So sánh mục tiêu mô tả churn với mục tiêu dự đoán churn."
  - "Vận dụng khái niệm kế thừa và ghi đè phương thức để hình dung cấu trúc dữ liệu khách hàng."
prerequisites:
  - "Kế thừa, đa hình, module và package"
assessment: true
---

# Bài toán churn: khái niệm rời bỏ khách hàng và mục tiêu phân tích

> [!SUMMARY] Tóm tắt nhanh
> Churn là tình trạng khách hàng ngừng sử dụng hoặc chấm dứt dịch vụ. Bài học giúp xác định đúng câu hỏi phân tích, nhãn cần quan sát và giới hạn của kết luận trước khi xây dựng chương trình hay mô hình.

## 1. Tổng quan

Một dịch vụ có thể có nhiều khách hàng đăng ký, nhưng không phải ai cũng tiếp tục sử dụng. Việc nhận ra khách hàng đã rời bỏ và hiểu dấu hiệu liên quan giúp đội ngũ đặt câu hỏi kinh doanh rõ ràng. Bài này nằm giữa phần lập trình có cấu trúc và các dự án dữ liệu: ta chuyển từ cách tổ chức lớp, module sang cách định nghĩa một bài toán thực tế. Trọng tâm hiện tại là khái niệm và mục tiêu phân tích, chưa phải huấn luyện mô hình.

## 2. Mục tiêu học tập

- [ ] Giải thích churn và phân biệt rời bỏ với giảm tương tác.
- [ ] Liệt kê các thành phần của một bài toán phân tích churn.
- [ ] So sánh mục tiêu mô tả churn với mục tiêu dự đoán churn.
- [ ] Vận dụng khái niệm kế thừa và ghi đè phương thức để hình dung cấu trúc dữ liệu khách hàng.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Kế thừa, đa hình, module và package](./02-ke-thua-da-hinh-module-va-package.md). Hai ý cần nhớ là lớp con có thể dùng lại thuộc tính của lớp cha qua constructor, và lớp con có thể ghi đè phương thức để định nghĩa cách xử lý riêng. Bài này vẫn có thể học độc lập; phần mã chỉ minh họa cách mô hình hóa đối tượng khách hàng, không yêu cầu thư viện ngoài.

## 4. Thử đoán trước

1. Một khách hàng không đăng nhập trong một thời gian có chắc đã rời bỏ không?
2. Muốn dự đoán churn, ta cần biết rõ điều gì về nhãn?
3. Vì sao danh sách khách hàng đã rời bỏ chưa tự nó giải thích nguyên nhân?

## 5. Kiến thức cốt lõi

### 5.1. Churn là gì?

**Churn** (rời bỏ khách hàng) mô tả việc khách hàng ngừng sử dụng, hủy đăng ký hoặc chấm dứt quan hệ dịch vụ. Cách xác định cụ thể phụ thuộc loại hình kinh doanh. Với dịch vụ thuê bao, sự kiện hủy gói có thể là dấu mốc rõ. Với cửa hàng bán lẻ, một khoảng thời gian không mua hàng chỉ là dấu hiệu có thể rời bỏ, vì khách hàng không nhất thiết mua theo lịch đều đặn.

Do đó, churn cần một quy tắc vận hành được. Quy tắc có thể dựa vào trạng thái tài khoản, sự kiện hủy hoặc khoảng thời gian không hoạt động. Không có một định nghĩa đúng cho mọi doanh nghiệp.

### 5.2. Tương tác giảm và rời bỏ

**Customer engagement** (mức độ tương tác của khách hàng) nói về hoạt động như đăng nhập, mua hàng, sử dụng tính năng hoặc liên hệ hỗ trợ. Tương tác giảm có thể báo hiệu nguy cơ, nhưng chưa đồng nghĩa với churn. Khách hàng có thể tạm nghỉ rồi quay lại; ngược lại, một khách hàng vẫn đăng nhập đôi khi nhưng đã quyết định hủy.

| Khái niệm | Điều được quan sát | Kết luận phù hợp |
|---|---|---|
| Tương tác giảm | Ít hoạt động hơn trước | Cần theo dõi hoặc tìm hiểu thêm |
| Churn đã xảy ra | Có sự kiện hủy hoặc thỏa định nghĩa rời bỏ | Khách hàng được gắn trạng thái rời bỏ |
| Nguy cơ churn | Có dấu hiệu liên quan trước khi rời bỏ | Có thể ưu tiên khảo sát hoặc hỗ trợ |

### 5.3. Câu hỏi phân tích

**Churn analysis** (phân tích rời bỏ khách hàng) có thể trả lời những câu hỏi khác nhau:

- Có bao nhiêu khách hàng đã rời bỏ trong phạm vi quan sát?
- Nhóm khách hàng nào có tỷ lệ rời bỏ cao hơn?
- Những hành vi nào thường xuất hiện trước khi rời bỏ?
- Có thể xác định khách hàng nào có nguy cơ rời bỏ trong tương lai không?

Câu đầu thiên về mô tả. Câu hỏi về khác biệt giữa các nhóm cần so sánh dữ liệu. Câu hỏi về hành vi trước đó yêu cầu kiểm tra trình tự thời gian và các yếu tố liên quan. Câu hỏi dự đoán cần xác định thời điểm dự báo, nhãn kết quả và dữ liệu được phép dùng tại thời điểm đó.

### 5.4. Dữ liệu, nhãn và thời điểm

**Label** (nhãn) là kết quả mà ta muốn ghi nhận hoặc dự đoán, chẳng hạn trạng thái churn có/không theo một quy tắc đã chọn. **Feature** (đặc trưng) là thông tin đầu vào có thể liên quan, như thời gian sử dụng, tần suất hoạt động hoặc loại gói. Chỉ đưa vào những trường có ý nghĩa và được quan sát đúng thời điểm.

Ví dụ, nếu mục tiêu là dự báo khách hàng sẽ hủy trong kỳ tiếp theo, không được dùng thông tin chỉ xuất hiện sau khi họ đã hủy. Làm vậy khiến đánh giá có vẻ tốt nhưng không phản ánh tình huống dự báo thật. Đây là rò rỉ thông tin.

### 5.5. Churn là bài toán ứng dụng, không chỉ là mô hình

Một quy trình hợp lý bắt đầu bằng định nghĩa và câu hỏi. Sau đó mới kiểm tra dữ liệu, mô tả nhóm khách hàng và cân nhắc dự đoán. Kết quả phân tích cũng cần gắn với hành động phù hợp, chẳng hạn kiểm tra trải nghiệm của nhóm có dấu hiệu rời bỏ. Mô hình không tự quyết định hành động và không chứng minh nguyên nhân chỉ vì một đặc trưng liên quan đến churn.

## 6. Giải thích chi tiết

Câu “khách hàng rời bỏ” nghe đơn giản nhưng chứa lựa chọn về đơn vị phân tích, mốc thời gian và tiêu chí. Nếu một người có nhiều tài khoản, đơn vị có thể là tài khoản hoặc cá nhân. Nếu dịch vụ có thể tạm ngưng, cần quyết định tạm ngưng được tính là rời bỏ hay chưa. Những lựa chọn này ảnh hưởng đến nhãn, nên phải ghi lại trước khi so sánh kết quả.

Mục tiêu mô tả và dự đoán cũng không giống nhau. Mô tả cho biết điều gì đã xảy ra trong dữ liệu đã có. Dự đoán dùng thông tin hiện có để ước lượng kết quả tương lai. Cả hai đều có ích, nhưng dự đoán cần kiểm tra dữ liệu theo thời gian và đánh giá trên trường hợp chưa dùng để xây dựng quy tắc.

> [!TIP] Chốt định nghĩa
> Trước khi đếm churn, hãy viết thành một câu: sự kiện nào, trên đơn vị nào, trong khoảng quan sát nào khiến một khách hàng được xem là đã rời bỏ.

> [!WARNING] Tránh kết luận nhân quả
> Nếu nhóm dùng một tính năng ít hơn cũng churn nhiều hơn, điều đó chưa chứng minh việc ít dùng tính năng gây ra churn. Có thể còn yếu tố khác liên quan, hoặc khách hàng đã giảm sử dụng vì sắp rời bỏ.

> [!NOTE] Kết nối với lớp
> Trong chương trình, lớp cha có thể giữ thuộc tính chung như mã khách hàng; lớp con bổ sung thuộc tính riêng. Constructor của lớp con gọi constructor lớp cha để khởi tạo phần chung, rồi gán phần riêng. Ghi đè phương thức cho phép lớp con có cách mô tả riêng. Cấu trúc này giúp tổ chức mã, nhưng không tự quyết định định nghĩa churn.

## 7. Ví dụ minh họa

Giả sử một dịch vụ trực tuyến muốn hiểu khách hàng rời bỏ.

1. **Chọn câu hỏi.** Nhóm muốn biết khách hàng nào đã ngừng dịch vụ trong kỳ quan sát, chưa yêu cầu dự đoán.
2. **Định nghĩa sự kiện.** Nhóm chọn trạng thái tài khoản “đã hủy” làm dấu hiệu churn. Đây là lựa chọn cho ví dụ, không phải quy tắc chung.
3. **Chọn đơn vị.** Mỗi dòng dữ liệu đại diện cho một tài khoản khách hàng.
4. **Tách nhãn và đặc trưng.** Trạng thái hủy là nhãn; loại gói và mức hoạt động trước thời điểm hủy có thể là đặc trưng để khảo sát.
5. **Giới hạn kết luận.** Nếu thấy nhóm ít hoạt động có nhiều tài khoản hủy, ta có thể nói hai điều này đi cùng nhau trong dữ liệu. Chưa thể kết luận giảm hoạt động là nguyên nhân.

Nếu chuyển sang dự đoán, nhóm phải xác định thời điểm chụp đặc trưng và khoảng tương lai cần dự báo. Thông tin cập nhật sau khi hủy không được đưa vào đầu vào dự báo.

## 8. Thực hành

**Đề bài:** Giả sử một thư viện số muốn tìm hiểu người dùng ngừng gia hạn gói thành viên. Viết một bản mô tả ngắn gồm định nghĩa churn, đơn vị phân tích, một câu hỏi mô tả, một câu hỏi dự đoán và hai trường dữ liệu có thể khảo sát.

- [ ] Nêu rõ sự kiện được tính là rời bỏ.
- [ ] Phân biệt câu hỏi mô tả với câu hỏi dự đoán.
- [ ] Chỉ chọn dữ liệu có thể có trước thời điểm dự báo.
- [ ] Ghi một giới hạn của kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm: xem một thành viên là churn khi không gia hạn sau khi gói hiện tại kết thúc; đơn vị là tài khoản thành viên. Câu hỏi mô tả: có những nhóm nào không gia hạn? Câu hỏi dự đoán: dựa trên hoạt động trước ngày hết hạn, tài khoản nào có nguy cơ không gia hạn ở kỳ tiếp theo? Có thể khảo sát tần suất đọc và thời gian từ lần đăng nhập gần nhất, nếu các trường này được ghi nhận trước thời điểm dự báo. Hai trường này chỉ là dấu hiệu để khảo sát, không chứng minh nguyên nhân.

</details>

## 9. Những lỗi thường gặp

- **Nhầm giảm tương tác với churn** — giảm hoạt động là tín hiệu; cần sự kiện hoặc quy tắc rõ để gắn trạng thái đã rời bỏ.
- **Nhầm liên quan với nguyên nhân** — hai hiện tượng cùng xuất hiện chưa chứng minh hiện tượng này gây ra hiện tượng kia.
- **Nhầm mô tả với dự đoán** — mô tả tổng kết dữ liệu đã quan sát; dự đoán ước lượng kết quả chưa xảy ra.
- **Nhầm nhãn với đặc trưng** — nhãn là điều muốn xác định; đặc trưng là thông tin đầu vào có sẵn tại thời điểm phân tích.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Churn là gì, và vì sao định nghĩa phụ thuộc dịch vụ?
2. Một dấu hiệu giảm tương tác khác trạng thái churn thế nào?
3. Nhãn và đặc trưng có vai trò gì trong bài toán dự đoán?
4. Vì sao dữ liệu sau thời điểm dự báo có thể làm kết quả sai lệch?

## 11. Câu hỏi ôn tập

### Câu 1

Trong dịch vụ thuê bao, cách nào có thể là định nghĩa churn rõ ràng nhất cho một phân tích cụ thể?

A. Khách hàng thấy ít email quảng bá hơn  
B. Khách hàng hủy gói theo trạng thái tài khoản  
C. Khách hàng từng liên hệ hỗ trợ  
D. Khách hàng dùng ứng dụng vào cuối tuần  

**Đáp án:** B. **Giải thích:** Hủy gói là sự kiện có thể được chọn làm tiêu chí rõ ràng. Các lựa chọn còn lại mô tả hoạt động hoặc tương tác, không tự xác nhận rời bỏ.

### Câu 2

Một khách hàng đăng nhập ít hơn trước nhưng tài khoản vẫn hoạt động. Kết luận nào phù hợp nhất?

A. Khách hàng chắc chắn đã churn  
B. Tương tác giảm có thể là dấu hiệu cần theo dõi  
C. Khách hàng đã hủy dịch vụ  
D. Dữ liệu đăng nhập không thể có ích  

**Đáp án:** B. **Giải thích:** Ít đăng nhập có thể báo hiệu nguy cơ nhưng không đồng nghĩa đã rời bỏ. Các lựa chọn khác khẳng định quá mức hoặc loại bỏ dữ liệu không có căn cứ.

### Câu 3

Trong bài toán dự đoán churn, đâu là nhãn?

A. Số lần đăng nhập trước ngày dự báo  
B. Loại thiết bị khách hàng dùng  
C. Trạng thái churn theo định nghĩa đã chọn  
D. Tên cột chứa mã tài khoản  

**Đáp án:** C. **Giải thích:** Nhãn là kết quả cần dự đoán. Số lần đăng nhập và thiết bị có thể là đặc trưng; tên cột chỉ là tên trường.

### Câu 4

Muốn dự đoán việc hủy trong kỳ tới, cách dùng dữ liệu nào phù hợp? (chọn nhiều)

A. Dùng hoạt động ghi nhận trước thời điểm dự báo  
B. Dùng trạng thái cập nhật sau khi khách hàng đã hủy  
C. Xác định rõ khoảng tương lai cần dự báo  
D. Dùng kết quả hủy của chính kỳ tương lai làm đầu vào  

**Đáp án:** A, C. **Giải thích:** Đầu vào cần có trước thời điểm dự báo, và kỳ dự báo phải được định nghĩa. B và D đưa thông tin kết quả tương lai vào đầu vào, gây rò rỉ thông tin.

### Câu 5

Đúng hay sai: Nhận định sau đúng hay sai: Nếu nhóm khách hàng ít dùng một tính năng churn nhiều hơn, điều đó tự chứng minh việc ít dùng tính năng gây ra churn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mối liên hệ trong dữ liệu không tự chứng minh quan hệ nhân quả; có thể tồn tại yếu tố khác hoặc chiều quan hệ khác.

### Câu 6

Một lớp con có thể khởi tạo thuộc tính chung bằng cách gọi constructor của lớp cha, rồi gán thêm thuộc tính riêng.

A. Sai vì lớp con không được gọi constructor lớp cha  
B. Đúng, đó là cách tái sử dụng phần khởi tạo chung  
C. Sai vì constructor chỉ được dùng cho lớp cha  
D. Đúng, nhưng chỉ khi không có phương thức nào khác  

**Đáp án:** B. **Giải thích:** Lớp con thường gọi constructor lớp cha, thường qua `super()`, để khởi tạo phần chung rồi thiết lập thuộc tính riêng. Các phương án còn lại diễn giải sai hoặc đặt điều kiện không cần thiết.

### Câu 7

Vì sao cần xác định rõ đơn vị phân tích và thời điểm quan sát trước khi xây dựng bài toán churn?

**Đáp án:** Đơn vị phân tích và thời điểm quan sát quyết định mỗi dòng dữ liệu đại diện cho ai hoặc cái gì, cũng như trường nào có thể dùng hợp lệ. Nếu không chốt hai điều này, nhãn có thể không nhất quán và đầu vào dự đoán có thể chứa thông tin xảy ra sau kết quả.

## 12. Tóm tắt kiến thức

- Churn là rời bỏ theo một tiêu chí cụ thể; tiêu chí phụ thuộc dịch vụ và câu hỏi.
- Tương tác giảm có thể báo hiệu nguy cơ nhưng không tự xác nhận churn.
- Phân tích churn có thể mô tả điều đã xảy ra hoặc dự đoán kết quả tương lai.
- Nhãn là kết quả cần xác định; đặc trưng phải có sẵn tại thời điểm phân tích.
- Mối liên hệ không chứng minh nguyên nhân; mô hình cần gắn với giới hạn và hành động thực tế.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Lập trình Python cho trí tuệ nhân tạo
- Phân tích churn
- Nhãn và đặc trưng trong học máy

## 14. Bài học tiếp theo

Tiếp tục với [Môi trường Python và quản lý thư viện](./04-moi-truong-python-va-quan-ly-thu-vien.md) để chuẩn bị môi trường cho các dự án dữ liệu ở phần sau.
