---
id: "gda-process--11"
title: "Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ"
description: "Nhận diện lỗi văn bản, nhãn, trường, dữ liệu thiếu và trùng lặp, rồi chọn cách kiểm tra tính hợp lệ phù hợp."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "lam-sach-du-lieu", "bang-tinh"]
objectives:
  - "Liệt kê các nhóm lỗi dữ liệu bẩn thường gặp và mô tả dấu hiệu nhận biết."
  - "Phân biệt giá trị thiếu, giá trị không hợp lệ và bản ghi trùng lặp."
  - "Giải thích cách nhãn, đơn vị và độ dài trường không nhất quán ảnh hưởng đến phân tích."
  - "Vận dụng quy tắc kiểm tra tính hợp lệ để ngăn lỗi nhập liệu."
prerequisites:
  - "Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch"
assessment: true
---

# Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ

> [!SUMMARY] Tóm tắt nhanh
> Bài học nhận diện các lỗi thường làm dữ liệu khó phân tích: lỗi văn bản, nhãn và định dạng không nhất quán, giá trị thiếu, dữ liệu trùng lặp. Bạn sẽ biết cách dùng quy tắc kiểm tra tính hợp lệ để phát hiện hoặc ngăn lỗi trước khi dữ liệu đi vào hệ thống.

## 1. Tổng quan

Ở bài [Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch](./01-vi-sao-phai-lam-sach-du-lieu.md), ta đã thấy dữ liệu bẩn có thể dẫn đến kết luận sai hoặc làm chậm công việc. Bài này tập trung vào những dấu hiệu cụ thể để nhận diện vấn đề trong bảng tính và các hệ thống thu thập dữ liệu. Một ô có vẻ nhỏ như cách viết nhãn hay đơn vị đo khác nhau có thể khiến phép đếm và so sánh sai. Cuối bài, bạn sẽ biết cách chuyển một kỳ vọng về dữ liệu thành quy tắc kiểm tra trước khi nhập.

## 2. Mục tiêu học tập

- [ ] Liệt kê các nhóm lỗi dữ liệu bẩn thường gặp và mô tả dấu hiệu nhận biết.
- [ ] Phân biệt giá trị thiếu, giá trị không hợp lệ và bản ghi trùng lặp.
- [ ] Giải thích cách nhãn, đơn vị và độ dài trường không nhất quán ảnh hưởng đến phân tích.
- [ ] Vận dụng quy tắc kiểm tra tính hợp lệ để ngăn lỗi nhập liệu.

## 3. Kiến thức cần chuẩn bị

Bạn nên đọc [Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch](./01-vi-sao-phai-lam-sach-du-lieu.md). Hai ý cần nhớ là chất lượng dữ liệu phụ thuộc vào việc dữ liệu có phù hợp mục đích sử dụng hay không, và làm sạch cần dựa trên hiểu biết về cách dữ liệu được tạo ra. Một giá trị lạ chưa chắc là sai; hãy kiểm tra định nghĩa trường và quy trình nhập trước khi sửa.

## 4. Thử đoán trước

1. Hai dòng có cùng tên khách hàng có chắc là dữ liệu trùng lặp không?
2. Nếu một tập ghi USD và tập khác ghi EUR, vấn đề chỉ là cách trình bày hay có thể ảnh hưởng đến phép tính?
3. Một trường năm sinh có ba chữ số: nên tự thêm số 0 hay xác minh lại?

## 5. Kiến thức cốt lõi

### 5.1. Những nhóm vấn đề phổ biến

Dữ liệu bẩn thường có lỗi chính tả và lỗi văn bản khác, nhãn không đồng nhất, định dạng hoặc độ dài trường không nhất quán, dữ liệu thiếu và dữ liệu trùng lặp. Những lỗi này có thể xuất hiện riêng lẻ hoặc cùng lúc. Chẳng hạn, một khách hàng có thể vừa bị ghi sai tên, vừa xuất hiện hai lần.

| Nhóm lỗi | Dấu hiệu | Rủi ro khi phân tích |
|---|---|---|
| Lỗi văn bản | Sai chính tả, chữ bị đảo, lỗi đánh máy hoặc dấu câu khác nhau | Một đối tượng bị chia thành nhiều giá trị |
| Nhãn không đồng nhất | Cùng ý nghĩa nhưng dùng nhãn khác, hoặc gán nhãn sai | Đếm, lọc hoặc phân loại nhầm |
| Định dạng/độ dài không nhất quán | Cùng trường có cấu trúc khác nhau, số ký tự khác quy ước | Khó so sánh, ghép nối hoặc nhận diện lỗi |
| Thiếu dữ liệu | Trường cần thiết để trống hoặc có giá trị null | Phân tích thiếu căn cứ hoặc mất bản ghi khi lọc |
| Trùng lặp | Cùng thông tin được thêm nhiều lần | Tổng số và tổng giá trị có thể bị thổi phồng |

