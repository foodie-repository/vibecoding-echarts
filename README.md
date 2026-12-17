# 바이브코딩 ECharts (vibecoding-echarts)

Vibecoding ECharts is a Korean guide to making charts with Apache ECharts 6 through AI coding tools, covering all 329 official examples and 2 custom examples. The site at https://foodie-repository.github.io/vibecoding-echarts/ gives copy-ready prompts, a chart chooser and an in-browser data check. The agent skill in skills/vibecoding-echarts lets an AI coding tool build, fix and check charts from your own CSV or Excel files. The code for users is MIT, and the explanations, prompts and lessons are CC BY-NC 4.0 with an extra permission to make your own charts, including for work.

바이브코딩 ECharts는 AI 코딩 도구로 Apache ECharts 6 차트를 만드는 사람을 위한 한국어 안내입니다. 공식 예제 329개와 자체 예제 2개를 한국어로 찾고, 예제마다 AI에게 줄 요청문을 복사해 내 자료로 차트를 만듭니다. 이 저장소에는 사이트 파일과 함께 AI 코딩 도구용 스킬, 한국어 기본 설정 파일, 강의 자료를 둡니다.

## 사이트

[https://foodie-repository.github.io/vibecoding-echarts/](https://foodie-repository.github.io/vibecoding-echarts/)

예제 갤러리, 차트 고르기, 데이터 점검, AI로 차트 만들기, 분석·시각화 원칙 화면이 있습니다. 데이터 점검은 내 자료를 브라우저 안에서만 읽고 서버로 보내지 않습니다.

## 플러그인으로 설치

Claude Code, Codex, Antigravity에서는 플러그인 하나로 스킬(skills/vibecoding-echarts와 같은 파일), 자료 점검과 예제 찾기를 하는 MCP 도구 네 개, 한국어 기본 설정과 한국 시도 지도 파일을 함께 설치합니다. 플러그인의 MCP 도구는 `npx -y vibecoding-echarts@0.2.0 mcp`로 실행되므로 Node.js 22.12 이상과 npm이 있어야 합니다. 처음 실행할 때 npm에서 명령의 코드를 내려받으며, 점검할 자료는 보내지 않습니다.

```sh
# Claude Code
claude plugin marketplace add foodie-repository/vibecoding-echarts
claude plugin install vibecoding-echarts@vibecoding-echarts
# Codex
codex plugin marketplace add foodie-repository/vibecoding-echarts
codex plugin add vibecoding-echarts@vibecoding-echarts
# Antigravity
git clone https://github.com/foodie-repository/vibecoding-echarts
agy plugin install ./vibecoding-echarts/plugins/vibecoding-echarts
```

설치한 뒤에는 “이 CSV로 월별 선 차트를 만들어 줘”처럼 평소 말로 요청합니다. AI 도구는 MCP 도구로 자료를 먼저 점검하고, 결과가 달라지는 처리만 물은 뒤 차트를 만듭니다. 도구를 부를 때마다 AI 도구가 허락을 묻거나 사용자가 정한 허용 규칙을 따릅니다. Node.js가 없으면 아래처럼 스킬만 설치해도 됩니다.

설치 명령과 MCP 도구는 macOS에서 시험했습니다. Windows나 Linux에서 동작하지 않으면 이슈로 알려 주세요.

## 스킬 설치

skills/vibecoding-echarts 폴더를 쓰는 AI 코딩 도구의 스킬 폴더에 복사합니다.

| 도구 | 모든 프로젝트에서 쓰기 | 한 프로젝트에서만 쓰기 |
|---|---|---|
| Codex | ~/.agents/skills/ | 작업 폴더의 .agents/skills/ |
| Claude Code | ~/.claude/skills/ | 프로젝트의 .claude/skills/ |

```sh
# Codex
cp -R skills/vibecoding-echarts ~/.agents/skills/
# Claude Code
cp -R skills/vibecoding-echarts ~/.claude/skills/
```

설치한 뒤에는 “이 CSV로 월별 선 차트를 만들어 줘”처럼 평소 말로 요청합니다. 스킬은 결과가 달라지는 처리만 묻고, 자료를 넣은 HTML 파일 하나로 차트를 만든 뒤 결과를 점검합니다.

자료 점검 명령 vibecoding-echarts를 함께 설치하면, 스킬이 사이트의 데이터 점검과 같은 규칙으로 자료를 점검하고 고른 처리로 만든 요약표의 숫자로 차트를 만듭니다. Node.js 22.12 이상에서 `npm install -g vibecoding-echarts`로 설치합니다. 명령이 없으면 스킬은 설치해도 되는지 먼저 묻고, 동의하지 않으면 자료 파일을 직접 열어 확인합니다. 이 명령도 자료를 이 컴퓨터에서만 읽고 어디에도 보내지 않습니다.

플러그인 없이 스킬을 직접 설치했다면 MCP 서버만 따로 등록해 같은 도구를 쓸 수 있습니다. Node.js 22.12 이상과 npm이 필요합니다.

```sh
# Claude Code
claude mcp add vibecoding-echarts -- npx -y vibecoding-echarts@0.2.0 mcp
# Codex
codex mcp add vibecoding-echarts -- npx -y vibecoding-echarts@0.2.0 mcp
# Antigravity
agy mcp add vibecoding-echarts -- npx -y vibecoding-echarts@0.2.0 mcp
```

## 강의 자료

[lessons/](lessons/README.md)에 입문 순서 14종의 실습 자료와 단계별 요청문, AI와 함께 하는 분석 실습이 있습니다.

## llms.txt

AI 도구가 읽을 파일 목록입니다. 저장소의 [llms.txt](llms.txt)와 사이트의 https://foodie-repository.github.io/vibecoding-echarts/llms.txt는 같은 파일입니다.

## 폴더 구성

| 경로 | 내용 |
|---|---|
| skills/vibecoding-echarts/ | AI 코딩 도구용 스킬 |
| plugins/vibecoding-echarts/ | Claude Code, Codex, Antigravity용 플러그인(스킬, MCP 설정) |
| .claude-plugin/, .agents/plugins/ | Claude Code와 Codex가 읽는 플러그인 목록(마켓플레이스) 파일 |
| korean/ | 한국어 기본 설정 파일 echarts-ko.js와 사용법 |
| lessons/ | 강의 자료 |
| index/example-index.json | 예제 331개 색인 |
| maps/ | 한국 시도 지도 두 시점과 이용 조건 |
| llms.txt | AI 도구용 파일 목록 |
| docs/ | 사이트 파일(GitHub Pages가 배포하는 폴더) |

## 수정 제안과 문의

사이트의 설명, 요청문, 예제 정보에서 틀린 곳을 찾으면 [이슈](https://github.com/foodie-repository/vibecoding-echarts/issues)로 알려 주세요. 사이트의 화면마다 아래쪽에 있는 ‘이 페이지 수정 제안’ 링크를 누르면 그 화면의 주소가 채워진 이슈 작성 화면이 열립니다. 이슈를 쓰려면 GitHub 로그인이 필요하고, 쓴 이슈는 누구나 볼 수 있으니 개인정보와 내 자료의 값은 적지 마세요.

사용법 질문, 만든 차트 소개, 예제 설명 요청은 [Discussions](https://github.com/foodie-repository/vibecoding-echarts/discussions)에 올려 주세요.

이 저장소에는 사이트 소스가 없고 배포한 결과만 있습니다. 그래서 끌어오기 요청(pull request)은 받지 않습니다. 고칠 내용을 이슈로 제안해 주시면 개발 저장소에서 반영해 다시 배포합니다.

## 라이선스

| 대상 | 라이선스 |
|---|---|
| korean/, skills/vibecoding-echarts/assets/echarts-ko.js, 자체 예제 코드 | MIT ([LICENSE](LICENSE)) |
| 설명, 요청문, 스킬의 설명 문장, 강의 자료, 예제 색인의 한국어 설명 | CC BY-NC 4.0과 추가 허락 ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)) |
| docs/의 사이트 파일 | 라이선스 없음, 모든 권리 보유 ([NOTICE.md](NOTICE.md)) |
| ECharts 공식 예제의 코드, 이름, 미리보기 그림 | Apache-2.0 ([docs/licenses/echarts-examples-LICENSE.txt](docs/licenses/echarts-examples-LICENSE.txt), [docs/licenses/echarts-previews-NOTICE.txt](docs/licenses/echarts-previews-NOTICE.txt)) |
| 한국 시도 지도 경계 | SGIS 공공누리 제1유형, admdongkor 가공물 CC BY 4.0 ([maps/LICENSE-DATA.txt](maps/LICENSE-DATA.txt)) |
| 공공데이터 | 자료마다 적은 출처와 이용 조건 ([NOTICE.md](NOTICE.md)) |

요청문과 스킬로 자기 자료의 차트를 만드는 일은 업무와 영리 목적을 포함해 허용합니다. 콘텐츠를 영리 목적으로 다시 배포하거나 판매하는 일은 허용하지 않습니다.
