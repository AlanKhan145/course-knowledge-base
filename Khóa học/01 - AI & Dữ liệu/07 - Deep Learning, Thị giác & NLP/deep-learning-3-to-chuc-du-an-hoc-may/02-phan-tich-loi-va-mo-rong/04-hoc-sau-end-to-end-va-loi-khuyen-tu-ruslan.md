---
id: "dl3--08"
title: "Học sâu end-to-end và lời khuyên từ Ruslan Salakhutdinov"
description: "Sau bài này bạn quyết định được khi nào nên dùng học sâu end-to-end, khi nào nên chia bài toán thành nhiều bước, và nắm các lời khuyên để học tiếp Deep Learning."
order: 4
duration: 30
difficulty: intermediate
language: vi
tags: ["deep-learning", "chien-luoc-ml", "end-to-end", "pipeline", "nghien-cuu-deep-learning"]
objectives:
  - "Giải thích học sâu end-to-end khác hệ thống nhiều bước ở điểm nào"
  - "So sánh ưu điểm và nhược điểm của hai cách tiếp cận"
  - "Vận dụng tiêu chí về dữ liệu để chọn thiết kế cho một bài toán cụ thể"
  - "Liệt kê các lời khuyên và hướng nghiên cứu mà Ruslan Salakhutdinov nêu"
prerequisites:
  - "Bài trước: Học chuyển giao và học đa tác vụ"
assessment: true
---

# Học sâu end-to-end và lời khuyên từ Ruslan Salakhutdinov

> [!SUMMARY] Tóm tắt nhanh
> Một mạng nơ-ron có thể thay cả chuỗi nhiều bước xử lý, nhưng chỉ khi có đủ dữ liệu cho đúng ánh xạ từ đầu vào đến đầu ra. Bài này giúp bạn quyết định nên học thẳng hay chia bước.

## 1. Tổng quan

Nhiều hệ thống học máy được xây thành một chuỗi công đoạn, mỗi công đoạn do con người thiết kế. Học sâu đưa ra một lựa chọn khác: để một mạng nơ-ron học thẳng từ đầu vào đến đầu ra. Cách này có thể rất mạnh, nhưng cũng có thể thất bại chỉ vì thiếu đúng loại dữ liệu. Đây là quyết định về thiết kế hệ thống, thuộc phần chiến lược của một dự án học máy. Cuối bài là phần tóm lược những ý chính từ cuộc phỏng vấn Ruslan Salakhutdinov về nghiên cứu và nghề Deep Learning.

## 2. Mục tiêu học tập

- [ ] Giải thích được học sâu end-to-end khác hệ thống nhiều bước ở điểm nào.
- [ ] So sánh được ưu điểm và nhược điểm của hai cách tiếp cận.
- [ ] Vận dụng được tiêu chí về dữ liệu để chọn thiết kế cho một bài toán cụ thể.
- [ ] Liệt kê được các lời khuyên và hướng nghiên cứu mà Ruslan Salakhutdinov nêu.

## 3. Kiến thức cần chuẩn bị

Nên đọc trước bài [Học chuyển giao và học đa tác vụ](./03-hoc-chuyen-giao-va-hoc-da-tac-vu.md).

Hai khái niệm cần nhớ:

- **Ánh xạ từ X đến Y**: học có giám sát tìm một hàm nhận đầu vào $X$ và trả ra đầu ra $Y$, dựa trên các cặp ví dụ $(X, Y)$.
- **Học chuyển giao**: khi bài toán chính ít dữ liệu, có thể tận dụng những gì mạng đã học từ một bài toán liên quan có nhiều dữ liệu hơn.

## 4. Thử đoán trước

1. Muốn mở cửa bằng khuôn mặt, bạn sẽ đưa nguyên ảnh camera vào một mạng, hay tìm khuôn mặt trước rồi mới nhận diện?
2. Vì sao dịch máy hợp với cách học thẳng, còn đoán tuổi trẻ em từ ảnh X-quang thì chưa?
3. Kiến thức của con người đưa vào hệ thống luôn có lợi, luôn có hại, hay tùy trường hợp?

## 5. Kiến thức cốt lõi

### 5.1. Học sâu end-to-end là gì

**End-to-end deep learning** (học sâu đầu-cuối) là cách huấn luyện một mạng nơ-ron xử lý toàn bộ bài toán từ đầu vào đến đầu ra, không cần các bước trung gian hay đặc trưng thiết kế thủ công.

