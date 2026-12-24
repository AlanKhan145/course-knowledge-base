---
id: "nmkhdl--29"
title: "Ôn tập: Phân tích dữ liệu lớn"
description: "Hệ thống hóa kiến thức về khả năng mở rộng, Hadoop, HDFS, MapReduce và hệ sinh thái để giải thích, so sánh và vận dụng vào tình huống dữ liệu lớn."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "du-lieu-lon", "hadoop", "mapreduce"]
objectives:
  - "Giải thích các đặc trưng dữ liệu lớn và những khía cạnh của tính khả mở."
  - "Mô tả vai trò của HDFS, MapReduce và các thành phần Hadoop."
  - "So sánh các công cụ trong hệ sinh thái Hadoop theo chức năng."
  - "Vận dụng kiến thức để phân tích tình huống lưu trữ và xử lý dữ liệu lớn."
prerequisites:
  - "MapReduce và hệ sinh thái Hadoop"
assessment: true
---

# Ôn tập: Phân tích dữ liệu lớn

> [!SUMMARY] Tóm tắt nhanh
> Bài này nối các ý về dữ liệu lớn, khả năng mở rộng, HDFS, MapReduce và hệ sinh thái Hadoop thành một bản đồ ôn tập. Nắm được vai trò của từng tầng giúp chọn cách lưu trữ, xử lý và khai thác dữ liệu phù hợp.

## 1. Tổng quan — module này đã dạy gì, bài ôn này giúp gì.

Module này bắt đầu từ câu hỏi dữ liệu lớn là gì: đó là dữ liệu quá lớn hoặc quá phức tạp để nền tảng truyền thống xử lý hiệu quả. Dữ liệu thường được ví như nguồn tài nguyên dầu mỏ mới, nhưng chỉ có ích khi được quản lý và phân tích có trách nhiệm. Năm đặc trưng thường được nhắc đến là khối lượng, tốc độ, đa dạng, độ tin cậy và giá trị.

Tiếp theo, module xét tính khả mở ở ba điểm: quản lý dữ liệu, tích hợp dữ liệu và xử lý hoặc phân tích dữ liệu. Khi dữ liệu tăng, hệ thống cần tăng năng lực mà vẫn đọc ghi được, truy cập thuận tiện, chịu lỗi và xử lý được nhiều định dạng, lược đồ. Một cách tiếp cận là chia việc ra nhiều máy, nhưng lập trình phân tán truyền thống có thể phức tạp, khó mở rộng, dễ gặp lỗi hạ tầng và tốn kém. Spark với mini-batch và Apache Flink là các kiến trúc xử lý hiện đại được nêu trong module.

Hadoop minh họa cách lưu trữ và xử lý phân tán trên cụm máy chủ phổ thông. HDFS quản lý tệp phân tán; MapReduce chia công việc thành các tác vụ; YARN quản lý tài nguyên và lập lịch; Hadoop Common cung cấp tiện ích dùng chung. Các công cụ như Hive, Pig, HBase, Sqoop, Kafka, Oozie và ZooKeeper bổ sung những khả năng riêng.

Bài ôn tập giúp bạn phân biệt chức năng của các thành phần, lần theo đường đi của dữ liệu trong MapReduce, và nhận ra giới hạn của việc chỉ tăng số chiều hoặc chỉ thêm máy chủ. Hãy tự trả lời câu hỏi “nút thắt nằm ở dữ liệu, thuật toán hay hạ tầng?” trước khi chọn giải pháp.

## 2. Mục tiêu học tập — danh sách `- [ ] …` (3–4 mục).

- [ ] Giải thích năm đặc trưng của dữ liệu lớn và các khía cạnh của tính khả mở.
- [ ] Mô tả vai trò của HDFS, NameNode, DataNode, MapReduce và YARN.
- [ ] So sánh công cụ Hadoop theo nhiệm vụ mà chúng hỗ trợ.
- [ ] Phân tích tình huống xử lý phân tán và sự bùng nổ số chiều.

## 3. Kiến thức cần chuẩn bị — liên kết tới các bài của module (dùng đường dẫn tương đối chính xác tới ít nhất 2 bài của module, theo outline) + bài trước.

