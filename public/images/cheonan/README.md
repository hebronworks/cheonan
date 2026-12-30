# 천안 페이지 이미지 폴더

원본 이미지를 이 폴더에 넣고 content/cheonan.ts 의 해당 항목 src 를 바꾼다.
권장 파일 이름 (역할별):

| 파일 | 쓰이는 곳 | 연결 위치 |
|---|---|---|
| logo.svg 또는 logo.png | 01 상단 바 로고 | content/cheonan.ts → header.logo |
| hero-park-sangwoo-office.png ✅ | 02 첫 화면 대표 사진 (원본 864×1413) | content/attorneys.ts → parkSangwoo.hero.photo |
| attorney-park-sangwoo.png ✅ | 06 박상우 프로필 (원본 800×1120, 배경 투명) | content/attorneys.ts → parkSangwoo.portrait |
| attorney-park-seungsoo.png ✅ | 06 박승수 프로필 (원본 799×1198, 배경 투명) | content/attorneys.ts → parkSeungsoo.portrait |
| hero-park-sangwoo-studio.webp ✅ | 스타일 2~5 첫 화면·박상우 소개 (운영자 제공 7_1) | content/attorneys.ts → parkSangwoo.hero.bannerPhoto |
| profile-park-seungsoo-studio.webp ✅ | 스타일 2~5 박승수 소개 (운영자 제공 6_1) | content/attorneys.ts → parkSeungsoo.photo |
| hero-park-sangwoo-window.webp ✅ | 첫 화면 사진 비교 2번 (운영자 제공, 머리 위 하늘·창틀만 위로 늘림) | content/attorneys.ts → parkSangwoo.hero.photoOptions |
| hero-park-sangwoo-desk.webp ✅ | 첫 화면 사진 비교 3번 (운영자 제공, 좌우만 자름) | content/attorneys.ts → parkSangwoo.hero.photoOptions |
| thumb-hero-*.webp | 사진 비교 버튼의 작은 사진 | content/cheonan.ts → photoSwitch |
| case-001.jpg … | 05 사례 카드 | content/cheonan.ts → caseResults.cases |

이용 권한이 확인된 원본만 사용한다. Framer 내부 자산 주소는 쓰지 않는다.

✅ = 운영자 제공 원본 (2026-12-14). 파일 내용은 받은 그대로이며 이름만 역할별로 바꿨다.
