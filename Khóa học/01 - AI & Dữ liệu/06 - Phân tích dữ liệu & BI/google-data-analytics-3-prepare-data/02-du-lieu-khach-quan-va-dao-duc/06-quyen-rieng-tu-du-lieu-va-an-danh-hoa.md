---
id: "gda-prepare--15"
title: "Quyền riêng tư dữ liệu và ẩn danh hóa dữ liệu"
description: "Giải thích quyền riêng tư dữ liệu, nhận diện thông tin nhạy cảm và chọn cách giảm khả năng nhận diện trong dữ liệu."
order: 6
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "quyen-rieng-tu", "an-danh-hoa"]
objectives:
  - "Giải thích quyền riêng tư dữ liệu và các yếu tố truy cập, sử dụng, thu thập."
  - "Liệt kê quyền của cá nhân và trách nhiệm của tổ chức trong bảo vệ dữ liệu."
  - "Nhận diện các loại dữ liệu thường cần ẩn danh hóa."
  - "Phân biệt xóa bỏ, băm một chiều, che giấu và thay thế bằng mã."
prerequisites:
  - "Đạo đức dữ liệu: các khía cạnh và trách nhiệm với con người trong dữ liệu"
assessment: true
---

# Quyền riêng tư dữ liệu và ẩn danh hóa dữ liệu
> [!SUMMARY] Tóm tắt nhanh
> Quyền riêng tư dữ liệu giúp con người kiểm soát cách thông tin cá nhân được thu thập, truy cập và sử dụng. Bài học trình bày trách nhiệm của tổ chức và các cách giảm khả năng nhận diện cá nhân trong tập dữ liệu.

## 1. Tổng quan
Dữ liệu có thể giúp tổ chức hiểu nhu cầu và cải thiện dịch vụ, nhưng cũng có thể tiết lộ danh tính, thói quen hoặc hoàn cảnh riêng của một người. Vì vậy, quyền riêng tư là một phần quan trọng của đạo đức dữ liệu: thông tin cá nhân cần được bảo vệ khỏi xâm phạm và sử dụng sai mục đích. Bài này nối tiếp bài Đạo đức dữ liệu: các khía cạnh và trách nhiệm với con người trong dữ liệu, chuyển từ nguyên tắc đạo đức sang quyền riêng tư và các biện pháp xử lý dữ liệu cụ thể. Trọng tâm là biết dữ liệu nào nhạy cảm, ai chịu trách nhiệm và vì sao loại bỏ thông tin nhận diện không phải lúc nào cũng đủ.

## 2. Mục tiêu học tập
- [ ] Giải thích quyền riêng tư dữ liệu và ba yếu tố truy cập, sử dụng, thu thập.
- [ ] Liệt kê các quyền cá nhân và trách nhiệm của tổ chức trong bảo vệ dữ liệu.
- [ ] Nhận diện các loại dữ liệu thường cần ẩn danh hóa.
- [ ] Phân biệt xóa bỏ, băm một chiều, che giấu và thay thế bằng mã.

## 3. Kiến thức cần chuẩn bị
Đọc [Đạo đức dữ liệu: các khía cạnh và trách nhiệm với con người trong dữ liệu](./05-dao-duc-du-lieu.md). Cần nhớ rằng phân tích dữ liệu phải cân nhắc ảnh hưởng đến con người, không chỉ độ chính xác hay tiện lợi. **Thông tin nhận diện cá nhân (personally identifiable information, PII)** là dữ liệu có thể nhận diện một người trực tiếp hoặc khi kết hợp với dữ liệu khác.

## 4. Thử đoán trước
1. Nếu bỏ tên khỏi bảng khách hàng, liệu chắc chắn không ai nhận ra từng người không?
2. Ai cần chịu trách nhiệm chính để dữ liệu cá nhân được bảo vệ?
3. Vì sao một người có thể muốn chia sẻ cùng một loại thông tin với nhóm này nhưng không muốn chia sẻ với nhóm khác?

## 5. Kiến thức cốt lõi

### 5.1. Quyền riêng tư bắt đầu từ quyền kiểm soát của cá nhân
**Data privacy** (quyền riêng tư dữ liệu) là việc bảo vệ thông tin và hoạt động cá nhân trong các giao dịch, tương tác với dữ liệu. Quyền riêng tư có tính cá nhân vì mỗi người có thể xác định ranh giới riêng và có quyền bảo vệ ranh giới ấy. Một thiếu niên có thể đồng ý chia sẻ ảnh với nhóm bạn thân nhưng không muốn ảnh được đăng công khai. Gia đình dùng chung máy tính có thể cần không gian riêng cho từng thành viên. Công ty phải bảo vệ thông tin thẻ tín dụng của khách hàng.

