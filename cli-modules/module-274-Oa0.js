var Oa0 = E((Dn8, Ra0) => {
    var Jp = 1000,
        Xp = Jp * 60,
        Vp = Xp * 60,
        Ah = Vp * 24,
        TS9 = Ah * 7,
        PS9 = Ah * 365.25;
    Ra0.exports = function(A, B) {
        B = B || {};
        var Q = typeof A;
        if (Q === "string" && A.length > 0) return SS9(A);
        else if (Q === "number" && isFinite(A)) return B.long ? yS9(A) : jS9(A);
        throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(A))
    };

    function SS9(A) {
        if (A = String(A), A.length > 100) return;
        var B = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(A);
        if (!B) return;
        var Q = parseFloat(B[1]),
            Z = (B[2] || "ms").toLowerCase();
        switch (Z) {
            case "years":
            case "year":
            case "yrs":
            case "yr":
            case "y":
                return Q * PS9;
            case "weeks":
            case "week":
            case "w":
                return Q * TS9;
            case "days":
            case "day":
            case "d":
                return Q * Ah;
            case "hours":
            case "hour":
            case "hrs":
            case "hr":
            case "h":
                return Q * Vp;
            case "minutes":
            case "minute":
            case "mins":
            case "min":
            case "m":
                return Q * Xp;
            case "seconds":
            case "second":
            case "secs":
            case "sec":
            case "s":
                return Q * Jp;
            case "milliseconds":
            case "millisecond":
            case "msecs":
            case "msec":
            case "ms":
                return Q;
            default:
                return
        }
    }

    function jS9(A) {
        var B = Math.abs(A);
        if (B >= Ah) return Math.round(A / Ah) + "d";
        if (B >= Vp) return Math.round(A / Vp) + "h";
        if (B >= Xp) return Math.round(A / Xp) + "m";
        if (B >= Jp) return Math.round(A / Jp) + "s";
        return A + "ms"
    }

    function yS9(A) {
        var B = Math.abs(A);
        if (B >= Ah) return HV1(A, B, Ah, "day");
        if (B >= Vp) return HV1(A, B, Vp, "hour");
        if (B >= Xp) return HV1(A, B, Xp, "minute");
        if (B >= Jp) return HV1(A, B, Jp, "second");
        return A + " ms"
    }

    function HV1(A, B, Q, Z) {
        var D = B >= Q * 1.5;
        return Math.round(A / Q) + " " + Z + (D ? "s" : "")
    }
});