---
id: "gda-prepare--19"
title: "Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại"
description: "Giải thích cơ sở dữ liệu quan hệ và vận dụng khóa chính, khóa ngoại để liên kết các bảng đáng tin cậy."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "co-so-du-lieu", "khoa-chinh-khoa-ngoai"]
objectives:
  - "Giải thích vai trò của cơ sở dữ liệu và siêu dữ liệu trong phân tích."
  - "Mô tả cách các bảng trong cơ sở dữ liệu quan hệ liên kết qua trường chung."
  - "Phân biệt khóa chính với khóa ngoại và nêu đặc điểm của mỗi loại."
  - "Vận dụng khóa chính và khóa ngoại để xác định cách kết nối hai bảng."
prerequisites:
  - "Ôn tập Module 2: thuật ngữ và đề kiểm tra"
assessment: true
---

# Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại

> [!SUMMARY] Tóm tắt nhanh
> Cơ sở dữ liệu tổ chức thông tin để nhà phân tích tìm, sắp xếp và sử dụng dữ liệu hiệu quả. Bài này giải thích cách các bảng liên kết với nhau bằng khóa chính và khóa ngoại, đồng thời cho thấy siêu dữ liệu giúp hiểu đúng dữ liệu.

## 1. Tổng quan

Dữ liệu thường được lưu ở nhiều bảng thay vì một bảng thật lớn. Muốn phân tích đúng, bạn cần biết mỗi bảng chứa gì và cách kết nối các hàng tương ứng. Cơ sở dữ liệu quan hệ giải quyết việc này bằng các trường chung giữa những bảng có liên quan. Khóa chính nhận diện duy nhất một hàng; khóa ngoại tham chiếu khóa chính của bảng khác. Siêu dữ liệu bổ sung ngữ cảnh để bạn hiểu nguồn gốc và ý nghĩa của những gì đang phân tích.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của cơ sở dữ liệu và siêu dữ liệu trong phân tích.
- [ ] Mô tả cách các bảng trong cơ sở dữ liệu quan hệ liên kết qua trường chung.
- [ ] Phân biệt khóa chính với khóa ngoại và nêu đặc điểm của mỗi loại.
- [ ] Vận dụng khóa chính và khóa ngoại để xác định cách kết nối hai bảng.

## 3. Kiến thức cần chuẩn bị

Bạn vừa hoàn thành [Ôn tập Module 2: thuật ngữ và đề kiểm tra](../02-du-lieu-khach-quan-va-dao-duc/09-on-tap-module-2.md). Hãy nhớ rằng phân tích tốt bắt đầu từ việc hiểu dữ liệu và bối cảnh tạo ra nó. Một bảng có hàng và cột: mỗi hàng thường mô tả một đối tượng hoặc sự kiện, còn mỗi cột là một thuộc tính. Khi dữ liệu liên quan được tách thành nhiều bảng, ta cần dấu hiệu chung để nối chúng mà không ghép nhầm hàng.

## 4. Thử đoán trước

1. Nếu hai khách hàng cùng tên, trường tên có đủ để nhận diện duy nhất từng người không?
2. Trong bảng đơn hàng, mã khách hàng nên đóng vai trò gì nếu mã đó được định nghĩa ở bảng khách hàng?
3. Nếu một bảng chỉ có các con số mà không biết chúng đo lường điều gì, bạn cần thông tin nào để diễn giải?

## 5. Kiến thức cốt lõi

### 5.1. Cơ sở dữ liệu giúp tổ chức và tìm dữ liệu

**Database** (cơ sở dữ liệu) là tập hợp dữ liệu được lưu trữ trong hệ thống máy tính. Cơ sở dữ liệu không chỉ là nơi cất giữ thông tin: nó tổ chức dữ liệu để có thể truy cập, tìm chính xác mẩu thông tin cần cho phân tích, sắp xếp theo tiêu chí và tập trung vào phần cần thiết. Những thao tác này hỗ trợ tạo báo cáo sâu sắc hơn, ra quyết định dựa trên dữ liệu và giải quyết vấn đề hiệu quả.

Nhà phân tích thường xuyên làm việc với cơ sở dữ liệu vì phần lớn dữ liệu của tổ chức được lưu trữ và quản lý ở đó. Khi biết cách tìm và lấy đúng dữ liệu, việc phân tích nhanh hơn và ít phải xử lý những thông tin không liên quan. Cơ sở dữ liệu vì vậy là công cụ thiết yếu trong công việc phân tích.

