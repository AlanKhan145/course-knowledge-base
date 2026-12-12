---
id: "gda-prepare--28"
title: "Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ"
description: "Sau bài này, bạn có thể thiết kế quy tắc đặt tên, cấu trúc thư mục và cách lưu trữ dữ liệu để dễ tìm, giảm lỗi và hỗ trợ bảo vệ dữ liệu."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "to-chuc-du-lieu", "quan-ly-tep"]
objectives:
  - "Giải thích vai trò của việc tổ chức dữ liệu trong tìm kiếm, phân tích và bảo vệ dữ liệu."
  - "Vận dụng quy tắc đặt tên nhất quán và cấu trúc thư mục phù hợp với dự án."
  - "Phân biệt lưu trữ dữ liệu cũ, sao lưu và tránh tạo bản sao gây mâu thuẫn."
  - "Đề xuất quy tắc chia sẻ và quản lý dữ liệu phù hợp cho một nhóm."
prerequisites:
  - "Ôn tập Module 3: thuật ngữ và đề kiểm tra"
assessment: true
---

# Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ

> [!SUMMARY] Tóm tắt nhanh
> Quy tắc đặt tên, thư mục và lưu trữ giúp dữ liệu dễ tìm, dễ dùng và ít bị thất lạc hoặc sửa nhầm. Một quy trình rõ ràng còn giúp nhóm hiểu cách xử lý dữ liệu và duy trì biện pháp bảo vệ phù hợp.

## 1. Tổng quan

Dữ liệu có thể đến từ nhiều tệp, dự án và người cùng làm việc. Nếu tên tệp tùy tiện, thư mục chồng chéo hoặc bản cũ lẫn với bản đang dùng, việc tìm và phân tích sẽ tốn thời gian, đồng thời dễ phát sinh lỗi. Tổ chức dữ liệu là sắp xếp dữ liệu để dễ tìm kiếm, truy cập và sử dụng; bảo vệ dữ liệu là áp dụng biện pháp ngăn truy cập trái phép, mất mát hoặc hư hỏng. Bài này mở đầu Module 4, tập trung vào cách tổ chức dữ liệu cá nhân và chuyên nghiệp. Các bài tiếp theo đi sâu vào bảo mật bảng tính, mã hóa và kiểm soát phiên bản.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của việc tổ chức dữ liệu trong tìm kiếm, phân tích và bảo vệ dữ liệu.
- [ ] Vận dụng quy tắc đặt tên nhất quán và cấu trúc thư mục phù hợp với dự án.
- [ ] Phân biệt lưu trữ dữ liệu cũ, sao lưu và tránh tạo bản sao gây mâu thuẫn.
- [ ] Đề xuất quy tắc chia sẻ và quản lý dữ liệu phù hợp cho một nhóm.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập Module 3: thuật ngữ và đề kiểm tra](../03-co-so-du-lieu-va-sieu-du-lieu/09-on-tap-module-3.md). Hai ý cần nhớ là dữ liệu thường được lưu trong tệp hoặc cơ sở dữ liệu, và cách sắp xếp dữ liệu ảnh hưởng đến khả năng truy cập và sử dụng. Tổ chức tốt không thay thế việc kiểm tra chất lượng dữ liệu hay phân quyền bảo mật; nó tạo nền tảng để các việc đó thực hiện có trật tự hơn.

## 4. Thử đoán trước

1. Nếu hai tệp đều tên `final.xlsx`, điều gì có thể xảy ra khi đồng nghiệp cần dùng đúng phiên bản?
2. Một dự án đã kết thúc có nên xóa ngay toàn bộ tệp không? Vì sao?
3. Một nhóm nên thống nhất điều gì trước khi nhiều người cùng tạo và sửa tệp?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao phải tổ chức dữ liệu?

Dữ liệu gọn gàng giúp người dùng nhanh chóng tìm thấy và sử dụng đúng thông tin. Khi vị trí, tên và cấu trúc dễ hiểu, nhà phân tích ít nhầm tệp hoặc dùng nhầm phiên bản hơn. Tổ chức tốt cũng làm môi trường làm việc ngăn nắp, hiệu quả và hỗ trợ bảo vệ dữ liệu: người quản lý có thể biết dữ liệu nào cần được giới hạn quyền, sao lưu hoặc lưu trữ riêng.