Ba yếu tố cốt lõi cần xem xét:

| Yếu tố | Câu hỏi cần đặt ra | Ví dụ |
|---|---|---|
| Truy cập | Ai được phép xem dữ liệu? | Chỉ nhân viên phụ trách thanh toán được xem thông tin thanh toán. |
| Sử dụng | Dữ liệu được dùng cho mục đích nào? | Email thu để gửi hóa đơn không tự động được dùng cho quảng cáo. |
| Thu thập | Dữ liệu cá nhân nào được thu và bằng cách nào? | Chỉ thu trường cần thiết cho dịch vụ. |

### 5.2. Quyền của cá nhân đối với dữ liệu
Người dùng cần được bảo vệ khỏi truy cập trái phép và việc sử dụng dữ liệu không phù hợp. Họ có quyền hợp pháp để truy cập thông tin cá nhân của mình, kiểm tra, cập nhật hoặc yêu cầu chỉnh sửa dữ liệu không chính xác. Họ cũng có thể cấp hoặc giới hạn quyền sử dụng dữ liệu theo cơ chế và quy định áp dụng. Các quyền cụ thể tùy bối cảnh và luật liên quan, nhưng nguyên tắc chung là cá nhân không nên mất khả năng hiểu và kiểm soát dữ liệu về mình.

### 5.3. Tổ chức bảo vệ dữ liệu để duy trì niềm tin
Tổ chức chịu trách nhiệm thiết lập biện pháp bảo vệ dữ liệu và thông tin cá nhân trong tập dữ liệu của mình. Đây cũng là trách nhiệm đạo đức: thực hiện chuẩn mực bảo vệ dữ liệu giúp duy trì niềm tin, và niềm tin ảnh hưởng đến quyết định chia sẻ thông tin của người dùng. Quyền riêng tư cần được xem trọng ngay cả khi người dùng không thường xuyên nghĩ đến nó. Chính phủ ngày càng công nhận tầm quan trọng của việc bảo vệ quyền riêng tư và xây dựng luật bảo vệ dữ liệu; tổ chức cần tuân thủ các quy định áp dụng cho hoạt động của mình.

### 5.4. Ẩn danh hóa giảm khả năng nhận diện
**Data anonymization** (ẩn danh hóa dữ liệu) là quá trình xử lý thông tin cá nhân hoặc nhạy cảm, thường bằng cách loại bỏ hoặc biến đổi PII, nhằm giảm khả năng một cá nhân bị nhận diện hay theo dõi từ dữ liệu. Quá trình xóa nhận diện là loại bỏ thông tin nhận diện cá nhân khỏi tập dữ liệu. Các ngành như y tế và tài chính thường cần kỹ thuật này vì dữ liệu có mức độ nhạy cảm cao.

Những trường dữ liệu thường cần xem xét gồm số điện thoại, tên, biển số xe, số giấy phép, số an sinh xã hội, địa chỉ IP, hồ sơ y tế, địa chỉ email, ảnh và số tài khoản. Không phải mọi trường đều nhạy cảm như nhau trong mọi bối cảnh; khả năng nhận diện phụ thuộc vào cách dữ liệu được kết hợp và ai có thể tiếp cận.

### 5.5. Các cách giảm khả năng nhận diện
- **Xóa bỏ (removal):** loại hoàn toàn điểm dữ liệu nhạy cảm hoặc trường nhận diện. Cách này đơn giản nhưng làm mất thông tin, và các trường còn lại vẫn có thể nhận diện người.
- **Băm (hashing):** một số tài liệu gọi đây là “mã hóa” dữ liệu thành mã cố định không thể đảo ngược. Cách diễn đạt chính xác hơn là phép biến đổi một chiều: cùng đầu vào thường tạo cùng giá trị băm, nhưng không có khóa giải mã để khôi phục trực tiếp dữ liệu gốc. Băm không bảo đảm ẩn danh nếu dữ liệu đầu vào dễ đoán hoặc có thể dò thử.
- **Che giấu (masking):** thay đổi hoặc che một phần giá trị để hạn chế nhận diện mà vẫn giữ được một phần hữu ích. Ví dụ, chỉ hiển thị vài ký tự cuối của số tài khoản.
- **Thay thế bằng mã (coding):** thay giá trị trong cột bằng mã hoặc giá trị đã biến đổi. Nếu có bảng đối chiếu để đổi mã về thông tin thật, đây là dạng giả danh hóa; người giữ bảng đối chiếu vẫn có thể tái nhận diện.

