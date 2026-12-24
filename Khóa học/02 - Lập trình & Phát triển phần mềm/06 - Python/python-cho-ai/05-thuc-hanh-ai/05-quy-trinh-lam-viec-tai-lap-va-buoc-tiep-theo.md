---
id: "pyai--29"
title: "Quy trình làm việc tái lập và bước tiếp theo"
description: "Thiết kế quy trình Python có thể chạy lại, kiểm tra đầu ra và xác định lộ trình học tiếp về học máy có trách nhiệm."
order: 5
duration: 25
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "tái-lập", "đạo-đức-dữ-liệu"]
objectives:
  - "Giải thích vai trò của seed, phiên bản thư viện và cấu trúc dự án trong tính tái lập."
  - "Thiết kế cấu trúc notebook và script với đầu vào, đầu ra được quản lý rõ ràng."
  - "Vận dụng checklist để lưu kết quả và kiểm tra một quy trình có thể chạy lại."
  - "Liệt kê các kiến thức cần học tiếp về scikit-learn, đánh giá mô hình và đạo đức dữ liệu."
prerequisites:
  - "Dự án tích hợp: khám phá dữ liệu và báo cáo"
assessment: true
---

# Quy trình làm việc tái lập và bước tiếp theo

> [!SUMMARY] Tóm tắt nhanh
> Một quy trình tái lập giúp người khác, hoặc chính bạn sau này, chạy lại phân tích và hiểu kết quả được tạo ra như thế nào. Bài học nối dự án dữ liệu với các kỹ năng học máy và sử dụng dữ liệu có trách nhiệm.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Trong dự án dữ liệu, một con số hoặc biểu đồ chỉ hữu ích khi ta biết nó đến từ dữ liệu nào, cách xử lý nào và phiên bản công cụ nào. Nếu mỗi lần chạy cho một kết quả khác mà không có lý do rõ ràng, việc tìm lỗi và so sánh trở nên khó khăn. Bài này đưa ra cách tổ chức công việc để có thể chạy lại, kiểm tra và chia sẻ kết quả. Đây cũng là bước chuyển từ thực hành dữ liệu tự sinh sang học mô hình máy học có đánh giá và trách nhiệm.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của seed, phiên bản thư viện và cấu trúc dự án trong tính tái lập.
- [ ] Thiết kế cấu trúc notebook và script với đầu vào, đầu ra được quản lý rõ ràng.
- [ ] Vận dụng checklist để lưu kết quả và kiểm tra một quy trình có thể chạy lại.
- [ ] Liệt kê các kiến thức cần học tiếp về scikit-learn, đánh giá mô hình và đạo đức dữ liệu.

## 3. Kiến thức cần chuẩn bị

Xem lại [Dự án tích hợp: khám phá dữ liệu và báo cáo](./04-du-an-tich-hop-kham-pha-du-lieu-va-bao-cao.md). Bạn nên nhớ cách đọc dữ liệu, làm sạch, tóm tắt và lưu kết quả. Một quy trình phân tích thường có đầu vào, các bước biến đổi và đầu ra; mỗi bước cần được mô tả đủ rõ để người khác hiểu.

## 4. Thử đoán trước

1. Vì sao cùng một mã có thể tạo dữ liệu ngẫu nhiên khác nhau ở hai lần chạy?
2. Nếu chỉ lưu biểu đồ cuối cùng mà không lưu mã và cấu hình, người khác có thể kiểm tra kết quả đến mức nào?
3. Khi mô hình cho điểm đánh giá tốt, điều đó đã đủ để kết luận nên dùng mô hình chưa?

## 5. Kiến thức cốt lõi

### 5.1. Tính tái lập là gì?

**Reproducibility** (tính tái lập) là khả năng chạy lại quy trình với dữ liệu, mã, cấu hình và môi trường được ghi nhận để kiểm tra cách tạo ra kết quả. Tái lập không đồng nghĩa mọi phần mềm trên mọi máy luôn cho đầu ra giống từng bit. Khác biệt phần cứng, thư viện hoặc thuật toán song song có thể ảnh hưởng kết quả. Mục tiêu thực tế là làm rõ các yếu tố và giữ chúng ổn định trong phạm vi dự án.

Một quy trình thường đi qua các phần sau:

