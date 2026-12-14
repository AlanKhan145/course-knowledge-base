---
id: "gai-ess--20"
title: "Thiên kiến trong AI: thiên kiến hệ thống, thiên kiến dữ liệu và giá trị của người tạo ra AI"
description: "Phân biệt các nguồn thiên kiến trong AI và chọn cách rà soát, giảm thiểu chúng khi dùng AI trong công việc."
order: 2
duration: 25
difficulty: beginner
language: vi
tags: ["tri-tue-nhan-tao", "google-ai-essentials", "thien-kien-ai", "ai-co-trach-nhiem"]
objectives:
  - "Giải thích vì sao dữ liệu do con người tạo ra có thể khiến AI phản ánh hoặc khuếch đại thiên kiến."
  - "So sánh thiên kiến hệ thống với thiên kiến dữ liệu qua nguồn gốc, ví dụ và cách giảm thiểu."
  - "Nhận diện cách giá trị của người thiết kế định hình mục tiêu và kết quả của AI."
  - "Vận dụng tư duy phản biện để đề xuất cách rà soát và giảm thiểu sai lệch trong một tình huống công việc."
prerequisites:
  - "Nguyên tắc AI có trách nhiệm: AI làm được gì và không làm được gì"
assessment: true
---

# Thiên kiến trong AI: thiên kiến hệ thống, thiên kiến dữ liệu và giá trị của người tạo ra AI
> [!SUMMARY] Tóm tắt nhanh
> AI học từ dữ liệu do con người tạo ra và được định hướng bởi lựa chọn của người thiết kế. Nhận diện thiên kiến giúp bạn kiểm tra kết quả, cân nhắc ảnh hưởng đến các nhóm người và đề xuất cách dùng AI công bằng, minh bạch hơn.

## 1. Tổng quan
AI có thể xử lý thông tin nhanh, nhưng kết quả không tự nhiên khách quan chỉ vì được tạo bằng máy. Dữ liệu huấn luyện có thể phản ánh những bất bình đẳng và định kiến đã tồn tại trong xã hội; người thiết kế cũng chọn mục tiêu, dữ liệu và cách sử dụng hệ thống. Bài này tập trung vào hai dạng thiên kiến — hệ thống và dữ liệu — cùng cách giá trị của người tạo định hình AI. Đây là bước tiếp theo sau bài về khả năng và giới hạn của AI; bài sau sẽ chuyển sang các loại tác hại có thể phát sinh khi AI được dùng trong thực tế.

## 2. Mục tiêu học tập
- [ ] Giải thích vì sao dữ liệu do con người tạo ra có thể khiến AI phản ánh hoặc khuếch đại thiên kiến.
- [ ] So sánh thiên kiến hệ thống với thiên kiến dữ liệu qua nguồn gốc, ví dụ và cách giảm thiểu.
- [ ] Nhận diện cách giá trị của người thiết kế định hình mục tiêu và kết quả của AI.
- [ ] Vận dụng tư duy phản biện để đề xuất cách rà soát và giảm thiểu sai lệch trong một tình huống công việc.

## 3. Kiến thức cần chuẩn bị
Bạn có thể đọc lại [Nguyên tắc AI có trách nhiệm: AI làm được gì và không làm được gì](./01-nguyen-tac-ai-co-trach-nhiem-va-gioi-han-cua-ai.md). Hai ý cần nhớ: AI có giới hạn và con người cần giám sát kết quả; chất lượng đầu ra phụ thuộc vào dữ liệu và cách hệ thống được xây dựng, sử dụng.

## 4. Thử đoán trước
1. Nếu một hệ thống đưa ra kết quả khác nhau cho những nhóm người khác nhau, bạn sẽ kiểm tra điều gì trước?
2. Một mô hình có thể phản ánh định kiến xã hội dù không ai trực tiếp yêu cầu nó làm vậy không?
3. Lựa chọn mục tiêu của người thiết kế có thể tác động đến việc AI tối ưu điều gì?

## 5. Kiến thức cốt lõi

### 5.1. Vì sao AI có thể chứa thiên kiến
**Bias** (thiên kiến) là xu hướng làm cho đánh giá hoặc kết quả nghiêng về một hướng, khiến một số nhóm hoặc quan điểm được thể hiện thiếu công bằng. AI được huấn luyện trên dữ liệu do con người tạo ra. Những dữ liệu đó có thể mang theo giá trị, quan điểm và định kiến vô thức của con người. Vì vậy, mô hình có thể tạo ra kết quả không chính xác, phản ánh hoặc khuếch đại thiên kiến xã hội.

