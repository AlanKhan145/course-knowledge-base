---
id: dinh-duong-003-nen-tang-thuc-don
title: "003 — Nền tảng xây dựng chế độ ăn và thực đơn"
description: "Tính nhu cầu năng lượng, phân bổ macronutrient, chọn thực phẩm, thiết kế thực đơn và kiểm tra sai số trước khi áp dụng."
order: 3
difficulty: beginner
language: vi
tags: [dinh-duong, TDEE, BMR, macronutrient, giam-mo, tang-co, meal-planning]
objectives:
  - Giải thích và tính được BMR, TDEE bằng các công thức phổ biến.
  - Xác định mức calorie cho ba mục tiêu giảm mỡ, duy trì và tăng cơ.
  - Tính và kiểm tra protein, carbohydrate, chất béo theo quy tắc 4–4–9.
  - Thiết kế một ngày ăn và điều chỉnh thực đơn theo điều kiện cá nhân.
  - Nhận diện lỗi quy đổi trọng lượng sống/chín và số liệu dinh dưỡng không nhất quán.
assessment: true
---

# 003 — Nền tảng xây dựng chế độ ăn và thực đơn

> [!SUMMARY] Tóm tắt bài học
> Một thực đơn có cơ sở không bắt đầu bằng việc chọn món “ăn kiêng”, mà bắt đầu bằng **ước tính nhu cầu năng lượng**, xác định **mục tiêu**, phân chia **protein – carbohydrate – chất béo**, rồi mới lựa chọn thực phẩm và lịch ăn. Bài học hướng dẫn toàn bộ quy trình, kèm sơ đồ, biểu đồ, ví dụ tính từng bước và bộ câu hỏi kiểm tra cuối bài.