```mermaid
flowchart LR
    A["Dữ liệu đầu vào"] --> B["Mã và cấu hình"]
    B --> C["Môi trường thư viện"]
    C --> D["Chạy phân tích"]
    D --> E["Lưu đầu ra"]
    E --> F["Kiểm tra và ghi nhận"]
```

### 5.2. Seed và tính ngẫu nhiên

**Seed** (hạt giống ngẫu nhiên) là giá trị khởi tạo bộ sinh số giả ngẫu nhiên. Khi cùng thư viện, cùng cách gọi và cùng seed, nhiều thao tác ngẫu nhiên có thể lặp lại cùng chuỗi kết quả. Seed hữu ích khi chia dữ liệu ngẫu nhiên hoặc tạo dữ liệu mô phỏng. Nó không làm cho dữ liệu đại diện hơn, cũng không chứng minh mô hình tốt hơn.

Ví dụ dùng NumPy:

```python
import numpy as np

rng = np.random.default_rng(seed=42)
sample = rng.integers(0, 10, size=5)
print(sample)
```

Giá trị `42` ở đây chỉ là lựa chọn minh họa, không có ý nghĩa đặc biệt. Nên dùng bộ sinh số cục bộ `rng` và ghi seed trong cấu hình, thay vì phụ thuộc vào trạng thái ngẫu nhiên ẩn ở nhiều nơi.

### 5.3. Phiên bản thư viện và môi trường

**Dependency** (thư viện phụ thuộc) là gói mà chương trình cần để chạy, chẳng hạn NumPy hoặc Pandas. Phiên bản khác nhau có thể đổi hành vi, sửa lỗi hoặc bỏ API cũ. Ghi lại phiên bản Python và các thư viện quan trọng giúp người chạy biết môi trường dự kiến.

| Thành phần | Nên ghi nhận | Lý do |
|---|---|---|
| Python | Phiên bản chính và phụ | Cú pháp hoặc hành vi có thể khác |
| Thư viện | Tên và phiên bản | API và thuật toán có thể thay đổi |
| Dữ liệu | Tên tệp, nguồn hợp lệ, ngày nhận nếu phù hợp | Xác định đúng đầu vào |
| Cấu hình | Seed, cột mục tiêu, tham số xử lý | Giải thích lựa chọn khi chạy |

Có thể dùng tệp quản lý phụ thuộc của dự án hoặc ghi danh sách phiên bản trong tài liệu. Tránh chỉ ghi “đã cài thư viện” vì thông tin đó không đủ để dựng lại môi trường.

### 5.4. Notebook, script và đầu vào đầu ra

**Notebook** (sổ tay mã) phù hợp để khám phá từng bước, xem bảng và biểu đồ xen kẽ giải thích. Nhưng notebook có thể rối nếu chạy các ô sai thứ tự hoặc giữ biến cũ trong bộ nhớ. **Script** (tệp chương trình) thích hợp cho quy trình lặp lại: chạy từ đầu đến cuối với đầu vào và tham số rõ ràng.

Một dự án nhỏ có thể tổ chức như sau:

```text
project/
  data/
    raw/
    processed/
  notebooks/
  src/
  outputs/
  README.md
  requirements.txt
```

Giữ dữ liệu gốc riêng khỏi dữ liệu đã xử lý. Mã trong `src` nên tập trung vào các bước có thể chạy lại; notebook gọi hoặc minh họa các bước đó. `README.md` mô tả cách chạy, đầu vào cần có và nơi tìm đầu ra. Không đưa dữ liệu nhạy cảm hoặc bí mật vào kho mã.

### 5.5. Lưu kết quả và kiểm tra

**Artifact** (sản phẩm đầu ra của quy trình) có thể là bảng đã xử lý, biểu đồ, báo cáo hoặc mô hình đã lưu. Đầu ra cần đi kèm mô tả về dữ liệu và cấu hình đã tạo ra nó. Tên tệp có ý nghĩa và cấu trúc thư mục nhất quán giúp tránh ghi đè nhầm.

Tính tái lập nên được kiểm tra bằng việc khởi động môi trường sạch, chạy theo hướng dẫn và so sánh đầu ra với các kỳ vọng hợp lý. Có thể kiểm tra số dòng, tên cột, kiểu dữ liệu, giá trị thiếu và các bất biến nghiệp vụ. Không nên chỉ nhìn thấy chương trình chạy hết mà kết luận kết quả đúng.

