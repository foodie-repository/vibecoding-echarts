# 한국어 기본 설정 파일

[바이브코딩 ECharts](https://foodie-repository.github.io/vibecoding-echarts/)의 차트가 쓰는 한국어 기본 설정을 파일 하나(echarts-ko.js)로 묶었습니다. Apache ECharts 6과 함께 씁니다.

## 들어 있는 것

| 이름 | 하는 일 |
|---|---|
| 테마 vibecoding-ko | 한글 글꼴과 대체 글꼴, 기본 색 6개를 정합니다. 강조색은 VibecodingKo.ACCENT에 있습니다. |
| VibecodingKo.formatNumber(값) | 숫자에 천 단위 쉼표를 붙입니다. |
| VibecodingKo.formatAxisLabels(눈금 목록) | 한 축의 눈금을 같은 단위로 적습니다. 눈금 대부분이 1만 이상이면 만·억 단위로 줄이고 소수 한 자리까지 적습니다. 0은 0으로 적습니다. |
| VibecodingKo.koreanValueAxis(값 목록) | 위 규칙으로 눈금을 정한 값 축 설정을 돌려줍니다. |
| VibecodingKo.formatDate(날짜, 종류) | 2026년 11월 23일, 2026년 11월, 2026-11, 2026년 같은 한국어 날짜로 적습니다. 종류는 day, monthLong, month, year입니다. |
| VibecodingKo.SAVE_IMAGE | 고해상도 PNG로 저장할 때 쓰는 설정(pixelRatio 2)입니다. |

글꼴은 웹에서 불러오지 않고 컴퓨터에 설치된 글꼴(Pretendard, Noto Sans KR, Apple SD Gothic Neo, 맑은 고딕 순서)을 씁니다.

## 쓰는 방법

ECharts 다음에 이 파일을 불러오고, 차트를 만들 때 테마 이름을 적습니다.

```html
<div id="chart" style="height: 400px"></div>
<script src="https://cdn.jsdelivr.net/npm/echarts@6/dist/echarts.min.js"></script>
<script src="echarts-ko.js"></script>
<script>
  const chart = echarts.init(document.getElementById('chart'), 'vibecoding-ko');
  const values = [120000, 0, 85000];
  chart.setOption({
    xAxis: {type: 'category', data: ['1월', '2월', '3월']},
    yAxis: VibecodingKo.koreanValueAxis(values),
    tooltip: {trigger: 'axis', valueFormatter: v => VibecodingKo.formatNumber(v) + '원'},
    series: [{type: 'line', data: values}],
  });
  // PNG로 저장: chart.getDataURL(VibecodingKo.SAVE_IMAGE)
</script>
```

HTML 파일 하나로 주고받으려면 `<script src="echarts-ko.js">` 대신 이 파일의 내용을 `<script>` 태그 안에 그대로 붙여 넣습니다.

## 라이선스

echarts-ko.js는 MIT 라이선스입니다([LICENSE](../LICENSE)). 이 안내문은 [LICENSE-CONTENT.md](../LICENSE-CONTENT.md)를 따릅니다.
