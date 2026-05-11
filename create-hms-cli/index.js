#!/usr/bin/env node

const degit = require('degit')
const ora = require('ora')
const { execSync } = require('child_process')

const projectName = process.argv[2]

if (!projectName) {
  console.log('❌ Please provide a project name')
  console.log('Example: npx create-hms my-app')
  process.exit(1)
}

const repo = 'samkamo/hms-template'
const spinner = ora('Cloning HMS template...').start()

const emitter = degit(repo, {
  cache: false,
  force: true,
})

emitter.clone(projectName)
  .then(() => {
    spinner.succeed('Project cloned!')

    console.log('📥 Installing dependencies...')

    execSync(`cd ${projectName} && npm install`, {
      stdio: 'inherit'
    })

    console.log('\n🚀 Done!')
    console.log(`cd ${projectName}`)
    console.log('npm run dev')
  })
  .catch(err => {
    spinner.fail('Error cloning project')
    console.log('❌ Error:', err)
  })