### 5.6. Bước tiếp theo

**scikit-learn** là thư viện Python phổ biến cho các tác vụ học máy cổ điển như tiền xử lý, phân loại, hồi quy và phân cụm. Trước khi dùng thư viện, cần hiểu cách chia tập huấn luyện và kiểm tra, cách chọn đặc trưng, và vì sao mọi bước học từ dữ liệu phải tránh rò rỉ thông tin từ tập kiểm tra.

Tiếp theo là **model evaluation** (đánh giá mô hình): chọn thước đo phù hợp mục tiêu, so sánh với cách làm cơ sở, xem lỗi theo nhóm và cân nhắc chi phí của dự đoán sai. Sau đó cần học **data ethics** (đạo đức dữ liệu): quyền riêng tư, sự đồng ý, thiên lệch, đại diện dữ liệu, bảo mật và tác động của quyết định tự động lên con người.

## 6. Giải thích chi tiết

Tái lập bắt đầu từ việc ghi lại những gì có thể ảnh hưởng đầu ra. Giả sử notebook tạo một mẫu ngẫu nhiên nhưng không ghi seed. Một lần chạy có thể tạo mẫu khác; nếu bảng sau đó dùng mẫu đó để tính toán, kết quả cũng đổi. Seed giúp thu hẹp một nguyên nhân biến động. Tuy nhiên, nếu dữ liệu đầu vào bị sửa hoặc cách chia mẫu thay đổi, seed không thể khôi phục quy trình cũ.

Phiên bản thư viện cũng quan trọng. Một đoạn mã có thể gọi hàm đã đổi mặc định hoặc không còn tồn tại trong phiên bản mới. Ghi phiên bản hỗ trợ tái tạo môi trường, nhưng không thay thế việc kiểm thử. Hãy lưu hướng dẫn cài đặt và chạy, đồng thời kiểm tra bằng một lần chạy từ đầu trong môi trường mới.

Notebook khuyến khích thử nghiệm nhanh, còn script khuyến khích quy trình ổn định. Không nhất thiết chọn một trong hai. Có thể dùng notebook để khám phá câu hỏi, rồi chuyển các bước lặp lại thành hàm trong script. Điều này giảm nguy cơ kết quả phụ thuộc thứ tự chạy ô.

> [!TIP] Ghi cấu hình
> Đặt seed, đường dẫn đầu vào và tham số quan trọng ở một nơi dễ tìm. Khi chạy lại, bạn có thể biết đã dùng lựa chọn nào mà không phải dò từng ô mã.

> [!WARNING] Dữ liệu nhạy cảm
> Không lưu thông tin cá nhân, khóa truy cập hoặc dữ liệu chưa được phép chia sẻ trong notebook, log hay kho mã. Tệp đầu ra cũng có thể tiết lộ dữ liệu đầu vào.

> [!NOTE] Giới hạn tái lập
> Tái lập cho biết quy trình có thể được kiểm tra lại; nó không tự chứng minh dữ liệu hợp lệ, kết luận đúng hoặc mô hình công bằng.

Khi chuyển sang học máy, một điểm số tổng thể có thể che khuất lỗi nghiêm trọng ở một nhóm nhỏ. Thước đo cần khớp mục tiêu và hậu quả. Đạo đức dữ liệu không phải bước trang trí ở cuối dự án: quyền sử dụng dữ liệu, cách thu thập và nguy cơ gây hại cần được xem xét ngay từ lúc xác định bài toán.

## 7. Ví dụ minh họa

Giả sử nhóm học tập tạo dữ liệu nhà giả lập để thử một quy trình dự đoán giá. Họ muốn một thành viên khác chạy lại và hiểu báo cáo.

