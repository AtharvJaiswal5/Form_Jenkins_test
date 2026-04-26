# Student Form Jenkins Demo

A small static student registration form with built-in Node tests and a Jenkins pipeline.

## Run locally

```powershell
node --version
npm test
```

Open `src/index.html` in a browser to view the form.

## Jenkins

The included `Jenkinsfile` runs:

1. `node --version`
2. `npm run lint`
3. `npm test`
