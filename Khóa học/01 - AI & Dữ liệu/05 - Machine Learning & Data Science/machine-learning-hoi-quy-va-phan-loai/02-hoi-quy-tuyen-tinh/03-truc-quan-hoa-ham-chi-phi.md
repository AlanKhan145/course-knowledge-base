---
id: "ml-sml--06"
title: "Trực quan hóa hàm chi phí"
description: "Giải thích được cách biểu diễn hàm chi phí theo tham số bằng bề mặt 3D và đồ thị đồng mức, rồi đọc vị trí chi phí thấp."
order: 3
duration: 25
difficulty: beginner
language: vi
tags: ["hoc-may", "hoi-quy", "ham-chi-phi", "truc-quan-hoa"]
objectives:
  - "Giải thích được ý nghĩa của từng trục trong biểu diễn hàm chi phí theo hai tham số."
  - "So sánh được bề mặt 3D và đồ thị đồng mức khi quan sát hàm chi phí."
  - "Diễn giải được vì sao tâm của đường đồng mức nhỏ nhất biểu thị điểm chi phí tối thiểu."
  - "Vận dụng được đồ thị để nhận xét một cặp tham số có phù hợp với dữ liệu huấn luyện hay không."
prerequisites:
  - "Hàm chi phí: đo sai số của mô hình"
assessment: true
---

# Trực quan hóa hàm chi phí

> [!SUMMARY] Tóm tắt nhanh
> Hàm chi phí gán một con số cho mỗi lựa chọn tham số của mô hình. Bề mặt 3D và đồ thị đồng mức giúp nhìn ra lựa chọn nào có chi phí thấp, trước khi ta tìm hiểu cách cập nhật tham số.

## 1. Tổng quan

Ở bài [Hàm chi phí: đo sai số của mô hình](./02-ham-chi-phi-do-sai-so-cua-mo-hinh.md), ta đã dùng $J(w,b)$ để đo mức độ sai lệch của mô hình hồi quy tuyến tính trên tập huấn luyện. Giờ đây ta có thể xem chi phí thay đổi ra sao khi thay đổi hai tham số $w$ và $b$. Có hai cách nhìn bổ trợ nhau: bề mặt 3D cho thấy độ cao của chi phí, còn đồ thị đồng mức nén thông tin đó xuống mặt phẳng. Cách nhìn này tạo nền tảng để hiểu vì sao gradient descent tìm cách đi về vùng thấp của hàm chi phí.

## 2. Mục tiêu học tập

- [ ] Giải thích được ý nghĩa của từng trục trong biểu diễn hàm chi phí theo hai tham số.
- [ ] So sánh được bề mặt 3D và đồ thị đồng mức khi quan sát hàm chi phí.
- [ ] Diễn giải được vì sao tâm của đường đồng mức nhỏ nhất biểu thị điểm chi phí tối thiểu.
- [ ] Vận dụng được đồ thị để nhận xét một cặp tham số có phù hợp với dữ liệu huấn luyện hay không.

## 3. Kiến thức cần chuẩn bị

Bạn nên nhớ mô hình dự đoán hồi quy tuyến tính một đặc trưng có dạng $f_{w,b}(x)=wx+b$. $x$ là đặc trưng đầu vào; $w$ là hệ số góc và $b$ là hệ số chặn. Hàm chi phí $J(w,b)$ nhận hai tham số làm đầu vào và trả về một con số thể hiện sai số trên tập huấn luyện. Chi phí thấp hơn nghĩa là mô hình khớp dữ liệu huấn luyện tốt hơn theo thước đo đã chọn, nhưng chưa tự động đảm bảo dự đoán tốt trên dữ liệu mới.

## 4. Thử đoán trước

1. Nếu giữ $b$ nguyên và chỉ thay $w$, điều gì thay đổi trên đường dự đoán của mô hình?
2. Trên một đồ thị có trục đứng là $J(w,b)$, điểm cao hơn biểu thị chi phí lớn hơn hay nhỏ hơn?
3. Vì sao đường đồng mức có thể giúp đọc đồ thị chi phí dù ta không nhìn thấy độ cao?

## 5. Kiến thức cốt lõi

### 5.1. Từ mô hình đến không gian tham số

