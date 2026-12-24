---
id: "nmkhdl--27"
title: "Hadoop và HDFS"
description: "Giải thích cách Hadoop mở rộng lưu trữ và xử lý dữ liệu, đồng thời mô tả vai trò và giới hạn của HDFS."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "du-lieu-lon", "hadoop", "hdfs"]
objectives:
  - "Giải thích mục tiêu và các thành phần chính của Hadoop."
  - "Mô tả cách Hadoop mở rộng và chịu lỗi trên cụm máy chủ."
  - "Phân biệt vai trò của NameNode, DataNode và Secondary NameNode."
  - "Vận dụng nguyên lý HDFS để phân tích một tình huống lưu trữ dữ liệu lớn."
prerequisites:
  - "Dữ liệu lớn và tính khả mở"
assessment: true
---

# Hadoop và HDFS
> [!SUMMARY] Tóm tắt nhanh
> Hadoop kết hợp lưu trữ phân tán với xử lý trên một cụm máy chủ để quản lý dữ liệu lớn bằng phần cứng phổ thông. HDFS chia tệp thành khối và nhân bản chúng, nhờ đó hệ thống có thể mở rộng và phục hồi khi máy gặp sự cố.

## 1. Tổng quan
Khi dữ liệu vượt khả năng của một máy, việc chỉ mua một máy lớn hơn không phải lúc nào cũng kinh tế hoặc đủ tin cậy. **Apache Hadoop** là một nền tảng mã nguồn mở được thiết kế để lưu trữ và xử lý phân tán trên nhiều máy chủ. Bài này tập trung vào cấu trúc Hadoop và **Hadoop Distributed File System (HDFS, hệ thống tệp phân tán Hadoop)**, lớp lưu trữ của nền tảng. Sau khi hiểu HDFS, bạn sẽ dễ theo dõi cách MapReduce xử lý dữ liệu ở bài MapReduce và hệ sinh thái Hadoop.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu và các thành phần chính của Hadoop.
- [ ] Mô tả cách Hadoop mở rộng và chịu lỗi trên cụm máy chủ.
- [ ] Phân biệt vai trò của NameNode, DataNode và Secondary NameNode.
- [ ] Vận dụng nguyên lý HDFS để phân tích một tình huống lưu trữ dữ liệu lớn.

## 3. Kiến thức cần chuẩn bị
Bạn nên nhớ ý tưởng về khả năng mở rộng và dữ liệu lớn trong [Dữ liệu lớn và tính khả mở](./01-du-lieu-lon-va-tinh-kha-mo.md). Hai khái niệm hữu ích là **cụm máy chủ** (nhiều máy được phối hợp như một hệ thống) và **nút** (node, một máy tham gia cụm). Một nút có thể lưu dữ liệu, thực hiện tính toán hoặc đảm nhiệm cả hai vai trò.

## 4. Thử đoán trước
1. Nếu một máy lưu một phần dữ liệu bị hỏng, hệ thống có thể tiếp tục đọc dữ liệu bằng cách nào?
2. Vì sao giữ thông tin vị trí tệp ở một thành phần quản lý riêng lại hữu ích?
3. HDFS phù hợp hơn với nhiều tệp nhỏ hay một số lượng lớn tệp lớn? Vì sao?

## 5. Kiến thức cốt lõi

### 5.1. Hadoop giải quyết vấn đề gì?
Dữ liệu lớn tạo ra ba thách thức thực tế: thiết bị lưu trữ có thể chậm; máy tính có thể hỏng; và việc tự lập trình song song phân tán rất khó. Hadoop hướng tới lưu trữ khả mở, tin cậy và xử lý hiệu quả, mạnh mẽ. Mục tiêu hình dung dữ liệu trực quan, hiệu suất cao đôi khi được gắn với mục tiêu của một giải pháp dữ liệu lớn, nhưng không phải chức năng cốt lõi của Hadoop hay HDFS; phần trực quan thường do công cụ khác đảm nhiệm.

Hadoop lấy cảm hứng từ các kiến trúc xử lý dữ liệu phân tán của Google. Nó cho phép mở rộng theo chiều ngang (**scale-out**): thêm máy chủ vào cụm thay vì chỉ thay máy hiện tại bằng máy mạnh hơn. Thiết kế nhắm tới phần cứng phổ thông, có chi phí hợp lý và chấp nhận khả năng từng máy riêng lẻ gặp lỗi. MapReduce cung cấp mô hình xử lý phân tán tương đối đơn giản; bài tiếp theo sẽ đi sâu hơn.

