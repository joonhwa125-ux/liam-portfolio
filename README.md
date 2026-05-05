# 리암 (Liam) — Portfolio

미니멀 모노크롬 톤의 개발자 도구 포트폴리오. Next.js 15 · React 19 · Tailwind CSS v4 · TypeScript.

## 로컬 실행

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인.

## 콘텐츠 수정

- 사이트 메타: `data/site.ts` (이름, 타이틀, 소셜 링크)
- 프로젝트: `data/projects.ts` (배열에 항목 추가/수정)
- About 스택: `components/About.tsx` 의 `skills` 배열
- 메인 카피: `components/Hero.tsx`, `components/About.tsx`

## 접근성

- 시맨틱 랜드마크: `header / main / section[aria-labelledby] / footer`
- 본문 건너뛰기 링크 (포커스 시 노출)
- `:focus-visible` 2px 아웃라인 + offset
- `prefers-reduced-motion` 모션 축소
- `prefers-color-scheme` 자동 다크/라이트
- 텍스트/배경 명도대비 WCAG AA 충족 색 토큰
- 모든 인터랙티브 요소 키보드 도달 가능
- 외부 링크에 "(새 창에서 열림)" sr-only 안내

## 배포

GitHub에 푸시 후 Vercel이 자동 빌드합니다.

```bash
git push origin main
```

또는 Vercel CLI:

```bash
npx vercel --prod
```
