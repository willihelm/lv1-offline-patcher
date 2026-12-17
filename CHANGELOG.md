# Changelog

## [0.5.0](https://github.com/willihelm/lv1-offline-patcher/compare/v0.4.1...v0.5.0) (2026-12-17)


### Features

* allow turning off the backup before every save ([#10](https://github.com/willihelm/lv1-offline-patcher/issues/10)) ([2ec634d](https://github.com/willihelm/lv1-offline-patcher/commit/2ec634d538a4b1e0b3ed99f09a8d74b6e0117869))
* reload showfiles changed on disk automatically when there are no unsaved edits ([1bac499](https://github.com/willihelm/lv1-offline-patcher/commit/1bac4990d7e50f23916992b44d1863f9ed88036d))
* show and switch the delay compensation per plugin ([#8](https://github.com/willihelm/lv1-offline-patcher/issues/8)) ([293e77e](https://github.com/willihelm/lv1-offline-patcher/commit/293e77ee3733ce76fbf587c2817eda9660b68a46))

## [0.4.1](https://github.com/willihelm/lv1-offline-patcher/compare/v0.4.0...v0.4.1) (2026-12-11)


### Bug Fixes

* recognize DSPRO StageGrid 1000/4000 and their preamps ([#5](https://github.com/willihelm/lv1-offline-patcher/issues/5)) ([1d889b2](https://github.com/willihelm/lv1-offline-patcher/commit/1d889b2dc7470938d80ac1a38b944be6a2b5a726))

## [0.4.0](https://github.com/willihelm/lv1-offline-patcher/compare/v0.3.0...v0.4.0) (2026-11-04)


### Features

* check for updates on start and install them from the app ([9576eee](https://github.com/willihelm/lv1-offline-patcher/commit/9576eeec579f5ebf6354479eeaf87bb8740329a9))
* check for updates on start and install them from the app ([434f2ba](https://github.com/willihelm/lv1-offline-patcher/commit/434f2ba7ab92a7c83d361d1b7010771199738152))


### Bug Fixes

* name printed PDFs after the session and stage box ([ccb256e](https://github.com/willihelm/lv1-offline-patcher/commit/ccb256e932fb9feacbeb69ae5cffb1392eaaa63d))

## [0.3.0](https://github.com/willihelm/lv1-offline-patcher/compare/v0.2.0...v0.3.0) (2026-11-01)


### Features

* add device patch list view and CSV export ([9782cbb](https://github.com/willihelm/lv1-offline-patcher/commit/9782cbbcd4b343f9ffdcb1a7ed8cfd2100f90e19))
* add monitor mixes and read default taps from LV1 file ([a7f7580](https://github.com/willihelm/lv1-offline-patcher/commit/a7f758078322cdcef14e920bde1017d8db21085d))
* add return outputs to Input B virtual soundcheck ([188ba05](https://github.com/willihelm/lv1-offline-patcher/commit/188ba05e6df3353f438bd0faab25cbeb27206178))
* add stage box view with printable connector panels ([4475a9e](https://github.com/willihelm/lv1-offline-patcher/commit/4475a9e496f0fefb394c22bfc7561722a20089de))
* allow renaming channels, busses and devices ([9464f35](https://github.com/willihelm/lv1-offline-patcher/commit/9464f35ecf6f8ab98f9636d51b6e38e8996949d5))
* convert direct outs to device to device patches and back ([7ac3566](https://github.com/willihelm/lv1-offline-patcher/commit/7ac3566a8d4e5b884b60c1cf9567ce27cf3b1a1b))
* copy patch from another device ([c3937a7](https://github.com/willihelm/lv1-offline-patcher/commit/c3937a7ebdec893bbb91c29facf4bcdae857939b))
* detect and reload showfiles changed by LV1 ([333131b](https://github.com/willihelm/lv1-offline-patcher/commit/333131b10899e4612567faf19281e80636f42a9f))
* infer I/O model from vendor and device id for offline devices ([b806257](https://github.com/willihelm/lv1-offline-patcher/commit/b8062574e0af6ec1431896ce68a60d24c2dfb31a))
* open multiple showfiles in tabs and windows ([2908b10](https://github.com/willihelm/lv1-offline-patcher/commit/2908b10ace422713e2b36ca9118d2d8ce9cccfc0))
* open showfiles in LV1 from the toolbar ([b5169fc](https://github.com/willihelm/lv1-offline-patcher/commit/b5169fcfce6c09f00366fc41a7492e5c899bcb94))
* replace copy patch submenu with preview dialog ([89ebf13](https://github.com/willihelm/lv1-offline-patcher/commit/89ebf13add06b8e3793d6db36f19257e4ef608ea))
* show modification date of recent showfiles ([abb8519](https://github.com/willihelm/lv1-offline-patcher/commit/abb8519c0723544d01c503dfae6cbac233512b02))


### Bug Fixes

* prefer mixer patches over device outputs on stage box inputs ([a80a26d](https://github.com/willihelm/lv1-offline-patcher/commit/a80a26dd8abf346664e7db6fc0667ae7416c1c82))

## [0.2.0](https://github.com/willihelm/lv1-offline-patcher/compare/v0.1.0...v0.2.0) (2026-10-19)


### Features

* add gain and 48V preamp control for I/O devices ([3e1ee12](https://github.com/willihelm/lv1-offline-patcher/commit/3e1ee12))

## 0.1.0 (2026-10-19)


### Features

* edit the Input, Output and Device to Device patch of an LV1 showfile without the hardware online
* add DAW driver channel configuration ([b7dfd38](https://github.com/willihelm/lv1-offline-patcher/commit/b7dfd38))
* add showfile drag-and-drop support ([d21cfab](https://github.com/willihelm/lv1-offline-patcher/commit/d21cfab))
* add SoundGrid layouts and refine patch display ([c1365c0](https://github.com/willihelm/lv1-offline-patcher/commit/c1365c0))
* add grid zoom controls and direction indicator ([7c52a69](https://github.com/willihelm/lv1-offline-patcher/commit/7c52a69))
* add Windows support and tagged release builds ([52e840a](https://github.com/willihelm/lv1-offline-patcher/commit/52e840a))
* add recent showfiles list and redesign welcome screen ([3068815](https://github.com/willihelm/lv1-offline-patcher/commit/3068815))
