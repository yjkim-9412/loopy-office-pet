# 하치와레 레퍼런스 수집 결과

확인일: 2026-12-11. **공식 원본 이미지 16개 다운로드 및 육안 검수 완료**. 웹에서 받은 파일을 변형하지 않고 보관했다.

## 바로 보기

- [이미지와 용도를 함께 보는 로컬 갤러리](../../../incoming/hachiware/references/index.html)
- [그림별 상세 가이드](../../../incoming/hachiware/references/README.md)
- [원본 16개 + 갤러리 + 출처 묶음 ZIP](../../../incoming/hachiware/hachiware-reference-pack.zip)
- [출처·이미지 URL·해상도·SHA-256·검수 기록](reference-manifest.json)

`incoming/`은 gitignore 대상이다. 이 작업 공간에는 실제 원본이 있지만 저장소를 새로 clone한다고 자동 복원되지는 않는다. 문서와 `reference-manifest.json`은 저장소에 추가할 수 있고, 원본은 ZIP으로 별도 보관하거나 기록된 URL에서 다시 수집한다. 앱 `assets/`에는 원본을 넣지 않았다.

## 공식 사이트 접속 확인

| 사이트 | 결과 | 확인 내용 |
|---|---|---|
| https://www.anime-chiikawa.jp/ | HTTP 200 | `chara.html`, `css/style.css`, `js/main.js`, `json/episodeHistories.json`에서 실제 이미지 경로 확인 |
| https://chiikawa-info.jp/ | HTTP 403 | 허용 목록 적용 후에도 접속 실패 |
| https://www.chiikawa-info.jp/ | HTTP 403, 본문 `error code: 1010` | 애니메이션 사이트가 실제로 연결하는 www 주소도 실패. 정확한 서버 측 원인은 단정하지 않음 |

클라우드 상태의 허용 목록은 적용(`enforced`)됐으며 애니메이션 사이트 다운로드가 성공했다. 따라서 이전의 환경 미연결/미허용 상태와 현재 정보 사이트 403을 구분한다. 추가 네트워크 설정 변경 없이 접근 가능한 공식 사이트로 필요한 자료 수집을 진행했다.

공식 사이트 HTML에 원작자 ナガノ 및 제작진이 명시돼 있고, 배포된 JavaScript의 사이트 푸터에서 **©ナガノ/ちいかわ製作委員会** 표기를 확인했다. 다운로드 가능 여부와 재사용 허락은 별개이며, 공식 자료의 외부 재배포 권한은 확인되지 않았다.

## 확보한 원본

