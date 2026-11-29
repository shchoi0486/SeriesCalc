# SeriesCalc Redis 자격 증명 노출 대응

`debug_redis.js`에 Upstash Redis REST URL과 토큰이 평문으로 포함되어 있었으므로, 파일 삭제만으로는 충분하지 않습니다. 이 문서는 이번 변경과 함께 수행해야 하는 운영 대응 체크리스트입니다.

## 즉시 조치

1. Upstash 콘솔에서 노출된 토큰을 **폐기(revoke)** 하고 새 REST 토큰을 발급합니다. 기존 토큰이 유효한 동안에는 Redis 데이터가 노출된 것으로 간주합니다.
2. Redis에 민감한 데이터가 있었다면 접근 로그와 키 목록을 검토하고, 필요한 경우 영향을 받은 키를 삭제·재생성합니다.
3. 새 자격 증명은 Cloudflare 배포 환경의 비공개 Secret으로만 등록합니다. 브라우저 번들에 포함되는 `NEXT_PUBLIC_*` 이름을 사용하지 않습니다.
4. GitHub 저장소의 Secret과 로컬 `.env*` 파일에 남은 기존 토큰을 모두 교체합니다.

## 코드 변경

- 추적 중이던 `debug_redis.js`를 삭제했습니다.
- `next.config.js`의 Redis `env` 주입을 제거했습니다. 해당 설정은 서버 번들뿐 아니라 클라이언트 코드로 전달될 수 있으므로 비밀값에 사용하면 안 됩니다.
- GitHub Actions 배포 workflow에서 기존 `NEXT_PUBLIC_UPSTASH_*` 환경변수 전달을 제거했습니다.

## Git 히스토리 정리

삭제 커밋은 현재 파일을 제거할 뿐 과거 커밋의 토큰을 없애지 않습니다. 새 토큰을 폐기한 뒤 저장소에 이미 푸시된 모든 커밋에서 `debug_redis.js`를 제거하고 강제 푸시해야 합니다. 이 작업은 협업자의 clone을 깨뜨릴 수 있으므로 별도 공지 후 실행합니다.

예시(백업 후 실행):

```bash
git clone --mirror git@github.com:shchoi0486/SeriesCalc.git SeriesCalc.git
cd SeriesCalc.git
git filter-repo --path debug_redis.js --invert-paths
git push --force --mirror origin
```

히스토리 정리 후에도 토큰 폐기·재발급은 반드시 별도로 완료해야 합니다.
