---
id: "pyai--28"
title: "Dự án tích hợp: khám phá dữ liệu và báo cáo"
description: "Tạo một dự án dữ liệu nhỏ có thể chạy lại, kiểm thử bước làm sạch và trình bày kết quả bằng bảng, thống kê, biểu đồ cùng báo cáo rõ giả định."
order: 4
duration: 30
difficulty: beginner
language: vi
tags: ["python", "trí-tuệ-nhân-tạo", "khoa-học-dữ-liệu", "báo-cáo"]
objectives:
  - "Giải thích các bước từ tạo hoặc nạp dữ liệu đến báo cáo kết quả."
  - "Tổ chức mã thành module và hàm để có thể chạy lại dự án."
  - "Kiểm thử một bước làm sạch dữ liệu bằng các điều kiện rõ ràng."
  - "Tạo bảng, thống kê, biểu đồ và ghi lại giả định của dự án."
prerequisites:
  - "Dự án dữ liệu tự sinh 3: phân loại chiến dịch tiếp thị"
assessment: true
---

# Dự án tích hợp: khám phá dữ liệu và báo cáo

> [!SUMMARY] Tóm tắt nhanh
> Bài này ghép các bước xử lý dữ liệu thành một dự án nhỏ có thể giải thích và chạy lại. Kết quả đáng tin cần đi cùng cách tạo dữ liệu, quy tắc làm sạch và giới hạn của kết luận.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Một phân tích có thể bắt đầu từ vài dòng dữ liệu tự tạo hoặc một tệp đã có. Dù dữ liệu nhỏ, ta vẫn cần biết cột nghĩa là gì, dòng nào hợp lệ và kết quả được tạo ra bằng cách nào. Bài này tổng hợp Python, Pandas và trực quan hóa thành quy trình có đầu vào, bước xử lý, kiểm tra và báo cáo. Đây là bước nối các dự án dữ liệu tự sinh trước đó với quy trình tái lập ở phần kế tiếp.

## 2. Mục tiêu học tập

- [ ] Giải thích các bước từ tạo hoặc nạp dữ liệu đến báo cáo kết quả.
- [ ] Tổ chức mã thành module và hàm để có thể chạy lại dự án.
- [ ] Kiểm thử một bước làm sạch dữ liệu bằng các điều kiện rõ ràng.
- [ ] Tạo bảng, thống kê, biểu đồ và ghi lại giả định của dự án.

## 3. Kiến thức cần chuẩn bị

Tiếp nối [Dự án dữ liệu tự sinh 3: phân loại chiến dịch tiếp thị](./03-du-an-du-lieu-tu-sinh-3-phan-loai-chien-dich-tiep.md). Cần nhớ rằng một DataFrame gồm các hàng và cột có nhãn; hàm nhận dữ liệu, thực hiện một việc cụ thể rồi trả kết quả. Khi nạp tệp, cần xác định rõ định dạng và vị trí tệp.

## 4. Thử đoán trước

1. Nếu một ô chi phí bị bỏ trống, ta nên tự động thay bằng số không trong mọi trường hợp không?
2. Vì sao một hàm làm sạch cần kiểm thử riêng trước khi tạo biểu đồ?
3. Người đọc cần biết điều gì để có thể chạy lại báo cáo?

## 5. Kiến thức cốt lõi

### 5.1. Quy trình khám phá dữ liệu

**Data life cycle** (vòng đời dữ liệu) trong dự án nhỏ có thể hiểu là chuỗi từ tạo hoặc nạp dữ liệu, kiểm tra, làm sạch, phân tích đến trình bày. Mỗi bước nên có đầu vào và đầu ra nhận biết được.

```mermaid
flowchart LR
A["Tạo hoặc nạp dữ liệu"] --> B["Kiểm tra cấu trúc"]
B --> C["Làm sạch"]
C --> D["Tính thống kê"]
D --> E["Bảng và biểu đồ"]
E --> F["Báo cáo"]
```

Khám phá dữ liệu không chỉ là vẽ biểu đồ. Ta xem số hàng, tên cột, kiểu dữ liệu, giá trị thiếu, phạm vi và những giá trị bất thường trước khi diễn giải.

