---
id: "genai--11"
title: "AI tạo sinh trong phát triển phần mềm"
description: "Sau bài này bạn biết dùng AI tạo sinh để hỗ trợ viết yêu cầu, mã, kiểm thử và tài liệu, đồng thời biết kiểm tra kết quả và giữ an toàn dữ liệu."
order: 1
duration: 30
difficulty: beginner
language: vi
tags: ["ai-tao-sinh", "llm", "phat-trien-phan-mem", "kiem-thu", "bao-mat-du-lieu"]
objectives:
  - "Liệt kê các hoạt động cốt lõi của phát triển phần mềm và việc AI tạo sinh hỗ trợ được ở mỗi hoạt động"
  - "Vận dụng prompt để tạo User Story, mã, trường hợp kiểm thử và tài liệu cho một tính năng nhỏ"
  - "Giải thích lợi ích và giới hạn của AI tạo sinh trong từng giai đoạn"
  - "Phân loại được thông tin nào không được dán vào công cụ AI"
prerequisites:
  - "Bài trước: Ôn tập: Transformer và LLM"
assessment: true
---

# AI tạo sinh trong phát triển phần mềm

> [!SUMMARY] Tóm tắt nhanh
> AI tạo sinh có thể soạn nháp yêu cầu, mã, trường hợp kiểm thử và tài liệu, giúp làm phần mềm nhanh hơn. Người dùng vẫn phải kiểm tra kết quả và không để lộ dữ liệu nhạy cảm.

## 1. Tổng quan

Làm phần mềm không chỉ là gõ mã. Nhóm phát triển phải hiểu người dùng cần gì, xây dựng, kiểm thử rồi viết tài liệu để người khác dùng và vận hành được. Mỗi việc đều tạo ra nhiều văn bản hoặc mã, là những thứ mô hình ngôn ngữ lớn xử lý khá tốt. Bài này mở đầu phần ứng dụng của khóa: đi qua từng hoạt động, xem AI giúp được gì, lợi ở đâu và cần cẩn trọng chỗ nào.

## 2. Mục tiêu học tập

- [ ] Liệt kê các hoạt động cốt lõi của phát triển phần mềm và việc AI tạo sinh hỗ trợ được ở mỗi hoạt động.
- [ ] Vận dụng prompt để tạo User Story, mã, trường hợp kiểm thử và tài liệu cho một tính năng nhỏ.
- [ ] Giải thích lợi ích và giới hạn của AI tạo sinh trong từng giai đoạn.
- [ ] Phân loại được thông tin nào không được dán vào công cụ AI.

## 3. Kiến thức cần chuẩn bị

Bạn nên xem lại [Ôn tập: Transformer và LLM](../03-transformer-va-llm/03-on-tap-transformer-va-llm.md). Hai điều cần nhớ:

- **LLM** (mô hình ngôn ngữ lớn) sinh văn bản, kể cả mã, bằng cách dự đoán token tiếp theo dựa trên ngữ cảnh.
- LLM có thể tạo ra nội dung nghe hợp lý nhưng sai, thường gọi là **hallucination** (ảo giác).

## 4. Thử đoán trước

1. Trong việc làm một ứng dụng, ngoài viết mã còn việc nào bạn có thể giao cho AI soạn nháp?
2. Mã do AI viết chạy không báo lỗi thì đã chắc là đúng chưa?
3. Bạn đang gặp lỗi kết nối cơ sở dữ liệu. Phần nào trong tệp cấu hình không nên dán vào khung chat?

## 5. Kiến thức cốt lõi

### 5.1. Các hoạt động cốt lõi

Ba hoạt động trọng tâm là:

- **Requirement gathering** (thu thập và phân tích yêu cầu): xác định chi tiết người dùng cần gì.
- **Build phase** (giai đoạn xây dựng): viết mã, triển khai logic phức tạp vốn dễ phát sinh lỗi, gỡ lỗi và tối ưu hiệu suất.
- **Testing phase** (giai đoạn thử nghiệm): kiểm tra chất lượng, tìm lỗi và cải thiện sản phẩm.

Đi kèm cả ba là **documentation** (viết tài liệu).

```mermaid
flowchart LR
    A["Thu thập yêu cầu"] --> B["Xây dựng"]
    B --> C["Thử nghiệm"]
    C -->|"Phát hiện lỗi"| B
    A --> D["Tài liệu"]
    B --> D
    C --> D
```

