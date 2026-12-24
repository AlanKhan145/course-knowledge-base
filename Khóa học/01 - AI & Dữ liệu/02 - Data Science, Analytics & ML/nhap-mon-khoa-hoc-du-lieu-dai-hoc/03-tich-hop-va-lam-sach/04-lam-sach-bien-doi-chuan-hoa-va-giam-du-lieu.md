---
id: "nmkhdl--13"
title: "Làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu"
description: "Sau bài này, người học chọn và áp dụng được các cách làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu phù hợp với mục tiêu phân tích."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["khoa-hoc-du-lieu", "lam-sach-du-lieu", "chuan-hoa", "bien-doi-du-lieu"]
objectives:
  - "Giải thích được các tác vụ làm sạch, biến đổi và giảm dữ liệu."
  - "So sánh được các cách xử lý giá trị thiếu, nhiễu, không nhất quán và chuẩn hóa."
  - "Vận dụng được quy trình kiểm tra trước và sau khi làm sạch dữ liệu."
  - "Nhận biết được các cách giảm dữ liệu và giới hạn của chúng."
prerequisites:
  - "Tiền xử lý và chất lượng dữ liệu"
assessment: true
---

# Làm sạch, biến đổi, chuẩn hóa và giảm dữ liệu

> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách sửa vấn đề trong dữ liệu, đưa dữ liệu về dạng phù hợp và thu gọn dữ liệu mà vẫn giữ thông tin cần cho phân tích. Mỗi phép xử lý cần có lý do và được kiểm tra trước, sau.

## 1. Tổng quan

Sau khi đánh giá chất lượng dữ liệu, người làm dữ liệu cần chọn thao tác cụ thể để xử lý các vấn đề đã phát hiện. Một giá trị thiếu, một đơn vị đo không thống nhất và một điểm nhiễu không thể được xử lý bằng cùng một quy tắc. Biến đổi dữ liệu còn giúp các cột có dạng phù hợp hơn để tổng hợp hoặc đưa vào mô hình. Bài này nối tiếp [Tiền xử lý và chất lượng dữ liệu](./03-tien-xu-ly-va-chat-luong-du-lieu.md), tập trung vào lựa chọn và kiểm chứng thao tác.

## 2. Mục tiêu học tập

- [ ] Giải thích được các tác vụ làm sạch, biến đổi và giảm dữ liệu.
- [ ] So sánh được các cách xử lý giá trị thiếu, nhiễu, không nhất quán và chuẩn hóa.
- [ ] Vận dụng được quy trình kiểm tra trước và sau khi làm sạch dữ liệu.
- [ ] Nhận biết được các cách giảm dữ liệu và giới hạn của chúng.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Tiền xử lý và chất lượng dữ liệu](./03-tien-xu-ly-va-chat-luong-du-lieu.md), giới thiệu các dạng vấn đề chất lượng dữ liệu. Cần nhớ rằng giá trị thiếu khác với giá trị bằng không; hai giá trị chỉ tương đương khi ngữ cảnh nghiệp vụ xác nhận điều đó. Cũng cần phân biệt một ngoại lệ có thể là lỗi nhập liệu với một quan sát hiếm nhưng hợp lệ.

## 4. Thử đoán trước

1. Nếu điền mọi giá trị thiếu bằng trung bình toàn bộ dữ liệu, điều gì có thể bị che khuất?
2. Chuẩn hóa một cột có làm thay đổi thứ tự lớn nhỏ giữa các giá trị không?
3. Khi giảm số cột, làm thế nào biết phần thông tin quan trọng còn được giữ?

## 5. Kiến thức cốt lõi

### 5.1. Bốn nhóm tác vụ tiền xử lý

**Data cleaning** (làm sạch dữ liệu) xử lý giá trị thiếu, nhiễu, ngoại lệ và mâu thuẫn. **Data integration** (tích hợp dữ liệu) kết hợp nhiều cơ sở dữ liệu hoặc nguồn thành một hệ nhất quán. **Data transformation** (biến đổi dữ liệu) đổi dạng hoặc thang đo, gồm làm mịn, kết tập, khái quát hóa, chuẩn hóa và xây dựng đặc trưng. **Data reduction** (giảm dữ liệu) tìm biểu diễn gọn hơn mà vẫn bảo toàn kết quả phân tích cần thiết.

