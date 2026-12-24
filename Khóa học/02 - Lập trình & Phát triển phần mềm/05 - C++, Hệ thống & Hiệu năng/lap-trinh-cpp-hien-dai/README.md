# Lập trình C++ hiện đại từ nền tảng đến thực hành

Khóa học đưa người học từ khái niệm lập trình, chương trình C đầu tiên và thao tác terminal đến cú pháp C++, quản lý tài nguyên an toàn, STL, template và quy trình build dự án. Khóa gồm 5 module, 28 bài (kèm 5 bài ôn tập).

## Mục tiêu

- Giải thích quy trình viết, biên dịch, liên kết và chạy chương trình C++
- Viết chương trình C++ dùng biến, kiểu dữ liệu, điều khiển luồng, hàm và lớp
- Quản lý bộ nhớ và tài nguyên an toàn bằng RAII, con trỏ thông minh và thư viện chuẩn
- Dùng STL, template và công cụ build để tổ chức một chương trình nhiều tệp

## Kiến thức cần có

- Không cần kinh nghiệm lập trình; biết thao tác tệp và terminal là hữu ích

## Nội dung

### Module 1: Nền tảng và bối cảnh

Khái niệm lập trình, lý do học C/C++ và lịch sử C làm nền cho C++.

- [Lập trình, thuật toán và cách máy tính thực thi chương trình](./01-nen-tang-va-boi-canh/01-lap-trinh-thuat-toan-va-cach-may-tinh-thuc-thi.md)
- [Cấp thấp, hiệu năng và lý do chọn họ ngôn ngữ C](./01-nen-tang-va-boi-canh/02-cap-thap-hieu-nang-va-ly-do-chon-ho-ngon-ngu-c.md)
- [Dennis Ritchie, Unix và ảnh hưởng lịch sử của C](./01-nen-tang-va-boi-canh/03-dennis-ritchie-unix-va-anh-huong-lich-su-cua-c.md)
- [Ôn tập: Nền tảng và bối cảnh](./01-nen-tang-va-boi-canh/04-on-tap-nen-tang-va-boi-canh.md)

### Module 2: Công cụ và chương trình đầu tiên

Editor, compiler, terminal, cấu trúc chương trình và quy trình build/run.

- [Chuẩn bị editor và trình biên dịch cho dự án C++](./02-cong-cu-va-chuong-trinh-dau-tien/01-chuan-bi-editor-va-trinh-bien-dich-cho-du-an-c.md)
- [Compiler, IDE và thao tác terminal cơ bản](./02-cong-cu-va-chuong-trinh-dau-tien/02-compiler-ide-va-thao-tac-terminal-co-ban.md)
- [Tệp nguồn, tệp thực thi và lệnh biên dịch từ terminal](./02-cong-cu-va-chuong-trinh-dau-tien/03-tep-nguon-tep-thuc-thi-va-lenh-bien-dich-tu-terminal.md)
- [IDE và đặc điểm của ngôn ngữ biên dịch hiệu năng cao](./02-cong-cu-va-chuong-trinh-dau-tien/04-ide-va-dac-diem-cua-ngon-ngu-bien-dich-hieu-nang-cao.md)
- [Cấu trúc chương trình đầu tiên và quy tắc cú pháp](./02-cong-cu-va-chuong-trinh-dau-tien/05-cau-truc-chuong-trinh-dau-tien-va-quy-tac-cu-phap.md)
- [Ôn tập: Công cụ và chương trình đầu tiên](./02-cong-cu-va-chuong-trinh-dau-tien/06-on-tap-cong-cu-va-chuong-trinh-dau-tien.md)

### Module 3: Dữ liệu và biểu thức

Từ ví dụ tính toán trong nguồn đến kiểu, nhập xuất và biểu thức C++.

