# MCP 도구 vibecoding-echarts

바이브코딩 ECharts 플러그인을 설치했거나 MCP 서버 `vibecoding-echarts mcp`를 등록했으면 AI 도구의 도구 목록에 아래 네 도구가 보인다. 도구 이름 앞에 서버나 플러그인 이름이 붙어 보일 수 있다. inspect_data와 suggest_chart는 [cli.md](cli.md)의 명령과 같은 규칙으로 자료를 점검하고, 같은 파일과 같은 처리 선택이면 명령의 JSON 결과와 같은 결과를 낸다. 자료는 이 컴퓨터에서만 읽고, 파일을 만들거나 고치지 않는다. SKILL.md의 ‘자료 점검’ 흐름과 예제를 찾는 단계에서 도구를 부를 때 이 파일을 쓴다.

## 도구

| 도구 | 하는 일 | 같은 명령 |
|---|---|---|
| `inspect_data` | 열 종류, 확인할 항목과 추천 처리, 고른 처리로 만든 요약표 | `vibecoding-echarts inspect <파일> --json` |
| `suggest_chart` | inspect_data의 점검에 차트 추천(result.recommendations)과 복사용 요약(result.copyText)을 더한다 | `vibecoding-echarts suggest <파일> --json` |
| `search_examples` | 검색어와 조건(목적, 묶음, 단계, 핵심 차트)으로 예제를 찾아 사이트 갤러리와 같은 순서로 준다 | 없음 |
| `get_example` | 예제 하나의 데이터 모양, 준비물, 꾸미기 항목, 요청문과 그 예제가 속한 핵심 차트의 기준을 준다 | 없음 |

- 도구가 보이면 vibecoding-echarts 명령을 따로 설치하지 않아도 된다.
- file에는 절대 경로를 쓴다. 확장자가 .csv, .tsv, .txt, .xlsx인 파일만 읽는다.
- 도구를 부를 때마다 AI 도구가 사용자에게 허락을 묻거나 사용자가 정한 허용 규칙을 따른다.
- search_examples와 get_example은 사용자 자료를 읽지 않는다.

## 입력 필드와 명령 선택지

inspect_data와 suggest_chart의 입력 필드는 명령의 선택지와 하나씩 짝이 맞는다. prompt는 suggest_chart에만 있다. 명령의 --json은 도구에 없다. 도구는 언제나 JSON 결과를 낸다.

| 입력 필드 | 명령 선택지 | 뜻 |
|---|---|---|
| `file` | `<파일>` | 점검할 자료 파일의 경로입니다. 절대 경로를 쓰세요. 확장자가 .csv, .tsv, .txt, .xlsx인 파일만 읽습니다. |
| `encoding` | `--encoding` | 문자 인코딩: auto, utf-8, euc-kr. 한국어 CSV는 euc-kr인 경우가 많습니다. 기본은 auto입니다. |
| `sheet` | `--sheet` | 엑셀 파일에서 읽을 시트 이름입니다. 기본은 첫 시트입니다. |
| `headerRow` | `--header-row` | 열 이름이 있는 원본 행 번호를 문자열로 적습니다(예: "3"). 기본은 점검기가 제안한 행입니다. |
| `asOf` | `--as-of` | 기준일 YYYY-MM-DD 또는 none입니다. 기본은 오늘이고, none이면 미래 날짜를 찾지 않습니다. |
| `question` | `--question` | 질문 유형: compare, time, share, distribution, relation, flow, unknown |
| `rowMeaning` | `--row-meaning` | 한 행의 의미입니다. |
| `metric` | `--metric` | 지표: sum, count, mean, ratio, none |
| `unit` | `--unit` | 값의 단위입니다. |
| `period` | `--period` | 기간 단위: day, month, year |
| `bins` | `--bins` | 히스토그램 구간 수를 문자열로 적습니다(예: "10"). |
| `from` | `--from` | 기간 고르기의 시작일 YYYY-MM-DD입니다(포함). |
| `to` | `--to` | 기간 고르기의 끝일 YYYY-MM-DD입니다(포함). |
| `roles` | `--role` | 열 역할입니다. "역할=열" 형식의 문자열 배열이며, 열은 이름이나 #3처럼 1부터 센 위치로 적습니다. 질문 유형별 역할: compare(필수 category, value · 선택 series · metric이 ratio이면 value 대신 numerator, denominator); time(필수 date, value · 선택 series · metric이 ratio이면 value 대신 numerator, denominator); share(필수 category, value · 선택 group); distribution(필수 value · 선택 group); relation(필수 x, y · 선택 name, size); flow(필수 source, target, value). 필수 역할을 비우면 도구가 열을 제안합니다. |
| `kinds` | `--kind` | 열 종류 바꾸기입니다. "열=종류" 형식의 문자열 배열이며, 종류는 number, date, category, text, id입니다. |
| `treat` | `--treat` | 확인할 항목의 처리입니다. "코드=처리" 또는 "코드@열=처리" 형식의 문자열 배열이며, 코드와 처리는 앞 결과의 next.pending에 있습니다. |
| `applyRecommended` | `--apply-recommended` | 참이면 추천 처리를 모두 적용합니다. 사용자가 추천대로 하겠다고 답했을 때만 쓰세요. |
| `choices` | `--choices` | 처리 선택 객체입니다. 앞 결과의 choices나 next.recommendedChoices를 그대로 넘길 수 있고, 다른 입력 필드가 그 위에 덮어씁니다. |
| `prompt` | `--prompt` | 참이면 첫 선택 차트의 ‘내 데이터로 바꾸기’ 요청문을 결과의 prompt에 더합니다. |

