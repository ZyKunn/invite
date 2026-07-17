/**
 * 场景播放、交互逻辑与 Ending 动画
 *
 * @author   ZyKun
 * @created  2026-07-15 11:12:48
 */

/**
 * 页面元素
 */
const sceneText = document.querySelector(".scene-text");
const sceneStack = document.querySelector(".scene-stack");
const sceneContent = document.getElementById("sceneContent");
const sceneEmoji = document.getElementById("sceneEmoji");
const sceneActions = document.getElementById("sceneActions");
const acceptButton = document.getElementById("acceptButton");
const thinkButton = document.getElementById("thinkButton");
const sceneError = document.getElementById("sceneError");
const sceneCalendar = document.getElementById("sceneCalendar");
const calendarTitle = document.getElementById("calendarTitle");
const calendarGrid = document.getElementById("calendarGrid");
const calendarPrev = document.getElementById("calendarPrev");
const calendarNext = document.getElementById("calendarNext");
const dateConfirmButton = document.getElementById("dateConfirmButton");
const sceneTime = document.getElementById("sceneTime");
const timeHourColumn = document.getElementById("timeHourColumn");
const timeMinuteColumn = document.getElementById("timeMinuteColumn");
const timeConfirmButton = document.getElementById("timeConfirmButton");
const sceneFood = document.getElementById("sceneFood");
const foodGrid = document.getElementById("foodGrid");
const foodCustomInput = document.getElementById("foodCustomInput");
const foodConfirmButton = document.getElementById("foodConfirmButton");
const foodOptions = document.querySelectorAll(".food-option");
const scenePickup = document.getElementById("scenePickup");
const pickupYesButton = document.getElementById("pickupYesButton");
const pickupNoButton = document.getElementById("pickupNoButton");
const sceneSummary = document.getElementById("sceneSummary");
const summaryDate = document.getElementById("summaryDate");
const summaryTime = document.getElementById("summaryTime");
const summaryActivity = document.getElementById("summaryActivity");
const summaryMeet = document.getElementById("summaryMeet");
const summaryHint = document.getElementById("summaryHint");
const summaryToast = document.getElementById("summaryToast");
const summaryCopyButton = document.getElementById("summaryCopyButton");
const summaryRows = document.querySelectorAll(".summary-row");
const sceneEnding = document.getElementById("sceneEnding");
const endingBody = document.getElementById("endingBody");
const endingCoda = document.getElementById("endingCoda");

/**
 * 交互 Scene 处理器
 */
const sceneHandlers = {

    scene5: handleScene5,

    scene7: handleScene7,

    scene8: handleScene8,

    scene9: handleScene9,

    scene10: handleScene10,

    scene11: handleScene11,

    scene12: handleScene12

};

const LAYOUT_TRANSITION_MS = 1150;

const DATE_CONFIRM_IDLE = "请先选日期 🗓️";

const DATE_CONFIRM_READY = "就这天！！";

const TIME_CONFIRM_LABEL = "就这个时间。👌";

const FOOD_CONFIRM_LABEL = "决定啦。✨";

const SUMMARY_COPY_LABEL = "💬 告诉我";

const SUMMARY_COPIED_LABEL = "✓ 已复制";

const SUMMARY_TOAST_TEXT = "复制好了，可以直接粘贴给我啦。🙂";

const SUMMARY_TOAST_DURATION = 2000;

const SUMMARY_ROW_DELAY = 320;

const ENDING_LINE_FADE = 1500;

const ENDING_LINE_PAUSE = 1000;

const ENDING_HOLD = 5800;

const ENDING_BODY_FADEOUT = 1800;

const ENDING_CODA_FADEIN = 1500;

const PRESET_FOODS = ["火锅", "烤肉", "日料", "烧烤", "串串", "西餐"];

const ACTIVITY_EMOJIS = {

    "火锅": "🍲",

    "烤肉": "🥩",

    "日料": "🍣",

    "烧烤": "🔥",

    "串串": "🍢",

    "西餐": "🍝"

};

