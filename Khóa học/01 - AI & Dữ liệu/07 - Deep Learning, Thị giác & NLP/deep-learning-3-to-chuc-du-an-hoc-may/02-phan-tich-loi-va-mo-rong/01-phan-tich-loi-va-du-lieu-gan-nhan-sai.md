---
id: "dl3--05"
title: "Phân tích lỗi và dữ liệu gán nhãn sai"
description: "Sau bài này bạn biết đếm lỗi trên tập dev để chọn hướng cải thiện, quyết định khi nào cần sửa nhãn sai và dựng hệ thống đầu tiên để lặp nhanh."
order: 1
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "phan-tich-loi", "nhan-sai", "du-lieu"]
objectives:
  - "Thực hiện phân tích lỗi trên tập dev và tính mức giảm lỗi tối đa của từng hướng cải thiện"
  - "Phân biệt lỗi do mô hình đoán sai với lỗi do nhãn sai, lỗi ngẫu nhiên với lỗi có hệ thống"
  - "Quyết định khi nào nên sửa nhãn và áp dụng đúng nguyên tắc sửa cho tập dev và test"
  - "Giải thích vì sao nên dựng nhanh hệ thống đầu tiên rồi cải tiến qua các vòng lặp"
prerequisites:
  - "Bài trước: Ôn tập: Chiến lược và mục tiêu"
assessment: true
---

# Phân tích lỗi và dữ liệu gán nhãn sai

> [!SUMMARY] Tóm tắt nhanh
> Khi mô hình chưa đủ tốt, hãy xem tận mắt các mẫu nó làm sai và đếm chúng theo nhóm. Vài giờ làm việc này cho bạn biết nên đầu tư công sức vào đâu, và nhãn sai có đáng sửa hay không.

## 1. Tổng quan

Bạn đã huấn luyện được một mô hình, nhưng tỷ lệ lỗi vẫn cao hơn mức mong muốn. Có rất nhiều ý tưởng cải thiện, và mỗi ý tưởng có thể tốn nhiều tuần. Bài này dạy cách chọn ý tưởng dựa trên số đếm thay vì cảm giác. Đây là bài mở đầu phần phân tích lỗi và mở rộng dữ liệu, nối tiếp phần đặt mục tiêu và so sánh với hiệu suất con người. Phần cuối bài bàn về cách khởi động một dự án học máy mới.

## 2. Mục tiêu học tập

- [ ] Thực hiện phân tích lỗi trên tập dev và tính mức giảm lỗi tối đa của từng hướng cải thiện.
- [ ] Phân biệt lỗi do mô hình đoán sai với lỗi do nhãn sai, lỗi ngẫu nhiên với lỗi có hệ thống.
- [ ] Quyết định khi nào nên sửa nhãn và áp dụng đúng nguyên tắc sửa cho tập dev và test.
- [ ] Giải thích vì sao nên dựng nhanh hệ thống đầu tiên rồi cải tiến qua các vòng lặp.

## 3. Kiến thức cần chuẩn bị

Bạn nên đã học xong [Ôn tập: Chiến lược và mục tiêu](../01-chien-luoc/04-on-tap-chien-luoc-va-muc-tieu.md). Hai khái niệm cần nhớ:

- **Tập dev** (tập phát triển) dùng để so sánh và chọn hướng đi. **Tập test** dùng để đánh giá lần cuối. Hai tập này cần cùng phân phối.
- **Độ chệch** (bias) và **phương sai** (variance) cho biết mô hình đang yếu ở việc khớp dữ liệu huấn luyện hay ở việc tổng quát hóa.

## 4. Thử đoán trước

1. Mô hình nhận diện mèo có 10% lỗi và đôi khi nhầm chó thành mèo. Bạn có nên bỏ vài tuần để xử lý ảnh chó không?
2. Trong dữ liệu huấn luyện có vài ảnh bị gán nhãn sai. Bạn có bắt buộc phải sửa hết không?
3. Bắt đầu một dự án mới, bạn nên thiết kế hệ thống thật hoàn chỉnh trước, hay làm một bản đơn giản trước?

