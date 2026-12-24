---
id: "ibm-ml--16"
title: "K-Means và cách chọn số cụm"
description: "Giải thích cách K-Means tạo cụm, nhận biết giới hạn và vận dụng các chỉ số để chọn số cụm phù hợp."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-cum", "k-means"]
objectives:
  - "Giải thích các bước gán điểm và cập nhật centroid của K-Means."
  - "Diễn giải hàm mục tiêu và ảnh hưởng của K đến kết quả phân cụm."
  - "So sánh Elbow method, Silhouette analysis và Davies–Bouldin index."
  - "Vận dụng K-Means trong Python và nhận diện tình huống thuật toán có thể thất bại."
prerequisites:
  - "Phân cụm và phân cụm phân cấp"
assessment: true
---

# K-Means và cách chọn số cụm

> [!SUMMARY] Tóm tắt nhanh
> K-Means chia dữ liệu thành K nhóm bằng cách luân phiên gán điểm gần tâm nào nhất và cập nhật các tâm. Bài này giúp bạn hiểu cách thuật toán hoạt động, nhận ra giới hạn của nó và chọn K bằng nhiều tiêu chí thay vì đoán mò.

## 1. Tổng quan

Ở bài [Phân cụm và phân cụm phân cấp](./01-phan-cum-va-phan-cum-phan-cap.md), bạn đã gặp mục tiêu gom các quan sát giống nhau khi chưa có nhãn. K-Means là một phương pháp phổ biến cho mục tiêu đó: nó cần biết trước số cụm K, rồi tìm cách đặt các điểm vào những nhóm có tâm đại diện. Thuật toán thường nhanh và phù hợp với dữ liệu lớn, nhưng kết quả phụ thuộc vào hình dạng cụm, thang đo và ngoại lai. Vì vậy, hiểu cách chọn K và đọc kết quả quan trọng không kém việc chạy lệnh fit.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước gán điểm và cập nhật centroid của K-Means.
- [ ] Diễn giải hàm mục tiêu và ảnh hưởng của K đến kết quả phân cụm.
- [ ] So sánh Elbow method, Silhouette analysis và Davies–Bouldin index.
- [ ] Vận dụng K-Means trong Python và nhận diện tình huống thuật toán có thể thất bại.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ khái niệm phân cụm: nhóm các điểm tương tự theo một phép đo khoảng cách mà không cần nhãn đúng. Một cụm phân cấp có thể mô tả quan hệ lồng nhau; K-Means tạo một cách chia phẳng thành đúng K cụm. Bạn cũng cần biết rằng khoảng cách chỉ có ý nghĩa theo thang đo các đặc trưng, nên một biến có giá trị lớn có thể chi phối các biến khác.

## 4. Thử đoán trước

1. Nếu một điểm cách hai tâm cụm lần lượt 2 và 5 đơn vị, K-Means sẽ gán điểm đó vào cụm nào?
2. Khi tăng K, tổng bình phương khoảng cách nội cụm có thể tăng không?
3. Nếu dữ liệu có dạng hai vòng tròn lồng nhau, liệu K-Means có dễ tạo ra hai cụm đúng hình dạng không?

## 5. Kiến thức cốt lõi

### 5.1. Centroid và mục tiêu phân cụm

**K-Means** là thuật toán phân cụm lặp dựa trên **centroid** (tâm cụm). Nó chia tập dữ liệu thành K cụm không chồng lắp: mỗi điểm được gán cho một cụm duy nhất. Centroid thường là trung bình tọa độ của các điểm trong cụm, nên có thể không trùng với bất kỳ điểm dữ liệu nào.

Mục tiêu là làm các điểm trong cùng cụm gần nhau, đồng thời tạo ra sự khác biệt giữa các cụm. Cách tối ưu phổ biến là giảm tổng bình phương khoảng cách từ mỗi điểm đến centroid tương ứng, còn gọi là **within-cluster sum of squares** (tổng bình phương sai số trong cụm, WCSS):

$$\text{WCSS} = \sum_{k=1}^{K}\sum_{x_i \in C_k} \|x_i-\mu_k\|^2$$

