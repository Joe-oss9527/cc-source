var aa1 = E((F6A) => {
    Object.defineProperty(F6A, "__esModule", {
        value: !0
    });
    F6A.slurpFile = void 0;
    var ts9 = W1("fs"),
        {
            readFile: es9
        } = ts9.promises,
        na1 = {},
        Ar9 = (A, B) => {
            if (!na1[A] || (B === null || B === void 0 ? void 0 : B.ignoreCache)) na1[A] = es9(A, "utf8");
            return na1[A]
        };
    F6A.slurpFile = Ar9
});