## 5. Kiến thức cốt lõi

### 5.1. Phân tích lỗi là gì

**Error analysis** (phân tích lỗi) là việc xem xét thủ công những lỗi mà thuật toán mắc phải, để hiểu nên làm gì tiếp theo nhằm tăng độ chính xác.

Xét bài toán **Cat Classifier** (bộ phân loại mèo). Mô hình đạt độ chính xác 90% trên tập dev, tức tỷ lệ lỗi 10%. Một thành viên trong nhóm nhận thấy mô hình nhận một số con chó thành mèo, có lẽ vì những con chó đó thoạt nhìn khá giống mèo. Câu hỏi đặt ra: có nên dành thời gian dạy mô hình phân biệt chó và mèo tốt hơn không, và làm vậy thì tỷ lệ lỗi giảm được bao nhiêu?

### 5.2. Quy trình ba bước

```mermaid
flowchart TD
    A["Lấy khoảng 100 mẫu sai từ tập dev"] --> B["Xem từng mẫu và ghi loại lỗi"]
    B --> C["Đếm tỷ lệ từng loại"]
    C --> D["Tính mức giảm lỗi tối đa"]
    D --> E["Chọn hướng cải thiện"]
```

1. **Chọn mẫu.** Lấy khoảng 100 ví dụ bị phân loại sai từ tập dev.
2. **Kiểm tra thủ công.** Xem từng ảnh, ghi nhận loại lỗi, đếm xem bao nhiêu ảnh là chó bị nhận thành mèo.
3. **Đánh giá mức ảnh hưởng.** Quy tỷ lệ đếm được về tỷ lệ lỗi tổng.

Với tỷ lệ lỗi tổng 10%:

| Số ảnh chó trong 100 lỗi | Lỗi còn lại nếu xử lý triệt để | Kết luận |
|---|---|---|
| 5 | 9,5% | Không đáng đầu tư nhiều công sức |
| 50 | 5% | Đáng tập trung, vì lỗi có thể giảm một nửa |

Tổng quát, nếu tỷ lệ lỗi hiện tại là $E$ và một loại lỗi chiếm tỷ phần $p$ trong số lỗi, thì xử lý hoàn hảo loại đó giảm được tối đa $E \times p$. Lỗi còn lại là:

$$E_{\text{mới}} = E \times (1 - p)$$

Con số này là **ceiling** (mức trần): trường hợp tốt nhất có thể đạt. Kết quả thực tế thường thấp hơn mức trần.

### 5.3. Đánh giá nhiều ý tưởng cùng lúc

Chó nhầm mèo chỉ là một loại. Khi xem ảnh, bạn có thể gặp thêm:

- Sư tử, báo, báo đốm (nhóm "mèo lớn") bị nhận thành mèo nhà.
- Ảnh bị mờ (blurry images) khiến thuật toán nhận diện sai.
- Ảnh có bộ lọc Instagram hoặc Snapchat làm đổi màu sắc, gây nhầm lẫn.

Hãy lập một bảng tính hoặc file ghi chép: mỗi hàng là một ảnh sai, mỗi cột là một loại lỗi, thêm một cột ghi chú. Cuối cùng cộng theo cột. Ví dụ bảng tổng hợp:

| Loại lỗi | Số lượng |
|---|---|
| Chó nhầm mèo | 50 |
| Mèo lớn | 30 |
| Ảnh mờ | 20 |

Đoạn mã sau đếm nhãn lỗi bạn đã ghi tay. Một ảnh có thể mang nhiều nhãn lỗi.

```python
from collections import Counter

ghi_chep = [  # mỗi phần tử là danh sách loại lỗi của một ảnh sai
    ["cho"],
    ["meo_lon", "anh_mo"],
    ["anh_mo"],
    ["bo_loc"],
    ["cho", "anh_mo"],
]
loi_dev = 10.0  # tỷ lệ lỗi trên tập dev, đơn vị %

dem = Counter(loai for anh in ghi_chep for loai in anh)
for loai, so_luong in dem.most_common():
    ty_phan = so_luong / len(ghi_chep)
    print(loai, so_luong, "giảm tối đa", loi_dev * ty_phan, "điểm %")
```

