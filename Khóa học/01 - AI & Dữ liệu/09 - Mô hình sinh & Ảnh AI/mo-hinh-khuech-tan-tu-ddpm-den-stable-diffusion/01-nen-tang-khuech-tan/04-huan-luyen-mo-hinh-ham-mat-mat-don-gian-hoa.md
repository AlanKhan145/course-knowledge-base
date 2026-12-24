---
id: "diff--04"
title: "Huấn luyện mô hình: hàm mất mát đơn giản hóa"
description: "Giải thích cách mục tiêu likelihood được chuyển thành cận ELBO và vì sao DDPM thường huấn luyện bằng dự đoán nhiễu với sai số bình phương."
order: 4
duration: 25
difficulty: intermediate
language: vi
tags: ["diffusion", "mo-hinh-sinh", "elbo", "huan-luyen"]
objectives:
  - "Giải thích mục tiêu log-likelihood và khó khăn khi tính trực tiếp xác suất dữ liệu."
  - "Mô tả cách ELBO, Monte Carlo và KL-divergence tạo thành mục tiêu huấn luyện khả thi."
  - "So sánh cận biến phân với hàm mất mát đơn giản hóa của DDPM."
  - "Vận dụng công thức dự đoán nhiễu và giải thích tác động của trọng số theo thời gian."
prerequisites:
  - "Bài trước: Quá trình khuếch tán ngược"
assessment: true
---

# Huấn luyện mô hình: hàm mất mát đơn giản hóa
> [!SUMMARY] Tóm tắt nhanh
> Bài học nối mục tiêu sinh dữ liệu có xác suất cao với một phép tối ưu có thể tính được. Ta sẽ thấy vì sao DDPM có thể bỏ trọng số phức tạp của cận biến phân và học bằng cách dự đoán nhiễu.

## 1. Tổng quan
Ở Quá trình khuếch tán ngược, ta đã xem mô hình học cách biến trạng thái nhiễu thành trạng thái ít nhiễu hơn. Câu hỏi còn lại là huấn luyện mô hình bằng mục tiêu nào để quá trình đó tạo ra dữ liệu giống tập huấn luyện. Mục tiêu lý tưởng là tăng log-likelihood, nhưng xác suất chính xác đòi hỏi tính qua rất nhiều trạng thái ẩn. DDPM dùng cận biến phân để có mục tiêu khả thi, rồi dùng một dạng đơn giản hóa thường thuận tiện hơn và có thể cải thiện chất lượng mẫu.

## 2. Mục tiêu học tập
- [ ] Giải thích mục tiêu log-likelihood và khó khăn khi tính trực tiếp xác suất dữ liệu.
- [ ] Mô tả cách ELBO, Monte Carlo và KL-divergence tạo thành mục tiêu huấn luyện khả thi.
- [ ] So sánh cận biến phân với hàm mất mát đơn giản hóa của DDPM.
- [ ] Vận dụng công thức dự đoán nhiễu và giải thích tác động của trọng số theo thời gian.

## 3. Kiến thức cần chuẩn bị
Đọc [Quá trình khuếch tán ngược](./03-qua-trinh-khuech-tan-nguoc.md) để nhớ rằng mô hình tham số hóa các phân phối chuyển tiếp ngược. Hai ý cần nhớ: quy trình tiến thêm nhiễu Gaussian theo bước thời gian, còn mạng nhận trạng thái nhiễu cùng chỉ số thời gian và dự đoán thông tin giúp khử nhiễu.

## 4. Thử đoán trước
1. Vì sao tăng xác suất dữ liệu huấn luyện là mục tiêu hợp lý cho mô hình sinh?
2. Nếu không thể tính xác suất chính xác qua mọi trạng thái ẩn, ta có thể tối ưu đại lượng nào thay thế?
3. Khi chọn ngẫu nhiên một mức nhiễu để huấn luyện, mạng đang học điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Từ dữ liệu đến log-likelihood
**Log-likelihood** (log hợp lý) đo mức độ mô hình gán xác suất cho dữ liệu quan sát. Với tập dữ liệu gồm các mẫu $x_0$, ta muốn tối đa hóa trung bình $log p_\theta(x_0)$. Cách nhìn này dùng được cho bài toán phân loại, nơi mô hình gán xác suất cho nhãn, và hồi quy, nơi mô hình mô tả phân phối của giá trị liên tục. Trong mô hình sinh, mỗi mẫu được đánh giá qua log xác suất của chính nó; tối ưu trên các mẫu giúp mô hình đặt nhiều xác suất hơn vào vùng dữ liệu thực.

