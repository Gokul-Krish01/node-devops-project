
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "unix:///var/run/docker.sock"
}

resource "docker_image" "node_api" {
  name = "node-api:v1"

  build {
    context    = "../"
    dockerfile = "../Dockerfile"
  }
}

resource "docker_container" "node_api" {
  name  = "node-api-container"
  image = docker_image.node_api.image_id

  ports {
    internal = 3000
    external = 3000
  }

  restart = "unless-stopped"
}