| Hoạt động | Khó khăn thường gặp | AI tạo sinh hỗ trợ | Con người vẫn phải làm |
|---|---|---|---|
| Thu thập yêu cầu | Làm thủ công, dễ thiếu ý | Đề xuất Epic, User Story, Acceptance Criteria | Xác nhận với người dùng |
| Xây dựng | Logic phức tạp, dễ lỗi | Tạo mã, sửa lỗi, tối ưu | Đọc, chạy và duyệt mã |
| Thử nghiệm | Gấp thời gian, dễ sót | Đề xuất ca kiểm thử, viết script | Chọn ca quan trọng, đánh giá kết quả |
| Tài liệu | Lặp đi lặp lại, tốn công | Soạn nháp nhanh | Đối chiếu với sản phẩm thật |

### 5.2. Thu thập yêu cầu

Trong **Agile** (cách phát triển theo các vòng lặp ngắn), yêu cầu thường được tổ chức thành ba mức:

- **Epic**: một mảng chức năng lớn, ví dụ "Quản lý tài khoản".
- **User Story** (câu chuyện người dùng): một nhu cầu nhỏ nhìn từ phía người dùng, ví dụ "Là khách hàng, tôi muốn đặt lại mật khẩu để đăng nhập lại khi quên".
- **Acceptance Criteria** (tiêu chí chấp nhận): điều kiện để coi story đã làm xong, ví dụ "Liên kết đặt lại mật khẩu chỉ dùng được một lần".

Việc này thường do **business analyst** (chuyên viên phân tích nghiệp vụ) làm thủ công. AI có thể nhận mô tả thô rồi đề xuất cả ba mức. Lợi ích là bao phủ yêu cầu rộng hơn, tiết kiệm thời gian và rút ngắn chu kỳ phát triển.

### 5.3. Giai đoạn xây dựng

Theo tài liệu khóa học, đây là giai đoạn dài nhất của phát triển phần mềm. AI tạo sinh tham gia theo ba cách.

**Tạo mã từ đầu**, từ việc đơn giản như cộng hai số đến việc như kết nối cơ sở dữ liệu:

```python
import sqlite3

def cong(a, b):
    return a + b

def tim_khach_hang(duong_dan_db, email):
    ket_noi = sqlite3.connect(duong_dan_db)
    try:
        cau_lenh = "SELECT id, ten FROM khach_hang WHERE email = ?"
        return ket_noi.execute(cau_lenh, (email,)).fetchone()
    finally:
        ket_noi.close()
```

Dấu `?` truyền dữ liệu tách khỏi câu lệnh. Cách này chặn **SQL injection** (chèn lệnh SQL độc hại qua dữ liệu nhập), điều bạn nên kiểm tra ở mọi đoạn mã AI viết.

**Sửa lỗi**: dán thông báo lỗi và đoạn mã liên quan vào một công cụ như ChatGPT, rồi nhận đề xuất nguyên nhân và cách sửa.

**Tối ưu hiệu suất**, ví dụ truy vấn SQL chạy chậm:

```sql
-- Trước: gọi hàm trên cột, chỉ mục thường trên ngay_dat không được tận dụng
SELECT id, tong_tien FROM don_hang
WHERE strftime('%Y', ngay_dat) = '2025';

-- Sau: lọc theo khoảng, có thể dùng chỉ mục trên ngay_dat
SELECT id, tong_tien FROM don_hang
WHERE ngay_dat >= '2025-01-01' AND ngay_dat < '2026-01-01';
```

Ngoài khung chat còn có trợ lý gợi ý mã ngay trong trình soạn thảo, như **GitHub Copilot** và **AWS CodeWhisperer**.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> AWS CodeWhisperer đã được gộp vào Amazon Q Developer từ năm 2024. Tên và gói sản phẩm của các trợ lý lập trình thay đổi nhanh, nên hãy kiểm tra thông tin hiện hành.

Lợi ích của giai đoạn này: tăng năng suất, tiết kiệm chi phí, hỗ trợ phát triển trên nhiều nền tảng (chẳng hạn chuyển một logic từ ngôn ngữ cho web sang ngôn ngữ cho di động), và cải thiện cả mã lẫn tài liệu đi kèm.

### 5.4. Giai đoạn thử nghiệm

