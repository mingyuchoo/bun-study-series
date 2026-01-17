# Claude Haiku Chat App

Claude 3.5 Haiku 모델을 사용하는 간단한 채팅 애플리케이션입니다.

## 특징

- Claude 3.5 Haiku 모델 사용 (빠르고 효율적인 AI 모델)
- 스트리밍 응답 지원 (실시간으로 응답 표시)
- 대화 히스토리 유지 (컨텍스트를 기억하는 멀티턴 대화)
- 한국어 지원
- Bun 런타임으로 빠른 실행

## 요구사항

- [Bun](https://bun.sh/) 런타임
- Anthropic API 키

## 설치

1. 의존성 설치:
```bash
bun install
```

2. 환경 변수 설정:
```bash
cp .env.example .env
```

3. `.env` 파일을 열어 실제 API 키를 입력:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

## 실행

```bash
bun start
```

또는:

```bash
bun run index.ts
```

## 사용된 모델

**Claude 3.5 Haiku** (`claude-3-5-haiku-20241022`)
- Anthropic의 가장 빠르고 비용 효율적인 모델
- 빠른 응답 시간
- 적은 토큰 비용
- 일상적인 대화와 간단한 작업에 최적화

## 프로젝트 구조

```
claude-chat-app/
├── index.ts          # 메인 채팅 애플리케이션
├── package.json      # 프로젝트 의존성
├── tsconfig.json     # TypeScript 설정
├── .env.example      # 환경 변수 예제
└── README.md         # 프로젝트 문서
```

## API 키 얻기

1. [Anthropic Console](https://console.anthropic.com/)에 접속
2. 계정 생성 또는 로그인
3. API Keys 섹션에서 새 API 키 생성
4. 생성된 키를 `.env` 파일에 추가

## 라이선스

MIT