### 5.2. Lỗi nhập sai và khác biệt về đơn vị

**Typo** (lỗi đánh máy) gồm sai chính tả, các biến thể chính tả, chữ cái bị xáo trộn và dấu câu không thống nhất. Ví dụ, “Ha Noi”, “Hà Nội” và “Hà  Nội” có thể bị xem là ba giá trị khác nhau nếu hệ thống không chuẩn hóa. Trước khi gộp, cần xác nhận chúng thật sự chỉ cùng một địa điểm.

Đơn vị cũng là một phần ý nghĩa của dữ liệu. Nếu một tập dùng USD và tập khác dùng EUR, các con số tiền không thể cộng hoặc so sánh trực tiếp như thể cùng đơn vị. Cần xác định đơn vị chuẩn và quy trình quy đổi thích hợp trước khi tổng hợp; đổi nhãn đơn vị đơn thuần không làm giá trị trở nên tương đương.

### 5.3. Dữ liệu thiếu và null

**Null** (giá trị không có hoặc chưa được ghi nhận) thường thể hiện bằng ô trống hoặc ký hiệu được quy ước. Trường trống cần được phát hiện và đánh giá xem có thể bổ sung hay không. Ví dụ, có thể xác định khách hàng đã có buổi tư vấn vào ngày 4/7/2020 rồi bổ sung thông tin còn thiếu tương ứng nếu hồ sơ đáng tin cậy xác nhận được.

Không nên điền một giá trị chỉ để bảng trông đầy đủ. Nếu không biết giá trị thật, hãy giữ trạng thái thiếu và ghi nhận lý do hoặc chuyển câu hỏi cho người sở hữu dữ liệu. Ô trống có thể có nghĩa “chưa biết”, “không áp dụng” hoặc “bị bỏ sót”; các trường hợp đó không nên tự động đánh đồng.

### 5.4. Dữ liệu trùng lặp

**Duplicate** (bản ghi trùng lặp) là cùng một thông tin được thêm vào nhiều lần. Việc này có thể xảy ra khi hai người cùng nhập thông tin hoặc khi người dùng vô tình sao chép và dán. Bản ghi lặp có thể khiến số khách hàng, số giao dịch hoặc tổng doanh thu tăng giả tạo.

Hai dòng trông giống nhau chưa chắc trùng: một khách hàng có thể thực hiện hai giao dịch hợp lệ giống hệt nhau. Cần xác định khóa nhận diện và mức độ duy nhất kỳ vọng, chẳng hạn mã giao dịch, rồi so sánh các trường phù hợp trước khi xóa.

### 5.5. Nhãn và độ dài trường

**Label** (nhãn) là tên hoặc nhóm dùng để mô tả một bản ghi hay đối tượng. Nhãn sai có thể làm hỏng phân tích, kể cả làm một mô hình học máy phân loại nhầm. Ví dụ, nếu đang dạy máy tính nhận diện gấu trúc giữa nhiều loài động vật mà ảnh gấu trúc bị gắn nhãn loài khác, máy sẽ học từ thông tin sai.

**Field length** (độ dài trường) là số ký tự được cho phép hoặc kỳ vọng trong một trường dữ liệu. Quy định độ dài giúp phát hiện giá trị bất thường; năm sinh thường được quy định là bốn chữ số. Một số ứng dụng bảng tính có tính năng đặt giới hạn độ dài để tránh lỗi ngay khi nhập. Tuy nhiên, độ dài đúng chưa bảo đảm nội dung đúng: “9999” có bốn chữ số nhưng vẫn có thể không phải năm sinh hợp lệ.

### 5.6. Kiểm tra tính hợp lệ

**Data validation** (kiểm tra tính hợp lệ của dữ liệu) là công cụ hoặc quy tắc đảm bảo dữ liệu đáp ứng điều kiện về độ chính xác và chất lượng trước khi được thêm vào hệ thống. Quy tắc có thể giới hạn kiểu dữ liệu, danh sách lựa chọn, phạm vi giá trị hoặc độ dài. Một công ty đồ uống có thể yêu cầu thể tích phải nhập bằng ounces thay vì cups để cả nhóm dùng chung một đơn vị.

Luồng kiểm soát cơ bản:

```mermaid
flowchart TD
    A["Xác định ý nghĩa trường"] --> B["Đặt quy tắc nhập"]
    B --> C["Nhập dữ liệu"]
    C --> D["Kiểm tra vi phạm"]
    D --> E["Sửa hoặc xác minh"]
    E --> F["Dùng dữ liệu"]
```

## 6. Giải thích chi tiết

Tính hợp lệ không đồng nghĩa với tính chính xác tuyệt đối. Một giá trị có thể thỏa quy tắc hình thức nhưng vẫn sai thực tế. Ví dụ, mã bưu chính có đủ ký tự nhưng thuộc địa chỉ khác. Ngược lại, dữ liệu đúng nhưng không theo định dạng quy ước có thể bị hệ thống từ chối. Vì thế cần kết hợp quy tắc tự động với kiểm tra ngữ cảnh và nguồn xác nhận.

Quy tắc tốt xuất phát từ cách sử dụng trường. Hãy hỏi: trường này mô tả điều gì, đơn vị là gì, giá trị nào được phép, có bắt buộc không, và một bản ghi được nhận diện bằng trường nào? Trả lời các câu hỏi đó giúp tạo điều kiện rõ ràng thay vì sửa theo cảm tính.

> [!TIP] Đặt quy tắc sớm
> Hãy đặt danh sách lựa chọn, kiểu dữ liệu, đơn vị và độ dài trước khi nhiều người nhập. Quy tắc ở khâu thu thập thường giảm công sức sửa về sau.

> [!WARNING] Đừng xóa vội
> Khi thấy dòng lặp hoặc ô trống, hãy kiểm tra khóa định danh, mục đích của trường và hồ sơ liên quan. Xóa hoặc điền sai có thể làm mất thông tin hợp lệ.

> [!NOTE] Kiểm tra theo ngữ cảnh
> Giới hạn độ dài chỉ bắt được một số lỗi. Trường năm sinh dài bốn ký tự vẫn có thể chứa giá trị không có nghĩa; hãy kết hợp điều kiện định dạng với phạm vi hợp lý và xác minh khi cần.

Giới hạn của kiểm tra tự động là quy tắc chỉ biết điều người thiết kế đã mô tả. Nếu danh sách nhãn thiếu một lựa chọn hợp lệ, hệ thống có thể chặn dữ liệu đúng. Nếu yêu cầu đơn vị không rõ, người nhập có thể chọn sai mà vẫn điền đủ. Hãy rà soát quy tắc khi quy trình nghiệp vụ thay đổi và cung cấp cách báo trường hợp ngoại lệ.

## 7. Ví dụ minh họa

Giả sử một bảng ghi các buổi tư vấn có cột mã khách hàng, ngày hẹn, địa điểm, thể tích đồ uống phục vụ và đơn vị. Ta phát hiện các vấn đề: một ngày hẹn bị để trống; cùng một buổi xuất hiện hai lần; một địa điểm được viết theo hai cách; thể tích có dòng dùng cups và dòng khác dùng ounces; một mã có độ dài khác quy định.

1. **Khoanh vùng trường và quy tắc.** Xác nhận ngày hẹn cần có hay không, mã khách hàng có độ dài nào, danh sách địa điểm chuẩn ra sao và đơn vị thể tích được phép là gì. Lý do: không thể phân biệt lỗi với ngoại lệ nếu chưa biết quy ước.
2. **Xem xét ô ngày trống.** Kiểm tra hồ sơ lịch tư vấn. Nếu hồ sơ xác nhận khách có buổi ngày 4/7/2020, bổ sung ngày đó và lưu dấu việc sửa. Nếu không tìm thấy bằng chứng, giữ thiếu thay vì đoán.
3. **Kiểm tra dòng có vẻ lặp.** So sánh mã buổi tư vấn hoặc khóa phù hợp cùng các trường liên quan. Nếu cùng mã và cùng thông tin do nhập hai lần, xác nhận một bản ghi lặp; nếu khác mã buổi, có thể là hai cuộc hẹn hợp lệ.
4. **Chuẩn hóa địa điểm và đơn vị.** Xác minh hai cách viết chỉ cùng địa điểm rồi ánh xạ về nhãn chuẩn. Với cups và ounces, dùng đơn vị chuẩn đã thống nhất và chuyển đổi giá trị khi có căn cứ; không chỉ đổi chữ đơn vị.
5. **Thiết lập kiểm tra cho lần nhập sau.** Dùng danh sách địa điểm, giới hạn ký tự cho mã và quy tắc yêu cầu đơn vị thống nhất. Kiểm tra lại các trường hợp bị từ chối để quy tắc không loại nhầm dữ liệu đúng.

Kết quả là các lỗi được xử lý theo bằng chứng và ý nghĩa của trường, thay vì chỉ làm cho bảng trông đồng đều.

