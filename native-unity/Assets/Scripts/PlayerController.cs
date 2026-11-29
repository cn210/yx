using UnityEngine;

/// <summary>
/// 第一人称玩家（纵切片）：CharacterController 移动 + 触屏/键鼠双输入接口。
/// 数值沿用 Web 原型 Config：walk 4.6 / sprint 7.4 / jump 5.2 / stepHeight 0.42。
/// 台阶问题在 Unity 是 CharacterController.stepOffset 一行原生解决。
/// </summary>
[RequireComponent(typeof(CharacterController))]
public class PlayerController : MonoBehaviour
{
    public float walkSpeed = 4.6f;
    public float sprintSpeed = 7.4f;
    public float jumpVelocity = 5.2f;
    public float gravity = -19.6f;
    public float stepHeight = 0.42f;
    public Transform cameraHolder;
    public Vector2 moveInput;   // 由 TouchControls/键盘写入
    public Vector2 lookDelta;
    public bool sprinting;
    private CharacterController _cc;
    private float _vy, _pitch;

    void Awake()
    {
        _cc = GetComponent<CharacterController>();
        _cc.stepOffset = stepHeight;   // 矮台阶自动踏步（原生）
        _cc.skinWidth = 0.04f;
    }

    public void QueueJump() { if (_cc.isGrounded) _vy = jumpVelocity; }

    void Update()
    {
        _pitch = Mathf.Clamp(_pitch - lookDelta.y, -80f, 80f);
        transform.Rotate(0f, lookDelta.x, 0f);
        if (cameraHolder) cameraHolder.localRotation = Quaternion.Euler(_pitch, 0f, 0f);
        lookDelta = Vector2.zero;

        var speed = sprinting ? sprintSpeed : walkSpeed;
        var dir = (transform.right * moveInput.x + transform.forward * moveInput.y) * speed;
        if (_cc.isGrounded && _vy < 0f) _vy = -1.5f;
        _vy += gravity * Time.deltaTime;
        dir.y = _vy;
        _cc.Move(dir * Time.deltaTime);
    }
}
