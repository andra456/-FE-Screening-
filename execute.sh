#!/bin/bash

BASE="frontend-assignment"

FILES=(
  "$BASE/lerna.json"
  "$BASE/package.json"
  "$BASE/README.md"
  "$BASE/jest.config.js"

  "$BASE/packages/web/package.json"
  "$BASE/packages/web/next.config.mjs"
  "$BASE/packages/web/tsconfig.json"
  "$BASE/packages/web/jest.setup.ts"
  "$BASE/packages/web/public/favicon.ico"

  "$BASE/packages/web/src/app/layout.tsx"
  "$BASE/packages/web/src/app/page.tsx"
  "$BASE/packages/web/src/app/globals.css"

  "$BASE/packages/web/src/app/api/departments/route.ts"
  "$BASE/packages/web/src/app/api/locations/route.ts"
  "$BASE/packages/web/src/app/api/employees/route.ts"

  "$BASE/packages/web/src/app/wizard/page.tsx"
  "$BASE/packages/web/src/app/wizard/components/Step1BasicInfo.tsx"
  "$BASE/packages/web/src/app/wizard/components/Step2Details.tsx"
  "$BASE/packages/web/src/app/wizard/components/FileUpload.tsx"

  "$BASE/packages/web/src/app/employees/page.tsx"

  "$BASE/packages/web/src/components/UI/Autocomplete.tsx"

  "$BASE/packages/web/src/stores/formStore.ts"

  "$BASE/packages/web/src/hooks/useAutoSave.ts"

  "$BASE/packages/web/src/utils/helpers.ts"

  "$BASE/packages/web/src/tests/autocomplete.test.tsx"
  "$BASE/packages/web/src/tests/submitFlow.test.tsx"

  "$BASE/packages/api-step1/package.json"
  "$BASE/packages/api-step1/db-step1.json"
  "$BASE/packages/api-step1/routes.json"

  "$BASE/packages/api-step2/package.json"
  "$BASE/packages/api-step2/db-step2.json"
  "$BASE/packages/api-step2/routes.json"

  "$BASE/packages/shared/package.json"
  "$BASE/packages/shared/tsconfig.build.json"
  "$BASE/packages/shared/src/index.ts"
  "$BASE/packages/shared/src/types.ts"
  "$BASE/packages/shared/src/utils.ts"
)

echo " Generating monorepo structure..."

for FILE in "${FILES[@]}"; do
  DIR=$(dirname "$FILE")
  mkdir -p "$DIR"

  if [ ! -f "$FILE" ]; then
    touch "$FILE"
    echo "📄 Created: $FILE"
  else
    echo "⚠️  Skipped (exists): $FILE"
  fi
done

echo " Done!"