Ôn lại [Dữ liệu lớn và tính khả mở](./01-du-lieu-lon-va-tinh-kha-mo.md) để nhớ các vấn đề về quy mô, tích hợp và xử lý. Đọc lại [Hadoop và HDFS](./02-hadoop-va-hdfs.md) để phân biệt nơi lưu siêu dữ liệu với nơi lưu các khối dữ liệu. Bài gần nhất là [MapReduce và hệ sinh thái Hadoop](./03-mapreduce-va-he-sinh-thai-hadoop.md), nơi các bước xử lý và công cụ được trình bày chi tiết.

## 4. Bản đồ kiến thức của module — 1 sơ đồ mermaid nối các khái niệm chính + 3–5 câu dẫn giải.

```mermaid
flowchart LR
 A["Dữ liệu lớn"] --> B["5V và tính khả mở"]
 B --> C["Quản lý và tích hợp"]
 B --> D["Xử lý phân tán"]
 D --> E["Hadoop"]
 E --> F["HDFS"]
 E --> G["MapReduce"]
 E --> H["YARN và Common"]
 G --> I["Pig, Hive và công cụ hệ sinh thái"]
```

Năm đặc trưng mô tả thách thức, còn tính khả mở mô tả năng lực hệ thống khi quy mô tăng. HDFS lưu các tệp lớn thành các khối và giữ bản sao để tăng khả năng phục hồi. MapReduce đưa phép tính đến gần dữ liệu, gom kết quả theo khóa rồi xử lý chúng. YARN cấp tài nguyên cho ứng dụng trên cụm; công cụ hệ sinh thái giúp dùng truy vấn, truyền dữ liệu, lập lịch hoặc phối hợp thuận tiện hơn.

## 5. Kiến thức cốt lõi: thuật ngữ cần nhớ — bảng 3 cột `Thuật ngữ | Định nghĩa | Ví dụ ngắn`; giữ nguyên định nghĩa tiếng Anh gốc của nguồn trong ngoặc kép nghiêng rồi dịch/diễn giải tiếng Việt; không bỏ thuật ngữ nào của nguồn.

