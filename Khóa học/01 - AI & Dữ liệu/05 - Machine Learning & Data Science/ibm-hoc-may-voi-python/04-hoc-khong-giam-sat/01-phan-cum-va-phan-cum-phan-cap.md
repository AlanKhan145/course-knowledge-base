---
id: "ibm-ml--15"
title: "Phân cụm và phân cụm phân cấp"
description: "Giải thích cách phân cụm nhóm dữ liệu chưa có nhãn và cách đọc quá trình gộp hoặc tách cụm trong cấu trúc phân cấp."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-cum", "phan-cum-phan-cap"]
objectives:
  - "Giải thích phân cụm và nêu được các ứng dụng thường gặp."
  - "So sánh phương pháp phân vùng, theo mật độ và phân cấp."
  - "Mô tả các bước của thuật toán phân cấp agglomerative và divisive."
  - "Diễn giải dendrogram và nhận biết giới hạn của cách phân cụm."
prerequisites:
  - "Ôn tập: Mô hình học có giám sát"
assessment: true
---

# Phân cụm và phân cụm phân cấp
> [!SUMMARY] Tóm tắt nhanh
> Phân cụm tìm những nhóm điểm tương tự khi dữ liệu chưa có nhãn sẵn. Bài này giới thiệu ba họ phương pháp và giải thích cách phân cụm phân cấp tạo ra một cây có thể đọc ở nhiều mức chi tiết.

## 1. Tổng quan

Trong học có giám sát, mô hình học từ ví dụ đã có đáp án; trong học không giám sát, dữ liệu thường không có nhãn để chỉ nhóm đúng. Phân cụm giúp khám phá cấu trúc bằng cách gom các điểm có đặc trưng tương tự. Kết quả phụ thuộc vào cách biểu diễn dữ liệu, phép đo khoảng cách và thuật toán, nên một cụm không tự động trở thành một nhóm có ý nghĩa thực tế. Bài này đặt nền tảng cho các bài tiếp theo về K-Means, DBSCAN và đánh giá mô hình không giám sát.

## 2. Mục tiêu học tập

- [ ] Giải thích phân cụm và nêu được các ứng dụng thường gặp.
- [ ] So sánh phương pháp phân vùng, theo mật độ và phân cấp.
- [ ] Mô tả các bước của thuật toán phân cấp agglomerative và divisive.
- [ ] Diễn giải dendrogram và nhận biết giới hạn của cách phân cụm.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [Ôn tập: Mô hình học có giám sát](../03-hoc-co-giam-sat/06-on-tap-mo-hinh-hoc-co-giam-sat.md). Hai ý cần nhớ: đặc trưng là các thuộc tính dùng để mô tả mỗi điểm dữ liệu; khoảng cách là một cách định lượng mức khác nhau giữa hai điểm. Nếu một đặc trưng có thang đo lớn hơn nhiều đặc trưng khác, nó có thể chi phối khoảng cách, vì vậy việc chuẩn hóa thường cần được cân nhắc.

## 4. Thử đoán trước

1. Nếu dữ liệu chưa có nhãn, làm sao ta có thể đề xuất những nhóm hữu ích?
2. Vì sao hai thuật toán có thể chia cùng một tập điểm thành các nhóm khác nhau?
3. Cây phân cụm có thể giúp chọn số cụm như thế nào?

## 5. Kiến thức cốt lõi

### 5.1. Phân cụm là gì?

**Clustering** (phân cụm) là kỹ thuật học máy không giám sát tự động nhóm các điểm dữ liệu dựa trên độ tương đồng. Tùy bài toán, độ tương đồng có thể được xác định từ một đặc trưng hoặc nhiều đặc trưng. Chẳng hạn, cửa hàng có thể mô tả khách hàng bằng tần suất mua và giá trị đơn hàng, rồi tìm những hồ sơ tương tự nhau. Nhãn cụm do thuật toán tạo ra chỉ là mã nhóm; ta cần diễn giải chúng bằng bối cảnh thực tế.

