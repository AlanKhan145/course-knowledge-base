---
id: "gan--01"
title: "GAN là gì và các ứng dụng tiêu biểu"
description: "Giải thích được GAN hoạt động ra sao, phân biệt các ứng dụng tiêu biểu và nhận diện giới hạn của mô hình sinh đối kháng."
order: 1
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "tao-anh", "hoc-sau"]
objectives:
  - "Giải thích được vai trò của Generator và Discriminator trong GAN."
  - "Mô tả được vòng phản hồi đối kháng và mục tiêu học của GAN."
  - "Phân loại được các ứng dụng GAN tiêu biểu theo dạng bài toán."
  - "So sánh được GAN cơ bản, WGAN và một số kiến trúc ứng dụng."
prerequisites:
  - "Khuyến nghị biết kiến thức cơ bản về mạng nơ-ron, CNN và Python"
assessment: true
---

# GAN là gì và các ứng dụng tiêu biểu
> [!SUMMARY] Tóm tắt nhanh
> GAN gồm hai mạng cùng học qua cạnh tranh: một mạng tạo dữ liệu, mạng kia đánh giá thật hay giả. Cách học này hỗ trợ nhiều tác vụ như tạo ảnh, dịch ảnh, phục hồi và tăng độ phân giải, nhưng cũng có giới hạn về ổn định và độ tin cậy.

## 1. Tổng quan
Mạng đối sinh GAN là một hướng của trí tuệ nhân tạo sinh, nơi mô hình học từ dữ liệu để tạo ra mẫu mới có đặc điểm giống dữ liệu đã quan sát. Ý tưởng cốt lõi là đặt hai mạng nơ-ron vào một vòng cạnh tranh có phản hồi qua lại. GAN được Ian Goodfellow cùng các nhà nghiên cứu tại Đại học Montréal giới thiệu năm 2014; công trình này đánh dấu một bước tiến lớn trong học sâu và mạng nơ-ron nhân tạo. Bài này giới thiệu khái niệm và các ứng dụng để bạn có bản đồ trước khi đi sâu vào kiến trúc, huấn luyện, DCGAN, WGAN, StyleGAN và VQGAN+CLIP ở các phần sau của khóa.

## 2. Mục tiêu học tập
- [ ] Giải thích được vai trò của Generator và Discriminator trong GAN.
- [ ] Mô tả được vòng phản hồi đối kháng và mục tiêu học của GAN.
- [ ] Phân loại được các ứng dụng GAN tiêu biểu theo dạng bài toán.
- [ ] So sánh được GAN cơ bản, WGAN và một số kiến trúc ứng dụng.

## 3. Kiến thức cần chuẩn bị
Đây là bài đầu của khóa. Nên biết kiến thức cơ bản về mạng nơ-ron, CNN và Python, nhưng bài vẫn giải thích đủ để học độc lập. Hai ý cần nhớ: mạng nơ-ron điều chỉnh tham số để giảm sai số; dữ liệu huấn luyện là các ví dụ giúp mô hình học quy luật, chứ không phải danh sách đáp án cho mọi tình huống mới.

## 4. Thử đoán trước
1. Nếu một mạng chỉ tạo ảnh mà không có mạng đánh giá, nó lấy tín hiệu nào để biết ảnh đã giống dữ liệu thật hơn?
2. Khi cần biến bản đồ thành ảnh vệ tinh, vì sao một mô hình tạo ảnh ngẫu nhiên có thể chưa đủ?
3. Ảnh do máy tạo trông hợp lý có nhất thiết mô tả đúng sự thật không?

## 5. Kiến thức cốt lõi

### 5.1. GAN là một mô hình sinh
**Generative Adversarial Network** (mạng đối sinh, viết tắt GAN) là mô hình học sâu thuộc nhóm mô hình sinh. Mục tiêu của mô hình sinh là học đặc điểm của dữ liệu để tạo ra mẫu mới: chẳng hạn ảnh, video, âm thanh, lời nói hoặc văn bản. Mẫu mới không cần là bản sao của một ví dụ huấn luyện; nó cần có cấu trúc phù hợp với những gì mô hình đã học.