```mermaid
flowchart LR
    A["Dữ liệu cá nhân"] --> B["Xác định trường nhận diện"]
    B --> C["Xóa bỏ"]
    B --> D["Băm một chiều"]
    B --> E["Che giấu"]
    B --> F["Thay bằng mã"]
    C --> G["Giảm khả năng nhận diện"]
    D --> G
    E --> G
    F --> G
```

### 5.6. Vai trò của nhà phân tích
Tổ chức chịu trách nhiệm bảo vệ dữ liệu. Nhà phân tích thường có thể nhận biết loại dữ liệu cần ẩn danh nhưng không nhất thiết là người chịu trách nhiệm thực hiện quy trình chính thức. Ngoại lệ đáng lưu ý là khi nhà phân tích dùng bản sao dữ liệu cho thử nghiệm hoặc phát triển: bản sao đó có thể cần được ẩn danh trước khi sử dụng. Việc này cần theo quy trình của tổ chức và giới hạn quyền truy cập phù hợp.

## 6. Giải thích chi tiết
Ẩn danh hóa hữu ích khi cần phân tích xu hướng mà không cần biết chính xác từng người là ai. Tuy nhiên, “đã bỏ tên” không đồng nghĩa với “đã ẩn danh”. Một tổ hợp ngày sinh, khu vực nhỏ và nghề nghiệp hiếm có thể chỉ ra một cá nhân. Vì vậy cần cân nhắc cả dữ liệu còn lại, khả năng kết hợp với nguồn khác, quy mô nhóm và người có thể truy cập.

> [!TIP] Mẹo
> Trước khi chia sẻ một bảng, hãy hỏi: người nhận cần biết điều gì để hoàn thành công việc? Xóa hoặc biến đổi những trường không cần cho mục đích đó.

Băm khác với mã hóa. **Encryption** (mã hóa có khóa) chuyển dữ liệu thành dạng khó đọc nhưng có thể giải mã lại bằng khóa phù hợp; nội dung này sẽ được học ở Module 4. Băm là phép biến đổi một chiều, không được hiểu như mã hóa có khóa giải mã. Giá trị băm cũng có thể bị đoán bằng cách thử các đầu vào phổ biến, nhất là với dữ liệu như số điện thoại hoặc mã ngắn.

> [!WARNING] Cảnh báo
> Mã thay thế chỉ bảo vệ danh tính khi bảng ánh xạ được giữ riêng và bảo vệ tốt. Nếu bảng ánh xạ bị lộ, hoặc các trường khác đủ đặc trưng, cá nhân vẫn có thể bị nhận diện.

> [!NOTE] Ghi chú
> Quyền truy cập, quyền chỉnh sửa và quyền cấp phép sử dụng dữ liệu là những quyền quan trọng; phạm vi thực tế có thể phụ thuộc quy định pháp luật và chính sách áp dụng. Không nên diễn giải một biện pháp kỹ thuật đơn lẻ thành bảo đảm tuyệt đối.

Ẩn danh hóa có giới hạn vì mục tiêu phân tích đôi khi cần giữ độ chi tiết. Xóa ngày chính xác thành tháng hoặc gộp khu vực nhỏ thành vùng rộng có thể giảm khả năng nhận diện nhưng cũng làm giảm độ chính xác của một số phân tích. Cần chọn mức biến đổi vừa đủ cho mục đích, sau đó đánh giá lại nguy cơ tái nhận diện.

## 7. Ví dụ minh họa
Giả sử nhóm phân tích cần tìm hiểu thời gian xử lý yêu cầu hỗ trợ của một dịch vụ. Bảng thử nghiệm có tên, email, số tài khoản, ngày gửi yêu cầu, loại vấn đề và thời gian xử lý.