### 5.2. Phân cụm được dùng ở đâu?

Ứng dụng gồm phân đoạn khách hàng cho marketing mục tiêu, phân tích thị trường, nhận diện thể loại nhạc hoặc nhóm nội dung, phân đoạn ảnh (**image segmentation**), phát hiện bất thường y tế, giao dịch gian lận và thiết bị có dấu hiệu hỏng. Kết quả là tín hiệu cần kiểm tra, không phải bằng chứng tự thân rằng một giao dịch gian lận hay một người mắc bệnh.

Trong kỹ thuật dữ liệu, cụm có thể hỗ trợ tạo đặc trưng (**feature engineering**), giảm chiều, tóm tắt và nén ảnh bằng một số màu đại diện. Đặc trưng phân biệt cụm giúp mô tả cấu trúc, nhưng không mặc nhiên là nguyên nhân tạo khác biệt.

### 5.3. Ba họ phương pháp

| Họ phương pháp | Ý tưởng chính | Điểm mạnh thường gặp | Cân nhắc |
|---|---|---|---|
| **Partition-based** (phân vùng) | Chia điểm thành $k$ nhóm không chồng lắp; K-Means tìm các tâm cụm để giảm tổng độ phân tán trong cụm | Nhanh và mở rộng tốt với dữ liệu lớn | Cần chọn $k$; hình dạng cụm và thang đo ảnh hưởng kết quả |
| **Density-based** (theo mật độ) | Nối các vùng có mật độ điểm cao thành cụm | Có thể tìm cụm hình dạng bất kỳ và nhận diện điểm nhiễu | Nhạy với tham số và sự khác nhau về mật độ |
| **Hierarchical** (phân cấp) | Tạo các nhóm lồng nhau, biểu diễn bằng cây dendrogram | Cho phép xem cấu trúc ở nhiều mức gộp | Thường hợp dữ liệu nhỏ đến trung bình; cách đo khoảng cách giữa cụm quan trọng |

K-Means và DBSCAN sẽ được học riêng. Mấu chốt là mỗi họ định nghĩa “nhóm nào gần nhau?” theo quy tắc riêng.

### 5.4. Hai hướng phân cụm phân cấp

**Agglomerative clustering** (phân cụm kết tụ, từ dưới lên) bắt đầu với mỗi điểm là một cụm riêng, sau đó lần lượt gộp hai cụm gần nhất. **Divisive clustering** (phân cụm phân chia, từ trên xuống) bắt đầu với toàn bộ dữ liệu trong một cụm rồi chia dần thành các cụm con. Cả hai tạo cấu trúc lồng nhau, nhưng bắt đầu từ hai đầu đối nghịch.

```mermaid
flowchart TD
 A["Điểm dữ liệu"] --> B["Agglomerative: mỗi điểm là cụm"]
 B --> C["Gộp hai cụm gần nhất"]
 C --> D["Cây dendrogram"]
 A --> E["Divisive: một cụm toàn bộ"]
 E --> F["Chia thành cụm con"]
 F --> D
```

### 5.5. Khoảng cách giữa các cụm và dendrogram

Ban đầu, khoảng cách giữa hai điểm có thể tính trực tiếp. Khi cụm chứa nhiều điểm, cần quy tắc đo khoảng cách giữa hai cụm, chẳng hạn khoảng cách tâm, cặp gần nhất hoặc cặp xa nhất. Quy tắc khác nhau có thể làm đổi thứ tự gộp.

**Dendrogram** (cây phân cụm) ghi lại các lần gộp hoặc chia. Trục chiều cao thường thể hiện mức khoảng cách tại thời điểm hai nhánh nối nhau. Cắt cây ở độ cao khác nhau tạo ra số cụm khác nhau. Vì thế cây hữu ích để khám phá cấu trúc, nhưng điểm cắt vẫn cần được chọn và diễn giải trong ngữ cảnh.

## 6. Giải thích chi tiết

