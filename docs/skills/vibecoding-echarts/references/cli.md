# 자료 점검 명령 vibecoding-echarts

바이브코딩 ECharts 사이트의 데이터 점검과 같은 규칙으로 CSV·TSV·엑셀(xlsx) 자료를 점검하는 명령이다. 같은 파일과 같은 처리 선택이면 사이트와 같은 요약표, 차트 추천, 복사용 요약이 나온다. 자료는 이 컴퓨터에서만 읽고, 파일을 만들거나 고치지 않는다. SKILL.md의 ‘자료 점검’ 흐름에서 명령과 결과를 읽을 때 이 파일을 쓴다. MCP 도구를 쓸 때는 [mcp.md](mcp.md)를 함께 본다.

## 설치 확인

- `vibecoding-echarts --version`이 판을 내면 설치된 것이다.
- 없으면 설치하거나 한 번 실행해도 되는지 사용자에게 묻고, 동의한 뒤에만 설치(`npm install -g vibecoding-echarts`)하거나 설치 없이 한 번 실행(`npx vibecoding-echarts@0.2.0`)한다. 이때 내려받는 것은 명령의 코드이고, 점검할 자료는 보내지 않는다. 사용자가 동의하지 않으면 자료 파일을 직접 열어 확인한다.
- Node.js 22.12 이상이 필요하다.

## 명령

- `vibecoding-echarts suggest <파일> [선택지] --json`: 열 종류, 확인할 항목, 요약표에 차트 추천과 복사용 요약을 더한 결과를 JSON 한 줄로 낸다. 스킬에서는 이 명령을 쓴다.
- `vibecoding-echarts inspect <파일> [선택지]`: suggest에서 차트 추천과 복사용 요약을 뺀 점검이다.
- `vibecoding-echarts help`: 도움말을 낸다.

## 선택지

```text
  --encoding auto|utf-8|euc-kr   문자 인코딩. 한국어 CSV는 euc-kr입니다. 기본은 auto입니다.
  --sheet 이름               엑셀 파일에서 읽을 시트. 기본은 첫 시트입니다.
  --header-row 번호          열 이름이 있는 원본 행 번호. 기본은 점검기가 제안한 행입니다.
  --as-of YYYY-MM-DD|none    기준일. 기본은 오늘이고, none이면 미래 날짜를 찾지 않습니다.
  --question 유형            compare, time, share, distribution, relation, flow, unknown
  --row-meaning 글           한 행의 의미
  --role 역할=열             열 역할. 여러 번 씁니다. 역할 이름은 아래 ‘질문 유형별 열 역할’을 보고, 열은 이름이나 #3처럼 1부터 센 위치로 적습니다.
  --kind 열=종류             열 종류를 바꿉니다: number, date, category, text, id
  --metric 지표              sum, count, mean, ratio, none
  --unit 글, --period day|month|year, --bins 숫자
  --from YYYY-MM-DD, --to YYYY-MM-DD   기간 고르기(양끝 포함)
  --treat 코드=처리, --treat 코드@열=처리   확인할 항목의 처리. 여러 번 씁니다.
  --apply-recommended        추천 처리를 모두 적용합니다(사이트의 ‘추천대로 적용’).
  --choices 파일             처리 선택을 담은 JSON 파일. 함께 준 선택지가 같은 항목을 덮어씁니다.
  --json                     AI 도구가 읽는 JSON 한 줄로 냅니다.
  --copy coding|chat         복사용 요약 글 하나만 냅니다(코딩 AI용, 채팅형 AI용).
  --prompt                   첫 선택 차트의 ‘내 데이터로 바꾸기’ 요청문을 더합니다.

질문 유형별 열 역할 (필수 역할을 비우면 CLI가 열을 제안합니다)
  compare       필수 category, value · 선택 series · --metric ratio이면 value 대신 numerator, denominator
  time          필수 date, value · 선택 series · --metric ratio이면 value 대신 numerator, denominator
  share         필수 category, value · 선택 group
  distribution  필수 value · 선택 group
  relation      필수 x, y · 선택 name, size
  flow          필수 source, target, value
```

열은 이름이나 #3처럼 1부터 센 위치로 적는다. 띄어쓰기가 있는 열 이름은 따옴표로 감싼다.

## JSON 결과의 필드

| 필드 | 뜻 |
|---|---|
| `tool` | 늘 vibecoding-echarts입니다. |
| `version` | 패키지 판입니다. |
| `command` | inspect 또는 suggest입니다. |
| `outputVersion` | JSON 결과 형식의 판입니다. 필드를 빼거나 뜻을 바꾸면 올립니다. |
| `status` | needs-question, needs-choices, blocked, ready 가운데 하나입니다. 아래 ‘상태’를 보세요. |
| `file` | 파일 이름(폴더는 빼고), 크기, 형식, 문자 인코딩, 시트, 열 이름이 있는 원본 행 번호입니다. |
| `choices` | 실제로 점검에 쓴 처리 선택입니다. 고쳐서 --choices 파일로 다시 넘길 수 있습니다. |
| `result` | 점검 결과에서 원자료 행을 뺀 것입니다. 열 정보(profiles), 발견 사항(findings), 남은 확인 항목(pending), 요약표(summary), 차트 추천(recommendations, suggest만), 복사용 요약(copyText, suggest만)이 들어 있습니다. |
| `findingTexts` | 발견 사항마다 제목, 설명, 처리별 문장, 추천 이유입니다. 사용자에게 처리를 물을 때 이 문장을 쓰세요. |
| `next` | 다음에 할 일입니다. 고를 질문 유형(questions), 남은 항목과 고를 수 있는 처리(pending), 막는 항목(blocked), 추천대로 적용한 처리 선택(recommendedChoices), 그대로 실행할 명령(commands), CLI가 채운 열 역할(suggestedRoles)이 있습니다. |
| `links` | 추천 차트의 사이트 주소(charts), 차트 고르기 표(choose), 분석·시각화 원칙(principles)입니다. |
| `prompt` | suggest --prompt일 때만 있습니다. 첫 선택 차트의 ‘내 데이터로 바꾸기’ 요청문입니다. |
| `error` | 오류가 나면 status가 error이고 code, params, message가 들어 있습니다. |