### 5.2. Các thành phần chính
Hadoop gồm các thành phần bổ trợ nhau. HDFS lưu tệp phân tán. **MapReduce** là khung xử lý dữ liệu theo các tác vụ phân tán. **Hadoop Common** cung cấp thư viện và tiện ích dùng chung. **YARN (Yet Another Resource Negotiator)** quản lý tài nguyên cụm và lập lịch ứng dụng.

| Thành phần | Vai trò chính |
|---|---|
| HDFS | Lưu trữ tệp trên nhiều nút |
| MapReduce | Tổ chức xử lý dữ liệu phân tán |
| Hadoop Common | Cung cấp công cụ và thư viện hỗ trợ |
| YARN | Quản lý tài nguyên và lập lịch công việc |

Hình dung luồng tổng quát: ứng dụng gửi việc cho cụm, YARN phân bổ tài nguyên; dữ liệu nằm trong HDFS; khung xử lý đọc dữ liệu và chạy tác vụ trên các nút phù hợp. Hadoop không phải một cơ sở dữ liệu đơn lẻ, mà là hệ sinh thái các thành phần phối hợp.

### 5.3. Mở rộng và chịu lỗi
Một cụm Hadoop được triển khai phân tán từ đầu. Các nút có thể tham gia lưu trữ lẫn tính toán. Khi nhu cầu tăng, quản trị viên có thể thêm nút để tăng năng lực tổng thể; hệ thống được thiết kế để mở rộng tới cụm rất lớn, ghi chú khóa nêu quy mô có thể lên tới hàng chục ngàn nút. Năng lực thực tế tùy cấu hình, tải và phiên bản.

Chịu lỗi nghĩa là hệ thống có cách tiếp tục hoạt động hoặc phục hồi khi một thành phần hỏng. HDFS lưu nhiều bản sao khối dữ liệu trên các nút. Khi một nút mất kết nối, dữ liệu còn bản sao khác; hệ thống có thể tạo lại bản sao trên nút khác để khôi phục mức dư thừa. Tác vụ tính toán cũng được chia nhỏ: nếu một tác vụ thất bại, bộ lập lịch có thể chạy lại nó trên nút khác. Cơ chế này tự động hóa phản ứng với lỗi, dù không đảm bảo mọi ứng dụng luôn không bị gián đoạn trong mọi tình huống.

### 5.4. Cách HDFS tổ chức tệp
HDFS cung cấp lưu trữ chi phí hợp lý cho khối lượng dữ liệu lớn và được tối ưu cho tệp lớn, cỡ từ vài trăm MB đến vài TB theo tài liệu khóa học. Nó có cây thư mục phân cấp giống cách dùng quen thuộc của UNIX, ví dụ `/hust/soict/hello.txt`. HDFS hỗ trợ phân quyền và kiểm soát người dùng tương tự hệ thống UNIX, dù chi tiết triển khai và quyền hạn phụ thuộc cấu hình.

Khác với hệ thống tệp thông thường, HDFS chủ yếu phù hợp với kiểu ghi một lần rồi đọc nhiều lần. Tệp thường được ghi tuần tự, có thể nối thêm vào cuối trong các cách dùng được hỗ trợ; không nên kỳ vọng cập nhật tùy ý một vùng bất kỳ trong tệp như trên đĩa cục bộ. Mô hình này giảm độ phức tạp khi nhiều máy cùng truy cập dữ liệu lớn.

### 5.5. NameNode và DataNode
HDFS dùng kiến trúc **master/slave** (nút quản lý/nút thực thi), thường gọi là kiến trúc chủ-tớ. **NameNode** là nút quản lý: nó giữ không gian tên thư mục, siêu dữ liệu và ánh xạ tệp với các khối dữ liệu cùng vị trí của chúng. NameNode cũng theo dõi và điều phối DataNode. **DataNode** lưu các khối thực tế và thực hiện thao tác vào/ra dữ liệu trực tiếp.

Khi người dùng yêu cầu đọc một tệp, NameNode chỉ dẫn nơi có các khối; luồng dữ liệu được đọc từ DataNode. Tách siêu dữ liệu khỏi nội dung giúp quản lý tập trung vị trí, trong khi dữ liệu được phân tán. Vì vậy, NameNode rất quan trọng: nếu nó không hoạt động, việc định vị dữ liệu bị ảnh hưởng, dù các khối dữ liệu vẫn đang nằm trên đĩa của DataNode.