## 8. Thực hành

Một bảng đăng ký dịch vụ có các cột mã hồ sơ, ngày đăng ký, loại dịch vụ và số lượng. Quy ước: mã hồ sơ gồm sáu ký tự; loại dịch vụ lấy từ danh sách “Tư vấn”, “Lắp đặt”; số lượng là số nguyên dương. Bạn thấy một ô ngày trống, hai dòng có cùng mã hồ sơ nhưng khác ngày, một loại dịch vụ ghi “lap dat”, và số lượng là “-2”. Hãy đề xuất việc kiểm tra cho từng vấn đề, không tự suy đoán dữ liệu chưa biết.

- [ ] Ghi rõ quy tắc nào bị vi phạm ở từng trường hợp.
- [ ] Nêu thông tin cần xác minh trước khi sửa hoặc xóa.
- [ ] Đề xuất quy tắc kiểm tra để giảm lỗi nhập lần sau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Ô ngày trống vi phạm yêu cầu ngày nếu trường này bắt buộc; kiểm tra hồ sơ đăng ký để bổ sung, nếu không có bằng chứng thì giữ thiếu và ghi nhận.
- Hai dòng cùng mã nhưng khác ngày không đủ để kết luận trùng. Xác minh mã có định danh một hồ sơ duy nhất hay khách có thể có nhiều lần đăng ký; đối chiếu khóa và các trường còn lại.
- “lap dat” không khớp nhãn chuẩn “Lắp đặt”; xác nhận ý nghĩa rồi chuẩn hóa nhãn, đồng thời dùng danh sách lựa chọn khi nhập.
- “-2” không phải số nguyên dương; kiểm tra phiếu đăng ký hoặc hệ thống gốc để tìm số đúng, không đổi thành 2 nếu chưa có căn cứ.
- Có thể đặt giới hạn sáu ký tự cho mã, trường ngày bắt buộc theo định dạng đã chọn, danh sách loại dịch vụ và điều kiện số nguyên lớn hơn không cho số lượng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu thiếu với dữ liệu bằng không** — thiếu nghĩa là chưa biết hoặc chưa ghi nhận; 0 là một giá trị số có ý nghĩa.
- **Nhầm hai dòng giống nhau với bản ghi trùng lặp** — kiểm tra khóa và ý nghĩa nghiệp vụ; hai giao dịch giống nhau vẫn có thể hợp lệ.
- **Nhầm định dạng hợp lệ với giá trị chính xác** — đúng số ký tự hoặc kiểu dữ liệu chưa chứng minh giá trị đúng thực tế.
- **Nhầm chuẩn hóa nhãn với quy đổi đơn vị** — sửa cách viết nhãn có thể thống nhất tên; đổi cups sang ounces cần chuyển đổi lượng theo quy tắc phù hợp.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích vì sao lỗi chính tả và nhãn không đồng nhất có thể làm sai phép đếm.
2. Hãy nêu cách bạn phân biệt ô trống có thể bổ sung với ô cần giữ trạng thái thiếu.
3. Hãy mô tả vì sao cần kiểm tra khóa trước khi xóa một dòng có vẻ trùng.
4. Hãy tự chọn một trường trong bảng dữ liệu quen thuộc và viết quy tắc kiểm tra tính hợp lệ cho trường đó.

## 11. Câu hỏi ôn tập

### Câu 1

Hai tập dữ liệu dùng USD và EUR cho cùng trường tiền tệ. Bước nào phù hợp trước khi cộng các giá trị?

A. Đổi tên cả hai đơn vị thành “tiền”  
B. Xác định đơn vị chuẩn và quy tắc quy đổi cần dùng  
C. Xóa tập có ít dòng hơn  
D. Cộng số và ghi chú đơn vị sau  

**Đáp án:** B. **Giải thích:** Cần đưa giá trị về cùng đơn vị theo quy tắc có căn cứ. A chỉ đổi nhãn, C không giải quyết vấn đề, D cộng hai đơn vị khác nhau tạo tổng vô nghĩa.

### Câu 2

Trong một bảng đăng ký, cùng một mã xuất hiện hai lần. Điều gì cần làm trước khi xóa một dòng?

A. Xóa dòng có ngày cũ hơn  
B. Giữ dòng có nhiều ô được điền hơn  
C. Xác minh mã có phải khóa duy nhất và đối chiếu thông tin liên quan  
D. Xóa cả hai rồi nhập lại  