/**
 * 日历状态
 */
const calendarState = {

    viewYear: new Date().getFullYear(),

    viewMonth: new Date().getMonth(),

    selected: null,

    nextWeek: null

};

const busyDateSet = new Set(busyDates);

const TIME_HOURS = Array.from({ length: 12 }, (_, index) => index + 11);

const TIME_MINUTES = [0, 15, 30, 45];

const timeState = {

    hour: 18,

    minute: 30

};

let timeScrollTimer = null;

const foodState = {

    preset: null

};

/**
 * 页面加载完成
 */
window.addEventListener("DOMContentLoaded", start);

/**
 * 开始播放
 */
async function start() {

    for (const scene of scenes) {

        await sleep(scene.animation.enterDelay);

        if (!scene.skipShow) {

            await showScene(scene);

        }

        if (scene.autoNext) {

            await sleep(scene.animation.displayDuration);

            await hideScene(scene);

        }

        else if (scene.clickAnywhere) {

            await waitClick();

            await hideScene(scene);

        }

        else if (sceneHandlers[scene.id]) {

            await sceneHandlers[scene.id](scene);

            continue;

        }

        else {

            break;

        }

    }

}

/**
 * 显示场景
 */
function showScene(scene) {

    return new Promise(resolve => {

        sceneContent.textContent = scene.text.trim();

        sceneEmoji.textContent = scene.emoji || "";

        sceneEmoji.style.opacity = 0;

        sceneText.classList.remove("hide");

        requestAnimationFrame(() => {

            sceneText.classList.add("show");

        });

        if (scene.emoji) {

            setTimeout(() => {

                sceneEmoji.style.opacity = 1;

            }, scene.animation.emojiDelay);

        }

        setTimeout(resolve, scene.animation.fadeIn);

    });

}

/**
 * 隐藏场景
 */
function hideScene(scene) {

    return new Promise(resolve => {

        sceneText.classList.remove("show");

        sceneEmoji.style.opacity = 0;

        sceneText.classList.add("hide");

        setTimeout(resolve, scene.animation.fadeOut);

    });

}

/**
 * 点击继续
 */
function waitClick() {

    return new Promise(resolve => {

        function clickHandler() {

            document.removeEventListener("click", clickHandler);

            resolve();

        }

        document.addEventListener("click", clickHandler);

    });

}

/**
 * 延时
 */
function sleep(ms) {

    return new Promise(resolve => {

        setTimeout(resolve, ms);

    });

}

/**
 * 显示交互区块
 */
function revealPanel(panel) {

    panel.removeAttribute("hidden");
    panel.setAttribute("aria-hidden", "false");
    panel.classList.remove("hide");

    void panel.offsetWidth;

    panel.classList.add("show");

}

/**
 * 隐藏交互区块
 */
async function concealPanel(panel, duration = LAYOUT_TRANSITION_MS) {

    panel.classList.remove("show");
    panel.classList.add("hide");
    panel.setAttribute("aria-hidden", "true");

    await sleep(duration);

    panel.classList.remove("hide");
    panel.setAttribute("hidden", "");

}

/**
 * 切换布局模式（文案上移 / 字号变化）
 */
function setStackLayout(mode) {

    sceneStack.classList.remove("has-actions", "has-calendar", "has-timepicker", "has-food", "has-summary", "is-compact");

    if (mode === "actions") {

        sceneStack.classList.add("has-actions");

    }

    else if (mode === "calendar") {

        sceneStack.classList.add("has-calendar", "is-compact");

    }

    else if (mode === "time") {

        sceneStack.classList.add("has-timepicker", "is-compact");

    }

    else if (mode === "food") {

        sceneStack.classList.add("has-food", "is-compact");

    }

    else if (mode === "summary") {

        sceneStack.classList.add("has-summary", "is-compact");

    }

}

/**
 * Scene5 按钮交互
 */
