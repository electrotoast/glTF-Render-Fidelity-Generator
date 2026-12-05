# Native 3ds Max viewport comparison

The three images show Babylon.js, 3ds Max Nitrous and 3ds Max Arnold Accelerated Viewport, respectively. The contact sheet was resized for review. Measurements use the full 1536 × 1536 WebPs. Each Max WebP decodes to the same RGBA pixels as its original capture.

![Damaged Helmet in Babylon.js, Nitrous and Arnold Accelerated Viewport](Helmet-comparison.jpg)

[Measured differences](comparison.json) use the original Babylon WebPs from revision 21b24a1. Silhouette overlap uses alpha ≥ 128. Mean absolute 8-bit RGB difference uses the fully opaque Babylon interior after erosion with a 5 × 5 minimum filter.

Damaged Helmet glTF rebuild © 2018 ctxwing, CC BY 4.0. Original model © 2016 theblueturtle_, CC BY-NC 4.0. The images are renders of the credited asset. [Credits and licenses](https://github.com/KhronosGroup/glTF-Sample-Assets/blob/e124e8d8d7330a5372bc2b4d00d39a4a9d7997ea/Models/DamagedHelmet/README.md#legal).