Điều này áp dụng cả mục đích cá nhân lẫn công việc. Cá nhân có thể sắp xếp tài liệu tài chính, ảnh và hồ sơ để tiện tra cứu và giữ riêng tư. Trong môi trường chuyên nghiệp, tệp công ty, dự án và tài liệu khách hàng cần được sắp xếp để cộng tác hiệu quả, đồng thời hạn chế người không liên quan tiếp cận.

### 5.2. Tên tệp mô tả và nhất quán

**Quy tắc đặt tên (naming conventions)** là cách thống nhất để đặt tên tệp. Tên nên mô tả nội dung, có thể kèm ngày tháng hoặc phiên bản, và theo một khuôn ổn định cho các tệp tương tự. Chẳng hạn, quy ước `YYYYMMDD_tên_tệp` đặt ngày theo năm-tháng-ngày ở đầu tên, giúp nhận ra thời điểm và sắp xếp theo thứ tự thời gian. Ví dụ từ nội dung khóa học là `Báo cáo_Kế toán_2024_Q1.xlsx`.

Dùng ký tự dễ hiểu, tránh ký hiệu đặc biệt hoặc cách viết lạ khiến việc tìm kiếm và chia sẻ khó khăn. Tên cũng cần ngắn vừa đủ: quá chung chung như `mới.xlsx` không nói được gì; quá dài lại khó đọc. Tên tệp phản ánh nội dung, không nên dùng tên để thay thế siêu dữ liệu quan trọng như mô tả chính thức hoặc quyền truy cập.

### 5.3. Thư mục và cấu trúc

**Tổ chức thư mục (foldering)** là đưa các tệp liên quan vào cùng thư mục, rồi dùng thư mục con khi có ích. Ví dụ trong ghi chú học tập, các tệp kế hoạch nghỉ mát có thể đặt trong `Vacation2025`, bên trong có `Itinerary` cho lịch trình và `Photos` cho ảnh. Tên thư mục nên rõ ràng, không quá dài dòng.

Cấu trúc cần phản ánh cách người dùng tìm dữ liệu. Một công ty có thể tổ chức dữ liệu nhân viên theo cơ cấu tổ chức; nhóm làm với dữ liệu địa lý có thể sắp xếp theo khu vực hoặc vị trí. Trước khi tạo nhiều tầng thư mục, hãy cân nhắc nhu cầu truy cập: ai cần tìm gì, thường tìm theo dự án, thời gian, chủ đề hay khu vực?

### 5.4. Lưu trữ dự án cũ và sao lưu

**Lưu trữ (archiving)** là chuyển dự án hoặc tệp không còn dùng thường xuyên sang một vị trí riêng để giảm lộn xộn nhưng vẫn có thể tìm lại khi cần. Tệp có tên rõ và nằm trong thư mục có tổ chức sẽ dễ truy xuất hơn. Nên rà soát định kỳ để chuyển dữ liệu cũ vào thư mục lưu trữ hoặc hệ thống lưu trữ đám mây phù hợp, vừa giải phóng khu vực làm việc vừa giữ lại tài liệu cần thiết.

**Sao lưu (backup)** là tạo bản sao để khôi phục dữ liệu khi bản đang dùng bị mất hoặc hỏng. Cần có kế hoạch về tần suất sao lưu và nơi lưu bản sao; công cụ tự động có thể giảm nguy cơ quên thao tác. Lưu trữ và sao lưu không giống nhau: lưu trữ giúp quản lý dữ liệu ít dùng, còn sao lưu phục vụ khôi phục sau sự cố. Tạo nhiều bản sao tùy tiện có thể dẫn đến phiên bản mâu thuẫn và chiếm dung lượng. Cơ sở dữ liệu quan hệ có thể giảm trùng lặp nhờ tổ chức dữ liệu liên quan trong các bảng, nhưng không thay thế quy hoạch sao lưu.

### 5.5. Thỏa thuận chung trong nhóm