### Vì sao kết quả thay đổi?

Thuật toán chỉ nhìn thấy các con số trong ma trận đặc trưng. Nếu tuổi tính bằng năm còn thu nhập có giá trị số lớn, thu nhập có thể lấn át tuổi trong khoảng cách. Hãy cân nhắc chuẩn hóa, chọn thước đo phù hợp và xử lý dữ liệu sai lệch. Không có một tiền xử lý tối ưu cho mọi trường hợp.

Với agglomerative, khởi tạo $N$ cụm đơn, tính ma trận khoảng cách $N \times N$, gộp hai cụm gần nhất và cập nhật khoảng cách. Lặp đến khi đạt số cụm mong muốn hoặc còn một cụm. Cách làm trực tiếp có thể tốn tài nguyên khi số điểm lớn; chi phí tùy thuật toán và cài đặt.

Với divisive, bắt đầu từ một cụm chứa mọi điểm, chia thành hai cụm con theo tương đồng hoặc khác biệt, rồi tiếp tục đến tiêu chí dừng như kích thước cụm tối thiểu. Chất lượng phụ thuộc quy tắc chia.

> [!TIP] Đọc cây theo lát cắt
> Hãy tưởng tượng một đường ngang cắt dendrogram. Đếm số nhánh còn tách biệt dưới đường đó để xác định số cụm tương ứng, rồi kiểm tra xem các nhóm ấy có hữu ích cho câu hỏi thực tế không.

> [!WARNING] Cụm không phải nhãn thật
> Thuật toán luôn có thể tạo ra nhóm, kể cả khi dữ liệu không có ranh giới tự nhiên rõ ràng. Đừng gọi một cụm là “khách hàng trung thành” hoặc “gian lận” chỉ dựa vào số cụm; hãy kiểm tra đặc trưng, bối cảnh và bằng chứng độc lập.

> [!NOTE] Chọn khoảng cách
> Cụm đơn điểm, khoảng cách tâm cụm và các quy tắc liên kết khác nhau có thể cho cây khác nhau. Khi báo cáo kết quả, nên nêu cách đo đã dùng và lý do chọn.

### Ví dụ trực quan với dữ liệu tổng hợp

Trong scikit-learn, `make_blobs` tạo các đám điểm rõ; ví dụ ba nhóm có thể tô ba màu trên biểu đồ tán xạ. `make_moons` tạo hai bán nguyệt móc vào nhau. K-Means có thể đặt ranh giới gần đường thẳng, không khớp hình cong; phương pháp mật độ có thể tách hai bán nguyệt nhưng đôi khi tạo thêm cụm nhỏ ngoài ý muốn. Đây là minh họa, kết quả tùy tham số và phiên bản.

### Ví dụ nghiên cứu di truyền

Ví dụ trong tài liệu khóa học dùng dữ liệu gen của hơn 900 con chó thuộc 85 giống và 200 sói xám hoang dã, với 48.000 dấu hiệu di truyền. Phân cụm phân cấp tạo dendrogram nhóm động vật theo tương đồng di truyền. Cây hỗ trợ quan sát nhiều mức, không thay thế kiểm chứng khoa học hay giải thích sinh học.

## 7. Ví dụ minh họa

Giả sử một nhóm phân tích muốn gom sáu thành phố Canada dựa trên khoảng cách giữa từng cặp thành phố. Không cần gán nhãn nhóm trước; mục tiêu là xem thành phố nào gần nhau theo dữ liệu khoảng cách.

1. Ban đầu có sáu cụm đơn, mỗi cụm là một thành phố được ký hiệu bằng hai chữ cái đầu tên.
2. Tìm cặp gần nhất theo ma trận khoảng cách: Montréal và Ottawa là cặp gần nhất, nên gộp chúng thành một cụm.
3. Cập nhật khoảng cách giữa cụm mới và các thành phố/cụm còn lại bằng khoảng cách trung điểm theo cách minh họa.
4. Ở bước được mô tả tiếp theo, Toronto nhập vào cụm Ottawa–Montréal. Các bước khác tiếp tục, ví dụ Vancouver và Edmonton được gộp, cho đến khi còn một cây hoàn chỉnh.
5. Dendrogram thể hiện thứ tự và mức khoảng cách của từng lần gộp. Nếu cắt cây trước lần gộp lớn, ta giữ các nhóm tách biệt hơn.