### 5.2. Tạo hoặc nạp bộ dữ liệu nhỏ

Dữ liệu tự sinh hữu ích khi học quy trình mà không phụ thuộc tệp ngoài. Nên ghi rõ mỗi hàng đại diện cho gì và đơn vị của từng cột. Nếu nạp CSV, cần xác định tên cột, mã hóa ký tự và cách biểu diễn giá trị thiếu; không nên mặc định tệp nào cũng có cấu trúc giống nhau.

Ví dụ minh họa: mỗi hàng ghi một chiến dịch, gồm kênh, số lượt truy cập và số lượt đăng ký. Tỷ lệ đăng ký chỉ có ý nghĩa khi mẫu số là lượt truy cập và mẫu số khác không.

### 5.3. Chia mã thành module và hàm

**Module** (mô-đun) là tệp Python gom các phần mã có liên quan. Hàm có thể chịu trách nhiệm tạo dữ liệu, làm sạch, tính tóm tắt hoặc vẽ biểu đồ. Tên hàm nên diễn tả hành động; một hàm làm một việc giúp ta đọc và kiểm tra kết quả dễ hơn.

Một bố cục đơn giản có thể gồm tệp chạy chính, module xử lý dữ liệu và tệp hướng dẫn. Với dự án học tập, có thể bắt đầu trong một tệp nhưng vẫn tách hàm theo trách nhiệm. Chỉ tách thành nhiều module khi ranh giới đã rõ.

### 5.4. Kiểm tra làm sạch

**Data cleaning** (làm sạch dữ liệu) xử lý giá trị thiếu, kiểu sai, dòng trùng hoặc giá trị ngoài phạm vi theo quy tắc có lý do. Quy tắc phải phù hợp ý nghĩa cột: lượt truy cập không âm, tên kênh không rỗng, còn chi phí thiếu thì cần xem đó là chưa đo hay thực sự bằng không.

**Unit test** (kiểm thử đơn vị) xác nhận một hàm nhỏ đáp ứng điều kiện đã định. Có thể kiểm tra rằng hàm làm sạch loại dòng trùng, giữ các dòng hợp lệ và trả về cột cần thiết. Kiểm thử không chứng minh toàn bộ phân tích đúng; nó giúp phát hiện lỗi ở bước cụ thể.

### 5.5. Bảng, thống kê và biểu đồ

**Descriptive statistics** (thống kê mô tả) tóm lược dữ liệu quan sát, chẳng hạn số lượng, tổng, trung bình hoặc trung vị. Bảng nhóm theo kênh hỗ trợ so sánh, nhưng cần cho biết mỗi chỉ số được tính trên những hàng nào. Biểu đồ cột hợp với so sánh nhóm; biểu đồ đường hợp với diễn biến theo thứ tự thời gian. Trục, đơn vị và tiêu đề cần giúp người đọc hiểu đại lượng đang xem.

| Thành phần | Trả lời câu hỏi | Cần ghi rõ |
|---|---|---|
| Bảng dữ liệu | Có những hàng và cột nào? | Đơn vị, số hàng |
| Thống kê | Mức điển hình hoặc tổng là bao nhiêu? | Công thức, nhóm tính |
| Biểu đồ | Nhóm hoặc xu hướng khác nhau ra sao? | Trục, đơn vị, phạm vi |

### 5.6. Báo cáo có thể chạy lại

**Reproducibility** (tính tái lập) nghĩa là người khác có thể dùng cùng dữ liệu và các bước được mô tả để tạo lại kết quả tương ứng. Ghi tên tệp đầu vào hoặc cách sinh dữ liệu, thư viện cần dùng, lệnh chạy, quy tắc làm sạch, giả định và giới hạn. Nếu dữ liệu tự sinh dùng yếu tố ngẫu nhiên, cần ghi cách kiểm soát để những lần chạy có thể so sánh.

## 6. Giải thích chi tiết

