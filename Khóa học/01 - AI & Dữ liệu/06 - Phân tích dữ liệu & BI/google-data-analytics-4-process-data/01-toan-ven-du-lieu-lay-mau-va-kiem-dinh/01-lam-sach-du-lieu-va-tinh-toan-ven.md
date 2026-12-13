---
id: "gda-process--01"
title: "Làm sạch dữ liệu và tính toàn vẹn của dữ liệu"
description: "Giải thích cách làm sạch dữ liệu và duy trì tính toàn vẹn để tạo nền tảng đáng tin cậy cho phân tích."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lam-sach-du-lieu", "tinh-toan-ven"]
objectives:
  - "Giải thích làm sạch dữ liệu và tính toàn vẹn dữ liệu."
  - "Liệt kê các hoạt động làm sạch dữ liệu thường gặp."
  - "Mô tả vì sao cần duy trì tính toàn vẹn trong suốt vòng đời dữ liệu."
  - "Nhận diện rủi ro có thể làm sai lệch hoặc mất dữ liệu."
prerequisites:
  - "Khuyến nghị đã học Khóa 1 đến Khóa 3 hoặc biết sáu bước phân tích dữ liệu"
assessment: true
---

# Làm sạch dữ liệu và tính toàn vẹn của dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Làm sạch giúp dữ liệu chính xác, đầy đủ, nhất quán và dễ dùng cho phân tích. Duy trì tính toàn vẹn trong mọi khâu giúp kết quả đáng tin cậy và hạn chế quyết định sai.

## 1. Tổng quan
Dữ liệu thường cần được chuẩn bị trước khi phân tích: giá trị có thể bị thiếu, định dạng không đồng nhất hoặc thông tin không còn cần thiết. Làm sạch dữ liệu xử lý những vấn đề đó để dữ liệu được sắp xếp hợp lý và có thể sử dụng. Tuy nhiên, một bảng trông gọn gàng chưa đủ để bảo đảm kết quả đúng; dữ liệu còn cần giữ được tính toàn vẹn. Bài mở đầu Module 1, đặt nền tảng cho các nội dung tiếp theo về rủi ro, lấy mẫu và kiểm định.

## 2. Mục tiêu học tập
- [ ] Giải thích làm sạch dữ liệu và tính toàn vẹn dữ liệu.
- [ ] Liệt kê các hoạt động làm sạch dữ liệu thường gặp.
- [ ] Mô tả vì sao cần duy trì tính toàn vẹn trong suốt vòng đời dữ liệu.
- [ ] Nhận diện rủi ro có thể làm sai lệch hoặc mất dữ liệu.

## 3. Kiến thức cần chuẩn bị
Nên có kiến thức từ Khóa 1 đến Khóa 3 của chứng chỉ, gồm sáu bước phân tích dữ liệu và các ý như Ask–Act, đặt câu hỏi, chuẩn bị dữ liệu. Bài này nhắc lại đủ khái niệm để bạn học độc lập. Hãy nhớ rằng phân tích bắt đầu từ câu hỏi rõ ràng và dữ liệu được chuẩn bị phù hợp; kết quả chỉ hữu ích nếu dữ liệu đầu vào phản ánh đúng điều đã xảy ra.

## 4. Thử đoán trước
1. Một bảng dữ liệu có định dạng thống nhất nhưng bị thiếu một số giao dịch có thể đáng tin cậy không? Vì sao?
2. Nếu phép tính trong phân tích đúng, liệu kết quả có chắc chắn đúng không?
3. Nêu một cách dữ liệu có thể bị thay đổi ngoài ý muốn khi chuyển từ hệ thống này sang hệ thống khác.

## 5. Kiến thức cốt lõi

### 5.1. Làm sạch dữ liệu là gì?
**Data cleaning** (làm sạch dữ liệu) là quá trình tổ chức và chuẩn hóa dữ liệu để loại bỏ hoặc xử lý thông tin không chính xác, thiếu hoặc không cần thiết. Mục tiêu là làm cho dữ liệu khoa học, hợp lý và dễ sử dụng ở các bước phân tích sau. Làm sạch không có nghĩa là xóa mọi giá trị lạ; cần hiểu dữ liệu và mục tiêu phân tích trước khi quyết định sửa hay loại bỏ.

