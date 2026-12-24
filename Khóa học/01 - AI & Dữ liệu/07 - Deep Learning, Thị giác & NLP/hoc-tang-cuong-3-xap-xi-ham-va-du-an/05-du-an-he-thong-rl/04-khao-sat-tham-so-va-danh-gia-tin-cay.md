---
id: "rl3--21"
title: "Khảo sát tham số và đánh giá tin cậy"
description: "Thiết kế khảo sát tham số nhiều seed, đọc đường trung bình và khoảng tin cậy, rồi báo cáo kết quả một cách công bằng và tái lập."
order: 4
duration: 30
difficulty: advanced
language: vi
tags: ["reinforcement-learning", "function-approximation", "evaluation", "hyperparameter-search"]
objectives:
  - "Giải thích cách tổ chức quét tham số và chạy nhiều seed."
  - "So sánh đường trung bình và khoảng tin cậy khi đọc kết quả."
  - "Phân biệt đánh giá TD và Monte Carlo theo mục tiêu và giới hạn."
  - "Vận dụng quy tắc báo cáo để tránh chọn seed đẹp và tăng khả năng tái lập."
prerequisites:
  - "Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay"
assessment: true
---

# Khảo sát tham số và đánh giá tin cậy
> [!SUMMARY] Tóm tắt nhanh
> Bài học trình bày cách tìm cấu hình phù hợp mà không bị đánh lừa bởi một lần chạy may mắn. Bạn sẽ học cách tổng hợp nhiều seed, đọc độ bất định và báo cáo đủ chi tiết để người khác kiểm tra kết quả.

> [!NOTE] Bài bổ sung
> Bài này được viết thêm để phủ phần đề cương mà tài liệu khóa học chưa ghi lại.

## 1. Tổng quan

Ở bài trước, ta đã cài đặt tác nhân Expected Sarsa với mạng nơ-ron và experience replay. Một tác nhân chạy được chưa có nghĩa là cấu hình tốt hoặc kết quả đáng tin: hiệu năng còn phụ thuộc vào các siêu tham số, tính ngẫu nhiên khi khởi tạo và môi trường. Bài này đặt ra quy trình khảo sát cấu hình, chạy nhiều seed và tổng hợp kết quả trước khi kết luận. Đây là bước nối từ cài đặt tác nhân sang đánh giá hệ thống hoàn chỉnh.

## 2. Mục tiêu học tập

- [ ] Giải thích cách tổ chức quét tham số và chạy nhiều seed.
- [ ] So sánh đường trung bình và khoảng tin cậy khi đọc kết quả.
- [ ] Phân biệt đánh giá TD và Monte Carlo theo mục tiêu và giới hạn.
- [ ] Vận dụng quy tắc báo cáo để tránh chọn seed đẹp và tăng khả năng tái lập.

## 3. Kiến thức cần chuẩn bị

Đọc lại [Cài đặt tác nhân: Expected Sarsa với mạng nơ-ron và experience replay](./03-cai-dat-tac-nhan-expected-sarsa-voi-mang-no-ron-va.md). Cần nhớ tác nhân học từ dữ liệu tương tác và các siêu tham số như tốc độ học, kích thước minibatch, mức khám phá hay dung lượng replay buffer ảnh hưởng đến hành vi học. **Seed** (giá trị khởi tạo bộ sinh số ngẫu nhiên) giúp kiểm soát một phần tính ngẫu nhiên để so sánh các lần chạy; cùng seed không đảm bảo mọi thư viện hay phần cứng cho kết quả y hệt.

## 4. Thử đoán trước

1. Nếu một cấu hình đạt kết quả rất cao ở một seed nhưng thấp ở các seed khác, có nên chọn cấu hình đó?
2. Khi đường trung bình tăng, khoảng tin cậy rộng cho ta biết điều gì?
3. TD và Monte Carlo khác nhau ở cách tạo mục tiêu cập nhật nào?

## 5. Kiến thức cốt lõi

### 5.1. Quét tham số là một kế hoạch có kiểm soát

**Hyperparameter search** (quét siêu tham số) là thử các cấu hình được xác định trước để xem cấu hình nào đáp ứng mục tiêu. Ví dụ, ta có thể thay đổi tốc độ học, hệ số chiết khấu, xác suất khám phá hoặc kích thước mạng. Mỗi cấu hình nên được lưu như một bộ giá trị rõ ràng, thay vì thay đổi nhiều thứ tùy hứng giữa các lần chạy.

