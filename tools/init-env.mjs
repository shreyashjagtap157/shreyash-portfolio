import { copyFileSync, existsSync } from 'node:fs'

// Create the local secret file from the committed template. Never overwrite an
// existing .env — it may contain the owner's real credentials.
if (existsSync('.env')) {
  console.log('.env already exists; leaving it unchanged.')
} else {
  copyFileSync('.env.example', '.env')
  console.log('Created .env from .env.example. Add your secret values, then run npm run dev.')
}