Một dự án tốt bắt đầu bằng câu hỏi cụ thể. Chẳng hạn, ta muốn mô tả số lượt đăng ký theo kênh, không phải tuyên bố kênh nào “tốt nhất” nếu chưa định nghĩa tốt là gì. Có thể là tổng đăng ký, tỷ lệ đăng ký trên lượt truy cập hoặc chi phí cho mỗi đăng ký; các thước đo ấy trả lời những câu hỏi khác nhau.

Tiếp theo, kiểm tra dữ liệu trước khi tổng hợp. Nếu cột lượt truy cập bị đọc thành chuỗi, phép tính có thể lỗi hoặc cho kết quả không mong đợi. Nếu thiếu dữ liệu bị xóa hàng loạt, nhóm còn lại có thể không còn đại diện cho phần đã mất. Vì vậy, ghi số lượng hàng trước và sau làm sạch, cùng lý do cho mỗi quy tắc.

> [!TIP] Tách trách nhiệm
> Giữ riêng hàm tạo hoặc nạp dữ liệu, hàm làm sạch và hàm tạo bảng tóm tắt. Khi kết quả lạ, bạn có thể xác định bước cần xem lại mà không đọc cả chương trình như một khối.

Bảng và biểu đồ là cách trình bày, không tự làm cho kết luận đúng. Trung bình có thể bị kéo bởi giá trị rất lớn; trung vị đôi khi mô tả mức điển hình tốt hơn. Biểu đồ cũng có thể gây hiểu nhầm nếu trục bị cắt hoặc nhóm có quy mô khác nhau. Hãy viết một câu diễn giải gắn với thước đo, rồi nêu điều dữ liệu chưa cho phép kết luận.

> [!WARNING] Tránh kết luận quá mức
> Dữ liệu mô tả một nhóm hoặc một khoảng quan sát không tự chứng minh nguyên nhân. Không suy ra chiến dịch làm tăng đăng ký chỉ vì nhóm đó có nhiều đăng ký; quy mô tiếp cận và cách phân bổ người xem cũng có thể khác.

Một báo cáo tái lập thường có bốn phần: câu hỏi, dữ liệu và giả định, phương pháp xử lý, kết quả kèm giới hạn. Hướng dẫn chạy nên đủ cụ thể để người đọc biết cần ở thư mục nào, chạy tệp nào và dữ liệu đầu vào đặt ở đâu. Các đường dẫn tương đối thường giúp dự án dễ chuyển giữa máy hơn, miễn là cấu trúc thư mục được mô tả.

## 7. Ví dụ minh họa

Giả sử nhóm học tập có dữ liệu chiến dịch gồm `kenh`, `luot_truy_cap` và `dang_ky`. Mục tiêu là tạo bảng tổng đăng ký theo kênh và kiểm tra dữ liệu trước khi trình bày.

1. **Xác định quy tắc.** Mỗi dòng là một chiến dịch; lượt truy cập và đăng ký phải là số không âm. Dòng thiếu tên kênh không thể dùng để nhóm.
2. **Đóng gói bước làm sạch.** Hàm dưới đây giữ các cột cần thiết và loại dòng không đạt điều kiện. Đây là một chính sách minh họa; với dữ liệu thực cần quyết định riêng về giá trị thiếu.

```python
import pandas as pd

def lam_sach(df):
    can_co = ["kenh", "luot_truy_cap", "dang_ky"]
    ket_qua = df[can_co].dropna(subset=["kenh"]).copy()
    hop_le = (
        (ket_qua["luot_truy_cap"] >= 0)
        & (ket_qua["dang_ky"] >= 0)
    )
    return ket_qua.loc[hop_le]

def tong_dang_ky_theo_kenh(df):
    return df.groupby("kenh", as_index=False)["dang_ky"].sum()
```

3. **Kiểm thử quy tắc.** Tạo một DataFrame nhỏ trong kiểm thử, đưa vào một hàng hợp lệ và một hàng có lượt truy cập âm. Xác nhận hàm giữ hàng hợp lệ và loại hàng sai. Có thể thêm trường hợp thiếu tên kênh để kiểm tra chính sách.
4. **Tạo bảng và biểu đồ.** Gọi `lam_sach`, sau đó gọi `tong_dang_ky_theo_kenh`. Vẽ biểu đồ cột từ bảng tổng hợp với nhãn trục “Kênh” và “Tổng lượt đăng ký”. Không suy luận hiệu quả nếu chỉ nhìn tổng mà chưa xét quy mô tiếp cận.
5. **Ghi báo cáo.** Nêu rõ mỗi dòng là chiến dịch, dữ liệu nào bị loại và vì sao. Ghi lệnh chạy, thư viện cần cài, tên bảng và giới hạn rằng tổng đăng ký không phải tỷ lệ chuyển đổi.

