# Google Data Analytics — Khóa 3: Prepare Data for Exploration

Khóa thứ ba của chứng chỉ Google Data Analytics (Coursera), biên soạn lại bằng tiếng Việt từ bản ghi học tập cá nhân. Khóa gồm 5 module, 33 bài (kèm 5 bài ôn tập), tập trung vào giai đoạn Prepare: hiểu dữ liệu đến từ đâu và có dạng gì, kiểm tra độ tin cậy và đạo đức, làm việc với cơ sở dữ liệu và siêu dữ liệu, tổ chức và bảo vệ dữ liệu trước khi phân tích.

## Mục tiêu

- Giải thích vì sao phải chuẩn bị dữ liệu và các công đoạn: trích xuất, sử dụng, tổ chức, bảo vệ
- Phân biệt dữ liệu bên thứ nhất, thứ hai, thứ ba; định tính và định lượng; có cấu trúc và không có cấu trúc; dữ liệu rộng và dài
- Nhận diện bốn loại thiên kiến dữ liệu và đánh giá nguồn dữ liệu bằng tiêu chí ROCCC
- Áp dụng đạo đức dữ liệu, quyền riêng tư, ẩn danh hóa và nguyên tắc dữ liệu mở
- Hiểu cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại, chuẩn hóa, SQL và ba loại siêu dữ liệu
- Nhập dữ liệu từ CSV, IMPORTRANGE, IMPORTHTML, IMPORTDATA; sắp xếp và lọc dữ liệu
- Tổ chức tệp bằng quy tắc đặt tên, thư mục, lưu trữ; bảo mật bảng tính bằng quyền truy cập, mã hóa, token hóa, kiểm soát phiên bản

## Kiến thức cần có

- Nên đã học Khóa 1 và Khóa 2 hoặc biết sáu bước Ask, Prepare, Process, Analyze, Share, Act
- Biết dùng bảng tính (Google Sheets hoặc Excel) ở mức cơ bản

## Nội dung

### Module 1: Khám phá dữ liệu — thu thập, định dạng và cấu trúc

Chuẩn bị dữ liệu là gì, dữ liệu được tạo ra và thu thập thế nào, nguồn dữ liệu, các loại và định dạng dữ liệu, mô hình dữ liệu, kiểu dữ liệu, dữ liệu dạng bảng, dữ liệu rộng và dài.

- [Chuẩn bị dữ liệu là gì và các công đoạn chuẩn bị](./01-kham-pha-va-thu-thap-du-lieu/01-chuan-bi-du-lieu-la-gi.md)
- [Dữ liệu được tạo ra thế nào và các phương pháp thu thập dữ liệu](./01-kham-pha-va-thu-thap-du-lieu/02-du-lieu-duoc-tao-ra-va-cach-thu-thap.md)
- [Nguồn gốc dữ liệu và cách chọn dữ liệu phù hợp với nhu cầu](./01-kham-pha-va-thu-thap-du-lieu/03-nguon-goc-du-lieu-va-chon-du-lieu-phu-hop.md)
- [Các loại và định dạng dữ liệu: định tính, định lượng, rời rạc, liên tục, có cấu trúc](./01-kham-pha-va-thu-thap-du-lieu/04-cac-loai-du-lieu-va-dinh-dang.md)
- [Mô hình dữ liệu: các cấp độ, kỹ thuật và vai trò của dữ liệu có cấu trúc](./01-kham-pha-va-thu-thap-du-lieu/05-mo-hinh-du-lieu-va-du-lieu-co-cau-truc.md)
- [Kiểu dữ liệu trong bảng tính và toán tử Boolean](./01-kham-pha-va-thu-thap-du-lieu/06-kieu-du-lieu-trong-bang-tinh-va-toan-tu-boolean.md)
- [Dữ liệu dạng bảng, bản ghi, trường và bảng tính](./01-kham-pha-va-thu-thap-du-lieu/07-du-lieu-dang-bang-ban-ghi-truong.md)
- [Dữ liệu rộng, dữ liệu dài và chuyển đổi dữ liệu](./01-kham-pha-va-thu-thap-du-lieu/08-du-lieu-rong-du-lieu-dai-va-chuyen-doi.md)
- [Ôn tập Module 1: thuật ngữ và đề kiểm tra](./01-kham-pha-va-thu-thap-du-lieu/09-on-tap-module-1.md)

### Module 2: Dữ liệu khách quan, đáng tin và có đạo đức

Thiên kiến và độ tin cậy, bốn loại thiên kiến dữ liệu, tiêu chí ROCCC, đạo đức dữ liệu, quyền riêng tư và ẩn danh hóa, dữ liệu mở.