Trong hồi quy tuyến tính, mô hình $f_{w,b}(x)=wx+b$ tạo dự đoán từ đầu vào $x$. Hai tham số $w$ và $b$ quyết định đường thẳng dự đoán nghiêng thế nào và cắt trục tung ở đâu. Khi ta đánh giá mô hình trên cùng một tập dữ liệu, mỗi cặp $(w,b)$ sẽ tạo ra một giá trị chi phí $J(w,b)$.

Có thể hình dung mỗi lựa chọn tham số là một vị trí trên mặt phẳng. Trục ngang biểu diễn $w$, trục dọc biểu diễn $b$. Nhưng chỉ mặt phẳng tham số chưa cho biết mô hình tốt hay chưa; cần thêm chiều thứ ba là giá trị chi phí. Vì thế hàm chi phí trở thành một bề mặt trên hệ trục $(w,b,J)$.

### 5.2. Đọc bề mặt 3D

**Bề mặt chi phí** (cost surface) là đồ thị ba chiều của $J(w,b)$. Trục ngang là $w$, trục dọc là $b$, trục đứng là $J(w,b)$. Mỗi điểm trên bề mặt gắn với một cặp tham số $(w,b)$ và độ cao tại đó chính là chi phí tương ứng.

Với hồi quy tuyến tính và hàm chi phí bình phương trung bình thông thường, bề mặt thường có dạng chiếc bát trơn. Ta có thể tưởng tượng đặt một viên bi lên bề mặt: vùng cao tương ứng với chi phí lớn; vùng đáy tương ứng với chi phí nhỏ. Nếu bài toán có một cực tiểu toàn cục, đáy bát là nơi đạt giá trị chi phí thấp nhất.

Sơ đồ dưới đây cho thấy cách ánh xạ từ tham số sang chi phí:

```mermaid
flowchart LR
    A["Chọn w và b"] --> B["Tạo dự đoán wx + b"]
    B --> C["Tính sai số trên dữ liệu"]
    C --> D["Nhận giá trị J(w,b)"]
    D --> E["Đặt điểm lên bề mặt"]
```

Bề mặt trả lời câu hỏi “ở cặp tham số này, chi phí cao hay thấp?”. Tuy nhiên, khi cần theo dõi nhiều lựa chọn cùng lúc, việc nhìn một bề mặt nghiêng trong không gian có thể khó xác định các vùng bằng nhau. Đó là lý do ta dùng đồ thị đồng mức.

### 5.3. Đường đồng mức

**Đường đồng mức** (contour line) nối các vị trí $(w,b)$ có cùng một giá trị $J$. Hãy tưởng tượng cắt chiếc bát bằng các mặt phẳng nằm ngang ở những độ cao khác nhau. Giao tuyến giữa mỗi mặt phẳng ngang và bề mặt, khi chiếu xuống mặt phẳng tham số, tạo thành một đường đồng mức.

Với bề mặt dạng bát, các đường này thường là ellipse hoặc hình bầu dục. Mỗi ellipse tương ứng với một mức chi phí; các điểm khác nhau nằm trên cùng ellipse có các giá trị $w$ và $b$ khác nhau nhưng cùng giá trị $J$. Đường nhỏ hơn ở gần đáy thường biểu thị mức chi phí thấp hơn. Tâm của ellipse nhỏ nhất nằm quanh cặp tham số tối ưu, tức nơi hàm chi phí đạt cực tiểu.

| Cách biểu diễn | Trục hiển thị | Điều dễ đọc | Điều cần lưu ý |
|---|---|---|---|
| Bề mặt 3D | $w$, $b$, và $J(w,b)$ | Độ cao của chi phí tại một cặp tham số | Góc nhìn phối cảnh có thể che khuất vùng thấp |
| Đồ thị đồng mức | $w$ và $b$; các đường biểu thị mức $J$ | So sánh vị trí và khoảng cách tới vùng chi phí thấp | Cần biết mức chi phí tăng hay giảm giữa các đường |

### 5.4. Tối thiểu hóa nhìn trên đồ thị

**Tối thiểu hóa** (minimization) là tìm các tham số khiến hàm chi phí nhỏ nhất. Trên bề mặt 3D, đó là đi xuống đáy. Trên đồ thị đồng mức, đó là hướng từ các đường có chi phí cao về các vòng nhỏ hơn quanh tâm. Đồ thị không chỉ cho thấy đáp án nằm ở đâu; nó còn giúp ta hình dung quá trình tìm đáp án.