Năm ảnh ở đây chỉ để minh họa cú pháp. Khi làm thật, hãy xem khoảng 100 ảnh.

### 5.4. Từ bảng đếm đến quyết định

- **Nhóm đông người:** chia việc song song, chẳng hạn một nhóm xử lý ảnh mờ, một nhóm cải thiện nhận diện mèo lớn.
- **Nhóm ít người:** ưu tiên vấn đề có tác động lớn nhất đến tỷ lệ lỗi tổng.

Phân tích lỗi cho bạn ba thứ: biết các loại lỗi chính, ước tính được mức cải thiện tiềm năng của từng hướng, và tránh đổ công vào vấn đề ít ảnh hưởng. Theo tài liệu khóa học, vài giờ phân tích có thể giúp bạn tránh mất vài tháng thử một hướng không chắc chắn.

### 5.5. Nhãn sai: hai khái niệm dễ lẫn

Trong học có giám sát, dữ liệu gồm đầu vào $X$ và nhãn đầu ra $Y$ (giá trị đúng cần dự đoán). Một số nhãn $Y$ có thể bị gán sai. Cần tách hai tình huống:

| Khái niệm | Ai sai | Ví dụ |
|---|---|---|
| **Mislabeled examples** (mẫu bị mô hình gán sai) | Mô hình dự đoán khác với nhãn đúng | Ảnh chó có nhãn $Y = 0$, mô hình đoán là mèo |
| **Incorrectly labeled examples** (mẫu bị gán nhãn sai từ đầu) | Người gán nhãn nhầm lẫn | Ảnh chó nhưng nhãn ghi $Y = 1$, đúng ra phải là $Y = 0$ |

> [!NOTE] Ghi chú
> Ở nhiều tài liệu khác, "mislabeled data" lại có nghĩa là dữ liệu bị gán nhãn sai. Khi đọc, hãy xem tác giả đang nói nhãn trong dữ liệu sai hay dự đoán của mô hình sai.

### 5.6. Dựng nhanh hệ thống đầu tiên rồi lặp

Khi làm một ứng dụng mới, bạn thường không biết nên bắt đầu từ hướng nào. Nguyên tắc là **xây hệ thống đầu tiên thật nhanh, rồi cải tiến qua nhiều vòng lặp**.

1. **Đặt mục tiêu:** chọn tập dev, test và chỉ số đánh giá. Mục tiêu có thể chỉnh sau, nhưng phải có trước.
2. **Dựng hệ thống ban đầu:** tìm dữ liệu huấn luyện, huấn luyện mô hình, xem nó hoạt động ra sao trên tập dev, test theo chỉ số đã chọn.
3. **Phân tích và cải thiện:** dùng phân tích độ chệch, phương sai và phân tích lỗi để chọn bước tiếp theo.

## 6. Giải thích chi tiết

### Lỗi nhãn trong tập huấn luyện

Mạng học sâu khá bền với **random errors** (lỗi ngẫu nhiên). Giả sử người gán nhãn mất tập trung và bấm nhầm vài ảnh. Các lỗi này không theo quy luật nào. Khi tập huấn luyện đủ lớn và tỷ lệ nhãn sai nhỏ, mô hình vẫn học tốt.

**Systematic errors** (lỗi có hệ thống) thì khác. Nếu mọi con chó trắng đều bị gán nhãn mèo, mô hình sẽ học rằng "chó trắng là mèo". Nó học đúng những gì dữ liệu dạy, nhưng dữ liệu dạy sai. Loại lỗi này cần sửa ngay.

> [!WARNING] Cảnh báo
> "Bền với lỗi ngẫu nhiên" không có nghĩa là bền với mọi lỗi nhãn. Trước khi bỏ qua nhãn sai, hãy kiểm tra xem chúng có tập trung vào một kiểu ảnh, một lớp hay một người gán nhãn nào không.

### Lỗi nhãn trong tập dev và test

