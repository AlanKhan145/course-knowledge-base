---
id: "ibm-ml--17"
title: "DBSCAN và HDBSCAN"
description: "Giải thích cách DBSCAN và HDBSCAN tạo cụm theo mật độ, phân biệt nhiễu và chọn tham số phù hợp với dữ liệu."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "scikit-learn", "phan-cum", "dbscan"]
objectives:
  - "Giải thích vai trò của epsilon, min_samples và ba loại điểm trong DBSCAN."
  - "Mô tả cách HDBSCAN xây dựng phân cấp và chọn cụm ổn định."
  - "So sánh DBSCAN và HDBSCAN về giả định, tham số và khả năng xử lý mật độ khác nhau."
  - "Vận dụng quy trình chuẩn bị dữ liệu và diễn giải nhãn cụm, nhiễu."
prerequisites:
  - "K-Means và cách chọn số cụm"
assessment: true
---

# DBSCAN và HDBSCAN

> [!SUMMARY] Tóm tắt nhanh
> DBSCAN tìm vùng điểm đông đúc để tạo cụm và đánh dấu điểm lẻ là nhiễu, nên không cần biết trước số cụm. HDBSCAN mở rộng ý tưởng này qua nhiều mức mật độ để tìm cụm ổn định hơn khi mật độ các vùng không đồng đều.

## 1. Tổng quan

K-Means hữu ích khi cụm tương đối gọn, nhưng có thể chia sai dữ liệu dạng lưỡi liềm hoặc vòng cung. DBSCAN nhìn vào mật độ lân cận, nhờ vậy có thể theo được cụm cong và tách điểm cô lập. Bạn cũng không phải đưa số cụm vào từ đầu. Đổi lại, DBSCAN nhạy với lựa chọn bán kính và ngưỡng mật độ; HDBSCAN giảm phụ thuộc vào một bán kính duy nhất bằng cách khảo sát cấu trúc ở nhiều mức mật độ.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của epsilon, min_samples và ba loại điểm trong DBSCAN.
- [ ] Mô tả cách HDBSCAN xây dựng phân cấp và chọn cụm ổn định.
- [ ] So sánh DBSCAN và HDBSCAN về giả định, tham số và khả năng xử lý mật độ khác nhau.
- [ ] Vận dụng quy trình chuẩn bị dữ liệu và diễn giải nhãn cụm, nhiễu.

## 3. Kiến thức cần chuẩn bị

Bạn có thể xem lại [K-Means và cách chọn số cụm](./02-k-means-va-cach-chon-so-cum.md). Hãy nhớ rằng phân cụm nhóm các điểm tương tự mà không dựa vào nhãn đáp án, và khoảng cách chỉ có ý nghĩa khi thang đo đặc trưng phù hợp. DBSCAN dùng khái niệm lân cận: các điểm cách nhau không quá bán kính đã chọn được xem là láng giềng.

## 4. Thử đoán trước

1. Nếu một điểm ở xa mọi vùng đông đúc, DBSCAN có thể làm gì với điểm đó?
2. Vì sao một bán kính duy nhất có thể khó dùng khi dữ liệu có vùng thưa và vùng đông?
3. DBSCAN có bắt buộc phải nhận số cụm cần tìm trước khi chạy không?

## 5. Kiến thức cốt lõi

### 5.1. DBSCAN nhìn mật độ thay vì tâm cụm

**DBSCAN** (**Density-Based Spatial Clustering of Applications with Noise**, phân cụm không gian dựa trên mật độ và có nhiễu) là thuật toán gom các vùng có điểm tập trung dày. Người dùng cung cấp hai tham số. **Epsilon** ($\varepsilon$, bán kính lân cận) xác định vùng quanh mỗi điểm. **Min_samples** (số điểm tối thiểu) đặt ngưỡng số láng giềng cần có để xem một khu vực đủ dày. Tài liệu khóa học ký hiệu ngưỡng này là $n$; trong scikit-learn, tham số tương ứng thường là `min_samples`.