Dữ liệu dự án thường được nhiều người cùng truy cập và sử dụng. Vì vậy, nhóm cần thống nhất quy tắc đặt tên, nơi lưu, cách phân loại và cách chia sẻ. Có thể lập một tệp hướng dẫn quy ước và siêu dữ liệu dự án để mọi người hiểu cùng một cách. Nhóm cũng nên chỉ định người phụ trách quản lý dữ liệu hoặc ghi lại quy trình tổ chức và chia sẻ để thành viên dễ tuân thủ.

### 5.6. Nhìn nhanh quy trình

```mermaid
flowchart TD
    A["Xác định nhu cầu tìm dữ liệu"] --> B["Thống nhất quy tắc tên"]
    B --> C["Tạo thư mục phù hợp"]
    C --> D["Lưu và chia sẻ theo quyền"]
    D --> E["Sao lưu định kỳ"]
    E --> F["Rà soát và lưu trữ tệp cũ"]
```

## 6. Giải thích chi tiết

Tổ chức dữ liệu không chỉ là làm cho màn hình thư mục trông đẹp. Nó giảm thời gian tìm kiếm, hạn chế nhầm lẫn khi xử lý và hỗ trợ quản trị quyền truy cập. Một căn phòng lộn xộn là hình ảnh dễ hiểu: khi mọi thứ bị đặt ngẫu nhiên, người dùng mất công tìm kiếm và dễ bỏ sót hoặc lấy nhầm. Nếu không duy trì quy tắc, thư mục dần trở nên rối và khó kiểm soát.

Có thể sắp xếp theo mức độ quan trọng, vị trí, dự án hoặc thời gian. Không có một cấu trúc đúng cho mọi nhóm. Hãy chọn cấu trúc tương ứng với cách người dùng truy cập; nếu nhóm thường tìm theo khu vực, cấu trúc địa lý có thể hữu ích hơn cấu trúc theo người tạo tệp. Kiểm tra nhu cầu truy cập trước khi xây quá nhiều tầng thư mục.

> [!TIP] Mẹo
> Chọn một mẫu tên dễ áp dụng, viết nó vào hướng dẫn nhóm và dùng nhất quán. Ví dụ, các báo cáo định kỳ có thể bắt đầu bằng ngày rồi đến chủ đề và phiên bản.

> [!WARNING] Cảnh báo
> Đặt mật khẩu, mã hóa, giới hạn quyền và sao lưu là các biện pháp bảo vệ liên quan nhưng không đồng nghĩa với tổ chức thư mục. Không chia sẻ dữ liệu nhạy cảm chỉ vì tên tệp hoặc thư mục đã rõ ràng.

Trong bảng tính, các tính năng có thể gồm đặt mật khẩu bảo vệ, mã hóa dữ liệu, giới hạn quyền truy cập cho từng người dùng và sao lưu định kỳ. Cách làm cụ thể phụ thuộc công cụ và chính sách của tổ chức. Khi giải thích quy trình cho các bên liên quan, hãy trình bày rõ cách dữ liệu được sắp xếp, ai được truy cập, cách bảo vệ và cách tuân thủ yêu cầu về bảo mật và quyền riêng tư. Sự đảm bảo phải dựa trên quy trình thực tế, không chỉ là lời cam kết.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích lưu báo cáo quý, dữ liệu nhân sự theo khu vực và tài liệu dự án. Hiện thư mục có các tệp `final.xlsx`, `final2.xlsx`, `data.xlsx` và một số bản cũ nằm lẫn với bản hiện hành.

1. **Xác định nhu cầu:** thành viên cần tìm báo cáo theo thời gian, nhóm dữ liệu nhân sự theo khu vực, và biết tài liệu nào đang được sử dụng.
2. **Đề xuất quy tắc tên:** nhóm dùng `YYYYMMDD_chu-de_phien-ban.xlsx`. Báo cáo có thể mang tên `20260401_bao-cao-ke-toan_Q1.xlsx`. Tên vừa cho biết ngày, nội dung và kỳ báo cáo.
3. **Tạo cấu trúc:** đặt báo cáo vào thư mục `Bao-cao`, dữ liệu nhân sự vào `Nhan-su` rồi chia theo khu vực nếu phù hợp với quyền truy cập và nhu cầu thực tế. Tài liệu dự án nằm trong thư mục dự án tương ứng.
4. **Xử lý tệp cũ:** chuyển báo cáo đã kết thúc sang `Luu-tru` theo năm hoặc dự án; không xóa nếu còn yêu cầu lưu giữ. Ghi rõ quy tắc để thành viên tìm lại được.
5. **Bảo vệ và sao lưu:** chỉ cấp quyền cho người cần dùng dữ liệu nhân sự, lên lịch sao lưu các tệp quan trọng và giải thích quy trình cho nhóm. Kiểm tra lại quyền và bản sao định kỳ.