Trái với nó là **pipeline** (chuỗi công đoạn): bài toán được cắt thành nhiều bước, đầu ra của bước trước là đầu vào của bước sau. Một bước có thể là mạng nơ-ron, thuật toán truyền thống hoặc bộ quy tắc.

### 5.2. Ví dụ nhận dạng giọng nói

Mục tiêu là chuyển âm thanh $X$ thành văn bản $Y$. Cách truyền thống đi qua ba chặng:

1. Trích đặc trưng âm thanh, chẳng hạn **MFCC** (một bộ số mô tả phổ tần số của từng đoạn âm ngắn).
2. Nhận diện **phoneme** (âm vị, đơn vị âm cơ bản).
3. Ghép âm vị thành từ, rồi thành câu.

Cách end-to-end huấn luyện một mạng nhận âm thanh và sinh thẳng ra văn bản.

```mermaid
flowchart LR
    A["Âm thanh X"] --> B["Đặc trưng MFCC"]
    B --> C["Âm vị"]
    C --> D["Từ"]
    D --> E["Văn bản Y"]
    A --> F["Một mạng nơ-ron end-to-end"]
    F --> E
```

Điểm mấu chốt là lượng dữ liệu. Theo tài liệu khóa học, khi có dưới 10.000 giờ âm thanh, cách truyền thống vẫn hiệu quả hơn. Khi có từ 100.000 giờ trở lên, end-to-end mới thực sự vượt trội.

### 5.3. Khi chia hai bước lại tốt hơn

**Cửa quay nhận diện khuôn mặt.** Camera quét mặt người đang đến gần. Nếu nhận ra người được phép, cửa tự mở mà không cần thẻ RFID.

- Cách học thẳng: đưa ảnh gốc vào mạng, yêu cầu trả ngay danh tính. Cách này kém hiệu quả vì khuôn mặt có thể nằm ở nhiều vị trí và có nhiều kích thước.
- Cách hai bước: tìm vị trí khuôn mặt, sau đó cắt, căn giữa và nhận diện danh tính trên ảnh đã cắt.

Cách hai bước tốt hơn vì mỗi bước đơn giản hơn, và mỗi bước đều có rất nhiều dữ liệu huấn luyện. Dữ liệu cho cả bài toán, tức ảnh từ camera cửa kèm danh tính, thì hiếm hơn nhiều.

**Đoán tuổi từ ảnh X-quang bàn tay**, dùng để kiểm tra sự phát triển của trẻ em. Cách chia bước là xác định và tách các xương, đo kích thước, rồi so với bảng tham chiếu để ước tính tuổi. Học thẳng từ ảnh ra tuổi cần rất nhiều cặp ảnh và tuổi, hiện chưa có đủ. Vì vậy cách chia bước là giải pháp tốt hơn.

### 5.4. Khi học thẳng lại thắng: dịch máy

Cách truyền thống phân tích câu, trích đặc trưng ngôn ngữ rồi mới dịch. Cách end-to-end học trực tiếp từ các cặp câu song ngữ, ví dụ Anh và Pháp. Nó hiệu quả cao vì loại dữ liệu cặp này có rất nhiều.

| Bài toán | Dữ liệu cho cả ánh xạ X đến Y | Dữ liệu cho từng bước | Lựa chọn hợp lý |
|---|---|---|---|
| Nhận dạng giọng nói | Tùy quy mô dự án | Cần thiết kế đặc trưng và âm vị | Ít dữ liệu thì chia bước, rất nhiều thì học thẳng |
| Cửa quay khuôn mặt | Hiếm | Nhiều | Chia hai bước |
| Tuổi từ X-quang tay | Chưa đủ | Dễ đáp ứng hơn | Chia bước |
| Dịch máy | Nhiều cặp câu song ngữ | Không nhất thiết cần | Học thẳng |

### 5.5. Ưu và nhược điểm

Ưu điểm:

- **Để dữ liệu tự lên tiếng.** Có đủ cặp $(X, Y)$ và mạng đủ lớn, mô hình có thể tự tìm ra ánh xạ tốt, ít cần con người can thiệp vào thiết kế.
- **Không bị ràng buộc bởi khái niệm của con người.** Âm vị là khái niệm do con người đặt ra, chưa chắc là cách biểu diễn tối ưu cho mô hình. Để mạng tự học biểu diễn phù hợp có thể cho kết quả tốt hơn.
- **Đơn giản hóa việc phát triển.** Bớt công thiết kế đặc trưng thủ công và các tầng biểu diễn trung gian.

