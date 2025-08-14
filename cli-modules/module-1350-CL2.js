var CL2 = E((vR5, KL2) => {
    var {
        kForOnEventAttribute: p51,
        kListener: JF0
    } = VP(), FL2 = Symbol("kCode"), IL2 = Symbol("kData"), YL2 = Symbol("kError"), WL2 = Symbol("kMessage"), JL2 = Symbol("kReason"), go = Symbol("kTarget"), XL2 = Symbol("kType"), VL2 = Symbol("kWasClean");
    class d_ {
        constructor(A) {
            this[go] = null, this[XL2] = A
        }
        get target() {
            return this[go]
        }
        get type() {
            return this[XL2]
        }
    }
    Object.defineProperty(d_.prototype, "target", {
        enumerable: !0
    });
    Object.defineProperty(d_.prototype, "type", {
        enumerable: !0
    });
    class uo extends d_ {
        constructor(A, B = {}) {
            super(A);
            this[FL2] = B.code === void 0 ? 0 : B.code, this[JL2] = B.reason === void 0 ? "" : B.reason, this[VL2] = B.wasClean === void 0 ? !1 : B.wasClean
        }
        get code() {
            return this[FL2]
        }
        get reason() {
            return this[JL2]
        }
        get wasClean() {
            return this[VL2]
        }
    }
    Object.defineProperty(uo.prototype, "code", {
        enumerable: !0
    });
    Object.defineProperty(uo.prototype, "reason", {
        enumerable: !0
    });
    Object.defineProperty(uo.prototype, "wasClean", {
        enumerable: !0
    });
    class i51 extends d_ {
        constructor(A, B = {}) {
            super(A);
            this[YL2] = B.error === void 0 ? null : B.error, this[WL2] = B.message === void 0 ? "" : B.message
        }
        get error() {
            return this[YL2]
        }
        get message() {
            return this[WL2]
        }
    }
    Object.defineProperty(i51.prototype, "error", {
        enumerable: !0
    });
    Object.defineProperty(i51.prototype, "message", {
        enumerable: !0
    });
    class VO1 extends d_ {
        constructor(A, B = {}) {
            super(A);
            this[IL2] = B.data === void 0 ? null : B.data
        }
        get data() {
            return this[IL2]
        }
    }
    Object.defineProperty(VO1.prototype, "data", {
        enumerable: !0
    });
    var tn4 = {
        addEventListener(A, B, Q = {}) {
            for (let D of this.listeners(A))
                if (!Q[p51] && D[JF0] === B && !D[p51]) return;
            let Z;
            if (A === "message") Z = function D(G, F) {
                let I = new VO1("message", {
                    data: F ? G : G.toString()
                });
                I[go] = this, XO1(B, this, I)
            };
            else if (A === "close") Z = function D(G, F) {
                let I = new uo("close", {
                    code: G,
                    reason: F.toString(),
                    wasClean: this._closeFrameReceived && this._closeFrameSent
                });
                I[go] = this, XO1(B, this, I)
            };
            else if (A === "error") Z = function D(G) {
                let F = new i51("error", {
                    error: G,
                    message: G.message
                });
                F[go] = this, XO1(B, this, F)
            };
            else if (A === "open") Z = function D() {
                let G = new d_("open");
                G[go] = this, XO1(B, this, G)
            };
            else return;
            if (Z[p51] = !!Q[p51], Z[JF0] = B, Q.once) this.once(A, Z);
            else this.on(A, Z)
        },
        removeEventListener(A, B) {
            for (let Q of this.listeners(A))
                if (Q[JF0] === B && !Q[p51]) {
                    this.removeListener(A, Q);
                    break
                }
        }
    };
    KL2.exports = {
        CloseEvent: uo,
        ErrorEvent: i51,
        Event: d_,
        EventTarget: tn4,
        MessageEvent: VO1
    };

    function XO1(A, B, Q) {
        if (typeof A === "object" && A.handleEvent) A.handleEvent.call(A, Q);
        else A.call(B, Q)
    }
});