### 5.2. Vì sao xác suất khó tính
Trong DDPM, ảnh sạch $x_0$ được liên hệ với các trạng thái ẩn $x_1,\ldots,x_T$. Xác suất $p_\theta(x_0)$ là tổng hoặc tích phân xác suất trên mọi chuỗi trạng thái có thể. Với biến rời rạc, cộng xác suất của mọi đường đi; với biến liên tục, lấy tích phân. Số đường đi tăng rất lớn, nên không thể tính trực tiếp trong thực tế.

### 5.3. Cận ELBO và phân rã theo bước
Ta đưa vào một phân phối xấp xỉ cho các trạng thái ẩn rồi áp dụng **Jensen's inequality** (bất đẳng thức Jensen) để tạo **ELBO** (cận dưới biến phân bằng chứng). Tối đa hóa cận dưới là cách gián tiếp tăng log-likelihood. Dùng quy tắc Markov, xác suất chuỗi được phân rã thành các chuyển tiếp từng bước. Quy tắc log biến tích thành tổng: $\log(AB)=\log A+\log B$. Nhờ vậy, mục tiêu được viết thành các hạng tử theo thời gian: sai khác giữa phân phối ngược của mô hình và phân phối hậu nghiệm của quy trình tiến, cùng hạng tử cuối mô tả bộ giải mã dữ liệu.

### 5.4. Các công cụ tính mục tiêu
**Monte Carlo estimation** (ước lượng Monte Carlo) lấy mẫu thời gian và trạng thái để xấp xỉ kỳ vọng hoặc tích phân bằng trung bình các giá trị đã lấy. Các hạng tử phân phối Gaussian thường được viết lại thành **KL-divergence** (độ phân kỳ KL), đo khác biệt giữa hai phân phối. Với Gaussian, KL có dạng tính được từ trung bình và phương sai. Các hạng tử phụ thuộc tham số mạng được tối ưu bằng **gradient descent** (hạ gradient). Biến đổi đại số có thể dùng entropy và định lý Bayes để biểu diễn hậu nghiệm, xử lý chỉ mục tổng và đưa công thức về dạng KL dễ tính.

### 5.5. Mục tiêu dự đoán nhiễu
Trong quy trình tiến, đặt $\alpha_t=1-\beta_t$ và $\bar\alpha_t=\prod_{s=1}^{t}\alpha_s$. Có thể lấy trực tiếp trạng thái tại bước $t$ từ ảnh sạch và nhiễu chuẩn $\epsilon\sim\mathcal{N}(0,I)$:

$$x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon.$$

Mạng $\epsilon_\theta(x_t,t)$ dự đoán nhiễu đã thêm. Mục tiêu đơn giản là

$$L_{simple}=\mathbb{E}_{t,x_0,\epsilon}\left[\left\|\epsilon-\epsilon_\theta(x_t,t)\right\|^2\right],$$

trong đó $t$ được lấy đều từ $1$ đến $T$. Mỗi lượt, ta tạo $x_t$ bằng công thức trên rồi so sánh nhiễu thật với nhiễu mạng dự đoán.

### 5.6. Dữ liệu ảnh rời rạc và bộ giải mã cuối
Ảnh ban đầu có giá trị nguyên trong $\{0,1,\ldots,255\}$ được co giãn tuyến tính về $[-1,1]$. Quy ước này giúp mạng nhận đầu vào cùng thang đo với prior chuẩn $p(x_T)$. Để tính log-likelihood rời rạc, hạng tử cuối dùng bộ giải mã độc lập: mỗi tọa độ $x_0^i$ có xác suất là tích phân mật độ Gaussian $\mathcal{N}(x;\mu_i(x_1),1)$ trên khoảng bin tương ứng. Ở biên $-1$ và $1$, khoảng được kéo ra vô hạn theo phía ngoài để gom xác suất biên. Cách giải mã này cho codelength rời rạc không mất mát, không cần thêm nhiễu vào dữ liệu hoặc cộng Jacobian của phép co giãn. Khi hiển thị mẫu cuối, dùng trung bình $\mu_\theta(x_1,1)$ không nhiễu. Một bộ giải mã tự hồi quy có điều kiện mạnh hơn cũng có thể dùng, nhưng không nằm trong thiết lập này.