async function handleScene5(scene) {

    await sleep(500);

    setStackLayout("actions");

    revealPanel(sceneActions);

    acceptButton.classList.add("show");

    await sleep(260);

    thinkButton.classList.add("show");

    await waitScene5Choice();

    acceptButton.classList.remove("show");
    thinkButton.classList.remove("show", "shake", "dismissed");
    thinkButton.removeAttribute("disabled");

    setStackLayout(null);

    await concealPanel(sceneActions);

    await hideScene(scene);

}

/**
 * 等待 Scene5 选择
 */
function waitScene5Choice() {

    return new Promise(resolve => {

        let errorTimer = null;
        let hasRejected = false;

        function acceptHandler() {

            cleanup();

            resolve();

        }

        function thinkHandler() {

            if (hasRejected) {

                return;

            }

            hasRejected = true;
            sceneActions.classList.add("locked");
            thinkButton.setAttribute("disabled", "disabled");

            thinkButton.classList.remove("shake");

            void thinkButton.offsetWidth;

            thinkButton.classList.add("shake");

            sceneError.classList.add("show");

            clearTimeout(errorTimer);

            errorTimer = setTimeout(() => {

                sceneError.classList.remove("show");

                setTimeout(() => {

                    thinkButton.classList.add("dismissed");
                    sceneActions.classList.remove("locked");

                }, 600);

            }, 4500);

        }

        function cleanup() {

            clearTimeout(errorTimer);

            sceneError.classList.remove("show");
            sceneActions.classList.remove("locked");
            acceptButton.removeEventListener("click", acceptHandler);
            thinkButton.removeEventListener("click", thinkHandler);
            thinkButton.classList.remove("shake");
            thinkButton.removeAttribute("disabled");

        }

        acceptButton.addEventListener("click", acceptHandler);
        thinkButton.addEventListener("click", thinkHandler);

    });

}

/**
 * Scene7 日期选择
 */
async function handleScene7(scene) {

    resetCalendarState();

    await sleep(600);

    setStackLayout("calendar");

    revealPanel(sceneCalendar);

    renderCalendar();

    await waitScene7Choice();

    setStackLayout(null);

    await concealPanel(sceneCalendar);

    await hideScene(scene);

}

/**
 * 重置日历
 */
function resetCalendarState() {

    const today = startOfDay(new Date());
    const nextWeek = getNextWeekRange(today);

    calendarState.nextWeek = nextWeek;
    calendarState.viewYear = nextWeek.start.getFullYear();
    calendarState.viewMonth = nextWeek.start.getMonth();
    calendarState.selected = null;

    dateConfirmButton.disabled = true;
    dateConfirmButton.textContent = DATE_CONFIRM_IDLE;

}

/**
 * 等待 Scene7 确认
 */
function waitScene7Choice() {

    return new Promise(resolve => {

        function prevHandler() {

            changeCalendarMonth(-1);

        }

        function nextHandler() {

            changeCalendarMonth(1);

        }

        function gridHandler(event) {

            const button = event.target.closest(".calendar-day[data-date]");

            if (!button || button.disabled) {

                return;

            }

            selectCalendarDate(button.dataset.date);

        }

        function confirmHandler() {

            if (!calendarState.selected) {

                return;

            }

            inviteData.date = new Date(calendarState.selected);

            cleanup();

            resolve();

        }

        function cleanup() {

            calendarPrev.removeEventListener("click", prevHandler);
            calendarNext.removeEventListener("click", nextHandler);
            calendarGrid.removeEventListener("click", gridHandler);
            dateConfirmButton.removeEventListener("click", confirmHandler);

        }

        calendarPrev.addEventListener("click", prevHandler);
        calendarNext.addEventListener("click", nextHandler);
        calendarGrid.addEventListener("click", gridHandler);
        dateConfirmButton.addEventListener("click", confirmHandler);

    });

}

/**
 * 切换月份
 */
