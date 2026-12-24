---
id: "ibm-ml--18"
title: "Giảm chiều bằng PCA, t-SNE, UMAP và tạo đặc trưng"
description: "Giải thích và vận dụng PCA, t-SNE, UMAP cùng phân cụm để giảm chiều, trực quan hóa và tạo đặc trưng phù hợp."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "giam-chieu", "tao-dac-trung"]
objectives:
  - "Giải thích mục tiêu và lợi ích của giảm chiều, phân cụm và tạo đặc trưng."
  - "So sánh PCA, t-SNE và UMAP theo cấu trúc được giữ lại, tốc độ và giới hạn."
  - "Mô tả cách kết hợp giảm chiều, phân cụm và trực quan hóa dữ liệu."
  - "Vận dụng phân cụm đặc trưng để chọn đại diện và nhận diện rủi ro của cách làm."
prerequisites:
  - "DBSCAN và HDBSCAN"
assessment: true
---

# Giảm chiều bằng PCA, t-SNE, UMAP và tạo đặc trưng

> [!SUMMARY] Tóm tắt nhanh
> Giảm chiều giúp biểu diễn dữ liệu bằng ít biến hơn; phân cụm tìm nhóm tương tự, còn tạo đặc trưng biến dữ liệu thành đầu vào hữu ích hơn. Bài học so sánh PCA, t-SNE và UMAP, rồi chỉ ra cách phối hợp chúng có kiểm soát.

## 1. Tổng quan

Các thuật toán học máy thường dùng khoảng cách hoặc cần xử lý nhiều cột đầu vào. Khi dữ liệu có quá nhiều chiều, khoảng cách trở nên kém hữu ích, tính toán nặng và khó nhìn thấy cấu trúc. Giảm chiều có thể tạo biểu diễn ngắn gọn hơn; phân cụm và kỹ thuật tạo đặc trưng bổ trợ bằng cách tìm cấu trúc hoặc tạo đầu vào mới. Sau khi học phân cụm ở [DBSCAN và HDBSCAN](./03-dbscan-va-hdbscan.md), bài này mở rộng sang cách biểu diễn dữ liệu và các giới hạn khi diễn giải biểu đồ hai chiều.

## 2. Mục tiêu học tập

- [ ] Giải thích mục tiêu và lợi ích của giảm chiều, phân cụm và tạo đặc trưng.
- [ ] So sánh PCA, t-SNE và UMAP theo cấu trúc được giữ lại, tốc độ và giới hạn.
- [ ] Mô tả cách kết hợp giảm chiều, phân cụm và trực quan hóa dữ liệu.
- [ ] Vận dụng phân cụm đặc trưng để chọn đại diện và nhận diện rủi ro của cách làm.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ rằng phân cụm gom các điểm tương tự vào cùng nhóm, còn DBSCAN và HDBSCAN có thể nhận diện vùng mật độ và điểm nhiễu. Dữ liệu thường được tổ chức thành hàng là quan sát, cột là đặc trưng; thang đo khác nhau có thể làm khoảng cách bị chi phối bởi một số cột.

## 4. Thử đoán trước

1. Nếu một bảng có hàng trăm cột, điều gì có thể khiến khoảng cách giữa hai hàng khó diễn giải?
2. PCA và t-SNE có nhất thiết giữ cùng một loại quan hệ giữa các điểm không?
3. Nếu ba cột đo gần như cùng một hiện tượng, ta có thể xử lý chúng thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Ba kỹ thuật và vai trò

**Clustering** (phân cụm) chia các điểm dữ liệu thành nhóm sao cho điểm trong cùng cụm tương đồng hơn điểm ở cụm khác. **Dimension reduction** (giảm chiều) biến dữ liệu thành biểu diễn có ít chiều hơn, cố gắng giữ thông tin quan trọng cho mục tiêu sử dụng. **Feature engineering** (kỹ thuật tạo đặc trưng) tạo, biến đổi hoặc chọn đặc trưng để đầu vào hữu ích hơn.

Ba việc có thể hỗ trợ nhau: giảm chiều có thể làm nhẹ phép tính khoảng cách trước khi phân cụm; phân cụm các đặc trưng tương tự có thể gợi ý cột đại diện; và phép chiếu xuống 2D/3D giúp quan sát cấu trúc. Không có bước nào tự động bảo đảm mô hình chính xác hơn hoặc dễ giải thích hơn.

### 5.2. Vì sao giảm chiều