## 8. Thực hành

Tạo dự án nhỏ mô tả đơn hàng theo nhóm sản phẩm. Dùng dữ liệu tự tạo vài dòng hoặc CSV có các cột `nhom`, `so_luong`, `doanh_thu`. Viết hàm kiểm tra dữ liệu, hàm tổng hợp doanh thu theo nhóm, tạo bảng và một biểu đồ cột. Soạn phần hướng dẫn ngắn để bạn khác chạy lại được.

- [ ] Ghi rõ một hàng biểu diễn gì và đơn vị của từng cột.
- [ ] Chọn ít nhất hai quy tắc làm sạch có lý do.
- [ ] Kiểm thử một dòng hợp lệ và một dòng không hợp lệ.
- [ ] Tạo bảng tổng hợp và biểu đồ có nhãn trục.
- [ ] Ghi giả định, kết quả, giới hạn và cách chạy.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một cách làm là loại dòng thiếu nhóm, chuyển hai cột số sang kiểu số và loại giá trị âm nếu nghiệp vụ không cho phép số lượng hoặc doanh thu âm. Kiểm thử kiểm tra các dòng còn lại đều có nhóm và giá trị không âm. Sau đó nhóm theo `nhom`, cộng `doanh_thu`, rồi vẽ biểu đồ cột. Báo cáo cần nói rõ quy tắc đã áp dụng và không gọi nhóm có tổng cao nhất là “hiệu quả nhất” nếu chưa điều chỉnh theo số đơn hoặc quy mô bán.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu thiếu với số không** — thiếu có thể là chưa ghi nhận; số không là một giá trị thực. Chọn cách xử lý theo ý nghĩa cột.
- **Nhầm tổng với tỷ lệ** — nhóm đông có thể có tổng cao. Tỷ lệ cần mẫu số thích hợp và phải nêu công thức.
- **Nhầm chạy thành công với kết quả đúng** — chương trình không báo lỗi vẫn có thể dùng sai cột hoặc quy tắc. Kiểm tra đầu ra và kiểm thử điều kiện.
- **Nhầm biểu đồ với bằng chứng nhân quả** — biểu đồ mô tả mẫu dữ liệu; muốn kết luận nguyên nhân cần thiết kế phân tích phù hợp.

## 10. Giải thích bằng lời của bạn

1. Mô tả các bước từ dữ liệu thô đến báo cáo trong một dự án nhỏ.
2. Giải thích vì sao tách bước làm sạch thành hàm giúp kiểm tra dễ hơn.
3. Nêu một giả định có thể làm thay đổi kết quả thống kê.
4. Viết cách để một bạn học khác chạy lại dự án của bạn.

## 11. Câu hỏi ôn tập

### Câu 1

Một dự án cần tạo lại bảng thống kê trên máy khác. Thông tin nào giúp ích trực tiếp nhất?

A. Màu nền ưa thích của người viết báo cáo  
B. Tên đầu vào, quy tắc xử lý và cách chạy  
C. Một ảnh chụp màn hình của biểu đồ  
D. Danh sách biến không được dùng trong phân tích  

**Đáp án:** B. **Giải thích:** Tên dữ liệu, quy tắc và lệnh chạy cho phép lần theo quy trình; ảnh hoặc chi tiết không liên quan không đủ để tái tạo bảng.

### Câu 2

Khi cột lượt truy cập có kiểu chuỗi thay vì số, bước nào phù hợp trước khi tính trung bình?

A. Sắp xếp tên kênh theo thứ tự chữ cái  
B. Vẽ biểu đồ trước để quan sát hình dạng  
C. Xác nhận và chuyển kiểu dữ liệu theo quy tắc  
D. Đổi mọi giá trị thành số không ngay lập tức  