GAN có hai mạng nơ-ron: **Generator** (bộ sinh) tạo dữ liệu giả, còn **Discriminator** (bộ phân biệt) nhận dữ liệu và ước lượng liệu mẫu đó là thật từ tập huấn luyện hay được tạo ra. Hai mạng được đặt vào thế đối kháng: Generator tìm cách làm mẫu thuyết phục hơn, Discriminator tìm cách phân biệt tốt hơn.

### 5.2. Vòng học đối kháng
Generator thường nhận một vector ngẫu nhiên gọi là **noise** (nhiễu) làm đầu vào rồi biến đổi nó thành mẫu. Discriminator được cung cấp cả mẫu thật lẫn mẫu giả và học phân biệt hai nhóm. Phản hồi từ Discriminator tạo tín hiệu để cập nhật Generator. Quá trình lặp lại khiến Generator cố gắng tạo dữ liệu giống phân bố dữ liệu thật hơn, trong khi Discriminator nâng khả năng phát hiện mẫu giả.

```mermaid
flowchart LR
A["Nhiễu ngẫu nhiên"] --> B["Generator tạo mẫu giả"]
B --> C["Discriminator đánh giá"]
D["Mẫu thật"] --> C
C --> E["Phản hồi huấn luyện"]
E --> B
```

Hàm mất mát của GAN cơ bản thường được mô tả như một **zero-sum game** (trò chơi tổng bằng không): cải thiện mục tiêu của bên này tương ứng với gây khó cho bên kia. Đây là cách mô tả mục tiêu học, không có nghĩa rằng mọi lần cập nhật đều hoàn toàn đối xứng hoặc huấn luyện luôn ổn định. Trong thực tế, hai mạng được cập nhật luân phiên theo quy trình cụ thể.

### 5.3. Từ GAN gốc đến các biến thể
GAN gốc có ý tưởng đơn giản, dễ hình dung, nhưng có thể khó hội tụ: hai mạng có thể mất cân bằng hoặc Generator chỉ tạo được ít kiểu mẫu. Các biến thể điều chỉnh kiến trúc, hàm mục tiêu hoặc cách huấn luyện để xử lý những nhu cầu khác nhau.

| Họ mô hình | Trọng tâm | Ví dụ tác vụ |
|---|---|---|
| GAN cơ bản | Học sinh mẫu qua đối kháng | Tạo dữ liệu mới |
| DCGAN | Dùng mạng tích chập cho dữ liệu ảnh | Sinh ảnh |
| WGAN | Dùng cách đo khác dựa trên khoảng cách Wasserstein để cải thiện tín hiệu huấn luyện | Học ổn định hơn trong một số thiết lập |
| Pix2Pix | Dịch ảnh có dữ liệu đầu vào và đích ghép cặp | Cạnh thành ảnh, ảnh vệ tinh thành bản đồ |
| CycleGAN | Dịch giữa hai miền ảnh không cần ghép cặp từng ảnh | Táo thành cam, ngựa thành ngựa vằn |
| SRGAN | Siêu phân giải ảnh | Ảnh độ phân giải thấp thành ảnh lớn hơn |
| StyleGAN | Điều khiển đặc trưng phong cách trong tạo ảnh | Khuôn mặt tổng hợp |
| VQGAN và CLIP | Kết hợp biểu diễn ảnh rời rạc với tín hiệu văn bản-hình ảnh | Tạo ảnh gợi theo mô tả |

Ngoài ra còn có StackGAN, ProGAN, SGAN, InfoGAN, SAGAN, AC-GAN và GauGAN. Tên gọi này chỉ là một phần của họ mô hình; mỗi kiến trúc có thiết kế và mục đích riêng. Không nên hiểu mọi mô hình được nhắc trong bài đều là cùng một cấu hình mạng.

