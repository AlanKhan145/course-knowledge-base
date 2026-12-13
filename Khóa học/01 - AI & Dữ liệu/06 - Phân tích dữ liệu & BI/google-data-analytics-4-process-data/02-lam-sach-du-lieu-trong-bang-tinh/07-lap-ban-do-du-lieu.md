---
id: "gda-process--16"
title: "Lập bản đồ dữ liệu: khớp trường giữa các hệ thống"
description: "Giải thích cách khớp trường, chuẩn hóa định dạng và kiểm thử dữ liệu khi chuyển giữa các hệ thống."
order: 7
duration: 25
difficulty: beginner
language: vi
tags: ["phan-tich-du-lieu", "google-data-analytics", "data-mapping", "lam-sach-du-lieu"]
objectives:
  - "Giải thích lập bản đồ dữ liệu và tính tương thích giữa các tập dữ liệu."
  - "Phân biệt schema, khóa chính và khóa ngoại trong việc khớp trường."
  - "Liệt kê các bước lập bản đồ dữ liệu thủ công và công cụ hỗ trợ."
  - "Vận dụng quy trình chuẩn hóa, chuyển và kiểm tra dữ liệu mẫu."
prerequisites:
  - "Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu"
assessment: true
---

# Lập bản đồ dữ liệu: khớp trường giữa các hệ thống

> [!SUMMARY] Tóm tắt nhanh
> Lập bản đồ dữ liệu giúp xác định trường nào ở hệ thống này tương ứng với trường nào ở hệ thống khác, rồi đưa dữ liệu về dạng có thể kết hợp an toàn. Việc khớp đúng tên cột là chưa đủ: cần xét định dạng, ý nghĩa và quan hệ giữa các trường.

## 1. Tổng quan

Một tổ chức có thể lưu dữ liệu thành viên trong bảng tính, cơ sở dữ liệu SQL và phần mềm quản lý riêng. Mỗi hệ thống có thể đặt tên trường, cấu trúc và cách biểu diễn giá trị khác nhau. Khi cần chuyển dữ liệu hoặc kết hợp chúng, những khác biệt ấy có thể gây sai lệch hoặc xung đột. Bài này đặt lập bản đồ dữ liệu vào quy trình làm sạch trong bảng tính: xác định nội dung, chọn định dạng đích, chuyển đổi và kiểm tra kết quả.

## 2. Mục tiêu học tập

- [ ] Giải thích lập bản đồ dữ liệu và tính tương thích giữa các tập dữ liệu.
- [ ] Phân biệt schema, khóa chính và khóa ngoại trong việc khớp trường.
- [ ] Liệt kê các bước lập bản đồ dữ liệu thủ công và công cụ hỗ trợ.
- [ ] Vận dụng quy trình chuẩn hóa, chuyển và kiểm tra dữ liệu mẫu.

## 3. Kiến thức cần chuẩn bị

Bài trước, [Sắp xếp, lọc, bảng tổng hợp, VLOOKUP và biểu đồ trong làm sạch dữ liệu](./06-sap-xep-loc-bang-tong-hop-vlookup-va-bieu-do.md), giới thiệu cách tổ chức và kiểm tra dữ liệu trong bảng tính. Hãy nhớ rằng mỗi hàng thường mô tả một bản ghi, còn mỗi cột là một trường chứa một loại thông tin. Sắp xếp, lọc và các hàm bảng tính có thể giúp rà soát dữ liệu trước và sau khi chuyển.

## 4. Thử đoán trước

1. Hai cột cùng tên có chắc chứa cùng loại thông tin không?
2. Vì sao số ID thành viên và email đều có thể định danh người dùng nhưng không thể tự động thay thế cho nhau?
3. Sau khi ghép dữ liệu, bạn sẽ kiểm tra điều gì trước khi tin kết quả?

## 5. Kiến thức cốt lõi

### 5.1. Lập bản đồ là khớp ý nghĩa, không chỉ khớp tên

**Data mapping** (lập bản đồ dữ liệu) là quá trình xác định trường nào trong một cơ sở dữ liệu tương ứng với trường nào trong cơ sở dữ liệu khác. Việc này thường cần thiết khi **data migration** (di chuyển dữ liệu) sang hệ thống mới, **data integration** (tích hợp dữ liệu) từ nhiều nơi, và các hoạt động quản lý dữ liệu khác.