Ở đây, $C_k$ là tập điểm thuộc cụm k và $\mu_k$ là centroid của cụm đó. WCSS nhỏ nghĩa là điểm nằm gần tâm cụm theo khoảng cách đã chọn; nó không chứng minh rằng các nhóm có ý nghĩa thực tế.

### 5.2. Các bước của thuật toán

1. Chọn trước K centroid khởi tạo. Chúng có thể là các điểm dữ liệu hoặc tọa độ được khởi tạo theo phương pháp phù hợp.
2. Tính khoảng cách từ mỗi điểm đến từng centroid và gán điểm vào centroid gần nhất.
3. Với mỗi cụm, tính trung bình tọa độ các điểm được gán để cập nhật centroid.
4. Lặp bước gán và cập nhật cho đến khi centroid không còn dịch chuyển đáng kể hoặc đạt số vòng lặp tối đa.

```mermaid
flowchart TD
A["Chọn K và khởi tạo tâm"] --> B["Gán điểm vào tâm gần nhất"]
B --> C["Tính lại tâm bằng trung bình"]
C --> D["Đã hội tụ hoặc hết lượt"]
D -->|"Chưa"| B
D -->|"Rồi"| E["Trả về cụm và tâm"]
```

Minh họa thuật toán với hai nhóm đỏ và xanh dương thường bắt đầu bằng hai centroid màu vàng. Qua các lượt, centroid dịch dần đến vị trí ổn định. Trong minh họa của tài liệu khóa học, kết quả đã ổn định ở vòng 3, tức trạng thái vòng 3 và vòng 4 trùng nhau; các nhóm được tách khá tốt nhưng vẫn có vài điểm bị gán nhầm. Đây là minh họa cụ thể, không phải cam kết rằng K-Means luôn hội tụ sau ba lượt.

### 5.3. Chọn K là một phần của bài toán

K-Means không tự quyết định có bao nhiêu cụm. Nếu chọn K nhỏ hơn cấu trúc thực, một cụm thuật toán tạo ra có thể gộp nhiều nhóm. Nếu chọn K lớn, một nhóm có thể bị chia nhỏ. Trong dữ liệu phức tạp, việc chọn K khó; nếu các nhóm tách rõ trong không gian hai hoặc ba chiều, quan sát có thể dễ hơn, nhưng giảm chiều để vẽ không tự xác nhận cấu trúc thật.

Giả sử dữ liệu có ba lớp thực nhưng ta đặt K = 2. Khi độ lệch chuẩn là 1 và 4, K-Means có thể gộp hai lớp gần nhau và tách lớp còn lại. Khi độ lệch chuẩn là 15, dữ liệu chồng lấn rõ hơn; thuật toán vẫn bị yêu cầu chia thành hai cụm dù cấu trúc không còn rõ. Độ lệch chuẩn và các giá trị này là tình huống được nêu trong tài liệu khóa học, không phải quy tắc phổ quát cho mọi dữ liệu.

### 5.4. Ba tiêu chí thường dùng để chọn K

| Tiêu chí | Cách đọc | Hướng tốt hơn | Điểm cần lưu ý |
|---|---|---|---|
| **Elbow method** (phương pháp khuỷu tay) | Vẽ WCSS theo K và tìm điểm đường cong bắt đầu phẳng hơn | K ở vùng “gập khuỷu”, nơi thêm cụm đem lại ít cải thiện tương đối | Có thể không có khuỷu rõ; lựa chọn có phần chủ quan |
| **Silhouette analysis** (phân tích hệ số silhouette) | So độ gần điểm với cụm của nó và độ tách khỏi cụm cạnh tranh gần nhất | Hệ số cao hơn thường thể hiện cụm chặt và tách tốt | Trung bình toàn cục có thể che khuất cụm yếu; cần xem theo cụm |
| **Davies–Bouldin index** (chỉ số Davies–Bouldin) | Đo mức tương tự trung bình giữa mỗi cụm với cụm giống nó nhất | Giá trị thấp hơn thường tốt hơn | Chỉ số là gợi ý theo hình học và phép đo đã chọn, không thay thế đánh giá nghiệp vụ |