### 5.6. Khối dữ liệu và nhân bản
HDFS chia tệp thành các **khối** (block; ghi chú cũ đôi khi gọi chunk). Theo tài liệu khóa học, kích thước khối là 64 MB. Khối lớn làm giảm số lượng mục siêu dữ liệu cần quản lý so với chia thành nhiều mảnh nhỏ, đồng thời giúp truyền dữ liệu hiệu quả trong các tác vụ lớn. Kích thước cấu hình thực tế có thể khác giữa phiên bản và hệ thống.

Thông thường, mỗi khối được nhân bản ba lần theo thiết lập được nêu trong tài liệu khóa học. Các bản sao đặt trên nhiều nút để giảm nguy cơ mất dữ liệu khi một nút hỏng. Hệ thống cần cân bằng độ tin cậy với dung lượng lưu trữ: nhân bản tăng khả năng phục hồi nhưng cũng dùng thêm dung lượng.

## 6. Giải thích chi tiết
Hãy phân biệt hai việc thường bị gộp làm một: **dữ liệu** và **siêu dữ liệu**. Dữ liệu là nội dung tệp; siêu dữ liệu là thông tin như tên, thư mục, quyền và khối nào nằm ở nút nào. NameNode quản lý phần thứ hai, còn DataNode lưu phần thứ nhất. HDFS chia tệp thành các khối lớn, tạo bản sao và theo dõi vị trí để người dùng thao tác với đường dẫn như một tệp duy nhất.

> [!TIP] Mẹo
> Khi phân tích kiến trúc, hãy hỏi “ai biết vị trí?” và “ai giữ nội dung?”. NameNode biết vị trí; DataNode giữ nội dung khối.

Tại sao không chia tệp thành các khối cực nhỏ? Mỗi khối cần siêu dữ liệu và điều phối. Khối lớn giảm gánh nặng quản lý đối với tập dữ liệu lớn. Đổi lại, HDFS không lý tưởng cho vô số tệp rất nhỏ: phần siêu dữ liệu có thể trở nên đáng kể, và việc xử lý từng tệp nhỏ không tận dụng tốt kiểu truy cập tuần tự. Nó cũng không phù hợp với ứng dụng cần nhiều cập nhật ngẫu nhiên, độ trễ thấp như một số hệ thống giao dịch.

**Secondary NameNode (SNN)** thường bị hiểu nhầm là bản dự phòng trực tiếp của NameNode. Trên thực tế, vai trò truyền thống của nó là định kỳ tạo checkpoint bằng cách kết hợp ảnh hệ thống tệp với nhật ký chỉnh sửa, giúp giới hạn kích thước nhật ký và hỗ trợ khôi phục quản trị. Nó không tự động trở thành NameNode chính khi máy chính hỏng và không đồng bộ dữ liệu với DataNode khi khởi động.

> [!NOTE] Hiệu chỉnh
> Secondary NameNode tạo checkpoint cho siêu dữ liệu NameNode; nó không phải NameNode dự phòng nóng và không đồng bộ dữ liệu khối với DataNode. Cần cơ chế dự phòng riêng nếu muốn tính sẵn sàng cao cho NameNode.

> [!WARNING] Giới hạn
> Nhân bản giúp chịu lỗi nút, nhưng không thay thế chiến lược sao lưu. Lỗi xóa nhầm hoặc lỗi logic có thể lan tới các bản sao; cần kiểm soát quyền, lưu bản sao lưu phù hợp và theo dõi tình trạng cụm.

## 7. Ví dụ minh họa
Giả sử một nhóm lưu tệp nhật ký lớn `logs/thang-12.csv` trong HDFS. Tệp có kích thước 150 MB, và ta dùng kích thước khối 64 MB theo tài liệu khóa học để tính tay.

1. **Chia khối:** 150 MB được chia thành ba khối: 64 MB, 64 MB và 22 MB. Phép tính là $150 = 64 + 64 + 22$.
2. **Ghi siêu dữ liệu:** NameNode lưu quan hệ giữa đường dẫn tệp và ba khối, cùng thông tin vị trí các bản sao.
3. **Lưu nội dung:** DataNode ghi các khối. Với mức nhân bản ba lần theo ví dụ của tài liệu khóa học, mỗi khối có ba bản sao trên cụm; dữ liệu khối được lưu tổng cộng 9 bản sao-khối. Đây là số đếm tính tay, không phải số đo hiệu năng.
4. **Đọc dữ liệu:** Khi ứng dụng đọc tệp, NameNode cung cấp thông tin vị trí. Ứng dụng lấy dữ liệu từ DataNode đang giữ các khối.
5. **Ứng phó lỗi:** Nếu một DataNode chứa bản sao bị hỏng, các bản sao khác vẫn có thể phục vụ. Hệ thống có thể tạo thêm bản sao trên nút khỏe để trở lại mức nhân bản mong muốn.

