# 달빛 마법사 · Moon Light Magician

[웹에서 바로 플레이](https://moon-light-magician.github.io/)

공식 사이트는 moon-light-magician/moon-light-magician.github.io 저장소의 main 브랜치에서 배포합니다. [기존 주소](https://strbr-princess.github.io/MoonWatcher/)는 이 저장소의 gh-pages 브랜치에서 유지합니다. 두 주소의 저장 기록은 서로 분리됩니다. 업데이트 후 배포가 끝나면 같은 주소에서 새로고침하세요. 진행도는 기기와 브라우저 프로필별로 저장되며 기존 파일이나 로컬 서버에서 플레이한 기록은 자동으로 이전되지 않습니다.

첫 지역 15분, 이후 지역 30분 생존 후 보스를 처치하는 마법사 액션 로그라이크입니다. 별도 빌드 없이 outputs/MoonLightMagician.html을 Chrome으로 열면 됩니다. 이 파일이 게임 소스 전체입니다. outputs/MoonLightMagician-Recipes.html은 공식 합성 공략이므로 스포일러에 주의하세요.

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

- WASD 또는 방향키로 이동합니다. F는 배속 변경(1 → 1.5 → 3 → 6 → 10배), P 또는 Esc는 일시정지, M은 효과음입니다.
- 마법, 진화, 합성, 아티팩트 등 전투 보상을 선택하면 게임 시간 기준 1.5초 동안 무적입니다. 자동 선택도 동일하게 적용됩니다.
- 투사체와 유성우는 발사할 때, 즉발기는 시전할 때, 지속기와 지진은 본 효과가 끝날 때부터 쿨타임을 계산합니다. 추가 발동과 잔류 효과는 쿨타임을 늦추지 않습니다.
- 완료한 지역에서 자동 모드를 체크하면 10배속으로 시작하며 전투 중에도 배속을 변경할 수 있습니다. 요정, 상인, 상자, 바닥 보상을 추적합니다. 방향 입력이 있으면 직접 이동합니다. 레벨업과 진화, 유물과 상자는 첫 번째 보상을 고릅니다. 상인은 왼쪽부터 살 수 있는 아이템을 모두 구매합니다. 합성은 직접 선택합니다.
- 새 학파가 해금되면 자동 모드에서도 전투가 멈춥니다. 알림은 배속과 무관하게 3초 후 닫히며 확인 버튼으로 바로 닫을 수 있습니다.
- 전공 스킬만 1레벨로 시작합니다. 학파 스킬과 패시브는 모두 7레벨까지 성장합니다. 패시브 7레벨의 누적 보너스는 이전 4레벨의 120%입니다. 30·60·100레벨에 합성 기회를 얻으며 합성 시 보조 학파는 소모됩니다.
- 공식 합성을 수정할 때 본편 recipes와 별도 도감을 함께 갱신하세요. 기존 저장 데이터와 호환되도록 학파와 유물 번호를 유지하세요.
- 최근 변경에는 정지·이동 유물 4종, 학파별 타격음, 화룡의 군세 나선탄, 성운의 눈 운석 강화, 지역별 몬스터와 함정, 상인 일괄 구매, 결과표가 포함됩니다.
- 빨간 추격자와 정예는 2등급 보석 3~4개를 떨어뜨립니다. 상자 확률은 일반 정예 12%, 추격자와 웨이브 정예 5%이며 황금 열쇠로 두 배가 됩니다.
- 첫 지역은 15분에 상인과 보스가 등장합니다. 이후 지역은 15분과 27분에 상인이 등장합니다. 20분에는 수축하는 자기장 안에서 감시자를 쓰러뜨리고 30분에는 지역 보스와 싸웁니다.

## 검증

Node.js와 Chrome이 있는 환경에서 저장소 루트에서 실행하세요.

```sh
npm install --no-save --no-package-lock playwright@1.62.1
node smoke.cjs
```

임시 브라우저에서 유물, 상인, 결과표, 공식 합성 피해, 중간보스 보상, 4지역 보스 탄막을 확인합니다. 종료 코드 0이면 통과입니다. 전체 30분 난이도와 음량은 직접 플레이하며 확인해야 합니다.

## 수동 클라우드 저장

Cloudflare Workers에서 이 저장소 루트의 wrangler.jsonc로 배포하고 게임의 CLOUD_API에 발급된 HTTPS 원본 주소를 끝 슬래시 없이 넣습니다. 비어 있으면 전송을 비활성화합니다. 두 게임 사이트는 같은 서버를 사용합니다. 이름은 영문 3자와 숫자 3자이며 대소문자를 구분합니다. 이름을 아는 누구나 조회할 수 있으므로 프리셋에 개인정보를 넣지 마세요. 진행 중인 전투는 포함하지 않습니다.

개발용 Worker를 wrangler dev --local로 실행한 뒤 node cloud/test.cjs로 두 브라우저 간 복원을 검사합니다.
