# Hệ tác tử nghiên cứu khoa học với URSA

Khảo sát kiến trúc tác tử chuyên biệt, quy trình có phản hồi, tích hợp công cụ khoa học và đánh giá qua ví dụ tối ưu hóa. Khóa gồm 3 module, 18 bài (kèm 3 bài ôn tập).

## Mục tiêu

- Phân biệt tác tử LLM với chatbot và mô tả vai trò của các thành phần trong hệ đa tác tử
- Giải thích cách URSA phân rã, lập kế hoạch, thực thi, nghiên cứu và tổng hợp nhiệm vụ
- Phân tích vòng phản hồi, phối hợp công cụ và giới hạn an toàn trong quy trình URSA
- Đề xuất cách đánh giá một quy trình tác tử khoa học qua chất lượng, độ tin cậy và chi phí

## Kiến thức cần có

- Python cơ bản, hiểu khái niệm LLM và dữ liệu dạng bảng

## Nội dung

### Module 1: Nền tảng hệ đa tác tử

Khái niệm, kiến trúc phối hợp và nguyên tắc thiết kế hệ tác tử.

- [Từ LLM đến tác tử](./01-nen-tang-he-da-tac-tu/01-tu-llm-den-tac-tu.md)
- [Mô hình hóa phối hợp nhiều tác tử](./01-nen-tang-he-da-tac-tu/02-mo-hinh-hoa-phoi-hop-nhieu-tac-tu.md)
- [Đánh giá hệ đa tác tử](./01-nen-tang-he-da-tac-tu/03-danh-gia-he-da-tac-tu.md)
- [Ôn tập: Nền tảng hệ đa tác tử](./01-nen-tang-he-da-tac-tu/04-on-tap-nen-tang-he-da-tac-tu.md)

### Module 2: Kiến trúc và các tác tử URSA

Vai trò lập kế hoạch, thực thi, nghiên cứu, giả thuyết và tìm kiếm bài báo.

- [Bối cảnh khoa học, động lực và các hướng nghiên cứu liên quan](./02-kien-truc-ursa/01-boi-canh-khoa-hoc-dong-luc-va-cac-huong-nghien-cuu.md)
- [Kiến trúc URSA và tác tử lập kế hoạch có phản biện, chuẩn hóa đầu ra](./02-kien-truc-ursa/02-kien-truc-ursa-va-tac-tu-lap-ke-hoach-co-phan-bien.md)
- [Tác tử thực thi công cụ, workspace, kiểm tra lệnh và tổng kết kết quả](./02-kien-truc-ursa/03-tac-tu-thuc-thi-cong-cu-workspace-kiem-tra-lenh-va.md)
- [Tác tử nghiên cứu web với thu thập, rà soát và tổng hợp](./02-kien-truc-ursa/04-tac-tu-nghien-cuu-web-voi-thu-thap-ra-soat-va-tong.md)
- [Tác tử hình thành giả thuyết qua phản biện và đối trọng](./02-kien-truc-ursa/05-tac-tu-hinh-thanh-gia-thuyet-qua-phan-bien-va-doi.md)
- [Tác tử arXiv tìm kiếm, đọc nội dung và tổng hợp tài liệu khoa học](./02-kien-truc-ursa/06-tac-tu-arxiv-tim-kiem-doc-noi-dung-va-tong-hop-tai.md)
- [Thực hành thiết kế workflow nghiên cứu](./02-kien-truc-ursa/07-thuc-hanh-thiet-ke-workflow-nghien-cuu.md)
- [Ôn tập: Kiến trúc và các tác tử URSA](./02-kien-truc-ursa/08-on-tap-kien-truc-va-cac-tac-tu-ursa.md)

### Module 3: Minh họa, đánh giá và giới hạn

Đọc các trường hợp tối ưu hóa để rút ra cách đánh giá hệ tác tử.

- [Thực nghiệm tối ưu hàm và xây dựng mô hình thay thế](./03-thuc-nghiem-va-danh-gia/01-thuc-nghiem-toi-uu-ham-va-xay-dung-mo-hinh-thay-the.md)
- [Tối ưu thiết kế có mô phỏng vật lý và phối hợp tác tử](./03-thuc-nghiem-va-danh-gia/02-toi-uu-thiet-ke-co-mo-phong-vat-ly-va-phoi-hop-tac.md)
- [Thảo luận, giới hạn, tác động và kết luận của URSA](./03-thuc-nghiem-va-danh-gia/03-thao-luan-gioi-han-tac-dong-va-ket-luan-cua-ursa.md)
- [An toàn và quản trị khi triển khai](./03-thuc-nghiem-va-danh-gia/04-an-toan-va-quan-tri-khi-trien-khai.md)
- [Thiết kế đánh giá có thể tái lập](./03-thuc-nghiem-va-danh-gia/05-thiet-ke-danh-gia-co-the-tai-lap.md)
- [Ôn tập: Minh họa, đánh giá và giới hạn](./03-thuc-nghiem-va-danh-gia/06-on-tap-minh-hoa-danh-gia-va-gioi-han.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Tài liệu nguồn là bài báo khoa học mô tả hệ URSA và các minh họa ứng dụng.
- Nội dung bài học cần được giảng lại bằng lời và ví dụ riêng, không dịch nguyên văn hay chép ví dụ, bài tập của bài báo.
- Bổ sung nền tảng hệ đa tác tử vì nguồn chủ yếu mô tả một hệ thống cụ thể.
