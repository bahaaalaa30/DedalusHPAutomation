pipeline {
    // Run on the built-in/local Windows agent (or any available agent).
    agent any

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
        stage('Checkout and tool versions') {
            steps {
                checkout scm
                bat '''
                    @echo off
                    node --version
                    npm --version
                    node -e "if (Number(process.versions.node.split('.')[0]) < 20) { console.error('Node.js 20 or newer is required'); process.exit(1); }"
                '''
            }
        }

        stage('Install dependencies and Chromium') {
            steps {
                bat '''
                    @echo off
                    call npm ci
                    if errorlevel 1 exit /b %ERRORLEVEL%
                    call npx playwright install chromium
                    if errorlevel 1 exit /b %ERRORLEVEL%
                '''
            }
        }

        stage('TypeScript validation') {
            steps {
                bat 'call npm run typecheck'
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
                            bat 'call npm run test:suite:payer'
                        } else if (params.TEST_SUITE == 'normal-cases') {
                            bat 'call npm run test:suite:normal'
                        } else {
                            int normalStatus = bat(
                                script: 'call npm run test:suite:normal',
                                returnStatus: true
                            )
                            int payerStatus = bat(
                                script: 'call npm run test:suite:payer',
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