Nhược điểm:

- **Cần rất nhiều dữ liệu**, và phải là dữ liệu đủ cả $X$ lẫn $Y$ của bài toán tổng. Dữ liệu cho từng phần nhỏ (phát hiện mặt, xác định danh tính) có khi dễ kiếm hơn nhiều.
- **Bỏ mất tri thức con người.** Thành phần thiết kế thủ công có thể cung cấp thông tin hữu ích, nhất là khi dữ liệu ít.

> [!NOTE] Hiệu chỉnh so với tài liệu khóa học
> Tài liệu khóa học viết rằng đủ dữ liệu và mạng đủ lớn thì mô hình có thể tìm ra ánh xạ tốt nhất. Thực tế không có bảo đảm "tốt nhất". Kết quả còn phụ thuộc kiến trúc, quá trình tối ưu và mức độ dữ liệu đại diện đúng cho tình huống sử dụng.

## 6. Giải thích chi tiết

### 6.1. Hai nguồn tri thức

Một hệ thống học máy lấy tri thức từ hai nơi:

- **Dữ liệu**: nhiều dữ liệu thì mô hình tự học được hiệu quả.
- **Thiết kế thủ công** (đặc trưng, thành phần, quy tắc): bù đắp tri thức khi dữ liệu ít.

Thiết kế thủ công không tự động tốt hay xấu. Thiết kế đúng giúp mô hình học nhanh hơn từ ít ví dụ. Quy tắc cứng nhắc, như buộc hệ thống nhận dạng giọng nói phải đi qua âm vị, có thể kéo hiệu suất xuống khi dữ liệu đã đủ để mạng tự tìm cách tốt hơn.

### 6.2. Câu hỏi quan trọng nhất

Câu cần trả lời là: **bạn có đủ dữ liệu để học hàm ánh xạ từ X sang Y không?** "Đủ" phụ thuộc độ phức tạp của hàm đó.

- Hàm tương đối đơn giản, cần ít dữ liệu hơn: xác định vị trí xương trong ảnh X-quang, phát hiện khuôn mặt trong ảnh.
- Hàm phức tạp, cần nhiều dữ liệu: nhìn bàn tay đoán tuổi một đứa trẻ, đoán cảm xúc con người từ ảnh khuôn mặt.

Nên dùng end-to-end khi:

- Có lượng dữ liệu rất lớn.
- Muốn đơn giản hóa hệ thống, bỏ nhiều bước trung gian.
- Cách truyền thống không đủ hiệu quả.

Không nên dùng khi:

- Dữ liệu không đủ lớn.
- Có các bước trung gian dễ làm hơn bằng phương pháp truyền thống.
- Bài toán quá phức tạp để học thẳng từ $X$ đến $Y$ với dữ liệu đang có.

> [!TIP] Kiểm tra từng đoạn
> Với mỗi bước trong pipeline, hãy hỏi riêng: đầu vào là gì, đầu ra là gì, có bao nhiêu cặp ví dụ. Bạn có thể dùng học sâu cho bước giàu dữ liệu và thuật toán truyền thống cho bước còn lại.

### 6.3. Trường hợp xe tự hành

Một hệ thống xe tự lái có thể nhận ảnh phía trước xe cùng dữ liệu radar, lidar và cảm biến, rồi xử lý theo chuỗi:

1. Phát hiện xe cộ và người đi bộ xung quanh. Bước này có thể dùng học sâu.
2. **Motion planning** (lập kế hoạch di chuyển). Bước này thường dùng thuật toán truyền thống.
3. Điều khiển xe: đánh lái, tăng giảm ga, phanh. Bước này cũng thường không dùng học sâu.

Phiên bản end-to-end sẽ nhận ảnh phía trước và dự đoán thẳng góc lái, mức ga, lực phanh. Cách này ít phổ biến vì dữ liệu chưa đủ để học hết các bước, mạng nơ-ron chưa đủ mạnh cho cả quy trình phức tạp, và cách kết hợp học sâu với thuật toán truyền thống vẫn hiệu quả hơn.