1. **Xác định mục đích:** nhóm chỉ cần so sánh thời gian xử lý theo loại vấn đề, không cần liên hệ khách hàng.
2. **Rà soát trường:** tên, email và số tài khoản không cần cho phép so sánh. Đây là PII hoặc có thể dẫn tới nhận diện.
3. **Chọn cách xử lý:** xóa tên, email và số tài khoản khỏi bản thử nghiệm. Nếu cần liên kết nhiều yêu cầu của cùng một khách trong dữ liệu thử, thay mã khách bằng mã ngẫu nhiên và giữ bảng đối chiếu ở nơi được kiểm soát.
4. **Giảm dấu vết gián tiếp:** nếu ngày giờ chính xác kết hợp với một vấn đề hiếm có thể nhận diện người, chỉ giữ ngày hoặc nhóm thời gian rộng hơn.
5. **Kiểm tra kết quả:** xác nhận nhóm vẫn tính được thời gian xử lý theo loại vấn đề; rà soát xem các trường còn lại có thể kết hợp để nhận ra cá nhân không.

Lý do của từng bước là giữ lại thông tin cần cho câu hỏi phân tích, đồng thời giảm dữ liệu không cần thiết và giới hạn khả năng nhận diện. Bản sao dùng cho phát triển cũng phải được xử lý theo quy trình bảo vệ dữ liệu của tổ chức.

## 8. Thực hành
Một nhóm muốn chia sẻ dữ liệu thử nghiệm về lịch khám với nhà phát triển. Bảng có họ tên, số điện thoại, email, mã bệnh nhân, ngày khám, nhóm tuổi và loại dịch vụ. Hãy đề xuất cách xử lý để nhà phát triển kiểm tra giao diện lọc lịch mà không cần biết danh tính bệnh nhân.

- [ ] Xác định mục đích và các trường không cần thiết.
- [ ] Chọn ít nhất hai cách xử lý dữ liệu phù hợp.
- [ ] Nêu một nguy cơ tái nhận diện còn lại và cách giảm nguy cơ.
- [ ] Giải thích ai chịu trách nhiệm bảo vệ bản dữ liệu thử nghiệm.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể xóa họ tên, số điện thoại và email; thay mã bệnh nhân bằng mã dùng riêng cho môi trường thử nghiệm hoặc bỏ trường này nếu không cần liên kết các dòng dữ liệu. Có thể giữ ngày khám hoặc làm tròn thành ngày/tuần tùy chức năng giao diện cần kiểm thử. Nhóm tuổi và loại dịch vụ có thể giữ nếu cần lọc, nhưng nhóm quá hiếm kết hợp với ngày chính xác có thể làm lộ danh tính; nên gộp nhóm tuổi hoặc làm rộng mốc thời gian. Tổ chức chịu trách nhiệm quy trình; nhà phân tích cần tuân thủ hướng dẫn khi tạo và sử dụng bản sao.

</details>

## 9. Những lỗi thường gặp
- **Nhầm quyền riêng tư với bảo mật:** quyền riêng tư nói về cách thu thập, truy cập và sử dụng phù hợp; bảo mật là biện pháp ngăn truy cập hoặc tiết lộ trái phép. Hai nội dung liên quan nhưng không đồng nghĩa.
- **Nhầm băm với mã hóa có khóa:** băm là biến đổi một chiều; mã hóa có khóa có thể giải mã khi có khóa phù hợp.
- **Nhầm bỏ tên với ẩn danh hoàn toàn:** các trường khác hoặc dữ liệu bên ngoài vẫn có thể nhận diện người.
- **Nhầm mã thay thế với xóa dữ liệu:** mã thay thế có thể đảo ngược nếu còn bảng đối chiếu; xóa bỏ loại trường khỏi bản dữ liệu đó.

## 10. Giải thích bằng lời của bạn
1. Vì sao quyền riêng tư dữ liệu là vấn đề cá nhân?
2. Hãy giải thích ba yếu tố truy cập, sử dụng và thu thập bằng một tình huống.
3. Nêu sự khác nhau giữa băm một chiều và mã hóa có khóa giải mã.
4. Khi chuẩn bị bản sao dữ liệu để thử nghiệm, bạn sẽ kiểm tra điều gì trước khi chia sẻ?

## 11. Câu hỏi ôn tập

### Câu 1

Quyền riêng tư dữ liệu tập trung vào điều gì?

A. Tăng số lượng trường trong mọi tập dữ liệu  
B. Bảo vệ thông tin và hoạt động cá nhân trong giao dịch dữ liệu  
C. Đảm bảo mọi người đều xem được dữ liệu  
D. Chỉ lưu dữ liệu ở dạng bảng tính  