Tập dev và test là thước đo. Thước sai thì bạn đánh giá mô hình sai và có thể chọn nhầm mô hình. Để phát hiện, hãy thêm một cột "nhãn sai" vào bảng phân tích lỗi. Mỗi khi dự đoán khác nhãn gốc, bạn xác định xem mô hình sai hay nhãn sai.

Có nên sửa hay không phụ thuộc vào việc nhãn sai chiếm bao nhiêu trong tổng lỗi:

| Lỗi trên tập dev | Lỗi do nhãn sai | Tỷ phần trong tổng lỗi | Quyết định |
|---|---|---|---|
| 10% | 0,6% | 6% | Chưa cần ưu tiên, cải thiện mô hình trước |
| 2% | 0,6% | 30% | Nên sửa ngay |

Phần lỗi do nhãn giống nhau ở cả hai hàng. Nhưng khi mô hình đã tốt, 0,6% đó đủ làm nhiễu việc so sánh. Ví dụ minh họa: hai mô hình có lỗi dev 2,1% và 1,9%. Chênh lệch 0,2 điểm nhỏ hơn nhiều so với phần lỗi do nhãn, nên bạn khó tin mô hình thứ hai thật sự tốt hơn.

### Nguyên tắc khi sửa nhãn

1. **Sửa tập dev và test bằng cùng một quy trình.** Hai tập phải cùng phân phối. Nếu chỉ sửa dev, mục tiêu bạn tối ưu sẽ lệch với thứ bạn đánh giá cuối cùng.
2. **Xem cả mẫu mô hình đoán đúng.** Có những mẫu nhãn sai mà mô hình "đoán đúng" theo nhãn sai đó. Nếu chỉ sửa trong số mẫu đoán sai, mọi lần sửa đều có lợi cho mô hình, và ước lượng lỗi sẽ lạc quan quá mức.
3. **Không bắt buộc sửa tập huấn luyện.** Tập này thường lớn hơn nhiều và mô hình chịu được một số lỗi ngẫu nhiên. Bạn có thể chỉ sửa dev và test.

> [!TIP] Mẹo
> Khi mô hình đúng 98% số mẫu, rà lại toàn bộ mẫu đoán đúng tốn công hơn nhiều so với rà 2% mẫu đoán sai. Một cách làm vừa sức là rà một mẫu ngẫu nhiên trong số đoán đúng. Nếu bỏ qua bước này, hãy nhớ rằng con số đánh giá có thể bị lệch.

Sau khi chỉ sửa dev và test, tập huấn luyện có phân phối hơi khác hai tập kia. Mức khác nhỏ này thường chấp nhận được. Trường hợp khác nhiều được bàn ở bài tiếp theo.

### Vì sao nên bắt đầu đơn giản

Một hệ thống chạy được, dù thô, cho bạn ba lợi ích: có mô hình để phân tích độ chệch và phương sai, có lỗi thật để phân tích và xếp thứ tự ưu tiên, và sớm lộ ra các vấn đề lớn. Giả sử bạn làm hệ thống nhận diện giọng nói và thấy nó sai nhiều khi người nói đứng xa micro. Lúc đó bạn có lý do rõ ràng để đầu tư vào **far-field speech recognition** (nhận diện giọng nói từ xa). Trước khi có hệ thống đầu tiên, đây chỉ là một trong rất nhiều phỏng đoán.

Bạn có thể bắt đầu với hệ thống phức tạp hơn khi đã nhiều kinh nghiệm trong lĩnh vực đó, hoặc khi có nhiều tài liệu học thuật để dựa vào. Nhận diện khuôn mặt là một ví dụ: đã có rất nhiều nghiên cứu để tham khảo.

Sai lầm có thể theo cả hai hướng: làm hệ thống đầu quá phức tạp, hoặc quá đơn giản. Trong thực tế, nhiều nhóm mắc lỗi thứ nhất hơn.

> [!NOTE] Phạm vi áp dụng
> Lời khuyên này dành cho mục tiêu tạo ra một hệ thống hoạt động hiệu quả. Nếu mục tiêu là nghiên cứu, phát minh thuật toán mới, cách làm có thể khác.