Kết quả là người dùng có đường tìm rõ ràng, ít nhầm bản hơn, và nhóm biết ai chịu trách nhiệm cũng như cách truy xuất dữ liệu cũ.

## 8. Thực hành

Một nhóm dự án có ba loại tệp: dữ liệu giao dịch, báo cáo hàng tháng và tài liệu hướng dẫn. Có nhiều thành viên cùng làm; báo cáo các tháng trước cần giữ để tra cứu, còn dữ liệu giao dịch chỉ một số thành viên được xem.

Hãy phác thảo quy ước tên, cấu trúc thư mục, cách lưu tệp cũ, cách sao lưu và cách chia sẻ. Dùng checklist sau:

- [ ] Chọn mẫu tên có ngày hoặc kỳ báo cáo và mô tả nội dung.
- [ ] Đề xuất thư mục chính và thư mục con dễ tìm.
- [ ] Xác định nơi lưu báo cáo cũ và cách truy xuất.
- [ ] Mô tả kế hoạch sao lưu định kỳ.
- [ ] Ghi rõ cách giới hạn quyền xem dữ liệu giao dịch.
- [ ] Chọn người phụ trách hoặc tài liệu hướng dẫn quy trình.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể dùng `YYYYMM_chu-de_phien-ban` cho báo cáo, chẳng hạn `202611_bao-cao-giao-dich_v01.xlsx`. Tạo thư mục `Giao-dich`, `Bao-cao`, `Huong-dan` và thư mục lưu trữ theo năm bên trong `Bao-cao`. Chỉ cấp quyền xem dữ liệu giao dịch cho thành viên cần thiết. Lập lịch sao lưu tự động nếu công cụ hỗ trợ, xác định nơi lưu bản sao, và ghi quy trình cùng người phụ trách trong tài liệu nhóm. Đây là một phương án; cấu trúc nên được điều chỉnh theo cách nhóm thực sự tìm và sử dụng dữ liệu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm lưu trữ với sao lưu** — lưu trữ đưa tệp ít dùng sang nơi riêng để tra cứu; sao lưu tạo bản có thể dùng khôi phục khi mất hoặc hỏng.
- **Nhầm tên rõ ràng với quyền truy cập an toàn** — tên tốt giúp tìm tệp, nhưng chỉ phân quyền, mật khẩu hoặc biện pháp bảo vệ phù hợp mới kiểm soát được ai truy cập.
- **Nhầm càng nhiều bản sao càng an toàn** — nhiều bản không quản lý có thể mâu thuẫn; cần kế hoạch sao lưu có nơi lưu và cách nhận biết bản phù hợp.
- **Nhầm cấu trúc thư mục cố định là phù hợp với mọi nhóm** — cấu trúc cần dựa vào nhu cầu tìm kiếm và thứ tự quan trọng hoặc vị trí của dữ liệu.

## 10. Giải thích bằng lời của bạn

1. Tổ chức dữ liệu có thể giúp giảm lỗi phân tích như thế nào?
2. Quy tắc đặt tên nào sẽ giúp bạn nhận ra nội dung, thời điểm và phiên bản của tệp?
3. Bạn phân biệt lưu trữ và sao lưu bằng lời của mình ra sao?
4. Nhóm của bạn cần thống nhất những gì để chia sẻ dữ liệu có trật tự và an toàn?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của việc tổ chức dữ liệu là gì?

A. Làm cho dữ liệu dễ tìm, truy cập và sử dụng  
B. Thay thế toàn bộ quy trình bảo vệ dữ liệu  
C. Xóa các tệp không được mở thường xuyên  
D. Bảo đảm mọi thành viên đều có quyền như nhau  

**Đáp án:** A. **Giải thích:** Tổ chức dữ liệu giúp tìm và dùng dữ liệu thuận tiện. B sai vì tổ chức không thay thế bảo vệ; C nhầm lưu trữ với xóa; D bỏ qua nhu cầu phân quyền.

