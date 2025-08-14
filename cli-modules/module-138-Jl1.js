var Jl1 = E((og0) => {
    Object.defineProperty(og0, "__esModule", {
        value: !0
    });
    var ag0 = jQ(),
        sg0 = EA(),
        rg0 = GV(),
        Wl1 = uK();

    function oX9() {
        if (Wl1.WINDOW.document) Wl1.WINDOW.document.addEventListener("visibilitychange", () => {
            let A = ag0.getActiveTransaction();
            if (Wl1.WINDOW.document.hidden && A) {
                let {
                    op: Q,
                    status: Z
                } = ag0.spanToJSON(A);
                if (rg0.DEBUG_BUILD && sg0.logger.log(`[Tracing] Transaction: cancelled -> since tab moved to the background, op: ${Q}`), !Z) A.setStatus("cancelled");
                A.setTag("visibilitychange", "document.hidden"), A.end()
            }
        });
        else rg0.DEBUG_BUILD && sg0.logger.warn("[Tracing] Could not set up background tab detection due to lack of global document")
    }
    og0.registerBackgroundTabDetection = oX9
});