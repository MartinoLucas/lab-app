pipeline {
  agent any
  environment {
    IMAGE = "registry.fusiondevs.com.ar/lab-app"
    GITOPS = "github.com/MartinoLucas/lab-gitops.git"
  }
  stages {
    stage('Build') {
      steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER app/' }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId:'registry-fusion',
            usernameVariable:'U', passwordVariable:'P')]) {
          sh 'echo $P | docker login registry.fusiondevs.com.ar -u $U --password-stdin'
          sh 'docker push $IMAGE:$BUILD_NUMBER'
        }
      }
    }
    stage('Update GitOps') {
      steps {
        withCredentials([string(credentialsId:'github-pat', variable:'PAT')]) {
          sh '''
            rm -rf gitops && git clone https://$PAT@$GITOPS gitops
            cd gitops
            sed -i "s|image:.*lab-app:.*|image: $IMAGE:$BUILD_NUMBER|" app/deployment.yaml
            git config user.email "ci@lab"; git config user.name "jenkins"
            git commit -am "deploy build $BUILD_NUMBER" && git push
          '''
        }
      }
    }
  }
  post { 
	success { 
		echo "OK build $BUILD_NUMBER" 
	} 
	failure { 
		echo "falló" 
	} 
  }
}