## 7. Ví dụ minh họa

**Tình huống.** Giả sử bộ phân loại mèo có 10% lỗi trên tập dev. Bạn xem 100 ảnh sai và được: 50 ảnh chó nhầm mèo, 30 ảnh mèo lớn, 20 ảnh mờ. Nhóm chỉ đủ người làm một hướng trước.

**Bước 1: Đổi số đếm thành tỷ phần.** Vì xem đúng 100 ảnh, tỷ phần lần lượt là 0,5; 0,3 và 0,2.

**Bước 2: Tính mức trần** (tính tay). Nhân tỷ phần với 10%:

| Hướng cải thiện | Giảm tối đa | Lỗi còn lại |
|---|---|---|
| Chó nhầm mèo | 5 điểm % | 5% |
| Mèo lớn | 3 điểm % | 7% |
| Ảnh mờ | 2 điểm % | 8% |

**Bước 3: Cân nhắc thêm độ khó.** Mức trần cho biết lợi ích tối đa, không cho biết chi phí. Nếu việc phân biệt chó và mèo rất khó, còn mèo lớn chỉ cần thu thập thêm ảnh, nhóm có thể chọn mèo lớn trước. Nếu độ khó tương đương, chọn hướng chó nhầm mèo vì mức trần cao nhất.

**Bước 4: Làm rồi phân tích lại.** Sau khi cải thiện, tỷ phần các loại lỗi sẽ thay đổi. Hãy lấy mẫu lỗi mới và đếm lại, không dùng mãi bảng cũ.

## 8. Thực hành

**Đề bài.** Giả sử một ứng dụng nhận diện thú cưng có 8% lỗi trên tập dev. Bạn xem 100 ảnh bị phân loại sai. Một ảnh có thể thuộc nhiều nhóm. Kết quả: 44 ảnh chụp thiếu sáng, 25 ảnh mờ, 38 ảnh con vật bị che khuất, 7 ảnh có nhãn sai.

- [ ] Tính mức giảm lỗi tối đa của từng nhóm.
- [ ] Giải thích vì sao tổng bốn con số đếm lớn hơn 100.
- [ ] Đề xuất hướng ưu tiên nếu chỉ có một người làm.
- [ ] Quyết định có sửa nhãn ngay hay không.
- [ ] Nêu cách sửa nếu sau này quyết định sửa.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

**Mức giảm tối đa** (tính tay):

- Thiếu sáng: $8\% \times 0{,}44 = 3{,}52$ điểm %.
- Mờ: $8\% \times 0{,}25 = 2$ điểm %.
- Bị che khuất: $8\% \times 0{,}38 = 3{,}04$ điểm %.
- Nhãn sai: $8\% \times 0{,}07 = 0{,}56$ điểm %.

**Tổng lớn hơn 100** vì một ảnh có thể vừa thiếu sáng vừa bị che. Do đó không được cộng các mức trần lại rồi coi là mức giảm chung.

**Ưu tiên:** ảnh thiếu sáng có mức trần cao nhất. Ảnh bị che đứng rất sát, nên nếu xử lý nó dễ hơn rõ rệt thì có thể chọn nó trước.

**Nhãn sai:** chỉ chiếm 7% tổng lỗi, chưa cần ưu tiên. Vẫn nên kiểm tra xem các nhãn sai có theo quy luật nào không.

**Cách sửa:** áp dụng cùng quy trình cho cả dev và test, rà cả một phần mẫu mô hình đoán đúng, và không nhất thiết sửa tập huấn luyện.

</details>

## 9. Những lỗi thường gặp

- **Nhầm mức trần với mức cải thiện chắc chắn** — tỷ phần lỗi chỉ cho biết nhiều nhất giảm được bao nhiêu, kết quả thật thường thấp hơn.
- **Nhầm mô hình đoán sai với nhãn sai** — hãy tự xác định đáp án đúng của mẫu, rồi so riêng với nhãn và với dự đoán.
- **Nhầm lỗi ngẫu nhiên với lỗi có hệ thống** — xem các nhãn sai có lặp lại theo một đặc điểm chung hay không.
- **Nhầm dựng nhanh với làm cẩu thả** — hệ thống đầu có thể đơn giản, nhưng vẫn cần tập dev, test và chỉ số đánh giá rõ ràng.

