---
id: "gan--11"
title: "CycleGAN: dịch ảnh không cần ghép cặp"
description: "Giải thích kiến trúc và mục tiêu CycleGAN, đồng thời chọn được khi nào nên dùng nó thay cho Pix2Pix."
order: 3
duration: 25
difficulty: intermediate
language: vi
tags: ["gan", "mo-hinh-sinh", "cycle-gan", "dich-anh"]
objectives:
  - "Giải thích vì sao CycleGAN học được phép dịch ảnh từ dữ liệu không ghép cặp."
  - "Mô tả vai trò của hai bộ sinh, hai bộ phân biệt và hai chu kỳ dịch."
  - "So sánh tổn thất đối kháng, tổn thất nhất quán chu kỳ và cách chúng phối hợp."
  - "Chọn CycleGAN hoặc Pix2Pix phù hợp với dữ liệu và nhận diện giới hạn của kết quả."
prerequisites:
  - "Pix2Pix: dịch ảnh có dữ liệu ghép cặp"
assessment: true
---

# CycleGAN: dịch ảnh không cần ghép cặp
> [!SUMMARY] Tóm tắt nhanh
> CycleGAN học chuyển ảnh giữa hai miền chỉ từ hai tập ảnh độc lập. Hai bộ sinh dịch qua lại, còn hai bộ phân biệt và ràng buộc chu kỳ giúp ảnh đầu ra vừa giống miền đích vừa giữ thông tin cần thiết từ ảnh đầu vào.

## 1. Tổng quan

Pix2Pix cần những cặp ảnh đầu vào và ảnh đích tương ứng, chẳng hạn cùng một cảnh dưới dạng bản đồ vẽ tay và bản đồ hoàn chỉnh. Trong thực tế, thu thập cặp ảnh đúng vị trí, góc nhìn và nội dung thường khó. **CycleGAN** (mạng đối sinh nhất quán chu kỳ) giải quyết tình huống này bằng cách học từ hai miền ảnh không ghép đôi. Đây là bước tiếp theo sau Pix2Pix trong phần dịch ảnh có điều kiện: trọng tâm chuyển từ học theo cặp sang tạo hai phép dịch bổ trợ lẫn nhau.

## 2. Mục tiêu học tập

- [ ] Giải thích vì sao CycleGAN học được phép dịch ảnh từ dữ liệu không ghép cặp.
- [ ] Mô tả vai trò của hai bộ sinh, hai bộ phân biệt và hai chu kỳ dịch.
- [ ] So sánh tổn thất đối kháng, tổn thất nhất quán chu kỳ và cách chúng phối hợp.
- [ ] Chọn CycleGAN hoặc Pix2Pix phù hợp với dữ liệu và nhận diện giới hạn của kết quả.

## 3. Kiến thức cần chuẩn bị

Đọc [Pix2Pix: dịch ảnh có dữ liệu ghép cặp](./02-pix2pix-dich-anh-co-du-lieu-ghep-cap.md) để nhớ ý tưởng dịch ảnh có điều kiện và vai trò của bộ sinh, bộ phân biệt. Ở đây, “miền” là tập hợp ảnh có đặc trưng chung, ví dụ ảnh ngựa và ảnh ngựa vằn; dữ liệu không ghép cặp nghĩa là không biết ảnh nào ở miền này tương ứng chính xác với ảnh nào ở miền kia.

## 4. Thử đoán trước

1. Nếu không có cặp ảnh ngựa và ngựa vằn cùng tư thế, mô hình có thể học phép dịch bằng cách nào?
2. Vì sao chỉ làm ảnh đầu ra trông giống miền đích chưa đủ?
3. Nếu đầu vào là ngựa, điều gì cần được giữ lại sau khi chuyển thành ngựa vằn rồi chuyển ngược?

## 5. Kiến thức cốt lõi

### 5.1. Hai miền và hai hướng dịch

