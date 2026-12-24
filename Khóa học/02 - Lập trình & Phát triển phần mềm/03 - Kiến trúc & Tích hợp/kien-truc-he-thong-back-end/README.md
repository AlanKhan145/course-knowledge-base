# Kiến trúc hệ thống back-end

Khóa học về lựa chọn mẫu kiến trúc, tổ chức dịch vụ back-end, giao tiếp, triển khai, độ tin cậy và vận hành ứng dụng. Khóa gồm 7 module, 28 bài (kèm 7 bài ôn tập).

## Mục tiêu

- Phân tích yêu cầu chức năng và phi chức năng để chọn kiến trúc back-end phù hợp
- So sánh monolith, microservices, SOA, serverless và event-driven theo bối cảnh
- Thiết kế giao tiếp, dữ liệu, khả năng chịu lỗi, bảo mật và quan sát cho các dịch vụ back-end
- Xây dựng và triển khai dịch vụ back-end bằng Java với Spring Boot theo nguyên tắc cloud-native

## Kiến thức cần có

- Nắm lập trình hướng đối tượng, HTTP cơ bản, cơ sở dữ liệu quan hệ và Git

## Nội dung

### Module 1: Nền tảng kiến trúc phần mềm

Hiểu pattern, mục tiêu kiến trúc và cách cân nhắc lựa chọn.

- [Khái niệm architectural pattern và vai trò trong hệ thống](./01-nen-tang-kien-truc/01-khai-niem-architectural-pattern-va-vai-tro-trong-he.md)
- [Phân biệt architectural pattern với design pattern và lợi ích](./01-nen-tang-kien-truc/02-phan-biet-architectural-pattern-voi-design-pattern.md)
- [Chọn pattern theo bối cảnh và nhận diện các hiểu lầm](./01-nen-tang-kien-truc/03-chon-pattern-theo-boi-canh-va-nhan-dien-cac-hieu-lam.md)
- [Ôn tập: Nền tảng kiến trúc phần mềm](./01-nen-tang-kien-truc/04-on-tap-nen-tang-kien-truc-phan-mem.md)

### Module 2: Thiết kế ứng dụng nguyên khối

Cấu trúc, ưu nhược điểm và cách phát triển monolith có kiểm soát.

- [Monolith là gì, đặc điểm và ưu điểm](./02-monolith/01-monolith-la-gi-dac-diem-va-uu-diem.md)
- [Nhược điểm, ngưỡng chuyển đổi và cải thiện monolith](./02-monolith/02-nhuoc-diem-nguong-chuyen-doi-va-cai-thien-monolith.md)
- [Modular monolith với Java và Spring Boot](./02-monolith/03-modular-monolith-voi-java-va-spring-boot.md)
- [Ôn tập: Thiết kế ứng dụng nguyên khối](./02-monolith/04-on-tap-thiet-ke-ung-dung-nguyen-khoi.md)

### Module 3: Kiến trúc dịch vụ và tích hợp

Microservices, SOA và lựa chọn mô hình giao tiếp.

- [Khái niệm microservices, cấu trúc và lợi ích](./03-dich-vu-va-tich-hop/01-khai-niem-microservices-cau-truc-va-loi-ich.md)
- [Chi phí, điều kiện áp dụng và phân biệt với monolith](./03-dich-vu-va-tich-hop/02-chi-phi-dieu-kien-ap-dung-va-phan-biet-voi-monolith.md)
- [SOA, thành phần, luồng hoạt động và đối chiếu các kiến trúc](./03-dich-vu-va-tich-hop/03-soa-thanh-phan-luong-hoat-dong-va-doi-chieu-cac.md)
- [Thiết kế API back-end với Spring Boot](./03-dich-vu-va-tich-hop/04-thiet-ke-api-back-end-voi-spring-boot.md)
- [Ôn tập: Kiến trúc dịch vụ và tích hợp](./03-dich-vu-va-tich-hop/05-on-tap-kien-truc-dich-vu-va-tich-hop.md)

### Module 4: Serverless và kiến trúc hướng sự kiện

Tìm hiểu cách xử lý bất đồng bộ và các đánh đổi khi triển khai.

