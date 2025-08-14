var Tq2 = E((Ri4) => {
    function bG0(A, B) {
        var Q = A.length;
        A.push(B);
        A: for (; 0 < Q;) {
            var Z = Q - 1 >>> 1,
                D = A[Z];
            if (0 < qR1(D, B)) A[Z] = B, A[Q] = D, Q = Z;
            else break A
        }
    }

    function ow(A) {
        return A.length === 0 ? null : A[0]
    }

    function RR1(A) {
        if (A.length === 0) return null;
        var B = A[0],
            Q = A.pop();
        if (Q !== B) {
            A[0] = Q;
            A: for (var Z = 0, D = A.length, G = D >>> 1; Z < G;) {
                var F = 2 * (Z + 1) - 1,
                    I = A[F],
                    Y = F + 1,
                    W = A[Y];
                if (0 > qR1(I, Q)) Y < D && 0 > qR1(W, I) ? (A[Z] = W, A[Y] = Q, Z = Y) : (A[Z] = I, A[F] = Q, Z = F);
                else if (Y < D && 0 > qR1(W, Q)) A[Z] = W, A[Y] = Q, Z = Y;
                else break A
            }
        }
        return B
    }

    function qR1(A, B) {
        var Q = A.sortIndex - B.sortIndex;
        return Q !== 0 ? Q : A.id - B.id
    }
    if (typeof performance === "object" && typeof performance.now === "function") fG0 = performance, Ri4.unstable_now = function() {
        return fG0.now()
    };
    else NR1 = Date, hG0 = NR1.now(), Ri4.unstable_now = function() {
        return NR1.now() - hG0
    };
    var fG0, NR1, hG0, cL = [],
        v_ = [],
        Mi4 = 1,
        KE = null,
        ZJ = 3,
        OR1 = !1,
        Nu = !1,
        S51 = !1,
        Nq2 = typeof setTimeout === "function" ? setTimeout : null,
        Lq2 = typeof clearTimeout === "function" ? clearTimeout : null,
        qq2 = typeof setImmediate !== "undefined" ? setImmediate : null;
    typeof navigator !== "undefined" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);

    function gG0(A) {
        for (var B = ow(v_); B !== null;) {
            if (B.callback === null) RR1(v_);
            else if (B.startTime <= A) RR1(v_), B.sortIndex = B.expirationTime, bG0(cL, B);
            else break;
            B = ow(v_)
        }
    }

    function mG0(A) {
        if (S51 = !1, gG0(A), !Nu)
            if (ow(cL) !== null) Nu = !0, cG0(dG0);
            else {
                var B = ow(v_);
                B !== null && lG0(mG0, B.startTime - A)
            }
    }

    function dG0(A, B) {
        Nu = !1, S51 && (S51 = !1, Lq2(j51), j51 = -1), OR1 = !0;
        var Q = ZJ;
        try {
            gG0(B);
            for (KE = ow(cL); KE !== null && (!(KE.expirationTime > B) || A && !Oq2());) {
                var Z = KE.callback;
                if (typeof Z === "function") {
                    KE.callback = null, ZJ = KE.priorityLevel;
                    var D = Z(KE.expirationTime <= B);
                    B = Ri4.unstable_now(), typeof D === "function" ? KE.callback = D : KE === ow(cL) && RR1(cL), gG0(B)
                } else RR1(cL);
                KE = ow(cL)
            }
            if (KE !== null) var G = !0;
            else {
                var F = ow(v_);
                F !== null && lG0(mG0, F.startTime - B), G = !1
            }
            return G
        } finally {
            KE = null, ZJ = Q, OR1 = !1
        }
    }
    var TR1 = !1,
        LR1 = null,
        j51 = -1,
        Mq2 = 5,
        Rq2 = -1;

    function Oq2() {
        return Ri4.unstable_now() - Rq2 < Mq2 ? !1 : !0
    }

    function vG0() {
        if (LR1 !== null) {
            var A = Ri4.unstable_now();
            Rq2 = A;
            var B = !0;
            try {
                B = LR1(!0, A)
            } finally {
                B ? P51() : (TR1 = !1, LR1 = null)
            }
        } else TR1 = !1
    }
    var P51;
    if (typeof qq2 === "function") P51 = function() {
        qq2(vG0)
    };
    else if (typeof MessageChannel !== "undefined") MR1 = new MessageChannel, uG0 = MR1.port2, MR1.port1.onmessage = vG0, P51 = function() {
        uG0.postMessage(null)
    };
    else P51 = function() {
        Nq2(vG0, 0)
    };
    var MR1, uG0;

    function cG0(A) {
        LR1 = A, TR1 || (TR1 = !0, P51())
    }

    function lG0(A, B) {
        j51 = Nq2(function() {
            A(Ri4.unstable_now())
        }, B)
    }
    Ri4.unstable_IdlePriority = 5;
    Ri4.unstable_ImmediatePriority = 1;
    Ri4.unstable_LowPriority = 4;
    Ri4.unstable_NormalPriority = 3;
    Ri4.unstable_Profiling = null;
    Ri4.unstable_UserBlockingPriority = 2;
    Ri4.unstable_cancelCallback = function(A) {
        A.callback = null
    };
    Ri4.unstable_continueExecution = function() {
        Nu || OR1 || (Nu = !0, cG0(dG0))
    };
    Ri4.unstable_forceFrameRate = function(A) {
        0 > A || 125 < A ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Mq2 = 0 < A ? Math.floor(1000 / A) : 5
    };
    Ri4.unstable_getCurrentPriorityLevel = function() {
        return ZJ
    };
    Ri4.unstable_getFirstCallbackNode = function() {
        return ow(cL)
    };
    Ri4.unstable_next = function(A) {
        switch (ZJ) {
            case 1:
            case 2:
            case 3:
                var B = 3;
                break;
            default:
                B = ZJ
        }
        var Q = ZJ;
        ZJ = B;
        try {
            return A()
        } finally {
            ZJ = Q
        }
    };
    Ri4.unstable_pauseExecution = function() {};
    Ri4.unstable_requestPaint = function() {};
    Ri4.unstable_runWithPriority = function(A, B) {
        switch (A) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                A = 3
        }
        var Q = ZJ;
        ZJ = A;
        try {
            return B()
        } finally {
            ZJ = Q
        }
    };
    Ri4.unstable_scheduleCallback = function(A, B, Q) {
        var Z = Ri4.unstable_now();
        switch (typeof Q === "object" && Q !== null ? (Q = Q.delay, Q = typeof Q === "number" && 0 < Q ? Z + Q : Z) : Q = Z, A) {
            case 1:
                var D = -1;
                break;
            case 2:
                D = 250;
                break;
            case 5:
                D = 1073741823;
                break;
            case 4:
                D = 1e4;
                break;
            default:
                D = 5000
        }
        return D = Q + D, A = {
            id: Mi4++,
            callback: B,
            priorityLevel: A,
            startTime: Q,
            expirationTime: D,
            sortIndex: -1
        }, Q > Z ? (A.sortIndex = Q, bG0(v_, A), ow(cL) === null && A === ow(v_) && (S51 ? (Lq2(j51), j51 = -1) : S51 = !0, lG0(mG0, Q - Z))) : (A.sortIndex = D, bG0(cL, A), Nu || OR1 || (Nu = !0, cG0(dG0))), A
    };
    Ri4.unstable_shouldYield = Oq2;
    Ri4.unstable_wrapCallback = function(A) {
        var B = ZJ;
        return function() {
            var Q = ZJ;
            ZJ = B;
            try {
                return A.apply(this, arguments)
            } finally {
                ZJ = Q
            }
        }
    }
});