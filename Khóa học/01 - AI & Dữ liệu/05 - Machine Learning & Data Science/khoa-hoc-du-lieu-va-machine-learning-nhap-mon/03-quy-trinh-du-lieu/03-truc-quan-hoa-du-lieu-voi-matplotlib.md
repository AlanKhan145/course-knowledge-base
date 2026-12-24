---
id: "ds-ml--10"
title: "Trực quan hóa dữ liệu với Matplotlib"
description: "Chọn và tạo biểu đồ Matplotlib để khám phá phân phối, ngoại lai, tương quan và quan hệ giữa các biến."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "hoc-may", "matplotlib", "truc-quan-hoa"]
objectives:
  - "Giải thích mục đích của histogram, density plot, box plot, correlation matrix plot và scatter matrix plot."
  - "So sánh các biểu đồ theo loại câu hỏi và kiểu dữ liệu cần khảo sát."
  - "Vận dụng Matplotlib để tạo biểu đồ có nhãn, tiêu đề và trục phù hợp."
  - "Nhận diện giới hạn và lỗi diễn giải thường gặp khi trực quan hóa dữ liệu."
prerequisites:
  - "Tiền xử lý: thiếu, ngoại lai, mã hóa và cân bằng"
assessment: true
---

# Trực quan hóa dữ liệu với Matplotlib
> [!SUMMARY] Tóm tắt nhanh
> Bài học hướng dẫn chọn biểu đồ để nhìn thấy phân phối, ngoại lai và quan hệ giữa các biến. Biểu đồ tốt giúp đặt câu hỏi đúng, nhưng không tự chứng minh nguyên nhân hay chất lượng mô hình.

## 1. Tổng quan
Sau khi làm sạch và biến đổi dữ liệu, ta cần kiểm tra xem dữ liệu trông như thế nào và các biến liên hệ ra sao. Bảng số thường khó cho thấy hình dạng phân phối hoặc nhóm điểm bất thường. **Data visualization** (trực quan hóa dữ liệu) biến các giá trị thành hình ảnh để con người nhận ra cấu trúc và đặt câu hỏi tiếp theo. Trong quy trình ở Pipeline học máy và khám phá dữ liệu, biểu đồ là công cụ khám phá và giao tiếp, không thay cho kiểm tra dữ liệu hay đánh giá mô hình.

## 2. Mục tiêu học tập
- [ ] Giải thích mục đích của histogram, density plot, box plot, correlation matrix plot và scatter matrix plot.
- [ ] So sánh các biểu đồ theo loại câu hỏi và kiểu dữ liệu cần khảo sát.
- [ ] Vận dụng Matplotlib để tạo biểu đồ có nhãn, tiêu đề và trục phù hợp.
- [ ] Nhận diện giới hạn và lỗi diễn giải thường gặp khi trực quan hóa dữ liệu.

## 3. Kiến thức cần chuẩn bị
Đọc [Tiền xử lý: thiếu, ngoại lai, mã hóa và cân bằng](./02-tien-xu-ly-thieu-ngoai-lai-ma-hoa-va-can-bang.md). Hãy nhớ rằng biến số đo lường được có thể có phân phối lệch, còn giá trị thiếu hoặc ngoại lai chưa xử lý có thể làm biểu đồ khó đọc. Một **feature** (đặc trưng) là cột mô tả đối tượng; mỗi hàng thường là một quan sát.

## 4. Thử đoán trước
1. Nếu muốn biết phần lớn giá trị nằm trong khoảng nào, bạn sẽ chọn biểu đồ nào?
2. Một ô tương quan âm trong ma trận có nghĩa là gì?
3. Nếu hai biến cùng tăng trong biểu đồ phân tán, điều đó có chứng minh biến này gây ra biến kia không?

## 5. Kiến thức cốt lõi
### 5.1. Vai trò của Matplotlib
**Matplotlib** là thư viện Python dùng để tạo biểu đồ tĩnh có thể tùy chỉnh. Ta có thể dùng `matplotlib.pyplot` để vẽ nhanh; dữ liệu thường đến từ danh sách, mảng NumPy hoặc cột trong DataFrame. Trước khi vẽ, hãy xác định câu hỏi: phân phối một biến, so sánh nhóm, hay khảo sát quan hệ giữa nhiều biến.

```python
import matplotlib.pyplot as plt

values = [2, 3, 3, 4, 5, 7, 8]
fig, ax = plt.subplots()
ax.hist(values, bins=4, edgecolor="black")
ax.set(title="Phân phối giá trị", xlabel="Giá trị", ylabel="Số quan sát")
plt.show()
```