Khi tính toán có hạn, hãy thu hẹp phạm vi dựa trên lý do: bắt đầu với một lưới thưa, loại cấu hình rõ ràng không ổn định, rồi khảo sát kỹ vùng hứa hẹn. Nếu nhiều tham số cùng thay đổi, kết quả cho biết tổ hợp nào hiệu quả chứ không tự động cho biết tham số riêng lẻ nào gây ra khác biệt.

### 5.2. Nhiều seed đo độ nhạy với ngẫu nhiên

Một lần chạy có thể khác do khởi tạo mạng, thứ tự minibatch, hành động khám phá và trạng thái ban đầu. Chạy mỗi cấu hình qua nhiều seed tạo ra nhiều đường học và giúp nhìn thấy độ biến thiên. Quy tắc quan trọng là quyết định số lần chạy và quy trình trước khi xem kết quả; không tiếp tục chạy riêng một cấu hình cho đến khi gặp seed thuận lợi.

**Independent runs** (các lần chạy độc lập) nên có seed được ghi rõ. Trong so sánh ghép cặp, có thể dùng cùng danh sách seed cho các cấu hình để giảm nhiễu do khác biệt ngẫu nhiên ban đầu, nhưng mỗi lần chạy của mỗi cấu hình vẫn cần được khởi tạo và ghi nhận theo cùng quy ước.

### 5.3. Đọc đường trung bình cùng khoảng bất định

Một đường học thường biểu diễn phần thưởng trung bình theo episode hoặc bước môi trường. Với nhiều seed, tại mỗi mốc ta tính trung bình giữa các lần chạy; vùng quanh đường có thể biểu diễn khoảng tin cậy hoặc một thước đo phân tán khác. Cần ghi rõ vùng đó là gì, cách tính ra sao và đơn vị lấy mẫu là seed hay episode.

| Thành phần | Câu hỏi nó trả lời | Giới hạn cần nhớ |
|---|---|---|
| Đường trung bình | Cấu hình thường đạt mức nào qua các lần chạy? | Có thể che giấu một số lần chạy rất kém |
| Khoảng tin cậy | Ước lượng trung bình còn bất định đến mức nào? | Không phải bảo đảm mọi lần chạy nằm trong vùng |
| Độ phân tán giữa seed | Các lần chạy khác nhau nhiều đến đâu? | Không đồng nghĩa trực tiếp với độ bất định của trung bình |

Khoảng tin cậy không phải “vùng chứa phần lớn seed” theo định nghĩa. Chẳng hạn, khoảng tin cậy của trung bình thường hẹp hơn độ phân tán của các kết quả riêng lẻ khi có đủ mẫu. Đừng gọi dải trung bình cộng trừ độ lệch chuẩn là khoảng tin cậy nếu chưa tính theo một phương pháp suy luận thống kê phù hợp.

### 5.4. TD và Monte Carlo có mục tiêu đánh giá khác nhau

**Temporal-difference learning** (học sai phân thời gian, TD) cập nhật dựa trên phần thưởng tức thời cộng với ước lượng giá trị của trạng thái kế tiếp. **Monte Carlo** (ước lượng Monte Carlo) dùng lợi tức quan sát được sau khi episode kết thúc, hoặc một đoạn mẫu phù hợp với biến thể đang dùng. TD có thể cập nhật sớm và thường có phương sai thấp hơn nhờ bootstrap, nhưng mục tiêu phụ thuộc vào ước lượng hiện tại và có thể chịu sai lệch do xấp xỉ. Monte Carlo tránh bootstrap trong mục tiêu lợi tức đầy đủ nhưng phải đợi dữ liệu kết thúc episode và thường có phương sai cao hơn.

Khi so sánh hai cách, phải làm rõ đang so sánh mục tiêu cập nhật, ước lượng giá trị hay hiệu năng chính sách cuối cùng. Không nên kết luận thuật toán nào “tốt hơn” từ một đường hoặc một seed. Nếu bài toán có episode rất dài hoặc liên tục, Monte Carlo đầy đủ có thể không tiện; lựa chọn cửa sổ hay cắt đoạn làm thay đổi mục tiêu cần đánh giá.

