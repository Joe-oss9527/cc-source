var yK0 = E((Fn5, C4B) => {
    var IO6 = SK0(),
        YO6 = jK0(),
        WO6 = l71(),
        JO6 = c71(),
        XO6 = Jj1(),
        VO6 = Xj1(),
        KO6 = (A, B, Q, Z) => {
            switch (B) {
                case "===":
                    if (typeof A === "object") A = A.version;
                    if (typeof Q === "object") Q = Q.version;
                    return A === Q;
                case "!==":
                    if (typeof A === "object") A = A.version;
                    if (typeof Q === "object") Q = Q.version;
                    return A !== Q;
                case "":
                case "=":
                case "==":
                    return IO6(A, Q, Z);
                case "!=":
                    return YO6(A, Q, Z);
                case ">":
                    return WO6(A, Q, Z);
                case ">=":
                    return JO6(A, Q, Z);
                case "<":
                    return XO6(A, Q, Z);
                case "<=":
                    return VO6(A, Q, Z);
                default:
                    throw new TypeError(`Invalid operator: ${B}`)
            }
        };
    C4B.exports = KO6
});