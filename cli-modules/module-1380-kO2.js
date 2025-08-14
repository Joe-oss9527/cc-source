var kO2 = E((jO2) => {
    Object.defineProperty(jO2, "__esModule", {
        value: !0
    });
    jO2.DiagConsoleLogger = void 0;
    var ZI0 = [{
        n: "error",
        c: "error"
    }, {
        n: "warn",
        c: "warn"
    }, {
        n: "info",
        c: "info"
    }, {
        n: "debug",
        c: "debug"
    }, {
        n: "verbose",
        c: "trace"
    }];
    class SO2 {
        constructor() {
            function A(B) {
                return function(...Q) {
                    if (console) {
                        let Z = console[B];
                        if (typeof Z !== "function") Z = console.log;
                        if (typeof Z === "function") return Z.apply(console, Q)
                    }
                }
            }
            for (let B = 0; B < ZI0.length; B++) this[ZI0[B].n] = A(ZI0[B].c)
        }
    }
    jO2.DiagConsoleLogger = SO2
});