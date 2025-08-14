var zd1 = E((n_0) => {
    Object.defineProperty(n_0, "__esModule", {
        value: !0
    });
    var Cd1 = tU(),
        YA9 = pH(),
        eW1 = _W(),
        Hd1 = YO();

    function WA9(A) {
        Hd1.addHandler("console", A), Hd1.maybeInstrument("console", JA9)
    }

    function JA9() {
        if (!("console" in eW1.GLOBAL_OBJ)) return;
        Cd1.CONSOLE_LEVELS.forEach(function(A) {
            if (!(A in eW1.GLOBAL_OBJ.console)) return;
            YA9.fill(eW1.GLOBAL_OBJ.console, A, function(B) {
                return Cd1.originalConsoleMethods[A] = B,
                    function(...Q) {
                        let Z = {
                            args: Q,
                            level: A
                        };
                        Hd1.triggerHandlers("console", Z);
                        let D = Cd1.originalConsoleMethods[A];
                        D && D.apply(eW1.GLOBAL_OBJ.console, Q)
                    }
            })
        })
    }
    n_0.addConsoleInstrumentationHandler = WA9
});