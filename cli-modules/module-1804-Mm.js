var Mm = E((ri5, B4B) => {
    var A4B = YJ(),
        lR6 = (A, B, Q = !1) => {
            if (A instanceof A4B) return A;
            try {
                return new A4B(A, B)
            } catch (Z) {
                if (!Q) return null;
                throw Z
            }
        };
    B4B.exports = lR6
});