1. **Xác định đầu vào.** Ghi rõ tệp dữ liệu được tạo bởi mã nào, các cột có ý nghĩa gì và đầu ra mong muốn là bảng tóm tắt cùng biểu đồ. Lý do: người chạy cần biết điểm bắt đầu và điểm kết thúc.
2. **Cố định lựa chọn ngẫu nhiên.** Tạo `rng` với seed đã ghi trong cấu hình. Lý do: các bước tạo hoặc chia dữ liệu có tính ngẫu nhiên có cơ hội lặp lại.
3. **Ghi môi trường.** Liệt kê phiên bản Python và thư viện cần thiết. Lý do: người khác có thể cài môi trường tương thích.
4. **Tách khám phá khỏi quy trình.** Dùng notebook để xem phân phối và đặt câu hỏi; chuyển các bước tạo dữ liệu, xử lý và lưu bảng thành script hoặc hàm có thể chạy từ đầu. Lý do: giảm phụ thuộc vào thứ tự ô.
5. **Lưu và xác minh.** Lưu bảng, biểu đồ và mô tả cấu hình vào thư mục đầu ra. Chạy lại trong môi trường sạch, kiểm tra cột, số dòng kỳ vọng theo thiết kế và tên tệp. Lý do: đầu ra phải truy được về quy trình, không chỉ tồn tại như một hình ảnh.
6. **Ghi giới hạn.** Nêu rõ dữ liệu là giả lập, nên không đại diện cho thị trường nhà thật. Lý do: người đọc không diễn giải quá mức kết quả.

## 8. Thực hành

Thiết kế checklist cho một dự án nhỏ tạo dữ liệu giả lập khách hàng và lưu báo cáo phân tích. Không cần huấn luyện mô hình. Hãy tự viết câu trả lời ngắn cho từng mục:

- [ ] Nêu đầu vào, đầu ra và cách đặt tên thư mục.
- [ ] Ghi seed và giải thích bước nào cần tính ngẫu nhiên.
- [ ] Liệt kê thông tin phiên bản môi trường cần ghi.
- [ ] Chỉ ra phần nào phù hợp với notebook và phần nào nên chạy bằng script.
- [ ] Nêu ít nhất ba kiểm tra sau khi chạy lại.
- [ ] Nêu một rủi ro riêng tư hoặc thiên lệch cần cân nhắc nếu dữ liệu giả lập được thay bằng dữ liệu thật.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một phương án: đặt dữ liệu đầu vào trong `data/raw`, dữ liệu đã xử lý trong `data/processed`, mã lặp lại trong `src` và báo cáo trong `outputs`. Ghi seed trong cấu hình, cùng phiên bản Python và thư viện. Notebook dùng để khám phá phân phối; script tạo dữ liệu, xử lý và lưu báo cáo. Khi chạy lại, kiểm tra tên cột, kiểu dữ liệu, số dòng theo thiết kế, giá trị thiếu và sự hiện diện của tệp đầu ra. Với dữ liệu thật, kiểm tra quyền sử dụng, loại bỏ thông tin nhận dạng không cần thiết và xem xét dữ liệu có đại diện cho các nhóm liên quan hay không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm seed với bảo đảm đúng** — seed chỉ giúp kiểm soát một phần ngẫu nhiên; dữ liệu và logic vẫn cần được kiểm tra.
- **Nhầm lưu đầu ra với lưu quy trình** — biểu đồ không cho biết đầy đủ mã, dữ liệu và cấu hình đã tạo ra nó.
- **Nhầm notebook chạy được với notebook tái lập** — biến cũ hoặc thứ tự ô có thể làm kết quả phụ thuộc trạng thái bộ nhớ.
- **Nhầm điểm đánh giá cao với mô hình phù hợp** — cần xem thước đo, nhóm bị ảnh hưởng và chi phí lỗi.

## 10. Giải thích bằng lời của bạn

1. Vì sao seed hữu ích, và điều gì seed không giải quyết được?
2. Bạn sẽ ghi lại những thông tin môi trường nào để người khác chạy lại dự án?
3. Khi nào bạn chọn notebook, khi nào chọn script, và vì sao có thể dùng kết hợp?
4. Vì sao cần xem xét quyền riêng tư và thiên lệch trước khi triển khai mô hình?

## 11. Câu hỏi ôn tập

### Câu 1

Seed thường được dùng để làm gì trong một bước sinh hoặc chia dữ liệu ngẫu nhiên?

A. Giúp kiểm soát tính ngẫu nhiên để dễ lặp lại thao tác  
B. Tự động sửa giá trị thiếu trong dữ liệu  
C. Bảo đảm mô hình dự đoán chính xác hơn  
D. Thay thế việc ghi phiên bản thư viện  

**Đáp án:** A. **Giải thích:** Seed giúp khởi tạo bộ sinh số giả ngẫu nhiên theo cách có thể lặp lại; nó không sửa dữ liệu, tăng độ chính xác hay thay thế thông tin môi trường.

### Câu 2