Giảm chiều làm dữ liệu gọn hơn, có thể rút ngắn thời gian huấn luyện và cho phép vẽ dữ liệu vốn có nhiều hơn ba chiều. Nó cũng có thể giảm ảnh hưởng của nhiễu và giúp tránh một phần **curse of dimensionality** (lời nguyền số chiều): khi số chiều tăng, dữ liệu thưa hơn và khoảng cách khó phân biệt. Đây là vấn đề có thể gây khó cho K-Means, DBSCAN và các phương pháp dựa trên khoảng cách.

Giảm chiều không đồng nghĩa giữ nguyên toàn bộ thông tin. Ta chấp nhận mất một phần chi tiết để giữ phần phù hợp với mục tiêu. Nếu bỏ nhầm chiều chứa tín hiệu quan trọng, kết quả phân cụm hoặc dự đoán có thể kém đi.

### 5.3. So sánh PCA, t-SNE và UMAP

**PCA** (phân tích thành phần chính) là phương pháp tuyến tính. Nó tạo các thành phần chính không tương quan, sắp theo lượng phương sai được giải thích giảm dần. PCA hữu ích khi cấu trúc quan trọng gần tuyến tính, đồng thời thường phù hợp để nén dữ liệu trước mô hình khác.

**t-SNE** (t-distributed stochastic neighbor embedding) là phương pháp phi tuyến thường dùng để trực quan hóa dữ liệu nhiều chiều như ảnh hoặc văn bản. Nó cố gắng giữ các láng giềng gần nhau trong biểu diễn thấp chiều. Khoảng cách giữa các cụm xa nhau và kích thước cụm trên bản đồ không nên được đọc như đại lượng toàn cục đáng tin cậy. Kết quả nhạy với siêu tham số và việc mở rộng cho dữ liệu lớn có thể khó.

**UMAP** (uniform manifold approximation and projection) là phương pháp phi tuyến dựa trên ý tưởng đa tạp. Nó thường bảo toàn cấu trúc cục bộ và có thể giữ một phần cấu trúc toàn cục; trong nhiều tình huống thực tế, nó hiệu quả hơn t-SNE. Kết quả vẫn phụ thuộc dữ liệu, siêu tham số và cách triển khai.

| Phương pháp | Thường giữ hoặc phục vụ | Ưu điểm | Giới hạn |
|---|---|---|---|
| PCA | Phương sai theo các hướng tuyến tính | Đơn giản, thường nhanh, hữu ích khi quan hệ gần tuyến tính | Khó biểu diễn cấu trúc phi tuyến phức tạp |
| t-SNE | Láng giềng cục bộ, chủ yếu để nhìn cụm | Trực quan hóa cấu trúc cục bộ rõ | Nhạy siêu tham số, có thể chậm; không nên suy ra khoảng cách toàn cục |
| UMAP | Láng giềng cục bộ và một phần cấu trúc toàn cục | Thường nhanh, hiệu quả trong trực quan hóa | Có thể cần tinh chỉnh; hình dạng bản đồ không phải chân lý duy nhất |

### 5.4. Phân cụm và tạo đặc trưng

Một cách dùng phổ biến là giảm chiều rồi chạy phân cụm trên biểu diễn mới. Điều này giảm số khoảng cách cần tính và có thể loại bớt nhiễu. Tuy nhiên, giảm chiều trước khi phân cụm cũng có thể làm mất ranh giới nhóm. Cần kiểm tra kết quả trong biểu diễn phù hợp và không coi biểu đồ đẹp là bằng chứng duy nhất về chất lượng.

Khi phân cụm đặc trưng, ta xem mỗi cột như một đối tượng cần nhóm. Nếu cột 1–3 có phân phối hoặc biến thiên tương tự, chúng có thể dư thừa; phân cụm thành ba nhóm trong ví dụ có năm đặc trưng, rồi chọn một đại diện từ nhóm chứa cột 1–3, sẽ giảm số đầu vào. Cách này đòi hỏi chuyển vị ma trận để mỗi đặc trưng trở thành một điểm, đồng thời chuẩn hóa hoặc định nghĩa độ tương tự phù hợp. K-Means mặc định không tự biết cột nào tương tự theo ý nghĩa nghiệp vụ.

### 5.5. Quy trình tổng quát

```mermaid
flowchart LR
A["Dữ liệu nhiều chiều"] --> B["Tiền xử lý và cân nhắc chuẩn hóa"]
B --> C["Chọn PCA, t-SNE hoặc UMAP"]
C --> D["Biểu diễn ít chiều"]
D --> E["Trực quan hóa hoặc phân cụm"]
E --> F["Kiểm tra ý nghĩa và giới hạn"]
```