> [!NOTE] Bối cảnh thời gian
> Nhận định về xe tự hành phản ánh tình hình khi khóa học được xây dựng. Lái xe end-to-end vẫn là hướng được nghiên cứu tiếp, nên hãy coi đây là ví dụ về cách lập luận, không phải kết luận vĩnh viễn.

> [!WARNING] Lỗi cộng dồn
> Pipeline cũng có giá phải trả: bước sau nhận cả sai sót của bước trước. Ví dụ minh họa, tính tay: bước phát hiện mặt đúng 98% số lần, bước nhận diện đúng 95% khi mặt đã được cắt đúng, và cắt sai thì coi như hỏng. Cả chuỗi chỉ đúng khoảng $0{,}98 \times 0{,}95 = 0{,}931$, tức 93,1%.

### 6.4. Lời khuyên từ Ruslan Salakhutdinov

**Học không giám sát.** Ban đầu, **unsupervised learning** (học không giám sát) chủ yếu dùng để **pre-training** (huấn luyện trước) vì khi đó chưa huấn luyện trực tiếp được mạng sâu. Ngày nay dữ liệu không nhãn rất dồi dào nên cần tận dụng. **Generative Adversarial Networks** (GAN, mạng sinh đối nghịch) và **Variational Auto-Encoders** (VAE, bộ tự mã hóa biến phân) được nghiên cứu mạnh. Tuy vậy, theo đánh giá tại thời điểm phỏng vấn, chưa ai tìm ra cách tối ưu để khai thác dữ liệu không nhãn.

> [!NOTE] Cập nhật bối cảnh
> Sau này, **self-supervised learning** (học tự giám sát, tự tạo nhãn từ chính dữ liệu) đã giúp khai thác dữ liệu không nhãn tốt hơn nhiều, tiêu biểu là bước huấn luyện trước của các mô hình ngôn ngữ lớn.

**Học có giám sát.** Thành công của học sâu khi đó chủ yếu dựa vào **supervised learning** (học có giám sát). Vì chưa có cách tốt để dùng dữ liệu không nhãn, các công ty công nghệ đầu tư mạnh vào gán nhãn.

**Cho người muốn theo đuổi Deep Learning:**

- Dám thử nghiệm và đổi mới, đừng sợ bài toán khó. Việc tối ưu mạng nơ-ron sâu từng bị cho là bất khả thi, nhưng thực tế đã chứng minh làm được.
- Hiểu thuật toán, không chỉ gọi thư viện như TensorFlow hay PyTorch. Cần nắm **backpropagation** (lan truyền ngược) để biết mạng hoạt động ra sao. Nhiều lớp học Deep Learning yêu cầu sinh viên tự viết nó từ đầu.

**Học thuật hay công ty:**

| Con đường | Ưu điểm | Nhược điểm |
|---|---|---|
| Học thuật (academia) | Tự do nghiên cứu dài hạn, theo đuổi ý tưởng mới | Ít tài nguyên tính toán hơn công ty |
| Công ty (industry) | Nhiều GPU và dữ liệu, nghiên cứu ứng dụng thẳng vào sản phẩm | Phải theo mục tiêu thương mại, ít tự do hơn |

Cả hai đều nhiều tiềm năng. Điều quyết định là sở thích và định hướng nghề nghiệp của bạn.

**Ba hướng nghiên cứu tiềm năng:**

- **Deep reinforcement learning** (học tăng cường sâu): huấn luyện **agent** (tác tử) biết tương tác với môi trường, như AlphaGo hay AI chơi game. Việc huấn luyện agent trong thế giới ảo đang tiến bộ nhiều.
- **NLP và reasoning** (xử lý ngôn ngữ tự nhiên và lập luận): hệ thống hội thoại thông minh, AI đọc hiểu và trả lời câu hỏi.
- **Few-shot learning** và **transfer learning** (học từ ít ví dụ và học chuyển giao): giải bài toán mới với ít dữ liệu. Con người học nhanh được, AI cũng nên làm được.

## 7. Ví dụ minh họa

Giả sử một công ty muốn làm cửa quay nhận diện nhân viên. Họ có rất nhiều ảnh công khai đã khoanh vị trí khuôn mặt, nhiều ảnh mặt cắt sẵn để học so khớp danh tính, nhưng chỉ có vài trăm ảnh chụp từ camera cửa kèm tên người.