Chất lượng của AI phụ thuộc vào chất lượng dữ liệu đầu vào. Nếu dữ liệu thiếu đại diện, sai lệch hoặc ghi lại những quyết định vốn đã thiên lệch, mô hình có thể học những khuôn mẫu đó. Đầu ra trôi chảy hoặc có vẻ nhất quán không chứng minh rằng dữ liệu nền công bằng hay kết luận đúng.

### 5.2. Hai dạng thiên kiến thường gặp
**Systemic bias** (thiên kiến hệ thống) bắt nguồn từ xu hướng thiên lệch trong các hệ thống xã hội và có thể ảnh hưởng đến kết quả AI. Các lĩnh vực dễ chịu ảnh hưởng gồm chăm sóc sức khỏe, luật pháp, giáo dục và chính trị. Chẳng hạn, nếu dữ liệu huấn luyện cho một hệ thống dự đoán khả năng tái phạm tội bị ảnh hưởng bởi thiên kiến phân biệt chủng tộc, các dự đoán có thể thiên lệch theo.

**Data bias** (thiên kiến dữ liệu) xảy ra khi dữ liệu đầu vào bị sai lệch, dẫn tới kết quả không công bằng hoặc không chính xác. Giả sử một người yêu cầu AI tạo hình ảnh một CEO và nhận thấy kết quả thường chỉ mô tả đàn ông da trắng. Đây có thể là dấu hiệu dữ liệu huấn luyện không đa dạng hoặc có thiên lệch. Nếu tiếp tục huấn luyện bằng dữ liệu thiên lệch ấy, hệ thống có thể tiếp tục tạo kết quả thiếu đa dạng. Huấn luyện với dữ liệu đa dạng hơn là một hướng giảm thiểu.

| Dạng thiên kiến | Nguồn gốc | Ví dụ | Cách giảm thiểu |
|---|---|---|---|
| Thiên kiến hệ thống | Xu hướng thiên lệch trong các hệ thống xã hội ảnh hưởng dữ liệu, tiêu chí hoặc cách diễn giải kết quả | Dự đoán tái phạm có thể thiên lệch nếu dữ liệu huấn luyện chịu ảnh hưởng của phân biệt chủng tộc | Xem xét bối cảnh xã hội và dữ liệu; tinh chỉnh, rà soát kết quả và cân nhắc ảnh hưởng đến các nhóm |
| Thiên kiến dữ liệu | Dữ liệu đầu vào thiếu đại diện hoặc bị sai lệch | Yêu cầu tạo ảnh CEO nhưng kết quả chỉ mô tả đàn ông da trắng | Huấn luyện bằng dữ liệu đa dạng hơn và tiếp tục kiểm tra kết quả |

### 5.3. Xã hội, dữ liệu và đầu ra
Thiên kiến có thể truyền từ bối cảnh xã hội vào dữ liệu, từ dữ liệu vào mô hình, rồi xuất hiện trong đầu ra. Huấn luyện lại với dữ liệu đa dạng hơn là một biện pháp cải thiện; cần tiếp tục tinh chỉnh và rà soát vì một biện pháp đơn lẻ không đảm bảo loại bỏ mọi sai lệch.

```mermaid
flowchart LR
A["Xã hội hoặc dữ liệu thiên lệch"] --> B["Mô hình"]
B --> C["Đầu ra thiên lệch"]
C --> D["Huấn luyện lại bằng dữ liệu đa dạng"]
```

### 5.4. Giá trị của người thiết kế
AI không chỉ chịu ảnh hưởng bởi dữ liệu. Hệ thống còn phản ánh giá trị và quan điểm của người thiết kế: họ quyết định vấn đề cần giải quyết, điều gì được xem là thành công, dữ liệu nào được dùng và kết quả phục vụ ai. Vì thế, AI không phải công nghệ trung lập.

Giả sử một kỹ sư muốn thúc đẩy năng lượng tái tạo và tạo công cụ tối ưu việc sử dụng năng lượng mặt trời, gió. Mục tiêu của công cụ thể hiện quan điểm rằng năng lượng tái tạo là quan trọng. Đây là chủ đích thiết kế có thể đem lại lợi ích; đồng thời, người dùng vẫn cần hiểu mục tiêu và giới hạn của công cụ.

## 6. Giải thích chi tiết
Phân biệt hai dạng thiên kiến giúp xác định nơi cần xem xét. Thiên kiến dữ liệu gợi ý kiểm tra dữ liệu nào được thu thập, nhóm nào có mặt hoặc vắng mặt, và cách các trường hợp được gắn nhãn. Thiên kiến hệ thống yêu cầu nhìn rộng hơn: các quy trình, quy tắc và bất bình đẳng xã hội có thể định hình dữ liệu và tiêu chí đánh giá ra sao. Hai dạng này có thể liên quan; dữ liệu không tồn tại tách rời bối cảnh tạo ra nó.