| Thuật ngữ | Định nghĩa | Ví dụ ngắn |
|---|---|---|
| **Big data** (dữ liệu lớn) | Dữ liệu quá lớn hoặc phức tạp để nền tảng truyền thống xử lý được. | Nhật ký phát sinh liên tục từ nhiều dịch vụ. |
| **5V** (năm đặc trưng) | Volume, Velocity, Variety, Veracity và Value: khối lượng, tốc độ, đa dạng, độ tin cậy và giá trị. | Dữ liệu nhiều định dạng, đến nhanh nhưng cần kiểm tra chất lượng. |
| **Scalability** (khả năng mở rộng) | Khả năng quản lý lượng dữ liệu tăng lên theo thời gian. | Thêm máy vào cụm để tăng năng lực lưu trữ. |
| **Accessibility** (khả năng truy cập) | Khả năng đọc và ghi dữ liệu hiệu quả. | Dịch vụ cần đọc các khối dữ liệu trên cụm. |
| **Transparency** (tính trong suốt) | Người dùng truy cập dữ liệu mà không cần biết vị trí lưu trữ vật lý. | Ứng dụng yêu cầu tệp qua tên logic. |
| **Availability** (tính sẵn sàng) | Hệ thống tiếp tục phục vụ và xử lý hỏng hóc, đồng thời hỗ trợ nhiều người dùng. | Một nút lỗi, dữ liệu còn bản sao ở nút khác. |
| **Curse of Dimensionality** (sự bùng nổ số chiều) | Khi số chiều tăng, thường cần nhiều mẫu hơn; nếu số mẫu hữu hạn, mô hình có thể kém chính xác. | Nhiều đặc trưng nhưng ít quan sát khiến việc học khó hơn. |
| **Sub-sampling** (lấy mẫu con) | Chọn một phần dữ liệu để giảm kích thước đầu vào. | Dùng tập con đại diện cho thử nghiệm ban đầu. |
| **Principal Component Analysis, PCA** (phân tích thành phần chính) | Biến đổi dữ liệu sang các trục mới để biểu diễn phần biến thiên bằng ít chiều hơn. | Chiếu nhiều đặc trưng tương quan sang số thành phần ít hơn. |
| **Feature extraction** (trích xuất đặc trưng) | Tạo biểu diễn đặc trưng mới từ dữ liệu ban đầu. | Chuyển văn bản thành các đặc trưng số. |
| **Feature selection** (chọn đặc trưng) | Chọn một tập con đặc trưng hữu ích từ những đặc trưng sẵn có. | Loại cột trùng lặp hoặc ít liên quan. |
| **Hadoop** | Nền tảng lưu trữ và xử lý phân tán, mở rộng bằng cách thêm máy chủ phổ thông. | HDFS lưu tệp và MapReduce xử lý trên cụm. |
| **HDFS** (Hadoop Distributed File System, hệ thống tệp phân tán Hadoop) | Hệ thống tệp phân tán, tối ưu cho tệp lớn, hỗ trợ phân quyền và thường theo kiểu ghi thêm, đọc nhiều lần. | Tệp trong cây thư mục như `/hust/soict/hello.txt`. |
| **NameNode** | Thành phần HDFS quản lý không gian tên, siêu dữ liệu và ánh xạ tệp tới các khối trên DataNode. | Trả lời vị trí các khối của một tệp. |
| **DataNode** | Thành phần HDFS lưu khối dữ liệu và thực hiện I/O trực tiếp với khối. | Phục vụ đọc một khối tệp. |
| **Chunk** (khối dữ liệu) | Phần dữ liệu lớn được tách ra để phân tán và lưu trữ. | Tài liệu khóa học nêu kích thước khối 64 MB. |
| **Replication** (nhân bản) | Lưu nhiều bản sao của khối trên các nút để tăng khả năng chịu lỗi. | Tài liệu khóa học nêu mỗi khối thường có 3 bản sao. |
| **MapReduce** | Mô hình lập trình xử lý dữ liệu phân tán bằng các pha Map và Reduce; không phải ngôn ngữ lập trình. | Đếm số lần xuất hiện của từng từ. |
| **Job** (công việc) | Một chương trình MapReduce được chia thành nhiều tác vụ độc lập. | Job tổng hợp doanh số theo nhân viên. |
| **Task** (tác vụ) | Đơn vị công việc nhỏ được lập lịch trên một nút của cụm. | Một tác vụ Map xử lý một phần đầu vào. |
| **Key-value pair** (cặp khóa–giá trị) | Biểu diễn dữ liệu MapReduce dùng ở đầu vào và đầu ra các hàm. | `(nhân_viên, doanh_số)`. |
| **Mapper** | Hàm hoặc tiến trình biến mỗi bản ghi đầu vào thành không, một hoặc nhiều cặp trung gian. | Phát `(Lan, 5)` từ bản ghi bán hàng. |
| **Shuffle and sort** (xáo trộn và sắp xếp) | Pha hệ thống gom và sắp xếp đầu ra Map theo khóa, rồi phân vùng cho Reducer. | Các giá trị cùng khóa được đưa về cùng Reducer. |
| **Reducer** | Hàm hoặc tiến trình nhận một khóa cùng các giá trị tương ứng để tổng hợp. | Cộng doanh số theo từng nhân viên. |
| **Hadoop Common** | Tập tiện ích hỗ trợ các thành phần Hadoop khác. | Thư viện và công cụ chung cho hệ thống. |
| **YARN** (Yet Another Resource Negotiator) | Thành phần quản lý tài nguyên như CPU, bộ nhớ và lập lịch ứng dụng trong cụm. | Cấp tài nguyên cho ứng dụng MapReduce. |
| **Apache Pig** | Giao diện xử lý dữ liệu cấp cao; Pig Latin được biên dịch thành công việc MapReduce, hữu ích cho join và biến đổi. | Mô tả luồng biến đổi dữ liệu bằng Pig Latin. |
| **Apache Hive** | Lớp trừu tượng kiểu SQL, dùng HiveQL và biên dịch truy vấn thành công việc xử lý trên cụm. | Truy vấn bảng bằng HiveQL. |
| **Apache HBase** | Cơ sở dữ liệu NoSQL phân tán lưu trên HDFS, hỗ trợ bảng rất lớn và ghi nhanh, không hỗ trợ SQL. | Lưu các bảng phân tán quy mô lớn. |
| **Apache Sqoop** | Công cụ chuyển dữ liệu giữa Hadoop và cơ sở dữ liệu quan hệ, hỗ trợ nhập và xuất. | Nhập bảng quan hệ vào Hadoop. |
| **Apache Kafka** | Hệ thống nhắn tin phân tán cho luồng dữ liệu, gồm log và giám sát. | Thu nhận sự kiện streaming. |
| **Apache Oozie** | Hệ thống lập lịch và quản lý luồng công việc Hadoop dưới dạng DAG. | Lập lịch một chuỗi tác vụ phụ thuộc nhau. |
| **Apache ZooKeeper** | Dịch vụ phối hợp phân tán, quản lý nhóm máy chủ, bầu chọn leader và giám sát hệ thống. | Theo dõi trạng thái các thành viên cụm. |
| **DAG** (đồ thị có hướng không chu trình) | Biểu diễn các bước công việc và hướng phụ thuộc giữa chúng. | Bước tổng hợp chạy sau bước nhập dữ liệu. |
| **OpenMP và MPI** | Các công nghệ lập trình song song, phân tán truyền thống được nêu cùng những giới hạn về độ phức tạp, mở rộng, chịu lỗi và chi phí. | Chia phép tính cho nhiều luồng hoặc tiến trình. |
| **Spark mini-batch** | Cách xử lý luồng theo các lô nhỏ trong hệ sinh thái Spark. | Xử lý sự kiện đến theo từng lô nhỏ. |
| **Apache Flink** | Nền tảng xử lý dữ liệu, được nêu như kiến trúc hiện đại cho xử lý dữ liệu lớn. | Xử lý luồng dữ liệu liên tục. |
| **BI** (business intelligence, trí tuệ doanh nghiệp) | Công cụ và hoạt động biến dữ liệu thành báo cáo hoặc thông tin hỗ trợ quyết định. | Báo cáo tổng hợp hoạt động kinh doanh. |

