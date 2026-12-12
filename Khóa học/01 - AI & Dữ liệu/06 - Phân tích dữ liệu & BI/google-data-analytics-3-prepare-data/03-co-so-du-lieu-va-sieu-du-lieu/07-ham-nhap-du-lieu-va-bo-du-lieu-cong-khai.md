---
id: "gda-prepare--25"
title: "Hàm IMPORTRANGE, IMPORTHTML, IMPORTDATA và các bộ dữ liệu công khai"
description: "Sau bài này, bạn có thể chọn hàm nhập dữ liệu phù hợp và tìm bộ dữ liệu công khai để thực hành."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "ham-bang-tinh", "bo-du-lieu-cong-khai"]
objectives:
  - "Giải thích mục đích và yêu cầu của IMPORTRANGE, IMPORTHTML và IMPORTDATA."
  - "So sánh ba hàm nhập dữ liệu theo loại nguồn và cấu trúc dữ liệu."
  - "Liệt kê các nguồn bộ dữ liệu công khai phù hợp để tìm dữ liệu thực hành."
  - "Vận dụng tiêu chí loại nguồn để chọn cách nhập dữ liệu vào bảng tính."
prerequisites:
  - "Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV"
assessment: true
---

# Hàm IMPORTRANGE, IMPORTHTML, IMPORTDATA và các bộ dữ liệu công khai

> [!SUMMARY] Tóm tắt nhanh
> Bài này trình bày ba hàm bảng tính để lấy dữ liệu từ bảng tính khác, trang web và tệp dữ liệu trực tuyến. Bạn cũng sẽ biết một số nơi tìm bộ dữ liệu công khai để luyện tập và cách cân nhắc trước khi sử dụng.

## 1. Tổng quan

Ở bài [Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV](./06-du-lieu-noi-bo-du-lieu-ben-ngoai-va-tep-csv.md), bạn đã phân biệt dữ liệu theo dữ liệu và định dạng. Khi làm việc, dữ liệu có thể nằm ở một bảng tính Google khác, trong bảng HTML trên trang web, hoặc trong một tệp dạng CSV hay TSV được lưu trực tuyến. Google Sheets có các hàm giúp nhập những loại dữ liệu này vào bảng tính đang mở. Với dữ liệu lớn hơn hoặc cần truy vấn trên đám mây, các kho dữ liệu công khai là một hướng khác. Chọn đúng cách lấy dữ liệu giúp tiết kiệm thao tác và giảm nguy cơ dùng sai bảng hoặc sai phạm vi.

## 2. Mục tiêu học tập

- [ ] Giải thích mục đích và yêu cầu của IMPORTRANGE, IMPORTHTML và IMPORTDATA.
- [ ] So sánh ba hàm nhập dữ liệu theo loại nguồn và cấu trúc dữ liệu.
- [ ] Liệt kê các nguồn bộ dữ liệu công khai phù hợp để tìm dữ liệu thực hành.
- [ ] Vận dụng tiêu chí loại nguồn để chọn cách nhập dữ liệu vào bảng tính.

## 3. Kiến thức cần chuẩn bị

Nên nhớ các phân biệt trong bài [Dữ liệu nội bộ, dữ liệu bên ngoài, dữ liệu mở và tệp CSV](./06-du-lieu-noi-bo-du-lieu-ben-ngoai-va-tep-csv.md): dữ liệu nội bộ đến từ tổ chức của bạn; dữ liệu bên ngoài đến từ nơi khác; dữ liệu mở được cung cấp để mọi người có thể truy cập và sử dụng theo điều kiện của nguồn. Một tệp CSV thường lưu dữ liệu dạng bảng, với các giá trị được phân tách bằng dấu phẩy. Bài này tiếp nối bằng cách xem cách nhập dữ liệu từ một số nguồn đó vào bảng tính.

## 4. Thử đoán trước

1. Nếu dữ liệu nằm trong một tab của Google Sheets khác, bạn sẽ cần biết những thông tin nào?
2. IMPORTHTML phù hợp với bảng HTML trên trang công khai hay với bất kỳ tệp nào trên web?
3. Khi tìm thấy bộ dữ liệu công khai, vì sao vẫn cần xem cấu trúc và điều kiện sử dụng?

## 5. Kiến thức cốt lõi

