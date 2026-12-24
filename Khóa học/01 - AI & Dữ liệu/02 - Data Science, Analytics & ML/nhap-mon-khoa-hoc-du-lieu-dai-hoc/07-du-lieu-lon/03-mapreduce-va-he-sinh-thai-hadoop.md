---
id: "nmkhdl--28"
title: "MapReduce và hệ sinh thái Hadoop"
description: "Giải thích luồng MapReduce, vận dụng vào bài toán tổng hợp và phân biệt vai trò các thành phần chính trong hệ sinh thái Hadoop."
order: 3
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "du-lieu-lon", "mapreduce", "hadoop"]
objectives:
  - "Giải thích được vai trò của Map, Shuffle & Sort và Reduce trong một job."
  - "Mô phỏng bằng tay cách tổng hợp dữ liệu theo cặp khóa–giá trị."
  - "So sánh được vai trò của Pig, Hive, HBase, Sqoop, Kafka, Oozie, ZooKeeper và YARN."
  - "Nhận diện được giới hạn của MapReduce và lựa chọn thành phần phù hợp với nhu cầu."
prerequisites:
  - "Hadoop và HDFS"
assessment: true
---

# MapReduce và hệ sinh thái Hadoop

> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách một job MapReduce biến dữ liệu đầu vào thành kết quả tổng hợp qua Map, Shuffle & Sort và Reduce. Bạn cũng sẽ phân biệt các công cụ Hadoop theo vai trò để chọn đúng thành phần cho từng nhu cầu.

## 1. Tổng quan

Khi dữ liệu lớn nằm rải trên nhiều máy, một chương trình đơn chạy trên một máy có thể không đủ bộ nhớ hoặc thời gian. **MapReduce** là mô hình lập trình phân tán giúp chia việc xử lý thành các tác vụ, đưa tính toán đến gần dữ liệu và tổng hợp kết quả. Mô hình này là một phần quan trọng trong lịch sử và hệ sinh thái Hadoop, bên cạnh HDFS đã được giới thiệu trong [Hadoop và HDFS](./02-hadoop-va-hdfs.md). Bài học tập trung vào luồng xử lý và chức năng của các công cụ liên quan, không đi sâu cấu hình cụm.

## 2. Mục tiêu học tập

- [ ] Giải thích được vai trò của Map, Shuffle & Sort và Reduce trong một job.
- [ ] Mô phỏng bằng tay cách tổng hợp dữ liệu theo cặp khóa–giá trị.
- [ ] So sánh được vai trò của Pig, Hive, HBase, Sqoop, Kafka, Oozie, ZooKeeper và YARN.
- [ ] Nhận diện được giới hạn của MapReduce và lựa chọn thành phần phù hợp với nhu cầu.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Hadoop và HDFS](./02-hadoop-va-hdfs.md), giới thiệu hệ thống tệp phân tán HDFS. Hãy nhớ rằng dữ liệu có thể được chia thành các phần và lưu trên nhiều máy. Hai khái niệm cần có là **cặp khóa–giá trị** (key–value pair), dạng biểu diễn gồm một khóa để phân nhóm và một giá trị đi kèm, cùng **cụm** (cluster), tập hợp các máy phối hợp xử lý.

## 4. Thử đoán trước

1. Nếu nhiều máy đọc những phần dữ liệu khác nhau, làm cách nào để các giá trị cùng một nhân viên được cộng chung?
2. Công cụ nào phù hợp hơn để truy vấn dữ liệu bằng cú pháp gần SQL: HBase hay Hive?
3. Vì sao không thể xem Kafka như một công cụ lập lịch job Hadoop?

## 5. Kiến thức cốt lõi

### 5.1. MapReduce là gì?

**MapReduce** là mô hình lập trình để xử lý dữ liệu phân tán, được Google đề xuất. Đây không phải một ngôn ngữ lập trình riêng: người viết cài đặt logic theo mô hình, còn hệ thống thực thi và phân phối công việc. Trong Hadoop, MapReduce từng là mô thức xử lý mặc định và được dùng rộng rãi để phân tích dữ liệu lớn.

