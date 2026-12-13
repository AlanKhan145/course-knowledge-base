---
id: "gda-process--28"
title: "Nhật ký thay đổi và hệ thống kiểm soát phiên bản"
description: "Giải thích và vận dụng nhật ký thay đổi cùng hệ thống kiểm soát phiên bản để theo dõi, rà soát và hoàn tác thay đổi dữ liệu an toàn."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "nhat-ky-thay-doi", "kiem-soat-phien-ban"]
objectives:
  - "Giải thích vai trò của nhật ký thay đổi và hệ thống kiểm soát phiên bản trong công việc dữ liệu."
  - "Liệt kê các thành phần nên ghi trong nhật ký thay đổi."
  - "So sánh lịch sử phiên bản tự động với nhật ký thay đổi có giải thích."
  - "Vận dụng quy trình rà soát, phê duyệt, ghi nhận và hoàn tác thay đổi truy vấn."
prerequisites:
  - "Báo cáo và lập tài liệu quy trình làm sạch dữ liệu"
assessment: true
---

# Nhật ký thay đổi và hệ thống kiểm soát phiên bản

> [!SUMMARY] Tóm tắt nhanh
> Nhật ký thay đổi cho biết điều gì đã đổi và vì sao; hệ thống kiểm soát phiên bản giúp quản lý, rà soát và khôi phục các phiên bản dữ liệu, truy vấn hoặc tài liệu. Kết hợp chúng giúp nhóm làm việc có thể truy nguyên quyết định và xử lý sai sót mà không làm mất dấu các thay đổi khác.

## 1. Tổng quan

Khi làm sạch dữ liệu, một công thức hoặc truy vấn có thể ảnh hưởng đến nhiều báo cáo và người dùng. Lịch sử tự động thường cho biết thay đổi nào đã xảy ra, còn nhật ký bổ sung bối cảnh như lý do, người thực hiện và người phê duyệt. Hệ thống kiểm soát phiên bản mở rộng việc theo dõi này thành quy trình cộng tác có thể xem lại và hoàn nguyên. Bài này nối tiếp nội dung báo cáo quy trình làm sạch, tập trung vào việc quản lý các thay đổi theo thời gian.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của nhật ký thay đổi và hệ thống kiểm soát phiên bản trong công việc dữ liệu.
- [ ] Liệt kê các thành phần nên ghi trong nhật ký thay đổi.
- [ ] So sánh lịch sử phiên bản tự động với nhật ký thay đổi có giải thích.
- [ ] Vận dụng quy trình rà soát, phê duyệt, ghi nhận và hoàn tác thay đổi truy vấn.

## 3. Kiến thức cần chuẩn bị

Đọc [Báo cáo và lập tài liệu quy trình làm sạch dữ liệu](./04-bao-cao-va-lap-tai-lieu-quy-trinh-lam-sach.md) để ôn cách ghi lại quy trình và kết quả làm sạch. Hai khái niệm cần nhớ: tính toàn vẹn dữ liệu nghĩa là dữ liệu duy trì độ chính xác và nhất quán; xác minh là kiểm tra xem kết quả có đáp ứng yêu cầu hay không.

## 4. Thử đoán trước

1. Nếu lịch sử phiên bản cho biết ai sửa ô nào nhưng không cho biết lý do, nhóm còn thiếu thông tin gì?
2. Khi phát hiện truy vấn mới gây sai kết quả, vì sao không nên chỉ sửa tiếp mà không ghi nhận?
3. Nếu bốn thay đổi được thực hiện liên tiếp, cách nào giúp hoàn tác riêng thay đổi gây lỗi?

## 5. Kiến thức cốt lõi

### 5.1. Một nhu cầu chung: biết điều gì đã thay đổi

Kỹ sư dùng **engineering change order (ECO)** (lệnh thay đổi kỹ thuật) để theo dõi chi tiết thiết kế sản phẩm mới và ghi nhận thay đổi đối với sản phẩm hiện có. Nhà văn dùng lịch sử sửa đổi tài liệu để theo dõi thay đổi về luồng nội dung và ghi nhận các lần chỉnh sửa. Nhà phân tích dữ liệu dùng nhật ký thay đổi để theo dõi quá trình chuyển đổi và làm sạch dữ liệu.