Khi một kết quả có vẻ bất công, không nên vội kết luận nguyên nhân chỉ từ một lần quan sát. Hãy xem xét thêm nhiều trường hợp, hỏi ai chịu ảnh hưởng, dữ liệu nào đứng sau kết quả và mục tiêu nào đã được người thiết kế ưu tiên. Một đầu ra đơn lẻ có thể là dấu hiệu để điều tra, chưa đủ chứng minh toàn bộ mô hình luôn thiên lệch. Ngược lại, việc không nhìn thấy vấn đề trong một vài trường hợp cũng không chứng minh hệ thống công bằng.

> [!TIP] Câu hỏi rà soát
> Khi kiểm tra một kết quả, hãy hỏi: ai được thể hiện, ai có thể bị bỏ sót, kết quả phục vụ mục tiêu nào, và người chịu ảnh hưởng có cách nào yêu cầu xem xét lại không?

Giảm thiểu sai lệch cần chủ động và liên tục. Có thể huấn luyện lại AI bằng tập dữ liệu đa dạng hơn, tinh chỉnh hệ thống và xem xét các rủi ro vô tình mà AI có thể gây ra. Dữ liệu đa dạng hơn là hướng cải thiện, không phải bảo đảm tự động: dữ liệu vẫn có thể chưa phù hợp với nhiệm vụ, cách đánh giá có thể còn thiếu, và thay đổi trong hệ thống cần được theo dõi. Người sử dụng cũng cần tư duy phản biện và hiểu rằng AI có thể phản ánh giá trị con người.

> [!WARNING] Đừng suy diễn
> Một kết quả có vẻ thiên lệch là lý do để kiểm tra kỹ hơn, chứ chưa tự nó cho biết nguyên nhân duy nhất. Không nên coi một lần sửa dữ liệu là bằng chứng rằng rủi ro đã biến mất.

Mục tiêu của việc dùng AI có trách nhiệm là khai thác tiềm năng AI theo hướng công bằng, minh bạch và có trách nhiệm, để tạo lợi ích thực sự cho xã hội. Điều đó đòi hỏi người dùng nhận thức về thiên lệch dữ liệu, xem xét giá trị con người trong thiết kế và chủ động kiểm tra tác động. Trách nhiệm không chỉ nằm ở người xây dựng mô hình: người triển khai và người dùng cũng cần cân nhắc cách kết quả được áp dụng.

## 7. Ví dụ minh họa
Giả sử một đơn vị tuyển dụng dùng công cụ tạo hình minh họa cho trang giới thiệu vị trí CEO. Kết quả thường chỉ mô tả đàn ông da trắng. Nhóm phụ trách muốn hiểu dấu hiệu này nói lên điều gì và nên làm gì tiếp theo.

1. **Ghi nhận điều quan sát được.** Nhóm ghi lại rằng các hình tạo ra trong những lần thử hiện tại thiếu đa dạng. Họ không khẳng định mọi đầu ra của hệ thống đều như vậy.
2. **Đặt giả thuyết về dữ liệu.** Kết quả có thể cho thấy dữ liệu huấn luyện thiên lệch hoặc thiếu đại diện. Đây là khả năng cần kiểm tra, không phải kết luận chắc chắn chỉ dựa trên một vài hình.
3. **Xem bối cảnh và mục tiêu.** Nhóm hỏi ai được thể hiện trong hình, thông điệp trang tuyển dụng muốn truyền tải và các lựa chọn thiết kế nào có thể góp phần vào kết quả.
4. **Đề xuất cải thiện.** Nhóm có thể yêu cầu đánh giá bằng dữ liệu đa dạng hơn, tinh chỉnh hệ thống và kiểm tra lại nhiều đầu ra. Họ cũng xem xét nguy cơ hình ảnh vô tình củng cố khuôn mẫu.
5. **Dùng kết quả có giám sát.** Trước khi sử dụng hình, con người rà soát xem chúng có phù hợp, bao quát và đúng với mục đích hay không.

Lý do của từng bước là tách điều quan sát được khỏi phỏng đoán nguyên nhân, rồi kết hợp cải thiện dữ liệu với đánh giá liên tục. Cách này không hứa loại bỏ mọi thiên kiến; nó giúp nhóm đưa ra lựa chọn có cân nhắc và minh bạch hơn.

