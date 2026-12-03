# 吴林骏的交互作品集 · 房间版

互动房间与电视作品目录。电视里的项目可通过磁带打开作品详情；用户原有 8 个作品板块、98 页详细作品集和 86 个视频外链均保留。

## 本地运行

需要 Node.js 和 npm。先构建作品详情：

```sh
cd portfolio-content
npm ci
npm run build
cd ..
python3 -m http.server 5200
```

打开 http://127.0.0.1:5200/ 。详情构建结果位于 `portfolio-content/dist/`，不提交到源码分支；发布分支包含构建产物。更新源码后需重新构建，并将完整静态文件部署至 GitHub Pages。

## 来源与许可

房间、电视交互及相关原始素材改编自 [dn-room-assets](https://github.com/dnv0811-art/dn-room-assets)（Dmitrii Nesterov / Elena Bobina）。用户表示已取得作者对源码和素材的使用授权。该上游仓库未提供公开的通用许可证；本仓库不声称为这些素材授予任何额外许可。场景内第三方品牌、角色和产品设计的权利归各自权利人。作品集内容及联系方式由用户提供。

`portfolio-content/LICENSE` 和 `portfolio-content/NOTICE` 只适用于其中注明的原作品集代码和对应资产，不能理解为整个房间项目的统一授权。