**Cohesion** (độ chặt) nói về mức gần nhau bên trong cụm; **separation** (độ tách) nói về mức xa nhau giữa các cụm. Silhouette kết hợp trực giác của hai khía cạnh này. Elbow theo dõi độ giảm WCSS khi tăng K. Do WCSS không tăng khi thêm cụm trong tối ưu lý tưởng, chỉ chọn K làm WCSS thấp nhất thường không có ích: K tối đa có thể đặt mỗi điểm vào một cụm riêng.

### 5.5. Cài đặt ngắn với scikit-learn

```python
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(X)
model = KMeans(n_clusters=3, random_state=0, n_init=10)
labels = model.fit_predict(X_scaled)
centers = model.cluster_centers_
```

`X` cần là ma trận số với mỗi hàng là một quan sát. Chuẩn hóa thường hữu ích khi các đặc trưng khác đơn vị hoặc thang đo. `labels` là mã cụm do mô hình gán, còn `centers` là tọa độ centroid trong không gian đã chuẩn hóa. Số lần khởi tạo và API mặc định có thể thay đổi theo phiên bản thư viện; đặt rõ tham số giúp quy trình dễ tái lập hơn.

## 6. Giải thích chi tiết

### Vì sao K-Means chạy nhanh?

Mỗi lượt chủ yếu tính khoảng cách điểm-tâm rồi lấy trung bình theo nhóm. Không phải so sánh mọi cặp điểm để xây một cây phân cấp, nên phương pháp thường có chi phí thấp và mở rộng tốt cho tập lớn. Với số đặc trưng cao hoặc K lớn, phép tính vẫn có thể tốn đáng kể; “nhanh” không có nghĩa là không cần cân nhắc tài nguyên.

### Khởi tạo ảnh hưởng đến kết quả

K-Means có thể hội tụ về các nghiệm khác nhau từ các centroid khởi tạo khác nhau. Một lần chạy có thể dừng ở nghiệm cục bộ, không phải phân hoạch tối ưu toàn cục. Thư viện thường hỗ trợ nhiều lần khởi tạo để chọn nghiệm có hàm mục tiêu tốt hơn. Cố định seed hỗ trợ lặp lại kết quả trên cùng môi trường, nhưng không làm dữ liệu tự nhiên có cấu trúc hơn.

> [!TIP] Mẹo chọn K
> Vẽ WCSS cho nhiều K hợp lý, rồi đối chiếu với silhouette hoặc Davies–Bouldin và mục đích sử dụng. Nếu các tiêu chí bất đồng, xem kích thước, centroid và thành phần từng cụm thay vì chọn một con số máy móc.

### Giả định hình học và ngoại lai

K-Means phù hợp nhất khi cụm tương đối gọn, gần hình cầu/convex và có độ phân tán tương đồng trong không gian theo khoảng cách đã chọn. **Convex** (lồi) nghĩa là đoạn thẳng nối hai điểm bất kỳ trong vùng vẫn nằm trong vùng đó. Những nhóm hình lưỡi liềm, vòng tròn lồng nhau hoặc có mật độ rất khác nhau có thể bị chia sai vì ranh giới gần nhất giữa các centroid không ôm theo hình dạng.

Thuật toán cũng nhạy với ngoại lai và nhiễu. Vì centroid là trung bình, một điểm cực xa có thể kéo tâm khỏi phần đông dữ liệu; bình phương khoảng cách còn khiến điểm xa đóng góp mạnh vào WCSS. Các cụm mất cân bằng về kích thước hoặc độ phân tán cũng gây khó: centroid của cụm nhỏ có thể bị ảnh hưởng bởi cụm lớn gần nó, hoặc cách chia theo khoảng cách không khớp với cách ta định nghĩa nhóm.

> [!WARNING] Kiểm tra trước khi dùng
> Đừng bỏ qua đơn vị đo, phân bố ngoại lai và hình dạng cụm. Chuẩn hóa, xử lý ngoại lai có căn cứ và thử thuật toán khác có thể phù hợp hơn; không nên loại điểm chỉ để làm chỉ số đẹp nếu điểm đó là trường hợp thật cần phân tích.

## 7. Ví dụ minh họa

