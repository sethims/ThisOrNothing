pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: 'github-token',
                    url: 'https://github.com/sethims/ThisOrNothing.git'
            }
        }


        stage('Test') {
            steps {
                echo 'Repo cloned successfully!'
            }
        }
    }
}