Gọi miền ngựa là $X$ và miền ngựa vằn là $Y$. **Bộ sinh** $G: X \to Y$ chuyển ảnh ngựa thành ảnh trông như thuộc miền ngựa vằn. Bộ sinh $F: Y \to X$ dịch theo hướng ngược lại. Mô hình cần hai tập ảnh độc lập, không cần cặp có cùng nội dung.

### 5.2. Hai bộ phân biệt

**Bộ phân biệt** $D_Y$ đánh giá ảnh do $G$ tạo có giống ảnh thật trong miền $Y$ hay không. $D_X$ làm việc tương tự cho ảnh do $F$ tạo và miền $X$. Trong cấu hình phổ biến, **PatchGAN** (bộ phân biệt theo mảng ảnh) trả về các đánh giá cho nhiều vùng nhỏ thay vì một nhãn duy nhất cho toàn ảnh. Cách này thúc đẩy kết cấu cục bộ như vân sọc trông hợp lý.

### 5.3. Hai chu kỳ dịch

**Nhất quán chu kỳ** (cycle consistency) yêu cầu dịch sang miền kia rồi quay lại vẫn khôi phục gần đúng ảnh ban đầu. Có hai hướng:

- $x \to G(x) \to F(G(x))$: ảnh ngựa qua miền ngựa vằn rồi quay về miền ngựa.
- $y \to F(y) \to G(F(y))$: ảnh ngựa vằn qua miền ngựa rồi quay về miền ngựa vằn.

Một dạng tổn thất chu kỳ thường dùng là tổng khoảng cách $L_1$ giữa ảnh gốc và ảnh khôi phục:

$$L_{cyc}=\mathbb{E}_{x\sim X}[\|F(G(x))-x\|_1]+\mathbb{E}_{y\sim Y}[\|G(F(y))-y\|_1].$$

Khoảng cách pixel là một cách ràng buộc thực tế; nó không đảm bảo mọi pixel luôn giống hệt, cũng không tự xác định một bản dịch duy nhất.

### 5.4. Sơ đồ luồng học

```mermaid
flowchart LR
A["Ảnh miền X"] --> B["G: X sang Y"]
B --> C["Ảnh giả miền Y"]
C --> D["F: Y sang X"]
D --> E["Ảnh khôi phục X"]
C --> F["D_Y so với ảnh thật Y"]
G["Ảnh thật miền Y"] --> H["F: Y sang X"]
H --> I["Ảnh giả miền X"]
I --> J["G: X sang Y"]
J --> K["Ảnh khôi phục Y"]
I --> L["D_X so với ảnh thật X"]
```

### 5.5. Hai loại mục tiêu phối hợp

**Tổn thất đối kháng** (adversarial loss) khuyến khích ảnh đã dịch trông như ảnh thật của miền đích: $G$ cố đánh lừa $D_Y$, còn $F$ cố đánh lừa $D_X$. Tổn thất chu kỳ khuyến khích giữ thông tin để quay về ảnh ban đầu. Mục tiêu tổng quát thường viết:

$$L = L_{GAN}(G,D_Y,X,Y)+L_{GAN}(F,D_X,Y,X)+\lambda L_{cyc}.$$

Ở đây, $\lambda$ cân bằng mức phạt chu kỳ. Không có một giá trị cụ thể nào được quy định ở bài này; lựa chọn phụ thuộc cấu hình và dữ liệu. Một số cách cài đặt còn thêm tổn thất đồng nhất (identity loss), nhưng hai thành phần chính cần nhớ là đối kháng và chu kỳ.

### 5.6. So sánh với Pix2Pix

| Khía cạnh | Pix2Pix | CycleGAN |
|---|---|---|
| Dữ liệu huấn luyện | Cặp ảnh đầu vào và đích tương ứng | Hai tập ảnh độc lập ở hai miền |
| Tín hiệu đối chiếu | Ảnh đích của từng đầu vào | Tính chân thực miền đích và khả năng quay lại |
| Khi phù hợp | Có cặp ảnh chất lượng, căn chỉnh tốt | Khó hoặc không thể thu thập cặp ảnh |
| Đổi lại | Cần công sức tạo dữ liệu cặp | Huấn luyện phức tạp hơn, phép dịch có thể mơ hồ |