Không thể tùy tiện kết luận “đúng ba cụm”: số cụm phụ thuộc vị trí cắt và mục tiêu. Ví dụ mô tả quy trình, không có ma trận số để suy ra khoảng cách hay độ cao nhánh.

## 8. Thực hành

Một cửa hàng có hồ sơ khách hàng gồm tần suất mua và giá trị đơn hàng. Hãy viết ngắn cách bạn sẽ dùng phân cụm để đề xuất nhóm khách hàng, rồi trả lời:

- [ ] Nêu vì sao đây là bài toán không giám sát.
- [ ] Chọn một trong ba họ phương pháp và giải thích lựa chọn.
- [ ] Nêu một cách xem xét số nhóm hoặc cấu trúc nhóm.
- [ ] Nêu một rủi ro khi diễn giải kết quả.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đây là bài toán không giám sát vì chưa có nhãn nhóm khách hàng cần dự đoán. Có thể bắt đầu bằng phương pháp phân vùng nếu muốn chia thành số nhóm định trước và dữ liệu phù hợp với cách đo khoảng cách; nếu nghi ngờ nhóm có hình dạng cong hoặc muốn nhận diện nhiễu, có thể cân nhắc phương pháp theo mật độ. Với phân cấp, xem dendrogram ở vài lát cắt để đề xuất mức chia. Trước khi diễn giải, kiểm tra thang đo hai đặc trưng và xác nhận các nhóm có ý nghĩa kinh doanh; cụm không tự chứng minh hành vi hay nguyên nhân.

</details>

## 9. Những lỗi thường gặp

- **Nhầm cụm với nhãn đã biết** — cụm là kết quả khám phá; cần diễn giải và xác thực riêng.
- **Nhầm gần nhau ở một đặc trưng với tương đồng toàn diện** — thuật toán chỉ xét các đặc trưng được đưa vào và phép đo đã chọn.
- **Nhầm agglomerative với divisive** — một bên gộp từ nhiều cụm đơn, bên kia chia từ một cụm lớn.
- **Nhầm dendrogram là đáp án duy nhất về số cụm** — cắt cây ở độ cao khác nhau tạo số nhóm khác nhau.

## 10. Giải thích bằng lời của bạn

1. Phân cụm là gì, và vì sao được gọi là học không giám sát?
2. Nêu một tình huống mà phân cụm có thể hỗ trợ công việc, cùng giới hạn của kết quả.
3. Hãy giải thích sự khác nhau giữa phương pháp phân vùng, theo mật độ và phân cấp.
4. Mô tả cách agglomerative tạo cây và cách dendrogram biểu diễn các lần gộp.

## 11. Câu hỏi ôn tập

### Câu 1

Phân cụm chủ yếu làm gì khi dữ liệu chưa có nhãn nhóm?

A. Gom các điểm dựa trên độ tương đồng của đặc trưng  
B. Dự đoán một nhãn đúng đã được cung cấp cho từng điểm  
C. Xóa mọi đặc trưng có giá trị khác nhau  
D. Chuyển toàn bộ dữ liệu thành một biến duy nhất  

**Đáp án:** A. **Giải thích:** Phân cụm khám phá nhóm từ độ tương đồng. B mô tả học có giám sát; C và D không phải mục tiêu chung của phân cụm.

### Câu 2

Phương pháp nào bắt đầu với mỗi điểm là một cụm riêng rồi gộp dần các cụm gần nhau?

A. Divisive  
B. Agglomerative  
C. Density-based  
D. Feature engineering  