### 5.2. Siêu dữ liệu bổ sung ngữ cảnh

**Metadata** (siêu dữ liệu) là dữ liệu về dữ liệu. Nó giúp giải thích dữ liệu có ý nghĩa gì và nên được hiểu trong bối cảnh nào. Có thể xem siêu dữ liệu như hướng dẫn tham khảo: nó cho biết dữ liệu đến từ đâu, được tạo ra khi nào và bằng cách nào, cũng như ý nghĩa của các trường.

Nếu thiếu thông tin đó, một tập hợp con số hoặc nhãn có thể không nói lên điều gì. Ví dụ, giá trị `12` có thể là số tháng, số đơn hàng hoặc mã phân loại. Siêu dữ liệu giúp phân biệt những khả năng này. Nó cũng cho phép nhà phân tích lùi lại để đánh giá quy trình: dữ liệu được tạo ra ra sao, cách đo lường có phù hợp câu hỏi hay không, và kết luận có hợp lý hay không.

### 5.3. Ý nghĩa của “meta”

“Meta” thường chỉ điều gì đó tự nhận thức hoặc hướng sự chú ý vào chính nó. Nhân vật trong một cuốn sách biết mình đang ở trong sách là một ví dụ. Làm phim tài liệu về quá trình làm phim tài liệu cũng vậy. Tại Google, việc thường xuyên phân tích cách phân tích dữ liệu là một dạng suy nghĩ “meta”.

Liên hệ này giúp nhớ rằng siêu dữ liệu không phải nội dung dữ liệu chính; nó mô tả và giúp ta suy nghĩ về dữ liệu đó. Trong phân tích, siêu dữ liệu là căn cứ để đánh giá quy trình có hợp lý không, chứ không chỉ là thông tin phụ để bỏ qua.

### 5.4. Cơ sở dữ liệu quan hệ kết nối các bảng

**Relational database** (cơ sở dữ liệu quan hệ) chứa một tập hợp các bảng có liên quan. Các bảng được kết nối qua một hoặc nhiều trường chung. Chẳng hạn, bảng chi nhánh và bảng nhân viên có thể cùng có trường mã chi nhánh. Khi mã này được dùng để liên kết, nhà phân tích có thể xem thông tin chi nhánh của từng nhân viên.

```mermaid
flowchart LR
    A["Bảng Chi nhánh"] --> B["Mã chi nhánh"]
    B --> C["Bảng Nhân viên"]
    D["Khóa chính"] --> B
    B --> E["Khóa ngoại"]
```

| Đặc điểm | Khóa chính | Khóa ngoại |
|---|---|---|
| Vai trò | Nhận diện duy nhất mỗi hàng trong bảng | Tham chiếu khóa chính của bảng khác để kết nối dữ liệu |
| Vị trí | Bảng mà nó nhận diện hàng | Bảng có liên quan, thường là bảng tham chiếu |
| Giá trị | Duy nhất và không được rỗng hoặc `NULL` | Có thể lặp lại; một bảng có thể có nhiều khóa ngoại |
| Ví dụ | `ma_chi_nhanh` trong bảng Chi nhánh | `ma_chi_nhanh` trong bảng Nhân viên |

### 5.5. Khóa chính nhận diện hàng

**Primary key** (khóa chính) là một định danh duy nhất cho mỗi hàng trong một bảng. Không có hai hàng nào được dùng cùng một giá trị khóa chính. Khóa chính cũng không thể để trống hoặc mang giá trị `NULL`, vì khi thiếu giá trị thì hàng đó không thể được nhận diện chắc chắn theo khóa này.

Mỗi bảng có một khóa chính. Khóa đó có thể là một cột hoặc một nhóm cột phối hợp để tạo định danh duy nhất; ở mức nhập môn, hãy chú ý chức năng cốt lõi của nó là nhận diện duy nhất từng hàng.

### 5.6. Khóa ngoại tạo liên kết

**Foreign key** (khóa ngoại) là một cột hoặc nhóm cột trong một bảng tham chiếu đến khóa chính của bảng khác. Nó tạo đường nối giữa các bảng. Một bảng có thể có nhiều khóa ngoại nếu cần liên kết với nhiều bảng khác.