## 8. Thực hành
**Đề bài:** Giả sử một nhóm truyền thông yêu cầu AI tạo hình ảnh cho chiến dịch về lãnh đạo. Kết quả lặp lại một kiểu hình ảnh hẹp. Hãy viết một kế hoạch ngắn để nhóm kiểm tra và giảm nguy cơ thiên kiến.

- [ ] Nêu điều nhóm quan sát được mà không khái quát quá mức.
- [ ] Phân biệt khả năng thiên kiến dữ liệu với bối cảnh thiên kiến hệ thống.
- [ ] Đề xuất ít nhất hai bước rà soát hoặc giảm thiểu.
- [ ] Nêu cách kiểm tra đầu ra sau khi tinh chỉnh.
- [ ] Giải thích giá trị hoặc mục tiêu của người thiết kế ảnh hưởng đến công cụ ra sao.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Nhóm nên ghi nhận kiểu hình ảnh lặp lại và thử kiểm tra thêm các đầu ra thay vì kết luận từ một trường hợp. Đây có thể là dấu hiệu dữ liệu huấn luyện thiếu đa dạng; nhóm cũng nên xem xét các khuôn mẫu xã hội về vai trò lãnh đạo có thể ảnh hưởng dữ liệu và tiêu chí thiết kế. Họ có thể yêu cầu đánh giá hoặc huấn luyện với dữ liệu đa dạng hơn, sau đó tinh chỉnh và rà soát lại nhiều kết quả. Cuối cùng, nhóm cần xác định hình ảnh phục vụ mục tiêu nào, ai được thể hiện và kiểm tra xem đầu ra có phù hợp trước khi dùng.

</details>

## 9. Những lỗi thường gặp
- **Nhầm thiên kiến hệ thống với thiên kiến dữ liệu** — thiên kiến hệ thống gắn với xu hướng trong xã hội; thiên kiến dữ liệu nói đến sai lệch hoặc thiếu đại diện trong dữ liệu đầu vào. Chúng có thể liên quan nhưng không đồng nghĩa.
- **Nhầm một dấu hiệu với kết luận chắc chắn** — kết quả lặp lại đáng để điều tra, nhưng cần thêm đánh giá để xác định nguyên nhân và phạm vi.
- **Nhầm dữ liệu đa dạng hơn với giải pháp hoàn tất** — đa dạng hơn là một hướng giảm thiểu; vẫn cần tinh chỉnh và xem xét tác động.
- **Nhầm AI với công nghệ trung lập** — mục tiêu và lựa chọn của người thiết kế định hình hệ thống, bên cạnh ảnh hưởng từ dữ liệu.

## 10. Giải thích bằng lời của bạn
1. Vì sao dữ liệu do con người tạo ra có thể mang định kiến vào AI?
2. Thiên kiến hệ thống khác thiên kiến dữ liệu ở điểm nào?
3. Một ví dụ về giá trị của người thiết kế được thể hiện trong công cụ AI là gì?
4. Bạn sẽ kiểm tra những gì để giảm nguy cơ đầu ra AI thiếu công bằng?

## 11. Câu hỏi ôn tập

### Câu 1

Vì sao dữ liệu huấn luyện có thể khiến AI phản ánh định kiến?

A. Dữ liệu thường chứa toàn bộ sự thật khách quan.  
B. Dữ liệu do con người tạo ra có thể mang giá trị, quan điểm và định kiến vô thức.  
C. Mô hình tự loại bỏ mọi khuôn mẫu xã hội.  
D. AI chỉ học từ các quy tắc được viết bằng mã.  

**Đáp án:** B. **Giải thích:** Dữ liệu do con người tạo ra có thể phản ánh định kiến; A và C giả định tính khách quan hoặc khả năng loại bỏ tự động, còn D thu hẹp sai cách loại dữ liệu AI có thể học.

### Câu 2

Đặc điểm nào mô tả đúng thiên kiến hệ thống?

A. Một lỗi đánh máy đơn lẻ trong một câu trả lời.  
B. Sự thiếu đại diện trong một tập dữ liệu cụ thể, không liên quan bối cảnh.  
C. Xu hướng thiên lệch trong hệ thống xã hội có thể ảnh hưởng đến kết quả AI.  
D. Một lựa chọn định dạng do người dùng đặt ra.  

**Đáp án:** C. **Giải thích:** Thiên kiến hệ thống liên quan xu hướng trong hệ thống xã hội; A là lỗi riêng lẻ, B mô tả hẹp thiên kiến dữ liệu, D không nêu thiên lệch xã hội.

### Câu 3

Yêu cầu tạo ảnh CEO thường cho ra hình đàn ông da trắng có thể là dấu hiệu của điều gì?