| Thành phần | Cận biến phân | Mục tiêu đơn giản hóa |
|---|---|---|
| Dạng sai số | Có trọng số theo bước từ KL | Sai số bình phương dự đoán nhiễu không trọng số |
| Cách lấy bước | Tổng các hạng tử theo thời gian | Lấy $t$ đều từ $1$ đến $T$ |
| Ý nghĩa | Gắn trực tiếp với cận likelihood | Tái trọng số các nhiệm vụ khử nhiễu |
| Tác động | Đánh giá các mức nhiễu theo trọng số suy ra | Giảm ảnh hưởng tương đối của bước nhiễu nhỏ trong thiết lập DDPM |

## 6. Giải thích chi tiết

### 6.1. Vì sao ELBO hữu ích nhưng chưa phải lựa chọn duy nhất
Cận biến phân cho mục tiêu có cơ sở xác suất rõ ràng. Hạng tử $L_T$ so sánh trạng thái cuối với prior chuẩn; trong thiết lập DDPM, phương sai quy trình tiến cố định nên hạng tử này không phụ thuộc tham số mạng và không cần tối ưu. Các hạng tử còn lại gồm bộ giải mã cuối và các KL giữa hậu nghiệm tiến với chuyển tiếp ngược do mạng dự đoán. Vì các phân phối là Gaussian, các KL có thể rút về sai số bình phương với hệ số phụ thuộc $t$.

Tuy nhiên, hệ số đó khiến các mức nhiễu đóng góp khác nhau. Mục tiêu đơn giản hóa bỏ trọng số của các hạng tử từ phương trình KL và dùng sai số dự đoán nhiễu không trọng số. Vì vậy nó là một cận biến phân được tái trọng số, nhấn mạnh các khía cạnh tái tạo khác với ELBO chuẩn. Nó không đồng nghĩa với tối đa hóa chính xác cùng một biểu thức likelihood theo cùng trọng số.

> [!TIP] Mẹo ghi nhớ
> Cận biến phân bắt đầu từ xác suất của cả chuỗi; mục tiêu đơn giản hóa nhìn vào một nhiệm vụ cụ thể: đoán nhiễu đã biết từ ảnh bị nhiễu và thời gian.

### 6.2. Vì sao giảm trọng số bước nhiễu nhỏ
Các bước $t$ nhỏ chỉ thêm ít nhiễu. Khử nhiễu ở đó thường dễ hơn; bước $t$ lớn có ảnh bị che lấp nhiều hơn và là nhiệm vụ khó hơn. Thiết lập quy trình khuếch tán của DDPM khiến hàm đơn giản hóa giảm trọng số các hạng tử tương ứng với $t$ nhỏ so với mục tiêu biến phân chuẩn. Nhờ mạng ít tập trung vào trường hợp dễ và dành năng lực cho khử nhiễu khó, các thí nghiệm của bài báo ghi nhận chất lượng mẫu tốt hơn. Đây là nhận xét về kết quả của thiết lập đó, không phải bảo đảm mọi mô hình hay dữ liệu đều cải thiện.

> [!WARNING] Cảnh báo
> Bỏ trọng số không làm các bước thời gian biến mất. Mạng vẫn được huấn luyện với $t$ lấy từ toàn bộ khoảng; chỉ cách các bước đóng góp vào mục tiêu thay đổi.

### 6.3. Monte Carlo trong một lượt huấn luyện
Thay vì tính tích phân trên mọi thời điểm, ta lấy một $t$ ngẫu nhiên. Từ $x_0$ đã chọn và nhiễu Gaussian mới, tạo $x_t$ theo công thức đóng. Sau đó tính sai số giữa nhiễu được lấy mẫu và dự đoán mạng. Qua nhiều lượt, các giá trị $t$ được bao phủ ngẫu nhiên; trung bình sai số xấp xỉ kỳ vọng mục tiêu. Cách này tránh dựng mọi trạng thái của mọi đường đi trong mỗi lượt.

## 7. Ví dụ minh họa
Giả sử một ảnh nhỏ đã được co giãn về $[-1,1]$, và tại lượt huấn luyện lấy được $x_0$, mức thời gian $t$ và nhiễu Gaussian $\epsilon$. Mạng cần học khôi phục chính nhiễu này.