### 5.4. Các nhóm ứng dụng
Ứng dụng có thể chia theo việc cần tạo hoặc biến đổi gì:

- **Tạo mẫu mới:** khuôn mặt của người không tồn tại, nhân vật anime hoặc nhân vật kiểu Pokémon, đối tượng 3D, nội dung game, phim và hoạt hình.
- **Dịch ảnh:** chuyển ảnh vệ tinh thành bản đồ, đường nét thành ảnh giày hoặc tòa nhà (Pix2Pix); chuyển ảnh táo thành cam hoặc ngựa thành ngựa vằn (CycleGAN).
- **Thay đổi phong cách:** áp dụng phong cách hội họa như Van Gogh hoặc Picasso lên ảnh khác (style transfer).
- **Nâng cấp và phục hồi:** tăng độ phân giải, làm rõ chi tiết, khử nhiễu, phục hồi ảnh cũ hoặc cải thiện khuôn mặt (SRGAN, GFP-GAN).
- **Hoàn thiện nội dung:** dự đoán vùng bị che hoặc bị khuyết trong ảnh, gọi là **inpainting** (điền vùng thiếu); Boundless là ví dụ liên quan đến mở rộng nội dung ảnh.
- **Biến đổi con người:** tạo tư thế mới, mô phỏng trẻ hóa hoặc lão hóa và những thay đổi khuôn mặt khác; hoán đổi khuôn mặt như SIM-Swap cũng thuộc nhóm cần được cân nhắc kỹ về trách nhiệm.
- **Tạo dữ liệu bổ sung:** tổng hợp ảnh thuộc một lớp cụ thể để mở rộng dữ liệu, ví dụ ảnh do BigGAN sinh.

Các lĩnh vực được khảo sát còn gồm khoa học, nghệ thuật, tài chính, tiếp thị, y tế và phân loại ý định trong xử lý ngôn ngữ tự nhiên. GAN là một lựa chọn trong kho công cụ mô hình sinh, chứ không phải mặc định tốt nhất cho mọi lĩnh vực. Deep Dream cũng là một kỹ thuật tạo hình ảnh đáng chú ý, nhưng không nên gọi nó là một kiến trúc GAN.

## 6. Giải thích chi tiết

### 6.1. Vì sao đối kháng có ích?
Với cách học chỉ yêu cầu khớp một nhãn đơn giản, tín hiệu có thể không nói đủ về chất lượng tổng thể của ảnh. Discriminator học từ khác biệt giữa mẫu thật và mẫu giả, nên cung cấp phản hồi giúp Generator điều chỉnh. Có thể hình dung như người làm đồ gốm và người kiểm tra: người làm sửa sản phẩm sau khi biết điểm nào khiến nó trông không giống đồ thật. So sánh này chỉ để hình dung; trong mô hình, phản hồi được truyền qua phép tính và cập nhật tham số.

GAN tạo ra bước tiến lớn vì có khả năng tạo kết quả chất lượng cao trên nhiều tập dữ liệu mà mô hình được huấn luyện, trong bối cảnh các công nghệ trước đó chưa đạt kết quả thỏa đáng ở một số tác vụ. Nghiên cứu sau đó tạo ra các biến thể ngày càng phức tạp để nhắm tới kết quả thực tế hơn. Tuy nhiên, câu “trông thật” không đồng nghĩa “đúng sự kiện”: ảnh có thể thuyết phục nhưng vẫn chứa chi tiết sai.

> [!TIP] Chọn đúng bài toán
> Hãy hỏi đầu vào là gì và đầu ra mong muốn là gì. Cặp ảnh đầu vào-đích phù hợp với dịch ảnh có giám sát; hai tập ảnh không ghép cặp gợi ý bài toán dịch miền; yêu cầu làm rõ ảnh nhỏ gợi ý siêu phân giải.