Lý do cách này hữu ích là một máy đơn lẻ không còn là nơi duy nhất giữ cả tệp. Tuy nhiên, kết quả còn tùy cấu hình cụm, chính sách đặt bản sao và tình trạng NameNode.

## 8. Thực hành
Một nhóm có tệp 130 MB, dùng khối 64 MB và hệ số nhân bản ba theo cấu hình trong tài liệu khóa học. Hãy mô tả cách HDFS tổ chức tệp, vai trò NameNode/DataNode và điều xảy ra nếu một DataNode lỗi.

- [ ] Tính số khối và kích thước khối cuối.
- [ ] Nêu NameNode lưu thông tin gì.
- [ ] Nêu DataNode làm gì với nội dung.
- [ ] Giải thích tác dụng của nhân bản và một giới hạn của nó.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Tệp có ba khối: 64 MB, 64 MB và 2 MB, vì $130 = 64 + 64 + 2$. NameNode quản lý đường dẫn, siêu dữ liệu và vị trí các khối. DataNode lưu và phục vụ nội dung khối. Với ba bản sao mỗi khối, có chín bản sao-khối tính tay. Nếu một DataNode lỗi, bản sao khác có thể phục vụ và hệ thống có thể tái nhân bản. Nhân bản tăng khả năng chịu lỗi nút nhưng không bảo vệ đầy đủ khỏi xóa nhầm hoặc lỗi logic.

</details>

## 9. Những lỗi thường gặp
- **Nhầm NameNode với nơi chứa nội dung tệp** — NameNode quản lý siêu dữ liệu và vị trí; DataNode lưu các khối nội dung.
- **Nhầm Secondary NameNode với bản dự phòng nóng** — Secondary NameNode truyền thống tạo checkpoint; dự phòng NameNode cần cơ chế riêng.
- **Nhầm nhân bản với sao lưu** — nhân bản giúp phục hồi khi nút lỗi, nhưng có thể nhân bản cả thao tác xóa hoặc hỏng logic.
- **Nhầm HDFS với hệ thống tệp cho mọi kiểu tải** — HDFS hợp với tệp lớn, ghi tuần tự và đọc nhiều; truy cập ngẫu nhiên thường xuyên hoặc nhiều tệp nhỏ có thể không phù hợp.

## 10. Giải thích bằng lời của bạn
Hãy tự viết 4 câu vào ghi chú cá nhân:
1. Hadoop giải quyết những khó khăn nào khi dữ liệu vượt quá một máy?
2. HDFS chia và nhân bản tệp ra sao, và khối lớn giúp ích gì?
3. NameNode khác DataNode ở điểm nào?
4. Vì sao Secondary NameNode không nên được gọi là bản dự phòng nóng?

## 11. Câu hỏi ôn tập

### Câu 1
Thành phần nào của Hadoop lưu tệp phân tán trên nhiều nút?

A. YARN, vì nó quản lý tài nguyên ứng dụng  
B. HDFS, vì nó tổ chức lưu trữ tệp trên cụm  
C. Hadoop Common, vì nó cung cấp thư viện dùng chung  
D. MapReduce, vì nó chia công việc thành tác vụ  

**Đáp án:** B. **Giải thích:** HDFS là lớp lưu trữ phân tán; các thành phần còn lại hỗ trợ lập lịch, thư viện hoặc xử lý.

### Câu 2
Vai trò chính của NameNode là gì?

A. Lưu trực tiếp mọi byte của mọi tệp trên một đĩa duy nhất  
B. Chạy toàn bộ tác vụ tính toán trên dữ liệu  
C. Quản lý không gian tên, siêu dữ liệu và vị trí khối  
D. Tạo bản sao lưu ngoại tuyến cho mọi DataNode  

**Đáp án:** C. **Giải thích:** NameNode quản lý siêu dữ liệu và theo dõi DataNode; nội dung khối nằm trên DataNode.

### Câu 3
Vì sao HDFS thường nhân bản mỗi khối trên nhiều nút?