Mô hình có ba ưu điểm thường được nhắc đến. **Đơn giản** vì người viết tập trung vào logic biến đổi và tổng hợp. **Linh hoạt** vì có thể dùng cho nhiều tác vụ xử lý dữ liệu. **Khả mở** vì có thể phân phối công việc trên nhiều node, kể cả cụm có hàng nghìn node theo mô tả trong tài liệu khóa học. Khả năng thực tế còn phụ thuộc cách thiết kế, dữ liệu, cấu hình và phần cứng.

### 5.2. Job và các task

Một chương trình MapReduce được gửi chạy như một **job** (công việc). Job được chia thành nhiều **task** (tác vụ) độc lập, phân phối trên các node có dữ liệu tương ứng. Nhiều task có thể xử lý song song. Chúng thường không phải trao đổi liên tục hay đồng bộ từng bước với nhau; việc nhóm dữ liệu theo khóa tạo ranh giới để giai đoạn sau xử lý.

Hạn chế truyền dữ liệu giữa node có thể cải thiện hiệu suất. Hadoop cố gắng đưa mã tới nơi có dữ liệu, thay vì chuyển toàn bộ dữ liệu về một máy để tính. Tuy vậy, giai đoạn Shuffle vẫn cần truyền dữ liệu trung gian giữa các node khi cần gom cùng khóa.

Dữ liệu thường được đọc từ HDFS. Chương trình được phân phối để thực thi tại các node phù hợp. Số tác vụ Map thường gắn với cách dữ liệu đầu vào được chia thành các **input split** (phần đầu vào logic); cách chia này thường liên quan đến kích thước dữ liệu, nhưng không đồng nghĩa cứng nhắc với số khối lưu trữ HDFS.

### 5.3. Ba giai đoạn xử lý

Các hàm **Map** và **Reduce** nhận, phát ra cặp khóa–giá trị. Hàm Map có thể tạo không, một hoặc nhiều bản ghi trung gian cho mỗi bản ghi đầu vào. Sau đó Hadoop sắp xếp và phân nhóm dữ liệu theo khóa, rồi gửi mỗi partition tới Reducer tương ứng. Tất cả giá trị của cùng một khóa được xử lý bởi một Reducer duy nhất trong job.

```mermaid
flowchart LR
A["Dữ liệu đầu vào"] --> B["Map: phát cặp trung gian"]
B --> C["Shuffle & Sort: nhóm theo khóa"]
C --> D["Reduce: tổng hợp giá trị"]
D --> E["Kết quả"]
```

**Shuffle & Sort** là giai đoạn hệ thống gom và sắp xếp đầu ra Map theo khóa, đồng thời chuyển các nhóm đến partition tương ứng. Mỗi partition là đầu vào của một Reducer. Reducer xử lý lần lượt từng khóa với toàn bộ các giá trị gắn với khóa đó.

| Giai đoạn | Đầu vào | Công việc chính | Đầu ra |
|---|---|---|---|
| Map | Bản ghi đầu vào dạng khóa–giá trị | Biến đổi từng bản ghi thành 0 hoặc nhiều cặp trung gian | Cặp khóa–giá trị trung gian |
| Shuffle & Sort | Các cặp trung gian từ Mapper | Phân vùng, chuyển, sắp xếp và nhóm theo khóa | Nhóm khóa cùng danh sách giá trị |
| Reduce | Nhóm khóa và các giá trị tương ứng | Tính toán trên từng nhóm | Kết quả khóa–giá trị |

### 5.4. Công cụ truy vấn và biến đổi dữ liệu

**Apache Pig** cung cấp giao diện xử lý dữ liệu ở mức cao hơn, hữu ích cho các phép nối (join) và biến đổi (transformation). Ngôn ngữ Pig Latin được biên dịch thành job để chạy trên cụm Hadoop. **Apache Hive** cung cấp lớp trừu tượng kiểu SQL qua **HiveQL**; truy vấn HiveQL có thể được biên dịch thành job phân tán.

### 5.5. Lưu trữ, chuyển dữ liệu và luồng sự kiện

