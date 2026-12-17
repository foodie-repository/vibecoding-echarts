# 바이브코딩 ECharts 플러그인

Claude Code, Codex, Antigravity에서 쓰는 플러그인입니다. 사용자의 CSV·엑셀 자료로 Apache ECharts 6 한국어 차트를 만들 때, AI 도구가 자료를 먼저 점검하고 맞는 차트와 예제를 고르도록 돕습니다. 같은 규칙을 쓰는 사이트는 https://foodie-repository.github.io/vibecoding-echarts/에 있습니다.

## 들어 있는 것

- 스킬 vibecoding-echarts: 차트를 만들고, 고치고, 점검하는 지침입니다. 예제 목록, 핵심 차트를 고르는 기준, 한국어 기본 설정, 한국 시도 지도 안내를 함께 담았습니다. 공개 저장소의 skills/vibecoding-echarts/와 같은 파일입니다.
- MCP 서버: 도구 네 개를 줍니다. AI 도구의 도구 목록에는 이 플러그인의 echarts 서버로 보입니다.
  - inspect_data: 자료 파일을 사이트의 데이터 점검기와 같은 규칙으로 점검합니다.
  - suggest_chart: 점검 결과에 차트 추천과 AI에게 붙여 넣을 복사용 요약을 더합니다.
  - search_examples: 예제 331개에서 검색어와 조건에 맞는 예제를 찾습니다.
  - get_example: 예제 하나의 데이터 모양, 준비물, 요청문을 줍니다.

## 준비할 것

MCP 서버는 `npx -y vibecoding-echarts@0.2.0 mcp`로 실행합니다. 그래서 이 컴퓨터에 Node.js 22.12 이상과 npm이 있어야 합니다. 처음 실행할 때 npm에서 패키지 코드를 내려받습니다. 이것은 프로그램을 받는 일이며, 사용자 자료를 보내는 일이 아닙니다.

이 플러그인은 macOS에서 시험했습니다. Windows나 Linux에서 동작하지 않으면 아래 ‘문의’의 이슈로 알려 주세요.

## 설치

### Claude Code

```
claude plugin marketplace add foodie-repository/vibecoding-echarts
claude plugin install vibecoding-echarts@vibecoding-echarts
```

### Codex

```
codex plugin marketplace add foodie-repository/vibecoding-echarts
codex plugin add vibecoding-echarts@vibecoding-echarts
```

Codex의 플러그인 목록에서 골라 설치해도 됩니다.

### Antigravity

저장소를 내려받은 뒤 플러그인 폴더를 설치합니다.

```
git clone https://github.com/foodie-repository/vibecoding-echarts
agy plugin install ./vibecoding-echarts/plugins/vibecoding-echarts
```

## 자료 처리

자료 파일은 이 컴퓨터에서만 읽고 어디에도 보내지 않습니다. 다만 도구 결과(점검 결과와 요약표)는 AI 도구를 거쳐 AI 서비스로 전달될 수 있습니다. 자료에 개인정보나 민감한 값이 있으면 먼저 지우세요. MCP 도구는 확장자가 .csv, .tsv, .txt, .xlsx인 파일만 읽습니다.

## 문의

틀린 결과나 고칠 점은 공개 저장소의 이슈(https://github.com/foodie-repository/vibecoding-echarts/issues)로 알려 주세요. 이슈는 누구나 볼 수 있으니 자료 파일이나 그 값은 올리지 말고, 같은 문제가 나는 작은 예시 자료를 만들어 붙여 주세요.

## 라이선스

코드는 MIT(LICENSE)를 따르고, 설명과 요청문, 규칙 파일은 CC BY-NC 4.0과 추가 허락(LICENSE-CONTENT.md)을 따릅니다. 요청문으로 자기 자료의 차트를 만드는 일은 업무와 영리 목적을 포함해 허용합니다. 저장소: https://github.com/foodie-repository/vibecoding-echarts
