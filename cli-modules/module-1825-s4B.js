var s4B = E((wn5, a4B) => {
    var r71 = uK0(),
        o71 = p4B(),
        i4B = Object.hasOwnProperty,
        n4B = Object.create(null);
    for (s71 in r71)
        if (i4B.call(r71, s71)) n4B[r71[s71]] = s71;
    var s71, gC = a4B.exports = {
        to: {},
        get: {}
    };
    gC.get = function(A) {
        var B = A.substring(0, 3).toLowerCase(),
            Q, Z;
        switch (B) {
            case "hsl":
                Q = gC.get.hsl(A), Z = "hsl";
                break;
            case "hwb":
                Q = gC.get.hwb(A), Z = "hwb";
                break;
            default:
                Q = gC.get.rgb(A), Z = "rgb";
                break
        }
        if (!Q) return null;
        return {
            model: Z,
            value: Q
        }
    };
    gC.get.rgb = function(A) {
        if (!A) return null;
        var B = /^#([a-f0-9]{3,4})$/i,
            Q = /^#([a-f0-9]{6})([a-f0-9]{2})?$/i,
            Z = /^rgba?\(\s*([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/,
            D = /^rgba?\(\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/,
            G = /^(\w+)$/,
            F = [0, 0, 0, 1],
            I, Y, W;
        if (I = A.match(Q)) {
            W = I[2], I = I[1];
            for (Y = 0; Y < 3; Y++) {
                var J = Y * 2;
                F[Y] = parseInt(I.slice(J, J + 2), 16)
            }
            if (W) F[3] = parseInt(W, 16) / 255
        } else if (I = A.match(B)) {
            I = I[1], W = I[3];
            for (Y = 0; Y < 3; Y++) F[Y] = parseInt(I[Y] + I[Y], 16);
            if (W) F[3] = parseInt(W + W, 16) / 255
        } else if (I = A.match(Z)) {
            for (Y = 0; Y < 3; Y++) F[Y] = parseInt(I[Y + 1], 0);
            if (I[4])
                if (I[5]) F[3] = parseFloat(I[4]) * 0.01;
                else F[3] = parseFloat(I[4])
        } else if (I = A.match(D)) {
            for (Y = 0; Y < 3; Y++) F[Y] = Math.round(parseFloat(I[Y + 1]) * 2.55);
            if (I[4])
                if (I[5]) F[3] = parseFloat(I[4]) * 0.01;
                else F[3] = parseFloat(I[4])
        } else if (I = A.match(G)) {
            if (I[1] === "transparent") return [0, 0, 0, 0];
            if (!i4B.call(r71, I[1])) return null;
            return F = r71[I[1]], F[3] = 1, F
        } else return null;
        for (Y = 0; Y < 3; Y++) F[Y] = jx(F[Y], 0, 255);
        return F[3] = jx(F[3], 0, 1), F
    };
    gC.get.hsl = function(A) {
        if (!A) return null;
        var B = /^hsla?\(\s*([+-]?(?:\d{0,3}\.)?\d+)(?:deg)?\s*,?\s*([+-]?[\d\.]+)%\s*,?\s*([+-]?[\d\.]+)%\s*(?:[,|\/]\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/,
            Q = A.match(B);
        if (Q) {
            var Z = parseFloat(Q[4]),
                D = (parseFloat(Q[1]) % 360 + 360) % 360,
                G = jx(parseFloat(Q[2]), 0, 100),
                F = jx(parseFloat(Q[3]), 0, 100),
                I = jx(isNaN(Z) ? 1 : Z, 0, 1);
            return [D, G, F, I]
        }
        return null
    };
    gC.get.hwb = function(A) {
        if (!A) return null;
        var B = /^hwb\(\s*([+-]?\d{0,3}(?:\.\d+)?)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/,
            Q = A.match(B);
        if (Q) {
            var Z = parseFloat(Q[4]),
                D = (parseFloat(Q[1]) % 360 + 360) % 360,
                G = jx(parseFloat(Q[2]), 0, 100),
                F = jx(parseFloat(Q[3]), 0, 100),
                I = jx(isNaN(Z) ? 1 : Z, 0, 1);
            return [D, G, F, I]
        }
        return null
    };
    gC.to.hex = function() {
        var A = o71(arguments);
        return "#" + zj1(A[0]) + zj1(A[1]) + zj1(A[2]) + (A[3] < 1 ? zj1(Math.round(A[3] * 255)) : "")
    };
    gC.to.rgb = function() {
        var A = o71(arguments);
        return A.length < 4 || A[3] === 1 ? "rgb(" + Math.round(A[0]) + ", " + Math.round(A[1]) + ", " + Math.round(A[2]) + ")" : "rgba(" + Math.round(A[0]) + ", " + Math.round(A[1]) + ", " + Math.round(A[2]) + ", " + A[3] + ")"
    };
    gC.to.rgb.percent = function() {
        var A = o71(arguments),
            B = Math.round(A[0] / 255 * 100),
            Q = Math.round(A[1] / 255 * 100),
            Z = Math.round(A[2] / 255 * 100);
        return A.length < 4 || A[3] === 1 ? "rgb(" + B + "%, " + Q + "%, " + Z + "%)" : "rgba(" + B + "%, " + Q + "%, " + Z + "%, " + A[3] + ")"
    };
    gC.to.hsl = function() {
        var A = o71(arguments);
        return A.length < 4 || A[3] === 1 ? "hsl(" + A[0] + ", " + A[1] + "%, " + A[2] + "%)" : "hsla(" + A[0] + ", " + A[1] + "%, " + A[2] + "%, " + A[3] + ")"
    };
    gC.to.hwb = function() {
        var A = o71(arguments),
            B = "";
        if (A.length >= 4 && A[3] !== 1) B = ", " + A[3];
        return "hwb(" + A[0] + ", " + A[1] + "%, " + A[2] + "%" + B + ")"
    };
    gC.to.keyword = function(A) {
        return n4B[A.slice(0, 3)]
    };

    function jx(A, B, Q) {
        return Math.min(Math.max(B, A), Q)
    }

    function zj1(A) {
        var B = Math.round(A).toString(16).toUpperCase();
        return B.length < 2 ? "0" + B : B
    }
});