Ví dụ, bảng Chi nhánh có khóa chính `ma_chi_nhanh`; bảng Nhân viên chứa `ma_chi_nhanh` để cho biết mỗi nhân viên thuộc chi nhánh nào. Cột này là khóa ngoại ở bảng Nhân viên. Mã chi nhánh có thể xuất hiện ở nhiều hàng nhân viên vì nhiều người có thể làm cùng một nơi. Vì vậy, khóa ngoại không cần duy nhất như khóa chính.

## 6. Giải thích chi tiết

Khóa chính và khóa ngoại có tên trường giống nhau khá thường gặp, nhưng vai trò của chúng phụ thuộc vào bảng. Trong bảng Chi nhánh, `ma_chi_nhanh` định danh mỗi hàng chi nhánh và là khóa chính. Trong bảng Nhân viên, `ma_chi_nhanh` cho biết nhân viên thuộc chi nhánh nào và là khóa ngoại. Trường chung cho phép ghép thông tin phù hợp giữa hai bảng.

Khi ghép bảng, mỗi giá trị khóa ngoại cần trỏ đến một giá trị khóa chính hiện có nếu quan hệ được thiết kế theo quy tắc tham chiếu chặt chẽ. Nếu mã không tìm thấy ở bảng đích, có thể dữ liệu thiếu, mã sai hoặc hàng dữ liệu liên quan chưa được đưa vào. Khi một khóa ngoại lặp lại, điều đó thường biểu thị rằng nhiều hàng ở bảng này liên quan đến cùng một hàng ở bảng kia.

> [!TIP] Mẹo
> Hãy hỏi “cột này nhận diện hàng trong bảng hiện tại hay trỏ đến hàng ở bảng khác?”. Câu trả lời giúp bạn phân biệt khóa chính với khóa ngoại ngay cả khi tên cột giống nhau.

Tên, địa chỉ hoặc ngày sinh thường không phải lựa chọn tốt cho khóa chính: nhiều hàng có thể trùng, giá trị có thể đổi, hoặc dữ liệu có thể thiếu. Một mã định danh được quản lý phù hợp hơn. Tuy nhiên, đừng chỉ dựa vào tên cột để kết luận. Hãy kiểm tra cấu trúc bảng và quy tắc dữ liệu đi kèm.

> [!WARNING] Cảnh báo
> Không ghép hai bảng chỉ vì chúng có một cột trùng tên. Kiểm tra xem các giá trị có cùng ý nghĩa, cùng định dạng và đại diện cùng loại đối tượng hay không. Hai cột cùng tên nhưng khác ý nghĩa có thể tạo kết quả sai.

Siêu dữ liệu còn giúp xác định liệu việc ghép có hợp lý hay không. Cần biết trường mã được tạo bởi hệ thống nào, phạm vi giá trị của nó ra sao và dữ liệu được cập nhật lúc nào. “Meta” nhắc ta nhìn lại cách phân tích chính mình: nếu chọn sai trường kết nối, báo cáo có thể trông thuyết phục nhưng trả lời sai câu hỏi.

## 7. Ví dụ minh họa

Giả sử một chuỗi cửa hàng có hai bảng:

**Chi nhánh**

| ma_chi_nhanh | ten_chi_nhanh |
|---|---|
| CN01 | Trung tâm |
| CN02 | Ven đô |

**Nhân viên**

| ma_nhan_vien | ten_nhan_vien | ma_chi_nhanh |
|---|---|---|
| NV10 | An | CN01 |
| NV11 | Bình | CN01 |
| NV12 | Chi | CN02 |

Làm theo từng bước:

1. Xác định hàng trong bảng Chi nhánh: mỗi hàng là một chi nhánh. `ma_chi_nhanh` là khóa chính vì mỗi mã chỉ xuất hiện một lần và không được để trống.
2. Xác định hàng trong bảng Nhân viên: mỗi hàng là một nhân viên. `ma_nhan_vien` nhận diện duy nhất nhân viên đó.
3. Tìm trường chung: `ma_chi_nhanh` xuất hiện ở cả hai bảng. Trong bảng Nhân viên, nó là khóa ngoại tham chiếu mã chi nhánh.
4. Nối theo mã: NV10 và NV11 mang mã CN01, nên thuộc chi nhánh Trung tâm; NV12 mang CN02, nên thuộc chi nhánh Ven đô.
5. Kiểm tra kết quả: mã CN01 lặp lại trong bảng Nhân viên là hợp lý vì nhiều nhân viên cùng làm tại một chi nhánh. Nếu bảng Nhân viên có mã CN99 nhưng bảng Chi nhánh không có CN99, cần điều tra mã sai hoặc dữ liệu chi nhánh bị thiếu.

