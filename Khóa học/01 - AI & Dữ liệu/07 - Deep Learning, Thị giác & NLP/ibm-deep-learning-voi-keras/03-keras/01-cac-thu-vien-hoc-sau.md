---
id: "ibm-keras--08"
title: "Các thư viện học sâu"
description: "Sau bài này, bạn có thể phân biệt TensorFlow, PyTorch và Keras, đồng thời chọn công cụ phù hợp với mục tiêu xây dựng mô hình."
order: 1
duration: 25
difficulty: beginner
language: vi
tags: ["deep-learning", "keras", "tensorflow", "pytorch"]
objectives:
  - "Giải thích vai trò của thư viện học sâu trong quy trình xây dựng mô hình."
  - "So sánh ưu điểm và giới hạn của TensorFlow, PyTorch và Keras."
  - "Vận dụng tiêu chí về tốc độ phát triển và mức độ kiểm soát để chọn thư viện."
prerequisites:
  - "Ôn tập: Nền tảng học sâu"
assessment: true
---

# Các thư viện học sâu

> [!SUMMARY] Tóm tắt nhanh
> Thư viện học sâu cung cấp công cụ để biểu diễn, huấn luyện và sử dụng mạng nơ-ron mà không phải tự viết mọi phép toán cấp thấp. Bài này giúp bạn nhận biết vai trò khác nhau của TensorFlow, PyTorch và Keras trước khi xây mô hình Keras.

## 1. Tổng quan

Khi hiểu mạng nơ-ron, ta vẫn cần một cách thực tế để mô tả các lớp, tính toán gradient và cập nhật trọng số. Các thư viện học sâu gói những thao tác đó thành API có thể tái sử dụng. Nhiều thư viện đã xuất hiện qua thời gian; một số không còn được phát triển, chẳng hạn Theano, thư viện gắn với Montreal Institute for Learning Algorithms. TensorFlow, PyTorch và Keras là ba cái tên thường gặp trong nội dung khóa học này. Đây là bước chuyển từ nền tảng toán học sang thực hành xây mô hình hồi quy và phân loại bằng Keras.

## 2. Mục tiêu học tập

- [ ] Giải thích vai trò của thư viện học sâu trong quy trình xây dựng mô hình.
- [ ] So sánh ưu điểm và giới hạn của TensorFlow, PyTorch và Keras.
- [ ] Vận dụng tiêu chí về tốc độ phát triển và mức độ kiểm soát để chọn thư viện.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ các ý chính trong [Ôn tập: Nền tảng học sâu](../02-nen-tang/04-on-tap-nen-tang-hoc-sau.md): mô hình nhận dữ liệu đầu vào, tạo dự đoán, đo sai số rồi điều chỉnh tham số để giảm sai số. Một **gradient** (độ dốc) cho biết hướng thay đổi của hàm mất mát theo tham số; **huấn luyện** là quá trình lặp lại việc điều chỉnh tham số dựa trên dữ liệu.

Bạn không cần thuộc cú pháp của thư viện nào. Mục tiêu ở đây là hiểu lớp công cụ nào đang làm việc gì, để những dòng mã ở các bài tiếp theo có ý nghĩa.

## 4. Thử đoán trước

1. Vì sao một người mới có thể chọn API cấp cao thay vì thao tác trực tiếp với mọi chi tiết tính toán?
2. Khi nào khả năng tùy chỉnh phép tính quan trọng hơn sự ngắn gọn của mã?
3. Keras và TensorFlow có nhất thiết phải là hai lựa chọn loại trừ nhau không?

## 5. Kiến thức cốt lõi

### 5.1. Thư viện học sâu giải quyết phần việc nào?

**Thư viện học sâu** (deep learning library) cung cấp các khối xây dựng như tensor, lớp mạng, hàm mất mát, bộ tối ưu và công cụ tính gradient. Nhờ đó, người học tập trung vào cấu trúc mô hình và dữ liệu thay vì tự cài đặt phép nhân ma trận hay quy tắc lan truyền ngược cho từng lớp.

