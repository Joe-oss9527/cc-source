var gl1 = E((md0) => {
    Object.defineProperty(md0, "__esModule", {
        value: !0
    });
    var XU9 = jQ(),
        kX1 = EA(),
        hl1 = XB1(),
        VU9 = 2000;

    function KU9(A) {
        kX1.consoleSandbox(() => {
            console.error(A)
        });
        let B = XU9.getClient();
        if (B === void 0) hl1.DEBUG_BUILD && kX1.logger.warn("No NodeClient was defined, we are exiting the process now."), global.process.exit(1);
        let Q = B.getOptions(),
            Z = Q && Q.shutdownTimeout && Q.shutdownTimeout > 0 && Q.shutdownTimeout || VU9;
        B.close(Z).then((D) => {
            if (!D) hl1.DEBUG_BUILD && kX1.logger.warn("We reached the timeout for emptying the request buffer, still exiting now!");
            global.process.exit(1)
        }, (D) => {
            hl1.DEBUG_BUILD && kX1.logger.error(D)
        })
    }
    md0.logAndExitProcess = KU9
});