Kiểm thử nhằm bảo đảm chất lượng, nhưng thường bị ép thời gian nên dễ bỏ sót **test case** (trường hợp kiểm thử). AI giúp hai việc: đề xuất các trường hợp kiểm thử chi tiết, và viết script tự động hóa, chẳng hạn bằng **Selenium** (thư viện điều khiển trình duyệt).

Ví dụ với trang đăng nhập, script sau kiểm tra rằng mật khẩu sai phải hiện thông báo lỗi. Địa chỉ trang thử nghiệm và các mã phần tử là giả định.

```python
import os
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

trinh_duyet = webdriver.Chrome()
try:
    trinh_duyet.get(os.environ["APP_LOGIN_PAGE"])
    trinh_duyet.find_element(By.ID, "email").send_keys("thu@example.com")
    trinh_duyet.find_element(By.ID, "password").send_keys("sai-mat-khau")
    trinh_duyet.find_element(By.ID, "login").click()
    thong_bao = WebDriverWait(trinh_duyet, 10).until(
        EC.visibility_of_element_located((By.ID, "error"))
    )
    assert thong_bao.text != ""
finally:
    trinh_duyet.quit()
```

Lợi ích: giảm bỏ sót, tiết kiệm chi phí và rút ngắn chu kỳ kiểm thử.

### 5.5. Tài liệu

Viết tài liệu là việc lặp đi lặp lại, tốn thời gian và công sức. Các loại chính gồm:

- Tài liệu yêu cầu.
- Báo cáo kiểm thử.
- Hướng dẫn sử dụng.
- Tài liệu vận hành (cách triển khai, giám sát, xử lý sự cố).

AI có thể tạo nhanh bản nháp từng loại từ mã, ghi chú hoặc kết quả kiểm thử. Nhờ đó lập trình viên và kiểm thử viên có thêm thời gian cho việc quan trọng hơn là lập trình và kiểm thử.

## 6. Giải thích chi tiết

### Vì sao AI hợp với công việc này

Mã, User Story và tài liệu đều là văn bản có cấu trúc, nhiều khuôn mẫu lặp lại. LLM đã học từ lượng lớn văn bản và mã nên soạn bản nháp tốt cho các việc phổ biến. Bạn chuyển từ viết từ trang trắng sang đọc, sửa và quyết định. Gộp lại cả vòng đời, lợi ích chung là tăng năng suất, nâng chất lượng và rút ngắn chu kỳ phát triển.

Những lợi ích này không tự đến. Nếu thời gian kiểm tra và sửa bản nháp nhiều hơn thời gian tự làm thì bạn không tiết kiệm được gì.

### Giới hạn cần biết

AI không biết quy tắc nghiệp vụ của bạn nếu bạn không nói. Nó có thể gọi một hàm không tồn tại, dùng cú pháp của phiên bản thư viện cũ, hoặc bỏ qua tình huống biên. Kiểm thử do AI đề xuất cũng có thể sót. Nguy hiểm hơn, nếu AI viết cả mã lẫn kiểm thử từ cùng một hiểu lầm, mọi kiểm thử đều đạt mà phần mềm vẫn sai. Vì vậy kết quả mong đợi phải dựa trên yêu cầu đã được con người xác nhận.

> [!TIP] Mẹo viết prompt
> Nêu rõ ngôn ngữ và phiên bản, đầu vào, đầu ra, ràng buộc và trường hợp đặc biệt. Khi nhờ sửa lỗi, gửi đủ thông báo lỗi, đoạn mã ngắn nhất tái hiện được lỗi và kết quả bạn mong đợi.

> [!WARNING] Bảo vệ dữ liệu
> Nội dung bạn dán vào công cụ AI có thể được lưu và dùng để huấn luyện mô hình, tùy điều khoản và cài đặt. Cẩn thận với mã của tổ chức. Không dán mật khẩu, API key hay thông tin nhạy cảm.

Cách làm an toàn:

- Hỏi xem tổ chức cho phép dùng công cụ nào và với loại dữ liệu nào.
- Thay bí mật và dữ liệu khách hàng bằng giá trị giả trước khi dán.
- Đọc bí mật từ biến môi trường hoặc trình quản lý bí mật, không viết thẳng vào mã.
- Nếu lỡ dán một API key, hãy thu hồi và cấp key mới. Xóa cuộc trò chuyện là chưa đủ.