### 5.5. Quy trình khảo sát và báo cáo

Sơ đồ sau cho thấy một vòng đánh giá gọn:

```mermaid
flowchart LR
    A["Chọn chỉ số và phạm vi"] --> B["Liệt kê cấu hình"]
    B --> C["Chạy từng cấu hình qua nhiều seed"]
    C --> D["Tổng hợp đường và độ bất định"]
    D --> E["Chọn cấu hình theo quy tắc định trước"]
    E --> F["Đánh giá cuối và báo cáo"]
```

Báo cáo cần nêu môi trường và cách đặt episode, thuật toán và biểu diễn mạng, các siêu tham số đã khảo sát, seed, số lần chạy, chỉ số đánh giá, cách tổng hợp, cùng phiên bản mã hoặc thay đổi liên quan. Nếu có ngân sách tương tác giới hạn, cũng cần nêu số bước môi trường được cấp cho mỗi cấu hình. Hãy phân biệt dữ liệu dùng để lựa chọn cấu hình với dữ liệu dùng để đánh giá cấu hình đã chọn.

## 6. Giải thích chi tiết

### Vì sao phải định trước quy tắc chọn?

Nếu xem nhiều cấu hình rồi chỉ báo cáo cấu hình có biểu đồ đẹp nhất, kết quả được chọn sẽ có xu hướng lạc quan. Ngay cả khi các cấu hình có hiệu năng thực tương tự, cấu hình được chọn có thể chỉ thắng do nhiễu. Đây là một dạng thiên lệch lựa chọn. Một quy trình tốt xác định trước chỉ số chính, ngân sách chạy, quy tắc chọn và tiêu chí dừng.

Có thể dùng tập seed hoặc giai đoạn dành cho lựa chọn, sau đó đánh giá cấu hình đã chọn trên seed chưa dùng. Tập đánh giá không nên được dùng đi dùng lại để điều chỉnh tham số; nếu có điều chỉnh, nó đã trở thành một phần của quá trình lựa chọn. Với ngân sách nhỏ, hãy báo cáo rõ giới hạn và tránh diễn giải quá mạnh.

> [!WARNING] Tránh seed đẹp
> Không chọn seed vì kết quả của nó cao, rồi trình bày nó như kết quả đại diện. Báo cáo toàn bộ seed theo quy trình đã định, hoặc nêu rõ mọi lần chạy bị loại cùng lý do có thể kiểm chứng.

### Khoảng tin cậy không phải giấy chứng nhận

Khoảng tin cậy mô tả bất định của một đại lượng ước lượng dưới một quy trình lấy mẫu và giả định cụ thể. Nó không nói rằng thuật toán sẽ luôn đạt kết quả trong dải đó, cũng không khắc phục được thiết kế thí nghiệm thiên lệch. Các episode trong cùng một lần chạy thường phụ thuộc lẫn nhau; xem chúng như hàng nghìn mẫu độc lập có thể làm khoảng bất định nhỏ giả tạo. Với đánh giá RL, đơn vị độc lập thường hợp lý hơn là seed hoặc lần chạy, và cần ghi rõ cách tổng hợp.

Đường trung bình theo thời gian cũng cần được xử lý cẩn thận. Nếu làm mượt, cửa sổ làm mượt và cách xử lý đầu đường có thể che dao động; hãy giữ dữ liệu thô để kiểm tra và công khai lựa chọn hiển thị. So sánh nên dùng cùng quy tắc tính chỉ số và cùng ngân sách tương tác.

> [!TIP] Ghi rõ đơn vị
> Trên biểu đồ, ghi trục ngang là episode hay bước môi trường, trục dọc là đại lượng nào, đường là trung bình của gì và dải thể hiện độ bất định nào. Một biểu đồ có chú giải rõ thường ngăn được nhiều kết luận sai.

### So sánh TD và Monte Carlo công bằng

Nếu mục tiêu là so sánh hai biến thể học, giữ cố định những yếu tố không thuộc câu hỏi nghiên cứu: môi trường, ngân sách tương tác, cách đánh giá chính sách và quy tắc seed. TD có thể tận dụng bootstrap để học liên tục; Monte Carlo cần lợi tức và do đó có thể chịu biến động lớn hơn giữa episode. Nhưng không có kết luận tổng quát rằng một cách luôn thắng. Kết quả phụ thuộc bài toán, biểu diễn, chính sách hành vi và cách xử lý episode.