Với mỗi điểm, ta tìm những điểm nằm trong bán kính $\varepsilon$. Theo định nghĩa thường dùng, chính điểm đang xét cũng được tính vào số điểm lân cận. Một vùng có đủ ít nhất `min_samples` điểm tạo ra điểm lõi. Thuật toán phát triển cụm từ lõi này qua các điểm lõi kết nối nhau; điểm biên nằm trong lân cận của một lõi nhưng bản thân không đủ đông để trở thành lõi. Điểm không thuộc lân cận của lõi nào là điểm nhiễu.

### 5.2. Ba loại điểm

- **Core point** (điểm lõi): có ít nhất `min_samples` điểm, tính cả chính nó, trong bán kính $\varepsilon$.
- **Border point** (điểm biên): chưa đủ láng giềng để là lõi, nhưng nằm trong vùng lân cận của một điểm lõi nên được nhận vào cụm.
- **Noise point** (điểm nhiễu): không nằm trong vùng lân cận của bất kỳ điểm lõi nào khi quá trình gán kết thúc.

Do đó, việc một điểm không phải lõi không đồng nghĩa chắc chắn là nhiễu. Điểm biên là trường hợp nằm sát mép vùng đông. Nhãn nhiễu thường được biểu diễn bằng `-1` trong scikit-learn; đây là quy ước nhãn, không phải một cụm dữ liệu thông thường.

### 5.3. DBSCAN phát triển cụm

1. Xét lân cận bán kính $\varepsilon$ quanh điểm chưa xử lý.
2. Nếu vùng đó đủ `min_samples`, điểm là lõi và khởi tạo một cụm.
3. Mở rộng cụm qua các điểm lõi kết nối được; nhận thêm điểm biên tiếp giáp.
4. Nếu một điểm không thể nối với vùng lõi nào, cuối cùng để nó là nhiễu.

```mermaid
flowchart TD
A["Chọn điểm và tìm lân cận epsilon"] --> B["Đủ min_samples trong lân cận"]
B -->|"Có"| C["Đánh dấu điểm lõi và mở rộng cụm"]
B -->|"Không"| D["Chờ xem có gần điểm lõi khác không"]
D --> E["Gán vào cụm hoặc giữ là nhiễu"]
C --> F["Tiếp tục đến khi hết điểm"]
E --> F
```

### 5.4. HDBSCAN tạo phân cấp mật độ

**HDBSCAN** (**Hierarchical DBSCAN**, DBSCAN phân cấp) xem cấu trúc cụm qua nhiều mức mật độ thay vì chỉ dùng một bán kính cố định. Trực giác là bắt đầu với các điểm riêng lẻ, rồi giảm dần ngưỡng mật độ để các vùng gần nhau dần liên kết. Quá trình này tạo một cấu trúc phân cấp kiểu **agglomerative clustering** (phân cụm kết tụ): các nhóm nhỏ kết hợp thành nhóm lớn hơn khi điều kiện nới lỏng.

Từ cây phân cấp, thuật toán tạo **condensed tree** (cây cô đặc), lược bỏ những nhánh không đáp ứng kích thước tối thiểu đã định. Sau đó nó chọn những cụm duy trì được qua nhiều mức mật độ, tức có **cluster stability** (độ ổn định cụm) cao. Nhờ xét nhiều mật độ, HDBSCAN có thể tự điều chỉnh lân cận theo mật độ địa phương và thường xử lý tốt hơn trường hợp có vùng đông lẫn vùng thưa.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> HDBSCAN không cần chọn một $\varepsilon$ toàn cục như DBSCAN, nhưng các triển khai thường vẫn có tham số như `min_samples` và `min_cluster_size`; vì vậy không nên hiểu là HDBSCAN hoàn toàn không cần tham số. DBSCAN cũng có bước duyệt, mở rộng cụm; “không lặp” ở đây nghĩa là không lặp cập nhật centroid như K-Means.
### 5.5. So sánh nhanh