Cách nối này giữ thông tin chi nhánh ở một nơi, giảm việc lặp lại tên chi nhánh trong từng hàng nhân viên và giúp cập nhật thông tin có tổ chức.

## 8. Thực hành

Một thư viện có bảng `DocGia` với các cột `ma_doc_gia`, `ho_ten`; bảng `PhieuMuon` có `ma_phieu`, `ngay_muon`, `ma_doc_gia`. Mỗi phiếu mượn thuộc về một độc giả, và một độc giả có thể có nhiều phiếu.

- [ ] Chọn khóa chính cho bảng `DocGia`.
- [ ] Chọn khóa chính cho bảng `PhieuMuon`.
- [ ] Xác định khóa ngoại và bảng mà nó tham chiếu.
- [ ] Giải thích vì sao `ma_doc_gia` có thể lặp trong `PhieuMuon`.
- [ ] Nêu một thông tin siêu dữ liệu hữu ích trước khi phân tích số phiếu theo độc giả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

`ma_doc_gia` là khóa chính của `DocGia`; `ma_phieu` là khóa chính của `PhieuMuon`. `ma_doc_gia` trong `PhieuMuon` là khóa ngoại tham chiếu `DocGia.ma_doc_gia`. Giá trị này có thể lặp vì cùng một độc giả được ghi trên nhiều phiếu. Siêu dữ liệu hữu ích gồm định nghĩa trường, thời điểm ghi nhận, quy tắc tạo mã hoặc thời gian cập nhật bảng; những thông tin đó giúp xác định cách diễn giải và phạm vi dữ liệu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khóa chính với khóa ngoại** — khóa chính nhận diện hàng trong bảng của nó; khóa ngoại trỏ đến khóa chính ở bảng khác.
- **Nhầm trường chung với khóa chính** — trường chung giúp kết nối, nhưng chỉ là khóa chính nếu nó duy nhất và không rỗng trong bảng đang xét.
- **Nhầm khóa ngoại phải duy nhất** — khóa ngoại có thể lặp vì nhiều hàng có thể tham chiếu cùng một hàng ở bảng khác.
- **Nhầm dữ liệu với siêu dữ liệu** — dữ liệu là nội dung được phân tích; siêu dữ liệu mô tả nguồn gốc, cách tạo và ý nghĩa của nội dung đó.

## 10. Giải thích bằng lời của bạn

1. Cơ sở dữ liệu giúp nhà phân tích làm những việc gì?
2. Siêu dữ liệu cho biết những điều gì về dữ liệu và vì sao điều đó quan trọng?
3. Hãy giải thích khóa chính và khóa ngoại bằng một ví dụ gồm hai bảng bạn tự nghĩ ra.
4. Vì sao cùng một trường có thể là khóa chính trong bảng này nhưng là khóa ngoại trong bảng khác?

## 11. Câu hỏi ôn tập

### Câu 1

Cơ sở dữ liệu là gì?

A. Một tập hợp dữ liệu được lưu trữ trong hệ thống máy tính  
B. Một báo cáo chỉ chứa kết quả phân tích  
C. Một quy tắc chỉ dùng để đặt tên cột  
D. Một loại biểu đồ thể hiện dữ liệu  

**Đáp án:** A. **Giải thích:** Cơ sở dữ liệu là tập hợp dữ liệu được lưu trong hệ thống máy tính. Báo cáo và biểu đồ có thể sử dụng dữ liệu, còn quy tắc đặt tên không phải định nghĩa cơ sở dữ liệu.

### Câu 2

Thông tin nào là siêu dữ liệu?

A. Số đơn hàng trong một ngày  
B. Tên cột, định nghĩa trường và cách dữ liệu được tạo  
C. Kết luận cuối cùng trong báo cáo  
D. Một hàng dữ liệu được sao chép  