### 6.2. Môi trường thực hành và giới hạn
Google Colab là một môi trường có thể dùng để chạy notebook mà không cần cài thư viện trên máy cá nhân, đồng thời có thể cung cấp GPU để tăng tốc huấn luyện. Khả năng truy cập tài nguyên và thời gian chạy phụ thuộc cấu hình, tình trạng dịch vụ và phiên sử dụng; không nên giả định GPU luôn sẵn có hoặc miễn phí trong mọi điều kiện. Với bài nhập môn, Colab thuận tiện để thử nghiệm; cần lưu notebook và dữ liệu quan trọng ở nơi phù hợp.

GAN có thể gặp khó khăn hội tụ, tạo ra mẫu thiếu đa dạng hoặc nhạy với thiết lập huấn luyện. Mô hình cũng có thể phản ánh thiên lệch và giới hạn của dữ liệu đã học. Tạo dữ liệu bổ sung không tự động làm tập dữ liệu tốt hơn nếu ảnh tổng hợp sai nhãn hoặc lặp lại cùng một kiểu.

> [!WARNING] Kiểm tra tính xác thực
> Ảnh tổng hợp có thể bị hiểu nhầm là ảnh thật. Với khuôn mặt, deepfake, y tế hoặc nội dung liên quan người thật, cần kiểm tra quyền sử dụng, sự đồng thuận, nhãn dữ liệu và cách công bố nội dung.

### 6.3. Phân biệt tên gọi gần nhau
“GAN” là họ phương pháp đối kháng; “DCGAN” nhấn mạnh mạng tích chập; “WGAN” thay đổi cách xây dựng mục tiêu để cải thiện tín hiệu tối ưu trong một số điều kiện. “Style transfer” là tên một loại tác vụ, không phải một kiến trúc duy nhất. Tương tự, siêu phân giải là mục tiêu xử lý ảnh, còn SRGAN là một cách tiếp cận cụ thể dùng GAN. Phần sau của khóa sẽ lần lượt học sâu hơn về từng nhánh.

## 7. Ví dụ minh họa
Giả sử một nhóm muốn tạo ảnh mặt tiền tòa nhà từ bản vẽ đường nét. Họ có tập ảnh, trong đó mỗi bản vẽ được ghép với ảnh mặt tiền tương ứng.

1. Xác định đầu vào là bản vẽ và đầu ra là ảnh mặt tiền. Đây là dịch ảnh có cặp, không phải tạo ảnh hoàn toàn không điều kiện.
2. Chọn hướng Pix2Pix vì bài toán có dữ liệu đầu vào-đích ghép cặp. Mỗi ví dụ dạy mô hình quan hệ giữa đường nét và ảnh đích.
3. Trong huấn luyện đối kháng, Generator tạo ảnh từ bản vẽ; Discriminator đánh giá ảnh tạo ra bên cạnh ví dụ thật. Generator điều chỉnh để ảnh vừa phù hợp đầu vào vừa thuyết phục hơn.
4. Đánh giá nhiều kết quả, gồm cửa sổ, mái và cấu trúc; không chỉ nhìn một ảnh đẹp. Nếu mô hình bịa thêm chi tiết không có trong bản vẽ, kết quả vẫn có thể sai mục tiêu dù nhìn tự nhiên.

## 8. Thực hành
**Đề bài:** Một dự án có ba yêu cầu: (a) chuyển ảnh ngựa thành ngựa vằn khi không có cặp ảnh tương ứng; (b) tăng độ phân giải ảnh chân dung nhỏ; (c) tạo thêm ảnh hoa thuộc một lớp cụ thể để bổ sung dữ liệu. Với mỗi yêu cầu, hãy chọn hướng ứng dụng phù hợp, nêu đầu vào/đầu ra và một giới hạn cần kiểm tra.

- [ ] Ghép từng yêu cầu với CycleGAN, SRGAN hoặc sinh dữ liệu kiểu BigGAN.
- [ ] Mô tả đầu vào và đầu ra bằng một câu cho từng yêu cầu.
- [ ] Nêu một cách kết quả có thể gây hiểu nhầm hoặc không hữu ích.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