**Bước 1: xác định X và Y của bài toán tổng.** $X$ là ảnh camera, $Y$ là danh tính. Dữ liệu cho đúng cặp này chỉ có vài trăm ảnh, quá ít để học thẳng.

**Bước 2: tìm cách cắt bài toán.** Bước A tìm khung khuôn mặt. Bước B nhận ảnh mặt đã cắt và xác định đó là ai. Cả hai bước đều có nguồn dữ liệu lớn.

**Bước 3: thiết kế bước B cho hợp thực tế.** Thay vì học một lớp cho mỗi nhân viên, mạng có thể so ảnh vừa cắt với ảnh đã đăng ký và trả lời "có cùng một người không". Thêm nhân viên mới khi đó không cần huấn luyện lại từ đầu.

**Bước 4: ghép hai bước.** Đoạn mã dưới nhận hai mô hình đã huấn luyện dưới dạng hàm, với ảnh là mảng NumPy.

```python
def nhan_dien_hai_buoc(anh, tim_khuon_mat, nhan_dien):
    khung = tim_khuon_mat(anh)  # (x1, y1, x2, y2) hoặc None
    if khung is None:
        return None
    x1, y1, x2, y2 = khung
    khuon_mat = anh[y1:y2, x1:x2]
    return nhan_dien(khuon_mat)  # tên nhân viên hoặc None
```

**Bước 5: đánh giá.** Dùng ảnh camera cửa thật để đo cả chuỗi, đồng thời đo riêng từng bước. Nhờ vậy, khi hệ thống sai, bạn biết lỗi nằm ở khâu tìm mặt hay khâu nhận diện.

## 8. Thực hành

Giả sử bạn tư vấn cho ba dự án. Với mỗi dự án, hãy chọn end-to-end hay chia bước và nêu lý do.

1. Dịch câu hỏi của khách hàng từ tiếng Anh sang tiếng Việt, có kho cặp câu song ngữ rất lớn.
2. Đọc biển số xe ở cổng bãi đỗ: có nhiều ảnh đã khoanh vị trí biển và nhiều ảnh biển cắt sẵn kèm chuỗi ký tự, nhưng rất ít ảnh toàn cảnh ở cổng kèm biển số.
3. Ước tính tuổi trẻ em từ ảnh X-quang bàn tay, chỉ có một bộ nhỏ ảnh kèm tuổi.

Checklist:

- [ ] Ghi rõ $X$ và $Y$ của từng bài toán tổng.
- [ ] Ước lượng dữ liệu hiện có cho ánh xạ từ $X$ đến $Y$.
- [ ] Nếu chia bước, ghi đầu vào, đầu ra và nguồn dữ liệu của mỗi bước.
- [ ] Chỉ ra bước nào nên dùng học sâu, bước nào dùng quy tắc.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

1. **End-to-end.** $X$ là câu tiếng Anh, $Y$ là câu tiếng Việt. Dữ liệu đúng cặp này rất lớn, nên để mạng học thẳng.
2. **Chia bước.** Bước đầu tìm khung biển số, bước sau đọc ký tự trên ảnh đã cắt. Cả hai dùng học sâu và có dữ liệu riêng. Kiểm tra định dạng chuỗi có thể làm bằng quy tắc. Học thẳng từ ảnh toàn cảnh thì thiếu dữ liệu.
3. **Chia bước.** Bước đầu phát hiện và tách xương bằng học sâu. Bước sau đo kích thước và tra bảng tham chiếu. Bộ ảnh kèm tuổi quá nhỏ để học thẳng, còn bảng tham chiếu đưa được tri thức con người vào hệ thống.

</details>

## 9. Những lỗi thường gặp

- **Nhầm tổng lượng dữ liệu với dữ liệu end-to-end** — hàng triệu ảnh khuôn mặt cắt sẵn không phải là cặp ảnh camera cửa và danh tính. Hãy đếm đúng số cặp $(X, Y)$ của bài toán tổng.
- **Nhầm "dùng học sâu" với "end-to-end"** — pipeline có thể gồm nhiều mạng nơ-ron. End-to-end là một mô hình học thẳng từ đầu vào đến đầu ra cuối cùng.
- **Nhầm thiết kế thủ công với cách làm lỗi thời** — nó vẫn có giá trị khi dữ liệu ít. Vấn đề chỉ xuất hiện khi quy tắc áp đặt sai hoặc quá cứng.
- **Nhầm hệ thống đơn giản hơn với hệ thống tốt hơn** — bỏ bớt bước làm mã gọn hơn nhưng không bảo đảm chính xác hơn. Hãy so hai cách trên cùng tập dev.