A. Để dữ liệu còn bản sao khi một nút gặp lỗi  
B. Để mọi tệp có thể cập nhật ngẫu nhiên không cần điều phối  
C. Để loại bỏ hoàn toàn nhu cầu quản lý siêu dữ liệu  
D. Để biến mọi DataNode thành NameNode chính  

**Đáp án:** A. **Giải thích:** Bản sao giúp tiếp tục đọc và phục hồi khi nút chứa một bản sao gặp sự cố; nó không xóa bỏ siêu dữ liệu hay đổi vai trò nút.

### Câu 4
Những nhận định nào đúng về HDFS? (chọn nhiều)

A. Nó dùng cấu trúc thư mục phân cấp và hỗ trợ kiểm soát quyền  
B. Nó được tối ưu chủ yếu cho hàng loạt cập nhật ngẫu nhiên nhỏ  
C. Nó phù hợp với tệp lớn theo kiểu ghi rồi đọc nhiều lần  
D. Nó lưu toàn bộ nội dung tệp trong NameNode để đọc nhanh  

**Đáp án:** A, C. **Giải thích:** HDFS có cây thư mục và quyền truy cập, đồng thời phù hợp tệp lớn được ghi rồi đọc. Cập nhật ngẫu nhiên không phải thế mạnh và dữ liệu nằm trên DataNode.

### Câu 5
Đúng hay sai: Secondary NameNode truyền thống tự động tiếp quản vai trò NameNode chính ngay khi NameNode hỏng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Secondary NameNode chủ yếu tạo checkpoint siêu dữ liệu, không phải bản dự phòng nóng tự động tiếp quản.

### Câu 6
Trong Hadoop, thành phần nào quản lý tài nguyên và lập lịch ứng dụng?

A. DataNode, vì nó lưu khối dữ liệu  
B. NameNode, vì nó quản lý đường dẫn tệp  
C. YARN, vì nó phân bổ tài nguyên và lập lịch  
D. HDFS, vì nó giữ cây thư mục  

**Đáp án:** C. **Giải thích:** YARN quản lý tài nguyên cụm và lập lịch; NameNode quản lý siêu dữ liệu HDFS.

### Câu 7
Vì sao khối HDFS lớn có thể giúp giảm chi phí quản lý siêu dữ liệu?

A. Vì một khối lớn hơn thường làm giảm số khối cần mô tả cho cùng tệp  
B. Vì khối lớn khiến NameNode không cần lưu thông tin vị trí  
C. Vì khối lớn làm cho bản sao không cần đặt trên nút khác  
D. Vì khối lớn chuyển toàn bộ việc lưu trữ sang YARN  

**Đáp án:** A. **Giải thích:** Ít khối hơn cho cùng dung lượng thường đồng nghĩa ít mục siêu dữ liệu hơn; NameNode vẫn phải theo dõi vị trí và HDFS vẫn cần DataNode.

### Câu 8
Nêu ngắn gọn hai lợi ích và một giới hạn của HDFS khi lưu dữ liệu lớn. **Đáp án:** HDFS mở rộng lưu trữ bằng cách thêm nút và nhân bản khối để chịu lỗi nút. Hệ thống phù hợp với tệp lớn được ghi tuần tự rồi đọc nhiều lần, nhưng kém phù hợp với cập nhật ngẫu nhiên thường xuyên hoặc rất nhiều tệp nhỏ.

## 12. Tóm tắt kiến thức
- Hadoop kết hợp lưu trữ và xử lý phân tán trên cụm phần cứng phổ thông; có thể mở rộng bằng cách thêm nút.
- HDFS là lớp lưu trữ; MapReduce xử lý, Hadoop Common hỗ trợ và YARN quản lý tài nguyên/lập lịch.
- NameNode quản lý siêu dữ liệu và vị trí khối; DataNode lưu nội dung khối và thực hiện I/O.
- HDFS chia tệp lớn thành khối, nhân bản khối để chịu lỗi; con số 64 MB và ba bản sao là thiết lập theo tài liệu khóa học.
- Secondary NameNode truyền thống tạo checkpoint, không tự động thay NameNode chính.
- HDFS phù hợp với kiểu ghi một lần, đọc nhiều lần; nhân bản không thay thế sao lưu.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Apache Hadoop HDFS Architecture
- Apache Hadoop YARN
- MapReduce

## 14. Bài học tiếp theo
Học tiếp [MapReduce và hệ sinh thái Hadoop](./03-mapreduce-va-he-sinh-thai-hadoop.md) để hiểu cách các tác vụ xử lý dữ liệu được chia và phối hợp trên cụm.
