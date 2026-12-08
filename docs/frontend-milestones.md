# Frontend 마일스톤: 사용자 커스터마이징 렌더링 엔진

위에서부터 순서대로 진행한다. M1~M5는 backend 없이 `mock/` 데이터로 만든다.

## M1. 데이터 모양 정하기

- [ ] `types/preset.ts`: `Preset`, `Theme`, `Slot`, 위젯 항목
- [ ] `types/message.ts`: 메시지와 `Block` (지문, 대사, 이미지)
- [ ] `mock/preset.json`: 색 3개와 게이지 1개
- [ ] `mock/session.json`: 대화 몇 개와 `{ "affection": 42 }`

완료 기준: 샘플 JSON이 타입에 맞고 `npm run build`가 통과한다.

## M2. 테마 적용

- [ ] `theme` 값을 CSS 변수로 넣기
- [ ] `ChatOutput`, `ChatInput`의 고정 색을 CSS 변수로 바꾸기

완료 기준: JSON의 색만 바꾸면 화면 분위기가 바뀐다.

## M3. 위젯

- [ ] 위젯 등록소 (`type` → 컴포넌트)
- [ ] 게이지, 텍스트 위젯
- [ ] `messageFooter` 자리에 순서대로 그리기

완료 기준: JSON에서 순서를 바꾸면 화면 순서가 바뀐다. 모르는 `type`이나 없는 변수는 조용히 건너뛴다.

## M4. 스토리 화면

- [ ] `layouts/story`: `Block[]`을 본문 형태로 그리기
- [ ] 일러스트, 흐린 지문, 화자 이름 + 대사
- [ ] 모바일 우선, PC는 가운데 한 열

완료 기준: 360px 폭과 PC 폭에서 넘침이 없다. 긴 이름과 긴 변수 값도 확인한다.

## M5. 화면 방식 전환

- [ ] `layouts/messenger`
- [ ] 프리셋의 `layout` 값으로 화면 고르기 (if/switch 대신 등록소)

완료 기준: 같은 대화 데이터가 두 화면에서 빠짐없이 보인다.

## M6. 파서와 스트리밍

- [ ] AI 응답 텍스트 → `Block[]`
- [ ] 가짜 스트리밍으로 조각 단위 렌더링
- [ ] 테스트 도구 추가 (Vitest 등, 현재 없음)

완료 기준: 한 글자씩 넣어도 한 번에 넣은 것과 결과가 같다.

시작 전에 정할 것: AI 응답 형식. ai-server의 프롬프트와 맞아야 한다.

## M7. backend 연동

- [ ] WebSocket `chat.send` / `chat.chunk` / `chat.done` / `chat.cancel` / `chat.error`
- [ ] 프리셋과 변수 값 받아 오기
- [ ] 받은 프리셋 검증, 실패하면 대체 프리셋 사용

시작 전에 정할 것: 프리셋과 변수를 주고받는 API (`architecture.md` 갱신).

## 이후

- 비주얼 노벨 화면
- 커스터마이징 편집기 (위젯 끌어 놓기, 색 선택)
- 작가용 변수 입력 폼
- 프리셋 마켓

## 범위 밖

변수 검증, 변화량 제한, 조건 계산은 frontend에서 하지 않는다. frontend는 받은 값을 그리기만 한다.