Ở tầng quản lý dữ liệu có trung tâm dữ liệu, điện toán đám mây, NoSQL, DBMS và lưu trữ mở rộng. Tầng nền tảng cung cấp Hadoop, công cụ lập trình và xử lý song song. Tầng phân tích dùng khoa học dữ liệu, học máy, kho dữ liệu và truy vấn hiệu quả. Tầng ứng dụng tạo báo cáo, BI, tìm kiếm văn bản và giúp đặt câu hỏi đúng.

Trong tích hợp dữ liệu, tính khả mở bao gồm xử lý nhiều định dạng và mô hình lược đồ, đồng thời phải giải quyết an ninh và quyền riêng tư. Với thuật toán phân tích, có thể giảm dữ liệu bằng lấy mẫu con, PCA, trích xuất hoặc chọn đặc trưng; cũng có thể song song hóa, như K-NN dựa trên MapReduce hoặc SVM mở rộng bằng chia để trị.

## 6. Ví dụ minh họa — làm mẫu từng bước 2–3 câu khó nhất trong đề (giải thích cách loại phương án sai).

**Câu khó về Shuffle & Sort:** Khi đầu ra Mapper có khóa `An` và `Bình` xen kẽ, mục tiêu của Shuffle & Sort là gom mọi giá trị của cùng một khóa về một Reducer. Phương án cho rằng Mapper tự tổng hợp toàn bộ dữ liệu là sai vì Mapper xử lý từng phần đầu vào; phương án cho rằng mỗi giá trị cùng khóa phải đến một Reducer khác cũng sai vì Reducer cần nhận nhóm giá trị để tổng hợp. Hệ thống chia nhóm theo partition và sắp xếp khóa trước khi đưa cho Reducer.

**Câu khó về NameNode và DataNode:** Nếu câu hỏi hỏi ai lưu khối dữ liệu và thực hiện I/O, chọn DataNode. NameNode giữ siêu dữ liệu và ánh xạ vị trí; nó không phải nơi ứng dụng đọc trực tiếp nội dung mọi khối. Nhầm vai trò thường dẫn tới đáp án sai dù cả hai đều là thành phần HDFS.

