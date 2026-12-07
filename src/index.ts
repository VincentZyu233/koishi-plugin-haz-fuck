import { h } from 'koishi'
import { Context, Schema } from 'koishi'
import {} from 'koishi-plugin-adapter-onebot'
import path from 'node:path'
import fs from 'node:fs'

export const name = 'haz-fuck'

export interface Config {
  listCommandName: string
  entries: Array<{
    commandname: string
    url: string
    type: 'h.audio' | 'h.video' | 'h.image'
    enabled: boolean
  }>
}

export const Config: Schema<Config> = Schema.object({
  listCommandName: Schema.string().description('列出所有指令的指令名').default('fucklist'),
  entries: Schema.array(
    Schema.object({
      commandname: Schema.string().description('指令名，例如：fuck'),
      url: Schema.string().description('文件的URL'),
      type: Schema.union(['h.audio', 'h.video', 'h.image'])
        .description('文件类型')
        .role('radio'),
      enabled: Schema.boolean().description('是否启用').default(true),
    })
  )
    .role('table')
    .description('命令与媒体文件的映射表')
    .default([
      {
        commandname: 'fuck',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84fuck_short.mp3',
        type: 'h.audio',
        enabled: true,
      },
      {
        commandname: 'fuck-语音',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84Fuck.mp3',
        type: 'h.audio',
        enabled: true,
      },
      {
        commandname: 'fuck-gif',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84fuck_small.gif',
        type: 'h.image',
        enabled: true,
      },
      {
        commandname: 'fuck-视频',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84fuck.mp4',
        type: 'h.video',
        enabled: true,
      },
      {
        commandname: 'fuck-老男孩',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84fuck-%E8%80%81%E7%94%B7%E5%AD%A9dj%E7%89%88BGM.mp4',
        type: 'h.video',
        enabled: true,
      },
      {
        commandname: 'fuck-老男孩-一半原声',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84fuck-%E8%80%81%E7%94%B7%E5%AD%A9-%E4%B8%80%E5%8D%8A%E5%8E%9F%E5%A3%B0.mp4',
        type: 'h.video',
        enabled: true,
      },
      {
        commandname: 'danking鸟狙',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84danking%E9%B8%9F%E7%8B%99.mp4',
        type: 'h.video',
        enabled: true,
      },
      {
        commandname: 'danking鸟狙-audio',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84danking%E9%B8%9F%E7%8B%99.mp3',
        type: 'h.audio',
        enabled: true,
      },
      {
        commandname: 'danking鸟狙-gif',
        url: 'https://gitee.com/vincent-zyu/koishi-plugin-haz-fuck/releases/download/fuck/%E5%93%88%E5%AD%90%E7%9A%84danking%E9%B8%9F%E7%8B%99.gif',
        type: 'h.image',
        enabled: true,
      },
    ]),
})

export function apply(ctx: Context, config: Config) {

  // 列出所有媒体指令
  ctx.command(config.listCommandName, '列出所有 fuck 系列指令')
    .alias('fuck-list')
    .action(async ({ session }) => {
      const lines = config.entries
        .filter(entry => entry.enabled)
        .map(entry => `${entry.commandname} - ${entry.type}`)
      await session?.send(lines.join('\n'))
    })

  // 媒体发送指令
  for (const entry of config.entries) {
    if (!entry.enabled) continue

    ctx.command(entry.commandname)
      .action(async ({ session }) => {
        let msg: string
        if (entry.type === 'h.audio') {
          msg = `${h.audio(entry.url)}`
        } else if (entry.type === 'h.video') {
          msg = `${h.video(entry.url)}`
        } else {
          msg = `${h.quote(session?.messageId)}${h.image(entry.url)}`
        }
        await session?.send(msg)
      })
  }
}