## 6. Giải thích chi tiết

Tổn thất đối kháng đơn lẻ chỉ yêu cầu ảnh đầu ra có vẻ thuộc miền đích. Về nguyên tắc, $G$ có thể biến mọi ảnh ngựa thành cùng một ảnh ngựa vằn hợp lệ mà không giữ hình dáng con ngựa. Tổn thất chu kỳ gây khó cho kiểu gian lận đó: nếu đầu ra không mang đủ thông tin, $F$ khó khôi phục lại ảnh ngựa ban đầu.

Tuy vậy, chu kỳ không phải phép bảo toàn ngữ nghĩa hoàn hảo. Mô hình có thể giữ lại thông tin theo cách khó nhìn thấy hoặc thay đổi vùng không mong muốn. Nó cũng không được giám sát bởi cặp đích chuẩn, nên nhiều phép dịch khác nhau có thể thỏa mãn cả tính chân thực lẫn khả năng quay lại.

> [!TIP] Chọn miền phù hợp
> Trước khi huấn luyện, kiểm tra xem hai miền có chung cấu trúc tổng thể hay không. Thay đổi kết cấu hoặc màu sắc thường hợp lý hơn việc biến một vật thể thành vật thể có hình học hoàn toàn khác.

> [!WARNING] Đừng suy diễn
> Ảnh trông chân thực không chứng minh rằng phép dịch đúng về nội dung. Với ứng dụng nhạy cảm, cần kiểm tra thay đổi ngoài ý muốn và không coi ảnh sinh là bằng chứng quan sát thực tế.

CycleGAN thường tốn thời gian và tài nguyên tính toán hơn Pix2Pix do phải học hai bộ sinh, hai bộ phân biệt và hai hướng chu kỳ. Theo tài liệu khóa học, chất lượng cũng giảm khi ảnh kiểm thử khác thường so với ảnh huấn luyện. Với thay đổi hình học lớn, mô hình có thể cho kết quả kỳ lạ dù huấn luyện thêm; kéo dài huấn luyện không đảm bảo khắc phục lỗi căn bản.

> [!NOTE] Vai trò của PatchGAN
> PatchGAN tập trung vào tính hợp lý cục bộ của các vùng ảnh. Nó không tự bảo đảm toàn bộ vật thể được giữ đúng hình dạng hoặc mọi vùng nền, người trong ảnh đều không đổi.

## 7. Ví dụ minh họa

Giả sử có một thư mục ảnh ngựa chụp ở nhiều bối cảnh và một thư mục ảnh ngựa vằn khác, nhưng không có cặp ảnh cùng con vật hay cùng góc chụp. Ta muốn tạo ảnh ngựa có kết cấu sọc.

1. Đặt tập ảnh ngựa là $X$, tập ảnh ngựa vằn là $Y$. Không cần gắn nhãn ảnh ngựa A với ảnh ngựa vằn B.
2. Đưa ảnh ngựa $x$ vào $G$. $D_Y$ phản hồi liệu kết cấu và diện mạo đầu ra có giống miền ngựa vằn không.
3. Đưa ảnh đầu ra đó qua $F$. So sánh ảnh khôi phục với $x$ để tính một phần tổn thất chu kỳ.
4. Lặp quy trình ngược với ảnh ngựa vằn $y$: $F(y)$ rồi $G(F(y))$. Nhánh này giúp cả $F$ và miền $X$ được ràng buộc.
5. Khi huấn luyện, hai hướng đối kháng cải thiện vẻ ngoài thuộc miền đích; hai hướng chu kỳ hạn chế mất thông tin. Sau đó vẫn cần xem xét chất lượng và vùng bị đổi ngoài ý muốn.

Lý do cách này hữu ích là tập ảnh độc lập dễ thu thập hơn cặp ảnh căn chỉnh. Nhưng phép dịch học được là một quy tắc từ phân bố dữ liệu, không phải lời cam kết rằng từng chi tiết của ảnh đích là tương ứng thật với ảnh đầu vào.

