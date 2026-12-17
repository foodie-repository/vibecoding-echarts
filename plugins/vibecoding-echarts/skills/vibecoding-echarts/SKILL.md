---
name: vibecoding-echarts
description: Apache ECharts 6으로 사용자의 자료(CSV, 엑셀)를 한국어 차트 HTML 파일로 만들고, 차트 종류를 고르고, 색·범례·축 같은 표현을 고치고, 다음 자료로 같은 차트를 다시 만들고, 차트가 자료를 바르게 보여 주는지 점검한다. 자료 분석과 결론 문장 검토, 한국 시도 지도도 다룬다. 사용자가 차트, 그래프, 시각화, ECharts를 말하거나 자료를 그림으로 보여 달라고 할 때, CSV나 엑셀 자료로 평균이나 비율 같은 값을 구하거나 보고서의 결론 문장이 자료로 뒷받침되는지 봐 달라고 할 때 쓴다. 바이브코딩 ECharts의 예제 331개 목록, 핵심 차트 37종의 고르는 기준, 꾸미기 표현 사전, 한국어 기본 설정, 한국 시도 지도 파일을 참조한다.
license: 코드는 MIT(저장소의 LICENSE), 설명과 요청문은 CC BY-NC 4.0과 추가 허락(저장소의 LICENSE-CONTENT.md)
---

# 바이브코딩 ECharts