Giả sử có bốn điểm một chiều: 1, 2, 8 và 9; ta đặt K = 2 và khởi tạo hai centroid tại 1 và 8.

1. Tính khoảng cách: điểm 1 và 2 gần centroid 1 hơn; điểm 8 và 9 gần centroid 8 hơn. Hai nhóm tạm thời là {1, 2} và {8, 9}.
2. Tính lại tâm bằng trung bình: tâm nhóm đầu là $(1+2)/2=1.5$; tâm nhóm sau là $(8+9)/2=8.5$. Đây là phép tính tay.
3. Gán lại điểm: 1 và 2 vẫn gần 1.5, còn 8 và 9 vẫn gần 8.5. Tâm không đổi ở lượt cập nhật kế tiếp, nên thuật toán đã hội tụ.
4. Tính WCSS: nhóm đầu có $(1-1.5)^2+(2-1.5)^2=0.5$; nhóm sau cũng bằng 0.5. Tổng là 1, tính tay.

Kết quả cho thấy cơ chế gán và cập nhật đơn giản khi dữ liệu tách rõ. Nếu có điểm ngoại lai rất xa, trung bình của nhóm có thể bị kéo; nếu ta chọn K = 1, hai nhóm này sẽ bị gộp dù WCSS vẫn được giảm nếu tăng K lên 2. Vì vậy, phải cân bằng độ chặt với tính hữu ích của số nhóm.

## 8. Thực hành

Dùng các điểm một chiều 0, 2, 6 và 8. Tự chọn K = 2, khởi tạo tâm tại 0 và 6, rồi thực hiện một lượt gán và cập nhật.

- [ ] Gán từng điểm vào centroid gần nhất.
- [ ] Tính hai centroid mới bằng trung bình.
- [ ] Kiểm tra xem lượt gán tiếp theo có thay đổi không.
- [ ] Nêu một lý do vì sao kết quả hình học tốt chưa chắc tạo ra nhóm có ích trong nghiệp vụ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- 0 và 2 thuộc tâm 0; 6 và 8 thuộc tâm 6.
- Tâm mới lần lượt là 1 và 7, tính tay.
- Gán lại vẫn như cũ, nên các tâm đã ổn định.
- Nếu các điểm biểu diễn khách hàng, hai nhóm chỉ hữu ích khi khác biệt của chúng liên quan đến quyết định thực tế; chỉ số khoảng cách không chứng minh điều đó.

</details>

## 9. Những lỗi thường gặp

- **Nhầm centroid với một điểm dữ liệu** — centroid là trung bình tọa độ và có thể nằm giữa các điểm.
- **Nhầm WCSS thấp nhất với K tốt nhất** — tăng K thường làm WCSS giảm; cần cân nhắc độ phức tạp và tiêu chí khác.
- **Nhầm hội tụ với tìm được nghiệm toàn cục** — thuật toán dừng ổn định ở nghiệm phụ thuộc khởi tạo.
- **Nhầm vài điểm bị gán sai với lỗi triển khai** — dữ liệu chồng lấn, ngoại lai hoặc hình dạng không phù hợp có thể giải thích kết quả đó.

## 10. Giải thích bằng lời của bạn

1. Hãy mô tả bằng lời một lượt gán điểm và cập nhật centroid.
2. Vì sao K-Means phải nhận K trước khi huấn luyện?
3. Elbow, silhouette và Davies–Bouldin cung cấp những góc nhìn nào khác nhau?
4. Hãy nêu một tình huống thực tế mà ngoại lai hoặc hình dạng cụm làm bạn thận trọng khi dùng K-Means.

## 11. Câu hỏi ôn tập

### Câu 1

K-Means gán một điểm vào cụm nào trong bước gán?

A. Cụm có nhiều điểm nhất  
B. Cụm có centroid gần nhất  
C. Cụm có centroid xa nhất  
D. Cụm được tạo sớm nhất  

**Đáp án:** B. **Giải thích:** K-Means chọn centroid gần điểm nhất theo khoảng cách đã dùng; kích thước cụm và thứ tự tạo không quyết định lượt gán.

### Câu 2

Khi cập nhật centroid của một cụm, thao tác chuẩn là gì?