`fig` là toàn bộ khung hình, `ax` là vùng trục chứa biểu đồ. Gắn nhãn và đơn vị giúp người đọc hiểu trục mà không cần đoán.

### 5.2. Histogram và density plot
**Histogram** (biểu đồ tần suất) chia miền giá trị thành các khoảng gọi là bin, rồi đếm số quan sát rơi vào từng khoảng. Nó hữu ích để nhận ra phân phối đối xứng, lệch, có nhiều đỉnh hoặc khoảng trống. Số lượng và độ rộng bin ảnh hưởng đáng kể đến hình dạng nhìn thấy.

**Density plot** (biểu đồ mật độ) biểu diễn một ước lượng đường cong trơn của phân phối. Nó giúp so sánh hình dáng, nhất là khi nhiều nhóm được vẽ chồng lên nhau, nhưng đường cong phụ thuộc tham số làm trơn. Density không phải là số đếm từng quan sát; diện tích dưới đường cong được chuẩn hóa thành một.

### 5.3. Box plot
**Box plot** (biểu đồ hộp) tóm tắt phân phối bằng trung vị, tứ phân vị và các điểm nằm xa phần lớn dữ liệu. Hộp trải từ tứ phân vị thứ nhất $Q_1$ đến thứ ba $Q_3$; chiều cao hộp là khoảng tứ phân vị $IQR=Q_3-Q_1$. Râu thường kéo tới các điểm trong phạm vi $1.5IQR$ tính từ hộp; điểm ngoài râu được đánh dấu riêng. Đây là quy ước phổ biến, không phải khẳng định rằng điểm đó chắc chắn là lỗi.

### 5.4. Correlation matrix plot
**Correlation matrix plot** (biểu đồ ma trận tương quan) dùng màu hoặc con số trong lưới để biểu diễn tương quan theo cặp giữa các biến số. Hệ số tương quan tuyến tính thường nằm trong đoạn từ $-1$ đến $1$: dấu cho biết chiều liên hệ, độ lớn cho biết mức độ liên hệ tuyến tính. Đường chéo thường là tương quan của biến với chính nó. Màu sắc cần có chú giải để người đọc biết giá trị tương ứng.

### 5.5. Scatter matrix plot
**Scatter matrix plot** (ma trận biểu đồ phân tán) đặt các biểu đồ phân tán cho từng cặp biến số vào lưới. Ô ngoài đường chéo cho thấy hình dạng quan hệ giữa hai biến; đường chéo thường trình bày phân phối riêng của từng biến. Biểu đồ này có ích khi muốn rà soát nhiều cặp, nhưng trở nên rối khi có quá nhiều biến hoặc điểm chồng lên nhau.

| Biểu đồ | Câu hỏi phù hợp | Cần lưu ý |
|---|---|---|
| Histogram | Giá trị tập trung ở đâu, phân phối có lệch không? | Kết quả đổi theo cách chia bin |
| Density plot | Đường phân phối của các nhóm khác nhau thế nào? | Độ trơn có thể che chi tiết |
| Box plot | Trung vị, độ phân tán và điểm xa là gì? | Không cho thấy mọi chi tiết phân phối |
| Correlation matrix plot | Cặp biến số nào liên hệ tuyến tính? | Tương quan không hàm ý nhân quả |
| Scatter matrix plot | Quan hệ từng cặp biến có hình dạng nào? | Nhiều biến làm lưới khó đọc |

## 6. Giải thích chi tiết
Một biểu đồ là phép tóm tắt có lựa chọn. Histogram gom nhiều giá trị thành khoảng; box plot nén phân phối thành vài mốc; ma trận tương quan nén quan hệ thành hệ số. Vì vậy, biểu đồ giúp phát hiện dấu hiệu cần điều tra, nhưng đôi khi che mất ngoại lệ, nhóm con hoặc quan hệ phi tuyến.

> [!TIP] Chọn theo câu hỏi
> Muốn xem phân phối một biến, bắt đầu với histogram hoặc density plot. Muốn so sánh trung vị và độ phân tán giữa nhóm, dùng box plot. Muốn rà cặp biến số, dùng scatter matrix và correlation matrix.