### 5.1. Nhập dữ liệu từ Google Sheets khác

**IMPORTRANGE** (hàm nhập phạm vi) lấy một vùng ô từ một bảng tính Google Sheets khác. Bạn cần địa chỉ bảng tính nguồn, tên trang tính/tab và phạm vi ô. Dạng công thức thường dùng là:

`=IMPORTRANGE("URL", "sheet_name!cell_range")`

Trong đó, `URL` xác định bảng tính nguồn; phần thứ hai có dạng tên tab, dấu chấm than, rồi vùng ô. Lần đầu kết nối, người dùng cần cấp quyền truy cập giữa hai bảng tính.

### 5.2. Nhập bảng hoặc danh sách từ trang web

**IMPORTHTML** (hàm nhập HTML) lấy một bảng hoặc danh sách HTML từ một trang web công khai. Công thức có dạng:

`=IMPORTHTML("URL", "table", index)`

Tham số loại cho biết cần lấy `"table"` (bảng) hay `"list"` (danh sách); `index` chỉ thứ tự bảng hoặc danh sách trên trang. Ví dụ, chỉ số 1 chọn bảng đầu tiên phù hợp. Trang web phải có cấu trúc HTML mà hàm có thể đọc.

### 5.3. Nhập tệp dữ liệu trực tuyến

**IMPORTDATA** (hàm nhập dữ liệu) đọc một tệp trực tuyến có giá trị phân tách bằng dấu phẩy hoặc tab. Cách gọi cơ bản:

`=IMPORTDATA("URL")`

Tệp CSV là ví dụ phổ biến cho dữ liệu phân tách bằng dấu phẩy; dữ liệu phân tách bằng tab thường được gọi là TSV. Hàm lấy nội dung tệp được chỉ định và đưa dữ liệu vào bảng tính.

### 5.4. So sánh cách chọn hàm

| Hàm | Nguồn phù hợp | Thông tin cần chỉ định | Lưu ý |
|---|---|---|---|
| IMPORTRANGE | Bảng tính Google Sheets khác | URL, tên tab, phạm vi ô | Cần cấp quyền lần đầu |
| IMPORTHTML | Bảng hoặc danh sách HTML trên web công khai | URL, loại nội dung, chỉ số | Chỉ số xác định bảng/danh sách cần lấy |
| IMPORTDATA | Tệp trực tuyến phân tách bằng dấu phẩy hoặc tab | URL tệp | Nội dung cần có định dạng phân tách phù hợp |

Có thể hình dung luồng chọn như sau:

```mermaid
flowchart TD
  A["Xác định vị trí dữ liệu"] --> B["Google Sheets khác"]
  A --> C["Trang web công khai"]
  A --> D["Tệp dữ liệu trực tuyến"]
  B --> E["IMPORTRANGE"]
  C --> F["IMPORTHTML"]
  D --> G["IMPORTDATA"]
```

### 5.5. Tìm bộ dữ liệu công khai

**Google Cloud Public Datasets** cung cấp quyền truy cập cho nhà phân tích vào các bộ dữ liệu công khai có nhu cầu cao, để khai thác thông tin trên đám mây. **Dataset Search** giúp tìm bộ dữ liệu trực tuyến bằng từ khóa. **Kaggle** có chức năng tìm kiếm Open Data để tìm bộ dữ liệu thực hành.

**BigQuery** cung cấp hơn 150 bộ dữ liệu công khai mà người dùng có thể truy cập và sử dụng. Trong tài liệu khóa học, các ví dụ khác gồm:

- **Global Health Observatory Data**: có thể tìm bộ dữ liệu hoặc khám phá các bộ dữ liệu nổi bật của Tổ chức Y tế Thế giới (WHO).
- **The Cancer Imaging Archive (TCIA) Dataset**: được lưu trữ bởi Google Cloud Public Datasets và có thể tải lên BigQuery.
- **1000 Genomes**: cũng thuộc các tài nguyên công khai của Google Cloud và có thể tải lên BigQuery.
- **National Climatic Data Center (NCDC)**: trang Quick Links có lựa chọn các bộ dữ liệu để khám phá.
- **NOAA Public Dataset Gallery**: bộ sưu tập dữ liệu công khai có thể tìm kiếm.
- **UNICEF State of the World’s Children**: gồm một tập hợp bảng có thể tải xuống.
- **CPS Labor Force Statistics**: trang có liên kết đến một số bộ dữ liệu để khám phá.
- **The Stanford Open Policing Project**: bộ dữ liệu có thể tải xuống dưới dạng tệp CSV để sử dụng cá nhân.