- [Đọc chương trình tính diện tích và chuyển ví dụ sang C++](./03-cau-truc-du-lieu-va-bieu-thuc/01-doc-chuong-trinh-tinh-dien-tich-va-chuyen-vi-du.md)
- [Phân tích phép tính quãng đường và độ chính xác số](./03-cau-truc-du-lieu-va-bieu-thuc/02-phan-tich-phep-tinh-quang-duong-va-do-chinh-xac-so.md)
- [Kiểu dữ liệu, biến và hằng trong C++](./03-cau-truc-du-lieu-va-bieu-thuc/03-kieu-du-lieu-bien-va-hang-trong-c.md)
- [Nhập xuất và định dạng với iostream](./03-cau-truc-du-lieu-va-bieu-thuc/04-nhap-xuat-va-dinh-dang-voi-iostream.md)
- [Toán tử, biểu thức và ép kiểu](./03-cau-truc-du-lieu-va-bieu-thuc/05-toan-tu-bieu-thuc-va-ep-kieu.md)
- [Ôn tập: Dữ liệu và biểu thức](./03-cau-truc-du-lieu-va-bieu-thuc/06-on-tap-du-lieu-va-bieu-thuc.md)

### Module 4: Điều khiển, hàm và lớp

Tổ chức logic chương trình, con trỏ cơ bản và mô hình hóa kiểu dữ liệu.

- [Rẽ nhánh, vòng lặp và xử lý tình huống](./04-dieu-khien-ham-va-mo-hinh-lop/01-re-nhanh-vong-lap-va-xu-ly-tinh-huong.md)
- [Hàm, tham số và thiết kế giao diện](./04-dieu-khien-ham-va-mo-hinh-lop/02-ham-tham-so-va-thiet-ke-giao-dien.md)
- [Mảng, std::array và std::vector](./04-dieu-khien-ham-va-mo-hinh-lop/03-mang-std-array-va-std-vector.md)
- [Con trỏ, tham chiếu và quyền sở hữu](./04-dieu-khien-ham-va-mo-hinh-lop/04-con-tro-tham-chieu-va-quyen-so-huu.md)
- [Lớp, đối tượng và đóng gói](./04-dieu-khien-ham-va-mo-hinh-lop/05-lop-doi-tuong-va-dong-goi.md)
- [Ôn tập: Điều khiển, hàm và lớp](./04-dieu-khien-ham-va-mo-hinh-lop/06-on-tap-dieu-khien-ham-va-lop.md)

### Module 5: Tài nguyên, STL và build

Thực hành C++ hiện đại với RAII, template, thư viện chuẩn và dự án nhiều tệp.

- [RAII và quản lý tài nguyên tự động](./05-quan-ly-tai-nguyen-stl-va-build/01-raii-va-quan-ly-tai-nguyen-tu-dong.md)
- [STL: container, iterator và thuật toán](./05-quan-ly-tai-nguyen-stl-va-build/02-stl-container-iterator-va-thuat-toan.md)
- [Template và generic programming](./05-quan-ly-tai-nguyen-stl-va-build/03-template-va-generic-programming.md)
- [Tổ chức dự án, header và build hiện đại](./05-quan-ly-tai-nguyen-stl-va-build/04-to-chuc-du-an-header-va-build-hien-dai.md)
- [Kiểm thử, gỡ lỗi và hoàn thiện ứng dụng C++](./05-quan-ly-tai-nguyen-stl-va-build/05-kiem-thu-go-loi-va-hoan-thien-ung-dung-c.md)
- [Ôn tập: Tài nguyên, STL và build](./05-quan-ly-tai-nguyen-stl-va-build/06-on-tap-tai-nguyen-stl-va-build.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Nguồn ban đầu nói về ngôn ngữ C; các ví dụ và phần bổ sung trong khóa cần được chuyển sang C++ hiện đại.
- Các bài bổ sung bao phủ con trỏ, RAII, STL, lớp, template và build để tạo lộ trình C++ hoàn chỉnh.