## 8. Thực hành

**Đề:** Giả sử một nhóm có ảnh phong cảnh ban ngày và ảnh phong cảnh âm u ở hai bộ sưu tập riêng, không có ảnh cùng địa điểm chụp ở cả hai trạng thái. Hãy mô tả cách CycleGAN xử lý một ảnh ban ngày và nêu một giới hạn cần kiểm tra.

- [ ] Gọi tên hai miền và hai hướng của bộ sinh.
- [ ] Nêu bộ phân biệt nào đánh giá ảnh âm u được tạo.
- [ ] Mô tả chu kỳ quay ảnh ban ngày về miền ban ngày.
- [ ] Nêu một rủi ro như thay đổi ngoài ý muốn ở đối tượng hoặc nền.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Đặt ảnh ban ngày là miền $X$, ảnh âm u là miền $Y$. Bộ sinh $G$ dịch $X$ sang $Y$; $D_Y$ đánh giá ảnh âm u giả so với ảnh âm u thật. Bộ sinh $F$ đưa ảnh âm u trở lại miền ban ngày, rồi so sánh $F(G(x))$ với ảnh ban đầu $x$ bằng tổn thất chu kỳ. Cần kiểm tra xem mô hình có làm đổi cây cối, công trình hoặc màu sắc ngoài ý muốn hay không.

</details>

## 9. Những lỗi thường gặp

- **Nhầm dữ liệu không ghép cặp với không cần dữ liệu:** vẫn cần hai tập ảnh đại diện đủ tốt cho hai miền.
- **Nhầm tổn thất chu kỳ với tổn thất đối kháng:** chu kỳ so ảnh khôi phục với ảnh gốc; đối kháng đánh giá ảnh có giống miền đích không.
- **Nhầm chuyển đổi có thể đảo ngược với bảo toàn hoàn hảo:** khôi phục gần đúng không đảm bảo từng chi tiết ngữ nghĩa đúng.
- **Nhầm PatchGAN với đánh giá toàn cục:** đánh giá theo vùng giúp kiểm tra kết cấu cục bộ, không tự xác nhận bố cục hay ý nghĩa toàn ảnh.

## 10. Giải thích bằng lời của bạn

1. Hãy giải thích “không ghép cặp” bằng ví dụ hai tập ảnh cụ thể.
2. Vì sao CycleGAN cần cả $G$ lẫn $F$?
3. Hai bộ phân biệt đóng góp điều gì khác với tổn thất chu kỳ?
4. Trong trường hợp nào bạn sẽ chọn Pix2Pix thay cho CycleGAN, và vì sao?

## 11. Câu hỏi ôn tập

### Câu 1

Điểm khác biệt chính về dữ liệu huấn luyện của CycleGAN là gì?

A. Cần hai tập ảnh độc lập, không cần cặp ảnh tương ứng  
B. Chỉ cần ảnh đầu ra, không cần ảnh ở miền đầu vào  
C. Cần nhãn lớp cho từng pixel của mọi ảnh  
D. Chỉ dùng một ảnh duy nhất cho mỗi miền  

**Đáp án:** A. **Giải thích:** CycleGAN học từ hai miền không ghép cặp; nó vẫn cần ảnh ở cả miền đầu vào và miền đích.

### Câu 2

Trong phép dịch ngựa sang ngựa vằn, thành phần nào đánh giá ảnh do $G$ tạo có giống miền ngựa vằn?

A. $D_X$  
B. $D_Y$  
C. $F$  
D. $L_{cyc}$  

**Đáp án:** B. **Giải thích:** $D_Y$ đánh giá ảnh thuộc miền $Y$; $D_X$ phụ trách miền ngựa, còn $F$ là bộ sinh dịch ngược.

### Câu 3

Tổn thất nhất quán chu kỳ chủ yếu so sánh cặp nào trong nhánh $X \to Y \to X$?