| Khía cạnh | DBSCAN | HDBSCAN |
|---|---|---|
| Cơ chế | Mở rộng cụm từ lõi theo một $\varepsilon$ | Xây phân cấp qua nhiều mức mật độ rồi chọn cụm ổn định |
| Tham số chính | Bán kính $\varepsilon$ và `min_samples` | Thường gồm `min_cluster_size` và `min_samples`; không cần chọn $\varepsilon$ toàn cục |
| Hình dạng cụm | Có thể tìm hình dạng tùy ý nếu các vùng dày nối đúng | Có thể tìm hình dạng tùy ý và thích nghi vùng mật độ khác nhau |
| Nhiễu | Điểm không gần lõi nào được đánh dấu nhiễu | Cũng có thể để điểm không thuộc cụm ổn định là nhiễu |
| Khó khăn chính | Khó chọn một $\varepsilon$ phù hợp cho mọi vùng | Vẫn cần chọn kích thước cụm tối thiểu và hiểu tham số |

### 5.6. Hình dạng tùy ý và minh họa bán nguyệt

DBSCAN không áp đặt cụm phải là hình tròn quanh centroid. Trên dữ liệu hai bán nguyệt nhiễu được tạo bằng scikit-learn, các điểm dọc theo từng cung có thể nối qua những lân cận dày. Kết quả có thể tách hai bán nguyệt thành hai cụm, đồng thời để điểm rời xa các cung màu đen là nhiễu. Một minh họa từng bước có thể tô đen mọi điểm ban đầu, rồi tô xanh dương cho nhóm lõi đầu tiên, cam cho nhóm lõi tiếp theo và xanh lá cho một cụm nhỏ tách biệt. Màu chỉ giúp nhìn kết quả; bản chất là quan hệ lân cận và mật độ.

## 6. Giải thích chi tiết

### Chọn bán kính và ngưỡng mật độ

Nếu $\varepsilon$ quá nhỏ, nhiều điểm không có đủ láng giềng và bị đánh dấu nhiễu; các cụm có thể vỡ thành nhiều mảnh. Nếu $\varepsilon$ quá lớn, những vùng riêng biệt có thể nối với nhau thành một cụm. Tăng `min_samples` khiến điều kiện trở thành lõi nghiêm hơn, thường làm thuật toán thận trọng hơn với vùng thưa. Hai tham số tác động cùng nhau, nên hãy xem phân bố khoảng cách lân cận và kiểm tra kết quả trên các giá trị hợp lý thay vì chọn theo cảm giác.

> [!TIP] Chọn tham số
> Chuẩn hóa đặc trưng khi đơn vị khác nhau, rồi xem khoảng cách đến láng giềng thứ k để tìm một vùng chuyển tiếp có thể thử làm $\varepsilon$. Đây là gợi ý khởi đầu; cần kiểm tra hình dạng cụm, số điểm nhiễu và mục đích sử dụng.

> [!WARNING] Mật độ không đồng đều
> DBSCAN dùng cùng một $\varepsilon$ cho toàn bộ không gian. Một giá trị phù hợp ở khu vực thưa có thể làm vùng đông bị gộp; một giá trị phù hợp ở vùng đông lại có thể làm vùng thưa vỡ ra. Đây là lý do nên cân nhắc HDBSCAN khi mật độ địa phương thay đổi đáng kể.

### Vì sao HDBSCAN linh hoạt hơn

DBSCAN tạo quyết định dựa trên một ngưỡng bán kính. HDBSCAN xây dựng thứ bậc khi ngưỡng mật độ thay đổi, rồi giữ các nhánh có độ ổn định tốt. Cách này ít phụ thuộc vào một quyết định $\varepsilon$ duy nhất và thường ít nhạy với nhiễu, ngoại lai hơn. Tuy nhiên, kết quả vẫn phụ thuộc dữ liệu, thước đo khoảng cách, lựa chọn tham số và cách cài đặt; “ít nhạy” không có nghĩa là miễn nhiễm với dữ liệu xấu.