**Data discretization** (rời rạc hóa) đặc biệt hữu ích với dữ liệu số: biến giá trị liên tục thành các khoảng hoặc lớp. Nó là một cách biến đổi, đồng thời có thể giúp dữ liệu gọn và dễ diễn giải hơn.

### 5.2. Xử lý thiếu, nhiễu và không nhất quán

Có thể bỏ bản ghi thiếu nếu số bản ghi như vậy ít và việc bỏ không làm lệch nhóm quan trọng. Có thể tra cứu từng giá trị, nhưng việc này thường tốn công và không khả thi ở quy mô lớn. Giá trị hằng toàn cục như “unknown” hoặc “NULL” có thể giữ dấu vết rằng thông tin chưa biết, nhất là với dữ liệu phân loại; không nên xem chuỗi “NULL” như một giá trị số.

Với dữ liệu số, trung vị thường ít bị kéo lệch bởi giá trị cực đoan hơn trung bình. Một lựa chọn khác là dùng trung bình trong từng lớp, chẳng hạn theo nhóm sản phẩm, nếu nhóm đó có ý nghĩa và có đủ dữ liệu. Cũng có thể ước lượng giá trị có khả năng cao nhất bằng hồi quy, suy luận Bayesian hoặc cây quyết định. Các cách ước lượng này cần được xem như dự đoán, không phải giá trị quan sát thực.

**Noise** (nhiễu) là biến động hoặc sai số không phản ánh tín hiệu cần phân tích. **Binning** (chia bin, gom vào khoảng) sắp xếp giá trị rồi chia thành các khoảng; có thể làm mịn từng khoảng bằng trung vị, trung bình hoặc biên của khoảng. **Clustering** (gom cụm) giúp phát hiện điểm tách xa nhóm, nhưng điểm lẻ không tự động là lỗi. **Regression** (hồi quy) có thể mô tả xu hướng để làm mịn. Cách bán tự động kết hợp mô hình với người rà soát để xử lý trường hợp khó.

Dữ liệu không nhất quán có thể được kiểm tra bằng tài liệu tham chiếu bên ngoài hoặc công cụ. Hệ thống có thể phát hiện vi phạm ràng buộc như mã khách hàng không tồn tại, hoặc quan hệ phụ thuộc hàm bị vi phạm. Dữ liệu dư thừa cũng cần chỉnh sửa cẩn thận để các bản ghi tương ứng không mâu thuẫn.

### 5.3. Quy trình làm sạch theo mức

Bắt đầu bằng việc chọn các trường liên quan và bỏ trường không phục vụ câu hỏi phân tích. Tiếp đó chuẩn hóa định dạng và kiểu dữ liệu của từng trường. Rà soát giá trị đơn lẻ, rồi tập giá trị và toàn bản ghi để phát hiện giá trị không hợp lệ hoặc ngoại lai. Sau đó kiểm tra quan hệ giữa các bảng và giữa nhiều quan hệ để bảo đảm liên kết logic vẫn đúng. Cuối cùng, thu nhận phản hồi người dùng và giải quyết thủ công những trường hợp không thể tự động xử lý bằng quy tắc chuẩn.

### 5.4. Tích hợp và dư thừa

**Data integration** là kết hợp dữ liệu nhiều nguồn thành một hệ dữ liệu nhất quán. Cần lập lược đồ trung gian để thống nhất tên và ý nghĩa trường, ví dụ `A.cust-id` và `B.cust-#` có thể cùng biểu diễn mã khách hàng. Cần nhận diện thực thể trùng nhau: “Bill Clinton” và “William Clinton” có thể là cùng người, nhưng chỉ gộp khi có căn cứ định danh.

