pipeline {
    agent { label 'linux' }

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '20'))
        skipDefaultCheckout(false)
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['payer-integration', 'normal-cases', 'all'],
            description: 'Select the Playwright suite to execute.'
        )
    }

    environment {
        CI = 'true'
        HEADLESS = 'true'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh '''
                    set -eu
                    echo "Node: $(node --version)"
                    echo "npm: $(npm --version)"
                    node -e "if (Number(process.versions.node.split('.')[0]) < 20) { console.error('Node.js 20 or newer is required'); process.exit(1); }"
                '''
            }
        }

        stage('Install dependencies') {
            steps {
                sh '''
                    set -eu
                    npm ci
                    npx playwright install chromium
                '''
            }
        }

        stage('TypeScript validation') {
            steps {
                sh 'npm run typecheck'
            }
        }

        stage('Run Playwright') {
            steps {
                withCredentials([
                    string(credentialsId: 'dedalus-hp-app-token', variable: 'HP_APP_TOKEN'),
                    string(credentialsId: 'dedalus-api-authorization', variable: 'API_AUTHORIZATION'),
                    string(credentialsId: 'dedalus-cmo-password', variable: 'CMO_PASSWORD'),
                    string(credentialsId: 'dedalus-al-arab-doctor-password', variable: 'AL_ARAB_DOCTOR_PASSWORD')
                ]) {
                    script {
                        if (params.TEST_SUITE == 'payer-integration') {
                            sh 'npm run test:suite:payer'
                        } else if (params.TEST_SUITE == 'normal-cases') {
                            sh 'npm run test:suite:normal'
                        } else {
                            int normalStatus = sh(
                                script: 'npm run test:suite:normal',
                                returnStatus: true
                            )
                            int payerStatus = sh(
                                script: 'npm run test:suite:payer',
                                returnStatus: true
                            )
                            if (normalStatus != 0 || payerStatus != 0) {
                                error("Playwright suites failed. normal-cases=${normalStatus}, payer-integration=${payerStatus}")
                            }
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'allure-results/**,allure-report/**,playwright-report/**,test-results/**',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }
    }
}