**Compatibility** (tính tương thích) mô tả khả năng các tập dữ liệu hoạt động cùng nhau. Dữ liệu tương thích có thể được sử dụng mà không gây lỗi hoặc xung đột về cấu trúc, định dạng hay ý nghĩa. Hai trường tên gần giống nhau chưa chắc tương thích: `member_id` có thể là mã nội bộ, trong khi `email` là địa chỉ liên hệ.

### 5.2. Vì sao hệ thống khác nhau tạo ra trở ngại

Các hệ thống có thể dùng phương pháp và định dạng lưu trữ khác nhau. Một hệ thống có thể lưu hạn thành viên thành ngày, hệ thống khác tách thành tháng và năm. Một bên lưu số căn hộ trong cột riêng; bên kia ghép số căn hộ vào địa chỉ đường phố. Nếu chuyển nguyên trạng, dữ liệu có thể rơi vào sai cột, không nối được, hoặc bị hiểu nhầm.

Lập bản đồ giúp nhận diện khác biệt và quyết định cách giải quyết trước khi di chuyển hoặc kết hợp. Kết quả cần giữ đúng ý nghĩa của dữ liệu, đồng thời tuân theo cấu trúc đích.

### 5.3. Schema và các loại khóa

**Schema** (lược đồ dữ liệu) mô tả cách dữ liệu được tổ chức, chẳng hạn các bảng, trường và quan hệ. **Primary key** (khóa chính) là trường có giá trị duy nhất để nhận diện một hàng trong bảng. **Foreign key** (khóa ngoại) là trường trong một bảng tham chiếu đến khóa chính ở bảng khác.

Cấu trúc schema và số lượng khóa chính, khóa ngoại ảnh hưởng độ phức tạp khi lập bản đồ. Nếu hai bảng có cấu trúc đơn giản và một khóa định danh tương ứng, việc ghép có thể thẳng hơn. Nếu dữ liệu liên quan qua nhiều bảng và khóa, cần xác định từng quan hệ để tránh ghép sai người hoặc làm mất bản ghi.

### 5.4. Quy trình lập bản đồ

| Bước | Việc cần làm | Câu hỏi kiểm tra |
|---|---|---|
| 1. Xác định dữ liệu cần chuyển | Liệt kê các bảng và trường có liên quan | Cần chuyển phần dữ liệu nào? |
| 2. Định nghĩa định dạng đích | Chọn cấu trúc và trường đích | Sau khi chuyển, mỗi giá trị nằm ở đâu và có dạng nào? |
| 3. Lập bản đồ trường | Ghép trường nguồn với trường đích theo schema và khóa | Các trường có cùng ý nghĩa và định danh phù hợp không? |
| 4. Chuẩn hóa, chuyển và kiểm thử | Biến đổi dữ liệu, chuyển đến đích, kiểm tra mẫu và lỗi | Giá trị có được chuyển đúng và dùng được không? |

Định dạng đích cần được quyết định trước khi chuyển. Chẳng hạn, một bảng tính dùng số ID thành viên, bảng khác dùng email. Người lập bản đồ phải xác định trường định danh nào sẽ là đầu ra hoặc cách đối chiếu hai trường; không thể mặc định chúng là một.

### 5.5. Phần mềm hỗ trợ và cách làm thủ công

Phần mềm lập bản đồ có thể phân tích và chuyển dữ liệu giữa các nơi, tự động làm sạch, ghép nối, kiểm tra và xác nhận dữ liệu, đồng thời tạo quy ước đặt tên nhất quán. Khi chọn phần mềm, cần kiểm tra nó có hỗ trợ các loại tệp và nền tảng đang dùng, chẳng hạn Excel, SQL hoặc Tableau.

Lập bản đồ thủ công phù hợp với dữ liệu nhỏ hoặc khi cần kiểm soát từng phép chuyển đổi. Có thể dùng truy vấn dữ liệu, trình hướng dẫn nhập (import wizard), hoặc thao tác kéo thả. Dù dùng cách nào, việc chuyển xong không đồng nghĩa dữ liệu đã đúng: luôn cần kiểm tra kết quả.

## 6. Giải thích chi tiết

### Từ trường nguồn tới trường đích

