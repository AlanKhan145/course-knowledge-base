# Google Data Analytics — Khóa 5: Analyze Data to Answer Questions

Khóa thứ năm của chứng chỉ Google Data Analytics (Coursera), biên soạn lại bằng tiếng Việt từ bản ghi học tập cá nhân. Khóa gồm 5 module, 39 bài (kèm 5 bài ôn tập), tập trung vào giai đoạn Analyze: tổ chức, định dạng, kết hợp, tổng hợp và tính toán dữ liệu bằng bảng tính và SQL để trả lời câu hỏi của dự án.

## Mục tiêu

- Mô tả bốn giai đoạn của phân tích dữ liệu và tổ chức dữ liệu bằng bảng, trường và kiểu dữ liệu
- Sắp xếp và lọc dữ liệu trong bảng tính (Sort sheet, Sort range, hàm SORT) và trong SQL (ORDER BY, WHERE, AND)
- Định dạng, chuyển đổi kiểu dữ liệu và đơn vị đo (CONVERT, CAST, SAFE_CAST), kết hợp dữ liệu (IMPORTRANGE, CONCATENATE, CONCAT)
- Tổng hợp dữ liệu bằng VLOOKUP, các loại JOIN, bí danh, truy vấn con, HAVING và CASE
- Tính toán bằng công thức bảng tính (COUNTIF, SUMIF, SUMPRODUCT), bảng tổng hợp và SQL (toán tử số học, SUM, AVG, GROUP BY)
- Xác thực dữ liệu bằng các loại kiểm tra chuẩn và dùng bảng tạm thời (WITH, SELECT INTO, CREATE TABLE) cùng Connected Sheets
- Tìm hỗ trợ hiệu quả khi gặp bế tắc và chọn đúng công cụ: bảng tính, SQL hay R

## Kiến thức cần có

- Nên đã học Khóa 1 đến Khóa 4 hoặc biết sáu bước Ask, Prepare, Process, Analyze, Share, Act
- Biết dùng bảng tính (Google Sheets hoặc Excel) ở mức cơ bản và đã làm quen câu lệnh SQL SELECT, FROM, WHERE

## Nội dung

### Module 1: Tổ chức, sắp xếp và lọc dữ liệu

Phân tích dữ liệu và bốn giai đoạn, bảng, trường và kiểu dữ liệu, sắp xếp và lọc trong bảng tính và SQL, bảng chéo.

- [Phân tích dữ liệu là gì và bốn giai đoạn của quá trình phân tích](./01-to-chuc-sap-xep-va-loc-du-lieu/01-phan-tich-du-lieu-la-gi-va-bon-giai-doan.md)
- [Tổ chức dữ liệu: bảng, trường, kiểu dữ liệu và cấu trúc cơ sở dữ liệu](./01-to-chuc-sap-xep-va-loc-du-lieu/02-to-chuc-du-lieu-bang-truong-va-kieu-du-lieu.md)
- [Sắp xếp, lọc và bảng chéo: khái niệm và lợi ích](./01-to-chuc-sap-xep-va-loc-du-lieu/03-sap-xep-loc-va-bang-cheo-khai-niem.md)
- [Sắp xếp trong bảng tính: Sort sheet và Sort range](./01-to-chuc-sap-xep-va-loc-du-lieu/04-sap-xep-trong-bang-tinh-sort-sheet-va-sort-range.md)
- [Hàm SORT và sắp xếp theo nhiều điều kiện](./01-to-chuc-sap-xep-va-loc-du-lieu/05-ham-sort-va-sap-xep-nhieu-dieu-kien.md)
- [Sắp xếp và lọc bằng SQL: ORDER BY, DESC, WHERE và AND](./01-to-chuc-sap-xep-va-loc-du-lieu/06-sap-xep-va-loc-bang-sql-order-by.md)
- [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./01-to-chuc-sap-xep-va-loc-du-lieu/07-on-tap-module-1.md)

### Module 2: Định dạng, kết hợp dữ liệu và tìm hỗ trợ

Định dạng kiểu dữ liệu, chuyển đổi đơn vị, xác thực dữ liệu, CAST, nhập và kết hợp dữ liệu, tìm hỗ trợ và chọn đúng công cụ.

- [Định dạng đúng dữ liệu: kiểu dữ liệu, CONVERT và khóa giá trị](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/01-dinh-dang-dung-kieu-du-lieu-va-ham-convert.md)
- [Chuyển đổi chuỗi thành ngày, số, phần trăm và kết hợp cột trong bảng tính](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/02-chuyen-doi-chuoi-ngay-so-phan-tram-va-ket-hop-cot.md)
- [Xác thực dữ liệu và định dạng có điều kiện trong bảng tính](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/03-xac-thuc-du-lieu-va-dinh-dang-co-dieu-kien.md)
- [Chuyển đổi dữ liệu bằng SQL: CAST và SAFE_CAST](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/04-chuyen-doi-du-lieu-bang-sql-cast-va-safe-cast.md)
- [Nhập dữ liệu từ nơi khác: IMPORTRANGE và INSERT INTO với SELECT](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/05-nhap-du-lieu-importrange-va-insert-into.md)
- [Kết hợp và tách văn bản: CONCATENATE, CONCAT, CONCAT_WS, LEN, FIND, LEFT và RIGHT](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/06-ket-hop-va-tach-van-ban-concat-len-find-left-right.md)
- [Tìm hỗ trợ khi bế tắc: đồng nghiệp, cố vấn và tìm kiếm trực tuyến](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/07-tim-ho-tro-dong-nghiep-co-van-va-tim-kiem-truc-tuyen.md)
- [Giai đoạn phân tích: kỹ năng của nhà phân tích và công cụ hỗ trợ](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/08-giai-doan-phan-tich-ky-nang-va-cong-cu.md)
- [Tìm kiếm trực tuyến hiệu quả và chọn đúng công cụ: bảng tính, SQL hay R](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/09-tim-kiem-hieu-qua-va-chon-cong-cu-bang-tinh-sql-r.md)
- [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./02-dinh-dang-ket-hop-du-lieu-va-tim-ho-tro/10-on-tap-module-2.md)

