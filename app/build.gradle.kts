import java.io.FileInputStream
import java.util.Properties

plugins {
    // 版本在根 build.gradle.kts 的 plugins 块里统一声明（apply false），这里不再重复写
    id("com.android.application")
}

// ---------------------------------------------------------------------------
// 发布签名：读取仓库根目录的 release.properties + release.keystore
// （两者由模板提供，已入库；缺失或字段不全时自动退回未签名的 release）
// ---------------------------------------------------------------------------
val keystorePropsFile = rootProject.file("release.properties")
val keystoreProps = Properties()
val hasValidSigningProps: Boolean = keystorePropsFile.exists().also { exists ->
    if (exists) {
        FileInputStream(keystorePropsFile).use { keystoreProps.load(it) }
    }
}.let {
    listOf("storeFile", "storePassword", "keyAlias", "keyPassword")
        .all { key -> keystoreProps[key] != null }
}

android {
    namespace = "com.example.myapplication"
    compileSdk = 36

    lint {
        checkReleaseBuilds = false
    }

    signingConfigs {
        if (hasValidSigningProps) {
            create("release") {
                storeFile = rootProject.file(keystoreProps["storeFile"] as String)
                storePassword = keystoreProps["storePassword"] as String
                keyAlias = keystoreProps["keyAlias"] as String
                keyPassword = keystoreProps["keyPassword"] as String
            }
        }
    }

    defaultConfig {
        applicationId = "com.example.myapplication"
        // WebGL2 需要较新的 WebView 内核；Android 8.0 (API 26) 起系统 WebView 稳定支持 WebGL2
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"

        // 不写 vectorDrawables { useSupportLibrary = ... }：minSdk 26 已原生支持
        // VectorDrawable，默认就走 framework 实现，不需要 support 兼容层
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    buildTypes {
        release {
            if (hasValidSigningProps) {
                signingConfig = signingConfigs.getByName("release")
            }
            // WebView 宿主没有需要混淆的 Java 逻辑，关闭 R8 以缩短手机上的编译时间
            isMinifyEnabled = false
        }
    }

    // -----------------------------------------------------------------------
    // 注意：这里**刻意不开启** viewBinding / dataBinding，也**不使用 AppCompat**。
    // 本工程只有一个 Activity + 一个在代码里 new 出来的 WebView，用不到这些特性；
    // 开启 viewBinding 会让 AGP 注册 dataBindingMergeDependencyArtifacts* 任务，
    // 而该任务要解析 android 库的 artifactType=android-databinding 变体 ——
    // 在 Code on the Go 的离线 maven 缓存里，appcompat 拉来的
    // drawerlayout / customview 等老 AAR 经常缺失，构建会直接失败。
    // 详见 docs/ANDROID.md「为什么不用 AppCompat / viewBinding」。
    // -----------------------------------------------------------------------
    buildFeatures {
        viewBinding = false
    }

    packaging {
        resources {
            resources.excludes.add("/META-INF/{AL2.0,LGPL2.1}")
        }
    }
}

tasks.withType<JavaCompile> {
    options.compilerArgs.add("-Xlint:deprecation")
}

// ---------------------------------------------------------------------------
// 零第三方依赖（纯 Android framework API）。
// 好处：Code on the Go 首次同步不需要下载任何 androidx AAR，构建不会因为
//       "Could not find drawerlayout-1.0.0.jar" 之类的问题中断；
//       APK 体积也更小。宿主界面完全由 MainActivity 代码构建。
// ---------------------------------------------------------------------------
dependencies {
}