Trước hết, kiểm kê nội dung của từng phần dữ liệu. Ví dụ, thông tin thời hạn hết hạn thành viên có thể đang phân tán ở nhiều trường nhưng hệ thống đích yêu cầu một cột duy nhất. Hãy xác định rõ trường đích sẽ chứa giá trị nào, đơn vị và định dạng ra sao.

Tiếp theo, chuẩn hóa cách biểu diễn. Nếu một tổ chức có cột riêng cho số căn hộ hoặc đơn vị còn tổ chức kia không có, hãy quyết định cách lưu nhất quán. Hàm `CONCATENATE` có thể nối các chuỗi văn bản để tạo một trường ghép theo định dạng đích. Trước khi nối, cần bảo đảm có dấu phân cách phù hợp và không vô tình ghép các thành phần không cùng ý nghĩa.

Sau đó, chuyển dữ liệu bằng truy vấn, import wizard hoặc kéo thả. Chọn cách nào còn tùy công cụ, cấu trúc và quy mô. Sau khi hợp nhất, kiểm tra xem tất cả dữ liệu cần thiết đã được chuyển đúng cách.

> [!TIP] Kiểm tra mẫu
> Chọn một mẫu bản ghi đại diện và lần theo giá trị từ cột nguồn đến cột đích. Kiểm tra cả trường đã ghép, trường được giữ nguyên và trường bị biến đổi.

### Kiểm thử sau chuyển

Trong giai đoạn kiểm thử, rà soát mẫu dữ liệu để xác nhận dữ liệu sạch và đúng định dạng. Kiểm tra nhanh các giá trị null (thiếu giá trị) và những lỗi khác. Có thể dùng xác thực dữ liệu, định dạng có điều kiện, `COUNTIF`, sắp xếp và lọc để phát hiện giá trị bất thường hoặc bản ghi chưa được ghép.

Các công cụ này giúp tìm dấu hiệu vấn đề, nhưng không tự chứng minh dữ liệu đúng về nghiệp vụ. Một ô có định dạng ngày hợp lệ vẫn có thể chứa ngày hết hạn sai. Vì vậy cần so sánh với dữ liệu nguồn hoặc quy tắc nghiệp vụ và xử lý ngoại lệ.

> [!WARNING] Ghép sai khóa
> Không ghép chỉ vì hai cột có giá trị trông giống nhau. ID có thể lặp lại giữa các tổ chức hoặc mang phạm vi khác nhau. Kiểm tra khóa, phạm vi duy nhất và quan hệ giữa các bảng trước khi dùng nó để kết hợp dữ liệu.

## 7. Ví dụ minh họa

Giả sử một câu lạc bộ chuyển danh sách thành viên từ hai bảng tính vào một hệ thống mới. Bảng A lưu `member_id`, `expiry_month`, `expiry_year` và `street_address`; bảng B lưu `email`, một cột ngày hết hạn và `apartment`. Hệ thống đích cần một trường định danh, một trường hạn thành viên và một địa chỉ thống nhất.

**Bước 1: Xác định dữ liệu cần chuyển.** Liệt kê các trường định danh, hạn thành viên và địa chỉ ở cả hai bảng. Đừng bỏ qua các cột phụ như số căn hộ vì chúng có thể cần thiết để khôi phục địa chỉ đầy đủ.

**Bước 2: Định nghĩa đích.** Quyết định cột hạn thành viên sẽ lưu theo một kiểu ngày thống nhất; địa chỉ đích sẽ chứa số căn hộ nếu có. Xác định dùng ID thành viên hay email làm định danh chính. Nếu cần nối hai hệ thống, tìm trường chung hoặc bảng đối chiếu đáng tin cậy; không suy ra ID từ email.

**Bước 3: Lập bản đồ và chuẩn hóa.** Ghép `expiry_month` và `expiry_year` theo quy tắc đã chọn để tạo giá trị hạn thành viên thống nhất. Với địa chỉ, nếu cần ghép số căn hộ và đường phố, dùng hàm `CONCATENATE` với dấu phân cách phù hợp. Ghi rõ các trường nguồn nào tạo nên mỗi trường đích.

**Bước 4: Chuyển và kiểm tra.** Chuyển dữ liệu bằng công cụ phù hợp. Lấy mẫu ở cả hai bảng, đối chiếu định danh và ngày hết hạn với bản gốc. Lọc giá trị null, dùng định dạng có điều kiện để tô dấu hiệu bất thường, và `COUNTIF` để đếm những trường hợp thiếu hoặc lặp theo tiêu chí. Kiểm tra trực tiếp các bản ghi được cảnh báo trước khi kết luận.