**Apache HBase** là cơ sở dữ liệu NoSQL phân tán, lưu trữ trên HDFS và hướng tới bảng rất lớn, có thể ở quy mô TB hoặc PB theo tài liệu khóa học. HBase hỗ trợ tốc độ ghi cao trong các trường hợp phù hợp nhưng không phải cơ sở dữ liệu SQL truyền thống. **Apache Sqoop** là công cụ chuyển dữ liệu giữa Hadoop và cơ sở dữ liệu quan hệ, hỗ trợ import và export, trong mô tả truyền thống thông qua MapReduce jobs.

**Apache Kafka** là hệ thống nhắn tin phân tán cho dữ liệu streaming, chẳng hạn log và dữ liệu giám sát. Nó hỗ trợ luồng sự kiện gần thời gian thực. Kafka không nên bị nhầm với bước Reduce: một bên vận chuyển/tiếp nhận luồng sự kiện, bên kia là hàm tổng hợp trong job MapReduce.

### 5.6. Điều phối, phối hợp và tài nguyên

**Apache Oozie** là hệ thống lập lịch và quản lý luồng công việc Hadoop. Luồng có thể được biểu diễn bằng **DAG** (đồ thị có hướng không chu trình), thể hiện công việc nào cần hoàn tất trước công việc nào. **Apache ZooKeeper** cung cấp chức năng phối hợp phân tán như quản lý nhóm máy chủ, bầu chọn leader và giám sát hệ thống.

**YARN** (Yet Another Resource Negotiator) quản lý tài nguyên cụm như bộ nhớ và CPU. Nó hỗ trợ chạy MapReduce cùng các ứng dụng khác trên một cụm. Có thể hình dung Oozie quyết định trình tự job, còn YARN phân bổ tài nguyên để ứng dụng chạy; ZooKeeper hỗ trợ phối hợp các dịch vụ phân tán.

## 6. Giải thích chi tiết

Điểm mấu chốt của MapReduce là chuyển bài toán thành hai phép biến đổi: Map tạo khóa để xác định nhóm, Reduce tính toán trên từng nhóm. Chẳng hạn, tổng doanh số theo nhân viên cần Map phát tên nhân viên làm khóa và doanh số làm giá trị. Shuffle & Sort đảm bảo các giá trị của cùng tên đến một Reducer, nơi có thể cộng chúng.

MapReduce phù hợp với xử lý theo lô (batch) trên lượng dữ liệu lớn, nhất là khi công việc có thể chia nhỏ và kết quả trung gian có thể gom theo khóa. Nó không tự động làm mọi tác vụ nhanh hơn. Việc ghi/đọc trung gian và Shuffle có chi phí; truy vấn tương tác cần phản hồi nhanh hay thuật toán lặp đi lặp lại có thể không phù hợp với cách chạy MapReduce truyền thống.

> [!TIP] Chọn khóa
> Hãy chọn khóa theo đơn vị kết quả cần có. Muốn tổng doanh số theo nhân viên thì dùng mã hoặc tên nhân viên làm khóa; muốn tổng theo ngày thì dùng ngày.

> [!WARNING] Shuffle tốn kém
> Nếu Map phát ra quá nhiều dữ liệu trung gian, Shuffle phải chuyển và sắp xếp nhiều dữ liệu. Tối ưu Map để loại bỏ bản ghi không cần thiết hoặc tổng hợp cục bộ khi thích hợp có thể giảm lượng phải chuyển.

> [!NOTE] Hệ sinh thái thay đổi
> MapReduce từng là cách thực thi mặc định trong Hadoop. Các ghi chú công cụ như Pig, Hive và Sqoop phản ánh cách tích hợp truyền thống; các phiên bản và môi trường hiện nay có thể dùng engine hay cách tích hợp khác. Hãy kiểm tra khả năng của môi trường triển khai cụ thể.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> HiveQL giống SQL nhưng Hive là lớp truy vấn dữ liệu, không phải cơ sở dữ liệu quan hệ có mọi đặc tính của SQL. HBase có thể được truy vấn bằng API hoặc các lớp tích hợp, nhưng bản thân nó không hỗ trợ SQL truyền thống. Ngoài ra, Map task được xác định theo input split chứ không nhất thiết bằng đúng số khối HDFS; các công cụ như Hive cũng không phải lúc nào hiện nay cũng biên dịch riêng thành MapReduce.

## 7. Ví dụ minh họa