| 파일 | 크기 | 참고 대상 | 출처 페이지 |
|---|---|---|
| [characters--img_charapage.png](../../../incoming/hachiware/references/characters--img_charapage.png) | 3766×463 | 기준 정면 전신 | [공식 페이지](https://www.anime-chiikawa.jp/chara.html) |
| [img_chara_02.png](../../../incoming/hachiware/references/img_chara_02.png) | 247×366 | 정면 전신과 이름 | [공식 페이지](https://www.anime-chiikawa.jp/) |
| [loading--hachiware.png](../../../incoming/hachiware/references/loading--hachiware.png) | 174×193 | 단독 정면 | [공식 페이지](https://www.anime-chiikawa.jp/) |
| [bg_top_hachiware_01.png](../../../incoming/hachiware/references/bg_top_hachiware_01.png) | 245×258 | 빼꼼·기울인 몸 | [공식 페이지](https://www.anime-chiikawa.jp/) |
| [bg_top_hachiware_02.png](../../../incoming/hachiware/references/bg_top_hachiware_02.png) | 456×269 | 눈 뜸·눈 감은 미소 2프레임 | [공식 페이지](https://www.anime-chiikawa.jp/) |
| [bg_foot_hachi.png](../../../incoming/hachiware/references/bg_foot_hachi.png) | 634×345 | 차에 탄 손인사 2프레임 | [공식 페이지](https://www.anime-chiikawa.jp/) |
| [episodes--005.jpg](../../../incoming/hachiware/references/episodes--005.jpg) | 600×338 | 약한 사선 얼굴·수줍은 볼 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--006.jpg](../../../incoming/hachiware/references/episodes--006.jpg) | 600×338 | 누워서 크게 웃기 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--011.jpg](../../../incoming/hachiware/references/episodes--011.jpg) | 600×338 | 앉아 노래하는 표정 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--017.jpg](../../../incoming/hachiware/references/episodes--017.jpg) | 600×338 | 긴장·힘주는 전신 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--024.jpg](../../../incoming/hachiware/references/episodes--024.jpg) | 600×338 | 이불 속 차분한 표정 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--033.jpg](../../../incoming/hachiware/references/episodes--033.jpg) | 600×338 | 몸을 기울여 친구 끌어올리기 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--044.jpg](../../../incoming/hachiware/references/episodes--044.jpg) | 600×338 | 뒤에서 본 체조 자세 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--008.jpg](../../../incoming/hachiware/references/episodes--008.jpg) | 600×338 | 음료 마시는 장면 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--026.jpg](../../../incoming/hachiware/references/episodes--026.jpg) | 600×338 | 긴장한 얼굴 클로즈업 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |
| [episodes--040.jpg](../../../incoming/hachiware/references/episodes--040.jpg) | 600×338 | 눈 감고 편안한 표정 | [공식 페이지](https://www.anime-chiikawa.jp/episode.html) |

모든 실제 이미지 URL과 SHA-256은 `reference-manifest.json`에 있다. 032화 이미지는 열어 보니 치이카와만 등장하므로 유효 자료 16개와 ZIP에서 제외했다.

## 레퍼런스 요구사항별 충족 상태

| ID | 요구 | 확보 자료 | 상태/한계 |
|---|---|---|
| R01 | 정면 전신 | 캐릭터 atlas, 단독 로딩 그림, 이름 포함 그림 | 확보. atlas는 왼쪽 두 번째 하치와레만 참고 |
| R02 | 사선·측면 | 005화 얼굴, 033화 사선 전신 | 사선 확보. 정확한 90도 측면 설정화는 미확보 |
| R03 | 후면 | 044화 왼쪽 하치와레의 뒷모습 | 장면 후면 확보. 조명 없는 정밀 후면 설정화·후면 정확한 색상표는 미확보 |
| R04 | 표정 | 눈 뜸/감은 미소 시트, 006·017·026·040화 | 웃음·긴장·편안한 눈 감음 확보. 명확한 울음·졸음 연속표는 없음 |
| R05 | 포즈 | 빼꼼, 누움, 앉아 기타, 음료, 팔 뻗기, 후면 체조 | 확보. 새 업무용 소품은 별도로 디자인 |
| R06 | 2D 미술 방향 | 공식 2D 그림 + 수정한 2D 마스터 | 사용자가 2D를 지정하여 3D 재질 자료는 필요하지 않음 |

이 컬렉션으로 정면 기반 마스터와 기본 표정 제작을 시작할 수 있다. 정확한 측후면 형태가 중요한 모션은 새 마스터의 회전도를 먼저 검토한다. 현재 자료를 “모든 방향 공식 설정화 완비”라고 표현하지 않는다.

## 이미지 생성에 우선 사용할 조합

1. 기본형: `characters--img_charapage.png`의 하치와레 + `loading--hachiware.png`.
2. 미소·꼬리: `bg_top_hachiware_02.png`.
3. 눕거나 앉은 비율: `episodes--006.jpg`, `episodes--011.jpg`.
4. 사선·후면: `episodes--033.jpg`, `episodes--044.jpg` (장면 색조와 원근을 기본 비율로 고정하지 않음).
5. 표정 보조: `episodes--026.jpg`, `episodes--040.jpg`. 040화의 휘어진 귀, 026화의 과장된 입은 평상시 기본형으로 채택하지 않는다.

캐릭터 atlas의 하치와레 영역은 공식 CSS 기준 x=343, y=0, width=335, height=374다. 로컬 갤러리는 CSS로 해당 영역만 표시하며 원본 파일을 편집하지 않는다. 다른 캐릭터가 함께 있는 장면에서는 하치와레를 정확히 지정한다.

## 로컬 제작 템플릿

[`../reference/frame-template-4x2.png`](../reference/frame-template-4x2.png)는 512×512 8칸, 2048×1024 템플릿으로 재사용한다. 머리 폭/높이 가이드는 루피용이므로 새 하치와레 마스터 치수와 혼동하지 않는다. 기존 루피 이미지는 새로운 캐릭터 외형 기준에 섞지 않는다.

원본은 참고 관찰용이다. 공식 그림·에피소드 썸네일을 앱 그림으로 그대로 사용하거나 트레이싱하지 않고 새 팬아트를 제작한다. 원본의 문자·배경·표기를 제거하지 않았다.

## 생성에 반영한 사용자 피드백

모든 생성 요청에 실제 이미지 파일을 첨부했다. 야근 `overtime`의 최종 수정은 `episodes--026.jpg`의 긴장한 얼굴 클로즈업을 직접 첨부해 표정을 바꿨다. 졸린 표정 레퍼런스는 최종 야근 표정 기준으로 사용하지 않는다. 상세 생성 기록은 `incoming/hachiware/generation-record.json`에 있다.