Một cặp tham số có thể nằm rất xa vùng đáy và tạo chi phí lớn. Một cặp khác nằm gần tâm và có chi phí nhỏ hơn. Nếu $J(w,b)$ gần bằng 0, mô hình khớp rất tốt với tập huấn luyện theo hàm chi phí đang dùng. Tuy vậy, “gần 0” không đồng nghĩa chắc chắn dự đoán tốt ngoài tập huấn luyện; đó là một câu hỏi đánh giá khác.

## 6. Giải thích chi tiết

Ký hiệu $J(w,b)$ chứa hai biến vì chi phí đổi theo cả hai tham số. Ta không thể chỉ xem một giá trị $J$ mà bỏ qua cặp $(w,b)$ đã tạo ra nó. Chẳng hạn, hai đường thẳng có thể có độ nghiêng khác nhau, nhưng nếu cùng tạo ra một mức sai số tổng hợp thì chúng nằm trên cùng một đường đồng mức.

Bề mặt dạng bát là trực giác hữu ích, không phải cam kết rằng mọi bài toán đều có bề mặt hoàn hảo như vậy. Với hồi quy tuyến tính một đặc trưng và hàm chi phí bình phương, dạng bề mặt thường lồi; điểm thấp nhất là cực tiểu toàn cục. Dữ liệu, hàm mất mát hoặc mô hình khác có thể tạo hình dạng phức tạp hơn. Trong bài này ta tập trung vào cách đọc hình, chưa dùng đạo hàm để tính hướng cập nhật.

> [!TIP] Đọc từng lớp
> Hãy coi mỗi đường đồng mức như một vạch độ cao trên bản đồ. Muốn giảm chi phí, ta tìm cách chuyển từ vòng có chi phí cao sang vòng có chi phí thấp hơn, tiến gần vùng trung tâm.

> [!WARNING] Chi phí không phải độ chính xác
> $J(w,b)$ đo sai số theo một công thức cụ thể trên dữ liệu đã đánh giá. Chi phí huấn luyện thấp cho biết mô hình khớp tập huấn luyện tốt, nhưng không đủ để kết luận mô hình tổng quát hóa tốt trên dữ liệu chưa thấy.

Các ellipse không nhất thiết là đường tròn. Nếu bề mặt hẹp theo một hướng và thoải theo hướng khác, các đường đồng mức sẽ kéo dài theo một trục. Khi đó, một thay đổi nhỏ ở một tham số có thể làm chi phí đổi nhiều, còn thay đổi tương tự ở tham số kia lại ít ảnh hưởng. Đây là lý do hình dạng đồng mức có thể gợi ý độ nhạy của chi phí theo từng hướng. Việc xử lý thang đo đặc trưng và hội tụ sẽ được học ở các bài sau, không cần giải quyết ở đây.

> [!NOTE] Điểm trên đường
> Một đường đồng mức là tập hợp điểm có cùng chi phí, không phải một đường mà mô hình dự đoán cho dữ liệu. Đường dự đoán $wx+b$ nằm trong không gian đầu vào và đầu ra; đường đồng mức nằm trong không gian tham số $w,b$.

## 7. Ví dụ minh họa

Giả sử ta dự đoán giá trị thuê phòng từ diện tích bằng $f_{w,b}(x)=wx+b$. Ta chưa cần biết một bộ dữ liệu cụ thể; mục tiêu là đọc hình dung về tham số.

1. Chọn một cặp $(w,b)$. Cặp đó xác định một đường dự đoán qua các giá trị đầu vào.
2. So sánh dự đoán với các giá trị thật trên tập huấn luyện rồi tính chi phí. Kết quả là một điểm có tọa độ $(w,b,J(w,b))$ trên bề mặt.
3. Thay đổi $w$ nhưng giữ $b$ cố định. Đường dự đoán đổi độ nghiêng; trên đồ thị chi phí, ta di chuyển theo hướng trục $w$. Chi phí có thể tăng hoặc giảm.
4. Thay đổi $b$ nhưng giữ $w$ cố định. Đường dự đoán dịch lên hoặc xuống; trên đồ thị chi phí, ta di chuyển theo trục $b$.
5. Nếu điểm mới thấp hơn trên bề mặt, hoặc nằm trên một đường đồng mức có chi phí thấp hơn, cặp tham số mới phù hợp tập huấn luyện hơn theo thước đo này. Nếu ta tiến vào các ellipse nhỏ hơn, ta đang tiến gần vùng tối thiểu.
6. Tại tâm ellipse nhỏ nhất, một cặp $(w,b)$ cho mức chi phí thấp nhất. Với dữ liệu thực, vị trí chính xác phụ thuộc dữ liệu và cách định nghĩa hàm chi phí.