**Đáp án:** B. **Giải thích:** B mô tả việc bảo vệ thông tin và hoạt động cá nhân. A và D không phải mục tiêu quyền riêng tư; C đi ngược nguyên tắc giới hạn truy cập.

### Câu 2

Trường nào dưới đây là PII điển hình?

A. Thời gian xử lý trung bình của một nhóm  
B. Mã loại dịch vụ chung  
C. Email cá nhân  
D. Số lượng yêu cầu mỗi tháng  

**Đáp án:** C. **Giải thích:** Email có thể trực tiếp nhận diện hoặc liên hệ cá nhân. Các phương án còn lại là số liệu tổng hợp hoặc phân loại chung trong ví dụ này.

### Câu 3

Một nhà phân tích tạo bản sao dữ liệu khách hàng cho môi trường phát triển. Cách làm phù hợp nhất là gì?

A. Dùng nguyên dữ liệu vì chỉ là bản sao  
B. Gửi cho mọi thành viên để cùng kiểm tra  
C. Chỉ xóa mật khẩu tài khoản đăng nhập  
D. Làm theo quy trình và ẩn danh các trường không cần trước khi dùng  

**Đáp án:** D. **Giải thích:** Bản sao vẫn chứa dữ liệu cá nhân và cần được bảo vệ. A, B mở rộng rủi ro; C không xử lý các trường nhận diện khác.

### Câu 4

Những biện pháp nào có thể giảm khả năng nhận diện cá nhân? (chọn nhiều)

A. Xóa trường nhận diện không cần thiết  
B. Công khai bảng ánh xạ giữa mã và tên  
C. Che một phần giá trị nhạy cảm  
D. Thay giá trị bằng mã và bảo vệ bảng đối chiếu  

**Đáp án:** A, C, D. **Giải thích:** A, C, D giảm thông tin nhận diện nếu áp dụng đúng. B làm lộ liên kết giữa mã và danh tính.

### Câu 5

Băm một chiều và mã hóa có khóa giải mã là cùng một kỹ thuật. (đúng/sai)

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Băm được thiết kế như phép biến đổi một chiều; mã hóa có khóa cho phép khôi phục dữ liệu khi giải mã bằng khóa phù hợp.

### Câu 6

Vì sao xóa tên khỏi một tập dữ liệu chưa đủ để bảo đảm cá nhân không thể bị nhận diện?

**Đáp án:** Các trường còn lại như ngày chính xác, địa điểm hoặc thuộc tính hiếm có thể kết hợp với nhau hay với dữ liệu khác để chỉ ra một người. Cần đánh giá nguy cơ tái nhận diện trên toàn bộ tập dữ liệu.

### Câu 7

Một công ty muốn dùng email thu để gửi hóa đơn cho mục đích quảng cáo mới. Yếu tố quyền riêng tư nào cần được xem xét trực tiếp nhất?

A. Sử dụng dữ liệu đúng mục đích  
B. Định dạng bảng rộng hay dài  
C. Sắp xếp các dòng theo thứ tự chữ cái  
D. Tăng số lượng người có quyền xem  

**Đáp án:** A. **Giải thích:** Cần xem email có được phép dùng cho mục đích quảng cáo hay không. B và C là vấn đề định dạng hoặc thao tác; D không giải quyết mục đích sử dụng và có thể tăng rủi ro.

## 12. Tóm tắt kiến thức
- Quyền riêng tư dữ liệu bảo vệ thông tin và hoạt động cá nhân, với trọng tâm là truy cập, sử dụng và thu thập.
- Cá nhân có quyền kiểm tra, cập nhật và kiểm soát việc cấp quyền sử dụng dữ liệu theo quy định áp dụng.
- Tổ chức chịu trách nhiệm thiết lập biện pháp bảo vệ và duy trì niềm tin của người dùng.
- Tên, email, số điện thoại, địa chỉ IP, hồ sơ y tế và số tài khoản là các ví dụ về dữ liệu cần xem xét ẩn danh.
- Xóa bỏ, băm, che giấu và thay mã có đặc điểm và giới hạn khác nhau; bỏ tên không bảo đảm ẩn danh.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google Data Analytics Certificate — Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo
Tiếp tục với [Dữ liệu mở: khái niệm, tiêu chuẩn, lợi ích và thách thức](./07-du-lieu-mo-khai-niem-tieu-chuan-va-thach-thuc.md) để hiểu cách dữ liệu có thể được chia sẻ rộng rãi và những điều kiện cần cân nhắc khi mở dữ liệu.