Các công việc khác nhau nhưng có chung một câu hỏi: phiên bản hiện tại hình thành như thế nào? Khi có dấu vết rõ ràng, người tiếp nhận có thể hiểu diễn tiến thay vì phải đoán.

### 5.2. Lịch sử phiên bản tự động

Nhiều ứng dụng phần mềm tích hợp tính năng theo dõi lịch sử. Trong Google Sheets, nhấp chuột phải vào ô rồi chọn **Show edit history** để xem lịch sử chỉnh sửa ô; dùng mũi tên trái `<` hoặc phải `>` để chuyển qua các thay đổi. Trong Microsoft Excel, nếu **Track Changes** được bật, chọn Review, rồi trong Track Changes chọn Accept/Reject Changes để chấp nhận hoặc từ chối thay đổi. Trong BigQuery, có thể xem phiên bản trước và so sánh với phiên bản hiện tại mà không cần hoàn tác.

Lịch sử tự động cho biết dấu vết thao tác trong ứng dụng. Nó có thể không giải thích mục tiêu nghiệp vụ hay lý do một thay đổi được đưa vào.

### 5.3. Nhật ký thay đổi bổ sung bối cảnh

**Change log** (nhật ký thay đổi) dựa trên lịch sử phiên bản tự động nhưng ghi chi tiết hơn về những thay đổi trong công việc. Nhật ký giúp giải thích lý do thay đổi, để nhà phân tích hiểu ý nghĩa và nguyên nhân thay đổi.

Nhật ký không có một định dạng cố định cho mọi nhóm. Khi nhiều người cùng sử dụng, nhóm nên thống nhất định dạng và các trường cần điền để thông tin dễ tìm, dễ so sánh.

| Thành phần | Câu hỏi được trả lời |
|---|---|
| Dữ liệu, tệp, công thức, truy vấn hoặc thành phần thay đổi | Thứ gì đã đổi? |
| Mô tả chi tiết về thay đổi | Nội dung đổi cụ thể là gì? |
| Ngày thực hiện thay đổi | Thay đổi diễn ra khi nào? |
| Người thực hiện thay đổi | Ai thực hiện? |
| Người phê duyệt thay đổi | Ai rà soát hoặc chấp thuận? |
| Số phiên bản | Đây là phiên bản nào? |
| Lý do thay đổi | Vì sao cần thay đổi? |

### 5.4. Hệ thống kiểm soát phiên bản

**Version control system** (hệ thống kiểm soát phiên bản) là công cụ giúp quản lý, theo dõi và hoàn tác thay đổi trong dữ liệu, mã hoặc tài liệu. Với truy vấn quan trọng, công ty có thể lưu phiên bản chính thức trong một kho lưu trữ chung. Người phân tích đồng bộ hóa để bắt đầu từ phiên bản mới nhất, thực hiện thay đổi, rồi nhờ người khác kiểm tra. Việc rà soát mã có thể chính thức hoặc không chính thức. Sau khi được phê duyệt, thay đổi được nộp vào kho lưu trữ bằng một **code commit** (lần ghi nhận thay đổi).

Ví dụ mô tả commit: “Updated revenue to include revenue from the new product, Calypso.” Sau khi đồng bộ hóa, mọi người trong công ty có thể truy cập và sử dụng truy vấn mới.

### 5.5. Nhìn quy trình như một chuỗi có thể truy nguyên

```mermaid
flowchart TD
    A["Đồng bộ phiên bản mới nhất"] --> B["Thực hiện thay đổi truy vấn"]
    B --> C["Yêu cầu người khác rà soát"]
    C --> D["Phê duyệt thay đổi"]
    D --> E["Ghi nhận vào kho lưu trữ"]
    E --> F["Nhóm đồng bộ và sử dụng"]
    F --> G["Nếu cần, xem lịch sử và hoàn nguyên"]
```

Hệ thống có thể hiển thị danh sách thay đổi theo thứ tự thời gian. Khi cần, nhà phân tích hoàn nguyên về phiên bản trước; mọi người trong công ty sẽ thấy phiên bản gốc sau khi đồng bộ với trạng thái đã khôi phục.

## 6. Giải thích chi tiết