### Module 3: Tổng hợp dữ liệu bằng VLOOKUP, JOIN và truy vấn con

Tổng hợp dữ liệu, VLOOKUP, các loại JOIN, bí danh, truy vấn con, HAVING và CASE.

- [Tổng hợp dữ liệu là gì: mục đích, quy trình và ứng dụng](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/01-tong-hop-du-lieu-la-gi.md)
- [VLOOKUP: cú pháp, cách dùng và chuẩn bị dữ liệu trước khi tra cứu](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/02-vlookup-cu-phap-va-chuan-bi-du-lieu.md)
- [Khắc phục sự cố và hạn chế của VLOOKUP](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/03-khac-phuc-su-co-va-han-che-cua-vlookup.md)
- [JOIN trong SQL: khóa chính, khóa ngoại và bốn loại JOIN](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/04-join-trong-sql-khoa-chinh-khoa-ngoai-va-cac-loai-join.md)
- [Viết truy vấn JOIN: các bước, đặt bí danh và cú pháp tổng quát](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/05-viet-truy-van-join-bi-danh-va-cu-phap-tong-quat.md)
- [Truy vấn con (subquery): đặt trong SELECT, FROM và WHERE](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/06-truy-van-con-trong-select-from-va-where.md)
- [HAVING, CASE và bài toán phân tích kho hàng](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/07-having-case-va-bai-toan-phan-tich-kho-hang.md)
- [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./03-tong-hop-du-lieu-vlookup-join-va-truy-van-con/08-on-tap-module-3.md)

### Module 4: Tính toán trong bảng tính và bảng tổng hợp

Công thức bảng tính, COUNTIF, SUMIF, COUNTIFS, SUMIFS, SUMPRODUCT, bảng tổng hợp và phân tích doanh thu phim.

- [Công thức bảng tính: Fill Handle, tăng trưởng, AVERAGE, MIN, MAX và IF](./04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/01-cong-thuc-fill-handle-tang-truong-average-min-max-va-if.md)
- [Hàm có điều kiện: COUNTIF, SUMIF, COUNTIFS và SUMIFS](./04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/02-ham-co-dieu-kien-countif-sumif-countifs-sumifs.md)
- [SUMPRODUCT: nhân mảng, cộng tổng và tính lợi nhuận](./04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/03-sumproduct-va-tinh-loi-nhuan.md)
- [Bảng tổng hợp (Pivot Table): khái niệm, bốn thành phần và lợi ích](./04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/04-bang-tong-hop-pivot-khai-niem-va-thanh-phan.md)
- [Thực hành bảng tổng hợp: doanh thu phim theo năm và kiểm tra giả thuyết](./04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/05-thuc-hanh-pivot-doanh-thu-phim-theo-nam.md)
- [Ôn tập Module 4: công thức bảng tính, bảng tổng hợp và thuật ngữ](./04-tinh-toan-trong-bang-tinh-va-bang-tong-hop/06-on-tap-module-4.md)

### Module 5: Tính toán bằng SQL, xác thực dữ liệu và bảng tạm thời

Toán tử số học và hàm tổng hợp trong SQL, GROUP BY, ORDER BY, xác thực dữ liệu, bảng tạm thời và Connected Sheets.

- [Tính toán trong SQL: toán tử số học, bí danh, modulo và hàm tổng hợp](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/01-toan-tu-so-hoc-va-ham-tong-hop-trong-sql.md)
- [Ví dụ túi bơ, tránh chia cho 0, đặt tên cột, GROUP BY và ORDER BY](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/02-vi-du-tui-bo-chia-cho-khong-dat-ten-cot-group-by-order-by.md)
- [Quy trình xác thực dữ liệu: mục tiêu, lợi ích và ví dụ kiểm tra](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/03-quy-trinh-xac-thuc-du-lieu.md)
- [Sáu kiểm tra xác thực: kiểu dữ liệu, phạm vi, ràng buộc, nhất quán, cấu trúc và mã](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/04-sau-kieu-kiem-tra-xac-thuc-du-lieu.md)
- [Bảng tạm thời (temporary table) trong SQL: khái niệm, công dụng và ví dụ](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/05-bang-tam-thoi-la-gi.md)
- [Các cách tạo bảng tạm: WITH, SELECT INTO, CREATE TABLE và CREATE TEMPORARY TABLE](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/06-ba-cach-tao-bang-tam-with-select-into-create-table.md)
- [Connected Sheets: phân tích dữ liệu BigQuery ngay trong bảng tính](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/07-connected-sheets-bigquery-trong-google-sheets.md)
- [Ôn tập Module 5 và tổng kết khóa](./05-tinh-toan-sql-xac-thuc-du-lieu-va-bang-tam/08-on-tap-module-5-va-tong-ket-khoa.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi số của học viên về khóa Analyze Data to Answer Questions của Google Data Analytics Certificate trên Coursera.
- Khóa này là khóa 5 trong 8 khóa của chứng chỉ; học sau Khóa 4 (Process Data from Dirty to Clean).
- Nhiều câu hỏi ôn tập do người biên soạn bổ sung hoặc viết lại để mỗi bài có đủ bộ đề tự kiểm tra.
- Các ví dụ SQL dùng dạng tên bảng của BigQuery (dataset.table); một số cú pháp (YEAR, toán tử %, SELECT INTO) khác nhau giữa các hệ cơ sở dữ liệu.
