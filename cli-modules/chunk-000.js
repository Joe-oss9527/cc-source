#!/usr/bin/env node

// (c) Anthropic PBC. All rights reserved. Use is subject to Anthropic's Commercial Terms of Service (https://www.anthropic.com/legal/commercial-terms).

// Version: 1.0.80

// Want to see the unminified source? We're hiring!
// https://job-boards.greenhouse.io/anthropic/jobs/4816199008

import {
    createRequire as wlB
} from "node:module";
var HlB = Object.create;
var {
    getPrototypeOf: zlB,
    defineProperty: Am1,
    getOwnPropertyNames: ElB
} = Object;
var UlB = Object.prototype.hasOwnProperty;
var F1 = (A, B, Q) => {
    Q = A != null ? HlB(zlB(A)) : {};
    let Z = B || !A || !A.__esModule ? Am1(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q;
    for (let D of ElB(A))
        if (!UlB.call(Z, D)) Am1(Z, D, {
            get: () => A[D],
            enumerable: !0
        });
    return Z
};
var E = (A, B) => () => (B || A((B = {
    exports: {}
}).exports, B), B.exports);
var vj = (A, B) => {
    for (var Q in B) Am1(A, Q, {
        get: B[Q],
        enumerable: !0,
        configurable: !0,
        set: (Z) => B[Q] = () => Z
    })
};
var G21 = (A, B) => () => (A && (B = A(A = 0)), B);
var W1 = wlB(import.meta.url);
var by0 = E((ah8, vy0) => {
    vy0.exports = xy0;
    xy0.sync = BtB;
    var ky0 = W1("fs");

    function AtB(A, B) {
        var Q = B.pathExt !== void 0 ? B.pathExt : process.env.PATHEXT;
        if (!Q) return !0;
        if (Q = Q.split(";"), Q.indexOf("") !== -1) return !0;
        for (var Z = 0; Z < Q.length; Z++) {
            var D = Q[Z].toLowerCase();
            if (D && A.substr(-D.length).toLowerCase() === D) return !0
        }
        return !1
    }

    function _y0(A, B, Q) {
        if (!A.isSymbolicLink() && !A.isFile()) return !1;
        return AtB(B, Q)
    }

    function xy0(A, B, Q) {
        ky0.stat(A, function(Z, D) {
            Q(Z, Z ? !1 : _y0(D, A, B))
        })
    }

    function BtB(A, B) {
        return _y0(ky0.statSync(A), A, B)
    }
});
var my0 = E((sh8, uy0) => {
    uy0.exports = hy0;
    hy0.sync = QtB;
    var fy0 = W1("fs");

    function hy0(A, B, Q) {
        fy0.stat(A, function(Z, D) {
            Q(Z, Z ? !1 : gy0(D, B))
        })
    }

    function QtB(A, B) {
        return gy0(fy0.statSync(A), B)
    }

    function gy0(A, B) {
        return A.isFile() && ZtB(A, B)
    }

    function ZtB(A, B) {
        var {
            mode: Q,
            uid: Z,
            gid: D
        } = A, G = B.uid !== void 0 ? B.uid : process.getuid && process.getuid(), F = B.gid !== void 0 ? B.gid : process.getgid && process.getgid(), I = parseInt("100", 8), Y = parseInt("010", 8), W = parseInt("001", 8), J = I | Y, X = Q & W || Q & Y && D === F || Q & I && Z === G || Q & J && G === 0;
        return X
    }
});
var cy0 = E((oh8, dy0) => {
    var rh8 = W1("fs"),
        xW1;
    if (process.platform === "win32" || global.TESTING_WINDOWS) xW1 = by0();
    else xW1 = my0();
    dy0.exports = $m1;
    $m1.sync = DtB;

    function $m1(A, B, Q) {
        if (typeof B === "function") Q = B, B = {};
        if (!Q) {
            if (typeof Promise !== "function") throw new TypeError("callback not provided");
            return new Promise(function(Z, D) {
                $m1(A, B || {}, function(G, F) {
                    if (G) D(G);
                    else Z(F)
                })
            })
        }
        xW1(A, B || {}, function(Z, D) {
            if (Z) {
                if (Z.code === "EACCES" || B && B.ignoreErrors) Z = null, D = !1
            }
            Q(Z, D)
        })
    }

    function DtB(A, B) {
        try {
            return xW1.sync(A, B || {})
        } catch (Q) {
            if (B && B.ignoreErrors || Q.code === "EACCES") return !1;
            else throw Q
        }
    }
});
var ry0 = E((th8, sy0) => {
    var Ul = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys",
        ly0 = W1("path"),
        GtB = Ul ? ";" : ":",
        py0 = cy0(),
        iy0 = (A) => Object.assign(new Error(`not found: ${A}`), {
            code: "ENOENT"
        }),
        ny0 = (A, B) => {
            let Q = B.colon || GtB,
                Z = A.match(/\//) || Ul && A.match(/\\/) ? [""] : [...Ul ? [process.cwd()] : [], ...(B.path || process.env.PATH || "").split(Q)],
                D = Ul ? B.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "",
                G = Ul ? D.split(Q) : [""];
            if (Ul) {
                if (A.indexOf(".") !== -1 && G[0] !== "") G.unshift("")
            }
            return {
                pathEnv: Z,
                pathExt: G,
                pathExtExe: D
            }
        },
        ay0 = (A, B, Q) => {
            if (typeof B === "function") Q = B, B = {};
            if (!B) B = {};
            let {
                pathEnv: Z,
                pathExt: D,
                pathExtExe: G
            } = ny0(A, B), F = [], I = (W) => new Promise((J, X) => {
                if (W === Z.length) return B.all && F.length ? J(F) : X(iy0(A));
                let V = Z[W],
                    K = /^".*"$/.test(V) ? V.slice(1, -1) : V,
                    C = ly0.join(K, A),
                    H = !K && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + C : C;
                J(Y(H, W, 0))
            }), Y = (W, J, X) => new Promise((V, K) => {
                if (X === D.length) return V(I(J + 1));
                let C = D[X];
                py0(W + C, {
                    pathExt: G
                }, (H, z) => {
                    if (!H && z)
                        if (B.all) F.push(W + C);
                        else return V(W + C);
                    return V(Y(W, J, X + 1))
                })
            });
            return Q ? I(0).then((W) => Q(null, W), Q) : I(0)
        },
        FtB = (A, B) => {
            B = B || {};
            let {
                pathEnv: Q,
                pathExt: Z,
                pathExtExe: D
            } = ny0(A, B), G = [];
            for (let F = 0; F < Q.length; F++) {
                let I = Q[F],
                    Y = /^".*"$/.test(I) ? I.slice(1, -1) : I,
                    W = ly0.join(Y, A),
                    J = !Y && /^\.[\\\/]/.test(A) ? A.slice(0, 2) + W : W;
                for (let X = 0; X < Z.length; X++) {
                    let V = J + Z[X];
                    try {
                        if (py0.sync(V, {
                                pathExt: D
                            }))
                            if (B.all) G.push(V);
                            else return V
                    } catch (K) {}
                }
            }
            if (B.all && G.length) return G;
            if (B.nothrow) return null;
            throw iy0(A)
        };
    sy0.exports = ay0;
    ay0.sync = FtB
});
var ty0 = E((eh8, qm1) => {
    var oy0 = (A = {}) => {
        let B = A.env || process.env;
        if ((A.platform || process.platform) !== "win32") return "PATH";
        return Object.keys(B).reverse().find((Z) => Z.toUpperCase() === "PATH") || "Path"
    };
    qm1.exports = oy0;
    qm1.exports.default = oy0
});
var Qk0 = E((Ag8, Bk0) => {
    var ey0 = W1("path"),
        ItB = ry0(),
        YtB = ty0();

    function Ak0(A, B) {
        let Q = A.options.env || process.env,
            Z = process.cwd(),
            D = A.options.cwd != null,
            G = D && process.chdir !== void 0 && !process.chdir.disabled;
        if (G) try {
            process.chdir(A.options.cwd)
        } catch (I) {}
        let F;
        try {
            F = ItB.sync(A.command, {
                path: Q[YtB({
                    env: Q
                })],
                pathExt: B ? ey0.delimiter : void 0
            })
        } catch (I) {} finally {
            if (G) process.chdir(Z)
        }
        if (F) F = ey0.resolve(D ? A.options.cwd : "", F);
        return F
    }

    function WtB(A) {
        return Ak0(A) || Ak0(A, !0)
    }
    Bk0.exports = WtB
});
var Zk0 = E((VtB, Lm1) => {
    var Nm1 = /([()\][%!^"`<>&|;, *?])/g;

    function JtB(A) {
        return A = A.replace(Nm1, "^$1"), A
    }

    function XtB(A, B) {
        if (A = `${A}`, A = A.replace(/(?=(\\+?)?)\1"/g, "$1$1\\\""), A = A.replace(/(?=(\\+?)?)\1$/, "$1$1"), A = `"${A}"`, A = A.replace(Nm1, "^$1"), B) A = A.replace(Nm1, "^$1");
        return A
    }
    VtB.command = JtB;
    VtB.argument = XtB
});
var Gk0 = E((Bg8, Dk0) => {
    Dk0.exports = /^#!(.*)/
});
var Ik0 = E((Qg8, Fk0) => {
    var HtB = Gk0();
    Fk0.exports = (A = "") => {
        let B = A.match(HtB);
        if (!B) return null;
        let [Q, Z] = B[0].replace(/#! ?/, "").split(" "), D = Q.split("/").pop();
        if (D === "env") return Z;
        return Z ? `${D} ${Z}` : D
    }
});
var Wk0 = E((Zg8, Yk0) => {
    var Mm1 = W1("fs"),
        ztB = Ik0();

    function EtB(A) {
        let Q = Buffer.alloc(150),
            Z;
        try {
            Z = Mm1.openSync(A, "r"), Mm1.readSync(Z, Q, 0, 150, 0), Mm1.closeSync(Z)
        } catch (D) {}
        return ztB(Q.toString())
    }
    Yk0.exports = EtB
});
var Kk0 = E((Dg8, Vk0) => {
    var UtB = W1("path"),
        Jk0 = Qk0(),
        Xk0 = Zk0(),
        wtB = Wk0(),
        $tB = process.platform === "win32",
        qtB = /\.(?:com|exe)$/i,
        NtB = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;

    function LtB(A) {
        A.file = Jk0(A);
        let B = A.file && wtB(A.file);
        if (B) return A.args.unshift(A.file), A.command = B, Jk0(A);
        return A.file
    }

    function MtB(A) {
        if (!$tB) return A;
        let B = LtB(A),
            Q = !qtB.test(B);
        if (A.options.forceShell || Q) {
            let Z = NtB.test(B);
            A.command = UtB.normalize(A.command), A.command = Xk0.command(A.command), A.args = A.args.map((G) => Xk0.argument(G, Z));
            let D = [A.command].concat(A.args).join(" ");
            A.args = ["/d", "/s", "/c", `"${D}"`], A.command = process.env.comspec || "cmd.exe", A.options.windowsVerbatimArguments = !0
        }
        return A
    }

    function RtB(A, B, Q) {
        if (B && !Array.isArray(B)) Q = B, B = null;
        B = B ? B.slice(0) : [], Q = Object.assign({}, Q);
        let Z = {
            command: A,
            args: B,
            options: Q,
            file: void 0,
            original: {
                command: A,
                args: B
            }
        };
        return Q.shell ? Z : MtB(Z)
    }
    Vk0.exports = RtB
});
var zk0 = E((Gg8, Hk0) => {
    var Rm1 = process.platform === "win32";

    function Om1(A, B) {
        return Object.assign(new Error(`${B} ${A.command} ENOENT`), {
            code: "ENOENT",
            errno: "ENOENT",
            syscall: `${B} ${A.command}`,
            path: A.command,
            spawnargs: A.args
        })
    }

    function OtB(A, B) {
        if (!Rm1) return;
        let Q = A.emit;
        A.emit = function(Z, D) {
            if (Z === "exit") {
                let G = Ck0(D, B);
                if (G) return Q.call(A, "error", G)
            }
            return Q.apply(A, arguments)
        }
    }

    function Ck0(A, B) {
        if (Rm1 && A === 1 && !B.file) return Om1(B.original, "spawn");
        return null
    }

    function TtB(A, B) {
        if (Rm1 && A === 1 && !B.file) return Om1(B.original, "spawnSync");
        return null
    }
    Hk0.exports = {
        hookChildProcess: OtB,
        verifyENOENT: Ck0,
        verifyENOENTSync: TtB,
        notFoundError: Om1
    }
});
var Sm1 = E((Fg8, wl) => {
    var Ek0 = W1("child_process"),
        Tm1 = Kk0(),
        Pm1 = zk0();

    function Uk0(A, B, Q) {
        let Z = Tm1(A, B, Q),
            D = Ek0.spawn(Z.command, Z.args, Z.options);
        return Pm1.hookChildProcess(D, Z), D
    }

    function PtB(A, B, Q) {
        let Z = Tm1(A, B, Q),
            D = Ek0.spawnSync(Z.command, Z.args, Z.options);
        return D.error = D.error || Pm1.verifyENOENTSync(D.status, Z), D
    }
    wl.exports = Uk0;
    wl.exports.spawn = Uk0;
    wl.exports.sync = PtB;
    wl.exports._parse = Tm1;
    wl.exports._enoent = Pm1
});
var nk0 = E((Xu8, ik0) => {
    var {
        PassThrough: OeB
    } = W1("stream");
    ik0.exports = function() {
        var A = [],
            B = new OeB({
                objectMode: !0
            });
        return B.setMaxListeners(0), B.add = Q, B.isEmpty = Z, B.on("unpipe", D), Array.prototype.slice.call(arguments).forEach(Q), B;

        function Q(G) {
            if (Array.isArray(G)) return G.forEach(Q), this;
            return A.push(G), G.once("end", D.bind(null, G)), G.once("error", B.emit.bind(B, "error")), G.pipe(B, {
                end: !1
            }), this
        }

        function Z() {
            return A.length == 0
        }

        function D(G) {
            if (A = A.filter(function(F) {
                    return F !== G
                }), !A.length && B.readable) B.end()
        }
    }
});
var lH = E((V_0) => {
    Object.defineProperty(V_0, "__esModule", {
        value: !0
    });
    var W_0 = Object.prototype.toString;

    function seB(A) {
        switch (W_0.call(A)) {
            case "[object Error]":
            case "[object Exception]":
            case "[object DOMException]":
                return !0;
            default:
                return aW1(A, Error)
        }
    }

    function $l(A, B) {
        return W_0.call(A) === `[object ${B}]`
    }

    function reB(A) {
        return $l(A, "ErrorEvent")
    }

    function oeB(A) {
        return $l(A, "DOMError")
    }

    function teB(A) {
        return $l(A, "DOMException")
    }

    function eeB(A) {
        return $l(A, "String")
    }

    function J_0(A) {
        return typeof A === "object" && A !== null && "__sentry_template_string__" in A && "__sentry_template_values__" in A
    }

    function A19(A) {
        return A === null || J_0(A) || typeof A !== "object" && typeof A !== "function"
    }

    function X_0(A) {
        return $l(A, "Object")
    }

    function B19(A) {
        return typeof Event !== "undefined" && aW1(A, Event)
    }

    function Q19(A) {
        return typeof Element !== "undefined" && aW1(A, Element)
    }

    function Z19(A) {
        return $l(A, "RegExp")
    }

    function D19(A) {
        return Boolean(A && A.then && typeof A.then === "function")
    }

    function G19(A) {
        return X_0(A) && "nativeEvent" in A && "preventDefault" in A && "stopPropagation" in A
    }

    function F19(A) {
        return typeof A === "number" && A !== A
    }

    function aW1(A, B) {
        try {
            return A instanceof B
        } catch (Q) {
            return !1
        }
    }

    function I19(A) {
        return !!(typeof A === "object" && A !== null && (A.__isVue || A._isVue))
    }
    V_0.isDOMError = oeB;
    V_0.isDOMException = teB;
    V_0.isElement = Q19;
    V_0.isError = seB;
    V_0.isErrorEvent = reB;
    V_0.isEvent = B19;
    V_0.isInstanceOf = aW1;
    V_0.isNaN = F19;
    V_0.isParameterizedString = J_0;
    V_0.isPlainObject = X_0;
    V_0.isPrimitive = A19;
    V_0.isRegExp = Z19;
    V_0.isString = eeB;
    V_0.isSyntheticEvent = G19;
    V_0.isThenable = D19;
    V_0.isVueViewModel = I19
});
var N21 = E((C_0) => {
    Object.defineProperty(C_0, "__esModule", {
        value: !0
    });
    var sW1 = lH();

    function M19(A, B = 0) {
        if (typeof A !== "string" || B === 0) return A;
        return A.length <= B ? A : `${A.slice(0,B)}...`
    }

    function R19(A, B) {
        let Q = A,
            Z = Q.length;
        if (Z <= 150) return Q;
        if (B > Z) B = Z;
        let D = Math.max(B - 60, 0);
        if (D < 5) D = 0;
        let G = Math.min(D + 140, Z);
        if (G > Z - 5) G = Z;
        if (G === Z) D = Math.max(G - 140, 0);
        if (Q = Q.slice(D, G), D > 0) Q = `'{snip} ${Q}`;
        if (G < Z) Q += " {snip}";
        return Q
    }

    function O19(A, B) {
        if (!Array.isArray(A)) return "";
        let Q = [];
        for (let Z = 0; Z < A.length; Z++) {
            let D = A[Z];
            try {
                if (sW1.isVueViewModel(D)) Q.push("[VueViewModel]");
                else Q.push(String(D))
            } catch (G) {
                Q.push("[value cannot be serialized]")
            }
        }
        return Q.join(B)
    }

    function K_0(A, B, Q = !1) {
        if (!sW1.isString(A)) return !1;
        if (sW1.isRegExp(B)) return B.test(A);
        if (sW1.isString(B)) return Q ? A === B : A.includes(B);
        return !1
    }

    function T19(A, B = [], Q = !1) {
        return B.some((Z) => K_0(A, Z, Q))
    }
    C_0.isMatchingPattern = K_0;
    C_0.safeJoin = O19;
    C_0.snipLine = R19;
    C_0.stringMatchesSomePattern = T19;
    C_0.truncate = M19
});
var U_0 = E((E_0) => {
    Object.defineProperty(E_0, "__esModule", {
        value: !0
    });
    var Zd1 = lH(),
        _19 = N21();

    function x19(A, B, Q = 250, Z, D, G, F) {
        if (!G.exception || !G.exception.values || !F || !Zd1.isInstanceOf(F.originalException, Error)) return;
        let I = G.exception.values.length > 0 ? G.exception.values[G.exception.values.length - 1] : void 0;
        if (I) G.exception.values = v19(Dd1(A, B, D, F.originalException, Z, G.exception.values, I, 0), Q)
    }

    function Dd1(A, B, Q, Z, D, G, F, I) {
        if (G.length >= Q + 1) return G;
        let Y = [...G];
        if (Zd1.isInstanceOf(Z[D], Error)) {
            H_0(F, I);
            let W = A(B, Z[D]),
                J = Y.length;
            z_0(W, D, J, I), Y = Dd1(A, B, Q, Z[D], D, [W, ...Y], W, J)
        }
        if (Array.isArray(Z.errors)) Z.errors.forEach((W, J) => {
            if (Zd1.isInstanceOf(W, Error)) {
                H_0(F, I);
                let X = A(B, W),
                    V = Y.length;
                z_0(X, `errors[${J}]`, V, I), Y = Dd1(A, B, Q, W, D, [X, ...Y], X, V)
            }
        });
        return Y
    }

    function H_0(A, B) {
        A.mechanism = A.mechanism || {
            type: "generic",
            handled: !0
        }, A.mechanism = {
            ...A.mechanism,
            ...A.type === "AggregateError" && {
                is_exception_group: !0
            },
            exception_id: B
        }
    }

    function z_0(A, B, Q, Z) {
        A.mechanism = A.mechanism || {
            type: "generic",
            handled: !0
        }, A.mechanism = {
            ...A.mechanism,
            type: "chained",
            source: B,
            exception_id: Q,
            parent_id: Z
        }
    }

    function v19(A, B) {
        return A.map((Q) => {
            if (Q.value) Q.value = _19.truncate(Q.value, B);
            return Q
        })
    }
    E_0.applyAggregateErrorsToEvent = x19
});
var _W = E((w_0) => {
    Object.defineProperty(w_0, "__esModule", {
        value: !0
    });

    function rW1(A) {
        return A && A.Math == Math ? A : void 0
    }
    var Gd1 = typeof globalThis == "object" && rW1(globalThis) || typeof window == "object" && rW1(window) || typeof self == "object" && rW1(self) || typeof global == "object" && rW1(global) || function() {
        return this
    }() || {};

    function f19() {
        return Gd1
    }

    function h19(A, B, Q) {
        let Z = Q || Gd1,
            D = Z.__SENTRY__ = Z.__SENTRY__ || {};
        return D[A] || (D[A] = B())
    }
    w_0.GLOBAL_OBJ = Gd1;
    w_0.getGlobalObject = f19;
    w_0.getGlobalSingleton = h19
});
var Fd1 = E(($_0) => {
    Object.defineProperty($_0, "__esModule", {
        value: !0
    });
    var d19 = lH(),
        c19 = _W(),
        ql = c19.getGlobalObject(),
        l19 = 80;

    function p19(A, B = {}) {
        if (!A) return "<unknown>";
        try {
            let Q = A,
                Z = 5,
                D = [],
                G = 0,
                F = 0,
                I = " > ",
                Y = I.length,
                W, J = Array.isArray(B) ? B : B.keyAttrs,
                X = !Array.isArray(B) && B.maxStringLength || l19;
            while (Q && G++ < Z) {
                if (W = i19(Q, J), W === "html" || G > 1 && F + D.length * Y + W.length >= X) break;
                D.push(W), F += W.length, Q = Q.parentNode
            }
            return D.reverse().join(I)
        } catch (Q) {
            return "<unknown>"
        }
    }

    function i19(A, B) {
        let Q = A,
            Z = [],
            D, G, F, I, Y;
        if (!Q || !Q.tagName) return "";
        if (ql.HTMLElement) {
            if (Q instanceof HTMLElement && Q.dataset && Q.dataset.sentryComponent) return Q.dataset.sentryComponent
        }
        Z.push(Q.tagName.toLowerCase());
        let W = B && B.length ? B.filter((X) => Q.getAttribute(X)).map((X) => [X, Q.getAttribute(X)]) : null;
        if (W && W.length) W.forEach((X) => {
            Z.push(`[${X[0]}="${X[1]}"]`)
        });
        else {
            if (Q.id) Z.push(`#${Q.id}`);
            if (D = Q.className, D && d19.isString(D)) {
                G = D.split(/\s+/);
                for (Y = 0; Y < G.length; Y++) Z.push(`.${G[Y]}`)
            }
        }
        let J = ["aria-label", "type", "name", "title", "alt"];
        for (Y = 0; Y < J.length; Y++)
            if (F = J[Y], I = Q.getAttribute(F), I) Z.push(`[${F}="${I}"]`);
        return Z.join("")
    }

    function n19() {
        try {
            return ql.document.location.href
        } catch (A) {
            return ""
        }
    }

    function a19(A) {
        if (ql.document && ql.document.querySelector) return ql.document.querySelector(A);
        return null
    }

    function s19(A) {
        if (!ql.HTMLElement) return null;
        let B = A,
            Q = 5;
        for (let Z = 0; Z < Q; Z++) {
            if (!B) return null;
            if (B instanceof HTMLElement && B.dataset.sentryComponent) return B.dataset.sentryComponent;
            B = B.parentNode
        }
        return null
    }
    $_0.getComponentName = s19;
    $_0.getDomElement = a19;
    $_0.getLocationHref = n19;
    $_0.htmlTreeAsString = p19
});
var rq = E((q_0) => {
    Object.defineProperty(q_0, "__esModule", {
        value: !0
    });
    var A09 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
    q_0.DEBUG_BUILD = A09
});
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
var Jd1 = E((O_0) => {
    Object.defineProperty(O_0, "__esModule", {
        value: !0
    });
    var J09 = rq(),
        L21 = tU(),
        X09 = /^(?:(\w+):)\/\/(?:(\w+)(?::(\w+)?)?@)([\w.-]+)(?::(\d+))?\/(.+)/;

    function V09(A) {
        return A === "http" || A === "https"
    }

    function K09(A, B = !1) {
        let {
            host: Q,
            path: Z,
            pass: D,
            port: G,
            projectId: F,
            protocol: I,
            publicKey: Y
        } = A;
        return `${I}://${Y}${B&&D?`:${D}`:""}@${Q}${G?`:${G}`:""}/${Z?`${Z}/`:Z}${F}`
    }

    function M_0(A) {
        let B = X09.exec(A);
        if (!B) {
            L21.consoleSandbox(() => {
                console.error(`Invalid Sentry Dsn: ${A}`)
            });
            return
        }
        let [Q, Z, D = "", G, F = "", I] = B.slice(1), Y = "", W = I, J = W.split("/");
        if (J.length > 1) Y = J.slice(0, -1).join("/"), W = J.pop();
        if (W) {
            let X = W.match(/^\d+/);
            if (X) W = X[0]
        }
        return R_0({
            host: G,
            pass: D,
            path: Y,
            projectId: W,
            port: F,
            protocol: Q,
            publicKey: Z
        })
    }

    function R_0(A) {
        return {
            protocol: A.protocol,
            publicKey: A.publicKey || "",
            pass: A.pass || "",
            host: A.host,
            port: A.port || "",
            path: A.path || "",
            projectId: A.projectId
        }
    }

    function C09(A) {
        if (!J09.DEBUG_BUILD) return !0;
        let {
            port: B,
            projectId: Q,
            protocol: Z
        } = A;
        if (["protocol", "publicKey", "host", "projectId"].find((F) => {
                if (!A[F]) return L21.logger.error(`Invalid Sentry Dsn: ${F} missing`), !0;
                return !1
            })) return !1;
        if (!Q.match(/^\d+$/)) return L21.logger.error(`Invalid Sentry Dsn: Invalid projectId ${Q}`), !1;
        if (!V09(Z)) return L21.logger.error(`Invalid Sentry Dsn: Invalid protocol ${Z}`), !1;
        if (B && isNaN(parseInt(B, 10))) return L21.logger.error(`Invalid Sentry Dsn: Invalid port ${B}`), !1;
        return !0
    }

    function H09(A) {
        let B = typeof A === "string" ? M_0(A) : R_0(A);
        if (!B || !C09(B)) return;
        return B
    }
    O_0.dsnFromString = M_0;
    O_0.dsnToString = K09;
    O_0.makeDsn = H09
});
var Xd1 = E((P_0) => {
    Object.defineProperty(P_0, "__esModule", {
        value: !0
    });
    class T_0 extends Error {
        constructor(A, B = "warn") {
            super(A);
            this.message = A, this.name = new.target.prototype.constructor.name, Object.setPrototypeOf(this, new.target.prototype), this.logLevel = B
        }
    }
    P_0.SentryError = T_0
});
var pH = E((v_0) => {
    Object.defineProperty(v_0, "__esModule", {
        value: !0
    });
    var $09 = Fd1(),
        q09 = rq(),
        Nl = lH(),
        N09 = tU(),
        S_0 = N21();

    function L09(A, B, Q) {
        if (!(B in A)) return;
        let Z = A[B],
            D = Q(Z);
        if (typeof D === "function") __0(D, Z);
        A[B] = D
    }

    function k_0(A, B, Q) {
        try {
            Object.defineProperty(A, B, {
                value: Q,
                writable: !0,
                configurable: !0
            })
        } catch (Z) {
            q09.DEBUG_BUILD && N09.logger.log(`Failed to add non-enumerable property "${B}" to object`, A)
        }
    }

    function __0(A, B) {
        try {
            let Q = B.prototype || {};
            A.prototype = B.prototype = Q, k_0(A, "__sentry_original__", B)
        } catch (Q) {}
    }

    function M09(A) {
        return A.__sentry_original__
    }

    function R09(A) {
        return Object.keys(A).map((B) => `${encodeURIComponent(B)}=${encodeURIComponent(A[B])}`).join("&")
    }

    function x_0(A) {
        if (Nl.isError(A)) return {
            message: A.message,
            name: A.name,
            stack: A.stack,
            ...y_0(A)
        };
        else if (Nl.isEvent(A)) {
            let B = {
                type: A.type,
                target: j_0(A.target),
                currentTarget: j_0(A.currentTarget),
                ...y_0(A)
            };
            if (typeof CustomEvent !== "undefined" && Nl.isInstanceOf(A, CustomEvent)) B.detail = A.detail;
            return B
        } else return A
    }

    function j_0(A) {
        try {
            return Nl.isElement(A) ? $09.htmlTreeAsString(A) : Object.prototype.toString.call(A)
        } catch (B) {
            return "<unknown>"
        }
    }

    function y_0(A) {
        if (typeof A === "object" && A !== null) {
            let B = {};
            for (let Q in A)
                if (Object.prototype.hasOwnProperty.call(A, Q)) B[Q] = A[Q];
            return B
        } else return {}
    }

    function O09(A, B = 40) {
        let Q = Object.keys(x_0(A));
        if (Q.sort(), !Q.length) return "[object has no keys]";
        if (Q[0].length >= B) return S_0.truncate(Q[0], B);
        for (let Z = Q.length; Z > 0; Z--) {
            let D = Q.slice(0, Z).join(", ");
            if (D.length > B) continue;
            if (Z === Q.length) return D;
            return S_0.truncate(D, B)
        }
        return ""
    }

    function T09(A) {
        return Vd1(A, new Map)
    }

    function Vd1(A, B) {
        if (P09(A)) {
            let Q = B.get(A);
            if (Q !== void 0) return Q;
            let Z = {};
            B.set(A, Z);
            for (let D of Object.keys(A))
                if (typeof A[D] !== "undefined") Z[D] = Vd1(A[D], B);
            return Z
        }
        if (Array.isArray(A)) {
            let Q = B.get(A);
            if (Q !== void 0) return Q;
            let Z = [];
            return B.set(A, Z), A.forEach((D) => {
                Z.push(Vd1(D, B))
            }), Z
        }
        return A
    }

    function P09(A) {
        if (!Nl.isPlainObject(A)) return !1;
        try {
            let B = Object.getPrototypeOf(A).constructor.name;
            return !B || B === "Object"
        } catch (B) {
            return !0
        }
    }

    function S09(A) {
        let B;
        switch (!0) {
            case (A === void 0 || A === null):
                B = new String(A);
                break;
            case (typeof A === "symbol" || typeof A === "bigint"):
                B = Object(A);
                break;
            case Nl.isPrimitive(A):
                B = new A.constructor(A);
                break;
            default:
                B = A;
                break
        }
        return B
    }
    v_0.addNonEnumerableProperty = k_0;
    v_0.convertToPlainObject = x_0;
    v_0.dropUndefinedKeys = T09;
    v_0.extractExceptionKeysForMessage = O09;
    v_0.fill = L09;
    v_0.getOriginalFunction = M09;
    v_0.markFunctionWrapped = __0;
    v_0.objectify = S09;
    v_0.urlEncode = R09
});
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
var tW1 = E((l_0) => {
    Object.defineProperty(l_0, "__esModule", {
        value: !0
    });
    var u_0 = oW1(),
        m_0 = 50,
        h_0 = /\(error: (.*)\)/,
        g_0 = /captureMessage|captureException/;

    function d_0(...A) {
        let B = A.sort((Q, Z) => Q[0] - Z[0]).map((Q) => Q[1]);
        return (Q, Z = 0) => {
            let D = [],
                G = Q.split(`
`);
            for (let F = Z; F < G.length; F++) {
                let I = G[F];
                if (I.length > 1024) continue;
                let Y = h_0.test(I) ? I.replace(h_0, "$1") : I;
                if (Y.match(/\S*Error: /)) continue;
                for (let W of B) {
                    let J = W(Y);
                    if (J) {
                        D.push(J);
                        break
                    }
                }
                if (D.length >= m_0) break
            }
            return c_0(D)
        }
    }

    function d09(A) {
        if (Array.isArray(A)) return d_0(...A);
        return A
    }

    function c_0(A) {
        if (!A.length) return [];
        let B = Array.from(A);
        if (/sentryWrapped/.test(B[B.length - 1].function || "")) B.pop();
        if (B.reverse(), g_0.test(B[B.length - 1].function || "")) {
            if (B.pop(), g_0.test(B[B.length - 1].function || "")) B.pop()
        }
        return B.slice(0, m_0).map((Q) => ({
            ...Q,
            filename: Q.filename || B[B.length - 1].filename,
            function: Q.function || "?"
        }))
    }
    var Kd1 = "<anonymous>";

    function c09(A) {
        try {
            if (!A || typeof A !== "function") return Kd1;
            return A.name || Kd1
        } catch (B) {
            return Kd1
        }
    }

    function l09(A) {
        return [90, u_0.node(A)]
    }
    l_0.filenameIsInApp = u_0.filenameIsInApp;
    l_0.createStackParser = d_0;
    l_0.getFunctionName = c09;
    l_0.nodeStackLineParser = l09;
    l_0.stackParserFromStackParserOptions = d09;
    l_0.stripSentryFramesAndReverse = c_0
});
var YO = E((i_0) => {
    Object.defineProperty(i_0, "__esModule", {
        value: !0
    });
    var o09 = rq(),
        t09 = tU(),
        e09 = tW1(),
        Ll = {},
        p_0 = {};

    function AA9(A, B) {
        Ll[A] = Ll[A] || [], Ll[A].push(B)
    }

    function BA9() {
        Object.keys(Ll).forEach((A) => {
            Ll[A] = void 0
        })
    }

    function QA9(A, B) {
        if (!p_0[A]) B(), p_0[A] = !0
    }

    function ZA9(A, B) {
        let Q = A && Ll[A];
        if (!Q) return;
        for (let Z of Q) try {
            Z(B)
        } catch (D) {
            o09.DEBUG_BUILD && t09.logger.error(`Error while triggering instrumentation handler.
Type: ${A}
Name: ${e09.getFunctionName(Z)}
Error:`, D)
        }
    }
    i_0.addHandler = AA9;
    i_0.maybeInstrument = QA9;
    i_0.resetInstrumentationHandlers = BA9;
    i_0.triggerHandlers = ZA9
});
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
var M21 = E((s_0) => {
    Object.defineProperty(s_0, "__esModule", {
        value: !0
    });
    var VA9 = pH(),
        Ed1 = N21(),
        KA9 = _W();

    function CA9() {
        let A = KA9.GLOBAL_OBJ,
            B = A.crypto || A.msCrypto,
            Q = () => Math.random() * 16;
        try {
            if (B && B.randomUUID) return B.randomUUID().replace(/-/g, "");
            if (B && B.getRandomValues) Q = () => {
                let Z = new Uint8Array(1);
                return B.getRandomValues(Z), Z[0]
            }
        } catch (Z) {}
        return ([1e7] + 1000 + 4000 + 8000 + 100000000000).replace(/[018]/g, (Z) => (Z ^ (Q() & 15) >> Z / 4).toString(16))
    }

    function a_0(A) {
        return A.exception && A.exception.values ? A.exception.values[0] : void 0
    }

    function HA9(A) {
        let {
            message: B,
            event_id: Q
        } = A;
        if (B) return B;
        let Z = a_0(A);
        if (Z) {
            if (Z.type && Z.value) return `${Z.type}: ${Z.value}`;
            return Z.type || Z.value || Q || "<unknown>"
        }
        return Q || "<unknown>"
    }

    function zA9(A, B, Q) {
        let Z = A.exception = A.exception || {},
            D = Z.values = Z.values || [],
            G = D[0] = D[0] || {};
        if (!G.value) G.value = B || "";
        if (!G.type) G.type = Q || "Error"
    }

    function EA9(A, B) {
        let Q = a_0(A);
        if (!Q) return;
        let Z = {
                type: "generic",
                handled: !0
            },
            D = Q.mechanism;
        if (Q.mechanism = {
                ...Z,
                ...D,
                ...B
            }, B && "data" in B) {
            let G = {
                ...D && D.data,
                ...B.data
            };
            Q.mechanism.data = G
        }
    }
    var UA9 = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;

    function wA9(A) {
        let B = A.match(UA9) || [],
            Q = parseInt(B[1], 10),
            Z = parseInt(B[2], 10),
            D = parseInt(B[3], 10);
        return {
            buildmetadata: B[5],
            major: isNaN(Q) ? void 0 : Q,
            minor: isNaN(Z) ? void 0 : Z,
            patch: isNaN(D) ? void 0 : D,
            prerelease: B[4]
        }
    }

    function $A9(A, B, Q = 5) {
        if (B.lineno === void 0) return;
        let Z = A.length,
            D = Math.max(Math.min(Z - 1, B.lineno - 1), 0);
        B.pre_context = A.slice(Math.max(0, D - Q), D).map((G) => Ed1.snipLine(G, 0)), B.context_line = Ed1.snipLine(A[Math.min(Z - 1, D)], B.colno || 0), B.post_context = A.slice(Math.min(D + 1, Z), D + 1 + Q).map((G) => Ed1.snipLine(G, 0))
    }

    function qA9(A) {
        if (A && A.__sentry_captured__) return !0;
        try {
            VA9.addNonEnumerableProperty(A, "__sentry_captured__", !0)
        } catch (B) {}
        return !1
    }

    function NA9(A) {
        return Array.isArray(A) ? A : [A]
    }
    s_0.addContextToFrame = $A9;
    s_0.addExceptionMechanism = EA9;
    s_0.addExceptionTypeValue = zA9;
    s_0.arrayify = NA9;
    s_0.checkOrSetAlreadyCaught = qA9;
    s_0.getEventDescription = HA9;
    s_0.parseSemver = wA9;
    s_0.uuid4 = CA9
});
var qd1 = E((e_0) => {
    Object.defineProperty(e_0, "__esModule", {
        value: !0
    });
    var yA9 = M21(),
        AJ1 = pH(),
        kA9 = _W(),
        Ud1 = YO(),
        Ml = kA9.GLOBAL_OBJ,
        _A9 = 1000,
        r_0, wd1, $d1;

    function xA9(A) {
        Ud1.addHandler("dom", A), Ud1.maybeInstrument("dom", t_0)
    }

    function t_0() {
        if (!Ml.document) return;
        let A = Ud1.triggerHandlers.bind(null, "dom"),
            B = o_0(A, !0);
        Ml.document.addEventListener("click", B, !1), Ml.document.addEventListener("keypress", B, !1), ["EventTarget", "Node"].forEach((Q) => {
            let Z = Ml[Q] && Ml[Q].prototype;
            if (!Z || !Z.hasOwnProperty || !Z.hasOwnProperty("addEventListener")) return;
            AJ1.fill(Z, "addEventListener", function(D) {
                return function(G, F, I) {
                    if (G === "click" || G == "keypress") try {
                        let Y = this,
                            W = Y.__sentry_instrumentation_handlers__ = Y.__sentry_instrumentation_handlers__ || {},
                            J = W[G] = W[G] || {
                                refCount: 0
                            };
                        if (!J.handler) {
                            let X = o_0(A);
                            J.handler = X, D.call(this, G, X, I)
                        }
                        J.refCount++
                    } catch (Y) {}
                    return D.call(this, G, F, I)
                }
            }), AJ1.fill(Z, "removeEventListener", function(D) {
                return function(G, F, I) {
                    if (G === "click" || G == "keypress") try {
                        let Y = this,
                            W = Y.__sentry_instrumentation_handlers__ || {},
                            J = W[G];
                        if (J) {
                            if (J.refCount--, J.refCount <= 0) D.call(this, G, J.handler, I), J.handler = void 0, delete W[G];
                            if (Object.keys(W).length === 0) delete Y.__sentry_instrumentation_handlers__
                        }
                    } catch (Y) {}
                    return D.call(this, G, F, I)
                }
            })
        })
    }

    function vA9(A) {
        if (A.type !== wd1) return !1;
        try {
            if (!A.target || A.target._sentryId !== $d1) return !1
        } catch (B) {}
        return !0
    }

    function bA9(A, B) {
        if (A !== "keypress") return !1;
        if (!B || !B.tagName) return !0;
        if (B.tagName === "INPUT" || B.tagName === "TEXTAREA" || B.isContentEditable) return !1;
        return !0
    }

    function o_0(A, B = !1) {
        return (Q) => {
            if (!Q || Q._sentryCaptured) return;
            let Z = fA9(Q);
            if (bA9(Q.type, Z)) return;
            if (AJ1.addNonEnumerableProperty(Q, "_sentryCaptured", !0), Z && !Z._sentryId) AJ1.addNonEnumerableProperty(Z, "_sentryId", yA9.uuid4());
            let D = Q.type === "keypress" ? "input" : Q.type;
            if (!vA9(Q)) A({
                event: Q,
                name: D,
                global: B
            }), wd1 = Q.type, $d1 = Z ? Z._sentryId : void 0;
            clearTimeout(r_0), r_0 = Ml.setTimeout(() => {
                $d1 = void 0, wd1 = void 0
            }, _A9)
        }
    }

    function fA9(A) {
        try {
            return A.target
        } catch (B) {
            return null
        }
    }
    e_0.addClickKeypressInstrumentationHandler = xA9;
    e_0.instrumentDOM = t_0
});
var Md1 = E((Ax0) => {
    Object.defineProperty(Ax0, "__esModule", {
        value: !0
    });
    var uA9 = rq(),
        mA9 = tU(),
        dA9 = _W(),
        BJ1 = dA9.getGlobalObject();

    function cA9() {
        try {
            return new ErrorEvent(""), !0
        } catch (A) {
            return !1
        }
    }

    function lA9() {
        try {
            return new DOMError(""), !0
        } catch (A) {
            return !1
        }
    }

    function pA9() {
        try {
            return new DOMException(""), !0
        } catch (A) {
            return !1
        }
    }

    function Ld1() {
        if (!("fetch" in BJ1)) return !1;
        try {
            return new Request("http://www.example.com"), !0
        } catch (A) {
            return !1
        }
    }

    function Nd1(A) {
        return A && /^function fetch\(\)\s+\{\s+\[native code\]\s+\}$/.test(A.toString())
    }

    function iA9() {
        if (typeof EdgeRuntime === "string") return !0;
        if (!Ld1()) return !1;
        if (Nd1(BJ1.fetch)) return !0;
        let A = !1,
            B = BJ1.document;
        if (B && typeof B.createElement === "function") try {
            let Q = B.createElement("iframe");
            if (Q.hidden = !0, B.head.appendChild(Q), Q.contentWindow && Q.contentWindow.fetch) A = Nd1(Q.contentWindow.fetch);
            B.head.removeChild(Q)
        } catch (Q) {
            uA9.DEBUG_BUILD && mA9.logger.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", Q)
        }
        return A
    }

    function nA9() {
        return "ReportingObserver" in BJ1
    }

    function aA9() {
        if (!Ld1()) return !1;
        try {
            return new Request("_", {
                referrerPolicy: "origin"
            }), !0
        } catch (A) {
            return !1
        }
    }
    Ax0.isNativeFetch = Nd1;
    Ax0.supportsDOMError = lA9;
    Ax0.supportsDOMException = pA9;
    Ax0.supportsErrorEvent = cA9;
    Ax0.supportsFetch = Ld1;
    Ax0.supportsNativeFetch = iA9;
    Ax0.supportsReferrerPolicy = aA9;
    Ax0.supportsReportingObserver = nA9
});
var Od1 = E((Dx0) => {
    Object.defineProperty(Dx0, "__esModule", {
        value: !0
    });
    var Z29 = pH(),
        D29 = Md1(),
        Bx0 = _W(),
        R21 = YO();

    function G29(A) {
        R21.addHandler("fetch", A), R21.maybeInstrument("fetch", F29)
    }

    function F29() {
        if (!D29.supportsNativeFetch()) return;
        Z29.fill(Bx0.GLOBAL_OBJ, "fetch", function(A) {
            return function(...B) {
                let {
                    method: Q,
                    url: Z
                } = Zx0(B), D = {
                    args: B,
                    fetchData: {
                        method: Q,
                        url: Z
                    },
                    startTimestamp: Date.now()
                };
                return R21.triggerHandlers("fetch", {
                    ...D
                }), A.apply(Bx0.GLOBAL_OBJ, B).then((G) => {
                    let F = {
                        ...D,
                        endTimestamp: Date.now(),
                        response: G
                    };
                    return R21.triggerHandlers("fetch", F), G
                }, (G) => {
                    let F = {
                        ...D,
                        endTimestamp: Date.now(),
                        error: G
                    };
                    throw R21.triggerHandlers("fetch", F), G
                })
            }
        })
    }

    function Rd1(A, B) {
        return !!A && typeof A === "object" && !!A[B]
    }

    function Qx0(A) {
        if (typeof A === "string") return A;
        if (!A) return "";
        if (Rd1(A, "url")) return A.url;
        if (A.toString) return A.toString();
        return ""
    }

    function Zx0(A) {
        if (A.length === 0) return {
            method: "GET",
            url: ""
        };
        if (A.length === 2) {
            let [Q, Z] = A;
            return {
                url: Qx0(Q),
                method: Rd1(Z, "method") ? String(Z.method).toUpperCase() : "GET"
            }
        }
        let B = A[0];
        return {
            url: Qx0(B),
            method: Rd1(B, "method") ? String(B.method).toUpperCase() : "GET"
        }
    }
    Dx0.addFetchInstrumentationHandler = G29;
    Dx0.parseFetchArgs = Zx0
});
var Sd1 = E((Gx0) => {
    Object.defineProperty(Gx0, "__esModule", {
        value: !0
    });
    var Td1 = _W(),
        Pd1 = YO(),
        QJ1 = null;

    function W29(A) {
        Pd1.addHandler("error", A), Pd1.maybeInstrument("error", J29)
    }

    function J29() {
        QJ1 = Td1.GLOBAL_OBJ.onerror, Td1.GLOBAL_OBJ.onerror = function(A, B, Q, Z, D) {
            let G = {
                column: Z,
                error: D,
                line: Q,
                msg: A,
                url: B
            };
            if (Pd1.triggerHandlers("error", G), QJ1 && !QJ1.__SENTRY_LOADER__) return QJ1.apply(this, arguments);
            return !1
        }, Td1.GLOBAL_OBJ.onerror.__SENTRY_INSTRUMENTED__ = !0
    }
    Gx0.addGlobalErrorInstrumentationHandler = W29
});
var kd1 = E((Fx0) => {
    Object.defineProperty(Fx0, "__esModule", {
        value: !0
    });
    var jd1 = _W(),
        yd1 = YO(),
        ZJ1 = null;

    function V29(A) {
        yd1.addHandler("unhandledrejection", A), yd1.maybeInstrument("unhandledrejection", K29)
    }

    function K29() {
        ZJ1 = jd1.GLOBAL_OBJ.onunhandledrejection, jd1.GLOBAL_OBJ.onunhandledrejection = function(A) {
            let B = A;
            if (yd1.triggerHandlers("unhandledrejection", B), ZJ1 && !ZJ1.__SENTRY_LOADER__) return ZJ1.apply(this, arguments);
            return !0
        }, jd1.GLOBAL_OBJ.onunhandledrejection.__SENTRY_INSTRUMENTED__ = !0
    }
    Fx0.addGlobalUnhandledRejectionInstrumentationHandler = V29
});
var _d1 = E((Ix0) => {
    Object.defineProperty(Ix0, "__esModule", {
        value: !0
    });
    var H29 = _W(),
        DJ1 = H29.getGlobalObject();

    function z29() {
        let A = DJ1.chrome,
            B = A && A.app && A.app.runtime,
            Q = "history" in DJ1 && !!DJ1.history.pushState && !!DJ1.history.replaceState;
        return !B && Q
    }
    Ix0.supportsHistory = z29
});
var xd1 = E((Wx0) => {
    Object.defineProperty(Wx0, "__esModule", {
        value: !0
    });
    var Yx0 = pH();
    rq();
    tU();
    var U29 = _W(),
        w29 = _d1(),
        FJ1 = YO(),
        O21 = U29.GLOBAL_OBJ,
        GJ1;

    function $29(A) {
        FJ1.addHandler("history", A), FJ1.maybeInstrument("history", q29)
    }

    function q29() {
        if (!w29.supportsHistory()) return;
        let A = O21.onpopstate;
        O21.onpopstate = function(...Q) {
            let Z = O21.location.href,
                D = GJ1;
            GJ1 = Z;
            let G = {
                from: D,
                to: Z
            };
            if (FJ1.triggerHandlers("history", G), A) try {
                return A.apply(this, Q)
            } catch (F) {}
        };

        function B(Q) {
            return function(...Z) {
                let D = Z.length > 2 ? Z[2] : void 0;
                if (D) {
                    let G = GJ1,
                        F = String(D);
                    GJ1 = F;
                    let I = {
                        from: G,
                        to: F
                    };
                    FJ1.triggerHandlers("history", I)
                }
                return Q.apply(this, Z)
            }
        }
        Yx0.fill(O21.history, "pushState", B), Yx0.fill(O21.history, "replaceState", B)
    }
    Wx0.addHistoryInstrumentationHandler = $29
});
var vd1 = E((Xx0) => {
    Object.defineProperty(Xx0, "__esModule", {
        value: !0
    });
    var YJ1 = lH(),
        IJ1 = pH(),
        L29 = _W(),
        WJ1 = YO(),
        M29 = L29.GLOBAL_OBJ,
        T21 = "__sentry_xhr_v3__";

    function R29(A) {
        WJ1.addHandler("xhr", A), WJ1.maybeInstrument("xhr", Jx0)
    }

    function Jx0() {
        if (!M29.XMLHttpRequest) return;
        let A = XMLHttpRequest.prototype;
        IJ1.fill(A, "open", function(B) {
            return function(...Q) {
                let Z = Date.now(),
                    D = YJ1.isString(Q[0]) ? Q[0].toUpperCase() : void 0,
                    G = O29(Q[1]);
                if (!D || !G) return B.apply(this, Q);
                if (this[T21] = {
                        method: D,
                        url: G,
                        request_headers: {}
                    }, D === "POST" && G.match(/sentry_key/)) this.__sentry_own_request__ = !0;
                let F = () => {
                    let I = this[T21];
                    if (!I) return;
                    if (this.readyState === 4) {
                        try {
                            I.status_code = this.status
                        } catch (W) {}
                        let Y = {
                            args: [D, G],
                            endTimestamp: Date.now(),
                            startTimestamp: Z,
                            xhr: this
                        };
                        WJ1.triggerHandlers("xhr", Y)
                    }
                };
                if ("onreadystatechange" in this && typeof this.onreadystatechange === "function") IJ1.fill(this, "onreadystatechange", function(I) {
                    return function(...Y) {
                        return F(), I.apply(this, Y)
                    }
                });
                else this.addEventListener("readystatechange", F);
                return IJ1.fill(this, "setRequestHeader", function(I) {
                    return function(...Y) {
                        let [W, J] = Y, X = this[T21];
                        if (X && YJ1.isString(W) && YJ1.isString(J)) X.request_headers[W.toLowerCase()] = J;
                        return I.apply(this, Y)
                    }
                }), B.apply(this, Q)
            }
        }), IJ1.fill(A, "send", function(B) {
            return function(...Q) {
                let Z = this[T21];
                if (!Z) return B.apply(this, Q);
                if (Q[0] !== void 0) Z.body = Q[0];
                let D = {
                    args: [Z.method, Z.url],
                    startTimestamp: Date.now(),
                    xhr: this
                };
                return WJ1.triggerHandlers("xhr", D), B.apply(this, Q)
            }
        })
    }

    function O29(A) {
        if (YJ1.isString(A)) return A;
        try {
            return A.toString()
        } catch (B) {}
        return
    }
    Xx0.SENTRY_XHR_DATA_KEY = T21;
    Xx0.addXhrInstrumentationHandler = R29;
    Xx0.instrumentXHR = Jx0
});
var wx0 = E((Ux0) => {
    Object.defineProperty(Ux0, "__esModule", {
        value: !0
    });
    var j29 = rq(),
        y29 = tU(),
        Vx0 = zd1(),
        Kx0 = qd1(),
        Cx0 = Od1(),
        Hx0 = Sd1(),
        zx0 = kd1(),
        Ex0 = xd1(),
        bd1 = vd1();

    function k29(A, B) {
        switch (A) {
            case "console":
                return Vx0.addConsoleInstrumentationHandler(B);
            case "dom":
                return Kx0.addClickKeypressInstrumentationHandler(B);
            case "xhr":
                return bd1.addXhrInstrumentationHandler(B);
            case "fetch":
                return Cx0.addFetchInstrumentationHandler(B);
            case "history":
                return Ex0.addHistoryInstrumentationHandler(B);
            case "error":
                return Hx0.addGlobalErrorInstrumentationHandler(B);
            case "unhandledrejection":
                return zx0.addGlobalUnhandledRejectionInstrumentationHandler(B);
            default:
                j29.DEBUG_BUILD && y29.logger.warn("unknown instrumentation type:", A)
        }
    }
    Ux0.addConsoleInstrumentationHandler = Vx0.addConsoleInstrumentationHandler;
    Ux0.addClickKeypressInstrumentationHandler = Kx0.addClickKeypressInstrumentationHandler;
    Ux0.addFetchInstrumentationHandler = Cx0.addFetchInstrumentationHandler;
    Ux0.addGlobalErrorInstrumentationHandler = Hx0.addGlobalErrorInstrumentationHandler;
    Ux0.addGlobalUnhandledRejectionInstrumentationHandler = zx0.addGlobalUnhandledRejectionInstrumentationHandler;
    Ux0.addHistoryInstrumentationHandler = Ex0.addHistoryInstrumentationHandler;
    Ux0.SENTRY_XHR_DATA_KEY = bd1.SENTRY_XHR_DATA_KEY;
    Ux0.addXhrInstrumentationHandler = bd1.addXhrInstrumentationHandler;
    Ux0.addInstrumentationHandler = k29
});
var fd1 = E(($x0) => {
    Object.defineProperty($x0, "__esModule", {
        value: !0
    });

    function d29() {
        return typeof __SENTRY_BROWSER_BUNDLE__ !== "undefined" && !!__SENTRY_BROWSER_BUNDLE__
    }

    function c29() {
        return "npm"
    }
    $x0.getSDKSource = c29;
    $x0.isBrowserBundle = d29
});
var hd1 = E((qx0, XJ1) => {
    Object.defineProperty(qx0, "__esModule", {
        value: !0
    });
    var i29 = fd1();

    function n29() {
        return !i29.isBrowserBundle() && Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]"
    }

    function JJ1(A, B) {
        return A.require(B)
    }

    function a29(A) {
        let B;
        try {
            B = JJ1(XJ1, A)
        } catch (Q) {}
        try {
            let {
                cwd: Q
            } = JJ1(XJ1, "process");
            B = JJ1(XJ1, `${Q()}/node_modules/${A}`)
        } catch (Q) {}
        return B
    }
    qx0.dynamicRequire = JJ1;
    qx0.isNodeEnv = n29;
    qx0.loadModule = a29
});
var Mx0 = E((Lx0) => {
    Object.defineProperty(Lx0, "__esModule", {
        value: !0
    });
    var t29 = hd1(),
        Nx0 = _W();

    function e29() {
        return typeof window !== "undefined" && (!t29.isNodeEnv() || AB9())
    }

    function AB9() {
        return Nx0.GLOBAL_OBJ.process !== void 0 && Nx0.GLOBAL_OBJ.process.type === "renderer"
    }
    Lx0.isBrowser = e29
});
var gd1 = E((Rx0) => {
    Object.defineProperty(Rx0, "__esModule", {
        value: !0
    });

    function QB9() {
        let A = typeof WeakSet === "function",
            B = A ? new WeakSet : [];

        function Q(D) {
            if (A) {
                if (B.has(D)) return !0;
                return B.add(D), !1
            }
            for (let G = 0; G < B.length; G++)
                if (B[G] === D) return !0;
            return B.push(D), !1
        }

        function Z(D) {
            if (A) B.delete(D);
            else
                for (let G = 0; G < B.length; G++)
                    if (B[G] === D) {
                        B.splice(G, 1);
                        break
                    }
        }
        return [Q, Z]
    }
    Rx0.memoBuilder = QB9
});
var P21 = E((Px0) => {
    Object.defineProperty(Px0, "__esModule", {
        value: !0
    });
    var ud1 = lH(),
        DB9 = gd1(),
        GB9 = pH(),
        FB9 = tW1();

    function Ox0(A, B = 100, Q = 1 / 0) {
        try {
            return VJ1("", A, B, Q)
        } catch (Z) {
            return {
                ERROR: `**non-serializable** (${Z})`
            }
        }
    }

    function Tx0(A, B = 3, Q = 102400) {
        let Z = Ox0(A, B);
        if (JB9(Z) > Q) return Tx0(A, B - 1, Q);
        return Z
    }

    function VJ1(A, B, Q = 1 / 0, Z = 1 / 0, D = DB9.memoBuilder()) {
        let [G, F] = D;
        if (B == null || ["number", "boolean", "string"].includes(typeof B) && !ud1.isNaN(B)) return B;
        let I = IB9(A, B);
        if (!I.startsWith("[object ")) return I;
        if (B.__sentry_skip_normalization__) return B;
        let Y = typeof B.__sentry_override_normalization_depth__ === "number" ? B.__sentry_override_normalization_depth__ : Q;
        if (Y === 0) return I.replace("object ", "");
        if (G(B)) return "[Circular ~]";
        let W = B;
        if (W && typeof W.toJSON === "function") try {
            let K = W.toJSON();
            return VJ1("", K, Y - 1, Z, D)
        } catch (K) {}
        let J = Array.isArray(B) ? [] : {},
            X = 0,
            V = GB9.convertToPlainObject(B);
        for (let K in V) {
            if (!Object.prototype.hasOwnProperty.call(V, K)) continue;
            if (X >= Z) {
                J[K] = "[MaxProperties ~]";
                break
            }
            let C = V[K];
            J[K] = VJ1(K, C, Y - 1, Z, D), X++
        }
        return F(B), J
    }

    function IB9(A, B) {
        try {
            if (A === "domain" && B && typeof B === "object" && B._events) return "[Domain]";
            if (A === "domainEmitter") return "[DomainEmitter]";
            if (typeof global !== "undefined" && B === global) return "[Global]";
            if (typeof window !== "undefined" && B === window) return "[Window]";
            if (typeof document !== "undefined" && B === document) return "[Document]";
            if (ud1.isVueViewModel(B)) return "[VueViewModel]";
            if (ud1.isSyntheticEvent(B)) return "[SyntheticEvent]";
            if (typeof B === "number" && B !== B) return "[NaN]";
            if (typeof B === "function") return `[Function: ${FB9.getFunctionName(B)}]`;
            if (typeof B === "symbol") return `[${String(B)}]`;
            if (typeof B === "bigint") return `[BigInt: ${String(B)}]`;
            let Q = YB9(B);
            if (/^HTML(\w*)Element$/.test(Q)) return `[HTMLElement: ${Q}]`;
            return `[object ${Q}]`
        } catch (Q) {
            return `**non-serializable** (${Q})`
        }
    }

    function YB9(A) {
        let B = Object.getPrototypeOf(A);
        return B ? B.constructor.name : "null prototype"
    }

    function WB9(A) {
        return ~-encodeURI(A).split(/%..|./).length
    }

    function JB9(A) {
        return WB9(JSON.stringify(A))
    }

    function XB9(A, B) {
        let Q = B.replace(/\\/g, "/").replace(/[|\\{}()[\]^$+*?.]/g, "\\$&"),
            Z = A;
        try {
            Z = decodeURI(A)
        } catch (D) {}
        return Z.replace(/\\/g, "/").replace(/webpack:\/?/g, "").replace(new RegExp(`(file://)?/*${Q}/*`, "ig"), "app:///")
    }
    Px0.normalize = Ox0;
    Px0.normalizeToSize = Tx0;
    Px0.normalizeUrlToBase = XB9;
    Px0.walk = VJ1
});
var vx0 = E((xx0) => {
    Object.defineProperty(xx0, "__esModule", {
        value: !0
    });

    function jx0(A, B) {
        let Q = 0;
        for (let Z = A.length - 1; Z >= 0; Z--) {
            let D = A[Z];
            if (D === ".") A.splice(Z, 1);
            else if (D === "..") A.splice(Z, 1), Q++;
            else if (Q) A.splice(Z, 1), Q--
        }
        if (B)
            for (; Q--; Q) A.unshift("..");
        return A
    }
    var zB9 = /^(\S+:\\|\/?)([\s\S]*?)((?:\.{1,2}|[^/\\]+?|)(\.[^./\\]*|))(?:[/\\]*)$/;

    function yx0(A) {
        let B = A.length > 1024 ? `<truncated>${A.slice(-1024)}` : A,
            Q = zB9.exec(B);
        return Q ? Q.slice(1) : []
    }

    function md1(...A) {
        let B = "",
            Q = !1;
        for (let Z = A.length - 1; Z >= -1 && !Q; Z--) {
            let D = Z >= 0 ? A[Z] : "/";
            if (!D) continue;
            B = `${D}/${B}`, Q = D.charAt(0) === "/"
        }
        return B = jx0(B.split("/").filter((Z) => !!Z), !Q).join("/"), (Q ? "/" : "") + B || "."
    }

    function Sx0(A) {
        let B = 0;
        for (; B < A.length; B++)
            if (A[B] !== "") break;
        let Q = A.length - 1;
        for (; Q >= 0; Q--)
            if (A[Q] !== "") break;
        if (B > Q) return [];
        return A.slice(B, Q - B + 1)
    }

    function EB9(A, B) {
        A = md1(A).slice(1), B = md1(B).slice(1);
        let Q = Sx0(A.split("/")),
            Z = Sx0(B.split("/")),
            D = Math.min(Q.length, Z.length),
            G = D;
        for (let I = 0; I < D; I++)
            if (Q[I] !== Z[I]) {
                G = I;
                break
            } let F = [];
        for (let I = G; I < Q.length; I++) F.push("..");
        return F = F.concat(Z.slice(G)), F.join("/")
    }

    function kx0(A) {
        let B = _x0(A),
            Q = A.slice(-1) === "/",
            Z = jx0(A.split("/").filter((D) => !!D), !B).join("/");
        if (!Z && !B) Z = ".";
        if (Z && Q) Z += "/";
        return (B ? "/" : "") + Z
    }

    function _x0(A) {
        return A.charAt(0) === "/"
    }

    function UB9(...A) {
        return kx0(A.join("/"))
    }

    function wB9(A) {
        let B = yx0(A),
            Q = B[0],
            Z = B[1];
        if (!Q && !Z) return ".";
        if (Z) Z = Z.slice(0, Z.length - 1);
        return Q + Z
    }

    function $B9(A, B) {
        let Q = yx0(A)[2];
        if (B && Q.slice(B.length * -1) === B) Q = Q.slice(0, Q.length - B.length);
        return Q
    }
    xx0.basename = $B9;
    xx0.dirname = wB9;
    xx0.isAbsolute = _x0;
    xx0.join = UB9;
    xx0.normalizePath = kx0;
    xx0.relative = EB9;
    xx0.resolve = md1
});
var dd1 = E((bx0) => {
    Object.defineProperty(bx0, "__esModule", {
        value: !0
    });
    var PB9 = lH(),
        WO;
    (function(A) {
        A[A.PENDING = 0] = "PENDING";
        let Q = 1;
        A[A.RESOLVED = Q] = "RESOLVED";
        let Z = 2;
        A[A.REJECTED = Z] = "REJECTED"
    })(WO || (WO = {}));

    function SB9(A) {
        return new oq((B) => {
            B(A)
        })
    }

    function jB9(A) {
        return new oq((B, Q) => {
            Q(A)
        })
    }
    class oq {
        constructor(A) {
            oq.prototype.__init.call(this), oq.prototype.__init2.call(this), oq.prototype.__init3.call(this), oq.prototype.__init4.call(this), this._state = WO.PENDING, this._handlers = [];
            try {
                A(this._resolve, this._reject)
            } catch (B) {
                this._reject(B)
            }
        }
        then(A, B) {
            return new oq((Q, Z) => {
                this._handlers.push([!1, (D) => {
                    if (!A) Q(D);
                    else try {
                        Q(A(D))
                    } catch (G) {
                        Z(G)
                    }
                }, (D) => {
                    if (!B) Z(D);
                    else try {
                        Q(B(D))
                    } catch (G) {
                        Z(G)
                    }
                }]), this._executeHandlers()
            })
        } catch (A) {
            return this.then((B) => B, A)
        } finally(A) {
            return new oq((B, Q) => {
                let Z, D;
                return this.then((G) => {
                    if (D = !1, Z = G, A) A()
                }, (G) => {
                    if (D = !0, Z = G, A) A()
                }).then(() => {
                    if (D) {
                        Q(Z);
                        return
                    }
                    B(Z)
                })
            })
        }
        __init() {
            this._resolve = (A) => {
                this._setResult(WO.RESOLVED, A)
            }
        }
        __init2() {
            this._reject = (A) => {
                this._setResult(WO.REJECTED, A)
            }
        }
        __init3() {
            this._setResult = (A, B) => {
                if (this._state !== WO.PENDING) return;
                if (PB9.isThenable(B)) {
                    B.then(this._resolve, this._reject);
                    return
                }
                this._state = A, this._value = B, this._executeHandlers()
            }
        }
        __init4() {
            this._executeHandlers = () => {
                if (this._state === WO.PENDING) return;
                let A = this._handlers.slice();
                this._handlers = [], A.forEach((B) => {
                    if (B[0]) return;
                    if (this._state === WO.RESOLVED) B[1](this._value);
                    if (this._state === WO.REJECTED) B[2](this._value);
                    B[0] = !0
                })
            }
        }
    }
    bx0.SyncPromise = oq;
    bx0.rejectedSyncPromise = jB9;
    bx0.resolvedSyncPromise = SB9
});
var hx0 = E((fx0) => {
    Object.defineProperty(fx0, "__esModule", {
        value: !0
    });
    var xB9 = Xd1(),
        cd1 = dd1();

    function vB9(A) {
        let B = [];

        function Q() {
            return A === void 0 || B.length < A
        }

        function Z(F) {
            return B.splice(B.indexOf(F), 1)[0]
        }

        function D(F) {
            if (!Q()) return cd1.rejectedSyncPromise(new xB9.SentryError("Not adding Promise because buffer limit was reached."));
            let I = F();
            if (B.indexOf(I) === -1) B.push(I);
            return I.then(() => Z(I)).then(null, () => Z(I).then(null, () => {})), I
        }

        function G(F) {
            return new cd1.SyncPromise((I, Y) => {
                let W = B.length;
                if (!W) return I(!0);
                let J = setTimeout(() => {
                    if (F && F > 0) I(!1)
                }, F);
                B.forEach((X) => {
                    cd1.resolvedSyncPromise(X).then(() => {
                        if (!--W) clearTimeout(J), I(!0)
                    }, Y)
                })
            })
        }
        return {
            $: B,
            add: D,
            drain: G
        }
    }
    fx0.makePromiseBuffer = vB9
});
var ux0 = E((gx0) => {
    Object.defineProperty(gx0, "__esModule", {
        value: !0
    });

    function fB9(A) {
        let B = {},
            Q = 0;
        while (Q < A.length) {
            let Z = A.indexOf("=", Q);
            if (Z === -1) break;
            let D = A.indexOf(";", Q);
            if (D === -1) D = A.length;
            else if (D < Z) {
                Q = A.lastIndexOf(";", Z - 1) + 1;
                continue
            }
            let G = A.slice(Q, Z).trim();
            if (B[G] === void 0) {
                let F = A.slice(Z + 1, D).trim();
                if (F.charCodeAt(0) === 34) F = F.slice(1, -1);
                try {
                    B[G] = F.indexOf("%") !== -1 ? decodeURIComponent(F) : F
                } catch (I) {
                    B[G] = F
                }
            }
            Q = D + 1
        }
        return B
    }
    gx0.parseCookie = fB9
});
var ld1 = E((mx0) => {
    Object.defineProperty(mx0, "__esModule", {
        value: !0
    });

    function gB9(A) {
        if (!A) return {};
        let B = A.match(/^(([^:/?#]+):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?$/);
        if (!B) return {};
        let Q = B[6] || "",
            Z = B[8] || "";
        return {
            host: B[4],
            path: B[5],
            protocol: B[2],
            search: Q,
            hash: Z,
            relative: B[5] + Q + Z
        }
    }

    function uB9(A) {
        return A.split(/[\?#]/, 1)[0]
    }

    function mB9(A) {
        return A.split(/\\?\//).filter((B) => B.length > 0 && B !== ",").length
    }

    function dB9(A) {
        let {
            protocol: B,
            host: Q,
            path: Z
        } = A, D = Q && Q.replace(/^.*@/, "[filtered]:[filtered]@").replace(/(:80)$/, "").replace(/(:443)$/, "") || "";
        return `${B?`${B}://`:""}${D}${Z}`
    }
    mx0.getNumberOfUrlSegments = mB9;
    mx0.getSanitizedUrlString = dB9;
    mx0.parseUrl = gB9;
    mx0.stripUrlQueryAndFragment = uB9
});
var nx0 = E((ix0) => {
    Object.defineProperty(ix0, "__esModule", {
        value: !0
    });
    var nB9 = ux0(),
        aB9 = rq(),
        dx0 = lH(),
        sB9 = tU(),
        rB9 = P21(),
        oB9 = ld1(),
        tB9 = {
            ip: !1,
            request: !0,
            transaction: !0,
            user: !0
        },
        eB9 = ["cookies", "data", "headers", "method", "query_string", "url"],
        cx0 = ["id", "username", "email"];

    function A99(A, B, Q) {
        if (!A) return;
        if (!A.metadata.source || A.metadata.source === "url") {
            let [Z, D] = KJ1(B, {
                path: !0,
                method: !0
            });
            A.updateName(Z), A.setMetadata({
                source: D
            })
        }
        if (A.setAttribute("url", B.originalUrl || B.url), B.baseUrl) A.setAttribute("baseUrl", B.baseUrl);
        A.setData("query", lx0(B, Q))
    }

    function KJ1(A, B = {}) {
        let Q = A.method && A.method.toUpperCase(),
            Z = "",
            D = "url";
        if (B.customRoute || A.route) Z = B.customRoute || `${A.baseUrl||""}${A.route&&A.route.path}`, D = "route";
        else if (A.originalUrl || A.url) Z = oB9.stripUrlQueryAndFragment(A.originalUrl || A.url || "");
        let G = "";
        if (B.method && Q) G += Q;
        if (B.method && B.path) G += " ";
        if (B.path && Z) G += Z;
        return [G, D]
    }

    function B99(A, B) {
        switch (B) {
            case "path":
                return KJ1(A, {
                    path: !0
                })[0];
            case "handler":
                return A.route && A.route.stack && A.route.stack[0] && A.route.stack[0].name || "<anonymous>";
            case "methodPath":
            default: {
                let Q = A._reconstructedRoute ? A._reconstructedRoute : void 0;
                return KJ1(A, {
                    path: !0,
                    method: !0,
                    customRoute: Q
                })[0]
            }
        }
    }

    function Q99(A, B) {
        let Q = {};
        return (Array.isArray(B) ? B : cx0).forEach((D) => {
            if (A && D in A) Q[D] = A[D]
        }), Q
    }

    function pd1(A, B) {
        let {
            include: Q = eB9,
            deps: Z
        } = B || {}, D = {}, G = A.headers || {}, F = A.method, I = G.host || A.hostname || A.host || "<no host>", Y = A.protocol === "https" || A.socket && A.socket.encrypted ? "https" : "http", W = A.originalUrl || A.url || "", J = W.startsWith(Y) ? W : `${Y}://${I}${W}`;
        return Q.forEach((X) => {
            switch (X) {
                case "headers": {
                    if (D.headers = G, !Q.includes("cookies")) delete D.headers.cookie;
                    break
                }
                case "method": {
                    D.method = F;
                    break
                }
                case "url": {
                    D.url = J;
                    break
                }
                case "cookies": {
                    D.cookies = A.cookies || G.cookie && nB9.parseCookie(G.cookie) || {};
                    break
                }
                case "query_string": {
                    D.query_string = lx0(A, Z);
                    break
                }
                case "data": {
                    if (F === "GET" || F === "HEAD") break;
                    if (A.body !== void 0) D.data = dx0.isString(A.body) ? A.body : JSON.stringify(rB9.normalize(A.body));
                    break
                }
                default:
                    if ({}.hasOwnProperty.call(A, X)) D[X] = A[X]
            }
        }), D
    }

    function Z99(A, B, Q) {
        let Z = {
            ...tB9,
            ...Q && Q.include
        };
        if (Z.request) {
            let D = Array.isArray(Z.request) ? pd1(B, {
                include: Z.request,
                deps: Q && Q.deps
            }) : pd1(B, {
                deps: Q && Q.deps
            });
            A.request = {
                ...A.request,
                ...D
            }
        }
        if (Z.user) {
            let D = B.user && dx0.isPlainObject(B.user) ? Q99(B.user, Z.user) : {};
            if (Object.keys(D).length) A.user = {
                ...A.user,
                ...D
            }
        }
        if (Z.ip) {
            let D = B.ip || B.socket && B.socket.remoteAddress;
            if (D) A.user = {
                ...A.user,
                ip_address: D
            }
        }
        if (Z.transaction && !A.transaction) A.transaction = B99(B, Z.transaction);
        return A
    }

    function lx0(A, B) {
        let Q = A.originalUrl || A.url || "";
        if (!Q) return;
        if (Q.startsWith("/")) Q = `http://dogs.are.great${Q}`;
        try {
            return A.query || typeof URL !== "undefined" && new URL(Q).search.slice(1) || B && B.url && B.url.parse(Q).query || void 0
        } catch (Z) {
            return
        }
    }

    function px0(A) {
        let B = {};
        try {
            A.forEach((Q, Z) => {
                if (typeof Q === "string") B[Z] = Q
            })
        } catch (Q) {
            aB9.DEBUG_BUILD && sB9.logger.warn("Sentry failed extracting headers from a request object. If you see this, please file an issue.")
        }
        return B
    }

    function D99(A) {
        let B = px0(A.headers);
        return {
            method: A.method,
            url: A.url,
            headers: B
        }
    }
    ix0.DEFAULT_USER_INCLUDES = cx0;
    ix0.addRequestDataToEvent = Z99;
    ix0.addRequestDataToTransaction = A99;
    ix0.extractPathForTransaction = KJ1;
    ix0.extractRequestData = pd1;
    ix0.winterCGHeadersToDict = px0;
    ix0.winterCGRequestToRequestData = D99
});
var ox0 = E((rx0) => {
    Object.defineProperty(rx0, "__esModule", {
        value: !0
    });
    var ax0 = ["fatal", "error", "warning", "log", "info", "debug"];

    function V99(A) {
        return sx0(A)
    }

    function sx0(A) {
        return A === "warn" ? "warning" : ax0.includes(A) ? A : "log"
    }
    rx0.severityFromString = V99;
    rx0.severityLevelFromString = sx0;
    rx0.validSeverityLevels = ax0
});
var id1 = E((Qv0) => {
    Object.defineProperty(Qv0, "__esModule", {
        value: !0
    });
    var tx0 = _W(),
        ex0 = 1000;

    function Av0() {
        return Date.now() / ex0
    }

    function z99() {
        let {
            performance: A
        } = tx0.GLOBAL_OBJ;
        if (!A || !A.now) return Av0;
        let B = Date.now() - A.now(),
            Q = A.timeOrigin == null ? B : A.timeOrigin;
        return () => {
            return (Q + A.now()) / ex0
        }
    }
    var Bv0 = z99(),
        E99 = Bv0;
    Qv0._browserPerformanceTimeOriginMode = void 0;
    var U99 = (() => {
        let {
            performance: A
        } = tx0.GLOBAL_OBJ;
        if (!A || !A.now) {
            Qv0._browserPerformanceTimeOriginMode = "none";
            return
        }
        let B = 3600000,
            Q = A.now(),
            Z = Date.now(),
            D = A.timeOrigin ? Math.abs(A.timeOrigin + Q - Z) : B,
            G = D < B,
            F = A.timing && A.timing.navigationStart,
            Y = typeof F === "number" ? Math.abs(F + Q - Z) : B,
            W = Y < B;
        if (G || W)
            if (D <= Y) return Qv0._browserPerformanceTimeOriginMode = "timeOrigin", A.timeOrigin;
            else return Qv0._browserPerformanceTimeOriginMode = "navigationStart", F;
        return Qv0._browserPerformanceTimeOriginMode = "dateNow", Z
    })();
    Qv0.browserPerformanceTimeOrigin = U99;
    Qv0.dateTimestampInSeconds = Av0;
    Qv0.timestampInSeconds = Bv0;
    Qv0.timestampWithMs = E99
});
var ad1 = E((Fv0) => {
    Object.defineProperty(Fv0, "__esModule", {
        value: !0
    });
    var L99 = rq(),
        M99 = lH(),
        R99 = tU(),
        O99 = "baggage",
        nd1 = "sentry-",
        Dv0 = /^sentry-/,
        Gv0 = 8192;

    function T99(A) {
        if (!M99.isString(A) && !Array.isArray(A)) return;
        let B = {};
        if (Array.isArray(A)) B = A.reduce((Z, D) => {
            let G = Zv0(D);
            for (let F of Object.keys(G)) Z[F] = G[F];
            return Z
        }, {});
        else {
            if (!A) return;
            B = Zv0(A)
        }
        let Q = Object.entries(B).reduce((Z, [D, G]) => {
            if (D.match(Dv0)) {
                let F = D.slice(nd1.length);
                Z[F] = G
            }
            return Z
        }, {});
        if (Object.keys(Q).length > 0) return Q;
        else return
    }

    function P99(A) {
        if (!A) return;
        let B = Object.entries(A).reduce((Q, [Z, D]) => {
            if (D) Q[`${nd1}${Z}`] = D;
            return Q
        }, {});
        return S99(B)
    }

    function Zv0(A) {
        return A.split(",").map((B) => B.split("=").map((Q) => decodeURIComponent(Q.trim()))).reduce((B, [Q, Z]) => {
            return B[Q] = Z, B
        }, {})
    }

    function S99(A) {
        if (Object.keys(A).length === 0) return;
        return Object.entries(A).reduce((B, [Q, Z], D) => {
            let G = `${encodeURIComponent(Q)}=${encodeURIComponent(Z)}`,
                F = D === 0 ? G : `${B},${G}`;
            if (F.length > Gv0) return L99.DEBUG_BUILD && R99.logger.warn(`Not adding key: ${Q} with val: ${Z} to baggage header due to exceeding baggage size limits.`), B;
            else return F
        }, "")
    }
    Fv0.BAGGAGE_HEADER_NAME = O99;
    Fv0.MAX_BAGGAGE_STRING_LENGTH = Gv0;
    Fv0.SENTRY_BAGGAGE_KEY_PREFIX = nd1;
    Fv0.SENTRY_BAGGAGE_KEY_PREFIX_REGEX = Dv0;
    Fv0.baggageHeaderToDynamicSamplingContext = T99;
    Fv0.dynamicSamplingContextToSentryBaggageHeader = P99
});
var Jv0 = E((Wv0) => {
    Object.defineProperty(Wv0, "__esModule", {
        value: !0
    });
    var Iv0 = ad1(),
        iH = M21(),
        Yv0 = new RegExp("^[ \\t]*([0-9a-f]{32})?-?([0-9a-f]{16})?-?([01])?[ \\t]*$");

    function sd1(A) {
        if (!A) return;
        let B = A.match(Yv0);
        if (!B) return;
        let Q;
        if (B[3] === "1") Q = !0;
        else if (B[3] === "0") Q = !1;
        return {
            traceId: B[1],
            parentSampled: Q,
            parentSpanId: B[2]
        }
    }

    function b99(A, B) {
        let Q = sd1(A),
            Z = Iv0.baggageHeaderToDynamicSamplingContext(B),
            {
                traceId: D,
                parentSpanId: G,
                parentSampled: F
            } = Q || {};
        if (!Q) return {
            traceparentData: Q,
            dynamicSamplingContext: void 0,
            propagationContext: {
                traceId: D || iH.uuid4(),
                spanId: iH.uuid4().substring(16)
            }
        };
        else return {
            traceparentData: Q,
            dynamicSamplingContext: Z || {},
            propagationContext: {
                traceId: D || iH.uuid4(),
                parentSpanId: G || iH.uuid4().substring(16),
                spanId: iH.uuid4().substring(16),
                sampled: F,
                dsc: Z || {}
            }
        }
    }

    function f99(A, B) {
        let Q = sd1(A),
            Z = Iv0.baggageHeaderToDynamicSamplingContext(B),
            {
                traceId: D,
                parentSpanId: G,
                parentSampled: F
            } = Q || {};
        if (!Q) return {
            traceId: D || iH.uuid4(),
            spanId: iH.uuid4().substring(16)
        };
        else return {
            traceId: D || iH.uuid4(),
            parentSpanId: G || iH.uuid4().substring(16),
            spanId: iH.uuid4().substring(16),
            sampled: F,
            dsc: Z || {}
        }
    }

    function h99(A = iH.uuid4(), B = iH.uuid4().substring(16), Q) {
        let Z = "";
        if (Q !== void 0) Z = Q ? "-1" : "-0";
        return `${A}-${B}${Z}`
    }
    Wv0.TRACEPARENT_REGEXP = Yv0;
    Wv0.extractTraceparentData = sd1;
    Wv0.generateSentryTraceHeader = h99;
    Wv0.propagationContextFromHeaders = f99;
    Wv0.tracingContextFromHeaders = b99
});
var od1 = E((Kv0) => {
    Object.defineProperty(Kv0, "__esModule", {
        value: !0
    });
    var l99 = Jd1(),
        p99 = P21(),
        Xv0 = pH();

    function i99(A, B = []) {
        return [A, B]
    }

    function n99(A, B) {
        let [Q, Z] = A;
        return [Q, [...Z, B]]
    }

    function Vv0(A, B) {
        let Q = A[1];
        for (let Z of Q) {
            let D = Z[0].type;
            if (B(Z, D)) return !0
        }
        return !1
    }

    function a99(A, B) {
        return Vv0(A, (Q, Z) => B.includes(Z))
    }

    function rd1(A, B) {
        return (B || new TextEncoder).encode(A)
    }

    function s99(A, B) {
        let [Q, Z] = A, D = JSON.stringify(Q);

        function G(F) {
            if (typeof D === "string") D = typeof F === "string" ? D + F : [rd1(D, B), F];
            else D.push(typeof F === "string" ? rd1(F, B) : F)
        }
        for (let F of Z) {
            let [I, Y] = F;
            if (G(`
${JSON.stringify(I)}
`), typeof Y === "string" || Y instanceof Uint8Array) G(Y);
            else {
                let W;
                try {
                    W = JSON.stringify(Y)
                } catch (J) {
                    W = JSON.stringify(p99.normalize(Y))
                }
                G(W)
            }
        }
        return typeof D === "string" ? D : r99(D)
    }

    function r99(A) {
        let B = A.reduce((D, G) => D + G.length, 0),
            Q = new Uint8Array(B),
            Z = 0;
        for (let D of A) Q.set(D, Z), Z += D.length;
        return Q
    }

    function o99(A, B, Q) {
        let Z = typeof A === "string" ? B.encode(A) : A;

        function D(Y) {
            let W = Z.subarray(0, Y);
            return Z = Z.subarray(Y + 1), W
        }

        function G() {
            let Y = Z.indexOf(10);
            if (Y < 0) Y = Z.length;
            return JSON.parse(Q.decode(D(Y)))
        }
        let F = G(),
            I = [];
        while (Z.length) {
            let Y = G(),
                W = typeof Y.length === "number" ? Y.length : void 0;
            I.push([Y, W ? D(W) : G()])
        }
        return [F, I]
    }

    function t99(A, B) {
        let Q = typeof A.data === "string" ? rd1(A.data, B) : A.data;
        return [Xv0.dropUndefinedKeys({
            type: "attachment",
            length: Q.length,
            filename: A.filename,
            content_type: A.contentType,
            attachment_type: A.attachmentType
        }), Q]
    }
    var e99 = {
        session: "session",
        sessions: "session",
        attachment: "attachment",
        transaction: "transaction",
        event: "error",
        client_report: "internal",
        user_report: "default",
        profile: "profile",
        replay_event: "replay",
        replay_recording: "replay",
        check_in: "monitor",
        feedback: "feedback",
        span: "span",
        statsd: "metric_bucket"
    };

    function AQ9(A) {
        return e99[A]
    }

    function BQ9(A) {
        if (!A || !A.sdk) return;
        let {
            name: B,
            version: Q
        } = A.sdk;
        return {
            name: B,
            version: Q
        }
    }

    function QQ9(A, B, Q, Z) {
        let D = A.sdkProcessingMetadata && A.sdkProcessingMetadata.dynamicSamplingContext;
        return {
            event_id: A.event_id,
            sent_at: new Date().toISOString(),
            ...B && {
                sdk: B
            },
            ...!!Q && Z && {
                dsn: l99.dsnToString(Z)
            },
            ...D && {
                trace: Xv0.dropUndefinedKeys({
                    ...D
                })
            }
        }
    }
    Kv0.addItemToEnvelope = n99;
    Kv0.createAttachmentEnvelopeItem = t99;
    Kv0.createEnvelope = i99;
    Kv0.createEventEnvelopeHeaders = QQ9;
    Kv0.envelopeContainsItemType = a99;
    Kv0.envelopeItemTypeToDataCategory = AQ9;
    Kv0.forEachEnvelopeItem = Vv0;
    Kv0.getSdkMetadataForEnvelopeHeader = BQ9;
    Kv0.parseEnvelope = o99;
    Kv0.serializeEnvelope = s99
});
var Hv0 = E((Cv0) => {
    Object.defineProperty(Cv0, "__esModule", {
        value: !0
    });
    var KQ9 = od1(),
        CQ9 = id1();

    function HQ9(A, B, Q) {
        let Z = [{
            type: "client_report"
        }, {
            timestamp: Q || CQ9.dateTimestampInSeconds(),
            discarded_events: A
        }];
        return KQ9.createEnvelope(B ? {
            dsn: B
        } : {}, [Z])
    }
    Cv0.createClientReportEnvelope = HQ9
});
var $v0 = E((wv0) => {
    Object.defineProperty(wv0, "__esModule", {
        value: !0
    });
    var zv0 = 60000;

    function Ev0(A, B = Date.now()) {
        let Q = parseInt(`${A}`, 10);
        if (!isNaN(Q)) return Q * 1000;
        let Z = Date.parse(`${A}`);
        if (!isNaN(Z)) return Z - B;
        return zv0
    }

    function Uv0(A, B) {
        return A[B] || A.all || 0
    }

    function EQ9(A, B, Q = Date.now()) {
        return Uv0(A, B) > Q
    }

    function UQ9(A, {
        statusCode: B,
        headers: Q
    }, Z = Date.now()) {
        let D = {
                ...A
            },
            G = Q && Q["x-sentry-rate-limits"],
            F = Q && Q["retry-after"];
        if (G)
            for (let I of G.trim().split(",")) {
                let [Y, W, , , J] = I.split(":", 5), X = parseInt(Y, 10), V = (!isNaN(X) ? X : 60) * 1000;
                if (!W) D.all = Z + V;
                else
                    for (let K of W.split(";"))
                        if (K === "metric_bucket") {
                            if (!J || J.split(";").includes("custom")) D[K] = Z + V
                        } else D[K] = Z + V
            } else if (F) D.all = Z + Ev0(F, Z);
            else if (B === 429) D.all = Z + 60000;
        return D
    }
    wv0.DEFAULT_RETRY_AFTER = zv0;
    wv0.disabledUntil = Uv0;
    wv0.isRateLimited = EQ9;
    wv0.parseRetryAfterHeader = Ev0;
    wv0.updateRateLimits = UQ9
});
var Mv0 = E((Lv0) => {
    Object.defineProperty(Lv0, "__esModule", {
        value: !0
    });

    function qv0(A, B, Q) {
        let Z = B.match(/([a-z_]+)\.(.*)/i);
        if (Z === null) A[B] = Q;
        else {
            let D = A[Z[1]];
            qv0(D, Z[2], Q)
        }
    }

    function MQ9(A, B, Q = {}) {
        return Array.isArray(B) ? Nv0(A, B, Q) : RQ9(A, B, Q)
    }

    function Nv0(A, B, Q) {
        let Z = B.find((D) => D.name === A.name);
        if (Z) {
            for (let [D, G] of Object.entries(Q)) qv0(Z, D, G);
            return B
        }
        return [...B, A]
    }

    function RQ9(A, B, Q) {
        return (D) => {
            let G = B(D);
            if (A.allowExclusionByUser) {
                if (!G.find((I) => I.name === A.name)) return G
            }
            return Nv0(A, G, Q)
        }
    }
    Lv0.addOrUpdateIntegration = MQ9
});
var Ov0 = E((Rv0) => {
    Object.defineProperty(Rv0, "__esModule", {
        value: !0
    });

    function TQ9(A) {
        let B = [],
            Q = {};
        return {
            add(Z, D) {
                while (B.length >= A) {
                    let G = B.shift();
                    if (G !== void 0) delete Q[G]
                }
                if (Q[Z]) this.delete(Z);
                B.push(Z), Q[Z] = D
            },
            clear() {
                Q = {}, B = []
            },
            get(Z) {
                return Q[Z]
            },
            size() {
                return B.length
            },
            delete(Z) {
                if (!Q[Z]) return !1;
                delete Q[Z];
                for (let D = 0; D < B.length; D++)
                    if (B[D] === Z) {
                        B.splice(D, 1);
                        break
                    } return !0
            }
        }
    }
    Rv0.makeFifoCache = TQ9
});
var jv0 = E((Sv0) => {
    Object.defineProperty(Sv0, "__esModule", {
        value: !0
    });
    var td1 = lH(),
        Tv0 = M21(),
        SQ9 = P21(),
        jQ9 = pH();

    function ed1(A, B) {
        return A(B.stack || "", 1)
    }

    function Pv0(A, B) {
        let Q = {
                type: B.name || B.constructor.name,
                value: B.message
            },
            Z = ed1(A, B);
        if (Z.length) Q.stacktrace = {
            frames: Z
        };
        return Q
    }

    function yQ9(A) {
        if ("name" in A && typeof A.name === "string") {
            let B = `'${A.name}' captured as exception`;
            if ("message" in A && typeof A.message === "string") B += ` with message '${A.message}'`;
            return B
        } else if ("message" in A && typeof A.message === "string") return A.message;
        else return `Object captured as exception with keys: ${jQ9.extractExceptionKeysForMessage(A)}`
    }

    function kQ9(A, B, Q, Z) {
        let D = typeof A === "function" ? A().getClient() : A,
            G = Q,
            I = Z && Z.data && Z.data.mechanism || {
                handled: !0,
                type: "generic"
            },
            Y;
        if (!td1.isError(Q)) {
            if (td1.isPlainObject(Q)) {
                let J = D && D.getOptions().normalizeDepth;
                Y = {
                    ["__serialized__"]: SQ9.normalizeToSize(Q, J)
                };
                let X = yQ9(Q);
                G = Z && Z.syntheticException || new Error(X), G.message = X
            } else G = Z && Z.syntheticException || new Error(Q), G.message = Q;
            I.synthetic = !0
        }
        let W = {
            exception: {
                values: [Pv0(B, G)]
            }
        };
        if (Y) W.extra = Y;
        return Tv0.addExceptionTypeValue(W, void 0, void 0), Tv0.addExceptionMechanism(W, I), {
            ...W,
            event_id: Z && Z.event_id
        }
    }

    function _Q9(A, B, Q = "info", Z, D) {
        let G = {
            event_id: Z && Z.event_id,
            level: Q
        };
        if (D && Z && Z.syntheticException) {
            let F = ed1(A, Z.syntheticException);
            if (F.length) G.exception = {
                values: [{
                    value: B,
                    stacktrace: {
                        frames: F
                    }
                }]
            }
        }
        if (td1.isParameterizedString(B)) {
            let {
                __sentry_template_string__: F,
                __sentry_template_values__: I
            } = B;
            return G.logentry = {
                message: F,
                params: I
            }, G
        }
        return G.message = B, G
    }
    Sv0.eventFromMessage = _Q9;
    Sv0.eventFromUnknownInput = kQ9;
    Sv0.exceptionFromError = Pv0;
    Sv0.parseStackFrames = ed1
});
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
var vv0 = E((xv0) => {
    Object.defineProperty(xv0, "__esModule", {
        value: !0
    });
    class _v0 {
        constructor(A) {
            this._maxSize = A, this._cache = new Map
        }
        get size() {
            return this._cache.size
        }
        get(A) {
            let B = this._cache.get(A);
            if (B === void 0) return;
            return this._cache.delete(A), this._cache.set(A, B), B
        }
        set(A, B) {
            if (this._cache.size >= this._maxSize) this._cache.delete(this._cache.keys().next().value);
            this._cache.set(A, B)
        }
        remove(A) {
            let B = this._cache.get(A);
            if (B) this._cache.delete(A);
            return B
        }
        clear() {
            this._cache.clear()
        }
        keys() {
            return Array.from(this._cache.keys())
        }
        values() {
            let A = [];
            return this._cache.forEach((B) => A.push(B)), A
        }
    }
    xv0.LRUMap = _v0
});
var Ac1 = E((bv0) => {
    Object.defineProperty(bv0, "__esModule", {
        value: !0
    });

    function pQ9(A, B) {
        return A != null ? A : B()
    }
    bv0._nullishCoalesce = pQ9
});
var hv0 = E((fv0) => {
    Object.defineProperty(fv0, "__esModule", {
        value: !0
    });
    var nQ9 = Ac1();
    async function aQ9(A, B) {
        return nQ9._nullishCoalesce(A, B)
    }
    fv0._asyncNullishCoalesce = aQ9
});
var Bc1 = E((gv0) => {
    Object.defineProperty(gv0, "__esModule", {
        value: !0
    });
    async function rQ9(A) {
        let B = void 0,
            Q = A[0],
            Z = 1;
        while (Z < A.length) {
            let D = A[Z],
                G = A[Z + 1];
            if (Z += 2, (D === "optionalAccess" || D === "optionalCall") && Q == null) return;
            if (D === "access" || D === "optionalAccess") B = Q, Q = await G(Q);
            else if (D === "call" || D === "optionalCall") Q = await G((...F) => Q.call(B, ...F)), B = void 0
        }
        return Q
    }
    gv0._asyncOptionalChain = rQ9
});
var mv0 = E((uv0) => {
    Object.defineProperty(uv0, "__esModule", {
        value: !0
    });
    var tQ9 = Bc1();
    async function eQ9(A) {
        let B = await tQ9._asyncOptionalChain(A);
        return B == null ? !0 : B
    }
    uv0._asyncOptionalChainDelete = eQ9
});
var Qc1 = E((dv0) => {
    Object.defineProperty(dv0, "__esModule", {
        value: !0
    });

    function B49(A) {
        let B = void 0,
            Q = A[0],
            Z = 1;
        while (Z < A.length) {
            let D = A[Z],
                G = A[Z + 1];
            if (Z += 2, (D === "optionalAccess" || D === "optionalCall") && Q == null) return;
            if (D === "access" || D === "optionalAccess") B = Q, Q = G(Q);
            else if (D === "call" || D === "optionalCall") Q = G((...F) => Q.call(B, ...F)), B = void 0
        }
        return Q
    }
    dv0._optionalChain = B49
});
var lv0 = E((cv0) => {
    Object.defineProperty(cv0, "__esModule", {
        value: !0
    });
    var Z49 = Qc1();

    function D49(A) {
        let B = Z49._optionalChain(A);
        return B == null ? !0 : B
    }
    cv0._optionalChainDelete = D49
});
var iv0 = E((pv0) => {
    Object.defineProperty(pv0, "__esModule", {
        value: !0
    });

    function F49(A) {
        return A.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d")
    }
    pv0.escapeStringForRegex = F49
});
var EA = E((Yc1) => {
    Object.defineProperty(Yc1, "__esModule", {
        value: !0
    });
    var Y49 = U_0(),
        CJ1 = Fd1(),
        Zc1 = Jd1(),
        W49 = Xd1(),
        Dc1 = _W(),
        J49 = wx0(),
        xW = lH(),
        X49 = Mx0(),
        HJ1 = tU(),
        V49 = gd1(),
        nj = M21(),
        Gc1 = hd1(),
        zJ1 = P21(),
        JO = pH(),
        Rf = vx0(),
        K49 = hx0(),
        Of = nx0(),
        Fc1 = ox0(),
        j21 = tW1(),
        y21 = N21(),
        aj = Md1(),
        Ic1 = dd1(),
        k21 = id1(),
        _21 = Jv0(),
        nv0 = fd1(),
        tq = od1(),
        C49 = Hv0(),
        x21 = $v0(),
        Rl = ad1(),
        EJ1 = ld1(),
        H49 = Mv0(),
        z49 = Ov0(),
        UJ1 = jv0(),
        av0 = kv0(),
        E49 = vv0(),
        U49 = hv0(),
        w49 = Bc1(),
        $49 = mv0(),
        q49 = Ac1(),
        N49 = Qc1(),
        L49 = lv0(),
        M49 = zd1(),
        R49 = qd1(),
        sv0 = vd1(),
        O49 = Od1(),
        T49 = xd1(),
        P49 = Sd1(),
        S49 = kd1(),
        j49 = YO(),
        y49 = oW1(),
        k49 = iv0(),
        _49 = _d1();
    Yc1.applyAggregateErrorsToEvent = Y49.applyAggregateErrorsToEvent;
    Yc1.getComponentName = CJ1.getComponentName;
    Yc1.getDomElement = CJ1.getDomElement;
    Yc1.getLocationHref = CJ1.getLocationHref;
    Yc1.htmlTreeAsString = CJ1.htmlTreeAsString;
    Yc1.dsnFromString = Zc1.dsnFromString;
    Yc1.dsnToString = Zc1.dsnToString;
    Yc1.makeDsn = Zc1.makeDsn;
    Yc1.SentryError = W49.SentryError;
    Yc1.GLOBAL_OBJ = Dc1.GLOBAL_OBJ;
    Yc1.getGlobalObject = Dc1.getGlobalObject;
    Yc1.getGlobalSingleton = Dc1.getGlobalSingleton;
    Yc1.addInstrumentationHandler = J49.addInstrumentationHandler;
    Yc1.isDOMError = xW.isDOMError;
    Yc1.isDOMException = xW.isDOMException;
    Yc1.isElement = xW.isElement;
    Yc1.isError = xW.isError;
    Yc1.isErrorEvent = xW.isErrorEvent;
    Yc1.isEvent = xW.isEvent;
    Yc1.isInstanceOf = xW.isInstanceOf;
    Yc1.isNaN = xW.isNaN;
    Yc1.isParameterizedString = xW.isParameterizedString;
    Yc1.isPlainObject = xW.isPlainObject;
    Yc1.isPrimitive = xW.isPrimitive;
    Yc1.isRegExp = xW.isRegExp;
    Yc1.isString = xW.isString;
    Yc1.isSyntheticEvent = xW.isSyntheticEvent;
    Yc1.isThenable = xW.isThenable;
    Yc1.isVueViewModel = xW.isVueViewModel;
    Yc1.isBrowser = X49.isBrowser;
    Yc1.CONSOLE_LEVELS = HJ1.CONSOLE_LEVELS;
    Yc1.consoleSandbox = HJ1.consoleSandbox;
    Yc1.logger = HJ1.logger;
    Yc1.originalConsoleMethods = HJ1.originalConsoleMethods;
    Yc1.memoBuilder = V49.memoBuilder;
    Yc1.addContextToFrame = nj.addContextToFrame;
    Yc1.addExceptionMechanism = nj.addExceptionMechanism;
    Yc1.addExceptionTypeValue = nj.addExceptionTypeValue;
    Yc1.arrayify = nj.arrayify;
    Yc1.checkOrSetAlreadyCaught = nj.checkOrSetAlreadyCaught;
    Yc1.getEventDescription = nj.getEventDescription;
    Yc1.parseSemver = nj.parseSemver;
    Yc1.uuid4 = nj.uuid4;
    Yc1.dynamicRequire = Gc1.dynamicRequire;
    Yc1.isNodeEnv = Gc1.isNodeEnv;
    Yc1.loadModule = Gc1.loadModule;
    Yc1.normalize = zJ1.normalize;
    Yc1.normalizeToSize = zJ1.normalizeToSize;
    Yc1.normalizeUrlToBase = zJ1.normalizeUrlToBase;
    Yc1.walk = zJ1.walk;
    Yc1.addNonEnumerableProperty = JO.addNonEnumerableProperty;
    Yc1.convertToPlainObject = JO.convertToPlainObject;
    Yc1.dropUndefinedKeys = JO.dropUndefinedKeys;
    Yc1.extractExceptionKeysForMessage = JO.extractExceptionKeysForMessage;
    Yc1.fill = JO.fill;
    Yc1.getOriginalFunction = JO.getOriginalFunction;
    Yc1.markFunctionWrapped = JO.markFunctionWrapped;
    Yc1.objectify = JO.objectify;
    Yc1.urlEncode = JO.urlEncode;
    Yc1.basename = Rf.basename;
    Yc1.dirname = Rf.dirname;
    Yc1.isAbsolute = Rf.isAbsolute;
    Yc1.join = Rf.join;
    Yc1.normalizePath = Rf.normalizePath;
    Yc1.relative = Rf.relative;
    Yc1.resolve = Rf.resolve;
    Yc1.makePromiseBuffer = K49.makePromiseBuffer;
    Yc1.DEFAULT_USER_INCLUDES = Of.DEFAULT_USER_INCLUDES;
    Yc1.addRequestDataToEvent = Of.addRequestDataToEvent;
    Yc1.addRequestDataToTransaction = Of.addRequestDataToTransaction;
    Yc1.extractPathForTransaction = Of.extractPathForTransaction;
    Yc1.extractRequestData = Of.extractRequestData;
    Yc1.winterCGHeadersToDict = Of.winterCGHeadersToDict;
    Yc1.winterCGRequestToRequestData = Of.winterCGRequestToRequestData;
    Yc1.severityFromString = Fc1.severityFromString;
    Yc1.severityLevelFromString = Fc1.severityLevelFromString;
    Yc1.validSeverityLevels = Fc1.validSeverityLevels;
    Yc1.createStackParser = j21.createStackParser;
    Yc1.getFunctionName = j21.getFunctionName;
    Yc1.nodeStackLineParser = j21.nodeStackLineParser;
    Yc1.stackParserFromStackParserOptions = j21.stackParserFromStackParserOptions;
    Yc1.stripSentryFramesAndReverse = j21.stripSentryFramesAndReverse;
    Yc1.isMatchingPattern = y21.isMatchingPattern;
    Yc1.safeJoin = y21.safeJoin;
    Yc1.snipLine = y21.snipLine;
    Yc1.stringMatchesSomePattern = y21.stringMatchesSomePattern;
    Yc1.truncate = y21.truncate;
    Yc1.isNativeFetch = aj.isNativeFetch;
    Yc1.supportsDOMError = aj.supportsDOMError;
    Yc1.supportsDOMException = aj.supportsDOMException;
    Yc1.supportsErrorEvent = aj.supportsErrorEvent;
    Yc1.supportsFetch = aj.supportsFetch;
    Yc1.supportsNativeFetch = aj.supportsNativeFetch;
    Yc1.supportsReferrerPolicy = aj.supportsReferrerPolicy;
    Yc1.supportsReportingObserver = aj.supportsReportingObserver;
    Yc1.SyncPromise = Ic1.SyncPromise;
    Yc1.rejectedSyncPromise = Ic1.rejectedSyncPromise;
    Yc1.resolvedSyncPromise = Ic1.resolvedSyncPromise;
    Object.defineProperty(Yc1, "_browserPerformanceTimeOriginMode", {
        enumerable: !0,
        get: () => k21._browserPerformanceTimeOriginMode
    });
    Yc1.browserPerformanceTimeOrigin = k21.browserPerformanceTimeOrigin;
    Yc1.dateTimestampInSeconds = k21.dateTimestampInSeconds;
    Yc1.timestampInSeconds = k21.timestampInSeconds;
    Yc1.timestampWithMs = k21.timestampWithMs;
    Yc1.TRACEPARENT_REGEXP = _21.TRACEPARENT_REGEXP;
    Yc1.extractTraceparentData = _21.extractTraceparentData;
    Yc1.generateSentryTraceHeader = _21.generateSentryTraceHeader;
    Yc1.propagationContextFromHeaders = _21.propagationContextFromHeaders;
    Yc1.tracingContextFromHeaders = _21.tracingContextFromHeaders;
    Yc1.getSDKSource = nv0.getSDKSource;
    Yc1.isBrowserBundle = nv0.isBrowserBundle;
    Yc1.addItemToEnvelope = tq.addItemToEnvelope;
    Yc1.createAttachmentEnvelopeItem = tq.createAttachmentEnvelopeItem;
    Yc1.createEnvelope = tq.createEnvelope;
    Yc1.createEventEnvelopeHeaders = tq.createEventEnvelopeHeaders;
    Yc1.envelopeContainsItemType = tq.envelopeContainsItemType;
    Yc1.envelopeItemTypeToDataCategory = tq.envelopeItemTypeToDataCategory;
    Yc1.forEachEnvelopeItem = tq.forEachEnvelopeItem;
    Yc1.getSdkMetadataForEnvelopeHeader = tq.getSdkMetadataForEnvelopeHeader;
    Yc1.parseEnvelope = tq.parseEnvelope;
    Yc1.serializeEnvelope = tq.serializeEnvelope;
    Yc1.createClientReportEnvelope = C49.createClientReportEnvelope;
    Yc1.DEFAULT_RETRY_AFTER = x21.DEFAULT_RETRY_AFTER;
    Yc1.disabledUntil = x21.disabledUntil;
    Yc1.isRateLimited = x21.isRateLimited;
    Yc1.parseRetryAfterHeader = x21.parseRetryAfterHeader;
    Yc1.updateRateLimits = x21.updateRateLimits;
    Yc1.BAGGAGE_HEADER_NAME = Rl.BAGGAGE_HEADER_NAME;
    Yc1.MAX_BAGGAGE_STRING_LENGTH = Rl.MAX_BAGGAGE_STRING_LENGTH;
    Yc1.SENTRY_BAGGAGE_KEY_PREFIX = Rl.SENTRY_BAGGAGE_KEY_PREFIX;
    Yc1.SENTRY_BAGGAGE_KEY_PREFIX_REGEX = Rl.SENTRY_BAGGAGE_KEY_PREFIX_REGEX;
    Yc1.baggageHeaderToDynamicSamplingContext = Rl.baggageHeaderToDynamicSamplingContext;
    Yc1.dynamicSamplingContextToSentryBaggageHeader = Rl.dynamicSamplingContextToSentryBaggageHeader;
    Yc1.getNumberOfUrlSegments = EJ1.getNumberOfUrlSegments;
    Yc1.getSanitizedUrlString = EJ1.getSanitizedUrlString;
    Yc1.parseUrl = EJ1.parseUrl;
    Yc1.stripUrlQueryAndFragment = EJ1.stripUrlQueryAndFragment;
    Yc1.addOrUpdateIntegration = H49.addOrUpdateIntegration;
    Yc1.makeFifoCache = z49.makeFifoCache;
    Yc1.eventFromMessage = UJ1.eventFromMessage;
    Yc1.eventFromUnknownInput = UJ1.eventFromUnknownInput;
    Yc1.exceptionFromError = UJ1.exceptionFromError;
    Yc1.parseStackFrames = UJ1.parseStackFrames;
    Yc1.callFrameToStackFrame = av0.callFrameToStackFrame;
    Yc1.watchdogTimer = av0.watchdogTimer;
    Yc1.LRUMap = E49.LRUMap;
    Yc1._asyncNullishCoalesce = U49._asyncNullishCoalesce;
    Yc1._asyncOptionalChain = w49._asyncOptionalChain;
    Yc1._asyncOptionalChainDelete = $49._asyncOptionalChainDelete;
    Yc1._nullishCoalesce = q49._nullishCoalesce;
    Yc1._optionalChain = N49._optionalChain;
    Yc1._optionalChainDelete = L49._optionalChainDelete;
    Yc1.addConsoleInstrumentationHandler = M49.addConsoleInstrumentationHandler;
    Yc1.addClickKeypressInstrumentationHandler = R49.addClickKeypressInstrumentationHandler;
    Yc1.SENTRY_XHR_DATA_KEY = sv0.SENTRY_XHR_DATA_KEY;
    Yc1.addXhrInstrumentationHandler = sv0.addXhrInstrumentationHandler;
    Yc1.addFetchInstrumentationHandler = O49.addFetchInstrumentationHandler;
    Yc1.addHistoryInstrumentationHandler = T49.addHistoryInstrumentationHandler;
    Yc1.addGlobalErrorInstrumentationHandler = P49.addGlobalErrorInstrumentationHandler;
    Yc1.addGlobalUnhandledRejectionInstrumentationHandler = S49.addGlobalUnhandledRejectionInstrumentationHandler;
    Yc1.resetInstrumentationHandlers = j49.resetInstrumentationHandlers;
    Yc1.filenameIsInApp = y49.filenameIsInApp;
    Yc1.escapeStringForRegex = k49.escapeStringForRegex;
    Yc1.supportsHistory = _49.supportsHistory
});
var vG = E((rv0) => {
    Object.defineProperty(rv0, "__esModule", {
        value: !0
    });
    var x59 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
    rv0.DEBUG_BUILD = x59
});
var Ol = E((ov0) => {
    Object.defineProperty(ov0, "__esModule", {
        value: !0
    });
    var b59 = "production";
    ov0.DEFAULT_ENVIRONMENT = b59
});
var v21 = E((ev0) => {
    Object.defineProperty(ev0, "__esModule", {
        value: !0
    });
    var wJ1 = EA(),
        h59 = vG();

    function tv0() {
        return wJ1.getGlobalSingleton("globalEventProcessors", () => [])
    }

    function g59(A) {
        tv0().push(A)
    }

    function Wc1(A, B, Q, Z = 0) {
        return new wJ1.SyncPromise((D, G) => {
            let F = A[Z];
            if (B === null || typeof F !== "function") D(B);
            else {
                let I = F({
                    ...B
                }, Q);
                if (h59.DEBUG_BUILD && F.id && I === null && wJ1.logger.log(`Event processor "${F.id}" dropped event`), wJ1.isThenable(I)) I.then((Y) => Wc1(A, Y, Q, Z + 1).then(D)).then(null, G);
                else Wc1(A, I, Q, Z + 1).then(D).then(null, G)
            }
        })
    }
    ev0.addGlobalEventProcessor = g59;
    ev0.getGlobalEventProcessors = tv0;
    ev0.notifyEventProcessors = Wc1
});
var Tl = E((Ab0) => {
    Object.defineProperty(Ab0, "__esModule", {
        value: !0
    });
    var b21 = EA();

    function c59(A) {
        let B = b21.timestampInSeconds(),
            Q = {
                sid: b21.uuid4(),
                init: !0,
                timestamp: B,
                started: B,
                duration: 0,
                status: "ok",
                errors: 0,
                ignoreDuration: !1,
                toJSON: () => p59(Q)
            };
        if (A) Jc1(Q, A);
        return Q
    }

    function Jc1(A, B = {}) {
        if (B.user) {
            if (!A.ipAddress && B.user.ip_address) A.ipAddress = B.user.ip_address;
            if (!A.did && !B.did) A.did = B.user.id || B.user.email || B.user.username
        }
        if (A.timestamp = B.timestamp || b21.timestampInSeconds(), B.abnormal_mechanism) A.abnormal_mechanism = B.abnormal_mechanism;
        if (B.ignoreDuration) A.ignoreDuration = B.ignoreDuration;
        if (B.sid) A.sid = B.sid.length === 32 ? B.sid : b21.uuid4();
        if (B.init !== void 0) A.init = B.init;
        if (!A.did && B.did) A.did = `${B.did}`;
        if (typeof B.started === "number") A.started = B.started;
        if (A.ignoreDuration) A.duration = void 0;
        else if (typeof B.duration === "number") A.duration = B.duration;
        else {
            let Q = A.timestamp - A.started;
            A.duration = Q >= 0 ? Q : 0
        }
        if (B.release) A.release = B.release;
        if (B.environment) A.environment = B.environment;
        if (!A.ipAddress && B.ipAddress) A.ipAddress = B.ipAddress;
        if (!A.userAgent && B.userAgent) A.userAgent = B.userAgent;
        if (typeof B.errors === "number") A.errors = B.errors;
        if (B.status) A.status = B.status
    }

    function l59(A, B) {
        let Q = {};
        if (B) Q = {
            status: B
        };
        else if (A.status === "ok") Q = {
            status: "exited"
        };
        Jc1(A, Q)
    }

    function p59(A) {
        return b21.dropUndefinedKeys({
            sid: `${A.sid}`,
            init: A.init,
            started: new Date(A.started * 1000).toISOString(),
            timestamp: new Date(A.timestamp * 1000).toISOString(),
            status: A.status,
            errors: A.errors,
            did: typeof A.did === "number" || typeof A.did === "string" ? `${A.did}` : void 0,
            duration: A.duration,
            abnormal_mechanism: A.abnormal_mechanism,
            attrs: {
                release: A.release,
                environment: A.environment,
                ip_address: A.ipAddress,
                user_agent: A.userAgent
            }
        })
    }
    Ab0.closeSession = l59;
    Ab0.makeSession = c59;
    Ab0.updateSession = Jc1
});
var QV = E((Gb0) => {
    Object.defineProperty(Gb0, "__esModule", {
        value: !0
    });
    var Xc1 = EA(),
        s59 = 0,
        Qb0 = 1;

    function r59(A) {
        let {
            spanId: B,
            traceId: Q
        } = A.spanContext(), {
            data: Z,
            op: D,
            parent_span_id: G,
            status: F,
            tags: I,
            origin: Y
        } = Zb0(A);
        return Xc1.dropUndefinedKeys({
            data: Z,
            op: D,
            parent_span_id: G,
            span_id: B,
            status: F,
            tags: I,
            trace_id: Q,
            origin: Y
        })
    }

    function o59(A) {
        let {
            traceId: B,
            spanId: Q
        } = A.spanContext(), Z = Db0(A);
        return Xc1.generateSentryTraceHeader(B, Q, Z)
    }

    function t59(A) {
        if (typeof A === "number") return Bb0(A);
        if (Array.isArray(A)) return A[0] + A[1] / 1e9;
        if (A instanceof Date) return Bb0(A.getTime());
        return Xc1.timestampInSeconds()
    }

    function Bb0(A) {
        return A > 9999999999 ? A / 1000 : A
    }

    function Zb0(A) {
        if (e59(A)) return A.getSpanJSON();
        if (typeof A.toJSON === "function") return A.toJSON();
        return {}
    }

    function e59(A) {
        return typeof A.getSpanJSON === "function"
    }

    function Db0(A) {
        let {
            traceFlags: B
        } = A.spanContext();
        return Boolean(B & Qb0)
    }
    Gb0.TRACE_FLAG_NONE = s59;
    Gb0.TRACE_FLAG_SAMPLED = Qb0;
    Gb0.spanIsSampled = Db0;
    Gb0.spanTimeInputToSeconds = t59;
    Gb0.spanToJSON = Zb0;
    Gb0.spanToTraceContext = r59;
    Gb0.spanToTraceHeader = o59
});
var $J1 = E((Jb0) => {
    Object.defineProperty(Jb0, "__esModule", {
        value: !0
    });
    var gK = EA(),
        I39 = Ol(),
        Fb0 = v21(),
        Kc1 = NJ1(),
        Vc1 = qJ1(),
        Y39 = QV();

    function W39(A, B, Q, Z, D, G) {
        let {
            normalizeDepth: F = 3,
            normalizeMaxBreadth: I = 1000
        } = A, Y = {
            ...B,
            event_id: B.event_id || Q.event_id || gK.uuid4(),
            timestamp: B.timestamp || gK.dateTimestampInSeconds()
        }, W = Q.integrations || A.integrations.map((z) => z.name);
        if (J39(Y, A), X39(Y, W), B.type === void 0) Yb0(Y, A.stackParser);
        let J = K39(Z, Q.captureContext);
        if (Q.mechanism) gK.addExceptionMechanism(Y, Q.mechanism);
        let X = D && D.getEventProcessors ? D.getEventProcessors() : [],
            V = Kc1.getGlobalScope().getScopeData();
        if (G) {
            let z = G.getScopeData();
            Vc1.mergeScopeData(V, z)
        }
        if (J) {
            let z = J.getScopeData();
            Vc1.mergeScopeData(V, z)
        }
        let K = [...Q.attachments || [], ...V.attachments];
        if (K.length) Q.attachments = K;
        Vc1.applyScopeDataToEvent(Y, V);
        let C = [...X, ...Fb0.getGlobalEventProcessors(), ...V.eventProcessors];
        return Fb0.notifyEventProcessors(C, Y, Q).then((z) => {
            if (z) Wb0(z);
            if (typeof F === "number" && F > 0) return V39(z, F, I);
            return z
        })
    }

    function J39(A, B) {
        let {
            environment: Q,
            release: Z,
            dist: D,
            maxValueLength: G = 250
        } = B;
        if (!("environment" in A)) A.environment = "environment" in B ? Q : I39.DEFAULT_ENVIRONMENT;
        if (A.release === void 0 && Z !== void 0) A.release = Z;
        if (A.dist === void 0 && D !== void 0) A.dist = D;
        if (A.message) A.message = gK.truncate(A.message, G);
        let F = A.exception && A.exception.values && A.exception.values[0];
        if (F && F.value) F.value = gK.truncate(F.value, G);
        let I = A.request;
        if (I && I.url) I.url = gK.truncate(I.url, G)
    }
    var Ib0 = new WeakMap;

    function Yb0(A, B) {
        let Q = gK.GLOBAL_OBJ._sentryDebugIds;
        if (!Q) return;
        let Z, D = Ib0.get(B);
        if (D) Z = D;
        else Z = new Map, Ib0.set(B, Z);
        let G = Object.keys(Q).reduce((F, I) => {
            let Y, W = Z.get(I);
            if (W) Y = W;
            else Y = B(I), Z.set(I, Y);
            for (let J = Y.length - 1; J >= 0; J--) {
                let X = Y[J];
                if (X.filename) {
                    F[X.filename] = Q[I];
                    break
                }
            }
            return F
        }, {});
        try {
            A.exception.values.forEach((F) => {
                F.stacktrace.frames.forEach((I) => {
                    if (I.filename) I.debug_id = G[I.filename]
                })
            })
        } catch (F) {}
    }

    function Wb0(A) {
        let B = {};
        try {
            A.exception.values.forEach((Z) => {
                Z.stacktrace.frames.forEach((D) => {
                    if (D.debug_id) {
                        if (D.abs_path) B[D.abs_path] = D.debug_id;
                        else if (D.filename) B[D.filename] = D.debug_id;
                        delete D.debug_id
                    }
                })
            })
        } catch (Z) {}
        if (Object.keys(B).length === 0) return;
        A.debug_meta = A.debug_meta || {}, A.debug_meta.images = A.debug_meta.images || [];
        let Q = A.debug_meta.images;
        Object.keys(B).forEach((Z) => {
            Q.push({
                type: "sourcemap",
                code_file: Z,
                debug_id: B[Z]
            })
        })
    }

    function X39(A, B) {
        if (B.length > 0) A.sdk = A.sdk || {}, A.sdk.integrations = [...A.sdk.integrations || [], ...B]
    }

    function V39(A, B, Q) {
        if (!A) return null;
        let Z = {
            ...A,
            ...A.breadcrumbs && {
                breadcrumbs: A.breadcrumbs.map((D) => ({
                    ...D,
                    ...D.data && {
                        data: gK.normalize(D.data, B, Q)
                    }
                }))
            },
            ...A.user && {
                user: gK.normalize(A.user, B, Q)
            },
            ...A.contexts && {
                contexts: gK.normalize(A.contexts, B, Q)
            },
            ...A.extra && {
                extra: gK.normalize(A.extra, B, Q)
            }
        };
        if (A.contexts && A.contexts.trace && Z.contexts) {
            if (Z.contexts.trace = A.contexts.trace, A.contexts.trace.data) Z.contexts.trace.data = gK.normalize(A.contexts.trace.data, B, Q)
        }
        if (A.spans) Z.spans = A.spans.map((D) => {
            let G = Y39.spanToJSON(D).data;
            if (G) D.data = gK.normalize(G, B, Q);
            return D
        });
        return Z
    }

    function K39(A, B) {
        if (!B) return A;
        let Q = A ? A.clone() : new Kc1.Scope;
        return Q.update(B), Q
    }

    function C39(A) {
        if (!A) return;
        if (H39(A)) return {
            captureContext: A
        };
        if (E39(A)) return {
            captureContext: A
        };
        return A
    }

    function H39(A) {
        return A instanceof Kc1.Scope || typeof A === "function"
    }
    var z39 = ["user", "level", "extra", "contexts", "tags", "fingerprint", "requestSession", "propagationContext"];

    function E39(A) {
        return Object.keys(A).some((B) => z39.includes(B))
    }
    Jb0.applyDebugIds = Yb0;
    Jb0.applyDebugMeta = Wb0;
    Jb0.parseEventHintOrCaptureContext = C39;
    Jb0.prepareEvent = W39
});
var nH = E((Kb0) => {
    Object.defineProperty(Kb0, "__esModule", {
        value: !0
    });
    var XO = EA(),
        N39 = Ol(),
        LJ1 = vG(),
        dD = eq(),
        Cc1 = Tl(),
        L39 = $J1();

    function M39(A, B) {
        return dD.getCurrentHub().captureException(A, L39.parseEventHintOrCaptureContext(B))
    }

    function R39(A, B) {
        let Q = typeof B === "string" ? B : void 0,
            Z = typeof B !== "string" ? {
                captureContext: B
            } : void 0;
        return dD.getCurrentHub().captureMessage(A, Q, Z)
    }

    function O39(A, B) {
        return dD.getCurrentHub().captureEvent(A, B)
    }

    function T39(A) {
        dD.getCurrentHub().configureScope(A)
    }

    function P39(A, B) {
        dD.getCurrentHub().addBreadcrumb(A, B)
    }

    function S39(A, B) {
        dD.getCurrentHub().setContext(A, B)
    }

    function j39(A) {
        dD.getCurrentHub().setExtras(A)
    }

    function y39(A, B) {
        dD.getCurrentHub().setExtra(A, B)
    }

    function k39(A) {
        dD.getCurrentHub().setTags(A)
    }

    function _39(A, B) {
        dD.getCurrentHub().setTag(A, B)
    }

    function x39(A) {
        dD.getCurrentHub().setUser(A)
    }

    function Xb0(...A) {
        let B = dD.getCurrentHub();
        if (A.length === 2) {
            let [Q, Z] = A;
            if (!Q) return B.withScope(Z);
            return B.withScope(() => {
                return B.getStackTop().scope = Q, Z(Q)
            })
        }
        return B.withScope(A[0])
    }

    function v39(A) {
        return dD.runWithAsyncContext(() => {
            return A(dD.getIsolationScope())
        })
    }

    function b39(A, B) {
        return Xb0((Q) => {
            return Q.setSpan(A), B(Q)
        })
    }

    function f39(A, B) {
        return dD.getCurrentHub().startTransaction({
            ...A
        }, B)
    }

    function Hc1(A, B) {
        let Q = f21(),
            Z = Tf();
        if (!Z) LJ1.DEBUG_BUILD && XO.logger.warn("Cannot capture check-in. No client defined.");
        else if (!Z.captureCheckIn) LJ1.DEBUG_BUILD && XO.logger.warn("Cannot capture check-in. Client does not support sending check-ins.");
        else return Z.captureCheckIn(A, B, Q);
        return XO.uuid4()
    }

    function h39(A, B, Q) {
        let Z = Hc1({
                monitorSlug: A,
                status: "in_progress"
            }, Q),
            D = XO.timestampInSeconds();

        function G(I) {
            Hc1({
                monitorSlug: A,
                status: I,
                checkInId: Z,
                duration: XO.timestampInSeconds() - D
            })
        }
        let F;
        try {
            F = B()
        } catch (I) {
            throw G("error"), I
        }
        if (XO.isThenable(F)) Promise.resolve(F).then(() => {
            G("ok")
        }, () => {
            G("error")
        });
        else G("ok");
        return F
    }
    async function g39(A) {
        let B = Tf();
        if (B) return B.flush(A);
        return LJ1.DEBUG_BUILD && XO.logger.warn("Cannot flush events. No client defined."), Promise.resolve(!1)
    }
    async function u39(A) {
        let B = Tf();
        if (B) return B.close(A);
        return LJ1.DEBUG_BUILD && XO.logger.warn("Cannot flush events and disable SDK. No client defined."), Promise.resolve(!1)
    }

    function m39() {
        return dD.getCurrentHub().lastEventId()
    }

    function Tf() {
        return dD.getCurrentHub().getClient()
    }

    function d39() {
        return !!Tf()
    }

    function f21() {
        return dD.getCurrentHub().getScope()
    }

    function c39(A) {
        let B = Tf(),
            Q = dD.getIsolationScope(),
            Z = f21(),
            {
                release: D,
                environment: G = N39.DEFAULT_ENVIRONMENT
            } = B && B.getOptions() || {},
            {
                userAgent: F
            } = XO.GLOBAL_OBJ.navigator || {},
            I = Cc1.makeSession({
                release: D,
                environment: G,
                user: Z.getUser() || Q.getUser(),
                ...F && {
                    userAgent: F
                },
                ...A
            }),
            Y = Q.getSession();
        if (Y && Y.status === "ok") Cc1.updateSession(Y, {
            status: "exited"
        });
        return zc1(), Q.setSession(I), Z.setSession(I), I
    }

    function zc1() {
        let A = dD.getIsolationScope(),
            B = f21(),
            Q = B.getSession() || A.getSession();
        if (Q) Cc1.closeSession(Q);
        Vb0(), A.setSession(), B.setSession()
    }

    function Vb0() {
        let A = dD.getIsolationScope(),
            B = f21(),
            Q = Tf(),
            Z = B.getSession() || A.getSession();
        if (Z && Q && Q.captureSession) Q.captureSession(Z)
    }

    function l39(A = !1) {
        if (A) {
            zc1();
            return
        }
        Vb0()
    }
    Kb0.addBreadcrumb = P39;
    Kb0.captureCheckIn = Hc1;
    Kb0.captureEvent = O39;
    Kb0.captureException = M39;
    Kb0.captureMessage = R39;
    Kb0.captureSession = l39;
    Kb0.close = u39;
    Kb0.configureScope = T39;
    Kb0.endSession = zc1;
    Kb0.flush = g39;
    Kb0.getClient = Tf;
    Kb0.getCurrentScope = f21;
    Kb0.isInitialized = d39;
    Kb0.lastEventId = m39;
    Kb0.setContext = S39;
    Kb0.setExtra = y39;
    Kb0.setExtras = j39;
    Kb0.setTag = _39;
    Kb0.setTags = k39;
    Kb0.setUser = x39;
    Kb0.startSession = c39;
    Kb0.startTransaction = f39;
    Kb0.withActiveSpan = b39;
    Kb0.withIsolationScope = v39;
    Kb0.withMonitor = h39;
    Kb0.withScope = Xb0
});
var Pl = E((Cb0) => {
    Object.defineProperty(Cb0, "__esModule", {
        value: !0
    });

    function E79(A) {
        return A.transaction
    }
    Cb0.getRootSpan = E79
});
var Pf = E((Eb0) => {
    Object.defineProperty(Eb0, "__esModule", {
        value: !0
    });
    var w79 = EA(),
        $79 = Ol(),
        Hb0 = nH(),
        q79 = Pl(),
        Ec1 = QV();

    function zb0(A, B, Q) {
        let Z = B.getOptions(),
            {
                publicKey: D
            } = B.getDsn() || {},
            {
                segment: G
            } = Q && Q.getUser() || {},
            F = w79.dropUndefinedKeys({
                environment: Z.environment || $79.DEFAULT_ENVIRONMENT,
                release: Z.release,
                user_segment: G,
                public_key: D,
                trace_id: A
            });
        return B.emit && B.emit("createDsc", F), F
    }

    function N79(A) {
        let B = Hb0.getClient();
        if (!B) return {};
        let Q = zb0(Ec1.spanToJSON(A).trace_id || "", B, Hb0.getCurrentScope()),
            Z = q79.getRootSpan(A);
        if (!Z) return Q;
        let D = Z && Z._frozenDynamicSamplingContext;
        if (D) return D;
        let {
            sampleRate: G,
            source: F
        } = Z.metadata;
        if (G != null) Q.sample_rate = `${G}`;
        let I = Ec1.spanToJSON(Z);
        if (F && F !== "url") Q.transaction = I.description;
        return Q.sampled = String(Ec1.spanIsSampled(Z)), B.emit && B.emit("createDsc", Q), Q
    }
    Eb0.getDynamicSamplingContextFromClient = zb0;
    Eb0.getDynamicSamplingContextFromSpan = N79
});
var qJ1 = E((wb0) => {
    Object.defineProperty(wb0, "__esModule", {
        value: !0
    });
    var h21 = EA(),
        R79 = Pf(),
        O79 = Pl(),
        Ub0 = QV();

    function T79(A, B) {
        let {
            fingerprint: Q,
            span: Z,
            breadcrumbs: D,
            sdkProcessingMetadata: G
        } = B;
        if (S79(A, B), Z) k79(A, Z);
        _79(A, Q), j79(A, D), y79(A, G)
    }

    function P79(A, B) {
        let {
            extra: Q,
            tags: Z,
            user: D,
            contexts: G,
            level: F,
            sdkProcessingMetadata: I,
            breadcrumbs: Y,
            fingerprint: W,
            eventProcessors: J,
            attachments: X,
            propagationContext: V,
            transactionName: K,
            span: C
        } = B;
        if (Sl(A, "extra", Q), Sl(A, "tags", Z), Sl(A, "user", D), Sl(A, "contexts", G), Sl(A, "sdkProcessingMetadata", I), F) A.level = F;
        if (K) A.transactionName = K;
        if (C) A.span = C;
        if (Y.length) A.breadcrumbs = [...A.breadcrumbs, ...Y];
        if (W.length) A.fingerprint = [...A.fingerprint, ...W];
        if (J.length) A.eventProcessors = [...A.eventProcessors, ...J];
        if (X.length) A.attachments = [...A.attachments, ...X];
        A.propagationContext = {
            ...A.propagationContext,
            ...V
        }
    }

    function Sl(A, B, Q) {
        if (Q && Object.keys(Q).length) {
            A[B] = {
                ...A[B]
            };
            for (let Z in Q)
                if (Object.prototype.hasOwnProperty.call(Q, Z)) A[B][Z] = Q[Z]
        }
    }

    function S79(A, B) {
        let {
            extra: Q,
            tags: Z,
            user: D,
            contexts: G,
            level: F,
            transactionName: I
        } = B, Y = h21.dropUndefinedKeys(Q);
        if (Y && Object.keys(Y).length) A.extra = {
            ...Y,
            ...A.extra
        };
        let W = h21.dropUndefinedKeys(Z);
        if (W && Object.keys(W).length) A.tags = {
            ...W,
            ...A.tags
        };
        let J = h21.dropUndefinedKeys(D);
        if (J && Object.keys(J).length) A.user = {
            ...J,
            ...A.user
        };
        let X = h21.dropUndefinedKeys(G);
        if (X && Object.keys(X).length) A.contexts = {
            ...X,
            ...A.contexts
        };
        if (F) A.level = F;
        if (I) A.transaction = I
    }

    function j79(A, B) {
        let Q = [...A.breadcrumbs || [], ...B];
        A.breadcrumbs = Q.length ? Q : void 0
    }

    function y79(A, B) {
        A.sdkProcessingMetadata = {
            ...A.sdkProcessingMetadata,
            ...B
        }
    }

    function k79(A, B) {
        A.contexts = {
            trace: Ub0.spanToTraceContext(B),
            ...A.contexts
        };
        let Q = O79.getRootSpan(B);
        if (Q) {
            A.sdkProcessingMetadata = {
                dynamicSamplingContext: R79.getDynamicSamplingContextFromSpan(B),
                ...A.sdkProcessingMetadata
            };
            let Z = Ub0.spanToJSON(Q).description;
            if (Z) A.tags = {
                transaction: Z,
                ...A.tags
            }
        }
    }

    function _79(A, B) {
        if (A.fingerprint = A.fingerprint ? h21.arrayify(A.fingerprint) : [], B) A.fingerprint = A.fingerprint.concat(B);
        if (A.fingerprint && !A.fingerprint.length) delete A.fingerprint
    }
    wb0.applyScopeDataToEvent = T79;
    wb0.mergeAndOverwriteScopeData = Sl;
    wb0.mergeScopeData = P79
});
var NJ1 = E((Nb0) => {
    Object.defineProperty(Nb0, "__esModule", {
        value: !0
    });
    var AN = EA(),
        $b0 = v21(),
        f79 = Tl(),
        h79 = qJ1(),
        g79 = 100,
        MJ1;
    class jl {
        constructor() {
            this._notifyingListeners = !1, this._scopeListeners = [], this._eventProcessors = [], this._breadcrumbs = [], this._attachments = [], this._user = {}, this._tags = {}, this._extra = {}, this._contexts = {}, this._sdkProcessingMetadata = {}, this._propagationContext = qb0()
        }
        static clone(A) {
            return A ? A.clone() : new jl
        }
        clone() {
            let A = new jl;
            return A._breadcrumbs = [...this._breadcrumbs], A._tags = {
                ...this._tags
            }, A._extra = {
                ...this._extra
            }, A._contexts = {
                ...this._contexts
            }, A._user = this._user, A._level = this._level, A._span = this._span, A._session = this._session, A._transactionName = this._transactionName, A._fingerprint = this._fingerprint, A._eventProcessors = [...this._eventProcessors], A._requestSession = this._requestSession, A._attachments = [...this._attachments], A._sdkProcessingMetadata = {
                ...this._sdkProcessingMetadata
            }, A._propagationContext = {
                ...this._propagationContext
            }, A._client = this._client, A
        }
        setClient(A) {
            this._client = A
        }
        getClient() {
            return this._client
        }
        addScopeListener(A) {
            this._scopeListeners.push(A)
        }
        addEventProcessor(A) {
            return this._eventProcessors.push(A), this
        }
        setUser(A) {
            if (this._user = A || {
                    email: void 0,
                    id: void 0,
                    ip_address: void 0,
                    segment: void 0,
                    username: void 0
                }, this._session) f79.updateSession(this._session, {
                user: A
            });
            return this._notifyScopeListeners(), this
        }
        getUser() {
            return this._user
        }
        getRequestSession() {
            return this._requestSession
        }
        setRequestSession(A) {
            return this._requestSession = A, this
        }
        setTags(A) {
            return this._tags = {
                ...this._tags,
                ...A
            }, this._notifyScopeListeners(), this
        }
        setTag(A, B) {
            return this._tags = {
                ...this._tags,
                [A]: B
            }, this._notifyScopeListeners(), this
        }
        setExtras(A) {
            return this._extra = {
                ...this._extra,
                ...A
            }, this._notifyScopeListeners(), this
        }
        setExtra(A, B) {
            return this._extra = {
                ...this._extra,
                [A]: B
            }, this._notifyScopeListeners(), this
        }
        setFingerprint(A) {
            return this._fingerprint = A, this._notifyScopeListeners(), this
        }
        setLevel(A) {
            return this._level = A, this._notifyScopeListeners(), this
        }
        setTransactionName(A) {
            return this._transactionName = A, this._notifyScopeListeners(), this
        }
        setContext(A, B) {
            if (B === null) delete this._contexts[A];
            else this._contexts[A] = B;
            return this._notifyScopeListeners(), this
        }
        setSpan(A) {
            return this._span = A, this._notifyScopeListeners(), this
        }
        getSpan() {
            return this._span
        }
        getTransaction() {
            let A = this._span;
            return A && A.transaction
        }
        setSession(A) {
            if (!A) delete this._session;
            else this._session = A;
            return this._notifyScopeListeners(), this
        }
        getSession() {
            return this._session
        }
        update(A) {
            if (!A) return this;
            let B = typeof A === "function" ? A(this) : A;
            if (B instanceof jl) {
                let Q = B.getScopeData();
                if (this._tags = {
                        ...this._tags,
                        ...Q.tags
                    }, this._extra = {
                        ...this._extra,
                        ...Q.extra
                    }, this._contexts = {
                        ...this._contexts,
                        ...Q.contexts
                    }, Q.user && Object.keys(Q.user).length) this._user = Q.user;
                if (Q.level) this._level = Q.level;
                if (Q.fingerprint.length) this._fingerprint = Q.fingerprint;
                if (B.getRequestSession()) this._requestSession = B.getRequestSession();
                if (Q.propagationContext) this._propagationContext = Q.propagationContext
            } else if (AN.isPlainObject(B)) {
                let Q = A;
                if (this._tags = {
                        ...this._tags,
                        ...Q.tags
                    }, this._extra = {
                        ...this._extra,
                        ...Q.extra
                    }, this._contexts = {
                        ...this._contexts,
                        ...Q.contexts
                    }, Q.user) this._user = Q.user;
                if (Q.level) this._level = Q.level;
                if (Q.fingerprint) this._fingerprint = Q.fingerprint;
                if (Q.requestSession) this._requestSession = Q.requestSession;
                if (Q.propagationContext) this._propagationContext = Q.propagationContext
            }
            return this
        }
        clear() {
            return this._breadcrumbs = [], this._tags = {}, this._extra = {}, this._user = {}, this._contexts = {}, this._level = void 0, this._transactionName = void 0, this._fingerprint = void 0, this._requestSession = void 0, this._span = void 0, this._session = void 0, this._notifyScopeListeners(), this._attachments = [], this._propagationContext = qb0(), this
        }
        addBreadcrumb(A, B) {
            let Q = typeof B === "number" ? B : g79;
            if (Q <= 0) return this;
            let Z = {
                    timestamp: AN.dateTimestampInSeconds(),
                    ...A
                },
                D = this._breadcrumbs;
            return D.push(Z), this._breadcrumbs = D.length > Q ? D.slice(-Q) : D, this._notifyScopeListeners(), this
        }
        getLastBreadcrumb() {
            return this._breadcrumbs[this._breadcrumbs.length - 1]
        }
        clearBreadcrumbs() {
            return this._breadcrumbs = [], this._notifyScopeListeners(), this
        }
        addAttachment(A) {
            return this._attachments.push(A), this
        }
        getAttachments() {
            return this.getScopeData().attachments
        }
        clearAttachments() {
            return this._attachments = [], this
        }
        getScopeData() {
            let {
                _breadcrumbs: A,
                _attachments: B,
                _contexts: Q,
                _tags: Z,
                _extra: D,
                _user: G,
                _level: F,
                _fingerprint: I,
                _eventProcessors: Y,
                _propagationContext: W,
                _sdkProcessingMetadata: J,
                _transactionName: X,
                _span: V
            } = this;
            return {
                breadcrumbs: A,
                attachments: B,
                contexts: Q,
                tags: Z,
                extra: D,
                user: G,
                level: F,
                fingerprint: I || [],
                eventProcessors: Y,
                propagationContext: W,
                sdkProcessingMetadata: J,
                transactionName: X,
                span: V
            }
        }
        applyToEvent(A, B = {}, Q = []) {
            h79.applyScopeDataToEvent(A, this.getScopeData());
            let Z = [...Q, ...$b0.getGlobalEventProcessors(), ...this._eventProcessors];
            return $b0.notifyEventProcessors(Z, A, B)
        }
        setSDKProcessingMetadata(A) {
            return this._sdkProcessingMetadata = {
                ...this._sdkProcessingMetadata,
                ...A
            }, this
        }
        setPropagationContext(A) {
            return this._propagationContext = A, this
        }
        getPropagationContext() {
            return this._propagationContext
        }
        captureException(A, B) {
            let Q = B && B.event_id ? B.event_id : AN.uuid4();
            if (!this._client) return AN.logger.warn("No client configured on scope - will not capture exception!"), Q;
            let Z = new Error("Sentry syntheticException");
            return this._client.captureException(A, {
                originalException: A,
                syntheticException: Z,
                ...B,
                event_id: Q
            }, this), Q
        }
        captureMessage(A, B, Q) {
            let Z = Q && Q.event_id ? Q.event_id : AN.uuid4();
            if (!this._client) return AN.logger.warn("No client configured on scope - will not capture message!"), Z;
            let D = new Error(A);
            return this._client.captureMessage(A, B, {
                originalException: A,
                syntheticException: D,
                ...Q,
                event_id: Z
            }, this), Z
        }
        captureEvent(A, B) {
            let Q = B && B.event_id ? B.event_id : AN.uuid4();
            if (!this._client) return AN.logger.warn("No client configured on scope - will not capture event!"), Q;
            return this._client.captureEvent(A, {
                ...B,
                event_id: Q
            }, this), Q
        }
        _notifyScopeListeners() {
            if (!this._notifyingListeners) this._notifyingListeners = !0, this._scopeListeners.forEach((A) => {
                A(this)
            }), this._notifyingListeners = !1
        }
    }

    function u79() {
        if (!MJ1) MJ1 = new jl;
        return MJ1
    }

    function m79(A) {
        MJ1 = A
    }

    function qb0() {
        return {
            traceId: AN.uuid4(),
            spanId: AN.uuid4().substring(16)
        }
    }
    Nb0.Scope = jl;
    Nb0.getGlobalScope = u79;
    Nb0.setGlobalScope = m79
});
var RJ1 = E((Lb0) => {
    Object.defineProperty(Lb0, "__esModule", {
        value: !0
    });
    var p79 = "7.120.3";
    Lb0.SDK_VERSION = p79
});
var eq = E((Pb0) => {
    Object.defineProperty(Pb0, "__esModule", {
        value: !0
    });
    var gJ = EA(),
        n79 = Ol(),
        Uc1 = vG(),
        Mb0 = NJ1(),
        wc1 = Tl(),
        a79 = RJ1(),
        OJ1 = parseFloat(a79.SDK_VERSION),
        s79 = 100;
    class u21 {
        constructor(A, B, Q, Z = OJ1) {
            this._version = Z;
            let D;
            if (!B) D = new Mb0.Scope, D.setClient(A);
            else D = B;
            let G;
            if (!Q) G = new Mb0.Scope, G.setClient(A);
            else G = Q;
            if (this._stack = [{
                    scope: D
                }], A) this.bindClient(A);
            this._isolationScope = G
        }
        isOlderThan(A) {
            return this._version < A
        }
        bindClient(A) {
            let B = this.getStackTop();
            if (B.client = A, B.scope.setClient(A), A && A.setupIntegrations) A.setupIntegrations()
        }
        pushScope() {
            let A = this.getScope().clone();
            return this.getStack().push({
                client: this.getClient(),
                scope: A
            }), A
        }
        popScope() {
            if (this.getStack().length <= 1) return !1;
            return !!this.getStack().pop()
        }
        withScope(A) {
            let B = this.pushScope(),
                Q;
            try {
                Q = A(B)
            } catch (Z) {
                throw this.popScope(), Z
            }
            if (gJ.isThenable(Q)) return Q.then((Z) => {
                return this.popScope(), Z
            }, (Z) => {
                throw this.popScope(), Z
            });
            return this.popScope(), Q
        }
        getClient() {
            return this.getStackTop().client
        }
        getScope() {
            return this.getStackTop().scope
        }
        getIsolationScope() {
            return this._isolationScope
        }
        getStack() {
            return this._stack
        }
        getStackTop() {
            return this._stack[this._stack.length - 1]
        }
        captureException(A, B) {
            let Q = this._lastEventId = B && B.event_id ? B.event_id : gJ.uuid4(),
                Z = new Error("Sentry syntheticException");
            return this.getScope().captureException(A, {
                originalException: A,
                syntheticException: Z,
                ...B,
                event_id: Q
            }), Q
        }
        captureMessage(A, B, Q) {
            let Z = this._lastEventId = Q && Q.event_id ? Q.event_id : gJ.uuid4(),
                D = new Error(A);
            return this.getScope().captureMessage(A, B, {
                originalException: A,
                syntheticException: D,
                ...Q,
                event_id: Z
            }), Z
        }
        captureEvent(A, B) {
            let Q = B && B.event_id ? B.event_id : gJ.uuid4();
            if (!A.type) this._lastEventId = Q;
            return this.getScope().captureEvent(A, {
                ...B,
                event_id: Q
            }), Q
        }
        lastEventId() {
            return this._lastEventId
        }
        addBreadcrumb(A, B) {
            let {
                scope: Q,
                client: Z
            } = this.getStackTop();
            if (!Z) return;
            let {
                beforeBreadcrumb: D = null,
                maxBreadcrumbs: G = s79
            } = Z.getOptions && Z.getOptions() || {};
            if (G <= 0) return;
            let I = {
                    timestamp: gJ.dateTimestampInSeconds(),
                    ...A
                },
                Y = D ? gJ.consoleSandbox(() => D(I, B)) : I;
            if (Y === null) return;
            if (Z.emit) Z.emit("beforeAddBreadcrumb", Y, B);
            Q.addBreadcrumb(Y, G)
        }
        setUser(A) {
            this.getScope().setUser(A), this.getIsolationScope().setUser(A)
        }
        setTags(A) {
            this.getScope().setTags(A), this.getIsolationScope().setTags(A)
        }
        setExtras(A) {
            this.getScope().setExtras(A), this.getIsolationScope().setExtras(A)
        }
        setTag(A, B) {
            this.getScope().setTag(A, B), this.getIsolationScope().setTag(A, B)
        }
        setExtra(A, B) {
            this.getScope().setExtra(A, B), this.getIsolationScope().setExtra(A, B)
        }
        setContext(A, B) {
            this.getScope().setContext(A, B), this.getIsolationScope().setContext(A, B)
        }
        configureScope(A) {
            let {
                scope: B,
                client: Q
            } = this.getStackTop();
            if (Q) A(B)
        }
        run(A) {
            let B = $c1(this);
            try {
                A(this)
            } finally {
                $c1(B)
            }
        }
        getIntegration(A) {
            let B = this.getClient();
            if (!B) return null;
            try {
                return B.getIntegration(A)
            } catch (Q) {
                return Uc1.DEBUG_BUILD && gJ.logger.warn(`Cannot retrieve integration ${A.id} from the current Hub`), null
            }
        }
        startTransaction(A, B) {
            let Q = this._callExtensionMethod("startTransaction", A, B);
            if (Uc1.DEBUG_BUILD && !Q)
                if (!this.getClient()) gJ.logger.warn("Tracing extension 'startTransaction' is missing. You should 'init' the SDK before calling 'startTransaction'");
                else gJ.logger.warn(`Tracing extension 'startTransaction' has not been added. Call 'addTracingExtensions' before calling 'init':
Sentry.addTracingExtensions();
Sentry.init({...});
`);
            return Q
        }
        traceHeaders() {
            return this._callExtensionMethod("traceHeaders")
        }
        captureSession(A = !1) {
            if (A) return this.endSession();
            this._sendSessionUpdate()
        }
        endSession() {
            let B = this.getStackTop().scope,
                Q = B.getSession();
            if (Q) wc1.closeSession(Q);
            this._sendSessionUpdate(), B.setSession()
        }
        startSession(A) {
            let {
                scope: B,
                client: Q
            } = this.getStackTop(), {
                release: Z,
                environment: D = n79.DEFAULT_ENVIRONMENT
            } = Q && Q.getOptions() || {}, {
                userAgent: G
            } = gJ.GLOBAL_OBJ.navigator || {}, F = wc1.makeSession({
                release: Z,
                environment: D,
                user: B.getUser(),
                ...G && {
                    userAgent: G
                },
                ...A
            }), I = B.getSession && B.getSession();
            if (I && I.status === "ok") wc1.updateSession(I, {
                status: "exited"
            });
            return this.endSession(), B.setSession(F), F
        }
        shouldSendDefaultPii() {
            let A = this.getClient(),
                B = A && A.getOptions();
            return Boolean(B && B.sendDefaultPii)
        }
        _sendSessionUpdate() {
            let {
                scope: A,
                client: B
            } = this.getStackTop(), Q = A.getSession();
            if (Q && B && B.captureSession) B.captureSession(Q)
        }
        _callExtensionMethod(A, ...B) {
            let Z = Sf().__SENTRY__;
            if (Z && Z.extensions && typeof Z.extensions[A] === "function") return Z.extensions[A].apply(this, B);
            Uc1.DEBUG_BUILD && gJ.logger.warn(`Extension method ${A} couldn't be found, doing nothing.`)
        }
    }

    function Sf() {
        return gJ.GLOBAL_OBJ.__SENTRY__ = gJ.GLOBAL_OBJ.__SENTRY__ || {
            extensions: {},
            hub: void 0
        }, gJ.GLOBAL_OBJ
    }

    function $c1(A) {
        let B = Sf(),
            Q = g21(B);
        return TJ1(B, A), Q
    }

    function Rb0() {
        let A = Sf();
        if (A.__SENTRY__ && A.__SENTRY__.acs) {
            let B = A.__SENTRY__.acs.getCurrentHub();
            if (B) return B
        }
        return Ob0(A)
    }

    function r79() {
        return Rb0().getIsolationScope()
    }

    function Ob0(A = Sf()) {
        if (!Tb0(A) || g21(A).isOlderThan(OJ1)) TJ1(A, new u21);
        return g21(A)
    }

    function o79(A, B = Ob0()) {
        if (!Tb0(A) || g21(A).isOlderThan(OJ1)) {
            let Q = B.getClient(),
                Z = B.getScope(),
                D = B.getIsolationScope();
            TJ1(A, new u21(Q, Z.clone(), D.clone()))
        }
    }

    function t79(A) {
        let B = Sf();
        B.__SENTRY__ = B.__SENTRY__ || {}, B.__SENTRY__.acs = A
    }

    function e79(A, B = {}) {
        let Q = Sf();
        if (Q.__SENTRY__ && Q.__SENTRY__.acs) return Q.__SENTRY__.acs.runWithAsyncContext(A, B);
        return A()
    }

    function Tb0(A) {
        return !!(A && A.__SENTRY__ && A.__SENTRY__.hub)
    }

    function g21(A) {
        return gJ.getGlobalSingleton("hub", () => new u21, A)
    }

    function TJ1(A, B) {
        if (!A) return !1;
        let Q = A.__SENTRY__ = A.__SENTRY__ || {};
        return Q.hub = B, !0
    }
    Pb0.API_VERSION = OJ1;
    Pb0.Hub = u21;
    Pb0.ensureHubOnCarrier = o79;
    Pb0.getCurrentHub = Rb0;
    Pb0.getHubFromCarrier = g21;
    Pb0.getIsolationScope = r79;
    Pb0.getMainCarrier = Sf;
    Pb0.makeMain = $c1;
    Pb0.runWithAsyncContext = e79;
    Pb0.setAsyncContextStrategy = t79;
    Pb0.setHubOnCarrier = TJ1
});
var PJ1 = E((jb0) => {
    Object.defineProperty(jb0, "__esModule", {
        value: !0
    });
    var Sb0 = EA(),
        XZ9 = eq();

    function VZ9(A) {
        return (A || XZ9.getCurrentHub()).getScope().getTransaction()
    }
    var KZ9 = Sb0.extractTraceparentData;
    jb0.stripUrlQueryAndFragment = Sb0.stripUrlQueryAndFragment;
    jb0.extractTraceparentData = KZ9;
    jb0.getActiveTransaction = VZ9
});
var SJ1 = E((kb0) => {
    Object.defineProperty(kb0, "__esModule", {
        value: !0
    });
    var qc1 = EA(),
        EZ9 = vG(),
        UZ9 = PJ1(),
        yb0 = !1;

    function wZ9() {
        if (yb0) return;
        yb0 = !0, qc1.addGlobalErrorInstrumentationHandler(Nc1), qc1.addGlobalUnhandledRejectionInstrumentationHandler(Nc1)
    }

    function Nc1() {
        let A = UZ9.getActiveTransaction();
        if (A) EZ9.DEBUG_BUILD && qc1.logger.log("[Tracing] Transaction: internal_error -> Global error occured"), A.setStatus("internal_error")
    }
    Nc1.tag = "sentry_tracingErrorCallback";
    kb0.registerErrorInstrumentation = wZ9
});
var yl = E((_b0) => {
    Object.defineProperty(_b0, "__esModule", {
        value: !0
    });
    _b0.SpanStatus = void 0;
    (function(A) {
        A.Ok = "ok";
        let Q = "deadline_exceeded";
        A.DeadlineExceeded = Q;
        let Z = "unauthenticated";
        A.Unauthenticated = Z;
        let D = "permission_denied";
        A.PermissionDenied = D;
        let G = "not_found";
        A.NotFound = G;
        let F = "resource_exhausted";
        A.ResourceExhausted = F;
        let I = "invalid_argument";
        A.InvalidArgument = I;
        let Y = "unimplemented";
        A.Unimplemented = Y;
        let W = "unavailable";
        A.Unavailable = W;
        let J = "internal_error";
        A.InternalError = J;
        let X = "unknown_error";
        A.UnknownError = X;
        let V = "cancelled";
        A.Cancelled = V;
        let K = "already_exists";
        A.AlreadyExists = K;
        let C = "failed_precondition";
        A.FailedPrecondition = C;
        let H = "aborted";
        A.Aborted = H;
        let z = "out_of_range";
        A.OutOfRange = z;
        let $ = "data_loss";
        A.DataLoss = $
    })(_b0.SpanStatus || (_b0.SpanStatus = {}));

    function Mc1(A) {
        if (A < 400 && A >= 100) return "ok";
        if (A >= 400 && A < 500) switch (A) {
            case 401:
                return "unauthenticated";
            case 403:
                return "permission_denied";
            case 404:
                return "not_found";
            case 409:
                return "already_exists";
            case 413:
                return "failed_precondition";
            case 429:
                return "resource_exhausted";
            default:
                return "invalid_argument"
        }
        if (A >= 500 && A < 600) switch (A) {
            case 501:
                return "unimplemented";
            case 503:
                return "unavailable";
            case 504:
                return "deadline_exceeded";
            default:
                return "internal_error"
        }
        return "unknown_error"
    }
    var qZ9 = Mc1;

    function NZ9(A, B) {
        A.setTag("http.status_code", String(B)), A.setData("http.response.status_code", B);
        let Q = Mc1(B);
        if (Q !== "unknown_error") A.setStatus(Q)
    }
    _b0.getSpanStatusFromHttpCode = Mc1;
    _b0.setHttpStatus = NZ9;
    _b0.spanStatusfromHttpCode = qZ9
});
var Rc1 = E((xb0) => {
    Object.defineProperty(xb0, "__esModule", {
        value: !0
    });
    var OZ9 = EA();

    function TZ9(A, B, Q = () => {}) {
        let Z;
        try {
            Z = A()
        } catch (D) {
            throw B(D), Q(), D
        }
        return PZ9(Z, B, Q)
    }

    function PZ9(A, B, Q) {
        if (OZ9.isThenable(A)) return A.then((Z) => {
            return Q(), Z
        }, (Z) => {
            throw B(Z), Q(), Z
        });
        return Q(), A
    }
    xb0.handleCallbackErrors = TZ9
});
var jJ1 = E((vb0) => {
    Object.defineProperty(vb0, "__esModule", {
        value: !0
    });
    var jZ9 = nH();

    function yZ9(A) {
        if (typeof __SENTRY_TRACING__ === "boolean" && !__SENTRY_TRACING__) return !1;
        let B = jZ9.getClient(),
            Q = A || B && B.getOptions();
        return !!Q && (Q.enableTracing || ("tracesSampleRate" in Q) || ("tracesSampler" in Q))
    }
    vb0.hasTracingEnabled = yZ9
});
var xJ1 = E((mb0) => {
    Object.defineProperty(mb0, "__esModule", {
        value: !0
    });
    var m21 = EA(),
        _Z9 = vG(),
        sj = eq(),
        yJ1 = QV();
    SJ1();
    yl();
    var xZ9 = Pf(),
        kl = nH(),
        Oc1 = Rc1(),
        bb0 = jJ1();

    function vZ9(A, B, Q = () => {}, Z = () => {}) {
        let D = sj.getCurrentHub(),
            G = kl.getCurrentScope(),
            F = G.getSpan(),
            I = _J1(A),
            Y = kJ1(D, {
                parentSpan: F,
                spanContext: I,
                forceTransaction: !1,
                scope: G
            });
        return G.setSpan(Y), Oc1.handleCallbackErrors(() => B(Y), (W) => {
            Y && Y.setStatus("internal_error"), Q(W, Y)
        }, () => {
            Y && Y.end(), G.setSpan(F), Z()
        })
    }

    function fb0(A, B) {
        let Q = _J1(A);
        return sj.runWithAsyncContext(() => {
            return kl.withScope(A.scope, (Z) => {
                let D = sj.getCurrentHub(),
                    G = Z.getSpan(),
                    I = A.onlyIfParent && !G ? void 0 : kJ1(D, {
                        parentSpan: G,
                        spanContext: Q,
                        forceTransaction: A.forceTransaction,
                        scope: Z
                    });
                return Oc1.handleCallbackErrors(() => B(I), () => {
                    if (I) {
                        let {
                            status: Y
                        } = yJ1.spanToJSON(I);
                        if (!Y || Y === "ok") I.setStatus("internal_error")
                    }
                }, () => I && I.end())
            })
        })
    }
    var bZ9 = fb0;

    function fZ9(A, B) {
        let Q = _J1(A);
        return sj.runWithAsyncContext(() => {
            return kl.withScope(A.scope, (Z) => {
                let D = sj.getCurrentHub(),
                    G = Z.getSpan(),
                    I = A.onlyIfParent && !G ? void 0 : kJ1(D, {
                        parentSpan: G,
                        spanContext: Q,
                        forceTransaction: A.forceTransaction,
                        scope: Z
                    });

                function Y() {
                    I && I.end()
                }
                return Oc1.handleCallbackErrors(() => B(I, Y), () => {
                    if (I && I.isRecording()) {
                        let {
                            status: W
                        } = yJ1.spanToJSON(I);
                        if (!W || W === "ok") I.setStatus("internal_error")
                    }
                })
            })
        })
    }

    function hZ9(A) {
        if (!bb0.hasTracingEnabled()) return;
        let B = _J1(A),
            Q = sj.getCurrentHub(),
            Z = A.scope ? A.scope.getSpan() : hb0();
        if (A.onlyIfParent && !Z) return;
        let F = (A.scope || kl.getCurrentScope()).clone();
        return kJ1(Q, {
            parentSpan: Z,
            spanContext: B,
            forceTransaction: A.forceTransaction,
            scope: F
        })
    }

    function hb0() {
        return kl.getCurrentScope().getSpan()
    }
    var gZ9 = ({
        sentryTrace: A,
        baggage: B
    }, Q) => {
        let Z = kl.getCurrentScope(),
            {
                traceparentData: D,
                dynamicSamplingContext: G,
                propagationContext: F
            } = m21.tracingContextFromHeaders(A, B);
        if (Z.setPropagationContext(F), _Z9.DEBUG_BUILD && D) m21.logger.log(`[Tracing] Continuing trace ${D.traceId}.`);
        let I = {
            ...D,
            metadata: m21.dropUndefinedKeys({
                dynamicSamplingContext: G
            })
        };
        if (!Q) return I;
        return sj.runWithAsyncContext(() => {
            return Q(I)
        })
    };

    function kJ1(A, {
        parentSpan: B,
        spanContext: Q,
        forceTransaction: Z,
        scope: D
    }) {
        if (!bb0.hasTracingEnabled()) return;
        let G = sj.getIsolationScope(),
            F;
        if (B && !Z) F = B.startChild(Q);
        else if (B) {
            let I = xZ9.getDynamicSamplingContextFromSpan(B),
                {
                    traceId: Y,
                    spanId: W
                } = B.spanContext(),
                J = yJ1.spanIsSampled(B);
            F = A.startTransaction({
                traceId: Y,
                parentSpanId: W,
                parentSampled: J,
                ...Q,
                metadata: {
                    dynamicSamplingContext: I,
                    ...Q.metadata
                }
            })
        } else {
            let {
                traceId: I,
                dsc: Y,
                parentSpanId: W,
                sampled: J
            } = {
                ...G.getPropagationContext(),
                ...D.getPropagationContext()
            };
            F = A.startTransaction({
                traceId: I,
                parentSpanId: W,
                parentSampled: J,
                ...Q,
                metadata: {
                    dynamicSamplingContext: Y,
                    ...Q.metadata
                }
            })
        }
        return D.setSpan(F), uZ9(F, D, G), F
    }

    function _J1(A) {
        if (A.startTime) {
            let B = {
                ...A
            };
            return B.startTimestamp = yJ1.spanTimeInputToSeconds(A.startTime), delete B.startTime, B
        }
        return A
    }
    var gb0 = "_sentryScope",
        ub0 = "_sentryIsolationScope";

    function uZ9(A, B, Q) {
        if (A) m21.addNonEnumerableProperty(A, ub0, Q), m21.addNonEnumerableProperty(A, gb0, B)
    }

    function mZ9(A) {
        return {
            scope: A[gb0],
            isolationScope: A[ub0]
        }
    }
    mb0.continueTrace = gZ9;
    mb0.getActiveSpan = hb0;
    mb0.getCapturedScopesOnSpan = mZ9;
    mb0.startActiveSpan = bZ9;
    mb0.startInactiveSpan = hZ9;
    mb0.startSpan = fb0;
    mb0.startSpanManual = fZ9;
    mb0.trace = vZ9
});
var c21 = E((cb0) => {
    Object.defineProperty(cb0, "__esModule", {
        value: !0
    });
    var rZ9 = EA();
    vG();
    SJ1();
    yl();
    var oZ9 = xJ1(),
        d21;

    function db0(A) {
        return d21 ? d21.get(A) : void 0
    }

    function tZ9(A) {
        let B = db0(A);
        if (!B) return;
        let Q = {};
        for (let [, [Z, D]] of B) {
            if (!Q[Z]) Q[Z] = [];
            Q[Z].push(rZ9.dropUndefinedKeys(D))
        }
        return Q
    }

    function eZ9(A, B, Q, Z, D, G) {
        let F = oZ9.getActiveSpan();
        if (F) {
            let I = db0(F) || new Map,
                Y = `${A}:${B}@${Z}`,
                W = I.get(G);
            if (W) {
                let [, J] = W;
                I.set(G, [Y, {
                    min: Math.min(J.min, Q),
                    max: Math.max(J.max, Q),
                    count: J.count += 1,
                    sum: J.sum += Q,
                    tags: J.tags
                }])
            } else I.set(G, [Y, {
                min: Q,
                max: Q,
                count: 1,
                sum: Q,
                tags: D
            }]);
            if (!d21) d21 = new WeakMap;
            d21.set(F, I)
        }
    }
    cb0.getMetricSummaryJsonForSpan = tZ9;
    cb0.updateMetricSummaryOnActiveSpan = eZ9
});
var l21 = E((lb0) => {
    Object.defineProperty(lb0, "__esModule", {
        value: !0
    });
    var QD9 = "sentry.source",
        ZD9 = "sentry.sample_rate",
        DD9 = "sentry.op",
        GD9 = "sentry.origin",
        FD9 = "profile_id";
    lb0.SEMANTIC_ATTRIBUTE_PROFILE_ID = FD9;
    lb0.SEMANTIC_ATTRIBUTE_SENTRY_OP = DD9;
    lb0.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN = GD9;
    lb0.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE = ZD9;
    lb0.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE = QD9
});
var vJ1 = E((ab0) => {
    Object.defineProperty(ab0, "__esModule", {
        value: !0
    });
    var jf = EA(),
        pb0 = vG(),
        VD9 = c21(),
        VO = l21(),
        ib0 = Pl(),
        _l = QV(),
        KD9 = yl();
    class nb0 {
        constructor(A = 1000) {
            this._maxlen = A, this.spans = []
        }
        add(A) {
            if (this.spans.length > this._maxlen) A.spanRecorder = void 0;
            else this.spans.push(A)
        }
    }
    class Tc1 {
        constructor(A = {}) {
            if (this._traceId = A.traceId || jf.uuid4(), this._spanId = A.spanId || jf.uuid4().substring(16), this._startTime = A.startTimestamp || jf.timestampInSeconds(), this.tags = A.tags ? {
                    ...A.tags
                } : {}, this.data = A.data ? {
                    ...A.data
                } : {}, this.instrumenter = A.instrumenter || "sentry", this._attributes = {}, this.setAttributes({
                    [VO.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: A.origin || "manual",
                    [VO.SEMANTIC_ATTRIBUTE_SENTRY_OP]: A.op,
                    ...A.attributes
                }), this._name = A.name || A.description, A.parentSpanId) this._parentSpanId = A.parentSpanId;
            if ("sampled" in A) this._sampled = A.sampled;
            if (A.status) this._status = A.status;
            if (A.endTimestamp) this._endTime = A.endTimestamp;
            if (A.exclusiveTime !== void 0) this._exclusiveTime = A.exclusiveTime;
            this._measurements = A.measurements ? {
                ...A.measurements
            } : {}
        }
        get name() {
            return this._name || ""
        }
        set name(A) {
            this.updateName(A)
        }
        get description() {
            return this._name
        }
        set description(A) {
            this._name = A
        }
        get traceId() {
            return this._traceId
        }
        set traceId(A) {
            this._traceId = A
        }
        get spanId() {
            return this._spanId
        }
        set spanId(A) {
            this._spanId = A
        }
        set parentSpanId(A) {
            this._parentSpanId = A
        }
        get parentSpanId() {
            return this._parentSpanId
        }
        get sampled() {
            return this._sampled
        }
        set sampled(A) {
            this._sampled = A
        }
        get attributes() {
            return this._attributes
        }
        set attributes(A) {
            this._attributes = A
        }
        get startTimestamp() {
            return this._startTime
        }
        set startTimestamp(A) {
            this._startTime = A
        }
        get endTimestamp() {
            return this._endTime
        }
        set endTimestamp(A) {
            this._endTime = A
        }
        get status() {
            return this._status
        }
        set status(A) {
            this._status = A
        }
        get op() {
            return this._attributes[VO.SEMANTIC_ATTRIBUTE_SENTRY_OP]
        }
        set op(A) {
            this.setAttribute(VO.SEMANTIC_ATTRIBUTE_SENTRY_OP, A)
        }
        get origin() {
            return this._attributes[VO.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]
        }
        set origin(A) {
            this.setAttribute(VO.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, A)
        }
        spanContext() {
            let {
                _spanId: A,
                _traceId: B,
                _sampled: Q
            } = this;
            return {
                spanId: A,
                traceId: B,
                traceFlags: Q ? _l.TRACE_FLAG_SAMPLED : _l.TRACE_FLAG_NONE
            }
        }
        startChild(A) {
            let B = new Tc1({
                ...A,
                parentSpanId: this._spanId,
                sampled: this._sampled,
                traceId: this._traceId
            });
            if (B.spanRecorder = this.spanRecorder, B.spanRecorder) B.spanRecorder.add(B);
            let Q = ib0.getRootSpan(this);
            if (B.transaction = Q, pb0.DEBUG_BUILD && Q) {
                let Z = A && A.op || "< unknown op >",
                    D = _l.spanToJSON(B).description || "< unknown name >",
                    G = Q.spanContext().spanId,
                    F = `[Tracing] Starting '${Z}' span on transaction '${D}' (${G}).`;
                jf.logger.log(F), this._logMessage = F
            }
            return B
        }
        setTag(A, B) {
            return this.tags = {
                ...this.tags,
                [A]: B
            }, this
        }
        setData(A, B) {
            return this.data = {
                ...this.data,
                [A]: B
            }, this
        }
        setAttribute(A, B) {
            if (B === void 0) delete this._attributes[A];
            else this._attributes[A] = B
        }
        setAttributes(A) {
            Object.keys(A).forEach((B) => this.setAttribute(B, A[B]))
        }
        setStatus(A) {
            return this._status = A, this
        }
        setHttpStatus(A) {
            return KD9.setHttpStatus(this, A), this
        }
        setName(A) {
            this.updateName(A)
        }
        updateName(A) {
            return this._name = A, this
        }
        isSuccess() {
            return this._status === "ok"
        }
        finish(A) {
            return this.end(A)
        }
        end(A) {
            if (this._endTime) return;
            let B = ib0.getRootSpan(this);
            if (pb0.DEBUG_BUILD && B && B.spanContext().spanId !== this._spanId) {
                let Q = this._logMessage;
                if (Q) jf.logger.log(Q.replace("Starting", "Finishing"))
            }
            this._endTime = _l.spanTimeInputToSeconds(A)
        }
        toTraceparent() {
            return _l.spanToTraceHeader(this)
        }
        toContext() {
            return jf.dropUndefinedKeys({
                data: this._getData(),
                description: this._name,
                endTimestamp: this._endTime,
                op: this.op,
                parentSpanId: this._parentSpanId,
                sampled: this._sampled,
                spanId: this._spanId,
                startTimestamp: this._startTime,
                status: this._status,
                tags: this.tags,
                traceId: this._traceId
            })
        }
        updateWithContext(A) {
            return this.data = A.data || {}, this._name = A.name || A.description, this._endTime = A.endTimestamp, this.op = A.op, this._parentSpanId = A.parentSpanId, this._sampled = A.sampled, this._spanId = A.spanId || this._spanId, this._startTime = A.startTimestamp || this._startTime, this._status = A.status, this.tags = A.tags || {}, this._traceId = A.traceId || this._traceId, this
        }
        getTraceContext() {
            return _l.spanToTraceContext(this)
        }
        getSpanJSON() {
            return jf.dropUndefinedKeys({
                data: this._getData(),
                description: this._name,
                op: this._attributes[VO.SEMANTIC_ATTRIBUTE_SENTRY_OP],
                parent_span_id: this._parentSpanId,
                span_id: this._spanId,
                start_timestamp: this._startTime,
                status: this._status,
                tags: Object.keys(this.tags).length > 0 ? this.tags : void 0,
                timestamp: this._endTime,
                trace_id: this._traceId,
                origin: this._attributes[VO.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN],
                _metrics_summary: VD9.getMetricSummaryJsonForSpan(this),
                profile_id: this._attributes[VO.SEMANTIC_ATTRIBUTE_PROFILE_ID],
                exclusive_time: this._exclusiveTime,
                measurements: Object.keys(this._measurements).length > 0 ? this._measurements : void 0
            })
        }
        isRecording() {
            return !this._endTime && !!this._sampled
        }
        toJSON() {
            return this.getSpanJSON()
        }
        _getData() {
            let {
                data: A,
                _attributes: B
            } = this, Q = Object.keys(A).length > 0, Z = Object.keys(B).length > 0;
            if (!Q && !Z) return;
            if (Q && Z) return {
                ...A,
                ...B
            };
            return Q ? A : B
        }
    }
    ab0.Span = Tc1;
    ab0.SpanRecorder = nb0
});
var hJ1 = E((tb0) => {
    Object.defineProperty(tb0, "__esModule", {
        value: !0
    });
    var xl = EA(),
        bJ1 = vG(),
        zD9 = eq(),
        ED9 = c21(),
        p21 = l21(),
        fJ1 = QV(),
        sb0 = Pf(),
        rb0 = vJ1(),
        UD9 = xJ1();
    class ob0 extends rb0.Span {
        constructor(A, B) {
            super(A);
            this._contexts = {}, this._hub = B || zD9.getCurrentHub(), this._name = A.name || "", this._metadata = {
                ...A.metadata
            }, this._trimEnd = A.trimEnd, this.transaction = this;
            let Q = this._metadata.dynamicSamplingContext;
            if (Q) this._frozenDynamicSamplingContext = {
                ...Q
            }
        }
        get name() {
            return this._name
        }
        set name(A) {
            this.setName(A)
        }
        get metadata() {
            return {
                source: "custom",
                spanMetadata: {},
                ...this._metadata,
                ...this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] && {
                    source: this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]
                },
                ...this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE] && {
                    sampleRate: this._attributes[p21.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]
                }
            }
        }
        set metadata(A) {
            this._metadata = A
        }
        setName(A, B = "custom") {
            this._name = A, this.setAttribute(p21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, B)
        }
        updateName(A) {
            return this._name = A, this
        }
        initSpanRecorder(A = 1000) {
            if (!this.spanRecorder) this.spanRecorder = new rb0.SpanRecorder(A);
            this.spanRecorder.add(this)
        }
        setContext(A, B) {
            if (B === null) delete this._contexts[A];
            else this._contexts[A] = B
        }
        setMeasurement(A, B, Q = "") {
            this._measurements[A] = {
                value: B,
                unit: Q
            }
        }
        setMetadata(A) {
            this._metadata = {
                ...this._metadata,
                ...A
            }
        }
        end(A) {
            let B = fJ1.spanTimeInputToSeconds(A),
                Q = this._finishTransaction(B);
            if (!Q) return;
            return this._hub.captureEvent(Q)
        }
        toContext() {
            let A = super.toContext();
            return xl.dropUndefinedKeys({
                ...A,
                name: this._name,
                trimEnd: this._trimEnd
            })
        }
        updateWithContext(A) {
            return super.updateWithContext(A), this._name = A.name || "", this._trimEnd = A.trimEnd, this
        }
        getDynamicSamplingContext() {
            return sb0.getDynamicSamplingContextFromSpan(this)
        }
        setHub(A) {
            this._hub = A
        }
        getProfileId() {
            if (this._contexts !== void 0 && this._contexts.profile !== void 0) return this._contexts.profile.profile_id;
            return
        }
        _finishTransaction(A) {
            if (this._endTime !== void 0) return;
            if (!this._name) bJ1.DEBUG_BUILD && xl.logger.warn("Transaction has no name, falling back to `<unlabeled transaction>`."), this._name = "<unlabeled transaction>";
            super.end(A);
            let B = this._hub.getClient();
            if (B && B.emit) B.emit("finishTransaction", this);
            if (this._sampled !== !0) {
                if (bJ1.DEBUG_BUILD && xl.logger.log("[Tracing] Discarding transaction because its trace was not chosen to be sampled."), B) B.recordDroppedEvent("sample_rate", "transaction");
                return
            }
            let Q = this.spanRecorder ? this.spanRecorder.spans.filter((W) => W !== this && fJ1.spanToJSON(W).timestamp) : [];
            if (this._trimEnd && Q.length > 0) {
                let W = Q.map((J) => fJ1.spanToJSON(J).timestamp).filter(Boolean);
                this._endTime = W.reduce((J, X) => {
                    return J > X ? J : X
                })
            }
            let {
                scope: Z,
                isolationScope: D
            } = UD9.getCapturedScopesOnSpan(this), {
                metadata: G
            } = this, {
                source: F
            } = G, I = {
                contexts: {
                    ...this._contexts,
                    trace: fJ1.spanToTraceContext(this)
                },
                spans: Q,
                start_timestamp: this._startTime,
                tags: this.tags,
                timestamp: this._endTime,
                transaction: this._name,
                type: "transaction",
                sdkProcessingMetadata: {
                    ...G,
                    capturedSpanScope: Z,
                    capturedSpanIsolationScope: D,
                    ...xl.dropUndefinedKeys({
                        dynamicSamplingContext: sb0.getDynamicSamplingContextFromSpan(this)
                    })
                },
                _metrics_summary: ED9.getMetricSummaryJsonForSpan(this),
                ...F && {
                    transaction_info: {
                        source: F
                    }
                }
            };
            if (Object.keys(this._measurements).length > 0) bJ1.DEBUG_BUILD && xl.logger.log("[Measurements] Adding measurements to transaction", JSON.stringify(this._measurements, void 0, 2)), I.measurements = this._measurements;
            return bJ1.DEBUG_BUILD && xl.logger.log(`[Tracing] Finishing ${this.op} transaction: ${this._name}.`), I
        }
    }
    tb0.Transaction = ob0
});
var Sc1 = E((Af0) => {
    Object.defineProperty(Af0, "__esModule", {
        value: !0
    });
    var vW = EA(),
        ZV = vG(),
        gJ1 = QV(),
        $D9 = vJ1(),
        qD9 = hJ1(),
        uJ1 = {
            idleTimeout: 1000,
            finalTimeout: 30000,
            heartbeatInterval: 5000
        },
        ND9 = "finishReason",
        vl = ["heartbeatFailed", "idleTimeout", "documentHidden", "finalTimeout", "externalFinish", "cancelled"];
    class Pc1 extends $D9.SpanRecorder {
        constructor(A, B, Q, Z) {
            super(Z);
            this._pushActivity = A, this._popActivity = B, this.transactionSpanId = Q
        }
        add(A) {
            if (A.spanContext().spanId !== this.transactionSpanId) {
                let B = A.end;
                if (A.end = (...Q) => {
                        return this._popActivity(A.spanContext().spanId), B.apply(A, Q)
                    }, gJ1.spanToJSON(A).timestamp === void 0) this._pushActivity(A.spanContext().spanId)
            }
            super.add(A)
        }
    }
    class eb0 extends qD9.Transaction {
        constructor(A, B, Q = uJ1.idleTimeout, Z = uJ1.finalTimeout, D = uJ1.heartbeatInterval, G = !1, F = !1) {
            super(A, B);
            if (this._idleHub = B, this._idleTimeout = Q, this._finalTimeout = Z, this._heartbeatInterval = D, this._onScope = G, this.activities = {}, this._heartbeatCounter = 0, this._finished = !1, this._idleTimeoutCanceledPermanently = !1, this._beforeFinishCallbacks = [], this._finishReason = vl[4], this._autoFinishAllowed = !F, G) ZV.DEBUG_BUILD && vW.logger.log(`Setting idle transaction on scope. Span ID: ${this.spanContext().spanId}`), B.getScope().setSpan(this);
            if (!F) this._restartIdleTimeout();
            setTimeout(() => {
                if (!this._finished) this.setStatus("deadline_exceeded"), this._finishReason = vl[3], this.end()
            }, this._finalTimeout)
        }
        end(A) {
            let B = gJ1.spanTimeInputToSeconds(A);
            if (this._finished = !0, this.activities = {}, this.op === "ui.action.click") this.setAttribute(ND9, this._finishReason);
            if (this.spanRecorder) {
                ZV.DEBUG_BUILD && vW.logger.log("[Tracing] finishing IdleTransaction", new Date(B * 1000).toISOString(), this.op);
                for (let Q of this._beforeFinishCallbacks) Q(this, B);
                this.spanRecorder.spans = this.spanRecorder.spans.filter((Q) => {
                    if (Q.spanContext().spanId === this.spanContext().spanId) return !0;
                    if (!gJ1.spanToJSON(Q).timestamp) Q.setStatus("cancelled"), Q.end(B), ZV.DEBUG_BUILD && vW.logger.log("[Tracing] cancelling span since transaction ended early", JSON.stringify(Q, void 0, 2));
                    let {
                        start_timestamp: Z,
                        timestamp: D
                    } = gJ1.spanToJSON(Q), G = Z && Z < B, F = (this._finalTimeout + this._idleTimeout) / 1000, I = D && Z && D - Z < F;
                    if (ZV.DEBUG_BUILD) {
                        let Y = JSON.stringify(Q, void 0, 2);
                        if (!G) vW.logger.log("[Tracing] discarding Span since it happened after Transaction was finished", Y);
                        else if (!I) vW.logger.log("[Tracing] discarding Span since it finished after Transaction final timeout", Y)
                    }
                    return G && I
                }), ZV.DEBUG_BUILD && vW.logger.log("[Tracing] flushing IdleTransaction")
            } else ZV.DEBUG_BUILD && vW.logger.log("[Tracing] No active IdleTransaction");
            if (this._onScope) {
                let Q = this._idleHub.getScope();
                if (Q.getTransaction() === this) Q.setSpan(void 0)
            }
            return super.end(A)
        }
        registerBeforeFinishCallback(A) {
            this._beforeFinishCallbacks.push(A)
        }
        initSpanRecorder(A) {
            if (!this.spanRecorder) {
                let B = (Z) => {
                        if (this._finished) return;
                        this._pushActivity(Z)
                    },
                    Q = (Z) => {
                        if (this._finished) return;
                        this._popActivity(Z)
                    };
                this.spanRecorder = new Pc1(B, Q, this.spanContext().spanId, A), ZV.DEBUG_BUILD && vW.logger.log("Starting heartbeat"), this._pingHeartbeat()
            }
            this.spanRecorder.add(this)
        }
        cancelIdleTimeout(A, {
            restartOnChildSpanChange: B
        } = {
            restartOnChildSpanChange: !0
        }) {
            if (this._idleTimeoutCanceledPermanently = B === !1, this._idleTimeoutID) {
                if (clearTimeout(this._idleTimeoutID), this._idleTimeoutID = void 0, Object.keys(this.activities).length === 0 && this._idleTimeoutCanceledPermanently) this._finishReason = vl[5], this.end(A)
            }
        }
        setFinishReason(A) {
            this._finishReason = A
        }
        sendAutoFinishSignal() {
            if (!this._autoFinishAllowed) ZV.DEBUG_BUILD && vW.logger.log("[Tracing] Received finish signal for idle transaction."), this._restartIdleTimeout(), this._autoFinishAllowed = !0
        }
        _restartIdleTimeout(A) {
            this.cancelIdleTimeout(), this._idleTimeoutID = setTimeout(() => {
                if (!this._finished && Object.keys(this.activities).length === 0) this._finishReason = vl[1], this.end(A)
            }, this._idleTimeout)
        }
        _pushActivity(A) {
            this.cancelIdleTimeout(void 0, {
                restartOnChildSpanChange: !this._idleTimeoutCanceledPermanently
            }), ZV.DEBUG_BUILD && vW.logger.log(`[Tracing] pushActivity: ${A}`), this.activities[A] = !0, ZV.DEBUG_BUILD && vW.logger.log("[Tracing] new activities count", Object.keys(this.activities).length)
        }
        _popActivity(A) {
            if (this.activities[A]) ZV.DEBUG_BUILD && vW.logger.log(`[Tracing] popActivity ${A}`), delete this.activities[A], ZV.DEBUG_BUILD && vW.logger.log("[Tracing] new activities count", Object.keys(this.activities).length);
            if (Object.keys(this.activities).length === 0) {
                let B = vW.timestampInSeconds();
                if (this._idleTimeoutCanceledPermanently) {
                    if (this._autoFinishAllowed) this._finishReason = vl[5], this.end(B)
                } else this._restartIdleTimeout(B + this._idleTimeout / 1000)
            }
        }
        _beat() {
            if (this._finished) return;
            let A = Object.keys(this.activities).join("");
            if (A === this._prevHeartbeatString) this._heartbeatCounter++;
            else this._heartbeatCounter = 1;
            if (this._prevHeartbeatString = A, this._heartbeatCounter >= 3) {
                if (this._autoFinishAllowed) ZV.DEBUG_BUILD && vW.logger.log("[Tracing] Transaction finished because of no change for 3 heart beats"), this.setStatus("deadline_exceeded"), this._finishReason = vl[0], this.end()
            } else this._pingHeartbeat()
        }
        _pingHeartbeat() {
            ZV.DEBUG_BUILD && vW.logger.log(`pinging Heartbeat -> current counter: ${this._heartbeatCounter}`), setTimeout(() => {
                this._beat()
            }, this._heartbeatInterval)
        }
    }
    Af0.IdleTransaction = eb0;
    Af0.IdleTransactionSpanRecorder = Pc1;
    Af0.TRACING_DEFAULTS = uJ1
});
var jc1 = E((Qf0) => {
    Object.defineProperty(Qf0, "__esModule", {
        value: !0
    });
    var yf = EA(),
        bl = vG(),
        mJ1 = l21(),
        OD9 = jJ1(),
        TD9 = QV();

    function PD9(A, B, Q) {
        if (!OD9.hasTracingEnabled(B)) return A.sampled = !1, A;
        if (A.sampled !== void 0) return A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(A.sampled)), A;
        let Z;
        if (typeof B.tracesSampler === "function") Z = B.tracesSampler(Q), A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(Z));
        else if (Q.parentSampled !== void 0) Z = Q.parentSampled;
        else if (typeof B.tracesSampleRate !== "undefined") Z = B.tracesSampleRate, A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Number(Z));
        else Z = 1, A.setAttribute(mJ1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE, Z);
        if (!Bf0(Z)) return bl.DEBUG_BUILD && yf.logger.warn("[Tracing] Discarding transaction because of invalid sample rate."), A.sampled = !1, A;
        if (!Z) return bl.DEBUG_BUILD && yf.logger.log(`[Tracing] Discarding transaction because ${typeof B.tracesSampler==="function"?"tracesSampler returned 0 or false":"a negative sampling decision was inherited or tracesSampleRate is set to 0"}`), A.sampled = !1, A;
        if (A.sampled = Math.random() < Z, !A.sampled) return bl.DEBUG_BUILD && yf.logger.log(`[Tracing] Discarding transaction because it's not included in the random sample (sampling rate = ${Number(Z)})`), A;
        return bl.DEBUG_BUILD && yf.logger.log(`[Tracing] starting ${A.op} transaction - ${TD9.spanToJSON(A).description}`), A
    }

    function Bf0(A) {
        if (yf.isNaN(A) || !(typeof A === "number" || typeof A === "boolean")) return bl.DEBUG_BUILD && yf.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be a boolean or a number between 0 and 1. Got ${JSON.stringify(A)} of type ${JSON.stringify(typeof A)}.`), !1;
        if (A < 0 || A > 1) return bl.DEBUG_BUILD && yf.logger.warn(`[Tracing] Given sample rate is invalid. Sample rate must be between 0 and 1. Got ${A}.`), !1;
        return !0
    }
    Qf0.isValidSampleRate = Bf0;
    Qf0.sampleTransaction = PD9
});
var yc1 = E((Df0) => {
    Object.defineProperty(Df0, "__esModule", {
        value: !0
    });
    var yD9 = EA(),
        kD9 = vG(),
        _D9 = eq(),
        xD9 = QV(),
        vD9 = SJ1(),
        bD9 = Sc1(),
        Zf0 = jc1(),
        fD9 = hJ1();

    function hD9() {
        let B = this.getScope().getSpan();
        return B ? {
            "sentry-trace": xD9.spanToTraceHeader(B)
        } : {}
    }

    function gD9(A, B) {
        let Q = this.getClient(),
            Z = Q && Q.getOptions() || {},
            D = Z.instrumenter || "sentry",
            G = A.instrumenter || "sentry";
        if (D !== G) kD9.DEBUG_BUILD && yD9.logger.error(`A transaction was started with instrumenter=\`${G}\`, but the SDK is configured with the \`${D}\` instrumenter.
The transaction will not be sampled. Please use the ${D} instrumentation to start transactions.`), A.sampled = !1;
        let F = new fD9.Transaction(A, this);
        if (F = Zf0.sampleTransaction(F, Z, {
                name: A.name,
                parentSampled: A.parentSampled,
                transactionContext: A,
                attributes: {
                    ...A.data,
                    ...A.attributes
                },
                ...B
            }), F.isRecording()) F.initSpanRecorder(Z._experiments && Z._experiments.maxSpans);
        if (Q && Q.emit) Q.emit("startTransaction", F);
        return F
    }

    function uD9(A, B, Q, Z, D, G, F, I = !1) {
        let Y = A.getClient(),
            W = Y && Y.getOptions() || {},
            J = new bD9.IdleTransaction(B, A, Q, Z, F, D, I);
        if (J = Zf0.sampleTransaction(J, W, {
                name: B.name,
                parentSampled: B.parentSampled,
                transactionContext: B,
                attributes: {
                    ...B.data,
                    ...B.attributes
                },
                ...G
            }), J.isRecording()) J.initSpanRecorder(W._experiments && W._experiments.maxSpans);
        if (Y && Y.emit) Y.emit("startTransaction", J);
        return J
    }

    function mD9() {
        let A = _D9.getMainCarrier();
        if (!A.__SENTRY__) return;
        if (A.__SENTRY__.extensions = A.__SENTRY__.extensions || {}, !A.__SENTRY__.extensions.startTransaction) A.__SENTRY__.extensions.startTransaction = gD9;
        if (!A.__SENTRY__.extensions.traceHeaders) A.__SENTRY__.extensions.traceHeaders = hD9;
        vD9.registerErrorInstrumentation()
    }
    Df0.addTracingExtensions = mD9;
    Df0.startIdleTransaction = uD9
});
var Ff0 = E((Gf0) => {
    Object.defineProperty(Gf0, "__esModule", {
        value: !0
    });
    var lD9 = PJ1();

    function pD9(A, B, Q) {
        let Z = lD9.getActiveTransaction();
        if (Z) Z.setMeasurement(A, B, Q)
    }
    Gf0.setMeasurement = pD9
});
var kc1 = E((If0) => {
    Object.defineProperty(If0, "__esModule", {
        value: !0
    });
    var fl = EA();

    function nD9(A, B) {
        if (!B) return A;
        return A.sdk = A.sdk || {}, A.sdk.name = A.sdk.name || B.name, A.sdk.version = A.sdk.version || B.version, A.sdk.integrations = [...A.sdk.integrations || [], ...B.integrations || []], A.sdk.packages = [...A.sdk.packages || [], ...B.packages || []], A
    }

    function aD9(A, B, Q, Z) {
        let D = fl.getSdkMetadataForEnvelopeHeader(Q),
            G = {
                sent_at: new Date().toISOString(),
                ...D && {
                    sdk: D
                },
                ...!!Z && B && {
                    dsn: fl.dsnToString(B)
                }
            },
            F = "aggregates" in A ? [{
                type: "sessions"
            }, A] : [{
                type: "session"
            }, A.toJSON()];
        return fl.createEnvelope(G, [F])
    }

    function sD9(A, B, Q, Z) {
        let D = fl.getSdkMetadataForEnvelopeHeader(Q),
            G = A.type && A.type !== "replay_event" ? A.type : "event";
        nD9(A, Q && Q.sdk);
        let F = fl.createEventEnvelopeHeaders(A, D, Z, B);
        delete A.sdkProcessingMetadata;
        let I = [{
            type: G
        }, A];
        return fl.createEnvelope(F, [I])
    }
    If0.createEventEnvelope = sD9;
    If0.createSessionEnvelope = aD9
});
var _c1 = E((Wf0) => {
    Object.defineProperty(Wf0, "__esModule", {
        value: !0
    });
    var tD9 = EA(),
        eD9 = nH();
    class Yf0 {
        constructor(A, B) {
            if (this._client = A, this.flushTimeout = 60, this._pendingAggregates = {}, this._isEnabled = !0, this._intervalId = setInterval(() => this.flush(), this.flushTimeout * 1000), this._intervalId.unref) this._intervalId.unref();
            this._sessionAttrs = B
        }
        flush() {
            let A = this.getSessionAggregates();
            if (A.aggregates.length === 0) return;
            this._pendingAggregates = {}, this._client.sendSession(A)
        }
        getSessionAggregates() {
            let A = Object.keys(this._pendingAggregates).map((Q) => {
                    return this._pendingAggregates[parseInt(Q)]
                }),
                B = {
                    attrs: this._sessionAttrs,
                    aggregates: A
                };
            return tD9.dropUndefinedKeys(B)
        }
        close() {
            clearInterval(this._intervalId), this._isEnabled = !1, this.flush()
        }
        incrementSessionStatusCount() {
            if (!this._isEnabled) return;
            let A = eD9.getCurrentScope(),
                B = A.getRequestSession();
            if (B && B.status) this._incrementSessionStatusCount(B.status, new Date), A.setRequestSession(void 0)
        }
        _incrementSessionStatusCount(A, B) {
            let Q = new Date(B).setSeconds(0, 0);
            this._pendingAggregates[Q] = this._pendingAggregates[Q] || {};
            let Z = this._pendingAggregates[Q];
            if (!Z.started) Z.started = new Date(Q).toISOString();
            switch (A) {
                case "errored":
                    return Z.errored = (Z.errored || 0) + 1, Z.errored;
                case "ok":
                    return Z.exited = (Z.exited || 0) + 1, Z.exited;
                default:
                    return Z.crashed = (Z.crashed || 0) + 1, Z.crashed
            }
        }
    }
    Wf0.SessionFlusher = Yf0
});
var dJ1 = E((Xf0) => {
    Object.defineProperty(Xf0, "__esModule", {
        value: !0
    });
    var xc1 = EA(),
        BG9 = "7";

    function Jf0(A) {
        let B = A.protocol ? `${A.protocol}:` : "",
            Q = A.port ? `:${A.port}` : "";
        return `${B}//${A.host}${Q}${A.path?`/${A.path}`:""}/api/`
    }

    function QG9(A) {
        return `${Jf0(A)}${A.projectId}/envelope/`
    }

    function ZG9(A, B) {
        return xc1.urlEncode({
            sentry_key: A.publicKey,
            sentry_version: BG9,
            ...B && {
                sentry_client: `${B.name}/${B.version}`
            }
        })
    }

    function DG9(A, B = {}) {
        let Q = typeof B === "string" ? B : B.tunnel,
            Z = typeof B === "string" || !B._metadata ? void 0 : B._metadata.sdk;
        return Q ? Q : `${QG9(A)}?${ZG9(A,Z)}`
    }

    function GG9(A, B) {
        let Q = xc1.makeDsn(A);
        if (!Q) return "";
        let Z = `${Jf0(Q)}embed/error-page/`,
            D = `dsn=${xc1.dsnToString(Q)}`;
        for (let G in B) {
            if (G === "dsn") continue;
            if (G === "onClose") continue;
            if (G === "user") {
                let F = B.user;
                if (!F) continue;
                if (F.name) D += `&name=${encodeURIComponent(F.name)}`;
                if (F.email) D += `&email=${encodeURIComponent(F.email)}`
            } else D += `&${encodeURIComponent(G)}=${encodeURIComponent(B[G])}`
        }
        return `${Z}?${D}`
    }
    Xf0.getEnvelopeEndpointWithUrlEncodedAuth = DG9;
    Xf0.getReportDialogEndpoint = GG9
});
var KO = E((Kf0) => {
    Object.defineProperty(Kf0, "__esModule", {
        value: !0
    });
    var cJ1 = EA(),
        vc1 = vG(),
        YG9 = v21(),
        WG9 = nH(),
        JG9 = eq(),
        bc1 = [];

    function XG9(A) {
        let B = {};
        return A.forEach((Q) => {
            let {
                name: Z
            } = Q, D = B[Z];
            if (D && !D.isDefaultInstance && Q.isDefaultInstance) return;
            B[Z] = Q
        }), Object.keys(B).map((Q) => B[Q])
    }

    function VG9(A) {
        let B = A.defaultIntegrations || [],
            Q = A.integrations;
        B.forEach((F) => {
            F.isDefaultInstance = !0
        });
        let Z;
        if (Array.isArray(Q)) Z = [...B, ...Q];
        else if (typeof Q === "function") Z = cJ1.arrayify(Q(B));
        else Z = B;
        let D = XG9(Z),
            G = zG9(D, (F) => F.name === "Debug");
        if (G !== -1) {
            let [F] = D.splice(G, 1);
            D.push(F)
        }
        return D
    }

    function KG9(A, B) {
        let Q = {};
        return B.forEach((Z) => {
            if (Z) Vf0(A, Z, Q)
        }), Q
    }

    function CG9(A, B) {
        for (let Q of B)
            if (Q && Q.afterAllSetup) Q.afterAllSetup(A)
    }

    function Vf0(A, B, Q) {
        if (Q[B.name]) {
            vc1.DEBUG_BUILD && cJ1.logger.log(`Integration skipped because it was already installed: ${B.name}`);
            return
        }
        if (Q[B.name] = B, bc1.indexOf(B.name) === -1) B.setupOnce(YG9.addGlobalEventProcessor, JG9.getCurrentHub), bc1.push(B.name);
        if (B.setup && typeof B.setup === "function") B.setup(A);
        if (A.on && typeof B.preprocessEvent === "function") {
            let Z = B.preprocessEvent.bind(B);
            A.on("preprocessEvent", (D, G) => Z(D, G, A))
        }
        if (A.addEventProcessor && typeof B.processEvent === "function") {
            let Z = B.processEvent.bind(B),
                D = Object.assign((G, F) => Z(G, F, A), {
                    id: B.name
                });
            A.addEventProcessor(D)
        }
        vc1.DEBUG_BUILD && cJ1.logger.log(`Integration installed: ${B.name}`)
    }

    function HG9(A) {
        let B = WG9.getClient();
        if (!B || !B.addIntegration) {
            vc1.DEBUG_BUILD && cJ1.logger.warn(`Cannot add integration "${A.name}" because no SDK Client is available.`);
            return
        }
        B.addIntegration(A)
    }

    function zG9(A, B) {
        for (let Q = 0; Q < A.length; Q++)
            if (B(A[Q]) === !0) return Q;
        return -1
    }

    function EG9(A, B) {
        return Object.assign(function Q(...Z) {
            return B(...Z)
        }, {
            id: A
        })
    }

    function UG9(A) {
        return A
    }
    Kf0.addIntegration = HG9;
    Kf0.afterSetupIntegrations = CG9;
    Kf0.convertIntegrationFnToClass = EG9;
    Kf0.defineIntegration = UG9;
    Kf0.getIntegrationsToSetup = VG9;
    Kf0.installedIntegrations = bc1;
    Kf0.setupIntegration = Vf0;
    Kf0.setupIntegrations = KG9
});
var i21 = E((Cf0) => {
    Object.defineProperty(Cf0, "__esModule", {
        value: !0
    });
    var TG9 = EA();

    function PG9(A, B, Q, Z) {
        let D = Object.entries(TG9.dropUndefinedKeys(Z)).sort((G, F) => G[0].localeCompare(F[0]));
        return `${A}${B}${Q}${D}`
    }

    function SG9(A) {
        let B = 0;
        for (let Q = 0; Q < A.length; Q++) {
            let Z = A.charCodeAt(Q);
            B = (B << 5) - B + Z, B &= B
        }
        return B >>> 0
    }

    function jG9(A) {
        let B = "";
        for (let Q of A) {
            let Z = Object.entries(Q.tags),
                D = Z.length > 0 ? `|#${Z.map(([G,F])=>`${G}:${F}`).join(",")}` : "";
            B += `${Q.name}@${Q.unit}:${Q.metric}|${Q.metricType}${D}|T${Q.timestamp}
`
        }
        return B
    }

    function yG9(A) {
        return A.replace(/[^\w]+/gi, "_")
    }

    function kG9(A) {
        return A.replace(/[^\w\-.]+/gi, "_")
    }

    function _G9(A) {
        return A.replace(/[^\w\-./]+/gi, "")
    }
    var xG9 = [
        [`
`, "\\n"],
        ["\r", "\\r"],
        ["\t", "\\t"],
        ["\\", "\\\\"],
        ["|", "\\u{7c}"],
        [",", "\\u{2c}"]
    ];

    function vG9(A) {
        for (let [B, Q] of xG9)
            if (A === B) return Q;
        return A
    }

    function bG9(A) {
        return [...A].reduce((B, Q) => B + vG9(Q), "")
    }

    function fG9(A) {
        let B = {};
        for (let Q in A)
            if (Object.prototype.hasOwnProperty.call(A, Q)) {
                let Z = _G9(Q);
                B[Z] = bG9(String(A[Q]))
            } return B
    }
    Cf0.getBucketKey = PG9;
    Cf0.sanitizeMetricKey = kG9;
    Cf0.sanitizeTags = fG9;
    Cf0.sanitizeUnit = yG9;
    Cf0.serializeMetricBuckets = jG9;
    Cf0.simpleHash = SG9
});
var Ef0 = E((zf0) => {
    Object.defineProperty(zf0, "__esModule", {
        value: !0
    });
    var Hf0 = EA(),
        lG9 = i21();

    function pG9(A, B, Q, Z) {
        let D = {
            sent_at: new Date().toISOString()
        };
        if (Q && Q.sdk) D.sdk = {
            name: Q.sdk.name,
            version: Q.sdk.version
        };
        if (!!Z && B) D.dsn = Hf0.dsnToString(B);
        let G = iG9(A);
        return Hf0.createEnvelope(D, [G])
    }

    function iG9(A) {
        let B = lG9.serializeMetricBuckets(A);
        return [{
            type: "statsd",
            length: B.length
        }, B]
    }
    zf0.createMetricEnvelope = pG9
});
var fc1 = E((Mf0) => {
    Object.defineProperty(Mf0, "__esModule", {
        value: !0
    });
    var f8 = EA(),
        aG9 = dJ1(),
        BN = vG(),
        Uf0 = kc1(),
        sG9 = nH(),
        rG9 = eq(),
        lJ1 = KO(),
        oG9 = Ef0(),
        wf0 = Tl(),
        tG9 = Pf(),
        eG9 = $J1(),
        $f0 = "Not capturing exception because it's already been captured.";
    class qf0 {
        constructor(A) {
            if (this._options = A, this._integrations = {}, this._integrationsInitialized = !1, this._numProcessing = 0, this._outcomes = {}, this._hooks = {}, this._eventProcessors = [], A.dsn) this._dsn = f8.makeDsn(A.dsn);
            else BN.DEBUG_BUILD && f8.logger.warn("No DSN provided, client will not send events.");
            if (this._dsn) {
                let B = aG9.getEnvelopeEndpointWithUrlEncodedAuth(this._dsn, A);
                this._transport = A.transport({
                    tunnel: this._options.tunnel,
                    recordDroppedEvent: this.recordDroppedEvent.bind(this),
                    ...A.transportOptions,
                    url: B
                })
            }
        }
        captureException(A, B, Q) {
            if (f8.checkOrSetAlreadyCaught(A)) {
                BN.DEBUG_BUILD && f8.logger.log($f0);
                return
            }
            let Z = B && B.event_id;
            return this._process(this.eventFromException(A, B).then((D) => this._captureEvent(D, B, Q)).then((D) => {
                Z = D
            })), Z
        }
        captureMessage(A, B, Q, Z) {
            let D = Q && Q.event_id,
                G = f8.isParameterizedString(A) ? A : String(A),
                F = f8.isPrimitive(A) ? this.eventFromMessage(G, B, Q) : this.eventFromException(A, Q);
            return this._process(F.then((I) => this._captureEvent(I, Q, Z)).then((I) => {
                D = I
            })), D
        }
        captureEvent(A, B, Q) {
            if (B && B.originalException && f8.checkOrSetAlreadyCaught(B.originalException)) {
                BN.DEBUG_BUILD && f8.logger.log($f0);
                return
            }
            let Z = B && B.event_id,
                G = (A.sdkProcessingMetadata || {}).capturedSpanScope;
            return this._process(this._captureEvent(A, B, G || Q).then((F) => {
                Z = F
            })), Z
        }
        captureSession(A) {
            if (typeof A.release !== "string") BN.DEBUG_BUILD && f8.logger.warn("Discarded session because of missing or non-string release");
            else this.sendSession(A), wf0.updateSession(A, {
                init: !1
            })
        }
        getDsn() {
            return this._dsn
        }
        getOptions() {
            return this._options
        }
        getSdkMetadata() {
            return this._options._metadata
        }
        getTransport() {
            return this._transport
        }
        flush(A) {
            let B = this._transport;
            if (B) {
                if (this.metricsAggregator) this.metricsAggregator.flush();
                return this._isClientDoneProcessing(A).then((Q) => {
                    return B.flush(A).then((Z) => Q && Z)
                })
            } else return f8.resolvedSyncPromise(!0)
        }
        close(A) {
            return this.flush(A).then((B) => {
                if (this.getOptions().enabled = !1, this.metricsAggregator) this.metricsAggregator.close();
                return B
            })
        }
        getEventProcessors() {
            return this._eventProcessors
        }
        addEventProcessor(A) {
            this._eventProcessors.push(A)
        }
        setupIntegrations(A) {
            if (A && !this._integrationsInitialized || this._isEnabled() && !this._integrationsInitialized) this._setupIntegrations()
        }
        init() {
            if (this._isEnabled()) this._setupIntegrations()
        }
        getIntegrationById(A) {
            return this.getIntegrationByName(A)
        }
        getIntegrationByName(A) {
            return this._integrations[A]
        }
        getIntegration(A) {
            try {
                return this._integrations[A.id] || null
            } catch (B) {
                return BN.DEBUG_BUILD && f8.logger.warn(`Cannot retrieve integration ${A.id} from the current Client`), null
            }
        }
        addIntegration(A) {
            let B = this._integrations[A.name];
            if (lJ1.setupIntegration(this, A, this._integrations), !B) lJ1.afterSetupIntegrations(this, [A])
        }
        sendEvent(A, B = {}) {
            this.emit("beforeSendEvent", A, B);
            let Q = Uf0.createEventEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            for (let D of B.attachments || []) Q = f8.addItemToEnvelope(Q, f8.createAttachmentEnvelopeItem(D, this._options.transportOptions && this._options.transportOptions.textEncoder));
            let Z = this._sendEnvelope(Q);
            if (Z) Z.then((D) => this.emit("afterSendEvent", A, D), null)
        }
        sendSession(A) {
            let B = Uf0.createSessionEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            this._sendEnvelope(B)
        }
        recordDroppedEvent(A, B, Q) {
            if (this._options.sendClientReports) {
                let Z = typeof Q === "number" ? Q : 1,
                    D = `${A}:${B}`;
                BN.DEBUG_BUILD && f8.logger.log(`Recording outcome: "${D}"${Z>1?` (${Z} times)`:""}`), this._outcomes[D] = (this._outcomes[D] || 0) + Z
            }
        }
        captureAggregateMetrics(A) {
            BN.DEBUG_BUILD && f8.logger.log(`Flushing aggregated metrics, number of metrics: ${A.length}`);
            let B = oG9.createMetricEnvelope(A, this._dsn, this._options._metadata, this._options.tunnel);
            this._sendEnvelope(B)
        }
        on(A, B) {
            if (!this._hooks[A]) this._hooks[A] = [];
            this._hooks[A].push(B)
        }
        emit(A, ...B) {
            if (this._hooks[A]) this._hooks[A].forEach((Q) => Q(...B))
        }
        _setupIntegrations() {
            let {
                integrations: A
            } = this._options;
            this._integrations = lJ1.setupIntegrations(this, A), lJ1.afterSetupIntegrations(this, A), this._integrationsInitialized = !0
        }
        _updateSessionFromEvent(A, B) {
            let Q = !1,
                Z = !1,
                D = B.exception && B.exception.values;
            if (D) {
                Z = !0;
                for (let I of D) {
                    let Y = I.mechanism;
                    if (Y && Y.handled === !1) {
                        Q = !0;
                        break
                    }
                }
            }
            let G = A.status === "ok";
            if (G && A.errors === 0 || G && Q) wf0.updateSession(A, {
                ...Q && {
                    status: "crashed"
                },
                errors: A.errors || Number(Z || Q)
            }), this.captureSession(A)
        }
        _isClientDoneProcessing(A) {
            return new f8.SyncPromise((B) => {
                let Q = 0,
                    Z = 1,
                    D = setInterval(() => {
                        if (this._numProcessing == 0) clearInterval(D), B(!0);
                        else if (Q += Z, A && Q >= A) clearInterval(D), B(!1)
                    }, Z)
            })
        }
        _isEnabled() {
            return this.getOptions().enabled !== !1 && this._transport !== void 0
        }
        _prepareEvent(A, B, Q, Z = rG9.getIsolationScope()) {
            let D = this.getOptions(),
                G = Object.keys(this._integrations);
            if (!B.integrations && G.length > 0) B.integrations = G;
            return this.emit("preprocessEvent", A, B), eG9.prepareEvent(D, A, B, Q, this, Z).then((F) => {
                if (F === null) return F;
                let I = {
                    ...Z.getPropagationContext(),
                    ...Q ? Q.getPropagationContext() : void 0
                };
                if (!(F.contexts && F.contexts.trace) && I) {
                    let {
                        traceId: W,
                        spanId: J,
                        parentSpanId: X,
                        dsc: V
                    } = I;
                    F.contexts = {
                        trace: {
                            trace_id: W,
                            span_id: J,
                            parent_span_id: X
                        },
                        ...F.contexts
                    };
                    let K = V ? V : tG9.getDynamicSamplingContextFromClient(W, this, Q);
                    F.sdkProcessingMetadata = {
                        dynamicSamplingContext: K,
                        ...F.sdkProcessingMetadata
                    }
                }
                return F
            })
        }
        _captureEvent(A, B = {}, Q) {
            return this._processEvent(A, B, Q).then((Z) => {
                return Z.event_id
            }, (Z) => {
                if (BN.DEBUG_BUILD) {
                    let D = Z;
                    if (D.logLevel === "log") f8.logger.log(D.message);
                    else f8.logger.warn(D)
                }
                return
            })
        }
        _processEvent(A, B, Q) {
            let Z = this.getOptions(),
                {
                    sampleRate: D
                } = Z,
                G = Lf0(A),
                F = Nf0(A),
                I = A.type || "error",
                Y = `before send for type \`${I}\``;
            if (F && typeof D === "number" && Math.random() > D) return this.recordDroppedEvent("sample_rate", "error", A), f8.rejectedSyncPromise(new f8.SentryError(`Discarding event because it's not included in the random sample (sampling rate = ${D})`, "log"));
            let W = I === "replay_event" ? "replay" : I,
                X = (A.sdkProcessingMetadata || {}).capturedSpanIsolationScope;
            return this._prepareEvent(A, B, Q, X).then((V) => {
                if (V === null) throw this.recordDroppedEvent("event_processor", W, A), new f8.SentryError("An event processor returned `null`, will not send event.", "log");
                if (B.data && B.data.__sentry__ === !0) return V;
                let C = BF9(Z, V, B);
                return AF9(C, Y)
            }).then((V) => {
                if (V === null) {
                    if (this.recordDroppedEvent("before_send", W, A), G) {
                        let z = 1 + (A.spans || []).length;
                        this.recordDroppedEvent("before_send", "span", z)
                    }
                    throw new f8.SentryError(`${Y} returned \`null\`, will not send event.`, "log")
                }
                let K = Q && Q.getSession();
                if (!G && K) this._updateSessionFromEvent(K, V);
                if (G) {
                    let H = V.sdkProcessingMetadata && V.sdkProcessingMetadata.spanCountBeforeProcessing || 0,
                        z = V.spans ? V.spans.length : 0,
                        $ = H - z;
                    if ($ > 0) this.recordDroppedEvent("before_send", "span", $)
                }
                let C = V.transaction_info;
                if (G && C && V.transaction !== A.transaction) V.transaction_info = {
                    ...C,
                    source: "custom"
                };
                return this.sendEvent(V, B), V
            }).then(null, (V) => {
                if (V instanceof f8.SentryError) throw V;
                throw this.captureException(V, {
                    data: {
                        __sentry__: !0
                    },
                    originalException: V
                }), new f8.SentryError(`Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${V}`)
            })
        }
        _process(A) {
            this._numProcessing++, A.then((B) => {
                return this._numProcessing--, B
            }, (B) => {
                return this._numProcessing--, B
            })
        }
        _sendEnvelope(A) {
            if (this.emit("beforeEnvelope", A), this._isEnabled() && this._transport) return this._transport.send(A).then(null, (B) => {
                BN.DEBUG_BUILD && f8.logger.error("Error while sending event:", B)
            });
            else BN.DEBUG_BUILD && f8.logger.error("Transport disabled")
        }
        _clearOutcomes() {
            let A = this._outcomes;
            return this._outcomes = {}, Object.keys(A).map((B) => {
                let [Q, Z] = B.split(":");
                return {
                    reason: Q,
                    category: Z,
                    quantity: A[B]
                }
            })
        }
    }

    function AF9(A, B) {
        let Q = `${B} must return \`null\` or a valid event.`;
        if (f8.isThenable(A)) return A.then((Z) => {
            if (!f8.isPlainObject(Z) && Z !== null) throw new f8.SentryError(Q);
            return Z
        }, (Z) => {
            throw new f8.SentryError(`${B} rejected with ${Z}`)
        });
        else if (!f8.isPlainObject(A) && A !== null) throw new f8.SentryError(Q);
        return A
    }

    function BF9(A, B, Q) {
        let {
            beforeSend: Z,
            beforeSendTransaction: D
        } = A;
        if (Nf0(B) && Z) return Z(B, Q);
        if (Lf0(B) && D) {
            if (B.spans) {
                let G = B.spans.length;
                B.sdkProcessingMetadata = {
                    ...B.sdkProcessingMetadata,
                    spanCountBeforeProcessing: G
                }
            }
            return D(B, Q)
        }
        return B
    }

    function Nf0(A) {
        return A.type === void 0
    }

    function Lf0(A) {
        return A.type === "transaction"
    }

    function QF9(A) {
        let B = sG9.getClient();
        if (!B || !B.addEventProcessor) return;
        B.addEventProcessor(A)
    }
    Mf0.BaseClient = qf0;
    Mf0.addEventProcessor = QF9
});
var gc1 = E((Rf0) => {
    Object.defineProperty(Rf0, "__esModule", {
        value: !0
    });
    var hc1 = EA();

    function GF9(A, B, Q, Z, D) {
        let G = {
            sent_at: new Date().toISOString()
        };
        if (Q && Q.sdk) G.sdk = {
            name: Q.sdk.name,
            version: Q.sdk.version
        };
        if (!!Z && !!D) G.dsn = hc1.dsnToString(D);
        if (B) G.trace = hc1.dropUndefinedKeys(B);
        let F = FF9(A);
        return hc1.createEnvelope(G, [F])
    }

    function FF9(A) {
        return [{
            type: "check_in"
        }, A]
    }
    Rf0.createCheckInEnvelope = GF9
});
var n21 = E((Of0) => {
    Object.defineProperty(Of0, "__esModule", {
        value: !0
    });
    var YF9 = "c",
        WF9 = "g",
        JF9 = "s",
        XF9 = "d",
        VF9 = 5000,
        KF9 = 1e4,
        CF9 = 1e4;
    Of0.COUNTER_METRIC_TYPE = YF9;
    Of0.DEFAULT_BROWSER_FLUSH_INTERVAL = VF9;
    Of0.DEFAULT_FLUSH_INTERVAL = KF9;
    Of0.DISTRIBUTION_METRIC_TYPE = XF9;
    Of0.GAUGE_METRIC_TYPE = WF9;
    Of0.MAX_WEIGHT = CF9;
    Of0.SET_METRIC_TYPE = JF9
});
var lc1 = E((Tf0) => {
    Object.defineProperty(Tf0, "__esModule", {
        value: !0
    });
    var pJ1 = n21(),
        NF9 = i21();
    class uc1 {
        constructor(A) {
            this._value = A
        }
        get weight() {
            return 1
        }
        add(A) {
            this._value += A
        }
        toString() {
            return `${this._value}`
        }
    }
    class mc1 {
        constructor(A) {
            this._last = A, this._min = A, this._max = A, this._sum = A, this._count = 1
        }
        get weight() {
            return 5
        }
        add(A) {
            if (this._last = A, A < this._min) this._min = A;
            if (A > this._max) this._max = A;
            this._sum += A, this._count++
        }
        toString() {
            return `${this._last}:${this._min}:${this._max}:${this._sum}:${this._count}`
        }
    }
    class dc1 {
        constructor(A) {
            this._value = [A]
        }
        get weight() {
            return this._value.length
        }
        add(A) {
            this._value.push(A)
        }
        toString() {
            return this._value.join(":")
        }
    }
    class cc1 {
        constructor(A) {
            this.first = A, this._value = new Set([A])
        }
        get weight() {
            return this._value.size
        }
        add(A) {
            this._value.add(A)
        }
        toString() {
            return Array.from(this._value).map((A) => typeof A === "string" ? NF9.simpleHash(A) : A).join(":")
        }
    }
    var LF9 = {
        [pJ1.COUNTER_METRIC_TYPE]: uc1,
        [pJ1.GAUGE_METRIC_TYPE]: mc1,
        [pJ1.DISTRIBUTION_METRIC_TYPE]: dc1,
        [pJ1.SET_METRIC_TYPE]: cc1
    };
    Tf0.CounterMetric = uc1;
    Tf0.DistributionMetric = dc1;
    Tf0.GaugeMetric = mc1;
    Tf0.METRIC_MAP = LF9;
    Tf0.SetMetric = cc1
});
var yf0 = E((jf0) => {
    Object.defineProperty(jf0, "__esModule", {
        value: !0
    });
    var Pf0 = EA(),
        a21 = n21(),
        SF9 = lc1(),
        jF9 = c21(),
        iJ1 = i21();
    class Sf0 {
        constructor(A) {
            if (this._client = A, this._buckets = new Map, this._bucketsTotalWeight = 0, this._interval = setInterval(() => this._flush(), a21.DEFAULT_FLUSH_INTERVAL), this._interval.unref) this._interval.unref();
            this._flushShift = Math.floor(Math.random() * a21.DEFAULT_FLUSH_INTERVAL / 1000), this._forceFlush = !1
        }
        add(A, B, Q, Z = "none", D = {}, G = Pf0.timestampInSeconds()) {
            let F = Math.floor(G),
                I = iJ1.sanitizeMetricKey(B),
                Y = iJ1.sanitizeTags(D),
                W = iJ1.sanitizeUnit(Z),
                J = iJ1.getBucketKey(A, I, W, Y),
                X = this._buckets.get(J),
                V = X && A === a21.SET_METRIC_TYPE ? X.metric.weight : 0;
            if (X) {
                if (X.metric.add(Q), X.timestamp < F) X.timestamp = F
            } else X = {
                metric: new SF9.METRIC_MAP[A](Q),
                timestamp: F,
                metricType: A,
                name: I,
                unit: W,
                tags: Y
            }, this._buckets.set(J, X);
            let K = typeof Q === "string" ? X.metric.weight - V : Q;
            if (jF9.updateMetricSummaryOnActiveSpan(A, I, K, W, D, J), this._bucketsTotalWeight += X.metric.weight, this._bucketsTotalWeight >= a21.MAX_WEIGHT) this.flush()
        }
        flush() {
            this._forceFlush = !0, this._flush()
        }
        close() {
            this._forceFlush = !0, clearInterval(this._interval), this._flush()
        }
        _flush() {
            if (this._forceFlush) {
                this._forceFlush = !1, this._bucketsTotalWeight = 0, this._captureMetrics(this._buckets), this._buckets.clear();
                return
            }
            let A = Math.floor(Pf0.timestampInSeconds()) - a21.DEFAULT_FLUSH_INTERVAL / 1000 - this._flushShift,
                B = new Map;
            for (let [Q, Z] of this._buckets)
                if (Z.timestamp <= A) B.set(Q, Z), this._bucketsTotalWeight -= Z.metric.weight;
            for (let [Q] of B) this._buckets.delete(Q);
            this._captureMetrics(B)
        }
        _captureMetrics(A) {
            if (A.size > 0 && this._client.captureAggregateMetrics) {
                let B = Array.from(A).map(([, Q]) => Q);
                this._client.captureAggregateMetrics(B)
            }
        }
    }
    jf0.MetricsAggregator = Sf0
});
var vf0 = E((xf0) => {
    Object.defineProperty(xf0, "__esModule", {
        value: !0
    });
    var CO = EA(),
        kF9 = fc1(),
        _F9 = gc1(),
        nJ1 = vG(),
        xF9 = nH(),
        vF9 = yf0(),
        bF9 = _c1(),
        fF9 = yc1(),
        hF9 = QV(),
        gF9 = Pl();
    yl();
    var kf0 = Pf();
    class _f0 extends kF9.BaseClient {
        constructor(A) {
            fF9.addTracingExtensions();
            super(A);
            if (A._experiments && A._experiments.metricsAggregator) this.metricsAggregator = new vF9.MetricsAggregator(this)
        }
        eventFromException(A, B) {
            return CO.resolvedSyncPromise(CO.eventFromUnknownInput(xF9.getClient(), this._options.stackParser, A, B))
        }
        eventFromMessage(A, B = "info", Q) {
            return CO.resolvedSyncPromise(CO.eventFromMessage(this._options.stackParser, A, B, Q, this._options.attachStacktrace))
        }
        captureException(A, B, Q) {
            if (this._options.autoSessionTracking && this._sessionFlusher && Q) {
                let Z = Q.getRequestSession();
                if (Z && Z.status === "ok") Z.status = "errored"
            }
            return super.captureException(A, B, Q)
        }
        captureEvent(A, B, Q) {
            if (this._options.autoSessionTracking && this._sessionFlusher && Q) {
                if ((A.type || "exception") === "exception" && A.exception && A.exception.values && A.exception.values.length > 0) {
                    let G = Q.getRequestSession();
                    if (G && G.status === "ok") G.status = "errored"
                }
            }
            return super.captureEvent(A, B, Q)
        }
        close(A) {
            if (this._sessionFlusher) this._sessionFlusher.close();
            return super.close(A)
        }
        initSessionFlusher() {
            let {
                release: A,
                environment: B
            } = this._options;
            if (!A) nJ1.DEBUG_BUILD && CO.logger.warn("Cannot initialise an instance of SessionFlusher if no release is provided!");
            else this._sessionFlusher = new bF9.SessionFlusher(this, {
                release: A,
                environment: B
            })
        }
        captureCheckIn(A, B, Q) {
            let Z = "checkInId" in A && A.checkInId ? A.checkInId : CO.uuid4();
            if (!this._isEnabled()) return nJ1.DEBUG_BUILD && CO.logger.warn("SDK not enabled, will not capture checkin."), Z;
            let D = this.getOptions(),
                {
                    release: G,
                    environment: F,
                    tunnel: I
                } = D,
                Y = {
                    check_in_id: Z,
                    monitor_slug: A.monitorSlug,
                    status: A.status,
                    release: G,
                    environment: F
                };
            if ("duration" in A) Y.duration = A.duration;
            if (B) Y.monitor_config = {
                schedule: B.schedule,
                checkin_margin: B.checkinMargin,
                max_runtime: B.maxRuntime,
                timezone: B.timezone
            };
            let [W, J] = this._getTraceInfoFromScope(Q);
            if (J) Y.contexts = {
                trace: J
            };
            let X = _F9.createCheckInEnvelope(Y, W, this.getSdkMetadata(), I, this.getDsn());
            return nJ1.DEBUG_BUILD && CO.logger.info("Sending checkin:", A.monitorSlug, A.status), this._sendEnvelope(X), Z
        }
        _captureRequestSession() {
            if (!this._sessionFlusher) nJ1.DEBUG_BUILD && CO.logger.warn("Discarded request mode session because autoSessionTracking option was disabled");
            else this._sessionFlusher.incrementSessionStatusCount()
        }
        _prepareEvent(A, B, Q, Z) {
            if (this._options.platform) A.platform = A.platform || this._options.platform;
            if (this._options.runtime) A.contexts = {
                ...A.contexts,
                runtime: (A.contexts || {}).runtime || this._options.runtime
            };
            if (this._options.serverName) A.server_name = A.server_name || this._options.serverName;
            return super._prepareEvent(A, B, Q, Z)
        }
        _getTraceInfoFromScope(A) {
            if (!A) return [void 0, void 0];
            let B = A.getSpan();
            if (B) return [gF9.getRootSpan(B) ? kf0.getDynamicSamplingContextFromSpan(B) : void 0, hF9.spanToTraceContext(B)];
            let {
                traceId: Q,
                spanId: Z,
                parentSpanId: D,
                dsc: G
            } = A.getPropagationContext(), F = {
                trace_id: Q,
                span_id: Z,
                parent_span_id: D
            };
            if (G) return [G, F];
            return [kf0.getDynamicSamplingContextFromClient(Q, this, A), F]
        }
    }
    xf0.ServerRuntimeClient = _f0
});
var gf0 = E((hf0) => {
    Object.defineProperty(hf0, "__esModule", {
        value: !0
    });
    var bf0 = EA(),
        mF9 = vG(),
        dF9 = nH(),
        cF9 = eq();

    function lF9(A, B) {
        if (B.debug === !0)
            if (mF9.DEBUG_BUILD) bf0.logger.enable();
            else bf0.consoleSandbox(() => {
                console.warn("[Sentry] Cannot initialize SDK with `debug` option using a non-debug bundle.")
            });
        dF9.getCurrentScope().update(B.initialScope);
        let Z = new A(B);
        ff0(Z), pF9(Z)
    }

    function ff0(A) {
        let Q = cF9.getCurrentHub().getStackTop();
        Q.client = A, Q.scope.setClient(A)
    }

    function pF9(A) {
        if (A.init) A.init();
        else if (A.setupIntegrations) A.setupIntegrations()
    }
    hf0.initAndBind = lF9;
    hf0.setCurrentClient = ff0
});
var lf0 = E((cf0) => {
    Object.defineProperty(cf0, "__esModule", {
        value: !0
    });
    var DV = EA(),
        uf0 = vG(),
        df0 = 30;

    function aF9(A, B, Q = DV.makePromiseBuffer(A.bufferSize || df0)) {
        let Z = {},
            D = (F) => Q.drain(F);

        function G(F) {
            let I = [];
            if (DV.forEachEnvelopeItem(F, (X, V) => {
                    let K = DV.envelopeItemTypeToDataCategory(V);
                    if (DV.isRateLimited(Z, K)) {
                        let C = mf0(X, V);
                        A.recordDroppedEvent("ratelimit_backoff", K, C)
                    } else I.push(X)
                }), I.length === 0) return DV.resolvedSyncPromise();
            let Y = DV.createEnvelope(F[0], I),
                W = (X) => {
                    DV.forEachEnvelopeItem(Y, (V, K) => {
                        let C = mf0(V, K);
                        A.recordDroppedEvent(X, DV.envelopeItemTypeToDataCategory(K), C)
                    })
                },
                J = () => B({
                    body: DV.serializeEnvelope(Y, A.textEncoder)
                }).then((X) => {
                    if (X.statusCode !== void 0 && (X.statusCode < 200 || X.statusCode >= 300)) uf0.DEBUG_BUILD && DV.logger.warn(`Sentry responded with status code ${X.statusCode} to sent event.`);
                    return Z = DV.updateRateLimits(Z, X), X
                }, (X) => {
                    throw W("network_error"), X
                });
            return Q.add(J).then((X) => X, (X) => {
                if (X instanceof DV.SentryError) return uf0.DEBUG_BUILD && DV.logger.error("Skipped sending event because buffer is full."), W("queue_overflow"), DV.resolvedSyncPromise();
                else throw X
            })
        }
        return G.__sentry__baseTransport__ = !0, {
            send: G,
            flush: D
        }
    }

    function mf0(A, B) {
        if (B !== "event" && B !== "transaction") return;
        return Array.isArray(A) ? A[1] : void 0
    }
    cf0.DEFAULT_TRANSPORT_BUFFER_SIZE = df0;
    cf0.createTransport = aF9
});
var nf0 = E((if0) => {
    Object.defineProperty(if0, "__esModule", {
        value: !0
    });
    var ic1 = EA(),
        oF9 = vG(),
        pf0 = 100,
        nc1 = 5000,
        tF9 = 3600000;

    function pc1(A, B) {
        oF9.DEBUG_BUILD && ic1.logger.info(`[Offline]: ${A}`, B)
    }

    function eF9(A) {
        return (B) => {
            let Q = A(B),
                Z = B.createStore ? B.createStore(B) : void 0,
                D = nc1,
                G;

            function F(J, X, V) {
                if (ic1.envelopeContainsItemType(J, ["replay_event", "replay_recording", "client_report"])) return !1;
                if (B.shouldStore) return B.shouldStore(J, X, V);
                return !0
            }

            function I(J) {
                if (!Z) return;
                if (G) clearTimeout(G);
                if (G = setTimeout(async () => {
                        G = void 0;
                        let X = await Z.pop();
                        if (X) pc1("Attempting to send previously queued event"), W(X).catch((V) => {
                            pc1("Failed to retry sending", V)
                        })
                    }, J), typeof G !== "number" && G.unref) G.unref()
            }

            function Y() {
                if (G) return;
                I(D), D = Math.min(D * 2, tF9)
            }
            async function W(J) {
                try {
                    let X = await Q.send(J),
                        V = pf0;
                    if (X) {
                        if (X.headers && X.headers["retry-after"]) V = ic1.parseRetryAfterHeader(X.headers["retry-after"]);
                        else if ((X.statusCode || 0) >= 400) return X
                    }
                    return I(V), D = nc1, X
                } catch (X) {
                    if (Z && await F(J, X, D)) return await Z.insert(J), Y(), pc1("Error sending. Event queued", X), {};
                    else throw X
                }
            }
            if (B.flushAtStartup) Y();
            return {
                send: W,
                flush: (J) => Q.flush(J)
            }
        }
    }
    if0.MIN_DELAY = pf0;
    if0.START_DELAY = nc1;
    if0.makeOfflineTransport = eF9
});
var sf0 = E((af0) => {
    Object.defineProperty(af0, "__esModule", {
        value: !0
    });
    var ac1 = EA(),
        ZI9 = dJ1();

    function sc1(A, B) {
        let Q;
        return ac1.forEachEnvelopeItem(A, (Z, D) => {
            if (B.includes(D)) Q = Array.isArray(Z) ? Z[1] : void 0;
            return !!Q
        }), Q
    }

    function DI9(A, B) {
        return (Q) => {
            let Z = A(Q);
            return {
                ...Z,
                send: async (D) => {
                    let G = sc1(D, ["event", "transaction", "profile", "replay_event"]);
                    if (G) G.release = B;
                    return Z.send(D)
                }
            }
        }
    }

    function GI9(A, B) {
        return ac1.createEnvelope(B ? {
            ...A[0],
            dsn: B
        } : A[0], A[1])
    }

    function FI9(A, B) {
        return (Q) => {
            let Z = A(Q),
                D = new Map;

            function G(Y, W) {
                let J = W ? `${Y}:${W}` : Y,
                    X = D.get(J);
                if (!X) {
                    let V = ac1.dsnFromString(Y);
                    if (!V) return;
                    let K = ZI9.getEnvelopeEndpointWithUrlEncodedAuth(V, Q.tunnel);
                    X = W ? DI9(A, W)({
                        ...Q,
                        url: K
                    }) : A({
                        ...Q,
                        url: K
                    }), D.set(J, X)
                }
                return [Y, X]
            }
            async function F(Y) {
                function W(V) {
                    let K = V && V.length ? V : ["event"];
                    return sc1(Y, K)
                }
                let J = B({
                    envelope: Y,
                    getEvent: W
                }).map((V) => {
                    if (typeof V === "string") return G(V, void 0);
                    else return G(V.dsn, V.release)
                }).filter((V) => !!V);
                if (J.length === 0) J.push(["", Z]);
                return (await Promise.all(J.map(([V, K]) => K.send(GI9(Y, V)))))[0]
            }
            async function I(Y) {
                let W = [await Z.flush(Y)];
                for (let [, J] of D) W.push(await J.flush(Y));
                return W.every((J) => J)
            }
            return {
                send: F,
                flush: I
            }
        }
    }
    af0.eventFromEnvelope = sc1;
    af0.makeMultiplexedTransport = FI9
});
var tf0 = E((of0) => {
    Object.defineProperty(of0, "__esModule", {
        value: !0
    });
    var rf0 = EA();

    function WI9(A, B) {
        let Q = {
            sent_at: new Date().toISOString()
        };
        if (B) Q.dsn = rf0.dsnToString(B);
        let Z = A.map(JI9);
        return rf0.createEnvelope(Q, Z)
    }

    function JI9(A) {
        return [{
            type: "span"
        }, A]
    }
    of0.createSpanEnvelope = WI9
});
var Bh0 = E((Ah0) => {
    Object.defineProperty(Ah0, "__esModule", {
        value: !0
    });

    function VI9(A, B) {
        let Q = B && HI9(B) ? B.getClient() : B,
            Z = Q && Q.getDsn(),
            D = Q && Q.getOptions().tunnel;
        return CI9(A, Z) || KI9(A, D)
    }

    function KI9(A, B) {
        if (!B) return !1;
        return ef0(A) === ef0(B)
    }

    function CI9(A, B) {
        return B ? A.includes(B.host) : !1
    }

    function ef0(A) {
        return A[A.length - 1] === "/" ? A.slice(0, -1) : A
    }

    function HI9(A) {
        return A.getClient !== void 0
    }
    Ah0.isSentryRequestUrl = VI9
});
var Zh0 = E((Qh0) => {
    Object.defineProperty(Qh0, "__esModule", {
        value: !0
    });

    function EI9(A, ...B) {
        let Q = new String(String.raw(A, ...B));
        return Q.__sentry_template_string__ = A.join("\x00").replace(/%/g, "%%").replace(/\0/g, "%s"), Q.__sentry_template_values__ = B, Q
    }
    Qh0.parameterize = EI9
});
var Fh0 = E((Gh0) => {
    Object.defineProperty(Gh0, "__esModule", {
        value: !0
    });
    var Dh0 = RJ1();

    function wI9(A, B, Q = [B], Z = "npm") {
        let D = A._metadata || {};
        if (!D.sdk) D.sdk = {
            name: `sentry.javascript.${B}`,
            packages: Q.map((G) => ({
                name: `${Z}:@sentry/${G}`,
                version: Dh0.SDK_VERSION
            })),
            version: Dh0.SDK_VERSION
        };
        A._metadata = D
    }
    Gh0.applySdkMetadata = wI9
});
var Xh0 = E((Jh0) => {
    Object.defineProperty(Jh0, "__esModule", {
        value: !0
    });
    var rc1 = EA(),
        Yh0 = new Map,
        Ih0 = new Set;

    function qI9(A) {
        if (!rc1.GLOBAL_OBJ._sentryModuleMetadata) return;
        for (let B of Object.keys(rc1.GLOBAL_OBJ._sentryModuleMetadata)) {
            let Q = rc1.GLOBAL_OBJ._sentryModuleMetadata[B];
            if (Ih0.has(B)) continue;
            Ih0.add(B);
            let Z = A(B);
            for (let D of Z.reverse())
                if (D.filename) {
                    Yh0.set(D.filename, Q);
                    break
                }
        }
    }

    function Wh0(A, B) {
        return qI9(A), Yh0.get(B)
    }

    function NI9(A, B) {
        try {
            B.exception.values.forEach((Q) => {
                if (!Q.stacktrace) return;
                for (let Z of Q.stacktrace.frames || []) {
                    if (!Z.filename) continue;
                    let D = Wh0(A, Z.filename);
                    if (D) Z.module_metadata = D
                }
            })
        } catch (Q) {}
    }

    function LI9(A) {
        try {
            A.exception.values.forEach((B) => {
                if (!B.stacktrace) return;
                for (let Q of B.stacktrace.frames || []) delete Q.module_metadata
            })
        } catch (B) {}
    }
    Jh0.addMetadataToStackFrames = NI9;
    Jh0.getMetadataForUrl = Wh0;
    Jh0.stripMetadataFromStackFrames = LI9
});
var Eh0 = E((zh0) => {
    Object.defineProperty(zh0, "__esModule", {
        value: !0
    });
    var TI9 = EA(),
        Kh0 = KO(),
        Vh0 = Xh0(),
        Ch0 = "ModuleMetadata",
        PI9 = () => {
            return {
                name: Ch0,
                setupOnce() {},
                setup(A) {
                    if (typeof A.on !== "function") return;
                    A.on("beforeEnvelope", (B) => {
                        TI9.forEachEnvelopeItem(B, (Q, Z) => {
                            if (Z === "event") {
                                let D = Array.isArray(Q) ? Q[1] : void 0;
                                if (D) Vh0.stripMetadataFromStackFrames(D), Q[1] = D
                            }
                        })
                    })
                },
                processEvent(A, B, Q) {
                    let Z = Q.getOptions().stackParser;
                    return Vh0.addMetadataToStackFrames(Z, A), A
                }
            }
        },
        Hh0 = Kh0.defineIntegration(PI9),
        SI9 = Kh0.convertIntegrationFnToClass(Ch0, Hh0);
    zh0.ModuleMetadata = SI9;
    zh0.moduleMetadataIntegration = Hh0
});
var Lh0 = E((Nh0) => {
    Object.defineProperty(Nh0, "__esModule", {
        value: !0
    });
    var Uh0 = EA(),
        wh0 = KO(),
        kI9 = QV(),
        oc1 = {
            include: {
                cookies: !0,
                data: !0,
                headers: !0,
                ip: !1,
                query_string: !0,
                url: !0,
                user: {
                    id: !0,
                    username: !0,
                    email: !0
                }
            },
            transactionNamingScheme: "methodPath"
        },
        $h0 = "RequestData",
        _I9 = (A = {}) => {
            let B = Uh0.addRequestDataToEvent,
                Q = {
                    ...oc1,
                    ...A,
                    include: {
                        method: !0,
                        ...oc1.include,
                        ...A.include,
                        user: A.include && typeof A.include.user === "boolean" ? A.include.user : {
                            ...oc1.include.user,
                            ...(A.include || {}).user
                        }
                    }
                };
            return {
                name: $h0,
                setupOnce() {},
                processEvent(Z, D, G) {
                    let {
                        transactionNamingScheme: F
                    } = Q, {
                        sdkProcessingMetadata: I = {}
                    } = Z, Y = I.request;
                    if (!Y) return Z;
                    let W = I.requestDataOptionsFromExpressHandler || I.requestDataOptionsFromGCPWrapper || vI9(Q),
                        J = B(Z, Y, W);
                    if (Z.type === "transaction" || F === "handler") return J;
                    let V = Y._sentryTransaction;
                    if (V) {
                        let K = kI9.spanToJSON(V).description || "",
                            C = bI9(G) === "sentry.javascript.nextjs" ? K.startsWith("/api") : F !== "path",
                            [H] = Uh0.extractPathForTransaction(Y, {
                                path: !0,
                                method: C,
                                customRoute: K
                            });
                        J.transaction = H
                    }
                    return J
                }
            }
        },
        qh0 = wh0.defineIntegration(_I9),
        xI9 = wh0.convertIntegrationFnToClass($h0, qh0);

    function vI9(A) {
        let {
            transactionNamingScheme: B,
            include: {
                ip: Q,
                user: Z,
                ...D
            }
        } = A, G = [];
        for (let [I, Y] of Object.entries(D))
            if (Y) G.push(I);
        let F;
        if (Z === void 0) F = !0;
        else if (typeof Z === "boolean") F = Z;
        else {
            let I = [];
            for (let [Y, W] of Object.entries(Z))
                if (W) I.push(Y);
            F = I
        }
        return {
            include: {
                ip: Q,
                user: F,
                request: G.length !== 0 ? G : void 0,
                transaction: B
            }
        }
    }

    function bI9(A) {
        try {
            return A.getOptions()._metadata.sdk.name
        } catch (B) {
            return
        }
    }
    Nh0.RequestData = xI9;
    Nh0.requestDataIntegration = qh0
});
var tc1 = E((Th0) => {
    Object.defineProperty(Th0, "__esModule", {
        value: !0
    });
    var DI = EA(),
        kf = vG(),
        Mh0 = KO(),
        gI9 = [/^Script error\.?$/, /^Javascript error: Script error\.? on line 0$/, /^ResizeObserver loop completed with undelivered notifications.$/, /^Cannot redefine property: googletag$/],
        uI9 = [/^.*\/healthcheck$/, /^.*\/healthy$/, /^.*\/live$/, /^.*\/ready$/, /^.*\/heartbeat$/, /^.*\/health$/, /^.*\/healthz$/],
        Rh0 = "InboundFilters",
        mI9 = (A = {}) => {
            return {
                name: Rh0,
                setupOnce() {},
                processEvent(B, Q, Z) {
                    let D = Z.getOptions(),
                        G = cI9(A, D);
                    return lI9(B, G) ? null : B
                }
            }
        },
        Oh0 = Mh0.defineIntegration(mI9),
        dI9 = Mh0.convertIntegrationFnToClass(Rh0, Oh0);

    function cI9(A = {}, B = {}) {
        return {
            allowUrls: [...A.allowUrls || [], ...B.allowUrls || []],
            denyUrls: [...A.denyUrls || [], ...B.denyUrls || []],
            ignoreErrors: [...A.ignoreErrors || [], ...B.ignoreErrors || [], ...A.disableErrorDefaults ? [] : gI9],
            ignoreTransactions: [...A.ignoreTransactions || [], ...B.ignoreTransactions || [], ...A.disableTransactionDefaults ? [] : uI9],
            ignoreInternal: A.ignoreInternal !== void 0 ? A.ignoreInternal : !0
        }
    }

    function lI9(A, B) {
        if (B.ignoreInternal && rI9(A)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being internal Sentry Error.
Event: ${DI.getEventDescription(A)}`), !0;
        if (pI9(A, B.ignoreErrors)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being matched by \`ignoreErrors\` option.
Event: ${DI.getEventDescription(A)}`), !0;
        if (iI9(A, B.ignoreTransactions)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being matched by \`ignoreTransactions\` option.
Event: ${DI.getEventDescription(A)}`), !0;
        if (nI9(A, B.denyUrls)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to being matched by \`denyUrls\` option.
Event: ${DI.getEventDescription(A)}.
Url: ${aJ1(A)}`), !0;
        if (!aI9(A, B.allowUrls)) return kf.DEBUG_BUILD && DI.logger.warn(`Event dropped due to not being matched by \`allowUrls\` option.
Event: ${DI.getEventDescription(A)}.
Url: ${aJ1(A)}`), !0;
        return !1
    }

    function pI9(A, B) {
        if (A.type || !B || !B.length) return !1;
        return sI9(A).some((Q) => DI.stringMatchesSomePattern(Q, B))
    }

    function iI9(A, B) {
        if (A.type !== "transaction" || !B || !B.length) return !1;
        let Q = A.transaction;
        return Q ? DI.stringMatchesSomePattern(Q, B) : !1
    }

    function nI9(A, B) {
        if (!B || !B.length) return !1;
        let Q = aJ1(A);
        return !Q ? !1 : DI.stringMatchesSomePattern(Q, B)
    }

    function aI9(A, B) {
        if (!B || !B.length) return !0;
        let Q = aJ1(A);
        return !Q ? !0 : DI.stringMatchesSomePattern(Q, B)
    }

    function sI9(A) {
        let B = [];
        if (A.message) B.push(A.message);
        let Q;
        try {
            Q = A.exception.values[A.exception.values.length - 1]
        } catch (Z) {}
        if (Q) {
            if (Q.value) {
                if (B.push(Q.value), Q.type) B.push(`${Q.type}: ${Q.value}`)
            }
        }
        if (kf.DEBUG_BUILD && B.length === 0) DI.logger.error(`Could not extract message for event ${DI.getEventDescription(A)}`);
        return B
    }

    function rI9(A) {
        try {
            return A.exception.values[0].type === "SentryError"
        } catch (B) {}
        return !1
    }

    function oI9(A = []) {
        for (let B = A.length - 1; B >= 0; B--) {
            let Q = A[B];
            if (Q && Q.filename !== "<anonymous>" && Q.filename !== "[native code]") return Q.filename || null
        }
        return null
    }

    function aJ1(A) {
        try {
            let B;
            try {
                B = A.exception.values[0].stacktrace.frames
            } catch (Q) {}
            return B ? oI9(B) : null
        } catch (B) {
            return kf.DEBUG_BUILD && DI.logger.error(`Cannot extract url for event ${DI.getEventDescription(A)}`), null
        }
    }
    Th0.InboundFilters = dI9;
    Th0.inboundFiltersIntegration = Oh0
});
var ec1 = E((_h0) => {
    Object.defineProperty(_h0, "__esModule", {
        value: !0
    });
    var AY9 = EA(),
        BY9 = nH(),
        jh0 = KO(),
        Ph0, yh0 = "FunctionToString",
        Sh0 = new WeakMap,
        QY9 = () => {
            return {
                name: yh0,
                setupOnce() {
                    Ph0 = Function.prototype.toString;
                    try {
                        Function.prototype.toString = function(...A) {
                            let B = AY9.getOriginalFunction(this),
                                Q = Sh0.has(BY9.getClient()) && B !== void 0 ? B : this;
                            return Ph0.apply(Q, A)
                        }
                    } catch (A) {}
                },
                setup(A) {
                    Sh0.set(A, !0)
                }
            }
        },
        kh0 = jh0.defineIntegration(QY9),
        ZY9 = jh0.convertIntegrationFnToClass(yh0, kh0);
    _h0.FunctionToString = ZY9;
    _h0.functionToStringIntegration = kh0
});
var Al1 = E((hh0) => {
    Object.defineProperty(hh0, "__esModule", {
        value: !0
    });
    var xh0 = EA(),
        vh0 = KO(),
        FY9 = "cause",
        IY9 = 5,
        bh0 = "LinkedErrors",
        YY9 = (A = {}) => {
            let B = A.limit || IY9,
                Q = A.key || FY9;
            return {
                name: bh0,
                setupOnce() {},
                preprocessEvent(Z, D, G) {
                    let F = G.getOptions();
                    xh0.applyAggregateErrorsToEvent(xh0.exceptionFromError, F.stackParser, F.maxValueLength, Q, B, Z, D)
                }
            }
        },
        fh0 = vh0.defineIntegration(YY9),
        WY9 = vh0.convertIntegrationFnToClass(bh0, fh0);
    hh0.LinkedErrors = WY9;
    hh0.linkedErrorsIntegration = fh0
});
var uh0 = E((gh0) => {
    Object.defineProperty(gh0, "__esModule", {
        value: !0
    });
    var VY9 = ec1(),
        KY9 = tc1(),
        CY9 = Al1();
    gh0.FunctionToString = VY9.FunctionToString;
    gh0.InboundFilters = KY9.InboundFilters;
    gh0.LinkedErrors = CY9.LinkedErrors
});
var lh0 = E((ch0) => {
    Object.defineProperty(ch0, "__esModule", {
        value: !0
    });
    var UY9 = EA(),
        mh0 = n21(),
        wY9 = lc1(),
        $Y9 = c21(),
        sJ1 = i21();
    class dh0 {
        constructor(A) {
            this._client = A, this._buckets = new Map, this._interval = setInterval(() => this.flush(), mh0.DEFAULT_BROWSER_FLUSH_INTERVAL)
        }
        add(A, B, Q, Z = "none", D = {}, G = UY9.timestampInSeconds()) {
            let F = Math.floor(G),
                I = sJ1.sanitizeMetricKey(B),
                Y = sJ1.sanitizeTags(D),
                W = sJ1.sanitizeUnit(Z),
                J = sJ1.getBucketKey(A, I, W, Y),
                X = this._buckets.get(J),
                V = X && A === mh0.SET_METRIC_TYPE ? X.metric.weight : 0;
            if (X) {
                if (X.metric.add(Q), X.timestamp < F) X.timestamp = F
            } else X = {
                metric: new wY9.METRIC_MAP[A](Q),
                timestamp: F,
                metricType: A,
                name: I,
                unit: W,
                tags: Y
            }, this._buckets.set(J, X);
            let K = typeof Q === "string" ? X.metric.weight - V : Q;
            $Y9.updateMetricSummaryOnActiveSpan(A, I, K, W, D, J)
        }
        flush() {
            if (this._buckets.size === 0) return;
            if (this._client.captureAggregateMetrics) {
                let A = Array.from(this._buckets).map(([, B]) => B);
                this._client.captureAggregateMetrics(A)
            }
            this._buckets.clear()
        }
        close() {
            clearInterval(this._interval), this.flush()
        }
    }
    ch0.BrowserMetricsAggregator = dh0
});
var sh0 = E((ah0) => {
    Object.defineProperty(ah0, "__esModule", {
        value: !0
    });
    var ph0 = KO(),
        NY9 = lh0(),
        ih0 = "MetricsAggregator",
        LY9 = () => {
            return {
                name: ih0,
                setupOnce() {},
                setup(A) {
                    A.metricsAggregator = new NY9.BrowserMetricsAggregator(A)
                }
            }
        },
        nh0 = ph0.defineIntegration(LY9),
        MY9 = ph0.convertIntegrationFnToClass(ih0, nh0);
    ah0.MetricsAggregator = MY9;
    ah0.metricsAggregatorIntegration = nh0
});
var Gg0 = E((Dg0) => {
    Object.defineProperty(Dg0, "__esModule", {
        value: !0
    });
    var rh0 = EA(),
        oh0 = vG(),
        th0 = nH(),
        TY9 = QV(),
        rJ1 = n21(),
        eh0 = sh0();

    function oJ1(A, B, Q, Z = {}) {
        let D = th0.getClient(),
            G = th0.getCurrentScope();
        if (D) {
            if (!D.metricsAggregator) {
                oh0.DEBUG_BUILD && rh0.logger.warn("No metrics aggregator enabled. Please add the MetricsAggregator integration to use metrics APIs");
                return
            }
            let {
                unit: F,
                tags: I,
                timestamp: Y
            } = Z, {
                release: W,
                environment: J
            } = D.getOptions(), X = G.getTransaction(), V = {};
            if (W) V.release = W;
            if (J) V.environment = J;
            if (X) V.transaction = TY9.spanToJSON(X).description || "";
            oh0.DEBUG_BUILD && rh0.logger.log(`Adding value of ${Q} to ${A} metric ${B}`), D.metricsAggregator.add(A, B, Q, F, {
                ...V,
                ...I
            }, Y)
        }
    }

    function Ag0(A, B = 1, Q) {
        oJ1(rJ1.COUNTER_METRIC_TYPE, A, B, Q)
    }

    function Bg0(A, B, Q) {
        oJ1(rJ1.DISTRIBUTION_METRIC_TYPE, A, B, Q)
    }

    function Qg0(A, B, Q) {
        oJ1(rJ1.SET_METRIC_TYPE, A, B, Q)
    }

    function Zg0(A, B, Q) {
        oJ1(rJ1.GAUGE_METRIC_TYPE, A, B, Q)
    }
    var PY9 = {
        increment: Ag0,
        distribution: Bg0,
        set: Qg0,
        gauge: Zg0,
        MetricsAggregator: eh0.MetricsAggregator,
        metricsAggregatorIntegration: eh0.metricsAggregatorIntegration
    };
    Dg0.distribution = Bg0;
    Dg0.gauge = Zg0;
    Dg0.increment = Ag0;
    Dg0.metrics = PY9;
    Dg0.set = Qg0
});
var jQ = E((Zl1) => {
    Object.defineProperty(Zl1, "__esModule", {
        value: !0
    });
    var Fg0 = yc1(),
        Ig0 = Sc1(),
        xY9 = vJ1(),
        vY9 = hJ1(),
        Yg0 = PJ1(),
        tJ1 = yl(),
        _f = xJ1(),
        Wg0 = Pf(),
        bY9 = Ff0(),
        fY9 = jc1(),
        s21 = l21(),
        Jg0 = kc1(),
        o3 = nH(),
        QN = eq(),
        Bl1 = Tl(),
        hY9 = _c1(),
        Ql1 = NJ1(),
        Xg0 = v21(),
        Vg0 = dJ1(),
        Kg0 = fc1(),
        gY9 = vf0(),
        Cg0 = gf0(),
        uY9 = lf0(),
        mY9 = nf0(),
        dY9 = sf0(),
        cY9 = RJ1(),
        eJ1 = KO(),
        Hg0 = qJ1(),
        lY9 = $J1(),
        pY9 = gc1(),
        iY9 = tf0(),
        nY9 = jJ1(),
        aY9 = Bh0(),
        sY9 = Rc1(),
        rY9 = Zh0(),
        AX1 = QV(),
        oY9 = Pl(),
        tY9 = Fh0(),
        eY9 = Ol(),
        zg0 = Eh0(),
        Eg0 = Lh0(),
        Ug0 = tc1(),
        wg0 = ec1(),
        $g0 = Al1(),
        AW9 = uh0(),
        BW9 = Gg0(),
        QW9 = AW9;
    Zl1.addTracingExtensions = Fg0.addTracingExtensions;
    Zl1.startIdleTransaction = Fg0.startIdleTransaction;
    Zl1.IdleTransaction = Ig0.IdleTransaction;
    Zl1.TRACING_DEFAULTS = Ig0.TRACING_DEFAULTS;
    Zl1.Span = xY9.Span;
    Zl1.Transaction = vY9.Transaction;
    Zl1.extractTraceparentData = Yg0.extractTraceparentData;
    Zl1.getActiveTransaction = Yg0.getActiveTransaction;
    Object.defineProperty(Zl1, "SpanStatus", {
        enumerable: !0,
        get: () => tJ1.SpanStatus
    });
    Zl1.getSpanStatusFromHttpCode = tJ1.getSpanStatusFromHttpCode;
    Zl1.setHttpStatus = tJ1.setHttpStatus;
    Zl1.spanStatusfromHttpCode = tJ1.spanStatusfromHttpCode;
    Zl1.continueTrace = _f.continueTrace;
    Zl1.getActiveSpan = _f.getActiveSpan;
    Zl1.startActiveSpan = _f.startActiveSpan;
    Zl1.startInactiveSpan = _f.startInactiveSpan;
    Zl1.startSpan = _f.startSpan;
    Zl1.startSpanManual = _f.startSpanManual;
    Zl1.trace = _f.trace;
    Zl1.getDynamicSamplingContextFromClient = Wg0.getDynamicSamplingContextFromClient;
    Zl1.getDynamicSamplingContextFromSpan = Wg0.getDynamicSamplingContextFromSpan;
    Zl1.setMeasurement = bY9.setMeasurement;
    Zl1.isValidSampleRate = fY9.isValidSampleRate;
    Zl1.SEMANTIC_ATTRIBUTE_PROFILE_ID = s21.SEMANTIC_ATTRIBUTE_PROFILE_ID;
    Zl1.SEMANTIC_ATTRIBUTE_SENTRY_OP = s21.SEMANTIC_ATTRIBUTE_SENTRY_OP;
    Zl1.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN = s21.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN;
    Zl1.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE = s21.SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE;
    Zl1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE = s21.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE;
    Zl1.createEventEnvelope = Jg0.createEventEnvelope;
    Zl1.createSessionEnvelope = Jg0.createSessionEnvelope;
    Zl1.addBreadcrumb = o3.addBreadcrumb;
    Zl1.captureCheckIn = o3.captureCheckIn;
    Zl1.captureEvent = o3.captureEvent;
    Zl1.captureException = o3.captureException;
    Zl1.captureMessage = o3.captureMessage;
    Zl1.captureSession = o3.captureSession;
    Zl1.close = o3.close;
    Zl1.configureScope = o3.configureScope;
    Zl1.endSession = o3.endSession;
    Zl1.flush = o3.flush;
    Zl1.getClient = o3.getClient;
    Zl1.getCurrentScope = o3.getCurrentScope;
    Zl1.isInitialized = o3.isInitialized;
    Zl1.lastEventId = o3.lastEventId;
    Zl1.setContext = o3.setContext;
    Zl1.setExtra = o3.setExtra;
    Zl1.setExtras = o3.setExtras;
    Zl1.setTag = o3.setTag;
    Zl1.setTags = o3.setTags;
    Zl1.setUser = o3.setUser;
    Zl1.startSession = o3.startSession;
    Zl1.startTransaction = o3.startTransaction;
    Zl1.withActiveSpan = o3.withActiveSpan;
    Zl1.withIsolationScope = o3.withIsolationScope;
    Zl1.withMonitor = o3.withMonitor;
    Zl1.withScope = o3.withScope;
    Zl1.Hub = QN.Hub;
    Zl1.ensureHubOnCarrier = QN.ensureHubOnCarrier;
    Zl1.getCurrentHub = QN.getCurrentHub;
    Zl1.getHubFromCarrier = QN.getHubFromCarrier;
    Zl1.getIsolationScope = QN.getIsolationScope;
    Zl1.getMainCarrier = QN.getMainCarrier;
    Zl1.makeMain = QN.makeMain;
    Zl1.runWithAsyncContext = QN.runWithAsyncContext;
    Zl1.setAsyncContextStrategy = QN.setAsyncContextStrategy;
    Zl1.setHubOnCarrier = QN.setHubOnCarrier;
    Zl1.closeSession = Bl1.closeSession;
    Zl1.makeSession = Bl1.makeSession;
    Zl1.updateSession = Bl1.updateSession;
    Zl1.SessionFlusher = hY9.SessionFlusher;
    Zl1.Scope = Ql1.Scope;
    Zl1.getGlobalScope = Ql1.getGlobalScope;
    Zl1.setGlobalScope = Ql1.setGlobalScope;
    Zl1.addGlobalEventProcessor = Xg0.addGlobalEventProcessor;
    Zl1.notifyEventProcessors = Xg0.notifyEventProcessors;
    Zl1.getEnvelopeEndpointWithUrlEncodedAuth = Vg0.getEnvelopeEndpointWithUrlEncodedAuth;
    Zl1.getReportDialogEndpoint = Vg0.getReportDialogEndpoint;
    Zl1.BaseClient = Kg0.BaseClient;
    Zl1.addEventProcessor = Kg0.addEventProcessor;
    Zl1.ServerRuntimeClient = gY9.ServerRuntimeClient;
    Zl1.initAndBind = Cg0.initAndBind;
    Zl1.setCurrentClient = Cg0.setCurrentClient;
    Zl1.createTransport = uY9.createTransport;
    Zl1.makeOfflineTransport = mY9.makeOfflineTransport;
    Zl1.makeMultiplexedTransport = dY9.makeMultiplexedTransport;
    Zl1.SDK_VERSION = cY9.SDK_VERSION;
    Zl1.addIntegration = eJ1.addIntegration;
    Zl1.convertIntegrationFnToClass = eJ1.convertIntegrationFnToClass;
    Zl1.defineIntegration = eJ1.defineIntegration;
    Zl1.getIntegrationsToSetup = eJ1.getIntegrationsToSetup;
    Zl1.applyScopeDataToEvent = Hg0.applyScopeDataToEvent;
    Zl1.mergeScopeData = Hg0.mergeScopeData;
    Zl1.prepareEvent = lY9.prepareEvent;
    Zl1.createCheckInEnvelope = pY9.createCheckInEnvelope;
    Zl1.createSpanEnvelope = iY9.createSpanEnvelope;
    Zl1.hasTracingEnabled = nY9.hasTracingEnabled;
    Zl1.isSentryRequestUrl = aY9.isSentryRequestUrl;
    Zl1.handleCallbackErrors = sY9.handleCallbackErrors;
    Zl1.parameterize = rY9.parameterize;
    Zl1.spanIsSampled = AX1.spanIsSampled;
    Zl1.spanToJSON = AX1.spanToJSON;
    Zl1.spanToTraceContext = AX1.spanToTraceContext;
    Zl1.spanToTraceHeader = AX1.spanToTraceHeader;
    Zl1.getRootSpan = oY9.getRootSpan;
    Zl1.applySdkMetadata = tY9.applySdkMetadata;
    Zl1.DEFAULT_ENVIRONMENT = eY9.DEFAULT_ENVIRONMENT;
    Zl1.ModuleMetadata = zg0.ModuleMetadata;
    Zl1.moduleMetadataIntegration = zg0.moduleMetadataIntegration;
    Zl1.RequestData = Eg0.RequestData;
    Zl1.requestDataIntegration = Eg0.requestDataIntegration;
    Zl1.InboundFilters = Ug0.InboundFilters;
    Zl1.inboundFiltersIntegration = Ug0.inboundFiltersIntegration;
    Zl1.FunctionToString = wg0.FunctionToString;
    Zl1.functionToStringIntegration = wg0.functionToStringIntegration;
    Zl1.LinkedErrors = $g0.LinkedErrors;
    Zl1.linkedErrorsIntegration = $g0.linkedErrorsIntegration;
    Zl1.metrics = BW9.metrics;
    Zl1.Integrations = QW9
});
var GV = E((qg0) => {
    Object.defineProperty(qg0, "__esModule", {
        value: !0
    });
    var VX9 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
    qg0.DEBUG_BUILD = VX9
});
var rj = E((Lg0) => {
    var {
        _optionalChain: Ng0
    } = EA();
    Object.defineProperty(Lg0, "__esModule", {
        value: !0
    });

    function CX9(A) {
        let B = Ng0([A, "call", (Z) => Z(), "access", (Z) => Z.getClient, "call", (Z) => Z(), "optionalAccess", (Z) => Z.getOptions, "call", (Z) => Z()]);
        return (Ng0([B, "optionalAccess", (Z) => Z.instrumenter]) || "sentry") !== "sentry"
    }
    Lg0.shouldDisableAutoInstrumentation = CX9
});
var Pg0 = E((Tg0) => {
    var {
        _optionalChain: eU
    } = EA();
    Object.defineProperty(Tg0, "__esModule", {
        value: !0
    });
    var Dl1 = jQ(),
        FV = EA(),
        BX1 = GV(),
        zX9 = rj();
    class QX1 {
        static __initStatic() {
            this.id = "Express"
        }
        constructor(A = {}) {
            this.name = QX1.id, this._router = A.router || A.app, this._methods = (Array.isArray(A.methods) ? A.methods : []).concat("use")
        }
        setupOnce(A, B) {
            if (!this._router) {
                BX1.DEBUG_BUILD && FV.logger.error("ExpressIntegration is missing an Express instance");
                return
            }
            if (zX9.shouldDisableAutoInstrumentation(B)) {
                BX1.DEBUG_BUILD && FV.logger.log("Express Integration is skipped because of instrumenter configuration.");
                return
            }
            wX9(this._router, this._methods), $X9(this._router)
        }
    }
    QX1.__initStatic();

    function Mg0(A, B) {
        let Q = A.length;
        switch (Q) {
            case 2:
                return function(Z, D) {
                    let G = D.__sentry_transaction;
                    if (G) {
                        let F = G.startChild({
                            description: A.name,
                            op: `middleware.express.${B}`,
                            origin: "auto.middleware.express"
                        });
                        D.once("finish", () => {
                            F.end()
                        })
                    }
                    return A.call(this, Z, D)
                };
            case 3:
                return function(Z, D, G) {
                    let F = D.__sentry_transaction,
                        I = eU([F, "optionalAccess", (Y) => Y.startChild, "call", (Y) => Y({
                            description: A.name,
                            op: `middleware.express.${B}`,
                            origin: "auto.middleware.express"
                        })]);
                    A.call(this, Z, D, function(...Y) {
                        eU([I, "optionalAccess", (W) => W.end, "call", (W) => W()]), G.call(this, ...Y)
                    })
                };
            case 4:
                return function(Z, D, G, F) {
                    let I = G.__sentry_transaction,
                        Y = eU([I, "optionalAccess", (W) => W.startChild, "call", (W) => W({
                            description: A.name,
                            op: `middleware.express.${B}`,
                            origin: "auto.middleware.express"
                        })]);
                    A.call(this, Z, D, G, function(...W) {
                        eU([Y, "optionalAccess", (J) => J.end, "call", (J) => J()]), F.call(this, ...W)
                    })
                };
            default:
                throw new Error(`Express middleware takes 2-4 arguments. Got: ${Q}`)
        }
    }

    function EX9(A, B) {
        return A.map((Q) => {
            if (typeof Q === "function") return Mg0(Q, B);
            if (Array.isArray(Q)) return Q.map((Z) => {
                if (typeof Z === "function") return Mg0(Z, B);
                return Z
            });
            return Q
        })
    }

    function UX9(A, B) {
        let Q = A[B];
        return A[B] = function(...Z) {
            return Q.call(this, ...EX9(Z, B))
        }, A
    }

    function wX9(A, B = []) {
        B.forEach((Q) => UX9(A, Q))
    }

    function $X9(A) {
        let B = "settings" in A;
        if (B && A._router === void 0 && A.lazyrouter) A.lazyrouter();
        let Q = B ? A._router : A;
        if (!Q) {
            BX1.DEBUG_BUILD && FV.logger.debug("Cannot instrument router for URL Parameterization (did not find a valid router)."), BX1.DEBUG_BUILD && FV.logger.debug("Routing instrumentation is currently only supported in Express 4.");
            return
        }
        let Z = Object.getPrototypeOf(Q),
            D = Z.process_params;
        Z.process_params = function G(F, I, Y, W, J) {
            if (!Y._reconstructedRoute) Y._reconstructedRoute = "";
            let {
                layerRoutePath: X,
                isRegex: V,
                isArray: K,
                numExtraSegments: C
            } = qX9(F);
            if (X || V || K) Y._hasParameters = !0;
            let H;
            if (X) H = X;
            else H = Og0(Y.originalUrl, Y._reconstructedRoute, F.path) || "";
            let z = H.split("/").filter((N) => N.length > 0 && (V || K || !N.includes("*"))).join("/");
            if (z && z.length > 0) Y._reconstructedRoute += `/${z}${V?"/":""}`;
            let $ = FV.getNumberOfUrlSegments(FV.stripUrlQueryAndFragment(Y.originalUrl || "")) + C,
                L = FV.getNumberOfUrlSegments(Y._reconstructedRoute);
            if ($ === L) {
                if (!Y._hasParameters) {
                    if (Y._reconstructedRoute !== Y.originalUrl) Y._reconstructedRoute = Y.originalUrl ? FV.stripUrlQueryAndFragment(Y.originalUrl) : Y.originalUrl
                }
                let N = W.__sentry_transaction,
                    R = N && Dl1.spanToJSON(N).data || {};
                if (N && R[Dl1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] !== "custom") {
                    let O = Y._reconstructedRoute || "/",
                        [P, j] = FV.extractPathForTransaction(Y, {
                            path: !0,
                            method: !0,
                            customRoute: O
                        });
                    N.updateName(P), N.setAttribute(Dl1.SEMANTIC_ATTRIBUTE_SENTRY_SOURCE, j)
                }
            }
            return D.call(this, F, I, Y, W, J)
        }
    }
    var Rg0 = (A, B, Q) => {
        if (!A || !B || !Q || Object.keys(Q).length === 0 || eU([Q, "access", (W) => W[0], "optionalAccess", (W) => W.offset]) === void 0 || eU([Q, "access", (W) => W[0], "optionalAccess", (W) => W.offset]) === null) return;
        let Z = Q.sort((W, J) => W.offset - J.offset),
            G = new RegExp(B, `${B.flags}d`).exec(A);
        if (!G || !G.indices) return;
        let [, ...F] = G.indices;
        if (F.length !== Z.length) return;
        let I = A,
            Y = 0;
        return F.forEach((W, J) => {
            if (W) {
                let [X, V] = W, K = I.substring(0, X - Y), C = `:${Z[J].name}`, H = I.substring(V - Y);
                I = K + C + H, Y = Y + (V - X - C.length)
            }
        }), I
    };

    function qX9(A) {
        let B = eU([A, "access", (F) => F.route, "optionalAccess", (F) => F.path]),
            Q = FV.isRegExp(B),
            Z = Array.isArray(B);
        if (!B) {
            let [F] = FV.GLOBAL_OBJ.process.versions.node.split(".").map(Number);
            if (F >= 16) B = Rg0(A.path, A.regexp, A.keys)
        }
        if (!B) return {
            isRegex: Q,
            isArray: Z,
            numExtraSegments: 0
        };
        let D = Z ? Math.max(NX9(B) - FV.getNumberOfUrlSegments(A.path || ""), 0) : 0;
        return {
            layerRoutePath: LX9(Z, B),
            isRegex: Q,
            isArray: Z,
            numExtraSegments: D
        }
    }

    function NX9(A) {
        return A.reduce((B, Q) => {
            return B + FV.getNumberOfUrlSegments(Q.toString())
        }, 0)
    }

    function LX9(A, B) {
        if (A) return B.map((Q) => Q.toString()).join(",");
        return B && B.toString()
    }

    function Og0(A, B, Q) {
        let Z = FV.stripUrlQueryAndFragment(A || ""),
            D = eU([Z, "optionalAccess", (Y) => Y.split, "call", (Y) => Y("/"), "access", (Y) => Y.filter, "call", (Y) => Y((W) => !!W)]),
            G = 0,
            F = eU([B, "optionalAccess", (Y) => Y.split, "call", (Y) => Y("/"), "access", (Y) => Y.filter, "call", (Y) => Y((W) => !!W), "access", (Y) => Y.length]) || 0;
        return eU([Q, "optionalAccess", (Y) => Y.split, "call", (Y) => Y("/"), "access", (Y) => Y.filter, "call", (Y) => Y((W) => {
            if (eU([D, "optionalAccess", (J) => J[F + G]]) === W) return G += 1, !0;
            return !1
        }), "access", (Y) => Y.join, "call", (Y) => Y("/")])
    }
    Tg0.Express = QX1;
    Tg0.extractOriginalRoute = Rg0;
    Tg0.preventDuplicateSegments = Og0
});
var jg0 = E((Sg0) => {
    var {
        _optionalChain: hl
    } = EA();
    Object.defineProperty(Sg0, "__esModule", {
        value: !0
    });
    var gl = EA(),
        Gl1 = GV(),
        TX9 = rj();
    class ZX1 {
        static __initStatic() {
            this.id = "Postgres"
        }
        constructor(A = {}) {
            this.name = ZX1.id, this._usePgNative = !!A.usePgNative, this._module = A.module
        }
        loadDependency() {
            return this._module = this._module || gl.loadModule("pg")
        }
        setupOnce(A, B) {
            if (TX9.shouldDisableAutoInstrumentation(B)) {
                Gl1.DEBUG_BUILD && gl.logger.log("Postgres Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                Gl1.DEBUG_BUILD && gl.logger.error("Postgres Integration was unable to require `pg` package.");
                return
            }
            let Z = this._usePgNative ? hl([Q, "access", (D) => D.native, "optionalAccess", (D) => D.Client]) : Q.Client;
            if (!Z) {
                Gl1.DEBUG_BUILD && gl.logger.error("Postgres Integration was unable to access 'pg-native' bindings.");
                return
            }
            gl.fill(Z.prototype, "query", function(D) {
                return function(G, F, I) {
                    let W = B().getScope().getSpan(),
                        J = {
                            "db.system": "postgresql"
                        };
                    try {
                        if (this.database) J["db.name"] = this.database;
                        if (this.host) J["server.address"] = this.host;
                        if (this.port) J["server.port"] = this.port;
                        if (this.user) J["db.user"] = this.user
                    } catch (K) {}
                    let X = hl([W, "optionalAccess", (K) => K.startChild, "call", (K) => K({
                        description: typeof G === "string" ? G : G.text,
                        op: "db",
                        origin: "auto.db.postgres",
                        data: J
                    })]);
                    if (typeof I === "function") return D.call(this, G, F, function(K, C) {
                        hl([X, "optionalAccess", (H) => H.end, "call", (H) => H()]), I(K, C)
                    });
                    if (typeof F === "function") return D.call(this, G, function(K, C) {
                        hl([X, "optionalAccess", (H) => H.end, "call", (H) => H()]), F(K, C)
                    });
                    let V = typeof F !== "undefined" ? D.call(this, G, F) : D.call(this, G);
                    if (gl.isThenable(V)) return V.then((K) => {
                        return hl([X, "optionalAccess", (C) => C.end, "call", (C) => C()]), K
                    });
                    return hl([X, "optionalAccess", (K) => K.end, "call", (K) => K()]), V
                }
            })
        }
    }
    ZX1.__initStatic();
    Sg0.Postgres = ZX1
});
var kg0 = E((yg0) => {
    var {
        _optionalChain: SX9
    } = EA();
    Object.defineProperty(yg0, "__esModule", {
        value: !0
    });
    var r21 = EA(),
        Fl1 = GV(),
        jX9 = rj();
    class DX1 {
        static __initStatic() {
            this.id = "Mysql"
        }
        constructor() {
            this.name = DX1.id
        }
        loadDependency() {
            return this._module = this._module || r21.loadModule("mysql/lib/Connection.js")
        }
        setupOnce(A, B) {
            if (jX9.shouldDisableAutoInstrumentation(B)) {
                Fl1.DEBUG_BUILD && r21.logger.log("Mysql Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                Fl1.DEBUG_BUILD && r21.logger.error("Mysql Integration was unable to require `mysql` package.");
                return
            }
            let Z = void 0;
            try {
                Q.prototype.connect = new Proxy(Q.prototype.connect, {
                    apply(F, I, Y) {
                        if (!Z) Z = I.config;
                        return F.apply(I, Y)
                    }
                })
            } catch (F) {
                Fl1.DEBUG_BUILD && r21.logger.error("Mysql Integration was unable to instrument `mysql` config.")
            }

            function D() {
                if (!Z) return {};
                return {
                    "server.address": Z.host,
                    "server.port": Z.port,
                    "db.user": Z.user
                }
            }

            function G(F) {
                if (!F) return;
                let I = D();
                Object.keys(I).forEach((Y) => {
                    F.setAttribute(Y, I[Y])
                }), F.end()
            }
            r21.fill(Q, "createQuery", function(F) {
                return function(I, Y, W) {
                    let X = B().getScope().getSpan(),
                        V = SX9([X, "optionalAccess", (C) => C.startChild, "call", (C) => C({
                            description: typeof I === "string" ? I : I.sql,
                            op: "db",
                            origin: "auto.db.mysql",
                            data: {
                                "db.system": "mysql"
                            }
                        })]);
                    if (typeof W === "function") return F.call(this, I, Y, function(C, H, z) {
                        G(V), W(C, H, z)
                    });
                    if (typeof Y === "function") return F.call(this, I, function(C, H, z) {
                        G(V), Y(C, H, z)
                    });
                    let K = F.call(this, I, Y);
                    return K.on("end", () => {
                        G(V)
                    }), K
                }
            })
        }
    }
    DX1.__initStatic();
    yg0.Mysql = DX1
});
var vg0 = E((xg0) => {
    var {
        _optionalChain: oj
    } = EA();
    Object.defineProperty(xg0, "__esModule", {
        value: !0
    });
    var o21 = EA(),
        _g0 = GV(),
        kX9 = rj(),
        _X9 = ["aggregate", "bulkWrite", "countDocuments", "createIndex", "createIndexes", "deleteMany", "deleteOne", "distinct", "drop", "dropIndex", "dropIndexes", "estimatedDocumentCount", "find", "findOne", "findOneAndDelete", "findOneAndReplace", "findOneAndUpdate", "indexes", "indexExists", "indexInformation", "initializeOrderedBulkOp", "insertMany", "insertOne", "isCapped", "mapReduce", "options", "parallelCollectionScan", "rename", "replaceOne", "stats", "updateMany", "updateOne"],
        xX9 = {
            bulkWrite: ["operations"],
            countDocuments: ["query"],
            createIndex: ["fieldOrSpec"],
            createIndexes: ["indexSpecs"],
            deleteMany: ["filter"],
            deleteOne: ["filter"],
            distinct: ["key", "query"],
            dropIndex: ["indexName"],
            find: ["query"],
            findOne: ["query"],
            findOneAndDelete: ["filter"],
            findOneAndReplace: ["filter", "replacement"],
            findOneAndUpdate: ["filter", "update"],
            indexExists: ["indexes"],
            insertMany: ["docs"],
            insertOne: ["doc"],
            mapReduce: ["map", "reduce"],
            rename: ["newName"],
            replaceOne: ["filter", "doc"],
            updateMany: ["filter", "update"],
            updateOne: ["filter", "update"]
        };

    function vX9(A) {
        return A && typeof A === "object" && A.once && typeof A.once === "function"
    }
    class GX1 {
        static __initStatic() {
            this.id = "Mongo"
        }
        constructor(A = {}) {
            this.name = GX1.id, this._operations = Array.isArray(A.operations) ? A.operations : _X9, this._describeOperations = "describeOperations" in A ? A.describeOperations : !0, this._useMongoose = !!A.useMongoose
        }
        loadDependency() {
            let A = this._useMongoose ? "mongoose" : "mongodb";
            return this._module = this._module || o21.loadModule(A)
        }
        setupOnce(A, B) {
            if (kX9.shouldDisableAutoInstrumentation(B)) {
                _g0.DEBUG_BUILD && o21.logger.log("Mongo Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                let Z = this._useMongoose ? "mongoose" : "mongodb";
                _g0.DEBUG_BUILD && o21.logger.error(`Mongo Integration was unable to require \`${Z}\` package.`);
                return
            }
            this._instrumentOperations(Q.Collection, this._operations, B)
        }
        _instrumentOperations(A, B, Q) {
            B.forEach((Z) => this._patchOperation(A, Z, Q))
        }
        _patchOperation(A, B, Q) {
            if (!(B in A.prototype)) return;
            let Z = this._getSpanContextFromOperationArguments.bind(this);
            o21.fill(A.prototype, B, function(D) {
                return function(...G) {
                    let F = G[G.length - 1],
                        I = Q(),
                        Y = I.getScope(),
                        W = I.getClient(),
                        J = Y.getSpan(),
                        X = oj([W, "optionalAccess", (K) => K.getOptions, "call", (K) => K(), "access", (K) => K.sendDefaultPii]);
                    if (typeof F !== "function" || B === "mapReduce" && G.length === 2) {
                        let K = oj([J, "optionalAccess", (H) => H.startChild, "call", (H) => H(Z(this, B, G, X))]),
                            C = D.call(this, ...G);
                        if (o21.isThenable(C)) return C.then((H) => {
                            return oj([K, "optionalAccess", (z) => z.end, "call", (z) => z()]), H
                        });
                        else if (vX9(C)) {
                            let H = C;
                            try {
                                H.once("close", () => {
                                    oj([K, "optionalAccess", (z) => z.end, "call", (z) => z()])
                                })
                            } catch (z) {
                                oj([K, "optionalAccess", ($) => $.end, "call", ($) => $()])
                            }
                            return H
                        } else return oj([K, "optionalAccess", (H) => H.end, "call", (H) => H()]), C
                    }
                    let V = oj([J, "optionalAccess", (K) => K.startChild, "call", (K) => K(Z(this, B, G.slice(0, -1)))]);
                    return D.call(this, ...G.slice(0, -1), function(K, C) {
                        oj([V, "optionalAccess", (H) => H.end, "call", (H) => H()]), F(K, C)
                    })
                }
            })
        }
        _getSpanContextFromOperationArguments(A, B, Q, Z = !1) {
            let D = {
                    "db.system": "mongodb",
                    "db.name": A.dbName,
                    "db.operation": B,
                    "db.mongodb.collection": A.collectionName
                },
                G = {
                    op: "db",
                    origin: "auto.db.mongo",
                    description: B,
                    data: D
                },
                F = xX9[B],
                I = Array.isArray(this._describeOperations) ? this._describeOperations.includes(B) : this._describeOperations;
            if (!F || !I || !Z) return G;
            try {
                if (B === "mapReduce") {
                    let [Y, W] = Q;
                    D[F[0]] = typeof Y === "string" ? Y : Y.name || "<anonymous>", D[F[1]] = typeof W === "string" ? W : W.name || "<anonymous>"
                } else
                    for (let Y = 0; Y < F.length; Y++) D[`db.mongodb.${F[Y]}`] = JSON.stringify(Q[Y])
            } catch (Y) {}
            return G
        }
    }
    GX1.__initStatic();
    xg0.Mongo = GX1
});
var hg0 = E((fg0) => {
    Object.defineProperty(fg0, "__esModule", {
        value: !0
    });
    var Il1 = jQ(),
        bg0 = EA(),
        fX9 = GV(),
        hX9 = rj();

    function gX9(A) {
        return !!A && !!A.$use
    }
    class FX1 {
        static __initStatic() {
            this.id = "Prisma"
        }
        constructor(A = {}) {
            if (this.name = FX1.id, gX9(A.client) && !A.client._sentryInstrumented) {
                bg0.addNonEnumerableProperty(A.client, "_sentryInstrumented", !0);
                let B = {};
                try {
                    let Q = A.client._engineConfig;
                    if (Q) {
                        let {
                            activeProvider: Z,
                            clientVersion: D
                        } = Q;
                        if (Z) B["db.system"] = Z;
                        if (D) B["db.prisma.version"] = D
                    }
                } catch (Q) {}
                A.client.$use((Q, Z) => {
                    if (hX9.shouldDisableAutoInstrumentation(Il1.getCurrentHub)) return Z(Q);
                    let {
                        action: D,
                        model: G
                    } = Q;
                    return Il1.startSpan({
                        name: G ? `${G} ${D}` : D,
                        onlyIfParent: !0,
                        op: "db.prisma",
                        attributes: {
                            [Il1.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.prisma"
                        },
                        data: {
                            ...B,
                            "db.operation": D
                        }
                    }, () => Z(Q))
                })
            } else fX9.DEBUG_BUILD && bg0.logger.warn("Unsupported Prisma client provided to PrismaIntegration. Provided client:", A.client)
        }
        setupOnce() {}
    }
    FX1.__initStatic();
    fg0.Prisma = FX1
});
var mg0 = E((ug0) => {
    var {
        _optionalChain: ul
    } = EA();
    Object.defineProperty(ug0, "__esModule", {
        value: !0
    });
    var t21 = EA(),
        gg0 = GV(),
        mX9 = rj();
    class IX1 {
        static __initStatic() {
            this.id = "GraphQL"
        }
        constructor() {
            this.name = IX1.id
        }
        loadDependency() {
            return this._module = this._module || t21.loadModule("graphql/execution/execute.js")
        }
        setupOnce(A, B) {
            if (mX9.shouldDisableAutoInstrumentation(B)) {
                gg0.DEBUG_BUILD && t21.logger.log("GraphQL Integration is skipped because of instrumenter configuration.");
                return
            }
            let Q = this.loadDependency();
            if (!Q) {
                gg0.DEBUG_BUILD && t21.logger.error("GraphQL Integration was unable to require graphql/execution package.");
                return
            }
            t21.fill(Q, "execute", function(Z) {
                return function(...D) {
                    let G = B().getScope(),
                        F = G.getSpan(),
                        I = ul([F, "optionalAccess", (W) => W.startChild, "call", (W) => W({
                            description: "execute",
                            op: "graphql.execute",
                            origin: "auto.graphql.graphql"
                        })]);
                    ul([G, "optionalAccess", (W) => W.setSpan, "call", (W) => W(I)]);
                    let Y = Z.call(this, ...D);
                    if (t21.isThenable(Y)) return Y.then((W) => {
                        return ul([I, "optionalAccess", (J) => J.end, "call", (J) => J()]), ul([G, "optionalAccess", (J) => J.setSpan, "call", (J) => J(F)]), W
                    });
                    return ul([I, "optionalAccess", (W) => W.end, "call", (W) => W()]), ul([G, "optionalAccess", (W) => W.setSpan, "call", (W) => W(F)]), Y
                }
            })
        }
    }
    IX1.__initStatic();
    ug0.GraphQL = IX1
});
var lg0 = E((cg0) => {
    var {
        _optionalChain: Yl1
    } = EA();
    Object.defineProperty(cg0, "__esModule", {
        value: !0
    });
    var bW = EA(),
        YX1 = GV(),
        cX9 = rj();
    class WX1 {
        static __initStatic() {
            this.id = "Apollo"
        }
        constructor(A = {
            useNestjs: !1
        }) {
            this.name = WX1.id, this._useNest = !!A.useNestjs
        }
        loadDependency() {
            if (this._useNest) this._module = this._module || bW.loadModule("@nestjs/graphql");
            else this._module = this._module || bW.loadModule("apollo-server-core");
            return this._module
        }
        setupOnce(A, B) {
            if (cX9.shouldDisableAutoInstrumentation(B)) {
                YX1.DEBUG_BUILD && bW.logger.log("Apollo Integration is skipped because of instrumenter configuration.");
                return
            }
            if (this._useNest) {
                let Q = this.loadDependency();
                if (!Q) {
                    YX1.DEBUG_BUILD && bW.logger.error("Apollo-NestJS Integration was unable to require @nestjs/graphql package.");
                    return
                }
                bW.fill(Q.GraphQLFactory.prototype, "mergeWithSchema", function(Z) {
                    return function(...D) {
                        return bW.fill(this.resolversExplorerService, "explore", function(G) {
                            return function() {
                                let F = bW.arrayify(G.call(this));
                                return dg0(F, B)
                            }
                        }), Z.call(this, ...D)
                    }
                })
            } else {
                let Q = this.loadDependency();
                if (!Q) {
                    YX1.DEBUG_BUILD && bW.logger.error("Apollo Integration was unable to require apollo-server-core package.");
                    return
                }
                bW.fill(Q.ApolloServerBase.prototype, "constructSchema", function(Z) {
                    return function() {
                        if (!this.config.resolvers) {
                            if (YX1.DEBUG_BUILD) {
                                if (this.config.schema) bW.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `schema` property.If you are using NestJS with Apollo, please use `Sentry.Integrations.Apollo({ useNestjs: true })` instead."), bW.logger.warn();
                                else if (this.config.modules) bW.logger.warn("Apollo integration is not able to trace `ApolloServer` instances constructed via `modules` property.");
                                bW.logger.error("Skipping tracing as no resolvers found on the `ApolloServer` instance.")
                            }
                            return Z.call(this)
                        }
                        let D = bW.arrayify(this.config.resolvers);
                        return this.config.resolvers = dg0(D, B), Z.call(this)
                    }
                })
            }
        }
    }
    WX1.__initStatic();

    function dg0(A, B) {
        return A.map((Q) => {
            return Object.keys(Q).forEach((Z) => {
                Object.keys(Q[Z]).forEach((D) => {
                    if (typeof Q[Z][D] !== "function") return;
                    lX9(Q, Z, D, B)
                })
            }), Q
        })
    }

    function lX9(A, B, Q, Z) {
        bW.fill(A[B], Q, function(D) {
            return function(...G) {
                let I = Z().getScope().getSpan(),
                    Y = Yl1([I, "optionalAccess", (J) => J.startChild, "call", (J) => J({
                        description: `${B}.${Q}`,
                        op: "graphql.resolve",
                        origin: "auto.graphql.apollo"
                    })]),
                    W = D.call(this, ...G);
                if (bW.isThenable(W)) return W.then((J) => {
                    return Yl1([Y, "optionalAccess", (X) => X.end, "call", (X) => X()]), J
                });
                return Yl1([Y, "optionalAccess", (J) => J.end, "call", (J) => J()]), W
            }
        })
    }
    cg0.Apollo = WX1
});
var ig0 = E((pg0, tj) => {
    Object.defineProperty(pg0, "__esModule", {
        value: !0
    });
    var xf = EA(),
        iX9 = [() => {
            return new(xf.dynamicRequire(tj, "./apollo")).Apollo
        }, () => {
            return new(xf.dynamicRequire(tj, "./apollo")).Apollo({
                useNestjs: !0
            })
        }, () => {
            return new(xf.dynamicRequire(tj, "./graphql")).GraphQL
        }, () => {
            return new(xf.dynamicRequire(tj, "./mongo")).Mongo
        }, () => {
            return new(xf.dynamicRequire(tj, "./mongo")).Mongo({
                mongoose: !0
            })
        }, () => {
            return new(xf.dynamicRequire(tj, "./mysql")).Mysql
        }, () => {
            return new(xf.dynamicRequire(tj, "./postgres")).Postgres
        }];
    pg0.lazyLoadedNodePerformanceMonitoringIntegrations = iX9
});
var uK = E((ng0) => {
    Object.defineProperty(ng0, "__esModule", {
        value: !0
    });
    var aX9 = EA(),
        sX9 = aX9.GLOBAL_OBJ;
    ng0.WINDOW = sX9
});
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
var ml = E((tg0) => {
    Object.defineProperty(tg0, "__esModule", {
        value: !0
    });
    var eX9 = (A, B, Q) => {
        let Z, D;
        return (G) => {
            if (B.value >= 0) {
                if (G || Q) {
                    if (D = B.value - (Z || 0), D || Z === void 0) Z = B.value, B.delta = D, A(B)
                }
            }
        }
    };
    tg0.bindReporter = eX9
});
var Au0 = E((eg0) => {
    Object.defineProperty(eg0, "__esModule", {
        value: !0
    });
    var BV9 = () => {
        return `v3-${Date.now()}-${Math.floor(Math.random()*8999999999999)+1000000000000}`
    };
    eg0.generateUniqueID = BV9
});
var AB1 = E((Bu0) => {
    Object.defineProperty(Bu0, "__esModule", {
        value: !0
    });
    var e21 = uK(),
        ZV9 = () => {
            let A = e21.WINDOW.performance.timing,
                B = e21.WINDOW.performance.navigation.type,
                Q = {
                    entryType: "navigation",
                    startTime: 0,
                    type: B == 2 ? "back_forward" : B === 1 ? "reload" : "navigate"
                };
            for (let Z in A)
                if (Z !== "navigationStart" && Z !== "toJSON") Q[Z] = Math.max(A[Z] - A.navigationStart, 0);
            return Q
        },
        DV9 = () => {
            if (e21.WINDOW.__WEB_VITALS_POLYFILL__) return e21.WINDOW.performance && (performance.getEntriesByType && performance.getEntriesByType("navigation")[0] || ZV9());
            else return e21.WINDOW.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0]
        };
    Bu0.getNavigationEntry = DV9
});
var JX1 = E((Qu0) => {
    Object.defineProperty(Qu0, "__esModule", {
        value: !0
    });
    var FV9 = AB1(),
        IV9 = () => {
            let A = FV9.getNavigationEntry();
            return A && A.activationStart || 0
        };
    Qu0.getActivationStart = IV9
});
var dl = E((Du0) => {
    Object.defineProperty(Du0, "__esModule", {
        value: !0
    });
    var Zu0 = uK(),
        WV9 = Au0(),
        JV9 = JX1(),
        XV9 = AB1(),
        VV9 = (A, B) => {
            let Q = XV9.getNavigationEntry(),
                Z = "navigate";
            if (Q)
                if (Zu0.WINDOW.document && Zu0.WINDOW.document.prerendering || JV9.getActivationStart() > 0) Z = "prerender";
                else Z = Q.type.replace(/_/g, "-");
            return {
                name: A,
                value: typeof B === "undefined" ? -1 : B,
                rating: "good",
                delta: 0,
                entries: [],
                id: WV9.generateUniqueID(),
                navigationType: Z
            }
        };
    Du0.initMetric = VV9
});
var vf = E((Gu0) => {
    Object.defineProperty(Gu0, "__esModule", {
        value: !0
    });
    var CV9 = (A, B, Q) => {
        try {
            if (PerformanceObserver.supportedEntryTypes.includes(A)) {
                let Z = new PerformanceObserver((D) => {
                    B(D.getEntries())
                });
                return Z.observe(Object.assign({
                    type: A,
                    buffered: !0
                }, Q || {})), Z
            }
        } catch (Z) {}
        return
    };
    Gu0.observe = CV9
});
var cl = E((Iu0) => {
    Object.defineProperty(Iu0, "__esModule", {
        value: !0
    });
    var Fu0 = uK(),
        zV9 = (A, B) => {
            let Q = (Z) => {
                if (Z.type === "pagehide" || Fu0.WINDOW.document.visibilityState === "hidden") {
                    if (A(Z), B) removeEventListener("visibilitychange", Q, !0), removeEventListener("pagehide", Q, !0)
                }
            };
            if (Fu0.WINDOW.document) addEventListener("visibilitychange", Q, !0), addEventListener("pagehide", Q, !0)
        };
    Iu0.onHidden = zV9
});
var Wu0 = E((Yu0) => {
    Object.defineProperty(Yu0, "__esModule", {
        value: !0
    });
    var UV9 = ml(),
        wV9 = dl(),
        $V9 = vf(),
        qV9 = cl(),
        NV9 = (A, B = {}) => {
            let Q = wV9.initMetric("CLS", 0),
                Z, D = 0,
                G = [],
                F = (Y) => {
                    Y.forEach((W) => {
                        if (!W.hadRecentInput) {
                            let J = G[0],
                                X = G[G.length - 1];
                            if (D && G.length !== 0 && W.startTime - X.startTime < 1000 && W.startTime - J.startTime < 5000) D += W.value, G.push(W);
                            else D = W.value, G = [W];
                            if (D > Q.value) {
                                if (Q.value = D, Q.entries = G, Z) Z()
                            }
                        }
                    })
                },
                I = $V9.observe("layout-shift", F);
            if (I) {
                Z = UV9.bindReporter(A, Q, B.reportAllChanges);
                let Y = () => {
                    F(I.takeRecords()), Z(!0)
                };
                return qV9.onHidden(Y), Y
            }
            return
        };
    Yu0.onCLS = NV9
});
var KX1 = E((Ju0) => {
    Object.defineProperty(Ju0, "__esModule", {
        value: !0
    });
    var XX1 = uK(),
        MV9 = cl(),
        VX1 = -1,
        RV9 = () => {
            if (XX1.WINDOW.document && XX1.WINDOW.document.visibilityState) VX1 = XX1.WINDOW.document.visibilityState === "hidden" && !XX1.WINDOW.document.prerendering ? 0 : 1 / 0
        },
        OV9 = () => {
            MV9.onHidden(({
                timeStamp: A
            }) => {
                VX1 = A
            }, !0)
        },
        TV9 = () => {
            if (VX1 < 0) RV9(), OV9();
            return {
                get firstHiddenTime() {
                    return VX1
                }
            }
        };
    Ju0.getVisibilityWatcher = TV9
});
var Vu0 = E((Xu0) => {
    Object.defineProperty(Xu0, "__esModule", {
        value: !0
    });
    var SV9 = ml(),
        jV9 = KX1(),
        yV9 = dl(),
        kV9 = vf(),
        _V9 = cl(),
        xV9 = (A) => {
            let B = jV9.getVisibilityWatcher(),
                Q = yV9.initMetric("FID"),
                Z, D = (I) => {
                    if (I.startTime < B.firstHiddenTime) Q.value = I.processingStart - I.startTime, Q.entries.push(I), Z(!0)
                },
                G = (I) => {
                    I.forEach(D)
                },
                F = kV9.observe("first-input", G);
            if (Z = SV9.bindReporter(A, Q), F) _V9.onHidden(() => {
                G(F.takeRecords()), F.disconnect()
            }, !0)
        };
    Xu0.onFID = xV9
});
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
var qu0 = E(($u0) => {
    Object.defineProperty($u0, "__esModule", {
        value: !0
    });
    var dV9 = ml(),
        cV9 = dl(),
        lV9 = vf(),
        pV9 = cl(),
        Uu0 = Hu0(),
        wu0 = () => {
            return Uu0.getInteractionCount()
        },
        zu0 = 10,
        HO = [],
        Kl1 = {},
        Eu0 = (A) => {
            let B = HO[HO.length - 1],
                Q = Kl1[A.interactionId];
            if (Q || HO.length < zu0 || A.duration > B.latency) {
                if (Q) Q.entries.push(A), Q.latency = Math.max(Q.latency, A.duration);
                else {
                    let Z = {
                        id: A.interactionId,
                        latency: A.duration,
                        entries: [A]
                    };
                    Kl1[Z.id] = Z, HO.push(Z)
                }
                HO.sort((Z, D) => D.latency - Z.latency), HO.splice(zu0).forEach((Z) => {
                    delete Kl1[Z.id]
                })
            }
        },
        iV9 = () => {
            let A = Math.min(HO.length - 1, Math.floor(wu0() / 50));
            return HO[A]
        },
        nV9 = (A, B) => {
            B = B || {}, Uu0.initInteractionCountPolyfill();
            let Q = cV9.initMetric("INP"),
                Z, D = (F) => {
                    F.forEach((Y) => {
                        if (Y.interactionId) Eu0(Y);
                        if (Y.entryType === "first-input") {
                            if (!HO.some((J) => {
                                    return J.entries.some((X) => {
                                        return Y.duration === X.duration && Y.startTime === X.startTime
                                    })
                                })) Eu0(Y)
                        }
                    });
                    let I = iV9();
                    if (I && I.latency !== Q.value) Q.value = I.latency, Q.entries = I.entries, Z()
                },
                G = lV9.observe("event", D, {
                    durationThreshold: B.durationThreshold || 40
                });
            if (Z = dV9.bindReporter(A, Q, B.reportAllChanges), G) G.observe({
                type: "first-input",
                buffered: !0
            }), pV9.onHidden(() => {
                if (D(G.takeRecords()), Q.value < 0 && wu0() > 0) Q.value = 0, Q.entries = [];
                Z(!0)
            })
        };
    $u0.onINP = nV9
});
var Mu0 = E((Lu0) => {
    Object.defineProperty(Lu0, "__esModule", {
        value: !0
    });
    var sV9 = uK(),
        rV9 = ml(),
        oV9 = JX1(),
        tV9 = KX1(),
        eV9 = dl(),
        AK9 = vf(),
        BK9 = cl(),
        Nu0 = {},
        QK9 = (A) => {
            let B = tV9.getVisibilityWatcher(),
                Q = eV9.initMetric("LCP"),
                Z, D = (F) => {
                    let I = F[F.length - 1];
                    if (I) {
                        let Y = Math.max(I.startTime - oV9.getActivationStart(), 0);
                        if (Y < B.firstHiddenTime) Q.value = Y, Q.entries = [I], Z()
                    }
                },
                G = AK9.observe("largest-contentful-paint", D);
            if (G) {
                Z = rV9.bindReporter(A, Q);
                let F = () => {
                    if (!Nu0[Q.id]) D(G.takeRecords()), G.disconnect(), Nu0[Q.id] = !0, Z(!0)
                };
                return ["keydown", "click"].forEach((I) => {
                    if (sV9.WINDOW.document) addEventListener(I, F, {
                        once: !0,
                        capture: !0
                    })
                }), BK9.onHidden(F, !0), F
            }
            return
        };
    Lu0.onLCP = QK9
});
var Ou0 = E((Ru0) => {
    Object.defineProperty(Ru0, "__esModule", {
        value: !0
    });
    var Cl1 = uK(),
        DK9 = ml(),
        GK9 = JX1(),
        FK9 = AB1(),
        IK9 = dl(),
        Hl1 = (A) => {
            if (!Cl1.WINDOW.document) return;
            if (Cl1.WINDOW.document.prerendering) addEventListener("prerenderingchange", () => Hl1(A), !0);
            else if (Cl1.WINDOW.document.readyState !== "complete") addEventListener("load", () => Hl1(A), !0);
            else setTimeout(A, 0)
        },
        YK9 = (A, B) => {
            B = B || {};
            let Q = IK9.initMetric("TTFB"),
                Z = DK9.bindReporter(A, Q, B.reportAllChanges);
            Hl1(() => {
                let D = FK9.getNavigationEntry();
                if (D) {
                    if (Q.value = Math.max(D.responseStart - GK9.getActivationStart(), 0), Q.value < 0 || Q.value > performance.now()) return;
                    Q.entries = [D], Z(!0)
                }
            })
        };
    Ru0.onTTFB = YK9
});
var pl = E((vu0) => {
    Object.defineProperty(vu0, "__esModule", {
        value: !0
    });
    var Tu0 = EA(),
        JK9 = GV(),
        XK9 = Wu0(),
        VK9 = Vu0(),
        KK9 = qu0(),
        CK9 = Mu0(),
        HK9 = vf(),
        zK9 = Ou0(),
        BB1 = {},
        HX1 = {},
        Pu0, Su0, ju0, yu0, ku0;

    function EK9(A, B = !1) {
        return QB1("cls", A, LK9, Pu0, B)
    }

    function UK9(A, B = !1) {
        return QB1("lcp", A, RK9, ju0, B)
    }

    function wK9(A) {
        return QB1("ttfb", A, OK9, yu0)
    }

    function $K9(A) {
        return QB1("fid", A, MK9, Su0)
    }

    function qK9(A) {
        return QB1("inp", A, TK9, ku0)
    }

    function NK9(A, B) {
        if (_u0(A, B), !HX1[A]) PK9(A), HX1[A] = !0;
        return xu0(A, B)
    }

    function ll(A, B) {
        let Q = BB1[A];
        if (!Q || !Q.length) return;
        for (let Z of Q) try {
            Z(B)
        } catch (D) {
            JK9.DEBUG_BUILD && Tu0.logger.error(`Error while triggering instrumentation handler.
Type: ${A}
Name: ${Tu0.getFunctionName(Z)}
Error:`, D)
        }
    }

    function LK9() {
        return XK9.onCLS((A) => {
            ll("cls", {
                metric: A
            }), Pu0 = A
        }, {
            reportAllChanges: !0
        })
    }

    function MK9() {
        return VK9.onFID((A) => {
            ll("fid", {
                metric: A
            }), Su0 = A
        })
    }

    function RK9() {
        return CK9.onLCP((A) => {
            ll("lcp", {
                metric: A
            }), ju0 = A
        })
    }

    function OK9() {
        return zK9.onTTFB((A) => {
            ll("ttfb", {
                metric: A
            }), yu0 = A
        })
    }

    function TK9() {
        return KK9.onINP((A) => {
            ll("inp", {
                metric: A
            }), ku0 = A
        })
    }

    function QB1(A, B, Q, Z, D = !1) {
        _u0(A, B);
        let G;
        if (!HX1[A]) G = Q(), HX1[A] = !0;
        if (Z) B({
            metric: Z
        });
        return xu0(A, B, D ? G : void 0)
    }

    function PK9(A) {
        let B = {};
        if (A === "event") B.durationThreshold = 0;
        HK9.observe(A, (Q) => {
            ll(A, {
                entries: Q
            })
        }, B)
    }

    function _u0(A, B) {
        BB1[A] = BB1[A] || [], BB1[A].push(B)
    }

    function xu0(A, B, Q) {
        return () => {
            if (Q) Q();
            let Z = BB1[A];
            if (!Z) return;
            let D = Z.indexOf(B);
            if (D !== -1) Z.splice(D, 1)
        }
    }
    vu0.addClsInstrumentationHandler = EK9;
    vu0.addFidInstrumentationHandler = $K9;
    vu0.addInpInstrumentationHandler = qK9;
    vu0.addLcpInstrumentationHandler = UK9;
    vu0.addPerformanceInstrumentationHandler = NK9;
    vu0.addTtfbInstrumentationHandler = wK9
});
var fu0 = E((bu0) => {
    Object.defineProperty(bu0, "__esModule", {
        value: !0
    });

    function vK9(A) {
        return typeof A === "number" && isFinite(A)
    }

    function bK9(A, {
        startTimestamp: B,
        ...Q
    }) {
        if (B && A.startTimestamp > B) A.startTimestamp = B;
        return A.startChild({
            startTimestamp: B,
            ...Q
        })
    }
    bu0._startChild = bK9;
    bu0.isMeasurementValue = vK9
});
var Ul1 = E((du0) => {
    Object.defineProperty(du0, "__esModule", {
        value: !0
    });
    var zO = jQ(),
        j3 = EA(),
        mK = GV(),
        bf = pl(),
        EO = uK(),
        gK9 = KX1(),
        UO = fu0(),
        uK9 = AB1(),
        mK9 = 2147483647;

    function OF(A) {
        return A / 1000
    }

    function El1() {
        return EO.WINDOW && EO.WINDOW.addEventListener && EO.WINDOW.performance
    }
    var hu0 = 0,
        YD = {},
        ZN, ZB1;

    function dK9() {
        let A = El1();
        if (A && j3.browserPerformanceTimeOrigin) {
            if (A.mark) EO.WINDOW.performance.mark("sentry-tracing-init");
            let B = aK9(),
                Q = iK9(),
                Z = nK9(),
                D = sK9();
            return () => {
                B(), Q(), Z(), D()
            }
        }
        return () => {
            return
        }
    }

    function cK9() {
        bf.addPerformanceInstrumentationHandler("longtask", ({
            entries: A
        }) => {
            for (let B of A) {
                let Q = zO.getActiveTransaction();
                if (!Q) return;
                let Z = OF(j3.browserPerformanceTimeOrigin + B.startTime),
                    D = OF(B.duration);
                Q.startChild({
                    description: "Main UI thread blocked",
                    op: "ui.long-task",
                    origin: "auto.ui.browser.metrics",
                    startTimestamp: Z,
                    endTimestamp: Z + D
                })
            }
        })
    }

    function lK9() {
        bf.addPerformanceInstrumentationHandler("event", ({
            entries: A
        }) => {
            for (let B of A) {
                let Q = zO.getActiveTransaction();
                if (!Q) return;
                if (B.name === "click") {
                    let Z = OF(j3.browserPerformanceTimeOrigin + B.startTime),
                        D = OF(B.duration),
                        G = {
                            description: j3.htmlTreeAsString(B.target),
                            op: `ui.interaction.${B.name}`,
                            origin: "auto.ui.browser.metrics",
                            startTimestamp: Z,
                            endTimestamp: Z + D
                        },
                        F = j3.getComponentName(B.target);
                    if (F) G.attributes = {
                        "ui.component_name": F
                    };
                    Q.startChild(G)
                }
            }
        })
    }

    function pK9(A, B) {
        if (El1() && j3.browserPerformanceTimeOrigin) {
            let Z = rK9(A, B);
            return () => {
                Z()
            }
        }
        return () => {
            return
        }
    }

    function iK9() {
        return bf.addClsInstrumentationHandler(({
            metric: A
        }) => {
            let B = A.entries[A.entries.length - 1];
            if (!B) return;
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding CLS"), YD.cls = {
                value: A.value,
                unit: ""
            }, ZB1 = B
        }, !0)
    }

    function nK9() {
        return bf.addLcpInstrumentationHandler(({
            metric: A
        }) => {
            let B = A.entries[A.entries.length - 1];
            if (!B) return;
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding LCP"), YD.lcp = {
                value: A.value,
                unit: "millisecond"
            }, ZN = B
        }, !0)
    }

    function aK9() {
        return bf.addFidInstrumentationHandler(({
            metric: A
        }) => {
            let B = A.entries[A.entries.length - 1];
            if (!B) return;
            let Q = OF(j3.browserPerformanceTimeOrigin),
                Z = OF(B.startTime);
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding FID"), YD.fid = {
                value: A.value,
                unit: "millisecond"
            }, YD["mark.fid"] = {
                value: Q + Z,
                unit: "second"
            }
        })
    }

    function sK9() {
        return bf.addTtfbInstrumentationHandler(({
            metric: A
        }) => {
            if (!A.entries[A.entries.length - 1]) return;
            mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding TTFB"), YD.ttfb = {
                value: A.value,
                unit: "millisecond"
            }
        })
    }
    var gu0 = {
        click: "click",
        pointerdown: "click",
        pointerup: "click",
        mousedown: "click",
        mouseup: "click",
        touchstart: "click",
        touchend: "click",
        mouseover: "hover",
        mouseout: "hover",
        mouseenter: "hover",
        mouseleave: "hover",
        pointerover: "hover",
        pointerout: "hover",
        pointerenter: "hover",
        pointerleave: "hover",
        dragstart: "drag",
        dragend: "drag",
        drag: "drag",
        dragenter: "drag",
        dragleave: "drag",
        dragover: "drag",
        drop: "drag",
        keydown: "press",
        keyup: "press",
        keypress: "press",
        input: "press"
    };

    function rK9(A, B) {
        return bf.addInpInstrumentationHandler(({
            metric: Q
        }) => {
            if (Q.value === void 0) return;
            let Z = Q.entries.find((N) => N.duration === Q.value && gu0[N.name] !== void 0),
                D = zO.getClient();
            if (!Z || !D) return;
            let G = gu0[Z.name],
                F = D.getOptions(),
                I = OF(j3.browserPerformanceTimeOrigin + Z.startTime),
                Y = OF(Q.value),
                W = Z.interactionId !== void 0 ? A[Z.interactionId] : void 0;
            if (W === void 0) return;
            let {
                routeName: J,
                parentContext: X,
                activeTransaction: V,
                user: K,
                replayId: C
            } = W, H = K !== void 0 ? K.email || K.id || K.ip_address : void 0, z = V !== void 0 ? V.getProfileId() : void 0, $ = new zO.Span({
                startTimestamp: I,
                endTimestamp: I + Y,
                op: `ui.interaction.${G}`,
                name: j3.htmlTreeAsString(Z.target),
                attributes: {
                    release: F.release,
                    environment: F.environment,
                    transaction: J,
                    ...H !== void 0 && H !== "" ? {
                        user: H
                    } : {},
                    ...z !== void 0 ? {
                        profile_id: z
                    } : {},
                    ...C !== void 0 ? {
                        replay_id: C
                    } : {}
                },
                exclusiveTime: Q.value,
                measurements: {
                    inp: {
                        value: Q.value,
                        unit: "millisecond"
                    }
                }
            }), L = ZC9(X, F, B);
            if (!L) return;
            if (Math.random() < L) {
                let N = $ ? zO.createSpanEnvelope([$], D.getDsn()) : void 0,
                    R = D && D.getTransport();
                if (R && N) R.send(N).then(null, (O) => {
                    mK.DEBUG_BUILD && j3.logger.error("Error while sending interaction:", O)
                });
                return
            }
        })
    }

    function oK9(A) {
        let B = El1();
        if (!B || !EO.WINDOW.performance.getEntries || !j3.browserPerformanceTimeOrigin) return;
        mK.DEBUG_BUILD && j3.logger.log("[Tracing] Adding & adjusting spans using Performance API");
        let Q = OF(j3.browserPerformanceTimeOrigin),
            Z = B.getEntries(),
            {
                op: D,
                start_timestamp: G
            } = zO.spanToJSON(A);
        if (Z.slice(hu0).forEach((F) => {
                let I = OF(F.startTime),
                    Y = OF(F.duration);
                if (A.op === "navigation" && G && Q + I < G) return;
                switch (F.entryType) {
                    case "navigation": {
                        tK9(A, F, Q);
                        break
                    }
                    case "mark":
                    case "paint":
                    case "measure": {
                        uu0(A, F, I, Y, Q);
                        let W = gK9.getVisibilityWatcher(),
                            J = F.startTime < W.firstHiddenTime;
                        if (F.name === "first-paint" && J) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding FP"), YD.fp = {
                            value: F.startTime,
                            unit: "millisecond"
                        };
                        if (F.name === "first-contentful-paint" && J) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding FCP"), YD.fcp = {
                            value: F.startTime,
                            unit: "millisecond"
                        };
                        break
                    }
                    case "resource": {
                        mu0(A, F, F.name, I, Y, Q);
                        break
                    }
                }
            }), hu0 = Math.max(Z.length - 1, 0), AC9(A), D === "pageload") {
            QC9(YD), ["fcp", "fp", "lcp"].forEach((I) => {
                if (!YD[I] || !G || Q >= G) return;
                let Y = YD[I].value,
                    W = Q + OF(Y),
                    J = Math.abs((W - G) * 1000),
                    X = J - Y;
                mK.DEBUG_BUILD && j3.logger.log(`[Measurements] Normalized ${I} from ${Y} to ${J} (${X})`), YD[I].value = J
            });
            let F = YD["mark.fid"];
            if (F && YD.fid) UO._startChild(A, {
                description: "first input delay",
                endTimestamp: F.value + OF(YD.fid.value),
                op: "ui.action",
                origin: "auto.ui.browser.metrics",
                startTimestamp: F.value
            }), delete YD["mark.fid"];
            if (!("fcp" in YD)) delete YD.cls;
            Object.keys(YD).forEach((I) => {
                zO.setMeasurement(I, YD[I].value, YD[I].unit)
            }), BC9(A)
        }
        ZN = void 0, ZB1 = void 0, YD = {}
    }

    function uu0(A, B, Q, Z, D) {
        let G = D + Q,
            F = G + Z;
        return UO._startChild(A, {
            description: B.name,
            endTimestamp: F,
            op: B.entryType,
            origin: "auto.resource.browser.metrics",
            startTimestamp: G
        }), G
    }

    function tK9(A, B, Q) {
        ["unloadEvent", "redirect", "domContentLoadedEvent", "loadEvent", "connect"].forEach((Z) => {
            zX1(A, B, Z, Q)
        }), zX1(A, B, "secureConnection", Q, "TLS/SSL", "connectEnd"), zX1(A, B, "fetch", Q, "cache", "domainLookupStart"), zX1(A, B, "domainLookup", Q, "DNS"), eK9(A, B, Q)
    }

    function zX1(A, B, Q, Z, D, G) {
        let F = G ? B[G] : B[`${Q}End`],
            I = B[`${Q}Start`];
        if (!I || !F) return;
        UO._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: D || Q,
            startTimestamp: Z + OF(I),
            endTimestamp: Z + OF(F)
        })
    }

    function eK9(A, B, Q) {
        if (B.responseEnd) UO._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: "request",
            startTimestamp: Q + OF(B.requestStart),
            endTimestamp: Q + OF(B.responseEnd)
        }), UO._startChild(A, {
            op: "browser",
            origin: "auto.browser.browser.metrics",
            description: "response",
            startTimestamp: Q + OF(B.responseStart),
            endTimestamp: Q + OF(B.responseEnd)
        })
    }

    function mu0(A, B, Q, Z, D, G) {
        if (B.initiatorType === "xmlhttprequest" || B.initiatorType === "fetch") return;
        let F = j3.parseUrl(Q),
            I = {};
        if (zl1(I, B, "transferSize", "http.response_transfer_size"), zl1(I, B, "encodedBodySize", "http.response_content_length"), zl1(I, B, "decodedBodySize", "http.decoded_response_content_length"), "renderBlockingStatus" in B) I["resource.render_blocking_status"] = B.renderBlockingStatus;
        if (F.protocol) I["url.scheme"] = F.protocol.split(":").pop();
        if (F.host) I["server.address"] = F.host;
        I["url.same_origin"] = Q.includes(EO.WINDOW.location.origin);
        let Y = G + Z,
            W = Y + D;
        UO._startChild(A, {
            description: Q.replace(EO.WINDOW.location.origin, ""),
            endTimestamp: W,
            op: B.initiatorType ? `resource.${B.initiatorType}` : "resource.other",
            origin: "auto.resource.browser.metrics",
            startTimestamp: Y,
            data: I
        })
    }

    function AC9(A) {
        let B = EO.WINDOW.navigator;
        if (!B) return;
        let Q = B.connection;
        if (Q) {
            if (Q.effectiveType) A.setTag("effectiveConnectionType", Q.effectiveType);
            if (Q.type) A.setTag("connectionType", Q.type);
            if (UO.isMeasurementValue(Q.rtt)) YD["connection.rtt"] = {
                value: Q.rtt,
                unit: "millisecond"
            }
        }
        if (UO.isMeasurementValue(B.deviceMemory)) A.setTag("deviceMemory", `${B.deviceMemory} GB`);
        if (UO.isMeasurementValue(B.hardwareConcurrency)) A.setTag("hardwareConcurrency", String(B.hardwareConcurrency))
    }

    function BC9(A) {
        if (ZN) {
            if (mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding LCP Data"), ZN.element) A.setTag("lcp.element", j3.htmlTreeAsString(ZN.element));
            if (ZN.id) A.setTag("lcp.id", ZN.id);
            if (ZN.url) A.setTag("lcp.url", ZN.url.trim().slice(0, 200));
            A.setTag("lcp.size", ZN.size)
        }
        if (ZB1 && ZB1.sources) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding CLS Data"), ZB1.sources.forEach((B, Q) => A.setTag(`cls.source.${Q+1}`, j3.htmlTreeAsString(B.node)))
    }

    function zl1(A, B, Q, Z) {
        let D = B[Q];
        if (D != null && D < mK9) A[Z] = D
    }

    function QC9(A) {
        let B = uK9.getNavigationEntry();
        if (!B) return;
        let {
            responseStart: Q,
            requestStart: Z
        } = B;
        if (Z <= Q) mK.DEBUG_BUILD && j3.logger.log("[Measurements] Adding TTFB Request Time"), A["ttfb.requestTime"] = {
            value: Q - Z,
            unit: "millisecond"
        }
    }

    function ZC9(A, B, Q) {
        if (!zO.hasTracingEnabled(B)) return !1;
        let Z;
        if (A !== void 0 && typeof B.tracesSampler === "function") Z = B.tracesSampler({
            transactionContext: A,
            name: A.name,
            parentSampled: A.parentSampled,
            attributes: {
                ...A.data,
                ...A.attributes
            },
            location: EO.WINDOW.location
        });
        else if (A !== void 0 && A.sampled !== void 0) Z = A.sampled;
        else if (typeof B.tracesSampleRate !== "undefined") Z = B.tracesSampleRate;
        else Z = 1;
        if (!zO.isValidSampleRate(Z)) return mK.DEBUG_BUILD && j3.logger.warn("[Tracing] Discarding interaction span because of invalid sample rate."), !1;
        if (Z === !0) return Q;
        else if (Z === !1) return 0;
        return Z * Q
    }
    du0._addMeasureSpans = uu0;
    du0._addResourceSpans = mu0;
    du0.addPerformanceEntries = oK9;
    du0.startTrackingINP = pK9;
    du0.startTrackingInteractions = lK9;
    du0.startTrackingLongTasks = cK9;
    du0.startTrackingWebVitals = dK9
});
var wl1 = E((lu0) => {
    Object.defineProperty(lu0, "__esModule", {
        value: !0
    });
    var DN = jQ(),
        ff = EA();

    function XC9(A, B, Q, Z, D = "auto.http.browser") {
        if (!DN.hasTracingEnabled() || !A.fetchData) return;
        let G = B(A.fetchData.url);
        if (A.endTimestamp && G) {
            let K = A.fetchData.__span;
            if (!K) return;
            let C = Z[K];
            if (C) KC9(C, A), delete Z[K];
            return
        }
        let F = DN.getCurrentScope(),
            I = DN.getClient(),
            {
                method: Y,
                url: W
            } = A.fetchData,
            J = VC9(W),
            X = J ? ff.parseUrl(J).host : void 0,
            V = G ? DN.startInactiveSpan({
                name: `${Y} ${W}`,
                onlyIfParent: !0,
                attributes: {
                    url: W,
                    type: "fetch",
                    "http.method": Y,
                    "http.url": J,
                    "server.address": X,
                    [DN.SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: D
                },
                op: "http.client"
            }) : void 0;
        if (V) A.fetchData.__span = V.spanContext().spanId, Z[V.spanContext().spanId] = V;
        if (Q(A.fetchData.url) && I) {
            let K = A.args[0];
            A.args[1] = A.args[1] || {};
            let C = A.args[1];
            C.headers = cu0(K, I, F, C, V)
        }
        return V
    }

    function cu0(A, B, Q, Z, D) {
        let G = D || Q.getSpan(),
            F = DN.getIsolationScope(),
            {
                traceId: I,
                spanId: Y,
                sampled: W,
                dsc: J
            } = {
                ...F.getPropagationContext(),
                ...Q.getPropagationContext()
            },
            X = G ? DN.spanToTraceHeader(G) : ff.generateSentryTraceHeader(I, Y, W),
            V = ff.dynamicSamplingContextToSentryBaggageHeader(J || (G ? DN.getDynamicSamplingContextFromSpan(G) : DN.getDynamicSamplingContextFromClient(I, B, Q))),
            K = Z.headers || (typeof Request !== "undefined" && ff.isInstanceOf(A, Request) ? A.headers : void 0);
        if (!K) return {
            "sentry-trace": X,
            baggage: V
        };
        else if (typeof Headers !== "undefined" && ff.isInstanceOf(K, Headers)) {
            let C = new Headers(K);
            if (C.append("sentry-trace", X), V) C.append(ff.BAGGAGE_HEADER_NAME, V);
            return C
        } else if (Array.isArray(K)) {
            let C = [...K, ["sentry-trace", X]];
            if (V) C.push([ff.BAGGAGE_HEADER_NAME, V]);
            return C
        } else {
            let C = "baggage" in K ? K.baggage : void 0,
                H = [];
            if (Array.isArray(C)) H.push(...C);
            else if (C) H.push(C);
            if (V) H.push(V);
            return {
                ...K,
                "sentry-trace": X,
                baggage: H.length > 0 ? H.join(",") : void 0
            }
        }
    }

    function VC9(A) {
        try {
            return new URL(A).href
        } catch (B) {
            return
        }
    }

    function KC9(A, B) {
        if (B.response) {
            DN.setHttpStatus(A, B.response.status);
            let Q = B.response && B.response.headers && B.response.headers.get("content-length");
            if (Q) {
                let Z = parseInt(Q);
                if (Z > 0) A.setAttribute("http.response_content_length", Z)
            }
        } else if (B.error) A.setStatus("internal_error");
        A.end()
    }
    lu0.addTracingHeadersToFetchRequest = cu0;
    lu0.instrumentFetchRequest = XC9
});