Thư viện không tự quyết định bài toán có tốt hay không. Người dùng vẫn phải chọn dữ liệu phù hợp, xác định đầu vào và đầu ra, thiết kế mô hình, đánh giá kết quả và kiểm tra lỗi. Một thư viện làm cho quy trình dễ biểu đạt hơn; nó không thay thế hiểu biết về học máy.

### 5.2. TensorFlow

**TensorFlow** là thư viện do Google phát triển và phát hành năm 2015. Nó được dùng rộng rãi trong nghiên cứu và sản phẩm thực tế. Hệ sinh thái lớn đem lại nhiều tài liệu, hướng dẫn và cộng đồng hỗ trợ. Đây là lợi thế khi cần đưa mô hình vào quy trình sản phẩm hoặc phối hợp với các công cụ trong hệ sinh thái.

Đổi lại, API và các khái niệm của TensorFlow có thể tạo cảm giác phức tạp với người mới. Khi chỉ muốn tạo một mô hình cơ bản, số chi tiết phải tìm hiểu có thể khiến bước khởi đầu nặng nề. Keras cung cấp cách diễn đạt cấp cao hơn, thường dùng cùng TensorFlow làm nền bên dưới.

### 5.3. PyTorch

**PyTorch** dựa trên Torch, vốn được viết bằng Lua, rồi được tái viết bằng Python. PyTorch ra mắt năm 2016 và được Meta, trước đây là Facebook, hỗ trợ và phát triển. Cách làm việc linh hoạt giúp biểu diễn phép tính tùy chỉnh thuận tiện; điều này có ích khi nghiên cứu một kiến trúc hoặc quy trình không khớp với mẫu có sẵn.

Sự linh hoạt cũng có nghĩa người dùng phải hiểu và quản lý nhiều chi tiết hơn. Vì vậy, PyTorch vẫn có độ khó đáng kể với người mới, dù cách viết Python có thể quen thuộc. Phù hợp với nghiên cứu không đồng nghĩa mọi dự án nghiên cứu đều phải dùng PyTorch.

### 5.4. Keras

**Keras** là **API cấp cao** (high-level API), tức giao diện cho phép mô tả mô hình bằng các khái niệm gần với cách ta nghĩ về mạng: lớp, đầu vào, đầu ra và quá trình huấn luyện. Cú pháp của Keras tương đối đơn giản, giúp người mới dựng mô hình nhanh. Keras có thể xây mô hình học sâu phức tạp chỉ với vài dòng lệnh, vì nhiều thao tác phổ biến đã được đóng gói sẵn.

Keras chạy trên một **backend** (nền tảng tính toán phía dưới), chẳng hạn TensorFlow. Backend thực hiện nhiều phép tính thực tế mà Keras yêu cầu. Khi import Keras, môi trường và backend đang sử dụng có thể được hiển thị. Do cách cài đặt và phiên bản có thể khác nhau, không nên xem một dòng thông báo cụ thể là giống nhau trên mọi máy.

### 5.5. So sánh theo nhu cầu

| Công cụ | Điểm mạnh nổi bật | Giới hạn thường gặp | Khi cân nhắc |
|---|---|---|---|
| TensorFlow | Hệ sinh thái và cộng đồng lớn; có tài liệu, phù hợp sản phẩm thực tế | Cú pháp và khái niệm có thể khó tiếp cận ban đầu | Khi cần hệ sinh thái rộng hoặc triển khai thực tế |
| PyTorch | Linh hoạt, biểu diễn phép tính tùy chỉnh thuận tiện | Người mới vẫn cần học nhiều chi tiết | Khi cần kiểm soát luồng tính toán hoặc thử nghiệm kiến trúc |
| Keras | API cấp cao, cú pháp ngắn, dựng mô hình nhanh | Che bớt một số chi tiết cấp thấp | Khi muốn tập trung vào cấu trúc mô hình và học quy trình |

Mức độ phổ biến không phải thước đo duy nhất. Ghi chú khóa học nêu thứ tự TensorFlow > PyTorch > Keras như một cách xếp thứ tự phổ biến trong bối cảnh tài liệu đó; thứ tự này không phải định luật, và có thể thay đổi theo cộng đồng, thời điểm, lĩnh vực hoặc cách đo. Nên chọn công cụ theo công việc và môi trường cụ thể.