Độ rộng bin có thể làm histogram trông gồ ghề hoặc quá mượt. Khi phân tích, thử vài cấu hình hợp lý và đối chiếu với thống kê mô tả. Density plot cũng có thể tạo cảm giác có nhiều đỉnh khi mức làm trơn thấp hoặc xóa mất một đỉnh thật khi làm trơn quá mạnh.

> [!WARNING] Tương quan không nhân quả
> Hai biến cùng biến thiên có thể do yếu tố thứ ba, xu hướng chung hoặc cách thu thập dữ liệu. Tương quan bằng không cũng không loại trừ quan hệ phi tuyến. Hãy xem biểu đồ phân tán và bối cảnh trước khi kết luận.

Màu sắc, đơn vị và phạm vi trục có thể thay đổi cách người xem cảm nhận. Trục bị cắt không sai trong mọi tình huống, nhưng cần thể hiện rõ và không gây ấn tượng phóng đại. Với biến mã hóa thành số nhưng thực chất là danh mục, tương quan có thể không có ý nghĩa như biến đo lường.

## 7. Ví dụ minh họa
Giả sử một nhóm phân tích thời lượng giao hàng của các đơn. Họ muốn biết phân phối có lệch và có đơn bất thường hay không. Dữ liệu nhỏ dưới đây chỉ là ví dụ minh họa; các đặc điểm được mô tả từ chính danh sách, không phải thống kê thực tế.

1. Vẽ histogram để quan sát các khoảng thời gian có nhiều đơn. Đặt nhãn trục là “Ngày” và “Số đơn”, tiêu đề nêu rõ nội dung.
2. Vẽ box plot để xem trung vị và độ trải rộng. Nếu có điểm nằm ngoài râu, đánh dấu để kiểm tra lại, không tự động xóa.
3. Nếu có thêm số km vận chuyển, vẽ scatter plot giữa quãng đường và thời lượng, rồi xem correlation matrix. Tương quan dương có thể gợi ý hai biến tăng cùng nhau, nhưng chưa chứng minh quãng đường là nguyên nhân duy nhất.
4. So sánh nhóm tuyến đường bằng box plot nếu muốn xem phân phối giữa nhóm; không gộp các nhóm nếu điều đó che mất khác biệt.

Lý do dùng nhiều góc nhìn là mỗi biểu đồ trả lời câu hỏi khác nhau. Histogram cho hình dạng tổng thể, box plot tóm tắt độ phân tán, còn biểu đồ cặp giúp xem quan hệ.

## 8. Thực hành
Tạo biểu đồ cho danh sách thời lượng giả định `[1, 2, 2, 3, 4, 4, 5, 9]`. Viết chú thích ngắn về lựa chọn biểu đồ.

- [ ] Tạo histogram và đặt tiêu đề, nhãn hai trục.
- [ ] Thử thay số bin và ghi nhận điều gì thay đổi.
- [ ] Tạo box plot cho cùng danh sách.
- [ ] Nêu vì sao điểm xa không thể bị kết luận là lỗi chỉ từ biểu đồ.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Dùng `ax.hist(values, bins=4)` cho histogram và `ax.boxplot(values)` cho box plot. Histogram đổi cách gom giá trị khi thay `bins`, còn box plot tóm tắt trung vị và tứ phân vị. Điểm xa có thể là quan sát hợp lệ; cần kiểm tra ngữ cảnh và quy trình thu thập trước khi xử lý.

</details>

## 9. Những lỗi thường gặp
- **Nhầm histogram với density plot** — histogram đếm theo bin; density plot ước lượng đường phân phối trơn.
- **Nhầm điểm ngoài râu với lỗi dữ liệu** — đó là điểm đáng kiểm tra, chưa phải bằng chứng nhập sai.
- **Nhầm tương quan với nhân quả** — tương quan mô tả biến thiên cùng nhau, không xác định nguyên nhân.
- **Nhầm mã danh mục dạng số với đại lượng liên tục** — mã 1, 2, 3 có thể chỉ là nhãn, không có khoảng cách đo lường.

## 10. Giải thích bằng lời của bạn
1. Histogram trả lời câu hỏi nào về một biến?
2. Box plot giữ lại những thông tin tóm tắt nào?
3. Tương quan âm cho biết điều gì và không cho biết điều gì?
4. Khi nào scatter matrix trở nên khó sử dụng?

## 11. Câu hỏi ôn tập
### Câu 1
Bạn muốn xem các giá trị của một biến số tập trung trong những khoảng nào. Biểu đồ nào phù hợp nhất?

A. Histogram  
B. Correlation matrix plot  
C. Scatter matrix plot  
D. Box plot  