**Đáp án:** C. **Giải thích:** Cần bảo đảm dữ liệu số hợp lệ trước phép tính; đổi tất cả thành không sẽ làm sai ý nghĩa dữ liệu.

### Câu 3

Mục đích chính của kiểm thử hàm làm sạch là gì?

A. Xác nhận các điều kiện xử lý nhỏ hoạt động như mong đợi  
B. Chứng minh kết luận phân tích đúng cho mọi quần thể  
C. Tự động chọn biểu đồ đẹp nhất cho báo cáo  
D. Loại bỏ nhu cầu ghi lại giả định  

**Đáp án:** A. **Giải thích:** Kiểm thử đơn vị kiểm tra hành vi cụ thể của hàm, không thay thế đánh giá dữ liệu và kết luận.

### Câu 4

Khi mô tả tỷ lệ đăng ký theo kênh, thông tin nào cần nêu? (chọn nhiều)

A. Số lượng hàng bị loại và lý do  
B. Tên người chọn màu biểu đồ  
C. Tử số và mẫu số dùng để tính tỷ lệ  
D. Ý nghĩa và đơn vị của các cột liên quan  

**Đáp án:** A, C, D. **Giải thích:** Tỷ lệ cần định nghĩa phép tính; dữ liệu bị loại ảnh hưởng phạm vi; đơn vị giúp diễn giải. Màu sắc không định nghĩa thước đo.

### Câu 5

Đúng hay sai: Một biểu đồ cột cho thấy nhóm có tổng đăng ký lớn nhất, vì vậy chắc chắn nhóm đó có tỷ lệ đăng ký cao nhất.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Tổng đăng ký không tính đến lượt tiếp cận. Muốn so tỷ lệ cần dùng mẫu số phù hợp cho từng nhóm.

### Câu 6

Giả sử hai nhóm có tổng doanh thu khác nhau nhưng số đơn cũng khác nhau. Vì sao chỉ nhìn tổng doanh thu có thể chưa đủ để so sánh?

A. Vì tổng luôn không dùng được trong báo cáo  
B. Vì biểu đồ cột không thể biểu diễn doanh thu  
C. Vì tên nhóm cần được đổi thành số nguyên  
D. Vì quy mô số đơn có thể giải thích một phần chênh lệch  

**Đáp án:** D. **Giải thích:** Tổng cho biết quy mô doanh thu, nhưng so sánh hiệu quả có thể cần doanh thu trung bình mỗi đơn hoặc một thước đo khác phù hợp câu hỏi.

### Câu 7

Nêu ba nội dung cần ghi trong báo cáo để người khác hiểu và chạy lại dự án.

**Đáp án:** Báo cáo cần mô tả dữ liệu và giả định, quy tắc xử lý cùng kết quả và giới hạn. Báo cáo cũng cần nêu thư viện và cách chạy dự án.

## 12. Tóm tắt kiến thức

- Bắt đầu bằng câu hỏi, ý nghĩa hàng và cột, rồi kiểm tra cấu trúc dữ liệu.
- Tách tạo hoặc nạp, làm sạch và tổng hợp thành các hàm có trách nhiệm rõ.
- Dùng kiểm thử để xác nhận quy tắc làm sạch với trường hợp cụ thể.
- Bảng, thống kê và biểu đồ cần có đơn vị, phạm vi và diễn giải phù hợp.
- Báo cáo tái lập ghi giả định, giới hạn, đầu vào và cách chạy.

## 13. Tài liệu tham khảo

- Khóa học Lập trình Python cho trí tuệ nhân tạo
- Tài liệu Python về module và kiểm thử
- Tài liệu Pandas về DataFrame và nhóm dữ liệu
- Thống kê mô tả và trực quan hóa dữ liệu

## 14. Bài học tiếp theo

Tiếp tục với [Quy trình làm việc tái lập và bước tiếp theo](./05-quy-trinh-lam-viec-tai-lap-va-buoc-tiep-theo.md) để chuẩn hóa cách tổ chức dự án và lặp lại phân tích.
