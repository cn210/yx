class_name SoundBank
extends Node

## 程序化音效：正弦包络采样生成 AudioStreamWAV（零音频文件）。
## 射击/命中/死亡/号令四种短音，播放器池轮换，节流防爆音。

var _players: Array[AudioStreamPlayer] = []
var _idx := 0
var _streams := {}

func _ready() -> void:
	for i in 8:
		var p := AudioStreamPlayer.new()
		p.bus = "Master"
		add_child(p)
		_players.append(p)
	_streams["shoot"] = _tone(880.0, 0.07, 0.25)
	_streams["hit"] = _tone(220.0, 0.09, 0.3)
	_streams["die"] = _tone(110.0, 0.22, 0.35)
	_streams["order"] = _tone(1320.0, 0.06, 0.22)
	_streams["horn"] = _tone(196.0, 0.4, 0.3)

func _tone(freq: float, dur: float, vol: float) -> AudioStreamWAV:
	var rate := 22050
	var frames := int(rate * dur)
	var data := PackedByteArray()
	data.resize(frames)
	for i in frames:
		var t := float(i) / rate
		var env := exp(-t * 22.0)
		var v := sin(TAU * freq * t) * env * vol
		data[i] = int(clampf(v * 0.5 + 0.5, 0.0, 1.0) * 255.0)
	var w := AudioStreamWAV.new()
	w.format = AudioStreamWAV.FORMAT_8_BITS
	w.mix_rate = rate
	w.data = data
	return w

var _last_play := {}

func play(kind: String, vol_db: float = -12.0) -> void:
	if not _streams.has(kind):
		return
	var now := Time.get_ticks_msec()
	if int(_last_play.get(kind, -1000)) > now - 60: # 同类音效 60ms 节流防爆音
		return
	_last_play[kind] = now
	var p := _players[_idx]
	_idx = (_idx + 1) % _players.size()
	p.stream = _streams[kind]
	p.volume_db = vol_db
	p.play()