Điều quan trọng là không thể suy ra một giá trị cụ thể của $w$ hay $b$ chỉ từ mô tả bề mặt. Hình giúp giải thích quan hệ giữa lựa chọn tham số và chi phí; để tìm tham số cụ thể cần dữ liệu và phương pháp tối ưu.

## 8. Thực hành

Hãy tự phác thảo một mặt phẳng có trục $w$ và $b$, sau đó vẽ ba ellipse đồng tâm tượng trưng cho ba mức chi phí. Ghi chú mức chi phí cao ở vòng ngoài và thấp dần về phía tâm.

- [ ] Đánh dấu một điểm P trên vòng ngoài và một điểm Q trên vòng trong.
- [ ] Nêu điểm nào có chi phí thấp hơn và giải thích dựa trên vị trí.
- [ ] Mô tả vai trò của trục đứng $J(w,b)$ nếu chuyển bản phác thảo thành bề mặt 3D.
- [ ] Viết một câu giải thích vì sao P và Q có thể tương ứng với các cặp tham số khác nhau nhưng cùng nằm trên một ellipse nếu cùng mức chi phí.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Q có chi phí thấp hơn P vì Q nằm trên vòng trong, gần vùng tối thiểu hơn. Trong bề mặt 3D, trục đứng biểu diễn giá trị chi phí của từng cặp tham số. Hai điểm khác nhau trên cùng ellipse có thể có giá trị $w$ và $b$ khác nhau nhưng cho cùng giá trị $J(w,b)$.

</details>

## 9. Những lỗi thường gặp

- **Nhầm trục tham số với trục chi phí** — $w$ và $b$ xác định vị trí trên mặt phẳng; $J(w,b)$ là độ cao hoặc mức của vị trí đó.
- **Nhầm đường đồng mức với đường dự đoán** — đường đồng mức nối các cặp tham số có cùng chi phí; đường dự đoán ánh xạ đặc trưng $x$ sang đầu ra.
- **Cho rằng mọi ellipse đều có cùng chi phí** — mỗi ellipse ứng với một mức chi phí riêng; chỉ các điểm trên cùng một ellipse mới cùng mức.
- **Nhầm chi phí huấn luyện thấp với bảo đảm tổng quát hóa** — chi phí thấp cho thấy độ khớp trên tập được đánh giá; cần dữ liệu chưa thấy để kiểm tra dự đoán mới.

## 10. Giải thích bằng lời của bạn

Hãy tự viết câu trả lời ngắn cho từng gợi ý sau:

1. Mỗi trục trong đồ thị 3D của $J(w,b)$ biểu diễn điều gì?
2. Một điểm trên bề mặt 3D gắn với những thông tin nào?
3. Vì sao các đường đồng mức thường có dạng ellipse quanh vùng tối thiểu?
4. Chi phí gần bằng 0 cho phép kết luận gì, và chưa cho phép kết luận gì?

## 11. Câu hỏi ôn tập

### Câu 1

Mô hình hồi quy tuyến tính một đặc trưng $f_{w,b}(x)=wx+b$ nhận đầu vào nào để tạo dự đoán?

A. Đặc trưng $x$  
B. Cặp $(x,y)$ làm đầu vào trực tiếp  
C. Số lượng mẫu $m$  
D. Tham số $w$ và $b$ làm đầu vào dữ liệu  

**Đáp án:** A. **Giải thích:** $x$ là đặc trưng đầu vào; $w$ và $b$ là tham số của mô hình. $y$ là giá trị mục tiêu dùng để so sánh khi đánh giá, còn $m$ là số mẫu.

### Câu 2

Trong đồ thị 3D của $J(w,b)$, mỗi điểm trên bề mặt biểu diễn điều gì?

A. Một mẫu huấn luyện và nhãn tương ứng của nó  
B. Một cặp $(w,b)$ cùng giá trị chi phí tương ứng  
C. Một giá trị dự đoán $y$ trên trục đứng  
D. Một đường đồng mức được kéo dài theo chiều cao  