## 10. Giải thích bằng lời của bạn

Tự viết vào ghi chú cá nhân, mỗi ý vài câu:

1. Học sâu end-to-end là gì, giải thích cho một người chưa học học máy.
2. Vì sao bài toán cửa quay nên chia hai bước, còn dịch máy có thể học thẳng.
3. Một thành phần thiết kế thủ công bạn từng gặp: khi nào nó giúp, khi nào nó cản.
4. Trong các lời khuyên của Ruslan Salakhutdinov, bạn sẽ làm theo điều nào trước và làm bằng việc cụ thể gì.

## 11. Câu hỏi ôn tập

### Câu 1

Hệ thống nào sau đây là học sâu end-to-end cho bài toán chuyển giọng nói thành văn bản?

A. Một mạng nơ-ron dự đoán âm vị, sau đó một từ điển phát âm ghép các âm vị thành từ  
B. Một mạng nơ-ron nhận âm thanh và sinh thẳng ra chuỗi văn bản  
C. Một bộ trích MFCC, một mạng nhận diện âm vị và một mô hình ghép câu  
D. Một bộ quy tắc viết tay so khớp sóng âm với danh sách từ đã ghi sẵn  

**Đáp án:** B. **Giải thích:** B học trực tiếp từ đầu vào đến đầu ra cuối cùng. A và C vẫn đi qua âm vị như bước trung gian do con người định ra. D dùng quy tắc viết tay, không học ánh xạ bằng mạng nơ-ron.

### Câu 2

Giả sử một nhóm làm cửa ra vào nhận diện khuôn mặt. Họ có rất nhiều dữ liệu để phát hiện khuôn mặt và để so khớp khuôn mặt đã cắt, nhưng rất ít ảnh camera cửa kèm danh tính. Thiết kế nào hợp lý nhất?

A. Huấn luyện một mạng nhận ảnh camera và trả thẳng danh tính, chỉ dùng số ảnh cửa đang có  
B. Gộp mọi ảnh thành một tập rồi gán cho mỗi ảnh nhãn danh tính bất kỳ để tăng số mẫu  
C. Phát hiện và cắt khuôn mặt trước, sau đó nhận diện danh tính trên ảnh đã cắt  
D. Bỏ học sâu và viết quy tắc so từng điểm ảnh giữa ảnh camera với ảnh thẻ nhân viên  

**Đáp án:** C. **Giải thích:** Mỗi bước trong C đơn giản hơn và có nhiều dữ liệu. A thiếu dữ liệu cho ánh xạ trực tiếp. B tạo nhãn sai. D rất nhạy với vị trí, kích thước và ánh sáng.

### Câu 3

Những phát biểu nào là ưu điểm của học sâu end-to-end? (chọn nhiều)

A. Mô hình tự học biểu diễn, không bị buộc theo khái niệm trung gian như âm vị  
B. Mô hình luôn cần ít dữ liệu hơn hệ thống gồm nhiều bước  
C. Giảm công thiết kế đặc trưng và các thành phần trung gian bằng tay  
D. Tri thức con người trong các thành phần thủ công được giữ nguyên vẹn  

**Đáp án:** A, C. **Giải thích:** A và C là hai lợi ích chính. B sai vì end-to-end thường cần nhiều dữ liệu hơn. D sai vì bỏ các thành phần thủ công cũng là bỏ bớt tri thức được cài vào đó.

### Câu 4

Trước khi quyết định dùng học sâu end-to-end, câu hỏi nào quan trọng nhất?

A. Hệ thống mới có ít dòng mã hơn hệ thống đang chạy hay không?  
B. Mạng nơ-ron định dùng có nhiều lớp hơn mạng của đối thủ hay không?  
C. Các bước trung gian hiện có được viết bằng cùng một thư viện hay không?  
D. Có đủ dữ liệu để học ánh xạ từ X đến Y với độ phức tạp của nó hay không?  

**Đáp án:** D. **Giải thích:** Khả năng học thẳng phụ thuộc trước hết vào lượng cặp dữ liệu so với độ phức tạp của hàm cần học. Độ dài mã, số lớp so với đối thủ hay thư viện đang dùng không trả lời được điều đó.