function changeCalendarMonth(offset) {

    calendarState.viewMonth += offset;

    if (calendarState.viewMonth > 11) {

        calendarState.viewMonth = 0;
        calendarState.viewYear += 1;

    }

    else if (calendarState.viewMonth < 0) {

        calendarState.viewMonth = 11;
        calendarState.viewYear -= 1;

    }

    renderCalendar();

}

/**
 * 渲染日历
 */
function renderCalendar() {

    const today = startOfDay(new Date());
    const nextWeek = calendarState.nextWeek || getNextWeekRange(today);
    const firstDay = new Date(calendarState.viewYear, calendarState.viewMonth, 1);
    const daysInMonth = new Date(calendarState.viewYear, calendarState.viewMonth + 1, 0).getDate();
    const startWeekday = firstDay.getDay();

    calendarTitle.textContent = `${calendarState.viewYear}年${calendarState.viewMonth + 1}月`;

    calendarPrev.disabled =
        calendarState.viewYear < nextWeek.start.getFullYear() ||
        (
            calendarState.viewYear === nextWeek.start.getFullYear() &&
            calendarState.viewMonth <= nextWeek.start.getMonth()
        );

    calendarGrid.innerHTML = "";

    for (let i = 0; i < startWeekday; i++) {

        const empty = document.createElement("span");

        empty.className = "calendar-pad";

        calendarGrid.appendChild(empty);

    }

    for (let day = 1; day <= daysInMonth; day++) {

        const date = new Date(calendarState.viewYear, calendarState.viewMonth, day);
        const dateKey = formatDateKey(date);
        const button = document.createElement("button");

        button.type = "button";
        button.className = "calendar-day";
        button.textContent = day;
        button.dataset.date = dateKey;

        if (isSameDay(date, today)) {

            button.classList.add("today");

        }

        if (isBeforeDay(date, today)) {

            button.classList.add("is-past");
            button.disabled = true;

        }

        else if (isBusyDate(date)) {

            button.classList.add("is-busy");
            button.disabled = true;
            button.setAttribute("aria-label", `${day}日，我有事`);

        }

        else if (!isDateInRange(date, nextWeek.start, nextWeek.end)) {

            button.classList.add("is-outside");
            button.disabled = true;

        }

        if (calendarState.selected && isSameDay(date, calendarState.selected)) {

            button.classList.add("selected");

        }

        calendarGrid.appendChild(button);

    }

    const trailingPads = 42 - startWeekday - daysInMonth;

    for (let i = 0; i < trailingPads; i++) {

        const empty = document.createElement("span");

        empty.className = "calendar-pad";

        calendarGrid.appendChild(empty);

    }

}

/**
 * 选择日期
 */
function selectCalendarDate(dateKey) {

    const [year, month, day] = dateKey.split("-").map(Number);

    calendarState.selected = new Date(year, month - 1, day);

    renderCalendar();

    dateConfirmButton.disabled = false;
    dateConfirmButton.textContent = DATE_CONFIRM_READY;

}

/**
 * 日期工具
 */
function startOfDay(date) {

    return new Date(date.getFullYear(), date.getMonth(), date.getDate());

}

function isSameDay(a, b) {

    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );

}

function isBeforeDay(a, b) {

    return startOfDay(a) < startOfDay(b);

}

function formatDateKey(date) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;

}

/**
 * 下周一 00:00 ～ 下周日 00:00
 */
function getNextWeekRange(from = new Date()) {

    const today = startOfDay(from);
    const daysFromMonday = (today.getDay() + 6) % 7;
    const thisMonday = new Date(today);

    thisMonday.setDate(today.getDate() - daysFromMonday);

    const nextMonday = new Date(thisMonday);

    nextMonday.setDate(thisMonday.getDate() + 7);

    const nextSunday = new Date(nextMonday);

    nextSunday.setDate(nextMonday.getDate() + 6);

    return {

        start: startOfDay(nextMonday),

        end: startOfDay(nextSunday)

    };

}

