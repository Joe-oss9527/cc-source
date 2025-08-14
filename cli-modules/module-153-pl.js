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