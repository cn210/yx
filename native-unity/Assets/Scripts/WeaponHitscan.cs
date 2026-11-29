using UnityEngine;

/// <summary>Hitscan 射击（纵切片）：从相机中心发射，弹药/换弹状态机数值沿用 Web 原型。
/// 曳光从枪口模型挂点出发——原生场景层级里枪口就是真枪口，不存在 Web 版的双场景坐标转换问题。</summary>
public class WeaponHitscan : MonoBehaviour
{
    public Camera cam;
    public Transform muzzle;
    public LineRenderer tracerPrefab;
    public int magSize = 30, damage = 26;
    public float fireInterval = 0.098f, reloadTime = 1.65f, range = 120f;
    [HideInInspector] public int ammo, reserve = 120;
    private float _cool, _reload;

    void Awake() { ammo = magSize; }
    void Update()
    {
        _cool -= Time.deltaTime;
        if (_reload > 0f) { _reload -= Time.deltaTime; if (_reload <= 0f) ReloadDone(); }
    }
    public bool Reloading => _reload > 0f;
    public void StartReload()
    {
        if (Reloading || ammo >= magSize || reserve <= 0) return;
        _reload = reloadTime; // 换弹动画在纵切片用武器位姿曲线实现（见 BuildScript 挂的 Animator 后续阶段）
    }
    void ReloadDone()
    {
        int take = Mathf.Min(magSize - ammo, reserve);
        ammo += take; reserve -= take;
    }
    public void TryFire()
    {
        if (Reloading || _cool > 0f) return;
        if (ammo <= 0) { StartReload(); return; }
        ammo--; _cool = fireInterval;
        var ray = new Ray(cam.transform.position, cam.transform.forward);
        // 只打敌人层(8)与场景层(0/9)，天然不打自己（原 Web 版的射线误伤问题在这里是层配置）
        if (Physics.Raycast(ray, out var hit, range, (1 << 0) | (1 << 8) | (1 << 9)))
        {
            var dmg = hit.collider.GetComponentInParent<IDamageable>();
            dmg?.TakeDamage(damage, hit.point, ray.direction, hit.collider.CompareTag("Head"));
            if (tracerPrefab && muzzle)
            {
                var t = Instantiate(tracerPrefab);
                t.SetPosition(0, muzzle.position); t.SetPosition(1, hit.point);
                Destroy(t.gameObject, 0.055f);
            }
        }
    }
}
public interface IDamageable { void TakeDamage(int dmg, Vector3 point, Vector3 dir, bool head); }
