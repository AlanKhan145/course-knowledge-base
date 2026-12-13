# Google Data Analytics — Khóa 4: Process Data from Dirty to Clean

Khóa thứ tư của chứng chỉ Google Data Analytics (Coursera), biên soạn lại bằng tiếng Việt từ bản ghi học tập cá nhân. Khóa gồm 4 module, 30 bài (kèm 4 bài ôn tập), tập trung vào giai đoạn Process: bảo đảm tính toàn vẹn của dữ liệu, làm sạch dữ liệu bằng bảng tính và SQL, xác minh kết quả và lập tài liệu cho quá trình làm sạch.

## Mục tiêu

- Giải thích tính toàn vẹn dữ liệu và các rủi ro khi sao chép, chuyển và thao tác dữ liệu
- Xử lý tình huống dữ liệu không đủ và hiểu quần thể, mẫu, lấy mẫu ngẫu nhiên, mức tin cậy, biên độ sai số, năng lực thống kê
- Nhận diện dữ liệu bẩn và làm sạch trong bảng tính: trùng lặp, khoảng trắng, định dạng, hàm LEN, TRIM, LEFT, RIGHT, MID, CONCATENATE, COUNTIF
- Dùng bảng tổng hợp, VLOOKUP, biểu đồ và lập bản đồ dữ liệu để kiểm tra và hợp nhất dữ liệu
- Viết truy vấn SQL cơ bản (SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE) và làm sạch bằng DISTINCT, LENGTH, TRIM, SUBSTRING, CAST, CONCAT, COALESCE, CASE
- Xác minh kết quả làm sạch bằng cách đối chiếu dữ liệu gốc và nhìn tổng thể dự án
- Lập tài liệu quá trình làm sạch bằng nhật ký thay đổi, lịch sử phiên bản và hệ thống kiểm soát phiên bản

## Kiến thức cần có

- Nên đã học Khóa 1 đến Khóa 3 hoặc biết sáu bước Ask, Prepare, Process, Analyze, Share, Act
- Biết dùng bảng tính (Google Sheets hoặc Excel) ở mức cơ bản và hiểu khái niệm bảng, hàng, cột

## Nội dung

### Module 1: Tính toàn vẹn của dữ liệu, lấy mẫu và kiểm định

Tính toàn vẹn dữ liệu, dữ liệu không đủ, quần thể và mẫu, mức tin cậy, biên độ sai số, năng lực thống kê, kiểm định giả thuyết và kích thước mẫu.

- [Làm sạch dữ liệu và tính toàn vẹn của dữ liệu](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/01-lam-sach-du-lieu-va-tinh-toan-ven.md)
- [Sao chép, chuyển và thao tác dữ liệu: các mối đe dọa với tính toàn vẹn](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/02-sao-chep-chuyen-thao-tac-va-kiem-tra-toan-ven.md)
- [Dữ liệu không đủ: nhận biết và cách xử lý](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/03-du-lieu-khong-du-va-cach-xu-ly.md)
- [Quần thể, mẫu và lấy mẫu ngẫu nhiên](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/04-quan-the-mau-va-lay-mau-ngau-nhien.md)
- [Biên độ sai số, mức tin cậy, khoảng tin cậy và ý nghĩa thống kê](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/05-sai-so-muc-tin-cay-va-y-nghia-thong-ke.md)
- [Năng lực thống kê và kiểm định giả thuyết](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/06-nang-luc-thong-ke-va-kiem-dinh-gia-thuyet.md)
- [Dữ liệu mở để thử nghiệm và các định dạng CSV, JSON, SQLite, BigQuery](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/07-du-lieu-mo-de-thu-nghiem-va-cac-dinh-dang.md)
- [Kích thước mẫu, tỷ lệ phản hồi và công thức biên độ sai số](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/08-kich-thuoc-mau-va-cong-thuc-bien-do-sai-so.md)
- [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./01-toan-ven-du-lieu-lay-mau-va-kiem-dinh/09-on-tap-module-1.md)

### Module 2: Làm sạch dữ liệu trong bảng tính

Dữ liệu bẩn và sạch, các lỗi thường gặp, bước làm sạch đầu tiên, hàm văn bản, bảng tổng hợp, VLOOKUP và lập bản đồ dữ liệu.