### Tách “đã đổi” khỏi “vì sao đổi”

Lịch sử tự động thường hữu ích để xác định thao tác và thời điểm. Nhật ký thay đổi hữu ích để hiểu mục đích. Hai lớp thông tin hỗ trợ nhau: lịch sử cho dấu vết, nhật ký cho bối cảnh. Nếu chỉ có lý do mà không xác định được thành phần hay phiên bản, nhóm khó tìm đúng thay đổi. Nếu chỉ có thao tác mà không có lý do, người đọc có thể hiểu sai ý định.

> [!TIP] Ghi rõ lý do
> Viết lý do gắn với yêu cầu cụ thể, chẳng hạn “điều chỉnh công thức để số liệu nhất quán với báo cáo đối chiếu”. Tránh ghi chung chung như “sửa dữ liệu”, vì người khác không biết mục tiêu của thay đổi.

### Khả năng hoàn tác không thay thế rà soát

Hoàn tác là cách phục hồi khi thay đổi gây vấn đề, nhưng không bảo đảm rằng mọi tác động đã được phát hiện. Rà soát trước khi ghi nhận giúp phát hiện lỗi logic; so sánh phiên bản giúp hiểu phạm vi khác biệt; kiểm tra kết quả sau khi áp dụng giúp xác nhận dữ liệu vẫn đáp ứng mục tiêu. Khi có hàng trăm thay đổi, lịch sử và nhật ký trở nên đặc biệt có giá trị vì trí nhớ cá nhân không đủ để tái dựng từng bước.

> [!WARNING] Hoàn tác có chủ đích
> Hoàn nguyên toàn bộ có thể xóa bỏ các thay đổi hợp lệ được thực hiện sau phiên bản cũ. Hãy xác định đúng thay đổi cần đảo ngược và xem xét các thay đổi phụ thuộc trước khi khôi phục.

### Vì sao cần định dạng dùng chung

Nhật ký không bắt buộc phải có một mẫu duy nhất trên mọi công cụ. Tuy nhiên, trong một nhóm, tên trường thống nhất giúp lọc và đọc nhanh. Ghi người thực hiện và người phê duyệt tách trách nhiệm thực hiện khỏi trách nhiệm kiểm tra. Ghi số phiên bản giúp liên kết lời giải thích với trạng thái cụ thể, còn ngày giúp sắp xếp diễn tiến.

Một giới hạn cần nhớ: nhật ký tốt không tự chứng minh dữ liệu đúng. Nó cho biết quy trình và lý do; việc xác minh vẫn cần kiểm tra kết quả, đối chiếu dữ liệu gốc hoặc tiêu chí nghiệp vụ phù hợp.

## 7. Ví dụ minh họa

Giả sử bạn thay đổi công thức trong bảng tính để dữ liệu nhất quán với một báo cáo khác. Sau đó, nhóm phát hiện báo cáo mới dùng công thức sai và kết quả không còn phù hợp. Hãy xử lý theo từng bước:

1. **Xác định thay đổi liên quan.** Dùng lịch sử phiên bản để tìm công thức đã sửa và phiên bản xuất hiện sai lệch. Lịch sử cho biết diễn tiến, không nên suy đoán chỉ từ kết quả cuối.
2. **Đọc nhật ký thay đổi.** Kiểm tra thành phần, mô tả, ngày, người thực hiện, người phê duyệt, số phiên bản và lý do. Nhật ký có thể giúp xác định nguyên nhân và liên hệ người tạo báo cáo.
3. **So sánh phiên bản.** Trong BigQuery có thể xem phiên bản trước và so sánh với phiên bản hiện tại mà không cần hoàn tác; với bảng tính, xem lịch sử thay đổi phù hợp. Xác định phần nào làm phát sinh sai lệch.
4. **Chọn phạm vi khôi phục.** Nếu thay đổi công thức là nguyên nhân, hoàn tác thay đổi đó hoặc hoàn nguyên về trạng thái phù hợp. Nếu có bốn thay đổi và chỉ một thay đổi sai, hệ thống kiểm soát phiên bản có thể giúp hoàn tác riêng thay đổi cụ thể mà không ảnh hưởng các thay đổi còn lại.
5. **Ghi lại kết quả xử lý.** Cập nhật mô tả và lý do của lần khôi phục để nhóm hiểu vì sao thay đổi bị đảo ngược. Sau đó xác minh lại tính nhất quán của dữ liệu.

