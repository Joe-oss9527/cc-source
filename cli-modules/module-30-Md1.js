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