import { Context, Schema } from 'koishi'
import {} from 'koishi-plugin-adapter-onebot'

export const name = 'haz-fuck'

export interface Config {
  entries: Array<{
    commandname: string
    url: string
    type: 'h.audio' | 'h.video' | 'h.image'
    enabled: boolean
  }>
}

export const Config: Schema<Config> = Schema.object({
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
    .default([]),
})

export function apply(ctx: Context, config: Config) {
  for const entry of config.entries {
    if (!entry.enabled) continue

    ctx.command(entry.commandname)
      .action(async ({ session }) => {
        // 根据type决定OneBot消息类型
        let type: string
        switch (entry.type) {
          case 'h.audio':
            type = 'record'
            break
          case 'h.video':
            type = 'video'
            break
          case 'h.image':
            type = 'image'
            break
          default:
            type = 'record' // 默认当作音频处理
        }

        await session.onebot._request('send_group_msg', {
          group_id: session.channelId,
          message: [
            {
              type,
              data: {
                file: entry.url,
              },
            },
          ],
        })
      })
  }
}