Ví dụ so sánh trong tài liệu khóa học dùng tọa độ kinh độ, vĩ độ của các bảo tàng ở Canada. DBSCAN với $n=3$, $\varepsilon=0.15$ tìm khoảng 10 cụm hợp lý, nhưng vùng dân cư đông được đánh dấu bằng elip đỏ bị gộp. HDBSCAN với `min_samples = 10` và `min_cluster_size = 3` tách ra nhiều cụm chi tiết hơn, nhất là phía đông đông dân, đồng thời làm rõ các vùng mật độ khác nhau và các dải cong. Các kết quả này là của ví dụ dữ liệu trong tài liệu khóa học; không thể suy ra rằng HDBSCAN luôn cho nhiều cụm hơn.

> [!NOTE] Tọa độ địa lý
> Kinh độ và vĩ độ không nên mặc định được xem như hai trục phẳng có cùng đơn vị khoảng cách ở mọi nơi. Với dữ liệu địa lý, hãy chọn phép đo phù hợp và lưu ý cách cài đặt diễn giải tọa độ; con số $\varepsilon=0.15$ trong ví dụ không phải ngưỡng phổ quát.

### Nhãn nhiễu và cách đọc kết quả

Nhãn `-1` không có nghĩa điểm đó sai hoặc vô dụng. Đó có thể là trường hợp hiếm nhưng có thật, hoặc điểm nằm trong vùng chuyển tiếp. Với dữ liệu bất thường, các điểm nhiễu đôi khi đáng để kiểm tra riêng. Cũng cần nhớ DBSCAN không lặp cập nhật centroid như K-Means: khi đã tìm lõi và mở rộng vùng lân cận, nó không liên tục tính lại tâm để phân hoạch. Dù vậy, bên trong vẫn có quá trình duyệt và mở rộng kết nối; gọi là “một lượt” chỉ nên hiểu là không có vòng lặp tối ưu centroid.

### Dùng trong Python

```python
from sklearn.cluster import DBSCAN
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(X)
model = DBSCAN(eps=0.4, min_samples=5)
labels = model.fit_predict(X_scaled)
noise_mask = labels == -1
```

`X` là ma trận số có các hàng là quan sát. Các con số trong đoạn mã là giá trị minh họa để cho thấy vị trí tham số, không phải cấu hình tốt cho mọi dữ liệu. `noise_mask` đánh dấu những quan sát chưa vào cụm. API HDBSCAN có thể đến từ thư viện riêng hoặc phiên bản scikit-learn tùy môi trường; hãy kiểm tra đúng gói và tham số đang cài trước khi thay model trong mã.

## 7. Ví dụ minh họa

Giả sử có ba nhóm tọa độ trên mặt phẳng: một dải cong dày, một nhóm nhỏ gần đó và một điểm nằm xa cả hai. Ta muốn gom nhóm mà chưa biết trước số cụm.

1. Chọn một $\varepsilon$ thử nghiệm và `min_samples`. Mỗi điểm xét những láng giềng trong bán kính đó; chưa cần chỉ định số cụm.
2. Các điểm giữa dải cong có đủ láng giềng trở thành lõi. Khi lõi kế tiếp nằm trong vùng nối của lõi trước, cụm được phát triển dọc theo đường cong thay vì bị ép thành một khối tròn.
3. Điểm sát mép dải có thể không đủ láng giềng làm lõi nhưng nằm gần lõi, nên được gán là biên. Điểm xa không gần lõi nào được để là nhiễu.
4. Nếu vùng dày và nhóm nhỏ có mật độ rất khác, một $\varepsilon$ có thể làm chúng bị gộp hoặc làm nhóm nhỏ rời rạc. Khi đó, thử HDBSCAN để xem nhánh nhóm nào ổn định qua nhiều mức mật độ; vẫn cần chọn cỡ cụm tối thiểu phù hợp với mục tiêu.

Lý do cách này hữu ích là nó kết hợp các điểm lõi kết nối được, không chỉ đo khoảng cách đến một tâm. Kết quả phải được kiểm tra bằng biểu đồ và kiến thức về dữ liệu; nhãn cụm tự thân chưa giải thích ý nghĩa thực tế của nhóm.

