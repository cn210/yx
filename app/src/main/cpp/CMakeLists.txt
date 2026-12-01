cmake_minimum_required(VERSION 3.22.1)
project(outpost_native)

add_library(outpost_native SHARED native_engine.cpp)
target_compile_options(outpost_native PRIVATE -O2 -Wall -Wextra)
target_link_libraries(outpost_native EGL GLESv3 android log)