## 10. Giải thích bằng lời của bạn

Hãy tự viết vào ghi chú cá nhân:

1. Phân tích lỗi giúp tôi trả lời câu hỏi gì trước khi bỏ công cải thiện mô hình?
2. Vì sao cùng 0,6% lỗi do nhãn mà lúc thì bỏ qua được, lúc thì phải sửa?
3. Vì sao chỉ rà các mẫu đoán sai lại làm kết quả đánh giá bị lệch?
4. Với dự án của tôi, hệ thống đầu tiên đơn giản nhất mà vẫn chạy được là gì?

## 11. Câu hỏi ôn tập

### Câu 1

Công việc nào sau đây là phân tích lỗi?

A. Tăng số tầng của mạng rồi huấn luyện lại để xem lỗi có giảm không  
B. Xem thủ công các mẫu bị đoán sai và đếm chúng theo loại  
C. Vẽ đường hàm mất mát theo từng epoch để xem mô hình đã hội tụ chưa  
D. Thử nhiều tốc độ học và giữ lại giá trị cho lỗi dev thấp nhất  

**Đáp án:** B. **Giải thích:** phân tích lỗi là xem trực tiếp các mẫu sai và thống kê chúng để chọn hướng cải thiện. A và D là thử nghiệm thay đổi mô hình hoặc siêu tham số. C là theo dõi quá trình huấn luyện.

### Câu 2

Một mô hình có tỷ lệ lỗi 12% trên tập dev. Trong 100 mẫu sai được kiểm tra, có 25 ảnh bị mờ. Nếu xử lý hoàn hảo ảnh mờ, tỷ lệ lỗi thấp nhất đạt được là khoảng bao nhiêu?

A. 3%  
B. 11,75%  
C. 9%  
D. 6%  

**Đáp án:** C. **Giải thích:** ảnh mờ chiếm 25% số lỗi, tức $12\% \times 0{,}25 = 3$ điểm %, nên còn $9\%$. A là phần giảm được chứ không phải phần còn lại. B trừ 0,25 điểm thay vì một phần tư số lỗi. D tương ứng với việc giảm một nửa số lỗi.

### Câu 3

Những việc nào nên làm khi sửa nhãn sai trong tập dùng để đánh giá? (chọn nhiều)

A. Áp dụng cùng một quy trình sửa cho cả tập dev và tập test  
B. Chỉ sửa tập dev và giữ nguyên tập test để làm mốc so sánh cũ  
C. Rà cả những mẫu mô hình đoán đúng, không chỉ những mẫu đoán sai  
D. Hoãn mọi việc sửa cho đến khi rà xong toàn bộ tập huấn luyện  

**Đáp án:** A, C. **Giải thích:** dev và test phải cùng phân phối nên cần sửa như nhau, và rà cả mẫu đúng giúp tránh đánh giá thiên lệch. B làm hai tập lệch nhau. D không cần thiết vì không bắt buộc phải sửa tập huấn luyện.

### Câu 4

Đúng hay sai: Mạng học sâu chịu được mọi kiểu nhãn sai trong tập huấn luyện, kể cả khi toàn bộ ảnh chó trắng đều bị gán nhãn là mèo.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** mạng khá bền với lỗi ngẫu nhiên, nhưng không bền với lỗi có hệ thống. Nếu mọi ảnh chó trắng bị gán là mèo, mô hình sẽ học đúng quy luật sai đó.

### Câu 5

Trường hợp nào nên ưu tiên sửa nhãn tập dev nhất?

A. Lỗi dev là 10%, trong đó 0,6 điểm % do nhãn sai  
B. Lỗi dev là 15%, trong đó 0,3 điểm % do nhãn sai  
C. Lỗi dev là 8%, trong đó 0,4 điểm % do nhãn sai  
D. Lỗi dev là 2%, trong đó 0,6 điểm % do nhãn sai  

