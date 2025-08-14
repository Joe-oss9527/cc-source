var tU = E((L_0) => {
    Object.defineProperty(L_0, "__esModule", {
        value: !0
    });
    var Q09 = rq(),
        Id1 = _W(),
        Z09 = "Sentry Logger ",
        Yd1 = ["debug", "info", "warn", "error", "log", "assert", "trace"],
        Wd1 = {};

    function N_0(A) {
        if (!("console" in Id1.GLOBAL_OBJ)) return A();
        let B = Id1.GLOBAL_OBJ.console,
            Q = {},
            Z = Object.keys(Wd1);
        Z.forEach((D) => {
            let G = Wd1[D];
            Q[D] = B[D], B[D] = G
        });
        try {
            return A()
        } finally {
            Z.forEach((D) => {
                B[D] = Q[D]
            })
        }
    }

    function D09() {
        let A = !1,
            B = {
                enable: () => {
                    A = !0
                },
                disable: () => {
                    A = !1
                },
                isEnabled: () => A
            };
        if (Q09.DEBUG_BUILD) Yd1.forEach((Q) => {
            B[Q] = (...Z) => {
                if (A) N_0(() => {
                    Id1.GLOBAL_OBJ.console[Q](`${Z09}[${Q}]:`, ...Z)
                })
            }
        });
        else Yd1.forEach((Q) => {
            B[Q] = () => {
                return
            }
        });
        return B
    }
    var G09 = D09();
    L_0.CONSOLE_LEVELS = Yd1;
    L_0.consoleSandbox = N_0;
    L_0.logger = G09;
    L_0.originalConsoleMethods = Wd1
});