Những tên này chỉ là điểm bắt đầu cho việc tìm dữ liệu. Trước khi phân tích, hãy đọc mô tả, xác định đơn vị quan sát, các cột, thời gian bao phủ và điều kiện sử dụng. Một bộ dữ liệu công khai không mặc nhiên phù hợp với mọi câu hỏi.

## 6. Giải thích chi tiết

Ba hàm trên khác nhau chủ yếu ở cấu trúc nguồn. IMPORTRANGE dùng khi dữ liệu đã được tổ chức trong một bảng tính Google khác. Bạn cần biết tab và vùng ô cụ thể để tránh lấy cả vùng không liên quan hoặc nhầm tab. Việc cho phép truy cập lần đầu là một bước kiểm soát: người dùng cần xác nhận kết nối giữa bảng tính nguồn và bảng tính đích.

IMPORTHTML dùng khi dữ liệu nằm thành bảng hoặc danh sách trong trang web. Chỉ có URL thường chưa đủ để xác định nội dung, vì trang có thể chứa nhiều bảng. Tham số chỉ số giúp chọn mục cần lấy. Nếu trang thay đổi bố cục hoặc dữ liệu được tải theo cách mà hàm không đọc được, kết quả có thể không như mong đợi; khi đó cần kiểm tra trang hoặc tìm cách tải dữ liệu chính thức.

IMPORTDATA hướng tới tệp có cấu trúc phân tách bằng dấu phẩy hoặc tab. Nó không phải lựa chọn cho một trang HTML thông thường hay một bảng tính Google khác. Trước khi dùng, hãy xác nhận URL trỏ tới tệp dữ liệu thực sự và các giá trị được phân cách đúng định dạng.

> [!TIP] Chọn theo dữ liệu
> Hãy hỏi “Dữ liệu đang nằm ở đâu?” trước khi viết công thức: bảng tính khác, bảng/danh sách trên web, hay tệp CSV/TSV trực tuyến. Câu trả lời thường chỉ ra hàm phù hợp.

Khi chuyển sang bộ dữ liệu công khai, vấn đề không chỉ là tải được dữ liệu. Cần đảm bảo dữ liệu trả lời được câu hỏi phân tích, hiểu rõ định nghĩa từng trường và cân nhắc giấy phép hoặc điều khoản sử dụng. Dữ liệu về sức khỏe, gen, khí hậu, lao động hay hoạt động thực thi pháp luật có thể có bối cảnh và giới hạn riêng. Không nên suy rộng kết luận vượt quá phạm vi dữ liệu.

> [!WARNING] Kiểm tra truy cập
> URL có thể mở trong trình duyệt nhưng vẫn không cho phép nhập trực tiếp, hoặc yêu cầu quyền truy cập. Hãy kiểm tra quyền, định dạng và nội dung trả về trước khi dựa vào dữ liệu trong phân tích.

> [!NOTE] Số lượng BigQuery
> Con số hơn 150 bộ dữ liệu công khai là thông tin được nêu trong tài liệu khóa học. Danh mục dịch vụ có thể thay đổi theo thời gian, nên hãy kiểm tra danh mục hiện hành khi thực hiện dự án.

## 7. Ví dụ minh họa

Giả sử nhóm của bạn cần tổng hợp dữ liệu bán hàng từ một tab tên `Thang_01` trong bảng tính của đồng nghiệp. Bạn cũng muốn tham khảo một bảng HTML công khai về danh mục khu vực và có một tệp CSV trực tuyến chứa mã khu vực.