## 8. Thực hành

Có sáu điểm trên mặt phẳng: (0,0), (0,1), (1,0), (1,1), (5,5), (9,0). Hãy tưởng tượng dùng DBSCAN với $\varepsilon=1.5$ và `min_samples=3` (đếm cả điểm đang xét). Tự xác định lõi, biên và nhiễu.

- [ ] Đếm lân cận của từng điểm trong cụm bốn điểm gần gốc.
- [ ] Xác định điểm nào đủ điều kiện lõi.
- [ ] Kiểm tra điểm (5,5) và (9,0) có gần lõi nào không.
- [ ] Nêu vì sao đổi $\varepsilon$ có thể làm kết quả đổi.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Bốn điểm gần gốc đều cách nhau không quá $\sqrt{2}$, nhỏ hơn 1.5, nên mỗi điểm có ít nhất bốn điểm tính cả chính nó và đều là lõi. Chúng tạo thành một cụm. Điểm (5,5) và (9,0) cách xa cụm cũng như nhau, không nằm trong lân cận lõi nào nên bị đánh dấu nhiễu. Đây là phép tính tay bằng khoảng cách Euclid. Nếu tăng $\varepsilon$ đủ lớn, một điểm rời rạc có thể được nối vào cụm hoặc vùng riêng có thể gộp; vì vậy ngưỡng phải phản ánh thang đo dữ liệu.

</details>

## 9. Những lỗi thường gặp

- **Nhầm điểm biên với điểm nhiễu** — điểm biên gần lõi và được gán vào cụm; nhiễu không gần lõi nào.
- **Nhầm $\varepsilon$ với số cụm** — $\varepsilon$ là bán kính lân cận, DBSCAN suy ra số cụm từ cấu trúc mật độ.
- **Nhầm HDBSCAN không cần tham số** — không cần chọn một $\varepsilon$ toàn cục, nhưng thường vẫn cần đặt cỡ cụm tối thiểu và các tham số mật độ.
- **Nhầm “không lặp” với không có bước duyệt** — DBSCAN vẫn duyệt và mở rộng vùng; nó không lặp cập nhật centroid như K-Means.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích điểm lõi, điểm biên và điểm nhiễu bằng lời của bạn.
2. Điều gì có thể xảy ra nếu $\varepsilon$ được chọn quá nhỏ hoặc quá lớn?
3. HDBSCAN dùng độ ổn định cụm để làm gì?
4. Vì sao cần kiểm tra kết quả cụm bằng hiểu biết về miền dữ liệu?

## 11. Câu hỏi ôn tập

### Câu 1

DBSCAN cần người dùng chỉ định những tham số chính nào?

A. Số cụm và số vòng lặp tối đa  
B. Bán kính lân cận $\varepsilon$ và ngưỡng số điểm `min_samples`  
C. Số chiều và số centroid khởi tạo  
D. Tỷ lệ huấn luyện và nhãn mục tiêu  

**Đáp án:** B. **Giải thích:** DBSCAN cần bán kính và ngưỡng mật độ; nó không yêu cầu số cụm, centroid hay nhãn mục tiêu.

### Câu 2

Một điểm có đủ `min_samples` điểm trong lân cận $\varepsilon$, tính cả chính nó. Điểm đó được gọi là gì?

A. Điểm nhiễu  
B. Điểm biên  
C. Điểm lõi  
D. Centroid  

**Đáp án:** C. **Giải thích:** Đủ số láng giềng là điều kiện của điểm lõi. Điểm biên không đủ ngưỡng lõi nhưng ở gần lõi; centroid không phải loại điểm của DBSCAN.

### Câu 3

Khi nào một điểm thường được phân loại là điểm biên?