```mermaid
flowchart TD
    A["Mục tiêu dự án"] --> B["Cần dựng nhanh, học cấu trúc"]
    A --> C["Cần kiểm soát phép tính"]
    A --> D["Cần hệ sinh thái sản phẩm"]
    B --> E["Cân nhắc Keras"]
    C --> F["Cân nhắc PyTorch hoặc TensorFlow"]
    D --> G["Cân nhắc TensorFlow"]
```

## 6. Giải thích chi tiết

### Lớp giao diện và lớp tính toán

Có thể hình dung Keras như một bảng điều khiển gọn: bạn chỉ định các lớp và cách huấn luyện, còn backend thực hiện phép tính tensor, đạo hàm và các thao tác liên quan. Khi học API cấp cao, hãy nhớ rằng phía dưới vẫn có phép toán và cơ chế tối ưu thật sự. Nếu cần điều tra lỗi hoặc tùy chỉnh sâu, hiểu backend sẽ giúp bạn lần theo nguyên nhân.

TensorFlow và PyTorch thường được gọi là framework (khung làm việc) vì chúng cung cấp nhiều thành phần để xây dựng quy trình học sâu. Keras có thể được xem là API tập trung vào việc mô tả mô hình dễ đọc hơn. Ranh giới này không tuyệt đối: các thư viện liên tục thay đổi và có thể chồng lấn tính năng.

> [!TIP] Chọn theo công việc
> Hãy viết rõ việc bạn cần làm trước: dựng mô hình chuẩn để học, thử một phép tính tùy chỉnh, hay tích hợp mô hình vào sản phẩm. Sau đó so sánh công cụ dựa trên việc đó thay vì chỉ nhìn tên thư viện.

> [!WARNING] Đừng đồng nhất
> Mã ngắn không bảo đảm mô hình đúng hoặc phù hợp dữ liệu. Keras giúp mô tả nhanh, nhưng bạn vẫn phải hiểu đầu vào, đầu ra, hàm mất mát và cách đánh giá.

> [!NOTE] Backend có thể khác
> Cách cài đặt và backend phụ thuộc môi trường cũng như phiên bản thư viện. Khi đọc thông báo import, hãy xem đó là thông tin của môi trường hiện tại, không phải quy tắc cố định cho mọi máy.

### Mức kiểm soát và tốc độ phát triển

API cấp cao giảm lượng mã cần viết cho đường đi phổ biến. Đây là lợi thế khi cấu trúc bài toán quen thuộc, chẳng hạn hồi quy với đầu vào dạng bảng. Nhưng nếu cần phép tính mới, việc phải thích ứng với các lớp trừu tượng có thể đòi hỏi tìm hiểu sâu hơn.

API linh hoạt có thể làm rõ từng bước tính toán, nhưng người viết cần chịu trách nhiệm nhiều hơn về chi tiết. Không có lựa chọn luôn tốt nhất: tốc độ thử ý tưởng, khả năng giải thích mã, kỹ năng nhóm, môi trường chạy và yêu cầu triển khai đều có thể ảnh hưởng quyết định.

## 7. Ví dụ minh họa

Giả sử nhóm An cần dự đoán giá thuê từ diện tích và số phòng. Nhóm muốn hiểu quy trình trước, chưa có phép tính đặc biệt và dự định bắt đầu bằng mô hình hồi quy đơn giản.

1. **Xác định điều cần ưu tiên.** Mục tiêu đầu tiên là biểu diễn nhanh đầu vào, lớp đầu ra và huấn luyện. Nhóm chưa cần kiểm soát từng phép toán nội bộ.
2. **Cân nhắc API.** Keras phù hợp để mô tả mô hình ngắn gọn. Đây không phải kết luận rằng Keras luôn tốt hơn; chỉ là lựa chọn khớp với nhu cầu ban đầu.
3. **Nhận biết phần bên dưới.** Nếu môi trường dùng TensorFlow làm backend, Keras giao diện hóa mô hình còn TensorFlow thực hiện tính toán liên quan. Nhóm cần biết điều đó khi cài đặt hoặc điều tra thông báo môi trường.
4. **Xem xét lại khi yêu cầu đổi.** Nếu nhóm cần thử một phép tính tùy chỉnh, PyTorch hoặc TensorFlow có thể đem lại mức kiểm soát phù hợp hơn. Nếu dự án hướng tới sản phẩm, nhóm cũng cần cân nhắc hệ sinh thái, khả năng tích hợp và quy trình triển khai.