Các hoạt động thường gặp gồm xóa hoặc điền giá trị thiếu, loại bỏ hoặc sửa dữ liệu không nhất quán, và định dạng lại các trường cho đồng nhất. Chẳng hạn, ngày tháng có thể đang được ghi theo nhiều kiểu; chuẩn hóa giúp so sánh và sắp xếp dễ hơn.

### 5.2. Dữ liệu sạch đem lại điều gì?
Dữ liệu sạch giúp phân tích dựa trên thông tin chính xác và đáng tin cậy hơn. Nó tăng khả năng khai thác, nhờ người phân tích có thể tìm, so sánh, tổng hợp dữ liệu thuận lợi. Khi dữ liệu bẩn được để nguyên, kết quả có thể bị sai lệch dù các phép tính được thực hiện đúng.

### 5.3. Tính toàn vẹn của dữ liệu
**Data integrity** (tính toàn vẹn của dữ liệu) là mức độ dữ liệu được duy trì chính xác, đầy đủ, nhất quán và đáng tin cậy trong suốt vòng đời của nó. Vòng đời bao gồm các giai đoạn thu thập, lưu trữ, xử lý và sử dụng. Tính toàn vẹn đòi hỏi dữ liệu không bị thay đổi, mất mát hoặc sai lệch ngoài ý muốn hay do can thiệp không hợp lệ.

Làm sạch góp phần duy trì tính toàn vẹn, nhưng hai khái niệm không đồng nghĩa. Làm sạch là nhóm hoạt động xử lý dữ liệu; tính toàn vẹn là phẩm chất cần được bảo vệ xuyên suốt quá trình làm việc với dữ liệu.

### 5.4. Vì sao phải kiểm tra xuyên suốt?
Kiểm tra tính toàn vẹn giúp kết quả phân tích phản ánh đúng bản chất dữ liệu, giảm sai sót và hỗ trợ quyết định có căn cứ. Nếu dữ liệu ban đầu không chính xác, phân tích vẫn có thể sai ngay cả khi không có lỗi tính toán. Tính toàn vẹn còn tạo niềm tin vào dữ liệu và kết quả, đồng thời giúp phát hiện rủi ro trong xử lý hoặc truy cập.

| Khái niệm | Trọng tâm | Ví dụ |
|---|---|---|
| Làm sạch dữ liệu | Xử lý vấn đề về dữ liệu | Chuẩn hóa cách viết ngày tháng |
| Tính toàn vẹn | Duy trì chất lượng và độ tin cậy xuyên suốt | Bảo đảm bản chuyển dữ liệu không mất giao dịch |

### 5.5. Những hậu quả và rủi ro
Khi tính toàn vẹn thấp, hậu quả có thể nhỏ về hình thức nhưng lớn về tác động. Một điểm ảnh bị mất trong hình ảnh có thể làm thông tin hình ảnh thiếu; dữ liệu sai có thể dẫn đến quyết định y tế không chính xác. Một mảnh dữ liệu thiếu cũng có thể khiến toàn bộ tập dữ liệu trở nên vô dụng nếu nó là phần thiết yếu cho mục tiêu phân tích.

Những khâu dễ ảnh hưởng đến tính toàn vẹn gồm sao chép, chuyển và thao tác dữ liệu. Ngoài ra còn có lỗi do con người, virus hoặc phần mềm độc hại, tấn công mạng và lỗi hệ thống. Các yếu tố này có thể làm thay đổi, mất hoặc làm dữ liệu không còn nhất quán.

