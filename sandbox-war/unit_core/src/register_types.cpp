#include "register_types.h"
#include "unit_core.h"
#include <godot_cpp/core/class_db.hpp>
#include <gdextension_interface.h>

using namespace godot;

void register_unit_core_types(ModuleInitializationLevel p_level) {
    if (p_level != MODULE_INITIALIZATION_LEVEL_SCENE) return;
    ClassDB::register_class<UnitCore>();
}
void unregister_unit_core_types(ModuleInitializationLevel) {}

extern "C" {
GDExtensionBool GDE_EXPORT unit_core_library_init(GDExtensionInterfaceGetProcAddress p_get_proc_address,
                                                  GDExtensionClassLibraryPtr p_library,
                                                  GDExtensionInitialization *r_initialization) {
    godot::GDExtensionBinding::InitObject init_obj(p_get_proc_address, p_library, r_initialization);
    init_obj.register_initializer(register_unit_core_types);
    init_obj.register_terminator(unregister_unit_core_types);
    init_obj.set_minimum_library_initialization_level(MODULE_INITIALIZATION_LEVEL_SCENE);
    return init_obj.init();
}
}