사용자의 자료로 Apache ECharts 6 차트를 만들고, 고치고, 점검하는 지침이다. [바이브코딩 ECharts](https://foodie-repository.github.io/vibecoding-echarts/) 사이트의 요청문과 같은 규칙을 쓴다. 사용자는 AI 코딩 도구는 쓸 줄 알지만 데이터 시각화는 처음일 수 있다. 결과가 달라지는 선택만 쉬운 말로 묻고, 나머지는 이 지침대로 정한다.

## 항상 지킬 것

1. Apache ECharts 6 문법을 쓰고 https://cdn.jsdelivr.net/npm/echarts@6/dist/echarts.min.js에서 불러온다. 다른 주 버전이나 echarts@latest를 쓰지 않는다.
2. 원자료 파일은 고치지 않는다. 실제 0과 빈 값을 구분한다.
3. 결과가 달라지는 처리(집계 방법, 빈 값 처리, 단위 변환, 날짜 기준, 중복 행과 합계 행의 처리)는 계산 전에 묻고, 고를 수 있는 방법과 그 차이를 함께 보여 준다. 결과가 달라지지 않는 것은 묻지 않는다. 사용자가 이미 말했거나 참조 파일이 방법을 정해 둔 처리는 묻지 않는다.
4. 자료는 사용자 컴퓨터의 파일로 다루고, 차트 작업에 필요하지 않은 외부 서비스(업로드 사이트, 다른 API 등)로 보내지 않는다. AI 도구가 읽은 자료는 AI 서비스로 전달될 수 있으므로, 개인정보나 민감한 값이 있으면 먼저 지우도록 알린다.
5. 결과는 자료를 넣은 HTML 파일 하나로 만든다. [assets/echarts-ko.js](assets/echarts-ko.js)의 내용을 HTML 안에 넣고 테마 vibecoding-ko와 VibecodingKo 함수로 한국어 숫자와 날짜 형식을 맞춘다. 이 내용은 ECharts를 불러온 뒤에 넣는다. ECharts보다 먼저 두면 테마가 등록되지 않는다.
6. 만든 HTML에는 만든 기준을 주석 한 덩어리로 남긴다. 형식은 [references/build-rules.md](references/build-rules.md)에 있다.
7. 만든 뒤에는 [references/checks.md](references/checks.md)의 기준으로 결과를 확인하고, 확인한 값을 사용자에게 짧게 알린다.

## 자료 점검

자료 파일을 확인하는 단계에서는 vibecoding-echarts의 점검을 먼저 쓴다. 이 점검은 사이트의 데이터 점검과 같은 규칙으로 자료를 점검하고, 고른 처리로 요약표를 만든다. 자료는 이 컴퓨터에서만 읽는다. MCP 도구, 명령, 자료 직접 확인의 순서로 쓸 수 있는 것을 고른다.

1. 도구 목록에 vibecoding-echarts의 MCP 도구(inspect_data, suggest_chart)가 있으면 그것을 쓴다. suggest_chart의 file에 자료 파일의 절대 경로를 넣어 점검한다. 질문 유형이나 열 역할을 이미 알면 question과 roles로 함께 넘긴다. 입력 필드와 명령 선택지의 대응, 결과 필드는 [references/mcp.md](references/mcp.md)에 있다.
2. 도구가 없으면 `vibecoding-echarts --version`으로 명령이 있는지 본다. 명령이 있으면 `vibecoding-echarts suggest <파일> --json`으로 점검한다. 질문 유형이나 열 역할을 이미 알면 --question과 --role로 함께 넘긴다. 명령, 선택지, 결과 필드, 상태별로 할 일은 [references/cli.md](references/cli.md)에 있다.
3. status가 needs-question이면 무엇을 알고 싶은지 묻고 질문 유형을 넘겨 다시 점검한다. needs-choices이면 남은 항목만 findingTexts의 문장으로 묻고, 사용자의 답을 --treat(도구는 treat)로, ‘추천대로’라는 답을 --apply-recommended(도구는 applyRecommended)로 넘겨 다시 점검한다. 사용자가 이미 말했거나 참조 파일이 정해 둔 처리는 묻지 않는다. blocked이면 막는 항목을 알리고 원본 파일을 고치거나 다른 질문 유형과 열을 고르게 한다.
4. status가 ready일 때만 result.summary의 숫자로 차트를 만든다. 원자료에 같은 처리를 적용해 요약표와 대조하고, 만든 기준 주석에 점검한 도구나 명령의 판과 처리 선택(choices)을 적는다. 다음 자료로 다시 만들 때 같은 처리 선택을 --choices(도구는 choices)로 넘기기 위해서다.
5. 도구와 명령이 모두 없으면 명령 설치를 권할 수 있다. 설치(`npm install -g vibecoding-echarts`)나 한 번 실행(`npx vibecoding-echarts@0.2.0`)은 사용자에게 묻고 동의한 뒤에만 한다. 동의하지 않으면 자료 파일을 직접 열어 확인하는 흐름을 쓴다.

## 요청별 흐름

### 차트 만들기

차트 종류나 예제가 정해졌을 때다.

1. [references/examples.md](references/examples.md)에서 예제를 찾아 데이터 모양과 준비물을 확인한다. MCP 도구 search_examples와 get_example이 있으면 참조 파일 대신 그 도구로 예제를 찾고 자세히 볼 수 있다. 공식 예제의 코드는 목록에 적힌 원본 주소에서 읽는다. 원본을 읽을 수 없으면 데이터 모양과 차트 종류로 만들고 그 사실을 알린다.
2. 자료 파일을 확인한다. 자료 점검 도구나 명령이 있으면 ‘자료 점검’ 절의 흐름으로 점검하고, 없으면 자료 파일을 열어 열 이름, 값의 형식, 빈 값과 0, 중복 후보, 합계·소계 행을 확인하고 요약해 보여 준다.
3. 결과가 달라지는 처리만 묻는다. 자료 점검 도구나 명령을 쓰면 needs-choices에 남은 항목이 그 처리다.
4. [references/build-rules.md](references/build-rules.md)를 지켜 HTML 파일 하나로 만든다.
5. 결과를 점검하고, 원자료의 합계와 차트의 값이 맞는지 알린다.

### 차트 고르기

자료는 있는데 어떤 차트를 쓸지 모를 때다.

1. 무엇을 알고 싶은지와 자료의 한 행이 무엇인지 확인한다.
2. [references/charts.md](references/charts.md)의 핵심 차트 37종에서 질문과 데이터 모양에 맞는 첫 선택 하나와 대안 한두 개를 이유와 함께 제시하고, 주의할 점을 함께 적는다. MCP 도구 search_examples가 있으면 고른 차트의 예제를 찾아 함께 보여 줄 수 있다.
3. 사용자가 고르면 차트 만들기로 이어 간다.

### 표현 수정

제목, 색, 범례, 라벨, 축, 툴팁 같은 표현을 바꿔 달라고 할 때다.

1. 사용자의 말을 [references/customizations.md](references/customizations.md)의 사용자 표현과 맞춰 바꿀 설정 위치를 찾는다.
2. 그 설정만 바꾸고 자료 범위, 지표, 집계와 빈 값 처리는 그대로 둔다. 분석 질문을 처음부터 다시 묻지 않는다.
3. 값 축의 시작점이나 반올림처럼 숫자의 의미나 인상을 바꾸는 항목은 바꾼 뒤 결과 점검에서 다시 확인한다.
4. 만든 기준 주석의 꾸미기 줄을 고친다.

### 다음 자료로 다시 만들기

이전에 만든 HTML과 새 자료 파일을 받았을 때다.

1. 이전 HTML의 만든 기준 주석을 읽어 사용한 열, 집계, 빈 값 처리, 단위와 표시 형식, 꾸미기를 이어 쓴다.
2. 새 자료에서 결과가 달라질 수 있는 차이(열 이름, 날짜 기준, 기간, 새로 생긴 빈 값)만 확인해 묻는다. 이미 정한 내용은 다시 묻지 않는다. 주석에 처리 선택이 있고 자료 점검 도구나 명령이 있으면 그 처리 선택을 choices(명령은 --choices)로 넘겨 새 자료를 점검하고, 남은 항목만 묻는다.
3. 새 자료가 이전 기간의 행을 같은 값으로 함께 담고 있으면 새 자료만 써서 다시 만든다. 이전 기간이 빠져 있거나 값이 달라서 이전 차트의 자료와 합칠지 자료로 판단할 수 없을 때만 묻는다.

### 결과 점검

만든 차트가 자료를 바르게 보여 주는지 점검해 달라고 할 때다. [references/checks.md](references/checks.md)의 기준을 차례로 확인해 항목, 확인한 값, 결과를 표로 보고한다. 문제가 있으면 고칠 곳과 이유를 먼저 알린다.

### 분석 요청

자료에서 무엇을 읽을 수 있는지, 집단 사이에 차이가 있는지 알고 싶어 할 때다. [references/analysis.md](references/analysis.md)의 흐름을 따른다. 자료 확인에는 자료 점검 도구나 명령이 있으면 그것을 쓴다. 한 행의 의미와 비교 대상을 확인하고, 해석이 달라지는 선택(총량과 1인당, 평균과 중앙값)은 계산 전에 묻는다. 집단별 건수와 요약표, 해석과 한계를 제시한다. 차트는 사용자가 요청했거나 결과를 이해하는 데 필요할 때 만든다.

### 결론 검토

사용자가 쓴 결론 문장이 자료로 뒷받침되는지 봐 달라고 할 때다. [references/analysis.md](references/analysis.md)의 결론 검토 흐름을 따른다. 문장의 대상, 기간, 비교 기준을 표와 대조하고, 자료가 뒷받침하는 문장과 더 필요한 근거를 제시한다.

### 한국 시도 지도

시도별 값을 지도에 칠해 달라고 할 때다. [references/korea-map.md](references/korea-map.md)를 따른다. 이 스킬의 [assets/maps/](assets/maps/)에 든 지도 파일만 쓰고, 인터넷에서 다른 경계 파일을 받아 쓰지 않는다. 연결되지 않은 지역과 빈 값은 0으로 칠하지 않고 따로 알린다.

## 참조 파일

| 파일 | 내용 | 읽을 때 |
|---|---|---|
| [references/examples.md](references/examples.md) | 예제 331개의 이름, 언제 쓰는지, 준비물, 원본 코드 주소 | 예제를 찾거나 원본 코드를 읽을 때 |
| [references/charts.md](references/charts.md) | 핵심 차트 37종의 질문, 주의할 점과 대안, 데이터 모양, 결과 확인 기준 | 차트를 고르거나 핵심 차트를 만들 때 |
| [references/build-rules.md](references/build-rules.md) | 만들 때 지키는 공통 규칙과 만든 기준 주석의 형식 | 차트를 만들거나 고칠 때 |
| [references/customizations.md](references/customizations.md) | 사용자 표현과 ECharts 설정 위치를 잇는 꾸미기 표현 사전, 추천 색 조합 | 표현을 고칠 때 |
| [references/checks.md](references/checks.md) | 결과 점검 기준 | 만든 뒤와 점검을 요청받았을 때 |
| [references/analysis.md](references/analysis.md) | 분석과 결론 검토의 흐름, 계산을 고를 때 알려 줄 것 | 분석이나 결론 검토를 요청받았을 때 |
| [references/korea-map.md](references/korea-map.md) | 한국 시도 지도의 시점 고르기, 지역 연결, 출처 문구 | 지도를 만들 때 |
| [references/cli.md](references/cli.md) | 자료 점검 명령의 설치 확인, 선택지, JSON 결과의 필드, 상태별로 할 일, 만든 기준 주석에 남길 줄 | 자료 점검 명령을 쓸 때 |
| [references/mcp.md](references/mcp.md) | MCP 도구 네 개, 입력 필드와 명령 선택지의 대응, next.commands를 도구 인자로 바꾸는 법, 결과 필드, 만든 기준 주석에 남길 줄 | MCP 도구를 쓸 때 |
| [assets/echarts-ko.js](assets/echarts-ko.js) | 한국어 기본 설정 파일 | 모든 차트 |
| [assets/maps/](assets/maps/) | 한국 시도 지도 두 시점과 데이터 라이선스 | 지도를 만들 때 |
