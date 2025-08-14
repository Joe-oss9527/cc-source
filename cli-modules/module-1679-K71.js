var K71 = E((ht2) => {
    Object.defineProperty(ht2, "__esModule", {
        value: !0
    });
    ht2.minDeadline = fE6;
    ht2.getDeadlineTimeoutString = gE6;
    ht2.getRelativeTimeout = mE6;
    ht2.deadlineToString = dE6;
    ht2.formatDateDifference = cE6;

    function fE6(...A) {
        let B = 1 / 0;
        for (let Q of A) {
            let Z = Q instanceof Date ? Q.getTime() : Q;
            if (Z < B) B = Z
        }
        return B
    }
    var hE6 = [
        ["m", 1],
        ["S", 1000],
        ["M", 60000],
        ["H", 3600000]
    ];

    function gE6(A) {
        let B = new Date().getTime();
        if (A instanceof Date) A = A.getTime();
        let Q = Math.max(A - B, 0);
        for (let [Z, D] of hE6) {
            let G = Q / D;
            if (G < 1e8) return String(Math.ceil(G)) + Z
        }
        throw new Error("Deadline is too far in the future")
    }
    var uE6 = 2147483647;

    function mE6(A) {
        let B = A instanceof Date ? A.getTime() : A,
            Q = new Date().getTime(),
            Z = B - Q;
        if (Z < 0) return 0;
        else if (Z > uE6) return 1 / 0;
        else return Z
    }

    function dE6(A) {
        if (A instanceof Date) return A.toISOString();
        else {
            let B = new Date(A);
            if (Number.isNaN(B.getTime())) return "" + A;
            else return B.toISOString()
        }
    }

    function cE6(A, B) {
        return ((B.getTime() - A.getTime()) / 1000).toFixed(3) + "s"
    }
});