function isBusyDate(date) {

    return busyDateSet.has(formatDateKey(date));

}

function isDateInRange(date, start, end) {

    const value = startOfDay(date).getTime();

    return value >= start.getTime() && value <= end.getTime();

}

/**
 * Scene8 时间选择
 */
async function handleScene8(scene) {

    resetTimePickerState();

    await sleep(600);

    setStackLayout("time");

    revealPanel(sceneTime);

    renderTimePicker();

    await waitScene8Choice();

    setStackLayout(null);

    await concealPanel(sceneTime);

    await hideScene(scene);

}

/**
 * 重置时间选择器
 */
function resetTimePickerState() {

    timeState.hour = 18;
    timeState.minute = 30;

}

/**
 * 等待 Scene8 确认
 */
function waitScene8Choice() {

    return new Promise(resolve => {

        function hourScrollHandler() {

            onTimeColumnScroll(timeHourColumn, "hour");

        }

        function minuteScrollHandler() {

            onTimeColumnScroll(timeMinuteColumn, "minute");

        }

        function hourClickHandler(event) {

            handleTimeOptionClick(event, timeHourColumn, "hour");

        }

        function minuteClickHandler(event) {

            handleTimeOptionClick(event, timeMinuteColumn, "minute");

        }

        function confirmHandler() {

            inviteData.time = {

                hour: timeState.hour,

                minute: timeState.minute

            };

            cleanup();

            resolve();

        }

        function cleanup() {

            clearTimeout(timeScrollTimer);

            timeHourColumn.removeEventListener("scroll", hourScrollHandler);
            timeMinuteColumn.removeEventListener("scroll", minuteScrollHandler);
            timeHourColumn.removeEventListener("click", hourClickHandler);
            timeMinuteColumn.removeEventListener("click", minuteClickHandler);
            timeConfirmButton.removeEventListener("click", confirmHandler);

        }

        timeHourColumn.addEventListener("scroll", hourScrollHandler, { passive: true });
        timeMinuteColumn.addEventListener("scroll", minuteScrollHandler, { passive: true });
        timeHourColumn.addEventListener("click", hourClickHandler);
        timeMinuteColumn.addEventListener("click", minuteClickHandler);
        timeConfirmButton.addEventListener("click", confirmHandler);

    });

}

/**
 * 渲染时间选择器
 */
function renderTimePicker() {

    renderTimeColumn(timeHourColumn, TIME_HOURS, timeState.hour, value => padTime(value));
    renderTimeColumn(timeMinuteColumn, TIME_MINUTES, timeState.minute, value => padTime(value));

    requestAnimationFrame(() => {

        scrollColumnToValue(timeHourColumn, timeState.hour);
        scrollColumnToValue(timeMinuteColumn, timeState.minute);

    });

}

/**
 * 渲染单列
 */
function renderTimeColumn(column, values, selected, formatLabel) {

    column.innerHTML = "";

    const topSpacer = document.createElement("div");

    topSpacer.className = "time-column-spacer";

    column.appendChild(topSpacer);

    values.forEach(value => {

        const option = document.createElement("div");

        option.className = "time-option";
        option.dataset.value = value;
        option.textContent = formatLabel(value);
        option.setAttribute("role", "option");

        if (value === selected) {

            option.setAttribute("aria-selected", "true");

        }

        column.appendChild(option);

    });

    const bottomSpacer = document.createElement("div");

    bottomSpacer.className = "time-column-spacer";

    column.appendChild(bottomSpacer);

}

/**
 * 滚动到指定值
 */
function scrollColumnToValue(column, value) {

    const option = column.querySelector(`.time-option[data-value="${value}"]`);

    if (!option) {

        return;

    }

    option.scrollIntoView({ block: "center", behavior: "instant" });

    updateColumnSelection(column);

}

/**
 * 更新列选中态
 */
