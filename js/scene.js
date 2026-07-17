/**
 * 场景文案、动画配置与邀请数据
 *
 * @author   ZyKun
 * @created  2026-07-15 14:10:00
 *
 * 所有场景配置统一维护在这里。
 * app.js 只负责读取配置并执行，不再出现任何写死的时间。
 *
 * 配置说明：
 *
 * id             场景唯一标识
 * text           场景文案
 * emoji          Emoji（为空则不显示）
 *
 * autoNext       是否自动进入下一场景
 * clickAnywhere  是否允许点击任意位置继续
 *
 * animation：
 * ├── enterDelay      页面进入后等待多久开始播放(ms)
 * ├── fadeIn          淡入动画时长(ms)
 * ├── displayDuration 文案停留时间(ms，仅 autoNext=true 生效)
 * ├── fadeOut         淡出动画时长(ms)
 * └── emojiDelay      Emoji 延迟出现时间(ms)
 */

/**
 * Ending 逐句文案
 */
const endingLines = [

    "其实，",

    "我一直不知道，",

    "该怎么在微信里跟你开口。",

    "总觉得，",

    "一句简单几个字的邀约，",

    "好像有点太苍白了。",

    "所以，",

    "就偷偷准备了这个。",

    "觉得，",

    "这样邀请，",

    "会比一句「出来吃个饭吗」，",

    "更认真一点。🙂"

];

/**
 * 我有事的日期（YYYY-MM-DD），日历上会显示红色删除线且不可选
 */
const busyDates = [

    "2026-07-17",

    "2026-07-18",

    "2026-07-19"

];

/**
 * 邀请数据（跨 Scene 共享）
 */
const inviteData = {

    date: null,

    time: null,

    activity: null,

    pickup: null

};

const scenes = [

    {
        id: "scene1",

        text: "哈哈，点进来啦。",

        emoji: "👀",

        autoNext: true,

        clickAnywhere: false,

        animation: {

            enterDelay: 1200,

            fadeIn: 1200,

            displayDuration: 1000,

            fadeOut: 900,

            emojiDelay: 600

        }

    },

    {
        id: "scene2",

        text: "不过……",

        emoji: "",

        autoNext: true,

        clickAnywhere: false,

        animation: {

            enterDelay: 0,

            fadeIn: 1000,

            displayDuration: 900,

            fadeOut: 1000,

            emojiDelay: 0

        }

    },

    {
        id: "scene3",

        text: "接下来想认真说件事。",

        emoji: "🤔",

        autoNext: true,

        clickAnywhere: false,

        animation: {

            enterDelay: 400,

            fadeIn: 900,

            displayDuration: 1400,

            fadeOut: 1000,

            emojiDelay: 500

        }

    },

    {
        id: "scene4",

        text: "那就是……",

        emoji: "",

        autoNext: true,

        clickAnywhere: false,

        animation: {

            enterDelay: 300,

            fadeIn: 900,

            displayDuration: 900,

            fadeOut: 900,

            emojiDelay: 0

        }

    },

    {
        id: "scene5",

        text: `
                我想邀请你，
                一起吃个饭。
                你觉得怎么样？
                🍜
                `,

        emoji: "",

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 400,

            fadeIn: 1200,

            displayDuration: 0,

            fadeOut: 1000,

            emojiDelay: 700

        }

    },

    {
        id: "scene6",

        text: "哈哈 我就知道~",

        emoji: "",

        autoNext: true,

        clickAnywhere: false,

        animation: {

            enterDelay: 600,

            fadeIn: 1100,

            displayDuration: 1300,

            fadeOut: 1000,

            emojiDelay: 0

        }

    },

    {
        id: "scene7",

        text: "下周哪天方便？",

        emoji: "📅",

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 500,

            fadeIn: 1100,

            displayDuration: 0,

            fadeOut: 1000,

            emojiDelay: 550

        }

    },

    {
        id: "scene8",

        text: "几点见面好呢？",

        emoji: "⏰",

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 500,

            fadeIn: 1100,

            displayDuration: 0,

            fadeOut: 1000,

            emojiDelay: 550

        }

    },

    {
        id: "scene9",

        text: "那天，我们去吃点什么？",

        emoji: "🍽️",

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 500,

            fadeIn: 1100,

            displayDuration: 0,

            fadeOut: 1000,

            emojiDelay: 550

        }

    },

    {
        id: "scene10",

        text: "最后一个小问题。",

        emoji: "",

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 500,

            fadeIn: 1100,

            displayDuration: 0,

            fadeOut: 1000,

            emojiDelay: 550

        }

    },

    {

        id: "scene11",

        text: "一切就绪。",

        emoji: "✨",

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 500,

            fadeIn: 1100,

            displayDuration: 0,

            fadeOut: 1000,

            emojiDelay: 550

        }

    },

    {

        id: "scene12",

        text: "",

        emoji: "",

        skipShow: true,

        autoNext: false,

        clickAnywhere: false,

        animation: {

            enterDelay: 400,

            fadeIn: 0,

            displayDuration: 0,

            fadeOut: 0,

            emojiDelay: 0

        }

    }

];