Xung đột còn đến từ cách biểu diễn và thang đo. Ví dụ, cùng một đại lượng nhưng một nguồn lưu centimet, nguồn khác lưu mét. Dữ liệu phái sinh cũng có thể dư thừa: doanh thu năm có thể được tính từ doanh thu tháng. Phân tích tương quan có thể gợi ý thuộc tính dư thừa, nhưng tương quan không tự chứng minh hai cột có cùng ý nghĩa. Tích hợp cẩn thận giúp giảm dư thừa, mâu thuẫn và chi phí khai thác.

### 5.5. Các phép biến đổi và chuẩn hóa

**Smoothing** (làm mịn) giảm nhiễu; **aggregation** (kết tập) tổng kết dữ liệu, như cộng doanh thu theo tháng; **generalization** (khái quát hóa) chuyển chi tiết thành mô tả tổng quát, như địa chỉ cụ thể thành tỉnh. **Feature engineering** (kỹ nghệ đặc trưng) tạo đặc trưng có ý nghĩa từ dữ liệu thô, chẳng hạn tính thời gian giao hàng từ thời điểm gửi và nhận.

**Normalization** (chuẩn hóa) co kéo giá trị về thang phù hợp. Với min-max, một giá trị $x$ được ánh xạ từ khoảng quan sát $[x_{min},x_{max}]$ sang $[NewMin,NewMax]$:

$$x' = NewMin + \frac{x-x_{min}}{x_{max}-x_{min}}(NewMax-NewMin)$$

**Z-score** (chuẩn hóa điểm z) biểu diễn khoảng cách tính theo độ lệch chuẩn:

$$z = \frac{x-mu}{sigma}$$

Trong đó $mu$ là trung bình và $sigma$ là độ lệch chuẩn. Nếu độ lệch chuẩn bằng không, cột là hằng số và không thể áp dụng phép chia này.

**Decimal scaling** (chuẩn hóa theo thang thập phân) chia giá trị cho lũy thừa của 10 để đưa độ lớn về khoảng $[-1,1]$. Chọn $j$ nhỏ nhất sao cho mọi giá trị $x$ sau phép chia $x/10^j$ nằm trong khoảng đó; $j$ phụ thuộc số chữ số của giá trị tuyệt đối lớn nhất.

| Phép biến đổi | Ý tưởng | Điểm cần lưu ý |
|---|---|---|
| Min-max | Ánh xạ vào khoảng đích | Giá trị cực đoan ảnh hưởng khoảng quan sát |
| Z-score | Đo độ lệch theo độ lệch chuẩn | Không có nghĩa là mọi giá trị nằm trong khoảng cố định |
| Decimal scaling | Dời dấu thập phân bằng lũy thừa 10 | Chọn số mũ theo độ lớn lớn nhất |
| Kết tập | Tổng kết theo nhóm hoặc thời gian | Mất chi tiết ở cấp bản ghi |
| Rời rạc hóa | Chia giá trị liên tục thành lớp | Ranh giới lớp ảnh hưởng kết quả |

### 5.6. Giảm dữ liệu

Giảm dữ liệu nhằm tạo biểu diễn nhỏ hơn nhưng vẫn giữ kết quả phân tích cần thiết. **Dimensionality reduction** (giảm chiều) gồm lựa chọn đặc trưng và trích rút đặc trưng. Lựa chọn giữ một số cột ban đầu; **PCA** (phân tích thành phần chính) tạo trục mới tóm tắt biến thiên và có thể làm giảm số chiều.

**Data compression** (nén dữ liệu) biểu diễn dữ liệu bằng dạng gọn hơn; với văn bản, một bước thường gặp là chuyển nội dung thành đặc trưng số để máy xử lý. Gom cụm có thể thay nhiều quan sát bằng mô tả nhóm trong một số bài toán. Rời rạc hóa biến liên tục thành lớp. Các phương án này đều có thể làm mất chi tiết, nên phải đánh giá theo mục tiêu.

Sơ đồ quy trình:

```mermaid
flowchart TD
A["Phát hiện vấn đề"] --> B["Chọn phép xử lý"]
B --> C["Ghi lại quy tắc"]
C --> D["Kiểm tra dữ liệu sau xử lý"]
D --> E["So sánh trước và sau"]
E --> F["Điều chỉnh khi cần"]
```

## 6. Giải thích chi tiết

Không có một cách điền thiếu tốt cho mọi cột. Nếu thiếu hoàn toàn ngẫu nhiên và số lượng ít, bỏ bản ghi có thể chấp nhận. Nếu việc thiếu tập trung ở một nhóm, bỏ hàng loạt có thể làm nhóm đó biến mất. Trung vị phù hợp khi phân phối lệch hoặc có ngoại lệ; trung bình theo lớp hữu ích khi các lớp khác nhau rõ rệt. Mô hình suy luận có thể tận dụng quan hệ giữa các cột nhưng đưa thêm giả định và bất định.

> [!TIP] Giữ dấu vết
> Tạo cột đánh dấu giá trị ban đầu bị thiếu trước khi điền. Nhờ đó, phân tích có thể phân biệt giá trị quan sát với giá trị được ước lượng.

Ngoại lệ cần được xem trong ngữ cảnh. Một đơn hàng có giá trị cao có thể là lỗi nhập thừa số 0, nhưng cũng có thể là giao dịch hợp lệ. Chia bin và hồi quy làm mịn có thể giảm biến động, song làm mất các thay đổi thật. Gom cụm hỗ trợ phát hiện điểm bất thường chứ không quyết định thay người phân tích.

> [!WARNING] Tránh rò rỉ
> Khi dữ liệu được chia thành tập huấn luyện và kiểm tra, hãy ước lượng tham số điền thiếu và chuẩn hóa trên tập huấn luyện rồi áp dụng sang tập kiểm tra. Nếu dùng cả tập kiểm tra để tính trung bình hoặc min-max, thông tin đánh giá có thể lọt vào quá trình huấn luyện.

Hiệu quả làm sạch cần tiêu chí rõ, chẳng hạn số vi phạm quy tắc còn lại hoặc tỷ lệ định dạng hợp lệ. So sánh trước và sau trên cùng một tập dữ liệu giúp tránh nhầm thay đổi dữ liệu với thay đổi mẫu. Ngoài chỉ số, cần kiểm tra mẫu bản ghi và hỏi người dùng cuối xem kết quả có hợp lý về nghiệp vụ không.

Giảm chiều và nén cũng cần cân nhắc khả năng diễn giải. Chọn đặc trưng có thể bỏ sót tương tác; PCA tạo trục mới khó diễn giải trực tiếp. Nén có thể mất thông tin nếu là nén có mất mát. Vì vậy cần nêu rõ mục tiêu được bảo toàn, thay vì khẳng định dữ liệu vẫn nguyên vẹn hoàn toàn.

## 7. Ví dụ minh họa

Giả sử một cửa hàng gộp bảng giao dịch từ hai hệ thống. Một bảng ghi thời gian giao hàng bằng ngày, bảng khác bằng giờ; cột mã khách hàng có hai tên `cust-id` và `cust-#`. Một vài thời gian bị thiếu, và có một giá trị âm.

Bước một, lập lược đồ trung gian, đổi tên hai trường mã về một tên thống nhất và xác minh mã khách hàng trùng thực thể bằng khóa hoặc thông tin tham chiếu. Chỉ dựa vào tên người gần giống thì chưa đủ để gộp.

Bước hai, đổi thời gian về cùng đơn vị. Nếu nguồn lưu giờ, quy đổi sang ngày theo quy ước đã chọn và ghi quy ước đó. Kiểm tra các giá trị âm: nếu thời gian giao hàng không thể âm theo nghiệp vụ, coi là vi phạm cần sửa từ nguồn hoặc đánh dấu không hợp lệ, không tự chuyển thành số dương.

Bước ba, xử lý thiếu. Nếu có thể tra hệ thống gốc thì dùng giá trị đã xác minh. Nếu không, giữ nhãn thiếu hoặc điền trung vị của nhóm phù hợp, đồng thời đánh dấu bản ghi đã được điền. Không lấy trung bình toàn bộ một cách máy móc nếu các nhóm có thời gian giao hàng khác nhau.

