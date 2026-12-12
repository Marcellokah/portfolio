#!/bin/sh
set -e
npm run check
npm test
npm run build
npm run gate:confidential
npx playwright test