**Đáp án:** B. **Giải thích:** Agglomerative đi từ dưới lên bằng cách gộp. Divisive bắt đầu từ một cụm lớn và chia; density-based là họ phương pháp khác; feature engineering là hoạt động tạo đặc trưng.

### Câu 3

Đặc điểm nào phù hợp nhất với phương pháp theo mật độ?

A. Luôn yêu cầu đặt trước số cụm chính xác  
B. Chỉ tạo các cụm hình cầu quanh tâm  
C. Có thể tìm vùng điểm dày đặc với hình dạng không nhất thiết đều  
D. Bắt buộc gộp mọi điểm theo thứ tự tên  

**Đáp án:** C. **Giải thích:** Phương pháp theo mật độ tìm vùng dày đặc và có thể nhận diện hình dạng bất kỳ, đồng thời có thể đánh dấu nhiễu. A và B không đúng cho toàn họ này; D không phải quy tắc phân cụm.

### Câu 4

Điều gì có thể xảy ra khi cắt dendrogram ở các độ cao khác nhau?

A. Các đặc trưng trong dữ liệu tự đổi đơn vị  
B. Tất cả điểm chắc chắn nhận cùng một nhãn thật  
C. Thứ tự quan sát dữ liệu bị đảo ngược  
D. Ta thu được số cụm khác nhau  

**Đáp án:** D. **Giải thích:** Mỗi lát cắt giữ lại số nhánh khác nhau nên số cụm thay đổi. Dendrogram không đổi đơn vị đặc trưng, cung cấp nhãn thật hay đảo thứ tự dữ liệu.

### Câu 5

Chọn nhiều: Những ứng dụng nào có thể dùng phân cụm?

A. Phân đoạn khách hàng cho marketing  
B. Nén ảnh bằng các màu đại diện  
C. Phát hiện dấu hiệu bất thường ở thiết bị  
D. Chứng minh một biến là nguyên nhân gây bệnh  

**Đáp án:** A, B, C. **Giải thích:** Phân cụm có thể hỗ trợ phân đoạn khách hàng, tóm tắt/nén dữ liệu và tìm điểm bất thường. Bản thân phân cụm không chứng minh quan hệ nhân quả như D.

### Câu 6

Đúng hay sai: Với agglomerative, thuật toán thường khởi đầu bằng một cụm chứa toàn bộ dữ liệu rồi chia thành hai cụm con.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Agglomerative khởi đầu bằng mỗi điểm là một cụm riêng rồi gộp. Bắt đầu từ một cụm toàn bộ và chia là divisive.

### Câu 7

Vì sao hai cách đo khoảng cách giữa các cụm có thể tạo dendrogram khác nhau?

**Đáp án:** Mỗi cách đo định nghĩa “hai cụm gần nhau” theo quy tắc khác nhau, nên thứ tự gộp có thể đổi. Vì vậy cây và các nhóm thu được ở cùng độ cao cắt có thể khác nhau.

## 12. Tóm tắt kiến thức

- Phân cụm là học không giám sát, nhóm điểm theo độ tương đồng trên một hoặc nhiều đặc trưng.
- Phân vùng, theo mật độ và phân cấp là ba họ phương pháp với quy tắc và giới hạn khác nhau.
- Agglomerative gộp từ các cụm đơn; divisive chia từ một cụm lớn.
- Dendrogram ghi lại thứ tự gộp/chia và cho phép xem nhóm ở nhiều mức.
- Cần cân nhắc phép đo, thang đặc trưng, tiêu chí dừng và cách diễn giải; cụm không tự trở thành nhãn sự thật.

## 13. Tài liệu tham khảo

- Machine Learning with Python (IBM)
- Clustering
- Hierarchical clustering và dendrogram

## 14. Bài học tiếp theo

Học tiếp [K-Means và cách chọn số cụm](./02-k-means-va-cach-chon-so-cum.md) để hiểu sâu thuật toán phân vùng và cách cân nhắc số cụm $k$.
