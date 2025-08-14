var nh2 = E((ph2) => {
    Object.defineProperty(ph2, "__esModule", {
        value: !0
    });
    ph2.addHrTimes = ph2.isTimeInput = ph2.isTimeInputHrTime = ph2.hrTimeToMicroseconds = ph2.hrTimeToMilliseconds = ph2.hrTimeToNanoseconds = ph2.hrTimeToTimeStamp = ph2.hrTimeDuration = ph2.timeInputToHrTime = ph2.hrTime = ph2.getTimeOrigin = ph2.millisToHrTime = void 0;
    var EY0 = zY0(),
        dh2 = 9,
        U76 = 6,
        w76 = Math.pow(10, U76),
        CT1 = Math.pow(10, dh2);

    function U31(A) {
        let B = A / 1000,
            Q = Math.trunc(B),
            Z = Math.round(A % 1000 * w76);
        return [Q, Z]
    }
    ph2.millisToHrTime = U31;

    function UY0() {
        let A = EY0.otperformance.timeOrigin;
        if (typeof A !== "number") {
            let B = EY0.otperformance;
            A = B.timing && B.timing.fetchStart
        }
        return A
    }
    ph2.getTimeOrigin = UY0;

    function ch2(A) {
        let B = U31(UY0()),
            Q = U31(typeof A === "number" ? A : EY0.otperformance.now());
        return lh2(B, Q)
    }
    ph2.hrTime = ch2;

    function $76(A) {
        if (wY0(A)) return A;
        else if (typeof A === "number")
            if (A < UY0()) return ch2(A);
            else return U31(A);
        else if (A instanceof Date) return U31(A.getTime());
        else throw TypeError("Invalid input type")
    }
    ph2.timeInputToHrTime = $76;

    function q76(A, B) {
        let Q = B[0] - A[0],
            Z = B[1] - A[1];
        if (Z < 0) Q -= 1, Z += CT1;
        return [Q, Z]
    }
    ph2.hrTimeDuration = q76;

    function N76(A) {
        let B = dh2,
            Q = `${"0".repeat(B)}${A[1]}Z`,
            Z = Q.substring(Q.length - B - 1);
        return new Date(A[0] * 1000).toISOString().replace("000Z", Z)
    }
    ph2.hrTimeToTimeStamp = N76;

    function L76(A) {
        return A[0] * CT1 + A[1]
    }
    ph2.hrTimeToNanoseconds = L76;

    function M76(A) {
        return A[0] * 1000 + A[1] / 1e6
    }
    ph2.hrTimeToMilliseconds = M76;

    function R76(A) {
        return A[0] * 1e6 + A[1] / 1000
    }
    ph2.hrTimeToMicroseconds = R76;

    function wY0(A) {
        return Array.isArray(A) && A.length === 2 && typeof A[0] === "number" && typeof A[1] === "number"
    }
    ph2.isTimeInputHrTime = wY0;

    function O76(A) {
        return wY0(A) || typeof A === "number" || A instanceof Date
    }
    ph2.isTimeInput = O76;

    function lh2(A, B) {
        let Q = [A[0] + B[0], A[1] + B[1]];
        if (Q[1] >= CT1) Q[1] -= CT1, Q[0] += 1;
        return Q
    }
    ph2.addHrTimes = lh2
});