> [!NOTE] Về độ dài giai đoạn
> Nói xây dựng là giai đoạn dài nhất là xét trong đợt phát triển. Tính cả vòng đời sản phẩm, bảo trì thường kéo dài hơn. Tỉ lệ thời gian cũng khác nhau giữa các dự án.

## 7. Ví dụ minh họa

Giả sử một cửa hàng trực tuyến muốn thêm mã giảm giá. Yêu cầu thô chỉ là: "Khách nhập mã để được giảm 10%".

**Bước 1: làm rõ yêu cầu.** Prompt: "Đóng vai chuyên viên phân tích nghiệp vụ. Từ yêu cầu này, đề xuất Epic, User Story, Acceptance Criteria và liệt kê câu hỏi còn bỏ ngỏ." Kết quả có thể là Epic "Khuyến mãi", story "Là khách hàng, tôi muốn nhập mã để được giảm giá", và các câu hỏi: mã sai thì sao, có làm tròn không. Lý do làm bước này trước: yêu cầu mơ hồ thì mã và kiểm thử đều lệch.

**Bước 2: chốt tiêu chí.** Sau khi hỏi chủ cửa hàng, nhóm thống nhất: chỉ mã `GIAM10` hợp lệ; mã khác giữ nguyên giá; tổng tiền là số nguyên đồng, không âm; tiền giảm làm tròn xuống. Đây là quyết định của con người, AI không được tự đoán.

**Bước 3: nhờ AI viết mã.** Đưa nguyên các tiêu chí vào prompt.

```python
def tinh_tien(tong, ma):
    if tong < 0:
        raise ValueError("Tổng tiền không được âm")
    if ma == "GIAM10":
        return tong - tong * 10 // 100
    return tong
```

**Bước 4: kiểm thử theo tiêu chí.** Các giá trị sau được tính tay, không lấy từ mã, để kiểm thử độc lập với cách cài đặt.

```python
assert tinh_tien(200000, "GIAM10") == 180000
assert tinh_tien(200000, "SAI") == 200000
assert tinh_tien(0, "GIAM10") == 0
assert tinh_tien(15, "GIAM10") == 14  # giảm 1,5 làm tròn xuống còn 1

try:
    tinh_tien(-1, "GIAM10")
    raise AssertionError("Phải báo lỗi khi tổng tiền âm")
except ValueError:
    pass
```

**Bước 5: viết tài liệu.** Nhờ AI soạn hướng dẫn nhập mã cho khách và báo cáo kiểm thử từ kết quả thật. Đối chiếu lại để tài liệu không hứa tính năng chưa có, ví dụ dùng nhiều mã cùng lúc.

## 8. Thực hành

Cửa hàng tính phí giao hàng như sau: đơn từ 500000 đồng trở lên được miễn phí; đơn lớn hơn 0 và dưới 500000 đồng chịu phí 30000 đồng; giá trị đơn bằng 0 hoặc âm là không hợp lệ. Giá trị đơn là số nguyên.

Hãy viết một User Story, ít nhất hai Acceptance Criteria, một prompt nhờ AI viết hàm Python, và danh sách ca kiểm thử.

- [ ] Story nêu rõ ai, muốn gì, để làm gì.
- [ ] Tiêu chí kiểm tra được bằng đúng hoặc sai.
- [ ] Prompt có đầu vào, đầu ra và cách xử lý giá trị không hợp lệ.
- [ ] Ca kiểm thử có giá trị ngay dưới, đúng bằng và ngay trên ngưỡng.
- [ ] Prompt không chứa dữ liệu thật của khách hàng.

<details>
<summary>Xem lời giải sau khi đã tự làm</summary>

**User Story:** Là khách mua hàng, tôi muốn thấy phí giao hàng trước khi đặt để biết tổng số tiền phải trả.

**Acceptance Criteria:** đơn từ 500000 đồng có phí 0; đơn từ 1 đến 499999 đồng có phí 30000; đơn bằng 0 hoặc âm bị báo lỗi.

**Prompt:** "Viết hàm Python `phi_giao_hang(gia_tri)` nhận số nguyên đồng. Trả về 0 nếu giá trị từ 500000 trở lên, 30000 nếu lớn hơn 0 và nhỏ hơn 500000, ném ValueError nếu nhỏ hơn hoặc bằng 0."

