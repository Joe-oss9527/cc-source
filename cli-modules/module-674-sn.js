var sn = E((Z65, HyA) => {
    var {
        webidl: b9
    } = LY(), {
        kEnumerableProperty: RV
    } = e4(), {
        kConstruct: CyA
    } = XZ(), {
        MessagePort: RxQ
    } = W1("node:worker_threads");
    class GC extends Event {
        #A;
        constructor(A, B = {}) {
            if (A === CyA) {
                super(arguments[1], arguments[2]);
                b9.util.markAsUncloneable(this);
                return
            }
            let Q = "MessageEvent constructor";
            b9.argumentLengthCheck(arguments, 1, Q), A = b9.converters.DOMString(A, Q, "type"), B = b9.converters.MessageEventInit(B, Q, "eventInitDict");
            super(A, B);
            this.#A = B, b9.util.markAsUncloneable(this)
        }
        get data() {
            return b9.brandCheck(this, GC), this.#A.data
        }
        get origin() {
            return b9.brandCheck(this, GC), this.#A.origin
        }
        get lastEventId() {
            return b9.brandCheck(this, GC), this.#A.lastEventId
        }
        get source() {
            return b9.brandCheck(this, GC), this.#A.source
        }
        get ports() {
            if (b9.brandCheck(this, GC), !Object.isFrozen(this.#A.ports)) Object.freeze(this.#A.ports);
            return this.#A.ports
        }
        initMessageEvent(A, B = !1, Q = !1, Z = null, D = "", G = "", F = null, I = []) {
            return b9.brandCheck(this, GC), b9.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent"), new GC(A, {
                bubbles: B,
                cancelable: Q,
                data: Z,
                origin: D,
                lastEventId: G,
                source: F,
                ports: I
            })
        }
        static createFastMessageEvent(A, B) {
            let Q = new GC(CyA, A, B);
            return Q.#A = B, Q.#A.data ??= null, Q.#A.origin ??= "", Q.#A.lastEventId ??= "", Q.#A.source ??= null, Q.#A.ports ??= [], Q
        }
    }
    var {
        createFastMessageEvent: OxQ
    } = GC;
    delete GC.createFastMessageEvent;
    class an extends Event {
        #A;
        constructor(A, B = {}) {
            b9.argumentLengthCheck(arguments, 1, "CloseEvent constructor"), A = b9.converters.DOMString(A, "CloseEvent constructor", "type"), B = b9.converters.CloseEventInit(B);
            super(A, B);
            this.#A = B, b9.util.markAsUncloneable(this)
        }
        get wasClean() {
            return b9.brandCheck(this, an), this.#A.wasClean
        }
        get code() {
            return b9.brandCheck(this, an), this.#A.code
        }
        get reason() {
            return b9.brandCheck(this, an), this.#A.reason
        }
    }
    class Yk extends Event {
        #A;
        constructor(A, B) {
            b9.argumentLengthCheck(arguments, 1, "ErrorEvent constructor");
            super(A, B);
            b9.util.markAsUncloneable(this), A = b9.converters.DOMString(A, "ErrorEvent constructor", "type"), B = b9.converters.ErrorEventInit(B ?? {}), this.#A = B
        }
        get message() {
            return b9.brandCheck(this, Yk), this.#A.message
        }
        get filename() {
            return b9.brandCheck(this, Yk), this.#A.filename
        }
        get lineno() {
            return b9.brandCheck(this, Yk), this.#A.lineno
        }
        get colno() {
            return b9.brandCheck(this, Yk), this.#A.colno
        }
        get error() {
            return b9.brandCheck(this, Yk), this.#A.error
        }
    }
    Object.defineProperties(GC.prototype, {
        [Symbol.toStringTag]: {
            value: "MessageEvent",
            configurable: !0
        },
        data: RV,
        origin: RV,
        lastEventId: RV,
        source: RV,
        ports: RV,
        initMessageEvent: RV
    });
    Object.defineProperties(an.prototype, {
        [Symbol.toStringTag]: {
            value: "CloseEvent",
            configurable: !0
        },
        reason: RV,
        code: RV,
        wasClean: RV
    });
    Object.defineProperties(Yk.prototype, {
        [Symbol.toStringTag]: {
            value: "ErrorEvent",
            configurable: !0
        },
        message: RV,
        filename: RV,
        lineno: RV,
        colno: RV,
        error: RV
    });
    b9.converters.MessagePort = b9.interfaceConverter(RxQ);
    b9.converters["sequence<MessagePort>"] = b9.sequenceConverter(b9.converters.MessagePort);
    var tA0 = [{
        key: "bubbles",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "cancelable",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "composed",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }];
    b9.converters.MessageEventInit = b9.dictionaryConverter([...tA0, {
        key: "data",
        converter: b9.converters.any,
        defaultValue: () => null
    }, {
        key: "origin",
        converter: b9.converters.USVString,
        defaultValue: () => ""
    }, {
        key: "lastEventId",
        converter: b9.converters.DOMString,
        defaultValue: () => ""
    }, {
        key: "source",
        converter: b9.nullableConverter(b9.converters.MessagePort),
        defaultValue: () => null
    }, {
        key: "ports",
        converter: b9.converters["sequence<MessagePort>"],
        defaultValue: () => new Array(0)
    }]);
    b9.converters.CloseEventInit = b9.dictionaryConverter([...tA0, {
        key: "wasClean",
        converter: b9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "code",
        converter: b9.converters["unsigned short"],
        defaultValue: () => 0
    }, {
        key: "reason",
        converter: b9.converters.USVString,
        defaultValue: () => ""
    }]);
    b9.converters.ErrorEventInit = b9.dictionaryConverter([...tA0, {
        key: "message",
        converter: b9.converters.DOMString,
        defaultValue: () => ""
    }, {
        key: "filename",
        converter: b9.converters.USVString,
        defaultValue: () => ""
    }, {
        key: "lineno",
        converter: b9.converters["unsigned long"],
        defaultValue: () => 0
    }, {
        key: "colno",
        converter: b9.converters["unsigned long"],
        defaultValue: () => 0
    }, {
        key: "error",
        converter: b9.converters.any
    }]);
    HyA.exports = {
        MessageEvent: GC,
        CloseEvent: an,
        ErrorEvent: Yk,
        createFastMessageEvent: OxQ
    }
});