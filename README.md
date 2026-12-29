# 달빛 마법사 · Moon Light Magician

[웹에서 바로 플레이](https://moon-light-magician.github.io/)

공식 사이트는 moon-light-magician/moon-light-magician.github.io 저장소의 main 브랜치에서 배포합니다. [기존 주소](https://strbr-princess.github.io/MoonWatcher/)는 이 저장소의 gh-pages 브랜치에서 유지합니다. 두 주소의 저장 기록은 서로 분리됩니다. 업데이트 후 배포가 끝나면 같은 주소에서 새로고침하세요. 진행도는 기기와 브라우저 프로필별로 저장되며 기존 파일이나 로컬 서버에서 플레이한 기록은 자동으로 이전되지 않습니다.

30분 생존을 목표로 하는 마법사 액션 로그라이크입니다. 별도 빌드 없이 outputs/MoonLightMagician.html을 Chrome으로 열면 됩니다. 이 파일이 게임 소스 전체입니다. outputs/MoonLightMagician-Recipes.html은 공식 합성 공략이므로 스포일러에 주의하세요.

## 다른 PC에서 이어서 개발하기

처음에는 GitHub 계정으로 인증하고 아래 명령으로 복제하세요.

```sh
git clone https://github.com/strbr-princess/MoonWatcher.git
cd MoonWatcher
```

Codex에서 MoonWatcher 폴더를 여세요. 이미 복제한 PC에서는 작업 전 git pull --ff-only 로 최신 상태를 받고, PC를 옮기기 전에 아래와 같이 변경 사항을 검토하고 올리세요.

```sh
git status
git add outputs/MoonLightMagician.html outputs/MoonLightMagician-Recipes.html README.md smoke.cjs
git diff --cached --stat
git commit -m "변경 사항 요약"
git push --atomic origin HEAD:main HEAD:gh-pages
```

브라우저의 진행도와 골드는 localStorage에 저장되며 Git으로 이동하지 않습니다. Codex 대화도 저장소와 별개입니다.

## 개발 메모

- WASD 또는 방향키로 이동합니다. F는 배속, P 또는 Esc는 일시정지, M은 효과음입니다.
- 전공 스킬만 1레벨로 시작합니다. 학파 스킬은 7레벨, 패시브는 4레벨까지 성장합니다. 30·60·100레벨에 합성 기회를 얻으며 합성 시 보조 학파는 소모됩니다.
- 공식 합성을 수정할 때 본편 recipes와 별도 도감을 함께 갱신하세요. 기존 저장 데이터와 호환되도록 학파와 유물 번호를 유지하세요.
- 최근 변경에는 정지·이동 유물 4종, 학파별 타격음, 화룡의 군세 나선탄, 성운의 눈 운석 강화, 지역별 몬스터와 함정, 상인 일괄 구매, 결과표가 포함됩니다.
- 15분과 27분에 상인이 등장합니다. 20분에는 수축하는 자기장 안에서 감시자를 쓰러뜨리고 30분에는 지역 보스와 싸웁니다.

## 검증

Node.js와 Chrome이 있는 환경에서 저장소 루트에서 실행하세요.

```sh
npm install --no-save --no-package-lock playwright@1.62.1
node smoke.cjs
```

임시 브라우저에서 유물, 상인, 결과표, 공식 합성 피해, 중간보스 보상, 4지역 보스 탄막을 확인합니다. 종료 코드 0이면 통과입니다. 전체 30분 난이도와 음량은 직접 플레이하며 확인해야 합니다.