function updateColumnSelection(column) {

    const options = column.querySelectorAll(".time-option");
    const columnRect = column.getBoundingClientRect();
    const centerY = columnRect.top + columnRect.height / 2;

    let closestOption = null;
    let closestDistance = Infinity;

    options.forEach(option => {

        const optionRect = option.getBoundingClientRect();
        const optionCenter = optionRect.top + optionRect.height / 2;
        const distance = Math.abs(optionCenter - centerY);

        option.classList.toggle("is-near", distance < 28);
        option.classList.toggle("is-selected", false);
        option.removeAttribute("aria-selected");

        if (distance < closestDistance) {

            closestDistance = distance;
            closestOption = option;

        }

    });

    if (closestOption) {

        closestOption.classList.add("is-selected");
        closestOption.setAttribute("aria-selected", "true");

    }

    return closestOption ? Number(closestOption.dataset.value) : null;

}

/**
 * 列滚动处理
 */
function onTimeColumnScroll(column, field) {

    clearTimeout(timeScrollTimer);

    timeScrollTimer = setTimeout(() => {

        const value = updateColumnSelection(column);

        if (value === null) {

            return;

        }

        timeState[field] = value;

        const selectedOption = column.querySelector(".time-option.is-selected");

        if (selectedOption) {

            selectedOption.scrollIntoView({ block: "center", behavior: "smooth" });

        }

    }, 90);

}

/**
 * 点击选项
 */
function handleTimeOptionClick(event, column, field) {

    const option = event.target.closest(".time-option");

    if (!option) {

        return;

    }

    option.scrollIntoView({ block: "center", behavior: "smooth" });

    timeState[field] = Number(option.dataset.value);

    updateColumnSelection(column);

}

/**
 * 补零
 */
function padTime(value) {

    return String(value).padStart(2, "0");

}

/**
 * Scene9 美食选择
 */
async function handleScene9(scene) {

    resetFoodState();

    await sleep(600);

    setStackLayout("food");

    revealPanel(sceneFood);

    await waitScene9Choice();

    setStackLayout(null);

    await concealPanel(sceneFood);

    await hideScene(scene);

}

/**
 * 重置美食选择
 */
function resetFoodState() {

    foodState.preset = null;

    foodOptions.forEach(option => {

        option.classList.remove("selected");

    });

    foodCustomInput.value = "";

    foodConfirmButton.disabled = true;
    foodConfirmButton.textContent = FOOD_CONFIRM_LABEL;

}

/**
 * 更新美食确认按钮
 */
function updateFoodConfirmState() {

    const customValue = foodCustomInput.value.trim();

    foodConfirmButton.disabled = !(foodState.preset || customValue);

}

/**
 * 选择预设美食
 */
function selectFoodPreset(option) {

    foodState.preset = option.dataset.value;

    foodOptions.forEach(item => {

        item.classList.toggle("selected", item === option);

    });

    foodCustomInput.value = "";

    updateFoodConfirmState();

}

/**
 * 等待 Scene9 确认
 */
function waitScene9Choice() {

    return new Promise(resolve => {

        function optionHandler(event) {

            const option = event.target.closest(".food-option");

            if (!option) {

                return;

            }

            selectFoodPreset(option);

        }

        function inputHandler() {

            if (foodCustomInput.value.trim()) {

                foodState.preset = null;

                foodOptions.forEach(item => {

                    item.classList.remove("selected");

                });

            }

            updateFoodConfirmState();

        }

        function confirmHandler() {

            const customValue = foodCustomInput.value.trim();

            inviteData.activity = customValue || foodState.preset;

            cleanup();

            resolve();

        }

        function cleanup() {

            foodGrid.removeEventListener("click", optionHandler);
            foodCustomInput.removeEventListener("input", inputHandler);
            foodConfirmButton.removeEventListener("click", confirmHandler);

        }

        foodGrid.addEventListener("click", optionHandler);
        foodCustomInput.addEventListener("input", inputHandler);
        foodConfirmButton.addEventListener("click", confirmHandler);

    });

}

