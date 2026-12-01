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
    // 注意：包名不能沿用 AndroidIDE 模板的 com.example.myapplication ——
    // 那是所有从模板新建的工程的默认值，手机上只要装过一个同包名、不同签名的
    // App，安装就会在最后一刻失败（INSTALL_FAILED_UPDATE_INCOMPATIBLE /
    // INSTALL_FAILED_ALREADY_EXISTS）。这里用本工程独占的包名。
    namespace = "com.cn210.outpost07"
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
        applicationId = "com.cn210.outpost07"
        // WebGL2 需要较新的 WebView 内核；Android 8.0 (API 26) 起系统 WebView 稳定支持 WebGL2
        minSdk = 26
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"

        // 不写 vectorDrawables { useSupportLibrary = ... }：minSdk 26 已原生支持
        // VectorDrawable，默认就走 framework 实现，不需要 support 兼容层
    }

    // G0：AAPT 默认 ignoreAssetsPattern 含 ".*"，会把 Godot 项目的 .godot/ 目录整个过滤掉
    // （引擎报 Cannot open res://.godot/exported/.../*.scn）。Godot 官方模板同款解法：去掉 .* 项。
    aaptOptions {
        ignoreAssetsPattern = "!.svn:!.git:!CVS:!thumbs.db:!picasa.ini:!*~"
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // 原生 C++ 引擎（N1a）：执行环境在应用进程内（NDK + EGL/OpenGL ES），不走 WebView 显示
    ndkVersion = "27.2.12479018"
    externalNativeBuild {
        cmake {
            path = file("src/main/cpp/CMakeLists.txt")
            version = "3.22.1"
        }
    }
    defaultConfig {
        // 注意：不要在这里加 ndk.abiFilters —— 与上面的 splits.abi 冲突会配置期报错。
        // 原生库的架构由 splits（arm64-v8a 真机 + x86_64 模拟器）决定，CMake 每个 split 各编一份。
        externalNativeBuild {
            cmake {
                arguments += listOf("-DANDROID_STL=c++_shared")
            }
        }
    }

    // G1a 分包（用户拍板：不管老机型）：只出 arm64-v8a（真机分发，单包 <100MB 可直链下载）
    // 与 x86_64（CI 模拟器验证）。不再打 294MB 的四架构全量包。
    splits {
        abi {
            isEnable = true
            reset()
            include("arm64-v8a", "x86_64")
            isUniversalApk = false
        }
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
    // G0 探针（第三路径：网页为主体、Godot AAR 做设备性能探测——本阶段仅验证共存+通信）：
    // 官方 Godot Android 库。注意 Godot 4.3 没有"项目导出 AAR"功能（见 godot PR #123574），
    // 嵌入走官方库 + 探针项目 .pck 数据包（CI 在打包时注入 app assets，无 pck 时宿主自动跳过）。
    implementation("org.godotengine:godot:4.3.0.stable")
    implementation("androidx.fragment:fragment:1.7.1")
}
