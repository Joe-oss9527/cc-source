var tX0 = E((te2) => {
    Object.defineProperty(te2, "__esModule", {
        value: !0
    });
    te2.msToDuration = Vw6;
    te2.durationToMs = Kw6;
    te2.isDuration = Cw6;
    te2.parseDuration = zw6;

    function Vw6(A) {
        return {
            seconds: A / 1000 | 0,
            nanos: A % 1000 * 1e6 | 0
        }
    }

    function Kw6(A) {
        return A.seconds * 1000 + A.nanos / 1e6 | 0
    }

    function Cw6(A) {
        return typeof A.seconds === "number" && typeof A.nanos === "number"
    }
    var Hw6 = /^(\d+)(?:\.(\d+))?s$/;

    function zw6(A) {
        let B = A.match(Hw6);
        if (!B) return null;
        return {
            seconds: Number.parseInt(B[1], 10),
            nanos: B[2] ? Number.parseInt(B[2].padEnd(9, "0"), 10) : 0
        }
    }
});