**Hàm mẫu:**

```python
def phi_giao_hang(gia_tri):
    if gia_tri <= 0:
        raise ValueError("Giá trị đơn không hợp lệ")
    if gia_tri >= 500000:
        return 0
    return 30000
```

**Ca kiểm thử:** 499999 cho 30000; 500000 cho 0; 500001 cho 0; 1 cho 30000; 0 và -1 báo lỗi. Các giá trị quanh ngưỡng quan trọng vì nhầm `>=` thành `>` chỉ lộ ra tại đúng 500000.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mã chạy được với mã đúng** — chạy được chỉ cho thấy chương trình không dừng vì lỗi với đầu vào đã thử. Phải đối chiếu kết quả với yêu cầu, kể cả tình huống biên.
- **Nhầm User Story với Acceptance Criteria** — story nói người dùng cần gì và vì sao; tiêu chí nói điều kiện nào thì coi là đạt.
- **Nhầm trường hợp kiểm thử với script tự động** — trường hợp kiểm thử mô tả điều cần kiểm tra và kết quả mong đợi; script là mã thực hiện việc kiểm tra đó.
- **Nhầm công cụ tiện dụng với công cụ an toàn** — trợ lý chạy ngay trong trình soạn thảo vẫn có thể gửi mã ra máy chủ bên ngoài. Hãy kiểm tra chính sách dữ liệu trước khi dùng.

## 10. Giải thích bằng lời của bạn

Tự viết câu trả lời vào ghi chú cá nhân:

1. AI tạo sinh giúp được gì ở mỗi hoạt động: yêu cầu, xây dựng, kiểm thử, tài liệu?
2. Vì sao yêu cầu mơ hồ làm hỏng cả mã lẫn kiểm thử do AI viết?
3. Bạn sẽ kiểm tra một đoạn mã AI đưa cho theo các bước nào?
4. Trước khi dán một tệp vào công cụ AI, bạn cần rà những gì?

## 11. Câu hỏi ôn tập

### Câu 1

Trong Agile, thành phần nào nêu điều kiện cụ thể để một yêu cầu được coi là hoàn thành?

A. Acceptance Criteria  
B. Epic gom nhiều chức năng liên quan  
C. User Story mô tả nhu cầu của người dùng  
D. Hướng dẫn sử dụng gửi cho khách hàng  

**Đáp án:** A. **Giải thích:** Acceptance Criteria là các điều kiện kiểm tra được để chấp nhận kết quả. Epic là mảng chức năng lớn, User Story nêu nhu cầu, còn hướng dẫn sử dụng giải thích cách dùng sản phẩm.

### Câu 2

Giả sử một lập trình viên gặp lỗi kết nối cơ sở dữ liệu và muốn hỏi một công cụ AI công cộng. Cách làm nào phù hợp nhất?

A. Dán toàn bộ tệp cấu hình để công cụ có đủ ngữ cảnh phân tích  
B. Dán thông báo lỗi và mã liên quan sau khi thay mọi bí mật bằng giá trị giả  
C. Gửi mật khẩu thật rồi xóa cuộc trò chuyện ngay sau khi nhận được câu trả lời  
D. Gửi API key thật nhưng yêu cầu công cụ không ghi nhớ hay dùng lại nó  

**Đáp án:** B. **Giải thích:** cách này đủ ngữ cảnh mà không lộ bí mật, với điều kiện tổ chức cho phép chia sẻ đoạn mã đó. A có thể lộ mật khẩu trong cấu hình. Ở C và D, dữ liệu đã được gửi đi nên xóa trò chuyện hay dặn công cụ đều không bảo đảm an toàn.

### Câu 3

Những việc nào sau đây AI tạo sinh có thể hỗ trợ trong giai đoạn thử nghiệm? (chọn nhiều)

A. Đề xuất các trường hợp kiểm thử chi tiết từ tiêu chí chấp nhận  
B. Chứng minh phần mềm không còn lỗi nào sau khi các ca kiểm thử đều đạt  
C. Viết bản nháp script tự động hóa trình duyệt bằng Selenium  
D. Thay người dùng xác nhận rằng sản phẩm đáp ứng đúng nhu cầu của họ  