### 5.6. Nhìn tính toàn vẹn qua vòng đời
```mermaid
flowchart LR
A["Thu thập"] --> B["Lưu trữ"]
B --> C["Sao chép hoặc chuyển"]
C --> D["Thao tác và phân tích"]
D --> E["Kết quả và quyết định"]
```
Mỗi lần dữ liệu đi qua một giai đoạn, cần bảo đảm dữ liệu vẫn chính xác, đầy đủ, nhất quán và đáng tin cậy. Kiểm tra sớm giúp tránh việc lỗi nhỏ lan sang kết quả và quyết định.

## 6. Giải thích chi tiết
Hãy hình dung dữ liệu như nguyên liệu cho một quy trình. Làm sạch giúp loại bỏ tạp chất và xếp nguyên liệu theo cách dễ dùng. Tính toàn vẹn hỏi thêm: nguyên liệu có bị mất, đổi hoặc lẫn trong lúc vận chuyển và chế biến không? Một nhóm có thể làm sạch dữ liệu rất kỹ tại một thời điểm, nhưng nếu tệp bị ghi đè hoặc bản chuyển thiếu dòng sau đó thì kết quả vẫn bị ảnh hưởng.

Cần phân biệt dữ liệu thiếu với dữ liệu sai. Giá trị trống có thể là lỗi nhập, nhưng cũng có thể có nghĩa là thông tin chưa được thu thập. Tự điền một giá trị không có căn cứ có thể tạo ra độ chính xác giả. Tương tự, một giá trị khác thường không tự động là sai: nó có thể là trường hợp hiếm nhưng có thật.

> [!TIP] Suy nghĩ trước khi sửa
> Trước khi xóa hoặc điền giá trị, xác định trường đó có ý nghĩa gì, vì sao bị thiếu và phân tích cần gì. Ghi lại quyết định để người khác hiểu dữ liệu đã được xử lý ra sao.

> [!WARNING] Dữ liệu sai từ đầu
> Phép tính chính xác không thể biến dữ liệu đầu vào sai thành kết luận đúng. Hãy kiểm tra chất lượng dữ liệu trước khi diễn giải kết quả.

> [!NOTE] Phạm vi bài học
> Sao chép, chuyển và thao tác dữ liệu là các điểm rủi ro quan trọng. Bài tiếp theo sẽ tập trung vào các mối đe dọa này; ở đây, hãy ghi nhớ chúng như những khâu cần bảo vệ.

Việc duy trì tính toàn vẹn không chỉ là trách nhiệm của một công cụ hay một lần kiểm tra. Quy trình thu thập, quyền truy cập, lưu trữ và thao tác đều có thể ảnh hưởng. Bởi vậy, người phân tích nên đặt câu hỏi về xuất xứ và cách xử lý dữ liệu, rồi kiểm tra xem dữ liệu có phù hợp với mục tiêu hay không.

## 7. Ví dụ minh họa
Giả sử một cửa hàng muốn phân tích số đơn hàng theo ngày từ dữ liệu được xuất từ hệ thống bán hàng.

1. **Xác định vấn đề:** Một số ngày đang viết theo định dạng khác nhau; vài dòng thiếu mã đơn hàng. Đây là dấu hiệu dữ liệu cần được kiểm tra, chưa phải lý do để xóa ngay.
2. **Chuẩn hóa định dạng:** Chọn một cách biểu diễn ngày thống nhất và chuyển các giá trị hợp lệ về cùng định dạng. Lý do: ngày tháng có thể được sắp xếp và nhóm đúng.
3. **Xem xét dữ liệu thiếu:** Đối chiếu mã đơn hàng với hệ thống gốc nếu có quyền truy cập. Nếu không xác minh được, đánh dấu là thiếu thay vì tự tạo mã. Lý do: mã tự đặt có thể ghép nhầm đơn.
4. **Kiểm tra tính toàn vẹn sau khi chuyển:** So sánh số dòng hoặc tổng số đơn giữa bản xuất và bản dùng phân tích, đồng thời kiểm tra các trường quan trọng. Lý do: quá trình chuyển có thể làm mất dữ liệu.
5. **Đánh giá trước khi kết luận:** Chỉ phân tích khi biết các vấn đề còn lại và ảnh hưởng của chúng. Nếu dữ liệu thiếu tập trung ở một số ngày, kết quả theo ngày có thể không đại diện đầy đủ.