Giả sử cửa hàng lưu các dòng bán hàng gồm nhân viên và doanh số: (An, 5), (Bình, 3), (An, 7), (Bình, 4). Mục tiêu là tính tổng doanh số theo nhân viên.

1. **Chọn khóa.** Dùng tên nhân viên làm khóa vì kết quả cần nhóm theo người.
2. **Map.** Mỗi dòng phát một cặp: (An, 5), (Bình, 3), (An, 7), (Bình, 4). Trong thực tế, các dòng có thể được xử lý bởi nhiều Mapper độc lập.
3. **Shuffle & Sort.** Hadoop gom thành An → [5, 7] và Bình → [3, 4], rồi chuyển mỗi nhóm tới Reducer thích hợp.
4. **Reduce.** Reducer cộng từng danh sách: An có $5 + 7 = 12$; Bình có $3 + 4 = 7$. Đây là kết quả tính tay từ dữ liệu minh họa.

Tách các giai đoạn giúp kiểm tra lỗi: nếu tổng sai, có thể kiểm tra Map đã tạo đúng khóa chưa, dữ liệu đã nhóm đúng chưa, hoặc hàm Reduce đã cộng đủ giá trị chưa.

## 8. Thực hành

Dữ liệu đơn hàng có dạng (mã mặt hàng, số lượng): (Gạo, 2), (Trà, 1), (Gạo, 3), (Trà, 4). Hãy mô tả đầu ra Map, các nhóm sau Shuffle & Sort và kết quả Reduce để tính tổng số lượng mỗi mặt hàng.

- [ ] Chọn khóa phù hợp với yêu cầu.
- [ ] Viết đủ cặp trung gian do Map tạo ra.
- [ ] Gom các giá trị theo khóa.
- [ ] Cộng từng nhóm và giải thích vì sao mỗi khóa được xử lý cùng nhau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Map phát (Gạo, 2), (Trà, 1), (Gạo, 3), (Trà, 4). Shuffle & Sort tạo Gạo → [2, 3] và Trà → [1, 4]. Reduce cộng từng nhóm, cho kết quả Gạo → 5 và Trà → 5. Mã mặt hàng là khóa vì kết quả cần tổng theo mặt hàng.

</details>

## 9. Những lỗi thường gặp

- **Nhầm MapReduce với ngôn ngữ lập trình** — đây là mô hình lập trình; nó có thể được triển khai bằng API/ngôn ngữ khác nhau.
- **Nhầm Shuffle & Sort với Reduce** — Shuffle & Sort nhóm và chuyển dữ liệu; Reduce áp dụng phép tính lên các nhóm.
- **Nhầm HBase với Hive** — HBase là kho dữ liệu NoSQL phân tán; Hive là lớp truy vấn kiểu SQL.
- **Nhầm YARN với Oozie** — YARN quản lý tài nguyên chạy ứng dụng; Oozie lập lịch và điều phối thứ tự luồng công việc.

## 10. Giải thích bằng lời của bạn

1. MapReduce giải quyết vấn đề gì khi dữ liệu nằm trên nhiều máy?
2. Vì sao Shuffle & Sort cần nhóm các bản ghi có cùng khóa?
3. Hãy phân biệt vai trò của Hive, HBase và Kafka bằng một câu cho mỗi công cụ.
4. Nêu một giới hạn khiến MapReduce không phù hợp với một số tác vụ.

## 11. Câu hỏi ôn tập

### Câu 1

MapReduce được mô tả chính xác nhất như thế nào?

A. Một mô hình lập trình xử lý phân tán  
B. Một ngôn ngữ truy vấn chỉ dành cho HDFS  
C. Một cơ sở dữ liệu quan hệ phân cụm  
D. Một giao thức truyền tin cho thiết bị mạng  

**Đáp án:** A. **Giải thích:** MapReduce là mô hình lập trình phân tán; nó không phải ngôn ngữ truy vấn, cơ sở dữ liệu hay giao thức truyền tin.

### Câu 2

Một bản ghi đầu vào được Mapper xử lý như thế nào?

A. Luôn phải tạo đúng một cặp đầu ra  
B. Có thể tạo không, một hoặc nhiều cặp trung gian  
C. Phải tự gửi dữ liệu trực tiếp đến mọi Reducer  
D. Chỉ được đổi giá trị, không được tạo khóa  

