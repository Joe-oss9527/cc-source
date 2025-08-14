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