Ví dụ này cho thấy làm sạch giải quyết vấn đề định dạng và thiếu dữ liệu, còn kiểm tra tính toàn vẹn theo dõi liệu dữ liệu có được giữ đúng qua các bước hay không.

## 8. Thực hành
Một bảng khảo sát có một số ô trống, tên tỉnh được viết hoa/thường khác nhau và một vài dòng biến mất sau khi chuyển tệp. Hãy ghi cách xử lý cho từng vấn đề, và nêu một kiểm tra cần làm trước khi phân tích.

- [ ] Phân biệt ô trống cần điều tra với giá trị có thể điền hợp lý.
- [ ] Nêu cách làm cho tên tỉnh nhất quán.
- [ ] Đề xuất cách kiểm tra các dòng biến mất.
- [ ] Giải thích vì sao dữ liệu bị thiếu có thể ảnh hưởng đến kết luận.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Xác định ý nghĩa của từng ô trống và tìm nguyên nhân; không điền tự động nếu không có căn cứ. Chuẩn hóa cách viết tên tỉnh theo một quy tắc thống nhất sau khi xác nhận các tên tương đương. So sánh số dòng trước và sau khi chuyển, rồi đối chiếu các bản ghi hoặc trường khóa để tìm phần bị mất. Dữ liệu thiếu có thể làm một nhóm người hoặc thời điểm không được phản ánh, khiến kết quả không còn đáng tin cậy.

</details>

## 9. Những lỗi thường gặp
- **Nhầm làm sạch với tính toàn vẹn** — làm sạch là hoạt động xử lý; tính toàn vẹn là chất lượng cần được bảo vệ xuyên suốt vòng đời.
- **Nhầm dữ liệu sạch với kết quả chắc chắn đúng** — dữ liệu có thể trông nhất quán nhưng vẫn thiếu hoặc sai từ lúc thu thập.
- **Nhầm ô trống với giá trị bằng không** — ô trống biểu thị chưa có giá trị; số không là một giá trị cụ thể.
- **Nhầm giá trị lạ với lỗi** — cần kiểm tra ngữ cảnh trước khi sửa hoặc xóa một trường hợp bất thường.

## 10. Giải thích bằng lời của bạn
1. Bạn sẽ giải thích làm sạch dữ liệu cho một người mới như thế nào?
2. Vì sao phân tích đúng phép tính vẫn có thể dẫn đến kết luận sai?
3. Kể một giai đoạn trong vòng đời dữ liệu có thể làm ảnh hưởng tính toàn vẹn.
4. Bạn sẽ kiểm tra điều gì trước khi điền một giá trị đang thiếu?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của làm sạch dữ liệu là gì?

A. Tổ chức và chuẩn hóa dữ liệu để xử lý thông tin có vấn đề  
B. Tăng số lượng bản ghi trong mọi tập dữ liệu  
C. Thay thế toàn bộ giá trị bất thường bằng giá trị trung bình  
D. Bảo đảm mọi phân tích đều cho kết quả giống nhau  

**Đáp án:** A. **Giải thích:** A mô tả đúng mục đích. B không phải mục tiêu; C là cách xử lý tùy tiện; D không thể được bảo đảm chỉ bằng làm sạch.

### Câu 2

Tính toàn vẹn dữ liệu cần được duy trì trong phạm vi nào?

A. Chỉ lúc thu thập  
B. Chỉ sau khi phân tích xong  
C. Xuyên suốt vòng đời dữ liệu  
D. Chỉ khi dữ liệu được lưu trên máy chủ  

**Đáp án:** C. **Giải thích:** Tính toàn vẹn liên quan đến thu thập, lưu trữ, xử lý và sử dụng. A, B và D chỉ nêu một phần hoặc một khâu.

### Câu 3

Phép tính được thực hiện không có lỗi, nhưng dữ liệu đầu vào thiếu giao dịch. Nhận định nào phù hợp nhất?