- [Thiên lệch, độ tin cậy, dữ liệu tốt và xấu: nền tảng của dữ liệu khách quan](./02-du-lieu-khach-quan-va-dao-duc/01-thien-lech-do-tin-cay-va-du-lieu-tot-xau.md)
- [Thiên vị trong dữ liệu và thiên lệch lấy mẫu](./02-du-lieu-khach-quan-va-dao-duc/02-thien-vi-trong-du-lieu-va-thien-lech-lay-mau.md)
- [Bốn loại thiên kiến dữ liệu: lấy mẫu, quan sát, diễn giải, xác nhận](./02-du-lieu-khach-quan-va-dao-duc/03-bon-loai-thien-kien-du-lieu.md)
- [Tiêu chí ROCCC: đánh giá nguồn dữ liệu tốt và xấu](./02-du-lieu-khach-quan-va-dao-duc/04-tieu-chi-roccc-danh-gia-nguon-du-lieu.md)
- [Đạo đức dữ liệu: các khía cạnh và trách nhiệm với con người trong dữ liệu](./02-du-lieu-khach-quan-va-dao-duc/05-dao-duc-du-lieu.md)
- [Quyền riêng tư dữ liệu và ẩn danh hóa dữ liệu](./02-du-lieu-khach-quan-va-dao-duc/06-quyen-rieng-tu-du-lieu-va-an-danh-hoa.md)
- [Dữ liệu mở: khái niệm, tiêu chuẩn, lợi ích và thách thức](./02-du-lieu-khach-quan-va-dao-duc/07-du-lieu-mo-khai-niem-tieu-chuan-va-thach-thuc.md)
- [Dữ liệu mở, dữ liệu bên thứ ba, PII và các nguồn dữ liệu mở](./02-du-lieu-khach-quan-va-dao-duc/08-du-lieu-mo-quyen-rieng-tu-va-nguon-du-lieu-mo.md)
- [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./02-du-lieu-khach-quan-va-dao-duc/09-on-tap-module-2.md)

### Module 3: Cơ sở dữ liệu, siêu dữ liệu và nguồn dữ liệu

Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại, chuẩn hóa, SQL, siêu dữ liệu, quản trị dữ liệu, nhập dữ liệu từ nhiều nguồn, sắp xếp và lọc.

- [Cơ sở dữ liệu quan hệ, khóa chính và khóa ngoại](./03-co-so-du-lieu-va-sieu-du-lieu/01-co-so-du-lieu-quan-he-khoa-chinh-va-khoa-ngoai.md)
- [Chuẩn hóa dữ liệu, SQL và các loại khóa](./03-co-so-du-lieu-va-sieu-du-lieu/02-chuan-hoa-sql-va-cac-loai-khoa.md)
- [Siêu dữ liệu và ba loại siêu dữ liệu](./03-co-so-du-lieu-va-sieu-du-lieu/03-sieu-du-lieu-va-ba-loai-sieu-du-lieu.md)
- [Lợi ích của siêu dữ liệu và kho lưu trữ siêu dữ liệu](./03-co-so-du-lieu-va-sieu-du-lieu/04-loi-ich-sieu-du-lieu-va-kho-luu-tru.md)
- [Quản trị dữ liệu, chuyên gia siêu dữ liệu và data lake](./03-co-so-du-lieu-va-sieu-du-lieu/05-quan-tri-du-lieu-chuyen-gia-sieu-du-lieu-va-data-lake.md)
- [Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV](./03-co-so-du-lieu-va-sieu-du-lieu/06-du-lieu-noi-bo-du-lieu-ben-ngoai-va-tep-csv.md)
- [Hàm IMPORTRANGE, IMPORTHTML, IMPORTDATA và các bộ dữ liệu công khai](./03-co-so-du-lieu-va-sieu-du-lieu/07-ham-nhap-du-lieu-va-bo-du-lieu-cong-khai.md)
- [Sắp xếp và lọc dữ liệu](./03-co-so-du-lieu-va-sieu-du-lieu/08-sap-xep-va-loc-du-lieu.md)
- [Ôn tập Module 3: thuật ngữ và đề kiểm tra](./03-co-so-du-lieu-va-sieu-du-lieu/09-on-tap-module-3.md)

### Module 4: Tổ chức và bảo vệ dữ liệu

Quy tắc đặt tên, thư mục, lưu trữ; bảo mật bảng tính, mã hóa, token hóa và kiểm soát phiên bản.

- [Tổ chức dữ liệu gọn gàng: quy tắc đặt tên, thư mục và lưu trữ](./04-to-chuc-va-bao-ve-du-lieu/01-to-chuc-du-lieu-quy-tac-dat-ten-thu-muc-luu-tru.md)
- [Bảo mật bảng tính: khóa ô, quyền truy cập, mật khẩu và ẩn tab](./04-to-chuc-va-bao-ve-du-lieu/02-bao-mat-bang-tinh-khoa-quyen-truy-cap-va-an-tab.md)
- [Mã hóa, token hóa và kiểm soát phiên bản](./04-to-chuc-va-bao-ve-du-lieu/03-ma-hoa-token-hoa-va-kiem-soat-phien-ban.md)
- [Ôn tập Module 4: thuật ngữ và đề kiểm tra](./04-to-chuc-va-bao-ve-du-lieu/04-on-tap-module-4.md)

### Module 5: Tham gia cộng đồng dữ liệu

Tinh thần đồng đội, kết nối trực tuyến và xây dựng hiện diện chuyên nghiệp; ôn tập tổng kết toàn khóa.

- [Kết nối cộng đồng dữ liệu và xây dựng hiện diện trực tuyến](./05-tham-gia-cong-dong-du-lieu/01-ket-noi-cong-dong-va-hien-dien-truc-tuyen.md)
- [Ôn tập Module 5 và tổng kết toàn khóa](./05-tham-gia-cong-dong-du-lieu/02-on-tap-module-5-va-tong-ket-khoa.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nội dung dựa trên bản ghi số của học viên về khóa Prepare Data for Exploration của Google Data Analytics Certificate trên Coursera.
- Khóa này là khóa 3 trong 8 khóa của chứng chỉ; học sau Khóa 2 (Ask Questions to Make Data-Driven Decisions).
- Nhiều câu hỏi ôn tập do người biên soạn bổ sung hoặc viết lại để mỗi bài có đủ bộ đề tự kiểm tra.
