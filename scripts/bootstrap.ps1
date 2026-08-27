# Bootstrap script for Sky Young Holidays Monorepo

Write-Host "Initializing apps/web..."
npx create-next-app@latest apps/web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes

Write-Host "Initializing apps/admin..."
npx create-next-app@latest apps/admin --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes

Write-Host "Initializing apps/agent..."
npx create-next-app@latest apps/agent --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes

Write-Host "Initializing apps/api..."
npx @nestjs/cli new apps/api --package-manager npm --strict --skip-git --skip-install

Write-Host "Done bootstrapping apps."