**Câu khó về số chiều:** Tăng số đặc trưng không tự động làm mô hình tốt hơn. Khi số mẫu không tăng tương ứng, không gian biểu diễn thưa hơn và việc học có thể khó hơn; do đó lựa chọn đặc trưng, PCA hoặc lấy mẫu con cần gắn với mục tiêu và dữ liệu, không phải thao tác mặc định.

## 7. Những lỗi thường gặp — các cặp khái niệm dễ nhầm trong module.

- **Volume** là lượng dữ liệu; **Velocity** là tốc độ dữ liệu được tạo và phân tích. Một hệ thống có nhiều dữ liệu không nhất thiết nhận dữ liệu với tốc độ cao.
- **Variety** nói về sự đa dạng định dạng; **Veracity** nói về độ tin cậy và chính xác. Dữ liệu đa dạng vẫn có thể sai hoặc thiếu.
- **Scalability** tập trung vào tăng năng lực theo quy mô; **Availability** tập trung vào khả năng tiếp tục phục vụ khi có lỗi hoặc nhiều người dùng.
- **NameNode** quản lý metadata và ánh xạ; **DataNode** lưu các khối và phục vụ I/O.
- **Map** phát sinh cặp trung gian; **Shuffle & Sort** gom theo khóa; **Reduce** xử lý toàn bộ giá trị của một khóa.
- **MapReduce** là mô hình lập trình, không phải ngôn ngữ. Pig Latin và HiveQL là ngôn ngữ cấp cao được biên dịch thành công việc xử lý.
- **HBase** là cơ sở dữ liệu NoSQL trên HDFS; HDFS là hệ thống tệp. HBase có thể hỗ trợ truy cập dữ liệu theo cấu trúc bảng, còn HDFS lưu tệp phân tán.
- **Sqoop** chuyển dữ liệu giữa Hadoop và cơ sở dữ liệu quan hệ; **Kafka** phục vụ nhắn tin dữ liệu streaming.
- **Oozie** lập lịch luồng công việc; **ZooKeeper** hỗ trợ phối hợp các dịch vụ phân tán.
- Giảm số chiều hoặc lấy mẫu không đồng nghĩa với tăng dữ liệu. Đây là các cách điều chỉnh đầu vào cho thuật toán, có thể làm mất thông tin nếu dùng thiếu cân nhắc.

## 8. Câu hỏi ôn tập — CHUYỂN HẾT các câu của nguồn sang khuôn chuẩn (giữ ý đề; dịch sang tiếng Việt nếu nguồn tiếng Anh; nếu đề có bảng/ đoạn code thì chép lại bảng/code vào đề). Nếu nguồn không có đáp án thì tự xác định đáp án đúng theo kiến thức chuẩn và nội dung module, giải thích rõ. Nếu nguồn thiếu phương án hay đề không đủ dữ kiện thì sửa cho trọn vẹn và ghi vào dòng KIEM-TRA. Sau đó bổ sung thêm 2–4 câu tự luận ngắn / đúng-sai để tổng ít nhất 12 câu. Nếu nguồn của bài không có câu hỏi nào (hoặc không có phần nguồn riêng), tự soạn ít nhất 12 câu bám sát NGỮ CẢNH MODULE: chỉ hỏi những gì ngữ cảnh đã nêu hoặc kiến thức chuẩn không tranh cãi, đa dạng (chọn một, chọn nhiều, đúng/sai, tình huống, tự luận ngắn), tuyệt đối không bịa số liệu.

### Câu 1

Đặc trưng nào của dữ liệu lớn nói về tốc độ tạo và phân tích dữ liệu?

A. Velocity  
B. Veracity  
C. Variety  
D. Value  

**Đáp án:** A. **Giải thích:** Velocity là tốc độ tạo và phân tích; Veracity là độ tin cậy, Variety là tính đa dạng, Value là giá trị.

### Câu 2

Tình huống nào minh họa rõ nhất cho tính trong suốt khi truy cập dữ liệu?

A. Người dùng phải biết chính xác máy chủ vật lý trước khi đọc tệp.  
B. Ứng dụng dùng tên tệp logic mà không cần biết tệp nằm trên nút nào.  
C. Mọi tệp được gom vào một máy duy nhất để tránh định vị.  
D. Hệ thống bỏ qua phân quyền để truy cập nhanh hơn.  