1. Tính $\alpha_t=1-\beta_t$ và tích $\bar\alpha_t$ từ lịch nhiễu. Lý do: tích này xác định phần tín hiệu sạch còn lại.
2. Tạo $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon$. Lý do: công thức cho phép lấy trạng thái ở một thời điểm mà không mô phỏng từng bước tiến.
3. Đưa $(x_t,t)$ vào mạng để nhận $\hat\epsilon=\epsilon_\theta(x_t,t)$. Lý do: cùng một ảnh nhiễu có ý nghĩa khác nhau tùy lượng nhiễu đã thêm.
4. Tính $\|\epsilon-\hat\epsilon\|^2$ rồi cập nhật tham số theo gradient. Lý do: nhãn mục tiêu là nhiễu đã dùng để tạo mẫu, nên phép học có giám sát trực tiếp.
5. Lặp lại với ảnh, nhiễu và $t$ mới. Lý do: trung bình nhiều lượt xấp xỉ kỳ vọng trên dữ liệu, nhiễu và thời gian.

Tính tay với một tọa độ: nếu $\sqrt{\bar\alpha_t}=0.8$, $x_0=0.5$, $\sqrt{1-\bar\alpha_t}=0.6$ và $\epsilon=-0.5$, thì $x_t=0.8(0.5)+0.6(-0.5)=0.1$. Đây là minh họa số học, không phải số đo mô hình. Mục tiêu của mạng ở tọa độ này vẫn là dự đoán $-0.5$.

## 8. Thực hành
Một mẫu có $x_0=0.25$, $\sqrt{\bar\alpha_t}=0.6$, $\sqrt{1-\bar\alpha_t}=0.8$ và nhiễu được lấy là $\epsilon=0.5$. Mạng dự đoán $\hat\epsilon=0.2$. Hãy tự tính trạng thái nhiễu và sai số bình phương một tọa độ, rồi giải thích vì sao phải truyền $t$ cho mạng.

- [ ] Tính $x_t$ từ hai thành phần tín hiệu và nhiễu.
- [ ] Tính $(\epsilon-\hat\epsilon)^2$.
- [ ] Nêu vai trò của $t$ trong dự đoán.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

$x_t=0.6(0.25)+0.8(0.5)=0.55$. Sai số bình phương là $(0.5-0.2)^2=0.09$. Mạng cần biết $t$ vì cùng một giá trị ảnh nhiễu cần cách diễn giải và mức khử nhiễu khác nhau ở các giai đoạn khác nhau.

</details>

## 9. Những lỗi thường gặp
- **Nhầm log-likelihood với xác suất** — log-likelihood là log của xác suất; tối đa hóa log vẫn tối đa hóa xác suất vì log tăng đơn điệu.
- **Nhầm ELBO với likelihood chính xác** — ELBO là cận dưới có thể tối ưu, không nhất thiết bằng log-likelihood.
- **Nhầm mục tiêu đơn giản hóa với ELBO chuẩn** — mục tiêu dự đoán nhiễu bỏ trọng số theo bước, nên là dạng tái trọng số.
- **Nhầm lấy mẫu $t$ với bỏ qua bước thời gian** — mỗi lượt chọn một $t$, nhưng qua nhiều lượt toàn bộ khoảng được lấy mẫu.

## 10. Giải thích bằng lời của bạn
1. Vì sao tính $p_\theta(x_0)$ trực tiếp khó trong mô hình khuếch tán?
2. Jensen giúp đưa mục tiêu xác suất về dạng nào có thể tối ưu?
3. Hãy mô tả bằng lời một lượt tạo $x_t$ và học dự đoán nhiễu.
4. Vì sao giảm trọng số các bước nhiễu nhỏ có thể giúp mạng học nhiệm vụ khó hơn?

## 11. Câu hỏi ôn tập

### Câu 1
Mục tiêu log-likelihood trong huấn luyện mô hình sinh hướng tới điều gì?

A. Tăng xác suất mô hình gán cho các mẫu dữ liệu quan sát  
B. Buộc mọi mẫu trong tập có xác suất bằng nhau  
C. Giảm số chiều của ảnh trước khi đưa vào mạng  
D. Làm cho mọi trạng thái nhiễu có cùng giá trị pixel  

**Đáp án:** A. **Giải thích:** Tối đa hóa log-likelihood làm tăng xác suất mô hình gán cho dữ liệu. Các lựa chọn còn lại không mô tả mục tiêu likelihood.

### Câu 2
Vì sao xác suất chính xác $p_\theta(x_0)$ khó tính trong DDPM?

A. Vì mạng không thể nhận ảnh có giá trị âm sau co giãn  
B. Vì phải tổng hoặc tích phân qua rất nhiều chuỗi trạng thái ẩn  
C. Vì quy tắc logarithm chỉ áp dụng cho biến liên tục  
D. Vì prior chuẩn không có hàm mật độ xác suất  

**Đáp án:** B. **Giải thích:** Xác suất dữ liệu biên bao gồm mọi đường đi có thể của các biến ẩn. Prior chuẩn có mật độ và log có thể dùng cho tích cũng như xác suất dương.

