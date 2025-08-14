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