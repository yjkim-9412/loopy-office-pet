// Makes the GitHub Release (vX.Y.Z) for a new version from the installers CI just built.
// CI runs it once every build on a push to main has passed: node scripts/release.cjs <artifacts folder>.
// It does nothing when package.json's version is already released or isn't newer than the latest release,
// so merges that don't bump the version ship nothing. Installed apps read the latest release's latest.yml
// (app/update.cjs); gh uploads every file before it publishes the release, so they never see a half-made one.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { newer, latestVersion } = require('../app/update.cjs');

const NOTES = `## 루피와 하치와레 중 함께 일할 캐릭터를 고르세요

처음 실행할 때 말풍선에서 캐릭터를 고를 수 있어요. 기존에 루피를 쓰셨다면 **업무 수첩 → 나만의 루피 → 캐릭터 선택 → 하치와레 → 하치와레로 결정!**을 누르세요.

- 하치와레의 동작 38종과 세 가지 말투를 만나 보세요.
- 캐릭터를 바꾸면 펫과 분신, 수첩 그림과 대사가 함께 바뀌어요.
- 다시 실행해도 선택한 캐릭터가 나타나요. 기존 할 일, 루틴, 근무 일정은 유지돼요.

## 설치와 업데이트

설치형 Windows 앱은 0.2.1부터 새 버전을 자동으로 받아요. 처음 설치하거나 포터블 또는 Mac을 쓰신다면 아래 파일 중 하나를 받으세요.

- Windows 설치용은 **LoopyOffice-Setup-…-x64.exe**
- Windows 포터블은 **LoopyOffice-Portable-…-x64.exe**
- Mac Apple Silicon은 **…-mac-arm64.dmg**
- Mac Intel은 **…-mac-x64.dmg**

[설치 안내](https://github.com/yjkim-9412/loopy-office-pet/blob/main/docs/INSTALL.md)에서 설치와 업데이트 방법을 확인하세요. 배포용 개발자 서명과 Apple 공증이 없어 처음 실행할 때 보안 안내가 나타날 수 있어요.

비상업용 팬 제작물입니다. 루피와 잔망루피에 관한 권리는 아이코닉스 등 각 권리자에게, 치이카와와 하치와레에 관한 권리는 나가노 등 각 권리자에게 있습니다. 이 앱은 각 권리자와 관계가 없습니다.`;

// every file a release carries, named by package.json's artifactName patterns; latest.yml is what installed apps read
function releaseFiles(version, build = require('../package.json').build) {
  const name = (pattern, arch, ext) => pattern.replace('${version}', version).replace('${arch}', arch).replace('${ext}', ext);
  const setup = name(build.nsis.artifactName, 'x64', 'exe');
  return [setup, setup + '.blockmap', 'latest.yml', name(build.portable.artifactName, 'x64', 'exe'),
    name(build.mac.artifactName, 'arm64', 'dmg'), name(build.mac.artifactName, 'x64', 'dmg')];
}
// name -> path for every file under dir (downloaded artifacts keep their release/ folder)
function findFiles(dir, found = new Map()) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) findFiles(full, found);
    else found.set(entry.name, full);
  }
  return found;
}

function main(dir) {
  const version = require('../package.json').version;
  const tag = 'v' + version;
  const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const tagOf = (...args) => { try { return gh('release', 'view', ...args, '--json', 'tagName', '--jq', '.tagName'); } catch { return null; } };
  if (tagOf(tag)) return console.log(`${tag} is already released. Bump package.json's version to release.`);
  const latest = tagOf();
  if (latest && !newer(version, latest)) return console.log(`${version} is not newer than ${latest}: nothing released.`);

  const files = findFiles(dir), names = releaseFiles(version);
  const missing = names.filter(name => !files.has(name));
  if (missing.length) throw Error(`missing from the builds: ${missing.join(', ')}`);
  const yml = latestVersion(fs.readFileSync(files.get('latest.yml'), 'utf8'));
  if (yml !== version) throw Error(`latest.yml says ${yml} but package.json says ${version}`);
  gh('release', 'create', tag, ...names.map(name => files.get(name)),
    '--title', `Loopy Office ${version}`, '--notes', NOTES, '--target', process.env.GITHUB_SHA ?? 'main');
  console.log(`Released ${tag}${latest ? ` after ${latest}` : ''}.`);
}

if (require.main === module) main(process.argv[2] ?? 'dist');
module.exports = { releaseFiles, findFiles };