A. Nó không có bất kỳ láng giềng nào  
B. Nó có số điểm lân cận đạt ngưỡng lõi và tự khởi tạo cụm  
C. Nó là trung bình tọa độ của mọi cụm  
D. Nó chưa đạt ngưỡng lõi nhưng nằm trong vùng lân cận của một điểm lõi  

**Đáp án:** D. **Giải thích:** Điểm biên không đủ mật độ để là lõi nhưng được nhận vào cụm nhờ ở gần lõi. A thường mô tả nhiễu; B là lõi; C là centroid.

### Câu 4

Những nhận định nào đúng về HDBSCAN? (chọn nhiều)

A. Xây dựng phân cấp qua các mức mật độ khác nhau  
B. Chọn nhánh cụm ổn định qua nhiều mức mật độ  
C. Bắt buộc dùng cùng một $\varepsilon$ toàn cục như DBSCAN  
D. Luôn tạo ra nhiều cụm hơn DBSCAN  

**Đáp án:** A, B. **Giải thích:** HDBSCAN tạo phân cấp và chọn cụm ổn định. Nó không đòi hỏi một $\varepsilon$ toàn cục, và số cụm tùy dữ liệu cùng cấu hình.

### Câu 5

Đúng hay sai: DBSCAN có thể phát hiện cụm hình dạng cong nếu các điểm trong vùng đó nối với nhau qua mật độ lân cận.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** DBSCAN phát triển cụm qua các lõi liên kết, nên không bắt buộc cụm phải là vùng lồi quanh một centroid.

### Câu 6

Vì sao DBSCAN có thể xử lý không tốt dữ liệu có vùng mật độ rất khác nhau?

A. Thuật toán chỉ chạy được với dữ liệu có nhãn  
B. Thuật toán buộc chia dữ liệu thành đúng hai cụm  
C. Một bán kính toàn cục có thể quá lớn cho vùng dày và quá nhỏ cho vùng thưa  
D. Thuật toán chỉ dùng trung bình tọa độ làm tâm  

**Đáp án:** C. **Giải thích:** Cùng một $\varepsilon$ có thể gộp vùng dày nhưng làm phân mảnh vùng thưa. Ba lựa chọn còn lại mô tả sai DBSCAN hoặc nhầm với phương pháp khác.

### Câu 7

Tại sao một điểm không đủ điều kiện làm điểm lõi vẫn có thể thuộc về cụm DBSCAN?

**Đáp án:** Vì điểm đó có thể là điểm biên: nó nằm trong lân cận của một điểm lõi dù số láng giềng quanh chính nó chưa đạt `min_samples`. Do đó, “không phải lõi” chưa đủ để kết luận điểm là nhiễu.

## 12. Tóm tắt kiến thức

- DBSCAN phân cụm theo mật độ với hai tham số chính: bán kính $\varepsilon$ và ngưỡng `min_samples`.
- Điểm lõi khởi tạo, mở rộng cụm; điểm biên nằm gần lõi; điểm không gần lõi nào là nhiễu.
- DBSCAN tìm được cụm hình dạng tùy ý và không yêu cầu biết số cụm trước, nhưng nhạy với tham số và mật độ không đồng đều.
- HDBSCAN tạo phân cấp ở nhiều mức mật độ, cô đặc cây và chọn cụm ổn định; không cần $\varepsilon$ toàn cục nhưng vẫn có tham số cấu hình.
- Nhiễu có thể là điểm cần xem xét, không nhất thiết là dữ liệu sai; cần chuẩn hóa và chọn phép đo khoảng cách phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Machine Learning with Python (IBM).
- DBSCAN: Density-Based Spatial Clustering of Applications with Noise
- HDBSCAN: Hierarchical Density-Based Clustering
- Nearest-neighbor distance plot

## 14. Bài học tiếp theo

Tiếp tục với [Giảm chiều bằng PCA, t-SNE, UMAP và tạo đặc trưng](./04-giam-chieu-bang-pca-t-sne-umap-va-tao-dac-trung.md) để xem cách biến đổi dữ liệu giúp khám phá cấu trúc và chuẩn bị đặc trưng cho mô hình.