**Đáp án:** B. **Giải thích:** Mapper có thể phát 0 hoặc nhiều cặp khóa–giá trị tùy logic; việc phân nhóm và chuyển đến Reducer thuộc luồng xử lý Hadoop.

### Câu 3

Trong bài toán tính tổng doanh số theo nhân viên, Shuffle & Sort làm nhiệm vụ nào?

A. Cấp phát CPU cho cụm  
B. Chuyển dữ liệu từ cơ sở dữ liệu quan hệ vào HDFS  
C. Gom các giá trị có cùng khóa và chuyển nhóm tới Reducer  
D. Lập lịch giờ bắt đầu của job tiếp theo  

**Đáp án:** C. **Giải thích:** Shuffle & Sort phân vùng, sắp xếp và nhóm theo khóa để Reducer xử lý; các lựa chọn còn lại lần lượt gần với YARN, Sqoop và Oozie.

### Câu 4

Công cụ nào cung cấp giao diện truy vấn gần SQL thông qua HiveQL?

A. HBase  
B. Kafka  
C. ZooKeeper  
D. Hive  

**Đáp án:** D. **Giải thích:** Hive cung cấp lớp truy vấn kiểu SQL bằng HiveQL; HBase là NoSQL, Kafka xử lý luồng sự kiện, còn ZooKeeper hỗ trợ phối hợp phân tán.

### Câu 5

(chọn nhiều) Cặp công cụ và vai trò nào được ghép đúng?

A. YARN — quản lý tài nguyên như bộ nhớ và CPU  
B. Oozie — lưu trữ bảng NoSQL kích thước lớn trên HDFS  
C. Kafka — hệ thống nhắn tin phân tán cho dữ liệu streaming  
D. ZooKeeper — hỗ trợ bầu chọn leader và phối hợp phân tán  

**Đáp án:** A, C, D. **Giải thích:** YARN quản lý tài nguyên, Kafka vận chuyển luồng sự kiện và ZooKeeper phối hợp dịch vụ; lưu trữ NoSQL là vai trò gần với HBase, không phải Oozie.

### Câu 6

Đúng hay sai: Trong một job MapReduce, mọi giá trị có cùng khóa được gửi tới cùng một Reducer để xử lý.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Việc phân vùng bảo đảm các bản ghi cùng khóa đi tới một Reducer, nơi hàm Reduce xử lý khóa cùng các giá trị tương ứng.

### Câu 7

Giả sử một nhóm phân tích cần lập lịch các job theo thứ tự phụ thuộc, còn cụm cần chia CPU và bộ nhớ cho các ứng dụng. Hãy nêu công cụ phù hợp cho từng nhu cầu và giải thích ngắn.

**Đáp án:** Oozie phù hợp để lập lịch và quản lý luồng job theo DAG; YARN quản lý, phân bổ tài nguyên như CPU và bộ nhớ cho các ứng dụng trên cụm.

## 12. Tóm tắt kiến thức

- MapReduce là mô hình lập trình phân tán, xử lý một job bằng nhiều task độc lập.
- Map tạo cặp khóa–giá trị trung gian; Shuffle & Sort nhóm theo khóa; Reduce tổng hợp từng nhóm.
- Pig và Hive cung cấp cách xử lý/truy vấn mức cao; HBase lưu trữ NoSQL; Sqoop chuyển dữ liệu quan hệ.
- Kafka phục vụ dữ liệu streaming; Oozie điều phối workflow; ZooKeeper phối hợp dịch vụ; YARN quản lý tài nguyên.
- MapReduce phù hợp với xử lý theo lô có thể chia nhỏ, nhưng Shuffle và xử lý lặp có thể tạo chi phí đáng kể.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- MapReduce: Simplified Data Processing on Large Clusters
- Hadoop MapReduce
- Apache Hadoop YARN
- Apache Hive, Apache HBase, Apache Kafka, Apache ZooKeeper

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Phân tích dữ liệu lớn](./04-on-tap-phan-tich-du-lieu-lon.md) để củng cố cách phân biệt lưu trữ, xử lý phân tán và các thành phần trong hệ sinh thái Hadoop.