**Đáp án:** A. **Giải thích:** Histogram đếm quan sát theo khoảng; các biểu đồ còn lại chủ yếu tóm tắt quan hệ cặp hoặc phân phối theo cách khác.

### Câu 2
Một box plot có điểm được vẽ ngoài râu. Cách hiểu nào phù hợp nhất?

A. Quan sát đó chắc chắn bị nhập sai.  
B. Quan sát đó đáng kiểm tra thêm trong bối cảnh dữ liệu.  
C. Trung vị của biến chắc chắn bằng điểm đó.  
D. Toàn bộ các giá trị còn lại đều không hợp lệ.  

**Đáp án:** B. **Giải thích:** Điểm ngoài râu được xem là xa theo quy ước; cần kiểm tra chứ không thể kết luận là lỗi.

### Câu 3
Hai biến có tương quan tuyến tính âm. Điều nào được hỗ trợ trực tiếp nhất?

A. Biến thứ nhất gây ra biến thứ hai giảm.  
B. Hai biến không thể có ngoại lệ.  
C. Giá trị cao của biến này thường đi cùng giá trị thấp của biến kia.  
D. Mọi cặp quan sát đều tuân theo một đường thẳng hoàn hảo.  

**Đáp án:** C. **Giải thích:** Tương quan âm mô tả xu hướng tuyến tính ngược chiều, không chứng minh nhân quả hay quan hệ hoàn hảo.

### Câu 4
Bạn muốn rà soát nhiều cặp biến số bằng các biểu đồ phân tán được sắp thành lưới. Nên dùng gì?

A. Density plot  
B. Histogram  
C. Box plot  
D. Scatter matrix plot  

**Đáp án:** D. **Giải thích:** Scatter matrix bố trí biểu đồ phân tán cho các cặp biến trong một lưới.

### Câu 5
Đâu là nhận định đúng về histogram và density plot? (chọn nhiều)

A. Histogram thay đổi hình dạng khi đổi cách chia bin.  
B. Density plot luôn hiển thị số lượng quan sát trong từng bin.  
C. Density plot dùng đường cong trơn để biểu diễn phân phối ước lượng.  
D. Cả hai đều chứng minh nguyên nhân của một hiện tượng.  

**Đáp án:** A, C. **Giải thích:** Bin quyết định cách gom giá trị trong histogram; density plot biểu diễn ước lượng trơn. Cả hai mô tả dữ liệu, không chứng minh nhân quả.

### Câu 6
Đúng hay sai: ma trận tương quan có thể giúp nhận ra các cặp biến số liên hệ tuyến tính, nhưng tương quan không tự chứng minh quan hệ nhân quả.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Ma trận tương quan tóm tắt liên hệ tuyến tính theo cặp; kết luận nguyên nhân cần bằng chứng và thiết kế phù hợp.

### Câu 7
Vì sao nên ghi tên biến và đơn vị lên trục của biểu đồ Matplotlib?

**Đáp án:** Nhãn trục giúp người đọc biết mỗi chiều biểu diễn đại lượng nào và đo bằng đơn vị gì. Nhờ đó, biểu đồ dễ diễn giải và ít gây nhầm lẫn.

## 12. Tóm tắt kiến thức
- Histogram cho thấy số quan sát theo khoảng; density plot cho thấy ước lượng phân phối trơn.
- Box plot tóm tắt trung vị, tứ phân vị và đánh dấu điểm xa theo quy ước.
- Correlation matrix plot giúp rà liên hệ tuyến tính giữa các biến số.
- Scatter matrix plot cho phép xem quan hệ giữa nhiều cặp biến, nhưng dễ rối khi có nhiều cột.
- Tiêu đề, nhãn trục, đơn vị và chú giải làm biểu đồ rõ nghĩa hơn.
- Biểu đồ hỗ trợ khám phá; cần bối cảnh và kiểm tra thêm trước khi kết luận.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Khoa học dữ liệu và Machine Learning nhập môn với Python.
- Matplotlib Pyplot
- Histogram, kernel density estimation, box plot và hệ số tương quan

## 14. Bài học tiếp theo
Tiếp tục với [Ôn tập: Chuẩn bị và trực quan hóa dữ liệu](./04-on-tap-chuan-bi-va-truc-quan-hoa-du-lieu.md) để củng cố cách chọn biểu đồ và kết nối trực quan hóa với các bước chuẩn bị dữ liệu.