Lý do của từng bước là giữ đúng ý nghĩa xuyên suốt quá trình: chọn đích trước để tránh chuyển tùy tiện, chuẩn hóa để dữ liệu tương thích, rồi kiểm tra để phát hiện lỗi chuyển đổi và lỗi ghép.

## 8. Thực hành

Một bảng danh sách hội viên có `member_id`, `expiry_month`, `expiry_year`, `street_address`. Bảng khác có `email`, `expiry_date`, `apartment`. Hãy lập kế hoạch đưa dữ liệu vào một bảng đích gồm định danh, ngày hết hạn và địa chỉ.

- [ ] Liệt kê trường nguồn cần dùng ở mỗi bảng.
- [ ] Xác định định dạng và nội dung của ba trường đích.
- [ ] Nêu cách xử lý trường hợp ID và email không có quan hệ đối chiếu rõ ràng.
- [ ] Nêu phương pháp ghép thông tin căn hộ với địa chỉ khi cần.
- [ ] Viết ít nhất ba bước kiểm tra sau khi chuyển.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một lời giải hợp lý là lập danh sách trường nguồn của cả hai bảng, rồi quyết định định danh đích và cách đối chiếu trước khi ghép. Không coi `member_id` và `email` là tương đương nếu thiếu bảng đối chiếu. Chuẩn hóa hạn thành viên theo một định dạng ngày đích nhất quán; xác định cách xử lý giá trị thiếu hoặc không hợp lệ. Nếu đích yêu cầu một địa chỉ, ghép `apartment` với `street_address` bằng `CONCATENATE` và dấu phân cách đã chọn. Sau chuyển, kiểm tra mẫu từng bảng, lọc null hoặc lỗi, dùng xác thực dữ liệu/định dạng có điều kiện để rà định dạng, và dùng `COUNTIF`, sắp xếp hoặc lọc để tìm trường hợp thiếu hay lặp cần xem lại.

</details>

## 9. Những lỗi thường gặp

- **Nhầm khớp tên cột với khớp ý nghĩa** — đọc nội dung và quy tắc của trường, vì hai tên giống nhau vẫn có thể chứa loại dữ liệu khác.
- **Nhầm khóa chính với khóa ngoại** — khóa chính nhận diện duy nhất hàng trong bảng; khóa ngoại tham chiếu sang khóa chính ở bảng khác.
- **Nhầm chuyển xong với tương thích** — kiểm tra dữ liệu sau chuyển, vì thao tác nhập hoặc kéo thả không đảm bảo cấu trúc và giá trị đã đúng.
- **Nhầm kiểm tra định dạng với kiểm tra tính đúng** — xác thực định dạng chỉ tìm một số lỗi; đối chiếu mẫu với dữ liệu và quy tắc nghiệp vụ để xác nhận ý nghĩa.

## 10. Giải thích bằng lời của bạn

1. Lập bản đồ dữ liệu là gì, và nó hỗ trợ những hoạt động nào?
2. Vì sao hai hệ thống có thể lưu cùng thông tin theo cách không tương thích?
3. Schema, khóa chính và khóa ngoại giúp định hướng việc khớp dữ liệu ra sao?
4. Bạn sẽ kiểm thử dữ liệu thế nào sau khi chuyển và hợp nhất?

## 11. Câu hỏi ôn tập

### Câu 1

Lập bản đồ dữ liệu chủ yếu làm nhiệm vụ gì?

A. Khớp các trường tương ứng giữa những cơ sở dữ liệu  
B. Tạo biểu đồ từ mọi bảng dữ liệu  
C. Xóa toàn bộ bản ghi thiếu giá trị  
D. Thay thế quy tắc quản lý dữ liệu  

**Đáp án:** A. **Giải thích:** Lập bản đồ xác định trường nguồn tương ứng với trường đích. B là một dạng trình bày dữ liệu, C là một quyết định làm sạch riêng, còn D không phải mục đích của lập bản đồ.

### Câu 2

Tính tương thích giữa các tập dữ liệu mô tả điều gì?