**Đáp án:** D. **Giải thích:** nhãn sai chiếm $0{,}6 / 2 = 30\%$ tổng lỗi, ảnh hưởng lớn đến việc đánh giá. Tỷ phần ở A là 6%, ở B là 2% và ở C là 5%, đều nhỏ hơn nhiều.

### Câu 6

Giả sử một nhóm bắt đầu một ứng dụng mà họ chưa có kinh nghiệm và ít tài liệu để tham khảo. Cách làm nào phù hợp nhất?

A. Đặt chỉ số, dựng nhanh bản đơn giản rồi phân tích lỗi  
B. Thiết kế sẵn các mô-đun cho mọi loại lỗi có thể xảy ra rồi mới huấn luyện  
C. Thu thập thật nhiều dữ liệu trong thời gian dài trước khi chọn chỉ số đánh giá  
D. Chọn kiến trúc phức tạp nhất tìm được và tinh chỉnh đến khi hết ý tưởng  

**Đáp án:** A. **Giải thích:** khi chưa hiểu bài toán, một hệ thống đơn giản giúp lộ ra vấn đề thật để ưu tiên. B và D đầu tư vào phỏng đoán chưa được kiểm chứng. C thu thập dữ liệu khi chưa có mục tiêu để biết dữ liệu nào cần.

### Câu 7

Vì sao chỉ sửa nhãn ở những mẫu mô hình đoán sai có thể làm ước lượng tỷ lệ lỗi bị lạc quan? (tự luận ngắn)

**Đáp án:** Vì cách rà này chỉ phát hiện những trường hợp mô hình bị tính sai oan, mà bỏ sót những trường hợp mô hình được tính đúng chỉ nhờ trùng với nhãn sai, nên tỷ lệ lỗi đo được có xu hướng thấp hơn thực tế.

### Câu 8

Giả sử hệ thống nhận diện giọng nói đầu tiên của một nhóm mắc nhiều lỗi khi người nói đứng xa micro. Bước tiếp theo hợp lý là gì?

A. Loại các đoạn ghi âm xa micro khỏi tập dev để chỉ số phản ánh đúng mô hình  
B. Bỏ hệ thống hiện tại và thiết kế lại toàn bộ bằng một kiến trúc phức tạp hơn  
C. Tập trung vào kỹ thuật nhận diện giọng nói từ xa  
D. Chờ thu thập đủ mọi loại nhiễu khác rồi mới xử lý chung trong một lần  

**Đáp án:** C. **Giải thích:** phân tích lỗi đã chỉ ra một nguồn lỗi lớn, nên tập trung vào đó. A làm thước đo không còn phản ánh tình huống thực tế. B tốn công mà không nhắm vào nguyên nhân. D trì hoãn vòng lặp cải tiến.

## 12. Tóm tắt kiến thức

- Phân tích lỗi là xem thủ công khoảng 100 mẫu sai trên tập dev và đếm theo loại.
- Một loại lỗi chiếm tỷ phần $p$ chỉ giảm được tối đa $E \times p$. Đó là mức trần để xếp thứ tự ưu tiên.
- Lỗi nhãn ngẫu nhiên trong tập huấn luyện thường chấp nhận được, lỗi có hệ thống phải sửa.
- Sửa nhãn dev và test khi nó chiếm phần đáng kể trong tổng lỗi. Sửa cả hai tập như nhau và rà cả mẫu đoán đúng.
- Với ứng dụng mới, hãy đặt mục tiêu, dựng nhanh hệ thống đầu tiên, rồi dùng phân tích độ chệch, phương sai và phân tích lỗi để lặp.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy, phần phân tích lỗi.
- Đọc thêm: Machine Learning Yearning của Andrew Ng; các khái niệm error analysis, label noise, data-centric AI.

## 14. Bài học tiếp theo

Học tiếp [Khi train và dev/test khác phân phối](./02-khi-train-va-dev-test-khac-phan-phoi.md). Bài đó giải quyết tình huống dữ liệu huấn luyện không giống dữ liệu bạn thật sự quan tâm, điều làm cách đọc độ chệch và phương sai phải thay đổi.