### Câu 5

Đúng hay sai: Thành phần thiết kế thủ công trong một hệ thống học máy luôn làm giảm hiệu suất so với để mạng nơ-ron tự học.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Khi dữ liệu ít, thiết kế thủ công tốt bổ sung tri thức và cải thiện đáng kể hiệu suất. Nó chỉ gây hại khi áp đặt những giả định không phù hợp.

### Câu 6

Trong một hệ thống xe tự lái kết hợp nhiều thành phần, cách phân công nào thường hợp lý?

A. Học sâu phát hiện xe và người, thuật toán motion planning lập lộ trình  
B. Quy tắc viết tay phát hiện xe và người, một mạng nơ-ron nhỏ thay toàn bộ cảm biến  
C. Một mạng nơ-ron nhận ảnh trước xe và quyết định thẳng góc lái, ga, phanh  
D. Motion planning phát hiện người đi bộ, học sâu chỉ dùng để hiển thị bản đồ  

**Đáp án:** A. **Giải thích:** Phát hiện đối tượng hợp với học sâu, còn lập kế hoạch và điều khiển thường dùng thuật toán truyền thống. B và D giao sai việc cho công cụ. C là cách end-to-end, ít phổ biến do khó có đủ dữ liệu cho cả quy trình.

### Câu 7

Câu tự luận ngắn: Vì sao dịch máy phù hợp với học sâu end-to-end, còn đoán tuổi trẻ em từ ảnh X-quang bàn tay thường nên chia bước?

**Đáp án:** Dịch máy có rất nhiều cặp câu song ngữ để học thẳng từ câu nguồn sang câu đích. Đoán tuổi từ X-quang chưa có đủ cặp ảnh và tuổi, nên chia thành bước phát hiện xương và bước so kích thước xương với bảng tham chiếu sẽ hiệu quả hơn.

### Câu 8

Theo Ruslan Salakhutdinov, người học Deep Learning nên làm gì để hiểu chắc nền tảng?

A. Chỉ luyện cách gọi các hàm có sẵn của thư viện cho đến khi thật thành thạo  
B. Tránh các bài toán từng bị xem là khó cho đến khi đã đi làm ở công ty lớn  
C. Hiểu bản chất thuật toán, chẳng hạn tự viết backpropagation từ đầu  
D. Tập trung thu thập dữ liệu có nhãn và để phần thuật toán cho người khác lo  

**Đáp án:** C. **Giải thích:** Tự cài backpropagation giúp hiểu mạng nơ-ron hoạt động ra sao. A dừng ở việc dùng công cụ. B trái với lời khuyên dám thử bài toán khó. D bỏ qua phần hiểu thuật toán.

## 12. Tóm tắt kiến thức

- Học sâu end-to-end dùng một mạng nơ-ron học thẳng từ $X$ đến $Y$, thay cho chuỗi nhiều bước.
- Ưu điểm là để dữ liệu quyết định biểu diễn và bớt công thiết kế. Nhược điểm là cần rất nhiều dữ liệu và bỏ mất tri thức thủ công.
- Câu hỏi quyết định: có đủ dữ liệu cho đúng ánh xạ cần học hay không.
- Dịch máy hợp với học thẳng. Cửa quay khuôn mặt, tuổi xương và xe tự hành thường được chia bước.
- Ruslan Salakhutdinov khuyên dám thử bài toán khó và hiểu sâu thuật toán; chọn học thuật hay công ty tùy sở thích và định hướng.
- Các hướng tiềm năng được nêu: học tăng cường sâu, NLP và lập luận, học từ ít dữ liệu và học chuyển giao; học không giám sát vẫn là câu hỏi đáng theo đuổi.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa Deep Learning 3: Tổ chức dự án học máy.
- Nên tự đọc thêm: Machine Learning Yearning của Andrew Ng; phần end-to-end speech recognition và Connectionist Temporal Classification; sequence-to-sequence và neural machine translation; GAN; VAE; self-supervised learning; few-shot learning.

## 14. Bài học tiếp theo

Học tiếp bài [Tình huống mô phỏng: điều phối một dự án học máy](./05-tinh-huong-mo-phong-dieu-phoi-mot-du-an-hoc-may.md) để tập ra quyết định khi các vấn đề về chỉ số, dữ liệu và thiết kế hệ thống cùng xuất hiện trong một dự án.