Thông tin nào hữu ích nhất để người khác dựng lại môi trường chạy dự án?

A. Chỉ tên biểu đồ trong báo cáo  
B. Phiên bản Python và các thư viện phụ thuộc  
C. Màu nền của notebook  
D. Tên người mở tệp gần nhất  

**Đáp án:** B. **Giải thích:** Phiên bản Python và thư viện giúp xác định môi trường tương thích; các lựa chọn khác không mô tả phụ thuộc chạy mã.

### Câu 3

Khi nào script thường phù hợp hơn notebook?

A. Khi cần chèn nhiều ghi chú cạnh biểu đồ khám phá  
B. Khi muốn thử nhanh một giả thuyết chưa rõ  
C. Khi cần chạy lặp lại toàn bộ quy trình với đầu vào rõ ràng  
D. Khi không muốn lưu mã nguồn  

**Đáp án:** C. **Giải thích:** Script phù hợp cho quy trình chạy từ đầu đến cuối có đầu vào rõ ràng; notebook vẫn hữu ích cho khám phá và diễn giải.

### Câu 4

Chọn tất cả biện pháp hỗ trợ kiểm tra tính tái lập (chọn nhiều).

A. Chạy lại từ đầu trong môi trường được mô tả  
B. Chỉ lưu ảnh biểu đồ cuối cùng  
C. Kiểm tra cấu trúc và các kỳ vọng hợp lý của đầu ra  
D. Ghi cấu hình và phiên bản thư viện  

**Đáp án:** A, C, D. **Giải thích:** Chạy lại, kiểm tra đầu ra và ghi cấu hình đều hỗ trợ xác minh; chỉ lưu ảnh không đủ để truy nguyên quy trình.

### Câu 5

Đúng hay sai: cố định seed bảo đảm dữ liệu đầu vào hợp lệ và kết luận phân tích đúng.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Seed chỉ kiểm soát một phần tính ngẫu nhiên, không xác nhận chất lượng dữ liệu hay tính đúng của kết luận.

### Câu 6

Đạo đức dữ liệu cần được cân nhắc ở giai đoạn nào của dự án học máy?

A. Chỉ sau khi mô hình đã triển khai  
B. Chỉ khi điểm đánh giá thấp  
C. Từ lúc xác định bài toán và cách thu thập, sử dụng dữ liệu  
D. Không cần nếu dùng thư viện phổ biến  

**Đáp án:** C. **Giải thích:** Quyền sử dụng, riêng tư và nguy cơ thiên lệch gắn với dữ liệu và mục tiêu ngay từ đầu; thư viện không tự giải quyết các vấn đề đó.

### Câu 7

Nêu hai nội dung nên học tiếp trước khi dùng một mô hình scikit-learn để hỗ trợ quyết định thực tế.

**Đáp án:** Cần học cách đánh giá mô hình bằng thước đo phù hợp và cách chia dữ liệu để tránh rò rỉ thông tin. Đồng thời cần xem xét quyền riêng tư, thiên lệch và tác động của quyết định lên các nhóm liên quan.

## 12. Tóm tắt kiến thức

- Tái lập cần mô tả dữ liệu, mã, cấu hình, môi trường và đầu ra.
- Seed hỗ trợ lặp lại các thao tác ngẫu nhiên nhưng không bảo đảm dữ liệu hay kết luận đúng.
- Notebook hữu ích cho khám phá; script phù hợp với quy trình chạy lặp lại; có thể kết hợp cả hai.
- Lưu kết quả cùng hướng dẫn và kiểm tra cấu trúc đầu ra bằng một lần chạy lại.
- Học máy cần đánh giá phù hợp mục tiêu và cân nhắc quyền riêng tư, thiên lệch, tác động xã hội.

## 13. Tài liệu tham khảo

- Lập trình Python cho trí tuệ nhân tạo
- Tài liệu Python: mô-đun venv và quản lý gói
- NumPy: bộ sinh số ngẫu nhiên
- scikit-learn: hướng dẫn đánh giá mô hình
- Nguyên tắc đạo đức dữ liệu và quyền riêng tư

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Thực hành dữ liệu tự sinh cho AI](./06-on-tap-thuc-hanh-du-lieu-tu-sinh-cho-ai.md) để hệ thống hóa quy trình dữ liệu, mã và kết quả trước khi kết thúc khóa.
