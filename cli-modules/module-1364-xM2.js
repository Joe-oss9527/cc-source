var xM2 = E((wT5, _M2) => {
    var Os4 = jM2(),
        Ts4 = typeof process === "object" && process && typeof process.cwd === "function" ? process.cwd() : ".",
        kM2 = [].concat(W1("module").builtinModules, "bootstrap_node", "node").map((A) => new RegExp(`(?:\\((?:node:)?${A}(?:\\.js)?:\\d+:\\d+\\)$|^\\s*at (?:node:)?${A}(?:\\.js)?:\\d+:\\d+$)`));
    kM2.push(/\((?:node:)?internal\/[^:]+:\d+:\d+\)$/, /\s*at (?:node:)?internal\/[^:]+:\d+:\d+$/, /\/\.node-spawn-wrap-\w+-\w+\/node:\d+:\d+\)?$/);
    class bF0 {
        constructor(A) {
            if (A = {
                    ignoredPackages: [],
                    ...A
                }, "internals" in A === !1) A.internals = bF0.nodeInternals();
            if ("cwd" in A === !1) A.cwd = Ts4;
            this._cwd = A.cwd.replace(/\\/g, "/"), this._internals = [].concat(A.internals, Ps4(A.ignoredPackages)), this._wrapCallSite = A.wrapCallSite || !1
        }
        static nodeInternals() {
            return [...kM2]
        }
        clean(A, B = 0) {
            if (B = " ".repeat(B), !Array.isArray(A)) A = A.split(`
`);
            if (!/^\s*at /.test(A[0]) && /^\s*at /.test(A[1])) A = A.slice(1);
            let Q = !1,
                Z = null,
                D = [];
            return A.forEach((G) => {
                if (G = G.replace(/\\/g, "/"), this._internals.some((I) => I.test(G))) return;
                let F = /^\s*at /.test(G);
                if (Q) G = G.trimEnd().replace(/^(\s+)at /, "$1");
                else if (G = G.trim(), F) G = G.slice(3);
                if (G = G.replace(`${this._cwd}/`, ""), G)
                    if (F) {
                        if (Z) D.push(Z), Z = null;
                        D.push(G)
                    } else Q = !0, Z = G
            }), D.map((G) => `${B}${G}
`).join("")
        }
        captureString(A, B = this.captureString) {
            if (typeof A === "function") B = A, A = 1 / 0;
            let {
                stackTraceLimit: Q
            } = Error;
            if (A) Error.stackTraceLimit = A;
            let Z = {};
            Error.captureStackTrace(Z, B);
            let {
                stack: D
            } = Z;
            return Error.stackTraceLimit = Q, this.clean(D)
        }
        capture(A, B = this.capture) {
            if (typeof A === "function") B = A, A = 1 / 0;
            let {
                prepareStackTrace: Q,
                stackTraceLimit: Z
            } = Error;
            if (Error.prepareStackTrace = (F, I) => {
                    if (this._wrapCallSite) return I.map(this._wrapCallSite);
                    return I
                }, A) Error.stackTraceLimit = A;
            let D = {};
            Error.captureStackTrace(D, B);
            let {
                stack: G
            } = D;
            return Object.assign(Error, {
                prepareStackTrace: Q,
                stackTraceLimit: Z
            }), G
        }
        at(A = this.at) {
            let [B] = this.capture(1, A);
            if (!B) return {};
            let Q = {
                line: B.getLineNumber(),
                column: B.getColumnNumber()
            };
            if (yM2(Q, B.getFileName(), this._cwd), B.isConstructor()) Object.defineProperty(Q, "constructor", {
                value: !0,
                configurable: !0
            });
            if (B.isEval()) Q.evalOrigin = B.getEvalOrigin();
            if (B.isNative()) Q.native = !0;
            let Z;
            try {
                Z = B.getTypeName()
            } catch (F) {}
            if (Z && Z !== "Object" && Z !== "[object Object]") Q.type = Z;
            let D = B.getFunctionName();
            if (D) Q.function = D;
            let G = B.getMethodName();
            if (G && D !== G) Q.method = G;
            return Q
        }
        parseLine(A) {
            let B = A && A.match(Ss4);
            if (!B) return null;
            let Q = B[1] === "new",
                Z = B[2],
                D = B[3],
                G = B[4],
                F = Number(B[5]),
                I = Number(B[6]),
                Y = B[7],
                W = B[8],
                J = B[9],
                X = B[10] === "native",
                V = B[11] === ")",
                K, C = {};
            if (W) C.line = Number(W);
            if (J) C.column = Number(J);
            if (V && Y) {
                let H = 0;
                for (let z = Y.length - 1; z > 0; z--)
                    if (Y.charAt(z) === ")") H++;
                    else if (Y.charAt(z) === "(" && Y.charAt(z - 1) === " ") {
                    if (H--, H === -1 && Y.charAt(z - 1) === " ") {
                        let $ = Y.slice(0, z - 1);
                        Y = Y.slice(z + 1), Z += ` (${$}`;
                        break
                    }
                }
            }
            if (Z) {
                let H = Z.match(js4);
                if (H) Z = H[1], K = H[2]
            }
            if (yM2(C, Y, this._cwd), Q) Object.defineProperty(C, "constructor", {
                value: !0,
                configurable: !0
            });
            if (D) C.evalOrigin = D, C.evalLine = F, C.evalColumn = I, C.evalFile = G && G.replace(/\\/g, "/");
            if (X) C.native = !0;
            if (Z) C.function = Z;
            if (K && Z !== K) C.method = K;
            return C
        }
    }

    function yM2(A, B, Q) {
        if (B) {
            if (B = B.replace(/\\/g, "/"), B.startsWith(`${Q}/`)) B = B.slice(Q.length + 1);
            A.file = B
        }
    }

    function Ps4(A) {
        if (A.length === 0) return [];
        let B = A.map((Q) => Os4(Q));
        return new RegExp(`[/\\\\]node_modules[/\\\\](?:${B.join("|")})[/\\\\][^:]+:\\d+:\\d+`)
    }
    var Ss4 = new RegExp("^(?:\\s*at )?(?:(new) )?(?:(.*?) \\()?(?:eval at ([^ ]+) \\((.+?):(\\d+):(\\d+)\\), )?(?:(.+?):(\\d+):(\\d+)|(native))(\\)?)$"),
        js4 = /^(.*?) \[as (.*?)\]$/;
    _M2.exports = bF0
});