**Đáp án:** B. **Giải thích:** Siêu dữ liệu mô tả dữ liệu, gồm ý nghĩa, nguồn gốc, thời gian và cách tạo. Số đơn hàng là dữ liệu được phân tích; kết luận là kết quả phân tích.

### Câu 3

Đặc điểm nào bắt buộc với khóa chính?

A. Có thể lặp nếu các hàng khác tên  
B. Luôn chứa tên người  
C. Duy nhất và không rỗng  
D. Chỉ dùng để nối với bảng ngoài  

**Đáp án:** C. **Giải thích:** Khóa chính nhận diện duy nhất mỗi hàng nên không được trùng hoặc rỗng. Nó không nhất thiết là tên người và không chỉ có vai trò nối bảng.

### Câu 4

Bảng `DonHang` chứa `ma_khach_hang`, tham chiếu `KhachHang.ma_khach_hang`. Cột nào là khóa ngoại?

A. `KhachHang.ma_khach_hang`  
B. Cả hai cột đều chỉ có thể là khóa chính  
C. `DonHang.ma_don_hang`  
D. `DonHang.ma_khach_hang`  

**Đáp án:** D. **Giải thích:** Trong `DonHang`, mã khách hàng trỏ đến khóa chính ở bảng `KhachHang`, nên là khóa ngoại. Mã khách hàng trong bảng `KhachHang` là khóa chính; mã đơn hàng có thể là khóa chính riêng của `DonHang`.

### Câu 5

Chọn các phát biểu đúng về cơ sở dữ liệu quan hệ (chọn nhiều).

A. Các bảng có thể kết nối qua trường chung  
B. Khóa ngoại luôn duy nhất trong bảng chứa nó  
C. Một bảng có thể có nhiều khóa ngoại  
D. Khóa chính có thể để trống nếu hàng có tên  

**Đáp án:** A, C. **Giải thích:** Bảng liên quan có thể kết nối qua trường chung và một bảng có thể chứa nhiều khóa ngoại. Khóa ngoại có thể lặp; khóa chính không được rỗng.

### Câu 6

Đúng hay sai: Siêu dữ liệu giúp nhà phân tích đánh giá liệu quy trình phân tích có hợp lý hay không.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Siêu dữ liệu cho biết nguồn gốc, thời gian, cách tạo và ý nghĩa dữ liệu, giúp nhà phân tích lùi lại để xem cách làm và diễn giải có phù hợp không.

### Câu 7

Một bảng nhân viên có nhiều hàng cùng mang mã chi nhánh CN01. Điều này có nhất thiết là lỗi trùng khóa không? Giải thích ngắn gọn.

**Đáp án:** Không nhất thiết. Nếu `ma_chi_nhanh` là khóa ngoại trong bảng nhân viên thì nhiều nhân viên có thể cùng tham chiếu chi nhánh CN01; chỉ khóa chính của bảng nhân viên cần duy nhất.

### Câu 8

Nêu hai thông tin mà siêu dữ liệu có thể cung cấp và giải thích một thông tin giúp ích thế nào khi phân tích.

**Đáp án:** Siêu dữ liệu có thể cho biết nguồn gốc dữ liệu, thời gian và cách dữ liệu được tạo, hoặc ý nghĩa và ngữ cảnh của trường. Ví dụ, biết định nghĩa trường giúp tránh diễn giải một mã phân loại thành số lượng.

## 12. Tóm tắt kiến thức

- Cơ sở dữ liệu lưu trữ, tổ chức và giúp tìm đúng thông tin phục vụ phân tích, báo cáo, quyết định và giải quyết vấn đề.
- Siêu dữ liệu mô tả nguồn gốc, thời gian, cách tạo, ý nghĩa và ngữ cảnh của dữ liệu; nó giúp đánh giá quy trình phân tích.
- Cơ sở dữ liệu quan hệ gồm các bảng liên quan, thường kết nối qua trường chung.
- Khóa chính nhận diện duy nhất mỗi hàng, không trùng và không rỗng; mỗi bảng có một khóa chính.
- Khóa ngoại tham chiếu khóa chính của bảng khác, có thể lặp và một bảng có thể có nhiều khóa ngoại.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Chuẩn hóa dữ liệu, SQL và các loại khóa](./02-chuan-hoa-sql-va-cac-loai-khoa.md) để tìm hiểu cách tổ chức bảng tốt hơn, dùng SQL và phân biệt thêm các loại khóa.