- [Vì sao phải làm sạch dữ liệu: dữ liệu bẩn, dữ liệu sạch và ai làm sạch](./02-lam-sach-du-lieu-trong-bang-tinh/01-vi-sao-phai-lam-sach-du-lieu.md)
- [Các lỗi dữ liệu bẩn thường gặp và kiểm tra tính hợp lệ](./02-lam-sach-du-lieu-trong-bang-tinh/02-cac-loi-du-lieu-ban-thuong-gap.md)
- [Những bước đầu tiên để có dữ liệu sạch](./02-lam-sach-du-lieu-trong-bang-tinh/03-buoc-dau-tien-de-co-du-lieu-sach.md)
- [Định dạng có điều kiện, xóa trùng lặp, COUNTIF và LEN](./02-lam-sach-du-lieu-trong-bang-tinh/04-dinh-dang-co-dieu-kien-xoa-trung-lap-va-ham-dem.md)
- [Làm việc với chuỗi văn bản: Split, LEFT, RIGHT, MID, CONCATENATE và TRIM](./02-lam-sach-du-lieu-trong-bang-tinh/05-ham-van-ban-split-left-right-mid-concatenate-trim.md)
- [Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu](./02-lam-sach-du-lieu-trong-bang-tinh/06-sap-xep-loc-bang-tong-hop-vlookup-va-bieu-do.md)
- [Lập bản đồ dữ liệu: khớp trường giữa các hệ thống](./02-lam-sach-du-lieu-trong-bang-tinh/07-lap-ban-do-du-lieu.md)
- [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./02-lam-sach-du-lieu-trong-bang-tinh/08-on-tap-module-2.md)

### Module 3: Làm sạch dữ liệu bằng SQL

SQL và lịch sử của nó, so sánh với bảng tính, truy vấn cơ bản, DISTINCT, LENGTH, TRIM, SUBSTRING, CAST, CONCAT và COALESCE.

- [SQL là gì, vì sao phân tích viên cần SQL và lịch sử phát triển](./03-lam-sach-du-lieu-bang-sql/01-sql-la-gi-va-lich-su-phat-trien.md)
- [SQL so với bảng tính và các phương ngữ SQL](./03-lam-sach-du-lieu-bang-sql/02-sql-so-voi-bang-tinh-va-cac-phuong-ngu-sql.md)
- [Truy vấn SQL cơ bản: SELECT, INSERT, UPDATE, CREATE TABLE, DROP TABLE](./03-lam-sach-du-lieu-bang-sql/03-truy-van-sql-co-ban.md)
- [Làm sạch bằng SQL: DISTINCT, LENGTH, TRIM và SUBSTRING](./03-lam-sach-du-lieu-bang-sql/04-distinct-length-trim-va-substring.md)
- [Biến đổi dữ liệu bằng SQL: CAST, CONCAT và COALESCE](./03-lam-sach-du-lieu-bang-sql/05-cast-concat-va-coalesce.md)
- [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./03-lam-sach-du-lieu-bang-sql/06-on-tap-module-3.md)

### Module 4: Xác minh và báo cáo kết quả làm sạch

Xác minh dữ liệu đã làm sạch, bảng tổng hợp và CASE cho lỗi lặp lại, danh sách kiểm tra, báo cáo, nhật ký thay đổi và kiểm soát phiên bản.

- [Xác minh dữ liệu là gì và vì sao cần xác minh](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/01-xac-minh-du-lieu-la-gi.md)
- [Quy trình xác minh: đối chiếu dữ liệu gốc, nhìn tổng thể dự án và nhận diện bất thường](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/02-quy-trinh-xac-minh-doi-chieu-va-nhin-tong-the.md)
- [Xử lý lỗi lặp lại: bảng tổng hợp, CASE và danh sách kiểm tra làm sạch](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/03-loi-lap-lai-bang-tong-hop-case-va-danh-sach-kiem-tra.md)
- [Báo cáo và lập tài liệu quy trình làm sạch dữ liệu](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/04-bao-cao-va-lap-tai-lieu-quy-trinh-lam-sach.md)
- [Nhật ký thay đổi và hệ thống kiểm soát phiên bản](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/05-nhat-ky-thay-doi-va-kiem-soat-phien-ban.md)
- [Trình bày bằng chứng làm sạch và vòng phản hồi để cải thiện dữ liệu](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/06-trinh-bay-bang-chung-va-vong-phan-hoi-cua-du-lieu-sach.md)
- [Ôn tập Module 4 và tổng kết khóa](./04-xac-minh-va-bao-cao-ket-qua-lam-sach/07-on-tap-module-4.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi số của học viên về khóa Process Data from Dirty to Clean của Google Data Analytics Certificate trên Coursera.
- Khóa này là khóa 4 trong 8 khóa của chứng chỉ; học sau Khóa 3 (Prepare Data for Exploration).
- Nhiều câu hỏi ôn tập do người biên soạn bổ sung hoặc viết lại để mỗi bài có đủ bộ đề tự kiểm tra.
- Các ví dụ SQL dùng dạng tên bảng của BigQuery (dataset.table); cú pháp có thể khác đôi chút ở hệ cơ sở dữ liệu khác.