(a) CycleGAN: đầu vào là ảnh ngựa, đầu ra là ảnh được biến đổi sang miền ngựa vằn; kiểm tra xem cấu trúc con vật có bị thay đổi sai hay không. (b) SRGAN: đầu vào là ảnh chân dung độ phân giải thấp, đầu ra là ảnh độ phân giải cao hơn; chi tiết được làm rõ có thể là chi tiết mô hình suy đoán chứ không chắc có trong ảnh gốc. (c) BigGAN hoặc một mô hình sinh có điều kiện theo lớp: đầu vào là yêu cầu lớp hoa, đầu ra là ảnh hoa tổng hợp; kiểm tra độ đa dạng và nhãn lớp, tránh xem ảnh tổng hợp như ảnh chụp thật.

</details>

## 9. Những lỗi thường gặp
- **Nhầm Generator với Discriminator** — Generator tạo mẫu; Discriminator đánh giá mẫu thật hay giả.
- **Nhầm mẫu giả với dữ liệu vô nghĩa** — mẫu giả là đầu ra do mô hình tạo, có thể giống dữ liệu thật nhưng không bảo đảm đúng sự thật.
- **Nhầm style transfer với một kiến trúc GAN** — style transfer là tác vụ thay đổi phong cách; có nhiều phương pháp để làm việc đó.
- **Nhầm tăng độ phân giải với khôi phục chắc chắn** — mô hình có thể tạo chi tiết hợp lý, nhưng không nhất thiết khôi phục chính xác thông tin đã mất.

## 10. Giải thích bằng lời của bạn
1. Hãy mô tả GAN cho một người mới học bằng cách nêu vai trò của hai mạng.
2. Hãy giải thích vì sao Generator cần phản hồi từ Discriminator.
3. Hãy lấy một tác vụ ảnh và giải thích vì sao nó thuộc nhóm tạo, dịch, phục hồi hay tăng độ phân giải.
4. Hãy nêu một giới hạn khiến ảnh GAN trông thật nhưng vẫn không nên tin ngay.

## 11. Câu hỏi ôn tập

### Câu 1
GAN gồm hai mạng nào giữ vai trò trung tâm?

A. Bộ sinh tạo dữ liệu và bộ phân biệt đánh giá thật hay giả  
B. Bộ mã hóa nén ảnh và bộ giải mã chỉ khôi phục ảnh  
C. Hai bộ phân loại cùng dự đoán nhãn của một ảnh  
D. Một mạng tích chập và một cơ sở dữ liệu mẫu  

**Đáp án:** A. **Giải thích:** Generator tạo mẫu, còn Discriminator phân biệt mẫu thật và giả; các lựa chọn khác không mô tả cấu trúc cốt lõi của GAN.

### Câu 2
Trong GAN cơ bản, Generator thường nhận gì để bắt đầu tạo mẫu?

A. Nhãn đúng do Discriminator xuất ra  
B. Một đầu vào ngẫu nhiên gọi là noise  
C. Một ảnh đích ghép cặp trong mọi trường hợp  
D. Trọng số cố định của tập huấn luyện  

**Đáp án:** B. **Giải thích:** GAN cơ bản thường biến đổi nhiễu ngẫu nhiên thành mẫu; một số biến thể có thể nhận thêm điều kiện, nhưng không phải lúc nào cũng cần ảnh đích ghép cặp.

### Câu 3
Phát biểu nào mô tả đúng Pix2Pix?

A. Tạo khuôn mặt không cần dữ liệu ảnh huấn luyện  
B. Dịch ảnh với dữ liệu đầu vào và đích được ghép cặp  
C. Tăng độ phân giải bằng nội suy đơn giản  
D. Phân loại ảnh thành hơn một nghìn lớp  

**Đáp án:** B. **Giải thích:** Pix2Pix là hướng dịch ảnh có cặp; lựa chọn A sai vì mô hình vẫn học từ dữ liệu, C mô tả không đúng phương pháp và D gần với tác vụ phân lớp hơn.