/**
 * Scene10 接送选择
 */
async function handleScene10(scene) {

    await sleep(600);

    setStackLayout("actions");

    revealPanel(scenePickup);

    pickupYesButton.classList.add("show");

    await sleep(260);

    pickupNoButton.classList.add("show");

    await waitScene10Choice();

    pickupYesButton.classList.remove("show");
    pickupNoButton.classList.remove("show");

    setStackLayout(null);

    await concealPanel(scenePickup);

    await hideScene(scene);

}

/**
 * 等待 Scene10 选择
 */
function waitScene10Choice() {

    return new Promise(resolve => {

        function yesHandler() {

            inviteData.pickup = true;

            cleanup();

            resolve();

        }

        function noHandler() {

            inviteData.pickup = false;

            cleanup();

            resolve();

        }

        function cleanup() {

            pickupYesButton.removeEventListener("click", yesHandler);
            pickupNoButton.removeEventListener("click", noHandler);

        }

        pickupYesButton.addEventListener("click", yesHandler);
        pickupNoButton.addEventListener("click", noHandler);

    });

}

/**
 * 总结页：日期行
 */
function formatSummaryDateLine() {

    if (!inviteData.date) {

        return "";

    }

    const weekdays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    const year = inviteData.date.getFullYear();
    const month = inviteData.date.getMonth() + 1;
    const day = inviteData.date.getDate();
    const weekday = weekdays[inviteData.date.getDay()];

    return `📅 日期：${year}年${month}月${day}日（${weekday}）`;

}

/**
 * 总结页：时间行
 */
function formatSummaryTimeLine() {

    if (!inviteData.time) {

        return "";

    }

    const hour = padTime(inviteData.time.hour);
    const minute = padTime(inviteData.time.minute);

    return `⏰ 时间：${hour}:${minute}`;

}

/**
 * 总结页：美食行
 */
function formatSummaryActivityLine() {

    if (!inviteData.activity) {

        return "";

    }

    const emoji = ACTIVITY_EMOJIS[inviteData.activity] || "🍽️";
    const label = PRESET_FOODS.includes(inviteData.activity)
        ? `一起去吃${inviteData.activity}吧`
        : inviteData.activity;

    return `${emoji} 吃什么：${label}`;

}

/**
 * 总结页：见面方式行
 */
function formatSummaryMeetLine() {

    if (inviteData.pickup === true) {

        return "🚗 见面：到时候我去找你。🙂";

    }

    if (inviteData.pickup === false) {

        return "📍 见面：到时候店里见～🙂";

    }

    return "";

}

/**
 * 生成复制文本（与卡片展示一致）
 */
function buildSummaryCopyText() {

    return [

        "约饭安排",

        "",

        formatSummaryDateLine(),

        formatSummaryTimeLine(),

        formatSummaryActivityLine(),

        formatSummaryMeetLine()

    ].filter(Boolean).join("\n");

}

/**
 * 写入剪贴板
 */
async function copySummaryText(text) {

    if (navigator.clipboard && window.isSecureContext) {

        await navigator.clipboard.writeText(text);

        return;

    }

    const helper = document.createElement("textarea");

    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";

    document.body.appendChild(helper);
    helper.select();

    document.execCommand("copy");

    document.body.removeChild(helper);

}

/**
 * Scene11 总结
 */
async function handleScene11(scene) {

    resetSummaryUI();

    populateSummaryCard();

    await sleep(600);

    setStackLayout("summary");

    revealPanel(sceneSummary);

    for (const row of summaryRows) {

        await sleep(SUMMARY_ROW_DELAY);

        row.classList.add("show");

    }

    await sleep(SUMMARY_ROW_DELAY);

    summaryHint.classList.add("show");

    await sleep(SUMMARY_ROW_DELAY);

    summaryCopyButton.classList.add("show");

    await waitSummaryCopy();

    summaryToast.classList.remove("show");

    setStackLayout(null);

    await concealPanel(sceneSummary);

    await hideScene(scene);

}

