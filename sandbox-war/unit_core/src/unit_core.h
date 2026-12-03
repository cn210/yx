#pragma once
#include <godot_cpp/classes/ref_counted.hpp>
#include <godot_cpp/variant/vector3.hpp>
#include <godot_cpp/variant/packed_vector3_array.hpp>
#include <godot_cpp/variant/packed_float32_array.hpp>
#include <godot_cpp/variant/packed_int32_array.hpp>

namespace godot {

// UnitCore: bulk math for large unit counts (positions, formation, coarse separation).
// All gameplay logic stays in GDScript; this class only does O(n) / hash-grid math.
class UnitCore : public RefCounted {
    GDCLASS(UnitCore, RefCounted)
protected:
    static void _bind_methods();
public:
    // Formation offsets (local XZ) for `count` units in rows facing +Z.
    PackedVector3Array compute_formation(int count, int columns, double spacing) const;
    // Move positions toward targets; coarse separation via spatial hash (cell = min_dist).
    // heights are NOT sampled here (GDScript owns terrain); y is copied from targets.
    PackedVector3Array step_positions(const PackedVector3Array &positions,
                                      const PackedVector3Array &targets,
                                      const PackedFloat32Array &speeds,
                                      const PackedFloat32Array &radii,
                                      double delta, double min_dist) const;
    // Count units of `faction` within radius of center (factions: 0/1 in PackedInt32Array).
    int count_near(const PackedVector3Array &positions, const PackedInt32Array &factions,
                   Vector3 center, double radius, int faction) const;
};

} // namespace godot