Bước bốn, chuẩn hóa cho mô hình. Tính min và max từ tập huấn luyện rồi ánh xạ thời gian đã kiểm tra về khoảng [0,1]. Bước năm, so sánh trước và sau: số giá trị thiếu, số giá trị âm, đơn vị, bản ghi trùng và phân bố theo nhóm. Kết quả phải đáp ứng tiêu chí đã định, không chỉ “trông sạch hơn”.

## 8. Thực hành

Một bảng khách hàng có cột tuổi, tỉnh, chi tiêu tháng và mã khách hàng; tuổi thiếu ở vài hàng, tỉnh có cách viết hoa khác nhau, chi tiêu có một giá trị âm, và hai nguồn đặt tên mã khác nhau. Hãy lập kế hoạch xử lý trước khi phân tích chi tiêu theo tỉnh.

- [ ] Nêu cách thống nhất tên trường và xác minh bản ghi trùng.
- [ ] Chọn cách xử lý tuổi thiếu và giải thích điều kiện áp dụng.
- [ ] Đề xuất cách xử lý tỉnh và giá trị chi tiêu âm.
- [ ] Chọn một phép chuẩn hóa cho chi tiêu, nêu dữ liệu dùng để tính tham số.
- [ ] Nêu ít nhất hai phép kiểm tra trước và sau.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Thống nhất tên mã trong lược đồ trung gian, rồi đối chiếu khóa và thông tin tham chiếu trước khi gộp khách hàng. Với tuổi, tra nguồn gốc nếu được; nếu không, có thể dùng trung vị theo nhóm phù hợp và thêm cờ đánh dấu đã điền. Chuẩn hóa cách viết tỉnh bằng bảng tên chuẩn. Giá trị chi tiêu âm cần xác minh giao dịch hoặc quy tắc hoàn tiền, không tự đổi dấu. Có thể dùng min-max cho chi tiêu sau khi xác minh giá trị hợp lệ; tham số min và max lấy từ tập huấn luyện nếu mục tiêu là mô hình dự đoán. So sánh số thiếu, số âm, số mã trùng và định dạng tỉnh trước/sau.

</details>

## 9. Những lỗi thường gặp

- **Nhầm thiếu với bằng không** — thiếu nghĩa là chưa biết; số không là một giá trị quan sát có thể hợp lệ.
- **Nhầm ngoại lệ với lỗi** — ngoại lệ cần điều tra theo ngữ cảnh trước khi loại bỏ.
- **Nhầm chuẩn hóa với làm sạch** — chuẩn hóa đổi thang đo; nó không sửa sai đơn vị hoặc mã nhập sai.
- **Nhầm giảm dữ liệu với xóa tùy tiện** — giảm dữ liệu phải giữ thông tin cần cho câu hỏi phân tích.

## 10. Giải thích bằng lời của bạn

1. Vì sao cách xử lý dữ liệu thiếu cần phụ thuộc vào nguyên nhân và ngữ cảnh?
2. Hãy mô tả khác nhau giữa min-max và z-score.
3. Nêu một rủi ro khi loại ngoại lệ tự động.
4. Bạn sẽ kiểm tra thế nào để biết một phép giảm dữ liệu vẫn phù hợp mục tiêu?

## 11. Câu hỏi ôn tập

### Câu 1

Mục tiêu chính của giảm dữ liệu là gì?

A. Tạo biểu diễn nhỏ hơn nhưng vẫn giữ kết quả phân tích cần thiết  
B. Xóa mọi cột có tương quan với nhau  
C. Biến mọi giá trị thành chuỗi ký tự để lưu thống nhất  
D. Thay các giá trị thiếu bằng số không trước khi phân tích  

**Đáp án:** A. **Giải thích:** Giảm dữ liệu tìm biểu diễn gọn hơn mà vẫn đáp ứng kết quả phân tích; các lựa chọn còn lại là thao tác không phù hợp hoặc không phải mục tiêu.