## 6. Giải thích chi tiết

Trong PCA, mỗi thành phần chính là tổ hợp tuyến tính của các đặc trưng ban đầu. Thành phần thứ nhất hướng theo chiều có phương sai lớn nhất; các thành phần tiếp theo lần lượt giải thích phần phương sai còn lại và vuông góc với thành phần trước. Phương sai lớn không luôn đồng nghĩa với ý nghĩa dự đoán: một biến nhiễu có biên độ lớn vẫn có thể chi phối phép chiếu. Vì vậy cần cân nhắc chuẩn hóa khi các cột dùng đơn vị khác nhau.

> [!TIP] Chọn theo mục tiêu
> Dùng PCA khi cần nén tuyến tính hoặc đầu vào gọn cho bước tiếp theo. Dùng t-SNE hay UMAP chủ yếu để khám phá và trực quan hóa cấu trúc phi tuyến. Chọn phương pháp theo nhiệm vụ, không theo hình vẽ hấp dẫn nhất.

> [!WARNING] Cẩn thận với biểu đồ
> Cụm tách rời trên biểu đồ 2D không chứng minh rằng dữ liệu gốc có các cụm tách rời tương ứng. t-SNE đặc biệt ưu tiên quan hệ láng giềng; các khoảng cách xa trên bản đồ có thể gây hiểu nhầm.

Trong một ví dụ nhận diện khuôn mặt, tài liệu khóa học mô tả tập gồm 966 khuôn mặt chưa gán nhãn, PCA trích xuất 150 **eigenfaces** (các thành phần chính biểu diễn mẫu biến thiên khuôn mặt), rồi chiếu khuôn mặt vào không gian đặc trưng đó. Sau đó dùng SVM để dự đoán danh tính; kết quả được ghi là nhận diện chính xác 12 khuôn mặt và giảm tải tính toán đáng kể. Con số này mô tả ví dụ trong tài liệu khóa học, không phải cam kết hiệu năng chung. Với bài toán dự đoán danh tính, nhãn danh tính cần có để huấn luyện SVM; dữ liệu chưa gán nhãn có thể là bước dữ liệu ban đầu, nhưng không tự cung cấp nhãn cho mô hình có giám sát.

> [!NOTE] Chọn cột đại diện
> Các cột có phân phối giống nhau chưa chắc đo cùng một khái niệm. Trước khi bỏ cột, xem xét tương quan, đơn vị đo, ý nghĩa nghiệp vụ và tác động lên mô hình. Phân cụm đặc trưng là gợi ý chọn lọc, không phải quy tắc tự động.

Tạo đặc trưng và giảm chiều cũng khác nhau. Chọn một cột đại diện giữ nguyên một biến gốc; PCA tạo biến mới là tổ hợp của nhiều cột. Biến PCA thường khó diễn giải trực tiếp hơn tên cột ban đầu. Cả hai có thể giảm đầu vào dư thừa nhưng cân bằng khác nhau giữa gọn nhẹ và khả năng giải thích.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> UMAP không bảo đảm giữ tốt cấu trúc toàn cục trong mọi dữ liệu; mức độ bảo toàn phụ thuộc dữ liệu và cấu hình. Phân cụm các cột cần biểu diễn đặc trưng thành đối tượng và chọn thước đo phù hợp. Tập khuôn mặt chưa gán nhãn không đủ để huấn luyện SVM dự đoán danh tính nếu không có nhãn mục tiêu.

## 7. Ví dụ minh họa

Giả sử một cửa hàng có dữ liệu khách hàng với 20 đặc trưng, trong đó số lần mua, số đơn và tổng số sản phẩm có thể cùng phản ánh mức độ hoạt động. Nhóm muốn quan sát cấu trúc khách hàng và tạo đầu vào gọn hơn.

1. Kiểm tra dữ liệu: xác định đơn vị, giá trị thiếu và thang đo. Chuẩn hóa các cột phù hợp để cột có đơn vị lớn không áp đảo khoảng cách.
2. Nếu cần biểu diễn tuyến tính gọn cho mô hình tiếp theo, thử PCA và xem lượng phương sai được giữ ở số thành phần đã chọn. Nếu mục tiêu trước mắt chỉ là bản đồ khám phá phi tuyến, so sánh UMAP hoặc t-SNE.
3. Chiếu dữ liệu xuống hai chiều để vẽ scatter plot. Màu có thể biểu thị nhãn đã biết hoặc cụm được tạo sau đó; không diễn giải trục của bản đồ t-SNE như biến có ý nghĩa đời thực.
4. Nếu muốn chọn đại diện trong ba cột hoạt động, chuyển ma trận để mỗi cột là một đối tượng, biểu diễn các cột bằng số đo tương thích, rồi phân cụm. Chọn cột đại diện và kiểm tra xem mô hình còn giữ được tín hiệu cần thiết.
5. So sánh kết quả với quy trình ban đầu. Lý do: giảm chiều hoặc bỏ cột chỉ hữu ích khi tiết kiệm được độ phức tạp mà không làm mất tín hiệu quan trọng.