## next.commands를 도구 인자로 바꾸기

결과의 next.commands에는 명령으로 다시 실행할 argv와 text가 들어 있다. 도구로 다시 부를 때는 다음과 같이 바꾼다.

1. argv의 두 번째 낱말이 inspect이면 inspect_data를, suggest이면 suggest_chart를 부른다.
2. argv의 세 번째 낱말은 폴더를 뺀 파일 이름이다. file에는 앞에서 쓴 절대 경로를 그대로 넣는다.
3. 나머지 선택지는 위 표에 따라 필드로 옮긴다. 여러 번 나온 --role, --kind, --treat는 나온 순서대로 roles, kinds, treat 배열에 모은다. --apply-recommended는 applyRecommended에 true로 넣고, --json은 뺀다.
4. action이 copy-coding이나 copy-chat인 명령은 부르지 않는다. 같은 글이 suggest_chart 결과의 result.copyText에 있다.

예를 들어 `vibecoding-echarts inspect sales.csv --as-of 2026-12-13 --question compare --role category=지역 --role value=매출 --apply-recommended --json`은 다음 인자가 된다.

~~~json
{"file": "/path/to/sales.csv", "asOf": "2026-12-13", "question": "compare", "roles": ["category=지역", "value=매출"], "applyRecommended": true}
~~~

앞 결과의 choices를 choices 필드에 그대로 넣고 바꿀 필드만 함께 넘겨도 된다. 함께 넘긴 필드가 choices의 같은 항목을 덮어쓴다.

## 결과 필드

inspect_data와 suggest_chart의 결과는 [cli.md](cli.md)의 JSON 결과와 같다. 상태별로 할 일은 cli.md의 ‘상태’를 따른다. 입력이 잘못됐거나 파일을 읽지 못하면 status가 error이고, error.message에 고칠 점이 있다.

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

search_examples의 결과는 total(limit을 적용하기 전의 개수), items(예제마다 id, 이름, 쓰임, 사이트 주소 url 등), hint(검색어가 자료 파일에 관한 말일 때의 데이터 점검 안내)다. hint가 있으면 inspect_data로 자료를 점검한다.

get_example의 결과는 예제의 색인 값(dataShape, requirements, customizations, sourceUrl 등), 고른 요청문(prompts, 기본은 adapt), 사이트 주소(url), 그 예제가 속한 핵심 차트의 질문과 주의할 점, 대안, 결과 확인 기준(core)이다. 원본 코드는 결과에 없으므로 sourceUrl에서 읽는다. 요청문의 [파일 이름] 같은 빈칸은 채워져 있지 않다. 사용자 자료로 채운 요청문이 필요하면 suggest_chart에 prompt를 true로 넘긴다. 그 요청문은 추천의 첫 선택 차트를 기준으로 하므로, 다른 예제를 골랐으면 get_example이 준 요청문의 빈칸을 자료에 맞게 채운다.

## 만든 기준 주석에 남기기

점검 도구를 썼으면 만든 기준 주석([build-rules.md](build-rules.md))에 다음 두 줄을 더한다. 판은 결과의 version을, 처리 선택은 결과의 choices를 그대로 적는다.

~~~text
점검 도구: vibecoding-echarts 0.2.0 MCP suggest_chart
처리 선택: {"read":{"asOf":"2026-12-13"},"question":{"type":"compare"},"roles":{"category":0,"value":1},"metric":{"name":"sum"},"treatments":[{"code":"TOTAL_ROWS","column":null,"option":"exclude","source":"recommended"}]}
~~~

다음 자료로 다시 만들 때는 처리 선택 줄의 JSON 객체를 choices 필드에 넣어 새 자료를 점검하고, 남은 항목만 묻는다. roles와 treatments의 column은 0부터 센 열 위치이므로, 먼저 새 자료의 열 이름과 순서가 이전 자료와 같은지 확인한다. 다르면 choices를 쓰지 않고 question, roles, treat로 다시 고른다.