## 상태

종료 코드 0은 점검을 마쳤다는 뜻이고, 다음 행동은 status로 정한다. 종료 코드 2는 명령이나 선택지가 잘못된 것이므로 error.message를 읽고 고쳐 다시 실행한다. 종료 코드 1은 파일을 읽지 못한 것이므로 사용자에게 알린다.

### needs-question

질문 유형을 고르지 않았습니다. next.questions에서 하나를 골라 --question으로 다시 실행하세요.

사용자에게 자료로 무엇을 알고 싶은지 묻고, next.questions의 label을 고를 수 있는 질문으로 보여 준다. 고른 질문의 type을 --question으로 넘긴다. 열 역할을 알면 --role로 함께 넘긴다. CLI가 채운 역할(next.suggestedRoles)이 있으면 사용자에게 맞는지 확인한다.

### needs-choices

확인할 항목이 남았습니다. next.pending의 처리를 사용자에게 묻거나 --apply-recommended로 추천대로 적용하세요.

next.pending의 항목마다 findingTexts의 제목, 설명, 처리별 문장과 추천 이유로 묻는다. 사용자가 이미 말했거나 참조 파일이 정해 둔 처리는 묻지 않고 바로 넘긴다. 답은 `--treat 코드=처리`(열이 있는 항목은 `--treat 코드@열=처리`)로, ‘추천대로’라는 답은 --apply-recommended로 넘긴다. next.commands에 그대로 실행할 수 있는 명령이 있다.

### blocked

질문에 쓰는 열에 막는 항목이 있습니다. 원본 파일을 고치거나 다른 질문 유형과 열을 고르세요.

next.blocked의 항목을 findingTexts의 문장으로 알린다. 원본 파일은 고치지 않는다. 사용자가 파일을 고치거나 다른 질문 유형과 열을 고르면 다시 실행한다.

next.commands에 action이 reshape인 명령이 있으면, 넓은 표를 긴 표로 바꾸면 막힘이 풀릴 수 있다는 뜻이다. 사용자에게 연도나 월이 열로 펼쳐진 표를 긴 표로 바꿔 읽어도 되는지 묻고, 동의하면 그 명령을 실행한다.

### ready

요약표와 처리 전후 비교를 만들었습니다. 이때만 요약표의 숫자로 차트를 만드세요.

result.summary의 rows로 차트를 만든다. 원자료에 choices의 처리를 적용해 요약표의 합계와 건수를 대조하고, 처리 전후 비교(result.summary.comparison)를 사용자에게 짧게 알린다. 차트 종류는 result.recommendations의 first를 참고하되 [charts.md](charts.md)의 기준으로 확인한다.

시간 변화 요약표에서 기록이 하나도 없는 기간은 result.summary.missingPeriods에 들어간다. 행은 있지만 값이 모두 빈 기간은 missingPeriods에 들어가지 않고, 그 기간의 행은 validCount가 0이고 값이 null이다. 어느 쪽도 0으로 바꾸지 않는다. 기간 평균을 말할 때는 result.summary.overall의 meanOfObserved를 쓴다. 이 값은 값이 있는 기간(observedPeriods개)만으로 낸 평균이다.

status가 ready가 아니면 요약표의 숫자로 차트를 만들지 마세요. 종료 코드 0은 점검을 마쳤다는 뜻일 뿐 준비가 끝났다는 뜻이 아닙니다.

## 만든 기준 주석에 남기기

점검 명령을 썼으면 만든 기준 주석([build-rules.md](build-rules.md))에 다음 두 줄을 더한다. 처리 선택은 JSON 결과의 choices를 그대로 적는다.

~~~text
점검 명령: vibecoding-echarts 0.2.0 suggest
처리 선택: {"read":{"asOf":"2026-12-13"},"question":{"type":"compare"},"roles":{"category":0,"value":1},"metric":{"name":"sum"},"treatments":[{"code":"TOTAL_ROWS","column":null,"option":"exclude","source":"recommended"}]}
~~~

다음 자료로 다시 만들 때는 처리 선택 줄의 JSON을 파일로 저장해 `--choices 파일`로 넘기고, 새 자료에서 남은 항목만 묻는다. roles와 treatments의 column은 0부터 센 열 위치이므로, 먼저 새 자료의 열 이름과 순서가 이전 자료와 같은지 확인한다. 다르면 --choices를 쓰지 않고 --question, --role, --treat로 다시 고른다.
