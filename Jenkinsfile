pipeline {
  agent any

  stages {
    stage('Validate') {
      steps {
        powershell 'node --version'
        powershell 'npm run lint'
        powershell 'npm test'
      }
    }
  }
}