Tính tay: nếu giữ một cột đại diện thay cho ba cột tương tự, số cột trong nhóm đó giảm từ 3 xuống 1, tức giảm 2 cột. Đây chỉ là phép đếm, không phải kết quả đo hiệu năng.

## 8. Thực hành

Một bộ dữ liệu có năm cột. Cột 1, 2 và 3 có phân phối tương tự; cột 4 và 5 mang thông tin khác. Hãy viết kế hoạch ngắn để trực quan hóa, giảm dư thừa và kiểm tra rủi ro.

- [ ] Nêu phương pháp phù hợp nếu mục tiêu là nén tuyến tính cho mô hình sau.
- [ ] Nêu một phương pháp phù hợp để xem cấu trúc phi tuyến trên biểu đồ 2D.
- [ ] Mô tả cách phân cụm cột và điều kiện trước khi chọn đại diện.
- [ ] Nêu một lý do vì sao không thể kết luận chất lượng cụm chỉ từ biểu đồ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể thử PCA để nén tuyến tính cho mô hình sau và UMAP hoặc t-SNE để khám phá cấu trúc phi tuyến trên biểu đồ. Khi chọn đại diện, chuyển vị dữ liệu để mỗi cột là một điểm, đưa các cột về cách biểu diễn và thang đo phù hợp, rồi phân cụm; chọn đại diện sau khi kiểm tra ý nghĩa và mức dư thừa. Biểu đồ 2D có thể bóp méo khoảng cách, nhất là quan hệ toàn cục của t-SNE, nên cần đánh giá thêm bằng dữ liệu gốc hoặc tiêu chí phù hợp.

</details>

## 9. Những lỗi thường gặp

- **Nhầm giảm chiều với xóa tùy ý cột** — PCA tạo tổ hợp mới; chọn cột đại diện là thao tác khác và cần căn cứ tương đồng.
- **Nhầm bản đồ 2D với cấu trúc đầy đủ** — phép chiếu làm mất thông tin; khoảng cách hay kích thước cụm trên bản đồ có thể không phản ánh dữ liệu gốc.
- **Nhầm UMAP luôn bảo toàn toàn cục** — UMAP có thể giữ một phần cấu trúc toàn cục, nhưng không bảo đảm điều đó cho mọi dữ liệu.
- **Nhầm phân cụm đặc trưng với phân cụm khách hàng** — đối tượng được gom nhóm lần lượt là cột hoặc hàng, tùy cách tổ chức ma trận.

## 10. Giải thích bằng lời của bạn

1. Vì sao dữ liệu nhiều chiều có thể làm khoảng cách khó dùng?
2. PCA giữ lại loại thông tin nào và có giới hạn gì?
3. t-SNE và UMAP hữu ích nhất trong tình huống nào?
4. Cần kiểm tra gì trước khi bỏ các cột được xem là dư thừa?

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của giảm chiều là gì?

A. Biểu diễn dữ liệu bằng ít chiều hơn nhưng cố giữ thông tin hữu ích  
B. Gán nhãn cho mọi hàng dữ liệu chưa được phân loại  
C. Bảo đảm mọi thuật toán phân cụm tìm đúng số nhóm  
D. Tăng số đặc trưng để mô hình phức tạp hơn  

**Đáp án:** A. **Giải thích:** Giảm chiều tìm biểu diễn gọn hơn với mức mất mát có kiểm soát; nó không tự gán nhãn hay bảo đảm phân cụm đúng.

### Câu 2

Đặc điểm nào mô tả đúng PCA?

A. Luôn giữ khoảng cách toàn cục phi tuyến tốt nhất  
B. Tạo các thành phần tuyến tính không tương quan, sắp theo phương sai giảm dần  
C. Chỉ dùng được khi dữ liệu có nhãn danh tính  
D. Tìm cụm theo mật độ và đánh dấu nhiễu  

**Đáp án:** B. **Giải thích:** PCA tạo thành phần chính tuyến tính theo phương sai; phương án D mô tả họ thuật toán như DBSCAN, không phải PCA.