![Người lập kế hoạch bữa ăn với các loại thực phẩm](https://images.pexels.com/photos/8844383/pexels-photo-8844383.jpeg?auto=compress&cs=tinysrgb&w=1600 "Lập kế hoạch bữa ăn")

*Ảnh: [Yaroslav Shuraev / Pexels](https://www.pexels.com/photo/a-woman-making-a-meal-plan-8844383/).*

> [!NOTE]
> Các hệ số giảm mỡ 20%, tăng cơ 10%, khoảng macronutrient và liều thực phẩm bổ sung trong bài được trình bày như **phương pháp và số liệu của học liệu khóa học**, không phải chỉ định dùng cho mọi người. Các lưu ý y khoa và tài liệu kiểm chứng độc lập được nêu riêng ở cuối bài.

---

## 1. Tổng quan: Một thực đơn cần giải quyết những gì?

Hai người ăn cùng một món mỗi ngày chưa chắc đạt cùng kết quả. Một người ngồi văn phòng và một người lao động thể lực có thể tiêu hao năng lượng rất khác nhau; người muốn giảm mỡ và người muốn tăng cơ cũng cần điều chỉnh tổng năng lượng theo những hướng khác nhau. Vì vậy, tên món ăn không quyết định hiệu quả của một chế độ ăn.

Một kế hoạch có thể áp dụng cần trả lời năm câu hỏi: (1) cơ thể tiêu hao khoảng bao nhiêu năng lượng; (2) mục tiêu cần ăn nhiều hơn hay ít hơn mức đó; (3) năng lượng đến từ các nhóm chất nào; (4) chọn thực phẩm và phân chia bữa ra sao; và (5) theo dõi những gì để điều chỉnh.

| Thuật ngữ | Ý nghĩa thực hành |
|---|---|
| **Calorie/kcal** | Đơn vị theo dõi năng lượng trong thực phẩm và tiêu hao |
| **BMR** | Năng lượng nền khi cơ thể nghỉ ngơi trong điều kiện chuẩn |
| **TDEE** | Tổng năng lượng tiêu hao ước tính trong cả ngày |
| **Macronutrient (macro)** | Ba nhóm chất đa lượng: protein, carbohydrate, fat |
| **Calorie deficit** | Ăn ít năng lượng hơn mức tiêu hao |
| **Calorie surplus** | Ăn nhiều năng lượng hơn mức tiêu hao |
| **Maintenance** | Mức nạp xấp xỉ mức tiêu hao |

## 2. Mục tiêu học tập và tự kiểm tra trước khi học

Sau bài học, bạn có thể:

- [ ] Phân biệt BMR, TDEE, TEF, NEAT và TEA bằng ví dụ thực tế.
- [ ] Chọn công thức BMR và hệ số hoạt động thích hợp để tính TDEE ước tính.
- [ ] Tính lượng kcal theo mục tiêu giảm mỡ, duy trì hoặc tăng cơ.
- [ ] Phân bổ macro và phát hiện tổng kcal không khớp với quy tắc 4–4–9.
- [ ] Thiết kế bữa ăn linh hoạt, có nguồn protein, carbohydrate, fat và rau.
- [ ] Phân biệt số liệu nguyên liệu sống với thực phẩm đã nấu chín.
- [ ] Nhận biết vai trò, giới hạn và lưu ý an toàn của thực phẩm bổ sung.

**Thử đoán trước khi đọc:** Nếu cùng ăn 2.000 kcal, người có TDEE 2.600 kcal và người có TDEE 1.700 kcal sẽ có cùng xu hướng cân nặng không? Và 100 g gạo sống có thể ghi nhật ký như 100 g cơm chín không? Hãy giữ lại câu trả lời để tự đối chiếu ở cuối bài.

## 3. Sơ đồ tổng thể: Từ thông tin cá nhân đến thực đơn

```mermaid
flowchart TD
    A["Thông tin đầu vào<br/>tuổi · chiều cao · cân nặng · mức vận động"]
    B["Ước tính BMR"]
    C["Ước tính TDEE"]
    D{"Mục tiêu"}
    E["Giảm mỡ<br/>tham chiếu: 80% TDEE"]
    F["Duy trì<br/>tham chiếu: 100% TDEE"]
    G["Tăng cơ<br/>tham chiếu: 110% TDEE"]
    H["Chọn protein"]
    I["Chọn fat"]
    J["Tính carbohydrate từ kcal còn lại"]
    K["Chọn thực phẩm · chia bữa · kiểm tra khẩu phần"]
    L["Theo dõi 2–3 tuần và điều chỉnh"]
    A --> B --> C --> D
    D --> E --> H
    D --> F --> H
    D --> G --> H
    H --> I --> J --> K --> L
    L -. "Phản hồi thực tế" .-> C
    classDef main fill:#e9f3ff,stroke:#397ab9,color:#1c3553
    classDef goal fill:#fff3df,stroke:#c7822a,color:#653b14
    class A,B,C,H,I,J,K,L main
    class D,E,F,G goal
```

Sơ đồ có **mũi tên phản hồi** vì kết quả tính toán ban đầu chỉ là ước tính. Sau vài tuần theo dõi có hệ thống, cần xem xét lượng ăn thực tế, mức vận động và xu hướng cân nặng trước khi điều chỉnh kế hoạch.

## 4. Năng lượng: Phân biệt BMR và TDEE

### 4.1. Bốn thành phần chính của tiêu hao năng lượng

**TDEE (Total Daily Energy Expenditure)** là tổng năng lượng tiêu hao trong một ngày. Để hình dung TDEE, có thể chia thành các phần sau:

| Thành phần | Tên tiếng Anh | Đặc điểm | Ví dụ |
|---|---|---|---|
| **BMR** | Basal Metabolic Rate | Năng lượng cần cho các chức năng sống khi nghỉ ngơi trong điều kiện chuẩn | Tim đập, hô hấp, duy trì thân nhiệt |
| **TEF** | Thermic Effect of Food | Năng lượng tiêu hao cho quá trình xử lý thức ăn | Tiêu hóa và hấp thu thức ăn |
| **NEAT** | Non-Exercise Activity Thermogenesis | Hoạt động không được xem là buổi tập có chủ đích | Đi lại, đứng, dọn nhà |
| **TEA** | Thermic Effect of Activity | Hoạt động thể chất, đặc biệt là tập luyện | Chạy bộ, tập tạ, bơi |

$$
\mathrm{TDEE}\approx\mathrm{BMR}+\mathrm{TEF}+\mathrm{NEAT}+\mathrm{TEA}
$$

Đây là cách **mô tả khái niệm**, còn cách tính nhanh ở phần tiếp theo sẽ gom ảnh hưởng của vận động và một số yếu tố khác vào một **hệ số hoạt động**. Không cộng từng thành phần vào công thức hệ số một lần nữa vì sẽ dễ tính trùng.

### 4.2. Ba công thức ước tính BMR

Đặt $W$ là cân nặng (kg), $H$ là chiều cao (cm), $A$ là tuổi (năm) và $L$ là khối lượng cơ thể không chứa mỡ (kg).

**Harris–Benedict (các hệ số được sử dụng trong khóa học):**

$$
\begin{aligned}
\mathrm{BMR}_{\text{nam}}&=66+13{,}7W+5H-6{,}8A\\
\mathrm{BMR}_{\text{nữ}}&=655+9{,}6W+1{,}8H-4{,}7A
\end{aligned}
$$

**Mifflin–St Jeor:**

$$
\begin{aligned}
\mathrm{BMR}_{\text{nam}}&=10W+6{,}25H-5A+5\\
\mathrm{BMR}_{\text{nữ}}&=10W+6{,}25H-5A-161
\end{aligned}
$$

**Katch–McArdle** (khi có ước tính phần trăm mỡ cơ thể):

$$
L=W\times\frac{100-\%\text{mỡ}}{100}
$$

$$
\mathrm{BMR}=370+21{,}6L
$$

> [!TIP] Chọn công thức
> Nếu chỉ có tuổi, chiều cao và cân nặng, có thể bắt đầu bằng **Mifflin–St Jeor**. Nếu biết phần trăm mỡ cơ thể với độ tin cậy phù hợp, có thể tham khảo thêm **Katch–McArdle**. Các công thức là mô hình ước tính, không phải phép đo chuyển hóa trực tiếp. Các hằng số nam/nữ ở đây là biến đầu vào của mô hình, không nói lên toàn bộ nhu cầu dinh dưỡng của từng cá nhân.

### 4.3. Hệ số hoạt động và phép tính TDEE

$$
\mathrm{TDEE}=\mathrm{BMR}\times k_{\text{hoạt động}}
$$

| Mức vận động | Mô tả tham chiếu | $k$ |
|---|---|---:|
| Ít vận động | Ít tập, chủ yếu ngồi | 1,200 |
| Nhẹ | Tập nhẹ 1–3 ngày/tuần | 1,375 |
| Vừa | Tập vừa 3–5 ngày/tuần | 1,550 |
| Cao | Tập nặng 6–7 ngày/tuần | 1,725 |
| Rất cao | Lao động thể lực nặng hoặc tập 2 lần/ngày | 1,900 |

Tần suất tập chỉ là **gợi ý**, không thể hiện hết mức đi lại, cường độ tập và vận động ngoài buổi tập. Người tập tạ một giờ nhưng ngồi cả ngày có thể tiêu hao ít hơn người thường xuyên đi bộ hoặc làm việc chân tay.

### 4.4. Ví dụ tính BMR → TDEE

Xét một người nam **25 tuổi, 70 kg, 175 cm**, vận động mức vừa. Dùng Mifflin–St Jeor:

$$
\begin{aligned}
\mathrm{BMR}&=10\times70+6{,}25\times175-5\times25+5\\
&=1.673{,}75\ \mathrm{kcal/ngày}
\end{aligned}
$$

$$
\mathrm{TDEE}=1.673{,}75\times1{,}55\approx2.594\ \mathrm{kcal/ngày}
$$

**Biểu đồ 1 — TDEE ước tính của cùng một người khi thay đổi hệ số hoạt động:**

```mermaid
xychart-beta
    title "TDEE theo mức hoạt động (BMR 1.673,75 kcal)"
    x-axis ["It", "Nhe", "Vua", "Cao", "Rat cao"]
    y-axis "kcal/ngày" 0 --> 3500
    bar [2009, 2301, 2594, 2887, 3180]
```

*Các nhãn biểu đồ được viết không dấu để tăng tương thích giữa các phiên bản Mermaid. Các giá trị đã làm tròn đến kcal gần nhất; chúng không phải số đo thực nghiệm.*

> [!NOTE] Điểm cần hiểu từ biểu đồ
> Cùng một người, chỉ thay giả định về mức hoạt động đã làm TDEE dao động từ khoảng **2.009 đến 3.180 kcal**. Vì vậy, chọn hệ số hoạt động sai có thể dẫn đến sai lệch lớn hơn việc làm tròn một vài kcal trong bữa ăn.

## 5. Chọn lượng calorie theo mục tiêu

**Calorie duy trì** là mức năng lượng nạp vào gần với năng lượng tiêu hao. Khi có thâm hụt trong thời gian đủ dài, cân nặng thường có xu hướng giảm; khi có thặng dư, cân nặng có thể tăng. Những thay đổi ngắn hạn trên cân còn chịu ảnh hưởng của nước, glycogen và khối lượng thức ăn trong đường tiêu hóa.

Trong phương pháp của khóa học, mức khởi đầu được tính như sau:

$$
\begin{aligned}
C_{\text{giảm mỡ}}&=\mathrm{TDEE}\times0{,}8\\
C_{\text{duy trì}}&\approx\mathrm{TDEE}\\
C_{\text{tăng cơ}}&=\mathrm{TDEE}\times1{,}1
\end{aligned}
$$

| Mục tiêu | Thay đổi so với TDEE | Ví dụ TDEE = 2.500 kcal |
|---|---:|---:|
| Giảm mỡ | −20% | **2.000 kcal/ngày** |
| Duy trì | 0% | **2.500 kcal/ngày** |
| Tăng cơ | +10% | **2.750 kcal/ngày** |

**Biểu đồ 2 — Ba mức năng lượng của cùng một trường hợp giả định:**

```mermaid
xychart-beta
    title "Mức nạp mục tiêu khi TDEE = 2.500 kcal"
    x-axis ["Giam mo", "Duy tri", "Tang co"]
    y-axis "kcal/ngày" 0 --> 3000
    bar [2000, 2500, 2750]
```

Giảm mỡ không đồng nghĩa với bỏ hoàn toàn carbohydrate hoặc fat; tăng cơ cũng không đồng nghĩa với ăn không giới hạn. Hai mục tiêu đều cần tổng năng lượng, lượng protein và khả năng duy trì kế hoạch phù hợp.

> [!WARNING]
> Mức −20% và +10% là **mốc tham khảo của khóa học**. Không tự động áp dụng cho trẻ em, người đang mang thai/cho con bú, người có bệnh lý, người có tiền sử rối loạn ăn uống hoặc người cần chế độ dinh dưỡng điều trị. Tốc độ giảm **1–2 pound/tuần** được nêu trong học liệu giảm mỡ không phải kết quả bảo đảm cho tất cả mọi người.

## 6. Ba nhóm macronutrient và quy tắc 4–4–9

### 6.1. Năng lượng của protein, carbohydrate và fat

| Nhóm chất | Vai trò dễ nhớ | Năng lượng quy ước |
|---|---|---:|
| **Protein (chất đạm)** | Xây dựng, sửa chữa mô và cung cấp amino acid | **4 kcal/g** |
| **Carbohydrate (chất bột đường)** | Nguồn năng lượng quan trọng, nhất là cho hoạt động thể lực | **4 kcal/g** |
| **Fat (chất béo)** | Cung cấp năng lượng, tham gia cấu trúc tế bào và hấp thu một số vitamin | **9 kcal/g** |

$$
C\approx4P+4C_{\text{carb}}+9F
$$

Trong đó $P$, $C_{\text{carb}}$, $F$ là số **gram**, còn $C$ là **kcal**. Đây là quy tắc kiểm tra nhanh; số trên nhãn thực phẩm đôi khi có chênh lệch do chất xơ, cách làm tròn và quy định ghi nhãn.

### 6.2. Chọn protein

Các khoảng được học liệu sử dụng:

| Bối cảnh | Lượng protein tham khảo |
|---|---:|
| Tăng cơ/tập kháng lực | **1,76–2,2 g/kg cân nặng/ngày** |
| Sức khỏe thông thường (mức trong học liệu) | **0,88–1,1 g/kg/ngày** |

Ví dụ người nặng 80 kg và chọn khoảng tăng cơ:

$$
80\times1{,}76=140{,}8\ \mathrm g,\qquad 80\times2{,}2=176\ \mathrm g
$$

Nếu thừa cân đáng kể, phần giảm mỡ của khóa học gợi ý có thể tham khảo **cân nặng mục tiêu** khi tính protein. Lựa chọn cuối vẫn cần điều chỉnh theo mức vận động và hoàn cảnh sức khỏe, thay vì dùng một phép nhân duy nhất.

### 6.3. Chọn fat và carbohydrate

Học liệu sử dụng khoảng **15–35%** tổng kcal từ fat; mức **25%** là điểm khởi đầu dễ tính trong ví dụ. Nếu tổng năng lượng là 2.000 kcal:

$$
F=\frac{2.000\times0{,}25}{9}\approx55{,}6\ \mathrm g
$$

Có hai cách nhìn về carbohydrate: khoảng tham khảo **2,2–3,85 g/kg/ngày**, hoặc phần năng lượng còn lại sau khi đã định protein và fat. Cách thứ hai thuận tiện để lập thực đơn:

$$
C_{\text{carb}}=\frac{C_{\text{mục tiêu}}-4P-9F}{4}
$$

Nếu vế phải âm, tức là lựa chọn protein và fat đã vượt tổng kcal: **phải quay lại điều chỉnh đầu vào**, không thể lập lượng carbohydrate âm.

### 6.4. Ví dụ chuẩn hóa macro cho 2.000 kcal

Chọn protein = **145 g**, fat = **55 g**:

$$
\begin{aligned}
\text{kcal từ protein}&=145\times4=580\\
\text{kcal từ fat}&=55\times9=495\\
\text{kcal còn lại cho carb}&=2.000-580-495=925\\
\text{carb chính xác}&=925/4=231{,}25\ \mathrm g
\end{aligned}
$$

| Chất | Gram | kcal | Tỷ trọng năng lượng |
|---|---:|---:|---:|
| Protein | 145 | 580 | 29,00% |
| Fat | 55 | 495 | 24,75% |
| Carbohydrate | 231,25 | 925 | 46,25% |
| **Tổng** | — | **2.000** | **100%** |

**Biểu đồ 3 — Cơ cấu năng lượng của ví dụ 2.000 kcal:**

```mermaid
pie showData
    title "Năng lượng từ ba nhóm chất (kcal)"
    "Protein" : 580
    "Fat" : 495
    "Carbohydrate" : 925
```

> [!NOTE] Vì sao có tài liệu ghi 230 g carbohydrate?
> Ví dụ trong học liệu làm tròn **495 kcal fat thành 500 kcal**, nên tính $(2.000-580-500)/4=230$ g carb. Nếu giữ đúng 55 g fat và 230 g carb, phép cộng 4–4–9 cho ra **1.995 kcal**, lệch **5 kcal**. Bảng phía trên sử dụng **231,25 g** để khớp chính xác 2.000 kcal, đồng thời giữ lại lời giải thích về cách làm tròn ban đầu.

### 6.5. Sơ đồ phân bổ macro

```mermaid
flowchart LR
    A["Calorie mục tiêu"] --> B["Protein theo g/kg"]
    B --> C["Fat theo tỷ lệ kcal"]
    C --> D["Carb = kcal còn lại / 4"]
    D --> E{"Kiểm tra 4–4–9"}
    E -- "Khớp" --> F["Chuyển thành khẩu phần"]
    E -- "Lệch hoặc carb âm" --> G["Xem lại gram và phép làm tròn"]
    G --> B
```

Trình tự này giúp tránh sai lầm phổ biến: chọn tùy ý lượng của cả ba chất rồi mới kiểm tra, để cuối cùng tổng kcal vượt xa mục tiêu.

## 7. Chọn thực phẩm và thiết kế một đĩa ăn cân đối

### 7.1. Chọn nguồn protein

Trước tiên hãy xác định **nguồn đạm** cho bữa chính: trứng, thịt nạc, ức gà, cá, hải sản, sữa và sản phẩm từ sữa, các loại đậu, đậu phụ hoặc tempeh. Một món có thể cung cấp nhiều nhóm chất cùng lúc; chẳng hạn trứng chứa cả protein lẫn fat, đậu vừa có protein vừa có carbohydrate.

### 7.2. Chọn nguồn carbohydrate

Nhóm này bao gồm gạo, yến mạch, khoai tây, khoai lang, bánh mì, mì, quinoa, ngũ cốc nguyên hạt, các loại đậu, trái cây và rau. Ưu tiên nhiều lựa chọn giàu chất xơ và vi chất thay vì chỉ nhìn vào số gram carbohydrate.

Học liệu cho phép một phần nhỏ carbohydrate đến từ bánh kẹo hay món tráng miệng nếu giúp duy trì chế độ ăn; **điều đó không có nghĩa** món nhiều đường cung cấp chất xơ, vitamin và khoáng chất tương đương rau quả hay ngũ cốc nguyên hạt.

### 7.3. Chọn nguồn fat

Fat có trong dầu ô liu, lạc, vừng, hạt điều, các loại hạt khác, quả bơ, cá béo, trứng, bơ và các sản phẩm từ sữa. Cần phân biệt nguồn chất béo chủ yếu không bão hòa (nhiều loại dầu thực vật, hạt, cá béo) với nguồn giàu chất béo bão hòa (như bơ, một số sản phẩm từ sữa và thịt). Dù thuộc nhóm nào, fat đều cung cấp **9 kcal/g**, nên khẩu phần có thể làm tổng năng lượng tăng nhanh.

### 7.4. Đưa khái niệm vào bữa cơm Việt

| Nhóm | Lựa chọn quen thuộc | Lưu ý khi quy đổi |
|---|---|---|
| Protein | Ức gà, thịt lợn nạc, trứng, cá nục, cá thu, cá basa, tôm, đậu phụ | Cân theo loại thực phẩm và tình trạng sống/chín |
| Carbohydrate | Cơm, gạo lứt, bún, phở, khoai lang, yến mạch | Không thay 100 g gạo sống bằng 100 g cơm chín |
| Fat | Dầu ăn, lạc, hạt điều, vừng, quả bơ, cá béo | Tính cả dầu dùng khi chế biến |
| Rau, quả và chất xơ | Rau muống, cải xanh, bông cải, cà rốt, bắp cải, chuối, cam | Đa dạng màu sắc, loại và cách chế biến |

**Minh họa 1 — Bữa ăn có nguồn đạm, thực phẩm chứa tinh bột và rau:**

![Bát cơm với thịt gà và rau củ](https://images.pexels.com/photos/6066052/pexels-photo-6066052.jpeg?auto=compress&cs=tinysrgb&w=1200)

*Ảnh: [Alesia Kozik / Pexels](https://www.pexels.com/photo/dinner-dish-with-rice-chicken-and-vegetables-6066052/). Ảnh minh họa cách phối hợp nhóm thực phẩm, không đại diện cho định lượng kcal cụ thể.*

**Minh họa 2 — Biểu tượng MyPlate thể hiện các nhóm thực phẩm trong một đĩa ăn:**

![Biểu tượng MyPlate với các nhóm rau, trái cây, ngũ cốc, thực phẩm giàu đạm và sữa](https://upload.wikimedia.org/wikipedia/commons/a/ad/USDA_MyPlate_green.svg)

*Nguồn: [USDA MyPlate, Wikimedia Commons — public domain](https://commons.wikimedia.org/wiki/File:USDA_MyPlate_green.svg). Hình dùng để minh họa **cấu trúc thực phẩm**, không dùng để suy ra tỷ lệ macro hay mức kcal cá nhân.*

> [!TIP] Một công thức bữa chính dễ nhớ
> **Một thực phẩm giàu protein + một nguồn carbohydrate phù hợp + rau/trái cây + một lượng chất béo được tính trong tổng ngày.** Cấu trúc này có thể biến thành cơm gà rau luộc, bún cá thêm rau, hoặc cơm đậu phụ cùng rau xào; không bắt buộc phải dùng các món ăn “kiêng” đặc biệt.

## 8. Tư duy xây dựng thực đơn giảm mỡ

Thâm hụt năng lượng là nền tảng của phương pháp giảm mỡ đang học, nhưng thực đơn còn phải đủ dễ chịu để duy trì. Nếu một kế hoạch khiến người thực hiện luôn đói, khó sinh hoạt hoặc phải bỏ nhiều nhóm thực phẩm không cần thiết, việc tuân thủ thường trở nên khó khăn.

Những thay đổi nên ưu tiên gồm: theo dõi khẩu phần hiện có, giảm dần các món dễ ăn quá mức, thay một phần đồ ngọt bằng trái cây, đưa rau và thực phẩm giàu chất xơ vào bữa chính, ăn đủ protein, và tính cả lượng dầu, sốt, đồ uống.

```mermaid
flowchart TD
    A["Muốn giảm mỡ"] --> B["Tính TDEE và chọn mức nạp ban đầu"]
    B --> C["Giữ đủ protein"]
    C --> D["Ưu tiên món tạo no<br/>rau, thực phẩm giàu nước/chất xơ"]
    D --> E["Định lượng thực phẩm giàu năng lượng<br/>dầu, hạt, sốt, đồ uống"]
    E --> F["Theo dõi xu hướng nhiều ngày"]
    F --> G{"Xu hướng có phù hợp?"}
    G -- Có --> H["Duy trì và đánh giá định kỳ"]
    G -- Không --> I["Kiểm tra nhật ký và điều chỉnh từng bước"]
    I --> F
```

Ví dụ bữa giảm mỡ: **ức gà + rau hỗn hợp + đậu + một khẩu phần cơm được cân**. Nếu đổi ức gà thành đậu phụ, cần xem lại protein và fat vì hai nguồn không có thành phần dinh dưỡng giống nhau trên cùng một khối lượng.

## 9. Tư duy xây dựng thực đơn tăng cơ

Để hỗ trợ tăng cơ, ba yếu tố trong học liệu được nhấn mạnh là **đủ tổng năng lượng, đủ protein và tập kháng lực**. Nhiều calorie hơn không đồng nghĩa chắc chắn tăng thêm cơ; thặng dư quá lớn có thể làm tăng mỡ ngoài mong muốn.

Khoảng kcal chung dành cho người mới trong học liệu là **2.400–2.800 kcal/ngày** với nam và **1.800–2.150 kcal/ngày** với nữ. Đây chỉ là ví dụ tham khảo của khóa học, **không thay thế cách tính cá nhân theo TDEE**.

Khi khó ăn đủ, có thể tăng khẩu phần bằng dầu ô liu, hạt, quả bơ, ngũ cốc hoặc đồ ăn giàu năng lượng khác. Ví dụ giáo trình ước tính **1 thìa canh dầu ô liu khoảng 120 kcal** (phụ thuộc dung tích và cách đong). Không nên tăng kcal chỉ bằng kem, chocolate hoặc món tráng miệng mà bỏ quên thực phẩm giàu vi chất.

**Phân biệt hai chiến lược bằng câu hỏi tự kiểm tra:** “Món này có giúp tôi đạt kcal và protein theo mục tiêu không?” quan trọng hơn “Món này được gọi là món giảm mỡ hay tăng cơ?”.

## 10. Chia bữa ăn và thời điểm ăn quanh buổi tập

### 10.1. Không có số bữa bắt buộc

Ba bữa hay sáu bữa có thể đều phù hợp nếu tổng năng lượng và dinh dưỡng trong ngày tương đương. Chia nhỏ bữa ăn không mặc nhiên tạo ra thay đổi lớn về tốc độ chuyển hóa. Hãy chọn số bữa theo giờ sinh hoạt, cảm giác đói và khả năng chuẩn bị thức ăn.

### 10.2. Cấu trúc lịch ăn ví dụ

| Thời điểm | Cấu trúc | Ví dụ lựa chọn |
|---|---|---|
| 07:30 — Sáng | Carb + protein + fat | Yến mạch, trứng, trái cây, hạt |
| 12:00 — Trưa | Carb + protein + rau | Cơm, cá hoặc gà, rau |
| Trước tập | Carb dễ sử dụng + protein nếu phù hợp | Chuối + sữa hoặc protein shake |
| Sau tập/chiều tối | Carb + protein | Cơm hoặc khoai, thịt/cá/đậu |
| 22:00 — Nếu cần bữa phụ | Protein + fat | Sữa chua hoặc trứng, một ít hạt |

Những mốc giờ **không phải quy định**. Chất lượng tổng khẩu phần và khả năng duy trì trong ngày vẫn quan trọng hơn việc ép ăn đúng 07:30 hoặc 22:00. Trong học liệu, nếu không kịp chuẩn bị bữa trước tập, **trái cây + protein shake** được gợi ý như một lựa chọn tiện lợi, không phải lựa chọn bắt buộc.

**Minh họa 3 — Chuẩn bị nhiều suất ăn giúp kiểm soát cấu trúc và khẩu phần:**

![Các hộp thực phẩm với cơm, thịt và rau chuẩn bị cho nhiều bữa](https://images.pexels.com/photos/30635720/pexels-photo-30635720/free-photo-of-healthy-meal-prep-containers-with-rice-and-vegetables.jpeg?auto=compress&w=1200)

*Ảnh: [Iara Melo / Pexels](https://www.pexels.com/photo/healthy-meal-prep-containers-with-rice-and-vegetables-30635720/).*

## 11. Đọc và tùy chỉnh thực đơn mẫu

### 11.1. Khung thực đơn giảm mỡ

| Bữa | Không thuần chay | Thuần chay |
|---|---|---|
| Sáng | Trứng + yến mạch + chuối | Yến mạch + chuối + protein thực vật nếu cần |
| Trưa | Gạo lứt + ức gà + salad | Gạo lứt + đậu phụ + salad |
| Trước tập | Trái cây + protein shake | Trái cây + protein thực vật |
| Tối | Gạo lứt + cá hồi + salad | Gạo lứt + đậu đỏ/đậu phụ + rau |
| Bữa phụ | Hạt + protein shake nếu cần | Hạt + protein thực vật nếu cần |

Danh sách mô tả **cấu trúc món ăn**, không khẳng định lượng cụ thể của các món sẽ khớp ngay với kcal hay protein. Khi tự lập thực đơn phải tra giá trị theo khẩu phần thực tế.

**Tổng dinh dưỡng ghi trong các mẫu giảm mỡ của học liệu:**

| Mẫu | Calorie ghi trong bảng | Carbohydrate | Fat | Protein |
|---|---:|---:|---:|---:|
| Nam I | 1.889 kcal | 204,8 g | 52,8 g | 155 g |
| Nam II | 1.969 kcal | 214,8 g | 52,8 g | 155 g |
| Nam III | 2.089 kcal | 214,8 g | 52,8 g | 165 g |
| Nữ I | 1.388 kcal | 150 g | 38,1 g | 117,1 g |
| Nữ II | 1.528 kcal | 166,5 g | 38,1 g | 117,1 g |
| Nữ III | 1.568 kcal | 166,5 g | 38,1 g | 127,1 g |
| Thuần chay nam | 2.059 kcal | 222,2 g | 44 g | 131 g |
| Thuần chay nữ | 1.480 kcal | 161,5 g | 29 g | 106,5 g |

### 11.2. Khung thực đơn tăng cơ

| Bữa | Không thuần chay | Thuần chay |
|---|---|---|
| Sáng | Trứng + bánh mì nguyên cám + quả bơ | Yến mạch + chuối + protein thực vật |
| Trưa | Gạo lứt + thịt bò + rau | Gạo lứt + đậu phụ/tempeh + rau |
| Trước tập | Táo + protein powder nếu cần | Trái cây + protein thực vật |
| Tối | Gạo lứt + ức gà + đậu đen | Gạo lứt + đậu đỏ + tempeh |
| Bữa phụ | Hạt + sữa hoặc protein powder | Hạt + protein thực vật |

**Tổng dinh dưỡng ghi trong các mẫu tăng cơ của học liệu:**

| Mẫu | Calorie ghi trong bảng | Carbohydrate | Fat | Protein |
|---|---:|---:|---:|---:|
| Nam I | 2.349 kcal | 284 g | 73 g | 142 g |
| Nam II | 2.527 kcal | 312 g | 74 g | 155 g |
| Nam III | 2.739 kcal | 350 g | 78 g | 161 g |
| Nữ I | 2.085 kcal | 274 g | 46 g | 143 g |
| Nữ II | 2.145 kcal | 277 g | 52 g | 144 g |
| Nữ III | 2.204 kcal | 279 g | 57 g | 146 g |
| Thuần chay nam | 2.924 kcal | 295 g | 80,7 g | 170 g |
| Thuần chay nữ | 1.880 kcal | 210,2 g | 41 g | 125 g |

### 11.3. Vì sao không nên chọn mẫu chỉ theo nhãn “nam/nữ”?

Một bảng được gắn nhãn nam hay nữ thực chất là một **mức kcal và cơ cấu macro mẫu**. Hãy chọn theo nhu cầu năng lượng, cân nặng, vận động, khẩu vị, khả năng mua sắm, thói quen sinh hoạt và mục tiêu. Không phải người nam nào cũng cần ăn theo mẫu 2.739 kcal; một người nữ vận động nhiều cũng không nhất thiết bị giới hạn ở mẫu thấp nhất.

Một quy tắc điều chỉnh đơn giản được trình bày trong học liệu là tăng/giảm khoảng **50 kcal cho mỗi 5 pound (~2,27 kg)** chênh lệch khi vượt ngoài khoảng trọng lượng mà mẫu dự kiến phục vụ. Tuy nhiên, việc **tính TDEE cá nhân và theo dõi kết quả** vẫn đáng tin hơn áp dụng máy móc quy tắc này.

### 11.4. Thay nguyên liệu đúng cách

- Muốn **tăng carbohydrate**: điều chỉnh cơm, khoai, yến mạch hoặc trái cây.
- Muốn **tăng protein**: điều chỉnh thịt nạc, cá, trứng, đậu phụ, đậu hoặc protein powder nếu tiện.
- Muốn **tăng kcal qua fat**: cân nhắc dầu, quả bơ hoặc hạt và tính lượng thêm vào.
- Muốn **giảm kcal**: xem lại dầu, sốt, hạt, phần tinh bột lớn và chọn nguồn protein nạc hơn, nhưng không cắt bỏ hoàn toàn nhóm chất.

**Không có quy tắc “thay 100 g thực phẩm A bằng 100 g thực phẩm B”.** Một thay thế hợp lý phải căn cứ vào kcal, protein, carbohydrate, fat và trạng thái sống/chín. Ví dụ cá thu và ức gà có hồ sơ fat khác nhau; cơm và khoai chín cũng không có cùng lượng carbohydrate trên mỗi 100 g.

## 12. Thực phẩm bổ sung: Vai trò và giới hạn

Thực phẩm bổ sung chỉ đóng vai trò **bổ trợ**; chúng không thay thế năng lượng, protein từ thực phẩm, tập luyện, ngủ nghỉ và việc theo dõi. Dưới đây là các con số được nêu trong học liệu, kèm lưu ý để tránh hiểu chúng như đơn thuốc.

| Sản phẩm | Mức được học liệu nêu | Mục đích được giới thiệu | Điểm cần lưu ý |
|---|---|---|---|
| **Creatine** | 3–5 g/ngày; nhiều thực đơn dùng 5 g | Hỗ trợ khả năng thực hiện hoạt động cường độ cao | Không phải điều kiện bắt buộc để tăng cơ |
| **Protein powder** | Theo phần protein thiếu; thực đơn thường ghi 30–60 g bột/ngày khi tăng cơ hoặc 40–60 g bột/ngày khi giảm mỡ | Tiện tăng lượng protein | **Gram bột không đồng nhất với gram protein**; phải đọc nhãn |
| **Fish oil** | 1–3 g/ngày | Bổ sung omega-3 | Cần phân biệt khối lượng dầu cá với hàm lượng EPA/DHA |
| **Caffeine** | Tài liệu bổ sung nêu 200 mg trước tập; thực đơn khác ghi 200–500 mg | Hỗ trợ tỉnh táo/hiệu suất ở một số người | **Không coi 500 mg là liều khuyến nghị chung** |
| **Beta-alanine** | 5 g/ngày | Có thể hỗ trợ các nỗ lực cường độ cao lặp lại | Có thể gây cảm giác tê/châm chích |

**Creatine:** Không bắt buộc phải uống đúng lúc tập. Bài học đưa ra mốc 3–5 g/ngày và có thể trộn vào đồ uống để tiện dùng; cần cân nhắc tình trạng sức khỏe cá nhân.

**Protein powder:** Lựa chọn mang tính tiện lợi, đặc biệt khi chưa đủ lượng protein từ thực phẩm. Học liệu gợi ý giới hạn khoảng một nửa tổng lượng protein đến từ bột, nhưng không phải một “ngưỡng sinh học” bắt buộc. Khi giảm mỡ, một số người thấy thức ăn rắn như trứng, thịt nạc, đậu phụ và rau tạo cảm giác no hơn đồ uống.

**Fish oil:** Đơn vị 1–3 g dầu cá không nói đầy đủ lượng omega-3 thực sự cung cấp, bởi nhãn thường có thêm thông tin riêng về **EPA** và **DHA**. Người dùng thuốc, nhất là thuốc ảnh hưởng đông máu, nên tham khảo chuyên môn trước khi bổ sung.

**Caffeine — lưu ý an toàn quan trọng:** Học liệu có hai mức không thống nhất (**200 mg** và **200–500 mg trước tập**). FDA cho biết mức khoảng **400 mg/ngày** thường không gắn với tác dụng nguy hiểm đối với đa số người trưởng thành khỏe mạnh, nhưng độ nhạy thay đổi theo cá nhân; mức đó **không** có nghĩa ai cũng nên dùng đến 400 mg, càng không có nghĩa 500 mg một lần là phù hợp. Cần tính cả caffeine từ cà phê, trà, nước tăng lực và các sản phẩm khác. Tránh caffeine tinh khiết dạng bột đậm đặc. Xem [FDA — How Much Caffeine Is Too Much?](https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much) và [FDA — Highly Concentrated Caffeine](https://www.fda.gov/food/information-select-dietary-supplement-ingredients-and-other-substances/fda-warns-consumers-about-pure-and-highly-concentrated-caffeine).

**Beta-alanine:** Học liệu mô tả lợi ích có thể thấy trong một số bài tập lặp khoảng 8–15 lần. Đây không phải sự bảo đảm “uống là thêm được 1–2 lần lặp” ở mọi buổi tập. Tổng quan nghiên cứu về các chất bổ sung hiệu suất xem tại [NIH Office of Dietary Supplements](https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/).

> [!WARNING] Không tự dùng liều cao từ bảng tham khảo
> Với người mang thai/cho con bú, người có bệnh nền, đang dùng thuốc, người có vấn đề về tim mạch hoặc nhạy cảm với chất kích thích, việc sử dụng cần được đánh giá riêng bởi chuyên gia y tế. Đặc biệt không dùng con số **500 mg caffeine trước tập** trong bảng học liệu làm lời khuyên áp dụng.

## 13. Đọc số liệu dinh dưỡng và phát hiện sai lệch

### 13.1. Trọng lượng sống khác trọng lượng chín

Gạo thường hút nước khi nấu, còn một số loại thịt mất nước khi chế biến. Vì vậy, giá trị dinh dưỡng **theo 100 g** trước và sau khi nấu có thể khác nhau đáng kể do thay đổi hàm lượng nước.

$$
100\ \mathrm g\ \text{gạo sống}\ \ne\ 100\ \mathrm g\ \text{cơm chín}
$$

Lượng kcal trong toàn bộ phần gạo (nếu không bỏ bớt hay thêm nguyên liệu cung cấp năng lượng) không tự biến mất khi gạo hút nước. Sai lầm thường xảy ra khi cân **cơm chín** nhưng lại tra dòng **gạo sống** trong cơ sở dữ liệu.

```mermaid
flowchart TD
    A["Cân một khẩu phần thực phẩm"] --> B{"Thực phẩm đang ở trạng thái nào?"}
    B -- "Sống/chưa nấu" --> C["Tra bảng dữ liệu thực phẩm sống"]
    B -- "Đã nấu" --> D["Tra bảng dữ liệu thực phẩm chín cùng cách chế biến"]
    C --> E["Nhân theo khối lượng đã cân"]
    D --> E
    E --> F["Cộng cả dầu, sốt, nguyên liệu phụ"]
    F --> G["Kiểm tra kcal và macro"]
```

**Minh họa 4 — Cân nguyên liệu để có đầu vào đo lường nhất quán:**

![Trái cây và các loại hạt đặt cạnh cân thực phẩm](https://images.pexels.com/photos/3743169/pexels-photo-3743169.jpeg?auto=compress&cs=tinysrgb&w=1200)

*Ảnh: [Leonardo Vazquez / Pexels](https://www.pexels.com/photo/scales-with-berries-and-organic-ingredients-for-recipe-3743169/).*

### 13.2. Tổng kcal đôi khi không khớp tổng macro

Đừng giả định bảng thực đơn mẫu là tuyệt đối chính xác. Ví dụ từ các bảng trong bài:

| Mẫu | kcal ghi ở bảng | Tính lại theo $4P+4C+9F$ | Chênh lệch (kcal tính lại − kcal ghi) |
|---|---:|---:|---:|
| Giảm mỡ — Nam I | 1.889 | 1.914,4 | +25,4 |
| Giảm mỡ — Nam III | 2.089 | 1.994,4 | −94,6 |
| Giảm mỡ — Thuần chay nam | 2.059 | 1.808,8 | −250,2 |
| Tăng cơ — Nam II | 2.527 | 2.534,0 | +7,0 |
| Tăng cơ — Thuần chay nam | 2.924 | 2.586,3 | −337,7 |

**Cách đọc bảng:** Dấu dương nghĩa là năng lượng tính từ macro **cao hơn** con số kcal ghi trong mẫu. Những chênh lệch lớn có thể đến từ lỗi nhập liệu, khác biệt khẩu phần hoặc tổng hợp không nhất quán; riêng từ bảng tổng hợp này **không đủ dữ kiện để khẳng định nguyên nhân chính xác**.

> [!IMPORTANT]
> Khi áp dụng thực tế, dùng **nhãn sản phẩm hoặc bảng thành phần thực phẩm tin cậy**, cùng đơn vị đo và cùng tình trạng chế biến. Với thực đơn mẫu có chênh lệch lớn, phải kiểm tra lại từng nguyên liệu thay vì chỉnh sửa bằng suy đoán.

### 13.3. Những dữ liệu cần ghi trong nhật ký ăn

Một nhật ký đủ hữu ích nên có **tên thực phẩm – khối lượng – sống/chín – cách chế biến – kcal – protein – carb – fat – nguồn tra cứu**. Ghi thêm dầu ăn, sốt, đồ uống và món ăn vặt nếu có. Nếu một giá trị không rõ, nên đánh dấu là ước tính, không cố tạo độ chính xác giả.

## 14. Ví dụ hoàn chỉnh: Lập mục tiêu cho một ngày ăn

**Bài toán.** Một người nam 25 tuổi, 70 kg, 175 cm, vận động mức vừa muốn lập mức ăn giảm mỡ ban đầu. Để dễ kiểm tra phép tính, chọn **2 g protein/kg** và fat xấp xỉ **25% tổng kcal**.

**Bước 1 — BMR và TDEE.** Từ phần 4, BMR = **1.673,75 kcal** và TDEE ≈ **2.594 kcal/ngày**.

**Bước 2 — Lượng kcal giảm mỡ.** Dùng số TDEE chưa làm tròn trong bước tính:

$$
C_{\text{mục tiêu}}=1.673{,}75\times1{,}55\times0{,}8=2.075{,}45\approx2.076\ \mathrm{kcal}
$$

**Bước 3 — Protein.**

$$
P=70\times2=140\ \mathrm g\quad\Longrightarrow\quad560\ \mathrm{kcal}
$$

**Bước 4 — Fat.** Khoảng 25% của 2.076 kcal là 519 kcal, tương đương khoảng 57,7 g fat. Làm tròn lượng theo dõi thành **58 g**:

$$
58\times9=522\ \mathrm{kcal}
$$

**Bước 5 — Carbohydrate từ phần năng lượng còn lại.**

$$
C_{\text{carb}}=\frac{2.076-560-522}{4}=248{,}5\ \mathrm g
$$

**Bước 6 — Kiểm tra.**

$$
140\times4+248{,}5\times4+58\times9=560+994+522=2.076\ \mathrm{kcal}
$$

**Bước 7 — Chia thành bốn bữa (ví dụ mục tiêu macro, chưa phải định lượng món ăn):**

| Bữa | Protein | Carb | Fat | Tổng năng lượng |
|---|---:|---:|---:|---:|
| Sáng | 30 g | 60 g | 15 g | 495 kcal |
| Trưa | 40 g | 80 g | 15 g | 615 kcal |
| Trước hoặc sau tập | 25 g | 50 g | 5 g | 345 kcal |
| Tối | 45 g | 58,5 g | 23 g | 621 kcal |
| **Tổng** | **140 g** | **248,5 g** | **58 g** | **2.076 kcal** |

**Bước 8 — Chuyển thành thực phẩm.** Chọn món từ các nhóm đã học, cân nguyên liệu và tra dữ liệu dinh dưỡng để điều chỉnh đến gần mục tiêu từng bữa. Ví dụ sáng có thể dùng yến mạch và trứng; trưa là cơm, thịt nạc và rau; trước/sau tập có thể dùng chuối và sữa; tối là cá hoặc đậu phụ, cơm và rau. **Không tự suy ra mỗi món có đúng lượng macro ở bảng** nếu chưa tra và định lượng.

**Kết luận của ví dụ.** TDEE, mức kcal mục tiêu và số gram macro tạo thành một khung kiểm soát được. Nếu số cân trung bình, mức đói hoặc hiệu suất tập thay đổi ngoài dự kiến, khung này cần được xem lại theo xu hướng thời gian chứ không chỉnh vội sau một ngày.

## 15. Quy trình tám bước để tự xây dựng thực đơn

```mermaid
flowchart TD
    A["1. Thu thập tuổi, cân nặng,<br/>chiều cao, mức vận động"]
    B["2. Chọn công thức và tính BMR"]
    C["3. Ước tính TDEE"]
    D["4. Đặt mức kcal theo mục tiêu"]
    E["5. Chọn gram protein"]
    F["6. Chọn gram fat"]
    G["7. Tính carb còn lại và kiểm tra 4–4–9"]
    H["8. Chia bữa, chọn món,<br/>cân khẩu phần, theo dõi"]
    A --> B --> C --> D --> E --> F --> G --> H
```

Có thể sao chép biểu mẫu dưới đây ngay trong cùng file để làm bài cá nhân:

| Thông tin cần ghi | Giá trị của bạn |
|---|---|
| Tuổi; chiều cao; cân nặng | `...` |
| Mục tiêu | `giảm mỡ / duy trì / tăng cơ` |
| Công thức BMR | `...` |
| BMR | `... kcal/ngày` |
| Hệ số hoạt động | `...` |
| TDEE | `... kcal/ngày` |
| Kcal mục tiêu | `... kcal/ngày` |
| Protein | `... g × 4 = ... kcal` |
| Fat | `... g × 9 = ... kcal` |
| Carbohydrate | `... g × 4 = ... kcal` |
| Tổng kiểm tra | `... kcal` |
| Số bữa và thời điểm | `...` |
| Cách ghi sống/chín | `...` |
| Nguồn tra số liệu thực phẩm | `...` |

## 16. Bài tập thực hành có hướng dẫn tự kiểm tra

### 16.1. Bài tập 1 — Tính BMR, TDEE và ba mục tiêu

Người nữ 28 tuổi, nặng 60 kg, cao 165 cm, vận động nhẹ ($k=1{,}375$). Hãy tự tính BMR theo Mifflin–St Jeor, TDEE, rồi mức giảm mỡ và tăng cơ theo hệ số đang học. Chỉ làm tròn kcal ở kết quả cuối.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

$$
\begin{aligned}
\mathrm{BMR}&=10\times60+6{,}25\times165-5\times28-161\\
&=1.330{,}25\ \mathrm{kcal}
\end{aligned}
$$

$$
\mathrm{TDEE}=1.330{,}25\times1{,}375=1.829{,}09375\approx1.829\ \mathrm{kcal}
$$

Giảm mỡ theo mốc bài: $1.829{,}09375\times0{,}8\approx1.463$ kcal. Tăng cơ: $1.829{,}09375\times1{,}1\approx2.012$ kcal. Đây là các **ước tính số học**, không phải chỉ định dinh dưỡng.

</details>

### 16.2. Bài tập 2 — Chia macro

Giả sử mục tiêu là **2.200 kcal**, protein **150 g**, fat **60 g**. Hãy tính carbohydrate và kiểm tra tổng theo quy tắc 4–4–9.

<details>
<summary>Xem lời giải sau khi tự làm</summary>

Protein: $150\times4=600$ kcal. Fat: $60\times9=540$ kcal. Carb còn lại: $2.200-600-540=1.060$ kcal, tương đương $1.060/4=265$ g. Kiểm tra: $600+540+265\times4=2.200$ kcal.

</details>

### 16.3. Bài tập 3 — Chỉnh một ngày ăn

Lập bốn hoặc năm bữa từ các nguyên liệu quen thuộc. Bảng phải ghi mỗi bữa có **nguồn protein**, các nhóm chất khác nếu phù hợp, lượng được cân, trạng thái **sống/chín** và kcal/macro tra từ một nguồn nhất quán. Kết quả không cần khớp tuyệt đối từng gram, nhưng phải chỉ ra cách kiểm tra và sai số.

### 16.4. Bài tập 4 — Thay thế thực phẩm

Thử thay **gạo lứt bằng cơm trắng hoặc khoai**, **cá hồi bằng cá nục/cá thu/thịt nạc**, **cottage cheese bằng sữa chua hoặc nguồn protein khác**, và **black beans bằng đậu đỏ/đậu đen/đậu phụ**. Với mỗi thay thế, nêu lý do vì sao cùng 100 g không nhất thiết có cùng lượng kcal và macro.

## 17. Những lỗi thường gặp

| Lỗi | Vì sao sai | Cách khắc phục |
|---|---|---|
| **Đồng nhất BMR với TDEE** | BMR không bao gồm toàn bộ sinh hoạt/ngày | Tính BMR rồi nhân hệ số hoạt động hoặc dùng phép đánh giá tương ứng |
| **Chọn hệ số hoạt động chỉ theo số buổi tập** | Bỏ qua NEAT và tính chất công việc | Xem cả mức di chuyển và vận động ngoài phòng tập |
| **Gọi một món là “giảm mỡ” rồi ăn không giới hạn** | Tên món không thay đổi quy luật tổng kcal | Cân hoặc ước lượng khẩu phần với sai số rõ ràng |
| **Dùng 100 g cơm chín thay cho 100 g gạo sống** | Hàm lượng nước và mật độ kcal khác | Dùng đúng dòng dữ liệu sống/chín |
| **Không tính dầu, sốt, nước uống** | Có thể thiếu một phần năng lượng đáng kể | Ghi cả nguyên liệu phụ |
| **Coi gram protein powder bằng gram protein** | Bột có thể chứa thành phần khác ngoài protein | Xem protein thực tế trên nhãn |
| **Áp dụng liều caffeine cao từ thực đơn mẫu** | Có nguy cơ vượt mức phù hợp với cá nhân | Ưu tiên an toàn và tham khảo nguồn y khoa |
| **Đổi kế hoạch sau một lần cân** | Cân nặng còn dao động do nước và thức ăn | Theo dõi xu hướng nhiều ngày trong 2–3 tuần |
| **Tin tuyệt đối tổng kcal in sẵn** | Bảng mẫu có thể sai số hoặc lỗi nhập | Tính lại theo macro và kiểm tra từng nguyên liệu |

## 18. Tự giảng lại bằng lời của bạn

Không nhìn lại công thức, hãy tự trả lời: **Vì sao phải phân biệt BMR và TDEE?**; **Tại sao không thể dùng cùng một mức 2.000 kcal cho mọi người?**; **Khi biết kcal mục tiêu, vì sao nên chốt protein và fat trước carbohydrate?**; **Làm sao phát hiện sai sót trong bảng thực đơn?** Sau đó thử giải thích bằng một ví dụ đời thường thay vì chỉ lặp lại định nghĩa.

Một cách ôn ngắn: tự trả lời hôm nay, làm lại ví dụ tính toán sau 1–3 ngày và kiểm tra lần nữa sau một tuần. Đây là **gợi ý phương pháp học**, không phải quy tắc dinh dưỡng.

## 19. Tổng kết và checklist

Toàn bộ bài có thể nhớ bằng chuỗi:

**BMR → TDEE → kcal mục tiêu → protein → fat → carbohydrate → chọn thực phẩm → chia bữa → kiểm tra và điều chỉnh.**

- [ ] Tôi biết BMR khác TDEE ở đâu.
- [ ] Tôi tính được BMR và hệ số hoạt động phù hợp.
- [ ] Tôi giải thích được mức giảm mỡ 80%, duy trì 100%, tăng cơ 110% **chỉ là mốc khởi đầu của giáo trình**.
- [ ] Tôi tính được gram protein, fat và carbohydrate.
- [ ] Tôi kiểm tra lại tổng kcal bằng công thức 4–4–9.
- [ ] Tôi phân biệt và ghi rõ thực phẩm sống với thực phẩm đã nấu.
- [ ] Tôi biết thay món theo thành phần dinh dưỡng chứ không theo gram một cách máy móc.
- [ ] Tôi không xem thực phẩm bổ sung là yêu cầu bắt buộc.
- [ ] Tôi biết lý do không nên áp dụng bừa mức caffeine cao.
- [ ] Tôi có thể theo dõi 2–3 tuần và nhận biết khi nào cần xem lại kế hoạch.

## 20. Hình ảnh và tài liệu tham khảo

### 20.1. Nguồn hình ảnh (đường dẫn đã chèn trực tiếp trong bài)

1. [Pexels — Lập kế hoạch bữa ăn](https://www.pexels.com/photo/a-woman-making-a-meal-plan-8844383/) — ảnh mở đầu.
2. [Pexels — Cơm, thịt gà và rau](https://www.pexels.com/photo/dinner-dish-with-rice-chicken-and-vegetables-6066052/) — minh họa phối hợp nhóm chất.
3. [USDA MyPlate trên Wikimedia Commons](https://commons.wikimedia.org/wiki/File:USDA_MyPlate_green.svg) — biểu tượng nhóm thực phẩm, phạm vi công cộng.
4. [Pexels — Chuẩn bị suất ăn](https://www.pexels.com/photo/healthy-meal-prep-containers-with-rice-and-vegetables-30635720/) — minh họa chia và chuẩn bị bữa.
5. [Pexels — Cân thực phẩm](https://www.pexels.com/photo/scales-with-berries-and-organic-ingredients-for-recipe-3743169/) — minh họa kiểm soát khối lượng.

### 20.2. Tài liệu đọc mở rộng và kiểm chứng

1. [NIH Office of Dietary Supplements — Exercise and Athletic Performance](https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/) — tổng quan bằng chứng, giới hạn và lưu ý của creatine, caffeine, beta-alanine và các chất bổ sung.
2. [U.S. FDA — How Much Caffeine Is Too Much?](https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much) — thông tin về độ nhạy và giới hạn caffeine đối với người trưởng thành.
3. [FDA — Pure and Highly Concentrated Caffeine](https://www.fda.gov/food/information-select-dietary-supplement-ingredients-and-other-substances/fda-warns-consumers-about-pure-and-highly-concentrated-caffeine) — cảnh báo về caffeine tinh khiết đậm đặc.
4. [USDA MyPlate Graphics](https://www.myplate.gov/resources/graphics) — hình trực quan và tài nguyên nhóm thực phẩm.
5. [Mermaid — XY chart syntax](https://mermaid.js.org/syntax/xyChart.html) — cú pháp biểu đồ `xychart-beta` được dùng trực tiếp trong các khối Markdown.

**Các bộ học liệu tạo nên nội dung chính của bài:** *Fat Loss Meal Plans*, *Muscle Growth Meal Plans*, *Macronutrient Cheat Sheet*, *Macronutrient Food List*, *TDEE Calculator* và *Recommended Supplements*. Các bảng tổng dinh dưỡng đã được giữ theo số liệu trong học liệu, còn các phép kiểm tra 4–4–9 và lưu ý an toàn được đặt riêng để tránh hiểu nhầm.

> [!NOTE] Cách hiển thị sơ đồ/biểu đồ
> Tất cả sơ đồ và biểu đồ trong bài là các khối `mermaid` **nằm trực tiếp trong chính file `.md`**; không có ảnh đồ thị tạo bằng `.py`, không cần file ảnh đồ thị đi kèm. Trình xem Markdown phải hỗ trợ Mermaid (bao gồm `xychart-beta`) để hiển thị biểu đồ cột; nếu chưa hỗ trợ, vẫn có thể đọc số liệu trong bảng ngay phía trên.

---

## 21. Bộ câu hỏi ôn tập — Trắc nghiệm và Đúng/Sai

**Hướng dẫn:** Làm độc lập trước khi xem đáp án. Phần A gồm 20 câu trắc nghiệm (mỗi câu 4 lựa chọn, chọn **một đáp án tốt nhất**). Phần B gồm 10 câu **Đúng/Sai**. Trong CourseFlow, mỗi dòng `**Đáp án:**` và `**Giải thích:**` có thể được hệ thống nhận diện để tổ chức bài ôn tập.

**Phần A — Trắc nghiệm kiến thức và tình huống**

### Câu 1

Một người đi bộ quanh nhà và làm việc nhà, ngoài giờ tập thể thao. Năng lượng của các hoạt động này chủ yếu được xếp vào thành phần nào?

A. BMR  
B. NEAT  
C. TEF  
D. Năng lượng từ protein  

**Đáp án:** B. **Giải thích:** NEAT là tiêu hao từ hoạt động không phải buổi tập có chủ đích; BMR là chuyển hóa nền, TEF liên quan tiêu hóa.

### Câu 2

Theo Mifflin–St Jeor, nữ 28 tuổi, 60 kg, cao 165 cm có BMR xấp xỉ bao nhiêu?

A. 1.330,25 kcal/ngày  
B. 1.829,09 kcal/ngày  
C. 1.161 kcal/ngày  
D. 2.000 kcal/ngày  

**Đáp án:** A. **Giải thích:** BMR = 10×60 + 6,25×165 − 5×28 − 161 = 1.330,25 kcal. 1.829,09 kcal là TDEE sau khi nhân hệ số 1,375.

### Câu 3

Nam 25 tuổi, 70 kg, cao 175 cm. Kết quả BMR theo Mifflin–St Jeor là bao nhiêu?

A. 1.548,75 kcal  
B. 1.625 kcal  
C. 1.735 kcal  
D. 1.673,75 kcal  

**Đáp án:** D. **Giải thích:** BMR = 700 + 1.093,75 − 125 + 5 = 1.673,75 kcal/ngày.

### Câu 4

Nếu BMR = 1.600 kcal và hệ số hoạt động = 1,55, TDEE ước tính là bao nhiêu?

A. 2.150 kcal  
B. 1.920 kcal  
C. 2.480 kcal  
D. 3.100 kcal  

**Đáp án:** C. **Giải thích:** Nhân BMR với hệ số hoạt động: 1.600 × 1,55 = 2.480 kcal/ngày.

### Câu 5

Một người có TDEE 2.500 kcal muốn bắt đầu theo mốc giảm mỡ của khóa học. Mức kcal mục tiêu tương ứng là?

A. 1.500 kcal  
B. 2.250 kcal  
C. 2.750 kcal  
D. 2.000 kcal  

**Đáp án:** D. **Giải thích:** Mốc giảm 20% tương ứng 2.500 × 0,8 = 2.000 kcal/ngày; đây là điểm khởi đầu ước tính.

### Câu 6

Với TDEE 2.500 kcal, mức tăng cơ theo hệ số 1,1 là?

A. 2.600 kcal  
B. 2.750 kcal  
C. 3.000 kcal  
D. 2.250 kcal  

**Đáp án:** B. **Giải thích:** 2.500 × 1,1 = 2.750 kcal/ngày. Thặng dư 10% không có nghĩa chắc chắn tăng chỉ khối lượng cơ.

### Câu 7

145 g protein đóng góp bao nhiêu kcal theo quy tắc 4–4–9?

A. 580 kcal  
B. 1.305 kcal  
C. 495 kcal  
D. 625 kcal  

**Đáp án:** A. **Giải thích:** Protein cung cấp khoảng 4 kcal/g, nên 145 × 4 = 580 kcal.

### Câu 8

60 g fat cung cấp khoảng bao nhiêu kcal?

A. 240 kcal  
B. 360 kcal  
C. 540 kcal  
D. 600 kcal  

**Đáp án:** C. **Giải thích:** Fat được quy đổi theo 9 kcal/g: 60 × 9 = 540 kcal.

### Câu 9

Mục tiêu 2.000 kcal với 145 g protein và 55 g fat. Nếu không làm tròn phần fat, lượng carbohydrate còn lại là?

A. 231,25 g  
B. 230 g  
C. 255 g  
D. 250 g  

**Đáp án:** A. **Giải thích:** Carb = (2.000 − 145×4 − 55×9)/4 = 231,25 g. Con số 230 g chỉ xuất hiện khi làm tròn 495 kcal fat thành 500 kcal.

### Câu 10

Nếu thực đơn ghi 145 g protein, 55 g fat và 230 g carbohydrate, tổng theo công thức 4–4–9 là?

A. 2.050 kcal  
B. 2.000 kcal  
C. 1.995 kcal  
D. 1.950 kcal  

**Đáp án:** C. **Giải thích:** 145×4 + 55×9 + 230×4 = 580 + 495 + 920 = 1.995 kcal. Đây là ví dụ về sai số do làm tròn.

### Câu 11

Sau khi chốt protein và fat, công thức tính carbohydrate cho kết quả âm. Cách xử lý phù hợp nhất là gì?

A. Đặt carbohydrate bằng −20 g  
B. Không cần kiểm tra  
C. Đổi 4 kcal/g thành 9 kcal/g  
D. Xem lại tổng kcal và điều chỉnh lượng protein/fat  

**Đáp án:** D. **Giải thích:** Giá trị âm cho thấy năng lượng phân cho protein và fat đã vượt mục tiêu; không tồn tại khẩu phần carbohydrate âm.

### Câu 12

Khoảng carbohydrate theo cân nặng được trình bày trong học liệu là?

A. 0,88–1,1 g/kg/ngày  
B. 2,2–3,85 g/kg/ngày  
C. 6–9 g/kg/ngày cho mọi người  
D. 0 g/ngày cho mục tiêu giảm mỡ  

**Đáp án:** B. **Giải thích:** Bài học giữ mốc tham khảo carbohydrate 2,2–3,85 g/kg/ngày; cũng có thể tính carbohydrate từ phần kcal còn lại.

### Câu 13

Vì sao không được thay 100 g gạo sống bằng 100 g cơm chín trong nhật ký dinh dưỡng?

A. Vì cơm chín hoàn toàn không có carbohydrate  
B. Vì calorie tăng gấp đôi khi nấu  
C. Vì hàm lượng nước thay đổi, kéo theo mật độ năng lượng theo 100 g thay đổi  
D. Vì 100 g gạo sống bằng 100 g dầu  

**Đáp án:** C. **Giải thích:** Gạo hấp thu nước khi nấu; cùng 100 g trước và sau nấu là hai khẩu phần nguyên liệu khác nhau.

### Câu 14

Ví dụ nào thể hiện NEAT rõ nhất?

A. Đi bộ đi chợ và dọn nhà  
B. Chỉ nằm nghỉ trong điều kiện chuẩn  
C. Tiêu hóa bữa trưa  
D. Chỉ hoạt động tim và phổi lúc nghỉ  

**Đáp án:** A. **Giải thích:** Đi lại, đứng và làm việc nhà thuộc vận động không chủ đích; tiêu hóa là TEF và hoạt động nền là BMR.

### Câu 15

Khi chọn giữa các thực đơn được gắn nhãn nam/nữ, yếu tố nào nên được ưu tiên nhất?

A. Chọn theo tên giới tính trên bảng mà không cần tính toán  
B. Đối chiếu TDEE, kcal mục tiêu, macro và hoàn cảnh cá nhân  
C. Luôn chọn thực đơn kcal thấp nhất  
D. Dùng đúng một mẫu vĩnh viễn  

**Đáp án:** B. **Giải thích:** Tên mẫu chỉ có tính tham khảo. Mức kcal, thành phần dinh dưỡng, khẩu vị và khả năng duy trì mới quyết định tính phù hợp.

### Câu 16

Một khẩu phần bột protein có khối lượng 40 g. Kết luận nào chính xác nhất?

A. Chắc chắn cung cấp 40 g protein  
B. Chắc chắn cung cấp 40 g fat  
C. Chắc chắn không có kcal  
D. Phải đọc nhãn để biết chính xác gram protein trong 40 g bột  

**Đáp án:** D. **Giải thích:** Khối lượng bột và lượng protein tinh không giống nhau; bột có thể chứa nước, carbohydrate hoặc thành phần khác.

### Câu 17

Trên nhãn dầu cá, yếu tố nào cần kiểm tra thêm ngoài khối lượng viên/dầu cá?

A. Số gram chất xơ  
B. Hàm lượng EPA và DHA  
C. Số gram carbohydrate từ gạo  
D. Lượng creatine trong thịt bò  

**Đáp án:** B. **Giải thích:** 1 g dầu cá không đồng nghĩa với 1 g EPA+DHA; nhãn thường thể hiện từng thành phần riêng.

### Câu 18

Vì sao không nên tự áp dụng con số 500 mg caffeine trước tập từ một mẫu thực đơn?

A. Vì caffeine không có tác dụng sinh học  
B. Vì ai dùng cũng buồn ngủ  
C. Vì lượng caffeine của trà bằng 0  
D. Vì liều đó có thể không an toàn/phù hợp, còn phụ thuộc độ nhạy và tổng caffeine cả ngày  

**Đáp án:** D. **Giải thích:** Các mức trong học liệu không nhất quán. Cần ưu tiên giới hạn an toàn, tính mọi nguồn caffeine và không xem 500 mg là mức dùng chung.

### Câu 19

Một thực đơn mẫu ghi 2.059 kcal nhưng tính từ macro chỉ ra 1.808,8 kcal. Điều gì nên làm đầu tiên?

A. Giữ nguyên cả hai số vì chúng chắc chắn cùng đúng  
B. Tự thêm dầu ăn vào thực đơn để đủ số  
C. Kiểm tra lại từng nguyên liệu, khối lượng và nguồn số liệu  
D. Xóa phần protein khỏi công thức  

**Đáp án:** C. **Giải thích:** Chênh lệch lớn cho thấy có dữ liệu cần đối chiếu; không thể xác định nguyên nhân chỉ từ tổng macro nên không tự sửa bằng suy đoán.

### Câu 20

Khi theo dõi 2–3 tuần mà xu hướng cân nặng chưa như mong muốn, cách xử lý hợp lý nhất là?

A. Kiểm tra nhật ký, khẩu phần và vận động rồi điều chỉnh từng bước  
B. Giảm ngay 1.000 kcal sau một lần cân  
C. Bỏ toàn bộ chất béo  
D. Đổi thực đơn theo chỉ số cân của đúng một buổi sáng  

**Đáp án:** A. **Giải thích:** TDEE chỉ là ước tính. Cần xem xu hướng và sai số đo lường nhiều ngày trước khi chỉnh mức ăn, tránh phản ứng với dao động ngắn hạn.

**Phần B — Đúng/Sai (chọn A. Đúng hoặc B. Sai)**

### Câu 21

Nhận định: **“BMR đã bao gồm toàn bộ năng lượng tiêu hao trong các buổi tập thể thao hằng ngày.”**

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** BMR phản ánh nhu cầu chuyển hóa nền trong điều kiện nghỉ ngơi; hoạt động và các thành phần khác góp vào TDEE.

### Câu 22

Nhận định: **“Hai người cùng tuổi, chiều cao và cân nặng vẫn có thể có TDEE thực tế khác nhau.”**

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Mức vận động, khối lượng cơ thể, chuyển hóa và hoạt động hằng ngày có thể khác.

### Câu 23

Nhận định: **“Theo quy tắc 4–4–9, fat cung cấp 4 kcal/g.”**

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Fat được quy đổi 9 kcal/g; protein và carbohydrate khoảng 4 kcal/g.

### Câu 24

Nhận định: **“Dùng dữ liệu của gạo sống cho lượng cơm chín đã cân là cách ghi nhất quán.”**

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Phải tra cơ sở dữ liệu cùng trạng thái sống/chín với mẫu đã cân.

### Câu 25

Nhận định: **“Chia khẩu phần thành sáu bữa thay vì ba bữa luôn giúp tăng tốc chuyển hóa đáng kể khi tổng kcal bằng nhau.”**

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Trong phạm vi bài học, tổng năng lượng và khả năng duy trì quan trọng hơn việc cố tăng số bữa.

### Câu 26

Nhận định: **“Mức giảm mỡ 80% TDEE và tăng cơ 110% TDEE là mốc khởi đầu trong học liệu, không phải ngưỡng bắt buộc cho tất cả mọi người.”**

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Đây là hệ số tham khảo; mỗi người có nhu cầu và điều kiện sức khỏe khác nhau.

### Câu 27

Nhận định: **“Mức 500 mg caffeine trước tập trong một thực đơn mẫu có thể xem là liều an toàn mặc định cho mọi người.”**

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Không nên dùng con số 500 mg như khuyến nghị chung; phải xem tổng caffeine, độ nhạy và các lưu ý y khoa.

### Câu 28

Nhận định: **“Protein powder là lựa chọn tiện lợi chứ không phải điều kiện bắt buộc để tăng cơ.”**

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Có thể đáp ứng protein bằng thực phẩm thông thường; bột giúp bổ sung khi khó ăn đủ.

### Câu 29

Nhận định: **“Quy tắc 4–4–9 có thể được dùng để phát hiện số liệu thực đơn chưa khớp, dù nhãn thực phẩm vẫn có sai số làm tròn.”**

A. Đúng  
B. Sai  

**Đáp án:** A. **Giải thích:** Phép tính cho phép kiểm tra sơ bộ tổng kcal; vẫn cần kiểm tra thành phần và nhãn gốc.

### Câu 30

Nhận định: **“Muốn tăng cơ chỉ cần ăn dư kcal, không cần xem xét lượng protein hoặc tập kháng lực.”**

A. Đúng  
B. Sai  

**Đáp án:** B. **Giải thích:** Học liệu nhấn mạnh kết hợp đủ kcal, đủ protein và tập kháng lực để hỗ trợ phát triển cơ.

---

**Tự đánh giá sau khi làm bài:** Nếu sai câu tính toán, hãy làm lại phần 4–6 và ví dụ ở phần 14. Nếu sai câu về khẩu phần hay thay nguyên liệu, đọc lại phần 7, 11, 13. Nếu sai phần caffeine hoặc bổ sung, đọc lại phần 12 và các liên kết kiểm chứng. Mục tiêu không chỉ là nhớ đáp án mà là giải thích được **vì sao** lựa chọn đó phù hợp.
