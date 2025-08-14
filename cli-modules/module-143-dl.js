var dl = E((Du0) => {
    Object.defineProperty(Du0, "__esModule", {
        value: !0
    });
    var Zu0 = uK(),
        WV9 = Au0(),
        JV9 = JX1(),
        XV9 = AB1(),
        VV9 = (A, B) => {
            let Q = XV9.getNavigationEntry(),
                Z = "navigate";
            if (Q)
                if (Zu0.WINDOW.document && Zu0.WINDOW.document.prerendering || JV9.getActivationStart() > 0) Z = "prerender";
                else Z = Q.type.replace(/_/g, "-");
            return {
                name: A,
                value: typeof B === "undefined" ? -1 : B,
                rating: "good",
                delta: 0,
                entries: [],
                id: WV9.generateUniqueID(),
                navigationType: Z
            }
        };
    Du0.initMetric = VV9
});