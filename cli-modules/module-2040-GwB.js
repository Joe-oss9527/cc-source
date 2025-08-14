var GwB = E((z3) => {
    var OA8 = z3 && z3.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            var D = Object.getOwnPropertyDescriptor(B, Q);
            if (!D || ("get" in D ? !B.__esModule : D.writable || D.configurable)) D = {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            };
            Object.defineProperty(A, Z, D)
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        TA8 = z3 && z3.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        AwB = z3 && z3.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var B = {};
            if (A != null) {
                for (var Q in A)
                    if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) OA8(B, A, Q)
            }
            return TA8(B, A), B
        };
    Object.defineProperty(z3, "__esModule", {
        value: !0
    });
    z3.env = z3.DebugLogBackendBase = z3.placeholder = z3.AdhocDebugLogger = z3.LogSeverity = void 0;
    z3.getNodeBackend = Qw0;
    z3.getDebugBackend = SA8;
    z3.getStructuredBackend = jA8;
    z3.setBackend = yA8;
    z3.log = DwB;
    var PA8 = W1("node:events"),
        _D1 = AwB(W1("node:process")),
        BwB = AwB(W1("node:util")),
        nC = eUB(),
        L$;
    (function(A) {
        A.DEFAULT = "DEFAULT", A.DEBUG = "DEBUG", A.INFO = "INFO", A.WARNING = "WARNING", A.ERROR = "ERROR"
    })(L$ || (z3.LogSeverity = L$ = {}));
    class jx1 extends PA8.EventEmitter {
        constructor(A, B) {
            super();
            this.namespace = A, this.upstream = B, this.func = Object.assign(this.invoke.bind(this), {
                instance: this,
                on: (Q, Z) => this.on(Q, Z)
            }), this.func.debug = (...Q) => this.invokeSeverity(L$.DEBUG, ...Q), this.func.info = (...Q) => this.invokeSeverity(L$.INFO, ...Q), this.func.warn = (...Q) => this.invokeSeverity(L$.WARNING, ...Q), this.func.error = (...Q) => this.invokeSeverity(L$.ERROR, ...Q), this.func.sublog = (Q) => DwB(Q, this.func)
        }
        invoke(A, ...B) {
            if (this.upstream) this.upstream(A, ...B);
            this.emit("log", A, B)
        }
        invokeSeverity(A, ...B) {
            this.invoke({
                severity: A
            }, ...B)
        }
    }
    z3.AdhocDebugLogger = jx1;
    z3.placeholder = new jx1("", () => {}).func;
    class xD1 {
        constructor() {
            var A;
            this.cached = new Map, this.filters = [], this.filtersSet = !1;
            let B = (A = _D1.env[z3.env.nodeEnables]) !== null && A !== void 0 ? A : "*";
            if (B === "all") B = "*";
            this.filters = B.split(",")
        }
        log(A, B, ...Q) {
            try {
                if (!this.filtersSet) this.setFilters(), this.filtersSet = !0;
                let Z = this.cached.get(A);
                if (!Z) Z = this.makeLogger(A), this.cached.set(A, Z);
                Z(B, ...Q)
            } catch (Z) {
                console.error(Z)
            }
        }
    }
    z3.DebugLogBackendBase = xD1;
    class Dw0 extends xD1 {
        constructor() {
            super(...arguments);
            this.enabledRegexp = /.*/g
        }
        isEnabled(A) {
            return this.enabledRegexp.test(A)
        }
        makeLogger(A) {
            if (!this.enabledRegexp.test(A)) return () => {};
            return (B, ...Q) => {
                var Z;
                let D = `${nC.Colours.green}${A}${nC.Colours.reset}`,
                    G = `${nC.Colours.yellow}${_D1.pid}${nC.Colours.reset}`,
                    F;
                switch (B.severity) {
                    case L$.ERROR:
                        F = `${nC.Colours.red}${B.severity}${nC.Colours.reset}`;
                        break;
                    case L$.INFO:
                        F = `${nC.Colours.magenta}${B.severity}${nC.Colours.reset}`;
                        break;
                    case L$.WARNING:
                        F = `${nC.Colours.yellow}${B.severity}${nC.Colours.reset}`;
                        break;
                    default:
                        F = (Z = B.severity) !== null && Z !== void 0 ? Z : L$.DEFAULT;
                        break
                }
                let I = BwB.formatWithOptions({
                        colors: nC.Colours.enabled
                    }, ...Q),
                    Y = Object.assign({}, B);
                delete Y.severity;
                let W = Object.getOwnPropertyNames(Y).length ? JSON.stringify(Y) : "",
                    J = W ? `${nC.Colours.grey}${W}${nC.Colours.reset}` : "";
                console.error("%s [%s|%s] %s%s", G, D, F, I, W ? ` ${J}` : "")
            }
        }
        setFilters() {
            let B = this.filters.join(",").replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^");
            this.enabledRegexp = new RegExp(`^${B}$`, "i")
        }
    }

    function Qw0() {
        return new Dw0
    }
    class QwB extends xD1 {
        constructor(A) {
            super();
            this.debugPkg = A
        }
        makeLogger(A) {
            let B = this.debugPkg(A);
            return (Q, ...Z) => {
                B(Z[0], ...Z.slice(1))
            }
        }
        setFilters() {
            var A;
            let B = (A = _D1.env.NODE_DEBUG) !== null && A !== void 0 ? A : "";
            _D1.env.NODE_DEBUG = `${B}${B?",":""}${this.filters.join(",")}`
        }
    }

    function SA8(A) {
        return new QwB(A)
    }
    class ZwB extends xD1 {
        constructor(A) {
            var B;
            super();
            this.upstream = (B = A) !== null && B !== void 0 ? B : new Dw0
        }
        makeLogger(A) {
            let B = this.upstream.makeLogger(A);
            return (Q, ...Z) => {
                var D;
                let G = (D = Q.severity) !== null && D !== void 0 ? D : L$.INFO,
                    F = Object.assign({
                        severity: G,
                        message: BwB.format(...Z)
                    }, Q),
                    I = JSON.stringify(F);
                B(Q, I)
            }
        }
        setFilters() {
            this.upstream.setFilters()
        }
    }

    function jA8(A) {
        return new ZwB(A)
    }
    z3.env = {
        nodeEnables: "GOOGLE_SDK_NODE_LOGGING"
    };
    var Zw0 = new Map,
        pE = void 0;

    function yA8(A) {
        pE = A, Zw0.clear()
    }

    function DwB(A, B) {
        if (!_D1.env[z3.env.nodeEnables]) return z3.placeholder;
        if (!A) return z3.placeholder;
        if (B) A = `${B.instance.namespace}:${A}`;
        let Z = Zw0.get(A);
        if (Z) return Z.func;
        if (pE === null) return z3.placeholder;
        else if (pE === void 0) pE = Qw0();
        let D = (() => {
            let G = void 0;
            return new jx1(A, (I, ...Y) => {
                if (G !== pE) {
                    if (pE === null) return;
                    else if (pE === void 0) pE = Qw0();
                    G = pE
                }
                pE === null || pE === void 0 || pE.log(A, I, ...Y)
            })
        })();
        return Zw0.set(A, D), D.func
    }
});