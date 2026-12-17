# 바이브코딩 ECharts 강의 자료

[바이브코딩 ECharts](https://foodie-repository.github.io/vibecoding-echarts/)의 입문 순서 14종을 차례로 따라 하는 실습 폴더입니다. 폴더마다 실습 자료, 단계별 요청문, 결과를 확인할 기준이 들어 있습니다.

## 준비할 것

- 파일을 읽고 쓸 수 있는 AI 코딩 도구. 채팅형 AI만 쓴다면 사이트의 [채팅형 AI로 만드는 방법](https://foodie-repository.github.io/vibecoding-echarts/#/ai?section=chat)을 따릅니다.
- 만든 HTML 파일을 열 웹 브라우저와 인터넷 연결. 만든 차트가 ECharts를 인터넷에서 불러옵니다.
- 실습할 폴더를 복사해 둔 작업 폴더. 복사한 폴더에서 실습하면 원래 자료가 바뀌지 않습니다.

## 한 폴더를 따라 하는 방법

1. AI 코딩 도구에서 실습 폴더를 엽니다.
2. 폴더의 README에 있는 요청문을 1번부터 하나씩 붙여 넣습니다. 한 번에 모두 보내지 말고, 답을 확인한 뒤 다음 요청문을 보냅니다.
3. AI가 자료 처리 방법을 물으면 README의 자료 설명을 보고 답합니다.
4. 만들어진 HTML 파일을 더블클릭해 브라우저로 열고, README의 결과 확인 기준을 하나씩 확인합니다.

## 실습 순서

| 순서 | 폴더 | 차트 | 이 차트로 답할 질문 |
|---|---|---|---|
| 1 | [01-sorted-bar](01-sorted-bar/README.md) | 정렬된 가로 막대 | 2024년과 2025년의 지출을 합치면 어느 항목에 돈을 가장 많이 썼을까? |
| 2 | [02-grouped-bar](02-grouped-bar/README.md) | 묶은 막대 | 두 지점은 판매경로마다 얼마나 팔았을까? |
| 3 | [03-line](03-line/README.md) | 선 | 2023년과 2024년에 한국을 찾은 외국인 관광객 수는 달마다 어떻게 달랐을까? |
| 4 | [04-stacked-area](04-stacked-area/README.md) | 누적 영역 | 접수경로별 이용수는 달마다 얼마나 되고, 구성은 어떻게 바뀌었을까? |
| 5 | [05-donut](05-donut/README.md) | 도넛 | 전체 지출에서 식비, 교통, 문화는 각각 얼마를 차지할까? |
| 6 | [06-percent-stacked-bar](06-percent-stacked-bar/README.md) | 100% 누적 막대 | 두 지점의 판매는 방문과 온라인이 어떤 비율로 나뉠까? |
| 7 | [07-treemap](07-treemap/README.md) | 트리맵 | 생활비 안에서 식비와 교통, 그 아래 항목들은 얼마나 큰 몫을 차지할까? |
| 8 | [08-histogram](08-histogram/README.md) | 히스토그램 | 응답자들의 통근 시간은 어느 구간에 몰려 있을까? |
| 9 | [09-scatter](09-scatter/README.md) | 산점도 | 공부시간이 길수록 연습점수도 높을까? |
| 10 | [10-heatmap](10-heatmap/README.md) | 히트맵 | 요일과 시간대에 따라 이용수가 어떻게 다를까? |
| 11 | [11-change-waterfall](11-change-waterfall/README.md) | 증감 폭포 | 한 달 동안 수입과 지출에 따라 잔액이 어떻게 바뀌었을까? |
| 12 | [12-sankey](12-sankey/README.md) | 생키 | 들어온 건은 어느 단계를 거쳐 어디에서 끝났을까? |
| 13 | [13-bar-race](13-bar-race/README.md) | 바 레이스 | 나흘 동안 다섯 항목의 순위는 어떻게 뒤바뀌었을까? |
| 14 | [14-korea-sido-map](14-korea-sido-map/README.md) | 한국 시도 지도 | 시도마다 대출자 한 명이 빌린 책은 몇 권일까? |

차트 하나를 만들어 본 뒤에는 [AI와 함께 하는 분석 실습](analysis/README.md)에서 자료를 이해하고, 전처리를 계획하고, 결과를 검증하는 과정을 따로 연습합니다.

## 한 차트를 익히는 순서

폴더 하나는 다음 순서로 익힙니다.

1. 질문 하나: 이 차트로 답할 질문을 먼저 정합니다.
2. 데이터 점검: 한 행의 의미, 열과 단위, 빈 값과 0을 확인합니다. 내 자료는 사이트의 [데이터 점검](https://foodie-repository.github.io/vibecoding-echarts/#/check)에서 미리 살펴볼 수 있습니다.
3. 제작: 1번 만들기 요청문으로 차트를 만듭니다.
4. 결과 점검: 2번 결과 점검 요청문과 결과 확인 기준으로 합계, 단위, 값 축의 시작점을 확인한 뒤, 3번 요청문으로 자주 하는 수정 한 가지를 해 봅니다.

## 자료와 이용 조건

가상 자료는 학습용으로 만든 값이며 실제 기록이 아닙니다. 공공데이터를 쓴 폴더에는 출처를 적었습니다. 한국 시도 지도 파일의 이용 조건은 14-korea-sido-map 폴더의 LICENSE-DATA.txt에 있습니다.

이 폴더의 설명과 요청문은 CC BY-NC 4.0에 추가 허락을 더해 배포합니다. 요청문으로 자기 자료의 차트를 만드는 일은 업무와 영리 목적을 포함해 허용합니다. 자세한 내용은 저장소의 [LICENSE-CONTENT.md](../LICENSE-CONTENT.md)에 있습니다.
