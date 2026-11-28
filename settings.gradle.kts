pluginManagement {
  repositories {
    gradlePluginPortal()
    google()
    mavenCentral()
  }
}

dependencyResolutionManagement {
  repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
  repositories {
    // Code on the Go 会把离线 maven 镜像挂在 google()/mavenCentral() 之前，
    // 本工程零第三方依赖，所以这里保留标准仓库即可（万一将来加库也能解析）
    google()
    mavenCentral()
  }
}

rootProject.name = "OUTPOST 07"

include(":app")