1. Với bảng của đồng nghiệp, lấy URL của bảng tính, xác nhận tên tab và phạm vi cần dùng, chẳng hạn `A1:D50`. Công thức minh họa là `=IMPORTRANGE("URL", "Thang_01!A1:D50")`. Lần đầu, cấp quyền khi được yêu cầu. Đây là lựa chọn đúng vì nguồn là một bảng tính khác.
2. Với bảng khu vực trên trang web, xác định thứ tự bảng cần lấy. Nếu đó là bảng đầu tiên, thử `=IMPORTHTML("URL", "table", 1)`. Chọn hàm này vì dữ liệu là bảng HTML; nếu dữ liệu nằm trong danh sách, dùng loại `"list"`.
3. Với tệp CSV, dùng `=IMPORTDATA("URL")`. Hàm phù hợp vì tệp chứa các giá trị phân tách bằng dấu phẩy.
4. Sau khi nhập, so sánh số hàng, tiêu đề cột và một vài giá trị với nguồn. Chuẩn hóa mã khu vực chỉ sau khi hiểu ý nghĩa của chúng. Kiểm tra này giúp phát hiện nhập nhầm bảng, thiếu dòng hoặc dữ liệu đổi định dạng.

## 8. Thực hành

Bạn cần chuẩn bị bảng phân tích về thời tiết theo khu vực. Một đồng nghiệp có bảng Google Sheets với dữ liệu đã chọn; một trang công khai có bảng HTML; một tệp TSV trực tuyến có mã khu vực. Hãy chọn cách nhập cho từng trường hợp và ghi các thông tin cần có.

- [ ] Với bảng tính đồng nghiệp, ghi tên hàm, URL, tab và phạm vi cần xác định.
- [ ] Với bảng HTML, ghi tên hàm, loại nội dung và chỉ số cần thử.
- [ ] Với tệp TSV, ghi tên hàm và điều kiện định dạng của tệp.
- [ ] Nêu một bước kiểm tra sau khi nhập để xác nhận dữ liệu phù hợp.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

- Bảng tính đồng nghiệp: dùng `IMPORTRANGE`; cần URL, tên tab và phạm vi; cấp quyền truy cập lần đầu.
- Bảng HTML: dùng `IMPORTHTML`; chọn `"table"` hoặc `"list"` theo cấu trúc, rồi chỉ số của bảng/danh sách.
- Tệp TSV: dùng `IMPORTDATA`; URL phải trỏ tới tệp được phân tách bằng tab.
- Kiểm tra tiêu đề, số hàng và một số giá trị đối chiếu với nguồn. Lý do là công thức nhập đúng cú pháp vẫn có thể lấy nhầm vùng hoặc cấu trúc không như dự kiến.

</details>

## 9. Những lỗi thường gặp

- **Nhầm IMPORTRANGE với IMPORTDATA** — IMPORTRANGE lấy phạm vi từ bảng tính Google khác; IMPORTDATA lấy tệp trực tuyến phân tách bằng dấu phẩy hoặc tab.
- **Nhầm IMPORTHTML với IMPORTDATA** — IMPORTHTML đọc bảng/danh sách HTML trên trang web; IMPORTDATA đọc tệp dữ liệu có cấu trúc phân tách.
- **Nhầm URL với phạm vi cần lấy** — IMPORTRANGE cần cả tên tab và vùng ô bên cạnh URL.
- **Nhầm có thể truy cập với phù hợp để phân tích** — Bộ dữ liệu công khai vẫn cần được đánh giá về nội dung, phạm vi, định nghĩa và điều kiện sử dụng.

## 10. Giải thích bằng lời của bạn

Hãy viết vài câu trả lời cá nhân cho các gợi ý sau:

1. Mô tả khi nào bạn chọn IMPORTRANGE, IMPORTHTML và IMPORTDATA.
2. Giải thích vì sao IMPORTRANGE có thể yêu cầu cấp quyền lần đầu.
3. Nêu cách dùng Dataset Search, Kaggle hoặc BigQuery để bắt đầu tìm dữ liệu thực hành.
4. Chọn một bộ dữ liệu công khai trong bài và nói bạn sẽ kiểm tra điều gì trước khi phân tích.

## 11. Câu hỏi ôn tập

### Câu 1

Bạn có URL của một bảng tính Google khác, tên tab `DonHang` và vùng `A1:C40`. Hàm nào phù hợp?

A. IMPORTHTML  
B. IMPORTDATA  
C. IMPORTRANGE  
D. SORT  

**Đáp án:** C. **Giải thích:** IMPORTRANGE nhận URL bảng tính cùng tên tab và phạm vi. A dành cho bảng/danh sách HTML; B dành cho tệp phân tách; D dùng để sắp xếp.