Khi đánh giá chính sách, có thể chạy policy trong chế độ đánh giá tách khỏi cập nhật và ghi phần thưởng hoặc lợi tức. Nếu chính sách vẫn khám phá ngẫu nhiên, cần nêu điều đó; nếu dùng chính sách greedy hoặc cách đánh giá khác, cũng cần nói rõ. Mục tiêu học và phép đo hiệu năng là hai thứ liên quan nhưng không đồng nhất.

### Tái lập không chỉ là lưu seed

Để người khác kiểm tra, cần lưu cấu hình đầy đủ, mã, phiên bản phụ thuộc đáng kể, cách khởi tạo môi trường, điều kiện dừng và dữ liệu đánh giá. Seed chỉ kiểm soát một nguồn ngẫu nhiên; phần cứng, thư viện, tính toán song song hay chi tiết môi trường có thể làm kết quả lệch. Vì vậy, mục tiêu hợp lý là tái lập quy trình và xu hướng, đồng thời báo cáo giới hạn tái lập bit-for-bit nếu có.

## 7. Ví dụ minh họa

Giả sử một nhóm xây dựng tác nhân Expected Sarsa cho môi trường giao hàng mô phỏng. Họ muốn chọn giữa vài tốc độ học và mức khám phá, nhưng không muốn một lần chạy may mắn quyết định cấu hình.

1. **Định nghĩa câu hỏi và chỉ số.** Nhóm chọn hiệu năng là phần thưởng trung bình trong giai đoạn đánh giá sau khi huấn luyện, đồng thời theo dõi đường học để biết tốc độ tiến bộ. Đây là lựa chọn thiết kế của ví dụ, không phải một ngưỡng số liệu phổ quát.
2. **Liệt kê cấu hình trước.** Mỗi cấu hình là một bộ giá trị cụ thể; các yếu tố khác như kiến trúc mạng, replay buffer và ngân sách tương tác được giữ cố định. Như vậy, khác biệt quan sát được gắn với các tham số đang khảo sát hơn.
3. **Chạy nhiều seed.** Mỗi cấu hình được chạy qua cùng danh sách seed đã định. Nhóm lưu kết quả từng lần, không bỏ lần thấp chỉ vì nó làm biểu đồ xấu.
4. **Tổng hợp.** Ở mỗi mốc huấn luyện, nhóm tính trung bình qua các seed và tạo dải bất định theo phương pháp đã chọn. Họ ghi rõ đó là khoảng tin cậy của trung bình, không gọi nó là phạm vi của mọi lần chạy.
5. **Chọn rồi đánh giá.** Nhóm dùng quy tắc chọn đã công bố để chọn cấu hình. Sau đó họ kiểm tra cấu hình đó trên seed đánh giá chưa dùng, nếu ngân sách cho phép, và báo cáo riêng kết quả lựa chọn với kết quả đánh giá.
6. **Viết kết luận có giới hạn.** Nếu trung bình cao nhưng dải rộng, họ mô tả hiệu năng trung bình tốt nhưng kết quả nhạy với seed. Họ không tuyên bố cấu hình ổn định chỉ dựa trên đường trung bình.

Lý do của quy trình là tách việc tìm cấu hình khỏi việc ước lượng hiệu năng cuối. Nó không loại bỏ hoàn toàn bất định, nhưng làm cho quyết định có thể kiểm tra và giảm động cơ chọn kết quả đẹp sau khi đã nhìn thấy dữ liệu.

## 8. Thực hành

Bạn có hai cấu hình của cùng một tác nhân, A và B, được chạy qua nhiều seed. A có đường trung bình cao hơn trong phần lớn quá trình, nhưng dải biến thiên rộng; B có đường thấp hơn một chút và các lần chạy gần nhau hơn. Hãy viết một kế hoạch ngắn để chọn cấu hình và báo cáo kết quả mà không dựa vào một seed đẹp.

