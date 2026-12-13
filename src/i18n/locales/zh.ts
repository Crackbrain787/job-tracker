import type { TranslationKeys } from "./ru";

const zh: TranslationKeys = {
    common: {
        save: "保存",
        cancel: "取消",
        delete: "删除",
        edit: "编辑",
    },

    sidebar: {
        home: "主页",
        settings: "设置",
        language: "语言",
        theme: "主题",
        light: "浅色",
        dark: "深色",
    },

    applicationsPage: {
        searchPlaceholder: "按公司或职位搜索",
        resetStorage: "重置已保存的数据",
        exportCsv: "导出申请记录 (CSV)",
        exportExcel: "导出申请记录和事件 (Excel)",
    },

    messages: {
        loadApplicationsError: "无法加载申请记录",
        loadEventsError: "无法加载事件",
        confirmResetStorage: "确定删除已损坏的保存数据吗？此操作无法撤销。",
        saveApplicationsError: "无法保存申请记录。关闭或重新加载页面后，所做的更改可能会丢失！",
        saveEventsError: "无法保存事件。关闭或重新加载页面后，所做的更改可能会丢失！",
    },

    applicationForm: {
        title: "添加申请记录",
        companyPlaceholder: "公司名称",
        vacancyPlaceholder: "职位名称",
        addApplication: "添加申请",
    },

    filters: {
        all: "全部",
        pending: "已申请",
        invitation: "面试邀请",
        rejected: "已拒绝",
        noResponse: "暂无回复",
    },

    applicationCard: {
        companyPlaceholder: "公司名称",
        vacancyPlaceholder: "职位名称",
        eventHistory: "事件记录",
        newEvent: "新事件",
        addEvent: "添加事件",
        saveEvent: "保存事件",
    },

    statuses: {
        pending: "等待回复",
        invitation: "收到邀请",
        rejected: "已拒绝",
        noResponse: "暂无回复",
        sent: "已提交申请",
    },

    validation: {
        fillAllFields: "请填写所有字段",
        invalidDate: "请输入有效日期",
        invalidDateSpecify: "请填写有效日期",
        yearTooOld: "年份不能早于 2000 年",
        applicationDateTooOld: "申请日期不能早到这种程度",
        applicationDateFuture: "申请日期不能是未来日期",
        eventDateFuture: "事件日期不能是未来日期",
        dateCannotBeFuture: "不能选择未来日期",
    },

    emptyStates: {
        noApplications: "暂无申请记录。开始投递简历吧！",
        noSearchResults: "没有找到符合搜索条件的结果。",
        noFilteredApplications: "当前筛选条件下没有申请记录。",
    },

    events: {
        invitation_received: "收到面试邀请",
        hr_interview_completed: "HR 面试已完成",
        technical_interview_completed: "技术面试已完成",
        hr_interview_invited: "收到 HR 面试邀请",
        technical_interview_invited: "收到技术面试邀请",
        final_interview_invited: "收到最终面试邀请",
        final_interview_completed: "最终面试已完成",
        offer_received: "收到录用通知",
        rejection_received: "收到拒绝通知",
        application_withdrawn: "已撤回申请",
    },

    statistics: {
        title: "统计",
        periodAnalytics: "时间段分析",
        applicationsForPeriod: "该时间段的申请数",
        invitationsForPeriod: "该时间段的面试邀请数",
        rejectionsForPeriod: "该时间段的拒绝数",
        hrInvitations: "HR 面试邀请",
        completedHrInterviews: "已完成的 HR 面试",
        hrConversion: "HR 面试转化率",
        technicalInvitations: "技术面试邀请",
        completedTechnicalInterviews: "已完成的技术面试",
        technicalConversion: "技术面试转化率",
        finalInterviewInvitations: "最终面试邀请",
        completedFinalInterviews: "已完成的最终面试",
        finalInterviewConversion: "最终面试转化率",
        totalApplications: "申请总数",
        waitingForResponse: "等待回复",
        invitations: "面试邀请",
        noResponse: "暂无回复",
        rejections: "拒绝",
        invitationConversion: "面试邀请转化率",
        invitationConversionForPeriod: "该时间段的面试邀请转化率",
        noData: "无数据",
        noStatisticsData: "暂无统计数据",
        totalApplicationsChart: "申请总数",
        applicationsCount: "申请数量",
    },

    periodFilter: {
        last7Days: "最近 7 天",
        last14Days: "最近 14 天",
        last30Days: "最近 30 天",
        currentMonth: "本月",
        previousMonth: "上个月",
        reset: "重置时间段",
        startDate: "开始日期",
        endDate: "结束日期",
        invalidRange: "开始日期不能晚于结束日期",
    },

    languagePage: {
    title: "语言设置",
    description: "选择应用程序界面语言",
},
};

export default zh;