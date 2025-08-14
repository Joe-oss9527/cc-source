var _5B = E((Ue5, k5B) => {
    k5B.exports = function A(B) {
        var Q = 0,
            Z = B.length,
            D = 0,
            G;
        while (D < Z)
            if (Q++, G = B.charCodeAt(D++), G >= 55296 && G <= 56319 && D < Z) {
                if (G = B.charCodeAt(D), (G & 64512) == 56320) D++
            } return Q
    }
});