A. Kết quả chắc chắn chính xác vì công thức đúng  
B. Kết quả có thể sai lệch vì dữ liệu đầu vào không đầy đủ  
C. Tập dữ liệu tự trở nên đầy đủ sau phân tích  
D. Chỉ cần đổi định dạng ngày là khắc phục được  

**Đáp án:** B. **Giải thích:** Chất lượng đầu vào ảnh hưởng kết quả dù phép tính đúng. A bỏ qua dữ liệu thiếu; C không đúng; D không xử lý giao dịch bị thiếu.

### Câu 4

(Chọn nhiều) Những yếu tố nào có thể ảnh hưởng đến tính toàn vẹn dữ liệu?

A. Lỗi do con người  
B. Virus hoặc phần mềm độc hại  
C. Tấn công mạng hoặc lỗi hệ thống  
D. Sao chép, chuyển hoặc thao tác dữ liệu  

**Đáp án:** A, B, C, D. **Giải thích:** Tất cả đều có thể làm dữ liệu thay đổi, mất mát hoặc sai lệch.

### Câu 5

Một điểm ảnh bị mất trong hình ảnh được nêu như thế nào khi nói về tính toàn vẹn thấp?

A. Một ví dụ về hậu quả có thể xảy ra  
B. Bằng chứng rằng mọi hình ảnh đều không đáng tin  
C. Một phương pháp chuẩn hóa dữ liệu  
D. Một bước lấy mẫu ngẫu nhiên  

**Đáp án:** A. **Giải thích:** Mất một điểm ảnh là ví dụ về dữ liệu bị thiếu hoặc suy giảm. Các lựa chọn còn lại không mô tả hậu quả này.

### Câu 6

Một bản xuất thiếu dữ liệu so với hệ thống gốc sau khi chuyển tệp. Đây là dấu hiệu gì?

A. Dữ liệu đã được chuẩn hóa thành công  
B. Cần xem xét tính toàn vẹn của quá trình chuyển  
C. Có thể kết luận số liệu gốc sai  
D. Không ảnh hưởng nếu bảng có định dạng đẹp  

**Đáp án:** B. **Giải thích:** Dữ liệu mất sau khi chuyển là nguy cơ với tính toàn vẹn. Không đủ căn cứ kết luận dữ liệu gốc sai; định dạng đẹp không bù được phần bị mất.

### Câu 7

Đúng hay sai: Nếu dữ liệu ban đầu không chính xác, phân tích vẫn có thể sai lệch dù không có lỗi trong phép tính.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phép tính đúng không sửa được dữ liệu đầu vào sai hoặc thiếu.

### Câu 8

Nêu hai lý do cần duy trì tính toàn vẹn dữ liệu trong quá trình phân tích.

**Đáp án:** Tính toàn vẹn giúp kết quả phản ánh đúng dữ liệu và hỗ trợ quyết định đáng tin cậy. Nó cũng giúp giảm sai sót, phát hiện mất mát hoặc can thiệp không hợp lệ.

## 12. Tóm tắt kiến thức
- Làm sạch dữ liệu tổ chức, chuẩn hóa và xử lý dữ liệu không chính xác, thiếu hoặc không cần thiết.
- Dữ liệu sạch giúp tăng độ chính xác, khả năng khai thác và độ tin cậy của phân tích.
- Tính toàn vẹn là sự chính xác, đầy đủ, nhất quán và đáng tin cậy xuyên suốt vòng đời dữ liệu.
- Phân tích có thể sai lệch nếu dữ liệu đầu vào sai, dù phép tính không mắc lỗi.
- Sao chép, chuyển, thao tác, lỗi con người, phần mềm độc hại, tấn công mạng và lỗi hệ thống đều có thể gây rủi ro.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Sao chép, chuyển và thao tác dữ liệu: các mối đe dọa với tính toàn vẹn](./02-sao-chep-chuyen-thao-tac-va-kiem-tra-toan-ven.md) để nhận diện cụ thể các khâu có thể làm dữ liệu thay đổi hoặc mất mát.