A. Ảnh ngựa thật với ảnh ngựa vằn thật bất kỳ  
B. Hai ảnh đầu ra liên tiếp của $G$  
C. Ảnh $x$ ban đầu với ảnh khôi phục $F(G(x))$  
D. Điểm của $D_X$ với điểm của $D_Y$  

**Đáp án:** C. **Giải thích:** Nhánh chu kỳ quay lại miền ban đầu nên ảnh khôi phục được đối chiếu với chính ảnh $x$.

### Câu 4

Thành phần nào sau đây có thể được dùng trong PatchGAN?

A. Một điểm duy nhất đại diện cho toàn bộ dữ liệu huấn luyện  
B. Một bộ sinh thứ ba chuyên tạo nhãn cho ảnh  
C. Cặp ảnh chuẩn bắt buộc tương ứng theo từng pixel  
D. Ma trận đánh giá cho nhiều vùng nhỏ của ảnh  

**Đáp án:** D. **Giải thích:** PatchGAN trả đánh giá theo các vùng ảnh; nó không đòi hỏi cặp ảnh chuẩn trong CycleGAN.

### Câu 5

CycleGAN kết hợp tín hiệu đối kháng và nhất quán chu kỳ như thế nào? (chọn nhiều)

A. Tín hiệu đối kháng khuyến khích ảnh trông như thuộc miền đích.  
B. Tổn thất chu kỳ đối chiếu ảnh đầu vào với ảnh khôi phục.  
C. Hai tín hiệu loại bỏ hoàn toàn nhu cầu kiểm tra kết quả.  
D. Có thể thêm một hệ số để cân bằng mức phạt chu kỳ.  

**Đáp án:** A, B, D. **Giải thích:** Tính chân thực miền đích và khả năng quay lại là hai ràng buộc bổ trợ; chúng không bảo đảm kết quả không có lỗi.

### Câu 6

Đúng hay sai: Nếu hai miền có hình dạng vật thể rất khác nhau, CycleGAN luôn tạo được phép dịch hình học tốt chỉ bằng cách huấn luyện lâu hơn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** CycleGAN thường phù hợp hơn với thay đổi màu sắc, kết cấu hoặc miền có cấu trúc tương tự; huấn luyện lâu hơn không bảo đảm sửa được phép dịch hình học khó.

### Câu 7

Giả sử đã có bộ ảnh bản đồ vẽ tay và bản đồ hoàn chỉnh ghép cặp, căn chỉnh tốt. Vì sao Pix2Pix có thể là lựa chọn hợp lý hơn CycleGAN?

**Đáp án:** Pix2Pix có thể học trực tiếp từ từng ảnh đầu vào và ảnh đích tương ứng. Khi đã có dữ liệu ghép cặp tốt, CycleGAN thường tốn công huấn luyện hơn mà không tận dụng được lợi thế chính là dữ liệu không ghép cặp.

## 12. Tóm tắt kiến thức

- CycleGAN dịch ảnh giữa hai miền bằng hai tập ảnh độc lập, không cần ghép cặp từng ảnh.
- Hai bộ sinh $G$ và $F$ đảm nhiệm hai hướng chuyển đổi; hai bộ phân biệt đánh giá ảnh giả ở từng miền.
- Hai chu kỳ $X \to Y \to X$ và $Y \to X \to Y$ tạo tổn thất khuyến khích khôi phục gần ảnh ban đầu.
- Tổn thất đối kháng thúc đẩy tính chân thực miền đích; tổn thất chu kỳ hạn chế mất thông tin.
- Mô hình phù hợp với thay đổi màu sắc, kết cấu khi dữ liệu cặp khó có; nó tốn kém và có thể thất bại khi hình học khác biệt lớn.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa: Complete Guide to GANs.
- Cycle-Consistent Adversarial Networks.
- PatchGAN.
- Tổn thất đối kháng và tổn thất nhất quán chu kỳ.

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: GAN có điều kiện và dịch ảnh](./04-on-tap-gan-co-dieu-kien-va-dich-anh.md) để củng cố cách chọn giữa cGAN, Pix2Pix và CycleGAN theo dạng dữ liệu.