**Đáp án:** B. **Giải thích:** Tính trong suốt che vị trí lưu trữ vật lý khỏi người dùng cuối; A phủ định điều đó, còn C và D không phải định nghĩa của transparency.

### Câu 3

Chọn các vấn đề thuộc tính khả mở trong tích hợp dữ liệu (chọn nhiều).

A. Xử lý dữ liệu ở nhiều định dạng và mô hình lược đồ.  
B. Chỉ lưu dữ liệu có cấu trúc trong một định dạng duy nhất.  
C. Giải quyết an ninh và quyền riêng tư thông tin.  
D. Thay mọi hệ thống bằng một nút xử lý trung tâm.  

**Đáp án:** A, C. **Giải thích:** Tích hợp khả mở phải xử lý định dạng, mô hình khác nhau và cân nhắc an ninh, riêng tư; B và D làm hẹp hoặc tập trung hóa vấn đề.

### Câu 4

Đúng hay sai: Phát biểu sau đúng hay sai: Khi số chiều dữ liệu tăng mà số mẫu không tăng tương ứng, việc học có thể khó hơn và độ chính xác mô hình có thể giảm.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là hệ quả thường gặp của sự bùng nổ số chiều; tăng đặc trưng không đảm bảo mô hình tốt hơn.

### Câu 5

Thành phần nào của HDFS lưu các khối dữ liệu và thực hiện thao tác I/O trực tiếp?

A. YARN  
B. NameNode  
C. Hadoop Common  
D. DataNode  

**Đáp án:** D. **Giải thích:** DataNode lưu các khối và phục vụ I/O; NameNode quản lý namespace và metadata, YARN quản lý tài nguyên, Hadoop Common cung cấp tiện ích.

### Câu 6

Tài liệu khóa học nêu kích thước khối HDFS là 64 MB và mỗi khối thường được nhân bản 3 lần. Nếu một tệp được biểu diễn bằng một khối, tổng dung lượng các bản sao là bao nhiêu? (Tính tay, bỏ qua metadata và chi phí lưu trữ khác.)

A. 64 MB  
B. 128 MB  
C. 192 MB  
D. 256 MB  

**Đáp án:** C. **Giải thích:** Ba bản sao của khối 64 MB chiếm tổng cộng 3 × 64 = 192 MB tính tay; A chỉ tính một bản, B tính hai bản, D tương ứng bốn bản.

### Câu 7

Trong MapReduce, điều gì xảy ra ở pha Shuffle & Sort?

A. Đầu ra Map được gom và sắp xếp theo khóa rồi chia cho Reducer.  
B. Tệp nguồn được nhân bản trên mọi nút trong cụm.  
C. Mỗi Mapper tự nhận toàn bộ giá trị của tất cả khóa.  
D. YARN biến HiveQL thành câu lệnh SQL quan hệ.  

**Đáp án:** A. **Giải thích:** Shuffle & Sort phân nhóm đầu ra Map theo khóa và partition cho Reducer; các lựa chọn còn lại mô tả việc khác hoặc không đúng vai trò.

### Câu 8

Với dữ liệu bán hàng, Mapper phát các cặp `(nhân_viên, doanh_số)`. Reducer cần làm gì để cho ra tổng doanh số từng nhân viên?

A. Ghi từng cặp vào một tệp riêng mà không nhóm khóa.  
B. Cộng các giá trị đã nhận cho từng khóa nhân viên.  
C. Chỉ giữ bản ghi đầu tiên của mỗi nhân viên.  
D. Chuyển các khóa thành vị trí DataNode.  

**Đáp án:** B. **Giải thích:** Reducer nhận một khóa cùng các giá trị tương ứng và tổng hợp chúng; các đáp án khác không tính tổng theo nhân viên.

### Câu 9

Công cụ nào cung cấp giao diện truy vấn gần SQL thông qua HiveQL?

A. Apache Pig  
B. Apache Sqoop  
C. Apache Hive  
D. Apache ZooKeeper  