### Câu 2

Khi cột số có phân phối lệch và một vài giá trị cực đoan, cách điền thiếu nào thường ít bị các giá trị cực đoan kéo lệch?

A. Giá trị lớn nhất  
B. Trung vị  
C. Tổng của cột  
D. Một hằng số tùy ý không ghi lại  

**Đáp án:** B. **Giải thích:** Trung vị dựa trên thứ tự và thường bền vững hơn trung bình trước giá trị cực đoan; các cách khác không phản ánh trung tâm dữ liệu phù hợp.

### Câu 3

Z-score được tính theo công thức nào?

A. $z = x + mu + sigma$  
B. $z = \frac{x}{mu-sigma}$  
C. $z = \frac{x-mu}{sigma}$  
D. $z = mu - xsigma$  

**Đáp án:** C. **Giải thích:** Z-score lấy giá trị trừ trung bình rồi chia độ lệch chuẩn; các biểu thức khác không biểu diễn khoảng cách chuẩn hóa.

### Câu 4

Chọn các cách có thể thuộc giảm chiều dữ liệu (chọn nhiều).

A. Xóa mọi bản ghi có một ô trống  
B. Lựa chọn một tập con đặc trưng phù hợp  
C. Tính tổng doanh thu theo tháng  
D. Trích rút đặc trưng bằng PCA  

**Đáp án:** B, D. **Giải thích:** Lựa chọn đặc trưng và PCA là các hướng giảm chiều; xóa hàng và kết tập theo tháng không nhất thiết giảm số chiều.

### Câu 5

Đúng hay sai: Một điểm nằm xa các cụm còn lại luôn là lỗi dữ liệu và cần bị xóa.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Điểm xa có thể là quan sát hiếm nhưng hợp lệ; cần điều tra ngữ cảnh trước khi loại bỏ.

### Câu 6

Phương pháp nào dùng các khoảng giá trị và có thể làm mịn mỗi khoảng bằng trung vị?

A. Chuẩn hóa z-score  
B. Khái quát hóa  
C. Tích hợp lược đồ  
D. Binning  

**Đáp án:** D. **Giải thích:** Binning chia giá trị đã sắp xếp thành khoảng và có thể thay giá trị trong khoảng bằng trung vị, trung bình hoặc biên.

### Câu 7

Vì sao cần so sánh dữ liệu trước và sau làm sạch trên cùng một tập dữ liệu?

**Đáp án:** So sánh trên cùng một tập giúp xác định thay đổi đến từ thao tác làm sạch thay vì do hai mẫu dữ liệu khác nhau. Cần có tiêu chí rõ và kiểm tra cả chất lượng lẫn tính hợp lý nghiệp vụ.

## 12. Tóm tắt kiến thức

- Làm sạch xử lý thiếu, nhiễu, ngoại lệ và không nhất quán; tích hợp thống nhất nhiều nguồn.
- Điền thiếu, làm mịn và sửa mâu thuẫn đều cần dựa trên ngữ cảnh, quy tắc và dấu vết xử lý.
- Biến đổi gồm làm mịn, kết tập, khái quát hóa, chuẩn hóa và xây dựng đặc trưng.
- Min-max ánh xạ vào khoảng đích; z-score dùng trung bình và độ lệch chuẩn; decimal scaling dùng lũy thừa 10.
- Giảm dữ liệu gồm giảm chiều, nén, gom cụm và rời rạc hóa; cần kiểm tra thông tin quan trọng còn được giữ.
- Đánh giá bằng tiêu chí rõ, trên cùng tập dữ liệu, và so sánh trước với sau.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Nhập môn khoa học dữ liệu
- Data preprocessing
- Data cleaning
- Data integration
- Feature engineering
- Dimensionality reduction

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Tích hợp và làm sạch dữ liệu](./05-on-tap-tich-hop-va-lam-sach-du-lieu.md) để luyện chọn thao tác và kiểm tra chất lượng trong các tình huống tổng hợp.
