#include "unit_core.h"
#include <godot_cpp/core/class_db.hpp>
#include <godot_cpp/variant/utility_functions.hpp>
#include <unordered_map>
#include <vector>
#include <algorithm>
#include <cmath>

using namespace godot;

void UnitCore::_bind_methods() {
    ClassDB::bind_method(D_METHOD("compute_formation", "count", "columns", "spacing"), &UnitCore::compute_formation);
    ClassDB::bind_method(D_METHOD("step_positions", "positions", "targets", "speeds", "radii", "delta", "min_dist"), &UnitCore::step_positions);
    ClassDB::bind_method(D_METHOD("count_near", "positions", "factions", "center", "radius", "faction"), &UnitCore::count_near);
}

PackedVector3Array UnitCore::compute_formation(int count, int columns, double spacing) const {
    PackedVector3Array out;
    if (count <= 0) return out;
    if (columns < 1) columns = 1;
    out.resize(count);
    for (int i = 0; i < count; i++) {
        int col = i % columns;
        int row = i / columns;
        double x = (col - (columns - 1) * 0.5) * spacing;
        double z = -row * spacing; // ranks extend backward (-Z local)
        out[i] = Vector3(x, 0, z);
    }
    return out;
}

static inline int64_t cell_key(int cx, int cz) {
    return (static_cast<int64_t>(cx) << 32) ^ (static_cast<uint32_t>(cz));
}

PackedVector3Array UnitCore::step_positions(const PackedVector3Array &positions,
                                            const PackedVector3Array &targets,
                                            const PackedFloat32Array &speeds,
                                            const PackedFloat32Array &radii,
                                            double delta, double min_dist) const {
    const int n = positions.size();
    PackedVector3Array out = positions;
    if (n == 0 || targets.size() != n) return out;
    // Spatial hash for coarse separation (neighbour lookup only, no physics).
    const double cell = min_dist > 0.01 ? min_dist : 1.0;
    std::unordered_map<int64_t, std::vector<int>> grid;
    grid.reserve(n * 2);
    for (int i = 0; i < n; i++) {
        int cx = static_cast<int>(std::floor(positions[i].x / cell));
        int cz = static_cast<int>(std::floor(positions[i].z / cell));
        grid[cell_key(cx, cz)].push_back(i);
    }
    for (int i = 0; i < n; i++) {
        Vector3 p = positions[i];
        Vector3 t = targets[i];
        double speed = (i < speeds.size()) ? speeds[i] : 3.0;
        Vector3 to = t - p; to.y = 0;
        double dist = to.length();
        Vector3 move(0, 0, 0);
        if (dist > 0.05 && delta > 0) {
            double step = std::min(dist, speed * delta);
            move = to / dist * step;
        }
        // Separation push from hash neighbours.
        Vector3 push(0, 0, 0);
        double ri = (i < radii.size()) ? radii[i] : 0.45;
        int cx = static_cast<int>(std::floor(p.x / cell));
        int cz = static_cast<int>(std::floor(p.z / cell));
        for (int gx = cx - 1; gx <= cx + 1; gx++) {
            for (int gz = cz - 1; gz <= cz + 1; gz++) {
                auto it = grid.find(cell_key(gx, gz));
                if (it == grid.end()) continue;
                for (int j : it->second) {
                    if (j == i) continue;
                    Vector3 d = p - positions[j]; d.y = 0;
                    double dd = d.length();
                    double want = ri + ((j < radii.size()) ? radii[j] : 0.45);
                    if (dd > 0.0001 && dd < want) push += d / dd * (want - dd) * 0.5;
                }
            }
        }
        Vector3 np = p + move + push;
        np.y = t.y; // terrain height owned by GDScript target
        out[i] = np;
    }
    return out;
}

int UnitCore::count_near(const PackedVector3Array &positions, const PackedInt32Array &factions,
                         Vector3 center, double radius, int faction) const {
    int c = 0;
    double r2 = radius * radius;
    int n = std::min((int)positions.size(), (int)factions.size());
    for (int i = 0; i < n; i++) {
        if (factions[i] != faction) continue;
        Vector3 d = positions[i] - center; d.y = 0;
        if (d.length_squared() <= r2) c++;
    }
    return c;
}