- [ ] Nêu chỉ số chính và giai đoạn dùng để tính chỉ số.
- [ ] Mô tả cách cố định ngân sách, seed và yếu tố giữ nguyên giữa A và B.
- [ ] Nêu cách trình bày trung bình cùng dải bất định và ghi rõ đơn vị lấy mẫu.
- [ ] Tách quy trình chọn cấu hình khỏi đánh giá cuối, hoặc giải thích giới hạn nếu không có ngân sách tách riêng.
- [ ] Nêu ít nhất ba thông tin sẽ đưa vào báo cáo.

<details><summary>Xem lời giải sau khi đã tự làm</summary>

Một kế hoạch hợp lý là định trước chỉ số hiệu năng trong giai đoạn đánh giá, cùng ngân sách tương tác và danh sách seed. Giữ nguyên môi trường, kiến trúc và quy trình đánh giá; chạy cả A và B qua các seed theo cùng quy ước và lưu từng kết quả. Trình bày đường trung bình theo seed cùng dải bất định đã nêu phương pháp, đồng thời giữ kết quả từng seed để thấy độ phân tán. Chọn cấu hình theo quy tắc định trước, không lấy seed cao nhất. Nếu có ngân sách, đánh giá cấu hình đã chọn trên seed chưa dùng; nếu không, nêu rõ kết quả vừa dùng để chọn vừa dùng để ước lượng nên có thể lạc quan. Báo cáo cấu hình, seed và số lần chạy, ngân sách, chỉ số, cách tính dải, môi trường và phiên bản mã.

</details>

## 9. Những lỗi thường gặp

- **Nhầm đường trung bình với kết quả của một lần chạy** — đường trung bình gộp nhiều seed tại từng mốc; một lần chạy là một quỹ đạo riêng.
- **Nhầm khoảng tin cậy với phạm vi của mọi seed** — khoảng tin cậy mô tả bất định của đại lượng ước lượng theo phương pháp đã chọn, không bao phủ mặc định mọi lần chạy.
- **Nhầm chọn cấu hình với đánh giá cuối** — chọn cấu hình dùng dữ liệu để ra quyết định; đánh giá cuối nên dùng dữ liệu chưa tham gia quyết định nếu có thể.
- **Nhầm TD với Monte Carlo là hai phép đo hiệu năng** — đây là cách tạo mục tiêu học khác nhau; hiệu năng chính sách vẫn cần phép đánh giá được định nghĩa riêng.

## 10. Giải thích bằng lời của bạn

1. Vì sao một seed cao không đủ để chứng minh cấu hình tốt?
2. Dải quanh đường trung bình của bạn biểu diễn đại lượng nào, và lấy seed hay episode làm đơn vị?
3. Mục tiêu cập nhật của TD khác Monte Carlo ở đâu?
4. Bạn sẽ ghi những chi tiết nào để người khác có thể lặp lại quy trình đánh giá?

## 11. Câu hỏi ôn tập

### Câu 1

Mục đích chính của việc chạy nhiều seed cho cùng một cấu hình là gì?

A. Đo mức nhạy của kết quả với tính ngẫu nhiên giữa các lần chạy  
B. Làm cho mạng nơ-ron có nhiều tham số hơn  
C. Loại bỏ nhu cầu định nghĩa chỉ số đánh giá  
D. Bảo đảm mọi lần chạy cho cùng một chính sách  

**Đáp án:** A. **Giải thích:** Các seed khác nhau giúp quan sát biến thiên do ngẫu nhiên; chúng không làm tăng kích thước mạng, thay thế chỉ số hay bảo đảm kết quả giống hệt.

### Câu 2

Một nhóm chọn cấu hình có seed đạt phần thưởng cao nhất rồi báo cáo seed đó như kết quả đại diện. Rủi ro chính là gì?

A. Dùng quá ít tham số trong mạng  
B. Kết luận bị lạc quan do chọn kết quả thuận lợi sau khi quan sát  
C. Monte Carlo luôn có phương sai bằng không  
D. Đường trung bình trở nên không thể tính  

**Đáp án:** B. **Giải thích:** Chọn seed cao nhất tạo thiên lệch lựa chọn và che khuất các lần chạy khác.

### Câu 3

Một dải quanh đường trung bình được gọi là khoảng tin cậy. Phát biểu nào đúng nhất?