### Câu 3

Khi xem bản đồ t-SNE hai chiều, cách diễn giải nào phù hợp nhất?

A. Trục ngang và dọc luôn có ý nghĩa nghiệp vụ cố định  
B. Hai cụm xa nhau chắc chắn khác biệt đúng tỷ lệ như trên bản đồ  
C. Quan hệ láng giềng cục bộ thường hữu ích, còn cấu trúc toàn cục cần thận trọng  
D. Kích thước cụm cho biết chính xác số mẫu trong dữ liệu gốc  

**Đáp án:** C. **Giải thích:** t-SNE tập trung giữ quan hệ cục bộ; không nên xem trục, khoảng cách xa hay kích thước cụm như phép đo tuyệt đối.

### Câu 4

Chọn nhiều: Phát biểu nào đúng về việc phối hợp giảm chiều và phân cụm?

A. Giảm chiều có thể giảm số chiều cần tính khoảng cách  
B. Biểu đồ 2D đẹp chứng minh cụm đúng trong dữ liệu gốc  
C. Giảm chiều có thể làm mất tín hiệu cần cho ranh giới cụm  
D. PCA, t-SNE và UMAP đều bảo toàn cùng một loại cấu trúc  

**Đáp án:** A, C. **Giải thích:** Giảm chiều có thể làm phép tính gọn hơn nhưng cũng loại thông tin quan trọng. Hình đẹp không phải bằng chứng đủ, và ba phương pháp có mục tiêu bảo toàn khác nhau.

### Câu 5

Đúng hay sai: UMAP dựa trên ý tưởng đa tạp và thường được dùng để trực quan hóa dữ liệu phi tuyến, nhưng không bảo đảm giữ cấu trúc toàn cục trong mọi trường hợp.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** UMAP thường hữu ích cho trực quan hóa và có thể giữ một phần cấu trúc toàn cục, nhưng kết quả phụ thuộc dữ liệu và cấu hình.

### Câu 6

Giả sử ba cột đo hoạt động có phân phối tương tự và muốn phân cụm chúng để chọn đại diện. Bước nào phù hợp?

A. Chạy K-Means trên các hàng khách hàng rồi gọi cụm khách hàng là cụm cột  
B. Chuyển vị để cột trở thành đối tượng, chọn biểu diễn và thước đo phù hợp rồi phân cụm  
C. Xóa cả ba cột trước khi xem quan hệ giữa chúng  
D. Chạy t-SNE mặc định và xem trục đầu ra như tên cột  

**Đáp án:** B. **Giải thích:** Phân cụm đặc trưng yêu cầu cột là đối tượng được nhóm; cần biểu diễn và thước đo hợp lý trước khi chọn đại diện.

### Câu 7

Vì sao ví dụ nhận diện danh tính cần nhãn để huấn luyện SVM, dù dữ liệu ban đầu được mô tả là 966 khuôn mặt chưa gán nhãn?

**Đáp án:** SVM dự đoán danh tính là mô hình có giám sát nên cần nhãn danh tính cho dữ liệu huấn luyện. PCA có thể biến đổi ảnh chưa gán nhãn, nhưng bước đó không tự tạo nhãn cho SVM.

## 12. Tóm tắt kiến thức

- Giảm chiều tạo biểu diễn ít biến hơn, hỗ trợ trực quan hóa và có thể giảm chi phí tính toán, nhưng có nguy cơ mất tín hiệu.
- PCA là tuyến tính, tạo thành phần không tương quan và giữ phương sai theo thứ tự giảm dần.
- t-SNE ưu tiên láng giềng cục bộ; UMAP dựa trên đa tạp và thường hiệu quả, nhưng cả hai cần diễn giải thận trọng.
- Giảm chiều trước phân cụm có thể hữu ích, song biểu đồ 2D không đủ để khẳng định chất lượng cụm.
- Phân cụm đặc trưng có thể gợi ý cột đại diện khi đã biểu diễn cột đúng cách và xác nhận ý nghĩa của chúng.

## 13. Tài liệu tham khảo

- Machine Learning with Python (IBM), ghi chú học của khóa.
- Principal Component Analysis
- t-Distributed Stochastic Neighbor Embedding
- Uniform Manifold Approximation and Projection
- Feature Engineering và clustering

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Mô hình học không giám sát](./05-on-tap-mo-hinh-hoc-khong-giam-sat.md) để hệ thống hóa phân cụm, giảm chiều và cách đánh giá lựa chọn mô hình.