**Đáp án:** B. **Giải thích:** Hai tọa độ tham số xác định vị trí, còn độ cao cho biết $J(w,b)$. Một mẫu huấn luyện không phải là một điểm tham số.

### Câu 3

Nhận định sau đúng hay sai: các điểm khác nhau trên cùng một đường đồng mức có thể dùng các giá trị $w$ và $b$ khác nhau nhưng cùng giá trị $J(w,b)$.

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đường đồng mức nối các cặp tham số có cùng mức chi phí; các cặp tham số không cần giống nhau.

### Câu 4

Trên đồ thị đồng mức dạng các ellipse quanh đáy bề mặt, vị trí nào biểu thị vùng chi phí thấp nhất?

A. Một điểm bất kỳ trên ellipse ngoài cùng  
B. Vùng tâm của ellipse nhỏ nhất  
C. Mọi điểm có cùng giá trị $w$  
D. Góc xa nhất tính từ tâm đồ thị  

**Đáp án:** B. **Giải thích:** Ellipse nhỏ nhất gần vùng đáy biểu thị mức chi phí thấp nhất. Vị trí xa tâm thường thuộc các mức cao hơn trong hình dạng chiếc bát.

### Câu 5

Chọn tất cả nhận định đúng về bề mặt 3D và đồ thị đồng mức của hàm chi phí. (chọn nhiều)

A. Trục đứng của bề mặt 3D biểu diễn $J(w,b)$.  
B. Mỗi đường đồng mức biểu diễn một mức chi phí riêng.  
C. Đường đồng mức là đường dự đoán $wx+b$ theo đầu vào $x$.  
D. Bề mặt thường được hình dung như chiếc bát trong bài toán hồi quy tuyến tính với hàm chi phí bình phương.  

**Đáp án:** A, B, D. **Giải thích:** Trục đứng là chi phí, các đường đồng mức tập hợp điểm cùng chi phí, và bề mặt thường dạng bát. Đường dự đoán thuộc không gian đặc trưng và đầu ra, không phải không gian tham số.

### Câu 6

Nếu tìm được $w$ và $b$ khiến $J(w,b)$ gần bằng 0 trên tập huấn luyện, kết luận nào phù hợp nhất?

A. Chắc chắn có lỗi trong mã vì chi phí không thể nhỏ như vậy  
B. Mô hình khớp rất tốt tập huấn luyện theo hàm chi phí đang dùng  
C. Mô hình chắc chắn dự đoán chính xác mọi dữ liệu tương lai  
D. Hai tham số không ảnh hưởng đến độ khớp của mô hình  

**Đáp án:** B. **Giải thích:** Chi phí gần 0 cho thấy sai số trên tập huấn luyện rất nhỏ theo thước đo đang dùng. Điều đó không chứng minh dự đoán trên dữ liệu chưa thấy sẽ tốt.

### Câu 7

Vì sao đồ thị đồng mức hữu ích khi đọc hàm chi phí?

**Đáp án:** Đồ thị đồng mức chiếu các mức chi phí lên mặt phẳng tham số $(w,b)$, nên người học có thể so sánh vị trí các cặp tham số và nhìn hướng tiến về vùng chi phí thấp mà không cần diễn giải phối cảnh 3D.

## 12. Tóm tắt kiến thức

- Mỗi cặp tham số $(w,b)$ tạo ra một giá trị chi phí $J(w,b)$.
- Bề mặt 3D biểu diễn $w$, $b$ và chi phí tương ứng; vùng thấp là vùng chi phí nhỏ.
- Đường đồng mức nối các cặp tham số khác nhau có cùng mức chi phí.
- Với bề mặt dạng bát, các ellipse nhỏ dần về tâm biểu thị chi phí thấp dần.
- Chi phí huấn luyện gần 0 cho thấy mô hình khớp tốt tập huấn luyện, nhưng chưa bảo đảm tổng quát hóa.

## 13. Tài liệu tham khảo

- Ghi chú học của khóa *Supervised Machine Learning: Regression and Classification* (DeepLearning.AI, Stanford Online).
- Hàm chi phí bình phương và đồ thị đồng mức.

## 14. Bài học tiếp theo

Tiếp tục với [Gradient descent: ý tưởng và công thức cập nhật](./04-gradient-descent-y-tuong-va-cong-thuc-cap-nhat.md) để tìm hiểu cách cập nhật $w$ và $b$ nhằm đi xuống vùng chi phí thấp.