- [Serverless, cơ chế, nền tảng và trường hợp sử dụng](./04-serverless-va-su-kien/01-serverless-co-che-nen-tang-va-truong-hop-su-dung.md)
- [Giao tiếp bất đồng bộ và xử lý sự kiện](./04-serverless-va-su-kien/02-giao-tiep-bat-dong-bo-va-xu-ly-su-kien.md)
- [Ôn tập: Serverless và kiến trúc hướng sự kiện](./04-serverless-va-su-kien/03-on-tap-serverless-va-kien-truc-huong-su-kien.md)

### Module 5: Giao tiếp nội bộ và vận hành dịch vụ

Service mesh, độ tin cậy và quan sát hệ thống phân tán.

- [Service Mesh, thành phần, tính năng, lợi ích và thách thức](./05-van-hanh-va-giao-tiep-noi-bo/01-service-mesh-thanh-phan-tinh-nang-loi-ich-va-thach.md)
- [Ranh giới giữa Service Mesh và API Gateway](./05-van-hanh-va-giao-tiep-noi-bo/02-ranh-gioi-giua-service-mesh-va-api-gateway.md)
- [Khả năng chịu lỗi và quan sát dịch vụ](./05-van-hanh-va-giao-tiep-noi-bo/03-kha-nang-chiu-loi-va-quan-sat-dich-vu.md)
- [Ôn tập: Giao tiếp nội bộ và vận hành dịch vụ](./05-van-hanh-va-giao-tiep-noi-bo/04-on-tap-giao-tiep-noi-bo-va-van-hanh-dich-vu.md)

### Module 6: Nguyên tắc cloud-native

Áp dụng Twelve-Factor và xây dựng quy trình đưa dịch vụ lên môi trường chạy.

- [Mười hai yếu tố của ứng dụng Twelve-Factor](./06-cloud-native-va-trien-khai/01-muoi-hai-yeu-to-cua-ung-dung-twelve-factor.md)
- [Lợi ích, áp dụng và kiểm tra nguyên tắc Twelve-Factor](./06-cloud-native-va-trien-khai/02-loi-ich-ap-dung-va-kiem-tra-nguyen-tac-twelve-factor.md)
- [Đóng gói và triển khai dịch vụ back-end](./06-cloud-native-va-trien-khai/03-dong-goi-va-trien-khai-dich-vu-back-end.md)
- [Ôn tập: Nguyên tắc cloud-native](./06-cloud-native-va-trien-khai/04-on-tap-nguyen-tac-cloud-native.md)

### Module 7: Hoàn thiện thiết kế hệ thống

Bổ sung bảo mật, dữ liệu và phương pháp ra quyết định kiến trúc.

- [Bảo mật trong kiến trúc back-end](./07-thiet-ke-an-toan-va-tong-ket/01-bao-mat-trong-kien-truc-back-end.md)
- [Dữ liệu và nhất quán trong hệ thống phân tán](./07-thiet-ke-an-toan-va-tong-ket/02-du-lieu-va-nhat-quan-trong-he-thong-phan-tan.md)
- [Thiết kế kiến trúc qua yêu cầu và ADR](./07-thiet-ke-an-toan-va-tong-ket/03-thiet-ke-kien-truc-qua-yeu-cau-va-adr.md)
- [Ôn tập: Hoàn thiện thiết kế hệ thống](./07-thiet-ke-an-toan-va-tong-ket/04-on-tap-hoan-thien-thiet-ke-he-thong.md)

## Cách học gợi ý

1. Đọc theo thứ tự bài, mỗi bài 15–40 phút; tự trả lời phần *Thử đoán trước* trước khi đọc tiếp.
2. Làm *Câu hỏi ôn tập* cuối mỗi bài, rồi làm bài *Ôn tập Module* khi hết module.
3. Ghi *Giải thích bằng lời của bạn* vào ghi chú cá nhân trên web để ôn giãn cách.

## Nguồn và lưu ý

- Bài học có nguồn được dẫn bằng số dòng thực tế trong be3.txt; các khoảng không chồng lấn.
- Phần thực hành sử dụng Java và Spring Boot; ví dụ mã phải theo ngôn ngữ này.
- Các chủ đề bổ sung lấp phần còn thiếu về thiết kế và vận hành back-end hoàn chỉnh.