Kết luận: chọn Keras để bắt đầu trong tình huống này, nhưng giữ tiêu chí lựa chọn gắn với yêu cầu cụ thể thay vì xem đó là quy tắc chung.

## 8. Thực hành

**Đề bài:** Một nhóm muốn kiểm tra nhanh ý tưởng mạng nơ-ron mới và thay đổi phép tính trong quá trình thử nghiệm. Hãy viết 3–5 câu: chọn công cụ nào để cân nhắc trước, nêu một lợi thế, một hạn chế, rồi giải thích Keras có còn hữu ích trong giai đoạn học ban đầu hay không.

- [ ] Nêu được vai trò của nhu cầu tùy chỉnh.
- [ ] Nêu một lợi thế và một giới hạn của lựa chọn.
- [ ] Phân biệt công cụ thử nghiệm linh hoạt với API cấp cao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Có thể cân nhắc PyTorch vì tính linh hoạt giúp biểu diễn phép tính tùy chỉnh thuận tiện; TensorFlow cũng là lựa chọn nếu nhóm cần hệ sinh thái của nó. Hạn chế là người mới vẫn phải học nhiều chi tiết. Keras vẫn hữu ích để học cách mô tả mô hình cơ bản nhanh chóng, dù có thể không đáp ứng mọi yêu cầu tùy chỉnh.

</details>

## 9. Những lỗi thường gặp

- **Nhầm Keras với backend** — Keras là API cấp cao; TensorFlow có thể đảm nhiệm phần tính toán phía dưới.
- **Nhầm linh hoạt với dễ cho người mới** — tùy chỉnh sâu hữu ích nhưng thường yêu cầu hiểu thêm chi tiết.
- **Nhầm phổ biến với phù hợp nhất** — thứ tự phổ biến không thay thế tiêu chí của dự án.
- **Nhầm mã ngắn với mô hình tốt** — cần kiểm tra dữ liệu, đầu ra, hàm mất mát và kết quả đánh giá.

## 10. Giải thích bằng lời của bạn

1. Thư viện học sâu giúp người phát triển tránh phải tự viết những phần việc nào?
2. Bạn sẽ giải thích quan hệ giữa Keras và backend bằng ví dụ nào?
3. Nêu một tình huống mà khả năng tùy chỉnh của PyTorch đáng cân nhắc.
4. Vì sao thứ tự phổ biến của các thư viện không đủ để quyết định công cụ?

## 11. Câu hỏi ôn tập

### Câu 1

TensorFlow được phát triển bởi tổ chức nào và phát hành năm nào?

A. Google, năm 2015  
B. Meta, năm 2016  
C. Montreal Institute for Learning Algorithms, năm 2015  
D. Google, năm 2016  

**Đáp án:** A. **Giải thích:** TensorFlow do Google phát triển và phát hành năm 2015; Meta gắn với PyTorch, còn Theano gắn với Montreal Institute for Learning Algorithms.

### Câu 2

Điểm mạnh nào thường được liên hệ với PyTorch?

A. Nó loại bỏ nhu cầu hiểu quy trình huấn luyện.  
B. Nó giúp biểu diễn phép tính tùy chỉnh một cách linh hoạt.  
C. Nó chỉ dùng được cho sản phẩm và không phù hợp nghiên cứu.  
D. Nó là backend duy nhất có thể chạy Keras.  

**Đáp án:** B. **Giải thích:** PyTorch linh hoạt khi mô tả phép tính tùy chỉnh; điều đó không xóa bỏ nhu cầu hiểu huấn luyện, và Keras không chỉ có một backend trong mọi bối cảnh.

### Câu 3

Keras có vai trò nào trong một thiết lập dùng TensorFlow?