### Câu 3
Vai trò của bất đẳng thức Jensen trong cách xây dựng ELBO là gì?

A. Tạo ra lịch beta tối ưu duy nhất cho mọi tập dữ liệu  
B. Thay mọi phân phối Gaussian bằng phân phối đều  
C. Tạo cận dưới có thể tối ưu cho log-likelihood  
D. Loại bỏ hoàn toàn các biến trạng thái ẩn khỏi mô hình  

**Đáp án:** C. **Giải thích:** Jensen cho phép xây dựng cận dưới biến phân để tối ưu thay cho likelihood khó tính trực tiếp. Nó không chọn lịch nhiễu hay xóa biến ẩn.

### Câu 4
Trong một lượt huấn luyện với mục tiêu đơn giản hóa, mô hình được yêu cầu làm gì? (chọn nhiều)

A. Dự đoán nhiễu đã dùng để tạo $x_t$  
B. Khôi phục chính xác toàn bộ chuỗi trạng thái ẩn trong cùng một lượt  
C. Nhận cả trạng thái nhiễu $x_t$ và thời gian $t$  
D. Thay dữ liệu ảnh bằng nhãn lớp bắt buộc  

**Đáp án:** A, C. **Giải thích:** Mục tiêu so sánh nhiễu đã lấy với dự đoán mạng từ $x_t$ và $t$. Không cần tái tạo toàn chuỗi hay nhãn lớp.

### Câu 5
Đúng hay sai: Mục tiêu đơn giản hóa của DDPM giữ nguyên mọi trọng số theo thời gian của cận biến phân chuẩn.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Mục tiêu đơn giản hóa bỏ trọng số của các hạng tử KL và dùng sai số dự đoán nhiễu không trọng số.

### Câu 6
Vì sao cách giải mã rời rạc cuối quy trình tích phân Gaussian trên các khoảng bin?

A. Để biến mỗi giá trị pixel thành một nhãn lớp mới  
B. Để cộng Jacobian của phép co giãn vào likelihood  
C. Để loại bỏ prior chuẩn khỏi quá trình lấy mẫu  
D. Để gán xác suất cho các giá trị nguyên của ảnh từ phân phối liên tục  

**Đáp án:** D. **Giải thích:** Tích phân mật độ Gaussian trên bin pixel cho xác suất rời rạc, kể cả xử lý biên. Cách này không cần thêm nhiễu hay Jacobian co giãn.

### Câu 7
Hãy nêu ngắn gọn vì sao lấy mẫu $t$ ngẫu nhiên và bỏ trọng số có thể giúp cải thiện chất lượng mẫu.

**Đáp án:** Lấy một $t$ mỗi lượt cho phép xấp xỉ kỳ vọng mà không tính mọi thời điểm. Bỏ trọng số giảm đóng góp tương đối của các bài toán khử nhiễu dễ ở $t$ nhỏ, giúp mạng tập trung hơn vào mức nhiễu khó trong thiết lập DDPM.

## 12. Tóm tắt kiến thức
- Mục tiêu sinh dữ liệu là tối đa hóa log-likelihood, nhưng tính xác suất biên trực tiếp đòi hỏi xét mọi đường đi ẩn.
- Jensen tạo ELBO; Monte Carlo xấp xỉ kỳ vọng, KL biểu diễn độ khác biệt giữa các Gaussian và gradient descent cập nhật mạng.
- Dữ liệu ảnh nguyên được co giãn về $[-1,1]$; bộ giải mã cuối tích phân Gaussian qua bin để thu xác suất rời rạc.
- Mục tiêu DDPM đơn giản hóa lấy $t$ đều và tối thiểu hóa sai số bình phương giữa nhiễu thật với nhiễu dự đoán.
- Bỏ trọng số theo thời gian tạo một cận tái trọng số, giảm ảnh hưởng tương đối của các bước nhiễu nhỏ trong thiết lập đã mô tả.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Mô hình khuếch tán: từ DDPM đến Stable Diffusion
- Denoising Diffusion Probabilistic Models
- Variational Inference và Evidence Lower Bound
- Monte Carlo Estimation và KL-Divergence

## 14. Bài học tiếp theo
Tiếp tục với [Lấy mẫu với DDPM và DDIM](./05-lay-mau-voi-ddpm-va-ddim.md) để xem cách dùng mô hình đã huấn luyện tạo mẫu và vì sao các chiến lược lấy mẫu có tốc độ khác nhau.