A. Nó luôn chứa mọi kết quả của từng seed  
B. Nó chứng minh chính sách sẽ không suy giảm  
C. Cần nêu phương pháp tính và đại lượng mà dải mô tả  
D. Nó có thể thay thế việc lưu kết quả từng lần chạy  

**Đáp án:** C. **Giải thích:** Ý nghĩa của dải phụ thuộc vào cách tính và đại lượng ước lượng; nó không phải vùng bao phủ mọi seed hay bảo đảm tương lai.

### Câu 4

Trong thiết kế đánh giá, lựa chọn nào là một ví dụ về tách lựa chọn cấu hình khỏi đánh giá cuối? (chọn một)

A. Dùng seed cao nhất cho cả hai mục đích  
B. Đổi chỉ số sau khi xem kết quả rồi chọn cấu hình  
C. Chỉ lưu đường đã làm mượt của cấu hình thắng  
D. Chọn trên một tập seed rồi đánh giá cấu hình đã chọn trên seed chưa dùng  

**Đáp án:** D. **Giải thích:** Seed chưa dùng giúp đánh giá cấu hình sau khi lựa chọn mà ít bị ảnh hưởng bởi việc đã xem kết quả trước đó.

### Câu 5

Chọn tất cả nhận định đúng về TD và Monte Carlo. (chọn nhiều)

A. TD dùng mục tiêu có thể gồm ước lượng giá trị của trạng thái kế tiếp  
B. Monte Carlo với lợi tức episode đầy đủ cần chờ episode kết thúc để có mục tiêu hoàn chỉnh  
C. TD luôn có hiệu năng chính sách cao hơn Monte Carlo  
D. Monte Carlo đầy đủ dùng lợi tức quan sát thay cho bootstrap trong mục tiêu đó  

**Đáp án:** A, B, D. **Giải thích:** TD bootstrap từ ước lượng kế tiếp; Monte Carlo đầy đủ cần lợi tức sau episode và không bootstrap trong mục tiêu lợi tức đó. Không cách nào luôn có hiệu năng chính sách cao hơn trong mọi bài toán.

### Câu 6

Đúng hay sai: cùng một seed bảo đảm kết quả giống hệt giữa mọi phần cứng, thư viện và cách thực thi.

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Seed kiểm soát một phần ngẫu nhiên, nhưng khác biệt phần mềm, phần cứng và thực thi có thể làm kết quả thay đổi.

### Câu 7

Vì sao nên giữ riêng kết quả từng seed khi đã có đường trung bình và dải bất định?

**Đáp án:** Kết quả từng seed cho thấy mức biến thiên và các lần chạy bất thường mà đường trung bình có thể che khuất. Chúng cũng cho phép kiểm tra lại cách tổng hợp và phát hiện lỗi đánh giá.

## 12. Tóm tắt kiến thức

- Quét tham số cần có danh sách cấu hình, chỉ số và ngân sách được xác định rõ.
- Nhiều seed cho biết kết quả nhạy ra sao với tính ngẫu nhiên; không được chỉ chọn seed đẹp.
- Đường trung bình và khoảng tin cậy trả lời những câu hỏi khác nhau; cần ghi rõ phương pháp và đơn vị lấy mẫu.
- TD bootstrap từ ước lượng giá trị, còn Monte Carlo dùng lợi tức quan sát; mục tiêu học không đồng nhất với phép đo hiệu năng chính sách.
- Báo cáo đủ môi trường, cấu hình, seed, ngân sách, chỉ số và cách tổng hợp để người khác kiểm tra quy trình.

## 13. Tài liệu tham khảo

- Học tăng cường 3: Xấp xỉ hàm, policy gradient và dự án
- *Reinforcement Learning: An Introduction* — Richard S. Sutton và Andrew G. Barto
- Đánh giá thực nghiệm trong học tăng cường: quét siêu tham số, nhiều seed và khoảng tin cậy

## 14. Bài học tiếp theo

Tiếp tục với [Ôn tập: Dự án: hệ thống học tăng cường hoàn chỉnh](./05-on-tap-du-an-he-thong-hoc-tang-cuong-hoan-chinh.md) để kết nối mô hình hóa MDP, lựa chọn thuật toán, cài đặt tác nhân và đánh giá thành một quy trình dự án hoàn chỉnh.