### Câu 2

Mẫu tên nào phù hợp nhất để nhận biết thời điểm và nội dung của báo cáo?

A. `final_moi.xlsx`  
B. `202611_bao-cao-doanh-thu_v01.xlsx`  
C. `file3.xlsx`  
D. `bao-cao-sua-lan-cuoi.xlsx`  

**Đáp án:** B. **Giải thích:** B có thời điểm, mô tả và phiên bản theo khuôn nhất quán. A, C và D không cho biết rõ kỳ hoặc phiên bản có thể so sánh được.

### Câu 3

Một nhóm chủ yếu tìm hồ sơ theo khu vực địa lý. Cấu trúc nào nên được cân nhắc?

A. Chia thư mục theo màu biểu tượng tệp  
B. Để mọi tệp trong một thư mục chung  
C. Sắp xếp theo khu vực hoặc vị trí  
D. Chia theo tên người tạo tệp bất kể nhu cầu  

**Đáp án:** C. **Giải thích:** C phù hợp với cách người dùng tìm dữ liệu. A không liên quan nhu cầu; B làm khó tìm; D có thể không phản ánh cách truy cập.

### Câu 4

Chọn các biện pháp hỗ trợ nhóm tổ chức dữ liệu nhất quán. (chọn nhiều)

A. Thống nhất quy tắc đặt tên và nơi lưu  
B. Để mỗi thành viên tự chọn cấu trúc riêng  
C. Viết hướng dẫn về quy trình và quy tắc siêu dữ liệu  
D. Xác định người phụ trách quản lý dữ liệu  

**Đáp án:** A, C, D. **Giải thích:** Các lựa chọn này tạo quy tắc chung và trách nhiệm rõ. B dễ gây nhầm lẫn và khiến tệp khó tìm.

### Câu 5

Lưu trữ tệp cũ và sao lưu dữ liệu có cùng mục đích chính. Chọn Đúng hoặc Sai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Lưu trữ giúp quản lý tệp ít dùng nhưng cần tra cứu; sao lưu hỗ trợ khôi phục khi dữ liệu bị mất hoặc hỏng.

### Câu 6

Đặt tên thư mục rõ ràng là đủ để ngăn người không được phép truy cập dữ liệu nhạy cảm. Chọn Đúng hoặc Sai.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tên rõ ràng giúp tìm kiếm, không kiểm soát quyền. Cần giới hạn quyền truy cập và dùng biện pháp bảo vệ thích hợp.

### Câu 7

Nêu hai lợi ích của việc tổ chức dữ liệu và một cách để nhóm duy trì quy tắc chung.

**Đáp án:** Tổ chức dữ liệu giúp tìm và sử dụng dữ liệu nhanh hơn, giảm nhầm lẫn và lỗi, đồng thời hỗ trợ quản lý bảo vệ dữ liệu. Nhóm có thể ghi quy tắc đặt tên và chia sẻ trong tài liệu hướng dẫn, đồng thời chỉ định người phụ trách.

## 12. Tóm tắt kiến thức

- Tổ chức dữ liệu là sắp xếp để dễ tìm kiếm, truy cập và sử dụng; việc này hỗ trợ giảm lỗi và quản lý bảo vệ.
- Tên tệp nên mô tả nội dung, thời gian hoặc phiên bản theo quy tắc thống nhất, dễ đọc.
- Thư mục và thư mục con nên phản ánh cách người dùng tìm dữ liệu; có thể sắp theo dự án, mức độ quan trọng hoặc vị trí.
- Lưu trữ giúp giữ tệp cũ có trật tự; sao lưu tạo khả năng khôi phục sau mất mát hoặc hư hỏng.
- Nhóm cần thống nhất quy tắc, quyền truy cập, quy trình chia sẻ và trách nhiệm quản lý dữ liệu.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate, Coursera: *Prepare Data for Exploration*, Chương 16, “Bring data to order”.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab](./02-bao-mat-bang-tinh-khoa-quyen-truy-cap-va-an-tab.md) để tìm hiểu cách bảo vệ nội dung bảng tính và kiểm soát quyền sử dụng.
