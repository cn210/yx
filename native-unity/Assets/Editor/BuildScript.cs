using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;

/// <summary>
/// 代码生成场景 + 命令行打包。这是 Unity 路线能"agent 全自动"的关键：
/// 场景不靠人在编辑器里拖，由本脚本确定性生成；CI 里 -executeMethod 调用。
/// 纵切片场景：地面/围墙(带厚度实体)/平台(0.22m 验台阶)/灯光/玩家/敌人靶。
/// 正式阶段再把 public/assets 的 GLB 按同一套生成逻辑导入替换。
/// </summary>
public static class BuildScript
{
    [MenuItem("Outpost/Generate Pilot Scene")]
    public static void GenerateScene()
    {
        var scene = EditorSceneManager.NewScene(NewSceneSetup.EmptyScene, NewSceneMode.Single);
        // 光照：方向光 + 阴影（等价原 HDRI 太阳参数的纵切片近似，正式阶段换 HDRI Skybox)
        var sun = new GameObject("Sun").AddComponent<Light>();
        sun.type = LightType.Directional; sun.intensity = 3f;
        sun.color = new Color(1f, 0.81f, 0.62f); sun.shadows = LightShadows.Soft;
        sun.transform.rotation = Quaternion.Euler(9f, -24f, 0f);
        RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Skybox;

        Mat("Ground", new Color(0.16f, 0.17f, 0.18f));
        Box("Ground", new Vector3(0, -0.25f, 0), new Vector3(44, 0.5f, 42), "Ground");
        // 围墙：实体 Box，有真实厚度（不是贴图面片）
        Box("WallN", new Vector3(0, 1.8f, -21), new Vector3(44, 3.6f, 0.5f), "Wall");
        Box("WallS", new Vector3(0, 1.8f, 18), new Vector3(44, 3.6f, 0.5f), "Wall");
        Box("WallW", new Vector3(-22, 1.8f, 0), new Vector3(0.5f, 3.6f, 42), "Wall");
        Box("WallE", new Vector3(22, 1.8f, 0), new Vector3(0.5f, 3.6f, 42), "Wall");
        // 中央平台 0.22m：验证 stepOffset 自动踏步
        Box("Pad", new Vector3(0, 0.11f, -5), new Vector3(16, 0.22f, 16), "Ground");

        // 玩家
        var player = new GameObject("Player");
        player.transform.position = new Vector3(0, 1.1f, 16);
        var cc = player.AddComponent<CharacterController>();
        cc.height = 1.8f; cc.radius = 0.36f;
        var holder = new GameObject("CameraHolder"); holder.transform.SetParent(player.transform);
        holder.transform.localPosition = new Vector3(0, 0.72f, 0);
        var cam = holder.AddComponent<Camera>(); cam.fieldOfView = 74f;
        holder.AddComponent<AudioListener>();
        var pc = player.AddComponent<PlayerController>(); pc.cameraHolder = holder.transform;
        // 武器（纵切片占位挂点；正式阶段换 AR_4.glb 并把 muzzle 对到枪管前端）
        var weapon = new GameObject("Weapon"); weapon.transform.SetParent(holder.transform);
        weapon.transform.localPosition = new Vector3(0.4f, -0.22f, 0.46f);
        var muzzle = new GameObject("Muzzle"); muzzle.transform.SetParent(weapon.transform);
        muzzle.transform.localPosition = new Vector3(0, 0.04f, 0.66f);
        var wh = player.AddComponent<WeaponHitscan>(); wh.cam = cam; wh.muzzle = muzzle.transform;

        EditorSceneManager.SaveScene(scene, "Assets/Scenes/Pilot.unity");
        EditorBuildSettings.scenes = new[] { new EditorBuildSettingsScene("Assets/Scenes/Pilot.unity", true) };
        Debug.Log("[Outpost] Pilot scene generated");
    }

    static Material _wallMat;
    static void Mat(string name, Color c) { }
    static void Box(string name, Vector3 pos, Vector3 size, string matName)
    {
        var go = GameObject.CreatePrimitive(PrimitiveType.Cube);
        go.name = name; go.transform.position = pos; go.transform.localScale = size;
        go.isStatic = true;
    }

    public static void BuildAndroid()
    {
        GenerateScene();
        PlayerSettings.applicationIdentifier = "com.cn210.outpost07";
        PlayerSettings.SetScriptingBackend(BuildTargetGroup.Android, ScriptingImplementation.IL2CPP);
        PlayerSettings.Android.minSdkVersion = AndroidSdkVersions.AndroidApiLevel26;
        PlayerSettings.defaultInterfaceOrientation = UIOrientation.LandscapeLeft;
        PlayerSettings.allowedAutorotateToLandscapeLeft = true;
        PlayerSettings.allowedAutorotateToLandscapeRight = true;
        PlayerSettings.allowedAutorotateToPortrait = false;
        PlayerSettings.allowedAutorotateToPortraitUpsideDown = false;
        var opts = new BuildPlayerOptions
        {
            scenes = new[] { "Assets/Scenes/Pilot.unity" },
            locationPathName = "build/android/Outpost07-pilot.apk",
            target = BuildTarget.Android,
            options = BuildOptions.None,
        };
        var report = BuildPipeline.BuildPlayer(opts);
        Debug.Log($"[Outpost] Build result: {report.summary.result} size={report.summary.totalSize}");
        if (report.summary.result != UnityEditor.Build.Reporting.BuildResult.Succeeded)
            EditorApplication.Exit(1);
    }
}
