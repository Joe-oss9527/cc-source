var eu0 = E((tu0) => {
    Object.defineProperty(tu0, "__esModule", {
        value: !0
    });
    var DB1 = EA(),
        ou0 = GV(),
        GB1 = uK();

    function SC9(A, B = !0, Q = !0) {
        if (!GB1.WINDOW || !GB1.WINDOW.location) {
            ou0.DEBUG_BUILD && DB1.logger.warn("Could not initialize routing instrumentation due to invalid location");
            return
        }
        let Z = GB1.WINDOW.location.href,
            D;
        if (B) D = A({
            name: GB1.WINDOW.location.pathname,
            startTimestamp: DB1.browserPerformanceTimeOrigin ? DB1.browserPerformanceTimeOrigin / 1000 : void 0,
            op: "pageload",
            origin: "auto.pageload.browser",
            metadata: {
                source: "url"
            }
        });
        if (Q) DB1.addHistoryInstrumentationHandler(({
            to: G,
            from: F
        }) => {
            if (F === void 0 && Z && Z.indexOf(G) !== -1) {
                Z = void 0;
                return
            }
            if (F !== G) {
                if (Z = void 0, D) ou0.DEBUG_BUILD && DB1.logger.log(`[Tracing] Finishing current transaction with op: ${D.op}`), D.end();
                D = A({
                    name: GB1.WINDOW.location.pathname,
                    op: "navigation",
                    origin: "auto.navigation.browser",
                    metadata: {
                        source: "url"
                    }
                })
            }
        })
    }
    tu0.instrumentRoutingWithDefaults = SC9
});