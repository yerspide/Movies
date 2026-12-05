import { config } from 'dotenv'
import { FILE_PATH } from './constants/supabase.js'
import { execSync } from 'node:child_process'

config()

const projectId = process.env.SUPABASE_PROJECT_ID

if (!projectId) {
  throw new Error('SUPABASE_PROJECT_ID переменная не существует')
}

const cmd =
  `dotenv -e .env -- sh -c 'npx supabase gen types typescript --project-id ${projectId} --schema public > ${FILE_PATH}'`

execSync(cmd, { stdio: 'inherit' })