**Đáp án:** C. **Giải thích:** Hive dùng HiveQL và biên dịch truy vấn thành công việc xử lý trên cụm; Pig dùng Pig Latin, Sqoop chuyển dữ liệu, ZooKeeper phối hợp dịch vụ.

### Câu 10

Giả sử một nhóm cần nhập bảng từ cơ sở dữ liệu quan hệ vào Hadoop và sau đó xuất kết quả ngược lại. Công cụ nào phù hợp nhất?

A. Apache Kafka  
B. Apache Oozie  
C. Apache HBase  
D. Apache Sqoop  

**Đáp án:** D. **Giải thích:** Sqoop hỗ trợ nhập và xuất dữ liệu giữa Hadoop với cơ sở dữ liệu quan hệ; Kafka xử lý luồng thông điệp, Oozie lập lịch, HBase là cơ sở dữ liệu NoSQL.

### Câu 11

Đúng hay sai: Phát biểu sau đúng hay sai: MapReduce là một ngôn ngữ lập trình riêng, còn Mapper và Reducer chỉ là tên gọi cho các máy chủ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** MapReduce là mô hình lập trình; Map và Reduce là các hàm được thực thi bởi tiến trình Mapper và Reducer.

### Câu 12

Giả sử đội vận hành cần lập lịch chuỗi công việc Hadoop có phụ thuộc dạng đồ thị, đồng thời cần một dịch vụ bầu chọn leader cho các thành viên phân tán. Cặp công cụ nào khớp với hai nhu cầu theo thứ tự?

A. Oozie, rồi ZooKeeper  
B. ZooKeeper, rồi Oozie  
C. HBase, rồi Hive  
D. Kafka, rồi Sqoop  

**Đáp án:** A. **Giải thích:** Oozie quản lý luồng công việc dạng DAG; ZooKeeper hỗ trợ phối hợp phân tán và bầu chọn leader.

### Câu 13

Nêu vai trò khác nhau của NameNode và DataNode trong HDFS.

**Đáp án:** NameNode quản lý không gian tên, siêu dữ liệu và vị trí các khối. DataNode lưu các khối dữ liệu và thực hiện I/O trực tiếp với chúng.

### Câu 14

Kể tên hai cách thu nhỏ hoặc biến đổi đầu vào để thuật toán truyền thống xử lý dữ liệu nhiều chiều thuận lợi hơn.

**Đáp án:** Có thể dùng lấy mẫu con, PCA, trích xuất đặc trưng hoặc chọn đặc trưng. Việc chọn cách nào phụ thuộc mục tiêu phân tích và đặc điểm dữ liệu.

## 9. Tóm tắt kiến thức — 5–7 gạch đầu dòng.

- Dữ liệu lớn vượt quá khả năng xử lý hiệu quả của nền tảng truyền thống; 5V mô tả quy mô, tốc độ, đa dạng, độ tin cậy và giá trị.
- Tính khả mở bao gồm năng lực tăng theo quy mô, đọc ghi hiệu quả, truy cập trong suốt và tiếp tục phục vụ khi có lỗi.
- HDFS lưu tệp lớn dưới dạng các khối phân tán; NameNode quản lý metadata còn DataNode lưu khối.
- MapReduce xử lý cặp khóa–giá trị qua Map, Shuffle & Sort và Reduce; các tác vụ có thể thực thi phân tán độc lập.
- YARN quản lý tài nguyên, Hadoop Common cung cấp tiện ích; hệ sinh thái có công cụ truy vấn, truyền dữ liệu, nhắn tin, lập lịch và phối hợp.
- Nhiều chiều hơn thường đòi hỏi nhiều mẫu hơn; lấy mẫu, PCA, trích xuất hoặc chọn đặc trưng có thể giúp, nhưng cần cân nhắc mất thông tin.

## 10. Bài học tiếp theo — liên kết tới bài sau bằng đường dẫn đã cho (bài cuối khóa: không liên kết, nói bước tiếp theo gợi ý là thực hành một dự án dữ liệu đầu cuối và học sâu hơn về học máy).

Tiếp theo, học cách đánh giá độ ổn định của kết quả qua [Hold-out, cross-validation và bootstrap](../08-danh-gia/01-hold-out-cross-validation-va-bootstrap.md).
