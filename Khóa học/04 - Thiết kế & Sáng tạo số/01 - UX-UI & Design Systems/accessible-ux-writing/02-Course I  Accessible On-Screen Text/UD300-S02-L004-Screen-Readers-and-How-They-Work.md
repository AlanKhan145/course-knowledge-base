---
id: accessible-ux-writing--bai-004
title: "Screen Readers – and How They Work"
description: "Giải thích cách trình đọc màn hình nhận ngữ nghĩa và thực hành sửa nhãn, cấu trúc, phản hồi của biểu mẫu web."
order: 4
duration: 25
difficulty: beginner
language: vi
tags: [accessibility, screen-reader, ux-writing, html]
objectives:
  - Giải thích luồng thông tin từ HTML đến trình đọc màn hình.
  - Phân biệt tên truy cập, vai trò và trạng thái của thành phần.
  - Sửa nhãn và kiểm tra một biểu mẫu bằng bàn phím và trình đọc màn hình.
assessment: true
---

# Screen Readers – and How They Work

**Tên tiếng Việt** — Trình đọc màn hình và cách hoạt động  
**Khóa học** — Accessible UX Writing  
**Module 02** — Course I: Accessible On-Screen Text  
**Thứ tự** — Bài 004 · VIDEO_LECTURE · Video 4,0 phút  
**Trang khóa học** — [Accessible UX Writing](https://www.udemy.com/course/accessible-ux-writing)  
**Thời gian học dự kiến** — 25 phút, gồm đọc và thực hành

> [!SUMMARY]
> Trình đọc màn hình sử dụng thông tin ngữ nghĩa do trình duyệt và nền tảng cung cấp để diễn đạt nội dung qua giọng nói hoặc chữ nổi. Nhãn rõ nghĩa, cấu trúc hợp lý và trạng thái được cập nhật giúp người dùng hiểu và thao tác với giao diện.

## 1. Tổng quan

Bạn mở trang đặt vé và nghe thông báo “Nút, tiếp tục”. Nút này sẽ đưa bạn đến bước chọn ghế hay xác nhận thanh toán? Nếu thao tác thực sự mở bước chọn ghế, nhãn “Chọn ghế” giúp người dùng dự đoán kết quả rõ hơn.

Người viết nội dung trải nghiệm cần phối hợp với thiết kế và lập trình để nhãn hiển thị, tên được công bố cho công nghệ hỗ trợ và hành vi của thành phần thống nhất. Bài học giải thích luồng thông tin trên web, sau đó hướng dẫn kiểm tra một biểu mẫu nhận hóa đơn.

## 2. Mục tiêu học tập

Sau bài học, bạn có thể tự kiểm tra các mục sau.

- [ ] Mô tả vai trò của trình duyệt, API trợ năng và trình đọc màn hình.
- [ ] Nhận diện tên truy cập, vai trò và trạng thái của một nút hoặc ô nhập.
- [ ] Viết nhãn cho nút chỉ có biểu tượng và trường nhập liệu.
- [ ] Dùng bàn phím và một trình đọc màn hình để kiểm tra biểu mẫu.
- [ ] Ghi lại vấn đề theo thao tác, kết quả thực tế và kết quả mong đợi.

## 3. Kiến thức cần chuẩn bị

- Biết đọc HTML cơ bản như `<button>`, `<label>`, `<input>` và `<h1>`.
- Có trình duyệt và bàn phím. Nếu có thể, chuẩn bị NVDA trên Windows hoặc VoiceOver trên thiết bị Apple.
- Có trình soạn thảo văn bản để lưu và mở ví dụ HTML ở mục 7.

## 4. Thử đoán trước

1. Một nút chỉ có biểu tượng kính lúp và không có tên truy cập sẽ được người nghe nhận biết như thế nào?
2. Nếu chữ “Email” nằm cạnh ô nhập nhưng không được liên kết với ô, điều gì có thể xảy ra khi người dùng chuyển thẳng đến trường?
3. Khi thông báo “Đã lưu” xuất hiện mà tiêu điểm vẫn ở nút, làm sao người không nhìn màn hình biết thao tác đã hoàn tất?

Ghi lại dự đoán rồi đối chiếu với ví dụ và phần thực hành.

## 5. Kiến thức cốt lõi

### 5.1. Luồng thông tin đến trình đọc màn hình

**Trình đọc màn hình** (screen reader) là công nghệ hỗ trợ giúp người dùng khám phá và thao tác với nội dung qua giọng nói hoặc màn hình chữ nổi tương thích. Trình duyệt xử lý HTML, CSS và trạng thái giao diện để cung cấp thông tin ngữ nghĩa qua API trợ năng của nền tảng.

**Cây trợ năng** (accessibility tree) biểu diễn các đối tượng và thuộc tính có ý nghĩa đối với công nghệ hỗ trợ. Cây này có liên hệ với DOM của tài liệu HTML nhưng không nhất thiết chứa mọi nút DOM. Một phần tử trang trí có thể được bỏ qua. Nội dung được đọc còn phụ thuộc vào trình đọc, chế độ điều hướng và thiết lập người dùng.

```mermaid
flowchart TD
    A["HTML, CSS và trạng thái giao diện"] --> B["Trình duyệt xác định ngữ nghĩa"]
    B --> C["Cây và API trợ năng"]
    C --> D["Trình đọc màn hình"]
    D --> E["Giọng nói hoặc chữ nổi"]
    D --> F["Lệnh điều hướng và thao tác"]
    F --> B
```

*Sơ đồ 1. Trình duyệt cung cấp ngữ nghĩa cho công nghệ hỗ trợ. Người dùng có thể điều hướng và kích hoạt thành phần qua trình đọc. Cách triển khai thay đổi theo nền tảng.*

![Minh họa W3C về mối liên hệ giữa nội dung, công cụ, trình duyệt, công nghệ hỗ trợ và người dùng](https://www.w3.org/WAI/content-images/components/relate.png)

*Hình 1. Các thành phần của khả năng tiếp cận web. [Trang W3C về các thành phần](https://www.w3.org/WAI/fundamentals/components/) và [mô tả chi tiết hình](https://www.w3.org/WAI/fundamentals/components/examples/). Hình của Michael Duffy, trong Essential Components of Web Accessibility, S. L. Henry biên tập. Copyright W3C® (MIT, ERCIM, Keio, Beihang).*

Hình 1 minh họa mối quan hệ rộng giữa các thành phần của web. Sơ đồ 1 tập trung vào đường truyền thông tin của trình đọc màn hình.

### 5.2. Tên, vai trò và trạng thái

Khi gặp thành phần tương tác, trình đọc có thể thông báo **tên truy cập** (accessible name), **vai trò** (role) và trạng thái liên quan. Tên giúp nhận biết thành phần, vai trò cho biết loại điều khiển, còn trạng thái cho biết tình trạng hiện tại. Thứ tự và câu thông báo có thể khác nhau giữa các trình đọc.

| Thuộc tính | Ví dụ ở nút bật thông báo | Ý nghĩa |
|---|---|---|
| Tên truy cập | Thông báo | Nút điều khiển chức năng nào |
| Vai trò | Nút | Loại điều khiển có thể kích hoạt |
| Trạng thái | Đang nhấn hoặc chưa nhấn | Chức năng hiện đang bật hay tắt |

Với nút chuyển trạng thái, có thể dùng `aria-pressed` để biểu thị trạng thái nhấn. Hãy cập nhật giá trị khi trạng thái thay đổi và giữ tên nút ổn định. Nếu dùng nút có nhãn thay đổi giữa “Bật thông báo” và “Tắt thông báo”, hãy thiết kế rõ hành động tương ứng và kiểm tra cách công bố trạng thái.

### 5.3. Nhãn ảnh và nút biểu tượng

Văn bản thay thế của ảnh cần phản ánh mục đích của ảnh trong ngữ cảnh. Với nút chỉ có biểu tượng, tên truy cập nên nêu hành động. Với ảnh trang trí không bổ sung thông tin, `alt=""` thường giúp tránh đọc lặp.

![Biểu tượng máy in dùng cho chức năng in trang](https://www.w3.org/WAI/content-images/tutorials/images/print.png)

*Hình 2. Biểu tượng trong [ví dụ ảnh chức năng của W3C](https://www.w3.org/WAI/tutorials/images/functional/). Nếu dùng làm nội dung duy nhất của liên kết in, tên có thể là “In trang này”.*

| Tình huống | Cách viết gợi ý |
|---|---|
| Nút kính lúp | “Tìm kiếm” |
| Liên kết logo về trang chủ | “Trang chủ của cửa hàng” |
| Ảnh trang trí cạnh tiêu đề đã có chữ | Dùng `alt=""` nếu ảnh không thêm thông tin |
| Biểu đồ số liệu phức tạp | Tóm tắt xu hướng và cung cấp dữ liệu hoặc mô tả chi tiết ở gần |

### 5.4. Cấu trúc và điều hướng

Người dùng có thể đọc tuần tự hoặc chuyển nhanh qua tiêu đề, liên kết và trường nhập. Hãy dùng tiêu đề HTML theo cấu trúc nội dung, tên liên kết dễ hiểu và thứ tự thao tác bàn phím hợp lý. Khi nhập liệu, một số trình đọc chuyển sang chế độ tương tác với trường.

```mermaid
flowchart TD
    A["Mở trang"] --> B{"Cách điều hướng"}
    B --> C["Đọc tuần tự"]
    B --> D["Nhảy đến tiêu đề hoặc liên kết"]
    C --> E["Chọn trường nhập"]
    D --> E
    E --> F["Nhập và gửi biểu mẫu"]
    F --> G["Nhận thông báo kết quả"]
```

*Sơ đồ 2. Hai cách khám phá nội dung có thể dẫn đến cùng một tác vụ. Phím tắt và chế độ cụ thể tùy công cụ.*

### 5.5. Công cụ thường gặp

| Công cụ | Nền tảng thường dùng | Tài liệu |
|---|---|---|
| NVDA | Windows | [Hướng dẫn NVDA](https://api.nvaccess.org/documentation/userGuide.html) |
| VoiceOver | macOS, iPhone, iPad | [Hướng dẫn VoiceOver cho Mac](https://support.apple.com/guide/voiceover/welcome/mac) |
| TalkBack | Android | [Trợ giúp TalkBack](https://support.google.com/accessibility/android/answer/6283677) |

Ví dụ, NVDA có chế độ duyệt để khám phá trang và chế độ lấy tiêu điểm để tương tác với điều khiển nhập liệu. Trên máy tính, phím Tab thường di chuyển qua các thành phần có thể nhận tiêu điểm. Dùng lệnh điều hướng tiêu đề của trình đọc để kiểm tra thêm cấu trúc trang.

## 6. Cách áp dụng khi viết và sửa giao diện

### 6.1. Ưu tiên HTML có ngữ nghĩa

Một `<button>` có ngữ nghĩa nút và hành vi bàn phím mặc định. Một `<div>` có xử lý nhấp chuột thường cần bổ sung nhiều hành vi để hoạt động như nút. Khi có thể, hãy chọn phần tử HTML phù hợp với chức năng.

```html
<!-- Nút có tên truy cập từ văn bản hiển thị -->
<button type="button">Lưu thay đổi</button>

<!-- Nút chỉ có biểu tượng cần tên truy cập -->
<button type="button" aria-label="Tìm kiếm">
  <svg aria-hidden="true" focusable="false" width="20" height="20"
       viewBox="0 0 20 20" fill="none" stroke="currentColor">
    <circle cx="8" cy="8" r="5"></circle>
    <path d="M12 12 L18 18"></path>
  </svg>
</button>
```

Nếu nút đã có chữ hiển thị rõ nghĩa, thường không cần thêm `aria-label`. Với nút, tên do ARIA cung cấp có thể thay thế tên từ chữ hiển thị. Hãy tránh để tên được công bố mâu thuẫn với chữ trên nút.

### 6.2. Liên kết nhãn với trường nhập

Dùng `for` của `<label>` trùng với `id` của `<input>` để liên kết nhãn và trường. Khi chuyển đến ô nhập, người dùng có thể nhận được tên trường cùng loại và giá trị hiện tại.

```html
<label for="email">Email nhận hóa đơn</label>
<input id="email" name="email" type="email" autocomplete="email">
```

Placeholder có thể cung cấp ví dụ định dạng, nhưng thường biến mất khi nhập. Hãy giữ nhãn hiển thị rõ ràng và liên kết với trường. Thuộc tính `name` phục vụ việc gửi dữ liệu biểu mẫu, tự nó không thay thế nhãn truy cập.

### 6.3. Thông báo thay đổi trạng thái

Khi kết quả xuất hiện mà tiêu điểm vẫn ở vị trí cũ, người dùng có thể không nhận ra. Với thông báo ngắn, không khẩn cấp, có thể đặt `role="status"` trên vùng thông báo và cập nhật nội dung khi thao tác hoàn tất.

Với lỗi nhập liệu tùy chỉnh, đặt lời giải thích gần trường, liên kết bằng `aria-describedby` khi phù hợp và cập nhật `aria-invalid` khi trường có lỗi. Ví dụ dưới đây minh họa trạng thái lỗi đã được xác định.

```html
<label for="ma">Mã đơn hàng</label>
<input id="ma" aria-invalid="true" aria-describedby="loi-ma">
<p id="loi-ma">Nhập mã đơn hàng gồm 6 chữ số.</p>
```

> [!WARNING]
> Không đưa mọi thay đổi vào vùng thông báo trực tiếp. Thông báo quá nhiều có thể làm gián đoạn việc đọc. Hãy kiểm tra thời điểm và mức độ ưu tiên bằng trình đọc thực tế.

## 7. Ví dụ minh họa

**Bài toán** — Trang đăng ký nhận hóa đơn có ô email và nút lưu. Người dùng cần biết trường phải nhập gì và thao tác gửi đã hoàn tất hay chưa.

1. Lưu đoạn mã sau vào một tệp HTML rồi mở bằng trình duyệt.
2. Dùng Tab chuyển đến trường và nút. Nếu có trình đọc màn hình, bật công cụ để nghe tên từng thành phần.
3. Nhập email đúng định dạng và kích hoạt nút. Quan sát thông báo, sau đó thử gửi một địa chỉ sai định dạng.

```html
<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>Thông tin hóa đơn</title>
</head>
<body>
  <main>
    <h1>Thông tin hóa đơn</h1>
    <form id="form-hoa-don">
      <label for="email">Email nhận hóa đơn</label>
      <input id="email" name="email" type="email"
             autocomplete="email" required>
      <button type="submit">Lưu email</button>
    </form>
    <p id="trang-thai" role="status"></p>
  </main>
  <script>
    const form = document.querySelector("#form-hoa-don");
    const statusEl = document.querySelector("#trang-thai");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      statusEl.textContent = "Đã ghi nhận email trong bản minh họa.";
    });
  </script>
</body>
</html>
```

**Kết quả mong đợi** — Trường có tên “Email nhận hóa đơn”, nút có tên “Lưu email” và thông báo xuất hiện sau khi gửi hợp lệ. Trình duyệt có thể hiển thị phản hồi xác thực khác nhau tùy nền tảng. Ví dụ chỉ mô phỏng phản hồi trong trang, chưa gửi hoặc lưu email vào máy chủ.

Nếu thông báo lặp lại giống hệt nội dung hiện tại, một số tổ hợp trình duyệt và trình đọc có thể không đọc lại. Hãy kiểm tra cả lần gửi tiếp theo khi thiết kế biểu mẫu thực tế.

## 8. Thực hành

**Bài tự làm** — Màn hình giỏ hàng có nút biểu tượng thùng rác cho từng sản phẩm. Hãy giúp người dùng phân biệt nút xóa của từng mặt hàng.

- [ ] Viết tên truy cập riêng cho nút xóa áo sơ mi và nút xóa túi vải.
- [ ] Đề xuất thông báo khi xóa thành công và vị trí tiêu điểm sau khi mục biến mất.
- [ ] Kiểm tra thứ tự Tab, tên nút và phản hồi bằng trình đọc màn hình nếu có.
- [ ] Ghi công cụ, phiên bản, thao tác và kết quả thực tế.

<details>
<summary>Xem gợi ý sau khi tự làm</summary>

1. Dùng nút HTML thật. Đặt chữ hiển thị hoặc dùng `aria-label` cho nút chỉ có biểu tượng.
2. Đặt tên “Xóa áo sơ mi” và “Xóa túi vải” để phân biệt khi điều hướng qua danh sách nút.
3. Sau khi xóa, thông báo chẳng hạn “Đã xóa áo sơ mi”. Nếu nút đang có tiêu điểm biến mất, chuyển tiêu điểm tới nút của sản phẩm kế tiếp hoặc một vị trí hợp lý còn tồn tại.
4. Kiểm tra cả trường hợp xóa sản phẩm cuối cùng và giỏ trống.

</details>

### 8.1. Ghi nhận kết quả kiểm tra

| Tác vụ | Kết quả mong đợi | Kết quả thực tế |
|---|---|---|
| Tìm nút xóa áo | Nhận biết tên sản phẩm và hành động | Tự ghi sau khi thử |
| Kích hoạt nút | Xóa đúng sản phẩm | Tự ghi sau khi thử |
| Tiếp tục điều hướng | Tiêu điểm ở vị trí hợp lý | Tự ghi sau khi thử |

Nếu theo dõi nhiều lần thử, bạn có thể vẽ biểu đồ số tác vụ hoàn thành. Biểu đồ dưới đây dùng **số liệu giả định** để luyện đọc kết quả. Mỗi bản có 10 lần thử trong ví dụ.

```mermaid
xychart-beta
    title "Số tác vụ hoàn thành trong ví dụ giả định"
    x-axis ["Bản đầu", "Bản sửa"]
    y-axis "Số tác vụ" 0 --> 10
    bar [5, 8]
```

*Hình 3. Trong ví dụ giả định, bản đầu hoàn thành 5 trên 10 tác vụ, bản sửa hoàn thành 8 trên 10. Khi đánh giá thật, ghi rõ cách chọn tác vụ, người tham gia và điều kiện thử.*

Nếu muốn tự vẽ biểu đồ bằng Python, cài Matplotlib trong môi trường Python đang dùng rồi chạy đoạn mã sau. Dữ liệu và trục đều được ghi rõ để có thể đối chiếu với hình.

```python
import matplotlib.pyplot as plt

labels = ["Bản đầu", "Bản sửa"]
completed = [5, 8]  # Số liệu giả định trên 10 lần thử mỗi bản

fig, ax = plt.subplots(figsize=(6, 4), layout="constrained")
bars = ax.bar(labels, completed, color=["#456B91", "#177C68"], width=0.55)
ax.set(title="Tác vụ hoàn thành (ví dụ giả định)",
       ylabel="Số tác vụ trên 10 lần thử", ylim=(0, 10))
ax.set_yticks(range(0, 11, 2))
ax.set_axisbelow(True)
ax.grid(axis="y", alpha=0.25)
ax.bar_label(bars, padding=3)
plt.show()
```

## 9. Những lỗi thường gặp

- **Tên nút chung chung** — “Bấm vào đây” thiếu ngữ cảnh khi xem danh sách liên kết. Viết tên nêu rõ đích đến hoặc hành động.
- **Chỉ dựa vào màu** — Bổ sung thông báo bằng chữ hoặc dấu hiệu có ngữ nghĩa để nhận biết lỗi và trạng thái.
- **Dùng placeholder làm nhãn duy nhất** — Thêm nhãn hiển thị và liên kết với trường.
- **Đặt ARIA sai** — Vai trò được khai báo có thể mâu thuẫn với hành vi. Ưu tiên phần tử HTML phù hợp và kiểm tra sau khi sửa.
- **Chỉ kiểm tra bằng công cụ tự động** — Công cụ có thể phát hiện một số lỗi kỹ thuật. Kiểm tra thủ công và thử với người dùng giúp phát hiện thêm vấn đề về ngữ cảnh, thao tác và mức độ dễ hiểu.
- **Giả định mọi trình đọc đều nói giống nhau** — Câu thông báo thay đổi theo trình đọc, trình duyệt và cài đặt. Kiểm tra thông tin có được truyền đạt và tác vụ có thực hiện được.

## 10. Giải thích bằng lời của bạn

1. Vì sao cây trợ năng có thể khác DOM?
2. Một nút “Tiếp tục” cần thêm ngữ cảnh trong những trường hợp nào?
3. Bạn sẽ kiểm tra thế nào để biết thông báo lưu được nhận biết?
4. Ghi một điều bạn còn chưa chắc và cách kiểm chứng.

## 11. Câu hỏi ôn tập

Trả lời trước khi đọc đáp án. Câu chọn nhiều có thể có hơn một phương án đúng.

### Câu 1

Trình đọc màn hình trên web thường nhận ngữ nghĩa của thành phần qua đâu?

A. Chỉ từ màu sắc của pixel  
B. Qua thông tin trợ năng do trình duyệt và nền tảng cung cấp  
C. Chỉ qua tên tệp HTML  
D. Qua lịch sử tìm kiếm của người dùng

**Đáp án:** B. **Giải thích:** API trợ năng cung cấp thông tin như tên và vai trò. Màu sắc, tên tệp và lịch sử tìm kiếm không xác định ngữ nghĩa của điều khiển.

### Câu 2

Nút chỉ có biểu tượng kính lúp dùng để tìm kiếm nên có tên truy cập nào?

A. Kính lúp màu xanh  
B. Biểu tượng số 1  
C. Tìm kiếm  
D. Nhấp ở đây

**Đáp án:** C. **Giải thích:** “Tìm kiếm” nêu hành động. Các phương án còn lại mô tả hình thức hoặc quá mơ hồ.

### Câu 3

Cách nào liên kết nhãn với ô nhập HTML một cách rõ ràng?

A. Cho `for` của `<label>` trùng `id` của `<input>`  
B. Đặt hai phần tử cùng màu  
C. Chỉ thêm placeholder  
D. Đặt nhãn ở cuối trang mà không liên kết

**Đáp án:** A. **Giải thích:** Cặp `for` và `id` xác định nhãn của trường. Màu sắc, vị trí và placeholder đơn thuần chưa tạo liên kết này.

### Câu 4

Những cách nào giúp điều hướng trang dài bằng trình đọc màn hình? Chọn nhiều.

A. Dùng tiêu đề theo cấu trúc nội dung  
B. Đặt tên liên kết có nghĩa trong ngữ cảnh  
C. Dùng chữ đậm thay cho mọi tiêu đề HTML  
D. Kiểm tra thứ tự tiêu điểm bàn phím

**Đáp án:** A, B, D. **Giải thích:** Cấu trúc, tên liên kết và thứ tự tiêu điểm hỗ trợ điều hướng. Chữ đậm tự nó không tạo vai trò tiêu đề.

### Câu 5

Cây trợ năng luôn chứa mọi phần tử trong DOM. Phát biểu này đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Một số phần tử DOM có thể không xuất hiện trong cây trợ năng, tùy ngữ nghĩa và trạng thái hiển thị.

### Câu 6

Khi nút đã có văn bản hiển thị rõ nghĩa, luôn phải thêm `aria-label`. Phát biểu này đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Văn bản của nút thường đã cung cấp tên truy cập. ARIA không cần thiết có thể làm tên được đọc lệch khỏi chữ hiển thị.

### Câu 7

Thông báo “Đã lưu” xuất hiện sau khi bấm nút và tiêu điểm không di chuyển. Cách nào có thể giúp thông báo được nhận biết?

A. Chỉ đổi màu nút  
B. Cập nhật vùng `role="status"` phù hợp  
C. Xóa nhãn của nút  
D. Tự động chuyển tiêu điểm sang đầu trang

**Đáp án:** B. **Giải thích:** Vùng trạng thái phù hợp có thể thông báo cập nhật mà không cần chuyển tiêu điểm. Các lựa chọn khác thiếu thông báo rõ ràng hoặc gây gián đoạn.

### Câu 8

Bạn kiểm tra biểu mẫu bằng cách nào để đánh giá trải nghiệm thực tế hơn?

A. Chỉ nhìn ảnh chụp giao diện  
B. Chỉ chạy một công cụ tự động  
C. Dùng bàn phím và trình đọc màn hình để thực hiện tác vụ, sau đó thử với người dùng phù hợp khi có thể  
D. Chỉ đếm số lượng nút

**Đáp án:** C. **Giải thích:** Thực hiện tác vụ giúp phát hiện vấn đề về nhãn, tiêu điểm và phản hồi. Các cách còn lại cung cấp thông tin hạn chế về trải nghiệm.

### Câu 9

Mọi ảnh trang trí đều cần một câu mô tả dài trong thuộc tính `alt`. Phát biểu này đúng hay sai?

A. Đúng  
B. Sai

**Đáp án:** B. **Giải thích:** Ảnh thuần trang trí thường dùng `alt=""` để công nghệ hỗ trợ có thể bỏ qua.

### Câu 10

Vì sao nhiều nút cùng tên “Xóa” trong giỏ hàng có thể gây khó hiểu?

**Đáp án:** Khi điều hướng qua danh sách nút, người dùng có thể thiếu ngữ cảnh về sản phẩm tương ứng. Có thể đặt tên “Xóa áo sơ mi” và “Xóa túi vải”, sau đó kiểm tra tên được công bố.

## 12. Luyện thêm

```quiz
title: Luyện thêm về trình đọc màn hình
questions:
  - type: fill_blank
    prompt: "Thuộc tính của label liên kết với id của input là ___."
    blanks: [["for"]]
    explanation: "Giá trị for của label trùng với id của input."
    difficulty: easy
  - type: ordering
    prompt: "Sắp xếp quy trình kiểm tra một nút."
    items: ["Xác định chức năng nút", "Kiểm tra tên và vai trò", "Kích hoạt bằng bàn phím", "Ghi kết quả và đề xuất sửa"]
    difficulty: medium
  - type: matching
    prompt: "Ghép thuộc tính với ý nghĩa."
    pairs:
      - { left: "Tên truy cập", right: "Tên giúp nhận biết thành phần" }
      - { left: "Vai trò", right: "Loại thành phần như nút hoặc ô nhập" }
      - { left: "Trạng thái", right: "Tình trạng như đang nhấn hoặc bị vô hiệu hóa" }
  - type: single
    prompt: "Tên phù hợp nhất cho nút biểu tượng in là gì?"
    options:
      - { id: A, text: "Hình vuông" }
      - { id: B, text: "In trang" }
      - { id: C, text: "Nút số 2" }
      - { id: D, text: "Màu xám" }
    answer: B
    explanation: "Tên nút nên cho biết hành động in trang."
    difficulty: easy
```

## 13. Tóm tắt kiến thức

- Trình đọc màn hình sử dụng thông tin ngữ nghĩa do nền tảng cung cấp để hỗ trợ đọc và thao tác.
- Tên truy cập, vai trò và trạng thái giúp người dùng hiểu thành phần tương tác.
- Tiêu đề, nhãn biểu mẫu và văn bản thay thế cần phù hợp với ngữ cảnh.
- HTML có ngữ nghĩa là nền tảng cho khả năng tiếp cận. Hãy kiểm tra thêm bằng bàn phím và trình đọc thực tế.

## 14. Tài liệu tham khảo

1. [W3C WAI — Essential Components of Web Accessibility](https://www.w3.org/WAI/fundamentals/components/) — Quan hệ giữa nội dung, trình duyệt và công nghệ hỗ trợ.
2. [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria/) — Vai trò, trạng thái và thuộc tính của giao diện.
3. [W3C WAI — Providing Accessible Names and Descriptions](https://www.w3.org/WAI/ARIA/apg/practices/names-and-descriptions/) — Cách đặt tên cho thành phần.
4. [W3C WAI — Images Tutorial](https://www.w3.org/WAI/tutorials/images/) — Chọn văn bản thay thế theo mục đích của ảnh.
5. [W3C WAI — Functional Images](https://www.w3.org/WAI/tutorials/images/functional/) — Ví dụ ảnh dùng làm nút và liên kết.
6. [NVDA User Guide](https://api.nvaccess.org/documentation/userGuide.html) — Chế độ duyệt và chế độ lấy tiêu điểm.
7. [W3C WAI — Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) — Hướng dẫn kiểm tra sơ bộ khả năng tiếp cận.

## 15. Bài học tiếp theo

Luyện viết văn bản thay thế cho ảnh và biểu tượng trên một màn hình thực tế. Dùng [hướng dẫn ảnh của W3C](https://www.w3.org/WAI/tutorials/images/) để phân loại từng ảnh, viết văn bản phù hợp và kiểm tra tên được đọc.