**Đáp án:** C. **Giải thích:** Mã và quy tắc nghiệp vụ giúp xác định hai dòng là nhập lặp hay hai sự kiện hợp lệ. Ngày cũ hơn hay số ô được điền nhiều hơn không đủ căn cứ; xóa cả hai làm mất dữ liệu.

### Câu 3

Một trường năm sinh được quy định có bốn chữ số. Nhận định nào đúng?

A. Đủ bốn chữ số là bảo đảm năm sinh chính xác  
B. Quy tắc chỉ hữu ích với trường tiền tệ  
C. Có thể bỏ kiểm tra nội dung nếu đã giới hạn độ dài  
D. Giới hạn độ dài giúp phát hiện một số lỗi nhưng vẫn cần kiểm tra ý nghĩa và phạm vi  

**Đáp án:** D. **Giải thích:** Độ dài giúp bắt lỗi định dạng, không chứng minh năm đó hợp lý. A và C đánh đồng hình thức với độ chính xác; B sai vì giới hạn có thể dùng cho nhiều loại trường.

### Câu 4

Một công ty đồ uống muốn thể tích được nhập nhất quán. Quy tắc nào phù hợp nhất?

A. Yêu cầu chọn hoặc nhập theo một đơn vị chuẩn, chẳng hạn ounces  
B. Cho nhập tùy ý nhưng đổi tên cột thành “thể tích”  
C. Xóa đơn vị khỏi mọi bản ghi  
D. Chỉ cho phép thể tích là số nguyên  

**Đáp án:** A. **Giải thích:** Đơn vị chuẩn làm các giá trị có thể so sánh; nếu cần nhận nhiều đơn vị thì phải có quy trình quy đổi. B, C không giải quyết đơn vị và D không bảo đảm thống nhất đơn vị.

### Câu 5

Chọn nhiều: Những nguyên nhân nào có thể tạo ra dữ liệu trùng lặp?

A. Hai người khác nhau cùng nhập một thông tin  
B. Người dùng vô tình sao chép và dán  
C. Trường năm sinh được giới hạn bốn ký tự  
D. Một ô bắt buộc được để trống  

**Đáp án:** A, B. **Giải thích:** Cả nhập trùng bởi hai người và sao chép, dán đều có thể thêm cùng thông tin nhiều lần. C liên quan đến độ dài trường; D tạo dữ liệu thiếu chứ không tự nó tạo dòng trùng.

### Câu 6

Đúng hay sai: Hai dòng có cùng tên khách hàng chắc chắn là bản ghi trùng lặp.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Một khách hàng có thể có nhiều giao dịch hoặc sự kiện. Cần dùng khóa và ngữ cảnh phù hợp để kết luận; tên giống nhau chưa đủ.

### Câu 7

Một biểu mẫu chỉ cho chọn “Tư vấn” hoặc “Lắp đặt”. Nêu một lợi ích và một giới hạn của quy tắc này.

**Đáp án:** Quy tắc giúp giảm biến thể chính tả và nhãn không đồng nhất. Nếu danh sách thiếu một loại dịch vụ hợp lệ, nó có thể chặn dữ liệu đúng; cần có cách cập nhật danh sách hoặc xử lý ngoại lệ.

### Câu 8

Một ô tư vấn bị để trống. Mô tả ngắn cách quyết định có nên bổ sung dữ liệu.

**Đáp án:** Kiểm tra hồ sơ đáng tin cậy có xác nhận thông tin hay không. Nếu có, bổ sung và lưu dấu sửa đổi; nếu không, giữ trạng thái thiếu thay vì đoán.

## 12. Tóm tắt kiến thức

- Lỗi phổ biến gồm lỗi chính tả và văn bản, nhãn không đồng nhất, định dạng hoặc độ dài trường khác nhau, dữ liệu thiếu và dữ liệu trùng lặp.
- Dữ liệu thiếu cần được xác minh trước khi bổ sung; không tự điền giá trị không có căn cứ.
- Bản ghi giống nhau chưa chắc trùng; hãy kiểm tra khóa và quy tắc nghiệp vụ.
- Nhãn sai làm lệch phân loại; đơn vị khác nhau làm phép so sánh và tổng hợp không đáng tin.
- Kiểm tra tính hợp lệ dùng điều kiện về kiểu, danh sách, đơn vị, phạm vi hoặc độ dài để giảm lỗi trước khi dữ liệu được thêm vào hệ thống.
- Quy tắc hình thức không thay thế xác minh ngữ cảnh và độ chính xác thực tế.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Những bước đầu tiên để có dữ liệu sạch](./03-buoc-dau-tien-de-co-du-lieu-sach.md) để chuyển từ nhận diện lỗi sang lập kế hoạch xử lý dữ liệu có trình tự.
