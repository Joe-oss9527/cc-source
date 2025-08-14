var Hu0 = E((Cu0) => {
    Object.defineProperty(Cu0, "__esModule", {
        value: !0
    });
    var bV9 = vf(),
        Ku0 = 0,
        Xl1 = 1 / 0,
        CX1 = 0,
        fV9 = (A) => {
            A.forEach((B) => {
                if (B.interactionId) Xl1 = Math.min(Xl1, B.interactionId), CX1 = Math.max(CX1, B.interactionId), Ku0 = CX1 ? (CX1 - Xl1) / 7 + 1 : 0
            })
        },
        Vl1, hV9 = () => {
            return Vl1 ? Ku0 : performance.interactionCount || 0
        },
        gV9 = () => {
            if ("interactionCount" in performance || Vl1) return;
            Vl1 = bV9.observe("event", fV9, {
                type: "event",
                buffered: !0,
                durationThreshold: 0
            })
        };
    Cu0.getInteractionCount = hV9;
    Cu0.initInteractionCountPolyfill = gV9
});