A. Chọn điểm xa nhất làm tâm  
B. Giữ tâm ban đầu cố định  
C. Tính trung bình tọa độ các điểm thuộc cụm  
D. Chọn điểm có nhãn phổ biến nhất  

**Đáp án:** C. **Giải thích:** Centroid được cập nhật bằng trung bình tọa độ của thành viên; K-Means không giữ tâm cố định hay cần nhãn lớp.

### Câu 3

Phát biểu nào mô tả đúng Elbow method?

A. Vẽ WCSS theo K và tìm vùng độ giảm bắt đầu chậm lại  
B. Chọn K làm WCSS lớn nhất  
C. Tăng K đến khi mỗi cụm có cùng số điểm  
D. Chọn K theo số nhãn có sẵn  

**Đáp án:** A. **Giải thích:** Điểm khuỷu là nơi cải thiện tương đối bắt đầu giảm; WCSS lớn nhất không phải mục tiêu và dữ liệu không nhất thiết có nhãn.

### Câu 4

Những nhận định nào đúng về các tiêu chí chọn K? (chọn nhiều)

A. Davies–Bouldin thấp hơn thường được xem là tốt hơn  
B. Silhouette xem xét độ chặt và độ tách  
C. Elbow luôn cho một điểm duy nhất, rõ ràng  
D. Các chỉ số thay thế hoàn toàn việc hiểu mục tiêu nghiệp vụ  

**Đáp án:** A, B. **Giải thích:** Hai nhận định A và B đúng. Elbow đôi khi mơ hồ; chỉ số hình học không thể thay cho mục đích sử dụng và kiến thức nghiệp vụ.

### Câu 5

Đúng hay sai: K-Means vẫn chia dữ liệu thành K cụm nếu K được chỉ định, ngay cả khi cấu trúc tự nhiên không rõ.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Thuật toán bị yêu cầu tạo K nhóm; điều đó không chứng minh dữ liệu thực sự có K nhóm tách biệt.

### Câu 6

Đặc điểm nào có thể làm K-Means kém phù hợp?

A. Cụm gọn, tương tự hình cầu và ít ngoại lai  
B. Dữ liệu số đã được đưa về thang đo phù hợp  
C. Mỗi điểm được gán vào đúng một cụm  
D. Cụm dạng vòng lồng nhau và có nhiều ngoại lai  

**Đáp án:** D. **Giải thích:** Ranh giới gần centroid và trung bình không mô tả tốt vòng lồng nhau; ngoại lai có thể kéo centroid. Các lựa chọn khác tương thích hơn với giả định của thuật toán.

### Câu 7

Vì sao nên thử nhiều khởi tạo centroid khi chạy K-Means?

**Đáp án:** Vì vị trí khởi tạo có thể dẫn đến các nghiệm hội tụ khác nhau. Nhiều lần khởi tạo giúp tăng cơ hội tìm được nghiệm có hàm mục tiêu tốt hơn, dù không bảo đảm tối ưu toàn cục.

## 12. Tóm tắt kiến thức

- K-Means lặp việc gán điểm gần centroid nhất và cập nhật centroid bằng trung bình.
- Hàm mục tiêu WCSS cộng bình phương khoảng cách nội cụm; WCSS giảm khi K tăng không tự xác định K hữu ích.
- Elbow, silhouette và Davies–Bouldin đánh giá cấu trúc theo những cách khác nhau và nên được diễn giải cùng mục tiêu sử dụng.
- K-Means nhanh, mở rộng tốt, nhưng giả định cụm tương đối lồi/gọn và nhạy với ngoại lai, khởi tạo, thang đo.
- Chọn K và xử lý ngoại lai là thách thức chính khi áp dụng vào dữ liệu thực.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- K-Means clustering
- Silhouette coefficient
- Davies–Bouldin index
- Elbow method

## 14. Bài học tiếp theo

Tiếp tục với [DBSCAN và HDBSCAN](./03-dbscan-va-hdbscan.md) để tìm hiểu các phương pháp phân cụm dựa trên mật độ, hữu ích khi cụm không có hình dạng lồi hoặc khi cần nhận diện nhiễu.
