# 꾸미기 표현 사전

사용자가 평소 말로 표현을 바꿔 달라고 할 때 바꿀 ECharts 설정을 찾는다. 항목마다 사용자 표현, 바꿀 설정 위치, 적용 차트, 하는 일, 주의할 점을 적었다. 바꿀 때는 그 설정만 바꾸고 자료 범위와 지표, 집계와 빈 값 처리는 그대로 둔다.

## 공통 꾸미기

### 색

#### 기본 색상 목록 바꾸기 (color.palette)

- 사용자 표현: “색을 바꿔줘”, “파스텔 색으로 해줘”, “색 조합을 차분하게 바꿔줘”
- 바꿀 설정: color
- 적용: 모든 차트
- 하는 일: 계열마다 쓰는 색을 원하는 색 목록으로 바꾼다. 계열에는 목록 순서대로 색이 붙는다.
- 주의: 색만으로 구분하지 말고 라벨이나 무늬를 함께 쓴다. 여러 차트에서 같은 항목은 같은 색을 쓴다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.

#### 강조할 항목 하나만 색칠하기 (color.highlight)

- 사용자 표현: “우리 회사만 빨간색으로 해줘”, “하나만 눈에 띄게 해줘”, “강조할 막대만 진하게 해줘”
- 바꿀 설정: series[].data[].itemStyle.color
- 적용: 모든 차트
- 하는 일: 강조할 항목 하나만 다른 색으로 칠하고, 나머지는 회색으로 둔다.
- 주의: 색만으로 구분하지 말고 라벨이나 무늬를 함께 쓴다. 여러 차트에서 같은 항목은 같은 색을 쓴다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.
- AI 참고: 자료를 dataset으로 넘기는 예제는 series.data가 없으므로, series.itemStyle.color에 함수를 주어 강조할 항목만 다른 색으로 칠한다. 색 이름만 말하면 원색(red, #ff0000 같은 색) 대신 추천 색 조합에서 가까운 색을 쓸 것. 선 차트는 선(lineStyle)과 점(itemStyle)을 함께 칠하고 나머지 선은 흐리게 할 것.

#### 항목 이름별로 색 고정하기 (color.byName)

- 사용자 표현: “서울은 항상 파란색으로 해줘”, “차트가 바뀌어도 같은 지역은 같은 색으로 해줘”
- 바꿀 설정: series[].data[].itemStyle.color
- 적용: 모든 차트
- 하는 일: 항목 이름마다 색을 정해 두고, 어느 차트에서든 같은 항목은 같은 색으로 칠한다.
- 주의: 색만으로 구분하지 말고 라벨이나 무늬를 함께 쓴다. 여러 차트에서 같은 항목은 같은 색을 쓴다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.
- AI 참고: 색 이름만 말하면 원색(red, #ff0000 같은 색) 대신 추천 색 조합에서 가까운 색을 쓸 것.

#### 브랜드 색 적용하기 (color.brand)

- 사용자 표현: “회사 색으로 바꿔줘”, “우리 회사 색으로 맞춰줘”
- 바꿀 설정: color
- 적용: 모든 차트
- 하는 일: 회사나 브랜드의 대표 색을 첫 색으로 두고, 어울리는 색을 이어 붙인다.
- 주의: 색만으로 구분하지 말고 라벨이나 무늬를 함께 쓴다. 여러 차트에서 같은 항목은 같은 색을 쓴다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.

#### 그라데이션 색 쓰기 (color.gradient)

- 사용자 표현: “그라데이션으로 해줘”, “막대에 위에서 아래로 옅어지는 색을 넣어줘”
- 바꿀 설정: series[].itemStyle.color
- 적용: cartesian, polar, pie
- 하는 일: 막대나 영역을 한 색이 점점 옅어지는 색으로 칠한다.
- 주의: 색만으로 구분하지 말고 라벨이나 무늬를 함께 쓴다. 여러 차트에서 같은 항목은 같은 색을 쓴다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.
- AI 참고: 선형 그라데이션은 {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [...]} 형식으로 넣는다.

#### 어두운 테마 쓰기 (color.dark)

- 사용자 표현: “다크 모드로 해줘”, “배경을 검게 해줘”
- 바꿀 설정: backgroundColor
- 바꾸는 방법: echarts.init(dom, 'dark')
- 적용: 모든 차트
- 하는 일: 배경을 어둡게 하고 글자와 선을 밝게 바꾼다.
- 주의: 색만으로 구분하지 말고 라벨이나 무늬를 함께 쓴다. 여러 차트에서 같은 항목은 같은 색을 쓴다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.
- AI 참고: echarts.init의 두 번째 인자로 'dark'를 준다. 테마를 쓰지 않을 때는 backgroundColor와 글자색을 함께 바꾼다.

### 글꼴

#### 글꼴 바꾸기 (font.family)

- 사용자 표현: “글꼴을 나눔고딕으로 해줘”, “폰트 바꿔줘”, “보고서와 같은 글꼴로 맞춰줘”
- 바꿀 설정: textStyle.fontFamily
- 적용: 모든 차트
- 하는 일: 차트의 모든 글자를 원하는 글꼴로 바꾼다. 글꼴이 없는 컴퓨터를 대비해 대신 쓸 글꼴도 함께 정한다.
- 주의: 설치되지 않은 글꼴은 다른 컴퓨터에서 기본 글꼴로 바뀐다. 웹 글꼴을 쓰면 불러오는 주소를 함께 넣는다.
- AI 참고: 대체 글꼴까지 적는다. 예: 'Pretendard, Noto Sans KR, sans-serif'

#### 글자 크기 바꾸기 (font.size)

- 사용자 표현: “글자를 키워줘”, “제목을 더 크게 해줘”, “범례 글씨가 너무 작아요”
- 바꿀 설정: title.textStyle.fontSize, legend.textStyle.fontSize, xAxis.axisLabel.fontSize, series[].label.fontSize
- 적용: 모든 차트
- 하는 일: 제목, 범례, 축 글자, 값 숫자 가운데 원하는 곳의 글자 크기를 바꾼다.

### 라벨

#### 값 라벨 보이기·숨기기 (label.show)

- 사용자 표현: “막대 위에 숫자를 보여줘”, “숫자를 없애줘”, “값을 차트 위에 적어줘”
- 바꿀 설정: series[].label.show
- 적용: cartesian, polar, pie, radar, hierarchy, flow, map, calendar, parallel
- 하는 일: 차트 위에 값 숫자를 보이거나 숨긴다.

#### 라벨 위치 바꾸기 (label.position)

- 사용자 표현: “숫자를 막대 안에 넣어줘”, “라벨을 바깥으로 빼줘”, “숫자를 막대 끝에 붙여줘”
- 바꿀 설정: series[].label.position
- 적용: cartesian, polar, pie, hierarchy
- 하는 일: 값 숫자의 위치를 막대 안, 위, 바깥 등으로 옮긴다.
- AI 참고: position 값 예: top, inside, outside

#### 숫자 형식 바꾸기 (쉼표, 만·억, %, 소수 자리) (label.format)

- 사용자 표현: “천 단위 쉼표를 넣어줘”, “억 단위로 보여줘”, “소수점 한 자리로 해줘”, “퍼센트로 보여줘”
- 바꿀 설정: series[].label.formatter, yAxis.axisLabel.formatter
- 적용: cartesian, polar, pie, radar, hierarchy, flow, map, calendar, parallel
- 하는 일: 숫자에 천 단위 쉼표, 만·억 단위, %, 소수 자리를 붙인다. 원래 값은 그대로 두고 보이는 형식만 바꾼다.
- 주의: 반올림한 라벨의 합이 표시된 합계와 달라 보이지 않는지 확인한다. 단위를 바꿨다면 축 이름과 툴팁의 단위도 같은지 확인한다.
- AI 참고: 만·억 단위로 바꾸면 눈금이 같은 숫자로 겹치거나 0으로 보일 때는 단위를 바꾸지 말고 그 이유를 알려 줄 것. 원래 단위에 이미 만·억이 들어 있으면 이 기준보다 원래 단위를 우선한다. 예를 들어 단위가 만 원이면 축 이름에 만 원을 한 번 쓰고, 눈금은 10,000처럼 원자료 숫자를 그대로 표시하며 툴팁은 10,000만 원으로 적을 것.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

#### 라벨 회전하기 (label.rotate)

- 사용자 표현: “아래 글자를 기울여줘”, “아래 글자가 겹치니 비스듬히 써줘”
- 바꿀 설정: xAxis.axisLabel.rotate, series[].label.rotate
- 적용: cartesian
- 하는 일: 항목 이름이 적힌 축의 글자가 길어 겹치면 비스듬히 기울인다.

#### 겹치는 라벨 숨기기 (label.overlap)

- 사용자 표현: “글자가 겹쳐요”, “라벨이 너무 많아서 안 보여요”
- 바꿀 설정: series[].labelLayout.hideOverlap
- 적용: 모든 차트
- 하는 일: 서로 겹치는 값 숫자는 숨긴다.

### 범례

#### 범례 위치 바꾸기 (legend.position)

- 사용자 표현: “범례를 아래로 내려줘”, “범례를 오른쪽에 둬”, “범례를 위쪽 가운데로 옮겨줘”
- 바꿀 설정: legend.top, legend.bottom, legend.left, legend.right
- 적용: 모든 차트
- 하는 일: 범례를 위, 아래, 왼쪽, 오른쪽 가운데 원하는 곳으로 옮긴다.
- AI 참고: 범례를 아래로 옮기면 차트와 겹치지 않게 grid.bottom 여백도 늘린다.

#### 범례 가로·세로 방향 (legend.orient)

- 사용자 표현: “범례를 세로로 세워줘”
- 바꿀 설정: legend.orient
- 적용: 모든 차트
- 하는 일: 범례 항목을 가로로 늘어놓거나 세로로 쌓는다.

#### 범례 숨기기 (legend.hide)

- 사용자 표현: “범례를 없애줘”
- 바꿀 설정: legend.show
- 적용: 모든 차트
- 하는 일: 범례를 없앤다. 계열이 여러 개면 선이나 막대 옆에 이름을 대신 적는다.

#### 항목이 많을 때 범례 스크롤 (legend.scroll)

- 사용자 표현: “범례가 너무 길어요”, “범례가 두 줄로 넘쳐요”
- 바꿀 설정: legend.type
- 적용: 모든 차트
- 하는 일: 범례 항목이 많으면 한 줄에 두고 화살표로 넘겨 보게 한다.

### 축

#### 값 축의 최소·최대 정하기 (axis.range)

- 사용자 표현: “세로축을 0부터 시작해줘”, “최댓값을 100으로 해줘”, “세로축 범위를 0부터 100까지로 해줘”
- 바꿀 설정: yAxis.min, yAxis.max
- 적용: cartesian
- 하는 일: 숫자가 적힌 축(값 축)이 시작하는 값과 끝나는 값을 정한다.
- 주의: 막대와 영역은 값 축이 0에서 시작해야 길이와 면적을 바르게 읽는다. 0이 아닌 곳에서 시작하면 그 사실을 밝힌다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

#### 축 눈금 숫자 형식 (axis.format)

- 사용자 표현: “축에 만 단위로 써줘”, “세로축 숫자에 쉼표를 넣어줘”
- 바꿀 설정: yAxis.axisLabel.formatter
- 적용: cartesian
- 하는 일: 축 눈금 숫자에 쉼표나 만·억 단위를 붙인다.
- 주의: 축 눈금, 값 라벨, 툴팁의 단위를 같게 맞춘다.
- AI 참고: 만·억은 눈금 숫자에 붙여 쓰고(예: 1.5만), 축 이름에는 자료의 원래 단위(예: 명, 원)를 그대로 적을 것. 축 이름에 ‘만 명’처럼 만·억을 겹쳐 쓰거나 눈금 숫자를 10,000으로 나눠 적지 말 것. 만·억 단위 값은 소수 한 자리까지만 쓰고, 0은 ‘0만’이 아니라 0으로 적을 것. 만·억 단위로 바꾸면 눈금이 같은 숫자로 겹치거나 0으로 보일 때는 단위를 바꾸지 말고 그 이유를 알려 줄 것. 원래 단위에 이미 만·억이 들어 있으면 이 기준보다 원래 단위를 우선한다. 예를 들어 단위가 만 원이면 축 이름에 만 원을 한 번 쓰고, 눈금은 10,000처럼 원자료 숫자를 그대로 표시하며 툴팁은 10,000만 원으로 적을 것.

#### 축 제목 달기 (axis.name)

- 사용자 표현: “세로축에 단위를 적어줘”, “가로축에 연도라고 적어줘”
- 바꿀 설정: xAxis.name, yAxis.name
- 적용: cartesian
- 하는 일: 가로축과 세로축에 이름과 단위를 적는다.

### 제목

#### 제목과 부제 바꾸기 (title.text)

- 사용자 표현: “제목을 바꿔줘”, “부제를 넣어줘”
- 바꿀 설정: title.text, title.subtext
- 적용: 모든 차트
- 하는 일: 차트 제목과 그 아래 부제를 바꾼다.

#### 출처 문구 달기 (title.source)

- 사용자 표현: “출처를 아래에 적어줘”, “자료 출처를 밝혀줘”
- 바꿀 설정: title.subtext, graphic
- 적용: 모든 차트
- 하는 일: 자료 출처를 차트 아래에 적는다.

### 툴팁

#### 툴팁 내용과 숫자 형식 (tooltip.format)

- 사용자 표현: “마우스를 올리면 단위도 보여줘”, “툴팁 숫자에 쉼표를 넣어줘”
- 바꿀 설정: tooltip.formatter, tooltip.valueFormatter
- 적용: 모든 차트
- 하는 일: 마우스를 올렸을 때 나오는 설명 상자의 내용과 숫자 형식을 바꾼다.
- AI 참고: 숫자 형식만 바꿀 때는 valueFormatter, 내용 전체를 바꿀 때는 formatter를 쓴다.

### 배치

#### 여백 조정 (잘린 라벨 해결) (layout.margin)

- 사용자 표현: “글자가 잘려요”, “왼쪽 여백을 늘려줘”
- 바꿀 설정: grid.left, grid.right, grid.top, grid.bottom
- 적용: cartesian
- 하는 일: 글자가 잘리면 차트 둘레의 여백을 늘린다.
- AI 참고: ECharts 6은 축 라벨과 축 이름을 기본으로 여백 안에 넣는다. 그래도 잘리면 잘린 쪽의 grid 여백 값을 키운다.

#### 차트 크기 바꾸기 (layout.size)

- 사용자 표현: “차트를 더 크게 해줘”, “차트를 화면 너비에 맞춰줘”
- 바꾸는 방법: 차트를 담는 요소의 width·height 변경, chart.resize()
- 적용: 모든 차트
- 하는 일: 차트 크기를 바꾸고, 창 크기가 바뀌면 차트도 맞춰 다시 그린다.
- AI 참고: 차트를 담는 요소의 크기를 바꾼 뒤 chart.resize()를 호출한다. 창 크기가 바뀔 때도 호출한다.

### 움직임

#### 애니메이션 끄기 (motion.off)

- 사용자 표현: “움직임을 없애줘”, “처음에 움직이는 효과를 빼줘”
- 바꿀 설정: animation
- 적용: 모든 차트
- 하는 일: 차트가 처음 나타날 때 움직이는 효과를 끈다.

### 저장

#### 고해상도 이미지 저장 (export.resolution)

- 사용자 표현: “이미지를 선명하게 저장하고 싶어”, “발표 자료에 넣게 크게 저장하고 싶어”
- 바꿀 설정: toolbox.feature.saveAsImage.pixelRatio
- 바꾸는 방법: chart.getDataURL({pixelRatio: 2})
- 적용: 모든 차트
- 하는 일: 그림으로 저장할 때 2배 이상 선명하게 저장한다.
- AI 참고: 저장 단추를 쓰면 saveAsImage.pixelRatio, 코드로 저장하면 getDataURL의 pixelRatio를 2 이상으로 둔다.

### 접근성

#### 색 대신 무늬로도 구분하기 (accessibility.decal)

- 사용자 표현: “흑백으로 인쇄해도 구분되게 해줘”, “색약이 있어도 구분되게 해줘”
- 바꿀 설정: aria.enabled, aria.decal.show
- 적용: 모든 차트
- 하는 일: 색과 함께 무늬도 넣어, 흑백으로 인쇄하거나 색약이 있어도 구분되게 한다.

#### 화면 읽기 도구용 설명 (accessibility.description)

- 사용자 표현: “시각장애인도 내용을 알 수 있게 해줘”
- 바꿀 설정: aria.enabled, aria.label.description
- 적용: 모든 차트
- 하는 일: 화면 읽기 프로그램이 읽어 줄 차트 설명을 한두 문장으로 붙인다.
- AI 참고: aria.enabled를 true로 두고 설명을 적는다.

## 차트별 꾸미기

### 세로 막대 (vertical-bar)

#### 막대 두께 바꾸기 (vertical-bar.barWidth)

- 사용자 표현: “막대를 더 얇게 해줘”, “막대 폭을 넓혀줘”
- 바꿀 설정: series[].barWidth
- 적용: cartesian
- 하는 일: 막대 두께를 바꾼다.
- AI 참고: 예: 40% 또는 24

### 정렬된 가로 막대 (sorted-bar)

#### 정렬 방향 바꾸기 (sorted-bar.order)

- 사용자 표현: “1등을 맨 앞에 둬 줘”, “순서를 거꾸로 해 줘”, “작은 값부터 보여 줘”
- 바꿀 설정: xAxis.inverse, yAxis.inverse
- 적용: cartesian
- 하는 일: 큰 값부터 또는 작은 값부터, 막대가 놓이는 순서를 바꾼다.
- AI 참고: 먼저 자료의 정렬 방향을 바꾼다. dataset의 sort 변환을 쓰면 transform.config.order를 asc나 desc로 바꾸고, 자료 배열을 쓰면 배열 순서를 바꾼다. 정렬을 바꿀 수 없을 때만 항목 축을 뒤집는다(세로 막대는 xAxis.inverse, 가로 막대는 yAxis.inverse). 값 축은 뒤집지 말 것.

### 묶은 막대 (grouped-bar)

#### 막대 사이 간격 (grouped-bar.gap)

- 사용자 표현: “막대 사이를 띄워 줘”, “묶음 사이를 넓혀 줘”
- 바꿀 설정: series[].barGap, series[].barCategoryGap
- 적용: cartesian
- 하는 일: 같은 항목 안 막대 사이 간격과 항목 사이 간격을 바꾼다.
- AI 참고: barGap은 같은 항목 안, barCategoryGap은 항목 사이 간격이다. 예: '20%'

### 양수·음수 막대 (diverging-bar)

#### 늘어난 값과 줄어든 값 색 나누기 (diverging-bar.signColor)

- 사용자 표현: “줄어든 건 파란색으로 해 줘”, “손실만 다른 색으로 해 줘”
- 바꿀 설정: series[].data[].itemStyle.color
- 적용: cartesian
- 하는 일: 0보다 작은 값의 막대만 다른 색으로 칠한다.
- AI 참고: 값이 0보다 작은 항목의 itemStyle.color만 바꾼다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.

### 레이더 (radar)

#### 도형 안 채우기 (radar.area)

- 사용자 표현: “레이더 안을 색으로 채워 줘”
- 바꿀 설정: series[].areaStyle.opacity
- 적용: radar
- 하는 일: 대상마다 도형 안쪽을 옅은 색으로 채운다.
- AI 참고: 투명도는 0.2~0.4 정도로 두어 겹친 도형이 보이게 한다.

#### 지표 최댓값 정하기 (radar.max)

- 사용자 표현: “모든 지표를 100점 만점으로 맞춰 줘”, “지표마다 만점을 정해 줘”
- 바꿀 설정: radar.indicator
- 적용: radar
- 하는 일: 지표마다 끝 눈금(만점)을 정해, 도형의 크기가 만점에 대한 비율로 읽히게 한다.
- 주의: 지표마다 만점이 다르면 같은 값이라도 도형 크기가 달라 보인다. 각 지표의 만점이 맞는지, 그 기준을 설명에 적었는지 확인한다.
- AI 참고: radar.indicator의 각 지표에 그 지표의 만점을 max로 적는다. 모든 지표가 같은 단위(예: 100점 만점)일 때만 같은 max를 쓴다. 단위가 다른 지표에 하나의 최댓값을 쓰지 말 것. 지표의 만점을 모르면 물어볼 것.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 목표 대비 게이지 (gauge)

#### 가운데 숫자 형식 (gauge.detail)

- 사용자 표현: “가운데 숫자에 %를 붙여 줘”, “숫자를 크게 해 줘”
- 바꿀 설정: series[].detail.formatter, series[].detail.fontSize
- 적용: gauge
- 하는 일: 게이지 가운데 숫자에 단위를 붙이거나 글자 크기를 바꾼다.
- AI 참고: 게이지는 값 라벨 대신 detail에서 숫자를 보여 준다. 형식 예: '{value}%'

#### 최솟값·최댓값 정하기 (gauge.range)

- 사용자 표현: “0부터 200까지로 해 줘”
- 바꿀 설정: series[].min, series[].max
- 적용: gauge
- 하는 일: 게이지가 시작하는 값과 끝나는 값을 정한다.
- 주의: 최댓값을 바꾸면 같은 값이라도 바늘 위치가 달라진다. 범위가 실제 목표나 한계와 맞는지 확인한다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

#### 채워지는 띠 보이기 (gauge.progress)

- 사용자 표현: “채워지는 막대로 보여 줘”
- 바꿀 설정: series[].progress.show
- 적용: gauge
- 하는 일: 값만큼 채워지는 굵은 띠를 바늘과 함께 보여 준다.

### 선 (line)

#### 선을 부드럽게 잇기 (line.smooth)

- 사용자 표현: “선을 곡선으로 해줘”
- 바꿀 설정: series[].smooth
- 적용: cartesian
- 하는 일: 꺾인 선을 부드러운 곡선으로 바꾼다. 곡선 사이를 실제 값으로 읽지 않게 한다.

#### 점 모양 바꾸기 (line.symbol)

- 사용자 표현: “점을 없애줘”, “점을 동그라미로 해줘”
- 바꿀 설정: series[].symbol, series[].showSymbol
- 적용: cartesian
- 하는 일: 선 위의 점 모양을 바꾸거나 점을 숨긴다.
- AI 참고: 자료에 빈 값이 있으면 앞뒤가 빈 점은 점을 숨길 때 화면에서 사라진다. 이때는 점을 숨기지 말고 symbolSize로 작게 줄일 것.

#### 평균선·목표선 그리기 (line.markLine)

- 사용자 표현: “평균선을 그어 줘”, “목표선 100을 그어 줘”
- 바꿀 설정: series[].markLine.data
- 적용: cartesian
- 하는 일: 평균이나 목표값 위치에 가로 기준선을 긋는다.
- AI 참고: 평균은 {type: 'average'}, 목표값은 {yAxis: 100}처럼 적는다.

### 여러 계열 선 (multi-series-line)

#### 선 끝에 계열 이름 붙이기 (multi-series-line.endLabel)

- 사용자 표현: “범례 대신 선 끝에 이름을 적어 줘”
- 바꿀 설정: series[].endLabel.show
- 적용: cartesian
- 하는 일: 범례 대신 각 선의 끝에 계열 이름을 적는다.
- AI 참고: 범례를 숨길 때 함께 쓴다. 표시 형식은 endLabel.formatter로 정한다.

#### 마우스를 올린 선만 강조 (multi-series-line.focus)

- 사용자 표현: “마우스를 올리면 그 선만 보이게 해 줘”
- 바꿀 설정: series[].emphasis.focus
- 적용: cartesian
- 하는 일: 마우스를 올린 계열만 진하게 두고 나머지는 흐리게 한다.

### 영역 (area)

#### 영역 색 진하기 (area.opacity)

- 사용자 표현: “영역 색을 연하게 해 줘”
- 바꿀 설정: series[].areaStyle.opacity
- 적용: cartesian
- 하는 일: 영역을 채운 색을 더 연하게 하거나 진하게 한다.
- AI 참고: 0에서 1 사이 값이다. 0.3 안팎이면 선과 눈금이 잘 보인다.

### 누적 영역 (stacked-area)

#### 마우스를 올린 층만 강조 (stacked-area.focus)

- 사용자 표현: “마우스를 올리면 그 층만 보이게 해 줘”
- 바꿀 설정: series[].emphasis.focus
- 적용: cartesian
- 하는 일: 마우스를 올린 층만 진하게 두고 나머지는 흐리게 한다.

### 계단 선 (step-line)

#### 계단이 꺾이는 위치 (step-line.position)

- 사용자 표현: “값이 바뀐 날부터 계단이 올라가게 해 줘”
- 바꿀 설정: series[].step
- 적용: cartesian
- 하는 일: 계단이 값이 바뀐 시점의 앞, 가운데, 뒤 가운데 어디에서 꺾일지 정한다.
- 주의: 꺾이는 위치를 바꾸면 값이 바뀐 시점이 다르게 보인다. 자료에서 값이 바뀐 날짜와 맞는지 확인한다.
- AI 참고: 자료가 값이 바뀐 날짜와 새 값이면 end를 쓴다. end는 각 점의 값을 다음 점 직전까지 이어 가다가 다음 날짜에서 새 값으로 바꾼다. start는 각 점에서 곧바로 다음 점의 값으로 바꿔, 새 값이 바뀐 날보다 앞서 보인다. middle은 두 날짜의 가운데에서 꺾인다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 긴 시계열과 확대 (large-time-series)

#### 처음 보이는 기간 정하기 (large-time-series.window)

- 사용자 표현: “처음엔 최근 1년만 보여 줘”
- 바꿀 설정: dataZoom.start, dataZoom.end
- 적용: cartesian
- 하는 일: 차트를 열었을 때 전체 기간 가운데 어느 구간을 먼저 보여 줄지 정한다.
- 주의: 일부 기간만 처음에 보이면 전체 흐름을 오해할 수 있다. 처음 보이는 기간을 제목이나 설명에 적었는지 확인한다.
- AI 참고: start와 end는 전체 기간에 대한 백분율이다. 날짜로 정하려면 startValue와 endValue를 쓴다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 순위 변화 (bump)

#### 1위를 맨 위로 (bump.rankTop)

- 사용자 표현: “1위가 위로 오게 해 줘”
- 바꿀 설정: yAxis.inverse
- 적용: cartesian
- 하는 일: 순위 축을 뒤집어 1위가 맨 위에 오게 한다.

### 캔들스틱 (candlestick)

#### 오른 날과 내린 날 색 바꾸기 (candlestick.colors)

- 사용자 표현: “오르면 빨강, 내리면 파랑으로 해 줘”
- 바꿀 설정: series[].itemStyle.color, series[].itemStyle.color0, series[].itemStyle.borderColor, series[].itemStyle.borderColor0
- 적용: cartesian
- 하는 일: 오른 날과 내린 날의 봉 색을 바꾼다. 한국 주식 화면처럼 오르면 빨강, 내리면 파랑으로 할 수 있다.
- AI 참고: color와 borderColor는 종가가 시가보다 높은 날, color0과 borderColor0은 낮은 날에 쓰인다. ECharts 기본은 오르면 빨강(#eb5454), 내리면 초록(#47b262)이다. 오르면 빨강, 내리면 파랑으로 바꿀 때는 원색 대신 #d64545, #2f6bd6처럼 덜 강한 색을 쓸 것.

### 달력 히트맵 (calendar-heatmap)

#### 색 범위 바꾸기 (calendar-heatmap.visualMap)

- 사용자 표현: “색을 초록 계열로 바꿔 줘”, “진한 색을 더 진하게 해 줘”
- 바꿀 설정: visualMap.inRange.color, visualMap.min, visualMap.max
- 적용: calendar
- 하는 일: 값에 따라 날짜 칸을 칠하는 색 범위와 가장 작은 값, 가장 큰 값을 바꾼다.

#### 보여 줄 기간 (calendar-heatmap.range)

- 사용자 표현: “2025년만 보여 줘”
- 바꿀 설정: calendar.range
- 적용: calendar
- 하는 일: 달력에 보여 줄 연도나 기간을 정한다.
- AI 참고: 예: '2025' 또는 ['2025-01-01', '2025-06-30']

### 바 레이스 (bar-race)

#### 넘어가는 속도 (bar-race.speed)

- 사용자 표현: “더 천천히 움직이게 해 줘”
- 바꿀 설정: animationDurationUpdate
- 적용: cartesian
- 하는 일: 다음 기간으로 넘어가는 속도를 바꾼다.
- AI 참고: 막대가 움직이는 시간(밀리초)이다. 다음 기간 자료를 넣는 타이머 간격도 같은 값으로 맞춘다.

#### 보여 줄 순위 개수 (bar-race.top)

- 사용자 표현: “상위 10개만 보여 줘”
- 바꿀 설정: yAxis.max
- 적용: cartesian
- 하는 일: 화면에 보여 줄 순위 개수를 정한다.
- 주의: 상위 몇 개만 보이면 나머지 항목은 화면에 없다. 몇 위까지 보여 주는지 밝혔는지 확인한다.
- AI 참고: 가로 막대의 항목 축에서 max를 (보여 줄 개수 - 1)로 둔다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 라인 레이스 (line-race)

#### 그려지는 속도 (line-race.speed)

- 사용자 표현: “더 천천히 그려지게 해 줘”
- 바꿀 설정: animationDuration
- 적용: cartesian
- 하는 일: 선이 끝까지 그려지는 데 걸리는 시간을 바꾼다.
- AI 참고: 전체 시간(밀리초)이다. 예: 10000

### 원 (pie)

#### 라벨 연결선 바꾸기 (pie.labelLine)

- 사용자 표현: “라벨 선을 없애줘”, “라벨 선을 길게 해줘”
- 바꿀 설정: series[].labelLine.show, series[].labelLine.length
- 적용: pie
- 하는 일: 조각과 라벨을 잇는 선을 보이거나 숨기고, 길이를 바꾼다.

#### 원 크기 바꾸기 (pie.radius)

- 사용자 표현: “원을 더 크게 해줘”
- 바꿀 설정: series[].radius
- 적용: pie
- 하는 일: 원 크기를 바꾼다.
- AI 참고: 예: 60%

#### 비율(%) 표시 (pie.percent)

- 사용자 표현: “조각마다 퍼센트를 적어 줘”, “이름과 비율을 같이 보여 줘”
- 바꿀 설정: series[].label.formatter
- 적용: pie
- 하는 일: 조각마다 이름과 전체에서 차지하는 비율(%)을 함께 적는다.
- 주의: 비율은 반올림되어 합이 100%가 아닐 수 있다. 표시한 비율의 합과 소수 자리 처리를 확인한다.
- AI 참고: 원 차트 라벨에서 {b}는 이름, {c}는 값, {d}는 비율이다. 예: '{b} {d}%'
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 도넛 (donut)

#### 도넛 두께 바꾸기 (donut.radius)

- 사용자 표현: “도넛을 더 얇게 해줘”
- 바꿀 설정: series[].radius
- 적용: pie
- 하는 일: 가운데 구멍과 바깥 크기를 바꿔 도넛 두께를 조절한다.
- AI 참고: 안쪽과 바깥쪽 반지름을 함께 준다. 예: ['40%', '70%']

#### 가운데 합계 글자 (donut.center)

- 사용자 표현: “가운데에 합계를 적어 줘”
- 바꿀 설정: graphic, series[].emphasis.label.show
- 적용: pie
- 하는 일: 도넛 가운데 빈 곳에 합계나 제목을 적는다.
- 주의: 가운데에 적은 합계가 실제 자료의 합계와 같은지 확인한다.
- AI 참고: graphic에 {type: 'text', left: 'center', top: 'middle', style: {text: '합계 1,234'}}를 둔다. 도넛 위치(series.center)를 바꿨다면 글자 위치도 맞춘다. 원래 예제처럼 마우스를 올리면 가운데에 항목 이름을 크게 보이는 설정이 있으면 series.emphasis.label.show를 false로 두어 합계 글자와 겹치지 않게 한다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 누적 막대 (stacked-bar)

#### 막대 끝에 합계 적기 (stacked-bar.total)

- 사용자 표현: “막대 위에 합계를 적어 줘”
- 바꿀 설정: series[].label.formatter, series[].label.position
- 적용: cartesian
- 하는 일: 쌓은 막대의 끝에 그 항목의 합계를 적는다.
- 주의: 막대 끝에 적은 합계가 계열 값을 모두 더한 값과 같고, 각 조각의 숫자는 원래 값 그대로인지 확인한다.
- AI 참고: 합계만 담은 계열을 하나 더 쌓아 막대 끝에 합계를 적는다. 이 계열의 값은 0으로 두어 막대가 보이지 않게 하고, 라벨 위치는 가로 막대면 right, 세로 막대면 top으로 두며, formatter 함수로 같은 항목의 모든 계열 값을 더해 적는다. 이 계열은 범례와 툴팁에서 뺀다. 맨 위 계열의 라벨을 합계로 바꾸지 말 것. 그 조각의 원래 값이 사라진다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 100% 누적 막대 (percent-stacked-bar)

#### 툴팁에 원래 값 함께 보이기 (percent-stacked-bar.tooltip)

- 사용자 표현: “마우스를 올리면 실제 숫자도 보여 줘”
- 바꿀 설정: tooltip.formatter
- 적용: cartesian
- 하는 일: 마우스를 올렸을 때 비율과 함께 비율로 바꾸기 전의 원래 값도 보여 준다.
- AI 참고: 비율로 바꾸기 전 원래 값을 따로 두고 tooltip.formatter에서 함께 적는다.

### 트리맵 (treemap)

#### 단계별 색과 테두리 바꾸기 (treemap.levels)

- 사용자 표현: “큰 분류마다 색을 달리해줘”
- 바꿀 설정: series[].levels
- 적용: hierarchy
- 하는 일: 단계마다 색과 테두리를 다르게 한다.

#### 상위 분류 이름 보이기 (treemap.upperLabel)

- 사용자 표현: “큰 분류 이름도 보여 줘”
- 바꿀 설정: series[].upperLabel.show
- 적용: hierarchy
- 하는 일: 하위 항목 위에 상위 분류의 이름 띠를 보여 준다.
- AI 참고: 단계별로 다르게 하려면 levels의 각 단계에 upperLabel을 둔다.

#### 위치 표시줄 (treemap.breadcrumb)

- 사용자 표현: “지금 어느 단계인지 보여 줘”, “아래 경로 표시를 없애 줘”
- 바꿀 설정: series[].breadcrumb.show
- 적용: hierarchy
- 하는 일: 트리맵 아래에 지금 보고 있는 단계의 경로를 보이거나 숨긴다.

### 선버스트 (sunburst)

#### 라벨 방향 (sunburst.labelRotate)

- 사용자 표현: “글자를 고리를 따라 쓰게 해 줘”
- 바꿀 설정: series[].label.rotate
- 적용: hierarchy
- 하는 일: 조각 안 글자를 바깥 방향, 고리를 따르는 방향, 수평 가운데서 고른다.
- AI 참고: radial은 바깥 방향, tangential은 고리를 따라가는 방향, 0은 수평이다.

#### 고리 크기 (sunburst.radius)

- 사용자 표현: “가운데 구멍을 키워 줘”
- 바꿀 설정: series[].radius
- 적용: hierarchy
- 하는 일: 고리 전체의 안쪽과 바깥쪽 크기를 바꾼다.
- AI 참고: 예: ['15%', '90%']

### 산점도 (scatter)

#### 점 크기 (scatter.size)

- 사용자 표현: “점을 더 크게 해 줘”
- 바꿀 설정: series[].symbolSize
- 적용: cartesian
- 하는 일: 모든 점의 크기를 바꾼다.
- AI 참고: 숫자 하나(예: 8)를 준다. 값에 따라 크기를 바꾸려면 버블 차트를 쓴다.

#### 점 투명도 (scatter.opacity)

- 사용자 표현: “겹친 점이 보이게 해 줘”
- 바꿀 설정: series[].itemStyle.opacity
- 적용: cartesian
- 하는 일: 점을 반투명하게 해서 겹친 곳이 진하게 보이게 한다.
- AI 참고: 0에서 1 사이 값이다. 점이 많으면 0.3~0.6 정도로 둔다.

#### 추세선 그리기 (scatter.trend)

- 사용자 표현: “추세선을 그어 줘”
- 바꿀 설정: series[].markLine.data
- 적용: cartesian
- 하는 일: 점들의 전체 방향을 보여 주는 직선을 긋는다.
- 주의: 추세선은 관계의 방향을 요약할 뿐 원인을 뜻하지 않는다. 계산 방법(예: 최소제곱 직선)을 밝혔는지 확인한다.
- AI 참고: 확장 라이브러리 없이 자료 쪽에서 최소제곱 직선을 계산하고, 시작점과 끝점을 markLine.data에 [{coord: [x1, y1]}, {coord: [x2, y2]}] 형식으로 넣는다. 선 양 끝에 점과 화살표가 붙지 않도록 markLine의 symbol: 'none'으로 둘 것.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 버블 (bubble)

#### 원 크기 비율 (bubble.sizeScale)

- 사용자 표현: “원을 전체적으로 작게 해 줘”
- 바꿀 설정: series[].symbolSize
- 적용: cartesian
- 하는 일: 값에 따라 정해지는 원 크기를 전체적으로 키우거나 줄인다.
- 주의: 지름을 값에 비례시키면 큰 값이 실제보다 훨씬 크게 보인다. 넓이가 값에 비례하는지 확인한다.
- AI 참고: symbolSize 함수에서 넓이가 값에 비례하도록 Math.sqrt(값) * 계수로 지름을 정하고 계수만 바꾼다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

### 히스토그램 (histogram)

#### 막대 사이 빈틈 없애기 (histogram.gap)

- 사용자 표현: “막대를 붙여 줘”
- 바꿀 설정: series[].barCategoryGap
- 적용: cartesian
- 하는 일: 구간 막대 사이의 빈틈을 없애 연속된 구간임을 보여 준다.
- AI 참고: barCategoryGap을 '0%'로 둔다.

### 상자그림 (boxplot)

#### 상자 너비 (boxplot.width)

- 사용자 표현: “상자를 더 넓게 해 줘”
- 바꿀 설정: series[].boxWidth
- 적용: cartesian
- 하는 일: 상자의 가장 좁은 너비와 가장 넓은 너비를 정한다.
- AI 참고: [최소, 최대] 픽셀 값이다. 예: [7, 50]

### 히트맵 (heatmap)

#### 색 범위 바꾸기 (heatmap.visualMap)

- 사용자 표현: “색을 파랑에서 빨강으로 해줘”
- 바꿀 설정: visualMap.inRange.color, visualMap.min, visualMap.max
- 적용: cartesian
- 하는 일: 값에 따라 칸을 칠하는 색 범위와 가장 작은 값, 가장 큰 값을 바꾼다.

#### 칸 안에 값 보이기 (heatmap.label)

- 사용자 표현: “칸마다 숫자를 적어 줘”
- 바꿀 설정: series[].label.show
- 적용: cartesian
- 하는 일: 칸마다 값을 숫자로 적는다.
- AI 참고: 칸이 작으면 숫자가 겹치므로 칸이 충분히 클 때만 쓴다.

### 평행 좌표 (parallel)

#### 대상 하나 강조 (parallel.highlight)

- 사용자 표현: “이 차만 빨간 선으로 보여 줘”
- 바꿀 설정: series[].data[].lineStyle.color
- 적용: parallel
- 하는 일: 강조할 대상의 선 하나만 다른 색으로 칠하고, 나머지는 회색으로 둔다.
- AI 참고: 평행 좌표는 itemStyle 대신 lineStyle로 선 색을 정한다. 나머지 선은 lineStyle.opacity를 낮춘다.

#### 선 투명도 (parallel.opacity)

- 사용자 표현: “선이 너무 많아서 안 보여요”
- 바꿀 설정: series[].lineStyle.opacity
- 적용: parallel
- 하는 일: 선을 반투명하게 해서 많이 겹친 곳이 진하게 보이게 한다.
- AI 참고: 0에서 1 사이 값이다. 대상이 많으면 0.2~0.4 정도로 둔다.

### 차감 폭포 (subtractive-waterfall)

#### 전체·남은 값 막대 색 (subtractive-waterfall.ends)

- 사용자 표현: “처음과 마지막 막대만 다른 색으로 해 줘”
- 바꿀 설정: series[].data[].itemStyle.color
- 적용: cartesian
- 하는 일: 처음 전체 막대와 마지막 남은 값 막대를 빼는 항목과 다른 색으로 칠한다.
- AI 참고: 처음과 마지막 항목의 itemStyle.color만 바꾼다. 받침 막대 계열은 투명하게 둔다.

### 증감 폭포 (change-waterfall)

#### 늘어난 값과 줄어든 값 색 (change-waterfall.colors)

- 사용자 표현: “늘어난 건 파랑, 줄어든 건 주황으로 해 줘”
- 바꿀 설정: series[].itemStyle.color
- 적용: cartesian
- 하는 일: 늘어난 값 막대와 줄어든 값 막대를 서로 다른 색으로 칠한다.
- AI 참고: 늘어난 값 계열과 줄어든 값 계열에 각각 itemStyle.color를 준다. 빨강과 초록만으로 좋고 나쁨을 나타내지 않는다.

### 퍼널 (funnel)

#### 정렬 방향 (funnel.sort)

- 사용자 표현: “위가 넓은 깔때기로 해 줘”, “자료 순서대로 그려 줘”
- 바꿀 설정: series[].sort
- 적용: flow
- 하는 일: 깔때기를 큰 값이 위에 오는 모양, 작은 값이 위에 오는 모양, 자료 순서 그대로 가운데서 고른다.
- 주의: 정렬하면 단계 순서가 바뀔 수 있다. 그려진 순서가 실제 단계 순서와 같은지 확인한다.
- AI 참고: descending은 큰 값이 위, ascending은 작은 값이 위, none은 자료 순서 그대로다. 단계 순서를 지키려면 none을 쓴다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

#### 단계 사이 간격 (funnel.gap)

- 사용자 표현: “단계 사이를 띄워 줘”
- 바꿀 설정: series[].gap
- 적용: flow
- 하는 일: 단계와 단계 사이에 빈 간격을 둔다.
- AI 참고: 픽셀 값이다. 예: 2

### 생키 (sankey)

#### 단계별 색 바꾸기 (sankey.levels)

- 사용자 표현: “단계마다 색을 달리해줘”
- 바꿀 설정: series[].levels, series[].lineStyle.color
- 적용: flow
- 하는 일: 단계마다 노드 색을 다르게 하고, 흐름 선의 색을 바꾼다.

#### 흐름 방향 (sankey.orient)

- 사용자 표현: “위에서 아래로 흐르게 해 줘”
- 바꿀 설정: series[].orient
- 적용: flow
- 하는 일: 흐름을 왼쪽에서 오른쪽으로, 또는 위에서 아래로 그린다.
- AI 참고: horizontal 또는 vertical을 준다.

#### 띠 색 (sankey.linkColor)

- 사용자 표현: “흐름 띠를 출발 색으로 칠해 줘”
- 바꿀 설정: series[].lineStyle.color
- 적용: flow
- 하는 일: 흐름 띠를 출발 노드 색, 도착 노드 색, 두 색이 섞인 색 가운데 하나로 칠한다.
- AI 참고: lineStyle.color에 'source', 'target', 'gradient' 가운데 하나를 준다.

### 관계망 (graph)

#### 배치 방식 (graph.layout)

- 사용자 표현: “원 모양으로 배치해 줘”
- 바꿀 설정: series[].layout
- 적용: flow
- 하는 일: 노드를 서로 밀고 당기는 힘으로 배치하거나, 원 위에 둘러 배치한다.
- AI 참고: force는 힘 기반, circular는 원형, none은 노드 좌표를 직접 준다.

#### 연결된 노드만 강조 (graph.focus)

- 사용자 표현: “마우스를 올리면 연결된 것만 보여 줘”
- 바꿀 설정: series[].emphasis.focus
- 적용: flow
- 하는 일: 마우스를 올린 노드와 직접 연결된 노드만 진하게 두고 나머지는 흐리게 한다.
- AI 참고: 관계망에서는 emphasis.focus를 'adjacency'로 둔다.

#### 끌어서 움직이고 확대하기 (graph.roam)

- 사용자 표현: “마우스로 끌고 확대할 수 있게 해 줘”
- 바꿀 설정: series[].roam
- 적용: flow
- 하는 일: 마우스로 관계망을 끌어 옮기고 휠로 확대하거나 줄일 수 있게 한다.
- AI 참고: true, 'move', 'scale' 가운데 하나를 준다.

### 트리 (tree)

#### 펼치는 방향 (tree.orient)

- 사용자 표현: “위에서 아래로 펼쳐 줘”
- 바꿀 설정: series[].orient
- 적용: hierarchy
- 하는 일: 트리를 왼쪽에서 오른쪽, 위에서 아래 같은 방향으로 펼친다.
- AI 참고: LR, RL, TB, BT 가운데 하나를 준다. 방사형으로 펼치려면 layout을 radial로 둔다. TB나 BT로 바꾸면 잎 이름이 가로로 이어져 겹치므로 label.rotate와 leaves.label.rotate를 -90으로 돌리고, 위아래 여백(top, bottom)을 넉넉히 둘 것(공식 예제 tree-vertical 참고).

#### 가지 모양 (tree.edgeShape)

- 사용자 표현: “가지를 꺾은 선으로 해 줘”
- 바꿀 설정: series[].edgeShape
- 적용: hierarchy
- 하는 일: 가지를 부드러운 곡선 또는 꺾은 선으로 잇는다.
- AI 참고: curve 또는 polyline을 준다.

#### 노드 색 (tree.nodeColor)

- 사용자 표현: “점 색을 파란색으로 해 줘”
- 바꿀 설정: series[].itemStyle.color
- 적용: hierarchy
- 하는 일: 트리의 점(노드) 색을 바꾼다.
- AI 참고: 트리는 기본 색상 목록을 쓰지 않으므로 itemStyle.color로 정한다. 단계마다 다르게 하려면 data의 각 항목에 itemStyle을 준다.

### 코드 다이어그램 (chord)

#### 작은 조각 최소 각도 (chord.minAngle)

- 사용자 표현: “작은 지역도 보이게 해 줘”
- 바꿀 설정: series[].minAngle
- 적용: flow
- 하는 일: 아주 작은 집단도 보이도록 원 둘레 조각의 최소 크기를 정한다.
- 주의: 작은 조각에 최소 크기를 주면 실제보다 크게 보인다. 최소 각도를 줬다면 그 사실을 밝혔는지 확인한다.
- AI 참고: 도 단위 값이다. 예: 5
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

#### 띠 색 (chord.linkColor)

- 사용자 표현: “띠를 보낸 쪽 색으로 칠해 줘”
- 바꿀 설정: series[].lineStyle.color
- 적용: flow
- 하는 일: 띠를 보낸 집단의 색 또는 받은 집단의 색으로 칠한다.
- AI 참고: lineStyle.color에 'source' 또는 'target'을 준다.

### 한국 시도 지도 (korea-sido-map)

#### 지도 색 범위 바꾸기 (korea-sido-map.visualMap)

- 사용자 표현: “값이 클수록 진하게 해줘”
- 바꿀 설정: visualMap.inRange.color, visualMap.min, visualMap.max
- 적용: map
- 하는 일: 값에 따라 지역을 칠하는 색 범위와 가장 작은 값, 가장 큰 값을 바꾼다.
- 주의: 색 범위의 최솟값과 최댓값을 바꾸면 같은 값도 다른 색으로 칠해진다. 범위가 자료의 실제 값과 맞는지, 범례에 단위가 적혔는지 확인한다.
- 숫자의 의미나 인상을 바꿀 수 있으므로 바꾼 뒤 결과 점검에서 다시 확인한다.

#### 한 지역 강조 (korea-sido-map.highlight)

- 사용자 표현: “서울만 진하게 칠해 줘”
- 바꿀 설정: series[].data[].itemStyle.areaColor
- 적용: map
- 하는 일: 강조할 지역 하나만 다른 색으로 칠하고, 나머지는 옅은 색으로 둔다.
- AI 참고: 지도는 지역 색을 itemStyle.color가 아니라 itemStyle.areaColor로 정한다. 강조할 지역의 data 항목에 넣는다. visualMap이 이 지도를 칠하고 있으면 areaColor가 무시된다. 한 지역만 강조하려면 visualMap이 이 계열을 칠하지 않게 하고(visualMap.seriesIndex: [] 또는 visualMap 제거), 값 색 범례가 사라진다는 점을 알릴 것. 값 색을 유지하면서 강조하려면 강조할 지역에 굵은 테두리(itemStyle.borderColor, borderWidth)를 줄 것.

#### 시도 경계선 (korea-sido-map.border)

- 사용자 표현: “경계선을 흰색으로 굵게 해 줘”
- 바꿀 설정: series[].itemStyle.borderColor, series[].itemStyle.borderWidth
- 적용: map
- 하는 일: 시도 사이 경계선의 색과 굵기를 바꾼다.

#### 끌어서 움직이고 확대하기 (korea-sido-map.roam)

- 사용자 표현: “지도를 확대할 수 있게 해 줘”
- 바꿀 설정: series[].roam
- 적용: map
- 하는 일: 마우스로 지도를 끌어 옮기고 휠로 확대하거나 줄일 수 있게 한다.
- AI 참고: true, 'move', 'scale' 가운데 하나를 준다.

## 추천 색 조합

사용자가 색 이름만 말하면 원색 대신 아래 조합에서 가까운 색을 쓴다.

| 이름 | 쓰는 때 | 색 |
|---|---|---|
| 기본 (default) | 색을 따로 정하지 않았을 때 ECharts 6이 쓰는 색이다. 처음 만들 때는 이 색으로 시작한다. | #5070dd, #b6d634, #505372, #ff994d, #0ca8df, #ffd10a, #fb628b, #785db0, #3fbe95 |
| 차분한 색 (calm) | 보고서나 발표 자료처럼 색이 튀지 않아야 할 때 쓴다. | #4c6a92, #7fa7a3, #c9a66b, #b07a7c, #8a8fb5, #6f8f6b, #a9a39b |
| 색약 배려 (colorblind) | 색약이 있는 사람도 항목을 구분해야 할 때 쓴다. 오카베·이토(Okabe-Ito) 색 조합이다. | #0072b2, #e69f00, #009e73, #d55e00, #56b4e9, #cc79a7, #f0e442 |
| 강조용 (highlight) | 한 항목만 눈에 띄게 할 때 쓴다. 첫 색은 강조할 항목에, 나머지 회색은 다른 항목에 칠한다. | #d9480f, #868e96, #adb5bd, #ced4da, #dee2e6 |
