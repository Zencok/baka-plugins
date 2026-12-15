# Apple Music 插件协议

## 分发与地区

V2 插件直接查询 Apple Music 目录。自部署时可设置环境变量 `AM_STOREFRONT`，使用两位地区代码，如 `HK`、`JP` 或 `US`。分发时去除首尾空格并转为小写，未设置或格式不符时使用 `hk`。更改后需重新下载插件。地区影响搜索、歌单与榜单内容，播放权限和音质仍取决于歌曲及所选音源。

## 搜索与浏览

| 调用 | 参数与结果 |
| --- | --- |
| `search` | `kind` 支持歌曲 `music`、专辑 `album`、艺人 `artist`、歌单 `sheet` 和歌词 `lyric`。歌词搜索返回匹配歌曲，正文通过 `lyrics.get` 获取。 |
| `discovery.searchSuggestions` | 按输入词返回搜索建议。 |
| `discovery.playlistTags` | 获取热门、流行、放松、专注、健身等分类。 |
| `discovery.playlists` | 默认展示当前地区热门歌单。传入分类对象 `tag` 时按主题查找歌单。 |
| `discovery.charts` | 获取当前地区歌曲榜和曲风分榜。 |
| `collections.get` | 传入搜索或推荐返回的实体，获取详情。 |
| `collections.members` | 查询专辑、歌单和榜单的歌曲。艺人支持 `kind=music` 和 `kind=album`。 |

分页请求保留原查询和分类，将上页返回的 `nextCursor` 原样作为 `cursor`。没有下一页时返回 `null`。更换地区或查询条件后从第一页开始。歌曲 ID 保留字符串格式，时长单位为秒。

## 播放与歌词

`media.resolve` 接收歌曲实体和插件声明的音质，返回 `apple-hls` 版本 1 描述符。客户端需支持对应的原生播放能力。播放授权由同一插件的 `media.license` 处理，响应包含 `arch`、`key` 和 `iv`。仅支持 `aes128cbc`，密钥和初始化向量各为 Base64 编码的 16 字节。请勿在日志、示例或公开链接中包含凭据、授权响应或签名播放地址。

`lyrics.get` 保留原始 TTML 和可用的翻译、音译及逐字时间信息。没有 TTML 时使用可用的其他歌词格式。

## 参考与许可

目录和媒体处理参考聆澜的 Apple Music 0.2.0（MIT）。保留原作者署名及随附许可。