### Câu 2

Bạn muốn lấy bảng HTML đầu tiên trên một trang web công khai. Công thức nào phù hợp?

A. `=IMPORTHTML("URL", "table", 1)`  
B. `=IMPORTRANGE("URL", "Sheet1!A1:B5")`  
C. `=IMPORTDATA("URL", "table", 1)`  
D. `=IMPORTHTML("URL")`  

**Đáp án:** A. **Giải thích:** IMPORTHTML nhận URL, loại nội dung và chỉ số. B dùng cho Google Sheets khác; C không phải cú pháp của IMPORTDATA; D thiếu loại nội dung và chỉ số.

### Câu 3

Một tệp trực tuyến chứa các trường được phân tách bằng tab. Hàm nào nên thử?

A. IMPORTRANGE  
B. IMPORTDATA  
C. IMPORTHTML  
D. COUNTIF  

**Đáp án:** B. **Giải thích:** IMPORTDATA dùng cho tệp phân tách bằng dấu phẩy hoặc tab. A đọc bảng tính khác, C đọc nội dung HTML, D là hàm đếm theo điều kiện.

### Câu 4

Bạn cần chọn hàm nhập dữ liệu cho ba nguồn sau: bảng Google Sheets khác, danh sách HTML trên web và tệp CSV trực tuyến. (Chọn nhiều đáp án.)

A. IMPORTRANGE cho bảng tính Google Sheets khác  
B. IMPORTDATA cho danh sách HTML  
C. IMPORTHTML cho danh sách HTML  
D. IMPORTDATA cho tệp CSV trực tuyến  

**Đáp án:** A, C, D. **Giải thích:** A, C và D lần lượt khớp với loại nguồn. B sai vì danh sách HTML phù hợp với IMPORTHTML, không phải IMPORTDATA.

### Câu 5

Lần đầu dùng IMPORTRANGE để lấy dữ liệu từ bảng tính khác, có thể cần cấp quyền truy cập.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Lần đầu kết nối hai bảng tính, người dùng cần cấp quyền. Đây là bước được lưu ý khi sử dụng hàm.

### Câu 6

Nơi nào được nêu là có chức năng tìm kiếm Open Data để tìm bộ dữ liệu thực hành?

A. UNICEF State of the World’s Children  
B. Kaggle  
C. TCIA  
D. National Climatic Data Center  

**Đáp án:** B. **Giải thích:** Kaggle có chức năng tìm kiếm Open Data. Các lựa chọn còn lại là tên nguồn hoặc bộ dữ liệu công khai khác được nêu trong bài.

### Câu 7

Hãy kể tên hai nguồn hoặc bộ dữ liệu công khai trong bài và nêu một việc cần kiểm tra trước khi phân tích dữ liệu tải về.

**Đáp án:** Ví dụ có thể kể Global Health Observatory Data và NOAA Public Dataset Gallery. Trước khi phân tích, cần xem mô tả, định nghĩa trường, phạm vi thời gian và điều kiện sử dụng.

## 12. Tóm tắt kiến thức

- IMPORTRANGE lấy phạm vi từ bảng tính Google khác; cần URL, tên tab, phạm vi và có thể cần cấp quyền lần đầu.
- IMPORTHTML lấy bảng hoặc danh sách HTML trên web, với loại nội dung và chỉ số.
- IMPORTDATA lấy tệp trực tuyến phân tách bằng dấu phẩy hoặc tab.
- Dataset Search, Kaggle và BigQuery là những điểm khởi đầu để tìm dữ liệu công khai; tài liệu khóa học nêu BigQuery có hơn 150 bộ dữ liệu công khai.
- Nhiều nguồn công khai về sức khỏe, gen, khí hậu, trẻ em, lao động và tuần tra được nêu làm ví dụ; cần kiểm tra tính phù hợp và điều kiện sử dụng.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics Certificate (Coursera), Khóa 3: Prepare Data for Exploration.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Sắp xếp và lọc dữ liệu](./08-sap-xep-va-loc-du-lieu.md) để học cách tổ chức phần dữ liệu đã lấy, tìm các các hàng cần thiết và tập trung vào những giá trị liên quan.