### Câu 4
Chọn tất cả nhận định phù hợp với các ứng dụng GAN (chọn nhiều).

A. Có thể dùng để điền vùng ảnh bị thiếu  
B. Chỉ có thể áp dụng cho ảnh, không dùng cho miền khác  
C. Có thể hỗ trợ tạo dữ liệu tổng hợp thuộc một lớp  
D. Có thể phục hồi hoặc làm rõ ảnh, nhưng chi tiết sinh ra cần được kiểm tra  

**Đáp án:** A, C, D. **Giải thích:** GAN được dùng cho inpainting, tăng cường dữ liệu và phục hồi ảnh; chúng cũng có thể áp dụng cho âm thanh, lời nói, văn bản hoặc miền khác.

### Câu 5
WGAN được nhắc đến như một biến thể dùng khoảng cách Wasserstein để giúp quá trình học ổn định hơn trong một số thiết lập. Đúng hay sai?

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** WGAN thay đổi cách xây dựng mục tiêu dựa trên khoảng cách Wasserstein nhằm cải thiện tín hiệu huấn luyện; điều đó không bảo đảm mọi lần huấn luyện đều ổn định.

### Câu 6
Cặp ví dụ nào phù hợp với CycleGAN?

A. Ảnh vệ tinh sang bản đồ với từng cặp ảnh tương ứng  
B. Ảnh táo sang cam khi không có cặp ảnh ghép từng chiếc  
C. Ảnh nhỏ thành ảnh lớn bằng cách tăng kích thước điểm ảnh  
D. Văn bản mô tả thành câu trả lời phân loại ý định  

**Đáp án:** B. **Giải thích:** CycleGAN thường được dùng cho dịch giữa hai miền ảnh không cần cặp tương ứng; các lựa chọn còn lại mô tả tác vụ khác.

### Câu 7
Vì sao ảnh GAN trông chân thực vẫn cần được kiểm tra trước khi dùng làm bằng chứng về một sự kiện?

**Đáp án:** Vì mô hình học cách tạo mẫu giống dữ liệu đã học chứ không xác minh sự kiện ngoài đời. Ảnh có thể chứa chi tiết được sinh ra hoặc sai lệch dù nhìn hợp lý.

## 12. Tóm tắt kiến thức
- GAN là mô hình sinh đối kháng gồm Generator tạo mẫu và Discriminator đánh giá mẫu.
- Vòng phản hồi giúp hai mạng cùng cải thiện; huấn luyện có thể khó hội tụ và không luôn ổn định.
- GAN và các biến thể phục vụ tạo ảnh, dịch ảnh, style transfer, siêu phân giải, phục hồi, inpainting và bổ sung dữ liệu.
- Pix2Pix thường gắn với dữ liệu ghép cặp; CycleGAN thường dùng dịch miền không ghép cặp; WGAN điều chỉnh mục tiêu huấn luyện.
- Mẫu tổng hợp cần được kiểm tra về tính đa dạng, độ chính xác, quyền sử dụng và nguy cơ gây nhầm lẫn.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa *Mạng đối sinh GAN: từ DCGAN đến StyleGAN và VQGAN+CLIP*.
- *Generative Adversarial Networks*.
- *Deep Convolutional Generative Adversarial Networks*.
- *Wasserstein GAN*.
- *Image-to-Image Translation with Conditional Adversarial Networks*.
- *Unpaired Image-to-Image Translation using Cycle-Consistent Adversarial Networks*.
- *Generative Adversarial Networks for Image Super-Resolution*.

## 14. Bài học tiếp theo
Tiếp tục với [Nguồn gốc, khả năng và các kiến trúc GAN phổ biến](./02-nguon-goc-kha-nang-va-cac-kien-truc-gan-pho-bien.md) để hiểu GAN phát triển ra sao và phân biệt các họ kiến trúc trước khi học quy trình huấn luyện.
