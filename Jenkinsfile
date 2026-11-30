pipeline {
  agent any
  options { timestamps() }
  stages {
    stage('Java') { steps { dir('backend') { sh 'mvn -B verify' } } post { always { junit 'backend/**/target/surefire-reports/*.xml' } } }
    stage('Angular') { steps { dir('frontend') { sh 'npm ci && npm run lint && npm test -- --watch=false && npm run build' } } }
    stage('Python') { steps { dir('ml-service') { sh 'pip install -r requirements-dev.txt && pytest --junitxml=pytest-report.xml' } } post { always { junit 'ml-service/pytest-report.xml' } } }
    stage('Images') {
      steps {
        sh 'docker build -f backend/gateway/Dockerfile -t flowcast/gateway:$GIT_COMMIT backend'
        sh 'docker build -f backend/business-service/Dockerfile -t flowcast/business-service:$GIT_COMMIT backend'
        sh 'docker build -t flowcast/web:$GIT_COMMIT frontend'
        sh 'docker build -t flowcast/ml-service:$GIT_COMMIT ml-service'
      }
    }
  }
}