Cách làm này bảo vệ tính toàn vẹn dữ liệu, đồng thời hỗ trợ theo dõi ngay cả khi có hàng trăm thay đổi. Khi lỗi có liên quan đến báo cáo, nhật ký còn giúp tìm đúng người tạo để trao đổi và sửa nguyên nhân.

## 8. Thực hành

Một nhóm có truy vấn doanh thu dùng chung. Bạn đồng bộ phiên bản mới nhất, sửa truy vấn để tính cả doanh thu từ một sản phẩm mới tên Calypso, nhờ đồng nghiệp rà soát và được phê duyệt. Sau khi ghi nhận thay đổi, nhóm đồng bộ để sử dụng truy vấn. Hãy viết một mục nhật ký và nêu cách nhóm xử lý nếu phát hiện thay đổi gây lỗi.

Checklist:

- [ ] Ghi thành phần thay đổi và mô tả cụ thể.
- [ ] Ghi ngày, người thực hiện, người phê duyệt và số phiên bản.
- [ ] Nêu lý do thay đổi.
- [ ] Mô tả thứ tự đồng bộ, rà soát, phê duyệt và ghi nhận.
- [ ] Nêu cách xem lịch sử và hoàn nguyên nếu cần.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Mục nhật ký mẫu: Thành phần: truy vấn doanh thu; mô tả: bổ sung doanh thu của sản phẩm Calypso; ngày: ngày thực hiện; người thực hiện: người sửa truy vấn; người phê duyệt: đồng nghiệp rà soát; phiên bản: mã hoặc số phiên bản của lần ghi nhận; lý do: cập nhật phạm vi doanh thu để bao gồm sản phẩm mới.

Quy trình: đồng bộ phiên bản mới nhất, sửa truy vấn, nhờ người khác rà soát, nhận phê duyệt rồi ghi nhận thay đổi vào kho lưu trữ. Nhóm đồng bộ để sử dụng phiên bản mới. Nếu phát hiện lỗi, xem danh sách thay đổi theo thời gian, so sánh phiên bản và hoàn nguyên thay đổi gây lỗi; sau đó xác minh kết quả và ghi rõ lý do khôi phục.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lịch sử phiên bản với nhật ký thay đổi** — lịch sử tự động lưu dấu thao tác; nhật ký giải thích thêm nội dung và lý do.
- **Nhầm người thực hiện với người phê duyệt** — một người tạo thay đổi, người kia rà soát hoặc chấp thuận; ghi riêng giúp rõ trách nhiệm.
- **Nhầm hoàn tác với xóa toàn bộ lịch sử** — hoàn tác khôi phục trạng thái; lịch sử vẫn cần để truy nguyên quá trình.
- **Nhầm được phê duyệt với đã xác minh đúng** — phê duyệt là bước rà soát; kết quả dữ liệu vẫn cần được kiểm tra theo yêu cầu.

## 10. Giải thích bằng lời của bạn

1. Vì sao nhà phân tích cần ghi lý do thay đổi bên cạnh lịch sử tự động?
2. Một mục nhật ký thay đổi tốt cần có những thành phần nào?
3. Hãy mô tả các bước đưa một thay đổi truy vấn vào kho lưu trữ chung.
4. Khi chỉ một trong nhiều thay đổi gây lỗi, hệ thống kiểm soát phiên bản hỗ trợ xử lý ra sao?

## 11. Câu hỏi ôn tập

### Câu 1

Công cụ nào giúp quản lý, theo dõi và hoàn tác thay đổi trong dữ liệu, mã hoặc tài liệu?

A. Hệ thống kiểm soát phiên bản  
B. Bộ lọc bảng tính  
C. Bảng tổng hợp  
D. Định dạng có điều kiện  

**Đáp án:** A. **Giải thích:** Hệ thống kiểm soát phiên bản quản lý lịch sử và hỗ trợ hoàn tác. Bộ lọc, bảng tổng hợp và định dạng có điều kiện có mục đích khác.

### Câu 2

