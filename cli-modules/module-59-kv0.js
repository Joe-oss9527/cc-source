var kv0 = E((yv0) => {
    Object.defineProperty(yv0, "__esModule", {
        value: !0
    });
    var hQ9 = pH(),
        gQ9 = oW1();

    function uQ9(A, B, Q, Z) {
        let D = A(),
            G = !1,
            F = !0;
        return setInterval(() => {
            let I = D.getTimeMs();
            if (G === !1 && I > B + Q) {
                if (G = !0, F) Z()
            }
            if (I < B + Q) G = !1
        }, 20), {
            poll: () => {
                D.reset()
            },
            enabled: (I) => {
                F = I
            }
        }
    }

    function mQ9(A, B, Q) {
        let Z = B ? B.replace(/^file:\/\//, "") : void 0,
            D = A.location.columnNumber ? A.location.columnNumber + 1 : void 0,
            G = A.location.lineNumber ? A.location.lineNumber + 1 : void 0;
        return hQ9.dropUndefinedKeys({
            filename: Z,
            module: Q(Z),
            function: A.functionName || "?",
            colno: D,
            lineno: G,
            in_app: Z ? gQ9.filenameIsInApp(Z) : void 0
        })
    }
    yv0.callFrameToStackFrame = mQ9;
    yv0.watchdogTimer = uQ9
});