**Đáp án:** A, C. **Giải thích:** AI soạn được ca kiểm thử và script. Kiểm thử đạt chỉ cho thấy các ca đã chạy không phát hiện lỗi, nên B sai. D sai vì việc xác nhận nhu cầu thuộc về người dùng.

### Câu 4

Đúng hay sai: Khi mã do AI viết vượt qua toàn bộ kiểm thử cũng do AI viết từ cùng một prompt, ta đủ cơ sở kết luận mã đáp ứng đúng nghiệp vụ.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** mã và kiểm thử có thể cùng mang một hiểu lầm về yêu cầu. Cần đối chiếu kết quả mong đợi với tiêu chí đã được con người xác nhận.

### Câu 5

Giả sử nhóm của Lan thường bỏ sót ca kiểm thử vì gấp hạn. Cách dùng AI tạo sinh nào hợp lý nhất?

A. Nhờ AI đánh dấu đạt cho các ca mà nhóm chưa kịp chạy để giữ tiến độ  
B. Bỏ bước xem lại của kiểm thử viên vì AI đã liệt kê đủ mọi tình huống  
C. Nhờ AI đề xuất ca kiểm thử từ tiêu chí, rồi nhóm rà soát và bổ sung  
D. Chỉ kiểm thử luồng thành công, còn lỗi nhập liệu chờ người dùng báo về  

**Đáp án:** C. **Giải thích:** AI mở rộng danh sách tình huống, con người kiểm tra độ phù hợp. A làm sai kết quả kiểm thử, B giả định danh sách của AI luôn đầy đủ, D làm tăng bỏ sót.

### Câu 6

Lợi ích chính của việc dùng AI tạo sinh để soạn tài liệu phần mềm là gì?

A. Tài liệu tự động đúng với sản phẩm nên không cần ai đọc lại trước khi phát hành  
B. Nhóm không còn phải lưu tài liệu yêu cầu hay tài liệu vận hành của hệ thống  
C. Báo cáo kiểm thử có thể được lập mà không cần chạy bất kỳ ca kiểm thử nào  
D. Giảm công soạn nháp để tập trung hơn vào lập trình và kiểm thử  

**Đáp án:** D. **Giải thích:** AI giảm phần việc viết lặp lại. A sai vì bản nháp vẫn có thể sai, B sai vì tài liệu vẫn cần thiết, C sai vì báo cáo phải dựa trên kết quả thật.

### Câu 7

Vì sao nên làm rõ yêu cầu trước khi nhờ AI viết mã? Trả lời ngắn và nêu một ví dụ.

**Đáp án:** AI không biết các quy tắc nghiệp vụ chưa được nêu nên có thể tự giả định sai, kéo theo mã và kiểm thử cùng sai. Ví dụ, với yêu cầu giảm giá 10%, cần chốt mã nào hợp lệ và tiền lẻ làm tròn ra sao.

## 12. Tóm tắt kiến thức

- Các hoạt động cốt lõi gồm thu thập yêu cầu, xây dựng và thử nghiệm, đi kèm viết tài liệu.
- Với yêu cầu, AI đề xuất Epic, User Story và Acceptance Criteria, giúp bao phủ rộng hơn và tiết kiệm thời gian.
- Khi xây dựng, AI tạo mã, gợi ý sửa lỗi và tối ưu hiệu suất, trong khung chat hoặc qua trợ lý lập trình.
- Khi kiểm thử, AI đề xuất ca kiểm thử và viết script tự động, giảm bỏ sót và rút ngắn chu kỳ.
- AI soạn nhanh tài liệu yêu cầu, báo cáo kiểm thử, hướng dẫn sử dụng và tài liệu vận hành.
- Mọi kết quả cần được kiểm tra; không dán mật khẩu, API key hay dữ liệu nhạy cảm.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa AI tạo sinh và mô hình ngôn ngữ lớn nhập môn.
- Nên tự đọc thêm: Agile Manifesto; tài liệu chính thức của Selenium và GitHub Copilot; khái niệm kiểm thử giá trị biên; OWASP Top 10 for Large Language Model Applications.

## 14. Bài học tiếp theo

Tiếp theo là [Xây chatbot hỏi đáp tài liệu](./02-xay-chatbot-hoi-dap-tai-lieu.md). Bạn sẽ chuyển từ dùng AI để làm phần mềm sang đưa AI vào chính sản phẩm, để người dùng hỏi và nhận câu trả lời dựa trên tài liệu.
