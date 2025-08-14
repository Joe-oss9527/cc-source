var oW1 = E((f_0) => {
    Object.defineProperty(f_0, "__esModule", {
        value: !0
    });

    function b_0(A, B = !1) {
        return !(B || A && !A.startsWith("/") && !A.match(/^[A-Z]:/) && !A.startsWith(".") && !A.match(/^[a-zA-Z]([a-zA-Z0-9.\-+])*:\/\//)) && A !== void 0 && !A.includes("node_modules/")
    }

    function g09(A) {
        let B = /^\s*[-]{4,}$/,
            Q = /at (?:async )?(?:(.+?)\s+\()?(?:(.+):(\d+):(\d+)?|([^)]+))\)?/;
        return (Z) => {
            let D = Z.match(Q);
            if (D) {
                let G, F, I, Y, W;
                if (D[1]) {
                    I = D[1];
                    let V = I.lastIndexOf(".");
                    if (I[V - 1] === ".") V--;
                    if (V > 0) {
                        G = I.slice(0, V), F = I.slice(V + 1);
                        let K = G.indexOf(".Module");
                        if (K > 0) I = I.slice(K + 1), G = G.slice(0, K)
                    }
                    Y = void 0
                }
                if (F) Y = G, W = F;
                if (F === "<anonymous>") W = void 0, I = void 0;
                if (I === void 0) W = W || "<anonymous>", I = Y ? `${Y}.${W}` : W;
                let J = D[2] && D[2].startsWith("file://") ? D[2].slice(7) : D[2],
                    X = D[5] === "native";
                if (J && J.match(/\/[A-Z]:/)) J = J.slice(1);
                if (!J && D[5] && !X) J = D[5];
                return {
                    filename: J,
                    module: A ? A(J) : void 0,
                    function: I,
                    lineno: parseInt(D[3], 10) || void 0,
                    colno: parseInt(D[4], 10) || void 0,
                    in_app: b_0(J, X)
                }
            }
            if (Z.match(B)) return {
                filename: Z
            };
            return
        }
    }
    f_0.filenameIsInApp = b_0;
    f_0.node = g09
});