A. Dữ liệu huấn luyện có thể thiếu đa dạng hoặc bị thiên lệch.  
B. Mọi hệ thống tạo ảnh đều dùng chung một dữ liệu.  
C. AI hiểu chính xác mọi vai trò lãnh đạo ngoài đời.  
D. Người dùng không thể rà soát kết quả.  

**Đáp án:** A. **Giải thích:** Kết quả có thể là dấu hiệu dữ liệu thiếu đa dạng; B và C khẳng định điều không có căn cứ, còn D sai vì người dùng có thể kiểm tra đầu ra.

### Câu 4

Giả sử một kỹ sư xây công cụ tối ưu việc sử dụng năng lượng mặt trời và gió vì muốn thúc đẩy năng lượng tái tạo. Nhận định nào phù hợp nhất? (chọn nhiều)

A. Mục tiêu của kỹ sư thể hiện một giá trị trong thiết kế công cụ.  
B. Công cụ vì thế trở nên hoàn toàn trung lập.  
C. AI chỉ chịu ảnh hưởng bởi dữ liệu, không chịu ảnh hưởng bởi lựa chọn thiết kế.  
D. Mục tiêu và cách thiết kế có thể định hình điều công cụ tối ưu.  

**Đáp án:** A, D. **Giải thích:** Giá trị và mục tiêu của kỹ sư định hướng thiết kế; B và C phủ nhận ảnh hưởng của lựa chọn con người.

### Câu 5

Đúng hay sai: Huấn luyện AI bằng dữ liệu đa dạng hơn có thể giúp giảm thiên kiến dữ liệu, nhưng vẫn cần tinh chỉnh và rà soát kết quả.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Dữ liệu đa dạng hơn là một hướng giảm thiểu, nhưng không đảm bảo tự động loại bỏ mọi sai lệch nên cần tiếp tục tinh chỉnh và kiểm tra.

### Câu 6

Giả sử một nhóm nhận thấy công cụ đánh giá ứng viên đưa ra kết quả bất lợi cho một số nhóm. Bước nào thể hiện tư duy phản biện phù hợp nhất?

A. Dùng kết quả ngay vì hệ thống đã xử lý dữ liệu.  
B. Xóa mọi kết quả bất lợi mà không tìm hiểu nguyên nhân.  
C. Kiểm tra dữ liệu, tiêu chí, nhóm chịu ảnh hưởng và đánh giá lại sau khi tinh chỉnh.  
D. Kết luận chỉ một lần quan sát đã chứng minh toàn bộ mô hình luôn sai.  

**Đáp án:** C. **Giải thích:** C xem xét dữ liệu, tiêu chí, tác động và việc đánh giá sau cải thiện; A bỏ qua giám sát, B không điều tra và D khái quát quá mức.

### Câu 7

Nêu hai cách con người có thể góp phần giảm sai lệch trong AI và giải thích vì sao cần xem xét cả giá trị của người thiết kế.

**Đáp án:** Có thể huấn luyện lại bằng dữ liệu đa dạng hơn, đồng thời tinh chỉnh và rà soát kết quả liên tục. Giá trị và mục tiêu của người thiết kế định hình vấn đề AI giải quyết và điều hệ thống ưu tiên, nên cần được xem xét khi đánh giá tác động.

## 12. Tóm tắt kiến thức
- AI học từ dữ liệu do con người tạo ra; dữ liệu có thể chứa giá trị, quan điểm và định kiến vô thức.
- Thiên kiến hệ thống bắt nguồn từ xu hướng thiên lệch trong xã hội; thiên kiến dữ liệu bắt nguồn từ dữ liệu sai lệch hoặc thiếu đại diện.
- AI phản ánh cả dữ liệu lẫn giá trị, mục tiêu và lựa chọn của người thiết kế.
- Huấn luyện bằng dữ liệu đa dạng hơn, tinh chỉnh liên tục và xem xét rủi ro vô tình là các cách giảm thiểu cần chủ động thực hiện.
- Tư duy phản biện giúp hướng việc dùng AI đến công bằng, minh bạch, có trách nhiệm và lợi ích thực sự cho xã hội.

## 13. Tài liệu tham khảo
- Ghi chú học của khóa Google AI Essentials (Coursera).
- Thiên kiến hệ thống; thiên kiến dữ liệu; dữ liệu huấn luyện; AI có trách nhiệm.

## 14. Bài học tiếp theo
Học tiếp [Năm loại tác hại của AI](./03-nam-loai-tac-hai-cua-ai.md) để nhận diện những dạng tác động có thể phát sinh khi AI được áp dụng trong công việc và xã hội.