A. Thay thế mọi bước đánh giá dữ liệu.  
B. Chỉ dùng để lưu tập dữ liệu, không mô tả mô hình.  
C. Cung cấp API cấp cao để mô tả mô hình, còn TensorFlow có thể làm backend.  
D. Là tên khác của Theano.  

**Đáp án:** C. **Giải thích:** Keras giúp mô tả mô hình ở mức cao và có thể dựa trên TensorFlow để thực hiện tính toán; nó không phải Theano hay công cụ thay thế đánh giá.

### Câu 4

Khi nhóm cần dựng nhanh một mạng cơ bản để học quy trình, lựa chọn nào hợp lý nhất để cân nhắc trước?

A. Ngừng dùng thư viện vì mọi mô hình đều phải tự viết phép toán.  
B. Chọn Theano vì chắc chắn đây là công cụ đang được phát triển tích cực.  
C. Chọn PyTorch chỉ vì linh hoạt luôn có nghĩa là đơn giản nhất.  
D. Cân nhắc Keras vì cú pháp cấp cao hỗ trợ dựng mô hình nhanh.  

**Đáp án:** D. **Giải thích:** Keras phù hợp để bắt đầu nhanh với cấu trúc phổ biến; lựa chọn cuối cùng vẫn phụ thuộc dự án và môi trường.

### Câu 5

(chọn nhiều) Lựa chọn nào mô tả đúng các thư viện và đặc điểm của chúng?

A. TensorFlow có cộng đồng và tài liệu phong phú, đồng thời có thể khó tiếp cận ban đầu.  
B. PyTorch dựa trên Torch viết bằng Lua, rồi được tái viết bằng Python.  
C. Keras luôn bắt buộc phải chạy trên một backend duy nhất bất kể môi trường.  
D. Theano là thư viện đang được phát triển tích cực như một trong ba lựa chọn phổ biến hiện nay.  

**Đáp án:** A, B. **Giải thích:** TensorFlow có hệ sinh thái lớn nhưng cú pháp có thể phức tạp; PyTorch có lịch sử nền tảng như mô tả. Backend phụ thuộc thiết lập, còn Theano được nêu là ví dụ thư viện đã ngừng phát triển.

### Câu 6

Đúng hay sai: Một API cấp cao như Keras làm cho việc mô tả mô hình ngắn gọn hơn, nhưng không tự bảo đảm mô hình phù hợp dữ liệu.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Keras đóng gói nhiều thao tác phổ biến để xây dựng nhanh; người dùng vẫn phải chọn dữ liệu, cấu trúc và cách đánh giá phù hợp.

### Câu 7

Nêu hai tiêu chí có thể giúp chọn giữa Keras, TensorFlow và PyTorch cho một dự án.

**Đáp án:** Có thể cân nhắc mức độ cần tùy chỉnh phép tính và nhu cầu dựng mô hình nhanh. Ngoài ra, hệ sinh thái triển khai, kinh nghiệm của nhóm và môi trường chạy cũng ảnh hưởng lựa chọn.

## 12. Tóm tắt kiến thức

- Thư viện học sâu cung cấp khối xây dựng để biểu diễn, huấn luyện và sử dụng mạng nơ-ron.
- TensorFlow do Google phát triển, có hệ sinh thái lớn và phù hợp nhiều sản phẩm, nhưng có thể khó tiếp cận ban đầu.
- PyTorch linh hoạt khi biểu diễn phép tính tùy chỉnh và được hỗ trợ bởi Meta; người mới vẫn cần học nhiều chi tiết.
- Keras là API cấp cao, cú pháp gọn, có thể chạy trên TensorFlow làm backend.
- Chọn thư viện dựa trên nhu cầu kiểm soát, tốc độ phát triển và bối cảnh dự án; mức phổ biến không phải tiêu chí duy nhất.

## 13. Tài liệu tham khảo

1. Introduction to Deep Learning & Neural Networks with Keras (IBM)
2. TensorFlow, PyTorch và Keras

## 14. Bài học tiếp theo

Tiếp tục với [Mô hình hồi quy với Keras](./02-mo-hinh-hoi-quy-voi-keras.md) để thực hành biến các khái niệm về thư viện thành một mô hình dự đoán cụ thể.