A. Các bảng có cùng số hàng  
B. Dữ liệu có thể hoạt động cùng nhau mà không gây lỗi hoặc xung đột  
C. Mọi cột phải có cùng tên  
D. Các hệ thống phải do cùng một nhà cung cấp tạo ra  

**Đáp án:** B. **Giải thích:** Tương thích liên quan khả năng sử dụng dữ liệu cùng nhau. Số hàng, tên cột và nhà cung cấp giống nhau không phải điều kiện bắt buộc.

### Câu 3

Trước khi chuyển dữ liệu, quyết định nào giúp định hướng việc lập bản đồ?

A. Chọn màu định dạng có điều kiện  
B. Sắp xếp mọi hàng theo thứ tự bảng chữ cái  
C. Xác định cấu trúc và định dạng dữ liệu đích  
D. Xóa các trường nguồn có tên khác đích  

**Đáp án:** C. **Giải thích:** Cần xác định định dạng mong muốn sau chuyển để biết phải ghép và chuẩn hóa như thế nào. Các thao tác A và B không xác định cấu trúc đích, còn D có thể làm mất thông tin cần dùng.

### Câu 4

Phát biểu nào đúng về việc chọn phần mềm lập bản đồ dữ liệu?

A. Chỉ cần chọn phần mềm có chức năng biểu đồ  
B. Phần mềm có thể thay thế hoàn toàn việc kiểm tra kết quả  
C. Mọi phần mềm đều hỗ trợ mọi loại tệp  
D. Cần kiểm tra phần mềm có hỗ trợ loại tệp và nền tảng đang dùng  

**Đáp án:** D. **Giải thích:** Khả năng hỗ trợ Excel, SQL, Tableau hay định dạng cần thiết là tiêu chí lựa chọn. A quá hẹp, B bỏ qua trách nhiệm kiểm tra và C không đúng với các công cụ khác nhau.

### Câu 5

(Chọn nhiều) Những cách nào có thể dùng để chuyển dữ liệu trong quy trình lập bản đồ?

A. Truy vấn dữ liệu  
B. Trình hướng dẫn nhập  
C. Kéo và thả  
D. Đổi tên ngẫu nhiên các cột  

**Đáp án:** A, B, C. **Giải thích:** Truy vấn, import wizard và kéo thả đều là cách chuyển dữ liệu được dùng tùy hoàn cảnh. Đổi tên ngẫu nhiên không phải phương thức chuyển có kiểm soát.

### Câu 6

Khóa ngoại là trường dữ liệu tham chiếu đến khóa chính ở một bảng khác.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Khóa ngoại tạo tham chiếu đến khóa chính của bảng khác. Khóa chính nhận diện duy nhất một hàng trong bảng của nó.

### Câu 7

Một tổ chức lưu số căn hộ riêng, tổ chức khác không có cột riêng. Nêu cách xử lý hợp lý khi bảng đích cần một trường địa chỉ duy nhất.

**Đáp án:** Xác định quy tắc địa chỉ đích, rồi ghép số căn hộ với địa chỉ đường phố khi có giá trị, chẳng hạn bằng `CONCATENATE` và dấu phân cách thống nhất. Sau đó kiểm tra mẫu để bảo đảm các thành phần không bị mất hoặc ghép sai.

## 12. Tóm tắt kiến thức

- Lập bản đồ dữ liệu khớp trường giữa các hệ thống để hỗ trợ di chuyển, tích hợp và quản lý dữ liệu.
- Khác biệt về cấu trúc, định dạng và cách lưu trữ có thể làm dữ liệu không tương thích.
- Xác định dữ liệu nguồn và định dạng đích trước, rồi khớp trường theo schema và quan hệ khóa.
- Có thể dùng phần mềm hoặc quy trình thủ công qua truy vấn, import wizard hay kéo thả; công cụ cần hỗ trợ định dạng đang dùng.
- Chuẩn hóa, chuyển dữ liệu và kiểm thử mẫu; rà null, lỗi và bất thường bằng các công cụ làm sạch phù hợp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Google Data Analytics — Khóa 4: Process Data from Dirty to Clean.
- [Google Data Analytics Professional Certificate trên Coursera](https://www.coursera.org/professional-certificates/google-data-analytics)

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập Module 2: thuật ngữ và đề kiểm tra](./08-on-tap-module-2.md) để củng cố các khái niệm và kỹ thuật làm sạch dữ liệu trong bảng tính.