/**
 * 填充总结卡片
 */
function populateSummaryCard() {

    summaryDate.textContent = formatSummaryDateLine();
    summaryTime.textContent = formatSummaryTimeLine();
    summaryActivity.textContent = formatSummaryActivityLine();
    summaryMeet.textContent = formatSummaryMeetLine();

}

/**
 * 重置总结 UI
 */
function resetSummaryUI() {

    summaryRows.forEach(row => {

        row.classList.remove("show");

    });

    summaryHint.classList.remove("show");
    summaryToast.classList.remove("show");
    summaryToast.textContent = "";

    summaryCopyButton.textContent = SUMMARY_COPY_LABEL;
    summaryCopyButton.classList.remove("show", "is-copied");
    summaryCopyButton.disabled = false;

}

/**
 * 等待复制并完成后续流程
 */
function waitSummaryCopy() {

    return new Promise(resolve => {

        let hasCopied = false;

        async function copyHandler() {

            if (hasCopied) {

                return;

            }

            hasCopied = true;

            try {

                await copySummaryText(buildSummaryCopyText());

            }

            catch (error) {

                hasCopied = false;

                return;

            }

            summaryCopyButton.textContent = SUMMARY_COPIED_LABEL;
            summaryCopyButton.classList.add("is-copied");
            summaryCopyButton.disabled = true;

            summaryToast.textContent = SUMMARY_TOAST_TEXT;
            summaryToast.classList.add("show");

            await sleep(SUMMARY_TOAST_DURATION);

            summaryToast.classList.remove("show");

            await sleep(500);

            cleanup();

            resolve();

        }

        function cleanup() {

            summaryCopyButton.removeEventListener("click", copyHandler);

        }

        summaryCopyButton.addEventListener("click", copyHandler);

    });

}

/**
 * Scene12 Ending
 */
async function handleScene12() {

    resetEndingUI();

    sceneStack.setAttribute("hidden", "");
    sceneStack.setAttribute("aria-hidden", "true");

    revealEnding();

    const lines = buildEndingLines();

    for (let index = 0; index < lines.length; index++) {

        lines[index].classList.add("show");

        await sleep(ENDING_LINE_FADE);

        if (index < lines.length - 1) {

            await sleep(ENDING_LINE_PAUSE);

        }

    }

    await sleep(ENDING_HOLD);

    endingBody.classList.add("fade-out");

    await sleep(ENDING_BODY_FADEOUT);

    endingBody.setAttribute("hidden", "");
    endingBody.setAttribute("aria-hidden", "true");

    endingCoda.removeAttribute("hidden");
    endingCoda.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {

        endingCoda.classList.add("show");

    });

    await sleep(ENDING_CODA_FADEIN);

    endingCoda.classList.add("breathe");

    await new Promise(() => {});

}

/**
 * 重置 Ending UI
 */
function resetEndingUI() {

    endingBody.innerHTML = "";
    endingBody.classList.remove("fade-out");
    endingBody.removeAttribute("hidden");
    endingBody.setAttribute("aria-hidden", "true");

    endingCoda.classList.remove("show", "breathe");
    endingCoda.setAttribute("hidden", "");
    endingCoda.setAttribute("aria-hidden", "true");

    sceneEnding.setAttribute("hidden", "");
    sceneEnding.setAttribute("aria-hidden", "true");

}

/**
 * 构建 Ending 逐行元素
 */
function buildEndingLines() {

    return endingLines.map(text => {

        const line = document.createElement("p");

        line.className = "ending-line";
        line.textContent = text;

        endingBody.appendChild(line);

        return line;

    });

}

/**
 * 显示 Ending 层
 */
function revealEnding() {

    sceneEnding.removeAttribute("hidden");
    sceneEnding.setAttribute("aria-hidden", "false");

    endingBody.removeAttribute("hidden");
    endingBody.setAttribute("aria-hidden", "false");

}