Trong Google Sheets, thao tác nào dùng để xem lịch sử chỉnh sửa của một ô?

A. Chọn một ô rồi chọn Track Changes  
B. Nhấp chuột phải vào ô và chọn Show edit history  
C. Chọn Review rồi Accept/Reject Changes  
D. Đồng bộ kho truy vấn  

**Đáp án:** B. **Giải thích:** Show edit history là lựa chọn xem lịch sử của ô trong Google Sheets. Track Changes và Accept/Reject Changes thuộc quy trình trong Excel; đồng bộ kho không phải thao tác này.

### Câu 3

Sau khi sửa truy vấn dùng chung, bước nào thường diễn ra trước khi thay đổi được ghi nhận vào kho lưu trữ?

A. Xóa phiên bản cũ  
B. Gửi truy vấn cho toàn công ty sử dụng ngay  
C. Nhờ người khác kiểm tra và chờ phê duyệt  
D. Bỏ qua lịch sử để tránh nhầm lẫn  

**Đáp án:** C. **Giải thích:** Thay đổi cần được rà soát, có thể chính thức hoặc không chính thức, và được phê duyệt trước khi ghi nhận. Các lựa chọn còn lại không thay thế bước kiểm tra.

### Câu 4

(chọn nhiều) Những thông tin nào thường được ghi lại trong nhật ký thay đổi? Chọn tất cả đáp án đúng.

A. Lý do thay đổi  
B. Người phê duyệt  
C. Màu nền màn hình của người thực hiện  
D. Số phiên bản  

**Đáp án:** A, B, D. **Giải thích:** Lý do, người phê duyệt và số phiên bản đều là thành phần thường ghi. Màu nền màn hình không giúp truy nguyên thay đổi.

### Câu 5

Đúng hay sai: BigQuery có thể cho phép xem và so sánh phiên bản trước với hiện tại mà không cần hoàn tác.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Có thể xem phiên bản trước và so sánh với phiên bản hiện tại mà không cần thực hiện hoàn tác; vì vậy phát biểu đúng.

### Câu 6

Một nhà phân tích muốn mọi người trong công ty có thể dùng phiên bản truy vấn mới sau khi thay đổi được chấp thuận. Cần làm gì?

A. Gửi ảnh chụp màn hình công thức  
B. Ghi nhận thay đổi vào kho lưu trữ để nhóm đồng bộ  
C. Chỉ lưu bản sao trên máy cá nhân  
D. Xóa truy vấn chính thức  

**Đáp án:** B. **Giải thích:** Sau khi được phê duyệt, thay đổi được ghi nhận vào kho lưu trữ; mọi người có thể đồng bộ để truy cập phiên bản mới. Bản cá nhân không cập nhật kho chung.

### Câu 7

Vì sao nhật ký thay đổi hữu ích khi báo cáo dùng công thức sai?

**Đáp án:** Nhật ký giúp xác định thay đổi nào đã được thực hiện và vì sao, đồng thời cung cấp thông tin để tìm người tạo báo cáo và trao đổi cách xử lý. Lịch sử phiên bản có thể hỗ trợ so sánh hoặc hoàn tác thay đổi gây lỗi.

## 12. Tóm tắt kiến thức

- Kỹ sư, nhà văn và nhà phân tích đều cần theo dõi thay đổi để hiểu cách phiên bản hiện tại hình thành.
- Lịch sử phiên bản tự động ghi dấu thao tác; nhật ký thay đổi bổ sung mô tả, lý do và bối cảnh.
- Nhật ký thường ghi thành phần, mô tả, ngày, người thực hiện, người phê duyệt, số phiên bản và lý do.
- Hệ thống kiểm soát phiên bản hỗ trợ đồng bộ, rà soát, phê duyệt, ghi nhận và hoàn nguyên thay đổi.
- Hoàn tác giúp khôi phục nhưng không thay thế rà soát và xác minh kết quả.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Trình bày bằng chứng làm sạch và vòng phản hồi để cải thiện dữ liệu](./06-trinh-bay-bang-chung-va-vong-phan-hoi-cua-du-lieu-sach.md) để học cách trình bày bằng chứng và biến phản hồi thành cải tiến cho dữ liệu.
